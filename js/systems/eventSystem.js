// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 历史事件系统
// ═══════════════════════════════════════════════════════

let _activeEventEffects = {};

function checkFixedEvents(state) {
  const year = state.inGameYear;
  const month = state.inGameMonth;
  const triggered = [];

  FIXED_EVENTS.forEach(function(event) {
    const flagKey = 'evt_' + event.eventId;
    if (state.eventFlags[flagKey]) return; // 已触发过
    if (event.year === year && event.month === month) {
      state.eventFlags[flagKey] = true;
      triggered.push(event);
      applyEventEffects(state, event);
    }
  });

  return triggered;
}

function checkRandomEvent(state) {
  // 每月5%概率触发随机事件
  if (Math.random() > 0.05) return null;
  const event = getRandomEvent();
  applyEventEffects(state, event);
  return event;
}

function applyEventEffects(state, event) {
  if (!event.effects) return;

  const eff = event.effects;

  if (eff.prestige) state.resources.prestige += eff.prestige;
  if (eff.goldLoss_percent) {
    state.resources.gold = Math.floor(state.resources.gold * (1 - eff.goldLoss_percent));
  }
  if (eff.inspiration) state.resources.inspiration += eff.inspiration;
  if (eff.parts) state.resources.parts += eff.parts;
  if (eff.gold) state.resources.gold += eff.gold;

  if (eff.globalDemandMod) {
    state._eventDemandMod = (state._eventDemandMod || 1.0) + eff.globalDemandMod;
    _activeEventEffects.demandMod = eff.globalDemandMod;
    _activeEventEffects.demandModDuration = eff.durationMonths || 6;
  }

  if (eff.techBoost && !state.techTree.unlocked.includes(eff.techBoost)) {
    state.techTree.unlocked.push(eff.techBoost);
  }

  if (eff.unlockKnowledgeCards) {
    eff.unlockKnowledgeCards.forEach(function(kcId) {
      if (!state.knowledgeCards.includes(kcId)) state.knowledgeCards.push(kcId);
    });
  }
}

function applyPlayerChoice(state, event, choiceId) {
  if (!event.choices) return null;
  const choice = event.choices.find(function(c) { return c.id === choiceId; });
  if (!choice) return null;

  if (choice.effects) {
    if (choice.effects.gold) state.resources.gold += choice.effects.gold;
    if (choice.effects.prestige) state.resources.prestige += choice.effects.prestige;
    if (choice.effects.inspiration) state.resources.inspiration += choice.effects.inspiration;
    if (choice.effects.unlockTech && !state.techTree.unlocked.includes(choice.effects.unlockTech)) {
      state.techTree.unlocked.push(choice.effects.unlockTech);
    }
    if (choice.effects.techBoostAll) {
      // 加速所有正在研究的科技
      if (state.techTree.inProgress) {
        Object.keys(state.techTree.inProgress).forEach(function(techId) {
          state.techTree.inProgress[techId] += 3;
        });
      }
    }
    if (choice.effects.militaryBonus) {
      state._eventMilitaryBonus = choice.effects.militaryBonus;
    }
  }

  EventBus.emit('choiceMade', { event: event, choice: choice });
  return choice;
}

function tickEventEffects(state) {
  if (_activeEventEffects.demandModDuration > 0) {
    _activeEventEffects.demandModDuration--;
    if (_activeEventEffects.demandModDuration === 0) {
      state._eventDemandMod = (state._eventDemandMod || 1.0) - _activeEventEffects.demandMod;
      _activeEventEffects.demandMod = 0;
    }
  }
}

function getActiveEventEffects() {
  return _activeEventEffects;
}
