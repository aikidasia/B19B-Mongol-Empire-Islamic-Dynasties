import type { MapNodeState, MapRouteState, PathResult, UpgradeId } from '../types';

/**
 * Computes the fastest travel path between originId and destinationId using Dijkstra's algorithm,
 * accounting for stocked remount stations, blizzards, terrain wear, bandits, closed passes, and upgrades.
 */
export function findOptimalPath(
  originId: string,
  destinationId: string,
  nodes: Map<string, MapNodeState>,
  routes: Map<string, MapRouteState>,
  unlockedUpgrades: Set<UpgradeId>,
  allowClosedFallback = true
): PathResult | null {
  const runDijkstra = (ignoreClosed: boolean): PathResult | null => {
    const dist = new Map<string, number>();
    const prevNode = new Map<string, string>();
    const prevRoute = new Map<string, string>();
    const visited = new Set<string>();

    for (const id of nodes.keys()) {
      dist.set(id, Infinity);
    }
    dist.set(originId, 0);

    // Build adjacency list
    const adj = new Map<string, Array<{ neighbor: string; route: MapRouteState }>>();
    for (const r of routes.values()) {
      if (r.closed && !ignoreClosed) continue;
      if (!adj.has(r.from)) adj.set(r.from, []);
      if (!adj.has(r.to)) adj.set(r.to, []);
      adj.get(r.from)!.push({ neighbor: r.to, route: r });
      adj.get(r.to)!.push({ neighbor: r.from, route: r });
    }

    while (visited.size < nodes.size) {
      let u: string | null = null;
      let best = Infinity;
      for (const [id, d] of dist.entries()) {
        if (!visited.has(id) && d < best) {
          best = d;
          u = id;
        }
      }
      if (u === null || best === Infinity) break;
      if (u === destinationId) break;
      visited.add(u);

      const uNode = nodes.get(u);
      const edges = adj.get(u) ?? [];
      for (const { neighbor, route } of edges) {
        if (visited.has(neighbor)) continue;
        const vNode = nodes.get(neighbor);
        const edgeTime = estimateSegmentSeconds(uNode, vNode, route, unlockedUpgrades);
        const alt = best + edgeTime;
        if (alt < (dist.get(neighbor) ?? Infinity)) {
          dist.set(neighbor, alt);
          prevNode.set(neighbor, u);
          prevRoute.set(neighbor, route.id);
        }
      }
    }

    if ((dist.get(destinationId) ?? Infinity) === Infinity) {
      return null;
    }

    const pathNodes: string[] = [];
    const routeIds: string[] = [];
    let curr: string | undefined = destinationId;
    while (curr) {
      pathNodes.unshift(curr);
      const rId = prevRoute.get(curr);
      if (rId) routeIds.unshift(rId);
      curr = prevNode.get(curr);
    }

    let hasBlizzard = false;
    let hasBandits = false;
    let lowStockStops = 0;

    for (const rId of routeIds) {
      const r = routes.get(rId);
      if (r?.blizzard) hasBlizzard = true;
      if (r?.bandits) hasBandits = true;
    }
    for (let i = 1; i < pathNodes.length - 1; i++) {
      const n = nodes.get(pathNodes[i]);
      if (n && n.kind === 'site' && (!n.built || n.horses <= 0)) {
        lowStockStops++;
      }
    }

    return {
      nodes: pathNodes,
      routeIds,
      estimatedSec: dist.get(destinationId) ?? 0,
      hasBlizzard,
      hasBandits,
      lowStockStops,
    };
  };

  const primary = runDijkstra(false);
  if (primary || !allowClosedFallback) return primary;
  return runDijkstra(true);
}

export function estimateSegmentSeconds(
  fromNode: MapNodeState | undefined,
  toNode: MapNodeState | undefined,
  route: MapRouteState,
  unlockedUpgrades: Set<UpgradeId>
): number {
  // Base speed in distance units per second
  let speed = 28;
  if (unlockedUpgrades.has('swift_steeds')) {
    speed *= 1.3;
  }

  // Remount station fresh horse boost
  const hasFreshStart =
    fromNode && (fromNode.kind === 'hub' || (fromNode.built && fromNode.horses > 0));
  if (hasFreshStart) {
    speed *= 1.85;
  } else {
    speed *= 0.62;
  }

  // Station durability penalty
  if (fromNode && fromNode.built && fromNode.durability < 40) {
    speed *= 0.78;
  }

  // Route wear penalty
  const wearFactor = 1 - (route.wear / 100) * 0.35;
  speed *= wearFactor;

  // Blizzard penalty
  if (route.blizzard) {
    speed *= unlockedUpgrades.has('winter_tack') ? 0.68 : 0.36;
  }

  // Bandit risk penalty in pathfinding so couriers prefer guarded routes
  const guarded = Boolean(fromNode?.reinforced || toNode?.reinforced);
  if (route.bandits && !guarded) {
    speed *= 0.6;
  }

  // Slight terrain modifier
  if (route.terrain === 'mountain') speed *= 0.92;
  if (route.terrain === 'desert') speed *= 0.95;

  // Prefer built stations slightly even at equal distance
  if (toNode && toNode.built && toNode.horses > 0) {
    speed *= 1.06;
  }

  return route.distance / Math.max(6, speed);
}
