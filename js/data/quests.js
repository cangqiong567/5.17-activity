// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 任务数据 (MVP: 第9-15章主线 + 3支线 + 1番外)
// ═══════════════════════════════════════════════════════

const MAIN_QUESTS = [
  { chapterId:'CH_009', chapterNumber:9, title:'和平红利', subtitle:'战后转型商用',
    era:'golden_age',
    objectives:[
      {id:'CH009_1', description:'建立首条定期客运航线', type:'open_route', target:1, check:function(s){return s.routes.length >= 1;}},
      {id:'CH009_2', description:'拥有一架商用飞机', type:'own_aircraft', target:1, check:function(s){return s.aircraft.length >= 1;}},
      {id:'CH009_3', description:'资产达到 $10,000', type:'gold_min', target:10000, check:function(s){return s.resources.gold >= 10000;}}
    ],
    rewards:{gold:2000,prestige:80,parts:50,unlocks:[]},
    narrativeTitle:'1919年，战火熄灭。军用订单骤减，但航空技术已经成熟。你决定将公司转型为民用航空，开辟人类历史上第一条定期客运航线。',
    failurePenalty:{gold:500,gameOver:false}
  },
  { chapterId:'CH_010', chapterNumber:10, title:'飞越大洋', subtitle:'跨大西洋里程碑',
    era:'golden_age',
    objectives:[
      {id:'CH010_1', description:'研发多发动机技术', type:'tech_unlock', target:'tech_multi_engine', check:function(s){return s.techTree.unlocked.includes('tech_multi_engine');}},
      {id:'CH010_2', description:'开设≥1条跨洲航线(>2000km)', type:'long_route', target:1, check:function(s){return s.routes.some(function(r){return (r.distanceKm||0) > 2000;});}},
      {id:'CH010_3', description:'声望达到200', type:'prestige_min', target:200, check:function(s){return s.resources.prestige >= 200;}}
    ],
    rewards:{gold:5000,prestige:150,parts:100,unlocks:['tech_radio_navigation']},
    narrativeTitle:'1927年，林白完成单人跨大西洋飞行。世界沸腾了。现在你需要开辟一条商业可行的跨洋航线。',
    failurePenalty:{gold:1000,gameOver:false}
  },
  { chapterId:'CH_011', chapterNumber:11, title:'黄金航线', subtitle:'洲际网络建立',
    era:'golden_age',
    objectives:[
      {id:'CH011_1', description:'运营≥3条跨洲航线', type:'intercon_routes', target:3, check:function(s){return s.routes.filter(function(r){return (r.distanceKm||0) > 1500;}).length >= 3;}},
      {id:'CH011_2', description:'拥有≥3架飞机', type:'aircraft_count', target:3, check:function(s){return s.aircraft.length >= 3;}},
      {id:'CH011_3', description:'月收入≥ $500', type:'monthly_income', target:500, check:function(s){var rev=0;s.routes.forEach(function(r){rev+=r.monthlyRevenue||0;});return rev>=500;}}
    ],
    rewards:{gold:8000,prestige:200,parts:150,unlocks:['tech_all_metal_monoplane']},
    narrativeTitle:'航线的网络效应开始显现。每一条新航线都为其他航线带来客流。你需要建立一个真正的洲际网络。',
    failurePenalty:{gold:1500,gameOver:false}
  },
  { chapterId:'CH_012', chapterNumber:12, title:'全金属时代', subtitle:'全金属客机量产',
    era:'golden_age',
    objectives:[
      {id:'CH012_1', description:'研发全金属单翼技术', type:'tech_unlock', target:'tech_all_metal_monoplane', check:function(s){return s.techTree.unlocked.includes('tech_all_metal_monoplane');}},
      {id:'CH012_2', description:'制造一架全金属客机', type:'build_metal', target:1, check:function(s){return s.aircraft.some(function(a){return a.template==='ac_all_metal';});}},
      {id:'CH012_3', description:'投入航线运营', type:'metal_in_service', target:1, check:function(s){return s.routes.some(function(r){var ac=s.aircraft.find(function(a){return a.id===r.aircraftId;});return ac&&ac.template==='ac_all_metal';});}}
    ],
    rewards:{gold:10000,prestige:250,parts:200,unlocks:['tech_retractable_gear','tech_pressurized_cabin']},
    narrativeTitle:'木制飞机的时代必须结束。全金属结构才是未来。波音247和道格拉斯DC系列正在改写航空业。',
    failurePenalty:{gold:2000,gameOver:false}
  },
  { chapterId:'CH_013', chapterNumber:13, title:'豪华天空', subtitle:'高端服务推出',
    era:'golden_age',
    objectives:[
      {id:'CH013_1', description:'拥有一条盈利航线（月利润>$2000）', type:'profitable_route', target:1, check:function(s){return s.routes.some(function(r){return (r.monthlyProfit||0)>2000;});}},
      {id:'CH013_2', description:'声望达到500', type:'prestige_min', target:500, check:function(s){return s.resources.prestige>=500;}},
      {id:'CH013_3', description:'拥有≥5架飞机', type:'aircraft_count', target:5, check:function(s){return s.aircraft.length>=5;}}
    ],
    rewards:{gold:15000,prestige:300,parts:250,unlocks:['tech_piston_peak']},
    narrativeTitle:'航空不只是运输，更是一种体验。豪华客舱、热餐服务、卧铺座位——这是空中酒店的年代。',
    failurePenalty:{gold:3000,gameOver:false}
  },
  { chapterId:'CH_014', chapterNumber:14, title:'环球梦想', subtitle:'环球航线闭环',
    era:'golden_age',
    objectives:[
      {id:'CH014_1', description:'航线网络覆盖≥4个大陆', type:'continent_coverage', target:4, check:function(s){var conts=new Set();s.routes.forEach(function(r){var from=getCity(r.fromCityId);var to=getCity(r.toCityId);if(from)conts.add(from.continent);if(to)conts.add(to.continent);});return conts.size>=4;}},
      {id:'CH014_2', description:'资产达到 $100,000', type:'gold_min', target:100000, check:function(s){return s.resources.gold>=100000;}},
      {id:'CH014_3', description:'解锁无线电导航技术', type:'tech_unlock', target:'tech_radio_navigation', check:function(s){return s.techTree.unlocked.includes('tech_radio_navigation');}}
    ],
    rewards:{gold:20000,prestige:400,parts:300,unlocks:[]},
    narrativeTitle:'环球航线是每一个航空人的终极梦想。当你能飞越地球的每一个角落时，你才真正征服了天空。',
    failurePenalty:{gold:5000,gameOver:false}
  },
  { chapterId:'CH_015', chapterNumber:15, title:'山雨欲来', subtitle:'二战前夜抉择',
    era:'golden_age',
    objectives:[
      {id:'CH015_1', description:'资产达到 $500,000', type:'gold_min', target:500000, check:function(s){return s.resources.gold>=500000;}},
      {id:'CH015_2', description:'声望达到1000', type:'prestige_min', target:1000, check:function(s){return s.resources.prestige>=1000;}},
      {id:'CH015_3', description:'完成所有前序章节', type:'prev_chapters', target:6, check:function(s){return s.quests.mainLine.completedChapters.length>=6;}}
    ],
    rewards:{gold:30000,prestige:500,parts:500,unlocks:['tech_jet_prototype']},
    narrativeTitle:'1939年，阴云笼罩欧洲。战争即将改变一切，你的航空公司必须在和平与战争的夹缝中生存。',
    failurePenalty:{gold:10000,gameOver:true}
  }
];

