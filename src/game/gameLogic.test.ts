import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PlayerState,
  createInitialPlayer,
  stepPlayerPhysics,
  findNearestStation,
  computeStampReward,
  checkAllStampsCollected,
  WORLD_WIDTH,
  WORLD_HEIGHT,
} from './gameLogic';

const emptyInput = {
  up: false,
  down: false,
  left: false,
  right: false,
  run: false,
  jumpJustPressed: false,
};

test('player moves smoothly with directional input and stays within world bounds', () => {
  let player = createInitialPlayer(500, 300);
  const step1 = stepPlayerPhysics(player, { ...emptyInput, right: true }, 0.05);
  assert.ok(step1.player.x > 500);
  assert.equal(step1.player.facing, 'right');
  assert.equal(step1.player.anim, 'walk');

  // Run input increases speed and switches to run animation
  const stepRun = stepPlayerPhysics(player, { ...emptyInput, left: true, run: true }, 0.05);
  assert.ok(stepRun.player.x < 500);
  assert.equal(stepRun.player.facing, 'left');
  assert.equal(stepRun.player.anim, 'run');

  // Clamp near edges
  player = createInitialPlayer(WORLD_WIDTH - 10, WORLD_HEIGHT - 10);
  const clamped = stepPlayerPhysics(player, { ...emptyInput, right: true, down: true }, 0.05);
  assert.ok(clamped.player.x <= WORLD_WIDTH - 36);
  assert.ok(clamped.player.y <= WORLD_HEIGHT - 32);
});

test('jump physics trigger takeoff, aerial anim, and landing squash', () => {
  let player = createInitialPlayer(400, 300);
  const jumpStep = stepPlayerPhysics(player, { ...emptyInput, jumpJustPressed: true }, 0.016);
  assert.equal(jumpStep.jumped, true);
  assert.equal(jumpStep.player.anim, 'jump');
  assert.ok(jumpStep.player.z > 0);

  player = jumpStep.player;
  let landed = false;
  for (let i = 0; i < 60; i++) {
    const res = stepPlayerPhysics(player, emptyInput, 0.02);
    player = res.player;
    if (res.landed) {
      landed = true;
      break;
    }
  }
  assert.equal(landed, true);
  assert.equal(player.z, 0);
});

test('click-to-walk moves toward target and stops upon arrival', () => {
  let player: PlayerState = { ...createInitialPlayer(200, 200), targetX: 240, targetY: 200 };
  for (let i = 0; i < 15; i++) {
    player = stepPlayerPhysics(player, emptyInput, 0.03).player;
  }
  assert.ok(Math.abs(player.x - 240) <= 6);
  assert.equal(player.targetX, null);
});

test('proximity detection and stamp scoring work accurately', () => {
  const stations = [
    { id: 'a', x: 100, y: 100 },
    { id: 'b', x: 500, y: 300 },
  ];
  assert.equal(findNearestStation({ x: 120, y: 110 }, stations)?.id, 'a');
  assert.equal(findNearestStation({ x: 300, y: 300 }, stations), null);

  assert.equal(computeStampReward(false, true), 150);
  assert.equal(computeStampReward(false, false), 100);
  assert.equal(computeStampReward(true, true), 50);

  assert.equal(checkAllStampsCollected(['a', 'b'], 2), true);
  assert.equal(checkAllStampsCollected(['a', 'a'], 2), false);
});
