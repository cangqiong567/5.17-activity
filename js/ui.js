// ═══════════════════════════════════════════════════════
// 云端筑梦师 - UI 渲染模块
// ═══════════════════════════════════════════════════════

/* ═══════════════ 顶部资源栏 ═══════════════ */
function renderTopBar() {
  const state = GS.get();
  const res = state.resources;
  document.getElementById('top-resources').innerHTML =
    '<div class="resource-item gold"><span class="ricon">💰</span> ' + formatGold(res.gold) + '</div>' +
    '<div class="resource-item prestige"><span class="ricon">🏅</span> ' + res.prestige + '</div>' +
    '<div class="resource-item parts"><span class="ricon">⚙️</span> ' + res.parts + '</div>' +
    '<div class="resource-item inspiration"><span class="ricon">🧠</span> ' + res.inspiration + '</div>' +
    (res.stardust > 0 ? '<div class="resource-item stardust"><span class="ricon">💎</span> ' + res.stardust + '</div>' : '');
  document.getElementById('top-date').textContent = GS.getDate();
}

/* ═══════════════ 时代选择面板 ═══════════════ */
function renderEraSelectPanel() {
  const html = Object.values(ERA_CONFIGS).map(function(era) {
    return '<div class="card" id="era-card-' + era.eraId + '" style="cursor:pointer;margin-bottom:12px;" onclick="selectEraConfirm(\'' + era.eraId + '\')">' +
      '<div class="card-header">' +
        '<span style="font-size:28px;">' + era.icon + '</span>' +
        '<div><h4>' + era.eraName + '</h4><span class="badge badge-era-' + era.eraId.replace(/_/g,'-') + '">' + era.startYear + '-' + era.endYear + '</span> <span style="font-size:12px;color:var(--clr-text-dim)">难度 ' + era.difficultyLabel + '</span></div>' +
      '</div>' +
      '<div class="card-body">' +
        '<p>' + era.description + '</p>' +
        '<p class="text-dim" style="margin-top:6px;font-size:12px;">推荐：' + era.recommendedFor + '</p>' +
        (era.skippedContentWarning && era.skippedContentWarning.length > 0
          ? '<div style="margin-top:8px;padding:6px 10px;background:rgba(192,57,43,0.1);border:1px solid rgba(192,57,43,0.3);border-radius:4px;font-size:11px;color:var(--clr-danger-red);">⚠ ' + era.skippedContentWarning.join(' · ') + '</div>'
          : '') +
      '</div>' +
    '</div>';
  }).join('');
  document.getElementById('era-select-body').innerHTML = html;
}

function selectEraConfirm(eraId) {
  const era = getEraConfig(eraId);
  showConfirm('选择时代：' + era.eraName,
    '<p>' + era.description + '</p>' +
    '<p class="text-dim" style="margin-top:8px;">起始资金：<span class="text-gold">$' + formatGold(era.startingConditions.initialFunds) + '</span> | 起始声望：' + era.startingConditions.initialPrestige + '</p>' +
    '<p class="text-dim">初始技术：' + (era.startingConditions.startingTechs || []).map(function(t) { var tn = getTechNode(t); return tn ? tn.name : t; }).join('、') + '</p>' +
    (era.skippedContentWarning && era.skippedContentWarning.length > 0 ? '<p style="color:var(--clr-danger-red);font-size:12px;margin-top:6px;">注意：' + era.skippedContentWarning.join('<br>') + '</p>' : ''),
    function() { startNewGame(eraId); }
  );
}

