import { ARM_TIERS, SLING_TIERS } from './data';
import { TrebuchetParams, UpgradeState } from './types';

export const GRAVITY = 9.81; // m/s^2
export const PROJECTILE_MASS_KG = 45; // Historical granite siege stone
export const COUNTERWEIGHT_DROP_M = 8.5; // Effective lever-coupled drop energy height
export const RELEASE_ORIGIN_X_M = 2.5; // Horizontal offset from fulcrum at release
export const RELEASE_ORIGIN_Y_M = 11.5; // Height above river level at release

export interface TrajectoryPoint {
  x: number; // meters
  y: number; // meters above river
  vx: number;
  vy: number;
  t: number;
}

export function getArmMaxKg(upgrades: UpgradeState): number {
  const tier = ARM_TIERS[Math.min(upgrades.armTier, ARM_TIERS.length - 1)];
  return tier.maxKg;
}

export function isOverloaded(params: TrebuchetParams, upgrades: UpgradeState): boolean {
  return params.massKg > getArmMaxKg(upgrades);
}

/**
 * Computes initial projectile launch speed (m/s) from counterweight mass,
 * sling length whip leverage, and sling upgrade efficiency.
 */
export function computeLaunchSpeed(params: TrebuchetParams, upgrades: UpgradeState): number {
  const slingTier = SLING_TIERS[Math.min(upgrades.slingTier, SLING_TIERS.length - 1)];
  // Longer sling increases tip speed via whip leverage with realistic diminishing returns
  const slingFactor = 0.72 + 0.145 * Math.sqrt(Math.max(1.5, params.slingM));
  // Effective energy conversion from gravitational potential energy of counterweight
  const potentialEnergy = params.massKg * GRAVITY * COUNTERWEIGHT_DROP_M;
  const effectiveInertia = 22 + 0.014 * params.massKg;
  const baseEfficiency = 0.56 * slingFactor * slingTier.efficiencyBonus;
  const speed = Math.sqrt((2 * baseEfficiency * potentialEnergy) / effectiveInertia);
  return speed;
}

export function computeInitialVelocity(
  params: TrebuchetParams,
  upgrades: UpgradeState
): { vx: number; vy: number; speed: number } {
  const speed = computeLaunchSpeed(params, upgrades);
  const rad = (params.angleDeg * Math.PI) / 180;
  return {
    vx: speed * Math.cos(rad),
    vy: speed * Math.sin(rad),
    speed,
  };
}

/**
 * Steps a projectile forward by dt seconds under gravity, quadratic air drag, and wind.
 */
export function stepProjectile(
  state: TrajectoryPoint,
  dt: number,
  windMs: number,
  dragFactor: number
): TrajectoryPoint {
  const relVx = state.vx - windMs;
  const relVy = state.vy;
  const relSpeed = Math.hypot(relVx, relVy);

  const ax = -dragFactor * relSpeed * relVx;
  const ay = -GRAVITY - dragFactor * relSpeed * relVy;

  // Semi-implicit Euler (symplectic) for crisp, stable arcs
  const vx = state.vx + ax * dt;
  const vy = state.vy + ay * dt;
  const x = state.x + vx * dt;
  const y = state.y + vy * dt;

  return { x, y, vx, vy, t: state.t + dt };
}

/**
 * Generates full predicted trajectory points until y <= 0 (river surface).
 */
export function predictTrajectory(
  params: TrebuchetParams,
  upgrades: UpgradeState,
  windMs: number,
  dragFactor: number,
  sampleStepS = 0.08
): { points: TrajectoryPoint[]; landingX: number; apexY: number; apexX: number } {
  const { vx, vy } = computeInitialVelocity(params, upgrades);
  let cur: TrajectoryPoint = {
    x: RELEASE_ORIGIN_X_M,
    y: RELEASE_ORIGIN_Y_M,
    vx,
    vy,
    t: 0,
  };

  const points: TrajectoryPoint[] = [cur];
  let apexY = cur.y;
  let apexX = cur.x;
  const subDt = 1 / 120;
  let accum = 0;

  for (let i = 0; i < 2400; i++) {
    const prev = cur;
    cur = stepProjectile(cur, subDt, windMs, dragFactor);
    if (cur.y > apexY) {
      apexY = cur.y;
      apexX = cur.x;
    }
    accum += subDt;
    if (cur.y <= 0) {
      // Interpolate exact waterline intersection
      const frac = prev.y / Math.max(0.0001, prev.y - cur.y);
      const landX = prev.x + (cur.x - prev.x) * frac;
      points.push({ x: landX, y: 0, vx: cur.vx, vy: cur.vy, t: prev.t + subDt * frac });
      return { points, landingX: landX, apexY, apexX };
    }
    if (accum >= sampleStepS) {
      points.push(cur);
      accum = 0;
    }
  }

  return { points, landingX: cur.x, apexY, apexX };
}
