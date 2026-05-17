// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 科技树数据 (MVP: 15个核心技术节点)
// ═══════════════════════════════════════════════════════

const TECH_TREE = {
  tech_basic_flight: {
    nodeId:'tech_basic_flight', name:'基础飞行力学', category:'aerodynamics', era:'pioneer', tier:1,
    description:'理解升力、阻力、推力和重力的相互关系，是一切飞行的理论基础。',
    prerequisites:[], researchCost:{gold:300,parts:20,inspiration:5,timeMonths:3},
    effects:{statModifiers:{liftEfficiency:'+10%',takeoffDistance:'-5%'}},
    associatedKnowledgeCard:'KC_001', icon:'📐'
  },
  tech_wooden_biplane: {
    nodeId:'tech_wooden_biplane', name:'木制双翼结构', category:'structures', era:'pioneer', tier:1,
    description:'云杉木框架+亚麻布蒙皮，轻盈但脆弱。双翼设计提供足够升力面积。',
    prerequisites:[], researchCost:{gold:400,parts:30,inspiration:5,timeMonths:3},
    effects:{unlocksAircraft:['ac_flyer_modified']},
    associatedKnowledgeCard:'KC_002', icon:'🪵'
  },
  tech_basic_engine: {
    nodeId:'tech_basic_engine', name:'轻型内燃机', category:'propulsion', era:'pioneer', tier:1,
    description:'将汽车发动机改造为航空用途，推重比是核心挑战。',
    prerequisites:[], researchCost:{gold:500,parts:40,inspiration:5,timeMonths:4},
    effects:{statModifiers:{enginePower:'+15%',reliability:'+10%'}},
    associatedKnowledgeCard:'KC_003', icon:'🔧'
  },
  tech_wing_profile: {
    nodeId:'tech_wing_profile', name:'翼型原理优化', category:'aerodynamics', era:'pioneer', tier:2,
    description:'通过风洞实验理解不同翼型截面的升阻比特性和失速临界角。',
    prerequisites:['tech_basic_flight'], researchCost:{gold:800,parts:50,inspiration:15,timeMonths:5},
    effects:{statModifiers:{liftEfficiency:'+20%',takeoffDistance:'-15%'}},
    associatedKnowledgeCard:'KC_004', icon:'🌬️'
  },
  tech_mature_biplane: {
    nodeId:'tech_mature_biplane', name:'成熟双翼设计', category:'structures', era:'golden_age', tier:2,
    description:'改进的结构设计和更坚固的起落架，支持更大起飞重量。',
    prerequisites:['tech_wooden_biplane'], researchCost:{gold:1200,parts:80,inspiration:20,timeMonths:6},
    effects:{unlocksAircraft:['ac_mature_biplane'],statModifiers:{payload:'+25%',durability:'+15%'}},
    associatedKnowledgeCard:'KC_005', icon:'🛩️'
  },
  tech_multi_engine: {
    nodeId:'tech_multi_engine', name:'多发动机技术', category:'propulsion', era:'golden_age', tier:2,
    description:'双发甚至三发布局大幅提升航程和安全冗余，越洋航线成为可能。',
    prerequisites:['tech_basic_engine'], researchCost:{gold:2000,parts:120,inspiration:25,timeMonths:8},
    effects:{unlocksAircraft:['ac_multi_engine'],statModifiers:{enginePower:'+40%'}},
    associatedKnowledgeCard:'KC_006', icon:'🔧🔧'
  },
  tech_basic_instruments: {
    nodeId:'tech_basic_instruments', name:'基础仪表飞行', category:'avionics', era:'golden_age', tier:2,
    description:'地平仪、高度表和罗盘使飞行员能在云中保持姿态，夜间飞行成为可能。',
    prerequisites:[], researchCost:{gold:600,parts:40,inspiration:15,timeMonths:4},
    effects:{statModifiers:{reliability:'+20%',nightOps:'unlock'}},
    associatedKnowledgeCard:'KC_007', icon:'🧭'
  },
  tech_radio_navigation: {
    nodeId:'tech_radio_navigation', name:'无线电导航', category:'avionics', era:'golden_age', tier:2,
    description:'无线电指向标和ADF导航使飞行员能在恶劣天气中找到方向。',
    prerequisites:['tech_basic_instruments'], researchCost:{gold:1000,parts:60,inspiration:20,timeMonths:5},
    effects:{statModifiers:{routeEfficiency:'+15%',safety:'+10%'}},
    associatedKnowledgeCard:'KC_008', icon:'📡'
  },
  tech_all_metal_monoplane: {
    nodeId:'tech_all_metal_monoplane', name:'全金属单翼', category:'structures', era:'golden_age', tier:3,
    description:'硬铝蒙皮+悬臂单翼，淘汰双翼木结构，速度与航程实现质的飞跃。',
    prerequisites:['tech_mature_biplane'], researchCost:{gold:4000,parts:200,inspiration:40,timeMonths:10},
    effects:{unlocksAircraft:['ac_all_metal'],statModifiers:{liftEfficiency:'+30%',drag:'-25%',payload:'+40%'}},
    associatedKnowledgeCard:'KC_009', icon:'🛫'
  },
  tech_retractable_gear: {
    nodeId:'tech_retractable_gear', name:'可收放起落架', category:'structures', era:'golden_age', tier:3,
    description:'起飞后收入机身或机翼，减少巡航阻力约20%。',
    prerequisites:['tech_all_metal_monoplane'], researchCost:{gold:2500,parts:150,inspiration:30,timeMonths:7},
    effects:{statModifiers:{drag:'-20%',cruiseSpeed:'+15%'}},
    associatedKnowledgeCard:'KC_010', icon:'⚙️'
  },
  tech_pressurized_cabin: {
    nodeId:'tech_pressurized_cabin', name:'增压座舱', category:'structures', era:'golden_age', tier:3,
    description:'维持舱内气压使飞机能在万米高空巡航，避开天气，降低油耗。',
    prerequisites:['tech_all_metal_monoplane'], researchCost:{gold:3500,parts:180,inspiration:35,timeMonths:9},
    effects:{statModifiers:{maxAltitude:'+100%',fuelEfficiency:'+20%',passengerComfort:'+30%'}},
    associatedKnowledgeCard:'KC_011', icon:'🔒'
  },
  tech_piston_peak: {
    nodeId:'tech_piston_peak', name:'巅峰活塞引擎', category:'propulsion', era:'golden_age', tier:3,
    description:'星型气冷发动机达到活塞技术的巅峰——普惠R-4360拥有28个气缸。',
    prerequisites:['tech_multi_engine'], researchCost:{gold:5000,parts:250,inspiration:40,timeMonths:12},
    effects:{statModifiers:{enginePower:'+50%',reliability:'+25%'}},
    associatedKnowledgeCard:'KC_012', icon:'🔥'
  },
  tech_all_metal_construction: {
    nodeId:'tech_all_metal_construction', name:'全金属结构工艺', category:'structures', era:'jet_revolution', tier:3,
    description:'二战期间积累的大规模铝合金加工经验，使全金属飞机制造效率大幅提升，成本降低。',
    prerequisites:['tech_all_metal_monoplane'], researchCost:{gold:5000,parts:300,inspiration:30,timeMonths:8},
    effects:{statModifiers:{durability:'+30%',manufacturingCost:'-20%'}},
    associatedKnowledgeCard:'KC_009', icon:'🏗️'
  },
  tech_jet_prototype: {
    nodeId:'tech_jet_prototype', name:'喷气引擎原型', category:'propulsion', era:'jet_revolution', tier:4,
    description:'涡轮喷气发动机带来速度革命，但初期油耗极高。',
    prerequisites:['tech_piston_peak'], researchCost:{gold:10000,parts:500,inspiration:50,timeMonths:15},
    effects:{statModifiers:{cruiseSpeed:'+80%',fuelConsumption:'+60%'}},
    associatedKnowledgeCard:'KC_013', icon:'🚀'
  },
  tech_swept_wing: {
    nodeId:'tech_swept_wing', name:'后掠翼理论', category:'aerodynamics', era:'jet_revolution', tier:4,
    description:'后掠角度延迟激波产生，使飞机接近音速飞行。35°是最佳折中。',
    prerequisites:['tech_wing_profile','tech_jet_prototype'], researchCost:{gold:8000,parts:400,inspiration:45,timeMonths:12},
    effects:{statModifiers:{maxSpeed:'+60%',drag_high_speed:'-30%'}},
    associatedKnowledgeCard:'KC_014', icon:'📐'
  },
  tech_wide_body: {
    nodeId:'tech_wide_body', name:'宽体客机技术', category:'structures', era:'modern_era', tier:5,
    description:'双通道宽体机身设计使单机载客量翻倍。波音747开创了"珍宝客机"时代。',
    prerequisites:['tech_all_metal_construction','tech_turbofan_mature'], researchCost:{gold:25000,parts:1500,inspiration:70,timeMonths:20},
    effects:{statModifiers:{payload:'+100%',fuelEfficiency:'+25%'}},
    associatedKnowledgeCard:'KC_015', icon:'🛫'
  },
  tech_turbofan_mature: {
    nodeId:'tech_turbofan_mature', name:'涡扇发动机成熟', category:'propulsion', era:'modern_era', tier:5,
    description:'大涵道比涡扇将燃油效率推向极致，洲际飞行经济性革命。',
    prerequisites:['tech_jet_prototype'], researchCost:{gold:20000,parts:1000,inspiration:60,timeMonths:18},
    effects:{statModifiers:{fuelEfficiency:'+50%',enginePower:'+30%',noise:'-40%'}},
    associatedKnowledgeCard:'KC_015', icon:'💨'
  },
  tech_efb_system: {
    nodeId:'tech_efb_system', name:'数字化航电系统', category:'avionics', era:'modern_era', tier:5,
    description:'电子飞行包和玻璃化座舱取代纸质航图和机械仪表，二人制驾驶舱成为可能。',
    prerequisites:['tech_radio_navigation'], researchCost:{gold:15000,parts:800,inspiration:50,timeMonths:14},
    effects:{statModifiers:{crewCost:'-30%',safety:'+20%',routeEfficiency:'+15%'}},
    associatedKnowledgeCard:'KC_007', icon:'💻'
  },
  tech_composite_materials: {
    nodeId:'tech_composite_materials', name:'复合材料机身', category:'structures', era:'modern_era', tier:5,
    description:'碳纤维增强聚合物取代铝合金，减重20%同时提升耐腐蚀性和疲劳寿命。',
    prerequisites:['tech_all_metal_construction'], researchCost:{gold:20000,parts:1200,inspiration:55,timeMonths:16},
    effects:{statModifiers:{weight:'-20%',fuelEfficiency:'+30%',durability:'+25%'}},
    associatedKnowledgeCard:'KC_009', icon:'🧪'
  }
};