/* ═══════════════ 主仪表盘 ═══════════════ */
function renderDashboard() {
  const state = GS.get();
  const bizLevel = getBusinessLevelConfig(GS.getBusinessLevel());

  document.getElementById('dash-date').textContent = GS.getDate() + ' | ' + getCurrentEraConfig(state).eraName;

  document.getElementById('dash-company').innerHTML =
    '<p><strong>' + state.companyName + '</strong></p>' +
    '<p class="text-dim" style="font-size:12px;">商业等级 Lv.' + state.businessLevel + ' — ' + bizLevel.name + '</p>' +
    '<div class="progress-wrap" style="margin-top:8px;"><div class="progress-bar"><div class="progress-fill" style="width:' + Math.min(100, (state.routes.length / Math.max(1, bizLevel.maxRoutes)) * 100) + '%"></div></div><span class="progress-label">航线 ' + state.routes.length + '/' + (bizLevel.maxRoutes === -1 ? '∞' : bizLevel.maxRoutes) + '</span></div>' +
    '<div class="progress-wrap"><div class="progress-bar"><div class="progress-fill" style="width:' + Math.min(100, (state.aircraft.length / Math.max(1, bizLevel.maxAircraft)) * 100) + '%"></div></div><span class="progress-label">飞机 ' + state.aircraft.length + '/' + (bizLevel.maxAircraft === -1 ? '∞' : bizLevel.maxAircraft) + '</span></div>';

  var totalRevenue = 0;
  state.routes.forEach(function(r) { totalRevenue += r.monthlyProfit || 0; });
  document.getElementById('dash-finance').innerHTML =
    '<div class="flex-between"><span>月净利润</span><span class="' + (totalRevenue >= 0 ? 'text-gold' : 'text-danger') + '">$' + formatGold(totalRevenue) + '</span></div>' +
    '<div class="flex-between" style="margin-top:4px;"><span>运营航线</span><span>' + state.routes.length + ' 条</span></div>' +
    '<div class="flex-between" style="margin-top:4px;"><span>机队规模</span><span>' + state.aircraft.length + ' 架</span></div>' +
    '<div class="flex-between" style="margin-top:4px;"><span>知识卡片</span><span>' + state.knowledgeCards.length + ' / 20</span></div>';

  var currentChapter = state.quests.mainLine.currentChapter;
  var completedChapters = state.quests.mainLine.completedChapters.length;
  var quest = getMainQuestForChapter(currentChapter);
  var prog = getMainQuestProgress(state, quest);
  document.getElementById('dash-main-quest').innerHTML = quest ?
    '<p><strong>第' + currentChapter + '章：' + quest.title + '</strong></p>' +
    '<p class="text-dim" style="font-size:12px;">' + quest.subtitle + '</p>' +
    '<div class="progress-wrap" style="margin-top:6px;"><div class="progress-bar"><div class="progress-fill" style="width:' + ((prog.done/prog.total)*100) + '%"></div></div><span class="progress-label">' + prog.done + '/' + prog.total + '</span></div>' +
    '<p class="text-dim" style="font-size:11px;margin-top:4px;">已完成 ' + completedChapters + ' 章</p>' :
    '<p class="text-dim">所有主线已完成</p>';

  document.getElementById('dash-fleet').innerHTML = state.aircraft.length === 0 ?
    '<p class="text-dim">暂无飞机</p>' :
    state.aircraft.map(function(a) {
      var t = getAircraftTemplate(a.template);
      return '<div class="flex-between" style="font-size:12px;padding:4px 0;"><span>' + (a.status === 'maintenance' ? '🔧 ' : '') + a.name + '</span><span class="text-dim">' + (t ? t.name : '') + ' | ' + AIRCRAFT_STATUS[a.status] + '</span></div>';
    }).join('');

  var unreviewedFlags = [];
  FIXED_EVENTS.forEach(function(e) {
    var fk = 'evt_' + e.eventId;
    if (!state.eventFlags[fk] && e.year === state.inGameYear && e.month === state.inGameMonth) {
      unreviewedFlags.push(e);
    }
  });
  document.getElementById('dash-events').innerHTML = unreviewedFlags.length > 0 ?
    unreviewedFlags.map(function(e) { return '<p style="color:var(--clr-gold);">⚡ ' + e.title + ' — ' + e.type + '</p>'; }).join('') :
    '<p class="text-dim">暂无特殊事件</p>';
}

