import { DOORWAY_TRIGGERS, MANOR_SPACES } from '@/data/ashbourneManorSpaces';

interface WalkableRect {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  floorY: number;
}

/**
 * Walkable architectural zones for Ground Floor (Y = 0), Exterior (Y = 0),
 * and First Floor (Y = 3.8). Doorways are explicit narrow corridors so the
 * visitor cannot clip through interior or exterior walls.
 */
const GROUND_WALKABLE: WalkableRect[] = [
  // Exterior Front Approach & Driveway
  { minX: -22, maxX: 22, minZ: 10.1, maxZ: 30, floorY: 0 },
  // Front Doorway Corridor (when door is open)
  { minX: -1.3, maxX: 1.3, minZ: 9.2, maxZ: 10.6, floorY: 0 },
  // Entrance Hall
  { minX: -3.6, maxX: 3.6, minZ: 2.0, maxZ: 9.6, floorY: 0 },
  // West Doorway: Entrance Hall <-> Great Drawing Room
  { minX: -4.4, maxX: -3.4, minZ: 4.1, maxZ: 6.3, floorY: 0 },
  // Great Drawing Room
  { minX: -13.3, maxX: -4.2, minZ: 0.6, maxZ: 9.5, floorY: 0 },
  // Doorway: Drawing Room <-> Ground Guest Suite
  { minX: -9.6, maxX: -7.4, minZ: -0.4, maxZ: 0.8, floorY: 0 },
  // Ground-Floor Guest Suite
  { minX: -13.3, maxX: -4.4, minZ: -9.5, maxZ: -0.2, floorY: 0 },
  // East Doorway: Entrance Hall <-> Orangery & Kitchen
  { minX: 3.4, maxX: 4.4, minZ: 4.1, maxZ: 6.3, floorY: 0 },
  // Orangery & Chef Kitchen
  { minX: 4.2, maxX: 14.3, minZ: 0.6, maxZ: 9.5, floorY: 0 },
  // Doorway: Orangery <-> Pool Pavilion
  { minX: 8.4, maxX: 10.6, minZ: -0.4, maxZ: 0.8, floorY: 0 },
  // Heated Indoor Pool Pavilion (walkway around basin)
  { minX: 4.4, maxX: 15.2, minZ: -10.8, maxZ: -0.2, floorY: 0 },
  // Doorway: Pool Pavilion <-> South Terrace
  { minX: 8.2, maxX: 10.8, minZ: -11.4, maxZ: -10.2, floorY: 0 },
  // Rear South Terrace & Gardens
  { minX: -24, maxX: 24, minZ: -32, maxZ: -10.6, floorY: 0 },
];

const FIRST_FLOOR_WALKABLE: WalkableRect[] = [
  // Upper Oak Gallery Landing
  { minX: -3.6, maxX: 3.6, minZ: -4.2, maxZ: 4.2, floorY: 3.8 },
  // West Doorway: Landing <-> Principal Valley Suite
  { minX: -4.4, maxX: -3.4, minZ: 3.4, maxZ: 5.6, floorY: 3.8 },
  // Principal Valley Suite
  { minX: -13.3, maxX: -4.2, minZ: 0.7, maxZ: 9.4, floorY: 3.8 },
  // Doorway: Principal Suite <-> Copper Bath Ensuite
  { minX: -9.6, maxX: -7.4, minZ: -0.2, maxZ: 0.9, floorY: 3.8 },
  // Principal Copper Bath Ensuite
  { minX: -13.3, maxX: -4.4, minZ: -5.8, maxZ: 0.1, floorY: 3.8 },
  // East Doorway: Landing <-> South Garden Suites
  { minX: 3.4, maxX: 4.4, minZ: 2.4, maxZ: 4.6, floorY: 3.8 },
  // South Garden Suites
  { minX: 4.2, maxX: 14.3, minZ: -5.8, maxZ: 9.4, floorY: 3.8 },
];

/** Staircase ramp connects Ground (Z = +2.2, Y = 0) to First Floor (Z = -2.6, Y = 3.8) */
function isOnStaircase(x: number, z: number): boolean {
  return x >= -1.4 && x <= 1.4 && z >= -2.8 && z <= 2.4;
}

export function getStaircaseElevation(z: number): number {
  const t = Math.max(0, Math.min(1, (2.2 - z) / (2.2 - -2.6)));
  return t * 3.8;
}

function isInsideRects(x: number, z: number, rects: WalkableRect[], frontDoorOpen: boolean): boolean {
  for (const r of rects) {
    // Block front door passage if door is closed
    if (!frontDoorOpen && r.minZ >= 9.0 && r.maxZ <= 10.7 && Math.abs(x) < 1.5) {
      continue;
    }
    if (x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ) {
      return true;
    }
  }
  return false;
}

export function resolvePlayerMovement(
  currentPos: [number, number, number],
  targetX: number,
  targetZ: number,
  frontDoorOpen: boolean
): [number, number, number] {
  const [, curY, curZ] = currentPos;
  const curX = currentPos[0];

  const isUpperLevel = curY > 2.2;

  const canStand = (px: number, pz: number): boolean => {
    if (isOnStaircase(px, pz)) return true;
    return isUpperLevel
      ? isInsideRects(px, pz, FIRST_FLOOR_WALKABLE, frontDoorOpen)
      : isInsideRects(px, pz, GROUND_WALKABLE, frontDoorOpen);
  };

  let nextX = curX;
  let nextZ = curZ;

  if (canStand(targetX, targetZ)) {
    nextX = targetX;
    nextZ = targetZ;
  } else if (canStand(targetX, curZ)) {
    nextX = targetX;
  } else if (canStand(curX, targetZ)) {
    nextZ = targetZ;
  }

  let floorY = isUpperLevel ? 3.8 : 0;
  if (isOnStaircase(nextX, nextZ)) {
    floorY = getStaircaseElevation(nextZ);
  }

  return [nextX, floorY + 1.7, nextZ];
}

export function detectSpaceAt(x: number, y: number, z: number): string | null {
  for (const space of MANOR_SPACES) {
    const b = space.zoneBounds;
    if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ && y >= b.minY && y <= b.maxY) {
      return space.id;
    }
  }
  return null;
}

export function detectDoorwayPrompt(x: number, y: number, z: number): string | null {
  for (const d of DOORWAY_TRIGGERS) {
    const dx = x - d.position[0];
    const dy = y - 1.7 - d.position[1];
    const dz = z - d.position[2];
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dist <= d.radius) {
      return d.label;
    }
  }
  return null;
}
