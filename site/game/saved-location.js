export const SAVED_LOCATION_KEY = 'island-blocks-location-v1';

export function readSavedIsland(storage, islands, fallbackId) {
  try {
    const savedId = storage.getItem(SAVED_LOCATION_KEY);
    return islands.some(island => island.id === savedId) ? savedId : fallbackId;
  } catch {
    return fallbackId;
  }
}

export function writeSavedIsland(storage, islands, islandId) {
  if (!islands.some(island => island.id === islandId)) return false;
  try {
    storage.setItem(SAVED_LOCATION_KEY, islandId);
    return true;
  } catch {
    return false;
  }
}

export function clearSavedIsland(storage) {
  try {
    storage.removeItem(SAVED_LOCATION_KEY);
  } catch {
    // Location persistence is optional when browser storage is unavailable.
  }
}
