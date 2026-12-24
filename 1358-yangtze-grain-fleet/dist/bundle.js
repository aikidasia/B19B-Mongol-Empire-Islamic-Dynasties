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

  // ../tmp/pf-build-phaser-shim-FkvUW7/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-FkvUW7/phaser-global-shim.cjs"(exports, module) {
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/mapData.ts
  var WORLD_WIDTH = 1280;
  var WORLD_HEIGHT = 760;
  var DREDGE_COST = 40;
  var DREDGE_DURATION_SEC = 1.4;
  var MAX_DAYS = 120;
  var DAYS_PER_SECOND = 0.85;
  var BARGE_SPECS = {
    light: {
      type: "light",
      label: "Light Swift Skiff",
      cost: 15,
      grainAmount: 22,
      silverReward: 32,
      baseSpeed: 122,
      lowWaterFactor: 0.96,
      floodRiskOpenLock: false
    },
    heavy: {
      type: "heavy",
      label: "Heavy Grain Barge",
      cost: 25,
      grainAmount: 45,
      silverReward: 56,
      baseSpeed: 76,
      lowWaterFactor: 0.68,
      floodRiskOpenLock: true
    }
  };
  var SEASONS = [
    {
      id: "spring",
      name: "Spring",
      subtitle: "Steady Rains & Calm Currents",
      startDay: 1,
      endDay: 30,
      flowLabel: "Moderate (1.0x)",
      flowClass: "flow-normal",
      waterSpeedMult: 1,
      consumptionMult: 0.92,
      tintHex: 7250044,
      tintAlpha: 0.05,
      waterColor: 5209991,
      foamAlpha: 0.25
    },
    {
      id: "summer",
      name: "Summer Flood",
      subtitle: "Monsoon Surge \u2014 Use Timed Locks!",
      startDay: 31,
      endDay: 60,
      flowLabel: "Flood Surge (1.5x)",
      flowClass: "flow-flood",
      waterSpeedMult: 1.48,
      consumptionMult: 1.05,
      tintHex: 2902876,
      tintAlpha: 0.11,
      waterColor: 3892084,
      foamAlpha: 0.62
    },
    {
      id: "autumn",
      name: "Autumn Low Water",
      subtitle: "Shallow Channels \u2014 Light Skiffs Shine",
      startDay: 61,
      endDay: 90,
      flowLabel: "Low Water (0.7x)",
      flowClass: "flow-low",
      waterSpeedMult: 0.72,
      consumptionMult: 1.08,
      tintHex: 12026941,
      tintAlpha: 0.1,
      waterColor: 7112578,
      foamAlpha: 0.16
    },
    {
      id: "winter",
      name: "Winter Push",
      subtitle: "High Garrison Demand \u2014 Hold the Line",
      startDay: 91,
      endDay: 120,
      flowLabel: "Brisk Cold (1.1x)",
      flowClass: "flow-normal",
      waterSpeedMult: 1.08,
      consumptionMult: 1.18,
      tintHex: 6058888,
      tintAlpha: 0.1,
      waterColor: 4615546,
      foamAlpha: 0.34
    }
  ];
  function getSeasonForDay(day) {
    for (const s of SEASONS) {
      if (day >= s.startDay && day <= s.endDay) {
        return s;
      }
    }
    return SEASONS[SEASONS.length - 1];
  }
  function getSeasonConfig(id) {
    return SEASONS.find((s) => s.id === id) ?? SEASONS[0];
  }
  function createInitialNodes() {
    return {
      suzhou: {
        id: "suzhou",
        name: "Suzhou Paddies",
        role: "paddy",
        x: 325,
        y: 610,
        dispatchCooldown: 0
      },
      hangzhou: {
        id: "hangzhou",
        name: "Hangzhou Paddies",
        role: "paddy",
        x: 955,
        y: 610,
        dispatchCooldown: 0
      },
      zhenjiang: {
        id: "zhenjiang",
        name: "Zhenjiang Hub",
        role: "junction",
        x: 375,
        y: 392
      },
      yangzhou: {
        id: "yangzhou",
        name: "Yangzhou Hub",
        role: "junction",
        x: 905,
        y: 392
      },
      huaiyin: {
        id: "huaiyin",
        name: "Huaiyin Crossing",
        role: "junction",
        x: 640,
        y: 360
      },
      jiankang: {
        id: "jiankang",
        name: "Jiankang Citadel",
        role: "city",
        x: 245,
        y: 175,
        granary: 76,
        maxGranary: 100,
        depletionRate: 1.55,
        deliveriesReceived: 0
      },
      chuzhou: {
        id: "chuzhou",
        name: "Chuzhou Fortress",
        role: "city",
        x: 640,
        y: 155,
        granary: 80,
        maxGranary: 100,
        depletionRate: 1.6,
        deliveriesReceived: 0
      },
      runzhou: {
        id: "runzhou",
        name: "Runzhou Bastion",
        role: "city",
        x: 1035,
        y: 175,
        granary: 78,
        maxGranary: 100,
        depletionRate: 1.52,
        deliveriesReceived: 0
      }
    };
  }
  function polylineLength(pts) {
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    }
    return total;
  }
  function samplePolyline(pts, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const totalLen = polylineLength(pts);
    if (totalLen <= 1e-3) {
      return { x: pts[0].x, y: pts[0].y, angle: 0 };
    }
    let target = clamped * totalLen;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1];
      const b = pts[i];
      const segLen = Math.hypot(b.x - a.x, b.y - a.y);
      if (target <= segLen || i === pts.length - 1) {
        const localT = segLen > 1e-3 ? Math.max(0, Math.min(1, target / segLen)) : 0;
        return {
          x: a.x + (b.x - a.x) * localT,
          y: a.y + (b.y - a.y) * localT,
          angle: Math.atan2(b.y - a.y, b.x - a.x)
        };
      }
      target -= segLen;
    }
    const last = pts[pts.length - 1];
    const prev = pts[pts.length - 2];
    return {
      x: last.x,
      y: last.y,
      angle: Math.atan2(last.y - prev.y, last.x - prev.x)
    };
  }
  function createInitialEdges() {
    const raw = [
      {
        id: "suzhou_zhenjiang",
        from: "suzhou",
        to: "zhenjiang",
        name: "West Lower Canal",
        waypoints: [
          { x: 325, y: 610 },
          { x: 332, y: 540 },
          { x: 356, y: 465 },
          { x: 375, y: 392 }
        ],
        lockId: "lock_west",
        canSilt: false
      },
      {
        id: "hangzhou_yangzhou",
        from: "hangzhou",
        to: "yangzhou",
        name: "East Lower Canal",
        waypoints: [
          { x: 955, y: 610 },
          { x: 948, y: 540 },
          { x: 924, y: 465 },
          { x: 905, y: 392 }
        ],
        lockId: "lock_east",
        canSilt: false
      },
      {
        id: "zhenjiang_huaiyin",
        from: "zhenjiang",
        to: "huaiyin",
        name: "West-Center Link",
        waypoints: [
          { x: 375, y: 392 },
          { x: 465, y: 382 },
          { x: 552, y: 368 },
          { x: 640, y: 360 }
        ],
        canSilt: false
      },
      {
        id: "yangzhou_huaiyin",
        from: "yangzhou",
        to: "huaiyin",
        name: "East-Center Link",
        waypoints: [
          { x: 905, y: 392 },
          { x: 815, y: 382 },
          { x: 728, y: 368 },
          { x: 640, y: 360 }
        ],
        canSilt: false
      },
      {
        id: "zhenjiang_jiankang",
        from: "zhenjiang",
        to: "jiankang",
        name: "West Upper Canal",
        waypoints: [
          { x: 375, y: 392 },
          { x: 335, y: 322 },
          { x: 288, y: 248 },
          { x: 245, y: 175 }
        ],
        canSilt: true
      },
      {
        id: "huaiyin_chuzhou",
        from: "huaiyin",
        to: "chuzhou",
        name: "Central North Canal",
        waypoints: [
          { x: 640, y: 360 },
          { x: 632, y: 295 },
          { x: 648, y: 225 },
          { x: 640, y: 155 }
        ],
        lockId: "lock_north",
        canSilt: true
      },
      {
        id: "yangzhou_runzhou",
        from: "yangzhou",
        to: "runzhou",
        name: "East Upper Canal",
        waypoints: [
          { x: 905, y: 392 },
          { x: 945, y: 322 },
          { x: 992, y: 248 },
          { x: 1035, y: 175 }
        ],
        canSilt: true
      },
      {
        id: "huaiyin_jiankang",
        from: "huaiyin",
        to: "jiankang",
        name: "Northwest Bypass",
        waypoints: [
          { x: 640, y: 360 },
          { x: 525, y: 286 },
          { x: 385, y: 222 },
          { x: 245, y: 175 }
        ],
        canSilt: false
      },
      {
        id: "huaiyin_runzhou",
        from: "huaiyin",
        to: "runzhou",
        name: "Northeast Bypass",
        waypoints: [
          { x: 640, y: 360 },
          { x: 755, y: 286 },
          { x: 895, y: 222 },
          { x: 1035, y: 175 }
        ],
        canSilt: false
      }
    ];
    const record = {};
    for (const e of raw) {
      record[e.id] = {
        ...e,
        length: polylineLength(e.waypoints),
        blocked: false,
        dredgingProgress: 0
      };
    }
    return record;
  }
  function createInitialLocks(edges) {
    const defs = [
      { id: "lock_west", name: "West Lock", edgeId: "suzhou_zhenjiang", t: 0.52 },
      { id: "lock_east", name: "East Lock", edgeId: "hangzhou_yangzhou", t: 0.52 },
      { id: "lock_north", name: "North Lock", edgeId: "huaiyin_chuzhou", t: 0.48 }
    ];
    const locks = {};
    for (const d of defs) {
      const edge = edges[d.edgeId];
      const sample = samplePolyline(edge.waypoints, d.t);
      locks[d.id] = {
        id: d.id,
        name: d.name,
        edgeId: d.edgeId,
        t: d.t,
        x: sample.x,
        y: sample.y,
        angle: sample.angle,
        mode: "open",
        cycleTimer: 0,
        cyclePeriod: 3.6,
        isPassable: true
      };
    }
    return locks;
  }
  function findBestRoute(origin, destination, edges, locks) {
    const dist = { [origin]: 0 };
    const prevEdge = {};
    const prevNode = {};
    const visited = /* @__PURE__ */ new Set();
    const queue = [origin];
    while (queue.length > 0) {
      queue.sort((a, b) => (dist[a] ?? Infinity) - (dist[b] ?? Infinity));
      const current = queue.shift();
      if (visited.has(current)) continue;
      visited.add(current);
      if (current === destination) break;
      for (const edge of Object.values(edges)) {
        if (edge.from !== current) continue;
        if (edge.blocked) continue;
        let weight = edge.length;
        if (edge.lockId && locks[edge.lockId].mode === "closed") {
          weight += 260;
        }
        const nextDist = (dist[current] ?? Infinity) + weight;
        if (nextDist < (dist[edge.to] ?? Infinity)) {
          dist[edge.to] = nextDist;
          prevEdge[edge.to] = edge.id;
          prevNode[edge.to] = current;
          queue.push(edge.to);
        }
      }
    }
    if (!prevEdge[destination]) return null;
    const path = [];
    let cursor = destination;
    while (cursor && cursor !== origin) {
      const eId = prevEdge[cursor];
      if (!eId) return null;
      path.unshift(eId);
      cursor = prevNode[cursor];
    }
    return path;
  }

  // src/simulation.ts
  var CITY_IDS = ["jiankang", "chuzhou", "runzhou"];
  var PADDY_IDS = ["suzhou", "hangzhou"];
  var CanalSimulation = class extends eventemitter3_default {
    screen = "title";
    victory = false;
    failedCity = null;
    nodes;
    edges;
    locks;
    barges = [];
    dayFloat = 1;
    season = "spring";
    silver = 120;
    totalSilverEarned = 0;
    deliveries = 0;
    score = 0;
    selectedBarge = "light";
    selectedPaddy = null;
    paused = false;
    speedMultiplier = 1;
    tutorialActive = false;
    tutorialStep = 0;
    // 0: dispatch, 1: cycle lock, 2: complete delivery, 3: done
    activeConcept = null;
    seenConcepts = /* @__PURE__ */ new Set();
    nextBargeId = 1;
    stipendAccumulator = 0;
    triggeredSiltDays = /* @__PURE__ */ new Set();
    demoSpawnTimer = 0;
    constructor() {
      super();
      this.nodes = createInitialNodes();
      this.edges = createInitialEdges();
      this.locks = createInitialLocks(this.edges);
      this.spawnDemoBarges();
    }
    /**
     * Populate gentle ambient barges on the title screen so the live map feels alive.
     */
    spawnDemoBarges() {
      this.barges = [];
      this.createBargeInternal("suzhou", "jiankang", "light", 0.25);
      this.createBargeInternal("hangzhou", "runzhou", "heavy", 0.45);
      this.createBargeInternal("suzhou", "chuzhou", "light", 0.65);
    }
    createBargeInternal(origin, destination, type, initialProgress = 0) {
      const route = findBestRoute(origin, destination, this.edges, this.locks);
      if (!route || route.length === 0) return null;
      const spec = BARGE_SPECS[type];
      const firstEdge = this.edges[route[0]];
      const startSample = samplePolyline(firstEdge.waypoints, initialProgress);
      const barge = {
        id: this.nextBargeId++,
        type,
        origin,
        destination,
        routeEdges: route,
        edgeIndex: 0,
        edgeProgress: initialProgress,
        x: startSample.x,
        y: startSample.y,
        angle: startSample.angle,
        grainAmount: spec.grainAmount,
        silverReward: spec.silverReward,
        waitingAtLock: null,
        floodDamaged: false,
        floodWarningTimer: 0
      };
      this.barges.push(barge);
      return barge;
    }
    startCampaign(withTutorial = true) {
      this.screen = "playing";
      this.victory = false;
      this.failedCity = null;
      this.nodes = createInitialNodes();
      this.edges = createInitialEdges();
      this.locks = createInitialLocks(this.edges);
      this.barges = [];
      this.nextBargeId = 1;
      this.dayFloat = 1;
      this.season = "spring";
      this.silver = 120;
      this.totalSilverEarned = 0;
      this.deliveries = 0;
      this.score = 0;
      this.selectedBarge = "light";
      this.selectedPaddy = null;
      this.paused = false;
      this.speedMultiplier = 1;
      this.stipendAccumulator = 0;
      this.triggeredSiltDays.clear();
      this.seenConcepts.clear();
      this.activeConcept = null;
      this.tutorialActive = withTutorial;
      this.tutorialStep = withTutorial ? 0 : 3;
      this.emit("seasonChanged", "spring");
      this.emit("stateChanged");
    }
    setSelectedBarge(type) {
      if (this.selectedBarge === type) return;
      this.selectedBarge = type;
      if (type === "heavy" && this.screen === "playing" && !this.tutorialActive) {
        this.triggerConceptOnce("barge_tonnage");
      }
      this.emit("stateChanged");
    }
    setSelectedPaddy(paddyId) {
      this.selectedPaddy = paddyId;
      this.emit("stateChanged");
    }
    togglePause() {
      if (this.screen !== "playing" || this.activeConcept) return;
      this.paused = !this.paused;
      this.emit("stateChanged");
    }
    setPaused(p) {
      this.paused = p;
      this.emit("stateChanged");
    }
    toggleSpeed() {
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.emit("stateChanged");
    }
    skipTutorial() {
      if (!this.tutorialActive) return;
      this.tutorialActive = false;
      this.tutorialStep = 3;
      this.emit("toast", "Tutorial skipped \u2014 full canal command active!");
      this.emit("stateChanged");
    }
    dismissConcept() {
      if (!this.activeConcept) return;
      this.activeConcept = null;
      this.paused = false;
      this.emit("stateChanged");
    }
    triggerConceptOnce(concept) {
      if (this.seenConcepts.has(concept)) return;
      if (this.screen !== "playing") return;
      this.seenConcepts.add(concept);
      this.activeConcept = concept;
      this.paused = true;
      this.emit("conceptTriggered", concept);
      this.emit("stateChanged");
    }
    cycleLock(lockId) {
      const lock = this.locks[lockId];
      if (!lock) return null;
      const order = ["open", "timed", "closed"];
      const idx = order.indexOf(lock.mode);
      lock.mode = order[(idx + 1) % order.length];
      lock.cycleTimer = 0;
      lock.isPassable = lock.mode === "open" || lock.mode === "timed";
      this.emit("lockCycled", lock);
      const modeName = lock.mode === "open" ? "OPEN (Instant Pass)" : lock.mode === "timed" ? "TIMED CYCLE (Safe in Floods)" : "CLOSED (Halted)";
      this.emit("toast", `${lock.name}: ${modeName}`);
      if (this.tutorialActive && this.tutorialStep === 1) {
        this.tutorialStep = 2;
        if (lock.mode === "closed") {
          lock.mode = "timed";
          lock.isPassable = true;
        }
        this.emit("toast", "Great! Lock set to Timed Cycle \u2014 watch your barge deliver!");
      } else if (!this.tutorialActive) {
        this.triggerConceptOnce("lock_gates");
      }
      this.emit("stateChanged");
      return lock.mode;
    }
    dredgeCanal(edgeId) {
      const edge = this.edges[edgeId];
      if (!edge || !edge.blocked || edge.dredgingProgress > 0) return false;
      if (this.silver < DREDGE_COST) {
        this.emit("toast", `Need ${DREDGE_COST} Silver to dredge ${edge.name}.`);
        return false;
      }
      this.silver -= DREDGE_COST;
      edge.dredgingProgress = 0.01;
      this.emit("dredgeStarted", edge);
      this.emit("toast", `Emergency dredging started on ${edge.name} (-${DREDGE_COST} Ag)`);
      this.emit("stateChanged");
      return true;
    }
    dispatchToCity(cityId, overrideBarge, overridePaddy) {
      if (this.screen !== "playing") return false;
      const city = this.nodes[cityId];
      if (!city || city.role !== "city") return false;
      const bargeType = overrideBarge ?? this.selectedBarge;
      const spec = BARGE_SPECS[bargeType];
      if (this.silver < spec.cost) {
        this.emit("toast", `Not enough Silver (${spec.cost} Ag needed for ${spec.label}).`);
        return false;
      }
      const candidatePaddies = overridePaddy && this.nodes[overridePaddy]?.role === "paddy" ? [overridePaddy] : this.selectedPaddy ? [this.selectedPaddy] : this.pickOrderedPaddies(cityId);
      let chosenOrigin = null;
      let chosenRoute = null;
      for (const pId of candidatePaddies) {
        const paddy = this.nodes[pId];
        if ((paddy.dispatchCooldown ?? 0) > 0.05) continue;
        const route = findBestRoute(pId, cityId, this.edges, this.locks);
        if (route) {
          chosenOrigin = pId;
          chosenRoute = route;
          break;
        }
      }
      if (!chosenOrigin || !chosenRoute) {
        const anyOnCooldown = PADDY_IDS.some((p) => (this.nodes[p].dispatchCooldown ?? 0) > 0.05);
        if (anyOnCooldown) {
          this.emit("toast", "Loading rice sacks at the wharf... ready in a moment!");
        } else {
          this.emit("toast", `No open route to ${city.name}! Dredge a blocked canal.`);
        }
        return false;
      }
      const barge = this.createBargeInternal(chosenOrigin, cityId, bargeType, 0);
      if (!barge) return false;
      this.silver -= spec.cost;
      this.nodes[chosenOrigin].dispatchCooldown = 1.65;
      this.selectedPaddy = null;
      this.emit("bargeDispatched", barge);
      if (this.tutorialActive && this.tutorialStep === 0) {
        this.tutorialStep = 1;
        this.emit("toast", "Barge dispatched! Now click the West Lock Gate to schedule it.");
      }
      this.emit("stateChanged");
      return true;
    }
    pickOrderedPaddies(cityId) {
      if (cityId === "jiankang") return ["suzhou", "hangzhou"];
      if (cityId === "runzhou") return ["hangzhou", "suzhou"];
      const suzCd = this.nodes.suzhou.dispatchCooldown ?? 0;
      const hanCd = this.nodes.hangzhou.dispatchCooldown ?? 0;
      return suzCd <= hanCd ? ["suzhou", "hangzhou"] : ["hangzhou", "suzhou"];
    }
    getPreviewRoute(cityId) {
      const origins = this.selectedPaddy ? [this.selectedPaddy] : this.pickOrderedPaddies(cityId);
      for (const p of origins) {
        const route = findBestRoute(p, cityId, this.edges, this.locks);
        if (route) return route;
      }
      return null;
    }
    step(rawDt) {
      const dt = Math.min(0.1, Math.max(0, rawDt));
      if (dt <= 0) return;
      if (this.screen === "title") {
        this.stepDemo(dt);
        return;
      }
      if (this.screen !== "playing" || this.paused) {
        return;
      }
      const simDt = dt * this.speedMultiplier;
      const seasonCfg = getSeasonForDay(Math.floor(this.dayFloat));
      for (const lock of Object.values(this.locks)) {
        if (lock.mode === "open") {
          lock.isPassable = true;
        } else if (lock.mode === "closed") {
          lock.isPassable = false;
        } else {
          lock.cycleTimer = (lock.cycleTimer + simDt) % lock.cyclePeriod;
          lock.isPassable = lock.cycleTimer < lock.cyclePeriod * 0.58;
        }
      }
      for (const pId of PADDY_IDS) {
        const p = this.nodes[pId];
        if ((p.dispatchCooldown ?? 0) > 0) {
          p.dispatchCooldown = Math.max(0, (p.dispatchCooldown ?? 0) - simDt);
        }
      }
      for (const edge of Object.values(this.edges)) {
        if (edge.blocked && edge.dredgingProgress > 0) {
          edge.dredgingProgress += simDt / DREDGE_DURATION_SEC;
          if (edge.dredgingProgress >= 1) {
            edge.blocked = false;
            edge.dredgingProgress = 0;
            this.score += 60;
            this.emit("dredgeCompleted", edge);
            this.emit("toast", `${edge.name} cleared and navigable!`);
          }
        }
      }
      this.stepBarges(simDt, seasonCfg.id);
      if (this.tutorialActive && this.tutorialStep < 3) {
        this.emit("stateChanged");
        return;
      }
      this.stipendAccumulator += simDt;
      if (this.stipendAccumulator >= 5) {
        this.stipendAccumulator -= 5;
        this.silver += 4;
      }
      const prevDay = Math.floor(this.dayFloat);
      this.dayFloat = Math.min(MAX_DAYS, this.dayFloat + simDt * DAYS_PER_SECOND);
      const currDay = Math.floor(this.dayFloat);
      if (currDay !== prevDay) {
        this.onDayAdvanced(currDay);
      }
      for (const cId of CITY_IDS) {
        const city = this.nodes[cId];
        const rate = (city.depletionRate ?? 1.5) * seasonCfg.consumptionMult;
        city.granary = Math.max(0, (city.granary ?? 0) - rate * simDt);
        if (city.granary <= 0) {
          this.endCampaign(false, city.name);
          return;
        }
      }
      if (this.dayFloat >= MAX_DAYS) {
        this.endCampaign(true, null);
        return;
      }
      this.emit("stateChanged");
    }
    stepDemo(dt) {
      for (let i = this.barges.length - 1; i >= 0; i--) {
        const b = this.barges[i];
        const edge = this.edges[b.routeEdges[b.edgeIndex]];
        const speed = BARGE_SPECS[b.type].baseSpeed * 0.65;
        b.edgeProgress += speed * dt / Math.max(1, edge.length);
        if (b.edgeProgress >= 1) {
          b.edgeIndex++;
          b.edgeProgress = 0;
          if (b.edgeIndex >= b.routeEdges.length) {
            this.barges.splice(i, 1);
            continue;
          }
        }
        const currEdge = this.edges[b.routeEdges[b.edgeIndex]];
        const sample = samplePolyline(currEdge.waypoints, b.edgeProgress);
        b.x = sample.x;
        b.y = sample.y;
        b.angle = sample.angle;
      }
      this.demoSpawnTimer += dt;
      if (this.demoSpawnTimer >= 3.2 && this.barges.length < 4) {
        this.demoSpawnTimer = 0;
        const origins = ["suzhou", "hangzhou"];
        const dests = ["jiankang", "chuzhou", "runzhou"];
        const origin = origins[Math.floor(Math.random() * origins.length)];
        const dest = dests[Math.floor(Math.random() * dests.length)];
        const type = Math.random() > 0.5 ? "heavy" : "light";
        this.createBargeInternal(origin, dest, type, 0);
      }
    }
    stepBarges(dt, seasonId) {
      for (let i = this.barges.length - 1; i >= 0; i--) {
        const barge = this.barges[i];
        const edgeId = barge.routeEdges[barge.edgeIndex];
        const edge = this.edges[edgeId];
        const spec = BARGE_SPECS[barge.type];
        if (barge.floodWarningTimer > 0) {
          barge.floodWarningTimer = Math.max(0, barge.floodWarningTimer - dt);
        }
        if (edge.blocked && barge.edgeProgress < 0.45) {
          continue;
        }
        let speed = spec.baseSpeed;
        if (seasonId === "summer") {
          speed *= barge.floodDamaged ? 0.55 : 1.12;
        } else if (seasonId === "autumn") {
          speed *= spec.lowWaterFactor;
        } else if (seasonId === "winter") {
          speed *= 0.96;
        }
        const prevT = barge.edgeProgress;
        let nextT = prevT + speed * dt / Math.max(1, edge.length);
        barge.waitingAtLock = null;
        if (edge.lockId) {
          const lock = this.locks[edge.lockId];
          const stopT = Math.max(0.05, lock.t - 0.1);
          if (prevT <= stopT && nextT >= stopT) {
            if (!lock.isPassable) {
              nextT = stopT;
              barge.waitingAtLock = lock.id;
            } else if (seasonId === "summer" && lock.mode === "open" && spec.floodRiskOpenLock && !barge.floodDamaged) {
              barge.floodDamaged = true;
              barge.floodWarningTimer = 2.8;
              barge.grainAmount = Math.round(barge.grainAmount * 0.72);
              this.emit("bargeFloodDamaged", barge);
              this.emit(
                "toast",
                `Flood surge damaged a Heavy Barge at ${lock.name}! Use Timed Cycle locks.`
              );
            }
          }
        }
        barge.edgeProgress = nextT;
        if (barge.edgeProgress >= 1) {
          barge.edgeIndex++;
          barge.edgeProgress = 0;
          if (barge.edgeIndex >= barge.routeEdges.length) {
            this.completeDelivery(barge);
            this.barges.splice(i, 1);
            continue;
          }
        }
        const activeEdge = this.edges[barge.routeEdges[barge.edgeIndex]];
        const sample = samplePolyline(activeEdge.waypoints, barge.edgeProgress);
        barge.x = sample.x;
        barge.y = sample.y;
        barge.angle = sample.angle;
      }
    }
    completeDelivery(barge) {
      const city = this.nodes[barge.destination];
      const before = city.granary ?? 0;
      const maxG = city.maxGranary ?? 100;
      const grainAdded = barge.grainAmount;
      city.granary = Math.min(maxG, before + grainAdded);
      city.deliveriesReceived = (city.deliveriesReceived ?? 0) + 1;
      const onTimeBonus = before < 35;
      const silverEarned = barge.silverReward + (onTimeBonus ? 10 : 0);
      this.silver += silverEarned;
      this.totalSilverEarned += silverEarned;
      this.deliveries += 1;
      this.score += grainAdded * 4 + silverEarned * 2;
      this.emit("bargeDelivered", {
        barge,
        city,
        grainAdded,
        silverEarned,
        onTimeBonus
      });
      if (this.tutorialActive && this.tutorialStep === 2) {
        this.tutorialStep = 3;
        this.tutorialActive = false;
        this.emit(
          "toast",
          "Tutorial complete! Keep all three fortified cities supplied across all four seasons."
        );
        this.triggerConceptOnce("barge_tonnage");
      }
    }
    onDayAdvanced(currDay) {
      const newSeasonCfg = getSeasonForDay(currDay);
      if (newSeasonCfg.id !== this.season) {
        this.season = newSeasonCfg.id;
        this.score += 150;
        this.emit("seasonChanged", this.season);
        if (this.season === "summer") {
          this.triggerConceptOnce("flood_surge");
        } else if (this.season === "autumn") {
          this.triggerConceptOnce("low_water_bottlenecks");
        }
      }
      if (currDay === 40 && !this.triggeredSiltDays.has(40)) {
        this.triggeredSiltDays.add(40);
        this.blockCanal("zhenjiang_jiankang");
      } else if (currDay === 74 && !this.triggeredSiltDays.has(74)) {
        this.triggeredSiltDays.add(74);
        this.blockCanal("yangzhou_runzhou");
      } else if (currDay === 102 && !this.triggeredSiltDays.has(102)) {
        this.triggeredSiltDays.add(102);
        this.blockCanal("huaiyin_chuzhou");
      }
    }
    blockCanal(edgeId) {
      const edge = this.edges[edgeId];
      if (!edge || edge.blocked) return;
      edge.blocked = true;
      edge.dredgingProgress = 0;
      this.emit("canalBlocked", edge);
      this.emit(
        "toast",
        `Alert: Silt & flood debris blocked ${edge.name}! Click it to dredge (${DREDGE_COST} Ag).`
      );
      this.triggerConceptOnce("emergency_dredging");
    }
    endCampaign(victory, failedCity) {
      this.screen = "gameover";
      this.victory = victory;
      this.failedCity = failedCity;
      if (victory) {
        const avgGranary = CITY_IDS.reduce((acc, id) => acc + (this.nodes[id].granary ?? 0), 0) / CITY_IDS.length;
        this.score += Math.round(avgGranary * 10 + this.silver * 3);
      }
      this.emit("campaignEnded", { victory, failedCity });
      this.emit("stateChanged");
    }
    getSnapshot() {
      const lowestGranary = Math.round(
        Math.min(...CITY_IDS.map((id) => this.nodes[id].granary ?? 0))
      );
      const blockedCanals = Object.values(this.edges).filter((e) => e.blocked).length;
      return {
        screen: this.screen,
        victory: this.victory,
        failedCity: this.failedCity,
        score: Math.round(this.score),
        lives: this.screen === "gameover" && !this.victory ? 0 : 1,
        day: Math.min(MAX_DAYS, Math.floor(this.dayFloat)),
        maxDays: MAX_DAYS,
        season: this.season,
        silver: Math.floor(this.silver),
        totalSilverEarned: Math.floor(this.totalSilverEarned),
        deliveries: this.deliveries,
        selectedBarge: this.selectedBarge,
        selectedPaddy: this.selectedPaddy,
        paused: this.paused,
        speedMultiplier: this.speedMultiplier,
        tutorialActive: this.tutorialActive,
        tutorialStep: this.tutorialStep,
        activeConcept: this.activeConcept,
        player: {
          activeBarges: this.barges.length,
          blockedCanals,
          lowestGranary
        }
      };
    }
  };

  // src/scenes/CanalScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var CanalScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    bgImage;
    seasonTintRect;
    canalGraphics;
    routePreviewGraphics;
    splashGraphics;
    splashTitleText;
    splashSubText;
    cityVisuals = /* @__PURE__ */ new Map();
    paddyVisuals = /* @__PURE__ */ new Map();
    lockVisuals = /* @__PURE__ */ new Map();
    siltVisuals = /* @__PURE__ */ new Map();
    bargeVisuals = /* @__PURE__ */ new Map();
    hoveredCity = null;
    flowPhase = 0;
    tutorialPulse = 0;
    // Ink-wash watercolor splash transition state
    splashTimer = 0;
    splashDuration = 1.35;
    splashActive = false;
    splashBlots = [];
    resizeHandler;
    simListeners = [];
    constructor() {
      super({ key: "CanalScene" });
    }
    attach(sim, audio) {
      this.sim = sim;
      this.audio = audio;
    }
    preload() {
      this.load.image("canal_map", "assets/backgrounds/canal_map.png");
      this.load.image("city_fortress", "assets/sprites/city_fortress.png");
      this.load.image("rice_paddy", "assets/sprites/rice_paddy.png");
      this.load.image("barge_light", "assets/sprites/barge_light.png");
      this.load.image("barge_heavy", "assets/sprites/barge_heavy.png");
      this.load.image("lock_gate", "assets/sprites/lock_gate.png");
      this.load.image("silt_blockage", "assets/sprites/silt_blockage.png");
    }
    create() {
      this.cityVisuals.clear();
      this.paddyVisuals.clear();
      this.lockVisuals.clear();
      this.siltVisuals.clear();
      this.bargeVisuals.clear();
      this.hoveredCity = null;
      this.splashActive = false;
      this.splashTimer = 0;
      this.splashBlots = [];
      this.bgImage = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "canal_map").setDisplaySize(WORLD_WIDTH + 120, WORLD_HEIGHT + 120).setDepth(0);
      this.seasonTintRect = this.add.rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH + 400, WORLD_HEIGHT + 400, 7250044, 0.04).setDepth(1);
      this.canalGraphics = this.add.graphics().setDepth(2);
      this.routePreviewGraphics = this.add.graphics().setDepth(3);
      this.buildJunctionMarkers();
      this.buildPaddies();
      this.buildCities();
      this.buildLocks();
      this.buildSiltObstacles();
      this.splashGraphics = this.add.graphics().setDepth(100).setScrollFactor(0);
      this.splashTitleText = this.add.text(0, 0, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "42px",
        fontStyle: "bold",
        color: "#FCF7EC",
        stroke: "#222624",
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(101).setScrollFactor(0).setVisible(false);
      this.splashSubText = this.add.text(0, 0, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        color: "#F4DF9E",
        stroke: "#222624",
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(101).setScrollFactor(0).setVisible(false);
      this.bindSimulationEvents();
      this.updateCameraLayout();
      this.resizeHandler = () => this.updateCameraLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        for (const unsub of this.simListeners) unsub();
        this.simListeners = [];
      });
    }
    bindSimulationEvents() {
      const onDelivered = (payload) => {
        this.audio.playSfx("deliver", { volume: 0.78 });
        const bonusStr = payload.onTimeBonus ? " (On-Time!)" : "";
        this.spawnFloatingText(
          payload.city.x,
          payload.city.y - 54,
          `+${payload.grainAdded}% Grain \xB7 +${payload.silverEarned} Ag${bonusStr}`,
          "#2E7D6B"
        );
        this.spawnDeliveryBurst(payload.city.x, payload.city.y);
      };
      const onDispatched = () => {
        this.audio.playSfx("dispatch", { volume: 0.65 });
      };
      const onLockCycled = () => {
        this.audio.playSfx("lock", { volume: 0.68 });
      };
      const onFloodDamage = (barge) => {
        this.audio.playSfx("alert", { volume: 0.65 });
        this.spawnFloatingText(barge.x, barge.y - 26, "Flood Damage! Use Timed Lock", "#C0392B");
      };
      const onCanalBlocked = (edge) => {
        this.audio.playSfx("alert", { volume: 0.72 });
        const mid = samplePolyline(edge.waypoints, 0.5);
        this.spawnFloatingText(mid.x, mid.y - 28, "Canal Silted!", "#C0392B");
      };
      const onDredgeStarted = () => {
        this.audio.playSfx("dredge", { volume: 0.75 });
      };
      const onDredgeCompleted = (edge) => {
        const mid = samplePolyline(edge.waypoints, 0.5);
        this.spawnDeliveryBurst(mid.x, mid.y);
        this.spawnFloatingText(mid.x, mid.y - 28, "Canal Cleared!", "#2E7D6B");
      };
      const onSeasonChanged = (seasonId) => {
        const cfg = getSeasonConfig(seasonId);
        this.seasonTintRect.setFillStyle(cfg.tintHex, cfg.tintAlpha);
        if (this.sim.screen === "playing") {
          this.audio.playSfx("season", { volume: 0.72 });
          this.triggerInkSplash(cfg.name, cfg.subtitle, cfg.waterColor);
        }
      };
      this.sim.on("bargeDelivered", onDelivered);
      this.sim.on("bargeDispatched", onDispatched);
      this.sim.on("lockCycled", onLockCycled);
      this.sim.on("bargeFloodDamaged", onFloodDamage);
      this.sim.on("canalBlocked", onCanalBlocked);
      this.sim.on("dredgeStarted", onDredgeStarted);
      this.sim.on("dredgeCompleted", onDredgeCompleted);
      this.sim.on("seasonChanged", onSeasonChanged);
      this.simListeners.push(
        () => this.sim.off("bargeDelivered", onDelivered),
        () => this.sim.off("bargeDispatched", onDispatched),
        () => this.sim.off("lockCycled", onLockCycled),
        () => this.sim.off("bargeFloodDamaged", onFloodDamage),
        () => this.sim.off("canalBlocked", onCanalBlocked),
        () => this.sim.off("dredgeStarted", onDredgeStarted),
        () => this.sim.off("dredgeCompleted", onDredgeCompleted),
        () => this.sim.off("seasonChanged", onSeasonChanged)
      );
    }
    buildJunctionMarkers() {
      const junctions = ["zhenjiang", "yangzhou", "huaiyin"];
      for (const jId of junctions) {
        const node = this.sim.nodes[jId];
        this.add.circle(node.x, node.y, 13, 16052198, 0.92).setStrokeStyle(2.5, 2895918).setDepth(5);
        this.add.circle(node.x, node.y, 5, 13938487, 1).setDepth(6);
        this.add.text(node.x, node.y + 22, node.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#2C302E",
          backgroundColor: "rgba(244,239,230,0.82)",
          padding: { x: 5, y: 1 }
        }).setOrigin(0.5).setDepth(6);
      }
    }
    buildPaddies() {
      const paddies = ["suzhou", "hangzhou"];
      for (const pId of paddies) {
        const node = this.sim.nodes[pId];
        const container = this.add.container(node.x, node.y).setDepth(10);
        const halo = this.add.circle(0, 6, 56, 13938487, 0.14).setStrokeStyle(2.5, 3046763, 0.75);
        const sprite = this.add.image(0, 0, "rice_paddy").setScale(0.46);
        const nameText = this.add.text(0, 48, node.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#1E2421",
          backgroundColor: "rgba(248,243,232,0.92)",
          padding: { x: 8, y: 2 }
        }).setOrigin(0.5);
        const cdBar = this.add.rectangle(0, 65, 72, 5, 3046763, 0.9).setOrigin(0.5);
        container.add([halo, sprite, nameText, cdBar]);
        container.setInteractive(
          new import_phaser.default.Geom.Circle(0, 0, 58),
          import_phaser.default.Geom.Circle.Contains
        );
        if (container.input) container.input.cursor = "pointer";
        container.on("pointerdown", () => {
          if (this.sim.screen !== "playing" || this.sim.activeConcept) return;
          this.audio.unlockAndStart();
          this.audio.playSfx("ui", { volume: 0.55 });
          const next = this.sim.selectedPaddy === pId ? null : pId;
          this.sim.setSelectedPaddy(next);
        });
        this.paddyVisuals.set(pId, { container, sprite, halo, cdBar, nameText });
      }
    }
    buildCities() {
      const cities = ["jiankang", "chuzhou", "runzhou"];
      for (const cId of cities) {
        const node = this.sim.nodes[cId];
        const container = this.add.container(node.x, node.y).setDepth(12);
        const halo = this.add.circle(0, 4, 62, 12597547, 0.12).setStrokeStyle(3, 13938487, 0.85);
        const sprite = this.add.image(0, -4, "city_fortress").setScale(0.48);
        const nameText = this.add.text(0, -68, node.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "16px",
          fontStyle: "bold",
          color: "#1E2220",
          backgroundColor: "rgba(248,243,232,0.94)",
          padding: { x: 8, y: 2 }
        }).setOrigin(0.5);
        const barW = 104;
        const barBg = this.add.rectangle(0, 52, barW, 14, 2237988, 0.9).setStrokeStyle(1.5, 13938487);
        const barFill = this.add.rectangle(-barW / 2 + 2, 52, barW - 4, 10, 3046763).setOrigin(0, 0.5);
        const pctText = this.add.text(0, 52, "78%", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#FFF9EC"
        }).setOrigin(0.5);
        container.add([halo, sprite, nameText, barBg, barFill, pctText]);
        container.setInteractive(
          new import_phaser.default.Geom.Circle(0, 0, 68),
          import_phaser.default.Geom.Circle.Contains
        );
        if (container.input) container.input.cursor = "pointer";
        container.on("pointerover", () => {
          this.hoveredCity = cId;
        });
        container.on("pointerout", () => {
          if (this.hoveredCity === cId) this.hoveredCity = null;
        });
        container.on("pointerdown", () => {
          if (this.sim.screen !== "playing" || this.sim.activeConcept) return;
          this.audio.unlockAndStart();
          const ok = this.sim.dispatchToCity(cId);
          if (ok) {
            this.tweens.add({
              targets: sprite,
              scaleX: 0.54,
              scaleY: 0.54,
              duration: 95,
              yoyo: true
            });
          }
        });
        this.cityVisuals.set(cId, {
          container,
          sprite,
          halo,
          barBg,
          barFill,
          pctText,
          nameText
        });
      }
    }
    buildLocks() {
      for (const lock of Object.values(this.sim.locks)) {
        const container = this.add.container(lock.x, lock.y).setDepth(14);
        const pulseRing = this.add.circle(0, 0, 34, 13938487, 0).setStrokeStyle(3, 13938487, 0.9);
        const sprite = this.add.image(0, 0, "lock_gate").setScale(0.28).setRotation(lock.angle + Math.PI / 2);
        const badgeBg = this.add.rectangle(0, 29, 76, 20, 3046763, 0.95).setStrokeStyle(1.5, 16052198);
        const badgeText = this.add.text(0, 29, "OPEN", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#FFF9EC"
        }).setOrigin(0.5);
        const timerBarBg = this.add.rectangle(0, 42, 62, 5, 2237988, 0.85).setVisible(false);
        const timerBarFill = this.add.rectangle(-30, 42, 60, 3, 13938487).setOrigin(0, 0.5).setVisible(false);
        container.add([pulseRing, sprite, badgeBg, badgeText, timerBarBg, timerBarFill]);
        container.setInteractive(
          new import_phaser.default.Geom.Circle(0, 4, 42),
          import_phaser.default.Geom.Circle.Contains
        );
        if (container.input) container.input.cursor = "pointer";
        container.on("pointerdown", () => {
          if (this.sim.screen !== "playing" || this.sim.activeConcept) return;
          this.audio.unlockAndStart();
          this.sim.cycleLock(lock.id);
          this.tweens.add({
            targets: sprite,
            scaleX: 0.33,
            scaleY: 0.33,
            duration: 90,
            yoyo: true
          });
        });
        this.lockVisuals.set(lock.id, {
          container,
          sprite,
          badgeBg,
          badgeText,
          timerBarBg,
          timerBarFill,
          pulseRing
        });
      }
    }
    buildSiltObstacles() {
      for (const edge of Object.values(this.sim.edges)) {
        if (!edge.canSilt) continue;
        const mid = samplePolyline(edge.waypoints, 0.5);
        const container = this.add.container(mid.x, mid.y).setDepth(15).setVisible(false);
        const sprite = this.add.image(0, 0, "silt_blockage").setScale(0.32);
        const badgeBg = this.add.rectangle(0, 34, 114, 24, 12597547, 0.96).setStrokeStyle(1.5, 13938487);
        const badgeText = this.add.text(0, 34, `DREDGE \xB7 ${DREDGE_COST} Ag`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#FFF9EC"
        }).setOrigin(0.5);
        container.add([sprite, badgeBg, badgeText]);
        container.setInteractive(
          new import_phaser.default.Geom.Circle(0, 4, 48),
          import_phaser.default.Geom.Circle.Contains
        );
        if (container.input) container.input.cursor = "pointer";
        container.on("pointerdown", () => {
          if (this.sim.screen !== "playing" || this.sim.activeConcept) return;
          this.audio.unlockAndStart();
          this.sim.dredgeCanal(edge.id);
        });
        this.siltVisuals.set(edge.id, { container, sprite, badgeBg, badgeText });
      }
    }
    triggerInkSplash(title, subtitle, accentColor) {
      this.splashActive = true;
      this.splashTimer = 0;
      const w = this.scale.width;
      const h = this.scale.height;
      this.splashBlots = [
        { x: w * 0.5, y: h * 0.5, maxR: Math.max(w, h) * 0.52, color: 2237988, delay: 0 },
        { x: w * 0.3, y: h * 0.44, maxR: Math.max(w, h) * 0.36, color: accentColor, delay: 0.05 },
        { x: w * 0.72, y: h * 0.56, maxR: Math.max(w, h) * 0.38, color: accentColor, delay: 0.08 },
        { x: w * 0.48, y: h * 0.35, maxR: Math.max(w, h) * 0.28, color: 3884096, delay: 0.1 }
      ];
      this.splashTitleText.setText(title).setPosition(w / 2, h / 2 - 18).setVisible(true);
      this.splashSubText.setText(subtitle).setPosition(w / 2, h / 2 + 28).setVisible(true);
    }
    spawnFloatingText(x, y, text, color) {
      const t = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        backgroundColor: "rgba(248,243,232,0.92)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5).setDepth(40);
      this.tweens.add({
        targets: t,
        y: y - 42,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.easeOut",
        onComplete: () => t.destroy()
      });
    }
    spawnDeliveryBurst(x, y) {
      for (let i = 0; i < 10; i++) {
        const ang = Math.PI * 2 * i / 10 + Math.random() * 0.25;
        const dist = 24 + Math.random() * 34;
        const dot = this.add.circle(x, y, 4 + Math.random() * 2, i % 2 === 0 ? 13938487 : 12597547, 0.95).setDepth(38);
        this.tweens.add({
          targets: dot,
          x: x + Math.cos(ang) * dist,
          y: y + Math.sin(ang) * dist,
          alpha: 0,
          scale: 0.2,
          duration: 580 + Math.random() * 240,
          ease: "Quad.easeOut",
          onComplete: () => dot.destroy()
        });
      }
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const topSafe = vh < 460 ? 52 : 76;
      const bottomSafe = vh < 460 ? 60 : 88;
      const availW = Math.max(240, vw - 24);
      const availH = Math.max(200, vh - topSafe - bottomSafe);
      const contentW = 1040;
      const contentH = 620;
      const zoom = Math.min(availW / contentW, availH / contentH);
      cam.setZoom(Math.max(0.32, Math.min(1.35, zoom)));
      const verticalBias = (bottomSafe - topSafe) / (2 * Math.max(0.32, zoom));
      cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2 + verticalBias * 0.35);
      if (this.splashTitleText) {
        this.splashTitleText.setPosition(vw / 2, vh / 2 - 18);
        this.splashSubText.setPosition(vw / 2, vh / 2 + 28);
      }
    }
    update(_time, delta) {
      const dt = Math.min(0.1, delta / 1e3);
      this.sim.step(dt);
      const seasonCfg = getSeasonConfig(this.sim.season);
      this.flowPhase = (this.flowPhase + dt * 42 * seasonCfg.waterSpeedMult) % 28;
      this.tutorialPulse += dt * 4.2;
      this.drawCanals(seasonCfg.waterColor, seasonCfg.foamAlpha);
      this.drawRoutePreview();
      this.syncCities();
      this.syncPaddies();
      this.syncLocks();
      this.syncSilt();
      this.syncBarges();
      this.updateSplash(dt);
    }
    drawCanals(waterColor, foamAlpha) {
      const g = this.canalGraphics;
      g.clear();
      for (const edge of Object.values(this.sim.edges)) {
        const pts = edge.waypoints;
        g.lineStyle(24, 2895918, 0.34);
        g.beginPath();
        g.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
        g.strokePath();
        const channelColor = edge.blocked ? 9336663 : waterColor;
        g.lineStyle(17, channelColor, edge.blocked ? 0.78 : 0.84);
        g.beginPath();
        g.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
        g.strokePath();
        g.lineStyle(7, 14478054, edge.blocked ? 0.12 : 0.24);
        g.beginPath();
        g.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
        g.strokePath();
        if (!edge.blocked) {
          const numDashes = Math.max(4, Math.floor(edge.length / 28));
          g.lineStyle(2.2, 16250350, foamAlpha);
          for (let d = 0; d < numDashes; d++) {
            const t0 = (d * 28 + this.flowPhase) % edge.length / edge.length;
            const t1 = Math.min(1, t0 + 10 / edge.length);
            const p0 = samplePolyline(pts, t0);
            const p1 = samplePolyline(pts, t1);
            g.beginPath();
            g.moveTo(p0.x, p0.y);
            g.lineTo(p1.x, p1.y);
            g.strokePath();
          }
        }
      }
    }
    drawRoutePreview() {
      const g = this.routePreviewGraphics;
      g.clear();
      if (this.sim.screen !== "playing" || !this.hoveredCity) return;
      const route = this.sim.getPreviewRoute(this.hoveredCity);
      if (!route) return;
      g.lineStyle(5, 13938487, 0.82);
      for (const eId of route) {
        const pts = this.sim.edges[eId].waypoints;
        g.beginPath();
        g.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
        g.strokePath();
      }
    }
    syncCities() {
      const pulse = 0.5 + 0.5 * Math.sin(this.tutorialPulse);
      for (const [cId, vis] of this.cityVisuals) {
        const node = this.sim.nodes[cId];
        const granary = Math.max(0, Math.min(100, node.granary ?? 0));
        const pct = Math.round(granary);
        const barInnerW = 100;
        vis.barFill.width = Math.max(1, barInnerW * granary / 100);
        vis.pctText.setText(`${pct}%`);
        let fillColor = 3046763;
        if (granary < 28) {
          fillColor = 12597547;
        } else if (granary < 55) {
          fillColor = 13938487;
        }
        vis.barFill.setFillStyle(fillColor);
        const isTutorialTarget = this.sim.tutorialActive && this.sim.tutorialStep === 0 && cId === "jiankang";
        const isUrgent = granary < 30 && this.sim.screen === "playing";
        const isHovered = this.hoveredCity === cId;
        if (isTutorialTarget) {
          vis.halo.setStrokeStyle(4, 12597547, 0.65 + pulse * 0.35);
          vis.halo.setScale(1.04 + pulse * 0.12);
        } else if (isUrgent) {
          vis.halo.setStrokeStyle(4, 12597547, 0.55 + pulse * 0.45);
          vis.halo.setScale(1 + pulse * 0.08);
        } else if (isHovered) {
          vis.halo.setStrokeStyle(3.5, 13938487, 1);
          vis.halo.setScale(1.06);
        } else {
          vis.halo.setStrokeStyle(2.5, 13938487, 0.65);
          vis.halo.setScale(1);
        }
      }
    }
    syncPaddies() {
      for (const [pId, vis] of this.paddyVisuals) {
        const node = this.sim.nodes[pId];
        const isSelected = this.sim.selectedPaddy === pId;
        vis.halo.setStrokeStyle(
          isSelected ? 4 : 2.5,
          isSelected ? 12597547 : 3046763,
          isSelected ? 1 : 0.72
        );
        vis.halo.setFillStyle(isSelected ? 12597547 : 13938487, isSelected ? 0.2 : 0.12);
        const cd = node.dispatchCooldown ?? 0;
        const readyFrac = Math.max(0, Math.min(1, 1 - cd / 1.65));
        vis.cdBar.width = 72 * readyFrac;
        vis.cdBar.setFillStyle(readyFrac >= 0.99 ? 3046763 : 13938487);
      }
    }
    syncLocks() {
      const pulse = 0.5 + 0.5 * Math.sin(this.tutorialPulse);
      for (const [lockId, vis] of this.lockVisuals) {
        const lock = this.sim.locks[lockId];
        if (lock.mode === "open") {
          vis.badgeBg.setFillStyle(3046763, 0.96);
          vis.badgeText.setText("OPEN");
          vis.timerBarBg.setVisible(false);
          vis.timerBarFill.setVisible(false);
        } else if (lock.mode === "timed") {
          vis.badgeBg.setFillStyle(lock.isPassable ? 11897112 : 8215826, 0.96);
          vis.badgeText.setText(lock.isPassable ? "TIMED \xB7 GO" : "TIMED \xB7 FILL");
          vis.timerBarBg.setVisible(true);
          vis.timerBarFill.setVisible(true);
          const frac = lock.cycleTimer / lock.cyclePeriod;
          vis.timerBarFill.width = Math.max(2, 60 * (1 - frac));
        } else {
          vis.badgeBg.setFillStyle(12597547, 0.96);
          vis.badgeText.setText("CLOSED");
          vis.timerBarBg.setVisible(false);
          vis.timerBarFill.setVisible(false);
        }
        const isTutorialTarget = this.sim.tutorialActive && this.sim.tutorialStep === 1 && lockId === "lock_west";
        const isSummerWarning = this.sim.season === "summer" && lock.mode === "open" && this.sim.screen === "playing";
        if (isTutorialTarget || isSummerWarning) {
          vis.pulseRing.setVisible(true);
          vis.pulseRing.setStrokeStyle(3.5, isSummerWarning ? 12597547 : 13938487, 0.5 + pulse * 0.5);
          vis.pulseRing.setScale(0.96 + pulse * 0.16);
        } else {
          vis.pulseRing.setVisible(false);
        }
      }
    }
    syncSilt() {
      const pulse = 0.5 + 0.5 * Math.sin(this.tutorialPulse * 1.4);
      for (const [edgeId, vis] of this.siltVisuals) {
        const edge = this.sim.edges[edgeId];
        vis.container.setVisible(edge.blocked);
        if (!edge.blocked) continue;
        if (edge.dredgingProgress > 0) {
          vis.badgeBg.setFillStyle(3046763, 0.96);
          vis.badgeText.setText(`DREDGING ${Math.round(edge.dredgingProgress * 100)}%`);
          vis.sprite.setAlpha(1 - edge.dredgingProgress * 0.6);
        } else {
          vis.badgeBg.setFillStyle(12597547, 0.96);
          vis.badgeText.setText(`DREDGE \xB7 ${DREDGE_COST} Ag`);
          vis.sprite.setAlpha(1);
          vis.badgeBg.setScale(1 + pulse * 0.06);
        }
      }
    }
    syncBarges() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const barge of this.sim.barges) {
        activeIds.add(barge.id);
        let vis = this.bargeVisuals.get(barge.id);
        if (!vis) {
          const container = this.add.container(barge.x, barge.y).setDepth(20);
          const wake = this.add.ellipse(-12, 0, 26, 10, 16250350, 0.42);
          const key = barge.type === "light" ? "barge_light" : "barge_heavy";
          const scale = barge.type === "light" ? 0.24 : 0.29;
          const sprite = this.add.image(0, 0, key).setScale(scale);
          const warnDot = this.add.circle(0, -18, 6, 12597547, 1).setStrokeStyle(1.5, 16578540).setVisible(false);
          container.add([wake, sprite, warnDot]);
          vis = { container, sprite, wake, warnDot };
          this.bargeVisuals.set(barge.id, vis);
        }
        vis.container.setPosition(barge.x, barge.y);
        vis.sprite.setRotation(barge.angle);
        vis.wake.setRotation(barge.angle);
        vis.wake.setVisible(!barge.waitingAtLock);
        vis.warnDot.setVisible(barge.floodDamaged || barge.waitingAtLock !== null);
        vis.warnDot.setFillStyle(barge.floodDamaged ? 12597547 : 13938487);
      }
      for (const [id, vis] of this.bargeVisuals) {
        if (!activeIds.has(id)) {
          vis.container.destroy();
          this.bargeVisuals.delete(id);
        }
      }
    }
    updateSplash(dt) {
      if (!this.splashActive) return;
      this.splashTimer += dt;
      const progress = this.splashTimer / this.splashDuration;
      const g = this.splashGraphics;
      g.clear();
      if (progress >= 1) {
        this.splashActive = false;
        this.splashTitleText.setVisible(false);
        this.splashSubText.setVisible(false);
        return;
      }
      const alpha = progress < 0.22 ? progress / 0.22 : progress < 0.56 ? 1 : Math.max(0, 1 - (progress - 0.56) / 0.44);
      for (const blot of this.splashBlots) {
        const localP = Math.max(0, Math.min(1, (progress - blot.delay) / 0.5));
        const eased = 1 - Math.pow(1 - localP, 3);
        const r = blot.maxR * eased;
        if (r > 2) {
          g.fillStyle(blot.color, alpha * 0.46);
          g.fillCircle(blot.x, blot.y, r);
          g.fillStyle(blot.color, alpha * 0.24);
          g.fillCircle(blot.x + 24, blot.y - 16, r * 0.78);
        }
      }
      this.splashTitleText.setAlpha(alpha);
      this.splashSubText.setAlpha(alpha);
    }
  };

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

  // src/data/educationData.ts
  var TUTORIAL_STEPS = [
    {
      title: "Step 1 of 3 \xB7 Dispatch Grain",
      desktopText: "Click Jiankang Citadel (top-left fortress) to send your first Light Skiff loaded with rice from Suzhou Paddies.",
      touchText: "Tap Jiankang Citadel (top-left fortress) to send your first Light Skiff loaded with rice from Suzhou Paddies."
    },
    {
      title: "Step 2 of 3 \xB7 Schedule a Lock Gate",
      desktopText: "Click the West Lock Gate on the canal to cycle its mode (Open -> Timed Cycle -> Closed). Timed Cycle safely regulates water levels!",
      touchText: "Tap the West Lock Gate on the canal to cycle its mode (Open -> Timed Cycle -> Closed). Timed Cycle safely regulates water levels!"
    },
    {
      title: "Step 3 of 3 \xB7 Complete Delivery",
      desktopText: "Watch your barge reach the citadel! Deliveries refill city granaries and earn Silver Reserves for future shipments and emergency dredging.",
      touchText: "Watch your barge reach the citadel! Deliveries refill city granaries and earn Silver Reserves for future shipments and emergency dredging."
    }
  ];
  var CONCEPT_CARDS = {
    barge_tonnage: {
      id: "barge_tonnage",
      kicker: "Supply-Chain Concept \xB7 Tonnage",
      title: "Barge Tonnage: Speed vs. Capacity",
      definition: "Tonnage measures how much cargo weight a vessel can carry safely.",
      body: "Light Swift Skiffs carry less rice (+22%) but travel fast and float high in shallow canals. Heavy Grain Barges carry twice the grain (+45%) and earn more Silver, but move slower and need deeper, calmer water.",
      realWorld: "Modern logistics balances the same trade-off: express delivery vans move small packages quickly, while giant container ships carry massive loads slowly at lower cost per item."
    },
    lock_gates: {
      id: "lock_gates",
      kicker: "Hydraulic Engineering \xB7 Lock Gates",
      title: "How Canal Lock Gates Work",
      definition: "A Lock Gate is a gated water chamber that raises or lowers boats between different river heights.",
      body: "Open gates let barges pass instantly in calm weather. Timed Cycle gates briefly pause barges to equalize water pressure\u2014keeping Heavy Barges safe during floods. Closed gates halt traffic completely.",
      realWorld: "The Song-era Grand Canal pioneered double-gate pound locks! Today, the Panama Canal and Erie Canal use the exact same water-elevator principle to lift ships over hills."
    },
    flood_surge: {
      id: "flood_surge",
      kicker: "Seasonal Weather \xB7 Flood Management",
      title: "Summer Monsoon Flood Surge",
      definition: "A Flood Surge occurs when heavy seasonal rains swell rivers, creating fast, turbulent currents.",
      body: "Switch your Lock Gates to TIMED CYCLE during Summer Flood! If a Heavy Grain Barge enters a wide-open lock during a flood surge, rushing water damages its hull and slows its delivery.",
      realWorld: "River engineers today monitor rainfall gauges and adjust floodgates and spillways in advance so cargo ships and riverside towns stay protected during storms."
    },
    emergency_dredging: {
      id: "emergency_dredging",
      kicker: "Contingency Budgeting \xB7 Dredging",
      title: "Canal Blockage & Emergency Dredging",
      definition: "Dredging means scooping mud, silt, and driftwood off a canal bed so boats can pass again.",
      body: "A canal segment is blocked! You face a classic budget trade-off: spend 40 Silver Reserves to dredge the direct canal immediately, or save your Silver and let barges take the longer Huaiyin Crossing bypass.",
      realWorld: "Keeping an emergency reserve fund\u2014for ports, cities, or family budgets\u2014lets you solve sudden disruptions quickly instead of facing costly delays."
    },
    low_water_bottlenecks: {
      id: "low_water_bottlenecks",
      kicker: "Operations Planning \xB7 Draft & Bottlenecks",
      title: "Autumn Low Water & Bottlenecks",
      definition: "Draft is how deep a boat hull sits below the waterline. A Bottleneck is a narrow point that slows down the whole supply line.",
      body: "In Autumn, river levels drop. Heavy Barges have a deep draft and scrape slowly through shallow canals. Dispatch Light Swift Skiffs for urgent cities, and keep lock queues clear to avoid bottlenecks!",
      realWorld: "During droughts on the Mississippi or Rhine rivers, shipping companies load barges lighter so they float higher and avoid getting stuck on sandbars."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Granary",
      definition: "A fortified storehouse for grain. Each northern Yangtze city relies on its granary meter\u2014if any drops to 0%, the defense line fails."
    },
    {
      term: "Tonnage",
      definition: "The cargo capacity of a vessel. Higher tonnage delivers more rice per trip but requires deeper water and calmer currents."
    },
    {
      term: "Lock Gate",
      definition: "A gated canal chamber acting like a water elevator. Open = instant pass; Timed Cycle = safe flood regulation; Closed = halt traffic."
    },
    {
      term: "Siltation",
      definition: "Mud, sand, and debris carried by river currents that settle on the canal floor and can block passing barges."
    },
    {
      term: "Dredging",
      definition: "Clearing settled silt and flood debris from a canal bed. Costs 40 Silver Reserves to quickly restore a blocked route."
    },
    {
      term: "Draft",
      definition: "How deep a barge hull sinks beneath the water surface. Light Skiffs have a shallow draft and stay fast in Autumn Low Water."
    },
    {
      term: "Bottleneck",
      definition: "A chokepoint\u2014such as a closed lock or blocked canal\u2014where traffic backs up and slows deliveries across the entire network."
    },
    {
      term: "Contingency Budget",
      definition: "Silver Reserves kept on hand for unexpected emergencies like sudden flood siltation, rather than spending every coin immediately."
    }
  ];

  // src/ui/HudController.ts
  var PROFILE_KEY = "yangtze_grain_fleet_profile";
  var DEFAULT_PROFILE = {
    schemaVersion: 1,
    bestScore: 0,
    campaignsWon: 0
  };
  var HudController = class {
    sim;
    audio;
    profile = { ...DEFAULT_PROFILE };
    toastTimeout = null;
    isTouchDevice;
    // DOM elements
    titleOverlay;
    uiLayer;
    btnStart;
    chkTutorial;
    titleBestRecord;
    hudSeason;
    hudFlow;
    hudSilver;
    hudDeliveries;
    btnSpeed;
    btnPause;
    btnGlossary;
    btnMute;
    tutorialBanner;
    tutorialStepLabel;
    tutorialStepText;
    btnSkipTutorial;
    statusToast;
    btnBargeLight;
    btnBargeHeavy;
    dispatchHint;
    conceptModal;
    conceptKicker;
    conceptTitle;
    conceptDefinition;
    conceptBody;
    conceptRealworld;
    btnConceptOk;
    glossaryModal;
    glossaryList;
    btnGlossaryClose;
    btnGlossaryResume;
    gameoverModal;
    gameoverKicker;
    gameoverTitle;
    gameoverBody;
    summaryScore;
    summaryDeliveries;
    summarySilver;
    summaryDays;
    gameoverReflection;
    btnPlayAgain;
    wasPausedBeforeGlossary = false;
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.isTouchDevice = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
      this.titleOverlay = document.getElementById("title-overlay");
      this.uiLayer = document.getElementById("ui-layer");
      this.btnStart = document.getElementById("btn-start-campaign");
      this.chkTutorial = document.getElementById("chk-tutorial");
      this.titleBestRecord = document.getElementById("title-best-record");
      this.hudSeason = document.getElementById("hud-season");
      this.hudFlow = document.getElementById("hud-flow");
      this.hudSilver = document.getElementById("hud-silver");
      this.hudDeliveries = document.getElementById("hud-deliveries");
      this.btnSpeed = document.getElementById("btn-speed");
      this.btnPause = document.getElementById("btn-pause");
      this.btnGlossary = document.getElementById("btn-glossary");
      this.btnMute = document.getElementById("btn-mute");
      this.tutorialBanner = document.getElementById("tutorial-banner");
      this.tutorialStepLabel = document.getElementById("tutorial-step-label");
      this.tutorialStepText = document.getElementById("tutorial-step-text");
      this.btnSkipTutorial = document.getElementById("btn-skip-tutorial");
      this.statusToast = document.getElementById("status-toast");
      this.btnBargeLight = document.getElementById("btn-barge-light");
      this.btnBargeHeavy = document.getElementById("btn-barge-heavy");
      this.dispatchHint = document.getElementById("dispatch-hint");
      this.conceptModal = document.getElementById("concept-modal");
      this.conceptKicker = document.getElementById("concept-kicker");
      this.conceptTitle = document.getElementById("concept-title");
      this.conceptDefinition = document.getElementById("concept-definition");
      this.conceptBody = document.getElementById("concept-body");
      this.conceptRealworld = document.getElementById("concept-realworld");
      this.btnConceptOk = document.getElementById("btn-concept-ok");
      this.glossaryModal = document.getElementById("glossary-modal");
      this.glossaryList = document.getElementById("glossary-list");
      this.btnGlossaryClose = document.getElementById("btn-glossary-close");
      this.btnGlossaryResume = document.getElementById("btn-glossary-resume");
      this.gameoverModal = document.getElementById("gameover-modal");
      this.gameoverKicker = document.getElementById("gameover-kicker");
      this.gameoverTitle = document.getElementById("gameover-title");
      this.gameoverBody = document.getElementById("gameover-body");
      this.summaryScore = document.getElementById("summary-score");
      this.summaryDeliveries = document.getElementById("summary-deliveries");
      this.summarySilver = document.getElementById("summary-silver");
      this.summaryDays = document.getElementById("summary-days");
      this.gameoverReflection = document.getElementById("gameover-reflection");
      this.btnPlayAgain = document.getElementById("btn-play-again");
      this.populateGlossary();
      this.updateDeviceCopy();
      this.bindDomEvents();
      this.bindSimEvents();
      this.hydrateProfile();
      this.render();
    }
    async hydrateProfile() {
      try {
        const saved = await loadState(PROFILE_KEY, DEFAULT_PROFILE);
        if (saved && typeof saved === "object") {
          this.profile = {
            schemaVersion: 1,
            bestScore: Number.isFinite(saved.bestScore) ? saved.bestScore : 0,
            campaignsWon: Number.isFinite(saved.campaignsWon) ? saved.campaignsWon : 0
          };
        }
      } catch {
        this.profile = { ...DEFAULT_PROFILE };
      }
      this.titleBestRecord.textContent = `Best Score: ${this.profile.bestScore}`;
    }
    populateGlossary() {
      this.glossaryList.innerHTML = "";
      for (const item of GLOSSARY_ENTRIES) {
        const wrapper = document.createElement("div");
        wrapper.className = "glossary-item";
        const dt = document.createElement("dt");
        dt.textContent = item.term;
        const dd = document.createElement("dd");
        dd.textContent = item.definition;
        wrapper.appendChild(dt);
        wrapper.appendChild(dd);
        this.glossaryList.appendChild(wrapper);
      }
    }
    updateDeviceCopy() {
      this.dispatchHint.textContent = this.isTouchDevice ? "Tap any northern fortress to dispatch a grain barge. Tap lock gates to schedule flow." : "Click any northern fortress to dispatch a grain barge. Click lock gates to schedule flow.";
    }
    bindDomEvents() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.playSfx("ui", { volume: 0.65 });
        this.sim.startCampaign(this.chkTutorial.checked);
      });
      this.btnSpeed.addEventListener("click", () => {
        this.audio.playSfx("ui", { volume: 0.55 });
        this.sim.toggleSpeed();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.playSfx("ui", { volume: 0.55 });
        this.sim.togglePause();
      });
      this.btnGlossary.addEventListener("click", () => {
        this.audio.playSfx("ui", { volume: 0.55 });
        this.openGlossary();
      });
      const closeGlossary = () => {
        this.audio.playSfx("ui", { volume: 0.55 });
        this.glossaryModal.classList.add("hidden");
        if (!this.wasPausedBeforeGlossary && !this.sim.activeConcept) {
          this.sim.setPaused(false);
        }
        this.render();
      };
      this.btnGlossaryClose.addEventListener("click", closeGlossary);
      this.btnGlossaryResume.addEventListener("click", closeGlossary);
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStart();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Sound";
        this.btnMute.classList.toggle("active", muted);
      });
      this.btnSkipTutorial.addEventListener("click", () => {
        this.audio.playSfx("ui", { volume: 0.55 });
        this.sim.skipTutorial();
      });
      this.btnBargeLight.addEventListener("click", () => {
        this.audio.playSfx("ui", { volume: 0.55 });
        this.sim.setSelectedBarge("light");
      });
      this.btnBargeHeavy.addEventListener("click", () => {
        this.audio.playSfx("ui", { volume: 0.55 });
        this.sim.setSelectedBarge("heavy");
      });
      this.btnConceptOk.addEventListener("click", () => {
        this.audio.playSfx("ui", { volume: 0.6 });
        this.sim.dismissConcept();
      });
      this.btnPlayAgain.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.playSfx("ui", { volume: 0.65 });
        this.gameoverModal.classList.add("hidden");
        this.sim.startCampaign(false);
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("toast", (msg) => {
        this.showToast(msg);
      });
      this.sim.on("conceptTriggered", (conceptId) => {
        this.showConceptModal(conceptId);
      });
      this.sim.on("campaignEnded", ({ victory, failedCity }) => {
        this.showGameOverModal(victory, failedCity);
      });
    }
    openGlossary() {
      if (this.sim.screen !== "playing") return;
      this.wasPausedBeforeGlossary = this.sim.paused;
      this.sim.setPaused(true);
      this.glossaryModal.classList.remove("hidden");
    }
    showToast(msg) {
      this.statusToast.textContent = msg;
      this.statusToast.classList.remove("hidden");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.statusToast.classList.add("hidden");
      }, 3800);
    }
    showConceptModal(conceptId) {
      const card = CONCEPT_CARDS[conceptId];
      if (!card) return;
      this.conceptKicker.textContent = card.kicker;
      this.conceptTitle.textContent = card.title;
      this.conceptDefinition.textContent = card.definition;
      this.conceptBody.textContent = card.body;
      this.conceptRealworld.textContent = card.realWorld;
      this.conceptModal.classList.remove("hidden");
    }
    showGameOverModal(victory, failedCity) {
      const snap = this.sim.getSnapshot();
      if (snap.score > this.profile.bestScore) {
        this.profile.bestScore = snap.score;
      }
      if (victory) {
        this.profile.campaignsWon += 1;
      }
      void saveState(PROFILE_KEY, this.profile);
      this.titleBestRecord.textContent = `Best Score: ${this.profile.bestScore}`;
      this.gameoverKicker.textContent = victory ? "Four Seasons Sustained" : "Supply Line Broken";
      this.gameoverTitle.textContent = victory ? "Imperial Logistics Commendation!" : `${failedCity ?? "A Fortress"} Granary Depleted`;
      this.gameoverBody.textContent = victory ? "Outstanding work, Transport Commissioner! Your Grand Canal fleet sustained all three fortified Yangtze cities through Spring rains, Summer floods, Autumn low water, and the Winter push." : `${failedCity ?? "A northern city"} ran out of rice reserves on Day ${snap.day}. Try balancing swift Light Skiffs for emergencies with Timed Cycle lock gates during floods.`;
      this.summaryScore.textContent = String(snap.score);
      this.summaryDeliveries.textContent = String(snap.deliveries);
      this.summarySilver.textContent = `${snap.totalSilverEarned} Ag`;
      this.summaryDays.textContent = `${snap.day} / ${snap.maxDays}`;
      this.gameoverReflection.textContent = victory ? "Just like real-world supply chain managers, you adapted vessel capacity, hydraulic lock timing, and emergency dredging budgets to changing seasonal conditions." : "Real supply chains rely on watching bottlenecks early and keeping a contingency fund ready for sudden river blockages.";
      this.gameoverModal.classList.remove("hidden");
    }
    render() {
      const snap = this.sim.getSnapshot();
      const seasonCfg = getSeasonConfig(snap.season);
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.uiLayer.classList.toggle("hidden", snap.screen === "title");
      if (snap.screen !== "playing" || !snap.activeConcept) {
        this.conceptModal.classList.add("hidden");
      }
      if (snap.screen !== "gameover") {
        this.gameoverModal.classList.add("hidden");
      }
      this.hudSeason.textContent = `${seasonCfg.name} \xB7 Day ${snap.day}/${snap.maxDays}`;
      this.hudFlow.textContent = seasonCfg.flowLabel;
      this.hudFlow.className = `hud-value ${seasonCfg.flowClass}`;
      this.hudSilver.textContent = `${snap.silver} Ag`;
      this.hudDeliveries.textContent = String(snap.deliveries);
      this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
      this.btnSpeed.classList.toggle("active", snap.speedMultiplier > 1);
      this.btnPause.textContent = snap.paused ? "Resume" : "Pause";
      this.btnPause.classList.toggle("active", snap.paused);
      this.btnBargeLight.classList.toggle("selected", snap.selectedBarge === "light");
      this.btnBargeHeavy.classList.toggle("selected", snap.selectedBarge === "heavy");
      if (snap.screen === "playing" && snap.tutorialActive && snap.tutorialStep < TUTORIAL_STEPS.length) {
        const step = TUTORIAL_STEPS[snap.tutorialStep];
        this.tutorialStepLabel.textContent = step.title;
        this.tutorialStepText.textContent = this.isTouchDevice ? step.touchText : step.desktopText;
        this.tutorialBanner.classList.remove("hidden");
      } else {
        this.tutorialBanner.classList.add("hidden");
      }
    }
  };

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
  var TRACKS = {
    bgm: "assets/audio/bgm_yangtze.mp3",
    deliver: "assets/audio/sfx_deliver.wav",
    dispatch: "assets/audio/sfx_dispatch.wav",
    lock: "assets/audio/sfx_lock.wav",
    dredge: "assets/audio/sfx_dredge.wav",
    alert: "assets/audio/sfx_alert.wav",
    season: "assets/audio/sfx_season.wav",
    ui: "assets/audio/sfx_ui.wav"
  };
  var GameAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.68,
        muteStorageKey: "yangtze_grain_fleet_muted",
        defaultSfxMinGapMs: 65
      });
    }
    async unlockAndStart() {
      this.manager.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.manager.load(TRACKS);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    playSfx(key, opts) {
      if (!this.loaded) return;
      this.manager.playSfx(key, {
        volume: opts?.volume ?? 0.72,
        jitter: opts?.jitter ?? 0.04
      });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const audio = new GameAudio();
    const sim = new CanalSimulation();
    const canalScene = new CanalScene();
    canalScene.attach(sim, audio);
    const hud = new HudController(sim, audio);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      backgroundColor: "#F4EFE6",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [canalScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          sim.setPaused(true);
        });
        canvas.addEventListener("webglcontextrestored", () => {
          if (!sim.activeConcept) {
            sim.setPaused(false);
          }
        });
      }
    });
    window.addEventListener("keydown", (e) => {
      if (sim.screen !== "playing") return;
      if (e.key === "1") {
        sim.setSelectedBarge("light");
      } else if (e.key === "2") {
        sim.setSelectedBarge("heavy");
      } else if (e.key === " " || e.key === "p" || e.key === "P") {
        if (sim.activeConcept) {
          sim.dismissConcept();
        } else {
          sim.togglePause();
        }
        e.preventDefault();
      } else if (e.key === "f" || e.key === "F") {
        sim.toggleSpeed();
      } else if (e.key === "Enter" && sim.activeConcept) {
        sim.dismissConcept();
      }
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        hud.render();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startCampaign(withTutorial = true) {
        sim.startCampaign(withTutorial);
      },
      dispatchToCity(cityId, bargeType) {
        return sim.dispatchToCity(cityId, bargeType);
      },
      cycleLock(lockId) {
        return sim.cycleLock(lockId);
      },
      dredgeCanal(edgeId) {
        return sim.dredgeCanal(edgeId);
      },
      dismissConcept() {
        sim.dismissConcept();
      },
      skipTutorial() {
        sim.skipTutorial();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUZrdlVXNy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL21hcERhdGEudHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3NjZW5lcy9DYW5hbFNjZW5lLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vc3JjL2RhdGEvZWR1Y2F0aW9uRGF0YS50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQ2FuYWxTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IENhbmFsU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9DYW5hbFNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBCYXJnZVR5cGUsIEVkZ2VJZCwgTG9ja0lkLCBOb2RlSWQgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQ29udGludWUgd2l0aCBmYWxsYmFjayBmb250cyBpZiBmb250IGxvYWRpbmcgZmFpbHNcbiAgICB9XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgY29uc3Qgc2ltID0gbmV3IENhbmFsU2ltdWxhdGlvbigpO1xuICBjb25zdCBjYW5hbFNjZW5lID0gbmV3IENhbmFsU2NlbmUoKTtcbiAgY2FuYWxTY2VuZS5hdHRhY2goc2ltLCBhdWRpbyk7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBhdWRpbyk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1yb290JyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjRjRFRkU2JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW2NhbmFsU2NlbmVdLFxuICB9KTtcblxuICAvLyBXZWJHTCBjb250ZXh0IGxvc3MgcmVzaWxpZW5jZVxuICBnYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICAgIH0pO1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dHJlc3RvcmVkJywgKCkgPT4ge1xuICAgICAgICBpZiAoIXNpbS5hY3RpdmVDb25jZXB0KSB7XG4gICAgICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIHBsYXllcnNcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAoZS5rZXkgPT09ICcxJykge1xuICAgICAgc2ltLnNldFNlbGVjdGVkQmFyZ2UoJ2xpZ2h0Jyk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzInKSB7XG4gICAgICBzaW0uc2V0U2VsZWN0ZWRCYXJnZSgnaGVhdnknKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnICcgfHwgZS5rZXkgPT09ICdwJyB8fCBlLmtleSA9PT0gJ1AnKSB7XG4gICAgICBpZiAoc2ltLmFjdGl2ZUNvbmNlcHQpIHtcbiAgICAgICAgc2ltLmRpc21pc3NDb25jZXB0KCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzaW0udG9nZ2xlUGF1c2UoKTtcbiAgICAgIH1cbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnZicgfHwgZS5rZXkgPT09ICdGJykge1xuICAgICAgc2ltLnRvZ2dsZVNwZWVkKCk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VudGVyJyAmJiBzaW0uYWN0aXZlQ29uY2VwdCkge1xuICAgICAgc2ltLmRpc21pc3NDb25jZXB0KCk7XG4gICAgfVxuICB9KTtcblxuICAvLyBEZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBkZWJ1Z2dpbmdcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgICAgaHVkLnJlbmRlcigpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBzdGFydENhbXBhaWduKHdpdGhUdXRvcmlhbCA9IHRydWUpIHtcbiAgICAgIHNpbS5zdGFydENhbXBhaWduKHdpdGhUdXRvcmlhbCk7XG4gICAgfSxcbiAgICBkaXNwYXRjaFRvQ2l0eShjaXR5SWQ6IE5vZGVJZCwgYmFyZ2VUeXBlPzogQmFyZ2VUeXBlKSB7XG4gICAgICByZXR1cm4gc2ltLmRpc3BhdGNoVG9DaXR5KGNpdHlJZCwgYmFyZ2VUeXBlKTtcbiAgICB9LFxuICAgIGN5Y2xlTG9jayhsb2NrSWQ6IExvY2tJZCkge1xuICAgICAgcmV0dXJuIHNpbS5jeWNsZUxvY2sobG9ja0lkKTtcbiAgICB9LFxuICAgIGRyZWRnZUNhbmFsKGVkZ2VJZDogRWRnZUlkKSB7XG4gICAgICByZXR1cm4gc2ltLmRyZWRnZUNhbmFsKGVkZ2VJZCk7XG4gICAgfSxcbiAgICBkaXNtaXNzQ29uY2VwdCgpIHtcbiAgICAgIHNpbS5kaXNtaXNzQ29uY2VwdCgpO1xuICAgIH0sXG4gICAgc2tpcFR1dG9yaWFsKCkge1xuICAgICAgc2ltLnNraXBUdXRvcmlhbCgpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHtcbiAgQmFyZ2VTcGVjLFxuICBCYXJnZVR5cGUsXG4gIENhbmFsRWRnZSxcbiAgQ2FuYWxOb2RlLFxuICBFZGdlSWQsXG4gIExvY2tHYXRlRW50aXR5LFxuICBMb2NrSWQsXG4gIE5vZGVJZCxcbiAgU2Vhc29uQ29uZmlnLFxuICBTZWFzb25JZCxcbiAgVmVjMixcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgV09STERfV0lEVEggPSAxMjgwO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0hFSUdIVCA9IDc2MDtcblxuZXhwb3J0IGNvbnN0IERSRURHRV9DT1NUID0gNDA7XG5leHBvcnQgY29uc3QgRFJFREdFX0RVUkFUSU9OX1NFQyA9IDEuNDtcbmV4cG9ydCBjb25zdCBNQVhfREFZUyA9IDEyMDtcbmV4cG9ydCBjb25zdCBEQVlTX1BFUl9TRUNPTkQgPSAwLjg1OyAvLyB+MTQxcyBmdWxsIDQtc2Vhc29uIGNhbXBhaWduIGF0IDF4IHNwZWVkXG5cbmV4cG9ydCBjb25zdCBCQVJHRV9TUEVDUzogUmVjb3JkPEJhcmdlVHlwZSwgQmFyZ2VTcGVjPiA9IHtcbiAgbGlnaHQ6IHtcbiAgICB0eXBlOiAnbGlnaHQnLFxuICAgIGxhYmVsOiAnTGlnaHQgU3dpZnQgU2tpZmYnLFxuICAgIGNvc3Q6IDE1LFxuICAgIGdyYWluQW1vdW50OiAyMixcbiAgICBzaWx2ZXJSZXdhcmQ6IDMyLFxuICAgIGJhc2VTcGVlZDogMTIyLFxuICAgIGxvd1dhdGVyRmFjdG9yOiAwLjk2LFxuICAgIGZsb29kUmlza09wZW5Mb2NrOiBmYWxzZSxcbiAgfSxcbiAgaGVhdnk6IHtcbiAgICB0eXBlOiAnaGVhdnknLFxuICAgIGxhYmVsOiAnSGVhdnkgR3JhaW4gQmFyZ2UnLFxuICAgIGNvc3Q6IDI1LFxuICAgIGdyYWluQW1vdW50OiA0NSxcbiAgICBzaWx2ZXJSZXdhcmQ6IDU2LFxuICAgIGJhc2VTcGVlZDogNzYsXG4gICAgbG93V2F0ZXJGYWN0b3I6IDAuNjgsXG4gICAgZmxvb2RSaXNrT3BlbkxvY2s6IHRydWUsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgU0VBU09OUzogU2Vhc29uQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ3NwcmluZycsXG4gICAgbmFtZTogJ1NwcmluZycsXG4gICAgc3VidGl0bGU6ICdTdGVhZHkgUmFpbnMgJiBDYWxtIEN1cnJlbnRzJyxcbiAgICBzdGFydERheTogMSxcbiAgICBlbmREYXk6IDMwLFxuICAgIGZsb3dMYWJlbDogJ01vZGVyYXRlICgxLjB4KScsXG4gICAgZmxvd0NsYXNzOiAnZmxvdy1ub3JtYWwnLFxuICAgIHdhdGVyU3BlZWRNdWx0OiAxLjAsXG4gICAgY29uc3VtcHRpb25NdWx0OiAwLjkyLFxuICAgIHRpbnRIZXg6IDB4NmVhMDdjLFxuICAgIHRpbnRBbHBoYTogMC4wNSxcbiAgICB3YXRlckNvbG9yOiAweDRmN2Y4NyxcbiAgICBmb2FtQWxwaGE6IDAuMjUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N1bW1lcicsXG4gICAgbmFtZTogJ1N1bW1lciBGbG9vZCcsXG4gICAgc3VidGl0bGU6ICdNb25zb29uIFN1cmdlIFx1MjAxNCBVc2UgVGltZWQgTG9ja3MhJyxcbiAgICBzdGFydERheTogMzEsXG4gICAgZW5kRGF5OiA2MCxcbiAgICBmbG93TGFiZWw6ICdGbG9vZCBTdXJnZSAoMS41eCknLFxuICAgIGZsb3dDbGFzczogJ2Zsb3ctZmxvb2QnLFxuICAgIHdhdGVyU3BlZWRNdWx0OiAxLjQ4LFxuICAgIGNvbnN1bXB0aW9uTXVsdDogMS4wNSxcbiAgICB0aW50SGV4OiAweDJjNGI1YyxcbiAgICB0aW50QWxwaGE6IDAuMTEsXG4gICAgd2F0ZXJDb2xvcjogMHgzYjYzNzQsXG4gICAgZm9hbUFscGhhOiAwLjYyLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhdXR1bW4nLFxuICAgIG5hbWU6ICdBdXR1bW4gTG93IFdhdGVyJyxcbiAgICBzdWJ0aXRsZTogJ1NoYWxsb3cgQ2hhbm5lbHMgXHUyMDE0IExpZ2h0IFNraWZmcyBTaGluZScsXG4gICAgc3RhcnREYXk6IDYxLFxuICAgIGVuZERheTogOTAsXG4gICAgZmxvd0xhYmVsOiAnTG93IFdhdGVyICgwLjd4KScsXG4gICAgZmxvd0NsYXNzOiAnZmxvdy1sb3cnLFxuICAgIHdhdGVyU3BlZWRNdWx0OiAwLjcyLFxuICAgIGNvbnN1bXB0aW9uTXVsdDogMS4wOCxcbiAgICB0aW50SGV4OiAweGI3ODQzZCxcbiAgICB0aW50QWxwaGE6IDAuMSxcbiAgICB3YXRlckNvbG9yOiAweDZjODc4MixcbiAgICBmb2FtQWxwaGE6IDAuMTYsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3dpbnRlcicsXG4gICAgbmFtZTogJ1dpbnRlciBQdXNoJyxcbiAgICBzdWJ0aXRsZTogJ0hpZ2ggR2Fycmlzb24gRGVtYW5kIFx1MjAxNCBIb2xkIHRoZSBMaW5lJyxcbiAgICBzdGFydERheTogOTEsXG4gICAgZW5kRGF5OiAxMjAsXG4gICAgZmxvd0xhYmVsOiAnQnJpc2sgQ29sZCAoMS4xeCknLFxuICAgIGZsb3dDbGFzczogJ2Zsb3ctbm9ybWFsJyxcbiAgICB3YXRlclNwZWVkTXVsdDogMS4wOCxcbiAgICBjb25zdW1wdGlvbk11bHQ6IDEuMTgsXG4gICAgdGludEhleDogMHg1YzczODgsXG4gICAgdGludEFscGhhOiAwLjEsXG4gICAgd2F0ZXJDb2xvcjogMHg0NjZkN2EsXG4gICAgZm9hbUFscGhhOiAwLjM0LFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNlYXNvbkZvckRheShkYXk6IG51bWJlcik6IFNlYXNvbkNvbmZpZyB7XG4gIGZvciAoY29uc3QgcyBvZiBTRUFTT05TKSB7XG4gICAgaWYgKGRheSA+PSBzLnN0YXJ0RGF5ICYmIGRheSA8PSBzLmVuZERheSkge1xuICAgICAgcmV0dXJuIHM7XG4gICAgfVxuICB9XG4gIHJldHVybiBTRUFTT05TW1NFQVNPTlMubGVuZ3RoIC0gMV07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTZWFzb25Db25maWcoaWQ6IFNlYXNvbklkKTogU2Vhc29uQ29uZmlnIHtcbiAgcmV0dXJuIFNFQVNPTlMuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpID8/IFNFQVNPTlNbMF07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsTm9kZXMoKTogUmVjb3JkPE5vZGVJZCwgQ2FuYWxOb2RlPiB7XG4gIHJldHVybiB7XG4gICAgc3V6aG91OiB7XG4gICAgICBpZDogJ3N1emhvdScsXG4gICAgICBuYW1lOiAnU3V6aG91IFBhZGRpZXMnLFxuICAgICAgcm9sZTogJ3BhZGR5JyxcbiAgICAgIHg6IDMyNSxcbiAgICAgIHk6IDYxMCxcbiAgICAgIGRpc3BhdGNoQ29vbGRvd246IDAsXG4gICAgfSxcbiAgICBoYW5nemhvdToge1xuICAgICAgaWQ6ICdoYW5nemhvdScsXG4gICAgICBuYW1lOiAnSGFuZ3pob3UgUGFkZGllcycsXG4gICAgICByb2xlOiAncGFkZHknLFxuICAgICAgeDogOTU1LFxuICAgICAgeTogNjEwLFxuICAgICAgZGlzcGF0Y2hDb29sZG93bjogMCxcbiAgICB9LFxuICAgIHpoZW5qaWFuZzoge1xuICAgICAgaWQ6ICd6aGVuamlhbmcnLFxuICAgICAgbmFtZTogJ1poZW5qaWFuZyBIdWInLFxuICAgICAgcm9sZTogJ2p1bmN0aW9uJyxcbiAgICAgIHg6IDM3NSxcbiAgICAgIHk6IDM5MixcbiAgICB9LFxuICAgIHlhbmd6aG91OiB7XG4gICAgICBpZDogJ3lhbmd6aG91JyxcbiAgICAgIG5hbWU6ICdZYW5nemhvdSBIdWInLFxuICAgICAgcm9sZTogJ2p1bmN0aW9uJyxcbiAgICAgIHg6IDkwNSxcbiAgICAgIHk6IDM5MixcbiAgICB9LFxuICAgIGh1YWl5aW46IHtcbiAgICAgIGlkOiAnaHVhaXlpbicsXG4gICAgICBuYW1lOiAnSHVhaXlpbiBDcm9zc2luZycsXG4gICAgICByb2xlOiAnanVuY3Rpb24nLFxuICAgICAgeDogNjQwLFxuICAgICAgeTogMzYwLFxuICAgIH0sXG4gICAgamlhbmthbmc6IHtcbiAgICAgIGlkOiAnamlhbmthbmcnLFxuICAgICAgbmFtZTogJ0ppYW5rYW5nIENpdGFkZWwnLFxuICAgICAgcm9sZTogJ2NpdHknLFxuICAgICAgeDogMjQ1LFxuICAgICAgeTogMTc1LFxuICAgICAgZ3JhbmFyeTogNzYsXG4gICAgICBtYXhHcmFuYXJ5OiAxMDAsXG4gICAgICBkZXBsZXRpb25SYXRlOiAxLjU1LFxuICAgICAgZGVsaXZlcmllc1JlY2VpdmVkOiAwLFxuICAgIH0sXG4gICAgY2h1emhvdToge1xuICAgICAgaWQ6ICdjaHV6aG91JyxcbiAgICAgIG5hbWU6ICdDaHV6aG91IEZvcnRyZXNzJyxcbiAgICAgIHJvbGU6ICdjaXR5JyxcbiAgICAgIHg6IDY0MCxcbiAgICAgIHk6IDE1NSxcbiAgICAgIGdyYW5hcnk6IDgwLFxuICAgICAgbWF4R3JhbmFyeTogMTAwLFxuICAgICAgZGVwbGV0aW9uUmF0ZTogMS42LFxuICAgICAgZGVsaXZlcmllc1JlY2VpdmVkOiAwLFxuICAgIH0sXG4gICAgcnVuemhvdToge1xuICAgICAgaWQ6ICdydW56aG91JyxcbiAgICAgIG5hbWU6ICdSdW56aG91IEJhc3Rpb24nLFxuICAgICAgcm9sZTogJ2NpdHknLFxuICAgICAgeDogMTAzNSxcbiAgICAgIHk6IDE3NSxcbiAgICAgIGdyYW5hcnk6IDc4LFxuICAgICAgbWF4R3JhbmFyeTogMTAwLFxuICAgICAgZGVwbGV0aW9uUmF0ZTogMS41MixcbiAgICAgIGRlbGl2ZXJpZXNSZWNlaXZlZDogMCxcbiAgICB9LFxuICB9O1xufVxuXG5mdW5jdGlvbiBwb2x5bGluZUxlbmd0aChwdHM6IFZlYzJbXSk6IG51bWJlciB7XG4gIGxldCB0b3RhbCA9IDA7XG4gIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgdG90YWwgKz0gTWF0aC5oeXBvdChwdHNbaV0ueCAtIHB0c1tpIC0gMV0ueCwgcHRzW2ldLnkgLSBwdHNbaSAtIDFdLnkpO1xuICB9XG4gIHJldHVybiB0b3RhbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhbXBsZVBvbHlsaW5lKFxuICBwdHM6IFZlYzJbXSxcbiAgdDogbnVtYmVyXG4pOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBhbmdsZTogbnVtYmVyIH0ge1xuICBjb25zdCBjbGFtcGVkID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdCkpO1xuICBjb25zdCB0b3RhbExlbiA9IHBvbHlsaW5lTGVuZ3RoKHB0cyk7XG4gIGlmICh0b3RhbExlbiA8PSAwLjAwMSkge1xuICAgIHJldHVybiB7IHg6IHB0c1swXS54LCB5OiBwdHNbMF0ueSwgYW5nbGU6IDAgfTtcbiAgfVxuICBsZXQgdGFyZ2V0ID0gY2xhbXBlZCAqIHRvdGFsTGVuO1xuICBmb3IgKGxldCBpID0gMTsgaSA8IHB0cy5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGEgPSBwdHNbaSAtIDFdO1xuICAgIGNvbnN0IGIgPSBwdHNbaV07XG4gICAgY29uc3Qgc2VnTGVuID0gTWF0aC5oeXBvdChiLnggLSBhLngsIGIueSAtIGEueSk7XG4gICAgaWYgKHRhcmdldCA8PSBzZWdMZW4gfHwgaSA9PT0gcHRzLmxlbmd0aCAtIDEpIHtcbiAgICAgIGNvbnN0IGxvY2FsVCA9IHNlZ0xlbiA+IDAuMDAxID8gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdGFyZ2V0IC8gc2VnTGVuKSkgOiAwO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgeDogYS54ICsgKGIueCAtIGEueCkgKiBsb2NhbFQsXG4gICAgICAgIHk6IGEueSArIChiLnkgLSBhLnkpICogbG9jYWxULFxuICAgICAgICBhbmdsZTogTWF0aC5hdGFuMihiLnkgLSBhLnksIGIueCAtIGEueCksXG4gICAgICB9O1xuICAgIH1cbiAgICB0YXJnZXQgLT0gc2VnTGVuO1xuICB9XG4gIGNvbnN0IGxhc3QgPSBwdHNbcHRzLmxlbmd0aCAtIDFdO1xuICBjb25zdCBwcmV2ID0gcHRzW3B0cy5sZW5ndGggLSAyXTtcbiAgcmV0dXJuIHtcbiAgICB4OiBsYXN0LngsXG4gICAgeTogbGFzdC55LFxuICAgIGFuZ2xlOiBNYXRoLmF0YW4yKGxhc3QueSAtIHByZXYueSwgbGFzdC54IC0gcHJldi54KSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxFZGdlcygpOiBSZWNvcmQ8RWRnZUlkLCBDYW5hbEVkZ2U+IHtcbiAgY29uc3QgcmF3OiBBcnJheTx7XG4gICAgaWQ6IEVkZ2VJZDtcbiAgICBmcm9tOiBOb2RlSWQ7XG4gICAgdG86IE5vZGVJZDtcbiAgICBuYW1lOiBzdHJpbmc7XG4gICAgd2F5cG9pbnRzOiBWZWMyW107XG4gICAgbG9ja0lkPzogTG9ja0lkO1xuICAgIGNhblNpbHQ6IGJvb2xlYW47XG4gIH0+ID0gW1xuICAgIHtcbiAgICAgIGlkOiAnc3V6aG91X3poZW5qaWFuZycsXG4gICAgICBmcm9tOiAnc3V6aG91JyxcbiAgICAgIHRvOiAnemhlbmppYW5nJyxcbiAgICAgIG5hbWU6ICdXZXN0IExvd2VyIENhbmFsJyxcbiAgICAgIHdheXBvaW50czogW1xuICAgICAgICB7IHg6IDMyNSwgeTogNjEwIH0sXG4gICAgICAgIHsgeDogMzMyLCB5OiA1NDAgfSxcbiAgICAgICAgeyB4OiAzNTYsIHk6IDQ2NSB9LFxuICAgICAgICB7IHg6IDM3NSwgeTogMzkyIH0sXG4gICAgICBdLFxuICAgICAgbG9ja0lkOiAnbG9ja193ZXN0JyxcbiAgICAgIGNhblNpbHQ6IGZhbHNlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdoYW5nemhvdV95YW5nemhvdScsXG4gICAgICBmcm9tOiAnaGFuZ3pob3UnLFxuICAgICAgdG86ICd5YW5nemhvdScsXG4gICAgICBuYW1lOiAnRWFzdCBMb3dlciBDYW5hbCcsXG4gICAgICB3YXlwb2ludHM6IFtcbiAgICAgICAgeyB4OiA5NTUsIHk6IDYxMCB9LFxuICAgICAgICB7IHg6IDk0OCwgeTogNTQwIH0sXG4gICAgICAgIHsgeDogOTI0LCB5OiA0NjUgfSxcbiAgICAgICAgeyB4OiA5MDUsIHk6IDM5MiB9LFxuICAgICAgXSxcbiAgICAgIGxvY2tJZDogJ2xvY2tfZWFzdCcsXG4gICAgICBjYW5TaWx0OiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnemhlbmppYW5nX2h1YWl5aW4nLFxuICAgICAgZnJvbTogJ3poZW5qaWFuZycsXG4gICAgICB0bzogJ2h1YWl5aW4nLFxuICAgICAgbmFtZTogJ1dlc3QtQ2VudGVyIExpbmsnLFxuICAgICAgd2F5cG9pbnRzOiBbXG4gICAgICAgIHsgeDogMzc1LCB5OiAzOTIgfSxcbiAgICAgICAgeyB4OiA0NjUsIHk6IDM4MiB9LFxuICAgICAgICB7IHg6IDU1MiwgeTogMzY4IH0sXG4gICAgICAgIHsgeDogNjQwLCB5OiAzNjAgfSxcbiAgICAgIF0sXG4gICAgICBjYW5TaWx0OiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAneWFuZ3pob3VfaHVhaXlpbicsXG4gICAgICBmcm9tOiAneWFuZ3pob3UnLFxuICAgICAgdG86ICdodWFpeWluJyxcbiAgICAgIG5hbWU6ICdFYXN0LUNlbnRlciBMaW5rJyxcbiAgICAgIHdheXBvaW50czogW1xuICAgICAgICB7IHg6IDkwNSwgeTogMzkyIH0sXG4gICAgICAgIHsgeDogODE1LCB5OiAzODIgfSxcbiAgICAgICAgeyB4OiA3MjgsIHk6IDM2OCB9LFxuICAgICAgICB7IHg6IDY0MCwgeTogMzYwIH0sXG4gICAgICBdLFxuICAgICAgY2FuU2lsdDogZmFsc2UsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3poZW5qaWFuZ19qaWFua2FuZycsXG4gICAgICBmcm9tOiAnemhlbmppYW5nJyxcbiAgICAgIHRvOiAnamlhbmthbmcnLFxuICAgICAgbmFtZTogJ1dlc3QgVXBwZXIgQ2FuYWwnLFxuICAgICAgd2F5cG9pbnRzOiBbXG4gICAgICAgIHsgeDogMzc1LCB5OiAzOTIgfSxcbiAgICAgICAgeyB4OiAzMzUsIHk6IDMyMiB9LFxuICAgICAgICB7IHg6IDI4OCwgeTogMjQ4IH0sXG4gICAgICAgIHsgeDogMjQ1LCB5OiAxNzUgfSxcbiAgICAgIF0sXG4gICAgICBjYW5TaWx0OiB0cnVlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdodWFpeWluX2NodXpob3UnLFxuICAgICAgZnJvbTogJ2h1YWl5aW4nLFxuICAgICAgdG86ICdjaHV6aG91JyxcbiAgICAgIG5hbWU6ICdDZW50cmFsIE5vcnRoIENhbmFsJyxcbiAgICAgIHdheXBvaW50czogW1xuICAgICAgICB7IHg6IDY0MCwgeTogMzYwIH0sXG4gICAgICAgIHsgeDogNjMyLCB5OiAyOTUgfSxcbiAgICAgICAgeyB4OiA2NDgsIHk6IDIyNSB9LFxuICAgICAgICB7IHg6IDY0MCwgeTogMTU1IH0sXG4gICAgICBdLFxuICAgICAgbG9ja0lkOiAnbG9ja19ub3J0aCcsXG4gICAgICBjYW5TaWx0OiB0cnVlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICd5YW5nemhvdV9ydW56aG91JyxcbiAgICAgIGZyb206ICd5YW5nemhvdScsXG4gICAgICB0bzogJ3J1bnpob3UnLFxuICAgICAgbmFtZTogJ0Vhc3QgVXBwZXIgQ2FuYWwnLFxuICAgICAgd2F5cG9pbnRzOiBbXG4gICAgICAgIHsgeDogOTA1LCB5OiAzOTIgfSxcbiAgICAgICAgeyB4OiA5NDUsIHk6IDMyMiB9LFxuICAgICAgICB7IHg6IDk5MiwgeTogMjQ4IH0sXG4gICAgICAgIHsgeDogMTAzNSwgeTogMTc1IH0sXG4gICAgICBdLFxuICAgICAgY2FuU2lsdDogdHJ1ZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnaHVhaXlpbl9qaWFua2FuZycsXG4gICAgICBmcm9tOiAnaHVhaXlpbicsXG4gICAgICB0bzogJ2ppYW5rYW5nJyxcbiAgICAgIG5hbWU6ICdOb3J0aHdlc3QgQnlwYXNzJyxcbiAgICAgIHdheXBvaW50czogW1xuICAgICAgICB7IHg6IDY0MCwgeTogMzYwIH0sXG4gICAgICAgIHsgeDogNTI1LCB5OiAyODYgfSxcbiAgICAgICAgeyB4OiAzODUsIHk6IDIyMiB9LFxuICAgICAgICB7IHg6IDI0NSwgeTogMTc1IH0sXG4gICAgICBdLFxuICAgICAgY2FuU2lsdDogZmFsc2UsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2h1YWl5aW5fcnVuemhvdScsXG4gICAgICBmcm9tOiAnaHVhaXlpbicsXG4gICAgICB0bzogJ3J1bnpob3UnLFxuICAgICAgbmFtZTogJ05vcnRoZWFzdCBCeXBhc3MnLFxuICAgICAgd2F5cG9pbnRzOiBbXG4gICAgICAgIHsgeDogNjQwLCB5OiAzNjAgfSxcbiAgICAgICAgeyB4OiA3NTUsIHk6IDI4NiB9LFxuICAgICAgICB7IHg6IDg5NSwgeTogMjIyIH0sXG4gICAgICAgIHsgeDogMTAzNSwgeTogMTc1IH0sXG4gICAgICBdLFxuICAgICAgY2FuU2lsdDogZmFsc2UsXG4gICAgfSxcbiAgXTtcblxuICBjb25zdCByZWNvcmQgPSB7fSBhcyBSZWNvcmQ8RWRnZUlkLCBDYW5hbEVkZ2U+O1xuICBmb3IgKGNvbnN0IGUgb2YgcmF3KSB7XG4gICAgcmVjb3JkW2UuaWRdID0ge1xuICAgICAgLi4uZSxcbiAgICAgIGxlbmd0aDogcG9seWxpbmVMZW5ndGgoZS53YXlwb2ludHMpLFxuICAgICAgYmxvY2tlZDogZmFsc2UsXG4gICAgICBkcmVkZ2luZ1Byb2dyZXNzOiAwLFxuICAgIH07XG4gIH1cbiAgcmV0dXJuIHJlY29yZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxMb2NrcyhcbiAgZWRnZXM6IFJlY29yZDxFZGdlSWQsIENhbmFsRWRnZT5cbik6IFJlY29yZDxMb2NrSWQsIExvY2tHYXRlRW50aXR5PiB7XG4gIGNvbnN0IGRlZnM6IEFycmF5PHsgaWQ6IExvY2tJZDsgbmFtZTogc3RyaW5nOyBlZGdlSWQ6IEVkZ2VJZDsgdDogbnVtYmVyIH0+ID0gW1xuICAgIHsgaWQ6ICdsb2NrX3dlc3QnLCBuYW1lOiAnV2VzdCBMb2NrJywgZWRnZUlkOiAnc3V6aG91X3poZW5qaWFuZycsIHQ6IDAuNTIgfSxcbiAgICB7IGlkOiAnbG9ja19lYXN0JywgbmFtZTogJ0Vhc3QgTG9jaycsIGVkZ2VJZDogJ2hhbmd6aG91X3lhbmd6aG91JywgdDogMC41MiB9LFxuICAgIHsgaWQ6ICdsb2NrX25vcnRoJywgbmFtZTogJ05vcnRoIExvY2snLCBlZGdlSWQ6ICdodWFpeWluX2NodXpob3UnLCB0OiAwLjQ4IH0sXG4gIF07XG5cbiAgY29uc3QgbG9ja3MgPSB7fSBhcyBSZWNvcmQ8TG9ja0lkLCBMb2NrR2F0ZUVudGl0eT47XG4gIGZvciAoY29uc3QgZCBvZiBkZWZzKSB7XG4gICAgY29uc3QgZWRnZSA9IGVkZ2VzW2QuZWRnZUlkXTtcbiAgICBjb25zdCBzYW1wbGUgPSBzYW1wbGVQb2x5bGluZShlZGdlLndheXBvaW50cywgZC50KTtcbiAgICBsb2Nrc1tkLmlkXSA9IHtcbiAgICAgIGlkOiBkLmlkLFxuICAgICAgbmFtZTogZC5uYW1lLFxuICAgICAgZWRnZUlkOiBkLmVkZ2VJZCxcbiAgICAgIHQ6IGQudCxcbiAgICAgIHg6IHNhbXBsZS54LFxuICAgICAgeTogc2FtcGxlLnksXG4gICAgICBhbmdsZTogc2FtcGxlLmFuZ2xlLFxuICAgICAgbW9kZTogJ29wZW4nLFxuICAgICAgY3ljbGVUaW1lcjogMCxcbiAgICAgIGN5Y2xlUGVyaW9kOiAzLjYsXG4gICAgICBpc1Bhc3NhYmxlOiB0cnVlLFxuICAgIH07XG4gIH1cbiAgcmV0dXJuIGxvY2tzO1xufVxuXG4vKipcbiAqIEZpbmRzIHRoZSBzaG9ydGVzdCB1bmJsb2NrZWQgZGlyZWN0ZWQgcm91dGUgZnJvbSBvcmlnaW4gdG8gZGVzdGluYXRpb24uXG4gKiBTbGlnaHRseSBwZW5hbGl6ZXMgY2xvc2VkIGxvY2tzIHNvIGJhcmdlcyBwcmVmZXIgb3Blbi90aW1lZCBjaGFubmVscyB3aGVuIGF2YWlsYWJsZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGZpbmRCZXN0Um91dGUoXG4gIG9yaWdpbjogTm9kZUlkLFxuICBkZXN0aW5hdGlvbjogTm9kZUlkLFxuICBlZGdlczogUmVjb3JkPEVkZ2VJZCwgQ2FuYWxFZGdlPixcbiAgbG9ja3M6IFJlY29yZDxMb2NrSWQsIExvY2tHYXRlRW50aXR5PlxuKTogRWRnZUlkW10gfCBudWxsIHtcbiAgY29uc3QgZGlzdDogUGFydGlhbDxSZWNvcmQ8Tm9kZUlkLCBudW1iZXI+PiA9IHsgW29yaWdpbl06IDAgfTtcbiAgY29uc3QgcHJldkVkZ2U6IFBhcnRpYWw8UmVjb3JkPE5vZGVJZCwgRWRnZUlkPj4gPSB7fTtcbiAgY29uc3QgcHJldk5vZGU6IFBhcnRpYWw8UmVjb3JkPE5vZGVJZCwgTm9kZUlkPj4gPSB7fTtcbiAgY29uc3QgdmlzaXRlZCA9IG5ldyBTZXQ8Tm9kZUlkPigpO1xuICBjb25zdCBxdWV1ZTogTm9kZUlkW10gPSBbb3JpZ2luXTtcblxuICB3aGlsZSAocXVldWUubGVuZ3RoID4gMCkge1xuICAgIHF1ZXVlLnNvcnQoKGEsIGIpID0+IChkaXN0W2FdID8/IEluZmluaXR5KSAtIChkaXN0W2JdID8/IEluZmluaXR5KSk7XG4gICAgY29uc3QgY3VycmVudCA9IHF1ZXVlLnNoaWZ0KCkhO1xuICAgIGlmICh2aXNpdGVkLmhhcyhjdXJyZW50KSkgY29udGludWU7XG4gICAgdmlzaXRlZC5hZGQoY3VycmVudCk7XG4gICAgaWYgKGN1cnJlbnQgPT09IGRlc3RpbmF0aW9uKSBicmVhaztcblxuICAgIGZvciAoY29uc3QgZWRnZSBvZiBPYmplY3QudmFsdWVzKGVkZ2VzKSkge1xuICAgICAgaWYgKGVkZ2UuZnJvbSAhPT0gY3VycmVudCkgY29udGludWU7XG4gICAgICBpZiAoZWRnZS5ibG9ja2VkKSBjb250aW51ZTtcbiAgICAgIGxldCB3ZWlnaHQgPSBlZGdlLmxlbmd0aDtcbiAgICAgIGlmIChlZGdlLmxvY2tJZCAmJiBsb2Nrc1tlZGdlLmxvY2tJZF0ubW9kZSA9PT0gJ2Nsb3NlZCcpIHtcbiAgICAgICAgd2VpZ2h0ICs9IDI2MDtcbiAgICAgIH1cbiAgICAgIGNvbnN0IG5leHREaXN0ID0gKGRpc3RbY3VycmVudF0gPz8gSW5maW5pdHkpICsgd2VpZ2h0O1xuICAgICAgaWYgKG5leHREaXN0IDwgKGRpc3RbZWRnZS50b10gPz8gSW5maW5pdHkpKSB7XG4gICAgICAgIGRpc3RbZWRnZS50b10gPSBuZXh0RGlzdDtcbiAgICAgICAgcHJldkVkZ2VbZWRnZS50b10gPSBlZGdlLmlkO1xuICAgICAgICBwcmV2Tm9kZVtlZGdlLnRvXSA9IGN1cnJlbnQ7XG4gICAgICAgIHF1ZXVlLnB1c2goZWRnZS50byk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgaWYgKCFwcmV2RWRnZVtkZXN0aW5hdGlvbl0pIHJldHVybiBudWxsO1xuICBjb25zdCBwYXRoOiBFZGdlSWRbXSA9IFtdO1xuICBsZXQgY3Vyc29yOiBOb2RlSWQgfCB1bmRlZmluZWQgPSBkZXN0aW5hdGlvbjtcbiAgd2hpbGUgKGN1cnNvciAmJiBjdXJzb3IgIT09IG9yaWdpbikge1xuICAgIGNvbnN0IGVJZCA9IHByZXZFZGdlW2N1cnNvcl07XG4gICAgaWYgKCFlSWQpIHJldHVybiBudWxsO1xuICAgIHBhdGgudW5zaGlmdChlSWQpO1xuICAgIGN1cnNvciA9IHByZXZOb2RlW2N1cnNvcl07XG4gIH1cbiAgcmV0dXJuIHBhdGg7XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIEJhcmdlRW50aXR5LFxuICBCYXJnZVR5cGUsXG4gIENhbmFsRWRnZSxcbiAgQ2FuYWxOb2RlLFxuICBDb25jZXB0SWQsXG4gIEVkZ2VJZCxcbiAgTG9ja0dhdGVFbnRpdHksXG4gIExvY2tJZCxcbiAgTG9ja01vZGUsXG4gIE5vZGVJZCxcbiAgU2NyZWVuTW9kZSxcbiAgU2Vhc29uSWQsXG4gIFNpbXVsYXRpb25TbmFwc2hvdCxcbn0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQge1xuICBCQVJHRV9TUEVDUyxcbiAgREFZU19QRVJfU0VDT05ELFxuICBEUkVER0VfQ09TVCxcbiAgRFJFREdFX0RVUkFUSU9OX1NFQyxcbiAgTUFYX0RBWVMsXG4gIGNyZWF0ZUluaXRpYWxFZGdlcyxcbiAgY3JlYXRlSW5pdGlhbExvY2tzLFxuICBjcmVhdGVJbml0aWFsTm9kZXMsXG4gIGZpbmRCZXN0Um91dGUsXG4gIGdldFNlYXNvbkZvckRheSxcbiAgc2FtcGxlUG9seWxpbmUsXG59IGZyb20gJy4vZGF0YS9tYXBEYXRhJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW11bGF0aW9uRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoKSA9PiB2b2lkO1xuICBiYXJnZURpc3BhdGNoZWQ6IChiYXJnZTogQmFyZ2VFbnRpdHkpID0+IHZvaWQ7XG4gIGJhcmdlRGVsaXZlcmVkOiAocGF5bG9hZDoge1xuICAgIGJhcmdlOiBCYXJnZUVudGl0eTtcbiAgICBjaXR5OiBDYW5hbE5vZGU7XG4gICAgZ3JhaW5BZGRlZDogbnVtYmVyO1xuICAgIHNpbHZlckVhcm5lZDogbnVtYmVyO1xuICAgIG9uVGltZUJvbnVzOiBib29sZWFuO1xuICB9KSA9PiB2b2lkO1xuICBiYXJnZUZsb29kRGFtYWdlZDogKGJhcmdlOiBCYXJnZUVudGl0eSkgPT4gdm9pZDtcbiAgbG9ja0N5Y2xlZDogKGxvY2s6IExvY2tHYXRlRW50aXR5KSA9PiB2b2lkO1xuICBjYW5hbEJsb2NrZWQ6IChlZGdlOiBDYW5hbEVkZ2UpID0+IHZvaWQ7XG4gIGRyZWRnZVN0YXJ0ZWQ6IChlZGdlOiBDYW5hbEVkZ2UpID0+IHZvaWQ7XG4gIGRyZWRnZUNvbXBsZXRlZDogKGVkZ2U6IENhbmFsRWRnZSkgPT4gdm9pZDtcbiAgc2Vhc29uQ2hhbmdlZDogKHNlYXNvbjogU2Vhc29uSWQpID0+IHZvaWQ7XG4gIGNvbmNlcHRUcmlnZ2VyZWQ6IChjb25jZXB0OiBDb25jZXB0SWQpID0+IHZvaWQ7XG4gIHRvYXN0OiAobWVzc2FnZTogc3RyaW5nKSA9PiB2b2lkO1xuICBjYW1wYWlnbkVuZGVkOiAocGF5bG9hZDogeyB2aWN0b3J5OiBib29sZWFuOyBmYWlsZWRDaXR5OiBzdHJpbmcgfCBudWxsIH0pID0+IHZvaWQ7XG59XG5cbmNvbnN0IENJVFlfSURTOiBOb2RlSWRbXSA9IFsnamlhbmthbmcnLCAnY2h1emhvdScsICdydW56aG91J107XG5jb25zdCBQQUREWV9JRFM6IE5vZGVJZFtdID0gWydzdXpob3UnLCAnaGFuZ3pob3UnXTtcblxuZXhwb3J0IGNsYXNzIENhbmFsU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW11bGF0aW9uRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuICBwdWJsaWMgdmljdG9yeSA9IGZhbHNlO1xuICBwdWJsaWMgZmFpbGVkQ2l0eTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgcHVibGljIG5vZGVzOiBSZWNvcmQ8Tm9kZUlkLCBDYW5hbE5vZGU+O1xuICBwdWJsaWMgZWRnZXM6IFJlY29yZDxFZGdlSWQsIENhbmFsRWRnZT47XG4gIHB1YmxpYyBsb2NrczogUmVjb3JkPExvY2tJZCwgTG9ja0dhdGVFbnRpdHk+O1xuICBwdWJsaWMgYmFyZ2VzOiBCYXJnZUVudGl0eVtdID0gW107XG5cbiAgcHVibGljIGRheUZsb2F0ID0gMTtcbiAgcHVibGljIHNlYXNvbjogU2Vhc29uSWQgPSAnc3ByaW5nJztcbiAgcHVibGljIHNpbHZlciA9IDEyMDtcbiAgcHVibGljIHRvdGFsU2lsdmVyRWFybmVkID0gMDtcbiAgcHVibGljIGRlbGl2ZXJpZXMgPSAwO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuXG4gIHB1YmxpYyBzZWxlY3RlZEJhcmdlOiBCYXJnZVR5cGUgPSAnbGlnaHQnO1xuICBwdWJsaWMgc2VsZWN0ZWRQYWRkeTogTm9kZUlkIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcbiAgcHVibGljIHNwZWVkTXVsdGlwbGllciA9IDE7XG5cbiAgcHVibGljIHR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gIHB1YmxpYyB0dXRvcmlhbFN0ZXAgPSAwOyAvLyAwOiBkaXNwYXRjaCwgMTogY3ljbGUgbG9jaywgMjogY29tcGxldGUgZGVsaXZlcnksIDM6IGRvbmVcbiAgcHVibGljIGFjdGl2ZUNvbmNlcHQ6IENvbmNlcHRJZCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgc2VlbkNvbmNlcHRzID0gbmV3IFNldDxDb25jZXB0SWQ+KCk7XG5cbiAgcHJpdmF0ZSBuZXh0QmFyZ2VJZCA9IDE7XG4gIHByaXZhdGUgc3RpcGVuZEFjY3VtdWxhdG9yID0gMDtcbiAgcHJpdmF0ZSB0cmlnZ2VyZWRTaWx0RGF5cyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICBwcml2YXRlIGRlbW9TcGF3blRpbWVyID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMubm9kZXMgPSBjcmVhdGVJbml0aWFsTm9kZXMoKTtcbiAgICB0aGlzLmVkZ2VzID0gY3JlYXRlSW5pdGlhbEVkZ2VzKCk7XG4gICAgdGhpcy5sb2NrcyA9IGNyZWF0ZUluaXRpYWxMb2Nrcyh0aGlzLmVkZ2VzKTtcbiAgICB0aGlzLnNwYXduRGVtb0JhcmdlcygpO1xuICB9XG5cbiAgLyoqXG4gICAqIFBvcHVsYXRlIGdlbnRsZSBhbWJpZW50IGJhcmdlcyBvbiB0aGUgdGl0bGUgc2NyZWVuIHNvIHRoZSBsaXZlIG1hcCBmZWVscyBhbGl2ZS5cbiAgICovXG4gIHByaXZhdGUgc3Bhd25EZW1vQmFyZ2VzKCk6IHZvaWQge1xuICAgIHRoaXMuYmFyZ2VzID0gW107XG4gICAgdGhpcy5jcmVhdGVCYXJnZUludGVybmFsKCdzdXpob3UnLCAnamlhbmthbmcnLCAnbGlnaHQnLCAwLjI1KTtcbiAgICB0aGlzLmNyZWF0ZUJhcmdlSW50ZXJuYWwoJ2hhbmd6aG91JywgJ3J1bnpob3UnLCAnaGVhdnknLCAwLjQ1KTtcbiAgICB0aGlzLmNyZWF0ZUJhcmdlSW50ZXJuYWwoJ3N1emhvdScsICdjaHV6aG91JywgJ2xpZ2h0JywgMC42NSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUJhcmdlSW50ZXJuYWwoXG4gICAgb3JpZ2luOiBOb2RlSWQsXG4gICAgZGVzdGluYXRpb246IE5vZGVJZCxcbiAgICB0eXBlOiBCYXJnZVR5cGUsXG4gICAgaW5pdGlhbFByb2dyZXNzID0gMFxuICApOiBCYXJnZUVudGl0eSB8IG51bGwge1xuICAgIGNvbnN0IHJvdXRlID0gZmluZEJlc3RSb3V0ZShvcmlnaW4sIGRlc3RpbmF0aW9uLCB0aGlzLmVkZ2VzLCB0aGlzLmxvY2tzKTtcbiAgICBpZiAoIXJvdXRlIHx8IHJvdXRlLmxlbmd0aCA9PT0gMCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3Qgc3BlYyA9IEJBUkdFX1NQRUNTW3R5cGVdO1xuICAgIGNvbnN0IGZpcnN0RWRnZSA9IHRoaXMuZWRnZXNbcm91dGVbMF1dO1xuICAgIGNvbnN0IHN0YXJ0U2FtcGxlID0gc2FtcGxlUG9seWxpbmUoZmlyc3RFZGdlLndheXBvaW50cywgaW5pdGlhbFByb2dyZXNzKTtcbiAgICBjb25zdCBiYXJnZTogQmFyZ2VFbnRpdHkgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0QmFyZ2VJZCsrLFxuICAgICAgdHlwZSxcbiAgICAgIG9yaWdpbixcbiAgICAgIGRlc3RpbmF0aW9uLFxuICAgICAgcm91dGVFZGdlczogcm91dGUsXG4gICAgICBlZGdlSW5kZXg6IDAsXG4gICAgICBlZGdlUHJvZ3Jlc3M6IGluaXRpYWxQcm9ncmVzcyxcbiAgICAgIHg6IHN0YXJ0U2FtcGxlLngsXG4gICAgICB5OiBzdGFydFNhbXBsZS55LFxuICAgICAgYW5nbGU6IHN0YXJ0U2FtcGxlLmFuZ2xlLFxuICAgICAgZ3JhaW5BbW91bnQ6IHNwZWMuZ3JhaW5BbW91bnQsXG4gICAgICBzaWx2ZXJSZXdhcmQ6IHNwZWMuc2lsdmVyUmV3YXJkLFxuICAgICAgd2FpdGluZ0F0TG9jazogbnVsbCxcbiAgICAgIGZsb29kRGFtYWdlZDogZmFsc2UsXG4gICAgICBmbG9vZFdhcm5pbmdUaW1lcjogMCxcbiAgICB9O1xuICAgIHRoaXMuYmFyZ2VzLnB1c2goYmFyZ2UpO1xuICAgIHJldHVybiBiYXJnZTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydENhbXBhaWduKHdpdGhUdXRvcmlhbCA9IHRydWUpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLmZhaWxlZENpdHkgPSBudWxsO1xuICAgIHRoaXMubm9kZXMgPSBjcmVhdGVJbml0aWFsTm9kZXMoKTtcbiAgICB0aGlzLmVkZ2VzID0gY3JlYXRlSW5pdGlhbEVkZ2VzKCk7XG4gICAgdGhpcy5sb2NrcyA9IGNyZWF0ZUluaXRpYWxMb2Nrcyh0aGlzLmVkZ2VzKTtcbiAgICB0aGlzLmJhcmdlcyA9IFtdO1xuICAgIHRoaXMubmV4dEJhcmdlSWQgPSAxO1xuXG4gICAgdGhpcy5kYXlGbG9hdCA9IDE7XG4gICAgdGhpcy5zZWFzb24gPSAnc3ByaW5nJztcbiAgICB0aGlzLnNpbHZlciA9IDEyMDtcbiAgICB0aGlzLnRvdGFsU2lsdmVyRWFybmVkID0gMDtcbiAgICB0aGlzLmRlbGl2ZXJpZXMgPSAwO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuc2VsZWN0ZWRCYXJnZSA9ICdsaWdodCc7XG4gICAgdGhpcy5zZWxlY3RlZFBhZGR5ID0gbnVsbDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gMTtcbiAgICB0aGlzLnN0aXBlbmRBY2N1bXVsYXRvciA9IDA7XG4gICAgdGhpcy50cmlnZ2VyZWRTaWx0RGF5cy5jbGVhcigpO1xuICAgIHRoaXMuc2VlbkNvbmNlcHRzLmNsZWFyKCk7XG4gICAgdGhpcy5hY3RpdmVDb25jZXB0ID0gbnVsbDtcblxuICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSB3aXRoVHV0b3JpYWw7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSB3aXRoVHV0b3JpYWwgPyAwIDogMztcblxuICAgIHRoaXMuZW1pdCgnc2Vhc29uQ2hhbmdlZCcsICdzcHJpbmcnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHNldFNlbGVjdGVkQmFyZ2UodHlwZTogQmFyZ2VUeXBlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRCYXJnZSA9PT0gdHlwZSkgcmV0dXJuO1xuICAgIHRoaXMuc2VsZWN0ZWRCYXJnZSA9IHR5cGU7XG4gICAgaWYgKHR5cGUgPT09ICdoZWF2eScgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdE9uY2UoJ2JhcmdlX3Rvbm5hZ2UnKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTZWxlY3RlZFBhZGR5KHBhZGR5SWQ6IE5vZGVJZCB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkUGFkZHkgPSBwYWRkeUlkO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hY3RpdmVDb25jZXB0KSByZXR1cm47XG4gICAgdGhpcy5wYXVzZWQgPSAhdGhpcy5wYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVNwZWVkKCk6IHZvaWQge1xuICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gdGhpcy5zcGVlZE11bHRpcGxpZXIgPT09IDEgPyAyIDogMTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHNraXBUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudHV0b3JpYWxBY3RpdmUpIHJldHVybjtcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAzO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnVHV0b3JpYWwgc2tpcHBlZCBcdTIwMTQgZnVsbCBjYW5hbCBjb21tYW5kIGFjdGl2ZSEnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIGRpc21pc3NDb25jZXB0KCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hY3RpdmVDb25jZXB0KSByZXR1cm47XG4gICAgdGhpcy5hY3RpdmVDb25jZXB0ID0gbnVsbDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckNvbmNlcHRPbmNlKGNvbmNlcHQ6IENvbmNlcHRJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNlZW5Db25jZXB0cy5oYXMoY29uY2VwdCkpIHJldHVybjtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuc2VlbkNvbmNlcHRzLmFkZChjb25jZXB0KTtcbiAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBjb25jZXB0O1xuICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXQoJ2NvbmNlcHRUcmlnZ2VyZWQnLCBjb25jZXB0KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIGN5Y2xlTG9jayhsb2NrSWQ6IExvY2tJZCk6IExvY2tNb2RlIHwgbnVsbCB7XG4gICAgY29uc3QgbG9jayA9IHRoaXMubG9ja3NbbG9ja0lkXTtcbiAgICBpZiAoIWxvY2spIHJldHVybiBudWxsO1xuICAgIGNvbnN0IG9yZGVyOiBMb2NrTW9kZVtdID0gWydvcGVuJywgJ3RpbWVkJywgJ2Nsb3NlZCddO1xuICAgIGNvbnN0IGlkeCA9IG9yZGVyLmluZGV4T2YobG9jay5tb2RlKTtcbiAgICBsb2NrLm1vZGUgPSBvcmRlclsoaWR4ICsgMSkgJSBvcmRlci5sZW5ndGhdO1xuICAgIGxvY2suY3ljbGVUaW1lciA9IDA7XG4gICAgbG9jay5pc1Bhc3NhYmxlID0gbG9jay5tb2RlID09PSAnb3BlbicgfHwgbG9jay5tb2RlID09PSAndGltZWQnO1xuXG4gICAgdGhpcy5lbWl0KCdsb2NrQ3ljbGVkJywgbG9jayk7XG5cbiAgICBjb25zdCBtb2RlTmFtZSA9XG4gICAgICBsb2NrLm1vZGUgPT09ICdvcGVuJ1xuICAgICAgICA/ICdPUEVOIChJbnN0YW50IFBhc3MpJ1xuICAgICAgICA6IGxvY2subW9kZSA9PT0gJ3RpbWVkJ1xuICAgICAgICAgID8gJ1RJTUVEIENZQ0xFIChTYWZlIGluIEZsb29kcyknXG4gICAgICAgICAgOiAnQ0xPU0VEIChIYWx0ZWQpJztcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7bG9jay5uYW1lfTogJHttb2RlTmFtZX1gKTtcblxuICAgIGlmICh0aGlzLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDI7XG4gICAgICAvLyBFbnN1cmUgdGhlIHR1dG9yaWFsIGJhcmdlIGNhbiBmaW5pc2ggY2xlYW5seVxuICAgICAgaWYgKGxvY2subW9kZSA9PT0gJ2Nsb3NlZCcpIHtcbiAgICAgICAgbG9jay5tb2RlID0gJ3RpbWVkJztcbiAgICAgICAgbG9jay5pc1Bhc3NhYmxlID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnR3JlYXQhIExvY2sgc2V0IHRvIFRpbWVkIEN5Y2xlIFx1MjAxNCB3YXRjaCB5b3VyIGJhcmdlIGRlbGl2ZXIhJyk7XG4gICAgfSBlbHNlIGlmICghdGhpcy50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdE9uY2UoJ2xvY2tfZ2F0ZXMnKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiBsb2NrLm1vZGU7XG4gIH1cblxuICBwdWJsaWMgZHJlZGdlQ2FuYWwoZWRnZUlkOiBFZGdlSWQpOiBib29sZWFuIHtcbiAgICBjb25zdCBlZGdlID0gdGhpcy5lZGdlc1tlZGdlSWRdO1xuICAgIGlmICghZWRnZSB8fCAhZWRnZS5ibG9ja2VkIHx8IGVkZ2UuZHJlZGdpbmdQcm9ncmVzcyA+IDApIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zaWx2ZXIgPCBEUkVER0VfQ09TVCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7RFJFREdFX0NPU1R9IFNpbHZlciB0byBkcmVkZ2UgJHtlZGdlLm5hbWV9LmApO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnNpbHZlciAtPSBEUkVER0VfQ09TVDtcbiAgICBlZGdlLmRyZWRnaW5nUHJvZ3Jlc3MgPSAwLjAxO1xuICAgIHRoaXMuZW1pdCgnZHJlZGdlU3RhcnRlZCcsIGVkZ2UpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgRW1lcmdlbmN5IGRyZWRnaW5nIHN0YXJ0ZWQgb24gJHtlZGdlLm5hbWV9ICgtJHtEUkVER0VfQ09TVH0gQWcpYCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaFRvQ2l0eShcbiAgICBjaXR5SWQ6IE5vZGVJZCxcbiAgICBvdmVycmlkZUJhcmdlPzogQmFyZ2VUeXBlLFxuICAgIG92ZXJyaWRlUGFkZHk/OiBOb2RlSWQgfCBudWxsXG4gICk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY2l0eSA9IHRoaXMubm9kZXNbY2l0eUlkXTtcbiAgICBpZiAoIWNpdHkgfHwgY2l0eS5yb2xlICE9PSAnY2l0eScpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGJhcmdlVHlwZSA9IG92ZXJyaWRlQmFyZ2UgPz8gdGhpcy5zZWxlY3RlZEJhcmdlO1xuICAgIGNvbnN0IHNwZWMgPSBCQVJHRV9TUEVDU1tiYXJnZVR5cGVdO1xuXG4gICAgaWYgKHRoaXMuc2lsdmVyIDwgc3BlYy5jb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYE5vdCBlbm91Z2ggU2lsdmVyICgke3NwZWMuY29zdH0gQWcgbmVlZGVkIGZvciAke3NwZWMubGFiZWx9KS5gKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBDaG9vc2Ugb3JpZ2luIHBhZGR5OiBleHBsaWNpdCBzZWxlY3Rpb24gb3IgYmVzdCBhdmFpbGFibGUgc2hvcnRlc3Qgcm91dGVcbiAgICBjb25zdCBjYW5kaWRhdGVQYWRkaWVzOiBOb2RlSWRbXSA9XG4gICAgICBvdmVycmlkZVBhZGR5ICYmIHRoaXMubm9kZXNbb3ZlcnJpZGVQYWRkeV0/LnJvbGUgPT09ICdwYWRkeSdcbiAgICAgICAgPyBbb3ZlcnJpZGVQYWRkeV1cbiAgICAgICAgOiB0aGlzLnNlbGVjdGVkUGFkZHlcbiAgICAgICAgICA/IFt0aGlzLnNlbGVjdGVkUGFkZHldXG4gICAgICAgICAgOiB0aGlzLnBpY2tPcmRlcmVkUGFkZGllcyhjaXR5SWQpO1xuXG4gICAgbGV0IGNob3Nlbk9yaWdpbjogTm9kZUlkIHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGNob3NlblJvdXRlOiBFZGdlSWRbXSB8IG51bGwgPSBudWxsO1xuXG4gICAgZm9yIChjb25zdCBwSWQgb2YgY2FuZGlkYXRlUGFkZGllcykge1xuICAgICAgY29uc3QgcGFkZHkgPSB0aGlzLm5vZGVzW3BJZF07XG4gICAgICBpZiAoKHBhZGR5LmRpc3BhdGNoQ29vbGRvd24gPz8gMCkgPiAwLjA1KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHJvdXRlID0gZmluZEJlc3RSb3V0ZShwSWQsIGNpdHlJZCwgdGhpcy5lZGdlcywgdGhpcy5sb2Nrcyk7XG4gICAgICBpZiAocm91dGUpIHtcbiAgICAgICAgY2hvc2VuT3JpZ2luID0gcElkO1xuICAgICAgICBjaG9zZW5Sb3V0ZSA9IHJvdXRlO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoIWNob3Nlbk9yaWdpbiB8fCAhY2hvc2VuUm91dGUpIHtcbiAgICAgIC8vIENoZWNrIGlmIGFsbCBwYWRkaWVzIGFyZSBvbiBicmllZiBjb29sZG93biB2cyBibG9ja2VkXG4gICAgICBjb25zdCBhbnlPbkNvb2xkb3duID0gUEFERFlfSURTLnNvbWUoKHApID0+ICh0aGlzLm5vZGVzW3BdLmRpc3BhdGNoQ29vbGRvd24gPz8gMCkgPiAwLjA1KTtcbiAgICAgIGlmIChhbnlPbkNvb2xkb3duKSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTG9hZGluZyByaWNlIHNhY2tzIGF0IHRoZSB3aGFyZi4uLiByZWFkeSBpbiBhIG1vbWVudCEnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTm8gb3BlbiByb3V0ZSB0byAke2NpdHkubmFtZX0hIERyZWRnZSBhIGJsb2NrZWQgY2FuYWwuYCk7XG4gICAgICB9XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgY29uc3QgYmFyZ2UgPSB0aGlzLmNyZWF0ZUJhcmdlSW50ZXJuYWwoY2hvc2VuT3JpZ2luLCBjaXR5SWQsIGJhcmdlVHlwZSwgMCk7XG4gICAgaWYgKCFiYXJnZSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zaWx2ZXIgLT0gc3BlYy5jb3N0O1xuICAgIHRoaXMubm9kZXNbY2hvc2VuT3JpZ2luXS5kaXNwYXRjaENvb2xkb3duID0gMS42NTtcbiAgICB0aGlzLnNlbGVjdGVkUGFkZHkgPSBudWxsO1xuXG4gICAgdGhpcy5lbWl0KCdiYXJnZURpc3BhdGNoZWQnLCBiYXJnZSk7XG5cbiAgICBpZiAodGhpcy50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMCkge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAxO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdCYXJnZSBkaXNwYXRjaGVkISBOb3cgY2xpY2sgdGhlIFdlc3QgTG9jayBHYXRlIHRvIHNjaGVkdWxlIGl0LicpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHBpY2tPcmRlcmVkUGFkZGllcyhjaXR5SWQ6IE5vZGVJZCk6IE5vZGVJZFtdIHtcbiAgICBpZiAoY2l0eUlkID09PSAnamlhbmthbmcnKSByZXR1cm4gWydzdXpob3UnLCAnaGFuZ3pob3UnXTtcbiAgICBpZiAoY2l0eUlkID09PSAncnVuemhvdScpIHJldHVybiBbJ2hhbmd6aG91JywgJ3N1emhvdSddO1xuICAgIC8vIEZvciBDaHV6aG91IChjZW50ZXIpLCBwaWNrIHdoaWNoZXZlciBwYWRkeSBpcyBvZmYgY29vbGRvd24gb3IgYWx0ZXJuYXRpbmdcbiAgICBjb25zdCBzdXpDZCA9IHRoaXMubm9kZXMuc3V6aG91LmRpc3BhdGNoQ29vbGRvd24gPz8gMDtcbiAgICBjb25zdCBoYW5DZCA9IHRoaXMubm9kZXMuaGFuZ3pob3UuZGlzcGF0Y2hDb29sZG93biA/PyAwO1xuICAgIHJldHVybiBzdXpDZCA8PSBoYW5DZCA/IFsnc3V6aG91JywgJ2hhbmd6aG91J10gOiBbJ2hhbmd6aG91JywgJ3N1emhvdSddO1xuICB9XG5cbiAgcHVibGljIGdldFByZXZpZXdSb3V0ZShjaXR5SWQ6IE5vZGVJZCk6IEVkZ2VJZFtdIHwgbnVsbCB7XG4gICAgY29uc3Qgb3JpZ2lucyA9IHRoaXMuc2VsZWN0ZWRQYWRkeVxuICAgICAgPyBbdGhpcy5zZWxlY3RlZFBhZGR5XVxuICAgICAgOiB0aGlzLnBpY2tPcmRlcmVkUGFkZGllcyhjaXR5SWQpO1xuICAgIGZvciAoY29uc3QgcCBvZiBvcmlnaW5zKSB7XG4gICAgICBjb25zdCByb3V0ZSA9IGZpbmRCZXN0Um91dGUocCwgY2l0eUlkLCB0aGlzLmVkZ2VzLCB0aGlzLmxvY2tzKTtcbiAgICAgIGlmIChyb3V0ZSkgcmV0dXJuIHJvdXRlO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKHJhd0R0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMSwgTWF0aC5tYXgoMCwgcmF3RHQpKTtcbiAgICBpZiAoZHQgPD0gMCkgcmV0dXJuO1xuXG4gICAgLy8gVGl0bGUgc2NyZWVuIGFtYmllbnQgZGVtbyBhbmltYXRpb25cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMuc3RlcERlbW8oZHQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc2ltRHQgPSBkdCAqIHRoaXMuc3BlZWRNdWx0aXBsaWVyO1xuICAgIGNvbnN0IHNlYXNvbkNmZyA9IGdldFNlYXNvbkZvckRheShNYXRoLmZsb29yKHRoaXMuZGF5RmxvYXQpKTtcblxuICAgIC8vIEFkdmFuY2UgbG9jayB0aW1lcnNcbiAgICBmb3IgKGNvbnN0IGxvY2sgb2YgT2JqZWN0LnZhbHVlcyh0aGlzLmxvY2tzKSkge1xuICAgICAgaWYgKGxvY2subW9kZSA9PT0gJ29wZW4nKSB7XG4gICAgICAgIGxvY2suaXNQYXNzYWJsZSA9IHRydWU7XG4gICAgICB9IGVsc2UgaWYgKGxvY2subW9kZSA9PT0gJ2Nsb3NlZCcpIHtcbiAgICAgICAgbG9jay5pc1Bhc3NhYmxlID0gZmFsc2U7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsb2NrLmN5Y2xlVGltZXIgPSAobG9jay5jeWNsZVRpbWVyICsgc2ltRHQpICUgbG9jay5jeWNsZVBlcmlvZDtcbiAgICAgICAgLy8gUGFzc2FibGUgZm9yIHRoZSBmaXJzdCA1OCUgb2YgZWFjaCB0aW1lZCBjeWNsZVxuICAgICAgICBsb2NrLmlzUGFzc2FibGUgPSBsb2NrLmN5Y2xlVGltZXIgPCBsb2NrLmN5Y2xlUGVyaW9kICogMC41ODtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIHBhZGR5IGNvb2xkb3duc1xuICAgIGZvciAoY29uc3QgcElkIG9mIFBBRERZX0lEUykge1xuICAgICAgY29uc3QgcCA9IHRoaXMubm9kZXNbcElkXTtcbiAgICAgIGlmICgocC5kaXNwYXRjaENvb2xkb3duID8/IDApID4gMCkge1xuICAgICAgICBwLmRpc3BhdGNoQ29vbGRvd24gPSBNYXRoLm1heCgwLCAocC5kaXNwYXRjaENvb2xkb3duID8/IDApIC0gc2ltRHQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFkdmFuY2UgZHJlZGdpbmcgcHJvZ3Jlc3NcbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgT2JqZWN0LnZhbHVlcyh0aGlzLmVkZ2VzKSkge1xuICAgICAgaWYgKGVkZ2UuYmxvY2tlZCAmJiBlZGdlLmRyZWRnaW5nUHJvZ3Jlc3MgPiAwKSB7XG4gICAgICAgIGVkZ2UuZHJlZGdpbmdQcm9ncmVzcyArPSBzaW1EdCAvIERSRURHRV9EVVJBVElPTl9TRUM7XG4gICAgICAgIGlmIChlZGdlLmRyZWRnaW5nUHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICAgIGVkZ2UuYmxvY2tlZCA9IGZhbHNlO1xuICAgICAgICAgIGVkZ2UuZHJlZGdpbmdQcm9ncmVzcyA9IDA7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSA2MDtcbiAgICAgICAgICB0aGlzLmVtaXQoJ2RyZWRnZUNvbXBsZXRlZCcsIGVkZ2UpO1xuICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtlZGdlLm5hbWV9IGNsZWFyZWQgYW5kIG5hdmlnYWJsZSFgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFkdmFuY2UgYmFyZ2VzXG4gICAgdGhpcy5zdGVwQmFyZ2VzKHNpbUR0LCBzZWFzb25DZmcuaWQpO1xuXG4gICAgLy8gRHVyaW5nIHR1dG9yaWFsIHN0ZXBzIDAtMiwgZnJlZXplIGRheSBjbG9jayBhbmQgY2l0eSBkZXBsZXRpb24gc28gbGVhcm5lcnMgYXJlbid0IHByZXNzdXJlZFxuICAgIGlmICh0aGlzLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMudHV0b3JpYWxTdGVwIDwgMykge1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQYXNzaXZlIGltcGVyaWFsIHRheCBzdGlwZW5kICgrMyBTaWx2ZXIgZXZlcnkgNXMgc28gcGxheWVycyBuZXZlciBzb2Z0LWxvY2spXG4gICAgdGhpcy5zdGlwZW5kQWNjdW11bGF0b3IgKz0gc2ltRHQ7XG4gICAgaWYgKHRoaXMuc3RpcGVuZEFjY3VtdWxhdG9yID49IDUuMCkge1xuICAgICAgdGhpcy5zdGlwZW5kQWNjdW11bGF0b3IgLT0gNS4wO1xuICAgICAgdGhpcy5zaWx2ZXIgKz0gNDtcbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIGNhbXBhaWduIGRheSAmIGNoZWNrIHNlYXNvbiB0cmFuc2l0aW9uc1xuICAgIGNvbnN0IHByZXZEYXkgPSBNYXRoLmZsb29yKHRoaXMuZGF5RmxvYXQpO1xuICAgIHRoaXMuZGF5RmxvYXQgPSBNYXRoLm1pbihNQVhfREFZUywgdGhpcy5kYXlGbG9hdCArIHNpbUR0ICogREFZU19QRVJfU0VDT05EKTtcbiAgICBjb25zdCBjdXJyRGF5ID0gTWF0aC5mbG9vcih0aGlzLmRheUZsb2F0KTtcblxuICAgIGlmIChjdXJyRGF5ICE9PSBwcmV2RGF5KSB7XG4gICAgICB0aGlzLm9uRGF5QWR2YW5jZWQoY3VyckRheSk7XG4gICAgfVxuXG4gICAgLy8gRGVwbGV0ZSBjaXR5IGdyYW5hcmllc1xuICAgIGZvciAoY29uc3QgY0lkIG9mIENJVFlfSURTKSB7XG4gICAgICBjb25zdCBjaXR5ID0gdGhpcy5ub2Rlc1tjSWRdO1xuICAgICAgY29uc3QgcmF0ZSA9IChjaXR5LmRlcGxldGlvblJhdGUgPz8gMS41KSAqIHNlYXNvbkNmZy5jb25zdW1wdGlvbk11bHQ7XG4gICAgICBjaXR5LmdyYW5hcnkgPSBNYXRoLm1heCgwLCAoY2l0eS5ncmFuYXJ5ID8/IDApIC0gcmF0ZSAqIHNpbUR0KTtcbiAgICAgIGlmIChjaXR5LmdyYW5hcnkgPD0gMCkge1xuICAgICAgICB0aGlzLmVuZENhbXBhaWduKGZhbHNlLCBjaXR5Lm5hbWUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgdmljdG9yeVxuICAgIGlmICh0aGlzLmRheUZsb2F0ID49IE1BWF9EQVlTKSB7XG4gICAgICB0aGlzLmVuZENhbXBhaWduKHRydWUsIG51bGwpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwcml2YXRlIHN0ZXBEZW1vKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5iYXJnZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmJhcmdlc1tpXTtcbiAgICAgIGNvbnN0IGVkZ2UgPSB0aGlzLmVkZ2VzW2Iucm91dGVFZGdlc1tiLmVkZ2VJbmRleF1dO1xuICAgICAgY29uc3Qgc3BlZWQgPSBCQVJHRV9TUEVDU1tiLnR5cGVdLmJhc2VTcGVlZCAqIDAuNjU7XG4gICAgICBiLmVkZ2VQcm9ncmVzcyArPSAoc3BlZWQgKiBkdCkgLyBNYXRoLm1heCgxLCBlZGdlLmxlbmd0aCk7XG4gICAgICBpZiAoYi5lZGdlUHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICBiLmVkZ2VJbmRleCsrO1xuICAgICAgICBiLmVkZ2VQcm9ncmVzcyA9IDA7XG4gICAgICAgIGlmIChiLmVkZ2VJbmRleCA+PSBiLnJvdXRlRWRnZXMubGVuZ3RoKSB7XG4gICAgICAgICAgdGhpcy5iYXJnZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBjb25zdCBjdXJyRWRnZSA9IHRoaXMuZWRnZXNbYi5yb3V0ZUVkZ2VzW2IuZWRnZUluZGV4XV07XG4gICAgICBjb25zdCBzYW1wbGUgPSBzYW1wbGVQb2x5bGluZShjdXJyRWRnZS53YXlwb2ludHMsIGIuZWRnZVByb2dyZXNzKTtcbiAgICAgIGIueCA9IHNhbXBsZS54O1xuICAgICAgYi55ID0gc2FtcGxlLnk7XG4gICAgICBiLmFuZ2xlID0gc2FtcGxlLmFuZ2xlO1xuICAgIH1cblxuICAgIHRoaXMuZGVtb1NwYXduVGltZXIgKz0gZHQ7XG4gICAgaWYgKHRoaXMuZGVtb1NwYXduVGltZXIgPj0gMy4yICYmIHRoaXMuYmFyZ2VzLmxlbmd0aCA8IDQpIHtcbiAgICAgIHRoaXMuZGVtb1NwYXduVGltZXIgPSAwO1xuICAgICAgY29uc3Qgb3JpZ2luczogTm9kZUlkW10gPSBbJ3N1emhvdScsICdoYW5nemhvdSddO1xuICAgICAgY29uc3QgZGVzdHM6IE5vZGVJZFtdID0gWydqaWFua2FuZycsICdjaHV6aG91JywgJ3J1bnpob3UnXTtcbiAgICAgIGNvbnN0IG9yaWdpbiA9IG9yaWdpbnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogb3JpZ2lucy5sZW5ndGgpXTtcbiAgICAgIGNvbnN0IGRlc3QgPSBkZXN0c1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBkZXN0cy5sZW5ndGgpXTtcbiAgICAgIGNvbnN0IHR5cGU6IEJhcmdlVHlwZSA9IE1hdGgucmFuZG9tKCkgPiAwLjUgPyAnaGVhdnknIDogJ2xpZ2h0JztcbiAgICAgIHRoaXMuY3JlYXRlQmFyZ2VJbnRlcm5hbChvcmlnaW4sIGRlc3QsIHR5cGUsIDApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlcEJhcmdlcyhkdDogbnVtYmVyLCBzZWFzb25JZDogU2Vhc29uSWQpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5iYXJnZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGJhcmdlID0gdGhpcy5iYXJnZXNbaV07XG4gICAgICBjb25zdCBlZGdlSWQgPSBiYXJnZS5yb3V0ZUVkZ2VzW2JhcmdlLmVkZ2VJbmRleF07XG4gICAgICBjb25zdCBlZGdlID0gdGhpcy5lZGdlc1tlZGdlSWRdO1xuICAgICAgY29uc3Qgc3BlYyA9IEJBUkdFX1NQRUNTW2JhcmdlLnR5cGVdO1xuXG4gICAgICBpZiAoYmFyZ2UuZmxvb2RXYXJuaW5nVGltZXIgPiAwKSB7XG4gICAgICAgIGJhcmdlLmZsb29kV2FybmluZ1RpbWVyID0gTWF0aC5tYXgoMCwgYmFyZ2UuZmxvb2RXYXJuaW5nVGltZXIgLSBkdCk7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIGN1cnJlbnQgZWRnZSBiZWNhbWUgYmxvY2tlZCBhaGVhZCBvZiBiYXJnZSwgcGF1c2UgdW50aWwgZHJlZGdlZFxuICAgICAgaWYgKGVkZ2UuYmxvY2tlZCAmJiBiYXJnZS5lZGdlUHJvZ3Jlc3MgPCAwLjQ1KSB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBsZXQgc3BlZWQgPSBzcGVjLmJhc2VTcGVlZDtcbiAgICAgIGlmIChzZWFzb25JZCA9PT0gJ3N1bW1lcicpIHtcbiAgICAgICAgc3BlZWQgKj0gYmFyZ2UuZmxvb2REYW1hZ2VkID8gMC41NSA6IDEuMTI7XG4gICAgICB9IGVsc2UgaWYgKHNlYXNvbklkID09PSAnYXV0dW1uJykge1xuICAgICAgICBzcGVlZCAqPSBzcGVjLmxvd1dhdGVyRmFjdG9yO1xuICAgICAgfSBlbHNlIGlmIChzZWFzb25JZCA9PT0gJ3dpbnRlcicpIHtcbiAgICAgICAgc3BlZWQgKj0gMC45NjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgcHJldlQgPSBiYXJnZS5lZGdlUHJvZ3Jlc3M7XG4gICAgICBsZXQgbmV4dFQgPSBwcmV2VCArIChzcGVlZCAqIGR0KSAvIE1hdGgubWF4KDEsIGVkZ2UubGVuZ3RoKTtcblxuICAgICAgLy8gTG9jayBnYXRlIGludGVyYWN0aW9uXG4gICAgICBiYXJnZS53YWl0aW5nQXRMb2NrID0gbnVsbDtcbiAgICAgIGlmIChlZGdlLmxvY2tJZCkge1xuICAgICAgICBjb25zdCBsb2NrID0gdGhpcy5sb2Nrc1tlZGdlLmxvY2tJZF07XG4gICAgICAgIGNvbnN0IHN0b3BUID0gTWF0aC5tYXgoMC4wNSwgbG9jay50IC0gMC4xKTtcbiAgICAgICAgaWYgKHByZXZUIDw9IHN0b3BUICYmIG5leHRUID49IHN0b3BUKSB7XG4gICAgICAgICAgaWYgKCFsb2NrLmlzUGFzc2FibGUpIHtcbiAgICAgICAgICAgIG5leHRUID0gc3RvcFQ7XG4gICAgICAgICAgICBiYXJnZS53YWl0aW5nQXRMb2NrID0gbG9jay5pZDtcbiAgICAgICAgICB9IGVsc2UgaWYgKFxuICAgICAgICAgICAgc2Vhc29uSWQgPT09ICdzdW1tZXInICYmXG4gICAgICAgICAgICBsb2NrLm1vZGUgPT09ICdvcGVuJyAmJlxuICAgICAgICAgICAgc3BlYy5mbG9vZFJpc2tPcGVuTG9jayAmJlxuICAgICAgICAgICAgIWJhcmdlLmZsb29kRGFtYWdlZFxuICAgICAgICAgICkge1xuICAgICAgICAgICAgLy8gSGVhdnkgYmFyZ2UgZW50ZXJlZCBhbiBvcGVuIGxvY2sgZHVyaW5nIGZsb29kIHN1cmdlIVxuICAgICAgICAgICAgYmFyZ2UuZmxvb2REYW1hZ2VkID0gdHJ1ZTtcbiAgICAgICAgICAgIGJhcmdlLmZsb29kV2FybmluZ1RpbWVyID0gMi44O1xuICAgICAgICAgICAgYmFyZ2UuZ3JhaW5BbW91bnQgPSBNYXRoLnJvdW5kKGJhcmdlLmdyYWluQW1vdW50ICogMC43Mik7XG4gICAgICAgICAgICB0aGlzLmVtaXQoJ2JhcmdlRmxvb2REYW1hZ2VkJywgYmFyZ2UpO1xuICAgICAgICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAgICAgICAndG9hc3QnLFxuICAgICAgICAgICAgICBgRmxvb2Qgc3VyZ2UgZGFtYWdlZCBhIEhlYXZ5IEJhcmdlIGF0ICR7bG9jay5uYW1lfSEgVXNlIFRpbWVkIEN5Y2xlIGxvY2tzLmBcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGJhcmdlLmVkZ2VQcm9ncmVzcyA9IG5leHRUO1xuXG4gICAgICBpZiAoYmFyZ2UuZWRnZVByb2dyZXNzID49IDEpIHtcbiAgICAgICAgYmFyZ2UuZWRnZUluZGV4Kys7XG4gICAgICAgIGJhcmdlLmVkZ2VQcm9ncmVzcyA9IDA7XG4gICAgICAgIGlmIChiYXJnZS5lZGdlSW5kZXggPj0gYmFyZ2Uucm91dGVFZGdlcy5sZW5ndGgpIHtcbiAgICAgICAgICB0aGlzLmNvbXBsZXRlRGVsaXZlcnkoYmFyZ2UpO1xuICAgICAgICAgIHRoaXMuYmFyZ2VzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjb25zdCBhY3RpdmVFZGdlID0gdGhpcy5lZGdlc1tiYXJnZS5yb3V0ZUVkZ2VzW2JhcmdlLmVkZ2VJbmRleF1dO1xuICAgICAgY29uc3Qgc2FtcGxlID0gc2FtcGxlUG9seWxpbmUoYWN0aXZlRWRnZS53YXlwb2ludHMsIGJhcmdlLmVkZ2VQcm9ncmVzcyk7XG4gICAgICBiYXJnZS54ID0gc2FtcGxlLng7XG4gICAgICBiYXJnZS55ID0gc2FtcGxlLnk7XG4gICAgICBiYXJnZS5hbmdsZSA9IHNhbXBsZS5hbmdsZTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlRGVsaXZlcnkoYmFyZ2U6IEJhcmdlRW50aXR5KTogdm9pZCB7XG4gICAgY29uc3QgY2l0eSA9IHRoaXMubm9kZXNbYmFyZ2UuZGVzdGluYXRpb25dO1xuICAgIGNvbnN0IGJlZm9yZSA9IGNpdHkuZ3JhbmFyeSA/PyAwO1xuICAgIGNvbnN0IG1heEcgPSBjaXR5Lm1heEdyYW5hcnkgPz8gMTAwO1xuICAgIGNvbnN0IGdyYWluQWRkZWQgPSBiYXJnZS5ncmFpbkFtb3VudDtcbiAgICBjaXR5LmdyYW5hcnkgPSBNYXRoLm1pbihtYXhHLCBiZWZvcmUgKyBncmFpbkFkZGVkKTtcbiAgICBjaXR5LmRlbGl2ZXJpZXNSZWNlaXZlZCA9IChjaXR5LmRlbGl2ZXJpZXNSZWNlaXZlZCA/PyAwKSArIDE7XG5cbiAgICBjb25zdCBvblRpbWVCb251cyA9IGJlZm9yZSA8IDM1O1xuICAgIGNvbnN0IHNpbHZlckVhcm5lZCA9IGJhcmdlLnNpbHZlclJld2FyZCArIChvblRpbWVCb251cyA/IDEwIDogMCk7XG4gICAgdGhpcy5zaWx2ZXIgKz0gc2lsdmVyRWFybmVkO1xuICAgIHRoaXMudG90YWxTaWx2ZXJFYXJuZWQgKz0gc2lsdmVyRWFybmVkO1xuICAgIHRoaXMuZGVsaXZlcmllcyArPSAxO1xuICAgIHRoaXMuc2NvcmUgKz0gZ3JhaW5BZGRlZCAqIDQgKyBzaWx2ZXJFYXJuZWQgKiAyO1xuXG4gICAgdGhpcy5lbWl0KCdiYXJnZURlbGl2ZXJlZCcsIHtcbiAgICAgIGJhcmdlLFxuICAgICAgY2l0eSxcbiAgICAgIGdyYWluQWRkZWQsXG4gICAgICBzaWx2ZXJFYXJuZWQsXG4gICAgICBvblRpbWVCb251cyxcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMudHV0b3JpYWxTdGVwID09PSAyKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDM7XG4gICAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLmVtaXQoXG4gICAgICAgICd0b2FzdCcsXG4gICAgICAgICdUdXRvcmlhbCBjb21wbGV0ZSEgS2VlcCBhbGwgdGhyZWUgZm9ydGlmaWVkIGNpdGllcyBzdXBwbGllZCBhY3Jvc3MgYWxsIGZvdXIgc2Vhc29ucy4nXG4gICAgICApO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdE9uY2UoJ2JhcmdlX3Rvbm5hZ2UnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9uRGF5QWR2YW5jZWQoY3VyckRheTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgbmV3U2Vhc29uQ2ZnID0gZ2V0U2Vhc29uRm9yRGF5KGN1cnJEYXkpO1xuICAgIGlmIChuZXdTZWFzb25DZmcuaWQgIT09IHRoaXMuc2Vhc29uKSB7XG4gICAgICB0aGlzLnNlYXNvbiA9IG5ld1NlYXNvbkNmZy5pZDtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMTUwO1xuICAgICAgdGhpcy5lbWl0KCdzZWFzb25DaGFuZ2VkJywgdGhpcy5zZWFzb24pO1xuXG4gICAgICBpZiAodGhpcy5zZWFzb24gPT09ICdzdW1tZXInKSB7XG4gICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHRPbmNlKCdmbG9vZF9zdXJnZScpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnNlYXNvbiA9PT0gJ2F1dHVtbicpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdE9uY2UoJ2xvd193YXRlcl9ib3R0bGVuZWNrcycpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNjaGVkdWxlZCBoaXN0b3JpY2FsIHNpbHRhdGlvbiAvIGZsb29kIGRlYnJpcyBldmVudHNcbiAgICBpZiAoY3VyckRheSA9PT0gNDAgJiYgIXRoaXMudHJpZ2dlcmVkU2lsdERheXMuaGFzKDQwKSkge1xuICAgICAgdGhpcy50cmlnZ2VyZWRTaWx0RGF5cy5hZGQoNDApO1xuICAgICAgdGhpcy5ibG9ja0NhbmFsKCd6aGVuamlhbmdfamlhbmthbmcnKTtcbiAgICB9IGVsc2UgaWYgKGN1cnJEYXkgPT09IDc0ICYmICF0aGlzLnRyaWdnZXJlZFNpbHREYXlzLmhhcyg3NCkpIHtcbiAgICAgIHRoaXMudHJpZ2dlcmVkU2lsdERheXMuYWRkKDc0KTtcbiAgICAgIHRoaXMuYmxvY2tDYW5hbCgneWFuZ3pob3VfcnVuemhvdScpO1xuICAgIH0gZWxzZSBpZiAoY3VyckRheSA9PT0gMTAyICYmICF0aGlzLnRyaWdnZXJlZFNpbHREYXlzLmhhcygxMDIpKSB7XG4gICAgICB0aGlzLnRyaWdnZXJlZFNpbHREYXlzLmFkZCgxMDIpO1xuICAgICAgdGhpcy5ibG9ja0NhbmFsKCdodWFpeWluX2NodXpob3UnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJsb2NrQ2FuYWwoZWRnZUlkOiBFZGdlSWQpOiB2b2lkIHtcbiAgICBjb25zdCBlZGdlID0gdGhpcy5lZGdlc1tlZGdlSWRdO1xuICAgIGlmICghZWRnZSB8fCBlZGdlLmJsb2NrZWQpIHJldHVybjtcbiAgICBlZGdlLmJsb2NrZWQgPSB0cnVlO1xuICAgIGVkZ2UuZHJlZGdpbmdQcm9ncmVzcyA9IDA7XG4gICAgdGhpcy5lbWl0KCdjYW5hbEJsb2NrZWQnLCBlZGdlKTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAndG9hc3QnLFxuICAgICAgYEFsZXJ0OiBTaWx0ICYgZmxvb2QgZGVicmlzIGJsb2NrZWQgJHtlZGdlLm5hbWV9ISBDbGljayBpdCB0byBkcmVkZ2UgKCR7RFJFREdFX0NPU1R9IEFnKS5gXG4gICAgKTtcbiAgICB0aGlzLnRyaWdnZXJDb25jZXB0T25jZSgnZW1lcmdlbmN5X2RyZWRnaW5nJyk7XG4gIH1cblxuICBwcml2YXRlIGVuZENhbXBhaWduKHZpY3Rvcnk6IGJvb2xlYW4sIGZhaWxlZENpdHk6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy52aWN0b3J5ID0gdmljdG9yeTtcbiAgICB0aGlzLmZhaWxlZENpdHkgPSBmYWlsZWRDaXR5O1xuICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICBjb25zdCBhdmdHcmFuYXJ5ID1cbiAgICAgICAgQ0lUWV9JRFMucmVkdWNlKChhY2MsIGlkKSA9PiBhY2MgKyAodGhpcy5ub2Rlc1tpZF0uZ3JhbmFyeSA/PyAwKSwgMCkgL1xuICAgICAgICBDSVRZX0lEUy5sZW5ndGg7XG4gICAgICB0aGlzLnNjb3JlICs9IE1hdGgucm91bmQoYXZnR3JhbmFyeSAqIDEwICsgdGhpcy5zaWx2ZXIgKiAzKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdjYW1wYWlnbkVuZGVkJywgeyB2aWN0b3J5LCBmYWlsZWRDaXR5IH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogU2ltdWxhdGlvblNuYXBzaG90IHtcbiAgICBjb25zdCBsb3dlc3RHcmFuYXJ5ID0gTWF0aC5yb3VuZChcbiAgICAgIE1hdGgubWluKC4uLkNJVFlfSURTLm1hcCgoaWQpID0+IHRoaXMubm9kZXNbaWRdLmdyYW5hcnkgPz8gMCkpXG4gICAgKTtcbiAgICBjb25zdCBibG9ja2VkQ2FuYWxzID0gT2JqZWN0LnZhbHVlcyh0aGlzLmVkZ2VzKS5maWx0ZXIoKGUpID0+IGUuYmxvY2tlZCkubGVuZ3RoO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgZmFpbGVkQ2l0eTogdGhpcy5mYWlsZWRDaXR5LFxuICAgICAgc2NvcmU6IE1hdGgucm91bmQodGhpcy5zY29yZSksXG4gICAgICBsaXZlczogdGhpcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicgJiYgIXRoaXMudmljdG9yeSA/IDAgOiAxLFxuICAgICAgZGF5OiBNYXRoLm1pbihNQVhfREFZUywgTWF0aC5mbG9vcih0aGlzLmRheUZsb2F0KSksXG4gICAgICBtYXhEYXlzOiBNQVhfREFZUyxcbiAgICAgIHNlYXNvbjogdGhpcy5zZWFzb24sXG4gICAgICBzaWx2ZXI6IE1hdGguZmxvb3IodGhpcy5zaWx2ZXIpLFxuICAgICAgdG90YWxTaWx2ZXJFYXJuZWQ6IE1hdGguZmxvb3IodGhpcy50b3RhbFNpbHZlckVhcm5lZCksXG4gICAgICBkZWxpdmVyaWVzOiB0aGlzLmRlbGl2ZXJpZXMsXG4gICAgICBzZWxlY3RlZEJhcmdlOiB0aGlzLnNlbGVjdGVkQmFyZ2UsXG4gICAgICBzZWxlY3RlZFBhZGR5OiB0aGlzLnNlbGVjdGVkUGFkZHksXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgc3BlZWRNdWx0aXBsaWVyOiB0aGlzLnNwZWVkTXVsdGlwbGllcixcbiAgICAgIHR1dG9yaWFsQWN0aXZlOiB0aGlzLnR1dG9yaWFsQWN0aXZlLFxuICAgICAgdHV0b3JpYWxTdGVwOiB0aGlzLnR1dG9yaWFsU3RlcCxcbiAgICAgIGFjdGl2ZUNvbmNlcHQ6IHRoaXMuYWN0aXZlQ29uY2VwdCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBhY3RpdmVCYXJnZXM6IHRoaXMuYmFyZ2VzLmxlbmd0aCxcbiAgICAgICAgYmxvY2tlZENhbmFscyxcbiAgICAgICAgbG93ZXN0R3JhbmFyeSxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENhbmFsU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHtcbiAgRFJFREdFX0NPU1QsXG4gIFdPUkxEX0hFSUdIVCxcbiAgV09STERfV0lEVEgsXG4gIGdldFNlYXNvbkNvbmZpZyxcbiAgc2FtcGxlUG9seWxpbmUsXG59IGZyb20gJy4uL2RhdGEvbWFwRGF0YSc7XG5pbXBvcnQgeyBFZGdlSWQsIExvY2tJZCwgTm9kZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgQ2l0eVZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGhhbG86IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJhckJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBiYXJGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwY3RUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgbmFtZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgUGFkZHlWaXN1YWwge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBoYWxvOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBjZEJhcjogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbmFtZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgTG9ja1Zpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhZGdlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGJhZGdlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHRpbWVyQmFyQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHRpbWVyQmFyRmlsbDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHVsc2VSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xufVxuXG5pbnRlcmZhY2UgU2lsdFZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhZGdlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGJhZGdlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmludGVyZmFjZSBCYXJnZVZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHdha2U6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICB3YXJuRG90OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xufVxuXG5pbnRlcmZhY2UgU3BsYXNoQmxvdCB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBtYXhSOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG4gIGRlbGF5OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBDYW5hbFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBDYW5hbFNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW8hOiBHYW1lQXVkaW87XG5cbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHNlYXNvblRpbnRSZWN0ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBjYW5hbEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHJvdXRlUHJldmlld0dyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNwbGFzaEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNwbGFzaFRpdGxlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHNwbGFzaFN1YlRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIGNpdHlWaXN1YWxzID0gbmV3IE1hcDxOb2RlSWQsIENpdHlWaXN1YWw+KCk7XG4gIHByaXZhdGUgcGFkZHlWaXN1YWxzID0gbmV3IE1hcDxOb2RlSWQsIFBhZGR5VmlzdWFsPigpO1xuICBwcml2YXRlIGxvY2tWaXN1YWxzID0gbmV3IE1hcDxMb2NrSWQsIExvY2tWaXN1YWw+KCk7XG4gIHByaXZhdGUgc2lsdFZpc3VhbHMgPSBuZXcgTWFwPEVkZ2VJZCwgU2lsdFZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBiYXJnZVZpc3VhbHMgPSBuZXcgTWFwPG51bWJlciwgQmFyZ2VWaXN1YWw+KCk7XG5cbiAgcHJpdmF0ZSBob3ZlcmVkQ2l0eTogTm9kZUlkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZmxvd1BoYXNlID0gMDtcbiAgcHJpdmF0ZSB0dXRvcmlhbFB1bHNlID0gMDtcblxuICAvLyBJbmstd2FzaCB3YXRlcmNvbG9yIHNwbGFzaCB0cmFuc2l0aW9uIHN0YXRlXG4gIHByaXZhdGUgc3BsYXNoVGltZXIgPSAwO1xuICBwcml2YXRlIHNwbGFzaER1cmF0aW9uID0gMS4zNTtcbiAgcHJpdmF0ZSBzcGxhc2hBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzcGxhc2hCbG90czogU3BsYXNoQmxvdFtdID0gW107XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBzaW1MaXN0ZW5lcnM6IEFycmF5PCgpID0+IHZvaWQ+ID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdDYW5hbFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhdHRhY2goc2ltOiBDYW5hbFNpbXVsYXRpb24sIGF1ZGlvOiBHYW1lQXVkaW8pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2FuYWxfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jYW5hbF9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjaXR5X2ZvcnRyZXNzJywgJ2Fzc2V0cy9zcHJpdGVzL2NpdHlfZm9ydHJlc3MucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyaWNlX3BhZGR5JywgJ2Fzc2V0cy9zcHJpdGVzL3JpY2VfcGFkZHkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYXJnZV9saWdodCcsICdhc3NldHMvc3ByaXRlcy9iYXJnZV9saWdodC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JhcmdlX2hlYXZ5JywgJ2Fzc2V0cy9zcHJpdGVzL2JhcmdlX2hlYXZ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbG9ja19nYXRlJywgJ2Fzc2V0cy9zcHJpdGVzL2xvY2tfZ2F0ZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NpbHRfYmxvY2thZ2UnLCAnYXNzZXRzL3Nwcml0ZXMvc2lsdF9ibG9ja2FnZS5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNpdHlWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5wYWRkeVZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmxvY2tWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5zaWx0VmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuYmFyZ2VWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5ob3ZlcmVkQ2l0eSA9IG51bGw7XG4gICAgdGhpcy5zcGxhc2hBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnNwbGFzaFRpbWVyID0gMDtcbiAgICB0aGlzLnNwbGFzaEJsb3RzID0gW107XG5cbiAgICAvLyAxLiBCYWNrZ3JvdW5kIGluay13YXNoIGxhbmRzY2FwZVxuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoV09STERfV0lEVEggLyAyLCBXT1JMRF9IRUlHSFQgLyAyLCAnY2FuYWxfbWFwJylcbiAgICAgIC5zZXREaXNwbGF5U2l6ZShXT1JMRF9XSURUSCArIDEyMCwgV09STERfSEVJR0hUICsgMTIwKVxuICAgICAgLnNldERlcHRoKDApO1xuXG4gICAgLy8gU3VidGxlIHNlYXNvbmFsIHdhdGVyY29sb3IgYXRtb3NwaGVyaWMgdGludFxuICAgIHRoaXMuc2Vhc29uVGludFJlY3QgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCAvIDIsIFdPUkxEX1dJRFRIICsgNDAwLCBXT1JMRF9IRUlHSFQgKyA0MDAsIDB4NmVhMDdjLCAwLjA0KVxuICAgICAgLnNldERlcHRoKDEpO1xuXG4gICAgLy8gMi4gQ2FuYWwgY2hhbm5lbHMgKyBhbmltYXRlZCBjdXJyZW50c1xuICAgIHRoaXMuY2FuYWxHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5yb3V0ZVByZXZpZXdHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG5cbiAgICAvLyAzLiBCdWlsZCBpbnRlcmFjdGl2ZSBsYW5kbWFya3MsIGxvY2sgZ2F0ZXMsIGFuZCBzaWx0IG9ic3RhY2xlc1xuICAgIHRoaXMuYnVpbGRKdW5jdGlvbk1hcmtlcnMoKTtcbiAgICB0aGlzLmJ1aWxkUGFkZGllcygpO1xuICAgIHRoaXMuYnVpbGRDaXRpZXMoKTtcbiAgICB0aGlzLmJ1aWxkTG9ja3MoKTtcbiAgICB0aGlzLmJ1aWxkU2lsdE9ic3RhY2xlcygpO1xuXG4gICAgLy8gNC4gSW5rLXdhc2ggd2F0ZXJjb2xvciBzcGxhc2ggdHJhbnNpdGlvbiBsYXllciAoc2NyZWVuLXNwYWNlIHZpYSBjYW1lcmEgc2Nyb2xsRmFjdG9yIDApXG4gICAgdGhpcy5zcGxhc2hHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTAwKS5zZXRTY3JvbGxGYWN0b3IoMCk7XG4gICAgdGhpcy5zcGxhc2hUaXRsZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnNDJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNGQ0Y3RUMnLFxuICAgICAgICBzdHJva2U6ICcjMjIyNjI0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDEwMSlcbiAgICAgIC5zZXRTY3JvbGxGYWN0b3IoMClcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIHRoaXMuc3BsYXNoU3ViVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgY29sb3I6ICcjRjRERjlFJyxcbiAgICAgICAgc3Ryb2tlOiAnIzIyMjYyNCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgxMDEpXG4gICAgICAuc2V0U2Nyb2xsRmFjdG9yKDApXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBCaW5kIHNpbXVsYXRpb24gZXZlbnRzXG4gICAgdGhpcy5iaW5kU2ltdWxhdGlvbkV2ZW50cygpO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgbGF5b3V0XG4gICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgICBmb3IgKGNvbnN0IHVuc3ViIG9mIHRoaXMuc2ltTGlzdGVuZXJzKSB1bnN1YigpO1xuICAgICAgdGhpcy5zaW1MaXN0ZW5lcnMgPSBbXTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbXVsYXRpb25FdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3Qgb25EZWxpdmVyZWQgPSAocGF5bG9hZDoge1xuICAgICAgY2l0eTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICAgICAgZ3JhaW5BZGRlZDogbnVtYmVyO1xuICAgICAgc2lsdmVyRWFybmVkOiBudW1iZXI7XG4gICAgICBvblRpbWVCb251czogYm9vbGVhbjtcbiAgICB9KSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2RlbGl2ZXInLCB7IHZvbHVtZTogMC43OCB9KTtcbiAgICAgIGNvbnN0IGJvbnVzU3RyID0gcGF5bG9hZC5vblRpbWVCb251cyA/ICcgKE9uLVRpbWUhKScgOiAnJztcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoXG4gICAgICAgIHBheWxvYWQuY2l0eS54LFxuICAgICAgICBwYXlsb2FkLmNpdHkueSAtIDU0LFxuICAgICAgICBgKyR7cGF5bG9hZC5ncmFpbkFkZGVkfSUgR3JhaW4gXHUwMEI3ICske3BheWxvYWQuc2lsdmVyRWFybmVkfSBBZyR7Ym9udXNTdHJ9YCxcbiAgICAgICAgJyMyRTdENkInXG4gICAgICApO1xuICAgICAgdGhpcy5zcGF3bkRlbGl2ZXJ5QnVyc3QocGF5bG9hZC5jaXR5LngsIHBheWxvYWQuY2l0eS55KTtcbiAgICB9O1xuXG4gICAgY29uc3Qgb25EaXNwYXRjaGVkID0gKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdkaXNwYXRjaCcsIHsgdm9sdW1lOiAwLjY1IH0pO1xuICAgIH07XG5cbiAgICBjb25zdCBvbkxvY2tDeWNsZWQgPSAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2xvY2snLCB7IHZvbHVtZTogMC42OCB9KTtcbiAgICB9O1xuXG4gICAgY29uc3Qgb25GbG9vZERhbWFnZSA9IChiYXJnZTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9KSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2FsZXJ0JywgeyB2b2x1bWU6IDAuNjUgfSk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGJhcmdlLngsIGJhcmdlLnkgLSAyNiwgJ0Zsb29kIERhbWFnZSEgVXNlIFRpbWVkIExvY2snLCAnI0MwMzkyQicpO1xuICAgIH07XG5cbiAgICBjb25zdCBvbkNhbmFsQmxvY2tlZCA9IChlZGdlOiB7IHdheXBvaW50czogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlciB9PjsgbmFtZTogc3RyaW5nIH0pID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnYWxlcnQnLCB7IHZvbHVtZTogMC43MiB9KTtcbiAgICAgIGNvbnN0IG1pZCA9IHNhbXBsZVBvbHlsaW5lKGVkZ2Uud2F5cG9pbnRzLCAwLjUpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChtaWQueCwgbWlkLnkgLSAyOCwgJ0NhbmFsIFNpbHRlZCEnLCAnI0MwMzkyQicpO1xuICAgIH07XG5cbiAgICBjb25zdCBvbkRyZWRnZVN0YXJ0ZWQgPSAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2RyZWRnZScsIHsgdm9sdW1lOiAwLjc1IH0pO1xuICAgIH07XG5cbiAgICBjb25zdCBvbkRyZWRnZUNvbXBsZXRlZCA9IChlZGdlOiB7IHdheXBvaW50czogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlciB9PiB9KSA9PiB7XG4gICAgICBjb25zdCBtaWQgPSBzYW1wbGVQb2x5bGluZShlZGdlLndheXBvaW50cywgMC41KTtcbiAgICAgIHRoaXMuc3Bhd25EZWxpdmVyeUJ1cnN0KG1pZC54LCBtaWQueSk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KG1pZC54LCBtaWQueSAtIDI4LCAnQ2FuYWwgQ2xlYXJlZCEnLCAnIzJFN0Q2QicpO1xuICAgIH07XG5cbiAgICBjb25zdCBvblNlYXNvbkNoYW5nZWQgPSAoc2Vhc29uSWQ6IHN0cmluZykgPT4ge1xuICAgICAgY29uc3QgY2ZnID0gZ2V0U2Vhc29uQ29uZmlnKHNlYXNvbklkIGFzIGFueSk7XG4gICAgICB0aGlzLnNlYXNvblRpbnRSZWN0LnNldEZpbGxTdHlsZShjZmcudGludEhleCwgY2ZnLnRpbnRBbHBoYSk7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZWFzb24nLCB7IHZvbHVtZTogMC43MiB9KTtcbiAgICAgICAgdGhpcy50cmlnZ2VySW5rU3BsYXNoKGNmZy5uYW1lLCBjZmcuc3VidGl0bGUsIGNmZy53YXRlckNvbG9yKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgdGhpcy5zaW0ub24oJ2JhcmdlRGVsaXZlcmVkJywgb25EZWxpdmVyZWQpO1xuICAgIHRoaXMuc2ltLm9uKCdiYXJnZURpc3BhdGNoZWQnLCBvbkRpc3BhdGNoZWQpO1xuICAgIHRoaXMuc2ltLm9uKCdsb2NrQ3ljbGVkJywgb25Mb2NrQ3ljbGVkKTtcbiAgICB0aGlzLnNpbS5vbignYmFyZ2VGbG9vZERhbWFnZWQnLCBvbkZsb29kRGFtYWdlKTtcbiAgICB0aGlzLnNpbS5vbignY2FuYWxCbG9ja2VkJywgb25DYW5hbEJsb2NrZWQpO1xuICAgIHRoaXMuc2ltLm9uKCdkcmVkZ2VTdGFydGVkJywgb25EcmVkZ2VTdGFydGVkKTtcbiAgICB0aGlzLnNpbS5vbignZHJlZGdlQ29tcGxldGVkJywgb25EcmVkZ2VDb21wbGV0ZWQpO1xuICAgIHRoaXMuc2ltLm9uKCdzZWFzb25DaGFuZ2VkJywgb25TZWFzb25DaGFuZ2VkKTtcblxuICAgIHRoaXMuc2ltTGlzdGVuZXJzLnB1c2goXG4gICAgICAoKSA9PiB0aGlzLnNpbS5vZmYoJ2JhcmdlRGVsaXZlcmVkJywgb25EZWxpdmVyZWQpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdiYXJnZURpc3BhdGNoZWQnLCBvbkRpc3BhdGNoZWQpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdsb2NrQ3ljbGVkJywgb25Mb2NrQ3ljbGVkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignYmFyZ2VGbG9vZERhbWFnZWQnLCBvbkZsb29kRGFtYWdlKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignY2FuYWxCbG9ja2VkJywgb25DYW5hbEJsb2NrZWQpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdkcmVkZ2VTdGFydGVkJywgb25EcmVkZ2VTdGFydGVkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignZHJlZGdlQ29tcGxldGVkJywgb25EcmVkZ2VDb21wbGV0ZWQpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdzZWFzb25DaGFuZ2VkJywgb25TZWFzb25DaGFuZ2VkKVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkSnVuY3Rpb25NYXJrZXJzKCk6IHZvaWQge1xuICAgIGNvbnN0IGp1bmN0aW9uczogTm9kZUlkW10gPSBbJ3poZW5qaWFuZycsICd5YW5nemhvdScsICdodWFpeWluJ107XG4gICAgZm9yIChjb25zdCBqSWQgb2YganVuY3Rpb25zKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5zaW0ubm9kZXNbaklkXTtcbiAgICAgIHRoaXMuYWRkLmNpcmNsZShub2RlLngsIG5vZGUueSwgMTMsIDB4ZjRlZmU2LCAwLjkyKS5zZXRTdHJva2VTdHlsZSgyLjUsIDB4MmMzMDJlKS5zZXREZXB0aCg1KTtcbiAgICAgIHRoaXMuYWRkLmNpcmNsZShub2RlLngsIG5vZGUueSwgNSwgMHhkNGFmMzcsIDEpLnNldERlcHRoKDYpO1xuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLnRleHQobm9kZS54LCBub2RlLnkgKyAyMiwgbm9kZS5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMyQzMwMkUnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ0LDIzOSwyMzAsMC44MiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDYpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRQYWRkaWVzKCk6IHZvaWQge1xuICAgIGNvbnN0IHBhZGRpZXM6IE5vZGVJZFtdID0gWydzdXpob3UnLCAnaGFuZ3pob3UnXTtcbiAgICBmb3IgKGNvbnN0IHBJZCBvZiBwYWRkaWVzKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5zaW0ubm9kZXNbcElkXTtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcihub2RlLngsIG5vZGUueSkuc2V0RGVwdGgoMTApO1xuXG4gICAgICBjb25zdCBoYWxvID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCA2LCA1NiwgMHhkNGFmMzcsIDAuMTQpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgyLjUsIDB4MmU3ZDZiLCAwLjc1KTtcblxuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3JpY2VfcGFkZHknKS5zZXRTY2FsZSgwLjQ2KTtcblxuICAgICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCA0OCwgbm9kZS5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMxRTI0MjEnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ4LDI0MywyMzIsMC45MiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IGNkQmFyID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDY1LCA3MiwgNSwgMHgyZTdkNmIsIDAuOSkuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW2hhbG8sIHNwcml0ZSwgbmFtZVRleHQsIGNkQmFyXSk7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoXG4gICAgICAgIG5ldyBQaGFzZXIuR2VvbS5DaXJjbGUoMCwgMCwgNTgpLFxuICAgICAgICBQaGFzZXIuR2VvbS5DaXJjbGUuQ29udGFpbnNcbiAgICAgICk7XG4gICAgICBpZiAoY29udGFpbmVyLmlucHV0KSBjb250YWluZXIuaW5wdXQuY3Vyc29yID0gJ3BvaW50ZXInO1xuXG4gICAgICBjb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zaW0uYWN0aXZlQ29uY2VwdCkgcmV0dXJuO1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknLCB7IHZvbHVtZTogMC41NSB9KTtcbiAgICAgICAgY29uc3QgbmV4dCA9IHRoaXMuc2ltLnNlbGVjdGVkUGFkZHkgPT09IHBJZCA/IG51bGwgOiBwSWQ7XG4gICAgICAgIHRoaXMuc2ltLnNldFNlbGVjdGVkUGFkZHkobmV4dCk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5wYWRkeVZpc3VhbHMuc2V0KHBJZCwgeyBjb250YWluZXIsIHNwcml0ZSwgaGFsbywgY2RCYXIsIG5hbWVUZXh0IH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRDaXRpZXMoKTogdm9pZCB7XG4gICAgY29uc3QgY2l0aWVzOiBOb2RlSWRbXSA9IFsnamlhbmthbmcnLCAnY2h1emhvdScsICdydW56aG91J107XG4gICAgZm9yIChjb25zdCBjSWQgb2YgY2l0aWVzKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5zaW0ubm9kZXNbY0lkXTtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcihub2RlLngsIG5vZGUueSkuc2V0RGVwdGgoMTIpO1xuXG4gICAgICBjb25zdCBoYWxvID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCA0LCA2MiwgMHhjMDM5MmIsIDAuMTIpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGQ0YWYzNywgMC44NSk7XG5cbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIC00LCAnY2l0eV9mb3J0cmVzcycpLnNldFNjYWxlKDAuNDgpO1xuXG4gICAgICBjb25zdCBuYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIC02OCwgbm9kZS5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMxRTIyMjAnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ4LDI0MywyMzIsMC45NCknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIC8vIEdyYW5hcnkgYmFyIGJlbG93IGZvcnRyZXNzXG4gICAgICBjb25zdCBiYXJXID0gMTA0O1xuICAgICAgY29uc3QgYmFyQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIDUyLCBiYXJXLCAxNCwgMHgyMjI2MjQsIDAuOSlcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhkNGFmMzcpO1xuICAgICAgY29uc3QgYmFyRmlsbCA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoLWJhclcgLyAyICsgMiwgNTIsIGJhclcgLSA0LCAxMCwgMHgyZTdkNmIpXG4gICAgICAgIC5zZXRPcmlnaW4oMCwgMC41KTtcbiAgICAgIGNvbnN0IHBjdFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCA1MiwgJzc4JScsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI0ZGRjlFQycsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbaGFsbywgc3ByaXRlLCBuYW1lVGV4dCwgYmFyQmcsIGJhckZpbGwsIHBjdFRleHRdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZShcbiAgICAgICAgbmV3IFBoYXNlci5HZW9tLkNpcmNsZSgwLCAwLCA2OCksXG4gICAgICAgIFBoYXNlci5HZW9tLkNpcmNsZS5Db250YWluc1xuICAgICAgKTtcbiAgICAgIGlmIChjb250YWluZXIuaW5wdXQpIGNvbnRhaW5lci5pbnB1dC5jdXJzb3IgPSAncG9pbnRlcic7XG5cbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaG92ZXJlZENpdHkgPSBjSWQ7XG4gICAgICB9KTtcbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuaG92ZXJlZENpdHkgPT09IGNJZCkgdGhpcy5ob3ZlcmVkQ2l0eSA9IG51bGw7XG4gICAgICB9KTtcbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5hY3RpdmVDb25jZXB0KSByZXR1cm47XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgICAgY29uc3Qgb2sgPSB0aGlzLnNpbS5kaXNwYXRjaFRvQ2l0eShjSWQpO1xuICAgICAgICBpZiAob2spIHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICAgICAgc2NhbGVYOiAwLjU0LFxuICAgICAgICAgICAgc2NhbGVZOiAwLjU0LFxuICAgICAgICAgICAgZHVyYXRpb246IDk1LFxuICAgICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuY2l0eVZpc3VhbHMuc2V0KGNJZCwge1xuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgaGFsbyxcbiAgICAgICAgYmFyQmcsXG4gICAgICAgIGJhckZpbGwsXG4gICAgICAgIHBjdFRleHQsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZExvY2tzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgbG9jayBvZiBPYmplY3QudmFsdWVzKHRoaXMuc2ltLmxvY2tzKSkge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKGxvY2sueCwgbG9jay55KS5zZXREZXB0aCgxNCk7XG5cbiAgICAgIGNvbnN0IHB1bHNlUmluZyA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoMCwgMCwgMzQsIDB4ZDRhZjM3LCAwLjApXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGQ0YWYzNywgMC45KTtcblxuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsICdsb2NrX2dhdGUnKVxuICAgICAgICAuc2V0U2NhbGUoMC4yOClcbiAgICAgICAgLnNldFJvdGF0aW9uKGxvY2suYW5nbGUgKyBNYXRoLlBJIC8gMik7XG5cbiAgICAgIGNvbnN0IGJhZGdlQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIDI5LCA3NiwgMjAsIDB4MmU3ZDZiLCAwLjk1KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMS41LCAweGY0ZWZlNik7XG4gICAgICBjb25zdCBiYWRnZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAyOSwgJ09QRU4nLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNGRkY5RUMnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IHRpbWVyQmFyQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIDQyLCA2MiwgNSwgMHgyMjI2MjQsIDAuODUpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGNvbnN0IHRpbWVyQmFyRmlsbCA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoLTMwLCA0MiwgNjAsIDMsIDB4ZDRhZjM3KVxuICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtwdWxzZVJpbmcsIHNwcml0ZSwgYmFkZ2VCZywgYmFkZ2VUZXh0LCB0aW1lckJhckJnLCB0aW1lckJhckZpbGxdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZShcbiAgICAgICAgbmV3IFBoYXNlci5HZW9tLkNpcmNsZSgwLCA0LCA0MiksXG4gICAgICAgIFBoYXNlci5HZW9tLkNpcmNsZS5Db250YWluc1xuICAgICAgKTtcbiAgICAgIGlmIChjb250YWluZXIuaW5wdXQpIGNvbnRhaW5lci5pbnB1dC5jdXJzb3IgPSAncG9pbnRlcic7XG5cbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5hY3RpdmVDb25jZXB0KSByZXR1cm47XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgICAgdGhpcy5zaW0uY3ljbGVMb2NrKGxvY2suaWQpO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHNwcml0ZSxcbiAgICAgICAgICBzY2FsZVg6IDAuMzMsXG4gICAgICAgICAgc2NhbGVZOiAwLjMzLFxuICAgICAgICAgIGR1cmF0aW9uOiA5MCxcbiAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLmxvY2tWaXN1YWxzLnNldChsb2NrLmlkLCB7XG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBiYWRnZUJnLFxuICAgICAgICBiYWRnZVRleHQsXG4gICAgICAgIHRpbWVyQmFyQmcsXG4gICAgICAgIHRpbWVyQmFyRmlsbCxcbiAgICAgICAgcHVsc2VSaW5nLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFNpbHRPYnN0YWNsZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBlZGdlIG9mIE9iamVjdC52YWx1ZXModGhpcy5zaW0uZWRnZXMpKSB7XG4gICAgICBpZiAoIWVkZ2UuY2FuU2lsdCkgY29udGludWU7XG4gICAgICBjb25zdCBtaWQgPSBzYW1wbGVQb2x5bGluZShlZGdlLndheXBvaW50cywgMC41KTtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcihtaWQueCwgbWlkLnkpLnNldERlcHRoKDE1KS5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3NpbHRfYmxvY2thZ2UnKS5zZXRTY2FsZSgwLjMyKTtcbiAgICAgIGNvbnN0IGJhZGdlQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIDM0LCAxMTQsIDI0LCAweGMwMzkyYiwgMC45NilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhkNGFmMzcpO1xuICAgICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMzQsIGBEUkVER0UgXHUwMEI3ICR7RFJFREdFX0NPU1R9IEFnYCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjRkZGOUVDJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtzcHJpdGUsIGJhZGdlQmcsIGJhZGdlVGV4dF0pO1xuICAgICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKFxuICAgICAgICBuZXcgUGhhc2VyLkdlb20uQ2lyY2xlKDAsIDQsIDQ4KSxcbiAgICAgICAgUGhhc2VyLkdlb20uQ2lyY2xlLkNvbnRhaW5zXG4gICAgICApO1xuICAgICAgaWYgKGNvbnRhaW5lci5pbnB1dCkgY29udGFpbmVyLmlucHV0LmN1cnNvciA9ICdwb2ludGVyJztcblxuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2ltLmFjdGl2ZUNvbmNlcHQpIHJldHVybjtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgICB0aGlzLnNpbS5kcmVkZ2VDYW5hbChlZGdlLmlkKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLnNpbHRWaXN1YWxzLnNldChlZGdlLmlkLCB7IGNvbnRhaW5lciwgc3ByaXRlLCBiYWRnZUJnLCBiYWRnZVRleHQgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRyaWdnZXJJbmtTcGxhc2godGl0bGU6IHN0cmluZywgc3VidGl0bGU6IHN0cmluZywgYWNjZW50Q29sb3I6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3BsYXNoQWN0aXZlID0gdHJ1ZTtcbiAgICB0aGlzLnNwbGFzaFRpbWVyID0gMDtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgdGhpcy5zcGxhc2hCbG90cyA9IFtcbiAgICAgIHsgeDogdyAqIDAuNSwgeTogaCAqIDAuNSwgbWF4UjogTWF0aC5tYXgodywgaCkgKiAwLjUyLCBjb2xvcjogMHgyMjI2MjQsIGRlbGF5OiAwLjAgfSxcbiAgICAgIHsgeDogdyAqIDAuMywgeTogaCAqIDAuNDQsIG1heFI6IE1hdGgubWF4KHcsIGgpICogMC4zNiwgY29sb3I6IGFjY2VudENvbG9yLCBkZWxheTogMC4wNSB9LFxuICAgICAgeyB4OiB3ICogMC43MiwgeTogaCAqIDAuNTYsIG1heFI6IE1hdGgubWF4KHcsIGgpICogMC4zOCwgY29sb3I6IGFjY2VudENvbG9yLCBkZWxheTogMC4wOCB9LFxuICAgICAgeyB4OiB3ICogMC40OCwgeTogaCAqIDAuMzUsIG1heFI6IE1hdGgubWF4KHcsIGgpICogMC4yOCwgY29sb3I6IDB4M2I0NDQwLCBkZWxheTogMC4xIH0sXG4gICAgXTtcbiAgICB0aGlzLnNwbGFzaFRpdGxlVGV4dC5zZXRUZXh0KHRpdGxlKS5zZXRQb3NpdGlvbih3IC8gMiwgaCAvIDIgLSAxOCkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLnNwbGFzaFN1YlRleHQuc2V0VGV4dChzdWJ0aXRsZSkuc2V0UG9zaXRpb24odyAvIDIsIGggLyAyICsgMjgpLnNldFZpc2libGUodHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDgsMjQzLDIzMiwwLjkyKScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDQwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0LFxuICAgICAgeTogeSAtIDQyLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTQ1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkRlbGl2ZXJ5QnVyc3QoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IChNYXRoLlBJICogMiAqIGkpIC8gMTAgKyBNYXRoLnJhbmRvbSgpICogMC4yNTtcbiAgICAgIGNvbnN0IGRpc3QgPSAyNCArIE1hdGgucmFuZG9tKCkgKiAzNDtcbiAgICAgIGNvbnN0IGRvdCA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoeCwgeSwgNCArIE1hdGgucmFuZG9tKCkgKiAyLCBpICUgMiA9PT0gMCA/IDB4ZDRhZjM3IDogMHhjMDM5MmIsIDAuOTUpXG4gICAgICAgIC5zZXREZXB0aCgzOCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBkb3QsXG4gICAgICAgIHg6IHggKyBNYXRoLmNvcyhhbmcpICogZGlzdCxcbiAgICAgICAgeTogeSArIE1hdGguc2luKGFuZykgKiBkaXN0LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgc2NhbGU6IDAuMixcbiAgICAgICAgZHVyYXRpb246IDU4MCArIE1hdGgucmFuZG9tKCkgKiAyNDAsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBkb3QuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmFMYXlvdXQoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIFJlc2VydmUgc2FmZSB0b3AvYm90dG9tIG1hcmdpbnMgZm9yIEhVRCBiYXJzIHNvIGxhbmRtYXJrcyBuZXZlciBoaWRlIGJlaGluZCBIVURcbiAgICBjb25zdCB0b3BTYWZlID0gdmggPCA0NjAgPyA1MiA6IDc2O1xuICAgIGNvbnN0IGJvdHRvbVNhZmUgPSB2aCA8IDQ2MCA/IDYwIDogODg7XG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjQwLCB2dyAtIDI0KTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyMDAsIHZoIC0gdG9wU2FmZSAtIGJvdHRvbVNhZmUpO1xuXG4gICAgLy8gQ29yZSBtYXAgY29udGVudCBzcGFucyB4OiBbMTQ1Li4xMTM1XSAoOTkwcHgpLCB5OiBbOTAuLjY5MF0gKDYwMHB4KVxuICAgIGNvbnN0IGNvbnRlbnRXID0gMTA0MDtcbiAgICBjb25zdCBjb250ZW50SCA9IDYyMDtcbiAgICBjb25zdCB6b29tID0gTWF0aC5taW4oYXZhaWxXIC8gY29udGVudFcsIGF2YWlsSCAvIGNvbnRlbnRIKTtcblxuICAgIGNhbS5zZXRab29tKE1hdGgubWF4KDAuMzIsIE1hdGgubWluKDEuMzUsIHpvb20pKSk7XG4gICAgLy8gQ2VudGVyIHZlcnRpY2FsbHkgc2xpZ2h0bHkgb2Zmc2V0IHRvIGJhbGFuY2UgdG9wL2JvdHRvbSBIVURcbiAgICBjb25zdCB2ZXJ0aWNhbEJpYXMgPSAoYm90dG9tU2FmZSAtIHRvcFNhZmUpIC8gKDIgKiBNYXRoLm1heCgwLjMyLCB6b29tKSk7XG4gICAgY2FtLmNlbnRlck9uKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC8gMiArIHZlcnRpY2FsQmlhcyAqIDAuMzUpO1xuXG4gICAgaWYgKHRoaXMuc3BsYXNoVGl0bGVUZXh0KSB7XG4gICAgICB0aGlzLnNwbGFzaFRpdGxlVGV4dC5zZXRQb3NpdGlvbih2dyAvIDIsIHZoIC8gMiAtIDE4KTtcbiAgICAgIHRoaXMuc3BsYXNoU3ViVGV4dC5zZXRQb3NpdGlvbih2dyAvIDIsIHZoIC8gMiArIDI4KTtcbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4xLCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuXG4gICAgY29uc3Qgc2Vhc29uQ2ZnID0gZ2V0U2Vhc29uQ29uZmlnKHRoaXMuc2ltLnNlYXNvbik7XG4gICAgdGhpcy5mbG93UGhhc2UgPSAodGhpcy5mbG93UGhhc2UgKyBkdCAqIDQyICogc2Vhc29uQ2ZnLndhdGVyU3BlZWRNdWx0KSAlIDI4O1xuICAgIHRoaXMudHV0b3JpYWxQdWxzZSArPSBkdCAqIDQuMjtcblxuICAgIHRoaXMuZHJhd0NhbmFscyhzZWFzb25DZmcud2F0ZXJDb2xvciwgc2Vhc29uQ2ZnLmZvYW1BbHBoYSk7XG4gICAgdGhpcy5kcmF3Um91dGVQcmV2aWV3KCk7XG4gICAgdGhpcy5zeW5jQ2l0aWVzKCk7XG4gICAgdGhpcy5zeW5jUGFkZGllcygpO1xuICAgIHRoaXMuc3luY0xvY2tzKCk7XG4gICAgdGhpcy5zeW5jU2lsdCgpO1xuICAgIHRoaXMuc3luY0JhcmdlcygpO1xuICAgIHRoaXMudXBkYXRlU3BsYXNoKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NhbmFscyh3YXRlckNvbG9yOiBudW1iZXIsIGZvYW1BbHBoYTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuY2FuYWxHcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgT2JqZWN0LnZhbHVlcyh0aGlzLnNpbS5lZGdlcykpIHtcbiAgICAgIGNvbnN0IHB0cyA9IGVkZ2Uud2F5cG9pbnRzO1xuICAgICAgLy8gU3VtaS1lIGNoYXJjb2FsIG91dGVyIGVtYmFua21lbnRcbiAgICAgIGcubGluZVN0eWxlKDI0LCAweDJjMzAyZSwgMC4zNCk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8ocHRzWzBdLngsIHB0c1swXS55KTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSBnLmxpbmVUbyhwdHNbaV0ueCwgcHRzW2ldLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIE1haW4gY2FuYWwgd2F0ZXIgY2hhbm5lbFxuICAgICAgY29uc3QgY2hhbm5lbENvbG9yID0gZWRnZS5ibG9ja2VkID8gMHg4ZTc3NTcgOiB3YXRlckNvbG9yO1xuICAgICAgZy5saW5lU3R5bGUoMTcsIGNoYW5uZWxDb2xvciwgZWRnZS5ibG9ja2VkID8gMC43OCA6IDAuODQpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKHB0c1swXS54LCBwdHNbMF0ueSk7XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IHB0cy5sZW5ndGg7IGkrKykgZy5saW5lVG8ocHRzW2ldLngsIHB0c1tpXS55KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBTdWJ0bGUgaW5uZXIgc2hlZW5cbiAgICAgIGcubGluZVN0eWxlKDcsIDB4ZGNlYWU2LCBlZGdlLmJsb2NrZWQgPyAwLjEyIDogMC4yNCk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8ocHRzWzBdLngsIHB0c1swXS55KTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSBnLmxpbmVUbyhwdHNbaV0ueCwgcHRzW2ldLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIEFuaW1hdGVkIGN1cnJlbnQgZmxvdyByaXBwbGVzXG4gICAgICBpZiAoIWVkZ2UuYmxvY2tlZCkge1xuICAgICAgICBjb25zdCBudW1EYXNoZXMgPSBNYXRoLm1heCg0LCBNYXRoLmZsb29yKGVkZ2UubGVuZ3RoIC8gMjgpKTtcbiAgICAgICAgZy5saW5lU3R5bGUoMi4yLCAweGY3ZjVlZSwgZm9hbUFscGhhKTtcbiAgICAgICAgZm9yIChsZXQgZCA9IDA7IGQgPCBudW1EYXNoZXM7IGQrKykge1xuICAgICAgICAgIGNvbnN0IHQwID0gKChkICogMjggKyB0aGlzLmZsb3dQaGFzZSkgJSBlZGdlLmxlbmd0aCkgLyBlZGdlLmxlbmd0aDtcbiAgICAgICAgICBjb25zdCB0MSA9IE1hdGgubWluKDEsIHQwICsgMTAgLyBlZGdlLmxlbmd0aCk7XG4gICAgICAgICAgY29uc3QgcDAgPSBzYW1wbGVQb2x5bGluZShwdHMsIHQwKTtcbiAgICAgICAgICBjb25zdCBwMSA9IHNhbXBsZVBvbHlsaW5lKHB0cywgdDEpO1xuICAgICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgZy5tb3ZlVG8ocDAueCwgcDAueSk7XG4gICAgICAgICAgZy5saW5lVG8ocDEueCwgcDEueSk7XG4gICAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdSb3V0ZVByZXZpZXcoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucm91dGVQcmV2aWV3R3JhcGhpY3M7XG4gICAgZy5jbGVhcigpO1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAhdGhpcy5ob3ZlcmVkQ2l0eSkgcmV0dXJuO1xuICAgIGNvbnN0IHJvdXRlID0gdGhpcy5zaW0uZ2V0UHJldmlld1JvdXRlKHRoaXMuaG92ZXJlZENpdHkpO1xuICAgIGlmICghcm91dGUpIHJldHVybjtcblxuICAgIGcubGluZVN0eWxlKDUsIDB4ZDRhZjM3LCAwLjgyKTtcbiAgICBmb3IgKGNvbnN0IGVJZCBvZiByb3V0ZSkge1xuICAgICAgY29uc3QgcHRzID0gdGhpcy5zaW0uZWRnZXNbZUlkXS53YXlwb2ludHM7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8ocHRzWzBdLngsIHB0c1swXS55KTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSBnLmxpbmVUbyhwdHNbaV0ueCwgcHRzW2ldLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQ2l0aWVzKCk6IHZvaWQge1xuICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy50dXRvcmlhbFB1bHNlKTtcbiAgICBmb3IgKGNvbnN0IFtjSWQsIHZpc10gb2YgdGhpcy5jaXR5VmlzdWFscykge1xuICAgICAgY29uc3Qgbm9kZSA9IHRoaXMuc2ltLm5vZGVzW2NJZF07XG4gICAgICBjb25zdCBncmFuYXJ5ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBub2RlLmdyYW5hcnkgPz8gMCkpO1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5yb3VuZChncmFuYXJ5KTtcblxuICAgICAgY29uc3QgYmFySW5uZXJXID0gMTAwO1xuICAgICAgdmlzLmJhckZpbGwud2lkdGggPSBNYXRoLm1heCgxLCAoYmFySW5uZXJXICogZ3JhbmFyeSkgLyAxMDApO1xuICAgICAgdmlzLnBjdFRleHQuc2V0VGV4dChgJHtwY3R9JWApO1xuXG4gICAgICBsZXQgZmlsbENvbG9yID0gMHgyZTdkNmI7IC8vIGphZGVcbiAgICAgIGlmIChncmFuYXJ5IDwgMjgpIHtcbiAgICAgICAgZmlsbENvbG9yID0gMHhjMDM5MmI7IC8vIGNyaW1zb24gZGFuZ2VyXG4gICAgICB9IGVsc2UgaWYgKGdyYW5hcnkgPCA1NSkge1xuICAgICAgICBmaWxsQ29sb3IgPSAweGQ0YWYzNzsgLy8gZ29sZCBjYXV0aW9uXG4gICAgICB9XG4gICAgICB2aXMuYmFyRmlsbC5zZXRGaWxsU3R5bGUoZmlsbENvbG9yKTtcblxuICAgICAgY29uc3QgaXNUdXRvcmlhbFRhcmdldCA9XG4gICAgICAgIHRoaXMuc2ltLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMuc2ltLnR1dG9yaWFsU3RlcCA9PT0gMCAmJiBjSWQgPT09ICdqaWFua2FuZyc7XG4gICAgICBjb25zdCBpc1VyZ2VudCA9IGdyYW5hcnkgPCAzMCAmJiB0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICAgIGNvbnN0IGlzSG92ZXJlZCA9IHRoaXMuaG92ZXJlZENpdHkgPT09IGNJZDtcblxuICAgICAgaWYgKGlzVHV0b3JpYWxUYXJnZXQpIHtcbiAgICAgICAgdmlzLmhhbG8uc2V0U3Ryb2tlU3R5bGUoNCwgMHhjMDM5MmIsIDAuNjUgKyBwdWxzZSAqIDAuMzUpO1xuICAgICAgICB2aXMuaGFsby5zZXRTY2FsZSgxLjA0ICsgcHVsc2UgKiAwLjEyKTtcbiAgICAgIH0gZWxzZSBpZiAoaXNVcmdlbnQpIHtcbiAgICAgICAgdmlzLmhhbG8uc2V0U3Ryb2tlU3R5bGUoNCwgMHhjMDM5MmIsIDAuNTUgKyBwdWxzZSAqIDAuNDUpO1xuICAgICAgICB2aXMuaGFsby5zZXRTY2FsZSgxLjAgKyBwdWxzZSAqIDAuMDgpO1xuICAgICAgfSBlbHNlIGlmIChpc0hvdmVyZWQpIHtcbiAgICAgICAgdmlzLmhhbG8uc2V0U3Ryb2tlU3R5bGUoMy41LCAweGQ0YWYzNywgMSk7XG4gICAgICAgIHZpcy5oYWxvLnNldFNjYWxlKDEuMDYpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLmhhbG8uc2V0U3Ryb2tlU3R5bGUoMi41LCAweGQ0YWYzNywgMC42NSk7XG4gICAgICAgIHZpcy5oYWxvLnNldFNjYWxlKDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY1BhZGRpZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBbcElkLCB2aXNdIG9mIHRoaXMucGFkZHlWaXN1YWxzKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5zaW0ubm9kZXNbcElkXTtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSB0aGlzLnNpbS5zZWxlY3RlZFBhZGR5ID09PSBwSWQ7XG4gICAgICB2aXMuaGFsby5zZXRTdHJva2VTdHlsZShcbiAgICAgICAgaXNTZWxlY3RlZCA/IDQgOiAyLjUsXG4gICAgICAgIGlzU2VsZWN0ZWQgPyAweGMwMzkyYiA6IDB4MmU3ZDZiLFxuICAgICAgICBpc1NlbGVjdGVkID8gMSA6IDAuNzJcbiAgICAgICk7XG4gICAgICB2aXMuaGFsby5zZXRGaWxsU3R5bGUoaXNTZWxlY3RlZCA/IDB4YzAzOTJiIDogMHhkNGFmMzcsIGlzU2VsZWN0ZWQgPyAwLjIgOiAwLjEyKTtcblxuICAgICAgY29uc3QgY2QgPSBub2RlLmRpc3BhdGNoQ29vbGRvd24gPz8gMDtcbiAgICAgIGNvbnN0IHJlYWR5RnJhYyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIDEgLSBjZCAvIDEuNjUpKTtcbiAgICAgIHZpcy5jZEJhci53aWR0aCA9IDcyICogcmVhZHlGcmFjO1xuICAgICAgdmlzLmNkQmFyLnNldEZpbGxTdHlsZShyZWFkeUZyYWMgPj0gMC45OSA/IDB4MmU3ZDZiIDogMHhkNGFmMzcpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0xvY2tzKCk6IHZvaWQge1xuICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy50dXRvcmlhbFB1bHNlKTtcbiAgICBmb3IgKGNvbnN0IFtsb2NrSWQsIHZpc10gb2YgdGhpcy5sb2NrVmlzdWFscykge1xuICAgICAgY29uc3QgbG9jayA9IHRoaXMuc2ltLmxvY2tzW2xvY2tJZF07XG4gICAgICBpZiAobG9jay5tb2RlID09PSAnb3BlbicpIHtcbiAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4MmU3ZDZiLCAwLjk2KTtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KCdPUEVOJyk7XG4gICAgICAgIHZpcy50aW1lckJhckJnLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB2aXMudGltZXJCYXJGaWxsLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfSBlbHNlIGlmIChsb2NrLm1vZGUgPT09ICd0aW1lZCcpIHtcbiAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKGxvY2suaXNQYXNzYWJsZSA/IDB4YjU4OTE4IDogMHg3ZDVkMTIsIDAuOTYpO1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQobG9jay5pc1Bhc3NhYmxlID8gJ1RJTUVEIFx1MDBCNyBHTycgOiAnVElNRUQgXHUwMEI3IEZJTEwnKTtcbiAgICAgICAgdmlzLnRpbWVyQmFyQmcuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgdmlzLnRpbWVyQmFyRmlsbC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICBjb25zdCBmcmFjID0gbG9jay5jeWNsZVRpbWVyIC8gbG9jay5jeWNsZVBlcmlvZDtcbiAgICAgICAgdmlzLnRpbWVyQmFyRmlsbC53aWR0aCA9IE1hdGgubWF4KDIsIDYwICogKDEgLSBmcmFjKSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHhjMDM5MmIsIDAuOTYpO1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ0NMT1NFRCcpO1xuICAgICAgICB2aXMudGltZXJCYXJCZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgdmlzLnRpbWVyQmFyRmlsbC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgaXNUdXRvcmlhbFRhcmdldCA9XG4gICAgICAgIHRoaXMuc2ltLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMuc2ltLnR1dG9yaWFsU3RlcCA9PT0gMSAmJiBsb2NrSWQgPT09ICdsb2NrX3dlc3QnO1xuICAgICAgY29uc3QgaXNTdW1tZXJXYXJuaW5nID1cbiAgICAgICAgdGhpcy5zaW0uc2Vhc29uID09PSAnc3VtbWVyJyAmJiBsb2NrLm1vZGUgPT09ICdvcGVuJyAmJiB0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJztcblxuICAgICAgaWYgKGlzVHV0b3JpYWxUYXJnZXQgfHwgaXNTdW1tZXJXYXJuaW5nKSB7XG4gICAgICAgIHZpcy5wdWxzZVJpbmcuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgdmlzLnB1bHNlUmluZy5zZXRTdHJva2VTdHlsZSgzLjUsIGlzU3VtbWVyV2FybmluZyA/IDB4YzAzOTJiIDogMHhkNGFmMzcsIDAuNSArIHB1bHNlICogMC41KTtcbiAgICAgICAgdmlzLnB1bHNlUmluZy5zZXRTY2FsZSgwLjk2ICsgcHVsc2UgKiAwLjE2KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5wdWxzZVJpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jU2lsdCgpOiB2b2lkIHtcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMudHV0b3JpYWxQdWxzZSAqIDEuNCk7XG4gICAgZm9yIChjb25zdCBbZWRnZUlkLCB2aXNdIG9mIHRoaXMuc2lsdFZpc3VhbHMpIHtcbiAgICAgIGNvbnN0IGVkZ2UgPSB0aGlzLnNpbS5lZGdlc1tlZGdlSWRdO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRWaXNpYmxlKGVkZ2UuYmxvY2tlZCk7XG4gICAgICBpZiAoIWVkZ2UuYmxvY2tlZCkgY29udGludWU7XG4gICAgICBpZiAoZWRnZS5kcmVkZ2luZ1Byb2dyZXNzID4gMCkge1xuICAgICAgICB2aXMuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHgyZTdkNmIsIDAuOTYpO1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoYERSRURHSU5HICR7TWF0aC5yb3VuZChlZGdlLmRyZWRnaW5nUHJvZ3Jlc3MgKiAxMDApfSVgKTtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRBbHBoYSgxIC0gZWRnZS5kcmVkZ2luZ1Byb2dyZXNzICogMC42KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5iYWRnZUJnLnNldEZpbGxTdHlsZSgweGMwMzkyYiwgMC45Nik7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dChgRFJFREdFIFx1MDBCNyAke0RSRURHRV9DT1NUfSBBZ2ApO1xuICAgICAgICB2aXMuc3ByaXRlLnNldEFscGhhKDEpO1xuICAgICAgICB2aXMuYmFkZ2VCZy5zZXRTY2FsZSgxICsgcHVsc2UgKiAwLjA2KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNCYXJnZXMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgZm9yIChjb25zdCBiYXJnZSBvZiB0aGlzLnNpbS5iYXJnZXMpIHtcbiAgICAgIGFjdGl2ZUlkcy5hZGQoYmFyZ2UuaWQpO1xuICAgICAgbGV0IHZpcyA9IHRoaXMuYmFyZ2VWaXN1YWxzLmdldChiYXJnZS5pZCk7XG4gICAgICBpZiAoIXZpcykge1xuICAgICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoYmFyZ2UueCwgYmFyZ2UueSkuc2V0RGVwdGgoMjApO1xuICAgICAgICBjb25zdCB3YWtlID0gdGhpcy5hZGQuZWxsaXBzZSgtMTIsIDAsIDI2LCAxMCwgMHhmN2Y1ZWUsIDAuNDIpO1xuICAgICAgICBjb25zdCBrZXkgPSBiYXJnZS50eXBlID09PSAnbGlnaHQnID8gJ2JhcmdlX2xpZ2h0JyA6ICdiYXJnZV9oZWF2eSc7XG4gICAgICAgIGNvbnN0IHNjYWxlID0gYmFyZ2UudHlwZSA9PT0gJ2xpZ2h0JyA/IDAuMjQgOiAwLjI5O1xuICAgICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCBrZXkpLnNldFNjYWxlKHNjYWxlKTtcbiAgICAgICAgY29uc3Qgd2FybkRvdCA9IHRoaXMuYWRkXG4gICAgICAgICAgLmNpcmNsZSgwLCAtMTgsIDYsIDB4YzAzOTJiLCAxKVxuICAgICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIDB4ZmNmN2VjKVxuICAgICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgY29udGFpbmVyLmFkZChbd2FrZSwgc3ByaXRlLCB3YXJuRG90XSk7XG4gICAgICAgIHZpcyA9IHsgY29udGFpbmVyLCBzcHJpdGUsIHdha2UsIHdhcm5Eb3QgfTtcbiAgICAgICAgdGhpcy5iYXJnZVZpc3VhbHMuc2V0KGJhcmdlLmlkLCB2aXMpO1xuICAgICAgfVxuXG4gICAgICB2aXMuY29udGFpbmVyLnNldFBvc2l0aW9uKGJhcmdlLngsIGJhcmdlLnkpO1xuICAgICAgdmlzLnNwcml0ZS5zZXRSb3RhdGlvbihiYXJnZS5hbmdsZSk7XG4gICAgICB2aXMud2FrZS5zZXRSb3RhdGlvbihiYXJnZS5hbmdsZSk7XG4gICAgICB2aXMud2FrZS5zZXRWaXNpYmxlKCFiYXJnZS53YWl0aW5nQXRMb2NrKTtcbiAgICAgIHZpcy53YXJuRG90LnNldFZpc2libGUoYmFyZ2UuZmxvb2REYW1hZ2VkIHx8IGJhcmdlLndhaXRpbmdBdExvY2sgIT09IG51bGwpO1xuICAgICAgdmlzLndhcm5Eb3Quc2V0RmlsbFN0eWxlKGJhcmdlLmZsb29kRGFtYWdlZCA/IDB4YzAzOTJiIDogMHhkNGFmMzcpO1xuICAgIH1cblxuICAgIC8vIENsZWFudXAgcmVtb3ZlZCBiYXJnZXNcbiAgICBmb3IgKGNvbnN0IFtpZCwgdmlzXSBvZiB0aGlzLmJhcmdlVmlzdWFscykge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICB2aXMuY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5iYXJnZVZpc3VhbHMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVNwbGFzaChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNwbGFzaEFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMuc3BsYXNoVGltZXIgKz0gZHQ7XG4gICAgY29uc3QgcHJvZ3Jlc3MgPSB0aGlzLnNwbGFzaFRpbWVyIC8gdGhpcy5zcGxhc2hEdXJhdGlvbjtcblxuICAgIGNvbnN0IGcgPSB0aGlzLnNwbGFzaEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIGlmIChwcm9ncmVzcyA+PSAxKSB7XG4gICAgICB0aGlzLnNwbGFzaEFjdGl2ZSA9IGZhbHNlO1xuICAgICAgdGhpcy5zcGxhc2hUaXRsZVRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnNwbGFzaFN1YlRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gRmFkZSBpbiBmYXN0ICgwLi4wLjI1KSwgaG9sZCBicmllZmx5ICgwLjI1Li4wLjU1KSwgd2FzaCBvdXQgc21vb3RobHkgKDAuNTUuLjEuMClcbiAgICBjb25zdCBhbHBoYSA9XG4gICAgICBwcm9ncmVzcyA8IDAuMjJcbiAgICAgICAgPyBwcm9ncmVzcyAvIDAuMjJcbiAgICAgICAgOiBwcm9ncmVzcyA8IDAuNTZcbiAgICAgICAgICA/IDFcbiAgICAgICAgICA6IE1hdGgubWF4KDAsIDEgLSAocHJvZ3Jlc3MgLSAwLjU2KSAvIDAuNDQpO1xuXG4gICAgZm9yIChjb25zdCBibG90IG9mIHRoaXMuc3BsYXNoQmxvdHMpIHtcbiAgICAgIGNvbnN0IGxvY2FsUCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIChwcm9ncmVzcyAtIGJsb3QuZGVsYXkpIC8gMC41KSk7XG4gICAgICBjb25zdCBlYXNlZCA9IDEgLSBNYXRoLnBvdygxIC0gbG9jYWxQLCAzKTtcbiAgICAgIGNvbnN0IHIgPSBibG90Lm1heFIgKiBlYXNlZDtcbiAgICAgIGlmIChyID4gMikge1xuICAgICAgICBnLmZpbGxTdHlsZShibG90LmNvbG9yLCBhbHBoYSAqIDAuNDYpO1xuICAgICAgICBnLmZpbGxDaXJjbGUoYmxvdC54LCBibG90LnksIHIpO1xuICAgICAgICBnLmZpbGxTdHlsZShibG90LmNvbG9yLCBhbHBoYSAqIDAuMjQpO1xuICAgICAgICBnLmZpbGxDaXJjbGUoYmxvdC54ICsgMjQsIGJsb3QueSAtIDE2LCByICogMC43OCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zcGxhc2hUaXRsZVRleHQuc2V0QWxwaGEoYWxwaGEpO1xuICAgIHRoaXMuc3BsYXNoU3ViVGV4dC5zZXRBbHBoYShhbHBoYSk7XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDb25jZXB0Q2FyZCwgQ29uY2VwdElkLCBHbG9zc2FyeUVudHJ5IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IEFycmF5PHtcbiAgdGl0bGU6IHN0cmluZztcbiAgZGVza3RvcFRleHQ6IHN0cmluZztcbiAgdG91Y2hUZXh0OiBzdHJpbmc7XG59PiA9IFtcbiAge1xuICAgIHRpdGxlOiAnU3RlcCAxIG9mIDMgXHUwMEI3IERpc3BhdGNoIEdyYWluJyxcbiAgICBkZXNrdG9wVGV4dDpcbiAgICAgICdDbGljayBKaWFua2FuZyBDaXRhZGVsICh0b3AtbGVmdCBmb3J0cmVzcykgdG8gc2VuZCB5b3VyIGZpcnN0IExpZ2h0IFNraWZmIGxvYWRlZCB3aXRoIHJpY2UgZnJvbSBTdXpob3UgUGFkZGllcy4nLFxuICAgIHRvdWNoVGV4dDpcbiAgICAgICdUYXAgSmlhbmthbmcgQ2l0YWRlbCAodG9wLWxlZnQgZm9ydHJlc3MpIHRvIHNlbmQgeW91ciBmaXJzdCBMaWdodCBTa2lmZiBsb2FkZWQgd2l0aCByaWNlIGZyb20gU3V6aG91IFBhZGRpZXMuJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnU3RlcCAyIG9mIDMgXHUwMEI3IFNjaGVkdWxlIGEgTG9jayBHYXRlJyxcbiAgICBkZXNrdG9wVGV4dDpcbiAgICAgICdDbGljayB0aGUgV2VzdCBMb2NrIEdhdGUgb24gdGhlIGNhbmFsIHRvIGN5Y2xlIGl0cyBtb2RlIChPcGVuIC0+IFRpbWVkIEN5Y2xlIC0+IENsb3NlZCkuIFRpbWVkIEN5Y2xlIHNhZmVseSByZWd1bGF0ZXMgd2F0ZXIgbGV2ZWxzIScsXG4gICAgdG91Y2hUZXh0OlxuICAgICAgJ1RhcCB0aGUgV2VzdCBMb2NrIEdhdGUgb24gdGhlIGNhbmFsIHRvIGN5Y2xlIGl0cyBtb2RlIChPcGVuIC0+IFRpbWVkIEN5Y2xlIC0+IENsb3NlZCkuIFRpbWVkIEN5Y2xlIHNhZmVseSByZWd1bGF0ZXMgd2F0ZXIgbGV2ZWxzIScsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1N0ZXAgMyBvZiAzIFx1MDBCNyBDb21wbGV0ZSBEZWxpdmVyeScsXG4gICAgZGVza3RvcFRleHQ6XG4gICAgICAnV2F0Y2ggeW91ciBiYXJnZSByZWFjaCB0aGUgY2l0YWRlbCEgRGVsaXZlcmllcyByZWZpbGwgY2l0eSBncmFuYXJpZXMgYW5kIGVhcm4gU2lsdmVyIFJlc2VydmVzIGZvciBmdXR1cmUgc2hpcG1lbnRzIGFuZCBlbWVyZ2VuY3kgZHJlZGdpbmcuJyxcbiAgICB0b3VjaFRleHQ6XG4gICAgICAnV2F0Y2ggeW91ciBiYXJnZSByZWFjaCB0aGUgY2l0YWRlbCEgRGVsaXZlcmllcyByZWZpbGwgY2l0eSBncmFuYXJpZXMgYW5kIGVhcm4gU2lsdmVyIFJlc2VydmVzIGZvciBmdXR1cmUgc2hpcG1lbnRzIGFuZCBlbWVyZ2VuY3kgZHJlZGdpbmcuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUX0NBUkRTOiBSZWNvcmQ8Q29uY2VwdElkLCBDb25jZXB0Q2FyZD4gPSB7XG4gIGJhcmdlX3Rvbm5hZ2U6IHtcbiAgICBpZDogJ2JhcmdlX3Rvbm5hZ2UnLFxuICAgIGtpY2tlcjogJ1N1cHBseS1DaGFpbiBDb25jZXB0IFx1MDBCNyBUb25uYWdlJyxcbiAgICB0aXRsZTogJ0JhcmdlIFRvbm5hZ2U6IFNwZWVkIHZzLiBDYXBhY2l0eScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUb25uYWdlIG1lYXN1cmVzIGhvdyBtdWNoIGNhcmdvIHdlaWdodCBhIHZlc3NlbCBjYW4gY2Fycnkgc2FmZWx5LicsXG4gICAgYm9keTogJ0xpZ2h0IFN3aWZ0IFNraWZmcyBjYXJyeSBsZXNzIHJpY2UgKCsyMiUpIGJ1dCB0cmF2ZWwgZmFzdCBhbmQgZmxvYXQgaGlnaCBpbiBzaGFsbG93IGNhbmFscy4gSGVhdnkgR3JhaW4gQmFyZ2VzIGNhcnJ5IHR3aWNlIHRoZSBncmFpbiAoKzQ1JSkgYW5kIGVhcm4gbW9yZSBTaWx2ZXIsIGJ1dCBtb3ZlIHNsb3dlciBhbmQgbmVlZCBkZWVwZXIsIGNhbG1lciB3YXRlci4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdNb2Rlcm4gbG9naXN0aWNzIGJhbGFuY2VzIHRoZSBzYW1lIHRyYWRlLW9mZjogZXhwcmVzcyBkZWxpdmVyeSB2YW5zIG1vdmUgc21hbGwgcGFja2FnZXMgcXVpY2tseSwgd2hpbGUgZ2lhbnQgY29udGFpbmVyIHNoaXBzIGNhcnJ5IG1hc3NpdmUgbG9hZHMgc2xvd2x5IGF0IGxvd2VyIGNvc3QgcGVyIGl0ZW0uJyxcbiAgfSxcbiAgbG9ja19nYXRlczoge1xuICAgIGlkOiAnbG9ja19nYXRlcycsXG4gICAga2lja2VyOiAnSHlkcmF1bGljIEVuZ2luZWVyaW5nIFx1MDBCNyBMb2NrIEdhdGVzJyxcbiAgICB0aXRsZTogJ0hvdyBDYW5hbCBMb2NrIEdhdGVzIFdvcmsnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBMb2NrIEdhdGUgaXMgYSBnYXRlZCB3YXRlciBjaGFtYmVyIHRoYXQgcmFpc2VzIG9yIGxvd2VycyBib2F0cyBiZXR3ZWVuIGRpZmZlcmVudCByaXZlciBoZWlnaHRzLicsXG4gICAgYm9keTogJ09wZW4gZ2F0ZXMgbGV0IGJhcmdlcyBwYXNzIGluc3RhbnRseSBpbiBjYWxtIHdlYXRoZXIuIFRpbWVkIEN5Y2xlIGdhdGVzIGJyaWVmbHkgcGF1c2UgYmFyZ2VzIHRvIGVxdWFsaXplIHdhdGVyIHByZXNzdXJlXHUyMDE0a2VlcGluZyBIZWF2eSBCYXJnZXMgc2FmZSBkdXJpbmcgZmxvb2RzLiBDbG9zZWQgZ2F0ZXMgaGFsdCB0cmFmZmljIGNvbXBsZXRlbHkuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnVGhlIFNvbmctZXJhIEdyYW5kIENhbmFsIHBpb25lZXJlZCBkb3VibGUtZ2F0ZSBwb3VuZCBsb2NrcyEgVG9kYXksIHRoZSBQYW5hbWEgQ2FuYWwgYW5kIEVyaWUgQ2FuYWwgdXNlIHRoZSBleGFjdCBzYW1lIHdhdGVyLWVsZXZhdG9yIHByaW5jaXBsZSB0byBsaWZ0IHNoaXBzIG92ZXIgaGlsbHMuJyxcbiAgfSxcbiAgZmxvb2Rfc3VyZ2U6IHtcbiAgICBpZDogJ2Zsb29kX3N1cmdlJyxcbiAgICBraWNrZXI6ICdTZWFzb25hbCBXZWF0aGVyIFx1MDBCNyBGbG9vZCBNYW5hZ2VtZW50JyxcbiAgICB0aXRsZTogJ1N1bW1lciBNb25zb29uIEZsb29kIFN1cmdlJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgRmxvb2QgU3VyZ2Ugb2NjdXJzIHdoZW4gaGVhdnkgc2Vhc29uYWwgcmFpbnMgc3dlbGwgcml2ZXJzLCBjcmVhdGluZyBmYXN0LCB0dXJidWxlbnQgY3VycmVudHMuJyxcbiAgICBib2R5OiAnU3dpdGNoIHlvdXIgTG9jayBHYXRlcyB0byBUSU1FRCBDWUNMRSBkdXJpbmcgU3VtbWVyIEZsb29kISBJZiBhIEhlYXZ5IEdyYWluIEJhcmdlIGVudGVycyBhIHdpZGUtb3BlbiBsb2NrIGR1cmluZyBhIGZsb29kIHN1cmdlLCBydXNoaW5nIHdhdGVyIGRhbWFnZXMgaXRzIGh1bGwgYW5kIHNsb3dzIGl0cyBkZWxpdmVyeS4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdSaXZlciBlbmdpbmVlcnMgdG9kYXkgbW9uaXRvciByYWluZmFsbCBnYXVnZXMgYW5kIGFkanVzdCBmbG9vZGdhdGVzIGFuZCBzcGlsbHdheXMgaW4gYWR2YW5jZSBzbyBjYXJnbyBzaGlwcyBhbmQgcml2ZXJzaWRlIHRvd25zIHN0YXkgcHJvdGVjdGVkIGR1cmluZyBzdG9ybXMuJyxcbiAgfSxcbiAgZW1lcmdlbmN5X2RyZWRnaW5nOiB7XG4gICAgaWQ6ICdlbWVyZ2VuY3lfZHJlZGdpbmcnLFxuICAgIGtpY2tlcjogJ0NvbnRpbmdlbmN5IEJ1ZGdldGluZyBcdTAwQjcgRHJlZGdpbmcnLFxuICAgIHRpdGxlOiAnQ2FuYWwgQmxvY2thZ2UgJiBFbWVyZ2VuY3kgRHJlZGdpbmcnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnRHJlZGdpbmcgbWVhbnMgc2Nvb3BpbmcgbXVkLCBzaWx0LCBhbmQgZHJpZnR3b29kIG9mZiBhIGNhbmFsIGJlZCBzbyBib2F0cyBjYW4gcGFzcyBhZ2Fpbi4nLFxuICAgIGJvZHk6ICdBIGNhbmFsIHNlZ21lbnQgaXMgYmxvY2tlZCEgWW91IGZhY2UgYSBjbGFzc2ljIGJ1ZGdldCB0cmFkZS1vZmY6IHNwZW5kIDQwIFNpbHZlciBSZXNlcnZlcyB0byBkcmVkZ2UgdGhlIGRpcmVjdCBjYW5hbCBpbW1lZGlhdGVseSwgb3Igc2F2ZSB5b3VyIFNpbHZlciBhbmQgbGV0IGJhcmdlcyB0YWtlIHRoZSBsb25nZXIgSHVhaXlpbiBDcm9zc2luZyBieXBhc3MuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnS2VlcGluZyBhbiBlbWVyZ2VuY3kgcmVzZXJ2ZSBmdW5kXHUyMDE0Zm9yIHBvcnRzLCBjaXRpZXMsIG9yIGZhbWlseSBidWRnZXRzXHUyMDE0bGV0cyB5b3Ugc29sdmUgc3VkZGVuIGRpc3J1cHRpb25zIHF1aWNrbHkgaW5zdGVhZCBvZiBmYWNpbmcgY29zdGx5IGRlbGF5cy4nLFxuICB9LFxuICBsb3dfd2F0ZXJfYm90dGxlbmVja3M6IHtcbiAgICBpZDogJ2xvd193YXRlcl9ib3R0bGVuZWNrcycsXG4gICAga2lja2VyOiAnT3BlcmF0aW9ucyBQbGFubmluZyBcdTAwQjcgRHJhZnQgJiBCb3R0bGVuZWNrcycsXG4gICAgdGl0bGU6ICdBdXR1bW4gTG93IFdhdGVyICYgQm90dGxlbmVja3MnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnRHJhZnQgaXMgaG93IGRlZXAgYSBib2F0IGh1bGwgc2l0cyBiZWxvdyB0aGUgd2F0ZXJsaW5lLiBBIEJvdHRsZW5lY2sgaXMgYSBuYXJyb3cgcG9pbnQgdGhhdCBzbG93cyBkb3duIHRoZSB3aG9sZSBzdXBwbHkgbGluZS4nLFxuICAgIGJvZHk6ICdJbiBBdXR1bW4sIHJpdmVyIGxldmVscyBkcm9wLiBIZWF2eSBCYXJnZXMgaGF2ZSBhIGRlZXAgZHJhZnQgYW5kIHNjcmFwZSBzbG93bHkgdGhyb3VnaCBzaGFsbG93IGNhbmFscy4gRGlzcGF0Y2ggTGlnaHQgU3dpZnQgU2tpZmZzIGZvciB1cmdlbnQgY2l0aWVzLCBhbmQga2VlcCBsb2NrIHF1ZXVlcyBjbGVhciB0byBhdm9pZCBib3R0bGVuZWNrcyEnLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdEdXJpbmcgZHJvdWdodHMgb24gdGhlIE1pc3Npc3NpcHBpIG9yIFJoaW5lIHJpdmVycywgc2hpcHBpbmcgY29tcGFuaWVzIGxvYWQgYmFyZ2VzIGxpZ2h0ZXIgc28gdGhleSBmbG9hdCBoaWdoZXIgYW5kIGF2b2lkIGdldHRpbmcgc3R1Y2sgb24gc2FuZGJhcnMuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9FTlRSSUVTOiBHbG9zc2FyeUVudHJ5W10gPSBbXG4gIHtcbiAgICB0ZXJtOiAnR3JhbmFyeScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBIGZvcnRpZmllZCBzdG9yZWhvdXNlIGZvciBncmFpbi4gRWFjaCBub3J0aGVybiBZYW5ndHplIGNpdHkgcmVsaWVzIG9uIGl0cyBncmFuYXJ5IG1ldGVyXHUyMDE0aWYgYW55IGRyb3BzIHRvIDAlLCB0aGUgZGVmZW5zZSBsaW5lIGZhaWxzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnVG9ubmFnZScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgY2FyZ28gY2FwYWNpdHkgb2YgYSB2ZXNzZWwuIEhpZ2hlciB0b25uYWdlIGRlbGl2ZXJzIG1vcmUgcmljZSBwZXIgdHJpcCBidXQgcmVxdWlyZXMgZGVlcGVyIHdhdGVyIGFuZCBjYWxtZXIgY3VycmVudHMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdMb2NrIEdhdGUnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBnYXRlZCBjYW5hbCBjaGFtYmVyIGFjdGluZyBsaWtlIGEgd2F0ZXIgZWxldmF0b3IuIE9wZW4gPSBpbnN0YW50IHBhc3M7IFRpbWVkIEN5Y2xlID0gc2FmZSBmbG9vZCByZWd1bGF0aW9uOyBDbG9zZWQgPSBoYWx0IHRyYWZmaWMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdTaWx0YXRpb24nLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnTXVkLCBzYW5kLCBhbmQgZGVicmlzIGNhcnJpZWQgYnkgcml2ZXIgY3VycmVudHMgdGhhdCBzZXR0bGUgb24gdGhlIGNhbmFsIGZsb29yIGFuZCBjYW4gYmxvY2sgcGFzc2luZyBiYXJnZXMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdEcmVkZ2luZycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdDbGVhcmluZyBzZXR0bGVkIHNpbHQgYW5kIGZsb29kIGRlYnJpcyBmcm9tIGEgY2FuYWwgYmVkLiBDb3N0cyA0MCBTaWx2ZXIgUmVzZXJ2ZXMgdG8gcXVpY2tseSByZXN0b3JlIGEgYmxvY2tlZCByb3V0ZS4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0RyYWZ0JyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0hvdyBkZWVwIGEgYmFyZ2UgaHVsbCBzaW5rcyBiZW5lYXRoIHRoZSB3YXRlciBzdXJmYWNlLiBMaWdodCBTa2lmZnMgaGF2ZSBhIHNoYWxsb3cgZHJhZnQgYW5kIHN0YXkgZmFzdCBpbiBBdXR1bW4gTG93IFdhdGVyLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnQm90dGxlbmVjaycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBIGNob2tlcG9pbnRcdTIwMTRzdWNoIGFzIGEgY2xvc2VkIGxvY2sgb3IgYmxvY2tlZCBjYW5hbFx1MjAxNHdoZXJlIHRyYWZmaWMgYmFja3MgdXAgYW5kIHNsb3dzIGRlbGl2ZXJpZXMgYWNyb3NzIHRoZSBlbnRpcmUgbmV0d29yay4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0NvbnRpbmdlbmN5IEJ1ZGdldCcsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdTaWx2ZXIgUmVzZXJ2ZXMga2VwdCBvbiBoYW5kIGZvciB1bmV4cGVjdGVkIGVtZXJnZW5jaWVzIGxpa2Ugc3VkZGVuIGZsb29kIHNpbHRhdGlvbiwgcmF0aGVyIHRoYW4gc3BlbmRpbmcgZXZlcnkgY29pbiBpbW1lZGlhdGVseS4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgQ2FuYWxTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBnZXRTZWFzb25Db25maWcgfSBmcm9tICcuLi9kYXRhL21hcERhdGEnO1xuaW1wb3J0IHtcbiAgQ09OQ0VQVF9DQVJEUyxcbiAgR0xPU1NBUllfRU5UUklFUyxcbiAgVFVUT1JJQUxfU1RFUFMsXG59IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uRGF0YSc7XG5pbXBvcnQgeyBDb25jZXB0SWQsIFNhdmVkUHJvZmlsZSB9IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgUFJPRklMRV9LRVkgPSAneWFuZ3R6ZV9ncmFpbl9mbGVldF9wcm9maWxlJztcbmNvbnN0IERFRkFVTFRfUFJPRklMRTogU2F2ZWRQcm9maWxlID0ge1xuICBzY2hlbWFWZXJzaW9uOiAxLFxuICBiZXN0U2NvcmU6IDAsXG4gIGNhbXBhaWduc1dvbjogMCxcbn07XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSByZWFkb25seSBzaW06IENhbmFsU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSByZWFkb25seSBhdWRpbzogR2FtZUF1ZGlvO1xuICBwcml2YXRlIHByb2ZpbGU6IFNhdmVkUHJvZmlsZSA9IHsgLi4uREVGQVVMVF9QUk9GSUxFIH07XG4gIHByaXZhdGUgdG9hc3RUaW1lb3V0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpc1RvdWNoRGV2aWNlOiBib29sZWFuO1xuXG4gIC8vIERPTSBlbGVtZW50c1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdWlMYXllcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3RhcnQ6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGNoa1R1dG9yaWFsOiBIVE1MSW5wdXRFbGVtZW50O1xuICBwcml2YXRlIHRpdGxlQmVzdFJlY29yZDogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBodWRTZWFzb246IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZEZsb3c6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZFNpbHZlcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkRGVsaXZlcmllczogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3BlZWQ6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blBhdXNlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5HbG9zc2FyeTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0dXRvcmlhbEJhbm5lcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdHV0b3JpYWxTdGVwTGFiZWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHR1dG9yaWFsU3RlcFRleHQ6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0blNraXBUdXRvcmlhbDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBzdGF0dXNUb2FzdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQmFyZ2VMaWdodDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQmFyZ2VIZWF2eTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZGlzcGF0Y2hIaW50OiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGNvbmNlcHRNb2RhbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY29uY2VwdEtpY2tlcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY29uY2VwdFRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjb25jZXB0RGVmaW5pdGlvbjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY29uY2VwdEJvZHk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNvbmNlcHRSZWFsd29ybGQ6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0bkNvbmNlcHRPazogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBnbG9zc2FyeU1vZGFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnbG9zc2FyeUxpc3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0bkdsb3NzYXJ5Q2xvc2U6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkdsb3NzYXJ5UmVzdW1lOiBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGdhbWVvdmVyTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyS2lja2VyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3ZlclRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3ZlckJvZHk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN1bW1hcnlTY29yZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc3VtbWFyeURlbGl2ZXJpZXM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN1bW1hcnlTaWx2ZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN1bW1hcnlEYXlzOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3ZlclJlZmxlY3Rpb246IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0blBsYXlBZ2FpbjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB3YXNQYXVzZWRCZWZvcmVHbG9zc2FyeSA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogQ2FuYWxTaW11bGF0aW9uLCBhdWRpbzogR2FtZUF1ZGlvKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMuaXNUb3VjaERldmljZSA9XG4gICAgICB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJlxuICAgICAgd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLnVpTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktbGF5ZXInKSE7XG4gICAgdGhpcy5idG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtY2FtcGFpZ24nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmNoa1R1dG9yaWFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Noay10dXRvcmlhbCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gICAgdGhpcy50aXRsZUJlc3RSZWNvcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtYmVzdC1yZWNvcmQnKSE7XG5cbiAgICB0aGlzLmh1ZFNlYXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2Vhc29uJykhO1xuICAgIHRoaXMuaHVkRmxvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZmxvdycpITtcbiAgICB0aGlzLmh1ZFNpbHZlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2lsdmVyJykhO1xuICAgIHRoaXMuaHVkRGVsaXZlcmllcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGVsaXZlcmllcycpITtcbiAgICB0aGlzLmJ0blNwZWVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuUGF1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5HbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMudHV0b3JpYWxCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtYmFubmVyJykhO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtc3RlcC1sYWJlbCcpITtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtc3RlcC10ZXh0JykhO1xuICAgIHRoaXMuYnRuU2tpcFR1dG9yaWFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1za2lwLXR1dG9yaWFsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLnN0YXR1c1RvYXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXR1cy10b2FzdCcpITtcbiAgICB0aGlzLmJ0bkJhcmdlTGlnaHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWJhcmdlLWxpZ2h0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5CYXJnZUhlYXZ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1iYXJnZS1oZWF2eScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuZGlzcGF0Y2hIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLWhpbnQnKSE7XG5cbiAgICB0aGlzLmNvbmNlcHRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LW1vZGFsJykhO1xuICAgIHRoaXMuY29uY2VwdEtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWtpY2tlcicpITtcbiAgICB0aGlzLmNvbmNlcHRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXRpdGxlJykhO1xuICAgIHRoaXMuY29uY2VwdERlZmluaXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1kZWZpbml0aW9uJykhO1xuICAgIHRoaXMuY29uY2VwdEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1ib2R5JykhO1xuICAgIHRoaXMuY29uY2VwdFJlYWx3b3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXJlYWx3b3JsZCcpITtcbiAgICB0aGlzLmJ0bkNvbmNlcHRPayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29uY2VwdC1vaycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy5nbG9zc2FyeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW1vZGFsJykhO1xuICAgIHRoaXMuZ2xvc3NhcnlMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWxpc3QnKSE7XG4gICAgdGhpcy5idG5HbG9zc2FyeUNsb3NlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeS1jbG9zZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuR2xvc3NhcnlSZXN1bWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5LXJlc3VtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy5nYW1lb3Zlck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW1vZGFsJykhO1xuICAgIHRoaXMuZ2FtZW92ZXJLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXIta2lja2VyJykhO1xuICAgIHRoaXMuZ2FtZW92ZXJUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci10aXRsZScpITtcbiAgICB0aGlzLmdhbWVvdmVyQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1ib2R5JykhO1xuICAgIHRoaXMuc3VtbWFyeVNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktc2NvcmUnKSE7XG4gICAgdGhpcy5zdW1tYXJ5RGVsaXZlcmllcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LWRlbGl2ZXJpZXMnKSE7XG4gICAgdGhpcy5zdW1tYXJ5U2lsdmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktc2lsdmVyJykhO1xuICAgIHRoaXMuc3VtbWFyeURheXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS1kYXlzJykhO1xuICAgIHRoaXMuZ2FtZW92ZXJSZWZsZWN0aW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLXJlZmxlY3Rpb24nKSE7XG4gICAgdGhpcy5idG5QbGF5QWdhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBsYXktYWdhaW4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMucG9wdWxhdGVHbG9zc2FyeSgpO1xuICAgIHRoaXMudXBkYXRlRGV2aWNlQ29weSgpO1xuICAgIHRoaXMuYmluZERvbUV2ZW50cygpO1xuICAgIHRoaXMuYmluZFNpbUV2ZW50cygpO1xuICAgIHRoaXMuaHlkcmF0ZVByb2ZpbGUoKTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBoeWRyYXRlUHJvZmlsZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZWRQcm9maWxlPihQUk9GSUxFX0tFWSwgREVGQVVMVF9QUk9GSUxFKTtcbiAgICAgIGlmIChzYXZlZCAmJiB0eXBlb2Ygc2F2ZWQgPT09ICdvYmplY3QnKSB7XG4gICAgICAgIHRoaXMucHJvZmlsZSA9IHtcbiAgICAgICAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgICAgICAgIGJlc3RTY29yZTogTnVtYmVyLmlzRmluaXRlKHNhdmVkLmJlc3RTY29yZSkgPyBzYXZlZC5iZXN0U2NvcmUgOiAwLFxuICAgICAgICAgIGNhbXBhaWduc1dvbjogTnVtYmVyLmlzRmluaXRlKHNhdmVkLmNhbXBhaWduc1dvbikgPyBzYXZlZC5jYW1wYWlnbnNXb24gOiAwLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgdGhpcy5wcm9maWxlID0geyAuLi5ERUZBVUxUX1BST0ZJTEUgfTtcbiAgICB9XG4gICAgdGhpcy50aXRsZUJlc3RSZWNvcmQudGV4dENvbnRlbnQgPSBgQmVzdCBTY29yZTogJHt0aGlzLnByb2ZpbGUuYmVzdFNjb3JlfWA7XG4gIH1cblxuICBwcml2YXRlIHBvcHVsYXRlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy5nbG9zc2FyeUxpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBpdGVtIG9mIEdMT1NTQVJZX0VOVFJJRVMpIHtcbiAgICAgIGNvbnN0IHdyYXBwZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIHdyYXBwZXIuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWl0ZW0nO1xuICAgICAgY29uc3QgZHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkdCcpO1xuICAgICAgZHQudGV4dENvbnRlbnQgPSBpdGVtLnRlcm07XG4gICAgICBjb25zdCBkZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RkJyk7XG4gICAgICBkZC50ZXh0Q29udGVudCA9IGl0ZW0uZGVmaW5pdGlvbjtcbiAgICAgIHdyYXBwZXIuYXBwZW5kQ2hpbGQoZHQpO1xuICAgICAgd3JhcHBlci5hcHBlbmRDaGlsZChkZCk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TGlzdC5hcHBlbmRDaGlsZCh3cmFwcGVyKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZURldmljZUNvcHkoKTogdm9pZCB7XG4gICAgdGhpcy5kaXNwYXRjaEhpbnQudGV4dENvbnRlbnQgPSB0aGlzLmlzVG91Y2hEZXZpY2VcbiAgICAgID8gJ1RhcCBhbnkgbm9ydGhlcm4gZm9ydHJlc3MgdG8gZGlzcGF0Y2ggYSBncmFpbiBiYXJnZS4gVGFwIGxvY2sgZ2F0ZXMgdG8gc2NoZWR1bGUgZmxvdy4nXG4gICAgICA6ICdDbGljayBhbnkgbm9ydGhlcm4gZm9ydHJlc3MgdG8gZGlzcGF0Y2ggYSBncmFpbiBiYXJnZS4gQ2xpY2sgbG9jayBnYXRlcyB0byBzY2hlZHVsZSBmbG93Lic7XG4gIH1cblxuICBwcml2YXRlIGJpbmREb21FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknLCB7IHZvbHVtZTogMC42NSB9KTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0Q2FtcGFpZ24odGhpcy5jaGtUdXRvcmlhbC5jaGVja2VkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3BlZWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpJywgeyB2b2x1bWU6IDAuNTUgfSk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVTcGVlZCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknLCB7IHZvbHVtZTogMC41NSB9KTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aScsIHsgdm9sdW1lOiAwLjU1IH0pO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGNsb3NlR2xvc3NhcnkgPSAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpJywgeyB2b2x1bWU6IDAuNTUgfSk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICBpZiAoIXRoaXMud2FzUGF1c2VkQmVmb3JlR2xvc3NhcnkgJiYgIXRoaXMuc2ltLmFjdGl2ZUNvbmNlcHQpIHtcbiAgICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfTtcbiAgICB0aGlzLmJ0bkdsb3NzYXJ5Q2xvc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBjbG9zZUdsb3NzYXJ5KTtcbiAgICB0aGlzLmJ0bkdsb3NzYXJ5UmVzdW1lLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgY2xvc2VHbG9zc2FyeSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NvdW5kJztcbiAgICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBtdXRlZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNraXBUdXRvcmlhbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknLCB7IHZvbHVtZTogMC41NSB9KTtcbiAgICAgIHRoaXMuc2ltLnNraXBUdXRvcmlhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5CYXJnZUxpZ2h0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aScsIHsgdm9sdW1lOiAwLjU1IH0pO1xuICAgICAgdGhpcy5zaW0uc2V0U2VsZWN0ZWRCYXJnZSgnbGlnaHQnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQmFyZ2VIZWF2eS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknLCB7IHZvbHVtZTogMC41NSB9KTtcbiAgICAgIHRoaXMuc2ltLnNldFNlbGVjdGVkQmFyZ2UoJ2hlYXZ5Jyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbmNlcHRPay5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknLCB7IHZvbHVtZTogMC42IH0pO1xuICAgICAgdGhpcy5zaW0uZGlzbWlzc0NvbmNlcHQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGxheUFnYWluLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aScsIHsgdm9sdW1lOiAwLjY1IH0pO1xuICAgICAgdGhpcy5nYW1lb3Zlck1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uc3RhcnRDYW1wYWlnbihmYWxzZSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTaW1FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyKCkpO1xuXG4gICAgdGhpcy5zaW0ub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB7XG4gICAgICB0aGlzLnNob3dUb2FzdChtc2cpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2NvbmNlcHRUcmlnZ2VyZWQnLCAoY29uY2VwdElkOiBDb25jZXB0SWQpID0+IHtcbiAgICAgIHRoaXMuc2hvd0NvbmNlcHRNb2RhbChjb25jZXB0SWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2NhbXBhaWduRW5kZWQnLCAoeyB2aWN0b3J5LCBmYWlsZWRDaXR5IH0pID0+IHtcbiAgICAgIHRoaXMuc2hvd0dhbWVPdmVyTW9kYWwodmljdG9yeSwgZmFpbGVkQ2l0eSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5HbG9zc2FyeSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLndhc1BhdXNlZEJlZm9yZUdsb3NzYXJ5ID0gdGhpcy5zaW0ucGF1c2VkO1xuICAgIHRoaXMuc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3RhdHVzVG9hc3QudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy5zdGF0dXNUb2FzdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVvdXQpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZW91dCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuc3RhdHVzVG9hc3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSwgMzgwMCk7XG4gIH1cblxuICBwcml2YXRlIHNob3dDb25jZXB0TW9kYWwoY29uY2VwdElkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBjb25zdCBjYXJkID0gQ09OQ0VQVF9DQVJEU1tjb25jZXB0SWRdO1xuICAgIGlmICghY2FyZCkgcmV0dXJuO1xuICAgIHRoaXMuY29uY2VwdEtpY2tlci50ZXh0Q29udGVudCA9IGNhcmQua2lja2VyO1xuICAgIHRoaXMuY29uY2VwdFRpdGxlLnRleHRDb250ZW50ID0gY2FyZC50aXRsZTtcbiAgICB0aGlzLmNvbmNlcHREZWZpbml0aW9uLnRleHRDb250ZW50ID0gY2FyZC5kZWZpbml0aW9uO1xuICAgIHRoaXMuY29uY2VwdEJvZHkudGV4dENvbnRlbnQgPSBjYXJkLmJvZHk7XG4gICAgdGhpcy5jb25jZXB0UmVhbHdvcmxkLnRleHRDb250ZW50ID0gY2FyZC5yZWFsV29ybGQ7XG4gICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dHYW1lT3Zlck1vZGFsKHZpY3Rvcnk6IGJvb2xlYW4sIGZhaWxlZENpdHk6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICBpZiAoc25hcC5zY29yZSA+IHRoaXMucHJvZmlsZS5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMucHJvZmlsZS5iZXN0U2NvcmUgPSBzbmFwLnNjb3JlO1xuICAgIH1cbiAgICBpZiAodmljdG9yeSkge1xuICAgICAgdGhpcy5wcm9maWxlLmNhbXBhaWduc1dvbiArPSAxO1xuICAgIH1cbiAgICB2b2lkIHNhdmVTdGF0ZShQUk9GSUxFX0tFWSwgdGhpcy5wcm9maWxlKTtcbiAgICB0aGlzLnRpdGxlQmVzdFJlY29yZC50ZXh0Q29udGVudCA9IGBCZXN0IFNjb3JlOiAke3RoaXMucHJvZmlsZS5iZXN0U2NvcmV9YDtcblxuICAgIHRoaXMuZ2FtZW92ZXJLaWNrZXIudGV4dENvbnRlbnQgPSB2aWN0b3J5XG4gICAgICA/ICdGb3VyIFNlYXNvbnMgU3VzdGFpbmVkJ1xuICAgICAgOiAnU3VwcGx5IExpbmUgQnJva2VuJztcbiAgICB0aGlzLmdhbWVvdmVyVGl0bGUudGV4dENvbnRlbnQgPSB2aWN0b3J5XG4gICAgICA/ICdJbXBlcmlhbCBMb2dpc3RpY3MgQ29tbWVuZGF0aW9uISdcbiAgICAgIDogYCR7ZmFpbGVkQ2l0eSA/PyAnQSBGb3J0cmVzcyd9IEdyYW5hcnkgRGVwbGV0ZWRgO1xuICAgIHRoaXMuZ2FtZW92ZXJCb2R5LnRleHRDb250ZW50ID0gdmljdG9yeVxuICAgICAgPyAnT3V0c3RhbmRpbmcgd29yaywgVHJhbnNwb3J0IENvbW1pc3Npb25lciEgWW91ciBHcmFuZCBDYW5hbCBmbGVldCBzdXN0YWluZWQgYWxsIHRocmVlIGZvcnRpZmllZCBZYW5ndHplIGNpdGllcyB0aHJvdWdoIFNwcmluZyByYWlucywgU3VtbWVyIGZsb29kcywgQXV0dW1uIGxvdyB3YXRlciwgYW5kIHRoZSBXaW50ZXIgcHVzaC4nXG4gICAgICA6IGAke2ZhaWxlZENpdHkgPz8gJ0Egbm9ydGhlcm4gY2l0eSd9IHJhbiBvdXQgb2YgcmljZSByZXNlcnZlcyBvbiBEYXkgJHtzbmFwLmRheX0uIFRyeSBiYWxhbmNpbmcgc3dpZnQgTGlnaHQgU2tpZmZzIGZvciBlbWVyZ2VuY2llcyB3aXRoIFRpbWVkIEN5Y2xlIGxvY2sgZ2F0ZXMgZHVyaW5nIGZsb29kcy5gO1xuXG4gICAgdGhpcy5zdW1tYXJ5U2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5zY29yZSk7XG4gICAgdGhpcy5zdW1tYXJ5RGVsaXZlcmllcy50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmRlbGl2ZXJpZXMpO1xuICAgIHRoaXMuc3VtbWFyeVNpbHZlci50ZXh0Q29udGVudCA9IGAke3NuYXAudG90YWxTaWx2ZXJFYXJuZWR9IEFnYDtcbiAgICB0aGlzLnN1bW1hcnlEYXlzLnRleHRDb250ZW50ID0gYCR7c25hcC5kYXl9IC8gJHtzbmFwLm1heERheXN9YDtcbiAgICB0aGlzLmdhbWVvdmVyUmVmbGVjdGlvbi50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgID8gJ0p1c3QgbGlrZSByZWFsLXdvcmxkIHN1cHBseSBjaGFpbiBtYW5hZ2VycywgeW91IGFkYXB0ZWQgdmVzc2VsIGNhcGFjaXR5LCBoeWRyYXVsaWMgbG9jayB0aW1pbmcsIGFuZCBlbWVyZ2VuY3kgZHJlZGdpbmcgYnVkZ2V0cyB0byBjaGFuZ2luZyBzZWFzb25hbCBjb25kaXRpb25zLidcbiAgICAgIDogJ1JlYWwgc3VwcGx5IGNoYWlucyByZWx5IG9uIHdhdGNoaW5nIGJvdHRsZW5lY2tzIGVhcmx5IGFuZCBrZWVwaW5nIGEgY29udGluZ2VuY3kgZnVuZCByZWFkeSBmb3Igc3VkZGVuIHJpdmVyIGJsb2NrYWdlcy4nO1xuXG4gICAgdGhpcy5nYW1lb3Zlck1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcigpOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBzZWFzb25DZmcgPSBnZXRTZWFzb25Db25maWcoc25hcC5zZWFzb24pO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMudWlMYXllci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAhc25hcC5hY3RpdmVDb25jZXB0KSB7XG4gICAgICB0aGlzLmNvbmNlcHRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gICAgaWYgKHNuYXAuc2NyZWVuICE9PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLmdhbWVvdmVyTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHRvcCBIVURcbiAgICB0aGlzLmh1ZFNlYXNvbi50ZXh0Q29udGVudCA9IGAke3NlYXNvbkNmZy5uYW1lfSBcdTAwQjcgRGF5ICR7c25hcC5kYXl9LyR7c25hcC5tYXhEYXlzfWA7XG4gICAgdGhpcy5odWRGbG93LnRleHRDb250ZW50ID0gc2Vhc29uQ2ZnLmZsb3dMYWJlbDtcbiAgICB0aGlzLmh1ZEZsb3cuY2xhc3NOYW1lID0gYGh1ZC12YWx1ZSAke3NlYXNvbkNmZy5mbG93Q2xhc3N9YDtcbiAgICB0aGlzLmh1ZFNpbHZlci50ZXh0Q29udGVudCA9IGAke3NuYXAuc2lsdmVyfSBBZ2A7XG4gICAgdGhpcy5odWREZWxpdmVyaWVzLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuZGVsaXZlcmllcyk7XG5cbiAgICB0aGlzLmJ0blNwZWVkLnRleHRDb250ZW50ID0gYCR7c25hcC5zcGVlZE11bHRpcGxpZXJ9eGA7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNwZWVkTXVsdGlwbGllciA+IDEpO1xuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzbmFwLnBhdXNlZCA/ICdSZXN1bWUnIDogJ1BhdXNlJztcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAucGF1c2VkKTtcblxuICAgIC8vIFVwZGF0ZSBiYXJnZSBzZWxlY3RvciBidXR0b25zXG4gICAgdGhpcy5idG5CYXJnZUxpZ2h0LmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgc25hcC5zZWxlY3RlZEJhcmdlID09PSAnbGlnaHQnKTtcbiAgICB0aGlzLmJ0bkJhcmdlSGVhdnkuY2xhc3NMaXN0LnRvZ2dsZSgnc2VsZWN0ZWQnLCBzbmFwLnNlbGVjdGVkQmFyZ2UgPT09ICdoZWF2eScpO1xuXG4gICAgLy8gVXBkYXRlIHR1dG9yaWFsIGJhbm5lclxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNuYXAudHV0b3JpYWxBY3RpdmUgJiYgc25hcC50dXRvcmlhbFN0ZXAgPCBUVVRPUklBTF9TVEVQUy5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1tzbmFwLnR1dG9yaWFsU3RlcF07XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcExhYmVsLnRleHRDb250ZW50ID0gc3RlcC50aXRsZTtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwVGV4dC50ZXh0Q29udGVudCA9IHRoaXMuaXNUb3VjaERldmljZVxuICAgICAgICA/IHN0ZXAudG91Y2hUZXh0XG4gICAgICAgIDogc3RlcC5kZXNrdG9wVGV4dDtcbiAgICAgIHRoaXMudHV0b3JpYWxCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWxCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdkZWxpdmVyJ1xuICB8ICdkaXNwYXRjaCdcbiAgfCAnbG9jaydcbiAgfCAnZHJlZGdlJ1xuICB8ICdhbGVydCdcbiAgfCAnc2Vhc29uJ1xuICB8ICd1aSc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV95YW5ndHplLm1wMycsXG4gIGRlbGl2ZXI6ICdhc3NldHMvYXVkaW8vc2Z4X2RlbGl2ZXIud2F2JyxcbiAgZGlzcGF0Y2g6ICdhc3NldHMvYXVkaW8vc2Z4X2Rpc3BhdGNoLndhdicsXG4gIGxvY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2xvY2sud2F2JyxcbiAgZHJlZGdlOiAnYXNzZXRzL2F1ZGlvL3NmeF9kcmVkZ2Uud2F2JyxcbiAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2FsZXJ0LndhdicsXG4gIHNlYXNvbjogJ2Fzc2V0cy9hdWRpby9zZnhfc2Vhc29uLndhdicsXG4gIHVpOiAnYXNzZXRzL2F1ZGlvL3NmeF91aS53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNjgsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3lhbmd0emVfZ3JhaW5fZmxlZXRfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHVubG9ja0FuZFN0YXJ0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZChUUkFDS1MpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheVNmeChrZXk6IFNmeEtleSwgb3B0cz86IHsgdm9sdW1lPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeChrZXksIHtcbiAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuNzIsXG4gICAgICBqaXR0ZXI6IG9wdHM/LmppdHRlciA/PyAwLjA0LFxuICAgIH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLmRpc3Bvc2UoKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxNQUNUO0FBU0EsZUFBUyxXQUFXLFNBQVMsS0FBSztBQUNoQyxZQUFJLEVBQUUsUUFBUSxpQkFBaUIsRUFBRyxTQUFRLFVBQVUsSUFBSSxPQUFPO0FBQUEsWUFDMUQsUUFBTyxRQUFRLFFBQVEsR0FBRztBQUFBLE1BQ2pDO0FBU0EsZUFBU0EsZ0JBQWU7QUFDdEIsYUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixhQUFLLGVBQWU7QUFBQSxNQUN0QjtBQVNBLE1BQUFBLGNBQWEsVUFBVSxhQUFhLFNBQVMsYUFBYTtBQUN4RCxZQUFJLFFBQVEsQ0FBQyxHQUNULFFBQ0E7QUFFSixZQUFJLEtBQUssaUJBQWlCLEVBQUcsUUFBTztBQUVwQyxhQUFLLFFBQVMsU0FBUyxLQUFLLFNBQVU7QUFDcEMsY0FBSSxJQUFJLEtBQUssUUFBUSxJQUFJLEVBQUcsT0FBTSxLQUFLLFNBQVMsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJO0FBQUEsUUFDdEU7QUFFQSxZQUFJLE9BQU8sdUJBQXVCO0FBQ2hDLGlCQUFPLE1BQU0sT0FBTyxPQUFPLHNCQUFzQixNQUFNLENBQUM7QUFBQSxRQUMxRDtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLFlBQVksU0FBUyxVQUFVLE9BQU87QUFDM0QsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRLE9BQ2hDLFdBQVcsS0FBSyxRQUFRLEdBQUc7QUFFL0IsWUFBSSxDQUFDLFNBQVUsUUFBTyxDQUFDO0FBQ3ZCLFlBQUksU0FBUyxHQUFJLFFBQU8sQ0FBQyxTQUFTLEVBQUU7QUFFcEMsaUJBQVMsSUFBSSxHQUFHLElBQUksU0FBUyxRQUFRLEtBQUssSUFBSSxNQUFNLENBQUMsR0FBRyxJQUFJLEdBQUcsS0FBSztBQUNsRSxhQUFHLENBQUMsSUFBSSxTQUFTLENBQUMsRUFBRTtBQUFBLFFBQ3RCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUsZ0JBQWdCLFNBQVMsY0FBYyxPQUFPO0FBQ25FLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUSxPQUNoQyxZQUFZLEtBQUssUUFBUSxHQUFHO0FBRWhDLFlBQUksQ0FBQyxVQUFXLFFBQU87QUFDdkIsWUFBSSxVQUFVLEdBQUksUUFBTztBQUN6QixlQUFPLFVBQVU7QUFBQSxNQUNuQjtBQVNBLE1BQUFBLGNBQWEsVUFBVSxPQUFPLFNBQVMsS0FBSyxPQUFPLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtBQUNyRSxZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLEtBQUssUUFBUSxHQUFHLEVBQUcsUUFBTztBQUUvQixZQUFJLFlBQVksS0FBSyxRQUFRLEdBQUcsR0FDNUIsTUFBTSxVQUFVLFFBQ2hCLE1BQ0E7QUFFSixZQUFJLFVBQVUsSUFBSTtBQUNoQixjQUFJLFVBQVUsS0FBTSxNQUFLLGVBQWUsT0FBTyxVQUFVLElBQUksUUFBVyxJQUFJO0FBRTVFLGtCQUFRLEtBQUs7QUFBQSxZQUNYLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLE9BQU8sR0FBRztBQUFBLFlBQ3JELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsRUFBRSxHQUFHO0FBQUEsWUFDekQsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQzdELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQ2pFLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHO0FBQUEsWUFDckUsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFVBQzNFO0FBRUEsZUFBSyxJQUFJLEdBQUcsT0FBTyxJQUFJLE1BQU0sTUFBSyxDQUFDLEdBQUcsSUFBSSxLQUFLLEtBQUs7QUFDbEQsaUJBQUssSUFBSSxDQUFDLElBQUksVUFBVSxDQUFDO0FBQUEsVUFDM0I7QUFFQSxvQkFBVSxHQUFHLE1BQU0sVUFBVSxTQUFTLElBQUk7QUFBQSxRQUM1QyxPQUFPO0FBQ0wsY0FBSSxTQUFTLFVBQVUsUUFDbkI7QUFFSixlQUFLLElBQUksR0FBRyxJQUFJLFFBQVEsS0FBSztBQUMzQixnQkFBSSxVQUFVLENBQUMsRUFBRSxLQUFNLE1BQUssZUFBZSxPQUFPLFVBQVUsQ0FBQyxFQUFFLElBQUksUUFBVyxJQUFJO0FBRWxGLG9CQUFRLEtBQUs7QUFBQSxjQUNYLEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLE9BQU87QUFBRztBQUFBLGNBQ3BELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsRUFBRTtBQUFHO0FBQUEsY0FDeEQsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJLEVBQUU7QUFBRztBQUFBLGNBQzVELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSSxJQUFJLEVBQUU7QUFBRztBQUFBLGNBQ2hFO0FBQ0Usb0JBQUksQ0FBQyxLQUFNLE1BQUssSUFBSSxHQUFHLE9BQU8sSUFBSSxNQUFNLE1BQUssQ0FBQyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQzdELHVCQUFLLElBQUksQ0FBQyxJQUFJLFVBQVUsQ0FBQztBQUFBLGdCQUMzQjtBQUVBLDBCQUFVLENBQUMsRUFBRSxHQUFHLE1BQU0sVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJO0FBQUEsWUFDcEQ7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBV0EsTUFBQUEsY0FBYSxVQUFVLEtBQUssU0FBUyxHQUFHLE9BQU8sSUFBSSxTQUFTO0FBQzFELGVBQU8sWUFBWSxNQUFNLE9BQU8sSUFBSSxTQUFTLEtBQUs7QUFBQSxNQUNwRDtBQVdBLE1BQUFBLGNBQWEsVUFBVSxPQUFPLFNBQVMsS0FBSyxPQUFPLElBQUksU0FBUztBQUM5RCxlQUFPLFlBQVksTUFBTSxPQUFPLElBQUksU0FBUyxJQUFJO0FBQUEsTUFDbkQ7QUFZQSxNQUFBQSxjQUFhLFVBQVUsaUJBQWlCLFNBQVMsZUFBZSxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3hGLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsS0FBSyxRQUFRLEdBQUcsRUFBRyxRQUFPO0FBQy9CLFlBQUksQ0FBQyxJQUFJO0FBQ1AscUJBQVcsTUFBTSxHQUFHO0FBQ3BCLGlCQUFPO0FBQUEsUUFDVDtBQUVBLFlBQUksWUFBWSxLQUFLLFFBQVEsR0FBRztBQUVoQyxZQUFJLFVBQVUsSUFBSTtBQUNoQixjQUNFLFVBQVUsT0FBTyxPQUNoQixDQUFDLFFBQVEsVUFBVSxVQUNuQixDQUFDLFdBQVcsVUFBVSxZQUFZLFVBQ25DO0FBQ0EsdUJBQVcsTUFBTSxHQUFHO0FBQUEsVUFDdEI7QUFBQSxRQUNGLE9BQU87QUFDTCxtQkFBUyxJQUFJLEdBQUcsU0FBUyxDQUFDLEdBQUcsU0FBUyxVQUFVLFFBQVEsSUFBSSxRQUFRLEtBQUs7QUFDdkUsZ0JBQ0UsVUFBVSxDQUFDLEVBQUUsT0FBTyxNQUNuQixRQUFRLENBQUMsVUFBVSxDQUFDLEVBQUUsUUFDdEIsV0FBVyxVQUFVLENBQUMsRUFBRSxZQUFZLFNBQ3JDO0FBQ0EscUJBQU8sS0FBSyxVQUFVLENBQUMsQ0FBQztBQUFBLFlBQzFCO0FBQUEsVUFDRjtBQUtBLGNBQUksT0FBTyxPQUFRLE1BQUssUUFBUSxHQUFHLElBQUksT0FBTyxXQUFXLElBQUksT0FBTyxDQUFDLElBQUk7QUFBQSxjQUNwRSxZQUFXLE1BQU0sR0FBRztBQUFBLFFBQzNCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUscUJBQXFCLFNBQVMsbUJBQW1CLE9BQU87QUFDN0UsWUFBSTtBQUVKLFlBQUksT0FBTztBQUNULGdCQUFNLFNBQVMsU0FBUyxRQUFRO0FBQ2hDLGNBQUksS0FBSyxRQUFRLEdBQUcsRUFBRyxZQUFXLE1BQU0sR0FBRztBQUFBLFFBQzdDLE9BQU87QUFDTCxlQUFLLFVBQVUsSUFBSSxPQUFPO0FBQzFCLGVBQUssZUFBZTtBQUFBLFFBQ3RCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFLQSxNQUFBQSxjQUFhLFVBQVUsTUFBTUEsY0FBYSxVQUFVO0FBQ3BELE1BQUFBLGNBQWEsVUFBVSxjQUFjQSxjQUFhLFVBQVU7QUFLNUQsTUFBQUEsY0FBYSxXQUFXO0FBS3hCLE1BQUFBLGNBQWEsZUFBZUE7QUFLNUIsVUFBSSxnQkFBZ0IsT0FBTyxRQUFRO0FBQ2pDLGVBQU8sVUFBVUE7QUFBQSxNQUNuQjtBQUFBO0FBQUE7OztBQy9VQSxNQUFBQyxpQkFBbUI7OztBQ0FuQixxQkFBeUI7QUFHekIsTUFBTyx3QkFBUSxhQUFBQzs7O0FDV1IsTUFBTSxjQUFjO0FBQ3BCLE1BQU0sZUFBZTtBQUVyQixNQUFNLGNBQWM7QUFDcEIsTUFBTSxzQkFBc0I7QUFDNUIsTUFBTSxXQUFXO0FBQ2pCLE1BQU0sa0JBQWtCO0FBRXhCLE1BQU0sY0FBNEM7QUFBQSxJQUN2RCxPQUFPO0FBQUEsTUFDTCxNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixhQUFhO0FBQUEsTUFDYixjQUFjO0FBQUEsTUFDZCxXQUFXO0FBQUEsTUFDWCxnQkFBZ0I7QUFBQSxNQUNoQixtQkFBbUI7QUFBQSxJQUNyQjtBQUFBLElBQ0EsT0FBTztBQUFBLE1BQ0wsTUFBTTtBQUFBLE1BQ04sT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sYUFBYTtBQUFBLE1BQ2IsY0FBYztBQUFBLE1BQ2QsV0FBVztBQUFBLE1BQ1gsZ0JBQWdCO0FBQUEsTUFDaEIsbUJBQW1CO0FBQUEsSUFDckI7QUFBQSxFQUNGO0FBRU8sTUFBTSxVQUEwQjtBQUFBLElBQ3JDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsTUFDUixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxnQkFBZ0I7QUFBQSxNQUNoQixpQkFBaUI7QUFBQSxNQUNqQixTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsSUFDYjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLFdBQVc7QUFBQSxNQUNYLGdCQUFnQjtBQUFBLE1BQ2hCLGlCQUFpQjtBQUFBLE1BQ2pCLFNBQVM7QUFBQSxNQUNULFdBQVc7QUFBQSxNQUNYLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxJQUNiO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLE1BQ1gsZ0JBQWdCO0FBQUEsTUFDaEIsaUJBQWlCO0FBQUEsTUFDakIsU0FBUztBQUFBLE1BQ1QsV0FBVztBQUFBLE1BQ1gsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLElBQ2I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsTUFDUixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxnQkFBZ0I7QUFBQSxNQUNoQixpQkFBaUI7QUFBQSxNQUNqQixTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsSUFDYjtBQUFBLEVBQ0Y7QUFFTyxXQUFTLGdCQUFnQixLQUEyQjtBQUN6RCxlQUFXLEtBQUssU0FBUztBQUN2QixVQUFJLE9BQU8sRUFBRSxZQUFZLE9BQU8sRUFBRSxRQUFRO0FBQ3hDLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUNBLFdBQU8sUUFBUSxRQUFRLFNBQVMsQ0FBQztBQUFBLEVBQ25DO0FBRU8sV0FBUyxnQkFBZ0IsSUFBNEI7QUFDMUQsV0FBTyxRQUFRLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxFQUFFLEtBQUssUUFBUSxDQUFDO0FBQUEsRUFDdEQ7QUFFTyxXQUFTLHFCQUFnRDtBQUM5RCxXQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxrQkFBa0I7QUFBQSxNQUNwQjtBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLFFBQ04sR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsa0JBQWtCO0FBQUEsTUFDcEI7QUFBQSxNQUNBLFdBQVc7QUFBQSxRQUNULElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxNQUNMO0FBQUEsTUFDQSxVQUFVO0FBQUEsUUFDUixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsTUFDTDtBQUFBLE1BQ0EsU0FBUztBQUFBLFFBQ1AsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLFFBQ04sR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLE1BQ0w7QUFBQSxNQUNBLFVBQVU7QUFBQSxRQUNSLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILFNBQVM7QUFBQSxRQUNULFlBQVk7QUFBQSxRQUNaLGVBQWU7QUFBQSxRQUNmLG9CQUFvQjtBQUFBLE1BQ3RCO0FBQUEsTUFDQSxTQUFTO0FBQUEsUUFDUCxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxTQUFTO0FBQUEsUUFDVCxZQUFZO0FBQUEsUUFDWixlQUFlO0FBQUEsUUFDZixvQkFBb0I7QUFBQSxNQUN0QjtBQUFBLE1BQ0EsU0FBUztBQUFBLFFBQ1AsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLFFBQ04sR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsU0FBUztBQUFBLFFBQ1QsWUFBWTtBQUFBLFFBQ1osZUFBZTtBQUFBLFFBQ2Ysb0JBQW9CO0FBQUEsTUFDdEI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFdBQVMsZUFBZSxLQUFxQjtBQUMzQyxRQUFJLFFBQVE7QUFDWixhQUFTLElBQUksR0FBRyxJQUFJLElBQUksUUFBUSxLQUFLO0FBQ25DLGVBQVMsS0FBSyxNQUFNLElBQUksQ0FBQyxFQUFFLElBQUksSUFBSSxJQUFJLENBQUMsRUFBRSxHQUFHLElBQUksQ0FBQyxFQUFFLElBQUksSUFBSSxJQUFJLENBQUMsRUFBRSxDQUFDO0FBQUEsSUFDdEU7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsZUFDZCxLQUNBLEdBQ3lDO0FBQ3pDLFVBQU0sVUFBVSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxDQUFDLENBQUM7QUFDMUMsVUFBTSxXQUFXLGVBQWUsR0FBRztBQUNuQyxRQUFJLFlBQVksTUFBTztBQUNyQixhQUFPLEVBQUUsR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxPQUFPLEVBQUU7QUFBQSxJQUM5QztBQUNBLFFBQUksU0FBUyxVQUFVO0FBQ3ZCLGFBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxRQUFRLEtBQUs7QUFDbkMsWUFBTSxJQUFJLElBQUksSUFBSSxDQUFDO0FBQ25CLFlBQU0sSUFBSSxJQUFJLENBQUM7QUFDZixZQUFNLFNBQVMsS0FBSyxNQUFNLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsQ0FBQztBQUM5QyxVQUFJLFVBQVUsVUFBVSxNQUFNLElBQUksU0FBUyxHQUFHO0FBQzVDLGNBQU0sU0FBUyxTQUFTLE9BQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsU0FBUyxNQUFNLENBQUMsSUFBSTtBQUM1RSxlQUFPO0FBQUEsVUFDTCxHQUFHLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxLQUFLO0FBQUEsVUFDdkIsR0FBRyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsS0FBSztBQUFBLFVBQ3ZCLE9BQU8sS0FBSyxNQUFNLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsQ0FBQztBQUFBLFFBQ3hDO0FBQUEsTUFDRjtBQUNBLGdCQUFVO0FBQUEsSUFDWjtBQUNBLFVBQU0sT0FBTyxJQUFJLElBQUksU0FBUyxDQUFDO0FBQy9CLFVBQU0sT0FBTyxJQUFJLElBQUksU0FBUyxDQUFDO0FBQy9CLFdBQU87QUFBQSxNQUNMLEdBQUcsS0FBSztBQUFBLE1BQ1IsR0FBRyxLQUFLO0FBQUEsTUFDUixPQUFPLEtBQUssTUFBTSxLQUFLLElBQUksS0FBSyxHQUFHLEtBQUssSUFBSSxLQUFLLENBQUM7QUFBQSxJQUNwRDtBQUFBLEVBQ0Y7QUFFTyxXQUFTLHFCQUFnRDtBQUM5RCxVQUFNLE1BUUQ7QUFBQSxNQUNIO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixXQUFXO0FBQUEsVUFDVCxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNuQjtBQUFBLFFBQ0EsUUFBUTtBQUFBLFFBQ1IsU0FBUztBQUFBLE1BQ1g7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixXQUFXO0FBQUEsVUFDVCxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNuQjtBQUFBLFFBQ0EsUUFBUTtBQUFBLFFBQ1IsU0FBUztBQUFBLE1BQ1g7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixXQUFXO0FBQUEsVUFDVCxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNuQjtBQUFBLFFBQ0EsU0FBUztBQUFBLE1BQ1g7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixXQUFXO0FBQUEsVUFDVCxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNuQjtBQUFBLFFBQ0EsU0FBUztBQUFBLE1BQ1g7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixXQUFXO0FBQUEsVUFDVCxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNuQjtBQUFBLFFBQ0EsU0FBUztBQUFBLE1BQ1g7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixXQUFXO0FBQUEsVUFDVCxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUNuQjtBQUFBLFFBQ0EsUUFBUTtBQUFBLFFBQ1IsU0FBUztBQUFBLE1BQ1g7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixXQUFXO0FBQUEsVUFDVCxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxVQUNqQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNwQjtBQUFBLFFBQ0EsU0FBUztBQUFBLE1BQ1g7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEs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QVEsS0FBSztBQUN4QixZQUFJLGlCQUFpQixPQUFPO0FBQUEsTUFDOUIsV0FBVyxFQUFFLFFBQVEsT0FBTyxFQUFFLFFBQVEsT0FBTyxFQUFFLFFBQVEsS0FBSztBQUMxRCxZQUFJLElBQUksZUFBZTtBQUNyQixjQUFJLGVBQWU7QUFBQSxRQUNyQixPQUFPO0FBQ0wsY0FBSSxZQUFZO0FBQUEsUUFDbEI7QUFDQSxVQUFFLGVBQWU7QUFBQSxNQUNuQixXQUFXLEVBQUUsUUFBUSxPQUFPLEVBQUUsUUFBUSxLQUFLO0FBQ3pDLFlBQUksWUFBWTtBQUFBLE1BQ2xCLFdBQVcsRUFBRSxRQUFRLFdBQVcsSUFBSSxlQUFlO0FBQ2pELFlBQUksZUFBZTtBQUFBLE1BQ3JCO0FBQUEsSUFDRixDQUFDO0FBR0QsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixlQUFPLElBQUksWUFBWTtBQUFBLE1BQ3pCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxFQUFFO0FBQUEsUUFDYjtBQUNBLFlBQUksT0FBTztBQUFBLE1BQ2I7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVUsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxVQUFVLEtBQUs7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsY0FBYyxlQUFlLE1BQU07QUFDakMsWUFBSSxjQUFjLFlBQVk7QUFBQSxNQUNoQztBQUFBLE1BQ0EsZUFBZSxRQUFnQixXQUF1QjtBQUNwRCxlQUFPLElBQUksZUFBZSxRQUFRLFNBQVM7QUFBQSxNQUM3QztBQUFBLE1BQ0EsVUFBVSxRQUFnQjtBQUN4QixlQUFPLElBQUksVUFBVSxNQUFNO0FBQUEsTUFDN0I7QUFBQSxNQUNBLFlBQVksUUFBZ0I7QUFDMUIsZUFBTyxJQUFJLFlBQVksTUFBTTtBQUFBLE1BQy9CO0FBQUEsTUFDQSxpQkFBaUI7QUFDZixZQUFJLGVBQWU7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsZUFBZTtBQUNiLFlBQUksYUFBYTtBQUFBLE1BQ25CO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
