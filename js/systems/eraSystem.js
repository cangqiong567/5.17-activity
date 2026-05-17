// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 时代系统
// ═══════════════════════════════════════════════════════

function initEra(state, eraId) {
  const era = getEraConfig(eraId);
  if (!era) return false;

  state.era = eraId;
  state.startEra = eraId;
  state.inGameYear = era.startYear;
  state.inGameMonth = 1;
  state.resources.gold = era.startingConditions.initialFunds;
  state.resources.prestige = era.startingConditions.initialPrestige;
  state.resources.parts = Math.floor(era.startingConditions.initialFunds / 20);
  state.resources.inspiration = 50;
  state.resources.stardust = 0;
  state.techTree.unlocked = [...(era.startingConditions.startingTechs || [])];
  state.techTree.inProgress = {};
  state.techTree.skipped = [];
  state.businessLevel = calcBusinessLevel({
    gold: state.resources.gold,
    prestige: state.resources.prestige
  });

  if (era.skippedKnowledgeCards && Array.isArray(era.skippedKnowledgeCards)) {
    state.knowledgeCards = [...era.skippedKnowledgeCards];
  }

  const startChapter = era.mainQuestStartChapter || 1;
  state.quests.mainLine.currentChapter = startChapter;
  state.quests.mainLine.completedChapters = [];
  for (let i = 1; i < startChapter; i++) {
    state.quests.mainLine.completedChapters.push(i);
  }
  state.quests.mainLine.objectives = {};

  state.aircraft = [];
  state.routes = [];
  state.eventFlags = {};
  state.rivals = [];

  return true;
}

function getEraAvailableCities(state) {
  const era = getEraConfig(state.era);
  if (!era) return [];
  const cityIds = era.startingConditions.availableCities;
  if (cityIds.length === 1 && cityIds[0] === 'ALL_CITIES') {
    return Object.values(CITIES);
  }
  return cityIds.map(function(id) { return CITIES[id]; }).filter(Boolean);
}

function getCurrentEraConfig(state) {
  return getEraConfig(state.era);
}
