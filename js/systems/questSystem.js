// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 任务系统
// ═══════════════════════════════════════════════════════

function checkMainQuestCompletion(state) {
  const currentChapter = state.quests.mainLine.currentChapter;
  const quest = getMainQuestForChapter(currentChapter);
  if (!quest) return { completed: false, quest: null };

  const allDone = quest.objectives.every(function(obj) {
    return obj.check(state);
  });

  return { completed: allDone, quest: quest, progress: getMainQuestProgress(state, quest) };
}

function getMainQuestProgress(state, quest) {
  if (!quest) return { done: 0, total: 0 };
  const done = quest.objectives.filter(function(obj) { return obj.check(state); }).length;
  return { done: done, total: quest.objectives.length };
}

function completeMainQuest(state) {
  const currentChapter = state.quests.mainLine.currentChapter;
  const quest = getMainQuestForChapter(currentChapter);
  if (!quest) return null;

  // 发放奖励
  if (quest.rewards) {
    addResources(state, quest.rewards);
    if (quest.rewards.unlocks && quest.rewards.unlocks.length > 0) {
      quest.rewards.unlocks.forEach(function(techId) {
        if (!state.techTree.unlocked.includes(techId)) {
          state.techTree.unlocked.push(techId);
        }
      });
    }
  }

  // 推进章节
  state.quests.mainLine.completedChapters.push(currentChapter);
  state.quests.mainLine.currentChapter = Math.min(currentChapter + 1, 24);
  state.quests.mainLine.objectives = {};

  // 解锁知识卡片
  if (quest.rewards && quest.rewards.knowledgeCards) {
    quest.rewards.knowledgeCards.forEach(function(kcId) {
      if (!state.knowledgeCards.includes(kcId)) {
        state.knowledgeCards.push(kcId);
      }
    });
  }

  EventBus.emit('chapterCompleted', { chapter: currentChapter, quest: quest });
  return quest;
}

function tryTriggerSideQuest(state) {
  const available = getAvailableSideQuests(state);
  if (available.length === 0) return null;

  for (let i = 0; i < available.length; i++) {
    if (Math.random() < available[i].probability) {
      if (!state.quests.sideQuests.active.includes(available[i].questId)) {
        state.quests.sideQuests.active.push(available[i].questId);
        state.quests.sideQuests.progress[available[i].questId] = 0;
        EventBus.emit('sideQuestTriggered', { quest: available[i] });
        return available[i];
      }
    }
  }
  return null;
}

function advanceSideQuestProgress(state, questId) {
  const quest = SIDE_QUESTS.find(function(q) { return q.questId === questId; });
  if (!quest) return;
  const current = state.quests.sideQuests.progress[questId] || 0;
  const newProgress = Math.min(current + 1, quest.target);
  state.quests.sideQuests.progress[questId] = newProgress;
  if (newProgress >= quest.target) {
    completeSideQuest(state, questId);
  }
}

function completeSideQuest(state, questId) {
  const quest = SIDE_QUESTS.find(function(q) { return q.questId === questId; });
  if (!quest) return;
  state.quests.sideQuests.completed.push(questId);
  state.quests.sideQuests.active = state.quests.sideQuests.active.filter(function(id) { return id !== questId; });
  if (quest.rewards) {
    addResources(state, quest.rewards);
    if (quest.rewards.knowledgeCards) {
      quest.rewards.knowledgeCards.forEach(function(kcId) {
        if (!state.knowledgeCards.includes(kcId)) state.knowledgeCards.push(kcId);
      });
    }
  }
  EventBus.emit('sideQuestCompleted', { questId: questId, quest: quest });
}

function tryTriggerExtraQuest(state) {
  const available = getAvailableExtraQuests(state);
  if (available.length === 0) return null;
  const quest = available[0];
  state.quests.extraQuests.active.push(quest.questId);
  EventBus.emit('extraQuestTriggered', { quest: quest });
  return quest;
}

function advanceExtraQuestProgress(state, questId) {
  const quest = EXTRA_QUESTS.find(function(q) { return q.questId === questId; });
  if (!quest) return;
  const current = state.quests.extraQuests.progress[questId] || 0;
  const newProgress = Math.min(current + 1, quest.target);
  state.quests.extraQuests.progress[questId] = newProgress;
  if (newProgress >= quest.target) {
    completeExtraQuest(state, questId);
  }
}

function completeExtraQuest(state, questId) {
  const quest = EXTRA_QUESTS.find(function(q) { return q.questId === questId; });
  if (!quest) return;
  state.quests.extraQuests.completed.push(questId);
  state.quests.extraQuests.active = state.quests.extraQuests.active.filter(function(id) { return id !== questId; });
  if (quest.rewards) {
    addResources(state, quest.rewards);
    if (quest.rewards.knowledgeCards) {
      quest.rewards.knowledgeCards.forEach(function(kcId) {
        if (!state.knowledgeCards.includes(kcId)) state.knowledgeCards.push(kcId);
      });
    }
  }
  EventBus.emit('extraQuestCompleted', { questId: questId, quest: quest });
}
