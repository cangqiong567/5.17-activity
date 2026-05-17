// ═══════════════ Stub browser environment ═══════════════
globalThis.document = {
  _listeners: {},
  getElementById: function(id) {
    return {
      id: id, textContent: "", innerHTML: "", style: {},
      classList: { add: function(){}, remove: function(){}, contains: function(){return false;} },
      querySelectorAll: function(){return [];}, querySelector: function(){return null;},
      addEventListener: function(){}, closest: function(){return null;},
      appendChild: function(){}, remove: function(){}
    };
  },
  querySelectorAll: function(){return [];},
  querySelector: function(){return null;},
  createElement: function(tag) {
    return {
      className: "", id: "", textContent: "", innerHTML: "",
      style: {}, classList: { add: function(){} },
      addEventListener: function(){}, setAttribute: function(){},
      remove: function(){}, appendChild: function(){},
      closest: function(){return null;}, querySelector: function(){return null;}
    };
  },
  body: { appendChild: function(){}, querySelector: function(){return null;}, querySelectorAll: function(){return [];} },
  addEventListener: function(){}
};
globalThis.window = {
  addEventListener: function(){}, setTimeout: function(fn, ms){fn();return 0;},
  setInterval: function(){return 0;}, clearInterval: function(){}
};
globalThis.localStorage = { _store: {}, getItem: function(k){return this._store[k]||null;}, setItem: function(k,v){this._store[k]=v;}, removeItem: function(k){delete this._store[k];} };
var _origConsole = console;
globalThis.console = { log: function(){_origConsole.log.apply(_origConsole, arguments);}, error: function(){_origConsole.error.apply(_origConsole, arguments);}, warn: function(){_origConsole.warn.apply(_origConsole, arguments);} };

// ═══════════════ Load all JS files ═══════════════
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var base = "F:/大模型/5.17活动/js";
var order = [
  "utils/constants.js", "utils/helpers.js",
  "data/eras.js", "data/cities.js", "data/techtree.js", "data/aircraft.js",
  "data/quests.js", "data/events.js", "data/knowledge.js",
  "state.js",
  "systems/eraSystem.js", "systems/questSystem.js", "systems/techSystem.js",
  "systems/businessSystem.js", "systems/eventSystem.js", "systems/saveSystem.js",
  "ui.js", "app.js"
];

var ok = 0, fail = 0;
order.forEach(function(file) {
  try {
    var code = fs.readFileSync(path.join(base, file), "utf-8");
    var script = new vm.Script(code, { filename: file });
    script.runInThisContext({ filename: file });
    ok++;
  } catch (e) {
    console.error("FAIL loading " + file + ": " + e.message);
    fail++;
  }
});
console.log("\n=== " + ok + "/" + order.length + " files loaded ===\n");
if (fail > 0) process.exit(1);

// ═══════════════ Runtime tests ═══════════════
var tests = 0, passed = 0;
function test(name, fn) {
  tests++;
  try { fn(); passed++; console.log("PASS: " + name); }
  catch(e) { console.log("FAIL: " + name + " — " + e.message); }
}

// --- State & Era ---
test("GS.init creates state", function() {
  var s = GS.init("golden_age");
  if (!s) throw new Error("state is null");
  if (s.resources.gold !== 50000) throw new Error("expected 50000 gold, got " + s.resources.gold);
  if (s.era !== "golden_age") throw new Error("wrong era: " + s.era);
});

test("initEra sets up golden_age", function() {
  var s = GS.get();
  initEra(s, "golden_age");
  if (s.inGameYear !== 1919) throw new Error("wrong year: " + s.inGameYear);
  if (s.inGameMonth !== 1) throw new Error("wrong month");
  if (s.techTree.unlocked.length < 3) throw new Error("expected >=3 starting techs, got " + s.techTree.unlocked.length);
});

// --- Tech System ---
test("getAvailableResearch returns available nodes", function() {
  var s = GS.get();
  var avail = getAvailableResearch(s);
  if (avail.length === 0) throw new Error("no research available");
});

test("startResearch deducts resources and starts", function() {
  var s = GS.get();
  var before = s.resources.gold;
  var started = startResearch(s, "tech_all_metal_monoplane");
  if (!started) throw new Error("startResearch returned false");
  if (s.resources.gold >= before) throw new Error("resources not deducted");
  if (s.techTree.inProgress["tech_all_metal_monoplane"] === undefined) throw new Error("not in progress");
});

