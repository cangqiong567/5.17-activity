// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 时代配置数据
// ═══════════════════════════════════════════════════════

const ERA_CONFIGS = {
  pioneer: {
    eraId: 'pioneer',
    eraName: '先驱时代',
    icon: '🪶',
    difficulty: 3,
    difficultyLabel: '★★★',
    startYear: 1903,
    endYear: 1918,
    description: '人类首次征服天空的时代。从莱特兄弟的简陋飞行器到一战中的侦察机，这是勇气与实验的年代。',
    recommendedFor: '喜欢从零创造、体验航空起源的硬核玩家',
    startingConditions: {
      initialFunds: 5000,
      initialPrestige: 10,
      startingTechs: ['tech_basic_flight', 'tech_wooden_biplane', 'tech_basic_engine'],
      availableCities: ['city_kitty_hawk', 'city_paris', 'city_london', 'city_berlin', 'city_washington'],
      rivalCount: 1,
      rivalStrength: 'weak'
    },
    mainQuestStartChapter: 1,
    totalMainChapters: 24,
    skippedContentWarning: [],
    skippedKnowledgeCards: [],
    skippedAchievements: []
  },
  golden_age: {
    eraId: 'golden_age',
    eraName: '黄金时代',
    icon: '✈️',
    difficulty: 2,
    difficultyLabel: '★★☆',
    startYear: 1919,
    endYear: 1939,
    description: '战后航空业爆发式增长。跨大西洋飞行、豪华客舱、环球航线——这是商业航空的黎明。',
    recommendedFor: '想体验经典航空史的平衡型玩家',
    startingConditions: {
      initialFunds: 50000,
      initialPrestige: 100,
      startingTechs: ['tech_mature_biplane', 'tech_multi_engine', 'tech_basic_instruments', 'tech_radio_navigation'],
      availableCities: ['city_london','city_paris','city_new_york','city_berlin','city_chicago','city_tokyo','city_shanghai','city_rome','city_cairo','city_sydney','city_mumbai','city_buenos_aires'],
      rivalCount: 4,
      rivalStrength: 'medium'
    },
    mainQuestStartChapter: 9,
    totalMainChapters: 24,
    skippedContentWarning: ['先驱时代专属事件 ×3 将不可触发', '先驱时代知识卡片 ×8 将自动解锁', '先驱时代成就 ×2 将不可获得'],
    skippedEraId: 'pioneer',
    skippedKnowledgeCards: ['KC_001','KC_002','KC_003','KC_004','KC_005','KC_006','KC_007','KC_008'],
    skippedAchievements: ['ACH_first_flight', 'ACH_early_bird']
  },
  jet_revolution: {
    eraId: 'jet_revolution',
    eraName: '喷气革命',
    icon: '🚀',
    difficulty: 1,
    difficultyLabel: '★☆☆',
    startYear: 1945,
    endYear: 1970,
    description: '喷气引擎改变了一切。速度翻倍、航程延伸、乘客数量激增——航空进入大众化时代。',
    recommendedFor: '追求速度感和现代经营的玩家',
    startingConditions: {
      initialFunds: 500000,
      initialPrestige: 300,
      startingTechs: ['tech_piston_peak','tech_jet_prototype','tech_pressurized_cabin','tech_all_metal_construction'],
      availableCities: ['city_london','city_paris','city_new_york','city_berlin','city_chicago','city_tokyo','city_shanghai','city_rome','city_cairo','city_sydney','city_mumbai','city_buenos_aires','city_los_angeles','city_moscow','city_dubai','city_singapore','city_amsterdam','city_hongkong','city_frankfurt','city_madrid','city_istanbul','city_seoul','city_bangkok','city_sao_paulo','city_toronto','city_mexico_city','city_johannesburg','city_kuala_lumpur','city_jakarta','city_sydney'],
      rivalCount: 12,
      rivalStrength: 'strong'
    },
    mainQuestStartChapter: 16,
    totalMainChapters: 24,
    skippedContentWarning: ['先驱时代专属事件 ×3 不可触发','黄金时代专属事件 ×5 不可触发','前期知识卡片 ×15 自动解锁','前期成就 ×5 不可获得'],
    skippedEraIds: ['pioneer','golden_age'],
    skippedKnowledgeCards: ['KC_001','KC_002','KC_003','KC_004','KC_005','KC_006','KC_007','KC_008','KC_009','KC_010','KC_011','KC_012','KC_013','KC_014','KC_015'],
    skippedAchievements: ['ACH_first_flight','ACH_early_bird','ACH_transatlantic','ACH_golden_age_starter']
  },
  modern_era: {
    eraId: 'modern_era',
    eraName: '现代纪元',
    icon: '🌐',
    difficulty: 4,
    difficultyLabel: '★★★★',
    startYear: 1970,
    endYear: 2026,
    description: '宽体机、数字化航电、环保挑战。这是一个效率至上但也充满不确定性的时代。',
    recommendedFor: '高难度挑战者 / 想快速体验结局的玩家',
    startingConditions: {
      initialFunds: 5000000,
      initialPrestige: 600,
      startingTechs: ['tech_wide_body','tech_turbofan_mature','tech_efb_system','tech_composite_materials'],
      availableCities: ['ALL_CITIES'],
      rivalCount: 25,
      rivalStrength: 'very_strong'
    },
    mainQuestStartChapter: 22,
    totalMainChapters: 24,
    skippedContentWarning: ['前期所有事件不可触发','大部分知识卡片自动解锁','仅剩最后3章主线剧情'],
    skippedEraIds: ['pioneer','golden_age','jet_revolution'],
    skippedKnowledgeCards: 'ALL_EXCEPT_MODERN',
    skippedAchievements: 'ALL_PREVIOUS'
  }
};

function getEraConfig(eraId) {
  return ERA_CONFIGS[eraId] || ERA_CONFIGS[ERAS.PIONEER];
}
