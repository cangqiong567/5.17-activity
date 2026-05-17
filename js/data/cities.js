// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 城市数据
// ═══════════════════════════════════════════════════════

const CITIES = {
  city_kitty_hawk:    { id:'city_kitty_hawk',    name:'基蒂霍克',    continent:'北美', x:220, y:140, population:1,     airportLevel:1, unlockEra:'pioneer' },
  city_washington:    { id:'city_washington',    name:'华盛顿',      continent:'北美', x:210, y:130, population:8,     airportLevel:1, unlockEra:'pioneer' },
  city_new_york:      { id:'city_new_york',      name:'纽约',        continent:'北美', x:225, y:125, population:30,    airportLevel:2, unlockEra:'golden_age' },
  city_chicago:       { id:'city_chicago',       name:'芝加哥',      continent:'北美', x:195, y:120, population:20,    airportLevel:2, unlockEra:'golden_age' },
  city_los_angeles:   { id:'city_los_angeles',   name:'洛杉矶',      continent:'北美', x:140, y:130, population:25,    airportLevel:2, unlockEra:'jet_revolution' },
  city_toronto:       { id:'city_toronto',       name:'多伦多',      continent:'北美', x:210, y:110, population:15,    airportLevel:2, unlockEra:'jet_revolution' },
  city_mexico_city:   { id:'city_mexico_city',   name:'墨西哥城',    continent:'北美', x:160, y:160, population:20,    airportLevel:2, unlockEra:'jet_revolution' },
  city_london:        { id:'city_london',         name:'伦敦',        continent:'欧洲', x:400, y:95,  population:40,    airportLevel:3, unlockEra:'pioneer' },
  city_paris:         { id:'city_paris',          name:'巴黎',        continent:'欧洲', x:415, y:105, population:35,    airportLevel:3, unlockEra:'pioneer' },
  city_berlin:        { id:'city_berlin',         name:'柏林',        continent:'欧洲', x:440, y:100, population:25,    airportLevel:2, unlockEra:'pioneer' },
  city_rome:          { id:'city_rome',           name:'罗马',        continent:'欧洲', x:430, y:115, population:18,    airportLevel:2, unlockEra:'golden_age' },
  city_moscow:        { id:'city_moscow',         name:'莫斯科',      continent:'欧洲', x:490, y:80,  population:20,    airportLevel:2, unlockEra:'jet_revolution' },
  city_amsterdam:     { id:'city_amsterdam',      name:'阿姆斯特丹',  continent:'欧洲', x:415, y:95,  population:12,    airportLevel:2, unlockEra:'jet_revolution' },
  city_frankfurt:     { id:'city_frankfurt',      name:'法兰克福',    continent:'欧洲', x:430, y:100, population:15,    airportLevel:3, unlockEra:'jet_revolution' },
  city_madrid:        { id:'city_madrid',         name:'马德里',      continent:'欧洲', x:390, y:115, population:15,    airportLevel:2, unlockEra:'jet_revolution' },
  city_istanbul:      { id:'city_istanbul',       name:'伊斯坦布尔',  continent:'亚洲', x:470, y:115, population:20,    airportLevel:2, unlockEra:'jet_revolution' },
  city_tokyo:         { id:'city_tokyo',          name:'东京',        continent:'亚洲', x:700, y:115, population:40,    airportLevel:3, unlockEra:'golden_age' },
  city_shanghai:      { id:'city_shanghai',       name:'上海',        continent:'亚洲', x:650, y:125, population:35,    airportLevel:3, unlockEra:'golden_age' },
  city_hongkong:      { id:'city_hongkong',       name:'香港',        continent:'亚洲', x:640, y:135, population:18,    airportLevel:3, unlockEra:'jet_revolution' },
  city_seoul:         { id:'city_seoul',          name:'首尔',        continent:'亚洲', x:680, y:110, population:20,    airportLevel:2, unlockEra:'jet_revolution' },
  city_bangkok:       { id:'city_bangkok',        name:'曼谷',        continent:'亚洲', x:635, y:145, population:15,    airportLevel:2, unlockEra:'jet_revolution' },
  city_beijing:       { id:'city_beijing',        name:'北京',        continent:'亚洲', x:660, y:110, population:25,    airportLevel:2, unlockEra:'modern_era' },
  city_singapore:     { id:'city_singapore',      name:'新加坡',      continent:'亚洲', x:625, y:150, population:12,    airportLevel:3, unlockEra:'jet_revolution' },
  city_mumbai:        { id:'city_mumbai',         name:'孟买',        continent:'亚洲', x:560, y:140, population:25,    airportLevel:2, unlockEra:'golden_age' },
  city_dubai:         { id:'city_dubai',          name:'迪拜',        continent:'亚洲', x:530, y:145, population:10,    airportLevel:3, unlockEra:'jet_revolution' },
  city_kuala_lumpur:  { id:'city_kuala_lumpur',   name:'吉隆坡',      continent:'亚洲', x:620, y:150, population:8,     airportLevel:2, unlockEra:'jet_revolution' },
  city_jakarta:       { id:'city_jakarta',        name:'雅加达',      continent:'亚洲', x:630, y:160, population:15,    airportLevel:2, unlockEra:'jet_revolution' },
  city_cairo:         { id:'city_cairo',          name:'开罗',        continent:'非洲', x:460, y:135, population:18,    airportLevel:2, unlockEra:'golden_age' },
  city_johannesburg:  { id:'city_johannesburg',   name:'约翰内斯堡',  continent:'非洲', x:450, y:175, population:12,    airportLevel:2, unlockEra:'jet_revolution' },
  city_sydney:        { id:'city_sydney',         name:'悉尼',        continent:'澳洲', x:700, y:180, population:15,    airportLevel:2, unlockEra:'golden_age' },
  city_sao_paulo:     { id:'city_sao_paulo',      name:'圣保罗',      continent:'南美', x:280, y:180, population:20,    airportLevel:2, unlockEra:'jet_revolution' },
  city_buenos_aires:  { id:'city_buenos_aires',   name:'布宜诺斯艾利斯',continent:'南美',x:270, y:195, population:15, airportLevel:2, unlockEra:'golden_age' }
};

function getCitiesForEra(eraId) {
  const eraOrder = ['pioneer','golden_age','jet_revolution','modern_era'];
  const eraIdx = eraOrder.indexOf(eraId);
  if (eraIdx === -1) return Object.values(CITIES);
  const allowedEras = eraOrder.slice(0, eraIdx + 1);
  return Object.values(CITIES).filter(c => allowedEras.includes(c.unlockEra));
}

function getCity(id) {
  return CITIES[id] || null;
}

function calcDistance(cityId1, cityId2) {
  const c1 = CITIES[cityId1];
  const c2 = CITIES[cityId2];
  if (!c1 || !c2) return 0;
  const dx = c1.x - c2.x;
  const dy = c1.y - c2.y;
  return Math.sqrt(dx * dx + dy * dy) * 18;
}
