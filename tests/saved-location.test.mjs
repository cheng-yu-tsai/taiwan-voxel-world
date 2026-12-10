import assert from 'node:assert/strict';
import test from 'node:test';
import { ISLANDS } from '../site/game/config.js';
import { clearSavedIsland, readSavedIsland, SAVED_LOCATION_KEY, writeSavedIsland } from '../site/game/saved-location.js';

function memoryStorage(initial = null) {
  const values = new Map(initial === null ? [] : [[SAVED_LOCATION_KEY, initial]]);
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
}

test('reads only configured island IDs and falls back for missing or invalid values', () => {
  assert.equal(readSavedIsland(memoryStorage('green'), ISLANDS, 'main'), 'green');
  assert.equal(readSavedIsland(memoryStorage(), ISLANDS, 'main'), 'main');
  assert.equal(readSavedIsland(memoryStorage('unknown'), ISLANDS, 'main'), 'main');
});

test('writes known islands and clears the saved destination', () => {
  const storage = memoryStorage();
  assert.equal(writeSavedIsland(storage, ISLANDS, 'orchid'), true);
  assert.equal(readSavedIsland(storage, ISLANDS, 'main'), 'orchid');
  assert.equal(writeSavedIsland(storage, ISLANDS, 'unknown'), false);
  clearSavedIsland(storage);
  assert.equal(readSavedIsland(storage, ISLANDS, 'main'), 'main');
});

test('storage failures do not prevent starting or traveling', () => {
  const storage = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
    removeItem() { throw new Error('blocked'); },
  };
  assert.equal(readSavedIsland(storage, ISLANDS, 'main'), 'main');
  assert.equal(writeSavedIsland(storage, ISLANDS, 'green'), false);
  assert.doesNotThrow(() => clearSavedIsland(storage));
});
