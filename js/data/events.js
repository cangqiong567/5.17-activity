// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 历史事件数据 (MVP: 5个关键事件)
// ═══════════════════════════════════════════════════════

const FIXED_EVENTS = [
  { eventId:'EVT_1919_transatlantic', year:1919, month:6, title:'首次跨大西洋飞行',
    type:'milestone', narrative:'阿尔科克和布朗驾驶改装维克斯维梅轰炸机从纽芬兰飞抵爱尔兰。全程16小时，人类第一次不停歇跨越了大西洋。',
    effects:{prestige:50,unlockRoutes:true,globalDemandMod:0.3,durationMonths:12},
    choices:null
  },
  { eventId:'EVT_1927_lindbergh', year:1927, month:5, title:'林白飞越大西洋',
    type:'milestone', narrative:'查尔斯·林白驾驶"圣路易斯精神号"从纽约直飞巴黎，33.5小时的不间断飞行让世界沸腾。航空旅行需求暴增300%。',
    effects:{prestige:100,globalDemandMod:1.5,durationMonths:12,unlockKnowledgeCards:['KC_018']},
    choices:null
  },
  { eventId:'EVT_1929_crash', year:1929, month:10, title:'华尔街股灾',
    type:'economic', narrative:'1929年10月，纽约股市崩盘。大萧条席卷全球，航空旅行需求骤降，许多航空公司面临破产。',
    effects:{globalDemandMod:-0.5,durationMonths:24,goldLoss_percent:0.2},
    choices:[
      {id:'choice_cut',label:'削减运力，降低成本',effects:{gold:-1000,prestige:-20,globalDemandMod:0.1}},
      {id:'choice_invest',label:'逆势扩张，收购廉价资产',effects:{gold:-5000,prestige:30,globalDemandMod:0.3}},
      {id:'choice_wait',label:'维持现状，静观其变',effects:{gold:-500,globalDemandMod:0}}
    ]
  },
  { eventId:'EVT_1935_dc3', year:1935, month:12, title:'DC-3 首飞',
    type:'tech_breakthrough', narrative:'道格拉斯DC-3首飞。这款全金属双发客机将成为史上最成功的螺旋桨客机——也是你的竞争对手。',
    effects:{techBoost:'tech_all_metal_monoplane',prestige:80,competitorAggression:0.2},
    choices:[
      {id:'choice_license',label:'寻求技术合作，支付$15,000获得图纸',effects:{gold:-15000,unlockTech:'tech_all_metal_monoplane'}},
      {id:'choice_compete',label:'自主研发，保持独立',effects:{gold:-5000,inspiration:30}}
    ]
  },
  { eventId:'EVT_1939_war_cloud', year:1939, month:9, title:'二战爆发',
    type:'war', narrative:'德国入侵波兰，第二次世界大战爆发。民用航空受到严格管制，但军用需求也为航空技术带来了巨大的推动力。',
    effects:{civilianDemandMod:-0.7,militaryDemandMod:2.0,durationMonths:72,prestige:-100},
    choices:[
      {id:'choice_civil',label:'坚持民用路线，将飞机转入中立国航线',effects:{gold:-8000,prestige:50,militaryBonus:0}},
      {id:'choice_military',label:'接受军事合同，转为军用生产',effects:{gold:20000,prestige:-30,militaryBonus:1.5,techBoostAll:true}},
      {id:'choice_both',label:'两面下注，维持民用+承接部分军事订单',effects:{gold:5000,prestige:10,militaryBonus:0.5}}
    ]
  }
];

const RANDOM_EVENT_POOL = [
  { eventId:'RND_weather', title:'恶劣天气', type:'random',
    narrative:'一场突如其来的暴风雪导致{affectedCity}机场关闭，所有相关航线暂停。',
    effects:{routeLoss:500,prestige:-5}
  },
  { eventId:'RND_competitor', title:'竞争对手降价', type:'random',
    narrative:'竞争对手在{affectedRoute}航线上大幅降价，你的客流被分流。',
    effects:{routeRevenueMod:-0.3,durationMonths:3}
  },
  { eventId:'RND_media', title:'媒体好评', type:'random',
    narrative:'某知名旅行作家撰文盛赞你的航空公司服务，免费广告！',
    effects:{prestige:30,globalDemandMod:0.1,durationMonths:6}
  },
  { eventId:'RND_tech_break', title:'技术意外突破', type:'random',
    narrative:'你的工程师团队在一次偶然实验中取得了阶段性进展。',
    effects:{inspiration:20,parts:50}
  },
  { eventId:'RND_fuel_spike', title:'油价上涨', type:'random',
    narrative:'国际油价突然上涨，你的运营成本随之增加。',
    effects:{fuelCostMod:0.5,durationMonths:4}
  }
];

function getEventsForYear(year) {
  return FIXED_EVENTS.filter(function(e){return e.year===year;});
}

function getRandomEvent() {
  return RANDOM_EVENT_POOL[Math.floor(Math.random()*RANDOM_EVENT_POOL.length)];
}
