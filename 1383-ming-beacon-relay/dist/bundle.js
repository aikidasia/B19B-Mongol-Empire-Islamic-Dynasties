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

  // ../tmp/pf-build-phaser-shim-MCF3EM/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-MCF3EM/phaser-global-shim.cjs"(exports, module) {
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
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
  }

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/mapConfig.ts
  var GRID_COLS = 7;
  var GRID_ROWS = 5;
  var INITIAL_NODES = [
    // Outer Frontier Passes (Sources)
    { id: "pass_north", name: "Gubeikou Pass", kind: "pass", gx: 0, gy: 0.7, initialFuel: 100 },
    { id: "pass_mid", name: "Juyong Pass", kind: "pass", gx: 0, gy: 2, initialFuel: 100 },
    { id: "pass_south", name: "Yanmen Pass", kind: "pass", gx: 0, gy: 3.3, initialFuel: 100 },
    // Inner Mountain Ridge Watchtowers
    { id: "t_1a", name: "Cloud Ridge", kind: "tower", gx: 1.5, gy: 0.6, initialFuel: 85 },
    { id: "t_1b", name: "Pine Watch", kind: "tower", gx: 1.5, gy: 2, initialFuel: 90 },
    { id: "t_1c", name: "Stone Crag", kind: "tower", gx: 1.5, gy: 3.4, initialFuel: 85 },
    { id: "t_2a", name: "Eagle Peak", kind: "tower", gx: 3, gy: 0.72, initialFuel: 80 },
    { id: "t_2b", name: "Dragon Spine", kind: "tower", gx: 3, gy: 1.72, initialFuel: 85 },
    { id: "t_2c", name: "Mist Valley", kind: "tower", gx: 3, gy: 2.68, initialFuel: 85 },
    { id: "t_2d", name: "Iron Gate", kind: "tower", gx: 3, gy: 3.6, initialFuel: 80 },
    { id: "t_3a", name: "North Beacon", kind: "tower", gx: 4.5, gy: 1, initialFuel: 85 },
    { id: "t_3b", name: "Central Relay", kind: "tower", gx: 4.5, gy: 2.1, initialFuel: 90 },
    { id: "t_3c", name: "South Spire", kind: "tower", gx: 4.5, gy: 3.2, initialFuel: 85 },
    // Destination
    { id: "beijing", name: "Beijing Garrison", kind: "garrison", gx: 6, gy: 2, initialFuel: 100 }
  ];
  var MAX_LINK_DISTANCE_GRID = 2.05;
  var CARAVAN_ROUTES = [
    [
      { gx: 0.2, gy: 3.8 },
      { gx: 1.8, gy: 3.1 },
      { gx: 3.2, gy: 2.2 },
      { gx: 4.6, gy: 1.3 },
      { gx: 5.8, gy: 1.9 }
    ],
    [
      { gx: 0.2, gy: 0.4 },
      { gx: 1.7, gy: 1.2 },
      { gx: 3.1, gy: 2.3 },
      { gx: 4.5, gy: 3 },
      { gx: 5.8, gy: 2.1 }
    ]
  ];
  var MIST_CORRIDORS = [
    { gx: 3, gy: 1.5, radius: 0.85 },
    { gx: 3, gy: 2.6, radius: 0.85 },
    { gx: 1.5, gy: 2, radius: 0.8 },
    { gx: 4.5, gy: 2.1, radius: 0.8 }
  ];
  var WIND_VECTORS = {
    N: { dx: 0, dy: -1, angleDeg: 0 },
    NE: { dx: 0.707, dy: -0.707, angleDeg: 45 },
    E: { dx: 1, dy: 0, angleDeg: 90 },
    SE: { dx: 0.707, dy: 0.707, angleDeg: 135 },
    S: { dx: 0, dy: 1, angleDeg: 180 },
    SW: { dx: -0.707, dy: 0.707, angleDeg: 225 },
    W: { dx: -1, dy: 0, angleDeg: 270 },
    NW: { dx: -0.707, dy: -0.707, angleDeg: 315 }
  };
  var WIND_DIRS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  function createInitialNodes() {
    return INITIAL_NODES.map((n) => ({
      id: n.id,
      name: n.name,
      kind: n.kind,
      gx: n.gx,
      gy: n.gy,
      fuel: n.initialFuel,
      maxFuel: 100,
      lit: false,
      inMist: false
    }));
  }

  // src/data/education.ts
  var SIGNAL_CODE_INFO = {
    1: {
      name: "Scout",
      dayLabel: "1 Smoke Plume",
      nightLabel: "1 Fire Beacon",
      threatTitle: "Small Scout Party"
    },
    2: {
      name: "Cavalry",
      dayLabel: "2 Smoke Plumes",
      nightLabel: "2 Fire Beacons",
      threatTitle: "Fast Cavalry Raid"
    },
    3: {
      name: "Siege",
      dayLabel: "3 Smoke Plumes",
      nightLabel: "3 Fire Beacons",
      threatTitle: "Major Siege Force"
    }
  };
  var TUTORIAL_STEPS = [
    {
      stepLabel: "Tutorial \xB7 Step 1 of 3",
      desktop: "An enemy Scout (Code 1) appeared at Juyong Pass! Confirm Signal Code 1 at the bottom, then drag from Juyong Pass to an adjacent Watchtower.",
      touch: "An enemy Scout (Code 1) appeared at Juyong Pass! Tap Juyong Pass, then tap a nearby Watchtower to wire your first relay."
    },
    {
      stepLabel: "Tutorial \xB7 Step 2 of 3",
      desktop: "Great link! Keep wiring watchtowers east all the way to the Beijing Garrison so the smoke signal can travel hop-by-hop.",
      touch: "Great link! Tap each watchtower eastward to chain your signal all the way to the Beijing Garrison."
    },
    {
      stepLabel: "Tutorial \xB7 Step 3 of 3",
      desktop: "Signal in transit! Disconnect idle towers (click a lit link or press Clear Relays) to conserve firewood for the next alarm.",
      touch: "Signal in transit! Tap an existing link (or Clear Relays) when done so your towers save firewood."
    }
  ];
  var EDU_DIALOGS = {
    welcome_network: {
      id: "welcome_network",
      kicker: "Ming Frontier Field Guide \xB7 1/5",
      title: "Multi-Hop Beacon Relays",
      body: "Along the Ming Great Wall, watchtowers (Fengsui) stood miles apart so guards could pass warnings hundreds of miles to Beijing in just a few hours. Each lit tower burns firewood\u2014disconnect unused routes to save fuel!",
      vocabTerm: "Multi-Hop Relay:",
      vocabDef: "Passing a message step-by-step from one station to the next until it reaches a distant headquarters.",
      realWorld: "Modern internet routers and cell towers pass data packets hop-by-hop across networks using the exact same principle!"
    },
    wind_drift: {
      id: "wind_drift",
      kicker: "Weather Briefing \xB7 2/5",
      title: "Wind Vane & Smoke Drift",
      body: "A strong mountain gust is blowing! During daytime, heavy winds push smoke plumes sideways. Watch the Wind Vane Compass at the top right\u2014links fighting directly into a strong headwind lose clarity (amber dashed line) and must be rerouted.",
      vocabTerm: "Line of Sight & Drift:",
      vocabDef: "A clear visual path between two towers; strong gusts bend smoke plumes off-course so distant towers cannot count the plumes.",
      realWorld: "Weather balloons, airports, and wireless radio engineers still measure wind and atmospheric interference when planning signal paths."
    },
    mountain_mist: {
      id: "mountain_mist",
      kicker: "Hazard Alert \xB7 3/5",
      title: "Sudden Mountain Mist",
      body: "Thick valley mist has rolled across the ridges! Any watchtower or relay corridor covered by mist cannot see smoke or fire signals. Reroute your chain around the mist bank until the wind clears it.",
      vocabTerm: "Redundant Routing:",
      vocabDef: "Having backup paths ready so a message still arrives even when one corridor is blocked.",
      realWorld: "Emergency communication networks and cloud data centers automatically reroute around storms or broken cables."
    },
    harvest_caravan: {
      id: "harvest_caravan",
      kicker: "Logistics Update \xB7 4/5",
      title: "Harvest Tribute Caravan",
      body: "A Ming supply caravan carrying dried firewood and rare frontier herbs is traveling along the pass road! Click or tap the moving caravan wagon to restock firewood at nearby watchtowers and boost Garrison morale before winter.",
      vocabTerm: "Supply Logistics:",
      vocabDef: "Planning and delivering essential resources (like fuel and food) to keep a network running reliably.",
      realWorld: "Power grids, hospitals, and disaster relief teams depend on steady supply chains to keep backup generators fueled."
    },
    night_fire: {
      id: "night_fire",
      kicker: "Night Watch Protocol \xB7 5/5",
      title: "Nighttime Fire-Signal Codes",
      body: "Night has fallen across the frontier! Smoke cannot be seen in the dark, so Ming garrisons switch to bright Fire-Signal Codes (1, 2, or 3 flaming braziers). Firelight cuts straight through strong winds, though bright torches burn firewood slightly faster.",
      vocabTerm: "Standardized Protocol:",
      vocabDef: "An agreed-upon set of symbols (smoke by day, fire by night) so every receiver reads the exact same warning.",
      realWorld: "Ships, aircraft, and digital networks switch between visual, radio, and optical protocols depending on the environment."
    }
  };

  // src/systems/Simulation.ts
  var Simulation = class extends eventemitter3_default {
    screen = "title";
    nodes = createInitialNodes();
    links = [];
    threats = [];
    mistZones = [];
    caravans = [];
    score = 0;
    highScore = 0;
    garrisonHp = 100;
    wave = 1;
    phase = "day";
    phaseTimer = 0;
    phaseDuration = 36;
    selectedCode = 1;
    windDir = "E";
    windStrength = "calm";
    windTimer = 18;
    signalsDelivered = 0;
    caravansCollected = 0;
    tutorialStep = 0;
    // 0, 1, 2 = active tutorial; 3 = complete
    paused = false;
    shownEduTopics = /* @__PURE__ */ new Set();
    nextThreatTimer = 4;
    nextMistTimer = 16;
    nextCaravanTimer = 20;
    idCounter = 1;
    simTime = 0;
    lastEmitTime = 0;
    constructor() {
      super();
    }
    setHighScore(val) {
      if (Number.isFinite(val) && val > this.highScore) {
        this.highScore = val;
        this.emitState();
      }
    }
    startNewGame(skipTutorial = false) {
      this.screen = "playing";
      this.nodes = createInitialNodes();
      this.links = [];
      this.threats = [];
      this.mistZones = [];
      this.caravans = [];
      this.score = 0;
      this.garrisonHp = 100;
      this.wave = 1;
      this.phase = "day";
      this.phaseTimer = 0;
      this.selectedCode = 1;
      this.windDir = "E";
      this.windStrength = "calm";
      this.windTimer = 18;
      this.signalsDelivered = 0;
      this.caravansCollected = 0;
      this.tutorialStep = skipTutorial ? 3 : 0;
      this.paused = false;
      this.shownEduTopics.clear();
      this.simTime = 0;
      this.nextThreatTimer = 7;
      this.nextMistTimer = 15;
      this.nextCaravanTimer = 21;
      this.spawnThreat("pass_mid", 1, skipTutorial ? 34 : 60);
      this.emit("sfx", "raid_alert");
      this.emitState();
    }
    skipTutorial() {
      if (this.tutorialStep < 3) {
        this.tutorialStep = 3;
        this.emit("toast", "Full frontier command unlocked!");
        this.emitState();
      }
    }
    pause() {
      this.paused = true;
      this.emitState();
    }
    resume() {
      this.paused = false;
      this.emitState();
    }
    setSignalCode(code) {
      if (this.selectedCode === code) return;
      this.selectedCode = code;
      this.emit("sfx", "click", 0.92 + code * 0.08);
      this.evaluateNetwork();
      this.emitState();
    }
    clearAllLinks() {
      if (this.links.length === 0) return;
      this.links = [];
      this.emit("sfx", "disconnect");
      this.evaluateNetwork();
      if (this.tutorialStep === 2) {
        this.completeTutorial();
      }
      this.emitState();
    }
    getNode(id) {
      return this.nodes.find((n) => n.id === id);
    }
    canLink(aId, bId) {
      if (aId === bId) return false;
      const a = this.getNode(aId);
      const b = this.getNode(bId);
      if (!a || !b) return false;
      if (a.kind === "pass" && b.kind === "pass") return false;
      const dist = Math.hypot(a.gx - b.gx, a.gy - b.gy);
      return dist <= MAX_LINK_DISTANCE_GRID;
    }
    toggleLink(aId, bId) {
      if (!this.canLink(aId, bId)) return "invalid";
      const existingIdx = this.links.findIndex(
        (l) => l.fromId === aId && l.toId === bId || l.fromId === bId && l.toId === aId
      );
      if (existingIdx >= 0) {
        this.links.splice(existingIdx, 1);
        this.emit("sfx", "disconnect");
        this.evaluateNetwork();
        if (this.tutorialStep === 2) {
          this.completeTutorial();
        }
        this.emitState();
        return "removed";
      }
      const a = this.getNode(aId);
      const b = this.getNode(bId);
      if (a.kind === "tower" && a.fuel <= 1) {
        this.emit("toast", `${a.name} is out of firewood! Wait or tap a Caravan.`);
        return "invalid";
      }
      if (b.kind === "tower" && b.fuel <= 1) {
        this.emit("toast", `${b.name} is out of firewood! Wait or tap a Caravan.`);
        return "invalid";
      }
      this.links.push({
        id: `link_${this.idCounter++}`,
        fromId: aId,
        toId: bId,
        blockedByMist: false,
        blockedByWind: false,
        active: true
      });
      this.emit("sfx", "connect");
      if (this.tutorialStep === 0) {
        this.tutorialStep = 1;
      }
      this.evaluateNetwork();
      this.emitState();
      return "added";
    }
    collectCaravan(caravanId) {
      const c = this.caravans.find((item) => item.id === caravanId && !item.collected);
      if (!c) return false;
      c.collected = true;
      this.caravansCollected += 1;
      this.score += 75;
      this.garrisonHp = Math.min(100, this.garrisonHp + 10);
      for (const node of this.nodes) {
        if (node.kind !== "tower") continue;
        const dist = Math.hypot(node.gx - c.gx, node.gy - c.gy);
        const bonus = dist <= 2.4 ? c.fuelBonus : 15;
        node.fuel = Math.min(node.maxFuel, node.fuel + bonus);
      }
      this.emit("sfx", "caravan");
      this.emit("caravanCollected", { gx: c.gx, gy: c.gy, fuelBonus: c.fuelBonus });
      this.emit("toast", "Caravan resupplied firewood & herbs (+10 Garrison)!");
      this.updateHighScore();
      this.evaluateNetwork();
      this.emitState();
      return true;
    }
    step(dt) {
      if (this.screen !== "playing" || this.paused) return;
      const clampedDt = Math.min(Math.max(dt, 0), 0.25);
      this.simTime += clampedDt;
      for (let i = this.mistZones.length - 1; i >= 0; i--) {
        const m = this.mistZones[i];
        m.timeRemaining -= clampedDt;
        const fadeIn = Math.min(1, (m.maxTime - m.timeRemaining) / 2);
        const fadeOut = Math.min(1, m.timeRemaining / 2);
        m.alpha = Math.max(0, Math.min(fadeIn, fadeOut));
        if (m.timeRemaining <= 0) {
          this.mistZones.splice(i, 1);
        }
      }
      for (let i = this.caravans.length - 1; i >= 0; i--) {
        const c = this.caravans[i];
        if (c.collected) {
          this.caravans.splice(i, 1);
          continue;
        }
        const p0 = c.waypoints[c.segmentIndex];
        const p1 = c.waypoints[c.segmentIndex + 1];
        if (!p1) {
          this.caravans.splice(i, 1);
          continue;
        }
        c.segmentT += clampedDt * 0.24;
        if (c.segmentT >= 1) {
          c.segmentIndex += 1;
          c.segmentT = 0;
          if (c.segmentIndex >= c.waypoints.length - 1) {
            this.caravans.splice(i, 1);
            continue;
          }
        }
        const a = c.waypoints[c.segmentIndex];
        const b = c.waypoints[c.segmentIndex + 1];
        c.gx = a.gx + (b.gx - a.gx) * c.segmentT;
        c.gy = a.gy + (b.gy - a.gy) * c.segmentT;
      }
      this.evaluateNetwork();
      const burnRate = this.phase === "night" ? 4.4 : 3.4;
      const regenRate = 1.6;
      for (const node of this.nodes) {
        if (node.kind !== "tower") continue;
        if (node.lit) {
          node.fuel = Math.max(0, node.fuel - burnRate * clampedDt);
          if (node.fuel <= 0) {
            this.links = this.links.filter((l) => l.fromId !== node.id && l.toId !== node.id);
            this.emit("toast", `${node.name} ran out of firewood!`);
            this.emit("sfx", "disconnect", 0.8);
          }
        } else {
          node.fuel = Math.min(node.maxFuel, node.fuel + regenRate * clampedDt);
        }
      }
      for (let i = this.threats.length - 1; i >= 0; i--) {
        const threat = this.threats[i];
        if (threat.delivering) {
          threat.deliveryProgress += clampedDt * 0.65;
          if (threat.deliveryProgress >= 1) {
            this.onThreatDelivered(threat);
            this.threats.splice(i, 1);
          }
        } else {
          threat.timeRemaining -= clampedDt;
          if (threat.timeRemaining <= 0) {
            this.onThreatExpired(threat);
            this.threats.splice(i, 1);
          }
        }
      }
      if (this.tutorialStep >= 3) {
        this.phaseTimer += clampedDt;
        if (this.phaseTimer >= this.phaseDuration) {
          this.phaseTimer = 0;
          this.phase = this.phase === "day" ? "night" : "day";
          if (this.phase === "night") {
            this.emit("toast", "Nightfall! Switching to Fire-Signal Codes.");
            this.triggerEduOnce("night_fire");
          } else {
            this.emit("toast", "Dawn breaks! Daytime Smoke Plumes active.");
          }
          this.emitState();
        }
        this.windTimer -= clampedDt;
        if (this.windTimer <= 0) {
          this.windTimer = 18 + Math.random() * 8;
          this.shiftWind();
        }
        this.nextMistTimer -= clampedDt;
        if (this.nextMistTimer <= 0 && this.mistZones.length < 2) {
          this.nextMistTimer = Math.max(15, 24 - this.wave * 1.2);
          this.spawnMist();
        }
        this.nextCaravanTimer -= clampedDt;
        if (this.nextCaravanTimer <= 0 && this.caravans.length < 1) {
          this.nextCaravanTimer = 24 + Math.random() * 6;
          this.spawnCaravan();
        }
        this.nextThreatTimer -= clampedDt;
        const maxSimultaneous = this.wave >= 4 ? 2 : 1;
        if (this.nextThreatTimer <= 0 && this.threats.length < maxSimultaneous) {
          this.spawnRandomThreat();
          this.nextThreatTimer = Math.max(6.5, 13.5 - this.wave * 0.9);
        }
      }
      if (this.simTime - this.lastEmitTime > 0.12) {
        this.lastEmitTime = this.simTime;
        this.emitState();
      }
    }
    getLowestLitFuelRatio() {
      let litCount = 0;
      let lowest = 1;
      for (const n of this.nodes) {
        if (n.kind === "tower" && n.lit) {
          litCount += 1;
          lowest = Math.min(lowest, n.fuel / n.maxFuel);
        }
      }
      return { litCount, lowestRatio: lowest };
    }
    getSnapshot() {
      const garrison = this.getNode("beijing");
      return {
        screen: this.screen,
        score: this.score,
        highScore: this.highScore,
        lives: Math.max(0, Math.ceil(this.garrisonHp / 20)),
        garrisonHp: Math.round(this.garrisonHp),
        wave: this.wave,
        phase: this.phase,
        selectedCode: this.selectedCode,
        windDir: this.windDir,
        windStrength: this.windStrength,
        activeThreats: this.threats.length,
        signalsDelivered: this.signalsDelivered,
        caravansCollected: this.caravansCollected,
        tutorialStep: this.tutorialStep,
        paused: this.paused,
        player: { x: garrison ? garrison.gx : 6, y: garrison ? garrison.gy : 2 }
      };
    }
    evaluateNetwork() {
      for (const node of this.nodes) {
        node.lit = false;
        node.inMist = node.kind === "tower" && this.mistZones.some(
          (m) => m.alpha > 0.25 && Math.hypot(node.gx - m.gx, node.gy - m.gy) <= m.radius
        );
      }
      const windVec = WIND_VECTORS[this.windDir];
      for (const link of this.links) {
        const a = this.getNode(link.fromId);
        const b = this.getNode(link.toId);
        if (!a || !b) {
          link.active = false;
          continue;
        }
        const mx = (a.gx + b.gx) * 0.5;
        const my = (a.gy + b.gy) * 0.5;
        const midInMist = this.mistZones.some(
          (m) => m.alpha > 0.25 && Math.hypot(mx - m.gx, my - m.gy) <= m.radius * 0.92
        );
        link.blockedByMist = a.inMist || b.inMist || midInMist;
        if (this.phase === "day" && this.windStrength === "gust") {
          const eastFrom = a.gx <= b.gx ? a : b;
          const eastTo = a.gx <= b.gx ? b : a;
          const dx = eastTo.gx - eastFrom.gx;
          const dy = eastTo.gy - eastFrom.gy;
          const dist = Math.hypot(dx, dy) || 1;
          const dot = dx / dist * windVec.dx + dy / dist * windVec.dy;
          link.blockedByWind = dot < -0.45 || dist > 1.72 && Math.abs(dot) < 0.28;
        } else {
          link.blockedByWind = false;
        }
        const fueled = (a.kind !== "tower" || a.fuel > 0) && (b.kind !== "tower" || b.fuel > 0);
        link.active = fueled && !link.blockedByMist && !link.blockedByWind;
        if (link.active) {
          if (a.kind === "tower") a.lit = true;
          if (b.kind === "tower") b.lit = true;
        }
      }
      for (const threat of this.threats) {
        if (threat.delivering) continue;
        if (threat.code !== this.selectedCode) continue;
        const path = this.findValidPath(threat.passId, "beijing");
        if (path) {
          threat.delivering = true;
          threat.deliveryProgress = 0;
          threat.deliveryPath = path;
          this.emit("sfx", "beacon_lit");
          if (this.tutorialStep === 1) {
            this.tutorialStep = 2;
          }
        }
      }
    }
    findValidPath(startId, targetId) {
      const queue = [{ id: startId, path: [startId] }];
      const visited = /* @__PURE__ */ new Set([startId]);
      while (queue.length > 0) {
        const curr = queue.shift();
        if (curr.id === targetId) return curr.path;
        for (const link of this.links) {
          if (!link.active) continue;
          let nextId = null;
          if (link.fromId === curr.id) nextId = link.toId;
          else if (link.toId === curr.id) nextId = link.fromId;
          if (nextId && !visited.has(nextId)) {
            visited.add(nextId);
            queue.push({ id: nextId, path: [...curr.path, nextId] });
          }
        }
      }
      return null;
    }
    onThreatDelivered(threat) {
      const speedBonus = Math.round(threat.timeRemaining / threat.maxTime * 100);
      const points = 120 + threat.code * 40 + speedBonus;
      this.score += points;
      this.signalsDelivered += 1;
      this.wave = 1 + Math.floor(this.signalsDelivered / 3);
      this.updateHighScore();
      this.emit("sfx", "signal_delivered");
      this.emit("signalDelivered", { code: threat.code, points, passId: threat.passId });
      this.emit("toast", `Beijing alerted! +${points} pts (${SIGNAL_CODE_INFO[threat.code].name} repelled)`);
      if (this.tutorialStep < 3) {
        this.completeTutorial();
      }
      this.emitState();
    }
    completeTutorial() {
      this.tutorialStep = 3;
      this.triggerEduOnce("welcome_network");
      this.nextThreatTimer = 3.5;
      this.nextMistTimer = 11;
      this.nextCaravanTimer = 16;
    }
    onThreatExpired(threat) {
      const damage = 15 + threat.code * 5;
      this.garrisonHp = Math.max(0, this.garrisonHp - damage);
      this.emit("sfx", "raid_hit");
      this.emit("raidHit", { passId: threat.passId, damage });
      this.emit("toast", `Surprise raid! Outer pass hit (-${damage} Garrison)`);
      if (this.garrisonHp <= 0) {
        this.screen = "gameover";
        this.updateHighScore();
      }
      this.emitState();
    }
    spawnThreat(passId, code, durationSec) {
      this.threats.push({
        id: `threat_${this.idCounter++}`,
        passId,
        code,
        label: SIGNAL_CODE_INFO[code].threatTitle,
        timeRemaining: durationSec,
        maxTime: durationSec,
        delivering: false,
        deliveryProgress: 0,
        deliveryPath: []
      });
    }
    spawnRandomThreat() {
      const passes = ["pass_north", "pass_mid", "pass_south"];
      const busy = new Set(this.threats.map((t) => t.passId));
      const available = passes.filter((p) => !busy.has(p));
      if (available.length === 0) return;
      const passId = available[Math.floor(Math.random() * available.length)];
      const maxCode = this.wave >= 2 ? 3 : 2;
      const code = 1 + Math.floor(Math.random() * maxCode);
      const duration = Math.max(22, 36 - this.wave * 1.4);
      this.spawnThreat(passId, code, duration);
      this.emit("sfx", "raid_alert");
      const passNode = this.getNode(passId);
      this.emit("toast", `Alarm at ${passNode?.name ?? "Pass"}: Code ${code} (${SIGNAL_CODE_INFO[code].name})!`);
      this.emitState();
    }
    shiftWind() {
      const dir = WIND_DIRS[Math.floor(Math.random() * WIND_DIRS.length)];
      const roll = Math.random();
      const strength = roll < 0.3 ? "calm" : roll < 0.6 ? "breeze" : "gust";
      this.windDir = dir;
      this.windStrength = strength;
      if (strength === "gust" && this.phase === "day") {
        this.emit("sfx", "mist", 1.15);
        this.emit("toast", `Strong ${dir} mountain gust! Watch for smoke drift.`);
        this.triggerEduOnce("wind_drift");
      }
      this.evaluateNetwork();
      this.emitState();
    }
    spawnMist() {
      const spec = MIST_CORRIDORS[Math.floor(Math.random() * MIST_CORRIDORS.length)];
      this.mistZones.push({
        id: `mist_${this.idCounter++}`,
        gx: spec.gx,
        gy: spec.gy,
        radius: spec.radius,
        timeRemaining: 17,
        maxTime: 17,
        alpha: 0.05
      });
      this.emit("sfx", "mist");
      this.emit("toast", "Mountain mist rolling in! Reroute around the fog.");
      this.triggerEduOnce("mountain_mist");
      this.evaluateNetwork();
      this.emitState();
    }
    spawnCaravan() {
      const route = CARAVAN_ROUTES[Math.floor(Math.random() * CARAVAN_ROUTES.length)];
      this.caravans.push({
        id: `caravan_${this.idCounter++}`,
        waypoints: route,
        segmentIndex: 0,
        segmentT: 0,
        gx: route[0].gx,
        gy: route[0].gy,
        collected: false,
        fuelBonus: 38
      });
      this.emit("sfx", "caravan", 0.9);
      this.emit("toast", "Harvest Tribute Caravan spotted! Tap it to restock firewood.");
      this.triggerEduOnce("harvest_caravan");
      this.emitState();
    }
    triggerEduOnce(topic) {
      if (this.shownEduTopics.has(topic)) return;
      this.shownEduTopics.add(topic);
      this.paused = true;
      this.emit("eduDialog", topic);
      this.emitState();
    }
    updateHighScore() {
      if (this.score > this.highScore) {
        this.highScore = this.score;
      }
    }
    emitState() {
      this.emit("stateChange", this.getSnapshot());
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

  // src/systems/AudioSystem.ts
  var SFX_FILES = {
    connect: "assets/audio/sfx_connect.wav",
    disconnect: "assets/audio/sfx_disconnect.wav",
    beacon_lit: "assets/audio/sfx_beacon_lit.wav",
    signal_delivered: "assets/audio/sfx_signal_delivered.wav",
    raid_alert: "assets/audio/sfx_raid_alert.wav",
    raid_hit: "assets/audio/sfx_raid_hit.wav",
    caravan: "assets/audio/sfx_caravan.wav",
    mist: "assets/audio/sfx_mist.wav",
    click: "assets/audio/sfx_click.wav"
  };
  var AudioSystem = class {
    audio;
    loaded = false;
    bgmStarted = false;
    crackleAccum = 0;
    noiseBuffer = null;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "ming_beacon_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async unlockAndStart() {
      this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load({
          bgm: "assets/audio/bgm_frontier.mp3",
          ...SFX_FILES
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 900 });
      }
    }
    playSfx(name, rate = 1) {
      if (!this.loaded) return;
      this.audio.playSfx(name, { rate, jitter: 0.04 });
    }
    toggleMute() {
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    /**
     * Dynamic wood-burning & crackling ember audio that pitches higher
     * as the lowest fueled lit watchtower approaches empty.
     */
    updateEmberCrackle(dt, litCount, lowestFuelRatio) {
      if (litCount <= 0 || this.audio.isMuted()) return;
      const ctx = this.audio.context;
      const sfxGain = this.audio.sfxGain;
      if (!ctx || !sfxGain || ctx.state !== "running") return;
      if (!this.noiseBuffer) {
        const len = Math.floor(ctx.sampleRate * 0.09);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
        }
        this.noiseBuffer = buf;
      }
      const urgency = Math.max(0, Math.min(1, 1 - lowestFuelRatio));
      const interval = 0.42 - urgency * 0.24;
      this.crackleAccum += dt;
      if (this.crackleAccum < interval) return;
      this.crackleAccum = 0;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      const baseFreq = 900 + urgency * 1700 + (Math.random() - 0.5) * 320;
      filter.frequency.setValueAtTime(Math.max(400, baseFreq), now);
      filter.Q.setValueAtTime(3.2 + urgency * 3.5, now);
      const gain = ctx.createGain();
      const peak = (0.045 + Math.min(litCount, 5) * 8e-3) * (1 + urgency * 0.7);
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 6e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.065);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(sfxGain);
      src.start(now);
      src.stop(now + 0.08);
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var GameScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    bgImage;
    nightTint;
    gridGfx;
    linkGfx;
    fxGfx;
    dragGfx;
    nodeVisuals = /* @__PURE__ */ new Map();
    mistSprites = /* @__PURE__ */ new Map();
    caravanSprites = /* @__PURE__ */ new Map();
    selectedNodeId = null;
    draggingFromId = null;
    pointerWorld = { x: 0, y: 0 };
    boardRect = { x: 80, y: 90, w: 960, h: 520, scale: 1 };
    nightAlpha = 0;
    animTime = 0;
    puffs = [];
    windStreaks = [];
    puffSpawnTimer = 0;
    onResizeBound;
    onDeliveredBound;
    onRaidHitBound;
    onCaravanBound;
    constructor() {
      super({ key: "GameScene" });
    }
    attachSystems(sim, audio) {
      this.sim = sim;
      this.audio = audio;
    }
    preload() {
      this.load.image("frontier_map", "assets/backgrounds/frontier_map.png");
      this.load.spritesheet("watchtower", "assets/sprites/watchtower_2x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("outer_pass", "assets/sprites/outer_pass.png");
      this.load.image("beijing_garrison", "assets/sprites/beijing_garrison.png");
      this.load.image("caravan", "assets/sprites/caravan.png");
      this.load.image("mist_cloud", "assets/sprites/mist_cloud.png");
    }
    create() {
      this.selectedNodeId = null;
      this.draggingFromId = null;
      this.puffs = [];
      this.windStreaks = [];
      this.nodeVisuals.clear();
      this.mistSprites.clear();
      this.caravanSprites.clear();
      this.bgImage = this.add.image(0, 0, "frontier_map").setOrigin(0.5, 0.5).setDepth(0);
      this.gridGfx = this.add.graphics().setDepth(2);
      this.linkGfx = this.add.graphics().setDepth(5);
      this.nightTint = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 923948, 0).setOrigin(0, 0).setDepth(4);
      this.dragGfx = this.add.graphics().setDepth(9);
      this.fxGfx = this.add.graphics().setDepth(18);
      this.buildNodeVisuals();
      for (let i = 0; i < 18; i++) {
        this.windStreaks.push({
          x: Math.random() * this.scale.width,
          y: Math.random() * this.scale.height,
          len: 36 + Math.random() * 52,
          speed: 45 + Math.random() * 55,
          alpha: 0.12 + Math.random() * 0.16
        });
      }
      this.layoutBoard(this.scale.width, this.scale.height);
      this.input.on("pointerdown", (pointer) => {
        void this.audio.unlockAndStart();
        if (this.sim.screen !== "playing" || this.sim.paused) return;
        this.pointerWorld.x = pointer.x;
        this.pointerWorld.y = pointer.y;
        const hitCaravan = this.findCaravanAt(pointer.x, pointer.y);
        if (hitCaravan) {
          this.sim.collectCaravan(hitCaravan);
          return;
        }
        const hitNode = this.findNodeAt(pointer.x, pointer.y);
        if (hitNode) {
          if (this.selectedNodeId && this.selectedNodeId !== hitNode.id) {
            const res = this.sim.toggleLink(this.selectedNodeId, hitNode.id);
            if (res !== "invalid") {
              this.selectedNodeId = hitNode.id;
              this.draggingFromId = hitNode.id;
              return;
            }
          }
          this.selectedNodeId = hitNode.id;
          this.draggingFromId = hitNode.id;
        } else {
          const hitLink = this.findLinkAt(pointer.x, pointer.y);
          if (hitLink) {
            this.sim.toggleLink(hitLink.fromId, hitLink.toId);
          }
          this.selectedNodeId = null;
          this.draggingFromId = null;
        }
      });
      this.input.on("pointermove", (pointer) => {
        this.pointerWorld.x = pointer.x;
        this.pointerWorld.y = pointer.y;
      });
      this.input.on("pointerup", (pointer) => {
        if (!this.draggingFromId || this.sim.screen !== "playing" || this.sim.paused) {
          this.draggingFromId = null;
          return;
        }
        const target = this.findNodeAt(pointer.x, pointer.y);
        if (target && target.id !== this.draggingFromId) {
          const res = this.sim.toggleLink(this.draggingFromId, target.id);
          if (res !== "invalid") {
            this.selectedNodeId = target.id;
          }
        }
        this.draggingFromId = null;
      });
      this.onDeliveredBound = ({ points }) => {
        const b = this.sim.getNode("beijing");
        if (b) {
          const pt = this.gridToScreen(b.gx, b.gy);
          this.spawnFloatingText(pt.x, pt.y - 36, `+${points} pts!`, "#f7e5b7", "#2e7a5e");
        }
      };
      this.onRaidHitBound = ({ passId, damage }) => {
        const p = this.sim.getNode(passId);
        if (p) {
          const pt = this.gridToScreen(p.gx, p.gy);
          this.spawnFloatingText(pt.x, pt.y - 32, `-${damage} Garrison!`, "#fff2e8", "#c63b27");
        }
        this.cameras.main.shake(280, 9e-3);
      };
      this.onCaravanBound = ({ gx, gy, fuelBonus }) => {
        const pt = this.gridToScreen(gx, gy);
        this.spawnFloatingText(pt.x, pt.y - 26, `+${fuelBonus} Firewood & Herbs!`, "#fff8e1", "#2e7a5e");
      };
      this.sim.on("signalDelivered", this.onDeliveredBound);
      this.sim.on("raidHit", this.onRaidHitBound);
      this.sim.on("caravanCollected", this.onCaravanBound);
      this.onResizeBound = (gameSize) => {
        this.layoutBoard(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) this.scale.off("resize", this.onResizeBound);
        if (this.onDeliveredBound) this.sim.off("signalDelivered", this.onDeliveredBound);
        if (this.onRaidHitBound) this.sim.off("raidHit", this.onRaidHitBound);
        if (this.onCaravanBound) this.sim.off("caravanCollected", this.onCaravanBound);
      });
    }
    buildNodeVisuals() {
      for (const node of this.sim.nodes) {
        let sprite;
        if (node.kind === "tower") {
          sprite = this.add.sprite(0, 0, "watchtower", 0).setOrigin(0.5, 0.72).setDepth(10);
        } else if (node.kind === "pass") {
          sprite = this.add.image(0, 0, "outer_pass").setOrigin(0.5, 0.56).setDepth(11);
        } else {
          sprite = this.add.image(0, 0, "beijing_garrison").setOrigin(0.5, 0.54).setDepth(11);
        }
        const label = this.add.text(0, 0, node.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#1e2832",
          backgroundColor: "rgba(246, 237, 214, 0.88)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 0).setDepth(14);
        const threatBadge = this.add.text(0, 0, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#fff8eb",
          backgroundColor: "#c63b27",
          padding: { x: 6, y: 3 }
        }).setOrigin(0, 1).setDepth(20).setVisible(false);
        this.nodeVisuals.set(node.id, { id: node.id, sprite, label, threatBadge });
      }
    }
    layoutBoard(width, height) {
      const mapRatio = 2048 / 1024;
      const viewRatio = width / Math.max(1, height);
      let bgW = width;
      let bgH = height;
      if (viewRatio > mapRatio) {
        bgH = width / mapRatio;
      } else {
        bgW = height * mapRatio;
      }
      this.bgImage.setPosition(width / 2, height / 2).setDisplaySize(bgW, bgH);
      this.nightTint.setSize(width, height);
      const isNarrow = width < 680;
      const isShort = height < 460;
      const topPad = isShort ? 58 : isNarrow ? 106 : 86;
      const bottomPad = isShort ? 62 : isNarrow ? 94 : 84;
      const sidePad = isNarrow ? 38 : 74;
      const availW = Math.max(220, width - sidePad * 2);
      const availH = Math.max(180, height - topPad - bottomPad);
      const targetAspect = 1.55;
      let bw = availW;
      let bh = bw / targetAspect;
      if (bh > availH) {
        bh = availH;
        bw = Math.min(availW, bh * targetAspect);
      }
      this.boardRect = {
        x: (width - bw) / 2,
        y: topPad + (availH - bh) / 2,
        w: bw,
        h: bh,
        scale: Math.max(0.55, Math.min(1.18, Math.min(bw / 860, bh / 480)))
      };
      const s = this.boardRect.scale;
      for (const node of this.sim.nodes) {
        const vis = this.nodeVisuals.get(node.id);
        if (!vis) continue;
        const pt = this.gridToScreen(node.gx, node.gy);
        vis.sprite.setPosition(pt.x, pt.y);
        if (node.kind === "tower") {
          vis.sprite.setScale(0.24 * s);
        } else if (node.kind === "pass") {
          vis.sprite.setScale(0.31 * s);
        } else {
          vis.sprite.setScale(0.38 * s);
        }
        const labelOffsetY = (node.kind === "tower" ? 25 : 34) * s;
        vis.label.setPosition(pt.x, pt.y + labelOffsetY);
        vis.label.setFontSize(Math.max(10, Math.round(13 * s)));
        vis.label.setVisible(node.kind !== "tower" || width >= 540);
        vis.threatBadge.setPosition(Math.max(8, pt.x - 32 * s), pt.y - 34 * s);
      }
      this.drawBlueprintGrid();
    }
    gridToScreen(gx, gy) {
      const nx = gx / (GRID_COLS - 1);
      const ny = gy / (GRID_ROWS - 1);
      return {
        x: this.boardRect.x + nx * this.boardRect.w,
        y: this.boardRect.y + ny * this.boardRect.h
      };
    }
    drawBlueprintGrid() {
      this.gridGfx.clear();
      this.gridGfx.lineStyle(1.2, 2308173, 0.16);
      for (let i = 0; i < this.sim.nodes.length; i++) {
        for (let j = i + 1; j < this.sim.nodes.length; j++) {
          const a = this.sim.nodes[i];
          const b = this.sim.nodes[j];
          if (!this.sim.canLink(a.id, b.id)) continue;
          const pa = this.gridToScreen(a.gx, a.gy);
          const pb = this.gridToScreen(b.gx, b.gy);
          this.drawDashedLine(this.gridGfx, pa.x, pa.y, pb.x, pb.y, 5, 7);
        }
      }
    }
    drawDashedLine(gfx, x1, y1, x2, y2, dash, gap) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;
      const ux = dx / dist;
      const uy = dy / dist;
      let pos = 0;
      while (pos < dist) {
        const end = Math.min(pos + dash, dist);
        gfx.beginPath();
        gfx.moveTo(x1 + ux * pos, y1 + uy * pos);
        gfx.lineTo(x1 + ux * end, y1 + uy * end);
        gfx.strokePath();
        pos += dash + gap;
      }
    }
    findNodeAt(x, y) {
      const hitRadius = Math.max(30, 38 * this.boardRect.scale);
      let best = null;
      let bestDist = hitRadius;
      for (const node of this.sim.nodes) {
        const pt = this.gridToScreen(node.gx, node.gy);
        const d = Math.hypot(x - pt.x, y - pt.y);
        if (d < bestDist) {
          bestDist = d;
          best = node;
        }
      }
      return best;
    }
    findCaravanAt(x, y) {
      const hitRadius = Math.max(32, 42 * this.boardRect.scale);
      for (const c of this.sim.caravans) {
        if (c.collected) continue;
        const pt = this.gridToScreen(c.gx, c.gy);
        if (Math.hypot(x - pt.x, y - pt.y) <= hitRadius) {
          return c.id;
        }
      }
      return null;
    }
    findLinkAt(x, y) {
      const threshold = 16;
      for (const link of this.sim.links) {
        const a = this.sim.getNode(link.fromId);
        const b = this.sim.getNode(link.toId);
        if (!a || !b) continue;
        const pa = this.gridToScreen(a.gx, a.gy);
        const pb = this.gridToScreen(b.gx, b.gy);
        const d = this.pointToSegmentDist(x, y, pa.x, pa.y, pb.x, pb.y);
        if (d <= threshold) return link;
      }
      return null;
    }
    pointToSegmentDist(px, py, x1, y1, x2, y2) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const lenSq = dx * dx + dy * dy;
      if (lenSq === 0) return Math.hypot(px - x1, py - y1);
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
      return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
    }
    spawnFloatingText(x, y, message, color, bgColor) {
      const txt = this.add.text(x, y, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        backgroundColor: bgColor,
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5, 0.5).setDepth(25);
      this.tweens.add({
        targets: txt,
        y: y - 42,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.1);
      this.animTime += dt;
      this.sim.step(dt);
      const fuelStats = this.sim.getLowestLitFuelRatio();
      if (this.sim.screen === "playing" && !this.sim.paused) {
        this.audio.updateEmberCrackle(dt, fuelStats.litCount, fuelStats.lowestRatio);
      }
      const targetNight = this.sim.phase === "night" ? 0.44 : 0;
      this.nightAlpha += (targetNight - this.nightAlpha) * Math.min(1, dt * 2.5);
      this.nightTint.setAlpha(this.nightAlpha);
      this.syncWatchtowerFrames();
      this.syncMistSprites();
      this.syncCaravanSprites();
      this.renderLinks();
      this.renderDragPreview();
      this.updateAndRenderFX(dt);
    }
    syncWatchtowerFrames() {
      for (const node of this.sim.nodes) {
        const vis = this.nodeVisuals.get(node.id);
        if (!vis) continue;
        if (node.kind === "tower") {
          const sp = vis.sprite;
          sp.setFrame(node.lit ? 1 : 0);
          if (node.inMist) {
            sp.setTint(10465986);
          } else if (node.fuel <= 5) {
            sp.setTint(8945784);
          } else {
            sp.clearTint();
          }
        }
        if (node.kind === "pass") {
          const threat = this.sim.threats.find((t) => t.passId === node.id);
          if (threat) {
            const info = SIGNAL_CODE_INFO[threat.code];
            const sec = Math.max(0, Math.ceil(threat.timeRemaining));
            const status = threat.delivering ? `Relaying Code ${threat.code}!` : `Code ${threat.code}: ${info.name} (${sec}s)`;
            vis.threatBadge.setText(status).setVisible(true);
            vis.threatBadge.setBackgroundColor(threat.delivering ? "#2e7a5e" : "#c63b27");
          } else {
            vis.threatBadge.setVisible(false);
          }
        }
      }
    }
    syncMistSprites() {
      const activeIds = new Set(this.sim.mistZones.map((m) => m.id));
      for (const [id, sp] of this.mistSprites.entries()) {
        if (!activeIds.has(id)) {
          sp.destroy();
          this.mistSprites.delete(id);
        }
      }
      const s = this.boardRect.scale;
      for (const m of this.sim.mistZones) {
        let sp = this.mistSprites.get(m.id);
        if (!sp) {
          sp = this.add.image(0, 0, "mist_cloud").setDepth(15);
          this.mistSprites.set(m.id, sp);
        }
        const pt = this.gridToScreen(m.gx, m.gy);
        const driftX = Math.sin(this.animTime * 0.7 + m.gx) * 8;
        const driftY = Math.cos(this.animTime * 0.55 + m.gy) * 5;
        sp.setPosition(pt.x + driftX, pt.y + driftY);
        sp.setScale(0.88 * s * m.radius);
        sp.setAlpha(0.82 * m.alpha);
        sp.setAngle(Math.sin(this.animTime * 0.3) * 6);
      }
    }
    syncCaravanSprites() {
      const activeIds = new Set(this.sim.caravans.filter((c) => !c.collected).map((c) => c.id));
      for (const [id, entry] of this.caravanSprites.entries()) {
        if (!activeIds.has(id)) {
          entry.sprite.destroy();
          entry.label.destroy();
          this.caravanSprites.delete(id);
        }
      }
      const s = this.boardRect.scale;
      for (const c of this.sim.caravans) {
        if (c.collected) continue;
        let entry = this.caravanSprites.get(c.id);
        if (!entry) {
          const sprite = this.add.image(0, 0, "caravan").setOrigin(0.5, 0.55).setDepth(16);
          const label = this.add.text(0, 0, "Tap: +Firewood", {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "12px",
            fontStyle: "bold",
            color: "#fff9e6",
            backgroundColor: "#2e7a5e",
            padding: { x: 6, y: 2 }
          }).setOrigin(0.5, 1).setDepth(21);
          entry = { sprite, label };
          this.caravanSprites.set(c.id, entry);
        }
        const pt = this.gridToScreen(c.gx, c.gy);
        const bob = Math.sin(this.animTime * 6.5) * 2.5;
        entry.sprite.setPosition(pt.x, pt.y + bob).setScale(0.27 * s);
        entry.label.setPosition(pt.x, pt.y - 26 * s + bob);
      }
    }
    renderLinks() {
      this.linkGfx.clear();
      const isNight = this.sim.phase === "night";
      for (const link of this.sim.links) {
        const a = this.sim.getNode(link.fromId);
        const b = this.sim.getNode(link.toId);
        if (!a || !b) continue;
        const pa = this.gridToScreen(a.gx, a.gy);
        const pb = this.gridToScreen(b.gx, b.gy);
        if (link.blockedByMist) {
          this.linkGfx.lineStyle(3.5, 7311272, 0.78);
          this.drawDashedLine(this.linkGfx, pa.x, pa.y, pb.x, pb.y, 7, 7);
        } else if (link.blockedByWind) {
          this.linkGfx.lineStyle(3.5, 14847270, 0.88);
          this.drawDashedLine(this.linkGfx, pa.x, pa.y, pb.x, pb.y, 8, 6);
        } else if (link.active) {
          const glowColor = isNight ? 16751407 : 12991271;
          this.linkGfx.lineStyle(9, glowColor, isNight ? 0.32 : 0.2);
          this.linkGfx.beginPath();
          this.linkGfx.moveTo(pa.x, pa.y);
          this.linkGfx.lineTo(pb.x, pb.y);
          this.linkGfx.strokePath();
          this.linkGfx.lineStyle(3.5, isNight ? 16765030 : 12991271, 0.94);
          this.linkGfx.beginPath();
          this.linkGfx.moveTo(pa.x, pa.y);
          this.linkGfx.lineTo(pb.x, pb.y);
          this.linkGfx.strokePath();
          const t = this.animTime * 0.55 % 1;
          const fromPt = a.gx <= b.gx ? pa : pb;
          const toPt = a.gx <= b.gx ? pb : pa;
          const bx = fromPt.x + (toPt.x - fromPt.x) * t;
          const by = fromPt.y + (toPt.y - fromPt.y) * t;
          this.linkGfx.fillStyle(isNight ? 16773810 : 16742195, 0.95);
          this.linkGfx.fillCircle(bx, by, 4.2);
        }
      }
    }
    renderDragPreview() {
      this.dragGfx.clear();
      const anchorId = this.draggingFromId ?? this.selectedNodeId;
      if (!anchorId || this.sim.screen !== "playing") return;
      const anchor = this.sim.getNode(anchorId);
      if (!anchor) return;
      const pa = this.gridToScreen(anchor.gx, anchor.gy);
      const s = this.boardRect.scale;
      this.dragGfx.lineStyle(2.5, 14847270, 0.9);
      this.dragGfx.strokeCircle(pa.x, pa.y, 28 * s);
      for (const node of this.sim.nodes) {
        if (!this.sim.canLink(anchor.id, node.id)) continue;
        const pb = this.gridToScreen(node.gx, node.gy);
        const pulse = 0.45 + 0.35 * Math.sin(this.animTime * 5);
        this.dragGfx.lineStyle(2, 3045982, pulse);
        this.dragGfx.strokeCircle(pb.x, pb.y, 25 * s);
      }
      if (this.draggingFromId) {
        this.dragGfx.lineStyle(3, 12991271, 0.78);
        this.dragGfx.beginPath();
        this.dragGfx.moveTo(pa.x, pa.y);
        this.dragGfx.lineTo(this.pointerWorld.x, this.pointerWorld.y);
        this.dragGfx.strokePath();
      }
    }
    updateAndRenderFX(dt) {
      this.fxGfx.clear();
      const s = this.boardRect.scale;
      const isNight = this.sim.phase === "night";
      const windVec = WIND_VECTORS[this.sim.windDir];
      const windMult = this.sim.windStrength === "gust" ? 2.4 : this.sim.windStrength === "breeze" ? 1.2 : 0.4;
      for (const st of this.windStreaks) {
        st.x += windVec.dx * st.speed * windMult * dt;
        st.y += windVec.dy * st.speed * windMult * dt;
        if (st.x < -80) st.x = this.scale.width + 80;
        if (st.x > this.scale.width + 80) st.x = -80;
        if (st.y < -80) st.y = this.scale.height + 80;
        if (st.y > this.scale.height + 80) st.y = -80;
        const streakAlpha = this.sim.windStrength === "gust" ? st.alpha * 1.9 : st.alpha * 0.85;
        this.fxGfx.lineStyle(
          1.4,
          isNight ? 11913699 : 3886430,
          Math.min(0.42, streakAlpha)
        );
        this.fxGfx.beginPath();
        this.fxGfx.moveTo(st.x, st.y);
        this.fxGfx.lineTo(st.x - windVec.dx * st.len, st.y - windVec.dy * st.len);
        this.fxGfx.strokePath();
      }
      for (const node of this.sim.nodes) {
        const pt = this.gridToScreen(node.gx, node.gy);
        if (node.kind === "tower") {
          const ratio = Math.max(0, Math.min(1, node.fuel / node.maxFuel));
          const r = 24 * s;
          this.fxGfx.lineStyle(3.5, 1976370, 0.25);
          this.fxGfx.strokeCircle(pt.x, pt.y + 4 * s, r);
          const color = ratio > 0.5 ? 3045982 : ratio > 0.25 ? 14847270 : 12991271;
          this.fxGfx.lineStyle(3.5, color, 0.92);
          this.fxGfx.beginPath();
          this.fxGfx.arc(
            pt.x,
            pt.y + 4 * s,
            r,
            -Math.PI / 2,
            -Math.PI / 2 + Math.PI * 2 * ratio,
            false
          );
          this.fxGfx.strokePath();
        }
        if (this.sim.screen === "playing" && this.sim.tutorialStep === 0 && node.id === "pass_mid") {
          const pulseR = (30 + Math.sin(this.animTime * 5) * 6) * s;
          this.fxGfx.lineStyle(3, 16757827, 0.95);
          this.fxGfx.strokeCircle(pt.x, pt.y, pulseR);
        }
      }
      for (const threat of this.sim.threats) {
        const pass = this.sim.getNode(threat.passId);
        if (pass) {
          const pt = this.gridToScreen(pass.gx, pass.gy);
          const ratio = Math.max(0, Math.min(1, threat.timeRemaining / threat.maxTime));
          const r = 34 * s;
          this.fxGfx.lineStyle(4.5, 1976370, 0.3);
          this.fxGfx.strokeCircle(pt.x, pt.y, r);
          const arcColor = threat.delivering ? 3045982 : ratio < 0.3 ? 12991271 : 14847270;
          this.fxGfx.lineStyle(4.5, arcColor, 0.95);
          this.fxGfx.beginPath();
          this.fxGfx.arc(pt.x, pt.y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio, false);
          this.fxGfx.strokePath();
        }
        if (threat.delivering && threat.deliveryPath.length >= 2) {
          const segCount = threat.deliveryPath.length - 1;
          const scaled = threat.deliveryProgress * segCount;
          const segIdx = Math.min(segCount - 1, Math.floor(scaled));
          const localT = scaled - segIdx;
          const nA = this.sim.getNode(threat.deliveryPath[segIdx]);
          const nB = this.sim.getNode(threat.deliveryPath[segIdx + 1]);
          if (nA && nB) {
            const pA = this.gridToScreen(nA.gx, nA.gy);
            const pB = this.gridToScreen(nB.gx, nB.gy);
            const ox = pA.x + (pB.x - pA.x) * localT;
            const oy = pA.y + (pB.y - pA.y) * localT;
            this.fxGfx.fillStyle(isNight ? 16766566 : 12991271, 0.32);
            this.fxGfx.fillCircle(ox, oy, 16 * s);
            this.fxGfx.fillStyle(isNight ? 16775372 : 16743209, 0.98);
            this.fxGfx.fillCircle(ox, oy, 8 * s);
          }
        }
      }
      for (const c of this.sim.caravans) {
        if (c.collected) continue;
        const pt = this.gridToScreen(c.gx, c.gy);
        const pr = (22 + Math.sin(this.animTime * 6) * 4) * s;
        this.fxGfx.lineStyle(2.5, 3045982, 0.85);
        this.fxGfx.strokeCircle(pt.x, pt.y, pr);
      }
      this.puffSpawnTimer += dt;
      if (this.puffSpawnTimer >= 0.22) {
        this.puffSpawnTimer = 0;
        const plumeCount = this.sim.selectedCode;
        for (const node of this.sim.nodes) {
          if (!node.lit) continue;
          const pt = this.gridToScreen(node.gx, node.gy);
          for (let k = 0; k < plumeCount; k++) {
            const offsetX = (k - (plumeCount - 1) / 2) * 9 * s;
            this.puffs.push({
              x: pt.x + offsetX,
              y: pt.y - 20 * s,
              vx: (isNight ? 0 : windVec.dx * 16 * windMult) + (Math.random() - 0.5) * 6,
              vy: -22 - Math.random() * 14,
              age: 0,
              life: isNight ? 0.85 : 1.35,
              radius: (isNight ? 3.5 : 5.5) * s,
              isFire: isNight
            });
          }
        }
      }
      for (let i = this.puffs.length - 1; i >= 0; i--) {
        const p = this.puffs[i];
        p.age += dt;
        if (p.age >= p.life) {
          this.puffs.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const k = p.age / p.life;
        if (p.isFire) {
          this.fxGfx.fillStyle(k < 0.4 ? 16770180 : 16739115, (1 - k) * 0.9);
          this.fxGfx.fillCircle(p.x, p.y, p.radius * (1 - k * 0.5));
        } else {
          this.fxGfx.fillStyle(4871522, (1 - k) * 0.45);
          this.fxGfx.fillCircle(p.x, p.y, p.radius * (1 + k * 1.4));
        }
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    constructor(sim, audio, onStartRequested, onRestartRequested) {
      this.onStartRequested = onStartRequested;
      this.onRestartRequested = onRestartRequested;
      this.sim = sim;
      this.audio = audio;
      this.isTouch = window.matchMedia?.("(pointer: coarse)").matches ?? false;
      this.hudTop = document.getElementById("hud-top");
      this.hudBottom = document.getElementById("hud-bottom");
      this.titleOverlay = document.getElementById("title-overlay");
      this.titleHighScore = document.getElementById("title-highscore");
      this.eduModal = document.getElementById("edu-modal");
      this.legendModal = document.getElementById("legend-modal");
      this.gameoverModal = document.getElementById("gameover-modal");
      this.hpFill = document.getElementById("hp-fill");
      this.hudScore = document.getElementById("hud-score");
      this.hudWave = document.getElementById("hud-wave");
      this.phasePill = document.getElementById("phase-pill");
      this.phaseIcon = document.getElementById("phase-icon");
      this.phaseText = document.getElementById("phase-text");
      this.windArrow = document.getElementById("wind-arrow");
      this.windText = document.getElementById("wind-text");
      this.btnMute = document.getElementById("btn-mute");
      this.tutorialBanner = document.getElementById("tutorial-banner");
      this.tutStep = document.getElementById("tut-step");
      this.tutText = document.getElementById("tut-text");
      this.eventToast = document.getElementById("event-toast");
      this.codeButtons = document.querySelectorAll(".code-btn");
      this.codeSubs = [
        document.getElementById("code-sub-1"),
        document.getElementById("code-sub-2"),
        document.getElementById("code-sub-3")
      ];
      this.bindControls();
      this.bindSimEvents();
      this.updateLegendCopy();
      this.renderState(this.sim.getSnapshot());
    }
    onStartRequested;
    onRestartRequested;
    sim;
    audio;
    toastTimeout = null;
    isTouch = false;
    // DOM elements
    hudTop;
    hudBottom;
    titleOverlay;
    titleHighScore;
    eduModal;
    legendModal;
    gameoverModal;
    hpFill;
    hudScore;
    hudWave;
    phasePill;
    phaseIcon;
    phaseText;
    windArrow;
    windText;
    btnMute;
    tutorialBanner;
    tutStep;
    tutText;
    eventToast;
    codeButtons;
    codeSubs;
    updateLegendCopy() {
      const el = document.getElementById("legend-controls-copy");
      if (!el) return;
      el.textContent = this.isTouch ? "Tap two adjacent watchtowers (or drag between them) to wire or remove a relay link. Tap a Harvest Caravan to restock firewood!" : "Click & drag (or click two adjacent watchtowers) to wire or remove a relay link. Click a Harvest Caravan to restock firewood! Keys 1/2/3 switch signal codes.";
    }
    bindControls() {
      document.getElementById("btn-start")?.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.audio.playSfx("click");
        this.onStartRequested();
      });
      document.getElementById("btn-restart")?.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.audio.playSfx("click");
        this.onRestartRequested();
      });
      document.getElementById("btn-edu-continue")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.eduModal.classList.remove("visible");
        this.sim.resume();
      });
      document.getElementById("btn-legend")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.legendModal.classList.add("visible");
        if (this.sim.screen === "playing") this.sim.pause();
      });
      document.getElementById("btn-legend-close")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.legendModal.classList.remove("visible");
        if (this.sim.screen === "playing" && !this.eduModal.classList.contains("visible")) {
          this.sim.resume();
        }
      });
      document.getElementById("btn-clear-links")?.addEventListener("click", () => {
        this.sim.clearAllLinks();
      });
      document.getElementById("btn-skip-tut")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.skipTutorial();
      });
      this.btnMute.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Sound: On";
      });
      this.codeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const code = Number(btn.dataset.code);
          this.sim.setSignalCode(code);
        });
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing" || this.sim.paused) return;
        if (e.key === "1") this.sim.setSignalCode(1);
        else if (e.key === "2") this.sim.setSignalCode(2);
        else if (e.key === "3") this.sim.setSignalCode(3);
        else if (e.key === "c" || e.key === "C") this.sim.clearAllLinks();
      });
    }
    bindSimEvents() {
      this.sim.on("stateChange", (snap) => this.renderState(snap));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("eduDialog", (topic) => this.showEduDialog(topic));
      this.sim.on("sfx", (name, rate) => this.audio.playSfx(name, rate));
    }
    showToast(msg) {
      this.eventToast.textContent = msg;
      this.eventToast.classList.add("visible");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.eventToast.classList.remove("visible");
        this.toastTimeout = null;
      }, 3400);
    }
    showEduDialog(topic) {
      const data = EDU_DIALOGS[topic];
      if (!data) return;
      document.getElementById("edu-kicker").textContent = data.kicker;
      document.getElementById("edu-title").textContent = data.title;
      document.getElementById("edu-body").textContent = data.body;
      document.getElementById("edu-vocab-term").textContent = data.vocabTerm;
      document.getElementById("edu-vocab-def").textContent = ` ${data.vocabDef}`;
      document.getElementById("edu-realworld").textContent = data.realWorld;
      this.eduModal.classList.add("visible");
    }
    renderState(snap) {
      this.titleHighScore.textContent = `Best Record: ${snap.highScore} pts`;
      this.btnMute.textContent = this.audio.isMuted() ? "Muted" : "Sound: On";
      const playing = snap.screen === "playing";
      this.titleOverlay.classList.toggle("visible", snap.screen === "title");
      this.hudTop.classList.toggle("visible", playing);
      this.hudBottom.classList.toggle("visible", playing);
      this.gameoverModal.classList.toggle("visible", snap.screen === "gameover");
      if (snap.screen === "gameover") {
        document.getElementById("go-score").textContent = String(snap.score);
        document.getElementById("go-best").textContent = String(snap.highScore);
        document.getElementById("go-delivered").textContent = String(snap.signalsDelivered);
        document.getElementById("go-caravans").textContent = String(snap.caravansCollected);
        const rank = snap.score >= 1500 ? "Grand Frontier Marshall \u2014 Beijing stands secure!" : snap.score >= 700 ? "Seasoned Pass Commander \u2014 Strong relay discipline." : "Apprentice Signal Officer \u2014 Keep watching wind & firewood!";
        document.getElementById("gameover-rank").textContent = rank;
      }
      this.hpFill.style.width = `${Math.max(0, Math.min(100, snap.garrisonHp))}%`;
      this.hudScore.textContent = String(snap.score);
      this.hudWave.textContent = String(snap.wave);
      const isNight = snap.phase === "night";
      this.phasePill.classList.toggle("night", isNight);
      this.phaseIcon.textContent = isNight ? "\u263E" : "\u2600";
      this.phaseText.textContent = isNight ? "Night \xB7 Fire" : "Day \xB7 Smoke";
      const vec = WIND_VECTORS[snap.windDir];
      this.windArrow.style.transform = `rotate(${vec.angleDeg}deg)`;
      const strengthLabel = snap.windStrength === "gust" ? "Gust!" : snap.windStrength === "breeze" ? "Breeze" : "Calm";
      this.windText.textContent = `${snap.windDir} \xB7 ${strengthLabel}`;
      this.windText.classList.toggle("wind-strong", snap.windStrength === "gust" && !isNight);
      this.codeButtons.forEach((btn) => {
        const code = Number(btn.dataset.code);
        btn.classList.toggle("active", code === snap.selectedCode);
      });
      this.codeSubs[0].textContent = isNight ? "1 Torch" : "1 Plume";
      this.codeSubs[1].textContent = isNight ? "2 Torches" : "2 Plumes";
      this.codeSubs[2].textContent = isNight ? "3 Torches" : "3 Plumes";
      if (playing && snap.tutorialStep < 3 && !snap.paused) {
        const step = TUTORIAL_STEPS[snap.tutorialStep];
        this.tutStep.textContent = step.stepLabel;
        this.tutText.textContent = this.isTouch ? step.touch : step.desktop;
        this.tutorialBanner.classList.add("visible");
      } else {
        this.tutorialBanner.classList.remove("visible");
      }
    }
  };

  // src/main.ts
  var HIGH_SCORE_KEY = "ming_beacon_high_score";
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready.catch(() => void 0);
    }
    const sim = new Simulation();
    const audio = new AudioSystem();
    const scene = new GameScene();
    scene.attachSystems(sim, audio);
    const savedHigh = await loadState(HIGH_SCORE_KEY, 0);
    sim.setHighScore(Number.isFinite(savedHigh) ? savedHigh : 0);
    let lastSavedHigh = sim.highScore;
    sim.on("stateChange", (snap) => {
      if (snap.highScore > lastSavedHigh) {
        lastSavedHigh = snap.highScore;
        void saveState(HIGH_SCORE_KEY, lastSavedHigh);
      }
    });
    registerAutoSave(() => ({ [HIGH_SCORE_KEY]: sim.highScore }), { intervalMs: 15e3 });
    const startGame = () => {
      sim.startNewGame(false);
    };
    const restartGame = () => {
      sim.startNewGame(true);
    };
    new HudController(sim, audio, startGame, restartGame);
    const container = document.getElementById("game-container");
    const config = {
      type: import_phaser2.default.AUTO,
      parent: container,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1b242d",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    };
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
      },
      pause() {
        sim.pause();
      },
      resume() {
        sim.resume();
      },
      startGame,
      restartGame
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLU1DRjNFTS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL2RhdGEvbWFwQ29uZmlnLnRzIiwgIi4uL3NyYy9kYXRhL2VkdWNhdGlvbi50cyIsICIuLi9zcmMvc3lzdGVtcy9TaW11bGF0aW9uLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvQXVkaW9TeXN0ZW0udHMiLCAiLi4vc3JjL3NjZW5lcy9HYW1lU2NlbmUudHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlLCByZWdpc3RlckF1dG9TYXZlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBTaW11bGF0aW9uIH0gZnJvbSAnLi9zeXN0ZW1zL1NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQXVkaW9TeXN0ZW0gfSBmcm9tICcuL3N5c3RlbXMvQXVkaW9TeXN0ZW0nO1xuaW1wb3J0IHsgR2FtZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvR2FtZVNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5jb25zdCBISUdIX1NDT1JFX0tFWSA9ICdtaW5nX2JlYWNvbl9oaWdoX3Njb3JlJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBsb2NhbCBPRkwgU3BlY3RyYWwgZm9udCB0byBsb2FkIGJlZm9yZSByZW5kZXJpbmcgY2FudmFzIHRleHRcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBTaW11bGF0aW9uKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvU3lzdGVtKCk7XG4gIGNvbnN0IHNjZW5lID0gbmV3IEdhbWVTY2VuZSgpO1xuICBzY2VuZS5hdHRhY2hTeXN0ZW1zKHNpbSwgYXVkaW8pO1xuXG4gIC8vIEh5ZHJhdGUgbGlmZXRpbWUgaGlnaCBzY29yZSBzYWZlbHkgdmlhIEBwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm1cbiAgY29uc3Qgc2F2ZWRIaWdoID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oSElHSF9TQ09SRV9LRVksIDApO1xuICBzaW0uc2V0SGlnaFNjb3JlKE51bWJlci5pc0Zpbml0ZShzYXZlZEhpZ2gpID8gc2F2ZWRIaWdoIDogMCk7XG5cbiAgbGV0IGxhc3RTYXZlZEhpZ2ggPSBzaW0uaGlnaFNjb3JlO1xuICBzaW0ub24oJ3N0YXRlQ2hhbmdlJywgKHNuYXApID0+IHtcbiAgICBpZiAoc25hcC5oaWdoU2NvcmUgPiBsYXN0U2F2ZWRIaWdoKSB7XG4gICAgICBsYXN0U2F2ZWRIaWdoID0gc25hcC5oaWdoU2NvcmU7XG4gICAgICB2b2lkIHNhdmVTdGF0ZShISUdIX1NDT1JFX0tFWSwgbGFzdFNhdmVkSGlnaCk7XG4gICAgfVxuICB9KTtcblxuICByZWdpc3RlckF1dG9TYXZlKCgpID0+ICh7IFtISUdIX1NDT1JFX0tFWV06IHNpbS5oaWdoU2NvcmUgfSksIHsgaW50ZXJ2YWxNczogMTUwMDAgfSk7XG5cbiAgY29uc3Qgc3RhcnRHYW1lID0gKCkgPT4ge1xuICAgIHNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICB9O1xuXG4gIGNvbnN0IHJlc3RhcnRHYW1lID0gKCkgPT4ge1xuICAgIHNpbS5zdGFydE5ld0dhbWUodHJ1ZSk7XG4gIH07XG5cbiAgbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBhdWRpbywgc3RhcnRHYW1lLCByZXN0YXJ0R2FtZSk7XG5cbiAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtY29udGFpbmVyJykhO1xuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxYjI0MmQnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBwaGFzZXJHYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChldikgPT4ge1xuICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBzdGF0ZSBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5wYXVzZSgpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnJlc3VtZSgpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lLFxuICAgIHJlc3RhcnRHYW1lLFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IFRvd2VyTm9kZSwgV2luZERpciB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEdSSURfQ09MUyA9IDc7XG5leHBvcnQgY29uc3QgR1JJRF9ST1dTID0gNTtcblxuZXhwb3J0IGludGVyZmFjZSBJbml0aWFsTm9kZVNwZWMge1xuICBpZDogc3RyaW5nO1xuICBuYW1lOiBzdHJpbmc7XG4gIGtpbmQ6ICdwYXNzJyB8ICd0b3dlcicgfCAnZ2Fycmlzb24nO1xuICBneDogbnVtYmVyO1xuICBneTogbnVtYmVyO1xuICBpbml0aWFsRnVlbDogbnVtYmVyO1xufVxuXG4vKipcbiAqIDd4NSBNaW5nIE5vcnRoZXJuIEZyb250aWVyIFdhdGNodG93ZXIgTmV0d29yay5cbiAqIE91dGVyIFBhc3NlcyBvbiB0aGUgd2VzdGVybi9ub3J0aGVybiByaWRnZSAoY29sIDApLFxuICogV2F0Y2h0b3dlcnMgYWNyb3NzIHRoZSBtb3VudGFpbiBwYXNzZXMgKGNvbHMgMS4uNSksXG4gKiBCZWlqaW5nIEdhcnJpc29uIGNpdGFkZWwgb24gdGhlIGVhc3Rlcm4gaGVhcnRsYW5kIChjb2wgNikuXG4gKi9cbmV4cG9ydCBjb25zdCBJTklUSUFMX05PREVTOiBJbml0aWFsTm9kZVNwZWNbXSA9IFtcbiAgLy8gT3V0ZXIgRnJvbnRpZXIgUGFzc2VzIChTb3VyY2VzKVxuICB7IGlkOiAncGFzc19ub3J0aCcsIG5hbWU6ICdHdWJlaWtvdSBQYXNzJywga2luZDogJ3Bhc3MnLCBneDogMCwgZ3k6IDAuNywgaW5pdGlhbEZ1ZWw6IDEwMCB9LFxuICB7IGlkOiAncGFzc19taWQnLCBuYW1lOiAnSnV5b25nIFBhc3MnLCBraW5kOiAncGFzcycsIGd4OiAwLCBneTogMi4wLCBpbml0aWFsRnVlbDogMTAwIH0sXG4gIHsgaWQ6ICdwYXNzX3NvdXRoJywgbmFtZTogJ1lhbm1lbiBQYXNzJywga2luZDogJ3Bhc3MnLCBneDogMCwgZ3k6IDMuMywgaW5pdGlhbEZ1ZWw6IDEwMCB9LFxuXG4gIC8vIElubmVyIE1vdW50YWluIFJpZGdlIFdhdGNodG93ZXJzXG4gIHsgaWQ6ICd0XzFhJywgbmFtZTogJ0Nsb3VkIFJpZGdlJywga2luZDogJ3Rvd2VyJywgZ3g6IDEuNSwgZ3k6IDAuNiwgaW5pdGlhbEZ1ZWw6IDg1IH0sXG4gIHsgaWQ6ICd0XzFiJywgbmFtZTogJ1BpbmUgV2F0Y2gnLCBraW5kOiAndG93ZXInLCBneDogMS41LCBneTogMi4wLCBpbml0aWFsRnVlbDogOTAgfSxcbiAgeyBpZDogJ3RfMWMnLCBuYW1lOiAnU3RvbmUgQ3JhZycsIGtpbmQ6ICd0b3dlcicsIGd4OiAxLjUsIGd5OiAzLjQsIGluaXRpYWxGdWVsOiA4NSB9LFxuXG4gIHsgaWQ6ICd0XzJhJywgbmFtZTogJ0VhZ2xlIFBlYWsnLCBraW5kOiAndG93ZXInLCBneDogMy4wLCBneTogMC43MiwgaW5pdGlhbEZ1ZWw6IDgwIH0sXG4gIHsgaWQ6ICd0XzJiJywgbmFtZTogJ0RyYWdvbiBTcGluZScsIGtpbmQ6ICd0b3dlcicsIGd4OiAzLjAsIGd5OiAxLjcyLCBpbml0aWFsRnVlbDogODUgfSxcbiAgeyBpZDogJ3RfMmMnLCBuYW1lOiAnTWlzdCBWYWxsZXknLCBraW5kOiAndG93ZXInLCBneDogMy4wLCBneTogMi42OCwgaW5pdGlhbEZ1ZWw6IDg1IH0sXG4gIHsgaWQ6ICd0XzJkJywgbmFtZTogJ0lyb24gR2F0ZScsIGtpbmQ6ICd0b3dlcicsIGd4OiAzLjAsIGd5OiAzLjYsIGluaXRpYWxGdWVsOiA4MCB9LFxuXG4gIHsgaWQ6ICd0XzNhJywgbmFtZTogJ05vcnRoIEJlYWNvbicsIGtpbmQ6ICd0b3dlcicsIGd4OiA0LjUsIGd5OiAxLjAsIGluaXRpYWxGdWVsOiA4NSB9LFxuICB7IGlkOiAndF8zYicsIG5hbWU6ICdDZW50cmFsIFJlbGF5Jywga2luZDogJ3Rvd2VyJywgZ3g6IDQuNSwgZ3k6IDIuMSwgaW5pdGlhbEZ1ZWw6IDkwIH0sXG4gIHsgaWQ6ICd0XzNjJywgbmFtZTogJ1NvdXRoIFNwaXJlJywga2luZDogJ3Rvd2VyJywgZ3g6IDQuNSwgZ3k6IDMuMiwgaW5pdGlhbEZ1ZWw6IDg1IH0sXG5cbiAgLy8gRGVzdGluYXRpb25cbiAgeyBpZDogJ2JlaWppbmcnLCBuYW1lOiAnQmVpamluZyBHYXJyaXNvbicsIGtpbmQ6ICdnYXJyaXNvbicsIGd4OiA2LjAsIGd5OiAyLjAsIGluaXRpYWxGdWVsOiAxMDAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBNQVhfTElOS19ESVNUQU5DRV9HUklEID0gMi4wNTtcblxuZXhwb3J0IGNvbnN0IENBUkFWQU5fUk9VVEVTOiBBcnJheTxBcnJheTx7IGd4OiBudW1iZXI7IGd5OiBudW1iZXIgfT4+ID0gW1xuICBbXG4gICAgeyBneDogMC4yLCBneTogMy44IH0sXG4gICAgeyBneDogMS44LCBneTogMy4xIH0sXG4gICAgeyBneDogMy4yLCBneTogMi4yIH0sXG4gICAgeyBneDogNC42LCBneTogMS4zIH0sXG4gICAgeyBneDogNS44LCBneTogMS45IH0sXG4gIF0sXG4gIFtcbiAgICB7IGd4OiAwLjIsIGd5OiAwLjQgfSxcbiAgICB7IGd4OiAxLjcsIGd5OiAxLjIgfSxcbiAgICB7IGd4OiAzLjEsIGd5OiAyLjMgfSxcbiAgICB7IGd4OiA0LjUsIGd5OiAzLjAgfSxcbiAgICB7IGd4OiA1LjgsIGd5OiAyLjEgfSxcbiAgXSxcbl07XG5cbmV4cG9ydCBjb25zdCBNSVNUX0NPUlJJRE9SUzogQXJyYXk8eyBneDogbnVtYmVyOyBneTogbnVtYmVyOyByYWRpdXM6IG51bWJlciB9PiA9IFtcbiAgeyBneDogMy4wLCBneTogMS41LCByYWRpdXM6IDAuODUgfSxcbiAgeyBneDogMy4wLCBneTogMi42LCByYWRpdXM6IDAuODUgfSxcbiAgeyBneDogMS41LCBneTogMi4wLCByYWRpdXM6IDAuOCB9LFxuICB7IGd4OiA0LjUsIGd5OiAyLjEsIHJhZGl1czogMC44IH0sXG5dO1xuXG5leHBvcnQgY29uc3QgV0lORF9WRUNUT1JTOiBSZWNvcmQ8V2luZERpciwgeyBkeDogbnVtYmVyOyBkeTogbnVtYmVyOyBhbmdsZURlZzogbnVtYmVyIH0+ID0ge1xuICBOOiB7IGR4OiAwLCBkeTogLTEsIGFuZ2xlRGVnOiAwIH0sXG4gIE5FOiB7IGR4OiAwLjcwNywgZHk6IC0wLjcwNywgYW5nbGVEZWc6IDQ1IH0sXG4gIEU6IHsgZHg6IDEsIGR5OiAwLCBhbmdsZURlZzogOTAgfSxcbiAgU0U6IHsgZHg6IDAuNzA3LCBkeTogMC43MDcsIGFuZ2xlRGVnOiAxMzUgfSxcbiAgUzogeyBkeDogMCwgZHk6IDEsIGFuZ2xlRGVnOiAxODAgfSxcbiAgU1c6IHsgZHg6IC0wLjcwNywgZHk6IDAuNzA3LCBhbmdsZURlZzogMjI1IH0sXG4gIFc6IHsgZHg6IC0xLCBkeTogMCwgYW5nbGVEZWc6IDI3MCB9LFxuICBOVzogeyBkeDogLTAuNzA3LCBkeTogLTAuNzA3LCBhbmdsZURlZzogMzE1IH0sXG59O1xuXG5leHBvcnQgY29uc3QgV0lORF9ESVJTOiBXaW5kRGlyW10gPSBbJ04nLCAnTkUnLCAnRScsICdTRScsICdTJywgJ1NXJywgJ1cnLCAnTlcnXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxOb2RlcygpOiBUb3dlck5vZGVbXSB7XG4gIHJldHVybiBJTklUSUFMX05PREVTLm1hcCgobikgPT4gKHtcbiAgICBpZDogbi5pZCxcbiAgICBuYW1lOiBuLm5hbWUsXG4gICAga2luZDogbi5raW5kLFxuICAgIGd4OiBuLmd4LFxuICAgIGd5OiBuLmd5LFxuICAgIGZ1ZWw6IG4uaW5pdGlhbEZ1ZWwsXG4gICAgbWF4RnVlbDogMTAwLFxuICAgIGxpdDogZmFsc2UsXG4gICAgaW5NaXN0OiBmYWxzZSxcbiAgfSkpO1xufVxuIiwgImltcG9ydCB7IEVkdURpYWxvZ0NvbnRlbnQsIEVkdVRvcGljSWQsIFNpZ25hbENvZGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTSUdOQUxfQ09ERV9JTkZPOiBSZWNvcmQ8XG4gIFNpZ25hbENvZGUsXG4gIHsgbmFtZTogc3RyaW5nOyBkYXlMYWJlbDogc3RyaW5nOyBuaWdodExhYmVsOiBzdHJpbmc7IHRocmVhdFRpdGxlOiBzdHJpbmcgfVxuPiA9IHtcbiAgMToge1xuICAgIG5hbWU6ICdTY291dCcsXG4gICAgZGF5TGFiZWw6ICcxIFNtb2tlIFBsdW1lJyxcbiAgICBuaWdodExhYmVsOiAnMSBGaXJlIEJlYWNvbicsXG4gICAgdGhyZWF0VGl0bGU6ICdTbWFsbCBTY291dCBQYXJ0eScsXG4gIH0sXG4gIDI6IHtcbiAgICBuYW1lOiAnQ2F2YWxyeScsXG4gICAgZGF5TGFiZWw6ICcyIFNtb2tlIFBsdW1lcycsXG4gICAgbmlnaHRMYWJlbDogJzIgRmlyZSBCZWFjb25zJyxcbiAgICB0aHJlYXRUaXRsZTogJ0Zhc3QgQ2F2YWxyeSBSYWlkJyxcbiAgfSxcbiAgMzoge1xuICAgIG5hbWU6ICdTaWVnZScsXG4gICAgZGF5TGFiZWw6ICczIFNtb2tlIFBsdW1lcycsXG4gICAgbmlnaHRMYWJlbDogJzMgRmlyZSBCZWFjb25zJyxcbiAgICB0aHJlYXRUaXRsZTogJ01ham9yIFNpZWdlIEZvcmNlJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TVEVQUzogQXJyYXk8eyBzdGVwTGFiZWw6IHN0cmluZzsgZGVza3RvcDogc3RyaW5nOyB0b3VjaDogc3RyaW5nIH0+ID0gW1xuICB7XG4gICAgc3RlcExhYmVsOiAnVHV0b3JpYWwgXHUwMEI3IFN0ZXAgMSBvZiAzJyxcbiAgICBkZXNrdG9wOiAnQW4gZW5lbXkgU2NvdXQgKENvZGUgMSkgYXBwZWFyZWQgYXQgSnV5b25nIFBhc3MhIENvbmZpcm0gU2lnbmFsIENvZGUgMSBhdCB0aGUgYm90dG9tLCB0aGVuIGRyYWcgZnJvbSBKdXlvbmcgUGFzcyB0byBhbiBhZGphY2VudCBXYXRjaHRvd2VyLicsXG4gICAgdG91Y2g6ICdBbiBlbmVteSBTY291dCAoQ29kZSAxKSBhcHBlYXJlZCBhdCBKdXlvbmcgUGFzcyEgVGFwIEp1eW9uZyBQYXNzLCB0aGVuIHRhcCBhIG5lYXJieSBXYXRjaHRvd2VyIHRvIHdpcmUgeW91ciBmaXJzdCByZWxheS4nLFxuICB9LFxuICB7XG4gICAgc3RlcExhYmVsOiAnVHV0b3JpYWwgXHUwMEI3IFN0ZXAgMiBvZiAzJyxcbiAgICBkZXNrdG9wOiAnR3JlYXQgbGluayEgS2VlcCB3aXJpbmcgd2F0Y2h0b3dlcnMgZWFzdCBhbGwgdGhlIHdheSB0byB0aGUgQmVpamluZyBHYXJyaXNvbiBzbyB0aGUgc21va2Ugc2lnbmFsIGNhbiB0cmF2ZWwgaG9wLWJ5LWhvcC4nLFxuICAgIHRvdWNoOiAnR3JlYXQgbGluayEgVGFwIGVhY2ggd2F0Y2h0b3dlciBlYXN0d2FyZCB0byBjaGFpbiB5b3VyIHNpZ25hbCBhbGwgdGhlIHdheSB0byB0aGUgQmVpamluZyBHYXJyaXNvbi4nLFxuICB9LFxuICB7XG4gICAgc3RlcExhYmVsOiAnVHV0b3JpYWwgXHUwMEI3IFN0ZXAgMyBvZiAzJyxcbiAgICBkZXNrdG9wOiAnU2lnbmFsIGluIHRyYW5zaXQhIERpc2Nvbm5lY3QgaWRsZSB0b3dlcnMgKGNsaWNrIGEgbGl0IGxpbmsgb3IgcHJlc3MgQ2xlYXIgUmVsYXlzKSB0byBjb25zZXJ2ZSBmaXJld29vZCBmb3IgdGhlIG5leHQgYWxhcm0uJyxcbiAgICB0b3VjaDogJ1NpZ25hbCBpbiB0cmFuc2l0ISBUYXAgYW4gZXhpc3RpbmcgbGluayAob3IgQ2xlYXIgUmVsYXlzKSB3aGVuIGRvbmUgc28geW91ciB0b3dlcnMgc2F2ZSBmaXJld29vZC4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEVEVV9ESUFMT0dTOiBSZWNvcmQ8RWR1VG9waWNJZCwgRWR1RGlhbG9nQ29udGVudD4gPSB7XG4gIHdlbGNvbWVfbmV0d29yazoge1xuICAgIGlkOiAnd2VsY29tZV9uZXR3b3JrJyxcbiAgICBraWNrZXI6ICdNaW5nIEZyb250aWVyIEZpZWxkIEd1aWRlIFx1MDBCNyAxLzUnLFxuICAgIHRpdGxlOiAnTXVsdGktSG9wIEJlYWNvbiBSZWxheXMnLFxuICAgIGJvZHk6ICdBbG9uZyB0aGUgTWluZyBHcmVhdCBXYWxsLCB3YXRjaHRvd2VycyAoRmVuZ3N1aSkgc3Rvb2QgbWlsZXMgYXBhcnQgc28gZ3VhcmRzIGNvdWxkIHBhc3Mgd2FybmluZ3MgaHVuZHJlZHMgb2YgbWlsZXMgdG8gQmVpamluZyBpbiBqdXN0IGEgZmV3IGhvdXJzLiBFYWNoIGxpdCB0b3dlciBidXJucyBmaXJld29vZFx1MjAxNGRpc2Nvbm5lY3QgdW51c2VkIHJvdXRlcyB0byBzYXZlIGZ1ZWwhJyxcbiAgICB2b2NhYlRlcm06ICdNdWx0aS1Ib3AgUmVsYXk6JyxcbiAgICB2b2NhYkRlZjogJ1Bhc3NpbmcgYSBtZXNzYWdlIHN0ZXAtYnktc3RlcCBmcm9tIG9uZSBzdGF0aW9uIHRvIHRoZSBuZXh0IHVudGlsIGl0IHJlYWNoZXMgYSBkaXN0YW50IGhlYWRxdWFydGVycy4nLFxuICAgIHJlYWxXb3JsZDogJ01vZGVybiBpbnRlcm5ldCByb3V0ZXJzIGFuZCBjZWxsIHRvd2VycyBwYXNzIGRhdGEgcGFja2V0cyBob3AtYnktaG9wIGFjcm9zcyBuZXR3b3JrcyB1c2luZyB0aGUgZXhhY3Qgc2FtZSBwcmluY2lwbGUhJyxcbiAgfSxcbiAgd2luZF9kcmlmdDoge1xuICAgIGlkOiAnd2luZF9kcmlmdCcsXG4gICAga2lja2VyOiAnV2VhdGhlciBCcmllZmluZyBcdTAwQjcgMi81JyxcbiAgICB0aXRsZTogJ1dpbmQgVmFuZSAmIFNtb2tlIERyaWZ0JyxcbiAgICBib2R5OiAnQSBzdHJvbmcgbW91bnRhaW4gZ3VzdCBpcyBibG93aW5nISBEdXJpbmcgZGF5dGltZSwgaGVhdnkgd2luZHMgcHVzaCBzbW9rZSBwbHVtZXMgc2lkZXdheXMuIFdhdGNoIHRoZSBXaW5kIFZhbmUgQ29tcGFzcyBhdCB0aGUgdG9wIHJpZ2h0XHUyMDE0bGlua3MgZmlnaHRpbmcgZGlyZWN0bHkgaW50byBhIHN0cm9uZyBoZWFkd2luZCBsb3NlIGNsYXJpdHkgKGFtYmVyIGRhc2hlZCBsaW5lKSBhbmQgbXVzdCBiZSByZXJvdXRlZC4nLFxuICAgIHZvY2FiVGVybTogJ0xpbmUgb2YgU2lnaHQgJiBEcmlmdDonLFxuICAgIHZvY2FiRGVmOiAnQSBjbGVhciB2aXN1YWwgcGF0aCBiZXR3ZWVuIHR3byB0b3dlcnM7IHN0cm9uZyBndXN0cyBiZW5kIHNtb2tlIHBsdW1lcyBvZmYtY291cnNlIHNvIGRpc3RhbnQgdG93ZXJzIGNhbm5vdCBjb3VudCB0aGUgcGx1bWVzLicsXG4gICAgcmVhbFdvcmxkOiAnV2VhdGhlciBiYWxsb29ucywgYWlycG9ydHMsIGFuZCB3aXJlbGVzcyByYWRpbyBlbmdpbmVlcnMgc3RpbGwgbWVhc3VyZSB3aW5kIGFuZCBhdG1vc3BoZXJpYyBpbnRlcmZlcmVuY2Ugd2hlbiBwbGFubmluZyBzaWduYWwgcGF0aHMuJyxcbiAgfSxcbiAgbW91bnRhaW5fbWlzdDoge1xuICAgIGlkOiAnbW91bnRhaW5fbWlzdCcsXG4gICAga2lja2VyOiAnSGF6YXJkIEFsZXJ0IFx1MDBCNyAzLzUnLFxuICAgIHRpdGxlOiAnU3VkZGVuIE1vdW50YWluIE1pc3QnLFxuICAgIGJvZHk6ICdUaGljayB2YWxsZXkgbWlzdCBoYXMgcm9sbGVkIGFjcm9zcyB0aGUgcmlkZ2VzISBBbnkgd2F0Y2h0b3dlciBvciByZWxheSBjb3JyaWRvciBjb3ZlcmVkIGJ5IG1pc3QgY2Fubm90IHNlZSBzbW9rZSBvciBmaXJlIHNpZ25hbHMuIFJlcm91dGUgeW91ciBjaGFpbiBhcm91bmQgdGhlIG1pc3QgYmFuayB1bnRpbCB0aGUgd2luZCBjbGVhcnMgaXQuJyxcbiAgICB2b2NhYlRlcm06ICdSZWR1bmRhbnQgUm91dGluZzonLFxuICAgIHZvY2FiRGVmOiAnSGF2aW5nIGJhY2t1cCBwYXRocyByZWFkeSBzbyBhIG1lc3NhZ2Ugc3RpbGwgYXJyaXZlcyBldmVuIHdoZW4gb25lIGNvcnJpZG9yIGlzIGJsb2NrZWQuJyxcbiAgICByZWFsV29ybGQ6ICdFbWVyZ2VuY3kgY29tbXVuaWNhdGlvbiBuZXR3b3JrcyBhbmQgY2xvdWQgZGF0YSBjZW50ZXJzIGF1dG9tYXRpY2FsbHkgcmVyb3V0ZSBhcm91bmQgc3Rvcm1zIG9yIGJyb2tlbiBjYWJsZXMuJyxcbiAgfSxcbiAgaGFydmVzdF9jYXJhdmFuOiB7XG4gICAgaWQ6ICdoYXJ2ZXN0X2NhcmF2YW4nLFxuICAgIGtpY2tlcjogJ0xvZ2lzdGljcyBVcGRhdGUgXHUwMEI3IDQvNScsXG4gICAgdGl0bGU6ICdIYXJ2ZXN0IFRyaWJ1dGUgQ2FyYXZhbicsXG4gICAgYm9keTogJ0EgTWluZyBzdXBwbHkgY2FyYXZhbiBjYXJyeWluZyBkcmllZCBmaXJld29vZCBhbmQgcmFyZSBmcm9udGllciBoZXJicyBpcyB0cmF2ZWxpbmcgYWxvbmcgdGhlIHBhc3Mgcm9hZCEgQ2xpY2sgb3IgdGFwIHRoZSBtb3ZpbmcgY2FyYXZhbiB3YWdvbiB0byByZXN0b2NrIGZpcmV3b29kIGF0IG5lYXJieSB3YXRjaHRvd2VycyBhbmQgYm9vc3QgR2Fycmlzb24gbW9yYWxlIGJlZm9yZSB3aW50ZXIuJyxcbiAgICB2b2NhYlRlcm06ICdTdXBwbHkgTG9naXN0aWNzOicsXG4gICAgdm9jYWJEZWY6ICdQbGFubmluZyBhbmQgZGVsaXZlcmluZyBlc3NlbnRpYWwgcmVzb3VyY2VzIChsaWtlIGZ1ZWwgYW5kIGZvb2QpIHRvIGtlZXAgYSBuZXR3b3JrIHJ1bm5pbmcgcmVsaWFibHkuJyxcbiAgICByZWFsV29ybGQ6ICdQb3dlciBncmlkcywgaG9zcGl0YWxzLCBhbmQgZGlzYXN0ZXIgcmVsaWVmIHRlYW1zIGRlcGVuZCBvbiBzdGVhZHkgc3VwcGx5IGNoYWlucyB0byBrZWVwIGJhY2t1cCBnZW5lcmF0b3JzIGZ1ZWxlZC4nLFxuICB9LFxuICBuaWdodF9maXJlOiB7XG4gICAgaWQ6ICduaWdodF9maXJlJyxcbiAgICBraWNrZXI6ICdOaWdodCBXYXRjaCBQcm90b2NvbCBcdTAwQjcgNS81JyxcbiAgICB0aXRsZTogJ05pZ2h0dGltZSBGaXJlLVNpZ25hbCBDb2RlcycsXG4gICAgYm9keTogJ05pZ2h0IGhhcyBmYWxsZW4gYWNyb3NzIHRoZSBmcm9udGllciEgU21va2UgY2Fubm90IGJlIHNlZW4gaW4gdGhlIGRhcmssIHNvIE1pbmcgZ2Fycmlzb25zIHN3aXRjaCB0byBicmlnaHQgRmlyZS1TaWduYWwgQ29kZXMgKDEsIDIsIG9yIDMgZmxhbWluZyBicmF6aWVycykuIEZpcmVsaWdodCBjdXRzIHN0cmFpZ2h0IHRocm91Z2ggc3Ryb25nIHdpbmRzLCB0aG91Z2ggYnJpZ2h0IHRvcmNoZXMgYnVybiBmaXJld29vZCBzbGlnaHRseSBmYXN0ZXIuJyxcbiAgICB2b2NhYlRlcm06ICdTdGFuZGFyZGl6ZWQgUHJvdG9jb2w6JyxcbiAgICB2b2NhYkRlZjogJ0FuIGFncmVlZC11cG9uIHNldCBvZiBzeW1ib2xzIChzbW9rZSBieSBkYXksIGZpcmUgYnkgbmlnaHQpIHNvIGV2ZXJ5IHJlY2VpdmVyIHJlYWRzIHRoZSBleGFjdCBzYW1lIHdhcm5pbmcuJyxcbiAgICByZWFsV29ybGQ6ICdTaGlwcywgYWlyY3JhZnQsIGFuZCBkaWdpdGFsIG5ldHdvcmtzIHN3aXRjaCBiZXR3ZWVuIHZpc3VhbCwgcmFkaW8sIGFuZCBvcHRpY2FsIHByb3RvY29scyBkZXBlbmRpbmcgb24gdGhlIGVudmlyb25tZW50LicsXG4gIH0sXG59O1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBDYXJhdmFuRW50aXR5LFxuICBEYXlQaGFzZSxcbiAgRWR1VG9waWNJZCxcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIE1pc3Rab25lLFxuICBSZWxheUxpbmssXG4gIFNjcmVlblN0YXRlLFxuICBTaWduYWxDb2RlLFxuICBUaHJlYXRFdmVudCxcbiAgVG93ZXJOb2RlLFxuICBXaW5kRGlyLFxuICBXaW5kU3RyZW5ndGgsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7XG4gIENBUkFWQU5fUk9VVEVTLFxuICBjcmVhdGVJbml0aWFsTm9kZXMsXG4gIE1BWF9MSU5LX0RJU1RBTkNFX0dSSUQsXG4gIE1JU1RfQ09SUklET1JTLFxuICBXSU5EX0RJUlMsXG4gIFdJTkRfVkVDVE9SUyxcbn0gZnJvbSAnLi4vZGF0YS9tYXBDb25maWcnO1xuaW1wb3J0IHsgU0lHTkFMX0NPREVfSU5GTyB9IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uJztcbmltcG9ydCB7IFNmeE5hbWUgfSBmcm9tICcuL0F1ZGlvU3lzdGVtJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW11bGF0aW9uRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2U6IChzbmFwc2hvdDogR2FtZVN0YXRlU25hcHNob3QpID0+IHZvaWQ7XG4gIHRvYXN0OiAobWVzc2FnZTogc3RyaW5nKSA9PiB2b2lkO1xuICBlZHVEaWFsb2c6ICh0b3BpYzogRWR1VG9waWNJZCkgPT4gdm9pZDtcbiAgc2Z4OiAobmFtZTogU2Z4TmFtZSwgcmF0ZT86IG51bWJlcikgPT4gdm9pZDtcbiAgc2lnbmFsRGVsaXZlcmVkOiAoaW5mbzogeyBjb2RlOiBTaWduYWxDb2RlOyBwb2ludHM6IG51bWJlcjsgcGFzc0lkOiBzdHJpbmcgfSkgPT4gdm9pZDtcbiAgcmFpZEhpdDogKGluZm86IHsgcGFzc0lkOiBzdHJpbmc7IGRhbWFnZTogbnVtYmVyIH0pID0+IHZvaWQ7XG4gIGNhcmF2YW5Db2xsZWN0ZWQ6IChpbmZvOiB7IGd4OiBudW1iZXI7IGd5OiBudW1iZXI7IGZ1ZWxCb251czogbnVtYmVyIH0pID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbXVsYXRpb25FdmVudHM+IHtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwdWJsaWMgbm9kZXM6IFRvd2VyTm9kZVtdID0gY3JlYXRlSW5pdGlhbE5vZGVzKCk7XG4gIHB1YmxpYyBsaW5rczogUmVsYXlMaW5rW10gPSBbXTtcbiAgcHVibGljIHRocmVhdHM6IFRocmVhdEV2ZW50W10gPSBbXTtcbiAgcHVibGljIG1pc3Rab25lczogTWlzdFpvbmVbXSA9IFtdO1xuICBwdWJsaWMgY2FyYXZhbnM6IENhcmF2YW5FbnRpdHlbXSA9IFtdO1xuXG4gIHB1YmxpYyBzY29yZSA9IDA7XG4gIHB1YmxpYyBoaWdoU2NvcmUgPSAwO1xuICBwdWJsaWMgZ2Fycmlzb25IcCA9IDEwMDtcbiAgcHVibGljIHdhdmUgPSAxO1xuICBwdWJsaWMgcGhhc2U6IERheVBoYXNlID0gJ2RheSc7XG4gIHB1YmxpYyBwaGFzZVRpbWVyID0gMDtcbiAgcHVibGljIHJlYWRvbmx5IHBoYXNlRHVyYXRpb24gPSAzNjtcblxuICBwdWJsaWMgc2VsZWN0ZWRDb2RlOiBTaWduYWxDb2RlID0gMTtcbiAgcHVibGljIHdpbmREaXI6IFdpbmREaXIgPSAnRSc7XG4gIHB1YmxpYyB3aW5kU3RyZW5ndGg6IFdpbmRTdHJlbmd0aCA9ICdjYWxtJztcbiAgcHVibGljIHdpbmRUaW1lciA9IDE4O1xuXG4gIHB1YmxpYyBzaWduYWxzRGVsaXZlcmVkID0gMDtcbiAgcHVibGljIGNhcmF2YW5zQ29sbGVjdGVkID0gMDtcbiAgcHVibGljIHR1dG9yaWFsU3RlcCA9IDA7IC8vIDAsIDEsIDIgPSBhY3RpdmUgdHV0b3JpYWw7IDMgPSBjb21wbGV0ZVxuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBzaG93bkVkdVRvcGljcyA9IG5ldyBTZXQ8RWR1VG9waWNJZD4oKTtcbiAgcHJpdmF0ZSBuZXh0VGhyZWF0VGltZXIgPSA0O1xuICBwcml2YXRlIG5leHRNaXN0VGltZXIgPSAxNjtcbiAgcHJpdmF0ZSBuZXh0Q2FyYXZhblRpbWVyID0gMjA7XG4gIHByaXZhdGUgaWRDb3VudGVyID0gMTtcbiAgcHJpdmF0ZSBzaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBsYXN0RW1pdFRpbWUgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0SGlnaFNjb3JlKHZhbDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKE51bWJlci5pc0Zpbml0ZSh2YWwpICYmIHZhbCA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IHZhbDtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZShza2lwVHV0b3JpYWwgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMubm9kZXMgPSBjcmVhdGVJbml0aWFsTm9kZXMoKTtcbiAgICB0aGlzLmxpbmtzID0gW107XG4gICAgdGhpcy50aHJlYXRzID0gW107XG4gICAgdGhpcy5taXN0Wm9uZXMgPSBbXTtcbiAgICB0aGlzLmNhcmF2YW5zID0gW107XG5cbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmdhcnJpc29uSHAgPSAxMDA7XG4gICAgdGhpcy53YXZlID0gMTtcbiAgICB0aGlzLnBoYXNlID0gJ2RheSc7XG4gICAgdGhpcy5waGFzZVRpbWVyID0gMDtcbiAgICB0aGlzLnNlbGVjdGVkQ29kZSA9IDE7XG4gICAgdGhpcy53aW5kRGlyID0gJ0UnO1xuICAgIHRoaXMud2luZFN0cmVuZ3RoID0gJ2NhbG0nO1xuICAgIHRoaXMud2luZFRpbWVyID0gMTg7XG5cbiAgICB0aGlzLnNpZ25hbHNEZWxpdmVyZWQgPSAwO1xuICAgIHRoaXMuY2FyYXZhbnNDb2xsZWN0ZWQgPSAwO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gc2tpcFR1dG9yaWFsID8gMyA6IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNob3duRWR1VG9waWNzLmNsZWFyKCk7XG4gICAgdGhpcy5zaW1UaW1lID0gMDtcblxuICAgIHRoaXMubmV4dFRocmVhdFRpbWVyID0gNztcbiAgICB0aGlzLm5leHRNaXN0VGltZXIgPSAxNTtcbiAgICB0aGlzLm5leHRDYXJhdmFuVGltZXIgPSAyMTtcblxuICAgIC8vIFNwYXduIGluaXRpYWwgU2NvdXQgdGhyZWF0IGF0IEp1eW9uZyBQYXNzIHNvIHBsYXllciBoYXMgYW4gaW1tZWRpYXRlIG9iamVjdGl2ZVxuICAgIHRoaXMuc3Bhd25UaHJlYXQoJ3Bhc3NfbWlkJywgMSwgc2tpcFR1dG9yaWFsID8gMzQgOiA2MCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncmFpZF9hbGVydCcpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA8IDMpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMztcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRnVsbCBmcm9udGllciBjb21tYW5kIHVubG9ja2VkIScpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGF1c2UoKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdW1lKCk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTaWduYWxDb2RlKGNvZGU6IFNpZ25hbENvZGUpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWxlY3RlZENvZGUgPT09IGNvZGUpIHJldHVybjtcbiAgICB0aGlzLnNlbGVjdGVkQ29kZSA9IGNvZGU7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snLCAwLjkyICsgY29kZSAqIDAuMDgpO1xuICAgIHRoaXMuZXZhbHVhdGVOZXR3b3JrKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBjbGVhckFsbExpbmtzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmxpbmtzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIHRoaXMubGlua3MgPSBbXTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaXNjb25uZWN0Jyk7XG4gICAgdGhpcy5ldmFsdWF0ZU5ldHdvcmsoKTtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgIHRoaXMuY29tcGxldGVUdXRvcmlhbCgpO1xuICAgIH1cbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGdldE5vZGUoaWQ6IHN0cmluZyk6IFRvd2VyTm9kZSB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIHRoaXMubm9kZXMuZmluZCgobikgPT4gbi5pZCA9PT0gaWQpO1xuICB9XG5cbiAgcHVibGljIGNhbkxpbmsoYUlkOiBzdHJpbmcsIGJJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKGFJZCA9PT0gYklkKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgYSA9IHRoaXMuZ2V0Tm9kZShhSWQpO1xuICAgIGNvbnN0IGIgPSB0aGlzLmdldE5vZGUoYklkKTtcbiAgICBpZiAoIWEgfHwgIWIpIHJldHVybiBmYWxzZTtcbiAgICAvLyBQcmV2ZW50IGxpbmtpbmcgdHdvIG91dGVyIHBhc3NlcyBkaXJlY3RseVxuICAgIGlmIChhLmtpbmQgPT09ICdwYXNzJyAmJiBiLmtpbmQgPT09ICdwYXNzJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGEuZ3ggLSBiLmd4LCBhLmd5IC0gYi5neSk7XG4gICAgcmV0dXJuIGRpc3QgPD0gTUFYX0xJTktfRElTVEFOQ0VfR1JJRDtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVMaW5rKGFJZDogc3RyaW5nLCBiSWQ6IHN0cmluZyk6ICdhZGRlZCcgfCAncmVtb3ZlZCcgfCAnaW52YWxpZCcge1xuICAgIGlmICghdGhpcy5jYW5MaW5rKGFJZCwgYklkKSkgcmV0dXJuICdpbnZhbGlkJztcblxuICAgIGNvbnN0IGV4aXN0aW5nSWR4ID0gdGhpcy5saW5rcy5maW5kSW5kZXgoXG4gICAgICAobCkgPT5cbiAgICAgICAgKGwuZnJvbUlkID09PSBhSWQgJiYgbC50b0lkID09PSBiSWQpIHx8XG4gICAgICAgIChsLmZyb21JZCA9PT0gYklkICYmIGwudG9JZCA9PT0gYUlkKVxuICAgICk7XG5cbiAgICBpZiAoZXhpc3RpbmdJZHggPj0gMCkge1xuICAgICAgdGhpcy5saW5rcy5zcGxpY2UoZXhpc3RpbmdJZHgsIDEpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlzY29ubmVjdCcpO1xuICAgICAgdGhpcy5ldmFsdWF0ZU5ldHdvcmsoKTtcbiAgICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMikge1xuICAgICAgICB0aGlzLmNvbXBsZXRlVHV0b3JpYWwoKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gJ3JlbW92ZWQnO1xuICAgIH1cblxuICAgIGNvbnN0IGEgPSB0aGlzLmdldE5vZGUoYUlkKSE7XG4gICAgY29uc3QgYiA9IHRoaXMuZ2V0Tm9kZShiSWQpITtcbiAgICBpZiAoYS5raW5kID09PSAndG93ZXInICYmIGEuZnVlbCA8PSAxKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7YS5uYW1lfSBpcyBvdXQgb2YgZmlyZXdvb2QhIFdhaXQgb3IgdGFwIGEgQ2FyYXZhbi5gKTtcbiAgICAgIHJldHVybiAnaW52YWxpZCc7XG4gICAgfVxuICAgIGlmIChiLmtpbmQgPT09ICd0b3dlcicgJiYgYi5mdWVsIDw9IDEpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtiLm5hbWV9IGlzIG91dCBvZiBmaXJld29vZCEgV2FpdCBvciB0YXAgYSBDYXJhdmFuLmApO1xuICAgICAgcmV0dXJuICdpbnZhbGlkJztcbiAgICB9XG5cbiAgICB0aGlzLmxpbmtzLnB1c2goe1xuICAgICAgaWQ6IGBsaW5rXyR7dGhpcy5pZENvdW50ZXIrK31gLFxuICAgICAgZnJvbUlkOiBhSWQsXG4gICAgICB0b0lkOiBiSWQsXG4gICAgICBibG9ja2VkQnlNaXN0OiBmYWxzZSxcbiAgICAgIGJsb2NrZWRCeVdpbmQ6IGZhbHNlLFxuICAgICAgYWN0aXZlOiB0cnVlLFxuICAgIH0pO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY29ubmVjdCcpO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMCkge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAxO1xuICAgIH1cblxuICAgIHRoaXMuZXZhbHVhdGVOZXR3b3JrKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gJ2FkZGVkJztcbiAgfVxuXG4gIHB1YmxpYyBjb2xsZWN0Q2FyYXZhbihjYXJhdmFuSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGMgPSB0aGlzLmNhcmF2YW5zLmZpbmQoKGl0ZW0pID0+IGl0ZW0uaWQgPT09IGNhcmF2YW5JZCAmJiAhaXRlbS5jb2xsZWN0ZWQpO1xuICAgIGlmICghYykgcmV0dXJuIGZhbHNlO1xuXG4gICAgYy5jb2xsZWN0ZWQgPSB0cnVlO1xuICAgIHRoaXMuY2FyYXZhbnNDb2xsZWN0ZWQgKz0gMTtcbiAgICB0aGlzLnNjb3JlICs9IDc1O1xuICAgIHRoaXMuZ2Fycmlzb25IcCA9IE1hdGgubWluKDEwMCwgdGhpcy5nYXJyaXNvbkhwICsgMTApO1xuXG4gICAgLy8gUmVzdXBwbHkgbmVhcmJ5IHdhdGNodG93ZXJzIGdlbmVyb3VzbHkgYW5kIGFsbCBvdGhlciB0b3dlcnMgc2xpZ2h0bHlcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5ub2Rlcykge1xuICAgICAgaWYgKG5vZGUua2luZCAhPT0gJ3Rvd2VyJykgY29udGludWU7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChub2RlLmd4IC0gYy5neCwgbm9kZS5neSAtIGMuZ3kpO1xuICAgICAgY29uc3QgYm9udXMgPSBkaXN0IDw9IDIuNCA/IGMuZnVlbEJvbnVzIDogMTU7XG4gICAgICBub2RlLmZ1ZWwgPSBNYXRoLm1pbihub2RlLm1heEZ1ZWwsIG5vZGUuZnVlbCArIGJvbnVzKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYXJhdmFuJyk7XG4gICAgdGhpcy5lbWl0KCdjYXJhdmFuQ29sbGVjdGVkJywgeyBneDogYy5neCwgZ3k6IGMuZ3ksIGZ1ZWxCb251czogYy5mdWVsQm9udXMgfSk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdDYXJhdmFuIHJlc3VwcGxpZWQgZmlyZXdvb2QgJiBoZXJicyAoKzEwIEdhcnJpc29uKSEnKTtcbiAgICB0aGlzLnVwZGF0ZUhpZ2hTY29yZSgpO1xuICAgIHRoaXMuZXZhbHVhdGVOZXR3b3JrKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGNsYW1wZWREdCA9IE1hdGgubWluKE1hdGgubWF4KGR0LCAwKSwgMC4yNSk7XG4gICAgdGhpcy5zaW1UaW1lICs9IGNsYW1wZWREdDtcblxuICAgIC8vIDEuIFVwZGF0ZSBNaXN0IFpvbmVzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMubWlzdFpvbmVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBtID0gdGhpcy5taXN0Wm9uZXNbaV07XG4gICAgICBtLnRpbWVSZW1haW5pbmcgLT0gY2xhbXBlZER0O1xuICAgICAgY29uc3QgZmFkZUluID0gTWF0aC5taW4oMSwgKG0ubWF4VGltZSAtIG0udGltZVJlbWFpbmluZykgLyAyLjApO1xuICAgICAgY29uc3QgZmFkZU91dCA9IE1hdGgubWluKDEsIG0udGltZVJlbWFpbmluZyAvIDIuMCk7XG4gICAgICBtLmFscGhhID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oZmFkZUluLCBmYWRlT3V0KSk7XG4gICAgICBpZiAobS50aW1lUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgdGhpcy5taXN0Wm9uZXMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFVwZGF0ZSBDYXJhdmFuc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmNhcmF2YW5zLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5jYXJhdmFuc1tpXTtcbiAgICAgIGlmIChjLmNvbGxlY3RlZCkge1xuICAgICAgICB0aGlzLmNhcmF2YW5zLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjb25zdCBwMCA9IGMud2F5cG9pbnRzW2Muc2VnbWVudEluZGV4XTtcbiAgICAgIGNvbnN0IHAxID0gYy53YXlwb2ludHNbYy5zZWdtZW50SW5kZXggKyAxXTtcbiAgICAgIGlmICghcDEpIHtcbiAgICAgICAgdGhpcy5jYXJhdmFucy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgYy5zZWdtZW50VCArPSBjbGFtcGVkRHQgKiAwLjI0O1xuICAgICAgaWYgKGMuc2VnbWVudFQgPj0gMSkge1xuICAgICAgICBjLnNlZ21lbnRJbmRleCArPSAxO1xuICAgICAgICBjLnNlZ21lbnRUID0gMDtcbiAgICAgICAgaWYgKGMuc2VnbWVudEluZGV4ID49IGMud2F5cG9pbnRzLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgICB0aGlzLmNhcmF2YW5zLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgY29uc3QgYSA9IGMud2F5cG9pbnRzW2Muc2VnbWVudEluZGV4XTtcbiAgICAgIGNvbnN0IGIgPSBjLndheXBvaW50c1tjLnNlZ21lbnRJbmRleCArIDFdO1xuICAgICAgYy5neCA9IGEuZ3ggKyAoYi5neCAtIGEuZ3gpICogYy5zZWdtZW50VDtcbiAgICAgIGMuZ3kgPSBhLmd5ICsgKGIuZ3kgLSBhLmd5KSAqIGMuc2VnbWVudFQ7XG4gICAgfVxuXG4gICAgLy8gMy4gRXZhbHVhdGUgbmV0d29yayBsaWdodGluZywgbWlzdCwgYW5kIHdpbmQgc3RhdHVzXG4gICAgdGhpcy5ldmFsdWF0ZU5ldHdvcmsoKTtcblxuICAgIC8vIDQuIENvbnN1bWUgZmlyZXdvb2Qgb24gbGl0IHRvd2Vycywgc2xvd2x5IHJlcGxlbmlzaCB1bmxpdCB0b3dlcnNcbiAgICBjb25zdCBidXJuUmF0ZSA9IHRoaXMucGhhc2UgPT09ICduaWdodCcgPyA0LjQgOiAzLjQ7XG4gICAgY29uc3QgcmVnZW5SYXRlID0gMS42O1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLm5vZGVzKSB7XG4gICAgICBpZiAobm9kZS5raW5kICE9PSAndG93ZXInKSBjb250aW51ZTtcbiAgICAgIGlmIChub2RlLmxpdCkge1xuICAgICAgICBub2RlLmZ1ZWwgPSBNYXRoLm1heCgwLCBub2RlLmZ1ZWwgLSBidXJuUmF0ZSAqIGNsYW1wZWREdCk7XG4gICAgICAgIGlmIChub2RlLmZ1ZWwgPD0gMCkge1xuICAgICAgICAgIC8vIERpc2Nvbm5lY3QgbGlua3MgdG91Y2hpbmcgZXhoYXVzdGVkIHRvd2VyXG4gICAgICAgICAgdGhpcy5saW5rcyA9IHRoaXMubGlua3MuZmlsdGVyKChsKSA9PiBsLmZyb21JZCAhPT0gbm9kZS5pZCAmJiBsLnRvSWQgIT09IG5vZGUuaWQpO1xuICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtub2RlLm5hbWV9IHJhbiBvdXQgb2YgZmlyZXdvb2QhYCk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlzY29ubmVjdCcsIDAuOCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG5vZGUuZnVlbCA9IE1hdGgubWluKG5vZGUubWF4RnVlbCwgbm9kZS5mdWVsICsgcmVnZW5SYXRlICogY2xhbXBlZER0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA1LiBVcGRhdGUgYWN0aXZlIFRocmVhdHMgJiBTaWduYWwgRGVsaXZlcnkgUHVsc2VzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMudGhyZWF0cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgdGhyZWF0ID0gdGhpcy50aHJlYXRzW2ldO1xuICAgICAgaWYgKHRocmVhdC5kZWxpdmVyaW5nKSB7XG4gICAgICAgIHRocmVhdC5kZWxpdmVyeVByb2dyZXNzICs9IGNsYW1wZWREdCAqIDAuNjU7XG4gICAgICAgIGlmICh0aHJlYXQuZGVsaXZlcnlQcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgICAgdGhpcy5vblRocmVhdERlbGl2ZXJlZCh0aHJlYXQpO1xuICAgICAgICAgIHRoaXMudGhyZWF0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRocmVhdC50aW1lUmVtYWluaW5nIC09IGNsYW1wZWREdDtcbiAgICAgICAgaWYgKHRocmVhdC50aW1lUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgICB0aGlzLm9uVGhyZWF0RXhwaXJlZCh0aHJlYXQpO1xuICAgICAgICAgIHRoaXMudGhyZWF0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBPbmx5IGFkdmFuY2UgZnVsbCBkeW5hbWljIHdvcmxkIGV2ZW50cyBvbmNlIHR1dG9yaWFsIGlzIGNvbXBsZXRlXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID49IDMpIHtcbiAgICAgIC8vIDYuIERheSAvIE5pZ2h0IEN5Y2xlXG4gICAgICB0aGlzLnBoYXNlVGltZXIgKz0gY2xhbXBlZER0O1xuICAgICAgaWYgKHRoaXMucGhhc2VUaW1lciA+PSB0aGlzLnBoYXNlRHVyYXRpb24pIHtcbiAgICAgICAgdGhpcy5waGFzZVRpbWVyID0gMDtcbiAgICAgICAgdGhpcy5waGFzZSA9IHRoaXMucGhhc2UgPT09ICdkYXknID8gJ25pZ2h0JyA6ICdkYXknO1xuICAgICAgICBpZiAodGhpcy5waGFzZSA9PT0gJ25pZ2h0Jykge1xuICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTmlnaHRmYWxsISBTd2l0Y2hpbmcgdG8gRmlyZS1TaWduYWwgQ29kZXMuJyk7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyRWR1T25jZSgnbmlnaHRfZmlyZScpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRGF3biBicmVha3MhIERheXRpbWUgU21va2UgUGx1bWVzIGFjdGl2ZS4nKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgfVxuXG4gICAgICAvLyA3LiBXaW5kIFZhbmUgU2hpZnRzXG4gICAgICB0aGlzLndpbmRUaW1lciAtPSBjbGFtcGVkRHQ7XG4gICAgICBpZiAodGhpcy53aW5kVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLndpbmRUaW1lciA9IDE4ICsgTWF0aC5yYW5kb20oKSAqIDg7XG4gICAgICAgIHRoaXMuc2hpZnRXaW5kKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIDguIE1vdW50YWluIE1pc3QgU3Bhd25pbmdcbiAgICAgIHRoaXMubmV4dE1pc3RUaW1lciAtPSBjbGFtcGVkRHQ7XG4gICAgICBpZiAodGhpcy5uZXh0TWlzdFRpbWVyIDw9IDAgJiYgdGhpcy5taXN0Wm9uZXMubGVuZ3RoIDwgMikge1xuICAgICAgICB0aGlzLm5leHRNaXN0VGltZXIgPSBNYXRoLm1heCgxNSwgMjQgLSB0aGlzLndhdmUgKiAxLjIpO1xuICAgICAgICB0aGlzLnNwYXduTWlzdCgpO1xuICAgICAgfVxuXG4gICAgICAvLyA5LiBIYXJ2ZXN0IFRyaWJ1dGUgQ2FyYXZhbiBTcGF3bmluZ1xuICAgICAgdGhpcy5uZXh0Q2FyYXZhblRpbWVyIC09IGNsYW1wZWREdDtcbiAgICAgIGlmICh0aGlzLm5leHRDYXJhdmFuVGltZXIgPD0gMCAmJiB0aGlzLmNhcmF2YW5zLmxlbmd0aCA8IDEpIHtcbiAgICAgICAgdGhpcy5uZXh0Q2FyYXZhblRpbWVyID0gMjQgKyBNYXRoLnJhbmRvbSgpICogNjtcbiAgICAgICAgdGhpcy5zcGF3bkNhcmF2YW4oKTtcbiAgICAgIH1cblxuICAgICAgLy8gMTAuIFRocmVhdCBTcGF3bmluZ1xuICAgICAgdGhpcy5uZXh0VGhyZWF0VGltZXIgLT0gY2xhbXBlZER0O1xuICAgICAgY29uc3QgbWF4U2ltdWx0YW5lb3VzID0gdGhpcy53YXZlID49IDQgPyAyIDogMTtcbiAgICAgIGlmICh0aGlzLm5leHRUaHJlYXRUaW1lciA8PSAwICYmIHRoaXMudGhyZWF0cy5sZW5ndGggPCBtYXhTaW11bHRhbmVvdXMpIHtcbiAgICAgICAgdGhpcy5zcGF3blJhbmRvbVRocmVhdCgpO1xuICAgICAgICB0aGlzLm5leHRUaHJlYXRUaW1lciA9IE1hdGgubWF4KDYuNSwgMTMuNSAtIHRoaXMud2F2ZSAqIDAuOSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2ltVGltZSAtIHRoaXMubGFzdEVtaXRUaW1lID4gMC4xMikge1xuICAgICAgdGhpcy5sYXN0RW1pdFRpbWUgPSB0aGlzLnNpbVRpbWU7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRMb3dlc3RMaXRGdWVsUmF0aW8oKTogeyBsaXRDb3VudDogbnVtYmVyOyBsb3dlc3RSYXRpbzogbnVtYmVyIH0ge1xuICAgIGxldCBsaXRDb3VudCA9IDA7XG4gICAgbGV0IGxvd2VzdCA9IDE7XG4gICAgZm9yIChjb25zdCBuIG9mIHRoaXMubm9kZXMpIHtcbiAgICAgIGlmIChuLmtpbmQgPT09ICd0b3dlcicgJiYgbi5saXQpIHtcbiAgICAgICAgbGl0Q291bnQgKz0gMTtcbiAgICAgICAgbG93ZXN0ID0gTWF0aC5taW4obG93ZXN0LCBuLmZ1ZWwgLyBuLm1heEZ1ZWwpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4geyBsaXRDb3VudCwgbG93ZXN0UmF0aW86IGxvd2VzdCB9O1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBnYXJyaXNvbiA9IHRoaXMuZ2V0Tm9kZSgnYmVpamluZycpO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBoaWdoU2NvcmU6IHRoaXMuaGlnaFNjb3JlLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbCh0aGlzLmdhcnJpc29uSHAgLyAyMCkpLFxuICAgICAgZ2Fycmlzb25IcDogTWF0aC5yb3VuZCh0aGlzLmdhcnJpc29uSHApLFxuICAgICAgd2F2ZTogdGhpcy53YXZlLFxuICAgICAgcGhhc2U6IHRoaXMucGhhc2UsXG4gICAgICBzZWxlY3RlZENvZGU6IHRoaXMuc2VsZWN0ZWRDb2RlLFxuICAgICAgd2luZERpcjogdGhpcy53aW5kRGlyLFxuICAgICAgd2luZFN0cmVuZ3RoOiB0aGlzLndpbmRTdHJlbmd0aCxcbiAgICAgIGFjdGl2ZVRocmVhdHM6IHRoaXMudGhyZWF0cy5sZW5ndGgsXG4gICAgICBzaWduYWxzRGVsaXZlcmVkOiB0aGlzLnNpZ25hbHNEZWxpdmVyZWQsXG4gICAgICBjYXJhdmFuc0NvbGxlY3RlZDogdGhpcy5jYXJhdmFuc0NvbGxlY3RlZCxcbiAgICAgIHR1dG9yaWFsU3RlcDogdGhpcy50dXRvcmlhbFN0ZXAsXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgcGxheWVyOiB7IHg6IGdhcnJpc29uID8gZ2Fycmlzb24uZ3ggOiA2LCB5OiBnYXJyaXNvbiA/IGdhcnJpc29uLmd5IDogMiB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGV2YWx1YXRlTmV0d29yaygpOiB2b2lkIHtcbiAgICAvLyBDaGVjayBtaXN0IGNvdmVyYWdlIG9uIG5vZGVzXG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMubm9kZXMpIHtcbiAgICAgIG5vZGUubGl0ID0gZmFsc2U7XG4gICAgICBub2RlLmluTWlzdCA9XG4gICAgICAgIG5vZGUua2luZCA9PT0gJ3Rvd2VyJyAmJlxuICAgICAgICB0aGlzLm1pc3Rab25lcy5zb21lKFxuICAgICAgICAgIChtKSA9PiBtLmFscGhhID4gMC4yNSAmJiBNYXRoLmh5cG90KG5vZGUuZ3ggLSBtLmd4LCBub2RlLmd5IC0gbS5neSkgPD0gbS5yYWRpdXNcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBjb25zdCB3aW5kVmVjID0gV0lORF9WRUNUT1JTW3RoaXMud2luZERpcl07XG5cbiAgICAvLyBFdmFsdWF0ZSBlYWNoIGxpbmsgZm9yIG1pc3QgJiBkYXl0aW1lIHdpbmQgZHJpZnRcbiAgICBmb3IgKGNvbnN0IGxpbmsgb2YgdGhpcy5saW5rcykge1xuICAgICAgY29uc3QgYSA9IHRoaXMuZ2V0Tm9kZShsaW5rLmZyb21JZCk7XG4gICAgICBjb25zdCBiID0gdGhpcy5nZXROb2RlKGxpbmsudG9JZCk7XG4gICAgICBpZiAoIWEgfHwgIWIpIHtcbiAgICAgICAgbGluay5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIENoZWNrIG1pc3QgYWxvbmcgbGluayBlbmRwb2ludHMgb3IgbWlkcG9pbnRcbiAgICAgIGNvbnN0IG14ID0gKGEuZ3ggKyBiLmd4KSAqIDAuNTtcbiAgICAgIGNvbnN0IG15ID0gKGEuZ3kgKyBiLmd5KSAqIDAuNTtcbiAgICAgIGNvbnN0IG1pZEluTWlzdCA9IHRoaXMubWlzdFpvbmVzLnNvbWUoXG4gICAgICAgIChtKSA9PiBtLmFscGhhID4gMC4yNSAmJiBNYXRoLmh5cG90KG14IC0gbS5neCwgbXkgLSBtLmd5KSA8PSBtLnJhZGl1cyAqIDAuOTJcbiAgICAgICk7XG4gICAgICBsaW5rLmJsb2NrZWRCeU1pc3QgPSBhLmluTWlzdCB8fCBiLmluTWlzdCB8fCBtaWRJbk1pc3Q7XG5cbiAgICAgIC8vIENoZWNrIGRheXRpbWUgc3Ryb25nIHdpbmQgc21va2UgZHJpZnQgKHNpZ25hbHMgdHJhdmVsIGdlbmVyYWxseSB3ZXN0LT5lYXN0KVxuICAgICAgaWYgKHRoaXMucGhhc2UgPT09ICdkYXknICYmIHRoaXMud2luZFN0cmVuZ3RoID09PSAnZ3VzdCcpIHtcbiAgICAgICAgY29uc3QgZWFzdEZyb20gPSBhLmd4IDw9IGIuZ3ggPyBhIDogYjtcbiAgICAgICAgY29uc3QgZWFzdFRvID0gYS5neCA8PSBiLmd4ID8gYiA6IGE7XG4gICAgICAgIGNvbnN0IGR4ID0gZWFzdFRvLmd4IC0gZWFzdEZyb20uZ3g7XG4gICAgICAgIGNvbnN0IGR5ID0gZWFzdFRvLmd5IC0gZWFzdEZyb20uZ3k7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSkgfHwgMTtcbiAgICAgICAgY29uc3QgZG90ID0gKGR4IC8gZGlzdCkgKiB3aW5kVmVjLmR4ICsgKGR5IC8gZGlzdCkgKiB3aW5kVmVjLmR5O1xuICAgICAgICAvLyBGaWdodGluZyBkaXJlY3RseSBpbnRvIGEgc3Ryb25nIGhlYWR3aW5kIG9yIGxvbmcgZGlhZ29uYWwgYWNyb3NzIGEgY3Jvc3N3aW5kIGRyaWZ0cyBzbW9rZVxuICAgICAgICBsaW5rLmJsb2NrZWRCeVdpbmQgPSBkb3QgPCAtMC40NSB8fCAoZGlzdCA+IDEuNzIgJiYgTWF0aC5hYnMoZG90KSA8IDAuMjgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbGluay5ibG9ja2VkQnlXaW5kID0gZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGZ1ZWxlZCA9XG4gICAgICAgIChhLmtpbmQgIT09ICd0b3dlcicgfHwgYS5mdWVsID4gMCkgJiYgKGIua2luZCAhPT0gJ3Rvd2VyJyB8fCBiLmZ1ZWwgPiAwKTtcbiAgICAgIGxpbmsuYWN0aXZlID0gZnVlbGVkICYmICFsaW5rLmJsb2NrZWRCeU1pc3QgJiYgIWxpbmsuYmxvY2tlZEJ5V2luZDtcblxuICAgICAgaWYgKGxpbmsuYWN0aXZlKSB7XG4gICAgICAgIGlmIChhLmtpbmQgPT09ICd0b3dlcicpIGEubGl0ID0gdHJ1ZTtcbiAgICAgICAgaWYgKGIua2luZCA9PT0gJ3Rvd2VyJykgYi5saXQgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENoZWNrIGlmIGFueSB1bmRlbGl2ZXJlZCB0aHJlYXQgaGFzIGEgdmFsaWQgY29ubmVjdGVkIHBhdGggdG8gQmVpamluZyB3aXRoIG1hdGNoaW5nIGNvZGVcbiAgICBmb3IgKGNvbnN0IHRocmVhdCBvZiB0aGlzLnRocmVhdHMpIHtcbiAgICAgIGlmICh0aHJlYXQuZGVsaXZlcmluZykgY29udGludWU7XG4gICAgICBpZiAodGhyZWF0LmNvZGUgIT09IHRoaXMuc2VsZWN0ZWRDb2RlKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgcGF0aCA9IHRoaXMuZmluZFZhbGlkUGF0aCh0aHJlYXQucGFzc0lkLCAnYmVpamluZycpO1xuICAgICAgaWYgKHBhdGgpIHtcbiAgICAgICAgdGhyZWF0LmRlbGl2ZXJpbmcgPSB0cnVlO1xuICAgICAgICB0aHJlYXQuZGVsaXZlcnlQcm9ncmVzcyA9IDA7XG4gICAgICAgIHRocmVhdC5kZWxpdmVyeVBhdGggPSBwYXRoO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdiZWFjb25fbGl0Jyk7XG4gICAgICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMSkge1xuICAgICAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmluZFZhbGlkUGF0aChzdGFydElkOiBzdHJpbmcsIHRhcmdldElkOiBzdHJpbmcpOiBzdHJpbmdbXSB8IG51bGwge1xuICAgIGNvbnN0IHF1ZXVlOiBBcnJheTx7IGlkOiBzdHJpbmc7IHBhdGg6IHN0cmluZ1tdIH0+ID0gW3sgaWQ6IHN0YXJ0SWQsIHBhdGg6IFtzdGFydElkXSB9XTtcbiAgICBjb25zdCB2aXNpdGVkID0gbmV3IFNldDxzdHJpbmc+KFtzdGFydElkXSk7XG5cbiAgICB3aGlsZSAocXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgY3VyciA9IHF1ZXVlLnNoaWZ0KCkhO1xuICAgICAgaWYgKGN1cnIuaWQgPT09IHRhcmdldElkKSByZXR1cm4gY3Vyci5wYXRoO1xuXG4gICAgICBmb3IgKGNvbnN0IGxpbmsgb2YgdGhpcy5saW5rcykge1xuICAgICAgICBpZiAoIWxpbmsuYWN0aXZlKSBjb250aW51ZTtcbiAgICAgICAgbGV0IG5leHRJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gICAgICAgIGlmIChsaW5rLmZyb21JZCA9PT0gY3Vyci5pZCkgbmV4dElkID0gbGluay50b0lkO1xuICAgICAgICBlbHNlIGlmIChsaW5rLnRvSWQgPT09IGN1cnIuaWQpIG5leHRJZCA9IGxpbmsuZnJvbUlkO1xuXG4gICAgICAgIGlmIChuZXh0SWQgJiYgIXZpc2l0ZWQuaGFzKG5leHRJZCkpIHtcbiAgICAgICAgICB2aXNpdGVkLmFkZChuZXh0SWQpO1xuICAgICAgICAgIHF1ZXVlLnB1c2goeyBpZDogbmV4dElkLCBwYXRoOiBbLi4uY3Vyci5wYXRoLCBuZXh0SWRdIH0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSBvblRocmVhdERlbGl2ZXJlZCh0aHJlYXQ6IFRocmVhdEV2ZW50KTogdm9pZCB7XG4gICAgY29uc3Qgc3BlZWRCb251cyA9IE1hdGgucm91bmQoKHRocmVhdC50aW1lUmVtYWluaW5nIC8gdGhyZWF0Lm1heFRpbWUpICogMTAwKTtcbiAgICBjb25zdCBwb2ludHMgPSAxMjAgKyB0aHJlYXQuY29kZSAqIDQwICsgc3BlZWRCb251cztcbiAgICB0aGlzLnNjb3JlICs9IHBvaW50cztcbiAgICB0aGlzLnNpZ25hbHNEZWxpdmVyZWQgKz0gMTtcbiAgICB0aGlzLndhdmUgPSAxICsgTWF0aC5mbG9vcih0aGlzLnNpZ25hbHNEZWxpdmVyZWQgLyAzKTtcbiAgICB0aGlzLnVwZGF0ZUhpZ2hTY29yZSgpO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc2lnbmFsX2RlbGl2ZXJlZCcpO1xuICAgIHRoaXMuZW1pdCgnc2lnbmFsRGVsaXZlcmVkJywgeyBjb2RlOiB0aHJlYXQuY29kZSwgcG9pbnRzLCBwYXNzSWQ6IHRocmVhdC5wYXNzSWQgfSk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBCZWlqaW5nIGFsZXJ0ZWQhICske3BvaW50c30gcHRzICgke1NJR05BTF9DT0RFX0lORk9bdGhyZWF0LmNvZGVdLm5hbWV9IHJlcGVsbGVkKWApO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwIDwgMykge1xuICAgICAgdGhpcy5jb21wbGV0ZVR1dG9yaWFsKCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAzO1xuICAgIHRoaXMudHJpZ2dlckVkdU9uY2UoJ3dlbGNvbWVfbmV0d29yaycpO1xuICAgIHRoaXMubmV4dFRocmVhdFRpbWVyID0gMy41O1xuICAgIHRoaXMubmV4dE1pc3RUaW1lciA9IDExO1xuICAgIHRoaXMubmV4dENhcmF2YW5UaW1lciA9IDE2O1xuICB9XG5cbiAgcHJpdmF0ZSBvblRocmVhdEV4cGlyZWQodGhyZWF0OiBUaHJlYXRFdmVudCk6IHZvaWQge1xuICAgIGNvbnN0IGRhbWFnZSA9IDE1ICsgdGhyZWF0LmNvZGUgKiA1O1xuICAgIHRoaXMuZ2Fycmlzb25IcCA9IE1hdGgubWF4KDAsIHRoaXMuZ2Fycmlzb25IcCAtIGRhbWFnZSk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncmFpZF9oaXQnKTtcbiAgICB0aGlzLmVtaXQoJ3JhaWRIaXQnLCB7IHBhc3NJZDogdGhyZWF0LnBhc3NJZCwgZGFtYWdlIH0pO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgU3VycHJpc2UgcmFpZCEgT3V0ZXIgcGFzcyBoaXQgKC0ke2RhbWFnZX0gR2Fycmlzb24pYCk7XG5cbiAgICBpZiAodGhpcy5nYXJyaXNvbkhwIDw9IDApIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMudXBkYXRlSGlnaFNjb3JlKCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduVGhyZWF0KHBhc3NJZDogc3RyaW5nLCBjb2RlOiBTaWduYWxDb2RlLCBkdXJhdGlvblNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy50aHJlYXRzLnB1c2goe1xuICAgICAgaWQ6IGB0aHJlYXRfJHt0aGlzLmlkQ291bnRlcisrfWAsXG4gICAgICBwYXNzSWQsXG4gICAgICBjb2RlLFxuICAgICAgbGFiZWw6IFNJR05BTF9DT0RFX0lORk9bY29kZV0udGhyZWF0VGl0bGUsXG4gICAgICB0aW1lUmVtYWluaW5nOiBkdXJhdGlvblNlYyxcbiAgICAgIG1heFRpbWU6IGR1cmF0aW9uU2VjLFxuICAgICAgZGVsaXZlcmluZzogZmFsc2UsXG4gICAgICBkZWxpdmVyeVByb2dyZXNzOiAwLFxuICAgICAgZGVsaXZlcnlQYXRoOiBbXSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25SYW5kb21UaHJlYXQoKTogdm9pZCB7XG4gICAgY29uc3QgcGFzc2VzID0gWydwYXNzX25vcnRoJywgJ3Bhc3NfbWlkJywgJ3Bhc3Nfc291dGgnXTtcbiAgICBjb25zdCBidXN5ID0gbmV3IFNldCh0aGlzLnRocmVhdHMubWFwKCh0KSA9PiB0LnBhc3NJZCkpO1xuICAgIGNvbnN0IGF2YWlsYWJsZSA9IHBhc3Nlcy5maWx0ZXIoKHApID0+ICFidXN5LmhhcyhwKSk7XG4gICAgaWYgKGF2YWlsYWJsZS5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgIGNvbnN0IHBhc3NJZCA9IGF2YWlsYWJsZVtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBhdmFpbGFibGUubGVuZ3RoKV07XG4gICAgY29uc3QgbWF4Q29kZTogU2lnbmFsQ29kZSA9IHRoaXMud2F2ZSA+PSAyID8gMyA6IDI7XG4gICAgY29uc3QgY29kZSA9ICgxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogbWF4Q29kZSkpIGFzIFNpZ25hbENvZGU7XG4gICAgY29uc3QgZHVyYXRpb24gPSBNYXRoLm1heCgyMiwgMzYgLSB0aGlzLndhdmUgKiAxLjQpO1xuXG4gICAgdGhpcy5zcGF3blRocmVhdChwYXNzSWQsIGNvZGUsIGR1cmF0aW9uKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdyYWlkX2FsZXJ0Jyk7XG4gICAgY29uc3QgcGFzc05vZGUgPSB0aGlzLmdldE5vZGUocGFzc0lkKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYEFsYXJtIGF0ICR7cGFzc05vZGU/Lm5hbWUgPz8gJ1Bhc3MnfTogQ29kZSAke2NvZGV9ICgke1NJR05BTF9DT0RFX0lORk9bY29kZV0ubmFtZX0pIWApO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHNoaWZ0V2luZCgpOiB2b2lkIHtcbiAgICBjb25zdCBkaXIgPSBXSU5EX0RJUlNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogV0lORF9ESVJTLmxlbmd0aCldO1xuICAgIGNvbnN0IHJvbGwgPSBNYXRoLnJhbmRvbSgpO1xuICAgIGNvbnN0IHN0cmVuZ3RoOiBXaW5kU3RyZW5ndGggPSByb2xsIDwgMC4zID8gJ2NhbG0nIDogcm9sbCA8IDAuNiA/ICdicmVlemUnIDogJ2d1c3QnO1xuICAgIHRoaXMud2luZERpciA9IGRpcjtcbiAgICB0aGlzLndpbmRTdHJlbmd0aCA9IHN0cmVuZ3RoO1xuXG4gICAgaWYgKHN0cmVuZ3RoID09PSAnZ3VzdCcgJiYgdGhpcy5waGFzZSA9PT0gJ2RheScpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ21pc3QnLCAxLjE1KTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgU3Ryb25nICR7ZGlyfSBtb3VudGFpbiBndXN0ISBXYXRjaCBmb3Igc21va2UgZHJpZnQuYCk7XG4gICAgICB0aGlzLnRyaWdnZXJFZHVPbmNlKCd3aW5kX2RyaWZ0Jyk7XG4gICAgfVxuICAgIHRoaXMuZXZhbHVhdGVOZXR3b3JrKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25NaXN0KCk6IHZvaWQge1xuICAgIGNvbnN0IHNwZWMgPSBNSVNUX0NPUlJJRE9SU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBNSVNUX0NPUlJJRE9SUy5sZW5ndGgpXTtcbiAgICB0aGlzLm1pc3Rab25lcy5wdXNoKHtcbiAgICAgIGlkOiBgbWlzdF8ke3RoaXMuaWRDb3VudGVyKyt9YCxcbiAgICAgIGd4OiBzcGVjLmd4LFxuICAgICAgZ3k6IHNwZWMuZ3ksXG4gICAgICByYWRpdXM6IHNwZWMucmFkaXVzLFxuICAgICAgdGltZVJlbWFpbmluZzogMTcsXG4gICAgICBtYXhUaW1lOiAxNyxcbiAgICAgIGFscGhhOiAwLjA1LFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ21pc3QnKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ01vdW50YWluIG1pc3Qgcm9sbGluZyBpbiEgUmVyb3V0ZSBhcm91bmQgdGhlIGZvZy4nKTtcbiAgICB0aGlzLnRyaWdnZXJFZHVPbmNlKCdtb3VudGFpbl9taXN0Jyk7XG4gICAgdGhpcy5ldmFsdWF0ZU5ldHdvcmsoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkNhcmF2YW4oKTogdm9pZCB7XG4gICAgY29uc3Qgcm91dGUgPSBDQVJBVkFOX1JPVVRFU1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBDQVJBVkFOX1JPVVRFUy5sZW5ndGgpXTtcbiAgICB0aGlzLmNhcmF2YW5zLnB1c2goe1xuICAgICAgaWQ6IGBjYXJhdmFuXyR7dGhpcy5pZENvdW50ZXIrK31gLFxuICAgICAgd2F5cG9pbnRzOiByb3V0ZSxcbiAgICAgIHNlZ21lbnRJbmRleDogMCxcbiAgICAgIHNlZ21lbnRUOiAwLFxuICAgICAgZ3g6IHJvdXRlWzBdLmd4LFxuICAgICAgZ3k6IHJvdXRlWzBdLmd5LFxuICAgICAgY29sbGVjdGVkOiBmYWxzZSxcbiAgICAgIGZ1ZWxCb251czogMzgsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2FyYXZhbicsIDAuOSk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdIYXJ2ZXN0IFRyaWJ1dGUgQ2FyYXZhbiBzcG90dGVkISBUYXAgaXQgdG8gcmVzdG9jayBmaXJld29vZC4nKTtcbiAgICB0aGlzLnRyaWdnZXJFZHVPbmNlKCdoYXJ2ZXN0X2NhcmF2YW4nKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyRWR1T25jZSh0b3BpYzogRWR1VG9waWNJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNob3duRWR1VG9waWNzLmhhcyh0b3BpYykpIHJldHVybjtcbiAgICB0aGlzLnNob3duRWR1VG9waWNzLmFkZCh0b3BpYyk7XG4gICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMuZW1pdCgnZWR1RGlhbG9nJywgdG9waWMpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUhpZ2hTY29yZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY29yZSA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IHRoaXMuc2NvcmU7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBlbWl0U3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhOYW1lID1cbiAgfCAnY29ubmVjdCdcbiAgfCAnZGlzY29ubmVjdCdcbiAgfCAnYmVhY29uX2xpdCdcbiAgfCAnc2lnbmFsX2RlbGl2ZXJlZCdcbiAgfCAncmFpZF9hbGVydCdcbiAgfCAncmFpZF9oaXQnXG4gIHwgJ2NhcmF2YW4nXG4gIHwgJ21pc3QnXG4gIHwgJ2NsaWNrJztcblxuY29uc3QgU0ZYX0ZJTEVTOiBSZWNvcmQ8U2Z4TmFtZSwgc3RyaW5nPiA9IHtcbiAgY29ubmVjdDogJ2Fzc2V0cy9hdWRpby9zZnhfY29ubmVjdC53YXYnLFxuICBkaXNjb25uZWN0OiAnYXNzZXRzL2F1ZGlvL3NmeF9kaXNjb25uZWN0LndhdicsXG4gIGJlYWNvbl9saXQ6ICdhc3NldHMvYXVkaW8vc2Z4X2JlYWNvbl9saXQud2F2JyxcbiAgc2lnbmFsX2RlbGl2ZXJlZDogJ2Fzc2V0cy9hdWRpby9zZnhfc2lnbmFsX2RlbGl2ZXJlZC53YXYnLFxuICByYWlkX2FsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9yYWlkX2FsZXJ0LndhdicsXG4gIHJhaWRfaGl0OiAnYXNzZXRzL2F1ZGlvL3NmeF9yYWlkX2hpdC53YXYnLFxuICBjYXJhdmFuOiAnYXNzZXRzL2F1ZGlvL3NmeF9jYXJhdmFuLndhdicsXG4gIG1pc3Q6ICdhc3NldHMvYXVkaW8vc2Z4X21pc3Qud2F2JyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgQXVkaW9TeXN0ZW0ge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGNyYWNrbGVBY2N1bSA9IDA7XG4gIHByaXZhdGUgbm9pc2VCdWZmZXI6IEF1ZGlvQnVmZmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNixcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnbWluZ19iZWFjb25fbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyB1bmxvY2tBbmRTdGFydCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fZnJvbnRpZXIubXAzJyxcbiAgICAgICAgLi4uU0ZYX0ZJTEVTLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngobmFtZTogU2Z4TmFtZSwgcmF0ZSA9IDEuMCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngobmFtZSwgeyByYXRlLCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICAvKipcbiAgICogRHluYW1pYyB3b29kLWJ1cm5pbmcgJiBjcmFja2xpbmcgZW1iZXIgYXVkaW8gdGhhdCBwaXRjaGVzIGhpZ2hlclxuICAgKiBhcyB0aGUgbG93ZXN0IGZ1ZWxlZCBsaXQgd2F0Y2h0b3dlciBhcHByb2FjaGVzIGVtcHR5LlxuICAgKi9cbiAgcHVibGljIHVwZGF0ZUVtYmVyQ3JhY2tsZShkdDogbnVtYmVyLCBsaXRDb3VudDogbnVtYmVyLCBsb3dlc3RGdWVsUmF0aW86IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChsaXRDb3VudCA8PSAwIHx8IHRoaXMuYXVkaW8uaXNNdXRlZCgpKSByZXR1cm47XG4gICAgY29uc3QgY3R4ID0gdGhpcy5hdWRpby5jb250ZXh0O1xuICAgIGNvbnN0IHNmeEdhaW4gPSB0aGlzLmF1ZGlvLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIXNmeEdhaW4gfHwgY3R4LnN0YXRlICE9PSAncnVubmluZycpIHJldHVybjtcblxuICAgIC8vIEVuc3VyZSBzaG9ydCB3aGl0ZS1ub2lzZSBidWZmZXIgZXhpc3RzXG4gICAgaWYgKCF0aGlzLm5vaXNlQnVmZmVyKSB7XG4gICAgICBjb25zdCBsZW4gPSBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogMC4wOSk7XG4gICAgICBjb25zdCBidWYgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGxlbiwgY3R4LnNhbXBsZVJhdGUpO1xuICAgICAgY29uc3QgZGF0YSA9IGJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgZGF0YVtpXSA9IChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogTWF0aC5leHAoLWkgLyAobGVuICogMC4yNSkpO1xuICAgICAgfVxuICAgICAgdGhpcy5ub2lzZUJ1ZmZlciA9IGJ1ZjtcbiAgICB9XG5cbiAgICAvLyBDcmFja2xlIGZhc3RlciBhbmQgaGlnaGVyLXBpdGNoZWQgd2hlbiBmdWVsIHJ1bnMgbG93XG4gICAgY29uc3QgdXJnZW5jeSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIDEgLSBsb3dlc3RGdWVsUmF0aW8pKTtcbiAgICBjb25zdCBpbnRlcnZhbCA9IDAuNDIgLSB1cmdlbmN5ICogMC4yNDsgLy8gMC40MnMgZG93biB0byAwLjE4c1xuICAgIHRoaXMuY3JhY2tsZUFjY3VtICs9IGR0O1xuICAgIGlmICh0aGlzLmNyYWNrbGVBY2N1bSA8IGludGVydmFsKSByZXR1cm47XG4gICAgdGhpcy5jcmFja2xlQWNjdW0gPSAwO1xuXG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IHNyYyA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBzcmMuYnVmZmVyID0gdGhpcy5ub2lzZUJ1ZmZlcjtcblxuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgLy8gQmFzZSA5MDBIeiAtPiB1cCB0byAyNjAwSHogYXMgZnVlbCBkcm9wc1xuICAgIGNvbnN0IGJhc2VGcmVxID0gOTAwICsgdXJnZW5jeSAqIDE3MDAgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAzMjA7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShNYXRoLm1heCg0MDAsIGJhc2VGcmVxKSwgbm93KTtcbiAgICBmaWx0ZXIuUS5zZXRWYWx1ZUF0VGltZSgzLjIgKyB1cmdlbmN5ICogMy41LCBub3cpO1xuXG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgY29uc3QgcGVhayA9ICgwLjA0NSArIE1hdGgubWluKGxpdENvdW50LCA1KSAqIDAuMDA4KSAqICgxICsgdXJnZW5jeSAqIDAuNyk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwMSwgbm93KTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShwZWFrLCBub3cgKyAwLjAwNik7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBub3cgKyAwLjA2NSk7XG5cbiAgICBzcmMuY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcblxuICAgIHNyYy5zdGFydChub3cpO1xuICAgIHNyYy5zdG9wKG5vdyArIDAuMDgpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBTaW11bGF0aW9uIH0gZnJvbSAnLi4vc3lzdGVtcy9TaW11bGF0aW9uJztcbmltcG9ydCB7IEF1ZGlvU3lzdGVtIH0gZnJvbSAnLi4vc3lzdGVtcy9BdWRpb1N5c3RlbSc7XG5pbXBvcnQgeyBHUklEX0NPTFMsIEdSSURfUk9XUywgTUFYX0xJTktfRElTVEFOQ0VfR1JJRCwgV0lORF9WRUNUT1JTIH0gZnJvbSAnLi4vZGF0YS9tYXBDb25maWcnO1xuaW1wb3J0IHsgU0lHTkFMX0NPREVfSU5GTyB9IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uJztcbmltcG9ydCB7IFRvd2VyTm9kZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIE5vZGVWaXN1YWwge1xuICBpZDogc3RyaW5nO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGUgfCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgdGhyZWF0QmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgUHVmZlBhcnRpY2xlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGFnZTogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBpc0ZpcmU6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBXaW5kU3RyZWFrIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGxlbjogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgR2FtZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBTaW11bGF0aW9uO1xuICBwcml2YXRlIGF1ZGlvITogQXVkaW9TeXN0ZW07XG5cbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIG5pZ2h0VGludCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgZ3JpZEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBsaW5rR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGRyYWdHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBub2RlVmlzdWFscyA9IG5ldyBNYXA8c3RyaW5nLCBOb2RlVmlzdWFsPigpO1xuICBwcml2YXRlIG1pc3RTcHJpdGVzID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBjYXJhdmFuU3ByaXRlcyA9IG5ldyBNYXA8XG4gICAgc3RyaW5nLFxuICAgIHsgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7IGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dCB9XG4gID4oKTtcblxuICBwcml2YXRlIHNlbGVjdGVkTm9kZUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBkcmFnZ2luZ0Zyb21JZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcG9pbnRlcldvcmxkID0geyB4OiAwLCB5OiAwIH07XG5cbiAgcHJpdmF0ZSBib2FyZFJlY3QgPSB7IHg6IDgwLCB5OiA5MCwgdzogOTYwLCBoOiA1MjAsIHNjYWxlOiAxIH07XG4gIHByaXZhdGUgbmlnaHRBbHBoYSA9IDA7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuXG4gIHByaXZhdGUgcHVmZnM6IFB1ZmZQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgd2luZFN0cmVha3M6IFdpbmRTdHJlYWtbXSA9IFtdO1xuICBwcml2YXRlIHB1ZmZTcGF3blRpbWVyID0gMDtcblxuICBwcml2YXRlIG9uUmVzaXplQm91bmQ/OiAoc2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvbkRlbGl2ZXJlZEJvdW5kPzogKGluZm86IHsgY29kZTogbnVtYmVyOyBwb2ludHM6IG51bWJlcjsgcGFzc0lkOiBzdHJpbmcgfSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJhaWRIaXRCb3VuZD86IChpbmZvOiB7IHBhc3NJZDogc3RyaW5nOyBkYW1hZ2U6IG51bWJlciB9KSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQ2FyYXZhbkJvdW5kPzogKGluZm86IHsgZ3g6IG51bWJlcjsgZ3k6IG51bWJlcjsgZnVlbEJvbnVzOiBudW1iZXIgfSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0dhbWVTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYXR0YWNoU3lzdGVtcyhzaW06IFNpbXVsYXRpb24sIGF1ZGlvOiBBdWRpb1N5c3RlbSk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZnJvbnRpZXJfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9mcm9udGllcl9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCd3YXRjaHRvd2VyJywgJ2Fzc2V0cy9zcHJpdGVzL3dhdGNodG93ZXJfMngxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdvdXRlcl9wYXNzJywgJ2Fzc2V0cy9zcHJpdGVzL291dGVyX3Bhc3MucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZWlqaW5nX2dhcnJpc29uJywgJ2Fzc2V0cy9zcHJpdGVzL2JlaWppbmdfZ2Fycmlzb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYXJhdmFuJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcmF2YW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtaXN0X2Nsb3VkJywgJ2Fzc2V0cy9zcHJpdGVzL21pc3RfY2xvdWQucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSBudWxsO1xuICAgIHRoaXMuZHJhZ2dpbmdGcm9tSWQgPSBudWxsO1xuICAgIHRoaXMucHVmZnMgPSBbXTtcbiAgICB0aGlzLndpbmRTdHJlYWtzID0gW107XG4gICAgdGhpcy5ub2RlVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMubWlzdFNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmNhcmF2YW5TcHJpdGVzLmNsZWFyKCk7XG5cbiAgICAvLyBCYWNrZ3JvdW5kIG1hcFxuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdmcm9udGllcl9tYXAnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gU3VidGxlIGJsdWVwcmludCBncmlkICYgcG90ZW50aWFsIGNvcnJpZG9yc1xuICAgIHRoaXMuZ3JpZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG5cbiAgICAvLyBSZWxheSBsaW5rIGdyYXBoaWNzXG4gICAgdGhpcy5saW5rR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcblxuICAgIC8vIE5pZ2h0dGltZSBhdG1vc3BoZXJpYyBpbmRpZ28gb3ZlcmxheVxuICAgIHRoaXMubmlnaHRUaW50ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgdGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQsIDB4MGUxOTJjLCAwKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldERlcHRoKDQpO1xuXG4gICAgLy8gRHJhZyBwcmV2aWV3IGdyYXBoaWNzXG4gICAgdGhpcy5kcmFnR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg5KTtcblxuICAgIC8vIFBhcnRpY2xlcyAvIHBsdW1lcyAvIGZ1ZWwgcmluZ3MgLyBjb3VudGRvd24gYXJjc1xuICAgIHRoaXMuZnhHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE4KTtcblxuICAgIC8vIENyZWF0ZSBub2RlIHNwcml0ZXMgJiBsYWJlbHNcbiAgICB0aGlzLmJ1aWxkTm9kZVZpc3VhbHMoKTtcblxuICAgIC8vIFNlZWQgYW1iaWVudCB3aW5kIHN0cmVha3NcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE4OyBpKyspIHtcbiAgICAgIHRoaXMud2luZFN0cmVha3MucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiB0aGlzLnNjYWxlLndpZHRoLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogdGhpcy5zY2FsZS5oZWlnaHQsXG4gICAgICAgIGxlbjogMzYgKyBNYXRoLnJhbmRvbSgpICogNTIsXG4gICAgICAgIHNwZWVkOiA0NSArIE1hdGgucmFuZG9tKCkgKiA1NSxcbiAgICAgICAgYWxwaGE6IDAuMTIgKyBNYXRoLnJhbmRvbSgpICogMC4xNixcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIExheW91dCB0byBjdXJyZW50IHZpZXdwb3J0XG4gICAgdGhpcy5sYXlvdXRCb2FyZCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG5cbiAgICAvLyBJbnB1dCBoYW5kbGVycyAoY2xpY2stZHJhZyBPUiB0YXAtdGFwKVxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5wYXVzZWQpIHJldHVybjtcbiAgICAgIHRoaXMucG9pbnRlcldvcmxkLnggPSBwb2ludGVyLng7XG4gICAgICB0aGlzLnBvaW50ZXJXb3JsZC55ID0gcG9pbnRlci55O1xuXG4gICAgICAvLyAxLiBDaGVjayBjYXJhdmFuIHRhcCBmaXJzdFxuICAgICAgY29uc3QgaGl0Q2FyYXZhbiA9IHRoaXMuZmluZENhcmF2YW5BdChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBpZiAoaGl0Q2FyYXZhbikge1xuICAgICAgICB0aGlzLnNpbS5jb2xsZWN0Q2FyYXZhbihoaXRDYXJhdmFuKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyAyLiBDaGVjayB0b3dlci9wYXNzL2dhcnJpc29uIHRhcFxuICAgICAgY29uc3QgaGl0Tm9kZSA9IHRoaXMuZmluZE5vZGVBdChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBpZiAoaGl0Tm9kZSkge1xuICAgICAgICBpZiAodGhpcy5zZWxlY3RlZE5vZGVJZCAmJiB0aGlzLnNlbGVjdGVkTm9kZUlkICE9PSBoaXROb2RlLmlkKSB7XG4gICAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0udG9nZ2xlTGluayh0aGlzLnNlbGVjdGVkTm9kZUlkLCBoaXROb2RlLmlkKTtcbiAgICAgICAgICBpZiAocmVzICE9PSAnaW52YWxpZCcpIHtcbiAgICAgICAgICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSBoaXROb2RlLmlkO1xuICAgICAgICAgICAgdGhpcy5kcmFnZ2luZ0Zyb21JZCA9IGhpdE5vZGUuaWQ7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSBoaXROb2RlLmlkO1xuICAgICAgICB0aGlzLmRyYWdnaW5nRnJvbUlkID0gaGl0Tm9kZS5pZDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIDMuIENoZWNrIGlmIHVzZXIgdGFwcGVkIGRpcmVjdGx5IG9uIGFuIGV4aXN0aW5nIHJlbGF5IGxpbmsgdG8gZGlzY29ubmVjdCBpdFxuICAgICAgICBjb25zdCBoaXRMaW5rID0gdGhpcy5maW5kTGlua0F0KHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgICAgaWYgKGhpdExpbmspIHtcbiAgICAgICAgICB0aGlzLnNpbS50b2dnbGVMaW5rKGhpdExpbmsuZnJvbUlkLCBoaXRMaW5rLnRvSWQpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSBudWxsO1xuICAgICAgICB0aGlzLmRyYWdnaW5nRnJvbUlkID0gbnVsbDtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJtb3ZlJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB0aGlzLnBvaW50ZXJXb3JsZC54ID0gcG9pbnRlci54O1xuICAgICAgdGhpcy5wb2ludGVyV29ybGQueSA9IHBvaW50ZXIueTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmRyYWdnaW5nRnJvbUlkIHx8IHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2ltLnBhdXNlZCkge1xuICAgICAgICB0aGlzLmRyYWdnaW5nRnJvbUlkID0gbnVsbDtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5maW5kTm9kZUF0KHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgIGlmICh0YXJnZXQgJiYgdGFyZ2V0LmlkICE9PSB0aGlzLmRyYWdnaW5nRnJvbUlkKSB7XG4gICAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLnRvZ2dsZUxpbmsodGhpcy5kcmFnZ2luZ0Zyb21JZCwgdGFyZ2V0LmlkKTtcbiAgICAgICAgaWYgKHJlcyAhPT0gJ2ludmFsaWQnKSB7XG4gICAgICAgICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IHRhcmdldC5pZDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5kcmFnZ2luZ0Zyb21JZCA9IG51bGw7XG4gICAgfSk7XG5cbiAgICAvLyBTdWJzY3JpYmUgdG8gc2ltdWxhdGlvbiBmZWVkYmFjayBldmVudHNcbiAgICB0aGlzLm9uRGVsaXZlcmVkQm91bmQgPSAoeyBwb2ludHMgfSkgPT4ge1xuICAgICAgY29uc3QgYiA9IHRoaXMuc2ltLmdldE5vZGUoJ2JlaWppbmcnKTtcbiAgICAgIGlmIChiKSB7XG4gICAgICAgIGNvbnN0IHB0ID0gdGhpcy5ncmlkVG9TY3JlZW4oYi5neCwgYi5neSk7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQocHQueCwgcHQueSAtIDM2LCBgKyR7cG9pbnRzfSBwdHMhYCwgJyNmN2U1YjcnLCAnIzJlN2E1ZScpO1xuICAgICAgfVxuICAgIH07XG4gICAgdGhpcy5vblJhaWRIaXRCb3VuZCA9ICh7IHBhc3NJZCwgZGFtYWdlIH0pID0+IHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnNpbS5nZXROb2RlKHBhc3NJZCk7XG4gICAgICBpZiAocCkge1xuICAgICAgICBjb25zdCBwdCA9IHRoaXMuZ3JpZFRvU2NyZWVuKHAuZ3gsIHAuZ3kpO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHB0LngsIHB0LnkgLSAzMiwgYC0ke2RhbWFnZX0gR2Fycmlzb24hYCwgJyNmZmYyZTgnLCAnI2M2M2IyNycpO1xuICAgICAgfVxuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjgwLCAwLjAwOSk7XG4gICAgfTtcbiAgICB0aGlzLm9uQ2FyYXZhbkJvdW5kID0gKHsgZ3gsIGd5LCBmdWVsQm9udXMgfSkgPT4ge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLmdyaWRUb1NjcmVlbihneCwgZ3kpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChwdC54LCBwdC55IC0gMjYsIGArJHtmdWVsQm9udXN9IEZpcmV3b29kICYgSGVyYnMhYCwgJyNmZmY4ZTEnLCAnIzJlN2E1ZScpO1xuICAgIH07XG5cbiAgICB0aGlzLnNpbS5vbignc2lnbmFsRGVsaXZlcmVkJywgdGhpcy5vbkRlbGl2ZXJlZEJvdW5kKTtcbiAgICB0aGlzLnNpbS5vbigncmFpZEhpdCcsIHRoaXMub25SYWlkSGl0Qm91bmQpO1xuICAgIHRoaXMuc2ltLm9uKCdjYXJhdmFuQ29sbGVjdGVkJywgdGhpcy5vbkNhcmF2YW5Cb3VuZCk7XG5cbiAgICB0aGlzLm9uUmVzaXplQm91bmQgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0Qm9hcmQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5vblJlc2l6ZUJvdW5kKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uRGVsaXZlcmVkQm91bmQpIHRoaXMuc2ltLm9mZignc2lnbmFsRGVsaXZlcmVkJywgdGhpcy5vbkRlbGl2ZXJlZEJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uUmFpZEhpdEJvdW5kKSB0aGlzLnNpbS5vZmYoJ3JhaWRIaXQnLCB0aGlzLm9uUmFpZEhpdEJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uQ2FyYXZhbkJvdW5kKSB0aGlzLnNpbS5vZmYoJ2NhcmF2YW5Db2xsZWN0ZWQnLCB0aGlzLm9uQ2FyYXZhbkJvdW5kKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGROb2RlVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zaW0ubm9kZXMpIHtcbiAgICAgIGxldCBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGUgfCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gICAgICBpZiAobm9kZS5raW5kID09PSAndG93ZXInKSB7XG4gICAgICAgIHNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZSgwLCAwLCAnd2F0Y2h0b3dlcicsIDApLnNldE9yaWdpbigwLjUsIDAuNzIpLnNldERlcHRoKDEwKTtcbiAgICAgIH0gZWxzZSBpZiAobm9kZS5raW5kID09PSAncGFzcycpIHtcbiAgICAgICAgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ291dGVyX3Bhc3MnKS5zZXRPcmlnaW4oMC41LCAwLjU2KS5zZXREZXB0aCgxMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmVpamluZ19nYXJyaXNvbicpLnNldE9yaWdpbigwLjUsIDAuNTQpLnNldERlcHRoKDExKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBub2RlLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzFlMjgzMicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDYsIDIzNywgMjE0LCAwLjg4KScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwKVxuICAgICAgICAuc2V0RGVwdGgoMTQpO1xuXG4gICAgICBjb25zdCB0aHJlYXRCYWRnZSA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmY4ZWInLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNjNjNiMjcnLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMyB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAsIDEpXG4gICAgICAgIC5zZXREZXB0aCgyMClcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICB0aGlzLm5vZGVWaXN1YWxzLnNldChub2RlLmlkLCB7IGlkOiBub2RlLmlkLCBzcHJpdGUsIGxhYmVsLCB0aHJlYXRCYWRnZSB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGxheW91dEJvYXJkKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gQ292ZXIgdmlld3BvcnQgd2l0aCBwYXJjaG1lbnQgbWFwXG4gICAgY29uc3QgbWFwUmF0aW8gPSAyMDQ4IC8gMTAyNDtcbiAgICBjb25zdCB2aWV3UmF0aW8gPSB3aWR0aCAvIE1hdGgubWF4KDEsIGhlaWdodCk7XG4gICAgbGV0IGJnVyA9IHdpZHRoO1xuICAgIGxldCBiZ0ggPSBoZWlnaHQ7XG4gICAgaWYgKHZpZXdSYXRpbyA+IG1hcFJhdGlvKSB7XG4gICAgICBiZ0ggPSB3aWR0aCAvIG1hcFJhdGlvO1xuICAgIH0gZWxzZSB7XG4gICAgICBiZ1cgPSBoZWlnaHQgKiBtYXBSYXRpbztcbiAgICB9XG4gICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMikuc2V0RGlzcGxheVNpemUoYmdXLCBiZ0gpO1xuICAgIHRoaXMubmlnaHRUaW50LnNldFNpemUod2lkdGgsIGhlaWdodCk7XG5cbiAgICAvLyBTYWZlIGlubmVyIHJlY3QgYXZvaWRpbmcgdG9wICYgYm90dG9tIEhVRCBwbGF0ZXNcbiAgICBjb25zdCBpc05hcnJvdyA9IHdpZHRoIDwgNjgwO1xuICAgIGNvbnN0IGlzU2hvcnQgPSBoZWlnaHQgPCA0NjA7XG4gICAgY29uc3QgdG9wUGFkID0gaXNTaG9ydCA/IDU4IDogaXNOYXJyb3cgPyAxMDYgOiA4NjtcbiAgICBjb25zdCBib3R0b21QYWQgPSBpc1Nob3J0ID8gNjIgOiBpc05hcnJvdyA/IDk0IDogODQ7XG4gICAgY29uc3Qgc2lkZVBhZCA9IGlzTmFycm93ID8gMzggOiA3NDtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDIyMCwgd2lkdGggLSBzaWRlUGFkICogMik7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMTgwLCBoZWlnaHQgLSB0b3BQYWQgLSBib3R0b21QYWQpO1xuXG4gICAgLy8gS2VlcCBjb21mb3J0YWJsZSBib2FyZCBhc3BlY3QgcmF0aW8gd2hpbGUgZmlsbGluZyBzcGFjZSBuaWNlbHlcbiAgICBjb25zdCB0YXJnZXRBc3BlY3QgPSAxLjU1O1xuICAgIGxldCBidyA9IGF2YWlsVztcbiAgICBsZXQgYmggPSBidyAvIHRhcmdldEFzcGVjdDtcbiAgICBpZiAoYmggPiBhdmFpbEgpIHtcbiAgICAgIGJoID0gYXZhaWxIO1xuICAgICAgYncgPSBNYXRoLm1pbihhdmFpbFcsIGJoICogdGFyZ2V0QXNwZWN0KTtcbiAgICB9XG5cbiAgICB0aGlzLmJvYXJkUmVjdCA9IHtcbiAgICAgIHg6ICh3aWR0aCAtIGJ3KSAvIDIsXG4gICAgICB5OiB0b3BQYWQgKyAoYXZhaWxIIC0gYmgpIC8gMixcbiAgICAgIHc6IGJ3LFxuICAgICAgaDogYmgsXG4gICAgICBzY2FsZTogTWF0aC5tYXgoMC41NSwgTWF0aC5taW4oMS4xOCwgTWF0aC5taW4oYncgLyA4NjAsIGJoIC8gNDgwKSkpLFxuICAgIH07XG5cbiAgICAvLyBQb3NpdGlvbiBhbGwgbm9kZXNcbiAgICBjb25zdCBzID0gdGhpcy5ib2FyZFJlY3Quc2NhbGU7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMuc2ltLm5vZGVzKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLm5vZGVWaXN1YWxzLmdldChub2RlLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHB0ID0gdGhpcy5ncmlkVG9TY3JlZW4obm9kZS5neCwgbm9kZS5neSk7XG4gICAgICB2aXMuc3ByaXRlLnNldFBvc2l0aW9uKHB0LngsIHB0LnkpO1xuXG4gICAgICBpZiAobm9kZS5raW5kID09PSAndG93ZXInKSB7XG4gICAgICAgIC8vIHdhdGNodG93ZXJfMngxIGZyYW1lIGlzIDUxMng1MTIgd2l0aCBib2R5IGhlaWdodCB+MjU0cHhcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRTY2FsZSgwLjI0ICogcyk7XG4gICAgICB9IGVsc2UgaWYgKG5vZGUua2luZCA9PT0gJ3Bhc3MnKSB7XG4gICAgICAgIC8vIG91dGVyX3Bhc3MgaXMgMjU2eDI1NiB3aXRoIGJvZHkgaGVpZ2h0IH4yMzVweFxuICAgICAgICB2aXMuc3ByaXRlLnNldFNjYWxlKDAuMzEgKiBzKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIGJlaWppbmdfZ2Fycmlzb24gaXMgMjU2eDI1NiB3aXRoIGJvZHkgaGVpZ2h0IH4xNzNweFxuICAgICAgICB2aXMuc3ByaXRlLnNldFNjYWxlKDAuMzggKiBzKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgbGFiZWxPZmZzZXRZID0gKG5vZGUua2luZCA9PT0gJ3Rvd2VyJyA/IDI1IDogMzQpICogcztcbiAgICAgIHZpcy5sYWJlbC5zZXRQb3NpdGlvbihwdC54LCBwdC55ICsgbGFiZWxPZmZzZXRZKTtcbiAgICAgIHZpcy5sYWJlbC5zZXRGb250U2l6ZShNYXRoLm1heCgxMCwgTWF0aC5yb3VuZCgxMyAqIHMpKSk7XG4gICAgICAvLyBIaWRlIGlubmVyIHRvd2VyIGxhYmVscyBvbiB2ZXJ5IHNtYWxsIHBvcnRyYWl0IHNjcmVlbnMgdG8gYXZvaWQgY2x1dHRlclxuICAgICAgdmlzLmxhYmVsLnNldFZpc2libGUobm9kZS5raW5kICE9PSAndG93ZXInIHx8IHdpZHRoID49IDU0MCk7XG5cbiAgICAgIHZpcy50aHJlYXRCYWRnZS5zZXRQb3NpdGlvbihNYXRoLm1heCg4LCBwdC54IC0gMzIgKiBzKSwgcHQueSAtIDM0ICogcyk7XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3Qmx1ZXByaW50R3JpZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBncmlkVG9TY3JlZW4oZ3g6IG51bWJlciwgZ3k6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgbnggPSBneCAvIChHUklEX0NPTFMgLSAxKTtcbiAgICBjb25zdCBueSA9IGd5IC8gKEdSSURfUk9XUyAtIDEpO1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLmJvYXJkUmVjdC54ICsgbnggKiB0aGlzLmJvYXJkUmVjdC53LFxuICAgICAgeTogdGhpcy5ib2FyZFJlY3QueSArIG55ICogdGhpcy5ib2FyZFJlY3QuaCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Qmx1ZXByaW50R3JpZCgpOiB2b2lkIHtcbiAgICB0aGlzLmdyaWRHZnguY2xlYXIoKTtcbiAgICAvLyBEcmF3IHN1YnRsZSBpbmsgc2lnaHRsaW5lIG5ldHdvcmsgYmV0d2VlbiBhbGwgdmFsaWQgbGlua2FibGUgcGFpcnNcbiAgICB0aGlzLmdyaWRHZngubGluZVN0eWxlKDEuMiwgMHgyMzM4NGQsIDAuMTYpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zaW0ubm9kZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGZvciAobGV0IGogPSBpICsgMTsgaiA8IHRoaXMuc2ltLm5vZGVzLmxlbmd0aDsgaisrKSB7XG4gICAgICAgIGNvbnN0IGEgPSB0aGlzLnNpbS5ub2Rlc1tpXTtcbiAgICAgICAgY29uc3QgYiA9IHRoaXMuc2ltLm5vZGVzW2pdO1xuICAgICAgICBpZiAoIXRoaXMuc2ltLmNhbkxpbmsoYS5pZCwgYi5pZCkpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBwYSA9IHRoaXMuZ3JpZFRvU2NyZWVuKGEuZ3gsIGEuZ3kpO1xuICAgICAgICBjb25zdCBwYiA9IHRoaXMuZ3JpZFRvU2NyZWVuKGIuZ3gsIGIuZ3kpO1xuICAgICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKHRoaXMuZ3JpZEdmeCwgcGEueCwgcGEueSwgcGIueCwgcGIueSwgNSwgNyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RGFzaGVkTGluZShcbiAgICBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB4MTogbnVtYmVyLFxuICAgIHkxOiBudW1iZXIsXG4gICAgeDI6IG51bWJlcixcbiAgICB5MjogbnVtYmVyLFxuICAgIGRhc2g6IG51bWJlcixcbiAgICBnYXA6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBkeCA9IHgyIC0geDE7XG4gICAgY29uc3QgZHkgPSB5MiAtIHkxO1xuICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgaWYgKGRpc3QgPCAxKSByZXR1cm47XG4gICAgY29uc3QgdXggPSBkeCAvIGRpc3Q7XG4gICAgY29uc3QgdXkgPSBkeSAvIGRpc3Q7XG4gICAgbGV0IHBvcyA9IDA7XG4gICAgd2hpbGUgKHBvcyA8IGRpc3QpIHtcbiAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKHBvcyArIGRhc2gsIGRpc3QpO1xuICAgICAgZ2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgZ2Z4Lm1vdmVUbyh4MSArIHV4ICogcG9zLCB5MSArIHV5ICogcG9zKTtcbiAgICAgIGdmeC5saW5lVG8oeDEgKyB1eCAqIGVuZCwgeTEgKyB1eSAqIGVuZCk7XG4gICAgICBnZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgcG9zICs9IGRhc2ggKyBnYXA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTm9kZUF0KHg6IG51bWJlciwgeTogbnVtYmVyKTogVG93ZXJOb2RlIHwgbnVsbCB7XG4gICAgY29uc3QgaGl0UmFkaXVzID0gTWF0aC5tYXgoMzAsIDM4ICogdGhpcy5ib2FyZFJlY3Quc2NhbGUpO1xuICAgIGxldCBiZXN0OiBUb3dlck5vZGUgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSBoaXRSYWRpdXM7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMuc2ltLm5vZGVzKSB7XG4gICAgICBjb25zdCBwdCA9IHRoaXMuZ3JpZFRvU2NyZWVuKG5vZGUuZ3gsIG5vZGUuZ3kpO1xuICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3QoeCAtIHB0LngsIHkgLSBwdC55KTtcbiAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICBiZXN0ID0gbm9kZTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwcml2YXRlIGZpbmRDYXJhdmFuQXQoeDogbnVtYmVyLCB5OiBudW1iZXIpOiBzdHJpbmcgfCBudWxsIHtcbiAgICBjb25zdCBoaXRSYWRpdXMgPSBNYXRoLm1heCgzMiwgNDIgKiB0aGlzLmJvYXJkUmVjdC5zY2FsZSk7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuc2ltLmNhcmF2YW5zKSB7XG4gICAgICBpZiAoYy5jb2xsZWN0ZWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcHQgPSB0aGlzLmdyaWRUb1NjcmVlbihjLmd4LCBjLmd5KTtcbiAgICAgIGlmIChNYXRoLmh5cG90KHggLSBwdC54LCB5IC0gcHQueSkgPD0gaGl0UmFkaXVzKSB7XG4gICAgICAgIHJldHVybiBjLmlkO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgZmluZExpbmtBdCh4OiBudW1iZXIsIHk6IG51bWJlcik6IHsgZnJvbUlkOiBzdHJpbmc7IHRvSWQ6IHN0cmluZyB9IHwgbnVsbCB7XG4gICAgY29uc3QgdGhyZXNob2xkID0gMTY7XG4gICAgZm9yIChjb25zdCBsaW5rIG9mIHRoaXMuc2ltLmxpbmtzKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5zaW0uZ2V0Tm9kZShsaW5rLmZyb21JZCk7XG4gICAgICBjb25zdCBiID0gdGhpcy5zaW0uZ2V0Tm9kZShsaW5rLnRvSWQpO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHBhID0gdGhpcy5ncmlkVG9TY3JlZW4oYS5neCwgYS5neSk7XG4gICAgICBjb25zdCBwYiA9IHRoaXMuZ3JpZFRvU2NyZWVuKGIuZ3gsIGIuZ3kpO1xuICAgICAgY29uc3QgZCA9IHRoaXMucG9pbnRUb1NlZ21lbnREaXN0KHgsIHksIHBhLngsIHBhLnksIHBiLngsIHBiLnkpO1xuICAgICAgaWYgKGQgPD0gdGhyZXNob2xkKSByZXR1cm4gbGluaztcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwcml2YXRlIHBvaW50VG9TZWdtZW50RGlzdChcbiAgICBweDogbnVtYmVyLFxuICAgIHB5OiBudW1iZXIsXG4gICAgeDE6IG51bWJlcixcbiAgICB5MTogbnVtYmVyLFxuICAgIHgyOiBudW1iZXIsXG4gICAgeTI6IG51bWJlclxuICApOiBudW1iZXIge1xuICAgIGNvbnN0IGR4ID0geDIgLSB4MTtcbiAgICBjb25zdCBkeSA9IHkyIC0geTE7XG4gICAgY29uc3QgbGVuU3EgPSBkeCAqIGR4ICsgZHkgKiBkeTtcbiAgICBpZiAobGVuU3EgPT09IDApIHJldHVybiBNYXRoLmh5cG90KHB4IC0geDEsIHB5IC0geTEpO1xuICAgIGNvbnN0IHQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCAoKHB4IC0geDEpICogZHggKyAocHkgLSB5MSkgKiBkeSkgLyBsZW5TcSkpO1xuICAgIHJldHVybiBNYXRoLmh5cG90KHB4IC0gKHgxICsgdCAqIGR4KSwgcHkgLSAoeTEgKyB0ICogZHkpKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICBtZXNzYWdlOiBzdHJpbmcsXG4gICAgY29sb3I6IHN0cmluZyxcbiAgICBiZ0NvbG9yOiBzdHJpbmdcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBiZ0NvbG9yLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDQgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDI1KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gNDIsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxNDUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YU1zIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLmFuaW1UaW1lICs9IGR0O1xuXG4gICAgLy8gU3RlcCBzaW11bGF0aW9uICYgZHluYW1pYyBlbWJlciBhdWRpb1xuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIGNvbnN0IGZ1ZWxTdGF0cyA9IHRoaXMuc2ltLmdldExvd2VzdExpdEZ1ZWxSYXRpbygpO1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5zaW0ucGF1c2VkKSB7XG4gICAgICB0aGlzLmF1ZGlvLnVwZGF0ZUVtYmVyQ3JhY2tsZShkdCwgZnVlbFN0YXRzLmxpdENvdW50LCBmdWVsU3RhdHMubG93ZXN0UmF0aW8pO1xuICAgIH1cblxuICAgIC8vIFNtb290aCBkYXkvbmlnaHQgdGludCB0cmFuc2l0aW9uXG4gICAgY29uc3QgdGFyZ2V0TmlnaHQgPSB0aGlzLnNpbS5waGFzZSA9PT0gJ25pZ2h0JyA/IDAuNDQgOiAwO1xuICAgIHRoaXMubmlnaHRBbHBoYSArPSAodGFyZ2V0TmlnaHQgLSB0aGlzLm5pZ2h0QWxwaGEpICogTWF0aC5taW4oMSwgZHQgKiAyLjUpO1xuICAgIHRoaXMubmlnaHRUaW50LnNldEFscGhhKHRoaXMubmlnaHRBbHBoYSk7XG5cbiAgICAvLyBTeW5jIHNwcml0ZXMgJiByZW5kZXIgZHluYW1pYyBvdmVybGF5c1xuICAgIHRoaXMuc3luY1dhdGNodG93ZXJGcmFtZXMoKTtcbiAgICB0aGlzLnN5bmNNaXN0U3ByaXRlcygpO1xuICAgIHRoaXMuc3luY0NhcmF2YW5TcHJpdGVzKCk7XG4gICAgdGhpcy5yZW5kZXJMaW5rcygpO1xuICAgIHRoaXMucmVuZGVyRHJhZ1ByZXZpZXcoKTtcbiAgICB0aGlzLnVwZGF0ZUFuZFJlbmRlckZYKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1dhdGNodG93ZXJGcmFtZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMuc2ltLm5vZGVzKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLm5vZGVWaXN1YWxzLmdldChub2RlLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcblxuICAgICAgaWYgKG5vZGUua2luZCA9PT0gJ3Rvd2VyJykge1xuICAgICAgICBjb25zdCBzcCA9IHZpcy5zcHJpdGUgYXMgUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgICAgICAgc3Auc2V0RnJhbWUobm9kZS5saXQgPyAxIDogMCk7XG4gICAgICAgIGlmIChub2RlLmluTWlzdCkge1xuICAgICAgICAgIHNwLnNldFRpbnQoMHg5ZmIyYzIpO1xuICAgICAgICB9IGVsc2UgaWYgKG5vZGUuZnVlbCA8PSA1KSB7XG4gICAgICAgICAgc3Auc2V0VGludCgweDg4ODA3OCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgc3AuY2xlYXJUaW50KCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gVGhyZWF0IGJhZGdlIG9uIG91dGVyIHBhc3Nlc1xuICAgICAgaWYgKG5vZGUua2luZCA9PT0gJ3Bhc3MnKSB7XG4gICAgICAgIGNvbnN0IHRocmVhdCA9IHRoaXMuc2ltLnRocmVhdHMuZmluZCgodCkgPT4gdC5wYXNzSWQgPT09IG5vZGUuaWQpO1xuICAgICAgICBpZiAodGhyZWF0KSB7XG4gICAgICAgICAgY29uc3QgaW5mbyA9IFNJR05BTF9DT0RFX0lORk9bdGhyZWF0LmNvZGVdO1xuICAgICAgICAgIGNvbnN0IHNlYyA9IE1hdGgubWF4KDAsIE1hdGguY2VpbCh0aHJlYXQudGltZVJlbWFpbmluZykpO1xuICAgICAgICAgIGNvbnN0IHN0YXR1cyA9IHRocmVhdC5kZWxpdmVyaW5nXG4gICAgICAgICAgICA/IGBSZWxheWluZyBDb2RlICR7dGhyZWF0LmNvZGV9IWBcbiAgICAgICAgICAgIDogYENvZGUgJHt0aHJlYXQuY29kZX06ICR7aW5mby5uYW1lfSAoJHtzZWN9cylgO1xuICAgICAgICAgIHZpcy50aHJlYXRCYWRnZS5zZXRUZXh0KHN0YXR1cykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgICB2aXMudGhyZWF0QmFkZ2Uuc2V0QmFja2dyb3VuZENvbG9yKHRocmVhdC5kZWxpdmVyaW5nID8gJyMyZTdhNWUnIDogJyNjNjNiMjcnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2aXMudGhyZWF0QmFkZ2Uuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNNaXN0U3ByaXRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0KHRoaXMuc2ltLm1pc3Rab25lcy5tYXAoKG0pID0+IG0uaWQpKTtcbiAgICBmb3IgKGNvbnN0IFtpZCwgc3BdIG9mIHRoaXMubWlzdFNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5taXN0U3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBzID0gdGhpcy5ib2FyZFJlY3Quc2NhbGU7XG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuc2ltLm1pc3Rab25lcykge1xuICAgICAgbGV0IHNwID0gdGhpcy5taXN0U3ByaXRlcy5nZXQobS5pZCk7XG4gICAgICBpZiAoIXNwKSB7XG4gICAgICAgIHNwID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ21pc3RfY2xvdWQnKS5zZXREZXB0aCgxNSk7XG4gICAgICAgIHRoaXMubWlzdFNwcml0ZXMuc2V0KG0uaWQsIHNwKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHB0ID0gdGhpcy5ncmlkVG9TY3JlZW4obS5neCwgbS5neSk7XG4gICAgICBjb25zdCBkcmlmdFggPSBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMC43ICsgbS5neCkgKiA4O1xuICAgICAgY29uc3QgZHJpZnRZID0gTWF0aC5jb3ModGhpcy5hbmltVGltZSAqIDAuNTUgKyBtLmd5KSAqIDU7XG4gICAgICBzcC5zZXRQb3NpdGlvbihwdC54ICsgZHJpZnRYLCBwdC55ICsgZHJpZnRZKTtcbiAgICAgIHNwLnNldFNjYWxlKDAuODggKiBzICogbS5yYWRpdXMpO1xuICAgICAgc3Auc2V0QWxwaGEoMC44MiAqIG0uYWxwaGEpO1xuICAgICAgc3Auc2V0QW5nbGUoTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDAuMykgKiA2KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNDYXJhdmFuU3ByaXRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0KHRoaXMuc2ltLmNhcmF2YW5zLmZpbHRlcigoYykgPT4gIWMuY29sbGVjdGVkKS5tYXAoKGMpID0+IGMuaWQpKTtcbiAgICBmb3IgKGNvbnN0IFtpZCwgZW50cnldIG9mIHRoaXMuY2FyYXZhblNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIGVudHJ5LnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIGVudHJ5LmxhYmVsLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jYXJhdmFuU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBzID0gdGhpcy5ib2FyZFJlY3Quc2NhbGU7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuc2ltLmNhcmF2YW5zKSB7XG4gICAgICBpZiAoYy5jb2xsZWN0ZWQpIGNvbnRpbnVlO1xuICAgICAgbGV0IGVudHJ5ID0gdGhpcy5jYXJhdmFuU3ByaXRlcy5nZXQoYy5pZCk7XG4gICAgICBpZiAoIWVudHJ5KSB7XG4gICAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjYXJhdmFuJykuc2V0T3JpZ2luKDAuNSwgMC41NSkuc2V0RGVwdGgoMTYpO1xuICAgICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoMCwgMCwgJ1RhcDogK0ZpcmV3b29kJywge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgICBjb2xvcjogJyNmZmY5ZTYnLFxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzJlN2E1ZScsXG4gICAgICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAgIC5zZXREZXB0aCgyMSk7XG4gICAgICAgIGVudHJ5ID0geyBzcHJpdGUsIGxhYmVsIH07XG4gICAgICAgIHRoaXMuY2FyYXZhblNwcml0ZXMuc2V0KGMuaWQsIGVudHJ5KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHB0ID0gdGhpcy5ncmlkVG9TY3JlZW4oYy5neCwgYy5neSk7XG4gICAgICBjb25zdCBib2IgPSBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNi41KSAqIDIuNTtcbiAgICAgIGVudHJ5LnNwcml0ZS5zZXRQb3NpdGlvbihwdC54LCBwdC55ICsgYm9iKS5zZXRTY2FsZSgwLjI3ICogcyk7XG4gICAgICBlbnRyeS5sYWJlbC5zZXRQb3NpdGlvbihwdC54LCBwdC55IC0gMjYgKiBzICsgYm9iKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckxpbmtzKCk6IHZvaWQge1xuICAgIHRoaXMubGlua0dmeC5jbGVhcigpO1xuICAgIGNvbnN0IGlzTmlnaHQgPSB0aGlzLnNpbS5waGFzZSA9PT0gJ25pZ2h0JztcblxuICAgIGZvciAoY29uc3QgbGluayBvZiB0aGlzLnNpbS5saW5rcykge1xuICAgICAgY29uc3QgYSA9IHRoaXMuc2ltLmdldE5vZGUobGluay5mcm9tSWQpO1xuICAgICAgY29uc3QgYiA9IHRoaXMuc2ltLmdldE5vZGUobGluay50b0lkKTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG4gICAgICBjb25zdCBwYSA9IHRoaXMuZ3JpZFRvU2NyZWVuKGEuZ3gsIGEuZ3kpO1xuICAgICAgY29uc3QgcGIgPSB0aGlzLmdyaWRUb1NjcmVlbihiLmd4LCBiLmd5KTtcblxuICAgICAgaWYgKGxpbmsuYmxvY2tlZEJ5TWlzdCkge1xuICAgICAgICB0aGlzLmxpbmtHZngubGluZVN0eWxlKDMuNSwgMHg2ZjhmYTgsIDAuNzgpO1xuICAgICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKHRoaXMubGlua0dmeCwgcGEueCwgcGEueSwgcGIueCwgcGIueSwgNywgNyk7XG4gICAgICB9IGVsc2UgaWYgKGxpbmsuYmxvY2tlZEJ5V2luZCkge1xuICAgICAgICB0aGlzLmxpbmtHZngubGluZVN0eWxlKDMuNSwgMHhlMjhkMjYsIDAuODgpO1xuICAgICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKHRoaXMubGlua0dmeCwgcGEueCwgcGEueSwgcGIueCwgcGIueSwgOCwgNik7XG4gICAgICB9IGVsc2UgaWYgKGxpbmsuYWN0aXZlKSB7XG4gICAgICAgIC8vIE91dGVyIGdsb3dpbmcgYXVyYVxuICAgICAgICBjb25zdCBnbG93Q29sb3IgPSBpc05pZ2h0ID8gMHhmZjliMmYgOiAweGM2M2IyNztcbiAgICAgICAgdGhpcy5saW5rR2Z4LmxpbmVTdHlsZSg5LCBnbG93Q29sb3IsIGlzTmlnaHQgPyAwLjMyIDogMC4yKTtcbiAgICAgICAgdGhpcy5saW5rR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLmxpbmtHZngubW92ZVRvKHBhLngsIHBhLnkpO1xuICAgICAgICB0aGlzLmxpbmtHZngubGluZVRvKHBiLngsIHBiLnkpO1xuICAgICAgICB0aGlzLmxpbmtHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIC8vIENvcmUgY3Jpc3AgY29uZHVpdCBsaW5lXG4gICAgICAgIHRoaXMubGlua0dmeC5saW5lU3R5bGUoMy41LCBpc05pZ2h0ID8gMHhmZmQwNjYgOiAweGM2M2IyNywgMC45NCk7XG4gICAgICAgIHRoaXMubGlua0dmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5saW5rR2Z4Lm1vdmVUbyhwYS54LCBwYS55KTtcbiAgICAgICAgdGhpcy5saW5rR2Z4LmxpbmVUbyhwYi54LCBwYi55KTtcbiAgICAgICAgdGhpcy5saW5rR2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgICAgICAvLyBGbG93aW5nIHNpZ25hbCBiZWFkIGFsb25nIGFjdGl2ZSByZWxheVxuICAgICAgICBjb25zdCB0ID0gKHRoaXMuYW5pbVRpbWUgKiAwLjU1KSAlIDE7XG4gICAgICAgIGNvbnN0IGZyb21QdCA9IGEuZ3ggPD0gYi5neCA/IHBhIDogcGI7XG4gICAgICAgIGNvbnN0IHRvUHQgPSBhLmd4IDw9IGIuZ3ggPyBwYiA6IHBhO1xuICAgICAgICBjb25zdCBieCA9IGZyb21QdC54ICsgKHRvUHQueCAtIGZyb21QdC54KSAqIHQ7XG4gICAgICAgIGNvbnN0IGJ5ID0gZnJvbVB0LnkgKyAodG9QdC55IC0gZnJvbVB0LnkpICogdDtcbiAgICAgICAgdGhpcy5saW5rR2Z4LmZpbGxTdHlsZShpc05pZ2h0ID8gMHhmZmYyYjIgOiAweGZmNzczMywgMC45NSk7XG4gICAgICAgIHRoaXMubGlua0dmeC5maWxsQ2lyY2xlKGJ4LCBieSwgNC4yKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRyYWdQcmV2aWV3KCk6IHZvaWQge1xuICAgIHRoaXMuZHJhZ0dmeC5jbGVhcigpO1xuICAgIGNvbnN0IGFuY2hvcklkID0gdGhpcy5kcmFnZ2luZ0Zyb21JZCA/PyB0aGlzLnNlbGVjdGVkTm9kZUlkO1xuICAgIGlmICghYW5jaG9ySWQgfHwgdGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGNvbnN0IGFuY2hvciA9IHRoaXMuc2ltLmdldE5vZGUoYW5jaG9ySWQpO1xuICAgIGlmICghYW5jaG9yKSByZXR1cm47XG4gICAgY29uc3QgcGEgPSB0aGlzLmdyaWRUb1NjcmVlbihhbmNob3IuZ3gsIGFuY2hvci5neSk7XG4gICAgY29uc3QgcyA9IHRoaXMuYm9hcmRSZWN0LnNjYWxlO1xuXG4gICAgLy8gSGlnaGxpZ2h0IHNlbGVjdGVkIG5vZGUgcmluZ1xuICAgIHRoaXMuZHJhZ0dmeC5saW5lU3R5bGUoMi41LCAweGUyOGQyNiwgMC45KTtcbiAgICB0aGlzLmRyYWdHZnguc3Ryb2tlQ2lyY2xlKHBhLngsIHBhLnksIDI4ICogcyk7XG5cbiAgICAvLyBIaWdobGlnaHQgdmFsaWQgbmVpZ2hib3IgdGFyZ2V0c1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLnNpbS5ub2Rlcykge1xuICAgICAgaWYgKCF0aGlzLnNpbS5jYW5MaW5rKGFuY2hvci5pZCwgbm9kZS5pZCkpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcGIgPSB0aGlzLmdyaWRUb1NjcmVlbihub2RlLmd4LCBub2RlLmd5KTtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC40NSArIDAuMzUgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNSk7XG4gICAgICB0aGlzLmRyYWdHZngubGluZVN0eWxlKDIsIDB4MmU3YTVlLCBwdWxzZSk7XG4gICAgICB0aGlzLmRyYWdHZnguc3Ryb2tlQ2lyY2xlKHBiLngsIHBiLnksIDI1ICogcyk7XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIGRyYWcgbGluZVxuICAgIGlmICh0aGlzLmRyYWdnaW5nRnJvbUlkKSB7XG4gICAgICB0aGlzLmRyYWdHZngubGluZVN0eWxlKDMsIDB4YzYzYjI3LCAwLjc4KTtcbiAgICAgIHRoaXMuZHJhZ0dmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMuZHJhZ0dmeC5tb3ZlVG8ocGEueCwgcGEueSk7XG4gICAgICB0aGlzLmRyYWdHZngubGluZVRvKHRoaXMucG9pbnRlcldvcmxkLngsIHRoaXMucG9pbnRlcldvcmxkLnkpO1xuICAgICAgdGhpcy5kcmFnR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUFuZFJlbmRlckZYKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmZ4R2Z4LmNsZWFyKCk7XG4gICAgY29uc3QgcyA9IHRoaXMuYm9hcmRSZWN0LnNjYWxlO1xuICAgIGNvbnN0IGlzTmlnaHQgPSB0aGlzLnNpbS5waGFzZSA9PT0gJ25pZ2h0JztcbiAgICBjb25zdCB3aW5kVmVjID0gV0lORF9WRUNUT1JTW3RoaXMuc2ltLndpbmREaXJdO1xuICAgIGNvbnN0IHdpbmRNdWx0ID1cbiAgICAgIHRoaXMuc2ltLndpbmRTdHJlbmd0aCA9PT0gJ2d1c3QnID8gMi40IDogdGhpcy5zaW0ud2luZFN0cmVuZ3RoID09PSAnYnJlZXplJyA/IDEuMiA6IDAuNDtcblxuICAgIC8vIDEuIEFtYmllbnQgd2luZCBzdHJlYWtzIGFjcm9zcyB0aGUgcGFyY2htZW50IG1hcFxuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy53aW5kU3RyZWFrcykge1xuICAgICAgc3QueCArPSB3aW5kVmVjLmR4ICogc3Quc3BlZWQgKiB3aW5kTXVsdCAqIGR0O1xuICAgICAgc3QueSArPSB3aW5kVmVjLmR5ICogc3Quc3BlZWQgKiB3aW5kTXVsdCAqIGR0O1xuICAgICAgaWYgKHN0LnggPCAtODApIHN0LnggPSB0aGlzLnNjYWxlLndpZHRoICsgODA7XG4gICAgICBpZiAoc3QueCA+IHRoaXMuc2NhbGUud2lkdGggKyA4MCkgc3QueCA9IC04MDtcbiAgICAgIGlmIChzdC55IDwgLTgwKSBzdC55ID0gdGhpcy5zY2FsZS5oZWlnaHQgKyA4MDtcbiAgICAgIGlmIChzdC55ID4gdGhpcy5zY2FsZS5oZWlnaHQgKyA4MCkgc3QueSA9IC04MDtcblxuICAgICAgY29uc3Qgc3RyZWFrQWxwaGEgPVxuICAgICAgICB0aGlzLnNpbS53aW5kU3RyZW5ndGggPT09ICdndXN0JyA/IHN0LmFscGhhICogMS45IDogc3QuYWxwaGEgKiAwLjg1O1xuICAgICAgdGhpcy5meEdmeC5saW5lU3R5bGUoXG4gICAgICAgIDEuNCxcbiAgICAgICAgaXNOaWdodCA/IDB4YjVjOWUzIDogMHgzYjRkNWUsXG4gICAgICAgIE1hdGgubWluKDAuNDIsIHN0cmVha0FscGhhKVxuICAgICAgKTtcbiAgICAgIHRoaXMuZnhHZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLmZ4R2Z4Lm1vdmVUbyhzdC54LCBzdC55KTtcbiAgICAgIHRoaXMuZnhHZngubGluZVRvKHN0LnggLSB3aW5kVmVjLmR4ICogc3QubGVuLCBzdC55IC0gd2luZFZlYy5keSAqIHN0Lmxlbik7XG4gICAgICB0aGlzLmZ4R2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyAyLiBXYXRjaHRvd2VyIHJhZGlhbCBmdWVsIHJpbmdzICsgdHV0b3JpYWwgcHVsc2UgcmluZ1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLnNpbS5ub2Rlcykge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLmdyaWRUb1NjcmVlbihub2RlLmd4LCBub2RlLmd5KTtcblxuICAgICAgaWYgKG5vZGUua2luZCA9PT0gJ3Rvd2VyJykge1xuICAgICAgICBjb25zdCByYXRpbyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIG5vZGUuZnVlbCAvIG5vZGUubWF4RnVlbCkpO1xuICAgICAgICBjb25zdCByID0gMjQgKiBzO1xuICAgICAgICAvLyBCYWNrZ3JvdW5kIHRyYWNrXG4gICAgICAgIHRoaXMuZnhHZngubGluZVN0eWxlKDMuNSwgMHgxZTI4MzIsIDAuMjUpO1xuICAgICAgICB0aGlzLmZ4R2Z4LnN0cm9rZUNpcmNsZShwdC54LCBwdC55ICsgNCAqIHMsIHIpO1xuICAgICAgICAvLyBGdWVsIGFyY1xuICAgICAgICBjb25zdCBjb2xvciA9IHJhdGlvID4gMC41ID8gMHgyZTdhNWUgOiByYXRpbyA+IDAuMjUgPyAweGUyOGQyNiA6IDB4YzYzYjI3O1xuICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZSgzLjUsIGNvbG9yLCAwLjkyKTtcbiAgICAgICAgdGhpcy5meEdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5meEdmeC5hcmMoXG4gICAgICAgICAgcHQueCxcbiAgICAgICAgICBwdC55ICsgNCAqIHMsXG4gICAgICAgICAgcixcbiAgICAgICAgICAtTWF0aC5QSSAvIDIsXG4gICAgICAgICAgLU1hdGguUEkgLyAyICsgTWF0aC5QSSAqIDIgKiByYXRpbyxcbiAgICAgICAgICBmYWxzZVxuICAgICAgICApO1xuICAgICAgICB0aGlzLmZ4R2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cblxuICAgICAgLy8gVHV0b3JpYWwgaGlnaGxpZ2h0IG9uIEp1eW9uZyBQYXNzIGluIFN0ZXAgMFxuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMuc2ltLnR1dG9yaWFsU3RlcCA9PT0gMCAmJiBub2RlLmlkID09PSAncGFzc19taWQnKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlUiA9ICgzMCArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA1KSAqIDYpICogcztcbiAgICAgICAgdGhpcy5meEdmeC5saW5lU3R5bGUoMywgMHhmZmI0NDMsIDAuOTUpO1xuICAgICAgICB0aGlzLmZ4R2Z4LnN0cm9rZUNpcmNsZShwdC54LCBwdC55LCBwdWxzZVIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIE91dGVyIFBhc3MgdGhyZWF0IGNvdW50ZG93biBhcmNzICYgZGVsaXZlcmluZyBzaWduYWwgcHVsc2VzXG4gICAgZm9yIChjb25zdCB0aHJlYXQgb2YgdGhpcy5zaW0udGhyZWF0cykge1xuICAgICAgY29uc3QgcGFzcyA9IHRoaXMuc2ltLmdldE5vZGUodGhyZWF0LnBhc3NJZCk7XG4gICAgICBpZiAocGFzcykge1xuICAgICAgICBjb25zdCBwdCA9IHRoaXMuZ3JpZFRvU2NyZWVuKHBhc3MuZ3gsIHBhc3MuZ3kpO1xuICAgICAgICBjb25zdCByYXRpbyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHRocmVhdC50aW1lUmVtYWluaW5nIC8gdGhyZWF0Lm1heFRpbWUpKTtcbiAgICAgICAgY29uc3QgciA9IDM0ICogcztcbiAgICAgICAgdGhpcy5meEdmeC5saW5lU3R5bGUoNC41LCAweDFlMjgzMiwgMC4zKTtcbiAgICAgICAgdGhpcy5meEdmeC5zdHJva2VDaXJjbGUocHQueCwgcHQueSwgcik7XG4gICAgICAgIGNvbnN0IGFyY0NvbG9yID0gdGhyZWF0LmRlbGl2ZXJpbmcgPyAweDJlN2E1ZSA6IHJhdGlvIDwgMC4zID8gMHhjNjNiMjcgOiAweGUyOGQyNjtcbiAgICAgICAgdGhpcy5meEdmeC5saW5lU3R5bGUoNC41LCBhcmNDb2xvciwgMC45NSk7XG4gICAgICAgIHRoaXMuZnhHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMuZnhHZnguYXJjKHB0LngsIHB0LnksIHIsIC1NYXRoLlBJIC8gMiwgLU1hdGguUEkgLyAyICsgTWF0aC5QSSAqIDIgKiByYXRpbywgZmFsc2UpO1xuICAgICAgICB0aGlzLmZ4R2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cblxuICAgICAgLy8gVHJhdmVsaW5nIHNpZ25hbCBvcmIgYWxvbmcgZGVsaXZlcnkgcGF0aFxuICAgICAgaWYgKHRocmVhdC5kZWxpdmVyaW5nICYmIHRocmVhdC5kZWxpdmVyeVBhdGgubGVuZ3RoID49IDIpIHtcbiAgICAgICAgY29uc3Qgc2VnQ291bnQgPSB0aHJlYXQuZGVsaXZlcnlQYXRoLmxlbmd0aCAtIDE7XG4gICAgICAgIGNvbnN0IHNjYWxlZCA9IHRocmVhdC5kZWxpdmVyeVByb2dyZXNzICogc2VnQ291bnQ7XG4gICAgICAgIGNvbnN0IHNlZ0lkeCA9IE1hdGgubWluKHNlZ0NvdW50IC0gMSwgTWF0aC5mbG9vcihzY2FsZWQpKTtcbiAgICAgICAgY29uc3QgbG9jYWxUID0gc2NhbGVkIC0gc2VnSWR4O1xuICAgICAgICBjb25zdCBuQSA9IHRoaXMuc2ltLmdldE5vZGUodGhyZWF0LmRlbGl2ZXJ5UGF0aFtzZWdJZHhdKTtcbiAgICAgICAgY29uc3QgbkIgPSB0aGlzLnNpbS5nZXROb2RlKHRocmVhdC5kZWxpdmVyeVBhdGhbc2VnSWR4ICsgMV0pO1xuICAgICAgICBpZiAobkEgJiYgbkIpIHtcbiAgICAgICAgICBjb25zdCBwQSA9IHRoaXMuZ3JpZFRvU2NyZWVuKG5BLmd4LCBuQS5neSk7XG4gICAgICAgICAgY29uc3QgcEIgPSB0aGlzLmdyaWRUb1NjcmVlbihuQi5neCwgbkIuZ3kpO1xuICAgICAgICAgIGNvbnN0IG94ID0gcEEueCArIChwQi54IC0gcEEueCkgKiBsb2NhbFQ7XG4gICAgICAgICAgY29uc3Qgb3kgPSBwQS55ICsgKHBCLnkgLSBwQS55KSAqIGxvY2FsVDtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxTdHlsZShpc05pZ2h0ID8gMHhmZmQ2NjYgOiAweGM2M2IyNywgMC4zMik7XG4gICAgICAgICAgdGhpcy5meEdmeC5maWxsQ2lyY2xlKG94LCBveSwgMTYgKiBzKTtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxTdHlsZShpc05pZ2h0ID8gMHhmZmY4Y2MgOiAweGZmN2IyOSwgMC45OCk7XG4gICAgICAgICAgdGhpcy5meEdmeC5maWxsQ2lyY2xlKG94LCBveSwgOCAqIHMpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gQ2FyYXZhbiBnb2xkZW4gcHVsc2UgcmluZ1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLnNpbS5jYXJhdmFucykge1xuICAgICAgaWYgKGMuY29sbGVjdGVkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHB0ID0gdGhpcy5ncmlkVG9TY3JlZW4oYy5neCwgYy5neSk7XG4gICAgICBjb25zdCBwciA9ICgyMiArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA2KSAqIDQpICogcztcbiAgICAgIHRoaXMuZnhHZngubGluZVN0eWxlKDIuNSwgMHgyZTdhNWUsIDAuODUpO1xuICAgICAgdGhpcy5meEdmeC5zdHJva2VDaXJjbGUocHQueCwgcHQueSwgcHIpO1xuICAgIH1cblxuICAgIC8vIDUuIFNwYXduIHJpc2luZyBTbW9rZSBQbHVtZXMgKERheSkgb3IgRmlyZSBTcGFya3MgKE5pZ2h0KSBvbiBsaXQgdG93ZXJzXG4gICAgdGhpcy5wdWZmU3Bhd25UaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy5wdWZmU3Bhd25UaW1lciA+PSAwLjIyKSB7XG4gICAgICB0aGlzLnB1ZmZTcGF3blRpbWVyID0gMDtcbiAgICAgIGNvbnN0IHBsdW1lQ291bnQgPSB0aGlzLnNpbS5zZWxlY3RlZENvZGU7XG4gICAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zaW0ubm9kZXMpIHtcbiAgICAgICAgaWYgKCFub2RlLmxpdCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IHB0ID0gdGhpcy5ncmlkVG9TY3JlZW4obm9kZS5neCwgbm9kZS5neSk7XG4gICAgICAgIGZvciAobGV0IGsgPSAwOyBrIDwgcGx1bWVDb3VudDsgaysrKSB7XG4gICAgICAgICAgY29uc3Qgb2Zmc2V0WCA9IChrIC0gKHBsdW1lQ291bnQgLSAxKSAvIDIpICogOSAqIHM7XG4gICAgICAgICAgdGhpcy5wdWZmcy5wdXNoKHtcbiAgICAgICAgICAgIHg6IHB0LnggKyBvZmZzZXRYLFxuICAgICAgICAgICAgeTogcHQueSAtIDIwICogcyxcbiAgICAgICAgICAgIHZ4OiAoaXNOaWdodCA/IDAgOiB3aW5kVmVjLmR4ICogMTYgKiB3aW5kTXVsdCkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA2LFxuICAgICAgICAgICAgdnk6IC0yMiAtIE1hdGgucmFuZG9tKCkgKiAxNCxcbiAgICAgICAgICAgIGFnZTogMCxcbiAgICAgICAgICAgIGxpZmU6IGlzTmlnaHQgPyAwLjg1IDogMS4zNSxcbiAgICAgICAgICAgIHJhZGl1czogKGlzTmlnaHQgPyAzLjUgOiA1LjUpICogcyxcbiAgICAgICAgICAgIGlzRmlyZTogaXNOaWdodCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSB0aGlzLnB1ZmZzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wdWZmc1tpXTtcbiAgICAgIHAuYWdlICs9IGR0O1xuICAgICAgaWYgKHAuYWdlID49IHAubGlmZSkge1xuICAgICAgICB0aGlzLnB1ZmZzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBwLnggKz0gcC52eCAqIGR0O1xuICAgICAgcC55ICs9IHAudnkgKiBkdDtcbiAgICAgIGNvbnN0IGsgPSBwLmFnZSAvIHAubGlmZTtcbiAgICAgIGlmIChwLmlzRmlyZSkge1xuICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxTdHlsZShrIDwgMC40ID8gMHhmZmU0ODQgOiAweGZmNmIyYiwgKDEgLSBrKSAqIDAuOSk7XG4gICAgICAgIHRoaXMuZnhHZnguZmlsbENpcmNsZShwLngsIHAueSwgcC5yYWRpdXMgKiAoMSAtIGsgKiAwLjUpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZnhHZnguZmlsbFN0eWxlKDB4NGE1NTYyLCAoMSAtIGspICogMC40NSk7XG4gICAgICAgIHRoaXMuZnhHZnguZmlsbENpcmNsZShwLngsIHAueSwgcC5yYWRpdXMgKiAoMSArIGsgKiAxLjQpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBTaW11bGF0aW9uIH0gZnJvbSAnLi4vc3lzdGVtcy9TaW11bGF0aW9uJztcbmltcG9ydCB7IEF1ZGlvU3lzdGVtIH0gZnJvbSAnLi4vc3lzdGVtcy9BdWRpb1N5c3RlbSc7XG5pbXBvcnQgeyBFRFVfRElBTE9HUywgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBXSU5EX1ZFQ1RPUlMgfSBmcm9tICcuLi9kYXRhL21hcENvbmZpZyc7XG5pbXBvcnQgeyBFZHVUb3BpY0lkLCBHYW1lU3RhdGVTbmFwc2hvdCwgU2lnbmFsQ29kZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9TeXN0ZW07XG4gIHByaXZhdGUgdG9hc3RUaW1lb3V0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpc1RvdWNoID0gZmFsc2U7XG5cbiAgLy8gRE9NIGVsZW1lbnRzXG4gIHByaXZhdGUgaHVkVG9wOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRCb3R0b206IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVIaWdoU2NvcmU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVkdU1vZGFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBsZWdlbmRNb2RhbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ2FtZW92ZXJNb2RhbDogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBocEZpbGw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZFNjb3JlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRXYXZlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBwaGFzZVBpbGw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHBoYXNlSWNvbjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcGhhc2VUZXh0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB3aW5kQXJyb3c6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHdpbmRUZXh0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIHR1dG9yaWFsQmFubmVyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0dXRTdGVwOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0dXRUZXh0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBldmVudFRvYXN0OiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGNvZGVCdXR0b25zOiBOb2RlTGlzdE9mPEhUTUxCdXR0b25FbGVtZW50PjtcbiAgcHJpdmF0ZSBjb2RlU3ViczogW0hUTUxFbGVtZW50LCBIVE1MRWxlbWVudCwgSFRNTEVsZW1lbnRdO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIHNpbTogU2ltdWxhdGlvbixcbiAgICBhdWRpbzogQXVkaW9TeXN0ZW0sXG4gICAgcHJpdmF0ZSBvblN0YXJ0UmVxdWVzdGVkOiAoKSA9PiB2b2lkLFxuICAgIHByaXZhdGUgb25SZXN0YXJ0UmVxdWVzdGVkOiAoKSA9PiB2b2lkXG4gICkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLmlzVG91Y2ggPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMgPz8gZmFsc2U7XG5cbiAgICB0aGlzLmh1ZFRvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJykhO1xuICAgIHRoaXMuaHVkQm90dG9tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib3R0b20nKSE7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLnRpdGxlSGlnaFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWhpZ2hzY29yZScpITtcbiAgICB0aGlzLmVkdU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1tb2RhbCcpITtcbiAgICB0aGlzLmxlZ2VuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZ2VuZC1tb2RhbCcpITtcbiAgICB0aGlzLmdhbWVvdmVyTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItbW9kYWwnKSE7XG5cbiAgICB0aGlzLmhwRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdocC1maWxsJykhO1xuICAgIHRoaXMuaHVkU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuICAgIHRoaXMuaHVkV2F2ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd2F2ZScpITtcbiAgICB0aGlzLnBoYXNlUGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaGFzZS1waWxsJykhO1xuICAgIHRoaXMucGhhc2VJY29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BoYXNlLWljb24nKSE7XG4gICAgdGhpcy5waGFzZVRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGhhc2UtdGV4dCcpITtcbiAgICB0aGlzLndpbmRBcnJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aW5kLWFycm93JykhO1xuICAgIHRoaXMud2luZFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2luZC10ZXh0JykhO1xuICAgIHRoaXMuYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpITtcblxuICAgIHRoaXMudHV0b3JpYWxCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtYmFubmVyJykhO1xuICAgIHRoaXMudHV0U3RlcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcCcpITtcbiAgICB0aGlzLnR1dFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXRleHQnKSE7XG4gICAgdGhpcy5ldmVudFRvYXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LXRvYXN0JykhO1xuXG4gICAgdGhpcy5jb2RlQnV0dG9ucyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuY29kZS1idG4nKTtcbiAgICB0aGlzLmNvZGVTdWJzID0gW1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvZGUtc3ViLTEnKSEsXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29kZS1zdWItMicpISxcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb2RlLXN1Yi0zJykhLFxuICAgIF07XG5cbiAgICB0aGlzLmJpbmRDb250cm9scygpO1xuICAgIHRoaXMuYmluZFNpbUV2ZW50cygpO1xuICAgIHRoaXMudXBkYXRlTGVnZW5kQ29weSgpO1xuICAgIHRoaXMucmVuZGVyU3RhdGUodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUxlZ2VuZENvcHkoKTogdm9pZCB7XG4gICAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVnZW5kLWNvbnRyb2xzLWNvcHknKTtcbiAgICBpZiAoIWVsKSByZXR1cm47XG4gICAgZWwudGV4dENvbnRlbnQgPSB0aGlzLmlzVG91Y2hcbiAgICAgID8gJ1RhcCB0d28gYWRqYWNlbnQgd2F0Y2h0b3dlcnMgKG9yIGRyYWcgYmV0d2VlbiB0aGVtKSB0byB3aXJlIG9yIHJlbW92ZSBhIHJlbGF5IGxpbmsuIFRhcCBhIEhhcnZlc3QgQ2FyYXZhbiB0byByZXN0b2NrIGZpcmV3b29kISdcbiAgICAgIDogJ0NsaWNrICYgZHJhZyAob3IgY2xpY2sgdHdvIGFkamFjZW50IHdhdGNodG93ZXJzKSB0byB3aXJlIG9yIHJlbW92ZSBhIHJlbGF5IGxpbmsuIENsaWNrIGEgSGFydmVzdCBDYXJhdmFuIHRvIHJlc3RvY2sgZmlyZXdvb2QhIEtleXMgMS8yLzMgc3dpdGNoIHNpZ25hbCBjb2Rlcy4nO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kQ29udHJvbHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vblN0YXJ0UmVxdWVzdGVkKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMub25SZXN0YXJ0UmVxdWVzdGVkKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVkdS1jb250aW51ZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuZWR1TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5zaW0ucmVzdW1lKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxlZ2VuZCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMubGVnZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB0aGlzLnNpbS5wYXVzZSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sZWdlbmQtY2xvc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmxlZ2VuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ3Zpc2libGUnKSkge1xuICAgICAgICB0aGlzLnNpbS5yZXN1bWUoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xlYXItbGlua3MnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5jbGVhckFsbExpbmtzKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNraXAtdHV0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc2tpcFR1dG9yaWFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNdXRlZCcgOiAnU291bmQ6IE9uJztcbiAgICB9KTtcblxuICAgIHRoaXMuY29kZUJ1dHRvbnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGNvZGUgPSBOdW1iZXIoYnRuLmRhdGFzZXQuY29kZSkgYXMgU2lnbmFsQ29kZTtcbiAgICAgICAgdGhpcy5zaW0uc2V0U2lnbmFsQ29kZShjb2RlKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIDEvMi8zIGZvciBkZXNrdG9wIHNpZ25hbCBjb2RlIHN3aXRjaGluZywgQyB0byBjbGVhclxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5wYXVzZWQpIHJldHVybjtcbiAgICAgIGlmIChlLmtleSA9PT0gJzEnKSB0aGlzLnNpbS5zZXRTaWduYWxDb2RlKDEpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICcyJykgdGhpcy5zaW0uc2V0U2lnbmFsQ29kZSgyKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMycpIHRoaXMuc2ltLnNldFNpZ25hbENvZGUoMyk7XG4gICAgICBlbHNlIGlmIChlLmtleSA9PT0gJ2MnIHx8IGUua2V5ID09PSAnQycpIHRoaXMuc2ltLmNsZWFyQWxsTGlua3MoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2UnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXJTdGF0ZShzbmFwKSk7XG4gICAgdGhpcy5zaW0ub24oJ3RvYXN0JywgKG1zZykgPT4gdGhpcy5zaG93VG9hc3QobXNnKSk7XG4gICAgdGhpcy5zaW0ub24oJ2VkdURpYWxvZycsICh0b3BpYykgPT4gdGhpcy5zaG93RWR1RGlhbG9nKHRvcGljKSk7XG4gICAgdGhpcy5zaW0ub24oJ3NmeCcsIChuYW1lLCByYXRlKSA9PiB0aGlzLmF1ZGlvLnBsYXlTZngobmFtZSwgcmF0ZSkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmV2ZW50VG9hc3QudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy5ldmVudFRvYXN0LmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVvdXQpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZW91dCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuZXZlbnRUb2FzdC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLnRvYXN0VGltZW91dCA9IG51bGw7XG4gICAgfSwgMzQwMCk7XG4gIH1cblxuICBwcml2YXRlIHNob3dFZHVEaWFsb2codG9waWM6IEVkdVRvcGljSWQpOiB2b2lkIHtcbiAgICBjb25zdCBkYXRhID0gRURVX0RJQUxPR1NbdG9waWNdO1xuICAgIGlmICghZGF0YSkgcmV0dXJuO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUta2lja2VyJykhLnRleHRDb250ZW50ID0gZGF0YS5raWNrZXI7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS10aXRsZScpIS50ZXh0Q29udGVudCA9IGRhdGEudGl0bGU7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1ib2R5JykhLnRleHRDb250ZW50ID0gZGF0YS5ib2R5O1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtdm9jYWItdGVybScpIS50ZXh0Q29udGVudCA9IGRhdGEudm9jYWJUZXJtO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtdm9jYWItZGVmJykhLnRleHRDb250ZW50ID0gYCAke2RhdGEudm9jYWJEZWZ9YDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXJlYWx3b3JsZCcpIS50ZXh0Q29udGVudCA9IGRhdGEucmVhbFdvcmxkO1xuICAgIHRoaXMuZWR1TW9kYWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICB9XG5cbiAgcHVibGljIHJlbmRlclN0YXRlKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy50aXRsZUhpZ2hTY29yZS50ZXh0Q29udGVudCA9IGBCZXN0IFJlY29yZDogJHtzbmFwLmhpZ2hTY29yZX0gcHRzYDtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdNdXRlZCcgOiAnU291bmQ6IE9uJztcblxuICAgIGNvbnN0IHBsYXlpbmcgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHBsYXlpbmcpO1xuICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBwbGF5aW5nKTtcbiAgICB0aGlzLmdhbWVvdmVyTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInKTtcblxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXNjb3JlJykhLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuc2NvcmUpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWJlc3QnKSEudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5oaWdoU2NvcmUpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWRlbGl2ZXJlZCcpIS50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnNpZ25hbHNEZWxpdmVyZWQpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWNhcmF2YW5zJykhLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuY2FyYXZhbnNDb2xsZWN0ZWQpO1xuICAgICAgY29uc3QgcmFuayA9XG4gICAgICAgIHNuYXAuc2NvcmUgPj0gMTUwMFxuICAgICAgICAgID8gJ0dyYW5kIEZyb250aWVyIE1hcnNoYWxsIFx1MjAxNCBCZWlqaW5nIHN0YW5kcyBzZWN1cmUhJ1xuICAgICAgICAgIDogc25hcC5zY29yZSA+PSA3MDBcbiAgICAgICAgICA/ICdTZWFzb25lZCBQYXNzIENvbW1hbmRlciBcdTIwMTQgU3Ryb25nIHJlbGF5IGRpc2NpcGxpbmUuJ1xuICAgICAgICAgIDogJ0FwcHJlbnRpY2UgU2lnbmFsIE9mZmljZXIgXHUyMDE0IEtlZXAgd2F0Y2hpbmcgd2luZCAmIGZpcmV3b29kISc7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItcmFuaycpIS50ZXh0Q29udGVudCA9IHJhbms7XG4gICAgfVxuXG4gICAgLy8gVG9wIHN0YXRzXG4gICAgdGhpcy5ocEZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHNuYXAuZ2Fycmlzb25IcCkpfSVgO1xuICAgIHRoaXMuaHVkU2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5zY29yZSk7XG4gICAgdGhpcy5odWRXYXZlLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAud2F2ZSk7XG5cbiAgICAvLyBEYXkgLyBOaWdodCBwaWxsXG4gICAgY29uc3QgaXNOaWdodCA9IHNuYXAucGhhc2UgPT09ICduaWdodCc7XG4gICAgdGhpcy5waGFzZVBpbGwuY2xhc3NMaXN0LnRvZ2dsZSgnbmlnaHQnLCBpc05pZ2h0KTtcbiAgICB0aGlzLnBoYXNlSWNvbi50ZXh0Q29udGVudCA9IGlzTmlnaHQgPyAnXHUyNjNFJyA6ICdcdTI2MDAnO1xuICAgIHRoaXMucGhhc2VUZXh0LnRleHRDb250ZW50ID0gaXNOaWdodCA/ICdOaWdodCBcdTAwQjcgRmlyZScgOiAnRGF5IFx1MDBCNyBTbW9rZSc7XG5cbiAgICAvLyBXaW5kIGNvbXBhc3NcbiAgICBjb25zdCB2ZWMgPSBXSU5EX1ZFQ1RPUlNbc25hcC53aW5kRGlyXTtcbiAgICB0aGlzLndpbmRBcnJvdy5zdHlsZS50cmFuc2Zvcm0gPSBgcm90YXRlKCR7dmVjLmFuZ2xlRGVnfWRlZylgO1xuICAgIGNvbnN0IHN0cmVuZ3RoTGFiZWwgPVxuICAgICAgc25hcC53aW5kU3RyZW5ndGggPT09ICdndXN0JyA/ICdHdXN0IScgOiBzbmFwLndpbmRTdHJlbmd0aCA9PT0gJ2JyZWV6ZScgPyAnQnJlZXplJyA6ICdDYWxtJztcbiAgICB0aGlzLndpbmRUZXh0LnRleHRDb250ZW50ID0gYCR7c25hcC53aW5kRGlyfSBcdTAwQjcgJHtzdHJlbmd0aExhYmVsfWA7XG4gICAgdGhpcy53aW5kVGV4dC5jbGFzc0xpc3QudG9nZ2xlKCd3aW5kLXN0cm9uZycsIHNuYXAud2luZFN0cmVuZ3RoID09PSAnZ3VzdCcgJiYgIWlzTmlnaHQpO1xuXG4gICAgLy8gQ29kZSBidXR0b25zICYgRGF5L05pZ2h0IHN1YnRpdGxlc1xuICAgIHRoaXMuY29kZUJ1dHRvbnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBjb25zdCBjb2RlID0gTnVtYmVyKGJ0bi5kYXRhc2V0LmNvZGUpIGFzIFNpZ25hbENvZGU7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgY29kZSA9PT0gc25hcC5zZWxlY3RlZENvZGUpO1xuICAgIH0pO1xuICAgIHRoaXMuY29kZVN1YnNbMF0udGV4dENvbnRlbnQgPSBpc05pZ2h0ID8gJzEgVG9yY2gnIDogJzEgUGx1bWUnO1xuICAgIHRoaXMuY29kZVN1YnNbMV0udGV4dENvbnRlbnQgPSBpc05pZ2h0ID8gJzIgVG9yY2hlcycgOiAnMiBQbHVtZXMnO1xuICAgIHRoaXMuY29kZVN1YnNbMl0udGV4dENvbnRlbnQgPSBpc05pZ2h0ID8gJzMgVG9yY2hlcycgOiAnMyBQbHVtZXMnO1xuXG4gICAgLy8gVHV0b3JpYWwgYmFubmVyXG4gICAgaWYgKHBsYXlpbmcgJiYgc25hcC50dXRvcmlhbFN0ZXAgPCAzICYmICFzbmFwLnBhdXNlZCkge1xuICAgICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3NuYXAudHV0b3JpYWxTdGVwXTtcbiAgICAgIHRoaXMudHV0U3RlcC50ZXh0Q29udGVudCA9IHN0ZXAuc3RlcExhYmVsO1xuICAgICAgdGhpcy50dXRUZXh0LnRleHRDb250ZW50ID0gdGhpcy5pc1RvdWNoID8gc3RlcC50b3VjaCA6IHN0ZXAuZGVza3RvcDtcbiAgICAgIHRoaXMudHV0b3JpYWxCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNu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QUNsQyx3QkFBZ0IsS0FBSztBQUNyQixhQUFLLFVBQVUsZ0JBQWdCLGFBQWE7QUFBQSxNQUM5QztBQUFBLElBQ0YsQ0FBQztBQUVELHFCQUFpQixPQUFPLEVBQUUsQ0FBQyxjQUFjLEdBQUcsSUFBSSxVQUFVLElBQUksRUFBRSxZQUFZLEtBQU0sQ0FBQztBQUVuRixVQUFNLFlBQVksTUFBTTtBQUN0QixVQUFJLGFBQWEsS0FBSztBQUFBLElBQ3hCO0FBRUEsVUFBTSxjQUFjLE1BQU07QUFDeEIsVUFBSSxhQUFhLElBQUk7QUFBQSxJQUN2QjtBQUVBLFFBQUksY0FBYyxLQUFLLE9BQU8sV0FBVyxXQUFXO0FBRXBELFVBQU0sWUFBWSxTQUFTLGVBQWUsZ0JBQWdCO0FBQzFELFVBQU0sU0FBdUM7QUFBQSxNQUMzQyxNQUFNLGVBQUFDLFFBQU87QUFBQSxNQUNiLFFBQVE7QUFBQSxNQUNSLE9BQU8sT0FBTztBQUFBLE1BQ2QsUUFBUSxPQUFPO0FBQUEsTUFDZixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLFlBQVksZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDM0I7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsT0FBTyxDQUFDLEtBQUs7QUFBQSxJQUNmO0FBRUEsVUFBTSxhQUFhLElBQUksZUFBQUEsUUFBTyxLQUFLLE1BQU07QUFHekMsZUFBVyxRQUFRLGlCQUFpQixvQkFBb0IsQ0FBQyxPQUFPO0FBQzlELFNBQUcsZUFBZTtBQUFBLElBQ3BCLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSSxZQUFZO0FBQUEsTUFDekI7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLElBQUksQ0FBQztBQUNuRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksTUFBTTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLE9BQU87QUFBQSxNQUNiO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
