import {
  MAIZE_KCAL_PER_KG,
  MAP_EDGES,
  MAP_NODES,
  PORTER_MAX_LOAD_KG,
  TERRAIN_SPECS,
} from '../data/petenMap';
import type {
  LegEvaluation,
  MapEdge,
  MapNode,
  MissionConfig,
  RouteEvaluation,
  TerrainType,
} from '../types';

export function getNodeById(id: string): MapNode | undefined {
  return MAP_NODES.find((n) => n.id === id);
}

export function findEdgeBetween(a: string, b: string): MapEdge | undefined {
  return MAP_EDGES.find(
    (e) => (e.from === a && e.to === b) || (e.from === b && e.to === a),
  );
}

export function getNeighbors(nodeId: string, unlockedNodes?: string[]): string[] {
  const allowed = unlockedNodes ? new Set(unlockedNodes) : null;
  const out: string[] = [];
  for (const e of MAP_EDGES) {
    let other: string | null = null;
    if (e.from === nodeId) other = e.to;
    else if (e.to === nodeId) other = e.from;
    if (other && (!allowed || allowed.has(other))) {
      out.push(other);
    }
  }
  return out;
}

export function getEffectiveTerrain(edge: MapEdge, pavedEdges: Set<string>): TerrainType {
  if (pavedEdges.has(edge.id)) return 'sacbe';
  return edge.baseTerrain;
}

/**
 * Evaluates a planned route from origin through intermediate waypoints to destination.
 * Splits the path into relay legs whenever the route passes through an active Ally-Staging Post.
 */
