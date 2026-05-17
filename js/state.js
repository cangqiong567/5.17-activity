// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 全局状态管理 (EventBus + GameState)
// ═══════════════════════════════════════════════════════

const EventBus = {
  _listeners: {},
  on(event, fn) { (this._listeners[event] = this._listeners[event] || []).push(fn); },
  off(event, fn) { const a = this._listeners[event]; if (a) { const i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); } },
  emit(event, data) { (this._listeners[event] || []).forEach(fn => fn(data)); },
  clear() { this._listeners = {}; }
};

const GS = {
  _state: null,

  init(eraId) {
    this._state = createInitialState(eraId);
    if (eraId !== ERAS.PIONEER) {
      const era = getEraConfig(eraId);
      if (era.skippedKnowledgeCards && Array.isArray(era.skippedKnowledgeCards)) {
        this._state.knowledgeCards = [...era.skippedKnowledgeCards];
      }
    }
    this._state.companyName = '天际线航空';
    return this._state;
  },

  get() { return this._state; },
  set(path, value) {
    const keys = path.split('.');
    let obj = this._state;
    for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
    obj[keys[keys.length - 1]] = value;
    EventBus.emit('stateChange', { path, value });
  },

  getByPath(path) {
    return path.split('.').reduce((o, k) => (o || {})[k], this._state);
  },

  addGold(n) { this._state.resources.gold += n; EventBus.emit('stateChange', {}); },
  addPrestige(n) { this._state.resources.prestige += n; EventBus.emit('stateChange', {}); },
  addParts(n) { this._state.resources.parts += n; EventBus.emit('stateChange', {}); },
  addInspiration(n) { this._state.resources.inspiration += n; EventBus.emit('stateChange', {}); },

  canAfford(costs) { return checkResources(this._state, costs); },
  deduct(costs) { deductResources(this._state, costs); EventBus.emit('stateChange', {}); },
  addRewards(rewards) { addResources(this._state, rewards); EventBus.emit('stateChange', {}); },

  advanceMonth() {
    this._state.inGameMonth++;
    if (this._state.inGameMonth > 12) {
      this._state.inGameMonth = 1;
      this._state.inGameYear++;
    }
    EventBus.emit('monthAdvanced', {
      year: this._state.inGameYear,
      month: this._state.inGameMonth
    });
  },

  getDate() { return formatGameDate(this._state); },
  getBusinessLevel() {
    return calcBusinessLevel(this._state.resources);
  }
};