/* ═══════════════ 研发实验室 ═══════════════ */
function renderLabPanel() {
  var state = GS.get();
  var eraConfig = getCurrentEraConfig(state);
  document.getElementById('lab-era-label').textContent = eraConfig.eraName + ' (' + eraConfig.startYear + '-' + eraConfig.endYear + ')';

  var available = getAvailableResearch(state);
  var inProgress = getInProgressResearch(state);
  var unlocked = state.techTree.unlocked;

  var allTechs = getAllTechs();
  document.getElementById('lab-tech-grid').innerHTML = allTechs.map(function(tech) {
    var isUnlocked = unlocked.includes(tech.nodeId);
    var isInProgress = state.techTree.inProgress && state.techTree.inProgress[tech.nodeId] !== undefined;
    var isAvailable = !isUnlocked && !isInProgress && tech.prerequisites.every(function(p) { return unlocked.includes(p); });
    var cls = isUnlocked ? 'unlocked' : (isInProgress ? 'in-progress' : '');
    var progressText = '';
    if (isInProgress) {
      var pct = Math.floor((state.techTree.inProgress[tech.nodeId] / tech.researchCost.timeMonths) * 100);
      progressText = '<div class="progress-wrap" style="margin-top:4px;"><div class="progress-bar" style="height:6px;"><div class="progress-fill" style="width:' + pct + '%"></div></div></div>';
    }
    return '<div class="tech-node ' + cls + '" onclick="' + (isAvailable ? 'startResearchClick(\'' + tech.nodeId + '\')' : (isUnlocked ? 'showTechDetail(\'' + tech.nodeId + '\')' : '')) + '" style="opacity:' + (isAvailable||isUnlocked||isInProgress ? '1' : '0.4') + '">' +
      '<div class="tech-icon">' + (tech.icon || '📐') + '</div>' +
      '<div class="tech-name">' + tech.name + '</div>' +
      '<div class="tech-era">' + tech.era + ' | Tier ' + tech.tier + '</div>' +
      (isUnlocked ? '<span style="color:var(--clr-success-green);font-size:10px;">✓ 已解锁</span>' : '') +
      (isInProgress ? '<span style="color:var(--clr-fuel-orange);font-size:10px;">⏳ 研究中</span>' + progressText : '') +
      (isAvailable ? '<span style="font-size:10px;color:var(--clr-gold);">💰' + formatGold(tech.researchCost.gold) + ' ⚙️' + tech.researchCost.parts + '</span>' : '') +
    '</div>';
  }).join('');

  document.getElementById('lab-detail').innerHTML = inProgress.length > 0 ?
    '<div class="card"><div class="card-header"><h4>⏳ 进行中的研究</h4></div><div class="card-body">' +
    inProgress.map(function(ip) {
      var pct = Math.floor((ip.progress / ip.cost.timeMonths) * 100);
      return '<div class="flex-between" style="margin-bottom:8px;"><span>' + ip.tech.name + '</span><span>' + pct + '%</span></div>' +
        '<div class="progress-wrap"><div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div></div>';
    }).join('') +
    '</div></div>' : '';
}

function startResearchClick(techId) {
  var tech = getTechNode(techId);
  if (!tech) return;
  showConfirm('开始研究：' + tech.name,
    '<p>' + tech.description + '</p><p class="text-dim" style="margin-top:6px;">费用：💰' + formatGold(tech.researchCost.gold) + ' ⚙️' + tech.researchCost.parts + ' 🧠' + tech.researchCost.inspiration + '</p><p class="text-dim">时间：约' + tech.researchCost.timeMonths + '个月</p>',
    function() {
      if (startResearch(GS.get(), techId)) {
        showToast('开始研究 ' + tech.name + '！', 'success');
        refreshAllPanels();
      } else {
        showToast('资源不足，无法开始研究', 'error');
      }
    }
  );
}

function showTechDetail(techId) {
  var tech = getTechNode(techId);
  if (!tech) return;
  var kc = getKnowledgeCard(tech.associatedKnowledgeCard);
  showModal('📐 ' + tech.name,
    '<p>' + tech.description + '</p>' +
    '<p class="text-dim" style="margin-top:8px;">时代：' + tech.era + ' | 层级：' + tech.tier + '</p>' +
    (kc ? '<div class="card mt-sm"><div class="card-header"><h4>📖 关联知识</h4></div><div class="card-body"><strong>' + kc.title + '</strong><p class="text-dim">' + kc.content.substring(0, 200) + '...</p></div></div>' : '')
  );
}

/* ═══════════════ 航线面板 ═══════════════ */
var _mapInitialized = false;

