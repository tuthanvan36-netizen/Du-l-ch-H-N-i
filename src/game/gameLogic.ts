export const WORLD_WIDTH = 1000;
export const WORLD_HEIGHT = 562.5;
export const PLAYER_RADIUS = 18;
export const STATION_INTERACT_RADIUS = 56;
export const WALK_SPEED = 165;
export const RUN_SPEED = 260;
export const JUMP_VELOCITY = 290;
export const GRAVITY = 880;

export type CharacterAnimState = 'idle' | 'walk' | 'run' | 'jump' | 'interact';

export interface PlayerState {
  x: number;
  y: number;
  z: number; // height off ground for jump
  vz: number;
  vx: number;
  vy: number;
  facing: 'left' | 'right';
  anim: CharacterAnimState;
  gaitDistance: number;
  targetX: number | null;
  targetY: number | null;
  squashX: number;
  squashY: number;
}

export interface InputSnapshot {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  run: boolean;
  jumpJustPressed: boolean;
}

export interface StationCoords {
  id: string;
  x: number;
  y: number;
}

export function createInitialPlayer(x = 500, y = 365): PlayerState {
  return {
    x,
    y,
    z: 0,
    vz: 0,
    vx: 0,
    vy: 0,
    facing: 'right',
    anim: 'idle',
    gaitDistance: 0,
    targetX: null,
    targetY: null,
    squashX: 1,
    squashY: 1,
  };
}

export function stepPlayerPhysics(
  player: PlayerState,
  input: InputSnapshot,
  rawDt: number,
  isInteracting = false
): { player: PlayerState; jumped: boolean; landed: boolean } {
  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  const next: PlayerState = { ...player };
  let jumped = false;
  let landed = false;

  // Recover squash & stretch smoothly
  const damp = 1 - Math.exp(-14 * dt);
  next.squashX += (1 - next.squashX) * damp;
  next.squashY += (1 - next.squashY) * damp;

  if (isInteracting) {
    next.vx = 0;
    next.vy = 0;
    next.targetX = null;
    next.targetY = null;
    next.anim = 'interact';
    return { player: next, jumped: false, landed: false };
  }

  let dx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  let dy = (input.down ? 1 : 0) - (input.up ? 1 : 0);

  if (dx !== 0 || dy !== 0) {
    // Manual keyboard / D-pad overrides click-to-walk target
    next.targetX = null;
    next.targetY = null;
    const mag = Math.hypot(dx, dy);
    dx /= mag;
    dy /= mag;
  } else if (next.targetX !== null && next.targetY !== null) {
    const tx = next.targetX - next.x;
    const ty = next.targetY - next.y;
    const dist = Math.hypot(tx, ty);
    if (dist <= 6) {
      next.targetX = null;
      next.targetY = null;
    } else {
      dx = tx / dist;
      dy = ty / dist;
    }
  }

  const speed = input.run ? RUN_SPEED : WALK_SPEED;
  next.vx = dx * speed;
  next.vy = dy * speed;

  if (Math.abs(next.vx) > 2) {
    next.facing = next.vx >= 0 ? 'right' : 'left';
  }

  next.x = Math.min(WORLD_WIDTH - 36, Math.max(36, next.x + next.vx * dt));
  next.y = Math.min(WORLD_HEIGHT - 32, Math.max(46, next.y + next.vy * dt));

  const movedDist = Math.hypot(next.x - player.x, next.y - player.y);
  next.gaitDistance += movedDist;

  // Jump physics (height Z)
  if (input.jumpJustPressed && next.z <= 0.5) {
    next.vz = JUMP_VELOCITY;
    next.z = 1;
    next.squashX = 0.84;
    next.squashY = 1.18;
    jumped = true;
  }

  if (next.z > 0 || next.vz > 0) {
    next.z += next.vz * dt;
    next.vz -= GRAVITY * dt;
    if (next.z <= 0) {
      next.z = 0;
      next.vz = 0;
      next.squashX = 1.2;
      next.squashY = 0.8;
      landed = true;
    }
  }

  if (next.z > 0.5) {
    next.anim = 'jump';
  } else if (movedDist > 0.15) {
    next.anim = input.run ? 'run' : 'walk';
  } else {
    next.anim = 'idle';
  }

  return { player: next, jumped, landed };
}

export function findNearestStation<T extends StationCoords>(
  player: Pick<PlayerState, 'x' | 'y'>,
  stations: T[],
  maxRadius = STATION_INTERACT_RADIUS
): T | null {
  let closest: T | null = null;
  let bestDist = maxRadius;

  for (const station of stations) {
    const dist = Math.hypot(station.x - player.x, station.y - player.y);
    if (dist <= bestDist) {
      bestDist = dist;
      closest = station;
    }
  }
  return closest;
}

export function computeStampReward(alreadyCollected: boolean, answeredCorrectly: boolean): number {
  const baseStamp = alreadyCollected ? 0 : 100;
  const quizBonus = answeredCorrectly ? 50 : 0;
  return baseStamp + quizBonus;
}

export function checkAllStampsCollected(collectedIds: string[], totalStations: number): boolean {
  return totalStations > 0 && new Set(collectedIds).size >= totalStations;
}
