(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-BXT0wx/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-BXT0wx/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }

  // src/scenes/WagenburgScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/hex.ts
  var HEX_DIRS = [
    { q: 1, r: 0 },
    // 0: East-ish (30° in flat-top? Actually flat-top axial: (1,0) is +30°, let's compute exact angles)
    { q: 0, r: 1 },
    // 1: South (90°)
    { q: -1, r: 1 },
    // 2: SW (150°)
    { q: -1, r: 0 },
    // 3: NW (210°)
    { q: 0, r: -1 },
    // 4: North (270°)
    { q: 1, r: -1 }
    // 5: NE (330°)
  ];
  function hexKey(q, r) {
    return `${q},${r}`;
  }
  function hexDistance(a, b) {
    const dq = a.q - b.q;
    const dr = a.r - b.r;
    const ds = -(a.q + a.r) - -(b.q + b.r);
    return Math.max(Math.abs(dq), Math.abs(dr), Math.abs(ds));
  }
  function hexNeighbors(q, r) {
    return HEX_DIRS.map((d) => ({ q: q + d.q, r: r + d.r }));
  }
  function axialToPixel(q, r, size, cx, cy) {
    const x = size * (1.5 * q);
    const y = size * (Math.sqrt(3) * (r + q / 2));
    return { x: cx + x, y: cy + y };
  }
  function pixelToAxial(px, py, size, cx, cy) {
    const x = px - cx;
    const y = py - cy;
    const qf = 2 / 3 * x / size;
    const rf = (-1 / 3 * x + Math.sqrt(3) / 3 * y) / size;
    return axialRound(qf, rf);
  }
  function axialRound(qf, rf) {
    const sf = -qf - rf;
    let q = Math.round(qf);
    let r = Math.round(rf);
    const s = Math.round(sf);
    const qDiff = Math.abs(q - qf);
    const rDiff = Math.abs(r - rf);
    const sDiff = Math.abs(s - sf);
    if (qDiff > rDiff && qDiff > sDiff) {
      q = -r - s;
    } else if (rDiff > sDiff) {
      r = -q - s;
    }
    return { q, r };
  }
  function facingIndexToRadians(facing) {
    const d = HEX_DIRS[(facing % 6 + 6) % 6];
    const p = axialToPixel(d.q, d.r, 1, 0, 0);
    return Math.atan2(p.y, p.x);
  }
  function angleDiff(a, b) {
    let d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }
  function isPointInCone(ox, oy, facingRad, halfArcRad, rangePx, tx, ty) {
    const dx = tx - ox;
    const dy = ty - oy;
    const distSq = dx * dx + dy * dy;
    if (distSq > rangePx * rangePx || distSq < 4) return false;
    const ang = Math.atan2(dy, dx);
    return Math.abs(angleDiff(ang, facingRad)) <= halfArcRad;
  }
  function buildHilltopGrid(hexSize, cx, cy) {
    const map = /* @__PURE__ */ new Map();
    const radius = 4;
    const spawnCoords = [
      { q: 4, r: -2, dir: 0 },
      { q: 2, r: 2, dir: 1 },
      { q: -2, r: 4, dir: 2 },
      { q: -4, r: 2, dir: 3 },
      { q: -2, r: -2, dir: 4 },
      { q: 2, r: -4, dir: 5 }
    ];
    const spawnLookup = /* @__PURE__ */ new Map();
    for (const s of spawnCoords) {
      spawnLookup.set(hexKey(s.q, s.r), s.dir);
    }
    for (let q = -radius; q <= radius; q++) {
      const r1 = Math.max(-radius, -q - radius);
      const r2 = Math.min(radius, -q + radius);
      for (let r = r1; r <= r2; r++) {
        const dist = hexDistance({ q: 0, r: 0 }, { q, r });
        let elevation = "low";
        if (dist === 0) {
          elevation = "keep";
        } else if (dist === 1 || dist === 2) {
          elevation = "high";
        } else if (dist === 3) {
          elevation = "mid";
        } else {
          elevation = "low";
        }
        const pos = axialToPixel(q, r, hexSize, cx, cy);
        const key = hexKey(q, r);
        const sDir = spawnLookup.get(key);
        map.set(key, {
          key,
          q,
          r,
          elevation,
          x: pos.x,
          y: pos.y,
          isSpawn: sDir !== void 0,
          spawnDir: sDir
        });
      }
    }
    return map;
  }
  function findHexPath(tiles, blockedKeys, start, goal = { q: 0, r: 0 }) {
    const startKey = hexKey(start.q, start.r);
    const goalKey = hexKey(goal.q, goal.r);
    const openPath = bfs(tiles, blockedKeys, startKey, goalKey, false);
    if (openPath) return openPath;
    const breachPath = bfs(tiles, blockedKeys, startKey, goalKey, true);
    return breachPath ?? [start, goal];
  }
  function bfs(tiles, blockedKeys, startKey, goalKey, allowBlocked) {
    const queue = [startKey];
    const cameFrom = /* @__PURE__ */ new Map();
    cameFrom.set(startKey, null);
    while (queue.length > 0) {
      const curr = queue.shift();
      if (curr === goalKey) {
        const result = [];
        let k = curr;
        while (k) {
          const t = tiles.get(k);
          if (t) result.push({ q: t.q, r: t.r });
          k = cameFrom.get(k) ?? null;
        }
        result.reverse();
        return result;
      }
      const tile = tiles.get(curr);
      if (!tile) continue;
      for (const n of hexNeighbors(tile.q, tile.r)) {
        const nk = hexKey(n.q, n.r);
        if (!tiles.has(nk) || cameFrom.has(nk)) continue;
        if (!allowBlocked && blockedKeys.has(nk) && nk !== goalKey) continue;
        cameFrom.set(nk, curr);
        queue.push(nk);
      }
    }
    return null;
  }
  function hexCorners(cx, cy, size) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const angle = Math.PI / 180 * (60 * i);
      pts.push({
        x: cx + size * Math.cos(angle),
        y: cy + size * Math.sin(angle)
      });
    }
    return pts;
  }

  // src/waves.ts
  var WAGON_CONFIG = {
    crossbow: {
      name: "Crossbow Wagon",
      cost: 40,
      baseHp: 130,
      rangeHexes: 2.65,
      halfArcDeg: 48,
      damage: 18,
      fireInterval: 0.72,
      armorPiercing: false,
      slowDuration: 1.4
    },
    cannon: {
      name: "Hand-Cannon Wagon",
      cost: 65,
      baseHp: 175,
      rangeHexes: 1.85,
      halfArcDeg: 38,
      damage: 46,
      fireInterval: 1.35,
      armorPiercing: true,
      slowDuration: 0.4
    }
  };
  var ENEMY_CONFIG = {
    foot: {
      name: "Foot Soldier",
      hp: 62,
      speed: 44,
      armor: 0,
      damage: 12,
      attackInterval: 1.1,
      reward: 10
    },
    rider: {
      name: "Mounted Rider",
      hp: 58,
      speed: 74,
      armor: 0.1,
      damage: 14,
      attackInterval: 0.95,
      reward: 14
    },
    knight: {
      name: "Armored Knight",
      hp: 155,
      speed: 33,
      armor: 0.5,
      damage: 22,
      attackInterval: 1.25,
      reward: 22
    }
  };
  var WAVES = [
    {
      waveNumber: 1,
      title: "Eastern Probe",
      reward: 55,
      groups: [
        { kind: "foot", count: 5, interval: 1.5, delay: 0.4, spawnIndex: 0 },
        { kind: "foot", count: 3, interval: 1.7, delay: 2.5, spawnIndex: 1 }
      ]
    },
    {
      waveNumber: 2,
      title: "Flanking Riders",
      reward: 65,
      introConcept: "cavalry_gaps",
      groups: [
        { kind: "foot", count: 5, interval: 1.3, delay: 0.3, spawnIndex: 0 },
        { kind: "rider", count: 4, interval: 1.6, delay: 1.8, spawnIndex: 2 },
        { kind: "foot", count: 4, interval: 1.4, delay: 4, spawnIndex: 1 }
      ]
    },
    {
      waveNumber: 3,
      title: "Iron Vanguard",
      reward: 75,
      introConcept: "hand_cannon",
      groups: [
        { kind: "knight", count: 3, interval: 2.3, delay: 0.5, spawnIndex: 0 },
        { kind: "foot", count: 6, interval: 1.2, delay: 1.2, spawnIndex: 1 },
        { kind: "rider", count: 3, interval: 1.6, delay: 4.5, spawnIndex: 5 }
      ]
    },
    {
      waveNumber: 4,
      title: "Three-Way Encirclement",
      reward: 85,
      introConcept: "redeploy",
      groups: [
        { kind: "foot", count: 6, interval: 1.15, delay: 0.3, spawnIndex: 3 },
        { kind: "rider", count: 5, interval: 1.4, delay: 1.5, spawnIndex: 4 },
        { kind: "knight", count: 3, interval: 2.2, delay: 2.8, spawnIndex: 1 }
      ]
    },
    {
      waveNumber: 5,
      title: "Heavy Siege Push",
      reward: 95,
      groups: [
        { kind: "knight", count: 4, interval: 2, delay: 0.4, spawnIndex: 0 },
        { kind: "knight", count: 3, interval: 2.2, delay: 1.6, spawnIndex: 3 },
        { kind: "rider", count: 5, interval: 1.3, delay: 3, spawnIndex: 2 },
        { kind: "foot", count: 7, interval: 1, delay: 4.2, spawnIndex: 5 }
      ]
    },
    {
      waveNumber: 6,
      title: "Grand Hilltop Assault",
      reward: 120,
      groups: [
        { kind: "foot", count: 6, interval: 1, delay: 0.3, spawnIndex: 0 },
        { kind: "knight", count: 4, interval: 2, delay: 0.9, spawnIndex: 1 },
        { kind: "rider", count: 5, interval: 1.2, delay: 2, spawnIndex: 2 },
        { kind: "knight", count: 4, interval: 2, delay: 3.2, spawnIndex: 3 },
        { kind: "rider", count: 4, interval: 1.3, delay: 4.6, spawnIndex: 4 },
        { kind: "foot", count: 6, interval: 1, delay: 5.5, spawnIndex: 5 }
      ]
    }
  ];

  // src/education.ts
  var CONCEPT_CARDS = {
    high_ground: {
      id: "high_ground",
      kicker: "Elevation & Sightlines",
      title: "High-Ground Advantage",
      body: "Wagons parked on the elevated hilltop rings (marked with warm ochre contour lines) shoot 25% farther and deal 20% more damage than wagons in the lowlands. Enemies also climb uphill more slowly!",
      realWorld: "Real-World Engineering: Surveyors, fire lookouts, and cell-phone towers are built on hilltops for the exact same reason\u2014higher elevation increases line-of-sight distance and signal coverage."
    },
    chaining: {
      id: "chaining",
      kicker: "Perimeter Geometry",
      title: "Chained Interlocking Walls",
      body: "When two wagons sit on adjacent hexes, your engineers lock their iron chains together! Chained wagons form a continuous barrier that forces enemies to walk around\u2014and each chain link boosts structural strength by +35%.",
      realWorld: "Real-World Engineering: Linking modular blocks together distributes pushing forces across the whole structure, just like interlocking Lego bricks, seawall tetrapods, or bridge trusses."
    },
    crossfire: {
      id: "crossfire",
      kicker: "Overlapping Angles",
      title: "Interlocking Crossfire Arcs",
      body: "Each wagon covers a wedge-shaped firing arc. Where two or more arcs overlap (glowing gold on the map), enemies are caught in Crossfire and take +30% bonus damage! Aim neighboring wagons so their arcs cross in front of weak spots.",
      realWorld: "Real-World Geometry: Security cameras, lighthouse beams, and stadium floodlights use overlapping angles so there are zero blind spots."
    },
    redeploy: {
      id: "redeploy",
      kicker: "Adaptive Engineering",
      title: "Rapid Redeployment",
      body: "A wagon fort is mobile! Between waves, you can freely rotate or move any wagon to face new enemy directions. Even during battle, you can spend 15 Timber to rapidly shift a wagon and plug a sudden gap.",
      realWorld: "Real-World Systems: Emergency planners use movable flood barriers and modular hospital tents so defenses can be reconfigured quickly when conditions change."
    },
    hand_cannon: {
      id: "hand_cannon",
      kicker: "Force & Penetration",
      title: "Hand-Cannon Armor Piercing",
      body: "Heavy Armored Knights deflect 50% of light crossbow bolts with their steel plate. Place Hand-Cannon Wagons near chokepoints\u2014their short-range black-powder blasts punch straight through armor and knock knights back!",
      realWorld: "Real-World Physics: Concentrated impact force over a short distance transfers much higher momentum than light projectiles, similar to how a heavy sledgehammer drives a stubborn wooden stake."
    },
    cavalry_gaps: {
      id: "cavalry_gaps",
      kicker: "Perimeter Security",
      title: "Mounted Riders & Gap Probing",
      body: "Fast Mounted Riders gallop around your perimeter hunting for unchained gaps. Use chained wagons to funnel them into narrow lanes, and pin them down with slowing Crossbow volleys!",
      realWorld: "Real-World Design: Traffic roundabouts and river levees deliberately guide fast-moving flows along controlled curves rather than letting them cut straight through vulnerable areas."
    },
    breach_counter: {
      id: "breach_counter",
      kicker: "Resilience & Recovery",
      title: "Repair & Keep Counter-Attack",
      body: "If enemies batter a wagon wall, use the Repair Tool (15 Timber) to mend cracked oak planks before a breach opens. When your Keep Counter-Attack meter hits 100%, sound the horn to push enemies back and rally all chained wagons!",
      realWorld: "Real-World Workflow: Good engineers always pair strong initial design with preventive maintenance and a backup contingency plan."
    }
  };
  var CONCEPT_ORDER = [
    "high_ground",
    "chaining",
    "crossfire",
    "cavalry_gaps",
    "redeploy",
    "hand_cannon",
    "breach_counter"
  ];
  var TUTORIAL_STEPS = [
    {
      index: 0,
      title: "Step 1: Claim the High Ground",
      text: "Tap the glowing golden hilltop hex (east of the Keep) to snap your first Crossbow Wagon onto High Ground for +25% range!",
      highlightHexes: ["2,-1"],
      requiredAction: "place_first"
    },
    {
      index: 1,
      title: "Step 2: Chain an Interlocking Wall",
      text: "Now place a second Crossbow Wagon right beside it on the glowing hex. Watch the iron chain lock and the golden Crossfire overlap appear!",
      highlightHexes: ["2,0"],
      requiredAction: "chain_second"
    },
    {
      index: 2,
      title: "Step 3: Aim & Test Your Geometry",
      text: 'Great! Notice the golden hexes where both firing arcs overlap (+30% Crossfire damage). You can place a 3rd wagon or tap "Start Wave 1" now!',
      highlightHexes: ["1,1"],
      requiredAction: "start_wave"
    }
  ];

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/audio.ts
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.65,
        muteStorageKey: "wagenburg_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.mgr.load({
          bgm: "assets/audio/bgm_wagenburg.mp3",
          wagon_place: "assets/audio/wagon_place.wav",
          chain_lock: "assets/audio/chain_lock.wav",
          crossbow_fire: "assets/audio/crossbow_fire.wav",
          cannon_fire: "assets/audio/cannon_fire.wav",
          hit_enemy: "assets/audio/hit_enemy.wav",
          hit_armor: "assets/audio/hit_armor.wav",
          repair_hammer: "assets/audio/repair_hammer.wav",
          horn_charge: "assets/audio/horn_charge.wav",
          ui_click: "assets/audio/ui_click.wav",
          wave_clear: "assets/audio/wave_clear.wav"
        });
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    play(key, opts) {
      this.mgr.unlock();
      this.mgr.playSfx(key, {
        volume: opts?.volume ?? 0.75,
        jitter: opts?.jitter ?? 0.06
      });
    }
    toggleMute() {
      const muted = this.mgr.toggleMute();
      if (!muted && !this.bgmStarted) {
        this.unlockAndStartBgm();
      }
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };
  var gameAudio = new GameAudio();

  // src/scenes/WagenburgScene.ts
  var WagenburgScene = class extends import_phaser.default.Scene {
    ui;
    onScoreSaved;
    // Game state
    screen = "title";
    phase = "build";
    wave = 1;
    keepHp = 100;
    keepMaxHp = 100;
    supply = 120;
    score = 0;
    counterCharge = 0;
    activeTool = "crossbow";
    showArcs = true;
    pausedByModal = false;
    manualPaused = false;
    // Educational state
    tutorialStepIndex = 0;
    tutorialActive = true;
    shownConcepts = /* @__PURE__ */ new Set();
    conceptQueue = [];
    // Stats
    stats = {
      crossfireHits: 0,
      maxChainLinks: 0,
      highGroundShots: 0,
      enemiesDefeated: 0
    };
    // Grid & Layout
    hexSize = 44;
    boardCx = 640;
    boardCy = 360;
    tiles = /* @__PURE__ */ new Map();
    wagons = /* @__PURE__ */ new Map();
    // keyed by hexKey
    enemies = [];
    projectiles = [];
    spawnQueue = [];
    waveElapsed = 0;
    nextId = 1;
    // Interaction
    hoveredHexKey = null;
    selectedHexKey = null;
    redeploySourceKey = null;
    animTime = 0;
    shockwaveRadius = 0;
    shockwaveAlpha = 0;
    // Display objects
    bgImage;
    terrainGfx;
    overlayGfx;
    chainGfx;
    fxGfx;
    keepSprite;
    badgeTexts = [];
    floatingLabels = [];
    smokePuffs = [];
    resizeHandler;
    constructor() {
      super({ key: "WagenburgScene" });
    }
    preload() {
      this.load.image("bg_parchment", "assets/backgrounds/hilltop_parchment.png");
      this.load.image("wagon_crossbow", "assets/sprites/wagon_crossbow.png");
      this.load.image("wagon_cannon", "assets/sprites/wagon_cannon.png");
      this.load.image("keep_tower", "assets/sprites/keep_tower.png");
      this.load.image("enemy_foot", "assets/sprites/enemy_foot.png");
      this.load.image("enemy_rider", "assets/sprites/enemy_rider.png");
      this.load.image("enemy_knight", "assets/sprites/enemy_knight.png");
    }
    create() {
      this.resetRunState(true);
      this.bgImage = this.add.image(0, 0, "bg_parchment").setOrigin(0.5).setDepth(0);
      this.terrainGfx = this.add.graphics().setDepth(2);
      this.overlayGfx = this.add.graphics().setDepth(4);
      this.chainGfx = this.add.graphics().setDepth(6);
      this.fxGfx = this.add.graphics().setDepth(18);
      this.keepSprite = this.add.image(0, 0, "keep_tower").setOrigin(0.5).setDepth(8);
      this.recomputeLayout(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.recomputeLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.input.on("pointermove", (ptr) => {
        if (this.screen !== "playing" || this.pausedByModal) return;
        const axial = pixelToAxial(ptr.worldX, ptr.worldY, this.hexSize, this.boardCx, this.boardCy);
        const k = hexKey(axial.q, axial.r);
        this.hoveredHexKey = this.tiles.has(k) ? k : null;
      });
      this.input.on("pointerdown", (ptr) => {
        if (this.screen !== "playing" || this.pausedByModal) return;
        gameAudio.unlockAndStartBgm();
        const axial = pixelToAxial(ptr.worldX, ptr.worldY, this.hexSize, this.boardCx, this.boardCy);
        const k = hexKey(axial.q, axial.r);
        if (!this.tiles.has(k)) {
          this.selectedHexKey = null;
          this.redeploySourceKey = null;
          this.emitHud();
          return;
        }
        this.handleHexClick(k);
      });
      this.input.keyboard?.on("keydown-R", () => {
        if (this.screen === "playing" && !this.pausedByModal && this.selectedHexKey) {
          this.rotateSelectedWagon(1);
        }
      });
      this.input.keyboard?.on("keydown-Q", () => {
        if (this.screen === "playing" && !this.pausedByModal && this.selectedHexKey) {
          this.rotateSelectedWagon(-1);
        }
      });
      this.buildTitleDiorama();
      this.drawTerrainStatic();
      if (this.ui) {
        this.ui.setSceneReady(true);
      }
    }
    buildTitleDiorama() {
      this.clearEntities();
      const demoCoords = [
        { q: 2, r: -1, kind: "crossbow", facing: 0 },
        { q: 2, r: 0, kind: "cannon", facing: 0 },
        { q: 1, r: 1, kind: "crossbow", facing: 1 },
        { q: -2, r: 1, kind: "crossbow", facing: 3 }
      ];
      for (const d of demoCoords) {
        const k = hexKey(d.q, d.r);
        const tile = this.tiles.get(k);
        if (!tile) continue;
        const cfg = WAGON_CONFIG[d.kind];
        const sprite = this.add.image(tile.x, tile.y, d.kind === "crossbow" ? "wagon_crossbow" : "wagon_cannon").setOrigin(0.5).setDepth(10);
        const wagon = {
          id: `demo_${this.nextId++}`,
          kind: d.kind,
          q: d.q,
          r: d.r,
          hexKey: k,
          facing: d.facing,
          hp: cfg.baseHp,
          maxHp: cfg.baseHp,
          baseMaxHp: cfg.baseHp,
          chainCount: 0,
          cooldown: 0,
          elevation: tile.elevation,
          sprite
        };
        this.wagons.set(k, wagon);
      }
      this.recomputeChains();
      this.syncSpriteTransforms();
    }
    startNewGame() {
      this.resetRunState(false);
      this.clearEntities();
      this.screen = "playing";
      this.phase = "build";
      this.tutorialActive = true;
      this.tutorialStepIndex = 0;
      this.activeTool = "crossbow";
      this.recomputeLayout(this.scale.width, this.scale.height);
      this.emitHud();
      this.ui.showTutorial(TUTORIAL_STEPS[0], TUTORIAL_STEPS.length);
    }
    resetRunState(isTitle) {
      this.screen = isTitle ? "title" : "playing";
      this.phase = "build";
      this.wave = 1;
      this.keepHp = 100;
      this.keepMaxHp = 100;
      this.supply = 120;
      this.score = 0;
      this.counterCharge = 0;
      this.activeTool = "crossbow";
      this.showArcs = true;
      this.pausedByModal = false;
      this.manualPaused = false;
      this.selectedHexKey = null;
      this.redeploySourceKey = null;
      this.hoveredHexKey = null;
      this.spawnQueue = [];
      this.waveElapsed = 0;
      this.shockwaveRadius = 0;
      this.shockwaveAlpha = 0;
      this.shownConcepts.clear();
      this.conceptQueue = [];
      this.stats = {
        crossfireHits: 0,
        maxChainLinks: 0,
        highGroundShots: 0,
        enemiesDefeated: 0
      };
    }
    clearEntities() {
      for (const w of this.wagons.values()) {
        w.sprite?.destroy();
      }
      this.wagons.clear();
      for (const e of this.enemies) {
        e.sprite?.destroy();
      }
      this.enemies = [];
      this.projectiles = [];
      for (const b of this.badgeTexts) b.destroy();
      this.badgeTexts = [];
      for (const fl of this.floatingLabels) fl.text.destroy();
      this.floatingLabels = [];
      this.smokePuffs = [];
    }
    recomputeLayout(w, h) {
      const isPortrait = h > w;
      const safeTop = this.screen === "playing" ? isPortrait ? 148 : 124 : 24;
      const safeBottom = this.screen === "playing" ? isPortrait ? 132 : 84 : 24;
      const availW = Math.max(240, w - 20);
      const availH = Math.max(220, h - safeTop - safeBottom);
      const sizeByW = availW / 14.2;
      const sizeByH = availH / 15.8;
      this.hexSize = Math.max(18, Math.min(52, Math.min(sizeByW, sizeByH)));
      this.boardCx = w * 0.5;
      this.boardCy = safeTop + availH * 0.5;
      if (this.bgImage) {
        this.bgImage.setPosition(w * 0.5, h * 0.5);
        const scaleX = w / this.bgImage.width;
        const scaleY = h / this.bgImage.height;
        this.bgImage.setScale(Math.max(scaleX, scaleY));
      }
      const newTiles = buildHilltopGrid(this.hexSize, this.boardCx, this.boardCy);
      this.tiles = newTiles;
      this.syncSpriteTransforms();
      this.drawTerrainStatic();
    }
    syncSpriteTransforms() {
      if (this.keepSprite) {
        this.keepSprite.setPosition(this.boardCx, this.boardCy);
        this.keepSprite.setScale(this.hexSize * 1.72 / 256);
      }
      for (const w of this.wagons.values()) {
        const tile = this.tiles.get(w.hexKey);
        if (tile && w.sprite) {
          w.sprite.setPosition(tile.x, tile.y);
          w.sprite.setRotation(facingIndexToRadians(w.facing));
          w.sprite.setScale(this.hexSize * 1.48 / 256);
        }
      }
      for (const e of this.enemies) {
        if (e.sprite) {
          const s = e.kind === "rider" ? this.hexSize * 1.25 / 256 : e.kind === "knight" ? this.hexSize * 1.05 / 256 : this.hexSize * 0.92 / 256;
          e.sprite.setScale(s);
        }
      }
    }
    drawTerrainStatic() {
      const g = this.terrainGfx;
      g.clear();
      const ringColors = {
        low: 14469277,
        mid: 15127204,
        high: 15850665,
        keep: 15255419
      };
      for (const tile of this.tiles.values()) {
        const pts = hexCorners(tile.x, tile.y, this.hexSize - 1.2);
        const fill = ringColors[tile.elevation];
        const alpha = tile.elevation === "low" ? 0.36 : tile.elevation === "mid" ? 0.56 : 0.78;
        g.fillStyle(fill, alpha);
        g.beginPath();
        g.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < 6; i++) g.lineTo(pts[i].x, pts[i].y);
        g.closePath();
        g.fillPath();
        const strokeAlpha = tile.elevation === "high" ? 0.65 : tile.elevation === "mid" ? 0.42 : 0.25;
        const lineW = tile.elevation === "high" ? 1.8 : 1.1;
        g.lineStyle(lineW, 2825746, strokeAlpha);
        g.strokePath();
        if (tile.elevation === "high" || tile.elevation === "mid") {
          const innerPts = hexCorners(tile.x, tile.y, this.hexSize * 0.84);
          g.lineStyle(1, 7031334, tile.elevation === "high" ? 0.32 : 0.18);
          g.beginPath();
          g.moveTo(innerPts[0].x, innerPts[0].y);
          for (let i = 1; i < 6; i++) g.lineTo(innerPts[i].x, innerPts[i].y);
          g.closePath();
          g.strokePath();
        }
      }
      const contourRadii = [
        { r: this.hexSize * 4.35, color: 6045732, alpha: 0.48, w: 2.2 },
        // High-ground hilltop rim
        { r: this.hexSize * 6.05, color: 7229746, alpha: 0.32, w: 1.5 }
        // Mid-slope contour
      ];
      for (const c of contourRadii) {
        g.lineStyle(c.w, c.color, c.alpha);
        g.strokeCircle(this.boardCx, this.boardCy, c.r);
        const ticks = 36;
        for (let i = 0; i < ticks; i++) {
          const a = i / ticks * Math.PI * 2;
          const x1 = this.boardCx + Math.cos(a) * c.r;
          const y1 = this.boardCy + Math.sin(a) * c.r;
          const x2 = this.boardCx + Math.cos(a) * (c.r + 7);
          const y2 = this.boardCy + Math.sin(a) * (c.r + 7);
          g.lineStyle(1.1, c.color, c.alpha * 0.8);
          g.lineBetween(x1, y1, x2, y2);
        }
      }
    }
    handleHexClick(key) {
      const tile = this.tiles.get(key);
      if (!tile) return;
      if (this.activeTool === "redeploy" && this.redeploySourceKey) {
        if (key === this.redeploySourceKey) {
          this.activeTool = "select";
          this.redeploySourceKey = null;
          this.emitHud();
          return;
        }
        if (tile.elevation === "keep" || tile.isSpawn || this.wagons.has(key)) {
          this.ui.showToast("Choose an empty hilltop or slope hex to move the wagon.");
          return;
        }
        this.executeRedeploy(this.redeploySourceKey, key);
        return;
      }
      if (this.activeTool === "repair") {
        if (this.wagons.has(key)) {
          this.selectedHexKey = key;
          this.repairSelectedWagon();
        } else {
          this.ui.showToast("Tap a damaged wagon to repair it (15 Timber).");
        }
        return;
      }
      if (this.wagons.has(key)) {
        this.selectedHexKey = key;
        gameAudio.play("ui_click");
        this.emitHud();
        return;
      }
      if (this.activeTool === "crossbow" || this.activeTool === "cannon") {
        if (tile.elevation === "keep") {
          this.ui.showToast("The Inner Keep occupies the center hex.");
          return;
        }
        if (tile.isSpawn) {
          this.ui.showToast("Cannot place wagons on outer enemy approach hexes.");
          return;
        }
        this.placeWagon(key, this.activeTool);
        return;
      }
      this.selectedHexKey = null;
      this.emitHud();
    }
    autoFacingForHex(q, r) {
      const pos = axialToPixel(q, r, 1, 0, 0);
      const outAngle = Math.atan2(pos.y, pos.x);
      let bestDir = 0;
      let bestDiff = Infinity;
      for (let d = 0; d < 6; d++) {
        const rad = facingIndexToRadians(d);
        const diff = Math.abs(Math.atan2(Math.sin(outAngle - rad), Math.cos(outAngle - rad)));
        if (diff < bestDiff) {
          bestDiff = diff;
          bestDir = d;
        }
      }
      return bestDir;
    }
    placeWagon(key, kind) {
      const cfg = WAGON_CONFIG[kind];
      if (kind === "cannon" && this.wave < 3) {
        this.ui.showToast("Hand-Cannon Wagons unlock on Wave 3!");
        return;
      }
      if (this.supply < cfg.cost) {
        this.ui.showToast(`Need ${cfg.cost} Timber Supply to build a ${cfg.name}.`);
        return;
      }
      const tile = this.tiles.get(key);
      if (!tile) return;
      this.supply -= cfg.cost;
      const facing = this.autoFacingForHex(tile.q, tile.r);
      const sprite = this.add.image(tile.x, tile.y, kind === "crossbow" ? "wagon_crossbow" : "wagon_cannon").setOrigin(0.5).setDepth(10);
      const wagon = {
        id: `w_${this.nextId++}`,
        kind,
        q: tile.q,
        r: tile.r,
        hexKey: key,
        facing,
        hp: cfg.baseHp,
        maxHp: cfg.baseHp,
        baseMaxHp: cfg.baseHp,
        chainCount: 0,
        cooldown: 0,
        elevation: tile.elevation,
        sprite
      };
      this.wagons.set(key, wagon);
      this.selectedHexKey = key;
      const newlyChained = this.recomputeChains();
      this.syncSpriteTransforms();
      this.repathAllEnemies();
      gameAudio.play("wagon_place");
      if (newlyChained) {
        gameAudio.play("chain_lock");
        this.spawnFloatingText(tile.x, tile.y - 24, "Chained! +35% HP", "#2e5d34");
      }
      if (tile.elevation === "high") {
        this.spawnFloatingText(tile.x, tile.y - 8, "High Ground! +25% Range", "#b97d16");
        this.triggerConcept("high_ground");
      }
      if (newlyChained) {
        this.triggerConcept("chaining");
      }
      if (this.countCrossfireHexes() > 0) {
        this.triggerConcept("crossfire");
      }
      this.advanceTutorialOnAction("place");
      this.emitHud();
    }
    recomputeChains() {
      let anyChained = false;
      let totalLinks = 0;
      for (const w of this.wagons.values()) {
        let links = 0;
        for (const n of hexNeighbors(w.q, w.r)) {
          if (this.wagons.has(hexKey(n.q, n.r))) links++;
        }
        const prevLinks = w.chainCount;
        w.chainCount = links;
        totalLinks += links;
        if (links > prevLinks) anyChained = true;
        const bonusMult = 1 + Math.min(2, links) * 0.35;
        const newMax = Math.round(w.baseMaxHp * bonusMult);
        const hpRatio = w.maxHp > 0 ? w.hp / w.maxHp : 1;
        w.maxHp = newMax;
        w.hp = Math.min(newMax, Math.max(1, Math.round(newMax * hpRatio)));
      }
      const uniqueLinks = Math.floor(totalLinks / 2);
      if (uniqueLinks > this.stats.maxChainLinks) {
        this.stats.maxChainLinks = uniqueLinks;
      }
      return anyChained;
    }
    rotateSelectedWagon(delta) {
      if (!this.selectedHexKey) return;
      const w = this.wagons.get(this.selectedHexKey);
      if (!w) return;
      w.facing = ((w.facing + delta) % 6 + 6) % 6;
      this.syncSpriteTransforms();
      if (this.countCrossfireHexes() > 0) {
        this.triggerConcept("crossfire");
      }
      this.emitHud();
    }
    beginRedeploySelected() {
      if (!this.selectedHexKey) return;
      if (this.phase === "combat" && this.supply < 15) {
        this.ui.showToast("Need 15 Timber for rapid combat redeployment!");
        return;
      }
      this.redeploySourceKey = this.selectedHexKey;
      this.activeTool = "redeploy";
      this.ui.showToast("Tap any empty hex to relocate this wagon.");
      this.emitHud();
    }
    executeRedeploy(fromKey, toKey) {
      const w = this.wagons.get(fromKey);
      const destTile = this.tiles.get(toKey);
      if (!w || !destTile) return;
      if (this.phase === "combat") {
        if (this.supply < 15) return;
        this.supply -= 15;
      }
      this.wagons.delete(fromKey);
      w.q = destTile.q;
      w.r = destTile.r;
      w.hexKey = toKey;
      w.elevation = destTile.elevation;
      w.facing = this.autoFacingForHex(destTile.q, destTile.r);
      this.wagons.set(toKey, w);
      this.selectedHexKey = toKey;
      this.redeploySourceKey = null;
      this.activeTool = "select";
      const chained = this.recomputeChains();
      this.syncSpriteTransforms();
      this.repathAllEnemies();
      gameAudio.play("wagon_place");
      if (chained) gameAudio.play("chain_lock");
      this.spawnFloatingText(destTile.x, destTile.y - 18, "Redeployed!", "#472b14");
      this.emitHud();
    }
    repairSelectedWagon() {
      if (!this.selectedHexKey) return;
      const w = this.wagons.get(this.selectedHexKey);
      if (!w) return;
      if (w.hp >= w.maxHp - 1) {
        this.ui.showToast("This wagon is already at full structural integrity.");
        return;
      }
      if (this.supply < 15) {
        this.ui.showToast("Need 15 Timber Supply to repair.");
        return;
      }
      this.supply -= 15;
      w.hp = w.maxHp;
      gameAudio.play("repair_hammer");
      const tile = this.tiles.get(w.hexKey);
      if (tile) {
        this.spawnFloatingText(tile.x, tile.y - 20, "Repaired!", "#2e5d34");
        this.spawnSmoke(tile.x, tile.y, 14198856, 8);
      }
      this.emitHud();
    }
    salvageSelectedWagon() {
      if (!this.selectedHexKey) return;
      const w = this.wagons.get(this.selectedHexKey);
      if (!w) return;
      const refund = Math.round(WAGON_CONFIG[w.kind].cost * 0.65);
      this.supply += refund;
      w.sprite?.destroy();
      this.wagons.delete(this.selectedHexKey);
      this.selectedHexKey = null;
      this.redeploySourceKey = null;
      this.recomputeChains();
      this.repathAllEnemies();
      this.ui.showToast(`Salvaged wagon for +${refund} Timber.`);
      this.emitHud();
    }
    setTool(tool) {
      this.activeTool = tool;
      if (tool !== "redeploy") this.redeploySourceKey = null;
      this.emitHud();
    }
    toggleArcs() {
      this.showArcs = !this.showArcs;
      this.emitHud();
    }
    skipTutorial() {
      this.tutorialActive = false;
      this.ui.showTutorial(null, TUTORIAL_STEPS.length);
    }
    advanceTutorialOnAction(action) {
      if (!this.tutorialActive) return;
      const step = TUTORIAL_STEPS[this.tutorialStepIndex];
      if (!step) return;
      if (step.requiredAction === "place_first" && action === "place" && this.wagons.size >= 1) {
        this.tutorialStepIndex = 1;
        this.ui.showTutorial(TUTORIAL_STEPS[1], TUTORIAL_STEPS.length);
      } else if (step.requiredAction === "chain_second" && action === "place" && this.wagons.size >= 2) {
        this.tutorialStepIndex = 2;
        this.ui.showTutorial(TUTORIAL_STEPS[2], TUTORIAL_STEPS.length);
      } else if (step.requiredAction === "start_wave" && action === "start_wave") {
        this.tutorialActive = false;
        this.ui.showTutorial(null, TUTORIAL_STEPS.length);
      }
    }
    triggerConcept(id) {
      if (this.shownConcepts.has(id) || this.screen !== "playing") return;
      this.shownConcepts.add(id);
      if (this.pausedByModal) {
        this.conceptQueue.push(id);
      } else {
        this.ui.showConcept(id);
      }
    }
    setModalOpen(open) {
      this.pausedByModal = open;
      if (!open && this.conceptQueue.length > 0 && this.screen === "playing") {
        const next = this.conceptQueue.shift();
        this.ui.showConcept(next);
      }
    }
    startWave() {
      if (this.screen !== "playing" || this.phase !== "build") return;
      const def = WAVES[this.wave - 1];
      if (!def) return;
      this.phase = "combat";
      this.waveElapsed = 0;
      this.spawnQueue = [];
      for (const grp of def.groups) {
        for (let i = 0; i < grp.count; i++) {
          this.spawnQueue.push({
            time: grp.delay + i * grp.interval,
            kind: grp.kind,
            spawnIndex: grp.spawnIndex
          });
        }
      }
      this.spawnQueue.sort((a, b) => a.time - b.time);
      gameAudio.play("horn_charge", { volume: 0.5 });
      this.ui.showToast(`Wave ${def.waveNumber}: ${def.title}`);
      this.advanceTutorialOnAction("start_wave");
      this.emitHud();
    }
    triggerCounterAttack() {
      if (this.phase !== "combat" || this.counterCharge < 100) return;
      this.counterCharge = 0;
      this.shockwaveRadius = this.hexSize * 0.6;
      this.shockwaveAlpha = 1;
      gameAudio.play("horn_charge", { volume: 0.85 });
      this.spawnFloatingText(this.boardCx, this.boardCy - 34, "COUNTER-ATTACK!", "#9e2a24");
      for (const e of this.enemies) {
        const dx = e.x - this.boardCx;
        const dy = e.y - this.boardCy;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const push = this.hexSize * 1.4;
        e.x += dx / dist * push;
        e.y += dy / dist * push;
        e.hp -= 42;
        e.slowTimer = Math.max(e.slowTimer, 2);
        this.spawnSmoke(e.x, e.y, 15316036, 5);
      }
      for (const w of this.wagons.values()) {
        if (w.chainCount > 0) {
          w.hp = Math.min(w.maxHp, w.hp + Math.round(w.maxHp * 0.25));
        }
      }
      this.repathAllEnemies();
      this.emitHud();
    }
    getWagonRangePx(w) {
      const base = WAGON_CONFIG[w.kind].rangeHexes * this.hexSize * 1.75;
      return w.elevation === "high" ? base * 1.25 : w.elevation === "mid" ? base * 1.08 : base;
    }
    getWagonDamage(w) {
      const base = WAGON_CONFIG[w.kind].damage;
      return w.elevation === "high" ? Math.round(base * 1.2) : base;
    }
    countCrossfireHexes() {
      let count = 0;
      for (const tile of this.tiles.values()) {
        if (this.getCoverageCountAt(tile.x, tile.y) >= 2) count++;
      }
      return count;
    }
    getCoverageCountAt(x, y) {
      let cov = 0;
      for (const w of this.wagons.values()) {
        const wt = this.tiles.get(w.hexKey);
        if (!wt) continue;
        const halfArc = import_phaser.default.Math.DegToRad(WAGON_CONFIG[w.kind].halfArcDeg);
        if (isPointInCone(wt.x, wt.y, facingIndexToRadians(w.facing), halfArc, this.getWagonRangePx(w), x, y)) {
          cov++;
        }
      }
      return cov;
    }
    spawnEnemy(kind, spawnIndex) {
      const spawnTile = Array.from(this.tiles.values()).find((t) => t.spawnDir === spawnIndex);
      if (!spawnTile) return;
      const cfg = ENEMY_CONFIG[kind];
      const tex = kind === "foot" ? "enemy_foot" : kind === "rider" ? "enemy_rider" : "enemy_knight";
      const sprite = this.add.image(spawnTile.x, spawnTile.y, tex).setOrigin(0.5).setDepth(12);
      const blocked = new Set(this.wagons.keys());
      const path = findHexPath(this.tiles, blocked, { q: spawnTile.q, r: spawnTile.r }, { q: 0, r: 0 });
      const enemy = {
        id: `e_${this.nextId++}`,
        kind,
        x: spawnTile.x,
        y: spawnTile.y,
        q: spawnTile.q,
        r: spawnTile.r,
        hp: cfg.hp,
        maxHp: cfg.hp,
        speed: cfg.speed,
        armor: cfg.armor,
        damage: cfg.damage,
        attackCooldown: 0,
        slowTimer: 0,
        reward: cfg.reward,
        path,
        pathIndex: 1,
        angle: Math.atan2(this.boardCy - spawnTile.y, this.boardCx - spawnTile.x),
        sprite
      };
      this.enemies.push(enemy);
      this.syncSpriteTransforms();
    }
    repathAllEnemies() {
      const blocked = new Set(this.wagons.keys());
      for (const e of this.enemies) {
        const cur = pixelToAxial(e.x, e.y, this.hexSize, this.boardCx, this.boardCy);
        const ck = hexKey(cur.q, cur.r);
        const start = this.tiles.has(ck) ? cur : { q: e.q, r: e.r };
        e.path = findHexPath(this.tiles, blocked, start, { q: 0, r: 0 });
        e.pathIndex = Math.min(1, e.path.length - 1);
      }
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.animTime += dt;
      if (this.shockwaveAlpha > 0) {
        this.shockwaveRadius += this.hexSize * 9 * dt;
        this.shockwaveAlpha = Math.max(0, this.shockwaveAlpha - dt * 1.4);
      }
      this.updateParticlesAndLabels(dt);
      if (this.screen === "playing" && !this.pausedByModal && !this.manualPaused && this.phase === "combat") {
        this.stepCombat(dt);
      }
      this.renderDynamicOverlays();
    }
    stepCombat(dt) {
      this.waveElapsed += dt;
      while (this.spawnQueue.length > 0 && this.spawnQueue[0].time <= this.waveElapsed) {
        const s = this.spawnQueue.shift();
        this.spawnEnemy(s.kind, s.spawnIndex);
      }
      for (const w of this.wagons.values()) {
        w.cooldown = Math.max(0, w.cooldown - dt);
        if (w.cooldown > 0) continue;
        const wt = this.tiles.get(w.hexKey);
        if (!wt) continue;
        const cfg = WAGON_CONFIG[w.kind];
        const rangePx = this.getWagonRangePx(w);
        const halfArc = import_phaser.default.Math.DegToRad(cfg.halfArcDeg);
        const facingRad = facingIndexToRadians(w.facing);
        let bestTarget = null;
        let bestKeepDist = Infinity;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (!isPointInCone(wt.x, wt.y, facingRad, halfArc, rangePx, e.x, e.y)) continue;
          const kd = Math.hypot(e.x - this.boardCx, e.y - this.boardCy);
          if (kd < bestKeepDist) {
            bestKeepDist = kd;
            bestTarget = e;
          }
        }
        if (bestTarget) {
          w.cooldown = cfg.fireInterval;
          const cov = this.getCoverageCountAt(bestTarget.x, bestTarget.y);
          const isCrossfire = cov >= 2;
          const baseDmg = this.getWagonDamage(w);
          const finalDmg = isCrossfire ? Math.round(baseDmg * 1.3) : baseDmg;
          if (w.elevation === "high") this.stats.highGroundShots++;
          const ang = Math.atan2(bestTarget.y - wt.y, bestTarget.x - wt.x);
          const speed = w.kind === "cannon" ? 420 : 520;
          this.projectiles.push({
            id: `p_${this.nextId++}`,
            kind: w.kind,
            x: wt.x + Math.cos(ang) * (this.hexSize * 0.45),
            y: wt.y + Math.sin(ang) * (this.hexSize * 0.45),
            vx: Math.cos(ang) * speed,
            vy: Math.sin(ang) * speed,
            targetId: bestTarget.id,
            damage: finalDmg,
            armorPiercing: cfg.armorPiercing,
            isCrossfire,
            life: 1.2
          });
          if (w.kind === "cannon") {
            gameAudio.play("cannon_fire", { volume: 0.72 });
            this.spawnSmoke(
              wt.x + Math.cos(ang) * (this.hexSize * 0.6),
              wt.y + Math.sin(ang) * (this.hexSize * 0.6),
              4867648,
              6
            );
          } else {
            gameAudio.play("crossbow_fire", { volume: 0.48 });
          }
        }
      }
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        let hit = false;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          const dist = Math.hypot(e.x - p.x, e.y - p.y);
          if (dist <= this.hexSize * 0.42) {
            hit = true;
            const armorMult = p.armorPiercing ? 1 : 1 - e.armor;
            const dmg = Math.max(4, Math.round(p.damage * armorMult));
            e.hp -= dmg;
            if (p.kind === "crossbow") {
              e.slowTimer = Math.max(e.slowTimer, WAGON_CONFIG.crossbow.slowDuration);
            } else {
              const len = Math.max(1, Math.hypot(p.vx, p.vy));
              e.x += p.vx / len * 10;
              e.y += p.vy / len * 10;
              this.spawnSmoke(e.x, e.y, 14183208, 5);
            }
            if (p.isCrossfire) {
              this.stats.crossfireHits++;
              this.score += 12;
              this.spawnFloatingText(e.x, e.y - 16, `Crossfire -${dmg}!`, "#c78b20");
            } else if (!p.armorPiercing && e.armor >= 0.4) {
              gameAudio.play("hit_armor", { volume: 0.5 });
              this.spawnFloatingText(e.x, e.y - 14, `Armored -${dmg}`, "#50565c");
            } else if (p.armorPiercing && e.armor >= 0.4) {
              this.spawnFloatingText(e.x, e.y - 16, `Pierced -${dmg}!`, "#9e2a24");
            } else {
              gameAudio.play("hit_enemy", { volume: 0.45 });
            }
            if (e.sprite) {
              e.sprite.setTint(16768477).setTintMode(import_phaser.default.TintModes.FILL);
              this.time.delayedCall(75, () => {
                if (e.sprite && e.sprite.active) {
                  e.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
                }
              });
            }
            break;
          }
        }
        if (hit || p.life <= 0) {
          this.projectiles.splice(i, 1);
        }
      }
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        if (e.hp <= 0) {
          this.supply += e.reward;
          this.score += e.reward * 3;
          this.counterCharge = Math.min(100, this.counterCharge + 8);
          this.stats.enemiesDefeated++;
          this.spawnSmoke(e.x, e.y, 8139048, 5);
          e.sprite?.destroy();
          this.enemies.splice(i, 1);
          continue;
        }
        e.slowTimer = Math.max(0, e.slowTimer - dt);
        e.attackCooldown = Math.max(0, e.attackCooldown - dt);
        const curAxial = pixelToAxial(e.x, e.y, this.hexSize, this.boardCx, this.boardCy);
        const curTile = this.tiles.get(hexKey(curAxial.q, curAxial.r));
        const uphillMult = curTile?.elevation === "high" ? 0.82 : curTile?.elevation === "mid" ? 0.92 : 1;
        const slowMult = e.slowTimer > 0 ? 0.62 : 1;
        const nextCoord = e.path[e.pathIndex] ?? { q: 0, r: 0 };
        const nextKey = hexKey(nextCoord.q, nextCoord.r);
        const nextTile = this.tiles.get(nextKey);
        if (nextTile) {
          const dx = nextTile.x - e.x;
          const dy = nextTile.y - e.y;
          const dist = Math.hypot(dx, dy);
          e.angle = Math.atan2(dy, dx);
          const blockingWagon = this.wagons.get(nextKey);
          if (blockingWagon && dist < this.hexSize * 1.15) {
            if (e.attackCooldown <= 0) {
              e.attackCooldown = ENEMY_CONFIG[e.kind].attackInterval;
              blockingWagon.hp -= e.damage;
              this.counterCharge = Math.min(100, this.counterCharge + 7);
              gameAudio.play("hit_enemy", { volume: 0.45 });
              this.spawnSmoke(nextTile.x, nextTile.y, 9134648, 3);
              this.triggerConcept("breach_counter");
              if (blockingWagon.hp <= 0) {
                this.spawnFloatingText(nextTile.x, nextTile.y - 18, "WALL BREACHED!", "#9e2a24");
                this.spawnSmoke(nextTile.x, nextTile.y, 6044702, 12);
                blockingWagon.sprite?.destroy();
                this.wagons.delete(nextKey);
                if (this.selectedHexKey === nextKey) this.selectedHexKey = null;
                this.recomputeChains();
                this.repathAllEnemies();
                this.triggerConcept("breach_counter");
              }
            }
          } else if (nextTile.elevation === "keep" && dist < this.hexSize * 0.95) {
            if (e.attackCooldown <= 0) {
              e.attackCooldown = ENEMY_CONFIG[e.kind].attackInterval;
              this.keepHp = Math.max(0, this.keepHp - Math.round(e.damage * 0.6));
              this.counterCharge = Math.min(100, this.counterCharge + 14);
              gameAudio.play("hit_enemy", { volume: 0.65 });
              this.spawnFloatingText(this.boardCx, this.boardCy - 20, `Keep -${Math.round(e.damage * 0.6)}`, "#9e2a24");
              this.triggerConcept("breach_counter");
              if (this.keepHp <= 0) {
                this.endRun(false);
                return;
              }
            }
          } else {
            const moveSpeed = e.speed * (this.hexSize / 42) * uphillMult * slowMult;
            const step = moveSpeed * dt;
            if (dist <= step + 2) {
              e.x = nextTile.x;
              e.y = nextTile.y;
              e.q = nextTile.q;
              e.r = nextTile.r;
              if (e.pathIndex < e.path.length - 1) e.pathIndex++;
            } else {
              e.x += dx / dist * step;
              e.y += dy / dist * step;
            }
          }
        }
        if (e.sprite) {
          e.sprite.setPosition(e.x, e.y);
          e.sprite.setRotation(e.angle);
        }
      }
      if (this.spawnQueue.length === 0 && this.enemies.length === 0) {
        const def = WAVES[this.wave - 1];
        this.supply += def.reward;
        this.score += def.reward * 2 + this.stats.maxChainLinks * 25;
        gameAudio.play("wave_clear");
        if (this.wave >= WAVES.length) {
          this.endRun(true);
        } else {
          this.wave++;
          this.phase = "build";
          const nextDef = WAVES[this.wave - 1];
          this.ui.showToast(`Wave Cleared! +${def.reward} Timber. Prepare for Wave ${this.wave}: ${nextDef.title}`);
          if (nextDef.introConcept) {
            this.triggerConcept(nextDef.introConcept);
          }
          this.onScoreSaved?.(this.score, this.wave);
        }
      }
      this.emitHud();
    }
    endRun(victory) {
      this.phase = victory ? "victory" : "defeat";
      this.screen = "gameover";
      this.onScoreSaved?.(this.score, this.wave);
      this.emitHud();
      this.ui.showResult(victory, this.buildHudSnapshot());
    }
    renderDynamicOverlays() {
      const ov = this.overlayGfx;
      const ch = this.chainGfx;
      const fx = this.fxGfx;
      ov.clear();
      ch.clear();
      fx.clear();
      for (const b of this.badgeTexts) b.destroy();
      this.badgeTexts = [];
      const activeWave = WAVES[Math.min(this.wave - 1, WAVES.length - 1)];
      const activeSpawnDirs = new Set(activeWave.groups.map((g) => g.spawnIndex));
      for (const tile of this.tiles.values()) {
        if (!tile.isSpawn || tile.spawnDir === void 0) continue;
        const isIncoming = activeSpawnDirs.has(tile.spawnDir);
        const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4.5);
        const ang = Math.atan2(this.boardCy - tile.y, this.boardCx - tile.x);
        const col = isIncoming ? 10365476 : 7230522;
        const alpha = isIncoming ? 0.55 + pulse * 0.35 : 0.28;
        ov.fillStyle(col, alpha);
        const tipX = tile.x + Math.cos(ang) * (this.hexSize * 0.55);
        const tipY = tile.y + Math.sin(ang) * (this.hexSize * 0.55);
        const leftX = tile.x + Math.cos(ang + 2.4) * (this.hexSize * 0.42);
        const leftY = tile.y + Math.sin(ang + 2.4) * (this.hexSize * 0.42);
        const rightX = tile.x + Math.cos(ang - 2.4) * (this.hexSize * 0.42);
        const rightY = tile.y + Math.sin(ang - 2.4) * (this.hexSize * 0.42);
        ov.fillTriangle(tipX, tipY, leftX, leftY, rightX, rightY);
      }
      const drawAllArcs = this.showArcs || this.screen === "title";
      for (const w of this.wagons.values()) {
        const wt = this.tiles.get(w.hexKey);
        if (!wt) continue;
        const isSel = w.hexKey === this.selectedHexKey;
        if (!drawAllArcs && !isSel) continue;
        const rangePx = this.getWagonRangePx(w);
        const halfArc = import_phaser.default.Math.DegToRad(WAGON_CONFIG[w.kind].halfArcDeg);
        const facingRad = facingIndexToRadians(w.facing);
        const arcColor = w.kind === "cannon" ? 12149277 : 3042102;
        const fillAlpha = isSel ? 0.24 : 0.13;
        ov.fillStyle(arcColor, fillAlpha);
        ov.slice(wt.x, wt.y, rangePx, facingRad - halfArc, facingRad + halfArc, false);
        ov.fillPath();
        ov.lineStyle(isSel ? 2.2 : 1.2, arcColor, isSel ? 0.72 : 0.38);
        ov.slice(wt.x, wt.y, rangePx, facingRad - halfArc, facingRad + halfArc, false);
        ov.strokePath();
      }
      if (drawAllArcs && this.wagons.size >= 2) {
        for (const tile of this.tiles.values()) {
          if (tile.elevation === "keep") continue;
          const cov = this.getCoverageCountAt(tile.x, tile.y);
          if (cov >= 2) {
            const pts = hexCorners(tile.x, tile.y, this.hexSize * 0.88);
            ov.fillStyle(15316036, cov >= 3 ? 0.34 : 0.22);
            ov.beginPath();
            ov.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < 6; i++) ov.lineTo(pts[i].x, pts[i].y);
            ov.closePath();
            ov.fillPath();
            ov.lineStyle(1.4, 13077280, 0.55);
            ov.strokePath();
          }
        }
      }
      if (this.screen === "playing" && this.tutorialActive) {
        const step = TUTORIAL_STEPS[this.tutorialStepIndex];
        if (step?.highlightHexes) {
          const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 6);
          for (const hk of step.highlightHexes) {
            if (this.wagons.has(hk)) continue;
            const tile = this.tiles.get(hk);
            if (!tile) continue;
            const pts = hexCorners(tile.x, tile.y, this.hexSize * (0.9 + pulse * 0.08));
            ov.lineStyle(3.2, 13077280, 0.75 + pulse * 0.25);
            ov.fillStyle(15316036, 0.22 + pulse * 0.16);
            ov.beginPath();
            ov.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < 6; i++) ov.lineTo(pts[i].x, pts[i].y);
            ov.closePath();
            ov.fillPath();
            ov.strokePath();
          }
        }
      }
      if (this.screen === "playing" && this.hoveredHexKey && !this.wagons.has(this.hoveredHexKey) && (this.activeTool === "crossbow" || this.activeTool === "cannon" || this.activeTool === "redeploy")) {
        const tile = this.tiles.get(this.hoveredHexKey);
        if (tile && tile.elevation !== "keep" && !tile.isSpawn) {
          const kind = this.activeTool === "redeploy" && this.redeploySourceKey ? this.wagons.get(this.redeploySourceKey)?.kind ?? "crossbow" : this.activeTool === "cannon" ? "cannon" : "crossbow";
          const pts = hexCorners(tile.x, tile.y, this.hexSize * 0.94);
          ov.lineStyle(2.5, 3038516, 0.85);
          ov.fillStyle(3038516, 0.16);
          ov.beginPath();
          ov.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < 6; i++) ov.lineTo(pts[i].x, pts[i].y);
          ov.closePath();
          ov.fillPath();
          ov.strokePath();
          const facingRad = facingIndexToRadians(this.autoFacingForHex(tile.q, tile.r));
          const halfArc = import_phaser.default.Math.DegToRad(WAGON_CONFIG[kind].halfArcDeg);
          const baseRange = WAGON_CONFIG[kind].rangeHexes * this.hexSize * 1.75;
          const rangePx = tile.elevation === "high" ? baseRange * 1.25 : baseRange;
          ov.lineStyle(1.8, 3038516, 0.65);
          ov.slice(tile.x, tile.y, rangePx, facingRad - halfArc, facingRad + halfArc, false);
          ov.strokePath();
          for (const n of hexNeighbors(tile.q, tile.r)) {
            const nk = hexKey(n.q, n.r);
            if (nk === this.redeploySourceKey) continue;
            const nw = this.wagons.get(nk);
            const nt = this.tiles.get(nk);
            if (nw && nt) {
              ch.lineStyle(3.5, 13077280, 0.85);
              ch.lineBetween(tile.x, tile.y, nt.x, nt.y);
            }
          }
        }
      }
      const drawnPairs = /* @__PURE__ */ new Set();
      for (const w of this.wagons.values()) {
        const wt = this.tiles.get(w.hexKey);
        if (!wt) continue;
        for (const n of hexNeighbors(w.q, w.r)) {
          const nk = hexKey(n.q, n.r);
          if (!this.wagons.has(nk)) continue;
          const pairId = w.hexKey < nk ? `${w.hexKey}|${nk}` : `${nk}|${w.hexKey}`;
          if (drawnPairs.has(pairId)) continue;
          drawnPairs.add(pairId);
          const nt = this.tiles.get(nk);
          ch.lineStyle(6, 1971984, 0.9);
          ch.lineBetween(wt.x, wt.y, nt.x, nt.y);
          ch.lineStyle(3, 8160396, 1);
          ch.lineBetween(wt.x, wt.y, nt.x, nt.y);
          for (const frac of [0.35, 0.5, 0.65]) {
            const lx = wt.x + (nt.x - wt.x) * frac;
            const ly = wt.y + (nt.y - wt.y) * frac;
            ch.fillStyle(1971984, 1);
            ch.fillCircle(lx, ly, 4.2);
            ch.fillStyle(11976132, 1);
            ch.fillCircle(lx, ly, 2);
          }
        }
      }
      for (const w of this.wagons.values()) {
        const wt = this.tiles.get(w.hexKey);
        if (!wt) continue;
        if (w.hexKey === this.selectedHexKey) {
          const pts = hexCorners(wt.x, wt.y, this.hexSize * 0.96);
          fx.lineStyle(3, 15316036, 0.95);
          fx.beginPath();
          fx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < 6; i++) fx.lineTo(pts[i].x, pts[i].y);
          fx.closePath();
          fx.strokePath();
        }
        if (w.hp < w.maxHp) {
          this.drawHealthBar(fx, wt.x, wt.y + this.hexSize * 0.58, this.hexSize * 0.95, 5, w.hp / w.maxHp, 3046706);
        }
      }
      if (this.keepHp < this.keepMaxHp) {
        this.drawHealthBar(fx, this.boardCx, this.boardCy + this.hexSize * 0.72, this.hexSize * 1.2, 6, this.keepHp / this.keepMaxHp, 13077280);
      }
      for (const e of this.enemies) {
        if (e.hp < e.maxHp) {
          this.drawHealthBar(fx, e.x, e.y - this.hexSize * 0.52, this.hexSize * 0.72, 4, e.hp / e.maxHp, 12072751);
        }
        if (e.slowTimer > 0) {
          fx.lineStyle(1.6, 3038516, 0.8);
          fx.strokeCircle(e.x, e.y, this.hexSize * 0.42);
        }
      }
      for (const p of this.projectiles) {
        if (p.kind === "cannon") {
          fx.fillStyle(1971984, 1);
          fx.fillCircle(p.x, p.y, 4.5);
          fx.fillStyle(15316036, 0.9);
          fx.fillCircle(p.x, p.y, 2.2);
        } else {
          const ang = Math.atan2(p.vy, p.vx);
          fx.lineStyle(2.4, p.isCrossfire ? 13077280 : 1971984, 1);
          fx.lineBetween(p.x - Math.cos(ang) * 9, p.y - Math.sin(ang) * 9, p.x + Math.cos(ang) * 6, p.y + Math.sin(ang) * 6);
        }
      }
      if (this.shockwaveAlpha > 0) {
        fx.lineStyle(5, 15316036, this.shockwaveAlpha);
        fx.strokeCircle(this.boardCx, this.boardCy, this.shockwaveRadius);
        fx.lineStyle(2, 10365476, this.shockwaveAlpha * 0.8);
        fx.strokeCircle(this.boardCx, this.boardCy, this.shockwaveRadius * 0.88);
      }
      for (const s of this.smokePuffs) {
        const a = Math.max(0, s.life / s.maxLife);
        fx.fillStyle(s.color, a * 0.72);
        fx.fillCircle(s.x, s.y, s.r * (1.3 - a * 0.4));
      }
    }
    drawHealthBar(g, cx, cy, w, h, ratio, color) {
      const r = import_phaser.default.Math.Clamp(ratio, 0, 1);
      g.fillStyle(1971984, 0.85);
      g.fillRect(cx - w / 2 - 1, cy - h / 2 - 1, w + 2, h + 2);
      g.fillStyle(3812640, 1);
      g.fillRect(cx - w / 2, cy - h / 2, w, h);
      g.fillStyle(color, 1);
      g.fillRect(cx - w / 2, cy - h / 2, w * r, h);
    }
    spawnSmoke(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 14 + Math.random() * 28;
        this.smokePuffs.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          r: 4 + Math.random() * 4,
          color,
          life: 0.45 + Math.random() * 0.25,
          maxLife: 0.7
        });
      }
    }
    spawnFloatingText(x, y, msg, colorHex) {
      const text = this.add.text(x, y, msg, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: colorHex,
        stroke: "#f8eed9",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(22);
      this.floatingLabels.push({ text, vy: -26, life: 1.05, maxLife: 1.05 });
    }
    updateParticlesAndLabels(dt) {
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const s = this.smokePuffs[i];
        s.life -= dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.life <= 0) this.smokePuffs.splice(i, 1);
      }
      for (let i = this.floatingLabels.length - 1; i >= 0; i--) {
        const fl = this.floatingLabels[i];
        fl.life -= dt;
        fl.text.y += fl.vy * dt;
        fl.text.setAlpha(Math.max(0, fl.life / fl.maxLife));
        if (fl.life <= 0) {
          fl.text.destroy();
          this.floatingLabels.splice(i, 1);
        }
      }
    }
    buildHudSnapshot() {
      const sel = this.selectedHexKey ? this.wagons.get(this.selectedHexKey) : void 0;
      return {
        screen: this.screen,
        phase: this.phase,
        wave: this.wave,
        maxWaves: WAVES.length,
        keepHp: this.keepHp,
        keepMaxHp: this.keepMaxHp,
        supply: this.supply,
        score: this.score,
        counterCharge: this.counterCharge,
        activeTool: this.activeTool,
        showArcs: this.showArcs,
        cannonUnlocked: this.wave >= 3,
        selectedWagon: sel ? {
          id: sel.id,
          kind: sel.kind,
          hp: sel.hp,
          maxHp: sel.maxHp,
          elevation: sel.elevation,
          chainCount: sel.chainCount,
          facingDeg: sel.facing * 60
        } : null,
        stats: { ...this.stats }
      };
    }
    emitHud() {
      if (this.ui) {
        this.ui.updateHud(this.buildHudSnapshot());
      }
    }
    getDebugState() {
      return {
        screen: this.screen,
        phase: this.phase,
        score: this.score,
        lives: this.keepHp,
        wave: this.wave,
        supply: this.supply,
        wagonCount: this.wagons.size,
        enemyCount: this.enemies.length,
        player: { x: Math.round(this.boardCx), y: Math.round(this.boardCy) }
      };
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/ui.ts
  var UIController = class extends eventemitter3_default {
    titleOverlay = document.getElementById("title-overlay");
    titleBestScore = document.getElementById("title-best-score");
    btnPlayStart = document.getElementById("btn-play-start");
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    statWave = document.getElementById("stat-wave");
    statKeep = document.getElementById("stat-keep");
    statSupply = document.getElementById("stat-supply");
    statScore = document.getElementById("stat-score");
    btnArcs = document.getElementById("btn-arcs");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    tutBanner = document.getElementById("tutorial-banner");
    tutTitle = document.getElementById("tut-title");
    tutStep = document.getElementById("tut-step");
    tutText = document.getElementById("tut-text");
    btnTutSkip = document.getElementById("btn-tut-skip");
    inspector = document.getElementById("wagon-inspector");
    inspName = document.getElementById("insp-name");
    inspSub = document.getElementById("insp-sub");
    btnRotLeft = document.getElementById("btn-rot-left");
    btnRotRight = document.getElementById("btn-rot-right");
    btnRedeploy = document.getElementById("btn-redeploy");
    btnRepairOne = document.getElementById("btn-repair-one");
    btnSalvage = document.getElementById("btn-salvage");
    toolCrossbow = document.getElementById("tool-crossbow");
    toolCannon = document.getElementById("tool-cannon");
    toolSelect = document.getElementById("tool-select");
    toolRepair = document.getElementById("tool-repair");
    btnCounter = document.getElementById("btn-counter");
    counterLabel = document.getElementById("counter-label");
    btnStartWave = document.getElementById("btn-start-wave");
    waveBtnName = document.getElementById("wave-btn-name");
    waveBtnSub = document.getElementById("wave-btn-sub");
    conceptModal = document.getElementById("concept-modal");
    conceptKicker = document.getElementById("concept-kicker");
    conceptTitle = document.getElementById("concept-title");
    conceptBody = document.getElementById("concept-body");
    conceptRealworld = document.getElementById("concept-realworld");
    btnConceptOk = document.getElementById("btn-concept-ok");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryList = document.getElementById("glossary-list");
    btnGlossaryClose = document.getElementById("btn-glossary-close");
    resultModal = document.getElementById("result-modal");
    resultKicker = document.getElementById("result-kicker");
    resultTitle = document.getElementById("result-title");
    resultBody = document.getElementById("result-body");
    resScore = document.getElementById("res-score");
    resGrade = document.getElementById("res-grade");
    resCrossfire = document.getElementById("res-crossfire");
    resChains = document.getElementById("res-chains");
    btnPlayAgain = document.getElementById("btn-play-again");
    toastBanner = document.getElementById("toast-banner");
    toastTimeout = null;
    sceneReady = false;
    constructor() {
      super();
      this.buildGlossary();
      this.bindEvents();
      this.updateMuteButton();
    }
    setSceneReady(ready) {
      this.sceneReady = ready;
      this.btnPlayStart.disabled = !ready;
    }
    setBestScore(score) {
      this.titleBestScore.textContent = `Best Geometry Score: ${score}`;
    }
    buildGlossary() {
      this.glossaryList.innerHTML = "";
      for (const id of CONCEPT_ORDER) {
        const c = CONCEPT_CARDS[id];
        const div = document.createElement("div");
        div.className = "glossary-item";
        div.innerHTML = `
        <div class="glossary-term">${c.title}</div>
        <div class="glossary-def">${c.body}</div>
        <div class="glossary-rw">${c.realWorld}</div>
      `;
        this.glossaryList.appendChild(div);
      }
    }
    bindEvents() {
      const startAction = () => {
        if (!this.sceneReady) return;
        gameAudio.unlockAndStartBgm();
        gameAudio.play("ui_click");
        this.titleOverlay.classList.add("hidden");
        this.hudTop.style.display = "flex";
        this.hudBottom.style.display = "flex";
        this.emit("start-game");
      };
      this.btnPlayStart.addEventListener("click", startAction);
      this.toolCrossbow.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("select-tool", "crossbow");
      });
      this.toolCannon.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("select-tool", "cannon");
      });
      this.toolSelect.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("select-tool", "select");
      });
      this.toolRepair.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("select-tool", "repair");
      });
      this.btnCounter.addEventListener("click", () => {
        this.emit("trigger-counter");
      });
      this.btnStartWave.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("start-wave");
      });
      this.btnArcs.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("toggle-arcs");
      });
      this.btnGlossary.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.glossaryModal.classList.add("visible");
        this.emit("modal-open", true);
      });
      this.btnGlossaryClose.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.glossaryModal.classList.remove("visible");
        this.emit("modal-open", false);
      });
      this.btnMute.addEventListener("click", () => {
        gameAudio.toggleMute();
        this.updateMuteButton();
      });
      this.btnTutSkip.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("skip-tutorial");
      });
      this.btnRotLeft.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("rotate-selected", -1);
      });
      this.btnRotRight.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("rotate-selected", 1);
      });
      this.btnRedeploy.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("begin-redeploy");
      });
      this.btnRepairOne.addEventListener("click", () => {
        this.emit("repair-selected");
      });
      this.btnSalvage.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.emit("salvage-selected");
      });
      this.btnConceptOk.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.conceptModal.classList.remove("visible");
        this.emit("modal-open", false);
      });
      this.btnPlayAgain.addEventListener("click", () => {
        gameAudio.play("ui_click");
        this.resultModal.classList.remove("visible");
        this.emit("restart-game");
      });
    }
    updateMuteButton() {
      this.btnMute.textContent = gameAudio.isMuted() ? "Muted" : "Audio";
    }
    updateHud(snap) {
      this.statWave.textContent = `${snap.wave} / ${snap.maxWaves}`;
      const hpPct = Math.max(0, Math.round(snap.keepHp / snap.keepMaxHp * 100));
      this.statKeep.textContent = `${hpPct}%`;
      this.statKeep.className = "stat-val " + (hpPct > 60 ? "hp-good" : hpPct > 30 ? "hp-warn" : "hp-crit");
      this.statSupply.textContent = `${snap.supply}`;
      this.statScore.textContent = `${snap.score}`;
      this.btnArcs.textContent = snap.showArcs ? "Arcs: ON" : "Arcs: OFF";
      this.btnArcs.classList.toggle("active", snap.showArcs);
      this.toolCrossbow.classList.toggle("active", snap.activeTool === "crossbow");
      this.toolCannon.classList.toggle("active", snap.activeTool === "cannon");
      this.toolSelect.classList.toggle("active", snap.activeTool === "select" || snap.activeTool === "redeploy");
      this.toolRepair.classList.toggle("active", snap.activeTool === "repair");
      this.toolCrossbow.disabled = snap.supply < 40 && snap.activeTool !== "crossbow";
      this.toolCannon.disabled = !snap.cannonUnlocked || snap.supply < 65 && snap.activeTool !== "cannon";
      const cannonCostEl = this.toolCannon.querySelector(".t-cost");
      if (cannonCostEl) {
        cannonCostEl.textContent = snap.cannonUnlocked ? "65 Timber" : "Wave 3 Unlock";
      }
      const chargePct = Math.min(100, Math.floor(snap.counterCharge));
      this.counterLabel.textContent = chargePct >= 100 ? "READY!" : `Charge ${chargePct}%`;
      this.btnCounter.disabled = chargePct < 100 || snap.phase !== "combat";
      if (snap.phase === "build") {
        this.btnStartWave.disabled = false;
        this.waveBtnName.textContent = `Start Wave ${snap.wave}`;
        this.waveBtnSub.textContent = "Build Phase";
      } else if (snap.phase === "combat") {
        this.btnStartWave.disabled = true;
        this.waveBtnName.textContent = `Wave ${snap.wave} Active`;
        this.waveBtnSub.textContent = "Defend Keep!";
      } else {
        this.btnStartWave.disabled = true;
      }
      if (snap.selectedWagon && snap.screen === "playing") {
        const w = snap.selectedWagon;
        this.inspector.classList.add("visible");
        this.inspName.textContent = w.kind === "crossbow" ? "Crossbow Wagon" : "Hand-Cannon Wagon";
        const elevText = w.elevation === "high" ? "High Ground (+25% Range)" : w.elevation === "mid" ? "Mid-Slope" : "Lowland";
        const chainText = w.chainCount > 0 ? `${w.chainCount} Chain Link${w.chainCount > 1 ? "s" : ""}` : "Unchained";
        this.inspSub.textContent = `HP ${Math.ceil(w.hp)}/${Math.ceil(w.maxHp)} \u2022 ${elevText} \u2022 ${chainText}`;
        this.btnRepairOne.disabled = w.hp >= w.maxHp - 1 || snap.supply < 15;
        this.btnRedeploy.textContent = snap.phase === "build" ? "Move (Free)" : "Move (15)";
        this.btnRedeploy.disabled = snap.phase === "combat" && snap.supply < 15;
      } else {
        this.inspector.classList.remove("visible");
      }
    }
    showTutorial(step, totalSteps) {
      if (!step) {
        this.tutBanner.classList.remove("visible");
        return;
      }
      this.tutBanner.classList.add("visible");
      this.tutTitle.textContent = step.title;
      this.tutStep.textContent = `Step ${step.index + 1} / ${totalSteps}`;
      this.tutText.textContent = step.text;
    }
    showConcept(id) {
      const card = CONCEPT_CARDS[id];
      if (!card) return;
      this.conceptKicker.textContent = card.kicker;
      this.conceptTitle.textContent = card.title;
      this.conceptBody.textContent = card.body;
      this.conceptRealworld.innerHTML = `<strong>Real-World Connection:</strong> ${card.realWorld.replace(/^Real-World [^:]+:\s*/, "")}`;
      this.conceptModal.classList.add("visible");
      this.emit("modal-open", true);
    }
    showToast(msg, durationMs = 2400) {
      this.toastBanner.textContent = msg;
      this.toastBanner.classList.add("visible");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.toastBanner.classList.remove("visible");
        this.toastTimeout = null;
      }, durationMs);
    }
    showResult(victory, snap) {
      this.resultKicker.textContent = victory ? "Master-Engineer Commendation" : "Keep Breached \u2014 Regroup";
      this.resultTitle.textContent = victory ? "Hilltop Secured!" : "Fortification Overrun";
      this.resultBody.textContent = victory ? `Master-Engineer Marek salutes your geometry! You defended the hilltop through all ${snap.maxWaves} waves using interlocking wagon walls and overlapping crossfire.` : `The enemy broke through on Wave ${snap.wave}. Try chaining adjacent wagons on High Ground so their firing cones overlap into golden Crossfire zones!`;
      this.resScore.textContent = `${snap.score}`;
      const grade = !victory ? snap.wave >= 4 ? "B" : "C" : snap.score >= 1600 ? "A+" : snap.score >= 1100 ? "A" : "B+";
      this.resGrade.textContent = grade;
      this.resCrossfire.textContent = `${snap.stats.crossfireHits}`;
      this.resChains.textContent = `${snap.stats.maxChainLinks}`;
      this.resultModal.classList.add("visible");
    }
    showTitle() {
      this.titleOverlay.classList.remove("hidden");
      this.hudTop.style.display = "none";
      this.hudBottom.style.display = "none";
      this.inspector.classList.remove("visible");
      this.tutBanner.classList.remove("visible");
      this.resultModal.classList.remove("visible");
    }
  };

  // src/main.ts
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    bestScore: 0,
    wavesBest: 0,
    tutorialDone: false
  };
  async function bootstrap() {
    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => {
      });
    }
    void gameAudio.preload();
    const ui = new UIController();
    ui.setSceneReady(false);
    const saved = await loadState("wagenburg_save_v1", DEFAULT_SAVE);
    let bestScore = Number.isFinite(saved?.bestScore) ? saved.bestScore : 0;
    let wavesBest = Number.isFinite(saved?.wavesBest) ? saved.wavesBest : 0;
    ui.setBestScore(bestScore);
    const scene = new WagenburgScene();
    scene.ui = ui;
    scene.onScoreSaved = (score, wave) => {
      const nextBest = Math.max(bestScore, score);
      const nextWave = Math.max(wavesBest, wave);
      if (nextBest > bestScore || nextWave > wavesBest) {
        bestScore = nextBest;
        wavesBest = nextWave;
        ui.setBestScore(bestScore);
        void saveState("wagenburg_save_v1", {
          schemaVersion: 1,
          bestScore,
          wavesBest,
          tutorialDone: true
        });
      }
    };
    ui.on("start-game", () => scene.startNewGame());
    ui.on("restart-game", () => scene.startNewGame());
    ui.on("select-tool", (tool) => scene.setTool(tool));
    ui.on("start-wave", () => scene.startWave());
    ui.on("trigger-counter", () => scene.triggerCounterAttack());
    ui.on("toggle-arcs", () => scene.toggleArcs());
    ui.on("skip-tutorial", () => scene.skipTutorial());
    ui.on("rotate-selected", (delta) => scene.rotateSelectedWagon(delta));
    ui.on("begin-redeploy", () => scene.beginRedeploySelected());
    ui.on("repair-selected", () => scene.repairSelectedWagon());
    ui.on("salvage-selected", () => scene.salvageSelectedWagon());
    ui.on("modal-open", (open) => scene.setModalOpen(open));
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#dfd0ae",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [scene]
    };
    const game = new import_phaser2.default.Game(config);
    game.events.once("ready", () => {
      game.canvas?.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
      });
    });
    window.game = {
      get state() {
        return scene.getDebugState();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
      },
      pause() {
        scene.manualPaused = true;
      },
      resume() {
        scene.manualPaused = false;
      },
      startGame() {
        document.getElementById("btn-play-start")?.click();
      },
      startWave() {
        scene.startWave();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUJYVDB3eC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9zY2VuZXMvV2FnZW5idXJnU2NlbmUudHMiLCAiLi4vc3JjL2hleC50cyIsICIuLi9zcmMvd2F2ZXMudHMiLCAiLi4vc3JjL2VkdWNhdGlvbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IFdhZ2VuYnVyZ1NjZW5lIH0gZnJvbSAnLi9zY2VuZXMvV2FnZW5idXJnU2NlbmUnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFNhdmVEYXRhLCBUb29sTW9kZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBERUZBVUxUX1NBVkU6IFNhdmVEYXRhID0ge1xuICBzY2hlbWFWZXJzaW9uOiAxLFxuICBiZXN0U2NvcmU6IDAsXG4gIHdhdmVzQmVzdDogMCxcbiAgdHV0b3JpYWxEb25lOiBmYWxzZSxcbn07XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgYnVuZGxlZCBPRkwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBjYW52YXMgbGFiZWxzXG4gIGlmIChkb2N1bWVudC5mb250cz8ucmVhZHkpIHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeS5jYXRjaCgoKSA9PiB7fSk7XG4gIH1cblxuICAvLyBQcmVsb2FkIGF1ZGlvIGJ1ZmZlcnMgaW4gYmFja2dyb3VuZFxuICB2b2lkIGdhbWVBdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKCk7XG4gIHVpLnNldFNjZW5lUmVhZHkoZmFsc2UpO1xuXG4gIC8vIEh5ZHJhdGUgcGVyc2lzdGVudCBzYXZlIGRhdGFcbiAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZURhdGE+KCd3YWdlbmJ1cmdfc2F2ZV92MScsIERFRkFVTFRfU0FWRSk7XG4gIGxldCBiZXN0U2NvcmUgPSBOdW1iZXIuaXNGaW5pdGUoc2F2ZWQ/LmJlc3RTY29yZSkgPyBzYXZlZC5iZXN0U2NvcmUgOiAwO1xuICBsZXQgd2F2ZXNCZXN0ID0gTnVtYmVyLmlzRmluaXRlKHNhdmVkPy53YXZlc0Jlc3QpID8gc2F2ZWQud2F2ZXNCZXN0IDogMDtcbiAgdWkuc2V0QmVzdFNjb3JlKGJlc3RTY29yZSk7XG5cbiAgY29uc3Qgc2NlbmUgPSBuZXcgV2FnZW5idXJnU2NlbmUoKTtcbiAgc2NlbmUudWkgPSB1aTtcbiAgc2NlbmUub25TY29yZVNhdmVkID0gKHNjb3JlOiBudW1iZXIsIHdhdmU6IG51bWJlcikgPT4ge1xuICAgIGNvbnN0IG5leHRCZXN0ID0gTWF0aC5tYXgoYmVzdFNjb3JlLCBzY29yZSk7XG4gICAgY29uc3QgbmV4dFdhdmUgPSBNYXRoLm1heCh3YXZlc0Jlc3QsIHdhdmUpO1xuICAgIGlmIChuZXh0QmVzdCA+IGJlc3RTY29yZSB8fCBuZXh0V2F2ZSA+IHdhdmVzQmVzdCkge1xuICAgICAgYmVzdFNjb3JlID0gbmV4dEJlc3Q7XG4gICAgICB3YXZlc0Jlc3QgPSBuZXh0V2F2ZTtcbiAgICAgIHVpLnNldEJlc3RTY29yZShiZXN0U2NvcmUpO1xuICAgICAgdm9pZCBzYXZlU3RhdGU8U2F2ZURhdGE+KCd3YWdlbmJ1cmdfc2F2ZV92MScsIHtcbiAgICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgICAgYmVzdFNjb3JlLFxuICAgICAgICB3YXZlc0Jlc3QsXG4gICAgICAgIHR1dG9yaWFsRG9uZTogdHJ1ZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfTtcblxuICAvLyBXaXJlIFVJIGV2ZW50cyAtPiBTY2VuZVxuICB1aS5vbignc3RhcnQtZ2FtZScsICgpID0+IHNjZW5lLnN0YXJ0TmV3R2FtZSgpKTtcbiAgdWkub24oJ3Jlc3RhcnQtZ2FtZScsICgpID0+IHNjZW5lLnN0YXJ0TmV3R2FtZSgpKTtcbiAgdWkub24oJ3NlbGVjdC10b29sJywgKHRvb2w6IFRvb2xNb2RlKSA9PiBzY2VuZS5zZXRUb29sKHRvb2wpKTtcbiAgdWkub24oJ3N0YXJ0LXdhdmUnLCAoKSA9PiBzY2VuZS5zdGFydFdhdmUoKSk7XG4gIHVpLm9uKCd0cmlnZ2VyLWNvdW50ZXInLCAoKSA9PiBzY2VuZS50cmlnZ2VyQ291bnRlckF0dGFjaygpKTtcbiAgdWkub24oJ3RvZ2dsZS1hcmNzJywgKCkgPT4gc2NlbmUudG9nZ2xlQXJjcygpKTtcbiAgdWkub24oJ3NraXAtdHV0b3JpYWwnLCAoKSA9PiBzY2VuZS5za2lwVHV0b3JpYWwoKSk7XG4gIHVpLm9uKCdyb3RhdGUtc2VsZWN0ZWQnLCAoZGVsdGE6IG51bWJlcikgPT4gc2NlbmUucm90YXRlU2VsZWN0ZWRXYWdvbihkZWx0YSkpO1xuICB1aS5vbignYmVnaW4tcmVkZXBsb3knLCAoKSA9PiBzY2VuZS5iZWdpblJlZGVwbG95U2VsZWN0ZWQoKSk7XG4gIHVpLm9uKCdyZXBhaXItc2VsZWN0ZWQnLCAoKSA9PiBzY2VuZS5yZXBhaXJTZWxlY3RlZFdhZ29uKCkpO1xuICB1aS5vbignc2FsdmFnZS1zZWxlY3RlZCcsICgpID0+IHNjZW5lLnNhbHZhZ2VTZWxlY3RlZFdhZ29uKCkpO1xuICB1aS5vbignbW9kYWwtb3BlbicsIChvcGVuOiBib29sZWFuKSA9PiBzY2VuZS5zZXRNb2RhbE9wZW4ob3BlbikpO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNkZmQwYWUnLFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBkZWJ1Z2dpbmdcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNjZW5lLmdldERlYnVnU3RhdGUoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNjZW5lLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2NlbmUubWFudWFsUGF1c2VkID0gdHJ1ZTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNjZW5lLm1hbnVhbFBhdXNlZCA9IGZhbHNlO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LXN0YXJ0Jyk/LmNsaWNrKCk7XG4gICAgfSxcbiAgICBzdGFydFdhdmUoKSB7XG4gICAgICBzY2VuZS5zdGFydFdhdmUoKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7XG4gIGF4aWFsVG9QaXhlbCxcbiAgYnVpbGRIaWxsdG9wR3JpZCxcbiAgZmFjaW5nSW5kZXhUb1JhZGlhbnMsXG4gIGZpbmRIZXhQYXRoLFxuICBoZXhDb3JuZXJzLFxuICBoZXhEaXN0YW5jZSxcbiAgaGV4S2V5LFxuICBoZXhOZWlnaGJvcnMsXG4gIGlzUG9pbnRJbkNvbmUsXG4gIHBpeGVsVG9BeGlhbCxcbn0gZnJvbSAnLi4vaGV4JztcbmltcG9ydCB7XG4gIENvbmNlcHRJZCxcbiAgRW5lbXlLaW5kLFxuICBFbmVteVVuaXQsXG4gIEhleFRpbGUsXG4gIEh1ZFNuYXBzaG90LFxuICBQaGFzZVN0YXRlLFxuICBQcm9qZWN0aWxlLFxuICBTY3JlZW5TdGF0ZSxcbiAgVG9vbE1vZGUsXG4gIFdhZ29uS2luZCxcbiAgV2Fnb25Vbml0LFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBFTkVNWV9DT05GSUcsIFdBR09OX0NPTkZJRywgV0FWRVMgfSBmcm9tICcuLi93YXZlcyc7XG5pbXBvcnQgeyBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4uL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBVSUNvbnRyb2xsZXIgfSBmcm9tICcuLi91aSc7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5cbmludGVyZmFjZSBTY2hlZHVsZWRTcGF3biB7XG4gIHRpbWU6IG51bWJlcjtcbiAga2luZDogRW5lbXlLaW5kO1xuICBzcGF3bkluZGV4OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBGbG9hdGluZ0xhYmVsIHtcbiAgdGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU21va2VQdWZmIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBXYWdlbmJ1cmdTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHB1YmxpYyB1aSE6IFVJQ29udHJvbGxlcjtcbiAgcHVibGljIG9uU2NvcmVTYXZlZD86IChzY29yZTogbnVtYmVyLCB3YXZlOiBudW1iZXIpID0+IHZvaWQ7XG5cbiAgLy8gR2FtZSBzdGF0ZVxuICBwdWJsaWMgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyBwaGFzZTogUGhhc2VTdGF0ZSA9ICdidWlsZCc7XG4gIHB1YmxpYyB3YXZlID0gMTtcbiAgcHVibGljIGtlZXBIcCA9IDEwMDtcbiAgcHVibGljIGtlZXBNYXhIcCA9IDEwMDtcbiAgcHVibGljIHN1cHBseSA9IDEyMDtcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIGNvdW50ZXJDaGFyZ2UgPSAwO1xuICBwdWJsaWMgYWN0aXZlVG9vbDogVG9vbE1vZGUgPSAnY3Jvc3Nib3cnO1xuICBwdWJsaWMgc2hvd0FyY3MgPSB0cnVlO1xuICBwdWJsaWMgcGF1c2VkQnlNb2RhbCA9IGZhbHNlO1xuICBwdWJsaWMgbWFudWFsUGF1c2VkID0gZmFsc2U7XG5cbiAgLy8gRWR1Y2F0aW9uYWwgc3RhdGVcbiAgcHJpdmF0ZSB0dXRvcmlhbFN0ZXBJbmRleCA9IDA7XG4gIHByaXZhdGUgdHV0b3JpYWxBY3RpdmUgPSB0cnVlO1xuICBwcml2YXRlIHNob3duQ29uY2VwdHMgPSBuZXcgU2V0PENvbmNlcHRJZD4oKTtcbiAgcHJpdmF0ZSBjb25jZXB0UXVldWU6IENvbmNlcHRJZFtdID0gW107XG5cbiAgLy8gU3RhdHNcbiAgcHJpdmF0ZSBzdGF0cyA9IHtcbiAgICBjcm9zc2ZpcmVIaXRzOiAwLFxuICAgIG1heENoYWluTGlua3M6IDAsXG4gICAgaGlnaEdyb3VuZFNob3RzOiAwLFxuICAgIGVuZW1pZXNEZWZlYXRlZDogMCxcbiAgfTtcblxuICAvLyBHcmlkICYgTGF5b3V0XG4gIHByaXZhdGUgaGV4U2l6ZSA9IDQ0O1xuICBwcml2YXRlIGJvYXJkQ3ggPSA2NDA7XG4gIHByaXZhdGUgYm9hcmRDeSA9IDM2MDtcbiAgcHJpdmF0ZSB0aWxlcyA9IG5ldyBNYXA8c3RyaW5nLCBIZXhUaWxlPigpO1xuICBwcml2YXRlIHdhZ29ucyA9IG5ldyBNYXA8c3RyaW5nLCBXYWdvblVuaXQ+KCk7IC8vIGtleWVkIGJ5IGhleEtleVxuICBwcml2YXRlIGVuZW1pZXM6IEVuZW15VW5pdFtdID0gW107XG4gIHByaXZhdGUgcHJvamVjdGlsZXM6IFByb2plY3RpbGVbXSA9IFtdO1xuICBwcml2YXRlIHNwYXduUXVldWU6IFNjaGVkdWxlZFNwYXduW10gPSBbXTtcbiAgcHJpdmF0ZSB3YXZlRWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgbmV4dElkID0gMTtcblxuICAvLyBJbnRlcmFjdGlvblxuICBwcml2YXRlIGhvdmVyZWRIZXhLZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNlbGVjdGVkSGV4S2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZWRlcGxveVNvdXJjZUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIHNob2Nrd2F2ZVJhZGl1cyA9IDA7XG4gIHByaXZhdGUgc2hvY2t3YXZlQWxwaGEgPSAwO1xuXG4gIC8vIERpc3BsYXkgb2JqZWN0c1xuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgdGVycmFpbkdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBvdmVybGF5R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGNoYWluR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGtlZXBTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgYmFkZ2VUZXh0czogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXSA9IFtdO1xuICBwcml2YXRlIGZsb2F0aW5nTGFiZWxzOiBGbG9hdGluZ0xhYmVsW10gPSBbXTtcbiAgcHJpdmF0ZSBzbW9rZVB1ZmZzOiBTbW9rZVB1ZmZbXSA9IFtdO1xuXG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1dhZ2VuYnVyZ1NjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfcGFyY2htZW50JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9oaWxsdG9wX3BhcmNobWVudC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dhZ29uX2Nyb3NzYm93JywgJ2Fzc2V0cy9zcHJpdGVzL3dhZ29uX2Nyb3NzYm93LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2Fnb25fY2Fubm9uJywgJ2Fzc2V0cy9zcHJpdGVzL3dhZ29uX2Nhbm5vbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2tlZXBfdG93ZXInLCAnYXNzZXRzL3Nwcml0ZXMva2VlcF90b3dlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VuZW15X2Zvb3QnLCAnYXNzZXRzL3Nwcml0ZXMvZW5lbXlfZm9vdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VuZW15X3JpZGVyJywgJ2Fzc2V0cy9zcHJpdGVzL2VuZW15X3JpZGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZW5lbXlfa25pZ2h0JywgJ2Fzc2V0cy9zcHJpdGVzL2VuZW15X2tuaWdodC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5yZXNldFJ1blN0YXRlKHRydWUpO1xuXG4gICAgLy8gQmFja2dyb3VuZCBwYXJjaG1lbnRcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmdfcGFyY2htZW50Jykuc2V0T3JpZ2luKDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBMYXllcmVkIGdyYXBoaWNzIGZvciBjcmlzcCB3b29kY3V0IG1hcFxuICAgIHRoaXMudGVycmFpbkdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5vdmVybGF5R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcbiAgICB0aGlzLmNoYWluR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg2KTtcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxOCk7XG5cbiAgICAvLyBJbm5lciBLZWVwIHNwcml0ZSBhdCAoMCwwKVxuICAgIHRoaXMua2VlcFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdrZWVwX3Rvd2VyJykuc2V0T3JpZ2luKDAuNSkuc2V0RGVwdGgoOCk7XG5cbiAgICAvLyBMYXlvdXQgaW5pdGlhbCBib2FyZFxuICAgIHRoaXMucmVjb21wdXRlTGF5b3V0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcblxuICAgIC8vIFJlc2l6ZSBsaXN0ZW5lciB3aXRoIGNsZWFuIHRlYXJkb3duXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLnJlY29tcHV0ZUxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUG9pbnRlciBpbnRlcmFjdGlvbnNcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwdHI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZEJ5TW9kYWwpIHJldHVybjtcbiAgICAgIGNvbnN0IGF4aWFsID0gcGl4ZWxUb0F4aWFsKHB0ci53b3JsZFgsIHB0ci53b3JsZFksIHRoaXMuaGV4U2l6ZSwgdGhpcy5ib2FyZEN4LCB0aGlzLmJvYXJkQ3kpO1xuICAgICAgY29uc3QgayA9IGhleEtleShheGlhbC5xLCBheGlhbC5yKTtcbiAgICAgIHRoaXMuaG92ZXJlZEhleEtleSA9IHRoaXMudGlsZXMuaGFzKGspID8gayA6IG51bGw7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwdHI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZEJ5TW9kYWwpIHJldHVybjtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgYXhpYWwgPSBwaXhlbFRvQXhpYWwocHRyLndvcmxkWCwgcHRyLndvcmxkWSwgdGhpcy5oZXhTaXplLCB0aGlzLmJvYXJkQ3gsIHRoaXMuYm9hcmRDeSk7XG4gICAgICBjb25zdCBrID0gaGV4S2V5KGF4aWFsLnEsIGF4aWFsLnIpO1xuICAgICAgaWYgKCF0aGlzLnRpbGVzLmhhcyhrKSkge1xuICAgICAgICB0aGlzLnNlbGVjdGVkSGV4S2V5ID0gbnVsbDtcbiAgICAgICAgdGhpcy5yZWRlcGxveVNvdXJjZUtleSA9IG51bGw7XG4gICAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLmhhbmRsZUhleENsaWNrKGspO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIGNvbnZlbmllbmNlIChSIHRvIHJvdGF0ZSwgU3BhY2UgdG8gc3RhcnQgd2F2ZSlcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1SJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkQnlNb2RhbCAmJiB0aGlzLnNlbGVjdGVkSGV4S2V5KSB7XG4gICAgICAgIHRoaXMucm90YXRlU2VsZWN0ZWRXYWdvbigxKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1RJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkQnlNb2RhbCAmJiB0aGlzLnNlbGVjdGVkSGV4S2V5KSB7XG4gICAgICAgIHRoaXMucm90YXRlU2VsZWN0ZWRXYWdvbigtMSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBQbGFjZSBhIHNjZW5pYyBkZW1vIHdhZ29uIGZvcnQgb24gdGhlIHRpdGxlIHNjcmVlbiBzbyB0aGUgYmFja2dyb3VuZCBpcyBhbGl2ZSFcbiAgICB0aGlzLmJ1aWxkVGl0bGVEaW9yYW1hKCk7XG4gICAgdGhpcy5kcmF3VGVycmFpblN0YXRpYygpO1xuXG4gICAgaWYgKHRoaXMudWkpIHtcbiAgICAgIHRoaXMudWkuc2V0U2NlbmVSZWFkeSh0cnVlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkVGl0bGVEaW9yYW1hKCk6IHZvaWQge1xuICAgIHRoaXMuY2xlYXJFbnRpdGllcygpO1xuICAgIC8vIFBsYWNlIDQgc2NlbmljIGNoYWluZWQgd2Fnb25zIGFyb3VuZCB0aGUgaGlsbHRvcCBmb3IgdGhlIGxpdmUgdGl0bGUgYmFja2Ryb3BcbiAgICBjb25zdCBkZW1vQ29vcmRzOiBBcnJheTx7IHE6IG51bWJlcjsgcjogbnVtYmVyOyBraW5kOiBXYWdvbktpbmQ7IGZhY2luZzogbnVtYmVyIH0+ID0gW1xuICAgICAgeyBxOiAyLCByOiAtMSwga2luZDogJ2Nyb3NzYm93JywgZmFjaW5nOiAwIH0sXG4gICAgICB7IHE6IDIsIHI6IDAsIGtpbmQ6ICdjYW5ub24nLCBmYWNpbmc6IDAgfSxcbiAgICAgIHsgcTogMSwgcjogMSwga2luZDogJ2Nyb3NzYm93JywgZmFjaW5nOiAxIH0sXG4gICAgICB7IHE6IC0yLCByOiAxLCBraW5kOiAnY3Jvc3Nib3cnLCBmYWNpbmc6IDMgfSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgZCBvZiBkZW1vQ29vcmRzKSB7XG4gICAgICBjb25zdCBrID0gaGV4S2V5KGQucSwgZC5yKTtcbiAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnRpbGVzLmdldChrKTtcbiAgICAgIGlmICghdGlsZSkgY29udGludWU7XG4gICAgICBjb25zdCBjZmcgPSBXQUdPTl9DT05GSUdbZC5raW5kXTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSh0aWxlLngsIHRpbGUueSwgZC5raW5kID09PSAnY3Jvc3Nib3cnID8gJ3dhZ29uX2Nyb3NzYm93JyA6ICd3YWdvbl9jYW5ub24nKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDEwKTtcbiAgICAgIGNvbnN0IHdhZ29uOiBXYWdvblVuaXQgPSB7XG4gICAgICAgIGlkOiBgZGVtb18ke3RoaXMubmV4dElkKyt9YCxcbiAgICAgICAga2luZDogZC5raW5kLFxuICAgICAgICBxOiBkLnEsXG4gICAgICAgIHI6IGQucixcbiAgICAgICAgaGV4S2V5OiBrLFxuICAgICAgICBmYWNpbmc6IGQuZmFjaW5nLFxuICAgICAgICBocDogY2ZnLmJhc2VIcCxcbiAgICAgICAgbWF4SHA6IGNmZy5iYXNlSHAsXG4gICAgICAgIGJhc2VNYXhIcDogY2ZnLmJhc2VIcCxcbiAgICAgICAgY2hhaW5Db3VudDogMCxcbiAgICAgICAgY29vbGRvd246IDAsXG4gICAgICAgIGVsZXZhdGlvbjogdGlsZS5lbGV2YXRpb24sXG4gICAgICAgIHNwcml0ZSxcbiAgICAgIH07XG4gICAgICB0aGlzLndhZ29ucy5zZXQoaywgd2Fnb24pO1xuICAgIH1cbiAgICB0aGlzLnJlY29tcHV0ZUNoYWlucygpO1xuICAgIHRoaXMuc3luY1Nwcml0ZVRyYW5zZm9ybXMoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5yZXNldFJ1blN0YXRlKGZhbHNlKTtcbiAgICB0aGlzLmNsZWFyRW50aXRpZXMoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnBoYXNlID0gJ2J1aWxkJztcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gdHJ1ZTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID0gMDtcbiAgICB0aGlzLmFjdGl2ZVRvb2wgPSAnY3Jvc3Nib3cnO1xuICAgIHRoaXMucmVjb21wdXRlTGF5b3V0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICB0aGlzLnVpLnNob3dUdXRvcmlhbChUVVRPUklBTF9TVEVQU1swXSwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVzZXRSdW5TdGF0ZShpc1RpdGxlOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSBpc1RpdGxlID8gJ3RpdGxlJyA6ICdwbGF5aW5nJztcbiAgICB0aGlzLnBoYXNlID0gJ2J1aWxkJztcbiAgICB0aGlzLndhdmUgPSAxO1xuICAgIHRoaXMua2VlcEhwID0gMTAwO1xuICAgIHRoaXMua2VlcE1heEhwID0gMTAwO1xuICAgIHRoaXMuc3VwcGx5ID0gMTIwO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuY291bnRlckNoYXJnZSA9IDA7XG4gICAgdGhpcy5hY3RpdmVUb29sID0gJ2Nyb3NzYm93JztcbiAgICB0aGlzLnNob3dBcmNzID0gdHJ1ZTtcbiAgICB0aGlzLnBhdXNlZEJ5TW9kYWwgPSBmYWxzZTtcbiAgICB0aGlzLm1hbnVhbFBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2VsZWN0ZWRIZXhLZXkgPSBudWxsO1xuICAgIHRoaXMucmVkZXBsb3lTb3VyY2VLZXkgPSBudWxsO1xuICAgIHRoaXMuaG92ZXJlZEhleEtleSA9IG51bGw7XG4gICAgdGhpcy5zcGF3blF1ZXVlID0gW107XG4gICAgdGhpcy53YXZlRWxhcHNlZCA9IDA7XG4gICAgdGhpcy5zaG9ja3dhdmVSYWRpdXMgPSAwO1xuICAgIHRoaXMuc2hvY2t3YXZlQWxwaGEgPSAwO1xuICAgIHRoaXMuc2hvd25Db25jZXB0cy5jbGVhcigpO1xuICAgIHRoaXMuY29uY2VwdFF1ZXVlID0gW107XG4gICAgdGhpcy5zdGF0cyA9IHtcbiAgICAgIGNyb3NzZmlyZUhpdHM6IDAsXG4gICAgICBtYXhDaGFpbkxpbmtzOiAwLFxuICAgICAgaGlnaEdyb3VuZFNob3RzOiAwLFxuICAgICAgZW5lbWllc0RlZmVhdGVkOiAwLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGNsZWFyRW50aXRpZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCB3IG9mIHRoaXMud2Fnb25zLnZhbHVlcygpKSB7XG4gICAgICB3LnNwcml0ZT8uZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLndhZ29ucy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGUuc3ByaXRlPy5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuZW5lbWllcyA9IFtdO1xuICAgIHRoaXMucHJvamVjdGlsZXMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5iYWRnZVRleHRzKSBiLmRlc3Ryb3koKTtcbiAgICB0aGlzLmJhZGdlVGV4dHMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IGZsIG9mIHRoaXMuZmxvYXRpbmdMYWJlbHMpIGZsLnRleHQuZGVzdHJveSgpO1xuICAgIHRoaXMuZmxvYXRpbmdMYWJlbHMgPSBbXTtcbiAgICB0aGlzLnNtb2tlUHVmZnMgPSBbXTtcbiAgfVxuXG4gIHByaXZhdGUgcmVjb21wdXRlTGF5b3V0KHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IGggPiB3O1xuICAgIGNvbnN0IHNhZmVUb3AgPSB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnID8gKGlzUG9ydHJhaXQgPyAxNDggOiAxMjQpIDogMjQ7XG4gICAgY29uc3Qgc2FmZUJvdHRvbSA9IHRoaXMuc2NyZWVuID09PSAncGxheWluZycgPyAoaXNQb3J0cmFpdCA/IDEzMiA6IDg0KSA6IDI0O1xuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDI0MCwgdyAtIDIwKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyMjAsIGggLSBzYWZlVG9wIC0gc2FmZUJvdHRvbSk7XG5cbiAgICAvLyBSYWRpdXMtNCBmbGF0LXRvcCBoZXggZ3JpZCB3aWR0aCBcdTIyNDggMTQgKiBzaXplLCBoZWlnaHQgXHUyMjQ4IDkgKiBzcXJ0KDMpICogc2l6ZSBcdTIyNDggMTUuNiAqIHNpemVcbiAgICBjb25zdCBzaXplQnlXID0gYXZhaWxXIC8gMTQuMjtcbiAgICBjb25zdCBzaXplQnlIID0gYXZhaWxIIC8gMTUuODtcbiAgICB0aGlzLmhleFNpemUgPSBNYXRoLm1heCgxOCwgTWF0aC5taW4oNTIsIE1hdGgubWluKHNpemVCeVcsIHNpemVCeUgpKSk7XG5cbiAgICB0aGlzLmJvYXJkQ3ggPSB3ICogMC41O1xuICAgIHRoaXMuYm9hcmRDeSA9IHNhZmVUb3AgKyBhdmFpbEggKiAwLjU7XG5cbiAgICAvLyBDb3ZlciBiYWNrZ3JvdW5kIGNsZWFubHlcbiAgICBpZiAodGhpcy5iZ0ltYWdlKSB7XG4gICAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24odyAqIDAuNSwgaCAqIDAuNSk7XG4gICAgICBjb25zdCBzY2FsZVggPSB3IC8gdGhpcy5iZ0ltYWdlLndpZHRoO1xuICAgICAgY29uc3Qgc2NhbGVZID0gaCAvIHRoaXMuYmdJbWFnZS5oZWlnaHQ7XG4gICAgICB0aGlzLmJnSW1hZ2Uuc2V0U2NhbGUoTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpKTtcbiAgICB9XG5cbiAgICAvLyBSZWJ1aWxkIHRpbGUgcG9zaXRpb25zXG4gICAgY29uc3QgbmV3VGlsZXMgPSBidWlsZEhpbGx0b3BHcmlkKHRoaXMuaGV4U2l6ZSwgdGhpcy5ib2FyZEN4LCB0aGlzLmJvYXJkQ3kpO1xuICAgIHRoaXMudGlsZXMgPSBuZXdUaWxlcztcblxuICAgIC8vIFVwZGF0ZSBlbmVteSBzY3JlZW4gcG9zaXRpb25zIGZyb20gdGhlaXIgYXhpYWwgY29vcmRzIGlmIG5lZWRlZFxuICAgIHRoaXMuc3luY1Nwcml0ZVRyYW5zZm9ybXMoKTtcbiAgICB0aGlzLmRyYXdUZXJyYWluU3RhdGljKCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNTcHJpdGVUcmFuc2Zvcm1zKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmtlZXBTcHJpdGUpIHtcbiAgICAgIHRoaXMua2VlcFNwcml0ZS5zZXRQb3NpdGlvbih0aGlzLmJvYXJkQ3gsIHRoaXMuYm9hcmRDeSk7XG4gICAgICB0aGlzLmtlZXBTcHJpdGUuc2V0U2NhbGUoKHRoaXMuaGV4U2l6ZSAqIDEuNzIpIC8gMjU2KTtcbiAgICB9XG4gICAgZm9yIChjb25zdCB3IG9mIHRoaXMud2Fnb25zLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCB0aWxlID0gdGhpcy50aWxlcy5nZXQody5oZXhLZXkpO1xuICAgICAgaWYgKHRpbGUgJiYgdy5zcHJpdGUpIHtcbiAgICAgICAgdy5zcHJpdGUuc2V0UG9zaXRpb24odGlsZS54LCB0aWxlLnkpO1xuICAgICAgICB3LnNwcml0ZS5zZXRSb3RhdGlvbihmYWNpbmdJbmRleFRvUmFkaWFucyh3LmZhY2luZykpO1xuICAgICAgICB3LnNwcml0ZS5zZXRTY2FsZSgodGhpcy5oZXhTaXplICogMS40OCkgLyAyNTYpO1xuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBpZiAoZS5zcHJpdGUpIHtcbiAgICAgICAgY29uc3QgcyA9XG4gICAgICAgICAgZS5raW5kID09PSAncmlkZXInXG4gICAgICAgICAgICA/ICh0aGlzLmhleFNpemUgKiAxLjI1KSAvIDI1NlxuICAgICAgICAgICAgOiBlLmtpbmQgPT09ICdrbmlnaHQnXG4gICAgICAgICAgICAgID8gKHRoaXMuaGV4U2l6ZSAqIDEuMDUpIC8gMjU2XG4gICAgICAgICAgICAgIDogKHRoaXMuaGV4U2l6ZSAqIDAuOTIpIC8gMjU2O1xuICAgICAgICBlLnNwcml0ZS5zZXRTY2FsZShzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdUZXJyYWluU3RhdGljKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnRlcnJhaW5HZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgLy8gU3VidGxlIHdvb2RjdXQgZWxldmF0aW9uIGNvbnRvdXIgc2hhZGluZyAmIHNsb3BlIGhhdGNoaW5nIHJpbmdzXG4gICAgY29uc3QgcmluZ0NvbG9yczogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHtcbiAgICAgIGxvdzogMHhkY2M4OWQsXG4gICAgICBtaWQ6IDB4ZTZkMmE0LFxuICAgICAgaGlnaDogMHhmMWRjYTksXG4gICAgICBrZWVwOiAweGU4Yzc3YixcbiAgICB9O1xuXG4gICAgZm9yIChjb25zdCB0aWxlIG9mIHRoaXMudGlsZXMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHB0cyA9IGhleENvcm5lcnModGlsZS54LCB0aWxlLnksIHRoaXMuaGV4U2l6ZSAtIDEuMik7XG4gICAgICBjb25zdCBmaWxsID0gcmluZ0NvbG9yc1t0aWxlLmVsZXZhdGlvbl07XG4gICAgICBjb25zdCBhbHBoYSA9IHRpbGUuZWxldmF0aW9uID09PSAnbG93JyA/IDAuMzYgOiB0aWxlLmVsZXZhdGlvbiA9PT0gJ21pZCcgPyAwLjU2IDogMC43ODtcblxuICAgICAgZy5maWxsU3R5bGUoZmlsbCwgYWxwaGEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKHB0c1swXS54LCBwdHNbMF0ueSk7XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IDY7IGkrKykgZy5saW5lVG8ocHRzW2ldLngsIHB0c1tpXS55KTtcbiAgICAgIGcuY2xvc2VQYXRoKCk7XG4gICAgICBnLmZpbGxQYXRoKCk7XG5cbiAgICAgIC8vIFdvb2RjdXQgaW5rIGhleCBib3JkZXJcbiAgICAgIGNvbnN0IHN0cm9rZUFscGhhID0gdGlsZS5lbGV2YXRpb24gPT09ICdoaWdoJyA/IDAuNjUgOiB0aWxlLmVsZXZhdGlvbiA9PT0gJ21pZCcgPyAwLjQyIDogMC4yNTtcbiAgICAgIGNvbnN0IGxpbmVXID0gdGlsZS5lbGV2YXRpb24gPT09ICdoaWdoJyA/IDEuOCA6IDEuMTtcbiAgICAgIGcubGluZVN0eWxlKGxpbmVXLCAweDJiMWUxMiwgc3Ryb2tlQWxwaGEpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIFdvb2RjdXQgc2xvcGUgaGF0Y2ggdGlja3Mgb24gbWlkLXNsb3BlIGFuZCBoaWdoLWdyb3VuZCBlZGdlc1xuICAgICAgaWYgKHRpbGUuZWxldmF0aW9uID09PSAnaGlnaCcgfHwgdGlsZS5lbGV2YXRpb24gPT09ICdtaWQnKSB7XG4gICAgICAgIGNvbnN0IGlubmVyUHRzID0gaGV4Q29ybmVycyh0aWxlLngsIHRpbGUueSwgdGhpcy5oZXhTaXplICogMC44NCk7XG4gICAgICAgIGcubGluZVN0eWxlKDEsIDB4NmI0YTI2LCB0aWxlLmVsZXZhdGlvbiA9PT0gJ2hpZ2gnID8gMC4zMiA6IDAuMTgpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhpbm5lclB0c1swXS54LCBpbm5lclB0c1swXS55KTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCA2OyBpKyspIGcubGluZVRvKGlubmVyUHRzW2ldLngsIGlubmVyUHRzW2ldLnkpO1xuICAgICAgICBnLmNsb3NlUGF0aCgpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEcmF3IG9yZ2FuaWMgd29vZGN1dCB0b3BvZ3JhcGhpYyBzbG9wZSByaW5ncyAoZGFzaGVkL2hhdGNoZWQgY29udG91ciBlbGxpcHNlcylcbiAgICBjb25zdCBjb250b3VyUmFkaWkgPSBbXG4gICAgICB7IHI6IHRoaXMuaGV4U2l6ZSAqIDQuMzUsIGNvbG9yOiAweDVjNDAyNCwgYWxwaGE6IDAuNDgsIHc6IDIuMiB9LCAvLyBIaWdoLWdyb3VuZCBoaWxsdG9wIHJpbVxuICAgICAgeyByOiB0aGlzLmhleFNpemUgKiA2LjA1LCBjb2xvcjogMHg2ZTUxMzIsIGFscGhhOiAwLjMyLCB3OiAxLjUgfSwgLy8gTWlkLXNsb3BlIGNvbnRvdXJcbiAgICBdO1xuICAgIGZvciAoY29uc3QgYyBvZiBjb250b3VyUmFkaWkpIHtcbiAgICAgIGcubGluZVN0eWxlKGMudywgYy5jb2xvciwgYy5hbHBoYSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZSh0aGlzLmJvYXJkQ3gsIHRoaXMuYm9hcmRDeSwgYy5yKTtcbiAgICAgIC8vIFNtYWxsIHdvb2RjdXQgc2xvcGUgaGFjaHVyZSB0aWNrcyByYWRpYXRpbmcgb3V0d2FyZCBmcm9tIHRoZSBoaWxsdG9wIGNvbnRvdXJcbiAgICAgIGNvbnN0IHRpY2tzID0gMzY7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRpY2tzOyBpKyspIHtcbiAgICAgICAgY29uc3QgYSA9IChpIC8gdGlja3MpICogTWF0aC5QSSAqIDI7XG4gICAgICAgIGNvbnN0IHgxID0gdGhpcy5ib2FyZEN4ICsgTWF0aC5jb3MoYSkgKiBjLnI7XG4gICAgICAgIGNvbnN0IHkxID0gdGhpcy5ib2FyZEN5ICsgTWF0aC5zaW4oYSkgKiBjLnI7XG4gICAgICAgIGNvbnN0IHgyID0gdGhpcy5ib2FyZEN4ICsgTWF0aC5jb3MoYSkgKiAoYy5yICsgNyk7XG4gICAgICAgIGNvbnN0IHkyID0gdGhpcy5ib2FyZEN5ICsgTWF0aC5zaW4oYSkgKiAoYy5yICsgNyk7XG4gICAgICAgIGcubGluZVN0eWxlKDEuMSwgYy5jb2xvciwgYy5hbHBoYSAqIDAuOCk7XG4gICAgICAgIGcubGluZUJldHdlZW4oeDEsIHkxLCB4MiwgeTIpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlSGV4Q2xpY2soa2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0aWxlID0gdGhpcy50aWxlcy5nZXQoa2V5KTtcbiAgICBpZiAoIXRpbGUpIHJldHVybjtcblxuICAgIC8vIDEuIElmIHdlIGFyZSBpbiByZWRlcGxveSBkZXN0aW5hdGlvbiBtb2RlXG4gICAgaWYgKHRoaXMuYWN0aXZlVG9vbCA9PT0gJ3JlZGVwbG95JyAmJiB0aGlzLnJlZGVwbG95U291cmNlS2V5KSB7XG4gICAgICBpZiAoa2V5ID09PSB0aGlzLnJlZGVwbG95U291cmNlS2V5KSB7XG4gICAgICAgIHRoaXMuYWN0aXZlVG9vbCA9ICdzZWxlY3QnO1xuICAgICAgICB0aGlzLnJlZGVwbG95U291cmNlS2V5ID0gbnVsbDtcbiAgICAgICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aWxlLmVsZXZhdGlvbiA9PT0gJ2tlZXAnIHx8IHRpbGUuaXNTcGF3biB8fCB0aGlzLndhZ29ucy5oYXMoa2V5KSkge1xuICAgICAgICB0aGlzLnVpLnNob3dUb2FzdCgnQ2hvb3NlIGFuIGVtcHR5IGhpbGx0b3Agb3Igc2xvcGUgaGV4IHRvIG1vdmUgdGhlIHdhZ29uLicpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLmV4ZWN1dGVSZWRlcGxveSh0aGlzLnJlZGVwbG95U291cmNlS2V5LCBrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDIuIFJlcGFpciB0b29sIGNsaWNrZWQgb24gYSB3YWdvblxuICAgIGlmICh0aGlzLmFjdGl2ZVRvb2wgPT09ICdyZXBhaXInKSB7XG4gICAgICBpZiAodGhpcy53YWdvbnMuaGFzKGtleSkpIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZEhleEtleSA9IGtleTtcbiAgICAgICAgdGhpcy5yZXBhaXJTZWxlY3RlZFdhZ29uKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnVpLnNob3dUb2FzdCgnVGFwIGEgZGFtYWdlZCB3YWdvbiB0byByZXBhaXIgaXQgKDE1IFRpbWJlcikuJyk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gMy4gQ2xpY2tpbmcgYW4gZXhpc3Rpbmcgd2Fnb24gc2VsZWN0cyBpdCAodW5sZXNzIHdlIGp1c3Qgd2FudCB0byBpbnNwZWN0L3JvdGF0ZSlcbiAgICBpZiAodGhpcy53YWdvbnMuaGFzKGtleSkpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRIZXhLZXkgPSBrZXk7XG4gICAgICBnYW1lQXVkaW8ucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDQuIFBsYWNpbmcgYSBuZXcgd2Fnb25cbiAgICBpZiAodGhpcy5hY3RpdmVUb29sID09PSAnY3Jvc3Nib3cnIHx8IHRoaXMuYWN0aXZlVG9vbCA9PT0gJ2Nhbm5vbicpIHtcbiAgICAgIGlmICh0aWxlLmVsZXZhdGlvbiA9PT0gJ2tlZXAnKSB7XG4gICAgICAgIHRoaXMudWkuc2hvd1RvYXN0KCdUaGUgSW5uZXIgS2VlcCBvY2N1cGllcyB0aGUgY2VudGVyIGhleC4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRpbGUuaXNTcGF3bikge1xuICAgICAgICB0aGlzLnVpLnNob3dUb2FzdCgnQ2Fubm90IHBsYWNlIHdhZ29ucyBvbiBvdXRlciBlbmVteSBhcHByb2FjaCBoZXhlcy4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5wbGFjZVdhZ29uKGtleSwgdGhpcy5hY3RpdmVUb29sKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyA1LiBFbXB0eSBoZXggaW4gc2VsZWN0IG1vZGUgZGVzZWxlY3RzXG4gICAgdGhpcy5zZWxlY3RlZEhleEtleSA9IG51bGw7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGF1dG9GYWNpbmdGb3JIZXgocTogbnVtYmVyLCByOiBudW1iZXIpOiBudW1iZXIge1xuICAgIC8vIEF1dG8tb3JpZW50IGZpcmluZyBhcmMgb3V0d2FyZCBhd2F5IGZyb20gdGhlIEtlZXAgKDAsMClcbiAgICBjb25zdCBwb3MgPSBheGlhbFRvUGl4ZWwocSwgciwgMSwgMCwgMCk7XG4gICAgY29uc3Qgb3V0QW5nbGUgPSBNYXRoLmF0YW4yKHBvcy55LCBwb3MueCk7XG4gICAgbGV0IGJlc3REaXIgPSAwO1xuICAgIGxldCBiZXN0RGlmZiA9IEluZmluaXR5O1xuICAgIGZvciAobGV0IGQgPSAwOyBkIDwgNjsgZCsrKSB7XG4gICAgICBjb25zdCByYWQgPSBmYWNpbmdJbmRleFRvUmFkaWFucyhkKTtcbiAgICAgIGNvbnN0IGRpZmYgPSBNYXRoLmFicyhNYXRoLmF0YW4yKE1hdGguc2luKG91dEFuZ2xlIC0gcmFkKSwgTWF0aC5jb3Mob3V0QW5nbGUgLSByYWQpKSk7XG4gICAgICBpZiAoZGlmZiA8IGJlc3REaWZmKSB7XG4gICAgICAgIGJlc3REaWZmID0gZGlmZjtcbiAgICAgICAgYmVzdERpciA9IGQ7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0RGlyO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGFjZVdhZ29uKGtleTogc3RyaW5nLCBraW5kOiBXYWdvbktpbmQpOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBXQUdPTl9DT05GSUdba2luZF07XG4gICAgaWYgKGtpbmQgPT09ICdjYW5ub24nICYmIHRoaXMud2F2ZSA8IDMpIHtcbiAgICAgIHRoaXMudWkuc2hvd1RvYXN0KCdIYW5kLUNhbm5vbiBXYWdvbnMgdW5sb2NrIG9uIFdhdmUgMyEnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3VwcGx5IDwgY2ZnLmNvc3QpIHtcbiAgICAgIHRoaXMudWkuc2hvd1RvYXN0KGBOZWVkICR7Y2ZnLmNvc3R9IFRpbWJlciBTdXBwbHkgdG8gYnVpbGQgYSAke2NmZy5uYW1lfS5gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgdGlsZSA9IHRoaXMudGlsZXMuZ2V0KGtleSk7XG4gICAgaWYgKCF0aWxlKSByZXR1cm47XG5cbiAgICB0aGlzLnN1cHBseSAtPSBjZmcuY29zdDtcbiAgICBjb25zdCBmYWNpbmcgPSB0aGlzLmF1dG9GYWNpbmdGb3JIZXgodGlsZS5xLCB0aWxlLnIpO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UodGlsZS54LCB0aWxlLnksIGtpbmQgPT09ICdjcm9zc2JvdycgPyAnd2Fnb25fY3Jvc3Nib3cnIDogJ3dhZ29uX2Nhbm5vbicpXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgxMCk7XG5cbiAgICBjb25zdCB3YWdvbjogV2Fnb25Vbml0ID0ge1xuICAgICAgaWQ6IGB3XyR7dGhpcy5uZXh0SWQrK31gLFxuICAgICAga2luZCxcbiAgICAgIHE6IHRpbGUucSxcbiAgICAgIHI6IHRpbGUucixcbiAgICAgIGhleEtleToga2V5LFxuICAgICAgZmFjaW5nLFxuICAgICAgaHA6IGNmZy5iYXNlSHAsXG4gICAgICBtYXhIcDogY2ZnLmJhc2VIcCxcbiAgICAgIGJhc2VNYXhIcDogY2ZnLmJhc2VIcCxcbiAgICAgIGNoYWluQ291bnQ6IDAsXG4gICAgICBjb29sZG93bjogMCxcbiAgICAgIGVsZXZhdGlvbjogdGlsZS5lbGV2YXRpb24sXG4gICAgICBzcHJpdGUsXG4gICAgfTtcblxuICAgIHRoaXMud2Fnb25zLnNldChrZXksIHdhZ29uKTtcbiAgICB0aGlzLnNlbGVjdGVkSGV4S2V5ID0ga2V5O1xuICAgIGNvbnN0IG5ld2x5Q2hhaW5lZCA9IHRoaXMucmVjb21wdXRlQ2hhaW5zKCk7XG4gICAgdGhpcy5zeW5jU3ByaXRlVHJhbnNmb3JtcygpO1xuICAgIHRoaXMucmVwYXRoQWxsRW5lbWllcygpO1xuXG4gICAgZ2FtZUF1ZGlvLnBsYXkoJ3dhZ29uX3BsYWNlJyk7XG4gICAgaWYgKG5ld2x5Q2hhaW5lZCkge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ2NoYWluX2xvY2snKTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQodGlsZS54LCB0aWxlLnkgLSAyNCwgJ0NoYWluZWQhICszNSUgSFAnLCAnIzJlNWQzNCcpO1xuICAgIH1cbiAgICBpZiAodGlsZS5lbGV2YXRpb24gPT09ICdoaWdoJykge1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh0aWxlLngsIHRpbGUueSAtIDgsICdIaWdoIEdyb3VuZCEgKzI1JSBSYW5nZScsICcjYjk3ZDE2Jyk7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdoaWdoX2dyb3VuZCcpO1xuICAgIH1cbiAgICBpZiAobmV3bHlDaGFpbmVkKSB7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdjaGFpbmluZycpO1xuICAgIH1cbiAgICBpZiAodGhpcy5jb3VudENyb3NzZmlyZUhleGVzKCkgPiAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdjcm9zc2ZpcmUnKTtcbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIGludGVyYWN0aXZlIHR1dG9yaWFsIHN0ZXBzXG4gICAgdGhpcy5hZHZhbmNlVHV0b3JpYWxPbkFjdGlvbigncGxhY2UnKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVjb21wdXRlQ2hhaW5zKCk6IGJvb2xlYW4ge1xuICAgIGxldCBhbnlDaGFpbmVkID0gZmFsc2U7XG4gICAgbGV0IHRvdGFsTGlua3MgPSAwO1xuICAgIGZvciAoY29uc3QgdyBvZiB0aGlzLndhZ29ucy52YWx1ZXMoKSkge1xuICAgICAgbGV0IGxpbmtzID0gMDtcbiAgICAgIGZvciAoY29uc3QgbiBvZiBoZXhOZWlnaGJvcnMody5xLCB3LnIpKSB7XG4gICAgICAgIGlmICh0aGlzLndhZ29ucy5oYXMoaGV4S2V5KG4ucSwgbi5yKSkpIGxpbmtzKys7XG4gICAgICB9XG4gICAgICBjb25zdCBwcmV2TGlua3MgPSB3LmNoYWluQ291bnQ7XG4gICAgICB3LmNoYWluQ291bnQgPSBsaW5rcztcbiAgICAgIHRvdGFsTGlua3MgKz0gbGlua3M7XG4gICAgICBpZiAobGlua3MgPiBwcmV2TGlua3MpIGFueUNoYWluZWQgPSB0cnVlO1xuXG4gICAgICAvLyBCb29zdCBtYXggSFAgYnkgKzM1JSBwZXIgY2hhaW4gbGluayAoY2FwcGVkIGF0IDIgbGlua3MgPSArNzAlKVxuICAgICAgY29uc3QgYm9udXNNdWx0ID0gMSArIE1hdGgubWluKDIsIGxpbmtzKSAqIDAuMzU7XG4gICAgICBjb25zdCBuZXdNYXggPSBNYXRoLnJvdW5kKHcuYmFzZU1heEhwICogYm9udXNNdWx0KTtcbiAgICAgIGNvbnN0IGhwUmF0aW8gPSB3Lm1heEhwID4gMCA/IHcuaHAgLyB3Lm1heEhwIDogMTtcbiAgICAgIHcubWF4SHAgPSBuZXdNYXg7XG4gICAgICB3LmhwID0gTWF0aC5taW4obmV3TWF4LCBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKG5ld01heCAqIGhwUmF0aW8pKSk7XG4gICAgfVxuICAgIGNvbnN0IHVuaXF1ZUxpbmtzID0gTWF0aC5mbG9vcih0b3RhbExpbmtzIC8gMik7XG4gICAgaWYgKHVuaXF1ZUxpbmtzID4gdGhpcy5zdGF0cy5tYXhDaGFpbkxpbmtzKSB7XG4gICAgICB0aGlzLnN0YXRzLm1heENoYWluTGlua3MgPSB1bmlxdWVMaW5rcztcbiAgICB9XG4gICAgcmV0dXJuIGFueUNoYWluZWQ7XG4gIH1cblxuICBwdWJsaWMgcm90YXRlU2VsZWN0ZWRXYWdvbihkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNlbGVjdGVkSGV4S2V5KSByZXR1cm47XG4gICAgY29uc3QgdyA9IHRoaXMud2Fnb25zLmdldCh0aGlzLnNlbGVjdGVkSGV4S2V5KTtcbiAgICBpZiAoIXcpIHJldHVybjtcbiAgICB3LmZhY2luZyA9ICgoKHcuZmFjaW5nICsgZGVsdGEpICUgNikgKyA2KSAlIDY7XG4gICAgdGhpcy5zeW5jU3ByaXRlVHJhbnNmb3JtcygpO1xuICAgIGlmICh0aGlzLmNvdW50Q3Jvc3NmaXJlSGV4ZXMoKSA+IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ2Nyb3NzZmlyZScpO1xuICAgIH1cbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBiZWdpblJlZGVwbG95U2VsZWN0ZWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNlbGVjdGVkSGV4S2V5KSByZXR1cm47XG4gICAgaWYgKHRoaXMucGhhc2UgPT09ICdjb21iYXQnICYmIHRoaXMuc3VwcGx5IDwgMTUpIHtcbiAgICAgIHRoaXMudWkuc2hvd1RvYXN0KCdOZWVkIDE1IFRpbWJlciBmb3IgcmFwaWQgY29tYmF0IHJlZGVwbG95bWVudCEnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5yZWRlcGxveVNvdXJjZUtleSA9IHRoaXMuc2VsZWN0ZWRIZXhLZXk7XG4gICAgdGhpcy5hY3RpdmVUb29sID0gJ3JlZGVwbG95JztcbiAgICB0aGlzLnVpLnNob3dUb2FzdCgnVGFwIGFueSBlbXB0eSBoZXggdG8gcmVsb2NhdGUgdGhpcyB3YWdvbi4nKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZVJlZGVwbG95KGZyb21LZXk6IHN0cmluZywgdG9LZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLndhZ29ucy5nZXQoZnJvbUtleSk7XG4gICAgY29uc3QgZGVzdFRpbGUgPSB0aGlzLnRpbGVzLmdldCh0b0tleSk7XG4gICAgaWYgKCF3IHx8ICFkZXN0VGlsZSkgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMucGhhc2UgPT09ICdjb21iYXQnKSB7XG4gICAgICBpZiAodGhpcy5zdXBwbHkgPCAxNSkgcmV0dXJuO1xuICAgICAgdGhpcy5zdXBwbHkgLT0gMTU7XG4gICAgfVxuXG4gICAgdGhpcy53YWdvbnMuZGVsZXRlKGZyb21LZXkpO1xuICAgIHcucSA9IGRlc3RUaWxlLnE7XG4gICAgdy5yID0gZGVzdFRpbGUucjtcbiAgICB3LmhleEtleSA9IHRvS2V5O1xuICAgIHcuZWxldmF0aW9uID0gZGVzdFRpbGUuZWxldmF0aW9uO1xuICAgIHcuZmFjaW5nID0gdGhpcy5hdXRvRmFjaW5nRm9ySGV4KGRlc3RUaWxlLnEsIGRlc3RUaWxlLnIpO1xuICAgIHRoaXMud2Fnb25zLnNldCh0b0tleSwgdyk7XG5cbiAgICB0aGlzLnNlbGVjdGVkSGV4S2V5ID0gdG9LZXk7XG4gICAgdGhpcy5yZWRlcGxveVNvdXJjZUtleSA9IG51bGw7XG4gICAgdGhpcy5hY3RpdmVUb29sID0gJ3NlbGVjdCc7XG5cbiAgICBjb25zdCBjaGFpbmVkID0gdGhpcy5yZWNvbXB1dGVDaGFpbnMoKTtcbiAgICB0aGlzLnN5bmNTcHJpdGVUcmFuc2Zvcm1zKCk7XG4gICAgdGhpcy5yZXBhdGhBbGxFbmVtaWVzKCk7XG4gICAgZ2FtZUF1ZGlvLnBsYXkoJ3dhZ29uX3BsYWNlJyk7XG4gICAgaWYgKGNoYWluZWQpIGdhbWVBdWRpby5wbGF5KCdjaGFpbl9sb2NrJyk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChkZXN0VGlsZS54LCBkZXN0VGlsZS55IC0gMTgsICdSZWRlcGxveWVkIScsICcjNDcyYjE0Jyk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwdWJsaWMgcmVwYWlyU2VsZWN0ZWRXYWdvbigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2VsZWN0ZWRIZXhLZXkpIHJldHVybjtcbiAgICBjb25zdCB3ID0gdGhpcy53YWdvbnMuZ2V0KHRoaXMuc2VsZWN0ZWRIZXhLZXkpO1xuICAgIGlmICghdykgcmV0dXJuO1xuICAgIGlmICh3LmhwID49IHcubWF4SHAgLSAxKSB7XG4gICAgICB0aGlzLnVpLnNob3dUb2FzdCgnVGhpcyB3YWdvbiBpcyBhbHJlYWR5IGF0IGZ1bGwgc3RydWN0dXJhbCBpbnRlZ3JpdHkuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLnN1cHBseSA8IDE1KSB7XG4gICAgICB0aGlzLnVpLnNob3dUb2FzdCgnTmVlZCAxNSBUaW1iZXIgU3VwcGx5IHRvIHJlcGFpci4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdXBwbHkgLT0gMTU7XG4gICAgdy5ocCA9IHcubWF4SHA7XG4gICAgZ2FtZUF1ZGlvLnBsYXkoJ3JlcGFpcl9oYW1tZXInKTtcbiAgICBjb25zdCB0aWxlID0gdGhpcy50aWxlcy5nZXQody5oZXhLZXkpO1xuICAgIGlmICh0aWxlKSB7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHRpbGUueCwgdGlsZS55IC0gMjAsICdSZXBhaXJlZCEnLCAnIzJlNWQzNCcpO1xuICAgICAgdGhpcy5zcGF3blNtb2tlKHRpbGUueCwgdGlsZS55LCAweGQ4YTg0OCwgOCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHVibGljIHNhbHZhZ2VTZWxlY3RlZFdhZ29uKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zZWxlY3RlZEhleEtleSkgcmV0dXJuO1xuICAgIGNvbnN0IHcgPSB0aGlzLndhZ29ucy5nZXQodGhpcy5zZWxlY3RlZEhleEtleSk7XG4gICAgaWYgKCF3KSByZXR1cm47XG4gICAgY29uc3QgcmVmdW5kID0gTWF0aC5yb3VuZChXQUdPTl9DT05GSUdbdy5raW5kXS5jb3N0ICogMC42NSk7XG4gICAgdGhpcy5zdXBwbHkgKz0gcmVmdW5kO1xuICAgIHcuc3ByaXRlPy5kZXN0cm95KCk7XG4gICAgdGhpcy53YWdvbnMuZGVsZXRlKHRoaXMuc2VsZWN0ZWRIZXhLZXkpO1xuICAgIHRoaXMuc2VsZWN0ZWRIZXhLZXkgPSBudWxsO1xuICAgIHRoaXMucmVkZXBsb3lTb3VyY2VLZXkgPSBudWxsO1xuICAgIHRoaXMucmVjb21wdXRlQ2hhaW5zKCk7XG4gICAgdGhpcy5yZXBhdGhBbGxFbmVtaWVzKCk7XG4gICAgdGhpcy51aS5zaG93VG9hc3QoYFNhbHZhZ2VkIHdhZ29uIGZvciArJHtyZWZ1bmR9IFRpbWJlci5gKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRUb29sKHRvb2w6IFRvb2xNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVUb29sID0gdG9vbDtcbiAgICBpZiAodG9vbCAhPT0gJ3JlZGVwbG95JykgdGhpcy5yZWRlcGxveVNvdXJjZUtleSA9IG51bGw7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlQXJjcygpOiB2b2lkIHtcbiAgICB0aGlzLnNob3dBcmNzID0gIXRoaXMuc2hvd0FyY3M7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwdWJsaWMgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnVpLnNob3dUdXRvcmlhbChudWxsLCBUVVRPUklBTF9TVEVQUy5sZW5ndGgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlVHV0b3JpYWxPbkFjdGlvbihhY3Rpb246ICdwbGFjZScgfCAnc3RhcnRfd2F2ZScpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudHV0b3JpYWxBY3RpdmUpIHJldHVybjtcbiAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbdGhpcy50dXRvcmlhbFN0ZXBJbmRleF07XG4gICAgaWYgKCFzdGVwKSByZXR1cm47XG5cbiAgICBpZiAoc3RlcC5yZXF1aXJlZEFjdGlvbiA9PT0gJ3BsYWNlX2ZpcnN0JyAmJiBhY3Rpb24gPT09ICdwbGFjZScgJiYgdGhpcy53YWdvbnMuc2l6ZSA+PSAxKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID0gMTtcbiAgICAgIHRoaXMudWkuc2hvd1R1dG9yaWFsKFRVVE9SSUFMX1NURVBTWzFdLCBUVVRPUklBTF9TVEVQUy5sZW5ndGgpO1xuICAgIH0gZWxzZSBpZiAoc3RlcC5yZXF1aXJlZEFjdGlvbiA9PT0gJ2NoYWluX3NlY29uZCcgJiYgYWN0aW9uID09PSAncGxhY2UnICYmIHRoaXMud2Fnb25zLnNpemUgPj0gMikge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9IDI7XG4gICAgICB0aGlzLnVpLnNob3dUdXRvcmlhbChUVVRPUklBTF9TVEVQU1syXSwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoKTtcbiAgICB9IGVsc2UgaWYgKHN0ZXAucmVxdWlyZWRBY3Rpb24gPT09ICdzdGFydF93YXZlJyAmJiBhY3Rpb24gPT09ICdzdGFydF93YXZlJykge1xuICAgICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgICAgdGhpcy51aS5zaG93VHV0b3JpYWwobnVsbCwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJDb25jZXB0KGlkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zaG93bkNvbmNlcHRzLmhhcyhpZCkgfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuc2hvd25Db25jZXB0cy5hZGQoaWQpO1xuICAgIGlmICh0aGlzLnBhdXNlZEJ5TW9kYWwpIHtcbiAgICAgIHRoaXMuY29uY2VwdFF1ZXVlLnB1c2goaWQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnVpLnNob3dDb25jZXB0KGlkKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0TW9kYWxPcGVuKG9wZW46IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZEJ5TW9kYWwgPSBvcGVuO1xuICAgIGlmICghb3BlbiAmJiB0aGlzLmNvbmNlcHRRdWV1ZS5sZW5ndGggPiAwICYmIHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIGNvbnN0IG5leHQgPSB0aGlzLmNvbmNlcHRRdWV1ZS5zaGlmdCgpITtcbiAgICAgIHRoaXMudWkuc2hvd0NvbmNlcHQobmV4dCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0YXJ0V2F2ZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBoYXNlICE9PSAnYnVpbGQnKSByZXR1cm47XG4gICAgY29uc3QgZGVmID0gV0FWRVNbdGhpcy53YXZlIC0gMV07XG4gICAgaWYgKCFkZWYpIHJldHVybjtcblxuICAgIHRoaXMucGhhc2UgPSAnY29tYmF0JztcbiAgICB0aGlzLndhdmVFbGFwc2VkID0gMDtcbiAgICB0aGlzLnNwYXduUXVldWUgPSBbXTtcblxuICAgIGZvciAoY29uc3QgZ3JwIG9mIGRlZi5ncm91cHMpIHtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZ3JwLmNvdW50OyBpKyspIHtcbiAgICAgICAgdGhpcy5zcGF3blF1ZXVlLnB1c2goe1xuICAgICAgICAgIHRpbWU6IGdycC5kZWxheSArIGkgKiBncnAuaW50ZXJ2YWwsXG4gICAgICAgICAga2luZDogZ3JwLmtpbmQsXG4gICAgICAgICAgc3Bhd25JbmRleDogZ3JwLnNwYXduSW5kZXgsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnNwYXduUXVldWUuc29ydCgoYSwgYikgPT4gYS50aW1lIC0gYi50aW1lKTtcblxuICAgIGdhbWVBdWRpby5wbGF5KCdob3JuX2NoYXJnZScsIHsgdm9sdW1lOiAwLjUgfSk7XG4gICAgdGhpcy51aS5zaG93VG9hc3QoYFdhdmUgJHtkZWYud2F2ZU51bWJlcn06ICR7ZGVmLnRpdGxlfWApO1xuICAgIHRoaXMuYWR2YW5jZVR1dG9yaWFsT25BY3Rpb24oJ3N0YXJ0X3dhdmUnKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyQ291bnRlckF0dGFjaygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5waGFzZSAhPT0gJ2NvbWJhdCcgfHwgdGhpcy5jb3VudGVyQ2hhcmdlIDwgMTAwKSByZXR1cm47XG4gICAgdGhpcy5jb3VudGVyQ2hhcmdlID0gMDtcbiAgICB0aGlzLnNob2Nrd2F2ZVJhZGl1cyA9IHRoaXMuaGV4U2l6ZSAqIDAuNjtcbiAgICB0aGlzLnNob2Nrd2F2ZUFscGhhID0gMS4wO1xuICAgIGdhbWVBdWRpby5wbGF5KCdob3JuX2NoYXJnZScsIHsgdm9sdW1lOiAwLjg1IH0pO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQodGhpcy5ib2FyZEN4LCB0aGlzLmJvYXJkQ3kgLSAzNCwgJ0NPVU5URVItQVRUQUNLIScsICcjOWUyYTI0Jyk7XG5cbiAgICAvLyBEYW1hZ2UgJiBwdXNoIGJhY2sgYWxsIGVuZW1pZXNcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBjb25zdCBkeCA9IGUueCAtIHRoaXMuYm9hcmRDeDtcbiAgICAgIGNvbnN0IGR5ID0gZS55IC0gdGhpcy5ib2FyZEN5O1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGgubWF4KDEsIE1hdGguaHlwb3QoZHgsIGR5KSk7XG4gICAgICBjb25zdCBwdXNoID0gdGhpcy5oZXhTaXplICogMS40O1xuICAgICAgZS54ICs9IChkeCAvIGRpc3QpICogcHVzaDtcbiAgICAgIGUueSArPSAoZHkgLyBkaXN0KSAqIHB1c2g7XG4gICAgICBlLmhwIC09IDQyO1xuICAgICAgZS5zbG93VGltZXIgPSBNYXRoLm1heChlLnNsb3dUaW1lciwgMi4wKTtcbiAgICAgIHRoaXMuc3Bhd25TbW9rZShlLngsIGUueSwgMHhlOWI0NDQsIDUpO1xuICAgIH1cblxuICAgIC8vIFJhbGx5IGNoYWluZWQgd2Fnb25zICgrMjUlIEhQKVxuICAgIGZvciAoY29uc3QgdyBvZiB0aGlzLndhZ29ucy52YWx1ZXMoKSkge1xuICAgICAgaWYgKHcuY2hhaW5Db3VudCA+IDApIHtcbiAgICAgICAgdy5ocCA9IE1hdGgubWluKHcubWF4SHAsIHcuaHAgKyBNYXRoLnJvdW5kKHcubWF4SHAgKiAwLjI1KSk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMucmVwYXRoQWxsRW5lbWllcygpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRXYWdvblJhbmdlUHgodzogV2Fnb25Vbml0KTogbnVtYmVyIHtcbiAgICBjb25zdCBiYXNlID0gV0FHT05fQ09ORklHW3cua2luZF0ucmFuZ2VIZXhlcyAqIHRoaXMuaGV4U2l6ZSAqIDEuNzU7XG4gICAgcmV0dXJuIHcuZWxldmF0aW9uID09PSAnaGlnaCcgPyBiYXNlICogMS4yNSA6IHcuZWxldmF0aW9uID09PSAnbWlkJyA/IGJhc2UgKiAxLjA4IDogYmFzZTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0V2Fnb25EYW1hZ2UodzogV2Fnb25Vbml0KTogbnVtYmVyIHtcbiAgICBjb25zdCBiYXNlID0gV0FHT05fQ09ORklHW3cua2luZF0uZGFtYWdlO1xuICAgIHJldHVybiB3LmVsZXZhdGlvbiA9PT0gJ2hpZ2gnID8gTWF0aC5yb3VuZChiYXNlICogMS4yKSA6IGJhc2U7XG4gIH1cblxuICBwcml2YXRlIGNvdW50Q3Jvc3NmaXJlSGV4ZXMoKTogbnVtYmVyIHtcbiAgICBsZXQgY291bnQgPSAwO1xuICAgIGZvciAoY29uc3QgdGlsZSBvZiB0aGlzLnRpbGVzLnZhbHVlcygpKSB7XG4gICAgICBpZiAodGhpcy5nZXRDb3ZlcmFnZUNvdW50QXQodGlsZS54LCB0aWxlLnkpID49IDIpIGNvdW50Kys7XG4gICAgfVxuICAgIHJldHVybiBjb3VudDtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Q292ZXJhZ2VDb3VudEF0KHg6IG51bWJlciwgeTogbnVtYmVyKTogbnVtYmVyIHtcbiAgICBsZXQgY292ID0gMDtcbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53YWdvbnMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHd0ID0gdGhpcy50aWxlcy5nZXQody5oZXhLZXkpO1xuICAgICAgaWYgKCF3dCkgY29udGludWU7XG4gICAgICBjb25zdCBoYWxmQXJjID0gUGhhc2VyLk1hdGguRGVnVG9SYWQoV0FHT05fQ09ORklHW3cua2luZF0uaGFsZkFyY0RlZyk7XG4gICAgICBpZiAoaXNQb2ludEluQ29uZSh3dC54LCB3dC55LCBmYWNpbmdJbmRleFRvUmFkaWFucyh3LmZhY2luZyksIGhhbGZBcmMsIHRoaXMuZ2V0V2Fnb25SYW5nZVB4KHcpLCB4LCB5KSkge1xuICAgICAgICBjb3YrKztcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGNvdjtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25FbmVteShraW5kOiBFbmVteUtpbmQsIHNwYXduSW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNwYXduVGlsZSA9IEFycmF5LmZyb20odGhpcy50aWxlcy52YWx1ZXMoKSkuZmluZCgodCkgPT4gdC5zcGF3bkRpciA9PT0gc3Bhd25JbmRleCk7XG4gICAgaWYgKCFzcGF3blRpbGUpIHJldHVybjtcbiAgICBjb25zdCBjZmcgPSBFTkVNWV9DT05GSUdba2luZF07XG4gICAgY29uc3QgdGV4ID0ga2luZCA9PT0gJ2Zvb3QnID8gJ2VuZW15X2Zvb3QnIDoga2luZCA9PT0gJ3JpZGVyJyA/ICdlbmVteV9yaWRlcicgOiAnZW5lbXlfa25pZ2h0JztcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShzcGF3blRpbGUueCwgc3Bhd25UaWxlLnksIHRleCkuc2V0T3JpZ2luKDAuNSkuc2V0RGVwdGgoMTIpO1xuXG4gICAgY29uc3QgYmxvY2tlZCA9IG5ldyBTZXQodGhpcy53YWdvbnMua2V5cygpKTtcbiAgICBjb25zdCBwYXRoID0gZmluZEhleFBhdGgodGhpcy50aWxlcywgYmxvY2tlZCwgeyBxOiBzcGF3blRpbGUucSwgcjogc3Bhd25UaWxlLnIgfSwgeyBxOiAwLCByOiAwIH0pO1xuXG4gICAgY29uc3QgZW5lbXk6IEVuZW15VW5pdCA9IHtcbiAgICAgIGlkOiBgZV8ke3RoaXMubmV4dElkKyt9YCxcbiAgICAgIGtpbmQsXG4gICAgICB4OiBzcGF3blRpbGUueCxcbiAgICAgIHk6IHNwYXduVGlsZS55LFxuICAgICAgcTogc3Bhd25UaWxlLnEsXG4gICAgICByOiBzcGF3blRpbGUucixcbiAgICAgIGhwOiBjZmcuaHAsXG4gICAgICBtYXhIcDogY2ZnLmhwLFxuICAgICAgc3BlZWQ6IGNmZy5zcGVlZCxcbiAgICAgIGFybW9yOiBjZmcuYXJtb3IsXG4gICAgICBkYW1hZ2U6IGNmZy5kYW1hZ2UsXG4gICAgICBhdHRhY2tDb29sZG93bjogMCxcbiAgICAgIHNsb3dUaW1lcjogMCxcbiAgICAgIHJld2FyZDogY2ZnLnJld2FyZCxcbiAgICAgIHBhdGgsXG4gICAgICBwYXRoSW5kZXg6IDEsXG4gICAgICBhbmdsZTogTWF0aC5hdGFuMih0aGlzLmJvYXJkQ3kgLSBzcGF3blRpbGUueSwgdGhpcy5ib2FyZEN4IC0gc3Bhd25UaWxlLngpLFxuICAgICAgc3ByaXRlLFxuICAgIH07XG4gICAgdGhpcy5lbmVtaWVzLnB1c2goZW5lbXkpO1xuICAgIHRoaXMuc3luY1Nwcml0ZVRyYW5zZm9ybXMoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVwYXRoQWxsRW5lbWllcygpOiB2b2lkIHtcbiAgICBjb25zdCBibG9ja2VkID0gbmV3IFNldCh0aGlzLndhZ29ucy5rZXlzKCkpO1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGNvbnN0IGN1ciA9IHBpeGVsVG9BeGlhbChlLngsIGUueSwgdGhpcy5oZXhTaXplLCB0aGlzLmJvYXJkQ3gsIHRoaXMuYm9hcmRDeSk7XG4gICAgICBjb25zdCBjayA9IGhleEtleShjdXIucSwgY3VyLnIpO1xuICAgICAgY29uc3Qgc3RhcnQgPSB0aGlzLnRpbGVzLmhhcyhjaykgPyBjdXIgOiB7IHE6IGUucSwgcjogZS5yIH07XG4gICAgICBlLnBhdGggPSBmaW5kSGV4UGF0aCh0aGlzLnRpbGVzLCBibG9ja2VkLCBzdGFydCwgeyBxOiAwLCByOiAwIH0pO1xuICAgICAgZS5wYXRoSW5kZXggPSBNYXRoLm1pbigxLCBlLnBhdGgubGVuZ3RoIC0gMSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmFuaW1UaW1lICs9IGR0O1xuXG4gICAgLy8gVXBkYXRlIHNob2Nrd2F2ZSAmIHNtb2tlIHZpc3VhbCBqdWljZSBldmVuIGJldHdlZW4gd2F2ZXNcbiAgICBpZiAodGhpcy5zaG9ja3dhdmVBbHBoYSA+IDApIHtcbiAgICAgIHRoaXMuc2hvY2t3YXZlUmFkaXVzICs9IHRoaXMuaGV4U2l6ZSAqIDkgKiBkdDtcbiAgICAgIHRoaXMuc2hvY2t3YXZlQWxwaGEgPSBNYXRoLm1heCgwLCB0aGlzLnNob2Nrd2F2ZUFscGhhIC0gZHQgKiAxLjQpO1xuICAgIH1cbiAgICB0aGlzLnVwZGF0ZVBhcnRpY2xlc0FuZExhYmVscyhkdCk7XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWRCeU1vZGFsICYmICF0aGlzLm1hbnVhbFBhdXNlZCAmJiB0aGlzLnBoYXNlID09PSAnY29tYmF0Jykge1xuICAgICAgdGhpcy5zdGVwQ29tYmF0KGR0KTtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlckR5bmFtaWNPdmVybGF5cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwQ29tYmF0KGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLndhdmVFbGFwc2VkICs9IGR0O1xuXG4gICAgLy8gMS4gU3Bhd24gZW5lbWllc1xuICAgIHdoaWxlICh0aGlzLnNwYXduUXVldWUubGVuZ3RoID4gMCAmJiB0aGlzLnNwYXduUXVldWVbMF0udGltZSA8PSB0aGlzLndhdmVFbGFwc2VkKSB7XG4gICAgICBjb25zdCBzID0gdGhpcy5zcGF3blF1ZXVlLnNoaWZ0KCkhO1xuICAgICAgdGhpcy5zcGF3bkVuZW15KHMua2luZCwgcy5zcGF3bkluZGV4KTtcbiAgICB9XG5cbiAgICAvLyAyLiBXYWdvbiBmaXJpbmdcbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53YWdvbnMudmFsdWVzKCkpIHtcbiAgICAgIHcuY29vbGRvd24gPSBNYXRoLm1heCgwLCB3LmNvb2xkb3duIC0gZHQpO1xuICAgICAgaWYgKHcuY29vbGRvd24gPiAwKSBjb250aW51ZTtcblxuICAgICAgY29uc3Qgd3QgPSB0aGlzLnRpbGVzLmdldCh3LmhleEtleSk7XG4gICAgICBpZiAoIXd0KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGNmZyA9IFdBR09OX0NPTkZJR1t3LmtpbmRdO1xuICAgICAgY29uc3QgcmFuZ2VQeCA9IHRoaXMuZ2V0V2Fnb25SYW5nZVB4KHcpO1xuICAgICAgY29uc3QgaGFsZkFyYyA9IFBoYXNlci5NYXRoLkRlZ1RvUmFkKGNmZy5oYWxmQXJjRGVnKTtcbiAgICAgIGNvbnN0IGZhY2luZ1JhZCA9IGZhY2luZ0luZGV4VG9SYWRpYW5zKHcuZmFjaW5nKTtcblxuICAgICAgLy8gUGljayBjbG9zZXN0IGVuZW15IHRvIHRoZSBLZWVwIGluc2lkZSB0aGlzIHdhZ29uJ3MgZmlyaW5nIGFyY1xuICAgICAgbGV0IGJlc3RUYXJnZXQ6IEVuZW15VW5pdCB8IG51bGwgPSBudWxsO1xuICAgICAgbGV0IGJlc3RLZWVwRGlzdCA9IEluZmluaXR5O1xuICAgICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZW5lbWllcykge1xuICAgICAgICBpZiAoZS5ocCA8PSAwKSBjb250aW51ZTtcbiAgICAgICAgaWYgKCFpc1BvaW50SW5Db25lKHd0LngsIHd0LnksIGZhY2luZ1JhZCwgaGFsZkFyYywgcmFuZ2VQeCwgZS54LCBlLnkpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3Qga2QgPSBNYXRoLmh5cG90KGUueCAtIHRoaXMuYm9hcmRDeCwgZS55IC0gdGhpcy5ib2FyZEN5KTtcbiAgICAgICAgaWYgKGtkIDwgYmVzdEtlZXBEaXN0KSB7XG4gICAgICAgICAgYmVzdEtlZXBEaXN0ID0ga2Q7XG4gICAgICAgICAgYmVzdFRhcmdldCA9IGU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGJlc3RUYXJnZXQpIHtcbiAgICAgICAgdy5jb29sZG93biA9IGNmZy5maXJlSW50ZXJ2YWw7XG4gICAgICAgIGNvbnN0IGNvdiA9IHRoaXMuZ2V0Q292ZXJhZ2VDb3VudEF0KGJlc3RUYXJnZXQueCwgYmVzdFRhcmdldC55KTtcbiAgICAgICAgY29uc3QgaXNDcm9zc2ZpcmUgPSBjb3YgPj0gMjtcbiAgICAgICAgY29uc3QgYmFzZURtZyA9IHRoaXMuZ2V0V2Fnb25EYW1hZ2Uodyk7XG4gICAgICAgIGNvbnN0IGZpbmFsRG1nID0gaXNDcm9zc2ZpcmUgPyBNYXRoLnJvdW5kKGJhc2VEbWcgKiAxLjMpIDogYmFzZURtZztcblxuICAgICAgICBpZiAody5lbGV2YXRpb24gPT09ICdoaWdoJykgdGhpcy5zdGF0cy5oaWdoR3JvdW5kU2hvdHMrKztcblxuICAgICAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKGJlc3RUYXJnZXQueSAtIHd0LnksIGJlc3RUYXJnZXQueCAtIHd0LngpO1xuICAgICAgICBjb25zdCBzcGVlZCA9IHcua2luZCA9PT0gJ2Nhbm5vbicgPyA0MjAgOiA1MjA7XG4gICAgICAgIHRoaXMucHJvamVjdGlsZXMucHVzaCh7XG4gICAgICAgICAgaWQ6IGBwXyR7dGhpcy5uZXh0SWQrK31gLFxuICAgICAgICAgIGtpbmQ6IHcua2luZCxcbiAgICAgICAgICB4OiB3dC54ICsgTWF0aC5jb3MoYW5nKSAqICh0aGlzLmhleFNpemUgKiAwLjQ1KSxcbiAgICAgICAgICB5OiB3dC55ICsgTWF0aC5zaW4oYW5nKSAqICh0aGlzLmhleFNpemUgKiAwLjQ1KSxcbiAgICAgICAgICB2eDogTWF0aC5jb3MoYW5nKSAqIHNwZWVkLFxuICAgICAgICAgIHZ5OiBNYXRoLnNpbihhbmcpICogc3BlZWQsXG4gICAgICAgICAgdGFyZ2V0SWQ6IGJlc3RUYXJnZXQuaWQsXG4gICAgICAgICAgZGFtYWdlOiBmaW5hbERtZyxcbiAgICAgICAgICBhcm1vclBpZXJjaW5nOiBjZmcuYXJtb3JQaWVyY2luZyxcbiAgICAgICAgICBpc0Nyb3NzZmlyZSxcbiAgICAgICAgICBsaWZlOiAxLjIsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGlmICh3LmtpbmQgPT09ICdjYW5ub24nKSB7XG4gICAgICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ2Nhbm5vbl9maXJlJywgeyB2b2x1bWU6IDAuNzIgfSk7XG4gICAgICAgICAgdGhpcy5zcGF3blNtb2tlKFxuICAgICAgICAgICAgd3QueCArIE1hdGguY29zKGFuZykgKiAodGhpcy5oZXhTaXplICogMC42KSxcbiAgICAgICAgICAgIHd0LnkgKyBNYXRoLnNpbihhbmcpICogKHRoaXMuaGV4U2l6ZSAqIDAuNiksXG4gICAgICAgICAgICAweDRhNDY0MCxcbiAgICAgICAgICAgIDZcbiAgICAgICAgICApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5KCdjcm9zc2Jvd19maXJlJywgeyB2b2x1bWU6IDAuNDggfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBQcm9qZWN0aWxlc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnByb2plY3RpbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wcm9qZWN0aWxlc1tpXTtcbiAgICAgIHAubGlmZSAtPSBkdDtcbiAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnkgKz0gcC52eSAqIGR0O1xuXG4gICAgICBsZXQgaGl0ID0gZmFsc2U7XG4gICAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICAgIGlmIChlLmhwIDw9IDApIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChlLnggLSBwLngsIGUueSAtIHAueSk7XG4gICAgICAgIGlmIChkaXN0IDw9IHRoaXMuaGV4U2l6ZSAqIDAuNDIpIHtcbiAgICAgICAgICBoaXQgPSB0cnVlO1xuICAgICAgICAgIGNvbnN0IGFybW9yTXVsdCA9IHAuYXJtb3JQaWVyY2luZyA/IDEuMCA6IDEuMCAtIGUuYXJtb3I7XG4gICAgICAgICAgY29uc3QgZG1nID0gTWF0aC5tYXgoNCwgTWF0aC5yb3VuZChwLmRhbWFnZSAqIGFybW9yTXVsdCkpO1xuICAgICAgICAgIGUuaHAgLT0gZG1nO1xuXG4gICAgICAgICAgaWYgKHAua2luZCA9PT0gJ2Nyb3NzYm93Jykge1xuICAgICAgICAgICAgZS5zbG93VGltZXIgPSBNYXRoLm1heChlLnNsb3dUaW1lciwgV0FHT05fQ09ORklHLmNyb3NzYm93LnNsb3dEdXJhdGlvbik7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIEtub2NrYmFjayBmcm9tIGhhbmQgY2Fubm9uXG4gICAgICAgICAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmh5cG90KHAudngsIHAudnkpKTtcbiAgICAgICAgICAgIGUueCArPSAocC52eCAvIGxlbikgKiAxMDtcbiAgICAgICAgICAgIGUueSArPSAocC52eSAvIGxlbikgKiAxMDtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25TbW9rZShlLngsIGUueSwgMHhkODZiMjgsIDUpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChwLmlzQ3Jvc3NmaXJlKSB7XG4gICAgICAgICAgICB0aGlzLnN0YXRzLmNyb3NzZmlyZUhpdHMrKztcbiAgICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMTI7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGUueCwgZS55IC0gMTYsIGBDcm9zc2ZpcmUgLSR7ZG1nfSFgLCAnI2M3OGIyMCcpO1xuICAgICAgICAgIH0gZWxzZSBpZiAoIXAuYXJtb3JQaWVyY2luZyAmJiBlLmFybW9yID49IDAuNCkge1xuICAgICAgICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ2hpdF9hcm1vcicsIHsgdm9sdW1lOiAwLjUgfSk7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGUueCwgZS55IC0gMTQsIGBBcm1vcmVkIC0ke2RtZ31gLCAnIzUwNTY1YycpO1xuICAgICAgICAgIH0gZWxzZSBpZiAocC5hcm1vclBpZXJjaW5nICYmIGUuYXJtb3IgPj0gMC40KSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGUueCwgZS55IC0gMTYsIGBQaWVyY2VkIC0ke2RtZ30hYCwgJyM5ZTJhMjQnKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ2hpdF9lbmVteScsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIEZsYXNoIGVuZW15IGJyaWVmbHlcbiAgICAgICAgICBpZiAoZS5zcHJpdGUpIHtcbiAgICAgICAgICAgIGUuc3ByaXRlLnNldFRpbnQoMHhmZmRkZGQpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTCk7XG4gICAgICAgICAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoNzUsICgpID0+IHtcbiAgICAgICAgICAgICAgaWYgKGUuc3ByaXRlICYmIGUuc3ByaXRlLmFjdGl2ZSkge1xuICAgICAgICAgICAgICAgIGUuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGhpdCB8fCBwLmxpZmUgPD0gMCkge1xuICAgICAgICB0aGlzLnByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA0LiBFbmVteSBtb3ZlbWVudCAmIGF0dGFja3NcbiAgICBmb3IgKGxldCBpID0gdGhpcy5lbmVtaWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBlID0gdGhpcy5lbmVtaWVzW2ldO1xuICAgICAgaWYgKGUuaHAgPD0gMCkge1xuICAgICAgICB0aGlzLnN1cHBseSArPSBlLnJld2FyZDtcbiAgICAgICAgdGhpcy5zY29yZSArPSBlLnJld2FyZCAqIDM7XG4gICAgICAgIHRoaXMuY291bnRlckNoYXJnZSA9IE1hdGgubWluKDEwMCwgdGhpcy5jb3VudGVyQ2hhcmdlICsgOCk7XG4gICAgICAgIHRoaXMuc3RhdHMuZW5lbWllc0RlZmVhdGVkKys7XG4gICAgICAgIHRoaXMuc3Bhd25TbW9rZShlLngsIGUueSwgMHg3YzMxMjgsIDUpO1xuICAgICAgICBlLnNwcml0ZT8uZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmVuZW1pZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgZS5zbG93VGltZXIgPSBNYXRoLm1heCgwLCBlLnNsb3dUaW1lciAtIGR0KTtcbiAgICAgIGUuYXR0YWNrQ29vbGRvd24gPSBNYXRoLm1heCgwLCBlLmF0dGFja0Nvb2xkb3duIC0gZHQpO1xuXG4gICAgICBjb25zdCBjdXJBeGlhbCA9IHBpeGVsVG9BeGlhbChlLngsIGUueSwgdGhpcy5oZXhTaXplLCB0aGlzLmJvYXJkQ3gsIHRoaXMuYm9hcmRDeSk7XG4gICAgICBjb25zdCBjdXJUaWxlID0gdGhpcy50aWxlcy5nZXQoaGV4S2V5KGN1ckF4aWFsLnEsIGN1ckF4aWFsLnIpKTtcbiAgICAgIGNvbnN0IHVwaGlsbE11bHQgPSBjdXJUaWxlPy5lbGV2YXRpb24gPT09ICdoaWdoJyA/IDAuODIgOiBjdXJUaWxlPy5lbGV2YXRpb24gPT09ICdtaWQnID8gMC45MiA6IDEuMDtcbiAgICAgIGNvbnN0IHNsb3dNdWx0ID0gZS5zbG93VGltZXIgPiAwID8gMC42MiA6IDEuMDtcblxuICAgICAgLy8gRGV0ZXJtaW5lIG5leHQgd2F5cG9pbnRcbiAgICAgIGNvbnN0IG5leHRDb29yZCA9IGUucGF0aFtlLnBhdGhJbmRleF0gPz8geyBxOiAwLCByOiAwIH07XG4gICAgICBjb25zdCBuZXh0S2V5ID0gaGV4S2V5KG5leHRDb29yZC5xLCBuZXh0Q29vcmQucik7XG4gICAgICBjb25zdCBuZXh0VGlsZSA9IHRoaXMudGlsZXMuZ2V0KG5leHRLZXkpO1xuXG4gICAgICBpZiAobmV4dFRpbGUpIHtcbiAgICAgICAgY29uc3QgZHggPSBuZXh0VGlsZS54IC0gZS54O1xuICAgICAgICBjb25zdCBkeSA9IG5leHRUaWxlLnkgLSBlLnk7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICAgIGUuYW5nbGUgPSBNYXRoLmF0YW4yKGR5LCBkeCk7XG5cbiAgICAgICAgLy8gSXMgdGhlIG5leHQgaGV4IGJsb2NrZWQgYnkgYSB3YWdvbj8gQXR0YWNrIHRoZSB3YWdvbiB3YWxsIVxuICAgICAgICBjb25zdCBibG9ja2luZ1dhZ29uID0gdGhpcy53YWdvbnMuZ2V0KG5leHRLZXkpO1xuICAgICAgICBpZiAoYmxvY2tpbmdXYWdvbiAmJiBkaXN0IDwgdGhpcy5oZXhTaXplICogMS4xNSkge1xuICAgICAgICAgIGlmIChlLmF0dGFja0Nvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICAgIGUuYXR0YWNrQ29vbGRvd24gPSBFTkVNWV9DT05GSUdbZS5raW5kXS5hdHRhY2tJbnRlcnZhbDtcbiAgICAgICAgICAgIGJsb2NraW5nV2Fnb24uaHAgLT0gZS5kYW1hZ2U7XG4gICAgICAgICAgICB0aGlzLmNvdW50ZXJDaGFyZ2UgPSBNYXRoLm1pbigxMDAsIHRoaXMuY291bnRlckNoYXJnZSArIDcpO1xuICAgICAgICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ2hpdF9lbmVteScsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgICAgICAgICAgdGhpcy5zcGF3blNtb2tlKG5leHRUaWxlLngsIG5leHRUaWxlLnksIDB4OGI2MjM4LCAzKTtcbiAgICAgICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ2JyZWFjaF9jb3VudGVyJyk7XG5cbiAgICAgICAgICAgIGlmIChibG9ja2luZ1dhZ29uLmhwIDw9IDApIHtcbiAgICAgICAgICAgICAgLy8gV2Fnb24gZGVzdHJveWVkISBXYWxsIGJyZWFjaGVkIVxuICAgICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KG5leHRUaWxlLngsIG5leHRUaWxlLnkgLSAxOCwgJ1dBTEwgQlJFQUNIRUQhJywgJyM5ZTJhMjQnKTtcbiAgICAgICAgICAgICAgdGhpcy5zcGF3blNtb2tlKG5leHRUaWxlLngsIG5leHRUaWxlLnksIDB4NWMzYzFlLCAxMik7XG4gICAgICAgICAgICAgIGJsb2NraW5nV2Fnb24uc3ByaXRlPy5kZXN0cm95KCk7XG4gICAgICAgICAgICAgIHRoaXMud2Fnb25zLmRlbGV0ZShuZXh0S2V5KTtcbiAgICAgICAgICAgICAgaWYgKHRoaXMuc2VsZWN0ZWRIZXhLZXkgPT09IG5leHRLZXkpIHRoaXMuc2VsZWN0ZWRIZXhLZXkgPSBudWxsO1xuICAgICAgICAgICAgICB0aGlzLnJlY29tcHV0ZUNoYWlucygpO1xuICAgICAgICAgICAgICB0aGlzLnJlcGF0aEFsbEVuZW1pZXMoKTtcbiAgICAgICAgICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnYnJlYWNoX2NvdW50ZXInKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAobmV4dFRpbGUuZWxldmF0aW9uID09PSAna2VlcCcgJiYgZGlzdCA8IHRoaXMuaGV4U2l6ZSAqIDAuOTUpIHtcbiAgICAgICAgICAvLyBBdHRhY2sgSW5uZXIgS2VlcCFcbiAgICAgICAgICBpZiAoZS5hdHRhY2tDb29sZG93biA8PSAwKSB7XG4gICAgICAgICAgICBlLmF0dGFja0Nvb2xkb3duID0gRU5FTVlfQ09ORklHW2Uua2luZF0uYXR0YWNrSW50ZXJ2YWw7XG4gICAgICAgICAgICB0aGlzLmtlZXBIcCA9IE1hdGgubWF4KDAsIHRoaXMua2VlcEhwIC0gTWF0aC5yb3VuZChlLmRhbWFnZSAqIDAuNikpO1xuICAgICAgICAgICAgdGhpcy5jb3VudGVyQ2hhcmdlID0gTWF0aC5taW4oMTAwLCB0aGlzLmNvdW50ZXJDaGFyZ2UgKyAxNCk7XG4gICAgICAgICAgICBnYW1lQXVkaW8ucGxheSgnaGl0X2VuZW15JywgeyB2b2x1bWU6IDAuNjUgfSk7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHRoaXMuYm9hcmRDeCwgdGhpcy5ib2FyZEN5IC0gMjAsIGBLZWVwIC0ke01hdGgucm91bmQoZS5kYW1hZ2UgKiAwLjYpfWAsICcjOWUyYTI0Jyk7XG4gICAgICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdicmVhY2hfY291bnRlcicpO1xuICAgICAgICAgICAgaWYgKHRoaXMua2VlcEhwIDw9IDApIHtcbiAgICAgICAgICAgICAgdGhpcy5lbmRSdW4oZmFsc2UpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIEFkdmFuY2UgdG93YXJkIG5leHQgd2F5cG9pbnRcbiAgICAgICAgICBjb25zdCBtb3ZlU3BlZWQgPSBlLnNwZWVkICogKHRoaXMuaGV4U2l6ZSAvIDQyKSAqIHVwaGlsbE11bHQgKiBzbG93TXVsdDtcbiAgICAgICAgICBjb25zdCBzdGVwID0gbW92ZVNwZWVkICogZHQ7XG4gICAgICAgICAgaWYgKGRpc3QgPD0gc3RlcCArIDIpIHtcbiAgICAgICAgICAgIGUueCA9IG5leHRUaWxlLng7XG4gICAgICAgICAgICBlLnkgPSBuZXh0VGlsZS55O1xuICAgICAgICAgICAgZS5xID0gbmV4dFRpbGUucTtcbiAgICAgICAgICAgIGUuciA9IG5leHRUaWxlLnI7XG4gICAgICAgICAgICBpZiAoZS5wYXRoSW5kZXggPCBlLnBhdGgubGVuZ3RoIC0gMSkgZS5wYXRoSW5kZXgrKztcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZS54ICs9IChkeCAvIGRpc3QpICogc3RlcDtcbiAgICAgICAgICAgIGUueSArPSAoZHkgLyBkaXN0KSAqIHN0ZXA7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChlLnNwcml0ZSkge1xuICAgICAgICBlLnNwcml0ZS5zZXRQb3NpdGlvbihlLngsIGUueSk7XG4gICAgICAgIGUuc3ByaXRlLnNldFJvdGF0aW9uKGUuYW5nbGUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIFdhdmUgY29tcGxldGUgY2hlY2tcbiAgICBpZiAodGhpcy5zcGF3blF1ZXVlLmxlbmd0aCA9PT0gMCAmJiB0aGlzLmVuZW1pZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICBjb25zdCBkZWYgPSBXQVZFU1t0aGlzLndhdmUgLSAxXTtcbiAgICAgIHRoaXMuc3VwcGx5ICs9IGRlZi5yZXdhcmQ7XG4gICAgICB0aGlzLnNjb3JlICs9IGRlZi5yZXdhcmQgKiAyICsgdGhpcy5zdGF0cy5tYXhDaGFpbkxpbmtzICogMjU7XG4gICAgICBnYW1lQXVkaW8ucGxheSgnd2F2ZV9jbGVhcicpO1xuXG4gICAgICBpZiAodGhpcy53YXZlID49IFdBVkVTLmxlbmd0aCkge1xuICAgICAgICB0aGlzLmVuZFJ1bih0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMud2F2ZSsrO1xuICAgICAgICB0aGlzLnBoYXNlID0gJ2J1aWxkJztcbiAgICAgICAgY29uc3QgbmV4dERlZiA9IFdBVkVTW3RoaXMud2F2ZSAtIDFdO1xuICAgICAgICB0aGlzLnVpLnNob3dUb2FzdChgV2F2ZSBDbGVhcmVkISArJHtkZWYucmV3YXJkfSBUaW1iZXIuIFByZXBhcmUgZm9yIFdhdmUgJHt0aGlzLndhdmV9OiAke25leHREZWYudGl0bGV9YCk7XG4gICAgICAgIGlmIChuZXh0RGVmLmludHJvQ29uY2VwdCkge1xuICAgICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQobmV4dERlZi5pbnRyb0NvbmNlcHQpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMub25TY29yZVNhdmVkPy4odGhpcy5zY29yZSwgdGhpcy53YXZlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZW5kUnVuKHZpY3Rvcnk6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBoYXNlID0gdmljdG9yeSA/ICd2aWN0b3J5JyA6ICdkZWZlYXQnO1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLm9uU2NvcmVTYXZlZD8uKHRoaXMuc2NvcmUsIHRoaXMud2F2ZSk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgdGhpcy51aS5zaG93UmVzdWx0KHZpY3RvcnksIHRoaXMuYnVpbGRIdWRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRHluYW1pY092ZXJsYXlzKCk6IHZvaWQge1xuICAgIGNvbnN0IG92ID0gdGhpcy5vdmVybGF5R2Z4O1xuICAgIGNvbnN0IGNoID0gdGhpcy5jaGFpbkdmeDtcbiAgICBjb25zdCBmeCA9IHRoaXMuZnhHZng7XG4gICAgb3YuY2xlYXIoKTtcbiAgICBjaC5jbGVhcigpO1xuICAgIGZ4LmNsZWFyKCk7XG5cbiAgICAvLyBDbGVhciBwcmV2aW91cyBjcm9zc2ZpcmUgYmFkZ2UgdGV4dHNcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5iYWRnZVRleHRzKSBiLmRlc3Ryb3koKTtcbiAgICB0aGlzLmJhZGdlVGV4dHMgPSBbXTtcblxuICAgIC8vIDEuIFNwYXduIGFwcHJvYWNoIHRocmVhdCBtYXJrZXJzIGZvciB0aGUgY3VycmVudC91cGNvbWluZyB3YXZlXG4gICAgY29uc3QgYWN0aXZlV2F2ZSA9IFdBVkVTW01hdGgubWluKHRoaXMud2F2ZSAtIDEsIFdBVkVTLmxlbmd0aCAtIDEpXTtcbiAgICBjb25zdCBhY3RpdmVTcGF3bkRpcnMgPSBuZXcgU2V0KGFjdGl2ZVdhdmUuZ3JvdXBzLm1hcCgoZykgPT4gZy5zcGF3bkluZGV4KSk7XG4gICAgZm9yIChjb25zdCB0aWxlIG9mIHRoaXMudGlsZXMudmFsdWVzKCkpIHtcbiAgICAgIGlmICghdGlsZS5pc1NwYXduIHx8IHRpbGUuc3Bhd25EaXIgPT09IHVuZGVmaW5lZCkgY29udGludWU7XG4gICAgICBjb25zdCBpc0luY29taW5nID0gYWN0aXZlU3Bhd25EaXJzLmhhcyh0aWxlLnNwYXduRGlyKTtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDQuNSk7XG4gICAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHRoaXMuYm9hcmRDeSAtIHRpbGUueSwgdGhpcy5ib2FyZEN4IC0gdGlsZS54KTtcbiAgICAgIGNvbnN0IGNvbCA9IGlzSW5jb21pbmcgPyAweDllMmEyNCA6IDB4NmU1NDNhO1xuICAgICAgY29uc3QgYWxwaGEgPSBpc0luY29taW5nID8gMC41NSArIHB1bHNlICogMC4zNSA6IDAuMjg7XG5cbiAgICAgIG92LmZpbGxTdHlsZShjb2wsIGFscGhhKTtcbiAgICAgIGNvbnN0IHRpcFggPSB0aWxlLnggKyBNYXRoLmNvcyhhbmcpICogKHRoaXMuaGV4U2l6ZSAqIDAuNTUpO1xuICAgICAgY29uc3QgdGlwWSA9IHRpbGUueSArIE1hdGguc2luKGFuZykgKiAodGhpcy5oZXhTaXplICogMC41NSk7XG4gICAgICBjb25zdCBsZWZ0WCA9IHRpbGUueCArIE1hdGguY29zKGFuZyArIDIuNCkgKiAodGhpcy5oZXhTaXplICogMC40Mik7XG4gICAgICBjb25zdCBsZWZ0WSA9IHRpbGUueSArIE1hdGguc2luKGFuZyArIDIuNCkgKiAodGhpcy5oZXhTaXplICogMC40Mik7XG4gICAgICBjb25zdCByaWdodFggPSB0aWxlLnggKyBNYXRoLmNvcyhhbmcgLSAyLjQpICogKHRoaXMuaGV4U2l6ZSAqIDAuNDIpO1xuICAgICAgY29uc3QgcmlnaHRZID0gdGlsZS55ICsgTWF0aC5zaW4oYW5nIC0gMi40KSAqICh0aGlzLmhleFNpemUgKiAwLjQyKTtcbiAgICAgIG92LmZpbGxUcmlhbmdsZSh0aXBYLCB0aXBZLCBsZWZ0WCwgbGVmdFksIHJpZ2h0WCwgcmlnaHRZKTtcbiAgICB9XG5cbiAgICAvLyAyLiBGaXJpbmcgYXJjcyAmIGdvbGRlbiBpbnRlcmxvY2tpbmcgY3Jvc3NmaXJlIGhleCBoaWdobGlnaHRzXG4gICAgY29uc3QgZHJhd0FsbEFyY3MgPSB0aGlzLnNob3dBcmNzIHx8IHRoaXMuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIGZvciAoY29uc3QgdyBvZiB0aGlzLndhZ29ucy52YWx1ZXMoKSkge1xuICAgICAgY29uc3Qgd3QgPSB0aGlzLnRpbGVzLmdldCh3LmhleEtleSk7XG4gICAgICBpZiAoIXd0KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGlzU2VsID0gdy5oZXhLZXkgPT09IHRoaXMuc2VsZWN0ZWRIZXhLZXk7XG4gICAgICBpZiAoIWRyYXdBbGxBcmNzICYmICFpc1NlbCkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHJhbmdlUHggPSB0aGlzLmdldFdhZ29uUmFuZ2VQeCh3KTtcbiAgICAgIGNvbnN0IGhhbGZBcmMgPSBQaGFzZXIuTWF0aC5EZWdUb1JhZChXQUdPTl9DT05GSUdbdy5raW5kXS5oYWxmQXJjRGVnKTtcbiAgICAgIGNvbnN0IGZhY2luZ1JhZCA9IGZhY2luZ0luZGV4VG9SYWRpYW5zKHcuZmFjaW5nKTtcbiAgICAgIGNvbnN0IGFyY0NvbG9yID0gdy5raW5kID09PSAnY2Fubm9uJyA/IDB4Yjk2MjFkIDogMHgyZTZiMzY7XG4gICAgICBjb25zdCBmaWxsQWxwaGEgPSBpc1NlbCA/IDAuMjQgOiAwLjEzO1xuXG4gICAgICBvdi5maWxsU3R5bGUoYXJjQ29sb3IsIGZpbGxBbHBoYSk7XG4gICAgICBvdi5zbGljZSh3dC54LCB3dC55LCByYW5nZVB4LCBmYWNpbmdSYWQgLSBoYWxmQXJjLCBmYWNpbmdSYWQgKyBoYWxmQXJjLCBmYWxzZSk7XG4gICAgICBvdi5maWxsUGF0aCgpO1xuXG4gICAgICBvdi5saW5lU3R5bGUoaXNTZWwgPyAyLjIgOiAxLjIsIGFyY0NvbG9yLCBpc1NlbCA/IDAuNzIgOiAwLjM4KTtcbiAgICAgIG92LnNsaWNlKHd0LngsIHd0LnksIHJhbmdlUHgsIGZhY2luZ1JhZCAtIGhhbGZBcmMsIGZhY2luZ1JhZCArIGhhbGZBcmMsIGZhbHNlKTtcbiAgICAgIG92LnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyBIaWdobGlnaHQgb3ZlcmxhcHBpbmcgY3Jvc3NmaXJlIGhleGVzIGluIHdhcm0gZ29sZCFcbiAgICBpZiAoZHJhd0FsbEFyY3MgJiYgdGhpcy53YWdvbnMuc2l6ZSA+PSAyKSB7XG4gICAgICBmb3IgKGNvbnN0IHRpbGUgb2YgdGhpcy50aWxlcy52YWx1ZXMoKSkge1xuICAgICAgICBpZiAodGlsZS5lbGV2YXRpb24gPT09ICdrZWVwJykgY29udGludWU7XG4gICAgICAgIGNvbnN0IGNvdiA9IHRoaXMuZ2V0Q292ZXJhZ2VDb3VudEF0KHRpbGUueCwgdGlsZS55KTtcbiAgICAgICAgaWYgKGNvdiA+PSAyKSB7XG4gICAgICAgICAgY29uc3QgcHRzID0gaGV4Q29ybmVycyh0aWxlLngsIHRpbGUueSwgdGhpcy5oZXhTaXplICogMC44OCk7XG4gICAgICAgICAgb3YuZmlsbFN0eWxlKDB4ZTliNDQ0LCBjb3YgPj0gMyA/IDAuMzQgOiAwLjIyKTtcbiAgICAgICAgICBvdi5iZWdpblBhdGgoKTtcbiAgICAgICAgICBvdi5tb3ZlVG8ocHRzWzBdLngsIHB0c1swXS55KTtcbiAgICAgICAgICBmb3IgKGxldCBpID0gMTsgaSA8IDY7IGkrKykgb3YubGluZVRvKHB0c1tpXS54LCBwdHNbaV0ueSk7XG4gICAgICAgICAgb3YuY2xvc2VQYXRoKCk7XG4gICAgICAgICAgb3YuZmlsbFBhdGgoKTtcbiAgICAgICAgICBvdi5saW5lU3R5bGUoMS40LCAweGM3OGIyMCwgMC41NSk7XG4gICAgICAgICAgb3Yuc3Ryb2tlUGF0aCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gVHV0b3JpYWwgZ2xvd2luZyBoZXggdGFyZ2V0XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxTdGVwSW5kZXhdO1xuICAgICAgaWYgKHN0ZXA/LmhpZ2hsaWdodEhleGVzKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDYpO1xuICAgICAgICBmb3IgKGNvbnN0IGhrIG9mIHN0ZXAuaGlnaGxpZ2h0SGV4ZXMpIHtcbiAgICAgICAgICBpZiAodGhpcy53YWdvbnMuaGFzKGhrKSkgY29udGludWU7XG4gICAgICAgICAgY29uc3QgdGlsZSA9IHRoaXMudGlsZXMuZ2V0KGhrKTtcbiAgICAgICAgICBpZiAoIXRpbGUpIGNvbnRpbnVlO1xuICAgICAgICAgIGNvbnN0IHB0cyA9IGhleENvcm5lcnModGlsZS54LCB0aWxlLnksIHRoaXMuaGV4U2l6ZSAqICgwLjkgKyBwdWxzZSAqIDAuMDgpKTtcbiAgICAgICAgICBvdi5saW5lU3R5bGUoMy4yLCAweGM3OGIyMCwgMC43NSArIHB1bHNlICogMC4yNSk7XG4gICAgICAgICAgb3YuZmlsbFN0eWxlKDB4ZTliNDQ0LCAwLjIyICsgcHVsc2UgKiAwLjE2KTtcbiAgICAgICAgICBvdi5iZWdpblBhdGgoKTtcbiAgICAgICAgICBvdi5tb3ZlVG8ocHRzWzBdLngsIHB0c1swXS55KTtcbiAgICAgICAgICBmb3IgKGxldCBpID0gMTsgaSA8IDY7IGkrKykgb3YubGluZVRvKHB0c1tpXS54LCBwdHNbaV0ueSk7XG4gICAgICAgICAgb3YuY2xvc2VQYXRoKCk7XG4gICAgICAgICAgb3YuZmlsbFBhdGgoKTtcbiAgICAgICAgICBvdi5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA0LiBIb3ZlciBwbGFjZW1lbnQgcHJldmlldyAoaW5jbHVkaW5nIGxpdmUgY29uZSArIHBvdGVudGlhbCBjaGFpbiBsaW5rcyEpXG4gICAgaWYgKFxuICAgICAgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgdGhpcy5ob3ZlcmVkSGV4S2V5ICYmXG4gICAgICAhdGhpcy53YWdvbnMuaGFzKHRoaXMuaG92ZXJlZEhleEtleSkgJiZcbiAgICAgICh0aGlzLmFjdGl2ZVRvb2wgPT09ICdjcm9zc2JvdycgfHwgdGhpcy5hY3RpdmVUb29sID09PSAnY2Fubm9uJyB8fCB0aGlzLmFjdGl2ZVRvb2wgPT09ICdyZWRlcGxveScpXG4gICAgKSB7XG4gICAgICBjb25zdCB0aWxlID0gdGhpcy50aWxlcy5nZXQodGhpcy5ob3ZlcmVkSGV4S2V5KTtcbiAgICAgIGlmICh0aWxlICYmIHRpbGUuZWxldmF0aW9uICE9PSAna2VlcCcgJiYgIXRpbGUuaXNTcGF3bikge1xuICAgICAgICBjb25zdCBraW5kOiBXYWdvbktpbmQgPVxuICAgICAgICAgIHRoaXMuYWN0aXZlVG9vbCA9PT0gJ3JlZGVwbG95JyAmJiB0aGlzLnJlZGVwbG95U291cmNlS2V5XG4gICAgICAgICAgICA/IHRoaXMud2Fnb25zLmdldCh0aGlzLnJlZGVwbG95U291cmNlS2V5KT8ua2luZCA/PyAnY3Jvc3Nib3cnXG4gICAgICAgICAgICA6IHRoaXMuYWN0aXZlVG9vbCA9PT0gJ2Nhbm5vbidcbiAgICAgICAgICAgICAgPyAnY2Fubm9uJ1xuICAgICAgICAgICAgICA6ICdjcm9zc2Jvdyc7XG4gICAgICAgIGNvbnN0IHB0cyA9IGhleENvcm5lcnModGlsZS54LCB0aWxlLnksIHRoaXMuaGV4U2l6ZSAqIDAuOTQpO1xuICAgICAgICBvdi5saW5lU3R5bGUoMi41LCAweDJlNWQzNCwgMC44NSk7XG4gICAgICAgIG92LmZpbGxTdHlsZSgweDJlNWQzNCwgMC4xNik7XG4gICAgICAgIG92LmJlZ2luUGF0aCgpO1xuICAgICAgICBvdi5tb3ZlVG8ocHRzWzBdLngsIHB0c1swXS55KTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCA2OyBpKyspIG92LmxpbmVUbyhwdHNbaV0ueCwgcHRzW2ldLnkpO1xuICAgICAgICBvdi5jbG9zZVBhdGgoKTtcbiAgICAgICAgb3YuZmlsbFBhdGgoKTtcbiAgICAgICAgb3Yuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIC8vIFByZXZpZXcgZmlyaW5nIGNvbmVcbiAgICAgICAgY29uc3QgZmFjaW5nUmFkID0gZmFjaW5nSW5kZXhUb1JhZGlhbnModGhpcy5hdXRvRmFjaW5nRm9ySGV4KHRpbGUucSwgdGlsZS5yKSk7XG4gICAgICAgIGNvbnN0IGhhbGZBcmMgPSBQaGFzZXIuTWF0aC5EZWdUb1JhZChXQUdPTl9DT05GSUdba2luZF0uaGFsZkFyY0RlZyk7XG4gICAgICAgIGNvbnN0IGJhc2VSYW5nZSA9IFdBR09OX0NPTkZJR1traW5kXS5yYW5nZUhleGVzICogdGhpcy5oZXhTaXplICogMS43NTtcbiAgICAgICAgY29uc3QgcmFuZ2VQeCA9IHRpbGUuZWxldmF0aW9uID09PSAnaGlnaCcgPyBiYXNlUmFuZ2UgKiAxLjI1IDogYmFzZVJhbmdlO1xuICAgICAgICBvdi5saW5lU3R5bGUoMS44LCAweDJlNWQzNCwgMC42NSk7XG4gICAgICAgIG92LnNsaWNlKHRpbGUueCwgdGlsZS55LCByYW5nZVB4LCBmYWNpbmdSYWQgLSBoYWxmQXJjLCBmYWNpbmdSYWQgKyBoYWxmQXJjLCBmYWxzZSk7XG4gICAgICAgIG92LnN0cm9rZVBhdGgoKTtcblxuICAgICAgICAvLyBQcmV2aWV3IHBvdGVudGlhbCBpcm9uIGNoYWlucyB0byBhZGphY2VudCB3YWdvbnNcbiAgICAgICAgZm9yIChjb25zdCBuIG9mIGhleE5laWdoYm9ycyh0aWxlLnEsIHRpbGUucikpIHtcbiAgICAgICAgICBjb25zdCBuayA9IGhleEtleShuLnEsIG4ucik7XG4gICAgICAgICAgaWYgKG5rID09PSB0aGlzLnJlZGVwbG95U291cmNlS2V5KSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBudyA9IHRoaXMud2Fnb25zLmdldChuayk7XG4gICAgICAgICAgY29uc3QgbnQgPSB0aGlzLnRpbGVzLmdldChuayk7XG4gICAgICAgICAgaWYgKG53ICYmIG50KSB7XG4gICAgICAgICAgICBjaC5saW5lU3R5bGUoMy41LCAweGM3OGIyMCwgMC44NSk7XG4gICAgICAgICAgICBjaC5saW5lQmV0d2Vlbih0aWxlLngsIHRpbGUueSwgbnQueCwgbnQueSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gSXJvbiBjaGFpbnMgYmV0d2VlbiBhZGphY2VudCB3YWdvbnMgKGRpc3RpbmN0IHdvb2RjdXQgaXJvbiBsaW5rIHNlZ21lbnRzKVxuICAgIGNvbnN0IGRyYXduUGFpcnMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53YWdvbnMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHd0ID0gdGhpcy50aWxlcy5nZXQody5oZXhLZXkpO1xuICAgICAgaWYgKCF3dCkgY29udGludWU7XG4gICAgICBmb3IgKGNvbnN0IG4gb2YgaGV4TmVpZ2hib3JzKHcucSwgdy5yKSkge1xuICAgICAgICBjb25zdCBuayA9IGhleEtleShuLnEsIG4ucik7XG4gICAgICAgIGlmICghdGhpcy53YWdvbnMuaGFzKG5rKSkgY29udGludWU7XG4gICAgICAgIGNvbnN0IHBhaXJJZCA9IHcuaGV4S2V5IDwgbmsgPyBgJHt3LmhleEtleX18JHtua31gIDogYCR7bmt9fCR7dy5oZXhLZXl9YDtcbiAgICAgICAgaWYgKGRyYXduUGFpcnMuaGFzKHBhaXJJZCkpIGNvbnRpbnVlO1xuICAgICAgICBkcmF3blBhaXJzLmFkZChwYWlySWQpO1xuICAgICAgICBjb25zdCBudCA9IHRoaXMudGlsZXMuZ2V0KG5rKSE7XG5cbiAgICAgICAgLy8gRHJhdyBjaHVua3kgaXJvbiBjaGFpbiBsaW5rcyBiZXR3ZWVuIGNlbnRlcnNcbiAgICAgICAgY2gubGluZVN0eWxlKDYsIDB4MWUxNzEwLCAwLjkpO1xuICAgICAgICBjaC5saW5lQmV0d2Vlbih3dC54LCB3dC55LCBudC54LCBudC55KTtcbiAgICAgICAgY2gubGluZVN0eWxlKDMsIDB4N2M4NDhjLCAxKTtcbiAgICAgICAgY2gubGluZUJldHdlZW4od3QueCwgd3QueSwgbnQueCwgbnQueSk7XG5cbiAgICAgICAgLy8gQ2hhaW4gbGluayByaXZldHNcbiAgICAgICAgZm9yIChjb25zdCBmcmFjIG9mIFswLjM1LCAwLjUsIDAuNjVdKSB7XG4gICAgICAgICAgY29uc3QgbHggPSB3dC54ICsgKG50LnggLSB3dC54KSAqIGZyYWM7XG4gICAgICAgICAgY29uc3QgbHkgPSB3dC55ICsgKG50LnkgLSB3dC55KSAqIGZyYWM7XG4gICAgICAgICAgY2guZmlsbFN0eWxlKDB4MWUxNzEwLCAxKTtcbiAgICAgICAgICBjaC5maWxsQ2lyY2xlKGx4LCBseSwgNC4yKTtcbiAgICAgICAgICBjaC5maWxsU3R5bGUoMHhiNmJkYzQsIDEpO1xuICAgICAgICAgIGNoLmZpbGxDaXJjbGUobHgsIGx5LCAyLjApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNi4gU2VsZWN0ZWQgd2Fnb24gcmluZyAmIHdhZ29uIEhQIGJhcnNcbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53YWdvbnMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHd0ID0gdGhpcy50aWxlcy5nZXQody5oZXhLZXkpO1xuICAgICAgaWYgKCF3dCkgY29udGludWU7XG4gICAgICBpZiAody5oZXhLZXkgPT09IHRoaXMuc2VsZWN0ZWRIZXhLZXkpIHtcbiAgICAgICAgY29uc3QgcHRzID0gaGV4Q29ybmVycyh3dC54LCB3dC55LCB0aGlzLmhleFNpemUgKiAwLjk2KTtcbiAgICAgICAgZngubGluZVN0eWxlKDMsIDB4ZTliNDQ0LCAwLjk1KTtcbiAgICAgICAgZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIGZ4Lm1vdmVUbyhwdHNbMF0ueCwgcHRzWzBdLnkpO1xuICAgICAgICBmb3IgKGxldCBpID0gMTsgaSA8IDY7IGkrKykgZngubGluZVRvKHB0c1tpXS54LCBwdHNbaV0ueSk7XG4gICAgICAgIGZ4LmNsb3NlUGF0aCgpO1xuICAgICAgICBmeC5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgICBpZiAody5ocCA8IHcubWF4SHApIHtcbiAgICAgICAgdGhpcy5kcmF3SGVhbHRoQmFyKGZ4LCB3dC54LCB3dC55ICsgdGhpcy5oZXhTaXplICogMC41OCwgdGhpcy5oZXhTaXplICogMC45NSwgNSwgdy5ocCAvIHcubWF4SHAsIDB4MmU3ZDMyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBLZWVwIEhQIGJhciBpZiBkYW1hZ2VkXG4gICAgaWYgKHRoaXMua2VlcEhwIDwgdGhpcy5rZWVwTWF4SHApIHtcbiAgICAgIHRoaXMuZHJhd0hlYWx0aEJhcihmeCwgdGhpcy5ib2FyZEN4LCB0aGlzLmJvYXJkQ3kgKyB0aGlzLmhleFNpemUgKiAwLjcyLCB0aGlzLmhleFNpemUgKiAxLjIsIDYsIHRoaXMua2VlcEhwIC8gdGhpcy5rZWVwTWF4SHAsIDB4Yzc4YjIwKTtcbiAgICB9XG5cbiAgICAvLyA3LiBFbmVteSBIUCBiYXJzICYgc2xvdyBpbmRpY2F0b3JcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBpZiAoZS5ocCA8IGUubWF4SHApIHtcbiAgICAgICAgdGhpcy5kcmF3SGVhbHRoQmFyKGZ4LCBlLngsIGUueSAtIHRoaXMuaGV4U2l6ZSAqIDAuNTIsIHRoaXMuaGV4U2l6ZSAqIDAuNzIsIDQsIGUuaHAgLyBlLm1heEhwLCAweGI4MzcyZik7XG4gICAgICB9XG4gICAgICBpZiAoZS5zbG93VGltZXIgPiAwKSB7XG4gICAgICAgIGZ4LmxpbmVTdHlsZSgxLjYsIDB4MmU1ZDM0LCAwLjgpO1xuICAgICAgICBmeC5zdHJva2VDaXJjbGUoZS54LCBlLnksIHRoaXMuaGV4U2l6ZSAqIDAuNDIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDguIFByb2plY3RpbGVzXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucHJvamVjdGlsZXMpIHtcbiAgICAgIGlmIChwLmtpbmQgPT09ICdjYW5ub24nKSB7XG4gICAgICAgIGZ4LmZpbGxTdHlsZSgweDFlMTcxMCwgMSk7XG4gICAgICAgIGZ4LmZpbGxDaXJjbGUocC54LCBwLnksIDQuNSk7XG4gICAgICAgIGZ4LmZpbGxTdHlsZSgweGU5YjQ0NCwgMC45KTtcbiAgICAgICAgZnguZmlsbENpcmNsZShwLngsIHAueSwgMi4yKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGFuZyA9IE1hdGguYXRhbjIocC52eSwgcC52eCk7XG4gICAgICAgIGZ4LmxpbmVTdHlsZSgyLjQsIHAuaXNDcm9zc2ZpcmUgPyAweGM3OGIyMCA6IDB4MWUxNzEwLCAxKTtcbiAgICAgICAgZngubGluZUJldHdlZW4ocC54IC0gTWF0aC5jb3MoYW5nKSAqIDksIHAueSAtIE1hdGguc2luKGFuZykgKiA5LCBwLnggKyBNYXRoLmNvcyhhbmcpICogNiwgcC55ICsgTWF0aC5zaW4oYW5nKSAqIDYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDkuIENvdW50ZXItYXR0YWNrIHNob2Nrd2F2ZVxuICAgIGlmICh0aGlzLnNob2Nrd2F2ZUFscGhhID4gMCkge1xuICAgICAgZngubGluZVN0eWxlKDUsIDB4ZTliNDQ0LCB0aGlzLnNob2Nrd2F2ZUFscGhhKTtcbiAgICAgIGZ4LnN0cm9rZUNpcmNsZSh0aGlzLmJvYXJkQ3gsIHRoaXMuYm9hcmRDeSwgdGhpcy5zaG9ja3dhdmVSYWRpdXMpO1xuICAgICAgZngubGluZVN0eWxlKDIsIDB4OWUyYTI0LCB0aGlzLnNob2Nrd2F2ZUFscGhhICogMC44KTtcbiAgICAgIGZ4LnN0cm9rZUNpcmNsZSh0aGlzLmJvYXJkQ3gsIHRoaXMuYm9hcmRDeSwgdGhpcy5zaG9ja3dhdmVSYWRpdXMgKiAwLjg4KTtcbiAgICB9XG5cbiAgICAvLyAxMC4gU21va2UgcHVmZnNcbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy5zbW9rZVB1ZmZzKSB7XG4gICAgICBjb25zdCBhID0gTWF0aC5tYXgoMCwgcy5saWZlIC8gcy5tYXhMaWZlKTtcbiAgICAgIGZ4LmZpbGxTdHlsZShzLmNvbG9yLCBhICogMC43Mik7XG4gICAgICBmeC5maWxsQ2lyY2xlKHMueCwgcy55LCBzLnIgKiAoMS4zIC0gYSAqIDAuNCkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0hlYWx0aEJhcihcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgY3g6IG51bWJlcixcbiAgICBjeTogbnVtYmVyLFxuICAgIHc6IG51bWJlcixcbiAgICBoOiBudW1iZXIsXG4gICAgcmF0aW86IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHIgPSBQaGFzZXIuTWF0aC5DbGFtcChyYXRpbywgMCwgMSk7XG4gICAgZy5maWxsU3R5bGUoMHgxZTE3MTAsIDAuODUpO1xuICAgIGcuZmlsbFJlY3QoY3ggLSB3IC8gMiAtIDEsIGN5IC0gaCAvIDIgLSAxLCB3ICsgMiwgaCArIDIpO1xuICAgIGcuZmlsbFN0eWxlKDB4M2EyZDIwLCAxKTtcbiAgICBnLmZpbGxSZWN0KGN4IC0gdyAvIDIsIGN5IC0gaCAvIDIsIHcsIGgpO1xuICAgIGcuZmlsbFN0eWxlKGNvbG9yLCAxKTtcbiAgICBnLmZpbGxSZWN0KGN4IC0gdyAvIDIsIGN5IC0gaCAvIDIsIHcgKiByLCBoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TbW9rZSh4OiBudW1iZXIsIHk6IG51bWJlciwgY29sb3I6IG51bWJlciwgY291bnQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgYSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGNvbnN0IHNwID0gMTQgKyBNYXRoLnJhbmRvbSgpICogMjg7XG4gICAgICB0aGlzLnNtb2tlUHVmZnMucHVzaCh7XG4gICAgICAgIHgsXG4gICAgICAgIHksXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhKSAqIHNwLFxuICAgICAgICB2eTogTWF0aC5zaW4oYSkgKiBzcCxcbiAgICAgICAgcjogNCArIE1hdGgucmFuZG9tKCkgKiA0LFxuICAgICAgICBjb2xvcixcbiAgICAgICAgbGlmZTogMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjI1LFxuICAgICAgICBtYXhMaWZlOiAwLjcsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtc2c6IHN0cmluZywgY29sb3JIZXg6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgbXNnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IGNvbG9ySGV4LFxuICAgICAgICBzdHJva2U6ICcjZjhlZWQ5JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDIyKTtcbiAgICB0aGlzLmZsb2F0aW5nTGFiZWxzLnB1c2goeyB0ZXh0LCB2eTogLTI2LCBsaWZlOiAxLjA1LCBtYXhMaWZlOiAxLjA1IH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQYXJ0aWNsZXNBbmRMYWJlbHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnNtb2tlUHVmZnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHMgPSB0aGlzLnNtb2tlUHVmZnNbaV07XG4gICAgICBzLmxpZmUgLT0gZHQ7XG4gICAgICBzLnggKz0gcy52eCAqIGR0O1xuICAgICAgcy55ICs9IHMudnkgKiBkdDtcbiAgICAgIGlmIChzLmxpZmUgPD0gMCkgdGhpcy5zbW9rZVB1ZmZzLnNwbGljZShpLCAxKTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZmxvYXRpbmdMYWJlbHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGZsID0gdGhpcy5mbG9hdGluZ0xhYmVsc1tpXTtcbiAgICAgIGZsLmxpZmUgLT0gZHQ7XG4gICAgICBmbC50ZXh0LnkgKz0gZmwudnkgKiBkdDtcbiAgICAgIGZsLnRleHQuc2V0QWxwaGEoTWF0aC5tYXgoMCwgZmwubGlmZSAvIGZsLm1heExpZmUpKTtcbiAgICAgIGlmIChmbC5saWZlIDw9IDApIHtcbiAgICAgICAgZmwudGV4dC5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZmxvYXRpbmdMYWJlbHMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBidWlsZEh1ZFNuYXBzaG90KCk6IEh1ZFNuYXBzaG90IHtcbiAgICBjb25zdCBzZWwgPSB0aGlzLnNlbGVjdGVkSGV4S2V5ID8gdGhpcy53YWdvbnMuZ2V0KHRoaXMuc2VsZWN0ZWRIZXhLZXkpIDogdW5kZWZpbmVkO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgcGhhc2U6IHRoaXMucGhhc2UsXG4gICAgICB3YXZlOiB0aGlzLndhdmUsXG4gICAgICBtYXhXYXZlczogV0FWRVMubGVuZ3RoLFxuICAgICAga2VlcEhwOiB0aGlzLmtlZXBIcCxcbiAgICAgIGtlZXBNYXhIcDogdGhpcy5rZWVwTWF4SHAsXG4gICAgICBzdXBwbHk6IHRoaXMuc3VwcGx5LFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBjb3VudGVyQ2hhcmdlOiB0aGlzLmNvdW50ZXJDaGFyZ2UsXG4gICAgICBhY3RpdmVUb29sOiB0aGlzLmFjdGl2ZVRvb2wsXG4gICAgICBzaG93QXJjczogdGhpcy5zaG93QXJjcyxcbiAgICAgIGNhbm5vblVubG9ja2VkOiB0aGlzLndhdmUgPj0gMyxcbiAgICAgIHNlbGVjdGVkV2Fnb246IHNlbFxuICAgICAgICA/IHtcbiAgICAgICAgICAgIGlkOiBzZWwuaWQsXG4gICAgICAgICAgICBraW5kOiBzZWwua2luZCxcbiAgICAgICAgICAgIGhwOiBzZWwuaHAsXG4gICAgICAgICAgICBtYXhIcDogc2VsLm1heEhwLFxuICAgICAgICAgICAgZWxldmF0aW9uOiBzZWwuZWxldmF0aW9uLFxuICAgICAgICAgICAgY2hhaW5Db3VudDogc2VsLmNoYWluQ291bnQsXG4gICAgICAgICAgICBmYWNpbmdEZWc6IHNlbC5mYWNpbmcgKiA2MCxcbiAgICAgICAgICB9XG4gICAgICAgIDogbnVsbCxcbiAgICAgIHN0YXRzOiB7IC4uLnRoaXMuc3RhdHMgfSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0SHVkKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnVpKSB7XG4gICAgICB0aGlzLnVpLnVwZGF0ZUh1ZCh0aGlzLmJ1aWxkSHVkU25hcHNob3QoKSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldERlYnVnU3RhdGUoKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBwaGFzZTogdGhpcy5waGFzZSxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgbGl2ZXM6IHRoaXMua2VlcEhwLFxuICAgICAgd2F2ZTogdGhpcy53YXZlLFxuICAgICAgc3VwcGx5OiB0aGlzLnN1cHBseSxcbiAgICAgIHdhZ29uQ291bnQ6IHRoaXMud2Fnb25zLnNpemUsXG4gICAgICBlbmVteUNvdW50OiB0aGlzLmVuZW1pZXMubGVuZ3RoLFxuICAgICAgcGxheWVyOiB7IHg6IE1hdGgucm91bmQodGhpcy5ib2FyZEN4KSwgeTogTWF0aC5yb3VuZCh0aGlzLmJvYXJkQ3kpIH0sXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEF4aWFsQ29vcmQsIEVsZXZhdGlvblRpZXIsIEhleFRpbGUgfSBmcm9tICcuL3R5cGVzJztcblxuLyoqXG4gKiBGbGF0LXRvcCBheGlhbCBoZXggbWF0aC5cbiAqIDYgbmVpZ2hib3IgZGlyZWN0aW9ucyBjb3JyZXNwb25kIHRvIDBcdTAwQjAsIDYwXHUwMEIwLCAxMjBcdTAwQjAsIDE4MFx1MDBCMCwgMjQwXHUwMEIwLCAzMDBcdTAwQjAgaW4gc2NyZWVuIHNwYWNlLlxuICovXG5leHBvcnQgY29uc3QgSEVYX0RJUlM6IEF4aWFsQ29vcmRbXSA9IFtcbiAgeyBxOiAxLCByOiAwIH0sICAgLy8gMDogRWFzdC1pc2ggKDMwXHUwMEIwIGluIGZsYXQtdG9wPyBBY3R1YWxseSBmbGF0LXRvcCBheGlhbDogKDEsMCkgaXMgKzMwXHUwMEIwLCBsZXQncyBjb21wdXRlIGV4YWN0IGFuZ2xlcylcbiAgeyBxOiAwLCByOiAxIH0sICAgLy8gMTogU291dGggKDkwXHUwMEIwKVxuICB7IHE6IC0xLCByOiAxIH0sICAvLyAyOiBTVyAoMTUwXHUwMEIwKVxuICB7IHE6IC0xLCByOiAwIH0sICAvLyAzOiBOVyAoMjEwXHUwMEIwKVxuICB7IHE6IDAsIHI6IC0xIH0sICAvLyA0OiBOb3J0aCAoMjcwXHUwMEIwKVxuICB7IHE6IDEsIHI6IC0xIH0sICAvLyA1OiBORSAoMzMwXHUwMEIwKVxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGhleEtleShxOiBudW1iZXIsIHI6IG51bWJlcik6IHN0cmluZyB7XG4gIHJldHVybiBgJHtxfSwke3J9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhleERpc3RhbmNlKGE6IEF4aWFsQ29vcmQsIGI6IEF4aWFsQ29vcmQpOiBudW1iZXIge1xuICBjb25zdCBkcSA9IGEucSAtIGIucTtcbiAgY29uc3QgZHIgPSBhLnIgLSBiLnI7XG4gIGNvbnN0IGRzID0gLShhLnEgKyBhLnIpIC0gLShiLnEgKyBiLnIpO1xuICByZXR1cm4gTWF0aC5tYXgoTWF0aC5hYnMoZHEpLCBNYXRoLmFicyhkciksIE1hdGguYWJzKGRzKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoZXhOZWlnaGJvcnMocTogbnVtYmVyLCByOiBudW1iZXIpOiBBeGlhbENvb3JkW10ge1xuICByZXR1cm4gSEVYX0RJUlMubWFwKChkKSA9PiAoeyBxOiBxICsgZC5xLCByOiByICsgZC5yIH0pKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGF4aWFsVG9QaXhlbChxOiBudW1iZXIsIHI6IG51bWJlciwgc2l6ZTogbnVtYmVyLCBjeDogbnVtYmVyLCBjeTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgY29uc3QgeCA9IHNpemUgKiAoMS41ICogcSk7XG4gIGNvbnN0IHkgPSBzaXplICogKE1hdGguc3FydCgzKSAqIChyICsgcSAvIDIpKTtcbiAgcmV0dXJuIHsgeDogY3ggKyB4LCB5OiBjeSArIHkgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBpeGVsVG9BeGlhbChweDogbnVtYmVyLCBweTogbnVtYmVyLCBzaXplOiBudW1iZXIsIGN4OiBudW1iZXIsIGN5OiBudW1iZXIpOiBBeGlhbENvb3JkIHtcbiAgY29uc3QgeCA9IHB4IC0gY3g7XG4gIGNvbnN0IHkgPSBweSAtIGN5O1xuICBjb25zdCBxZiA9ICgoMiAvIDMpICogeCkgLyBzaXplO1xuICBjb25zdCByZiA9ICgoLTEgLyAzKSAqIHggKyAoTWF0aC5zcXJ0KDMpIC8gMykgKiB5KSAvIHNpemU7XG4gIHJldHVybiBheGlhbFJvdW5kKHFmLCByZik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBheGlhbFJvdW5kKHFmOiBudW1iZXIsIHJmOiBudW1iZXIpOiBBeGlhbENvb3JkIHtcbiAgY29uc3Qgc2YgPSAtcWYgLSByZjtcbiAgbGV0IHEgPSBNYXRoLnJvdW5kKHFmKTtcbiAgbGV0IHIgPSBNYXRoLnJvdW5kKHJmKTtcbiAgY29uc3QgcyA9IE1hdGgucm91bmQoc2YpO1xuXG4gIGNvbnN0IHFEaWZmID0gTWF0aC5hYnMocSAtIHFmKTtcbiAgY29uc3QgckRpZmYgPSBNYXRoLmFicyhyIC0gcmYpO1xuICBjb25zdCBzRGlmZiA9IE1hdGguYWJzKHMgLSBzZik7XG5cbiAgaWYgKHFEaWZmID4gckRpZmYgJiYgcURpZmYgPiBzRGlmZikge1xuICAgIHEgPSAtciAtIHM7XG4gIH0gZWxzZSBpZiAockRpZmYgPiBzRGlmZikge1xuICAgIHIgPSAtcSAtIHM7XG4gIH1cbiAgcmV0dXJuIHsgcSwgciB9O1xufVxuXG4vKiogRXhhY3Qgc2NyZWVuIGFuZ2xlIChyYWRpYW5zKSBmcm9tIGNlbnRlciB0byBuZWlnaGJvciBkaXJlY3Rpb24gaW5kZXggMC4uNSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGZhY2luZ0luZGV4VG9SYWRpYW5zKGZhY2luZzogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgZCA9IEhFWF9ESVJTWygoZmFjaW5nICUgNikgKyA2KSAlIDZdO1xuICBjb25zdCBwID0gYXhpYWxUb1BpeGVsKGQucSwgZC5yLCAxLCAwLCAwKTtcbiAgcmV0dXJuIE1hdGguYXRhbjIocC55LCBwLngpO1xufVxuXG4vKiogTm9ybWFsaXplIGFuZ2xlIGRpZmZlcmVuY2UgaW50byBbLVBJLCBQSV0gKi9cbmV4cG9ydCBmdW5jdGlvbiBhbmdsZURpZmYoYTogbnVtYmVyLCBiOiBudW1iZXIpOiBudW1iZXIge1xuICBsZXQgZCA9IGEgLSBiO1xuICB3aGlsZSAoZCA+IE1hdGguUEkpIGQgLT0gTWF0aC5QSSAqIDI7XG4gIHdoaWxlIChkIDwgLU1hdGguUEkpIGQgKz0gTWF0aC5QSSAqIDI7XG4gIHJldHVybiBkO1xufVxuXG4vKiogQ2hlY2sgaWYgYSB3b3JsZCBwb2ludCBsaWVzIHdpdGhpbiBhIHdhZ29uJ3MgZmlyaW5nIGNvbmUgKi9cbmV4cG9ydCBmdW5jdGlvbiBpc1BvaW50SW5Db25lKFxuICBveDogbnVtYmVyLFxuICBveTogbnVtYmVyLFxuICBmYWNpbmdSYWQ6IG51bWJlcixcbiAgaGFsZkFyY1JhZDogbnVtYmVyLFxuICByYW5nZVB4OiBudW1iZXIsXG4gIHR4OiBudW1iZXIsXG4gIHR5OiBudW1iZXJcbik6IGJvb2xlYW4ge1xuICBjb25zdCBkeCA9IHR4IC0gb3g7XG4gIGNvbnN0IGR5ID0gdHkgLSBveTtcbiAgY29uc3QgZGlzdFNxID0gZHggKiBkeCArIGR5ICogZHk7XG4gIGlmIChkaXN0U3EgPiByYW5nZVB4ICogcmFuZ2VQeCB8fCBkaXN0U3EgPCA0KSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IGFuZyA9IE1hdGguYXRhbjIoZHksIGR4KTtcbiAgcmV0dXJuIE1hdGguYWJzKGFuZ2xlRGlmZihhbmcsIGZhY2luZ1JhZCkpIDw9IGhhbGZBcmNSYWQ7XG59XG5cbi8qKlxuICogR2VuZXJhdGVzIHRoZSBDemVjaCBoaWxsdG9wIHRhY3RpY2FsIGhleCBncmlkIChyYWRpdXMgNCwgNjEgaGV4ZXMpLlxuICogLSAoMCwgMCk6IElubmVyIEtlZXBcbiAqIC0gRGlzdGFuY2UgMS4uMjogSGlnaC1Hcm91bmQgSGlsbHRvcCBwbGF0ZWF1ICh3aXRoIGEgZmV3IHN0cmF0ZWdpYyBtaWQtc2xvcGUgbm90Y2hlcyBmb3IgaW50ZXJlc3RpbmcgZ2VvbWV0cnkpXG4gKiAtIERpc3RhbmNlIDM6IE1pZC1TbG9wZSBjb250b3VyIHJpbmdcbiAqIC0gRGlzdGFuY2UgNDogTG93bGFuZCB2YWxsZXkgcGVyaW1ldGVyIHdpdGggNiBzcGF3biBhcHByb2FjaGVzXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBidWlsZEhpbGx0b3BHcmlkKGhleFNpemU6IG51bWJlciwgY3g6IG51bWJlciwgY3k6IG51bWJlcik6IE1hcDxzdHJpbmcsIEhleFRpbGU+IHtcbiAgY29uc3QgbWFwID0gbmV3IE1hcDxzdHJpbmcsIEhleFRpbGU+KCk7XG4gIGNvbnN0IHJhZGl1cyA9IDQ7XG5cbiAgLy8gNiBvdXRlciBzcGF3biBoZXhlcyBldmVubHkgc3BhY2VkIGFyb3VuZCB0aGUgbG93bGFuZCBwZXJpbWV0ZXJcbiAgY29uc3Qgc3Bhd25Db29yZHM6IEFycmF5PHsgcTogbnVtYmVyOyByOiBudW1iZXI7IGRpcjogbnVtYmVyIH0+ID0gW1xuICAgIHsgcTogNCwgcjogLTIsIGRpcjogMCB9LFxuICAgIHsgcTogMiwgcjogMiwgZGlyOiAxIH0sXG4gICAgeyBxOiAtMiwgcjogNCwgZGlyOiAyIH0sXG4gICAgeyBxOiAtNCwgcjogMiwgZGlyOiAzIH0sXG4gICAgeyBxOiAtMiwgcjogLTIsIGRpcjogNCB9LFxuICAgIHsgcTogMiwgcjogLTQsIGRpcjogNSB9LFxuICBdO1xuICBjb25zdCBzcGF3bkxvb2t1cCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG4gIGZvciAoY29uc3QgcyBvZiBzcGF3bkNvb3Jkcykge1xuICAgIHNwYXduTG9va3VwLnNldChoZXhLZXkocy5xLCBzLnIpLCBzLmRpcik7XG4gIH1cblxuICBmb3IgKGxldCBxID0gLXJhZGl1czsgcSA8PSByYWRpdXM7IHErKykge1xuICAgIGNvbnN0IHIxID0gTWF0aC5tYXgoLXJhZGl1cywgLXEgLSByYWRpdXMpO1xuICAgIGNvbnN0IHIyID0gTWF0aC5taW4ocmFkaXVzLCAtcSArIHJhZGl1cyk7XG4gICAgZm9yIChsZXQgciA9IHIxOyByIDw9IHIyOyByKyspIHtcbiAgICAgIGNvbnN0IGRpc3QgPSBoZXhEaXN0YW5jZSh7IHE6IDAsIHI6IDAgfSwgeyBxLCByIH0pO1xuICAgICAgbGV0IGVsZXZhdGlvbjogRWxldmF0aW9uVGllciA9ICdsb3cnO1xuICAgICAgaWYgKGRpc3QgPT09IDApIHtcbiAgICAgICAgZWxldmF0aW9uID0gJ2tlZXAnO1xuICAgICAgfSBlbHNlIGlmIChkaXN0ID09PSAxIHx8IGRpc3QgPT09IDIpIHtcbiAgICAgICAgLy8gS2VlcCB0aGUgaGlsbHRvcCByaW5nIG1vc3RseSBoaWdoLWdyb3VuZCBzbyBwbGF5ZXJzIGNhbiBmb3JtIGFuIGludGVybG9ja2luZyBwb2x5Z29uIGZvcnRcbiAgICAgICAgZWxldmF0aW9uID0gJ2hpZ2gnO1xuICAgICAgfSBlbHNlIGlmIChkaXN0ID09PSAzKSB7XG4gICAgICAgIGVsZXZhdGlvbiA9ICdtaWQnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZWxldmF0aW9uID0gJ2xvdyc7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHBvcyA9IGF4aWFsVG9QaXhlbChxLCByLCBoZXhTaXplLCBjeCwgY3kpO1xuICAgICAgY29uc3Qga2V5ID0gaGV4S2V5KHEsIHIpO1xuICAgICAgY29uc3Qgc0RpciA9IHNwYXduTG9va3VwLmdldChrZXkpO1xuICAgICAgbWFwLnNldChrZXksIHtcbiAgICAgICAga2V5LFxuICAgICAgICBxLFxuICAgICAgICByLFxuICAgICAgICBlbGV2YXRpb24sXG4gICAgICAgIHg6IHBvcy54LFxuICAgICAgICB5OiBwb3MueSxcbiAgICAgICAgaXNTcGF3bjogc0RpciAhPT0gdW5kZWZpbmVkLFxuICAgICAgICBzcGF3bkRpcjogc0RpcixcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuICByZXR1cm4gbWFwO1xufVxuXG4vKipcbiAqIEJGUyBwYXRoZmluZGluZyBvbiB0aGUgaGV4IGdyaWQgZnJvbSBzdGFydCB0byBLZWVwICgwLDApLFxuICogdHJlYXRpbmcgb2NjdXBpZWQgd2Fnb24gaGV4ZXMgYXMgaGlnaC1jb3N0IG9ic3RhY2xlcyAob3IgaW1wYXNzYWJsZSB1bmxlc3MgZnVsbHkgd2FsbGVkKS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGZpbmRIZXhQYXRoKFxuICB0aWxlczogTWFwPHN0cmluZywgSGV4VGlsZT4sXG4gIGJsb2NrZWRLZXlzOiBTZXQ8c3RyaW5nPixcbiAgc3RhcnQ6IEF4aWFsQ29vcmQsXG4gIGdvYWw6IEF4aWFsQ29vcmQgPSB7IHE6IDAsIHI6IDAgfVxuKTogQXhpYWxDb29yZFtdIHtcbiAgY29uc3Qgc3RhcnRLZXkgPSBoZXhLZXkoc3RhcnQucSwgc3RhcnQucik7XG4gIGNvbnN0IGdvYWxLZXkgPSBoZXhLZXkoZ29hbC5xLCBnb2FsLnIpO1xuXG4gIC8vIEZpcnN0IHRyeSBzdHJpY3RseSBhdm9pZGluZyB3YWdvbiB3YWxscyAoc28gZm9vdCBzb2xkaWVycyAmIHJpZGVycyBwcm9iZSBvcGVuIGdhcHMhKVxuICBjb25zdCBvcGVuUGF0aCA9IGJmcyh0aWxlcywgYmxvY2tlZEtleXMsIHN0YXJ0S2V5LCBnb2FsS2V5LCBmYWxzZSk7XG4gIGlmIChvcGVuUGF0aCkgcmV0dXJuIG9wZW5QYXRoO1xuXG4gIC8vIElmIHRoZSBmb3J0IGlzIGNvbXBsZXRlbHkgc2VhbGVkLCBtYXJjaCBzdHJhaWdodCBhbG9uZyB0aGUgc2hvcnRlc3QgcGF0aCB0byBicmVhY2ggYSB3YWdvbiB3YWxsXG4gIGNvbnN0IGJyZWFjaFBhdGggPSBiZnModGlsZXMsIGJsb2NrZWRLZXlzLCBzdGFydEtleSwgZ29hbEtleSwgdHJ1ZSk7XG4gIHJldHVybiBicmVhY2hQYXRoID8/IFtzdGFydCwgZ29hbF07XG59XG5cbmZ1bmN0aW9uIGJmcyhcbiAgdGlsZXM6IE1hcDxzdHJpbmcsIEhleFRpbGU+LFxuICBibG9ja2VkS2V5czogU2V0PHN0cmluZz4sXG4gIHN0YXJ0S2V5OiBzdHJpbmcsXG4gIGdvYWxLZXk6IHN0cmluZyxcbiAgYWxsb3dCbG9ja2VkOiBib29sZWFuXG4pOiBBeGlhbENvb3JkW10gfCBudWxsIHtcbiAgY29uc3QgcXVldWU6IHN0cmluZ1tdID0gW3N0YXJ0S2V5XTtcbiAgY29uc3QgY2FtZUZyb20gPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nIHwgbnVsbD4oKTtcbiAgY2FtZUZyb20uc2V0KHN0YXJ0S2V5LCBudWxsKTtcblxuICB3aGlsZSAocXVldWUubGVuZ3RoID4gMCkge1xuICAgIGNvbnN0IGN1cnIgPSBxdWV1ZS5zaGlmdCgpITtcbiAgICBpZiAoY3VyciA9PT0gZ29hbEtleSkge1xuICAgICAgY29uc3QgcmVzdWx0OiBBeGlhbENvb3JkW10gPSBbXTtcbiAgICAgIGxldCBrOiBzdHJpbmcgfCBudWxsID0gY3VycjtcbiAgICAgIHdoaWxlIChrKSB7XG4gICAgICAgIGNvbnN0IHQgPSB0aWxlcy5nZXQoayk7XG4gICAgICAgIGlmICh0KSByZXN1bHQucHVzaCh7IHE6IHQucSwgcjogdC5yIH0pO1xuICAgICAgICBrID0gY2FtZUZyb20uZ2V0KGspID8/IG51bGw7XG4gICAgICB9XG4gICAgICByZXN1bHQucmV2ZXJzZSgpO1xuICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICB9XG5cbiAgICBjb25zdCB0aWxlID0gdGlsZXMuZ2V0KGN1cnIpO1xuICAgIGlmICghdGlsZSkgY29udGludWU7XG4gICAgZm9yIChjb25zdCBuIG9mIGhleE5laWdoYm9ycyh0aWxlLnEsIHRpbGUucikpIHtcbiAgICAgIGNvbnN0IG5rID0gaGV4S2V5KG4ucSwgbi5yKTtcbiAgICAgIGlmICghdGlsZXMuaGFzKG5rKSB8fCBjYW1lRnJvbS5oYXMobmspKSBjb250aW51ZTtcbiAgICAgIGlmICghYWxsb3dCbG9ja2VkICYmIGJsb2NrZWRLZXlzLmhhcyhuaykgJiYgbmsgIT09IGdvYWxLZXkpIGNvbnRpbnVlO1xuICAgICAgY2FtZUZyb20uc2V0KG5rLCBjdXJyKTtcbiAgICAgIHF1ZXVlLnB1c2gobmspO1xuICAgIH1cbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cblxuLyoqIENvbXB1dGUgdGhlIDYgdmVydGljZXMgb2YgYSBmbGF0LXRvcCBoZXggZm9yIGRyYXdpbmcgKi9cbmV4cG9ydCBmdW5jdGlvbiBoZXhDb3JuZXJzKGN4OiBudW1iZXIsIGN5OiBudW1iZXIsIHNpemU6IG51bWJlcik6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4ge1xuICBjb25zdCBwdHM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4gPSBbXTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICBjb25zdCBhbmdsZSA9IChNYXRoLlBJIC8gMTgwKSAqICg2MCAqIGkpO1xuICAgIHB0cy5wdXNoKHtcbiAgICAgIHg6IGN4ICsgc2l6ZSAqIE1hdGguY29zKGFuZ2xlKSxcbiAgICAgIHk6IGN5ICsgc2l6ZSAqIE1hdGguc2luKGFuZ2xlKSxcbiAgICB9KTtcbiAgfVxuICByZXR1cm4gcHRzO1xufVxuIiwgImltcG9ydCB7IFdhdmVEZWZpbml0aW9uIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBXQUdPTl9DT05GSUcgPSB7XG4gIGNyb3NzYm93OiB7XG4gICAgbmFtZTogJ0Nyb3NzYm93IFdhZ29uJyxcbiAgICBjb3N0OiA0MCxcbiAgICBiYXNlSHA6IDEzMCxcbiAgICByYW5nZUhleGVzOiAyLjY1LFxuICAgIGhhbGZBcmNEZWc6IDQ4LFxuICAgIGRhbWFnZTogMTgsXG4gICAgZmlyZUludGVydmFsOiAwLjcyLFxuICAgIGFybW9yUGllcmNpbmc6IGZhbHNlLFxuICAgIHNsb3dEdXJhdGlvbjogMS40LFxuICB9LFxuICBjYW5ub246IHtcbiAgICBuYW1lOiAnSGFuZC1DYW5ub24gV2Fnb24nLFxuICAgIGNvc3Q6IDY1LFxuICAgIGJhc2VIcDogMTc1LFxuICAgIHJhbmdlSGV4ZXM6IDEuODUsXG4gICAgaGFsZkFyY0RlZzogMzgsXG4gICAgZGFtYWdlOiA0NixcbiAgICBmaXJlSW50ZXJ2YWw6IDEuMzUsXG4gICAgYXJtb3JQaWVyY2luZzogdHJ1ZSxcbiAgICBzbG93RHVyYXRpb246IDAuNCxcbiAgfSxcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBFTkVNWV9DT05GSUcgPSB7XG4gIGZvb3Q6IHtcbiAgICBuYW1lOiAnRm9vdCBTb2xkaWVyJyxcbiAgICBocDogNjIsXG4gICAgc3BlZWQ6IDQ0LFxuICAgIGFybW9yOiAwLFxuICAgIGRhbWFnZTogMTIsXG4gICAgYXR0YWNrSW50ZXJ2YWw6IDEuMSxcbiAgICByZXdhcmQ6IDEwLFxuICB9LFxuICByaWRlcjoge1xuICAgIG5hbWU6ICdNb3VudGVkIFJpZGVyJyxcbiAgICBocDogNTgsXG4gICAgc3BlZWQ6IDc0LFxuICAgIGFybW9yOiAwLjEsXG4gICAgZGFtYWdlOiAxNCxcbiAgICBhdHRhY2tJbnRlcnZhbDogMC45NSxcbiAgICByZXdhcmQ6IDE0LFxuICB9LFxuICBrbmlnaHQ6IHtcbiAgICBuYW1lOiAnQXJtb3JlZCBLbmlnaHQnLFxuICAgIGhwOiAxNTUsXG4gICAgc3BlZWQ6IDMzLFxuICAgIGFybW9yOiAwLjUsXG4gICAgZGFtYWdlOiAyMixcbiAgICBhdHRhY2tJbnRlcnZhbDogMS4yNSxcbiAgICByZXdhcmQ6IDIyLFxuICB9LFxufSBhcyBjb25zdDtcblxuLyoqXG4gKiA2IGhhbmRjcmFmdGVkIHdhdmVzIHRoYXQgcHJvZ3Jlc3NpdmVseSBpbnRyb2R1Y2UgZW5lbWllcyAmIHRhY3RpY2FsIGdlb21ldHJ5IGNoYWxsZW5nZXMuXG4gKiBTcGF3biBpbmRpY2VzOiAwID0gRWFzdC1ORSAoNCwtMiksIDEgPSBTRSAoMiwyKSwgMiA9IFNXICgtMiw0KSwgMyA9IFctU1cgKC00LDIpLCA0ID0gTlcgKC0yLC0yKSwgNSA9IE5FICgyLC00KVxuICovXG5leHBvcnQgY29uc3QgV0FWRVM6IFdhdmVEZWZpbml0aW9uW10gPSBbXG4gIHtcbiAgICB3YXZlTnVtYmVyOiAxLFxuICAgIHRpdGxlOiAnRWFzdGVybiBQcm9iZScsXG4gICAgcmV3YXJkOiA1NSxcbiAgICBncm91cHM6IFtcbiAgICAgIHsga2luZDogJ2Zvb3QnLCBjb3VudDogNSwgaW50ZXJ2YWw6IDEuNSwgZGVsYXk6IDAuNCwgc3Bhd25JbmRleDogMCB9LFxuICAgICAgeyBraW5kOiAnZm9vdCcsIGNvdW50OiAzLCBpbnRlcnZhbDogMS43LCBkZWxheTogMi41LCBzcGF3bkluZGV4OiAxIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHdhdmVOdW1iZXI6IDIsXG4gICAgdGl0bGU6ICdGbGFua2luZyBSaWRlcnMnLFxuICAgIHJld2FyZDogNjUsXG4gICAgaW50cm9Db25jZXB0OiAnY2F2YWxyeV9nYXBzJyxcbiAgICBncm91cHM6IFtcbiAgICAgIHsga2luZDogJ2Zvb3QnLCBjb3VudDogNSwgaW50ZXJ2YWw6IDEuMywgZGVsYXk6IDAuMywgc3Bhd25JbmRleDogMCB9LFxuICAgICAgeyBraW5kOiAncmlkZXInLCBjb3VudDogNCwgaW50ZXJ2YWw6IDEuNiwgZGVsYXk6IDEuOCwgc3Bhd25JbmRleDogMiB9LFxuICAgICAgeyBraW5kOiAnZm9vdCcsIGNvdW50OiA0LCBpbnRlcnZhbDogMS40LCBkZWxheTogNC4wLCBzcGF3bkluZGV4OiAxIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHdhdmVOdW1iZXI6IDMsXG4gICAgdGl0bGU6ICdJcm9uIFZhbmd1YXJkJyxcbiAgICByZXdhcmQ6IDc1LFxuICAgIGludHJvQ29uY2VwdDogJ2hhbmRfY2Fubm9uJyxcbiAgICBncm91cHM6IFtcbiAgICAgIHsga2luZDogJ2tuaWdodCcsIGNvdW50OiAzLCBpbnRlcnZhbDogMi4zLCBkZWxheTogMC41LCBzcGF3bkluZGV4OiAwIH0sXG4gICAgICB7IGtpbmQ6ICdmb290JywgY291bnQ6IDYsIGludGVydmFsOiAxLjIsIGRlbGF5OiAxLjIsIHNwYXduSW5kZXg6IDEgfSxcbiAgICAgIHsga2luZDogJ3JpZGVyJywgY291bnQ6IDMsIGludGVydmFsOiAxLjYsIGRlbGF5OiA0LjUsIHNwYXduSW5kZXg6IDUgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgd2F2ZU51bWJlcjogNCxcbiAgICB0aXRsZTogJ1RocmVlLVdheSBFbmNpcmNsZW1lbnQnLFxuICAgIHJld2FyZDogODUsXG4gICAgaW50cm9Db25jZXB0OiAncmVkZXBsb3knLFxuICAgIGdyb3VwczogW1xuICAgICAgeyBraW5kOiAnZm9vdCcsIGNvdW50OiA2LCBpbnRlcnZhbDogMS4xNSwgZGVsYXk6IDAuMywgc3Bhd25JbmRleDogMyB9LFxuICAgICAgeyBraW5kOiAncmlkZXInLCBjb3VudDogNSwgaW50ZXJ2YWw6IDEuNCwgZGVsYXk6IDEuNSwgc3Bhd25JbmRleDogNCB9LFxuICAgICAgeyBraW5kOiAna25pZ2h0JywgY291bnQ6IDMsIGludGVydmFsOiAyLjIsIGRlbGF5OiAyLjgsIHNwYXduSW5kZXg6IDEgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgd2F2ZU51bWJlcjogNSxcbiAgICB0aXRsZTogJ0hlYXZ5IFNpZWdlIFB1c2gnLFxuICAgIHJld2FyZDogOTUsXG4gICAgZ3JvdXBzOiBbXG4gICAgICB7IGtpbmQ6ICdrbmlnaHQnLCBjb3VudDogNCwgaW50ZXJ2YWw6IDIuMCwgZGVsYXk6IDAuNCwgc3Bhd25JbmRleDogMCB9LFxuICAgICAgeyBraW5kOiAna25pZ2h0JywgY291bnQ6IDMsIGludGVydmFsOiAyLjIsIGRlbGF5OiAxLjYsIHNwYXduSW5kZXg6IDMgfSxcbiAgICAgIHsga2luZDogJ3JpZGVyJywgY291bnQ6IDUsIGludGVydmFsOiAxLjMsIGRlbGF5OiAzLjAsIHNwYXduSW5kZXg6IDIgfSxcbiAgICAgIHsga2luZDogJ2Zvb3QnLCBjb3VudDogNywgaW50ZXJ2YWw6IDEuMCwgZGVsYXk6IDQuMiwgc3Bhd25JbmRleDogNSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICB3YXZlTnVtYmVyOiA2LFxuICAgIHRpdGxlOiAnR3JhbmQgSGlsbHRvcCBBc3NhdWx0JyxcbiAgICByZXdhcmQ6IDEyMCxcbiAgICBncm91cHM6IFtcbiAgICAgIHsga2luZDogJ2Zvb3QnLCBjb3VudDogNiwgaW50ZXJ2YWw6IDEuMCwgZGVsYXk6IDAuMywgc3Bhd25JbmRleDogMCB9LFxuICAgICAgeyBraW5kOiAna25pZ2h0JywgY291bnQ6IDQsIGludGVydmFsOiAyLjAsIGRlbGF5OiAwLjksIHNwYXduSW5kZXg6IDEgfSxcbiAgICAgIHsga2luZDogJ3JpZGVyJywgY291bnQ6IDUsIGludGVydmFsOiAxLjIsIGRlbGF5OiAyLjAsIHNwYXduSW5kZXg6IDIgfSxcbiAgICAgIHsga2luZDogJ2tuaWdodCcsIGNvdW50OiA0LCBpbnRlcnZhbDogMi4wLCBkZWxheTogMy4yLCBzcGF3bkluZGV4OiAzIH0sXG4gICAgICB7IGtpbmQ6ICdyaWRlcicsIGNvdW50OiA0LCBpbnRlcnZhbDogMS4zLCBkZWxheTogNC42LCBzcGF3bkluZGV4OiA0IH0sXG4gICAgICB7IGtpbmQ6ICdmb290JywgY291bnQ6IDYsIGludGVydmFsOiAxLjAsIGRlbGF5OiA1LjUsIHNwYXduSW5kZXg6IDUgfSxcbiAgICBdLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgeyBDb25jZXB0Q2FyZCwgQ29uY2VwdElkLCBUdXRvcmlhbFN0ZXAgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfQ0FSRFM6IFJlY29yZDxDb25jZXB0SWQsIENvbmNlcHRDYXJkPiA9IHtcbiAgaGlnaF9ncm91bmQ6IHtcbiAgICBpZDogJ2hpZ2hfZ3JvdW5kJyxcbiAgICBraWNrZXI6ICdFbGV2YXRpb24gJiBTaWdodGxpbmVzJyxcbiAgICB0aXRsZTogJ0hpZ2gtR3JvdW5kIEFkdmFudGFnZScsXG4gICAgYm9keTogJ1dhZ29ucyBwYXJrZWQgb24gdGhlIGVsZXZhdGVkIGhpbGx0b3AgcmluZ3MgKG1hcmtlZCB3aXRoIHdhcm0gb2NocmUgY29udG91ciBsaW5lcykgc2hvb3QgMjUlIGZhcnRoZXIgYW5kIGRlYWwgMjAlIG1vcmUgZGFtYWdlIHRoYW4gd2Fnb25zIGluIHRoZSBsb3dsYW5kcy4gRW5lbWllcyBhbHNvIGNsaW1iIHVwaGlsbCBtb3JlIHNsb3dseSEnLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdSZWFsLVdvcmxkIEVuZ2luZWVyaW5nOiBTdXJ2ZXlvcnMsIGZpcmUgbG9va291dHMsIGFuZCBjZWxsLXBob25lIHRvd2VycyBhcmUgYnVpbHQgb24gaGlsbHRvcHMgZm9yIHRoZSBleGFjdCBzYW1lIHJlYXNvblx1MjAxNGhpZ2hlciBlbGV2YXRpb24gaW5jcmVhc2VzIGxpbmUtb2Ytc2lnaHQgZGlzdGFuY2UgYW5kIHNpZ25hbCBjb3ZlcmFnZS4nLFxuICB9LFxuICBjaGFpbmluZzoge1xuICAgIGlkOiAnY2hhaW5pbmcnLFxuICAgIGtpY2tlcjogJ1BlcmltZXRlciBHZW9tZXRyeScsXG4gICAgdGl0bGU6ICdDaGFpbmVkIEludGVybG9ja2luZyBXYWxscycsXG4gICAgYm9keTogJ1doZW4gdHdvIHdhZ29ucyBzaXQgb24gYWRqYWNlbnQgaGV4ZXMsIHlvdXIgZW5naW5lZXJzIGxvY2sgdGhlaXIgaXJvbiBjaGFpbnMgdG9nZXRoZXIhIENoYWluZWQgd2Fnb25zIGZvcm0gYSBjb250aW51b3VzIGJhcnJpZXIgdGhhdCBmb3JjZXMgZW5lbWllcyB0byB3YWxrIGFyb3VuZFx1MjAxNGFuZCBlYWNoIGNoYWluIGxpbmsgYm9vc3RzIHN0cnVjdHVyYWwgc3RyZW5ndGggYnkgKzM1JS4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdSZWFsLVdvcmxkIEVuZ2luZWVyaW5nOiBMaW5raW5nIG1vZHVsYXIgYmxvY2tzIHRvZ2V0aGVyIGRpc3RyaWJ1dGVzIHB1c2hpbmcgZm9yY2VzIGFjcm9zcyB0aGUgd2hvbGUgc3RydWN0dXJlLCBqdXN0IGxpa2UgaW50ZXJsb2NraW5nIExlZ28gYnJpY2tzLCBzZWF3YWxsIHRldHJhcG9kcywgb3IgYnJpZGdlIHRydXNzZXMuJyxcbiAgfSxcbiAgY3Jvc3NmaXJlOiB7XG4gICAgaWQ6ICdjcm9zc2ZpcmUnLFxuICAgIGtpY2tlcjogJ092ZXJsYXBwaW5nIEFuZ2xlcycsXG4gICAgdGl0bGU6ICdJbnRlcmxvY2tpbmcgQ3Jvc3NmaXJlIEFyY3MnLFxuICAgIGJvZHk6ICdFYWNoIHdhZ29uIGNvdmVycyBhIHdlZGdlLXNoYXBlZCBmaXJpbmcgYXJjLiBXaGVyZSB0d28gb3IgbW9yZSBhcmNzIG92ZXJsYXAgKGdsb3dpbmcgZ29sZCBvbiB0aGUgbWFwKSwgZW5lbWllcyBhcmUgY2F1Z2h0IGluIENyb3NzZmlyZSBhbmQgdGFrZSArMzAlIGJvbnVzIGRhbWFnZSEgQWltIG5laWdoYm9yaW5nIHdhZ29ucyBzbyB0aGVpciBhcmNzIGNyb3NzIGluIGZyb250IG9mIHdlYWsgc3BvdHMuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnUmVhbC1Xb3JsZCBHZW9tZXRyeTogU2VjdXJpdHkgY2FtZXJhcywgbGlnaHRob3VzZSBiZWFtcywgYW5kIHN0YWRpdW0gZmxvb2RsaWdodHMgdXNlIG92ZXJsYXBwaW5nIGFuZ2xlcyBzbyB0aGVyZSBhcmUgemVybyBibGluZCBzcG90cy4nLFxuICB9LFxuICByZWRlcGxveToge1xuICAgIGlkOiAncmVkZXBsb3knLFxuICAgIGtpY2tlcjogJ0FkYXB0aXZlIEVuZ2luZWVyaW5nJyxcbiAgICB0aXRsZTogJ1JhcGlkIFJlZGVwbG95bWVudCcsXG4gICAgYm9keTogJ0Egd2Fnb24gZm9ydCBpcyBtb2JpbGUhIEJldHdlZW4gd2F2ZXMsIHlvdSBjYW4gZnJlZWx5IHJvdGF0ZSBvciBtb3ZlIGFueSB3YWdvbiB0byBmYWNlIG5ldyBlbmVteSBkaXJlY3Rpb25zLiBFdmVuIGR1cmluZyBiYXR0bGUsIHlvdSBjYW4gc3BlbmQgMTUgVGltYmVyIHRvIHJhcGlkbHkgc2hpZnQgYSB3YWdvbiBhbmQgcGx1ZyBhIHN1ZGRlbiBnYXAuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnUmVhbC1Xb3JsZCBTeXN0ZW1zOiBFbWVyZ2VuY3kgcGxhbm5lcnMgdXNlIG1vdmFibGUgZmxvb2QgYmFycmllcnMgYW5kIG1vZHVsYXIgaG9zcGl0YWwgdGVudHMgc28gZGVmZW5zZXMgY2FuIGJlIHJlY29uZmlndXJlZCBxdWlja2x5IHdoZW4gY29uZGl0aW9ucyBjaGFuZ2UuJyxcbiAgfSxcbiAgaGFuZF9jYW5ub246IHtcbiAgICBpZDogJ2hhbmRfY2Fubm9uJyxcbiAgICBraWNrZXI6ICdGb3JjZSAmIFBlbmV0cmF0aW9uJyxcbiAgICB0aXRsZTogJ0hhbmQtQ2Fubm9uIEFybW9yIFBpZXJjaW5nJyxcbiAgICBib2R5OiAnSGVhdnkgQXJtb3JlZCBLbmlnaHRzIGRlZmxlY3QgNTAlIG9mIGxpZ2h0IGNyb3NzYm93IGJvbHRzIHdpdGggdGhlaXIgc3RlZWwgcGxhdGUuIFBsYWNlIEhhbmQtQ2Fubm9uIFdhZ29ucyBuZWFyIGNob2tlcG9pbnRzXHUyMDE0dGhlaXIgc2hvcnQtcmFuZ2UgYmxhY2stcG93ZGVyIGJsYXN0cyBwdW5jaCBzdHJhaWdodCB0aHJvdWdoIGFybW9yIGFuZCBrbm9jayBrbmlnaHRzIGJhY2shJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnUmVhbC1Xb3JsZCBQaHlzaWNzOiBDb25jZW50cmF0ZWQgaW1wYWN0IGZvcmNlIG92ZXIgYSBzaG9ydCBkaXN0YW5jZSB0cmFuc2ZlcnMgbXVjaCBoaWdoZXIgbW9tZW50dW0gdGhhbiBsaWdodCBwcm9qZWN0aWxlcywgc2ltaWxhciB0byBob3cgYSBoZWF2eSBzbGVkZ2VoYW1tZXIgZHJpdmVzIGEgc3R1YmJvcm4gd29vZGVuIHN0YWtlLicsXG4gIH0sXG4gIGNhdmFscnlfZ2Fwczoge1xuICAgIGlkOiAnY2F2YWxyeV9nYXBzJyxcbiAgICBraWNrZXI6ICdQZXJpbWV0ZXIgU2VjdXJpdHknLFxuICAgIHRpdGxlOiAnTW91bnRlZCBSaWRlcnMgJiBHYXAgUHJvYmluZycsXG4gICAgYm9keTogJ0Zhc3QgTW91bnRlZCBSaWRlcnMgZ2FsbG9wIGFyb3VuZCB5b3VyIHBlcmltZXRlciBodW50aW5nIGZvciB1bmNoYWluZWQgZ2Fwcy4gVXNlIGNoYWluZWQgd2Fnb25zIHRvIGZ1bm5lbCB0aGVtIGludG8gbmFycm93IGxhbmVzLCBhbmQgcGluIHRoZW0gZG93biB3aXRoIHNsb3dpbmcgQ3Jvc3Nib3cgdm9sbGV5cyEnLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdSZWFsLVdvcmxkIERlc2lnbjogVHJhZmZpYyByb3VuZGFib3V0cyBhbmQgcml2ZXIgbGV2ZWVzIGRlbGliZXJhdGVseSBndWlkZSBmYXN0LW1vdmluZyBmbG93cyBhbG9uZyBjb250cm9sbGVkIGN1cnZlcyByYXRoZXIgdGhhbiBsZXR0aW5nIHRoZW0gY3V0IHN0cmFpZ2h0IHRocm91Z2ggdnVsbmVyYWJsZSBhcmVhcy4nLFxuICB9LFxuICBicmVhY2hfY291bnRlcjoge1xuICAgIGlkOiAnYnJlYWNoX2NvdW50ZXInLFxuICAgIGtpY2tlcjogJ1Jlc2lsaWVuY2UgJiBSZWNvdmVyeScsXG4gICAgdGl0bGU6ICdSZXBhaXIgJiBLZWVwIENvdW50ZXItQXR0YWNrJyxcbiAgICBib2R5OiAnSWYgZW5lbWllcyBiYXR0ZXIgYSB3YWdvbiB3YWxsLCB1c2UgdGhlIFJlcGFpciBUb29sICgxNSBUaW1iZXIpIHRvIG1lbmQgY3JhY2tlZCBvYWsgcGxhbmtzIGJlZm9yZSBhIGJyZWFjaCBvcGVucy4gV2hlbiB5b3VyIEtlZXAgQ291bnRlci1BdHRhY2sgbWV0ZXIgaGl0cyAxMDAlLCBzb3VuZCB0aGUgaG9ybiB0byBwdXNoIGVuZW1pZXMgYmFjayBhbmQgcmFsbHkgYWxsIGNoYWluZWQgd2Fnb25zIScsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ1JlYWwtV29ybGQgV29ya2Zsb3c6IEdvb2QgZW5naW5lZXJzIGFsd2F5cyBwYWlyIHN0cm9uZyBpbml0aWFsIGRlc2lnbiB3aXRoIHByZXZlbnRpdmUgbWFpbnRlbmFuY2UgYW5kIGEgYmFja3VwIGNvbnRpbmdlbmN5IHBsYW4uJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUX09SREVSOiBDb25jZXB0SWRbXSA9IFtcbiAgJ2hpZ2hfZ3JvdW5kJyxcbiAgJ2NoYWluaW5nJyxcbiAgJ2Nyb3NzZmlyZScsXG4gICdjYXZhbHJ5X2dhcHMnLFxuICAncmVkZXBsb3knLFxuICAnaGFuZF9jYW5ub24nLFxuICAnYnJlYWNoX2NvdW50ZXInLFxuXTtcblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIGluZGV4OiAwLFxuICAgIHRpdGxlOiAnU3RlcCAxOiBDbGFpbSB0aGUgSGlnaCBHcm91bmQnLFxuICAgIHRleHQ6ICdUYXAgdGhlIGdsb3dpbmcgZ29sZGVuIGhpbGx0b3AgaGV4IChlYXN0IG9mIHRoZSBLZWVwKSB0byBzbmFwIHlvdXIgZmlyc3QgQ3Jvc3Nib3cgV2Fnb24gb250byBIaWdoIEdyb3VuZCBmb3IgKzI1JSByYW5nZSEnLFxuICAgIGhpZ2hsaWdodEhleGVzOiBbJzIsLTEnXSxcbiAgICByZXF1aXJlZEFjdGlvbjogJ3BsYWNlX2ZpcnN0JyxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAxLFxuICAgIHRpdGxlOiAnU3RlcCAyOiBDaGFpbiBhbiBJbnRlcmxvY2tpbmcgV2FsbCcsXG4gICAgdGV4dDogJ05vdyBwbGFjZSBhIHNlY29uZCBDcm9zc2JvdyBXYWdvbiByaWdodCBiZXNpZGUgaXQgb24gdGhlIGdsb3dpbmcgaGV4LiBXYXRjaCB0aGUgaXJvbiBjaGFpbiBsb2NrIGFuZCB0aGUgZ29sZGVuIENyb3NzZmlyZSBvdmVybGFwIGFwcGVhciEnLFxuICAgIGhpZ2hsaWdodEhleGVzOiBbJzIsMCddLFxuICAgIHJlcXVpcmVkQWN0aW9uOiAnY2hhaW5fc2Vjb25kJyxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAyLFxuICAgIHRpdGxlOiAnU3RlcCAzOiBBaW0gJiBUZXN0IFlvdXIgR2VvbWV0cnknLFxuICAgIHRleHQ6ICdHcmVhdCEgTm90aWNlIHRoZSBnb2xkZW4gaGV4ZXMgd2hlcmUgYm90aCBmaXJpbmcgYXJjcyBvdmVybGFwICgrMzAlIENyb3NzZmlyZSBkYW1hZ2UpLiBZb3UgY2FuIHBsYWNlIGEgM3JkIHdhZ29uIG9yIHRhcCBcIlN0YXJ0IFdhdmUgMVwiIG5vdyEnLFxuICAgIGhpZ2hsaWdodEhleGVzOiBbJzEsMSddLFxuICAgIHJlcXVpcmVkQWN0aW9uOiAnc3RhcnRfd2F2ZScsXG4gIH0sXG5dO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnd2Fnb25fcGxhY2UnXG4gIHwgJ2NoYWluX2xvY2snXG4gIHwgJ2Nyb3NzYm93X2ZpcmUnXG4gIHwgJ2Nhbm5vbl9maXJlJ1xuICB8ICdoaXRfZW5lbXknXG4gIHwgJ2hpdF9hcm1vcidcbiAgfCAncmVwYWlyX2hhbW1lcidcbiAgfCAnaG9ybl9jaGFyZ2UnXG4gIHwgJ3VpX2NsaWNrJ1xuICB8ICd3YXZlX2NsZWFyJztcblxuY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzYsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3dhZ2VuYnVyZ19tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDU1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1nci5sb2FkKHtcbiAgICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV93YWdlbmJ1cmcubXAzJyxcbiAgICAgICAgd2Fnb25fcGxhY2U6ICdhc3NldHMvYXVkaW8vd2Fnb25fcGxhY2Uud2F2JyxcbiAgICAgICAgY2hhaW5fbG9jazogJ2Fzc2V0cy9hdWRpby9jaGFpbl9sb2NrLndhdicsXG4gICAgICAgIGNyb3NzYm93X2ZpcmU6ICdhc3NldHMvYXVkaW8vY3Jvc3Nib3dfZmlyZS53YXYnLFxuICAgICAgICBjYW5ub25fZmlyZTogJ2Fzc2V0cy9hdWRpby9jYW5ub25fZmlyZS53YXYnLFxuICAgICAgICBoaXRfZW5lbXk6ICdhc3NldHMvYXVkaW8vaGl0X2VuZW15LndhdicsXG4gICAgICAgIGhpdF9hcm1vcjogJ2Fzc2V0cy9hdWRpby9oaXRfYXJtb3Iud2F2JyxcbiAgICAgICAgcmVwYWlyX2hhbW1lcjogJ2Fzc2V0cy9hdWRpby9yZXBhaXJfaGFtbWVyLndhdicsXG4gICAgICAgIGhvcm5fY2hhcmdlOiAnYXNzZXRzL2F1ZGlvL2hvcm5fY2hhcmdlLndhdicsXG4gICAgICAgIHVpX2NsaWNrOiAnYXNzZXRzL2F1ZGlvL3VpX2NsaWNrLndhdicsXG4gICAgICAgIHdhdmVfY2xlYXI6ICdhc3NldHMvYXVkaW8vd2F2ZV9jbGVhci53YXYnLFxuICAgICAgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgbG9hZCBpc3N1ZXMgaW4gcmVzdHJpY3RlZC9oZWFkbGVzcyBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KGtleSwge1xuICAgICAgdm9sdW1lOiBvcHRzPy52b2x1bWUgPz8gMC43NSxcbiAgICAgIGppdHRlcjogb3B0cz8uaml0dGVyID8/IDAuMDYsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgICBpZiAoIW11dGVkICYmICF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB9XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgZ2FtZUF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBDT05DRVBUX0NBUkRTLCBDT05DRVBUX09SREVSIH0gZnJvbSAnLi9lZHVjYXRpb24nO1xuaW1wb3J0IHsgQ29uY2VwdElkLCBIdWRTbmFwc2hvdCwgVG9vbE1vZGUsIFR1dG9yaWFsU3RlcCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBVSUNvbnRyb2xsZXIgZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHRpdGxlQmVzdFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWJlc3Qtc2NvcmUnKSE7XG4gIHByaXZhdGUgYnRuUGxheVN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcbiAgcHJpdmF0ZSBzdGF0V2F2ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXdhdmUnKSE7XG4gIHByaXZhdGUgc3RhdEtlZXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1rZWVwJykhO1xuICBwcml2YXRlIHN0YXRTdXBwbHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1zdXBwbHknKSE7XG4gIHByaXZhdGUgc3RhdFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtc2NvcmUnKSE7XG5cbiAgcHJpdmF0ZSBidG5BcmNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hcmNzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuR2xvc3NhcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdHV0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0dXRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdGl0bGUnKSE7XG4gIHByaXZhdGUgdHV0U3RlcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcCcpITtcbiAgcHJpdmF0ZSB0dXRUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC10ZXh0JykhO1xuICBwcml2YXRlIGJ0blR1dFNraXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXR1dC1za2lwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBpbnNwZWN0b3IgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2Fnb24taW5zcGVjdG9yJykhO1xuICBwcml2YXRlIGluc3BOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtbmFtZScpITtcbiAgcHJpdmF0ZSBpbnNwU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3Atc3ViJykhO1xuICBwcml2YXRlIGJ0blJvdExlZnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJvdC1sZWZ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUm90UmlnaHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJvdC1yaWdodCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlZGVwbG95ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZWRlcGxveScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlcGFpck9uZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVwYWlyLW9uZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blNhbHZhZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNhbHZhZ2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRvb2xDcm9zc2JvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b29sLWNyb3NzYm93JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgdG9vbENhbm5vbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b29sLWNhbm5vbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRvb2xTZWxlY3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9vbC1zZWxlY3QnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSB0b29sUmVwYWlyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rvb2wtcmVwYWlyJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ291bnRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY291bnRlcicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGNvdW50ZXJMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb3VudGVyLWxhYmVsJykhO1xuICBwcml2YXRlIGJ0blN0YXJ0V2F2ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtd2F2ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHdhdmVCdG5OYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dhdmUtYnRuLW5hbWUnKSE7XG4gIHByaXZhdGUgd2F2ZUJ0blN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3YXZlLWJ0bi1zdWInKSE7XG5cbiAgcHJpdmF0ZSBjb25jZXB0TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBjb25jZXB0S2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQta2lja2VyJykhO1xuICBwcml2YXRlIGNvbmNlcHRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXRpdGxlJykhO1xuICBwcml2YXRlIGNvbmNlcHRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtYm9keScpITtcbiAgcHJpdmF0ZSBjb25jZXB0UmVhbHdvcmxkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtcmVhbHdvcmxkJykhO1xuICBwcml2YXRlIGJ0bkNvbmNlcHRPayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29uY2VwdC1vaycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZ2xvc3NhcnlNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBnbG9zc2FyeUxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbGlzdCcpITtcbiAgcHJpdmF0ZSBidG5HbG9zc2FyeUNsb3NlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeS1jbG9zZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgcmVzdWx0TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzdWx0LW1vZGFsJykhO1xuICBwcml2YXRlIHJlc3VsdEtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN1bHQta2lja2VyJykhO1xuICBwcml2YXRlIHJlc3VsdFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC10aXRsZScpITtcbiAgcHJpdmF0ZSByZXN1bHRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VsdC1ib2R5JykhO1xuICBwcml2YXRlIHJlc1Njb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1zY29yZScpITtcbiAgcHJpdmF0ZSByZXNHcmFkZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtZ3JhZGUnKSE7XG4gIHByaXZhdGUgcmVzQ3Jvc3NmaXJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1jcm9zc2ZpcmUnKSE7XG4gIHByaXZhdGUgcmVzQ2hhaW5zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1jaGFpbnMnKSE7XG4gIHByaXZhdGUgYnRuUGxheUFnYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0b2FzdEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1iYW5uZXInKSE7XG4gIHByaXZhdGUgdG9hc3RUaW1lb3V0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzY2VuZVJlYWR5ID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLmJ1aWxkR2xvc3NhcnkoKTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b24oKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTY2VuZVJlYWR5KHJlYWR5OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZVJlYWR5ID0gcmVhZHk7XG4gICAgdGhpcy5idG5QbGF5U3RhcnQuZGlzYWJsZWQgPSAhcmVhZHk7XG4gIH1cblxuICBwdWJsaWMgc2V0QmVzdFNjb3JlKHNjb3JlOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlQmVzdFNjb3JlLnRleHRDb250ZW50ID0gYEJlc3QgR2VvbWV0cnkgU2NvcmU6ICR7c2NvcmV9YDtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRHbG9zc2FyeSgpOiB2b2lkIHtcbiAgICB0aGlzLmdsb3NzYXJ5TGlzdC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGlkIG9mIENPTkNFUFRfT1JERVIpIHtcbiAgICAgIGNvbnN0IGMgPSBDT05DRVBUX0NBUkRTW2lkXTtcbiAgICAgIGNvbnN0IGRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgZGl2LmNsYXNzTmFtZSA9ICdnbG9zc2FyeS1pdGVtJztcbiAgICAgIGRpdi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS10ZXJtXCI+JHtjLnRpdGxlfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktZGVmXCI+JHtjLmJvZHl9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1yd1wiPiR7Yy5yZWFsV29ybGR9PC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5nbG9zc2FyeUxpc3QuYXBwZW5kQ2hpbGQoZGl2KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRBY3Rpb24gPSAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuc2NlbmVSZWFkeSkgcmV0dXJuO1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBnYW1lQXVkaW8ucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5odWRUb3Auc3R5bGUuZGlzcGxheSA9ICdmbGV4JztcbiAgICAgIHRoaXMuaHVkQm90dG9tLnN0eWxlLmRpc3BsYXkgPSAnZmxleCc7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXJ0LWdhbWUnKTtcbiAgICB9O1xuXG4gICAgdGhpcy5idG5QbGF5U3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBzdGFydEFjdGlvbik7XG5cbiAgICB0aGlzLnRvb2xDcm9zc2Jvdy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5lbWl0KCdzZWxlY3QtdG9vbCcsICdjcm9zc2JvdycgYXMgVG9vbE1vZGUpO1xuICAgIH0pO1xuICAgIHRoaXMudG9vbENhbm5vbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5lbWl0KCdzZWxlY3QtdG9vbCcsICdjYW5ub24nIGFzIFRvb2xNb2RlKTtcbiAgICB9KTtcbiAgICB0aGlzLnRvb2xTZWxlY3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuZW1pdCgnc2VsZWN0LXRvb2wnLCAnc2VsZWN0JyBhcyBUb29sTW9kZSk7XG4gICAgfSk7XG4gICAgdGhpcy50b29sUmVwYWlyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NlbGVjdC10b29sJywgJ3JlcGFpcicgYXMgVG9vbE1vZGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Db3VudGVyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbWl0KCd0cmlnZ2VyLWNvdW50ZXInKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0blN0YXJ0V2F2ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5lbWl0KCdzdGFydC13YXZlJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkFyY3MuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuZW1pdCgndG9nZ2xlLWFyY3MnKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bkdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgICAgdGhpcy5lbWl0KCdtb2RhbC1vcGVuJywgdHJ1ZSk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5HbG9zc2FyeUNsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5lbWl0KCdtb2RhbC1vcGVuJywgZmFsc2UpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVHV0U2tpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5lbWl0KCdza2lwLXR1dG9yaWFsJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJvdExlZnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuZW1pdCgncm90YXRlLXNlbGVjdGVkJywgLTEpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuUm90UmlnaHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuZW1pdCgncm90YXRlLXNlbGVjdGVkJywgMSk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5SZWRlcGxveS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5lbWl0KCdiZWdpbi1yZWRlcGxveScpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuUmVwYWlyT25lLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbWl0KCdyZXBhaXItc2VsZWN0ZWQnKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0blNhbHZhZ2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuZW1pdCgnc2FsdmFnZS1zZWxlY3RlZCcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Db25jZXB0T2suYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuZW1pdCgnbW9kYWwtb3BlbicsIGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGxheUFnYWluLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLnJlc3VsdE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuZW1pdCgncmVzdGFydC1nYW1lJyk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU11dGVCdXR0b24oKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gZ2FtZUF1ZGlvLmlzTXV0ZWQoKSA/ICdNdXRlZCcgOiAnQXVkaW8nO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUh1ZChzbmFwOiBIdWRTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdFdhdmUudGV4dENvbnRlbnQgPSBgJHtzbmFwLndhdmV9IC8gJHtzbmFwLm1heFdhdmVzfWA7XG4gICAgY29uc3QgaHBQY3QgPSBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKChzbmFwLmtlZXBIcCAvIHNuYXAua2VlcE1heEhwKSAqIDEwMCkpO1xuICAgIHRoaXMuc3RhdEtlZXAudGV4dENvbnRlbnQgPSBgJHtocFBjdH0lYDtcbiAgICB0aGlzLnN0YXRLZWVwLmNsYXNzTmFtZSA9ICdzdGF0LXZhbCAnICsgKGhwUGN0ID4gNjAgPyAnaHAtZ29vZCcgOiBocFBjdCA+IDMwID8gJ2hwLXdhcm4nIDogJ2hwLWNyaXQnKTtcbiAgICB0aGlzLnN0YXRTdXBwbHkudGV4dENvbnRlbnQgPSBgJHtzbmFwLnN1cHBseX1gO1xuICAgIHRoaXMuc3RhdFNjb3JlLnRleHRDb250ZW50ID0gYCR7c25hcC5zY29yZX1gO1xuXG4gICAgdGhpcy5idG5BcmNzLnRleHRDb250ZW50ID0gc25hcC5zaG93QXJjcyA/ICdBcmNzOiBPTicgOiAnQXJjczogT0ZGJztcbiAgICB0aGlzLmJ0bkFyY3MuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5zaG93QXJjcyk7XG5cbiAgICB0aGlzLnRvb2xDcm9zc2Jvdy5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLmFjdGl2ZVRvb2wgPT09ICdjcm9zc2JvdycpO1xuICAgIHRoaXMudG9vbENhbm5vbi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLmFjdGl2ZVRvb2wgPT09ICdjYW5ub24nKTtcbiAgICB0aGlzLnRvb2xTZWxlY3QuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5hY3RpdmVUb29sID09PSAnc2VsZWN0JyB8fCBzbmFwLmFjdGl2ZVRvb2wgPT09ICdyZWRlcGxveScpO1xuICAgIHRoaXMudG9vbFJlcGFpci5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLmFjdGl2ZVRvb2wgPT09ICdyZXBhaXInKTtcblxuICAgIHRoaXMudG9vbENyb3NzYm93LmRpc2FibGVkID0gc25hcC5zdXBwbHkgPCA0MCAmJiBzbmFwLmFjdGl2ZVRvb2wgIT09ICdjcm9zc2Jvdyc7XG4gICAgdGhpcy50b29sQ2Fubm9uLmRpc2FibGVkID0gIXNuYXAuY2Fubm9uVW5sb2NrZWQgfHwgKHNuYXAuc3VwcGx5IDwgNjUgJiYgc25hcC5hY3RpdmVUb29sICE9PSAnY2Fubm9uJyk7XG4gICAgY29uc3QgY2Fubm9uQ29zdEVsID0gdGhpcy50b29sQ2Fubm9uLnF1ZXJ5U2VsZWN0b3IoJy50LWNvc3QnKTtcbiAgICBpZiAoY2Fubm9uQ29zdEVsKSB7XG4gICAgICBjYW5ub25Db3N0RWwudGV4dENvbnRlbnQgPSBzbmFwLmNhbm5vblVubG9ja2VkID8gJzY1IFRpbWJlcicgOiAnV2F2ZSAzIFVubG9jayc7XG4gICAgfVxuXG4gICAgY29uc3QgY2hhcmdlUGN0ID0gTWF0aC5taW4oMTAwLCBNYXRoLmZsb29yKHNuYXAuY291bnRlckNoYXJnZSkpO1xuICAgIHRoaXMuY291bnRlckxhYmVsLnRleHRDb250ZW50ID0gY2hhcmdlUGN0ID49IDEwMCA/ICdSRUFEWSEnIDogYENoYXJnZSAke2NoYXJnZVBjdH0lYDtcbiAgICB0aGlzLmJ0bkNvdW50ZXIuZGlzYWJsZWQgPSBjaGFyZ2VQY3QgPCAxMDAgfHwgc25hcC5waGFzZSAhPT0gJ2NvbWJhdCc7XG5cbiAgICBpZiAoc25hcC5waGFzZSA9PT0gJ2J1aWxkJykge1xuICAgICAgdGhpcy5idG5TdGFydFdhdmUuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMud2F2ZUJ0bk5hbWUudGV4dENvbnRlbnQgPSBgU3RhcnQgV2F2ZSAke3NuYXAud2F2ZX1gO1xuICAgICAgdGhpcy53YXZlQnRuU3ViLnRleHRDb250ZW50ID0gJ0J1aWxkIFBoYXNlJztcbiAgICB9IGVsc2UgaWYgKHNuYXAucGhhc2UgPT09ICdjb21iYXQnKSB7XG4gICAgICB0aGlzLmJ0blN0YXJ0V2F2ZS5kaXNhYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLndhdmVCdG5OYW1lLnRleHRDb250ZW50ID0gYFdhdmUgJHtzbmFwLndhdmV9IEFjdGl2ZWA7XG4gICAgICB0aGlzLndhdmVCdG5TdWIudGV4dENvbnRlbnQgPSAnRGVmZW5kIEtlZXAhJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5idG5TdGFydFdhdmUuZGlzYWJsZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIC8vIFNlbGVjdGVkIHdhZ29uIGluc3BlY3RvclxuICAgIGlmIChzbmFwLnNlbGVjdGVkV2Fnb24gJiYgc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgY29uc3QgdyA9IHNuYXAuc2VsZWN0ZWRXYWdvbjtcbiAgICAgIHRoaXMuaW5zcGVjdG9yLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuaW5zcE5hbWUudGV4dENvbnRlbnQgPSB3LmtpbmQgPT09ICdjcm9zc2JvdycgPyAnQ3Jvc3Nib3cgV2Fnb24nIDogJ0hhbmQtQ2Fubm9uIFdhZ29uJztcbiAgICAgIGNvbnN0IGVsZXZUZXh0ID0gdy5lbGV2YXRpb24gPT09ICdoaWdoJyA/ICdIaWdoIEdyb3VuZCAoKzI1JSBSYW5nZSknIDogdy5lbGV2YXRpb24gPT09ICdtaWQnID8gJ01pZC1TbG9wZScgOiAnTG93bGFuZCc7XG4gICAgICBjb25zdCBjaGFpblRleHQgPSB3LmNoYWluQ291bnQgPiAwID8gYCR7dy5jaGFpbkNvdW50fSBDaGFpbiBMaW5rJHt3LmNoYWluQ291bnQgPiAxID8gJ3MnIDogJyd9YCA6ICdVbmNoYWluZWQnO1xuICAgICAgdGhpcy5pbnNwU3ViLnRleHRDb250ZW50ID0gYEhQICR7TWF0aC5jZWlsKHcuaHApfS8ke01hdGguY2VpbCh3Lm1heEhwKX0gXHUyMDIyICR7ZWxldlRleHR9IFx1MjAyMiAke2NoYWluVGV4dH1gO1xuICAgICAgdGhpcy5idG5SZXBhaXJPbmUuZGlzYWJsZWQgPSB3LmhwID49IHcubWF4SHAgLSAxIHx8IHNuYXAuc3VwcGx5IDwgMTU7XG4gICAgICB0aGlzLmJ0blJlZGVwbG95LnRleHRDb250ZW50ID0gc25hcC5waGFzZSA9PT0gJ2J1aWxkJyA/ICdNb3ZlIChGcmVlKScgOiAnTW92ZSAoMTUpJztcbiAgICAgIHRoaXMuYnRuUmVkZXBsb3kuZGlzYWJsZWQgPSBzbmFwLnBoYXNlID09PSAnY29tYmF0JyAmJiBzbmFwLnN1cHBseSA8IDE1O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmluc3BlY3Rvci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNob3dUdXRvcmlhbChzdGVwOiBUdXRvcmlhbFN0ZXAgfCBudWxsLCB0b3RhbFN0ZXBzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXN0ZXApIHtcbiAgICAgIHRoaXMudHV0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy50dXRCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIHRoaXMudHV0VGl0bGUudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgIHRoaXMudHV0U3RlcC50ZXh0Q29udGVudCA9IGBTdGVwICR7c3RlcC5pbmRleCArIDF9IC8gJHt0b3RhbFN0ZXBzfWA7XG4gICAgdGhpcy50dXRUZXh0LnRleHRDb250ZW50ID0gc3RlcC50ZXh0O1xuICB9XG5cbiAgcHVibGljIHNob3dDb25jZXB0KGlkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBjb25zdCBjYXJkID0gQ09OQ0VQVF9DQVJEU1tpZF07XG4gICAgaWYgKCFjYXJkKSByZXR1cm47XG4gICAgdGhpcy5jb25jZXB0S2lja2VyLnRleHRDb250ZW50ID0gY2FyZC5raWNrZXI7XG4gICAgdGhpcy5jb25jZXB0VGl0bGUudGV4dENvbnRlbnQgPSBjYXJkLnRpdGxlO1xuICAgIHRoaXMuY29uY2VwdEJvZHkudGV4dENvbnRlbnQgPSBjYXJkLmJvZHk7XG4gICAgdGhpcy5jb25jZXB0UmVhbHdvcmxkLmlubmVySFRNTCA9IGA8c3Ryb25nPlJlYWwtV29ybGQgQ29ubmVjdGlvbjo8L3N0cm9uZz4gJHtjYXJkLnJlYWxXb3JsZC5yZXBsYWNlKC9eUmVhbC1Xb3JsZCBbXjpdKzpcXHMqLywgJycpfWA7XG4gICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIHRoaXMuZW1pdCgnbW9kYWwtb3BlbicsIHRydWUpO1xuICB9XG5cbiAgcHVibGljIHNob3dUb2FzdChtc2c6IHN0cmluZywgZHVyYXRpb25NcyA9IDI0MDApOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0QmFubmVyLnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMudG9hc3RCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZW91dCAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZW91dCk7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLnRvYXN0VGltZW91dCA9IG51bGw7XG4gICAgfSwgZHVyYXRpb25Ncyk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1Jlc3VsdCh2aWN0b3J5OiBib29sZWFuLCBzbmFwOiBIdWRTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMucmVzdWx0S2lja2VyLnRleHRDb250ZW50ID0gdmljdG9yeSA/ICdNYXN0ZXItRW5naW5lZXIgQ29tbWVuZGF0aW9uJyA6ICdLZWVwIEJyZWFjaGVkIFx1MjAxNCBSZWdyb3VwJztcbiAgICB0aGlzLnJlc3VsdFRpdGxlLnRleHRDb250ZW50ID0gdmljdG9yeSA/ICdIaWxsdG9wIFNlY3VyZWQhJyA6ICdGb3J0aWZpY2F0aW9uIE92ZXJydW4nO1xuICAgIHRoaXMucmVzdWx0Qm9keS50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgID8gYE1hc3Rlci1FbmdpbmVlciBNYXJlayBzYWx1dGVzIHlvdXIgZ2VvbWV0cnkhIFlvdSBkZWZlbmRlZCB0aGUgaGlsbHRvcCB0aHJvdWdoIGFsbCAke3NuYXAubWF4V2F2ZXN9IHdhdmVzIHVzaW5nIGludGVybG9ja2luZyB3YWdvbiB3YWxscyBhbmQgb3ZlcmxhcHBpbmcgY3Jvc3NmaXJlLmBcbiAgICAgIDogYFRoZSBlbmVteSBicm9rZSB0aHJvdWdoIG9uIFdhdmUgJHtzbmFwLndhdmV9LiBUcnkgY2hhaW5pbmcgYWRqYWNlbnQgd2Fnb25zIG9uIEhpZ2ggR3JvdW5kIHNvIHRoZWlyIGZpcmluZyBjb25lcyBvdmVybGFwIGludG8gZ29sZGVuIENyb3NzZmlyZSB6b25lcyFgO1xuXG4gICAgdGhpcy5yZXNTY29yZS50ZXh0Q29udGVudCA9IGAke3NuYXAuc2NvcmV9YDtcbiAgICBjb25zdCBncmFkZSA9ICF2aWN0b3J5XG4gICAgICA/IHNuYXAud2F2ZSA+PSA0ID8gJ0InIDogJ0MnXG4gICAgICA6IHNuYXAuc2NvcmUgPj0gMTYwMCA/ICdBKycgOiBzbmFwLnNjb3JlID49IDExMDAgPyAnQScgOiAnQisnO1xuICAgIHRoaXMucmVzR3JhZGUudGV4dENvbnRlbnQgPSBncmFkZTtcbiAgICB0aGlzLnJlc0Nyb3NzZmlyZS50ZXh0Q29udGVudCA9IGAke3NuYXAuc3RhdHMuY3Jvc3NmaXJlSGl0c31gO1xuICAgIHRoaXMucmVzQ2hhaW5zLnRleHRDb250ZW50ID0gYCR7c25hcC5zdGF0cy5tYXhDaGFpbkxpbmtzfWA7XG4gICAgdGhpcy5yZXN1bHRNb2RhbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1RpdGxlKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkVG9wLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgdGhpcy5odWRCb3R0b20uc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB0aGlzLmluc3BlY3Rvci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgdGhpcy50dXRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMucmVzdWx0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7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WTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLFFBQVEsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDbkUsRUFBRSxNQUFNLFFBQVEsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsTUFDckU7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsY0FBYztBQUFBLE1BQ2QsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLFFBQVEsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDbkUsRUFBRSxNQUFNLFNBQVMsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDcEUsRUFBRSxNQUFNLFFBQVEsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEdBQUssWUFBWSxFQUFFO0FBQUEsTUFDckU7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsY0FBYztBQUFBLE1BQ2QsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLFVBQVUsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDckUsRUFBRSxNQUFNLFFBQVEsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDbkUsRUFBRSxNQUFNLFNBQVMsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsTUFDdEU7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsY0FBYztBQUFBLE1BQ2QsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLFFBQVEsT0FBTyxHQUFHLFVBQVUsTUFBTSxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDcEUsRUFBRSxNQUFNLFNBQVMsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDcEUsRUFBRSxNQUFNLFVBQVUsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsTUFDdkU7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLFVBQVUsT0FBTyxHQUFHLFVBQVUsR0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDckUsRUFBRSxNQUFNLFVBQVUsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDckUsRUFBRSxNQUFNLFNBQVMsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEdBQUssWUFBWSxFQUFFO0FBQUEsUUFDcEUsRUFBRSxNQUFNLFFBQVEsT0FBTyxHQUFHLFVBQVUsR0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsTUFDckU7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLFFBQVEsT0FBTyxHQUFHLFVBQVUsR0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDbkUsRUFBRSxNQUFNLFVBQVUsT0FBTyxHQUFHLFVBQVUsR0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEsUUFDckUsRUFBRSxNQUFNLFNBQVMsT0FBTyxHQUFHLFVBQVUsS0FBSyxPQUFPLEdBQUssWUFBWSxFQUFFO0FBQUEsUUFDcEUsRUFBRSxNQUFNLFVBQVUsT0FBTyxHQUFHLFVBQVUsR0FBSyxPQUFPLEtBQUssWUFBWSxFQUFFO0FBQUEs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QkFBb0IsTUFBTSxNQUFNLHFCQUFxQixDQUFDO0FBQzVELE9BQUcsR0FBRyxjQUFjLENBQUMsU0FBa0IsTUFBTSxhQUFhLElBQUksQ0FBQztBQUUvRCxVQUFNLFNBQXVDO0FBQUEsTUFDM0MsTUFBTSxlQUFBQyxRQUFPO0FBQUEsTUFDYixRQUFRO0FBQUEsTUFDUixPQUFPLE9BQU87QUFBQSxNQUNkLFFBQVEsT0FBTztBQUFBLE1BQ2YsaUJBQWlCO0FBQUEsTUFDakIsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLFlBQVksZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDM0I7QUFBQSxNQUNBLE9BQU8sQ0FBQyxLQUFLO0FBQUEsSUFDZjtBQUVBLFVBQU0sT0FBTyxJQUFJLGVBQUFBLFFBQU8sS0FBSyxNQUFNO0FBR25DLFNBQUssT0FBTyxLQUFLLFNBQVMsTUFBTTtBQUM5QixXQUFLLFFBQVEsaUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDdkQsVUFBRSxlQUFlO0FBQUEsTUFDbkIsQ0FBQztBQUFBLElBQ0gsQ0FBQztBQUdELFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxNQUFNLGNBQWM7QUFBQSxNQUM3QjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixnQkFBTSxlQUFlLEVBQUU7QUFBQSxRQUN6QjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixjQUFNLGVBQWU7QUFBQSxNQUN2QjtBQUFBLE1BQ0EsU0FBUztBQUNQLGNBQU0sZUFBZTtBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxZQUFZO0FBQ1YsaUJBQVMsZUFBZSxnQkFBZ0IsR0FBRyxNQUFNO0FBQUEsTUFDbkQ7QUFBQSxNQUNBLFlBQVk7QUFDVixjQUFNLFVBQVU7QUFBQSxNQUNsQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