function renderRoutesPanel() {
  var state = GS.get();
  document.getElementById('routes-count').textContent = state.routes.length + ' 条航线';

  // 初始化地图引擎（首次）
  if (!_mapInitialized) {
    _mapInitialized = MapEngine.init('world-map-canvas');
    if (_mapInitialized) {
      MapEngine.onCityClick = function(cityId) {
        // 选中城市后，预览该城市到其他城市的距离
        updateRouteDropdowns();
      };
      MapEngine.onRouteCreate = function(fromId, toId) {
        // 地图上点了两个城市 → 尝试创建航线
        mapCreateRoute(fromId, toId);
      };
    }
  }

  // 刷新地图
  MapEngine.refresh();
  MapEngine.resize();
  // 重置相机以显示所有城市
  if (state.routes.length === 0) MapEngine.fitAllCities();

  // 航线列表
  var routeListEl = document.getElementById('route-list');
  if (state.routes.length === 0) {
    routeListEl.innerHTML = '<div class="card-header" style="position:sticky;top:0;background:rgba(40,20,10,0.95);z-index:1;"><h4>📋 已开设航线</h4></div><div class="card-body text-dim">暂无航线 — 在地图上点击两个城市来创建第一条航线</div>';
  } else {
    routeListEl.innerHTML = '<div class="card-header" style="position:sticky;top:0;background:rgba(40,20,10,0.95);z-index:1;"><h4>📋 已开设航线 (' + state.routes.length + ')</h4></div>' +
      state.routes.map(function(r) {
        var fc = getCity(r.fromCityId);
        var tc = getCity(r.toCityId);
        var ac = state.aircraft.find(function(a) { return a.id === r.aircraftId; });
        var profitClass = r.monthlyProfit >= 0 ? 'text-gold' : 'text-danger';
        return '<div class="card" style="margin:6px;padding:8px;cursor:pointer;" onclick="MapEngine.highlightCity(\'' + r.fromCityId + '\')">' +
          '<div class="flex-between"><strong>' + (fc ? fc.name : '?') + ' ↔ ' + (tc ? tc.name : '?') + '</strong>' +
          '<span class="badge badge-era-golden">' + r.distanceKm + 'km</span></div>' +
          '<div class="flex-between" style="font-size:11px;margin-top:3px;">' +
          '<span class="text-dim">' + (ac ? ac.name : '无飞机') + ' | 上座率 ' + Math.floor(r.occupancyRate * 100) + '%</span>' +
          '<span class="' + profitClass + '">$' + formatGold(r.monthlyProfit) + '/月</span>' +
          '</div></div>';
      }).join('');
  }

  // 下拉框
  updateRouteDropdowns();
}

function updateRouteDropdowns() {
  var state = GS.get();
  var cities = getEraAvailableCities(state);
  var cityOpts = cities.map(function(c) { return '<option value="' + c.id + '">' + c.name + ' (' + c.continent + ')</option>'; }).join('');
  var fromSel = document.getElementById('route-from');
  var toSel = document.getElementById('route-to');
  if (fromSel) fromSel.innerHTML = cityOpts;
  if (toSel) toSel.innerHTML = cityOpts;

  // 如果地图上有选中的城市，同步到下拉框
  if (MapEngine.selectedCityId && fromSel) fromSel.value = MapEngine.selectedCityId;

  var availableAircraft = state.aircraft.filter(function(a) {
    return a.status === 'active' && !state.routes.some(function(r) { return r.aircraftId === a.id; });
  });
  var acSel = document.getElementById('route-aircraft');
  if (acSel) {
    acSel.innerHTML = availableAircraft.length === 0 ?
      '<option value="">—— 无可用飞机 ——</option>' :
      availableAircraft.map(function(a) { return '<option value="' + a.id + '">' + a.name + ' (' + (getAircraftTemplate(a.template)||{}).name + ')</option>'; }).join('');
  }
}

function mapCreateRoute(fromId, toId) {
  var state = GS.get();
  if (!fromId || !toId || fromId === toId) {
    showToast('请选择两个不同的城市', 'warning');
    return;
  }
  // 找到可用飞机
  var availableAircraft = state.aircraft.filter(function(a) {
    return a.status === 'active' && !state.routes.some(function(r) { return r.aircraftId === a.id; });
  });
  if (availableAircraft.length === 0) {
    showToast('没有可用的飞机！请先去机库制造飞机', 'error');
    return;
  }
  // 尝试每架可用飞机
  var created = false;
  for (var i = 0; i < availableAircraft.length; i++) {
    var route = openRoute(state, fromId, toId, availableAircraft[i].id);
    if (route) { created = true; break; }
  }
  if (created) {
    showToast('航线开设成功！', 'success');
    refreshAllPanels();
  } else {
    showToast('无法开设航线，请检查航程是否足够', 'error');
  }
}

