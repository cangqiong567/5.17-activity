// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 常量定义
// ═══════════════════════════════════════════════════════

const GAME = {
  VERSION: '1.0.0',
  NAME: '云端筑梦师',
  MAX_MANUAL_SAVES: 10,
  MAX_AUTO_SAVES: 3,
  AUTO_SAVE_INTERVAL_MONTHS: 6,
  SAVE_PREFIX: 'sky_dreamer_save_',
  AUTO_SAVE_PREFIX: 'sky_dreamer_auto_'
};

const ERAS = {
  PIONEER: 'pioneer',
  GOLDEN_AGE: 'golden_age',
  JET_REVOLUTION: 'jet_revolution',
  MODERN_ERA: 'modern_era'
};

const QUEST_TYPES = {
  MAIN: 'main',
  SIDE: 'side',
  EXTRA: 'extra',
  DAILY: 'daily'
};

const QUEST_TIERS = {
  COMMON: 'common',
  RARE: 'rare',
  EPIC: 'epic',
  LEGENDARY: 'legendary'
};

const QUEST_STATUS = {
  LOCKED: 'locked',
  AVAILABLE: 'available',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  EXPIRED: 'expired'
};

const TECH_STATUS = {
  LOCKED: 'locked',
  AVAILABLE: 'available',
  IN_PROGRESS: 'in_progress',
  UNLOCKED: 'unlocked'
};

const RESOURCES = {
  GOLD: 'gold',
  PRESTIGE: 'prestige',
  PARTS: 'parts',
  INSPIRATION: 'inspiration',
  STARDUST: 'stardust'
};

const RESOURCE_LABELS = {
  gold: '金币',
  prestige: '声望',
  parts: '零件',
  inspiration: '灵感',
  stardust: '星尘'
};

const RESOURCE_ICONS = {
  gold: '💰',
  prestige: '🏅',
  parts: '⚙️',
  inspiration: '🧠',
  stardust: '💎'
};

const MONTH_NAMES = ['春', '春', '春', '夏', '夏', '夏', '秋', '秋', '秋', '冬', '冬', '冬'];

const AIRCRAFT_STATUS = {
  IN_DESIGN: 'in_design',
  IN_PRODUCTION: 'in_production',
  ACTIVE: 'active',
  MAINTENANCE: 'maintenance',
  RETIRED: 'retired'
};

const BUSINESS_LEVELS = [
  { lv:1,  name:'街头作坊',     gold:5000,        prestige:10,   maxRoutes:2,  maxAircraft:2  },
  { lv:2,  name:'区域航司',     gold:50000,       prestige:100,  maxRoutes:5,  maxAircraft:5  },
  { lv:3,  name:'国家航司',     gold:500000,      prestige:300,  maxRoutes:10, maxAircraft:12 },
  { lv:4,  name:'洲际巨头',     gold:5000000,     prestige:600,  maxRoutes:20, maxAircraft:25 },
  { lv:5,  name:'全球联盟',     gold:50000000,    prestige:1000, maxRoutes:40, maxAircraft:50 },
  { lv:6,  name:'航空霸主',     gold:200000000,   prestige:2000, maxRoutes:60, maxAircraft:80 },
  { lv:7,  name:'天空帝国',     gold:1000000000,  prestige:4000, maxRoutes:80, maxAircraft:120 },
  { lv:8,  name:'太阳永不落',   gold:5000000000,  prestige:8000, maxRoutes:100,maxAircraft:180 },
  { lv:9,  name:'星际黎明',     gold:20000000000, prestige:15000,maxRoutes:150,maxAircraft:250 },
  { lv:10, name:'云端筑梦师',   gold:100000000000,prestige:30000,maxRoutes:-1, maxAircraft:-1  }
];

const EVT_TYPES = {
  MILESTONE: 'milestone',
  WAR: 'war',
  ECONOMIC: 'economic',
  TECH_BREAKTHROUGH: 'tech_breakthrough',
  REGULATION: 'regulation',
  CRISIS: 'crisis',
  RANDOM: 'random'
};

const PANELS = {
  SPLASH: 'splash-screen',
  ERA_SELECT: 'panel-era-select',
  DASHBOARD: 'panel-dashboard',
  LAB: 'panel-lab',
  ROUTES: 'panel-routes',
  HANGAR: 'panel-hangar',
  QUESTS: 'panel-quests',
  KNOWLEDGE: 'panel-knowledge',
  SAVES: 'panel-saves'
};

const CHAPTER_START = {
  [ERAS.PIONEER]: 1,
  [ERAS.GOLDEN_AGE]: 9,
  [ERAS.JET_REVOLUTION]: 16,
  [ERAS.MODERN_ERA]: 22
};
