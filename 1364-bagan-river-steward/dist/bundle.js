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

  // ../tmp/pf-build-phaser-shim-WNbPCi/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-WNbPCi/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio.ts
  var ValleyAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.38,
        sfxVolume: 0.65,
        muteStorageKey: "bagan_river_steward_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async unlockAndStart() {
      this.mgr.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.mgr.load({
          bgm: "assets/audio/irrawaddy_bgm.mp3",
          paddle: "assets/audio/sfx_paddle.wav",
          wagon: "assets/audio/sfx_wagon.wav",
          dredge: "assets/audio/sfx_dredge.wav",
          weir: "assets/audio/sfx_weir.wav",
          craft: "assets/audio/sfx_craft.wav",
          chime: "assets/audio/sfx_chime.wav",
          alert: "assets/audio/sfx_alert.wav",
          click: "assets/audio/sfx_click.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 900 });
      }
    }
    play(key, volume = 0.7) {
      if (!this.loaded) return;
      this.mgr.playSfx(key, { volume, jitter: 0.06 });
    }
    toggleMute() {
      return this.mgr.toggleMute();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    dispose() {
      this.mgr.dispose();
    }
  };

  // src/scenes/ValleyScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var WORLD_W = 2048;
  var WORLD_H = 1024;
  var RIVER_WAYPOINTS = [
    { x: 0.72 * WORLD_W, y: 0.66 * WORLD_H },
    // Kyaukse River Landing
    { x: 0.58 * WORLD_W, y: 0.65 * WORLD_H },
    { x: 0.44 * WORLD_W, y: 0.59 * WORLD_H },
    { x: 0.34 * WORLD_W, y: 0.48 * WORLD_H },
    { x: 0.31 * WORLD_W, y: 0.34 * WORLD_H },
    { x: 0.37 * WORLD_W, y: 0.21 * WORLD_H }
    // Bagan River Landing
  ];
  var ROAD_WAYPOINTS = [
    { x: 0.35 * WORLD_W, y: 0.78 * WORLD_H },
    // Kiln Caravan Start
    { x: 0.24 * WORLD_W, y: 0.7 * WORLD_H },
    { x: 0.19 * WORLD_W, y: 0.56 * WORLD_H },
    { x: 0.15 * WORLD_W, y: 0.39 * WORLD_H },
    { x: 0.17 * WORLD_W, y: 0.23 * WORLD_H },
    { x: 0.24 * WORLD_W, y: 0.2 * WORLD_H }
    // Bagan Stupa Gate
  ];
  var SITE_POS = {
    stupa: { x: 0.25 * WORLD_W, y: 0.2 * WORLD_H },
    guild: { x: 0.16 * WORLD_W, y: 0.5 * WORLD_H },
    kiln: { x: 0.32 * WORLD_W, y: 0.75 * WORLD_H },
    weir: { x: 0.74 * WORLD_W, y: 0.51 * WORLD_H },
    river: { x: 0.45 * WORLD_W, y: 0.52 * WORLD_H }
  };
  var ValleyScene = class extends import_phaser.default.Scene {
    sim;
    bg;
    stupaSprite;
    weirBarFill;
    shimmerGfx;
    droughtTint;
    gauges = [];
    convoyVisuals = /* @__PURE__ */ new Map();
    ambientBarge;
    ambientWagon;
    ambientTime = 0;
    riverCurve;
    roadCurve;
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    constructor() {
      super("ValleyScene");
    }
    bindSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("bg_valley", "assets/backgrounds/irrawaddy_valley.png");
      this.load.spritesheet("stupa_stages", "assets/sprites/stupa_stages_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.image("kyaukse_weir", "assets/sprites/kyaukse_weir.png");
      this.load.image("brick_kiln", "assets/sprites/brick_kiln.png");
      this.load.image("artisan_guild", "assets/sprites/artisan_guild.png");
      this.load.image("river_barge", "assets/sprites/river_barge.png");
      this.load.image("ox_wagon", "assets/sprites/ox_wagon.png");
      this.load.image("sandbar", "assets/sprites/sandbar.png");
    }
    create() {
      this.convoyVisuals.clear();
      this.gauges = [];
      this.ambientTime = 0;
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      this.riverCurve = new import_phaser.default.Curves.Spline(RIVER_WAYPOINTS.map((p) => new import_phaser.default.Math.Vector2(p.x, p.y)));
      this.roadCurve = new import_phaser.default.Curves.Spline(ROAD_WAYPOINTS.map((p) => new import_phaser.default.Math.Vector2(p.x, p.y)));
      this.bg = this.add.image(WORLD_W / 2, WORLD_H / 2, "bg_valley").setDepth(0);
      this.shimmerGfx = this.add.graphics().setDepth(2);
      this.droughtTint = this.add.rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 13925674, 0).setDepth(3);
      this.createLandmarks();
      this.gauges.push(this.createWaterGauge(0.415 * WORLD_W, 0.34 * WORLD_H, "Upper Gauge"));
      this.gauges.push(this.createWaterGauge(0.58 * WORLD_W, 0.72 * WORLD_H, "Kyaukse Gauge"));
      this.ambientBarge = this.add.image(0, 0, "river_barge").setScale(0.42).setDepth(12);
      this.ambientWagon = this.add.image(0, 0, "ox_wagon").setScale(0.38).setDepth(12);
      this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
      this.layoutCamera(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        this.layoutCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.input.on("pointerdown", (pointer) => {
        this.isDragging = true;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartX = this.cameras.main.scrollX;
        this.camStartY = this.cameras.main.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const dx = (this.dragStartX - pointer.x) / this.cameras.main.zoom;
        const dy = (this.dragStartY - pointer.y) / this.cameras.main.zoom;
        this.cameras.main.scrollX = this.camStartX + dx;
        this.cameras.main.scrollY = this.camStartY + dy;
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      const onStateChanged = () => this.syncFromSim();
      const onFloat = (p) => {
        const pos = SITE_POS[p.site];
        this.spawnFloatingText(pos.x, pos.y - 68, p.text, p.color);
      };
      const onCeremony = () => {
        this.spawnCeremonyBurst(SITE_POS.stupa.x, SITE_POS.stupa.y - 30);
      };
      if (this.sim) {
        this.sim.on("stateChanged", onStateChanged);
        this.sim.on("floatingText", onFloat);
        this.sim.on("ceremonyComplete", onCeremony);
        this.syncFromSim();
      }
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        if (this.sim) {
          this.sim.off("stateChanged", onStateChanged);
          this.sim.off("floatingText", onFloat);
          this.sim.off("ceremonyComplete", onCeremony);
        }
      });
    }
    layoutCamera(width, height) {
      const cam = this.cameras.main;
      if (!cam || width <= 0 || height <= 0) return;
      const zoomX = width / WORLD_W;
      const zoomY = height / WORLD_H;
      const isPortrait = height > width;
      const zoom = isPortrait ? Math.max(zoomY * 0.92, width / 1280) : Math.max(zoomX, zoomY);
      cam.setZoom(zoom);
      cam.centerOn(WORLD_W * 0.46, WORLD_H * 0.5);
    }
    createLandmarks() {
      this.stupaSprite = this.add.sprite(SITE_POS.stupa.x, SITE_POS.stupa.y, "stupa_stages", 0).setScale(0.76).setDepth(10).setInteractive({ useHandCursor: true });
      this.stupaSprite.on("pointerdown", () => {
        this.spawnFloatingText(SITE_POS.stupa.x, SITE_POS.stupa.y - 80, "Bagan Stupa Site", "#ffe885");
      });
      this.createSitePlate(SITE_POS.stupa.x, SITE_POS.stupa.y + 82, "\u{1F3DB} Bagan Stupa");
      const weir = this.add.image(SITE_POS.weir.x, SITE_POS.weir.y, "kyaukse_weir").setScale(0.74).setDepth(10).setInteractive({ useHandCursor: true });
      weir.on("pointerdown", () => {
        if (this.sim?.state.screen === "playing" && !this.sim.state.paused) {
          this.sim.maintainWeir();
        }
      });
      this.createSitePlate(SITE_POS.weir.x, SITE_POS.weir.y + 78, "\u{1F30A} Kyaukse Weir");
      this.add.rectangle(SITE_POS.weir.x, SITE_POS.weir.y + 102, 114, 10, 2364942, 0.9).setStrokeStyle(1.5, 15122803).setDepth(14);
      this.weirBarFill = this.add.rectangle(SITE_POS.weir.x - 54, SITE_POS.weir.y + 102, 108, 6, 6217888, 1).setOrigin(0, 0.5).setDepth(15);
      const kiln = this.add.image(SITE_POS.kiln.x, SITE_POS.kiln.y, "brick_kiln").setScale(0.74).setDepth(10).setInteractive({ useHandCursor: true });
      kiln.on("pointerdown", () => {
        if (this.sim?.state.screen === "playing" && !this.sim.state.paused) {
          this.sim.craftSandstone();
        }
      });
      this.createSitePlate(SITE_POS.kiln.x, SITE_POS.kiln.y + 78, "\u{1FAA8} Brick Kiln");
      const guild = this.add.image(SITE_POS.guild.x, SITE_POS.guild.y, "artisan_guild").setScale(0.68).setDepth(10).setInteractive({ useHandCursor: true });
      guild.on("pointerdown", () => {
        if (this.sim?.state.screen === "playing" && !this.sim.state.paused) {
          this.sim.patronizeArtisans();
        }
      });
      this.createSitePlate(SITE_POS.guild.x, SITE_POS.guild.y + 78, "\u2728 Artisan Guild");
    }
    createSitePlate(x, y, text) {
      const label = this.add.text(x, y, text, {
        fontFamily: "SpectralBold, Georgia, serif",
        fontSize: "20px",
        color: "#fff4da",
        backgroundColor: "#2a180d",
        padding: { x: 10, y: 4 }
      }).setOrigin(0.5).setDepth(14);
      label.setShadow(0, 2, "#000000", 3, false, true);
    }
    createWaterGauge(x, y, title) {
      const container = this.add.container(x, y).setDepth(15);
      const post = this.add.rectangle(0, 0, 18, 76, 5977886).setStrokeStyle(2, 2495497);
      const highBand = this.add.rectangle(0, -21, 12, 20, 4569220);
      const modBand = this.add.rectangle(0, 0, 12, 20, 15249978);
      const lowBand = this.add.rectangle(0, 21, 12, 20, 13191722);
      const marker = this.add.triangle(16, -21, 0, 7, 14, 0, 14, 14, 16774870).setStrokeStyle(1.5, 2495497);
      const label = this.add.text(0, 48, `${title}: HIGH`, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "14px",
        color: "#fff4da",
        backgroundColor: "#26150b",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5);
      container.add([post, highBand, modBand, lowBand, marker, label]);
      return { container, marker, label };
    }
    updateWaterGauges(level) {
      const targetY = level === "HIGH" ? -21 : level === "MODERATE" ? 0 : 21;
      const color = level === "HIGH" ? "#6fe3b5" : level === "MODERATE" ? "#f6c65b" : "#ff8a6b";
      const short = level === "HIGH" ? "HIGH" : level === "MODERATE" ? "MOD" : "LOW";
      for (const g of this.gauges) {
        g.marker.y = targetY;
        g.label.setText(`Flow: ${short}`);
        g.label.setColor(color);
      }
    }
    syncFromSim() {
      if (!this.sim || !this.stupaSprite) return;
      const s = this.sim.state;
      this.stupaSprite.setFrame(Math.min(2, s.stupaStage));
      const ratio = import_phaser.default.Math.Clamp(s.weirIntegrity / 100, 0, 1);
      this.weirBarFill.width = 108 * ratio;
      this.weirBarFill.fillColor = ratio > 0.6 ? 6217888 : ratio > 0.35 ? 15908681 : 14702652;
      this.updateWaterGauges(s.waterLevel);
      this.droughtTint.setAlpha(s.season === "dry" ? 0.16 : s.season === "transition" ? 0.06 : 0);
      const showAmbient = s.screen === "title";
      this.ambientBarge.setVisible(showAmbient);
      this.ambientWagon.setVisible(showAmbient);
      const activeIds = /* @__PURE__ */ new Set();
      for (const convoy of s.convoys) {
        activeIds.add(convoy.id);
        let vis = this.convoyVisuals.get(convoy.id);
        if (!vis) {
          vis = this.createConvoyVisual(convoy);
          this.convoyVisuals.set(convoy.id, vis);
        }
        this.updateConvoyVisual(convoy, vis);
      }
      for (const [id, vis] of this.convoyVisuals.entries()) {
        if (!activeIds.has(id)) {
          vis.container.destroy();
          this.convoyVisuals.delete(id);
        }
      }
    }
    createConvoyVisual(convoy) {
      const container = this.add.container(0, 0).setDepth(20);
      const key = convoy.mode === "barge" ? "river_barge" : "ox_wagon";
      const scale = convoy.mode === "barge" ? 0.44 : 0.4;
      const sandbarSprite = convoy.mode === "barge" ? this.add.image(0, 14, "sandbar").setScale(0.46).setVisible(false) : void 0;
      const sprite = this.add.image(0, 0, key).setScale(scale);
      const badge = this.add.text(0, -48, "", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "15px",
        color: "#fff8e0",
        backgroundColor: "#2a180d",
        padding: { x: 7, y: 3 }
      }).setOrigin(0.5);
      const hitZone = this.add.zone(0, 0, 120, 100).setInteractive({ useHandCursor: true });
      hitZone.on("pointerdown", () => {
        if (convoy.trappedBySandbar && this.sim) {
          this.sim.dredgeSandbar(convoy.id);
        }
      });
      if (sandbarSprite) container.add(sandbarSprite);
      container.add([sprite, badge, hitZone]);
      return { container, sprite, sandbarSprite, badge, hitZone };
    }
    updateConvoyVisual(convoy, vis) {
      const curve = convoy.mode === "barge" ? this.riverCurve : this.roadCurve;
      const pos = curve.getPoint(import_phaser.default.Math.Clamp(convoy.progress, 0, 1));
      const tangent = curve.getTangent(import_phaser.default.Math.Clamp(convoy.progress, 0, 1));
      vis.container.setPosition(pos.x, pos.y);
      vis.sprite.setFlipX(tangent.x < 0);
      if (convoy.trappedBySandbar) {
        vis.sandbarSprite?.setVisible(true);
        vis.badge.setText("\u{1F38B} SANDBAR! Tap (-3h)");
        vis.badge.setBackgroundColor("#9e2b14");
        vis.badge.setColor("#fff5d6");
      } else {
        vis.sandbarSprite?.setVisible(false);
        const cargoLabel = `${convoy.stone > 0 ? `${convoy.stone}\u{1FAA8}` : ""}${convoy.gold > 0 ? ` ${convoy.gold}\u2728` : ""}`.trim();
        vis.badge.setText(convoy.hydrated ? `\u{1F4A7} ${cargoLabel}` : cargoLabel);
        vis.badge.setBackgroundColor("#2a180d");
        vis.badge.setColor(convoy.hydrated ? "#7ee3bd" : "#fff4da");
      }
    }
    update(_time, delta) {
      const dt = delta / 1e3;
      this.ambientTime += dt;
      this.drawRiverShimmer(this.ambientTime);
      if (this.ambientBarge.visible) {
        const tB = this.ambientTime * 0.06 % 1;
        const pB = this.riverCurve.getPoint(tB);
        const tanB = this.riverCurve.getTangent(tB);
        this.ambientBarge.setPosition(pB.x, pB.y + Math.sin(this.ambientTime * 3) * 3);
        this.ambientBarge.setFlipX(tanB.x < 0);
        const tW = (this.ambientTime * 0.045 + 0.35) % 1;
        const pW = this.roadCurve.getPoint(tW);
        const tanW = this.roadCurve.getTangent(tW);
        this.ambientWagon.setPosition(pW.x, pW.y);
        this.ambientWagon.setFlipX(tanW.x < 0);
      }
      if (this.sim) {
        this.sim.step(dt);
        for (const convoy of this.sim.state.convoys) {
          const vis = this.convoyVisuals.get(convoy.id);
          if (vis && convoy.mode === "barge") {
            vis.sprite.y = convoy.trappedBySandbar ? 0 : Math.sin(this.ambientTime * 4 + convoy.id) * 3;
            if (convoy.trappedBySandbar) {
              const pulse = 1 + Math.sin(this.ambientTime * 8) * 0.06;
              vis.badge.setScale(pulse);
            } else {
              vis.badge.setScale(1);
            }
          }
        }
      }
    }
    drawRiverShimmer(t) {
      this.shimmerGfx.clear();
      const isLow = this.sim?.state.waterLevel === "LOW";
      const shimmerColor = isLow ? 14271115 : 12120314;
      const alpha = isLow ? 0.25 : 0.38;
      this.shimmerGfx.lineStyle(3, shimmerColor, alpha);
      for (let i = 0; i < 8; i++) {
        const u = (i / 8 + t * (isLow ? 0.015 : 0.04)) % 0.96;
        const p1 = this.riverCurve.getPoint(u);
        const p2 = this.riverCurve.getPoint(Math.min(0.99, u + 0.03));
        this.shimmerGfx.beginPath();
        this.shimmerGfx.moveTo(p1.x, p1.y);
        this.shimmerGfx.lineTo(p2.x, p2.y);
        this.shimmerGfx.strokePath();
      }
    }
    spawnFloatingText(x, y, text, color) {
      const label = this.add.text(x, y, text, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "20px",
        color,
        stroke: "#24140a",
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(35);
      this.tweens.add({
        targets: label,
        y: y - 54,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.Out",
        onComplete: () => label.destroy()
      });
    }
    spawnCeremonyBurst(x, y) {
      for (let i = 0; i < 20; i++) {
        const angle = Math.PI * 2 * i / 20;
        const dist = 60 + i % 4 * 26;
        const dot = this.add.circle(x, y, 6 + i % 3 * 2, i % 2 === 0 ? 16768875 : 16033846).setDepth(34);
        this.tweens.add({
          targets: dot,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist - 20,
          alpha: 0,
          scale: 0.2,
          duration: 1100,
          ease: "Quad.Out",
          onComplete: () => dot.destroy()
        });
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var CEREMONIES = [
    {
      index: 0,
      name: "Ceremony I: Foundation",
      stoneRequired: 4,
      goldRequired: 2,
      deadlineDay: 6,
      stupaStageAfter: 1
    },
    {
      index: 1,
      name: "Ceremony II: Terrace",
      stoneRequired: 6,
      goldRequired: 4,
      deadlineDay: 13,
      stupaStageAfter: 2
    },
    {
      index: 2,
      name: "Ceremony III: Golden Spire",
      stoneRequired: 8,
      goldRequired: 6,
      deadlineDay: 20,
      stupaStageAfter: 2
    }
  ];
  var ValleySimulation = class extends eventemitter3_default {
    state;
    nextConvoyId = 1;
    bargesLaunched = 0;
    rngSeed = 1364;
    constructor() {
      super();
      this.state = this.createInitialState("title");
    }
    createInitialState(screen) {
      return {
        screen,
        paused: false,
        day: 1,
        hoursLeft: 12,
        maxHoursPerDay: 12,
        season: "wet",
        waterLevel: "HIGH",
        weirIntegrity: 90,
        resources: {
          grain: 8,
          water: 6,
          fuel: 6,
          stoneDepot: 2,
          goldDepot: 1
        },
        ceremonyIndex: 0,
        deliveredStone: 0,
        deliveredGold: 0,
        stupaStage: 0,
        hydrateOxen: true,
        convoys: [],
        score: 0,
        sandbarsDredged: 0,
        bargesDelivered: 0,
        wagonsDelivered: 0,
        weirRepairs: 0,
        unlockedLessons: [],
        tutorialActive: screen === "playing",
        tutorialStep: 0,
        endReason: ""
      };
    }
    rand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    getCurrentCeremony() {
      return CEREMONIES[Math.min(this.state.ceremonyIndex, CEREMONIES.length - 1)];
    }
    startNewGame(withTutorial = true) {
      this.nextConvoyId = 1;
      this.bargesLaunched = 0;
      this.rngSeed = 1364;
      this.state = this.createInitialState("playing");
      this.state.tutorialActive = withTutorial;
      this.state.tutorialStep = 0;
      this.state.paused = false;
      this.emit("stateChanged", this.state);
    }
    advanceTutorial() {
      if (!this.state.tutorialActive) return;
      this.emit("sfx", "click");
      if (this.state.tutorialStep < 3) {
        this.state.tutorialStep += 1;
      } else {
        this.state.tutorialActive = false;
        this.state.paused = false;
        this.emit("toast", "Day 1 begins! Try launching a River Barge or crafting supplies.");
      }
      this.emit("stateChanged", this.state);
    }
    skipTutorial() {
      if (!this.state.tutorialActive) return;
      this.state.tutorialActive = false;
      this.state.paused = false;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    setPaused(paused) {
      this.state.paused = paused;
      this.emit("stateChanged", this.state);
    }
    toggleHydrateOxen() {
      this.state.hydrateOxen = !this.state.hydrateOxen;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    triggerLessonOnce(lessonId) {
      if (this.state.unlockedLessons.includes(lessonId)) return;
      this.state.unlockedLessons.push(lessonId);
      this.state.paused = true;
      this.emit("lessonTriggered", lessonId);
      this.emit("stateChanged", this.state);
    }
    spendHours(hours) {
      if (this.state.hoursLeft < hours) {
        this.emit("toast", `Need ${hours}h of daylight! Tap Next Dawn to rest & harvest.`);
        this.emit("sfx", "alert");
        return false;
      }
      this.state.hoursLeft = Math.max(0, +(this.state.hoursLeft - hours).toFixed(2));
      return true;
    }
    maintainWeir() {
      if (this.state.screen !== "playing") return false;
      if (this.state.resources.grain < 1) {
        this.emit("toast", "Need 1 Grain to feed weir repair crews.");
        this.emit("sfx", "alert");
        return false;
      }
      if (!this.spendHours(2)) return false;
      this.state.resources.grain -= 1;
      this.state.weirIntegrity = Math.min(100, this.state.weirIntegrity + 30);
      this.state.resources.water += 2;
      this.state.weirRepairs += 1;
      this.state.score += 35;
      this.emit("sfx", "weir");
      this.emit("floatingText", { site: "weir", text: "+30% Weir  +2\u{1F4A7}", color: "#7ee3bd" });
      this.emit("toast", "Kyaukse Weir reinforced! Canal flow and Water Tokens restored.");
      this.triggerLessonOnce("weir");
      this.checkAutoDawn();
      this.emit("stateChanged", this.state);
      return true;
    }
    gatherFuel() {
      if (this.state.screen !== "playing") return false;
      if (!this.spendHours(2)) return false;
      this.state.resources.fuel += 4;
      this.state.score += 15;
      this.emit("sfx", "craft");
      this.emit("floatingText", { site: "kiln", text: "+4\u{1FAB5} Kiln Fuel", color: "#f6c65b" });
      this.checkAutoDawn();
      this.emit("stateChanged", this.state);
      return true;
    }
    craftSandstone() {
      if (this.state.screen !== "playing") return false;
      if (this.state.resources.grain < 2 || this.state.resources.fuel < 2) {
        this.emit("toast", "Need 2 Grain and 2 Kiln Fuel to fire Polished Sandstone.");
        this.emit("sfx", "alert");
        return false;
      }
      if (!this.spendHours(2)) return false;
      this.state.resources.grain -= 2;
      this.state.resources.fuel -= 2;
      this.state.resources.stoneDepot += 2;
      this.state.score += 45;
      this.emit("sfx", "craft");
      this.emit("floatingText", { site: "kiln", text: "+2\u{1FAA8} Sandstone", color: "#ffd98a" });
      this.triggerLessonOnce("kiln_patronage");
      this.checkAutoDawn();
      this.emit("stateChanged", this.state);
      return true;
    }
    patronizeArtisans() {
      if (this.state.screen !== "playing") return false;
      if (this.state.resources.grain < 2 || this.state.resources.fuel < 1) {
        this.emit("toast", "Need 2 Grain and 1 Kiln Fuel to patronize the Artisan Guild.");
        this.emit("sfx", "alert");
        return false;
      }
      if (!this.spendHours(2)) return false;
      this.state.resources.grain -= 2;
      this.state.resources.fuel -= 1;
      this.state.resources.goldDepot += 2;
      this.state.score += 55;
      this.emit("sfx", "craft");
      this.emit("floatingText", { site: "guild", text: "+2\u2728 Gold Leaf", color: "#ffe57f" });
      this.triggerLessonOnce("kiln_patronage");
      this.checkAutoDawn();
      this.emit("stateChanged", this.state);
      return true;
    }
    packCargoForCeremony(maxUnits) {
      const ceremony = this.getCurrentCeremony();
      let stoneNeed = Math.max(0, ceremony.stoneRequired - this.state.deliveredStone);
      let goldNeed = Math.max(0, ceremony.goldRequired - this.state.deliveredGold);
      for (const c of this.state.convoys) {
        stoneNeed = Math.max(0, stoneNeed - c.stone);
        goldNeed = Math.max(0, goldNeed - c.gold);
      }
      let stone = 0;
      let gold = 0;
      let remaining = maxUnits;
      const takeStoneFirst = Math.min(remaining, this.state.resources.stoneDepot, stoneNeed);
      stone += takeStoneFirst;
      remaining -= takeStoneFirst;
      const takeGoldFirst = Math.min(remaining, this.state.resources.goldDepot, goldNeed);
      gold += takeGoldFirst;
      remaining -= takeGoldFirst;
      if (remaining > 0) {
        const extraStone = Math.min(remaining, this.state.resources.stoneDepot - stone);
        stone += extraStone;
        remaining -= extraStone;
      }
      if (remaining > 0) {
        const extraGold = Math.min(remaining, this.state.resources.goldDepot - gold);
        gold += extraGold;
        remaining -= extraGold;
      }
      this.state.resources.stoneDepot -= stone;
      this.state.resources.goldDepot -= gold;
      return { stone, gold };
    }
    launchBarge() {
      if (this.state.screen !== "playing") return false;
      const totalDepot = this.state.resources.stoneDepot + this.state.resources.goldDepot;
      if (totalDepot <= 0) {
        this.emit("toast", "Craft Sandstone or Gold Leaf first so the barge has cargo!");
        this.emit("sfx", "alert");
        return false;
      }
      if (!this.spendHours(1)) return false;
      const capacity = this.state.waterLevel === "LOW" ? 2 : 3;
      const cargo = this.packCargoForCeremony(capacity);
      const baseSpeed = this.state.waterLevel === "HIGH" ? 0.14 : this.state.waterLevel === "MODERATE" ? 0.1 : 0.055;
      const convoy = {
        id: this.nextConvoyId++,
        mode: "barge",
        stone: cargo.stone,
        gold: cargo.gold,
        progress: 0,
        speed: baseSpeed,
        hydrated: false,
        trappedBySandbar: false,
        sandbarChecked: false
      };
      this.bargesLaunched += 1;
      this.state.convoys.push(convoy);
      this.emit("sfx", "paddle");
      this.emit("floatingText", {
        site: "river",
        text: `\u26F5 Barge: ${cargo.stone}\u{1FAA8} ${cargo.gold}\u2728`,
        color: "#7cdcf0"
      });
      this.checkAutoDawn();
      this.emit("stateChanged", this.state);
      return true;
    }
    dispatchWagon() {
      if (this.state.screen !== "playing") return false;
      const totalDepot = this.state.resources.stoneDepot + this.state.resources.goldDepot;
      if (totalDepot <= 0) {
        this.emit("toast", "Craft Sandstone or Gold Leaf first so the ox-wagon has cargo!");
        this.emit("sfx", "alert");
        return false;
      }
      if (!this.spendHours(1)) return false;
      let hydrated = false;
      if (this.state.hydrateOxen && this.state.resources.water >= 2) {
        this.state.resources.water -= 2;
        hydrated = true;
      } else if (this.state.hydrateOxen && this.state.resources.water < 2) {
        this.emit("toast", "Not enough Water Tokens to hydrate oxen\u2014wagon rolling slowly.");
      }
      const cargo = this.packCargoForCeremony(2);
      const convoy = {
        id: this.nextConvoyId++,
        mode: "wagon",
        stone: cargo.stone,
        gold: cargo.gold,
        progress: 0,
        speed: hydrated ? 0.125 : 0.062,
        hydrated,
        trappedBySandbar: false,
        sandbarChecked: true
      };
      this.state.convoys.push(convoy);
      this.emit("sfx", "wagon");
      this.emit("floatingText", {
        site: "kiln",
        text: hydrated ? "\u{1F402} Hydrated Ox-Wagon!" : "\u{1F402} Ox-Wagon Dispatched",
        color: "#ffbe7d"
      });
      this.triggerLessonOnce("ox_wagon");
      this.checkAutoDawn();
      this.emit("stateChanged", this.state);
      return true;
    }
    dredgeSandbar(convoyId) {
      if (this.state.screen !== "playing") return false;
      const target = convoyId !== void 0 ? this.state.convoys.find((c) => c.id === convoyId && c.trappedBySandbar) : this.state.convoys.find((c) => c.trappedBySandbar);
      if (!target) return false;
      if (!this.spendHours(3)) return false;
      target.trappedBySandbar = false;
      this.state.sandbarsDredged += 1;
      this.state.score += 60;
      this.emit("sfx", "dredge");
      this.emit("floatingText", { site: "river", text: "\u{1F38B} Dredged! -3h", color: "#fff3a8" });
      this.emit("toast", "Bamboo dredge poles cleared the silt! Barge is moving again.");
      this.checkAutoDawn();
      this.emit("stateChanged", this.state);
      return true;
    }
    checkAutoDawn() {
      if (this.state.hoursLeft <= 0.01 && this.state.screen === "playing") {
        this.advanceDawn();
      }
    }
    advanceDawn() {
      if (this.state.screen !== "playing") return;
      this.state.day += 1;
      this.state.hoursLeft = this.state.maxHoursPerDay;
      const prevSeason = this.state.season;
      const { season, waterLevel } = this.computeSeason(this.state.day);
      this.state.season = season;
      this.state.waterLevel = waterLevel;
      const wear = season === "wet" ? 8 : season === "transition" ? 6 : 5;
      this.state.weirIntegrity = Math.max(15, this.state.weirIntegrity - wear);
      const integrityFactor = this.state.weirIntegrity / 100;
      const baseGrain = season === "dry" ? 4 : 6;
      const grainGain = Math.max(2, Math.round(baseGrain * integrityFactor));
      const waterGain = season === "wet" ? 4 : season === "transition" ? 2 : 1;
      this.state.resources.grain += grainGain;
      this.state.resources.water += waterGain;
      this.emit("sfx", "weir");
      this.emit("floatingText", {
        site: "weir",
        text: `Dawn Harvest: +${grainGain}\u{1F33E} +${waterGain}\u{1F4A7}`,
        color: "#a8f0b8"
      });
      for (const c of this.state.convoys) {
        if (c.mode === "barge") {
          c.speed = waterLevel === "HIGH" ? 0.14 : waterLevel === "MODERATE" ? 0.1 : 0.055;
        }
      }
      const ceremony = this.getCurrentCeremony();
      if (this.state.day > ceremony.deadlineDay) {
        this.state.screen = "gameover";
        this.state.paused = true;
        this.state.endReason = `The monks arrived on Day ${ceremony.deadlineDay} for ${ceremony.name}, but the stupa still needed ${Math.max(
          0,
          ceremony.stoneRequired - this.state.deliveredStone
        )} Sandstone and ${Math.max(0, ceremony.goldRequired - this.state.deliveredGold)} Gold Leaf.`;
        this.emit("sfx", "alert");
        this.emit("stateChanged", this.state);
        return;
      }
      if (season === "dry" && prevSeason !== "dry") {
        this.emit("sfx", "alert");
        this.triggerLessonOnce("drought");
      } else if (ceremony.deadlineDay - this.state.day === 1) {
        this.emit("toast", `Monks arrive tomorrow for ${ceremony.name}!`);
      }
      this.emit("stateChanged", this.state);
    }
    computeSeason(day) {
      if (day <= 6) return { season: "wet", waterLevel: "HIGH" };
      if (day <= 8) return { season: "transition", waterLevel: "MODERATE" };
      if (day <= 14) return { season: "dry", waterLevel: "LOW" };
      if (day <= 16) return { season: "transition", waterLevel: "MODERATE" };
      return { season: "wet", waterLevel: "HIGH" };
    }
    step(dtSeconds) {
      if (this.state.screen !== "playing" || this.state.paused) return;
      const dt = Math.min(dtSeconds, 0.25);
      this.state.hoursLeft = Math.max(0, this.state.hoursLeft - dt * 0.14);
      const completed = [];
      for (const convoy of this.state.convoys) {
        if (convoy.trappedBySandbar) continue;
        convoy.progress = Math.min(1, convoy.progress + convoy.speed * dt);
        if (convoy.mode === "barge" && !convoy.sandbarChecked && convoy.progress >= 0.42) {
          convoy.sandbarChecked = true;
          const sandbarChance = this.state.waterLevel === "LOW" ? 0.78 : this.state.waterLevel === "MODERATE" ? 0.48 : this.bargesLaunched === 2 ? 1 : 0.2;
          if (this.rand() < sandbarChance) {
            convoy.trappedBySandbar = true;
            this.emit("sfx", "alert");
            this.emit("sandbarSpawned", convoy);
            this.emit("toast", "River sandbar! Tap the trapped barge to dredge with bamboo poles (-3h).");
            this.triggerLessonOnce("sandbar");
          }
        }
        if (convoy.progress >= 1) {
          completed.push(convoy);
        }
      }
      if (completed.length > 0) {
        for (const convoy of completed) {
          this.state.convoys = this.state.convoys.filter((c) => c.id !== convoy.id);
          this.state.deliveredStone += convoy.stone;
          this.state.deliveredGold += convoy.gold;
          this.state.score += (convoy.stone + convoy.gold) * 40;
          if (convoy.mode === "barge") this.state.bargesDelivered += 1;
          else this.state.wagonsDelivered += 1;
          this.emit("convoyDelivered", convoy);
          this.emit("floatingText", {
            site: "stupa",
            text: `Delivered +${convoy.stone}\u{1FAA8} +${convoy.gold}\u2728`,
            color: "#ffe885"
          });
          this.emit("sfx", "chime");
          this.checkCeremonyCompletion();
        }
      }
      if (this.state.hoursLeft <= 0.01 && this.state.screen === "playing") {
        this.advanceDawn();
      } else {
        this.emit("stateChanged", this.state);
      }
    }
    checkCeremonyCompletion() {
      const ceremony = this.getCurrentCeremony();
      if (this.state.deliveredStone >= ceremony.stoneRequired && this.state.deliveredGold >= ceremony.goldRequired) {
        const daysEarly = Math.max(0, ceremony.deadlineDay - this.state.day);
        this.state.score += 250 + daysEarly * 50;
        this.state.stupaStage = ceremony.stupaStageAfter;
        this.state.deliveredStone -= ceremony.stoneRequired;
        this.state.deliveredGold -= ceremony.goldRequired;
        this.emit("sfx", "chime");
        this.emit("ceremonyComplete", ceremony);
        this.emit("floatingText", {
          site: "stupa",
          text: `\u2726 ${ceremony.name} Complete! \u2726`,
          color: "#ffe57f"
        });
        if (this.state.ceremonyIndex >= CEREMONIES.length - 1) {
          this.state.screen = "victory";
          this.state.paused = true;
          this.state.endReason = "All three Dedication Ceremonies succeeded! Bagan\u2019s golden spire shines over the Irrawaddy valley.";
        } else {
          this.state.ceremonyIndex += 1;
          this.state.resources.grain += 3;
          this.state.resources.water += 2;
          this.triggerLessonOnce("ceremony");
        }
      }
    }
  };

  // src/education.ts
  var TUTORIAL_STEPS = [
    {
      kicker: "STEP 1 OF 4 \u2022 YOUR ROYAL DUTY",
      title: "Welcome, Irrawaddy Logistics Steward!",
      body: "Central Myanmar\u2019s Bagan heartland sits in a hot dry zone. Your job is to link Kyaukse\u2019s lush irrigated rice bowls (on the right) to Bagan\u2019s golden stupa construction site (top-left) using the winding Irrawaddy River.",
      vocabTerm: "Logistics",
      vocabDef: "Planning how food, water, tools, and building materials move from where they are made to where they are needed on time.",
      tip: "Complete 3 Dedication Ceremonies before the monks arrive to win!"
    },
    {
      kicker: "STEP 2 OF 4 \u2022 SEASONS & WATER GAUGES",
      title: "Read the Riverbank Water Gauges",
      body: "Watch the color-coded wooden posts along the Irrawaddy riverbanks! During the Wet Season (Green/HIGH), river barges glide fast and carry big loads. During the Dry Season Drought (Red/LOW), water drops, sandbars appear, and overland ox-wagons become essential.",
      vocabTerm: "Irrigation & Weir",
      vocabDef: "A weir is a low wooden-and-stone dam across a canal that guides river water into terraced rice paddies so crops grow even in dry months.",
      tip: "Keep Kyaukse Weir integrity high so every dawn brings fresh Grain and Water Tokens."
    },
    {
      kicker: "STEP 3 OF 4 \u2022 CRAFTING & SHIPPING",
      title: "Turn Grain & Fuel into Sandstone & Gold",
      body: "First, use Grain and Kiln Fuel at the Brick Kiln to fire Polished Sandstone Blocks, and patronize the Artisan Guild to hammer Gold Leaf. Then dispatch a River Barge or Ox-Wagon to deliver those materials from your depot to the Bagan Stupa!",
      vocabTerm: "Patronage",
      vocabDef: "Supporting skilled craftspeople with food, shelter, and supplies so they can dedicate their time to intricate art and architecture.",
      tip: "You can tap buildings on the map or use the clean Action Bar along the bottom."
    },
    {
      kicker: "STEP 4 OF 4 \u2022 DAYTIME HOURS & SANDBARS",
      title: "Budget Your 12 Daytime Hours",
      body: "Every day gives you 12 Daytime Hours. Actions cost hours, and sudden river sandbars can trap barges\u2014tap a trapped barge to clear the silt with bamboo dredge poles (-3h). When hours run low, tap Next Dawn to harvest Kyaukse\u2019s crops!",
      vocabTerm: "Dredging",
      vocabDef: "Scooping or pushing away shallow river mud and silt so cargo boats can pass safely without running aground.",
      tip: "Ready to lead the valley? Click Start Managing to begin Day 1!"
    }
  ];
  var EDUCATIONAL_LESSONS = {
    weir: {
      id: "weir",
      kicker: "IRRIGATION ENGINEERING",
      title: "Maintaining the Kyaukse Weir",
      body: "Floodwaters and river silt slowly wear down Kyaukse\u2019s timber sluice gates. Repairing the weir restores steady canal flow, boosting both tomorrow\u2019s rice harvest and your stored Water Tokens.",
      vocabTerm: "Weir (Sluice Dam)",
      vocabDef: "A low barrier built across a stream or canal that raises water height gently so gravity pulls water into side irrigation ditches.",
      realWorld: "Real-World Connection: Modern farmers and water engineers inspect dams, canals, and reservoirs every season so one dry week doesn\u2019t ruin an entire harvest."
    },
    drought: {
      id: "drought",
      kicker: "SEASONAL CLIMATE SHIFT",
      title: "Dry Season Drought Has Arrived!",
      body: "The monsoon rains have stopped and the Irrawaddy water level has dropped to LOW (Red on the riverbank gauges). River barges now move slowly, carry less cargo, and frequently get stuck on shallow sandbars!",
      vocabTerm: "Water Budget",
      vocabDef: "Tracking how much water you collect versus how much you spend on crops, people, and livestock during dry months.",
      realWorld: "Real-World Connection: When rivers drop during droughts\u2014from the Irrawaddy to the Mississippi\u2014cargo ships must lighten loads or shift freight to land trucks and trains."
    },
    ox_wagon: {
      id: "ox_wagon",
      kicker: "OVERLAND TRADE-OFFS",
      title: "Dry-Zone Ox-Wagons & Hydration",
      body: "When the river is too shallow, wooden ox-carts follow the dusty western caravan road. They never hit sandbars, but hauling heavy sandstone in dry heat is slow unless you spend Water Tokens to keep your oxen hydrated and strong.",
      vocabTerm: "Trade-off",
      vocabDef: "Giving up one valuable resource (Water Tokens) to gain another advantage (faster overland delivery speed).",
      realWorld: "Real-World Connection: Every supply chain balances cost, speed, and reliability\u2014choosing between cheaper water shipping and faster, weather-proof land routes."
    },
    sandbar: {
      id: "sandbar",
      kicker: "RIVER HAZARD ALERT",
      title: "Barge Trapped on a River Sandbar!",
      body: "Moving river water drops sand and silt into hidden shallow mounds. Your barge has run aground! Tap the flashing barge on the river (or the red Dredge button) to send crewmen with manual bamboo dredge poles.",
      vocabTerm: "Sandbar & Dredging",
      vocabDef: "A sandbar is a ridge of sand built up by river currents. Dredging clears that silt away, but manual bamboo dredging takes 3 precious daytime hours.",
      realWorld: "Real-World Connection: Port authorities around the world continuously dredge shipping channels so vital food and supply ships don\u2019t get stranded."
    },
    kiln_patronage: {
      id: "kiln_patronage",
      kicker: "CRAFT & SUPPLY CHAIN",
      title: "Kiln Fuel & Artisan Patronage",
      body: "Monument building depends on agriculture! Kyaukse grain feeds brickmakers and gold-leaf artisans, while dry-zone firewood fuels the terracotta kilns that bake bricks and prepare sandstone.",
      vocabTerm: "Kiln & Patronage",
      vocabDef: "A kiln is a high-heat clay oven for firing bricks and stone. Patronage means funding and feeding skilled artisans so they can craft fine gold leaf.",
      realWorld: "Real-World Connection: Large engineering projects rely on an invisible web of energy (fuel), food, raw materials, and skilled workers working in sync."
    },
    ceremony: {
      id: "ceremony",
      kicker: "DEDICATION MILESTONE",
      title: "Monks Arrive for the Dedication Ceremony!",
      body: "Brass temple chimes echo across the valley! Delivering polished sandstone and gold leaf before the deadline lets Bagan\u2019s builders complete this terrace on schedule and celebrate with the community.",
      vocabTerm: "Supply-Chain Quota",
      vocabDef: "A specific target amount of materials that must arrive at a destination before a fixed deadline.",
      realWorld: "Real-World Connection: Hospitals, schools, and construction teams use milestone schedules to make sure critical supplies arrive before opening day."
    }
  };

  // src/ui.ts
  function byId(id) {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing DOM element #${id}`);
    return el;
  }
  var ValleyUI = class {
    sim;
    audio;
    titleOverlay = byId("title-overlay");
    hudRoot = byId("hud-root");
    modalRoot = byId("modal-root");
    modalKicker = byId("modal-kicker");
    modalTitle = byId("modal-title");
    modalBody = byId("modal-body");
    modalFooter = byId("modal-footer");
    tutorialStrip = byId("tutorial-strip");
    tutStepTitle = byId("tut-step-title");
    tutStepBody = byId("tut-step-body");
    tutNextBtn = byId("btn-tut-next");
    sandbarBanner = byId("sandbar-banner");
    toastBox = byId("toast-box");
    toastTimer = null;
    activeModalType = "none";
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindControls();
      this.bindKeyboard();
      this.bindSimulationEvents();
      this.updateHintCopy();
    }
    updateHintCopy() {
      const isCoarse = window.matchMedia?.("(pointer: coarse)")?.matches;
      const hint = document.getElementById("title-hint");
      if (hint) {
        hint.textContent = isCoarse ? "Tap landmarks, trapped barges, and the bottom steward bar to guide the valley" : "Click landmarks, trapped barges, or the bottom steward bar to guide the valley";
      }
    }
    bindControls() {
      byId("btn-start").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.audio.play("chime", 0.55);
        this.titleOverlay.classList.add("hidden");
        this.hudRoot.classList.remove("hidden");
        this.sim.startNewGame(true);
      });
      byId("btn-tut-skip").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.skipTutorial();
      });
      byId("btn-tut-next").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.advanceTutorial();
      });
      byId("act-weir").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.maintainWeir();
      });
      byId("act-fuel").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.gatherFuel();
      });
      byId("act-stone").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.craftSandstone();
      });
      byId("act-gold").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.patronizeArtisans();
      });
      byId("act-barge").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.launchBarge();
      });
      byId("act-wagon").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.dispatchWagon();
      });
      byId("act-hydrate").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.toggleHydrateOxen();
      });
      byId("act-nextday").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.advanceDawn();
      });
      byId("btn-dredge-quick").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.sim.dredgeSandbar();
      });
      byId("btn-guide").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.audio.play("click", 0.5);
        this.showFieldGuide();
      });
      byId("btn-pause").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.audio.play("click", 0.5);
        this.sim.setPaused(!this.sim.state.paused);
      });
      byId("btn-mute").addEventListener("click", () => {
        void this.audio.unlockAndStart();
        const muted = this.audio.toggleMute();
        byId("btn-mute").textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
    }
    bindKeyboard() {
      window.addEventListener("keydown", (e) => {
        if (this.sim.state.screen !== "playing" || this.activeModalType !== "none") return;
        const key = e.key.toLowerCase();
        if (key === "1") this.sim.maintainWeir();
        else if (key === "2") this.sim.gatherFuel();
        else if (key === "3") this.sim.craftSandstone();
        else if (key === "4") this.sim.patronizeArtisans();
        else if (key === "5" || key === " ") {
          e.preventDefault();
          this.sim.launchBarge();
        } else if (key === "6") this.sim.dispatchWagon();
        else if (key === "d") this.sim.dredgeSandbar();
        else if (key === "n") this.sim.advanceDawn();
      });
    }
    bindSimulationEvents() {
      this.sim.on("stateChanged", (state) => this.render(state));
      this.sim.on("sfx", (key) => this.audio.play(key));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("lessonTriggered", (lessonId) => this.showLessonModal(lessonId));
    }
    showToast(msg) {
      this.toastBox.textContent = msg;
      this.toastBox.classList.remove("hidden");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastBox.classList.add("hidden");
      }, 3200);
    }
    render(state) {
      if (state.screen === "title") {
        this.titleOverlay.classList.remove("hidden");
        this.hudRoot.classList.add("hidden");
        this.closeModal();
        return;
      }
      this.titleOverlay.classList.add("hidden");
      if (this.activeModalType === "none" && state.screen === "playing") {
        this.hudRoot.classList.remove("hidden");
      } else {
        this.hudRoot.classList.add("hidden");
      }
      const seasonEl = byId("hud-season");
      const seasonText = state.season === "wet" ? "Wet Season" : state.season === "transition" ? "Receding River" : "Dry Drought";
      byId("val-season").textContent = seasonText;
      seasonEl.className = `pill pill-season ${state.season === "dry" ? "season-dry" : "season-wet"}`;
      const waterEl = byId("hud-water");
      byId("val-water").textContent = state.waterLevel;
      waterEl.className = `pill pill-water ${state.waterLevel === "HIGH" ? "water-high" : state.waterLevel === "MODERATE" ? "water-mod" : "water-low"}`;
      byId("val-day").textContent = String(state.day);
      byId("val-hours").textContent = `${Math.ceil(state.hoursLeft)}h left`;
      const ceremony = CEREMONIES[Math.min(state.ceremonyIndex, CEREMONIES.length - 1)];
      const daysLeft = Math.max(0, ceremony.deadlineDay - state.day);
      byId("val-ceremony-name").textContent = ceremony.name;
      byId("val-ceremony-days").textContent = daysLeft === 0 ? "Monks Today!" : `${daysLeft}d left`;
      const stoneChip = byId("val-quota-stone");
      stoneChip.textContent = `\u{1FAA8} ${state.deliveredStone}/${ceremony.stoneRequired}`;
      stoneChip.classList.toggle("done", state.deliveredStone >= ceremony.stoneRequired);
      const goldChip = byId("val-quota-gold");
      goldChip.textContent = `\u2728 ${state.deliveredGold}/${ceremony.goldRequired}`;
      goldChip.classList.toggle("done", state.deliveredGold >= ceremony.goldRequired);
      byId("val-score").textContent = `\u2605 ${state.score}`;
      byId("res-grain").textContent = String(state.resources.grain);
      byId("res-water").textContent = String(state.resources.water);
      byId("res-fuel").textContent = String(state.resources.fuel);
      byId("res-stone").textContent = String(state.resources.stoneDepot);
      byId("res-gold").textContent = String(state.resources.goldDepot);
      byId("res-weir").textContent = `${Math.round(state.weirIntegrity)}%`;
      byId("btn-pause").textContent = state.paused ? "\u25B6" : "\u23F8";
      const depotTotal = state.resources.stoneDepot + state.resources.goldDepot;
      byId("act-weir").disabled = state.hoursLeft < 2 || state.resources.grain < 1;
      byId("act-fuel").disabled = state.hoursLeft < 2;
      byId("act-stone").disabled = state.hoursLeft < 2 || state.resources.grain < 2 || state.resources.fuel < 2;
      byId("act-gold").disabled = state.hoursLeft < 2 || state.resources.grain < 2 || state.resources.fuel < 1;
      byId("act-barge").disabled = state.hoursLeft < 1 || depotTotal <= 0;
      byId("act-wagon").disabled = state.hoursLeft < 1 || depotTotal <= 0;
      byId("cost-barge").textContent = state.waterLevel === "LOW" ? "1h \u2022 Shallow (Max 2)" : "1h \u2022 Fast (Max 3)";
      const hydrateBtn = byId("act-hydrate");
      hydrateBtn.setAttribute("aria-pressed", state.hydrateOxen ? "true" : "false");
      byId("cost-hydrate").textContent = state.hydrateOxen ? "ON (-2\u{1F4A7} \u2022 2\xD7 Speed)" : "OFF (0\u{1F4A7} \u2022 Slow)";
      const trapped = state.convoys.filter((c) => c.trappedBySandbar);
      if (trapped.length > 0 && state.screen === "playing") {
        this.sandbarBanner.classList.remove("hidden");
        byId("sandbar-text").textContent = `\u26A0 ${trapped.length} river barge trapped on a sandbar!`;
      } else {
        this.sandbarBanner.classList.add("hidden");
      }
      if (state.tutorialActive && state.screen === "playing" && trapped.length === 0) {
        const step = TUTORIAL_STEPS[state.tutorialStep] ?? TUTORIAL_STEPS[0];
        this.tutStepTitle.textContent = `${step.kicker}: ${step.title}`;
        this.tutStepBody.textContent = `${step.vocabTerm} \u2014 ${step.vocabDef} (${step.tip})`;
        this.tutNextBtn.textContent = state.tutorialStep >= TUTORIAL_STEPS.length - 1 ? "Done \u2713" : "Next \u2192";
        this.tutorialStrip.classList.remove("hidden");
      } else {
        this.tutorialStrip.classList.add("hidden");
      }
      if (state.screen === "victory" || state.screen === "gameover") {
        if (this.activeModalType !== "end") {
          this.showEndModal(state);
        }
      }
    }
    openModal() {
      this.hudRoot.classList.add("hidden");
      this.modalRoot.classList.remove("hidden");
    }
    showLessonModal(lessonId) {
      const lesson = EDUCATIONAL_LESSONS[lessonId];
      if (!lesson) return;
      this.activeModalType = "lesson";
      this.modalKicker.textContent = lesson.kicker;
      this.modalTitle.textContent = lesson.title;
      this.modalBody.innerHTML = `
      <p>${lesson.body}</p>
      <div class="edu-vocab"><strong>Plain-Language Definition \u2014 ${lesson.vocabTerm}:</strong> ${lesson.vocabDef}</div>
      <div class="edu-realworld">${lesson.realWorld}</div>
    `;
      this.modalFooter.innerHTML = "";
      const okBtn = document.createElement("button");
      okBtn.className = "btn-primary";
      okBtn.type = "button";
      okBtn.textContent = "Got It \u2014 Continue";
      okBtn.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        this.closeModal();
        this.sim.setPaused(false);
      });
      this.modalFooter.append(okBtn);
      this.openModal();
    }
    showFieldGuide() {
      this.sim.setPaused(true);
      this.activeModalType = "guide";
      this.modalKicker.textContent = "K\u201312 STEWARD FIELD GUIDE";
      this.modalTitle.textContent = "Irrawaddy Logistics Glossary";
      const items = Object.values(EDUCATIONAL_LESSONS).map(
        (l) => `
        <div class="glossary-item">
          <strong>${l.vocabTerm}:</strong> ${l.vocabDef}
          <br /><span style="color:#2c788a;font-size:13px;">${l.realWorld}</span>
        </div>`
      ).join("");
      this.modalBody.innerHTML = `
      <p>Plain-language definitions connecting Bagan\u2019s ancient dry-zone engineering to modern supply chains and water budgeting:</p>
      <div class="glossary-list">${items}</div>
    `;
      this.modalFooter.innerHTML = "";
      const closeBtn = document.createElement("button");
      closeBtn.className = "btn-primary";
      closeBtn.type = "button";
      closeBtn.textContent = "Resume Valley";
      closeBtn.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        this.closeModal();
        this.sim.setPaused(false);
      });
      this.modalFooter.append(closeBtn);
      this.openModal();
    }
    showEndModal(state) {
      this.activeModalType = "end";
      const isWin = state.screen === "victory";
      this.modalKicker.textContent = isWin ? "ROYAL COMMENDATION" : "CEREMONY DELAYED";
      this.modalTitle.textContent = isWin ? "Bagan\u2019s Golden Spire Shines!" : "The Monks Arrived Too Soon";
      this.modalBody.innerHTML = `
      <p>${state.endReason}</p>
      <div class="report-grid">
        <div class="report-stat"><span>Steward Score</span><strong>${state.score}</strong></div>
        <div class="report-stat"><span>Days Managed</span><strong>Day ${state.day}</strong></div>
        <div class="report-stat"><span>Barges / Wagons</span><strong>${state.bargesDelivered} \u26F5 / ${state.wagonsDelivered} \u{1F402}</strong></div>
        <div class="report-stat"><span>Sandbars Dredged</span><strong>${state.sandbarsDredged} \u{1F38B}</strong></div>
      </div>
      <div class="edu-realworld">
        <strong>Real-World Reflection:</strong> Just like ancient Bagan\u2019s stewards, modern engineers balance seasonal water budgets, canal maintenance, and backup land transport so communities thrive through both floods and droughts.
      </div>
    `;
      this.modalFooter.innerHTML = "";
      const retryBtn = document.createElement("button");
      retryBtn.className = "btn-primary";
      retryBtn.type = "button";
      retryBtn.textContent = isWin ? "Play Again" : "Try Again";
      retryBtn.addEventListener("click", () => {
        this.audio.play("chime", 0.55);
        this.closeModal();
        this.sim.startNewGame(false);
      });
      this.modalFooter.append(retryBtn);
      this.openModal();
    }
    closeModal() {
      this.activeModalType = "none";
      this.modalRoot.classList.add("hidden");
      if (this.sim.state.screen === "playing") {
        this.hudRoot.classList.remove("hidden");
      }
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
    const sim = new ValleySimulation();
    const audio = new ValleyAudio();
    const scene = new ValleyScene();
    scene.bindSimulation(sim);
    const ui = new ValleyUI(sim, audio);
    ui.render(sim.state);
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#24160e",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scene: [scene]
    };
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        const s = sim.state;
        return {
          screen: s.screen,
          score: s.score,
          day: s.day,
          hoursLeft: s.hoursLeft,
          season: s.season,
          waterLevel: s.waterLevel,
          weirIntegrity: s.weirIntegrity,
          ceremonyIndex: s.ceremonyIndex,
          deliveredStone: s.deliveredStone,
          deliveredGold: s.deliveredGold,
          activeConvoys: s.convoys.length,
          trappedBarges: s.convoys.filter((c) => c.trappedBySandbar).length,
          tutorialActive: s.tutorialActive,
          resources: { ...s.resources },
          player: { x: 512, y: 512 }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      start() {
        sim.startNewGame(false);
      },
      skipTutorial() {
        sim.skipTutorial();
      },
      triggerAction(action) {
        switch (action) {
          case "weir":
            return sim.maintainWeir();
          case "fuel":
            return sim.gatherFuel();
          case "stone":
            return sim.craftSandstone();
          case "gold":
            return sim.patronizeArtisans();
          case "barge":
            return sim.launchBarge();
          case "wagon":
            return sim.dispatchWagon();
          case "dredge":
            return sim.dredgeSandbar();
          case "dawn":
            sim.advanceDawn();
            return true;
          default:
            return false;
        }
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVdOYlBDaS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvVmFsbGV5U2NlbmUudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvZWR1Y2F0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgVmFsbGV5QXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFZhbGxleVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvVmFsbGV5U2NlbmUnO1xuaW1wb3J0IHsgVmFsbGV5U2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBWYWxsZXlVSSB9IGZyb20gJy4vdWknO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgY2xlYW5seSBpZiBmb250IEFQSSB1bmF2YWlsYWJsZVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBWYWxsZXlTaW11bGF0aW9uKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IFZhbGxleUF1ZGlvKCk7XG4gIGNvbnN0IHNjZW5lID0gbmV3IFZhbGxleVNjZW5lKCk7XG4gIHNjZW5lLmJpbmRTaW11bGF0aW9uKHNpbSk7XG5cbiAgY29uc3QgdWkgPSBuZXcgVmFsbGV5VUkoc2ltLCBhdWRpbyk7XG4gIHVpLnJlbmRlcihzaW0uc3RhdGUpO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzI0MTYwZScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBwaGFzZXJHYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzID0gc2ltLnN0YXRlO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NyZWVuOiBzLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHMuc2NvcmUsXG4gICAgICAgIGRheTogcy5kYXksXG4gICAgICAgIGhvdXJzTGVmdDogcy5ob3Vyc0xlZnQsXG4gICAgICAgIHNlYXNvbjogcy5zZWFzb24sXG4gICAgICAgIHdhdGVyTGV2ZWw6IHMud2F0ZXJMZXZlbCxcbiAgICAgICAgd2VpckludGVncml0eTogcy53ZWlySW50ZWdyaXR5LFxuICAgICAgICBjZXJlbW9ueUluZGV4OiBzLmNlcmVtb255SW5kZXgsXG4gICAgICAgIGRlbGl2ZXJlZFN0b25lOiBzLmRlbGl2ZXJlZFN0b25lLFxuICAgICAgICBkZWxpdmVyZWRHb2xkOiBzLmRlbGl2ZXJlZEdvbGQsXG4gICAgICAgIGFjdGl2ZUNvbnZveXM6IHMuY29udm95cy5sZW5ndGgsXG4gICAgICAgIHRyYXBwZWRCYXJnZXM6IHMuY29udm95cy5maWx0ZXIoKGMpID0+IGMudHJhcHBlZEJ5U2FuZGJhcikubGVuZ3RoLFxuICAgICAgICB0dXRvcmlhbEFjdGl2ZTogcy50dXRvcmlhbEFjdGl2ZSxcbiAgICAgICAgcmVzb3VyY2VzOiB7IC4uLnMucmVzb3VyY2VzIH0sXG4gICAgICAgIHBsYXllcjogeyB4OiA1MTIsIHk6IDUxMiB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjEpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCk6IHZvaWQge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpOiB2b2lkIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnQoKTogdm9pZCB7XG4gICAgICBzaW0uc3RhcnROZXdHYW1lKGZhbHNlKTtcbiAgICB9LFxuICAgIHNraXBUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICAgIHNpbS5za2lwVHV0b3JpYWwoKTtcbiAgICB9LFxuICAgIHRyaWdnZXJBY3Rpb24oYWN0aW9uOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICAgIHN3aXRjaCAoYWN0aW9uKSB7XG4gICAgICAgIGNhc2UgJ3dlaXInOlxuICAgICAgICAgIHJldHVybiBzaW0ubWFpbnRhaW5XZWlyKCk7XG4gICAgICAgIGNhc2UgJ2Z1ZWwnOlxuICAgICAgICAgIHJldHVybiBzaW0uZ2F0aGVyRnVlbCgpO1xuICAgICAgICBjYXNlICdzdG9uZSc6XG4gICAgICAgICAgcmV0dXJuIHNpbS5jcmFmdFNhbmRzdG9uZSgpO1xuICAgICAgICBjYXNlICdnb2xkJzpcbiAgICAgICAgICByZXR1cm4gc2ltLnBhdHJvbml6ZUFydGlzYW5zKCk7XG4gICAgICAgIGNhc2UgJ2JhcmdlJzpcbiAgICAgICAgICByZXR1cm4gc2ltLmxhdW5jaEJhcmdlKCk7XG4gICAgICAgIGNhc2UgJ3dhZ29uJzpcbiAgICAgICAgICByZXR1cm4gc2ltLmRpc3BhdGNoV2Fnb24oKTtcbiAgICAgICAgY2FzZSAnZHJlZGdlJzpcbiAgICAgICAgICByZXR1cm4gc2ltLmRyZWRnZVNhbmRiYXIoKTtcbiAgICAgICAgY2FzZSAnZGF3bic6XG4gICAgICAgICAgc2ltLmFkdmFuY2VEYXduKCk7XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdwYWRkbGUnXG4gIHwgJ3dhZ29uJ1xuICB8ICdkcmVkZ2UnXG4gIHwgJ3dlaXInXG4gIHwgJ2NyYWZ0J1xuICB8ICdjaGltZSdcbiAgfCAnYWxlcnQnXG4gIHwgJ2NsaWNrJztcblxuZXhwb3J0IGNsYXNzIFZhbGxleUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzgsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2JhZ2FuX3JpdmVyX3N0ZXdhcmRfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHVubG9ja0FuZFN0YXJ0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF3YWl0IHRoaXMubWdyLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vaXJyYXdhZGR5X2JnbS5tcDMnLFxuICAgICAgICBwYWRkbGU6ICdhc3NldHMvYXVkaW8vc2Z4X3BhZGRsZS53YXYnLFxuICAgICAgICB3YWdvbjogJ2Fzc2V0cy9hdWRpby9zZnhfd2Fnb24ud2F2JyxcbiAgICAgICAgZHJlZGdlOiAnYXNzZXRzL2F1ZGlvL3NmeF9kcmVkZ2Uud2F2JyxcbiAgICAgICAgd2VpcjogJ2Fzc2V0cy9hdWRpby9zZnhfd2Vpci53YXYnLFxuICAgICAgICBjcmFmdDogJ2Fzc2V0cy9hdWRpby9zZnhfY3JhZnQud2F2JyxcbiAgICAgICAgY2hpbWU6ICdhc3NldHMvYXVkaW8vc2Z4X2NoaW1lLndhdicsXG4gICAgICAgIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGVydC53YXYnLFxuICAgICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjQyLCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjcpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5tZ3IucGxheVNmeChrZXksIHsgdm9sdW1lLCBqaXR0ZXI6IDAuMDYgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB0eXBlIHsgVmFsbGV5U2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBDb252b3ksIFdhdGVyTGV2ZWwgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IFdPUkxEX1cgPSAyMDQ4O1xuY29uc3QgV09STERfSCA9IDEwMjQ7XG5cbmludGVyZmFjZSBQb2ludCB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xufVxuXG4vLyBTcGxpbmUgd2F5cG9pbnRzIG1hdGNoaW5nIGFzc2V0cy9iYWNrZ3JvdW5kcy9pcnJhd2FkZHlfdmFsbGV5LnBuZ1xuY29uc3QgUklWRVJfV0FZUE9JTlRTOiBQb2ludFtdID0gW1xuICB7IHg6IDAuNzIgKiBXT1JMRF9XLCB5OiAwLjY2ICogV09STERfSCB9LCAvLyBLeWF1a3NlIFJpdmVyIExhbmRpbmdcbiAgeyB4OiAwLjU4ICogV09STERfVywgeTogMC42NSAqIFdPUkxEX0ggfSxcbiAgeyB4OiAwLjQ0ICogV09STERfVywgeTogMC41OSAqIFdPUkxEX0ggfSxcbiAgeyB4OiAwLjM0ICogV09STERfVywgeTogMC40OCAqIFdPUkxEX0ggfSxcbiAgeyB4OiAwLjMxICogV09STERfVywgeTogMC4zNCAqIFdPUkxEX0ggfSxcbiAgeyB4OiAwLjM3ICogV09STERfVywgeTogMC4yMSAqIFdPUkxEX0ggfSwgLy8gQmFnYW4gUml2ZXIgTGFuZGluZ1xuXTtcblxuY29uc3QgUk9BRF9XQVlQT0lOVFM6IFBvaW50W10gPSBbXG4gIHsgeDogMC4zNSAqIFdPUkxEX1csIHk6IDAuNzggKiBXT1JMRF9IIH0sIC8vIEtpbG4gQ2FyYXZhbiBTdGFydFxuICB7IHg6IDAuMjQgKiBXT1JMRF9XLCB5OiAwLjcwICogV09STERfSCB9LFxuICB7IHg6IDAuMTkgKiBXT1JMRF9XLCB5OiAwLjU2ICogV09STERfSCB9LFxuICB7IHg6IDAuMTUgKiBXT1JMRF9XLCB5OiAwLjM5ICogV09STERfSCB9LFxuICB7IHg6IDAuMTcgKiBXT1JMRF9XLCB5OiAwLjIzICogV09STERfSCB9LFxuICB7IHg6IDAuMjQgKiBXT1JMRF9XLCB5OiAwLjIwICogV09STERfSCB9LCAvLyBCYWdhbiBTdHVwYSBHYXRlXG5dO1xuXG5jb25zdCBTSVRFX1BPUyA9IHtcbiAgc3R1cGE6IHsgeDogMC4yNSAqIFdPUkxEX1csIHk6IDAuMjAgKiBXT1JMRF9IIH0sXG4gIGd1aWxkOiB7IHg6IDAuMTYgKiBXT1JMRF9XLCB5OiAwLjUwICogV09STERfSCB9LFxuICBraWxuOiB7IHg6IDAuMzIgKiBXT1JMRF9XLCB5OiAwLjc1ICogV09STERfSCB9LFxuICB3ZWlyOiB7IHg6IDAuNzQgKiBXT1JMRF9XLCB5OiAwLjUxICogV09STERfSCB9LFxuICByaXZlcjogeyB4OiAwLjQ1ICogV09STERfVywgeTogMC41MiAqIFdPUkxEX0ggfSxcbn07XG5cbmludGVyZmFjZSBHYXVnZVZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgbWFya2VyOiBQaGFzZXIuR2FtZU9iamVjdHMuVHJpYW5nbGU7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuaW50ZXJmYWNlIENvbnZveVZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHNhbmRiYXJTcHJpdGU/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgaGl0Wm9uZTogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmU7XG59XG5cbmV4cG9ydCBjbGFzcyBWYWxsZXlTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogVmFsbGV5U2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBiZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBzdHVwYVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgd2VpckJhckZpbGwhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHNoaW1tZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZHJvdWdodFRpbnQhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGdhdWdlczogR2F1Z2VWaXN1YWxbXSA9IFtdO1xuICBwcml2YXRlIGNvbnZveVZpc3VhbHMgPSBuZXcgTWFwPG51bWJlciwgQ29udm95VmlzdWFsPigpO1xuICBwcml2YXRlIGFtYmllbnRCYXJnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBhbWJpZW50V2Fnb24hOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgYW1iaWVudFRpbWUgPSAwO1xuXG4gIHByaXZhdGUgcml2ZXJDdXJ2ZSE6IFBoYXNlci5DdXJ2ZXMuU3BsaW5lO1xuICBwcml2YXRlIHJvYWRDdXJ2ZSE6IFBoYXNlci5DdXJ2ZXMuU3BsaW5lO1xuICBwcml2YXRlIGlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRZID0gMDtcbiAgcHJpdmF0ZSBjYW1TdGFydFggPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0WSA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ1ZhbGxleVNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgYmluZFNpbXVsYXRpb24oc2ltOiBWYWxsZXlTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX3ZhbGxleScsICdhc3NldHMvYmFja2dyb3VuZHMvaXJyYXdhZGR5X3ZhbGxleS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ3N0dXBhX3N0YWdlcycsICdhc3NldHMvc3ByaXRlcy9zdHVwYV9zdGFnZXNfNHgxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDI1NixcbiAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdreWF1a3NlX3dlaXInLCAnYXNzZXRzL3Nwcml0ZXMva3lhdWtzZV93ZWlyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYnJpY2tfa2lsbicsICdhc3NldHMvc3ByaXRlcy9icmlja19raWxuLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXJ0aXNhbl9ndWlsZCcsICdhc3NldHMvc3ByaXRlcy9hcnRpc2FuX2d1aWxkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncml2ZXJfYmFyZ2UnLCAnYXNzZXRzL3Nwcml0ZXMvcml2ZXJfYmFyZ2UucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdveF93YWdvbicsICdhc3NldHMvc3ByaXRlcy9veF93YWdvbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NhbmRiYXInLCAnYXNzZXRzL3Nwcml0ZXMvc2FuZGJhci5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jb252b3lWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5nYXVnZXMgPSBbXTtcbiAgICB0aGlzLmFtYmllbnRUaW1lID0gMDtcbiAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmRyYWdTdGFydFggPSAwO1xuICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IDA7XG4gICAgdGhpcy5jYW1TdGFydFggPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRZID0gMDtcblxuICAgIHRoaXMucml2ZXJDdXJ2ZSA9IG5ldyBQaGFzZXIuQ3VydmVzLlNwbGluZShSSVZFUl9XQVlQT0lOVFMubWFwKChwKSA9PiBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwLngsIHAueSkpKTtcbiAgICB0aGlzLnJvYWRDdXJ2ZSA9IG5ldyBQaGFzZXIuQ3VydmVzLlNwbGluZShST0FEX1dBWVBPSU5UUy5tYXAoKHApID0+IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHAueCwgcC55KSkpO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCB2YWxsZXkgbWFwXG4gICAgdGhpcy5iZyA9IHRoaXMuYWRkLmltYWdlKFdPUkxEX1cgLyAyLCBXT1JMRF9IIC8gMiwgJ2JnX3ZhbGxleScpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gU3VidGxlIGFuaW1hdGVkIHJpdmVyIHNoaW1tZXIgbGF5ZXJcbiAgICB0aGlzLnNoaW1tZXJHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuXG4gICAgLy8gMy4gU2Vhc29uYWwgZHJ5LXpvbmUgYXRtb3NwaGVyaWMgdGludCBvdmVybGF5IChzdWJ0bGUgd2FybSBhbWJlciBkdXJpbmcgZHJvdWdodClcbiAgICB0aGlzLmRyb3VnaHRUaW50ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoV09STERfVyAvIDIsIFdPUkxEX0ggLyAyLCBXT1JMRF9XLCBXT1JMRF9ILCAweGQ0N2QyYSwgMClcbiAgICAgIC5zZXREZXB0aCgzKTtcblxuICAgIC8vIDQuIEludGVyYWN0aXZlIExhbmRtYXJrc1xuICAgIHRoaXMuY3JlYXRlTGFuZG1hcmtzKCk7XG5cbiAgICAvLyA1LiBDb2xvci1jb2RlZCB3b29kZW4gcml2ZXJiYW5rIFdhdGVyIExldmVsIEdhdWdlc1xuICAgIHRoaXMuZ2F1Z2VzLnB1c2godGhpcy5jcmVhdGVXYXRlckdhdWdlKDAuNDE1ICogV09STERfVywgMC4zNCAqIFdPUkxEX0gsICdVcHBlciBHYXVnZScpKTtcbiAgICB0aGlzLmdhdWdlcy5wdXNoKHRoaXMuY3JlYXRlV2F0ZXJHYXVnZSgwLjU4ICogV09STERfVywgMC43MiAqIFdPUkxEX0gsICdLeWF1a3NlIEdhdWdlJykpO1xuXG4gICAgLy8gNi4gQW1iaWVudCBsaXZpbmcgdmVzc2VscyAoc2hvd24gZHVyaW5nIHRpdGxlIHNjcmVlbiBzbyB3b3JsZCBmZWVscyBhbGl2ZSlcbiAgICB0aGlzLmFtYmllbnRCYXJnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdyaXZlcl9iYXJnZScpLnNldFNjYWxlKDAuNDIpLnNldERlcHRoKDEyKTtcbiAgICB0aGlzLmFtYmllbnRXYWdvbiA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdveF93YWdvbicpLnNldFNjYWxlKDAuMzgpLnNldERlcHRoKDEyKTtcblxuICAgIC8vIDcuIENhbWVyYSBmcmFtaW5nICYgcGFuIHN1cHBvcnQgZm9yIG5hcnJvdy9wb3J0cmFpdCB2aWV3cG9ydHNcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCb3VuZHMoMCwgMCwgV09STERfVywgV09STERfSCk7XG4gICAgdGhpcy5sYXlvdXRDYW1lcmEodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgY29uc3Qgb25SZXNpemUgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0Q2FtZXJhKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuXG4gICAgLy8gR2VudGxlIGRyYWctcGFuIG9uIHBvcnRyYWl0L25hcnJvdyB2aWV3cG9ydHNcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IHBvaW50ZXIueTtcbiAgICAgIHRoaXMuY2FtU3RhcnRYID0gdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWDtcbiAgICAgIHRoaXMuY2FtU3RhcnRZID0gdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmlzRHJhZ2dpbmcgfHwgIXBvaW50ZXIuaXNEb3duKSByZXR1cm47XG4gICAgICBjb25zdCBkeCA9ICh0aGlzLmRyYWdTdGFydFggLSBwb2ludGVyLngpIC8gdGhpcy5jYW1lcmFzLm1haW4uem9vbTtcbiAgICAgIGNvbnN0IGR5ID0gKHRoaXMuZHJhZ1N0YXJ0WSAtIHBvaW50ZXIueSkgLyB0aGlzLmNhbWVyYXMubWFpbi56b29tO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWCA9IHRoaXMuY2FtU3RhcnRYICsgZHg7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZID0gdGhpcy5jYW1TdGFydFkgKyBkeTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIC8vIEJpbmQgc2ltdWxhdGlvbiBldmVudHNcbiAgICBjb25zdCBvblN0YXRlQ2hhbmdlZCA9ICgpID0+IHRoaXMuc3luY0Zyb21TaW0oKTtcbiAgICBjb25zdCBvbkZsb2F0ID0gKHA6IHsgc2l0ZToga2V5b2YgdHlwZW9mIFNJVEVfUE9TOyB0ZXh0OiBzdHJpbmc7IGNvbG9yOiBzdHJpbmcgfSkgPT4ge1xuICAgICAgY29uc3QgcG9zID0gU0lURV9QT1NbcC5zaXRlXTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQocG9zLngsIHBvcy55IC0gNjgsIHAudGV4dCwgcC5jb2xvcik7XG4gICAgfTtcbiAgICBjb25zdCBvbkNlcmVtb255ID0gKCkgPT4ge1xuICAgICAgdGhpcy5zcGF3bkNlcmVtb255QnVyc3QoU0lURV9QT1Muc3R1cGEueCwgU0lURV9QT1Muc3R1cGEueSAtIDMwKTtcbiAgICB9O1xuXG4gICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgb25TdGF0ZUNoYW5nZWQpO1xuICAgICAgdGhpcy5zaW0ub24oJ2Zsb2F0aW5nVGV4dCcsIG9uRmxvYXQpO1xuICAgICAgdGhpcy5zaW0ub24oJ2NlcmVtb255Q29tcGxldGUnLCBvbkNlcmVtb255KTtcbiAgICAgIHRoaXMuc3luY0Zyb21TaW0oKTtcbiAgICB9XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgICAgdGhpcy5zaW0ub2ZmKCdzdGF0ZUNoYW5nZWQnLCBvblN0YXRlQ2hhbmdlZCk7XG4gICAgICAgIHRoaXMuc2ltLm9mZignZmxvYXRpbmdUZXh0Jywgb25GbG9hdCk7XG4gICAgICAgIHRoaXMuc2ltLm9mZignY2VyZW1vbnlDb21wbGV0ZScsIG9uQ2VyZW1vbnkpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRDYW1lcmEod2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSB8fCB3aWR0aCA8PSAwIHx8IGhlaWdodCA8PSAwKSByZXR1cm47XG5cbiAgICAvLyBDb3ZlciBmdWxsIHZpZXdwb3J0IG5pY2VseSB3aGlsZSBrZWVwaW5nIGFsbCBjZW50cmFsIHZhbGxleSBsYW5kbWFya3MgZnJhbWVkXG4gICAgY29uc3Qgem9vbVggPSB3aWR0aCAvIFdPUkxEX1c7XG4gICAgY29uc3Qgem9vbVkgPSBoZWlnaHQgLyBXT1JMRF9IO1xuICAgIGNvbnN0IGlzUG9ydHJhaXQgPSBoZWlnaHQgPiB3aWR0aDtcbiAgICBjb25zdCB6b29tID0gaXNQb3J0cmFpdCA/IE1hdGgubWF4KHpvb21ZICogMC45Miwgd2lkdGggLyAxMjgwKSA6IE1hdGgubWF4KHpvb21YLCB6b29tWSk7XG5cbiAgICBjYW0uc2V0Wm9vbSh6b29tKTtcbiAgICBjYW0uY2VudGVyT24oV09STERfVyAqIDAuNDYsIFdPUkxEX0ggKiAwLjUwKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTGFuZG1hcmtzKCk6IHZvaWQge1xuICAgIC8vIEJhZ2FuIFN0dXBhIFNpdGUgKDMtc3RhZ2Ugc3ByaXRlKVxuICAgIHRoaXMuc3R1cGFTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZShTSVRFX1BPUy5zdHVwYS54LCBTSVRFX1BPUy5zdHVwYS55LCAnc3R1cGFfc3RhZ2VzJywgMClcbiAgICAgIC5zZXRTY2FsZSgwLjc2KVxuICAgICAgLnNldERlcHRoKDEwKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLnN0dXBhU3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoU0lURV9QT1Muc3R1cGEueCwgU0lURV9QT1Muc3R1cGEueSAtIDgwLCAnQmFnYW4gU3R1cGEgU2l0ZScsICcjZmZlODg1Jyk7XG4gICAgfSk7XG4gICAgdGhpcy5jcmVhdGVTaXRlUGxhdGUoU0lURV9QT1Muc3R1cGEueCwgU0lURV9QT1Muc3R1cGEueSArIDgyLCAnXHVEODNDXHVERkRCIEJhZ2FuIFN0dXBhJyk7XG5cbiAgICAvLyBLeWF1a3NlIElycmlnYXRpb24gV2VpclxuICAgIGNvbnN0IHdlaXIgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKFNJVEVfUE9TLndlaXIueCwgU0lURV9QT1Mud2Vpci55LCAna3lhdWtzZV93ZWlyJylcbiAgICAgIC5zZXRTY2FsZSgwLjc0KVxuICAgICAgLnNldERlcHRoKDEwKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB3ZWlyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbT8uc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuc2ltLnN0YXRlLnBhdXNlZCkge1xuICAgICAgICB0aGlzLnNpbS5tYWludGFpbldlaXIoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLmNyZWF0ZVNpdGVQbGF0ZShTSVRFX1BPUy53ZWlyLngsIFNJVEVfUE9TLndlaXIueSArIDc4LCAnXHVEODNDXHVERjBBIEt5YXVrc2UgV2VpcicpO1xuXG4gICAgLy8gV2VpciBpbnRlZ3JpdHkgbWluaS1iYXIgcmlnaHQgYmVsb3cgV2VpciBsYWJlbFxuICAgIHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKFNJVEVfUE9TLndlaXIueCwgU0lURV9QT1Mud2Vpci55ICsgMTAyLCAxMTQsIDEwLCAweDI0MTYwZSwgMC45KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhlNmMxNzMpXG4gICAgICAuc2V0RGVwdGgoMTQpO1xuICAgIHRoaXMud2VpckJhckZpbGwgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShTSVRFX1BPUy53ZWlyLnggLSA1NCwgU0lURV9QT1Mud2Vpci55ICsgMTAyLCAxMDgsIDYsIDB4NWVlMGEwLCAxKVxuICAgICAgLnNldE9yaWdpbigwLCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgLy8gQnJpY2sgS2lsbiAmIFNhbmRzdG9uZSBRdWFycnlcbiAgICBjb25zdCBraWxuID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShTSVRFX1BPUy5raWxuLngsIFNJVEVfUE9TLmtpbG4ueSwgJ2JyaWNrX2tpbG4nKVxuICAgICAgLnNldFNjYWxlKDAuNzQpXG4gICAgICAuc2V0RGVwdGgoMTApXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGtpbG4ub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltPy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5zaW0uc3RhdGUucGF1c2VkKSB7XG4gICAgICAgIHRoaXMuc2ltLmNyYWZ0U2FuZHN0b25lKCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgdGhpcy5jcmVhdGVTaXRlUGxhdGUoU0lURV9QT1Mua2lsbi54LCBTSVRFX1BPUy5raWxuLnkgKyA3OCwgJ1x1RDgzRVx1REVBOCBCcmljayBLaWxuJyk7XG5cbiAgICAvLyBBcnRpc2FuIEd1aWxkIFdvcmtzaG9wXG4gICAgY29uc3QgZ3VpbGQgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKFNJVEVfUE9TLmd1aWxkLngsIFNJVEVfUE9TLmd1aWxkLnksICdhcnRpc2FuX2d1aWxkJylcbiAgICAgIC5zZXRTY2FsZSgwLjY4KVxuICAgICAgLnNldERlcHRoKDEwKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBndWlsZC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0/LnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLnNpbS5zdGF0ZS5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5zaW0ucGF0cm9uaXplQXJ0aXNhbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLmNyZWF0ZVNpdGVQbGF0ZShTSVRFX1BPUy5ndWlsZC54LCBTSVRFX1BPUy5ndWlsZC55ICsgNzgsICdcdTI3MjggQXJ0aXNhbiBHdWlsZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVTaXRlUGxhdGUoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsQm9sZCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIwcHgnLFxuICAgICAgICBjb2xvcjogJyNmZmY0ZGEnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMmExODBkJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxMCwgeTogNCB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDE0KTtcbiAgICBsYWJlbC5zZXRTaGFkb3coMCwgMiwgJyMwMDAwMDAnLCAzLCBmYWxzZSwgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVdhdGVyR2F1Z2UoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRpdGxlOiBzdHJpbmcpOiBHYXVnZVZpc3VhbCB7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHgsIHkpLnNldERlcHRoKDE1KTtcblxuICAgIC8vIFdvb2RlbiByaXZlcmJhbmsgcG9zdFxuICAgIGNvbnN0IHBvc3QgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgMTgsIDc2LCAweDViMzcxZSkuc2V0U3Ryb2tlU3R5bGUoMiwgMHgyNjE0MDkpO1xuICAgIC8vIENvbG9yLWNvZGVkIGZsb3cgYmFuZHM6IFRvcD1HcmVlbiAoSElHSCksIE1pZD1BbWJlciAoTU9EKSwgQm90dG9tPVJlZCAoTE9XL0Ryb3VnaHQpXG4gICAgY29uc3QgaGlnaEJhbmQgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgLTIxLCAxMiwgMjAsIDB4NDViODg0KTtcbiAgICBjb25zdCBtb2RCYW5kID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDEyLCAyMCwgMHhlOGIyM2EpO1xuICAgIGNvbnN0IGxvd0JhbmQgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMjEsIDEyLCAyMCwgMHhjOTRhMmEpO1xuXG4gICAgY29uc3QgbWFya2VyID0gdGhpcy5hZGRcbiAgICAgIC50cmlhbmdsZSgxNiwgLTIxLCAwLCA3LCAxNCwgMCwgMTQsIDE0LCAweGZmZjZkNilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIDB4MjYxNDA5KTtcblxuICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDQ4LCBgJHt0aXRsZX06IEhJR0hgLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjRkYScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMyNjE1MGInLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb250YWluZXIuYWRkKFtwb3N0LCBoaWdoQmFuZCwgbW9kQmFuZCwgbG93QmFuZCwgbWFya2VyLCBsYWJlbF0pO1xuICAgIHJldHVybiB7IGNvbnRhaW5lciwgbWFya2VyLCBsYWJlbCB9O1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXYXRlckdhdWdlcyhsZXZlbDogV2F0ZXJMZXZlbCk6IHZvaWQge1xuICAgIGNvbnN0IHRhcmdldFkgPSBsZXZlbCA9PT0gJ0hJR0gnID8gLTIxIDogbGV2ZWwgPT09ICdNT0RFUkFURScgPyAwIDogMjE7XG4gICAgY29uc3QgY29sb3IgPSBsZXZlbCA9PT0gJ0hJR0gnID8gJyM2ZmUzYjUnIDogbGV2ZWwgPT09ICdNT0RFUkFURScgPyAnI2Y2YzY1YicgOiAnI2ZmOGE2Yic7XG4gICAgY29uc3Qgc2hvcnQgPSBsZXZlbCA9PT0gJ0hJR0gnID8gJ0hJR0gnIDogbGV2ZWwgPT09ICdNT0RFUkFURScgPyAnTU9EJyA6ICdMT1cnO1xuICAgIGZvciAoY29uc3QgZyBvZiB0aGlzLmdhdWdlcykge1xuICAgICAgZy5tYXJrZXIueSA9IHRhcmdldFk7XG4gICAgICBnLmxhYmVsLnNldFRleHQoYEZsb3c6ICR7c2hvcnR9YCk7XG4gICAgICBnLmxhYmVsLnNldENvbG9yKGNvbG9yKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNGcm9tU2ltKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zaW0gfHwgIXRoaXMuc3R1cGFTcHJpdGUpIHJldHVybjtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG5cbiAgICAvLyBVcGRhdGUgc3R1cGEgY29uc3RydWN0aW9uIHN0YWdlICgwLi4yKVxuICAgIHRoaXMuc3R1cGFTcHJpdGUuc2V0RnJhbWUoTWF0aC5taW4oMiwgcy5zdHVwYVN0YWdlKSk7XG5cbiAgICAvLyBVcGRhdGUgV2VpciBpbnRlZ3JpdHkgYmFyXG4gICAgY29uc3QgcmF0aW8gPSBQaGFzZXIuTWF0aC5DbGFtcChzLndlaXJJbnRlZ3JpdHkgLyAxMDAsIDAsIDEpO1xuICAgIHRoaXMud2VpckJhckZpbGwud2lkdGggPSAxMDggKiByYXRpbztcbiAgICB0aGlzLndlaXJCYXJGaWxsLmZpbGxDb2xvciA9IHJhdGlvID4gMC42ID8gMHg1ZWUwYTAgOiByYXRpbyA+IDAuMzUgPyAweGYyYmY0OSA6IDB4ZTA1ODNjO1xuXG4gICAgLy8gVXBkYXRlIHJpdmVyYmFuayB3YXRlciBnYXVnZXNcbiAgICB0aGlzLnVwZGF0ZVdhdGVyR2F1Z2VzKHMud2F0ZXJMZXZlbCk7XG5cbiAgICAvLyBTdWJ0bGUgZHJ5LXNlYXNvbiBzdW4gdGludFxuICAgIHRoaXMuZHJvdWdodFRpbnQuc2V0QWxwaGEocy5zZWFzb24gPT09ICdkcnknID8gMC4xNiA6IHMuc2Vhc29uID09PSAndHJhbnNpdGlvbicgPyAwLjA2IDogMCk7XG5cbiAgICAvLyBUb2dnbGUgYW1iaWVudCB2ZXNzZWxzIG9uIHRpdGxlIHNjcmVlbiB2cyBhY3RpdmUgZ2FtZXBsYXlcbiAgICBjb25zdCBzaG93QW1iaWVudCA9IHMuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIHRoaXMuYW1iaWVudEJhcmdlLnNldFZpc2libGUoc2hvd0FtYmllbnQpO1xuICAgIHRoaXMuYW1iaWVudFdhZ29uLnNldFZpc2libGUoc2hvd0FtYmllbnQpO1xuXG4gICAgLy8gU3luYyBhY3RpdmUgY29udm95c1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICAgIGZvciAoY29uc3QgY29udm95IG9mIHMuY29udm95cykge1xuICAgICAgYWN0aXZlSWRzLmFkZChjb252b3kuaWQpO1xuICAgICAgbGV0IHZpcyA9IHRoaXMuY29udm95VmlzdWFscy5nZXQoY29udm95LmlkKTtcbiAgICAgIGlmICghdmlzKSB7XG4gICAgICAgIHZpcyA9IHRoaXMuY3JlYXRlQ29udm95VmlzdWFsKGNvbnZveSk7XG4gICAgICAgIHRoaXMuY29udm95VmlzdWFscy5zZXQoY29udm95LmlkLCB2aXMpO1xuICAgICAgfVxuICAgICAgdGhpcy51cGRhdGVDb252b3lWaXN1YWwoY29udm95LCB2aXMpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCB2aXNdIG9mIHRoaXMuY29udm95VmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgdmlzLmNvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuY29udm95VmlzdWFscy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQ29udm95VmlzdWFsKGNvbnZveTogQ29udm95KTogQ29udm95VmlzdWFsIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMjApO1xuICAgIGNvbnN0IGtleSA9IGNvbnZveS5tb2RlID09PSAnYmFyZ2UnID8gJ3JpdmVyX2JhcmdlJyA6ICdveF93YWdvbic7XG4gICAgY29uc3Qgc2NhbGUgPSBjb252b3kubW9kZSA9PT0gJ2JhcmdlJyA/IDAuNDQgOiAwLjQ7XG5cbiAgICBjb25zdCBzYW5kYmFyU3ByaXRlID1cbiAgICAgIGNvbnZveS5tb2RlID09PSAnYmFyZ2UnXG4gICAgICAgID8gdGhpcy5hZGQuaW1hZ2UoMCwgMTQsICdzYW5kYmFyJykuc2V0U2NhbGUoMC40Nikuc2V0VmlzaWJsZShmYWxzZSlcbiAgICAgICAgOiB1bmRlZmluZWQ7XG5cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCBrZXkpLnNldFNjYWxlKHNjYWxlKTtcblxuICAgIGNvbnN0IGJhZGdlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC00OCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmOGUwJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzJhMTgwZCcsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNywgeTogMyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgLnpvbmUoMCwgMCwgMTIwLCAxMDApXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAoY29udm95LnRyYXBwZWRCeVNhbmRiYXIgJiYgdGhpcy5zaW0pIHtcbiAgICAgICAgdGhpcy5zaW0uZHJlZGdlU2FuZGJhcihjb252b3kuaWQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgaWYgKHNhbmRiYXJTcHJpdGUpIGNvbnRhaW5lci5hZGQoc2FuZGJhclNwcml0ZSk7XG4gICAgY29udGFpbmVyLmFkZChbc3ByaXRlLCBiYWRnZSwgaGl0Wm9uZV0pO1xuXG4gICAgcmV0dXJuIHsgY29udGFpbmVyLCBzcHJpdGUsIHNhbmRiYXJTcHJpdGUsIGJhZGdlLCBoaXRab25lIH07XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNvbnZveVZpc3VhbChjb252b3k6IENvbnZveSwgdmlzOiBDb252b3lWaXN1YWwpOiB2b2lkIHtcbiAgICBjb25zdCBjdXJ2ZSA9IGNvbnZveS5tb2RlID09PSAnYmFyZ2UnID8gdGhpcy5yaXZlckN1cnZlIDogdGhpcy5yb2FkQ3VydmU7XG4gICAgY29uc3QgcG9zID0gY3VydmUuZ2V0UG9pbnQoUGhhc2VyLk1hdGguQ2xhbXAoY29udm95LnByb2dyZXNzLCAwLCAxKSk7XG4gICAgY29uc3QgdGFuZ2VudCA9IGN1cnZlLmdldFRhbmdlbnQoUGhhc2VyLk1hdGguQ2xhbXAoY29udm95LnByb2dyZXNzLCAwLCAxKSk7XG5cbiAgICB2aXMuY29udGFpbmVyLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSk7XG4gICAgdmlzLnNwcml0ZS5zZXRGbGlwWCh0YW5nZW50LnggPCAwKTtcblxuICAgIGlmIChjb252b3kudHJhcHBlZEJ5U2FuZGJhcikge1xuICAgICAgdmlzLnNhbmRiYXJTcHJpdGU/LnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB2aXMuYmFkZ2Uuc2V0VGV4dCgnXHVEODNDXHVERjhCIFNBTkRCQVIhIFRhcCAoLTNoKScpO1xuICAgICAgdmlzLmJhZGdlLnNldEJhY2tncm91bmRDb2xvcignIzllMmIxNCcpO1xuICAgICAgdmlzLmJhZGdlLnNldENvbG9yKCcjZmZmNWQ2Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHZpcy5zYW5kYmFyU3ByaXRlPy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGNvbnN0IGNhcmdvTGFiZWwgPSBgJHtjb252b3kuc3RvbmUgPiAwID8gYCR7Y29udm95LnN0b25lfVx1RDgzRVx1REVBOGAgOiAnJ30ke1xuICAgICAgICBjb252b3kuZ29sZCA+IDAgPyBgICR7Y29udm95LmdvbGR9XHUyNzI4YCA6ICcnXG4gICAgICB9YC50cmltKCk7XG4gICAgICB2aXMuYmFkZ2Uuc2V0VGV4dChjb252b3kuaHlkcmF0ZWQgPyBgXHVEODNEXHVEQ0E3ICR7Y2FyZ29MYWJlbH1gIDogY2FyZ29MYWJlbCk7XG4gICAgICB2aXMuYmFkZ2Uuc2V0QmFja2dyb3VuZENvbG9yKCcjMmExODBkJyk7XG4gICAgICB2aXMuYmFkZ2Uuc2V0Q29sb3IoY29udm95Lmh5ZHJhdGVkID8gJyM3ZWUzYmQnIDogJyNmZmY0ZGEnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IGRlbHRhIC8gMTAwMDtcbiAgICB0aGlzLmFtYmllbnRUaW1lICs9IGR0O1xuXG4gICAgLy8gR2VudGxlIGFuaW1hdGVkIHJpdmVyIHNoaW1tZXIgbGluZXNcbiAgICB0aGlzLmRyYXdSaXZlclNoaW1tZXIodGhpcy5hbWJpZW50VGltZSk7XG5cbiAgICAvLyBBbmltYXRlIGFtYmllbnQgdGl0bGUtc2NyZWVuIHZlc3NlbHNcbiAgICBpZiAodGhpcy5hbWJpZW50QmFyZ2UudmlzaWJsZSkge1xuICAgICAgY29uc3QgdEIgPSAodGhpcy5hbWJpZW50VGltZSAqIDAuMDYpICUgMTtcbiAgICAgIGNvbnN0IHBCID0gdGhpcy5yaXZlckN1cnZlLmdldFBvaW50KHRCKTtcbiAgICAgIGNvbnN0IHRhbkIgPSB0aGlzLnJpdmVyQ3VydmUuZ2V0VGFuZ2VudCh0Qik7XG4gICAgICB0aGlzLmFtYmllbnRCYXJnZS5zZXRQb3NpdGlvbihwQi54LCBwQi55ICsgTWF0aC5zaW4odGhpcy5hbWJpZW50VGltZSAqIDMpICogMyk7XG4gICAgICB0aGlzLmFtYmllbnRCYXJnZS5zZXRGbGlwWCh0YW5CLnggPCAwKTtcblxuICAgICAgY29uc3QgdFcgPSAoKHRoaXMuYW1iaWVudFRpbWUgKiAwLjA0NSkgKyAwLjM1KSAlIDE7XG4gICAgICBjb25zdCBwVyA9IHRoaXMucm9hZEN1cnZlLmdldFBvaW50KHRXKTtcbiAgICAgIGNvbnN0IHRhblcgPSB0aGlzLnJvYWRDdXJ2ZS5nZXRUYW5nZW50KHRXKTtcbiAgICAgIHRoaXMuYW1iaWVudFdhZ29uLnNldFBvc2l0aW9uKHBXLngsIHBXLnkpO1xuICAgICAgdGhpcy5hbWJpZW50V2Fnb24uc2V0RmxpcFgodGFuVy54IDwgMCk7XG4gICAgfVxuXG4gICAgLy8gU3RlcCBzaW11bGF0aW9uIGFuZCBnZW50bHkgYm9iIGFjdGl2ZSBiYXJnZXNcbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgICAgZm9yIChjb25zdCBjb252b3kgb2YgdGhpcy5zaW0uc3RhdGUuY29udm95cykge1xuICAgICAgICBjb25zdCB2aXMgPSB0aGlzLmNvbnZveVZpc3VhbHMuZ2V0KGNvbnZveS5pZCk7XG4gICAgICAgIGlmICh2aXMgJiYgY29udm95Lm1vZGUgPT09ICdiYXJnZScpIHtcbiAgICAgICAgICB2aXMuc3ByaXRlLnkgPSBjb252b3kudHJhcHBlZEJ5U2FuZGJhciA/IDAgOiBNYXRoLnNpbih0aGlzLmFtYmllbnRUaW1lICogNCArIGNvbnZveS5pZCkgKiAzO1xuICAgICAgICAgIGlmIChjb252b3kudHJhcHBlZEJ5U2FuZGJhcikge1xuICAgICAgICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy5hbWJpZW50VGltZSAqIDgpICogMC4wNjtcbiAgICAgICAgICAgIHZpcy5iYWRnZS5zZXRTY2FsZShwdWxzZSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZpcy5iYWRnZS5zZXRTY2FsZSgxKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdSaXZlclNoaW1tZXIodDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zaGltbWVyR2Z4LmNsZWFyKCk7XG4gICAgY29uc3QgaXNMb3cgPSB0aGlzLnNpbT8uc3RhdGUud2F0ZXJMZXZlbCA9PT0gJ0xPVyc7XG4gICAgY29uc3Qgc2hpbW1lckNvbG9yID0gaXNMb3cgPyAweGQ5YzI4YiA6IDB4YjhmMGZhO1xuICAgIGNvbnN0IGFscGhhID0gaXNMb3cgPyAwLjI1IDogMC4zODtcbiAgICB0aGlzLnNoaW1tZXJHZngubGluZVN0eWxlKDMsIHNoaW1tZXJDb2xvciwgYWxwaGEpO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA4OyBpKyspIHtcbiAgICAgIGNvbnN0IHUgPSAoKGkgLyA4KSArIHQgKiAoaXNMb3cgPyAwLjAxNSA6IDAuMDQpKSAlIDAuOTY7XG4gICAgICBjb25zdCBwMSA9IHRoaXMucml2ZXJDdXJ2ZS5nZXRQb2ludCh1KTtcbiAgICAgIGNvbnN0IHAyID0gdGhpcy5yaXZlckN1cnZlLmdldFBvaW50KE1hdGgubWluKDAuOTksIHUgKyAwLjAzKSk7XG4gICAgICB0aGlzLnNoaW1tZXJHZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLnNoaW1tZXJHZngubW92ZVRvKHAxLngsIHAxLnkpO1xuICAgICAgdGhpcy5zaGltbWVyR2Z4LmxpbmVUbyhwMi54LCBwMi55KTtcbiAgICAgIHRoaXMuc2hpbW1lckdmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIwcHgnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzI0MTQwYScsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgzNSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogbGFiZWwsXG4gICAgICB5OiB5IC0gNTQsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxMzUwLFxuICAgICAgZWFzZTogJ0N1YmljLk91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBsYWJlbC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQ2VyZW1vbnlCdXJzdCh4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjA7IGkrKykge1xuICAgICAgY29uc3QgYW5nbGUgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIDIwO1xuICAgICAgY29uc3QgZGlzdCA9IDYwICsgKGkgJSA0KSAqIDI2O1xuICAgICAgY29uc3QgZG90ID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSh4LCB5LCA2ICsgKGkgJSAzKSAqIDIsIGkgJSAyID09PSAwID8gMHhmZmRmNmIgOiAweGY0YTgzNilcbiAgICAgICAgLnNldERlcHRoKDM0KTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGRvdCxcbiAgICAgICAgeDogeCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QsXG4gICAgICAgIHk6IHkgKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0IC0gMjAsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBzY2FsZTogMC4yLFxuICAgICAgICBkdXJhdGlvbjogMTEwMCxcbiAgICAgICAgZWFzZTogJ1F1YWQuT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gZG90LmRlc3Ryb3koKSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgdHlwZSB7XG4gIENlcmVtb255UXVvdGEsXG4gIENvbnZveSxcbiAgTGVzc29uSWQsXG4gIFNlYXNvblR5cGUsXG4gIFNpbXVsYXRpb25TdGF0ZSxcbiAgV2F0ZXJMZXZlbCxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBDRVJFTU9OSUVTOiBDZXJlbW9ueVF1b3RhW10gPSBbXG4gIHtcbiAgICBpbmRleDogMCxcbiAgICBuYW1lOiAnQ2VyZW1vbnkgSTogRm91bmRhdGlvbicsXG4gICAgc3RvbmVSZXF1aXJlZDogNCxcbiAgICBnb2xkUmVxdWlyZWQ6IDIsXG4gICAgZGVhZGxpbmVEYXk6IDYsXG4gICAgc3R1cGFTdGFnZUFmdGVyOiAxLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDEsXG4gICAgbmFtZTogJ0NlcmVtb255IElJOiBUZXJyYWNlJyxcbiAgICBzdG9uZVJlcXVpcmVkOiA2LFxuICAgIGdvbGRSZXF1aXJlZDogNCxcbiAgICBkZWFkbGluZURheTogMTMsXG4gICAgc3R1cGFTdGFnZUFmdGVyOiAyLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDIsXG4gICAgbmFtZTogJ0NlcmVtb255IElJSTogR29sZGVuIFNwaXJlJyxcbiAgICBzdG9uZVJlcXVpcmVkOiA4LFxuICAgIGdvbGRSZXF1aXJlZDogNixcbiAgICBkZWFkbGluZURheTogMjAsXG4gICAgc3R1cGFTdGFnZUFmdGVyOiAyLFxuICB9LFxuXTtcblxuZXhwb3J0IGludGVyZmFjZSBTaW11bGF0aW9uRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSkgPT4gdm9pZDtcbiAgdG9hc3Q6IChtZXNzYWdlOiBzdHJpbmcpID0+IHZvaWQ7XG4gIGZsb2F0aW5nVGV4dDogKHBheWxvYWQ6IHsgc2l0ZTogJ3dlaXInIHwgJ2tpbG4nIHwgJ2d1aWxkJyB8ICdzdHVwYScgfCAncml2ZXInOyB0ZXh0OiBzdHJpbmc7IGNvbG9yOiBzdHJpbmcgfSkgPT4gdm9pZDtcbiAgc2Z4OiAoa2V5OiAncGFkZGxlJyB8ICd3YWdvbicgfCAnZHJlZGdlJyB8ICd3ZWlyJyB8ICdjcmFmdCcgfCAnY2hpbWUnIHwgJ2FsZXJ0JyB8ICdjbGljaycpID0+IHZvaWQ7XG4gIGxlc3NvblRyaWdnZXJlZDogKGxlc3NvbklkOiBMZXNzb25JZCkgPT4gdm9pZDtcbiAgY2VyZW1vbnlDb21wbGV0ZTogKGNlcmVtb255OiBDZXJlbW9ueVF1b3RhKSA9PiB2b2lkO1xuICBzYW5kYmFyU3Bhd25lZDogKGNvbnZveTogQ29udm95KSA9PiB2b2lkO1xuICBjb252b3lEZWxpdmVyZWQ6IChjb252b3k6IENvbnZveSkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIFZhbGxleVNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltdWxhdGlvbkV2ZW50cz4ge1xuICBwdWJsaWMgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZTtcbiAgcHJpdmF0ZSBuZXh0Q29udm95SWQgPSAxO1xuICBwcml2YXRlIGJhcmdlc0xhdW5jaGVkID0gMDtcbiAgcHJpdmF0ZSBybmdTZWVkID0gMTM2NDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKHNjcmVlbjogJ3RpdGxlJyB8ICdwbGF5aW5nJyk6IFNpbXVsYXRpb25TdGF0ZSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHBhdXNlZDogZmFsc2UsXG4gICAgICBkYXk6IDEsXG4gICAgICBob3Vyc0xlZnQ6IDEyLFxuICAgICAgbWF4SG91cnNQZXJEYXk6IDEyLFxuICAgICAgc2Vhc29uOiAnd2V0JyxcbiAgICAgIHdhdGVyTGV2ZWw6ICdISUdIJyxcbiAgICAgIHdlaXJJbnRlZ3JpdHk6IDkwLFxuICAgICAgcmVzb3VyY2VzOiB7XG4gICAgICAgIGdyYWluOiA4LFxuICAgICAgICB3YXRlcjogNixcbiAgICAgICAgZnVlbDogNixcbiAgICAgICAgc3RvbmVEZXBvdDogMixcbiAgICAgICAgZ29sZERlcG90OiAxLFxuICAgICAgfSxcbiAgICAgIGNlcmVtb255SW5kZXg6IDAsXG4gICAgICBkZWxpdmVyZWRTdG9uZTogMCxcbiAgICAgIGRlbGl2ZXJlZEdvbGQ6IDAsXG4gICAgICBzdHVwYVN0YWdlOiAwLFxuICAgICAgaHlkcmF0ZU94ZW46IHRydWUsXG4gICAgICBjb252b3lzOiBbXSxcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgc2FuZGJhcnNEcmVkZ2VkOiAwLFxuICAgICAgYmFyZ2VzRGVsaXZlcmVkOiAwLFxuICAgICAgd2Fnb25zRGVsaXZlcmVkOiAwLFxuICAgICAgd2VpclJlcGFpcnM6IDAsXG4gICAgICB1bmxvY2tlZExlc3NvbnM6IFtdLFxuICAgICAgdHV0b3JpYWxBY3RpdmU6IHNjcmVlbiA9PT0gJ3BsYXlpbmcnLFxuICAgICAgdHV0b3JpYWxTdGVwOiAwLFxuICAgICAgZW5kUmVhc29uOiAnJyxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSByYW5kKCk6IG51bWJlciB7XG4gICAgLy8gRGV0ZXJtaW5pc3RpYyBMQ0cgc28gc2ltdWxhdGlvbiBhbmQgcGxheXRlc3RzIGJlaGF2ZSBwcmVkaWN0YWJseVxuICAgIHRoaXMucm5nU2VlZCA9ICh0aGlzLnJuZ1NlZWQgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMucm5nU2VlZCAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q3VycmVudENlcmVtb255KCk6IENlcmVtb255UXVvdGEge1xuICAgIHJldHVybiBDRVJFTU9OSUVTW01hdGgubWluKHRoaXMuc3RhdGUuY2VyZW1vbnlJbmRleCwgQ0VSRU1PTklFUy5sZW5ndGggLSAxKV07XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKHdpdGhUdXRvcmlhbCA9IHRydWUpOiB2b2lkIHtcbiAgICB0aGlzLm5leHRDb252b3lJZCA9IDE7XG4gICAgdGhpcy5iYXJnZXNMYXVuY2hlZCA9IDA7XG4gICAgdGhpcy5ybmdTZWVkID0gMTM2NDtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoJ3BsYXlpbmcnKTtcbiAgICB0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gd2l0aFR1dG9yaWFsO1xuICAgIHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwID0gMDtcbiAgICB0aGlzLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgaWYgKHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwIDwgMykge1xuICAgICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgKz0gMTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRGF5IDEgYmVnaW5zISBUcnkgbGF1bmNoaW5nIGEgUml2ZXIgQmFyZ2Ugb3IgY3JhZnRpbmcgc3VwcGxpZXMuJyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocGF1c2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBwYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVIeWRyYXRlT3hlbigpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmh5ZHJhdGVPeGVuID0gIXRoaXMuc3RhdGUuaHlkcmF0ZU94ZW47XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyTGVzc29uT25jZShsZXNzb25JZDogTGVzc29uSWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS51bmxvY2tlZExlc3NvbnMuaW5jbHVkZXMobGVzc29uSWQpKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS51bmxvY2tlZExlc3NvbnMucHVzaChsZXNzb25JZCk7XG4gICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMuZW1pdCgnbGVzc29uVHJpZ2dlcmVkJywgbGVzc29uSWQpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHNwZW5kSG91cnMoaG91cnM6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLmhvdXJzTGVmdCA8IGhvdXJzKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYE5lZWQgJHtob3Vyc31oIG9mIGRheWxpZ2h0ISBUYXAgTmV4dCBEYXduIHRvIHJlc3QgJiBoYXJ2ZXN0LmApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5ob3Vyc0xlZnQgPSBNYXRoLm1heCgwLCArKHRoaXMuc3RhdGUuaG91cnNMZWZ0IC0gaG91cnMpLnRvRml4ZWQoMikpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIG1haW50YWluV2VpcigpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLnJlc291cmNlcy5ncmFpbiA8IDEpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTmVlZCAxIEdyYWluIHRvIGZlZWQgd2VpciByZXBhaXIgY3Jld3MuJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuc3BlbmRIb3VycygyKSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS5yZXNvdXJjZXMuZ3JhaW4gLT0gMTtcbiAgICB0aGlzLnN0YXRlLndlaXJJbnRlZ3JpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUud2VpckludGVncml0eSArIDMwKTtcbiAgICB0aGlzLnN0YXRlLnJlc291cmNlcy53YXRlciArPSAyO1xuICAgIHRoaXMuc3RhdGUud2VpclJlcGFpcnMgKz0gMTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDM1O1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnd2VpcicpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgeyBzaXRlOiAnd2VpcicsIHRleHQ6ICcrMzAlIFdlaXIgICsyXHVEODNEXHVEQ0E3JywgY29sb3I6ICcjN2VlM2JkJyB9KTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0t5YXVrc2UgV2VpciByZWluZm9yY2VkISBDYW5hbCBmbG93IGFuZCBXYXRlciBUb2tlbnMgcmVzdG9yZWQuJyk7XG4gICAgdGhpcy50cmlnZ2VyTGVzc29uT25jZSgnd2VpcicpO1xuICAgIHRoaXMuY2hlY2tBdXRvRGF3bigpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZ2F0aGVyRnVlbCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICghdGhpcy5zcGVuZEhvdXJzKDIpKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRlLnJlc291cmNlcy5mdWVsICs9IDQ7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxNTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjcmFmdCcpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgeyBzaXRlOiAna2lsbicsIHRleHQ6ICcrNFx1RDgzRVx1REVCNSBLaWxuIEZ1ZWwnLCBjb2xvcjogJyNmNmM2NWInIH0pO1xuICAgIHRoaXMuY2hlY2tBdXRvRGF3bigpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgY3JhZnRTYW5kc3RvbmUoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS5yZXNvdXJjZXMuZ3JhaW4gPCAyIHx8IHRoaXMuc3RhdGUucmVzb3VyY2VzLmZ1ZWwgPCAyKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ05lZWQgMiBHcmFpbiBhbmQgMiBLaWxuIEZ1ZWwgdG8gZmlyZSBQb2xpc2hlZCBTYW5kc3RvbmUuJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuc3BlbmRIb3VycygyKSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS5yZXNvdXJjZXMuZ3JhaW4gLT0gMjtcbiAgICB0aGlzLnN0YXRlLnJlc291cmNlcy5mdWVsIC09IDI7XG4gICAgdGhpcy5zdGF0ZS5yZXNvdXJjZXMuc3RvbmVEZXBvdCArPSAyO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gNDU7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjcmFmdCcpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgeyBzaXRlOiAna2lsbicsIHRleHQ6ICcrMlx1RDgzRVx1REVBOCBTYW5kc3RvbmUnLCBjb2xvcjogJyNmZmQ5OGEnIH0pO1xuICAgIHRoaXMudHJpZ2dlckxlc3Nvbk9uY2UoJ2tpbG5fcGF0cm9uYWdlJyk7XG4gICAgdGhpcy5jaGVja0F1dG9EYXduKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBwYXRyb25pemVBcnRpc2FucygpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLnJlc291cmNlcy5ncmFpbiA8IDIgfHwgdGhpcy5zdGF0ZS5yZXNvdXJjZXMuZnVlbCA8IDEpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTmVlZCAyIEdyYWluIGFuZCAxIEtpbG4gRnVlbCB0byBwYXRyb25pemUgdGhlIEFydGlzYW4gR3VpbGQuJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuc3BlbmRIb3VycygyKSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS5yZXNvdXJjZXMuZ3JhaW4gLT0gMjtcbiAgICB0aGlzLnN0YXRlLnJlc291cmNlcy5mdWVsIC09IDE7XG4gICAgdGhpcy5zdGF0ZS5yZXNvdXJjZXMuZ29sZERlcG90ICs9IDI7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSA1NTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NyYWZ0Jyk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7IHNpdGU6ICdndWlsZCcsIHRleHQ6ICcrMlx1MjcyOCBHb2xkIExlYWYnLCBjb2xvcjogJyNmZmU1N2YnIH0pO1xuICAgIHRoaXMudHJpZ2dlckxlc3Nvbk9uY2UoJ2tpbG5fcGF0cm9uYWdlJyk7XG4gICAgdGhpcy5jaGVja0F1dG9EYXduKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgcGFja0NhcmdvRm9yQ2VyZW1vbnkobWF4VW5pdHM6IG51bWJlcik6IHsgc3RvbmU6IG51bWJlcjsgZ29sZDogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGNlcmVtb255ID0gdGhpcy5nZXRDdXJyZW50Q2VyZW1vbnkoKTtcbiAgICBsZXQgc3RvbmVOZWVkID0gTWF0aC5tYXgoMCwgY2VyZW1vbnkuc3RvbmVSZXF1aXJlZCAtIHRoaXMuc3RhdGUuZGVsaXZlcmVkU3RvbmUpO1xuICAgIGxldCBnb2xkTmVlZCA9IE1hdGgubWF4KDAsIGNlcmVtb255LmdvbGRSZXF1aXJlZCAtIHRoaXMuc3RhdGUuZGVsaXZlcmVkR29sZCk7XG5cbiAgICAvLyBTdWJ0cmFjdCBhbHJlYWR5IGluLXRyYW5zaXQgY2FyZ28gc28gd2UgZG9uJ3Qgb3Zlci1zaGlwIHVubmVjZXNzYXJpbHlcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5zdGF0ZS5jb252b3lzKSB7XG4gICAgICBzdG9uZU5lZWQgPSBNYXRoLm1heCgwLCBzdG9uZU5lZWQgLSBjLnN0b25lKTtcbiAgICAgIGdvbGROZWVkID0gTWF0aC5tYXgoMCwgZ29sZE5lZWQgLSBjLmdvbGQpO1xuICAgIH1cblxuICAgIGxldCBzdG9uZSA9IDA7XG4gICAgbGV0IGdvbGQgPSAwO1xuICAgIGxldCByZW1haW5pbmcgPSBtYXhVbml0cztcblxuICAgIC8vIFByaW9yaXRpemUgbmVlZGVkIGNlcmVtb255IG1hdGVyaWFscyBmaXJzdFxuICAgIGNvbnN0IHRha2VTdG9uZUZpcnN0ID0gTWF0aC5taW4ocmVtYWluaW5nLCB0aGlzLnN0YXRlLnJlc291cmNlcy5zdG9uZURlcG90LCBzdG9uZU5lZWQpO1xuICAgIHN0b25lICs9IHRha2VTdG9uZUZpcnN0O1xuICAgIHJlbWFpbmluZyAtPSB0YWtlU3RvbmVGaXJzdDtcblxuICAgIGNvbnN0IHRha2VHb2xkRmlyc3QgPSBNYXRoLm1pbihyZW1haW5pbmcsIHRoaXMuc3RhdGUucmVzb3VyY2VzLmdvbGREZXBvdCwgZ29sZE5lZWQpO1xuICAgIGdvbGQgKz0gdGFrZUdvbGRGaXJzdDtcbiAgICByZW1haW5pbmcgLT0gdGFrZUdvbGRGaXJzdDtcblxuICAgIC8vIEZpbGwgYW55IGxlZnRvdmVyIGNhcGFjaXR5IHdpdGggYXZhaWxhYmxlIGRlcG90IGl0ZW1zXG4gICAgaWYgKHJlbWFpbmluZyA+IDApIHtcbiAgICAgIGNvbnN0IGV4dHJhU3RvbmUgPSBNYXRoLm1pbihyZW1haW5pbmcsIHRoaXMuc3RhdGUucmVzb3VyY2VzLnN0b25lRGVwb3QgLSBzdG9uZSk7XG4gICAgICBzdG9uZSArPSBleHRyYVN0b25lO1xuICAgICAgcmVtYWluaW5nIC09IGV4dHJhU3RvbmU7XG4gICAgfVxuICAgIGlmIChyZW1haW5pbmcgPiAwKSB7XG4gICAgICBjb25zdCBleHRyYUdvbGQgPSBNYXRoLm1pbihyZW1haW5pbmcsIHRoaXMuc3RhdGUucmVzb3VyY2VzLmdvbGREZXBvdCAtIGdvbGQpO1xuICAgICAgZ29sZCArPSBleHRyYUdvbGQ7XG4gICAgICByZW1haW5pbmcgLT0gZXh0cmFHb2xkO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUucmVzb3VyY2VzLnN0b25lRGVwb3QgLT0gc3RvbmU7XG4gICAgdGhpcy5zdGF0ZS5yZXNvdXJjZXMuZ29sZERlcG90IC09IGdvbGQ7XG4gICAgcmV0dXJuIHsgc3RvbmUsIGdvbGQgfTtcbiAgfVxuXG4gIHB1YmxpYyBsYXVuY2hCYXJnZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHRvdGFsRGVwb3QgPSB0aGlzLnN0YXRlLnJlc291cmNlcy5zdG9uZURlcG90ICsgdGhpcy5zdGF0ZS5yZXNvdXJjZXMuZ29sZERlcG90O1xuICAgIGlmICh0b3RhbERlcG90IDw9IDApIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQ3JhZnQgU2FuZHN0b25lIG9yIEdvbGQgTGVhZiBmaXJzdCBzbyB0aGUgYmFyZ2UgaGFzIGNhcmdvIScpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnNwZW5kSG91cnMoMSkpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGNhcGFjaXR5ID0gdGhpcy5zdGF0ZS53YXRlckxldmVsID09PSAnTE9XJyA/IDIgOiAzO1xuICAgIGNvbnN0IGNhcmdvID0gdGhpcy5wYWNrQ2FyZ29Gb3JDZXJlbW9ueShjYXBhY2l0eSk7XG4gICAgY29uc3QgYmFzZVNwZWVkID1cbiAgICAgIHRoaXMuc3RhdGUud2F0ZXJMZXZlbCA9PT0gJ0hJR0gnXG4gICAgICAgID8gMC4xNFxuICAgICAgICA6IHRoaXMuc3RhdGUud2F0ZXJMZXZlbCA9PT0gJ01PREVSQVRFJ1xuICAgICAgICA/IDAuMVxuICAgICAgICA6IDAuMDU1O1xuXG4gICAgY29uc3QgY29udm95OiBDb252b3kgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0Q29udm95SWQrKyxcbiAgICAgIG1vZGU6ICdiYXJnZScsXG4gICAgICBzdG9uZTogY2FyZ28uc3RvbmUsXG4gICAgICBnb2xkOiBjYXJnby5nb2xkLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBzcGVlZDogYmFzZVNwZWVkLFxuICAgICAgaHlkcmF0ZWQ6IGZhbHNlLFxuICAgICAgdHJhcHBlZEJ5U2FuZGJhcjogZmFsc2UsXG4gICAgICBzYW5kYmFyQ2hlY2tlZDogZmFsc2UsXG4gICAgfTtcblxuICAgIHRoaXMuYmFyZ2VzTGF1bmNoZWQgKz0gMTtcbiAgICB0aGlzLnN0YXRlLmNvbnZveXMucHVzaChjb252b3kpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BhZGRsZScpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywge1xuICAgICAgc2l0ZTogJ3JpdmVyJyxcbiAgICAgIHRleHQ6IGBcdTI2RjUgQmFyZ2U6ICR7Y2FyZ28uc3RvbmV9XHVEODNFXHVERUE4ICR7Y2FyZ28uZ29sZH1cdTI3MjhgLFxuICAgICAgY29sb3I6ICcjN2NkY2YwJyxcbiAgICB9KTtcbiAgICB0aGlzLmNoZWNrQXV0b0Rhd24oKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRpc3BhdGNoV2Fnb24oKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB0b3RhbERlcG90ID0gdGhpcy5zdGF0ZS5yZXNvdXJjZXMuc3RvbmVEZXBvdCArIHRoaXMuc3RhdGUucmVzb3VyY2VzLmdvbGREZXBvdDtcbiAgICBpZiAodG90YWxEZXBvdCA8PSAwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0NyYWZ0IFNhbmRzdG9uZSBvciBHb2xkIExlYWYgZmlyc3Qgc28gdGhlIG94LXdhZ29uIGhhcyBjYXJnbyEnKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIGlmICghdGhpcy5zcGVuZEhvdXJzKDEpKSByZXR1cm4gZmFsc2U7XG5cbiAgICBsZXQgaHlkcmF0ZWQgPSBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS5oeWRyYXRlT3hlbiAmJiB0aGlzLnN0YXRlLnJlc291cmNlcy53YXRlciA+PSAyKSB7XG4gICAgICB0aGlzLnN0YXRlLnJlc291cmNlcy53YXRlciAtPSAyO1xuICAgICAgaHlkcmF0ZWQgPSB0cnVlO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5oeWRyYXRlT3hlbiAmJiB0aGlzLnN0YXRlLnJlc291cmNlcy53YXRlciA8IDIpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTm90IGVub3VnaCBXYXRlciBUb2tlbnMgdG8gaHlkcmF0ZSBveGVuXHUyMDE0d2Fnb24gcm9sbGluZyBzbG93bHkuJyk7XG4gICAgfVxuXG4gICAgY29uc3QgY2FyZ28gPSB0aGlzLnBhY2tDYXJnb0ZvckNlcmVtb255KDIpO1xuICAgIGNvbnN0IGNvbnZveTogQ29udm95ID0ge1xuICAgICAgaWQ6IHRoaXMubmV4dENvbnZveUlkKyssXG4gICAgICBtb2RlOiAnd2Fnb24nLFxuICAgICAgc3RvbmU6IGNhcmdvLnN0b25lLFxuICAgICAgZ29sZDogY2FyZ28uZ29sZCxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgc3BlZWQ6IGh5ZHJhdGVkID8gMC4xMjUgOiAwLjA2MixcbiAgICAgIGh5ZHJhdGVkLFxuICAgICAgdHJhcHBlZEJ5U2FuZGJhcjogZmFsc2UsXG4gICAgICBzYW5kYmFyQ2hlY2tlZDogdHJ1ZSxcbiAgICB9O1xuXG4gICAgdGhpcy5zdGF0ZS5jb252b3lzLnB1c2goY29udm95KTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YWdvbicpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywge1xuICAgICAgc2l0ZTogJ2tpbG4nLFxuICAgICAgdGV4dDogaHlkcmF0ZWQgPyAnXHVEODNEXHVEQzAyIEh5ZHJhdGVkIE94LVdhZ29uIScgOiAnXHVEODNEXHVEQzAyIE94LVdhZ29uIERpc3BhdGNoZWQnLFxuICAgICAgY29sb3I6ICcjZmZiZTdkJyxcbiAgICB9KTtcbiAgICB0aGlzLnRyaWdnZXJMZXNzb25PbmNlKCdveF93YWdvbicpO1xuICAgIHRoaXMuY2hlY2tBdXRvRGF3bigpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZHJlZGdlU2FuZGJhcihjb252b3lJZD86IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgdGFyZ2V0ID1cbiAgICAgIGNvbnZveUlkICE9PSB1bmRlZmluZWRcbiAgICAgICAgPyB0aGlzLnN0YXRlLmNvbnZveXMuZmluZCgoYykgPT4gYy5pZCA9PT0gY29udm95SWQgJiYgYy50cmFwcGVkQnlTYW5kYmFyKVxuICAgICAgICA6IHRoaXMuc3RhdGUuY29udm95cy5maW5kKChjKSA9PiBjLnRyYXBwZWRCeVNhbmRiYXIpO1xuXG4gICAgaWYgKCF0YXJnZXQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAoIXRoaXMuc3BlbmRIb3VycygzKSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGFyZ2V0LnRyYXBwZWRCeVNhbmRiYXIgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLnNhbmRiYXJzRHJlZGdlZCArPSAxO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gNjA7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdkcmVkZ2UnKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIHsgc2l0ZTogJ3JpdmVyJywgdGV4dDogJ1x1RDgzQ1x1REY4QiBEcmVkZ2VkISAtM2gnLCBjb2xvcjogJyNmZmYzYTgnIH0pO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQmFtYm9vIGRyZWRnZSBwb2xlcyBjbGVhcmVkIHRoZSBzaWx0ISBCYXJnZSBpcyBtb3ZpbmcgYWdhaW4uJyk7XG4gICAgdGhpcy5jaGVja0F1dG9EYXduKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tBdXRvRGF3bigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5ob3Vyc0xlZnQgPD0gMC4wMSAmJiB0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmFkdmFuY2VEYXduKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGFkdmFuY2VEYXduKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICB0aGlzLnN0YXRlLmRheSArPSAxO1xuICAgIHRoaXMuc3RhdGUuaG91cnNMZWZ0ID0gdGhpcy5zdGF0ZS5tYXhIb3Vyc1BlckRheTtcblxuICAgIC8vIFVwZGF0ZSBzZWFzb24gJiByaXZlciB3YXRlciBsZXZlbFxuICAgIGNvbnN0IHByZXZTZWFzb24gPSB0aGlzLnN0YXRlLnNlYXNvbjtcbiAgICBjb25zdCB7IHNlYXNvbiwgd2F0ZXJMZXZlbCB9ID0gdGhpcy5jb21wdXRlU2Vhc29uKHRoaXMuc3RhdGUuZGF5KTtcbiAgICB0aGlzLnN0YXRlLnNlYXNvbiA9IHNlYXNvbjtcbiAgICB0aGlzLnN0YXRlLndhdGVyTGV2ZWwgPSB3YXRlckxldmVsO1xuXG4gICAgLy8gV2VpciBkZWdyYWRhdGlvblxuICAgIGNvbnN0IHdlYXIgPSBzZWFzb24gPT09ICd3ZXQnID8gOCA6IHNlYXNvbiA9PT0gJ3RyYW5zaXRpb24nID8gNiA6IDU7XG4gICAgdGhpcy5zdGF0ZS53ZWlySW50ZWdyaXR5ID0gTWF0aC5tYXgoMTUsIHRoaXMuc3RhdGUud2VpckludGVncml0eSAtIHdlYXIpO1xuXG4gICAgLy8gS3lhdWtzZSBkYWlseSBoYXJ2ZXN0IGJhc2VkIG9uIHdlaXIgaW50ZWdyaXR5ICYgc2Vhc29uXG4gICAgY29uc3QgaW50ZWdyaXR5RmFjdG9yID0gdGhpcy5zdGF0ZS53ZWlySW50ZWdyaXR5IC8gMTAwO1xuICAgIGNvbnN0IGJhc2VHcmFpbiA9IHNlYXNvbiA9PT0gJ2RyeScgPyA0IDogNjtcbiAgICBjb25zdCBncmFpbkdhaW4gPSBNYXRoLm1heCgyLCBNYXRoLnJvdW5kKGJhc2VHcmFpbiAqIGludGVncml0eUZhY3RvcikpO1xuICAgIGNvbnN0IHdhdGVyR2FpbiA9IHNlYXNvbiA9PT0gJ3dldCcgPyA0IDogc2Vhc29uID09PSAndHJhbnNpdGlvbicgPyAyIDogMTtcblxuICAgIHRoaXMuc3RhdGUucmVzb3VyY2VzLmdyYWluICs9IGdyYWluR2FpbjtcbiAgICB0aGlzLnN0YXRlLnJlc291cmNlcy53YXRlciArPSB3YXRlckdhaW47XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd3ZWlyJyk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7XG4gICAgICBzaXRlOiAnd2VpcicsXG4gICAgICB0ZXh0OiBgRGF3biBIYXJ2ZXN0OiArJHtncmFpbkdhaW59XHVEODNDXHVERjNFICske3dhdGVyR2Fpbn1cdUQ4M0RcdURDQTdgLFxuICAgICAgY29sb3I6ICcjYThmMGI4JyxcbiAgICB9KTtcblxuICAgIC8vIFVwZGF0ZSBzcGVlZCBvZiBhY3RpdmUgYmFyZ2VzIHRvIHJlZmxlY3QgbmV3IHdhdGVyIGxldmVsXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuc3RhdGUuY29udm95cykge1xuICAgICAgaWYgKGMubW9kZSA9PT0gJ2JhcmdlJykge1xuICAgICAgICBjLnNwZWVkID1cbiAgICAgICAgICB3YXRlckxldmVsID09PSAnSElHSCcgPyAwLjE0IDogd2F0ZXJMZXZlbCA9PT0gJ01PREVSQVRFJyA/IDAuMSA6IDAuMDU1O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENoZWNrIGRlYWRsaW5lIGZvciBjdXJyZW50IGNlcmVtb255XG4gICAgY29uc3QgY2VyZW1vbnkgPSB0aGlzLmdldEN1cnJlbnRDZXJlbW9ueSgpO1xuICAgIGlmICh0aGlzLnN0YXRlLmRheSA+IGNlcmVtb255LmRlYWRsaW5lRGF5KSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnBhdXNlZCA9IHRydWU7XG4gICAgICB0aGlzLnN0YXRlLmVuZFJlYXNvbiA9IGBUaGUgbW9ua3MgYXJyaXZlZCBvbiBEYXkgJHtjZXJlbW9ueS5kZWFkbGluZURheX0gZm9yICR7Y2VyZW1vbnkubmFtZX0sIGJ1dCB0aGUgc3R1cGEgc3RpbGwgbmVlZGVkICR7TWF0aC5tYXgoXG4gICAgICAgIDAsXG4gICAgICAgIGNlcmVtb255LnN0b25lUmVxdWlyZWQgLSB0aGlzLnN0YXRlLmRlbGl2ZXJlZFN0b25lXG4gICAgICApfSBTYW5kc3RvbmUgYW5kICR7TWF0aC5tYXgoMCwgY2VyZW1vbnkuZ29sZFJlcXVpcmVkIC0gdGhpcy5zdGF0ZS5kZWxpdmVyZWRHb2xkKX0gR29sZCBMZWFmLmA7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBUcmlnZ2VyIGRyb3VnaHQgbGVzc29uIG9uIGZpcnN0IERyeSBTZWFzb25cbiAgICBpZiAoc2Vhc29uID09PSAnZHJ5JyAmJiBwcmV2U2Vhc29uICE9PSAnZHJ5Jykge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHRoaXMudHJpZ2dlckxlc3Nvbk9uY2UoJ2Ryb3VnaHQnKTtcbiAgICB9IGVsc2UgaWYgKGNlcmVtb255LmRlYWRsaW5lRGF5IC0gdGhpcy5zdGF0ZS5kYXkgPT09IDEpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTW9ua3MgYXJyaXZlIHRvbW9ycm93IGZvciAke2NlcmVtb255Lm5hbWV9IWApO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVTZWFzb24oZGF5OiBudW1iZXIpOiB7IHNlYXNvbjogU2Vhc29uVHlwZTsgd2F0ZXJMZXZlbDogV2F0ZXJMZXZlbCB9IHtcbiAgICBpZiAoZGF5IDw9IDYpIHJldHVybiB7IHNlYXNvbjogJ3dldCcsIHdhdGVyTGV2ZWw6ICdISUdIJyB9O1xuICAgIGlmIChkYXkgPD0gOCkgcmV0dXJuIHsgc2Vhc29uOiAndHJhbnNpdGlvbicsIHdhdGVyTGV2ZWw6ICdNT0RFUkFURScgfTtcbiAgICBpZiAoZGF5IDw9IDE0KSByZXR1cm4geyBzZWFzb246ICdkcnknLCB3YXRlckxldmVsOiAnTE9XJyB9O1xuICAgIGlmIChkYXkgPD0gMTYpIHJldHVybiB7IHNlYXNvbjogJ3RyYW5zaXRpb24nLCB3YXRlckxldmVsOiAnTU9ERVJBVEUnIH07XG4gICAgcmV0dXJuIHsgc2Vhc29uOiAnd2V0Jywgd2F0ZXJMZXZlbDogJ0hJR0gnIH07XG4gIH1cblxuICBwdWJsaWMgc3RlcChkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGF1c2VkKSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkdFNlY29uZHMsIDAuMjUpO1xuXG4gICAgLy8gR2VudGxlIHJlYWwtdGltZSBkYXl0aW1lIGNsb2NrIHByb2dyZXNzaW9uIChwbGF5ZXIgY2FuIGFsc28gYWN0IGZhc3Qgb3IgdGFwIE5leHQgRGF3bilcbiAgICB0aGlzLnN0YXRlLmhvdXJzTGVmdCA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuaG91cnNMZWZ0IC0gZHQgKiAwLjE0KTtcblxuICAgIC8vIE1vdmUgY29udm95cyBhbG9uZyB0aGVpciByb3V0ZXNcbiAgICBjb25zdCBjb21wbGV0ZWQ6IENvbnZveVtdID0gW107XG4gICAgZm9yIChjb25zdCBjb252b3kgb2YgdGhpcy5zdGF0ZS5jb252b3lzKSB7XG4gICAgICBpZiAoY29udm95LnRyYXBwZWRCeVNhbmRiYXIpIGNvbnRpbnVlO1xuXG4gICAgICBjb252b3kucHJvZ3Jlc3MgPSBNYXRoLm1pbigxLCBjb252b3kucHJvZ3Jlc3MgKyBjb252b3kuc3BlZWQgKiBkdCk7XG5cbiAgICAgIC8vIENoZWNrIGZvciBzdWRkZW4gcml2ZXIgc2FuZGJhciBtaWQtcm91dGVcbiAgICAgIGlmIChjb252b3kubW9kZSA9PT0gJ2JhcmdlJyAmJiAhY29udm95LnNhbmRiYXJDaGVja2VkICYmIGNvbnZveS5wcm9ncmVzcyA+PSAwLjQyKSB7XG4gICAgICAgIGNvbnZveS5zYW5kYmFyQ2hlY2tlZCA9IHRydWU7XG4gICAgICAgIGNvbnN0IHNhbmRiYXJDaGFuY2UgPVxuICAgICAgICAgIHRoaXMuc3RhdGUud2F0ZXJMZXZlbCA9PT0gJ0xPVydcbiAgICAgICAgICAgID8gMC43OFxuICAgICAgICAgICAgOiB0aGlzLnN0YXRlLndhdGVyTGV2ZWwgPT09ICdNT0RFUkFURSdcbiAgICAgICAgICAgID8gMC40OFxuICAgICAgICAgICAgOiB0aGlzLmJhcmdlc0xhdW5jaGVkID09PSAyXG4gICAgICAgICAgICA/IDEuMCAvLyBHdWFyYW50ZWVkIGVkdWNhdGlvbmFsIGVuY291bnRlciBvbiAybmQgYmFyZ2Ugc28gc3R1ZGVudHMgYWx3YXlzIGxlYXJuIGJhbWJvbyBkcmVkZ2luZyFcbiAgICAgICAgICAgIDogMC4yO1xuXG4gICAgICAgIGlmICh0aGlzLnJhbmQoKSA8IHNhbmRiYXJDaGFuY2UpIHtcbiAgICAgICAgICBjb252b3kudHJhcHBlZEJ5U2FuZGJhciA9IHRydWU7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NhbmRiYXJTcGF3bmVkJywgY29udm95KTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1JpdmVyIHNhbmRiYXIhIFRhcCB0aGUgdHJhcHBlZCBiYXJnZSB0byBkcmVkZ2Ugd2l0aCBiYW1ib28gcG9sZXMgKC0zaCkuJyk7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyTGVzc29uT25jZSgnc2FuZGJhcicpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChjb252b3kucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICBjb21wbGV0ZWQucHVzaChjb252b3kpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChjb21wbGV0ZWQubGVuZ3RoID4gMCkge1xuICAgICAgZm9yIChjb25zdCBjb252b3kgb2YgY29tcGxldGVkKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuY29udm95cyA9IHRoaXMuc3RhdGUuY29udm95cy5maWx0ZXIoKGMpID0+IGMuaWQgIT09IGNvbnZveS5pZCk7XG4gICAgICAgIHRoaXMuc3RhdGUuZGVsaXZlcmVkU3RvbmUgKz0gY29udm95LnN0b25lO1xuICAgICAgICB0aGlzLnN0YXRlLmRlbGl2ZXJlZEdvbGQgKz0gY29udm95LmdvbGQ7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gKGNvbnZveS5zdG9uZSArIGNvbnZveS5nb2xkKSAqIDQwO1xuICAgICAgICBpZiAoY29udm95Lm1vZGUgPT09ICdiYXJnZScpIHRoaXMuc3RhdGUuYmFyZ2VzRGVsaXZlcmVkICs9IDE7XG4gICAgICAgIGVsc2UgdGhpcy5zdGF0ZS53YWdvbnNEZWxpdmVyZWQgKz0gMTtcblxuICAgICAgICB0aGlzLmVtaXQoJ2NvbnZveURlbGl2ZXJlZCcsIGNvbnZveSk7XG4gICAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywge1xuICAgICAgICAgIHNpdGU6ICdzdHVwYScsXG4gICAgICAgICAgdGV4dDogYERlbGl2ZXJlZCArJHtjb252b3kuc3RvbmV9XHVEODNFXHVERUE4ICske2NvbnZveS5nb2xkfVx1MjcyOGAsXG4gICAgICAgICAgY29sb3I6ICcjZmZlODg1JyxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NoaW1lJyk7XG4gICAgICAgIHRoaXMuY2hlY2tDZXJlbW9ueUNvbXBsZXRpb24oKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5ob3Vyc0xlZnQgPD0gMC4wMSAmJiB0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmFkdmFuY2VEYXduKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0NlcmVtb255Q29tcGxldGlvbigpOiB2b2lkIHtcbiAgICBjb25zdCBjZXJlbW9ueSA9IHRoaXMuZ2V0Q3VycmVudENlcmVtb255KCk7XG4gICAgaWYgKFxuICAgICAgdGhpcy5zdGF0ZS5kZWxpdmVyZWRTdG9uZSA+PSBjZXJlbW9ueS5zdG9uZVJlcXVpcmVkICYmXG4gICAgICB0aGlzLnN0YXRlLmRlbGl2ZXJlZEdvbGQgPj0gY2VyZW1vbnkuZ29sZFJlcXVpcmVkXG4gICAgKSB7XG4gICAgICBjb25zdCBkYXlzRWFybHkgPSBNYXRoLm1heCgwLCBjZXJlbW9ueS5kZWFkbGluZURheSAtIHRoaXMuc3RhdGUuZGF5KTtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMjUwICsgZGF5c0Vhcmx5ICogNTA7XG4gICAgICB0aGlzLnN0YXRlLnN0dXBhU3RhZ2UgPSBjZXJlbW9ueS5zdHVwYVN0YWdlQWZ0ZXI7XG5cbiAgICAgIC8vIEV4Y2VzcyBtYXRlcmlhbHMgY2FycnkgaW50byBuZXh0IGNlcmVtb255IVxuICAgICAgdGhpcy5zdGF0ZS5kZWxpdmVyZWRTdG9uZSAtPSBjZXJlbW9ueS5zdG9uZVJlcXVpcmVkO1xuICAgICAgdGhpcy5zdGF0ZS5kZWxpdmVyZWRHb2xkIC09IGNlcmVtb255LmdvbGRSZXF1aXJlZDtcblxuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2hpbWUnKTtcbiAgICAgIHRoaXMuZW1pdCgnY2VyZW1vbnlDb21wbGV0ZScsIGNlcmVtb255KTtcbiAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywge1xuICAgICAgICBzaXRlOiAnc3R1cGEnLFxuICAgICAgICB0ZXh0OiBgXHUyNzI2ICR7Y2VyZW1vbnkubmFtZX0gQ29tcGxldGUhIFx1MjcyNmAsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTU3ZicsXG4gICAgICB9KTtcblxuICAgICAgaWYgKHRoaXMuc3RhdGUuY2VyZW1vbnlJbmRleCA+PSBDRVJFTU9OSUVTLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICAgIHRoaXMuc3RhdGUucGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5zdGF0ZS5lbmRSZWFzb24gPVxuICAgICAgICAgICdBbGwgdGhyZWUgRGVkaWNhdGlvbiBDZXJlbW9uaWVzIHN1Y2NlZWRlZCEgQmFnYW5cdTIwMTlzIGdvbGRlbiBzcGlyZSBzaGluZXMgb3ZlciB0aGUgSXJyYXdhZGR5IHZhbGxleS4nO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5jZXJlbW9ueUluZGV4ICs9IDE7XG4gICAgICAgIC8vIEZlc3RpdmFsIHJld2FyZCBmcm9tIGdyYXRlZnVsIGNvbW11bml0eVxuICAgICAgICB0aGlzLnN0YXRlLnJlc291cmNlcy5ncmFpbiArPSAzO1xuICAgICAgICB0aGlzLnN0YXRlLnJlc291cmNlcy53YXRlciArPSAyO1xuICAgICAgICB0aGlzLnRyaWdnZXJMZXNzb25PbmNlKCdjZXJlbW9ueScpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgTGVzc29uSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBUdXRvcmlhbFN0ZXAge1xuICBraWNrZXI6IHN0cmluZztcbiAgdGl0bGU6IHN0cmluZztcbiAgYm9keTogc3RyaW5nO1xuICB2b2NhYlRlcm06IHN0cmluZztcbiAgdm9jYWJEZWY6IHN0cmluZztcbiAgdGlwOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgRWR1Y2F0aW9uYWxMZXNzb24ge1xuICBpZDogTGVzc29uSWQ7XG4gIGtpY2tlcjogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIHZvY2FiVGVybTogc3RyaW5nO1xuICB2b2NhYkRlZjogc3RyaW5nO1xuICByZWFsV29ybGQ6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIGtpY2tlcjogJ1NURVAgMSBPRiA0IFx1MjAyMiBZT1VSIFJPWUFMIERVVFknLFxuICAgIHRpdGxlOiAnV2VsY29tZSwgSXJyYXdhZGR5IExvZ2lzdGljcyBTdGV3YXJkIScsXG4gICAgYm9keTogJ0NlbnRyYWwgTXlhbm1hclx1MjAxOXMgQmFnYW4gaGVhcnRsYW5kIHNpdHMgaW4gYSBob3QgZHJ5IHpvbmUuIFlvdXIgam9iIGlzIHRvIGxpbmsgS3lhdWtzZVx1MjAxOXMgbHVzaCBpcnJpZ2F0ZWQgcmljZSBib3dscyAob24gdGhlIHJpZ2h0KSB0byBCYWdhblx1MjAxOXMgZ29sZGVuIHN0dXBhIGNvbnN0cnVjdGlvbiBzaXRlICh0b3AtbGVmdCkgdXNpbmcgdGhlIHdpbmRpbmcgSXJyYXdhZGR5IFJpdmVyLicsXG4gICAgdm9jYWJUZXJtOiAnTG9naXN0aWNzJyxcbiAgICB2b2NhYkRlZjogJ1BsYW5uaW5nIGhvdyBmb29kLCB3YXRlciwgdG9vbHMsIGFuZCBidWlsZGluZyBtYXRlcmlhbHMgbW92ZSBmcm9tIHdoZXJlIHRoZXkgYXJlIG1hZGUgdG8gd2hlcmUgdGhleSBhcmUgbmVlZGVkIG9uIHRpbWUuJyxcbiAgICB0aXA6ICdDb21wbGV0ZSAzIERlZGljYXRpb24gQ2VyZW1vbmllcyBiZWZvcmUgdGhlIG1vbmtzIGFycml2ZSB0byB3aW4hJyxcbiAgfSxcbiAge1xuICAgIGtpY2tlcjogJ1NURVAgMiBPRiA0IFx1MjAyMiBTRUFTT05TICYgV0FURVIgR0FVR0VTJyxcbiAgICB0aXRsZTogJ1JlYWQgdGhlIFJpdmVyYmFuayBXYXRlciBHYXVnZXMnLFxuICAgIGJvZHk6ICdXYXRjaCB0aGUgY29sb3ItY29kZWQgd29vZGVuIHBvc3RzIGFsb25nIHRoZSBJcnJhd2FkZHkgcml2ZXJiYW5rcyEgRHVyaW5nIHRoZSBXZXQgU2Vhc29uIChHcmVlbi9ISUdIKSwgcml2ZXIgYmFyZ2VzIGdsaWRlIGZhc3QgYW5kIGNhcnJ5IGJpZyBsb2Fkcy4gRHVyaW5nIHRoZSBEcnkgU2Vhc29uIERyb3VnaHQgKFJlZC9MT1cpLCB3YXRlciBkcm9wcywgc2FuZGJhcnMgYXBwZWFyLCBhbmQgb3ZlcmxhbmQgb3gtd2Fnb25zIGJlY29tZSBlc3NlbnRpYWwuJyxcbiAgICB2b2NhYlRlcm06ICdJcnJpZ2F0aW9uICYgV2VpcicsXG4gICAgdm9jYWJEZWY6ICdBIHdlaXIgaXMgYSBsb3cgd29vZGVuLWFuZC1zdG9uZSBkYW0gYWNyb3NzIGEgY2FuYWwgdGhhdCBndWlkZXMgcml2ZXIgd2F0ZXIgaW50byB0ZXJyYWNlZCByaWNlIHBhZGRpZXMgc28gY3JvcHMgZ3JvdyBldmVuIGluIGRyeSBtb250aHMuJyxcbiAgICB0aXA6ICdLZWVwIEt5YXVrc2UgV2VpciBpbnRlZ3JpdHkgaGlnaCBzbyBldmVyeSBkYXduIGJyaW5ncyBmcmVzaCBHcmFpbiBhbmQgV2F0ZXIgVG9rZW5zLicsXG4gIH0sXG4gIHtcbiAgICBraWNrZXI6ICdTVEVQIDMgT0YgNCBcdTIwMjIgQ1JBRlRJTkcgJiBTSElQUElORycsXG4gICAgdGl0bGU6ICdUdXJuIEdyYWluICYgRnVlbCBpbnRvIFNhbmRzdG9uZSAmIEdvbGQnLFxuICAgIGJvZHk6ICdGaXJzdCwgdXNlIEdyYWluIGFuZCBLaWxuIEZ1ZWwgYXQgdGhlIEJyaWNrIEtpbG4gdG8gZmlyZSBQb2xpc2hlZCBTYW5kc3RvbmUgQmxvY2tzLCBhbmQgcGF0cm9uaXplIHRoZSBBcnRpc2FuIEd1aWxkIHRvIGhhbW1lciBHb2xkIExlYWYuIFRoZW4gZGlzcGF0Y2ggYSBSaXZlciBCYXJnZSBvciBPeC1XYWdvbiB0byBkZWxpdmVyIHRob3NlIG1hdGVyaWFscyBmcm9tIHlvdXIgZGVwb3QgdG8gdGhlIEJhZ2FuIFN0dXBhIScsXG4gICAgdm9jYWJUZXJtOiAnUGF0cm9uYWdlJyxcbiAgICB2b2NhYkRlZjogJ1N1cHBvcnRpbmcgc2tpbGxlZCBjcmFmdHNwZW9wbGUgd2l0aCBmb29kLCBzaGVsdGVyLCBhbmQgc3VwcGxpZXMgc28gdGhleSBjYW4gZGVkaWNhdGUgdGhlaXIgdGltZSB0byBpbnRyaWNhdGUgYXJ0IGFuZCBhcmNoaXRlY3R1cmUuJyxcbiAgICB0aXA6ICdZb3UgY2FuIHRhcCBidWlsZGluZ3Mgb24gdGhlIG1hcCBvciB1c2UgdGhlIGNsZWFuIEFjdGlvbiBCYXIgYWxvbmcgdGhlIGJvdHRvbS4nLFxuICB9LFxuICB7XG4gICAga2lja2VyOiAnU1RFUCA0IE9GIDQgXHUyMDIyIERBWVRJTUUgSE9VUlMgJiBTQU5EQkFSUycsXG4gICAgdGl0bGU6ICdCdWRnZXQgWW91ciAxMiBEYXl0aW1lIEhvdXJzJyxcbiAgICBib2R5OiAnRXZlcnkgZGF5IGdpdmVzIHlvdSAxMiBEYXl0aW1lIEhvdXJzLiBBY3Rpb25zIGNvc3QgaG91cnMsIGFuZCBzdWRkZW4gcml2ZXIgc2FuZGJhcnMgY2FuIHRyYXAgYmFyZ2VzXHUyMDE0dGFwIGEgdHJhcHBlZCBiYXJnZSB0byBjbGVhciB0aGUgc2lsdCB3aXRoIGJhbWJvbyBkcmVkZ2UgcG9sZXMgKC0zaCkuIFdoZW4gaG91cnMgcnVuIGxvdywgdGFwIE5leHQgRGF3biB0byBoYXJ2ZXN0IEt5YXVrc2VcdTIwMTlzIGNyb3BzIScsXG4gICAgdm9jYWJUZXJtOiAnRHJlZGdpbmcnLFxuICAgIHZvY2FiRGVmOiAnU2Nvb3Bpbmcgb3IgcHVzaGluZyBhd2F5IHNoYWxsb3cgcml2ZXIgbXVkIGFuZCBzaWx0IHNvIGNhcmdvIGJvYXRzIGNhbiBwYXNzIHNhZmVseSB3aXRob3V0IHJ1bm5pbmcgYWdyb3VuZC4nLFxuICAgIHRpcDogJ1JlYWR5IHRvIGxlYWQgdGhlIHZhbGxleT8gQ2xpY2sgU3RhcnQgTWFuYWdpbmcgdG8gYmVnaW4gRGF5IDEhJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBFRFVDQVRJT05BTF9MRVNTT05TOiBSZWNvcmQ8TGVzc29uSWQsIEVkdWNhdGlvbmFsTGVzc29uPiA9IHtcbiAgd2Vpcjoge1xuICAgIGlkOiAnd2VpcicsXG4gICAga2lja2VyOiAnSVJSSUdBVElPTiBFTkdJTkVFUklORycsXG4gICAgdGl0bGU6ICdNYWludGFpbmluZyB0aGUgS3lhdWtzZSBXZWlyJyxcbiAgICBib2R5OiAnRmxvb2R3YXRlcnMgYW5kIHJpdmVyIHNpbHQgc2xvd2x5IHdlYXIgZG93biBLeWF1a3NlXHUyMDE5cyB0aW1iZXIgc2x1aWNlIGdhdGVzLiBSZXBhaXJpbmcgdGhlIHdlaXIgcmVzdG9yZXMgc3RlYWR5IGNhbmFsIGZsb3csIGJvb3N0aW5nIGJvdGggdG9tb3Jyb3dcdTIwMTlzIHJpY2UgaGFydmVzdCBhbmQgeW91ciBzdG9yZWQgV2F0ZXIgVG9rZW5zLicsXG4gICAgdm9jYWJUZXJtOiAnV2VpciAoU2x1aWNlIERhbSknLFxuICAgIHZvY2FiRGVmOiAnQSBsb3cgYmFycmllciBidWlsdCBhY3Jvc3MgYSBzdHJlYW0gb3IgY2FuYWwgdGhhdCByYWlzZXMgd2F0ZXIgaGVpZ2h0IGdlbnRseSBzbyBncmF2aXR5IHB1bGxzIHdhdGVyIGludG8gc2lkZSBpcnJpZ2F0aW9uIGRpdGNoZXMuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IE1vZGVybiBmYXJtZXJzIGFuZCB3YXRlciBlbmdpbmVlcnMgaW5zcGVjdCBkYW1zLCBjYW5hbHMsIGFuZCByZXNlcnZvaXJzIGV2ZXJ5IHNlYXNvbiBzbyBvbmUgZHJ5IHdlZWsgZG9lc25cdTIwMTl0IHJ1aW4gYW4gZW50aXJlIGhhcnZlc3QuJyxcbiAgfSxcbiAgZHJvdWdodDoge1xuICAgIGlkOiAnZHJvdWdodCcsXG4gICAga2lja2VyOiAnU0VBU09OQUwgQ0xJTUFURSBTSElGVCcsXG4gICAgdGl0bGU6ICdEcnkgU2Vhc29uIERyb3VnaHQgSGFzIEFycml2ZWQhJyxcbiAgICBib2R5OiAnVGhlIG1vbnNvb24gcmFpbnMgaGF2ZSBzdG9wcGVkIGFuZCB0aGUgSXJyYXdhZGR5IHdhdGVyIGxldmVsIGhhcyBkcm9wcGVkIHRvIExPVyAoUmVkIG9uIHRoZSByaXZlcmJhbmsgZ2F1Z2VzKS4gUml2ZXIgYmFyZ2VzIG5vdyBtb3ZlIHNsb3dseSwgY2FycnkgbGVzcyBjYXJnbywgYW5kIGZyZXF1ZW50bHkgZ2V0IHN0dWNrIG9uIHNoYWxsb3cgc2FuZGJhcnMhJyxcbiAgICB2b2NhYlRlcm06ICdXYXRlciBCdWRnZXQnLFxuICAgIHZvY2FiRGVmOiAnVHJhY2tpbmcgaG93IG11Y2ggd2F0ZXIgeW91IGNvbGxlY3QgdmVyc3VzIGhvdyBtdWNoIHlvdSBzcGVuZCBvbiBjcm9wcywgcGVvcGxlLCBhbmQgbGl2ZXN0b2NrIGR1cmluZyBkcnkgbW9udGhzLicsXG4gICAgcmVhbFdvcmxkOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBXaGVuIHJpdmVycyBkcm9wIGR1cmluZyBkcm91Z2h0c1x1MjAxNGZyb20gdGhlIElycmF3YWRkeSB0byB0aGUgTWlzc2lzc2lwcGlcdTIwMTRjYXJnbyBzaGlwcyBtdXN0IGxpZ2h0ZW4gbG9hZHMgb3Igc2hpZnQgZnJlaWdodCB0byBsYW5kIHRydWNrcyBhbmQgdHJhaW5zLicsXG4gIH0sXG4gIG94X3dhZ29uOiB7XG4gICAgaWQ6ICdveF93YWdvbicsXG4gICAga2lja2VyOiAnT1ZFUkxBTkQgVFJBREUtT0ZGUycsXG4gICAgdGl0bGU6ICdEcnktWm9uZSBPeC1XYWdvbnMgJiBIeWRyYXRpb24nLFxuICAgIGJvZHk6ICdXaGVuIHRoZSByaXZlciBpcyB0b28gc2hhbGxvdywgd29vZGVuIG94LWNhcnRzIGZvbGxvdyB0aGUgZHVzdHkgd2VzdGVybiBjYXJhdmFuIHJvYWQuIFRoZXkgbmV2ZXIgaGl0IHNhbmRiYXJzLCBidXQgaGF1bGluZyBoZWF2eSBzYW5kc3RvbmUgaW4gZHJ5IGhlYXQgaXMgc2xvdyB1bmxlc3MgeW91IHNwZW5kIFdhdGVyIFRva2VucyB0byBrZWVwIHlvdXIgb3hlbiBoeWRyYXRlZCBhbmQgc3Ryb25nLicsXG4gICAgdm9jYWJUZXJtOiAnVHJhZGUtb2ZmJyxcbiAgICB2b2NhYkRlZjogJ0dpdmluZyB1cCBvbmUgdmFsdWFibGUgcmVzb3VyY2UgKFdhdGVyIFRva2VucykgdG8gZ2FpbiBhbm90aGVyIGFkdmFudGFnZSAoZmFzdGVyIG92ZXJsYW5kIGRlbGl2ZXJ5IHNwZWVkKS4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogRXZlcnkgc3VwcGx5IGNoYWluIGJhbGFuY2VzIGNvc3QsIHNwZWVkLCBhbmQgcmVsaWFiaWxpdHlcdTIwMTRjaG9vc2luZyBiZXR3ZWVuIGNoZWFwZXIgd2F0ZXIgc2hpcHBpbmcgYW5kIGZhc3Rlciwgd2VhdGhlci1wcm9vZiBsYW5kIHJvdXRlcy4nLFxuICB9LFxuICBzYW5kYmFyOiB7XG4gICAgaWQ6ICdzYW5kYmFyJyxcbiAgICBraWNrZXI6ICdSSVZFUiBIQVpBUkQgQUxFUlQnLFxuICAgIHRpdGxlOiAnQmFyZ2UgVHJhcHBlZCBvbiBhIFJpdmVyIFNhbmRiYXIhJyxcbiAgICBib2R5OiAnTW92aW5nIHJpdmVyIHdhdGVyIGRyb3BzIHNhbmQgYW5kIHNpbHQgaW50byBoaWRkZW4gc2hhbGxvdyBtb3VuZHMuIFlvdXIgYmFyZ2UgaGFzIHJ1biBhZ3JvdW5kISBUYXAgdGhlIGZsYXNoaW5nIGJhcmdlIG9uIHRoZSByaXZlciAob3IgdGhlIHJlZCBEcmVkZ2UgYnV0dG9uKSB0byBzZW5kIGNyZXdtZW4gd2l0aCBtYW51YWwgYmFtYm9vIGRyZWRnZSBwb2xlcy4nLFxuICAgIHZvY2FiVGVybTogJ1NhbmRiYXIgJiBEcmVkZ2luZycsXG4gICAgdm9jYWJEZWY6ICdBIHNhbmRiYXIgaXMgYSByaWRnZSBvZiBzYW5kIGJ1aWx0IHVwIGJ5IHJpdmVyIGN1cnJlbnRzLiBEcmVkZ2luZyBjbGVhcnMgdGhhdCBzaWx0IGF3YXksIGJ1dCBtYW51YWwgYmFtYm9vIGRyZWRnaW5nIHRha2VzIDMgcHJlY2lvdXMgZGF5dGltZSBob3Vycy4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogUG9ydCBhdXRob3JpdGllcyBhcm91bmQgdGhlIHdvcmxkIGNvbnRpbnVvdXNseSBkcmVkZ2Ugc2hpcHBpbmcgY2hhbm5lbHMgc28gdml0YWwgZm9vZCBhbmQgc3VwcGx5IHNoaXBzIGRvblx1MjAxOXQgZ2V0IHN0cmFuZGVkLicsXG4gIH0sXG4gIGtpbG5fcGF0cm9uYWdlOiB7XG4gICAgaWQ6ICdraWxuX3BhdHJvbmFnZScsXG4gICAga2lja2VyOiAnQ1JBRlQgJiBTVVBQTFkgQ0hBSU4nLFxuICAgIHRpdGxlOiAnS2lsbiBGdWVsICYgQXJ0aXNhbiBQYXRyb25hZ2UnLFxuICAgIGJvZHk6ICdNb251bWVudCBidWlsZGluZyBkZXBlbmRzIG9uIGFncmljdWx0dXJlISBLeWF1a3NlIGdyYWluIGZlZWRzIGJyaWNrbWFrZXJzIGFuZCBnb2xkLWxlYWYgYXJ0aXNhbnMsIHdoaWxlIGRyeS16b25lIGZpcmV3b29kIGZ1ZWxzIHRoZSB0ZXJyYWNvdHRhIGtpbG5zIHRoYXQgYmFrZSBicmlja3MgYW5kIHByZXBhcmUgc2FuZHN0b25lLicsXG4gICAgdm9jYWJUZXJtOiAnS2lsbiAmIFBhdHJvbmFnZScsXG4gICAgdm9jYWJEZWY6ICdBIGtpbG4gaXMgYSBoaWdoLWhlYXQgY2xheSBvdmVuIGZvciBmaXJpbmcgYnJpY2tzIGFuZCBzdG9uZS4gUGF0cm9uYWdlIG1lYW5zIGZ1bmRpbmcgYW5kIGZlZWRpbmcgc2tpbGxlZCBhcnRpc2FucyBzbyB0aGV5IGNhbiBjcmFmdCBmaW5lIGdvbGQgbGVhZi4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogTGFyZ2UgZW5naW5lZXJpbmcgcHJvamVjdHMgcmVseSBvbiBhbiBpbnZpc2libGUgd2ViIG9mIGVuZXJneSAoZnVlbCksIGZvb2QsIHJhdyBtYXRlcmlhbHMsIGFuZCBza2lsbGVkIHdvcmtlcnMgd29ya2luZyBpbiBzeW5jLicsXG4gIH0sXG4gIGNlcmVtb255OiB7XG4gICAgaWQ6ICdjZXJlbW9ueScsXG4gICAga2lja2VyOiAnREVESUNBVElPTiBNSUxFU1RPTkUnLFxuICAgIHRpdGxlOiAnTW9ua3MgQXJyaXZlIGZvciB0aGUgRGVkaWNhdGlvbiBDZXJlbW9ueSEnLFxuICAgIGJvZHk6ICdCcmFzcyB0ZW1wbGUgY2hpbWVzIGVjaG8gYWNyb3NzIHRoZSB2YWxsZXkhIERlbGl2ZXJpbmcgcG9saXNoZWQgc2FuZHN0b25lIGFuZCBnb2xkIGxlYWYgYmVmb3JlIHRoZSBkZWFkbGluZSBsZXRzIEJhZ2FuXHUyMDE5cyBidWlsZGVycyBjb21wbGV0ZSB0aGlzIHRlcnJhY2Ugb24gc2NoZWR1bGUgYW5kIGNlbGVicmF0ZSB3aXRoIHRoZSBjb21tdW5pdHkuJyxcbiAgICB2b2NhYlRlcm06ICdTdXBwbHktQ2hhaW4gUXVvdGEnLFxuICAgIHZvY2FiRGVmOiAnQSBzcGVjaWZpYyB0YXJnZXQgYW1vdW50IG9mIG1hdGVyaWFscyB0aGF0IG11c3QgYXJyaXZlIGF0IGEgZGVzdGluYXRpb24gYmVmb3JlIGEgZml4ZWQgZGVhZGxpbmUuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IEhvc3BpdGFscywgc2Nob29scywgYW5kIGNvbnN0cnVjdGlvbiB0ZWFtcyB1c2UgbWlsZXN0b25lIHNjaGVkdWxlcyB0byBtYWtlIHN1cmUgY3JpdGljYWwgc3VwcGxpZXMgYXJyaXZlIGJlZm9yZSBvcGVuaW5nIGRheS4nLFxuICB9LFxufTtcbiIsICJpbXBvcnQgeyBFRFVDQVRJT05BTF9MRVNTT05TLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4vZWR1Y2F0aW9uJztcbmltcG9ydCB7IENFUkVNT05JRVMsIHR5cGUgVmFsbGV5U2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IFZhbGxleUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IExlc3NvbklkLCBTaW11bGF0aW9uU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gYnlJZDxUIGV4dGVuZHMgSFRNTEVsZW1lbnQ+KGlkOiBzdHJpbmcpOiBUIHtcbiAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7XG4gIGlmICghZWwpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyBET00gZWxlbWVudCAjJHtpZH1gKTtcbiAgcmV0dXJuIGVsIGFzIFQ7XG59XG5cbmV4cG9ydCBjbGFzcyBWYWxsZXlVSSB7XG4gIHByaXZhdGUgc2ltOiBWYWxsZXlTaW11bGF0aW9uO1xuICBwcml2YXRlIGF1ZGlvOiBWYWxsZXlBdWRpbztcblxuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCd0aXRsZS1vdmVybGF5Jyk7XG4gIHByaXZhdGUgaHVkUm9vdCA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCdodWQtcm9vdCcpO1xuICBwcml2YXRlIG1vZGFsUm9vdCA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCdtb2RhbC1yb290Jyk7XG4gIHByaXZhdGUgbW9kYWxLaWNrZXIgPSBieUlkPEhUTUxEaXZFbGVtZW50PignbW9kYWwta2lja2VyJyk7XG4gIHByaXZhdGUgbW9kYWxUaXRsZSA9IGJ5SWQ8SFRNTEhlYWRpbmdFbGVtZW50PignbW9kYWwtdGl0bGUnKTtcbiAgcHJpdmF0ZSBtb2RhbEJvZHkgPSBieUlkPEhUTUxEaXZFbGVtZW50PignbW9kYWwtYm9keScpO1xuICBwcml2YXRlIG1vZGFsRm9vdGVyID0gYnlJZDxIVE1MRGl2RWxlbWVudD4oJ21vZGFsLWZvb3RlcicpO1xuXG4gIHByaXZhdGUgdHV0b3JpYWxTdHJpcCA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCd0dXRvcmlhbC1zdHJpcCcpO1xuICBwcml2YXRlIHR1dFN0ZXBUaXRsZSA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCd0dXQtc3RlcC10aXRsZScpO1xuICBwcml2YXRlIHR1dFN0ZXBCb2R5ID0gYnlJZDxIVE1MRWxlbWVudD4oJ3R1dC1zdGVwLWJvZHknKTtcbiAgcHJpdmF0ZSB0dXROZXh0QnRuID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi10dXQtbmV4dCcpO1xuXG4gIHByaXZhdGUgc2FuZGJhckJhbm5lciA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCdzYW5kYmFyLWJhbm5lcicpO1xuICBwcml2YXRlIHRvYXN0Qm94ID0gYnlJZDxIVE1MRGl2RWxlbWVudD4oJ3RvYXN0LWJveCcpO1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFjdGl2ZU1vZGFsVHlwZTogJ25vbmUnIHwgJ2xlc3NvbicgfCAnZ3VpZGUnIHwgJ2VuZCcgPSAnbm9uZSc7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBWYWxsZXlTaW11bGF0aW9uLCBhdWRpbzogVmFsbGV5QXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kQ29udHJvbHMoKTtcbiAgICB0aGlzLmJpbmRLZXlib2FyZCgpO1xuICAgIHRoaXMuYmluZFNpbXVsYXRpb25FdmVudHMoKTtcbiAgICB0aGlzLnVwZGF0ZUhpbnRDb3B5KCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUhpbnRDb3B5KCk6IHZvaWQge1xuICAgIGNvbnN0IGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKT8ubWF0Y2hlcztcbiAgICBjb25zdCBoaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWhpbnQnKTtcbiAgICBpZiAoaGludCkge1xuICAgICAgaGludC50ZXh0Q29udGVudCA9IGlzQ29hcnNlXG4gICAgICAgID8gJ1RhcCBsYW5kbWFya3MsIHRyYXBwZWQgYmFyZ2VzLCBhbmQgdGhlIGJvdHRvbSBzdGV3YXJkIGJhciB0byBndWlkZSB0aGUgdmFsbGV5J1xuICAgICAgICA6ICdDbGljayBsYW5kbWFya3MsIHRyYXBwZWQgYmFyZ2VzLCBvciB0aGUgYm90dG9tIHN0ZXdhcmQgYmFyIHRvIGd1aWRlIHRoZSB2YWxsZXknO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZENvbnRyb2xzKCk6IHZvaWQge1xuICAgIGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tc3RhcnQnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjaGltZScsIDAuNTUpO1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmh1ZFJvb3QuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYnRuLXR1dC1za2lwJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuc2ltLnNraXBUdXRvcmlhbCgpO1xuICAgIH0pO1xuXG4gICAgYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi10dXQtbmV4dCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICB0aGlzLnNpbS5hZHZhbmNlVHV0b3JpYWwoKTtcbiAgICB9KTtcblxuICAgIGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdhY3Qtd2VpcicpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICB0aGlzLnNpbS5tYWludGFpbldlaXIoKTtcbiAgICB9KTtcbiAgICBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYWN0LWZ1ZWwnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5zaW0uZ2F0aGVyRnVlbCgpO1xuICAgIH0pO1xuICAgIGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdhY3Qtc3RvbmUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5zaW0uY3JhZnRTYW5kc3RvbmUoKTtcbiAgICB9KTtcbiAgICBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYWN0LWdvbGQnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5zaW0ucGF0cm9uaXplQXJ0aXNhbnMoKTtcbiAgICB9KTtcbiAgICBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYWN0LWJhcmdlJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuc2ltLmxhdW5jaEJhcmdlKCk7XG4gICAgfSk7XG4gICAgYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2FjdC13YWdvbicpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICB0aGlzLnNpbS5kaXNwYXRjaFdhZ29uKCk7XG4gICAgfSk7XG4gICAgYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2FjdC1oeWRyYXRlJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZUh5ZHJhdGVPeGVuKCk7XG4gICAgfSk7XG4gICAgYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2FjdC1uZXh0ZGF5JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuc2ltLmFkdmFuY2VEYXduKCk7XG4gICAgfSk7XG4gICAgYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1kcmVkZ2UtcXVpY2snKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5zaW0uZHJlZGdlU2FuZGJhcigpO1xuICAgIH0pO1xuXG4gICAgYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1ndWlkZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuc2hvd0ZpZWxkR3VpZGUoKTtcbiAgICB9KTtcblxuICAgIGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tcGF1c2UnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycsIDAuNSk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQoIXRoaXMuc2ltLnN0YXRlLnBhdXNlZCk7XG4gICAgfSk7XG5cbiAgICBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYnRuLW11dGUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tbXV0ZScpLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kS2V5Ym9hcmQoKTogdm9pZCB7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aXZlTW9kYWxUeXBlICE9PSAnbm9uZScpIHJldHVybjtcbiAgICAgIGNvbnN0IGtleSA9IGUua2V5LnRvTG93ZXJDYXNlKCk7XG4gICAgICBpZiAoa2V5ID09PSAnMScpIHRoaXMuc2ltLm1haW50YWluV2VpcigpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAnMicpIHRoaXMuc2ltLmdhdGhlckZ1ZWwoKTtcbiAgICAgIGVsc2UgaWYgKGtleSA9PT0gJzMnKSB0aGlzLnNpbS5jcmFmdFNhbmRzdG9uZSgpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAnNCcpIHRoaXMuc2ltLnBhdHJvbml6ZUFydGlzYW5zKCk7XG4gICAgICBlbHNlIGlmIChrZXkgPT09ICc1JyB8fCBrZXkgPT09ICcgJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc2ltLmxhdW5jaEJhcmdlKCk7XG4gICAgICB9IGVsc2UgaWYgKGtleSA9PT0gJzYnKSB0aGlzLnNpbS5kaXNwYXRjaFdhZ29uKCk7XG4gICAgICBlbHNlIGlmIChrZXkgPT09ICdkJykgdGhpcy5zaW0uZHJlZGdlU2FuZGJhcigpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAnbicpIHRoaXMuc2ltLmFkdmFuY2VEYXduKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTaW11bGF0aW9uRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc3RhdGUpID0+IHRoaXMucmVuZGVyKHN0YXRlKSk7XG4gICAgdGhpcy5zaW0ub24oJ3NmeCcsIChrZXkpID0+IHRoaXMuYXVkaW8ucGxheShrZXkpKTtcbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCAobXNnKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgICB0aGlzLnNpbS5vbignbGVzc29uVHJpZ2dlcmVkJywgKGxlc3NvbklkKSA9PiB0aGlzLnNob3dMZXNzb25Nb2RhbChsZXNzb25JZCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0Qm94LnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMudG9hc3RCb3guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RCb3guY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSwgMzIwMCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuaHVkUm9vdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuXG4gICAgLy8gS2VlcCBIVUQgY2xlYW5seSBoaWRkZW4gd2hpbGUgYW55IGZ1bGwtc2NyZWVuIGVkdWNhdGlvbmFsL2VuZCBtb2RhbCBpcyBhY3RpdmVcbiAgICBpZiAodGhpcy5hY3RpdmVNb2RhbFR5cGUgPT09ICdub25lJyAmJiBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5odWRSb290LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmh1ZFJvb3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gU2Vhc29uICYgV2F0ZXIgTGV2ZWwgcGlsbHNcbiAgICBjb25zdCBzZWFzb25FbCA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCdodWQtc2Vhc29uJyk7XG4gICAgY29uc3Qgc2Vhc29uVGV4dCA9XG4gICAgICBzdGF0ZS5zZWFzb24gPT09ICd3ZXQnXG4gICAgICAgID8gJ1dldCBTZWFzb24nXG4gICAgICAgIDogc3RhdGUuc2Vhc29uID09PSAndHJhbnNpdGlvbidcbiAgICAgICAgPyAnUmVjZWRpbmcgUml2ZXInXG4gICAgICAgIDogJ0RyeSBEcm91Z2h0JztcbiAgICBieUlkPEhUTUxFbGVtZW50PigndmFsLXNlYXNvbicpLnRleHRDb250ZW50ID0gc2Vhc29uVGV4dDtcbiAgICBzZWFzb25FbC5jbGFzc05hbWUgPSBgcGlsbCBwaWxsLXNlYXNvbiAke3N0YXRlLnNlYXNvbiA9PT0gJ2RyeScgPyAnc2Vhc29uLWRyeScgOiAnc2Vhc29uLXdldCd9YDtcblxuICAgIGNvbnN0IHdhdGVyRWwgPSBieUlkPEhUTUxEaXZFbGVtZW50PignaHVkLXdhdGVyJyk7XG4gICAgYnlJZDxIVE1MRWxlbWVudD4oJ3ZhbC13YXRlcicpLnRleHRDb250ZW50ID0gc3RhdGUud2F0ZXJMZXZlbDtcbiAgICB3YXRlckVsLmNsYXNzTmFtZSA9IGBwaWxsIHBpbGwtd2F0ZXIgJHtcbiAgICAgIHN0YXRlLndhdGVyTGV2ZWwgPT09ICdISUdIJ1xuICAgICAgICA/ICd3YXRlci1oaWdoJ1xuICAgICAgICA6IHN0YXRlLndhdGVyTGV2ZWwgPT09ICdNT0RFUkFURSdcbiAgICAgICAgPyAnd2F0ZXItbW9kJ1xuICAgICAgICA6ICd3YXRlci1sb3cnXG4gICAgfWA7XG5cbiAgICBieUlkPEhUTUxFbGVtZW50PigndmFsLWRheScpLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLmRheSk7XG4gICAgYnlJZDxIVE1MRWxlbWVudD4oJ3ZhbC1ob3VycycpLnRleHRDb250ZW50ID0gYCR7TWF0aC5jZWlsKHN0YXRlLmhvdXJzTGVmdCl9aCBsZWZ0YDtcblxuICAgIC8vIENlcmVtb255IHN0YXR1c1xuICAgIGNvbnN0IGNlcmVtb255ID0gQ0VSRU1PTklFU1tNYXRoLm1pbihzdGF0ZS5jZXJlbW9ueUluZGV4LCBDRVJFTU9OSUVTLmxlbmd0aCAtIDEpXTtcbiAgICBjb25zdCBkYXlzTGVmdCA9IE1hdGgubWF4KDAsIGNlcmVtb255LmRlYWRsaW5lRGF5IC0gc3RhdGUuZGF5KTtcbiAgICBieUlkPEhUTUxFbGVtZW50PigndmFsLWNlcmVtb255LW5hbWUnKS50ZXh0Q29udGVudCA9IGNlcmVtb255Lm5hbWU7XG4gICAgYnlJZDxIVE1MRWxlbWVudD4oJ3ZhbC1jZXJlbW9ueS1kYXlzJykudGV4dENvbnRlbnQgPVxuICAgICAgZGF5c0xlZnQgPT09IDAgPyAnTW9ua3MgVG9kYXkhJyA6IGAke2RheXNMZWZ0fWQgbGVmdGA7XG5cbiAgICBjb25zdCBzdG9uZUNoaXAgPSBieUlkPEhUTUxFbGVtZW50PigndmFsLXF1b3RhLXN0b25lJyk7XG4gICAgc3RvbmVDaGlwLnRleHRDb250ZW50ID0gYFx1RDgzRVx1REVBOCAke3N0YXRlLmRlbGl2ZXJlZFN0b25lfS8ke2NlcmVtb255LnN0b25lUmVxdWlyZWR9YDtcbiAgICBzdG9uZUNoaXAuY2xhc3NMaXN0LnRvZ2dsZSgnZG9uZScsIHN0YXRlLmRlbGl2ZXJlZFN0b25lID49IGNlcmVtb255LnN0b25lUmVxdWlyZWQpO1xuXG4gICAgY29uc3QgZ29sZENoaXAgPSBieUlkPEhUTUxFbGVtZW50PigndmFsLXF1b3RhLWdvbGQnKTtcbiAgICBnb2xkQ2hpcC50ZXh0Q29udGVudCA9IGBcdTI3MjggJHtzdGF0ZS5kZWxpdmVyZWRHb2xkfS8ke2NlcmVtb255LmdvbGRSZXF1aXJlZH1gO1xuICAgIGdvbGRDaGlwLmNsYXNzTGlzdC50b2dnbGUoJ2RvbmUnLCBzdGF0ZS5kZWxpdmVyZWRHb2xkID49IGNlcmVtb255LmdvbGRSZXF1aXJlZCk7XG5cbiAgICBieUlkPEhUTUxFbGVtZW50PigndmFsLXNjb3JlJykudGV4dENvbnRlbnQgPSBgXHUyNjA1ICR7c3RhdGUuc2NvcmV9YDtcblxuICAgIC8vIFJlc291cmNlc1xuICAgIGJ5SWQ8SFRNTEVsZW1lbnQ+KCdyZXMtZ3JhaW4nKS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5yZXNvdXJjZXMuZ3JhaW4pO1xuICAgIGJ5SWQ8SFRNTEVsZW1lbnQ+KCdyZXMtd2F0ZXInKS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5yZXNvdXJjZXMud2F0ZXIpO1xuICAgIGJ5SWQ8SFRNTEVsZW1lbnQ+KCdyZXMtZnVlbCcpLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnJlc291cmNlcy5mdWVsKTtcbiAgICBieUlkPEhUTUxFbGVtZW50PigncmVzLXN0b25lJykudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUucmVzb3VyY2VzLnN0b25lRGVwb3QpO1xuICAgIGJ5SWQ8SFRNTEVsZW1lbnQ+KCdyZXMtZ29sZCcpLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnJlc291cmNlcy5nb2xkRGVwb3QpO1xuICAgIGJ5SWQ8SFRNTEVsZW1lbnQ+KCdyZXMtd2VpcicpLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChzdGF0ZS53ZWlySW50ZWdyaXR5KX0lYDtcblxuICAgIC8vIFBhdXNlIGJ1dHRvbiBpY29uXG4gICAgYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1wYXVzZScpLnRleHRDb250ZW50ID0gc3RhdGUucGF1c2VkID8gJ1x1MjVCNicgOiAnXHUyM0Y4JztcblxuICAgIC8vIEFjdGlvbiBidXR0b24gYXZhaWxhYmlsaXR5ICYgZHluYW1pYyBsYWJlbHNcbiAgICBjb25zdCBkZXBvdFRvdGFsID0gc3RhdGUucmVzb3VyY2VzLnN0b25lRGVwb3QgKyBzdGF0ZS5yZXNvdXJjZXMuZ29sZERlcG90O1xuICAgIGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdhY3Qtd2VpcicpLmRpc2FibGVkID0gc3RhdGUuaG91cnNMZWZ0IDwgMiB8fCBzdGF0ZS5yZXNvdXJjZXMuZ3JhaW4gPCAxO1xuICAgIGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdhY3QtZnVlbCcpLmRpc2FibGVkID0gc3RhdGUuaG91cnNMZWZ0IDwgMjtcbiAgICBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYWN0LXN0b25lJykuZGlzYWJsZWQgPVxuICAgICAgc3RhdGUuaG91cnNMZWZ0IDwgMiB8fCBzdGF0ZS5yZXNvdXJjZXMuZ3JhaW4gPCAyIHx8IHN0YXRlLnJlc291cmNlcy5mdWVsIDwgMjtcbiAgICBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYWN0LWdvbGQnKS5kaXNhYmxlZCA9XG4gICAgICBzdGF0ZS5ob3Vyc0xlZnQgPCAyIHx8IHN0YXRlLnJlc291cmNlcy5ncmFpbiA8IDIgfHwgc3RhdGUucmVzb3VyY2VzLmZ1ZWwgPCAxO1xuICAgIGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdhY3QtYmFyZ2UnKS5kaXNhYmxlZCA9IHN0YXRlLmhvdXJzTGVmdCA8IDEgfHwgZGVwb3RUb3RhbCA8PSAwO1xuICAgIGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdhY3Qtd2Fnb24nKS5kaXNhYmxlZCA9IHN0YXRlLmhvdXJzTGVmdCA8IDEgfHwgZGVwb3RUb3RhbCA8PSAwO1xuXG4gICAgYnlJZDxIVE1MRWxlbWVudD4oJ2Nvc3QtYmFyZ2UnKS50ZXh0Q29udGVudCA9XG4gICAgICBzdGF0ZS53YXRlckxldmVsID09PSAnTE9XJyA/ICcxaCBcdTIwMjIgU2hhbGxvdyAoTWF4IDIpJyA6ICcxaCBcdTIwMjIgRmFzdCAoTWF4IDMpJztcblxuICAgIGNvbnN0IGh5ZHJhdGVCdG4gPSBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYWN0LWh5ZHJhdGUnKTtcbiAgICBoeWRyYXRlQnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgc3RhdGUuaHlkcmF0ZU94ZW4gPyAndHJ1ZScgOiAnZmFsc2UnKTtcbiAgICBieUlkPEhUTUxFbGVtZW50PignY29zdC1oeWRyYXRlJykudGV4dENvbnRlbnQgPSBzdGF0ZS5oeWRyYXRlT3hlblxuICAgICAgPyAnT04gKC0yXHVEODNEXHVEQ0E3IFx1MjAyMiAyXHUwMEQ3IFNwZWVkKSdcbiAgICAgIDogJ09GRiAoMFx1RDgzRFx1RENBNyBcdTIwMjIgU2xvdyknO1xuXG4gICAgLy8gU2FuZGJhciB1cmdlbnQgYmFubmVyXG4gICAgY29uc3QgdHJhcHBlZCA9IHN0YXRlLmNvbnZveXMuZmlsdGVyKChjKSA9PiBjLnRyYXBwZWRCeVNhbmRiYXIpO1xuICAgIGlmICh0cmFwcGVkLmxlbmd0aCA+IDAgJiYgc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuc2FuZGJhckJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGJ5SWQ8SFRNTEVsZW1lbnQ+KCdzYW5kYmFyLXRleHQnKS50ZXh0Q29udGVudCA9IGBcdTI2QTAgJHt0cmFwcGVkLmxlbmd0aH0gcml2ZXIgYmFyZ2UgdHJhcHBlZCBvbiBhIHNhbmRiYXIhYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zYW5kYmFyQmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIE5vbi1ibG9ja2luZyBJbnRlcmFjdGl2ZSBUdXRvcmlhbCBTdHJpcFxuICAgIGlmIChzdGF0ZS50dXRvcmlhbEFjdGl2ZSAmJiBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0cmFwcGVkLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3N0YXRlLnR1dG9yaWFsU3RlcF0gPz8gVFVUT1JJQUxfU1RFUFNbMF07XG4gICAgICB0aGlzLnR1dFN0ZXBUaXRsZS50ZXh0Q29udGVudCA9IGAke3N0ZXAua2lja2VyfTogJHtzdGVwLnRpdGxlfWA7XG4gICAgICB0aGlzLnR1dFN0ZXBCb2R5LnRleHRDb250ZW50ID0gYCR7c3RlcC52b2NhYlRlcm19IFx1MjAxNCAke3N0ZXAudm9jYWJEZWZ9ICgke3N0ZXAudGlwfSlgO1xuICAgICAgdGhpcy50dXROZXh0QnRuLnRleHRDb250ZW50ID1cbiAgICAgICAgc3RhdGUudHV0b3JpYWxTdGVwID49IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEgPyAnRG9uZSBcdTI3MTMnIDogJ05leHQgXHUyMTkyJztcbiAgICAgIHRoaXMudHV0b3JpYWxTdHJpcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbFN0cmlwLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIEVuZCBtb2RhbCBjaGVja1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICd2aWN0b3J5JyB8fCBzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZU1vZGFsVHlwZSAhPT0gJ2VuZCcpIHtcbiAgICAgICAgdGhpcy5zaG93RW5kTW9kYWwoc3RhdGUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb3Blbk1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkUm9vdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLm1vZGFsUm9vdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0xlc3Nvbk1vZGFsKGxlc3NvbklkOiBMZXNzb25JZCk6IHZvaWQge1xuICAgIGNvbnN0IGxlc3NvbiA9IEVEVUNBVElPTkFMX0xFU1NPTlNbbGVzc29uSWRdO1xuICAgIGlmICghbGVzc29uKSByZXR1cm47XG4gICAgdGhpcy5hY3RpdmVNb2RhbFR5cGUgPSAnbGVzc29uJztcbiAgICB0aGlzLm1vZGFsS2lja2VyLnRleHRDb250ZW50ID0gbGVzc29uLmtpY2tlcjtcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSBsZXNzb24udGl0bGU7XG4gICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgPHA+JHtsZXNzb24uYm9keX08L3A+XG4gICAgICA8ZGl2IGNsYXNzPVwiZWR1LXZvY2FiXCI+PHN0cm9uZz5QbGFpbi1MYW5ndWFnZSBEZWZpbml0aW9uIFx1MjAxNCAke2xlc3Nvbi52b2NhYlRlcm19Ojwvc3Ryb25nPiAke2xlc3Nvbi52b2NhYkRlZn08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlZHUtcmVhbHdvcmxkXCI+JHtsZXNzb24ucmVhbFdvcmxkfTwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy5tb2RhbEZvb3Rlci5pbm5lckhUTUwgPSAnJztcblxuICAgIGNvbnN0IG9rQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgb2tCdG4uY2xhc3NOYW1lID0gJ2J0bi1wcmltYXJ5JztcbiAgICBva0J0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgb2tCdG4udGV4dENvbnRlbnQgPSAnR290IEl0IFx1MjAxNCBDb250aW51ZSc7XG4gICAgb2tCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMubW9kYWxGb290ZXIuYXBwZW5kKG9rQnRuKTtcbiAgICB0aGlzLm9wZW5Nb2RhbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93RmllbGRHdWlkZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgdGhpcy5hY3RpdmVNb2RhbFR5cGUgPSAnZ3VpZGUnO1xuICAgIHRoaXMubW9kYWxLaWNrZXIudGV4dENvbnRlbnQgPSAnS1x1MjAxMzEyIFNURVdBUkQgRklFTEQgR1VJREUnO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9ICdJcnJhd2FkZHkgTG9naXN0aWNzIEdsb3NzYXJ5JztcblxuICAgIGNvbnN0IGl0ZW1zID0gT2JqZWN0LnZhbHVlcyhFRFVDQVRJT05BTF9MRVNTT05TKVxuICAgICAgLm1hcChcbiAgICAgICAgKGwpID0+IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIj5cbiAgICAgICAgICA8c3Ryb25nPiR7bC52b2NhYlRlcm19Ojwvc3Ryb25nPiAke2wudm9jYWJEZWZ9XG4gICAgICAgICAgPGJyIC8+PHNwYW4gc3R5bGU9XCJjb2xvcjojMmM3ODhhO2ZvbnQtc2l6ZToxM3B4O1wiPiR7bC5yZWFsV29ybGR9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5gXG4gICAgICApXG4gICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLm1vZGFsQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8cD5QbGFpbi1sYW5ndWFnZSBkZWZpbml0aW9ucyBjb25uZWN0aW5nIEJhZ2FuXHUyMDE5cyBhbmNpZW50IGRyeS16b25lIGVuZ2luZWVyaW5nIHRvIG1vZGVybiBzdXBwbHkgY2hhaW5zIGFuZCB3YXRlciBidWRnZXRpbmc6PC9wPlxuICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWxpc3RcIj4ke2l0ZW1zfTwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLm1vZGFsRm9vdGVyLmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IGNsb3NlQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgY2xvc2VCdG4uY2xhc3NOYW1lID0gJ2J0bi1wcmltYXJ5JztcbiAgICBjbG9zZUJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgY2xvc2VCdG4udGV4dENvbnRlbnQgPSAnUmVzdW1lIFZhbGxleSc7XG4gICAgY2xvc2VCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMubW9kYWxGb290ZXIuYXBwZW5kKGNsb3NlQnRuKTtcbiAgICB0aGlzLm9wZW5Nb2RhbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93RW5kTW9kYWwoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlTW9kYWxUeXBlID0gJ2VuZCc7XG4gICAgY29uc3QgaXNXaW4gPSBzdGF0ZS5zY3JlZW4gPT09ICd2aWN0b3J5JztcbiAgICB0aGlzLm1vZGFsS2lja2VyLnRleHRDb250ZW50ID0gaXNXaW4gPyAnUk9ZQUwgQ09NTUVOREFUSU9OJyA6ICdDRVJFTU9OWSBERUxBWUVEJztcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSBpc1dpblxuICAgICAgPyAnQmFnYW5cdTIwMTlzIEdvbGRlbiBTcGlyZSBTaGluZXMhJ1xuICAgICAgOiAnVGhlIE1vbmtzIEFycml2ZWQgVG9vIFNvb24nO1xuXG4gICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgPHA+JHtzdGF0ZS5lbmRSZWFzb259PC9wPlxuICAgICAgPGRpdiBjbGFzcz1cInJlcG9ydC1ncmlkXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZXBvcnQtc3RhdFwiPjxzcGFuPlN0ZXdhcmQgU2NvcmU8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLnNjb3JlfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicmVwb3J0LXN0YXRcIj48c3Bhbj5EYXlzIE1hbmFnZWQ8L3NwYW4+PHN0cm9uZz5EYXkgJHtzdGF0ZS5kYXl9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZXBvcnQtc3RhdFwiPjxzcGFuPkJhcmdlcyAvIFdhZ29uczwvc3Bhbj48c3Ryb25nPiR7c3RhdGUuYmFyZ2VzRGVsaXZlcmVkfSBcdTI2RjUgLyAke3N0YXRlLndhZ29uc0RlbGl2ZXJlZH0gXHVEODNEXHVEQzAyPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZXBvcnQtc3RhdFwiPjxzcGFuPlNhbmRiYXJzIERyZWRnZWQ8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLnNhbmRiYXJzRHJlZGdlZH0gXHVEODNDXHVERjhCPC9zdHJvbmc+PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlZHUtcmVhbHdvcmxkXCI+XG4gICAgICAgIDxzdHJvbmc+UmVhbC1Xb3JsZCBSZWZsZWN0aW9uOjwvc3Ryb25nPiBKdXN0IGxpa2UgYW5jaWVudCBCYWdhblx1MjAxOXMgc3Rld2FyZHMsIG1vZGVybiBlbmdpbmVlcnMgYmFsYW5jZSBzZWFzb25hbCB3YXRlciBidWRnZXRzLCBjYW5hbCBtYWludGVuYW5jZSwgYW5kIGJhY2t1cCBsYW5kIHRyYW5zcG9ydCBzbyBjb21tdW5pdGllcyB0aHJpdmUgdGhyb3VnaCBib3RoIGZsb29kcyBhbmQgZHJvdWdodHMuXG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5tb2RhbEZvb3Rlci5pbm5lckhUTUwgPSAnJztcbiAgICBjb25zdCByZXRyeUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIHJldHJ5QnRuLmNsYXNzTmFtZSA9ICdidG4tcHJpbWFyeSc7XG4gICAgcmV0cnlCdG4udHlwZSA9ICdidXR0b24nO1xuICAgIHJldHJ5QnRuLnRleHRDb250ZW50ID0gaXNXaW4gPyAnUGxheSBBZ2FpbicgOiAnVHJ5IEFnYWluJztcbiAgICByZXRyeUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2hpbWUnLCAwLjU1KTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMubW9kYWxGb290ZXIuYXBwZW5kKHJldHJ5QnRuKTtcbiAgICB0aGlzLm9wZW5Nb2RhbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZU1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlTW9kYWxUeXBlID0gJ25vbmUnO1xuICAgIHRoaXMubW9kYWxSb290LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5odWRSb290LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVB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cUI7QUFDbkIsWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxNQUNBLGNBQWMsUUFBeUI7QUFDckMsZ0JBQVEsUUFBUTtBQUFBLFVBQ2QsS0FBSztBQUNILG1CQUFPLElBQUksYUFBYTtBQUFBLFVBQzFCLEtBQUs7QUFDSCxtQkFBTyxJQUFJLFdBQVc7QUFBQSxVQUN4QixLQUFLO0FBQ0gsbUJBQU8sSUFBSSxlQUFlO0FBQUEsVUFDNUIsS0FBSztBQUNILG1CQUFPLElBQUksa0JBQWtCO0FBQUEsVUFDL0IsS0FBSztBQUNILG1CQUFPLElBQUksWUFBWTtBQUFBLFVBQ3pCLEtBQUs7QUFDSCxtQkFBTyxJQUFJLGNBQWM7QUFBQSxVQUMzQixLQUFLO0FBQ0gsbUJBQU8sSUFBSSxjQUFjO0FBQUEsVUFDM0IsS0FBSztBQUNILGdCQUFJLFlBQVk7QUFDaEIsbUJBQU87QUFBQSxVQUNUO0FBQ0UsbUJBQU87QUFBQSxRQUNYO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