const SIDE_QUESTS = [
  { questId:'SQ_001', title:'空中之眼', category:'side_quest', tier:'common',
    eraRange:['golden_age'], chapterMin:9, chapterMax:14, probability:0.6,
    narrative:'某报社希望租用你的飞机进行航拍报道。这是世界上最早的航拍商业应用之一。',
    objectives:[
      {id:'SQ001_1',description:'完成3次航拍任务（资产>$8000且有可用飞机）',type:'mission_complete',target:3}
    ],
    rewards:{gold:1500,prestige:80,knowledgeCards:['KC_016']},
    triggerCheck:function(s){return s.resources.gold>=8000&&s.aircraft.length>=1;},
    progress:0, target:3
  },
  { questId:'SQ_002', title:'极地挑战', category:'side_quest', tier:'rare',
    eraRange:['golden_age'], chapterMin:10, chapterMax:14, probability:0.35,
    narrative:'探险家邀请你提供飞机支持北极探险。基于伯德和阿蒙森的传奇极地飞行。',
    objectives:[
      {id:'SQ002_1',description:'提供远程飞机支持（需要航程>3000km的飞机）',type:'has_long_range_aircraft',target:1},
      {id:'SQ002_2',description:'支付探险经费 $5000',type:'gold_cost',target:5000}
    ],
    rewards:{gold:3000,prestige:200,knowledgeCards:['KC_017']},
    triggerCheck:function(s){return s.aircraft.some(function(a){var t=getAircraftTemplate(a.template);return t&&t.baseStats.maxRangeKm>3000;});},
    progress:0, target:2
  },
  { questId:'SQ_003', title:'石油赌局', category:'side_quest', tier:'epic',
    eraRange:['golden_age'], chapterMin:13, chapterMax:15, probability:0.5,
    narrative:'金融家警告石油市场可能剧烈波动。你的航油成本占运营成本的40%，是否参与燃油套期保值？',
    objectives:[
      {id:'SQ003_1',description:'预留 $20,000 套保保证金',type:'reserve_gold',target:20000},
      {id:'SQ003_2',description:'3个月后看结果',type:'wait_months',target:3}
    ],
    rewards:{gold:25000,prestige:100},
    triggerCheck:function(s){return s.resources.gold>=30000;},
    progress:0, target:2
  }
];