function uiCreateRoute() {
  var state = GS.get();
  var fromId = document.getElementById('route-from').value;
  var toId = document.getElementById('route-to').value;
  var acId = document.getElementById('route-aircraft').value;
  if (!fromId || !toId || !acId) { showToast('请完整填写航线信息', 'warning'); return; }
  var route = openRoute(state, fromId, toId, acId);
  if (route) {
    showToast('航线开设成功！', 'success');
    refreshAllPanels();
  }
}

/* ═══════════════ 机库面板 ═══════════════ */
function renderHangarPanel() {
  var state = GS.get();
  document.getElementById('hangar-count').textContent = state.aircraft.length + ' 架飞机';

  if (state.aircraft.length === 0) {
    document.getElementById('hangar-aircraft-list').innerHTML = '<div class="card card-body text-dim text-center" style="grid-column:1/-1;">机库空荡荡的…请先制造飞机</div>';
  } else {
    document.getElementById('hangar-aircraft-list').innerHTML = state.aircraft.map(function(a) {
      var t = getAircraftTemplate(a.template);
      if (!t) return '';
      var statusBadge = a.status === 'active' ? '<span class="badge badge-quest-side">运营中</span>' :
        (a.status === 'maintenance' ? '<span class="badge badge-rarity-common">需要维护</span>' : '<span class="badge badge-rarity-common">' + a.status + '</span>');
      return '<div class="card">' +
        '<div class="card-header"><span style="font-size:24px;">' + (t.icon || '✈️') + '</span><div><h4>' + a.name + '</h4>' + statusBadge + '</div></div>' +
        '<div class="card-body" style="font-size:12px;">' +
        '<p>型号：' + t.name + ' | 载客 ' + t.baseStats.seatCount + ' 人</p>' +
        '<p>航程：' + t.baseStats.maxRangeKm + 'km | 巡航速度：' + t.baseStats.cruiseSpeedKmh + 'km/h</p>' +
        '<p>距下次维护：' + Math.floor((t.maintenanceIntervalMonths * 30 * 10 - (a.flightHoursSinceMaintenance || 0)) / 30) + ' 天</p>' +
        '</div>' +
        (a.status === 'maintenance' ? '<div class="card-footer"><button class="btn btn-small" onclick="repairAndRefresh(\'' + a.id + '\')">🔧 维修 ($' + formatGold(Math.floor(t.manufacturingCost.gold * 0.1)) + ')</button></div>' : '') +
      '</div>';
    }).join('');
  }

  // 制造选择
  var templates = getAvailableTemplates(state);
  document.getElementById('build-template').innerHTML = templates.length === 0 ?
    '<option value="">—— 没有可制造的型号 ——</option>' :
    templates.map(function(t) {
      return '<option value="' + t.templateId + '">' + t.name + ' (💰' + formatGold(t.manufacturingCost.gold) + ' ⚙️' + t.manufacturingCost.parts + ')</option>';
    }).join('');

  var buildTemplateSel = document.getElementById('build-template');
  if (buildTemplateSel) {
    buildTemplateSel.onchange = function() {
      var tid = buildTemplateSel.value;
      var t = getAircraftTemplate(tid);
      if (!t) { document.getElementById('build-preview').textContent = ''; return; }
      document.getElementById('build-preview').innerHTML =
        '<p>航程：<strong>' + t.baseStats.maxRangeKm + 'km</strong> | 速度：<strong>' + t.baseStats.cruiseSpeedKmh + 'km/h</strong> | 载客：<strong>' + t.baseStats.seatCount + '人</strong></p>' +
        '<p class="text-dim" style="font-size:11px;">制造成本：💰$' + formatGold(t.manufacturingCost.gold) + ' ⚙️' + t.manufacturingCost.parts + ' | 耗时：' + t.manufacturingCost.timeMonths + '个月</p>';
    };
  }
}

function buildAircraft() {
  var state = GS.get();
  var tid = document.getElementById('build-template').value;
  var name = document.getElementById('build-name').value.trim();
  if (!tid) { showToast('请选择飞机型号', 'warning'); return; }
  var newAc = createAircraft(state, tid, name || undefined);
  if (newAc) {
    showToast('开始制造 ' + newAc.name + '！', 'success');
    refreshAllPanels();
  } else {
    showToast('资源不足或技术未解锁', 'error');
  }
}

