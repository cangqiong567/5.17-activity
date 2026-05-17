// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 知识卡片数据 (MVP: 20张)
// ═══════════════════════════════════════════════════════

const KNOWLEDGE_CARDS = {
  KC_001: { id:'KC_001', title:'翼型与升力原理', category:'空气动力学',
    content:'伯努利原理：机翼上表面弧度更大，气流速度更快→压力更低→产生升力。升力公式 L = ½ρV²SCL，其中CL为升力系数，受攻角影响。失速临界角通常为15-20°。',
    gameImpact:'翼型选择影响起飞距离和巡航效率。高升力装置可实现短距起降。',
    relatedTech:'tech_basic_flight'
  },
  KC_002: { id:'KC_002', title:'早期航空材料', category:'材料科学',
    content:'莱特兄弟使用云杉木（轻且坚固）作框架，细棉布（muslin）作蒙皮。云杉的强度重量比在当时是最优选择之一。缺点是易燃、易受潮变形。',
    gameImpact:'木制飞机重量轻但耐久性差，维护间隔短。',
    relatedTech:'tech_wooden_biplane'
  },
  KC_003: { id:'KC_003', title:'航空发动机的起源', category:'动力系统',
    content:'早期航空发动机直接改造自汽车引擎。莱特兄弟使用自制的12马力四缸水冷发动机。关键创新是铝制曲轴箱（减重）和双螺旋桨推进。',
    gameImpact:'发动机推重比直接影响飞机的起飞距离和爬升率。',
    relatedTech:'tech_basic_engine'
  },
  KC_004: { id:'KC_004', title:'风洞实验', category:'空气动力学',
    content:'风洞是航空研究的核心设备。通过吹过固定模型的气流来模拟飞行条件。莱特兄弟自己建造了小风洞来测试200多种翼型。',
    gameImpact:'风洞实验小游戏可让玩家获得研发加成。',
    relatedTech:'tech_wing_profile'
  },
  KC_005: { id:'KC_005', title:'双翼机的优劣', category:'飞机设计',
    content:'双翼机升力面积大，低速性能好。但双翼之间的支撑线和支柱产生巨大阻力。随着速度要求提高，单翼机成为必然选择。',
    gameImpact:'双翼机适合短途低速航线，单翼机适合长途高速。',
    relatedTech:'tech_mature_biplane'
  },
  KC_006: { id:'KC_006', title:'多发冗余设计', category:'动力系统',
    content:'多发设计不仅增加动力，更提供安全冗余。FAA规定远程跨水飞行必须至少双发。但多发也意味着更高的维护成本和燃油消耗。',
    gameImpact:'多发飞机可飞越洋航线，但运营成本更高。',
    relatedTech:'tech_multi_engine'
  },
  KC_007: { id:'KC_007', title:'仪表飞行规则', category:'航电系统',
    content:'1929年，Jimmy Doolittle完成了首次完全依赖仪表的"盲飞"——座舱被遮黑，仅靠地平仪、高度表和无线电导航完成起飞、航线飞行和着陆。',
    gameImpact:'解锁夜间飞行和恶劣天气运营能力。',
    relatedTech:'tech_basic_instruments'
  },
  KC_008: { id:'KC_008', title:'无线电导航系统', category:'航电系统',
    content:'最早的无线电导航是四航道无线电信标（4-course radio range）。飞行员收听Morse码信号A（·—）或N（—·），当两种信号叠加为连续音时，说明飞机在航道上。',
    gameImpact:'无线电导航提升航路效率和安全性。',
    relatedTech:'tech_radio_navigation'
  },
  KC_009: { id:'KC_009', title:'硬铝革命', category:'材料科学',
    content:'硬铝（Duralumin）是含铜4%、镁0.5%的铝合金，1909年由德国冶金学家Alfred Wilm发明。其强度接近钢但重量仅为钢的1/3，使全金属飞机成为可能。',
    gameImpact:'全金属飞机耐久性大幅提升，维护成本降低。',
    relatedTech:'tech_all_metal_monoplane'
  },
  KC_010: { id:'KC_010', title:'起落架的进化', category:'飞机设计',
    content:'早期固定起落架占飞机总阻力的25%以上。可收放起落架最早出现在1930年代的竞速飞机上。二战时成为战斗机标配。民用客机直到DC-3才普遍采用。',
    gameImpact:'可收放起落架减少巡航阻力约20%，提升速度和经济性。',
    relatedTech:'tech_retractable_gear'
  },
  KC_011: { id:'KC_011', title:'座舱增压技术', category:'飞机设计',
    content:'人类在3000米以上会出现缺氧症状，10000米以上需要加压供氧。增压座舱使客机能在10000米高度巡航——避开大部分天气现象，且空气稀薄阻力小。',
    gameImpact:'增压座舱提升巡航高度的同时大幅改善乘客体验。',
    relatedTech:'tech_pressurized_cabin'
  },
  KC_012: { id:'KC_012', title:'星型发动机', category:'动力系统',
    content:'星型发动机用气缸围绕曲轴排列成星形，风冷散热好、功率密度高。普惠R-4360"大黄蜂"拥有28个气缸、4300马力，是活塞发动机的终极形态。',
    gameImpact:'巅峰活塞引擎为战后的远程重型客机提供了动力基础。',
    relatedTech:'tech_piston_peak'
  },
  KC_013: { id:'KC_013', title:'喷气发动机原理', category:'动力系统',
    content:'喷气发动机基于牛顿第三定律：高速喷出的气体产生等大反向的推力。弗兰克·惠特尔和汉斯·冯·奥海恩分别在英德独立发明了第一台实用的涡喷发动机。',
    gameImpact:'喷气引擎带来速度革命，但初期油耗高，适合长距离航线。',
    relatedTech:'tech_jet_prototype'
  },
  KC_014: { id:'KC_014', title:'后掠翼的空气动力学', category:'空气动力学',
    content:'后掠翼能延迟激波产生，使飞机接近音速时阻力骤增的"音障"被推后。德国二战期间的Me-262最早探索了这一设计。波音B-47将35°后掠角确立为亚音速设计标准。',
    gameImpact:'后掠翼大幅提升高速巡航效率，适合喷气时代。',
    relatedTech:'tech_swept_wing'
  },
  KC_015: { id:'KC_015', title:'涡扇发动机', category:'动力系统',
    content:'涡扇发动机在涡喷核心外增加前风扇，一部分气流绕过核心直接排出。涵道比（旁通比）越高越省油。现代大涵道比涡扇的燃油效率是1960年代涡喷的3倍。',
    gameImpact:'涡扇发动机是现代航空经济的支柱。',
    relatedTech:'tech_turbofan_mature'
  },
  KC_016: { id:'KC_016', title:'航空摄影的诞生', category:'航空应用',
    content:'最早的航拍是1858年由热气球完成的。固定翼航拍在1908年开始出现。一战的侦察机队是航拍的第一次大规模应用。战后航拍转向商业——制图、新闻、地产。',
    gameImpact:'航拍业务是航空公司的额外收入来源。',
    relatedTech:null
  },
  KC_017: { id:'KC_017', title:'极地航空探险', category:'航空历史',
    content:'1926年，伯德声称飞越北极。1928年，阿蒙森在北极救援中失踪。极地飞行面临极度寒冷（润滑油凝固）、磁罗盘失效、和没有任何备降场的挑战。',
    gameImpact:'极地改装飞机需要特殊的加热系统和雪地起落架。',
    relatedTech:null
  },
  KC_018: { id:'KC_018', title:'林白效应', category:'航空文化',
    content:'林白1927年的跨大西洋飞行不仅打破了纪录，更彻底改变了公众对航空安全的认知。此前航空被视为"死亡冒险"，此后成了令人向往的旅行方式。航空股在1928年暴涨。',
    gameImpact:'名人飞行事件可大幅提升全行业客流需求。',
    relatedTech:null
  },
  KC_019: { id:'KC_019', title:'航空经济学', category:'商业运营',
    content:'航空业是典型的规模经济行业。一架满载的飞机，每座公里成本远低于半载。但固定成本极高——飞机、燃油、维护、人员。盈亏平衡载客率通常为65-75%。',
    gameImpact:'优化航线、定价和座位配置是盈利的关键。',
    relatedTech:null
  },
  KC_020: { id:'KC_020', title:'齐柏林飞艇', category:'航空历史',
    content:'齐柏林飞艇使用氢气提供浮力，可搭载数十名乘客横跨大西洋。1937年兴登堡号灾难（36秒内烧毁、36人死亡）终结了飞艇时代。但在这个IF世界中，技术得以延续……',
    gameImpact:'番外任务"飞艇帝国"中的核心载具。',
    relatedTech:null
  }
};

function getKnowledgeCard(id) { return KNOWLEDGE_CARDS[id]||null; }
function getAllKnowledgeCards() { return Object.values(KNOWLEDGE_CARDS); }
