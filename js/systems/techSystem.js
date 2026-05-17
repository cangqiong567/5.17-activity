// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 科技研发系统
// ═══════════════════════════════════════════════════════

function getAvailableResearch(state) {
  const unlocked = state.techTree.unlocked;
  const inProgress = Object.keys(state.techTree.inProgress || {});

  return Object.values(TECH_TREE).filter(function(tech) {
    if (unlocked.includes(tech.nodeId)) return false;
    if (inProgress.includes(tech.nodeId)) return false;
    // 检查前置科技
    if (tech.prerequisites.length === 0) return true;
    return tech.prerequisites.every(function(pre) { return unlocked.includes(pre); });
  });
}

function getInProgressResearch(state) {
  const result = [];
  const inProgress = state.techTree.inProgress || {};
  Object.keys(inProgress).forEach(function(techId) {
    const tech = getTechNode(techId);
    if (tech) {
      result.push({
        tech: tech,
        progress: inProgress[techId],
        cost: tech.researchCost
      });
    }
  });
  return result;
}

function startResearch(state, techId) {
  const tech = getTechNode(techId);
  if (!tech) return false;

  // 检查前置
  if (tech.prerequisites.length > 0) {
    const allPreUnlocked = tech.prerequisites.every(function(pre) {
      return state.techTree.unlocked.includes(pre);
    });
    if (!allPreUnlocked) return false;
  }

  // 检查资源
  const cost = tech.researchCost;
  if (!checkResources(state, {
    gold: cost.gold,
    parts: cost.parts,
    inspiration: cost.inspiration
  })) return false;

  // 扣除资源
  deductResources(state, {
    gold: cost.gold,
    parts: cost.parts,
    inspiration: cost.inspiration
  });

  // 开始研究
  if (!state.techTree.inProgress) state.techTree.inProgress = {};
  state.techTree.inProgress[techId] = 0;
  EventBus.emit('researchStarted', { techId: techId });
  return true;
}

function advanceResearch(state) {
  if (!state.techTree.inProgress) return;
  const techIds = Object.keys(state.techTree.inProgress);
  if (techIds.length === 0) return;

  techIds.forEach(function(techId) {
    state.techTree.inProgress[techId] = (state.techTree.inProgress[techId] || 0) + 1;
    const tech = getTechNode(techId);
    if (!tech) return;
    if (state.techTree.inProgress[techId] >= (tech.researchCost.timeMonths || 3)) {
      // 研究完成
      completeResearch(state, techId);
    }
  });
}

function completeResearch(state, techId) {
  const tech = getTechNode(techId);
  if (!tech) return;

  // 解锁科技
  if (!state.techTree.unlocked.includes(techId)) {
    state.techTree.unlocked.push(techId);
  }
  delete state.techTree.inProgress[techId];

  // 解锁关联知识卡片
  if (tech.associatedKnowledgeCard && !state.knowledgeCards.includes(tech.associatedKnowledgeCard)) {
    state.knowledgeCards.push(tech.associatedKnowledgeCard);
  }

  EventBus.emit('researchCompleted', { techId: techId, tech: tech });
}
