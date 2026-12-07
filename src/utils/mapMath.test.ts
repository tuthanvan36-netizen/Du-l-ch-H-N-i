import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateUrbanDistanceKm, estimateTravelRoutes, clampZoom } from './mapMath';

test('returns zero distance and zero minutes for identical coordinates', () => {
  const hoanKiem = { lat: 21.0287, lng: 105.8523 };
  assert.equal(calculateUrbanDistanceKm(hoanKiem, hoanKiem), 0);
  assert.deepEqual(estimateTravelRoutes(hoanKiem, hoanKiem), {
    distanceKm: 0,
    walkMinutes: 0,
    evMinutes: 0,
    busMinutes: 0,
  });
});

test('calculates realistic urban distance between Hoan Kiem and Van Mieu', () => {
  const hoanKiem = { lat: 21.0287, lng: 105.8523 };
  const vanMieu = { lat: 21.0276, lng: 105.8355 };
  const km = calculateUrbanDistanceKm(hoanKiem, vanMieu);
  assert.ok(km >= 1.8 && km <= 2.6, `expected ~2.1 km, got ${km}`);

  const route = estimateTravelRoutes(hoanKiem, vanMieu);
  assert.ok(route.evMinutes < route.busMinutes);
  assert.ok(route.busMinutes <= route.walkMinutes);
});

test('clamps map zoom safely within bounds', () => {
  assert.equal(clampZoom(0.5), 1);
  assert.equal(clampZoom(1.55), 1.55);
  assert.equal(clampZoom(5), 2.4);
});
