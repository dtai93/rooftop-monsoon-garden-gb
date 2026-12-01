// Read and write the small, version-checked season record in browser storage.
import { acceptSavedGame } from '../garden/game-state.js';

const KEY = 'rooftop-monsoon-season-v1';

export function loadSeason() {
  const saved = localStorage.getItem(KEY);
  return saved === null ? null : acceptSavedGame(JSON.parse(saved));
}

export function saveSeason(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}
