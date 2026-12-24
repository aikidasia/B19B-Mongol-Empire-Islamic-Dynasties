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

  // ../tmp/pf-build-phaser-shim-rX3wbN/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-rX3wbN/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/BaghdadScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/levelData.ts
  var GRID_COLS = 9;
  var GRID_ROWS = 7;
  var DREDGE_COST_BASE = 15;
  var DREDGE_COST_WITH_SHIP = 10;
  var REINFORCE_COST = 40;
  var SHIP_COSTS = [65, 110, 160];
  var ENDOW_COSTS = {
    library: [35, 65, 100],
    observatory: [45, 75, 115],
    hospital: [45, 75, 115]
  };
  var NORMAL_FLOW_CAPACITY = 24;
  var DROUGHT_FLOW_CAPACITY = 12;
  var DESTINATION_FLOW_DEMAND = 2;
  var BASE_PORTS = {
    straight: ["N", "S"],
    elbow: ["N", "E"],
    tee: ["W", "N", "E"],
    cross: ["N", "E", "S", "W"]
  };
  var DIR_ORDER = ["N", "E", "S", "W"];
  function rotateDir(dir, steps) {
    const idx = DIR_ORDER.indexOf(dir);
    return DIR_ORDER[(idx + (steps % 4 + 4)) % 4];
  }
  function oppositeDir(dir) {
    return rotateDir(dir, 2);
  }
  function getTilePorts(tile) {
    if (tile.kind === "intake") return ["E"];
    if (tile.kind === "sluice") {
      if (!tile.sluiceOpen) return [];
      const base = BASE_PORTS.straight;
      return base.map((d) => rotateDir(d, tile.rotation));
    }
    if (tile.kind === "canal" && tile.shape) {
      if (tile.blocked) return [];
      return BASE_PORTS[tile.shape].map((d) => rotateDir(d, tile.rotation));
    }
    if (tile.kind === "farm" || tile.kind === "city" || tile.kind === "library" || tile.kind === "observatory" || tile.kind === "hospital") {
      return ["N", "E", "S", "W"];
    }
    return [];
  }
  function getVisualPorts(tile) {
    if (tile.kind === "intake") return ["E"];
    if (tile.kind === "sluice") {
      return BASE_PORTS.straight.map((d) => rotateDir(d, tile.rotation));
    }
    if (tile.kind === "canal" && tile.shape) {
      return BASE_PORTS[tile.shape].map((d) => rotateDir(d, tile.rotation));
    }
    return [];
  }
  function isDestinationTile(tile) {
    return tile.kind === "farm" || tile.kind === "city" || tile.kind === "library" || tile.kind === "observatory" || tile.kind === "hospital";
  }
  function createInitialGrid() {
    const grid = [];
    for (let row = 0; row < GRID_ROWS; row++) {
      const rowArr = [];
      for (let col = 0; col < GRID_COLS; col++) {
        rowArr.push({
          col,
          row,
          kind: col === 0 ? "river" : "empty",
          rotation: 0,
          sluiceOpen: true,
          reinforced: false,
          silt: 0,
          blocked: false,
          watered: col === 0,
          lowPressure: false,
          flowDist: col === 0 ? 0 : 999,
          yieldPenalty: 0,
          graceTimer: 0,
          hadWater: false,
          label: col === 0 ? "Tigris River" : ""
        });
      }
      grid.push(rowArr);
    }
    const set = (col, row, patch) => {
      Object.assign(grid[row][col], patch);
    };
    set(0, 1, { kind: "intake", label: "North Tigris Intake", watered: true, flowDist: 0 });
    set(0, 5, { kind: "intake", label: "South Tigris Intake", watered: true, flowDist: 0 });
    set(3, 0, { kind: "farm", label: "North-West Barley Field" });
    set(6, 0, { kind: "farm", label: "North-East Date Grove" });
    set(3, 6, { kind: "farm", label: "South-West Wheat Field" });
    set(6, 6, { kind: "farm", label: "South-East Orchard" });
    set(4, 2, { kind: "city", label: "Al-Mansur Quarter" });
    set(4, 4, { kind: "city", label: "Karkh Market Quarter" });
    set(7, 4, { kind: "city", label: "Rusafa Quarter" });
    set(8, 1, { kind: "library", label: "Grand Library" });
    set(8, 3, { kind: "observatory", label: "Baghdad Observatory" });
    set(8, 5, { kind: "hospital", label: "Bimaristan Hospital" });
    set(1, 1, { kind: "canal", shape: "straight", rotation: 0, label: "North Intake Canal" });
    set(2, 1, { kind: "sluice", shape: "straight", rotation: 1, sluiceOpen: true, label: "North Sluice Gate" });
    set(3, 1, { kind: "canal", shape: "cross", rotation: 0, label: "West Crossroads Canal" });
    set(4, 1, { kind: "canal", shape: "straight", rotation: 1, label: "North Canal" });
    set(5, 1, { kind: "canal", shape: "tee", rotation: 2, label: "Central North Junction" });
    set(6, 1, { kind: "canal", shape: "tee", rotation: 0, label: "Date Grove Junction" });
    set(7, 1, { kind: "canal", shape: "straight", rotation: 0, label: "Library Aqueduct" });
    set(1, 5, { kind: "canal", shape: "straight", rotation: 0, label: "South Intake Canal" });
    set(2, 5, { kind: "sluice", shape: "straight", rotation: 1, sluiceOpen: true, label: "South Sluice Gate" });
    set(3, 5, { kind: "canal", shape: "cross", rotation: 0, label: "South-West Crossroads" });
    set(4, 5, { kind: "canal", shape: "straight", rotation: 1, label: "South Canal" });
    set(5, 5, { kind: "canal", shape: "tee", rotation: 0, label: "Central South Junction" });
    set(6, 5, { kind: "canal", shape: "tee", rotation: 2, label: "Orchard Junction" });
    set(7, 5, { kind: "canal", shape: "straight", rotation: 1, label: "Hospital Aqueduct" });
    set(3, 2, { kind: "canal", shape: "elbow", rotation: 0, label: "Al-Mansur Feeder" });
    set(3, 4, { kind: "canal", shape: "elbow", rotation: 1, label: "Karkh Feeder" });
    set(5, 2, { kind: "canal", shape: "straight", rotation: 0, label: "North Spine Canal" });
    set(5, 4, { kind: "canal", shape: "straight", rotation: 0, label: "South Spine Canal" });
    set(5, 3, { kind: "canal", shape: "tee", rotation: 1, label: "Baghdad Spine Junction" });
    set(6, 3, { kind: "sluice", shape: "straight", rotation: 1, sluiceOpen: true, label: "Observatory Sluice Gate" });
    set(7, 3, { kind: "canal", shape: "tee", rotation: 2, label: "East Quarter Junction" });
    return grid;
  }
  var TUTORIAL_STEPS = [
    {
      index: 0,
      title: "Route the Tigris River",
      desc: "Tap the glowing canal tile next to the North Intake to rotate it and send turquoise water to the barley field and Al-Mansur Quarter!",
      highlightTile: { col: 1, row: 1 }
    },
    {
      index: 1,
      title: "Connect the Grand Library",
      desc: "Great! Watered fields collect agricultural tax revenue (Dinars). Now tap the glowing Library Aqueduct tile to bring water to the Grand Library.",
      highlightTile: { col: 7, row: 1 }
    },
    {
      index: 2,
      title: "Endow the House of Wisdom",
      desc: 'Scholars need both water and funding! Tap "Library Lv.0 \u2014 Fund 35g" at the bottom right to endow the translation movement and earn Wisdom.',
      highlightButtonId: "endow-library"
    },
    {
      index: 3,
      title: "Expand & Govern Baghdad!",
      desc: "You are ready, Chief Vizier! Connect the South Tigris Intake, watch for river silt buildup, and raise Wisdom to 100% to achieve Baghdad's Golden Age.",
      highlightTile: { col: 1, row: 5 },
      requiresContinue: true
    }
  ];
  var EDU_POPUPS = {
    silt: {
      id: "silt",
      kicker: "New System \u2022 Canal Maintenance",
      title: "River Silt & Dredging Crews",
      body: 'The Tigris and Euphrates rivers carry fertile mud called silt. Over time, silt settles inside earthen canals and can block water flow! If a canal blocks, connected scholars enter a short Grace Period before penalties apply. Select "Dredge Silt" (or tap a blocked canal directly) to send a Dredging Crew.',
      vocab: "<strong>Silt:</strong> Fine sand and soil carried by flowing rivers. <strong>Dredging:</strong> Scooping sediment out of a waterway so water can flow freely again."
    },
    upgrades: {
      id: "upgrades",
      kicker: "Real-World Engineering \u2022 Surplus Investment",
      title: "Stone Channels & Dredging Ships",
      body: "Your agricultural taxes have built a healthy surplus! Just like Abbasid civil engineers, you can invest surplus Dinars into Reinforced Stone Channels (which cut silt buildup by 65%) or build Dredging Ships that patrol your canals and clear silt automatically.",
      vocab: "<strong>Endowment (Waqf):</strong> Public funding set aside to sustain libraries, hospitals, and infrastructure over many generations."
    },
    drought: {
      id: "drought",
      kicker: "Weather Event \u2022 Water Rationing",
      title: "Dry Season Drought!",
      body: "Low rainfall upstream has reduced the Tigris River's flow capacity from 24 down to 12! You cannot water every sector at once. Tap brass Sluice Gates to close less-urgent branches and ration water to your highest-priority crops, cities, and scholars. Unwatered crops take a temporary yield penalty.",
      vocab: "<strong>Sluice Gate:</strong> A sliding barrier that opens or closes to control water flow. <strong>Rationing:</strong> Sharing a limited resource carefully during a shortage."
    },
    guide: {
      id: "guide",
      kicker: "Vizier's Reference \u2022 How to Play",
      title: "Managing Baghdad's Canals",
      body: "1) Tap canals to rotate them and connect Tigris Intakes to Farms (tax income), Cities (population), and House of Wisdom institutions (Library, Observatory, Hospital). 2) Tap brass Sluice Gates to open/close branches during Droughts. 3) Dredge silted canals, upgrade to Stone Channels, and buy Dredging Ships. 4) Fund institutions to reach 100% Wisdom!",
      vocab: "<strong>House of Wisdom (Bayt al-Hikma):</strong> Baghdad's famous Abbasid center where scholars translated books, mapped stars, and advanced medicine."
    }
  };

  // src/scenes/BaghdadScene.ts
  var BaghdadScene = class extends import_phaser.default.Scene {
    sim;
    bgImage;
    boardGfx;
    waterGfx;
    overlayGfx;
    tileSprites = /* @__PURE__ */ new Map();
    tileLabels = /* @__PURE__ */ new Map();
    tileBadges = /* @__PURE__ */ new Map();
    shipSprites = /* @__PURE__ */ new Map();
    floatingLabels = [];
    pulseRings = [];
    originX = 0;
    originY = 0;
    tileSize = 64;
    hoverCol = -1;
    hoverRow = -1;
    animTime = 0;
    resizeHandler;
    onTilePulseBound;
    onFloatingTextBound;
    constructor() {
      super({ key: "BaghdadScene" });
    }
    setSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("blueprint_bg", "assets/backgrounds/blueprint_bg.png");
      this.load.image("house_library", "assets/sprites/house_library.png");
      this.load.image("house_observatory", "assets/sprites/house_observatory.png");
      this.load.image("house_hospital", "assets/sprites/house_hospital.png");
      this.load.image("farm_field", "assets/sprites/farm_field.png");
      this.load.image("city_sector", "assets/sprites/city_sector.png");
      this.load.image("dredge_ship", "assets/sprites/dredge_ship.png");
    }
    create() {
      this.tileSprites.clear();
      this.tileLabels.clear();
      this.tileBadges.clear();
      this.shipSprites.clear();
      this.floatingLabels = [];
      this.pulseRings = [];
      this.hoverCol = -1;
      this.hoverRow = -1;
      this.animTime = 0;
      this.bgImage = this.add.image(0, 0, "blueprint_bg").setOrigin(0.5, 0.5).setDepth(0);
      this.boardGfx = this.add.graphics().setDepth(1);
      this.waterGfx = this.add.graphics().setDepth(2);
      this.overlayGfx = this.add.graphics().setDepth(8);
      this.createDestinationSprites();
      this.layoutBoard();
      this.input.on("pointermove", (pointer) => {
        const cell = this.screenToCell(pointer.x, pointer.y);
        this.hoverCol = cell ? cell.col : -1;
        this.hoverRow = cell ? cell.row : -1;
      });
      this.input.on("pointerdown", (pointer) => {
        if (!this.sim || this.sim.screen !== "playing" || this.sim.pausedByModal) return;
        const cell = this.screenToCell(pointer.x, pointer.y);
        if (cell) {
          this.sim.clickTile(cell.col, cell.row);
        }
      });
      this.onTilePulseBound = (col, row, color) => {
        this.pulseRings.push({ col, row, color, age: 0 });
      };
      this.onFloatingTextBound = (col, row, text, color) => {
        this.spawnFloatingText(col, row, text, color);
      };
      this.sim.on("tilePulse", this.onTilePulseBound);
      this.sim.on("floatingText", this.onFloatingTextBound);
      let lastScreen = this.sim.screen;
      const onStateChanged = () => {
        if (this.sim.screen !== lastScreen) {
          lastScreen = this.sim.screen;
          requestAnimationFrame(() => this.layoutBoard());
        }
      };
      this.sim.on("stateChanged", onStateChanged);
      this.resizeHandler = () => this.layoutBoard();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        if (this.onTilePulseBound) {
          this.sim.off("tilePulse", this.onTilePulseBound);
        }
        if (this.onFloatingTextBound) {
          this.sim.off("floatingText", this.onFloatingTextBound);
        }
        this.sim.off("stateChanged", onStateChanged);
      });
    }
    createDestinationSprites() {
      const spriteMap = {
        farm: "farm_field",
        city: "city_sector",
        library: "house_library",
        observatory: "house_observatory",
        hospital: "house_hospital"
      };
      const shortLabel = {
        farm: "BARLEY",
        city: "CITY",
        library: "LIBRARY",
        observatory: "OBSERV.",
        hospital: "HOSPITAL"
      };
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          const tex = spriteMap[tile.kind];
          if (!tex) continue;
          const key = `${c},${r}`;
          const spr = this.add.image(0, 0, tex).setOrigin(0.5, 0.5).setDepth(4);
          this.tileSprites.set(key, spr);
          const lbl = this.add.text(0, 0, shortLabel[tile.kind] ?? "", {
            fontFamily: "VarelaRound, sans-serif",
            fontSize: "10px",
            fontStyle: "bold",
            color: "#f5efe0",
            backgroundColor: "rgba(15, 26, 48, 0.85)",
            padding: { x: 4, y: 1 }
          }).setOrigin(0.5, 1).setDepth(5);
          this.tileLabels.set(key, lbl);
          const badge = this.add.text(0, 0, "", {
            fontFamily: "VarelaRound, sans-serif",
            fontSize: "10px",
            fontStyle: "bold",
            color: "#14213d",
            backgroundColor: "#f2d06b",
            padding: { x: 4, y: 1 }
          }).setOrigin(0.5, 0).setDepth(5).setVisible(false);
          this.tileBadges.set(key, badge);
        }
      }
    }
    layoutBoard() {
      const w = this.scale.width || window.innerWidth;
      const h = this.scale.height || window.innerHeight;
      if (this.bgImage) {
        this.bgImage.setPosition(w / 2, h / 2);
        const scaleX = w / this.bgImage.width;
        const scaleY = h / this.bgImage.height;
        this.bgImage.setScale(Math.max(scaleX, scaleY));
      }
      const isNarrow = w < 780;
      const hudTopEl = document.getElementById("hud-top");
      const hudBottomEl = document.getElementById("hud-bottom");
      const measuredTop = hudTopEl && !hudTopEl.classList.contains("hidden") ? hudTopEl.getBoundingClientRect().height + 18 : 0;
      const measuredBottom = hudBottomEl && !hudBottomEl.classList.contains("hidden") ? hudBottomEl.getBoundingClientRect().height + 18 : 0;
      const topReserve = Math.max(measuredTop, isNarrow ? h < 500 ? 66 : 112 : 76);
      const bottomReserve = Math.max(measuredBottom, isNarrow ? h < 500 ? 72 : 138 : 82);
      const sidePad = isNarrow ? 10 : 20;
      const availW = Math.max(200, w - sidePad * 2);
      const availH = Math.max(160, h - topReserve - bottomReserve);
      this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
      const boardW = this.tileSize * GRID_COLS;
      const boardH = this.tileSize * GRID_ROWS;
      this.originX = Math.floor((w - boardW) / 2);
      this.originY = Math.floor(topReserve + (availH - boardH) / 2);
      const spriteScale = this.tileSize * 0.88 / 256;
      const labelFontSize = Math.max(8, Math.min(11, Math.floor(this.tileSize * 0.145)));
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const key = `${c},${r}`;
          const spr = this.tileSprites.get(key);
          if (!spr) continue;
          const cx = this.cellCenterX(c);
          const cy = this.cellCenterY(r);
          spr.setPosition(cx, cy).setScale(spriteScale);
          const lbl = this.tileLabels.get(key);
          if (lbl) {
            lbl.setFontSize(labelFontSize);
            lbl.setPosition(cx, cy + this.tileSize * 0.48);
          }
          const badge = this.tileBadges.get(key);
          if (badge) {
            badge.setFontSize(labelFontSize);
            badge.setPosition(cx, cy - this.tileSize * 0.47);
          }
        }
      }
    }
    cellCenterX(col) {
      return this.originX + col * this.tileSize + this.tileSize / 2;
    }
    cellCenterY(row) {
      return this.originY + row * this.tileSize + this.tileSize / 2;
    }
    screenToCell(x, y) {
      const col = Math.floor((x - this.originX) / this.tileSize);
      const row = Math.floor((y - this.originY) / this.tileSize);
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
      return { col, row };
    }
    spawnFloatingText(col, row, text, color) {
      const cx = this.cellCenterX(col);
      const cy = this.cellCenterY(row) - this.tileSize * 0.18;
      const txt = this.add.text(cx, cy, text, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: `${Math.max(11, Math.floor(this.tileSize * 0.2))}px`,
        fontStyle: "bold",
        color,
        stroke: "#0b1629",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(12);
      this.floatingLabels.push({ text: txt, age: 0, maxAge: 1.15, startY: cy });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      if (this.sim) {
        this.sim.step(dt);
        this.drawBoard();
        this.updateDestinationVisuals();
        this.updateShipSprites();
        this.drawOverlays(dt);
      }
      for (let i = this.floatingLabels.length - 1; i >= 0; i--) {
        const fl = this.floatingLabels[i];
        fl.age += dt;
        const p = fl.age / fl.maxAge;
        if (p >= 1) {
          fl.text.destroy();
          this.floatingLabels.splice(i, 1);
        } else {
          fl.text.setY(fl.startY - p * this.tileSize * 0.55);
          fl.text.setAlpha(1 - Math.pow(p, 2));
        }
      }
    }
    drawBoard() {
      const g = this.boardGfx;
      const wg = this.waterGfx;
      g.clear();
      wg.clear();
      const ts = this.tileSize;
      const bw = ts * GRID_COLS;
      const bh = ts * GRID_ROWS;
      const pad = Math.max(6, Math.floor(ts * 0.12));
      g.fillStyle(1121590, 0.88);
      g.fillRoundedRect(this.originX - pad, this.originY - pad, bw + pad * 2, bh + pad * 2, 10);
      g.lineStyle(2.5, 13938487, 0.95);
      g.strokeRoundedRect(this.originX - pad, this.originY - pad, bw + pad * 2, bh + pad * 2, 10);
      g.lineStyle(1, 3065014, 0.45);
      g.strokeRect(this.originX - 2, this.originY - 2, bw + 4, bh + 4);
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          const x = this.originX + c * ts;
          const y = this.originY + r * ts;
          if (tile.kind === "river" || tile.kind === "intake") {
            this.drawRiverTile(wg, tile, x, y, ts);
          } else {
            const isAlt = (r + c) % 2 === 0;
            g.fillStyle(isAlt ? 1451590 : 1253950, 0.92);
            g.fillRect(x + 1, y + 1, ts - 2, ts - 2);
            g.lineStyle(1, 13938487, 0.14);
            g.strokeRect(x + 1, y + 1, ts - 2, ts - 2);
            if (tile.kind === "empty") {
              g.lineStyle(1, 13938487, 0.08);
              const cx = x + ts / 2;
              const cy = y + ts / 2;
              g.strokeCircle(cx, cy, ts * 0.16);
            } else if (tile.kind === "canal" || tile.kind === "sluice") {
              this.drawCanalTile(g, wg, tile, x, y, ts);
            } else if (isDestinationTile(tile)) {
              this.drawDestinationBacking(g, tile, x, y, ts);
            }
          }
        }
      }
    }
    drawRiverTile(wg, tile, x, y, ts) {
      const isDrought = this.sim.weather === "drought";
      const riverColor = isDrought ? 2062988 : 954280;
      const riverHighlight = isDrought ? 3909816 : 3065014;
      wg.fillStyle(riverColor, 0.96);
      wg.fillRect(x, y, ts, ts);
      wg.fillStyle(14272681, 0.95);
      wg.fillRect(x + ts - Math.max(5, ts * 0.1), y, Math.max(5, ts * 0.1), ts);
      wg.lineStyle(1.5, 13938487, 0.7);
      wg.lineBetween(x + ts - Math.max(5, ts * 0.1), y, x + ts - Math.max(5, ts * 0.1), y + ts);
      wg.lineStyle(2, riverHighlight, 0.65);
      const speed = isDrought ? 16 : 32;
      for (let i = 0; i < 3; i++) {
        const rx = x + ts * (0.2 + i * 0.24);
        const offset = (this.animTime * speed + tile.row * 17 + i * 21) % ts;
        const ry = y + offset;
        const len = Math.min(ts * 0.28, y + ts - ry);
        if (len > 3) {
          wg.lineBetween(rx, ry, rx, ry + len);
        }
      }
      if (tile.kind === "intake") {
        const cy = y + ts / 2;
        const chW = ts * 0.34;
        wg.fillStyle(3065014, 1);
        wg.fillRect(x + ts * 0.45, cy - chW / 2, ts * 0.56, chW);
        wg.lineStyle(2.5, 15913067, 1);
        wg.strokeRect(x + ts * 0.58, cy - chW * 0.7, ts * 0.4, chW * 1.4);
        const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4.5);
        wg.lineStyle(2, 16777215, 0.5 + pulse * 0.5);
        const ax = x + ts * 0.74;
        wg.lineBetween(ax - 4, cy - 5, ax + 3, cy);
        wg.lineBetween(ax - 4, cy + 5, ax + 3, cy);
      }
    }
    drawCanalTile(g, wg, tile, x, y, ts) {
      const cx = x + ts / 2;
      const cy = y + ts / 2;
      const ports = getVisualPorts(tile);
      const wallThick = Math.max(14, ts * 0.42);
      const waterThick = Math.max(8, ts * 0.27);
      const half = ts / 2;
      const wallColor = tile.reinforced ? 15262159 : 13087374;
      const innerTrough = tile.reinforced ? 1979735 : 2504013;
      const drawArm = (gfx, dir, thickness, color, alpha = 1) => {
        gfx.fillStyle(color, alpha);
        const ht = thickness / 2;
        if (dir === "N") gfx.fillRect(cx - ht, y, thickness, half);
        if (dir === "S") gfx.fillRect(cx - ht, cy, thickness, half);
        if (dir === "W") gfx.fillRect(x, cy - ht, half, thickness);
        if (dir === "E") gfx.fillRect(cx, cy - ht, half, thickness);
      };
      for (const d of ports) drawArm(g, d, wallThick, wallColor);
      g.fillStyle(wallColor, 1);
      g.fillRect(cx - wallThick / 2, cy - wallThick / 2, wallThick, wallThick);
      if (tile.reinforced) {
        g.lineStyle(1.8, 15913067, 0.95);
        g.strokeRect(cx - wallThick / 2 - 1, cy - wallThick / 2 - 1, wallThick + 2, wallThick + 2);
      }
      for (const d of ports) drawArm(g, d, waterThick, innerTrough);
      g.fillStyle(innerTrough, 1);
      g.fillRect(cx - waterThick / 2, cy - waterThick / 2, waterThick, waterThick);
      if (tile.watered && !tile.blocked) {
        const waterColor = this.sim.weather === "drought" ? 2078125 : 3065014;
        for (const d of ports) drawArm(wg, d, waterThick, waterColor, 0.96);
        wg.fillStyle(waterColor, 0.96);
        wg.fillRect(cx - waterThick / 2, cy - waterThick / 2, waterThick, waterThick);
        const shimmerPhase = (this.animTime * 1.9 - tile.flowDist * 0.22) % 1;
        const p = shimmerPhase < 0 ? shimmerPhase + 1 : shimmerPhase;
        wg.fillStyle(12122098, 0.8);
        for (const d of ports) {
          let sx = cx;
          let sy = cy;
          const dist = p * (half * 0.85);
          if (d === "N") sy = cy - dist;
          if (d === "S") sy = cy + dist;
          if (d === "W") sx = cx - dist;
          if (d === "E") sx = cx + dist;
          wg.fillCircle(sx, sy, Math.max(2, ts * 0.045));
        }
      }
      if (tile.silt > 5) {
        const ratio = tile.silt / 100;
        const siltColor = tile.blocked ? 11893564 : 13211218;
        const siltAlpha = tile.blocked ? 0.96 : 0.28 + ratio * 0.62;
        const siltRad = waterThick * (0.35 + ratio * 0.35);
        wg.fillStyle(siltColor, siltAlpha);
        wg.fillCircle(cx, cy, siltRad);
        if (tile.silt >= 35 && !tile.blocked) {
          const barW = ts * 0.62;
          const barH = Math.max(4, ts * 0.08);
          const bx = cx - barW / 2;
          const by = y + ts * 0.09;
          wg.fillStyle(989744, 0.85);
          wg.fillRect(bx, by, barW, barH);
          wg.fillStyle(tile.silt >= 75 ? 15167313 : 16032353, 1);
          wg.fillRect(bx + 1, by + 1, (barW - 2) * ratio, barH - 2);
        }
        if (tile.blocked) {
          wg.lineStyle(2.5, 16770244, 0.95);
          const r = ts * 0.14;
          wg.lineBetween(cx - r, cy - r, cx + r, cy + r);
          wg.lineBetween(cx + r, cy - r, cx - r, cy + r);
        }
      }
      if (tile.kind === "sluice") {
        const gateW = ts * 0.56;
        const gateH = ts * 0.56;
        wg.lineStyle(2.5, 15913067, 1);
        wg.strokeRoundedRect(cx - gateW / 2, cy - gateH / 2, gateW, gateH, 5);
        if (tile.sluiceOpen) {
          wg.lineStyle(2, 6087142, 0.95);
          wg.strokeCircle(cx, cy, ts * 0.16);
        } else {
          wg.fillStyle(10115870, 0.95);
          wg.fillRoundedRect(cx - ts * 0.22, cy - ts * 0.22, ts * 0.44, ts * 0.44, 4);
          wg.lineStyle(2.5, 16032353, 1);
          wg.strokeRoundedRect(cx - ts * 0.22, cy - ts * 0.22, ts * 0.44, ts * 0.44, 4);
          wg.lineBetween(cx - ts * 0.12, cy - ts * 0.12, cx + ts * 0.12, cy + ts * 0.12);
          wg.lineBetween(cx + ts * 0.12, cy - ts * 0.12, cx - ts * 0.12, cy + ts * 0.12);
        }
      }
    }
    drawDestinationBacking(g, tile, x, y, ts) {
      const borderCol = tile.watered ? 3065014 : tile.graceTimer > 0 ? 16032353 : tile.lowPressure ? 15167313 : 4674921;
      g.fillStyle(tile.watered ? 1456205 : 1712694, 0.95);
      g.fillRoundedRect(x + 2, y + 2, ts - 4, ts - 4, 6);
      g.lineStyle(tile.watered ? 2.2 : 1.5, borderCol, 0.92);
      g.strokeRoundedRect(x + 2, y + 2, ts - 4, ts - 4, 6);
    }
    updateDestinationVisuals() {
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          const key = `${c},${r}`;
          const spr = this.tileSprites.get(key);
          const badge = this.tileBadges.get(key);
          if (!spr || !badge) continue;
          if (tile.watered) {
            spr.clearTint();
            spr.setAlpha(1);
          } else if (tile.kind === "farm" && tile.yieldPenalty > 0.15) {
            spr.setTint(14262363);
            spr.setAlpha(0.88);
          } else {
            spr.setTint(8952240);
            spr.setAlpha(0.78);
          }
          if (tile.kind === "library" || tile.kind === "observatory" || tile.kind === "hospital") {
            const inst = this.sim.institutions[tile.kind];
            if (inst.inGrace) {
              badge.setText(`GRACE ${Math.ceil(inst.graceRemaining)}s`);
              badge.setBackgroundColor("#f4a261");
              badge.setColor("#14213d");
              badge.setVisible(true);
            } else if (inst.level > 0) {
              badge.setText("\u2605".repeat(inst.level));
              badge.setBackgroundColor("#d4af37");
              badge.setColor("#14213d");
              badge.setVisible(true);
            } else if (tile.lowPressure) {
              badge.setText("RATION");
              badge.setBackgroundColor("#e76f51");
              badge.setColor("#ffffff");
              badge.setVisible(true);
            } else {
              badge.setVisible(false);
            }
          } else if (tile.kind === "farm") {
            if (tile.yieldPenalty > 0.2) {
              badge.setText(`DRY -${Math.round(tile.yieldPenalty * 55)}%`);
              badge.setBackgroundColor("#e76f51");
              badge.setColor("#ffffff");
              badge.setVisible(true);
            } else if (tile.lowPressure) {
              badge.setText("LOW FLOW");
              badge.setBackgroundColor("#f4a261");
              badge.setColor("#14213d");
              badge.setVisible(true);
            } else {
              badge.setVisible(false);
            }
          } else if (tile.kind === "city") {
            if (!tile.watered && tile.graceTimer > 0) {
              badge.setText(`GRACE ${Math.ceil(tile.graceTimer)}s`);
              badge.setBackgroundColor("#f4a261");
              badge.setColor("#14213d");
              badge.setVisible(true);
            } else if (tile.lowPressure) {
              badge.setText("LOW FLOW");
              badge.setBackgroundColor("#e76f51");
              badge.setColor("#ffffff");
              badge.setVisible(true);
            } else {
              badge.setVisible(false);
            }
          }
        }
      }
    }
    updateShipSprites() {
      const activeIds = /* @__PURE__ */ new Set();
      const shipScale = this.tileSize * 0.72 / 256;
      for (const ship of this.sim.ships) {
        activeIds.add(ship.id);
        let spr = this.shipSprites.get(ship.id);
        if (!spr) {
          spr = this.add.image(0, 0, "dredge_ship").setOrigin(0.5, 0.5).setDepth(6);
          this.shipSprites.set(ship.id, spr);
        }
        const px = this.originX + ship.x * this.tileSize + this.tileSize / 2;
        const py = this.originY + ship.y * this.tileSize + this.tileSize / 2;
        spr.setPosition(px, py).setScale(shipScale).setRotation(ship.angle);
      }
      for (const [id, spr] of this.shipSprites.entries()) {
        if (!activeIds.has(id)) {
          spr.destroy();
          this.shipSprites.delete(id);
        }
      }
    }
    drawOverlays(dt) {
      const g = this.overlayGfx;
      g.clear();
      const ts = this.tileSize;
      if (this.sim.screen === "playing" && !this.sim.pausedByModal && this.hoverCol >= 0 && this.hoverRow >= 0) {
        const t = this.sim.grid[this.hoverRow][this.hoverCol];
        if (t.kind !== "empty" && t.kind !== "river" && t.kind !== "intake") {
          const x = this.originX + this.hoverCol * ts;
          const y = this.originY + this.hoverRow * ts;
          const color = this.sim.tool === "dredge" ? 6087142 : this.sim.tool === "reinforce" ? 15913067 : 16777215;
          g.lineStyle(2.5, color, 0.85);
          g.strokeRoundedRect(x + 2, y + 2, ts - 4, ts - 4, 6);
        }
      }
      if (this.sim.screen === "playing" && this.sim.tutorialActive && !this.sim.pausedByModal) {
        const step = TUTORIAL_STEPS[this.sim.tutorialStep];
        if (step?.highlightTile) {
          const { col, row } = step.highlightTile;
          const cx = this.cellCenterX(col);
          const cy = this.cellCenterY(row);
          const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 5.2);
          const rad = ts * (0.44 + pulse * 0.12);
          g.lineStyle(3.5, 15913067, 0.75 + pulse * 0.25);
          g.strokeCircle(cx, cy, rad);
          g.lineStyle(2, 6087142, 0.65);
          g.strokeRoundedRect(
            this.originX + col * ts + 2,
            this.originY + row * ts + 2,
            ts - 4,
            ts - 4,
            8
          );
        }
      }
      for (let i = this.pulseRings.length - 1; i >= 0; i--) {
        const pr = this.pulseRings[i];
        pr.age += dt;
        const p = pr.age / 0.42;
        if (p >= 1) {
          this.pulseRings.splice(i, 1);
        } else {
          const cx = this.cellCenterX(pr.col);
          const cy = this.cellCenterY(pr.row);
          g.lineStyle(3 * (1 - p), pr.color, 1 - p);
          g.strokeCircle(cx, cy, ts * (0.25 + p * 0.4));
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var DIR_DELTA = {
    N: { dc: 0, dr: -1 },
    E: { dc: 1, dr: 0 },
    S: { dc: 0, dr: 1 },
    W: { dc: -1, dr: 0 }
  };
  var GRACE_DURATION = 12;
  var BaghdadSimulation = class extends eventemitter3_default {
    grid = [];
    institutions;
    ships = [];
    screen = "title";
    treasury = 60;
    incomePerSec = 0;
    population = 1200;
    peakPopulation = 1200;
    popDeltaPerSec = 0;
    wisdom = 0;
    score = 0;
    weather = "normal";
    weatherTimer = 52;
    // first drought after ~52s of live play
    flowUsed = 0;
    flowCapacity = NORMAL_FLOW_CAPACITY;
    canalsDredged = 0;
    elapsedSeconds = 0;
    tool = "route";
    tutorialActive = true;
    tutorialStep = 0;
    pausedByModal = false;
    pausedManually = false;
    endlessMode = false;
    shownPopups = /* @__PURE__ */ new Set();
    taxChimeAccum = 0;
    uiEmitAccum = 0;
    constructor() {
      super();
      this.institutions = this.makeInitialInstitutions();
      this.reset(true);
    }
    makeInitialInstitutions() {
      return {
        library: {
          key: "library",
          name: "Grand Library",
          col: 8,
          row: 1,
          level: 0,
          maxLevel: 3,
          watered: false,
          inGrace: false,
          graceRemaining: 0
        },
        observatory: {
          key: "observatory",
          name: "Baghdad Observatory",
          col: 8,
          row: 3,
          level: 0,
          maxLevel: 3,
          watered: false,
          inGrace: false,
          graceRemaining: 0
        },
        hospital: {
          key: "hospital",
          name: "Bimaristan Hospital",
          col: 8,
          row: 5,
          level: 0,
          maxLevel: 3,
          watered: false,
          inGrace: false,
          graceRemaining: 0
        }
      };
    }
    reset(stayOnTitle = false) {
      this.grid = createInitialGrid();
      this.institutions = this.makeInitialInstitutions();
      this.ships = [];
      this.screen = stayOnTitle ? "title" : "playing";
      this.treasury = 60;
      this.incomePerSec = 0;
      this.population = 1200;
      this.peakPopulation = 1200;
      this.popDeltaPerSec = 0;
      this.wisdom = 0;
      this.score = 0;
      this.weather = "normal";
      this.weatherTimer = 50;
      this.flowUsed = 0;
      this.flowCapacity = NORMAL_FLOW_CAPACITY;
      this.canalsDredged = 0;
      this.elapsedSeconds = 0;
      this.tool = "route";
      this.tutorialActive = true;
      this.tutorialStep = 0;
      this.pausedByModal = false;
      this.pausedManually = false;
      this.endlessMode = false;
      this.shownPopups.clear();
      this.taxChimeAccum = 0;
      this.uiEmitAccum = 0;
      this.recomputeFlow(false);
      this.emitState();
    }
    startGame(skipTutorial = false) {
      this.reset(false);
      this.screen = "playing";
      if (skipTutorial) {
        this.tutorialActive = false;
        this.tutorialStep = TUTORIAL_STEPS.length;
      } else {
        this.tutorialActive = true;
        this.tutorialStep = 0;
      }
      this.recomputeFlow(false);
      this.emitState();
    }
    skipTutorial() {
      this.tutorialActive = false;
      this.tutorialStep = TUTORIAL_STEPS.length;
      this.emit("sfx", "ui");
      this.emitState();
    }
    advanceTutorialContinue() {
      if (!this.tutorialActive) return;
      if (this.tutorialStep === 3) {
        this.tutorialActive = false;
        this.tutorialStep = TUTORIAL_STEPS.length;
        this.emit("sfx", "ui");
        this.emitState();
      }
    }
    setTool(tool) {
      this.tool = tool;
      this.emit("sfx", "ui");
      this.emitState();
    }
    getDredgeCost() {
      return this.ships.length > 0 ? DREDGE_COST_WITH_SHIP : DREDGE_COST_BASE;
    }
    getNextShipCost() {
      if (this.ships.length >= SHIP_COSTS.length) return null;
      return SHIP_COSTS[this.ships.length];
    }
    getEndowCost(key) {
      const inst = this.institutions[key];
      if (inst.level >= inst.maxLevel) return null;
      return ENDOW_COSTS[key][inst.level];
    }
    clickTile(col, row) {
      if (this.screen !== "playing" || this.pausedByModal) return;
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return;
      const tile = this.grid[row][col];
      if (tile.kind === "library" || tile.kind === "observatory" || tile.kind === "hospital") {
        this.fundInstitution(tile.kind);
        return;
      }
      if (this.tool === "dredge") {
        if ((tile.kind === "canal" || tile.kind === "sluice") && tile.silt > 0) {
          this.dredgeTile(tile);
        } else {
          this.emit("toast", "Tap a canal with sandy silt to dredge it.");
        }
        return;
      }
      if (this.tool === "reinforce") {
        if (tile.kind === "canal" && !tile.reinforced) {
          this.reinforceTile(tile);
        } else if (tile.kind === "canal" && tile.reinforced) {
          this.emit("toast", "This canal is already reinforced with cut stone!");
        } else {
          this.emit("toast", "Select an earthen canal tile to reinforce with stone.");
        }
        return;
      }
      if (tile.kind === "canal") {
        if (tile.blocked) {
          this.dredgeTile(tile);
          return;
        }
        if (tile.shape === "cross") {
          if (tile.silt >= 35) {
            this.dredgeTile(tile);
          } else {
            this.emit("toast", "Crossroads connects all 4 directions.");
          }
          return;
        }
        tile.rotation = (tile.rotation + 1) % 4;
        this.emit("sfx", "sluice");
        this.emit("tilePulse", col, row, 3065014);
        const newlyWatered = this.recomputeFlow(true);
        if (newlyWatered > 0) {
          this.emit("sfx", "water");
        }
        this.checkTutorialProgress();
        this.emitState();
        return;
      }
      if (tile.kind === "sluice") {
        if (tile.blocked) {
          this.dredgeTile(tile);
          return;
        }
        tile.sluiceOpen = !tile.sluiceOpen;
        this.emit("sfx", "sluice");
        this.emit("tilePulse", col, row, tile.sluiceOpen ? 3065014 : 16032353);
        this.emit(
          "floatingText",
          col,
          row,
          tile.sluiceOpen ? "OPEN" : "CLOSED",
          tile.sluiceOpen ? "#5ce1e6" : "#f4a261"
        );
        const newlyWatered = this.recomputeFlow(true);
        if (newlyWatered > 0) this.emit("sfx", "water");
        this.emitState();
      }
    }
    dredgeTile(tile) {
      const cost = this.getDredgeCost();
      if (this.treasury < cost) {
        this.emit("sfx", "alert");
        this.emit("toast", `Need ${cost}g to dispatch a Dredging Crew!`, true);
        return false;
      }
      this.treasury -= cost;
      tile.silt = 0;
      tile.blocked = false;
      this.canalsDredged += 1;
      this.score += 15;
      this.emit("sfx", "dredge");
      this.emit("tilePulse", tile.col, tile.row, 6087142);
      this.emit("floatingText", tile.col, tile.row, `Cleared! -${cost}g`, "#5ce1e6");
      const newlyWatered = this.recomputeFlow(true);
      if (newlyWatered > 0) this.emit("sfx", "water");
      this.emitState();
      return true;
    }
    reinforceTile(tile) {
      if (this.treasury < REINFORCE_COST) {
        this.emit("sfx", "alert");
        this.emit("toast", `Need ${REINFORCE_COST}g to build a Stone Channel!`, true);
        return false;
      }
      this.treasury -= REINFORCE_COST;
      tile.reinforced = true;
      tile.silt = Math.max(0, tile.silt - 40);
      tile.blocked = false;
      this.score += 30;
      this.emit("sfx", "endow");
      this.emit("tilePulse", tile.col, tile.row, 15913067);
      this.emit("floatingText", tile.col, tile.row, `Stone! -${REINFORCE_COST}g`, "#f2d06b");
      this.recomputeFlow(true);
      this.emitState();
      return true;
    }
    buyDredgeShip() {
      if (this.screen !== "playing" || this.pausedByModal) return false;
      const cost = this.getNextShipCost();
      if (cost === null) {
        this.emit("toast", "Maximum fleet of 3 Dredging Ships reached!");
        return false;
      }
      if (this.treasury < cost) {
        this.emit("sfx", "alert");
        this.emit("toast", `Need ${cost}g to commission a Dredging Ship!`, true);
        return false;
      }
      this.treasury -= cost;
      const spawnRow = this.ships.length % 2 === 0 ? 1 : 5;
      const ship = {
        id: this.ships.length + 1,
        col: 1,
        row: spawnRow,
        x: 1,
        y: spawnRow,
        targetCol: 3,
        targetRow: spawnRow,
        angle: 0,
        workingTimer: 0
      };
      this.ships.push(ship);
      this.score += 50;
      this.emit("sfx", "endow");
      this.emit("toast", "Dredging Ship launched! It patrols canals & clears silt automatically.");
      this.emit("floatingText", 1, spawnRow, "Barge Launched!", "#f2d06b");
      this.emitState();
      return true;
    }
    fundInstitution(key) {
      if (this.screen !== "playing" || this.pausedByModal) return false;
      const inst = this.institutions[key];
      const cost = this.getEndowCost(key);
      if (cost === null) {
        this.emit("toast", `${inst.name} is already at maximum Endowment Level!`);
        return false;
      }
      if (!inst.watered) {
        this.emit("sfx", "alert");
        this.emit("toast", `Connect Tigris water to ${inst.name} before funding!`, true);
        return false;
      }
      if (this.treasury < cost) {
        this.emit("sfx", "alert");
        this.emit("toast", `Need ${cost}g to endow ${inst.name}!`, true);
        return false;
      }
      this.treasury -= cost;
      inst.level += 1;
      this.wisdom = Math.min(100, this.wisdom + 8);
      this.score += 100 * inst.level;
      this.emit("sfx", "endow");
      this.emit("tilePulse", inst.col, inst.row, 15913067);
      this.emit("floatingText", inst.col, inst.row, `Lv.${inst.level} +8% Wisdom!`, "#f2d06b");
      this.checkTutorialProgress();
      this.checkEndConditions();
      this.emitState();
      return true;
    }
    recomputeFlow(detectNew) {
      const prevWatered = /* @__PURE__ */ new Set();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (t.watered && isDestinationTile(t)) {
            prevWatered.add(`${c},${r}`);
          }
          if (t.kind !== "river" && t.kind !== "intake") {
            t.watered = false;
            t.lowPressure = false;
            t.flowDist = 999;
          }
        }
      }
      this.flowCapacity = this.weather === "drought" ? DROUGHT_FLOW_CAPACITY : NORMAL_FLOW_CAPACITY;
      this.flowUsed = 0;
      const queue = [];
      const visited = /* @__PURE__ */ new Set();
      for (let r = 0; r < GRID_ROWS; r++) {
        const t = this.grid[r][0];
        if (t.kind === "intake") {
          t.watered = true;
          t.flowDist = 0;
          queue.push(t);
          visited.add(`${t.col},${t.row}`);
        }
      }
      while (queue.length > 0) {
        const cur = queue.shift();
        if (isDestinationTile(cur)) continue;
        const ports = getTilePorts(cur);
        for (const dir of ports) {
          const { dc, dr } = DIR_DELTA[dir];
          const nc = cur.col + dc;
          const nr = cur.row + dr;
          if (nc < 0 || nc >= GRID_COLS || nr < 0 || nr >= GRID_ROWS) continue;
          const key = `${nc},${nr}`;
          if (visited.has(key)) continue;
          const next = this.grid[nr][nc];
          if (next.kind === "empty" || next.kind === "river") continue;
          const nextPorts = getTilePorts(next);
          if (!nextPorts.includes(oppositeDir(dir))) continue;
          visited.add(key);
          next.flowDist = cur.flowDist + 1;
          if (isDestinationTile(next)) {
            if (this.flowUsed + DESTINATION_FLOW_DEMAND <= this.flowCapacity) {
              this.flowUsed += DESTINATION_FLOW_DEMAND;
              next.watered = true;
              next.lowPressure = false;
              next.hadWater = true;
              next.graceTimer = 0;
            } else {
              next.watered = false;
              next.lowPressure = true;
            }
          } else {
            next.watered = true;
            queue.push(next);
          }
        }
      }
      let newlyWatered = 0;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (isDestinationTile(t)) {
            const wasWatered = prevWatered.has(`${c},${r}`);
            if (t.watered && !wasWatered) {
              newlyWatered++;
              if (detectNew) {
                this.emit("floatingText", c, r, "Irrigated!", "#5ce1e6");
              }
            } else if (!t.watered && wasWatered && t.hadWater && t.graceTimer <= 0) {
              t.graceTimer = GRACE_DURATION;
            }
          }
        }
      }
      for (const key of ["library", "observatory", "hospital"]) {
        const inst = this.institutions[key];
        const tile = this.grid[inst.row][inst.col];
        inst.watered = tile.watered;
        inst.inGrace = !tile.watered && tile.graceTimer > 0;
        inst.graceRemaining = tile.graceTimer;
      }
      return newlyWatered;
    }
    checkTutorialProgress() {
      if (!this.tutorialActive) return;
      if (this.tutorialStep === 0) {
        if (this.grid[0][3].watered) {
          this.tutorialStep = 1;
          this.emit("toast", "Water reached the barley field! Tax revenue is flowing.");
        }
      } else if (this.tutorialStep === 1) {
        if (this.grid[1][8].watered) {
          this.tutorialStep = 2;
          this.emit("toast", "The Grand Library has water! Now endow its scholars.");
        }
      } else if (this.tutorialStep === 2) {
        if (this.institutions.library.level >= 1) {
          this.tutorialStep = 3;
        }
      }
    }
    triggerEduPopup(id) {
      if (this.shownPopups.has(id) && id !== "guide") return;
      const data = EDU_POPUPS[id];
      if (!data) return;
      if (id !== "guide") this.shownPopups.add(id);
      this.pausedByModal = true;
      this.emit("eduPopup", data);
      this.emitState();
    }
    closeEduPopup() {
      this.pausedByModal = false;
      this.emit("sfx", "ui");
      this.emitState();
    }
    triggerDrought() {
      this.weather = "drought";
      this.weatherTimer = 26;
      this.recomputeFlow(false);
      this.emit("sfx", "alert");
      this.emit("toast", "Drought! Tigris intake dropped \u2014 close Sluice Gates to ration water.", true);
      this.triggerEduPopup("drought");
      this.emitState();
    }
    triggerSiltDemo() {
      const t = this.grid[1][3];
      if (t.kind === "canal") {
        t.silt = 72;
        this.triggerEduPopup("silt");
        this.emitState();
      }
    }
    step(dt) {
      if (this.screen !== "playing" || this.pausedByModal || this.pausedManually) return;
      const clampedDt = Math.min(dt, 0.25);
      this.elapsedSeconds += clampedDt;
      if (!this.tutorialActive) {
        this.weatherTimer -= clampedDt;
        if (this.weatherTimer <= 0) {
          if (this.weather === "normal") {
            this.weather = "drought";
            this.weatherTimer = 24;
            this.recomputeFlow(false);
            this.emit("sfx", "alert");
            this.emit("toast", "Dry Season Drought! Tigris flow halved \u2014 ration water with Sluice Gates.", true);
            this.triggerEduPopup("drought");
          } else {
            this.weather = "normal";
            this.weatherTimer = 42;
            this.recomputeFlow(false);
            this.emit("sfx", "water");
            this.emit("toast", "Tigris waters restored! Normal river intake resumed.");
          }
        }
      }
      let flowDirty = false;
      const siltMult = this.tutorialActive ? 0.08 : 1;
      let maxSilt = 0;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (t.kind === "canal" && t.watered && !t.blocked) {
            const nearIntakeBonus = c <= 3 ? 1.25 : 0.88;
            const reinforceMult = t.reinforced ? 0.35 : 1;
            const rate = 1.85 * nearIntakeBonus * reinforceMult * siltMult;
            t.silt = Math.min(100, t.silt + rate * clampedDt);
            if (t.silt > maxSilt) maxSilt = t.silt;
            if (t.silt >= 100 && !t.blocked) {
              t.blocked = true;
              flowDirty = true;
              this.emit("sfx", "alert");
              this.emit("toast", `Canal blocked by silt at (${c + 1}, ${r + 1})! Tap to dredge.`, true);
              this.emit("floatingText", c, r, "BLOCKED!", "#e76f51");
            }
          }
        }
      }
      if (maxSilt >= 62 && !this.tutorialActive && !this.shownPopups.has("silt")) {
        this.triggerEduPopup("silt");
      }
      if (flowDirty) {
        this.recomputeFlow(false);
      }
      this.updateDredgeShips(clampedDt);
      let totalIncome = 0;
      let farmFoodFactor = 0;
      let totalPopDelta = 0;
      let wisdomRate = 0;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (isDestinationTile(t) && !t.watered && t.graceTimer > 0) {
            t.graceTimer = Math.max(0, t.graceTimer - clampedDt);
          }
          if (t.kind === "farm") {
            if (t.watered) {
              t.yieldPenalty = Math.max(0, t.yieldPenalty - 0.12 * clampedDt);
              const effectiveYield = 1 - t.yieldPenalty * 0.55;
              totalIncome += 3.2 * effectiveYield;
              farmFoodFactor += effectiveYield;
            } else if (t.hadWater) {
              t.yieldPenalty = Math.min(1, t.yieldPenalty + 0.15 * clampedDt);
            }
          } else if (t.kind === "city") {
            if (t.watered) {
              const foodBoost = 0.5 + 0.25 * farmFoodFactor;
              totalPopDelta += 8.5 * foodBoost;
              totalIncome += 1;
            } else if (t.hadWater && t.graceTimer <= 0 && !this.tutorialActive) {
              totalPopDelta -= 14;
            }
          }
        }
      }
      for (const key of ["library", "observatory", "hospital"]) {
        const inst = this.institutions[key];
        const tile = this.grid[inst.row][inst.col];
        inst.watered = tile.watered;
        inst.inGrace = !tile.watered && tile.graceTimer > 0;
        inst.graceRemaining = tile.graceTimer;
        const baseRate = 0.28 + inst.level * 0.48;
        if (inst.watered) {
          wisdomRate += baseRate;
        } else if (inst.inGrace) {
          wisdomRate += baseRate * 0.3;
        } else if (tile.hadWater && !this.tutorialActive && inst.level > 0) {
          wisdomRate -= 0.15;
        }
      }
      this.incomePerSec = totalIncome;
      this.treasury = Math.max(0, this.treasury + totalIncome * clampedDt);
      this.popDeltaPerSec = totalPopDelta;
      this.population = Math.max(0, Math.min(9999, this.population + totalPopDelta * clampedDt));
      if (this.population > this.peakPopulation) {
        this.peakPopulation = this.population;
      }
      this.wisdom = Math.max(0, Math.min(100, this.wisdom + wisdomRate * clampedDt));
      this.score += (totalIncome * 0.5 + Math.max(0, wisdomRate) * 12) * clampedDt;
      if (this.treasury >= 70 && !this.tutorialActive && !this.shownPopups.has("upgrades")) {
        this.triggerEduPopup("upgrades");
      }
      if (totalIncome > 4) {
        this.taxChimeAccum += clampedDt;
        if (this.taxChimeAccum >= 11) {
          this.taxChimeAccum = 0;
          this.emit("sfx", "coin");
        }
      }
      this.checkEndConditions();
      this.uiEmitAccum += clampedDt;
      if (this.uiEmitAccum >= 0.15) {
        this.uiEmitAccum = 0;
        this.emitState();
      }
    }
    updateDredgeShips(dt) {
      if (this.ships.length === 0) return;
      let flowDirty = false;
      for (const ship of this.ships) {
        let bestTile = null;
        let bestScore = 18;
        for (let r = 0; r < GRID_ROWS; r++) {
          for (let c = 0; c < GRID_COLS; c++) {
            const t = this.grid[r][c];
            if (t.kind === "canal" && t.silt > bestScore) {
              const bonus = t.blocked ? 50 : 0;
              if (t.silt + bonus > bestScore) {
                bestScore = t.silt + bonus;
                bestTile = t;
              }
            }
          }
        }
        if (bestTile) {
          ship.targetCol = bestTile.col;
          ship.targetRow = bestTile.row;
        }
        const dx = ship.targetCol - ship.x;
        const dy = ship.targetRow - ship.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.08) {
          const speed = 1.65;
          ship.x += dx / dist * Math.min(dist, speed * dt);
          ship.y += dy / dist * Math.min(dist, speed * dt);
          ship.angle = Math.atan2(dy, dx);
          ship.col = Math.round(ship.x);
          ship.row = Math.round(ship.y);
        } else if (bestTile && bestTile.silt > 0) {
          bestTile.silt = Math.max(0, bestTile.silt - 48 * dt);
          if (bestTile.blocked && bestTile.silt < 50) {
            bestTile.blocked = false;
            flowDirty = true;
            this.canalsDredged += 1;
            this.emit("sfx", "dredge");
            this.emit("floatingText", bestTile.col, bestTile.row, "Barge Cleared!", "#5ce1e6");
          }
        }
      }
      if (flowDirty) {
        this.recomputeFlow(false);
      }
    }
    checkEndConditions() {
      if (this.screen !== "playing") return;
      if (!this.endlessMode && this.wisdom >= 100) {
        this.screen = "victory";
        this.emit("sfx", "endow");
        this.emitState();
      } else if (this.population < 200) {
        this.screen = "gameover";
        this.emit("sfx", "alert");
        this.emitState();
      }
    }
    continueEndless() {
      this.endlessMode = true;
      this.screen = "playing";
      this.emit("sfx", "ui");
      this.emitState();
    }
    getSnapshot() {
      let wateredFarms = 0;
      let wateredCities = 0;
      let wateredInstitutions = 0;
      let blockedCount = 0;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (t.kind === "farm" && t.watered) wateredFarms++;
          if (t.kind === "city" && t.watered) wateredCities++;
          if ((t.kind === "library" || t.kind === "observatory" || t.kind === "hospital") && t.watered) {
            wateredInstitutions++;
          }
          if (t.blocked) blockedCount++;
        }
      }
      return {
        screen: this.screen,
        score: Math.round(this.score),
        treasury: Math.floor(this.treasury),
        incomePerSec: Number(this.incomePerSec.toFixed(1)),
        population: Math.round(this.population),
        peakPopulation: Math.round(this.peakPopulation),
        popDeltaPerSec: Math.round(this.popDeltaPerSec),
        wisdom: Math.min(100, Math.round(this.wisdom)),
        weather: this.weather,
        weatherTimer: Math.ceil(this.weatherTimer),
        flowUsed: this.flowUsed,
        flowCapacity: this.flowCapacity,
        dredgeShips: this.ships.length,
        canalsDredged: this.canalsDredged,
        elapsedSeconds: Number(this.elapsedSeconds.toFixed(1)),
        tool: this.tool,
        tutorialActive: this.tutorialActive,
        tutorialStep: this.tutorialStep,
        pausedByModal: this.pausedByModal,
        endlessMode: this.endlessMode,
        wateredFarms,
        wateredCities,
        wateredInstitutions,
        blockedCount
      };
    }
    emitState() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

  // src/ui.ts
  var UIController = class {
    sim;
    audio;
    toastTimeout = null;
    bgmStarted = false;
    // Cached DOM refs
    titleOverlay = document.getElementById("title-overlay");
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    tutorialBanner = document.getElementById("tutorial-banner");
    toastArea = document.getElementById("toast-area");
    eduModal = document.getElementById("edu-modal");
    endModal = document.getElementById("end-modal");
    valTreasury = document.getElementById("val-treasury");
    valIncome = document.getElementById("val-income");
    valPop = document.getElementById("val-pop");
    valPopDelta = document.getElementById("val-pop-delta");
    valWisdomPct = document.getElementById("val-wisdom-pct");
    wisdomBarFill = document.getElementById("wisdom-bar-fill");
    statWeather = document.getElementById("stat-weather");
    iconWeather = document.getElementById("icon-weather");
    lblWeather = document.getElementById("lbl-weather");
    valFlow = document.getElementById("val-flow");
    tutStepLabel = document.getElementById("tut-step-label");
    tutTitle = document.getElementById("tut-title");
    tutDesc = document.getElementById("tut-desc");
    btnTutNext = document.getElementById("btn-tut-next");
    costDredge = document.getElementById("cost-dredge");
    valShips = document.getElementById("val-ships");
    costShip = document.getElementById("cost-ship");
    btnBuyShip = document.getElementById("btn-buy-ship");
    btnMute = document.getElementById("btn-mute");
    eduKicker = document.getElementById("edu-kicker");
    eduTitle = document.getElementById("edu-title");
    eduBody = document.getElementById("edu-body");
    eduVocab = document.getElementById("edu-vocab");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endBody = document.getElementById("end-body");
    endPop = document.getElementById("end-pop");
    endWisdom = document.getElementById("end-wisdom");
    endDredged = document.getElementById("end-dredged");
    endRank = document.getElementById("end-rank");
    btnEndless = document.getElementById("btn-endless");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindDOMEvents();
      this.bindSimEvents();
      this.syncMuteIcon();
      this.render(this.sim.getSnapshot());
    }
    ensureAudioStarted() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 600 });
      }
    }
    bindDOMEvents() {
      document.getElementById("btn-start")?.addEventListener("click", () => {
        this.ensureAudioStarted();
        this.audio.playSfx("ui");
        this.sim.startGame(false);
      });
      document.getElementById("btn-start-skip")?.addEventListener("click", () => {
        this.ensureAudioStarted();
        this.audio.playSfx("ui");
        this.sim.startGame(true);
      });
      document.getElementById("btn-tut-skip")?.addEventListener("click", () => {
        this.sim.skipTutorial();
      });
      document.getElementById("btn-tut-next")?.addEventListener("click", () => {
        this.sim.advanceTutorialContinue();
      });
      document.getElementById("btn-help")?.addEventListener("click", () => {
        this.ensureAudioStarted();
        this.sim.triggerEduPopup("guide");
      });
      this.btnMute.addEventListener("click", () => {
        this.ensureAudioStarted();
        this.audio.toggleMute();
        this.syncMuteIcon();
      });
      document.getElementById("btn-edu-close")?.addEventListener("click", () => {
        this.eduModal.classList.add("hidden");
        this.sim.closeEduPopup();
      });
      document.getElementById("btn-endless")?.addEventListener("click", () => {
        this.endModal.classList.add("hidden");
        this.sim.continueEndless();
      });
      document.getElementById("btn-restart")?.addEventListener("click", () => {
        this.endModal.classList.add("hidden");
        this.sim.startGame(true);
      });
      document.querySelectorAll("[data-tool]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.ensureAudioStarted();
          const tool = btn.dataset.tool;
          this.sim.setTool(tool);
        });
      });
      this.btnBuyShip.addEventListener("click", () => {
        this.ensureAudioStarted();
        this.sim.buyDredgeShip();
      });
      document.querySelectorAll("[data-inst]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.ensureAudioStarted();
          const key = btn.dataset.inst;
          this.sim.fundInstitution(key);
        });
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.key === "1") this.sim.setTool("route");
        else if (e.key === "2") this.sim.setTool("dredge");
        else if (e.key === "3") this.sim.setTool("reinforce");
        else if (e.key.toLowerCase() === "m") {
          this.audio.toggleMute();
          this.syncMuteIcon();
        } else if (e.key.toLowerCase() === "h") {
          this.sim.triggerEduPopup("guide");
        } else if (e.key === "Escape" && this.sim.pausedByModal) {
          this.eduModal.classList.add("hidden");
          this.sim.closeEduPopup();
        }
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", (snap) => this.render(snap));
      this.sim.on("sfx", (key) => {
        this.audio.playSfx(key, { jitter: 0.05 });
      });
      this.sim.on("toast", (msg, warn) => this.showToast(msg, !!warn));
      this.sim.on("eduPopup", (popup) => this.showEduModal(popup));
    }
    syncMuteIcon() {
      this.btnMute.textContent = this.audio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
    }
    showToast(msg, warn = false) {
      this.toastArea.innerHTML = "";
      const pill = document.createElement("div");
      pill.className = `toast-pill${warn ? " warn" : ""}`;
      pill.textContent = msg;
      this.toastArea.appendChild(pill);
      if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
      this.toastTimeout = window.setTimeout(() => {
        this.toastArea.innerHTML = "";
      }, 3400);
    }
    showEduModal(popup) {
      this.eduKicker.textContent = popup.kicker;
      this.eduTitle.textContent = popup.title;
      this.eduBody.textContent = popup.body;
      this.eduVocab.innerHTML = popup.vocab;
      this.eduModal.classList.remove("hidden");
    }
    render(snap) {
      const isTitle = snap.screen === "title";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudTop.classList.toggle("hidden", isTitle);
      this.hudBottom.classList.toggle("hidden", isTitle);
      this.valTreasury.textContent = String(snap.treasury);
      this.valIncome.textContent = `+${snap.incomePerSec}/s`;
      this.valPop.textContent = snap.population.toLocaleString("en-US");
      this.valPopDelta.textContent = snap.popDeltaPerSec >= 0 ? `+${snap.popDeltaPerSec}` : `${snap.popDeltaPerSec}`;
      this.valPopDelta.className = `stat-sub ${snap.popDeltaPerSec >= 0 ? "pos" : "neg"}`;
      this.valWisdomPct.textContent = `${snap.wisdom}%`;
      this.wisdomBarFill.style.width = `${snap.wisdom}%`;
      const isDrought = snap.weather === "drought";
      this.statWeather.classList.toggle("drought-active", isDrought);
      this.iconWeather.textContent = isDrought ? "\u2600\uFE0F" : "\u{1F30A}";
      this.lblWeather.textContent = isDrought ? `Drought (${snap.weatherTimer}s)` : "Tigris Normal";
      this.valFlow.textContent = `${snap.flowUsed}/${snap.flowCapacity}`;
      if (snap.screen === "playing" && snap.tutorialActive && snap.tutorialStep < TUTORIAL_STEPS.length) {
        const step = TUTORIAL_STEPS[snap.tutorialStep];
        this.tutorialBanner.classList.remove("hidden");
        this.tutStepLabel.textContent = `Guided Tutorial \u2022 Step ${step.index + 1} of ${TUTORIAL_STEPS.length}`;
        this.tutTitle.textContent = step.title;
        this.tutDesc.textContent = step.desc;
        this.btnTutNext.classList.toggle("hidden", !step.requiresContinue);
      } else {
        this.tutorialBanner.classList.add("hidden");
      }
      document.querySelectorAll("[data-tool]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tool === snap.tool);
      });
      this.costDredge.textContent = `${this.sim.getDredgeCost()}g`;
      this.valShips.textContent = String(snap.dredgeShips);
      const nextShipCost = this.sim.getNextShipCost();
      if (nextShipCost === null) {
        this.costShip.textContent = "Max Fleet";
        this.btnBuyShip.disabled = true;
      } else {
        this.costShip.textContent = `${nextShipCost}g Auto`;
        this.btnBuyShip.disabled = snap.treasury < nextShipCost;
      }
      const activeTutBtn = snap.tutorialActive && snap.tutorialStep < TUTORIAL_STEPS.length ? TUTORIAL_STEPS[snap.tutorialStep].highlightButtonId : void 0;
      for (const key of ["library", "observatory", "hospital"]) {
        const inst = this.sim.institutions[key];
        const btn = document.getElementById(`endow-${key}`);
        const lvEl = document.getElementById(`lv-${key}`);
        const costEl = document.getElementById(`cost-${key}`);
        if (!btn || !lvEl || !costEl) continue;
        lvEl.textContent = String(inst.level);
        btn.classList.toggle("watered", inst.watered);
        btn.classList.toggle("grace", inst.inGrace);
        btn.classList.toggle("highlight-pulse", activeTutBtn === `endow-${key}`);
        const cost = this.sim.getEndowCost(key);
        if (cost === null) {
          costEl.textContent = "Max Tier \u2605";
          btn.disabled = true;
        } else if (!inst.watered) {
          costEl.textContent = inst.inGrace ? `Grace ${Math.ceil(inst.graceRemaining)}s` : "Needs Water";
          btn.disabled = true;
        } else {
          costEl.textContent = `Fund ${cost}g`;
          btn.disabled = snap.treasury < cost;
        }
      }
      if (snap.screen === "victory" || snap.screen === "gameover") {
        const isWin = snap.screen === "victory";
        this.endKicker.textContent = isWin ? "Golden Age Achieved" : "Irrigation Crisis";
        this.endTitle.textContent = isWin ? "The House of Wisdom Flourishes!" : "Baghdad Needs Stronger Canals";
        this.endBody.textContent = isWin ? "Through wise sluice rationing, diligent silt dredging, and generous scholarly endowments, your canals sustained Baghdad's crops, citizens, and the legendary House of Wisdom!" : "Extended droughts and blocked canals caused Baghdad's population to decline below sustainable levels. Try reinforcing busy canals with stone and closing Sluice Gates during droughts!";
        this.endPop.textContent = snap.peakPopulation.toLocaleString("en-US");
        this.endWisdom.textContent = `${snap.wisdom}%`;
        this.endDredged.textContent = String(snap.canalsDredged);
        this.endRank.textContent = isWin ? snap.peakPopulation >= 2200 ? "Grand Vizier" : "Master Engineer" : "Apprentice";
        this.btnEndless.classList.toggle("hidden", !isWin);
        this.endModal.classList.remove("hidden");
      } else {
        this.endModal.classList.add("hidden");
      }
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 600))
        ]);
      } catch {
      }
    }
    const audio = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.65,
      muteStorageKey: "canals_of_wisdom_muted",
      defaultSfxMinGapMs: 45
    });
    void audio.load({
      bgm: "assets/audio/baghdad_bgm.mp3",
      sluice: "assets/audio/sfx_sluice.wav",
      water: "assets/audio/sfx_water.wav",
      dredge: "assets/audio/sfx_dredge.wav",
      coin: "assets/audio/sfx_coin.wav",
      endow: "assets/audio/sfx_endow.wav",
      alert: "assets/audio/sfx_alert.wav",
      ui: "assets/audio/sfx_ui.wav"
    });
    const sim = new BaghdadSimulation();
    const baghdadScene = new BaghdadScene();
    baghdadScene.setSimulation(sim);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#0f1a30",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [baghdadScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    new UIController(sim, audio);
    const buildGameState = () => {
      const snap = sim.getSnapshot();
      return {
        screen: snap.screen === "victory" ? "gameover" : snap.screen,
        actualScreen: snap.screen,
        score: snap.score,
        lives: Math.max(0, Math.ceil(snap.population / 400)),
        player: { x: 4, y: 3 },
        treasury: snap.treasury,
        population: snap.population,
        wisdom: snap.wisdom,
        weather: snap.weather,
        tutorialStep: snap.tutorialStep,
        tutorialActive: snap.tutorialActive,
        wateredFarms: snap.wateredFarms,
        wateredCities: snap.wateredCities,
        wateredInstitutions: snap.wateredInstitutions,
        blockedCount: snap.blockedCount,
        dredgeShips: snap.dredgeShips
      };
    };
    window.game = {
      get state() {
        return buildGameState();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        sim.emitState();
      },
      pause() {
        sim.pausedManually = true;
      },
      resume() {
        sim.pausedManually = false;
      },
      startGame(skipTutorial = false) {
        sim.startGame(skipTutorial);
      },
      clickTile(col, row) {
        sim.clickTile(col, row);
      },
      setTool(tool) {
        sim.setTool(tool);
      },
      fundInstitution(key) {
        return sim.fundInstitution(key);
      },
      buyDredgeShip() {
        return sim.buyDredgeShip();
      },
      triggerDrought() {
        sim.triggerDrought();
      },
      triggerSiltDemo() {
        sim.triggerSiltDemo();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXJYM3diTi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9CYWdoZGFkU2NlbmUudHMiLCAiLi4vc3JjL2xldmVsRGF0YS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgY3JlYXRlQXVkaW8gfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcbmltcG9ydCB7IEJhZ2hkYWRTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0JhZ2hkYWRTY2VuZSc7XG5pbXBvcnQgeyBCYWdoZGFkU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBJbnN0aXR1dGlvbktleSwgVG9vbE1vZGUgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGJyaWVmbHkgZm9yIG9mZmxpbmUgT0ZMIGZvbnRzIHRvIGJlIHJlYWR5IGJlZm9yZSBQaGFzZXIgZHJhd3MgY2FudmFzIHRleHRcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIGRvY3VtZW50LmZvbnRzLnJlYWR5LFxuICAgICAgICBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCA2MDApKSxcbiAgICAgIF0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGZvbnQgbG9hZCBlcnJvcnNcbiAgICB9XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICBiZ21Wb2x1bWU6IDAuNDIsXG4gICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgIG11dGVTdG9yYWdlS2V5OiAnY2FuYWxzX29mX3dpc2RvbV9tdXRlZCcsXG4gICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgfSk7XG5cbiAgLy8gUHJlbG9hZCBCR00gYW5kIFNGWCBhc3luY2hyb25vdXNseVxuICB2b2lkIGF1ZGlvLmxvYWQoe1xuICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iYWdoZGFkX2JnbS5tcDMnLFxuICAgIHNsdWljZTogJ2Fzc2V0cy9hdWRpby9zZnhfc2x1aWNlLndhdicsXG4gICAgd2F0ZXI6ICdhc3NldHMvYXVkaW8vc2Z4X3dhdGVyLndhdicsXG4gICAgZHJlZGdlOiAnYXNzZXRzL2F1ZGlvL3NmeF9kcmVkZ2Uud2F2JyxcbiAgICBjb2luOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb2luLndhdicsXG4gICAgZW5kb3c6ICdhc3NldHMvYXVkaW8vc2Z4X2VuZG93LndhdicsXG4gICAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2FsZXJ0LndhdicsXG4gICAgdWk6ICdhc3NldHMvYXVkaW8vc2Z4X3VpLndhdicsXG4gIH0pO1xuXG4gIGNvbnN0IHNpbSA9IG5ldyBCYWdoZGFkU2ltdWxhdGlvbigpO1xuICBjb25zdCBiYWdoZGFkU2NlbmUgPSBuZXcgQmFnaGRhZFNjZW5lKCk7XG4gIGJhZ2hkYWRTY2VuZS5zZXRTaW11bGF0aW9uKHNpbSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwZjFhMzAnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbYmFnaGRhZFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICBuZXcgVUlDb250cm9sbGVyKHNpbSwgYXVkaW8pO1xuXG4gIC8vIFJlZ2lzdGVyIGRldGVybWluaXN0aWMgZGVidWcvc3RhdGUgaGFuZGxlIG9uIHdpbmRvdy5nYW1lXG4gIGNvbnN0IGJ1aWxkR2FtZVN0YXRlID0gKCkgPT4ge1xuICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiBzbmFwLnNjcmVlbiA9PT0gJ3ZpY3RvcnknID8gJ2dhbWVvdmVyJyA6IHNuYXAuc2NyZWVuLFxuICAgICAgYWN0dWFsU2NyZWVuOiBzbmFwLnNjcmVlbixcbiAgICAgIHNjb3JlOiBzbmFwLnNjb3JlLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbChzbmFwLnBvcHVsYXRpb24gLyA0MDApKSxcbiAgICAgIHBsYXllcjogeyB4OiA0LCB5OiAzIH0sXG4gICAgICB0cmVhc3VyeTogc25hcC50cmVhc3VyeSxcbiAgICAgIHBvcHVsYXRpb246IHNuYXAucG9wdWxhdGlvbixcbiAgICAgIHdpc2RvbTogc25hcC53aXNkb20sXG4gICAgICB3ZWF0aGVyOiBzbmFwLndlYXRoZXIsXG4gICAgICB0dXRvcmlhbFN0ZXA6IHNuYXAudHV0b3JpYWxTdGVwLFxuICAgICAgdHV0b3JpYWxBY3RpdmU6IHNuYXAudHV0b3JpYWxBY3RpdmUsXG4gICAgICB3YXRlcmVkRmFybXM6IHNuYXAud2F0ZXJlZEZhcm1zLFxuICAgICAgd2F0ZXJlZENpdGllczogc25hcC53YXRlcmVkQ2l0aWVzLFxuICAgICAgd2F0ZXJlZEluc3RpdHV0aW9uczogc25hcC53YXRlcmVkSW5zdGl0dXRpb25zLFxuICAgICAgYmxvY2tlZENvdW50OiBzbmFwLmJsb2NrZWRDb3VudCxcbiAgICAgIGRyZWRnZVNoaXBzOiBzbmFwLmRyZWRnZVNoaXBzLFxuICAgIH07XG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIGJ1aWxkR2FtZVN0YXRlKCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4xKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgICBzaW0uZW1pdFN0YXRlKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5wYXVzZWRNYW51YWxseSA9IHRydWU7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucGF1c2VkTWFudWFsbHkgPSBmYWxzZTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZShza2lwVHV0b3JpYWwgPSBmYWxzZSkge1xuICAgICAgc2ltLnN0YXJ0R2FtZShza2lwVHV0b3JpYWwpO1xuICAgIH0sXG4gICAgY2xpY2tUaWxlKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcikge1xuICAgICAgc2ltLmNsaWNrVGlsZShjb2wsIHJvdyk7XG4gICAgfSxcbiAgICBzZXRUb29sKHRvb2w6IFRvb2xNb2RlKSB7XG4gICAgICBzaW0uc2V0VG9vbCh0b29sKTtcbiAgICB9LFxuICAgIGZ1bmRJbnN0aXR1dGlvbihrZXk6IEluc3RpdHV0aW9uS2V5KSB7XG4gICAgICByZXR1cm4gc2ltLmZ1bmRJbnN0aXR1dGlvbihrZXkpO1xuICAgIH0sXG4gICAgYnV5RHJlZGdlU2hpcCgpIHtcbiAgICAgIHJldHVybiBzaW0uYnV5RHJlZGdlU2hpcCgpO1xuICAgIH0sXG4gICAgdHJpZ2dlckRyb3VnaHQoKSB7XG4gICAgICBzaW0udHJpZ2dlckRyb3VnaHQoKTtcbiAgICB9LFxuICAgIHRyaWdnZXJTaWx0RGVtbygpIHtcbiAgICAgIHNpbS50cmlnZ2VyU2lsdERlbW8oKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgR1JJRF9DT0xTLFxuICBHUklEX1JPV1MsXG4gIFRVVE9SSUFMX1NURVBTLFxuICBnZXRWaXN1YWxQb3J0cyxcbiAgaXNEZXN0aW5hdGlvblRpbGUsXG59IGZyb20gJy4uL2xldmVsRGF0YSc7XG5pbXBvcnQgeyBCYWdoZGFkU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgRGlyZWN0aW9uLCBHcmlkVGlsZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIEZsb2F0aW5nTGFiZWwge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYWdlOiBudW1iZXI7XG4gIG1heEFnZTogbnVtYmVyO1xuICBzdGFydFk6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFB1bHNlUmluZyB7XG4gIGNvbDogbnVtYmVyO1xuICByb3c6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAgYWdlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBCYWdoZGFkU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IEJhZ2hkYWRTaW11bGF0aW9uO1xuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgYm9hcmRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2F0ZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgb3ZlcmxheUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIHRpbGVTcHJpdGVzID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSB0aWxlTGFiZWxzID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0PigpO1xuICBwcml2YXRlIHRpbGVCYWRnZXMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+KCk7XG4gIHByaXZhdGUgc2hpcFNwcml0ZXMgPSBuZXcgTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPigpO1xuICBwcml2YXRlIGZsb2F0aW5nTGFiZWxzOiBGbG9hdGluZ0xhYmVsW10gPSBbXTtcbiAgcHJpdmF0ZSBwdWxzZVJpbmdzOiBQdWxzZVJpbmdbXSA9IFtdO1xuXG4gIHByaXZhdGUgb3JpZ2luWCA9IDA7XG4gIHByaXZhdGUgb3JpZ2luWSA9IDA7XG4gIHByaXZhdGUgdGlsZVNpemUgPSA2NDtcbiAgcHJpdmF0ZSBob3ZlckNvbCA9IC0xO1xuICBwcml2YXRlIGhvdmVyUm93ID0gLTE7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuXG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25UaWxlUHVsc2VCb3VuZD86IChjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIGNvbG9yOiBudW1iZXIpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25GbG9hdGluZ1RleHRCb3VuZD86IChjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZykgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0JhZ2hkYWRTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2ltdWxhdGlvbihzaW06IEJhZ2hkYWRTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JsdWVwcmludF9iZycsICdhc3NldHMvYmFja2dyb3VuZHMvYmx1ZXByaW50X2JnLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaG91c2VfbGlicmFyeScsICdhc3NldHMvc3ByaXRlcy9ob3VzZV9saWJyYXJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaG91c2Vfb2JzZXJ2YXRvcnknLCAnYXNzZXRzL3Nwcml0ZXMvaG91c2Vfb2JzZXJ2YXRvcnkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdob3VzZV9ob3NwaXRhbCcsICdhc3NldHMvc3ByaXRlcy9ob3VzZV9ob3NwaXRhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Zhcm1fZmllbGQnLCAnYXNzZXRzL3Nwcml0ZXMvZmFybV9maWVsZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NpdHlfc2VjdG9yJywgJ2Fzc2V0cy9zcHJpdGVzL2NpdHlfc2VjdG9yLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZHJlZGdlX3NoaXAnLCAnYXNzZXRzL3Nwcml0ZXMvZHJlZGdlX3NoaXAucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIFJlc2V0IHBlci1ydW4gY29sbGVjdGlvbnMgb24gc2NlbmUgcmVzdGFydFxuICAgIHRoaXMudGlsZVNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLnRpbGVMYWJlbHMuY2xlYXIoKTtcbiAgICB0aGlzLnRpbGVCYWRnZXMuY2xlYXIoKTtcbiAgICB0aGlzLnNoaXBTcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5mbG9hdGluZ0xhYmVscyA9IFtdO1xuICAgIHRoaXMucHVsc2VSaW5ncyA9IFtdO1xuICAgIHRoaXMuaG92ZXJDb2wgPSAtMTtcbiAgICB0aGlzLmhvdmVyUm93ID0gLTE7XG4gICAgdGhpcy5hbmltVGltZSA9IDA7XG5cbiAgICAvLyBCYWNrZ3JvdW5kIGJsdWVwcmludCBpbWFnZVxuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdibHVlcHJpbnRfYmcnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gTGF5ZXJlZCBncmFwaGljcyBmb3IgY2xlYW4gcmVuZGVyaW5nIG9yZGVyOlxuICAgIC8vIDEuIGJvYXJkR2Z4OiBibHVlcHJpbnQgZnJhbWUsIGdyaWQgdGlsZXMsIGNhbmFsIHN0b25lL2VhcnRoIHRyb3VnaHNcbiAgICAvLyAyLiB3YXRlckdmeDogVGlncmlzIHJpdmVyLCBmbG93aW5nIHR1cnF1b2lzZSB3YXRlciwgcmlwcGxlcywgc2lsdCwgc2x1aWNlIHZhbHZlc1xuICAgIC8vIDMuIHNwcml0ZXM6IGJ1aWxkaW5ncywgZmFybXMsIGNpdGllcyAoZGVwdGggNCksIHNoaXBzIChkZXB0aCA2KVxuICAgIC8vIDQuIG92ZXJsYXlHZng6IGhvdmVyIGhpZ2hsaWdodCwgdHV0b3JpYWwgcHVsc2luZyByaW5nLCBwdWxzZSByaW5ncyAoZGVwdGggOClcbiAgICB0aGlzLmJvYXJkR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxKTtcbiAgICB0aGlzLndhdGVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLm92ZXJsYXlHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDgpO1xuXG4gICAgdGhpcy5jcmVhdGVEZXN0aW5hdGlvblNwcml0ZXMoKTtcbiAgICB0aGlzLmxheW91dEJvYXJkKCk7XG5cbiAgICAvLyBQb2ludGVyIGlucHV0XG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGNvbnN0IGNlbGwgPSB0aGlzLnNjcmVlblRvQ2VsbChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICB0aGlzLmhvdmVyQ29sID0gY2VsbCA/IGNlbGwuY29sIDogLTE7XG4gICAgICB0aGlzLmhvdmVyUm93ID0gY2VsbCA/IGNlbGwucm93IDogLTE7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLnNpbSB8fCB0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5wYXVzZWRCeU1vZGFsKSByZXR1cm47XG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5zY3JlZW5Ub0NlbGwocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgaWYgKGNlbGwpIHtcbiAgICAgICAgdGhpcy5zaW0uY2xpY2tUaWxlKGNlbGwuY29sLCBjZWxsLnJvdyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBTdWJzY3JpYmUgdG8gc2ltdWxhdGlvbiB2aXN1YWwgZXZlbnRzXG4gICAgdGhpcy5vblRpbGVQdWxzZUJvdW5kID0gKGNvbDogbnVtYmVyLCByb3c6IG51bWJlciwgY29sb3I6IG51bWJlcikgPT4ge1xuICAgICAgdGhpcy5wdWxzZVJpbmdzLnB1c2goeyBjb2wsIHJvdywgY29sb3IsIGFnZTogMCB9KTtcbiAgICB9O1xuICAgIHRoaXMub25GbG9hdGluZ1RleHRCb3VuZCA9IChjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZykgPT4ge1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChjb2wsIHJvdywgdGV4dCwgY29sb3IpO1xuICAgIH07XG4gICAgdGhpcy5zaW0ub24oJ3RpbGVQdWxzZScsIHRoaXMub25UaWxlUHVsc2VCb3VuZCk7XG4gICAgdGhpcy5zaW0ub24oJ2Zsb2F0aW5nVGV4dCcsIHRoaXMub25GbG9hdGluZ1RleHRCb3VuZCk7XG5cbiAgICBsZXQgbGFzdFNjcmVlbiA9IHRoaXMuc2ltLnNjcmVlbjtcbiAgICBjb25zdCBvblN0YXRlQ2hhbmdlZCA9ICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09IGxhc3RTY3JlZW4pIHtcbiAgICAgICAgbGFzdFNjcmVlbiA9IHRoaXMuc2ltLnNjcmVlbjtcbiAgICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHRoaXMubGF5b3V0Qm9hcmQoKSk7XG4gICAgICB9XG4gICAgfTtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgb25TdGF0ZUNoYW5nZWQpO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSByZXNpemVcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLmxheW91dEJvYXJkKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLm9uVGlsZVB1bHNlQm91bmQpIHtcbiAgICAgICAgdGhpcy5zaW0ub2ZmKCd0aWxlUHVsc2UnLCB0aGlzLm9uVGlsZVB1bHNlQm91bmQpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMub25GbG9hdGluZ1RleHRCb3VuZCkge1xuICAgICAgICB0aGlzLnNpbS5vZmYoJ2Zsb2F0aW5nVGV4dCcsIHRoaXMub25GbG9hdGluZ1RleHRCb3VuZCk7XG4gICAgICB9XG4gICAgICB0aGlzLnNpbS5vZmYoJ3N0YXRlQ2hhbmdlZCcsIG9uU3RhdGVDaGFuZ2VkKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRGVzdGluYXRpb25TcHJpdGVzKCk6IHZvaWQge1xuICAgIGNvbnN0IHNwcml0ZU1hcDogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgICAgIGZhcm06ICdmYXJtX2ZpZWxkJyxcbiAgICAgIGNpdHk6ICdjaXR5X3NlY3RvcicsXG4gICAgICBsaWJyYXJ5OiAnaG91c2VfbGlicmFyeScsXG4gICAgICBvYnNlcnZhdG9yeTogJ2hvdXNlX29ic2VydmF0b3J5JyxcbiAgICAgIGhvc3BpdGFsOiAnaG91c2VfaG9zcGl0YWwnLFxuICAgIH07XG5cbiAgICBjb25zdCBzaG9ydExhYmVsOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICAgICAgZmFybTogJ0JBUkxFWScsXG4gICAgICBjaXR5OiAnQ0lUWScsXG4gICAgICBsaWJyYXJ5OiAnTElCUkFSWScsXG4gICAgICBvYnNlcnZhdG9yeTogJ09CU0VSVi4nLFxuICAgICAgaG9zcGl0YWw6ICdIT1NQSVRBTCcsXG4gICAgfTtcblxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdyaWRbcl1bY107XG4gICAgICAgIGNvbnN0IHRleCA9IHNwcml0ZU1hcFt0aWxlLmtpbmRdO1xuICAgICAgICBpZiAoIXRleCkgY29udGludWU7XG5cbiAgICAgICAgY29uc3Qga2V5ID0gYCR7Y30sJHtyfWA7XG4gICAgICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIHRleCkuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCg0KTtcbiAgICAgICAgdGhpcy50aWxlU3ByaXRlcy5zZXQoa2V5LCBzcHIpO1xuXG4gICAgICAgIGNvbnN0IGxibCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoMCwgMCwgc2hvcnRMYWJlbFt0aWxlLmtpbmRdID8/ICcnLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgICAgY29sb3I6ICcjZjVlZmUwJyxcbiAgICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTUsIDI2LCA0OCwgMC44NSknLFxuICAgICAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAxIH0sXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgICAgICAuc2V0RGVwdGgoNSk7XG4gICAgICAgIHRoaXMudGlsZUxhYmVscy5zZXQoa2V5LCBsYmwpO1xuXG4gICAgICAgIGNvbnN0IGJhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnIzE0MjEzZCcsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZjJkMDZiJyxcbiAgICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDApXG4gICAgICAgICAgLnNldERlcHRoKDUpXG4gICAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB0aGlzLnRpbGVCYWRnZXMuc2V0KGtleSwgYmFkZ2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0Qm9hcmQoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGggfHwgd2luZG93LmlubmVyV2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0IHx8IHdpbmRvdy5pbm5lckhlaWdodDtcblxuICAgIC8vIENvdmVyIHZpZXdwb3J0IHdpdGggYmFja2dyb3VuZFxuICAgIGlmICh0aGlzLmJnSW1hZ2UpIHtcbiAgICAgIHRoaXMuYmdJbWFnZS5zZXRQb3NpdGlvbih3IC8gMiwgaCAvIDIpO1xuICAgICAgY29uc3Qgc2NhbGVYID0gdyAvIHRoaXMuYmdJbWFnZS53aWR0aDtcbiAgICAgIGNvbnN0IHNjYWxlWSA9IGggLyB0aGlzLmJnSW1hZ2UuaGVpZ2h0O1xuICAgICAgdGhpcy5iZ0ltYWdlLnNldFNjYWxlKE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKSk7XG4gICAgfVxuXG4gICAgLy8gUmVzZXJ2ZSBzYWZlIHNwYWNlIHVzaW5nIGFjdHVhbCBIVUQgYmFyIGhlaWdodHMgc28gdGhlIGJvYXJkIG5ldmVyIGNsaXBzIG9uIGFueSB2aWV3cG9ydFxuICAgIGNvbnN0IGlzTmFycm93ID0gdyA8IDc4MDtcbiAgICBjb25zdCBodWRUb3BFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJyk7XG4gICAgY29uc3QgaHVkQm90dG9tRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpO1xuICAgIGNvbnN0IG1lYXN1cmVkVG9wID1cbiAgICAgIGh1ZFRvcEVsICYmICFodWRUb3BFbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpXG4gICAgICAgID8gaHVkVG9wRWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkuaGVpZ2h0ICsgMThcbiAgICAgICAgOiAwO1xuICAgIGNvbnN0IG1lYXN1cmVkQm90dG9tID1cbiAgICAgIGh1ZEJvdHRvbUVsICYmICFodWRCb3R0b21FbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpXG4gICAgICAgID8gaHVkQm90dG9tRWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkuaGVpZ2h0ICsgMThcbiAgICAgICAgOiAwO1xuXG4gICAgY29uc3QgdG9wUmVzZXJ2ZSA9IE1hdGgubWF4KG1lYXN1cmVkVG9wLCBpc05hcnJvdyA/IChoIDwgNTAwID8gNjYgOiAxMTIpIDogNzYpO1xuICAgIGNvbnN0IGJvdHRvbVJlc2VydmUgPSBNYXRoLm1heChtZWFzdXJlZEJvdHRvbSwgaXNOYXJyb3cgPyAoaCA8IDUwMCA/IDcyIDogMTM4KSA6IDgyKTtcbiAgICBjb25zdCBzaWRlUGFkID0gaXNOYXJyb3cgPyAxMCA6IDIwO1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjAwLCB3IC0gc2lkZVBhZCAqIDIpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDE2MCwgaCAtIHRvcFJlc2VydmUgLSBib3R0b21SZXNlcnZlKTtcblxuICAgIHRoaXMudGlsZVNpemUgPSBNYXRoLmZsb29yKE1hdGgubWluKGF2YWlsVyAvIEdSSURfQ09MUywgYXZhaWxIIC8gR1JJRF9ST1dTKSk7XG4gICAgY29uc3QgYm9hcmRXID0gdGhpcy50aWxlU2l6ZSAqIEdSSURfQ09MUztcbiAgICBjb25zdCBib2FyZEggPSB0aGlzLnRpbGVTaXplICogR1JJRF9ST1dTO1xuXG4gICAgdGhpcy5vcmlnaW5YID0gTWF0aC5mbG9vcigodyAtIGJvYXJkVykgLyAyKTtcbiAgICB0aGlzLm9yaWdpblkgPSBNYXRoLmZsb29yKHRvcFJlc2VydmUgKyAoYXZhaWxIIC0gYm9hcmRIKSAvIDIpO1xuXG4gICAgLy8gUmVwb3NpdGlvbiBkZXN0aW5hdGlvbiBzcHJpdGVzIGFuZCBsYWJlbHNcbiAgICBjb25zdCBzcHJpdGVTY2FsZSA9ICh0aGlzLnRpbGVTaXplICogMC44OCkgLyAyNTY7XG4gICAgY29uc3QgbGFiZWxGb250U2l6ZSA9IE1hdGgubWF4KDgsIE1hdGgubWluKDExLCBNYXRoLmZsb29yKHRoaXMudGlsZVNpemUgKiAwLjE0NSkpKTtcblxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3Qga2V5ID0gYCR7Y30sJHtyfWA7XG4gICAgICAgIGNvbnN0IHNwciA9IHRoaXMudGlsZVNwcml0ZXMuZ2V0KGtleSk7XG4gICAgICAgIGlmICghc3ByKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgY3ggPSB0aGlzLmNlbGxDZW50ZXJYKGMpO1xuICAgICAgICBjb25zdCBjeSA9IHRoaXMuY2VsbENlbnRlclkocik7XG4gICAgICAgIHNwci5zZXRQb3NpdGlvbihjeCwgY3kpLnNldFNjYWxlKHNwcml0ZVNjYWxlKTtcblxuICAgICAgICBjb25zdCBsYmwgPSB0aGlzLnRpbGVMYWJlbHMuZ2V0KGtleSk7XG4gICAgICAgIGlmIChsYmwpIHtcbiAgICAgICAgICBsYmwuc2V0Rm9udFNpemUobGFiZWxGb250U2l6ZSk7XG4gICAgICAgICAgbGJsLnNldFBvc2l0aW9uKGN4LCBjeSArIHRoaXMudGlsZVNpemUgKiAwLjQ4KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGJhZGdlID0gdGhpcy50aWxlQmFkZ2VzLmdldChrZXkpO1xuICAgICAgICBpZiAoYmFkZ2UpIHtcbiAgICAgICAgICBiYWRnZS5zZXRGb250U2l6ZShsYWJlbEZvbnRTaXplKTtcbiAgICAgICAgICBiYWRnZS5zZXRQb3NpdGlvbihjeCwgY3kgLSB0aGlzLnRpbGVTaXplICogMC40Nyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNlbGxDZW50ZXJYKGNvbDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5vcmlnaW5YICsgY29sICogdGhpcy50aWxlU2l6ZSArIHRoaXMudGlsZVNpemUgLyAyO1xuICB9XG5cbiAgcHJpdmF0ZSBjZWxsQ2VudGVyWShyb3c6IG51bWJlcik6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMub3JpZ2luWSArIHJvdyAqIHRoaXMudGlsZVNpemUgKyB0aGlzLnRpbGVTaXplIC8gMjtcbiAgfVxuXG4gIHByaXZhdGUgc2NyZWVuVG9DZWxsKHg6IG51bWJlciwgeTogbnVtYmVyKTogeyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfSB8IG51bGwge1xuICAgIGNvbnN0IGNvbCA9IE1hdGguZmxvb3IoKHggLSB0aGlzLm9yaWdpblgpIC8gdGhpcy50aWxlU2l6ZSk7XG4gICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcigoeSAtIHRoaXMub3JpZ2luWSkgLyB0aGlzLnRpbGVTaXplKTtcbiAgICBpZiAoY29sIDwgMCB8fCBjb2wgPj0gR1JJRF9DT0xTIHx8IHJvdyA8IDAgfHwgcm93ID49IEdSSURfUk9XUykgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHsgY29sLCByb3cgfTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IHRoaXMuY2VsbENlbnRlclgoY29sKTtcbiAgICBjb25zdCBjeSA9IHRoaXMuY2VsbENlbnRlclkocm93KSAtIHRoaXMudGlsZVNpemUgKiAwLjE4O1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgY3ksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke01hdGgubWF4KDExLCBNYXRoLmZsb29yKHRoaXMudGlsZVNpemUgKiAwLjIpKX1weGAsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzBiMTYyOScsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDEyKTtcbiAgICB0aGlzLmZsb2F0aW5nTGFiZWxzLnB1c2goeyB0ZXh0OiB0eHQsIGFnZTogMCwgbWF4QWdlOiAxLjE1LCBzdGFydFk6IGN5IH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgdGhpcy5zaW0uc3RlcChkdCk7XG4gICAgICB0aGlzLmRyYXdCb2FyZCgpO1xuICAgICAgdGhpcy51cGRhdGVEZXN0aW5hdGlvblZpc3VhbHMoKTtcbiAgICAgIHRoaXMudXBkYXRlU2hpcFNwcml0ZXMoKTtcbiAgICAgIHRoaXMuZHJhd092ZXJsYXlzKGR0KTtcbiAgICB9XG5cbiAgICAvLyBBbmltYXRlIGZsb2F0aW5nIGxhYmVsc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmZsb2F0aW5nTGFiZWxzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBmbCA9IHRoaXMuZmxvYXRpbmdMYWJlbHNbaV07XG4gICAgICBmbC5hZ2UgKz0gZHQ7XG4gICAgICBjb25zdCBwID0gZmwuYWdlIC8gZmwubWF4QWdlO1xuICAgICAgaWYgKHAgPj0gMSkge1xuICAgICAgICBmbC50ZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5mbG9hdGluZ0xhYmVscy5zcGxpY2UoaSwgMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBmbC50ZXh0LnNldFkoZmwuc3RhcnRZIC0gcCAqIHRoaXMudGlsZVNpemUgKiAwLjU1KTtcbiAgICAgICAgZmwudGV4dC5zZXRBbHBoYSgxIC0gTWF0aC5wb3cocCwgMikpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0JvYXJkKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmJvYXJkR2Z4O1xuICAgIGNvbnN0IHdnID0gdGhpcy53YXRlckdmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgd2cuY2xlYXIoKTtcblxuICAgIGNvbnN0IHRzID0gdGhpcy50aWxlU2l6ZTtcbiAgICBjb25zdCBidyA9IHRzICogR1JJRF9DT0xTO1xuICAgIGNvbnN0IGJoID0gdHMgKiBHUklEX1JPV1M7XG4gICAgY29uc3QgcGFkID0gTWF0aC5tYXgoNiwgTWF0aC5mbG9vcih0cyAqIDAuMTIpKTtcblxuICAgIC8vIE91dGVyIGdlb21ldHJpYyBJc2xhbWljIHRpbGUtYm9yZGVyIGJsdWVwcmludCBmcmFtZVxuICAgIGcuZmlsbFN0eWxlKDB4MTExZDM2LCAwLjg4KTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCh0aGlzLm9yaWdpblggLSBwYWQsIHRoaXMub3JpZ2luWSAtIHBhZCwgYncgKyBwYWQgKiAyLCBiaCArIHBhZCAqIDIsIDEwKTtcblxuICAgIC8vIERvdWJsZSBnb2xkIGJvcmRlciB3aXRoIGNvcm5lciBvY3RhZ3JhbSBhY2NlbnRzXG4gICAgZy5saW5lU3R5bGUoMi41LCAweGQ0YWYzNywgMC45NSk7XG4gICAgZy5zdHJva2VSb3VuZGVkUmVjdCh0aGlzLm9yaWdpblggLSBwYWQsIHRoaXMub3JpZ2luWSAtIHBhZCwgYncgKyBwYWQgKiAyLCBiaCArIHBhZCAqIDIsIDEwKTtcbiAgICBnLmxpbmVTdHlsZSgxLCAweDJlYzRiNiwgMC40NSk7XG4gICAgZy5zdHJva2VSZWN0KHRoaXMub3JpZ2luWCAtIDIsIHRoaXMub3JpZ2luWSAtIDIsIGJ3ICsgNCwgYmggKyA0KTtcblxuICAgIC8vIERyYXcgZ3JpZCBjZWxsc1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdyaWRbcl1bY107XG4gICAgICAgIGNvbnN0IHggPSB0aGlzLm9yaWdpblggKyBjICogdHM7XG4gICAgICAgIGNvbnN0IHkgPSB0aGlzLm9yaWdpblkgKyByICogdHM7XG5cbiAgICAgICAgaWYgKHRpbGUua2luZCA9PT0gJ3JpdmVyJyB8fCB0aWxlLmtpbmQgPT09ICdpbnRha2UnKSB7XG4gICAgICAgICAgdGhpcy5kcmF3Uml2ZXJUaWxlKHdnLCB0aWxlLCB4LCB5LCB0cyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gU3VidGxlIGFyY2hpdGVjdHVyYWwgcGFyY2htZW50LWluZGlnbyBkcmFmdGluZyBjZWxsXG4gICAgICAgICAgY29uc3QgaXNBbHQgPSAociArIGMpICUgMiA9PT0gMDtcbiAgICAgICAgICBnLmZpbGxTdHlsZShpc0FsdCA/IDB4MTYyNjQ2IDogMHgxMzIyM2UsIDAuOTIpO1xuICAgICAgICAgIGcuZmlsbFJlY3QoeCArIDEsIHkgKyAxLCB0cyAtIDIsIHRzIC0gMik7XG4gICAgICAgICAgZy5saW5lU3R5bGUoMSwgMHhkNGFmMzcsIDAuMTQpO1xuICAgICAgICAgIGcuc3Ryb2tlUmVjdCh4ICsgMSwgeSArIDEsIHRzIC0gMiwgdHMgLSAyKTtcblxuICAgICAgICAgIGlmICh0aWxlLmtpbmQgPT09ICdlbXB0eScpIHtcbiAgICAgICAgICAgIC8vIFN1YnRsZSBnZW9tZXRyaWMgZHJhZnRpbmcgY3Jvc3NoYWlycyBpbiBlbXB0eSBibHVlcHJpbnQgY2VsbHNcbiAgICAgICAgICAgIGcubGluZVN0eWxlKDEsIDB4ZDRhZjM3LCAwLjA4KTtcbiAgICAgICAgICAgIGNvbnN0IGN4ID0geCArIHRzIC8gMjtcbiAgICAgICAgICAgIGNvbnN0IGN5ID0geSArIHRzIC8gMjtcbiAgICAgICAgICAgIGcuc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgdHMgKiAwLjE2KTtcbiAgICAgICAgICB9IGVsc2UgaWYgKHRpbGUua2luZCA9PT0gJ2NhbmFsJyB8fCB0aWxlLmtpbmQgPT09ICdzbHVpY2UnKSB7XG4gICAgICAgICAgICB0aGlzLmRyYXdDYW5hbFRpbGUoZywgd2csIHRpbGUsIHgsIHksIHRzKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGlzRGVzdGluYXRpb25UaWxlKHRpbGUpKSB7XG4gICAgICAgICAgICB0aGlzLmRyYXdEZXN0aW5hdGlvbkJhY2tpbmcoZywgdGlsZSwgeCwgeSwgdHMpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JpdmVyVGlsZShcbiAgICB3ZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHRpbGU6IEdyaWRUaWxlLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgdHM6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBpc0Ryb3VnaHQgPSB0aGlzLnNpbS53ZWF0aGVyID09PSAnZHJvdWdodCc7XG4gICAgY29uc3Qgcml2ZXJDb2xvciA9IGlzRHJvdWdodCA/IDB4MWY3YThjIDogMHgwZThmYTg7XG4gICAgY29uc3Qgcml2ZXJIaWdobGlnaHQgPSBpc0Ryb3VnaHQgPyAweDNiYThiOCA6IDB4MmVjNGI2O1xuXG4gICAgd2cuZmlsbFN0eWxlKHJpdmVyQ29sb3IsIDAuOTYpO1xuICAgIHdnLmZpbGxSZWN0KHgsIHksIHRzLCB0cyk7XG5cbiAgICAvLyBFYXN0IHN0b25lIGVtYmFua21lbnQgYWxvbmcgdGhlIFRpZ3Jpc1xuICAgIHdnLmZpbGxTdHlsZSgweGQ5YzhhOSwgMC45NSk7XG4gICAgd2cuZmlsbFJlY3QoeCArIHRzIC0gTWF0aC5tYXgoNSwgdHMgKiAwLjEpLCB5LCBNYXRoLm1heCg1LCB0cyAqIDAuMSksIHRzKTtcbiAgICB3Zy5saW5lU3R5bGUoMS41LCAweGQ0YWYzNywgMC43KTtcbiAgICB3Zy5saW5lQmV0d2Vlbih4ICsgdHMgLSBNYXRoLm1heCg1LCB0cyAqIDAuMSksIHksIHggKyB0cyAtIE1hdGgubWF4KDUsIHRzICogMC4xKSwgeSArIHRzKTtcblxuICAgIC8vIEFuaW1hdGVkIHZlcnRpY2FsIHJpdmVyIHJpcHBsZXMgZmxvd2luZyBzb3V0aFxuICAgIHdnLmxpbmVTdHlsZSgyLCByaXZlckhpZ2hsaWdodCwgMC42NSk7XG4gICAgY29uc3Qgc3BlZWQgPSBpc0Ryb3VnaHQgPyAxNiA6IDMyO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCByeCA9IHggKyB0cyAqICgwLjIgKyBpICogMC4yNCk7XG4gICAgICBjb25zdCBvZmZzZXQgPSAoKHRoaXMuYW5pbVRpbWUgKiBzcGVlZCArIHRpbGUucm93ICogMTcgKyBpICogMjEpICUgdHMpO1xuICAgICAgY29uc3QgcnkgPSB5ICsgb2Zmc2V0O1xuICAgICAgY29uc3QgbGVuID0gTWF0aC5taW4odHMgKiAwLjI4LCB5ICsgdHMgLSByeSk7XG4gICAgICBpZiAobGVuID4gMykge1xuICAgICAgICB3Zy5saW5lQmV0d2VlbihyeCwgcnksIHJ4LCByeSArIGxlbik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSW50YWtlIGJyYXNzIGFyY2h3YXkgZmVlZGluZyBFYXN0XG4gICAgaWYgKHRpbGUua2luZCA9PT0gJ2ludGFrZScpIHtcbiAgICAgIGNvbnN0IGN5ID0geSArIHRzIC8gMjtcbiAgICAgIGNvbnN0IGNoVyA9IHRzICogMC4zNDtcbiAgICAgIHdnLmZpbGxTdHlsZSgweDJlYzRiNiwgMSk7XG4gICAgICB3Zy5maWxsUmVjdCh4ICsgdHMgKiAwLjQ1LCBjeSAtIGNoVyAvIDIsIHRzICogMC41NiwgY2hXKTtcbiAgICAgIHdnLmxpbmVTdHlsZSgyLjUsIDB4ZjJkMDZiLCAxKTtcbiAgICAgIHdnLnN0cm9rZVJlY3QoeCArIHRzICogMC41OCwgY3kgLSBjaFcgKiAwLjcsIHRzICogMC40LCBjaFcgKiAxLjQpO1xuXG4gICAgICAvLyBQdWxzaW5nIGZsb3cgY2hldnJvbiBwb2ludGluZyBFYXN0XG4gICAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA0LjUpO1xuICAgICAgd2cubGluZVN0eWxlKDIsIDB4ZmZmZmZmLCAwLjUgKyBwdWxzZSAqIDAuNSk7XG4gICAgICBjb25zdCBheCA9IHggKyB0cyAqIDAuNzQ7XG4gICAgICB3Zy5saW5lQmV0d2VlbihheCAtIDQsIGN5IC0gNSwgYXggKyAzLCBjeSk7XG4gICAgICB3Zy5saW5lQmV0d2VlbihheCAtIDQsIGN5ICsgNSwgYXggKyAzLCBjeSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q2FuYWxUaWxlKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB3ZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHRpbGU6IEdyaWRUaWxlLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgdHM6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IHggKyB0cyAvIDI7XG4gICAgY29uc3QgY3kgPSB5ICsgdHMgLyAyO1xuICAgIGNvbnN0IHBvcnRzID0gZ2V0VmlzdWFsUG9ydHModGlsZSk7XG5cbiAgICBjb25zdCB3YWxsVGhpY2sgPSBNYXRoLm1heCgxNCwgdHMgKiAwLjQyKTtcbiAgICBjb25zdCB3YXRlclRoaWNrID0gTWF0aC5tYXgoOCwgdHMgKiAwLjI3KTtcbiAgICBjb25zdCBoYWxmID0gdHMgLyAyO1xuXG4gICAgLy8gTWFzb25yeSBjaGFubmVsIHdhbGxzIChzdG9uZSByZWluZm9yY2VkID0gc2xhdGUtY3JlYW0gKyBnb2xkIHRyaW07IGVhcnRoID0gd2FybSBzYW5kc3RvbmUpXG4gICAgY29uc3Qgd2FsbENvbG9yID0gdGlsZS5yZWluZm9yY2VkID8gMHhlOGUxY2YgOiAweGM3YjI4ZTtcbiAgICBjb25zdCBpbm5lclRyb3VnaCA9IHRpbGUucmVpbmZvcmNlZCA/IDB4MWUzNTU3IDogMHgyNjM1NGQ7XG5cbiAgICBjb25zdCBkcmF3QXJtID0gKFxuICAgICAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgICBkaXI6IERpcmVjdGlvbixcbiAgICAgIHRoaWNrbmVzczogbnVtYmVyLFxuICAgICAgY29sb3I6IG51bWJlcixcbiAgICAgIGFscGhhID0gMVxuICAgICkgPT4ge1xuICAgICAgZ2Z4LmZpbGxTdHlsZShjb2xvciwgYWxwaGEpO1xuICAgICAgY29uc3QgaHQgPSB0aGlja25lc3MgLyAyO1xuICAgICAgaWYgKGRpciA9PT0gJ04nKSBnZnguZmlsbFJlY3QoY3ggLSBodCwgeSwgdGhpY2tuZXNzLCBoYWxmKTtcbiAgICAgIGlmIChkaXIgPT09ICdTJykgZ2Z4LmZpbGxSZWN0KGN4IC0gaHQsIGN5LCB0aGlja25lc3MsIGhhbGYpO1xuICAgICAgaWYgKGRpciA9PT0gJ1cnKSBnZnguZmlsbFJlY3QoeCwgY3kgLSBodCwgaGFsZiwgdGhpY2tuZXNzKTtcbiAgICAgIGlmIChkaXIgPT09ICdFJykgZ2Z4LmZpbGxSZWN0KGN4LCBjeSAtIGh0LCBoYWxmLCB0aGlja25lc3MpO1xuICAgIH07XG5cbiAgICAvLyBEcmF3IG91dGVyIGNoYW5uZWwgd2FsbHNcbiAgICBmb3IgKGNvbnN0IGQgb2YgcG9ydHMpIGRyYXdBcm0oZywgZCwgd2FsbFRoaWNrLCB3YWxsQ29sb3IpO1xuICAgIGcuZmlsbFN0eWxlKHdhbGxDb2xvciwgMSk7XG4gICAgZy5maWxsUmVjdChjeCAtIHdhbGxUaGljayAvIDIsIGN5IC0gd2FsbFRoaWNrIC8gMiwgd2FsbFRoaWNrLCB3YWxsVGhpY2spO1xuXG4gICAgLy8gR29sZCByZWluZm9yY2VtZW50IHRyaW0gaWYgdXBncmFkZWRcbiAgICBpZiAodGlsZS5yZWluZm9yY2VkKSB7XG4gICAgICBnLmxpbmVTdHlsZSgxLjgsIDB4ZjJkMDZiLCAwLjk1KTtcbiAgICAgIGcuc3Ryb2tlUmVjdChjeCAtIHdhbGxUaGljayAvIDIgLSAxLCBjeSAtIHdhbGxUaGljayAvIDIgLSAxLCB3YWxsVGhpY2sgKyAyLCB3YWxsVGhpY2sgKyAyKTtcbiAgICB9XG5cbiAgICAvLyBEcmF3IGRyeSB0cm91Z2ggaW50ZXJpb3JcbiAgICBmb3IgKGNvbnN0IGQgb2YgcG9ydHMpIGRyYXdBcm0oZywgZCwgd2F0ZXJUaGljaywgaW5uZXJUcm91Z2gpO1xuICAgIGcuZmlsbFN0eWxlKGlubmVyVHJvdWdoLCAxKTtcbiAgICBnLmZpbGxSZWN0KGN4IC0gd2F0ZXJUaGljayAvIDIsIGN5IC0gd2F0ZXJUaGljayAvIDIsIHdhdGVyVGhpY2ssIHdhdGVyVGhpY2spO1xuXG4gICAgLy8gRmxvd2luZyB0dXJxdW9pc2Ugd2F0ZXJcbiAgICBpZiAodGlsZS53YXRlcmVkICYmICF0aWxlLmJsb2NrZWQpIHtcbiAgICAgIGNvbnN0IHdhdGVyQ29sb3IgPSB0aGlzLnNpbS53ZWF0aGVyID09PSAnZHJvdWdodCcgPyAweDFmYjVhZCA6IDB4MmVjNGI2O1xuICAgICAgZm9yIChjb25zdCBkIG9mIHBvcnRzKSBkcmF3QXJtKHdnLCBkLCB3YXRlclRoaWNrLCB3YXRlckNvbG9yLCAwLjk2KTtcbiAgICAgIHdnLmZpbGxTdHlsZSh3YXRlckNvbG9yLCAwLjk2KTtcbiAgICAgIHdnLmZpbGxSZWN0KGN4IC0gd2F0ZXJUaGljayAvIDIsIGN5IC0gd2F0ZXJUaGljayAvIDIsIHdhdGVyVGhpY2ssIHdhdGVyVGhpY2spO1xuXG4gICAgICAvLyBBbmltYXRlZCB3YXRlciBzaGltbWVyIHJpcHBsZXMgYWxvbmcgY29ubmVjdGVkIGFybXNcbiAgICAgIGNvbnN0IHNoaW1tZXJQaGFzZSA9ICh0aGlzLmFuaW1UaW1lICogMS45IC0gdGlsZS5mbG93RGlzdCAqIDAuMjIpICUgMTtcbiAgICAgIGNvbnN0IHAgPSBzaGltbWVyUGhhc2UgPCAwID8gc2hpbW1lclBoYXNlICsgMSA6IHNoaW1tZXJQaGFzZTtcbiAgICAgIHdnLmZpbGxTdHlsZSgweGI4ZjdmMiwgMC44KTtcbiAgICAgIGZvciAoY29uc3QgZCBvZiBwb3J0cykge1xuICAgICAgICBsZXQgc3ggPSBjeDtcbiAgICAgICAgbGV0IHN5ID0gY3k7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBwICogKGhhbGYgKiAwLjg1KTtcbiAgICAgICAgaWYgKGQgPT09ICdOJykgc3kgPSBjeSAtIGRpc3Q7XG4gICAgICAgIGlmIChkID09PSAnUycpIHN5ID0gY3kgKyBkaXN0O1xuICAgICAgICBpZiAoZCA9PT0gJ1cnKSBzeCA9IGN4IC0gZGlzdDtcbiAgICAgICAgaWYgKGQgPT09ICdFJykgc3ggPSBjeCArIGRpc3Q7XG4gICAgICAgIHdnLmZpbGxDaXJjbGUoc3gsIHN5LCBNYXRoLm1heCgyLCB0cyAqIDAuMDQ1KSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU2lsdCBidWlsZHVwIHZpc3VhbGl6YXRpb24gKHNhbmR5LW9jaHJlIHNlZGltZW50IGVuY3JvYWNoaW5nIG9uIGNoYW5uZWwpXG4gICAgaWYgKHRpbGUuc2lsdCA+IDUpIHtcbiAgICAgIGNvbnN0IHJhdGlvID0gdGlsZS5zaWx0IC8gMTAwO1xuICAgICAgY29uc3Qgc2lsdENvbG9yID0gdGlsZS5ibG9ja2VkID8gMHhiNTdiM2MgOiAweGM5OTY1MjtcbiAgICAgIGNvbnN0IHNpbHRBbHBoYSA9IHRpbGUuYmxvY2tlZCA/IDAuOTYgOiAwLjI4ICsgcmF0aW8gKiAwLjYyO1xuICAgICAgY29uc3Qgc2lsdFJhZCA9IHdhdGVyVGhpY2sgKiAoMC4zNSArIHJhdGlvICogMC4zNSk7XG4gICAgICB3Zy5maWxsU3R5bGUoc2lsdENvbG9yLCBzaWx0QWxwaGEpO1xuICAgICAgd2cuZmlsbENpcmNsZShjeCwgY3ksIHNpbHRSYWQpO1xuXG4gICAgICBpZiAodGlsZS5zaWx0ID49IDM1ICYmICF0aWxlLmJsb2NrZWQpIHtcbiAgICAgICAgLy8gU21hbGwgc2lsdCB3YXJuaW5nIHByb2dyZXNzIGJhciBhdCB0b3Agb2YgY2VsbFxuICAgICAgICBjb25zdCBiYXJXID0gdHMgKiAwLjYyO1xuICAgICAgICBjb25zdCBiYXJIID0gTWF0aC5tYXgoNCwgdHMgKiAwLjA4KTtcbiAgICAgICAgY29uc3QgYnggPSBjeCAtIGJhclcgLyAyO1xuICAgICAgICBjb25zdCBieSA9IHkgKyB0cyAqIDAuMDk7XG4gICAgICAgIHdnLmZpbGxTdHlsZSgweDBmMWEzMCwgMC44NSk7XG4gICAgICAgIHdnLmZpbGxSZWN0KGJ4LCBieSwgYmFyVywgYmFySCk7XG4gICAgICAgIHdnLmZpbGxTdHlsZSh0aWxlLnNpbHQgPj0gNzUgPyAweGU3NmY1MSA6IDB4ZjRhMjYxLCAxKTtcbiAgICAgICAgd2cuZmlsbFJlY3QoYnggKyAxLCBieSArIDEsIChiYXJXIC0gMikgKiByYXRpbywgYmFySCAtIDIpO1xuICAgICAgfVxuXG4gICAgICBpZiAodGlsZS5ibG9ja2VkKSB7XG4gICAgICAgIC8vIENyaXNwIFggb2JzdHJ1Y3Rpb24gaW5kaWNhdG9yXG4gICAgICAgIHdnLmxpbmVTdHlsZSgyLjUsIDB4ZmZlNGM0LCAwLjk1KTtcbiAgICAgICAgY29uc3QgciA9IHRzICogMC4xNDtcbiAgICAgICAgd2cubGluZUJldHdlZW4oY3ggLSByLCBjeSAtIHIsIGN4ICsgciwgY3kgKyByKTtcbiAgICAgICAgd2cubGluZUJldHdlZW4oY3ggKyByLCBjeSAtIHIsIGN4IC0gciwgY3kgKyByKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBCcmFzcyBTbHVpY2UgR2F0ZSBtZWNoYW5pc21cbiAgICBpZiAodGlsZS5raW5kID09PSAnc2x1aWNlJykge1xuICAgICAgY29uc3QgZ2F0ZVcgPSB0cyAqIDAuNTY7XG4gICAgICBjb25zdCBnYXRlSCA9IHRzICogMC41NjtcbiAgICAgIHdnLmxpbmVTdHlsZSgyLjUsIDB4ZjJkMDZiLCAxKTtcbiAgICAgIHdnLnN0cm9rZVJvdW5kZWRSZWN0KGN4IC0gZ2F0ZVcgLyAyLCBjeSAtIGdhdGVIIC8gMiwgZ2F0ZVcsIGdhdGVILCA1KTtcblxuICAgICAgaWYgKHRpbGUuc2x1aWNlT3Blbikge1xuICAgICAgICAvLyBPcGVuIGJyYXNzIHdoZWVsIHJpbVxuICAgICAgICB3Zy5saW5lU3R5bGUoMiwgMHg1Y2UxZTYsIDAuOTUpO1xuICAgICAgICB3Zy5zdHJva2VDaXJjbGUoY3gsIGN5LCB0cyAqIDAuMTYpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gQ2xvc2VkIGhlYXZ5IGJyYXNzIGdhdGUgYmFyIGJsb2NraW5nIGZsb3dcbiAgICAgICAgd2cuZmlsbFN0eWxlKDB4OWE1YjFlLCAwLjk1KTtcbiAgICAgICAgd2cuZmlsbFJvdW5kZWRSZWN0KGN4IC0gdHMgKiAwLjIyLCBjeSAtIHRzICogMC4yMiwgdHMgKiAwLjQ0LCB0cyAqIDAuNDQsIDQpO1xuICAgICAgICB3Zy5saW5lU3R5bGUoMi41LCAweGY0YTI2MSwgMSk7XG4gICAgICAgIHdnLnN0cm9rZVJvdW5kZWRSZWN0KGN4IC0gdHMgKiAwLjIyLCBjeSAtIHRzICogMC4yMiwgdHMgKiAwLjQ0LCB0cyAqIDAuNDQsIDQpO1xuICAgICAgICB3Zy5saW5lQmV0d2VlbihjeCAtIHRzICogMC4xMiwgY3kgLSB0cyAqIDAuMTIsIGN4ICsgdHMgKiAwLjEyLCBjeSArIHRzICogMC4xMik7XG4gICAgICAgIHdnLmxpbmVCZXR3ZWVuKGN4ICsgdHMgKiAwLjEyLCBjeSAtIHRzICogMC4xMiwgY3ggLSB0cyAqIDAuMTIsIGN5ICsgdHMgKiAwLjEyKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEZXN0aW5hdGlvbkJhY2tpbmcoXG4gICAgZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHRpbGU6IEdyaWRUaWxlLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgdHM6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBib3JkZXJDb2wgPSB0aWxlLndhdGVyZWRcbiAgICAgID8gMHgyZWM0YjZcbiAgICAgIDogdGlsZS5ncmFjZVRpbWVyID4gMFxuICAgICAgPyAweGY0YTI2MVxuICAgICAgOiB0aWxlLmxvd1ByZXNzdXJlXG4gICAgICA/IDB4ZTc2ZjUxXG4gICAgICA6IDB4NDc1NTY5O1xuXG4gICAgZy5maWxsU3R5bGUodGlsZS53YXRlcmVkID8gMHgxNjM4NGQgOiAweDFhMjIzNiwgMC45NSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoeCArIDIsIHkgKyAyLCB0cyAtIDQsIHRzIC0gNCwgNik7XG4gICAgZy5saW5lU3R5bGUodGlsZS53YXRlcmVkID8gMi4yIDogMS41LCBib3JkZXJDb2wsIDAuOTIpO1xuICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QoeCArIDIsIHkgKyAyLCB0cyAtIDQsIHRzIC0gNCwgNik7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZURlc3RpbmF0aW9uVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5ncmlkW3JdW2NdO1xuICAgICAgICBjb25zdCBrZXkgPSBgJHtjfSwke3J9YDtcbiAgICAgICAgY29uc3Qgc3ByID0gdGhpcy50aWxlU3ByaXRlcy5nZXQoa2V5KTtcbiAgICAgICAgY29uc3QgYmFkZ2UgPSB0aGlzLnRpbGVCYWRnZXMuZ2V0KGtleSk7XG4gICAgICAgIGlmICghc3ByIHx8ICFiYWRnZSkgY29udGludWU7XG5cbiAgICAgICAgaWYgKHRpbGUud2F0ZXJlZCkge1xuICAgICAgICAgIHNwci5jbGVhclRpbnQoKTtcbiAgICAgICAgICBzcHIuc2V0QWxwaGEoMSk7XG4gICAgICAgIH0gZWxzZSBpZiAodGlsZS5raW5kID09PSAnZmFybScgJiYgdGlsZS55aWVsZFBlbmFsdHkgPiAwLjE1KSB7XG4gICAgICAgICAgc3ByLnNldFRpbnQoMHhkOWEwNWIpO1xuICAgICAgICAgIHNwci5zZXRBbHBoYSgwLjg4KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzcHIuc2V0VGludCgweDg4OTliMCk7XG4gICAgICAgICAgc3ByLnNldEFscGhhKDAuNzgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQmFkZ2UgbG9naWMgKEluc3RpdHV0aW9uIGxldmVsIC8gR3JhY2UgY291bnRkb3duIC8gWWllbGQgcGVuYWx0eSAvIExvdyBwcmVzc3VyZSlcbiAgICAgICAgaWYgKHRpbGUua2luZCA9PT0gJ2xpYnJhcnknIHx8IHRpbGUua2luZCA9PT0gJ29ic2VydmF0b3J5JyB8fCB0aWxlLmtpbmQgPT09ICdob3NwaXRhbCcpIHtcbiAgICAgICAgICBjb25zdCBpbnN0ID0gdGhpcy5zaW0uaW5zdGl0dXRpb25zW3RpbGUua2luZF07XG4gICAgICAgICAgaWYgKGluc3QuaW5HcmFjZSkge1xuICAgICAgICAgICAgYmFkZ2Uuc2V0VGV4dChgR1JBQ0UgJHtNYXRoLmNlaWwoaW5zdC5ncmFjZVJlbWFpbmluZyl9c2ApO1xuICAgICAgICAgICAgYmFkZ2Uuc2V0QmFja2dyb3VuZENvbG9yKCcjZjRhMjYxJyk7XG4gICAgICAgICAgICBiYWRnZS5zZXRDb2xvcignIzE0MjEzZCcpO1xuICAgICAgICAgICAgYmFkZ2Uuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGluc3QubGV2ZWwgPiAwKSB7XG4gICAgICAgICAgICBiYWRnZS5zZXRUZXh0KCdcdTI2MDUnLnJlcGVhdChpbnN0LmxldmVsKSk7XG4gICAgICAgICAgICBiYWRnZS5zZXRCYWNrZ3JvdW5kQ29sb3IoJyNkNGFmMzcnKTtcbiAgICAgICAgICAgIGJhZGdlLnNldENvbG9yKCcjMTQyMTNkJyk7XG4gICAgICAgICAgICBiYWRnZS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICAgIH0gZWxzZSBpZiAodGlsZS5sb3dQcmVzc3VyZSkge1xuICAgICAgICAgICAgYmFkZ2Uuc2V0VGV4dCgnUkFUSU9OJyk7XG4gICAgICAgICAgICBiYWRnZS5zZXRCYWNrZ3JvdW5kQ29sb3IoJyNlNzZmNTEnKTtcbiAgICAgICAgICAgIGJhZGdlLnNldENvbG9yKCcjZmZmZmZmJyk7XG4gICAgICAgICAgICBiYWRnZS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBiYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodGlsZS5raW5kID09PSAnZmFybScpIHtcbiAgICAgICAgICBpZiAodGlsZS55aWVsZFBlbmFsdHkgPiAwLjIpIHtcbiAgICAgICAgICAgIGJhZGdlLnNldFRleHQoYERSWSAtJHtNYXRoLnJvdW5kKHRpbGUueWllbGRQZW5hbHR5ICogNTUpfSVgKTtcbiAgICAgICAgICAgIGJhZGdlLnNldEJhY2tncm91bmRDb2xvcignI2U3NmY1MScpO1xuICAgICAgICAgICAgYmFkZ2Uuc2V0Q29sb3IoJyNmZmZmZmYnKTtcbiAgICAgICAgICAgIGJhZGdlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgICAgfSBlbHNlIGlmICh0aWxlLmxvd1ByZXNzdXJlKSB7XG4gICAgICAgICAgICBiYWRnZS5zZXRUZXh0KCdMT1cgRkxPVycpO1xuICAgICAgICAgICAgYmFkZ2Uuc2V0QmFja2dyb3VuZENvbG9yKCcjZjRhMjYxJyk7XG4gICAgICAgICAgICBiYWRnZS5zZXRDb2xvcignIzE0MjEzZCcpO1xuICAgICAgICAgICAgYmFkZ2Uuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYmFkZ2Uuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHRpbGUua2luZCA9PT0gJ2NpdHknKSB7XG4gICAgICAgICAgaWYgKCF0aWxlLndhdGVyZWQgJiYgdGlsZS5ncmFjZVRpbWVyID4gMCkge1xuICAgICAgICAgICAgYmFkZ2Uuc2V0VGV4dChgR1JBQ0UgJHtNYXRoLmNlaWwodGlsZS5ncmFjZVRpbWVyKX1zYCk7XG4gICAgICAgICAgICBiYWRnZS5zZXRCYWNrZ3JvdW5kQ29sb3IoJyNmNGEyNjEnKTtcbiAgICAgICAgICAgIGJhZGdlLnNldENvbG9yKCcjMTQyMTNkJyk7XG4gICAgICAgICAgICBiYWRnZS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICAgIH0gZWxzZSBpZiAodGlsZS5sb3dQcmVzc3VyZSkge1xuICAgICAgICAgICAgYmFkZ2Uuc2V0VGV4dCgnTE9XIEZMT1cnKTtcbiAgICAgICAgICAgIGJhZGdlLnNldEJhY2tncm91bmRDb2xvcignI2U3NmY1MScpO1xuICAgICAgICAgICAgYmFkZ2Uuc2V0Q29sb3IoJyNmZmZmZmYnKTtcbiAgICAgICAgICAgIGJhZGdlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGJhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2hpcFNwcml0ZXMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgY29uc3Qgc2hpcFNjYWxlID0gKHRoaXMudGlsZVNpemUgKiAwLjcyKSAvIDI1NjtcblxuICAgIGZvciAoY29uc3Qgc2hpcCBvZiB0aGlzLnNpbS5zaGlwcykge1xuICAgICAgYWN0aXZlSWRzLmFkZChzaGlwLmlkKTtcbiAgICAgIGxldCBzcHIgPSB0aGlzLnNoaXBTcHJpdGVzLmdldChzaGlwLmlkKTtcbiAgICAgIGlmICghc3ByKSB7XG4gICAgICAgIHNwciA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdkcmVkZ2Vfc2hpcCcpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoNik7XG4gICAgICAgIHRoaXMuc2hpcFNwcml0ZXMuc2V0KHNoaXAuaWQsIHNwcik7XG4gICAgICB9XG4gICAgICBjb25zdCBweCA9IHRoaXMub3JpZ2luWCArIHNoaXAueCAqIHRoaXMudGlsZVNpemUgKyB0aGlzLnRpbGVTaXplIC8gMjtcbiAgICAgIGNvbnN0IHB5ID0gdGhpcy5vcmlnaW5ZICsgc2hpcC55ICogdGhpcy50aWxlU2l6ZSArIHRoaXMudGlsZVNpemUgLyAyO1xuICAgICAgc3ByLnNldFBvc2l0aW9uKHB4LCBweSkuc2V0U2NhbGUoc2hpcFNjYWxlKS5zZXRSb3RhdGlvbihzaGlwLmFuZ2xlKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByXSBvZiB0aGlzLnNoaXBTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBzcHIuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnNoaXBTcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3T3ZlcmxheXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLm92ZXJsYXlHZng7XG4gICAgZy5jbGVhcigpO1xuICAgIGNvbnN0IHRzID0gdGhpcy50aWxlU2l6ZTtcblxuICAgIC8vIEhvdmVyIGhpZ2hsaWdodFxuICAgIGlmIChcbiAgICAgIHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICAhdGhpcy5zaW0ucGF1c2VkQnlNb2RhbCAmJlxuICAgICAgdGhpcy5ob3ZlckNvbCA+PSAwICYmXG4gICAgICB0aGlzLmhvdmVyUm93ID49IDBcbiAgICApIHtcbiAgICAgIGNvbnN0IHQgPSB0aGlzLnNpbS5ncmlkW3RoaXMuaG92ZXJSb3ddW3RoaXMuaG92ZXJDb2xdO1xuICAgICAgaWYgKHQua2luZCAhPT0gJ2VtcHR5JyAmJiB0LmtpbmQgIT09ICdyaXZlcicgJiYgdC5raW5kICE9PSAnaW50YWtlJykge1xuICAgICAgICBjb25zdCB4ID0gdGhpcy5vcmlnaW5YICsgdGhpcy5ob3ZlckNvbCAqIHRzO1xuICAgICAgICBjb25zdCB5ID0gdGhpcy5vcmlnaW5ZICsgdGhpcy5ob3ZlclJvdyAqIHRzO1xuICAgICAgICBjb25zdCBjb2xvciA9XG4gICAgICAgICAgdGhpcy5zaW0udG9vbCA9PT0gJ2RyZWRnZSdcbiAgICAgICAgICAgID8gMHg1Y2UxZTZcbiAgICAgICAgICAgIDogdGhpcy5zaW0udG9vbCA9PT0gJ3JlaW5mb3JjZSdcbiAgICAgICAgICAgID8gMHhmMmQwNmJcbiAgICAgICAgICAgIDogMHhmZmZmZmY7XG4gICAgICAgIGcubGluZVN0eWxlKDIuNSwgY29sb3IsIDAuODUpO1xuICAgICAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHggKyAyLCB5ICsgMiwgdHMgLSA0LCB0cyAtIDQsIDYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFB1bHNpbmcgdHV0b3JpYWwgdGFyZ2V0IGhpZ2hsaWdodFxuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLnNpbS50dXRvcmlhbEFjdGl2ZSAmJiAhdGhpcy5zaW0ucGF1c2VkQnlNb2RhbCkge1xuICAgICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3RoaXMuc2ltLnR1dG9yaWFsU3RlcF07XG4gICAgICBpZiAoc3RlcD8uaGlnaGxpZ2h0VGlsZSkge1xuICAgICAgICBjb25zdCB7IGNvbCwgcm93IH0gPSBzdGVwLmhpZ2hsaWdodFRpbGU7XG4gICAgICAgIGNvbnN0IGN4ID0gdGhpcy5jZWxsQ2VudGVyWChjb2wpO1xuICAgICAgICBjb25zdCBjeSA9IHRoaXMuY2VsbENlbnRlclkocm93KTtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNS4yKTtcbiAgICAgICAgY29uc3QgcmFkID0gdHMgKiAoMC40NCArIHB1bHNlICogMC4xMik7XG4gICAgICAgIGcubGluZVN0eWxlKDMuNSwgMHhmMmQwNmIsIDAuNzUgKyBwdWxzZSAqIDAuMjUpO1xuICAgICAgICBnLnN0cm9rZUNpcmNsZShjeCwgY3ksIHJhZCk7XG4gICAgICAgIGcubGluZVN0eWxlKDIsIDB4NWNlMWU2LCAwLjY1KTtcbiAgICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdChcbiAgICAgICAgICB0aGlzLm9yaWdpblggKyBjb2wgKiB0cyArIDIsXG4gICAgICAgICAgdGhpcy5vcmlnaW5ZICsgcm93ICogdHMgKyAyLFxuICAgICAgICAgIHRzIC0gNCxcbiAgICAgICAgICB0cyAtIDQsXG4gICAgICAgICAgOFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRhcCBwdWxzZSByaW5nc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnB1bHNlUmluZ3MubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHByID0gdGhpcy5wdWxzZVJpbmdzW2ldO1xuICAgICAgcHIuYWdlICs9IGR0O1xuICAgICAgY29uc3QgcCA9IHByLmFnZSAvIDAuNDI7XG4gICAgICBpZiAocCA+PSAxKSB7XG4gICAgICAgIHRoaXMucHVsc2VSaW5ncy5zcGxpY2UoaSwgMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBjeCA9IHRoaXMuY2VsbENlbnRlclgocHIuY29sKTtcbiAgICAgICAgY29uc3QgY3kgPSB0aGlzLmNlbGxDZW50ZXJZKHByLnJvdyk7XG4gICAgICAgIGcubGluZVN0eWxlKDMgKiAoMSAtIHApLCBwci5jb2xvciwgMSAtIHApO1xuICAgICAgICBnLnN0cm9rZUNpcmNsZShjeCwgY3ksIHRzICogKDAuMjUgKyBwICogMC40KSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgQ2FuYWxTaGFwZSwgRGlyZWN0aW9uLCBFZHVQb3B1cERhdGEsIEdyaWRUaWxlLCBUdXRvcmlhbFN0ZXAgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEdSSURfQ09MUyA9IDk7XG5leHBvcnQgY29uc3QgR1JJRF9ST1dTID0gNztcblxuZXhwb3J0IGNvbnN0IERSRURHRV9DT1NUX0JBU0UgPSAxNTtcbmV4cG9ydCBjb25zdCBEUkVER0VfQ09TVF9XSVRIX1NISVAgPSAxMDtcbmV4cG9ydCBjb25zdCBSRUlORk9SQ0VfQ09TVCA9IDQwO1xuZXhwb3J0IGNvbnN0IFNISVBfQ09TVFMgPSBbNjUsIDExMCwgMTYwXTtcblxuZXhwb3J0IGNvbnN0IEVORE9XX0NPU1RTOiBSZWNvcmQ8J2xpYnJhcnknIHwgJ29ic2VydmF0b3J5JyB8ICdob3NwaXRhbCcsIG51bWJlcltdPiA9IHtcbiAgbGlicmFyeTogWzM1LCA2NSwgMTAwXSxcbiAgb2JzZXJ2YXRvcnk6IFs0NSwgNzUsIDExNV0sXG4gIGhvc3BpdGFsOiBbNDUsIDc1LCAxMTVdLFxufTtcblxuZXhwb3J0IGNvbnN0IE5PUk1BTF9GTE9XX0NBUEFDSVRZID0gMjQ7XG5leHBvcnQgY29uc3QgRFJPVUdIVF9GTE9XX0NBUEFDSVRZID0gMTI7XG5leHBvcnQgY29uc3QgREVTVElOQVRJT05fRkxPV19ERU1BTkQgPSAyOyAvLyAxMCBkZXN0aW5hdGlvbnMgKiAyID0gMjAgbm9ybWFsIGRlbWFuZDsgZHJvdWdodCA9IDEyICg2IGRlc3RpbmF0aW9ucyBtYXghKVxuXG5jb25zdCBCQVNFX1BPUlRTOiBSZWNvcmQ8Q2FuYWxTaGFwZSwgRGlyZWN0aW9uW10+ID0ge1xuICBzdHJhaWdodDogWydOJywgJ1MnXSxcbiAgZWxib3c6IFsnTicsICdFJ10sXG4gIHRlZTogWydXJywgJ04nLCAnRSddLFxuICBjcm9zczogWydOJywgJ0UnLCAnUycsICdXJ10sXG59O1xuXG5jb25zdCBESVJfT1JERVI6IERpcmVjdGlvbltdID0gWydOJywgJ0UnLCAnUycsICdXJ107XG5cbmV4cG9ydCBmdW5jdGlvbiByb3RhdGVEaXIoZGlyOiBEaXJlY3Rpb24sIHN0ZXBzOiBudW1iZXIpOiBEaXJlY3Rpb24ge1xuICBjb25zdCBpZHggPSBESVJfT1JERVIuaW5kZXhPZihkaXIpO1xuICByZXR1cm4gRElSX09SREVSWyhpZHggKyAoKHN0ZXBzICUgNCkgKyA0KSkgJSA0XTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9wcG9zaXRlRGlyKGRpcjogRGlyZWN0aW9uKTogRGlyZWN0aW9uIHtcbiAgcmV0dXJuIHJvdGF0ZURpcihkaXIsIDIpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0VGlsZVBvcnRzKHRpbGU6IEdyaWRUaWxlKTogRGlyZWN0aW9uW10ge1xuICBpZiAodGlsZS5raW5kID09PSAnaW50YWtlJykgcmV0dXJuIFsnRSddO1xuICBpZiAodGlsZS5raW5kID09PSAnc2x1aWNlJykge1xuICAgIGlmICghdGlsZS5zbHVpY2VPcGVuKSByZXR1cm4gW107XG4gICAgY29uc3QgYmFzZSA9IEJBU0VfUE9SVFMuc3RyYWlnaHQ7XG4gICAgcmV0dXJuIGJhc2UubWFwKChkKSA9PiByb3RhdGVEaXIoZCwgdGlsZS5yb3RhdGlvbikpO1xuICB9XG4gIGlmICh0aWxlLmtpbmQgPT09ICdjYW5hbCcgJiYgdGlsZS5zaGFwZSkge1xuICAgIGlmICh0aWxlLmJsb2NrZWQpIHJldHVybiBbXTtcbiAgICByZXR1cm4gQkFTRV9QT1JUU1t0aWxlLnNoYXBlXS5tYXAoKGQpID0+IHJvdGF0ZURpcihkLCB0aWxlLnJvdGF0aW9uKSk7XG4gIH1cbiAgaWYgKFxuICAgIHRpbGUua2luZCA9PT0gJ2Zhcm0nIHx8XG4gICAgdGlsZS5raW5kID09PSAnY2l0eScgfHxcbiAgICB0aWxlLmtpbmQgPT09ICdsaWJyYXJ5JyB8fFxuICAgIHRpbGUua2luZCA9PT0gJ29ic2VydmF0b3J5JyB8fFxuICAgIHRpbGUua2luZCA9PT0gJ2hvc3BpdGFsJ1xuICApIHtcbiAgICByZXR1cm4gWydOJywgJ0UnLCAnUycsICdXJ107XG4gIH1cbiAgcmV0dXJuIFtdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0VmlzdWFsUG9ydHModGlsZTogR3JpZFRpbGUpOiBEaXJlY3Rpb25bXSB7XG4gIGlmICh0aWxlLmtpbmQgPT09ICdpbnRha2UnKSByZXR1cm4gWydFJ107XG4gIGlmICh0aWxlLmtpbmQgPT09ICdzbHVpY2UnKSB7XG4gICAgcmV0dXJuIEJBU0VfUE9SVFMuc3RyYWlnaHQubWFwKChkKSA9PiByb3RhdGVEaXIoZCwgdGlsZS5yb3RhdGlvbikpO1xuICB9XG4gIGlmICh0aWxlLmtpbmQgPT09ICdjYW5hbCcgJiYgdGlsZS5zaGFwZSkge1xuICAgIHJldHVybiBCQVNFX1BPUlRTW3RpbGUuc2hhcGVdLm1hcCgoZCkgPT4gcm90YXRlRGlyKGQsIHRpbGUucm90YXRpb24pKTtcbiAgfVxuICByZXR1cm4gW107XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0Rlc3RpbmF0aW9uVGlsZSh0aWxlOiBHcmlkVGlsZSk6IGJvb2xlYW4ge1xuICByZXR1cm4gKFxuICAgIHRpbGUua2luZCA9PT0gJ2Zhcm0nIHx8XG4gICAgdGlsZS5raW5kID09PSAnY2l0eScgfHxcbiAgICB0aWxlLmtpbmQgPT09ICdsaWJyYXJ5JyB8fFxuICAgIHRpbGUua2luZCA9PT0gJ29ic2VydmF0b3J5JyB8fFxuICAgIHRpbGUua2luZCA9PT0gJ2hvc3BpdGFsJ1xuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbEdyaWQoKTogR3JpZFRpbGVbXVtdIHtcbiAgY29uc3QgZ3JpZDogR3JpZFRpbGVbXVtdID0gW107XG5cbiAgZm9yIChsZXQgcm93ID0gMDsgcm93IDwgR1JJRF9ST1dTOyByb3crKykge1xuICAgIGNvbnN0IHJvd0FycjogR3JpZFRpbGVbXSA9IFtdO1xuICAgIGZvciAobGV0IGNvbCA9IDA7IGNvbCA8IEdSSURfQ09MUzsgY29sKyspIHtcbiAgICAgIHJvd0Fyci5wdXNoKHtcbiAgICAgICAgY29sLFxuICAgICAgICByb3csXG4gICAgICAgIGtpbmQ6IGNvbCA9PT0gMCA/ICdyaXZlcicgOiAnZW1wdHknLFxuICAgICAgICByb3RhdGlvbjogMCxcbiAgICAgICAgc2x1aWNlT3BlbjogdHJ1ZSxcbiAgICAgICAgcmVpbmZvcmNlZDogZmFsc2UsXG4gICAgICAgIHNpbHQ6IDAsXG4gICAgICAgIGJsb2NrZWQ6IGZhbHNlLFxuICAgICAgICB3YXRlcmVkOiBjb2wgPT09IDAsXG4gICAgICAgIGxvd1ByZXNzdXJlOiBmYWxzZSxcbiAgICAgICAgZmxvd0Rpc3Q6IGNvbCA9PT0gMCA/IDAgOiA5OTksXG4gICAgICAgIHlpZWxkUGVuYWx0eTogMCxcbiAgICAgICAgZ3JhY2VUaW1lcjogMCxcbiAgICAgICAgaGFkV2F0ZXI6IGZhbHNlLFxuICAgICAgICBsYWJlbDogY29sID09PSAwID8gJ1RpZ3JpcyBSaXZlcicgOiAnJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBncmlkLnB1c2gocm93QXJyKTtcbiAgfVxuXG4gIGNvbnN0IHNldCA9IChcbiAgICBjb2w6IG51bWJlcixcbiAgICByb3c6IG51bWJlcixcbiAgICBwYXRjaDogUGFydGlhbDxHcmlkVGlsZT5cbiAgKSA9PiB7XG4gICAgT2JqZWN0LmFzc2lnbihncmlkW3Jvd11bY29sXSwgcGF0Y2gpO1xuICB9O1xuXG4gIC8vIFJpdmVyIEludGFrZXMgYWxvbmcgdGhlIFRpZ3JpcyAoQ29sIDApXG4gIHNldCgwLCAxLCB7IGtpbmQ6ICdpbnRha2UnLCBsYWJlbDogJ05vcnRoIFRpZ3JpcyBJbnRha2UnLCB3YXRlcmVkOiB0cnVlLCBmbG93RGlzdDogMCB9KTtcbiAgc2V0KDAsIDUsIHsga2luZDogJ2ludGFrZScsIGxhYmVsOiAnU291dGggVGlncmlzIEludGFrZScsIHdhdGVyZWQ6IHRydWUsIGZsb3dEaXN0OiAwIH0pO1xuXG4gIC8vIEFncmljdWx0dXJhbCBGaWVsZHMgKDQpXG4gIHNldCgzLCAwLCB7IGtpbmQ6ICdmYXJtJywgbGFiZWw6ICdOb3J0aC1XZXN0IEJhcmxleSBGaWVsZCcgfSk7XG4gIHNldCg2LCAwLCB7IGtpbmQ6ICdmYXJtJywgbGFiZWw6ICdOb3J0aC1FYXN0IERhdGUgR3JvdmUnIH0pO1xuICBzZXQoMywgNiwgeyBraW5kOiAnZmFybScsIGxhYmVsOiAnU291dGgtV2VzdCBXaGVhdCBGaWVsZCcgfSk7XG4gIHNldCg2LCA2LCB7IGtpbmQ6ICdmYXJtJywgbGFiZWw6ICdTb3V0aC1FYXN0IE9yY2hhcmQnIH0pO1xuXG4gIC8vIENpdHkgU2VjdG9ycyAoMylcbiAgc2V0KDQsIDIsIHsga2luZDogJ2NpdHknLCBsYWJlbDogJ0FsLU1hbnN1ciBRdWFydGVyJyB9KTtcbiAgc2V0KDQsIDQsIHsga2luZDogJ2NpdHknLCBsYWJlbDogJ0thcmtoIE1hcmtldCBRdWFydGVyJyB9KTtcbiAgc2V0KDcsIDQsIHsga2luZDogJ2NpdHknLCBsYWJlbDogJ1J1c2FmYSBRdWFydGVyJyB9KTtcblxuICAvLyBIb3VzZSBvZiBXaXNkb20gSW5zdGl0dXRpb25zICgzKVxuICBzZXQoOCwgMSwgeyBraW5kOiAnbGlicmFyeScsIGxhYmVsOiAnR3JhbmQgTGlicmFyeScgfSk7XG4gIHNldCg4LCAzLCB7IGtpbmQ6ICdvYnNlcnZhdG9yeScsIGxhYmVsOiAnQmFnaGRhZCBPYnNlcnZhdG9yeScgfSk7XG4gIHNldCg4LCA1LCB7IGtpbmQ6ICdob3NwaXRhbCcsIGxhYmVsOiAnQmltYXJpc3RhbiBIb3NwaXRhbCcgfSk7XG5cbiAgLy8gTm9ydGggVHJ1bmsgKFJvdyAxKTogKDEsMSkgc3RhcnRzIHJvdGF0ZWQgTi1TICgwKSBmb3IgVHV0b3JpYWwgU3RlcCAxISBTb2x2ZWQgPSAxIChFLVcpXG4gIHNldCgxLCAxLCB7IGtpbmQ6ICdjYW5hbCcsIHNoYXBlOiAnc3RyYWlnaHQnLCByb3RhdGlvbjogMCwgbGFiZWw6ICdOb3J0aCBJbnRha2UgQ2FuYWwnIH0pO1xuICBzZXQoMiwgMSwgeyBraW5kOiAnc2x1aWNlJywgc2hhcGU6ICdzdHJhaWdodCcsIHJvdGF0aW9uOiAxLCBzbHVpY2VPcGVuOiB0cnVlLCBsYWJlbDogJ05vcnRoIFNsdWljZSBHYXRlJyB9KTtcbiAgc2V0KDMsIDEsIHsga2luZDogJ2NhbmFsJywgc2hhcGU6ICdjcm9zcycsIHJvdGF0aW9uOiAwLCBsYWJlbDogJ1dlc3QgQ3Jvc3Nyb2FkcyBDYW5hbCcgfSk7XG4gIHNldCg0LCAxLCB7IGtpbmQ6ICdjYW5hbCcsIHNoYXBlOiAnc3RyYWlnaHQnLCByb3RhdGlvbjogMSwgbGFiZWw6ICdOb3J0aCBDYW5hbCcgfSk7XG4gIC8vIFRlZSBiYXNlIGlzIFctTi1FLiBSb3RhdGVkIDIgPSBFLVMtVyAoY29ubmVjdHMgVywgRSwgUylcbiAgc2V0KDUsIDEsIHsga2luZDogJ2NhbmFsJywgc2hhcGU6ICd0ZWUnLCByb3RhdGlvbjogMiwgbGFiZWw6ICdDZW50cmFsIE5vcnRoIEp1bmN0aW9uJyB9KTtcbiAgLy8gVGVlIGJhc2UgaXMgVy1OLUUuIFJvdGF0ZWQgMCA9IFctTi1FIChjb25uZWN0cyBXLCBOIHRvIEZhcm0sIEUpXG4gIHNldCg2LCAxLCB7IGtpbmQ6ICdjYW5hbCcsIHNoYXBlOiAndGVlJywgcm90YXRpb246IDAsIGxhYmVsOiAnRGF0ZSBHcm92ZSBKdW5jdGlvbicgfSk7XG4gIC8vIFN0YXJ0cyByb3RhdGVkIE4tUyAoMCkgZm9yIFR1dG9yaWFsIFN0ZXAgMiEgU29sdmVkID0gMSAoRS1XKVxuICBzZXQoNywgMSwgeyBraW5kOiAnY2FuYWwnLCBzaGFwZTogJ3N0cmFpZ2h0Jywgcm90YXRpb246IDAsIGxhYmVsOiAnTGlicmFyeSBBcXVlZHVjdCcgfSk7XG5cbiAgLy8gU291dGggVHJ1bmsgKFJvdyA1KTogKDEsNSkgc3RhcnRzIHJvdGF0ZWQgTi1TICgwKSBzbyBwbGF5ZXIgZXhwYW5kcyBzb3V0aCBhZnRlciB0dXRvcmlhbFxuICBzZXQoMSwgNSwgeyBraW5kOiAnY2FuYWwnLCBzaGFwZTogJ3N0cmFpZ2h0Jywgcm90YXRpb246IDAsIGxhYmVsOiAnU291dGggSW50YWtlIENhbmFsJyB9KTtcbiAgc2V0KDIsIDUsIHsga2luZDogJ3NsdWljZScsIHNoYXBlOiAnc3RyYWlnaHQnLCByb3RhdGlvbjogMSwgc2x1aWNlT3BlbjogdHJ1ZSwgbGFiZWw6ICdTb3V0aCBTbHVpY2UgR2F0ZScgfSk7XG4gIHNldCgzLCA1LCB7IGtpbmQ6ICdjYW5hbCcsIHNoYXBlOiAnY3Jvc3MnLCByb3RhdGlvbjogMCwgbGFiZWw6ICdTb3V0aC1XZXN0IENyb3Nzcm9hZHMnIH0pO1xuICBzZXQoNCwgNSwgeyBraW5kOiAnY2FuYWwnLCBzaGFwZTogJ3N0cmFpZ2h0Jywgcm90YXRpb246IDEsIGxhYmVsOiAnU291dGggQ2FuYWwnIH0pO1xuICAvLyBUZWUgYmFzZSBXLU4tRSAocm90IDAgY29ubmVjdHMgVywgTiwgRSlcbiAgc2V0KDUsIDUsIHsga2luZDogJ2NhbmFsJywgc2hhcGU6ICd0ZWUnLCByb3RhdGlvbjogMCwgbGFiZWw6ICdDZW50cmFsIFNvdXRoIEp1bmN0aW9uJyB9KTtcbiAgLy8gVGVlIHJvdCAyID0gRS1TLVcgKGNvbm5lY3RzIFcsIFMgdG8gRmFybSwgRSlcbiAgc2V0KDYsIDUsIHsga2luZDogJ2NhbmFsJywgc2hhcGU6ICd0ZWUnLCByb3RhdGlvbjogMiwgbGFiZWw6ICdPcmNoYXJkIEp1bmN0aW9uJyB9KTtcbiAgc2V0KDcsIDUsIHsga2luZDogJ2NhbmFsJywgc2hhcGU6ICdzdHJhaWdodCcsIHJvdGF0aW9uOiAxLCBsYWJlbDogJ0hvc3BpdGFsIEFxdWVkdWN0JyB9KTtcblxuICAvLyBDaXR5IENvbm5lY3RvcnMgKFJvdyAyICYgNClcbiAgLy8gRWxib3cgYmFzZSBpcyBOLUUgKHJvdCAwIGNvbm5lY3RzIE4gYW5kIEUpXG4gIHNldCgzLCAyLCB7IGtpbmQ6ICdjYW5hbCcsIHNoYXBlOiAnZWxib3cnLCByb3RhdGlvbjogMCwgbGFiZWw6ICdBbC1NYW5zdXIgRmVlZGVyJyB9KTtcbiAgLy8gRWxib3cgcm90IDEgPSBFLVMgKGNvbm5lY3RzIFMgYW5kIEUpXG4gIHNldCgzLCA0LCB7IGtpbmQ6ICdjYW5hbCcsIHNoYXBlOiAnZWxib3cnLCByb3RhdGlvbjogMSwgbGFiZWw6ICdLYXJraCBGZWVkZXInIH0pO1xuXG4gIC8vIENlbnRyYWwgU3BpbmUgKENvbCA1ICYgUm93IDMpXG4gIHNldCg1LCAyLCB7IGtpbmQ6ICdjYW5hbCcsIHNoYXBlOiAnc3RyYWlnaHQnLCByb3RhdGlvbjogMCwgbGFiZWw6ICdOb3J0aCBTcGluZSBDYW5hbCcgfSk7XG4gIHNldCg1LCA0LCB7IGtpbmQ6ICdjYW5hbCcsIHNoYXBlOiAnc3RyYWlnaHQnLCByb3RhdGlvbjogMCwgbGFiZWw6ICdTb3V0aCBTcGluZSBDYW5hbCcgfSk7XG4gIC8vIFRlZSByb3QgMSA9IE4tRS1TIChjb25uZWN0cyBOLCBFLCBTKVxuICBzZXQoNSwgMywgeyBraW5kOiAnY2FuYWwnLCBzaGFwZTogJ3RlZScsIHJvdGF0aW9uOiAxLCBsYWJlbDogJ0JhZ2hkYWQgU3BpbmUgSnVuY3Rpb24nIH0pO1xuICBzZXQoNiwgMywgeyBraW5kOiAnc2x1aWNlJywgc2hhcGU6ICdzdHJhaWdodCcsIHJvdGF0aW9uOiAxLCBzbHVpY2VPcGVuOiB0cnVlLCBsYWJlbDogJ09ic2VydmF0b3J5IFNsdWljZSBHYXRlJyB9KTtcbiAgLy8gVGVlIHJvdCAyID0gRS1TLVcgKGNvbm5lY3RzIFcsIEUgdG8gT2JzZXJ2YXRvcnksIFMgdG8gUnVzYWZhIENpdHkpXG4gIHNldCg3LCAzLCB7IGtpbmQ6ICdjYW5hbCcsIHNoYXBlOiAndGVlJywgcm90YXRpb246IDIsIGxhYmVsOiAnRWFzdCBRdWFydGVyIEp1bmN0aW9uJyB9KTtcblxuICByZXR1cm4gZ3JpZDtcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIGluZGV4OiAwLFxuICAgIHRpdGxlOiAnUm91dGUgdGhlIFRpZ3JpcyBSaXZlcicsXG4gICAgZGVzYzogJ1RhcCB0aGUgZ2xvd2luZyBjYW5hbCB0aWxlIG5leHQgdG8gdGhlIE5vcnRoIEludGFrZSB0byByb3RhdGUgaXQgYW5kIHNlbmQgdHVycXVvaXNlIHdhdGVyIHRvIHRoZSBiYXJsZXkgZmllbGQgYW5kIEFsLU1hbnN1ciBRdWFydGVyIScsXG4gICAgaGlnaGxpZ2h0VGlsZTogeyBjb2w6IDEsIHJvdzogMSB9LFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDEsXG4gICAgdGl0bGU6ICdDb25uZWN0IHRoZSBHcmFuZCBMaWJyYXJ5JyxcbiAgICBkZXNjOiAnR3JlYXQhIFdhdGVyZWQgZmllbGRzIGNvbGxlY3QgYWdyaWN1bHR1cmFsIHRheCByZXZlbnVlIChEaW5hcnMpLiBOb3cgdGFwIHRoZSBnbG93aW5nIExpYnJhcnkgQXF1ZWR1Y3QgdGlsZSB0byBicmluZyB3YXRlciB0byB0aGUgR3JhbmQgTGlicmFyeS4nLFxuICAgIGhpZ2hsaWdodFRpbGU6IHsgY29sOiA3LCByb3c6IDEgfSxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAyLFxuICAgIHRpdGxlOiAnRW5kb3cgdGhlIEhvdXNlIG9mIFdpc2RvbScsXG4gICAgZGVzYzogJ1NjaG9sYXJzIG5lZWQgYm90aCB3YXRlciBhbmQgZnVuZGluZyEgVGFwIFwiTGlicmFyeSBMdi4wIFx1MjAxNCBGdW5kIDM1Z1wiIGF0IHRoZSBib3R0b20gcmlnaHQgdG8gZW5kb3cgdGhlIHRyYW5zbGF0aW9uIG1vdmVtZW50IGFuZCBlYXJuIFdpc2RvbS4nLFxuICAgIGhpZ2hsaWdodEJ1dHRvbklkOiAnZW5kb3ctbGlicmFyeScsXG4gIH0sXG4gIHtcbiAgICBpbmRleDogMyxcbiAgICB0aXRsZTogJ0V4cGFuZCAmIEdvdmVybiBCYWdoZGFkIScsXG4gICAgZGVzYzogJ1lvdSBhcmUgcmVhZHksIENoaWVmIFZpemllciEgQ29ubmVjdCB0aGUgU291dGggVGlncmlzIEludGFrZSwgd2F0Y2ggZm9yIHJpdmVyIHNpbHQgYnVpbGR1cCwgYW5kIHJhaXNlIFdpc2RvbSB0byAxMDAlIHRvIGFjaGlldmUgQmFnaGRhZFxcJ3MgR29sZGVuIEFnZS4nLFxuICAgIGhpZ2hsaWdodFRpbGU6IHsgY29sOiAxLCByb3c6IDUgfSxcbiAgICByZXF1aXJlc0NvbnRpbnVlOiB0cnVlLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEVEVV9QT1BVUFM6IFJlY29yZDxzdHJpbmcsIEVkdVBvcHVwRGF0YT4gPSB7XG4gIHNpbHQ6IHtcbiAgICBpZDogJ3NpbHQnLFxuICAgIGtpY2tlcjogJ05ldyBTeXN0ZW0gXHUyMDIyIENhbmFsIE1haW50ZW5hbmNlJyxcbiAgICB0aXRsZTogJ1JpdmVyIFNpbHQgJiBEcmVkZ2luZyBDcmV3cycsXG4gICAgYm9keTogJ1RoZSBUaWdyaXMgYW5kIEV1cGhyYXRlcyByaXZlcnMgY2FycnkgZmVydGlsZSBtdWQgY2FsbGVkIHNpbHQuIE92ZXIgdGltZSwgc2lsdCBzZXR0bGVzIGluc2lkZSBlYXJ0aGVuIGNhbmFscyBhbmQgY2FuIGJsb2NrIHdhdGVyIGZsb3chIElmIGEgY2FuYWwgYmxvY2tzLCBjb25uZWN0ZWQgc2Nob2xhcnMgZW50ZXIgYSBzaG9ydCBHcmFjZSBQZXJpb2QgYmVmb3JlIHBlbmFsdGllcyBhcHBseS4gU2VsZWN0IFwiRHJlZGdlIFNpbHRcIiAob3IgdGFwIGEgYmxvY2tlZCBjYW5hbCBkaXJlY3RseSkgdG8gc2VuZCBhIERyZWRnaW5nIENyZXcuJyxcbiAgICB2b2NhYjogJzxzdHJvbmc+U2lsdDo8L3N0cm9uZz4gRmluZSBzYW5kIGFuZCBzb2lsIGNhcnJpZWQgYnkgZmxvd2luZyByaXZlcnMuIDxzdHJvbmc+RHJlZGdpbmc6PC9zdHJvbmc+IFNjb29waW5nIHNlZGltZW50IG91dCBvZiBhIHdhdGVyd2F5IHNvIHdhdGVyIGNhbiBmbG93IGZyZWVseSBhZ2Fpbi4nLFxuICB9LFxuICB1cGdyYWRlczoge1xuICAgIGlkOiAndXBncmFkZXMnLFxuICAgIGtpY2tlcjogJ1JlYWwtV29ybGQgRW5naW5lZXJpbmcgXHUyMDIyIFN1cnBsdXMgSW52ZXN0bWVudCcsXG4gICAgdGl0bGU6ICdTdG9uZSBDaGFubmVscyAmIERyZWRnaW5nIFNoaXBzJyxcbiAgICBib2R5OiAnWW91ciBhZ3JpY3VsdHVyYWwgdGF4ZXMgaGF2ZSBidWlsdCBhIGhlYWx0aHkgc3VycGx1cyEgSnVzdCBsaWtlIEFiYmFzaWQgY2l2aWwgZW5naW5lZXJzLCB5b3UgY2FuIGludmVzdCBzdXJwbHVzIERpbmFycyBpbnRvIFJlaW5mb3JjZWQgU3RvbmUgQ2hhbm5lbHMgKHdoaWNoIGN1dCBzaWx0IGJ1aWxkdXAgYnkgNjUlKSBvciBidWlsZCBEcmVkZ2luZyBTaGlwcyB0aGF0IHBhdHJvbCB5b3VyIGNhbmFscyBhbmQgY2xlYXIgc2lsdCBhdXRvbWF0aWNhbGx5LicsXG4gICAgdm9jYWI6ICc8c3Ryb25nPkVuZG93bWVudCAoV2FxZik6PC9zdHJvbmc+IFB1YmxpYyBmdW5kaW5nIHNldCBhc2lkZSB0byBzdXN0YWluIGxpYnJhcmllcywgaG9zcGl0YWxzLCBhbmQgaW5mcmFzdHJ1Y3R1cmUgb3ZlciBtYW55IGdlbmVyYXRpb25zLicsXG4gIH0sXG4gIGRyb3VnaHQ6IHtcbiAgICBpZDogJ2Ryb3VnaHQnLFxuICAgIGtpY2tlcjogJ1dlYXRoZXIgRXZlbnQgXHUyMDIyIFdhdGVyIFJhdGlvbmluZycsXG4gICAgdGl0bGU6ICdEcnkgU2Vhc29uIERyb3VnaHQhJyxcbiAgICBib2R5OiAnTG93IHJhaW5mYWxsIHVwc3RyZWFtIGhhcyByZWR1Y2VkIHRoZSBUaWdyaXMgUml2ZXJcXCdzIGZsb3cgY2FwYWNpdHkgZnJvbSAyNCBkb3duIHRvIDEyISBZb3UgY2Fubm90IHdhdGVyIGV2ZXJ5IHNlY3RvciBhdCBvbmNlLiBUYXAgYnJhc3MgU2x1aWNlIEdhdGVzIHRvIGNsb3NlIGxlc3MtdXJnZW50IGJyYW5jaGVzIGFuZCByYXRpb24gd2F0ZXIgdG8geW91ciBoaWdoZXN0LXByaW9yaXR5IGNyb3BzLCBjaXRpZXMsIGFuZCBzY2hvbGFycy4gVW53YXRlcmVkIGNyb3BzIHRha2UgYSB0ZW1wb3JhcnkgeWllbGQgcGVuYWx0eS4nLFxuICAgIHZvY2FiOiAnPHN0cm9uZz5TbHVpY2UgR2F0ZTo8L3N0cm9uZz4gQSBzbGlkaW5nIGJhcnJpZXIgdGhhdCBvcGVucyBvciBjbG9zZXMgdG8gY29udHJvbCB3YXRlciBmbG93LiA8c3Ryb25nPlJhdGlvbmluZzo8L3N0cm9uZz4gU2hhcmluZyBhIGxpbWl0ZWQgcmVzb3VyY2UgY2FyZWZ1bGx5IGR1cmluZyBhIHNob3J0YWdlLicsXG4gIH0sXG4gIGd1aWRlOiB7XG4gICAgaWQ6ICdndWlkZScsXG4gICAga2lja2VyOiAnVml6aWVyXFwncyBSZWZlcmVuY2UgXHUyMDIyIEhvdyB0byBQbGF5JyxcbiAgICB0aXRsZTogJ01hbmFnaW5nIEJhZ2hkYWRcXCdzIENhbmFscycsXG4gICAgYm9keTogJzEpIFRhcCBjYW5hbHMgdG8gcm90YXRlIHRoZW0gYW5kIGNvbm5lY3QgVGlncmlzIEludGFrZXMgdG8gRmFybXMgKHRheCBpbmNvbWUpLCBDaXRpZXMgKHBvcHVsYXRpb24pLCBhbmQgSG91c2Ugb2YgV2lzZG9tIGluc3RpdHV0aW9ucyAoTGlicmFyeSwgT2JzZXJ2YXRvcnksIEhvc3BpdGFsKS4gMikgVGFwIGJyYXNzIFNsdWljZSBHYXRlcyB0byBvcGVuL2Nsb3NlIGJyYW5jaGVzIGR1cmluZyBEcm91Z2h0cy4gMykgRHJlZGdlIHNpbHRlZCBjYW5hbHMsIHVwZ3JhZGUgdG8gU3RvbmUgQ2hhbm5lbHMsIGFuZCBidXkgRHJlZGdpbmcgU2hpcHMuIDQpIEZ1bmQgaW5zdGl0dXRpb25zIHRvIHJlYWNoIDEwMCUgV2lzZG9tIScsXG4gICAgdm9jYWI6ICc8c3Ryb25nPkhvdXNlIG9mIFdpc2RvbSAoQmF5dCBhbC1IaWttYSk6PC9zdHJvbmc+IEJhZ2hkYWRcXCdzIGZhbW91cyBBYmJhc2lkIGNlbnRlciB3aGVyZSBzY2hvbGFycyB0cmFuc2xhdGVkIGJvb2tzLCBtYXBwZWQgc3RhcnMsIGFuZCBhZHZhbmNlZCBtZWRpY2luZS4nLFxuICB9LFxufTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgRFJFREdFX0NPU1RfQkFTRSxcbiAgRFJFREdFX0NPU1RfV0lUSF9TSElQLFxuICBEUk9VR0hUX0ZMT1dfQ0FQQUNJVFksXG4gIERFU1RJTkFUSU9OX0ZMT1dfREVNQU5ELFxuICBFRFVfUE9QVVBTLFxuICBFTkRPV19DT1NUUyxcbiAgR1JJRF9DT0xTLFxuICBHUklEX1JPV1MsXG4gIE5PUk1BTF9GTE9XX0NBUEFDSVRZLFxuICBSRUlORk9SQ0VfQ09TVCxcbiAgU0hJUF9DT1NUUyxcbiAgVFVUT1JJQUxfU1RFUFMsXG4gIGNyZWF0ZUluaXRpYWxHcmlkLFxuICBnZXRUaWxlUG9ydHMsXG4gIGlzRGVzdGluYXRpb25UaWxlLFxuICBvcHBvc2l0ZURpcixcbn0gZnJvbSAnLi9sZXZlbERhdGEnO1xuaW1wb3J0IHtcbiAgRGlyZWN0aW9uLFxuICBEcmVkZ2VTaGlwLFxuICBFZHVQb3B1cERhdGEsXG4gIEdyaWRUaWxlLFxuICBJbnN0aXR1dGlvbktleSxcbiAgSW5zdGl0dXRpb25TdGF0ZSxcbiAgU2ltU25hcHNob3QsXG4gIFRvb2xNb2RlLFxuICBXZWF0aGVyU3RhdGUsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlZDogKHNuYXA6IFNpbVNuYXBzaG90KSA9PiB2b2lkO1xuICBzZng6IChrZXk6ICdzbHVpY2UnIHwgJ3dhdGVyJyB8ICdkcmVkZ2UnIHwgJ2NvaW4nIHwgJ2VuZG93JyB8ICdhbGVydCcgfCAndWknKSA9PiB2b2lkO1xuICB0b2FzdDogKG1zZzogc3RyaW5nLCB3YXJuPzogYm9vbGVhbikgPT4gdm9pZDtcbiAgZWR1UG9wdXA6IChwb3B1cDogRWR1UG9wdXBEYXRhKSA9PiB2b2lkO1xuICB0aWxlUHVsc2U6IChjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIGNvbG9yOiBudW1iZXIpID0+IHZvaWQ7XG4gIGZsb2F0aW5nVGV4dDogKGNvbDogbnVtYmVyLCByb3c6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKSA9PiB2b2lkO1xufVxuXG5jb25zdCBESVJfREVMVEE6IFJlY29yZDxEaXJlY3Rpb24sIHsgZGM6IG51bWJlcjsgZHI6IG51bWJlciB9PiA9IHtcbiAgTjogeyBkYzogMCwgZHI6IC0xIH0sXG4gIEU6IHsgZGM6IDEsIGRyOiAwIH0sXG4gIFM6IHsgZGM6IDAsIGRyOiAxIH0sXG4gIFc6IHsgZGM6IC0xLCBkcjogMCB9LFxufTtcblxuY29uc3QgR1JBQ0VfRFVSQVRJT04gPSAxMjsgLy8gc2Vjb25kcyBiZWZvcmUgcGVuYWx0aWVzIGFwcGx5XG5cbmV4cG9ydCBjbGFzcyBCYWdoZGFkU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudHM+IHtcbiAgcHVibGljIGdyaWQ6IEdyaWRUaWxlW11bXSA9IFtdO1xuICBwdWJsaWMgaW5zdGl0dXRpb25zOiBSZWNvcmQ8SW5zdGl0dXRpb25LZXksIEluc3RpdHV0aW9uU3RhdGU+O1xuICBwdWJsaWMgc2hpcHM6IERyZWRnZVNoaXBbXSA9IFtdO1xuXG4gIHB1YmxpYyBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInIHwgJ3ZpY3RvcnknID0gJ3RpdGxlJztcbiAgcHVibGljIHRyZWFzdXJ5ID0gNjA7XG4gIHB1YmxpYyBpbmNvbWVQZXJTZWMgPSAwO1xuICBwdWJsaWMgcG9wdWxhdGlvbiA9IDEyMDA7XG4gIHB1YmxpYyBwZWFrUG9wdWxhdGlvbiA9IDEyMDA7XG4gIHB1YmxpYyBwb3BEZWx0YVBlclNlYyA9IDA7XG4gIHB1YmxpYyB3aXNkb20gPSAwO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgd2VhdGhlcjogV2VhdGhlclN0YXRlID0gJ25vcm1hbCc7XG4gIHB1YmxpYyB3ZWF0aGVyVGltZXIgPSA1MjsgLy8gZmlyc3QgZHJvdWdodCBhZnRlciB+NTJzIG9mIGxpdmUgcGxheVxuICBwdWJsaWMgZmxvd1VzZWQgPSAwO1xuICBwdWJsaWMgZmxvd0NhcGFjaXR5ID0gTk9STUFMX0ZMT1dfQ0FQQUNJVFk7XG4gIHB1YmxpYyBjYW5hbHNEcmVkZ2VkID0gMDtcbiAgcHVibGljIGVsYXBzZWRTZWNvbmRzID0gMDtcbiAgcHVibGljIHRvb2w6IFRvb2xNb2RlID0gJ3JvdXRlJztcbiAgcHVibGljIHR1dG9yaWFsQWN0aXZlID0gdHJ1ZTtcbiAgcHVibGljIHR1dG9yaWFsU3RlcCA9IDA7XG4gIHB1YmxpYyBwYXVzZWRCeU1vZGFsID0gZmFsc2U7XG4gIHB1YmxpYyBwYXVzZWRNYW51YWxseSA9IGZhbHNlO1xuICBwdWJsaWMgZW5kbGVzc01vZGUgPSBmYWxzZTtcblxuICBwcml2YXRlIHNob3duUG9wdXBzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgdGF4Q2hpbWVBY2N1bSA9IDA7XG4gIHByaXZhdGUgdWlFbWl0QWNjdW0gPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5pbnN0aXR1dGlvbnMgPSB0aGlzLm1ha2VJbml0aWFsSW5zdGl0dXRpb25zKCk7XG4gICAgdGhpcy5yZXNldCh0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgbWFrZUluaXRpYWxJbnN0aXR1dGlvbnMoKTogUmVjb3JkPEluc3RpdHV0aW9uS2V5LCBJbnN0aXR1dGlvblN0YXRlPiB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGxpYnJhcnk6IHtcbiAgICAgICAga2V5OiAnbGlicmFyeScsXG4gICAgICAgIG5hbWU6ICdHcmFuZCBMaWJyYXJ5JyxcbiAgICAgICAgY29sOiA4LFxuICAgICAgICByb3c6IDEsXG4gICAgICAgIGxldmVsOiAwLFxuICAgICAgICBtYXhMZXZlbDogMyxcbiAgICAgICAgd2F0ZXJlZDogZmFsc2UsXG4gICAgICAgIGluR3JhY2U6IGZhbHNlLFxuICAgICAgICBncmFjZVJlbWFpbmluZzogMCxcbiAgICAgIH0sXG4gICAgICBvYnNlcnZhdG9yeToge1xuICAgICAgICBrZXk6ICdvYnNlcnZhdG9yeScsXG4gICAgICAgIG5hbWU6ICdCYWdoZGFkIE9ic2VydmF0b3J5JyxcbiAgICAgICAgY29sOiA4LFxuICAgICAgICByb3c6IDMsXG4gICAgICAgIGxldmVsOiAwLFxuICAgICAgICBtYXhMZXZlbDogMyxcbiAgICAgICAgd2F0ZXJlZDogZmFsc2UsXG4gICAgICAgIGluR3JhY2U6IGZhbHNlLFxuICAgICAgICBncmFjZVJlbWFpbmluZzogMCxcbiAgICAgIH0sXG4gICAgICBob3NwaXRhbDoge1xuICAgICAgICBrZXk6ICdob3NwaXRhbCcsXG4gICAgICAgIG5hbWU6ICdCaW1hcmlzdGFuIEhvc3BpdGFsJyxcbiAgICAgICAgY29sOiA4LFxuICAgICAgICByb3c6IDUsXG4gICAgICAgIGxldmVsOiAwLFxuICAgICAgICBtYXhMZXZlbDogMyxcbiAgICAgICAgd2F0ZXJlZDogZmFsc2UsXG4gICAgICAgIGluR3JhY2U6IGZhbHNlLFxuICAgICAgICBncmFjZVJlbWFpbmluZzogMCxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldChzdGF5T25UaXRsZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgdGhpcy5ncmlkID0gY3JlYXRlSW5pdGlhbEdyaWQoKTtcbiAgICB0aGlzLmluc3RpdHV0aW9ucyA9IHRoaXMubWFrZUluaXRpYWxJbnN0aXR1dGlvbnMoKTtcbiAgICB0aGlzLnNoaXBzID0gW107XG4gICAgdGhpcy5zY3JlZW4gPSBzdGF5T25UaXRsZSA/ICd0aXRsZScgOiAncGxheWluZyc7XG4gICAgdGhpcy50cmVhc3VyeSA9IDYwO1xuICAgIHRoaXMuaW5jb21lUGVyU2VjID0gMDtcbiAgICB0aGlzLnBvcHVsYXRpb24gPSAxMjAwO1xuICAgIHRoaXMucGVha1BvcHVsYXRpb24gPSAxMjAwO1xuICAgIHRoaXMucG9wRGVsdGFQZXJTZWMgPSAwO1xuICAgIHRoaXMud2lzZG9tID0gMDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLndlYXRoZXIgPSAnbm9ybWFsJztcbiAgICB0aGlzLndlYXRoZXJUaW1lciA9IDUwO1xuICAgIHRoaXMuZmxvd1VzZWQgPSAwO1xuICAgIHRoaXMuZmxvd0NhcGFjaXR5ID0gTk9STUFMX0ZMT1dfQ0FQQUNJVFk7XG4gICAgdGhpcy5jYW5hbHNEcmVkZ2VkID0gMDtcbiAgICB0aGlzLmVsYXBzZWRTZWNvbmRzID0gMDtcbiAgICB0aGlzLnRvb2wgPSAncm91dGUnO1xuICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSB0cnVlO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMDtcbiAgICB0aGlzLnBhdXNlZEJ5TW9kYWwgPSBmYWxzZTtcbiAgICB0aGlzLnBhdXNlZE1hbnVhbGx5ID0gZmFsc2U7XG4gICAgdGhpcy5lbmRsZXNzTW9kZSA9IGZhbHNlO1xuICAgIHRoaXMuc2hvd25Qb3B1cHMuY2xlYXIoKTtcbiAgICB0aGlzLnRheENoaW1lQWNjdW0gPSAwO1xuICAgIHRoaXMudWlFbWl0QWNjdW0gPSAwO1xuXG4gICAgdGhpcy5yZWNvbXB1dGVGbG93KGZhbHNlKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZShza2lwVHV0b3JpYWwgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMucmVzZXQoZmFsc2UpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIGlmIChza2lwVHV0b3JpYWwpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gdHJ1ZTtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMDtcbiAgICB9XG4gICAgdGhpcy5yZWNvbXB1dGVGbG93KGZhbHNlKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHNraXBUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSBUVVRPUklBTF9TVEVQUy5sZW5ndGg7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndWknKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VUdXRvcmlhbENvbnRpbnVlKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50dXRvcmlhbEFjdGl2ZSkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMykge1xuICAgICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSBUVVRPUklBTF9TVEVQUy5sZW5ndGg7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd1aScpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0VG9vbCh0b29sOiBUb29sTW9kZSk6IHZvaWQge1xuICAgIHRoaXMudG9vbCA9IHRvb2w7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndWknKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGdldERyZWRnZUNvc3QoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5zaGlwcy5sZW5ndGggPiAwID8gRFJFREdFX0NPU1RfV0lUSF9TSElQIDogRFJFREdFX0NPU1RfQkFTRTtcbiAgfVxuXG4gIHB1YmxpYyBnZXROZXh0U2hpcENvc3QoKTogbnVtYmVyIHwgbnVsbCB7XG4gICAgaWYgKHRoaXMuc2hpcHMubGVuZ3RoID49IFNISVBfQ09TVFMubGVuZ3RoKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gU0hJUF9DT1NUU1t0aGlzLnNoaXBzLmxlbmd0aF07XG4gIH1cblxuICBwdWJsaWMgZ2V0RW5kb3dDb3N0KGtleTogSW5zdGl0dXRpb25LZXkpOiBudW1iZXIgfCBudWxsIHtcbiAgICBjb25zdCBpbnN0ID0gdGhpcy5pbnN0aXR1dGlvbnNba2V5XTtcbiAgICBpZiAoaW5zdC5sZXZlbCA+PSBpbnN0Lm1heExldmVsKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gRU5ET1dfQ09TVFNba2V5XVtpbnN0LmxldmVsXTtcbiAgfVxuXG4gIHB1YmxpYyBjbGlja1RpbGUoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWRCeU1vZGFsKSByZXR1cm47XG4gICAgaWYgKGNvbCA8IDAgfHwgY29sID49IEdSSURfQ09MUyB8fCByb3cgPCAwIHx8IHJvdyA+PSBHUklEX1JPV1MpIHJldHVybjtcbiAgICBjb25zdCB0aWxlID0gdGhpcy5ncmlkW3Jvd11bY29sXTtcblxuICAgIC8vIENsaWNraW5nIGFuIGluc3RpdHV0aW9uIGRpcmVjdGx5IGF0dGVtcHRzIHRvIGZ1bmQgaXRcbiAgICBpZiAodGlsZS5raW5kID09PSAnbGlicmFyeScgfHwgdGlsZS5raW5kID09PSAnb2JzZXJ2YXRvcnknIHx8IHRpbGUua2luZCA9PT0gJ2hvc3BpdGFsJykge1xuICAgICAgdGhpcy5mdW5kSW5zdGl0dXRpb24odGlsZS5raW5kKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy50b29sID09PSAnZHJlZGdlJykge1xuICAgICAgaWYgKCh0aWxlLmtpbmQgPT09ICdjYW5hbCcgfHwgdGlsZS5raW5kID09PSAnc2x1aWNlJykgJiYgdGlsZS5zaWx0ID4gMCkge1xuICAgICAgICB0aGlzLmRyZWRnZVRpbGUodGlsZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1RhcCBhIGNhbmFsIHdpdGggc2FuZHkgc2lsdCB0byBkcmVkZ2UgaXQuJyk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudG9vbCA9PT0gJ3JlaW5mb3JjZScpIHtcbiAgICAgIGlmICh0aWxlLmtpbmQgPT09ICdjYW5hbCcgJiYgIXRpbGUucmVpbmZvcmNlZCkge1xuICAgICAgICB0aGlzLnJlaW5mb3JjZVRpbGUodGlsZSk7XG4gICAgICB9IGVsc2UgaWYgKHRpbGUua2luZCA9PT0gJ2NhbmFsJyAmJiB0aWxlLnJlaW5mb3JjZWQpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdUaGlzIGNhbmFsIGlzIGFscmVhZHkgcmVpbmZvcmNlZCB3aXRoIGN1dCBzdG9uZSEnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnU2VsZWN0IGFuIGVhcnRoZW4gY2FuYWwgdGlsZSB0byByZWluZm9yY2Ugd2l0aCBzdG9uZS4nKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBEZWZhdWx0OiBSb3V0ZSAvIFNsdWljZSBtb2RlXG4gICAgaWYgKHRpbGUua2luZCA9PT0gJ2NhbmFsJykge1xuICAgICAgLy8gU21hcnQgY29udmVuaWVuY2U6IHRhcHBpbmcgYSBibG9ja2VkIGNhbmFsIGRpcmVjdGx5IGRyZWRnZXMgaXQhXG4gICAgICBpZiAodGlsZS5ibG9ja2VkKSB7XG4gICAgICAgIHRoaXMuZHJlZGdlVGlsZSh0aWxlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRpbGUuc2hhcGUgPT09ICdjcm9zcycpIHtcbiAgICAgICAgaWYgKHRpbGUuc2lsdCA+PSAzNSkge1xuICAgICAgICAgIHRoaXMuZHJlZGdlVGlsZSh0aWxlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0Nyb3Nzcm9hZHMgY29ubmVjdHMgYWxsIDQgZGlyZWN0aW9ucy4nKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aWxlLnJvdGF0aW9uID0gKHRpbGUucm90YXRpb24gKyAxKSAlIDQ7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzbHVpY2UnKTtcbiAgICAgIHRoaXMuZW1pdCgndGlsZVB1bHNlJywgY29sLCByb3csIDB4MmVjNGI2KTtcbiAgICAgIGNvbnN0IG5ld2x5V2F0ZXJlZCA9IHRoaXMucmVjb21wdXRlRmxvdyh0cnVlKTtcbiAgICAgIGlmIChuZXdseVdhdGVyZWQgPiAwKSB7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3dhdGVyJyk7XG4gICAgICB9XG4gICAgICB0aGlzLmNoZWNrVHV0b3JpYWxQcm9ncmVzcygpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGlsZS5raW5kID09PSAnc2x1aWNlJykge1xuICAgICAgaWYgKHRpbGUuYmxvY2tlZCkge1xuICAgICAgICB0aGlzLmRyZWRnZVRpbGUodGlsZSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRpbGUuc2x1aWNlT3BlbiA9ICF0aWxlLnNsdWljZU9wZW47XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzbHVpY2UnKTtcbiAgICAgIHRoaXMuZW1pdCgndGlsZVB1bHNlJywgY29sLCByb3csIHRpbGUuc2x1aWNlT3BlbiA/IDB4MmVjNGI2IDogMHhmNGEyNjEpO1xuICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAnZmxvYXRpbmdUZXh0JyxcbiAgICAgICAgY29sLFxuICAgICAgICByb3csXG4gICAgICAgIHRpbGUuc2x1aWNlT3BlbiA/ICdPUEVOJyA6ICdDTE9TRUQnLFxuICAgICAgICB0aWxlLnNsdWljZU9wZW4gPyAnIzVjZTFlNicgOiAnI2Y0YTI2MSdcbiAgICAgICk7XG4gICAgICBjb25zdCBuZXdseVdhdGVyZWQgPSB0aGlzLnJlY29tcHV0ZUZsb3codHJ1ZSk7XG4gICAgICBpZiAobmV3bHlXYXRlcmVkID4gMCkgdGhpcy5lbWl0KCdzZngnLCAnd2F0ZXInKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmVkZ2VUaWxlKHRpbGU6IEdyaWRUaWxlKTogYm9vbGVhbiB7XG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0RHJlZGdlQ29zdCgpO1xuICAgIGlmICh0aGlzLnRyZWFzdXJ5IDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAke2Nvc3R9ZyB0byBkaXNwYXRjaCBhIERyZWRnaW5nIENyZXchYCwgdHJ1ZSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMudHJlYXN1cnkgLT0gY29zdDtcbiAgICB0aWxlLnNpbHQgPSAwO1xuICAgIHRpbGUuYmxvY2tlZCA9IGZhbHNlO1xuICAgIHRoaXMuY2FuYWxzRHJlZGdlZCArPSAxO1xuICAgIHRoaXMuc2NvcmUgKz0gMTU7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZHJlZGdlJyk7XG4gICAgdGhpcy5lbWl0KCd0aWxlUHVsc2UnLCB0aWxlLmNvbCwgdGlsZS5yb3csIDB4NWNlMWU2KTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIHRpbGUuY29sLCB0aWxlLnJvdywgYENsZWFyZWQhIC0ke2Nvc3R9Z2AsICcjNWNlMWU2Jyk7XG4gICAgY29uc3QgbmV3bHlXYXRlcmVkID0gdGhpcy5yZWNvbXB1dGVGbG93KHRydWUpO1xuICAgIGlmIChuZXdseVdhdGVyZWQgPiAwKSB0aGlzLmVtaXQoJ3NmeCcsICd3YXRlcicpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHJlaW5mb3JjZVRpbGUodGlsZTogR3JpZFRpbGUpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy50cmVhc3VyeSA8IFJFSU5GT1JDRV9DT1NUKSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7UkVJTkZPUkNFX0NPU1R9ZyB0byBidWlsZCBhIFN0b25lIENoYW5uZWwhYCwgdHJ1ZSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMudHJlYXN1cnkgLT0gUkVJTkZPUkNFX0NPU1Q7XG4gICAgdGlsZS5yZWluZm9yY2VkID0gdHJ1ZTtcbiAgICB0aWxlLnNpbHQgPSBNYXRoLm1heCgwLCB0aWxlLnNpbHQgLSA0MCk7XG4gICAgdGlsZS5ibG9ja2VkID0gZmFsc2U7XG4gICAgdGhpcy5zY29yZSArPSAzMDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdlbmRvdycpO1xuICAgIHRoaXMuZW1pdCgndGlsZVB1bHNlJywgdGlsZS5jb2wsIHRpbGUucm93LCAweGYyZDA2Yik7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB0aWxlLmNvbCwgdGlsZS5yb3csIGBTdG9uZSEgLSR7UkVJTkZPUkNFX0NPU1R9Z2AsICcjZjJkMDZiJyk7XG4gICAgdGhpcy5yZWNvbXB1dGVGbG93KHRydWUpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgYnV5RHJlZGdlU2hpcCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZEJ5TW9kYWwpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gdGhpcy5nZXROZXh0U2hpcENvc3QoKTtcbiAgICBpZiAoY29zdCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdNYXhpbXVtIGZsZWV0IG9mIDMgRHJlZGdpbmcgU2hpcHMgcmVhY2hlZCEnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHJlYXN1cnkgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7Y29zdH1nIHRvIGNvbW1pc3Npb24gYSBEcmVkZ2luZyBTaGlwIWAsIHRydWUpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgY29uc3Qgc3Bhd25Sb3cgPSB0aGlzLnNoaXBzLmxlbmd0aCAlIDIgPT09IDAgPyAxIDogNTtcbiAgICBjb25zdCBzaGlwOiBEcmVkZ2VTaGlwID0ge1xuICAgICAgaWQ6IHRoaXMuc2hpcHMubGVuZ3RoICsgMSxcbiAgICAgIGNvbDogMSxcbiAgICAgIHJvdzogc3Bhd25Sb3csXG4gICAgICB4OiAxLFxuICAgICAgeTogc3Bhd25Sb3csXG4gICAgICB0YXJnZXRDb2w6IDMsXG4gICAgICB0YXJnZXRSb3c6IHNwYXduUm93LFxuICAgICAgYW5nbGU6IDAsXG4gICAgICB3b3JraW5nVGltZXI6IDAsXG4gICAgfTtcbiAgICB0aGlzLnNoaXBzLnB1c2goc2hpcCk7XG4gICAgdGhpcy5zY29yZSArPSA1MDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdlbmRvdycpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRHJlZGdpbmcgU2hpcCBsYXVuY2hlZCEgSXQgcGF0cm9scyBjYW5hbHMgJiBjbGVhcnMgc2lsdCBhdXRvbWF0aWNhbGx5LicpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgMSwgc3Bhd25Sb3csICdCYXJnZSBMYXVuY2hlZCEnLCAnI2YyZDA2YicpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZnVuZEluc3RpdHV0aW9uKGtleTogSW5zdGl0dXRpb25LZXkpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZEJ5TW9kYWwpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBpbnN0ID0gdGhpcy5pbnN0aXR1dGlvbnNba2V5XTtcbiAgICBjb25zdCBjb3N0ID0gdGhpcy5nZXRFbmRvd0Nvc3Qoa2V5KTtcbiAgICBpZiAoY29zdCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2luc3QubmFtZX0gaXMgYWxyZWFkeSBhdCBtYXhpbXVtIEVuZG93bWVudCBMZXZlbCFgKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKCFpbnN0LndhdGVyZWQpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYENvbm5lY3QgVGlncmlzIHdhdGVyIHRvICR7aW5zdC5uYW1lfSBiZWZvcmUgZnVuZGluZyFgLCB0cnVlKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHJlYXN1cnkgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7Y29zdH1nIHRvIGVuZG93ICR7aW5zdC5uYW1lfSFgLCB0cnVlKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy50cmVhc3VyeSAtPSBjb3N0O1xuICAgIGluc3QubGV2ZWwgKz0gMTtcbiAgICB0aGlzLndpc2RvbSA9IE1hdGgubWluKDEwMCwgdGhpcy53aXNkb20gKyA4KTtcbiAgICB0aGlzLnNjb3JlICs9IDEwMCAqIGluc3QubGV2ZWw7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZW5kb3cnKTtcbiAgICB0aGlzLmVtaXQoJ3RpbGVQdWxzZScsIGluc3QuY29sLCBpbnN0LnJvdywgMHhmMmQwNmIpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgaW5zdC5jb2wsIGluc3Qucm93LCBgTHYuJHtpbnN0LmxldmVsfSArOCUgV2lzZG9tIWAsICcjZjJkMDZiJyk7XG4gICAgdGhpcy5jaGVja1R1dG9yaWFsUHJvZ3Jlc3MoKTtcbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVjb21wdXRlRmxvdyhkZXRlY3ROZXc6IGJvb2xlYW4pOiBudW1iZXIge1xuICAgIGNvbnN0IHByZXZXYXRlcmVkID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAodC53YXRlcmVkICYmIGlzRGVzdGluYXRpb25UaWxlKHQpKSB7XG4gICAgICAgICAgcHJldldhdGVyZWQuYWRkKGAke2N9LCR7cn1gKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodC5raW5kICE9PSAncml2ZXInICYmIHQua2luZCAhPT0gJ2ludGFrZScpIHtcbiAgICAgICAgICB0LndhdGVyZWQgPSBmYWxzZTtcbiAgICAgICAgICB0Lmxvd1ByZXNzdXJlID0gZmFsc2U7XG4gICAgICAgICAgdC5mbG93RGlzdCA9IDk5OTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZmxvd0NhcGFjaXR5ID1cbiAgICAgIHRoaXMud2VhdGhlciA9PT0gJ2Ryb3VnaHQnID8gRFJPVUdIVF9GTE9XX0NBUEFDSVRZIDogTk9STUFMX0ZMT1dfQ0FQQUNJVFk7XG4gICAgdGhpcy5mbG93VXNlZCA9IDA7XG5cbiAgICAvLyBCRlMgZnJvbSBhbGwgaW50YWtlc1xuICAgIGNvbnN0IHF1ZXVlOiBHcmlkVGlsZVtdID0gW107XG4gICAgY29uc3QgdmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGNvbnN0IHQgPSB0aGlzLmdyaWRbcl1bMF07XG4gICAgICBpZiAodC5raW5kID09PSAnaW50YWtlJykge1xuICAgICAgICB0LndhdGVyZWQgPSB0cnVlO1xuICAgICAgICB0LmZsb3dEaXN0ID0gMDtcbiAgICAgICAgcXVldWUucHVzaCh0KTtcbiAgICAgICAgdmlzaXRlZC5hZGQoYCR7dC5jb2x9LCR7dC5yb3d9YCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgd2hpbGUgKHF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGN1ciA9IHF1ZXVlLnNoaWZ0KCkhO1xuICAgICAgLy8gRGVzdGluYXRpb25zIGFyZSB0ZXJtaW5hbCBzaW5rcyBcdTIwMTQgd2F0ZXIgZG9lc24ndCBwYXNzIHRocm91Z2ggdGhlbVxuICAgICAgaWYgKGlzRGVzdGluYXRpb25UaWxlKGN1cikpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBwb3J0cyA9IGdldFRpbGVQb3J0cyhjdXIpO1xuICAgICAgZm9yIChjb25zdCBkaXIgb2YgcG9ydHMpIHtcbiAgICAgICAgY29uc3QgeyBkYywgZHIgfSA9IERJUl9ERUxUQVtkaXJdO1xuICAgICAgICBjb25zdCBuYyA9IGN1ci5jb2wgKyBkYztcbiAgICAgICAgY29uc3QgbnIgPSBjdXIucm93ICsgZHI7XG4gICAgICAgIGlmIChuYyA8IDAgfHwgbmMgPj0gR1JJRF9DT0xTIHx8IG5yIDwgMCB8fCBuciA+PSBHUklEX1JPV1MpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBrZXkgPSBgJHtuY30sJHtucn1gO1xuICAgICAgICBpZiAodmlzaXRlZC5oYXMoa2V5KSkgY29udGludWU7XG5cbiAgICAgICAgY29uc3QgbmV4dCA9IHRoaXMuZ3JpZFtucl1bbmNdO1xuICAgICAgICBpZiAobmV4dC5raW5kID09PSAnZW1wdHknIHx8IG5leHQua2luZCA9PT0gJ3JpdmVyJykgY29udGludWU7XG5cbiAgICAgICAgY29uc3QgbmV4dFBvcnRzID0gZ2V0VGlsZVBvcnRzKG5leHQpO1xuICAgICAgICBpZiAoIW5leHRQb3J0cy5pbmNsdWRlcyhvcHBvc2l0ZURpcihkaXIpKSkgY29udGludWU7XG5cbiAgICAgICAgdmlzaXRlZC5hZGQoa2V5KTtcbiAgICAgICAgbmV4dC5mbG93RGlzdCA9IGN1ci5mbG93RGlzdCArIDE7XG5cbiAgICAgICAgaWYgKGlzRGVzdGluYXRpb25UaWxlKG5leHQpKSB7XG4gICAgICAgICAgaWYgKHRoaXMuZmxvd1VzZWQgKyBERVNUSU5BVElPTl9GTE9XX0RFTUFORCA8PSB0aGlzLmZsb3dDYXBhY2l0eSkge1xuICAgICAgICAgICAgdGhpcy5mbG93VXNlZCArPSBERVNUSU5BVElPTl9GTE9XX0RFTUFORDtcbiAgICAgICAgICAgIG5leHQud2F0ZXJlZCA9IHRydWU7XG4gICAgICAgICAgICBuZXh0Lmxvd1ByZXNzdXJlID0gZmFsc2U7XG4gICAgICAgICAgICBuZXh0LmhhZFdhdGVyID0gdHJ1ZTtcbiAgICAgICAgICAgIG5leHQuZ3JhY2VUaW1lciA9IDA7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG5leHQud2F0ZXJlZCA9IGZhbHNlO1xuICAgICAgICAgICAgbmV4dC5sb3dQcmVzc3VyZSA9IHRydWU7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIG5leHQud2F0ZXJlZCA9IHRydWU7XG4gICAgICAgICAgcXVldWUucHVzaChuZXh0KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFN5bmMgaW5zdGl0dXRpb24gc3RhdGVzICYgZGV0ZWN0IG5ld2x5IHdhdGVyZWQgZGVzdGluYXRpb25zXG4gICAgbGV0IG5ld2x5V2F0ZXJlZCA9IDA7XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAoaXNEZXN0aW5hdGlvblRpbGUodCkpIHtcbiAgICAgICAgICBjb25zdCB3YXNXYXRlcmVkID0gcHJldldhdGVyZWQuaGFzKGAke2N9LCR7cn1gKTtcbiAgICAgICAgICBpZiAodC53YXRlcmVkICYmICF3YXNXYXRlcmVkKSB7XG4gICAgICAgICAgICBuZXdseVdhdGVyZWQrKztcbiAgICAgICAgICAgIGlmIChkZXRlY3ROZXcpIHtcbiAgICAgICAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBjLCByLCAnSXJyaWdhdGVkIScsICcjNWNlMWU2Jyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIGlmICghdC53YXRlcmVkICYmIHdhc1dhdGVyZWQgJiYgdC5oYWRXYXRlciAmJiB0LmdyYWNlVGltZXIgPD0gMCkge1xuICAgICAgICAgICAgLy8gU3RhcnQgZ3JhY2UgcGVyaW9kIHdoZW4gd2F0ZXIgaXMgY3V0IG9mZlxuICAgICAgICAgICAgdC5ncmFjZVRpbWVyID0gR1JBQ0VfRFVSQVRJT047XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBrZXkgb2YgWydsaWJyYXJ5JywgJ29ic2VydmF0b3J5JywgJ2hvc3BpdGFsJ10gYXMgSW5zdGl0dXRpb25LZXlbXSkge1xuICAgICAgY29uc3QgaW5zdCA9IHRoaXMuaW5zdGl0dXRpb25zW2tleV07XG4gICAgICBjb25zdCB0aWxlID0gdGhpcy5ncmlkW2luc3Qucm93XVtpbnN0LmNvbF07XG4gICAgICBpbnN0LndhdGVyZWQgPSB0aWxlLndhdGVyZWQ7XG4gICAgICBpbnN0LmluR3JhY2UgPSAhdGlsZS53YXRlcmVkICYmIHRpbGUuZ3JhY2VUaW1lciA+IDA7XG4gICAgICBpbnN0LmdyYWNlUmVtYWluaW5nID0gdGlsZS5ncmFjZVRpbWVyO1xuICAgIH1cblxuICAgIHJldHVybiBuZXdseVdhdGVyZWQ7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrVHV0b3JpYWxQcm9ncmVzcygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudHV0b3JpYWxBY3RpdmUpIHJldHVybjtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDApIHtcbiAgICAgIC8vIENoZWNrIGlmIE5vcnRoLVdlc3QgRmFybSAoMywwKSBpcyB3YXRlcmVkXG4gICAgICBpZiAodGhpcy5ncmlkWzBdWzNdLndhdGVyZWQpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAxO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1dhdGVyIHJlYWNoZWQgdGhlIGJhcmxleSBmaWVsZCEgVGF4IHJldmVudWUgaXMgZmxvd2luZy4nKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICAvLyBDaGVjayBpZiBHcmFuZCBMaWJyYXJ5ICg4LDEpIGlzIHdhdGVyZWRcbiAgICAgIGlmICh0aGlzLmdyaWRbMV1bOF0ud2F0ZXJlZCkge1xuICAgICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDI7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnVGhlIEdyYW5kIExpYnJhcnkgaGFzIHdhdGVyISBOb3cgZW5kb3cgaXRzIHNjaG9sYXJzLicpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgIGlmICh0aGlzLmluc3RpdHV0aW9ucy5saWJyYXJ5LmxldmVsID49IDEpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAzO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyRWR1UG9wdXAoaWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNob3duUG9wdXBzLmhhcyhpZCkgJiYgaWQgIT09ICdndWlkZScpIHJldHVybjtcbiAgICBjb25zdCBkYXRhID0gRURVX1BPUFVQU1tpZF07XG4gICAgaWYgKCFkYXRhKSByZXR1cm47XG4gICAgaWYgKGlkICE9PSAnZ3VpZGUnKSB0aGlzLnNob3duUG9wdXBzLmFkZChpZCk7XG4gICAgdGhpcy5wYXVzZWRCeU1vZGFsID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXQoJ2VkdVBvcHVwJywgZGF0YSk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBjbG9zZUVkdVBvcHVwKCk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkQnlNb2RhbCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VpJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyRHJvdWdodCgpOiB2b2lkIHtcbiAgICB0aGlzLndlYXRoZXIgPSAnZHJvdWdodCc7XG4gICAgdGhpcy53ZWF0aGVyVGltZXIgPSAyNjtcbiAgICB0aGlzLnJlY29tcHV0ZUZsb3coZmFsc2UpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdEcm91Z2h0ISBUaWdyaXMgaW50YWtlIGRyb3BwZWQgXHUyMDE0IGNsb3NlIFNsdWljZSBHYXRlcyB0byByYXRpb24gd2F0ZXIuJywgdHJ1ZSk7XG4gICAgdGhpcy50cmlnZ2VyRWR1UG9wdXAoJ2Ryb3VnaHQnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJTaWx0RGVtbygpOiB2b2lkIHtcbiAgICBjb25zdCB0ID0gdGhpcy5ncmlkWzFdWzNdO1xuICAgIGlmICh0LmtpbmQgPT09ICdjYW5hbCcpIHtcbiAgICAgIHQuc2lsdCA9IDcyO1xuICAgICAgdGhpcy50cmlnZ2VyRWR1UG9wdXAoJ3NpbHQnKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkQnlNb2RhbCB8fCB0aGlzLnBhdXNlZE1hbnVhbGx5KSByZXR1cm47XG4gICAgY29uc3QgY2xhbXBlZER0ID0gTWF0aC5taW4oZHQsIDAuMjUpO1xuICAgIHRoaXMuZWxhcHNlZFNlY29uZHMgKz0gY2xhbXBlZER0O1xuXG4gICAgLy8gMS4gV2VhdGhlciBjeWNsZSAob25seSBhZnRlciB0dXRvcmlhbCBmaW5pc2hlcylcbiAgICBpZiAoIXRoaXMudHV0b3JpYWxBY3RpdmUpIHtcbiAgICAgIHRoaXMud2VhdGhlclRpbWVyIC09IGNsYW1wZWREdDtcbiAgICAgIGlmICh0aGlzLndlYXRoZXJUaW1lciA8PSAwKSB7XG4gICAgICAgIGlmICh0aGlzLndlYXRoZXIgPT09ICdub3JtYWwnKSB7XG4gICAgICAgICAgdGhpcy53ZWF0aGVyID0gJ2Ryb3VnaHQnO1xuICAgICAgICAgIHRoaXMud2VhdGhlclRpbWVyID0gMjQ7XG4gICAgICAgICAgdGhpcy5yZWNvbXB1dGVGbG93KGZhbHNlKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRHJ5IFNlYXNvbiBEcm91Z2h0ISBUaWdyaXMgZmxvdyBoYWx2ZWQgXHUyMDE0IHJhdGlvbiB3YXRlciB3aXRoIFNsdWljZSBHYXRlcy4nLCB0cnVlKTtcbiAgICAgICAgICB0aGlzLnRyaWdnZXJFZHVQb3B1cCgnZHJvdWdodCcpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMud2VhdGhlciA9ICdub3JtYWwnO1xuICAgICAgICAgIHRoaXMud2VhdGhlclRpbWVyID0gNDI7XG4gICAgICAgICAgdGhpcy5yZWNvbXB1dGVGbG93KGZhbHNlKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YXRlcicpO1xuICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnVGlncmlzIHdhdGVycyByZXN0b3JlZCEgTm9ybWFsIHJpdmVyIGludGFrZSByZXN1bWVkLicpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gU2lsdCBhY2N1bXVsYXRpb24gb24gZmxvd2luZyBjYW5hbHMgKHNsb3cgZHVyaW5nIHR1dG9yaWFsLCBub3JtYWwgYWZ0ZXIpXG4gICAgbGV0IGZsb3dEaXJ0eSA9IGZhbHNlO1xuICAgIGNvbnN0IHNpbHRNdWx0ID0gdGhpcy50dXRvcmlhbEFjdGl2ZSA/IDAuMDggOiAxLjA7XG4gICAgbGV0IG1heFNpbHQgPSAwO1xuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAodC5raW5kID09PSAnY2FuYWwnICYmIHQud2F0ZXJlZCAmJiAhdC5ibG9ja2VkKSB7XG4gICAgICAgICAgLy8gU2xpZ2h0bHkgZmFzdGVyIHNpbHQgbmVhciBpbnRha2VzOyByZWluZm9yY2VkIHN0b25lIGN1dHMgc2lsdCBieSA2NSVcbiAgICAgICAgICBjb25zdCBuZWFySW50YWtlQm9udXMgPSBjIDw9IDMgPyAxLjI1IDogMC44ODtcbiAgICAgICAgICBjb25zdCByZWluZm9yY2VNdWx0ID0gdC5yZWluZm9yY2VkID8gMC4zNSA6IDEuMDtcbiAgICAgICAgICBjb25zdCByYXRlID0gMS44NSAqIG5lYXJJbnRha2VCb251cyAqIHJlaW5mb3JjZU11bHQgKiBzaWx0TXVsdDtcbiAgICAgICAgICB0LnNpbHQgPSBNYXRoLm1pbigxMDAsIHQuc2lsdCArIHJhdGUgKiBjbGFtcGVkRHQpO1xuICAgICAgICAgIGlmICh0LnNpbHQgPiBtYXhTaWx0KSBtYXhTaWx0ID0gdC5zaWx0O1xuICAgICAgICAgIGlmICh0LnNpbHQgPj0gMTAwICYmICF0LmJsb2NrZWQpIHtcbiAgICAgICAgICAgIHQuYmxvY2tlZCA9IHRydWU7XG4gICAgICAgICAgICBmbG93RGlydHkgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgQ2FuYWwgYmxvY2tlZCBieSBzaWx0IGF0ICgke2MgKyAxfSwgJHtyICsgMX0pISBUYXAgdG8gZHJlZGdlLmAsIHRydWUpO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBjLCByLCAnQkxPQ0tFRCEnLCAnI2U3NmY1MScpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChtYXhTaWx0ID49IDYyICYmICF0aGlzLnR1dG9yaWFsQWN0aXZlICYmICF0aGlzLnNob3duUG9wdXBzLmhhcygnc2lsdCcpKSB7XG4gICAgICB0aGlzLnRyaWdnZXJFZHVQb3B1cCgnc2lsdCcpO1xuICAgIH1cblxuICAgIGlmIChmbG93RGlydHkpIHtcbiAgICAgIHRoaXMucmVjb21wdXRlRmxvdyhmYWxzZSk7XG4gICAgfVxuXG4gICAgLy8gMy4gRHJlZGdpbmcgU2hpcHMgYXV0b25vbW91cyBtb3ZlbWVudCAmIGNsZWFyaW5nXG4gICAgdGhpcy51cGRhdGVEcmVkZ2VTaGlwcyhjbGFtcGVkRHQpO1xuXG4gICAgLy8gNC4gRWNvbm9teSAoRmFybXMpLCBQb3B1bGF0aW9uIChDaXRpZXMpLCBXaXNkb20gKEluc3RpdHV0aW9ucykgJiBHcmFjZSBQZXJpb2RzXG4gICAgbGV0IHRvdGFsSW5jb21lID0gMDtcbiAgICBsZXQgZmFybUZvb2RGYWN0b3IgPSAwO1xuICAgIGxldCB0b3RhbFBvcERlbHRhID0gMDtcbiAgICBsZXQgd2lzZG9tUmF0ZSA9IDA7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHQgPSB0aGlzLmdyaWRbcl1bY107XG5cbiAgICAgICAgLy8gR3JhY2UgcGVyaW9kIGRlY2F5IHdoZW4gcHJldmlvdXNseSB3YXRlcmVkIHRpbGUgbG9zZXMgd2F0ZXJcbiAgICAgICAgaWYgKGlzRGVzdGluYXRpb25UaWxlKHQpICYmICF0LndhdGVyZWQgJiYgdC5ncmFjZVRpbWVyID4gMCkge1xuICAgICAgICAgIHQuZ3JhY2VUaW1lciA9IE1hdGgubWF4KDAsIHQuZ3JhY2VUaW1lciAtIGNsYW1wZWREdCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodC5raW5kID09PSAnZmFybScpIHtcbiAgICAgICAgICBpZiAodC53YXRlcmVkKSB7XG4gICAgICAgICAgICAvLyBSZWNvdmVyIGZyb20geWllbGQgcGVuYWx0eSBncmFkdWFsbHlcbiAgICAgICAgICAgIHQueWllbGRQZW5hbHR5ID0gTWF0aC5tYXgoMCwgdC55aWVsZFBlbmFsdHkgLSAwLjEyICogY2xhbXBlZER0KTtcbiAgICAgICAgICAgIGNvbnN0IGVmZmVjdGl2ZVlpZWxkID0gMSAtIHQueWllbGRQZW5hbHR5ICogMC41NTtcbiAgICAgICAgICAgIHRvdGFsSW5jb21lICs9IDMuMiAqIGVmZmVjdGl2ZVlpZWxkO1xuICAgICAgICAgICAgZmFybUZvb2RGYWN0b3IgKz0gZWZmZWN0aXZlWWllbGQ7XG4gICAgICAgICAgfSBlbHNlIGlmICh0LmhhZFdhdGVyKSB7XG4gICAgICAgICAgICAvLyBVbndhdGVyZWQgY3JvcHMgaW5jdXIgdGVtcG9yYXJ5IHlpZWxkIHBlbmFsdHlcbiAgICAgICAgICAgIHQueWllbGRQZW5hbHR5ID0gTWF0aC5taW4oMSwgdC55aWVsZFBlbmFsdHkgKyAwLjE1ICogY2xhbXBlZER0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodC5raW5kID09PSAnY2l0eScpIHtcbiAgICAgICAgICBpZiAodC53YXRlcmVkKSB7XG4gICAgICAgICAgICBjb25zdCBmb29kQm9vc3QgPSAwLjUgKyAwLjI1ICogZmFybUZvb2RGYWN0b3I7XG4gICAgICAgICAgICB0b3RhbFBvcERlbHRhICs9IDguNSAqIGZvb2RCb29zdDtcbiAgICAgICAgICAgIHRvdGFsSW5jb21lICs9IDEuMDsgLy8gdXJiYW4gbWFya2V0IGR1ZXNcbiAgICAgICAgICB9IGVsc2UgaWYgKHQuaGFkV2F0ZXIgJiYgdC5ncmFjZVRpbWVyIDw9IDAgJiYgIXRoaXMudHV0b3JpYWxBY3RpdmUpIHtcbiAgICAgICAgICAgIHRvdGFsUG9wRGVsdGEgLT0gMTQ7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSW5zdGl0dXRpb25zIGdlbmVyYXRlIFdpc2RvbSB3aGVuIHdhdGVyZWQgKG9yIHNsb3dlZCBkdXJpbmcgZ3JhY2UgcGVyaW9kKVxuICAgIGZvciAoY29uc3Qga2V5IG9mIFsnbGlicmFyeScsICdvYnNlcnZhdG9yeScsICdob3NwaXRhbCddIGFzIEluc3RpdHV0aW9uS2V5W10pIHtcbiAgICAgIGNvbnN0IGluc3QgPSB0aGlzLmluc3RpdHV0aW9uc1trZXldO1xuICAgICAgY29uc3QgdGlsZSA9IHRoaXMuZ3JpZFtpbnN0LnJvd11baW5zdC5jb2xdO1xuICAgICAgaW5zdC53YXRlcmVkID0gdGlsZS53YXRlcmVkO1xuICAgICAgaW5zdC5pbkdyYWNlID0gIXRpbGUud2F0ZXJlZCAmJiB0aWxlLmdyYWNlVGltZXIgPiAwO1xuICAgICAgaW5zdC5ncmFjZVJlbWFpbmluZyA9IHRpbGUuZ3JhY2VUaW1lcjtcblxuICAgICAgY29uc3QgYmFzZVJhdGUgPSAwLjI4ICsgaW5zdC5sZXZlbCAqIDAuNDg7XG4gICAgICBpZiAoaW5zdC53YXRlcmVkKSB7XG4gICAgICAgIHdpc2RvbVJhdGUgKz0gYmFzZVJhdGU7XG4gICAgICB9IGVsc2UgaWYgKGluc3QuaW5HcmFjZSkge1xuICAgICAgICAvLyBSZXNlYXJjaCBzbG93cyBkb3duIHRlbXBvcmFyaWx5IGR1cmluZyBncmFjZSBwZXJpb2QgKDMwJSBzcGVlZClcbiAgICAgICAgd2lzZG9tUmF0ZSArPSBiYXNlUmF0ZSAqIDAuMztcbiAgICAgIH0gZWxzZSBpZiAodGlsZS5oYWRXYXRlciAmJiAhdGhpcy50dXRvcmlhbEFjdGl2ZSAmJiBpbnN0LmxldmVsID4gMCkge1xuICAgICAgICAvLyBNaWxkIHNjaG9sYXJseSBzZXRiYWNrIGFmdGVyIGdyYWNlIHBlcmlvZCBleHBpcmVzXG4gICAgICAgIHdpc2RvbVJhdGUgLT0gMC4xNTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBcHBseSBkZWx0YXNcbiAgICB0aGlzLmluY29tZVBlclNlYyA9IHRvdGFsSW5jb21lO1xuICAgIHRoaXMudHJlYXN1cnkgPSBNYXRoLm1heCgwLCB0aGlzLnRyZWFzdXJ5ICsgdG90YWxJbmNvbWUgKiBjbGFtcGVkRHQpO1xuXG4gICAgdGhpcy5wb3BEZWx0YVBlclNlYyA9IHRvdGFsUG9wRGVsdGE7XG4gICAgdGhpcy5wb3B1bGF0aW9uID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oOTk5OSwgdGhpcy5wb3B1bGF0aW9uICsgdG90YWxQb3BEZWx0YSAqIGNsYW1wZWREdCkpO1xuICAgIGlmICh0aGlzLnBvcHVsYXRpb24gPiB0aGlzLnBlYWtQb3B1bGF0aW9uKSB7XG4gICAgICB0aGlzLnBlYWtQb3B1bGF0aW9uID0gdGhpcy5wb3B1bGF0aW9uO1xuICAgIH1cblxuICAgIHRoaXMud2lzZG9tID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCB0aGlzLndpc2RvbSArIHdpc2RvbVJhdGUgKiBjbGFtcGVkRHQpKTtcbiAgICB0aGlzLnNjb3JlICs9ICh0b3RhbEluY29tZSAqIDAuNSArIE1hdGgubWF4KDAsIHdpc2RvbVJhdGUpICogMTIpICogY2xhbXBlZER0O1xuXG4gICAgLy8gVHJpZ2dlciBVcGdyYWRlcyBlZHVjYXRpb25hbCBwb3B1cCBvbmNlIHRyZWFzdXJ5IGlzIGhlYWx0aHlcbiAgICBpZiAoXG4gICAgICB0aGlzLnRyZWFzdXJ5ID49IDcwICYmXG4gICAgICAhdGhpcy50dXRvcmlhbEFjdGl2ZSAmJlxuICAgICAgIXRoaXMuc2hvd25Qb3B1cHMuaGFzKCd1cGdyYWRlcycpXG4gICAgKSB7XG4gICAgICB0aGlzLnRyaWdnZXJFZHVQb3B1cCgndXBncmFkZXMnKTtcbiAgICB9XG5cbiAgICAvLyBQZXJpb2RpYyBnZW50bGUgY29pbiBjaGltZSB3aGVuIGVhcm5pbmdcbiAgICBpZiAodG90YWxJbmNvbWUgPiA0KSB7XG4gICAgICB0aGlzLnRheENoaW1lQWNjdW0gKz0gY2xhbXBlZER0O1xuICAgICAgaWYgKHRoaXMudGF4Q2hpbWVBY2N1bSA+PSAxMSkge1xuICAgICAgICB0aGlzLnRheENoaW1lQWNjdW0gPSAwO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcblxuICAgIHRoaXMudWlFbWl0QWNjdW0gKz0gY2xhbXBlZER0O1xuICAgIGlmICh0aGlzLnVpRW1pdEFjY3VtID49IDAuMTUpIHtcbiAgICAgIHRoaXMudWlFbWl0QWNjdW0gPSAwO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZURyZWRnZVNoaXBzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zaGlwcy5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBsZXQgZmxvd0RpcnR5ID0gZmFsc2U7XG5cbiAgICBmb3IgKGNvbnN0IHNoaXAgb2YgdGhpcy5zaGlwcykge1xuICAgICAgLy8gRmluZCBzaWx0aWVzdCBjYW5hbCB0aWxlXG4gICAgICBsZXQgYmVzdFRpbGU6IEdyaWRUaWxlIHwgbnVsbCA9IG51bGw7XG4gICAgICBsZXQgYmVzdFNjb3JlID0gMTg7IC8vIGlnbm9yZSBuZWFybHkgY2xlYW4gdGlsZXNcbiAgICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICAgIGNvbnN0IHQgPSB0aGlzLmdyaWRbcl1bY107XG4gICAgICAgICAgaWYgKHQua2luZCA9PT0gJ2NhbmFsJyAmJiB0LnNpbHQgPiBiZXN0U2NvcmUpIHtcbiAgICAgICAgICAgIGNvbnN0IGJvbnVzID0gdC5ibG9ja2VkID8gNTAgOiAwO1xuICAgICAgICAgICAgaWYgKHQuc2lsdCArIGJvbnVzID4gYmVzdFNjb3JlKSB7XG4gICAgICAgICAgICAgIGJlc3RTY29yZSA9IHQuc2lsdCArIGJvbnVzO1xuICAgICAgICAgICAgICBiZXN0VGlsZSA9IHQ7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChiZXN0VGlsZSkge1xuICAgICAgICBzaGlwLnRhcmdldENvbCA9IGJlc3RUaWxlLmNvbDtcbiAgICAgICAgc2hpcC50YXJnZXRSb3cgPSBiZXN0VGlsZS5yb3c7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGR4ID0gc2hpcC50YXJnZXRDb2wgLSBzaGlwLng7XG4gICAgICBjb25zdCBkeSA9IHNoaXAudGFyZ2V0Um93IC0gc2hpcC55O1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcblxuICAgICAgaWYgKGRpc3QgPiAwLjA4KSB7XG4gICAgICAgIGNvbnN0IHNwZWVkID0gMS42NTtcbiAgICAgICAgc2hpcC54ICs9IChkeCAvIGRpc3QpICogTWF0aC5taW4oZGlzdCwgc3BlZWQgKiBkdCk7XG4gICAgICAgIHNoaXAueSArPSAoZHkgLyBkaXN0KSAqIE1hdGgubWluKGRpc3QsIHNwZWVkICogZHQpO1xuICAgICAgICBzaGlwLmFuZ2xlID0gTWF0aC5hdGFuMihkeSwgZHgpO1xuICAgICAgICBzaGlwLmNvbCA9IE1hdGgucm91bmQoc2hpcC54KTtcbiAgICAgICAgc2hpcC5yb3cgPSBNYXRoLnJvdW5kKHNoaXAueSk7XG4gICAgICB9IGVsc2UgaWYgKGJlc3RUaWxlICYmIGJlc3RUaWxlLnNpbHQgPiAwKSB7XG4gICAgICAgIC8vIEFjdGl2ZWx5IHNjb29wIHNpbHRcbiAgICAgICAgYmVzdFRpbGUuc2lsdCA9IE1hdGgubWF4KDAsIGJlc3RUaWxlLnNpbHQgLSA0OCAqIGR0KTtcbiAgICAgICAgaWYgKGJlc3RUaWxlLmJsb2NrZWQgJiYgYmVzdFRpbGUuc2lsdCA8IDUwKSB7XG4gICAgICAgICAgYmVzdFRpbGUuYmxvY2tlZCA9IGZhbHNlO1xuICAgICAgICAgIGZsb3dEaXJ0eSA9IHRydWU7XG4gICAgICAgICAgdGhpcy5jYW5hbHNEcmVkZ2VkICs9IDE7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZHJlZGdlJyk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBiZXN0VGlsZS5jb2wsIGJlc3RUaWxlLnJvdywgJ0JhcmdlIENsZWFyZWQhJywgJyM1Y2UxZTYnKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChmbG93RGlydHkpIHtcbiAgICAgIHRoaXMucmVjb21wdXRlRmxvdyhmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0VuZENvbmRpdGlvbnMoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAoIXRoaXMuZW5kbGVzc01vZGUgJiYgdGhpcy53aXNkb20gPj0gMTAwKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2VuZG93Jyk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5wb3B1bGF0aW9uIDwgMjAwKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY29udGludWVFbmRsZXNzKCk6IHZvaWQge1xuICAgIHRoaXMuZW5kbGVzc01vZGUgPSB0cnVlO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VpJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBTaW1TbmFwc2hvdCB7XG4gICAgbGV0IHdhdGVyZWRGYXJtcyA9IDA7XG4gICAgbGV0IHdhdGVyZWRDaXRpZXMgPSAwO1xuICAgIGxldCB3YXRlcmVkSW5zdGl0dXRpb25zID0gMDtcbiAgICBsZXQgYmxvY2tlZENvdW50ID0gMDtcblxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMuZ3JpZFtyXVtjXTtcbiAgICAgICAgaWYgKHQua2luZCA9PT0gJ2Zhcm0nICYmIHQud2F0ZXJlZCkgd2F0ZXJlZEZhcm1zKys7XG4gICAgICAgIGlmICh0LmtpbmQgPT09ICdjaXR5JyAmJiB0LndhdGVyZWQpIHdhdGVyZWRDaXRpZXMrKztcbiAgICAgICAgaWYgKFxuICAgICAgICAgICh0LmtpbmQgPT09ICdsaWJyYXJ5JyB8fCB0LmtpbmQgPT09ICdvYnNlcnZhdG9yeScgfHwgdC5raW5kID09PSAnaG9zcGl0YWwnKSAmJlxuICAgICAgICAgIHQud2F0ZXJlZFxuICAgICAgICApIHtcbiAgICAgICAgICB3YXRlcmVkSW5zdGl0dXRpb25zKys7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHQuYmxvY2tlZCkgYmxvY2tlZENvdW50Kys7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogTWF0aC5yb3VuZCh0aGlzLnNjb3JlKSxcbiAgICAgIHRyZWFzdXJ5OiBNYXRoLmZsb29yKHRoaXMudHJlYXN1cnkpLFxuICAgICAgaW5jb21lUGVyU2VjOiBOdW1iZXIodGhpcy5pbmNvbWVQZXJTZWMudG9GaXhlZCgxKSksXG4gICAgICBwb3B1bGF0aW9uOiBNYXRoLnJvdW5kKHRoaXMucG9wdWxhdGlvbiksXG4gICAgICBwZWFrUG9wdWxhdGlvbjogTWF0aC5yb3VuZCh0aGlzLnBlYWtQb3B1bGF0aW9uKSxcbiAgICAgIHBvcERlbHRhUGVyU2VjOiBNYXRoLnJvdW5kKHRoaXMucG9wRGVsdGFQZXJTZWMpLFxuICAgICAgd2lzZG9tOiBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQodGhpcy53aXNkb20pKSxcbiAgICAgIHdlYXRoZXI6IHRoaXMud2VhdGhlcixcbiAgICAgIHdlYXRoZXJUaW1lcjogTWF0aC5jZWlsKHRoaXMud2VhdGhlclRpbWVyKSxcbiAgICAgIGZsb3dVc2VkOiB0aGlzLmZsb3dVc2VkLFxuICAgICAgZmxvd0NhcGFjaXR5OiB0aGlzLmZsb3dDYXBhY2l0eSxcbiAgICAgIGRyZWRnZVNoaXBzOiB0aGlzLnNoaXBzLmxlbmd0aCxcbiAgICAgIGNhbmFsc0RyZWRnZWQ6IHRoaXMuY2FuYWxzRHJlZGdlZCxcbiAgICAgIGVsYXBzZWRTZWNvbmRzOiBOdW1iZXIodGhpcy5lbGFwc2VkU2Vjb25kcy50b0ZpeGVkKDEpKSxcbiAgICAgIHRvb2w6IHRoaXMudG9vbCxcbiAgICAgIHR1dG9yaWFsQWN0aXZlOiB0aGlzLnR1dG9yaWFsQWN0aXZlLFxuICAgICAgdHV0b3JpYWxTdGVwOiB0aGlzLnR1dG9yaWFsU3RlcCxcbiAgICAgIHBhdXNlZEJ5TW9kYWw6IHRoaXMucGF1c2VkQnlNb2RhbCxcbiAgICAgIGVuZGxlc3NNb2RlOiB0aGlzLmVuZGxlc3NNb2RlLFxuICAgICAgd2F0ZXJlZEZhcm1zLFxuICAgICAgd2F0ZXJlZENpdGllcyxcbiAgICAgIHdhdGVyZWRJbnN0aXR1dGlvbnMsXG4gICAgICBibG9ja2VkQ291bnQsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBlbWl0U3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcbmltcG9ydCB7IFRVVE9SSUFMX1NURVBTIH0gZnJvbSAnLi9sZXZlbERhdGEnO1xuaW1wb3J0IHsgQmFnaGRhZFNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgRWR1UG9wdXBEYXRhLCBJbnN0aXR1dGlvbktleSwgU2ltU25hcHNob3QsIFRvb2xNb2RlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBVSUNvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogQmFnaGRhZFNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICAvLyBDYWNoZWQgRE9NIHJlZnNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcbiAgcHJpdmF0ZSB0dXRvcmlhbEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1iYW5uZXInKSE7XG4gIHByaXZhdGUgdG9hc3RBcmVhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LWFyZWEnKSE7XG4gIHByaXZhdGUgZWR1TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LW1vZGFsJykhO1xuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcblxuICBwcml2YXRlIHZhbFRyZWFzdXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC10cmVhc3VyeScpITtcbiAgcHJpdmF0ZSB2YWxJbmNvbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWluY29tZScpITtcbiAgcHJpdmF0ZSB2YWxQb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXBvcCcpITtcbiAgcHJpdmF0ZSB2YWxQb3BEZWx0YSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtcG9wLWRlbHRhJykhO1xuICBwcml2YXRlIHZhbFdpc2RvbVBjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtd2lzZG9tLXBjdCcpITtcbiAgcHJpdmF0ZSB3aXNkb21CYXJGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dpc2RvbS1iYXItZmlsbCcpITtcbiAgcHJpdmF0ZSBzdGF0V2VhdGhlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXdlYXRoZXInKSE7XG4gIHByaXZhdGUgaWNvbldlYXRoZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaWNvbi13ZWF0aGVyJykhO1xuICBwcml2YXRlIGxibFdlYXRoZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLXdlYXRoZXInKSE7XG4gIHByaXZhdGUgdmFsRmxvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtZmxvdycpITtcblxuICBwcml2YXRlIHR1dFN0ZXBMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcC1sYWJlbCcpITtcbiAgcHJpdmF0ZSB0dXRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdGl0bGUnKSE7XG4gIHByaXZhdGUgdHV0RGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtZGVzYycpITtcbiAgcHJpdmF0ZSBidG5UdXROZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtbmV4dCcpITtcblxuICBwcml2YXRlIGNvc3REcmVkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29zdC1kcmVkZ2UnKSE7XG4gIHByaXZhdGUgdmFsU2hpcHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXNoaXBzJykhO1xuICBwcml2YXRlIGNvc3RTaGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nvc3Qtc2hpcCcpITtcbiAgcHJpdmF0ZSBidG5CdXlTaGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1idXktc2hpcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSE7XG5cbiAgcHJpdmF0ZSBlZHVLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LWtpY2tlcicpITtcbiAgcHJpdmF0ZSBlZHVUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtdGl0bGUnKSE7XG4gIHByaXZhdGUgZWR1Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtYm9keScpITtcbiAgcHJpdmF0ZSBlZHVWb2NhYiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtdm9jYWInKSE7XG5cbiAgcHJpdmF0ZSBlbmRLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWtpY2tlcicpITtcbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtYm9keScpITtcbiAgcHJpdmF0ZSBlbmRQb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXBvcCcpITtcbiAgcHJpdmF0ZSBlbmRXaXNkb20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXdpc2RvbScpITtcbiAgcHJpdmF0ZSBlbmREcmVkZ2VkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1kcmVkZ2VkJykhO1xuICBwcml2YXRlIGVuZFJhbmsgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXJhbmsnKSE7XG4gIHByaXZhdGUgYnRuRW5kbGVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZW5kbGVzcycpITtcblxuICBjb25zdHJ1Y3RvcihzaW06IEJhZ2hkYWRTaW11bGF0aW9uLCBhdWRpbzogQXVkaW9NYW5hZ2VyKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgdGhpcy5iaW5kRE9NRXZlbnRzKCk7XG4gICAgdGhpcy5iaW5kU2ltRXZlbnRzKCk7XG4gICAgdGhpcy5zeW5jTXV0ZUljb24oKTtcbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgZW5zdXJlQXVkaW9TdGFydGVkKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjQyLCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRET01FdmVudHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5zdXJlQXVkaW9TdGFydGVkKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydEdhbWUoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1za2lwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSh0cnVlKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LXNraXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5za2lwVHV0b3JpYWwoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LW5leHQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5hZHZhbmNlVHV0b3JpYWxDb250aW51ZSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgIHRoaXMuc2ltLnRyaWdnZXJFZHVQb3B1cCgnZ3VpZGUnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5zdXJlQXVkaW9TdGFydGVkKCk7XG4gICAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc3luY011dGVJY29uKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVkdS1jbG9zZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZWR1TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5jbG9zZUVkdVBvcHVwKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVuZGxlc3MnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uY29udGludWVFbmRsZXNzKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uc3RhcnRHYW1lKHRydWUpO1xuICAgIH0pO1xuXG4gICAgLy8gVG9vbCBidXR0b25zXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXRvb2xdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZW5zdXJlQXVkaW9TdGFydGVkKCk7XG4gICAgICAgIGNvbnN0IHRvb2wgPSBidG4uZGF0YXNldC50b29sIGFzIFRvb2xNb2RlO1xuICAgICAgICB0aGlzLnNpbS5zZXRUb29sKHRvb2wpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkJ1eVNoaXAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuc3VyZUF1ZGlvU3RhcnRlZCgpO1xuICAgICAgdGhpcy5zaW0uYnV5RHJlZGdlU2hpcCgpO1xuICAgIH0pO1xuXG4gICAgLy8gSW5zdGl0dXRpb24gZW5kb3dtZW50IGJ1dHRvbnNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtaW5zdF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5lbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgICAgY29uc3Qga2V5ID0gYnRuLmRhdGFzZXQuaW5zdCBhcyBJbnN0aXR1dGlvbktleTtcbiAgICAgICAgdGhpcy5zaW0uZnVuZEluc3RpdHV0aW9uKGtleSk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgaWYgKGUua2V5ID09PSAnMScpIHRoaXMuc2ltLnNldFRvb2woJ3JvdXRlJyk7XG4gICAgICBlbHNlIGlmIChlLmtleSA9PT0gJzInKSB0aGlzLnNpbS5zZXRUb29sKCdkcmVkZ2UnKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMycpIHRoaXMuc2ltLnNldFRvb2woJ3JlaW5mb3JjZScpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ20nKSB7XG4gICAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLnN5bmNNdXRlSWNvbigpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnaCcpIHtcbiAgICAgICAgdGhpcy5zaW0udHJpZ2dlckVkdVBvcHVwKCdndWlkZScpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScgJiYgdGhpcy5zaW0ucGF1c2VkQnlNb2RhbCkge1xuICAgICAgICB0aGlzLmVkdU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICB0aGlzLnNpbS5jbG9zZUVkdVBvcHVwKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTaW1FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIChzbmFwKSA9PiB0aGlzLnJlbmRlcihzbmFwKSk7XG4gICAgdGhpcy5zaW0ub24oJ3NmeCcsIChrZXkpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIHsgaml0dGVyOiAwLjA1IH0pO1xuICAgIH0pO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2csIHdhcm4pID0+IHRoaXMuc2hvd1RvYXN0KG1zZywgISF3YXJuKSk7XG4gICAgdGhpcy5zaW0ub24oJ2VkdVBvcHVwJywgKHBvcHVwKSA9PiB0aGlzLnNob3dFZHVNb2RhbChwb3B1cCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jTXV0ZUljb24oKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobXNnOiBzdHJpbmcsIHdhcm4gPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RBcmVhLmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBwaWxsLmNsYXNzTmFtZSA9IGB0b2FzdC1waWxsJHt3YXJuID8gJyB3YXJuJyA6ICcnfWA7XG4gICAgcGlsbC50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLnRvYXN0QXJlYS5hcHBlbmRDaGlsZChwaWxsKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVvdXQgIT09IG51bGwpIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVvdXQpO1xuICAgIHRoaXMudG9hc3RUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEFyZWEuaW5uZXJIVE1MID0gJyc7XG4gICAgfSwgMzQwMCk7XG4gIH1cblxuICBwcml2YXRlIHNob3dFZHVNb2RhbChwb3B1cDogRWR1UG9wdXBEYXRhKTogdm9pZCB7XG4gICAgdGhpcy5lZHVLaWNrZXIudGV4dENvbnRlbnQgPSBwb3B1cC5raWNrZXI7XG4gICAgdGhpcy5lZHVUaXRsZS50ZXh0Q29udGVudCA9IHBvcHVwLnRpdGxlO1xuICAgIHRoaXMuZWR1Qm9keS50ZXh0Q29udGVudCA9IHBvcHVwLmJvZHk7XG4gICAgdGhpcy5lZHVWb2NhYi5pbm5lckhUTUwgPSBwb3B1cC52b2NhYjtcbiAgICB0aGlzLmVkdU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXIoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1RpdGxlID0gc25hcC5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuXG4gICAgLy8gVG9wIHN0YXRzXG4gICAgdGhpcy52YWxUcmVhc3VyeS50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnRyZWFzdXJ5KTtcbiAgICB0aGlzLnZhbEluY29tZS50ZXh0Q29udGVudCA9IGArJHtzbmFwLmluY29tZVBlclNlY30vc2A7XG4gICAgdGhpcy52YWxQb3AudGV4dENvbnRlbnQgPSBzbmFwLnBvcHVsYXRpb24udG9Mb2NhbGVTdHJpbmcoJ2VuLVVTJyk7XG4gICAgdGhpcy52YWxQb3BEZWx0YS50ZXh0Q29udGVudCA9XG4gICAgICBzbmFwLnBvcERlbHRhUGVyU2VjID49IDAgPyBgKyR7c25hcC5wb3BEZWx0YVBlclNlY31gIDogYCR7c25hcC5wb3BEZWx0YVBlclNlY31gO1xuICAgIHRoaXMudmFsUG9wRGVsdGEuY2xhc3NOYW1lID0gYHN0YXQtc3ViICR7c25hcC5wb3BEZWx0YVBlclNlYyA+PSAwID8gJ3BvcycgOiAnbmVnJ31gO1xuXG4gICAgdGhpcy52YWxXaXNkb21QY3QudGV4dENvbnRlbnQgPSBgJHtzbmFwLndpc2RvbX0lYDtcbiAgICB0aGlzLndpc2RvbUJhckZpbGwuc3R5bGUud2lkdGggPSBgJHtzbmFwLndpc2RvbX0lYDtcblxuICAgIGNvbnN0IGlzRHJvdWdodCA9IHNuYXAud2VhdGhlciA9PT0gJ2Ryb3VnaHQnO1xuICAgIHRoaXMuc3RhdFdlYXRoZXIuY2xhc3NMaXN0LnRvZ2dsZSgnZHJvdWdodC1hY3RpdmUnLCBpc0Ryb3VnaHQpO1xuICAgIHRoaXMuaWNvbldlYXRoZXIudGV4dENvbnRlbnQgPSBpc0Ryb3VnaHQgPyAnXHUyNjAwXHVGRTBGJyA6ICdcdUQ4M0NcdURGMEEnO1xuICAgIHRoaXMubGJsV2VhdGhlci50ZXh0Q29udGVudCA9IGlzRHJvdWdodFxuICAgICAgPyBgRHJvdWdodCAoJHtzbmFwLndlYXRoZXJUaW1lcn1zKWBcbiAgICAgIDogJ1RpZ3JpcyBOb3JtYWwnO1xuICAgIHRoaXMudmFsRmxvdy50ZXh0Q29udGVudCA9IGAke3NuYXAuZmxvd1VzZWR9LyR7c25hcC5mbG93Q2FwYWNpdHl9YDtcblxuICAgIC8vIFR1dG9yaWFsIEJhbm5lclxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNuYXAudHV0b3JpYWxBY3RpdmUgJiYgc25hcC50dXRvcmlhbFN0ZXAgPCBUVVRPUklBTF9TVEVQUy5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1tzbmFwLnR1dG9yaWFsU3RlcF07XG4gICAgICB0aGlzLnR1dG9yaWFsQmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy50dXRTdGVwTGFiZWwudGV4dENvbnRlbnQgPSBgR3VpZGVkIFR1dG9yaWFsIFx1MjAyMiBTdGVwICR7c3RlcC5pbmRleCArIDF9IG9mICR7VFVUT1JJQUxfU1RFUFMubGVuZ3RofWA7XG4gICAgICB0aGlzLnR1dFRpdGxlLnRleHRDb250ZW50ID0gc3RlcC50aXRsZTtcbiAgICAgIHRoaXMudHV0RGVzYy50ZXh0Q29udGVudCA9IHN0ZXAuZGVzYztcbiAgICAgIHRoaXMuYnRuVHV0TmV4dC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc3RlcC5yZXF1aXJlc0NvbnRpbnVlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBUb29sIHNlbGVjdGlvblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS10b29sXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGJ0bi5kYXRhc2V0LnRvb2wgPT09IHNuYXAudG9vbCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNvc3REcmVkZ2UudGV4dENvbnRlbnQgPSBgJHt0aGlzLnNpbS5nZXREcmVkZ2VDb3N0KCl9Z2A7XG4gICAgdGhpcy52YWxTaGlwcy50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmRyZWRnZVNoaXBzKTtcbiAgICBjb25zdCBuZXh0U2hpcENvc3QgPSB0aGlzLnNpbS5nZXROZXh0U2hpcENvc3QoKTtcbiAgICBpZiAobmV4dFNoaXBDb3N0ID09PSBudWxsKSB7XG4gICAgICB0aGlzLmNvc3RTaGlwLnRleHRDb250ZW50ID0gJ01heCBGbGVldCc7XG4gICAgICB0aGlzLmJ0bkJ1eVNoaXAuZGlzYWJsZWQgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNvc3RTaGlwLnRleHRDb250ZW50ID0gYCR7bmV4dFNoaXBDb3N0fWcgQXV0b2A7XG4gICAgICB0aGlzLmJ0bkJ1eVNoaXAuZGlzYWJsZWQgPSBzbmFwLnRyZWFzdXJ5IDwgbmV4dFNoaXBDb3N0O1xuICAgIH1cblxuICAgIC8vIEluc3RpdHV0aW9uIGVuZG93bWVudCBidXR0b25zXG4gICAgY29uc3QgYWN0aXZlVHV0QnRuID1cbiAgICAgIHNuYXAudHV0b3JpYWxBY3RpdmUgJiYgc25hcC50dXRvcmlhbFN0ZXAgPCBUVVRPUklBTF9TVEVQUy5sZW5ndGhcbiAgICAgICAgPyBUVVRPUklBTF9TVEVQU1tzbmFwLnR1dG9yaWFsU3RlcF0uaGlnaGxpZ2h0QnV0dG9uSWRcbiAgICAgICAgOiB1bmRlZmluZWQ7XG5cbiAgICBmb3IgKGNvbnN0IGtleSBvZiBbJ2xpYnJhcnknLCAnb2JzZXJ2YXRvcnknLCAnaG9zcGl0YWwnXSBhcyBJbnN0aXR1dGlvbktleVtdKSB7XG4gICAgICBjb25zdCBpbnN0ID0gdGhpcy5zaW0uaW5zdGl0dXRpb25zW2tleV07XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgZW5kb3ctJHtrZXl9YCkgYXMgSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsO1xuICAgICAgY29uc3QgbHZFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBsdi0ke2tleX1gKTtcbiAgICAgIGNvbnN0IGNvc3RFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBjb3N0LSR7a2V5fWApO1xuICAgICAgaWYgKCFidG4gfHwgIWx2RWwgfHwgIWNvc3RFbCkgY29udGludWU7XG5cbiAgICAgIGx2RWwudGV4dENvbnRlbnQgPSBTdHJpbmcoaW5zdC5sZXZlbCk7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnd2F0ZXJlZCcsIGluc3Qud2F0ZXJlZCk7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnZ3JhY2UnLCBpbnN0LmluR3JhY2UpO1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2hpZ2hsaWdodC1wdWxzZScsIGFjdGl2ZVR1dEJ0biA9PT0gYGVuZG93LSR7a2V5fWApO1xuXG4gICAgICBjb25zdCBjb3N0ID0gdGhpcy5zaW0uZ2V0RW5kb3dDb3N0KGtleSk7XG4gICAgICBpZiAoY29zdCA9PT0gbnVsbCkge1xuICAgICAgICBjb3N0RWwudGV4dENvbnRlbnQgPSAnTWF4IFRpZXIgXHUyNjA1JztcbiAgICAgICAgYnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIH0gZWxzZSBpZiAoIWluc3Qud2F0ZXJlZCkge1xuICAgICAgICBjb3N0RWwudGV4dENvbnRlbnQgPSBpbnN0LmluR3JhY2UgPyBgR3JhY2UgJHtNYXRoLmNlaWwoaW5zdC5ncmFjZVJlbWFpbmluZyl9c2AgOiAnTmVlZHMgV2F0ZXInO1xuICAgICAgICBidG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29zdEVsLnRleHRDb250ZW50ID0gYEZ1bmQgJHtjb3N0fWdgO1xuICAgICAgICBidG4uZGlzYWJsZWQgPSBzbmFwLnRyZWFzdXJ5IDwgY29zdDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWaWN0b3J5IC8gR2FtZW92ZXIgTW9kYWxcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JyB8fCBzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgY29uc3QgaXNXaW4gPSBzbmFwLnNjcmVlbiA9PT0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5lbmRLaWNrZXIudGV4dENvbnRlbnQgPSBpc1dpbiA/ICdHb2xkZW4gQWdlIEFjaGlldmVkJyA6ICdJcnJpZ2F0aW9uIENyaXNpcyc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gaXNXaW5cbiAgICAgICAgPyAnVGhlIEhvdXNlIG9mIFdpc2RvbSBGbG91cmlzaGVzISdcbiAgICAgICAgOiAnQmFnaGRhZCBOZWVkcyBTdHJvbmdlciBDYW5hbHMnO1xuICAgICAgdGhpcy5lbmRCb2R5LnRleHRDb250ZW50ID0gaXNXaW5cbiAgICAgICAgPyAnVGhyb3VnaCB3aXNlIHNsdWljZSByYXRpb25pbmcsIGRpbGlnZW50IHNpbHQgZHJlZGdpbmcsIGFuZCBnZW5lcm91cyBzY2hvbGFybHkgZW5kb3dtZW50cywgeW91ciBjYW5hbHMgc3VzdGFpbmVkIEJhZ2hkYWRcXCdzIGNyb3BzLCBjaXRpemVucywgYW5kIHRoZSBsZWdlbmRhcnkgSG91c2Ugb2YgV2lzZG9tISdcbiAgICAgICAgOiAnRXh0ZW5kZWQgZHJvdWdodHMgYW5kIGJsb2NrZWQgY2FuYWxzIGNhdXNlZCBCYWdoZGFkXFwncyBwb3B1bGF0aW9uIHRvIGRlY2xpbmUgYmVsb3cgc3VzdGFpbmFibGUgbGV2ZWxzLiBUcnkgcmVpbmZvcmNpbmcgYnVzeSBjYW5hbHMgd2l0aCBzdG9uZSBhbmQgY2xvc2luZyBTbHVpY2UgR2F0ZXMgZHVyaW5nIGRyb3VnaHRzISc7XG4gICAgICB0aGlzLmVuZFBvcC50ZXh0Q29udGVudCA9IHNuYXAucGVha1BvcHVsYXRpb24udG9Mb2NhbGVTdHJpbmcoJ2VuLVVTJyk7XG4gICAgICB0aGlzLmVuZFdpc2RvbS50ZXh0Q29udGVudCA9IGAke3NuYXAud2lzZG9tfSVgO1xuICAgICAgdGhpcy5lbmREcmVkZ2VkLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuY2FuYWxzRHJlZGdlZCk7XG4gICAgICB0aGlzLmVuZFJhbmsudGV4dENvbnRlbnQgPSBpc1dpblxuICAgICAgICA/IHNuYXAucGVha1BvcHVsYXRpb24gPj0gMjIwMFxuICAgICAgICAgID8gJ0dyYW5kIFZpemllcidcbiAgICAgICAgICA6ICdNYXN0ZXIgRW5naW5lZXInXG4gICAgICAgIDogJ0FwcHJlbnRpY2UnO1xuICAgICAgdGhpcy5idG5FbmRsZXNzLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1dpbik7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdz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
