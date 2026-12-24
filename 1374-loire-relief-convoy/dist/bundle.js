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

  // ../tmp/pf-build-phaser-shim-AJVrou/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-AJVrou/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/LoireScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/types.ts
  var UPGRADE_CONFIGS = [
    {
      id: "hullLevel",
      name: "Reinforced Oak Hulls",
      maxLevel: 3,
      costs: [45, 75, 110],
      description: "Thick oak planking adds +2 Hull HP to every barge so convoys survive riverbank archer volleys.",
      realWorld: "Real fleets invest profits into stronger vessels to lower cargo loss rates."
    },
    {
      id: "sounderLevel",
      name: "Lead-Line Sounder",
      maxLevel: 1,
      costs: [55],
      description: "Weighted depth lines reveal hidden river snags and rival patrols clearly even inside thick fog banks.",
      realWorld: "River pilots dropped marked lead weights to measure water depth and map hidden shoals."
    },
    {
      id: "mooringLevel",
      name: "Heavy Mooring Chains",
      maxLevel: 1,
      costs: [50],
      description: "Slows flood-swept supply crates by 50% and increases rescue rewards by +15 Coin.",
      realWorld: "Ports use heavy chains and bollards to keep cargo secure during seasonal snowmelt surges."
    },
    {
      id: "signalLevel",
      name: "Signal Flags & Relay",
      maxLevel: 1,
      costs: [60],
      description: "Cuts Escort Ferry recharge time by 35% and extends bastille screening by +4 seconds.",
      realWorld: "Fast visual signaling lets land escorts and river vessels coordinate timing from afar."
    }
  ];
  var MAP_W = 2048;
  var MAP_H = 1024;
  var RIVER_LANES = [
    // Lane 0: North Channel (above both islands)
    [
      { x: 250, y: 495 },
      { x: 540, y: 505 },
      { x: 860, y: 452 },
      { x: 1200, y: 438 },
      { x: 1520, y: 486 },
      { x: 1785, y: 545 }
    ],
    // Lane 1: Center Channel (threads cleanly between the two islands)
    [
      { x: 250, y: 552 },
      { x: 560, y: 565 },
      { x: 820, y: 555 },
      { x: 1055, y: 515 },
      { x: 1350, y: 545 },
      { x: 1580, y: 552 },
      { x: 1785, y: 560 }
    ],
    // Lane 2: South Channel (below both islands)
    [
      { x: 250, y: 610 },
      { x: 560, y: 622 },
      { x: 890, y: 622 },
      { x: 1220, y: 602 },
      { x: 1540, y: 604 },
      { x: 1785, y: 582 }
    ]
  ];
  var BASTILLES = [
    {
      id: "saint_prive",
      name: "Bastille Saint-Priv\xE9",
      x: 665,
      y: 735,
      bank: "south",
      range: 235,
      roadStart: { x: 230, y: 745 }
    },
    {
      id: "saint_laurent",
      name: "Bastille Saint-Laurent",
      x: 1045,
      y: 325,
      bank: "north",
      range: 235,
      roadStart: { x: 230, y: 295 }
    },
    {
      id: "tourelles",
      name: "Bastille des Tourelles",
      x: 1455,
      y: 715,
      bank: "south",
      range: 240,
      roadStart: { x: 230, y: 745 }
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
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "loire_convoy_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.manager.load({
          bgm: "assets/audio/loire_theme.mp3",
          click: "assets/audio/sfx_click.wav",
          dispatch: "assets/audio/sfx_dispatch.wav",
          wind: "assets/audio/sfx_wind.wav",
          hit: "assets/audio/sfx_hit.wav",
          deliver: "assets/audio/sfx_deliver.wav",
          escort: "assets/audio/sfx_escort.wav",
          alert: "assets/audio/sfx_alert.wav",
          crate: "assets/audio/sfx_crate.wav",
          upgrade: "assets/audio/sfx_upgrade.wav"
        });
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, opts) {
      this.manager.playSfx(key, {
        volume: opts?.volume ?? 0.7,
        jitter: opts?.jitter ?? 0.06
      });
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var gameAudio = new GameAudio();

  // src/scenes/LoireScene.ts
  function sampleLaneY(laneIdx, x) {
    const pts = RIVER_LANES[Math.max(0, Math.min(2, laneIdx))];
    if (x <= pts[0].x) return pts[0].y;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      if (x <= b.x) {
        const t = (x - a.x) / Math.max(1, b.x - a.x);
        return a.y + (b.y - a.y) * t;
      }
    }
    return pts[pts.length - 1].y;
  }
  function classifyWind(angleDeg) {
    const rad = (angleDeg - 90) * Math.PI / 180;
    const eastComp = Math.cos(rad);
    if (eastComp >= 0.45) {
      return { category: "tailwind", label: "East Tailwind", factor: 1 + eastComp * 0.65 };
    }
    if (eastComp <= -0.35) {
      return { category: "headwind", label: "West Headwind", factor: Math.max(0.22, 0.55 + eastComp * 0.35) };
    }
    return { category: "crosswind", label: angleDeg < 180 ? "North Crosswind" : "South Crosswind", factor: 0.78 };
  }
  var LoireScene = class extends import_phaser.default.Scene {
    bus = new eventemitter3_default();
    screen = "title";
    paused = false;
    granary = 78;
    deliveries = 0;
    quota = 6;
    coins = 40;
    totalCoinsEarned = 40;
    cratesRescued = 0;
    score = 0;
    selectedLane = 1;
    overloadEnabled = false;
    grainCooldown = 0;
    livestockCooldown = 0;
    escortCooldown = 0;
    upgrades = {
      hullLevel: 0,
      sounderLevel: 0,
      mooringLevel: 0,
      signalLevel: 0
    };
    hazard = "clear";
    hazardTimer = 0;
    nextHazardCooldown = 16;
    nextHazardType = "fog";
    floodCrateTimer = 0;
    wind = {
      angleDeg: 90,
      strength: 1.35,
      category: "tailwind",
      label: "East Tailwind",
      nextAngleDeg: 255,
      timeToShift: 12
    };
    seenTopics = /* @__PURE__ */ new Set();
    nextEntityId = 1;
    hudEmitAccum = 0;
    elapsedTime = 0;
    // World display objects
    laneGraphics;
    barges = [];
    bastilles = [];
    escorts = [];
    snags = [];
    patrols = [];
    crates = [];
    arrows = [];
    waterStreaks = [];
    windRibbons = [];
    fogClouds = [];
    fogOverlayAlpha = 0;
    attractBarges = [];
    resizeHandler;
    constructor() {
      super("LoireScene");
    }
    preload() {
      this.load.image("map_loire", "assets/backgrounds/loire_map.png");
      this.load.image("barge_grain", "assets/sprites/barge_grain.png");
      this.load.image("barge_livestock", "assets/sprites/barge_livestock.png");
      this.load.image("escort_ferry", "assets/sprites/escort_ferry.png");
      this.load.image("bastille", "assets/sprites/bastille.png");
      this.load.image("snag", "assets/sprites/snag.png");
      this.load.image("patrol_boat", "assets/sprites/patrol_boat.png");
      this.load.image("supply_crate", "assets/sprites/supply_crate.png");
    }
    create() {
      this.resetInternalArrays();
      const mapImg = this.add.image(MAP_W / 2, MAP_H / 2, "map_loire").setDepth(0);
      mapImg.setDisplaySize(MAP_W, MAP_H);
      this.laneGraphics = this.add.graphics().setDepth(2);
      this.drawChannelGuides();
      this.createMapLabel(245, 705, "STAGING WHARF", "#2b1a0c");
      this.createMapLabel(1805, 420, "ORL\xC9ANS GRANARY", "#7c2324");
      for (let i = 0; i < 26; i++) {
        const x = import_phaser.default.Math.Between(240, 1780);
        const lane = i % 3;
        const y = sampleLaneY(lane, x) + import_phaser.default.Math.Between(-18, 18);
        const rect = this.add.rectangle(x, y, import_phaser.default.Math.Between(22, 46), 3, 15726839, 0.35).setDepth(3);
        this.waterStreaks.push({ x, y, speed: import_phaser.default.Math.Between(28, 52), rect });
      }
      for (let i = 0; i < 14; i++) {
        const x = import_phaser.default.Math.Between(220, 1820);
        const y = import_phaser.default.Math.Between(220, 820);
        const line = this.add.rectangle(x, y, 54, 2.5, 16775398, 0.32).setDepth(19);
        this.windRibbons.push({
          x,
          y,
          life: import_phaser.default.Math.FloatBetween(0, 2.2),
          maxLife: 2.2,
          line
        });
      }
      this.createSnags();
      this.createPatrols();
      this.createBastilles();
      this.createFogClouds();
      this.createAttractBarges();
      this.fitCamera(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.fitCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.input.keyboard?.on("keydown-ONE", () => this.setSelectedLane(0));
      this.input.keyboard?.on("keydown-TWO", () => this.setSelectedLane(1));
      this.input.keyboard?.on("keydown-THREE", () => this.setSelectedLane(2));
      this.input.keyboard?.on("keydown-G", () => this.dispatchBarge("grain"));
      this.input.keyboard?.on("keydown-L", () => this.dispatchBarge("livestock"));
      this.input.keyboard?.on("keydown-E", () => this.dispatchEscortAuto());
      this.emitHud();
      this.bus.emit("ready");
    }
    resetInternalArrays() {
      this.barges = [];
      this.bastilles = [];
      this.escorts = [];
      this.snags = [];
      this.patrols = [];
      this.crates = [];
      this.arrows = [];
      this.waterStreaks = [];
      this.windRibbons = [];
      this.fogClouds = [];
      this.attractBarges = [];
    }
    createMapLabel(x, y, text, color) {
      const bg = this.add.rectangle(x, y, text.length * 11 + 26, 30, 16182226, 0.88).setDepth(4);
      bg.setStrokeStyle(2, 8149812);
      this.add.text(x, y, text, {
        fontFamily: "MedievalSharp, Georgia, serif",
        fontSize: "18px",
        color,
        fontStyle: "bold"
      }).setOrigin(0.5).setDepth(5);
    }
    createSnags() {
      const defs = [
        { lane: 1, x: 580 },
        { lane: 0, x: 870 },
        { lane: 2, x: 1180 },
        { lane: 1, x: 1475 }
      ];
      for (const d of defs) {
        const y = sampleLaneY(d.lane, d.x);
        const sonarRing = this.add.circle(d.x, y, 42, 15780206, 0).setStrokeStyle(3, 15780206, 0.85).setDepth(18).setVisible(false);
        const sprite = this.add.image(d.x, y, "snag").setScale(0.32).setDepth(6);
        this.snags.push({ lane: d.lane, x: d.x, y, sprite, sonarRing });
      }
    }
    createPatrols() {
      const defs = [
        { lane: 0, minX: 1080, maxX: 1520, speed: 52 },
        { lane: 2, minX: 740, maxX: 1120, speed: 46 }
      ];
      for (const d of defs) {
        const startX = (d.minX + d.maxX) * 0.5;
        const y = sampleLaneY(d.lane, startX);
        const sonarRing = this.add.circle(startX, y, 46, 14238533, 0).setStrokeStyle(3, 14238533, 0.9).setDepth(18).setVisible(false);
        const sprite = this.add.image(startX, y, "patrol_boat").setScale(0.38).setDepth(9);
        this.patrols.push({
          lane: d.lane,
          x: startX,
          y,
          dir: -1,
          minX: d.minX,
          maxX: d.maxX,
          speed: d.speed,
          sprite,
          sonarRing,
          attackCooldown: 0
        });
      }
    }
    createBastilles() {
      for (const cfg of BASTILLES) {
        const rangeRing = this.add.circle(cfg.x, cfg.y, cfg.range, 10365483, 0.08).setStrokeStyle(3, 10365483, 0.55).setDepth(4);
        const sprite = this.add.image(cfg.x, cfg.y, "bastille").setScale(0.56).setDepth(11).setInteractive({ useHandCursor: true });
        const labelY = cfg.bank === "north" ? cfg.y - 84 : cfg.y + 84;
        const label = this.add.text(cfg.x, labelY, cfg.name, {
          fontFamily: "MedievalSharp, Georgia, serif",
          fontSize: "16px",
          color: "#2b1a0c",
          backgroundColor: "#f6ebd2cc",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5).setDepth(12);
        const statusText = this.add.text(cfg.x, cfg.y + (cfg.bank === "north" ? 74 : -74), "TAP FOR ESCORT", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#fff6e5",
          backgroundColor: "#9e2a2bdd",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5).setDepth(12);
        const entity = {
          config: cfg,
          sprite,
          rangeRing,
          label,
          statusText,
          fireCooldown: 0.6,
          screenedTimer: 0
        };
        sprite.on("pointerdown", () => {
          if (this.screen !== "playing" || this.paused) return;
          this.dispatchEscortTo(entity);
        });
        this.bastilles.push(entity);
      }
    }
    createFogClouds() {
      const positions = [
        { x: 760, y: 500, w: 340, h: 190 },
        { x: 960, y: 565, w: 380, h: 210 },
        { x: 1140, y: 485, w: 360, h: 190 },
        { x: 1320, y: 555, w: 370, h: 205 },
        { x: 1040, y: 525, w: 460, h: 220 }
      ];
      for (const p of positions) {
        const cloud = this.add.ellipse(p.x, p.y, p.w, p.h, 15265004, 0).setDepth(16);
        this.fogClouds.push(cloud);
      }
    }
    createAttractBarges() {
      const configs = [
        { lane: 0, x: 460, key: "barge_grain", speed: 48 },
        { lane: 1, x: 980, key: "barge_livestock", speed: 40 },
        { lane: 2, x: 1420, key: "barge_grain", speed: 52 }
      ];
      for (const c of configs) {
        const y = sampleLaneY(c.lane, c.x);
        const sprite = this.add.image(c.x, y, c.key).setScale(c.key === "barge_grain" ? 0.44 : 0.46).setDepth(8);
        this.attractBarges.push({ sprite, lane: c.lane, x: c.x, speed: c.speed });
      }
    }
    drawChannelGuides() {
      this.laneGraphics.clear();
      for (let l = 0; l < RIVER_LANES.length; l++) {
        const pts = RIVER_LANES[l];
        const isSelected = l === this.selectedLane && this.screen === "playing";
        const color = isSelected ? 16774084 : 14085353;
        const alpha = isSelected ? 0.72 : 0.28;
        const width = isSelected ? 5 : 2.5;
        this.laneGraphics.lineStyle(width, color, alpha);
        this.laneGraphics.beginPath();
        this.laneGraphics.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          this.laneGraphics.lineTo(pts[i].x, pts[i].y);
        }
        this.laneGraphics.strokePath();
      }
    }
    fitCamera(width, height) {
      if (!this.cameras?.main || width <= 0 || height <= 0) return;
      const cam = this.cameras.main;
      let zoom;
      if (width >= height) {
        zoom = Math.max(width / MAP_W, height / MAP_H);
        const minHorizontalZoom = width / (MAP_W * 0.96);
        zoom = Math.min(zoom, Math.max(minHorizontalZoom, height / MAP_H));
      } else {
        zoom = width / (MAP_W * 0.92);
      }
      cam.setZoom(zoom);
      cam.centerOn(MAP_W / 2, MAP_H / 2 + 12);
    }
    startNewRun() {
      for (const b of this.barges) {
        b.sprite.destroy();
        b.hpBg.destroy();
        b.hpFill.destroy();
        b.badgeText.destroy();
      }
      for (const e of this.escorts) e.sprite.destroy();
      for (const c of this.crates) {
        c.sprite.destroy();
        c.ring.destroy();
      }
      for (const a of this.arrows) a.gfx.destroy();
      for (const ab of this.attractBarges) ab.sprite.setVisible(false);
      this.barges = [];
      this.escorts = [];
      this.crates = [];
      this.arrows = [];
      for (const bst of this.bastilles) {
        bst.screenedTimer = 0;
        bst.fireCooldown = 0.6;
        this.updateBastilleVisual(bst);
      }
      this.screen = "playing";
      this.paused = false;
      this.granary = 78;
      this.deliveries = 0;
      this.quota = 6;
      this.coins = 40;
      this.totalCoinsEarned = 40;
      this.cratesRescued = 0;
      this.score = 0;
      this.selectedLane = 1;
      this.overloadEnabled = false;
      this.grainCooldown = 0;
      this.livestockCooldown = 0;
      this.escortCooldown = 0;
      this.upgrades = {
        hullLevel: 0,
        sounderLevel: 0,
        mooringLevel: 0,
        signalLevel: 0
      };
      this.hazard = "clear";
      this.hazardTimer = 0;
      this.nextHazardCooldown = 17;
      this.nextHazardType = "fog";
      this.fogOverlayAlpha = 0;
      for (const c of this.fogClouds) c.setAlpha(0);
      this.wind = {
        angleDeg: 90,
        strength: 1.4,
        category: "tailwind",
        label: "East Tailwind",
        nextAngleDeg: 255,
        timeToShift: 13
      };
      this.drawChannelGuides();
      this.emitHud();
    }
    setSelectedLane(lane) {
      this.selectedLane = Math.max(0, Math.min(2, lane));
      this.drawChannelGuides();
      gameAudio.playSfx("click", { volume: 0.45 });
      this.emitHud();
    }
    toggleOverload() {
      this.overloadEnabled = !this.overloadEnabled;
      gameAudio.playSfx("click", { volume: 0.55 });
      if (this.overloadEnabled) {
        this.triggerContextTopic("contraband_overload");
      }
      this.emitHud();
    }
    dispatchBarge(type) {
      if (this.screen !== "playing" || this.paused) return false;
      if (type === "grain" && this.grainCooldown > 0) return false;
      if (type === "livestock" && (this.livestockCooldown > 0 || this.coins < 15)) return false;
      if (type === "livestock") {
        this.coins -= 15;
        this.livestockCooldown = 5.5;
      } else {
        this.grainCooldown = 3.2;
      }
      const startX = 255;
      const startY = sampleLaneY(this.selectedLane, startX);
      const baseHp = type === "livestock" ? 5 : 4;
      const maxHp = baseHp + this.upgrades.hullLevel * 2;
      const key = type === "grain" ? "barge_grain" : "barge_livestock";
      const sprite = this.add.image(startX, startY, key).setScale(type === "grain" ? 0.46 : 0.48).setDepth(10).setInteractive({ useHandCursor: true });
      if (this.overloadEnabled) {
        sprite.setTint(16770984);
      }
      const hpBg = this.add.rectangle(startX, startY - 40, 56, 8, 2824716, 0.85).setDepth(14);
      const hpFill = this.add.rectangle(startX - 27, startY - 40, 54, 6, 5223292, 1).setOrigin(0, 0.5).setDepth(15);
      const badgeText = this.add.text(startX, startY - 52, this.overloadEnabled ? "2\xD7 OVERLOAD" : "TAP TO STEER", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: this.overloadEnabled ? "#fff4d2" : "#f4e7cb",
        backgroundColor: this.overloadEnabled ? "#9c6615dd" : "#264b7abb",
        padding: { x: 4, y: 1 }
      }).setOrigin(0.5).setDepth(15);
      const barge = {
        id: this.nextEntityId++,
        type,
        overloaded: this.overloadEnabled,
        lane: this.selectedLane,
        targetLane: this.selectedLane,
        x: startX,
        y: startY,
        hp: maxHp,
        maxHp,
        sprite,
        hpBg,
        hpFill,
        badgeText,
        flashTimer: 0,
        snagCooldown: 0,
        hitCount: 0
      };
      sprite.on("pointerdown", () => {
        if (this.screen !== "playing" || this.paused) return;
        barge.targetLane = (barge.targetLane + 1) % 3;
        barge.lane = barge.targetLane;
        gameAudio.playSfx("click", { volume: 0.5 });
        this.spawnFloatText(
          barge.x,
          barge.y - 48,
          barge.targetLane === 0 ? "North Channel" : barge.targetLane === 1 ? "Center Channel" : "South Channel",
          "#fff6e0"
        );
      });
      this.barges.push(barge);
      gameAudio.playSfx("dispatch", { volume: 0.72 });
      this.emitHud();
      return true;
    }
    getEscortMaxCooldown() {
      return this.upgrades.signalLevel > 0 ? 7.5 : 11.5;
    }
    dispatchEscortAuto() {
      if (this.screen !== "playing" || this.paused || this.escortCooldown > 0) return false;
      let best = null;
      let bestDist = Infinity;
      const leadBarge = this.barges.reduce((acc, b) => !acc || b.x > acc.x ? b : acc, null);
      for (const bst of this.bastilles) {
        if (bst.screenedTimer > 1) continue;
        const dist = leadBarge ? Math.abs(bst.config.x - leadBarge.x) : bst.config.x;
        if (dist < bestDist) {
          bestDist = dist;
          best = bst;
        }
      }
      if (!best) best = this.bastilles[0];
      return this.dispatchEscortTo(best);
    }
    dispatchEscortTo(bastille) {
      if (this.screen !== "playing" || this.paused) return false;
      if (this.escortCooldown > 0) {
        this.spawnFloatText(bastille.config.x, bastille.config.y - 40, "Escort Recharging", "#ffd6a5");
        return false;
      }
      this.escortCooldown = this.getEscortMaxCooldown();
      const start = bastille.config.roadStart;
      const sprite = this.add.image(start.x, start.y, "escort_ferry").setScale(0.45).setDepth(13);
      this.escorts.push({
        sprite,
        targetBastille: bastille,
        x: start.x,
        y: start.y,
        startX: start.x,
        startY: start.y,
        state: "riding",
        timer: 0
      });
      gameAudio.playSfx("escort", { volume: 0.72 });
      this.spawnFloatText(start.x + 80, start.y - 30, `Escort to ${bastille.config.name}!`, "#dceeff");
      this.emitHud();
      return true;
    }
    buyUpgrade(id) {
      const cfg = UPGRADE_CONFIGS.find((u) => u.id === id);
      if (!cfg) return false;
      const current = this.upgrades[id];
      if (current >= cfg.maxLevel) return false;
      const cost = cfg.costs[current];
      if (this.coins < cost) return false;
      this.coins -= cost;
      this.upgrades[id] = current + 1;
      gameAudio.playSfx("upgrade", { volume: 0.8 });
      this.spawnFloatText(MAP_W / 2, 260, `Unlocked: ${cfg.name}!`, "#ffe38c");
      this.emitHud();
      return true;
    }
    triggerHazard(type) {
      this.hazard = type;
      if (type === "fog") {
        this.hazardTimer = 16;
        gameAudio.playSfx("alert", { volume: 0.7 });
        this.triggerContextTopic("fog_bank");
      } else if (type === "flood") {
        this.hazardTimer = 16;
        this.floodCrateTimer = 0.4;
        gameAudio.playSfx("alert", { volume: 0.75 });
        this.triggerContextTopic("spring_flood");
      } else {
        this.hazardTimer = 0;
      }
      this.emitHud();
    }
    triggerContextTopic(topic) {
      if (this.seenTopics.has(topic)) return;
      this.seenTopics.add(topic);
      this.bus.emit("context-topic", topic);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      if (dt <= 0) return;
      this.elapsedTime += dt;
      if (!this.paused) {
        this.updateWaterAndWindVisuals(dt);
      }
      if (this.screen === "title") {
        for (const ab of this.attractBarges) {
          ab.sprite.setVisible(true);
          ab.x += ab.speed * dt;
          if (ab.x > 1790) ab.x = 250;
          ab.sprite.setPosition(ab.x, sampleLaneY(ab.lane, ab.x));
        }
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      this.grainCooldown = Math.max(0, this.grainCooldown - dt);
      this.livestockCooldown = Math.max(0, this.livestockCooldown - dt);
      this.escortCooldown = Math.max(0, this.escortCooldown - dt);
      this.granary = Math.max(0, this.granary - 1.85 * dt);
      if (this.granary <= 0) {
        this.finishGame("gameover");
        return;
      }
      this.updateWind(dt);
      this.updateHazards(dt);
      this.updatePatrols(dt);
      this.updateEscorts(dt);
      this.updateBastilles(dt);
      this.updateArrows(dt);
      this.updateCrates(dt);
      this.updateBarges(dt);
      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.085) {
        this.hudEmitAccum = 0;
        this.emitHud();
      }
    }
    updateWaterAndWindVisuals(dt) {
      const floodMult = this.hazard === "flood" ? 2.4 : 1;
      for (const s of this.waterStreaks) {
        s.x -= s.speed * floodMult * dt;
        if (s.x < 230) {
          s.x = 1795;
          s.y = sampleLaneY(import_phaser.default.Math.Between(0, 2), s.x) + import_phaser.default.Math.Between(-20, 20);
        }
        s.rect.setPosition(s.x, s.y);
        s.rect.setFillStyle(this.hazard === "flood" ? 14283775 : 15726839, this.hazard === "flood" ? 0.55 : 0.34);
      }
      const rad = (this.wind.angleDeg - 90) * Math.PI / 180;
      const wx = Math.cos(rad) * 140 * this.wind.strength;
      const wy = Math.sin(rad) * 140 * this.wind.strength;
      for (const r of this.windRibbons) {
        r.life += dt;
        r.x += wx * dt;
        r.y += wy * dt;
        if (r.life >= r.maxLife || r.x < 150 || r.x > 1900 || r.y < 150 || r.y > 880) {
          r.life = 0;
          r.x = import_phaser.default.Math.Between(240, 1800);
          r.y = import_phaser.default.Math.Between(220, 820);
        }
        const alpha = Math.sin(r.life / r.maxLife * Math.PI) * 0.35;
        r.line.setPosition(r.x, r.y).setRotation(rad).setAlpha(alpha);
      }
    }
    updateWind(dt) {
      this.wind.timeToShift -= dt;
      if (this.wind.timeToShift <= 0) {
        const nextAngle = this.wind.nextAngleDeg;
        const cls = classifyWind(nextAngle);
        const favorablePool = [70, 85, 90, 100, 112];
        const challengingPool = [15, 165, 225, 260, 285, 340];
        const pickFavorable = cls.category !== "tailwind" || Math.random() < 0.45;
        const pool = pickFavorable ? favorablePool : challengingPool;
        const upcoming = pool[Math.floor(Math.random() * pool.length)];
        this.wind = {
          angleDeg: nextAngle,
          strength: Number(import_phaser.default.Math.FloatBetween(0.95, 1.5).toFixed(2)),
          category: cls.category,
          label: cls.label,
          nextAngleDeg: upcoming,
          timeToShift: import_phaser.default.Math.Between(10, 14)
        };
        gameAudio.playSfx("wind", { volume: 0.55 });
      }
    }
    updateHazards(dt) {
      if (this.hazard === "clear") {
        this.nextHazardCooldown -= dt;
        if (this.nextHazardCooldown <= 0) {
          this.triggerHazard(this.nextHazardType);
          this.nextHazardType = this.nextHazardType === "fog" ? "flood" : "fog";
          this.nextHazardCooldown = 19;
        }
      } else {
        this.hazardTimer -= dt;
        if (this.hazard === "flood") {
          this.floodCrateTimer -= dt;
          if (this.floodCrateTimer <= 0 && this.crates.length < 3) {
            this.spawnFloodCrate();
            this.floodCrateTimer = 4.2;
          }
        }
        if (this.hazardTimer <= 0) {
          this.hazard = "clear";
          this.hazardTimer = 0;
        }
      }
      const targetAlpha = this.hazard === "fog" ? 0.86 : 0;
      this.fogOverlayAlpha += (targetAlpha - this.fogOverlayAlpha) * Math.min(1, dt * 2.5);
      for (let i = 0; i < this.fogClouds.length; i++) {
        const c = this.fogClouds[i];
        c.setAlpha(this.fogOverlayAlpha);
        if (this.fogOverlayAlpha > 0.02) {
          c.x += Math.sin(this.elapsedTime * 0.7 + i) * 14 * dt;
        }
      }
      const inFogZone = (x) => this.fogOverlayAlpha > 0.4 && x > 640 && x < 1460;
      const hasSounder = this.upgrades.sounderLevel > 0;
      for (const s of this.snags) {
        const hidden = inFogZone(s.x) && !hasSounder;
        s.sprite.setAlpha(hidden ? 0.08 : 1);
        s.sonarRing.setVisible(inFogZone(s.x) && hasSounder);
        if (s.sonarRing.visible) {
          const pulse = 0.85 + 0.2 * Math.sin(this.elapsedTime * 6);
          s.sonarRing.setScale(pulse);
        }
      }
      for (const p of this.patrols) {
        const hidden = inFogZone(p.x) && !hasSounder;
        p.sprite.setAlpha(hidden ? 0.1 : 1);
        p.sonarRing.setVisible(inFogZone(p.x) && hasSounder).setPosition(p.x, p.y);
        if (p.sonarRing.visible) {
          const pulse = 0.85 + 0.2 * Math.sin(this.elapsedTime * 6 + 1);
          p.sonarRing.setScale(pulse);
        }
      }
    }
    spawnFloodCrate() {
      const lane = import_phaser.default.Math.Between(0, 2);
      const startX = import_phaser.default.Math.Between(1250, 1680);
      const startY = sampleLaneY(lane, startX);
      const baseSpeed = this.upgrades.mooringLevel > 0 ? 48 : 96;
      const ring = this.add.circle(startX, startY, 44, 3968104, 0.16).setStrokeStyle(3, 16770191, 0.95).setDepth(13);
      const sprite = this.add.image(startX, startY, "supply_crate").setScale(0.36).setDepth(14).setInteractive({ useHandCursor: true });
      const crate = {
        id: this.nextEntityId++,
        x: startX,
        y: startY,
        speed: baseSpeed,
        sprite,
        ring,
        bobPhase: Math.random() * Math.PI * 2
      };
      sprite.on("pointerdown", () => {
        if (this.screen !== "playing" || this.paused) return;
        this.rescueCrate(crate);
      });
      this.crates.push(crate);
    }
    rescueCrate(crate) {
      const idx = this.crates.indexOf(crate);
      if (idx === -1) return;
      this.crates.splice(idx, 1);
      const coinReward = this.upgrades.mooringLevel > 0 ? 35 : 20;
      this.coins += coinReward;
      this.totalCoinsEarned += coinReward;
      this.granary = Math.min(100, this.granary + 9);
      this.cratesRescued += 1;
      this.score += 65;
      gameAudio.playSfx("crate", { volume: 0.78 });
      this.spawnFloatText(crate.x, crate.y - 24, `CRATE SAVED! +9% Food +${coinReward} Coin`, "#d8ffe8");
      crate.sprite.destroy();
      crate.ring.destroy();
      this.checkUpgradeNotice();
      this.emitHud();
    }
    updateCrates(dt) {
      for (let i = this.crates.length - 1; i >= 0; i--) {
        const c = this.crates[i];
        c.x -= c.speed * dt;
        c.bobPhase += dt * 4.5;
        const bobY = Math.sin(c.bobPhase) * 4;
        c.sprite.setPosition(c.x, c.y + bobY);
        c.ring.setPosition(c.x, c.y + bobY).setScale(0.92 + Math.sin(c.bobPhase) * 0.1);
        if (c.x < 215) {
          this.spawnFloatText(265, c.y - 20, "Crate Swept Away!", "#ffb4a2");
          c.sprite.destroy();
          c.ring.destroy();
          this.crates.splice(i, 1);
        }
      }
    }
    updatePatrols(dt) {
      for (const p of this.patrols) {
        p.x += p.dir * p.speed * dt;
        if (p.x <= p.minX) {
          p.x = p.minX;
          p.dir = 1;
        } else if (p.x >= p.maxX) {
          p.x = p.maxX;
          p.dir = -1;
        }
        p.y = sampleLaneY(p.lane, p.x);
        p.sprite.setPosition(p.x, p.y).setFlipX(p.dir > 0);
        p.attackCooldown = Math.max(0, p.attackCooldown - dt);
      }
    }
    updateEscorts(dt) {
      const screenDuration = this.upgrades.signalLevel > 0 ? 14 : 10;
      for (let i = this.escorts.length - 1; i >= 0; i--) {
        const e = this.escorts[i];
        const tx = e.targetBastille.config.x - 65;
        const ty = e.targetBastille.config.y;
        if (e.state === "riding") {
          const dx = tx - e.x;
          const dy = ty - e.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 14) {
            e.state = "screening";
            e.timer = screenDuration;
            e.targetBastille.screenedTimer = screenDuration;
            this.updateBastilleVisual(e.targetBastille);
            this.spawnFloatText(e.targetBastille.config.x, e.targetBastille.config.y - 50, "BASTILLE SCREENED!", "#c9e8ff");
          } else {
            const step = 300 * dt;
            e.x += dx / dist * step;
            e.y += dy / dist * step;
            e.sprite.setPosition(e.x, e.y).setFlipX(false);
          }
        } else if (e.state === "screening") {
          e.timer -= dt;
          e.sprite.setPosition(tx + Math.sin(this.elapsedTime * 3) * 8, ty);
          if (e.timer <= 0) {
            e.state = "returning";
          }
        } else {
          const dx = e.startX - e.x;
          const dy = e.startY - e.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 18) {
            e.sprite.destroy();
            this.escorts.splice(i, 1);
          } else {
            const step = 320 * dt;
            e.x += dx / dist * step;
            e.y += dy / dist * step;
            e.sprite.setPosition(e.x, e.y).setFlipX(true);
          }
        }
      }
    }
    updateBastilleVisual(bst) {
      if (bst.screenedTimer > 0) {
        bst.rangeRing.setFillStyle(2509690, 0.09).setStrokeStyle(3, 3897533, 0.75);
        bst.statusText.setText(`SCREENED (${Math.ceil(bst.screenedTimer)}s)`).setStyle({ backgroundColor: "#264b7add" });
      } else {
        bst.rangeRing.setFillStyle(10365483, 0.08).setStrokeStyle(3, 10365483, 0.55);
        bst.statusText.setText("TAP FOR ESCORT").setStyle({ backgroundColor: "#9e2a2bdd" });
      }
    }
    updateBastilles(dt) {
      for (const bst of this.bastilles) {
        if (bst.screenedTimer > 0) {
          bst.screenedTimer = Math.max(0, bst.screenedTimer - dt);
          this.updateBastilleVisual(bst);
          continue;
        }
        bst.fireCooldown = Math.max(0, bst.fireCooldown - dt);
        let target = null;
        let bestDist = Infinity;
        for (const b of this.barges) {
          const d = Math.hypot(b.x - bst.config.x, b.y - bst.config.y);
          if (d <= bst.config.range && d < bestDist) {
            bestDist = d;
            target = b;
          }
        }
        if (target) {
          this.triggerContextTopic("bastille_threat");
          if (bst.fireCooldown <= 0) {
            bst.fireCooldown = 2.05;
            this.fireArrow(bst, target);
          }
        }
      }
    }
    fireArrow(bst, target) {
      const dx = target.x - bst.config.x;
      const dy = target.y - bst.config.y;
      const dist = Math.max(1, Math.hypot(dx, dy));
      const speed = 380;
      const angle = Math.atan2(dy, dx);
      const gfx = this.add.rectangle(bst.config.x, bst.config.y, 18, 4, 3808266, 1).setStrokeStyle(1, 16765286).setRotation(angle).setDepth(17);
      this.arrows.push({
        x: bst.config.x,
        y: bst.config.y,
        vx: dx / dist * speed,
        vy: dy / dist * speed,
        targetId: target.id,
        life: 1.2,
        gfx
      });
    }
    updateArrows(dt) {
      for (let i = this.arrows.length - 1; i >= 0; i--) {
        const a = this.arrows[i];
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        a.life -= dt;
        a.gfx.setPosition(a.x, a.y);
        const target = this.barges.find((b) => b.id === a.targetId);
        if (target && Math.hypot(target.x - a.x, target.y - a.y) < 34) {
          this.damageBarge(target, 1, "Archer Hit!");
          a.gfx.destroy();
          this.arrows.splice(i, 1);
          continue;
        }
        if (a.life <= 0) {
          a.gfx.destroy();
          this.arrows.splice(i, 1);
        }
      }
    }
    damageBarge(barge, amount, reason) {
      barge.hp = Math.max(0, barge.hp - amount);
      barge.hitCount += 1;
      barge.flashTimer = 0.18;
      barge.sprite.setTint(16734802).setTintMode(import_phaser.default.TintModes.FILL);
      gameAudio.playSfx("hit", { volume: 0.72 });
      this.spawnFloatText(barge.x, barge.y - 36, `-${amount} Hull (${reason})`, "#ffd0c4");
    }
    updateBarges(dt) {
      const windCls = classifyWind(this.wind.angleDeg);
      const floodDrag = this.hazard === "flood" ? 0.82 : 1;
      for (let i = this.barges.length - 1; i >= 0; i--) {
        const b = this.barges[i];
        const baseSpeed = b.type === "livestock" ? 84 : 102;
        const overloadPenalty = b.overloaded ? 0.7 : 1;
        const speed = baseSpeed * windCls.factor * this.wind.strength * overloadPenalty * floodDrag;
        b.x += speed * dt;
        const targetY = sampleLaneY(b.targetLane, b.x);
        b.y += (targetY - b.y) * Math.min(1, dt * 6.5);
        b.sprite.setPosition(b.x, b.y);
        const bobAngle = Math.sin(this.elapsedTime * 3.8 + b.id) * 0.04;
        b.sprite.setRotation(bobAngle);
        b.hpBg.setPosition(b.x, b.y - 40);
        const ratio = Math.max(0, b.hp / b.maxHp);
        b.hpFill.setPosition(b.x - 27, b.y - 40).setDisplaySize(54 * ratio, 6);
        b.hpFill.setFillStyle(ratio > 0.5 ? 5223292 : ratio > 0.25 ? 14721334 : 14238533);
        b.badgeText.setPosition(b.x, b.y - 53);
        if (b.flashTimer > 0) {
          b.flashTimer -= dt;
          if (b.flashTimer <= 0) {
            b.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
            if (b.overloaded) b.sprite.setTint(16770984);
          }
        }
        b.snagCooldown = Math.max(0, b.snagCooldown - dt);
        if (b.snagCooldown <= 0) {
          for (const s of this.snags) {
            if (Math.hypot(b.x - s.x, b.y - s.y) < 42) {
              b.snagCooldown = 1.6;
              this.damageBarge(b, 1, "River Snag!");
              break;
            }
          }
        }
        for (const p of this.patrols) {
          if (p.attackCooldown <= 0 && Math.hypot(b.x - p.x, b.y - p.y) < 52) {
            p.attackCooldown = 2;
            this.damageBarge(b, 1, "River Patrol!");
          }
        }
        if (b.hp <= 0) {
          this.spawnFloatText(b.x, b.y - 20, "Barge Sunk!", "#ff9c94");
          this.destroyBargeAt(i);
          continue;
        }
        if (b.x >= 1775) {
          this.completeDelivery(b);
          this.destroyBargeAt(i);
        }
      }
    }
    destroyBargeAt(index) {
      const b = this.barges[index];
      b.sprite.destroy();
      b.hpBg.destroy();
      b.hpFill.destroy();
      b.badgeText.destroy();
      this.barges.splice(index, 1);
    }
    completeDelivery(b) {
      const baseFood = b.type === "livestock" ? 34 : 22;
      const foodGain = baseFood + (b.overloaded ? 10 : 0);
      const baseCoin = b.type === "livestock" ? 55 : 35;
      const coinGain = b.overloaded ? baseCoin * 2 : baseCoin;
      this.granary = Math.min(100, this.granary + foodGain);
      this.coins += coinGain;
      this.totalCoinsEarned += coinGain;
      this.deliveries += 1;
      this.score += 150 + coinGain * 2 + (b.hitCount === 0 ? 50 : 0);
      gameAudio.playSfx("deliver", { volume: 0.85 });
      this.spawnFloatText(
        1740,
        b.y - 36,
        `DELIVERED! +${foodGain}% Food \u2022 +${coinGain} Coin`,
        "#fff2b2"
      );
      this.checkUpgradeNotice();
      if (this.deliveries >= this.quota) {
        this.finishGame("victory");
        return;
      }
      this.emitHud();
    }
    checkUpgradeNotice() {
      if (this.canAffordAnyUpgrade()) {
        this.triggerContextTopic("upgrades_ready");
      }
    }
    canAffordAnyUpgrade() {
      return UPGRADE_CONFIGS.some((cfg) => {
        const lvl = this.upgrades[cfg.id];
        return lvl < cfg.maxLevel && this.coins >= cfg.costs[lvl];
      });
    }
    finishGame(result) {
      this.screen = result;
      this.paused = true;
      this.emitHud();
      this.bus.emit("game-ended", {
        result,
        score: this.score,
        deliveries: this.deliveries,
        totalCoinsEarned: this.totalCoinsEarned,
        cratesRescued: this.cratesRescued
      });
    }
    spawnFloatText(x, y, text, color) {
      const t = this.add.text(x, y, text, {
        fontFamily: "MedievalSharp, Georgia, serif",
        fontSize: "20px",
        color,
        stroke: "#2b1a0c",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(25);
      this.tweens.add({
        targets: t,
        y: y - 48,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.easeOut",
        onComplete: () => t.destroy()
      });
    }
    getHudSnapshot() {
      return {
        screen: this.screen,
        granary: this.granary,
        deliveries: this.deliveries,
        quota: this.quota,
        coins: this.coins,
        totalCoinsEarned: this.totalCoinsEarned,
        cratesRescued: this.cratesRescued,
        score: this.score,
        hazard: this.hazard,
        hazardTimer: this.hazardTimer,
        wind: { ...this.wind },
        selectedLane: this.selectedLane,
        overloadEnabled: this.overloadEnabled,
        grainCooldown: this.grainCooldown,
        livestockCooldown: this.livestockCooldown,
        escortCooldown: this.escortCooldown,
        escortMaxCooldown: this.getEscortMaxCooldown(),
        upgrades: { ...this.upgrades },
        paused: this.paused,
        canAffordAnyUpgrade: this.canAffordAnyUpgrade()
      };
    }
    getActiveBargeCount() {
      return this.barges.length;
    }
    getLeadBargePos() {
      if (this.barges.length === 0) return { x: 255, y: 552 };
      const lead = this.barges[this.barges.length - 1];
      return { x: Math.round(lead.x), y: Math.round(lead.y) };
    }
    emitHud() {
      this.bus.emit("hud-update", this.getHudSnapshot());
    }
  };

  // src/education.ts
  var TUTORIAL_STEPS = [
    {
      id: "tut_1",
      tag: "Interactive Tutorial",
      stepLabel: "Step 1 of 3",
      title: "Keep Orl\xE9ans Fed!",
      body: "It is April 1429. The city of Orl\xE9ans on the right bank is surrounded, and its Granary food reserves slowly tick down. Deliver 6 supply barges upstream from the staging dock before the Granary hits 0%!",
      realWorld: 'Supply chain managers track "burn rate" (how fast food or supplies are used) so deliveries arrive before reserves run dry.'
    },
    {
      id: "tut_2",
      tag: "Interactive Tutorial",
      stepLabel: "Step 2 of 3",
      title: "Read the Wind-Vane Dial",
      body: "The Loire River flows right-to-left, so sailing upstream to Orl\xE9ans takes wind power! Watch the brass Wind-Vane at the bottom-left: launch barges when it turns green (Tailwind \u2014 East). Hold back during red Headwinds!",
      realWorld: 'Before steam engines, river captains planned departure "sail windows" around wind direction, river currents, and weather forecasts.'
    },
    {
      id: "tut_3",
      tag: "Interactive Tutorial",
      stepLabel: "Step 3 of 3",
      title: "Steer Channels & Send Escorts",
      body: "Pick North, Center, or South before launching\u2014and tap any sailing barge to shift channels around river snags! When a barge nears a fortified Bastille, tap the Bastille (or click Escort Ferry) to send an overland wagon to screen it.",
      realWorld: "Logistics coordinators combine river transport with overland road escorts to protect cargo at narrow chokepoints."
    }
  ];
  var CONTEXT_PROMPTS = {
    bastille_threat: {
      id: "bastille_threat",
      tag: "New Concept: Escort Screening",
      title: "Fortified Bastille Ahead!",
      body: 'Ring-fortified Bastilles along the riverbank fire arrows at passing barges inside their dashed red circles. Tap any Bastille or press "Escort Ferry" to send a covered overland escort wagon that draws their attention for 10 seconds!',
      realWorld: 'Coordinating land and water teams is called "intermodal logistics"\u2014using roads and rivers together to overcome obstacles.'
    },
    fog_bank: {
      id: "fog_bank",
      tag: "New Hazard: Fog Bank",
      title: "Sudden River Fog!",
      body: "A thick Loire fog bank has rolled across the middle channels! Submerged snags and rival patrol boats are now hidden inside the mist. Remember which channels were clear, or buy the Lead-Line Sounder in Upgrades to see through fog.",
      realWorld: "Low visibility is a major maritime risk. Historic pilots memorized safe channel markers and used weighted depth lines to avoid running aground."
    },
    spring_flood: {
      id: "spring_flood",
      tag: "New Hazard: Spring Snowmelt",
      title: "Spring Snowmelt Flood Surge!",
      body: "Warm spring weather melted mountain snow upstream, causing a sudden flood surge! Moored supply crates are breaking loose and drifting downstream. Tap or click floating crates before they wash away to rescue bonus food and coin!",
      realWorld: "Seasonal river floods change water speed and threaten docked cargo. Modern ports use flood barriers and heavy mooring chains to prevent losses."
    },
    contraband_overload: {
      id: "contraband_overload",
      tag: "Risk vs. Reward: Overloading",
      title: "Contraband Grain Overload Active",
      body: "Packing extra grain onto a barge doubles your Coin reward (2\xD7 Coin!) and adds +10% extra food, but the heavier load makes the barge 30% slower\u2014leaving it in archer range longer. Use it only during strong green Tailwinds!",
      realWorld: 'Every cargo ship has a "load line" (Plimsoll line). Overloading increases profit per trip but slows handling and raises safety risks.'
    },
    upgrades_ready: {
      id: "upgrades_ready",
      tag: "Fleet Progression",
      title: "Logistics Workshop Ready!",
      body: "You have earned enough Coin to upgrade your relief fleet! Open the Upgrades menu in the top-right to reinforce oak hulls against arrows, or unlock realistic navigation tools like the Lead-Line Sounder and Signal Flags.",
      realWorld: "Reinvesting earnings into better equipment and navigation instruments makes a supply route safer and more reliable over time."
    }
  };
  var GLOSSARY_ITEMS = [
    {
      term: "Granary Reserves",
      definition: "A city\u2019s stored grain and food supply. In a siege, keeping the granary above 0% is essential for survival."
    },
    {
      term: "Tailwind vs. Headwind",
      definition: "A tailwind blows in the direction you want to sail (East, upstream), boosting speed. A headwind blows against you (West), slowing barges down."
    },
    {
      term: "Ring-Fortified Bastille",
      definition: "A timber-and-stone defensive fort built along a riverbank to block supply convoys with archer fire."
    },
    {
      term: "Overland Escort Ferry",
      definition: "A land convoy traveling the riverbank road to screen or distract a bastille so water barges can slip past safely."
    },
    {
      term: "River Snag & Sandbar",
      definition: "Submerged tree trunks or shallow sand ridges that damage wooden hulls if a barge does not steer into a clear channel."
    },
    {
      term: "Overload & Draft",
      definition: "Piling extra cargo onto a vessel makes it sit deeper in the water (deeper draft), earning double coin at the cost of slower handling."
    },
    {
      term: "Lead-Line Sounder",
      definition: "A weighted rope marked with knots that river pilots dropped overboard to measure water depth and detect hazards in thick fog."
    }
  ];

  // src/ui.ts
  var UIController = class {
    callbacks;
    tutorialIndex = -1;
    modalPausedGame = false;
    lastSnapshot = null;
    // DOM elements
    uiLayer = document.getElementById("ui-layer");
    titleOverlay = document.getElementById("title-overlay");
    bestScoreLine = document.getElementById("best-score-line");
    hudTop = document.getElementById("hud-top");
    hudBottomWrap = document.getElementById("hud-bottom-wrap");
    tutBanner = document.getElementById("tutorial-banner");
    tutStepBadge = document.getElementById("tut-step-badge");
    tutTitle = document.getElementById("tut-title");
    tutBody = document.getElementById("tut-body");
    tutRealWorld = document.getElementById("tut-realworld");
    btnTutSkip = document.getElementById("btn-tut-skip");
    btnTutNext = document.getElementById("btn-tut-next");
    granaryFill = document.getElementById("granary-fill");
    granaryText = document.getElementById("granary-text");
    quotaText = document.getElementById("quota-text");
    coinText = document.getElementById("coin-text");
    weatherPill = document.getElementById("weather-pill");
    weatherIcon = document.getElementById("weather-icon");
    weatherText = document.getElementById("weather-text");
    upgradeDot = document.getElementById("upgrade-dot");
    btnMute = document.getElementById("btn-mute");
    btnPause = document.getElementById("btn-pause");
    windNeedle = document.getElementById("wind-needle");
    windForecastNeedle = document.getElementById("wind-forecast-needle");
    windBadge = document.getElementById("wind-badge");
    windDetail = document.getElementById("wind-detail");
    windForecast = document.getElementById("wind-forecast");
    laneButtons = Array.from(document.querySelectorAll(".lane-btn"));
    btnGrain = document.getElementById("btn-dispatch-grain");
    btnLivestock = document.getElementById("btn-dispatch-livestock");
    btnOverload = document.getElementById("btn-overload");
    overloadCheck = document.getElementById("overload-check");
    btnEscort = document.getElementById("btn-escort");
    escortBtnSub = document.getElementById("escort-btn-sub");
    eduModal = document.getElementById("edu-modal");
    eduTag = document.getElementById("edu-tag");
    eduStep = document.getElementById("edu-step");
    eduTitle = document.getElementById("edu-title");
    eduBody = document.getElementById("edu-body");
    eduRealWorld = document.getElementById("edu-realworld");
    btnEduSkip = document.getElementById("btn-edu-skip");
    btnEduNext = document.getElementById("btn-edu-next");
    upgradeModal = document.getElementById("upgrade-modal");
    upgradeCoinLabel = document.getElementById("upgrade-coin-label");
    upgradeGrid = document.getElementById("upgrade-grid");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryList = document.getElementById("glossary-list");
    endModal = document.getElementById("end-modal");
    endCrest = document.getElementById("end-crest");
    endTitle = document.getElementById("end-title");
    endBody = document.getElementById("end-body");
    endDeliveries = document.getElementById("end-deliveries");
    endCoins = document.getElementById("end-coins");
    endCrates = document.getElementById("end-crates");
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.populateGlossary();
      this.bindEvents();
      this.updateMuteButton();
    }
    bindEvents() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("click");
        this.callbacks.onStartGame(false);
      });
      document.getElementById("btn-play-again").addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("click");
        this.endModal.classList.add("hidden");
        this.uiLayer.classList.remove("modal-open");
        this.callbacks.onPlayAgain();
      });
      this.laneButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          gameAudio.unlockAndStartBgm();
          const lane = Number(btn.dataset.lane ?? "1");
          this.callbacks.onSelectLane(lane);
        });
      });
      this.btnGrain.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        this.callbacks.onDispatchBarge("grain");
      });
      this.btnLivestock.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        this.callbacks.onDispatchBarge("livestock");
      });
      this.btnOverload.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        this.callbacks.onToggleOverload();
      });
      this.btnEscort.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        this.callbacks.onSendEscort();
      });
      document.getElementById("btn-upgrades").addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("click");
        this.openUpgradeModal();
      });
      document.getElementById("btn-close-upgrades").addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeOverlayModals();
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("click");
        this.openGlossaryModal();
      });
      document.getElementById("btn-close-glossary").addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeOverlayModals();
      });
      this.btnMute.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.toggleMute();
        this.updateMuteButton();
      });
      this.btnPause.addEventListener("click", () => {
        gameAudio.playSfx("click");
        if (!this.lastSnapshot) return;
        this.callbacks.onSetPaused(!this.lastSnapshot.paused);
      });
      this.btnTutNext.addEventListener("click", () => {
        gameAudio.playSfx("click");
        if (this.tutorialIndex >= 0 && this.tutorialIndex < TUTORIAL_STEPS.length - 1) {
          this.tutorialIndex += 1;
          this.renderTutorialBanner(TUTORIAL_STEPS[this.tutorialIndex]);
        } else {
          this.tutorialIndex = -1;
          this.tutBanner.classList.add("hidden");
        }
      });
      this.btnTutSkip.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.tutorialIndex = -1;
        this.tutBanner.classList.add("hidden");
      });
      this.btnEduNext.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.eduModal.classList.add("hidden");
        this.uiLayer.classList.remove("modal-open");
        if (this.modalPausedGame) {
          this.modalPausedGame = false;
          this.callbacks.onSetPaused(false);
        }
      });
      this.btnEduSkip.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.eduModal.classList.add("hidden");
        this.uiLayer.classList.remove("modal-open");
        if (this.modalPausedGame) {
          this.modalPausedGame = false;
          this.callbacks.onSetPaused(false);
        }
      });
    }
    setBestRecord(record) {
      if (record.bestScore > 0) {
        this.bestScoreLine.textContent = `Best Relief Score: ${record.bestScore} \u2022 Sieges Lifted: ${record.victories}`;
      } else {
        this.bestScoreLine.textContent = "K-12 Historical Simulation \u2022 Guided Tutorial Included";
      }
    }
    showGameplayChrome() {
      this.titleOverlay.classList.add("hidden");
      this.endModal.classList.add("hidden");
      this.eduModal.classList.add("hidden");
      this.upgradeModal.classList.add("hidden");
      this.glossaryModal.classList.add("hidden");
      this.tutBanner.classList.add("hidden");
      this.uiLayer.classList.remove("modal-open");
      this.tutorialIndex = -1;
      this.modalPausedGame = false;
      this.hudTop.classList.remove("hidden");
      this.hudBottomWrap.classList.remove("hidden");
    }
    startOnboardingTutorial() {
      this.tutorialIndex = 0;
      this.renderTutorialBanner(TUTORIAL_STEPS[0]);
      this.tutBanner.classList.remove("hidden");
    }
    renderTutorialBanner(prompt) {
      this.tutStepBadge.textContent = prompt.stepLabel ?? prompt.tag;
      this.tutTitle.textContent = prompt.title;
      this.tutBody.textContent = prompt.body;
      this.tutRealWorld.textContent = `Real-World Logistics: ${prompt.realWorld}`;
      this.btnTutNext.textContent = this.tutorialIndex < TUTORIAL_STEPS.length - 1 ? "Next \u2192" : "Got It!";
    }
    showContextPrompt(topic) {
      const prompt = CONTEXT_PROMPTS[topic];
      if (!prompt) return;
      if (!this.eduModal.classList.contains("hidden") || !this.endModal.classList.contains("hidden")) {
        return;
      }
      this.tutBanner.classList.add("hidden");
      this.tutorialIndex = -1;
      this.modalPausedGame = true;
      this.callbacks.onSetPaused(true);
      this.uiLayer.classList.add("modal-open");
      this.renderEduPrompt(prompt, false);
    }
    renderEduPrompt(prompt, isTutorial) {
      this.eduTag.textContent = prompt.tag;
      this.eduStep.textContent = prompt.stepLabel ?? "";
      this.eduTitle.textContent = prompt.title;
      this.eduBody.textContent = prompt.body;
      this.eduRealWorld.textContent = prompt.realWorld;
      this.btnEduSkip.classList.toggle("hidden", !isTutorial);
      this.btnEduNext.textContent = "Got It \u2014 Sail On!";
      this.eduModal.classList.remove("hidden");
    }
    openUpgradeModal() {
      this.modalPausedGame = true;
      this.callbacks.onSetPaused(true);
      this.uiLayer.classList.add("modal-open");
      this.renderUpgradeCards();
      this.upgradeModal.classList.remove("hidden");
    }
    openGlossaryModal() {
      this.modalPausedGame = true;
      this.callbacks.onSetPaused(true);
      this.uiLayer.classList.add("modal-open");
      this.glossaryModal.classList.remove("hidden");
    }
    closeOverlayModals() {
      this.upgradeModal.classList.add("hidden");
      this.glossaryModal.classList.add("hidden");
      this.uiLayer.classList.remove("modal-open");
      if (this.modalPausedGame) {
        this.modalPausedGame = false;
        this.callbacks.onSetPaused(false);
      }
    }
    renderUpgradeCards() {
      if (!this.lastSnapshot) return;
      const snap = this.lastSnapshot;
      this.upgradeCoinLabel.textContent = `${snap.coins} Coin`;
      this.upgradeGrid.innerHTML = "";
      for (const cfg of UPGRADE_CONFIGS) {
        const level = snap.upgrades[cfg.id];
        const maxed = level >= cfg.maxLevel;
        const cost = maxed ? 0 : cfg.costs[level];
        const canAfford = !maxed && snap.coins >= cost;
        const card = document.createElement("div");
        card.className = "upgrade-item";
        card.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <h3>${cfg.name}</h3>
            <span class="stat-label">Lv ${level} / ${cfg.maxLevel}</span>
          </div>
          <p class="upgrade-desc">${cfg.description}</p>
          <div class="upgrade-rw" style="margin-top:6px;">Real-World: ${cfg.realWorld}</div>
        </div>
        <div class="upgrade-foot">
          <span class="stat-value" style="font-size:16px;">${maxed ? "MAXED" : `${cost} Coin`}</span>
          <button class="btn-parchment ${canAfford ? "btn-emerald" : ""}" type="button" ${canAfford ? "" : "disabled"}>
            ${maxed ? "Equipped" : "Upgrade"}
          </button>
        </div>
      `;
        const btn = card.querySelector("button");
        btn.addEventListener("click", () => {
          this.callbacks.onBuyUpgrade(cfg.id);
        });
        this.upgradeGrid.appendChild(card);
      }
    }
    populateGlossary() {
      this.glossaryList.innerHTML = "";
      for (const item of GLOSSARY_ITEMS) {
        const el = document.createElement("div");
        el.className = "glossary-entry";
        el.innerHTML = `<strong>${item.term}</strong><p>${item.definition}</p>`;
        this.glossaryList.appendChild(el);
      }
    }
    showEndScreen(data) {
      this.eduModal.classList.add("hidden");
      this.upgradeModal.classList.add("hidden");
      this.glossaryModal.classList.add("hidden");
      this.tutBanner.classList.add("hidden");
      this.uiLayer.classList.add("modal-open");
      if (data.result === "victory") {
        this.endCrest.textContent = "Blockade Broken \u2022 1429";
        this.endCrest.style.background = "#2d6a4f";
        this.endTitle.textContent = "Orl\xE9ans Resupplied!";
        this.endBody.textContent = "Brilliant logistics, Supply Coordinator! By timing Loire tailwinds, steering around river hazards, and screening the bastilles, your convoys filled Orl\xE9ans\u2019 granaries and lifted the siege.";
      } else {
        this.endCrest.textContent = "Granary Depleted";
        this.endCrest.style.background = "#9e2a2b";
        this.endTitle.textContent = "Siege Supply Ran Dry";
        this.endBody.textContent = "Orl\xE9ans ran out of grain reserves before enough convoys arrived. Try launching barges during green East Tailwinds, sending Escort Ferries to screen bastilles, and upgrading Oak Hulls early!";
      }
      this.endDeliveries.textContent = String(data.deliveries);
      this.endCoins.textContent = String(data.totalCoinsEarned);
      this.endCrates.textContent = String(data.cratesRescued);
      this.endModal.classList.remove("hidden");
    }
    updateHud(snap) {
      this.lastSnapshot = snap;
      const pct = Math.round(snap.granary);
      this.granaryText.textContent = `${pct}%`;
      this.granaryFill.style.width = `${pct}%`;
      this.granaryFill.className = "meter-fill" + (pct <= 25 ? " danger" : pct <= 50 ? " warn" : "");
      this.quotaText.textContent = `${snap.deliveries} / ${snap.quota}`;
      this.coinText.textContent = `${snap.coins} Coin`;
      this.weatherPill.className = "parchment-panel weather-pill interactive";
      if (snap.hazard === "fog") {
        this.weatherPill.classList.add("hazard-fog");
        this.weatherIcon.textContent = "\u{1F32B}";
        this.weatherText.textContent = `Fog Bank (${Math.ceil(snap.hazardTimer)}s)`;
      } else if (snap.hazard === "flood") {
        this.weatherPill.classList.add("hazard-flood");
        this.weatherIcon.textContent = "\u{1F30A}";
        this.weatherText.textContent = `Snowmelt Flood (${Math.ceil(snap.hazardTimer)}s)`;
      } else {
        this.weatherIcon.textContent = "\u2600";
        this.weatherText.textContent = "Clear River";
      }
      this.upgradeDot.classList.toggle("hidden", !snap.canAffordAnyUpgrade);
      this.btnPause.textContent = snap.paused ? "\u25B6" : "\u23F8";
      this.windNeedle.setAttribute("transform", `rotate(${Math.round(snap.wind.angleDeg)} 50 50)`);
      this.windForecastNeedle.setAttribute("transform", `rotate(${Math.round(snap.wind.nextAngleDeg)} 50 50)`);
      this.windBadge.className = `wind-status-badge ${snap.wind.category}`;
      this.windBadge.textContent = snap.wind.category === "tailwind" ? "Tailwind \u2014 Sail!" : snap.wind.category === "crosswind" ? "Crosswind \u2014 Steady" : "Headwind \u2014 Hold!";
      this.windDetail.textContent = `${snap.wind.label} (${snap.wind.strength.toFixed(1)}\xD7)`;
      this.windForecast.textContent = `Next shift in ${Math.max(1, Math.ceil(snap.wind.timeToShift))}s`;
      this.laneButtons.forEach((btn) => {
        const lane = Number(btn.dataset.lane ?? "1");
        btn.classList.toggle("active", lane === snap.selectedLane);
      });
      this.btnGrain.disabled = snap.grainCooldown > 0 || snap.paused;
      this.btnLivestock.disabled = snap.livestockCooldown > 0 || snap.coins < 15 || snap.paused;
      this.btnOverload.classList.toggle("active", snap.overloadEnabled);
      this.btnOverload.setAttribute("aria-pressed", String(snap.overloadEnabled));
      this.overloadCheck.textContent = snap.overloadEnabled ? "\u2611" : "\u2610";
      this.btnEscort.disabled = snap.escortCooldown > 0 || snap.paused;
      this.escortBtnSub.textContent = snap.escortCooldown > 0 ? `Recharging (${Math.ceil(snap.escortCooldown)}s)` : "Ready \u2022 Screens Bastille";
      if (!this.upgradeModal.classList.contains("hidden")) {
        this.renderUpgradeCards();
      }
    }
    updateMuteButton() {
      this.btnMute.textContent = gameAudio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
    }
  };

  // src/main.ts
  var DEFAULT_RECORD = {
    bestScore: 0,
    victories: 0,
    bestDeliveries: 0
  };
  async function boot() {
    if (document.fonts?.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 600))
        ]);
      } catch {
      }
    }
    void gameAudio.preload();
    let record = { ...DEFAULT_RECORD };
    try {
      const loaded = await loadState("loire_relief_record_v1", DEFAULT_RECORD);
      if (loaded && typeof loaded === "object") {
        record = {
          bestScore: Number.isFinite(loaded.bestScore) ? loaded.bestScore : 0,
          victories: Number.isFinite(loaded.victories) ? loaded.victories : 0,
          bestDeliveries: Number.isFinite(loaded.bestDeliveries) ? loaded.bestDeliveries : 0
        };
      }
    } catch {
    }
    const scene = new LoireScene();
    const ui = new UIController({
      onStartGame: (skipTutorial = false) => {
        scene.startNewRun();
        ui.showGameplayChrome();
        if (!skipTutorial) {
          ui.startOnboardingTutorial();
        }
      },
      onDispatchBarge: (type) => {
        scene.dispatchBarge(type);
      },
      onSelectLane: (lane) => {
        scene.setSelectedLane(lane);
      },
      onToggleOverload: () => {
        scene.toggleOverload();
      },
      onSendEscort: () => {
        scene.dispatchEscortAuto();
      },
      onBuyUpgrade: (id) => {
        scene.buyUpgrade(id);
      },
      onSetPaused: (paused) => {
        scene.paused = paused;
        scene.emitHud();
      },
      onPlayAgain: () => {
        scene.startNewRun();
        ui.showGameplayChrome();
      }
    });
    ui.setBestRecord(record);
    scene.bus.on("hud-update", (snap) => {
      ui.updateHud(snap);
    });
    scene.bus.on("context-topic", (topic) => {
      ui.showContextPrompt(topic);
    });
    scene.bus.on(
      "game-ended",
      async (data) => {
        record = {
          bestScore: Math.max(record.bestScore, data.score),
          victories: record.victories + (data.result === "victory" ? 1 : 0),
          bestDeliveries: Math.max(record.bestDeliveries, data.deliveries)
        };
        ui.setBestRecord(record);
        ui.showEndScreen(data);
        try {
          await saveState("loire_relief_record_v1", record);
        } catch {
        }
      }
    );
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#d9c59e",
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
    const game = new import_phaser2.default.Game(config);
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          scene.paused = true;
        });
        canvas.addEventListener("webglcontextrestored", () => {
          scene.paused = false;
        });
      }
    });
    window.game = {
      get state() {
        return {
          screen: scene.screen,
          score: scene.score,
          lives: Math.ceil(scene.granary),
          granary: Math.round(scene.granary),
          deliveries: scene.deliveries,
          quota: scene.quota,
          coins: scene.coins,
          hazard: scene.hazard,
          activeBarges: scene.getActiveBargeCount(),
          paused: scene.paused,
          player: scene.getLeadBargePos()
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
        scene.emitHud();
      },
      pause() {
        scene.paused = true;
        scene.emitHud();
      },
      resume() {
        scene.paused = false;
        scene.emitHud();
      },
      startGame(skipTutorial = false) {
        scene.startNewRun();
        ui.showGameplayChrome();
        if (!skipTutorial) {
          ui.startOnboardingTutorial();
        }
      },
      dispatchBarge(type) {
        return scene.dispatchBarge(type);
      },
      triggerHazard(type) {
        scene.triggerHazard(type);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUFKVnJvdS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9zY2VuZXMvTG9pcmVTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy90eXBlcy50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvZWR1Y2F0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IExvaXJlU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Mb2lyZVNjZW5lJztcbmltcG9ydCB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IENhcmdvVHlwZSwgSGF6YXJkVHlwZSwgUGVyc2lzdGVudFJlY29yZCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHR5cGUgeyBDb250ZXh0VG9waWMgfSBmcm9tICcuL2VkdWNhdGlvbic7XG5cbmNvbnN0IERFRkFVTFRfUkVDT1JEOiBQZXJzaXN0ZW50UmVjb3JkID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIHZpY3RvcmllczogMCxcbiAgYmVzdERlbGl2ZXJpZXM6IDAsXG59O1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBidW5kbGVkIE9GTCBmb250cyBiZWZvcmUgcmVuZGVyaW5nIGNhbnZhcyB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cz8ucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIDYwMCkpLFxuICAgICAgXSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBDb250aW51ZSB3aXRoIGZhbGxiYWNrIGZvbnRzXG4gICAgfVxuICB9XG5cbiAgLy8gUHJlbG9hZCBhdWRpbyBidWZmZXJzIGluIGJhY2tncm91bmRcbiAgdm9pZCBnYW1lQXVkaW8ucHJlbG9hZCgpO1xuXG4gIC8vIExvYWQgcGVyc2lzdGVudCBsaWZldGltZSByZWNvcmQgdmlhIFBpbGxvd2ZvcnQgc3RvcmFnZVxuICBsZXQgcmVjb3JkOiBQZXJzaXN0ZW50UmVjb3JkID0geyAuLi5ERUZBVUxUX1JFQ09SRCB9O1xuICB0cnkge1xuICAgIGNvbnN0IGxvYWRlZCA9IGF3YWl0IGxvYWRTdGF0ZTxQZXJzaXN0ZW50UmVjb3JkPignbG9pcmVfcmVsaWVmX3JlY29yZF92MScsIERFRkFVTFRfUkVDT1JEKTtcbiAgICBpZiAobG9hZGVkICYmIHR5cGVvZiBsb2FkZWQgPT09ICdvYmplY3QnKSB7XG4gICAgICByZWNvcmQgPSB7XG4gICAgICAgIGJlc3RTY29yZTogTnVtYmVyLmlzRmluaXRlKGxvYWRlZC5iZXN0U2NvcmUpID8gbG9hZGVkLmJlc3RTY29yZSA6IDAsXG4gICAgICAgIHZpY3RvcmllczogTnVtYmVyLmlzRmluaXRlKGxvYWRlZC52aWN0b3JpZXMpID8gbG9hZGVkLnZpY3RvcmllcyA6IDAsXG4gICAgICAgIGJlc3REZWxpdmVyaWVzOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkLmJlc3REZWxpdmVyaWVzKSA/IGxvYWRlZC5iZXN0RGVsaXZlcmllcyA6IDAsXG4gICAgICB9O1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gTm9uLWZhdGFsIGZhbGxiYWNrXG4gIH1cblxuICBjb25zdCBzY2VuZSA9IG5ldyBMb2lyZVNjZW5lKCk7XG5cbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKHtcbiAgICBvblN0YXJ0R2FtZTogKHNraXBUdXRvcmlhbCA9IGZhbHNlKSA9PiB7XG4gICAgICBzY2VuZS5zdGFydE5ld1J1bigpO1xuICAgICAgdWkuc2hvd0dhbWVwbGF5Q2hyb21lKCk7XG4gICAgICBpZiAoIXNraXBUdXRvcmlhbCkge1xuICAgICAgICB1aS5zdGFydE9uYm9hcmRpbmdUdXRvcmlhbCgpO1xuICAgICAgfVxuICAgIH0sXG4gICAgb25EaXNwYXRjaEJhcmdlOiAodHlwZTogQ2FyZ29UeXBlKSA9PiB7XG4gICAgICBzY2VuZS5kaXNwYXRjaEJhcmdlKHR5cGUpO1xuICAgIH0sXG4gICAgb25TZWxlY3RMYW5lOiAobGFuZTogbnVtYmVyKSA9PiB7XG4gICAgICBzY2VuZS5zZXRTZWxlY3RlZExhbmUobGFuZSk7XG4gICAgfSxcbiAgICBvblRvZ2dsZU92ZXJsb2FkOiAoKSA9PiB7XG4gICAgICBzY2VuZS50b2dnbGVPdmVybG9hZCgpO1xuICAgIH0sXG4gICAgb25TZW5kRXNjb3J0OiAoKSA9PiB7XG4gICAgICBzY2VuZS5kaXNwYXRjaEVzY29ydEF1dG8oKTtcbiAgICB9LFxuICAgIG9uQnV5VXBncmFkZTogKGlkKSA9PiB7XG4gICAgICBzY2VuZS5idXlVcGdyYWRlKGlkKTtcbiAgICB9LFxuICAgIG9uU2V0UGF1c2VkOiAocGF1c2VkKSA9PiB7XG4gICAgICBzY2VuZS5wYXVzZWQgPSBwYXVzZWQ7XG4gICAgICBzY2VuZS5lbWl0SHVkKCk7XG4gICAgfSxcbiAgICBvblBsYXlBZ2FpbjogKCkgPT4ge1xuICAgICAgc2NlbmUuc3RhcnROZXdSdW4oKTtcbiAgICAgIHVpLnNob3dHYW1lcGxheUNocm9tZSgpO1xuICAgIH0sXG4gIH0pO1xuXG4gIHVpLnNldEJlc3RSZWNvcmQocmVjb3JkKTtcblxuICBzY2VuZS5idXMub24oJ2h1ZC11cGRhdGUnLCAoc25hcCkgPT4ge1xuICAgIHVpLnVwZGF0ZUh1ZChzbmFwKTtcbiAgfSk7XG5cbiAgc2NlbmUuYnVzLm9uKCdjb250ZXh0LXRvcGljJywgKHRvcGljOiBDb250ZXh0VG9waWMpID0+IHtcbiAgICB1aS5zaG93Q29udGV4dFByb21wdCh0b3BpYyk7XG4gIH0pO1xuXG4gIHNjZW5lLmJ1cy5vbihcbiAgICAnZ2FtZS1lbmRlZCcsXG4gICAgYXN5bmMgKGRhdGE6IHtcbiAgICAgIHJlc3VsdDogJ3ZpY3RvcnknIHwgJ2dhbWVvdmVyJztcbiAgICAgIHNjb3JlOiBudW1iZXI7XG4gICAgICBkZWxpdmVyaWVzOiBudW1iZXI7XG4gICAgICB0b3RhbENvaW5zRWFybmVkOiBudW1iZXI7XG4gICAgICBjcmF0ZXNSZXNjdWVkOiBudW1iZXI7XG4gICAgfSkgPT4ge1xuICAgICAgcmVjb3JkID0ge1xuICAgICAgICBiZXN0U2NvcmU6IE1hdGgubWF4KHJlY29yZC5iZXN0U2NvcmUsIGRhdGEuc2NvcmUpLFxuICAgICAgICB2aWN0b3JpZXM6IHJlY29yZC52aWN0b3JpZXMgKyAoZGF0YS5yZXN1bHQgPT09ICd2aWN0b3J5JyA/IDEgOiAwKSxcbiAgICAgICAgYmVzdERlbGl2ZXJpZXM6IE1hdGgubWF4KHJlY29yZC5iZXN0RGVsaXZlcmllcywgZGF0YS5kZWxpdmVyaWVzKSxcbiAgICAgIH07XG4gICAgICB1aS5zZXRCZXN0UmVjb3JkKHJlY29yZCk7XG4gICAgICB1aS5zaG93RW5kU2NyZWVuKGRhdGEpO1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgc2F2ZVN0YXRlKCdsb2lyZV9yZWxpZWZfcmVjb3JkX3YxJywgcmVjb3JkKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBJZ25vcmUgc3RvcmFnZSBlcnJvcnMgaW4gc2FuZGJveGVkIHJ1bnNcbiAgICAgIH1cbiAgICB9XG4gICk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2Q5YzU5ZScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW3NjZW5lXSxcbiAgfTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzY2VuZS5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSk7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0cmVzdG9yZWQnLCAoKSA9PiB7XG4gICAgICAgIHNjZW5lLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgZGVidWdnaW5nXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc2NlbmUuc2NyZWVuLFxuICAgICAgICBzY29yZTogc2NlbmUuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBNYXRoLmNlaWwoc2NlbmUuZ3JhbmFyeSksXG4gICAgICAgIGdyYW5hcnk6IE1hdGgucm91bmQoc2NlbmUuZ3JhbmFyeSksXG4gICAgICAgIGRlbGl2ZXJpZXM6IHNjZW5lLmRlbGl2ZXJpZXMsXG4gICAgICAgIHF1b3RhOiBzY2VuZS5xdW90YSxcbiAgICAgICAgY29pbnM6IHNjZW5lLmNvaW5zLFxuICAgICAgICBoYXphcmQ6IHNjZW5lLmhhemFyZCxcbiAgICAgICAgYWN0aXZlQmFyZ2VzOiBzY2VuZS5nZXRBY3RpdmVCYXJnZUNvdW50KCksXG4gICAgICAgIHBhdXNlZDogc2NlbmUucGF1c2VkLFxuICAgICAgICBwbGF5ZXI6IHNjZW5lLmdldExlYWRCYXJnZVBvcygpLFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzY2VuZS5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICB9XG4gICAgICBzY2VuZS5lbWl0SHVkKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNjZW5lLnBhdXNlZCA9IHRydWU7XG4gICAgICBzY2VuZS5lbWl0SHVkKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzY2VuZS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHNjZW5lLmVtaXRIdWQoKTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZShza2lwVHV0b3JpYWwgPSBmYWxzZSkge1xuICAgICAgc2NlbmUuc3RhcnROZXdSdW4oKTtcbiAgICAgIHVpLnNob3dHYW1lcGxheUNocm9tZSgpO1xuICAgICAgaWYgKCFza2lwVHV0b3JpYWwpIHtcbiAgICAgICAgdWkuc3RhcnRPbmJvYXJkaW5nVHV0b3JpYWwoKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIGRpc3BhdGNoQmFyZ2UodHlwZTogQ2FyZ29UeXBlKSB7XG4gICAgICByZXR1cm4gc2NlbmUuZGlzcGF0Y2hCYXJnZSh0eXBlKTtcbiAgICB9LFxuICAgIHRyaWdnZXJIYXphcmQodHlwZTogSGF6YXJkVHlwZSkge1xuICAgICAgc2NlbmUudHJpZ2dlckhhemFyZCh0eXBlKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQkFTVElMTEVTLFxuICBNQVBfSCxcbiAgTUFQX1csXG4gIFJJVkVSX0xBTkVTLFxuICBVUEdSQURFX0NPTkZJR1MsXG4gIHR5cGUgQmFzdGlsbGVDb25maWcsXG4gIHR5cGUgQ2FyZ29UeXBlLFxuICB0eXBlIEdhbWVTY3JlZW4sXG4gIHR5cGUgSGF6YXJkVHlwZSxcbiAgdHlwZSBIdWRTbmFwc2hvdCxcbiAgdHlwZSBQb2ludDJELFxuICB0eXBlIFVwZ3JhZGVTdGF0ZSxcbiAgdHlwZSBXaW5kQ2F0ZWdvcnksXG4gIHR5cGUgV2luZFN0YXRlLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgdHlwZSB7IENvbnRleHRUb3BpYyB9IGZyb20gJy4uL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5cbmludGVyZmFjZSBCYXJnZUVudGl0eSB7XG4gIGlkOiBudW1iZXI7XG4gIHR5cGU6IENhcmdvVHlwZTtcbiAgb3ZlcmxvYWRlZDogYm9vbGVhbjtcbiAgbGFuZTogbnVtYmVyO1xuICB0YXJnZXRMYW5lOiBudW1iZXI7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBocDogbnVtYmVyO1xuICBtYXhIcDogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaHBCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgaHBGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBmbGFzaFRpbWVyOiBudW1iZXI7XG4gIHNuYWdDb29sZG93bjogbnVtYmVyO1xuICBoaXRDb3VudDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQmFzdGlsbGVFbnRpdHkge1xuICBjb25maWc6IEJhc3RpbGxlQ29uZmlnO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmFuZ2VSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHN0YXR1c1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBmaXJlQ29vbGRvd246IG51bWJlcjtcbiAgc2NyZWVuZWRUaW1lcjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRXNjb3J0RW50aXR5IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHRhcmdldEJhc3RpbGxlOiBCYXN0aWxsZUVudGl0eTtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHN0YXJ0WDogbnVtYmVyO1xuICBzdGFydFk6IG51bWJlcjtcbiAgc3RhdGU6ICdyaWRpbmcnIHwgJ3NjcmVlbmluZycgfCAncmV0dXJuaW5nJztcbiAgdGltZXI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNuYWdFbnRpdHkge1xuICBsYW5lOiBudW1iZXI7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgc29uYXJSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xufVxuXG5pbnRlcmZhY2UgUGF0cm9sRW50aXR5IHtcbiAgbGFuZTogbnVtYmVyO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgZGlyOiBudW1iZXI7XG4gIG1pblg6IG51bWJlcjtcbiAgbWF4WDogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgc29uYXJSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBhdHRhY2tDb29sZG93bjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQ3JhdGVFbnRpdHkge1xuICBpZDogbnVtYmVyO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJvYlBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBBcnJvd0VudGl0eSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICB0YXJnZXRJZDogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbn1cblxuaW50ZXJmYWNlIFdhdGVyU3RyZWFrIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIHJlY3Q6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG59XG5cbmludGVyZmFjZSBXaW5kUmliYm9uIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBsaW5lOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xufVxuXG5mdW5jdGlvbiBzYW1wbGVMYW5lWShsYW5lSWR4OiBudW1iZXIsIHg6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IHB0cyA9IFJJVkVSX0xBTkVTW01hdGgubWF4KDAsIE1hdGgubWluKDIsIGxhbmVJZHgpKV07XG4gIGlmICh4IDw9IHB0c1swXS54KSByZXR1cm4gcHRzWzBdLnk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgIGNvbnN0IGEgPSBwdHNbaV07XG4gICAgY29uc3QgYiA9IHB0c1tpICsgMV07XG4gICAgaWYgKHggPD0gYi54KSB7XG4gICAgICBjb25zdCB0ID0gKHggLSBhLngpIC8gTWF0aC5tYXgoMSwgYi54IC0gYS54KTtcbiAgICAgIHJldHVybiBhLnkgKyAoYi55IC0gYS55KSAqIHQ7XG4gICAgfVxuICB9XG4gIHJldHVybiBwdHNbcHRzLmxlbmd0aCAtIDFdLnk7XG59XG5cbmZ1bmN0aW9uIGNsYXNzaWZ5V2luZChhbmdsZURlZzogbnVtYmVyKTogeyBjYXRlZ29yeTogV2luZENhdGVnb3J5OyBsYWJlbDogc3RyaW5nOyBmYWN0b3I6IG51bWJlciB9IHtcbiAgLy8gQW5nbGUgaW4gY29tcGFzcyBkZWdyZWVzOiAwID0gTm9ydGgsIDkwID0gRWFzdCAodXBzdHJlYW0pLCAxODAgPSBTb3V0aCwgMjcwID0gV2VzdCAoZG93bnN0cmVhbSlcbiAgY29uc3QgcmFkID0gKChhbmdsZURlZyAtIDkwKSAqIE1hdGguUEkpIC8gMTgwO1xuICBjb25zdCBlYXN0Q29tcCA9IE1hdGguY29zKHJhZCk7IC8vICsxID0gcHVyZSBFYXN0ICh0YWlsd2luZCksIC0xID0gcHVyZSBXZXN0IChoZWFkd2luZClcbiAgaWYgKGVhc3RDb21wID49IDAuNDUpIHtcbiAgICByZXR1cm4geyBjYXRlZ29yeTogJ3RhaWx3aW5kJywgbGFiZWw6ICdFYXN0IFRhaWx3aW5kJywgZmFjdG9yOiAxLjAgKyBlYXN0Q29tcCAqIDAuNjUgfTtcbiAgfVxuICBpZiAoZWFzdENvbXAgPD0gLTAuMzUpIHtcbiAgICByZXR1cm4geyBjYXRlZ29yeTogJ2hlYWR3aW5kJywgbGFiZWw6ICdXZXN0IEhlYWR3aW5kJywgZmFjdG9yOiBNYXRoLm1heCgwLjIyLCAwLjU1ICsgZWFzdENvbXAgKiAwLjM1KSB9O1xuICB9XG4gIHJldHVybiB7IGNhdGVnb3J5OiAnY3Jvc3N3aW5kJywgbGFiZWw6IGFuZ2xlRGVnIDwgMTgwID8gJ05vcnRoIENyb3Nzd2luZCcgOiAnU291dGggQ3Jvc3N3aW5kJywgZmFjdG9yOiAwLjc4IH07XG59XG5cbmV4cG9ydCBjbGFzcyBMb2lyZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHVibGljIHJlYWRvbmx5IGJ1cyA9IG5ldyBFdmVudEVtaXR0ZXIoKTtcblxuICBwdWJsaWMgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuICBwdWJsaWMgZ3JhbmFyeSA9IDc4O1xuICBwdWJsaWMgZGVsaXZlcmllcyA9IDA7XG4gIHB1YmxpYyBxdW90YSA9IDY7XG4gIHB1YmxpYyBjb2lucyA9IDQwO1xuICBwdWJsaWMgdG90YWxDb2luc0Vhcm5lZCA9IDQwO1xuICBwdWJsaWMgY3JhdGVzUmVzY3VlZCA9IDA7XG4gIHB1YmxpYyBzY29yZSA9IDA7XG5cbiAgcHVibGljIHNlbGVjdGVkTGFuZSA9IDE7XG4gIHB1YmxpYyBvdmVybG9hZEVuYWJsZWQgPSBmYWxzZTtcbiAgcHVibGljIGdyYWluQ29vbGRvd24gPSAwO1xuICBwdWJsaWMgbGl2ZXN0b2NrQ29vbGRvd24gPSAwO1xuICBwdWJsaWMgZXNjb3J0Q29vbGRvd24gPSAwO1xuXG4gIHB1YmxpYyB1cGdyYWRlczogVXBncmFkZVN0YXRlID0ge1xuICAgIGh1bGxMZXZlbDogMCxcbiAgICBzb3VuZGVyTGV2ZWw6IDAsXG4gICAgbW9vcmluZ0xldmVsOiAwLFxuICAgIHNpZ25hbExldmVsOiAwLFxuICB9O1xuXG4gIHB1YmxpYyBoYXphcmQ6IEhhemFyZFR5cGUgPSAnY2xlYXInO1xuICBwdWJsaWMgaGF6YXJkVGltZXIgPSAwO1xuICBwcml2YXRlIG5leHRIYXphcmRDb29sZG93biA9IDE2O1xuICBwcml2YXRlIG5leHRIYXphcmRUeXBlOiAnZm9nJyB8ICdmbG9vZCcgPSAnZm9nJztcbiAgcHJpdmF0ZSBmbG9vZENyYXRlVGltZXIgPSAwO1xuXG4gIHB1YmxpYyB3aW5kOiBXaW5kU3RhdGUgPSB7XG4gICAgYW5nbGVEZWc6IDkwLFxuICAgIHN0cmVuZ3RoOiAxLjM1LFxuICAgIGNhdGVnb3J5OiAndGFpbHdpbmQnLFxuICAgIGxhYmVsOiAnRWFzdCBUYWlsd2luZCcsXG4gICAgbmV4dEFuZ2xlRGVnOiAyNTUsXG4gICAgdGltZVRvU2hpZnQ6IDEyLFxuICB9O1xuXG4gIHByaXZhdGUgc2VlblRvcGljcyA9IG5ldyBTZXQ8Q29udGV4dFRvcGljPigpO1xuICBwcml2YXRlIG5leHRFbnRpdHlJZCA9IDE7XG4gIHByaXZhdGUgaHVkRW1pdEFjY3VtID0gMDtcbiAgcHJpdmF0ZSBlbGFwc2VkVGltZSA9IDA7XG5cbiAgLy8gV29ybGQgZGlzcGxheSBvYmplY3RzXG4gIHByaXZhdGUgbGFuZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGJhcmdlczogQmFyZ2VFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIGJhc3RpbGxlczogQmFzdGlsbGVFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIGVzY29ydHM6IEVzY29ydEVudGl0eVtdID0gW107XG4gIHByaXZhdGUgc25hZ3M6IFNuYWdFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIHBhdHJvbHM6IFBhdHJvbEVudGl0eVtdID0gW107XG4gIHByaXZhdGUgY3JhdGVzOiBDcmF0ZUVudGl0eVtdID0gW107XG4gIHByaXZhdGUgYXJyb3dzOiBBcnJvd0VudGl0eVtdID0gW107XG4gIHByaXZhdGUgd2F0ZXJTdHJlYWtzOiBXYXRlclN0cmVha1tdID0gW107XG4gIHByaXZhdGUgd2luZFJpYmJvbnM6IFdpbmRSaWJib25bXSA9IFtdO1xuICBwcml2YXRlIGZvZ0Nsb3VkczogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2VbXSA9IFtdO1xuICBwcml2YXRlIGZvZ092ZXJsYXlBbHBoYSA9IDA7XG4gIHByaXZhdGUgYXR0cmFjdEJhcmdlczogeyBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTsgbGFuZTogbnVtYmVyOyB4OiBudW1iZXI7IHNwZWVkOiBudW1iZXIgfVtdID0gW107XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdMb2lyZVNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21hcF9sb2lyZScsICdhc3NldHMvYmFja2dyb3VuZHMvbG9pcmVfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmFyZ2VfZ3JhaW4nLCAnYXNzZXRzL3Nwcml0ZXMvYmFyZ2VfZ3JhaW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYXJnZV9saXZlc3RvY2snLCAnYXNzZXRzL3Nwcml0ZXMvYmFyZ2VfbGl2ZXN0b2NrLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZXNjb3J0X2ZlcnJ5JywgJ2Fzc2V0cy9zcHJpdGVzL2VzY29ydF9mZXJyeS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Jhc3RpbGxlJywgJ2Fzc2V0cy9zcHJpdGVzL2Jhc3RpbGxlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc25hZycsICdhc3NldHMvc3ByaXRlcy9zbmFnLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGF0cm9sX2JvYXQnLCAnYXNzZXRzL3Nwcml0ZXMvcGF0cm9sX2JvYXQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdXBwbHlfY3JhdGUnLCAnYXNzZXRzL3Nwcml0ZXMvc3VwcGx5X2NyYXRlLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0SW50ZXJuYWxBcnJheXMoKTtcblxuICAgIC8vIEJhY2tncm91bmQgaWxsdXN0cmF0ZWQgcGFyY2htZW50IG1hcFxuICAgIGNvbnN0IG1hcEltZyA9IHRoaXMuYWRkLmltYWdlKE1BUF9XIC8gMiwgTUFQX0ggLyAyLCAnbWFwX2xvaXJlJykuc2V0RGVwdGgoMCk7XG4gICAgbWFwSW1nLnNldERpc3BsYXlTaXplKE1BUF9XLCBNQVBfSCk7XG5cbiAgICAvLyBDaGFubmVsIGd1aWRlIGdyYXBoaWNzXG4gICAgdGhpcy5sYW5lR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMuZHJhd0NoYW5uZWxHdWlkZXMoKTtcblxuICAgIC8vIERpZWdldGljIG1hcCBsb2NhdGlvbiBsYWJlbHNcbiAgICB0aGlzLmNyZWF0ZU1hcExhYmVsKDI0NSwgNzA1LCAnU1RBR0lORyBXSEFSRicsICcjMmIxYTBjJyk7XG4gICAgdGhpcy5jcmVhdGVNYXBMYWJlbCgxODA1LCA0MjAsICdPUkxcdTAwQzlBTlMgR1JBTkFSWScsICcjN2MyMzI0Jyk7XG5cbiAgICAvLyBBbmltYXRlZCB3YXRlciBjdXJyZW50IHN0cmVha3NcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI2OyBpKyspIHtcbiAgICAgIGNvbnN0IHggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDI0MCwgMTc4MCk7XG4gICAgICBjb25zdCBsYW5lID0gaSAlIDM7XG4gICAgICBjb25zdCB5ID0gc2FtcGxlTGFuZVkobGFuZSwgeCkgKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0xOCwgMTgpO1xuICAgICAgY29uc3QgcmVjdCA9IHRoaXMuYWRkLnJlY3RhbmdsZSh4LCB5LCBQaGFzZXIuTWF0aC5CZXR3ZWVuKDIyLCA0NiksIDMsIDB4ZWZmOGY3LCAwLjM1KS5zZXREZXB0aCgzKTtcbiAgICAgIHRoaXMud2F0ZXJTdHJlYWtzLnB1c2goeyB4LCB5LCBzcGVlZDogUGhhc2VyLk1hdGguQmV0d2VlbigyOCwgNTIpLCByZWN0IH0pO1xuICAgIH1cblxuICAgIC8vIFdpbmQgcmliYm9uc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTQ7IGkrKykge1xuICAgICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMjIwLCAxODIwKTtcbiAgICAgIGNvbnN0IHkgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDIyMCwgODIwKTtcbiAgICAgIGNvbnN0IGxpbmUgPSB0aGlzLmFkZC5yZWN0YW5nbGUoeCwgeSwgNTQsIDIuNSwgMHhmZmY4ZTYsIDAuMzIpLnNldERlcHRoKDE5KTtcbiAgICAgIHRoaXMud2luZFJpYmJvbnMucHVzaCh7XG4gICAgICAgIHgsXG4gICAgICAgIHksXG4gICAgICAgIGxpZmU6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCAyLjIpLFxuICAgICAgICBtYXhMaWZlOiAyLjIsXG4gICAgICAgIGxpbmUsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBDcmVhdGUgU25hZ3MgYWxvbmcgY2hhbm5lbHMgKHN0cmF0ZWdpYyBvYnN0YWNsZXMgdG8gc3RlZXIgYXJvdW5kKVxuICAgIHRoaXMuY3JlYXRlU25hZ3MoKTtcblxuICAgIC8vIENyZWF0ZSBQYXRyb2wgQm9hdHNcbiAgICB0aGlzLmNyZWF0ZVBhdHJvbHMoKTtcblxuICAgIC8vIENyZWF0ZSBSaW5nLUZvcnRpZmllZCBCYXN0aWxsZXNcbiAgICB0aGlzLmNyZWF0ZUJhc3RpbGxlcygpO1xuXG4gICAgLy8gQ3JlYXRlIEZvZyBCYW5rIGNsb3VkcyAoaGlkZGVuIHVudGlsIGZvZyBoYXphcmQgdHJpZ2dlcnMpXG4gICAgdGhpcy5jcmVhdGVGb2dDbG91ZHMoKTtcblxuICAgIC8vIENyZWF0ZSBhbWJpZW50IGJhcmdlcyBmb3IgdGl0bGUgc2NyZWVuIGxpdmUgYmFja2Ryb3BcbiAgICB0aGlzLmNyZWF0ZUF0dHJhY3RCYXJnZXMoKTtcblxuICAgIC8vIENhbWVyYSByZXNwb25zaXZlIGZpdFxuICAgIHRoaXMuZml0Q2FtZXJhKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMuZml0Q2FtZXJhKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIGRlc2t0b3AgYWNjZXNzaWJpbGl0eVxuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLU9ORScsICgpID0+IHRoaXMuc2V0U2VsZWN0ZWRMYW5lKDApKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1UV08nLCAoKSA9PiB0aGlzLnNldFNlbGVjdGVkTGFuZSgxKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tVEhSRUUnLCAoKSA9PiB0aGlzLnNldFNlbGVjdGVkTGFuZSgyKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tRycsICgpID0+IHRoaXMuZGlzcGF0Y2hCYXJnZSgnZ3JhaW4nKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tTCcsICgpID0+IHRoaXMuZGlzcGF0Y2hCYXJnZSgnbGl2ZXN0b2NrJykpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUUnLCAoKSA9PiB0aGlzLmRpc3BhdGNoRXNjb3J0QXV0bygpKTtcblxuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgIHRoaXMuYnVzLmVtaXQoJ3JlYWR5Jyk7XG4gIH1cblxuICBwcml2YXRlIHJlc2V0SW50ZXJuYWxBcnJheXMoKTogdm9pZCB7XG4gICAgdGhpcy5iYXJnZXMgPSBbXTtcbiAgICB0aGlzLmJhc3RpbGxlcyA9IFtdO1xuICAgIHRoaXMuZXNjb3J0cyA9IFtdO1xuICAgIHRoaXMuc25hZ3MgPSBbXTtcbiAgICB0aGlzLnBhdHJvbHMgPSBbXTtcbiAgICB0aGlzLmNyYXRlcyA9IFtdO1xuICAgIHRoaXMuYXJyb3dzID0gW107XG4gICAgdGhpcy53YXRlclN0cmVha3MgPSBbXTtcbiAgICB0aGlzLndpbmRSaWJib25zID0gW107XG4gICAgdGhpcy5mb2dDbG91ZHMgPSBbXTtcbiAgICB0aGlzLmF0dHJhY3RCYXJnZXMgPSBbXTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTWFwTGFiZWwoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKHgsIHksIHRleHQubGVuZ3RoICogMTEgKyAyNiwgMzAsIDB4ZjZlYmQyLCAwLjg4KS5zZXREZXB0aCg0KTtcbiAgICBiZy5zZXRTdHJva2VTdHlsZSgyLCAweDdjNWIzNCk7XG4gICAgdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ01lZGlldmFsU2hhcnAsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDUpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVTbmFncygpOiB2b2lkIHtcbiAgICBjb25zdCBkZWZzID0gW1xuICAgICAgeyBsYW5lOiAxLCB4OiA1ODAgfSxcbiAgICAgIHsgbGFuZTogMCwgeDogODcwIH0sXG4gICAgICB7IGxhbmU6IDIsIHg6IDExODAgfSxcbiAgICAgIHsgbGFuZTogMSwgeDogMTQ3NSB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBkIG9mIGRlZnMpIHtcbiAgICAgIGNvbnN0IHkgPSBzYW1wbGVMYW5lWShkLmxhbmUsIGQueCk7XG4gICAgICBjb25zdCBzb25hclJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoZC54LCB5LCA0MiwgMHhmMGM5NmUsIDApLnNldFN0cm9rZVN0eWxlKDMsIDB4ZjBjOTZlLCAwLjg1KS5zZXREZXB0aCgxOCkuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShkLngsIHksICdzbmFnJykuc2V0U2NhbGUoMC4zMikuc2V0RGVwdGgoNik7XG4gICAgICB0aGlzLnNuYWdzLnB1c2goeyBsYW5lOiBkLmxhbmUsIHg6IGQueCwgeSwgc3ByaXRlLCBzb25hclJpbmcgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQYXRyb2xzKCk6IHZvaWQge1xuICAgIGNvbnN0IGRlZnMgPSBbXG4gICAgICB7IGxhbmU6IDAsIG1pblg6IDEwODAsIG1heFg6IDE1MjAsIHNwZWVkOiA1MiB9LFxuICAgICAgeyBsYW5lOiAyLCBtaW5YOiA3NDAsIG1heFg6IDExMjAsIHNwZWVkOiA0NiB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBkIG9mIGRlZnMpIHtcbiAgICAgIGNvbnN0IHN0YXJ0WCA9IChkLm1pblggKyBkLm1heFgpICogMC41O1xuICAgICAgY29uc3QgeSA9IHNhbXBsZUxhbmVZKGQubGFuZSwgc3RhcnRYKTtcbiAgICAgIGNvbnN0IHNvbmFyUmluZyA9IHRoaXMuYWRkLmNpcmNsZShzdGFydFgsIHksIDQ2LCAweGQ5NDM0NSwgMCkuc2V0U3Ryb2tlU3R5bGUoMywgMHhkOTQzNDUsIDAuOSkuc2V0RGVwdGgoMTgpLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2Uoc3RhcnRYLCB5LCAncGF0cm9sX2JvYXQnKS5zZXRTY2FsZSgwLjM4KS5zZXREZXB0aCg5KTtcbiAgICAgIHRoaXMucGF0cm9scy5wdXNoKHtcbiAgICAgICAgbGFuZTogZC5sYW5lLFxuICAgICAgICB4OiBzdGFydFgsXG4gICAgICAgIHksXG4gICAgICAgIGRpcjogLTEsXG4gICAgICAgIG1pblg6IGQubWluWCxcbiAgICAgICAgbWF4WDogZC5tYXhYLFxuICAgICAgICBzcGVlZDogZC5zcGVlZCxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBzb25hclJpbmcsXG4gICAgICAgIGF0dGFja0Nvb2xkb3duOiAwLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVCYXN0aWxsZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBjZmcgb2YgQkFTVElMTEVTKSB7XG4gICAgICBjb25zdCByYW5nZVJpbmcgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKGNmZy54LCBjZmcueSwgY2ZnLnJhbmdlLCAweDllMmEyYiwgMC4wOClcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4OWUyYTJiLCAwLjU1KVxuICAgICAgICAuc2V0RGVwdGgoNCk7XG5cbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShjZmcueCwgY2ZnLnksICdiYXN0aWxsZScpXG4gICAgICAgIC5zZXRTY2FsZSgwLjU2KVxuICAgICAgICAuc2V0RGVwdGgoMTEpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNvbnN0IGxhYmVsWSA9IGNmZy5iYW5rID09PSAnbm9ydGgnID8gY2ZnLnkgLSA4NCA6IGNmZy55ICsgODQ7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KGNmZy54LCBsYWJlbFksIGNmZy5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ01lZGlldmFsU2hhcnAsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzJiMWEwYycsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2Y2ZWJkMmNjJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMik7XG5cbiAgICAgIGNvbnN0IHN0YXR1c1RleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChjZmcueCwgY2ZnLnkgKyAoY2ZnLmJhbmsgPT09ICdub3J0aCcgPyA3NCA6IC03NCksICdUQVAgRk9SIEVTQ09SVCcsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjZlNScsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzllMmEyYmRkJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMik7XG5cbiAgICAgIGNvbnN0IGVudGl0eTogQmFzdGlsbGVFbnRpdHkgPSB7XG4gICAgICAgIGNvbmZpZzogY2ZnLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIHJhbmdlUmluZyxcbiAgICAgICAgbGFiZWwsXG4gICAgICAgIHN0YXR1c1RleHQsXG4gICAgICAgIGZpcmVDb29sZG93bjogMC42LFxuICAgICAgICBzY3JlZW5lZFRpbWVyOiAwLFxuICAgICAgfTtcblxuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcbiAgICAgICAgdGhpcy5kaXNwYXRjaEVzY29ydFRvKGVudGl0eSk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5iYXN0aWxsZXMucHVzaChlbnRpdHkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRm9nQ2xvdWRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHBvc2l0aW9ucyA9IFtcbiAgICAgIHsgeDogNzYwLCB5OiA1MDAsIHc6IDM0MCwgaDogMTkwIH0sXG4gICAgICB7IHg6IDk2MCwgeTogNTY1LCB3OiAzODAsIGg6IDIxMCB9LFxuICAgICAgeyB4OiAxMTQwLCB5OiA0ODUsIHc6IDM2MCwgaDogMTkwIH0sXG4gICAgICB7IHg6IDEzMjAsIHk6IDU1NSwgdzogMzcwLCBoOiAyMDUgfSxcbiAgICAgIHsgeDogMTA0MCwgeTogNTI1LCB3OiA0NjAsIGg6IDIyMCB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBwIG9mIHBvc2l0aW9ucykge1xuICAgICAgY29uc3QgY2xvdWQgPSB0aGlzLmFkZC5lbGxpcHNlKHAueCwgcC55LCBwLncsIHAuaCwgMHhlOGVjZWMsIDApLnNldERlcHRoKDE2KTtcbiAgICAgIHRoaXMuZm9nQ2xvdWRzLnB1c2goY2xvdWQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQXR0cmFjdEJhcmdlcygpOiB2b2lkIHtcbiAgICBjb25zdCBjb25maWdzID0gW1xuICAgICAgeyBsYW5lOiAwLCB4OiA0NjAsIGtleTogJ2JhcmdlX2dyYWluJywgc3BlZWQ6IDQ4IH0sXG4gICAgICB7IGxhbmU6IDEsIHg6IDk4MCwga2V5OiAnYmFyZ2VfbGl2ZXN0b2NrJywgc3BlZWQ6IDQwIH0sXG4gICAgICB7IGxhbmU6IDIsIHg6IDE0MjAsIGtleTogJ2JhcmdlX2dyYWluJywgc3BlZWQ6IDUyIH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGMgb2YgY29uZmlncykge1xuICAgICAgY29uc3QgeSA9IHNhbXBsZUxhbmVZKGMubGFuZSwgYy54KTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKGMueCwgeSwgYy5rZXkpLnNldFNjYWxlKGMua2V5ID09PSAnYmFyZ2VfZ3JhaW4nID8gMC40NCA6IDAuNDYpLnNldERlcHRoKDgpO1xuICAgICAgdGhpcy5hdHRyYWN0QmFyZ2VzLnB1c2goeyBzcHJpdGUsIGxhbmU6IGMubGFuZSwgeDogYy54LCBzcGVlZDogYy5zcGVlZCB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdDaGFubmVsR3VpZGVzKCk6IHZvaWQge1xuICAgIHRoaXMubGFuZUdyYXBoaWNzLmNsZWFyKCk7XG4gICAgZm9yIChsZXQgbCA9IDA7IGwgPCBSSVZFUl9MQU5FUy5sZW5ndGg7IGwrKykge1xuICAgICAgY29uc3QgcHRzID0gUklWRVJfTEFORVNbbF07XG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gbCA9PT0gdGhpcy5zZWxlY3RlZExhbmUgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICAgIGNvbnN0IGNvbG9yID0gaXNTZWxlY3RlZCA/IDB4ZmZmM2M0IDogMHhkNmVjZTk7XG4gICAgICBjb25zdCBhbHBoYSA9IGlzU2VsZWN0ZWQgPyAwLjcyIDogMC4yODtcbiAgICAgIGNvbnN0IHdpZHRoID0gaXNTZWxlY3RlZCA/IDUgOiAyLjU7XG4gICAgICB0aGlzLmxhbmVHcmFwaGljcy5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgICB0aGlzLmxhbmVHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMubGFuZUdyYXBoaWNzLm1vdmVUbyhwdHNbMF0ueCwgcHRzWzBdLnkpO1xuICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCBwdHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgdGhpcy5sYW5lR3JhcGhpY3MubGluZVRvKHB0c1tpXS54LCBwdHNbaV0ueSk7XG4gICAgICB9XG4gICAgICB0aGlzLmxhbmVHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGZpdENhbWVyYSh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5jYW1lcmFzPy5tYWluIHx8IHdpZHRoIDw9IDAgfHwgaGVpZ2h0IDw9IDApIHJldHVybjtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBsZXQgem9vbTogbnVtYmVyO1xuICAgIGlmICh3aWR0aCA+PSBoZWlnaHQpIHtcbiAgICAgIC8vIExhbmRzY2FwZSAvIGRlc2t0b3A6IGZpbGwgc2NyZWVuIGNsZWFubHksIGtlZXBpbmcgcml2ZXIgJiBiYXN0aWxsZXMgY2VudGVyZWRcbiAgICAgIHpvb20gPSBNYXRoLm1heCh3aWR0aCAvIE1BUF9XLCBoZWlnaHQgLyBNQVBfSCk7XG4gICAgICAvLyBBdm9pZCBvdmVyLWNyb3BwaW5nIGhvcml6b250YWxseSBvbiB2ZXJ5IG5hcnJvdy1oZWlnaHQgbGFuZHNjYXBlXG4gICAgICBjb25zdCBtaW5Ib3Jpem9udGFsWm9vbSA9IHdpZHRoIC8gKE1BUF9XICogMC45Nik7XG4gICAgICB6b29tID0gTWF0aC5taW4oem9vbSwgTWF0aC5tYXgobWluSG9yaXpvbnRhbFpvb20sIGhlaWdodCAvIE1BUF9IKSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFBvcnRyYWl0IHBob25lOiBzaG93IGZ1bGwgcml2ZXIgc3BhbiBob3Jpem9udGFsbHkgd2l0aCBwYXJjaG1lbnQgYmxlZWQgdG9wL2JvdHRvbVxuICAgICAgem9vbSA9IHdpZHRoIC8gKE1BUF9XICogMC45Mik7XG4gICAgfVxuICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgIGNhbS5jZW50ZXJPbihNQVBfVyAvIDIsIE1BUF9IIC8gMiArIDEyKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld1J1bigpOiB2b2lkIHtcbiAgICAvLyBDbGVhciBwcmV2aW91cyBydW4gZW50aXRpZXNcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5iYXJnZXMpIHtcbiAgICAgIGIuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgIGIuaHBCZy5kZXN0cm95KCk7XG4gICAgICBiLmhwRmlsbC5kZXN0cm95KCk7XG4gICAgICBiLmJhZGdlVGV4dC5kZXN0cm95KCk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVzY29ydHMpIGUuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jcmF0ZXMpIHtcbiAgICAgIGMuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgIGMucmluZy5kZXN0cm95KCk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgYSBvZiB0aGlzLmFycm93cykgYS5nZnguZGVzdHJveSgpO1xuICAgIGZvciAoY29uc3QgYWIgb2YgdGhpcy5hdHRyYWN0QmFyZ2VzKSBhYi5zcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICB0aGlzLmJhcmdlcyA9IFtdO1xuICAgIHRoaXMuZXNjb3J0cyA9IFtdO1xuICAgIHRoaXMuY3JhdGVzID0gW107XG4gICAgdGhpcy5hcnJvd3MgPSBbXTtcblxuICAgIGZvciAoY29uc3QgYnN0IG9mIHRoaXMuYmFzdGlsbGVzKSB7XG4gICAgICBic3Quc2NyZWVuZWRUaW1lciA9IDA7XG4gICAgICBic3QuZmlyZUNvb2xkb3duID0gMC42O1xuICAgICAgdGhpcy51cGRhdGVCYXN0aWxsZVZpc3VhbChic3QpO1xuICAgIH1cblxuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5ncmFuYXJ5ID0gNzg7XG4gICAgdGhpcy5kZWxpdmVyaWVzID0gMDtcbiAgICB0aGlzLnF1b3RhID0gNjtcbiAgICB0aGlzLmNvaW5zID0gNDA7XG4gICAgdGhpcy50b3RhbENvaW5zRWFybmVkID0gNDA7XG4gICAgdGhpcy5jcmF0ZXNSZXNjdWVkID0gMDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLnNlbGVjdGVkTGFuZSA9IDE7XG4gICAgdGhpcy5vdmVybG9hZEVuYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmdyYWluQ29vbGRvd24gPSAwO1xuICAgIHRoaXMubGl2ZXN0b2NrQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuZXNjb3J0Q29vbGRvd24gPSAwO1xuICAgIHRoaXMudXBncmFkZXMgPSB7XG4gICAgICBodWxsTGV2ZWw6IDAsXG4gICAgICBzb3VuZGVyTGV2ZWw6IDAsXG4gICAgICBtb29yaW5nTGV2ZWw6IDAsXG4gICAgICBzaWduYWxMZXZlbDogMCxcbiAgICB9O1xuXG4gICAgdGhpcy5oYXphcmQgPSAnY2xlYXInO1xuICAgIHRoaXMuaGF6YXJkVGltZXIgPSAwO1xuICAgIHRoaXMubmV4dEhhemFyZENvb2xkb3duID0gMTc7XG4gICAgdGhpcy5uZXh0SGF6YXJkVHlwZSA9ICdmb2cnO1xuICAgIHRoaXMuZm9nT3ZlcmxheUFscGhhID0gMDtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5mb2dDbG91ZHMpIGMuc2V0QWxwaGEoMCk7XG5cbiAgICAvLyBTdGFydCB3aXRoIGEgZmF2b3JhYmxlIEVhc3QgVGFpbHdpbmQgc28gdGhlIHBsYXllcidzIGZpcnN0IGRpc3BhdGNoIGZlZWxzIGdyZWF0IVxuICAgIHRoaXMud2luZCA9IHtcbiAgICAgIGFuZ2xlRGVnOiA5MCxcbiAgICAgIHN0cmVuZ3RoOiAxLjQsXG4gICAgICBjYXRlZ29yeTogJ3RhaWx3aW5kJyxcbiAgICAgIGxhYmVsOiAnRWFzdCBUYWlsd2luZCcsXG4gICAgICBuZXh0QW5nbGVEZWc6IDI1NSxcbiAgICAgIHRpbWVUb1NoaWZ0OiAxMyxcbiAgICB9O1xuXG4gICAgdGhpcy5kcmF3Q2hhbm5lbEd1aWRlcygpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHVibGljIHNldFNlbGVjdGVkTGFuZShsYW5lOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkTGFuZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDIsIGxhbmUpKTtcbiAgICB0aGlzLmRyYXdDaGFubmVsR3VpZGVzKCk7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlT3ZlcmxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5vdmVybG9hZEVuYWJsZWQgPSAhdGhpcy5vdmVybG9hZEVuYWJsZWQ7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNTUgfSk7XG4gICAgaWYgKHRoaXMub3ZlcmxvYWRFbmFibGVkKSB7XG4gICAgICB0aGlzLnRyaWdnZXJDb250ZXh0VG9waWMoJ2NvbnRyYWJhbmRfb3ZlcmxvYWQnKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hCYXJnZSh0eXBlOiBDYXJnb1R5cGUpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0eXBlID09PSAnZ3JhaW4nICYmIHRoaXMuZ3JhaW5Db29sZG93biA+IDApIHJldHVybiBmYWxzZTtcbiAgICBpZiAodHlwZSA9PT0gJ2xpdmVzdG9jaycgJiYgKHRoaXMubGl2ZXN0b2NrQ29vbGRvd24gPiAwIHx8IHRoaXMuY29pbnMgPCAxNSkpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh0eXBlID09PSAnbGl2ZXN0b2NrJykge1xuICAgICAgdGhpcy5jb2lucyAtPSAxNTtcbiAgICAgIHRoaXMubGl2ZXN0b2NrQ29vbGRvd24gPSA1LjU7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZ3JhaW5Db29sZG93biA9IDMuMjtcbiAgICB9XG5cbiAgICBjb25zdCBzdGFydFggPSAyNTU7XG4gICAgY29uc3Qgc3RhcnRZID0gc2FtcGxlTGFuZVkodGhpcy5zZWxlY3RlZExhbmUsIHN0YXJ0WCk7XG4gICAgY29uc3QgYmFzZUhwID0gdHlwZSA9PT0gJ2xpdmVzdG9jaycgPyA1IDogNDtcbiAgICBjb25zdCBtYXhIcCA9IGJhc2VIcCArIHRoaXMudXBncmFkZXMuaHVsbExldmVsICogMjtcbiAgICBjb25zdCBrZXkgPSB0eXBlID09PSAnZ3JhaW4nID8gJ2JhcmdlX2dyYWluJyA6ICdiYXJnZV9saXZlc3RvY2snO1xuXG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShzdGFydFgsIHN0YXJ0WSwga2V5KVxuICAgICAgLnNldFNjYWxlKHR5cGUgPT09ICdncmFpbicgPyAwLjQ2IDogMC40OClcbiAgICAgIC5zZXREZXB0aCgxMClcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBpZiAodGhpcy5vdmVybG9hZEVuYWJsZWQpIHtcbiAgICAgIHNwcml0ZS5zZXRUaW50KDB4ZmZlN2E4KTtcbiAgICB9XG5cbiAgICBjb25zdCBocEJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKHN0YXJ0WCwgc3RhcnRZIC0gNDAsIDU2LCA4LCAweDJiMWEwYywgMC44NSkuc2V0RGVwdGgoMTQpO1xuICAgIGNvbnN0IGhwRmlsbCA9IHRoaXMuYWRkLnJlY3RhbmdsZShzdGFydFggLSAyNywgc3RhcnRZIC0gNDAsIDU0LCA2LCAweDRmYjM3YywgMSkuc2V0T3JpZ2luKDAsIDAuNSkuc2V0RGVwdGgoMTUpO1xuXG4gICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHN0YXJ0WCwgc3RhcnRZIC0gNTIsIHRoaXMub3ZlcmxvYWRFbmFibGVkID8gJzJcdTAwRDcgT1ZFUkxPQUQnIDogJ1RBUCBUTyBTVEVFUicsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogdGhpcy5vdmVybG9hZEVuYWJsZWQgPyAnI2ZmZjRkMicgOiAnI2Y0ZTdjYicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogdGhpcy5vdmVybG9hZEVuYWJsZWQgPyAnIzljNjYxNWRkJyA6ICcjMjY0YjdhYmInLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgxNSk7XG5cbiAgICBjb25zdCBiYXJnZTogQmFyZ2VFbnRpdHkgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0RW50aXR5SWQrKyxcbiAgICAgIHR5cGUsXG4gICAgICBvdmVybG9hZGVkOiB0aGlzLm92ZXJsb2FkRW5hYmxlZCxcbiAgICAgIGxhbmU6IHRoaXMuc2VsZWN0ZWRMYW5lLFxuICAgICAgdGFyZ2V0TGFuZTogdGhpcy5zZWxlY3RlZExhbmUsXG4gICAgICB4OiBzdGFydFgsXG4gICAgICB5OiBzdGFydFksXG4gICAgICBocDogbWF4SHAsXG4gICAgICBtYXhIcCxcbiAgICAgIHNwcml0ZSxcbiAgICAgIGhwQmcsXG4gICAgICBocEZpbGwsXG4gICAgICBiYWRnZVRleHQsXG4gICAgICBmbGFzaFRpbWVyOiAwLFxuICAgICAgc25hZ0Nvb2xkb3duOiAwLFxuICAgICAgaGl0Q291bnQ6IDAsXG4gICAgfTtcblxuICAgIC8vIFRhcC9jbGljayBhbnkgYmFyZ2UgdG8gc2hpZnQgaXQgdG8gdGhlIG5leHQgY2hhbm5lbCBhcm91bmQgc25hZ3MgJiBwYXRyb2xzIVxuICAgIHNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgICAgYmFyZ2UudGFyZ2V0TGFuZSA9IChiYXJnZS50YXJnZXRMYW5lICsgMSkgJSAzO1xuICAgICAgYmFyZ2UubGFuZSA9IGJhcmdlLnRhcmdldExhbmU7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snLCB7IHZvbHVtZTogMC41IH0pO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0VGV4dChcbiAgICAgICAgYmFyZ2UueCxcbiAgICAgICAgYmFyZ2UueSAtIDQ4LFxuICAgICAgICBiYXJnZS50YXJnZXRMYW5lID09PSAwID8gJ05vcnRoIENoYW5uZWwnIDogYmFyZ2UudGFyZ2V0TGFuZSA9PT0gMSA/ICdDZW50ZXIgQ2hhbm5lbCcgOiAnU291dGggQ2hhbm5lbCcsXG4gICAgICAgICcjZmZmNmUwJ1xuICAgICAgKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYmFyZ2VzLnB1c2goYmFyZ2UpO1xuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdkaXNwYXRjaCcsIHsgdm9sdW1lOiAwLjcyIH0pO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGdldEVzY29ydE1heENvb2xkb3duKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMudXBncmFkZXMuc2lnbmFsTGV2ZWwgPiAwID8gNy41IDogMTEuNTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaEVzY29ydEF1dG8oKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5lc2NvcnRDb29sZG93biA+IDApIHJldHVybiBmYWxzZTtcbiAgICAvLyBDaG9vc2UgdGhlIHVuc2NyZWVuZWQgYmFzdGlsbGUgY2xvc2VzdCB0byB0aGUgbGVhZGluZyBiYXJnZSwgb3IgdGhlIGZpcnN0IHVuc2NyZWVuZWQgYmFzdGlsbGVcbiAgICBsZXQgYmVzdDogQmFzdGlsbGVFbnRpdHkgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSBJbmZpbml0eTtcbiAgICBjb25zdCBsZWFkQmFyZ2UgPSB0aGlzLmJhcmdlcy5yZWR1Y2U8QmFyZ2VFbnRpdHkgfCBudWxsPigoYWNjLCBiKSA9PiAoIWFjYyB8fCBiLnggPiBhY2MueCA/IGIgOiBhY2MpLCBudWxsKTtcbiAgICBmb3IgKGNvbnN0IGJzdCBvZiB0aGlzLmJhc3RpbGxlcykge1xuICAgICAgaWYgKGJzdC5zY3JlZW5lZFRpbWVyID4gMSkgY29udGludWU7XG4gICAgICBjb25zdCBkaXN0ID0gbGVhZEJhcmdlID8gTWF0aC5hYnMoYnN0LmNvbmZpZy54IC0gbGVhZEJhcmdlLngpIDogYnN0LmNvbmZpZy54O1xuICAgICAgaWYgKGRpc3QgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGRpc3Q7XG4gICAgICAgIGJlc3QgPSBic3Q7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghYmVzdCkgYmVzdCA9IHRoaXMuYmFzdGlsbGVzWzBdO1xuICAgIHJldHVybiB0aGlzLmRpc3BhdGNoRXNjb3J0VG8oYmVzdCk7XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hFc2NvcnRUbyhiYXN0aWxsZTogQmFzdGlsbGVFbnRpdHkpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmVzY29ydENvb2xkb3duID4gMCkge1xuICAgICAgdGhpcy5zcGF3bkZsb2F0VGV4dChiYXN0aWxsZS5jb25maWcueCwgYmFzdGlsbGUuY29uZmlnLnkgLSA0MCwgJ0VzY29ydCBSZWNoYXJnaW5nJywgJyNmZmQ2YTUnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmVzY29ydENvb2xkb3duID0gdGhpcy5nZXRFc2NvcnRNYXhDb29sZG93bigpO1xuICAgIGNvbnN0IHN0YXJ0ID0gYmFzdGlsbGUuY29uZmlnLnJvYWRTdGFydDtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShzdGFydC54LCBzdGFydC55LCAnZXNjb3J0X2ZlcnJ5Jykuc2V0U2NhbGUoMC40NSkuc2V0RGVwdGgoMTMpO1xuXG4gICAgdGhpcy5lc2NvcnRzLnB1c2goe1xuICAgICAgc3ByaXRlLFxuICAgICAgdGFyZ2V0QmFzdGlsbGU6IGJhc3RpbGxlLFxuICAgICAgeDogc3RhcnQueCxcbiAgICAgIHk6IHN0YXJ0LnksXG4gICAgICBzdGFydFg6IHN0YXJ0LngsXG4gICAgICBzdGFydFk6IHN0YXJ0LnksXG4gICAgICBzdGF0ZTogJ3JpZGluZycsXG4gICAgICB0aW1lcjogMCxcbiAgICB9KTtcblxuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdlc2NvcnQnLCB7IHZvbHVtZTogMC43MiB9KTtcbiAgICB0aGlzLnNwYXduRmxvYXRUZXh0KHN0YXJ0LnggKyA4MCwgc3RhcnQueSAtIDMwLCBgRXNjb3J0IHRvICR7YmFzdGlsbGUuY29uZmlnLm5hbWV9IWAsICcjZGNlZWZmJyk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgYnV5VXBncmFkZShpZDoga2V5b2YgVXBncmFkZVN0YXRlKTogYm9vbGVhbiB7XG4gICAgY29uc3QgY2ZnID0gVVBHUkFERV9DT05GSUdTLmZpbmQoKHUpID0+IHUuaWQgPT09IGlkKTtcbiAgICBpZiAoIWNmZykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGN1cnJlbnQgPSB0aGlzLnVwZ3JhZGVzW2lkXTtcbiAgICBpZiAoY3VycmVudCA+PSBjZmcubWF4TGV2ZWwpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gY2ZnLmNvc3RzW2N1cnJlbnRdO1xuICAgIGlmICh0aGlzLmNvaW5zIDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5jb2lucyAtPSBjb3N0O1xuICAgIHRoaXMudXBncmFkZXNbaWRdID0gY3VycmVudCArIDE7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3VwZ3JhZGUnLCB7IHZvbHVtZTogMC44IH0pO1xuICAgIHRoaXMuc3Bhd25GbG9hdFRleHQoTUFQX1cgLyAyLCAyNjAsIGBVbmxvY2tlZDogJHtjZmcubmFtZX0hYCwgJyNmZmUzOGMnKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VySGF6YXJkKHR5cGU6IEhhemFyZFR5cGUpOiB2b2lkIHtcbiAgICB0aGlzLmhhemFyZCA9IHR5cGU7XG4gICAgaWYgKHR5cGUgPT09ICdmb2cnKSB7XG4gICAgICB0aGlzLmhhemFyZFRpbWVyID0gMTY7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnYWxlcnQnLCB7IHZvbHVtZTogMC43IH0pO1xuICAgICAgdGhpcy50cmlnZ2VyQ29udGV4dFRvcGljKCdmb2dfYmFuaycpO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ2Zsb29kJykge1xuICAgICAgdGhpcy5oYXphcmRUaW1lciA9IDE2O1xuICAgICAgdGhpcy5mbG9vZENyYXRlVGltZXIgPSAwLjQ7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnYWxlcnQnLCB7IHZvbHVtZTogMC43NSB9KTtcbiAgICAgIHRoaXMudHJpZ2dlckNvbnRleHRUb3BpYygnc3ByaW5nX2Zsb29kJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaGF6YXJkVGltZXIgPSAwO1xuICAgIH1cbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckNvbnRleHRUb3BpYyh0b3BpYzogQ29udGV4dFRvcGljKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2VlblRvcGljcy5oYXModG9waWMpKSByZXR1cm47XG4gICAgdGhpcy5zZWVuVG9waWNzLmFkZCh0b3BpYyk7XG4gICAgdGhpcy5idXMuZW1pdCgnY29udGV4dC10b3BpYycsIHRvcGljKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKGR0IDw9IDApIHJldHVybjtcbiAgICB0aGlzLmVsYXBzZWRUaW1lICs9IGR0O1xuXG4gICAgLy8gQW1iaWVudCB3YXRlciAmIHdpbmQgdmlzdWFscyBhbHdheXMgYW5pbWF0ZSB3aGVuIG5vdCBwYXVzZWRcbiAgICBpZiAoIXRoaXMucGF1c2VkKSB7XG4gICAgICB0aGlzLnVwZGF0ZVdhdGVyQW5kV2luZFZpc3VhbHMoZHQpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgZm9yIChjb25zdCBhYiBvZiB0aGlzLmF0dHJhY3RCYXJnZXMpIHtcbiAgICAgICAgYWIuc3ByaXRlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIGFiLnggKz0gYWIuc3BlZWQgKiBkdDtcbiAgICAgICAgaWYgKGFiLnggPiAxNzkwKSBhYi54ID0gMjUwO1xuICAgICAgICBhYi5zcHJpdGUuc2V0UG9zaXRpb24oYWIueCwgc2FtcGxlTGFuZVkoYWIubGFuZSwgYWIueCkpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG5cbiAgICAvLyBDb29sZG93bnNcbiAgICB0aGlzLmdyYWluQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmdyYWluQ29vbGRvd24gLSBkdCk7XG4gICAgdGhpcy5saXZlc3RvY2tDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMubGl2ZXN0b2NrQ29vbGRvd24gLSBkdCk7XG4gICAgdGhpcy5lc2NvcnRDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuZXNjb3J0Q29vbGRvd24gLSBkdCk7XG5cbiAgICAvLyBHcmFuYXJ5IGJ1cm4gcmF0ZSAofjEuODUlIHBlciBzZWNvbmQgXHUyMDE0IHVyZ2VudCB5ZXQgZmFpciBmb3IgSy0xMiBzdHJhdGVnaWMgcGFjaW5nKVxuICAgIHRoaXMuZ3JhbmFyeSA9IE1hdGgubWF4KDAsIHRoaXMuZ3JhbmFyeSAtIDEuODUgKiBkdCk7XG4gICAgaWYgKHRoaXMuZ3JhbmFyeSA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoJ2dhbWVvdmVyJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gV2luZCBzaGlmdHNcbiAgICB0aGlzLnVwZGF0ZVdpbmQoZHQpO1xuXG4gICAgLy8gSGF6YXJkcyAoRm9nIEJhbmsgJiBTcHJpbmcgU25vd21lbHQgRmxvb2QpXG4gICAgdGhpcy51cGRhdGVIYXphcmRzKGR0KTtcblxuICAgIC8vIFBhdHJvbCBib2F0c1xuICAgIHRoaXMudXBkYXRlUGF0cm9scyhkdCk7XG5cbiAgICAvLyBPdmVybGFuZCBFc2NvcnQgRmVycmllc1xuICAgIHRoaXMudXBkYXRlRXNjb3J0cyhkdCk7XG5cbiAgICAvLyBCYXN0aWxsZXMgJiBBcnJvd3NcbiAgICB0aGlzLnVwZGF0ZUJhc3RpbGxlcyhkdCk7XG4gICAgdGhpcy51cGRhdGVBcnJvd3MoZHQpO1xuXG4gICAgLy8gRmxvb2QgU3VwcGx5IENyYXRlc1xuICAgIHRoaXMudXBkYXRlQ3JhdGVzKGR0KTtcblxuICAgIC8vIEJhcmdlc1xuICAgIHRoaXMudXBkYXRlQmFyZ2VzKGR0KTtcblxuICAgIC8vIEVtaXQgSFVEIGF0IH4xMiBIeiB0byBrZWVwIERPTSBjcmlzcCBhbmQgbGlnaHR3ZWlnaHRcbiAgICB0aGlzLmh1ZEVtaXRBY2N1bSArPSBkdDtcbiAgICBpZiAodGhpcy5odWRFbWl0QWNjdW0gPj0gMC4wODUpIHtcbiAgICAgIHRoaXMuaHVkRW1pdEFjY3VtID0gMDtcbiAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlV2F0ZXJBbmRXaW5kVmlzdWFscyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZmxvb2RNdWx0ID0gdGhpcy5oYXphcmQgPT09ICdmbG9vZCcgPyAyLjQgOiAxLjA7XG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMud2F0ZXJTdHJlYWtzKSB7XG4gICAgICBzLnggLT0gcy5zcGVlZCAqIGZsb29kTXVsdCAqIGR0O1xuICAgICAgaWYgKHMueCA8IDIzMCkge1xuICAgICAgICBzLnggPSAxNzk1O1xuICAgICAgICBzLnkgPSBzYW1wbGVMYW5lWShQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIDIpLCBzLngpICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMjAsIDIwKTtcbiAgICAgIH1cbiAgICAgIHMucmVjdC5zZXRQb3NpdGlvbihzLngsIHMueSk7XG4gICAgICBzLnJlY3Quc2V0RmlsbFN0eWxlKHRoaXMuaGF6YXJkID09PSAnZmxvb2QnID8gMHhkOWYzZmYgOiAweGVmZjhmNywgdGhpcy5oYXphcmQgPT09ICdmbG9vZCcgPyAwLjU1IDogMC4zNCk7XG4gICAgfVxuXG4gICAgY29uc3QgcmFkID0gKCh0aGlzLndpbmQuYW5nbGVEZWcgLSA5MCkgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICBjb25zdCB3eCA9IE1hdGguY29zKHJhZCkgKiAxNDAgKiB0aGlzLndpbmQuc3RyZW5ndGg7XG4gICAgY29uc3Qgd3kgPSBNYXRoLnNpbihyYWQpICogMTQwICogdGhpcy53aW5kLnN0cmVuZ3RoO1xuICAgIGZvciAoY29uc3QgciBvZiB0aGlzLndpbmRSaWJib25zKSB7XG4gICAgICByLmxpZmUgKz0gZHQ7XG4gICAgICByLnggKz0gd3ggKiBkdDtcbiAgICAgIHIueSArPSB3eSAqIGR0O1xuICAgICAgaWYgKHIubGlmZSA+PSByLm1heExpZmUgfHwgci54IDwgMTUwIHx8IHIueCA+IDE5MDAgfHwgci55IDwgMTUwIHx8IHIueSA+IDg4MCkge1xuICAgICAgICByLmxpZmUgPSAwO1xuICAgICAgICByLnggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDI0MCwgMTgwMCk7XG4gICAgICAgIHIueSA9IFBoYXNlci5NYXRoLkJldHdlZW4oMjIwLCA4MjApO1xuICAgICAgfVxuICAgICAgY29uc3QgYWxwaGEgPSBNYXRoLnNpbigoci5saWZlIC8gci5tYXhMaWZlKSAqIE1hdGguUEkpICogMC4zNTtcbiAgICAgIHIubGluZS5zZXRQb3NpdGlvbihyLngsIHIueSkuc2V0Um90YXRpb24ocmFkKS5zZXRBbHBoYShhbHBoYSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXaW5kKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLndpbmQudGltZVRvU2hpZnQgLT0gZHQ7XG4gICAgaWYgKHRoaXMud2luZC50aW1lVG9TaGlmdCA8PSAwKSB7XG4gICAgICBjb25zdCBuZXh0QW5nbGUgPSB0aGlzLndpbmQubmV4dEFuZ2xlRGVnO1xuICAgICAgY29uc3QgY2xzID0gY2xhc3NpZnlXaW5kKG5leHRBbmdsZSk7XG4gICAgICAvLyBQaWNrIHRoZSBmb2xsb3dpbmcgc2hpZnQ6IGFsdGVybmF0ZSBmYXZvcmFibHkgc28gcGxheWVycyBhbHdheXMgZ2V0IGdvb2Qgc2FpbCB3aW5kb3dzXG4gICAgICBjb25zdCBmYXZvcmFibGVQb29sID0gWzcwLCA4NSwgOTAsIDEwMCwgMTEyXTtcbiAgICAgIGNvbnN0IGNoYWxsZW5naW5nUG9vbCA9IFsxNSwgMTY1LCAyMjUsIDI2MCwgMjg1LCAzNDBdO1xuICAgICAgY29uc3QgcGlja0Zhdm9yYWJsZSA9IGNscy5jYXRlZ29yeSAhPT0gJ3RhaWx3aW5kJyB8fCBNYXRoLnJhbmRvbSgpIDwgMC40NTtcbiAgICAgIGNvbnN0IHBvb2wgPSBwaWNrRmF2b3JhYmxlID8gZmF2b3JhYmxlUG9vbCA6IGNoYWxsZW5naW5nUG9vbDtcbiAgICAgIGNvbnN0IHVwY29taW5nID0gcG9vbFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwb29sLmxlbmd0aCldO1xuXG4gICAgICB0aGlzLndpbmQgPSB7XG4gICAgICAgIGFuZ2xlRGVnOiBuZXh0QW5nbGUsXG4gICAgICAgIHN0cmVuZ3RoOiBOdW1iZXIoUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuOTUsIDEuNSkudG9GaXhlZCgyKSksXG4gICAgICAgIGNhdGVnb3J5OiBjbHMuY2F0ZWdvcnksXG4gICAgICAgIGxhYmVsOiBjbHMubGFiZWwsXG4gICAgICAgIG5leHRBbmdsZURlZzogdXBjb21pbmcsXG4gICAgICAgIHRpbWVUb1NoaWZ0OiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDEwLCAxNCksXG4gICAgICB9O1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3dpbmQnLCB7IHZvbHVtZTogMC41NSB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUhhemFyZHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLmhhemFyZCA9PT0gJ2NsZWFyJykge1xuICAgICAgdGhpcy5uZXh0SGF6YXJkQ29vbGRvd24gLT0gZHQ7XG4gICAgICBpZiAodGhpcy5uZXh0SGF6YXJkQ29vbGRvd24gPD0gMCkge1xuICAgICAgICB0aGlzLnRyaWdnZXJIYXphcmQodGhpcy5uZXh0SGF6YXJkVHlwZSk7XG4gICAgICAgIHRoaXMubmV4dEhhemFyZFR5cGUgPSB0aGlzLm5leHRIYXphcmRUeXBlID09PSAnZm9nJyA/ICdmbG9vZCcgOiAnZm9nJztcbiAgICAgICAgdGhpcy5uZXh0SGF6YXJkQ29vbGRvd24gPSAxOTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5oYXphcmRUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmhhemFyZCA9PT0gJ2Zsb29kJykge1xuICAgICAgICB0aGlzLmZsb29kQ3JhdGVUaW1lciAtPSBkdDtcbiAgICAgICAgaWYgKHRoaXMuZmxvb2RDcmF0ZVRpbWVyIDw9IDAgJiYgdGhpcy5jcmF0ZXMubGVuZ3RoIDwgMykge1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9vZENyYXRlKCk7XG4gICAgICAgICAgdGhpcy5mbG9vZENyYXRlVGltZXIgPSA0LjI7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmhhemFyZFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5oYXphcmQgPSAnY2xlYXInO1xuICAgICAgICB0aGlzLmhhemFyZFRpbWVyID0gMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTbW9vdGggZm9nIGNsb3VkIGZhZGUgJiB2aXNpYmlsaXR5IG9ic2N1cmluZ1xuICAgIGNvbnN0IHRhcmdldEFscGhhID0gdGhpcy5oYXphcmQgPT09ICdmb2cnID8gMC44NiA6IDA7XG4gICAgdGhpcy5mb2dPdmVybGF5QWxwaGEgKz0gKHRhcmdldEFscGhhIC0gdGhpcy5mb2dPdmVybGF5QWxwaGEpICogTWF0aC5taW4oMSwgZHQgKiAyLjUpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5mb2dDbG91ZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmZvZ0Nsb3Vkc1tpXTtcbiAgICAgIGMuc2V0QWxwaGEodGhpcy5mb2dPdmVybGF5QWxwaGEpO1xuICAgICAgaWYgKHRoaXMuZm9nT3ZlcmxheUFscGhhID4gMC4wMikge1xuICAgICAgICBjLnggKz0gTWF0aC5zaW4odGhpcy5lbGFwc2VkVGltZSAqIDAuNyArIGkpICogMTQgKiBkdDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBJbiBmb2csIHNuYWdzIGFuZCBwYXRyb2wgYm9hdHMgaW5zaWRlIHg9WzY1MC4uMTQ1MF0gZmFkZSBvdXQgdW5sZXNzIExlYWQtTGluZSBTb3VuZGVyIGlzIG93bmVkXG4gICAgY29uc3QgaW5Gb2dab25lID0gKHg6IG51bWJlcikgPT4gdGhpcy5mb2dPdmVybGF5QWxwaGEgPiAwLjQgJiYgeCA+IDY0MCAmJiB4IDwgMTQ2MDtcbiAgICBjb25zdCBoYXNTb3VuZGVyID0gdGhpcy51cGdyYWRlcy5zb3VuZGVyTGV2ZWwgPiAwO1xuXG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc25hZ3MpIHtcbiAgICAgIGNvbnN0IGhpZGRlbiA9IGluRm9nWm9uZShzLngpICYmICFoYXNTb3VuZGVyO1xuICAgICAgcy5zcHJpdGUuc2V0QWxwaGEoaGlkZGVuID8gMC4wOCA6IDEpO1xuICAgICAgcy5zb25hclJpbmcuc2V0VmlzaWJsZShpbkZvZ1pvbmUocy54KSAmJiBoYXNTb3VuZGVyKTtcbiAgICAgIGlmIChzLnNvbmFyUmluZy52aXNpYmxlKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMC44NSArIDAuMiAqIE1hdGguc2luKHRoaXMuZWxhcHNlZFRpbWUgKiA2KTtcbiAgICAgICAgcy5zb25hclJpbmcuc2V0U2NhbGUocHVsc2UpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBhdHJvbHMpIHtcbiAgICAgIGNvbnN0IGhpZGRlbiA9IGluRm9nWm9uZShwLngpICYmICFoYXNTb3VuZGVyO1xuICAgICAgcC5zcHJpdGUuc2V0QWxwaGEoaGlkZGVuID8gMC4xIDogMSk7XG4gICAgICBwLnNvbmFyUmluZy5zZXRWaXNpYmxlKGluRm9nWm9uZShwLngpICYmIGhhc1NvdW5kZXIpLnNldFBvc2l0aW9uKHAueCwgcC55KTtcbiAgICAgIGlmIChwLnNvbmFyUmluZy52aXNpYmxlKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMC44NSArIDAuMiAqIE1hdGguc2luKHRoaXMuZWxhcHNlZFRpbWUgKiA2ICsgMSk7XG4gICAgICAgIHAuc29uYXJSaW5nLnNldFNjYWxlKHB1bHNlKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvb2RDcmF0ZSgpOiB2b2lkIHtcbiAgICBjb25zdCBsYW5lID0gUGhhc2VyLk1hdGguQmV0d2VlbigwLCAyKTtcbiAgICBjb25zdCBzdGFydFggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDEyNTAsIDE2ODApO1xuICAgIGNvbnN0IHN0YXJ0WSA9IHNhbXBsZUxhbmVZKGxhbmUsIHN0YXJ0WCk7XG4gICAgY29uc3QgYmFzZVNwZWVkID0gdGhpcy51cGdyYWRlcy5tb29yaW5nTGV2ZWwgPiAwID8gNDggOiA5NjtcblxuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoc3RhcnRYLCBzdGFydFksIDQ0LCAweDNjOGM2OCwgMC4xNikuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmU0OGYsIDAuOTUpLnNldERlcHRoKDEzKTtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHN0YXJ0WCwgc3RhcnRZLCAnc3VwcGx5X2NyYXRlJylcbiAgICAgIC5zZXRTY2FsZSgwLjM2KVxuICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIGNvbnN0IGNyYXRlOiBDcmF0ZUVudGl0eSA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRFbnRpdHlJZCsrLFxuICAgICAgeDogc3RhcnRYLFxuICAgICAgeTogc3RhcnRZLFxuICAgICAgc3BlZWQ6IGJhc2VTcGVlZCxcbiAgICAgIHNwcml0ZSxcbiAgICAgIHJpbmcsXG4gICAgICBib2JQaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgIH07XG5cbiAgICBzcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcbiAgICAgIHRoaXMucmVzY3VlQ3JhdGUoY3JhdGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jcmF0ZXMucHVzaChjcmF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHJlc2N1ZUNyYXRlKGNyYXRlOiBDcmF0ZUVudGl0eSk6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9IHRoaXMuY3JhdGVzLmluZGV4T2YoY3JhdGUpO1xuICAgIGlmIChpZHggPT09IC0xKSByZXR1cm47XG4gICAgdGhpcy5jcmF0ZXMuc3BsaWNlKGlkeCwgMSk7XG5cbiAgICBjb25zdCBjb2luUmV3YXJkID0gdGhpcy51cGdyYWRlcy5tb29yaW5nTGV2ZWwgPiAwID8gMzUgOiAyMDtcbiAgICB0aGlzLmNvaW5zICs9IGNvaW5SZXdhcmQ7XG4gICAgdGhpcy50b3RhbENvaW5zRWFybmVkICs9IGNvaW5SZXdhcmQ7XG4gICAgdGhpcy5ncmFuYXJ5ID0gTWF0aC5taW4oMTAwLCB0aGlzLmdyYW5hcnkgKyA5KTtcbiAgICB0aGlzLmNyYXRlc1Jlc2N1ZWQgKz0gMTtcbiAgICB0aGlzLnNjb3JlICs9IDY1O1xuXG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NyYXRlJywgeyB2b2x1bWU6IDAuNzggfSk7XG4gICAgdGhpcy5zcGF3bkZsb2F0VGV4dChjcmF0ZS54LCBjcmF0ZS55IC0gMjQsIGBDUkFURSBTQVZFRCEgKzklIEZvb2QgKyR7Y29pblJld2FyZH0gQ29pbmAsICcjZDhmZmU4Jyk7XG4gICAgY3JhdGUuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICBjcmF0ZS5yaW5nLmRlc3Ryb3koKTtcbiAgICB0aGlzLmNoZWNrVXBncmFkZU5vdGljZSgpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDcmF0ZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmNyYXRlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMuY3JhdGVzW2ldO1xuICAgICAgYy54IC09IGMuc3BlZWQgKiBkdDtcbiAgICAgIGMuYm9iUGhhc2UgKz0gZHQgKiA0LjU7XG4gICAgICBjb25zdCBib2JZID0gTWF0aC5zaW4oYy5ib2JQaGFzZSkgKiA0O1xuICAgICAgYy5zcHJpdGUuc2V0UG9zaXRpb24oYy54LCBjLnkgKyBib2JZKTtcbiAgICAgIGMucmluZy5zZXRQb3NpdGlvbihjLngsIGMueSArIGJvYlkpLnNldFNjYWxlKDAuOTIgKyBNYXRoLnNpbihjLmJvYlBoYXNlKSAqIDAuMSk7XG4gICAgICBpZiAoYy54IDwgMjE1KSB7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdFRleHQoMjY1LCBjLnkgLSAyMCwgJ0NyYXRlIFN3ZXB0IEF3YXkhJywgJyNmZmI0YTInKTtcbiAgICAgICAgYy5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICBjLnJpbmcuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNyYXRlcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQYXRyb2xzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wYXRyb2xzKSB7XG4gICAgICBwLnggKz0gcC5kaXIgKiBwLnNwZWVkICogZHQ7XG4gICAgICBpZiAocC54IDw9IHAubWluWCkge1xuICAgICAgICBwLnggPSBwLm1pblg7XG4gICAgICAgIHAuZGlyID0gMTtcbiAgICAgIH0gZWxzZSBpZiAocC54ID49IHAubWF4WCkge1xuICAgICAgICBwLnggPSBwLm1heFg7XG4gICAgICAgIHAuZGlyID0gLTE7XG4gICAgICB9XG4gICAgICBwLnkgPSBzYW1wbGVMYW5lWShwLmxhbmUsIHAueCk7XG4gICAgICBwLnNwcml0ZS5zZXRQb3NpdGlvbihwLngsIHAueSkuc2V0RmxpcFgocC5kaXIgPiAwKTtcbiAgICAgIHAuYXR0YWNrQ29vbGRvd24gPSBNYXRoLm1heCgwLCBwLmF0dGFja0Nvb2xkb3duIC0gZHQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRXNjb3J0cyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc2NyZWVuRHVyYXRpb24gPSB0aGlzLnVwZ3JhZGVzLnNpZ25hbExldmVsID4gMCA/IDE0IDogMTA7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZXNjb3J0cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgZSA9IHRoaXMuZXNjb3J0c1tpXTtcbiAgICAgIGNvbnN0IHR4ID0gZS50YXJnZXRCYXN0aWxsZS5jb25maWcueCAtIDY1O1xuICAgICAgY29uc3QgdHkgPSBlLnRhcmdldEJhc3RpbGxlLmNvbmZpZy55O1xuXG4gICAgICBpZiAoZS5zdGF0ZSA9PT0gJ3JpZGluZycpIHtcbiAgICAgICAgY29uc3QgZHggPSB0eCAtIGUueDtcbiAgICAgICAgY29uc3QgZHkgPSB0eSAtIGUueTtcbiAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgICAgaWYgKGRpc3QgPCAxNCkge1xuICAgICAgICAgIGUuc3RhdGUgPSAnc2NyZWVuaW5nJztcbiAgICAgICAgICBlLnRpbWVyID0gc2NyZWVuRHVyYXRpb247XG4gICAgICAgICAgZS50YXJnZXRCYXN0aWxsZS5zY3JlZW5lZFRpbWVyID0gc2NyZWVuRHVyYXRpb247XG4gICAgICAgICAgdGhpcy51cGRhdGVCYXN0aWxsZVZpc3VhbChlLnRhcmdldEJhc3RpbGxlKTtcbiAgICAgICAgICB0aGlzLnNwYXduRmxvYXRUZXh0KGUudGFyZ2V0QmFzdGlsbGUuY29uZmlnLngsIGUudGFyZ2V0QmFzdGlsbGUuY29uZmlnLnkgLSA1MCwgJ0JBU1RJTExFIFNDUkVFTkVEIScsICcjYzllOGZmJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3Qgc3RlcCA9IDMwMCAqIGR0O1xuICAgICAgICAgIGUueCArPSAoZHggLyBkaXN0KSAqIHN0ZXA7XG4gICAgICAgICAgZS55ICs9IChkeSAvIGRpc3QpICogc3RlcDtcbiAgICAgICAgICBlLnNwcml0ZS5zZXRQb3NpdGlvbihlLngsIGUueSkuc2V0RmxpcFgoZmFsc2UpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGUuc3RhdGUgPT09ICdzY3JlZW5pbmcnKSB7XG4gICAgICAgIGUudGltZXIgLT0gZHQ7XG4gICAgICAgIGUuc3ByaXRlLnNldFBvc2l0aW9uKHR4ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkVGltZSAqIDMpICogOCwgdHkpO1xuICAgICAgICBpZiAoZS50aW1lciA8PSAwKSB7XG4gICAgICAgICAgZS5zdGF0ZSA9ICdyZXR1cm5pbmcnO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBkeCA9IGUuc3RhcnRYIC0gZS54O1xuICAgICAgICBjb25zdCBkeSA9IGUuc3RhcnRZIC0gZS55O1xuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgICBpZiAoZGlzdCA8IDE4KSB7XG4gICAgICAgICAgZS5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICAgIHRoaXMuZXNjb3J0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3Qgc3RlcCA9IDMyMCAqIGR0O1xuICAgICAgICAgIGUueCArPSAoZHggLyBkaXN0KSAqIHN0ZXA7XG4gICAgICAgICAgZS55ICs9IChkeSAvIGRpc3QpICogc3RlcDtcbiAgICAgICAgICBlLnNwcml0ZS5zZXRQb3NpdGlvbihlLngsIGUueSkuc2V0RmxpcFgodHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUJhc3RpbGxlVmlzdWFsKGJzdDogQmFzdGlsbGVFbnRpdHkpOiB2b2lkIHtcbiAgICBpZiAoYnN0LnNjcmVlbmVkVGltZXIgPiAwKSB7XG4gICAgICBic3QucmFuZ2VSaW5nLnNldEZpbGxTdHlsZSgweDI2NGI3YSwgMC4wOSkuc2V0U3Ryb2tlU3R5bGUoMywgMHgzYjc4YmQsIDAuNzUpO1xuICAgICAgYnN0LnN0YXR1c1RleHQuc2V0VGV4dChgU0NSRUVORUQgKCR7TWF0aC5jZWlsKGJzdC5zY3JlZW5lZFRpbWVyKX1zKWApLnNldFN0eWxlKHsgYmFja2dyb3VuZENvbG9yOiAnIzI2NGI3YWRkJyB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgYnN0LnJhbmdlUmluZy5zZXRGaWxsU3R5bGUoMHg5ZTJhMmIsIDAuMDgpLnNldFN0cm9rZVN0eWxlKDMsIDB4OWUyYTJiLCAwLjU1KTtcbiAgICAgIGJzdC5zdGF0dXNUZXh0LnNldFRleHQoJ1RBUCBGT1IgRVNDT1JUJykuc2V0U3R5bGUoeyBiYWNrZ3JvdW5kQ29sb3I6ICcjOWUyYTJiZGQnIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQmFzdGlsbGVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGJzdCBvZiB0aGlzLmJhc3RpbGxlcykge1xuICAgICAgaWYgKGJzdC5zY3JlZW5lZFRpbWVyID4gMCkge1xuICAgICAgICBic3Quc2NyZWVuZWRUaW1lciA9IE1hdGgubWF4KDAsIGJzdC5zY3JlZW5lZFRpbWVyIC0gZHQpO1xuICAgICAgICB0aGlzLnVwZGF0ZUJhc3RpbGxlVmlzdWFsKGJzdCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBic3QuZmlyZUNvb2xkb3duID0gTWF0aC5tYXgoMCwgYnN0LmZpcmVDb29sZG93biAtIGR0KTtcbiAgICAgIC8vIEZpbmQgYmFyZ2UgaW4gcmFuZ2VcbiAgICAgIGxldCB0YXJnZXQ6IEJhcmdlRW50aXR5IHwgbnVsbCA9IG51bGw7XG4gICAgICBsZXQgYmVzdERpc3QgPSBJbmZpbml0eTtcbiAgICAgIGZvciAoY29uc3QgYiBvZiB0aGlzLmJhcmdlcykge1xuICAgICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChiLnggLSBic3QuY29uZmlnLngsIGIueSAtIGJzdC5jb25maWcueSk7XG4gICAgICAgIGlmIChkIDw9IGJzdC5jb25maWcucmFuZ2UgJiYgZCA8IGJlc3REaXN0KSB7XG4gICAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICAgIHRhcmdldCA9IGI7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHRhcmdldCkge1xuICAgICAgICB0aGlzLnRyaWdnZXJDb250ZXh0VG9waWMoJ2Jhc3RpbGxlX3RocmVhdCcpO1xuICAgICAgICBpZiAoYnN0LmZpcmVDb29sZG93biA8PSAwKSB7XG4gICAgICAgICAgYnN0LmZpcmVDb29sZG93biA9IDIuMDU7XG4gICAgICAgICAgdGhpcy5maXJlQXJyb3coYnN0LCB0YXJnZXQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaXJlQXJyb3coYnN0OiBCYXN0aWxsZUVudGl0eSwgdGFyZ2V0OiBCYXJnZUVudGl0eSk6IHZvaWQge1xuICAgIGNvbnN0IGR4ID0gdGFyZ2V0LnggLSBic3QuY29uZmlnLng7XG4gICAgY29uc3QgZHkgPSB0YXJnZXQueSAtIGJzdC5jb25maWcueTtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5tYXgoMSwgTWF0aC5oeXBvdChkeCwgZHkpKTtcbiAgICBjb25zdCBzcGVlZCA9IDM4MDtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIoZHksIGR4KTtcbiAgICBjb25zdCBnZnggPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShic3QuY29uZmlnLngsIGJzdC5jb25maWcueSwgMTgsIDQsIDB4M2ExYzBhLCAxKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEsIDB4ZmZkMTY2KVxuICAgICAgLnNldFJvdGF0aW9uKGFuZ2xlKVxuICAgICAgLnNldERlcHRoKDE3KTtcblxuICAgIHRoaXMuYXJyb3dzLnB1c2goe1xuICAgICAgeDogYnN0LmNvbmZpZy54LFxuICAgICAgeTogYnN0LmNvbmZpZy55LFxuICAgICAgdng6IChkeCAvIGRpc3QpICogc3BlZWQsXG4gICAgICB2eTogKGR5IC8gZGlzdCkgKiBzcGVlZCxcbiAgICAgIHRhcmdldElkOiB0YXJnZXQuaWQsXG4gICAgICBsaWZlOiAxLjIsXG4gICAgICBnZngsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUFycm93cyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuYXJyb3dzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5hcnJvd3NbaV07XG4gICAgICBhLnggKz0gYS52eCAqIGR0O1xuICAgICAgYS55ICs9IGEudnkgKiBkdDtcbiAgICAgIGEubGlmZSAtPSBkdDtcbiAgICAgIGEuZ2Z4LnNldFBvc2l0aW9uKGEueCwgYS55KTtcblxuICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5iYXJnZXMuZmluZCgoYikgPT4gYi5pZCA9PT0gYS50YXJnZXRJZCk7XG4gICAgICBpZiAodGFyZ2V0ICYmIE1hdGguaHlwb3QodGFyZ2V0LnggLSBhLngsIHRhcmdldC55IC0gYS55KSA8IDM0KSB7XG4gICAgICAgIHRoaXMuZGFtYWdlQmFyZ2UodGFyZ2V0LCAxLCAnQXJjaGVyIEhpdCEnKTtcbiAgICAgICAgYS5nZnguZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmFycm93cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAoYS5saWZlIDw9IDApIHtcbiAgICAgICAgYS5nZnguZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmFycm93cy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkYW1hZ2VCYXJnZShiYXJnZTogQmFyZ2VFbnRpdHksIGFtb3VudDogbnVtYmVyLCByZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIGJhcmdlLmhwID0gTWF0aC5tYXgoMCwgYmFyZ2UuaHAgLSBhbW91bnQpO1xuICAgIGJhcmdlLmhpdENvdW50ICs9IDE7XG4gICAgYmFyZ2UuZmxhc2hUaW1lciA9IDAuMTg7XG4gICAgYmFyZ2Uuc3ByaXRlLnNldFRpbnQoMHhmZjVhNTIpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTCk7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2hpdCcsIHsgdm9sdW1lOiAwLjcyIH0pO1xuICAgIHRoaXMuc3Bhd25GbG9hdFRleHQoYmFyZ2UueCwgYmFyZ2UueSAtIDM2LCBgLSR7YW1vdW50fSBIdWxsICgke3JlYXNvbn0pYCwgJyNmZmQwYzQnKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQmFyZ2VzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3aW5kQ2xzID0gY2xhc3NpZnlXaW5kKHRoaXMud2luZC5hbmdsZURlZyk7XG4gICAgY29uc3QgZmxvb2REcmFnID0gdGhpcy5oYXphcmQgPT09ICdmbG9vZCcgPyAwLjgyIDogMS4wO1xuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuYmFyZ2VzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBiID0gdGhpcy5iYXJnZXNbaV07XG5cbiAgICAgIGNvbnN0IGJhc2VTcGVlZCA9IGIudHlwZSA9PT0gJ2xpdmVzdG9jaycgPyA4NCA6IDEwMjtcbiAgICAgIGNvbnN0IG92ZXJsb2FkUGVuYWx0eSA9IGIub3ZlcmxvYWRlZCA/IDAuNyA6IDEuMDtcbiAgICAgIGNvbnN0IHNwZWVkID0gYmFzZVNwZWVkICogd2luZENscy5mYWN0b3IgKiB0aGlzLndpbmQuc3RyZW5ndGggKiBvdmVybG9hZFBlbmFsdHkgKiBmbG9vZERyYWc7XG5cbiAgICAgIGIueCArPSBzcGVlZCAqIGR0O1xuICAgICAgY29uc3QgdGFyZ2V0WSA9IHNhbXBsZUxhbmVZKGIudGFyZ2V0TGFuZSwgYi54KTtcbiAgICAgIGIueSArPSAodGFyZ2V0WSAtIGIueSkgKiBNYXRoLm1pbigxLCBkdCAqIDYuNSk7XG5cbiAgICAgIGIuc3ByaXRlLnNldFBvc2l0aW9uKGIueCwgYi55KTtcbiAgICAgIGNvbnN0IGJvYkFuZ2xlID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkVGltZSAqIDMuOCArIGIuaWQpICogMC4wNDtcbiAgICAgIGIuc3ByaXRlLnNldFJvdGF0aW9uKGJvYkFuZ2xlKTtcblxuICAgICAgLy8gVXBkYXRlIEhQIGJhciAmIGxhYmVsXG4gICAgICBiLmhwQmcuc2V0UG9zaXRpb24oYi54LCBiLnkgLSA0MCk7XG4gICAgICBjb25zdCByYXRpbyA9IE1hdGgubWF4KDAsIGIuaHAgLyBiLm1heEhwKTtcbiAgICAgIGIuaHBGaWxsLnNldFBvc2l0aW9uKGIueCAtIDI3LCBiLnkgLSA0MCkuc2V0RGlzcGxheVNpemUoNTQgKiByYXRpbywgNik7XG4gICAgICBiLmhwRmlsbC5zZXRGaWxsU3R5bGUocmF0aW8gPiAwLjUgPyAweDRmYjM3YyA6IHJhdGlvID4gMC4yNSA/IDB4ZTBhMTM2IDogMHhkOTQzNDUpO1xuICAgICAgYi5iYWRnZVRleHQuc2V0UG9zaXRpb24oYi54LCBiLnkgLSA1Myk7XG5cbiAgICAgIC8vIFJlc3RvcmUgZGFtYWdlIGZsYXNoXG4gICAgICBpZiAoYi5mbGFzaFRpbWVyID4gMCkge1xuICAgICAgICBiLmZsYXNoVGltZXIgLT0gZHQ7XG4gICAgICAgIGlmIChiLmZsYXNoVGltZXIgPD0gMCkge1xuICAgICAgICAgIGIuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICAgIGlmIChiLm92ZXJsb2FkZWQpIGIuc3ByaXRlLnNldFRpbnQoMHhmZmU3YTgpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFNuYWcgY29sbGlzaW9uIGNoZWNrXG4gICAgICBiLnNuYWdDb29sZG93biA9IE1hdGgubWF4KDAsIGIuc25hZ0Nvb2xkb3duIC0gZHQpO1xuICAgICAgaWYgKGIuc25hZ0Nvb2xkb3duIDw9IDApIHtcbiAgICAgICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc25hZ3MpIHtcbiAgICAgICAgICBpZiAoTWF0aC5oeXBvdChiLnggLSBzLngsIGIueSAtIHMueSkgPCA0Mikge1xuICAgICAgICAgICAgYi5zbmFnQ29vbGRvd24gPSAxLjY7XG4gICAgICAgICAgICB0aGlzLmRhbWFnZUJhcmdlKGIsIDEsICdSaXZlciBTbmFnIScpO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFJpdmFsIHBhdHJvbCBjb2xsaXNpb24gY2hlY2tcbiAgICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBhdHJvbHMpIHtcbiAgICAgICAgaWYgKHAuYXR0YWNrQ29vbGRvd24gPD0gMCAmJiBNYXRoLmh5cG90KGIueCAtIHAueCwgYi55IC0gcC55KSA8IDUyKSB7XG4gICAgICAgICAgcC5hdHRhY2tDb29sZG93biA9IDIuMDtcbiAgICAgICAgICB0aGlzLmRhbWFnZUJhcmdlKGIsIDEsICdSaXZlciBQYXRyb2whJyk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gU3VuayBjaGVja1xuICAgICAgaWYgKGIuaHAgPD0gMCkge1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRUZXh0KGIueCwgYi55IC0gMjAsICdCYXJnZSBTdW5rIScsICcjZmY5Yzk0Jyk7XG4gICAgICAgIHRoaXMuZGVzdHJveUJhcmdlQXQoaSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICAvLyBEZWxpdmVyZWQgdG8gT3JsXHUwMEU5YW5zIVxuICAgICAgaWYgKGIueCA+PSAxNzc1KSB7XG4gICAgICAgIHRoaXMuY29tcGxldGVEZWxpdmVyeShiKTtcbiAgICAgICAgdGhpcy5kZXN0cm95QmFyZ2VBdChpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRlc3Ryb3lCYXJnZUF0KGluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBiID0gdGhpcy5iYXJnZXNbaW5kZXhdO1xuICAgIGIuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICBiLmhwQmcuZGVzdHJveSgpO1xuICAgIGIuaHBGaWxsLmRlc3Ryb3koKTtcbiAgICBiLmJhZGdlVGV4dC5kZXN0cm95KCk7XG4gICAgdGhpcy5iYXJnZXMuc3BsaWNlKGluZGV4LCAxKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcGxldGVEZWxpdmVyeShiOiBCYXJnZUVudGl0eSk6IHZvaWQge1xuICAgIGNvbnN0IGJhc2VGb29kID0gYi50eXBlID09PSAnbGl2ZXN0b2NrJyA/IDM0IDogMjI7XG4gICAgY29uc3QgZm9vZEdhaW4gPSBiYXNlRm9vZCArIChiLm92ZXJsb2FkZWQgPyAxMCA6IDApO1xuICAgIGNvbnN0IGJhc2VDb2luID0gYi50eXBlID09PSAnbGl2ZXN0b2NrJyA/IDU1IDogMzU7XG4gICAgY29uc3QgY29pbkdhaW4gPSBiLm92ZXJsb2FkZWQgPyBiYXNlQ29pbiAqIDIgOiBiYXNlQ29pbjtcblxuICAgIHRoaXMuZ3JhbmFyeSA9IE1hdGgubWluKDEwMCwgdGhpcy5ncmFuYXJ5ICsgZm9vZEdhaW4pO1xuICAgIHRoaXMuY29pbnMgKz0gY29pbkdhaW47XG4gICAgdGhpcy50b3RhbENvaW5zRWFybmVkICs9IGNvaW5HYWluO1xuICAgIHRoaXMuZGVsaXZlcmllcyArPSAxO1xuICAgIHRoaXMuc2NvcmUgKz0gMTUwICsgY29pbkdhaW4gKiAyICsgKGIuaGl0Q291bnQgPT09IDAgPyA1MCA6IDApO1xuXG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2RlbGl2ZXInLCB7IHZvbHVtZTogMC44NSB9KTtcbiAgICB0aGlzLnNwYXduRmxvYXRUZXh0KFxuICAgICAgMTc0MCxcbiAgICAgIGIueSAtIDM2LFxuICAgICAgYERFTElWRVJFRCEgKyR7Zm9vZEdhaW59JSBGb29kIFx1MjAyMiArJHtjb2luR2Fpbn0gQ29pbmAsXG4gICAgICAnI2ZmZjJiMidcbiAgICApO1xuXG4gICAgdGhpcy5jaGVja1VwZ3JhZGVOb3RpY2UoKTtcblxuICAgIGlmICh0aGlzLmRlbGl2ZXJpZXMgPj0gdGhpcy5xdW90YSkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKCd2aWN0b3J5Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrVXBncmFkZU5vdGljZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5jYW5BZmZvcmRBbnlVcGdyYWRlKCkpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbnRleHRUb3BpYygndXBncmFkZXNfcmVhZHknKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY2FuQWZmb3JkQW55VXBncmFkZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gVVBHUkFERV9DT05GSUdTLnNvbWUoKGNmZykgPT4ge1xuICAgICAgY29uc3QgbHZsID0gdGhpcy51cGdyYWRlc1tjZmcuaWRdO1xuICAgICAgcmV0dXJuIGx2bCA8IGNmZy5tYXhMZXZlbCAmJiB0aGlzLmNvaW5zID49IGNmZy5jb3N0c1tsdmxdO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hHYW1lKHJlc3VsdDogJ3ZpY3RvcnknIHwgJ2dhbWVvdmVyJyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gcmVzdWx0O1xuICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICB0aGlzLmJ1cy5lbWl0KCdnYW1lLWVuZGVkJywge1xuICAgICAgcmVzdWx0LFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBkZWxpdmVyaWVzOiB0aGlzLmRlbGl2ZXJpZXMsXG4gICAgICB0b3RhbENvaW5zRWFybmVkOiB0aGlzLnRvdGFsQ29pbnNFYXJuZWQsXG4gICAgICBjcmF0ZXNSZXNjdWVkOiB0aGlzLmNyYXRlc1Jlc2N1ZWQsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ01lZGlldmFsU2hhcnAsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMyYjFhMGMnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjUpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHQsXG4gICAgICB5OiB5IC0gNDgsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxMzUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0SHVkU25hcHNob3QoKTogSHVkU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgZ3JhbmFyeTogdGhpcy5ncmFuYXJ5LFxuICAgICAgZGVsaXZlcmllczogdGhpcy5kZWxpdmVyaWVzLFxuICAgICAgcXVvdGE6IHRoaXMucXVvdGEsXG4gICAgICBjb2luczogdGhpcy5jb2lucyxcbiAgICAgIHRvdGFsQ29pbnNFYXJuZWQ6IHRoaXMudG90YWxDb2luc0Vhcm5lZCxcbiAgICAgIGNyYXRlc1Jlc2N1ZWQ6IHRoaXMuY3JhdGVzUmVzY3VlZCxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgaGF6YXJkOiB0aGlzLmhhemFyZCxcbiAgICAgIGhhemFyZFRpbWVyOiB0aGlzLmhhemFyZFRpbWVyLFxuICAgICAgd2luZDogeyAuLi50aGlzLndpbmQgfSxcbiAgICAgIHNlbGVjdGVkTGFuZTogdGhpcy5zZWxlY3RlZExhbmUsXG4gICAgICBvdmVybG9hZEVuYWJsZWQ6IHRoaXMub3ZlcmxvYWRFbmFibGVkLFxuICAgICAgZ3JhaW5Db29sZG93bjogdGhpcy5ncmFpbkNvb2xkb3duLFxuICAgICAgbGl2ZXN0b2NrQ29vbGRvd246IHRoaXMubGl2ZXN0b2NrQ29vbGRvd24sXG4gICAgICBlc2NvcnRDb29sZG93bjogdGhpcy5lc2NvcnRDb29sZG93bixcbiAgICAgIGVzY29ydE1heENvb2xkb3duOiB0aGlzLmdldEVzY29ydE1heENvb2xkb3duKCksXG4gICAgICB1cGdyYWRlczogeyAuLi50aGlzLnVwZ3JhZGVzIH0sXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgY2FuQWZmb3JkQW55VXBncmFkZTogdGhpcy5jYW5BZmZvcmRBbnlVcGdyYWRlKCksXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRBY3RpdmVCYXJnZUNvdW50KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuYmFyZ2VzLmxlbmd0aDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRMZWFkQmFyZ2VQb3MoKTogUG9pbnQyRCB7XG4gICAgaWYgKHRoaXMuYmFyZ2VzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIHsgeDogMjU1LCB5OiA1NTIgfTtcbiAgICBjb25zdCBsZWFkID0gdGhpcy5iYXJnZXNbdGhpcy5iYXJnZXMubGVuZ3RoIC0gMV07XG4gICAgcmV0dXJuIHsgeDogTWF0aC5yb3VuZChsZWFkLngpLCB5OiBNYXRoLnJvdW5kKGxlYWQueSkgfTtcbiAgfVxuXG4gIHB1YmxpYyBlbWl0SHVkKCk6IHZvaWQge1xuICAgIHRoaXMuYnVzLmVtaXQoJ2h1ZC11cGRhdGUnLCB0aGlzLmdldEh1ZFNuYXBzaG90KCkpO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiZXhwb3J0IHR5cGUgR2FtZVNjcmVlbiA9ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInIHwgJ3ZpY3RvcnknO1xuZXhwb3J0IHR5cGUgQ2FyZ29UeXBlID0gJ2dyYWluJyB8ICdsaXZlc3RvY2snO1xuZXhwb3J0IHR5cGUgSGF6YXJkVHlwZSA9ICdjbGVhcicgfCAnZm9nJyB8ICdmbG9vZCc7XG5leHBvcnQgdHlwZSBXaW5kQ2F0ZWdvcnkgPSAndGFpbHdpbmQnIHwgJ2Nyb3Nzd2luZCcgfCAnaGVhZHdpbmQnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFBvaW50MkQge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBVcGdyYWRlU3RhdGUge1xuICBodWxsTGV2ZWw6IG51bWJlcjsgICAgICAgLy8gMC4uMyAoKzIgbWF4IEhQIHBlciBsZXZlbClcbiAgc291bmRlckxldmVsOiBudW1iZXI7ICAgIC8vIDAuLjEgKHJldmVhbHMgc25hZ3MgJiBwYXRyb2xzIGluIGZvZylcbiAgbW9vcmluZ0xldmVsOiBudW1iZXI7ICAgIC8vIDAuLjEgKHNsb3dzIGZsb29kIGNyYXRlcyAmICsxNSBib251cyBjb2luKVxuICBzaWduYWxMZXZlbDogbnVtYmVyOyAgICAgLy8gMC4uMSAoLTM1JSBlc2NvcnQgY29vbGRvd24gJiArNHMgc2NyZWVuIGR1cmF0aW9uKVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFVwZ3JhZGVDb25maWcge1xuICBpZDoga2V5b2YgVXBncmFkZVN0YXRlO1xuICBuYW1lOiBzdHJpbmc7XG4gIG1heExldmVsOiBudW1iZXI7XG4gIGNvc3RzOiBudW1iZXJbXTtcbiAgZGVzY3JpcHRpb246IHN0cmluZztcbiAgcmVhbFdvcmxkOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBVUEdSQURFX0NPTkZJR1M6IFVwZ3JhZGVDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnaHVsbExldmVsJyxcbiAgICBuYW1lOiAnUmVpbmZvcmNlZCBPYWsgSHVsbHMnLFxuICAgIG1heExldmVsOiAzLFxuICAgIGNvc3RzOiBbNDUsIDc1LCAxMTBdLFxuICAgIGRlc2NyaXB0aW9uOiAnVGhpY2sgb2FrIHBsYW5raW5nIGFkZHMgKzIgSHVsbCBIUCB0byBldmVyeSBiYXJnZSBzbyBjb252b3lzIHN1cnZpdmUgcml2ZXJiYW5rIGFyY2hlciB2b2xsZXlzLicsXG4gICAgcmVhbFdvcmxkOiAnUmVhbCBmbGVldHMgaW52ZXN0IHByb2ZpdHMgaW50byBzdHJvbmdlciB2ZXNzZWxzIHRvIGxvd2VyIGNhcmdvIGxvc3MgcmF0ZXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc291bmRlckxldmVsJyxcbiAgICBuYW1lOiAnTGVhZC1MaW5lIFNvdW5kZXInLFxuICAgIG1heExldmVsOiAxLFxuICAgIGNvc3RzOiBbNTVdLFxuICAgIGRlc2NyaXB0aW9uOiAnV2VpZ2h0ZWQgZGVwdGggbGluZXMgcmV2ZWFsIGhpZGRlbiByaXZlciBzbmFncyBhbmQgcml2YWwgcGF0cm9scyBjbGVhcmx5IGV2ZW4gaW5zaWRlIHRoaWNrIGZvZyBiYW5rcy4nLFxuICAgIHJlYWxXb3JsZDogJ1JpdmVyIHBpbG90cyBkcm9wcGVkIG1hcmtlZCBsZWFkIHdlaWdodHMgdG8gbWVhc3VyZSB3YXRlciBkZXB0aCBhbmQgbWFwIGhpZGRlbiBzaG9hbHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbW9vcmluZ0xldmVsJyxcbiAgICBuYW1lOiAnSGVhdnkgTW9vcmluZyBDaGFpbnMnLFxuICAgIG1heExldmVsOiAxLFxuICAgIGNvc3RzOiBbNTBdLFxuICAgIGRlc2NyaXB0aW9uOiAnU2xvd3MgZmxvb2Qtc3dlcHQgc3VwcGx5IGNyYXRlcyBieSA1MCUgYW5kIGluY3JlYXNlcyByZXNjdWUgcmV3YXJkcyBieSArMTUgQ29pbi4nLFxuICAgIHJlYWxXb3JsZDogJ1BvcnRzIHVzZSBoZWF2eSBjaGFpbnMgYW5kIGJvbGxhcmRzIHRvIGtlZXAgY2FyZ28gc2VjdXJlIGR1cmluZyBzZWFzb25hbCBzbm93bWVsdCBzdXJnZXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2lnbmFsTGV2ZWwnLFxuICAgIG5hbWU6ICdTaWduYWwgRmxhZ3MgJiBSZWxheScsXG4gICAgbWF4TGV2ZWw6IDEsXG4gICAgY29zdHM6IFs2MF0sXG4gICAgZGVzY3JpcHRpb246ICdDdXRzIEVzY29ydCBGZXJyeSByZWNoYXJnZSB0aW1lIGJ5IDM1JSBhbmQgZXh0ZW5kcyBiYXN0aWxsZSBzY3JlZW5pbmcgYnkgKzQgc2Vjb25kcy4nLFxuICAgIHJlYWxXb3JsZDogJ0Zhc3QgdmlzdWFsIHNpZ25hbGluZyBsZXRzIGxhbmQgZXNjb3J0cyBhbmQgcml2ZXIgdmVzc2VscyBjb29yZGluYXRlIHRpbWluZyBmcm9tIGFmYXIuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgV2luZFN0YXRlIHtcbiAgYW5nbGVEZWc6IG51bWJlcjsgICAgICAgIC8vIDAgPSBOb3J0aCwgOTAgPSBFYXN0IChpZGVhbCB1cHN0cmVhbSEpLCAxODAgPSBTb3V0aCwgMjcwID0gV2VzdCAoaGVhZHdpbmQpXG4gIHN0cmVuZ3RoOiBudW1iZXI7ICAgICAgICAvLyAwLjQgLi4gMS42XG4gIGNhdGVnb3J5OiBXaW5kQ2F0ZWdvcnk7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIG5leHRBbmdsZURlZzogbnVtYmVyO1xuICB0aW1lVG9TaGlmdDogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEh1ZFNuYXBzaG90IHtcbiAgc2NyZWVuOiBHYW1lU2NyZWVuO1xuICBncmFuYXJ5OiBudW1iZXI7ICAgICAgICAgIC8vIDAuLjEwMFxuICBkZWxpdmVyaWVzOiBudW1iZXI7XG4gIHF1b3RhOiBudW1iZXI7XG4gIGNvaW5zOiBudW1iZXI7XG4gIHRvdGFsQ29pbnNFYXJuZWQ6IG51bWJlcjtcbiAgY3JhdGVzUmVzY3VlZDogbnVtYmVyO1xuICBzY29yZTogbnVtYmVyO1xuICBoYXphcmQ6IEhhemFyZFR5cGU7XG4gIGhhemFyZFRpbWVyOiBudW1iZXI7XG4gIHdpbmQ6IFdpbmRTdGF0ZTtcbiAgc2VsZWN0ZWRMYW5lOiBudW1iZXI7ICAgICAvLyAwPU5vcnRoLCAxPUNlbnRlciwgMj1Tb3V0aFxuICBvdmVybG9hZEVuYWJsZWQ6IGJvb2xlYW47XG4gIGdyYWluQ29vbGRvd246IG51bWJlcjtcbiAgbGl2ZXN0b2NrQ29vbGRvd246IG51bWJlcjtcbiAgZXNjb3J0Q29vbGRvd246IG51bWJlcjtcbiAgZXNjb3J0TWF4Q29vbGRvd246IG51bWJlcjtcbiAgdXBncmFkZXM6IFVwZ3JhZGVTdGF0ZTtcbiAgcGF1c2VkOiBib29sZWFuO1xuICBjYW5BZmZvcmRBbnlVcGdyYWRlOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFBlcnNpc3RlbnRSZWNvcmQge1xuICBiZXN0U2NvcmU6IG51bWJlcjtcbiAgdmljdG9yaWVzOiBudW1iZXI7XG4gIGJlc3REZWxpdmVyaWVzOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBNQVBfVyA9IDIwNDg7XG5leHBvcnQgY29uc3QgTUFQX0ggPSAxMDI0O1xuXG4vLyBUaHJlZSBuYXZpZ2FibGUgcml2ZXIgY2hhbm5lbHMgYWNyb3NzIHRoZSBMb2lyZSBtYXAgKGxlZnQgc3RhZ2luZyB3aGFyZiAtPiByaWdodCBPcmxcdTAwRTlhbnMgcGllcnMpXG5leHBvcnQgY29uc3QgUklWRVJfTEFORVM6IFBvaW50MkRbXVtdID0gW1xuICAvLyBMYW5lIDA6IE5vcnRoIENoYW5uZWwgKGFib3ZlIGJvdGggaXNsYW5kcylcbiAgW1xuICAgIHsgeDogMjUwLCB5OiA0OTUgfSxcbiAgICB7IHg6IDU0MCwgeTogNTA1IH0sXG4gICAgeyB4OiA4NjAsIHk6IDQ1MiB9LFxuICAgIHsgeDogMTIwMCwgeTogNDM4IH0sXG4gICAgeyB4OiAxNTIwLCB5OiA0ODYgfSxcbiAgICB7IHg6IDE3ODUsIHk6IDU0NSB9LFxuICBdLFxuICAvLyBMYW5lIDE6IENlbnRlciBDaGFubmVsICh0aHJlYWRzIGNsZWFubHkgYmV0d2VlbiB0aGUgdHdvIGlzbGFuZHMpXG4gIFtcbiAgICB7IHg6IDI1MCwgeTogNTUyIH0sXG4gICAgeyB4OiA1NjAsIHk6IDU2NSB9LFxuICAgIHsgeDogODIwLCB5OiA1NTUgfSxcbiAgICB7IHg6IDEwNTUsIHk6IDUxNSB9LFxuICAgIHsgeDogMTM1MCwgeTogNTQ1IH0sXG4gICAgeyB4OiAxNTgwLCB5OiA1NTIgfSxcbiAgICB7IHg6IDE3ODUsIHk6IDU2MCB9LFxuICBdLFxuICAvLyBMYW5lIDI6IFNvdXRoIENoYW5uZWwgKGJlbG93IGJvdGggaXNsYW5kcylcbiAgW1xuICAgIHsgeDogMjUwLCB5OiA2MTAgfSxcbiAgICB7IHg6IDU2MCwgeTogNjIyIH0sXG4gICAgeyB4OiA4OTAsIHk6IDYyMiB9LFxuICAgIHsgeDogMTIyMCwgeTogNjAyIH0sXG4gICAgeyB4OiAxNTQwLCB5OiA2MDQgfSxcbiAgICB7IHg6IDE3ODUsIHk6IDU4MiB9LFxuICBdLFxuXTtcblxuZXhwb3J0IGludGVyZmFjZSBCYXN0aWxsZUNvbmZpZyB7XG4gIGlkOiBzdHJpbmc7XG4gIG5hbWU6IHN0cmluZztcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGJhbms6ICdub3J0aCcgfCAnc291dGgnO1xuICByYW5nZTogbnVtYmVyO1xuICByb2FkU3RhcnQ6IFBvaW50MkQ7XG59XG5cbmV4cG9ydCBjb25zdCBCQVNUSUxMRVM6IEJhc3RpbGxlQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ3NhaW50X3ByaXZlJyxcbiAgICBuYW1lOiAnQmFzdGlsbGUgU2FpbnQtUHJpdlx1MDBFOScsXG4gICAgeDogNjY1LFxuICAgIHk6IDczNSxcbiAgICBiYW5rOiAnc291dGgnLFxuICAgIHJhbmdlOiAyMzUsXG4gICAgcm9hZFN0YXJ0OiB7IHg6IDIzMCwgeTogNzQ1IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NhaW50X2xhdXJlbnQnLFxuICAgIG5hbWU6ICdCYXN0aWxsZSBTYWludC1MYXVyZW50JyxcbiAgICB4OiAxMDQ1LFxuICAgIHk6IDMyNSxcbiAgICBiYW5rOiAnbm9ydGgnLFxuICAgIHJhbmdlOiAyMzUsXG4gICAgcm9hZFN0YXJ0OiB7IHg6IDIzMCwgeTogMjk1IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RvdXJlbGxlcycsXG4gICAgbmFtZTogJ0Jhc3RpbGxlIGRlcyBUb3VyZWxsZXMnLFxuICAgIHg6IDE0NTUsXG4gICAgeTogNzE1LFxuICAgIGJhbms6ICdzb3V0aCcsXG4gICAgcmFuZ2U6IDI0MCxcbiAgICByb2FkU3RhcnQ6IHsgeDogMjMwLCB5OiA3NDUgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZUhhbmRsZSB7XG4gIHN0YXRlOiB7XG4gICAgc2NyZWVuOiBHYW1lU2NyZWVuO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgbGl2ZXM6IG51bWJlcjtcbiAgICBncmFuYXJ5OiBudW1iZXI7XG4gICAgZGVsaXZlcmllczogbnVtYmVyO1xuICAgIHF1b3RhOiBudW1iZXI7XG4gICAgY29pbnM6IG51bWJlcjtcbiAgICBoYXphcmQ6IEhhemFyZFR5cGU7XG4gICAgYWN0aXZlQmFyZ2VzOiBudW1iZXI7XG4gICAgcGF1c2VkOiBib29sZWFuO1xuICAgIHBsYXllcjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICB9O1xuICBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZDtcbiAgcGF1c2UoKTogdm9pZDtcbiAgcmVzdW1lKCk6IHZvaWQ7XG4gIHN0YXJ0R2FtZShza2lwVHV0b3JpYWw/OiBib29sZWFuKTogdm9pZDtcbiAgZGlzcGF0Y2hCYXJnZSh0eXBlOiBDYXJnb1R5cGUpOiBib29sZWFuO1xuICB0cmlnZ2VySGF6YXJkKHR5cGU6IEhhemFyZFR5cGUpOiB2b2lkO1xufVxuXG5kZWNsYXJlIGdsb2JhbCB7XG4gIGludGVyZmFjZSBXaW5kb3cge1xuICAgIGdhbWU/OiBHYW1lSGFuZGxlO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjbGljaydcbiAgfCAnZGlzcGF0Y2gnXG4gIHwgJ3dpbmQnXG4gIHwgJ2hpdCdcbiAgfCAnZGVsaXZlcidcbiAgfCAnZXNjb3J0J1xuICB8ICdhbGVydCdcbiAgfCAnY3JhdGUnXG4gIHwgJ3VwZ3JhZGUnO1xuXG5jbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdsb2lyZV9jb252b3lfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA3MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vbG9pcmVfdGhlbWUubXAzJyxcbiAgICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICAgIGRpc3BhdGNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9kaXNwYXRjaC53YXYnLFxuICAgICAgICB3aW5kOiAnYXNzZXRzL2F1ZGlvL3NmeF93aW5kLndhdicsXG4gICAgICAgIGhpdDogJ2Fzc2V0cy9hdWRpby9zZnhfaGl0LndhdicsXG4gICAgICAgIGRlbGl2ZXI6ICdhc3NldHMvYXVkaW8vc2Z4X2RlbGl2ZXIud2F2JyxcbiAgICAgICAgZXNjb3J0OiAnYXNzZXRzL2F1ZGlvL3NmeF9lc2NvcnQud2F2JyxcbiAgICAgICAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2FsZXJ0LndhdicsXG4gICAgICAgIGNyYXRlOiAnYXNzZXRzL2F1ZGlvL3NmeF9jcmF0ZS53YXYnLFxuICAgICAgICB1cGdyYWRlOiAnYXNzZXRzL2F1ZGlvL3NmeF91cGdyYWRlLndhdicsXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5vbi1mYXRhbCBpZiBhdWRpbyBkZWNvZGUgZmFpbHMgaW4gaGVhZGxlc3MgZW52aXJvbm1lbnRzXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeChrZXksIHtcbiAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuNyxcbiAgICAgIGppdHRlcjogb3B0cz8uaml0dGVyID8/IDAuMDYsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lQXVkaW8gPSBuZXcgR2FtZUF1ZGlvKCk7XG4iLCAiZXhwb3J0IGludGVyZmFjZSBFZHVQcm9tcHQge1xuICBpZDogc3RyaW5nO1xuICB0YWc6IHN0cmluZztcbiAgdGl0bGU6IHN0cmluZztcbiAgYm9keTogc3RyaW5nO1xuICByZWFsV29ybGQ6IHN0cmluZztcbiAgc3RlcExhYmVsPzogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IEVkdVByb21wdFtdID0gW1xuICB7XG4gICAgaWQ6ICd0dXRfMScsXG4gICAgdGFnOiAnSW50ZXJhY3RpdmUgVHV0b3JpYWwnLFxuICAgIHN0ZXBMYWJlbDogJ1N0ZXAgMSBvZiAzJyxcbiAgICB0aXRsZTogJ0tlZXAgT3JsXHUwMEU5YW5zIEZlZCEnLFxuICAgIGJvZHk6ICdJdCBpcyBBcHJpbCAxNDI5LiBUaGUgY2l0eSBvZiBPcmxcdTAwRTlhbnMgb24gdGhlIHJpZ2h0IGJhbmsgaXMgc3Vycm91bmRlZCwgYW5kIGl0cyBHcmFuYXJ5IGZvb2QgcmVzZXJ2ZXMgc2xvd2x5IHRpY2sgZG93bi4gRGVsaXZlciA2IHN1cHBseSBiYXJnZXMgdXBzdHJlYW0gZnJvbSB0aGUgc3RhZ2luZyBkb2NrIGJlZm9yZSB0aGUgR3JhbmFyeSBoaXRzIDAlIScsXG4gICAgcmVhbFdvcmxkOiAnU3VwcGx5IGNoYWluIG1hbmFnZXJzIHRyYWNrIFwiYnVybiByYXRlXCIgKGhvdyBmYXN0IGZvb2Qgb3Igc3VwcGxpZXMgYXJlIHVzZWQpIHNvIGRlbGl2ZXJpZXMgYXJyaXZlIGJlZm9yZSByZXNlcnZlcyBydW4gZHJ5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3R1dF8yJyxcbiAgICB0YWc6ICdJbnRlcmFjdGl2ZSBUdXRvcmlhbCcsXG4gICAgc3RlcExhYmVsOiAnU3RlcCAyIG9mIDMnLFxuICAgIHRpdGxlOiAnUmVhZCB0aGUgV2luZC1WYW5lIERpYWwnLFxuICAgIGJvZHk6ICdUaGUgTG9pcmUgUml2ZXIgZmxvd3MgcmlnaHQtdG8tbGVmdCwgc28gc2FpbGluZyB1cHN0cmVhbSB0byBPcmxcdTAwRTlhbnMgdGFrZXMgd2luZCBwb3dlciEgV2F0Y2ggdGhlIGJyYXNzIFdpbmQtVmFuZSBhdCB0aGUgYm90dG9tLWxlZnQ6IGxhdW5jaCBiYXJnZXMgd2hlbiBpdCB0dXJucyBncmVlbiAoVGFpbHdpbmQgXHUyMDE0IEVhc3QpLiBIb2xkIGJhY2sgZHVyaW5nIHJlZCBIZWFkd2luZHMhJyxcbiAgICByZWFsV29ybGQ6ICdCZWZvcmUgc3RlYW0gZW5naW5lcywgcml2ZXIgY2FwdGFpbnMgcGxhbm5lZCBkZXBhcnR1cmUgXCJzYWlsIHdpbmRvd3NcIiBhcm91bmQgd2luZCBkaXJlY3Rpb24sIHJpdmVyIGN1cnJlbnRzLCBhbmQgd2VhdGhlciBmb3JlY2FzdHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndHV0XzMnLFxuICAgIHRhZzogJ0ludGVyYWN0aXZlIFR1dG9yaWFsJyxcbiAgICBzdGVwTGFiZWw6ICdTdGVwIDMgb2YgMycsXG4gICAgdGl0bGU6ICdTdGVlciBDaGFubmVscyAmIFNlbmQgRXNjb3J0cycsXG4gICAgYm9keTogJ1BpY2sgTm9ydGgsIENlbnRlciwgb3IgU291dGggYmVmb3JlIGxhdW5jaGluZ1x1MjAxNGFuZCB0YXAgYW55IHNhaWxpbmcgYmFyZ2UgdG8gc2hpZnQgY2hhbm5lbHMgYXJvdW5kIHJpdmVyIHNuYWdzISBXaGVuIGEgYmFyZ2UgbmVhcnMgYSBmb3J0aWZpZWQgQmFzdGlsbGUsIHRhcCB0aGUgQmFzdGlsbGUgKG9yIGNsaWNrIEVzY29ydCBGZXJyeSkgdG8gc2VuZCBhbiBvdmVybGFuZCB3YWdvbiB0byBzY3JlZW4gaXQuJyxcbiAgICByZWFsV29ybGQ6ICdMb2dpc3RpY3MgY29vcmRpbmF0b3JzIGNvbWJpbmUgcml2ZXIgdHJhbnNwb3J0IHdpdGggb3ZlcmxhbmQgcm9hZCBlc2NvcnRzIHRvIHByb3RlY3QgY2FyZ28gYXQgbmFycm93IGNob2tlcG9pbnRzLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgdHlwZSBDb250ZXh0VG9waWMgPVxuICB8ICdiYXN0aWxsZV90aHJlYXQnXG4gIHwgJ2ZvZ19iYW5rJ1xuICB8ICdzcHJpbmdfZmxvb2QnXG4gIHwgJ2NvbnRyYWJhbmRfb3ZlcmxvYWQnXG4gIHwgJ3VwZ3JhZGVzX3JlYWR5JztcblxuZXhwb3J0IGNvbnN0IENPTlRFWFRfUFJPTVBUUzogUmVjb3JkPENvbnRleHRUb3BpYywgRWR1UHJvbXB0PiA9IHtcbiAgYmFzdGlsbGVfdGhyZWF0OiB7XG4gICAgaWQ6ICdiYXN0aWxsZV90aHJlYXQnLFxuICAgIHRhZzogJ05ldyBDb25jZXB0OiBFc2NvcnQgU2NyZWVuaW5nJyxcbiAgICB0aXRsZTogJ0ZvcnRpZmllZCBCYXN0aWxsZSBBaGVhZCEnLFxuICAgIGJvZHk6ICdSaW5nLWZvcnRpZmllZCBCYXN0aWxsZXMgYWxvbmcgdGhlIHJpdmVyYmFuayBmaXJlIGFycm93cyBhdCBwYXNzaW5nIGJhcmdlcyBpbnNpZGUgdGhlaXIgZGFzaGVkIHJlZCBjaXJjbGVzLiBUYXAgYW55IEJhc3RpbGxlIG9yIHByZXNzIFwiRXNjb3J0IEZlcnJ5XCIgdG8gc2VuZCBhIGNvdmVyZWQgb3ZlcmxhbmQgZXNjb3J0IHdhZ29uIHRoYXQgZHJhd3MgdGhlaXIgYXR0ZW50aW9uIGZvciAxMCBzZWNvbmRzIScsXG4gICAgcmVhbFdvcmxkOiAnQ29vcmRpbmF0aW5nIGxhbmQgYW5kIHdhdGVyIHRlYW1zIGlzIGNhbGxlZCBcImludGVybW9kYWwgbG9naXN0aWNzXCJcdTIwMTR1c2luZyByb2FkcyBhbmQgcml2ZXJzIHRvZ2V0aGVyIHRvIG92ZXJjb21lIG9ic3RhY2xlcy4nLFxuICB9LFxuICBmb2dfYmFuazoge1xuICAgIGlkOiAnZm9nX2JhbmsnLFxuICAgIHRhZzogJ05ldyBIYXphcmQ6IEZvZyBCYW5rJyxcbiAgICB0aXRsZTogJ1N1ZGRlbiBSaXZlciBGb2chJyxcbiAgICBib2R5OiAnQSB0aGljayBMb2lyZSBmb2cgYmFuayBoYXMgcm9sbGVkIGFjcm9zcyB0aGUgbWlkZGxlIGNoYW5uZWxzISBTdWJtZXJnZWQgc25hZ3MgYW5kIHJpdmFsIHBhdHJvbCBib2F0cyBhcmUgbm93IGhpZGRlbiBpbnNpZGUgdGhlIG1pc3QuIFJlbWVtYmVyIHdoaWNoIGNoYW5uZWxzIHdlcmUgY2xlYXIsIG9yIGJ1eSB0aGUgTGVhZC1MaW5lIFNvdW5kZXIgaW4gVXBncmFkZXMgdG8gc2VlIHRocm91Z2ggZm9nLicsXG4gICAgcmVhbFdvcmxkOiAnTG93IHZpc2liaWxpdHkgaXMgYSBtYWpvciBtYXJpdGltZSByaXNrLiBIaXN0b3JpYyBwaWxvdHMgbWVtb3JpemVkIHNhZmUgY2hhbm5lbCBtYXJrZXJzIGFuZCB1c2VkIHdlaWdodGVkIGRlcHRoIGxpbmVzIHRvIGF2b2lkIHJ1bm5pbmcgYWdyb3VuZC4nLFxuICB9LFxuICBzcHJpbmdfZmxvb2Q6IHtcbiAgICBpZDogJ3NwcmluZ19mbG9vZCcsXG4gICAgdGFnOiAnTmV3IEhhemFyZDogU3ByaW5nIFNub3dtZWx0JyxcbiAgICB0aXRsZTogJ1NwcmluZyBTbm93bWVsdCBGbG9vZCBTdXJnZSEnLFxuICAgIGJvZHk6ICdXYXJtIHNwcmluZyB3ZWF0aGVyIG1lbHRlZCBtb3VudGFpbiBzbm93IHVwc3RyZWFtLCBjYXVzaW5nIGEgc3VkZGVuIGZsb29kIHN1cmdlISBNb29yZWQgc3VwcGx5IGNyYXRlcyBhcmUgYnJlYWtpbmcgbG9vc2UgYW5kIGRyaWZ0aW5nIGRvd25zdHJlYW0uIFRhcCBvciBjbGljayBmbG9hdGluZyBjcmF0ZXMgYmVmb3JlIHRoZXkgd2FzaCBhd2F5IHRvIHJlc2N1ZSBib251cyBmb29kIGFuZCBjb2luIScsXG4gICAgcmVhbFdvcmxkOiAnU2Vhc29uYWwgcml2ZXIgZmxvb2RzIGNoYW5nZSB3YXRlciBzcGVlZCBhbmQgdGhyZWF0ZW4gZG9ja2VkIGNhcmdvLiBNb2Rlcm4gcG9ydHMgdXNlIGZsb29kIGJhcnJpZXJzIGFuZCBoZWF2eSBtb29yaW5nIGNoYWlucyB0byBwcmV2ZW50IGxvc3Nlcy4nLFxuICB9LFxuICBjb250cmFiYW5kX292ZXJsb2FkOiB7XG4gICAgaWQ6ICdjb250cmFiYW5kX292ZXJsb2FkJyxcbiAgICB0YWc6ICdSaXNrIHZzLiBSZXdhcmQ6IE92ZXJsb2FkaW5nJyxcbiAgICB0aXRsZTogJ0NvbnRyYWJhbmQgR3JhaW4gT3ZlcmxvYWQgQWN0aXZlJyxcbiAgICBib2R5OiAnUGFja2luZyBleHRyYSBncmFpbiBvbnRvIGEgYmFyZ2UgZG91YmxlcyB5b3VyIENvaW4gcmV3YXJkICgyXHUwMEQ3IENvaW4hKSBhbmQgYWRkcyArMTAlIGV4dHJhIGZvb2QsIGJ1dCB0aGUgaGVhdmllciBsb2FkIG1ha2VzIHRoZSBiYXJnZSAzMCUgc2xvd2VyXHUyMDE0bGVhdmluZyBpdCBpbiBhcmNoZXIgcmFuZ2UgbG9uZ2VyLiBVc2UgaXQgb25seSBkdXJpbmcgc3Ryb25nIGdyZWVuIFRhaWx3aW5kcyEnLFxuICAgIHJlYWxXb3JsZDogJ0V2ZXJ5IGNhcmdvIHNoaXAgaGFzIGEgXCJsb2FkIGxpbmVcIiAoUGxpbXNvbGwgbGluZSkuIE92ZXJsb2FkaW5nIGluY3JlYXNlcyBwcm9maXQgcGVyIHRyaXAgYnV0IHNsb3dzIGhhbmRsaW5nIGFuZCByYWlzZXMgc2FmZXR5IHJpc2tzLicsXG4gIH0sXG4gIHVwZ3JhZGVzX3JlYWR5OiB7XG4gICAgaWQ6ICd1cGdyYWRlc19yZWFkeScsXG4gICAgdGFnOiAnRmxlZXQgUHJvZ3Jlc3Npb24nLFxuICAgIHRpdGxlOiAnTG9naXN0aWNzIFdvcmtzaG9wIFJlYWR5IScsXG4gICAgYm9keTogJ1lvdSBoYXZlIGVhcm5lZCBlbm91Z2ggQ29pbiB0byB1cGdyYWRlIHlvdXIgcmVsaWVmIGZsZWV0ISBPcGVuIHRoZSBVcGdyYWRlcyBtZW51IGluIHRoZSB0b3AtcmlnaHQgdG8gcmVpbmZvcmNlIG9hayBodWxscyBhZ2FpbnN0IGFycm93cywgb3IgdW5sb2NrIHJlYWxpc3RpYyBuYXZpZ2F0aW9uIHRvb2xzIGxpa2UgdGhlIExlYWQtTGluZSBTb3VuZGVyIGFuZCBTaWduYWwgRmxhZ3MuJyxcbiAgICByZWFsV29ybGQ6ICdSZWludmVzdGluZyBlYXJuaW5ncyBpbnRvIGJldHRlciBlcXVpcG1lbnQgYW5kIG5hdmlnYXRpb24gaW5zdHJ1bWVudHMgbWFrZXMgYSBzdXBwbHkgcm91dGUgc2FmZXIgYW5kIG1vcmUgcmVsaWFibGUgb3ZlciB0aW1lLicsXG4gIH0sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIEdsb3NzYXJ5SXRlbSB7XG4gIHRlcm06IHN0cmluZztcbiAgZGVmaW5pdGlvbjogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgR0xPU1NBUllfSVRFTVM6IEdsb3NzYXJ5SXRlbVtdID0gW1xuICB7XG4gICAgdGVybTogJ0dyYW5hcnkgUmVzZXJ2ZXMnLFxuICAgIGRlZmluaXRpb246ICdBIGNpdHlcdTIwMTlzIHN0b3JlZCBncmFpbiBhbmQgZm9vZCBzdXBwbHkuIEluIGEgc2llZ2UsIGtlZXBpbmcgdGhlIGdyYW5hcnkgYWJvdmUgMCUgaXMgZXNzZW50aWFsIGZvciBzdXJ2aXZhbC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1RhaWx3aW5kIHZzLiBIZWFkd2luZCcsXG4gICAgZGVmaW5pdGlvbjogJ0EgdGFpbHdpbmQgYmxvd3MgaW4gdGhlIGRpcmVjdGlvbiB5b3Ugd2FudCB0byBzYWlsIChFYXN0LCB1cHN0cmVhbSksIGJvb3N0aW5nIHNwZWVkLiBBIGhlYWR3aW5kIGJsb3dzIGFnYWluc3QgeW91IChXZXN0KSwgc2xvd2luZyBiYXJnZXMgZG93bi4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1JpbmctRm9ydGlmaWVkIEJhc3RpbGxlJyxcbiAgICBkZWZpbml0aW9uOiAnQSB0aW1iZXItYW5kLXN0b25lIGRlZmVuc2l2ZSBmb3J0IGJ1aWx0IGFsb25nIGEgcml2ZXJiYW5rIHRvIGJsb2NrIHN1cHBseSBjb252b3lzIHdpdGggYXJjaGVyIGZpcmUuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdPdmVybGFuZCBFc2NvcnQgRmVycnknLFxuICAgIGRlZmluaXRpb246ICdBIGxhbmQgY29udm95IHRyYXZlbGluZyB0aGUgcml2ZXJiYW5rIHJvYWQgdG8gc2NyZWVuIG9yIGRpc3RyYWN0IGEgYmFzdGlsbGUgc28gd2F0ZXIgYmFyZ2VzIGNhbiBzbGlwIHBhc3Qgc2FmZWx5LicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnUml2ZXIgU25hZyAmIFNhbmRiYXInLFxuICAgIGRlZmluaXRpb246ICdTdWJtZXJnZWQgdHJlZSB0cnVua3Mgb3Igc2hhbGxvdyBzYW5kIHJpZGdlcyB0aGF0IGRhbWFnZSB3b29kZW4gaHVsbHMgaWYgYSBiYXJnZSBkb2VzIG5vdCBzdGVlciBpbnRvIGEgY2xlYXIgY2hhbm5lbC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ092ZXJsb2FkICYgRHJhZnQnLFxuICAgIGRlZmluaXRpb246ICdQaWxpbmcgZXh0cmEgY2FyZ28gb250byBhIHZlc3NlbCBtYWtlcyBpdCBzaXQgZGVlcGVyIGluIHRoZSB3YXRlciAoZGVlcGVyIGRyYWZ0KSwgZWFybmluZyBkb3VibGUgY29pbiBhdCB0aGUgY29zdCBvZiBzbG93ZXIgaGFuZGxpbmcuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdMZWFkLUxpbmUgU291bmRlcicsXG4gICAgZGVmaW5pdGlvbjogJ0Egd2VpZ2h0ZWQgcm9wZSBtYXJrZWQgd2l0aCBrbm90cyB0aGF0IHJpdmVyIHBpbG90cyBkcm9wcGVkIG92ZXJib2FyZCB0byBtZWFzdXJlIHdhdGVyIGRlcHRoIGFuZCBkZXRlY3QgaGF6YXJkcyBpbiB0aGljayBmb2cuJyxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHtcbiAgVVBHUkFERV9DT05GSUdTLFxuICB0eXBlIENhcmdvVHlwZSxcbiAgdHlwZSBIdWRTbmFwc2hvdCxcbiAgdHlwZSBQZXJzaXN0ZW50UmVjb3JkLFxuICB0eXBlIFVwZ3JhZGVTdGF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQge1xuICBDT05URVhUX1BST01QVFMsXG4gIEdMT1NTQVJZX0lURU1TLFxuICBUVVRPUklBTF9TVEVQUyxcbiAgdHlwZSBDb250ZXh0VG9waWMsXG4gIHR5cGUgRWR1UHJvbXB0LFxufSBmcm9tICcuL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUNhbGxiYWNrcyB7XG4gIG9uU3RhcnRHYW1lOiAoc2tpcFR1dG9yaWFsPzogYm9vbGVhbikgPT4gdm9pZDtcbiAgb25EaXNwYXRjaEJhcmdlOiAodHlwZTogQ2FyZ29UeXBlKSA9PiB2b2lkO1xuICBvblNlbGVjdExhbmU6IChsYW5lOiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlT3ZlcmxvYWQ6ICgpID0+IHZvaWQ7XG4gIG9uU2VuZEVzY29ydDogKCkgPT4gdm9pZDtcbiAgb25CdXlVcGdyYWRlOiAoaWQ6IGtleW9mIFVwZ3JhZGVTdGF0ZSkgPT4gdm9pZDtcbiAgb25TZXRQYXVzZWQ6IChwYXVzZWQ6IGJvb2xlYW4pID0+IHZvaWQ7XG4gIG9uUGxheUFnYWluOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgVUlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBjYWxsYmFja3M6IFVJQ2FsbGJhY2tzO1xuICBwcml2YXRlIHR1dG9yaWFsSW5kZXggPSAtMTtcbiAgcHJpdmF0ZSBtb2RhbFBhdXNlZEdhbWUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0U25hcHNob3Q6IEh1ZFNuYXBzaG90IHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gRE9NIGVsZW1lbnRzXG4gIHByaXZhdGUgdWlMYXllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1sYXllcicpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBiZXN0U2NvcmVMaW5lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jlc3Qtc2NvcmUtbGluZScpITtcbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRCb3R0b21XcmFwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib3R0b20td3JhcCcpITtcblxuICBwcml2YXRlIHR1dEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1iYW5uZXInKSE7XG4gIHByaXZhdGUgdHV0U3RlcEJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1zdGVwLWJhZGdlJykhO1xuICBwcml2YXRlIHR1dFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC10aXRsZScpITtcbiAgcHJpdmF0ZSB0dXRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1ib2R5JykhO1xuICBwcml2YXRlIHR1dFJlYWxXb3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtcmVhbHdvcmxkJykhO1xuICBwcml2YXRlIGJ0blR1dFNraXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXR1dC1za2lwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVHV0TmV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LW5leHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGdyYW5hcnlGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dyYW5hcnktZmlsbCcpITtcbiAgcHJpdmF0ZSBncmFuYXJ5VGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdncmFuYXJ5LXRleHQnKSE7XG4gIHByaXZhdGUgcXVvdGFUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3F1b3RhLXRleHQnKSE7XG4gIHByaXZhdGUgY29pblRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29pbi10ZXh0JykhO1xuICBwcml2YXRlIHdlYXRoZXJQaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dlYXRoZXItcGlsbCcpITtcbiAgcHJpdmF0ZSB3ZWF0aGVySWNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3ZWF0aGVyLWljb24nKSE7XG4gIHByaXZhdGUgd2VhdGhlclRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2VhdGhlci10ZXh0JykhO1xuICBwcml2YXRlIHVwZ3JhZGVEb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndXBncmFkZS1kb3QnKSE7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgd2luZE5lZWRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aW5kLW5lZWRsZScpITtcbiAgcHJpdmF0ZSB3aW5kRm9yZWNhc3ROZWVkbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2luZC1mb3JlY2FzdC1uZWVkbGUnKSE7XG4gIHByaXZhdGUgd2luZEJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dpbmQtYmFkZ2UnKSE7XG4gIHByaXZhdGUgd2luZERldGFpbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aW5kLWRldGFpbCcpITtcbiAgcHJpdmF0ZSB3aW5kRm9yZWNhc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2luZC1mb3JlY2FzdCcpITtcblxuICBwcml2YXRlIGxhbmVCdXR0b25zID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLmxhbmUtYnRuJykpO1xuICBwcml2YXRlIGJ0bkdyYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kaXNwYXRjaC1ncmFpbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkxpdmVzdG9jayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGlzcGF0Y2gtbGl2ZXN0b2NrJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuT3ZlcmxvYWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW92ZXJsb2FkJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgb3ZlcmxvYWRDaGVjayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvdmVybG9hZC1jaGVjaycpITtcbiAgcHJpdmF0ZSBidG5Fc2NvcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVzY29ydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGVzY29ydEJ0blN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlc2NvcnQtYnRuLXN1YicpITtcblxuICBwcml2YXRlIGVkdU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlZHVUYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXRhZycpITtcbiAgcHJpdmF0ZSBlZHVTdGVwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1zdGVwJykhO1xuICBwcml2YXRlIGVkdVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS10aXRsZScpITtcbiAgcHJpdmF0ZSBlZHVCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1ib2R5JykhO1xuICBwcml2YXRlIGVkdVJlYWxXb3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtcmVhbHdvcmxkJykhO1xuICBwcml2YXRlIGJ0bkVkdVNraXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVkdS1za2lwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuRWR1TmV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZWR1LW5leHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHVwZ3JhZGVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1cGdyYWRlLW1vZGFsJykhO1xuICBwcml2YXRlIHVwZ3JhZGVDb2luTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndXBncmFkZS1jb2luLWxhYmVsJykhO1xuICBwcml2YXRlIHVwZ3JhZGVHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VwZ3JhZGUtZ3JpZCcpITtcblxuICBwcml2YXRlIGdsb3NzYXJ5TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbW9kYWwnKSE7XG4gIHByaXZhdGUgZ2xvc3NhcnlMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWxpc3QnKSE7XG5cbiAgcHJpdmF0ZSBlbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgZW5kQ3Jlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWNyZXN0JykhO1xuICBwcml2YXRlIGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1ib2R5JykhO1xuICBwcml2YXRlIGVuZERlbGl2ZXJpZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRlbGl2ZXJpZXMnKSE7XG4gIHByaXZhdGUgZW5kQ29pbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWNvaW5zJykhO1xuICBwcml2YXRlIGVuZENyYXRlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtY3JhdGVzJykhO1xuXG4gIGNvbnN0cnVjdG9yKGNhbGxiYWNrczogVUlDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgICB0aGlzLnBvcHVsYXRlR2xvc3NhcnkoKTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b24oKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGFydEdhbWUoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LnJlbW92ZSgnbW9kYWwtb3BlbicpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25QbGF5QWdhaW4oKTtcbiAgICB9KTtcblxuICAgIHRoaXMubGFuZUJ1dHRvbnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICBjb25zdCBsYW5lID0gTnVtYmVyKGJ0bi5kYXRhc2V0LmxhbmUgPz8gJzEnKTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWxlY3RMYW5lKGxhbmUpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdyYWluLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkRpc3BhdGNoQmFyZ2UoJ2dyYWluJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkxpdmVzdG9jay5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25EaXNwYXRjaEJhcmdlKCdsaXZlc3RvY2snKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuT3ZlcmxvYWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlT3ZlcmxvYWQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRXNjb3J0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNlbmRFc2NvcnQoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdXBncmFkZXMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuVXBncmFkZU1vZGFsKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLXVwZ3JhZGVzJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlT3ZlcmxheU1vZGFscygpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeU1vZGFsKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWdsb3NzYXJ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlT3ZlcmxheU1vZGFscygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBnYW1lQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICBpZiAoIXRoaXMubGFzdFNuYXBzaG90KSByZXR1cm47XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNldFBhdXNlZCghdGhpcy5sYXN0U25hcHNob3QucGF1c2VkKTtcbiAgICB9KTtcblxuICAgIC8vIE5vbi1ibG9ja2luZyB0dXRvcmlhbCBiYW5uZXIgYnV0dG9uc1xuICAgIHRoaXMuYnRuVHV0TmV4dC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgaWYgKHRoaXMudHV0b3JpYWxJbmRleCA+PSAwICYmIHRoaXMudHV0b3JpYWxJbmRleCA8IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbEluZGV4ICs9IDE7XG4gICAgICAgIHRoaXMucmVuZGVyVHV0b3JpYWxCYW5uZXIoVFVUT1JJQUxfU1RFUFNbdGhpcy50dXRvcmlhbEluZGV4XSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnR1dG9yaWFsSW5kZXggPSAtMTtcbiAgICAgICAgdGhpcy50dXRCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blR1dFNraXAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMudHV0b3JpYWxJbmRleCA9IC0xO1xuICAgICAgdGhpcy50dXRCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkVkdU5leHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuZWR1TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LnJlbW92ZSgnbW9kYWwtb3BlbicpO1xuICAgICAgaWYgKHRoaXMubW9kYWxQYXVzZWRHYW1lKSB7XG4gICAgICAgIHRoaXMubW9kYWxQYXVzZWRHYW1lID0gZmFsc2U7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2V0UGF1c2VkKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRWR1U2tpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMudWlMYXllci5jbGFzc0xpc3QucmVtb3ZlKCdtb2RhbC1vcGVuJyk7XG4gICAgICBpZiAodGhpcy5tb2RhbFBhdXNlZEdhbWUpIHtcbiAgICAgICAgdGhpcy5tb2RhbFBhdXNlZEdhbWUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZXRQYXVzZWQoZmFsc2UpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHNldEJlc3RSZWNvcmQocmVjb3JkOiBQZXJzaXN0ZW50UmVjb3JkKTogdm9pZCB7XG4gICAgaWYgKHJlY29yZC5iZXN0U2NvcmUgPiAwKSB7XG4gICAgICB0aGlzLmJlc3RTY29yZUxpbmUudGV4dENvbnRlbnQgPSBgQmVzdCBSZWxpZWYgU2NvcmU6ICR7cmVjb3JkLmJlc3RTY29yZX0gXHUyMDIyIFNpZWdlcyBMaWZ0ZWQ6ICR7cmVjb3JkLnZpY3Rvcmllc31gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJlc3RTY29yZUxpbmUudGV4dENvbnRlbnQgPSAnSy0xMiBIaXN0b3JpY2FsIFNpbXVsYXRpb24gXHUyMDIyIEd1aWRlZCBUdXRvcmlhbCBJbmNsdWRlZCc7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNob3dHYW1lcGxheUNocm9tZSgpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWR1TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy51cGdyYWRlTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudHV0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudWlMYXllci5jbGFzc0xpc3QucmVtb3ZlKCdtb2RhbC1vcGVuJyk7XG4gICAgdGhpcy50dXRvcmlhbEluZGV4ID0gLTE7XG4gICAgdGhpcy5tb2RhbFBhdXNlZEdhbWUgPSBmYWxzZTtcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmh1ZEJvdHRvbVdyYXAuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRPbmJvYXJkaW5nVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbEluZGV4ID0gMDtcbiAgICB0aGlzLnJlbmRlclR1dG9yaWFsQmFubmVyKFRVVE9SSUFMX1NURVBTWzBdKTtcbiAgICB0aGlzLnR1dEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVHV0b3JpYWxCYW5uZXIocHJvbXB0OiBFZHVQcm9tcHQpOiB2b2lkIHtcbiAgICB0aGlzLnR1dFN0ZXBCYWRnZS50ZXh0Q29udGVudCA9IHByb21wdC5zdGVwTGFiZWwgPz8gcHJvbXB0LnRhZztcbiAgICB0aGlzLnR1dFRpdGxlLnRleHRDb250ZW50ID0gcHJvbXB0LnRpdGxlO1xuICAgIHRoaXMudHV0Qm9keS50ZXh0Q29udGVudCA9IHByb21wdC5ib2R5O1xuICAgIHRoaXMudHV0UmVhbFdvcmxkLnRleHRDb250ZW50ID0gYFJlYWwtV29ybGQgTG9naXN0aWNzOiAke3Byb21wdC5yZWFsV29ybGR9YDtcbiAgICB0aGlzLmJ0blR1dE5leHQudGV4dENvbnRlbnQgPVxuICAgICAgdGhpcy50dXRvcmlhbEluZGV4IDwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMSA/ICdOZXh0IFx1MjE5MicgOiAnR290IEl0ISc7XG4gIH1cblxuICBwdWJsaWMgc2hvd0NvbnRleHRQcm9tcHQodG9waWM6IENvbnRleHRUb3BpYyk6IHZvaWQge1xuICAgIGNvbnN0IHByb21wdCA9IENPTlRFWFRfUFJPTVBUU1t0b3BpY107XG4gICAgaWYgKCFwcm9tcHQpIHJldHVybjtcbiAgICBpZiAoIXRoaXMuZWR1TW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSB8fCAhdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMudHV0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudHV0b3JpYWxJbmRleCA9IC0xO1xuICAgIHRoaXMubW9kYWxQYXVzZWRHYW1lID0gdHJ1ZTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNldFBhdXNlZCh0cnVlKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LmFkZCgnbW9kYWwtb3BlbicpO1xuICAgIHRoaXMucmVuZGVyRWR1UHJvbXB0KHByb21wdCwgZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFZHVQcm9tcHQocHJvbXB0OiBFZHVQcm9tcHQsIGlzVHV0b3JpYWw6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmVkdVRhZy50ZXh0Q29udGVudCA9IHByb21wdC50YWc7XG4gICAgdGhpcy5lZHVTdGVwLnRleHRDb250ZW50ID0gcHJvbXB0LnN0ZXBMYWJlbCA/PyAnJztcbiAgICB0aGlzLmVkdVRpdGxlLnRleHRDb250ZW50ID0gcHJvbXB0LnRpdGxlO1xuICAgIHRoaXMuZWR1Qm9keS50ZXh0Q29udGVudCA9IHByb21wdC5ib2R5O1xuICAgIHRoaXMuZWR1UmVhbFdvcmxkLnRleHRDb250ZW50ID0gcHJvbXB0LnJlYWxXb3JsZDtcbiAgICB0aGlzLmJ0bkVkdVNraXAuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVHV0b3JpYWwpO1xuICAgIHRoaXMuYnRuRWR1TmV4dC50ZXh0Q29udGVudCA9ICdHb3QgSXQgXHUyMDE0IFNhaWwgT24hJztcbiAgICB0aGlzLmVkdU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuVXBncmFkZU1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMubW9kYWxQYXVzZWRHYW1lID0gdHJ1ZTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNldFBhdXNlZCh0cnVlKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LmFkZCgnbW9kYWwtb3BlbicpO1xuICAgIHRoaXMucmVuZGVyVXBncmFkZUNhcmRzKCk7XG4gICAgdGhpcy51cGdyYWRlTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5HbG9zc2FyeU1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMubW9kYWxQYXVzZWRHYW1lID0gdHJ1ZTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNldFBhdXNlZCh0cnVlKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LmFkZCgnbW9kYWwtb3BlbicpO1xuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xvc2VPdmVybGF5TW9kYWxzKCk6IHZvaWQge1xuICAgIHRoaXMudXBncmFkZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LnJlbW92ZSgnbW9kYWwtb3BlbicpO1xuICAgIGlmICh0aGlzLm1vZGFsUGF1c2VkR2FtZSkge1xuICAgICAgdGhpcy5tb2RhbFBhdXNlZEdhbWUgPSBmYWxzZTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclVwZ3JhZGVDYXJkcygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubGFzdFNuYXBzaG90KSByZXR1cm47XG4gICAgY29uc3Qgc25hcCA9IHRoaXMubGFzdFNuYXBzaG90O1xuICAgIHRoaXMudXBncmFkZUNvaW5MYWJlbC50ZXh0Q29udGVudCA9IGAke3NuYXAuY29pbnN9IENvaW5gO1xuICAgIHRoaXMudXBncmFkZUdyaWQuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBVUEdSQURFX0NPTkZJR1MpIHtcbiAgICAgIGNvbnN0IGxldmVsID0gc25hcC51cGdyYWRlc1tjZmcuaWRdO1xuICAgICAgY29uc3QgbWF4ZWQgPSBsZXZlbCA+PSBjZmcubWF4TGV2ZWw7XG4gICAgICBjb25zdCBjb3N0ID0gbWF4ZWQgPyAwIDogY2ZnLmNvc3RzW2xldmVsXTtcbiAgICAgIGNvbnN0IGNhbkFmZm9yZCA9ICFtYXhlZCAmJiBzbmFwLmNvaW5zID49IGNvc3Q7XG5cbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gJ3VwZ3JhZGUtaXRlbSc7XG4gICAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2p1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuO2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6NnB4O1wiPlxuICAgICAgICAgICAgPGgzPiR7Y2ZnLm5hbWV9PC9oMz5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1sYWJlbFwiPkx2ICR7bGV2ZWx9IC8gJHtjZmcubWF4TGV2ZWx9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwidXBncmFkZS1kZXNjXCI+JHtjZmcuZGVzY3JpcHRpb259PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ1cGdyYWRlLXJ3XCIgc3R5bGU9XCJtYXJnaW4tdG9wOjZweDtcIj5SZWFsLVdvcmxkOiAke2NmZy5yZWFsV29ybGR9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidXBncmFkZS1mb290XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LXZhbHVlXCIgc3R5bGU9XCJmb250LXNpemU6MTZweDtcIj4ke21heGVkID8gJ01BWEVEJyA6IGAke2Nvc3R9IENvaW5gfTwvc3Bhbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLXBhcmNobWVudCAke2NhbkFmZm9yZCA/ICdidG4tZW1lcmFsZCcgOiAnJ31cIiB0eXBlPVwiYnV0dG9uXCIgJHtjYW5BZmZvcmQgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgJHttYXhlZCA/ICdFcXVpcHBlZCcgOiAnVXBncmFkZSd9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY29uc3QgYnRuID0gY2FyZC5xdWVyeVNlbGVjdG9yKCdidXR0b24nKSE7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQnV5VXBncmFkZShjZmcuaWQpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMudXBncmFkZUdyaWQuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwb3B1bGF0ZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgaXRlbSBvZiBHTE9TU0FSWV9JVEVNUykge1xuICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGVsLmNsYXNzTmFtZSA9ICdnbG9zc2FyeS1lbnRyeSc7XG4gICAgICBlbC5pbm5lckhUTUwgPSBgPHN0cm9uZz4ke2l0ZW0udGVybX08L3N0cm9uZz48cD4ke2l0ZW0uZGVmaW5pdGlvbn08L3A+YDtcbiAgICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmFwcGVuZENoaWxkKGVsKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd0VuZFNjcmVlbihkYXRhOiB7XG4gICAgcmVzdWx0OiAndmljdG9yeScgfCAnZ2FtZW92ZXInO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgZGVsaXZlcmllczogbnVtYmVyO1xuICAgIHRvdGFsQ29pbnNFYXJuZWQ6IG51bWJlcjtcbiAgICBjcmF0ZXNSZXNjdWVkOiBudW1iZXI7XG4gIH0pOiB2b2lkIHtcbiAgICB0aGlzLmVkdU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudXBncmFkZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnR1dEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LmFkZCgnbW9kYWwtb3BlbicpO1xuXG4gICAgaWYgKGRhdGEucmVzdWx0ID09PSAndmljdG9yeScpIHtcbiAgICAgIHRoaXMuZW5kQ3Jlc3QudGV4dENvbnRlbnQgPSAnQmxvY2thZGUgQnJva2VuIFx1MjAyMiAxNDI5JztcbiAgICAgIHRoaXMuZW5kQ3Jlc3Quc3R5bGUuYmFja2dyb3VuZCA9ICcjMmQ2YTRmJztcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnT3JsXHUwMEU5YW5zIFJlc3VwcGxpZWQhJztcbiAgICAgIHRoaXMuZW5kQm9keS50ZXh0Q29udGVudCA9XG4gICAgICAgICdCcmlsbGlhbnQgbG9naXN0aWNzLCBTdXBwbHkgQ29vcmRpbmF0b3IhIEJ5IHRpbWluZyBMb2lyZSB0YWlsd2luZHMsIHN0ZWVyaW5nIGFyb3VuZCByaXZlciBoYXphcmRzLCBhbmQgc2NyZWVuaW5nIHRoZSBiYXN0aWxsZXMsIHlvdXIgY29udm95cyBmaWxsZWQgT3JsXHUwMEU5YW5zXHUyMDE5IGdyYW5hcmllcyBhbmQgbGlmdGVkIHRoZSBzaWVnZS4nO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZENyZXN0LnRleHRDb250ZW50ID0gJ0dyYW5hcnkgRGVwbGV0ZWQnO1xuICAgICAgdGhpcy5lbmRDcmVzdC5zdHlsZS5iYWNrZ3JvdW5kID0gJyM5ZTJhMmInO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdTaWVnZSBTdXBwbHkgUmFuIERyeSc7XG4gICAgICB0aGlzLmVuZEJvZHkudGV4dENvbnRlbnQgPVxuICAgICAgICAnT3JsXHUwMEU5YW5zIHJhbiBvdXQgb2YgZ3JhaW4gcmVzZXJ2ZXMgYmVmb3JlIGVub3VnaCBjb252b3lzIGFycml2ZWQuIFRyeSBsYXVuY2hpbmcgYmFyZ2VzIGR1cmluZyBncmVlbiBFYXN0IFRhaWx3aW5kcywgc2VuZGluZyBFc2NvcnQgRmVycmllcyB0byBzY3JlZW4gYmFzdGlsbGVzLCBhbmQgdXBncmFkaW5nIE9hayBIdWxscyBlYXJseSEnO1xuICAgIH1cblxuICAgIHRoaXMuZW5kRGVsaXZlcmllcy50ZXh0Q29udGVudCA9IFN0cmluZyhkYXRhLmRlbGl2ZXJpZXMpO1xuICAgIHRoaXMuZW5kQ29pbnMudGV4dENvbnRlbnQgPSBTdHJpbmcoZGF0YS50b3RhbENvaW5zRWFybmVkKTtcbiAgICB0aGlzLmVuZENyYXRlcy50ZXh0Q29udGVudCA9IFN0cmluZyhkYXRhLmNyYXRlc1Jlc2N1ZWQpO1xuICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlSHVkKHNuYXA6IEh1ZFNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5sYXN0U25hcHNob3QgPSBzbmFwO1xuXG4gICAgLy8gR3JhbmFyeSBtZXRlclxuICAgIGNvbnN0IHBjdCA9IE1hdGgucm91bmQoc25hcC5ncmFuYXJ5KTtcbiAgICB0aGlzLmdyYW5hcnlUZXh0LnRleHRDb250ZW50ID0gYCR7cGN0fSVgO1xuICAgIHRoaXMuZ3JhbmFyeUZpbGwuc3R5bGUud2lkdGggPSBgJHtwY3R9JWA7XG4gICAgdGhpcy5ncmFuYXJ5RmlsbC5jbGFzc05hbWUgPSAnbWV0ZXItZmlsbCcgKyAocGN0IDw9IDI1ID8gJyBkYW5nZXInIDogcGN0IDw9IDUwID8gJyB3YXJuJyA6ICcnKTtcblxuICAgIC8vIFF1b3RhICYgQ29pbnNcbiAgICB0aGlzLnF1b3RhVGV4dC50ZXh0Q29udGVudCA9IGAke3NuYXAuZGVsaXZlcmllc30gLyAke3NuYXAucXVvdGF9YDtcbiAgICB0aGlzLmNvaW5UZXh0LnRleHRDb250ZW50ID0gYCR7c25hcC5jb2luc30gQ29pbmA7XG5cbiAgICAvLyBXZWF0aGVyIC8gSGF6YXJkIHBpbGxcbiAgICB0aGlzLndlYXRoZXJQaWxsLmNsYXNzTmFtZSA9ICdwYXJjaG1lbnQtcGFuZWwgd2VhdGhlci1waWxsIGludGVyYWN0aXZlJztcbiAgICBpZiAoc25hcC5oYXphcmQgPT09ICdmb2cnKSB7XG4gICAgICB0aGlzLndlYXRoZXJQaWxsLmNsYXNzTGlzdC5hZGQoJ2hhemFyZC1mb2cnKTtcbiAgICAgIHRoaXMud2VhdGhlckljb24udGV4dENvbnRlbnQgPSAnXHVEODNDXHVERjJCJztcbiAgICAgIHRoaXMud2VhdGhlclRleHQudGV4dENvbnRlbnQgPSBgRm9nIEJhbmsgKCR7TWF0aC5jZWlsKHNuYXAuaGF6YXJkVGltZXIpfXMpYDtcbiAgICB9IGVsc2UgaWYgKHNuYXAuaGF6YXJkID09PSAnZmxvb2QnKSB7XG4gICAgICB0aGlzLndlYXRoZXJQaWxsLmNsYXNzTGlzdC5hZGQoJ2hhemFyZC1mbG9vZCcpO1xuICAgICAgdGhpcy53ZWF0aGVySWNvbi50ZXh0Q29udGVudCA9ICdcdUQ4M0NcdURGMEEnO1xuICAgICAgdGhpcy53ZWF0aGVyVGV4dC50ZXh0Q29udGVudCA9IGBTbm93bWVsdCBGbG9vZCAoJHtNYXRoLmNlaWwoc25hcC5oYXphcmRUaW1lcil9cylgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLndlYXRoZXJJY29uLnRleHRDb250ZW50ID0gJ1x1MjYwMCc7XG4gICAgICB0aGlzLndlYXRoZXJUZXh0LnRleHRDb250ZW50ID0gJ0NsZWFyIFJpdmVyJztcbiAgICB9XG5cbiAgICB0aGlzLnVwZ3JhZGVEb3QuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXNuYXAuY2FuQWZmb3JkQW55VXBncmFkZSk7XG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHNuYXAucGF1c2VkID8gJ1x1MjVCNicgOiAnXHUyM0Y4JztcblxuICAgIC8vIFdpbmQtVmFuZSBEaWFsXG4gICAgdGhpcy53aW5kTmVlZGxlLnNldEF0dHJpYnV0ZSgndHJhbnNmb3JtJywgYHJvdGF0ZSgke01hdGgucm91bmQoc25hcC53aW5kLmFuZ2xlRGVnKX0gNTAgNTApYCk7XG4gICAgdGhpcy53aW5kRm9yZWNhc3ROZWVkbGUuc2V0QXR0cmlidXRlKCd0cmFuc2Zvcm0nLCBgcm90YXRlKCR7TWF0aC5yb3VuZChzbmFwLndpbmQubmV4dEFuZ2xlRGVnKX0gNTAgNTApYCk7XG4gICAgdGhpcy53aW5kQmFkZ2UuY2xhc3NOYW1lID0gYHdpbmQtc3RhdHVzLWJhZGdlICR7c25hcC53aW5kLmNhdGVnb3J5fWA7XG4gICAgdGhpcy53aW5kQmFkZ2UudGV4dENvbnRlbnQgPVxuICAgICAgc25hcC53aW5kLmNhdGVnb3J5ID09PSAndGFpbHdpbmQnXG4gICAgICAgID8gJ1RhaWx3aW5kIFx1MjAxNCBTYWlsISdcbiAgICAgICAgOiBzbmFwLndpbmQuY2F0ZWdvcnkgPT09ICdjcm9zc3dpbmQnXG4gICAgICAgICAgPyAnQ3Jvc3N3aW5kIFx1MjAxNCBTdGVhZHknXG4gICAgICAgICAgOiAnSGVhZHdpbmQgXHUyMDE0IEhvbGQhJztcblxuICAgIHRoaXMud2luZERldGFpbC50ZXh0Q29udGVudCA9IGAke3NuYXAud2luZC5sYWJlbH0gKCR7c25hcC53aW5kLnN0cmVuZ3RoLnRvRml4ZWQoMSl9XHUwMEQ3KWA7XG4gICAgdGhpcy53aW5kRm9yZWNhc3QudGV4dENvbnRlbnQgPSBgTmV4dCBzaGlmdCBpbiAke01hdGgubWF4KDEsIE1hdGguY2VpbChzbmFwLndpbmQudGltZVRvU2hpZnQpKX1zYDtcblxuICAgIC8vIExhbmUgc2VsZWN0aW9uXG4gICAgdGhpcy5sYW5lQnV0dG9ucy5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGNvbnN0IGxhbmUgPSBOdW1iZXIoYnRuLmRhdGFzZXQubGFuZSA/PyAnMScpO1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGxhbmUgPT09IHNuYXAuc2VsZWN0ZWRMYW5lKTtcbiAgICB9KTtcblxuICAgIC8vIERpc3BhdGNoIGJ1dHRvbnNcbiAgICB0aGlzLmJ0bkdyYWluLmRpc2FibGVkID0gc25hcC5ncmFpbkNvb2xkb3duID4gMCB8fCBzbmFwLnBhdXNlZDtcbiAgICB0aGlzLmJ0bkxpdmVzdG9jay5kaXNhYmxlZCA9IHNuYXAubGl2ZXN0b2NrQ29vbGRvd24gPiAwIHx8IHNuYXAuY29pbnMgPCAxNSB8fCBzbmFwLnBhdXNlZDtcblxuICAgIHRoaXMuYnRuT3ZlcmxvYWQuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5vdmVybG9hZEVuYWJsZWQpO1xuICAgIHRoaXMuYnRuT3ZlcmxvYWQuc2V0QXR0cmlidXRlKCdhcmlhLXByZXNzZWQnLCBTdHJpbmcoc25hcC5vdmVybG9hZEVuYWJsZWQpKTtcbiAgICB0aGlzLm92ZXJsb2FkQ2hlY2sudGV4dENvbnRlbnQgPSBzbmFwLm92ZXJsb2FkRW5hYmxlZCA/ICdcdTI2MTEnIDogJ1x1MjYxMCc7XG5cbiAgICB0aGlzLmJ0bkVzY29ydC5kaXNhYmxlZCA9IHNuYXAuZXNjb3J0Q29vbGRvd24gPiAwIHx8IHNuYXAucGF1c2VkO1xuICAgIHRoaXMuZXNjb3J0QnRuU3ViLnRleHRDb250ZW50ID1cbiAgICAgIHNuYXAuZXNjb3J0Q29vbGRvd24gPiAwXG4gICAgICAgID8gYFJlY2hhcmdpbmcgKCR7TWF0aC5jZWlsKHNuYXAuZXNjb3J0Q29vbGRvd24pfXMpYFxuICAgICAgICA6ICdSZWFkeSBcdTIwMjIgU2NyZWVucyBCYXN0aWxsZSc7XG5cbiAgICBpZiAoIXRoaXMudXBncmFkZU1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgIHRoaXMucmVuZGVyVXBncmFkZUNhcmRzKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVNdXRlQnV0dG9uKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IGdhbWVBdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxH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