const TECH_CONNECTIONS = [
  ['tech_basic_flight','tech_wing_profile'],
  ['tech_wooden_biplane','tech_mature_biplane'],
  ['tech_basic_engine','tech_multi_engine'],
  ['tech_mature_biplane','tech_all_metal_monoplane'],
  ['tech_all_metal_monoplane','tech_retractable_gear'],
  ['tech_all_metal_monoplane','tech_pressurized_cabin'],
  ['tech_all_metal_monoplane','tech_all_metal_construction'],
  ['tech_multi_engine','tech_piston_peak'],
  ['tech_basic_instruments','tech_radio_navigation'],
  ['tech_piston_peak','tech_jet_prototype'],
  ['tech_wing_profile','tech_swept_wing'],
  ['tech_jet_prototype','tech_swept_wing'],
  ['tech_jet_prototype','tech_turbofan_mature'],
  ['tech_all_metal_construction','tech_wide_body'],
  ['tech_all_metal_construction','tech_composite_materials'],
  ['tech_turbofan_mature','tech_wide_body'],
  ['tech_radio_navigation','tech_efb_system']
];

function getTechNode(id) { return TECH_TREE[id] || null; }
function getTechsByEra(eraId) {
  return Object.values(TECH_TREE).filter(t => t.era === eraId);
}
function getAllTechs() { return Object.values(TECH_TREE); }
