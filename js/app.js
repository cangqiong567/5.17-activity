// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 应用入口 / 游戏循环
// ═══════════════════════════════════════════════════════

var _autoSaveMonthCounter = 0;
var _monthAdvanceBusy = false;

function initApp() {
  // 渲染时代选择面板
  renderEraSelectPanel();

  // 检查是否有存档，有的话2秒后弹窗询问
  if (hasAnySave()) {
    var recent = getMostRecentSave();
    if (recent) {
      var gs = recent.gameState;
      setTimeout(function() {
        showConfirm('📂 检测到存档',
          '<p>发现之前的游戏存档：</p>' +
          '<p class="text-dim" style="font-size:12px;">公司：' + (gs.companyName || '未命名') +
          ' | 日期：' + formatDate(gs.inGameYear, gs.inGameMonth) +
          ' | 💰$' + formatGold(gs.resources.gold) + '</p>' +
          '<p style="margin-top:8px;">是否继续上次的进度？</p>',
          function() {
            restoreGameState(recent);
            GS._state.lastSavedAt = Date.now();
            showToast('欢迎回来！', 'success');
            switchPanel('panel-dashboard');
            refreshAllPanels();
          },
          function() { /* 不读档，停留在时代选择 */ }
        );
      }, 800);
    }
  }
}

function startNewGame(eraId) {
  GS.init(eraId);
  var state = GS.get();
  initEra(state, eraId);
  state.companyName = '天际线航空';
  state.lastSavedAt = Date.now();
  state.createdAt = Date.now();
  showToast('新游戏开始！时代：' + getEraConfig(eraId).eraName, 'success');
  switchPanel('panel-dashboard');
  refreshAllPanels();
  autoSaveRotate(state);
}

/* ═══════════════ 时间推进 ═══════════════ */
function advanceTime() {
  if (_monthAdvanceBusy) return;
  _monthAdvanceBusy = true;

  var state = GS.get();
  if (!state) { _monthAdvanceBusy = false; return; }
  state.stats.playTimeSeconds += 30;

  GS.advanceMonth();
  advanceResearch(state);
  var monthlyProfit = tickBusiness(state);

  var fixedEvents = checkFixedEvents(state);
  fixedEvents.forEach(function(event) { renderEventPopup(event); });

  var randomEvent = checkRandomEvent(state);
  if (randomEvent) { renderEventPopup(randomEvent); }

  tickEventEffects(state);

  var mainCheck = checkMainQuestCompletion(state);
  if (mainCheck.completed && mainCheck.quest) {
    var quest = completeMainQuest(state);
    if (quest) {
      showModal('🏁 主线完成！',
        '<h3 style="color:var(--clr-gold);">第' + quest.chapterNumber + '章：' + quest.title + '</h3>' +
        '<p>' + quest.subtitle + '</p>' +
        '<p class="text-dim" style="margin-top:8px;">奖励：💰$' + formatGold(quest.rewards.gold) + ' 🏅' + quest.rewards.prestige + '</p>' +
        (quest.rewards.unlocks && quest.rewards.unlocks.length > 0 ? '<p style="color:var(--clr-steam-blue);">解锁科技：' + quest.rewards.unlocks.map(function(t) { var tn = getTechNode(t); return tn ? tn.name : t; }).join('、') + '</p>' : '') +
        '<p style="margin-top:8px;color:var(--clr-gold);">下一章：' + ((getMainQuestForChapter(state.quests.mainLine.currentChapter) || {}).title || '自由发展') + '</p>'
      );
    }
  }

  tryTriggerSideQuest(state);

  _autoSaveMonthCounter++;
  if (_autoSaveMonthCounter >= GAME.AUTO_SAVE_INTERVAL_MONTHS) {
    _autoSaveMonthCounter = 0;
    autoSaveRotate(state);
  }

  refreshAllPanels();

  if (monthlyProfit > 0) {
    showToast('本月净利润：$' + formatGold(monthlyProfit), 'success');
  } else {
    showToast('本月亏损：$' + formatGold(Math.abs(monthlyProfit)), 'warning');
  }

  _monthAdvanceBusy = false;
}

/* ═══════════════ 事件弹窗 ═══════════════ */
function renderEventPopup(event) {
  var buttons = [{ label: '确定', cls: 'btn-gold', callback: function() { handleEventChoice(event, null); } }];
  if (event.choices) {
    buttons = event.choices.map(function(c) {
      return { label: c.label, cls: 'btn-gold', action: c.id, callback: function() { handleEventChoice(event, c.id); } };
    });
  }
  showModal(
    '⚡ ' + event.title,
    '<p style="margin-bottom:8px;">' + event.narrative + '</p>' +
    (event.effects ? '<p class="text-dim" style="font-size:11px;">影响：' + describeEffects(event.effects) + '</p>' : ''),
    buttons
  );
}

function handleEventChoice(event, choiceId) {
  if (choiceId) {
    applyPlayerChoice(GS.get(), event, choiceId);
    showToast('你做出了选择', 'success');
  }
  refreshAllPanels();
}

function describeEffects(effects) {
  var parts = [];
  if (effects.prestige) parts.push('🏅' + (effects.prestige > 0 ? '+' : '') + effects.prestige);
  if (effects.goldLoss_percent) parts.push('💰-' + Math.floor(effects.goldLoss_percent * 100) + '%');
  if (effects.globalDemandMod) parts.push('📊需求' + (effects.globalDemandMod > 0 ? '+' : '') + Math.floor(effects.globalDemandMod * 100) + '%');
  if (effects.inspiration) parts.push('🧠+' + effects.inspiration);
  if (effects.parts) parts.push('⚙️+' + effects.parts);
  return parts.join(' ') || '无直接影响';
}

/* ═══════════════ 导航覆盖（带刷新） ═══════════════ */
var _originalSwitchPanel = switchPanel;
switchPanel = function(panelId) {
  _originalSwitchPanel(panelId);
  refreshAllPanels();
};

/* ═══════════════ 事件监听 ═══════════════ */
EventBus.on('researchCompleted', function(data) {
  showToast('研究完成：' + data.tech.name + '！', 'success');
  refreshAllPanels();
});

EventBus.on('chapterCompleted', function(data) {
  showToast('第' + data.chapter + '章完成！', 'success');
});

EventBus.on('sideQuestTriggered', function(data) {
  showModal('🌿 支线任务触发', '<h4>' + data.quest.title + '</h4><p>' + data.quest.narrative + '</p>');
});

EventBus.on('stateChange', function() {
  renderTopBar();
});

/* ═══════════════ 键盘快捷键 ═══════════════ */
window.addEventListener('keydown', function(e) {
  if (e.ctrlKey || e.metaKey) {
    switch (e.key.toLowerCase()) {
      case 's': e.preventDefault(); manualSave(); break;
      case '1': e.preventDefault(); switchPanel('panel-dashboard'); break;
      case '2': e.preventDefault(); switchPanel('panel-lab'); break;
      case '3': e.preventDefault(); switchPanel('panel-routes'); break;
      case '4': e.preventDefault(); switchPanel('panel-hangar'); break;
      case '5': e.preventDefault(); switchPanel('panel-quests'); break;
      case '6': e.preventDefault(); switchPanel('panel-knowledge'); break;
    }
  }
  if (e.key === ' ' && !e.target.closest('input,select,textarea')) {
    e.preventDefault();
    advanceTime();
  }
});

/* ═══════════════ 启动 ═══════════════ */
window.addEventListener('DOMContentLoaded', function() {
  initApp();
});
