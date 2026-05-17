// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 工具函数
// ═══════════════════════════════════════════════════════

/** 日期格式化：year + 季节 */
function formatDate(year, month = 1) {
  const idx = Math.min(Math.max(0, month - 1), 11);
  return year + '年' + MONTH_NAMES[idx];
}

function formatGameDate(state) {
  return formatDate(state.inGameYear, state.inGameMonth);
}

/** 资源格式化 */
function formatGold(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e4) return (n / 1e3).toFixed(0) + 'K';
  return Math.floor(n).toLocaleString();
}

/** 时间格式化（秒→可读） */
function formatPlayTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return h + '小时' + (m > 0 ? m + '分' : '');
  if (m > 0) return m + '分钟';
  return Math.floor(seconds) + '秒';
}

/** 日期格式化（ISO） */
function formatTimestamp(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
    pad(d.getHours()) + ':' + pad(d.getMinutes());
}

/** 随机整数 [min, max] */
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** 随机浮点数 [min, max) */
function randFloat(min, max) {
  return Math.random() * (max - min) + min;
}

/** 概率判断 */
function chance(probability) {
  return Math.random() < probability;
}

/** 加权随机选取 */
function weightedRandom(items, weightFn) {
  const weights = items.map(weightFn);
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

/** 深拷贝（仅用于可JSON序列化的数据） */
function deepCopy(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/** 防抖 */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/** 生成唯一ID */
function genId(prefix = 'id') {
  return prefix + '_' + Date.now().toString(36) + '_' + randInt(1000, 9999);
}

/** 夹值 */
function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/** localStorage 安全读写 */
function lsGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function lsSet(key, value) {
  try { localStorage.setItem(key, value); return true; } catch (e) { return false; }
}

function lsRemove(key) {
  try { localStorage.removeItem(key); return true; } catch (e) { return false; }
}

function lsGetJSON(key) {
  const raw = lsGet(key);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}

/** 计算商业等级 */
function calcBusinessLevel(resources) {
  let level = 1;
  for (let i = BUSINESS_LEVELS.length - 1; i >= 0; i--) {
    const bl = BUSINESS_LEVELS[i];
    if (resources.gold >= bl.gold && resources.prestige >= bl.prestige) {
      level = bl.lv;
      break;
    }
  }
  return level;
}

function getBusinessLevelConfig(level) {
  return BUSINESS_LEVELS.find(bl => bl.lv === level) || BUSINESS_LEVELS[0];
}

/** 创建初始游戏状态 */
function createInitialState(eraId) {
  const era = getEraConfig(eraId);
  if (!era) { console.error('Unknown era:', eraId); eraId = ERAS.PIONEER; }

  const now = Date.now();
  const startChapter = CHAPTER_START[eraId] || 1;

  return {
    era: eraId,
    startEra: eraId,
    inGameYear: era.startYear,
    inGameMonth: 1,
    companyName: '',
    resources: {
      gold: era.startingConditions.initialFunds,
      prestige: era.startingConditions.initialPrestige,
      parts: Math.floor(era.startingConditions.initialFunds / 20),
      inspiration: 50,
      stardust: 0
    },
    businessLevel: calcBusinessLevel({
      gold: era.startingConditions.initialFunds,
      prestige: era.startingConditions.initialPrestige
    }),
    techTree: {
      unlocked: [...(era.startingConditions.startingTechs || [])],
      inProgress: {},
      skipped: []
    },
    aircraft: [],
    routes: [],
    quests: {
      mainLine: {
        currentChapter: startChapter,
        completedChapters: [],
        objectives: {}
      },
      sideQuests: { completed: [], active: [], progress: {} },
      extraQuests: { completed: [], active: [], unlocked: [] }
    },
    knowledgeCards: [],
    eventFlags: {},
    rivals: [],
    stats: {
      playTimeSeconds: 0,
      totalFlights: 0,
      totalPassengers: 0,
      accidents: 0
    },
    lastSavedAt: now,
    createdAt: now
  };
}

/** Toast 消息 */
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  container.appendChild(el);
  el.addEventListener('animationend', () => { if (el.parentNode) el.remove(); });
}

/** 切换面板 */
function switchPanel(panelId) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(panelId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const navMap = {
    'panel-dashboard': 'btn-nav-dashboard',
    'panel-lab': 'btn-nav-lab',
    'panel-routes': 'btn-nav-routes',
    'panel-hangar': 'btn-nav-hangar',
    'panel-quests': 'btn-nav-quests',
    'panel-knowledge': 'btn-nav-knowledge',
    'panel-saves': 'btn-nav-saves',
    'panel-era-select': 'btn-nav-era'
  };
  const navBtnId = navMap[panelId];
  if (navBtnId) {
    const navBtn = document.getElementById(navBtnId);
    if (navBtn) navBtn.classList.add('active');
  }
}

/** 确认弹窗 */
function showConfirm(title, message, onConfirm, onCancel) {
  const id = 'modal-confirm-' + Date.now();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay active';
  overlay.id = id;
  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">✕</button>
      </div>
      <div class="modal-body">${message}</div>
      <div class="modal-footer">
        <button class="btn btn-small" onclick="this.closest('.modal-overlay').remove()">取消</button>
        <button class="btn btn-gold btn-small" id="${id}-confirm">确认</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.getElementById(id + '-confirm').addEventListener('click', () => {
    overlay.remove();
    if (onConfirm) onConfirm();
  });
  overlay.querySelector('.modal-close').addEventListener('click', () => {
    if (onCancel) onCancel();
  });
}

/** 简单弹窗 */
function showModal(title, content, buttons = []) {
  const id = 'modal-' + Date.now();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay active';
  overlay.id = id;
  const btnHTML = buttons.length > 0
    ? buttons.map(b => `<button class="btn ${b.cls || ''}" data-action="${b.action || ''}">${b.label}</button>`).join('')
    : `<button class="btn btn-gold" onclick="this.closest('.modal-overlay').remove()">关闭</button>`;
  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">✕</button>
      </div>
      <div class="modal-body">${content}</div>
      <div class="modal-footer">${btnHTML}</div>
    </div>
  `;
  document.body.appendChild(overlay);
  buttons.forEach(b => {
    if (b.callback) {
      const btn = overlay.querySelector(`[data-action="${b.action}"]`);
      if (btn) btn.addEventListener('click', () => { b.callback(); overlay.remove(); });
    }
  });
  return overlay;
}

/** 检查是否满足资源条件 */
function checkResources(state, costs) {
  if (!costs) return true;
  for (const [res, amount] of Object.entries(costs)) {
    if ((state.resources[res] || 0) < amount) return false;
  }
  return true;
}

/** 扣除资源 */
function deductResources(state, costs) {
  if (!costs) return;
  for (const [res, amount] of Object.entries(costs)) {
    state.resources[res] = Math.max(0, (state.resources[res] || 0) - amount);
  }
}

/** 增加资源 */
function addResources(state, rewards) {
  if (!rewards) return;
  if (rewards.gold)      state.resources.gold      += rewards.gold;
  if (rewards.prestige)  state.resources.prestige  += rewards.prestige;
  if (rewards.parts)     state.resources.parts     += rewards.parts;
  if (rewards.inspiration) state.resources.inspiration += rewards.inspiration;
  if (rewards.stardust)  state.resources.stardust  += rewards.stardust;
}
