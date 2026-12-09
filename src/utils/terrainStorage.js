export const TERRAIN_STORAGE_KEY = 'biodiv_sfl_terrain_cells_v1';

/**
 * Load terrain exploration progress from localStorage.
 * Returns { explored: { [cellId]: { done: boolean, date?: string, note?: string } } }.
 */
export function loadTerrainState() {
  try {
    const raw = localStorage.getItem(TERRAIN_STORAGE_KEY);
    if (!raw) return { explored: {} };
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.explored && typeof parsed.explored === 'object') {
      return parsed;
    }
    return { explored: {} };
  } catch {
    return { explored: {} };
  }
}

export function saveTerrainState(state) {
  try {
    localStorage.setItem(TERRAIN_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('biodiv-terrain-updated'));
  } catch {
    // Ignore storage quota errors
  }
}

export function toggleCellExplored(cellId) {
  const state = loadTerrainState();
  const prev = state.explored[cellId];
  const nextDone = !(prev && prev.done);
  const next = {
    ...state,
    explored: {
      ...state.explored,
      [cellId]: {
        ...(prev || {}),
        done: nextDone,
        date: nextDone ? new Date().toISOString().slice(0, 10) : prev?.date || '',
      },
    },
  };
  saveTerrainState(next);
  return next;
}

export function updateCellNote(cellId, note) {
  const state = loadTerrainState();
  const prev = state.explored[cellId] || { done: false };
  const next = {
    ...state,
    explored: {
      ...state.explored,
      [cellId]: {
        ...prev,
        note,
      },
    },
  };
  saveTerrainState(next);
  return next;
}

export function clearTerrainState() {
  saveTerrainState({ explored: {} });
}