export function evaluateRoute(
  path: string[],
  stagingPosts: Set<string>,
  pavedEdges: Set<string>,
  mission: MissionConfig,
): RouteEvaluation {
  const edges: MapEdge[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    const e = findEdgeBetween(path[i], path[i + 1]);
    if (e) edges.push(e);
  }

  if (path.length < 2 || edges.length !== path.length - 1) {
    return {
      path,
      edges,
      totalDistanceKm: 0,
      totalCaloriesPerPorterChain: 0,
      legs: [],
      feasible: false,
      failureReason: 'Select a connected settlement on the map to begin planning your route.',
      reachedTarget: false,
      netPerPorterFinalLegKg: 0,
      effectiveEndToEndPct: 0,
      totalPortersRequired: 0,
      bottleneckLegIndex: -1,
      meetsMissionGoal: false,
    };
  }

  // Partition path into relay legs at each intermediate staging post
  const rawLegs: { nodePath: string[]; legEdges: MapEdge[] }[] = [];
  let currentNodes = [path[0]];
  let currentEdges: MapEdge[] = [];

  for (let i = 0; i < edges.length; i++) {
    const nextNode = path[i + 1];
    currentNodes.push(nextNode);
    currentEdges.push(edges[i]);

    const isLast = i === edges.length - 1;
    if (isLast || stagingPosts.has(nextNode)) {
      rawLegs.push({ nodePath: currentNodes, legEdges: currentEdges });
      currentNodes = [nextNode];
      currentEdges = [];
    }
  }

  const legs: LegEvaluation[] = [];
  let totalDistanceKm = 0;
  let totalCaloriesPerPorterChain = 0;
  let allFeasible = true;
  let failureReason: string | undefined;

  for (let idx = 0; idx < rawLegs.length; idx++) {
    const rl = rawLegs[idx];
    let legDist = 0;
    let legKcal = 0;
    const terrainDist: Record<TerrainType, number> = { sacbe: 0, jungle: 0, bajo: 0 };

    for (const e of rl.legEdges) {
      const t = getEffectiveTerrain(e, pavedEdges);
      legDist += e.distanceKm;
      legKcal += e.distanceKm * TERRAIN_SPECS[t].kcalPerKmRoundTrip;
      terrainDist[t] += e.distanceKm;
    }

    const maizeBurnedKg = legKcal / MAIZE_KCAL_PER_KG;
    const netPayloadPerPorterKg = Math.max(0, PORTER_MAX_LOAD_KG - maizeBurnedKg);
    const efficiencyPct = (netPayloadPerPorterKg / PORTER_MAX_LOAD_KG) * 100;
    const feasible = netPayloadPerPorterKg >= 0.5;

    let dominantTerrain: TerrainType = 'jungle';
    if (terrainDist.bajo >= terrainDist.jungle && terrainDist.bajo >= terrainDist.sacbe) {
      dominantTerrain = 'bajo';
    } else if (terrainDist.sacbe >= terrainDist.jungle && terrainDist.sacbe >= terrainDist.bajo) {
      dominantTerrain = 'sacbe';
    }

    if (!feasible && allFeasible) {
      allFeasible = false;
      const startName = getNodeById(rl.nodePath[0])?.name ?? rl.nodePath[0];
      const endName = getNodeById(rl.nodePath[rl.nodePath.length - 1])?.name ?? rl.nodePath[rl.nodePath.length - 1];
      failureReason = `Leg ${idx + 1} (${startName} → ${endName}, ${legDist} km) exceeds porter operational reach! Porters burn ${maizeBurnedKg.toFixed(1)} kg out of their 35 kg pack. Add an Ally-Staging Post or pave a Sacbe.`;
    }

    totalDistanceKm += legDist;
    totalCaloriesPerPorterChain += legKcal;

    legs.push({
      legIndex: idx,
      fromId: rl.nodePath[0],
      toId: rl.nodePath[rl.nodePath.length - 1],
      hubStartId: rl.nodePath[0],
      hubEndId: rl.nodePath[rl.nodePath.length - 1],
      nodePath: rl.nodePath,
      edgeIds: rl.legEdges.map((e) => e.id),
      distanceKm: legDist,
      caloricBurnKcal: legKcal,
      maizeBurnedKg,
      netPayloadPerPorterKg,
      efficiencyPct,
      feasible,
      portersNeeded: 0,
      totalMaizeLoadedKg: 0,
      deliveredKg: 0,
      dominantTerrain,
    });
  }

  // Backward relay propagation: calculate exact porters needed per leg to deliver mission.targetDeliveryKg
  let totalPortersRequired = 0;
  let bottleneckLegIndex = -1;
  let maxPortersOnLeg = -1;

  if (allFeasible) {
    let requiredAtLegEndKg = mission.targetDeliveryKg;
    for (let idx = legs.length - 1; idx >= 0; idx--) {
      const leg = legs[idx];
      const porters = Math.ceil(requiredAtLegEndKg / leg.netPayloadPerPorterKg);
      leg.portersNeeded = porters;
      leg.totalMaizeLoadedKg = porters * PORTER_MAX_LOAD_KG;
      leg.deliveredKg = Number((porters * leg.netPayloadPerPorterKg).toFixed(1));
      totalPortersRequired += porters;

      if (porters > maxPortersOnLeg) {
        maxPortersOnLeg = porters;
        bottleneckLegIndex = idx;
      }

      // Previous leg must supply the exact maize loaded onto this leg's porters
      requiredAtLegEndKg = leg.totalMaizeLoadedKg;
    }
  }

  const reachedTarget = path[path.length - 1] === mission.targetId;
  const netPerPorterFinalLegKg = legs.length > 0 ? legs[legs.length - 1].netPayloadPerPorterKg : 0;
  const firstLegLoaded = legs.length > 0 ? legs[0].totalMaizeLoadedKg : 0;
  const effectiveEndToEndPct =
    allFeasible && firstLegLoaded > 0 ? (mission.targetDeliveryKg / firstLegLoaded) * 100 : 0;

  let meetsMissionGoal = false;
  if (allFeasible && reachedTarget) {
    const underPorterCap = totalPortersRequired <= mission.maxTotalPorters;
    const meetsMinNet =
      mission.minNetPerPorterKg === undefined ||
      netPerPorterFinalLegKg >= mission.minNetPerPorterKg;
    meetsMissionGoal = underPorterCap && meetsMinNet;
    if (!underPorterCap && !failureReason) {
      failureReason = `Route works, but requires ${totalPortersRequired} porters (budget limit: ${mission.maxTotalPorters}). Try paving a Sacbe or choosing a more efficient staging hub!`;
    } else if (!meetsMinNet && !failureReason) {
      failureReason = `Net payload per porter (${netPerPorterFinalLegKg.toFixed(1)} kg) is below the ${mission.minNetPerPorterKg} kg efficiency goal. Try upgrading a trail to a Sacbe!`;
    }
  } else if (allFeasible && !reachedTarget) {
    const targetName = getNodeById(mission.targetId)?.name ?? mission.targetId;
    failureReason = `Continue extending your route until it reaches ${targetName}.`;
  }

  return {
    path,
    edges,
    totalDistanceKm,
    totalCaloriesPerPorterChain,
    legs,
    feasible: allFeasible,
    failureReason,
    reachedTarget,
    netPerPorterFinalLegKg,
    effectiveEndToEndPct,
    totalPortersRequired,
    bottleneckLegIndex,
    meetsMissionGoal,
  };
}

/**
 * Computes concentric porter-range ring radii (in km) around a hub.
 * If the hub has at least one connected Sacbe, shows the extended sacbe reach ring as well.
 */
export function getHubRangeRingsKm(hubId: string, pavedEdges: Set<string>): {
  highEffKm: number;
  medEffKm: number;
  maxJungleKm: number;
  hasSacbe: boolean;
  maxSacbeKm: number;
} {
  const connected = MAP_EDGES.filter((e) => e.from === hubId || e.to === hubId);
  const hasSacbe = connected.some((e) => getEffectiveTerrain(e, pavedEdges) === 'sacbe');
  return {
    highEffKm: 23, // ~50% net payload in jungle
    medEffKm: 35, // ~25% net payload in jungle
    maxJungleKm: TERRAIN_SPECS.jungle.maxReachKm, // 46 km
    hasSacbe,
    maxSacbeKm: TERRAIN_SPECS.sacbe.maxReachKm, // 84 km
  };
}