function repairAndRefresh(aircraftId) {
  if (repairAircraft(GS.get(), aircraftId)) {
    refreshAllPanels();
  }
}

/* ═══════════════ 任务面板 ═══════════════ */
function renderQuestsPanel() {
  var state = GS.get();
  var ch = state.quests.mainLine.currentChapter;
  var quest = getMainQuestForChapter(ch);
  var prog = getMainQuestProgress(state, quest);

  document.getElementById('quest-main').innerHTML = quest ?
    '<h4 style="color:var(--clr-history-purple);">第' + ch + '章：' + quest.title + '</h4>' +
    '<p class="text-dim" style="font-size:12px;">' + quest.subtitle + '</p>' +
    '<p style="margin-top:8px;font-size:13px;">' + quest.narrativeTitle + '</p>' +
    '<div class="progress-wrap" style="margin-top:8px;"><div class="progress-bar"><div class="progress-fill" style="width:' + ((prog.done/prog.total)*100) + '%"></div></div><span class="progress-label">' + prog.done + '/' + prog.total + '</span></div>' +
    '<div style="margin-top:8px;">' + quest.objectives.map(function(obj) {
      var done = obj.check(state);
      return '<div style="font-size:12px;padding:3px 0;color:' + (done ? 'var(--clr-success-green)' : 'var(--clr-text-dim)') + '">' + (done ? '✅ ' : '☐ ') + obj.description + '</div>';
    }).join('') + '</div>' :
    '<p class="text-dim">所有主线已完成</p>';

  // 支线
  var activeSideQuests = state.quests.sideQuests.active;
  var availableSide = getAvailableSideQuests(state);
  document.getElementById('quest-side').innerHTML =
    (activeSideQuests.length === 0 && availableSide.length === 0 ? '<p class="text-dim">暂无可用的支线任务</p>' : '') +
    activeSideQuests.map(function(qid) {
      var q = SIDE_QUESTS.find(function(sq) { return sq.questId === qid; });
      if (!q) return '';
      var p = state.quests.sideQuests.progress[qid] || 0;
      return '<div class="card" style="margin-bottom:8px;padding:10px;">' +
        '<div class="flex-between"><strong>' + q.title + '</strong><span class="badge badge-rarity-' + q.tier + '">' + q.tier + '</span></div>' +
        '<p class="text-dim" style="font-size:11px;">' + q.narrative + '</p>' +
        '<div class="progress-wrap" style="margin-top:4px;"><div class="progress-bar"><div class="progress-fill" style="width:' + ((p/q.target)*100) + '%"></div></div><span class="progress-label">' + p + '/' + q.target + '</span></div>' +
      '</div>';
    }).join('') +
    (availableSide.length > 0 ? '<p class="text-dim" style="font-size:11px;margin-top:8px;">有 ' + availableSide.length + ' 个支线可能触发（概率触发）</p>' : '');

  // 番外
  var activeExtra = state.quests.extraQuests.active;
  var availableExtra = getAvailableExtraQuests(state);
  var completedExtra = state.quests.extraQuests.completed;
  document.getElementById('quest-extra').innerHTML =
    (activeExtra.length === 0 && availableExtra.length === 0 && completedExtra.length === 0 ? '<p class="text-dim">暂无可用的番外任务</p>' : '') +
    completedExtra.map(function(qid) {
      var q = EXTRA_QUESTS.find(function(eq) { return eq.questId === qid; });
      if (!q) return '';
      return '<div class="card" style="margin-bottom:8px;padding:10px;opacity:0.6;"><strong>✅ ' + q.title + '</strong><span class="badge badge-quest-extra" style="margin-left:8px;">已完成</span></div>';
    }).join('') +
    activeExtra.map(function(qid) {
      var q = EXTRA_QUESTS.find(function(eq) { return eq.questId === qid; });
      if (!q) return '';
      var p = state.quests.extraQuests.progress[qid] || 0;
      return '<div class="card" style="margin-bottom:8px;padding:10px;">' +
        '<div class="flex-between"><strong style="color:var(--clr-history-purple);">🌌 ' + q.title + '</strong><span class="badge badge-rarity-legendary">IF</span></div>' +
        '<p class="text-dim" style="font-size:11px;">' + q.narrative + '</p>' +
        '<div class="progress-wrap" style="margin-top:4px;"><div class="progress-bar"><div class="progress-fill" style="width:' + ((p/q.target)*100) + '%"></div></div><span class="progress-label">' + p + '/' + q.target + '</span></div>' +
      '</div>';
    }).join('') +
    (availableExtra.length > 0 ? '<button class="btn btn-small mt-sm" onclick="triggerExtraQuest()">🌌 触发番外任务（消耗🧠' + availableExtra[0].requiresInspiration + '灵感）</button>' : '');
}

