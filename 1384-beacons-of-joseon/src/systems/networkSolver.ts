import { BEACON_LINES, GRAPH_NODE_MAP } from '../data/mapData';
import { BeaconLineId, RelayState, SignalSolution } from '../types';

export function makeEdgeKey(a: string, b: string): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

/**
 * Returns the list of neighbor IDs that a node currently exposes as active ports.
 * Origins and Capital expose all of their neighbors.
 * Relays expose only the neighbors in their current rotation, unless blocked by Fog or Raid.
 */
export function getActivePorts(
  nodeId: string,
  relays: Record<string, RelayState>
): string[] {
  const def = GRAPH_NODE_MAP[nodeId];
  if (!def) return [];
  if (def.kind === 'origin' || def.kind === 'capital') {
    return def.neighbors;
  }
  const st = relays[nodeId];
  if (!st || st.fogged || st.raided) return [];
  const rotList = def.rotations;
  if (!rotList || rotList.length === 0) return def.neighbors;
  const indices = rotList[st.rotationIndex % rotList.length];
  return indices.map((i) => def.neighbors[i]).filter(Boolean);
}

/**
 * Checks whether two adjacent nodes mutually point active connector arms at each other.
 */
export function areMutuallyConnected(
  a: string,
  b: string,
  relays: Record<string, RelayState>
): boolean {
  const portsA = getActivePorts(a, relays);
  if (!portsA.includes(b)) return false;
  const portsB = getActivePorts(b, relays);
  return portsB.includes(a);
}

/**
 * Solves all 5 Bongsu signal chains from their border origins toward Namsan.
 * For each line, performs BFS over mutually connected active edges:
 * - Records every reachable node and edge carrying that line's signal (for live visual feedback).
 * - Marks the line as "lit" if Namsan is reached.
 */
export function solveSignalNetwork(
  relays: Record<string, RelayState>
): SignalSolution {
  const litLines: BeaconLineId[] = [];
  const edgeLines: Record<string, BeaconLineId[]> = {};
  const nodeLines: Record<string, BeaconLineId[]> = {};

  for (const line of BEACON_LINES) {
    const start = line.originNodeId;
    const visited = new Set<string>([start]);
    const queue: string[] = [start];

    if (!nodeLines[start]) nodeLines[start] = [];
    nodeLines[start].push(line.id);

    while (queue.length > 0) {
      const curr = queue.shift()!;
      // Do not propagate OUT of Namsan into other lines
      if (curr === 'namsan') continue;

      const ports = getActivePorts(curr, relays);
      for (const next of ports) {
        if (!areMutuallyConnected(curr, next, relays)) continue;

        const key = makeEdgeKey(curr, next);
        if (!edgeLines[key]) edgeLines[key] = [];
        if (!edgeLines[key].includes(line.id)) {
          edgeLines[key].push(line.id);
        }

        if (!visited.has(next)) {
          visited.add(next);
          if (!nodeLines[next]) nodeLines[next] = [];
          if (!nodeLines[next].includes(line.id)) {
            nodeLines[next].push(line.id);
          }
          queue.push(next);
        }
      }
    }

    if (visited.has('namsan')) {
      litLines.push(line.id);
    }
  }

  return { litLines, edgeLines, nodeLines };
}
