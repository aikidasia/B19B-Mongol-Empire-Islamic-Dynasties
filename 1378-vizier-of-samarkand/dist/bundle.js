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

  // ../tmp/pf-build-phaser-shim-SkpJ47/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-SkpJ47/phaser-global-shim.cjs"(exports, module) {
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
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "samarkand_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/samarkand_bgm.mp3",
        click: "assets/audio/sfx_click.wav",
        tile_place: "assets/audio/sfx_tile_place.wav",
        caravan: "assets/audio/sfx_caravan.wav",
        blizzard: "assets/audio/sfx_blizzard.wav",
        milestone: "assets/audio/sfx_milestone.wav",
        herd: "assets/audio/sfx_herd.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(name, volume = 0.7) {
      this.audio.playSfx(name, { volume, jitter: 0.04 });
    }
    toggleMute() {
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data.ts
  var SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
  var PRESTIGE_GOAL = 100;
  var SEASON_DURATION_SECONDS = 22;
  var PLOT_DEFINITIONS = {
    kiln: {
      id: "kiln",
      name: "Tile Kiln Workshop",
      subtitle: "Master Glazers Guild",
      spriteKey: "kiln",
      mapX: 1024,
      mapY: 690,
      description: "Artisan brick kilns where master potters fire Samarkand\u2019s famous turquoise and lapis glazed tiles.",
      realWorldNote: "Just like a local factory or supply chain today, making your own materials lowers costs for big city projects.",
      levels: [
        {
          level: 1,
          title: "Clay & Turquoise Kiln",
          goldCost: 30,
          tileCost: 0,
          prestigeGain: 8,
          goldPerSeason: 0,
          tilesPerSeason: 6,
          prestigePerSeason: 0,
          summary: "Produces +6 Turquoise Tiles every season."
        },
        {
          level: 2,
          title: "Imperial Glaze Guild",
          goldCost: 55,
          tileCost: 6,
          prestigeGain: 14,
          goldPerSeason: 0,
          tilesPerSeason: 12,
          prestigePerSeason: 2,
          summary: "Produces +12 Turquoise Tiles and +2 Prestige each season."
        },
        {
          level: 3,
          title: "Grand Ceramic Quarter",
          goldCost: 85,
          tileCost: 12,
          prestigeGain: 22,
          goldPerSeason: 5,
          tilesPerSeason: 18,
          prestigePerSeason: 4,
          summary: "Produces +18 Tiles, +5 Gold, and +4 Prestige each season."
        }
      ]
    },
    bazaar: {
      id: "bazaar",
      name: "Grand Bazaar",
      subtitle: "Silk Road Market",
      spriteKey: "bazaar",
      mapX: 880,
      mapY: 512,
      description: "A domed marketplace where merchants trade silk, spices, and paper, filling the city Treasury with taxes.",
      realWorldNote: "Like a thriving downtown market, a busy bazaar creates steady tax revenue to pay for schools and emergency reserves.",
      levels: [
        {
          level: 1,
          title: "Covered Spice Market",
          goldCost: 35,
          tileCost: 4,
          prestigeGain: 8,
          goldPerSeason: 22,
          tilesPerSeason: 0,
          prestigePerSeason: 1,
          summary: "Earns +22 Gold Dinars and +1 Prestige every season."
        },
        {
          level: 2,
          title: "Silk Road Exchange",
          goldCost: 65,
          tileCost: 10,
          prestigeGain: 15,
          goldPerSeason: 40,
          tilesPerSeason: 0,
          prestigePerSeason: 3,
          summary: "Earns +40 Gold Dinars and +3 Prestige every season."
        },
        {
          level: 3,
          title: "Imperial Caravanserai Dome",
          goldCost: 95,
          tileCost: 16,
          prestigeGain: 24,
          goldPerSeason: 60,
          tilesPerSeason: 0,
          prestigePerSeason: 5,
          summary: "Earns +60 Gold Dinars and +5 Prestige every season."
        }
      ]
    },
    madrasa: {
      id: "madrasa",
      name: "Turquoise Madrasa",
      subtitle: "Academy of Scholars",
      spriteKey: "madrasa",
      mapX: 1165,
      mapY: 512,
      description: "A tile-domed school and library where mathematicians, doctors, and poets gather from across Asia.",
      realWorldNote: "Investing in schools and libraries raises a community\u2019s reputation and creates new ideas that help everyone.",
      levels: [
        {
          level: 1,
          title: "Courtyard School",
          goldCost: 40,
          tileCost: 8,
          prestigeGain: 14,
          goldPerSeason: 0,
          tilesPerSeason: 0,
          prestigePerSeason: 5,
          summary: "Earns +5 Civic Prestige every season and boosts Scholar Debates."
        },
        {
          level: 2,
          title: "Turquoise Dome Academy",
          goldCost: 70,
          tileCost: 14,
          prestigeGain: 22,
          goldPerSeason: 0,
          tilesPerSeason: 0,
          prestigePerSeason: 9,
          summary: "Earns +9 Civic Prestige every season."
        },
        {
          level: 3,
          title: "Great Registan College",
          goldCost: 105,
          tileCost: 22,
          prestigeGain: 32,
          goldPerSeason: 10,
          tilesPerSeason: 0,
          prestigePerSeason: 14,
          summary: "Earns +14 Prestige and +10 Gold from visiting scholars."
        }
      ]
    },
    observatory: {
      id: "observatory",
      name: "Star Observatory",
      subtitle: "Celestial Sanctuary",
      spriteKey: "observatory",
      mapX: 1024,
      mapY: 360,
      description: "A circular stone and lapis tower with brass astrolabes used to chart the stars and predict seasonal weather.",
      realWorldNote: "Just like modern weather satellites, early astronomers tracked seasons so farmers and herders knew when winter would arrive.",
      levels: [
        {
          level: 1,
          title: "Astrolabe Terrace",
          goldCost: 50,
          tileCost: 10,
          prestigeGain: 16,
          goldPerSeason: 0,
          tilesPerSeason: 0,
          prestigePerSeason: 6,
          summary: "Earns +6 Prestige per season and reduces Winter Blizzard herd loss by 3."
        },
        {
          level: 2,
          title: "Lapis Star Tower",
          goldCost: 85,
          tileCost: 18,
          prestigeGain: 26,
          goldPerSeason: 0,
          tilesPerSeason: 0,
          prestigePerSeason: 11,
          summary: "Earns +11 Prestige per season and reduces Winter Blizzard herd loss by 6."
        },
        {
          level: 3,
          title: "Grand Celestial Dome",
          goldCost: 120,
          tileCost: 26,
          prestigeGain: 36,
          goldPerSeason: 0,
          tilesPerSeason: 0,
          prestigePerSeason: 16,
          summary: "Earns +16 Prestige per season and reduces Winter Blizzard herd loss by 9."
        }
      ]
    }
  };
  var PASTURE_SITES = [
    { id: "west_pasture", name: "Zarafshan West Meadow", mapX: 335, mapY: 650 },
    { id: "east_pasture", name: "River Valley Pastures", mapX: 1745, mapY: 395 }
  ];
  var TUTORIAL_STEPS = [
    {
      step: 0,
      title: "Welcome, Imperial Vizier!",
      body: "It is 1378 in Samarkand. Look at the top Imperial Ledger: Gold Dinars (your budget), Turquoise Tiles (for domes), Herd Reserves (winter food), and Civic Prestige (reach 100 to win!).",
      objectiveText: 'Click "Next Step" to begin your first municipal budget project.',
      highlightTarget: "hud"
    },
    {
      step: 1,
      title: "Fund a Municipal Tile Project",
      body: 'Great monuments need Turquoise Tiles! Tap the glowing Tile Kiln Workshop plot inside Samarkand\u2019s southern courtyard (or press "Projects") to build it under your starting budget.',
      objectiveText: "Build the Tile Kiln Workshop (30 Gold Dinars).",
      highlightTarget: "plot"
    },
    {
      step: 2,
      title: "Prepare for the Winter Blizzard",
      body: 'Transoxiana winters bring fierce snowstorms that test your Herd Reserves. Tap a Steppe Pasture camp outside the city walls (or press "Pastures") to stockpile winter reserves!',
      objectiveText: "Bolster your Herd Reserves at least once.",
      highlightTarget: "pasture"
    }
  ];
  var GLOSSARY_TERMS = [
    {
      id: "budget",
      term: "Budget",
      plainDefinition: "A plan for how to spend and save your money (Gold Dinars) so you can afford needs before wants.",
      realWorldLink: "Real-World Link: Families and city mayors make budgets to pay for essentials like food and roads before luxury projects."
    },
    {
      id: "tribute",
      term: "Tribute",
      plainDefinition: "Wealth, goods, or gifts paid by merchants or neighboring regions to show respect and keep trade routes safe.",
      realWorldLink: "Real-World Link: Works similarly to customs duties or highway tolls that help pay for safe bridges and roads."
    },
    {
      id: "patronage",
      term: "Patronage",
      plainDefinition: "Financial support given by a ruler or city to artists, builders, and scholars so they can create great works.",
      realWorldLink: "Real-World Link: Today, museums, science grants, and school scholarships are modern forms of patronage."
    },
    {
      id: "pasture_reserve",
      term: "Pasture Reserve",
      plainDefinition: "Extra herds, hay, and sheltered grazing land saved up during warm seasons to keep everyone fed during winter blizzards.",
      realWorldLink: "Real-World Link: Just like keeping an emergency savings fund or storm supply kit before bad weather hits."
    },
    {
      id: "guild",
      term: "Builder Guild",
      plainDefinition: "An organized group of skilled craftspeople\u2014like tile glazers and stone masons\u2014who share training and set quality standards.",
      realWorldLink: "Real-World Link: Similar to modern trade unions and professional associations for engineers, plumbers, and electricians."
    },
    {
      id: "madrasa",
      term: "Madrasa",
      plainDefinition: "A historic center of higher learning where students studied astronomy, mathematics, medicine, history, and art.",
      realWorldLink: "Real-World Link: Think of a university campus with classrooms, dormitories, and a public library around a courtyard."
    },
    {
      id: "prestige",
      term: "Civic Prestige",
      plainDefinition: "The pride and worldwide admiration a city earns through beautiful architecture, wise scholars, and fair trade.",
      realWorldLink: "Real-World Link: Cities earn prestige today through famous landmarks, universities, clean parks, and welcoming communities."
    },
    {
      id: "transoxiana",
      term: "Transoxiana",
      plainDefinition: "The historic Silk Road region of fertile river valleys and grassy steppes surrounding Samarkand in Central Asia.",
      realWorldLink: "Real-World Link: Today this area includes Uzbekistan and neighboring Central Asian nations along ancient trade corridors."
    }
  ];
  var CONCEPT_POPUPS = {
    caravan: {
      id: "caravan",
      kicker: "New System \u2022 Silk Road Diplomacy",
      title: "A Silk Road Caravan Approaches!",
      body: "Merchants have crossed the deserts and mountain passes to reach Samarkand\u2019s gates! When a caravan arrives, you can choose how to welcome them\u2014collecting a fair trade tariff, exchanging royal gifts for Civic Prestige, or trading for rare supplies.",
      realWorld: "Just like international trade agreements today, fair rules encourage more partners to return next year, while heavy taxes can give quick cash but less goodwill.",
      vocabIds: ["tribute", "budget"]
    },
    scholar: {
      id: "scholar",
      kicker: "New System \u2022 Scholar Patronage",
      title: "Hosting a Scholar Debate",
      body: "By funding a Scholar Debate, you invite astronomers, mathematicians, and master glazers to share discoveries. Each debate grants Civic Prestige AND a lasting city-wide bonus to your workshops, trade, or pastures!",
      realWorld: "Funding research and education costs money upfront, just like real-world science grants, but the inventions pay back the community for years.",
      vocabIds: ["patronage", "madrasa"]
    },
    blizzard: {
      id: "blizzard",
      kicker: "Seasonal Hazard \u2022 Winter Blizzard",
      title: "Steppe Blizzard Sweeps Transoxiana!",
      body: "Snowstorms have rolled down from the Pamir mountains! Each Winter, your city consumes Herd Reserves to keep families and livestock warm and fed. If your Herd Reserves ever drop to 0 in Winter, Samarkand faces a severe crisis.",
      realWorld: "Seasonal stockpiling works just like real-life emergency preparedness\u2014saving food, water, and funds during sunny months keeps a community safe when storms strike.",
      vocabIds: ["pasture_reserve", "transoxiana"]
    },
    kiln_harvest: {
      id: "kiln_harvest",
      kicker: "Workshop System \u2022 Builder Guilds",
      title: "Your First Turquoise Tiles Fired!",
      body: "Your Tile Kiln Workshop is glowing! Each season it produces gleaming Turquoise Tiles for Samarkand\u2019s domes. You can also pay a small Guild Bonus inside the workshop panel to double a season\u2019s output.",
      realWorld: "Investing in tools and skilled teams early lets a city build larger projects later without running out of budget.",
      vocabIds: ["guild", "prestige"]
    },
    monument: {
      id: "monument",
      kicker: "Milestone \u2022 Civic Architecture",
      title: "Samarkand\u2019s Skyline Shines!",
      body: "Travelers along the Silk Road can now spot your turquoise domes from miles across the steppe! Upgrading monuments increases your seasonal income and pushes you closer to 100 Civic Prestige.",
      realWorld: "Public landmarks and gathering spaces attract visitors, inspire pride, and strengthen a city\u2019s local economy.",
      vocabIds: ["prestige", "madrasa"]
    }
  };
  var CARAVAN_OFFERS = [
    {
      id: "kashgar_silk",
      origin: "Kashgar (Eastern Silk Road)",
      title: "Kashgar Silk & Tea Merchants",
      story: "A camel train loaded with rolled silk and mountain tea awaits at the East Gate.",
      route: "east",
      choices: [
        {
          id: "fair_tariff",
          label: "Fair Trade Tariff",
          description: "+32 Gold Dinars, +4 Civic Prestige",
          goldDelta: 32,
          tileDelta: 0,
          herdDelta: 0,
          prestigeDelta: 4,
          realWorldLesson: "Balanced trade fees earn steady income while keeping partners eager to return."
        },
        {
          id: "barter_tiles",
          label: "Trade for Cobalt & Glaze Minerals",
          description: "+15 Gold Dinars, +8 Turquoise Tiles",
          goldDelta: 15,
          tileDelta: 8,
          herdDelta: 0,
          prestigeDelta: 2,
          realWorldLesson: "Importing raw materials directly can speed up construction projects."
        },
        {
          id: "royal_feast",
          label: "Host Royal Envoy Feast (-10 Gold)",
          description: "-10 Gold Dinars, +12 Civic Prestige, +6 Herd Reserves",
          goldDelta: -10,
          tileDelta: 0,
          herdDelta: 6,
          prestigeDelta: 12,
          realWorldLesson: "Diplomacy and hospitality build lasting alliances and reputation."
        }
      ]
    },
    {
      id: "bukhara_spices",
      origin: "Bukhara (Western Oasis)",
      title: "Bukhara Spice & Wool Guild",
      story: "Western merchants bring saffron, warm wool blankets, and silver dinars to the West Gate.",
      route: "west",
      choices: [
        {
          id: "market_tax",
          label: "Collect Market Tribute",
          description: "+38 Gold Dinars, +2 Civic Prestige",
          goldDelta: 38,
          tileDelta: 0,
          herdDelta: 0,
          prestigeDelta: 2,
          realWorldLesson: "Higher taxes bring immediate budget relief for urgent civic bills."
        },
        {
          id: "winter_supplies",
          label: "Stockpile Winter Wool & Fodder",
          description: "+12 Gold Dinars, +16 Herd Reserves",
          goldDelta: 12,
          tileDelta: 0,
          herdDelta: 16,
          prestigeDelta: 2,
          realWorldLesson: "Using trade deals to stock emergency reserves protects against winter shortages."
        },
        {
          id: "artisan_exchange",
          label: "Invite Master Tile Carvers",
          description: "+10 Gold Dinars, +6 Tiles, +6 Civic Prestige",
          goldDelta: 10,
          tileDelta: 6,
          herdDelta: 0,
          prestigeDelta: 6,
          realWorldLesson: "Welcoming skilled newcomers enriches a city\u2019s crafts and culture."
        }
      ]
    },
    {
      id: "herat_scholars",
      origin: "Herat (Southern Road)",
      title: "Herat Manuscript & Brass Caravan",
      story: "Scholars and brass-smiths arrive from the south with star charts and glazed pottery.",
      route: "south",
      choices: [
        {
          id: "customs_toll",
          label: "Standard Gate Toll",
          description: "+30 Gold Dinars, +4 Tiles",
          goldDelta: 30,
          tileDelta: 4,
          herdDelta: 0,
          prestigeDelta: 2,
          realWorldLesson: "Predictable fees help both merchants and city planners budget smoothly."
        },
        {
          id: "sponsor_books",
          label: "Buy Manuscripts for Madrasa (-12 Gold)",
          description: "-12 Gold Dinars, +14 Civic Prestige",
          goldDelta: -12,
          tileDelta: 0,
          herdDelta: 0,
          prestigeDelta: 14,
          realWorldLesson: "Investing in books and learning yields long-term civic prestige."
        },
        {
          id: "pasture_trade",
          label: "Trade Brassware for Steppe Hay",
          description: "+14 Gold Dinars, +14 Herd Reserves",
          goldDelta: 14,
          tileDelta: 0,
          herdDelta: 14,
          prestigeDelta: 2,
          realWorldLesson: "Smart resource swaps turn surplus goods into essential winter supplies."
        }
      ]
    }
  ];
  var DEBATE_TOPICS = [
    {
      id: "cobalt_chemistry",
      title: "Turquoise Glaze Chemistry",
      goldCost: 30,
      prestigeGain: 10,
      bonusLabel: "+3 Bonus Tiles every season",
      bonusType: "kiln",
      description: "Potters and alchemists refine copper-cobalt glazes so Samarkand\u2019s domes gleam even brighter.",
      realWorldNote: "Chemistry and materials science make buildings stronger and more efficient."
    },
    {
      id: "pasture_rotation",
      title: "Steppe Irrigation & Pasture Rotation",
      goldCost: 30,
      prestigeGain: 10,
      bonusLabel: "Pasture Reserves cost 5 less Gold",
      bonusType: "pasture",
      description: "Water engineers map Zarafshan river canals to grow thicker winter hay for Transoxiana\u2019s herds.",
      realWorldNote: "Good environmental planning stretches natural resources further."
    },
    {
      id: "silk_accounting",
      title: "Silk Road Ledger & Fair Weights",
      goldCost: 35,
      prestigeGain: 12,
      bonusLabel: "+12 Bonus Gold from every Caravan",
      bonusType: "trade",
      description: "Mathematicians introduce standard brass scales and clear accounting ledgers at the Grand Bazaar.",
      realWorldNote: "Honest measurements and clear math build trust in any marketplace."
    },
    {
      id: "celestial_calendar",
      title: "Grand Celestial Almanac",
      goldCost: 45,
      prestigeGain: 18,
      bonusLabel: "+18 Immediate Civic Prestige",
      bonusType: "prestige",
      description: "Astronomers publish a golden star almanac admired from Baghdad to Beijing.",
      realWorldNote: "Sharing knowledge puts a city on the map as a center of science and culture."
    }
  ];

  // src/scenes/MapScene.ts
  var MAP_W = 2048;
  var MAP_H = 1024;
  var CARAVAN_ROUTES = {
    west: [
      { x: 90, y: 445 },
      { x: 350, y: 475 },
      { x: 545, y: 505 },
      { x: 645, y: 510 }
    ],
    east: [
      { x: 1960, y: 615 },
      { x: 1755, y: 555 },
      { x: 1565, y: 522 },
      { x: 1415, y: 515 }
    ],
    south: [
      { x: 985, y: 950 },
      { x: 1020, y: 860 },
      { x: 1024, y: 795 }
    ]
  };
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onPlotClick;
    onPastureClick;
    onCaravanClick;
    plotVisuals = /* @__PURE__ */ new Map();
    pastureVisuals = [];
    caravanContainer;
    caravanSprite;
    caravanBadge;
    caravanBadgeBg;
    seasonTint;
    weatherParticles = [];
    currentSeason = "Spring";
    isDragging = false;
    dragMoved = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    resizeHandler;
    stateListener;
    floatListener;
    pulseTime = 0;
    constructor() {
      super({ key: "MapScene" });
    }
    bindExternal(sim, handlers) {
      this.sim = sim;
      this.onPlotClick = handlers.onPlotClick;
      this.onPastureClick = handlers.onPastureClick;
      this.onCaravanClick = handlers.onCaravanClick;
    }
    preload() {
      this.load.image("samarkand_map", "assets/backgrounds/samarkand_map.png");
      this.load.image("madrasa", "assets/sprites/madrasa.png");
      this.load.image("bazaar", "assets/sprites/bazaar.png");
      this.load.image("kiln", "assets/sprites/kiln.png");
      this.load.image("observatory", "assets/sprites/observatory.png");
      this.load.image("caravan", "assets/sprites/caravan.png");
      this.load.image("herd", "assets/sprites/herd.png");
    }
    create() {
      this.plotVisuals.clear();
      this.pastureVisuals = [];
      this.weatherParticles = [];
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      this.pulseTime = 0;
      const cam = this.cameras.main;
      cam.setBounds(0, 0, MAP_W, MAP_H);
      cam.centerOn(MAP_W / 2, MAP_H / 2 + 20);
      this.add.image(MAP_W / 2, MAP_H / 2, "samarkand_map").setDepth(0);
      this.seasonTint = this.add.rectangle(MAP_W / 2, MAP_H / 2, MAP_W, MAP_H, 992327, 0).setDepth(18);
      Object.keys(PLOT_DEFINITIONS).forEach((id) => {
        this.createPlotVisual(id);
      });
      PASTURE_SITES.forEach((site, idx) => {
        this.createPastureVisual(idx, site.mapX, site.mapY, site.name);
      });
      this.createCaravanVisual();
      this.createWeatherPool();
      this.input.on("pointerdown", (pointer) => {
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartX = cam.scrollX;
        this.camStartY = cam.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 10) {
          this.dragMoved = true;
        }
        if (this.dragMoved) {
          cam.scrollX = this.camStartX - dx / cam.zoom;
          cam.scrollY = this.camStartY - dy / cam.zoom;
        }
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      this.applyResponsiveCamera(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.applyResponsiveCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      if (this.sim) {
        this.stateListener = (snap) => this.syncFromState(snap);
        this.floatListener = (ev) => this.spawnFloatingText(ev);
        this.sim.on("state", this.stateListener);
        this.sim.on("floatText", this.floatListener);
        this.syncFromState(this.sim.getSnapshot());
      }
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        if (this.sim && this.stateListener) {
          this.sim.off("state", this.stateListener);
        }
        if (this.sim && this.floatListener) {
          this.sim.off("floatText", this.floatListener);
        }
      });
    }
    applyResponsiveCamera(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam) return;
      if (viewW >= viewH) {
        const zoom = Math.max(viewW / MAP_W, viewH / MAP_H);
        cam.setZoom(zoom);
        cam.centerOn(MAP_W / 2, MAP_H / 2 + 12);
      } else {
        const zoom = Math.max(viewH / MAP_H * 0.72, viewW / 1380);
        cam.setZoom(zoom);
        cam.centerOn(MAP_W / 2, MAP_H / 2 + 25);
      }
    }
    createPlotVisual(id) {
      const def = PLOT_DEFINITIONS[id];
      const container = this.add.container(def.mapX, def.mapY).setDepth(10);
      const pulseRing = this.add.circle(0, 8, 72, 16044095, 0.16).setStrokeStyle(4, 16044095, 0.9).setVisible(false);
      const pad = this.add.graphics();
      this.drawEmptyPad(pad);
      const sprite = this.add.image(0, -14, def.spriteKey).setOrigin(0.5, 0.56).setScale(0.56).setVisible(false);
      const labelBg = this.add.rectangle(0, 56, 178, 38, 992327, 0.9).setStrokeStyle(2, 13938487, 0.95);
      const labelText = this.add.text(0, 48, def.name, {
        fontFamily: "SpectralBold, Georgia, serif",
        fontSize: "15px",
        color: "#F4D03F",
        align: "center"
      }).setOrigin(0.5, 0.5);
      const statusText = this.add.text(0, 65, "Tap to Build", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "12px",
        color: "#40E0D0",
        align: "center"
      }).setOrigin(0.5, 0.5);
      container.add([pulseRing, pad, sprite, labelBg, labelText, statusText]);
      container.setSize(164, 150);
      container.setInteractive({ useHandCursor: true });
      container.on("pointerup", () => {
        if (this.dragMoved) return;
        this.onPlotClick?.(id);
      });
      container.on("pointerover", () => {
        labelBg.setStrokeStyle(2.5, 4251856, 1);
      });
      container.on("pointerout", () => {
        labelBg.setStrokeStyle(2, 13938487, 0.95);
      });
      this.plotVisuals.set(id, {
        id,
        container,
        pad,
        pulseRing,
        sprite,
        labelBg,
        labelText,
        statusText,
        lastLevel: 0
      });
    }
    drawEmptyPad(gfx) {
      gfx.clear();
      gfx.fillStyle(1784687, 0.78);
      gfx.lineStyle(3, 13938487, 0.95);
      gfx.fillRoundedRect(-58, -32, 116, 68, 12);
      gfx.strokeRoundedRect(-58, -32, 116, 68, 12);
      gfx.lineStyle(1.5, 4251856, 0.75);
      gfx.strokeRoundedRect(-50, -24, 100, 52, 8);
    }
    createPastureVisual(index, x, y, name) {
      const container = this.add.container(x, y).setDepth(11);
      const pulseRing = this.add.circle(0, 6, 82, 8054146, 0.16).setStrokeStyle(4, 16044095, 0.95).setVisible(false);
      const sprite = this.add.image(0, -8, "herd").setOrigin(0.5, 0.55).setScale(0.62);
      const badgeBg = this.add.rectangle(0, 62, 174, 34, 992327, 0.9).setStrokeStyle(2, 3065014, 0.95);
      const badgeText = this.add.text(0, 62, `${name.split(" ")[0]} \u2022 Herds`, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "13px",
        color: "#F5E6C8",
        align: "center"
      }).setOrigin(0.5, 0.5);
      container.add([pulseRing, sprite, badgeBg, badgeText]);
      container.setSize(170, 145);
      container.setInteractive({ useHandCursor: true });
      container.on("pointerup", () => {
        if (this.dragMoved) return;
        this.onPastureClick?.(index);
      });
      this.pastureVisuals.push({
        index,
        container,
        pulseRing,
        sprite,
        badgeBg,
        badgeText
      });
    }
    createCaravanVisual() {
      this.caravanContainer = this.add.container(200, 480).setDepth(15).setVisible(false);
      this.caravanSprite = this.add.image(0, 0, "caravan").setOrigin(0.5, 0.65).setScale(0.62);
      this.caravanBadgeBg = this.add.rectangle(0, -56, 152, 28, 992327, 0.94).setStrokeStyle(2, 16044095, 1);
      this.caravanBadge = this.add.text(0, -56, "Silk Road Caravan", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "12.5px",
        color: "#F4D03F",
        align: "center"
      }).setOrigin(0.5, 0.5);
      this.caravanContainer.add([this.caravanSprite, this.caravanBadgeBg, this.caravanBadge]);
      this.caravanContainer.setSize(156, 110);
      this.caravanContainer.setInteractive({ useHandCursor: true });
      this.caravanContainer.on("pointerup", () => {
        if (this.dragMoved) return;
        this.onCaravanClick?.();
      });
    }
    createWeatherPool() {
      const count = 48;
      for (let i = 0; i < count; i++) {
        const gfx = this.add.circle(
          import_phaser.default.Math.Between(0, MAP_W),
          import_phaser.default.Math.Between(0, MAP_H),
          import_phaser.default.Math.Between(2, 5),
          16777215,
          0.55
        ).setDepth(19);
        this.weatherParticles.push({
          gfx,
          vx: import_phaser.default.Math.FloatBetween(18, 42),
          vy: import_phaser.default.Math.FloatBetween(20, 48),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.applySeasonAtmosphere("Spring");
    }
    applySeasonAtmosphere(season) {
      this.currentSeason = season;
      if (!this.seasonTint) return;
      if (season === "Spring") {
        this.seasonTint.setFillStyle(3065014, 0.04);
        this.weatherParticles.forEach((p) => {
          p.gfx.setFillStyle(13172724, 0.45);
          p.vx = import_phaser.default.Math.FloatBetween(10, 26);
          p.vy = import_phaser.default.Math.FloatBetween(12, 26);
        });
      } else if (season === "Summer") {
        this.seasonTint.setFillStyle(16044095, 0.06);
        this.weatherParticles.forEach((p) => {
          p.gfx.setFillStyle(16771481, 0.4);
          p.vx = import_phaser.default.Math.FloatBetween(-8, 12);
          p.vy = import_phaser.default.Math.FloatBetween(-12, 10);
        });
      } else if (season === "Autumn") {
        this.seasonTint.setFillStyle(13924906, 0.1);
        this.weatherParticles.forEach((p) => {
          p.gfx.setFillStyle(15902281, 0.65);
          p.vx = import_phaser.default.Math.FloatBetween(24, 52);
          p.vy = import_phaser.default.Math.FloatBetween(22, 46);
        });
      } else {
        this.seasonTint.setFillStyle(6269139, 0.24);
        this.weatherParticles.forEach((p) => {
          p.gfx.setFillStyle(16777215, 0.85);
          p.vx = import_phaser.default.Math.FloatBetween(95, 165);
          p.vy = import_phaser.default.Math.FloatBetween(65, 125);
        });
      }
    }
    syncFromState(snap) {
      if (snap.season !== this.currentSeason) {
        this.applySeasonAtmosphere(snap.season);
      }
      Object.keys(snap.plots).forEach((pid) => {
        const pv = this.plotVisuals.get(pid);
        if (!pv) return;
        const rt = snap.plots[pid];
        const def = PLOT_DEFINITIONS[pid];
        if (rt.level > 0) {
          pv.pad.setVisible(false);
          pv.sprite.setVisible(true);
          const targetScale = 0.56 + (rt.level - 1) * 0.065;
          if (rt.level > pv.lastLevel) {
            pv.sprite.setScale(targetScale * 0.6);
            this.tweens.add({
              targets: pv.sprite,
              scale: targetScale,
              duration: 320,
              ease: "Back.easeOut"
            });
          } else {
            pv.sprite.setScale(targetScale);
          }
          const stars = "\u2605".repeat(rt.level);
          const spec = def.levels[rt.level - 1];
          let yieldStr = `${stars}`;
          if (spec.tilesPerSeason > 0) {
            const t = (spec.tilesPerSeason + snap.bonuses.kilnExtra) * (rt.guildBoosted ? 2 : 1);
            yieldStr = `${stars} +${t} Tiles${rt.guildBoosted ? " (2x!)" : ""}`;
          } else if (spec.goldPerSeason > 0) {
            yieldStr = `${stars} +${spec.goldPerSeason} Gold`;
          } else if (spec.prestigePerSeason > 0) {
            yieldStr = `${stars} +${spec.prestigePerSeason} Prestige`;
          }
          pv.statusText.setText(yieldStr).setColor("#40E0D0");
        } else {
          pv.pad.setVisible(true);
          pv.sprite.setVisible(false);
          const cost0 = def.levels[0];
          pv.statusText.setText(`Build: ${cost0.goldCost}g${cost0.tileCost > 0 ? ` ${cost0.tileCost}t` : ""}`).setColor("#F5E6C8");
        }
        pv.lastLevel = rt.level;
        pv.pulseRing.setVisible(snap.screen === "playing" && snap.tutorialStep === 1 && pid === "kiln");
      });
      const safe = snap.herdReserves >= snap.winterNeed;
      this.pastureVisuals.forEach((p) => {
        p.badgeText.setText(`Herd: ${snap.herdReserves} / ${snap.winterNeed}`);
        p.badgeBg.setStrokeStyle(2, safe ? 3717254 : 14703175, 0.95);
        p.badgeText.setColor(safe ? "#A9FBD7" : "#FFB8AC");
        p.pulseRing.setVisible(snap.screen === "playing" && snap.tutorialStep === 2);
      });
      if (snap.activeCaravan) {
        this.caravanContainer.setVisible(true);
        const pts = CARAVAN_ROUTES[snap.activeCaravan.route];
        const pos = this.samplePolyline(pts, snap.activeCaravan.progress);
        this.caravanContainer.setPosition(pos.x, pos.y);
        this.caravanSprite.setFlipX(snap.activeCaravan.route === "east");
        if (snap.activeCaravan.arrived) {
          this.caravanBadge.setText("Caravan at Gate! Tap").setColor("#081C24");
          this.caravanBadgeBg.setFillStyle(16044095, 0.96);
        } else {
          this.caravanBadge.setText("Silk Road Caravan").setColor("#F4D03F");
          this.caravanBadgeBg.setFillStyle(992327, 0.92);
        }
      } else {
        this.caravanContainer.setVisible(false);
      }
    }
    samplePolyline(pts, t) {
      const clamped = import_phaser.default.Math.Clamp(t, 0, 1);
      const segs = pts.length - 1;
      const scaled = clamped * segs;
      const idx = Math.min(segs - 1, Math.floor(scaled));
      const localT = scaled - idx;
      const a = pts[idx];
      const b = pts[idx + 1];
      return {
        x: import_phaser.default.Math.Linear(a.x, b.x, localT),
        y: import_phaser.default.Math.Linear(a.y, b.y, localT)
      };
    }
    spawnFloatingText(ev) {
      const txt = this.add.text(ev.mapX, ev.mapY, ev.text, {
        fontFamily: "SpectralBold, Georgia, serif",
        fontSize: "20px",
        color: ev.color,
        stroke: "#0A162D",
        strokeThickness: 5
      }).setOrigin(0.5, 0.5).setDepth(30);
      this.tweens.add({
        targets: txt,
        y: ev.mapY - 58,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.pulseTime += dt;
      if (this.sim) {
        this.sim.step(dt);
      }
      const pulseScale = 1 + Math.sin(this.pulseTime * 4.5) * 0.1;
      this.plotVisuals.forEach((pv) => {
        if (pv.pulseRing.visible) pv.pulseRing.setScale(pulseScale);
      });
      this.pastureVisuals.forEach((p) => {
        if (p.pulseRing.visible) p.pulseRing.setScale(pulseScale);
        p.sprite.y = -8 + Math.sin(this.pulseTime * 2.1 + p.index) * 2.2;
      });
      if (this.caravanContainer.visible) {
        this.caravanSprite.y = Math.sin(this.pulseTime * 6.5) * 3;
      }
      for (const p of this.weatherParticles) {
        p.gfx.x += (p.vx + Math.sin(this.pulseTime * 2 + p.phase) * 14) * dt;
        p.gfx.y += p.vy * dt;
        if (p.gfx.x > MAP_W + 10) p.gfx.x = -10;
        if (p.gfx.x < -10) p.gfx.x = MAP_W + 10;
        if (p.gfx.y > MAP_H + 10) p.gfx.y = -10;
        if (p.gfx.y < -10) p.gfx.y = MAP_H + 10;
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim.ts
  var SamarkandSim = class extends eventemitter3_default {
    screen = "title";
    year = 1378;
    seasonIndex = 0;
    // 0=Spring, 1=Summer, 2=Autumn, 3=Winter
    seasonProgress = 0;
    paused = false;
    treasury = 65;
    tiles = 4;
    herdReserves = 22;
    prestige = 5;
    plots = this.createInitialPlots();
    activeCaravan = null;
    pendingCaravanOffer = null;
    caravanCounter = 0;
    tutorialStep = 0;
    seenConcepts = /* @__PURE__ */ new Set();
    activePopup = null;
    queuedPopups = [];
    completedDebates = [];
    bonuses = {
      kilnExtra: 0,
      pastureDiscount: 0,
      tradeBonus: 0
    };
    stats = {
      monumentsBuilt: 0,
      wintersSurvived: 0,
      caravansWelcomed: 0,
      debatesHosted: 0,
      peakHerdReserve: 22
    };
    endReason = "";
    createInitialPlots() {
      return {
        kiln: { id: "kiln", level: 0, guildBoosted: false },
        bazaar: { id: "bazaar", level: 0, guildBoosted: false },
        madrasa: { id: "madrasa", level: 0, guildBoosted: false },
        observatory: { id: "observatory", level: 0, guildBoosted: false }
      };
    }
    getWinterNeed() {
      const yearsPassed = Math.max(0, this.year - 1378);
      const baseNeed = 24 + yearsPassed * 5;
      const obsLevel = this.plots.observatory.level;
      const reduction = obsLevel * 3;
      return Math.max(12, baseNeed - reduction);
    }
    getPastureCost() {
      return Math.max(10, 18 - this.bonuses.pastureDiscount);
    }
    getSnapshot() {
      return {
        screen: this.screen,
        year: this.year,
        season: SEASONS[this.seasonIndex],
        seasonProgress: this.seasonProgress,
        paused: this.paused,
        treasury: this.treasury,
        tiles: this.tiles,
        herdReserves: this.herdReserves,
        winterNeed: this.getWinterNeed(),
        prestige: this.prestige,
        prestigeGoal: PRESTIGE_GOAL,
        plots: {
          kiln: { ...this.plots.kiln },
          bazaar: { ...this.plots.bazaar },
          madrasa: { ...this.plots.madrasa },
          observatory: { ...this.plots.observatory }
        },
        activeCaravan: this.activeCaravan ? { ...this.activeCaravan } : null,
        pendingCaravanOffer: this.pendingCaravanOffer,
        tutorialStep: this.tutorialStep,
        activePopup: this.activePopup,
        completedDebates: [...this.completedDebates],
        bonuses: { ...this.bonuses },
        stats: { ...this.stats },
        endReason: this.endReason
      };
    }
    emitState() {
      this.emit("state", this.getSnapshot());
    }
    emitSfx(name) {
      this.emit("sfx", name);
    }
    emitToast(msg) {
      this.emit("toast", msg);
    }
    emitFloat(mapX, mapY, text, color) {
      const payload = { mapX, mapY, text, color };
      this.emit("floatText", payload);
    }
    startNewGame(skipTutorial = false) {
      this.screen = "playing";
      this.year = 1378;
      this.seasonIndex = 0;
      this.seasonProgress = 0;
      this.paused = false;
      this.treasury = 65;
      this.tiles = 4;
      this.herdReserves = 22;
      this.prestige = 5;
      this.plots = this.createInitialPlots();
      this.activeCaravan = null;
      this.pendingCaravanOffer = null;
      this.caravanCounter = 0;
      this.tutorialStep = skipTutorial ? 3 : 0;
      this.seenConcepts.clear();
      this.activePopup = null;
      this.queuedPopups = [];
      this.completedDebates = [];
      this.bonuses = { kilnExtra: 0, pastureDiscount: 0, tradeBonus: 0 };
      this.stats = {
        monumentsBuilt: 0,
        wintersSurvived: 0,
        caravansWelcomed: 0,
        debatesHosted: 0,
        peakHerdReserve: 22
      };
      this.endReason = "";
      if (skipTutorial) {
        this.spawnCaravan();
      }
      this.emitSfx("milestone");
      this.emitState();
    }
    setPaused(p) {
      this.paused = p;
      this.emitState();
    }
    togglePause() {
      this.paused = !this.paused;
      this.emitSfx("click");
      this.emitState();
    }
    advanceTutorialStep() {
      if (this.tutorialStep === 0) {
        this.tutorialStep = 1;
        this.emitSfx("click");
        this.emitState();
      }
    }
    skipTutorial() {
      this.tutorialStep = 3;
      if (!this.activeCaravan && !this.pendingCaravanOffer) {
        this.spawnCaravan();
      }
      this.emitSfx("click");
      this.emitToast("Tutorial skipped \u2014 Samarkand awaits your command!");
      this.emitState();
    }
    triggerConceptPopup(id) {
      if (this.seenConcepts.has(id)) return;
      this.seenConcepts.add(id);
      const popup = CONCEPT_POPUPS[id];
      if (!popup) return;
      if (this.activePopup) {
        this.queuedPopups.push(popup);
      } else {
        this.activePopup = popup;
      }
      this.emitState();
    }
    dismissPopup() {
      this.emitSfx("click");
      if (this.queuedPopups.length > 0) {
        this.activePopup = this.queuedPopups.shift() ?? null;
      } else {
        this.activePopup = null;
      }
      this.emitState();
    }
    buildOrUpgradePlot(plotId) {
      if (this.screen !== "playing") return false;
      const def = PLOT_DEFINITIONS[plotId];
      const runtime = this.plots[plotId];
      const nextSpec = def.levels[runtime.level];
      if (!nextSpec) return false;
      if (this.treasury < nextSpec.goldCost || this.tiles < nextSpec.tileCost) {
        this.emitToast("Not enough Gold Dinars or Turquoise Tiles for this project.");
        return false;
      }
      this.treasury -= nextSpec.goldCost;
      this.tiles -= nextSpec.tileCost;
      runtime.level += 1;
      this.prestige += nextSpec.prestigeGain;
      this.stats.monumentsBuilt += 1;
      this.emitSfx("tile_place");
      this.emitFloat(def.mapX, def.mapY - 56, `+${nextSpec.prestigeGain} Prestige`, "#F4D03F");
      this.emitToast(`${def.name} upgraded to Level ${runtime.level}: ${nextSpec.title}!`);
      if (this.tutorialStep === 1) {
        this.tutorialStep = 2;
      }
      if (plotId === "kiln" && runtime.level === 1) {
        this.tiles += 4;
        this.emitFloat(def.mapX, def.mapY - 90, "+4 Sample Tiles", "#40E0D0");
        if (this.tutorialStep >= 3) {
          this.triggerConceptPopup("kiln_harvest");
        }
      } else if (plotId !== "kiln" && runtime.level === 1) {
        this.triggerConceptPopup("monument");
      }
      this.checkWinCondition();
      this.emitState();
      return true;
    }
    boostKilnGuild() {
      if (this.screen !== "playing") return false;
      const kiln = this.plots.kiln;
      if (kiln.level === 0 || kiln.guildBoosted) return false;
      const cost = 15;
      if (this.treasury < cost) {
        this.emitToast("You need 15 Gold Dinars to hire extra Builder Guild glazers.");
        return false;
      }
      this.treasury -= cost;
      kiln.guildBoosted = true;
      const def = PLOT_DEFINITIONS.kiln;
      this.emitSfx("tile_place");
      this.emitFloat(def.mapX, def.mapY - 60, "Guild Boosted (2x Tiles)!", "#40E0D0");
      this.emitToast("Builder Guild boosted! Next season\u2019s tile harvest is doubled.");
      this.emitState();
      return true;
    }
    bolsterPastures(siteIndex = 0) {
      if (this.screen !== "playing") return false;
      const cost = this.getPastureCost();
      if (this.treasury < cost) {
        this.emitToast(`You need ${cost} Gold Dinars to stockpile winter pasture reserves.`);
        return false;
      }
      this.treasury -= cost;
      const gain = 12;
      this.herdReserves += gain;
      if (this.herdReserves > this.stats.peakHerdReserve) {
        this.stats.peakHerdReserve = this.herdReserves;
      }
      const site = PASTURE_SITES[siteIndex % PASTURE_SITES.length];
      this.emitSfx("herd");
      this.emitFloat(site.mapX, site.mapY - 52, `+${gain} Herd Reserves`, "#7AE582");
      this.emitToast(`Stockpiled +${gain} Herd Reserves for Winter!`);
      if (this.tutorialStep === 2) {
        this.tutorialStep = 3;
        this.emitSfx("milestone");
        this.emitToast("Tutorial Complete! A Silk Road Caravan is approaching Samarkand.");
        if (!this.activeCaravan && !this.pendingCaravanOffer) {
          this.spawnCaravan();
        }
      }
      this.emitState();
      return true;
    }
    hostScholarDebate(topicId) {
      if (this.screen !== "playing") return false;
      if (this.completedDebates.includes(topicId)) return false;
      const topic = DEBATE_TOPICS.find((t) => t.id === topicId);
      if (!topic) return false;
      const madrasaDiscount = this.plots.madrasa.level * 5;
      const finalCost = Math.max(15, topic.goldCost - madrasaDiscount);
      if (this.treasury < finalCost) {
        this.emitToast(`You need ${finalCost} Gold Dinars to sponsor this Scholar Debate.`);
        return false;
      }
      this.treasury -= finalCost;
      this.prestige += topic.prestigeGain;
      this.completedDebates.push(topic.id);
      this.stats.debatesHosted += 1;
      if (topic.bonusType === "kiln") this.bonuses.kilnExtra += 3;
      if (topic.bonusType === "pasture") this.bonuses.pastureDiscount += 5;
      if (topic.bonusType === "trade") this.bonuses.tradeBonus += 12;
      const madrasaDef = PLOT_DEFINITIONS.madrasa;
      this.emitSfx("milestone");
      this.emitFloat(madrasaDef.mapX, madrasaDef.mapY - 70, `+${topic.prestigeGain} Prestige!`, "#F4D03F");
      this.emitToast(`Scholar Debate complete: ${topic.title}! (${topic.bonusLabel})`);
      this.checkWinCondition();
      this.emitState();
      return true;
    }
    spawnCaravan() {
      if (this.activeCaravan || this.pendingCaravanOffer) return;
      const template = CARAVAN_OFFERS[this.caravanCounter % CARAVAN_OFFERS.length];
      this.caravanCounter += 1;
      this.activeCaravan = {
        id: `${template.id}_${this.caravanCounter}`,
        route: template.route,
        progress: 0,
        arrived: false,
        offer: template
      };
      this.emitState();
    }
    openArrivedCaravan() {
      if (!this.activeCaravan || !this.activeCaravan.arrived) return;
      this.pendingCaravanOffer = this.activeCaravan.offer;
      this.emitSfx("caravan");
      this.emitState();
    }
    resolveCaravanChoice(choiceId) {
      if (!this.pendingCaravanOffer) return false;
      const choice = this.pendingCaravanOffer.choices.find((c) => c.id === choiceId);
      if (!choice) return false;
      const goldChange = choice.goldDelta + (choice.goldDelta > 0 ? this.bonuses.tradeBonus : 0);
      if (this.treasury + goldChange < 0) {
        this.emitToast("Not enough Gold Dinars in the Treasury for that diplomatic gift.");
        return false;
      }
      this.treasury += goldChange;
      this.tiles = Math.max(0, this.tiles + choice.tileDelta);
      this.herdReserves = Math.max(0, this.herdReserves + choice.herdDelta);
      this.prestige = Math.max(0, this.prestige + choice.prestigeDelta);
      this.stats.caravansWelcomed += 1;
      if (this.herdReserves > this.stats.peakHerdReserve) {
        this.stats.peakHerdReserve = this.herdReserves;
      }
      const parts = [];
      if (goldChange !== 0) parts.push(`${goldChange > 0 ? "+" : ""}${goldChange} Gold`);
      if (choice.tileDelta !== 0) parts.push(`+${choice.tileDelta} Tiles`);
      if (choice.herdDelta !== 0) parts.push(`+${choice.herdDelta} Herds`);
      if (choice.prestigeDelta !== 0) parts.push(`+${choice.prestigeDelta} Prestige`);
      this.emitSfx("caravan");
      this.emitFloat(1024, 520, parts.join("  "), "#F4D03F");
      this.emitToast(`Caravan Deal: ${choice.label} (${parts.join(", ")})`);
      this.pendingCaravanOffer = null;
      this.activeCaravan = null;
      this.checkWinCondition();
      this.emitState();
      return true;
    }
    step(dtSeconds) {
      if (this.screen !== "playing") return;
      if (this.paused || this.activePopup || this.pendingCaravanOffer) return;
      if (this.activeCaravan && !this.activeCaravan.arrived) {
        this.activeCaravan.progress = Math.min(1, this.activeCaravan.progress + dtSeconds * 0.14);
        if (this.activeCaravan.progress >= 1) {
          this.activeCaravan.arrived = true;
          this.emitSfx("caravan");
          this.emitToast(`Silk Road Caravan arrived at Samarkand\u2019s gate! Tap to trade.`);
          if (!this.seenConcepts.has("caravan")) {
            this.triggerConceptPopup("caravan");
          }
        }
      }
      if (this.tutorialStep < 3) {
        this.emitState();
        return;
      }
      this.seasonProgress += dtSeconds / SEASON_DURATION_SECONDS;
      if (this.seasonProgress >= 1) {
        this.seasonProgress = 0;
        this.advanceSeasonInternal();
      } else {
        this.emitState();
      }
    }
    advanceSeason() {
      if (this.screen !== "playing") return;
      if (this.tutorialStep < 3) {
        this.emitToast("Finish or skip the quick tutorial steps first!");
        return;
      }
      this.seasonProgress = 0;
      this.advanceSeasonInternal();
    }
    advanceSeasonInternal() {
      this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
      if (this.seasonIndex === 0) {
        this.year += 1;
      }
      const newSeason = SEASONS[this.seasonIndex];
      let goldEarned = 14;
      let tilesEarned = 0;
      let prestigeEarned = 0;
      Object.keys(this.plots).forEach((pid) => {
        const rt = this.plots[pid];
        if (rt.level > 0) {
          const spec = PLOT_DEFINITIONS[pid].levels[rt.level - 1];
          goldEarned += spec.goldPerSeason;
          let t = spec.tilesPerSeason;
          if (pid === "kiln") {
            t += this.bonuses.kilnExtra;
            if (rt.guildBoosted) {
              t *= 2;
              rt.guildBoosted = false;
            }
          }
          tilesEarned += t;
          prestigeEarned += spec.prestigePerSeason;
        }
      });
      this.treasury += goldEarned;
      this.tiles += tilesEarned;
      this.prestige += prestigeEarned;
      this.emitFloat(880, 470, `+${goldEarned} Gold`, "#F4D03F");
      if (tilesEarned > 0) {
        this.emitFloat(1024, 635, `+${tilesEarned} Tiles`, "#40E0D0");
        this.triggerConceptPopup("kiln_harvest");
      }
      if (prestigeEarned > 0) {
        this.emitFloat(1165, 470, `+${prestigeEarned} Prestige`, "#F5E6C8");
      }
      if (newSeason === "Spring" || newSeason === "Summer") {
        const naturalGrowth = newSeason === "Spring" ? 6 : 4;
        this.herdReserves += naturalGrowth;
        if (this.herdReserves > this.stats.peakHerdReserve) {
          this.stats.peakHerdReserve = this.herdReserves;
        }
        this.emitFloat(335, 610, `+${naturalGrowth} Spring Grazing`, "#7AE582");
      } else if (newSeason === "Autumn") {
        this.emitToast(
          `Autumn ${this.year}: Prepare at least ${this.getWinterNeed()} Herd Reserves before the Winter Blizzard!`
        );
      } else if (newSeason === "Winter") {
        const need = this.getWinterNeed();
        this.emitSfx("blizzard");
        this.triggerConceptPopup("blizzard");
        if (this.herdReserves >= need) {
          this.herdReserves -= need;
          this.stats.wintersSurvived += 1;
          this.prestige += 8;
          this.emitFloat(1024, 430, `Winter Survived! +8 Prestige`, "#9EE9FF");
          this.emitToast(
            `Winter Blizzard ${this.year} weathered! Used ${need} Herd Reserves (${this.herdReserves} remaining).`
          );
        } else {
          this.herdReserves = 0;
          this.screen = "gameover";
          this.endReason = `The harsh Winter Blizzard of ${this.year} required ${need} Herd Reserves, and Transoxiana\u2019s pastures ran empty. Smart seasonal stockpiling in Spring, Summer, and Autumn will save Samarkand next time!`;
          this.emitState();
          return;
        }
      }
      if (newSeason !== "Winter" && !this.activeCaravan && !this.pendingCaravanOffer) {
        this.spawnCaravan();
      }
      this.checkWinCondition();
      this.emitState();
    }
    checkWinCondition() {
      if (this.screen !== "playing") return;
      if (this.prestige >= PRESTIGE_GOAL && this.stats.wintersSurvived >= 1) {
        this.screen = "victory";
        this.endReason = `By ${SEASONS[this.seasonIndex]} ${this.year}, Samarkand shines as the Jewel of the Silk Road with ${this.prestige} Civic Prestige and resilient steppe reserves!`;
        this.emitSfx("milestone");
      } else if (this.prestige >= PRESTIGE_GOAL && this.stats.wintersSurvived === 0) {
        this.emitToast("100+ Civic Prestige reached! Survive the coming Winter Blizzard to claim Victory!");
      }
    }
  };

  // src/ui.ts
  var SamarkandUI = class {
    root;
    sim;
    audio;
    drawer = { kind: "none" };
    toastEl;
    toastTimer = null;
    lastSnap;
    lastRenderKey = "";
    constructor(root, sim, audio) {
      this.root = root;
      this.sim = sim;
      this.audio = audio;
      this.lastSnap = sim.getSnapshot();
      this.toastEl = document.createElement("div");
      this.toastEl.className = "toast";
      document.body.appendChild(this.toastEl);
      this.sim.on("state", (snap) => {
        this.lastSnap = snap;
        this.render(snap);
      });
      this.sim.on("toast", (msg) => {
        this.showToast(msg);
      });
      this.render(this.lastSnap);
    }
    openPlotDrawer(plotId) {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx("click");
      this.drawer = { kind: "plot", plotId };
      this.render(this.lastSnap, true);
    }
    openPastureDrawer() {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx("click");
      this.drawer = { kind: "pastures" };
      this.render(this.lastSnap, true);
    }
    showToast(msg) {
      this.toastEl.textContent = msg;
      this.toastEl.classList.add("visible");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastEl.classList.remove("visible");
      }, 3400);
    }
    render(snap, force = false) {
      const key = JSON.stringify({
        screen: snap.screen,
        year: snap.year,
        season: snap.season,
        paused: snap.paused,
        treasury: snap.treasury,
        tiles: snap.tiles,
        herdReserves: snap.herdReserves,
        winterNeed: snap.winterNeed,
        prestige: snap.prestige,
        plots: snap.plots,
        caravanArrived: snap.activeCaravan?.arrived ?? false,
        hasOffer: Boolean(snap.pendingCaravanOffer),
        tutorialStep: snap.tutorialStep,
        popupId: snap.activePopup?.id ?? null,
        debates: snap.completedDebates.length,
        drawer: this.drawer,
        muted: this.audio.isMuted()
      });
      if (!force && key === this.lastRenderKey) {
        const fill = this.root.querySelector(".season-bar-fill");
        if (fill) {
          fill.style.width = `${Math.round(snap.seasonProgress * 100)}%`;
        }
        return;
      }
      this.lastRenderKey = key;
      if (snap.screen === "title") {
        this.renderTitleScreen();
        return;
      }
      const herdSafe = snap.herdReserves >= snap.winterNeed;
      const tut = snap.tutorialStep < TUTORIAL_STEPS.length ? TUTORIAL_STEPS[snap.tutorialStep] : null;
      const isWinter = snap.season === "Winter";
      const seasonIcon = snap.season === "Spring" ? "\u{1F33F}" : snap.season === "Summer" ? "\u2600\uFE0F" : snap.season === "Autumn" ? "\u{1F342}" : "\u2744\uFE0F";
      this.root.innerHTML = `
      <div class="hud-top">
        <div class="hud-cluster">
          <button class="stat-pill ${tut?.highlightTarget === "hud" ? "highlight-pulse" : ""}" data-tip="budget" title="Treasury (Gold Dinars)">
            <span class="stat-icon">\u{1FA99}</span>
            <span class="stat-meta">
              <span class="stat-label">Treasury</span>
              <span class="stat-value">${snap.treasury}g</span>
            </span>
          </button>
          <button class="stat-pill ${tut?.highlightTarget === "hud" ? "highlight-pulse" : ""}" data-tip="guild" title="Turquoise Glazed Tiles">
            <span class="stat-icon">\u{1F537}</span>
            <span class="stat-meta">
              <span class="stat-label">Tiles</span>
              <span class="stat-value">${snap.tiles}</span>
            </span>
          </button>
          <button class="stat-pill ${!herdSafe ? "warn" : ""} ${tut?.highlightTarget === "hud" ? "highlight-pulse" : ""}" data-tip="pasture_reserve" title="Winter Herd Reserves">
            <span class="stat-icon">\u{1F411}</span>
            <span class="stat-meta">
              <span class="stat-label">Herds (${herdSafe ? "Safe" : "Need " + snap.winterNeed})</span>
              <span class="stat-value">${snap.herdReserves}</span>
            </span>
          </button>
          <button class="stat-pill ${tut?.highlightTarget === "hud" ? "highlight-pulse" : ""}" data-tip="prestige" title="Civic Prestige Goal">
            <span class="stat-icon">\u{1F54C}</span>
            <span class="stat-meta">
              <span class="stat-label">Prestige</span>
              <span class="stat-value">${snap.prestige}/${snap.prestigeGoal}</span>
            </span>
          </button>
        </div>

        <div class="hud-cluster">
          <div class="season-pill ${isWinter ? "winter" : ""}">
            <span>${seasonIcon}</span>
            <div class="stat-meta">
              <span class="stat-label">${snap.season} ${snap.year}</span>
              <div class="season-bar-wrap">
                <div class="season-bar-fill" style="width:${Math.round(snap.seasonProgress * 100)}%"></div>
              </div>
            </div>
          </div>
          <button class="btn btn-compact" data-action="toggle-pause" aria-label="Pause or Resume">${snap.paused ? "\u25B6" : "\u23F8"}</button>
          <button class="btn btn-compact btn-gold" data-action="next-season">Next Season \u23ED</button>
          <button class="btn btn-compact" data-action="toggle-mute" aria-label="Toggle Music and Sound">${this.audio.isMuted() ? "\u{1F507}" : "\u{1F50A}"}</button>
        </div>
      </div>

      <div class="hud-bottom">
        <div class="action-dock">
          <button class="btn ${tut?.highlightTarget === "plot" ? "highlight-pulse" : ""}" data-drawer="projects">\u{1F3DB} Projects</button>
          <button class="btn ${tut?.highlightTarget === "pasture" ? "highlight-pulse" : ""}" data-drawer="pastures">\u{1F33E} Pastures</button>
          <button class="btn" data-drawer="scholars">\u{1F4DC} Scholars</button>
          <button class="btn" data-drawer="glossary">\u{1F4D6} Glossary</button>
          ${snap.activeCaravan?.arrived ? `<button class="btn btn-gold highlight-pulse" data-action="open-caravan">\u{1F42A} Caravan!</button>` : ""}
        </div>
        ${tut ? this.renderTutorialCard(tut) : ""}
      </div>

      ${this.renderDrawer(snap)}
      ${snap.activePopup ? this.renderConceptModal(snap) : ""}
      ${!snap.activePopup && snap.pendingCaravanOffer ? this.renderCaravanModal(snap) : ""}
      ${snap.screen === "victory" || snap.screen === "gameover" ? this.renderEndModal(snap) : ""}
    `;
      this.bindEvents(snap);
    }
    renderTitleScreen() {
      this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-card">
          <img class="title-emblem" src="assets/sprites/vizier_portrait.png" alt="Imperial Vizier of Samarkand" />
          <div class="title-kicker">Samarkand \u2022 Year 1378 \u2022 Timurid Silk Road</div>
          <h1 class="title-heading">Vizier of Samarkand</h1>
          <p class="title-sub">
            Transform Samarkand into a glorious Silk Road nexus! Balance turquoise-tiled civic monuments,
            scholar patronage, merchant caravans, and winter steppe herd reserves across Transoxiana.
          </p>
          <div class="title-pillars">
            <div class="pillar"><b>\u{1F3DB} Civic Budget</b>Fire turquoise tiles and construct iconic domes.</div>
            <div class="pillar"><b>\u{1F42A} Silk Road Trade</b>Negotiate fair tariffs and tribute with caravans.</div>
            <div class="pillar"><b>\u2744\uFE0F Winter Reserves</b>Stockpile steppe herds before blizzards strike.</div>
          </div>
          <button class="btn btn-gold" id="btn-start-game" style="width:100%; font-size:17px; min-height:50px;">
            Begin Rule as Imperial Vizier
          </button>
        </div>
      </div>
    `;
      const startBtn = this.root.querySelector("#btn-start-game");
      startBtn?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.startNewGame(false);
      });
    }
    renderTutorialCard(tut) {
      return `
      <div class="tutorial-card">
        <img class="tutorial-portrait" src="assets/sprites/vizier_portrait.png" alt="Vizier Guide" />
        <div class="tutorial-body">
          <div class="tutorial-step-tag">Guided Tutorial \u2022 Step ${tut.step + 1} of ${TUTORIAL_STEPS.length}</div>
          <h3 class="tutorial-title">${tut.title}</h3>
          <p class="tutorial-text">${tut.body}</p>
          <div class="tutorial-actions">
            ${tut.step === 0 ? `<button class="btn btn-primary btn-compact" data-action="tut-next">Next Step \u2192</button>` : `<span class="badge gold">Goal: ${tut.objectiveText}</span>`}
            <button class="btn btn-compact" data-action="tut-skip">Skip Tutorial</button>
          </div>
        </div>
      </div>
    `;
    }
    renderDrawer(snap) {
      if (this.drawer.kind === "none") return "";
      if (this.drawer.kind === "plot") {
        const def = PLOT_DEFINITIONS[this.drawer.plotId];
        const rt = snap.plots[this.drawer.plotId];
        const next = def.levels[rt.level];
        const current = rt.level > 0 ? def.levels[rt.level - 1] : null;
        const canAfford = next ? snap.treasury >= next.goldCost && snap.tiles >= next.tileCost : false;
        return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <div>
              <h3 class="drawer-title">${def.name}</h3>
              <div style="font-size:12px; color:var(--turquoise-bright);">${def.subtitle} \u2022 Level ${rt.level}/3</div>
            </div>
            <button class="btn btn-compact" data-action="close-drawer">\u2715</button>
          </div>
          <p class="drawer-desc">${def.description}</p>
          ${current ? `<div class="badge" style="margin-bottom:8px;">Current: ${current.summary}</div>` : ""}
          ${next ? `
                <div style="font-size:13px; color:var(--gold-bright); margin-top:6px;">
                  Next Project: <b>${next.title}</b> (+${next.prestigeGain} Prestige)
                </div>
                <div style="font-size:12.5px; color:var(--parchment); margin-top:2px;">${next.summary}</div>
                <div class="cost-row">
                  <span class="badge ${snap.treasury >= next.goldCost ? "gold" : "short"}">\u{1FA99} ${next.goldCost} Gold</span>
                  ${next.tileCost > 0 ? `<span class="badge ${snap.tiles >= next.tileCost ? "tile" : "short"}">\u{1F537} ${next.tileCost} Tiles</span>` : ""}
                </div>
                <button class="btn btn-primary" style="width:100%;" data-build="${def.id}" ${canAfford ? "" : "disabled"}>
                  ${rt.level === 0 ? "Construct" : "Upgrade"} ${def.name}
                </button>
              ` : `<div class="badge gold">\u2605 Masterwork Complete!</div>`}
          ${def.id === "kiln" && rt.level > 0 ? `
                <button class="btn btn-gold" style="width:100%; margin-top:8px;" data-action="boost-kiln" ${rt.guildBoosted || snap.treasury < 15 ? "disabled" : ""}>
                  ${rt.guildBoosted ? "\u2713 Builder Guild Boost Active (2x Tiles)" : "\u{1F525} Boost Builder Guild (15g \u2192 2x Tiles)"}
                </button>
              ` : ""}
          <div class="real-world-box" style="margin-top:10px; margin-bottom:0;">
            <strong>Real-World Connection</strong>
            ${def.realWorldNote}
          </div>
        </div>
      `;
      }
      if (this.drawer.kind === "projects") {
        const items = Object.keys(PLOT_DEFINITIONS).map((pid) => {
          const def = PLOT_DEFINITIONS[pid];
          const rt = snap.plots[pid];
          const next = def.levels[rt.level];
          const costText = next ? `${next.goldCost}g${next.tileCost > 0 ? ` + ${next.tileCost}t` : ""}` : "Max Lv.3";
          return `
            <button class="btn choice-btn" data-open-plot="${pid}">
              <span class="choice-main">
                <span class="choice-title">${def.name} (Lv.${rt.level})</span>
                <span class="choice-sub">${next ? next.title : "Masterwork Complete"}</span>
              </span>
              <span class="badge gold">${costText}</span>
            </button>
          `;
        }).join("");
        return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <h3 class="drawer-title">Civic Monument Projects</h3>
            <button class="btn btn-compact" data-action="close-drawer">\u2715</button>
          </div>
          <p class="drawer-desc">Select a district plot in Samarkand to build or upgrade under your city budget.</p>
          <div class="choice-stack">${items}</div>
        </div>
      `;
      }
      if (this.drawer.kind === "pastures") {
        const cost = this.sim.getPastureCost();
        const safe = snap.herdReserves >= snap.winterNeed;
        return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <h3 class="drawer-title">Transoxiana Steppe Pastures</h3>
            <button class="btn btn-compact" data-action="close-drawer">\u2715</button>
          </div>
          <p class="drawer-desc">
            Steppe herders graze horses and sheep across the Zarafshan valley. Stockpile hay and herds before Winter Blizzards arrive!
          </p>
          <div class="cost-row">
            <span class="badge ${safe ? "tile" : "short"}">Current Herds: ${snap.herdReserves}</span>
            <span class="badge gold">Winter Need: ${snap.winterNeed}</span>
          </div>
          <button class="btn btn-primary" style="width:100%;" data-action="bolster-pasture" ${snap.treasury < cost ? "disabled" : ""}>
            \u{1F411} Stockpile Winter Reserves (${cost}g \u2192 +12 Herds)
          </button>
          <div class="real-world-box" style="margin-top:10px; margin-bottom:0;">
            <strong>Real-World Connection</strong>
            Seasonal stockpiling works like emergency preparedness\u2014saving food, water, and funds ahead of winter storms keeps everyone safe.
          </div>
        </div>
      `;
      }
      if (this.drawer.kind === "scholars") {
        const madrasaDiscount = snap.plots.madrasa.level * 5;
        const cards = DEBATE_TOPICS.map((t) => {
          const done = snap.completedDebates.includes(t.id);
          const cost = Math.max(15, t.goldCost - madrasaDiscount);
          return `
          <div class="vocab-item">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span class="vocab-term">${t.title}</span>
              <span class="badge tile">+${t.prestigeGain} Prestige</span>
            </div>
            <p class="vocab-def">${t.description}</p>
            <p class="vocab-real">Bonus: ${t.bonusLabel}</p>
            <button class="btn btn-gold btn-compact" style="margin-top:7px; width:100%;" data-debate="${t.id}" ${done || snap.treasury < cost ? "disabled" : ""}>
              ${done ? "\u2713 Debate Hosted" : `Sponsor Debate (${cost} Gold Dinars)`}
            </button>
          </div>
        `;
        }).join("");
        return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <h3 class="drawer-title">Scholar Patronage & Debates</h3>
            <button class="btn btn-compact" data-action="close-drawer">\u2715</button>
          </div>
          <p class="drawer-desc">
            Fund scholar debates to earn Civic Prestige and permanent city bonuses.
            ${madrasaDiscount > 0 ? `<b>Madrasa Discount: -${madrasaDiscount}g!</b>` : ""}
          </p>
          <div class="vocab-list">${cards}</div>
        </div>
      `;
      }
      if (this.drawer.kind === "glossary") {
        const terms = GLOSSARY_TERMS.map(
          (g) => `
          <div class="vocab-item">
            <div class="vocab-term">${g.term}</div>
            <p class="vocab-def">${g.plainDefinition}</p>
            <p class="vocab-real">${g.realWorldLink}</p>
          </div>
        `
        ).join("");
        return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <h3 class="drawer-title">K\u201312 Glossary & Real-World Guide</h3>
            <button class="btn btn-compact" data-action="close-drawer">\u2715</button>
          </div>
          <p class="drawer-desc">Plain-language definitions of historical and budgeting terms used in Samarkand.</p>
          <div class="vocab-list">${terms}</div>
        </div>
      `;
      }
      return "";
    }
    renderConceptModal(snap) {
      const p = snap.activePopup;
      const vocabHtml = p.vocabIds.map((vid) => GLOSSARY_TERMS.find((g) => g.id === vid)).filter((g) => Boolean(g)).map(
        (g) => `
          <div class="vocab-item">
            <span class="vocab-term">${g.term}:</span>
            <span class="vocab-def"> ${g.plainDefinition}</span>
          </div>
        `
      ).join("");
      return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <img class="modal-portrait" src="assets/sprites/vizier_portrait.png" alt="Imperial Vizier" />
            <div>
              <div class="modal-kicker">${p.kicker}</div>
              <h2 class="modal-title">${p.title}</h2>
            </div>
          </div>
          <p class="modal-body">${p.body}</p>
          <div class="real-world-box">
            <strong>Real-World Connection</strong>
            ${p.realWorld}
          </div>
          ${vocabHtml ? `<div class="vocab-list">${vocabHtml}</div>` : ""}
          <button class="btn btn-gold" style="width:100%;" data-action="dismiss-popup">
            Got It \u2014 Continue Ruling
          </button>
        </div>
      </div>
    `;
    }
    renderCaravanModal(snap) {
      const offer = snap.pendingCaravanOffer;
      const choicesHtml = offer.choices.map((c) => {
        const goldChange = c.goldDelta + (c.goldDelta > 0 ? snap.bonuses.tradeBonus : 0);
        const canAfford = snap.treasury + goldChange >= 0;
        return `
          <button class="btn choice-btn" data-caravan-choice="${c.id}" ${canAfford ? "" : "disabled"}>
            <span class="choice-main">
              <span class="choice-title">${c.label}</span>
              <span class="choice-sub">${c.description}${c.goldDelta > 0 && snap.bonuses.tradeBonus > 0 ? ` (+${snap.bonuses.tradeBonus}g Ledger Bonus)` : ""}</span>
              <span class="choice-sub" style="color:var(--turquoise-bright); margin-top:2px;">\u{1F4A1} ${c.realWorldLesson}</span>
            </span>
          </button>
        `;
      }).join("");
      return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <img class="modal-portrait" src="assets/sprites/caravan.png" alt="Silk Road Caravan" />
            <div>
              <div class="modal-kicker">Silk Road Diplomacy \u2022 ${offer.origin}</div>
              <h2 class="modal-title">${offer.title}</h2>
            </div>
          </div>
          <p class="modal-body">${offer.story} Choose how Samarkand welcomes this caravan:</p>
          <div class="choice-stack">${choicesHtml}</div>
        </div>
      </div>
    `;
    }
    renderEndModal(snap) {
      const isWin = snap.screen === "victory";
      return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <img class="modal-portrait" src="assets/sprites/vizier_portrait.png" alt="Imperial Vizier" />
            <div>
              <div class="modal-kicker">${isWin ? "Imperial Chronicle \u2022 Victory!" : "Imperial Chronicle \u2022 Hard Winter"}</div>
              <h2 class="modal-title">${isWin ? "Jewel of the Silk Road!" : "A Lesson from the Steppe"}</h2>
            </div>
          </div>
          <p class="modal-body">${snap.endReason}</p>
          <div class="stats-grid">
            <div class="stat-box"><div class="big">${snap.prestige}</div><div class="lbl">Civic Prestige</div></div>
            <div class="stat-box"><div class="big">${snap.stats.monumentsBuilt}</div><div class="lbl">Projects Completed</div></div>
            <div class="stat-box"><div class="big">${snap.stats.wintersSurvived}</div><div class="lbl">Winters Survived</div></div>
            <div class="stat-box"><div class="big">${snap.stats.caravansWelcomed}</div><div class="lbl">Caravans Welcomed</div></div>
          </div>
          <div class="real-world-box">
            <strong>Real-World Reflection: Budgeting, Stockpiling & Civic Planning</strong>
            Running Samarkand mirrors real-world city planning: balancing a <b>budget</b> means investing in steady income (like the Grand Bazaar and Tile Kilns), setting aside <b>emergency reserves</b> before harsh winters arrive, and supporting <b>education and culture</b> so the whole community thrives.
          </div>
          <button class="btn btn-gold" style="width:100%;" data-action="restart-game">
            Rule Samarkand Again
          </button>
        </div>
      </div>
    `;
    }
    bindEvents(snap) {
      this.root.querySelectorAll("[data-tip]").forEach((el) => {
        el.addEventListener("click", () => {
          const termId = el.dataset.tip;
          const term = GLOSSARY_TERMS.find((g) => g.id === termId);
          if (term) {
            this.audio.playSfx("click");
            this.showToast(`${term.term}: ${term.plainDefinition}`);
          }
        });
      });
      this.root.querySelectorAll("[data-drawer]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("click");
          const kind = el.dataset.drawer;
          if (this.drawer.kind === kind) {
            this.drawer = { kind: "none" };
          } else {
            this.drawer = { kind };
            if (kind === "scholars") {
              this.sim.triggerConceptPopup("scholar");
            }
          }
          this.render(this.sim.getSnapshot(), true);
        });
      });
      this.root.querySelectorAll("[data-open-plot]").forEach((el) => {
        el.addEventListener("click", () => {
          const pid = el.dataset.openPlot;
          this.openPlotDrawer(pid);
        });
      });
      this.root.querySelectorAll("[data-build]").forEach((el) => {
        el.addEventListener("click", () => {
          const pid = el.dataset.build;
          this.sim.buildOrUpgradePlot(pid);
        });
      });
      this.root.querySelectorAll("[data-debate]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.debate;
          this.sim.hostScholarDebate(id);
        });
      });
      this.root.querySelectorAll("[data-caravan-choice]").forEach((el) => {
        el.addEventListener("click", () => {
          const cid = el.dataset.caravanChoice;
          this.sim.resolveCaravanChoice(cid);
        });
      });
      const onAction = (act, fn) => {
        this.root.querySelector(`[data-action="${act}"]`)?.addEventListener("click", fn);
      };
      onAction("toggle-pause", () => this.sim.togglePause());
      onAction("next-season", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click");
        this.sim.advanceSeason();
      });
      onAction("toggle-mute", () => {
        this.audio.toggleMute();
        this.render(this.sim.getSnapshot(), true);
      });
      onAction("open-caravan", () => this.sim.openArrivedCaravan());
      onAction("tut-next", () => this.sim.advanceTutorialStep());
      onAction("tut-skip", () => this.sim.skipTutorial());
      onAction("close-drawer", () => {
        this.audio.playSfx("click");
        this.drawer = { kind: "none" };
        this.render(snap, true);
      });
      onAction("boost-kiln", () => this.sim.boostKilnGuild());
      onAction("bolster-pasture", () => this.sim.bolsterPastures(0));
      onAction("dismiss-popup", () => this.sim.dismissPopup());
      onAction("restart-game", () => {
        this.drawer = { kind: "none" };
        this.sim.startNewGame(true);
      });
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
    const audio = new AudioController();
    void audio.preload();
    const sim = new SamarkandSim();
    sim.on("sfx", (name) => {
      audio.playSfx(name);
    });
    const uiRoot = document.getElementById("ui-root");
    if (!uiRoot) {
      throw new Error("Missing #ui-root element");
    }
    const ui = new SamarkandUI(uiRoot, sim, audio);
    const mapScene = new MapScene();
    mapScene.bindExternal(sim, {
      onPlotClick: (plotId) => ui.openPlotDrawer(plotId),
      onPastureClick: () => ui.openPastureDrawer(),
      onCaravanClick: () => {
        audio.unlockAndStartBgm();
        sim.openArrivedCaravan();
      }
    });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#0F2447",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scene: [mapScene]
    };
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const syncHandleState = () => {
      const snap = sim.getSnapshot();
      const mappedScreen = snap.screen === "victory" || snap.screen === "gameover" ? "gameover" : snap.screen;
      return {
        screen: mappedScreen,
        score: snap.prestige,
        lives: snap.herdReserves,
        year: snap.year,
        season: snap.season,
        treasury: snap.treasury,
        tiles: snap.tiles,
        herdReserves: snap.herdReserves,
        prestige: snap.prestige,
        tutorialStep: snap.tutorialStep,
        player: { x: 1024, y: 512 }
      };
    };
    window.game = {
      get state() {
        return syncHandleState();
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
      advanceSeason() {
        sim.advanceSeason();
      },
      startNewGame() {
        sim.startNewGame(false);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVNrcEo0Ny9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQXVkaW9Db250cm9sbGVyLCB0eXBlIFNmeE5hbWUgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgU2FtYXJrYW5kU2ltIH0gZnJvbSAnLi9zaW0nO1xuaW1wb3J0IHsgU2FtYXJrYW5kVUkgfSBmcm9tICcuL3VpJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQ29udGludWUgd2l0aCBmYWxsYmFjayBmb250cyBpZiBicm93c2VyIHJlamVjdHNcbiAgICB9XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpb0NvbnRyb2xsZXIoKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3Qgc2ltID0gbmV3IFNhbWFya2FuZFNpbSgpO1xuICBzaW0ub24oJ3NmeCcsIChuYW1lOiBTZnhOYW1lKSA9PiB7XG4gICAgYXVkaW8ucGxheVNmeChuYW1lKTtcbiAgfSk7XG5cbiAgY29uc3QgdWlSb290ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLXJvb3QnKTtcbiAgaWYgKCF1aVJvb3QpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoJ01pc3NpbmcgI3VpLXJvb3QgZWxlbWVudCcpO1xuICB9XG4gIGNvbnN0IHVpID0gbmV3IFNhbWFya2FuZFVJKHVpUm9vdCwgc2ltLCBhdWRpbyk7XG5cbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcbiAgbWFwU2NlbmUuYmluZEV4dGVybmFsKHNpbSwge1xuICAgIG9uUGxvdENsaWNrOiAocGxvdElkKSA9PiB1aS5vcGVuUGxvdERyYXdlcihwbG90SWQpLFxuICAgIG9uUGFzdHVyZUNsaWNrOiAoKSA9PiB1aS5vcGVuUGFzdHVyZURyYXdlcigpLFxuICAgIG9uQ2FyYXZhbkNsaWNrOiAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLm9wZW5BcnJpdmVkQ2FyYXZhbigpO1xuICAgIH0sXG4gIH0pO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwRjI0NDcnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBwaGFzZXJHYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgaW5zcGVjdGlvblxuICBjb25zdCBzeW5jSGFuZGxlU3RhdGUgPSAoKSA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IG1hcHBlZFNjcmVlbiA9XG4gICAgICBzbmFwLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInID8gJ2dhbWVvdmVyJyA6IHNuYXAuc2NyZWVuO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IG1hcHBlZFNjcmVlbixcbiAgICAgIHNjb3JlOiBzbmFwLnByZXN0aWdlLFxuICAgICAgbGl2ZXM6IHNuYXAuaGVyZFJlc2VydmVzLFxuICAgICAgeWVhcjogc25hcC55ZWFyLFxuICAgICAgc2Vhc29uOiBzbmFwLnNlYXNvbixcbiAgICAgIHRyZWFzdXJ5OiBzbmFwLnRyZWFzdXJ5LFxuICAgICAgdGlsZXM6IHNuYXAudGlsZXMsXG4gICAgICBoZXJkUmVzZXJ2ZXM6IHNuYXAuaGVyZFJlc2VydmVzLFxuICAgICAgcHJlc3RpZ2U6IHNuYXAucHJlc3RpZ2UsXG4gICAgICB0dXRvcmlhbFN0ZXA6IHNuYXAudHV0b3JpYWxTdGVwLFxuICAgICAgcGxheWVyOiB7IHg6IDEwMjQsIHk6IDUxMiB9LFxuICAgIH07XG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHN5bmNIYW5kbGVTdGF0ZSgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMSkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBhZHZhbmNlU2Vhc29uKCkge1xuICAgICAgc2ltLmFkdmFuY2VTZWFzb24oKTtcbiAgICB9LFxuICAgIHN0YXJ0TmV3R2FtZSgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhOYW1lID0gJ2NsaWNrJyB8ICd0aWxlX3BsYWNlJyB8ICdjYXJhdmFuJyB8ICdibGl6emFyZCcgfCAnbWlsZXN0b25lJyB8ICdoZXJkJztcblxuZXhwb3J0IGNsYXNzIEF1ZGlvQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnc2FtYXJrYW5kX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9zYW1hcmthbmRfYmdtLm1wMycsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIHRpbGVfcGxhY2U6ICdhc3NldHMvYXVkaW8vc2Z4X3RpbGVfcGxhY2Uud2F2JyxcbiAgICAgIGNhcmF2YW46ICdhc3NldHMvYXVkaW8vc2Z4X2NhcmF2YW4ud2F2JyxcbiAgICAgIGJsaXp6YXJkOiAnYXNzZXRzL2F1ZGlvL3NmeF9ibGl6emFyZC53YXYnLFxuICAgICAgbWlsZXN0b25lOiAnYXNzZXRzL2F1ZGlvL3NmeF9taWxlc3RvbmUud2F2JyxcbiAgICAgIGhlcmQ6ICdhc3NldHMvYXVkaW8vc2Z4X2hlcmQud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngobmFtZTogU2Z4TmFtZSwgdm9sdW1lID0gMC43KTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KG5hbWUsIHsgdm9sdW1lLCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFBBU1RVUkVfU0lURVMsIFBMT1RfREVGSU5JVElPTlMgfSBmcm9tICcuLi9kYXRhJztcbmltcG9ydCB0eXBlIHsgRmxvYXRUZXh0RXZlbnQsIFNhbWFya2FuZFNpbSB9IGZyb20gJy4uL3NpbSc7XG5pbXBvcnQgdHlwZSB7IFBsb3RJZCwgU2Vhc29uLCBTaW1TdGF0ZVNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBNQVBfVyA9IDIwNDg7XG5jb25zdCBNQVBfSCA9IDEwMjQ7XG5cbmludGVyZmFjZSBQbG90VmlzdWFsIHtcbiAgaWQ6IFBsb3RJZDtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwYWQ6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHVsc2VSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbGFiZWxCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbGFiZWxUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3RhdHVzVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGxhc3RMZXZlbDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUGFzdHVyZVZpc3VhbCB7XG4gIGluZGV4OiBudW1iZXI7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHVsc2VSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgYmFkZ2VUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuaW50ZXJmYWNlIFdlYXRoZXJQYXJ0aWNsZSB7XG4gIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbn1cblxuY29uc3QgQ0FSQVZBTl9ST1VURVM6IFJlY29yZDwnd2VzdCcgfCAnZWFzdCcgfCAnc291dGgnLCBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0+PiA9IHtcbiAgd2VzdDogW1xuICAgIHsgeDogOTAsIHk6IDQ0NSB9LFxuICAgIHsgeDogMzUwLCB5OiA0NzUgfSxcbiAgICB7IHg6IDU0NSwgeTogNTA1IH0sXG4gICAgeyB4OiA2NDUsIHk6IDUxMCB9LFxuICBdLFxuICBlYXN0OiBbXG4gICAgeyB4OiAxOTYwLCB5OiA2MTUgfSxcbiAgICB7IHg6IDE3NTUsIHk6IDU1NSB9LFxuICAgIHsgeDogMTU2NSwgeTogNTIyIH0sXG4gICAgeyB4OiAxNDE1LCB5OiA1MTUgfSxcbiAgXSxcbiAgc291dGg6IFtcbiAgICB7IHg6IDk4NSwgeTogOTUwIH0sXG4gICAgeyB4OiAxMDIwLCB5OiA4NjAgfSxcbiAgICB7IHg6IDEwMjQsIHk6IDc5NSB9LFxuICBdLFxufTtcblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBTYW1hcmthbmRTaW07XG4gIHByaXZhdGUgb25QbG90Q2xpY2shOiAocGxvdElkOiBQbG90SWQpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25QYXN0dXJlQ2xpY2shOiAoc2l0ZUluZGV4OiBudW1iZXIpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25DYXJhdmFuQ2xpY2shOiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgcGxvdFZpc3VhbHMgPSBuZXcgTWFwPFBsb3RJZCwgUGxvdFZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBwYXN0dXJlVmlzdWFsczogUGFzdHVyZVZpc3VhbFtdID0gW107XG4gIHByaXZhdGUgY2FyYXZhbkNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgY2FyYXZhblNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBjYXJhdmFuQmFkZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBjYXJhdmFuQmFkZ2VCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG5cbiAgcHJpdmF0ZSBzZWFzb25UaW50ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSB3ZWF0aGVyUGFydGljbGVzOiBXZWF0aGVyUGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIGN1cnJlbnRTZWFzb246IFNlYXNvbiA9ICdTcHJpbmcnO1xuXG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdNb3ZlZCA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdTdGFydFggPSAwO1xuICBwcml2YXRlIGRyYWdTdGFydFkgPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0WCA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRZID0gMDtcblxuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG4gIHByaXZhdGUgc3RhdGVMaXN0ZW5lcj86IChzbmFwOiBTaW1TdGF0ZVNuYXBzaG90KSA9PiB2b2lkO1xuICBwcml2YXRlIGZsb2F0TGlzdGVuZXI/OiAoZXY6IEZsb2F0VGV4dEV2ZW50KSA9PiB2b2lkO1xuICBwcml2YXRlIHB1bHNlVGltZSA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZEV4dGVybmFsKFxuICAgIHNpbTogU2FtYXJrYW5kU2ltLFxuICAgIGhhbmRsZXJzOiB7XG4gICAgICBvblBsb3RDbGljazogKHBsb3RJZDogUGxvdElkKSA9PiB2b2lkO1xuICAgICAgb25QYXN0dXJlQ2xpY2s6IChzaXRlSW5kZXg6IG51bWJlcikgPT4gdm9pZDtcbiAgICAgIG9uQ2FyYXZhbkNsaWNrOiAoKSA9PiB2b2lkO1xuICAgIH1cbiAgKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5vblBsb3RDbGljayA9IGhhbmRsZXJzLm9uUGxvdENsaWNrO1xuICAgIHRoaXMub25QYXN0dXJlQ2xpY2sgPSBoYW5kbGVycy5vblBhc3R1cmVDbGljaztcbiAgICB0aGlzLm9uQ2FyYXZhbkNsaWNrID0gaGFuZGxlcnMub25DYXJhdmFuQ2xpY2s7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NhbWFya2FuZF9tYXAnLCAnYXNzZXRzL2JhY2tncm91bmRzL3NhbWFya2FuZF9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYWRyYXNhJywgJ2Fzc2V0cy9zcHJpdGVzL21hZHJhc2EucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYXphYXInLCAnYXNzZXRzL3Nwcml0ZXMvYmF6YWFyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgna2lsbicsICdhc3NldHMvc3ByaXRlcy9raWxuLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnb2JzZXJ2YXRvcnknLCAnYXNzZXRzL3Nwcml0ZXMvb2JzZXJ2YXRvcnkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYXJhdmFuJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcmF2YW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdoZXJkJywgJ2Fzc2V0cy9zcHJpdGVzL2hlcmQucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMucGxvdFZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLnBhc3R1cmVWaXN1YWxzID0gW107XG4gICAgdGhpcy53ZWF0aGVyUGFydGljbGVzID0gW107XG4gICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmRyYWdTdGFydFggPSAwO1xuICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IDA7XG4gICAgdGhpcy5jYW1TdGFydFggPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRZID0gMDtcbiAgICB0aGlzLnB1bHNlVGltZSA9IDA7XG5cbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjYW0uc2V0Qm91bmRzKDAsIDAsIE1BUF9XLCBNQVBfSCk7XG4gICAgY2FtLmNlbnRlck9uKE1BUF9XIC8gMiwgTUFQX0ggLyAyICsgMjApO1xuXG4gICAgLy8gQmFja2dyb3VuZCBTYW1hcmthbmQgJiBUcmFuc294aWFuYSBtYXBcbiAgICB0aGlzLmFkZC5pbWFnZShNQVBfVyAvIDIsIE1BUF9IIC8gMiwgJ3NhbWFya2FuZF9tYXAnKS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1YnRsZSBzZWFzb25hbCBhdG1vc3BoZXJlIHRpbnQgb3ZlciB0aGUgbWFwXG4gICAgdGhpcy5zZWFzb25UaW50ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoTUFQX1cgLyAyLCBNQVBfSCAvIDIsIE1BUF9XLCBNQVBfSCwgMHgwZjI0NDcsIDApXG4gICAgICAuc2V0RGVwdGgoMTgpO1xuXG4gICAgLy8gQnVpbGQgaW50ZXJhY3RpdmUgbW9udW1lbnQgcGxvdHNcbiAgICAoT2JqZWN0LmtleXMoUExPVF9ERUZJTklUSU9OUykgYXMgUGxvdElkW10pLmZvckVhY2goKGlkKSA9PiB7XG4gICAgICB0aGlzLmNyZWF0ZVBsb3RWaXN1YWwoaWQpO1xuICAgIH0pO1xuXG4gICAgLy8gQnVpbGQgVHJhbnNveGlhbmEgc3RlcHBlIHBhc3R1cmUgY2FtcHNcbiAgICBQQVNUVVJFX1NJVEVTLmZvckVhY2goKHNpdGUsIGlkeCkgPT4ge1xuICAgICAgdGhpcy5jcmVhdGVQYXN0dXJlVmlzdWFsKGlkeCwgc2l0ZS5tYXBYLCBzaXRlLm1hcFksIHNpdGUubmFtZSk7XG4gICAgfSk7XG5cbiAgICAvLyBCdWlsZCBTaWxrIFJvYWQgY2FyYXZhbiB0b2tlblxuICAgIHRoaXMuY3JlYXRlQ2FyYXZhblZpc3VhbCgpO1xuXG4gICAgLy8gQnVpbGQgcG9vbGVkIHNlYXNvbmFsIHdlYXRoZXIgcGFydGljbGVzXG4gICAgdGhpcy5jcmVhdGVXZWF0aGVyUG9vbCgpO1xuXG4gICAgLy8gQ2FtZXJhIGRyYWctcGFubmluZyBmb3IgbmFycm93L3BvcnRyYWl0IHZpZXdwb3J0c1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IHBvaW50ZXIueTtcbiAgICAgIHRoaXMuY2FtU3RhcnRYID0gY2FtLnNjcm9sbFg7XG4gICAgICB0aGlzLmNhbVN0YXJ0WSA9IGNhbS5zY3JvbGxZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8ICFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICBjb25zdCBkeSA9IHBvaW50ZXIueSAtIHRoaXMuZHJhZ1N0YXJ0WTtcbiAgICAgIGlmIChNYXRoLmh5cG90KGR4LCBkeSkgPiAxMCkge1xuICAgICAgICB0aGlzLmRyYWdNb3ZlZCA9IHRydWU7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5kcmFnTW92ZWQpIHtcbiAgICAgICAgY2FtLnNjcm9sbFggPSB0aGlzLmNhbVN0YXJ0WCAtIGR4IC8gY2FtLnpvb207XG4gICAgICAgIGNhbS5zY3JvbGxZID0gdGhpcy5jYW1TdGFydFkgLSBkeSAvIGNhbS56b29tO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICAvLyBMYXlvdXQgJiByZXNpemUgaGFuZGxpbmdcbiAgICB0aGlzLmFwcGx5UmVzcG9uc2l2ZUNhbWVyYSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmFwcGx5UmVzcG9uc2l2ZUNhbWVyYShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICAvLyBTdWJzY3JpYmUgdG8gc2ltdWxhdGlvbiBzdGF0ZVxuICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgdGhpcy5zdGF0ZUxpc3RlbmVyID0gKHNuYXA6IFNpbVN0YXRlU25hcHNob3QpID0+IHRoaXMuc3luY0Zyb21TdGF0ZShzbmFwKTtcbiAgICAgIHRoaXMuZmxvYXRMaXN0ZW5lciA9IChldjogRmxvYXRUZXh0RXZlbnQpID0+IHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoZXYpO1xuICAgICAgdGhpcy5zaW0ub24oJ3N0YXRlJywgdGhpcy5zdGF0ZUxpc3RlbmVyKTtcbiAgICAgIHRoaXMuc2ltLm9uKCdmbG9hdFRleHQnLCB0aGlzLmZsb2F0TGlzdGVuZXIpO1xuICAgICAgdGhpcy5zeW5jRnJvbVN0YXRlKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICAgIH1cblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNpbSAmJiB0aGlzLnN0YXRlTGlzdGVuZXIpIHtcbiAgICAgICAgdGhpcy5zaW0ub2ZmKCdzdGF0ZScsIHRoaXMuc3RhdGVMaXN0ZW5lcik7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zaW0gJiYgdGhpcy5mbG9hdExpc3RlbmVyKSB7XG4gICAgICAgIHRoaXMuc2ltLm9mZignZmxvYXRUZXh0JywgdGhpcy5mbG9hdExpc3RlbmVyKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlSZXNwb25zaXZlQ2FtZXJhKHZpZXdXOiBudW1iZXIsIHZpZXdIOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGlmICh2aWV3VyA+PSB2aWV3SCkge1xuICAgICAgLy8gTGFuZHNjYXBlIC8gZGVza3RvcDogc2hvdyBmdWxsIFNhbWFya2FuZCBjaXR5IGFuZCBwYXN0dXJlcyBjbGVhbmx5XG4gICAgICBjb25zdCB6b29tID0gTWF0aC5tYXgodmlld1cgLyBNQVBfVywgdmlld0ggLyBNQVBfSCk7XG4gICAgICBjYW0uc2V0Wm9vbSh6b29tKTtcbiAgICAgIGNhbS5jZW50ZXJPbihNQVBfVyAvIDIsIE1BUF9IIC8gMiArIDEyKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gUG9ydHJhaXQgcGhvbmU6IHpvb20gaW50byB0aGUgY2VudHJhbCBjaXR5IGNvbWZvcnRhYmx5IGFuZCBhbGxvdyBzbW9vdGggZHJhZy1wYW5uaW5nXG4gICAgICBjb25zdCB6b29tID0gTWF0aC5tYXgoKHZpZXdIIC8gTUFQX0gpICogMC43Miwgdmlld1cgLyAxMzgwKTtcbiAgICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgICAgY2FtLmNlbnRlck9uKE1BUF9XIC8gMiwgTUFQX0ggLyAyICsgMjUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUGxvdFZpc3VhbChpZDogUGxvdElkKTogdm9pZCB7XG4gICAgY29uc3QgZGVmID0gUExPVF9ERUZJTklUSU9OU1tpZF07XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKGRlZi5tYXBYLCBkZWYubWFwWSkuc2V0RGVwdGgoMTApO1xuXG4gICAgY29uc3QgcHVsc2VSaW5nID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoMCwgOCwgNzIsIDB4ZjRkMDNmLCAwLjE2KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDQsIDB4ZjRkMDNmLCAwLjkpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICBjb25zdCBwYWQgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuZHJhd0VtcHR5UGFkKHBhZCk7XG5cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIC0xNCwgZGVmLnNwcml0ZUtleSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjU2KVxuICAgICAgLnNldFNjYWxlKDAuNTYpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgNTYsIDE3OCwgMzgsIDB4MGYyNDQ3LCAwLjkpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHhkNGFmMzcsIDAuOTUpO1xuXG4gICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDQ4LCBkZWYubmFtZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWxCb2xkLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGNvbG9yOiAnI0Y0RDAzRicsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIGNvbnN0IHN0YXR1c1RleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgNjUsICdUYXAgdG8gQnVpbGQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yOiAnIzQwRTBEMCcsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIGNvbnRhaW5lci5hZGQoW3B1bHNlUmluZywgcGFkLCBzcHJpdGUsIGxhYmVsQmcsIGxhYmVsVGV4dCwgc3RhdHVzVGV4dF0pO1xuICAgIGNvbnRhaW5lci5zZXRTaXplKDE2NCwgMTUwKTtcbiAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5kcmFnTW92ZWQpIHJldHVybjtcbiAgICAgIHRoaXMub25QbG90Q2xpY2s/LihpZCk7XG4gICAgfSk7XG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIGxhYmVsQmcuc2V0U3Ryb2tlU3R5bGUoMi41LCAweDQwZTBkMCwgMSk7XG4gICAgfSk7XG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgbGFiZWxCZy5zZXRTdHJva2VTdHlsZSgyLCAweGQ0YWYzNywgMC45NSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnBsb3RWaXN1YWxzLnNldChpZCwge1xuICAgICAgaWQsXG4gICAgICBjb250YWluZXIsXG4gICAgICBwYWQsXG4gICAgICBwdWxzZVJpbmcsXG4gICAgICBzcHJpdGUsXG4gICAgICBsYWJlbEJnLFxuICAgICAgbGFiZWxUZXh0LFxuICAgICAgc3RhdHVzVGV4dCxcbiAgICAgIGxhc3RMZXZlbDogMCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0VtcHR5UGFkKGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzKTogdm9pZCB7XG4gICAgZ2Z4LmNsZWFyKCk7XG4gICAgZ2Z4LmZpbGxTdHlsZSgweDFiM2I2ZiwgMC43OCk7XG4gICAgZ2Z4LmxpbmVTdHlsZSgzLCAweGQ0YWYzNywgMC45NSk7XG4gICAgZ2Z4LmZpbGxSb3VuZGVkUmVjdCgtNTgsIC0zMiwgMTE2LCA2OCwgMTIpO1xuICAgIGdmeC5zdHJva2VSb3VuZGVkUmVjdCgtNTgsIC0zMiwgMTE2LCA2OCwgMTIpO1xuICAgIGdmeC5saW5lU3R5bGUoMS41LCAweDQwZTBkMCwgMC43NSk7XG4gICAgZ2Z4LnN0cm9rZVJvdW5kZWRSZWN0KC01MCwgLTI0LCAxMDAsIDUyLCA4KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUGFzdHVyZVZpc3VhbChpbmRleDogbnVtYmVyLCB4OiBudW1iZXIsIHk6IG51bWJlciwgbmFtZTogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHgsIHkpLnNldERlcHRoKDExKTtcblxuICAgIGNvbnN0IHB1bHNlUmluZyA9IHRoaXMuYWRkXG4gICAgICAuY2lyY2xlKDAsIDYsIDgyLCAweDdhZTU4MiwgMC4xNilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSg0LCAweGY0ZDAzZiwgMC45NSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgLTgsICdoZXJkJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjU1KVxuICAgICAgLnNldFNjYWxlKDAuNjIpO1xuXG4gICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDYyLCAxNzQsIDM0LCAweDBmMjQ0NywgMC45KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4MmVjNGI2LCAwLjk1KTtcblxuICAgIGNvbnN0IGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCA2MiwgYCR7bmFtZS5zcGxpdCgnICcpWzBdfSBcdTIwMjIgSGVyZHNgLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnI0Y1RTZDOCcsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIGNvbnRhaW5lci5hZGQoW3B1bHNlUmluZywgc3ByaXRlLCBiYWRnZUJnLCBiYWRnZVRleHRdKTtcbiAgICBjb250YWluZXIuc2V0U2l6ZSgxNzAsIDE0NSk7XG4gICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIGNvbnRhaW5lci5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuZHJhZ01vdmVkKSByZXR1cm47XG4gICAgICB0aGlzLm9uUGFzdHVyZUNsaWNrPy4oaW5kZXgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5wYXN0dXJlVmlzdWFscy5wdXNoKHtcbiAgICAgIGluZGV4LFxuICAgICAgY29udGFpbmVyLFxuICAgICAgcHVsc2VSaW5nLFxuICAgICAgc3ByaXRlLFxuICAgICAgYmFkZ2VCZyxcbiAgICAgIGJhZGdlVGV4dCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQ2FyYXZhblZpc3VhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmNhcmF2YW5Db250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMjAwLCA0ODApLnNldERlcHRoKDE1KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLmNhcmF2YW5TcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY2FyYXZhbicpLnNldE9yaWdpbigwLjUsIDAuNjUpLnNldFNjYWxlKDAuNjIpO1xuXG4gICAgdGhpcy5jYXJhdmFuQmFkZ2VCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIC01NiwgMTUyLCAyOCwgMHgwZjI0NDcsIDAuOTQpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmNGQwM2YsIDEpO1xuXG4gICAgdGhpcy5jYXJhdmFuQmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTU2LCAnU2lsayBSb2FkIENhcmF2YW4nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTIuNXB4JyxcbiAgICAgICAgY29sb3I6ICcjRjREMDNGJyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgdGhpcy5jYXJhdmFuQ29udGFpbmVyLmFkZChbdGhpcy5jYXJhdmFuU3ByaXRlLCB0aGlzLmNhcmF2YW5CYWRnZUJnLCB0aGlzLmNhcmF2YW5CYWRnZV0pO1xuICAgIHRoaXMuY2FyYXZhbkNvbnRhaW5lci5zZXRTaXplKDE1NiwgMTEwKTtcbiAgICB0aGlzLmNhcmF2YW5Db250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMuY2FyYXZhbkNvbnRhaW5lci5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuZHJhZ01vdmVkKSByZXR1cm47XG4gICAgICB0aGlzLm9uQ2FyYXZhbkNsaWNrPy4oKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlV2VhdGhlclBvb2woKTogdm9pZCB7XG4gICAgY29uc3QgY291bnQgPSA0ODtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGdmeCA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCBNQVBfVyksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCBNQVBfSCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigyLCA1KSxcbiAgICAgICAgICAweGZmZmZmZixcbiAgICAgICAgICAwLjU1XG4gICAgICAgIClcbiAgICAgICAgLnNldERlcHRoKDE5KTtcbiAgICAgIHRoaXMud2VhdGhlclBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgZ2Z4LFxuICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDE4LCA0MiksXG4gICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMjAsIDQ4KSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG4gICAgdGhpcy5hcHBseVNlYXNvbkF0bW9zcGhlcmUoJ1NwcmluZycpO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseVNlYXNvbkF0bW9zcGhlcmUoc2Vhc29uOiBTZWFzb24pOiB2b2lkIHtcbiAgICB0aGlzLmN1cnJlbnRTZWFzb24gPSBzZWFzb247XG4gICAgaWYgKCF0aGlzLnNlYXNvblRpbnQpIHJldHVybjtcbiAgICBpZiAoc2Vhc29uID09PSAnU3ByaW5nJykge1xuICAgICAgdGhpcy5zZWFzb25UaW50LnNldEZpbGxTdHlsZSgweDJlYzRiNiwgMC4wNCk7XG4gICAgICB0aGlzLndlYXRoZXJQYXJ0aWNsZXMuZm9yRWFjaCgocCkgPT4ge1xuICAgICAgICBwLmdmeC5zZXRGaWxsU3R5bGUoMHhjOGZmZjQsIDAuNDUpO1xuICAgICAgICBwLnZ4ID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEwLCAyNik7XG4gICAgICAgIHAudnkgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMTIsIDI2KTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAoc2Vhc29uID09PSAnU3VtbWVyJykge1xuICAgICAgdGhpcy5zZWFzb25UaW50LnNldEZpbGxTdHlsZSgweGY0ZDAzZiwgMC4wNik7XG4gICAgICB0aGlzLndlYXRoZXJQYXJ0aWNsZXMuZm9yRWFjaCgocCkgPT4ge1xuICAgICAgICBwLmdmeC5zZXRGaWxsU3R5bGUoMHhmZmU5OTksIDAuNCk7XG4gICAgICAgIHAudnggPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTgsIDEyKTtcbiAgICAgICAgcC52eSA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMTIsIDEwKTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAoc2Vhc29uID09PSAnQXV0dW1uJykge1xuICAgICAgdGhpcy5zZWFzb25UaW50LnNldEZpbGxTdHlsZSgweGQ0N2EyYSwgMC4xKTtcbiAgICAgIHRoaXMud2VhdGhlclBhcnRpY2xlcy5mb3JFYWNoKChwKSA9PiB7XG4gICAgICAgIHAuZ2Z4LnNldEZpbGxTdHlsZSgweGYyYTY0OSwgMC42NSk7XG4gICAgICAgIHAudnggPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMjQsIDUyKTtcbiAgICAgICAgcC52eSA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigyMiwgNDYpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFdpbnRlciBCbGl6emFyZCFcbiAgICAgIHRoaXMuc2Vhc29uVGludC5zZXRGaWxsU3R5bGUoMHg1ZmE4ZDMsIDAuMjQpO1xuICAgICAgdGhpcy53ZWF0aGVyUGFydGljbGVzLmZvckVhY2goKHApID0+IHtcbiAgICAgICAgcC5nZnguc2V0RmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjg1KTtcbiAgICAgICAgcC52eCA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2Vlbig5NSwgMTY1KTtcbiAgICAgICAgcC52eSA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2Vlbig2NSwgMTI1KTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0Zyb21TdGF0ZShzbmFwOiBTaW1TdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKHNuYXAuc2Vhc29uICE9PSB0aGlzLmN1cnJlbnRTZWFzb24pIHtcbiAgICAgIHRoaXMuYXBwbHlTZWFzb25BdG1vc3BoZXJlKHNuYXAuc2Vhc29uKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgbW9udW1lbnQgcGxvdHNcbiAgICAoT2JqZWN0LmtleXMoc25hcC5wbG90cykgYXMgUGxvdElkW10pLmZvckVhY2goKHBpZCkgPT4ge1xuICAgICAgY29uc3QgcHYgPSB0aGlzLnBsb3RWaXN1YWxzLmdldChwaWQpO1xuICAgICAgaWYgKCFwdikgcmV0dXJuO1xuICAgICAgY29uc3QgcnQgPSBzbmFwLnBsb3RzW3BpZF07XG4gICAgICBjb25zdCBkZWYgPSBQTE9UX0RFRklOSVRJT05TW3BpZF07XG5cbiAgICAgIGlmIChydC5sZXZlbCA+IDApIHtcbiAgICAgICAgcHYucGFkLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICBwdi5zcHJpdGUuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgY29uc3QgdGFyZ2V0U2NhbGUgPSAwLjU2ICsgKHJ0LmxldmVsIC0gMSkgKiAwLjA2NTtcbiAgICAgICAgaWYgKHJ0LmxldmVsID4gcHYubGFzdExldmVsKSB7XG4gICAgICAgICAgcHYuc3ByaXRlLnNldFNjYWxlKHRhcmdldFNjYWxlICogMC42KTtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogcHYuc3ByaXRlLFxuICAgICAgICAgICAgc2NhbGU6IHRhcmdldFNjYWxlLFxuICAgICAgICAgICAgZHVyYXRpb246IDMyMCxcbiAgICAgICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHB2LnNwcml0ZS5zZXRTY2FsZSh0YXJnZXRTY2FsZSk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgc3RhcnMgPSAnXHUyNjA1Jy5yZXBlYXQocnQubGV2ZWwpO1xuICAgICAgICBjb25zdCBzcGVjID0gZGVmLmxldmVsc1tydC5sZXZlbCAtIDFdO1xuICAgICAgICBsZXQgeWllbGRTdHIgPSBgJHtzdGFyc31gO1xuICAgICAgICBpZiAoc3BlYy50aWxlc1BlclNlYXNvbiA+IDApIHtcbiAgICAgICAgICBjb25zdCB0ID0gKHNwZWMudGlsZXNQZXJTZWFzb24gKyBzbmFwLmJvbnVzZXMua2lsbkV4dHJhKSAqIChydC5ndWlsZEJvb3N0ZWQgPyAyIDogMSk7XG4gICAgICAgICAgeWllbGRTdHIgPSBgJHtzdGFyc30gKyR7dH0gVGlsZXMke3J0Lmd1aWxkQm9vc3RlZCA/ICcgKDJ4ISknIDogJyd9YDtcbiAgICAgICAgfSBlbHNlIGlmIChzcGVjLmdvbGRQZXJTZWFzb24gPiAwKSB7XG4gICAgICAgICAgeWllbGRTdHIgPSBgJHtzdGFyc30gKyR7c3BlYy5nb2xkUGVyU2Vhc29ufSBHb2xkYDtcbiAgICAgICAgfSBlbHNlIGlmIChzcGVjLnByZXN0aWdlUGVyU2Vhc29uID4gMCkge1xuICAgICAgICAgIHlpZWxkU3RyID0gYCR7c3RhcnN9ICske3NwZWMucHJlc3RpZ2VQZXJTZWFzb259IFByZXN0aWdlYDtcbiAgICAgICAgfVxuICAgICAgICBwdi5zdGF0dXNUZXh0LnNldFRleHQoeWllbGRTdHIpLnNldENvbG9yKCcjNDBFMEQwJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwdi5wYWQuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgcHYuc3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICBjb25zdCBjb3N0MCA9IGRlZi5sZXZlbHNbMF07XG4gICAgICAgIHB2LnN0YXR1c1RleHQuc2V0VGV4dChgQnVpbGQ6ICR7Y29zdDAuZ29sZENvc3R9ZyR7Y29zdDAudGlsZUNvc3QgPiAwID8gYCAke2Nvc3QwLnRpbGVDb3N0fXRgIDogJyd9YCkuc2V0Q29sb3IoJyNGNUU2QzgnKTtcbiAgICAgIH1cblxuICAgICAgcHYubGFzdExldmVsID0gcnQubGV2ZWw7XG4gICAgICBwdi5wdWxzZVJpbmcuc2V0VmlzaWJsZShzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNuYXAudHV0b3JpYWxTdGVwID09PSAxICYmIHBpZCA9PT0gJ2tpbG4nKTtcbiAgICB9KTtcblxuICAgIC8vIFVwZGF0ZSBzdGVwcGUgcGFzdHVyZSBjYW1wc1xuICAgIGNvbnN0IHNhZmUgPSBzbmFwLmhlcmRSZXNlcnZlcyA+PSBzbmFwLndpbnRlck5lZWQ7XG4gICAgdGhpcy5wYXN0dXJlVmlzdWFscy5mb3JFYWNoKChwKSA9PiB7XG4gICAgICBwLmJhZGdlVGV4dC5zZXRUZXh0KGBIZXJkOiAke3NuYXAuaGVyZFJlc2VydmVzfSAvICR7c25hcC53aW50ZXJOZWVkfWApO1xuICAgICAgcC5iYWRnZUJnLnNldFN0cm9rZVN0eWxlKDIsIHNhZmUgPyAweDM4Yjg4NiA6IDB4ZTA1YTQ3LCAwLjk1KTtcbiAgICAgIHAuYmFkZ2VUZXh0LnNldENvbG9yKHNhZmUgPyAnI0E5RkJENycgOiAnI0ZGQjhBQycpO1xuICAgICAgcC5wdWxzZVJpbmcuc2V0VmlzaWJsZShzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNuYXAudHV0b3JpYWxTdGVwID09PSAyKTtcbiAgICB9KTtcblxuICAgIC8vIFVwZGF0ZSBTaWxrIFJvYWQgY2FyYXZhblxuICAgIGlmIChzbmFwLmFjdGl2ZUNhcmF2YW4pIHtcbiAgICAgIHRoaXMuY2FyYXZhbkNvbnRhaW5lci5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgY29uc3QgcHRzID0gQ0FSQVZBTl9ST1VURVNbc25hcC5hY3RpdmVDYXJhdmFuLnJvdXRlXTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMuc2FtcGxlUG9seWxpbmUocHRzLCBzbmFwLmFjdGl2ZUNhcmF2YW4ucHJvZ3Jlc3MpO1xuICAgICAgdGhpcy5jYXJhdmFuQ29udGFpbmVyLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSk7XG4gICAgICB0aGlzLmNhcmF2YW5TcHJpdGUuc2V0RmxpcFgoc25hcC5hY3RpdmVDYXJhdmFuLnJvdXRlID09PSAnZWFzdCcpO1xuICAgICAgaWYgKHNuYXAuYWN0aXZlQ2FyYXZhbi5hcnJpdmVkKSB7XG4gICAgICAgIHRoaXMuY2FyYXZhbkJhZGdlLnNldFRleHQoJ0NhcmF2YW4gYXQgR2F0ZSEgVGFwJykuc2V0Q29sb3IoJyMwODFDMjQnKTtcbiAgICAgICAgdGhpcy5jYXJhdmFuQmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHhmNGQwM2YsIDAuOTYpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jYXJhdmFuQmFkZ2Uuc2V0VGV4dCgnU2lsayBSb2FkIENhcmF2YW4nKS5zZXRDb2xvcignI0Y0RDAzRicpO1xuICAgICAgICB0aGlzLmNhcmF2YW5CYWRnZUJnLnNldEZpbGxTdHlsZSgweDBmMjQ0NywgMC45Mik7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY2FyYXZhbkNvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNhbXBsZVBvbHlsaW5lKHB0czogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlciB9PiwgdDogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICBjb25zdCBjbGFtcGVkID0gUGhhc2VyLk1hdGguQ2xhbXAodCwgMCwgMSk7XG4gICAgY29uc3Qgc2VncyA9IHB0cy5sZW5ndGggLSAxO1xuICAgIGNvbnN0IHNjYWxlZCA9IGNsYW1wZWQgKiBzZWdzO1xuICAgIGNvbnN0IGlkeCA9IE1hdGgubWluKHNlZ3MgLSAxLCBNYXRoLmZsb29yKHNjYWxlZCkpO1xuICAgIGNvbnN0IGxvY2FsVCA9IHNjYWxlZCAtIGlkeDtcbiAgICBjb25zdCBhID0gcHRzW2lkeF07XG4gICAgY29uc3QgYiA9IHB0c1tpZHggKyAxXTtcbiAgICByZXR1cm4ge1xuICAgICAgeDogUGhhc2VyLk1hdGguTGluZWFyKGEueCwgYi54LCBsb2NhbFQpLFxuICAgICAgeTogUGhhc2VyLk1hdGguTGluZWFyKGEueSwgYi55LCBsb2NhbFQpLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KGV2OiBGbG9hdFRleHRFdmVudCk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChldi5tYXBYLCBldi5tYXBZLCBldi50ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbEJvbGQsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgY29sb3I6IGV2LmNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMEExNjJEJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMzApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IGV2Lm1hcFkgLSA1OCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDEzNTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSwgNTApIC8gMTAwMDtcbiAgICB0aGlzLnB1bHNlVGltZSArPSBkdDtcblxuICAgIC8vIFN0ZXAgc2ltdWxhdGlvblxuICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgdGhpcy5zaW0uc3RlcChkdCk7XG4gICAgfVxuXG4gICAgLy8gUHVsc2UgdHV0b3JpYWwgcmluZ3MgJiBzdWJ0bGUgY2FyYXZhbiB3YWxrIGJvYlxuICAgIGNvbnN0IHB1bHNlU2NhbGUgPSAxICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiA0LjUpICogMC4xO1xuICAgIHRoaXMucGxvdFZpc3VhbHMuZm9yRWFjaCgocHYpID0+IHtcbiAgICAgIGlmIChwdi5wdWxzZVJpbmcudmlzaWJsZSkgcHYucHVsc2VSaW5nLnNldFNjYWxlKHB1bHNlU2NhbGUpO1xuICAgIH0pO1xuICAgIHRoaXMucGFzdHVyZVZpc3VhbHMuZm9yRWFjaCgocCkgPT4ge1xuICAgICAgaWYgKHAucHVsc2VSaW5nLnZpc2libGUpIHAucHVsc2VSaW5nLnNldFNjYWxlKHB1bHNlU2NhbGUpO1xuICAgICAgcC5zcHJpdGUueSA9IC04ICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAyLjEgKyBwLmluZGV4KSAqIDIuMjtcbiAgICB9KTtcbiAgICBpZiAodGhpcy5jYXJhdmFuQ29udGFpbmVyLnZpc2libGUpIHtcbiAgICAgIHRoaXMuY2FyYXZhblNwcml0ZS55ID0gTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiA2LjUpICogMztcbiAgICB9XG5cbiAgICAvLyBBbmltYXRlIHNlYXNvbmFsIHdlYXRoZXIgcGFydGljbGVzXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMud2VhdGhlclBhcnRpY2xlcykge1xuICAgICAgcC5nZngueCArPSAocC52eCArIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogMiArIHAucGhhc2UpICogMTQpICogZHQ7XG4gICAgICBwLmdmeC55ICs9IHAudnkgKiBkdDtcbiAgICAgIGlmIChwLmdmeC54ID4gTUFQX1cgKyAxMCkgcC5nZngueCA9IC0xMDtcbiAgICAgIGlmIChwLmdmeC54IDwgLTEwKSBwLmdmeC54ID0gTUFQX1cgKyAxMDtcbiAgICAgIGlmIChwLmdmeC55ID4gTUFQX0ggKyAxMCkgcC5nZngueSA9IC0xMDtcbiAgICAgIGlmIChwLmdmeC55IDwgLTEwKSBwLmdmeC55ID0gTUFQX0ggKyAxMDtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7XG4gIENhcmF2YW5PZmZlcixcbiAgQ29uY2VwdElkLFxuICBDb25jZXB0UG9wdXAsXG4gIERlYmF0ZVRvcGljLFxuICBHbG9zc2FyeVRlcm0sXG4gIFBsb3REZWZpbml0aW9uLFxuICBQbG90SWQsXG4gIFNlYXNvbixcbiAgVHV0b3JpYWxTdGVwLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFNFQVNPTlM6IFNlYXNvbltdID0gWydTcHJpbmcnLCAnU3VtbWVyJywgJ0F1dHVtbicsICdXaW50ZXInXTtcblxuZXhwb3J0IGNvbnN0IFBSRVNUSUdFX0dPQUwgPSAxMDA7XG5leHBvcnQgY29uc3QgU0VBU09OX0RVUkFUSU9OX1NFQ09ORFMgPSAyMjtcblxuZXhwb3J0IGNvbnN0IFBMT1RfREVGSU5JVElPTlM6IFJlY29yZDxQbG90SWQsIFBsb3REZWZpbml0aW9uPiA9IHtcbiAga2lsbjoge1xuICAgIGlkOiAna2lsbicsXG4gICAgbmFtZTogJ1RpbGUgS2lsbiBXb3Jrc2hvcCcsXG4gICAgc3VidGl0bGU6ICdNYXN0ZXIgR2xhemVycyBHdWlsZCcsXG4gICAgc3ByaXRlS2V5OiAna2lsbicsXG4gICAgbWFwWDogMTAyNCxcbiAgICBtYXBZOiA2OTAsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnQXJ0aXNhbiBicmljayBraWxucyB3aGVyZSBtYXN0ZXIgcG90dGVycyBmaXJlIFNhbWFya2FuZFx1MjAxOXMgZmFtb3VzIHR1cnF1b2lzZSBhbmQgbGFwaXMgZ2xhemVkIHRpbGVzLicsXG4gICAgcmVhbFdvcmxkTm90ZTpcbiAgICAgICdKdXN0IGxpa2UgYSBsb2NhbCBmYWN0b3J5IG9yIHN1cHBseSBjaGFpbiB0b2RheSwgbWFraW5nIHlvdXIgb3duIG1hdGVyaWFscyBsb3dlcnMgY29zdHMgZm9yIGJpZyBjaXR5IHByb2plY3RzLicsXG4gICAgbGV2ZWxzOiBbXG4gICAgICB7XG4gICAgICAgIGxldmVsOiAxLFxuICAgICAgICB0aXRsZTogJ0NsYXkgJiBUdXJxdW9pc2UgS2lsbicsXG4gICAgICAgIGdvbGRDb3N0OiAzMCxcbiAgICAgICAgdGlsZUNvc3Q6IDAsXG4gICAgICAgIHByZXN0aWdlR2FpbjogOCxcbiAgICAgICAgZ29sZFBlclNlYXNvbjogMCxcbiAgICAgICAgdGlsZXNQZXJTZWFzb246IDYsXG4gICAgICAgIHByZXN0aWdlUGVyU2Vhc29uOiAwLFxuICAgICAgICBzdW1tYXJ5OiAnUHJvZHVjZXMgKzYgVHVycXVvaXNlIFRpbGVzIGV2ZXJ5IHNlYXNvbi4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGV2ZWw6IDIsXG4gICAgICAgIHRpdGxlOiAnSW1wZXJpYWwgR2xhemUgR3VpbGQnLFxuICAgICAgICBnb2xkQ29zdDogNTUsXG4gICAgICAgIHRpbGVDb3N0OiA2LFxuICAgICAgICBwcmVzdGlnZUdhaW46IDE0LFxuICAgICAgICBnb2xkUGVyU2Vhc29uOiAwLFxuICAgICAgICB0aWxlc1BlclNlYXNvbjogMTIsXG4gICAgICAgIHByZXN0aWdlUGVyU2Vhc29uOiAyLFxuICAgICAgICBzdW1tYXJ5OiAnUHJvZHVjZXMgKzEyIFR1cnF1b2lzZSBUaWxlcyBhbmQgKzIgUHJlc3RpZ2UgZWFjaCBzZWFzb24uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxldmVsOiAzLFxuICAgICAgICB0aXRsZTogJ0dyYW5kIENlcmFtaWMgUXVhcnRlcicsXG4gICAgICAgIGdvbGRDb3N0OiA4NSxcbiAgICAgICAgdGlsZUNvc3Q6IDEyLFxuICAgICAgICBwcmVzdGlnZUdhaW46IDIyLFxuICAgICAgICBnb2xkUGVyU2Vhc29uOiA1LFxuICAgICAgICB0aWxlc1BlclNlYXNvbjogMTgsXG4gICAgICAgIHByZXN0aWdlUGVyU2Vhc29uOiA0LFxuICAgICAgICBzdW1tYXJ5OiAnUHJvZHVjZXMgKzE4IFRpbGVzLCArNSBHb2xkLCBhbmQgKzQgUHJlc3RpZ2UgZWFjaCBzZWFzb24uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAgYmF6YWFyOiB7XG4gICAgaWQ6ICdiYXphYXInLFxuICAgIG5hbWU6ICdHcmFuZCBCYXphYXInLFxuICAgIHN1YnRpdGxlOiAnU2lsayBSb2FkIE1hcmtldCcsXG4gICAgc3ByaXRlS2V5OiAnYmF6YWFyJyxcbiAgICBtYXBYOiA4ODAsXG4gICAgbWFwWTogNTEyLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0EgZG9tZWQgbWFya2V0cGxhY2Ugd2hlcmUgbWVyY2hhbnRzIHRyYWRlIHNpbGssIHNwaWNlcywgYW5kIHBhcGVyLCBmaWxsaW5nIHRoZSBjaXR5IFRyZWFzdXJ5IHdpdGggdGF4ZXMuJyxcbiAgICByZWFsV29ybGROb3RlOlxuICAgICAgJ0xpa2UgYSB0aHJpdmluZyBkb3dudG93biBtYXJrZXQsIGEgYnVzeSBiYXphYXIgY3JlYXRlcyBzdGVhZHkgdGF4IHJldmVudWUgdG8gcGF5IGZvciBzY2hvb2xzIGFuZCBlbWVyZ2VuY3kgcmVzZXJ2ZXMuJyxcbiAgICBsZXZlbHM6IFtcbiAgICAgIHtcbiAgICAgICAgbGV2ZWw6IDEsXG4gICAgICAgIHRpdGxlOiAnQ292ZXJlZCBTcGljZSBNYXJrZXQnLFxuICAgICAgICBnb2xkQ29zdDogMzUsXG4gICAgICAgIHRpbGVDb3N0OiA0LFxuICAgICAgICBwcmVzdGlnZUdhaW46IDgsXG4gICAgICAgIGdvbGRQZXJTZWFzb246IDIyLFxuICAgICAgICB0aWxlc1BlclNlYXNvbjogMCxcbiAgICAgICAgcHJlc3RpZ2VQZXJTZWFzb246IDEsXG4gICAgICAgIHN1bW1hcnk6ICdFYXJucyArMjIgR29sZCBEaW5hcnMgYW5kICsxIFByZXN0aWdlIGV2ZXJ5IHNlYXNvbi4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGV2ZWw6IDIsXG4gICAgICAgIHRpdGxlOiAnU2lsayBSb2FkIEV4Y2hhbmdlJyxcbiAgICAgICAgZ29sZENvc3Q6IDY1LFxuICAgICAgICB0aWxlQ29zdDogMTAsXG4gICAgICAgIHByZXN0aWdlR2FpbjogMTUsXG4gICAgICAgIGdvbGRQZXJTZWFzb246IDQwLFxuICAgICAgICB0aWxlc1BlclNlYXNvbjogMCxcbiAgICAgICAgcHJlc3RpZ2VQZXJTZWFzb246IDMsXG4gICAgICAgIHN1bW1hcnk6ICdFYXJucyArNDAgR29sZCBEaW5hcnMgYW5kICszIFByZXN0aWdlIGV2ZXJ5IHNlYXNvbi4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGV2ZWw6IDMsXG4gICAgICAgIHRpdGxlOiAnSW1wZXJpYWwgQ2FyYXZhbnNlcmFpIERvbWUnLFxuICAgICAgICBnb2xkQ29zdDogOTUsXG4gICAgICAgIHRpbGVDb3N0OiAxNixcbiAgICAgICAgcHJlc3RpZ2VHYWluOiAyNCxcbiAgICAgICAgZ29sZFBlclNlYXNvbjogNjAsXG4gICAgICAgIHRpbGVzUGVyU2Vhc29uOiAwLFxuICAgICAgICBwcmVzdGlnZVBlclNlYXNvbjogNSxcbiAgICAgICAgc3VtbWFyeTogJ0Vhcm5zICs2MCBHb2xkIERpbmFycyBhbmQgKzUgUHJlc3RpZ2UgZXZlcnkgc2Vhc29uLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIG1hZHJhc2E6IHtcbiAgICBpZDogJ21hZHJhc2EnLFxuICAgIG5hbWU6ICdUdXJxdW9pc2UgTWFkcmFzYScsXG4gICAgc3VidGl0bGU6ICdBY2FkZW15IG9mIFNjaG9sYXJzJyxcbiAgICBzcHJpdGVLZXk6ICdtYWRyYXNhJyxcbiAgICBtYXBYOiAxMTY1LFxuICAgIG1hcFk6IDUxMixcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdBIHRpbGUtZG9tZWQgc2Nob29sIGFuZCBsaWJyYXJ5IHdoZXJlIG1hdGhlbWF0aWNpYW5zLCBkb2N0b3JzLCBhbmQgcG9ldHMgZ2F0aGVyIGZyb20gYWNyb3NzIEFzaWEuJyxcbiAgICByZWFsV29ybGROb3RlOlxuICAgICAgJ0ludmVzdGluZyBpbiBzY2hvb2xzIGFuZCBsaWJyYXJpZXMgcmFpc2VzIGEgY29tbXVuaXR5XHUyMDE5cyByZXB1dGF0aW9uIGFuZCBjcmVhdGVzIG5ldyBpZGVhcyB0aGF0IGhlbHAgZXZlcnlvbmUuJyxcbiAgICBsZXZlbHM6IFtcbiAgICAgIHtcbiAgICAgICAgbGV2ZWw6IDEsXG4gICAgICAgIHRpdGxlOiAnQ291cnR5YXJkIFNjaG9vbCcsXG4gICAgICAgIGdvbGRDb3N0OiA0MCxcbiAgICAgICAgdGlsZUNvc3Q6IDgsXG4gICAgICAgIHByZXN0aWdlR2FpbjogMTQsXG4gICAgICAgIGdvbGRQZXJTZWFzb246IDAsXG4gICAgICAgIHRpbGVzUGVyU2Vhc29uOiAwLFxuICAgICAgICBwcmVzdGlnZVBlclNlYXNvbjogNSxcbiAgICAgICAgc3VtbWFyeTogJ0Vhcm5zICs1IENpdmljIFByZXN0aWdlIGV2ZXJ5IHNlYXNvbiBhbmQgYm9vc3RzIFNjaG9sYXIgRGViYXRlcy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGV2ZWw6IDIsXG4gICAgICAgIHRpdGxlOiAnVHVycXVvaXNlIERvbWUgQWNhZGVteScsXG4gICAgICAgIGdvbGRDb3N0OiA3MCxcbiAgICAgICAgdGlsZUNvc3Q6IDE0LFxuICAgICAgICBwcmVzdGlnZUdhaW46IDIyLFxuICAgICAgICBnb2xkUGVyU2Vhc29uOiAwLFxuICAgICAgICB0aWxlc1BlclNlYXNvbjogMCxcbiAgICAgICAgcHJlc3RpZ2VQZXJTZWFzb246IDksXG4gICAgICAgIHN1bW1hcnk6ICdFYXJucyArOSBDaXZpYyBQcmVzdGlnZSBldmVyeSBzZWFzb24uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxldmVsOiAzLFxuICAgICAgICB0aXRsZTogJ0dyZWF0IFJlZ2lzdGFuIENvbGxlZ2UnLFxuICAgICAgICBnb2xkQ29zdDogMTA1LFxuICAgICAgICB0aWxlQ29zdDogMjIsXG4gICAgICAgIHByZXN0aWdlR2FpbjogMzIsXG4gICAgICAgIGdvbGRQZXJTZWFzb246IDEwLFxuICAgICAgICB0aWxlc1BlclNlYXNvbjogMCxcbiAgICAgICAgcHJlc3RpZ2VQZXJTZWFzb246IDE0LFxuICAgICAgICBzdW1tYXJ5OiAnRWFybnMgKzE0IFByZXN0aWdlIGFuZCArMTAgR29sZCBmcm9tIHZpc2l0aW5nIHNjaG9sYXJzLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIG9ic2VydmF0b3J5OiB7XG4gICAgaWQ6ICdvYnNlcnZhdG9yeScsXG4gICAgbmFtZTogJ1N0YXIgT2JzZXJ2YXRvcnknLFxuICAgIHN1YnRpdGxlOiAnQ2VsZXN0aWFsIFNhbmN0dWFyeScsXG4gICAgc3ByaXRlS2V5OiAnb2JzZXJ2YXRvcnknLFxuICAgIG1hcFg6IDEwMjQsXG4gICAgbWFwWTogMzYwLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0EgY2lyY3VsYXIgc3RvbmUgYW5kIGxhcGlzIHRvd2VyIHdpdGggYnJhc3MgYXN0cm9sYWJlcyB1c2VkIHRvIGNoYXJ0IHRoZSBzdGFycyBhbmQgcHJlZGljdCBzZWFzb25hbCB3ZWF0aGVyLicsXG4gICAgcmVhbFdvcmxkTm90ZTpcbiAgICAgICdKdXN0IGxpa2UgbW9kZXJuIHdlYXRoZXIgc2F0ZWxsaXRlcywgZWFybHkgYXN0cm9ub21lcnMgdHJhY2tlZCBzZWFzb25zIHNvIGZhcm1lcnMgYW5kIGhlcmRlcnMga25ldyB3aGVuIHdpbnRlciB3b3VsZCBhcnJpdmUuJyxcbiAgICBsZXZlbHM6IFtcbiAgICAgIHtcbiAgICAgICAgbGV2ZWw6IDEsXG4gICAgICAgIHRpdGxlOiAnQXN0cm9sYWJlIFRlcnJhY2UnLFxuICAgICAgICBnb2xkQ29zdDogNTAsXG4gICAgICAgIHRpbGVDb3N0OiAxMCxcbiAgICAgICAgcHJlc3RpZ2VHYWluOiAxNixcbiAgICAgICAgZ29sZFBlclNlYXNvbjogMCxcbiAgICAgICAgdGlsZXNQZXJTZWFzb246IDAsXG4gICAgICAgIHByZXN0aWdlUGVyU2Vhc29uOiA2LFxuICAgICAgICBzdW1tYXJ5OiAnRWFybnMgKzYgUHJlc3RpZ2UgcGVyIHNlYXNvbiBhbmQgcmVkdWNlcyBXaW50ZXIgQmxpenphcmQgaGVyZCBsb3NzIGJ5IDMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxldmVsOiAyLFxuICAgICAgICB0aXRsZTogJ0xhcGlzIFN0YXIgVG93ZXInLFxuICAgICAgICBnb2xkQ29zdDogODUsXG4gICAgICAgIHRpbGVDb3N0OiAxOCxcbiAgICAgICAgcHJlc3RpZ2VHYWluOiAyNixcbiAgICAgICAgZ29sZFBlclNlYXNvbjogMCxcbiAgICAgICAgdGlsZXNQZXJTZWFzb246IDAsXG4gICAgICAgIHByZXN0aWdlUGVyU2Vhc29uOiAxMSxcbiAgICAgICAgc3VtbWFyeTogJ0Vhcm5zICsxMSBQcmVzdGlnZSBwZXIgc2Vhc29uIGFuZCByZWR1Y2VzIFdpbnRlciBCbGl6emFyZCBoZXJkIGxvc3MgYnkgNi4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGV2ZWw6IDMsXG4gICAgICAgIHRpdGxlOiAnR3JhbmQgQ2VsZXN0aWFsIERvbWUnLFxuICAgICAgICBnb2xkQ29zdDogMTIwLFxuICAgICAgICB0aWxlQ29zdDogMjYsXG4gICAgICAgIHByZXN0aWdlR2FpbjogMzYsXG4gICAgICAgIGdvbGRQZXJTZWFzb246IDAsXG4gICAgICAgIHRpbGVzUGVyU2Vhc29uOiAwLFxuICAgICAgICBwcmVzdGlnZVBlclNlYXNvbjogMTYsXG4gICAgICAgIHN1bW1hcnk6ICdFYXJucyArMTYgUHJlc3RpZ2UgcGVyIHNlYXNvbiBhbmQgcmVkdWNlcyBXaW50ZXIgQmxpenphcmQgaGVyZCBsb3NzIGJ5IDkuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBQQVNUVVJFX1NJVEVTID0gW1xuICB7IGlkOiAnd2VzdF9wYXN0dXJlJywgbmFtZTogJ1phcmFmc2hhbiBXZXN0IE1lYWRvdycsIG1hcFg6IDMzNSwgbWFwWTogNjUwIH0sXG4gIHsgaWQ6ICdlYXN0X3Bhc3R1cmUnLCBuYW1lOiAnUml2ZXIgVmFsbGV5IFBhc3R1cmVzJywgbWFwWDogMTc0NSwgbWFwWTogMzk1IH0sXG5dIGFzIGNvbnN0O1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgc3RlcDogMCxcbiAgICB0aXRsZTogJ1dlbGNvbWUsIEltcGVyaWFsIFZpemllciEnLFxuICAgIGJvZHk6ICdJdCBpcyAxMzc4IGluIFNhbWFya2FuZC4gTG9vayBhdCB0aGUgdG9wIEltcGVyaWFsIExlZGdlcjogR29sZCBEaW5hcnMgKHlvdXIgYnVkZ2V0KSwgVHVycXVvaXNlIFRpbGVzIChmb3IgZG9tZXMpLCBIZXJkIFJlc2VydmVzICh3aW50ZXIgZm9vZCksIGFuZCBDaXZpYyBQcmVzdGlnZSAocmVhY2ggMTAwIHRvIHdpbiEpLicsXG4gICAgb2JqZWN0aXZlVGV4dDogJ0NsaWNrIFwiTmV4dCBTdGVwXCIgdG8gYmVnaW4geW91ciBmaXJzdCBtdW5pY2lwYWwgYnVkZ2V0IHByb2plY3QuJyxcbiAgICBoaWdobGlnaHRUYXJnZXQ6ICdodWQnLFxuICB9LFxuICB7XG4gICAgc3RlcDogMSxcbiAgICB0aXRsZTogJ0Z1bmQgYSBNdW5pY2lwYWwgVGlsZSBQcm9qZWN0JyxcbiAgICBib2R5OiAnR3JlYXQgbW9udW1lbnRzIG5lZWQgVHVycXVvaXNlIFRpbGVzISBUYXAgdGhlIGdsb3dpbmcgVGlsZSBLaWxuIFdvcmtzaG9wIHBsb3QgaW5zaWRlIFNhbWFya2FuZFx1MjAxOXMgc291dGhlcm4gY291cnR5YXJkIChvciBwcmVzcyBcIlByb2plY3RzXCIpIHRvIGJ1aWxkIGl0IHVuZGVyIHlvdXIgc3RhcnRpbmcgYnVkZ2V0LicsXG4gICAgb2JqZWN0aXZlVGV4dDogJ0J1aWxkIHRoZSBUaWxlIEtpbG4gV29ya3Nob3AgKDMwIEdvbGQgRGluYXJzKS4nLFxuICAgIGhpZ2hsaWdodFRhcmdldDogJ3Bsb3QnLFxuICB9LFxuICB7XG4gICAgc3RlcDogMixcbiAgICB0aXRsZTogJ1ByZXBhcmUgZm9yIHRoZSBXaW50ZXIgQmxpenphcmQnLFxuICAgIGJvZHk6ICdUcmFuc294aWFuYSB3aW50ZXJzIGJyaW5nIGZpZXJjZSBzbm93c3Rvcm1zIHRoYXQgdGVzdCB5b3VyIEhlcmQgUmVzZXJ2ZXMuIFRhcCBhIFN0ZXBwZSBQYXN0dXJlIGNhbXAgb3V0c2lkZSB0aGUgY2l0eSB3YWxscyAob3IgcHJlc3MgXCJQYXN0dXJlc1wiKSB0byBzdG9ja3BpbGUgd2ludGVyIHJlc2VydmVzIScsXG4gICAgb2JqZWN0aXZlVGV4dDogJ0JvbHN0ZXIgeW91ciBIZXJkIFJlc2VydmVzIGF0IGxlYXN0IG9uY2UuJyxcbiAgICBoaWdobGlnaHRUYXJnZXQ6ICdwYXN0dXJlJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9URVJNUzogR2xvc3NhcnlUZXJtW10gPSBbXG4gIHtcbiAgICBpZDogJ2J1ZGdldCcsXG4gICAgdGVybTogJ0J1ZGdldCcsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0EgcGxhbiBmb3IgaG93IHRvIHNwZW5kIGFuZCBzYXZlIHlvdXIgbW9uZXkgKEdvbGQgRGluYXJzKSBzbyB5b3UgY2FuIGFmZm9yZCBuZWVkcyBiZWZvcmUgd2FudHMuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogRmFtaWxpZXMgYW5kIGNpdHkgbWF5b3JzIG1ha2UgYnVkZ2V0cyB0byBwYXkgZm9yIGVzc2VudGlhbHMgbGlrZSBmb29kIGFuZCByb2FkcyBiZWZvcmUgbHV4dXJ5IHByb2plY3RzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RyaWJ1dGUnLFxuICAgIHRlcm06ICdUcmlidXRlJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnV2VhbHRoLCBnb29kcywgb3IgZ2lmdHMgcGFpZCBieSBtZXJjaGFudHMgb3IgbmVpZ2hib3JpbmcgcmVnaW9ucyB0byBzaG93IHJlc3BlY3QgYW5kIGtlZXAgdHJhZGUgcm91dGVzIHNhZmUuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogV29ya3Mgc2ltaWxhcmx5IHRvIGN1c3RvbXMgZHV0aWVzIG9yIGhpZ2h3YXkgdG9sbHMgdGhhdCBoZWxwIHBheSBmb3Igc2FmZSBicmlkZ2VzIGFuZCByb2Fkcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwYXRyb25hZ2UnLFxuICAgIHRlcm06ICdQYXRyb25hZ2UnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdGaW5hbmNpYWwgc3VwcG9ydCBnaXZlbiBieSBhIHJ1bGVyIG9yIGNpdHkgdG8gYXJ0aXN0cywgYnVpbGRlcnMsIGFuZCBzY2hvbGFycyBzbyB0aGV5IGNhbiBjcmVhdGUgZ3JlYXQgd29ya3MuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogVG9kYXksIG11c2V1bXMsIHNjaWVuY2UgZ3JhbnRzLCBhbmQgc2Nob29sIHNjaG9sYXJzaGlwcyBhcmUgbW9kZXJuIGZvcm1zIG9mIHBhdHJvbmFnZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwYXN0dXJlX3Jlc2VydmUnLFxuICAgIHRlcm06ICdQYXN0dXJlIFJlc2VydmUnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdFeHRyYSBoZXJkcywgaGF5LCBhbmQgc2hlbHRlcmVkIGdyYXppbmcgbGFuZCBzYXZlZCB1cCBkdXJpbmcgd2FybSBzZWFzb25zIHRvIGtlZXAgZXZlcnlvbmUgZmVkIGR1cmluZyB3aW50ZXIgYmxpenphcmRzLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdSZWFsLVdvcmxkIExpbms6IEp1c3QgbGlrZSBrZWVwaW5nIGFuIGVtZXJnZW5jeSBzYXZpbmdzIGZ1bmQgb3Igc3Rvcm0gc3VwcGx5IGtpdCBiZWZvcmUgYmFkIHdlYXRoZXIgaGl0cy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdndWlsZCcsXG4gICAgdGVybTogJ0J1aWxkZXIgR3VpbGQnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdBbiBvcmdhbml6ZWQgZ3JvdXAgb2Ygc2tpbGxlZCBjcmFmdHNwZW9wbGVcdTIwMTRsaWtlIHRpbGUgZ2xhemVycyBhbmQgc3RvbmUgbWFzb25zXHUyMDE0d2hvIHNoYXJlIHRyYWluaW5nIGFuZCBzZXQgcXVhbGl0eSBzdGFuZGFyZHMuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogU2ltaWxhciB0byBtb2Rlcm4gdHJhZGUgdW5pb25zIGFuZCBwcm9mZXNzaW9uYWwgYXNzb2NpYXRpb25zIGZvciBlbmdpbmVlcnMsIHBsdW1iZXJzLCBhbmQgZWxlY3RyaWNpYW5zLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21hZHJhc2EnLFxuICAgIHRlcm06ICdNYWRyYXNhJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBoaXN0b3JpYyBjZW50ZXIgb2YgaGlnaGVyIGxlYXJuaW5nIHdoZXJlIHN0dWRlbnRzIHN0dWRpZWQgYXN0cm9ub215LCBtYXRoZW1hdGljcywgbWVkaWNpbmUsIGhpc3RvcnksIGFuZCBhcnQuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogVGhpbmsgb2YgYSB1bml2ZXJzaXR5IGNhbXB1cyB3aXRoIGNsYXNzcm9vbXMsIGRvcm1pdG9yaWVzLCBhbmQgYSBwdWJsaWMgbGlicmFyeSBhcm91bmQgYSBjb3VydHlhcmQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncHJlc3RpZ2UnLFxuICAgIHRlcm06ICdDaXZpYyBQcmVzdGlnZScsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ1RoZSBwcmlkZSBhbmQgd29ybGR3aWRlIGFkbWlyYXRpb24gYSBjaXR5IGVhcm5zIHRocm91Z2ggYmVhdXRpZnVsIGFyY2hpdGVjdHVyZSwgd2lzZSBzY2hvbGFycywgYW5kIGZhaXIgdHJhZGUuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogQ2l0aWVzIGVhcm4gcHJlc3RpZ2UgdG9kYXkgdGhyb3VnaCBmYW1vdXMgbGFuZG1hcmtzLCB1bml2ZXJzaXRpZXMsIGNsZWFuIHBhcmtzLCBhbmQgd2VsY29taW5nIGNvbW11bml0aWVzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RyYW5zb3hpYW5hJyxcbiAgICB0ZXJtOiAnVHJhbnNveGlhbmEnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdUaGUgaGlzdG9yaWMgU2lsayBSb2FkIHJlZ2lvbiBvZiBmZXJ0aWxlIHJpdmVyIHZhbGxleXMgYW5kIGdyYXNzeSBzdGVwcGVzIHN1cnJvdW5kaW5nIFNhbWFya2FuZCBpbiBDZW50cmFsIEFzaWEuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogVG9kYXkgdGhpcyBhcmVhIGluY2x1ZGVzIFV6YmVraXN0YW4gYW5kIG5laWdoYm9yaW5nIENlbnRyYWwgQXNpYW4gbmF0aW9ucyBhbG9uZyBhbmNpZW50IHRyYWRlIGNvcnJpZG9ycy4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfUE9QVVBTOiBSZWNvcmQ8Q29uY2VwdElkLCBDb25jZXB0UG9wdXA+ID0ge1xuICBjYXJhdmFuOiB7XG4gICAgaWQ6ICdjYXJhdmFuJyxcbiAgICBraWNrZXI6ICdOZXcgU3lzdGVtIFx1MjAyMiBTaWxrIFJvYWQgRGlwbG9tYWN5JyxcbiAgICB0aXRsZTogJ0EgU2lsayBSb2FkIENhcmF2YW4gQXBwcm9hY2hlcyEnLFxuICAgIGJvZHk6ICdNZXJjaGFudHMgaGF2ZSBjcm9zc2VkIHRoZSBkZXNlcnRzIGFuZCBtb3VudGFpbiBwYXNzZXMgdG8gcmVhY2ggU2FtYXJrYW5kXHUyMDE5cyBnYXRlcyEgV2hlbiBhIGNhcmF2YW4gYXJyaXZlcywgeW91IGNhbiBjaG9vc2UgaG93IHRvIHdlbGNvbWUgdGhlbVx1MjAxNGNvbGxlY3RpbmcgYSBmYWlyIHRyYWRlIHRhcmlmZiwgZXhjaGFuZ2luZyByb3lhbCBnaWZ0cyBmb3IgQ2l2aWMgUHJlc3RpZ2UsIG9yIHRyYWRpbmcgZm9yIHJhcmUgc3VwcGxpZXMuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnSnVzdCBsaWtlIGludGVybmF0aW9uYWwgdHJhZGUgYWdyZWVtZW50cyB0b2RheSwgZmFpciBydWxlcyBlbmNvdXJhZ2UgbW9yZSBwYXJ0bmVycyB0byByZXR1cm4gbmV4dCB5ZWFyLCB3aGlsZSBoZWF2eSB0YXhlcyBjYW4gZ2l2ZSBxdWljayBjYXNoIGJ1dCBsZXNzIGdvb2R3aWxsLicsXG4gICAgdm9jYWJJZHM6IFsndHJpYnV0ZScsICdidWRnZXQnXSxcbiAgfSxcbiAgc2Nob2xhcjoge1xuICAgIGlkOiAnc2Nob2xhcicsXG4gICAga2lja2VyOiAnTmV3IFN5c3RlbSBcdTIwMjIgU2Nob2xhciBQYXRyb25hZ2UnLFxuICAgIHRpdGxlOiAnSG9zdGluZyBhIFNjaG9sYXIgRGViYXRlJyxcbiAgICBib2R5OiAnQnkgZnVuZGluZyBhIFNjaG9sYXIgRGViYXRlLCB5b3UgaW52aXRlIGFzdHJvbm9tZXJzLCBtYXRoZW1hdGljaWFucywgYW5kIG1hc3RlciBnbGF6ZXJzIHRvIHNoYXJlIGRpc2NvdmVyaWVzLiBFYWNoIGRlYmF0ZSBncmFudHMgQ2l2aWMgUHJlc3RpZ2UgQU5EIGEgbGFzdGluZyBjaXR5LXdpZGUgYm9udXMgdG8geW91ciB3b3Jrc2hvcHMsIHRyYWRlLCBvciBwYXN0dXJlcyEnLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdGdW5kaW5nIHJlc2VhcmNoIGFuZCBlZHVjYXRpb24gY29zdHMgbW9uZXkgdXBmcm9udCwganVzdCBsaWtlIHJlYWwtd29ybGQgc2NpZW5jZSBncmFudHMsIGJ1dCB0aGUgaW52ZW50aW9ucyBwYXkgYmFjayB0aGUgY29tbXVuaXR5IGZvciB5ZWFycy4nLFxuICAgIHZvY2FiSWRzOiBbJ3BhdHJvbmFnZScsICdtYWRyYXNhJ10sXG4gIH0sXG4gIGJsaXp6YXJkOiB7XG4gICAgaWQ6ICdibGl6emFyZCcsXG4gICAga2lja2VyOiAnU2Vhc29uYWwgSGF6YXJkIFx1MjAyMiBXaW50ZXIgQmxpenphcmQnLFxuICAgIHRpdGxlOiAnU3RlcHBlIEJsaXp6YXJkIFN3ZWVwcyBUcmFuc294aWFuYSEnLFxuICAgIGJvZHk6ICdTbm93c3Rvcm1zIGhhdmUgcm9sbGVkIGRvd24gZnJvbSB0aGUgUGFtaXIgbW91bnRhaW5zISBFYWNoIFdpbnRlciwgeW91ciBjaXR5IGNvbnN1bWVzIEhlcmQgUmVzZXJ2ZXMgdG8ga2VlcCBmYW1pbGllcyBhbmQgbGl2ZXN0b2NrIHdhcm0gYW5kIGZlZC4gSWYgeW91ciBIZXJkIFJlc2VydmVzIGV2ZXIgZHJvcCB0byAwIGluIFdpbnRlciwgU2FtYXJrYW5kIGZhY2VzIGEgc2V2ZXJlIGNyaXNpcy4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdTZWFzb25hbCBzdG9ja3BpbGluZyB3b3JrcyBqdXN0IGxpa2UgcmVhbC1saWZlIGVtZXJnZW5jeSBwcmVwYXJlZG5lc3NcdTIwMTRzYXZpbmcgZm9vZCwgd2F0ZXIsIGFuZCBmdW5kcyBkdXJpbmcgc3VubnkgbW9udGhzIGtlZXBzIGEgY29tbXVuaXR5IHNhZmUgd2hlbiBzdG9ybXMgc3RyaWtlLicsXG4gICAgdm9jYWJJZHM6IFsncGFzdHVyZV9yZXNlcnZlJywgJ3RyYW5zb3hpYW5hJ10sXG4gIH0sXG4gIGtpbG5faGFydmVzdDoge1xuICAgIGlkOiAna2lsbl9oYXJ2ZXN0JyxcbiAgICBraWNrZXI6ICdXb3Jrc2hvcCBTeXN0ZW0gXHUyMDIyIEJ1aWxkZXIgR3VpbGRzJyxcbiAgICB0aXRsZTogJ1lvdXIgRmlyc3QgVHVycXVvaXNlIFRpbGVzIEZpcmVkIScsXG4gICAgYm9keTogJ1lvdXIgVGlsZSBLaWxuIFdvcmtzaG9wIGlzIGdsb3dpbmchIEVhY2ggc2Vhc29uIGl0IHByb2R1Y2VzIGdsZWFtaW5nIFR1cnF1b2lzZSBUaWxlcyBmb3IgU2FtYXJrYW5kXHUyMDE5cyBkb21lcy4gWW91IGNhbiBhbHNvIHBheSBhIHNtYWxsIEd1aWxkIEJvbnVzIGluc2lkZSB0aGUgd29ya3Nob3AgcGFuZWwgdG8gZG91YmxlIGEgc2Vhc29uXHUyMDE5cyBvdXRwdXQuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnSW52ZXN0aW5nIGluIHRvb2xzIGFuZCBza2lsbGVkIHRlYW1zIGVhcmx5IGxldHMgYSBjaXR5IGJ1aWxkIGxhcmdlciBwcm9qZWN0cyBsYXRlciB3aXRob3V0IHJ1bm5pbmcgb3V0IG9mIGJ1ZGdldC4nLFxuICAgIHZvY2FiSWRzOiBbJ2d1aWxkJywgJ3ByZXN0aWdlJ10sXG4gIH0sXG4gIG1vbnVtZW50OiB7XG4gICAgaWQ6ICdtb251bWVudCcsXG4gICAga2lja2VyOiAnTWlsZXN0b25lIFx1MjAyMiBDaXZpYyBBcmNoaXRlY3R1cmUnLFxuICAgIHRpdGxlOiAnU2FtYXJrYW5kXHUyMDE5cyBTa3lsaW5lIFNoaW5lcyEnLFxuICAgIGJvZHk6ICdUcmF2ZWxlcnMgYWxvbmcgdGhlIFNpbGsgUm9hZCBjYW4gbm93IHNwb3QgeW91ciB0dXJxdW9pc2UgZG9tZXMgZnJvbSBtaWxlcyBhY3Jvc3MgdGhlIHN0ZXBwZSEgVXBncmFkaW5nIG1vbnVtZW50cyBpbmNyZWFzZXMgeW91ciBzZWFzb25hbCBpbmNvbWUgYW5kIHB1c2hlcyB5b3UgY2xvc2VyIHRvIDEwMCBDaXZpYyBQcmVzdGlnZS4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdQdWJsaWMgbGFuZG1hcmtzIGFuZCBnYXRoZXJpbmcgc3BhY2VzIGF0dHJhY3QgdmlzaXRvcnMsIGluc3BpcmUgcHJpZGUsIGFuZCBzdHJlbmd0aGVuIGEgY2l0eVx1MjAxOXMgbG9jYWwgZWNvbm9teS4nLFxuICAgIHZvY2FiSWRzOiBbJ3ByZXN0aWdlJywgJ21hZHJhc2EnXSxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBDQVJBVkFOX09GRkVSUzogQ2FyYXZhbk9mZmVyW10gPSBbXG4gIHtcbiAgICBpZDogJ2thc2hnYXJfc2lsaycsXG4gICAgb3JpZ2luOiAnS2FzaGdhciAoRWFzdGVybiBTaWxrIFJvYWQpJyxcbiAgICB0aXRsZTogJ0thc2hnYXIgU2lsayAmIFRlYSBNZXJjaGFudHMnLFxuICAgIHN0b3J5OiAnQSBjYW1lbCB0cmFpbiBsb2FkZWQgd2l0aCByb2xsZWQgc2lsayBhbmQgbW91bnRhaW4gdGVhIGF3YWl0cyBhdCB0aGUgRWFzdCBHYXRlLicsXG4gICAgcm91dGU6ICdlYXN0JyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZmFpcl90YXJpZmYnLFxuICAgICAgICBsYWJlbDogJ0ZhaXIgVHJhZGUgVGFyaWZmJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICcrMzIgR29sZCBEaW5hcnMsICs0IENpdmljIFByZXN0aWdlJyxcbiAgICAgICAgZ29sZERlbHRhOiAzMixcbiAgICAgICAgdGlsZURlbHRhOiAwLFxuICAgICAgICBoZXJkRGVsdGE6IDAsXG4gICAgICAgIHByZXN0aWdlRGVsdGE6IDQsXG4gICAgICAgIHJlYWxXb3JsZExlc3NvbjogJ0JhbGFuY2VkIHRyYWRlIGZlZXMgZWFybiBzdGVhZHkgaW5jb21lIHdoaWxlIGtlZXBpbmcgcGFydG5lcnMgZWFnZXIgdG8gcmV0dXJuLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2JhcnRlcl90aWxlcycsXG4gICAgICAgIGxhYmVsOiAnVHJhZGUgZm9yIENvYmFsdCAmIEdsYXplIE1pbmVyYWxzJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICcrMTUgR29sZCBEaW5hcnMsICs4IFR1cnF1b2lzZSBUaWxlcycsXG4gICAgICAgIGdvbGREZWx0YTogMTUsXG4gICAgICAgIHRpbGVEZWx0YTogOCxcbiAgICAgICAgaGVyZERlbHRhOiAwLFxuICAgICAgICBwcmVzdGlnZURlbHRhOiAyLFxuICAgICAgICByZWFsV29ybGRMZXNzb246ICdJbXBvcnRpbmcgcmF3IG1hdGVyaWFscyBkaXJlY3RseSBjYW4gc3BlZWQgdXAgY29uc3RydWN0aW9uIHByb2plY3RzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3JveWFsX2ZlYXN0JyxcbiAgICAgICAgbGFiZWw6ICdIb3N0IFJveWFsIEVudm95IEZlYXN0ICgtMTAgR29sZCknLFxuICAgICAgICBkZXNjcmlwdGlvbjogJy0xMCBHb2xkIERpbmFycywgKzEyIENpdmljIFByZXN0aWdlLCArNiBIZXJkIFJlc2VydmVzJyxcbiAgICAgICAgZ29sZERlbHRhOiAtMTAsXG4gICAgICAgIHRpbGVEZWx0YTogMCxcbiAgICAgICAgaGVyZERlbHRhOiA2LFxuICAgICAgICBwcmVzdGlnZURlbHRhOiAxMixcbiAgICAgICAgcmVhbFdvcmxkTGVzc29uOiAnRGlwbG9tYWN5IGFuZCBob3NwaXRhbGl0eSBidWlsZCBsYXN0aW5nIGFsbGlhbmNlcyBhbmQgcmVwdXRhdGlvbi4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdidWtoYXJhX3NwaWNlcycsXG4gICAgb3JpZ2luOiAnQnVraGFyYSAoV2VzdGVybiBPYXNpcyknLFxuICAgIHRpdGxlOiAnQnVraGFyYSBTcGljZSAmIFdvb2wgR3VpbGQnLFxuICAgIHN0b3J5OiAnV2VzdGVybiBtZXJjaGFudHMgYnJpbmcgc2FmZnJvbiwgd2FybSB3b29sIGJsYW5rZXRzLCBhbmQgc2lsdmVyIGRpbmFycyB0byB0aGUgV2VzdCBHYXRlLicsXG4gICAgcm91dGU6ICd3ZXN0JyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWFya2V0X3RheCcsXG4gICAgICAgIGxhYmVsOiAnQ29sbGVjdCBNYXJrZXQgVHJpYnV0ZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnKzM4IEdvbGQgRGluYXJzLCArMiBDaXZpYyBQcmVzdGlnZScsXG4gICAgICAgIGdvbGREZWx0YTogMzgsXG4gICAgICAgIHRpbGVEZWx0YTogMCxcbiAgICAgICAgaGVyZERlbHRhOiAwLFxuICAgICAgICBwcmVzdGlnZURlbHRhOiAyLFxuICAgICAgICByZWFsV29ybGRMZXNzb246ICdIaWdoZXIgdGF4ZXMgYnJpbmcgaW1tZWRpYXRlIGJ1ZGdldCByZWxpZWYgZm9yIHVyZ2VudCBjaXZpYyBiaWxscy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3aW50ZXJfc3VwcGxpZXMnLFxuICAgICAgICBsYWJlbDogJ1N0b2NrcGlsZSBXaW50ZXIgV29vbCAmIEZvZGRlcicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnKzEyIEdvbGQgRGluYXJzLCArMTYgSGVyZCBSZXNlcnZlcycsXG4gICAgICAgIGdvbGREZWx0YTogMTIsXG4gICAgICAgIHRpbGVEZWx0YTogMCxcbiAgICAgICAgaGVyZERlbHRhOiAxNixcbiAgICAgICAgcHJlc3RpZ2VEZWx0YTogMixcbiAgICAgICAgcmVhbFdvcmxkTGVzc29uOiAnVXNpbmcgdHJhZGUgZGVhbHMgdG8gc3RvY2sgZW1lcmdlbmN5IHJlc2VydmVzIHByb3RlY3RzIGFnYWluc3Qgd2ludGVyIHNob3J0YWdlcy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhcnRpc2FuX2V4Y2hhbmdlJyxcbiAgICAgICAgbGFiZWw6ICdJbnZpdGUgTWFzdGVyIFRpbGUgQ2FydmVycycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnKzEwIEdvbGQgRGluYXJzLCArNiBUaWxlcywgKzYgQ2l2aWMgUHJlc3RpZ2UnLFxuICAgICAgICBnb2xkRGVsdGE6IDEwLFxuICAgICAgICB0aWxlRGVsdGE6IDYsXG4gICAgICAgIGhlcmREZWx0YTogMCxcbiAgICAgICAgcHJlc3RpZ2VEZWx0YTogNixcbiAgICAgICAgcmVhbFdvcmxkTGVzc29uOiAnV2VsY29taW5nIHNraWxsZWQgbmV3Y29tZXJzIGVucmljaGVzIGEgY2l0eVx1MjAxOXMgY3JhZnRzIGFuZCBjdWx0dXJlLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hlcmF0X3NjaG9sYXJzJyxcbiAgICBvcmlnaW46ICdIZXJhdCAoU291dGhlcm4gUm9hZCknLFxuICAgIHRpdGxlOiAnSGVyYXQgTWFudXNjcmlwdCAmIEJyYXNzIENhcmF2YW4nLFxuICAgIHN0b3J5OiAnU2Nob2xhcnMgYW5kIGJyYXNzLXNtaXRocyBhcnJpdmUgZnJvbSB0aGUgc291dGggd2l0aCBzdGFyIGNoYXJ0cyBhbmQgZ2xhemVkIHBvdHRlcnkuJyxcbiAgICByb3V0ZTogJ3NvdXRoJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY3VzdG9tc190b2xsJyxcbiAgICAgICAgbGFiZWw6ICdTdGFuZGFyZCBHYXRlIFRvbGwnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJyszMCBHb2xkIERpbmFycywgKzQgVGlsZXMnLFxuICAgICAgICBnb2xkRGVsdGE6IDMwLFxuICAgICAgICB0aWxlRGVsdGE6IDQsXG4gICAgICAgIGhlcmREZWx0YTogMCxcbiAgICAgICAgcHJlc3RpZ2VEZWx0YTogMixcbiAgICAgICAgcmVhbFdvcmxkTGVzc29uOiAnUHJlZGljdGFibGUgZmVlcyBoZWxwIGJvdGggbWVyY2hhbnRzIGFuZCBjaXR5IHBsYW5uZXJzIGJ1ZGdldCBzbW9vdGhseS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzcG9uc29yX2Jvb2tzJyxcbiAgICAgICAgbGFiZWw6ICdCdXkgTWFudXNjcmlwdHMgZm9yIE1hZHJhc2EgKC0xMiBHb2xkKScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnLTEyIEdvbGQgRGluYXJzLCArMTQgQ2l2aWMgUHJlc3RpZ2UnLFxuICAgICAgICBnb2xkRGVsdGE6IC0xMixcbiAgICAgICAgdGlsZURlbHRhOiAwLFxuICAgICAgICBoZXJkRGVsdGE6IDAsXG4gICAgICAgIHByZXN0aWdlRGVsdGE6IDE0LFxuICAgICAgICByZWFsV29ybGRMZXNzb246ICdJbnZlc3RpbmcgaW4gYm9va3MgYW5kIGxlYXJuaW5nIHlpZWxkcyBsb25nLXRlcm0gY2l2aWMgcHJlc3RpZ2UuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncGFzdHVyZV90cmFkZScsXG4gICAgICAgIGxhYmVsOiAnVHJhZGUgQnJhc3N3YXJlIGZvciBTdGVwcGUgSGF5JyxcbiAgICAgICAgZGVzY3JpcHRpb246ICcrMTQgR29sZCBEaW5hcnMsICsxNCBIZXJkIFJlc2VydmVzJyxcbiAgICAgICAgZ29sZERlbHRhOiAxNCxcbiAgICAgICAgdGlsZURlbHRhOiAwLFxuICAgICAgICBoZXJkRGVsdGE6IDE0LFxuICAgICAgICBwcmVzdGlnZURlbHRhOiAyLFxuICAgICAgICByZWFsV29ybGRMZXNzb246ICdTbWFydCByZXNvdXJjZSBzd2FwcyB0dXJuIHN1cnBsdXMgZ29vZHMgaW50byBlc3NlbnRpYWwgd2ludGVyIHN1cHBsaWVzLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgREVCQVRFX1RPUElDUzogRGViYXRlVG9waWNbXSA9IFtcbiAge1xuICAgIGlkOiAnY29iYWx0X2NoZW1pc3RyeScsXG4gICAgdGl0bGU6ICdUdXJxdW9pc2UgR2xhemUgQ2hlbWlzdHJ5JyxcbiAgICBnb2xkQ29zdDogMzAsXG4gICAgcHJlc3RpZ2VHYWluOiAxMCxcbiAgICBib251c0xhYmVsOiAnKzMgQm9udXMgVGlsZXMgZXZlcnkgc2Vhc29uJyxcbiAgICBib251c1R5cGU6ICdraWxuJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdQb3R0ZXJzIGFuZCBhbGNoZW1pc3RzIHJlZmluZSBjb3BwZXItY29iYWx0IGdsYXplcyBzbyBTYW1hcmthbmRcdTIwMTlzIGRvbWVzIGdsZWFtIGV2ZW4gYnJpZ2h0ZXIuJyxcbiAgICByZWFsV29ybGROb3RlOiAnQ2hlbWlzdHJ5IGFuZCBtYXRlcmlhbHMgc2NpZW5jZSBtYWtlIGJ1aWxkaW5ncyBzdHJvbmdlciBhbmQgbW9yZSBlZmZpY2llbnQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncGFzdHVyZV9yb3RhdGlvbicsXG4gICAgdGl0bGU6ICdTdGVwcGUgSXJyaWdhdGlvbiAmIFBhc3R1cmUgUm90YXRpb24nLFxuICAgIGdvbGRDb3N0OiAzMCxcbiAgICBwcmVzdGlnZUdhaW46IDEwLFxuICAgIGJvbnVzTGFiZWw6ICdQYXN0dXJlIFJlc2VydmVzIGNvc3QgNSBsZXNzIEdvbGQnLFxuICAgIGJvbnVzVHlwZTogJ3Bhc3R1cmUnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1dhdGVyIGVuZ2luZWVycyBtYXAgWmFyYWZzaGFuIHJpdmVyIGNhbmFscyB0byBncm93IHRoaWNrZXIgd2ludGVyIGhheSBmb3IgVHJhbnNveGlhbmFcdTIwMTlzIGhlcmRzLicsXG4gICAgcmVhbFdvcmxkTm90ZTogJ0dvb2QgZW52aXJvbm1lbnRhbCBwbGFubmluZyBzdHJldGNoZXMgbmF0dXJhbCByZXNvdXJjZXMgZnVydGhlci4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzaWxrX2FjY291bnRpbmcnLFxuICAgIHRpdGxlOiAnU2lsayBSb2FkIExlZGdlciAmIEZhaXIgV2VpZ2h0cycsXG4gICAgZ29sZENvc3Q6IDM1LFxuICAgIHByZXN0aWdlR2FpbjogMTIsXG4gICAgYm9udXNMYWJlbDogJysxMiBCb251cyBHb2xkIGZyb20gZXZlcnkgQ2FyYXZhbicsXG4gICAgYm9udXNUeXBlOiAndHJhZGUnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ01hdGhlbWF0aWNpYW5zIGludHJvZHVjZSBzdGFuZGFyZCBicmFzcyBzY2FsZXMgYW5kIGNsZWFyIGFjY291bnRpbmcgbGVkZ2VycyBhdCB0aGUgR3JhbmQgQmF6YWFyLicsXG4gICAgcmVhbFdvcmxkTm90ZTogJ0hvbmVzdCBtZWFzdXJlbWVudHMgYW5kIGNsZWFyIG1hdGggYnVpbGQgdHJ1c3QgaW4gYW55IG1hcmtldHBsYWNlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NlbGVzdGlhbF9jYWxlbmRhcicsXG4gICAgdGl0bGU6ICdHcmFuZCBDZWxlc3RpYWwgQWxtYW5hYycsXG4gICAgZ29sZENvc3Q6IDQ1LFxuICAgIHByZXN0aWdlR2FpbjogMTgsXG4gICAgYm9udXNMYWJlbDogJysxOCBJbW1lZGlhdGUgQ2l2aWMgUHJlc3RpZ2UnLFxuICAgIGJvbnVzVHlwZTogJ3ByZXN0aWdlJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdBc3Ryb25vbWVycyBwdWJsaXNoIGEgZ29sZGVuIHN0YXIgYWxtYW5hYyBhZG1pcmVkIGZyb20gQmFnaGRhZCB0byBCZWlqaW5nLicsXG4gICAgcmVhbFdvcmxkTm90ZTogJ1NoYXJpbmcga25vd2xlZGdlIHB1dHMgYSBjaXR5IG9uIHRoZSBtYXAgYXMgYSBjZW50ZXIgb2Ygc2NpZW5jZSBhbmQgY3VsdHVyZS4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQ0FSQVZBTl9PRkZFUlMsXG4gIENPTkNFUFRfUE9QVVBTLFxuICBERUJBVEVfVE9QSUNTLFxuICBQQVNUVVJFX1NJVEVTLFxuICBQTE9UX0RFRklOSVRJT05TLFxuICBQUkVTVElHRV9HT0FMLFxuICBTRUFTT05fRFVSQVRJT05fU0VDT05EUyxcbiAgU0VBU09OUyxcbn0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB0eXBlIHtcbiAgQWN0aXZlQ2FyYXZhbixcbiAgQ2FyYXZhbk9mZmVyLFxuICBDb25jZXB0SWQsXG4gIENvbmNlcHRQb3B1cCxcbiAgR2FtZVN0YXRzLFxuICBQbG90SWQsXG4gIFBsb3RSdW50aW1lU3RhdGUsXG4gIFNjcmVlbk1vZGUsXG4gIFNlYXNvbixcbiAgU2ltU3RhdGVTbmFwc2hvdCxcbn0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgdHlwZSB7IFNmeE5hbWUgfSBmcm9tICcuL2F1ZGlvJztcblxuZXhwb3J0IGludGVyZmFjZSBGbG9hdFRleHRFdmVudCB7XG4gIG1hcFg6IG51bWJlcjtcbiAgbWFwWTogbnVtYmVyO1xuICB0ZXh0OiBzdHJpbmc7XG4gIGNvbG9yOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjbGFzcyBTYW1hcmthbmRTaW0gZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgeWVhciA9IDEzNzg7XG4gIHByaXZhdGUgc2Vhc29uSW5kZXggPSAwOyAvLyAwPVNwcmluZywgMT1TdW1tZXIsIDI9QXV0dW1uLCAzPVdpbnRlclxuICBwcml2YXRlIHNlYXNvblByb2dyZXNzID0gMDtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcblxuICBwcml2YXRlIHRyZWFzdXJ5ID0gNjU7XG4gIHByaXZhdGUgdGlsZXMgPSA0O1xuICBwcml2YXRlIGhlcmRSZXNlcnZlcyA9IDIyO1xuICBwcml2YXRlIHByZXN0aWdlID0gNTtcblxuICBwcml2YXRlIHBsb3RzOiBSZWNvcmQ8UGxvdElkLCBQbG90UnVudGltZVN0YXRlPiA9IHRoaXMuY3JlYXRlSW5pdGlhbFBsb3RzKCk7XG4gIHByaXZhdGUgYWN0aXZlQ2FyYXZhbjogQWN0aXZlQ2FyYXZhbiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBlbmRpbmdDYXJhdmFuT2ZmZXI6IENhcmF2YW5PZmZlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGNhcmF2YW5Db3VudGVyID0gMDtcblxuICBwcml2YXRlIHR1dG9yaWFsU3RlcCA9IDA7XG4gIHByaXZhdGUgc2VlbkNvbmNlcHRzID0gbmV3IFNldDxDb25jZXB0SWQ+KCk7XG4gIHByaXZhdGUgYWN0aXZlUG9wdXA6IENvbmNlcHRQb3B1cCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHF1ZXVlZFBvcHVwczogQ29uY2VwdFBvcHVwW10gPSBbXTtcblxuICBwcml2YXRlIGNvbXBsZXRlZERlYmF0ZXM6IHN0cmluZ1tdID0gW107XG4gIHByaXZhdGUgYm9udXNlcyA9IHtcbiAgICBraWxuRXh0cmE6IDAsXG4gICAgcGFzdHVyZURpc2NvdW50OiAwLFxuICAgIHRyYWRlQm9udXM6IDAsXG4gIH07XG5cbiAgcHJpdmF0ZSBzdGF0czogR2FtZVN0YXRzID0ge1xuICAgIG1vbnVtZW50c0J1aWx0OiAwLFxuICAgIHdpbnRlcnNTdXJ2aXZlZDogMCxcbiAgICBjYXJhdmFuc1dlbGNvbWVkOiAwLFxuICAgIGRlYmF0ZXNIb3N0ZWQ6IDAsXG4gICAgcGVha0hlcmRSZXNlcnZlOiAyMixcbiAgfTtcblxuICBwcml2YXRlIGVuZFJlYXNvbiA9ICcnO1xuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFBsb3RzKCk6IFJlY29yZDxQbG90SWQsIFBsb3RSdW50aW1lU3RhdGU+IHtcbiAgICByZXR1cm4ge1xuICAgICAga2lsbjogeyBpZDogJ2tpbG4nLCBsZXZlbDogMCwgZ3VpbGRCb29zdGVkOiBmYWxzZSB9LFxuICAgICAgYmF6YWFyOiB7IGlkOiAnYmF6YWFyJywgbGV2ZWw6IDAsIGd1aWxkQm9vc3RlZDogZmFsc2UgfSxcbiAgICAgIG1hZHJhc2E6IHsgaWQ6ICdtYWRyYXNhJywgbGV2ZWw6IDAsIGd1aWxkQm9vc3RlZDogZmFsc2UgfSxcbiAgICAgIG9ic2VydmF0b3J5OiB7IGlkOiAnb2JzZXJ2YXRvcnknLCBsZXZlbDogMCwgZ3VpbGRCb29zdGVkOiBmYWxzZSB9LFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0V2ludGVyTmVlZCgpOiBudW1iZXIge1xuICAgIGNvbnN0IHllYXJzUGFzc2VkID0gTWF0aC5tYXgoMCwgdGhpcy55ZWFyIC0gMTM3OCk7XG4gICAgY29uc3QgYmFzZU5lZWQgPSAyNCArIHllYXJzUGFzc2VkICogNTtcbiAgICBjb25zdCBvYnNMZXZlbCA9IHRoaXMucGxvdHMub2JzZXJ2YXRvcnkubGV2ZWw7XG4gICAgY29uc3QgcmVkdWN0aW9uID0gb2JzTGV2ZWwgKiAzO1xuICAgIHJldHVybiBNYXRoLm1heCgxMiwgYmFzZU5lZWQgLSByZWR1Y3Rpb24pO1xuICB9XG5cbiAgcHVibGljIGdldFBhc3R1cmVDb3N0KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIE1hdGgubWF4KDEwLCAxOCAtIHRoaXMuYm9udXNlcy5wYXN0dXJlRGlzY291bnQpO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IFNpbVN0YXRlU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgeWVhcjogdGhpcy55ZWFyLFxuICAgICAgc2Vhc29uOiBTRUFTT05TW3RoaXMuc2Vhc29uSW5kZXhdLFxuICAgICAgc2Vhc29uUHJvZ3Jlc3M6IHRoaXMuc2Vhc29uUHJvZ3Jlc3MsXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgdHJlYXN1cnk6IHRoaXMudHJlYXN1cnksXG4gICAgICB0aWxlczogdGhpcy50aWxlcyxcbiAgICAgIGhlcmRSZXNlcnZlczogdGhpcy5oZXJkUmVzZXJ2ZXMsXG4gICAgICB3aW50ZXJOZWVkOiB0aGlzLmdldFdpbnRlck5lZWQoKSxcbiAgICAgIHByZXN0aWdlOiB0aGlzLnByZXN0aWdlLFxuICAgICAgcHJlc3RpZ2VHb2FsOiBQUkVTVElHRV9HT0FMLFxuICAgICAgcGxvdHM6IHtcbiAgICAgICAga2lsbjogeyAuLi50aGlzLnBsb3RzLmtpbG4gfSxcbiAgICAgICAgYmF6YWFyOiB7IC4uLnRoaXMucGxvdHMuYmF6YWFyIH0sXG4gICAgICAgIG1hZHJhc2E6IHsgLi4udGhpcy5wbG90cy5tYWRyYXNhIH0sXG4gICAgICAgIG9ic2VydmF0b3J5OiB7IC4uLnRoaXMucGxvdHMub2JzZXJ2YXRvcnkgfSxcbiAgICAgIH0sXG4gICAgICBhY3RpdmVDYXJhdmFuOiB0aGlzLmFjdGl2ZUNhcmF2YW4gPyB7IC4uLnRoaXMuYWN0aXZlQ2FyYXZhbiB9IDogbnVsbCxcbiAgICAgIHBlbmRpbmdDYXJhdmFuT2ZmZXI6IHRoaXMucGVuZGluZ0NhcmF2YW5PZmZlcixcbiAgICAgIHR1dG9yaWFsU3RlcDogdGhpcy50dXRvcmlhbFN0ZXAsXG4gICAgICBhY3RpdmVQb3B1cDogdGhpcy5hY3RpdmVQb3B1cCxcbiAgICAgIGNvbXBsZXRlZERlYmF0ZXM6IFsuLi50aGlzLmNvbXBsZXRlZERlYmF0ZXNdLFxuICAgICAgYm9udXNlczogeyAuLi50aGlzLmJvbnVzZXMgfSxcbiAgICAgIHN0YXRzOiB7IC4uLnRoaXMuc3RhdHMgfSxcbiAgICAgIGVuZFJlYXNvbjogdGhpcy5lbmRSZWFzb24sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdFN0YXRlKCk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnc3RhdGUnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0U2Z4KG5hbWU6IFNmeE5hbWUpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsIG5hbWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgbXNnKTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdEZsb2F0KG1hcFg6IG51bWJlciwgbWFwWTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBwYXlsb2FkOiBGbG9hdFRleHRFdmVudCA9IHsgbWFwWCwgbWFwWSwgdGV4dCwgY29sb3IgfTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0VGV4dCcsIHBheWxvYWQpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZShza2lwVHV0b3JpYWwgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMueWVhciA9IDEzNzg7XG4gICAgdGhpcy5zZWFzb25JbmRleCA9IDA7XG4gICAgdGhpcy5zZWFzb25Qcm9ncmVzcyA9IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcblxuICAgIHRoaXMudHJlYXN1cnkgPSA2NTtcbiAgICB0aGlzLnRpbGVzID0gNDtcbiAgICB0aGlzLmhlcmRSZXNlcnZlcyA9IDIyO1xuICAgIHRoaXMucHJlc3RpZ2UgPSA1O1xuXG4gICAgdGhpcy5wbG90cyA9IHRoaXMuY3JlYXRlSW5pdGlhbFBsb3RzKCk7XG4gICAgdGhpcy5hY3RpdmVDYXJhdmFuID0gbnVsbDtcbiAgICB0aGlzLnBlbmRpbmdDYXJhdmFuT2ZmZXIgPSBudWxsO1xuICAgIHRoaXMuY2FyYXZhbkNvdW50ZXIgPSAwO1xuXG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSBza2lwVHV0b3JpYWwgPyAzIDogMDtcbiAgICB0aGlzLnNlZW5Db25jZXB0cy5jbGVhcigpO1xuICAgIHRoaXMuYWN0aXZlUG9wdXAgPSBudWxsO1xuICAgIHRoaXMucXVldWVkUG9wdXBzID0gW107XG4gICAgdGhpcy5jb21wbGV0ZWREZWJhdGVzID0gW107XG4gICAgdGhpcy5ib251c2VzID0geyBraWxuRXh0cmE6IDAsIHBhc3R1cmVEaXNjb3VudDogMCwgdHJhZGVCb251czogMCB9O1xuICAgIHRoaXMuc3RhdHMgPSB7XG4gICAgICBtb251bWVudHNCdWlsdDogMCxcbiAgICAgIHdpbnRlcnNTdXJ2aXZlZDogMCxcbiAgICAgIGNhcmF2YW5zV2VsY29tZWQ6IDAsXG4gICAgICBkZWJhdGVzSG9zdGVkOiAwLFxuICAgICAgcGVha0hlcmRSZXNlcnZlOiAyMixcbiAgICB9O1xuICAgIHRoaXMuZW5kUmVhc29uID0gJyc7XG5cbiAgICBpZiAoc2tpcFR1dG9yaWFsKSB7XG4gICAgICB0aGlzLnNwYXduQ2FyYXZhbigpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdFNmeCgnbWlsZXN0b25lJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVBhdXNlKCk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gIXRoaXMucGF1c2VkO1xuICAgIHRoaXMuZW1pdFNmeCgnY2xpY2snKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VUdXRvcmlhbFN0ZXAoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDE7XG4gICAgICB0aGlzLmVtaXRTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBza2lwVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAzO1xuICAgIGlmICghdGhpcy5hY3RpdmVDYXJhdmFuICYmICF0aGlzLnBlbmRpbmdDYXJhdmFuT2ZmZXIpIHtcbiAgICAgIHRoaXMuc3Bhd25DYXJhdmFuKCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdFNmeCgnY2xpY2snKTtcbiAgICB0aGlzLmVtaXRUb2FzdCgnVHV0b3JpYWwgc2tpcHBlZCBcdTIwMTQgU2FtYXJrYW5kIGF3YWl0cyB5b3VyIGNvbW1hbmQhJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyQ29uY2VwdFBvcHVwKGlkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWVuQ29uY2VwdHMuaGFzKGlkKSkgcmV0dXJuO1xuICAgIHRoaXMuc2VlbkNvbmNlcHRzLmFkZChpZCk7XG4gICAgY29uc3QgcG9wdXAgPSBDT05DRVBUX1BPUFVQU1tpZF07XG4gICAgaWYgKCFwb3B1cCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmFjdGl2ZVBvcHVwKSB7XG4gICAgICB0aGlzLnF1ZXVlZFBvcHVwcy5wdXNoKHBvcHVwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hY3RpdmVQb3B1cCA9IHBvcHVwO1xuICAgIH1cbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGRpc21pc3NQb3B1cCgpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXRTZngoJ2NsaWNrJyk7XG4gICAgaWYgKHRoaXMucXVldWVkUG9wdXBzLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuYWN0aXZlUG9wdXAgPSB0aGlzLnF1ZXVlZFBvcHVwcy5zaGlmdCgpID8/IG51bGw7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYWN0aXZlUG9wdXAgPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGJ1aWxkT3JVcGdyYWRlUGxvdChwbG90SWQ6IFBsb3RJZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZGVmID0gUExPVF9ERUZJTklUSU9OU1twbG90SWRdO1xuICAgIGNvbnN0IHJ1bnRpbWUgPSB0aGlzLnBsb3RzW3Bsb3RJZF07XG4gICAgY29uc3QgbmV4dFNwZWMgPSBkZWYubGV2ZWxzW3J1bnRpbWUubGV2ZWxdO1xuICAgIGlmICghbmV4dFNwZWMpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh0aGlzLnRyZWFzdXJ5IDwgbmV4dFNwZWMuZ29sZENvc3QgfHwgdGhpcy50aWxlcyA8IG5leHRTcGVjLnRpbGVDb3N0KSB7XG4gICAgICB0aGlzLmVtaXRUb2FzdCgnTm90IGVub3VnaCBHb2xkIERpbmFycyBvciBUdXJxdW9pc2UgVGlsZXMgZm9yIHRoaXMgcHJvamVjdC4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnRyZWFzdXJ5IC09IG5leHRTcGVjLmdvbGRDb3N0O1xuICAgIHRoaXMudGlsZXMgLT0gbmV4dFNwZWMudGlsZUNvc3Q7XG4gICAgcnVudGltZS5sZXZlbCArPSAxO1xuICAgIHRoaXMucHJlc3RpZ2UgKz0gbmV4dFNwZWMucHJlc3RpZ2VHYWluO1xuICAgIHRoaXMuc3RhdHMubW9udW1lbnRzQnVpbHQgKz0gMTtcblxuICAgIHRoaXMuZW1pdFNmeCgndGlsZV9wbGFjZScpO1xuICAgIHRoaXMuZW1pdEZsb2F0KGRlZi5tYXBYLCBkZWYubWFwWSAtIDU2LCBgKyR7bmV4dFNwZWMucHJlc3RpZ2VHYWlufSBQcmVzdGlnZWAsICcjRjREMDNGJyk7XG4gICAgdGhpcy5lbWl0VG9hc3QoYCR7ZGVmLm5hbWV9IHVwZ3JhZGVkIHRvIExldmVsICR7cnVudGltZS5sZXZlbH06ICR7bmV4dFNwZWMudGl0bGV9IWApO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDI7XG4gICAgfVxuXG4gICAgaWYgKHBsb3RJZCA9PT0gJ2tpbG4nICYmIHJ1bnRpbWUubGV2ZWwgPT09IDEpIHtcbiAgICAgIC8vIEdpdmUgYSBzbWFsbCBpbW1lZGlhdGUgYmF0Y2ggb2YgZmlyZWQgc2FtcGxlIHRpbGVzIHNvIHBsYXllciBmZWVscyBwcm9ncmVzc1xuICAgICAgdGhpcy50aWxlcyArPSA0O1xuICAgICAgdGhpcy5lbWl0RmxvYXQoZGVmLm1hcFgsIGRlZi5tYXBZIC0gOTAsICcrNCBTYW1wbGUgVGlsZXMnLCAnIzQwRTBEMCcpO1xuICAgICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID49IDMpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdFBvcHVwKCdraWxuX2hhcnZlc3QnKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHBsb3RJZCAhPT0gJ2tpbG4nICYmIHJ1bnRpbWUubGV2ZWwgPT09IDEpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHRQb3B1cCgnbW9udW1lbnQnKTtcbiAgICB9XG5cbiAgICB0aGlzLmNoZWNrV2luQ29uZGl0aW9uKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBib29zdEtpbG5HdWlsZCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGtpbG4gPSB0aGlzLnBsb3RzLmtpbG47XG4gICAgaWYgKGtpbG4ubGV2ZWwgPT09IDAgfHwga2lsbi5ndWlsZEJvb3N0ZWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gMTU7XG4gICAgaWYgKHRoaXMudHJlYXN1cnkgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXRUb2FzdCgnWW91IG5lZWQgMTUgR29sZCBEaW5hcnMgdG8gaGlyZSBleHRyYSBCdWlsZGVyIEd1aWxkIGdsYXplcnMuJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMudHJlYXN1cnkgLT0gY29zdDtcbiAgICBraWxuLmd1aWxkQm9vc3RlZCA9IHRydWU7XG4gICAgY29uc3QgZGVmID0gUExPVF9ERUZJTklUSU9OUy5raWxuO1xuICAgIHRoaXMuZW1pdFNmeCgndGlsZV9wbGFjZScpO1xuICAgIHRoaXMuZW1pdEZsb2F0KGRlZi5tYXBYLCBkZWYubWFwWSAtIDYwLCAnR3VpbGQgQm9vc3RlZCAoMnggVGlsZXMpIScsICcjNDBFMEQwJyk7XG4gICAgdGhpcy5lbWl0VG9hc3QoJ0J1aWxkZXIgR3VpbGQgYm9vc3RlZCEgTmV4dCBzZWFzb25cdTIwMTlzIHRpbGUgaGFydmVzdCBpcyBkb3VibGVkLicpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgYm9sc3RlclBhc3R1cmVzKHNpdGVJbmRleCA9IDApOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNvc3QgPSB0aGlzLmdldFBhc3R1cmVDb3N0KCk7XG4gICAgaWYgKHRoaXMudHJlYXN1cnkgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXRUb2FzdChgWW91IG5lZWQgJHtjb3N0fSBHb2xkIERpbmFycyB0byBzdG9ja3BpbGUgd2ludGVyIHBhc3R1cmUgcmVzZXJ2ZXMuYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMudHJlYXN1cnkgLT0gY29zdDtcbiAgICBjb25zdCBnYWluID0gMTI7XG4gICAgdGhpcy5oZXJkUmVzZXJ2ZXMgKz0gZ2FpbjtcbiAgICBpZiAodGhpcy5oZXJkUmVzZXJ2ZXMgPiB0aGlzLnN0YXRzLnBlYWtIZXJkUmVzZXJ2ZSkge1xuICAgICAgdGhpcy5zdGF0cy5wZWFrSGVyZFJlc2VydmUgPSB0aGlzLmhlcmRSZXNlcnZlcztcbiAgICB9XG5cbiAgICBjb25zdCBzaXRlID0gUEFTVFVSRV9TSVRFU1tzaXRlSW5kZXggJSBQQVNUVVJFX1NJVEVTLmxlbmd0aF07XG4gICAgdGhpcy5lbWl0U2Z4KCdoZXJkJyk7XG4gICAgdGhpcy5lbWl0RmxvYXQoc2l0ZS5tYXBYLCBzaXRlLm1hcFkgLSA1MiwgYCske2dhaW59IEhlcmQgUmVzZXJ2ZXNgLCAnIzdBRTU4MicpO1xuICAgIHRoaXMuZW1pdFRvYXN0KGBTdG9ja3BpbGVkICske2dhaW59IEhlcmQgUmVzZXJ2ZXMgZm9yIFdpbnRlciFgKTtcblxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMikge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAzO1xuICAgICAgdGhpcy5lbWl0U2Z4KCdtaWxlc3RvbmUnKTtcbiAgICAgIHRoaXMuZW1pdFRvYXN0KCdUdXRvcmlhbCBDb21wbGV0ZSEgQSBTaWxrIFJvYWQgQ2FyYXZhbiBpcyBhcHByb2FjaGluZyBTYW1hcmthbmQuJyk7XG4gICAgICBpZiAoIXRoaXMuYWN0aXZlQ2FyYXZhbiAmJiAhdGhpcy5wZW5kaW5nQ2FyYXZhbk9mZmVyKSB7XG4gICAgICAgIHRoaXMuc3Bhd25DYXJhdmFuKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBob3N0U2Nob2xhckRlYmF0ZSh0b3BpY0lkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmNvbXBsZXRlZERlYmF0ZXMuaW5jbHVkZXModG9waWNJZCkpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB0b3BpYyA9IERFQkFURV9UT1BJQ1MuZmluZCgodCkgPT4gdC5pZCA9PT0gdG9waWNJZCk7XG4gICAgaWYgKCF0b3BpYykgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgbWFkcmFzYURpc2NvdW50ID0gdGhpcy5wbG90cy5tYWRyYXNhLmxldmVsICogNTtcbiAgICBjb25zdCBmaW5hbENvc3QgPSBNYXRoLm1heCgxNSwgdG9waWMuZ29sZENvc3QgLSBtYWRyYXNhRGlzY291bnQpO1xuICAgIGlmICh0aGlzLnRyZWFzdXJ5IDwgZmluYWxDb3N0KSB7XG4gICAgICB0aGlzLmVtaXRUb2FzdChgWW91IG5lZWQgJHtmaW5hbENvc3R9IEdvbGQgRGluYXJzIHRvIHNwb25zb3IgdGhpcyBTY2hvbGFyIERlYmF0ZS5gKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnRyZWFzdXJ5IC09IGZpbmFsQ29zdDtcbiAgICB0aGlzLnByZXN0aWdlICs9IHRvcGljLnByZXN0aWdlR2FpbjtcbiAgICB0aGlzLmNvbXBsZXRlZERlYmF0ZXMucHVzaCh0b3BpYy5pZCk7XG4gICAgdGhpcy5zdGF0cy5kZWJhdGVzSG9zdGVkICs9IDE7XG5cbiAgICBpZiAodG9waWMuYm9udXNUeXBlID09PSAna2lsbicpIHRoaXMuYm9udXNlcy5raWxuRXh0cmEgKz0gMztcbiAgICBpZiAodG9waWMuYm9udXNUeXBlID09PSAncGFzdHVyZScpIHRoaXMuYm9udXNlcy5wYXN0dXJlRGlzY291bnQgKz0gNTtcbiAgICBpZiAodG9waWMuYm9udXNUeXBlID09PSAndHJhZGUnKSB0aGlzLmJvbnVzZXMudHJhZGVCb251cyArPSAxMjtcblxuICAgIGNvbnN0IG1hZHJhc2FEZWYgPSBQTE9UX0RFRklOSVRJT05TLm1hZHJhc2E7XG4gICAgdGhpcy5lbWl0U2Z4KCdtaWxlc3RvbmUnKTtcbiAgICB0aGlzLmVtaXRGbG9hdChtYWRyYXNhRGVmLm1hcFgsIG1hZHJhc2FEZWYubWFwWSAtIDcwLCBgKyR7dG9waWMucHJlc3RpZ2VHYWlufSBQcmVzdGlnZSFgLCAnI0Y0RDAzRicpO1xuICAgIHRoaXMuZW1pdFRvYXN0KGBTY2hvbGFyIERlYmF0ZSBjb21wbGV0ZTogJHt0b3BpYy50aXRsZX0hICgke3RvcGljLmJvbnVzTGFiZWx9KWApO1xuXG4gICAgdGhpcy5jaGVja1dpbkNvbmRpdGlvbigpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc3Bhd25DYXJhdmFuKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmFjdGl2ZUNhcmF2YW4gfHwgdGhpcy5wZW5kaW5nQ2FyYXZhbk9mZmVyKSByZXR1cm47XG4gICAgY29uc3QgdGVtcGxhdGUgPSBDQVJBVkFOX09GRkVSU1t0aGlzLmNhcmF2YW5Db3VudGVyICUgQ0FSQVZBTl9PRkZFUlMubGVuZ3RoXTtcbiAgICB0aGlzLmNhcmF2YW5Db3VudGVyICs9IDE7XG4gICAgdGhpcy5hY3RpdmVDYXJhdmFuID0ge1xuICAgICAgaWQ6IGAke3RlbXBsYXRlLmlkfV8ke3RoaXMuY2FyYXZhbkNvdW50ZXJ9YCxcbiAgICAgIHJvdXRlOiB0ZW1wbGF0ZS5yb3V0ZSxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgYXJyaXZlZDogZmFsc2UsXG4gICAgICBvZmZlcjogdGVtcGxhdGUsXG4gICAgfTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIG9wZW5BcnJpdmVkQ2FyYXZhbigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlQ2FyYXZhbiB8fCAhdGhpcy5hY3RpdmVDYXJhdmFuLmFycml2ZWQpIHJldHVybjtcbiAgICB0aGlzLnBlbmRpbmdDYXJhdmFuT2ZmZXIgPSB0aGlzLmFjdGl2ZUNhcmF2YW4ub2ZmZXI7XG4gICAgdGhpcy5lbWl0U2Z4KCdjYXJhdmFuJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlQ2FyYXZhbkNob2ljZShjaG9pY2VJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0aGlzLnBlbmRpbmdDYXJhdmFuT2ZmZXIpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjaG9pY2UgPSB0aGlzLnBlbmRpbmdDYXJhdmFuT2ZmZXIuY2hvaWNlcy5maW5kKChjKSA9PiBjLmlkID09PSBjaG9pY2VJZCk7XG4gICAgaWYgKCFjaG9pY2UpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGdvbGRDaGFuZ2UgPSBjaG9pY2UuZ29sZERlbHRhICsgKGNob2ljZS5nb2xkRGVsdGEgPiAwID8gdGhpcy5ib251c2VzLnRyYWRlQm9udXMgOiAwKTtcbiAgICBpZiAodGhpcy50cmVhc3VyeSArIGdvbGRDaGFuZ2UgPCAwKSB7XG4gICAgICB0aGlzLmVtaXRUb2FzdCgnTm90IGVub3VnaCBHb2xkIERpbmFycyBpbiB0aGUgVHJlYXN1cnkgZm9yIHRoYXQgZGlwbG9tYXRpYyBnaWZ0LicpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMudHJlYXN1cnkgKz0gZ29sZENoYW5nZTtcbiAgICB0aGlzLnRpbGVzID0gTWF0aC5tYXgoMCwgdGhpcy50aWxlcyArIGNob2ljZS50aWxlRGVsdGEpO1xuICAgIHRoaXMuaGVyZFJlc2VydmVzID0gTWF0aC5tYXgoMCwgdGhpcy5oZXJkUmVzZXJ2ZXMgKyBjaG9pY2UuaGVyZERlbHRhKTtcbiAgICB0aGlzLnByZXN0aWdlID0gTWF0aC5tYXgoMCwgdGhpcy5wcmVzdGlnZSArIGNob2ljZS5wcmVzdGlnZURlbHRhKTtcbiAgICB0aGlzLnN0YXRzLmNhcmF2YW5zV2VsY29tZWQgKz0gMTtcbiAgICBpZiAodGhpcy5oZXJkUmVzZXJ2ZXMgPiB0aGlzLnN0YXRzLnBlYWtIZXJkUmVzZXJ2ZSkge1xuICAgICAgdGhpcy5zdGF0cy5wZWFrSGVyZFJlc2VydmUgPSB0aGlzLmhlcmRSZXNlcnZlcztcbiAgICB9XG5cbiAgICBjb25zdCBwYXJ0czogc3RyaW5nW10gPSBbXTtcbiAgICBpZiAoZ29sZENoYW5nZSAhPT0gMCkgcGFydHMucHVzaChgJHtnb2xkQ2hhbmdlID4gMCA/ICcrJyA6ICcnfSR7Z29sZENoYW5nZX0gR29sZGApO1xuICAgIGlmIChjaG9pY2UudGlsZURlbHRhICE9PSAwKSBwYXJ0cy5wdXNoKGArJHtjaG9pY2UudGlsZURlbHRhfSBUaWxlc2ApO1xuICAgIGlmIChjaG9pY2UuaGVyZERlbHRhICE9PSAwKSBwYXJ0cy5wdXNoKGArJHtjaG9pY2UuaGVyZERlbHRhfSBIZXJkc2ApO1xuICAgIGlmIChjaG9pY2UucHJlc3RpZ2VEZWx0YSAhPT0gMCkgcGFydHMucHVzaChgKyR7Y2hvaWNlLnByZXN0aWdlRGVsdGF9IFByZXN0aWdlYCk7XG5cbiAgICB0aGlzLmVtaXRTZngoJ2NhcmF2YW4nKTtcbiAgICB0aGlzLmVtaXRGbG9hdCgxMDI0LCA1MjAsIHBhcnRzLmpvaW4oJyAgJyksICcjRjREMDNGJyk7XG4gICAgdGhpcy5lbWl0VG9hc3QoYENhcmF2YW4gRGVhbDogJHtjaG9pY2UubGFiZWx9ICgke3BhcnRzLmpvaW4oJywgJyl9KWApO1xuXG4gICAgdGhpcy5wZW5kaW5nQ2FyYXZhbk9mZmVyID0gbnVsbDtcbiAgICB0aGlzLmFjdGl2ZUNhcmF2YW4gPSBudWxsO1xuXG4gICAgdGhpcy5jaGVja1dpbkNvbmRpdGlvbigpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc3RlcChkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHRoaXMucGF1c2VkIHx8IHRoaXMuYWN0aXZlUG9wdXAgfHwgdGhpcy5wZW5kaW5nQ2FyYXZhbk9mZmVyKSByZXR1cm47XG5cbiAgICAvLyBNb3ZlIGFjdGl2ZSBjYXJhdmFuIGFsb25nIFNpbGsgUm9hZCBldmVuIHdoaWxlIHJlYWRpbmcgdHV0b3JpYWwgc3RlcCAzK1xuICAgIGlmICh0aGlzLmFjdGl2ZUNhcmF2YW4gJiYgIXRoaXMuYWN0aXZlQ2FyYXZhbi5hcnJpdmVkKSB7XG4gICAgICB0aGlzLmFjdGl2ZUNhcmF2YW4ucHJvZ3Jlc3MgPSBNYXRoLm1pbigxLCB0aGlzLmFjdGl2ZUNhcmF2YW4ucHJvZ3Jlc3MgKyBkdFNlY29uZHMgKiAwLjE0KTtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZUNhcmF2YW4ucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICB0aGlzLmFjdGl2ZUNhcmF2YW4uYXJyaXZlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuZW1pdFNmeCgnY2FyYXZhbicpO1xuICAgICAgICB0aGlzLmVtaXRUb2FzdChgU2lsayBSb2FkIENhcmF2YW4gYXJyaXZlZCBhdCBTYW1hcmthbmRcdTIwMTlzIGdhdGUhIFRhcCB0byB0cmFkZS5gKTtcbiAgICAgICAgaWYgKCF0aGlzLnNlZW5Db25jZXB0cy5oYXMoJ2NhcmF2YW4nKSkge1xuICAgICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHRQb3B1cCgnY2FyYXZhbicpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRG9uJ3QgYXV0by1hZHZhbmNlIHNlYXNvbnMgZHVyaW5nIHRoZSAzLXN0ZXAgaW50ZXJhY3RpdmUgdHV0b3JpYWwgc28gc3R1ZGVudHMgY2FuIHJlYWQgY2FsbWx5XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwIDwgMykge1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnNlYXNvblByb2dyZXNzICs9IGR0U2Vjb25kcyAvIFNFQVNPTl9EVVJBVElPTl9TRUNPTkRTO1xuICAgIGlmICh0aGlzLnNlYXNvblByb2dyZXNzID49IDEpIHtcbiAgICAgIHRoaXMuc2Vhc29uUHJvZ3Jlc3MgPSAwO1xuICAgICAgdGhpcy5hZHZhbmNlU2Vhc29uSW50ZXJuYWwoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVNlYXNvbigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA8IDMpIHtcbiAgICAgIHRoaXMuZW1pdFRvYXN0KCdGaW5pc2ggb3Igc2tpcCB0aGUgcXVpY2sgdHV0b3JpYWwgc3RlcHMgZmlyc3QhJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc2Vhc29uUHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMuYWR2YW5jZVNlYXNvbkludGVybmFsKCk7XG4gIH1cblxuICBwcml2YXRlIGFkdmFuY2VTZWFzb25JbnRlcm5hbCgpOiB2b2lkIHtcbiAgICB0aGlzLnNlYXNvbkluZGV4ID0gKHRoaXMuc2Vhc29uSW5kZXggKyAxKSAlIFNFQVNPTlMubGVuZ3RoO1xuICAgIGlmICh0aGlzLnNlYXNvbkluZGV4ID09PSAwKSB7XG4gICAgICB0aGlzLnllYXIgKz0gMTtcbiAgICB9XG4gICAgY29uc3QgbmV3U2Vhc29uOiBTZWFzb24gPSBTRUFTT05TW3RoaXMuc2Vhc29uSW5kZXhdO1xuXG4gICAgLy8gMS4gQ29sbGVjdCBiYXNlIGNpdmljIHJldmVudWUgKyBidWlsZGluZyB5aWVsZHNcbiAgICBsZXQgZ29sZEVhcm5lZCA9IDE0OyAvLyBCYXNlIFNhbWFya2FuZCBtdW5pY2lwYWwgdGF4XG4gICAgbGV0IHRpbGVzRWFybmVkID0gMDtcbiAgICBsZXQgcHJlc3RpZ2VFYXJuZWQgPSAwO1xuXG4gICAgKE9iamVjdC5rZXlzKHRoaXMucGxvdHMpIGFzIFBsb3RJZFtdKS5mb3JFYWNoKChwaWQpID0+IHtcbiAgICAgIGNvbnN0IHJ0ID0gdGhpcy5wbG90c1twaWRdO1xuICAgICAgaWYgKHJ0LmxldmVsID4gMCkge1xuICAgICAgICBjb25zdCBzcGVjID0gUExPVF9ERUZJTklUSU9OU1twaWRdLmxldmVsc1tydC5sZXZlbCAtIDFdO1xuICAgICAgICBnb2xkRWFybmVkICs9IHNwZWMuZ29sZFBlclNlYXNvbjtcbiAgICAgICAgbGV0IHQgPSBzcGVjLnRpbGVzUGVyU2Vhc29uO1xuICAgICAgICBpZiAocGlkID09PSAna2lsbicpIHtcbiAgICAgICAgICB0ICs9IHRoaXMuYm9udXNlcy5raWxuRXh0cmE7XG4gICAgICAgICAgaWYgKHJ0Lmd1aWxkQm9vc3RlZCkge1xuICAgICAgICAgICAgdCAqPSAyO1xuICAgICAgICAgICAgcnQuZ3VpbGRCb29zdGVkID0gZmFsc2U7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRpbGVzRWFybmVkICs9IHQ7XG4gICAgICAgIHByZXN0aWdlRWFybmVkICs9IHNwZWMucHJlc3RpZ2VQZXJTZWFzb247XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnRyZWFzdXJ5ICs9IGdvbGRFYXJuZWQ7XG4gICAgdGhpcy50aWxlcyArPSB0aWxlc0Vhcm5lZDtcbiAgICB0aGlzLnByZXN0aWdlICs9IHByZXN0aWdlRWFybmVkO1xuXG4gICAgdGhpcy5lbWl0RmxvYXQoODgwLCA0NzAsIGArJHtnb2xkRWFybmVkfSBHb2xkYCwgJyNGNEQwM0YnKTtcbiAgICBpZiAodGlsZXNFYXJuZWQgPiAwKSB7XG4gICAgICB0aGlzLmVtaXRGbG9hdCgxMDI0LCA2MzUsIGArJHt0aWxlc0Vhcm5lZH0gVGlsZXNgLCAnIzQwRTBEMCcpO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdFBvcHVwKCdraWxuX2hhcnZlc3QnKTtcbiAgICB9XG4gICAgaWYgKHByZXN0aWdlRWFybmVkID4gMCkge1xuICAgICAgdGhpcy5lbWl0RmxvYXQoMTE2NSwgNDcwLCBgKyR7cHJlc3RpZ2VFYXJuZWR9IFByZXN0aWdlYCwgJyNGNUU2QzgnKTtcbiAgICB9XG5cbiAgICAvLyAyLiBTZWFzb25hbCBTdGVwcGUgUGFzdHVyZSBlZmZlY3RzXG4gICAgaWYgKG5ld1NlYXNvbiA9PT0gJ1NwcmluZycgfHwgbmV3U2Vhc29uID09PSAnU3VtbWVyJykge1xuICAgICAgY29uc3QgbmF0dXJhbEdyb3d0aCA9IG5ld1NlYXNvbiA9PT0gJ1NwcmluZycgPyA2IDogNDtcbiAgICAgIHRoaXMuaGVyZFJlc2VydmVzICs9IG5hdHVyYWxHcm93dGg7XG4gICAgICBpZiAodGhpcy5oZXJkUmVzZXJ2ZXMgPiB0aGlzLnN0YXRzLnBlYWtIZXJkUmVzZXJ2ZSkge1xuICAgICAgICB0aGlzLnN0YXRzLnBlYWtIZXJkUmVzZXJ2ZSA9IHRoaXMuaGVyZFJlc2VydmVzO1xuICAgICAgfVxuICAgICAgdGhpcy5lbWl0RmxvYXQoMzM1LCA2MTAsIGArJHtuYXR1cmFsR3Jvd3RofSBTcHJpbmcgR3JhemluZ2AsICcjN0FFNTgyJyk7XG4gICAgfSBlbHNlIGlmIChuZXdTZWFzb24gPT09ICdBdXR1bW4nKSB7XG4gICAgICB0aGlzLmVtaXRUb2FzdChcbiAgICAgICAgYEF1dHVtbiAke3RoaXMueWVhcn06IFByZXBhcmUgYXQgbGVhc3QgJHt0aGlzLmdldFdpbnRlck5lZWQoKX0gSGVyZCBSZXNlcnZlcyBiZWZvcmUgdGhlIFdpbnRlciBCbGl6emFyZCFgXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAobmV3U2Vhc29uID09PSAnV2ludGVyJykge1xuICAgICAgY29uc3QgbmVlZCA9IHRoaXMuZ2V0V2ludGVyTmVlZCgpO1xuICAgICAgdGhpcy5lbWl0U2Z4KCdibGl6emFyZCcpO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdFBvcHVwKCdibGl6emFyZCcpO1xuXG4gICAgICBpZiAodGhpcy5oZXJkUmVzZXJ2ZXMgPj0gbmVlZCkge1xuICAgICAgICB0aGlzLmhlcmRSZXNlcnZlcyAtPSBuZWVkO1xuICAgICAgICB0aGlzLnN0YXRzLndpbnRlcnNTdXJ2aXZlZCArPSAxO1xuICAgICAgICB0aGlzLnByZXN0aWdlICs9IDg7XG4gICAgICAgIHRoaXMuZW1pdEZsb2F0KDEwMjQsIDQzMCwgYFdpbnRlciBTdXJ2aXZlZCEgKzggUHJlc3RpZ2VgLCAnIzlFRTlGRicpO1xuICAgICAgICB0aGlzLmVtaXRUb2FzdChcbiAgICAgICAgICBgV2ludGVyIEJsaXp6YXJkICR7dGhpcy55ZWFyfSB3ZWF0aGVyZWQhIFVzZWQgJHtuZWVkfSBIZXJkIFJlc2VydmVzICgke3RoaXMuaGVyZFJlc2VydmVzfSByZW1haW5pbmcpLmBcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuaGVyZFJlc2VydmVzID0gMDtcbiAgICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgICB0aGlzLmVuZFJlYXNvbiA9IGBUaGUgaGFyc2ggV2ludGVyIEJsaXp6YXJkIG9mICR7dGhpcy55ZWFyfSByZXF1aXJlZCAke25lZWR9IEhlcmQgUmVzZXJ2ZXMsIGFuZCBUcmFuc294aWFuYVx1MjAxOXMgcGFzdHVyZXMgcmFuIGVtcHR5LiBTbWFydCBzZWFzb25hbCBzdG9ja3BpbGluZyBpbiBTcHJpbmcsIFN1bW1lciwgYW5kIEF1dHVtbiB3aWxsIHNhdmUgU2FtYXJrYW5kIG5leHQgdGltZSFgO1xuICAgICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gU3Bhd24gYSBTaWxrIFJvYWQgY2FyYXZhbiBpbiBTcHJpbmcsIFN1bW1lciwgb3IgQXV0dW1uIGlmIG5vbmUgaXMgYWN0aXZlXG4gICAgaWYgKG5ld1NlYXNvbiAhPT0gJ1dpbnRlcicgJiYgIXRoaXMuYWN0aXZlQ2FyYXZhbiAmJiAhdGhpcy5wZW5kaW5nQ2FyYXZhbk9mZmVyKSB7XG4gICAgICB0aGlzLnNwYXduQ2FyYXZhbigpO1xuICAgIH1cblxuICAgIHRoaXMuY2hlY2tXaW5Db25kaXRpb24oKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja1dpbkNvbmRpdGlvbigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnByZXN0aWdlID49IFBSRVNUSUdFX0dPQUwgJiYgdGhpcy5zdGF0cy53aW50ZXJzU3Vydml2ZWQgPj0gMSkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9IGBCeSAke1NFQVNPTlNbdGhpcy5zZWFzb25JbmRleF19ICR7dGhpcy55ZWFyfSwgU2FtYXJrYW5kIHNoaW5lcyBhcyB0aGUgSmV3ZWwgb2YgdGhlIFNpbGsgUm9hZCB3aXRoICR7dGhpcy5wcmVzdGlnZX0gQ2l2aWMgUHJlc3RpZ2UgYW5kIHJlc2lsaWVudCBzdGVwcGUgcmVzZXJ2ZXMhYDtcbiAgICAgIHRoaXMuZW1pdFNmeCgnbWlsZXN0b25lJyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnByZXN0aWdlID49IFBSRVNUSUdFX0dPQUwgJiYgdGhpcy5zdGF0cy53aW50ZXJzU3Vydml2ZWQgPT09IDApIHtcbiAgICAgIHRoaXMuZW1pdFRvYXN0KCcxMDArIENpdmljIFByZXN0aWdlIHJlYWNoZWQhIFN1cnZpdmUgdGhlIGNvbWluZyBXaW50ZXIgQmxpenphcmQgdG8gY2xhaW0gVmljdG9yeSEnKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBERUJBVEVfVE9QSUNTLFxuICBHTE9TU0FSWV9URVJNUyxcbiAgUExPVF9ERUZJTklUSU9OUyxcbiAgVFVUT1JJQUxfU1RFUFMsXG59IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgdHlwZSB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBTYW1hcmthbmRTaW0gfSBmcm9tICcuL3NpbSc7XG5pbXBvcnQgdHlwZSB7IFBsb3RJZCwgU2ltU3RhdGVTbmFwc2hvdCB9IGZyb20gJy4vdHlwZXMnO1xuXG50eXBlIERyYXdlck1vZGUgPVxuICB8IHsga2luZDogJ25vbmUnIH1cbiAgfCB7IGtpbmQ6ICdwbG90JzsgcGxvdElkOiBQbG90SWQgfVxuICB8IHsga2luZDogJ3Byb2plY3RzJyB9XG4gIHwgeyBraW5kOiAncGFzdHVyZXMnIH1cbiAgfCB7IGtpbmQ6ICdzY2hvbGFycycgfVxuICB8IHsga2luZDogJ2dsb3NzYXJ5JyB9O1xuXG5leHBvcnQgY2xhc3MgU2FtYXJrYW5kVUkge1xuICBwcml2YXRlIHJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHNpbTogU2FtYXJrYW5kU2ltO1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb0NvbnRyb2xsZXI7XG4gIHByaXZhdGUgZHJhd2VyOiBEcmF3ZXJNb2RlID0geyBraW5kOiAnbm9uZScgfTtcbiAgcHJpdmF0ZSB0b2FzdEVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdG9hc3RUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdFNuYXA6IFNpbVN0YXRlU25hcHNob3Q7XG4gIHByaXZhdGUgbGFzdFJlbmRlcktleSA9ICcnO1xuXG4gIGNvbnN0cnVjdG9yKHJvb3Q6IEhUTUxFbGVtZW50LCBzaW06IFNhbWFya2FuZFNpbSwgYXVkaW86IEF1ZGlvQ29udHJvbGxlcikge1xuICAgIHRoaXMucm9vdCA9IHJvb3Q7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMubGFzdFNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcblxuICAgIHRoaXMudG9hc3RFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHRoaXMudG9hc3RFbC5jbGFzc05hbWUgPSAndG9hc3QnO1xuICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQodGhpcy50b2FzdEVsKTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZScsIChzbmFwOiBTaW1TdGF0ZVNuYXBzaG90KSA9PiB7XG4gICAgICB0aGlzLmxhc3RTbmFwID0gc25hcDtcbiAgICAgIHRoaXMucmVuZGVyKHNuYXApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB7XG4gICAgICB0aGlzLnNob3dUb2FzdChtc2cpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIodGhpcy5sYXN0U25hcCk7XG4gIH1cblxuICBwdWJsaWMgb3BlblBsb3REcmF3ZXIocGxvdElkOiBQbG90SWQpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIHRoaXMuZHJhd2VyID0geyBraW5kOiAncGxvdCcsIHBsb3RJZCB9O1xuICAgIHRoaXMucmVuZGVyKHRoaXMubGFzdFNuYXAsIHRydWUpO1xuICB9XG5cbiAgcHVibGljIG9wZW5QYXN0dXJlRHJhd2VyKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5kcmF3ZXIgPSB7IGtpbmQ6ICdwYXN0dXJlcycgfTtcbiAgICB0aGlzLnJlbmRlcih0aGlzLmxhc3RTbmFwLCB0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0RWwudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfSwgMzQwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzbmFwOiBTaW1TdGF0ZVNuYXBzaG90LCBmb3JjZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgLy8gQXZvaWQgcmVidWlsZGluZyBET00gZXZlcnkgYW5pbWF0aW9uIGZyYW1lIHdoZW4gb25seSBzZWFzb25Qcm9ncmVzcyB0aWNrc1xuICAgIGNvbnN0IGtleSA9IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgIHNjcmVlbjogc25hcC5zY3JlZW4sXG4gICAgICB5ZWFyOiBzbmFwLnllYXIsXG4gICAgICBzZWFzb246IHNuYXAuc2Vhc29uLFxuICAgICAgcGF1c2VkOiBzbmFwLnBhdXNlZCxcbiAgICAgIHRyZWFzdXJ5OiBzbmFwLnRyZWFzdXJ5LFxuICAgICAgdGlsZXM6IHNuYXAudGlsZXMsXG4gICAgICBoZXJkUmVzZXJ2ZXM6IHNuYXAuaGVyZFJlc2VydmVzLFxuICAgICAgd2ludGVyTmVlZDogc25hcC53aW50ZXJOZWVkLFxuICAgICAgcHJlc3RpZ2U6IHNuYXAucHJlc3RpZ2UsXG4gICAgICBwbG90czogc25hcC5wbG90cyxcbiAgICAgIGNhcmF2YW5BcnJpdmVkOiBzbmFwLmFjdGl2ZUNhcmF2YW4/LmFycml2ZWQgPz8gZmFsc2UsXG4gICAgICBoYXNPZmZlcjogQm9vbGVhbihzbmFwLnBlbmRpbmdDYXJhdmFuT2ZmZXIpLFxuICAgICAgdHV0b3JpYWxTdGVwOiBzbmFwLnR1dG9yaWFsU3RlcCxcbiAgICAgIHBvcHVwSWQ6IHNuYXAuYWN0aXZlUG9wdXA/LmlkID8/IG51bGwsXG4gICAgICBkZWJhdGVzOiBzbmFwLmNvbXBsZXRlZERlYmF0ZXMubGVuZ3RoLFxuICAgICAgZHJhd2VyOiB0aGlzLmRyYXdlcixcbiAgICAgIG11dGVkOiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSxcbiAgICB9KTtcblxuICAgIGlmICghZm9yY2UgJiYga2V5ID09PSB0aGlzLmxhc3RSZW5kZXJLZXkpIHtcbiAgICAgIGNvbnN0IGZpbGwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcjxIVE1MRWxlbWVudD4oJy5zZWFzb24tYmFyLWZpbGwnKTtcbiAgICAgIGlmIChmaWxsKSB7XG4gICAgICAgIGZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLnJvdW5kKHNuYXAuc2Vhc29uUHJvZ3Jlc3MgKiAxMDApfSVgO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmxhc3RSZW5kZXJLZXkgPSBrZXk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMucmVuZGVyVGl0bGVTY3JlZW4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBoZXJkU2FmZSA9IHNuYXAuaGVyZFJlc2VydmVzID49IHNuYXAud2ludGVyTmVlZDtcbiAgICBjb25zdCB0dXQgPSBzbmFwLnR1dG9yaWFsU3RlcCA8IFRVVE9SSUFMX1NURVBTLmxlbmd0aCA/IFRVVE9SSUFMX1NURVBTW3NuYXAudHV0b3JpYWxTdGVwXSA6IG51bGw7XG4gICAgY29uc3QgaXNXaW50ZXIgPSBzbmFwLnNlYXNvbiA9PT0gJ1dpbnRlcic7XG4gICAgY29uc3Qgc2Vhc29uSWNvbiA9XG4gICAgICBzbmFwLnNlYXNvbiA9PT0gJ1NwcmluZycgPyAnXHVEODNDXHVERjNGJyA6IHNuYXAuc2Vhc29uID09PSAnU3VtbWVyJyA/ICdcdTI2MDBcdUZFMEYnIDogc25hcC5zZWFzb24gPT09ICdBdXR1bW4nID8gJ1x1RDgzQ1x1REY0MicgOiAnXHUyNzQ0XHVGRTBGJztcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiaHVkLXRvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWNsdXN0ZXJcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic3RhdC1waWxsICR7dHV0Py5oaWdobGlnaHRUYXJnZXQgPT09ICdodWQnID8gJ2hpZ2hsaWdodC1wdWxzZScgOiAnJ31cIiBkYXRhLXRpcD1cImJ1ZGdldFwiIHRpdGxlPVwiVHJlYXN1cnkgKEdvbGQgRGluYXJzKVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWljb25cIj5cdUQ4M0VcdURFOTk8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtbWV0YVwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtbGFiZWxcIj5UcmVhc3VyeTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LXZhbHVlXCI+JHtzbmFwLnRyZWFzdXJ5fWc8L3NwYW4+XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInN0YXQtcGlsbCAke3R1dD8uaGlnaGxpZ2h0VGFyZ2V0ID09PSAnaHVkJyA/ICdoaWdobGlnaHQtcHVsc2UnIDogJyd9XCIgZGF0YS10aXA9XCJndWlsZFwiIHRpdGxlPVwiVHVycXVvaXNlIEdsYXplZCBUaWxlc1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWljb25cIj5cdUQ4M0RcdUREMzc8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtbWV0YVwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtbGFiZWxcIj5UaWxlczwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LXZhbHVlXCI+JHtzbmFwLnRpbGVzfTwvc3Bhbj5cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic3RhdC1waWxsICR7IWhlcmRTYWZlID8gJ3dhcm4nIDogJyd9ICR7dHV0Py5oaWdobGlnaHRUYXJnZXQgPT09ICdodWQnID8gJ2hpZ2hsaWdodC1wdWxzZScgOiAnJ31cIiBkYXRhLXRpcD1cInBhc3R1cmVfcmVzZXJ2ZVwiIHRpdGxlPVwiV2ludGVyIEhlcmQgUmVzZXJ2ZXNcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1pY29uXCI+XHVEODNEXHVEQzExPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LW1ldGFcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWxhYmVsXCI+SGVyZHMgKCR7aGVyZFNhZmUgPyAnU2FmZScgOiAnTmVlZCAnICsgc25hcC53aW50ZXJOZWVkfSk8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC12YWx1ZVwiPiR7c25hcC5oZXJkUmVzZXJ2ZXN9PC9zcGFuPlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzdGF0LXBpbGwgJHt0dXQ/LmhpZ2hsaWdodFRhcmdldCA9PT0gJ2h1ZCcgPyAnaGlnaGxpZ2h0LXB1bHNlJyA6ICcnfVwiIGRhdGEtdGlwPVwicHJlc3RpZ2VcIiB0aXRsZT1cIkNpdmljIFByZXN0aWdlIEdvYWxcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1pY29uXCI+XHVEODNEXHVERDRDPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LW1ldGFcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWxhYmVsXCI+UHJlc3RpZ2U8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC12YWx1ZVwiPiR7c25hcC5wcmVzdGlnZX0vJHtzbmFwLnByZXN0aWdlR29hbH08L3NwYW4+XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJodWQtY2x1c3RlclwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWFzb24tcGlsbCAke2lzV2ludGVyID8gJ3dpbnRlcicgOiAnJ31cIj5cbiAgICAgICAgICAgIDxzcGFuPiR7c2Vhc29uSWNvbn08L3NwYW4+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1tZXRhXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1sYWJlbFwiPiR7c25hcC5zZWFzb259ICR7c25hcC55ZWFyfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNlYXNvbi1iYXItd3JhcFwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWFzb24tYmFyLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7TWF0aC5yb3VuZChzbmFwLnNlYXNvblByb2dyZXNzICogMTAwKX0lXCI+PC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tY29tcGFjdFwiIGRhdGEtYWN0aW9uPVwidG9nZ2xlLXBhdXNlXCIgYXJpYS1sYWJlbD1cIlBhdXNlIG9yIFJlc3VtZVwiPiR7c25hcC5wYXVzZWQgPyAnXHUyNUI2JyA6ICdcdTIzRjgnfTwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWNvbXBhY3QgYnRuLWdvbGRcIiBkYXRhLWFjdGlvbj1cIm5leHQtc2Vhc29uXCI+TmV4dCBTZWFzb24gXHUyM0VEPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tY29tcGFjdFwiIGRhdGEtYWN0aW9uPVwidG9nZ2xlLW11dGVcIiBhcmlhLWxhYmVsPVwiVG9nZ2xlIE11c2ljIGFuZCBTb3VuZFwiPiR7dGhpcy5hdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnfTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiaHVkLWJvdHRvbVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWRvY2tcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuICR7dHV0Py5oaWdobGlnaHRUYXJnZXQgPT09ICdwbG90JyA/ICdoaWdobGlnaHQtcHVsc2UnIDogJyd9XCIgZGF0YS1kcmF3ZXI9XCJwcm9qZWN0c1wiPlx1RDgzQ1x1REZEQiBQcm9qZWN0czwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gJHt0dXQ/LmhpZ2hsaWdodFRhcmdldCA9PT0gJ3Bhc3R1cmUnID8gJ2hpZ2hsaWdodC1wdWxzZScgOiAnJ31cIiBkYXRhLWRyYXdlcj1cInBhc3R1cmVzXCI+XHVEODNDXHVERjNFIFBhc3R1cmVzPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0blwiIGRhdGEtZHJhd2VyPVwic2Nob2xhcnNcIj5cdUQ4M0RcdURDREMgU2Nob2xhcnM8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuXCIgZGF0YS1kcmF3ZXI9XCJnbG9zc2FyeVwiPlx1RDgzRFx1RENENiBHbG9zc2FyeTwvYnV0dG9uPlxuICAgICAgICAgICR7XG4gICAgICAgICAgICBzbmFwLmFjdGl2ZUNhcmF2YW4/LmFycml2ZWRcbiAgICAgICAgICAgICAgPyBgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZ29sZCBoaWdobGlnaHQtcHVsc2VcIiBkYXRhLWFjdGlvbj1cIm9wZW4tY2FyYXZhblwiPlx1RDgzRFx1REMyQSBDYXJhdmFuITwvYnV0dG9uPmBcbiAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgIH1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgICR7dHV0ID8gdGhpcy5yZW5kZXJUdXRvcmlhbENhcmQodHV0KSA6ICcnfVxuICAgICAgPC9kaXY+XG5cbiAgICAgICR7dGhpcy5yZW5kZXJEcmF3ZXIoc25hcCl9XG4gICAgICAke3NuYXAuYWN0aXZlUG9wdXAgPyB0aGlzLnJlbmRlckNvbmNlcHRNb2RhbChzbmFwKSA6ICcnfVxuICAgICAgJHshc25hcC5hY3RpdmVQb3B1cCAmJiBzbmFwLnBlbmRpbmdDYXJhdmFuT2ZmZXIgPyB0aGlzLnJlbmRlckNhcmF2YW5Nb2RhbChzbmFwKSA6ICcnfVxuICAgICAgJHtzbmFwLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInID8gdGhpcy5yZW5kZXJFbmRNb2RhbChzbmFwKSA6ICcnfVxuICAgIGA7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoc25hcCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRpdGxlU2NyZWVuKCk6IHZvaWQge1xuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWNhcmRcIj5cbiAgICAgICAgICA8aW1nIGNsYXNzPVwidGl0bGUtZW1ibGVtXCIgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvdml6aWVyX3BvcnRyYWl0LnBuZ1wiIGFsdD1cIkltcGVyaWFsIFZpemllciBvZiBTYW1hcmthbmRcIiAvPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1raWNrZXJcIj5TYW1hcmthbmQgXHUyMDIyIFllYXIgMTM3OCBcdTIwMjIgVGltdXJpZCBTaWxrIFJvYWQ8L2Rpdj5cbiAgICAgICAgICA8aDEgY2xhc3M9XCJ0aXRsZS1oZWFkaW5nXCI+Vml6aWVyIG9mIFNhbWFya2FuZDwvaDE+XG4gICAgICAgICAgPHAgY2xhc3M9XCJ0aXRsZS1zdWJcIj5cbiAgICAgICAgICAgIFRyYW5zZm9ybSBTYW1hcmthbmQgaW50byBhIGdsb3Jpb3VzIFNpbGsgUm9hZCBuZXh1cyEgQmFsYW5jZSB0dXJxdW9pc2UtdGlsZWQgY2l2aWMgbW9udW1lbnRzLFxuICAgICAgICAgICAgc2Nob2xhciBwYXRyb25hZ2UsIG1lcmNoYW50IGNhcmF2YW5zLCBhbmQgd2ludGVyIHN0ZXBwZSBoZXJkIHJlc2VydmVzIGFjcm9zcyBUcmFuc294aWFuYS5cbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLXBpbGxhcnNcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXJcIj48Yj5cdUQ4M0NcdURGREIgQ2l2aWMgQnVkZ2V0PC9iPkZpcmUgdHVycXVvaXNlIHRpbGVzIGFuZCBjb25zdHJ1Y3QgaWNvbmljIGRvbWVzLjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhclwiPjxiPlx1RDgzRFx1REMyQSBTaWxrIFJvYWQgVHJhZGU8L2I+TmVnb3RpYXRlIGZhaXIgdGFyaWZmcyBhbmQgdHJpYnV0ZSB3aXRoIGNhcmF2YW5zLjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhclwiPjxiPlx1Mjc0NFx1RkUwRiBXaW50ZXIgUmVzZXJ2ZXM8L2I+U3RvY2twaWxlIHN0ZXBwZSBoZXJkcyBiZWZvcmUgYmxpenphcmRzIHN0cmlrZS48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1nb2xkXCIgaWQ9XCJidG4tc3RhcnQtZ2FtZVwiIHN0eWxlPVwid2lkdGg6MTAwJTsgZm9udC1zaXplOjE3cHg7IG1pbi1oZWlnaHQ6NTBweDtcIj5cbiAgICAgICAgICAgIEJlZ2luIFJ1bGUgYXMgSW1wZXJpYWwgVml6aWVyXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IHN0YXJ0QnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3I8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcjYnRuLXN0YXJ0LWdhbWUnKTtcbiAgICBzdGFydEJ0bj8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUdXRvcmlhbENhcmQodHV0OiAodHlwZW9mIFRVVE9SSUFMX1NURVBTKVtudW1iZXJdKTogc3RyaW5nIHtcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWNhcmRcIj5cbiAgICAgICAgPGltZyBjbGFzcz1cInR1dG9yaWFsLXBvcnRyYWl0XCIgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvdml6aWVyX3BvcnRyYWl0LnBuZ1wiIGFsdD1cIlZpemllciBHdWlkZVwiIC8+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC1ib2R5XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLXN0ZXAtdGFnXCI+R3VpZGVkIFR1dG9yaWFsIFx1MjAyMiBTdGVwICR7dHV0LnN0ZXAgKyAxfSBvZiAke1RVVE9SSUFMX1NURVBTLmxlbmd0aH08L2Rpdj5cbiAgICAgICAgICA8aDMgY2xhc3M9XCJ0dXRvcmlhbC10aXRsZVwiPiR7dHV0LnRpdGxlfTwvaDM+XG4gICAgICAgICAgPHAgY2xhc3M9XCJ0dXRvcmlhbC10ZXh0XCI+JHt0dXQuYm9keX08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWFjdGlvbnNcIj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIHR1dC5zdGVwID09PSAwXG4gICAgICAgICAgICAgICAgPyBgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeSBidG4tY29tcGFjdFwiIGRhdGEtYWN0aW9uPVwidHV0LW5leHRcIj5OZXh0IFN0ZXAgXHUyMTkyPC9idXR0b24+YFxuICAgICAgICAgICAgICAgIDogYDxzcGFuIGNsYXNzPVwiYmFkZ2UgZ29sZFwiPkdvYWw6ICR7dHV0Lm9iamVjdGl2ZVRleHR9PC9zcGFuPmBcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWNvbXBhY3RcIiBkYXRhLWFjdGlvbj1cInR1dC1za2lwXCI+U2tpcCBUdXRvcmlhbDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRyYXdlcihzbmFwOiBTaW1TdGF0ZVNuYXBzaG90KTogc3RyaW5nIHtcbiAgICBpZiAodGhpcy5kcmF3ZXIua2luZCA9PT0gJ25vbmUnKSByZXR1cm4gJyc7XG5cbiAgICBpZiAodGhpcy5kcmF3ZXIua2luZCA9PT0gJ3Bsb3QnKSB7XG4gICAgICBjb25zdCBkZWYgPSBQTE9UX0RFRklOSVRJT05TW3RoaXMuZHJhd2VyLnBsb3RJZF07XG4gICAgICBjb25zdCBydCA9IHNuYXAucGxvdHNbdGhpcy5kcmF3ZXIucGxvdElkXTtcbiAgICAgIGNvbnN0IG5leHQgPSBkZWYubGV2ZWxzW3J0LmxldmVsXTtcbiAgICAgIGNvbnN0IGN1cnJlbnQgPSBydC5sZXZlbCA+IDAgPyBkZWYubGV2ZWxzW3J0LmxldmVsIC0gMV0gOiBudWxsO1xuICAgICAgY29uc3QgY2FuQWZmb3JkID0gbmV4dCA/IHNuYXAudHJlYXN1cnkgPj0gbmV4dC5nb2xkQ29zdCAmJiBzbmFwLnRpbGVzID49IG5leHQudGlsZUNvc3QgOiBmYWxzZTtcblxuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1wYW5lbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItaGVhZGVyXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8aDMgY2xhc3M9XCJkcmF3ZXItdGl0bGVcIj4ke2RlZi5uYW1lfTwvaDM+XG4gICAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTJweDsgY29sb3I6dmFyKC0tdHVycXVvaXNlLWJyaWdodCk7XCI+JHtkZWYuc3VidGl0bGV9IFx1MjAyMiBMZXZlbCAke3J0LmxldmVsfS8zPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWNvbXBhY3RcIiBkYXRhLWFjdGlvbj1cImNsb3NlLWRyYXdlclwiPlx1MjcxNTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwiZHJhd2VyLWRlc2NcIj4ke2RlZi5kZXNjcmlwdGlvbn08L3A+XG4gICAgICAgICAgJHtjdXJyZW50ID8gYDxkaXYgY2xhc3M9XCJiYWRnZVwiIHN0eWxlPVwibWFyZ2luLWJvdHRvbTo4cHg7XCI+Q3VycmVudDogJHtjdXJyZW50LnN1bW1hcnl9PC9kaXY+YCA6ICcnfVxuICAgICAgICAgICR7XG4gICAgICAgICAgICBuZXh0XG4gICAgICAgICAgICAgID8gYFxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTNweDsgY29sb3I6dmFyKC0tZ29sZC1icmlnaHQpOyBtYXJnaW4tdG9wOjZweDtcIj5cbiAgICAgICAgICAgICAgICAgIE5leHQgUHJvamVjdDogPGI+JHtuZXh0LnRpdGxlfTwvYj4gKCske25leHQucHJlc3RpZ2VHYWlufSBQcmVzdGlnZSlcbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEyLjVweDsgY29sb3I6dmFyKC0tcGFyY2htZW50KTsgbWFyZ2luLXRvcDoycHg7XCI+JHtuZXh0LnN1bW1hcnl9PC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvc3Qtcm93XCI+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJhZGdlICR7c25hcC50cmVhc3VyeSA+PSBuZXh0LmdvbGRDb3N0ID8gJ2dvbGQnIDogJ3Nob3J0J31cIj5cdUQ4M0VcdURFOTkgJHtuZXh0LmdvbGRDb3N0fSBHb2xkPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgICAgICAgbmV4dC50aWxlQ29zdCA+IDBcbiAgICAgICAgICAgICAgICAgICAgICA/IGA8c3BhbiBjbGFzcz1cImJhZGdlICR7c25hcC50aWxlcyA+PSBuZXh0LnRpbGVDb3N0ID8gJ3RpbGUnIDogJ3Nob3J0J31cIj5cdUQ4M0RcdUREMzcgJHtuZXh0LnRpbGVDb3N0fSBUaWxlczwvc3Bhbj5gXG4gICAgICAgICAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBzdHlsZT1cIndpZHRoOjEwMCU7XCIgZGF0YS1idWlsZD1cIiR7ZGVmLmlkfVwiICR7Y2FuQWZmb3JkID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICAgICAgICAgICR7cnQubGV2ZWwgPT09IDAgPyAnQ29uc3RydWN0JyA6ICdVcGdyYWRlJ30gJHtkZWYubmFtZX1cbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgYFxuICAgICAgICAgICAgICA6IGA8ZGl2IGNsYXNzPVwiYmFkZ2UgZ29sZFwiPlx1MjYwNSBNYXN0ZXJ3b3JrIENvbXBsZXRlITwvZGl2PmBcbiAgICAgICAgICB9XG4gICAgICAgICAgJHtcbiAgICAgICAgICAgIGRlZi5pZCA9PT0gJ2tpbG4nICYmIHJ0LmxldmVsID4gMFxuICAgICAgICAgICAgICA/IGBcbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1nb2xkXCIgc3R5bGU9XCJ3aWR0aDoxMDAlOyBtYXJnaW4tdG9wOjhweDtcIiBkYXRhLWFjdGlvbj1cImJvb3N0LWtpbG5cIiAke1xuICAgICAgICAgICAgICAgICAgcnQuZ3VpbGRCb29zdGVkIHx8IHNuYXAudHJlYXN1cnkgPCAxNSA/ICdkaXNhYmxlZCcgOiAnJ1xuICAgICAgICAgICAgICAgIH0+XG4gICAgICAgICAgICAgICAgICAke3J0Lmd1aWxkQm9vc3RlZCA/ICdcdTI3MTMgQnVpbGRlciBHdWlsZCBCb29zdCBBY3RpdmUgKDJ4IFRpbGVzKScgOiAnXHVEODNEXHVERDI1IEJvb3N0IEJ1aWxkZXIgR3VpbGQgKDE1ZyBcdTIxOTIgMnggVGlsZXMpJ31cbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgYFxuICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgfVxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZWFsLXdvcmxkLWJveFwiIHN0eWxlPVwibWFyZ2luLXRvcDoxMHB4OyBtYXJnaW4tYm90dG9tOjA7XCI+XG4gICAgICAgICAgICA8c3Ryb25nPlJlYWwtV29ybGQgQ29ubmVjdGlvbjwvc3Ryb25nPlxuICAgICAgICAgICAgJHtkZWYucmVhbFdvcmxkTm90ZX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmRyYXdlci5raW5kID09PSAncHJvamVjdHMnKSB7XG4gICAgICBjb25zdCBpdGVtcyA9IChPYmplY3Qua2V5cyhQTE9UX0RFRklOSVRJT05TKSBhcyBQbG90SWRbXSlcbiAgICAgICAgLm1hcCgocGlkKSA9PiB7XG4gICAgICAgICAgY29uc3QgZGVmID0gUExPVF9ERUZJTklUSU9OU1twaWRdO1xuICAgICAgICAgIGNvbnN0IHJ0ID0gc25hcC5wbG90c1twaWRdO1xuICAgICAgICAgIGNvbnN0IG5leHQgPSBkZWYubGV2ZWxzW3J0LmxldmVsXTtcbiAgICAgICAgICBjb25zdCBjb3N0VGV4dCA9IG5leHQgPyBgJHtuZXh0LmdvbGRDb3N0fWcke25leHQudGlsZUNvc3QgPiAwID8gYCArICR7bmV4dC50aWxlQ29zdH10YCA6ICcnfWAgOiAnTWF4IEx2LjMnO1xuICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGNob2ljZS1idG5cIiBkYXRhLW9wZW4tcGxvdD1cIiR7cGlkfVwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1tYWluXCI+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjaG9pY2UtdGl0bGVcIj4ke2RlZi5uYW1lfSAoTHYuJHtydC5sZXZlbH0pPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLXN1YlwiPiR7bmV4dCA/IG5leHQudGl0bGUgOiAnTWFzdGVyd29yayBDb21wbGV0ZSd9PC9zcGFuPlxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmFkZ2UgZ29sZFwiPiR7Y29zdFRleHR9PC9zcGFuPlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgYDtcbiAgICAgICAgfSlcbiAgICAgICAgLmpvaW4oJycpO1xuXG4gICAgICByZXR1cm4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhd2VyLXBhbmVsXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxoMyBjbGFzcz1cImRyYXdlci10aXRsZVwiPkNpdmljIE1vbnVtZW50IFByb2plY3RzPC9oMz5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWNvbXBhY3RcIiBkYXRhLWFjdGlvbj1cImNsb3NlLWRyYXdlclwiPlx1MjcxNTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwiZHJhd2VyLWRlc2NcIj5TZWxlY3QgYSBkaXN0cmljdCBwbG90IGluIFNhbWFya2FuZCB0byBidWlsZCBvciB1cGdyYWRlIHVuZGVyIHlvdXIgY2l0eSBidWRnZXQuPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2Utc3RhY2tcIj4ke2l0ZW1zfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZHJhd2VyLmtpbmQgPT09ICdwYXN0dXJlcycpIHtcbiAgICAgIGNvbnN0IGNvc3QgPSB0aGlzLnNpbS5nZXRQYXN0dXJlQ29zdCgpO1xuICAgICAgY29uc3Qgc2FmZSA9IHNuYXAuaGVyZFJlc2VydmVzID49IHNuYXAud2ludGVyTmVlZDtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItcGFuZWxcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhd2VyLWhlYWRlclwiPlxuICAgICAgICAgICAgPGgzIGNsYXNzPVwiZHJhd2VyLXRpdGxlXCI+VHJhbnNveGlhbmEgU3RlcHBlIFBhc3R1cmVzPC9oMz5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWNvbXBhY3RcIiBkYXRhLWFjdGlvbj1cImNsb3NlLWRyYXdlclwiPlx1MjcxNTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwiZHJhd2VyLWRlc2NcIj5cbiAgICAgICAgICAgIFN0ZXBwZSBoZXJkZXJzIGdyYXplIGhvcnNlcyBhbmQgc2hlZXAgYWNyb3NzIHRoZSBaYXJhZnNoYW4gdmFsbGV5LiBTdG9ja3BpbGUgaGF5IGFuZCBoZXJkcyBiZWZvcmUgV2ludGVyIEJsaXp6YXJkcyBhcnJpdmUhXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb3N0LXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJiYWRnZSAke3NhZmUgPyAndGlsZScgOiAnc2hvcnQnfVwiPkN1cnJlbnQgSGVyZHM6ICR7c25hcC5oZXJkUmVzZXJ2ZXN9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJiYWRnZSBnb2xkXCI+V2ludGVyIE5lZWQ6ICR7c25hcC53aW50ZXJOZWVkfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgc3R5bGU9XCJ3aWR0aDoxMDAlO1wiIGRhdGEtYWN0aW9uPVwiYm9sc3Rlci1wYXN0dXJlXCIgJHtcbiAgICAgICAgICAgIHNuYXAudHJlYXN1cnkgPCBjb3N0ID8gJ2Rpc2FibGVkJyA6ICcnXG4gICAgICAgICAgfT5cbiAgICAgICAgICAgIFx1RDgzRFx1REMxMSBTdG9ja3BpbGUgV2ludGVyIFJlc2VydmVzICgke2Nvc3R9ZyBcdTIxOTIgKzEyIEhlcmRzKVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZWFsLXdvcmxkLWJveFwiIHN0eWxlPVwibWFyZ2luLXRvcDoxMHB4OyBtYXJnaW4tYm90dG9tOjA7XCI+XG4gICAgICAgICAgICA8c3Ryb25nPlJlYWwtV29ybGQgQ29ubmVjdGlvbjwvc3Ryb25nPlxuICAgICAgICAgICAgU2Vhc29uYWwgc3RvY2twaWxpbmcgd29ya3MgbGlrZSBlbWVyZ2VuY3kgcHJlcGFyZWRuZXNzXHUyMDE0c2F2aW5nIGZvb2QsIHdhdGVyLCBhbmQgZnVuZHMgYWhlYWQgb2Ygd2ludGVyIHN0b3JtcyBrZWVwcyBldmVyeW9uZSBzYWZlLlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZHJhd2VyLmtpbmQgPT09ICdzY2hvbGFycycpIHtcbiAgICAgIGNvbnN0IG1hZHJhc2FEaXNjb3VudCA9IHNuYXAucGxvdHMubWFkcmFzYS5sZXZlbCAqIDU7XG4gICAgICBjb25zdCBjYXJkcyA9IERFQkFURV9UT1BJQ1MubWFwKCh0KSA9PiB7XG4gICAgICAgIGNvbnN0IGRvbmUgPSBzbmFwLmNvbXBsZXRlZERlYmF0ZXMuaW5jbHVkZXModC5pZCk7XG4gICAgICAgIGNvbnN0IGNvc3QgPSBNYXRoLm1heCgxNSwgdC5nb2xkQ29zdCAtIG1hZHJhc2FEaXNjb3VudCk7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZvY2FiLWl0ZW1cIj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7IGp1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuOyBhbGlnbi1pdGVtczpjZW50ZXI7IGdhcDo4cHg7XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidm9jYWItdGVybVwiPiR7dC50aXRsZX08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmFkZ2UgdGlsZVwiPiske3QucHJlc3RpZ2VHYWlufSBQcmVzdGlnZTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPHAgY2xhc3M9XCJ2b2NhYi1kZWZcIj4ke3QuZGVzY3JpcHRpb259PC9wPlxuICAgICAgICAgICAgPHAgY2xhc3M9XCJ2b2NhYi1yZWFsXCI+Qm9udXM6ICR7dC5ib251c0xhYmVsfTwvcD5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWdvbGQgYnRuLWNvbXBhY3RcIiBzdHlsZT1cIm1hcmdpbi10b3A6N3B4OyB3aWR0aDoxMDAlO1wiIGRhdGEtZGViYXRlPVwiJHt0LmlkfVwiICR7XG4gICAgICAgICAgICAgIGRvbmUgfHwgc25hcC50cmVhc3VyeSA8IGNvc3QgPyAnZGlzYWJsZWQnIDogJydcbiAgICAgICAgICAgIH0+XG4gICAgICAgICAgICAgICR7ZG9uZSA/ICdcdTI3MTMgRGViYXRlIEhvc3RlZCcgOiBgU3BvbnNvciBEZWJhdGUgKCR7Y29zdH0gR29sZCBEaW5hcnMpYH1cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgfSkuam9pbignJyk7XG5cbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItcGFuZWxcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhd2VyLWhlYWRlclwiPlxuICAgICAgICAgICAgPGgzIGNsYXNzPVwiZHJhd2VyLXRpdGxlXCI+U2Nob2xhciBQYXRyb25hZ2UgJiBEZWJhdGVzPC9oMz5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWNvbXBhY3RcIiBkYXRhLWFjdGlvbj1cImNsb3NlLWRyYXdlclwiPlx1MjcxNTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwiZHJhd2VyLWRlc2NcIj5cbiAgICAgICAgICAgIEZ1bmQgc2Nob2xhciBkZWJhdGVzIHRvIGVhcm4gQ2l2aWMgUHJlc3RpZ2UgYW5kIHBlcm1hbmVudCBjaXR5IGJvbnVzZXMuXG4gICAgICAgICAgICAke21hZHJhc2FEaXNjb3VudCA+IDAgPyBgPGI+TWFkcmFzYSBEaXNjb3VudDogLSR7bWFkcmFzYURpc2NvdW50fWchPC9iPmAgOiAnJ31cbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZvY2FiLWxpc3RcIj4ke2NhcmRzfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZHJhd2VyLmtpbmQgPT09ICdnbG9zc2FyeScpIHtcbiAgICAgIGNvbnN0IHRlcm1zID0gR0xPU1NBUllfVEVSTVMubWFwKFxuICAgICAgICAoZykgPT4gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2b2NhYi1pdGVtXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidm9jYWItdGVybVwiPiR7Zy50ZXJtfTwvZGl2PlxuICAgICAgICAgICAgPHAgY2xhc3M9XCJ2b2NhYi1kZWZcIj4ke2cucGxhaW5EZWZpbml0aW9ufTwvcD5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwidm9jYWItcmVhbFwiPiR7Zy5yZWFsV29ybGRMaW5rfTwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYFxuICAgICAgKS5qb2luKCcnKTtcblxuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1wYW5lbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItaGVhZGVyXCI+XG4gICAgICAgICAgICA8aDMgY2xhc3M9XCJkcmF3ZXItdGl0bGVcIj5LXHUyMDEzMTIgR2xvc3NhcnkgJiBSZWFsLVdvcmxkIEd1aWRlPC9oMz5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWNvbXBhY3RcIiBkYXRhLWFjdGlvbj1cImNsb3NlLWRyYXdlclwiPlx1MjcxNTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwiZHJhd2VyLWRlc2NcIj5QbGFpbi1sYW5ndWFnZSBkZWZpbml0aW9ucyBvZiBoaXN0b3JpY2FsIGFuZCBidWRnZXRpbmcgdGVybXMgdXNlZCBpbiBTYW1hcmthbmQuPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2b2NhYi1saXN0XCI+JHt0ZXJtc308L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIHJldHVybiAnJztcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ29uY2VwdE1vZGFsKHNuYXA6IFNpbVN0YXRlU25hcHNob3QpOiBzdHJpbmcge1xuICAgIGNvbnN0IHAgPSBzbmFwLmFjdGl2ZVBvcHVwITtcbiAgICBjb25zdCB2b2NhYkh0bWwgPSBwLnZvY2FiSWRzXG4gICAgICAubWFwKCh2aWQpID0+IEdMT1NTQVJZX1RFUk1TLmZpbmQoKGcpID0+IGcuaWQgPT09IHZpZCkpXG4gICAgICAuZmlsdGVyKChnKTogZyBpcyBOb25OdWxsYWJsZTx0eXBlb2YgZz4gPT4gQm9vbGVhbihnKSlcbiAgICAgIC5tYXAoXG4gICAgICAgIChnKSA9PiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZvY2FiLWl0ZW1cIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidm9jYWItdGVybVwiPiR7Zy50ZXJtfTo8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInZvY2FiLWRlZlwiPiAke2cucGxhaW5EZWZpbml0aW9ufTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1oZWFkXCI+XG4gICAgICAgICAgICA8aW1nIGNsYXNzPVwibW9kYWwtcG9ydHJhaXRcIiBzcmM9XCJhc3NldHMvc3ByaXRlcy92aXppZXJfcG9ydHJhaXQucG5nXCIgYWx0PVwiSW1wZXJpYWwgVml6aWVyXCIgLz5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1raWNrZXJcIj4ke3Aua2lja2VyfTwvZGl2PlxuICAgICAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7cC50aXRsZX08L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1ib2R5XCI+JHtwLmJvZHl9PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZWFsLXdvcmxkLWJveFwiPlxuICAgICAgICAgICAgPHN0cm9uZz5SZWFsLVdvcmxkIENvbm5lY3Rpb248L3N0cm9uZz5cbiAgICAgICAgICAgICR7cC5yZWFsV29ybGR9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgJHt2b2NhYkh0bWwgPyBgPGRpdiBjbGFzcz1cInZvY2FiLWxpc3RcIj4ke3ZvY2FiSHRtbH08L2Rpdj5gIDogJyd9XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZ29sZFwiIHN0eWxlPVwid2lkdGg6MTAwJTtcIiBkYXRhLWFjdGlvbj1cImRpc21pc3MtcG9wdXBcIj5cbiAgICAgICAgICAgIEdvdCBJdCBcdTIwMTQgQ29udGludWUgUnVsaW5nXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ2FyYXZhbk1vZGFsKHNuYXA6IFNpbVN0YXRlU25hcHNob3QpOiBzdHJpbmcge1xuICAgIGNvbnN0IG9mZmVyID0gc25hcC5wZW5kaW5nQ2FyYXZhbk9mZmVyITtcbiAgICBjb25zdCBjaG9pY2VzSHRtbCA9IG9mZmVyLmNob2ljZXNcbiAgICAgIC5tYXAoKGMpID0+IHtcbiAgICAgICAgY29uc3QgZ29sZENoYW5nZSA9IGMuZ29sZERlbHRhICsgKGMuZ29sZERlbHRhID4gMCA/IHNuYXAuYm9udXNlcy50cmFkZUJvbnVzIDogMCk7XG4gICAgICAgIGNvbnN0IGNhbkFmZm9yZCA9IHNuYXAudHJlYXN1cnkgKyBnb2xkQ2hhbmdlID49IDA7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBjaG9pY2UtYnRuXCIgZGF0YS1jYXJhdmFuLWNob2ljZT1cIiR7Yy5pZH1cIiAke2NhbkFmZm9yZCA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1tYWluXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLXRpdGxlXCI+JHtjLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjaG9pY2Utc3ViXCI+JHtjLmRlc2NyaXB0aW9ufSR7XG4gICAgICAgICAgICAgICAgYy5nb2xkRGVsdGEgPiAwICYmIHNuYXAuYm9udXNlcy50cmFkZUJvbnVzID4gMCA/IGAgKCske3NuYXAuYm9udXNlcy50cmFkZUJvbnVzfWcgTGVkZ2VyIEJvbnVzKWAgOiAnJ1xuICAgICAgICAgICAgICB9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1zdWJcIiBzdHlsZT1cImNvbG9yOnZhcigtLXR1cnF1b2lzZS1icmlnaHQpOyBtYXJnaW4tdG9wOjJweDtcIj5cdUQ4M0RcdURDQTEgJHtjLnJlYWxXb3JsZExlc3Nvbn08L3NwYW4+XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1oZWFkXCI+XG4gICAgICAgICAgICA8aW1nIGNsYXNzPVwibW9kYWwtcG9ydHJhaXRcIiBzcmM9XCJhc3NldHMvc3ByaXRlcy9jYXJhdmFuLnBuZ1wiIGFsdD1cIlNpbGsgUm9hZCBDYXJhdmFuXCIgLz5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1raWNrZXJcIj5TaWxrIFJvYWQgRGlwbG9tYWN5IFx1MjAyMiAke29mZmVyLm9yaWdpbn08L2Rpdj5cbiAgICAgICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke29mZmVyLnRpdGxlfTwvaDI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj4ke29mZmVyLnN0b3J5fSBDaG9vc2UgaG93IFNhbWFya2FuZCB3ZWxjb21lcyB0aGlzIGNhcmF2YW46PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2Utc3RhY2tcIj4ke2Nob2ljZXNIdG1sfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZE1vZGFsKHNuYXA6IFNpbVN0YXRlU25hcHNob3QpOiBzdHJpbmcge1xuICAgIGNvbnN0IGlzV2luID0gc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JztcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRcIj5cbiAgICAgICAgICAgIDxpbWcgY2xhc3M9XCJtb2RhbC1wb3J0cmFpdFwiIHNyYz1cImFzc2V0cy9zcHJpdGVzL3Zpemllcl9wb3J0cmFpdC5wbmdcIiBhbHQ9XCJJbXBlcmlhbCBWaXppZXJcIiAvPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWtpY2tlclwiPiR7aXNXaW4gPyAnSW1wZXJpYWwgQ2hyb25pY2xlIFx1MjAyMiBWaWN0b3J5IScgOiAnSW1wZXJpYWwgQ2hyb25pY2xlIFx1MjAyMiBIYXJkIFdpbnRlcid9PC9kaXY+XG4gICAgICAgICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtpc1dpbiA/ICdKZXdlbCBvZiB0aGUgU2lsayBSb2FkIScgOiAnQSBMZXNzb24gZnJvbSB0aGUgU3RlcHBlJ308L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1ib2R5XCI+JHtzbmFwLmVuZFJlYXNvbn08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXRzLWdyaWRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxkaXYgY2xhc3M9XCJiaWdcIj4ke3NuYXAucHJlc3RpZ2V9PC9kaXY+PGRpdiBjbGFzcz1cImxibFwiPkNpdmljIFByZXN0aWdlPC9kaXY+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48ZGl2IGNsYXNzPVwiYmlnXCI+JHtzbmFwLnN0YXRzLm1vbnVtZW50c0J1aWx0fTwvZGl2PjxkaXYgY2xhc3M9XCJsYmxcIj5Qcm9qZWN0cyBDb21wbGV0ZWQ8L2Rpdj48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxkaXYgY2xhc3M9XCJiaWdcIj4ke3NuYXAuc3RhdHMud2ludGVyc1N1cnZpdmVkfTwvZGl2PjxkaXYgY2xhc3M9XCJsYmxcIj5XaW50ZXJzIFN1cnZpdmVkPC9kaXY+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48ZGl2IGNsYXNzPVwiYmlnXCI+JHtzbmFwLnN0YXRzLmNhcmF2YW5zV2VsY29tZWR9PC9kaXY+PGRpdiBjbGFzcz1cImxibFwiPkNhcmF2YW5zIFdlbGNvbWVkPC9kaXY+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlYWwtd29ybGQtYm94XCI+XG4gICAgICAgICAgICA8c3Ryb25nPlJlYWwtV29ybGQgUmVmbGVjdGlvbjogQnVkZ2V0aW5nLCBTdG9ja3BpbGluZyAmIENpdmljIFBsYW5uaW5nPC9zdHJvbmc+XG4gICAgICAgICAgICBSdW5uaW5nIFNhbWFya2FuZCBtaXJyb3JzIHJlYWwtd29ybGQgY2l0eSBwbGFubmluZzogYmFsYW5jaW5nIGEgPGI+YnVkZ2V0PC9iPiBtZWFucyBpbnZlc3RpbmcgaW4gc3RlYWR5IGluY29tZSAobGlrZSB0aGUgR3JhbmQgQmF6YWFyIGFuZCBUaWxlIEtpbG5zKSwgc2V0dGluZyBhc2lkZSA8Yj5lbWVyZ2VuY3kgcmVzZXJ2ZXM8L2I+IGJlZm9yZSBoYXJzaCB3aW50ZXJzIGFycml2ZSwgYW5kIHN1cHBvcnRpbmcgPGI+ZWR1Y2F0aW9uIGFuZCBjdWx0dXJlPC9iPiBzbyB0aGUgd2hvbGUgY29tbXVuaXR5IHRocml2ZXMuXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZ29sZFwiIHN0eWxlPVwid2lkdGg6MTAwJTtcIiBkYXRhLWFjdGlvbj1cInJlc3RhcnQtZ2FtZVwiPlxuICAgICAgICAgICAgUnVsZSBTYW1hcmthbmQgQWdhaW5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKHNuYXA6IFNpbVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXRpcF0nKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHRlcm1JZCA9IGVsLmRhdGFzZXQudGlwO1xuICAgICAgICBjb25zdCB0ZXJtID0gR0xPU1NBUllfVEVSTVMuZmluZCgoZykgPT4gZy5pZCA9PT0gdGVybUlkKTtcbiAgICAgICAgaWYgKHRlcm0pIHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgICAgdGhpcy5zaG93VG9hc3QoYCR7dGVybS50ZXJtfTogJHt0ZXJtLnBsYWluRGVmaW5pdGlvbn1gKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLWRyYXdlcl0nKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICBjb25zdCBraW5kID0gZWwuZGF0YXNldC5kcmF3ZXIgYXMgJ3Byb2plY3RzJyB8ICdwYXN0dXJlcycgfCAnc2Nob2xhcnMnIHwgJ2dsb3NzYXJ5JztcbiAgICAgICAgaWYgKHRoaXMuZHJhd2VyLmtpbmQgPT09IGtpbmQpIHtcbiAgICAgICAgICB0aGlzLmRyYXdlciA9IHsga2luZDogJ25vbmUnIH07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5kcmF3ZXIgPSB7IGtpbmQgfTtcbiAgICAgICAgICBpZiAoa2luZCA9PT0gJ3NjaG9sYXJzJykge1xuICAgICAgICAgICAgdGhpcy5zaW0udHJpZ2dlckNvbmNlcHRQb3B1cCgnc2Nob2xhcicpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1vcGVuLXBsb3RdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBwaWQgPSBlbC5kYXRhc2V0Lm9wZW5QbG90IGFzIFBsb3RJZDtcbiAgICAgICAgdGhpcy5vcGVuUGxvdERyYXdlcihwaWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLWJ1aWxkXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgcGlkID0gZWwuZGF0YXNldC5idWlsZCBhcyBQbG90SWQ7XG4gICAgICAgIHRoaXMuc2ltLmJ1aWxkT3JVcGdyYWRlUGxvdChwaWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLWRlYmF0ZV0nKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGlkID0gZWwuZGF0YXNldC5kZWJhdGUhO1xuICAgICAgICB0aGlzLnNpbS5ob3N0U2Nob2xhckRlYmF0ZShpZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtY2FyYXZhbi1jaG9pY2VdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBjaWQgPSBlbC5kYXRhc2V0LmNhcmF2YW5DaG9pY2UhO1xuICAgICAgICB0aGlzLnNpbS5yZXNvbHZlQ2FyYXZhbkNob2ljZShjaWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBvbkFjdGlvbiA9IChhY3Q6IHN0cmluZywgZm46ICgpID0+IHZvaWQpID0+IHtcbiAgICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKGBbZGF0YS1hY3Rpb249XCIke2FjdH1cIl1gKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBmbik7XG4gICAgfTtcblxuICAgIG9uQWN0aW9uKCd0b2dnbGUtcGF1c2UnLCAoKSA9PiB0aGlzLnNpbS50b2dnbGVQYXVzZSgpKTtcbiAgICBvbkFjdGlvbignbmV4dC1zZWFzb24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5hZHZhbmNlU2Vhc29uKCk7XG4gICAgfSk7XG4gICAgb25BY3Rpb24oJ3RvZ2dsZS1tdXRlJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICB9KTtcbiAgICBvbkFjdGlvbignb3Blbi1jYXJhdmFuJywgKCkgPT4gdGhpcy5zaW0ub3BlbkFycml2ZWRDYXJhdmFuKCkpO1xuICAgIG9uQWN0aW9uKCd0dXQtbmV4dCcsICgpID0+IHRoaXMuc2ltLmFkdmFuY2VUdXRvcmlhbFN0ZXAoKSk7XG4gICAgb25BY3Rpb24oJ3R1dC1za2lwJywgKCkgPT4gdGhpcy5zaW0uc2tpcFR1dG9yaWFsKCkpO1xuICAgIG9uQWN0aW9uKCdjbG9zZS1kcmF3ZXInLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmRyYXdlciA9IHsga2luZDogJ25vbmUnIH07XG4gICAgICB0aGlzLnJlbmRlcihzbmFwLCB0cnVlKTtcbiAgICB9KTtcbiAgICBvbkFjdGlvbignYm9vc3Qta2lsbicsICgpID0+IHRoaXMuc2ltLmJvb3N0S2lsbkd1aWxkKCkpO1xuICAgIG9uQWN0aW9uKCdib2xzdGVyLXBhc3R1cmUnLCAoKSA9PiB0aGlzLnNpbS5ib2xzdGVyUGFzdHVyZXMoMCkpO1xuICAgIG9uQWN0aW9uKCdkaXNtaXNzLXBvcHVwJywgKCkgPT4gdGhpcy5zaW0uZGlzbWlzc1BvcHVwKCkpO1xuICAgIG9uQWN0aW9uKCdyZXN0YXJ0LWdhbWUnLCAoKSA9PiB7XG4gICAgICB0aGlzLmRyYXdlciA9IHsga2luZDogJ25vbmUnIH07XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUodHJ1ZSk7XG4gICAgfSk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FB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