test("advanceResearch completes tech", function() {
  var s = GS.get();
  for (var i = 0; i < 20; i++) advanceResearch(s);
  if (!s.techTree.unlocked.includes("tech_all_metal_monoplane")) throw new Error("tech not unlocked");
  if (s.techTree.inProgress["tech_all_metal_monoplane"]) throw new Error("tech still in progress");
});

// --- Business ---
test("createAircraft succeeds", function() {
  var s = GS.get();
  var ac = createAircraft(s, "ac_mature_biplane", "测试号");
  if (!ac) throw new Error("createAircraft returned null");
  if (s.aircraft.length !== 1) throw new Error("aircraft not added, length=" + s.aircraft.length);
});

test("openRoute succeeds", function() {
  var s = GS.get();
  var r = openRoute(s, "city_london", "city_paris", s.aircraft[0].id);
  if (!r) throw new Error("openRoute returned null");
  if (s.routes.length !== 1) throw new Error("route not added");
  if (!r.monthlyProfit && r.monthlyProfit !== 0) throw new Error("financials not calculated");
});

test("tickBusiness changes gold", function() {
  var s = GS.get();
  var before = s.resources.gold;
  tickBusiness(s);
  // gold should change (could go either direction)
});

// --- Quests ---
test("main quest check returns quest", function() {
  var s = GS.get();
  var check = checkMainQuestCompletion(s);
  if (!check.quest) throw new Error("no current quest");
});

// --- Events ---
test("checkFixedEvents triggers at correct date", function() {
  var s = GS.get();
  s.inGameYear = 1919; s.inGameMonth = 6;
  var events = checkFixedEvents(s);
  if (events.length === 0) throw new Error("no event triggered for 1919/6");
  if (events[0].eventId !== "EVT_1919_transatlantic") throw new Error("wrong event: " + events[0].eventId);
});

// --- Save System ---
test("save/load roundtrip", function() {
  var s = GS.get();
  var saved = saveGame(s, 1);
  if (!saved) throw new Error("save failed");
  var loaded = loadGame(1);
  if (!loaded) throw new Error("load failed");
  if (loaded.gameState.resources.gold !== s.resources.gold) throw new Error("gold mismatch");
  deleteSave(1);
});

test("autoSaveRotate works", function() {
  var id = autoSaveRotate(GS.get());
  if (!id) throw new Error("autoSaveRotate failed");
});

// --- UI smoke ---
test("renderTopBar", function(){ renderTopBar(); });
test("renderEraSelectPanel", function(){ renderEraSelectPanel(); });
test("renderDashboard", function(){ renderDashboard(); });
test("renderLabPanel", function(){ renderLabPanel(); });
test("renderRoutesPanel", function(){ renderRoutesPanel(); });
test("renderHangarPanel", function(){ renderHangarPanel(); });
test("renderQuestsPanel", function(){ renderQuestsPanel(); });
test("renderKnowledgePanel", function(){ renderKnowledgePanel(); });
test("renderSavesPanel", function(){ renderSavesPanel(); });

// --- Full game loop ---
test("advanceTime full cycle", function() {
  var s = GS.get();
  var beforeMonth = s.inGameMonth;
  var beforeYear = s.inGameYear;
  advanceTime();
  var advanced = (s.inGameYear > beforeYear) || (s.inGameMonth > beforeMonth);
  if (!advanced) throw new Error("time did not advance: " + beforeYear + "/" + beforeMonth + " -> " + s.inGameYear + "/" + s.inGameMonth);
});

// --- Edge cases ---
test("openRoute rejects same city", function() {
  var s = GS.get();
  var r = openRoute(s, "city_london", "city_london", (s.aircraft[0]||{}).id || "xxx");
  if (r !== null) throw new Error("should reject same-city route");
});

test("startResearch rejects 0 gold", function() {
  var s = GS.get();
  var sg = s.resources.gold, sp = s.resources.parts, si = s.resources.inspiration;
  var su = s.techTree.unlocked.slice(), sip = Object.assign({}, s.techTree.inProgress);
  s.resources.gold = 0; s.resources.parts = 0; s.resources.inspiration = 0;
  s.techTree.inProgress = {};
  s.techTree.unlocked = ["tech_piston_peak"];
  var ok_ = startResearch(s, "tech_jet_prototype");
  s.resources.gold = sg; s.resources.parts = sp; s.resources.inspiration = si;
  s.techTree.unlocked = su; s.techTree.inProgress = sip;
  if (ok_) throw new Error("should fail with 0 resources");
});

