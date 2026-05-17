// ═══════════════════════════════════════════════════════
// 云端筑梦师 - 存档系统
// ═══════════════════════════════════════════════════════

function getSaveKey(slotId) {
  return GAME.SAVE_PREFIX + slotId;
}

function getAutoSaveKey(slotId) {
  return GAME.AUTO_SAVE_PREFIX + slotId;
}

function saveGame(state, slotId) {
  const saveData = {
    saveMeta: {
      slotId: slotId,
      version: GAME.VERSION,
      createdAt: state.createdAt,
      updatedAt: Date.now(),
      locked: false,
      playTimeSeconds: state.stats.playTimeSeconds
    },
    gameState: JSON.parse(JSON.stringify(state))
  };

  const key = getSaveKey(slotId);
  const success = lsSet(key, JSON.stringify(saveData));
  if (success) {
    state.lastSavedAt = Date.now();
  }
  return success;
}

function loadGame(slotId) {
  const key = getSaveKey(slotId);
  const raw = lsGetJSON(key);
  if (!raw || !raw.gameState) return null;
  return raw;
}

function deleteSave(slotId) {
  const key = getSaveKey(slotId);
  lsRemove(key);
}

function autoSave(state, slotNumber) {
  const slotId = 'auto_' + slotNumber;
  const saveData = {
    saveMeta: {
      slotId: slotId,
      version: GAME.VERSION,
      createdAt: state.createdAt,
      updatedAt: Date.now(),
      locked: false,
      playTimeSeconds: state.stats.playTimeSeconds,
      isAuto: true
    },
    gameState: JSON.parse(JSON.stringify(state))
  };
  lsSet(getAutoSaveKey(slotId), JSON.stringify(saveData));
  return slotId;
}

let _autoSaveCounter = 1;

function autoSaveRotate(state) {
  const slot = _autoSaveCounter;
  _autoSaveCounter = (_autoSaveCounter % GAME.MAX_AUTO_SAVES) + 1;
  return autoSave(state, slot);
}

function getAllManualSaves() {
  const saves = [];
  for (let i = 1; i <= GAME.MAX_MANUAL_SAVES; i++) {
    const raw = lsGetJSON(getSaveKey(i));
    if (raw) saves.push(raw);
  }
  return saves;
}

function getAllAutoSaves() {
  const saves = [];
  for (let i = 1; i <= GAME.MAX_AUTO_SAVES; i++) {
    const raw = lsGetJSON(getAutoSaveKey('auto_' + i));
    if (raw) saves.push(raw);
  }
  return saves;
}

function findEmptySlot() {
  for (let i = 1; i <= GAME.MAX_MANUAL_SAVES; i++) {
    if (!lsGetJSON(getSaveKey(i))) return i;
  }
  return -1;
}

function hasAnySave() {
  return getAllManualSaves().length > 0 || getAllAutoSaves().length > 0;
}

function getMostRecentSave() {
  const all = [...getAllManualSaves(), ...getAllAutoSaves()];
  all.sort(function(a, b) { return b.saveMeta.updatedAt - a.saveMeta.updatedAt; });
  return all[0] || null;
}

function restoreGameState(saveData) {
  const gs = saveData.gameState;
  // 深拷贝恢复
  const state = GS._state;
  Object.keys(gs).forEach(function(key) {
    state[key] = JSON.parse(JSON.stringify(gs[key]));
  });
  return state;
}