function triggerExtraQuest() {
  var quest = tryTriggerExtraQuest(GS.get());
  if (quest) {
    showToast('番外任务触发：' + quest.title, 'success');
    refreshAllPanels();
  }
}

/* ═══════════════ 知识图鉴面板 ═══════════════ */
function renderKnowledgePanel() {
  var state = GS.get();
  var allCards = getAllKnowledgeCards();
  document.getElementById('knowledge-count').textContent = state.knowledgeCards.length + ' / ' + allCards.length + ' 已解锁';

  document.getElementById('knowledge-grid').innerHTML = allCards.map(function(card) {
    var unlocked = state.knowledgeCards.includes(card.id);
    return '<div class="collection-item' + (unlocked ? '' : ' locked') + '" onclick="' + (unlocked ? 'showKnowledgeDetail(\'' + card.id + '\')' : '') + '" style="' + (unlocked ? 'cursor:pointer;' : '') + '">' +
      '<div class="col-icon">' + (unlocked ? '📖' : '🔒') + '</div>' +
      '<div class="col-info"><div class="col-name">' + card.title + '</div><div class="col-desc">' + card.category + (card.relatedTech ? ' | 关联：' + (getTechNode(card.relatedTech)||{}).name || '' : '') + '</div></div>' +
    '</div>';
  }).join('');

  document.getElementById('knowledge-detail').innerHTML = '';
}

function showKnowledgeDetail(cardId) {
  var card = getKnowledgeCard(cardId);
  if (!card) return;
  showModal('📖 ' + card.title,
    '<p style="line-height:1.8;">' + card.content + '</p>' +
    '<div class="card mt-sm"><div class="card-header"><h4>🎮 游戏内影响</h4></div><div class="card-body"><p class="text-dim">' + card.gameImpact + '</p></div></div>' +
    (card.relatedTech ? '<p class="text-dim mt-sm" style="font-size:11px;">关联科技：' + ((getTechNode(card.relatedTech) || {}).name || card.relatedTech) + '</p>' : '')
  );
}

/* ═══════════════ 存档面板 ═══════════════ */
function renderSavesPanel() {
  var state = GS.get();
  var manualSaves = [];
  for (var i = 1; i <= GAME.MAX_MANUAL_SAVES; i++) {
    var raw = lsGetJSON(getSaveKey(i));
    manualSaves.push({ slot: i, data: raw });
  }

  document.getElementById('manual-save-slots').innerHTML = manualSaves.map(function(s) {
    if (s.data) {
      var m = s.data.saveMeta;
      var gs = s.data.gameState;
      return '<div class="card" style="padding:10px;">' +
        '<div class="flex-between"><strong>槽位 ' + s.slot + '</strong><span class="text-dim" style="font-size:11px;">' + formatTimestamp(m.updatedAt) + '</span></div>' +
        '<div class="text-dim" style="font-size:12px;">' + (gs.companyName || '未命名') + ' | ' + formatDate(gs.inGameYear, gs.inGameMonth) + ' | 💰$' + formatGold(gs.resources.gold) + '</div>' +
        '<div class="flex-row" style="margin-top:8px;gap:6px;">' +
        '<button class="btn btn-small btn-gold" onclick="loadFromSlot(' + s.slot + ')">📂 读取</button>' +
        '<button class="btn btn-small btn-danger" onclick="deleteSlot(' + s.slot + ')">🗑 删除</button>' +
        '</div></div>';
    } else {
      return '<div class="card" style="padding:10px;opacity:0.5;"><div class="text-center text-dim">槽位 ' + s.slot + ' — 空</div></div>';
    }
  }).join('');

  var autoSaves = [];
  for (var j = 1; j <= GAME.MAX_AUTO_SAVES; j++) {
    var raw2 = lsGetJSON(getAutoSaveKey('auto_' + j));
    autoSaves.push({ slot: j, data: raw2 });
  }
  document.getElementById('auto-save-slots').innerHTML = autoSaves.map(function(s) {
    if (s.data) {
      var m = s.data.saveMeta;
      var gs = s.data.gameState;
      return '<div class="card" style="padding:10px;">' +
        '<div class="flex-between"><strong>自动存档 ' + s.slot + '</strong><span class="text-dim" style="font-size:11px;">' + formatTimestamp(m.updatedAt) + '</span></div>' +
        '<div class="text-dim" style="font-size:12px;">' + (gs.companyName || '未命名') + ' | ' + formatDate(gs.inGameYear, gs.inGameMonth) + ' | 💰$' + formatGold(gs.resources.gold) + '</div>' +
        '<button class="btn btn-small btn-gold mt-sm" onclick="loadFromAutoSlot(' + s.slot + ')">📂 读取</button>' +
      '</div>';
    } else {
      return '<div class="card" style="padding:10px;opacity:0.5;"><div class="text-center text-dim">自动存档 ' + s.slot + ' — 空</div></div>';
    }
  }).join('');
}

