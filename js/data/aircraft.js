// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 飞机模板数据 (MVP: 4种基础型号)
// ═══════════════════════════════════════════════════════

const AIRCRAFT_TEMPLATES = {
  ac_flyer_modified: {
    templateId:'ac_flyer_modified', name:'改良型飞行者', era:'pioneer', tier:1,
    description:'在莱特飞行者基础上的改进型号，使用云杉木和亚麻布构造。载一人，航程有限。',
    baseStats:{maxRangeKm:80,cruiseSpeedKmh:55,seatCount:2,fuelEfficiency:1.0,takeoffLandingDistanceM:120,reliabilityScore:45},
    techRequirements:['tech_wooden_biplane'],
    manufacturingCost:{gold:800,parts:50,timeMonths:2},
    maintenanceIntervalMonths:3,
    icon:'✈️'
  },
  ac_mature_biplane: {
    templateId:'ac_mature_biplane', name:'商用双翼机', era:'golden_age', tier:2,
    description:'战后成熟的商用双翼设计，全钢管焊接框架+帆布蒙皮。可载6名乘客。',
    baseStats:{maxRangeKm:350,cruiseSpeedKmh:120,seatCount:6,fuelEfficiency:0.7,takeoffLandingDistanceM:200,reliabilityScore:55},
    techRequirements:['tech_mature_biplane'],
    manufacturingCost:{gold:3000,parts:150,timeMonths:3},
    maintenanceIntervalMonths:4,
    icon:'🛩️'
  },
  ac_all_metal: {
    templateId:'ac_all_metal', name:'全金属客机', era:'golden_age', tier:3,
    description:'全硬铝半硬壳机身+悬臂单翼。载客18人，航程覆盖洲内航线。航空业真正的游戏改变者。',
    baseStats:{maxRangeKm:1200,cruiseSpeedKmh:280,seatCount:18,fuelEfficiency:0.5,takeoffLandingDistanceM:350,reliabilityScore:70},
    techRequirements:['tech_all_metal_monoplane'],
    manufacturingCost:{gold:12000,parts:500,timeMonths:5},
    maintenanceIntervalMonths:5,
    icon:'🛫'
  },
  ac_long_range: {
    templateId:'ac_long_range', name:'远程多发客机', era:'golden_age', tier:3,
    description:'四发重型远程客机。可飞越北大西洋，载客30人。豪华但运营成本高昂。',
    baseStats:{maxRangeKm:4000,cruiseSpeedKmh:250,seatCount:30,fuelEfficiency:0.35,takeoffLandingDistanceM:500,reliabilityScore:65},
    techRequirements:['tech_multi_engine','tech_pressurized_cabin'],
    manufacturingCost:{gold:25000,parts:1000,timeMonths:8},
    maintenanceIntervalMonths:6,
    icon:'🛳️'
  }
};

function getAircraftTemplate(id) { return AIRCRAFT_TEMPLATES[id] || null; }
function getAvailableTemplates(state) {
  const unlockedTechs = state.techTree.unlocked;
  return Object.values(AIRCRAFT_TEMPLATES).filter(t =>
    t.techRequirements.every(req => unlockedTechs.includes(req))
  );
}