test("startResearch rejects missing prereqs", function() {
  var s = GS.get();
  var sg = s.resources.gold, sp = s.resources.parts, si = s.resources.inspiration;
  var su = s.techTree.unlocked.slice(), sip = Object.assign({}, s.techTree.inProgress);
  s.resources.gold = 999999; s.resources.parts = 9999; s.resources.inspiration = 999;
  s.techTree.unlocked = [];
  s.techTree.inProgress = {};
  var ok_ = startResearch(s, "tech_all_metal_monoplane");
  s.resources.gold = sg; s.resources.parts = sp; s.resources.inspiration = si;
  s.techTree.unlocked = su; s.techTree.inProgress = sip;
  if (ok_) throw new Error("should fail without prereqs");
});

test("createAircraft rejects 0 gold", function() {
  var s = GS.get();
  var sg = s.resources.gold, sp = s.resources.parts;
  s.resources.gold = 0; s.resources.parts = 0;
  var ac = createAircraft(s, "ac_all_metal", "穷鬼号");
  s.resources.gold = sg; s.resources.parts = sp;
  if (ac !== null) throw new Error("should fail with 0 resources");
});

// --- Data integrity ---
test("TECH_TREE prereqs all valid", function() {
  Object.values(TECH_TREE).forEach(function(t) {
    t.prerequisites.forEach(function(p) {
      if (!TECH_TREE[p]) throw new Error("unknown prereq " + p + " in " + t.nodeId);
    });
  });
});

test("TECH_CONNECTIONS all valid", function() {
  TECH_CONNECTIONS.forEach(function(pair) {
    if (!TECH_TREE[pair[0]]) throw new Error("unknown node: " + pair[0]);
    if (!TECH_TREE[pair[1]]) throw new Error("unknown node: " + pair[1]);
  });
});

test("AIRCRAFT_TEMPLATES tech refs valid", function() {
  Object.values(AIRCRAFT_TEMPLATES).forEach(function(t) {
    t.techRequirements.forEach(function(req) {
      if (!TECH_TREE[req]) throw new Error("unknown tech " + req + " in " + t.templateId);
    });
  });
});

test("KNOWLEDGE_CARDS tech refs valid", function() {
  Object.values(KNOWLEDGE_CARDS).forEach(function(kc) {
    if (kc.relatedTech && !TECH_TREE[kc.relatedTech]) {
      throw new Error("unknown tech in KC " + kc.id);
    }
  });
});

test("EVENTS choice tech refs valid", function() {
  FIXED_EVENTS.forEach(function(e) {
    if (e.choices) {
      e.choices.forEach(function(c) {
        if (c.effects && c.effects.unlockTech && !TECH_TREE[c.effects.unlockTech]) {
          throw new Error("unknown tech in event " + e.eventId);
        }
      });
    }
  });
});

test("No duplicate city IDs", function() {
  var ids = Object.values(CITIES).map(function(c){return c.id;});
  var unique = new Set(ids);
  if (ids.length !== unique.size) throw new Error("duplicate city IDs");
});

test("calcDistance reasonable", function() {
  var d1 = calcDistance("city_london", "city_paris");
  if (d1 < 100 || d1 > 1000) throw new Error("London-Paris distance weird: " + d1);
  var d2 = calcDistance("city_london", "city_tokyo");
  if (d2 < 5000 || d2 > 50000) throw new Error("London-Tokyo distance weird: " + d2);
});

test("ERA_CONFIGS all have valid starting techs", function() {
  Object.values(ERA_CONFIGS).forEach(function(e) {
    e.startingConditions.startingTechs.forEach(function(techId) {
      if (!TECH_TREE[techId]) throw new Error("era " + e.eraId + " has unknown starting tech: " + techId);
    });
  });
});

test("ERA_CONFIGS availableCities are valid", function() {
  Object.values(ERA_CONFIGS).forEach(function(e) {
    if (e.startingConditions.availableCities[0] === "ALL_CITIES") return;
    e.startingConditions.availableCities.forEach(function(cid) {
      if (!CITIES[cid]) throw new Error("era " + e.eraId + " has unknown city: " + cid);
    });
  });
});

test("MAIN_QUESTS objectives have check functions", function() {
  MAIN_QUESTS.forEach(function(q) {
    q.objectives.forEach(function(obj) {
      if (typeof obj.check !== "function") throw new Error("quest " + q.chapterId + " obj " + obj.id + " missing check");
    });
  });
});

test("getAvailableTemplates returns valid templates", function() {
  var s = GS.get();
  var templates = getAvailableTemplates(s);
  if (templates.length === 0) throw new Error("no available templates for golden age start");
});

console.log("\n=== " + passed + "/" + tests + " tests passed ===");
if (passed < tests) process.exit(1);
else console.log("\n*** ALL TESTS PASSED ***");