function manualSave() {
  var state = GS.get();
  var slot = findEmptySlot();
  if (slot === -1) {
    showConfirm('存档槽位已满', '所有10个手动存档槽位已被占用。是否覆盖最早的存档？',
      function() {
        var saves = getAllManualSaves();
        saves.sort(function(a, b) { return a.saveMeta.updatedAt - b.saveMeta.updatedAt; });
        if (saves[0] && saveGame(state, saves[0].saveMeta.slotId)) {
          showToast('已覆盖最早存档（槽位' + saves[0].saveMeta.slotId + '）', 'success');
          refreshAllPanels();
        }
      }
    );
    return;
  }
  if (saveGame(state, slot)) {
    showToast('保存成功！（槽位' + slot + '）', 'success');
    refreshAllPanels();
  } else {
    showToast('保存失败，请检查浏览器存储空间', 'error');
  }
}

function loadFromSlot(slot) {
  showConfirm('读取存档', '确定要读取槽位 ' + slot + ' 的存档吗？当前未保存的进度将丢失。',
    function() {
      var data = loadGame(slot);
      if (data) {
        restoreGameState(data);
        GS._state.lastSavedAt = Date.now();
        showToast('存档读取成功！', 'success');
        switchPanel('panel-dashboard');
        refreshAllPanels();
      } else {
        showToast('存档读取失败', 'error');
      }
    }
  );
}

function loadFromAutoSlot(slot) {
  var key = getAutoSaveKey('auto_' + slot);
  var raw = lsGetJSON(key);
  if (!raw) { showToast('存档不存在', 'error'); return; }
  showConfirm('读取自动存档', '确定要读取自动存档 ' + slot + ' 吗？',
    function() {
      restoreGameState(raw);
      GS._state.lastSavedAt = Date.now();
      showToast('自动存档读取成功！', 'success');
      switchPanel('panel-dashboard');
      refreshAllPanels();
    }
  );
}

function deleteSlot(slot) {
  showConfirm('删除存档', '确定要删除槽位 ' + slot + ' 的存档吗？此操作不可撤销。',
    function() {
      deleteSave(slot);
      showToast('存档已删除', 'success');
      refreshAllPanels();
    }
  );
}

/* ═══════════════ 通用刷新 ═══════════════ */
function refreshAllPanels() {
  renderTopBar();
  var activePanel = document.querySelector('.panel.active');
  if (!activePanel) return;
  var panelId = activePanel.id;
  switch (panelId) {
    case 'panel-era-select': renderEraSelectPanel(); break;
    case 'panel-dashboard': renderDashboard(); break;
    case 'panel-lab': renderLabPanel(); break;
    case 'panel-routes': renderRoutesPanel(); break;
    case 'panel-hangar': renderHangarPanel(); break;
    case 'panel-quests': renderQuestsPanel(); break;
    case 'panel-knowledge': renderKnowledgePanel(); break;
    case 'panel-saves': renderSavesPanel(); break;
  }
}
