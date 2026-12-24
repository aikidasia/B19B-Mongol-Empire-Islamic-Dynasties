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

  // ../tmp/pf-build-phaser-shim-i2ddcc/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-i2ddcc/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/SoundController.ts
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.65,
        muteStorageKey: "kyzylkum_oasis_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_desert_campaign.mp3",
        click: "assets/audio/sfx_click.wav",
        day_advance: "assets/audio/sfx_day_advance.wav",
        dispatch: "assets/audio/sfx_dispatch.wav",
        water: "assets/audio/sfx_water.wav",
        sandstorm: "assets/audio/sfx_sandstorm.wav",
        patrol: "assets/audio/sfx_patrol.wav",
        victory: "assets/audio/sfx_victory.wav",
        defeat: "assets/audio/sfx_defeat.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.32, fadeMs: 600 });
      }
    }
    playSfx(key, rate = 1) {
      this.audio.unlock();
      this.audio.playSfx(key, { rate, jitter: 0.04 });
    }
    toggleMute() {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      if (!muted && !this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.32, fadeMs: 300 });
      }
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/data/campaignData.ts
  var TARGET_WINDOW_START = 14;
  var TARGET_WINDOW_END = 16;
  var MAX_CAMPAIGN_DAYS = 18;
  var CONVERGENCE_POINT = { x: 0.67, y: 0.48 };
  var RIVER_FORTRESSES = [
    { id: "citadel_main", name: "River Citadel", pos: { x: 0.77, y: 0.46 }, main: true },
    { id: "bastion_north", name: "Northern Watch", pos: { x: 0.74, y: 0.21 } },
    { id: "bastion_south", name: "Southern Watch", pos: { x: 0.76, y: 0.76 } }
  ];
  var RIVER_BOOMS = [
    { id: "boom_north", label: "Iron River Boom", a: { x: 0.71, y: 0.34 }, b: { x: 0.79, y: 0.32 } },
    { id: "boom_south", label: "Chain Barrier", a: { x: 0.72, y: 0.62 }, b: { x: 0.8, y: 0.6 } }
  ];
  function createInitialColumns() {
    return [
      {
        id: "north",
        name: "Northern Steppe Column",
        shortName: "Northern",
        color: "#F2C94C",
        colorHex: 15911244,
        waypoints: [
          { x: 0.09, y: 0.22 },
          { x: 0.28, y: 0.19 },
          { x: 0.51, y: 0.25 },
          { x: 0.64, y: 0.36 },
          { ...CONVERGENCE_POINT }
        ],
        totalDistance: 12.6,
        distanceTraveled: 0,
        progress: 0,
        water: 86,
        maxWater: 100,
        morale: 92,
        pace: "normal",
        rationing: false,
        arrivedDay: null,
        projectedArrivalDay: 14,
        dailyWaterUse: 12,
        dailySpeed: 0.95,
        inSandstorm: false,
        delayedByPatrol: false,
        syncBonusDays: 0
      },
      {
        id: "center",
        name: "Central Oasis Column",
        shortName: "Central",
        color: "#4ECDC4",
        colorHex: 5164484,
        waypoints: [
          { x: 0.08, y: 0.5 },
          { x: 0.3, y: 0.47 },
          { x: 0.52, y: 0.49 },
          { ...CONVERGENCE_POINT }
        ],
        totalDistance: 11.4,
        distanceTraveled: 0,
        progress: 0,
        water: 82,
        maxWater: 100,
        morale: 95,
        pace: "normal",
        rationing: false,
        arrivedDay: null,
        projectedArrivalDay: 13,
        dailyWaterUse: 12,
        dailySpeed: 0.95,
        inSandstorm: false,
        delayedByPatrol: false,
        syncBonusDays: 0
      },
      {
        id: "south",
        name: "Southern Dune Column",
        shortName: "Southern",
        color: "#F28B50",
        colorHex: 15895376,
        waypoints: [
          { x: 0.1, y: 0.77 },
          { x: 0.32, y: 0.74 },
          { x: 0.53, y: 0.67 },
          { x: 0.65, y: 0.58 },
          { ...CONVERGENCE_POINT }
        ],
        totalDistance: 13.8,
        distanceTraveled: 0,
        progress: 0,
        water: 88,
        maxWater: 100,
        morale: 90,
        pace: "normal",
        rationing: false,
        arrivedDay: null,
        projectedArrivalDay: 16,
        dailyWaterUse: 13,
        dailySpeed: 0.92,
        inSandstorm: false,
        delayedByPatrol: false,
        syncBonusDays: 0
      }
    ];
  }
  function createInitialOases() {
    return [
      {
        id: "oasis_n1",
        name: "Syr Steppe Well",
        columnId: "north",
        routeProgress: 0.31,
        pos: { x: 0.28, y: 0.19 },
        maxCapacity: 55,
        remainingWater: 55,
        scouted: true,
        bonusUnlocked: false,
        visited: false
      },
      {
        id: "oasis_n2",
        name: "Uchkuduk Spring",
        columnId: "north",
        routeProgress: 0.67,
        pos: { x: 0.51, y: 0.25 },
        maxCapacity: 50,
        remainingWater: 50,
        scouted: false,
        bonusUnlocked: false,
        visited: false
      },
      {
        id: "oasis_c1",
        name: "Tamdybulak Pool",
        columnId: "center",
        routeProgress: 0.34,
        pos: { x: 0.3, y: 0.47 },
        maxCapacity: 52,
        remainingWater: 52,
        scouted: true,
        bonusUnlocked: false,
        visited: false
      },
      {
        id: "oasis_c2",
        name: "Zarafshan Cistern",
        columnId: "center",
        routeProgress: 0.69,
        pos: { x: 0.52, y: 0.49 },
        maxCapacity: 46,
        remainingWater: 46,
        scouted: false,
        bonusUnlocked: false,
        visited: false
      },
      {
        id: "oasis_s1",
        name: "Karakul Wells",
        columnId: "south",
        routeProgress: 0.32,
        pos: { x: 0.32, y: 0.74 },
        maxCapacity: 58,
        remainingWater: 58,
        scouted: true,
        bonusUnlocked: false,
        visited: false
      },
      {
        id: "oasis_s2",
        name: "Amu Dune Basin",
        columnId: "south",
        routeProgress: 0.66,
        pos: { x: 0.53, y: 0.67 },
        maxCapacity: 54,
        remainingWater: 54,
        scouted: false,
        bonusUnlocked: false,
        visited: false
      }
    ];
  }
  function createInitialSandstorms() {
    return [
      {
        id: "storm_central",
        name: "Kyzylkum Dust Front",
        center: { x: 0.42, y: 0.48 },
        radius: 0.14,
        affectedColumns: ["center"],
        warningDay: 4,
        startDay: 5,
        endDay: 6
      },
      {
        id: "storm_north_south",
        name: "Red Sands Gale",
        center: { x: 0.57, y: 0.31 },
        radius: 0.15,
        affectedColumns: ["north", "center"],
        warningDay: 9,
        startDay: 10,
        endDay: 11
      }
    ];
  }
  function createInitialPatrols() {
    return [
      {
        id: "patrol_north",
        name: "Northern Border Riders",
        route: [
          { x: 0.64, y: 0.24 },
          { x: 0.68, y: 0.39 },
          { x: 0.58, y: 0.35 }
        ],
        phase: 0.1,
        pos: { x: 0.64, y: 0.24 },
        dangerRadius: 0.085
      },
      {
        id: "patrol_south",
        name: "Riverbank Watch Patrol",
        route: [
          { x: 0.66, y: 0.68 },
          { x: 0.59, y: 0.57 },
          { x: 0.68, y: 0.54 }
        ],
        phase: 0.5,
        pos: { x: 0.66, y: 0.68 },
        dangerRadius: 0.085
      }
    ];
  }
  var TUTORIAL_STEPS = [
    {
      step: 1,
      total: 4,
      title: "Welcome, Operational Logistics Historian!",
      body: "Heavy iron river booms and fortified citadels block the river on the east side of the map. To bypass these defenses, you must guide three independent columns across the Kyzylkum Desert so they converge together at the River Flank Crossing.",
      tip: "Goal: Bring all 3 columns to the gold Convergence Crossing during Days 14\u201316 with water remaining."
    },
    {
      step: 2,
      total: 4,
      title: "Read the Synchronized Date Track",
      body: "At the bottom of the screen, each column has its own timeline bar. The glowing gold zone marks Days 14\u201316 (your Target Window). The bright pin on each bar shows each column\u2019s Projected Arrival Day.",
      tip: "If one column arrives too early or too late (more than 2 days apart), the defenders can defeat them one by one!"
    },
    {
      step: 3,
      total: 4,
      title: "Manage Oasis Water Budgets & Pace",
      body: "Click any column on the map or timeline to open its Command Card. Choose Hold, March, or Forced March to speed up or slow down. Toggle Water Rationing to save 35% water each day at a slight cost to speed and morale.",
      tip: "Columns automatically refill water when they reach an Oasis\u2014but each oasis holds a limited supply!"
    },
    {
      step: 4,
      total: 4,
      title: "Scout Dispatches & Advance Day",
      body: 'Send fast Relay Riders to scout unknown eastern oases (revealing exact water and finding hidden cisterns) or to sync schedules with another column. When your orders are ready, click "Advance Day" to march forward!',
      tip: "Watch for forecasted sandstorms and roving border patrols along the eastern approaches."
    }
  ];
  var CONCEPT_POPUPS = {
    river_boom: {
      id: "river_boom",
      kicker: "Historical Engineering",
      title: "River Booms & Chain Barriers",
      body: "Defenders stretched heavy iron chains and floating timber booms across the river between fortified towers. Boats could not sail past without being stopped under arrow fire\u2014which is why armies had to master overland desert convergence instead.",
      realWorld: "Real-World Connection: When a main highway or shipping canal is blocked, logistics planners design alternative multi-route detours so shipments still arrive together."
    },
    water_rationing: {
      id: "water_rationing",
      kicker: "Resource Trade-Off",
      title: "Water Rationing Active",
      body: "Rationing reduces a column\u2019s daily water use by 35%, stretching reserves across dry stretches between oases. However, smaller rations slightly reduce marching speed and morale, so balance speed against survival.",
      realWorld: "Real-World Connection: Rationing is like pacing your battery, budget, or food on a multi-day backpacking trip\u2014saving resources today prevents running out before the next refill."
    },
    scout_dispatch: {
      id: "scout_dispatch",
      kicker: "Information Logistics",
      title: "Relay Rider Dispatches",
      body: "Fast relay riders carry messages between independent desert columns or ride ahead to inspect oases. Scouting an oasis reveals its exact water capacity and unlocks a +15% hidden cistern bonus, while Sync Relays align two columns\u2019 timing.",
      realWorld: "Real-World Connection: Modern supply chains rely on live tracking updates and advance warehouse checks so teams don\u2019t arrive at an empty depot or wait idle."
    },
    sandstorm: {
      id: "sandstorm",
      kicker: "Weather Disruption",
      title: "Sudden Kyzylkum Sandstorm!",
      body: 'High desert winds whip up blinding red dust across the dunes. Columns that keep marching inside a sandstorm move at less than half speed and burn +40% extra water. Switching a column to "Hold & Shelter" protects its water reserves until the skies clear.',
      realWorld: 'Real-World Connection: Airline schedulers and disaster-relief planners build "buffer days" into timelines so sudden storms don\u2019t collapse the whole schedule.'
    },
    border_patrol: {
      id: "border_patrol",
      kicker: "Route Security",
      title: "Roving Border Patrols",
      body: "Border watch riders sweep the eastern approaches near the river. If a patrol crosses a relay rider\u2019s path, the dispatch can be intercepted! Columns marching right through a patrol zone also lose time evading skirmishers.",
      realWorld: "Real-World Connection: Risk management means checking route hazards before dispatching couriers or convoys\u2014and timing departures when corridors are clear."
    },
    logistics_ledger: {
      id: "logistics_ledger",
      kicker: "Operational Workflow",
      title: "Operational Logistics Ledger Unlocked",
      body: "As your columns close in on the river, open the Logistics Ledger (top-right) to run a full Sync Check: compare every column\u2019s daily water burn rate, days of reserve left, and arrival spread in one table.",
      realWorld: "Real-World Connection: Project managers use synchronized schedules and resource ledgers (like Gantt charts) to keep multiple independent teams hitting the same deadline."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Multi-Column Convergence",
      definition: "Sending separate groups along different routes so they all meet at the exact same destination within a narrow time window."
    },
    {
      term: "Oasis Water Budget",
      definition: "Calculating how much water each group carries, how much it drinks per day, and how much the next desert spring can refill."
    },
    {
      term: "Water Rationing",
      definition: "Carefully limiting daily water portions so supplies last longer, trading a bit of speed and comfort for survival."
    },
    {
      term: "Relay Dispatch",
      definition: "Fast mounted messengers who carry schedule updates between columns or check oasis water levels ahead of the main force."
    },
    {
      term: "River Boom",
      definition: "A heavy iron chain or floating log barrier stretched across a river to block boats from sailing past a fortress."
    },
    {
      term: "Sync Variance (Spread)",
      definition: "The number of days between the first column\u2019s arrival and the last column\u2019s arrival. Keeping spread at 2 days or less achieves true convergence."
    }
  ];
  function interpolateWaypoints(waypoints, t) {
    const clamped = Math.max(0, Math.min(1, t));
    if (waypoints.length === 0) return { x: 0.5, y: 0.5 };
    if (waypoints.length === 1) return { ...waypoints[0] };
    const segLengths = [];
    let total = 0;
    for (let i = 0; i < waypoints.length - 1; i++) {
      const dx = waypoints[i + 1].x - waypoints[i].x;
      const dy = waypoints[i + 1].y - waypoints[i].y;
      const len = Math.hypot(dx, dy);
      segLengths.push(len);
      total += len;
    }
    if (total <= 1e-4) return { ...waypoints[0] };
    let targetDist = clamped * total;
    for (let i = 0; i < segLengths.length; i++) {
      if (targetDist <= segLengths[i] || i === segLengths.length - 1) {
        const localT = segLengths[i] > 0 ? targetDist / segLengths[i] : 0;
        return {
          x: waypoints[i].x + (waypoints[i + 1].x - waypoints[i].x) * localT,
          y: waypoints[i].y + (waypoints[i + 1].y - waypoints[i].y) * localT
        };
      }
      targetDist -= segLengths[i];
    }
    return { ...waypoints[waypoints.length - 1] };
  }
  function getColumnPosition(col) {
    return interpolateWaypoints(col.waypoints, col.progress);
  }
  function getColumnById(columns, id) {
    return columns.find((c) => c.id === id) ?? columns[0];
  }

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    engine;
    snapshot;
    mapImage;
    routeGraphics;
    boomGraphics;
    stormGraphics;
    convergenceGlow;
    convergenceLabel;
    compassRose;
    columnVisuals = /* @__PURE__ */ new Map();
    oasisVisuals = /* @__PURE__ */ new Map();
    patrolSprites = /* @__PURE__ */ new Map();
    dispatchSprites = /* @__PURE__ */ new Map();
    fortressSprites = [];
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    elapsed = 0;
    onEngineChange = (snap) => {
      this.snapshot = snap;
      this.syncVisuals(false);
    };
    onWaterRefill = (payload) => {
      const oasis = this.snapshot?.oases.find((o) => o.id === payload.oasisId);
      if (!oasis) return;
      const p = this.toScreen(oasis.pos);
      const txt = this.add.text(p.x, p.y - 24, `+${payload.amount} Water`, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "13px",
        color: "#8CE7FF",
        stroke: "#122644",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(60);
      this.tweens.add({
        targets: txt,
        y: p.y - 58,
        alpha: 0,
        duration: 1100,
        ease: "Cubic.Out",
        onComplete: () => txt.destroy()
      });
    };
    onResize = () => {
      this.updateLayout();
      this.syncVisuals(true);
    };
    constructor() {
      super("MapScene");
    }
    bindEngine(engine) {
      this.engine = engine;
    }
    preload() {
      this.load.image("kyzylkum_map", "assets/backgrounds/kyzylkum_map.png");
      this.load.image("column_marker", "assets/sprites/column_marker.png");
      this.load.image("oasis_marker", "assets/sprites/oasis_marker.png");
      this.load.image("fortress_river", "assets/sprites/fortress_river.png");
      this.load.image("scout_rider", "assets/sprites/scout_rider.png");
      this.load.image("patrol_marker", "assets/sprites/patrol_marker.png");
      this.load.image("compass_rose", "assets/sprites/compass_rose.png");
    }
    create() {
      if (!this.engine) {
        throw new Error("MapScene requires CampaignEngine bound before boot");
      }
      this.snapshot = this.engine.getSnapshot();
      this.mapImage = this.add.image(0, 0, "kyzylkum_map").setOrigin(0, 0).setDepth(0);
      this.routeGraphics = this.add.graphics().setDepth(10);
      this.boomGraphics = this.add.graphics().setDepth(15);
      this.stormGraphics = this.add.graphics().setDepth(42);
      this.convergenceGlow = this.add.circle(0, 0, 26, 13938487, 0.28).setStrokeStyle(3, 16773304, 0.95).setDepth(18);
      this.convergenceLabel = this.add.text(0, 0, "CONVERGENCE\nCROSSING", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        color: "#FFF6D8",
        backgroundColor: "#122644",
        padding: { x: 6, y: 3 },
        align: "center"
      }).setOrigin(0.5, 0).setDepth(28);
      this.fortressSprites = [];
      for (const fort of RIVER_FORTRESSES) {
        const c = this.add.container(0, 0).setDepth(22);
        const img = this.add.image(0, 0, "fortress_river").setScale(fort.main ? 0.3 : 0.21).setInteractive({ useHandCursor: true });
        img.on("pointerdown", () => {
          if (this.snapshot.screen === "playing") {
            this.engine.triggerConceptPopup("river_boom", true);
          }
        });
        const lbl = this.add.text(0, fort.main ? 36 : 26, fort.name, {
          fontFamily: "Spectral, serif",
          fontStyle: "bold",
          fontSize: fort.main ? "12px" : "11px",
          color: "#FFF4D4",
          stroke: "#122644",
          strokeThickness: 3
        }).setOrigin(0.5, 0);
        c.add([img, lbl]);
        c.setData("pos", fort.pos);
        this.fortressSprites.push(c);
      }
      this.oasisVisuals.clear();
      for (const oasis of this.snapshot.oases) {
        const c = this.add.container(0, 0).setDepth(24);
        const ripple = this.add.circle(0, 2, 22, 4699647, 0.2).setStrokeStyle(2, 8050687, 0.75);
        const sprite = this.add.image(0, 0, "oasis_marker").setScale(0.21).setInteractive({ useHandCursor: true });
        sprite.on("pointerdown", () => {
          if (this.snapshot.screen === "playing") {
            this.engine.selectColumn(oasis.columnId);
          }
        });
        const label = this.add.text(0, 22, "", {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          color: "#E6F9FF",
          backgroundColor: "rgba(18,38,68,0.85)",
          padding: { x: 4, y: 2 }
        }).setOrigin(0.5, 0);
        c.add([ripple, sprite, label]);
        this.oasisVisuals.set(oasis.id, { container: c, ripple, sprite, label });
      }
      this.patrolSprites.clear();
      for (const patrol of this.snapshot.patrols) {
        const c = this.add.container(0, 0).setDepth(30);
        const aura = this.add.circle(0, 0, 24, 12071463, 0.16).setStrokeStyle(1.5, 16743278, 0.65);
        const img = this.add.image(0, 0, "patrol_marker").setScale(0.17).setInteractive({ useHandCursor: true });
        img.on("pointerdown", () => {
          if (this.snapshot.screen === "playing") {
            this.engine.triggerConceptPopup("border_patrol", true);
          }
        });
        c.add([aura, img]);
        this.patrolSprites.set(patrol.id, c);
      }
      this.columnVisuals.clear();
      for (const col of this.snapshot.columns) {
        const c = this.add.container(0, 0).setDepth(35);
        const ring = this.add.graphics();
        const sprite = this.add.image(0, 0, "column_marker").setScale(0.22).setInteractive({ useHandCursor: true });
        sprite.on("pointerdown", () => {
          if (this.snapshot.screen === "playing") {
            this.engine.selectColumn(col.id);
          }
        });
        const badgeBg = this.add.graphics();
        const label = this.add.text(0, 27, col.shortName, {
          fontFamily: "SpaceMono, monospace",
          fontSize: "11px",
          color: "#FFF7E2",
          stroke: "#122644",
          strokeThickness: 3
        }).setOrigin(0.5, 0);
        c.add([ring, sprite, badgeBg, label]);
        this.columnVisuals.set(col.id, {
          container: c,
          ring,
          sprite,
          badgeBg,
          label,
          targetX: 0,
          targetY: 0
        });
      }
      this.compassRose = this.add.image(0, 0, "compass_rose").setScale(0.32).setAlpha(0.88).setDepth(20);
      this.engine.on("change", this.onEngineChange);
      this.engine.on("waterRefill", this.onWaterRefill);
      this.scale.on("resize", this.onResize);
      this.events.once("shutdown", () => {
        this.engine.off("change", this.onEngineChange);
        this.engine.off("waterRefill", this.onWaterRefill);
        this.scale.off("resize", this.onResize);
      });
      this.updateLayout();
      this.syncVisuals(true);
    }
    updateLayout() {
      const w = this.scale.width;
      const h = this.scale.height;
      const isShort = h < 480;
      const isNarrow = w < 720;
      const topMargin = isShort ? 44 : 56;
      const bottomMargin = isShort ? 104 : isNarrow ? 166 : 148;
      const availW = Math.max(320, w);
      const availH = Math.max(180, h - topMargin - bottomMargin);
      const mapAspect = 2048 / 1024;
      let bgW = w;
      let bgH = bgW / mapAspect;
      if (bgH < h) {
        bgH = h;
        bgW = bgH * mapAspect;
      }
      this.mapImage.setDisplaySize(bgW, bgH);
      this.mapImage.setPosition((w - bgW) * 0.5, (h - bgH) * 0.5);
      const padX = Math.max(18, availW * 0.025);
      const padY = Math.max(10, availH * 0.04);
      this.mapRect = {
        x: padX,
        y: topMargin + padY,
        w: availW - padX * 2,
        h: availH - padY * 2
      };
      const compassScale = Math.min(0.34, Math.max(0.18, Math.min(availW, availH) / 1400));
      this.compassRose.setScale(compassScale).setPosition(this.mapRect.x + 42, this.mapRect.y + this.mapRect.h - 36);
      const conv = this.toScreen(CONVERGENCE_POINT);
      this.convergenceGlow.setPosition(conv.x, conv.y);
      this.convergenceLabel.setPosition(conv.x, conv.y + 24);
      const fortScaleFactor = Math.min(1, Math.max(0.62, availW / 1100));
      for (const c of this.fortressSprites) {
        const pos = c.getData("pos");
        const p = this.toScreen(pos);
        c.setPosition(p.x, p.y).setScale(fortScaleFactor);
      }
    }
    toScreen(v) {
      return {
        x: this.mapRect.x + v.x * this.mapRect.w,
        y: this.mapRect.y + v.y * this.mapRect.h
      };
    }
    syncVisuals(snapImmediate) {
      if (!this.snapshot) return;
      const unitScale = Math.min(1, Math.max(0.68, this.mapRect.w / 1080));
      this.routeGraphics.clear();
      for (const col of this.snapshot.columns) {
        const isSelected = col.id === this.snapshot.selectedColumnId;
        const pts = col.waypoints.map((wp) => this.toScreen(wp));
        this.routeGraphics.lineStyle(isSelected ? 4 : 2.5, 1717853, isSelected ? 0.85 : 0.45);
        this.drawDashedPath(this.routeGraphics, pts, 10, 7);
        this.routeGraphics.lineStyle(isSelected ? 3 : 2, col.colorHex, isSelected ? 0.95 : 0.65);
        this.drawDashedPath(this.routeGraphics, pts, 8, 9);
      }
      this.boomGraphics.clear();
      for (const boom of RIVER_BOOMS) {
        const a = this.toScreen(boom.a);
        const b = this.toScreen(boom.b);
        this.boomGraphics.lineStyle(6, 2365710, 0.9);
        this.boomGraphics.lineBetween(a.x, a.y, b.x, b.y);
        this.boomGraphics.lineStyle(3, 13938487, 0.95);
        this.drawDashedPath(this.boomGraphics, [a, b], 7, 5);
        this.boomGraphics.fillStyle(12071463, 1);
        this.boomGraphics.fillCircle(a.x, a.y, 5);
        this.boomGraphics.fillCircle(b.x, b.y, 5);
      }
      for (const oasis of this.snapshot.oases) {
        const vis = this.oasisVisuals.get(oasis.id);
        if (!vis) continue;
        const p = this.toScreen(oasis.pos);
        vis.container.setPosition(p.x, p.y).setScale(unitScale);
        const waterText = oasis.scouted ? `${Math.round(oasis.remainingWater)}w` : "?w";
        vis.label.setText(`${oasis.name.split(" ")[0]} ${waterText}`);
        vis.sprite.setAlpha(oasis.remainingWater > 0 ? 1 : 0.45);
        vis.ripple.setVisible(oasis.remainingWater > 0);
      }
      for (const patrol of this.snapshot.patrols) {
        const c = this.patrolSprites.get(patrol.id);
        if (!c) continue;
        const p = this.toScreen(patrol.pos);
        if (snapImmediate) {
          c.setPosition(p.x, p.y).setScale(unitScale);
        } else {
          c.setScale(unitScale);
          this.tweens.add({
            targets: c,
            x: p.x,
            y: p.y,
            duration: 420,
            ease: "Sine.InOut"
          });
        }
      }
      for (const col of this.snapshot.columns) {
        const vis = this.columnVisuals.get(col.id);
        if (!vis) continue;
        const p = this.toScreen(getColumnPosition(col));
        vis.targetX = p.x;
        vis.targetY = p.y;
        vis.container.setScale(unitScale);
        if (snapImmediate) {
          vis.container.setPosition(p.x, p.y);
        } else {
          this.tweens.add({
            targets: vis.container,
            x: p.x,
            y: p.y,
            duration: 460,
            ease: "Cubic.Out"
          });
        }
        const isSelected = col.id === this.snapshot.selectedColumnId;
        vis.ring.clear();
        if (isSelected) {
          vis.ring.lineStyle(4, 16774084, 0.98);
          vis.ring.strokeCircle(0, 0, 32);
        }
        vis.ring.lineStyle(3, col.colorHex, 0.95);
        vis.ring.strokeCircle(0, 0, 27);
        const waterColor = col.water < 30 ? "#FF8E82" : "#9EE8FF";
        vis.label.setText(`${col.shortName} ${Math.round(col.water)}%`);
        vis.label.setColor(waterColor);
      }
      const activeIds = /* @__PURE__ */ new Set();
      for (const disp of this.snapshot.dispatches) {
        if (disp.status !== "en_route") continue;
        activeIds.add(disp.id);
        let rider = this.dispatchSprites.get(disp.id);
        const from = this.toScreen(disp.fromPos);
        const to = this.toScreen(disp.toPos);
        if (!rider) {
          rider = this.add.image(from.x, from.y, "scout_rider").setDepth(40);
          this.dispatchSprites.set(disp.id, rider);
        }
        rider.setScale(0.2 * unitScale);
        rider.setFlipX(to.x < from.x);
        this.tweens.add({
          targets: rider,
          x: (from.x + to.x) * 0.5,
          y: (from.y + to.y) * 0.5,
          duration: 500,
          ease: "Quad.Out"
        });
      }
      for (const [id, spr] of this.dispatchSprites.entries()) {
        if (!activeIds.has(id)) {
          spr.destroy();
          this.dispatchSprites.delete(id);
        }
      }
    }
    drawDashedPath(g, pts, dashLen, gapLen) {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 0.1) continue;
        const ux = dx / dist;
        const uy = dy / dist;
        let cursor = 0;
        while (cursor < dist) {
          const end = Math.min(dist, cursor + dashLen);
          g.lineBetween(a.x + ux * cursor, a.y + uy * cursor, a.x + ux * end, a.y + uy * end);
          cursor += dashLen + gapLen;
        }
      }
    }
    update(_time, delta) {
      this.elapsed += delta * 1e-3;
      const pulse = 1 + Math.sin(this.elapsed * 3) * 0.1;
      this.convergenceGlow.setScale(pulse);
      for (const vis of this.oasisVisuals.values()) {
        if (vis.ripple.visible) {
          const s = 0.92 + Math.sin(this.elapsed * 2.4) * 0.12;
          vis.ripple.setScale(s);
        }
      }
      this.stormGraphics.clear();
      if (this.snapshot) {
        for (const storm of this.snapshot.sandstorms) {
          const isActive = this.snapshot.day >= storm.startDay && this.snapshot.day <= storm.endDay;
          const isWarning = this.snapshot.day === storm.warningDay;
          if (!isActive && !isWarning) continue;
          const c = this.toScreen(storm.center);
          const r = storm.radius * this.mapRect.w;
          const driftX = Math.sin(this.elapsed * 1.4) * 8;
          const driftY = Math.cos(this.elapsed * 1.1) * 5;
          this.stormGraphics.fillStyle(isActive ? 13203997 : 15123072, isActive ? 0.34 : 0.16);
          this.stormGraphics.fillCircle(c.x + driftX, c.y + driftY, r);
          this.stormGraphics.lineStyle(isActive ? 3 : 2, isActive ? 16757575 : 16049340, isActive ? 0.85 : 0.6);
          this.stormGraphics.strokeCircle(c.x + driftX, c.y + driftY, r);
          if (isActive) {
            this.stormGraphics.lineStyle(2, 16049340, 0.45);
            for (let k = 0; k < 3; k++) {
              const ang = this.elapsed * 1.8 + k * 2.1;
              const sr = r * (0.35 + k * 0.2);
              this.stormGraphics.beginPath();
              this.stormGraphics.arc(c.x + driftX, c.y + driftY, sr, ang, ang + 1.4);
              this.stormGraphics.strokePath();
            }
          }
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation/CampaignEngine.ts
  var CampaignEngine = class extends eventemitter3_default {
    screen = "title";
    day = 1;
    selectedColumnId = "center";
    columns = [];
    oases = [];
    dispatches = [];
    sandstorms = [];
    patrols = [];
    seenPopups = /* @__PURE__ */ new Set();
    popupQueue = [];
    activePopup = null;
    tutorialStep = null;
    ledgerOpen = false;
    score = 0;
    endReason = "";
    endSummary = "";
    recentLog = [];
    dispatchesUsedToday = 0;
    maxDispatchesPerDay = 2;
    dispatchCounter = 0;
    simAccumulator = 0;
    constructor() {
      super();
      this.resetData();
    }
    resetData() {
      this.day = 1;
      this.selectedColumnId = "center";
      this.columns = createInitialColumns();
      this.oases = createInitialOases();
      this.dispatches = [];
      this.sandstorms = createInitialSandstorms();
      this.patrols = createInitialPatrols();
      this.seenPopups.clear();
      this.popupQueue = [];
      this.activePopup = null;
      this.ledgerOpen = false;
      this.score = 0;
      this.endReason = "";
      this.endSummary = "";
      this.dispatchesUsedToday = 0;
      this.recentLog = [
        {
          day: 1,
          title: "Campaign Launched",
          detail: "Three independent columns depart across the Kyzylkum Desert toward the River Flank Crossing.",
          severity: "info"
        }
      ];
      this.recomputeProjections();
    }
    startNewCampaign(showTutorial = true) {
      this.resetData();
      this.screen = "playing";
      this.tutorialStep = showTutorial ? 0 : null;
      this.emit("sfx", "click");
      this.emitChange();
    }
    replayCampaign() {
      this.startNewCampaign(false);
    }
    selectColumn(id) {
      if (this.selectedColumnId === id) return;
      this.selectedColumnId = id;
      this.emit("sfx", "click");
      this.emitChange();
    }
    setColumnPace(id, pace) {
      if (this.screen !== "playing") return;
      const col = this.columns.find((c) => c.id === id);
      if (!col || col.arrivedDay !== null) return;
      col.pace = pace;
      this.recomputeProjections();
      this.emit("sfx", "click");
      this.emitChange();
    }
    toggleRationing(id) {
      if (this.screen !== "playing") return;
      const col = this.columns.find((c) => c.id === id);
      if (!col || col.arrivedDay !== null) return;
      col.rationing = !col.rationing;
      if (col.rationing) {
        this.queueConceptPopup("water_rationing");
      }
      this.recomputeProjections();
      this.emit("sfx", "click");
      this.emitChange();
    }
    openTutorial() {
      this.tutorialStep = 0;
      this.ledgerOpen = false;
      this.emit("sfx", "click");
      this.emitChange();
    }
    advanceTutorial() {
      if (this.tutorialStep === null) return;
      this.emit("sfx", "click");
      if (this.tutorialStep + 1 < TUTORIAL_STEPS.length) {
        this.tutorialStep += 1;
      } else {
        this.tutorialStep = null;
        this.flushPopupQueue();
      }
      this.emitChange();
    }
    skipTutorial() {
      this.tutorialStep = null;
      this.emit("sfx", "click");
      this.flushPopupQueue();
      this.emitChange();
    }
    triggerConceptPopup(id, force = false) {
      if (!force && this.seenPopups.has(id)) return;
      this.seenPopups.add(id);
      if (this.tutorialStep !== null || this.activePopup !== null) {
        if (!this.popupQueue.includes(id)) {
          this.popupQueue.push(id);
        }
        return;
      }
      this.activePopup = CONCEPT_POPUPS[id];
      this.emitChange();
    }
    queueConceptPopup(id) {
      this.triggerConceptPopup(id, false);
    }
    dismissPopup() {
      this.activePopup = null;
      this.emit("sfx", "click");
      this.flushPopupQueue();
      this.emitChange();
    }
    flushPopupQueue() {
      if (this.tutorialStep !== null || this.activePopup !== null) return;
      const nextId = this.popupQueue.shift();
      if (nextId) {
        this.activePopup = CONCEPT_POPUPS[nextId];
      }
    }
    setLedgerOpen(open) {
      this.ledgerOpen = open;
      this.emit("sfx", "click");
      this.emitChange();
    }
    getNextUnscoutedOasis(columnId) {
      return this.oases.find((o) => o.columnId === columnId && !o.visited && !o.scouted) ?? this.oases.find((o) => o.columnId === columnId && !o.visited && !o.bonusUnlocked) ?? null;
    }
    estimateInterceptRisk(fromPos, toPos) {
      let minDist = 999;
      for (const p of this.patrols) {
        const midX = (fromPos.x + toPos.x) * 0.5;
        const midY = (fromPos.y + toPos.y) * 0.5;
        const dMid = Math.hypot(p.pos.x - midX, p.pos.y - midY);
        const dTo = Math.hypot(p.pos.x - toPos.x, p.pos.y - toPos.y);
        minDist = Math.min(minDist, dMid, dTo);
      }
      if (minDist < 0.095) return "high";
      if (minDist < 0.17) return "moderate";
      return "low";
    }
    sendScoutDispatch(fromColumnId, kind) {
      if (this.screen !== "playing") return false;
      if (this.dispatchesUsedToday >= this.maxDispatchesPerDay) return false;
      const fromCol = this.columns.find((c) => c.id === fromColumnId);
      if (!fromCol || fromCol.arrivedDay !== null) return false;
      const fromPos = getColumnPosition(fromCol);
      let targetId = "";
      let toPos = { x: 0.5, y: 0.5 };
      if (kind === "scout_oasis") {
        const oasis = this.getNextUnscoutedOasis(fromColumnId);
        if (!oasis) return false;
        targetId = oasis.id;
        toPos = { ...oasis.pos };
      } else {
        const others = this.columns.filter((c) => c.id !== fromColumnId && c.arrivedDay === null);
        if (others.length === 0) return false;
        others.sort(
          (a, b) => Math.abs(b.projectedArrivalDay - fromCol.projectedArrivalDay) - Math.abs(a.projectedArrivalDay - fromCol.projectedArrivalDay)
        );
        const targetCol = others[0];
        targetId = targetCol.id;
        toPos = getColumnPosition(targetCol);
      }
      const risk = this.estimateInterceptRisk(fromPos, toPos);
      const dispatch = {
        id: `disp_${++this.dispatchCounter}`,
        fromColumnId,
        kind,
        targetId,
        fromPos,
        toPos,
        daysTotal: 1,
        daysElapsed: 0,
        status: "en_route",
        interceptRisk: risk
      };
      this.dispatches.push(dispatch);
      this.dispatchesUsedToday += 1;
      this.pushLog(
        kind === "scout_oasis" ? "Oasis Scout Sent" : "Sync Relay Dispatched",
        `${fromCol.shortName} sent a relay rider (${risk} patrol risk).`,
        "info"
      );
      this.queueConceptPopup("scout_dispatch");
      this.emit("sfx", "dispatch");
      this.emitChange();
      return true;
    }
    advanceDay() {
      if (this.screen !== "playing") return;
      if (this.tutorialStep !== null) {
        this.tutorialStep = null;
      }
      this.day += 1;
      this.dispatchesUsedToday = 0;
      for (const patrol of this.patrols) {
        patrol.phase = (patrol.phase + 0.24) % 1;
        const loop = [...patrol.route, patrol.route[0]];
        patrol.pos = interpolateWaypoints(loop, patrol.phase);
      }
      const activeStorms = this.sandstorms.filter((s) => this.day >= s.startDay && this.day <= s.endDay);
      const warningStorms = this.sandstorms.filter((s) => this.day === s.warningDay);
      if (warningStorms.length > 0) {
        this.pushLog(
          "Sandstorm Forecast",
          `${warningStorms[0].name} approaches tomorrow! Consider holding affected columns to save water.`,
          "warn"
        );
      }
      if (activeStorms.length > 0) {
        this.emit("sfx", "sandstorm");
        this.queueConceptPopup("sandstorm");
        this.pushLog(
          "Sandstorm Sweeps Dunes",
          `${activeStorms[0].name} reduces march speed and increases water loss unless sheltered.`,
          "danger"
        );
      }
      for (const d of this.dispatches) {
        if (d.status !== "en_route") continue;
        d.daysElapsed += 1;
        if (d.daysElapsed >= d.daysTotal) {
          const intercepted = d.interceptRisk === "high" || d.interceptRisk === "moderate" && (this.day + this.dispatchCounter) % 3 === 0;
          if (intercepted) {
            d.status = "intercepted";
            this.emit("sfx", "patrol");
            this.queueConceptPopup("border_patrol");
            this.pushLog(
              "Relay Intercepted!",
              "A roving border patrol forced our relay rider to turn back. Wait for patrols to shift!",
              "danger"
            );
          } else {
            d.status = "completed";
            if (d.kind === "scout_oasis") {
              const oasis = this.oases.find((o) => o.id === d.targetId);
              if (oasis) {
                oasis.scouted = true;
                if (!oasis.bonusUnlocked) {
                  oasis.bonusUnlocked = true;
                  const bonus = Math.round(oasis.maxCapacity * 0.2);
                  oasis.maxCapacity += bonus;
                  oasis.remainingWater += bonus;
                }
                this.score += 75;
                this.pushLog(
                  "Oasis Scouted",
                  `${oasis.name} surveyed! Exact water confirmed (${oasis.remainingWater} units) with hidden cistern bonus.`,
                  "good"
                );
              }
            } else {
              const targetCol = this.columns.find((c) => c.id === d.targetId);
              const fromCol = this.columns.find((c) => c.id === d.fromColumnId);
              if (targetCol && fromCol) {
                targetCol.syncBonusDays = 2;
                fromCol.syncBonusDays = 2;
                targetCol.morale = Math.min(100, targetCol.morale + 10);
                fromCol.morale = Math.min(100, fromCol.morale + 8);
                this.score += 80;
                this.pushLog(
                  "Columns Synchronized",
                  `Relay rider linked ${fromCol.shortName} & ${targetCol.shortName} (+morale & steady march for 2 days).`,
                  "good"
                );
              }
            }
          }
        }
      }
      this.dispatches = this.dispatches.filter((d) => d.status === "en_route" || d.daysElapsed <= 1);
      let anyWaterRefill = false;
      let anyPatrolDelay = false;
      for (const col of this.columns) {
        const inStorm = activeStorms.some((s) => s.affectedColumns.includes(col.id)) && col.arrivedDay === null;
        col.inSandstorm = inStorm;
        col.delayedByPatrol = false;
        if (col.arrivedDay !== null) {
          const standbyWater = col.rationing ? 4 : 6;
          col.water = Math.max(0, col.water - standbyWater);
          continue;
        }
        const { speed, waterUse, moraleDelta } = this.computeDailyRates(col, inStorm);
        const prevProgress = col.progress;
        const posBefore = getColumnPosition(col);
        let actualSpeed = speed;
        if (col.pace !== "hold") {
          for (const p of this.patrols) {
            if (Math.hypot(p.pos.x - posBefore.x, p.pos.y - posBefore.y) < p.dangerRadius) {
              actualSpeed *= 0.72;
              col.delayedByPatrol = true;
              anyPatrolDelay = true;
            }
          }
        }
        col.distanceTraveled = Math.min(col.totalDistance, col.distanceTraveled + actualSpeed);
        col.progress = col.distanceTraveled / col.totalDistance;
        col.water = Math.max(0, col.water - waterUse);
        col.morale = Math.max(30, Math.min(100, col.morale + moraleDelta));
        if (col.syncBonusDays > 0) col.syncBonusDays -= 1;
        for (const oasis of this.oases) {
          if (oasis.columnId !== col.id || oasis.remainingWater <= 0) continue;
          const crossed = prevProgress < oasis.routeProgress && col.progress >= oasis.routeProgress;
          const nearby = Math.abs(col.progress - oasis.routeProgress) <= 0.06;
          if (crossed || nearby) {
            oasis.scouted = true;
            oasis.visited = true;
            const needed = col.maxWater - col.water;
            if (needed > 0) {
              const drawn = Math.min(needed, oasis.remainingWater);
              col.water += drawn;
              oasis.remainingWater -= drawn;
              anyWaterRefill = true;
              this.score += 40;
              this.emit("waterRefill", { columnId: col.id, oasisId: oasis.id, amount: Math.round(drawn) });
              this.pushLog(
                "Oasis Replenishment",
                `${col.shortName} drew +${Math.round(drawn)} water at ${oasis.name} (${Math.round(oasis.remainingWater)} left).`,
                "good"
              );
            }
          }
        }
        if (col.progress >= 1 && col.arrivedDay === null) {
          col.arrivedDay = this.day;
          col.pace = "hold";
          const inWindow = this.day >= TARGET_WINDOW_START && this.day <= TARGET_WINDOW_END;
          this.pushLog(
            `${col.shortName} Reached Crossing!`,
            inWindow ? `Arrived on Day ${this.day} \u2014 right inside the Days ${TARGET_WINDOW_START}\u2013${TARGET_WINDOW_END} target window!` : `Arrived on Day ${this.day}. Holding position at the river flank.`,
            inWindow ? "good" : "warn"
          );
        }
      }
      if (anyWaterRefill) {
        this.emit("sfx", "water");
      } else if (anyPatrolDelay) {
        this.emit("sfx", "patrol");
        this.queueConceptPopup("border_patrol");
      } else {
        this.emit("sfx", "day_advance");
      }
      if (this.day === 2) {
        this.queueConceptPopup("river_boom");
      } else if (this.day === 3) {
        this.queueConceptPopup("scout_dispatch");
      } else if (this.day === 7) {
        this.queueConceptPopup("border_patrol");
      } else if (this.day === 9) {
        this.queueConceptPopup("logistics_ledger");
      }
      if (this.columns.some((c) => c.water < 48 && c.arrivedDay === null)) {
        this.queueConceptPopup("water_rationing");
      }
      this.recomputeProjections();
      this.evaluateCampaignOutcome();
      this.emitChange();
    }
    computeDailyRates(col, inStorm) {
      let baseSpeed = 0.96;
      let baseWater = 11.5;
      let moraleDelta = 0;
      if (col.pace === "hold") {
        baseSpeed = 0;
        baseWater = 5.5;
        moraleDelta = 4;
      } else if (col.pace === "forced") {
        baseSpeed = 1.38;
        baseWater = 16.5;
        moraleDelta = -5;
      } else {
        baseSpeed = 0.96;
        baseWater = 11.5;
        moraleDelta = 1;
      }
      if (col.rationing) {
        baseWater *= 0.65;
        baseSpeed *= 0.88;
        moraleDelta -= 2;
      }
      if (col.syncBonusDays > 0 && col.pace !== "hold") {
        baseSpeed *= 1.08;
      }
      if (inStorm) {
        if (col.pace === "hold") {
          moraleDelta -= 1;
        } else {
          baseSpeed *= 0.45;
          baseWater *= 1.4;
          moraleDelta -= 6;
        }
      }
      if (col.morale < 50 && col.pace !== "hold") {
        baseSpeed *= 0.9;
      }
      return {
        speed: Number(baseSpeed.toFixed(2)),
        waterUse: Number(baseWater.toFixed(1)),
        moraleDelta
      };
    }
    recomputeProjections() {
      for (const col of this.columns) {
        const activeStorm = this.sandstorms.some(
          (s) => this.day >= s.startDay && this.day <= s.endDay && s.affectedColumns.includes(col.id)
        );
        const rates = this.computeDailyRates(col, activeStorm);
        col.dailySpeed = rates.speed;
        col.dailyWaterUse = rates.waterUse;
        if (col.arrivedDay !== null) {
          col.projectedArrivalDay = col.arrivedDay;
        } else {
          const remainingDist = Math.max(0, col.totalDistance - col.distanceTraveled);
          const effectiveSpeed = rates.speed > 0.05 ? rates.speed : 0.96;
          const holdOffset = col.pace === "hold" ? 1 : 0;
          const daysNeeded = Math.ceil(remainingDist / effectiveSpeed) + holdOffset;
          col.projectedArrivalDay = Math.min(MAX_CAMPAIGN_DAYS + 2, this.day + daysNeeded);
        }
      }
    }
    evaluateCampaignOutcome() {
      const dryCol = this.columns.find((c) => c.water <= 0);
      if (dryCol) {
        this.screen = "defeat";
        this.endReason = `${dryCol.name} Ran Out of Water`;
        this.endSummary = `${dryCol.name} exhausted its water reserves on Day ${this.day} before completing the desert crossing. Try toggling Water Rationing earlier, sheltering during sandstorms, or sending relay scouts to unlock hidden oasis cisterns.`;
        this.emit("sfx", "defeat");
        return;
      }
      const allArrived = this.columns.every((c) => c.arrivedDay !== null);
      if (allArrived) {
        const arrivalDays = this.columns.map((c) => c.arrivedDay);
        const minDay = Math.min(...arrivalDays);
        const maxDay = Math.max(...arrivalDays);
        const spread = maxDay - minDay;
        const withinWindow = minDay >= TARGET_WINDOW_START && maxDay <= TARGET_WINDOW_END;
        if (spread <= 2 && withinWindow) {
          const avgWater = Math.round(this.columns.reduce((s, c) => s + c.water, 0) / 3);
          const syncBonus = spread === 0 ? 500 : spread === 1 ? 350 : 220;
          this.score += syncBonus + avgWater * 4;
          this.screen = "victory";
          this.endReason = "Synchronized Desert Convergence Achieved!";
          this.endSummary = `All three columns converged on the River Flank Crossing between Day ${minDay} and Day ${maxDay} (spread: ${spread} day${spread === 1 ? "" : "s"}) with an average of ${avgWater}% water remaining! By arriving together overland, you bypassed the fortified iron river booms and outflanked the citadel.`;
          this.emit("sfx", "victory");
        } else {
          this.screen = "defeat";
          this.endReason = withinWindow ? "Arrival Spread Too Wide" : "Missed Target Convergence Window";
          this.endSummary = `Your columns arrived between Day ${minDay} and Day ${maxDay} (a ${spread}-day gap). To bypass the fortified river line safely, all three columns must arrive inside Days ${TARGET_WINDOW_START}\u2013${TARGET_WINDOW_END} within 2 days of each other.`;
          this.emit("sfx", "defeat");
        }
        return;
      }
      if (this.day >= MAX_CAMPAIGN_DAYS) {
        this.screen = "defeat";
        this.endReason = "Campaign Window Expired";
        this.endSummary = `By Day ${MAX_CAMPAIGN_DAYS}, not all columns had reached the River Flank Crossing, giving the river garrison time to reinforce the desert side. Use Forced March carefully and coordinate oasis refills to stay on schedule.`;
        this.emit("sfx", "defeat");
      }
    }
    pushLog(title, detail, severity) {
      this.recentLog.unshift({ day: this.day, title, detail, severity });
      if (this.recentLog.length > 14) {
        this.recentLog.length = 14;
      }
    }
    getSnapshot() {
      const etas = this.columns.map((c) => c.projectedArrivalDay);
      const minEta = Math.min(...etas);
      const maxEta = Math.max(...etas);
      const spread = maxEta - minEta;
      const allInWindow = etas.every((d) => d >= TARGET_WINDOW_START && d <= TARGET_WINDOW_END);
      let syncStatus = "aligned";
      if (spread > 3 || maxEta > MAX_CAMPAIGN_DAYS || this.columns.some((c) => c.water < 25)) {
        syncStatus = "critical";
      } else if (spread > 2 || !allInWindow) {
        syncStatus = "drifting";
      }
      return {
        screen: this.screen,
        day: this.day,
        maxDays: MAX_CAMPAIGN_DAYS,
        targetWindowStart: TARGET_WINDOW_START,
        targetWindowEnd: TARGET_WINDOW_END,
        selectedColumnId: this.selectedColumnId,
        columns: this.columns.map((c) => ({ ...c })),
        oases: this.oases.map((o) => ({ ...o })),
        dispatches: this.dispatches.map((d) => ({ ...d })),
        sandstorms: this.sandstorms.map((s) => ({ ...s })),
        patrols: this.patrols.map((p) => ({ ...p, pos: { ...p.pos } })),
        activePopup: this.activePopup,
        tutorialStep: this.tutorialStep,
        ledgerOpen: this.ledgerOpen,
        score: this.score,
        syncSpread: spread,
        syncStatus,
        endReason: this.endReason,
        endSummary: this.endSummary,
        recentLog: [...this.recentLog],
        dispatchesAvailableToday: Math.max(0, this.maxDispatchesPerDay - this.dispatchesUsedToday)
      };
    }
    sim(seconds) {
      this.simAccumulator += seconds;
      if (this.screen === "playing" && this.simAccumulator >= 1) {
        const steps = Math.floor(this.simAccumulator);
        this.simAccumulator -= steps;
        for (let i = 0; i < steps; i++) {
          if (this.screen !== "playing") break;
          this.advanceDay();
        }
      }
    }
    emitChange() {
      this.emit("change", this.getSnapshot());
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    root;
    engine;
    sound;
    drawerCollapsed = false;
    lastSnapshot;
    constructor(root, engine, sound) {
      this.root = root;
      this.engine = engine;
      this.sound = sound;
      this.drawerCollapsed = window.innerWidth < 640 || window.innerHeight < 500;
      this.lastSnapshot = engine.getSnapshot();
      this.engine.on("change", (snap) => {
        this.lastSnapshot = snap;
        this.render(snap);
      });
      this.engine.on("sfx", (key) => {
        this.sound.playSfx(key);
      });
      window.addEventListener("keydown", this.handleKeyDown);
      this.render(this.lastSnapshot);
    }
    handleKeyDown = (e) => {
      const snap = this.lastSnapshot;
      if (snap.screen === "title") {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.sound.unlockAndStartBgm();
          this.engine.startNewCampaign(true);
        }
        return;
      }
      if (snap.screen !== "playing") return;
      if (snap.tutorialStep !== null) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.engine.advanceTutorial();
        } else if (e.key === "Escape") {
          this.engine.skipTutorial();
        }
        return;
      }
      if (snap.activePopup) {
        if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
          e.preventDefault();
          this.engine.dismissPopup();
        }
        return;
      }
      if (snap.ledgerOpen) {
        if (e.key === "Escape" || e.key.toLowerCase() === "l") {
          this.engine.setLedgerOpen(false);
        }
        return;
      }
      if (e.key === "1") this.engine.selectColumn("north");
      else if (e.key === "2") this.engine.selectColumn("center");
      else if (e.key === "3") this.engine.selectColumn("south");
      else if (e.key.toLowerCase() === "l") this.engine.setLedgerOpen(true);
      else if (e.key.toLowerCase() === "m") {
        this.sound.toggleMute();
        this.render(this.lastSnapshot);
      } else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        this.engine.advanceDay();
      }
    };
    render(snap) {
      if (snap.screen === "title") {
        this.root.innerHTML = this.renderTitleOverlay();
        const startBtn = this.root.querySelector("#btn-start-campaign");
        startBtn?.addEventListener("click", () => {
          this.sound.unlockAndStartBgm();
          this.engine.startNewCampaign(true);
        });
        return;
      }
      const modalOpen = snap.tutorialStep !== null || snap.activePopup !== null || snap.ledgerOpen || snap.screen === "victory" || snap.screen === "defeat";
      const selectedCol = snap.columns.find((c) => c.id === snap.selectedColumnId) ?? snap.columns[0];
      const latestLog = snap.recentLog[0];
      const syncClass = snap.syncStatus === "aligned" ? "sync-ok" : snap.syncStatus === "drifting" ? "sync-warn" : "sync-danger";
      const syncLabel = snap.syncStatus === "aligned" ? `SYNCED (\xB1${snap.syncSpread}d)` : snap.syncStatus === "drifting" ? `DRIFTING (${snap.syncSpread}d gap)` : `AT RISK (${snap.syncSpread}d gap)`;
      const muted = this.sound.isMuted();
      const hudHiddenClass = modalOpen ? "hidden" : "";
      this.root.innerHTML = `
      <div id="top-bar" class="${hudHiddenClass}">
        <div class="hud-group">
          <div class="hud-pill interactive">
            <span class="hud-label">Day</span>
            <span class="hud-value">${snap.day} / ${snap.maxDays}</span>
          </div>
          <div class="hud-pill interactive">
            <span class="hud-label">Target Window</span>
            <span class="hud-value">Days ${snap.targetWindowStart}\u2013${snap.targetWindowEnd}</span>
          </div>
          <div class="sync-badge ${syncClass} interactive" id="btn-sync-pill" title="Open Operational Logistics Ledger">
            ${syncLabel}
          </div>
        </div>
        <div class="hud-group">
          <button class="icon-btn interactive" id="btn-ledger">Ledger</button>
          <button class="icon-btn interactive" id="btn-tutorial">Guide</button>
          <button class="icon-btn interactive" id="btn-mute">${muted ? "Sound: Off" : "Sound: On"}</button>
        </div>
      </div>

      <div id="middle-layer" class="${hudHiddenClass}">
        ${latestLog ? `<div id="event-banner" class="interactive">
                <strong>Day ${latestLog.day} \u2014 ${latestLog.title}:</strong> ${latestLog.detail}
              </div>` : "<div></div>"}
        ${this.renderColumnDrawer(snap, selectedCol)}
      </div>

      <div class="${hudHiddenClass}">${this.renderTimelinePanel(snap)}</div>
      ${snap.tutorialStep !== null ? this.renderTutorialModal(snap.tutorialStep) : ""}
      ${snap.activePopup ? this.renderConceptModal(snap) : ""}
      ${snap.ledgerOpen ? this.renderLedgerModal(snap) : ""}
      ${snap.screen === "victory" || snap.screen === "defeat" ? this.renderEndModal(snap) : ""}
    `;
      this.bindEvents(snap);
    }
    renderTitleOverlay() {
      return `
      <div id="title-overlay">
        <div class="title-card">
          <div class="title-eyebrow">Crisis Timeline Map \u2022 Operational Logistics Simulation</div>
          <h1 class="title-heading">Kyzylkum Oasis Convergence</h1>
          <div class="title-divider"></div>
          <p class="title-desc">
            Step into the role of an <strong>Operational Logistics Historian</strong>. Iron river booms and fortified citadels block the eastern river\u2014coordinate three independent desert columns so they cross the Kyzylkum Desert and arrive together inside the target window.
          </p>
          <div class="title-pillars">
            <div class="pillar-chip">
              <strong>3 COLUMNS</strong>
              Synchronize arrival inside Days 14\u201316
            </div>
            <div class="pillar-chip">
              <strong>OASIS WATER</strong>
              Balance water budgets &amp; rationing
            </div>
            <div class="pillar-chip">
              <strong>RELAY SCOUTS</strong>
              Outsmart sandstorms &amp; border patrols
            </div>
          </div>
          <button id="btn-start-campaign" class="btn-primary">Begin Campaign</button>
        </div>
      </div>
    `;
    }
    renderColumnDrawer(snap, col) {
      if (this.drawerCollapsed) {
        return `
        <button id="btn-expand-drawer" class="icon-btn interactive" style="margin-left:auto;">
          Orders: ${col.shortName}
        </button>
      `;
      }
      const daysOfWater = col.dailyWaterUse > 0 ? Math.floor(col.water / col.dailyWaterUse) : 99;
      const nextOasis = this.engine.getNextUnscoutedOasis(col.id);
      const colPos = getColumnPosition(col);
      const scoutRisk = nextOasis ? this.engine.estimateInterceptRisk(colPos, nextOasis.pos) : "low";
      const canDispatch = snap.dispatchesAvailableToday > 0 && col.arrivedDay === null;
      const statusTags = [];
      if (col.arrivedDay !== null) statusTags.push(`Arrived Day ${col.arrivedDay}`);
      if (col.inSandstorm) statusTags.push("In Sandstorm!");
      if (col.delayedByPatrol) statusTags.push("Patrol Delay");
      if (col.syncBonusDays > 0) statusTags.push("Synced Boost");
      return `
      <div id="column-drawer" class="interactive">
        <div class="drawer-header">
          <div class="drawer-title">
            <span class="col-dot" style="background:${col.color};"></span>
            ${col.name}
          </div>
          <button class="drawer-close" id="btn-collapse-drawer" title="Minimize Orders">\u2212</button>
        </div>

        <div class="stat-grid">
          <div class="stat-box">
            <span class="lbl">Water Reserve</span>
            <span class="val" style="color:${col.water < 30 ? "#FF8E82" : "#9EE8FF"};">${Math.round(col.water)}% (${daysOfWater}d left)</span>
          </div>
          <div class="stat-box">
            <span class="lbl">Projected Arrival</span>
            <span class="val" style="color:${col.projectedArrivalDay >= TARGET_WINDOW_START && col.projectedArrivalDay <= TARGET_WINDOW_END ? "#7CF2C2" : "#FFD17A"};">Day ${col.projectedArrivalDay}</span>
          </div>
          <div class="stat-box">
            <span class="lbl">Daily Water Use</span>
            <span class="val">-${col.dailyWaterUse} / day</span>
          </div>
          <div class="stat-box">
            <span class="lbl">Morale</span>
            <span class="val">${Math.round(col.morale)}%</span>
          </div>
        </div>

        <div class="control-section">
          <div class="control-label">
            <span>March Pace</span>
            <span>${statusTags.length ? statusTags.join(" \u2022 ") : `Speed ${col.dailySpeed.toFixed(2)}`}</span>
          </div>
          <div class="seg-group">
            <button class="seg-btn ${col.pace === "hold" ? "active" : ""}" data-pace="hold" ${col.arrivedDay !== null ? "disabled" : ""}>Hold</button>
            <button class="seg-btn ${col.pace === "normal" ? "active" : ""}" data-pace="normal" ${col.arrivedDay !== null ? "disabled" : ""}>March</button>
            <button class="seg-btn ${col.pace === "forced" ? "active" : ""}" data-pace="forced" ${col.arrivedDay !== null ? "disabled" : ""}>Forced</button>
          </div>
        </div>

        <div class="control-section">
          <button id="btn-rationing" class="ration-toggle ${col.rationing ? "active" : ""}" ${col.arrivedDay !== null ? "disabled" : ""}>
            <span>Water Rationing (-35% use)</span>
            <span>${col.rationing ? "ON" : "OFF"}</span>
          </button>
        </div>

        <div class="control-section" style="margin-bottom:0;">
          <div class="control-label">
            <span>Scout Dispatches (${snap.dispatchesAvailableToday} left today)</span>
            <span>Risk: ${scoutRisk.toUpperCase()}</span>
          </div>
          <div class="dispatch-row">
            <button id="btn-scout-oasis" class="dispatch-btn" ${!canDispatch || !nextOasis ? "disabled" : ""}>
              Scout Oasis
            </button>
            <button id="btn-sync-relay" class="dispatch-btn" ${!canDispatch ? "disabled" : ""}>
              Sync Relay
            </button>
          </div>
          <div class="drawer-hint">
            ${col.inSandstorm ? "Sandstorm active! Switch to Hold to shelter and prevent extra water loss." : nextOasis ? `Next oasis ahead: ${nextOasis.name} (${nextOasis.scouted ? `${Math.round(nextOasis.remainingWater)} water` : "unscouted"}).` : "All oases on this route surveyed."}
          </div>
        </div>
      </div>
    `;
    }
    renderTimelinePanel(snap) {
      const winLeftPct = (TARGET_WINDOW_START - 1) / (MAX_CAMPAIGN_DAYS - 1) * 100;
      const winWidthPct = (TARGET_WINDOW_END - TARGET_WINDOW_START + 1) / (MAX_CAMPAIGN_DAYS - 1) * 100;
      const rowsHtml = snap.columns.map((col) => {
        const isSelected = col.id === snap.selectedColumnId;
        const progressPct = Math.min(100, Math.max(2, col.progress * 100));
        const clampedEta = Math.min(MAX_CAMPAIGN_DAYS, Math.max(1, col.projectedArrivalDay));
        const etaPct = (clampedEta - 1) / (MAX_CAMPAIGN_DAYS - 1) * 100;
        const etaInWindow = col.projectedArrivalDay >= TARGET_WINDOW_START && col.projectedArrivalDay <= TARGET_WINDOW_END;
        const waterPct = Math.max(0, Math.min(100, col.water));
        const waterBg = waterPct < 30 ? "#FF6B5E" : waterPct < 55 ? "#F2C94C" : "#47B5FF";
        return `
          <div class="track-row ${isSelected ? "selected" : ""}" data-col="${col.id}">
            <div class="track-name">
              <span class="col-dot" style="background:${col.color};"></span>
              <span>${col.shortName}</span>
            </div>
            <div class="track-bar-outer" title="Progress ${Math.round(col.progress * 100)}% \u2022 Projected Arrival Day ${col.projectedArrivalDay}">
              <div class="target-window-band" style="left:${winLeftPct}%;width:${winWidthPct}%;"></div>
              <div class="track-progress-fill" style="width:${progressPct}%;background:${col.color};"></div>
              <div class="eta-marker" style="left:${etaPct}%;background:${etaInWindow ? "#7CF2C2" : "#FF8E82"};"></div>
            </div>
            <div class="track-meta">
              <span style="color:${etaInWindow ? "#7CF2C2" : "#FFD17A"};">${col.arrivedDay !== null ? `Arr D${col.arrivedDay}` : `ETA D${col.projectedArrivalDay}`}</span>
              <div class="water-mini"><div class="water-mini-fill" style="width:${waterPct}%;background:${waterBg};"></div></div>
            </div>
          </div>
        `;
      }).join("");
      return `
      <div id="timeline-panel" class="interactive">
        <div class="tracks-wrap">
          <div class="tracks-header">
            <span class="tracks-title">Synchronized Date Tracks (Click a column to issue orders)</span>
            <div class="tracks-legend">
              <span>Gold Band = Days ${TARGET_WINDOW_START}\u2013${TARGET_WINDOW_END} Target</span>
              <span>Bright Pin = Projected Arrival</span>
            </div>
          </div>
          ${rowsHtml}
          <div class="day-ruler">
            <div></div>
            <div class="ruler-ticks" style="position:relative;height:14px;display:block;">
              ${[1, 4, 7, 10, 14, 16, 18].map((d) => {
        const pct = (d - 1) / (MAX_CAMPAIGN_DAYS - 1) * 100;
        const transform = d === 1 ? "none" : d === MAX_CAMPAIGN_DAYS ? "translateX(-100%)" : "translateX(-50%)";
        const color = d === 14 || d === 16 ? "#F2C94C" : "#B9CBE0";
        return `<span style="position:absolute;left:${pct}%;transform:${transform};color:${color};">D${d}</span>`;
      }).join("")}
            </div>
            <div></div>
          </div>
        </div>
        <div class="advance-col">
          <button id="btn-advance-day">Advance Day &rarr;</button>
          <div class="advance-sub">Day ${snap.day} &rarr; Day ${Math.min(snap.maxDays, snap.day + 1)}</div>
        </div>
      </div>
    `;
    }
    renderTutorialModal(stepIndex) {
      const step = TUTORIAL_STEPS[stepIndex] ?? TUTORIAL_STEPS[0];
      const isLast = stepIndex >= TUTORIAL_STEPS.length - 1;
      return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-kicker">Interactive Tutorial \u2022 Step ${step.step} of ${step.total}</div>
          <h2 class="modal-title">${step.title}</h2>
          <div class="modal-body">${step.body}</div>
          <div class="realworld-box">
            <strong>Historian Tip</strong>
            ${step.tip}
          </div>
          <div class="modal-actions">
            <button id="btn-tut-skip" class="btn-modal-ghost">Skip Tutorial</button>
            <button id="btn-tut-next" class="btn-modal-primary">${isLast ? "Start Planning" : "Next Step"}</button>
          </div>
        </div>
      </div>
    `;
    }
    renderConceptModal(snap) {
      const p = snap.activePopup;
      if (!p) return "";
      return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-kicker">${p.kicker}</div>
          <h2 class="modal-title">${p.title}</h2>
          <div class="modal-body">${p.body}</div>
          <div class="realworld-box">
            <strong>Real-World Logistics Connection</strong>
            ${p.realWorld.replace(/^Real-World Connection:\s*/i, "")}
          </div>
          <div class="modal-actions">
            <button id="btn-popup-close" class="btn-modal-primary">Got It</button>
          </div>
        </div>
      </div>
    `;
    }
    renderLedgerModal(snap) {
      const rows = snap.columns.map((col) => {
        const reserveDays = col.dailyWaterUse > 0 ? Math.floor(col.water / col.dailyWaterUse) : 99;
        const nextOasis = snap.oases.find((o) => o.columnId === col.id && !o.visited);
        return `
          <tr>
            <td><strong>${col.name}</strong></td>
            <td>${Math.round(col.water)}% (${reserveDays}d)</td>
            <td>-${col.dailyWaterUse}/d ${col.rationing ? "(Rationed)" : ""}</td>
            <td>${nextOasis ? `${nextOasis.name} (${nextOasis.scouted ? `${Math.round(nextOasis.remainingWater)}w` : "?"})` : "None left"}</td>
            <td><strong>Day ${col.projectedArrivalDay}</strong></td>
          </tr>
        `;
      }).join("");
      const glossary = GLOSSARY_ENTRIES.map(
        (g) => `<div class="glossary-item"><strong>${g.term}</strong>${g.definition}</div>`
      ).join("");
      return `
      <div class="modal-backdrop">
        <div class="modal-card wide">
          <div class="modal-kicker">Operational Logistics Workflow \u2022 Day ${snap.day} Sync Check</div>
          <h2 class="modal-title">Logistics Ledger &amp; Historian Glossary</h2>
          <div class="modal-body" style="margin-bottom:10px;">
            Current Arrival Spread: <strong>${snap.syncSpread} day${snap.syncSpread === 1 ? "" : "s"}</strong> (Target: \u2264 2 days inside Days ${snap.targetWindowStart}\u2013${snap.targetWindowEnd}).
          </div>
          <table class="ledger-table">
            <thead>
              <tr>
                <th>Column</th>
                <th>Water Reserve</th>
                <th>Burn Rate</th>
                <th>Next Oasis</th>
                <th>ETA</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="modal-kicker" style="margin-top:10px;">Plain-Language Logistics Glossary</div>
          <div class="glossary-grid">${glossary}</div>
          <div class="modal-actions" style="margin-top:14px;">
            <button id="btn-ledger-close" class="btn-modal-primary">Return to Map</button>
          </div>
        </div>
      </div>
    `;
    }
    renderEndModal(snap) {
      const isWin = snap.screen === "victory";
      const avgWater = Math.round(snap.columns.reduce((s, c) => s + c.water, 0) / 3);
      return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-kicker">${isWin ? "Campaign Complete \u2022 Historical Analysis" : "Campaign Halted \u2022 Logistics Review"}</div>
          <h2 class="modal-title">${snap.endReason}</h2>
          <div class="modal-body">${snap.endSummary}</div>
          <div class="realworld-box">
            <strong>Historian Report \u2022 Score: ${snap.score}</strong>
            Final Sync Spread: ${snap.syncSpread} days \u2022 Avg Water Remaining: ${avgWater}% \u2022 Completed on Day ${snap.day}.
            <br/>In real-world operations\u2014from emergency relief convoys to global supply chains\u2014synchronizing independent teams around shared resource limits is what turns an impossible barrier into a coordinated success.
          </div>
          <div class="modal-actions">
            <button id="btn-replay" class="btn-modal-primary">Replay Campaign</button>
          </div>
        </div>
      </div>
    `;
    }
    bindEvents(snap) {
      this.root.querySelector("#btn-ledger")?.addEventListener("click", () => {
        this.engine.setLedgerOpen(true);
      });
      this.root.querySelector("#btn-sync-pill")?.addEventListener("click", () => {
        this.engine.setLedgerOpen(true);
      });
      this.root.querySelector("#btn-tutorial")?.addEventListener("click", () => {
        this.engine.openTutorial();
      });
      this.root.querySelector("#btn-mute")?.addEventListener("click", () => {
        this.sound.toggleMute();
        this.render(this.lastSnapshot);
      });
      this.root.querySelector("#btn-collapse-drawer")?.addEventListener("click", () => {
        this.drawerCollapsed = true;
        this.render(this.lastSnapshot);
      });
      this.root.querySelector("#btn-expand-drawer")?.addEventListener("click", () => {
        this.drawerCollapsed = false;
        this.render(this.lastSnapshot);
      });
      this.root.querySelectorAll("[data-pace]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pace = btn.dataset.pace;
          this.engine.setColumnPace(snap.selectedColumnId, pace);
        });
      });
      this.root.querySelector("#btn-rationing")?.addEventListener("click", () => {
        this.engine.toggleRationing(snap.selectedColumnId);
      });
      this.root.querySelector("#btn-scout-oasis")?.addEventListener("click", () => {
        this.engine.sendScoutDispatch(snap.selectedColumnId, "scout_oasis");
      });
      this.root.querySelector("#btn-sync-relay")?.addEventListener("click", () => {
        this.engine.sendScoutDispatch(snap.selectedColumnId, "sync_relay");
      });
      this.root.querySelectorAll(".track-row[data-col]").forEach((row) => {
        row.addEventListener("click", () => {
          const colId = row.dataset.col;
          this.drawerCollapsed = false;
          this.engine.selectColumn(colId);
        });
      });
      this.root.querySelector("#btn-advance-day")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.engine.advanceDay();
      });
      this.root.querySelector("#btn-tut-next")?.addEventListener("click", () => {
        this.engine.advanceTutorial();
      });
      this.root.querySelector("#btn-tut-skip")?.addEventListener("click", () => {
        this.engine.skipTutorial();
      });
      this.root.querySelector("#btn-popup-close")?.addEventListener("click", () => {
        this.engine.dismissPopup();
      });
      this.root.querySelector("#btn-ledger-close")?.addEventListener("click", () => {
        this.engine.setLedgerOpen(false);
      });
      this.root.querySelector("#btn-replay")?.addEventListener("click", () => {
        this.engine.replayCampaign();
      });
    }
    dispose() {
      window.removeEventListener("keydown", this.handleKeyDown);
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const container = document.getElementById("game-container");
    const uiRoot = document.getElementById("ui-root");
    if (!container || !uiRoot) {
      throw new Error("Missing #game-container or #ui-root");
    }
    const engine = new CampaignEngine();
    const sound = new SoundController();
    void sound.preload();
    const mapScene = new MapScene();
    mapScene.bindEngine(engine);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#122644",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
        });
      }
    });
    const hud = new HudController(uiRoot, engine, sound);
    const buildPublicState = () => {
      const snap = engine.getSnapshot();
      const sel = getColumnById(snap.columns, snap.selectedColumnId);
      const pos = getColumnPosition(sel);
      return {
        screen: snap.screen === "victory" || snap.screen === "defeat" ? "gameover" : snap.screen,
        score: snap.score,
        lives: snap.columns.filter((c) => c.water > 0).length,
        day: snap.day,
        player: {
          x: Math.round(pos.x * 1e3),
          y: Math.round(pos.y * 1e3),
          selectedColumn: snap.selectedColumnId
        },
        syncStatus: snap.syncStatus,
        columns: snap.columns.map((c) => ({
          id: c.id,
          progress: Number(c.progress.toFixed(3)),
          water: Math.round(c.water),
          projectedArrivalDay: c.projectedArrivalDay,
          arrivedDay: c.arrivedDay
        }))
      };
    };
    window.game = {
      get state() {
        return buildPublicState();
      },
      sim(seconds) {
        engine.sim(seconds);
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      advanceDay() {
        engine.advanceDay();
      },
      startCampaign() {
        sound.unlockAndStartBgm();
        engine.startNewCampaign(false);
      }
    };
    window.addEventListener("beforeunload", () => {
      hud.dispose();
      sound.dispose();
    });
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWkyZGRjYy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL1NvdW5kQ29udHJvbGxlci50cyIsICIuLi9zcmMvZGF0YS9jYW1wYWlnbkRhdGEudHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW11bGF0aW9uL0NhbXBhaWduRW5naW5lLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBTb3VuZENvbnRyb2xsZXIgfSBmcm9tICcuL2F1ZGlvL1NvdW5kQ29udHJvbGxlcic7XG5pbXBvcnQgeyBnZXRDb2x1bW5CeUlkLCBnZXRDb2x1bW5Qb3NpdGlvbiB9IGZyb20gJy4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBDYW1wYWlnbkVuZ2luZSB9IGZyb20gJy4vc2ltdWxhdGlvbi9DYW1wYWlnbkVuZ2luZSc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIHdpdGggZmFsbGJhY2sgZm9udCBpZiBkb2N1bWVudC5mb250cyByZWplY3RzXG4gICAgfVxuICB9XG5cbiAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtY29udGFpbmVyJyk7XG4gIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290Jyk7XG4gIGlmICghY29udGFpbmVyIHx8ICF1aVJvb3QpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoJ01pc3NpbmcgI2dhbWUtY29udGFpbmVyIG9yICN1aS1yb290Jyk7XG4gIH1cblxuICBjb25zdCBlbmdpbmUgPSBuZXcgQ2FtcGFpZ25FbmdpbmUoKTtcbiAgY29uc3Qgc291bmQgPSBuZXcgU291bmRDb250cm9sbGVyKCk7XG4gIHZvaWQgc291bmQucHJlbG9hZCgpO1xuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLmJpbmRFbmdpbmUoZW5naW5lKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzEyMjY0NCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW21hcFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGV2KSA9PiB7XG4gICAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHVpUm9vdCwgZW5naW5lLCBzb3VuZCk7XG5cbiAgY29uc3QgYnVpbGRQdWJsaWNTdGF0ZSA9ICgpID0+IHtcbiAgICBjb25zdCBzbmFwID0gZW5naW5lLmdldFNuYXBzaG90KCk7XG4gICAgY29uc3Qgc2VsID0gZ2V0Q29sdW1uQnlJZChzbmFwLmNvbHVtbnMsIHNuYXAuc2VsZWN0ZWRDb2x1bW5JZCk7XG4gICAgY29uc3QgcG9zID0gZ2V0Q29sdW1uUG9zaXRpb24oc2VsKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiBzbmFwLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHNuYXAuc2NyZWVuID09PSAnZGVmZWF0JyA/ICdnYW1lb3ZlcicgOiBzbmFwLnNjcmVlbixcbiAgICAgIHNjb3JlOiBzbmFwLnNjb3JlLFxuICAgICAgbGl2ZXM6IHNuYXAuY29sdW1ucy5maWx0ZXIoKGMpID0+IGMud2F0ZXIgPiAwKS5sZW5ndGgsXG4gICAgICBkYXk6IHNuYXAuZGF5LFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IE1hdGgucm91bmQocG9zLnggKiAxMDAwKSxcbiAgICAgICAgeTogTWF0aC5yb3VuZChwb3MueSAqIDEwMDApLFxuICAgICAgICBzZWxlY3RlZENvbHVtbjogc25hcC5zZWxlY3RlZENvbHVtbklkLFxuICAgICAgfSxcbiAgICAgIHN5bmNTdGF0dXM6IHNuYXAuc3luY1N0YXR1cyxcbiAgICAgIGNvbHVtbnM6IHNuYXAuY29sdW1ucy5tYXAoKGMpID0+ICh7XG4gICAgICAgIGlkOiBjLmlkLFxuICAgICAgICBwcm9ncmVzczogTnVtYmVyKGMucHJvZ3Jlc3MudG9GaXhlZCgzKSksXG4gICAgICAgIHdhdGVyOiBNYXRoLnJvdW5kKGMud2F0ZXIpLFxuICAgICAgICBwcm9qZWN0ZWRBcnJpdmFsRGF5OiBjLnByb2plY3RlZEFycml2YWxEYXksXG4gICAgICAgIGFycml2ZWREYXk6IGMuYXJyaXZlZERheSxcbiAgICAgIH0pKSxcbiAgICB9O1xuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBidWlsZFB1YmxpY1N0YXRlKCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBlbmdpbmUuc2ltKHNlY29uZHMpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ01hcFNjZW5lJyk7XG4gICAgfSxcbiAgICBhZHZhbmNlRGF5KCkge1xuICAgICAgZW5naW5lLmFkdmFuY2VEYXkoKTtcbiAgICB9LFxuICAgIHN0YXJ0Q2FtcGFpZ24oKSB7XG4gICAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgZW5naW5lLnN0YXJ0TmV3Q2FtcGFpZ24oZmFsc2UpO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2JlZm9yZXVubG9hZCcsICgpID0+IHtcbiAgICBodWQuZGlzcG9zZSgpO1xuICAgIHNvdW5kLmRpc3Bvc2UoKTtcbiAgfSk7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjbGljaydcbiAgfCAnZGF5X2FkdmFuY2UnXG4gIHwgJ2Rpc3BhdGNoJ1xuICB8ICd3YXRlcidcbiAgfCAnc2FuZHN0b3JtJ1xuICB8ICdwYXRyb2wnXG4gIHwgJ3ZpY3RvcnknXG4gIHwgJ2RlZmVhdCc7XG5cbmV4cG9ydCBjbGFzcyBTb3VuZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzIsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2t5enlsa3VtX29hc2lzX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNjAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fZGVzZXJ0X2NhbXBhaWduLm1wMycsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIGRheV9hZHZhbmNlOiAnYXNzZXRzL2F1ZGlvL3NmeF9kYXlfYWR2YW5jZS53YXYnLFxuICAgICAgZGlzcGF0Y2g6ICdhc3NldHMvYXVkaW8vc2Z4X2Rpc3BhdGNoLndhdicsXG4gICAgICB3YXRlcjogJ2Fzc2V0cy9hdWRpby9zZnhfd2F0ZXIud2F2JyxcbiAgICAgIHNhbmRzdG9ybTogJ2Fzc2V0cy9hdWRpby9zZnhfc2FuZHN0b3JtLndhdicsXG4gICAgICBwYXRyb2w6ICdhc3NldHMvYXVkaW8vc2Z4X3BhdHJvbC53YXYnLFxuICAgICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxuICAgICAgZGVmZWF0OiAnYXNzZXRzL2F1ZGlvL3NmeF9kZWZlYXQud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zMiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIHJhdGUgPSAxKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7IHJhdGUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICBpZiAoIW11dGVkICYmICF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjMyLCBmYWRlTXM6IDMwMCB9KTtcbiAgICB9XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBCb3JkZXJQYXRyb2wsXG4gIENvbHVtbklkLFxuICBDb2x1bW5TdGF0ZSxcbiAgQ29uY2VwdFBvcHVwRGF0YSxcbiAgQ29uY2VwdFBvcHVwSWQsXG4gIEdsb3NzYXJ5RW50cnksXG4gIE9hc2lzTm9kZSxcbiAgU2FuZHN0b3JtWm9uZSxcbiAgVHV0b3JpYWxTdGVwRGF0YSxcbiAgVmVjMixcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVEFSR0VUX1dJTkRPV19TVEFSVCA9IDE0O1xuZXhwb3J0IGNvbnN0IFRBUkdFVF9XSU5ET1dfRU5EID0gMTY7XG5leHBvcnQgY29uc3QgTUFYX0NBTVBBSUdOX0RBWVMgPSAxODtcblxuZXhwb3J0IGNvbnN0IENPTlZFUkdFTkNFX1BPSU5UOiBWZWMyID0geyB4OiAwLjY3LCB5OiAwLjQ4IH07XG5cbmV4cG9ydCBjb25zdCBSSVZFUl9GT1JUUkVTU0VTOiBBcnJheTx7IGlkOiBzdHJpbmc7IG5hbWU6IHN0cmluZzsgcG9zOiBWZWMyOyBtYWluPzogYm9vbGVhbiB9PiA9IFtcbiAgeyBpZDogJ2NpdGFkZWxfbWFpbicsIG5hbWU6ICdSaXZlciBDaXRhZGVsJywgcG9zOiB7IHg6IDAuNzcsIHk6IDAuNDYgfSwgbWFpbjogdHJ1ZSB9LFxuICB7IGlkOiAnYmFzdGlvbl9ub3J0aCcsIG5hbWU6ICdOb3J0aGVybiBXYXRjaCcsIHBvczogeyB4OiAwLjc0LCB5OiAwLjIxIH0gfSxcbiAgeyBpZDogJ2Jhc3Rpb25fc291dGgnLCBuYW1lOiAnU291dGhlcm4gV2F0Y2gnLCBwb3M6IHsgeDogMC43NiwgeTogMC43NiB9IH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUklWRVJfQk9PTVM6IEFycmF5PHsgaWQ6IHN0cmluZzsgbGFiZWw6IHN0cmluZzsgYTogVmVjMjsgYjogVmVjMiB9PiA9IFtcbiAgeyBpZDogJ2Jvb21fbm9ydGgnLCBsYWJlbDogJ0lyb24gUml2ZXIgQm9vbScsIGE6IHsgeDogMC43MSwgeTogMC4zNCB9LCBiOiB7IHg6IDAuNzksIHk6IDAuMzIgfSB9LFxuICB7IGlkOiAnYm9vbV9zb3V0aCcsIGxhYmVsOiAnQ2hhaW4gQmFycmllcicsIGE6IHsgeDogMC43MiwgeTogMC42MiB9LCBiOiB7IHg6IDAuODAsIHk6IDAuNjAgfSB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxDb2x1bW5zKCk6IENvbHVtblN0YXRlW10ge1xuICByZXR1cm4gW1xuICAgIHtcbiAgICAgIGlkOiAnbm9ydGgnLFxuICAgICAgbmFtZTogJ05vcnRoZXJuIFN0ZXBwZSBDb2x1bW4nLFxuICAgICAgc2hvcnROYW1lOiAnTm9ydGhlcm4nLFxuICAgICAgY29sb3I6ICcjRjJDOTRDJyxcbiAgICAgIGNvbG9ySGV4OiAweGYyYzk0YyxcbiAgICAgIHdheXBvaW50czogW1xuICAgICAgICB7IHg6IDAuMDksIHk6IDAuMjIgfSxcbiAgICAgICAgeyB4OiAwLjI4LCB5OiAwLjE5IH0sXG4gICAgICAgIHsgeDogMC41MSwgeTogMC4yNSB9LFxuICAgICAgICB7IHg6IDAuNjQsIHk6IDAuMzYgfSxcbiAgICAgICAgeyAuLi5DT05WRVJHRU5DRV9QT0lOVCB9LFxuICAgICAgXSxcbiAgICAgIHRvdGFsRGlzdGFuY2U6IDEyLjYsXG4gICAgICBkaXN0YW5jZVRyYXZlbGVkOiAwLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICB3YXRlcjogODYsXG4gICAgICBtYXhXYXRlcjogMTAwLFxuICAgICAgbW9yYWxlOiA5MixcbiAgICAgIHBhY2U6ICdub3JtYWwnLFxuICAgICAgcmF0aW9uaW5nOiBmYWxzZSxcbiAgICAgIGFycml2ZWREYXk6IG51bGwsXG4gICAgICBwcm9qZWN0ZWRBcnJpdmFsRGF5OiAxNCxcbiAgICAgIGRhaWx5V2F0ZXJVc2U6IDEyLFxuICAgICAgZGFpbHlTcGVlZDogMC45NSxcbiAgICAgIGluU2FuZHN0b3JtOiBmYWxzZSxcbiAgICAgIGRlbGF5ZWRCeVBhdHJvbDogZmFsc2UsXG4gICAgICBzeW5jQm9udXNEYXlzOiAwLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdjZW50ZXInLFxuICAgICAgbmFtZTogJ0NlbnRyYWwgT2FzaXMgQ29sdW1uJyxcbiAgICAgIHNob3J0TmFtZTogJ0NlbnRyYWwnLFxuICAgICAgY29sb3I6ICcjNEVDREM0JyxcbiAgICAgIGNvbG9ySGV4OiAweDRlY2RjNCxcbiAgICAgIHdheXBvaW50czogW1xuICAgICAgICB7IHg6IDAuMDgsIHk6IDAuNTAgfSxcbiAgICAgICAgeyB4OiAwLjMwLCB5OiAwLjQ3IH0sXG4gICAgICAgIHsgeDogMC41MiwgeTogMC40OSB9LFxuICAgICAgICB7IC4uLkNPTlZFUkdFTkNFX1BPSU5UIH0sXG4gICAgICBdLFxuICAgICAgdG90YWxEaXN0YW5jZTogMTEuNCxcbiAgICAgIGRpc3RhbmNlVHJhdmVsZWQ6IDAsXG4gICAgICBwcm9ncmVzczogMCxcbiAgICAgIHdhdGVyOiA4MixcbiAgICAgIG1heFdhdGVyOiAxMDAsXG4gICAgICBtb3JhbGU6IDk1LFxuICAgICAgcGFjZTogJ25vcm1hbCcsXG4gICAgICByYXRpb25pbmc6IGZhbHNlLFxuICAgICAgYXJyaXZlZERheTogbnVsbCxcbiAgICAgIHByb2plY3RlZEFycml2YWxEYXk6IDEzLFxuICAgICAgZGFpbHlXYXRlclVzZTogMTIsXG4gICAgICBkYWlseVNwZWVkOiAwLjk1LFxuICAgICAgaW5TYW5kc3Rvcm06IGZhbHNlLFxuICAgICAgZGVsYXllZEJ5UGF0cm9sOiBmYWxzZSxcbiAgICAgIHN5bmNCb251c0RheXM6IDAsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3NvdXRoJyxcbiAgICAgIG5hbWU6ICdTb3V0aGVybiBEdW5lIENvbHVtbicsXG4gICAgICBzaG9ydE5hbWU6ICdTb3V0aGVybicsXG4gICAgICBjb2xvcjogJyNGMjhCNTAnLFxuICAgICAgY29sb3JIZXg6IDB4ZjI4YjUwLFxuICAgICAgd2F5cG9pbnRzOiBbXG4gICAgICAgIHsgeDogMC4xMCwgeTogMC43NyB9LFxuICAgICAgICB7IHg6IDAuMzIsIHk6IDAuNzQgfSxcbiAgICAgICAgeyB4OiAwLjUzLCB5OiAwLjY3IH0sXG4gICAgICAgIHsgeDogMC42NSwgeTogMC41OCB9LFxuICAgICAgICB7IC4uLkNPTlZFUkdFTkNFX1BPSU5UIH0sXG4gICAgICBdLFxuICAgICAgdG90YWxEaXN0YW5jZTogMTMuOCxcbiAgICAgIGRpc3RhbmNlVHJhdmVsZWQ6IDAsXG4gICAgICBwcm9ncmVzczogMCxcbiAgICAgIHdhdGVyOiA4OCxcbiAgICAgIG1heFdhdGVyOiAxMDAsXG4gICAgICBtb3JhbGU6IDkwLFxuICAgICAgcGFjZTogJ25vcm1hbCcsXG4gICAgICByYXRpb25pbmc6IGZhbHNlLFxuICAgICAgYXJyaXZlZERheTogbnVsbCxcbiAgICAgIHByb2plY3RlZEFycml2YWxEYXk6IDE2LFxuICAgICAgZGFpbHlXYXRlclVzZTogMTMsXG4gICAgICBkYWlseVNwZWVkOiAwLjkyLFxuICAgICAgaW5TYW5kc3Rvcm06IGZhbHNlLFxuICAgICAgZGVsYXllZEJ5UGF0cm9sOiBmYWxzZSxcbiAgICAgIHN5bmNCb251c0RheXM6IDAsXG4gICAgfSxcbiAgXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxPYXNlcygpOiBPYXNpc05vZGVbXSB7XG4gIHJldHVybiBbXG4gICAge1xuICAgICAgaWQ6ICdvYXNpc19uMScsXG4gICAgICBuYW1lOiAnU3lyIFN0ZXBwZSBXZWxsJyxcbiAgICAgIGNvbHVtbklkOiAnbm9ydGgnLFxuICAgICAgcm91dGVQcm9ncmVzczogMC4zMSxcbiAgICAgIHBvczogeyB4OiAwLjI4LCB5OiAwLjE5IH0sXG4gICAgICBtYXhDYXBhY2l0eTogNTUsXG4gICAgICByZW1haW5pbmdXYXRlcjogNTUsXG4gICAgICBzY291dGVkOiB0cnVlLFxuICAgICAgYm9udXNVbmxvY2tlZDogZmFsc2UsXG4gICAgICB2aXNpdGVkOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnb2FzaXNfbjInLFxuICAgICAgbmFtZTogJ1VjaGt1ZHVrIFNwcmluZycsXG4gICAgICBjb2x1bW5JZDogJ25vcnRoJyxcbiAgICAgIHJvdXRlUHJvZ3Jlc3M6IDAuNjcsXG4gICAgICBwb3M6IHsgeDogMC41MSwgeTogMC4yNSB9LFxuICAgICAgbWF4Q2FwYWNpdHk6IDUwLFxuICAgICAgcmVtYWluaW5nV2F0ZXI6IDUwLFxuICAgICAgc2NvdXRlZDogZmFsc2UsXG4gICAgICBib251c1VubG9ja2VkOiBmYWxzZSxcbiAgICAgIHZpc2l0ZWQ6IGZhbHNlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdvYXNpc19jMScsXG4gICAgICBuYW1lOiAnVGFtZHlidWxhayBQb29sJyxcbiAgICAgIGNvbHVtbklkOiAnY2VudGVyJyxcbiAgICAgIHJvdXRlUHJvZ3Jlc3M6IDAuMzQsXG4gICAgICBwb3M6IHsgeDogMC4zMCwgeTogMC40NyB9LFxuICAgICAgbWF4Q2FwYWNpdHk6IDUyLFxuICAgICAgcmVtYWluaW5nV2F0ZXI6IDUyLFxuICAgICAgc2NvdXRlZDogdHJ1ZSxcbiAgICAgIGJvbnVzVW5sb2NrZWQ6IGZhbHNlLFxuICAgICAgdmlzaXRlZDogZmFsc2UsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ29hc2lzX2MyJyxcbiAgICAgIG5hbWU6ICdaYXJhZnNoYW4gQ2lzdGVybicsXG4gICAgICBjb2x1bW5JZDogJ2NlbnRlcicsXG4gICAgICByb3V0ZVByb2dyZXNzOiAwLjY5LFxuICAgICAgcG9zOiB7IHg6IDAuNTIsIHk6IDAuNDkgfSxcbiAgICAgIG1heENhcGFjaXR5OiA0NixcbiAgICAgIHJlbWFpbmluZ1dhdGVyOiA0NixcbiAgICAgIHNjb3V0ZWQ6IGZhbHNlLFxuICAgICAgYm9udXNVbmxvY2tlZDogZmFsc2UsXG4gICAgICB2aXNpdGVkOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnb2FzaXNfczEnLFxuICAgICAgbmFtZTogJ0thcmFrdWwgV2VsbHMnLFxuICAgICAgY29sdW1uSWQ6ICdzb3V0aCcsXG4gICAgICByb3V0ZVByb2dyZXNzOiAwLjMyLFxuICAgICAgcG9zOiB7IHg6IDAuMzIsIHk6IDAuNzQgfSxcbiAgICAgIG1heENhcGFjaXR5OiA1OCxcbiAgICAgIHJlbWFpbmluZ1dhdGVyOiA1OCxcbiAgICAgIHNjb3V0ZWQ6IHRydWUsXG4gICAgICBib251c1VubG9ja2VkOiBmYWxzZSxcbiAgICAgIHZpc2l0ZWQ6IGZhbHNlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdvYXNpc19zMicsXG4gICAgICBuYW1lOiAnQW11IER1bmUgQmFzaW4nLFxuICAgICAgY29sdW1uSWQ6ICdzb3V0aCcsXG4gICAgICByb3V0ZVByb2dyZXNzOiAwLjY2LFxuICAgICAgcG9zOiB7IHg6IDAuNTMsIHk6IDAuNjcgfSxcbiAgICAgIG1heENhcGFjaXR5OiA1NCxcbiAgICAgIHJlbWFpbmluZ1dhdGVyOiA1NCxcbiAgICAgIHNjb3V0ZWQ6IGZhbHNlLFxuICAgICAgYm9udXNVbmxvY2tlZDogZmFsc2UsXG4gICAgICB2aXNpdGVkOiBmYWxzZSxcbiAgICB9LFxuICBdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFNhbmRzdG9ybXMoKTogU2FuZHN0b3JtWm9uZVtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogJ3N0b3JtX2NlbnRyYWwnLFxuICAgICAgbmFtZTogJ0t5enlsa3VtIER1c3QgRnJvbnQnLFxuICAgICAgY2VudGVyOiB7IHg6IDAuNDIsIHk6IDAuNDggfSxcbiAgICAgIHJhZGl1czogMC4xNCxcbiAgICAgIGFmZmVjdGVkQ29sdW1uczogWydjZW50ZXInXSxcbiAgICAgIHdhcm5pbmdEYXk6IDQsXG4gICAgICBzdGFydERheTogNSxcbiAgICAgIGVuZERheTogNixcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnc3Rvcm1fbm9ydGhfc291dGgnLFxuICAgICAgbmFtZTogJ1JlZCBTYW5kcyBHYWxlJyxcbiAgICAgIGNlbnRlcjogeyB4OiAwLjU3LCB5OiAwLjMxIH0sXG4gICAgICByYWRpdXM6IDAuMTUsXG4gICAgICBhZmZlY3RlZENvbHVtbnM6IFsnbm9ydGgnLCAnY2VudGVyJ10sXG4gICAgICB3YXJuaW5nRGF5OiA5LFxuICAgICAgc3RhcnREYXk6IDEwLFxuICAgICAgZW5kRGF5OiAxMSxcbiAgICB9LFxuICBdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFBhdHJvbHMoKTogQm9yZGVyUGF0cm9sW10ge1xuICByZXR1cm4gW1xuICAgIHtcbiAgICAgIGlkOiAncGF0cm9sX25vcnRoJyxcbiAgICAgIG5hbWU6ICdOb3J0aGVybiBCb3JkZXIgUmlkZXJzJyxcbiAgICAgIHJvdXRlOiBbXG4gICAgICAgIHsgeDogMC42NCwgeTogMC4yNCB9LFxuICAgICAgICB7IHg6IDAuNjgsIHk6IDAuMzkgfSxcbiAgICAgICAgeyB4OiAwLjU4LCB5OiAwLjM1IH0sXG4gICAgICBdLFxuICAgICAgcGhhc2U6IDAuMSxcbiAgICAgIHBvczogeyB4OiAwLjY0LCB5OiAwLjI0IH0sXG4gICAgICBkYW5nZXJSYWRpdXM6IDAuMDg1LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdwYXRyb2xfc291dGgnLFxuICAgICAgbmFtZTogJ1JpdmVyYmFuayBXYXRjaCBQYXRyb2wnLFxuICAgICAgcm91dGU6IFtcbiAgICAgICAgeyB4OiAwLjY2LCB5OiAwLjY4IH0sXG4gICAgICAgIHsgeDogMC41OSwgeTogMC41NyB9LFxuICAgICAgICB7IHg6IDAuNjgsIHk6IDAuNTQgfSxcbiAgICAgIF0sXG4gICAgICBwaGFzZTogMC41LFxuICAgICAgcG9zOiB7IHg6IDAuNjYsIHk6IDAuNjggfSxcbiAgICAgIGRhbmdlclJhZGl1czogMC4wODUsXG4gICAgfSxcbiAgXTtcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBEYXRhW10gPSBbXG4gIHtcbiAgICBzdGVwOiAxLFxuICAgIHRvdGFsOiA0LFxuICAgIHRpdGxlOiAnV2VsY29tZSwgT3BlcmF0aW9uYWwgTG9naXN0aWNzIEhpc3RvcmlhbiEnLFxuICAgIGJvZHk6ICdIZWF2eSBpcm9uIHJpdmVyIGJvb21zIGFuZCBmb3J0aWZpZWQgY2l0YWRlbHMgYmxvY2sgdGhlIHJpdmVyIG9uIHRoZSBlYXN0IHNpZGUgb2YgdGhlIG1hcC4gVG8gYnlwYXNzIHRoZXNlIGRlZmVuc2VzLCB5b3UgbXVzdCBndWlkZSB0aHJlZSBpbmRlcGVuZGVudCBjb2x1bW5zIGFjcm9zcyB0aGUgS3l6eWxrdW0gRGVzZXJ0IHNvIHRoZXkgY29udmVyZ2UgdG9nZXRoZXIgYXQgdGhlIFJpdmVyIEZsYW5rIENyb3NzaW5nLicsXG4gICAgdGlwOiAnR29hbDogQnJpbmcgYWxsIDMgY29sdW1ucyB0byB0aGUgZ29sZCBDb252ZXJnZW5jZSBDcm9zc2luZyBkdXJpbmcgRGF5cyAxNFx1MjAxMzE2IHdpdGggd2F0ZXIgcmVtYWluaW5nLicsXG4gIH0sXG4gIHtcbiAgICBzdGVwOiAyLFxuICAgIHRvdGFsOiA0LFxuICAgIHRpdGxlOiAnUmVhZCB0aGUgU3luY2hyb25pemVkIERhdGUgVHJhY2snLFxuICAgIGJvZHk6ICdBdCB0aGUgYm90dG9tIG9mIHRoZSBzY3JlZW4sIGVhY2ggY29sdW1uIGhhcyBpdHMgb3duIHRpbWVsaW5lIGJhci4gVGhlIGdsb3dpbmcgZ29sZCB6b25lIG1hcmtzIERheXMgMTRcdTIwMTMxNiAoeW91ciBUYXJnZXQgV2luZG93KS4gVGhlIGJyaWdodCBwaW4gb24gZWFjaCBiYXIgc2hvd3MgZWFjaCBjb2x1bW5cdTIwMTlzIFByb2plY3RlZCBBcnJpdmFsIERheS4nLFxuICAgIHRpcDogJ0lmIG9uZSBjb2x1bW4gYXJyaXZlcyB0b28gZWFybHkgb3IgdG9vIGxhdGUgKG1vcmUgdGhhbiAyIGRheXMgYXBhcnQpLCB0aGUgZGVmZW5kZXJzIGNhbiBkZWZlYXQgdGhlbSBvbmUgYnkgb25lIScsXG4gIH0sXG4gIHtcbiAgICBzdGVwOiAzLFxuICAgIHRvdGFsOiA0LFxuICAgIHRpdGxlOiAnTWFuYWdlIE9hc2lzIFdhdGVyIEJ1ZGdldHMgJiBQYWNlJyxcbiAgICBib2R5OiAnQ2xpY2sgYW55IGNvbHVtbiBvbiB0aGUgbWFwIG9yIHRpbWVsaW5lIHRvIG9wZW4gaXRzIENvbW1hbmQgQ2FyZC4gQ2hvb3NlIEhvbGQsIE1hcmNoLCBvciBGb3JjZWQgTWFyY2ggdG8gc3BlZWQgdXAgb3Igc2xvdyBkb3duLiBUb2dnbGUgV2F0ZXIgUmF0aW9uaW5nIHRvIHNhdmUgMzUlIHdhdGVyIGVhY2ggZGF5IGF0IGEgc2xpZ2h0IGNvc3QgdG8gc3BlZWQgYW5kIG1vcmFsZS4nLFxuICAgIHRpcDogJ0NvbHVtbnMgYXV0b21hdGljYWxseSByZWZpbGwgd2F0ZXIgd2hlbiB0aGV5IHJlYWNoIGFuIE9hc2lzXHUyMDE0YnV0IGVhY2ggb2FzaXMgaG9sZHMgYSBsaW1pdGVkIHN1cHBseSEnLFxuICB9LFxuICB7XG4gICAgc3RlcDogNCxcbiAgICB0b3RhbDogNCxcbiAgICB0aXRsZTogJ1Njb3V0IERpc3BhdGNoZXMgJiBBZHZhbmNlIERheScsXG4gICAgYm9keTogJ1NlbmQgZmFzdCBSZWxheSBSaWRlcnMgdG8gc2NvdXQgdW5rbm93biBlYXN0ZXJuIG9hc2VzIChyZXZlYWxpbmcgZXhhY3Qgd2F0ZXIgYW5kIGZpbmRpbmcgaGlkZGVuIGNpc3Rlcm5zKSBvciB0byBzeW5jIHNjaGVkdWxlcyB3aXRoIGFub3RoZXIgY29sdW1uLiBXaGVuIHlvdXIgb3JkZXJzIGFyZSByZWFkeSwgY2xpY2sgXCJBZHZhbmNlIERheVwiIHRvIG1hcmNoIGZvcndhcmQhJyxcbiAgICB0aXA6ICdXYXRjaCBmb3IgZm9yZWNhc3RlZCBzYW5kc3Rvcm1zIGFuZCByb3ZpbmcgYm9yZGVyIHBhdHJvbHMgYWxvbmcgdGhlIGVhc3Rlcm4gYXBwcm9hY2hlcy4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfUE9QVVBTOiBSZWNvcmQ8Q29uY2VwdFBvcHVwSWQsIENvbmNlcHRQb3B1cERhdGE+ID0ge1xuICByaXZlcl9ib29tOiB7XG4gICAgaWQ6ICdyaXZlcl9ib29tJyxcbiAgICBraWNrZXI6ICdIaXN0b3JpY2FsIEVuZ2luZWVyaW5nJyxcbiAgICB0aXRsZTogJ1JpdmVyIEJvb21zICYgQ2hhaW4gQmFycmllcnMnLFxuICAgIGJvZHk6ICdEZWZlbmRlcnMgc3RyZXRjaGVkIGhlYXZ5IGlyb24gY2hhaW5zIGFuZCBmbG9hdGluZyB0aW1iZXIgYm9vbXMgYWNyb3NzIHRoZSByaXZlciBiZXR3ZWVuIGZvcnRpZmllZCB0b3dlcnMuIEJvYXRzIGNvdWxkIG5vdCBzYWlsIHBhc3Qgd2l0aG91dCBiZWluZyBzdG9wcGVkIHVuZGVyIGFycm93IGZpcmVcdTIwMTR3aGljaCBpcyB3aHkgYXJtaWVzIGhhZCB0byBtYXN0ZXIgb3ZlcmxhbmQgZGVzZXJ0IGNvbnZlcmdlbmNlIGluc3RlYWQuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IFdoZW4gYSBtYWluIGhpZ2h3YXkgb3Igc2hpcHBpbmcgY2FuYWwgaXMgYmxvY2tlZCwgbG9naXN0aWNzIHBsYW5uZXJzIGRlc2lnbiBhbHRlcm5hdGl2ZSBtdWx0aS1yb3V0ZSBkZXRvdXJzIHNvIHNoaXBtZW50cyBzdGlsbCBhcnJpdmUgdG9nZXRoZXIuJyxcbiAgfSxcbiAgd2F0ZXJfcmF0aW9uaW5nOiB7XG4gICAgaWQ6ICd3YXRlcl9yYXRpb25pbmcnLFxuICAgIGtpY2tlcjogJ1Jlc291cmNlIFRyYWRlLU9mZicsXG4gICAgdGl0bGU6ICdXYXRlciBSYXRpb25pbmcgQWN0aXZlJyxcbiAgICBib2R5OiAnUmF0aW9uaW5nIHJlZHVjZXMgYSBjb2x1bW5cdTIwMTlzIGRhaWx5IHdhdGVyIHVzZSBieSAzNSUsIHN0cmV0Y2hpbmcgcmVzZXJ2ZXMgYWNyb3NzIGRyeSBzdHJldGNoZXMgYmV0d2VlbiBvYXNlcy4gSG93ZXZlciwgc21hbGxlciByYXRpb25zIHNsaWdodGx5IHJlZHVjZSBtYXJjaGluZyBzcGVlZCBhbmQgbW9yYWxlLCBzbyBiYWxhbmNlIHNwZWVkIGFnYWluc3Qgc3Vydml2YWwuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IFJhdGlvbmluZyBpcyBsaWtlIHBhY2luZyB5b3VyIGJhdHRlcnksIGJ1ZGdldCwgb3IgZm9vZCBvbiBhIG11bHRpLWRheSBiYWNrcGFja2luZyB0cmlwXHUyMDE0c2F2aW5nIHJlc291cmNlcyB0b2RheSBwcmV2ZW50cyBydW5uaW5nIG91dCBiZWZvcmUgdGhlIG5leHQgcmVmaWxsLicsXG4gIH0sXG4gIHNjb3V0X2Rpc3BhdGNoOiB7XG4gICAgaWQ6ICdzY291dF9kaXNwYXRjaCcsXG4gICAga2lja2VyOiAnSW5mb3JtYXRpb24gTG9naXN0aWNzJyxcbiAgICB0aXRsZTogJ1JlbGF5IFJpZGVyIERpc3BhdGNoZXMnLFxuICAgIGJvZHk6ICdGYXN0IHJlbGF5IHJpZGVycyBjYXJyeSBtZXNzYWdlcyBiZXR3ZWVuIGluZGVwZW5kZW50IGRlc2VydCBjb2x1bW5zIG9yIHJpZGUgYWhlYWQgdG8gaW5zcGVjdCBvYXNlcy4gU2NvdXRpbmcgYW4gb2FzaXMgcmV2ZWFscyBpdHMgZXhhY3Qgd2F0ZXIgY2FwYWNpdHkgYW5kIHVubG9ja3MgYSArMTUlIGhpZGRlbiBjaXN0ZXJuIGJvbnVzLCB3aGlsZSBTeW5jIFJlbGF5cyBhbGlnbiB0d28gY29sdW1uc1x1MjAxOSB0aW1pbmcuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IE1vZGVybiBzdXBwbHkgY2hhaW5zIHJlbHkgb24gbGl2ZSB0cmFja2luZyB1cGRhdGVzIGFuZCBhZHZhbmNlIHdhcmVob3VzZSBjaGVja3Mgc28gdGVhbXMgZG9uXHUyMDE5dCBhcnJpdmUgYXQgYW4gZW1wdHkgZGVwb3Qgb3Igd2FpdCBpZGxlLicsXG4gIH0sXG4gIHNhbmRzdG9ybToge1xuICAgIGlkOiAnc2FuZHN0b3JtJyxcbiAgICBraWNrZXI6ICdXZWF0aGVyIERpc3J1cHRpb24nLFxuICAgIHRpdGxlOiAnU3VkZGVuIEt5enlsa3VtIFNhbmRzdG9ybSEnLFxuICAgIGJvZHk6ICdIaWdoIGRlc2VydCB3aW5kcyB3aGlwIHVwIGJsaW5kaW5nIHJlZCBkdXN0IGFjcm9zcyB0aGUgZHVuZXMuIENvbHVtbnMgdGhhdCBrZWVwIG1hcmNoaW5nIGluc2lkZSBhIHNhbmRzdG9ybSBtb3ZlIGF0IGxlc3MgdGhhbiBoYWxmIHNwZWVkIGFuZCBidXJuICs0MCUgZXh0cmEgd2F0ZXIuIFN3aXRjaGluZyBhIGNvbHVtbiB0byBcIkhvbGQgJiBTaGVsdGVyXCIgcHJvdGVjdHMgaXRzIHdhdGVyIHJlc2VydmVzIHVudGlsIHRoZSBza2llcyBjbGVhci4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogQWlybGluZSBzY2hlZHVsZXJzIGFuZCBkaXNhc3Rlci1yZWxpZWYgcGxhbm5lcnMgYnVpbGQgXCJidWZmZXIgZGF5c1wiIGludG8gdGltZWxpbmVzIHNvIHN1ZGRlbiBzdG9ybXMgZG9uXHUyMDE5dCBjb2xsYXBzZSB0aGUgd2hvbGUgc2NoZWR1bGUuJyxcbiAgfSxcbiAgYm9yZGVyX3BhdHJvbDoge1xuICAgIGlkOiAnYm9yZGVyX3BhdHJvbCcsXG4gICAga2lja2VyOiAnUm91dGUgU2VjdXJpdHknLFxuICAgIHRpdGxlOiAnUm92aW5nIEJvcmRlciBQYXRyb2xzJyxcbiAgICBib2R5OiAnQm9yZGVyIHdhdGNoIHJpZGVycyBzd2VlcCB0aGUgZWFzdGVybiBhcHByb2FjaGVzIG5lYXIgdGhlIHJpdmVyLiBJZiBhIHBhdHJvbCBjcm9zc2VzIGEgcmVsYXkgcmlkZXJcdTIwMTlzIHBhdGgsIHRoZSBkaXNwYXRjaCBjYW4gYmUgaW50ZXJjZXB0ZWQhIENvbHVtbnMgbWFyY2hpbmcgcmlnaHQgdGhyb3VnaCBhIHBhdHJvbCB6b25lIGFsc28gbG9zZSB0aW1lIGV2YWRpbmcgc2tpcm1pc2hlcnMuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IFJpc2sgbWFuYWdlbWVudCBtZWFucyBjaGVja2luZyByb3V0ZSBoYXphcmRzIGJlZm9yZSBkaXNwYXRjaGluZyBjb3VyaWVycyBvciBjb252b3lzXHUyMDE0YW5kIHRpbWluZyBkZXBhcnR1cmVzIHdoZW4gY29ycmlkb3JzIGFyZSBjbGVhci4nLFxuICB9LFxuICBsb2dpc3RpY3NfbGVkZ2VyOiB7XG4gICAgaWQ6ICdsb2dpc3RpY3NfbGVkZ2VyJyxcbiAgICBraWNrZXI6ICdPcGVyYXRpb25hbCBXb3JrZmxvdycsXG4gICAgdGl0bGU6ICdPcGVyYXRpb25hbCBMb2dpc3RpY3MgTGVkZ2VyIFVubG9ja2VkJyxcbiAgICBib2R5OiAnQXMgeW91ciBjb2x1bW5zIGNsb3NlIGluIG9uIHRoZSByaXZlciwgb3BlbiB0aGUgTG9naXN0aWNzIExlZGdlciAodG9wLXJpZ2h0KSB0byBydW4gYSBmdWxsIFN5bmMgQ2hlY2s6IGNvbXBhcmUgZXZlcnkgY29sdW1uXHUyMDE5cyBkYWlseSB3YXRlciBidXJuIHJhdGUsIGRheXMgb2YgcmVzZXJ2ZSBsZWZ0LCBhbmQgYXJyaXZhbCBzcHJlYWQgaW4gb25lIHRhYmxlLicsXG4gICAgcmVhbFdvcmxkOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBQcm9qZWN0IG1hbmFnZXJzIHVzZSBzeW5jaHJvbml6ZWQgc2NoZWR1bGVzIGFuZCByZXNvdXJjZSBsZWRnZXJzIChsaWtlIEdhbnR0IGNoYXJ0cykgdG8ga2VlcCBtdWx0aXBsZSBpbmRlcGVuZGVudCB0ZWFtcyBoaXR0aW5nIHRoZSBzYW1lIGRlYWRsaW5lLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgR0xPU1NBUllfRU5UUklFUzogR2xvc3NhcnlFbnRyeVtdID0gW1xuICB7XG4gICAgdGVybTogJ011bHRpLUNvbHVtbiBDb252ZXJnZW5jZScsXG4gICAgZGVmaW5pdGlvbjogJ1NlbmRpbmcgc2VwYXJhdGUgZ3JvdXBzIGFsb25nIGRpZmZlcmVudCByb3V0ZXMgc28gdGhleSBhbGwgbWVldCBhdCB0aGUgZXhhY3Qgc2FtZSBkZXN0aW5hdGlvbiB3aXRoaW4gYSBuYXJyb3cgdGltZSB3aW5kb3cuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdPYXNpcyBXYXRlciBCdWRnZXQnLFxuICAgIGRlZmluaXRpb246ICdDYWxjdWxhdGluZyBob3cgbXVjaCB3YXRlciBlYWNoIGdyb3VwIGNhcnJpZXMsIGhvdyBtdWNoIGl0IGRyaW5rcyBwZXIgZGF5LCBhbmQgaG93IG11Y2ggdGhlIG5leHQgZGVzZXJ0IHNwcmluZyBjYW4gcmVmaWxsLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnV2F0ZXIgUmF0aW9uaW5nJyxcbiAgICBkZWZpbml0aW9uOiAnQ2FyZWZ1bGx5IGxpbWl0aW5nIGRhaWx5IHdhdGVyIHBvcnRpb25zIHNvIHN1cHBsaWVzIGxhc3QgbG9uZ2VyLCB0cmFkaW5nIGEgYml0IG9mIHNwZWVkIGFuZCBjb21mb3J0IGZvciBzdXJ2aXZhbC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1JlbGF5IERpc3BhdGNoJyxcbiAgICBkZWZpbml0aW9uOiAnRmFzdCBtb3VudGVkIG1lc3NlbmdlcnMgd2hvIGNhcnJ5IHNjaGVkdWxlIHVwZGF0ZXMgYmV0d2VlbiBjb2x1bW5zIG9yIGNoZWNrIG9hc2lzIHdhdGVyIGxldmVscyBhaGVhZCBvZiB0aGUgbWFpbiBmb3JjZS4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1JpdmVyIEJvb20nLFxuICAgIGRlZmluaXRpb246ICdBIGhlYXZ5IGlyb24gY2hhaW4gb3IgZmxvYXRpbmcgbG9nIGJhcnJpZXIgc3RyZXRjaGVkIGFjcm9zcyBhIHJpdmVyIHRvIGJsb2NrIGJvYXRzIGZyb20gc2FpbGluZyBwYXN0IGEgZm9ydHJlc3MuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdTeW5jIFZhcmlhbmNlIChTcHJlYWQpJyxcbiAgICBkZWZpbml0aW9uOiAnVGhlIG51bWJlciBvZiBkYXlzIGJldHdlZW4gdGhlIGZpcnN0IGNvbHVtblx1MjAxOXMgYXJyaXZhbCBhbmQgdGhlIGxhc3QgY29sdW1uXHUyMDE5cyBhcnJpdmFsLiBLZWVwaW5nIHNwcmVhZCBhdCAyIGRheXMgb3IgbGVzcyBhY2hpZXZlcyB0cnVlIGNvbnZlcmdlbmNlLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gaW50ZXJwb2xhdGVXYXlwb2ludHMod2F5cG9pbnRzOiBWZWMyW10sIHQ6IG51bWJlcik6IFZlYzIge1xuICBjb25zdCBjbGFtcGVkID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdCkpO1xuICBpZiAod2F5cG9pbnRzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIHsgeDogMC41LCB5OiAwLjUgfTtcbiAgaWYgKHdheXBvaW50cy5sZW5ndGggPT09IDEpIHJldHVybiB7IC4uLndheXBvaW50c1swXSB9O1xuXG4gIGNvbnN0IHNlZ0xlbmd0aHM6IG51bWJlcltdID0gW107XG4gIGxldCB0b3RhbCA9IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgd2F5cG9pbnRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgIGNvbnN0IGR4ID0gd2F5cG9pbnRzW2kgKyAxXS54IC0gd2F5cG9pbnRzW2ldLng7XG4gICAgY29uc3QgZHkgPSB3YXlwb2ludHNbaSArIDFdLnkgLSB3YXlwb2ludHNbaV0ueTtcbiAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgc2VnTGVuZ3Rocy5wdXNoKGxlbik7XG4gICAgdG90YWwgKz0gbGVuO1xuICB9XG4gIGlmICh0b3RhbCA8PSAwLjAwMDEpIHJldHVybiB7IC4uLndheXBvaW50c1swXSB9O1xuXG4gIGxldCB0YXJnZXREaXN0ID0gY2xhbXBlZCAqIHRvdGFsO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IHNlZ0xlbmd0aHMubGVuZ3RoOyBpKyspIHtcbiAgICBpZiAodGFyZ2V0RGlzdCA8PSBzZWdMZW5ndGhzW2ldIHx8IGkgPT09IHNlZ0xlbmd0aHMubGVuZ3RoIC0gMSkge1xuICAgICAgY29uc3QgbG9jYWxUID0gc2VnTGVuZ3Roc1tpXSA+IDAgPyB0YXJnZXREaXN0IC8gc2VnTGVuZ3Roc1tpXSA6IDA7XG4gICAgICByZXR1cm4ge1xuICAgICAgICB4OiB3YXlwb2ludHNbaV0ueCArICh3YXlwb2ludHNbaSArIDFdLnggLSB3YXlwb2ludHNbaV0ueCkgKiBsb2NhbFQsXG4gICAgICAgIHk6IHdheXBvaW50c1tpXS55ICsgKHdheXBvaW50c1tpICsgMV0ueSAtIHdheXBvaW50c1tpXS55KSAqIGxvY2FsVCxcbiAgICAgIH07XG4gICAgfVxuICAgIHRhcmdldERpc3QgLT0gc2VnTGVuZ3Roc1tpXTtcbiAgfVxuICByZXR1cm4geyAuLi53YXlwb2ludHNbd2F5cG9pbnRzLmxlbmd0aCAtIDFdIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRDb2x1bW5Qb3NpdGlvbihjb2w6IENvbHVtblN0YXRlKTogVmVjMiB7XG4gIHJldHVybiBpbnRlcnBvbGF0ZVdheXBvaW50cyhjb2wud2F5cG9pbnRzLCBjb2wucHJvZ3Jlc3MpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q29sdW1uQnlJZChjb2x1bW5zOiBDb2x1bW5TdGF0ZVtdLCBpZDogQ29sdW1uSWQpOiBDb2x1bW5TdGF0ZSB7XG4gIHJldHVybiBjb2x1bW5zLmZpbmQoKGMpID0+IGMuaWQgPT09IGlkKSA/PyBjb2x1bW5zWzBdO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7XG4gIENPTlZFUkdFTkNFX1BPSU5ULFxuICBnZXRDb2x1bW5Qb3NpdGlvbixcbiAgUklWRVJfQk9PTVMsXG4gIFJJVkVSX0ZPUlRSRVNTRVMsXG59IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7IENhbXBhaWduRW5naW5lIH0gZnJvbSAnLi4vc2ltdWxhdGlvbi9DYW1wYWlnbkVuZ2luZSc7XG5pbXBvcnQgeyBDYW1wYWlnblNuYXBzaG90LCBDb2x1bW5JZCwgVmVjMiB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIENvbHVtblZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHRhcmdldFg6IG51bWJlcjtcbiAgdGFyZ2V0WTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgT2FzaXNWaXN1YWwge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHJpcHBsZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBlbmdpbmUhOiBDYW1wYWlnbkVuZ2luZTtcbiAgcHJpdmF0ZSBzbmFwc2hvdCE6IENhbXBhaWduU25hcHNob3Q7XG5cbiAgcHJpdmF0ZSBtYXBJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb3V0ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGJvb21HcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzdG9ybUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGNvbnZlcmdlbmNlR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgY29udmVyZ2VuY2VMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGNvbXBhc3NSb3NlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuXG4gIHByaXZhdGUgY29sdW1uVmlzdWFscyA9IG5ldyBNYXA8Q29sdW1uSWQsIENvbHVtblZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBvYXNpc1Zpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgT2FzaXNWaXN1YWw+KCk7XG4gIHByaXZhdGUgcGF0cm9sU3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyPigpO1xuICBwcml2YXRlIGRpc3BhdGNoU3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgZm9ydHJlc3NTcHJpdGVzOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyW10gPSBbXTtcblxuICBwcml2YXRlIG1hcFJlY3QgPSB7IHg6IDAsIHk6IDAsIHc6IDEyODAsIGg6IDcyMCB9O1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuXG4gIHByaXZhdGUgb25FbmdpbmVDaGFuZ2UgPSAoc25hcDogQ2FtcGFpZ25TbmFwc2hvdCkgPT4ge1xuICAgIHRoaXMuc25hcHNob3QgPSBzbmFwO1xuICAgIHRoaXMuc3luY1Zpc3VhbHMoZmFsc2UpO1xuICB9O1xuXG4gIHByaXZhdGUgb25XYXRlclJlZmlsbCA9IChwYXlsb2FkOiB7IGNvbHVtbklkOiBDb2x1bW5JZDsgb2FzaXNJZDogc3RyaW5nOyBhbW91bnQ6IG51bWJlciB9KSA9PiB7XG4gICAgY29uc3Qgb2FzaXMgPSB0aGlzLnNuYXBzaG90Py5vYXNlcy5maW5kKChvKSA9PiBvLmlkID09PSBwYXlsb2FkLm9hc2lzSWQpO1xuICAgIGlmICghb2FzaXMpIHJldHVybjtcbiAgICBjb25zdCBwID0gdGhpcy50b1NjcmVlbihvYXNpcy5wb3MpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwLngsIHAueSAtIDI0LCBgKyR7cGF5bG9hZC5hbW91bnR9IFdhdGVyYCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBjb2xvcjogJyM4Q0U3RkYnLFxuICAgICAgICBzdHJva2U6ICcjMTIyNjQ0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDYwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiBwLnkgLSA1OCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDExMDAsXG4gICAgICBlYXNlOiAnQ3ViaWMuT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH07XG5cbiAgcHJpdmF0ZSBvblJlc2l6ZSA9ICgpID0+IHtcbiAgICB0aGlzLnVwZGF0ZUxheW91dCgpO1xuICAgIHRoaXMuc3luY1Zpc3VhbHModHJ1ZSk7XG4gIH07XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ01hcFNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgYmluZEVuZ2luZShlbmdpbmU6IENhbXBhaWduRW5naW5lKTogdm9pZCB7XG4gICAgdGhpcy5lbmdpbmUgPSBlbmdpbmU7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2t5enlsa3VtX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMva3l6eWxrdW1fbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY29sdW1uX21hcmtlcicsICdhc3NldHMvc3ByaXRlcy9jb2x1bW5fbWFya2VyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnb2FzaXNfbWFya2VyJywgJ2Fzc2V0cy9zcHJpdGVzL29hc2lzX21hcmtlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ZvcnRyZXNzX3JpdmVyJywgJ2Fzc2V0cy9zcHJpdGVzL2ZvcnRyZXNzX3JpdmVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2NvdXRfcmlkZXInLCAnYXNzZXRzL3Nwcml0ZXMvc2NvdXRfcmlkZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwYXRyb2xfbWFya2VyJywgJ2Fzc2V0cy9zcHJpdGVzL3BhdHJvbF9tYXJrZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb21wYXNzX3Jvc2UnLCAnYXNzZXRzL3Nwcml0ZXMvY29tcGFzc19yb3NlLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuZW5naW5lKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ01hcFNjZW5lIHJlcXVpcmVzIENhbXBhaWduRW5naW5lIGJvdW5kIGJlZm9yZSBib290Jyk7XG4gICAgfVxuICAgIHRoaXMuc25hcHNob3QgPSB0aGlzLmVuZ2luZS5nZXRTbmFwc2hvdCgpO1xuXG4gICAgLy8gQmFzZSBtYXAgaW1hZ2VcbiAgICB0aGlzLm1hcEltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2t5enlsa3VtX21hcCcpLnNldE9yaWdpbigwLCAwKS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFZlY3RvciBsYXllcnMgZm9yIHJvdXRlcywgaXJvbiByaXZlciBib29tcywgYW5kIHNhbmRzdG9ybXNcbiAgICB0aGlzLnJvdXRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEwKTtcbiAgICB0aGlzLmJvb21HcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTUpO1xuICAgIHRoaXMuc3Rvcm1HcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNDIpO1xuXG4gICAgLy8gQ29udmVyZ2VuY2UgQ3Jvc3NpbmcgQmVhY29uXG4gICAgdGhpcy5jb252ZXJnZW5jZUdsb3cgPSB0aGlzLmFkZFxuICAgICAgLmNpcmNsZSgwLCAwLCAyNiwgMHhkNGFmMzcsIDAuMjgpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmYwYjgsIDAuOTUpXG4gICAgICAuc2V0RGVwdGgoMTgpO1xuXG4gICAgdGhpcy5jb252ZXJnZW5jZUxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdDT05WRVJHRU5DRVxcbkNST1NTSU5HJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBjb2xvcjogJyNGRkY2RDgnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMTIyNjQ0JyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAzIH0sXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgIC5zZXREZXB0aCgyOCk7XG5cbiAgICAvLyBSaXZlciBGb3J0cmVzc2VzIChpbnRlcmFjdGl2ZSB0byBzaG93IFJpdmVyIEJvb20gaW5mbylcbiAgICB0aGlzLmZvcnRyZXNzU3ByaXRlcyA9IFtdO1xuICAgIGZvciAoY29uc3QgZm9ydCBvZiBSSVZFUl9GT1JUUkVTU0VTKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDIyKTtcbiAgICAgIGNvbnN0IGltZyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCAnZm9ydHJlc3Nfcml2ZXInKVxuICAgICAgICAuc2V0U2NhbGUoZm9ydC5tYWluID8gMC4zIDogMC4yMSlcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGltZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNuYXBzaG90LnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgdGhpcy5lbmdpbmUudHJpZ2dlckNvbmNlcHRQb3B1cCgncml2ZXJfYm9vbScsIHRydWUpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGxibCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIGZvcnQubWFpbiA/IDM2IDogMjYsIGZvcnQubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGZvbnRTaXplOiBmb3J0Lm1haW4gPyAnMTJweCcgOiAnMTFweCcsXG4gICAgICAgICAgY29sb3I6ICcjRkZGNEQ0JyxcbiAgICAgICAgICBzdHJva2U6ICcjMTIyNjQ0JyxcbiAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcbiAgICAgIGMuYWRkKFtpbWcsIGxibF0pO1xuICAgICAgYy5zZXREYXRhKCdwb3MnLCBmb3J0LnBvcyk7XG4gICAgICB0aGlzLmZvcnRyZXNzU3ByaXRlcy5wdXNoKGMpO1xuICAgIH1cblxuICAgIC8vIE9hc2VzXG4gICAgdGhpcy5vYXNpc1Zpc3VhbHMuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IG9hc2lzIG9mIHRoaXMuc25hcHNob3Qub2FzZXMpIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMjQpO1xuICAgICAgY29uc3QgcmlwcGxlID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCAyLCAyMiwgMHg0N2I1ZmYsIDAuMilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4N2FkN2ZmLCAwLjc1KTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCAnb2FzaXNfbWFya2VyJylcbiAgICAgICAgLnNldFNjYWxlKDAuMjEpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBzcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zbmFwc2hvdC5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuZW5naW5lLnNlbGVjdENvbHVtbihvYXNpcy5jb2x1bW5JZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAyMiwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgY29sb3I6ICcjRTZGOUZGJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDE4LDM4LDY4LDAuODUpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDApO1xuICAgICAgYy5hZGQoW3JpcHBsZSwgc3ByaXRlLCBsYWJlbF0pO1xuICAgICAgdGhpcy5vYXNpc1Zpc3VhbHMuc2V0KG9hc2lzLmlkLCB7IGNvbnRhaW5lcjogYywgcmlwcGxlLCBzcHJpdGUsIGxhYmVsIH0pO1xuICAgIH1cblxuICAgIC8vIEJvcmRlciBQYXRyb2xzXG4gICAgdGhpcy5wYXRyb2xTcHJpdGVzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBwYXRyb2wgb2YgdGhpcy5zbmFwc2hvdC5wYXRyb2xzKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDMwKTtcbiAgICAgIGNvbnN0IGF1cmEgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIDI0LCAweGI4MzIyNywgMC4xNilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhmZjdiNmUsIDAuNjUpO1xuICAgICAgY29uc3QgaW1nID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsICdwYXRyb2xfbWFya2VyJylcbiAgICAgICAgLnNldFNjYWxlKDAuMTcpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBpbWcub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zbmFwc2hvdC5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuZW5naW5lLnRyaWdnZXJDb25jZXB0UG9wdXAoJ2JvcmRlcl9wYXRyb2wnLCB0cnVlKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBjLmFkZChbYXVyYSwgaW1nXSk7XG4gICAgICB0aGlzLnBhdHJvbFNwcml0ZXMuc2V0KHBhdHJvbC5pZCwgYyk7XG4gICAgfVxuXG4gICAgLy8gVGhyZWUgSW5kZXBlbmRlbnQgQ29sdW1uc1xuICAgIHRoaXMuY29sdW1uVmlzdWFscy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgY29sIG9mIHRoaXMuc25hcHNob3QuY29sdW1ucykge1xuICAgICAgY29uc3QgYyA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgzNSk7XG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCAnY29sdW1uX21hcmtlcicpXG4gICAgICAgIC5zZXRTY2FsZSgwLjIyKVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc25hcHNob3Quc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICB0aGlzLmVuZ2luZS5zZWxlY3RDb2x1bW4oY29sLmlkKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMjcsIGNvbC5zaG9ydE5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgY29sb3I6ICcjRkZGN0UyJyxcbiAgICAgICAgICBzdHJva2U6ICcjMTIyNjQ0JyxcbiAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcblxuICAgICAgYy5hZGQoW3JpbmcsIHNwcml0ZSwgYmFkZ2VCZywgbGFiZWxdKTtcbiAgICAgIHRoaXMuY29sdW1uVmlzdWFscy5zZXQoY29sLmlkLCB7XG4gICAgICAgIGNvbnRhaW5lcjogYyxcbiAgICAgICAgcmluZyxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBiYWRnZUJnLFxuICAgICAgICBsYWJlbCxcbiAgICAgICAgdGFyZ2V0WDogMCxcbiAgICAgICAgdGFyZ2V0WTogMCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIE9ybmF0ZSBDb21wYXNzIFJvc2UgaW4gYm90dG9tLWxlZnQgb2YgbWFwIHBsYXkgYXJlYVxuICAgIHRoaXMuY29tcGFzc1Jvc2UgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdjb21wYXNzX3Jvc2UnKVxuICAgICAgLnNldFNjYWxlKDAuMzIpXG4gICAgICAuc2V0QWxwaGEoMC44OClcbiAgICAgIC5zZXREZXB0aCgyMCk7XG5cbiAgICAvLyBTdWJzY3JpYmUgdG8gZW5naW5lICYgcmVzaXplIGV2ZW50c1xuICAgIHRoaXMuZW5naW5lLm9uKCdjaGFuZ2UnLCB0aGlzLm9uRW5naW5lQ2hhbmdlKTtcbiAgICB0aGlzLmVuZ2luZS5vbignd2F0ZXJSZWZpbGwnLCB0aGlzLm9uV2F0ZXJSZWZpbGwpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemUpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZ2luZS5vZmYoJ2NoYW5nZScsIHRoaXMub25FbmdpbmVDaGFuZ2UpO1xuICAgICAgdGhpcy5lbmdpbmUub2ZmKCd3YXRlclJlZmlsbCcsIHRoaXMub25XYXRlclJlZmlsbCk7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnVwZGF0ZUxheW91dCgpO1xuICAgIHRoaXMuc3luY1Zpc3VhbHModHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUxheW91dCgpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICAvLyBSZXNlcnZlIHRvcCAmIGJvdHRvbSBIVUQgYmFuZHMgc28gdGhlIHBsYXlhYmxlIG1hcCBzaXRzIGNsZWFubHkgaW4gdmlld1xuICAgIGNvbnN0IGlzU2hvcnQgPSBoIDwgNDgwO1xuICAgIGNvbnN0IGlzTmFycm93ID0gdyA8IDcyMDtcbiAgICBjb25zdCB0b3BNYXJnaW4gPSBpc1Nob3J0ID8gNDQgOiA1NjtcbiAgICBjb25zdCBib3R0b21NYXJnaW4gPSBpc1Nob3J0ID8gMTA0IDogaXNOYXJyb3cgPyAxNjYgOiAxNDg7XG5cbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgzMjAsIHcpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDE4MCwgaCAtIHRvcE1hcmdpbiAtIGJvdHRvbU1hcmdpbik7XG5cbiAgICAvLyBDb3ZlciBmdWxsIGNhbnZhcyB3aXRoIG1hcCBiYWNrZ3JvdW5kIHdoaWxlIGtlZXBpbmcgbm9ybWFsaXplZCBwbGF5IGNvb3JkaW5hdGVzIGluc2lkZSB2aXNpYmxlIGFyZWFcbiAgICBjb25zdCBtYXBBc3BlY3QgPSAyMDQ4IC8gMTAyNDtcbiAgICBsZXQgYmdXID0gdztcbiAgICBsZXQgYmdIID0gYmdXIC8gbWFwQXNwZWN0O1xuICAgIGlmIChiZ0ggPCBoKSB7XG4gICAgICBiZ0ggPSBoO1xuICAgICAgYmdXID0gYmdIICogbWFwQXNwZWN0O1xuICAgIH1cbiAgICB0aGlzLm1hcEltYWdlLnNldERpc3BsYXlTaXplKGJnVywgYmdIKTtcbiAgICB0aGlzLm1hcEltYWdlLnNldFBvc2l0aW9uKCh3IC0gYmdXKSAqIDAuNSwgKGggLSBiZ0gpICogMC41KTtcblxuICAgIC8vIFBsYXlhYmxlIG1hcCBjb29yZGluYXRlIGJveCAoa2VlcHMgcm91dGVzL29hc2VzL3JpdmVyIGluc2lkZSB2aXNpYmxlIHdpbmRvdyBhYm92ZSB0aW1lbGluZSlcbiAgICBjb25zdCBwYWRYID0gTWF0aC5tYXgoMTgsIGF2YWlsVyAqIDAuMDI1KTtcbiAgICBjb25zdCBwYWRZID0gTWF0aC5tYXgoMTAsIGF2YWlsSCAqIDAuMDQpO1xuICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgIHg6IHBhZFgsXG4gICAgICB5OiB0b3BNYXJnaW4gKyBwYWRZLFxuICAgICAgdzogYXZhaWxXIC0gcGFkWCAqIDIsXG4gICAgICBoOiBhdmFpbEggLSBwYWRZICogMixcbiAgICB9O1xuXG4gICAgLy8gUG9zaXRpb24gY29tcGFzcyByb3NlIGNsZWFubHkgaW4gbG93ZXItbGVmdCBvZiB2aXNpYmxlIG1hcFxuICAgIGNvbnN0IGNvbXBhc3NTY2FsZSA9IE1hdGgubWluKDAuMzQsIE1hdGgubWF4KDAuMTgsIE1hdGgubWluKGF2YWlsVywgYXZhaWxIKSAvIDE0MDApKTtcbiAgICB0aGlzLmNvbXBhc3NSb3NlXG4gICAgICAuc2V0U2NhbGUoY29tcGFzc1NjYWxlKVxuICAgICAgLnNldFBvc2l0aW9uKHRoaXMubWFwUmVjdC54ICsgNDIsIHRoaXMubWFwUmVjdC55ICsgdGhpcy5tYXBSZWN0LmggLSAzNik7XG5cbiAgICAvLyBQb3NpdGlvbiBjb252ZXJnZW5jZSBtYXJrZXJcbiAgICBjb25zdCBjb252ID0gdGhpcy50b1NjcmVlbihDT05WRVJHRU5DRV9QT0lOVCk7XG4gICAgdGhpcy5jb252ZXJnZW5jZUdsb3cuc2V0UG9zaXRpb24oY29udi54LCBjb252LnkpO1xuICAgIHRoaXMuY29udmVyZ2VuY2VMYWJlbC5zZXRQb3NpdGlvbihjb252LngsIGNvbnYueSArIDI0KTtcblxuICAgIC8vIFBvc2l0aW9uIGZvcnRyZXNzZXNcbiAgICBjb25zdCBmb3J0U2NhbGVGYWN0b3IgPSBNYXRoLm1pbigxLCBNYXRoLm1heCgwLjYyLCBhdmFpbFcgLyAxMTAwKSk7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuZm9ydHJlc3NTcHJpdGVzKSB7XG4gICAgICBjb25zdCBwb3MgPSBjLmdldERhdGEoJ3BvcycpIGFzIFZlYzI7XG4gICAgICBjb25zdCBwID0gdGhpcy50b1NjcmVlbihwb3MpO1xuICAgICAgYy5zZXRQb3NpdGlvbihwLngsIHAueSkuc2V0U2NhbGUoZm9ydFNjYWxlRmFjdG9yKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRvU2NyZWVuKHY6IFZlYzIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcFJlY3QueCArIHYueCAqIHRoaXMubWFwUmVjdC53LFxuICAgICAgeTogdGhpcy5tYXBSZWN0LnkgKyB2LnkgKiB0aGlzLm1hcFJlY3QuaCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVmlzdWFscyhzbmFwSW1tZWRpYXRlOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNuYXBzaG90KSByZXR1cm47XG5cbiAgICBjb25zdCB1bml0U2NhbGUgPSBNYXRoLm1pbigxLCBNYXRoLm1heCgwLjY4LCB0aGlzLm1hcFJlY3QudyAvIDEwODApKTtcblxuICAgIC8vIDEuIERyYXcgZGVzZXJ0IHJvdXRlc1xuICAgIHRoaXMucm91dGVHcmFwaGljcy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgY29sIG9mIHRoaXMuc25hcHNob3QuY29sdW1ucykge1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IGNvbC5pZCA9PT0gdGhpcy5zbmFwc2hvdC5zZWxlY3RlZENvbHVtbklkO1xuICAgICAgY29uc3QgcHRzID0gY29sLndheXBvaW50cy5tYXAoKHdwKSA9PiB0aGlzLnRvU2NyZWVuKHdwKSk7XG5cbiAgICAgIC8vIEJhc2UgZGFzaGVkIHBhcmNobWVudC1pbmsgcm91dGVcbiAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lU3R5bGUoaXNTZWxlY3RlZCA/IDQgOiAyLjUsIDB4MWEzNjVkLCBpc1NlbGVjdGVkID8gMC44NSA6IDAuNDUpO1xuICAgICAgdGhpcy5kcmF3RGFzaGVkUGF0aCh0aGlzLnJvdXRlR3JhcGhpY3MsIHB0cywgMTAsIDcpO1xuXG4gICAgICAvLyBDb2xvcmVkIGhpZ2hsaWdodCBhbG9uZyByb3V0ZVxuICAgICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmxpbmVTdHlsZShpc1NlbGVjdGVkID8gMyA6IDIsIGNvbC5jb2xvckhleCwgaXNTZWxlY3RlZCA/IDAuOTUgOiAwLjY1KTtcbiAgICAgIHRoaXMuZHJhd0Rhc2hlZFBhdGgodGhpcy5yb3V0ZUdyYXBoaWNzLCBwdHMsIDgsIDkpO1xuICAgIH1cblxuICAgIC8vIDIuIERyYXcgUml2ZXIgQm9vbXMgJiBJcm9uIENoYWluIEJhcnJpZXJzIGFjcm9zcyB0aGUgcml2ZXJcbiAgICB0aGlzLmJvb21HcmFwaGljcy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgYm9vbSBvZiBSSVZFUl9CT09NUykge1xuICAgICAgY29uc3QgYSA9IHRoaXMudG9TY3JlZW4oYm9vbS5hKTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLnRvU2NyZWVuKGJvb20uYik7XG4gICAgICB0aGlzLmJvb21HcmFwaGljcy5saW5lU3R5bGUoNiwgMHgyNDE5MGUsIDAuOSk7XG4gICAgICB0aGlzLmJvb21HcmFwaGljcy5saW5lQmV0d2VlbihhLngsIGEueSwgYi54LCBiLnkpO1xuICAgICAgdGhpcy5ib29tR3JhcGhpY3MubGluZVN0eWxlKDMsIDB4ZDRhZjM3LCAwLjk1KTtcbiAgICAgIHRoaXMuZHJhd0Rhc2hlZFBhdGgodGhpcy5ib29tR3JhcGhpY3MsIFthLCBiXSwgNywgNSk7XG4gICAgICAvLyBBbmNob3IgcG9zdHNcbiAgICAgIHRoaXMuYm9vbUdyYXBoaWNzLmZpbGxTdHlsZSgweGI4MzIyNywgMSk7XG4gICAgICB0aGlzLmJvb21HcmFwaGljcy5maWxsQ2lyY2xlKGEueCwgYS55LCA1KTtcbiAgICAgIHRoaXMuYm9vbUdyYXBoaWNzLmZpbGxDaXJjbGUoYi54LCBiLnksIDUpO1xuICAgIH1cblxuICAgIC8vIDMuIFVwZGF0ZSBPYXNlc1xuICAgIGZvciAoY29uc3Qgb2FzaXMgb2YgdGhpcy5zbmFwc2hvdC5vYXNlcykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5vYXNpc1Zpc3VhbHMuZ2V0KG9hc2lzLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnRvU2NyZWVuKG9hc2lzLnBvcyk7XG4gICAgICB2aXMuY29udGFpbmVyLnNldFBvc2l0aW9uKHAueCwgcC55KS5zZXRTY2FsZSh1bml0U2NhbGUpO1xuICAgICAgY29uc3Qgd2F0ZXJUZXh0ID0gb2FzaXMuc2NvdXRlZFxuICAgICAgICA/IGAke01hdGgucm91bmQob2FzaXMucmVtYWluaW5nV2F0ZXIpfXdgXG4gICAgICAgIDogJz93JztcbiAgICAgIHZpcy5sYWJlbC5zZXRUZXh0KGAke29hc2lzLm5hbWUuc3BsaXQoJyAnKVswXX0gJHt3YXRlclRleHR9YCk7XG4gICAgICB2aXMuc3ByaXRlLnNldEFscGhhKG9hc2lzLnJlbWFpbmluZ1dhdGVyID4gMCA/IDEgOiAwLjQ1KTtcbiAgICAgIHZpcy5yaXBwbGUuc2V0VmlzaWJsZShvYXNpcy5yZW1haW5pbmdXYXRlciA+IDApO1xuICAgIH1cblxuICAgIC8vIDQuIFVwZGF0ZSBCb3JkZXIgUGF0cm9sc1xuICAgIGZvciAoY29uc3QgcGF0cm9sIG9mIHRoaXMuc25hcHNob3QucGF0cm9scykge1xuICAgICAgY29uc3QgYyA9IHRoaXMucGF0cm9sU3ByaXRlcy5nZXQocGF0cm9sLmlkKTtcbiAgICAgIGlmICghYykgY29udGludWU7XG4gICAgICBjb25zdCBwID0gdGhpcy50b1NjcmVlbihwYXRyb2wucG9zKTtcbiAgICAgIGlmIChzbmFwSW1tZWRpYXRlKSB7XG4gICAgICAgIGMuc2V0UG9zaXRpb24ocC54LCBwLnkpLnNldFNjYWxlKHVuaXRTY2FsZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLnNldFNjYWxlKHVuaXRTY2FsZSk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogYyxcbiAgICAgICAgICB4OiBwLngsXG4gICAgICAgICAgeTogcC55LFxuICAgICAgICAgIGR1cmF0aW9uOiA0MjAsXG4gICAgICAgICAgZWFzZTogJ1NpbmUuSW5PdXQnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA1LiBVcGRhdGUgQ29sdW1uc1xuICAgIGZvciAoY29uc3QgY29sIG9mIHRoaXMuc25hcHNob3QuY29sdW1ucykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5jb2x1bW5WaXN1YWxzLmdldChjb2wuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcCA9IHRoaXMudG9TY3JlZW4oZ2V0Q29sdW1uUG9zaXRpb24oY29sKSk7XG4gICAgICB2aXMudGFyZ2V0WCA9IHAueDtcbiAgICAgIHZpcy50YXJnZXRZID0gcC55O1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRTY2FsZSh1bml0U2NhbGUpO1xuXG4gICAgICBpZiAoc25hcEltbWVkaWF0ZSkge1xuICAgICAgICB2aXMuY29udGFpbmVyLnNldFBvc2l0aW9uKHAueCwgcC55KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdmlzLmNvbnRhaW5lcixcbiAgICAgICAgICB4OiBwLngsXG4gICAgICAgICAgeTogcC55LFxuICAgICAgICAgIGR1cmF0aW9uOiA0NjAsXG4gICAgICAgICAgZWFzZTogJ0N1YmljLk91dCcsXG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gY29sLmlkID09PSB0aGlzLnNuYXBzaG90LnNlbGVjdGVkQ29sdW1uSWQ7XG4gICAgICB2aXMucmluZy5jbGVhcigpO1xuICAgICAgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgICAgdmlzLnJpbmcubGluZVN0eWxlKDQsIDB4ZmZmM2M0LCAwLjk4KTtcbiAgICAgICAgdmlzLnJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIDMyKTtcbiAgICAgIH1cbiAgICAgIHZpcy5yaW5nLmxpbmVTdHlsZSgzLCBjb2wuY29sb3JIZXgsIDAuOTUpO1xuICAgICAgdmlzLnJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIDI3KTtcblxuICAgICAgY29uc3Qgd2F0ZXJDb2xvciA9IGNvbC53YXRlciA8IDMwID8gJyNGRjhFODInIDogJyM5RUU4RkYnO1xuICAgICAgdmlzLmxhYmVsLnNldFRleHQoYCR7Y29sLnNob3J0TmFtZX0gJHtNYXRoLnJvdW5kKGNvbC53YXRlcil9JWApO1xuICAgICAgdmlzLmxhYmVsLnNldENvbG9yKHdhdGVyQ29sb3IpO1xuICAgIH1cblxuICAgIC8vIDYuIFVwZGF0ZSBBY3RpdmUgU2NvdXQgRGlzcGF0Y2ggUmlkZXJzXG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgZm9yIChjb25zdCBkaXNwIG9mIHRoaXMuc25hcHNob3QuZGlzcGF0Y2hlcykge1xuICAgICAgaWYgKGRpc3Auc3RhdHVzICE9PSAnZW5fcm91dGUnKSBjb250aW51ZTtcbiAgICAgIGFjdGl2ZUlkcy5hZGQoZGlzcC5pZCk7XG4gICAgICBsZXQgcmlkZXIgPSB0aGlzLmRpc3BhdGNoU3ByaXRlcy5nZXQoZGlzcC5pZCk7XG4gICAgICBjb25zdCBmcm9tID0gdGhpcy50b1NjcmVlbihkaXNwLmZyb21Qb3MpO1xuICAgICAgY29uc3QgdG8gPSB0aGlzLnRvU2NyZWVuKGRpc3AudG9Qb3MpO1xuICAgICAgaWYgKCFyaWRlcikge1xuICAgICAgICByaWRlciA9IHRoaXMuYWRkLmltYWdlKGZyb20ueCwgZnJvbS55LCAnc2NvdXRfcmlkZXInKS5zZXREZXB0aCg0MCk7XG4gICAgICAgIHRoaXMuZGlzcGF0Y2hTcHJpdGVzLnNldChkaXNwLmlkLCByaWRlcik7XG4gICAgICB9XG4gICAgICByaWRlci5zZXRTY2FsZSgwLjIgKiB1bml0U2NhbGUpO1xuICAgICAgcmlkZXIuc2V0RmxpcFgodG8ueCA8IGZyb20ueCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiByaWRlcixcbiAgICAgICAgeDogKGZyb20ueCArIHRvLngpICogMC41LFxuICAgICAgICB5OiAoZnJvbS55ICsgdG8ueSkgKiAwLjUsXG4gICAgICAgIGR1cmF0aW9uOiA1MDAsXG4gICAgICAgIGVhc2U6ICdRdWFkLk91dCcsXG4gICAgICB9KTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBbaWQsIHNwcl0gb2YgdGhpcy5kaXNwYXRjaFNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwci5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZGlzcGF0Y2hTcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RGFzaGVkUGF0aChcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgcHRzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0+LFxuICAgIGRhc2hMZW46IG51bWJlcixcbiAgICBnYXBMZW46IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHB0cy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSBwdHNbaV07XG4gICAgICBjb25zdCBiID0gcHRzW2kgKyAxXTtcbiAgICAgIGNvbnN0IGR4ID0gYi54IC0gYS54O1xuICAgICAgY29uc3QgZHkgPSBiLnkgLSBhLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgaWYgKGRpc3QgPD0gMC4xKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHV4ID0gZHggLyBkaXN0O1xuICAgICAgY29uc3QgdXkgPSBkeSAvIGRpc3Q7XG4gICAgICBsZXQgY3Vyc29yID0gMDtcbiAgICAgIHdoaWxlIChjdXJzb3IgPCBkaXN0KSB7XG4gICAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGRpc3QsIGN1cnNvciArIGRhc2hMZW4pO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKGEueCArIHV4ICogY3Vyc29yLCBhLnkgKyB1eSAqIGN1cnNvciwgYS54ICsgdXggKiBlbmQsIGEueSArIHV5ICogZW5kKTtcbiAgICAgICAgY3Vyc29yICs9IGRhc2hMZW4gKyBnYXBMZW47XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkICs9IGRlbHRhICogMC4wMDE7XG5cbiAgICAvLyBHZW50bGUgcHVsc2Ugb24gQ29udmVyZ2VuY2UgQ3Jvc3NpbmcgYmVhY29uXG4gICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMy4wKSAqIDAuMTtcbiAgICB0aGlzLmNvbnZlcmdlbmNlR2xvdy5zZXRTY2FsZShwdWxzZSk7XG5cbiAgICAvLyBTdWJ0bGUgb2FzaXMgcmlwcGxlIGFuaW1hdGlvblxuICAgIGZvciAoY29uc3QgdmlzIG9mIHRoaXMub2FzaXNWaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBpZiAodmlzLnJpcHBsZS52aXNpYmxlKSB7XG4gICAgICAgIGNvbnN0IHMgPSAwLjkyICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMi40KSAqIDAuMTI7XG4gICAgICAgIHZpcy5yaXBwbGUuc2V0U2NhbGUocyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQW5pbWF0ZWQgc2FuZHN0b3JtIGNsb3VkcyAod2FybmluZyBvciBhY3RpdmUpXG4gICAgdGhpcy5zdG9ybUdyYXBoaWNzLmNsZWFyKCk7XG4gICAgaWYgKHRoaXMuc25hcHNob3QpIHtcbiAgICAgIGZvciAoY29uc3Qgc3Rvcm0gb2YgdGhpcy5zbmFwc2hvdC5zYW5kc3Rvcm1zKSB7XG4gICAgICAgIGNvbnN0IGlzQWN0aXZlID0gdGhpcy5zbmFwc2hvdC5kYXkgPj0gc3Rvcm0uc3RhcnREYXkgJiYgdGhpcy5zbmFwc2hvdC5kYXkgPD0gc3Rvcm0uZW5kRGF5O1xuICAgICAgICBjb25zdCBpc1dhcm5pbmcgPSB0aGlzLnNuYXBzaG90LmRheSA9PT0gc3Rvcm0ud2FybmluZ0RheTtcbiAgICAgICAgaWYgKCFpc0FjdGl2ZSAmJiAhaXNXYXJuaW5nKSBjb250aW51ZTtcblxuICAgICAgICBjb25zdCBjID0gdGhpcy50b1NjcmVlbihzdG9ybS5jZW50ZXIpO1xuICAgICAgICBjb25zdCByID0gc3Rvcm0ucmFkaXVzICogdGhpcy5tYXBSZWN0Lnc7XG4gICAgICAgIGNvbnN0IGRyaWZ0WCA9IE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEuNCkgKiA4O1xuICAgICAgICBjb25zdCBkcmlmdFkgPSBNYXRoLmNvcyh0aGlzLmVsYXBzZWQgKiAxLjEpICogNTtcblxuICAgICAgICB0aGlzLnN0b3JtR3JhcGhpY3MuZmlsbFN0eWxlKGlzQWN0aXZlID8gMHhjOTdhMWQgOiAweGU2YzI4MCwgaXNBY3RpdmUgPyAwLjM0IDogMC4xNik7XG4gICAgICAgIHRoaXMuc3Rvcm1HcmFwaGljcy5maWxsQ2lyY2xlKGMueCArIGRyaWZ0WCwgYy55ICsgZHJpZnRZLCByKTtcbiAgICAgICAgdGhpcy5zdG9ybUdyYXBoaWNzLmxpbmVTdHlsZShpc0FjdGl2ZSA/IDMgOiAyLCBpc0FjdGl2ZSA/IDB4ZmZiMzQ3IDogMHhmNGU0YmMsIGlzQWN0aXZlID8gMC44NSA6IDAuNik7XG4gICAgICAgIHRoaXMuc3Rvcm1HcmFwaGljcy5zdHJva2VDaXJjbGUoYy54ICsgZHJpZnRYLCBjLnkgKyBkcmlmdFksIHIpO1xuXG4gICAgICAgIGlmIChpc0FjdGl2ZSkge1xuICAgICAgICAgIC8vIFN3aXJsaW5nIGlubmVyIGR1c3QgYXJjc1xuICAgICAgICAgIHRoaXMuc3Rvcm1HcmFwaGljcy5saW5lU3R5bGUoMiwgMHhmNGU0YmMsIDAuNDUpO1xuICAgICAgICAgIGZvciAobGV0IGsgPSAwOyBrIDwgMzsgaysrKSB7XG4gICAgICAgICAgICBjb25zdCBhbmcgPSB0aGlzLmVsYXBzZWQgKiAxLjggKyBrICogMi4xO1xuICAgICAgICAgICAgY29uc3Qgc3IgPSByICogKDAuMzUgKyBrICogMC4yKTtcbiAgICAgICAgICAgIHRoaXMuc3Rvcm1HcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgICAgICAgIHRoaXMuc3Rvcm1HcmFwaGljcy5hcmMoYy54ICsgZHJpZnRYLCBjLnkgKyBkcmlmdFksIHNyLCBhbmcsIGFuZyArIDEuNCk7XG4gICAgICAgICAgICB0aGlzLnN0b3JtR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBDT05DRVBUX1BPUFVQUyxcbiAgY3JlYXRlSW5pdGlhbENvbHVtbnMsXG4gIGNyZWF0ZUluaXRpYWxPYXNlcyxcbiAgY3JlYXRlSW5pdGlhbFBhdHJvbHMsXG4gIGNyZWF0ZUluaXRpYWxTYW5kc3Rvcm1zLFxuICBnZXRDb2x1bW5Qb3NpdGlvbixcbiAgaW50ZXJwb2xhdGVXYXlwb2ludHMsXG4gIE1BWF9DQU1QQUlHTl9EQVlTLFxuICBUQVJHRVRfV0lORE9XX0VORCxcbiAgVEFSR0VUX1dJTkRPV19TVEFSVCxcbiAgVFVUT1JJQUxfU1RFUFMsXG59IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7XG4gIEJvcmRlclBhdHJvbCxcbiAgQ2FtcGFpZ25FdmVudExvZyxcbiAgQ2FtcGFpZ25TbmFwc2hvdCxcbiAgQ29sdW1uSWQsXG4gIENvbHVtblN0YXRlLFxuICBDb25jZXB0UG9wdXBEYXRhLFxuICBDb25jZXB0UG9wdXBJZCxcbiAgR2FtZVNjcmVlbixcbiAgT2FzaXNOb2RlLFxuICBQYWNlTW9kZSxcbiAgU2FuZHN0b3JtWm9uZSxcbiAgU2NvdXREaXNwYXRjaCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEVuZ2luZUV2ZW50cyB7XG4gIGNoYW5nZTogKHNuYXBzaG90OiBDYW1wYWlnblNuYXBzaG90KSA9PiB2b2lkO1xuICBzZng6IChrZXk6ICdjbGljaycgfCAnZGF5X2FkdmFuY2UnIHwgJ2Rpc3BhdGNoJyB8ICd3YXRlcicgfCAnc2FuZHN0b3JtJyB8ICdwYXRyb2wnIHwgJ3ZpY3RvcnknIHwgJ2RlZmVhdCcpID0+IHZvaWQ7XG4gIHdhdGVyUmVmaWxsOiAocGF5bG9hZDogeyBjb2x1bW5JZDogQ29sdW1uSWQ7IG9hc2lzSWQ6IHN0cmluZzsgYW1vdW50OiBudW1iZXIgfSkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIENhbXBhaWduRW5naW5lIGV4dGVuZHMgRXZlbnRFbWl0dGVyPEVuZ2luZUV2ZW50cz4ge1xuICBwcml2YXRlIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHByaXZhdGUgZGF5ID0gMTtcbiAgcHJpdmF0ZSBzZWxlY3RlZENvbHVtbklkOiBDb2x1bW5JZCA9ICdjZW50ZXInO1xuICBwcml2YXRlIGNvbHVtbnM6IENvbHVtblN0YXRlW10gPSBbXTtcbiAgcHJpdmF0ZSBvYXNlczogT2FzaXNOb2RlW10gPSBbXTtcbiAgcHJpdmF0ZSBkaXNwYXRjaGVzOiBTY291dERpc3BhdGNoW10gPSBbXTtcbiAgcHJpdmF0ZSBzYW5kc3Rvcm1zOiBTYW5kc3Rvcm1ab25lW10gPSBbXTtcbiAgcHJpdmF0ZSBwYXRyb2xzOiBCb3JkZXJQYXRyb2xbXSA9IFtdO1xuICBwcml2YXRlIHNlZW5Qb3B1cHMgPSBuZXcgU2V0PENvbmNlcHRQb3B1cElkPigpO1xuICBwcml2YXRlIHBvcHVwUXVldWU6IENvbmNlcHRQb3B1cElkW10gPSBbXTtcbiAgcHJpdmF0ZSBhY3RpdmVQb3B1cDogQ29uY2VwdFBvcHVwRGF0YSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHR1dG9yaWFsU3RlcDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGVkZ2VyT3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSBlbmRSZWFzb24gPSAnJztcbiAgcHJpdmF0ZSBlbmRTdW1tYXJ5ID0gJyc7XG4gIHByaXZhdGUgcmVjZW50TG9nOiBDYW1wYWlnbkV2ZW50TG9nW10gPSBbXTtcbiAgcHJpdmF0ZSBkaXNwYXRjaGVzVXNlZFRvZGF5ID0gMDtcbiAgcHJpdmF0ZSByZWFkb25seSBtYXhEaXNwYXRjaGVzUGVyRGF5ID0gMjtcbiAgcHJpdmF0ZSBkaXNwYXRjaENvdW50ZXIgPSAwO1xuICBwcml2YXRlIHNpbUFjY3VtdWxhdG9yID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMucmVzZXREYXRhKCk7XG4gIH1cblxuICBwcml2YXRlIHJlc2V0RGF0YSgpOiB2b2lkIHtcbiAgICB0aGlzLmRheSA9IDE7XG4gICAgdGhpcy5zZWxlY3RlZENvbHVtbklkID0gJ2NlbnRlcic7XG4gICAgdGhpcy5jb2x1bW5zID0gY3JlYXRlSW5pdGlhbENvbHVtbnMoKTtcbiAgICB0aGlzLm9hc2VzID0gY3JlYXRlSW5pdGlhbE9hc2VzKCk7XG4gICAgdGhpcy5kaXNwYXRjaGVzID0gW107XG4gICAgdGhpcy5zYW5kc3Rvcm1zID0gY3JlYXRlSW5pdGlhbFNhbmRzdG9ybXMoKTtcbiAgICB0aGlzLnBhdHJvbHMgPSBjcmVhdGVJbml0aWFsUGF0cm9scygpO1xuICAgIHRoaXMuc2VlblBvcHVwcy5jbGVhcigpO1xuICAgIHRoaXMucG9wdXBRdWV1ZSA9IFtdO1xuICAgIHRoaXMuYWN0aXZlUG9wdXAgPSBudWxsO1xuICAgIHRoaXMubGVkZ2VyT3BlbiA9IGZhbHNlO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuZW5kUmVhc29uID0gJyc7XG4gICAgdGhpcy5lbmRTdW1tYXJ5ID0gJyc7XG4gICAgdGhpcy5kaXNwYXRjaGVzVXNlZFRvZGF5ID0gMDtcbiAgICB0aGlzLnJlY2VudExvZyA9IFtcbiAgICAgIHtcbiAgICAgICAgZGF5OiAxLFxuICAgICAgICB0aXRsZTogJ0NhbXBhaWduIExhdW5jaGVkJyxcbiAgICAgICAgZGV0YWlsOiAnVGhyZWUgaW5kZXBlbmRlbnQgY29sdW1ucyBkZXBhcnQgYWNyb3NzIHRoZSBLeXp5bGt1bSBEZXNlcnQgdG93YXJkIHRoZSBSaXZlciBGbGFuayBDcm9zc2luZy4nLFxuICAgICAgICBzZXZlcml0eTogJ2luZm8nLFxuICAgICAgfSxcbiAgICBdO1xuICAgIHRoaXMucmVjb21wdXRlUHJvamVjdGlvbnMoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0NhbXBhaWduKHNob3dUdXRvcmlhbCA9IHRydWUpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0RGF0YSgpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gc2hvd1R1dG9yaWFsID8gMCA6IG51bGw7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyByZXBsYXlDYW1wYWlnbigpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXJ0TmV3Q2FtcGFpZ24oZmFsc2UpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdENvbHVtbihpZDogQ29sdW1uSWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWxlY3RlZENvbHVtbklkID09PSBpZCkgcmV0dXJuO1xuICAgIHRoaXMuc2VsZWN0ZWRDb2x1bW5JZCA9IGlkO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0Q29sdW1uUGFjZShpZDogQ29sdW1uSWQsIHBhY2U6IFBhY2VNb2RlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBjb2wgPSB0aGlzLmNvbHVtbnMuZmluZCgoYykgPT4gYy5pZCA9PT0gaWQpO1xuICAgIGlmICghY29sIHx8IGNvbC5hcnJpdmVkRGF5ICE9PSBudWxsKSByZXR1cm47XG4gICAgY29sLnBhY2UgPSBwYWNlO1xuICAgIHRoaXMucmVjb21wdXRlUHJvamVjdGlvbnMoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVJhdGlvbmluZyhpZDogQ29sdW1uSWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IGNvbCA9IHRoaXMuY29sdW1ucy5maW5kKChjKSA9PiBjLmlkID09PSBpZCk7XG4gICAgaWYgKCFjb2wgfHwgY29sLmFycml2ZWREYXkgIT09IG51bGwpIHJldHVybjtcbiAgICBjb2wucmF0aW9uaW5nID0gIWNvbC5yYXRpb25pbmc7XG4gICAgaWYgKGNvbC5yYXRpb25pbmcpIHtcbiAgICAgIHRoaXMucXVldWVDb25jZXB0UG9wdXAoJ3dhdGVyX3JhdGlvbmluZycpO1xuICAgIH1cbiAgICB0aGlzLnJlY29tcHV0ZVByb2plY3Rpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAwO1xuICAgIHRoaXMubGVkZ2VyT3BlbiA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gbnVsbCkgcmV0dXJuO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwICsgMSA8IFRVVE9SSUFMX1NURVBTLmxlbmd0aCkge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgKz0gMTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSBudWxsO1xuICAgICAgdGhpcy5mbHVzaFBvcHVwUXVldWUoKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gbnVsbDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZmx1c2hQb3B1cFF1ZXVlKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckNvbmNlcHRQb3B1cChpZDogQ29uY2VwdFBvcHVwSWQsIGZvcmNlID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAoIWZvcmNlICYmIHRoaXMuc2VlblBvcHVwcy5oYXMoaWQpKSByZXR1cm47XG4gICAgdGhpcy5zZWVuUG9wdXBzLmFkZChpZCk7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwICE9PSBudWxsIHx8IHRoaXMuYWN0aXZlUG9wdXAgIT09IG51bGwpIHtcbiAgICAgIGlmICghdGhpcy5wb3B1cFF1ZXVlLmluY2x1ZGVzKGlkKSkge1xuICAgICAgICB0aGlzLnBvcHVwUXVldWUucHVzaChpZCk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuYWN0aXZlUG9wdXAgPSBDT05DRVBUX1BPUFVQU1tpZF07XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIHF1ZXVlQ29uY2VwdFBvcHVwKGlkOiBDb25jZXB0UG9wdXBJZCk6IHZvaWQge1xuICAgIHRoaXMudHJpZ2dlckNvbmNlcHRQb3B1cChpZCwgZmFsc2UpO1xuICB9XG5cbiAgcHVibGljIGRpc21pc3NQb3B1cCgpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVBvcHVwID0gbnVsbDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZmx1c2hQb3B1cFF1ZXVlKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIGZsdXNoUG9wdXBRdWV1ZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgIT09IG51bGwgfHwgdGhpcy5hY3RpdmVQb3B1cCAhPT0gbnVsbCkgcmV0dXJuO1xuICAgIGNvbnN0IG5leHRJZCA9IHRoaXMucG9wdXBRdWV1ZS5zaGlmdCgpO1xuICAgIGlmIChuZXh0SWQpIHtcbiAgICAgIHRoaXMuYWN0aXZlUG9wdXAgPSBDT05DRVBUX1BPUFVQU1tuZXh0SWRdO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRMZWRnZXJPcGVuKG9wZW46IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmxlZGdlck9wZW4gPSBvcGVuO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0TmV4dFVuc2NvdXRlZE9hc2lzKGNvbHVtbklkOiBDb2x1bW5JZCk6IE9hc2lzTm9kZSB8IG51bGwge1xuICAgIHJldHVybiAoXG4gICAgICB0aGlzLm9hc2VzLmZpbmQoKG8pID0+IG8uY29sdW1uSWQgPT09IGNvbHVtbklkICYmICFvLnZpc2l0ZWQgJiYgIW8uc2NvdXRlZCkgPz9cbiAgICAgIHRoaXMub2FzZXMuZmluZCgobykgPT4gby5jb2x1bW5JZCA9PT0gY29sdW1uSWQgJiYgIW8udmlzaXRlZCAmJiAhby5ib251c1VubG9ja2VkKSA/P1xuICAgICAgbnVsbFxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZXN0aW1hdGVJbnRlcmNlcHRSaXNrKGZyb21Qb3M6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSwgdG9Qb3M6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSk6ICdsb3cnIHwgJ21vZGVyYXRlJyB8ICdoaWdoJyB7XG4gICAgbGV0IG1pbkRpc3QgPSA5OTk7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGF0cm9scykge1xuICAgICAgLy8gU2FtcGxlIG1pZHBvaW50IGFuZCBkZXN0aW5hdGlvblxuICAgICAgY29uc3QgbWlkWCA9IChmcm9tUG9zLnggKyB0b1Bvcy54KSAqIDAuNTtcbiAgICAgIGNvbnN0IG1pZFkgPSAoZnJvbVBvcy55ICsgdG9Qb3MueSkgKiAwLjU7XG4gICAgICBjb25zdCBkTWlkID0gTWF0aC5oeXBvdChwLnBvcy54IC0gbWlkWCwgcC5wb3MueSAtIG1pZFkpO1xuICAgICAgY29uc3QgZFRvID0gTWF0aC5oeXBvdChwLnBvcy54IC0gdG9Qb3MueCwgcC5wb3MueSAtIHRvUG9zLnkpO1xuICAgICAgbWluRGlzdCA9IE1hdGgubWluKG1pbkRpc3QsIGRNaWQsIGRUbyk7XG4gICAgfVxuICAgIGlmIChtaW5EaXN0IDwgMC4wOTUpIHJldHVybiAnaGlnaCc7XG4gICAgaWYgKG1pbkRpc3QgPCAwLjE3KSByZXR1cm4gJ21vZGVyYXRlJztcbiAgICByZXR1cm4gJ2xvdyc7XG4gIH1cblxuICBwdWJsaWMgc2VuZFNjb3V0RGlzcGF0Y2goZnJvbUNvbHVtbklkOiBDb2x1bW5JZCwga2luZDogJ3Njb3V0X29hc2lzJyB8ICdzeW5jX3JlbGF5Jyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuZGlzcGF0Y2hlc1VzZWRUb2RheSA+PSB0aGlzLm1heERpc3BhdGNoZXNQZXJEYXkpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGZyb21Db2wgPSB0aGlzLmNvbHVtbnMuZmluZCgoYykgPT4gYy5pZCA9PT0gZnJvbUNvbHVtbklkKTtcbiAgICBpZiAoIWZyb21Db2wgfHwgZnJvbUNvbC5hcnJpdmVkRGF5ICE9PSBudWxsKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBmcm9tUG9zID0gZ2V0Q29sdW1uUG9zaXRpb24oZnJvbUNvbCk7XG4gICAgbGV0IHRhcmdldElkID0gJyc7XG4gICAgbGV0IHRvUG9zID0geyB4OiAwLjUsIHk6IDAuNSB9O1xuXG4gICAgaWYgKGtpbmQgPT09ICdzY291dF9vYXNpcycpIHtcbiAgICAgIGNvbnN0IG9hc2lzID0gdGhpcy5nZXROZXh0VW5zY291dGVkT2FzaXMoZnJvbUNvbHVtbklkKTtcbiAgICAgIGlmICghb2FzaXMpIHJldHVybiBmYWxzZTtcbiAgICAgIHRhcmdldElkID0gb2FzaXMuaWQ7XG4gICAgICB0b1BvcyA9IHsgLi4ub2FzaXMucG9zIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFN5bmMgcmVsYXkgdG8gdGhlIGNvbHVtbiBmdXJ0aGVzdCBpbiBwcm9qZWN0ZWQgYXJyaXZhbCBmcm9tIGZyb21Db2xcbiAgICAgIGNvbnN0IG90aGVycyA9IHRoaXMuY29sdW1ucy5maWx0ZXIoKGMpID0+IGMuaWQgIT09IGZyb21Db2x1bW5JZCAmJiBjLmFycml2ZWREYXkgPT09IG51bGwpO1xuICAgICAgaWYgKG90aGVycy5sZW5ndGggPT09IDApIHJldHVybiBmYWxzZTtcbiAgICAgIG90aGVycy5zb3J0KFxuICAgICAgICAoYSwgYikgPT5cbiAgICAgICAgICBNYXRoLmFicyhiLnByb2plY3RlZEFycml2YWxEYXkgLSBmcm9tQ29sLnByb2plY3RlZEFycml2YWxEYXkpIC1cbiAgICAgICAgICBNYXRoLmFicyhhLnByb2plY3RlZEFycml2YWxEYXkgLSBmcm9tQ29sLnByb2plY3RlZEFycml2YWxEYXkpXG4gICAgICApO1xuICAgICAgY29uc3QgdGFyZ2V0Q29sID0gb3RoZXJzWzBdO1xuICAgICAgdGFyZ2V0SWQgPSB0YXJnZXRDb2wuaWQ7XG4gICAgICB0b1BvcyA9IGdldENvbHVtblBvc2l0aW9uKHRhcmdldENvbCk7XG4gICAgfVxuXG4gICAgY29uc3QgcmlzayA9IHRoaXMuZXN0aW1hdGVJbnRlcmNlcHRSaXNrKGZyb21Qb3MsIHRvUG9zKTtcbiAgICBjb25zdCBkaXNwYXRjaDogU2NvdXREaXNwYXRjaCA9IHtcbiAgICAgIGlkOiBgZGlzcF8keysrdGhpcy5kaXNwYXRjaENvdW50ZXJ9YCxcbiAgICAgIGZyb21Db2x1bW5JZCxcbiAgICAgIGtpbmQsXG4gICAgICB0YXJnZXRJZCxcbiAgICAgIGZyb21Qb3MsXG4gICAgICB0b1BvcyxcbiAgICAgIGRheXNUb3RhbDogMSxcbiAgICAgIGRheXNFbGFwc2VkOiAwLFxuICAgICAgc3RhdHVzOiAnZW5fcm91dGUnLFxuICAgICAgaW50ZXJjZXB0UmlzazogcmlzayxcbiAgICB9O1xuXG4gICAgdGhpcy5kaXNwYXRjaGVzLnB1c2goZGlzcGF0Y2gpO1xuICAgIHRoaXMuZGlzcGF0Y2hlc1VzZWRUb2RheSArPSAxO1xuICAgIHRoaXMucHVzaExvZyhcbiAgICAgIGtpbmQgPT09ICdzY291dF9vYXNpcycgPyAnT2FzaXMgU2NvdXQgU2VudCcgOiAnU3luYyBSZWxheSBEaXNwYXRjaGVkJyxcbiAgICAgIGAke2Zyb21Db2wuc2hvcnROYW1lfSBzZW50IGEgcmVsYXkgcmlkZXIgKCR7cmlza30gcGF0cm9sIHJpc2spLmAsXG4gICAgICAnaW5mbydcbiAgICApO1xuICAgIHRoaXMucXVldWVDb25jZXB0UG9wdXAoJ3Njb3V0X2Rpc3BhdGNoJyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZGlzcGF0Y2gnKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlRGF5KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwICE9PSBudWxsKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IG51bGw7XG4gICAgfVxuXG4gICAgdGhpcy5kYXkgKz0gMTtcbiAgICB0aGlzLmRpc3BhdGNoZXNVc2VkVG9kYXkgPSAwO1xuXG4gICAgLy8gMS4gTW92ZSBib3JkZXIgcGF0cm9scyBhbG9uZyB0aGVpciByb3V0ZXNcbiAgICBmb3IgKGNvbnN0IHBhdHJvbCBvZiB0aGlzLnBhdHJvbHMpIHtcbiAgICAgIHBhdHJvbC5waGFzZSA9IChwYXRyb2wucGhhc2UgKyAwLjI0KSAlIDE7XG4gICAgICBjb25zdCBsb29wID0gWy4uLnBhdHJvbC5yb3V0ZSwgcGF0cm9sLnJvdXRlWzBdXTtcbiAgICAgIHBhdHJvbC5wb3MgPSBpbnRlcnBvbGF0ZVdheXBvaW50cyhsb29wLCBwYXRyb2wucGhhc2UpO1xuICAgIH1cblxuICAgIC8vIDIuIENoZWNrIGFjdGl2ZSBzYW5kc3Rvcm1zXG4gICAgY29uc3QgYWN0aXZlU3Rvcm1zID0gdGhpcy5zYW5kc3Rvcm1zLmZpbHRlcigocykgPT4gdGhpcy5kYXkgPj0gcy5zdGFydERheSAmJiB0aGlzLmRheSA8PSBzLmVuZERheSk7XG4gICAgY29uc3Qgd2FybmluZ1N0b3JtcyA9IHRoaXMuc2FuZHN0b3Jtcy5maWx0ZXIoKHMpID0+IHRoaXMuZGF5ID09PSBzLndhcm5pbmdEYXkpO1xuXG4gICAgaWYgKHdhcm5pbmdTdG9ybXMubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy5wdXNoTG9nKFxuICAgICAgICAnU2FuZHN0b3JtIEZvcmVjYXN0JyxcbiAgICAgICAgYCR7d2FybmluZ1N0b3Jtc1swXS5uYW1lfSBhcHByb2FjaGVzIHRvbW9ycm93ISBDb25zaWRlciBob2xkaW5nIGFmZmVjdGVkIGNvbHVtbnMgdG8gc2F2ZSB3YXRlci5gLFxuICAgICAgICAnd2FybidcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChhY3RpdmVTdG9ybXMubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc2FuZHN0b3JtJyk7XG4gICAgICB0aGlzLnF1ZXVlQ29uY2VwdFBvcHVwKCdzYW5kc3Rvcm0nKTtcbiAgICAgIHRoaXMucHVzaExvZyhcbiAgICAgICAgJ1NhbmRzdG9ybSBTd2VlcHMgRHVuZXMnLFxuICAgICAgICBgJHthY3RpdmVTdG9ybXNbMF0ubmFtZX0gcmVkdWNlcyBtYXJjaCBzcGVlZCBhbmQgaW5jcmVhc2VzIHdhdGVyIGxvc3MgdW5sZXNzIHNoZWx0ZXJlZC5gLFxuICAgICAgICAnZGFuZ2VyJ1xuICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyAzLiBSZXNvbHZlIGVuLXJvdXRlIHNjb3V0IGRpc3BhdGNoZXNcbiAgICBmb3IgKGNvbnN0IGQgb2YgdGhpcy5kaXNwYXRjaGVzKSB7XG4gICAgICBpZiAoZC5zdGF0dXMgIT09ICdlbl9yb3V0ZScpIGNvbnRpbnVlO1xuICAgICAgZC5kYXlzRWxhcHNlZCArPSAxO1xuICAgICAgaWYgKGQuZGF5c0VsYXBzZWQgPj0gZC5kYXlzVG90YWwpIHtcbiAgICAgICAgLy8gRGV0ZXJtaW5pc3RpYyBwYXRyb2wgaW50ZXJjZXB0aW9uIGNoZWNrIGJhc2VkIG9uIHJpc2sgJiBkYXlcbiAgICAgICAgY29uc3QgaW50ZXJjZXB0ZWQgPVxuICAgICAgICAgIGQuaW50ZXJjZXB0UmlzayA9PT0gJ2hpZ2gnIHx8XG4gICAgICAgICAgKGQuaW50ZXJjZXB0UmlzayA9PT0gJ21vZGVyYXRlJyAmJiAodGhpcy5kYXkgKyB0aGlzLmRpc3BhdGNoQ291bnRlcikgJSAzID09PSAwKTtcblxuICAgICAgICBpZiAoaW50ZXJjZXB0ZWQpIHtcbiAgICAgICAgICBkLnN0YXR1cyA9ICdpbnRlcmNlcHRlZCc7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAncGF0cm9sJyk7XG4gICAgICAgICAgdGhpcy5xdWV1ZUNvbmNlcHRQb3B1cCgnYm9yZGVyX3BhdHJvbCcpO1xuICAgICAgICAgIHRoaXMucHVzaExvZyhcbiAgICAgICAgICAgICdSZWxheSBJbnRlcmNlcHRlZCEnLFxuICAgICAgICAgICAgJ0Egcm92aW5nIGJvcmRlciBwYXRyb2wgZm9yY2VkIG91ciByZWxheSByaWRlciB0byB0dXJuIGJhY2suIFdhaXQgZm9yIHBhdHJvbHMgdG8gc2hpZnQhJyxcbiAgICAgICAgICAgICdkYW5nZXInXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBkLnN0YXR1cyA9ICdjb21wbGV0ZWQnO1xuICAgICAgICAgIGlmIChkLmtpbmQgPT09ICdzY291dF9vYXNpcycpIHtcbiAgICAgICAgICAgIGNvbnN0IG9hc2lzID0gdGhpcy5vYXNlcy5maW5kKChvKSA9PiBvLmlkID09PSBkLnRhcmdldElkKTtcbiAgICAgICAgICAgIGlmIChvYXNpcykge1xuICAgICAgICAgICAgICBvYXNpcy5zY291dGVkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgaWYgKCFvYXNpcy5ib251c1VubG9ja2VkKSB7XG4gICAgICAgICAgICAgICAgb2FzaXMuYm9udXNVbmxvY2tlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgY29uc3QgYm9udXMgPSBNYXRoLnJvdW5kKG9hc2lzLm1heENhcGFjaXR5ICogMC4yKTtcbiAgICAgICAgICAgICAgICBvYXNpcy5tYXhDYXBhY2l0eSArPSBib251cztcbiAgICAgICAgICAgICAgICBvYXNpcy5yZW1haW5pbmdXYXRlciArPSBib251cztcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB0aGlzLnNjb3JlICs9IDc1O1xuICAgICAgICAgICAgICB0aGlzLnB1c2hMb2coXG4gICAgICAgICAgICAgICAgJ09hc2lzIFNjb3V0ZWQnLFxuICAgICAgICAgICAgICAgIGAke29hc2lzLm5hbWV9IHN1cnZleWVkISBFeGFjdCB3YXRlciBjb25maXJtZWQgKCR7b2FzaXMucmVtYWluaW5nV2F0ZXJ9IHVuaXRzKSB3aXRoIGhpZGRlbiBjaXN0ZXJuIGJvbnVzLmAsXG4gICAgICAgICAgICAgICAgJ2dvb2QnXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnN0IHRhcmdldENvbCA9IHRoaXMuY29sdW1ucy5maW5kKChjKSA9PiBjLmlkID09PSBkLnRhcmdldElkKTtcbiAgICAgICAgICAgIGNvbnN0IGZyb21Db2wgPSB0aGlzLmNvbHVtbnMuZmluZCgoYykgPT4gYy5pZCA9PT0gZC5mcm9tQ29sdW1uSWQpO1xuICAgICAgICAgICAgaWYgKHRhcmdldENvbCAmJiBmcm9tQ29sKSB7XG4gICAgICAgICAgICAgIHRhcmdldENvbC5zeW5jQm9udXNEYXlzID0gMjtcbiAgICAgICAgICAgICAgZnJvbUNvbC5zeW5jQm9udXNEYXlzID0gMjtcbiAgICAgICAgICAgICAgdGFyZ2V0Q29sLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGFyZ2V0Q29sLm1vcmFsZSArIDEwKTtcbiAgICAgICAgICAgICAgZnJvbUNvbC5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIGZyb21Db2wubW9yYWxlICsgOCk7XG4gICAgICAgICAgICAgIHRoaXMuc2NvcmUgKz0gODA7XG4gICAgICAgICAgICAgIHRoaXMucHVzaExvZyhcbiAgICAgICAgICAgICAgICAnQ29sdW1ucyBTeW5jaHJvbml6ZWQnLFxuICAgICAgICAgICAgICAgIGBSZWxheSByaWRlciBsaW5rZWQgJHtmcm9tQ29sLnNob3J0TmFtZX0gJiAke3RhcmdldENvbC5zaG9ydE5hbWV9ICgrbW9yYWxlICYgc3RlYWR5IG1hcmNoIGZvciAyIGRheXMpLmAsXG4gICAgICAgICAgICAgICAgJ2dvb2QnXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIC8vIEtlZXAgb25seSByZWNlbnQgZGlzcGF0Y2hlcyBmb3IgdmlzdWFsIHRyYWlsc1xuICAgIHRoaXMuZGlzcGF0Y2hlcyA9IHRoaXMuZGlzcGF0Y2hlcy5maWx0ZXIoKGQpID0+IGQuc3RhdHVzID09PSAnZW5fcm91dGUnIHx8IGQuZGF5c0VsYXBzZWQgPD0gMSk7XG5cbiAgICAvLyA0LiBBZHZhbmNlIGVhY2ggY29sdW1uXG4gICAgbGV0IGFueVdhdGVyUmVmaWxsID0gZmFsc2U7XG4gICAgbGV0IGFueVBhdHJvbERlbGF5ID0gZmFsc2U7XG5cbiAgICBmb3IgKGNvbnN0IGNvbCBvZiB0aGlzLmNvbHVtbnMpIHtcbiAgICAgIGNvbnN0IGluU3Rvcm0gPSBhY3RpdmVTdG9ybXMuc29tZSgocykgPT4gcy5hZmZlY3RlZENvbHVtbnMuaW5jbHVkZXMoY29sLmlkKSkgJiYgY29sLmFycml2ZWREYXkgPT09IG51bGw7XG4gICAgICBjb2wuaW5TYW5kc3Rvcm0gPSBpblN0b3JtO1xuICAgICAgY29sLmRlbGF5ZWRCeVBhdHJvbCA9IGZhbHNlO1xuXG4gICAgICBpZiAoY29sLmFycml2ZWREYXkgIT09IG51bGwpIHtcbiAgICAgICAgLy8gV2FpdGluZyBhdCBjb252ZXJnZW5jZSBzdGFnaW5nIHBvaW50IGJ1cm5zIHNtYWxsIHN0YW5kYnkgd2F0ZXJcbiAgICAgICAgY29uc3Qgc3RhbmRieVdhdGVyID0gY29sLnJhdGlvbmluZyA/IDQgOiA2O1xuICAgICAgICBjb2wud2F0ZXIgPSBNYXRoLm1heCgwLCBjb2wud2F0ZXIgLSBzdGFuZGJ5V2F0ZXIpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgeyBzcGVlZCwgd2F0ZXJVc2UsIG1vcmFsZURlbHRhIH0gPSB0aGlzLmNvbXB1dGVEYWlseVJhdGVzKGNvbCwgaW5TdG9ybSk7XG4gICAgICBjb25zdCBwcmV2UHJvZ3Jlc3MgPSBjb2wucHJvZ3Jlc3M7XG5cbiAgICAgIC8vIENoZWNrIGJvcmRlciBwYXRyb2wgcHJveGltaXR5IG5lYXIgZWFzdGVybiBkZXNlcnRcbiAgICAgIGNvbnN0IHBvc0JlZm9yZSA9IGdldENvbHVtblBvc2l0aW9uKGNvbCk7XG4gICAgICBsZXQgYWN0dWFsU3BlZWQgPSBzcGVlZDtcbiAgICAgIGlmIChjb2wucGFjZSAhPT0gJ2hvbGQnKSB7XG4gICAgICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBhdHJvbHMpIHtcbiAgICAgICAgICBpZiAoTWF0aC5oeXBvdChwLnBvcy54IC0gcG9zQmVmb3JlLngsIHAucG9zLnkgLSBwb3NCZWZvcmUueSkgPCBwLmRhbmdlclJhZGl1cykge1xuICAgICAgICAgICAgYWN0dWFsU3BlZWQgKj0gMC43MjtcbiAgICAgICAgICAgIGNvbC5kZWxheWVkQnlQYXRyb2wgPSB0cnVlO1xuICAgICAgICAgICAgYW55UGF0cm9sRGVsYXkgPSB0cnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjb2wuZGlzdGFuY2VUcmF2ZWxlZCA9IE1hdGgubWluKGNvbC50b3RhbERpc3RhbmNlLCBjb2wuZGlzdGFuY2VUcmF2ZWxlZCArIGFjdHVhbFNwZWVkKTtcbiAgICAgIGNvbC5wcm9ncmVzcyA9IGNvbC5kaXN0YW5jZVRyYXZlbGVkIC8gY29sLnRvdGFsRGlzdGFuY2U7XG4gICAgICBjb2wud2F0ZXIgPSBNYXRoLm1heCgwLCBjb2wud2F0ZXIgLSB3YXRlclVzZSk7XG4gICAgICBjb2wubW9yYWxlID0gTWF0aC5tYXgoMzAsIE1hdGgubWluKDEwMCwgY29sLm1vcmFsZSArIG1vcmFsZURlbHRhKSk7XG4gICAgICBpZiAoY29sLnN5bmNCb251c0RheXMgPiAwKSBjb2wuc3luY0JvbnVzRGF5cyAtPSAxO1xuXG4gICAgICAvLyBDaGVjayBPYXNpcyByZXBsZW5pc2htZW50IHdoZW4gY3Jvc3Npbmcgb3IgcmVzdGluZyBhdCBhbiBvYXNpc1xuICAgICAgZm9yIChjb25zdCBvYXNpcyBvZiB0aGlzLm9hc2VzKSB7XG4gICAgICAgIGlmIChvYXNpcy5jb2x1bW5JZCAhPT0gY29sLmlkIHx8IG9hc2lzLnJlbWFpbmluZ1dhdGVyIDw9IDApIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBjcm9zc2VkID0gcHJldlByb2dyZXNzIDwgb2FzaXMucm91dGVQcm9ncmVzcyAmJiBjb2wucHJvZ3Jlc3MgPj0gb2FzaXMucm91dGVQcm9ncmVzcztcbiAgICAgICAgY29uc3QgbmVhcmJ5ID0gTWF0aC5hYnMoY29sLnByb2dyZXNzIC0gb2FzaXMucm91dGVQcm9ncmVzcykgPD0gMC4wNjtcbiAgICAgICAgaWYgKGNyb3NzZWQgfHwgbmVhcmJ5KSB7XG4gICAgICAgICAgb2FzaXMuc2NvdXRlZCA9IHRydWU7XG4gICAgICAgICAgb2FzaXMudmlzaXRlZCA9IHRydWU7XG4gICAgICAgICAgY29uc3QgbmVlZGVkID0gY29sLm1heFdhdGVyIC0gY29sLndhdGVyO1xuICAgICAgICAgIGlmIChuZWVkZWQgPiAwKSB7XG4gICAgICAgICAgICBjb25zdCBkcmF3biA9IE1hdGgubWluKG5lZWRlZCwgb2FzaXMucmVtYWluaW5nV2F0ZXIpO1xuICAgICAgICAgICAgY29sLndhdGVyICs9IGRyYXduO1xuICAgICAgICAgICAgb2FzaXMucmVtYWluaW5nV2F0ZXIgLT0gZHJhd247XG4gICAgICAgICAgICBhbnlXYXRlclJlZmlsbCA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLnNjb3JlICs9IDQwO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCd3YXRlclJlZmlsbCcsIHsgY29sdW1uSWQ6IGNvbC5pZCwgb2FzaXNJZDogb2FzaXMuaWQsIGFtb3VudDogTWF0aC5yb3VuZChkcmF3bikgfSk7XG4gICAgICAgICAgICB0aGlzLnB1c2hMb2coXG4gICAgICAgICAgICAgICdPYXNpcyBSZXBsZW5pc2htZW50JyxcbiAgICAgICAgICAgICAgYCR7Y29sLnNob3J0TmFtZX0gZHJldyArJHtNYXRoLnJvdW5kKGRyYXduKX0gd2F0ZXIgYXQgJHtvYXNpcy5uYW1lfSAoJHtNYXRoLnJvdW5kKG9hc2lzLnJlbWFpbmluZ1dhdGVyKX0gbGVmdCkuYCxcbiAgICAgICAgICAgICAgJ2dvb2QnXG4gICAgICAgICAgICApO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBBcnJpdmFsIGF0IENvbnZlcmdlbmNlIENyb3NzaW5nXG4gICAgICBpZiAoY29sLnByb2dyZXNzID49IDEgJiYgY29sLmFycml2ZWREYXkgPT09IG51bGwpIHtcbiAgICAgICAgY29sLmFycml2ZWREYXkgPSB0aGlzLmRheTtcbiAgICAgICAgY29sLnBhY2UgPSAnaG9sZCc7XG4gICAgICAgIGNvbnN0IGluV2luZG93ID0gdGhpcy5kYXkgPj0gVEFSR0VUX1dJTkRPV19TVEFSVCAmJiB0aGlzLmRheSA8PSBUQVJHRVRfV0lORE9XX0VORDtcbiAgICAgICAgdGhpcy5wdXNoTG9nKFxuICAgICAgICAgIGAke2NvbC5zaG9ydE5hbWV9IFJlYWNoZWQgQ3Jvc3NpbmchYCxcbiAgICAgICAgICBpbldpbmRvd1xuICAgICAgICAgICAgPyBgQXJyaXZlZCBvbiBEYXkgJHt0aGlzLmRheX0gXHUyMDE0IHJpZ2h0IGluc2lkZSB0aGUgRGF5cyAke1RBUkdFVF9XSU5ET1dfU1RBUlR9XHUyMDEzJHtUQVJHRVRfV0lORE9XX0VORH0gdGFyZ2V0IHdpbmRvdyFgXG4gICAgICAgICAgICA6IGBBcnJpdmVkIG9uIERheSAke3RoaXMuZGF5fS4gSG9sZGluZyBwb3NpdGlvbiBhdCB0aGUgcml2ZXIgZmxhbmsuYCxcbiAgICAgICAgICBpbldpbmRvdyA/ICdnb29kJyA6ICd3YXJuJ1xuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChhbnlXYXRlclJlZmlsbCkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2F0ZXInKTtcbiAgICB9IGVsc2UgaWYgKGFueVBhdHJvbERlbGF5KSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXRyb2wnKTtcbiAgICAgIHRoaXMucXVldWVDb25jZXB0UG9wdXAoJ2JvcmRlcl9wYXRyb2wnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGF5X2FkdmFuY2UnKTtcbiAgICB9XG5cbiAgICAvLyA1LiBQcm9ncmVzc2l2ZSBlZHVjYXRpb25hbCBwb3AtdXBzIG9uIG1pbGVzdG9uZSBkYXlzXG4gICAgaWYgKHRoaXMuZGF5ID09PSAyKSB7XG4gICAgICB0aGlzLnF1ZXVlQ29uY2VwdFBvcHVwKCdyaXZlcl9ib29tJyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmRheSA9PT0gMykge1xuICAgICAgdGhpcy5xdWV1ZUNvbmNlcHRQb3B1cCgnc2NvdXRfZGlzcGF0Y2gnKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuZGF5ID09PSA3KSB7XG4gICAgICB0aGlzLnF1ZXVlQ29uY2VwdFBvcHVwKCdib3JkZXJfcGF0cm9sJyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmRheSA9PT0gOSkge1xuICAgICAgdGhpcy5xdWV1ZUNvbmNlcHRQb3B1cCgnbG9naXN0aWNzX2xlZGdlcicpO1xuICAgIH1cblxuICAgIC8vIFRyaWdnZXIgd2F0ZXIgcmF0aW9uaW5nIHRpcCBpZiBhbnkgY29sdW1uIGRyb3BzIHVuZGVyIDQ4JSB3YXRlclxuICAgIGlmICh0aGlzLmNvbHVtbnMuc29tZSgoYykgPT4gYy53YXRlciA8IDQ4ICYmIGMuYXJyaXZlZERheSA9PT0gbnVsbCkpIHtcbiAgICAgIHRoaXMucXVldWVDb25jZXB0UG9wdXAoJ3dhdGVyX3JhdGlvbmluZycpO1xuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlUHJvamVjdGlvbnMoKTtcblxuICAgIC8vIDYuIENoZWNrIFdpbiAvIExvc3MgY29uZGl0aW9uc1xuICAgIHRoaXMuZXZhbHVhdGVDYW1wYWlnbk91dGNvbWUoKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZURhaWx5UmF0ZXMoXG4gICAgY29sOiBDb2x1bW5TdGF0ZSxcbiAgICBpblN0b3JtOiBib29sZWFuXG4gICk6IHsgc3BlZWQ6IG51bWJlcjsgd2F0ZXJVc2U6IG51bWJlcjsgbW9yYWxlRGVsdGE6IG51bWJlciB9IHtcbiAgICBsZXQgYmFzZVNwZWVkID0gMC45NjtcbiAgICBsZXQgYmFzZVdhdGVyID0gMTEuNTtcbiAgICBsZXQgbW9yYWxlRGVsdGEgPSAwO1xuXG4gICAgaWYgKGNvbC5wYWNlID09PSAnaG9sZCcpIHtcbiAgICAgIGJhc2VTcGVlZCA9IDA7XG4gICAgICBiYXNlV2F0ZXIgPSA1LjU7XG4gICAgICBtb3JhbGVEZWx0YSA9ICs0O1xuICAgIH0gZWxzZSBpZiAoY29sLnBhY2UgPT09ICdmb3JjZWQnKSB7XG4gICAgICBiYXNlU3BlZWQgPSAxLjM4O1xuICAgICAgYmFzZVdhdGVyID0gMTYuNTtcbiAgICAgIG1vcmFsZURlbHRhID0gLTU7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIG5vcm1hbFxuICAgICAgYmFzZVNwZWVkID0gMC45NjtcbiAgICAgIGJhc2VXYXRlciA9IDExLjU7XG4gICAgICBtb3JhbGVEZWx0YSA9ICsxO1xuICAgIH1cblxuICAgIGlmIChjb2wucmF0aW9uaW5nKSB7XG4gICAgICBiYXNlV2F0ZXIgKj0gMC42NTsgLy8gU2F2ZXMgMzUlIHdhdGVyXG4gICAgICBiYXNlU3BlZWQgKj0gMC44ODsgLy8gU2xpZ2h0IHNwZWVkIHRyYWRlLW9mZlxuICAgICAgbW9yYWxlRGVsdGEgLT0gMjtcbiAgICB9XG5cbiAgICBpZiAoY29sLnN5bmNCb251c0RheXMgPiAwICYmIGNvbC5wYWNlICE9PSAnaG9sZCcpIHtcbiAgICAgIGJhc2VTcGVlZCAqPSAxLjA4O1xuICAgIH1cblxuICAgIGlmIChpblN0b3JtKSB7XG4gICAgICBpZiAoY29sLnBhY2UgPT09ICdob2xkJykge1xuICAgICAgICAvLyBTaGVsdGVyaW5nIGluIGEgc3Rvcm0gcHJldmVudHMgZXh0cmEgd2F0ZXIgbG9zcyFcbiAgICAgICAgbW9yYWxlRGVsdGEgLT0gMTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGJhc2VTcGVlZCAqPSAwLjQ1O1xuICAgICAgICBiYXNlV2F0ZXIgKj0gMS40O1xuICAgICAgICBtb3JhbGVEZWx0YSAtPSA2O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIExvdyBtb3JhbGUgc2xpZ2h0bHkgcmVkdWNlcyBtYXJjaCBzcGVlZFxuICAgIGlmIChjb2wubW9yYWxlIDwgNTAgJiYgY29sLnBhY2UgIT09ICdob2xkJykge1xuICAgICAgYmFzZVNwZWVkICo9IDAuOTtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgc3BlZWQ6IE51bWJlcihiYXNlU3BlZWQudG9GaXhlZCgyKSksXG4gICAgICB3YXRlclVzZTogTnVtYmVyKGJhc2VXYXRlci50b0ZpeGVkKDEpKSxcbiAgICAgIG1vcmFsZURlbHRhLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHJlY29tcHV0ZVByb2plY3Rpb25zKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgY29sIG9mIHRoaXMuY29sdW1ucykge1xuICAgICAgY29uc3QgYWN0aXZlU3Rvcm0gPSB0aGlzLnNhbmRzdG9ybXMuc29tZShcbiAgICAgICAgKHMpID0+IHRoaXMuZGF5ID49IHMuc3RhcnREYXkgJiYgdGhpcy5kYXkgPD0gcy5lbmREYXkgJiYgcy5hZmZlY3RlZENvbHVtbnMuaW5jbHVkZXMoY29sLmlkKVxuICAgICAgKTtcbiAgICAgIGNvbnN0IHJhdGVzID0gdGhpcy5jb21wdXRlRGFpbHlSYXRlcyhjb2wsIGFjdGl2ZVN0b3JtKTtcbiAgICAgIGNvbC5kYWlseVNwZWVkID0gcmF0ZXMuc3BlZWQ7XG4gICAgICBjb2wuZGFpbHlXYXRlclVzZSA9IHJhdGVzLndhdGVyVXNlO1xuXG4gICAgICBpZiAoY29sLmFycml2ZWREYXkgIT09IG51bGwpIHtcbiAgICAgICAgY29sLnByb2plY3RlZEFycml2YWxEYXkgPSBjb2wuYXJyaXZlZERheTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHJlbWFpbmluZ0Rpc3QgPSBNYXRoLm1heCgwLCBjb2wudG90YWxEaXN0YW5jZSAtIGNvbC5kaXN0YW5jZVRyYXZlbGVkKTtcbiAgICAgICAgLy8gSWYgY3VycmVudGx5IGhvbGRpbmcsIGVzdGltYXRlIHByb2plY3Rpb24gdXNpbmcgbm9ybWFsIHNwZWVkIGFmdGVyIDEgaG9sZCBkYXlcbiAgICAgICAgY29uc3QgZWZmZWN0aXZlU3BlZWQgPSByYXRlcy5zcGVlZCA+IDAuMDUgPyByYXRlcy5zcGVlZCA6IDAuOTY7XG4gICAgICAgIGNvbnN0IGhvbGRPZmZzZXQgPSBjb2wucGFjZSA9PT0gJ2hvbGQnID8gMSA6IDA7XG4gICAgICAgIGNvbnN0IGRheXNOZWVkZWQgPSBNYXRoLmNlaWwocmVtYWluaW5nRGlzdCAvIGVmZmVjdGl2ZVNwZWVkKSArIGhvbGRPZmZzZXQ7XG4gICAgICAgIGNvbC5wcm9qZWN0ZWRBcnJpdmFsRGF5ID0gTWF0aC5taW4oTUFYX0NBTVBBSUdOX0RBWVMgKyAyLCB0aGlzLmRheSArIGRheXNOZWVkZWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZXZhbHVhdGVDYW1wYWlnbk91dGNvbWUoKTogdm9pZCB7XG4gICAgLy8gQ2hlY2sgZGVoeWRyYXRpb24gZmFpbHVyZVxuICAgIGNvbnN0IGRyeUNvbCA9IHRoaXMuY29sdW1ucy5maW5kKChjKSA9PiBjLndhdGVyIDw9IDApO1xuICAgIGlmIChkcnlDb2wpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2RlZmVhdCc7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9IGAke2RyeUNvbC5uYW1lfSBSYW4gT3V0IG9mIFdhdGVyYDtcbiAgICAgIHRoaXMuZW5kU3VtbWFyeSA9IGAke2RyeUNvbC5uYW1lfSBleGhhdXN0ZWQgaXRzIHdhdGVyIHJlc2VydmVzIG9uIERheSAke3RoaXMuZGF5fSBiZWZvcmUgY29tcGxldGluZyB0aGUgZGVzZXJ0IGNyb3NzaW5nLiBUcnkgdG9nZ2xpbmcgV2F0ZXIgUmF0aW9uaW5nIGVhcmxpZXIsIHNoZWx0ZXJpbmcgZHVyaW5nIHNhbmRzdG9ybXMsIG9yIHNlbmRpbmcgcmVsYXkgc2NvdXRzIHRvIHVubG9jayBoaWRkZW4gb2FzaXMgY2lzdGVybnMuYDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2RlZmVhdCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGlmIGFsbCAzIGNvbHVtbnMgaGF2ZSBhcnJpdmVkXG4gICAgY29uc3QgYWxsQXJyaXZlZCA9IHRoaXMuY29sdW1ucy5ldmVyeSgoYykgPT4gYy5hcnJpdmVkRGF5ICE9PSBudWxsKTtcbiAgICBpZiAoYWxsQXJyaXZlZCkge1xuICAgICAgY29uc3QgYXJyaXZhbERheXMgPSB0aGlzLmNvbHVtbnMubWFwKChjKSA9PiBjLmFycml2ZWREYXkgYXMgbnVtYmVyKTtcbiAgICAgIGNvbnN0IG1pbkRheSA9IE1hdGgubWluKC4uLmFycml2YWxEYXlzKTtcbiAgICAgIGNvbnN0IG1heERheSA9IE1hdGgubWF4KC4uLmFycml2YWxEYXlzKTtcbiAgICAgIGNvbnN0IHNwcmVhZCA9IG1heERheSAtIG1pbkRheTtcbiAgICAgIGNvbnN0IHdpdGhpbldpbmRvdyA9IG1pbkRheSA+PSBUQVJHRVRfV0lORE9XX1NUQVJUICYmIG1heERheSA8PSBUQVJHRVRfV0lORE9XX0VORDtcblxuICAgICAgaWYgKHNwcmVhZCA8PSAyICYmIHdpdGhpbldpbmRvdykge1xuICAgICAgICBjb25zdCBhdmdXYXRlciA9IE1hdGgucm91bmQodGhpcy5jb2x1bW5zLnJlZHVjZSgocywgYykgPT4gcyArIGMud2F0ZXIsIDApIC8gMyk7XG4gICAgICAgIGNvbnN0IHN5bmNCb251cyA9IHNwcmVhZCA9PT0gMCA/IDUwMCA6IHNwcmVhZCA9PT0gMSA/IDM1MCA6IDIyMDtcbiAgICAgICAgdGhpcy5zY29yZSArPSBzeW5jQm9udXMgKyBhdmdXYXRlciAqIDQ7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgICB0aGlzLmVuZFJlYXNvbiA9ICdTeW5jaHJvbml6ZWQgRGVzZXJ0IENvbnZlcmdlbmNlIEFjaGlldmVkISc7XG4gICAgICAgIHRoaXMuZW5kU3VtbWFyeSA9IGBBbGwgdGhyZWUgY29sdW1ucyBjb252ZXJnZWQgb24gdGhlIFJpdmVyIEZsYW5rIENyb3NzaW5nIGJldHdlZW4gRGF5ICR7bWluRGF5fSBhbmQgRGF5ICR7bWF4RGF5fSAoc3ByZWFkOiAke3NwcmVhZH0gZGF5JHtzcHJlYWQgPT09IDEgPyAnJyA6ICdzJ30pIHdpdGggYW4gYXZlcmFnZSBvZiAke2F2Z1dhdGVyfSUgd2F0ZXIgcmVtYWluaW5nISBCeSBhcnJpdmluZyB0b2dldGhlciBvdmVybGFuZCwgeW91IGJ5cGFzc2VkIHRoZSBmb3J0aWZpZWQgaXJvbiByaXZlciBib29tcyBhbmQgb3V0ZmxhbmtlZCB0aGUgY2l0YWRlbC5gO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICd2aWN0b3J5Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdkZWZlYXQnO1xuICAgICAgICB0aGlzLmVuZFJlYXNvbiA9IHdpdGhpbldpbmRvd1xuICAgICAgICAgID8gJ0Fycml2YWwgU3ByZWFkIFRvbyBXaWRlJ1xuICAgICAgICAgIDogJ01pc3NlZCBUYXJnZXQgQ29udmVyZ2VuY2UgV2luZG93JztcbiAgICAgICAgdGhpcy5lbmRTdW1tYXJ5ID0gYFlvdXIgY29sdW1ucyBhcnJpdmVkIGJldHdlZW4gRGF5ICR7bWluRGF5fSBhbmQgRGF5ICR7bWF4RGF5fSAoYSAke3NwcmVhZH0tZGF5IGdhcCkuIFRvIGJ5cGFzcyB0aGUgZm9ydGlmaWVkIHJpdmVyIGxpbmUgc2FmZWx5LCBhbGwgdGhyZWUgY29sdW1ucyBtdXN0IGFycml2ZSBpbnNpZGUgRGF5cyAke1RBUkdFVF9XSU5ET1dfU1RBUlR9XHUyMDEzJHtUQVJHRVRfV0lORE9XX0VORH0gd2l0aGluIDIgZGF5cyBvZiBlYWNoIG90aGVyLmA7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2RlZmVhdCcpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENoZWNrIHRpbWUgbGltaXQgZXhjZWVkZWRcbiAgICBpZiAodGhpcy5kYXkgPj0gTUFYX0NBTVBBSUdOX0RBWVMpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2RlZmVhdCc7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9ICdDYW1wYWlnbiBXaW5kb3cgRXhwaXJlZCc7XG4gICAgICB0aGlzLmVuZFN1bW1hcnkgPSBgQnkgRGF5ICR7TUFYX0NBTVBBSUdOX0RBWVN9LCBub3QgYWxsIGNvbHVtbnMgaGFkIHJlYWNoZWQgdGhlIFJpdmVyIEZsYW5rIENyb3NzaW5nLCBnaXZpbmcgdGhlIHJpdmVyIGdhcnJpc29uIHRpbWUgdG8gcmVpbmZvcmNlIHRoZSBkZXNlcnQgc2lkZS4gVXNlIEZvcmNlZCBNYXJjaCBjYXJlZnVsbHkgYW5kIGNvb3JkaW5hdGUgb2FzaXMgcmVmaWxscyB0byBzdGF5IG9uIHNjaGVkdWxlLmA7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdkZWZlYXQnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHB1c2hMb2codGl0bGU6IHN0cmluZywgZGV0YWlsOiBzdHJpbmcsIHNldmVyaXR5OiBDYW1wYWlnbkV2ZW50TG9nWydzZXZlcml0eSddKTogdm9pZCB7XG4gICAgdGhpcy5yZWNlbnRMb2cudW5zaGlmdCh7IGRheTogdGhpcy5kYXksIHRpdGxlLCBkZXRhaWwsIHNldmVyaXR5IH0pO1xuICAgIGlmICh0aGlzLnJlY2VudExvZy5sZW5ndGggPiAxNCkge1xuICAgICAgdGhpcy5yZWNlbnRMb2cubGVuZ3RoID0gMTQ7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IENhbXBhaWduU25hcHNob3Qge1xuICAgIGNvbnN0IGV0YXMgPSB0aGlzLmNvbHVtbnMubWFwKChjKSA9PiBjLnByb2plY3RlZEFycml2YWxEYXkpO1xuICAgIGNvbnN0IG1pbkV0YSA9IE1hdGgubWluKC4uLmV0YXMpO1xuICAgIGNvbnN0IG1heEV0YSA9IE1hdGgubWF4KC4uLmV0YXMpO1xuICAgIGNvbnN0IHNwcmVhZCA9IG1heEV0YSAtIG1pbkV0YTtcbiAgICBjb25zdCBhbGxJbldpbmRvdyA9IGV0YXMuZXZlcnkoKGQpID0+IGQgPj0gVEFSR0VUX1dJTkRPV19TVEFSVCAmJiBkIDw9IFRBUkdFVF9XSU5ET1dfRU5EKTtcblxuICAgIGxldCBzeW5jU3RhdHVzOiAnYWxpZ25lZCcgfCAnZHJpZnRpbmcnIHwgJ2NyaXRpY2FsJyA9ICdhbGlnbmVkJztcbiAgICBpZiAoc3ByZWFkID4gMyB8fCBtYXhFdGEgPiBNQVhfQ0FNUEFJR05fREFZUyB8fCB0aGlzLmNvbHVtbnMuc29tZSgoYykgPT4gYy53YXRlciA8IDI1KSkge1xuICAgICAgc3luY1N0YXR1cyA9ICdjcml0aWNhbCc7XG4gICAgfSBlbHNlIGlmIChzcHJlYWQgPiAyIHx8ICFhbGxJbldpbmRvdykge1xuICAgICAgc3luY1N0YXR1cyA9ICdkcmlmdGluZyc7XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBkYXk6IHRoaXMuZGF5LFxuICAgICAgbWF4RGF5czogTUFYX0NBTVBBSUdOX0RBWVMsXG4gICAgICB0YXJnZXRXaW5kb3dTdGFydDogVEFSR0VUX1dJTkRPV19TVEFSVCxcbiAgICAgIHRhcmdldFdpbmRvd0VuZDogVEFSR0VUX1dJTkRPV19FTkQsXG4gICAgICBzZWxlY3RlZENvbHVtbklkOiB0aGlzLnNlbGVjdGVkQ29sdW1uSWQsXG4gICAgICBjb2x1bW5zOiB0aGlzLmNvbHVtbnMubWFwKChjKSA9PiAoeyAuLi5jIH0pKSxcbiAgICAgIG9hc2VzOiB0aGlzLm9hc2VzLm1hcCgobykgPT4gKHsgLi4ubyB9KSksXG4gICAgICBkaXNwYXRjaGVzOiB0aGlzLmRpc3BhdGNoZXMubWFwKChkKSA9PiAoeyAuLi5kIH0pKSxcbiAgICAgIHNhbmRzdG9ybXM6IHRoaXMuc2FuZHN0b3Jtcy5tYXAoKHMpID0+ICh7IC4uLnMgfSkpLFxuICAgICAgcGF0cm9sczogdGhpcy5wYXRyb2xzLm1hcCgocCkgPT4gKHsgLi4ucCwgcG9zOiB7IC4uLnAucG9zIH0gfSkpLFxuICAgICAgYWN0aXZlUG9wdXA6IHRoaXMuYWN0aXZlUG9wdXAsXG4gICAgICB0dXRvcmlhbFN0ZXA6IHRoaXMudHV0b3JpYWxTdGVwLFxuICAgICAgbGVkZ2VyT3BlbjogdGhpcy5sZWRnZXJPcGVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBzeW5jU3ByZWFkOiBzcHJlYWQsXG4gICAgICBzeW5jU3RhdHVzLFxuICAgICAgZW5kUmVhc29uOiB0aGlzLmVuZFJlYXNvbixcbiAgICAgIGVuZFN1bW1hcnk6IHRoaXMuZW5kU3VtbWFyeSxcbiAgICAgIHJlY2VudExvZzogWy4uLnRoaXMucmVjZW50TG9nXSxcbiAgICAgIGRpc3BhdGNoZXNBdmFpbGFibGVUb2RheTogTWF0aC5tYXgoMCwgdGhpcy5tYXhEaXNwYXRjaGVzUGVyRGF5IC0gdGhpcy5kaXNwYXRjaGVzVXNlZFRvZGF5KSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNpbUFjY3VtdWxhdG9yICs9IHNlY29uZHM7XG4gICAgLy8gQWxsb3cgZGV0ZXJtaW5pc3RpYyBzdGVwcGluZyBmb3IgdGVzdHMgd2hlbiBzaW0gPj0gMXMgZHVyaW5nIGFjdGl2ZSBwbGF5XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy5zaW1BY2N1bXVsYXRvciA+PSAxLjApIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5mbG9vcih0aGlzLnNpbUFjY3VtdWxhdG9yKTtcbiAgICAgIHRoaXMuc2ltQWNjdW11bGF0b3IgLT0gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIGJyZWFrO1xuICAgICAgICB0aGlzLmFkdmFuY2VEYXkoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGVtaXRDaGFuZ2UoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgR0xPU1NBUllfRU5UUklFUyxcbiAgZ2V0Q29sdW1uUG9zaXRpb24sXG4gIE1BWF9DQU1QQUlHTl9EQVlTLFxuICBUQVJHRVRfV0lORE9XX0VORCxcbiAgVEFSR0VUX1dJTkRPV19TVEFSVCxcbiAgVFVUT1JJQUxfU1RFUFMsXG59IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7IFNvdW5kQ29udHJvbGxlciB9IGZyb20gJy4uL2F1ZGlvL1NvdW5kQ29udHJvbGxlcic7XG5pbXBvcnQgeyBDYW1wYWlnbkVuZ2luZSB9IGZyb20gJy4uL3NpbXVsYXRpb24vQ2FtcGFpZ25FbmdpbmUnO1xuaW1wb3J0IHsgQ2FtcGFpZ25TbmFwc2hvdCwgQ29sdW1uSWQsIFBhY2VNb2RlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgcm9vdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5naW5lOiBDYW1wYWlnbkVuZ2luZTtcbiAgcHJpdmF0ZSBzb3VuZDogU291bmRDb250cm9sbGVyO1xuICBwcml2YXRlIGRyYXdlckNvbGxhcHNlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RTbmFwc2hvdDogQ2FtcGFpZ25TbmFwc2hvdDtcblxuICBjb25zdHJ1Y3Rvcihyb290OiBIVE1MRWxlbWVudCwgZW5naW5lOiBDYW1wYWlnbkVuZ2luZSwgc291bmQ6IFNvdW5kQ29udHJvbGxlcikge1xuICAgIHRoaXMucm9vdCA9IHJvb3Q7XG4gICAgdGhpcy5lbmdpbmUgPSBlbmdpbmU7XG4gICAgdGhpcy5zb3VuZCA9IHNvdW5kO1xuICAgIHRoaXMuZHJhd2VyQ29sbGFwc2VkID0gd2luZG93LmlubmVyV2lkdGggPCA2NDAgfHwgd2luZG93LmlubmVySGVpZ2h0IDwgNTAwO1xuICAgIHRoaXMubGFzdFNuYXBzaG90ID0gZW5naW5lLmdldFNuYXBzaG90KCk7XG5cbiAgICB0aGlzLmVuZ2luZS5vbignY2hhbmdlJywgKHNuYXApID0+IHtcbiAgICAgIHRoaXMubGFzdFNuYXBzaG90ID0gc25hcDtcbiAgICAgIHRoaXMucmVuZGVyKHNuYXApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbmdpbmUub24oJ3NmeCcsIChrZXkpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeChrZXkpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB0aGlzLmhhbmRsZUtleURvd24pO1xuICAgIHRoaXMucmVuZGVyKHRoaXMubGFzdFNuYXBzaG90KTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlS2V5RG93biA9IChlOiBLZXlib2FyZEV2ZW50KTogdm9pZCA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMubGFzdFNuYXBzaG90O1xuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuZW5naW5lLnN0YXJ0TmV3Q2FtcGFpZ24odHJ1ZSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHNuYXAuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGlmIChzbmFwLnR1dG9yaWFsU3RlcCAhPT0gbnVsbCkge1xuICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmVuZ2luZS5hZHZhbmNlVHV0b3JpYWwoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgIHRoaXMuZW5naW5lLnNraXBUdXRvcmlhbCgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzbmFwLmFjdGl2ZVBvcHVwKSB7XG4gICAgICBpZiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJyB8fCBlLmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmVuZ2luZS5kaXNtaXNzUG9wdXAoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc25hcC5sZWRnZXJPcGVuKSB7XG4gICAgICBpZiAoZS5rZXkgPT09ICdFc2NhcGUnIHx8IGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdsJykge1xuICAgICAgICB0aGlzLmVuZ2luZS5zZXRMZWRnZXJPcGVuKGZhbHNlKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoZS5rZXkgPT09ICcxJykgdGhpcy5lbmdpbmUuc2VsZWN0Q29sdW1uKCdub3J0aCcpO1xuICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMicpIHRoaXMuZW5naW5lLnNlbGVjdENvbHVtbignY2VudGVyJyk7XG4gICAgZWxzZSBpZiAoZS5rZXkgPT09ICczJykgdGhpcy5lbmdpbmUuc2VsZWN0Q29sdW1uKCdzb3V0aCcpO1xuICAgIGVsc2UgaWYgKGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdsJykgdGhpcy5lbmdpbmUuc2V0TGVkZ2VyT3Blbih0cnVlKTtcbiAgICBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnbScpIHtcbiAgICAgIHRoaXMuc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5sYXN0U25hcHNob3QpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcgJyB8fCBlLmtleSA9PT0gJ0VudGVyJykge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgdGhpcy5lbmdpbmUuYWR2YW5jZURheSgpO1xuICAgIH1cbiAgfTtcblxuICBwcml2YXRlIHJlbmRlcihzbmFwOiBDYW1wYWlnblNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnJvb3QuaW5uZXJIVE1MID0gdGhpcy5yZW5kZXJUaXRsZU92ZXJsYXkoKTtcbiAgICAgIGNvbnN0IHN0YXJ0QnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3I8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcjYnRuLXN0YXJ0LWNhbXBhaWduJyk7XG4gICAgICBzdGFydEJ0bj8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5lbmdpbmUuc3RhcnROZXdDYW1wYWlnbih0cnVlKTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG1vZGFsT3BlbiA9XG4gICAgICBzbmFwLnR1dG9yaWFsU3RlcCAhPT0gbnVsbCB8fFxuICAgICAgc25hcC5hY3RpdmVQb3B1cCAhPT0gbnVsbCB8fFxuICAgICAgc25hcC5sZWRnZXJPcGVuIHx8XG4gICAgICBzbmFwLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8XG4gICAgICBzbmFwLnNjcmVlbiA9PT0gJ2RlZmVhdCc7XG5cbiAgICBjb25zdCBzZWxlY3RlZENvbCA9XG4gICAgICBzbmFwLmNvbHVtbnMuZmluZCgoYykgPT4gYy5pZCA9PT0gc25hcC5zZWxlY3RlZENvbHVtbklkKSA/PyBzbmFwLmNvbHVtbnNbMF07XG4gICAgY29uc3QgbGF0ZXN0TG9nID0gc25hcC5yZWNlbnRMb2dbMF07XG5cbiAgICBjb25zdCBzeW5jQ2xhc3MgPVxuICAgICAgc25hcC5zeW5jU3RhdHVzID09PSAnYWxpZ25lZCdcbiAgICAgICAgPyAnc3luYy1vaydcbiAgICAgICAgOiBzbmFwLnN5bmNTdGF0dXMgPT09ICdkcmlmdGluZydcbiAgICAgICAgPyAnc3luYy13YXJuJ1xuICAgICAgICA6ICdzeW5jLWRhbmdlcic7XG4gICAgY29uc3Qgc3luY0xhYmVsID1cbiAgICAgIHNuYXAuc3luY1N0YXR1cyA9PT0gJ2FsaWduZWQnXG4gICAgICAgID8gYFNZTkNFRCAoXHUwMEIxJHtzbmFwLnN5bmNTcHJlYWR9ZClgXG4gICAgICAgIDogc25hcC5zeW5jU3RhdHVzID09PSAnZHJpZnRpbmcnXG4gICAgICAgID8gYERSSUZUSU5HICgke3NuYXAuc3luY1NwcmVhZH1kIGdhcClgXG4gICAgICAgIDogYEFUIFJJU0sgKCR7c25hcC5zeW5jU3ByZWFkfWQgZ2FwKWA7XG5cbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuc291bmQuaXNNdXRlZCgpO1xuICAgIGNvbnN0IGh1ZEhpZGRlbkNsYXNzID0gbW9kYWxPcGVuID8gJ2hpZGRlbicgOiAnJztcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGlkPVwidG9wLWJhclwiIGNsYXNzPVwiJHtodWRIaWRkZW5DbGFzc31cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1ncm91cFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtcGlsbCBpbnRlcmFjdGl2ZVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtbGFiZWxcIj5EYXk8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC12YWx1ZVwiPiR7c25hcC5kYXl9IC8gJHtzbmFwLm1heERheXN9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtcGlsbCBpbnRlcmFjdGl2ZVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtbGFiZWxcIj5UYXJnZXQgV2luZG93PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtdmFsdWVcIj5EYXlzICR7c25hcC50YXJnZXRXaW5kb3dTdGFydH1cdTIwMTMke3NuYXAudGFyZ2V0V2luZG93RW5kfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3luYy1iYWRnZSAke3N5bmNDbGFzc30gaW50ZXJhY3RpdmVcIiBpZD1cImJ0bi1zeW5jLXBpbGxcIiB0aXRsZT1cIk9wZW4gT3BlcmF0aW9uYWwgTG9naXN0aWNzIExlZGdlclwiPlxuICAgICAgICAgICAgJHtzeW5jTGFiZWx9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWdyb3VwXCI+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImljb24tYnRuIGludGVyYWN0aXZlXCIgaWQ9XCJidG4tbGVkZ2VyXCI+TGVkZ2VyPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImljb24tYnRuIGludGVyYWN0aXZlXCIgaWQ9XCJidG4tdHV0b3JpYWxcIj5HdWlkZTwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJpY29uLWJ0biBpbnRlcmFjdGl2ZVwiIGlkPVwiYnRuLW11dGVcIj4ke211dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbid9PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgaWQ9XCJtaWRkbGUtbGF5ZXJcIiBjbGFzcz1cIiR7aHVkSGlkZGVuQ2xhc3N9XCI+XG4gICAgICAgICR7XG4gICAgICAgICAgbGF0ZXN0TG9nXG4gICAgICAgICAgICA/IGA8ZGl2IGlkPVwiZXZlbnQtYmFubmVyXCIgY2xhc3M9XCJpbnRlcmFjdGl2ZVwiPlxuICAgICAgICAgICAgICAgIDxzdHJvbmc+RGF5ICR7bGF0ZXN0TG9nLmRheX0gXHUyMDE0ICR7bGF0ZXN0TG9nLnRpdGxlfTo8L3N0cm9uZz4gJHtsYXRlc3RMb2cuZGV0YWlsfVxuICAgICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgICAgICA6ICc8ZGl2PjwvZGl2PidcbiAgICAgICAgfVxuICAgICAgICAke3RoaXMucmVuZGVyQ29sdW1uRHJhd2VyKHNuYXAsIHNlbGVjdGVkQ29sKX1cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiJHtodWRIaWRkZW5DbGFzc31cIj4ke3RoaXMucmVuZGVyVGltZWxpbmVQYW5lbChzbmFwKX08L2Rpdj5cbiAgICAgICR7c25hcC50dXRvcmlhbFN0ZXAgIT09IG51bGwgPyB0aGlzLnJlbmRlclR1dG9yaWFsTW9kYWwoc25hcC50dXRvcmlhbFN0ZXApIDogJyd9XG4gICAgICAke3NuYXAuYWN0aXZlUG9wdXAgPyB0aGlzLnJlbmRlckNvbmNlcHRNb2RhbChzbmFwKSA6ICcnfVxuICAgICAgJHtzbmFwLmxlZGdlck9wZW4gPyB0aGlzLnJlbmRlckxlZGdlck1vZGFsKHNuYXApIDogJyd9XG4gICAgICAke3NuYXAuc2NyZWVuID09PSAndmljdG9yeScgfHwgc25hcC5zY3JlZW4gPT09ICdkZWZlYXQnID8gdGhpcy5yZW5kZXJFbmRNb2RhbChzbmFwKSA6ICcnfVxuICAgIGA7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoc25hcCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRpdGxlT3ZlcmxheSgpOiBzdHJpbmcge1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGlkPVwidGl0bGUtb3ZlcmxheVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1leWVicm93XCI+Q3Jpc2lzIFRpbWVsaW5lIE1hcCBcdTIwMjIgT3BlcmF0aW9uYWwgTG9naXN0aWNzIFNpbXVsYXRpb248L2Rpdj5cbiAgICAgICAgICA8aDEgY2xhc3M9XCJ0aXRsZS1oZWFkaW5nXCI+S3l6eWxrdW0gT2FzaXMgQ29udmVyZ2VuY2U8L2gxPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1kaXZpZGVyXCI+PC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJ0aXRsZS1kZXNjXCI+XG4gICAgICAgICAgICBTdGVwIGludG8gdGhlIHJvbGUgb2YgYW4gPHN0cm9uZz5PcGVyYXRpb25hbCBMb2dpc3RpY3MgSGlzdG9yaWFuPC9zdHJvbmc+LiBJcm9uIHJpdmVyIGJvb21zIGFuZCBmb3J0aWZpZWQgY2l0YWRlbHMgYmxvY2sgdGhlIGVhc3Rlcm4gcml2ZXJcdTIwMTRjb29yZGluYXRlIHRocmVlIGluZGVwZW5kZW50IGRlc2VydCBjb2x1bW5zIHNvIHRoZXkgY3Jvc3MgdGhlIEt5enlsa3VtIERlc2VydCBhbmQgYXJyaXZlIHRvZ2V0aGVyIGluc2lkZSB0aGUgdGFyZ2V0IHdpbmRvdy5cbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLXBpbGxhcnNcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXItY2hpcFwiPlxuICAgICAgICAgICAgICA8c3Ryb25nPjMgQ09MVU1OUzwvc3Ryb25nPlxuICAgICAgICAgICAgICBTeW5jaHJvbml6ZSBhcnJpdmFsIGluc2lkZSBEYXlzIDE0XHUyMDEzMTZcbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhci1jaGlwXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+T0FTSVMgV0FURVI8L3N0cm9uZz5cbiAgICAgICAgICAgICAgQmFsYW5jZSB3YXRlciBidWRnZXRzICZhbXA7IHJhdGlvbmluZ1xuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLWNoaXBcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz5SRUxBWSBTQ09VVFM8L3N0cm9uZz5cbiAgICAgICAgICAgICAgT3V0c21hcnQgc2FuZHN0b3JtcyAmYW1wOyBib3JkZXIgcGF0cm9sc1xuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1zdGFydC1jYW1wYWlnblwiIGNsYXNzPVwiYnRuLXByaW1hcnlcIj5CZWdpbiBDYW1wYWlnbjwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNvbHVtbkRyYXdlcihzbmFwOiBDYW1wYWlnblNuYXBzaG90LCBjb2w6IENhbXBhaWduU25hcHNob3RbJ2NvbHVtbnMnXVtudW1iZXJdKTogc3RyaW5nIHtcbiAgICBpZiAodGhpcy5kcmF3ZXJDb2xsYXBzZWQpIHtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxidXR0b24gaWQ9XCJidG4tZXhwYW5kLWRyYXdlclwiIGNsYXNzPVwiaWNvbi1idG4gaW50ZXJhY3RpdmVcIiBzdHlsZT1cIm1hcmdpbi1sZWZ0OmF1dG87XCI+XG4gICAgICAgICAgT3JkZXJzOiAke2NvbC5zaG9ydE5hbWV9XG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgYDtcbiAgICB9XG5cbiAgICBjb25zdCBkYXlzT2ZXYXRlciA9IGNvbC5kYWlseVdhdGVyVXNlID4gMCA/IE1hdGguZmxvb3IoY29sLndhdGVyIC8gY29sLmRhaWx5V2F0ZXJVc2UpIDogOTk7XG4gICAgY29uc3QgbmV4dE9hc2lzID0gdGhpcy5lbmdpbmUuZ2V0TmV4dFVuc2NvdXRlZE9hc2lzKGNvbC5pZCk7XG4gICAgY29uc3QgY29sUG9zID0gZ2V0Q29sdW1uUG9zaXRpb24oY29sKTtcbiAgICBjb25zdCBzY291dFJpc2sgPSBuZXh0T2FzaXNcbiAgICAgID8gdGhpcy5lbmdpbmUuZXN0aW1hdGVJbnRlcmNlcHRSaXNrKGNvbFBvcywgbmV4dE9hc2lzLnBvcylcbiAgICAgIDogJ2xvdyc7XG4gICAgY29uc3QgY2FuRGlzcGF0Y2ggPSBzbmFwLmRpc3BhdGNoZXNBdmFpbGFibGVUb2RheSA+IDAgJiYgY29sLmFycml2ZWREYXkgPT09IG51bGw7XG5cbiAgICBjb25zdCBzdGF0dXNUYWdzOiBzdHJpbmdbXSA9IFtdO1xuICAgIGlmIChjb2wuYXJyaXZlZERheSAhPT0gbnVsbCkgc3RhdHVzVGFncy5wdXNoKGBBcnJpdmVkIERheSAke2NvbC5hcnJpdmVkRGF5fWApO1xuICAgIGlmIChjb2wuaW5TYW5kc3Rvcm0pIHN0YXR1c1RhZ3MucHVzaCgnSW4gU2FuZHN0b3JtIScpO1xuICAgIGlmIChjb2wuZGVsYXllZEJ5UGF0cm9sKSBzdGF0dXNUYWdzLnB1c2goJ1BhdHJvbCBEZWxheScpO1xuICAgIGlmIChjb2wuc3luY0JvbnVzRGF5cyA+IDApIHN0YXR1c1RhZ3MucHVzaCgnU3luY2VkIEJvb3N0Jyk7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBpZD1cImNvbHVtbi1kcmF3ZXJcIiBjbGFzcz1cImludGVyYWN0aXZlXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItaGVhZGVyXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci10aXRsZVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb2wtZG90XCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7Y29sLmNvbG9yfTtcIj48L3NwYW4+XG4gICAgICAgICAgICAke2NvbC5uYW1lfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJkcmF3ZXItY2xvc2VcIiBpZD1cImJ0bi1jb2xsYXBzZS1kcmF3ZXJcIiB0aXRsZT1cIk1pbmltaXplIE9yZGVyc1wiPlx1MjIxMjwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ncmlkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxibFwiPldhdGVyIFJlc2VydmU8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInZhbFwiIHN0eWxlPVwiY29sb3I6JHtjb2wud2F0ZXIgPCAzMCA/ICcjRkY4RTgyJyA6ICcjOUVFOEZGJ307XCI+JHtNYXRoLnJvdW5kKGNvbC53YXRlcil9JSAoJHtkYXlzT2ZXYXRlcn1kIGxlZnQpPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJsYmxcIj5Qcm9qZWN0ZWQgQXJyaXZhbDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidmFsXCIgc3R5bGU9XCJjb2xvcjoke1xuICAgICAgICAgICAgICBjb2wucHJvamVjdGVkQXJyaXZhbERheSA+PSBUQVJHRVRfV0lORE9XX1NUQVJUICYmIGNvbC5wcm9qZWN0ZWRBcnJpdmFsRGF5IDw9IFRBUkdFVF9XSU5ET1dfRU5EXG4gICAgICAgICAgICAgICAgPyAnIzdDRjJDMidcbiAgICAgICAgICAgICAgICA6ICcjRkZEMTdBJ1xuICAgICAgICAgICAgfTtcIj5EYXkgJHtjb2wucHJvamVjdGVkQXJyaXZhbERheX08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxibFwiPkRhaWx5IFdhdGVyIFVzZTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidmFsXCI+LSR7Y29sLmRhaWx5V2F0ZXJVc2V9IC8gZGF5PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJsYmxcIj5Nb3JhbGU8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInZhbFwiPiR7TWF0aC5yb3VuZChjb2wubW9yYWxlKX0lPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1zZWN0aW9uXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtbGFiZWxcIj5cbiAgICAgICAgICAgIDxzcGFuPk1hcmNoIFBhY2U8L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj4ke3N0YXR1c1RhZ3MubGVuZ3RoID8gc3RhdHVzVGFncy5qb2luKCcgXHUyMDIyICcpIDogYFNwZWVkICR7Y29sLmRhaWx5U3BlZWQudG9GaXhlZCgyKX1gfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VnLWdyb3VwXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2VnLWJ0biAke2NvbC5wYWNlID09PSAnaG9sZCcgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtcGFjZT1cImhvbGRcIiAke2NvbC5hcnJpdmVkRGF5ICE9PSBudWxsID8gJ2Rpc2FibGVkJyA6ICcnfT5Ib2xkPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2VnLWJ0biAke2NvbC5wYWNlID09PSAnbm9ybWFsJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1wYWNlPVwibm9ybWFsXCIgJHtjb2wuYXJyaXZlZERheSAhPT0gbnVsbCA/ICdkaXNhYmxlZCcgOiAnJ30+TWFyY2g8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7Y29sLnBhY2UgPT09ICdmb3JjZWQnID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXBhY2U9XCJmb3JjZWRcIiAke2NvbC5hcnJpdmVkRGF5ICE9PSBudWxsID8gJ2Rpc2FibGVkJyA6ICcnfT5Gb3JjZWQ8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtc2VjdGlvblwiPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcmF0aW9uaW5nXCIgY2xhc3M9XCJyYXRpb24tdG9nZ2xlICR7Y29sLnJhdGlvbmluZyA/ICdhY3RpdmUnIDogJyd9XCIgJHtjb2wuYXJyaXZlZERheSAhPT0gbnVsbCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICA8c3Bhbj5XYXRlciBSYXRpb25pbmcgKC0zNSUgdXNlKTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuPiR7Y29sLnJhdGlvbmluZyA/ICdPTicgOiAnT0ZGJ308L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLXNlY3Rpb25cIiBzdHlsZT1cIm1hcmdpbi1ib3R0b206MDtcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1sYWJlbFwiPlxuICAgICAgICAgICAgPHNwYW4+U2NvdXQgRGlzcGF0Y2hlcyAoJHtzbmFwLmRpc3BhdGNoZXNBdmFpbGFibGVUb2RheX0gbGVmdCB0b2RheSk8L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj5SaXNrOiAke3Njb3V0Umlzay50b1VwcGVyQ2FzZSgpfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGlzcGF0Y2gtcm93XCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXNjb3V0LW9hc2lzXCIgY2xhc3M9XCJkaXNwYXRjaC1idG5cIiAkeyFjYW5EaXNwYXRjaCB8fCAhbmV4dE9hc2lzID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgU2NvdXQgT2FzaXNcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1zeW5jLXJlbGF5XCIgY2xhc3M9XCJkaXNwYXRjaC1idG5cIiAkeyFjYW5EaXNwYXRjaCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgIFN5bmMgUmVsYXlcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItaGludFwiPlxuICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgY29sLmluU2FuZHN0b3JtXG4gICAgICAgICAgICAgICAgPyAnU2FuZHN0b3JtIGFjdGl2ZSEgU3dpdGNoIHRvIEhvbGQgdG8gc2hlbHRlciBhbmQgcHJldmVudCBleHRyYSB3YXRlciBsb3NzLidcbiAgICAgICAgICAgICAgICA6IG5leHRPYXNpc1xuICAgICAgICAgICAgICAgID8gYE5leHQgb2FzaXMgYWhlYWQ6ICR7bmV4dE9hc2lzLm5hbWV9ICgke25leHRPYXNpcy5zY291dGVkID8gYCR7TWF0aC5yb3VuZChuZXh0T2FzaXMucmVtYWluaW5nV2F0ZXIpfSB3YXRlcmAgOiAndW5zY291dGVkJ30pLmBcbiAgICAgICAgICAgICAgICA6ICdBbGwgb2FzZXMgb24gdGhpcyByb3V0ZSBzdXJ2ZXllZC4nXG4gICAgICAgICAgICB9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGltZWxpbmVQYW5lbChzbmFwOiBDYW1wYWlnblNuYXBzaG90KTogc3RyaW5nIHtcbiAgICBjb25zdCB3aW5MZWZ0UGN0ID0gKChUQVJHRVRfV0lORE9XX1NUQVJUIC0gMSkgLyAoTUFYX0NBTVBBSUdOX0RBWVMgLSAxKSkgKiAxMDA7XG4gICAgY29uc3Qgd2luV2lkdGhQY3QgPSAoKFRBUkdFVF9XSU5ET1dfRU5EIC0gVEFSR0VUX1dJTkRPV19TVEFSVCArIDEpIC8gKE1BWF9DQU1QQUlHTl9EQVlTIC0gMSkpICogMTAwO1xuXG4gICAgY29uc3Qgcm93c0h0bWwgPSBzbmFwLmNvbHVtbnNcbiAgICAgIC5tYXAoKGNvbCkgPT4ge1xuICAgICAgICBjb25zdCBpc1NlbGVjdGVkID0gY29sLmlkID09PSBzbmFwLnNlbGVjdGVkQ29sdW1uSWQ7XG4gICAgICAgIGNvbnN0IHByb2dyZXNzUGN0ID0gTWF0aC5taW4oMTAwLCBNYXRoLm1heCgyLCBjb2wucHJvZ3Jlc3MgKiAxMDApKTtcbiAgICAgICAgY29uc3QgY2xhbXBlZEV0YSA9IE1hdGgubWluKE1BWF9DQU1QQUlHTl9EQVlTLCBNYXRoLm1heCgxLCBjb2wucHJvamVjdGVkQXJyaXZhbERheSkpO1xuICAgICAgICBjb25zdCBldGFQY3QgPSAoKGNsYW1wZWRFdGEgLSAxKSAvIChNQVhfQ0FNUEFJR05fREFZUyAtIDEpKSAqIDEwMDtcbiAgICAgICAgY29uc3QgZXRhSW5XaW5kb3cgPVxuICAgICAgICAgIGNvbC5wcm9qZWN0ZWRBcnJpdmFsRGF5ID49IFRBUkdFVF9XSU5ET1dfU1RBUlQgJiZcbiAgICAgICAgICBjb2wucHJvamVjdGVkQXJyaXZhbERheSA8PSBUQVJHRVRfV0lORE9XX0VORDtcbiAgICAgICAgY29uc3Qgd2F0ZXJQY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIGNvbC53YXRlcikpO1xuICAgICAgICBjb25zdCB3YXRlckJnID0gd2F0ZXJQY3QgPCAzMCA/ICcjRkY2QjVFJyA6IHdhdGVyUGN0IDwgNTUgPyAnI0YyQzk0QycgOiAnIzQ3QjVGRic7XG5cbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJhY2stcm93ICR7aXNTZWxlY3RlZCA/ICdzZWxlY3RlZCcgOiAnJ31cIiBkYXRhLWNvbD1cIiR7Y29sLmlkfVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRyYWNrLW5hbWVcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb2wtZG90XCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7Y29sLmNvbG9yfTtcIj48L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuPiR7Y29sLnNob3J0TmFtZX08L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmFjay1iYXItb3V0ZXJcIiB0aXRsZT1cIlByb2dyZXNzICR7TWF0aC5yb3VuZChjb2wucHJvZ3Jlc3MgKiAxMDApfSUgXHUyMDIyIFByb2plY3RlZCBBcnJpdmFsIERheSAke2NvbC5wcm9qZWN0ZWRBcnJpdmFsRGF5fVwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGFyZ2V0LXdpbmRvdy1iYW5kXCIgc3R5bGU9XCJsZWZ0OiR7d2luTGVmdFBjdH0lO3dpZHRoOiR7d2luV2lkdGhQY3R9JTtcIj48L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRyYWNrLXByb2dyZXNzLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7cHJvZ3Jlc3NQY3R9JTtiYWNrZ3JvdW5kOiR7Y29sLmNvbG9yfTtcIj48L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV0YS1tYXJrZXJcIiBzdHlsZT1cImxlZnQ6JHtldGFQY3R9JTtiYWNrZ3JvdW5kOiR7ZXRhSW5XaW5kb3cgPyAnIzdDRjJDMicgOiAnI0ZGOEU4Mid9O1wiPjwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJhY2stbWV0YVwiPlxuICAgICAgICAgICAgICA8c3BhbiBzdHlsZT1cImNvbG9yOiR7ZXRhSW5XaW5kb3cgPyAnIzdDRjJDMicgOiAnI0ZGRDE3QSd9O1wiPiR7XG4gICAgICAgICAgY29sLmFycml2ZWREYXkgIT09IG51bGwgPyBgQXJyIEQke2NvbC5hcnJpdmVkRGF5fWAgOiBgRVRBIEQke2NvbC5wcm9qZWN0ZWRBcnJpdmFsRGF5fWBcbiAgICAgICAgfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndhdGVyLW1pbmlcIj48ZGl2IGNsYXNzPVwid2F0ZXItbWluaS1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3dhdGVyUGN0fSU7YmFja2dyb3VuZDoke3dhdGVyQmd9O1wiPjwvZGl2PjwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgaWQ9XCJ0aW1lbGluZS1wYW5lbFwiIGNsYXNzPVwiaW50ZXJhY3RpdmVcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRyYWNrcy13cmFwXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRyYWNrcy1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJhY2tzLXRpdGxlXCI+U3luY2hyb25pemVkIERhdGUgVHJhY2tzIChDbGljayBhIGNvbHVtbiB0byBpc3N1ZSBvcmRlcnMpPC9zcGFuPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRyYWNrcy1sZWdlbmRcIj5cbiAgICAgICAgICAgICAgPHNwYW4+R29sZCBCYW5kID0gRGF5cyAke1RBUkdFVF9XSU5ET1dfU1RBUlR9XHUyMDEzJHtUQVJHRVRfV0lORE9XX0VORH0gVGFyZ2V0PC9zcGFuPlxuICAgICAgICAgICAgICA8c3Bhbj5CcmlnaHQgUGluID0gUHJvamVjdGVkIEFycml2YWw8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAke3Jvd3NIdG1sfVxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkYXktcnVsZXJcIj5cbiAgICAgICAgICAgIDxkaXY+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicnVsZXItdGlja3NcIiBzdHlsZT1cInBvc2l0aW9uOnJlbGF0aXZlO2hlaWdodDoxNHB4O2Rpc3BsYXk6YmxvY2s7XCI+XG4gICAgICAgICAgICAgICR7WzEsIDQsIDcsIDEwLCAxNCwgMTYsIDE4XVxuICAgICAgICAgICAgICAgIC5tYXAoKGQpID0+IHtcbiAgICAgICAgICAgICAgICAgIGNvbnN0IHBjdCA9ICgoZCAtIDEpIC8gKE1BWF9DQU1QQUlHTl9EQVlTIC0gMSkpICogMTAwO1xuICAgICAgICAgICAgICAgICAgY29uc3QgdHJhbnNmb3JtID0gZCA9PT0gMSA/ICdub25lJyA6IGQgPT09IE1BWF9DQU1QQUlHTl9EQVlTID8gJ3RyYW5zbGF0ZVgoLTEwMCUpJyA6ICd0cmFuc2xhdGVYKC01MCUpJztcbiAgICAgICAgICAgICAgICAgIGNvbnN0IGNvbG9yID0gZCA9PT0gMTQgfHwgZCA9PT0gMTYgPyAnI0YyQzk0QycgOiAnI0I5Q0JFMCc7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gYDxzcGFuIHN0eWxlPVwicG9zaXRpb246YWJzb2x1dGU7bGVmdDoke3BjdH0lO3RyYW5zZm9ybToke3RyYW5zZm9ybX07Y29sb3I6JHtjb2xvcn07XCI+RCR7ZH08L3NwYW4+YDtcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJhZHZhbmNlLWNvbFwiPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tYWR2YW5jZS1kYXlcIj5BZHZhbmNlIERheSAmcmFycjs8L2J1dHRvbj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWR2YW5jZS1zdWJcIj5EYXkgJHtzbmFwLmRheX0gJnJhcnI7IERheSAke01hdGgubWluKHNuYXAubWF4RGF5cywgc25hcC5kYXkgKyAxKX08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUdXRvcmlhbE1vZGFsKHN0ZXBJbmRleDogbnVtYmVyKTogc3RyaW5nIHtcbiAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbc3RlcEluZGV4XSA/PyBUVVRPUklBTF9TVEVQU1swXTtcbiAgICBjb25zdCBpc0xhc3QgPSBzdGVwSW5kZXggPj0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMTtcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWtpY2tlclwiPkludGVyYWN0aXZlIFR1dG9yaWFsIFx1MjAyMiBTdGVwICR7c3RlcC5zdGVwfSBvZiAke3N0ZXAudG90YWx9PC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke3N0ZXAudGl0bGV9PC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYm9keVwiPiR7c3RlcC5ib2R5fTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZWFsd29ybGQtYm94XCI+XG4gICAgICAgICAgICA8c3Ryb25nPkhpc3RvcmlhbiBUaXA8L3N0cm9uZz5cbiAgICAgICAgICAgICR7c3RlcC50aXB9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tdHV0LXNraXBcIiBjbGFzcz1cImJ0bi1tb2RhbC1naG9zdFwiPlNraXAgVHV0b3JpYWw8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tdHV0LW5leHRcIiBjbGFzcz1cImJ0bi1tb2RhbC1wcmltYXJ5XCI+JHtpc0xhc3QgPyAnU3RhcnQgUGxhbm5pbmcnIDogJ05leHQgU3RlcCd9PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ29uY2VwdE1vZGFsKHNuYXA6IENhbXBhaWduU25hcHNob3QpOiBzdHJpbmcge1xuICAgIGNvbnN0IHAgPSBzbmFwLmFjdGl2ZVBvcHVwO1xuICAgIGlmICghcCkgcmV0dXJuICcnO1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwta2lja2VyXCI+JHtwLmtpY2tlcn08L2Rpdj5cbiAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7cC50aXRsZX08L2gyPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1ib2R5XCI+JHtwLmJvZHl9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlYWx3b3JsZC1ib3hcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+UmVhbC1Xb3JsZCBMb2dpc3RpY3MgQ29ubmVjdGlvbjwvc3Ryb25nPlxuICAgICAgICAgICAgJHtwLnJlYWxXb3JsZC5yZXBsYWNlKC9eUmVhbC1Xb3JsZCBDb25uZWN0aW9uOlxccyovaSwgJycpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXBvcHVwLWNsb3NlXCIgY2xhc3M9XCJidG4tbW9kYWwtcHJpbWFyeVwiPkdvdCBJdDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckxlZGdlck1vZGFsKHNuYXA6IENhbXBhaWduU25hcHNob3QpOiBzdHJpbmcge1xuICAgIGNvbnN0IHJvd3MgPSBzbmFwLmNvbHVtbnNcbiAgICAgIC5tYXAoKGNvbCkgPT4ge1xuICAgICAgICBjb25zdCByZXNlcnZlRGF5cyA9IGNvbC5kYWlseVdhdGVyVXNlID4gMCA/IE1hdGguZmxvb3IoY29sLndhdGVyIC8gY29sLmRhaWx5V2F0ZXJVc2UpIDogOTk7XG4gICAgICAgIGNvbnN0IG5leHRPYXNpcyA9IHNuYXAub2FzZXMuZmluZCgobykgPT4gby5jb2x1bW5JZCA9PT0gY29sLmlkICYmICFvLnZpc2l0ZWQpO1xuICAgICAgICByZXR1cm4gYFxuICAgICAgICAgIDx0cj5cbiAgICAgICAgICAgIDx0ZD48c3Ryb25nPiR7Y29sLm5hbWV9PC9zdHJvbmc+PC90ZD5cbiAgICAgICAgICAgIDx0ZD4ke01hdGgucm91bmQoY29sLndhdGVyKX0lICgke3Jlc2VydmVEYXlzfWQpPC90ZD5cbiAgICAgICAgICAgIDx0ZD4tJHtjb2wuZGFpbHlXYXRlclVzZX0vZCAke2NvbC5yYXRpb25pbmcgPyAnKFJhdGlvbmVkKScgOiAnJ308L3RkPlxuICAgICAgICAgICAgPHRkPiR7bmV4dE9hc2lzID8gYCR7bmV4dE9hc2lzLm5hbWV9ICgke25leHRPYXNpcy5zY291dGVkID8gYCR7TWF0aC5yb3VuZChuZXh0T2FzaXMucmVtYWluaW5nV2F0ZXIpfXdgIDogJz8nfSlgIDogJ05vbmUgbGVmdCd9PC90ZD5cbiAgICAgICAgICAgIDx0ZD48c3Ryb25nPkRheSAke2NvbC5wcm9qZWN0ZWRBcnJpdmFsRGF5fTwvc3Ryb25nPjwvdGQ+XG4gICAgICAgICAgPC90cj5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICBjb25zdCBnbG9zc2FyeSA9IEdMT1NTQVJZX0VOVFJJRVMubWFwKFxuICAgICAgKGcpID0+IGA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiPjxzdHJvbmc+JHtnLnRlcm19PC9zdHJvbmc+JHtnLmRlZmluaXRpb259PC9kaXY+YFxuICAgICkuam9pbignJyk7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jYXJkIHdpZGVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwta2lja2VyXCI+T3BlcmF0aW9uYWwgTG9naXN0aWNzIFdvcmtmbG93IFx1MjAyMiBEYXkgJHtzbmFwLmRheX0gU3luYyBDaGVjazwvZGl2PlxuICAgICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+TG9naXN0aWNzIExlZGdlciAmYW1wOyBIaXN0b3JpYW4gR2xvc3Nhcnk8L2gyPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1ib2R5XCIgc3R5bGU9XCJtYXJnaW4tYm90dG9tOjEwcHg7XCI+XG4gICAgICAgICAgICBDdXJyZW50IEFycml2YWwgU3ByZWFkOiA8c3Ryb25nPiR7c25hcC5zeW5jU3ByZWFkfSBkYXkke3NuYXAuc3luY1NwcmVhZCA9PT0gMSA/ICcnIDogJ3MnfTwvc3Ryb25nPiAoVGFyZ2V0OiBcdTIyNjQgMiBkYXlzIGluc2lkZSBEYXlzICR7c25hcC50YXJnZXRXaW5kb3dTdGFydH1cdTIwMTMke3NuYXAudGFyZ2V0V2luZG93RW5kfSkuXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHRhYmxlIGNsYXNzPVwibGVkZ2VyLXRhYmxlXCI+XG4gICAgICAgICAgICA8dGhlYWQ+XG4gICAgICAgICAgICAgIDx0cj5cbiAgICAgICAgICAgICAgICA8dGg+Q29sdW1uPC90aD5cbiAgICAgICAgICAgICAgICA8dGg+V2F0ZXIgUmVzZXJ2ZTwvdGg+XG4gICAgICAgICAgICAgICAgPHRoPkJ1cm4gUmF0ZTwvdGg+XG4gICAgICAgICAgICAgICAgPHRoPk5leHQgT2FzaXM8L3RoPlxuICAgICAgICAgICAgICAgIDx0aD5FVEE8L3RoPlxuICAgICAgICAgICAgICA8L3RyPlxuICAgICAgICAgICAgPC90aGVhZD5cbiAgICAgICAgICAgIDx0Ym9keT4ke3Jvd3N9PC90Ym9keT5cbiAgICAgICAgICA8L3RhYmxlPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1raWNrZXJcIiBzdHlsZT1cIm1hcmdpbi10b3A6MTBweDtcIj5QbGFpbi1MYW5ndWFnZSBMb2dpc3RpY3MgR2xvc3Nhcnk8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktZ3JpZFwiPiR7Z2xvc3Nhcnl9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWFjdGlvbnNcIiBzdHlsZT1cIm1hcmdpbi10b3A6MTRweDtcIj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbGVkZ2VyLWNsb3NlXCIgY2xhc3M9XCJidG4tbW9kYWwtcHJpbWFyeVwiPlJldHVybiB0byBNYXA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFbmRNb2RhbChzbmFwOiBDYW1wYWlnblNuYXBzaG90KTogc3RyaW5nIHtcbiAgICBjb25zdCBpc1dpbiA9IHNuYXAuc2NyZWVuID09PSAndmljdG9yeSc7XG4gICAgY29uc3QgYXZnV2F0ZXIgPSBNYXRoLnJvdW5kKHNuYXAuY29sdW1ucy5yZWR1Y2UoKHMsIGMpID0+IHMgKyBjLndhdGVyLCAwKSAvIDMpO1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwta2lja2VyXCI+JHtpc1dpbiA/ICdDYW1wYWlnbiBDb21wbGV0ZSBcdTIwMjIgSGlzdG9yaWNhbCBBbmFseXNpcycgOiAnQ2FtcGFpZ24gSGFsdGVkIFx1MjAyMiBMb2dpc3RpY3MgUmV2aWV3J308L2Rpdj5cbiAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7c25hcC5lbmRSZWFzb259PC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYm9keVwiPiR7c25hcC5lbmRTdW1tYXJ5fTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZWFsd29ybGQtYm94XCI+XG4gICAgICAgICAgICA8c3Ryb25nPkhpc3RvcmlhbiBSZXBvcnQgXHUyMDIyIFNjb3JlOiAke3NuYXAuc2NvcmV9PC9zdHJvbmc+XG4gICAgICAgICAgICBGaW5hbCBTeW5jIFNwcmVhZDogJHtzbmFwLnN5bmNTcHJlYWR9IGRheXMgXHUyMDIyIEF2ZyBXYXRlciBSZW1haW5pbmc6ICR7YXZnV2F0ZXJ9JSBcdTIwMjIgQ29tcGxldGVkIG9uIERheSAke3NuYXAuZGF5fS5cbiAgICAgICAgICAgIDxici8+SW4gcmVhbC13b3JsZCBvcGVyYXRpb25zXHUyMDE0ZnJvbSBlbWVyZ2VuY3kgcmVsaWVmIGNvbnZveXMgdG8gZ2xvYmFsIHN1cHBseSBjaGFpbnNcdTIwMTRzeW5jaHJvbml6aW5nIGluZGVwZW5kZW50IHRlYW1zIGFyb3VuZCBzaGFyZWQgcmVzb3VyY2UgbGltaXRzIGlzIHdoYXQgdHVybnMgYW4gaW1wb3NzaWJsZSBiYXJyaWVyIGludG8gYSBjb29yZGluYXRlZCBzdWNjZXNzLlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXJlcGxheVwiIGNsYXNzPVwiYnRuLW1vZGFsLXByaW1hcnlcIj5SZXBsYXkgQ2FtcGFpZ248L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKHNuYXA6IENhbXBhaWduU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1sZWRnZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZ2luZS5zZXRMZWRnZXJPcGVuKHRydWUpO1xuICAgIH0pO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXN5bmMtcGlsbCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5naW5lLnNldExlZGdlck9wZW4odHJ1ZSk7XG4gICAgfSk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tdHV0b3JpYWwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZ2luZS5vcGVuVHV0b3JpYWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1tdXRlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnJlbmRlcih0aGlzLmxhc3RTbmFwc2hvdCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1jb2xsYXBzZS1kcmF3ZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmRyYXdlckNvbGxhcHNlZCA9IHRydWU7XG4gICAgICB0aGlzLnJlbmRlcih0aGlzLmxhc3RTbmFwc2hvdCk7XG4gICAgfSk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tZXhwYW5kLWRyYXdlcicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZHJhd2VyQ29sbGFwc2VkID0gZmFsc2U7XG4gICAgICB0aGlzLnJlbmRlcih0aGlzLmxhc3RTbmFwc2hvdCk7XG4gICAgfSk7XG5cbiAgICAvLyBQYWNlIGJ1dHRvbnNcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXBhY2VdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHBhY2UgPSBidG4uZGF0YXNldC5wYWNlIGFzIFBhY2VNb2RlO1xuICAgICAgICB0aGlzLmVuZ2luZS5zZXRDb2x1bW5QYWNlKHNuYXAuc2VsZWN0ZWRDb2x1bW5JZCwgcGFjZSk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIFdhdGVyIHJhdGlvbmluZyB0b2dnbGVcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1yYXRpb25pbmcnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZ2luZS50b2dnbGVSYXRpb25pbmcoc25hcC5zZWxlY3RlZENvbHVtbklkKTtcbiAgICB9KTtcblxuICAgIC8vIFNjb3V0IGRpc3BhdGNoZXNcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1zY291dC1vYXNpcycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5naW5lLnNlbmRTY291dERpc3BhdGNoKHNuYXAuc2VsZWN0ZWRDb2x1bW5JZCwgJ3Njb3V0X29hc2lzJyk7XG4gICAgfSk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tc3luYy1yZWxheScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5naW5lLnNlbmRTY291dERpc3BhdGNoKHNuYXAuc2VsZWN0ZWRDb2x1bW5JZCwgJ3N5bmNfcmVsYXknKTtcbiAgICB9KTtcblxuICAgIC8vIFRpbWVsaW5lIHJvdyBzZWxlY3Rpb25cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJy50cmFjay1yb3dbZGF0YS1jb2xdJykuZm9yRWFjaCgocm93KSA9PiB7XG4gICAgICByb3cuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGNvbElkID0gcm93LmRhdGFzZXQuY29sIGFzIENvbHVtbklkO1xuICAgICAgICB0aGlzLmRyYXdlckNvbGxhcHNlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmVuZ2luZS5zZWxlY3RDb2x1bW4oY29sSWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBBZHZhbmNlIERheVxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLWFkdmFuY2UtZGF5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5lbmdpbmUuYWR2YW5jZURheSgpO1xuICAgIH0pO1xuXG4gICAgLy8gVHV0b3JpYWwgbW9kYWwgYnV0dG9uc1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXR1dC1uZXh0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbmdpbmUuYWR2YW5jZVR1dG9yaWFsKCk7XG4gICAgfSk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tdHV0LXNraXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZ2luZS5za2lwVHV0b3JpYWwoKTtcbiAgICB9KTtcblxuICAgIC8vIENvbmNlcHQgcG9wdXAgY2xvc2VcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1wb3B1cC1jbG9zZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5naW5lLmRpc21pc3NQb3B1cCgpO1xuICAgIH0pO1xuXG4gICAgLy8gTGVkZ2VyIGNsb3NlXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tbGVkZ2VyLWNsb3NlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbmdpbmUuc2V0TGVkZ2VyT3BlbihmYWxzZSk7XG4gICAgfSk7XG5cbiAgICAvLyBSZXBsYXlcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1yZXBsYXknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZ2luZS5yZXBsYXlDYW1wYWlnbigpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB0aGlzLmhhbmRsZUtleURvd24pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFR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TUFBTSxJQUFJLGNBQWMsUUFBUSxRQUFRLEtBQUs7QUFFbkQsVUFBTSxtQkFBbUIsTUFBTTtBQUM3QixZQUFNLE9BQU8sT0FBTyxZQUFZO0FBQ2hDLFlBQU0sTUFBTSxjQUFjLEtBQUssU0FBUyxLQUFLLGdCQUFnQjtBQUM3RCxZQUFNLE1BQU0sa0JBQWtCLEdBQUc7QUFDakMsYUFBTztBQUFBLFFBQ0wsUUFBUSxLQUFLLFdBQVcsYUFBYSxLQUFLLFdBQVcsV0FBVyxhQUFhLEtBQUs7QUFBQSxRQUNsRixPQUFPLEtBQUs7QUFBQSxRQUNaLE9BQU8sS0FBSyxRQUFRLE9BQU8sQ0FBQyxNQUFNLEVBQUUsUUFBUSxDQUFDLEVBQUU7QUFBQSxRQUMvQyxLQUFLLEtBQUs7QUFBQSxRQUNWLFFBQVE7QUFBQSxVQUNOLEdBQUcsS0FBSyxNQUFNLElBQUksSUFBSSxHQUFJO0FBQUEsVUFDMUIsR0FBRyxLQUFLLE1BQU0sSUFBSSxJQUFJLEdBQUk7QUFBQSxVQUMxQixnQkFBZ0IsS0FBSztBQUFBLFFBQ3ZCO0FBQUEsUUFDQSxZQUFZLEtBQUs7QUFBQSxRQUNqQixTQUFTLEtBQUssUUFBUSxJQUFJLENBQUMsT0FBTztBQUFBLFVBQ2hDLElBQUksRUFBRTtBQUFBLFVBQ04sVUFBVSxPQUFPLEVBQUUsU0FBUyxRQUFRLENBQUMsQ0FBQztBQUFBLFVBQ3RDLE9BQU8sS0FBSyxNQUFNLEVBQUUsS0FBSztBQUFBLFVBQ3pCLHFCQUFxQixFQUFFO0FBQUEsVUFDdkIsWUFBWSxFQUFFO0FBQUEsUUFDaEIsRUFBRTtBQUFBLE1BQ0o7QUFBQSxJQUNGO0FBRUEsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixlQUFPLGlCQUFpQjtBQUFBLE1BQzFCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGVBQU8sSUFBSSxPQUFPO0FBQUEsTUFDcEI7QUFBQSxNQUNBLFFBQVE7QUFDTixhQUFLLE1BQU0sTUFBTSxVQUFVO0FBQUEsTUFDN0I7QUFBQSxNQUNBLFNBQVM7QUFDUCxhQUFLLE1BQU0sT0FBTyxVQUFVO0FBQUEsTUFDOUI7QUFBQSxNQUNBLGFBQWE7QUFDWCxlQUFPLFdBQVc7QUFBQSxNQUNwQjtBQUFBLE1BQ0EsZ0JBQWdCO0FBQ2QsY0FBTSxrQkFBa0I7QUFDeEIsZUFBTyxpQkFBaUIsS0FBSztBQUFBLE1BQy9CO0FBQUEsSUFDRjtBQUVBLFdBQU8saUJBQWlCLGdCQUFnQixNQUFNO0FBQzVDLFVBQUksUUFBUTtBQUNaLFlBQU0sUUFBUTtBQUFBLElBQ2hCLENBQUM7QUFBQSxFQUNIO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