const EXTRA_QUESTS = [
  { questId:'EQ_001', title:'飞艇帝国', subtitle:'IF：齐柏林飞艇统治天空',
    category:'extra_quest', tier:'legendary',
    chapterMin:9, chapterMax:14, requiresInspiration:50,
    narrative:'在这个平行世界，兴登堡灾难从未发生，氢气安全技术取得突破。齐柏林飞艇成了跨大西洋旅行的主流。',
    objectives:[
      {id:'EQ001_1',description:'获得齐柏林技术授权（花费$50,000或声望>800）',type:'unlock_zeppelin',target:1},
      {id:'EQ001_2',description:'建造飞艇机库（$30,000）',type:'build_hangar',target:1},
      {id:'EQ001_3',description:'开通首条飞艇越洋航线',type:'zeppelin_route',target:1},
      {id:'EQ001_4',description:'飞艇航线年盈利>$50,000',type:'financial_target',target:50000}
    ],
    rewards:{gold:30000,prestige:300,achievement:'ACH_airship_titanic',knowledgeCards:['KC_020']},
    doesNotAffectMainTimeline:true,
    progress:0, target:4
  }
];

function getMainQuestForChapter(chapterNum) {
  return MAIN_QUESTS.find(function(q){return q.chapterNumber===chapterNum;})||null;
}
function getAvailableSideQuests(state) {
  return SIDE_QUESTS.filter(function(q){
    if (state.quests.sideQuests.completed.includes(q.questId)) return false;
    var ch=state.quests.mainLine.currentChapter;
    if (ch<q.chapterMin||ch>q.chapterMax) return false;
    if (!q.triggerCheck||!q.triggerCheck(state)) return false;
    return true;
  });
}
function getAvailableExtraQuests(state) {
  return EXTRA_QUESTS.filter(function(q){
    if (state.quests.extraQuests.completed.includes(q.questId)) return false;
    if (state.quests.extraQuests.active.includes(q.questId)) return false;
    var ch=state.quests.mainLine.currentChapter;
    if (ch<q.chapterMin||ch>q.chapterMax) return false;
    if (state.resources.inspiration<q.requiresInspiration) return false;
    return true;
  });
}
