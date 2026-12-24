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

  // ../tmp/pf-build-phaser-shim-kbHXQM/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-kbHXQM/phaser-global-shim.cjs"(exports, module) {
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
        bgmVolume: 0.32,
        sfxVolume: 0.75,
        muteStorageKey: "grain_garrison_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm_court: "assets/audio/bgm_court.mp3",
        clink: "assets/audio/sfx_clink.wav",
        creak: "assets/audio/sfx_creak.wav",
        rustle: "assets/audio/sfx_rustle.wav",
        horn: "assets/audio/sfx_horn.wav",
        decree: "assets/audio/sfx_decree.wav",
        season: "assets/audio/sfx_season.wav",
        warning: "assets/audio/sfx_warning.wav",
        click: "assets/audio/sfx_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm_court", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    playSfx(key, opts) {
      this.mgr.playSfx(key, {
        volume: opts?.volume ?? 0.85,
        jitter: opts?.jitter ?? 0.05
      });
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
  var gameAudio = new GameAudio();

  // src/scenes/ScaleScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data.ts
  var SAFE_MIN = 30;
  var SAFE_MAX = 70;
  var IDEAL_VALUE = 50;
  var SEASONS = ["Harvest", "Winter", "Spring", "Monsoon"];
  var PILLAR_INFO = {
    food: {
      label: "Urban Food Affordability",
      shortLabel: "Urban Food",
      subtitle: "Grain Markets & Price Controls",
      lowWarning: "Grain Shortage \u2014 Bread prices spike!",
      highWarning: "Price Crash \u2014 Farmers cannot afford seed!",
      accentHex: "#d97724",
      accentNum: 14251812
    },
    tax: {
      label: "Provincial Tax Collection",
      shortLabel: "Provincial Tax",
      subtitle: "Iqta Land-Revenue Grants",
      lowWarning: "Empty Treasury \u2014 Provinces under-paying!",
      highWarning: "Tax Revolt \u2014 Over-taxed nobles resist!",
      accentHex: "#2f6b8e",
      accentNum: 3107726
    },
    cavalry: {
      label: "Cavalry Supply",
      shortLabel: "Cavalry Supply",
      subtitle: "Indus Frontier Garrisons",
      lowWarning: "Weak Frontier \u2014 Garrisons lack mounts!",
      highWarning: "Over-Militarized \u2014 Upkeep strains realm!",
      accentHex: "#8d3b32",
      accentNum: 9255730
    }
  };
  var WEIGHT_DEFS = {
    grain: {
      id: "grain",
      name: "Grain Sack",
      shortName: "Grain",
      spriteKey: "weight_grain",
      spritePath: "assets/sprites/weight_grain.png",
      unlockSeason: 1,
      baseCount: 2,
      boostEffect: { food: 18, tax: -6, cavalry: 5 },
      easeEffect: { food: -16, tax: 7, cavalry: -4 },
      description: "Releases affordable grain into city markets, feeding townsfolk and horses while trimming merchant tax revenue.",
      realWorldNote: "Food subsidies help families afford groceries, funded by slightly lower market tax revenue."
    },
    tax: {
      id: "tax",
      name: "Silver Tanka Seal",
      shortName: "Tax Seal",
      spriteKey: "weight_tax",
      spritePath: "assets/sprites/weight_tax.png",
      unlockSeason: 1,
      baseCount: 2,
      boostEffect: { food: -7, tax: 18, cavalry: 6 },
      easeEffect: { food: 8, tax: -16, cavalry: -5 },
      description: "Collects iqta land-revenue in silver tankas to fund frontier defenses, while tightening household budgets.",
      realWorldNote: "Taxes fund public services and defense, but overly high taxes reduce household spending power."
    },
    cavalry: {
      id: "cavalry",
      name: "Cavalry Crate",
      shortName: "Cavalry",
      spriteKey: "weight_cavalry",
      spritePath: "assets/sprites/weight_cavalry.png",
      unlockSeason: 1,
      baseCount: 2,
      boostEffect: { food: -6, tax: -8, cavalry: 20 },
      easeEffect: { food: 6, tax: 7, cavalry: -18 },
      description: "Ships fodder, horses, and armor to Indus border forts, drawing grain and silver from the interior.",
      realWorldNote: "Defense logistics require fuel, food, and funding\u2014demonstrating trade-offs in every national budget."
    },
    trade: {
      id: "trade",
      name: "Caravan Ledger",
      shortName: "Caravan",
      spriteKey: "weight_trade",
      spritePath: "assets/sprites/weight_trade.png",
      unlockSeason: 4,
      baseCount: 1,
      boostEffect: { food: 10, tax: 12, cavalry: -5 },
      easeEffect: { food: -9, tax: -10, cavalry: 6 },
      description: "Opens secure trade routes that bring both grain and customs revenue, using a few cavalry escorts.",
      realWorldNote: "Safe trade infrastructure grows both supply and tax revenue at the same time."
    },
    granary: {
      id: "granary",
      name: "Royal Granary Weight",
      shortName: "Granary",
      spriteKey: "weight_granary",
      spritePath: "assets/sprites/weight_granary.png",
      unlockSeason: 8,
      baseCount: 1,
      boostEffect: { food: 14, tax: -2, cavalry: 12 },
      easeEffect: { food: -12, tax: 4, cavalry: -10 },
      description: "Draws from the Sultan\u2019s central storehouses to nourish cities and border cavalry with minimal tax strain.",
      realWorldNote: "Public emergency reserves cushion shocks without sudden tax hikes."
    }
  };
  var RANKS = [
    {
      title: "Junior Clerk",
      minSeason: 1,
      rewardText: "Entrusted with the core 3-beam equilibrium scale.",
      treasuryBonus: 0
    },
    {
      title: "Quartermaster",
      minSeason: 4,
      rewardText: "Provincial Expansion! Unlocked the Caravan Ledger weight (+Food & +Tax).",
      treasuryBonus: 15,
      unlockWeight: "trade"
    },
    {
      title: "Senior Diwan",
      minSeason: 8,
      rewardText: "Provincial Expansion! Unlocked the Royal Granary Weight (+Food & +Cavalry).",
      treasuryBonus: 20,
      unlockWeight: "granary"
    },
    {
      title: "Chief Diwan-i-Arz",
      minSeason: 12,
      rewardText: "Master of the Frontier! You balanced the realm for 3 full years. Continue as long as you wish!",
      treasuryBonus: 30
    }
  ];
  var EVENTS = [
    {
      id: "drought",
      title: "Monsoon Drought",
      tag: "Climate Shock",
      description: "Delayed rains parch the river plains. Grain harvests shrink and provincial tax receipts dip.",
      effects: { food: -20, tax: -8, cavalry: -4 },
      realWorldLink: "Real-World Supply Shock: When droughts shrink crop supply, food prices climb unless reserves are released.",
      conceptId: "drought_shock",
      minSeason: 2
    },
    {
      id: "incursion",
      title: "Frontier Raider Incursion",
      tag: "Border Alert",
      description: "Swift steppe riders probe the northwestern Indus passes! Garrisons urgently need fresh mounts and supplies.",
      effects: { food: -6, tax: -6, cavalry: -22 },
      realWorldLink: "Real-World Crisis Logistics: Sudden emergencies require shifting funds and supplies rapidly to frontline teams.",
      conceptId: "frontier_garrison",
      minSeason: 2
    },
    {
      id: "nobles",
      title: "Restless Iqta Nobles",
      tag: "Provincial Crisis",
      description: "Several provincial landholders withhold revenue and hoard grain, testing the Royal Court\u2019s authority.",
      effects: { food: -8, tax: -20, cavalry: 0 },
      realWorldLink: "Real-World Governance: Fair oversight and transparent accounting keep local tax systems working for everyone.",
      conceptId: "iqta",
      minSeason: 3
    },
    {
      id: "bumper_harvest",
      title: "Bumper Grain Harvest",
      tag: "Surplus",
      description: "Overflowing granaries flood the city markets! Food becomes super cheap\u2014watch out that farmers aren\u2019t squeezed too hard.",
      effects: { food: 22, tax: 6, cavalry: 4 },
      realWorldLink: "Real-World Market Surplus: Too much supply can push prices so low that producers struggle to cover costs.",
      conceptId: "price_controls",
      minSeason: 2
    },
    {
      id: "caravan",
      title: "Indus Trade Caravan",
      tag: "Commerce",
      description: "Rich merchant caravans cross the frontier toll gates, swelling tax chests and drawing cavalry escorts.",
      effects: { food: 4, tax: 20, cavalry: -10 },
      realWorldLink: "Real-World Trade: Open trade boosts tax revenue, while requiring security and roads to keep goods moving.",
      minSeason: 3
    },
    {
      id: "speculators",
      title: "Market Speculators",
      tag: "Market Shift",
      description: "Hoarders buy up wheat before winter, driving up city food prices while paying brisk trading duties.",
      effects: { food: -18, tax: 12, cavalry: 0 },
      realWorldLink: "Real-World Price Gouging: Speculation can raise everyday prices; market rules protect consumers from sudden spikes.",
      conceptId: "price_controls",
      minSeason: 3
    },
    {
      id: "musters",
      title: "Royal Cavalry Review",
      tag: "Military Muster",
      description: "The Sultan orders a grand inspection of frontier horsemen. Garrisons surge, straining grain and silver reserves.",
      effects: { food: -10, tax: -12, cavalry: 22 },
      realWorldLink: "Real-World Opportunity Cost: Spending heavily on one public sector means less budget is available for others.",
      minSeason: 4
    },
    {
      id: "winter_frost",
      title: "Bitter Mountain Frost",
      tag: "Weather",
      description: "Snow closes the high frontier passes. Supply wagons slow down and winter fodder runs thin.",
      effects: { food: -10, tax: -4, cavalry: -16 },
      realWorldLink: "Real-World Supply Chains: Weather disruptions delay deliveries and raise transportation costs.",
      minSeason: 3
    }
  ];
  var DECREES = [
    {
      id: "grain_ceiling",
      name: "Fixed Grain Ceiling",
      cost: 15,
      unlockSeason: 2,
      effects: { food: 16, tax: -2, cavalry: 0 },
      description: "Sets an official fair price in city grain markets for this season, easing household food pressure.",
      realWorldLink: "Real-World Price Ceilings: Caps on essentials keep basics affordable during shortages, though they must be balanced carefully.",
      conceptId: "price_controls"
    },
    {
      id: "emergency_granary",
      name: "Emergency Granary",
      cost: 20,
      unlockSeason: 3,
      effects: { food: 18, tax: 0, cavalry: 12 },
      description: "Opens the Royal Court\u2019s reserve silos to feed both city residents and Indus frontier cavalry.",
      realWorldLink: "Real-World Strategic Reserves: Governments keep grain and energy reserves to calm emergencies without raising taxes.",
      conceptId: "royal_decree"
    },
    {
      id: "iqta_audit",
      name: "Iqta Tax Audit",
      cost: 15,
      unlockSeason: 3,
      effects: { food: 0, tax: 20, cavalry: 4 },
      stabilityBonus: 4,
      description: "Dispatches royal accountants to check provincial land-revenue ledgers and recover unpaid taxes.",
      realWorldLink: "Real-World Public Audits: Independent audits prevent waste and ensure collected taxes reach public services.",
      conceptId: "iqta"
    },
    {
      id: "frontier_muster",
      name: "Frontier Muster Order",
      cost: 20,
      unlockSeason: 4,
      effects: { food: -2, tax: -2, cavalry: 22 },
      description: "Mobilizes reserve horse-archers and supply carts straight to the Indus border posts.",
      realWorldLink: "Real-World Rapid Response: Pre-planned reserve units let communities respond quickly to sudden emergencies.",
      conceptId: "frontier_garrison"
    }
  ];
  var GLOSSARY = [
    {
      id: "diwan_i_arz",
      term: "Diwan-i-Arz",
      category: "Royal Office",
      plainDefinition: "The Royal Military & Supply Department responsible for equipping, feeding, and organizing frontier troops.",
      inGameRole: "You play as its Quartermaster, balancing grain, tax silver, and cavalry logistics every season.",
      realWorldConnection: "Works like a modern logistics and budget office that plans supplies, salaries, and transport."
    },
    {
      id: "iqta",
      term: "Iqta (Land-Revenue Grant)",
      category: "Taxation",
      plainDefinition: "A land assignment where a provincial officer collected farm taxes and used part of the revenue to maintain soldiers for the Sultan.",
      inGameRole: "Drives the Provincial Tax Collection beam. Too low starves the treasury; too high sparks noble unrest.",
      realWorldConnection: "Similar to how local property and state taxes fund community infrastructure, schools, and emergency services."
    },
    {
      id: "price_controls",
      term: "Price Controls (Market Ceiling)",
      category: "Economics",
      plainDefinition: "Official rules setting a maximum fair price for everyday necessities like wheat and barley so city families and soldiers can afford food.",
      inGameRole: "Governed by the Urban Food Affordability beam and the Fixed Grain Ceiling decree.",
      realWorldConnection: "Connects to supply and demand: setting prices too low can discourage farmers, while unchecked spikes hurt families."
    },
    {
      id: "frontier_garrison",
      term: "Frontier Garrison",
      category: "Defense",
      plainDefinition: "A fortified outpost along the northwestern Indus border staffed with cavalry scouts to protect trade routes and cities.",
      inGameRole: "Tracked by the Cavalry Supply beam. Neglecting it invites border collapse; over-funding it drains food and taxes.",
      realWorldConnection: "Demonstrates opportunity cost\u2014every coin spent on defense cannot be spent elsewhere, so planners seek balance."
    },
    {
      id: "royal_decree",
      term: "Royal Decree",
      category: "Policy Tool",
      plainDefinition: "A special policy order issued by the Royal Court to respond quickly to droughts, shortages, or border alerts.",
      inGameRole: "Spend Silver Tankas from the Treasury in the Decrees menu to apply targeted boosts for the current season.",
      realWorldConnection: "Comparable to emergency executive actions or disaster-relief funds used when normal budgets aren\u2019t enough."
    },
    {
      id: "drought_shock",
      term: "Supply Shock",
      category: "Economics",
      plainDefinition: "A sudden drop in available goods\u2014such as a drought ruining a harvest\u2014that pushes prices up and strains budgets.",
      inGameRole: "Dynamic events like Monsoon Drought shift your beams downward before you place weights.",
      realWorldConnection: "Explains why weather events or shipping delays can quickly change grocery prices in real life."
    },
    {
      id: "equilibrium",
      term: "Economic Equilibrium",
      category: "Core Concept",
      plainDefinition: "A healthy middle balance where buyers can afford goods, producers earn enough to continue working, and public services stay funded.",
      inGameRole: "Keeping each beam in the emerald-and-gold 30\u201370 zone builds Realm Stability and earns Imperial Promotions.",
      realWorldConnection: "Household, city, and national budgets all aim for sustainable balance rather than extremes."
    }
  ];
  var TUTORIAL_STEPS = [
    {
      eyebrow: "Step 1 of 4 \u2022 Welcome",
      title: "Welcome, Royal Quartermaster!",
      body: "The Sultan has appointed you to the Diwan-i-Arz\u2014the Royal Supply & Logistics Office on the northwestern Indus frontier. Your desk holds a three-beam equilibrium scale that tracks the health of the realm.",
      calloutTitle: "Your Goal",
      calloutText: "Keep all three balance beams inside the green-and-gold Equilibrium Zone (30\u201370) each season to protect Realm Stability and earn Imperial Promotions.",
      realWorld: "Real-World Connection: Just like a city or family budget, keeping every need in balance matters more than maxing out just one."
    },
    {
      eyebrow: "Step 2 of 4 \u2022 The Three Pillars",
      title: "Three Interconnected Beams",
      body: "1. Urban Food Affordability \u2014 keeps city grain markets fair for both families and farmers.\n2. Provincial Tax Collection \u2014 collects iqta land-revenue grants without triggering unrest.\n3. Cavalry Supply \u2014 equips Indus frontier garrisons without draining the treasury.",
      calloutTitle: "Why Too High Also Hurts",
      calloutText: "If a beam drops below 30 (shortage) OR rises above 70 (overextension/price crash), the scale tips into warning red and Realm Stability falls!",
      realWorld: "Real-World Connection: Extreme price ceilings hurt farmers, extreme taxes spark protests, and excessive military spending strains public funds."
    },
    {
      eyebrow: "Step 3 of 4 \u2022 Placing Weights",
      title: "Weights & Cross-Beam Ripples",
      body: "Look at the Brass Weight Tray at the bottom of your desk. Drag any weight onto a beam\u2019s + Boost pan (right) or \u2212 Ease pan (left)\u2014or tap a weight to select it, then tap a pan! Tap any placed weight on a pan to return it.",
      calloutTitle: "Everything Is Connected",
      calloutText: "Notice the brass rods linking the beams: adding a Cavalry Crate boosts Cavalry Supply (+20), but ripples into Tax (\u22128) and Food (\u22126). Watch the live preview numbers before you drop!",
      realWorld: 'Real-World Connection: Economists call these trade-offs "opportunity costs"\u2014choosing one priority always affects others.'
    },
    {
      eyebrow: "Step 4 of 4 \u2022 Seasons & Decrees",
      title: "End Season, Events & Decrees",
      body: "Once all three beams sit safely in the green Equilibrium Zone (30\u201370), press End Season. Each new season brings a Frontier Dispatch\u2014like a Monsoon Drought, Bumper Harvest, or Raider Incursion.",
      calloutTitle: "Tools at Your Command",
      calloutText: "Use Royal Decrees (top bar) to spend Silver Tankas during tough crises, and open the Glossary anytime to review historical & economic terms.",
      realWorld: "You are ready! Let\u2019s balance Season 1 and earn your first promotion."
    }
  ];

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var DEFAULT_RECORDS = {
    highScore: 0,
    bestSeasons: 0,
    highestRank: "Junior Clerk",
    tutorialCompleted: false
  };
  var MAX_WEIGHTS_PER_PAN = 2;
  var GameSimulation = class extends eventemitter3_default {
    screen = "title";
    seasonNumber = 1;
    stability = 80;
    treasury = 40;
    score = 0;
    basePillars = { food: 38, tax: 54, cavalry: 26 };
    activeEvent = null;
    activeDecrees = [];
    placedWeights = [];
    selectedWeight = null;
    records = { ...DEFAULT_RECORDS };
    seenConcepts = /* @__PURE__ */ new Set();
    tutorialOpen = false;
    paused = false;
    uidCounter = 1;
    rngSeed = 1369;
    lastEventId = null;
    collapseHistory = [];
    decreesUsedCount = 0;
    victoryCelebrated = false;
    hydrateRecords(raw) {
      if (!raw || typeof raw !== "object") return;
      this.records = {
        highScore: Number.isFinite(raw.highScore) ? Number(raw.highScore) : 0,
        bestSeasons: Number.isFinite(raw.bestSeasons) ? Number(raw.bestSeasons) : 0,
        highestRank: typeof raw.highestRank === "string" && raw.highestRank ? raw.highestRank : "Junior Clerk",
        tutorialCompleted: Boolean(raw.tutorialCompleted)
      };
      this.emit("recordsChanged", this.records);
    }
    startNewRun(showTutorialIfFirst = true) {
      this.screen = "playing";
      this.seasonNumber = 1;
      this.stability = 80;
      this.treasury = 40;
      this.score = 0;
      this.basePillars = { food: 38, tax: 54, cavalry: 26 };
      this.activeEvent = null;
      this.activeDecrees = [];
      this.placedWeights = [];
      this.selectedWeight = null;
      this.lastEventId = null;
      this.collapseHistory = [];
      this.decreesUsedCount = 0;
      this.victoryCelebrated = false;
      this.rngSeed = 1369 + Date.now() % 997;
      this.emit("stateChanged");
      this.emit("runStarted", { showTutorial: showTutorialIfFirst && !this.records.tutorialCompleted });
    }
    get year() {
      return Math.floor((this.seasonNumber - 1) / 4) + 1;
    }
    get seasonName() {
      return SEASONS[(this.seasonNumber - 1) % 4];
    }
    get currentRank() {
      let best = RANKS[0];
      for (const r of RANKS) {
        if (this.seasonNumber >= r.minSeason) best = r;
      }
      return best;
    }
    getUnlockedWeights() {
      const types = ["grain", "tax", "cavalry", "trade", "granary"];
      return types.filter((t) => this.seasonNumber >= WEIGHT_DEFS[t].unlockSeason);
    }
    getUnlockedDecrees() {
      return DECREES.filter((d) => this.seasonNumber >= d.unlockSeason);
    }
    getAvailableWeightCount(type) {
      const def = WEIGHT_DEFS[type];
      if (this.seasonNumber < def.unlockSeason) return 0;
      const used = this.placedWeights.filter((w) => w.type === type).length;
      return Math.max(0, def.baseCount - used);
    }
    getPlacementDelta(type, pillar, side) {
      const def = WEIGHT_DEFS[type];
      const base = side === "right" ? { ...def.boostEffect } : { ...def.easeEffect };
      const resonance = side === "right" ? 4 : -4;
      base[pillar] += resonance;
      return base;
    }
    getEffectivePillars(extraDelta) {
      const vals = {
        food: this.basePillars.food,
        tax: this.basePillars.tax,
        cavalry: this.basePillars.cavalry
      };
      if (this.activeEvent) {
        vals.food += this.activeEvent.effects.food;
        vals.tax += this.activeEvent.effects.tax;
        vals.cavalry += this.activeEvent.effects.cavalry;
      }
      for (const dec of this.activeDecrees) {
        vals.food += dec.effects.food;
        vals.tax += dec.effects.tax;
        vals.cavalry += dec.effects.cavalry;
      }
      for (const w of this.placedWeights) {
        const d = this.getPlacementDelta(w.type, w.pillar, w.side);
        vals.food += d.food;
        vals.tax += d.tax;
        vals.cavalry += d.cavalry;
      }
      if (extraDelta) {
        vals.food += extraDelta.food;
        vals.tax += extraDelta.tax;
        vals.cavalry += extraDelta.cavalry;
      }
      vals.food = Math.max(0, Math.min(100, Math.round(vals.food)));
      vals.tax = Math.max(0, Math.min(100, Math.round(vals.tax)));
      vals.cavalry = Math.max(0, Math.min(100, Math.round(vals.cavalry)));
      return vals;
    }
    isPillarBalanced(val) {
      return val >= SAFE_MIN && val <= SAFE_MAX;
    }
    selectWeight(type) {
      if (type !== null && this.getAvailableWeightCount(type) <= 0) {
        this.selectedWeight = null;
      } else {
        this.selectedWeight = type;
      }
      this.emit("selectionChanged", this.selectedWeight);
    }
    placeWeight(type, pillar, side) {
      if (this.screen !== "playing") return false;
      if (this.getAvailableWeightCount(type) <= 0) return false;
      const onPan = this.placedWeights.filter((w) => w.pillar === pillar && w.side === side);
      if (onPan.length >= MAX_WEIGHTS_PER_PAN) return false;
      const placed = {
        uid: `w_${this.uidCounter++}`,
        type,
        pillar,
        side
      };
      this.placedWeights.push(placed);
      if (this.getAvailableWeightCount(type) <= 0 && this.selectedWeight === type) {
        this.selectedWeight = null;
      }
      this.emit("weightPlaced", placed);
      this.emit("stateChanged");
      return true;
    }
    removeWeight(uid) {
      if (this.screen !== "playing") return false;
      const idx = this.placedWeights.findIndex((w) => w.uid === uid);
      if (idx === -1) return false;
      const [removed] = this.placedWeights.splice(idx, 1);
      this.emit("weightRemoved", removed);
      this.emit("stateChanged");
      return true;
    }
    clearPlacedWeights() {
      if (this.screen !== "playing" || this.placedWeights.length === 0) return;
      this.placedWeights = [];
      this.selectedWeight = null;
      this.emit("weightsCleared");
      this.emit("stateChanged");
    }
    canCastDecree(decreeId) {
      const def = DECREES.find((d) => d.id === decreeId);
      if (!def) return { ok: false, reason: "Unknown decree" };
      if (this.seasonNumber < def.unlockSeason) return { ok: false, reason: `Unlocks Season ${def.unlockSeason}` };
      if (this.activeDecrees.some((d) => d.id === decreeId)) return { ok: false, reason: "Active this season" };
      if (this.treasury < def.cost) return { ok: false, reason: `Needs ${def.cost} Tankas` };
      return { ok: true };
    }
    castDecree(decreeId) {
      if (this.screen !== "playing") return false;
      const check = this.canCastDecree(decreeId);
      if (!check.ok) return false;
      const def = DECREES.find((d) => d.id === decreeId);
      this.treasury -= def.cost;
      this.activeDecrees.push(def);
      this.decreesUsedCount += 1;
      if (def.stabilityBonus) {
        this.stability = Math.min(100, this.stability + def.stabilityBonus);
      }
      this.emit("decreeCast", def);
      this.emit("stateChanged");
      return true;
    }
    markConceptSeen(conceptId) {
      if (this.seenConcepts.has(conceptId)) return false;
      this.seenConcepts.add(conceptId);
      return true;
    }
    getGlossaryEntry(id) {
      return GLOSSARY.find((g) => g.id === id) ?? null;
    }
    endSeason() {
      if (this.screen !== "playing") return null;
      const pillars = this.getEffectivePillars();
      const ids = ["food", "tax", "cavalry"];
      let balancedCount = 0;
      let stabilityDelta = 0;
      let scoreDelta = 0;
      const collapsedPillars = [];
      for (const id of ids) {
        const v = pillars[id];
        if (v >= SAFE_MIN && v <= SAFE_MAX) {
          balancedCount += 1;
          stabilityDelta += 4;
          scoreDelta += 100;
          if (v >= 42 && v <= 58) {
            scoreDelta += 35;
          }
        } else {
          const dist = v < SAFE_MIN ? SAFE_MIN - v : v - SAFE_MAX;
          if (v <= 0 || v >= 100) {
            collapsedPillars.push(id);
            this.collapseHistory.push(id);
            stabilityDelta -= 32;
          } else {
            stabilityDelta -= Math.round(9 + dist * 0.45);
          }
        }
      }
      if (balancedCount === 3) {
        scoreDelta += 75;
      }
      const treasuryDelta = this.isPillarBalanced(pillars.tax) ? 18 : pillars.tax < SAFE_MIN ? 6 : 10;
      this.stability = Math.max(0, Math.min(100, this.stability + stabilityDelta));
      this.treasury = Math.max(0, this.treasury + treasuryDelta);
      this.score += scoreDelta;
      const prevRank = this.currentRank;
      const completedSeason = this.seasonNumber;
      const completedYear = this.year;
      const completedSeasonName = this.seasonName;
      let gameOver = false;
      let collapseReason;
      if (this.stability <= 0) {
        gameOver = true;
        collapseReason = collapsedPillars.length > 0 ? `${PILLAR_INFO[collapsedPillars[0]].label} collapsed completely, overwhelming Realm Stability.` : "Repeated imbalances across the three economic beams exhausted Realm Stability.";
      } else if (collapsedPillars.length >= 2) {
        gameOver = true;
        collapseReason = `Two pillars (${collapsedPillars.map((p) => PILLAR_INFO[p].shortLabel).join(" & ")}) collapsed simultaneously.`;
      }
      let promotedTo;
      let newEvent;
      let victoryMilestone = false;
      if (!gameOver) {
        this.seasonNumber += 1;
        const nextRank = this.currentRank;
        if (nextRank.title !== prevRank.title) {
          promotedTo = nextRank;
          this.treasury += nextRank.treasuryBonus;
          this.score += 250;
          if (nextRank.minSeason >= 12 && !this.victoryCelebrated) {
            victoryMilestone = true;
            this.victoryCelebrated = true;
          }
        }
        this.basePillars = {
          food: Math.round(pillars.food * 0.55 + IDEAL_VALUE * 0.45),
          tax: Math.round(pillars.tax * 0.55 + IDEAL_VALUE * 0.45),
          cavalry: Math.round(pillars.cavalry * 0.55 + IDEAL_VALUE * 0.45)
        };
        this.placedWeights = [];
        this.activeDecrees = [];
        this.selectedWeight = null;
        newEvent = this.pickNextEvent();
        this.activeEvent = newEvent;
      } else {
        this.screen = "gameover";
      }
      let recordsUpdated = false;
      if (this.score > this.records.highScore) {
        this.records.highScore = this.score;
        recordsUpdated = true;
      }
      if (completedSeason > this.records.bestSeasons) {
        this.records.bestSeasons = completedSeason;
        recordsUpdated = true;
      }
      const rankOrder = RANKS.map((r) => r.title);
      if (rankOrder.indexOf(this.currentRank.title) > rankOrder.indexOf(this.records.highestRank)) {
        this.records.highestRank = this.currentRank.title;
        recordsUpdated = true;
      }
      if (recordsUpdated) {
        this.emit("recordsChanged", this.records);
      }
      const lessonNote = this.buildLessonNote(pillars, balancedCount);
      const resolution = {
        seasonNumber: completedSeason,
        year: completedYear,
        seasonName: completedSeasonName,
        pillarValues: pillars,
        balancedCount,
        collapsedPillars,
        stabilityDelta,
        treasuryDelta,
        scoreDelta,
        promotedTo,
        newEvent,
        lessonNote,
        gameOver,
        victoryMilestone,
        collapseReason
      };
      this.emit("seasonResolved", resolution);
      this.emit("stateChanged");
      return resolution;
    }
    getEndOfRunTakeaways() {
      const notes = [];
      if (this.collapseHistory.includes("food")) {
        notes.push("Urban Food & Price Controls: Keeping staple food prices within a fair band protects city families without bankrupting farmers.");
      }
      if (this.collapseHistory.includes("tax")) {
        notes.push("Iqta Taxation: Public revenue must be steady enough to fund services, yet fair enough that taxpayers and local leaders cooperate.");
      }
      if (this.collapseHistory.includes("cavalry")) {
        notes.push("Frontier Logistics: Defense spending carries an opportunity cost\u2014every crate sent to the border draws grain and silver from cities.");
      }
      if (this.decreesUsedCount > 0) {
        notes.push(`Emergency Policy Tools: You issued ${this.decreesUsedCount} Royal Decree${this.decreesUsedCount > 1 ? "s" : ""}, showing how reserves and audits cushion sudden shocks.`);
      }
      if (notes.length < 3) {
        notes.push("Interconnected Systems: In both medieval sultanates and modern budgets, changing one pillar always ripples into the others.");
      }
      if (notes.length < 3) {
        notes.push("Equilibrium Thinking: Sustainable balance (30\u201370) beats extremes\u2014neither shortages nor overextension can last for long.");
      }
      return notes.slice(0, 3);
    }
    nextRand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    pickNextEvent() {
      const eligible = EVENTS.filter(
        (e) => (e.minSeason ?? 1) <= this.seasonNumber && e.id !== this.lastEventId
      );
      const pool = eligible.length > 0 ? eligible : EVENTS;
      const idx = Math.floor(this.nextRand() * pool.length);
      const chosen = pool[idx];
      this.lastEventId = chosen.id;
      return chosen;
    }
    buildLessonNote(pillars, balancedCount) {
      if (balancedCount === 3) {
        return "Full Equilibrium! All three beams stayed in the 30\u201370 zone\u2014cities are fed, iqta taxes flow smoothly, and Indus garrisons stand ready.";
      }
      if (pillars.food < SAFE_MIN) {
        return "City grain prices climbed too high. Releasing Grain Sacks or issuing a Fixed Grain Ceiling helps restore affordability.";
      }
      if (pillars.food > SAFE_MAX) {
        return "Grain prices dropped too low for farmers to profit. Easing price controls (\u2212 Ease pan) keeps harvests sustainable.";
      }
      if (pillars.tax < SAFE_MIN) {
        return "Provincial tax revenue fell short. Placing a Silver Tanka Seal or running an Iqta Tax Audit rebuilds the treasury.";
      }
      if (pillars.tax > SAFE_MAX) {
        return "Heavy tax pressure stirred provincial discontent. Easing tax weights prevents noble rebellion.";
      }
      if (pillars.cavalry < SAFE_MIN) {
        return "Frontier garrisons ran low on horses and fodder. Bolstering Cavalry Supply keeps trade routes safe.";
      }
      return "Over-funding frontier garrisons strained the interior economy. Balance defense with food and tax health.";
    }
  };
  var sim = new GameSimulation();

  // src/scenes/ScaleScene.ts
  var ScaleScene = class extends import_phaser.default.Scene {
    bgImage;
    fxGraphics;
    scaleGraphics;
    trayBgGraphics;
    beams = {};
    placedSprites = [];
    traySlots = [];
    dragGhost = null;
    draggingType = null;
    hoveredPan = null;
    dustMotes = [];
    sparks = [];
    elapsed = 0;
    // Layout metrics
    centerX = 640;
    pillarTopY = 140;
    pillarBottomY = 480;
    trayCenterY = 610;
    trayWidth = 560;
    trayHeight = 104;
    panRadius = 34;
    boundOnStateChanged = () => this.syncFromSim();
    boundOnSelectionChanged = () => this.syncFromSim();
    boundOnWeightPlaced = (p) => {
      const beam = this.beams[p.pillar];
      if (beam) {
        const pos = p.side === "left" ? beam.leftPos : beam.rightPos;
        this.spawnSparks(pos.x, pos.y, 15900733, 14);
        beam.angleVel += p.side === "right" ? 1.8 : -1.8;
      }
      gameAudio.playSfx("clink");
      gameAudio.playSfx("creak", { volume: 0.45 });
    };
    boundOnWeightRemoved = () => {
      gameAudio.playSfx("rustle");
      gameAudio.playSfx("creak", { volume: 0.35 });
    };
    boundOnSeasonResolved = () => {
      this.spawnSparks(this.centerX, (this.pillarTopY + this.pillarBottomY) * 0.5, 16766858, 24);
    };
    boundResize = (gameSize) => {
      this.layout(gameSize.width, gameSize.height);
    };
    constructor() {
      super({ key: "ScaleScene" });
    }
    preload() {
      this.load.image("desk_sandstone", "assets/backgrounds/desk_sandstone.png");
      this.load.image("weight_grain", "assets/sprites/weight_grain.png");
      this.load.image("weight_tax", "assets/sprites/weight_tax.png");
      this.load.image("weight_cavalry", "assets/sprites/weight_cavalry.png");
      this.load.image("weight_trade", "assets/sprites/weight_trade.png");
      this.load.image("weight_granary", "assets/sprites/weight_granary.png");
      this.load.image("royal_emblem", "assets/sprites/royal_emblem.png");
    }
    create() {
      this.placedSprites = [];
      this.traySlots = [];
      this.sparks = [];
      this.draggingType = null;
      this.hoveredPan = null;
      this.bgImage = this.add.image(0, 0, "desk_sandstone").setOrigin(0.5).setDepth(0);
      this.fxGraphics = this.add.graphics().setDepth(1);
      this.scaleGraphics = this.add.graphics().setDepth(2);
      this.trayBgGraphics = this.add.graphics().setDepth(4);
      this.dustMotes = [];
      for (let i = 0; i < 18; i++) {
        this.dustMotes.push({
          x: Math.random() * this.scale.width,
          y: Math.random() * this.scale.height,
          vx: (Math.random() - 0.5) * 10,
          vy: -4 - Math.random() * 7,
          r: 1.5 + Math.random() * 2.2,
          alpha: 0.14 + Math.random() * 0.22
        });
      }
      const ids = ["food", "tax", "cavalry"];
      for (const id of ids) {
        const info = PILLAR_INFO[id];
        const titleText = this.add.text(0, 0, info.label, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "16px",
          fontStyle: "bold",
          color: "#1e2436",
          backgroundColor: "rgba(247, 235, 210, 0.88)",
          padding: { x: 8, y: 2 }
        }).setOrigin(0.5, 1).setDepth(5);
        const valueText = this.add.text(0, 0, "50", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "18px",
          fontStyle: "bold",
          color: "#1e2436"
        }).setOrigin(0.5).setDepth(6);
        const statusText = this.add.text(0, 0, "BALANCED", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#2a7b4f",
          backgroundColor: "rgba(255, 250, 238, 0.9)",
          padding: { x: 6, y: 1 }
        }).setOrigin(0.5, 0).setDepth(5);
        const deltaText = this.add.text(0, 0, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "14px",
          fontStyle: "bold",
          color: "#ffffff",
          backgroundColor: "#23304c",
          padding: { x: 6, y: 2 }
        }).setOrigin(0, 0.5).setDepth(9).setVisible(false);
        const leftLabel = this.add.text(0, 0, "\u2212 Ease", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#4b3822",
          backgroundColor: "rgba(247, 235, 210, 0.86)",
          padding: { x: 5, y: 1 }
        }).setOrigin(0.5, 0).setDepth(5);
        const rightLabel = this.add.text(0, 0, "+ Boost", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#4b3822",
          backgroundColor: "rgba(247, 235, 210, 0.86)",
          padding: { x: 5, y: 1 }
        }).setOrigin(0.5, 0).setDepth(5);
        const leftHit = this.add.zone(0, 0, 86, 86).setInteractive({ useHandCursor: true }).setDepth(8);
        const rightHit = this.add.zone(0, 0, 86, 86).setInteractive({ useHandCursor: true }).setDepth(8);
        leftHit.on("pointerover", () => {
          this.hoveredPan = { pillar: id, side: "left" };
        });
        leftHit.on("pointerout", () => {
          if (this.hoveredPan?.pillar === id && this.hoveredPan?.side === "left") {
            this.hoveredPan = null;
          }
        });
        leftHit.on("pointerdown", () => this.onPanClicked(id, "left"));
        rightHit.on("pointerover", () => {
          this.hoveredPan = { pillar: id, side: "right" };
        });
        rightHit.on("pointerout", () => {
          if (this.hoveredPan?.pillar === id && this.hoveredPan?.side === "right") {
            this.hoveredPan = null;
          }
        });
        rightHit.on("pointerdown", () => this.onPanClicked(id, "right"));
        this.beams[id] = {
          id,
          y: 0,
          beamLength: 320,
          currentAngle: 0,
          angleVel: 0,
          targetAngle: 0,
          displayValue: 50,
          titleText,
          valueText,
          statusText,
          deltaText,
          leftHit,
          rightHit,
          leftLabel,
          rightLabel,
          leftPos: { x: 0, y: 0 },
          rightPos: { x: 0, y: 0 }
        };
      }
      this.input.on("pointermove", (pointer) => {
        if (this.draggingType && this.dragGhost) {
          this.dragGhost.setPosition(pointer.x, pointer.y);
          this.hoveredPan = this.findPanUnder(pointer.x, pointer.y);
        }
      });
      this.input.on("pointerup", (pointer) => {
        if (this.draggingType) {
          const dropPan = this.findPanUnder(pointer.x, pointer.y);
          const wType = this.draggingType;
          this.endDrag();
          if (dropPan) {
            sim.placeWeight(wType, dropPan.pillar, dropPan.side);
          }
        }
      });
      sim.on("stateChanged", this.boundOnStateChanged);
      sim.on("selectionChanged", this.boundOnSelectionChanged);
      sim.on("weightPlaced", this.boundOnWeightPlaced);
      sim.on("weightRemoved", this.boundOnWeightRemoved);
      sim.on("seasonResolved", this.boundOnSeasonResolved);
      this.scale.on("resize", this.boundResize);
      this.events.once("shutdown", () => {
        sim.off("stateChanged", this.boundOnStateChanged);
        sim.off("selectionChanged", this.boundOnSelectionChanged);
        sim.off("weightPlaced", this.boundOnWeightPlaced);
        sim.off("weightRemoved", this.boundOnWeightRemoved);
        sim.off("seasonResolved", this.boundOnSeasonResolved);
        this.scale.off("resize", this.boundResize);
      });
      this.layout(this.scale.width, this.scale.height);
      this.syncFromSim();
    }
    stepSimulation(dtSeconds) {
      this.elapsed += dtSeconds;
      const eff = sim.getEffectivePillars();
      const ids = ["food", "tax", "cavalry"];
      for (let i = 0; i < ids.length; i++) {
        const id = ids[i];
        const b = this.beams[id];
        if (!b) continue;
        if (sim.screen === "title") {
          b.targetAngle = Math.sin(this.elapsed * 0.9 + i * 1.4) * 0.08;
          b.displayValue = 50;
        } else {
          const val = eff[id];
          b.displayValue += (val - b.displayValue) * Math.min(1, dtSeconds * 9);
          const norm = import_phaser.default.Math.Clamp((val - 50) / 50, -1, 1);
          b.targetAngle = norm * 0.24;
        }
        const stiffness = 36;
        const damping = 7.2;
        const acc = (b.targetAngle - b.currentAngle) * stiffness - b.angleVel * damping;
        b.angleVel += acc * dtSeconds;
        b.currentAngle += b.angleVel * dtSeconds;
      }
      const w = this.scale.width;
      const h = this.scale.height;
      for (const m of this.dustMotes) {
        m.x += m.vx * dtSeconds;
        m.y += m.vy * dtSeconds;
        if (m.y < -10) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;
      }
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.life -= dtSeconds;
        if (s.life <= 0) {
          this.sparks.splice(i, 1);
        } else {
          s.x += s.vx * dtSeconds;
          s.y += s.vy * dtSeconds;
          s.vy += 120 * dtSeconds;
        }
      }
      this.drawFrame(eff);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    layout(width, height) {
      if (!this.bgImage) return;
      const bgScale = Math.max(width / 2048, height / 1024);
      this.bgImage.setPosition(width / 2, height / 2).setScale(bgScale);
      const isPortrait = height > width;
      const isShort = height < 460;
      this.centerX = width / 2;
      const topSafe = isShort ? 78 : isPortrait ? 132 : 112;
      const bottomDockSpace = isShort ? 52 : isPortrait ? 64 : 58;
      this.trayHeight = isShort ? 74 : isPortrait ? 92 : 98;
      this.trayCenterY = height - bottomDockSpace - this.trayHeight / 2 - 4;
      const scaleAvailTop = topSafe + (isShort ? 8 : 16);
      const scaleAvailBottom = this.trayCenterY - this.trayHeight / 2 - (isShort ? 12 : 18);
      const availH = Math.max(160, scaleAvailBottom - scaleAvailTop);
      const beamLength = import_phaser.default.Math.Clamp(
        width * (isPortrait ? 0.68 : 0.44),
        isPortrait ? 210 : 280,
        500
      );
      this.panRadius = isShort ? 26 : isPortrait ? 28 : 34;
      const ids = ["food", "tax", "cavalry"];
      const rowStep = availH / 3;
      this.pillarTopY = scaleAvailTop + rowStep * 0.48;
      this.pillarBottomY = scaleAvailTop + rowStep * 2.52;
      for (let i = 0; i < ids.length; i++) {
        const b = this.beams[ids[i]];
        b.y = scaleAvailTop + rowStep * (i + 0.48);
        b.beamLength = beamLength;
        const fontSize = isShort ? "13px" : isPortrait ? "14px" : "16px";
        b.titleText.setFontSize(fontSize);
        b.titleText.setText(isPortrait ? PILLAR_INFO[ids[i]].shortLabel : PILLAR_INFO[ids[i]].label);
        b.titleText.setPosition(this.centerX, b.y - (isShort ? 28 : 37));
        b.valueText.setFontSize(isShort ? "15px" : "18px");
        b.valueText.setPosition(this.centerX, b.y);
        b.statusText.setPosition(this.centerX, b.y + (isShort ? 16 : 20));
        b.deltaText.setPosition(this.centerX + 34, b.y);
        const hitSize = Math.max(66, this.panRadius * 2.3);
        b.leftHit.setSize(hitSize, hitSize);
        b.rightHit.setSize(hitSize, hitSize);
      }
      this.rebuildTray(width);
      this.rebuildPlacedSprites();
    }
    rebuildTray(width) {
      for (const s of this.traySlots) {
        s.container.destroy();
      }
      this.traySlots = [];
      const unlocked = sim.getUnlockedWeights();
      const count = unlocked.length;
      const isShort = this.scale.height < 460;
      const slotW = import_phaser.default.Math.Clamp(Math.floor((width - 36) / Math.max(count, 3)) - 10, 68, 114);
      const slotH = this.trayHeight - 12;
      const gap = 10;
      const totalW = count * slotW + (count - 1) * gap;
      this.trayWidth = totalW + 24;
      const startX = this.centerX - totalW / 2 + slotW / 2;
      for (let i = 0; i < count; i++) {
        const type = unlocked[i];
        const def = WEIGHT_DEFS[type];
        const sx = startX + i * (slotW + gap);
        const sy = this.trayCenterY;
        const container = this.add.container(sx, sy).setDepth(6);
        const bg = this.add.graphics();
        const spriteSize = isShort ? 36 : 48;
        const sprite = this.add.image(0, isShort ? -8 : -11, def.spriteKey).setDisplaySize(spriteSize, spriteSize);
        const nameText = this.add.text(0, slotH / 2 - (isShort ? 11 : 13), def.shortName, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: isShort ? "11px" : "13px",
          fontStyle: "bold",
          color: "#1e2436"
        }).setOrigin(0.5);
        const countText = this.add.text(slotW / 2 - 8, -slotH / 2 + 8, "\xD72", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#fffaf0",
          backgroundColor: "#b85a14",
          padding: { x: 4, y: 1 }
        }).setOrigin(1, 0);
        const hit = this.add.zone(0, 0, slotW, slotH).setInteractive({ useHandCursor: true });
        hit.on("pointerdown", (pointer) => {
          if (sim.screen !== "playing" || sim.tutorialOpen) return;
          gameAudio.unlockAndStartBgm();
          if (sim.getAvailableWeightCount(type) <= 0) {
            gameAudio.playSfx("warning", { volume: 0.4 });
            return;
          }
          gameAudio.playSfx("rustle", { volume: 0.7 });
          sim.selectWeight(sim.selectedWeight === type ? null : type);
          this.beginDrag(type, pointer.x, pointer.y);
        });
        container.add([bg, sprite, nameText, countText, hit]);
        this.traySlots.push({
          type,
          container,
          bg,
          sprite,
          countText,
          nameText,
          x: sx,
          y: sy,
          w: slotW,
          h: slotH
        });
      }
      this.drawTrayChrome();
      this.refreshTrayCounts();
    }
    drawTrayChrome() {
      this.trayBgGraphics.clear();
      if (sim.screen === "title") return;
      const x = this.centerX - this.trayWidth / 2;
      const y = this.trayCenterY - this.trayHeight / 2;
      this.trayBgGraphics.fillStyle(2306124, 0.86);
      this.trayBgGraphics.fillRoundedRect(x, y, this.trayWidth, this.trayHeight, 12);
      this.trayBgGraphics.lineStyle(2, 13211195, 1);
      this.trayBgGraphics.strokeRoundedRect(x, y, this.trayWidth, this.trayHeight, 12);
    }
    refreshTrayCounts() {
      const visible = sim.screen !== "title";
      this.trayBgGraphics.setVisible(visible);
      for (const slot of this.traySlots) {
        slot.container.setVisible(visible);
        const avail = sim.getAvailableWeightCount(slot.type);
        const isSelected = sim.selectedWeight === slot.type || this.draggingType === slot.type;
        slot.countText.setText(`\xD7${avail}`);
        slot.sprite.setAlpha(avail > 0 ? 1 : 0.36);
        slot.nameText.setAlpha(avail > 0 ? 1 : 0.45);
        slot.bg.clear();
        slot.bg.fillStyle(isSelected ? 16774095 : 16049086, avail > 0 ? 0.96 : 0.65);
        slot.bg.fillRoundedRect(-slot.w / 2, -slot.h / 2, slot.w, slot.h, 9);
        slot.bg.lineStyle(isSelected ? 3 : 1.5, isSelected ? 14251812 : 10186792, 1);
        slot.bg.strokeRoundedRect(-slot.w / 2, -slot.h / 2, slot.w, slot.h, 9);
      }
    }
    beginDrag(type, x, y) {
      this.endDrag();
      this.draggingType = type;
      const def = WEIGHT_DEFS[type];
      this.dragGhost = this.add.image(x, y, def.spriteKey).setDisplaySize(54, 54).setAlpha(0.92).setDepth(20);
      this.refreshTrayCounts();
    }
    endDrag() {
      this.draggingType = null;
      if (this.dragGhost) {
        this.dragGhost.destroy();
        this.dragGhost = null;
      }
      this.refreshTrayCounts();
    }
    findPanUnder(x, y) {
      const ids = ["food", "tax", "cavalry"];
      const hitR = Math.max(46, this.panRadius + 16);
      for (const id of ids) {
        const b = this.beams[id];
        if (!b) continue;
        if (import_phaser.default.Math.Distance.Between(x, y, b.leftPos.x, b.leftPos.y) <= hitR) {
          return { pillar: id, side: "left" };
        }
        if (import_phaser.default.Math.Distance.Between(x, y, b.rightPos.x, b.rightPos.y) <= hitR) {
          return { pillar: id, side: "right" };
        }
      }
      return null;
    }
    onPanClicked(pillar, side) {
      if (sim.screen !== "playing" || sim.tutorialOpen) return;
      gameAudio.unlockAndStartBgm();
      if (sim.selectedWeight) {
        const ok = sim.placeWeight(sim.selectedWeight, pillar, side);
        if (!ok) {
          gameAudio.playSfx("warning", { volume: 0.45 });
        }
        return;
      }
      const onPan = sim.placedWeights.filter((w) => w.pillar === pillar && w.side === side);
      if (onPan.length > 0) {
        sim.removeWeight(onPan[onPan.length - 1].uid);
      }
    }
    syncFromSim() {
      if (this.traySlots.length !== sim.getUnlockedWeights().length) {
        this.rebuildTray(this.scale.width);
      } else {
        this.drawTrayChrome();
        this.refreshTrayCounts();
      }
      this.rebuildPlacedSprites();
    }
    rebuildPlacedSprites() {
      for (const s of this.placedSprites) {
        s.destroy();
      }
      this.placedSprites = [];
      const size = this.scale.height < 460 ? 30 : 38;
      for (const w of sim.placedWeights) {
        const def = WEIGHT_DEFS[w.type];
        const img = this.add.image(0, 0, def.spriteKey).setDisplaySize(size, size).setDepth(7).setInteractive({ useHandCursor: true }).setData("uid", w.uid).setData("pillar", w.pillar).setData("side", w.side);
        img.on("pointerdown", () => {
          if (sim.screen !== "playing" || sim.tutorialOpen) return;
          const uid = img.getData("uid");
          sim.removeWeight(uid);
        });
        this.placedSprites.push(img);
      }
    }
    spawnSparks(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 45 + Math.random() * 110;
        this.sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 40,
          life: 0.45 + Math.random() * 0.35,
          maxLife: 0.8,
          color,
          r: 2 + Math.random() * 2.5
        });
      }
    }
    drawFrame(eff) {
      const g = this.scaleGraphics;
      const fx = this.fxGraphics;
      g.clear();
      fx.clear();
      for (const m of this.dustMotes) {
        fx.fillStyle(16770984, m.alpha);
        fx.fillCircle(m.x, m.y, m.r);
      }
      for (const s of this.sparks) {
        const a = Math.max(0, s.life / s.maxLife);
        fx.fillStyle(s.color, a);
        fx.fillCircle(s.x, s.y, s.r);
      }
      const activeWeight = this.draggingType ?? sim.selectedWeight;
      let previewDelta = null;
      if (activeWeight && this.hoveredPan && sim.screen === "playing") {
        previewDelta = sim.getPlacementDelta(activeWeight, this.hoveredPan.pillar, this.hoveredPan.side);
      }
      const spineTop = this.pillarTopY - 34;
      const spineBottom = this.pillarBottomY + 42;
      g.fillStyle(6044689, 0.45);
      g.fillRoundedRect(this.centerX - 10, spineTop + 4, 24, spineBottom - spineTop, 8);
      g.fillStyle(12092973, 1);
      g.fillRoundedRect(this.centerX - 10, spineTop, 20, spineBottom - spineTop, 8);
      g.fillStyle(15911019, 0.7);
      g.fillRect(this.centerX - 4, spineTop + 6, 4, spineBottom - spineTop - 12);
      g.lineStyle(2, 6044689, 1);
      g.strokeRoundedRect(this.centerX - 10, spineTop, 20, spineBottom - spineTop, 8);
      g.fillStyle(9331486, 1);
      g.fillRoundedRect(this.centerX - 58, spineBottom - 6, 116, 16, 6);
      g.lineStyle(2, 5190412, 1);
      g.strokeRoundedRect(this.centerX - 58, spineBottom - 6, 116, 16, 6);
      const linkOffset = (this.beams.food?.beamLength ?? 320) * 0.27;
      g.lineStyle(3, 9397793, 0.52);
      g.beginPath();
      g.moveTo(this.centerX - linkOffset, this.pillarTopY);
      g.lineTo(this.centerX - linkOffset, this.pillarBottomY);
      g.moveTo(this.centerX + linkOffset, this.pillarTopY);
      g.lineTo(this.centerX + linkOffset, this.pillarBottomY);
      g.strokePath();
      const ids = ["food", "tax", "cavalry"];
      const chainDrop = this.scale.height < 460 ? 22 : 28;
      for (const id of ids) {
        const b = this.beams[id];
        const val = eff[id];
        const isBalanced = sim.isPillarBalanced(val);
        const isCritical = val <= 15 || val >= 85;
        const halfLen = b.beamLength / 2;
        const cos = Math.cos(b.currentAngle);
        const sin = Math.sin(b.currentAngle);
        const lx = this.centerX - halfLen * cos;
        const ly = b.y - halfLen * sin;
        const rx = this.centerX + halfLen * cos;
        const ry = b.y + halfLen * sin;
        b.leftPos = { x: lx, y: ly + chainDrop };
        b.rightPos = { x: rx, y: ry + chainDrop };
        b.leftHit.setPosition(b.leftPos.x, b.leftPos.y);
        b.rightHit.setPosition(b.rightPos.x, b.rightPos.y);
        b.leftLabel.setPosition(b.leftPos.x, b.leftPos.y + this.panRadius * 0.65);
        b.rightLabel.setPosition(b.rightPos.x, b.rightPos.y + this.panRadius * 0.65);
        const gaugeR = this.scale.height < 460 ? 26 : 32;
        g.lineStyle(6, 12071722, 0.45);
        g.beginPath();
        g.arc(this.centerX, b.y, gaugeR, import_phaser.default.Math.DegToRad(-155), import_phaser.default.Math.DegToRad(-25), false);
        g.strokePath();
        g.lineStyle(7, 2784079, 0.85);
        g.beginPath();
        g.arc(this.centerX, b.y, gaugeR, import_phaser.default.Math.DegToRad(-122), import_phaser.default.Math.DegToRad(-58), false);
        g.strokePath();
        g.lineStyle(9, 5190412, 0.4);
        g.beginPath();
        g.moveTo(lx, ly + 3);
        g.lineTo(rx, ry + 3);
        g.strokePath();
        g.lineStyle(8, isBalanced ? 13211195 : isCritical ? 12071722 : 14251812, 1);
        g.beginPath();
        g.moveTo(lx, ly);
        g.lineTo(rx, ry);
        g.strokePath();
        g.lineStyle(2.5, 16770723, 0.85);
        g.beginPath();
        g.moveTo(lx, ly - 1.5);
        g.lineTo(rx, ry - 1.5);
        g.strokePath();
        this.drawPan(g, lx, ly, b.leftPos.x, b.leftPos.y, "left", id, activeWeight !== null);
        this.drawPan(g, rx, ry, b.rightPos.x, b.rightPos.y, "right", id, activeWeight !== null);
        const medR = this.scale.height < 460 ? 18 : 22;
        g.fillStyle(16379349, 1);
        g.fillCircle(this.centerX, b.y, medR);
        g.lineStyle(3, isBalanced ? 2784079 : isCritical ? 12071722 : 14251812, 1);
        g.strokeCircle(this.centerX, b.y, medR);
        const showHudText = sim.screen !== "title";
        b.titleText.setVisible(showHudText);
        b.valueText.setVisible(showHudText).setText(`${Math.round(b.displayValue)}`);
        b.valueText.setColor(isBalanced ? "#1f5e3b" : isCritical ? "#9e2119" : "#9c520d");
        const statusStr = isBalanced ? "BALANCED" : val < SAFE_MIN ? "LOW" : "HIGH";
        b.statusText.setVisible(showHudText).setText(statusStr).setColor(isBalanced ? "#1f5e3b" : isCritical ? "#9e2119" : "#a85a0d");
        b.leftLabel.setVisible(showHudText);
        b.rightLabel.setVisible(showHudText);
        if (previewDelta && showHudText) {
          const d = previewDelta[id];
          if (d !== 0) {
            b.deltaText.setVisible(true).setText(d > 0 ? `+${d}` : `${d}`).setBackgroundColor(d > 0 ? "#2a7b4f" : "#b8332a");
          } else {
            b.deltaText.setVisible(false);
          }
        } else {
          b.deltaText.setVisible(false);
        }
      }
      const grouped = /* @__PURE__ */ new Map();
      for (const img of this.placedSprites) {
        const key = `${img.getData("pillar")}_${img.getData("side")}`;
        const list = grouped.get(key) ?? [];
        list.push(img);
        grouped.set(key, list);
      }
      for (const [, list] of grouped) {
        for (let i = 0; i < list.length; i++) {
          const img = list[i];
          const pillar = img.getData("pillar");
          const side = img.getData("side");
          const b = this.beams[pillar];
          if (!b) continue;
          const panPos = side === "left" ? b.leftPos : b.rightPos;
          const offsetX = list.length === 1 ? 0 : i === 0 ? -14 : 14;
          img.setPosition(panPos.x + offsetX, panPos.y - 6);
          img.setVisible(sim.screen !== "title");
        }
      }
    }
    drawPan(g, tipX, tipY, panX, panY, side, pillar, canDrop) {
      const r = this.panRadius;
      const isHovered = this.hoveredPan?.pillar === pillar && this.hoveredPan?.side === side;
      const panCount = sim.placedWeights.filter((w) => w.pillar === pillar && w.side === side).length;
      const isFull = panCount >= MAX_WEIGHTS_PER_PAN;
      g.lineStyle(2, 8016919, 0.9);
      g.beginPath();
      g.moveTo(tipX, tipY);
      g.lineTo(panX - r * 0.78, panY);
      g.moveTo(tipX, tipY);
      g.lineTo(panX + r * 0.78, panY);
      g.strokePath();
      if (canDrop && !isFull && sim.screen === "playing") {
        g.lineStyle(isHovered ? 3.5 : 2, isHovered ? 15900733 : 2784079, isHovered ? 0.95 : 0.45);
        g.strokeEllipse(panX, panY + 2, r * 2.25, r * 0.95);
      }
      g.fillStyle(isHovered && canDrop ? 15906903 : 13079096, 1);
      g.fillEllipse(panX, panY + 3, r * 1.9, r * 0.68);
      g.lineStyle(2, 6044689, 1);
      g.strokeEllipse(panX, panY + 3, r * 1.9, r * 0.68);
      g.fillStyle(16113580, 0.72);
      g.fillEllipse(panX, panY + 1, r * 1.45, r * 0.42);
    }
  };

  // src/ui.ts
  var GameUI = class {
    titleScreen = document.getElementById("title-screen");
    titleRecords = document.getElementById("title-records");
    btnStart = document.getElementById("btn-start");
    uiRoot = document.getElementById("ui-root");
    hudSeason = document.getElementById("hud-season");
    hudRank = document.getElementById("hud-rank");
    hudStability = document.getElementById("hud-stability");
    hudStabilityFill = document.getElementById("hud-stability-fill");
    hudTreasury = document.getElementById("hud-treasury");
    hudScore = document.getElementById("hud-score");
    decreeBadge = document.getElementById("decree-badge");
    btnDecrees = document.getElementById("btn-decrees");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    btnResetWeights = document.getElementById("btn-reset-weights");
    btnEndSeason = document.getElementById("btn-end-season");
    helperHint = document.getElementById("helper-hint");
    eventStrip = document.getElementById("event-strip");
    evStripTag = document.getElementById("ev-strip-tag");
    evStripTitle = document.getElementById("ev-strip-title");
    evStripMods = document.getElementById("ev-strip-mods");
    modalBackdrop = document.getElementById("modal-backdrop");
    modalEyebrow = document.getElementById("modal-eyebrow");
    modalTitle = document.getElementById("modal-title");
    modalBody = document.getElementById("modal-body");
    modalFooter = document.getElementById("modal-footer");
    modalCloseX = document.getElementById("modal-close-x");
    tutorialStepIndex = 0;
    modalDismissCallback = null;
    conceptQueue = [];
    constructor() {
      this.bindEvents();
      this.updateDeviceHint();
      this.refreshMuteIcon();
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("click");
        this.startFromTitle();
      });
      this.btnResetWeights.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("rustle");
        sim.clearPlacedWeights();
      });
      this.btnEndSeason.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        if (sim.screen !== "playing" || sim.tutorialOpen) return;
        sim.endSeason();
      });
      this.btnDecrees.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("click");
        this.openDecreesModal();
      });
      this.btnGlossary.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("click");
        this.openGlossaryModal();
      });
      this.btnMute.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.toggleMute();
        this.refreshMuteIcon();
      });
      this.eventStrip.addEventListener("click", () => {
        if (sim.activeEvent) {
          gameAudio.playSfx("click");
          this.openEventDetailModal(sim.activeEvent);
        }
      });
      this.modalCloseX.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeModal();
      });
      sim.on("stateChanged", () => this.refreshHud());
      sim.on("recordsChanged", () => this.refreshTitleRecords());
      sim.on("runStarted", (payload) => {
        this.titleScreen.classList.add("hidden");
        this.uiRoot.classList.remove("hidden");
        this.refreshHud();
        if (payload.showTutorial) {
          this.openTutorial(0);
        }
      });
      sim.on("decreeCast", (def) => {
        gameAudio.playSfx("decree");
        this.queueConceptIfNew(def.conceptId);
      });
      sim.on("seasonResolved", (res) => {
        if (res.gameOver) {
          gameAudio.playSfx("warning");
          this.openGameOverModal(res);
        } else {
          if (res.promotedTo) {
            gameAudio.playSfx("decree");
          } else if (res.balancedCount === 3) {
            gameAudio.playSfx("season");
          } else {
            gameAudio.playSfx("horn");
          }
          this.openSeasonDispatchModal(res);
        }
      });
    }
    startFromTitle() {
      if (sim.screen !== "title") return;
      sim.startNewRun(true);
    }
    refreshTitleRecords() {
      const r = sim.records;
      if (r.bestSeasons > 0 || r.highScore > 0) {
        this.titleRecords.classList.remove("hidden");
        this.titleRecords.innerHTML = `
        <div class="hud-pill"><span class="hud-label">Best Score</span><strong>${r.highScore}</strong></div>
        <div class="hud-pill"><span class="hud-label">Seasons</span><strong>${r.bestSeasons}</strong></div>
        <div class="hud-pill"><span class="hud-label">Top Rank</span><strong>${r.highestRank}</strong></div>
      `;
      } else {
        this.titleRecords.classList.add("hidden");
      }
    }
    refreshMuteIcon() {
      this.btnMute.textContent = gameAudio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
    }
    updateDeviceHint() {
      const coarse = window.matchMedia?.("(pointer: coarse)").matches;
      if (coarse) {
        this.helperHint.innerHTML = "Tap a weight below, then tap <strong>\u2212 Ease</strong> or <strong>+ Boost</strong> on any beam.";
      } else {
        this.helperHint.innerHTML = "Drag a weight onto any pan \u2014 or click a weight, then click <strong>\u2212 Ease</strong> or <strong>+ Boost</strong>.";
      }
    }
    refreshHud() {
      this.hudSeason.textContent = `Y${sim.year} \u2022 ${sim.seasonName}`;
      this.hudRank.textContent = sim.currentRank.title;
      this.hudStability.textContent = `${sim.stability}%`;
      this.hudStabilityFill.style.width = `${sim.stability}%`;
      if (sim.stability >= 55) {
        this.hudStabilityFill.style.background = "linear-gradient(90deg, #2a7b4f, #47a86b)";
      } else if (sim.stability >= 30) {
        this.hudStabilityFill.style.background = "linear-gradient(90deg, #c77b18, #e69d2c)";
      } else {
        this.hudStabilityFill.style.background = "linear-gradient(90deg, #b8332a, #e05248)";
      }
      this.hudTreasury.textContent = `${sim.treasury} \u{1FA99}`;
      this.hudScore.textContent = `${sim.score}`;
      const unlockedDecrees = sim.getUnlockedDecrees();
      const castableCount = unlockedDecrees.filter((d) => sim.canCastDecree(d.id).ok).length;
      this.decreeBadge.textContent = `${castableCount}`;
      if (sim.activeEvent) {
        this.eventStrip.classList.remove("hidden");
        this.evStripTag.textContent = sim.activeEvent.tag;
        this.evStripTitle.textContent = sim.activeEvent.title;
        this.evStripMods.textContent = this.formatDeltaSummary(sim.activeEvent.effects);
      } else {
        this.eventStrip.classList.add("hidden");
      }
      this.btnResetWeights.disabled = sim.placedWeights.length === 0;
    }
    formatDeltaSummary(d) {
      const parts = [];
      if (d.food !== 0) parts.push(`Food ${d.food > 0 ? "+" : ""}${d.food}`);
      if (d.tax !== 0) parts.push(`Tax ${d.tax > 0 ? "+" : ""}${d.tax}`);
      if (d.cavalry !== 0) parts.push(`Cavalry ${d.cavalry > 0 ? "+" : ""}${d.cavalry}`);
      return parts.join(" \u2022 ");
    }
    openTutorial(stepIndex) {
      this.tutorialStepIndex = stepIndex;
      sim.tutorialOpen = true;
      const step = TUTORIAL_STEPS[stepIndex];
      const dotsHtml = TUTORIAL_STEPS.map(
        (_, i) => `<span class="step-dot ${i === stepIndex ? "active" : ""}"></span>`
      ).join("");
      this.showModal({
        eyebrow: step.eyebrow,
        title: step.title,
        bodyHtml: `
        <p>${step.body.replace(/\n/g, "<br/>")}</p>
        <div class="callout-box">
          <div class="callout-title">${step.calloutTitle}</div>
          <div>${step.calloutText}</div>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Real-World Link</div>
          <div>${step.realWorld}</div>
        </div>
      `,
        footerHtml: `
        <div class="step-dots">${dotsHtml}</div>
        <button id="tut-skip" class="btn" type="button">Skip</button>
        ${stepIndex > 0 ? '<button id="tut-prev" class="btn" type="button">Back</button>' : ""}
        <button id="tut-next" class="btn btn-primary" type="button">
          ${stepIndex < TUTORIAL_STEPS.length - 1 ? "Next \u25B8" : "Start Balancing"}
        </button>
      `,
        onDismiss: () => {
          sim.tutorialOpen = false;
          if (!sim.records.tutorialCompleted) {
            sim.records.tutorialCompleted = true;
            sim.emit("recordsChanged", sim.records);
          }
        }
      });
      document.getElementById("tut-skip")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeModal();
      });
      document.getElementById("tut-prev")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.openTutorial(stepIndex - 1);
      });
      document.getElementById("tut-next")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        if (stepIndex < TUTORIAL_STEPS.length - 1) {
          this.openTutorial(stepIndex + 1);
        } else {
          this.closeModal();
        }
      });
    }
    queueConceptIfNew(conceptId) {
      if (!conceptId) return;
      if (!sim.markConceptSeen(conceptId)) return;
      const entry = sim.getGlossaryEntry(conceptId);
      if (!entry) return;
      if (this.modalBackdrop.classList.contains("hidden")) {
        this.openConceptPopup(entry);
      } else {
        this.conceptQueue.push(entry);
      }
    }
    openConceptPopup(entry) {
      this.showModal({
        eyebrow: `New Concept \u2022 ${entry.category}`,
        title: entry.term,
        bodyHtml: `
        <p><strong>Plain-English Meaning:</strong> ${entry.plainDefinition}</p>
        <div class="callout-box">
          <div class="callout-title">How It Works in Grain &amp; Garrison</div>
          <div>${entry.inGameRole}</div>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Real-World Connection</div>
          <div>${entry.realWorldConnection}</div>
        </div>
      `,
        footerHtml: `<button id="concept-ok" class="btn btn-primary" type="button">Got It!</button>`
      });
      document.getElementById("concept-ok")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeModal();
      });
    }
    openSeasonDispatchModal(res) {
      const promoHtml = res.promotedTo ? `
        <div class="callout-box" style="border-left-color:#2a7b4f; background:rgba(42,123,79,0.12);">
          <div class="callout-title" style="color:#1f5e3b;">\u2605 Imperial Promotion: ${res.promotedTo.title}</div>
          <div>${res.promotedTo.rewardText} (+${res.promotedTo.treasuryBonus} Silver Tankas)</div>
        </div>
      ` : "";
      const eventHtml = res.newEvent ? `
        <div class="callout-box">
          <div class="callout-title">${res.newEvent.tag} \u2014 ${res.newEvent.title}</div>
          <p style="margin:0 0 6px;">${res.newEvent.description}</p>
          <strong>Scale Shift: ${this.formatDeltaSummary(res.newEvent.effects)}</strong>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Real-World Connection</div>
          <div>${res.newEvent.realWorldLink}</div>
        </div>
      ` : "";
      if (sim.seasonNumber === 2) {
        this.queueConceptIfNew("royal_decree");
      }
      if (res.newEvent?.conceptId) {
        this.queueConceptIfNew(res.newEvent.conceptId);
      }
      this.showModal({
        eyebrow: `Year ${res.year} ${res.seasonName} Complete`,
        title: res.victoryMilestone ? "Master of the Frontier!" : res.balancedCount === 3 ? "Equilibrium Maintained!" : "Season Report & New Dispatch",
        bodyHtml: `
        <div class="summary-grid">
          <div class="summary-stat">
            <span class="val">${res.stabilityDelta >= 0 ? "+" : ""}${res.stabilityDelta}%</span>
            <span class="lbl">Stability</span>
          </div>
          <div class="summary-stat">
            <span class="val">+${res.treasuryDelta}</span>
            <span class="lbl">Treasury Tankas</span>
          </div>
          <div class="summary-stat">
            <span class="val">+${res.scoreDelta}</span>
            <span class="lbl">Score</span>
          </div>
        </div>
        <p>${res.lessonNote}</p>
        ${promoHtml}
        ${eventHtml}
      `,
        footerHtml: `<button id="dispatch-continue" class="btn btn-primary" type="button">Begin Y${sim.year} ${sim.seasonName} \u25B8</button>`
      });
      document.getElementById("dispatch-continue")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeModal();
      });
    }
    openEventDetailModal(ev) {
      this.showModal({
        eyebrow: `Active Frontier Dispatch \u2022 ${ev.tag}`,
        title: ev.title,
        bodyHtml: `
        <p>${ev.description}</p>
        <div class="callout-box">
          <div class="callout-title">Current Beam Modifiers</div>
          <div><strong>${this.formatDeltaSummary(ev.effects)}</strong></div>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Real-World Connection</div>
          <div>${ev.realWorldLink}</div>
        </div>
      `,
        footerHtml: `<button id="ev-close" class="btn btn-primary" type="button">Return to Scale</button>`
      });
      document.getElementById("ev-close")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeModal();
      });
    }
    openDecreesModal() {
      const cardsHtml = DECREES.map((d) => {
        const check = sim.canCastDecree(d.id);
        const isActive = sim.activeDecrees.some((a) => a.id === d.id);
        return `
        <div class="decree-card">
          <div class="decree-top">
            <span class="decree-name">${d.name}</span>
            <span class="decree-cost">${d.cost} Tankas</span>
          </div>
          <p style="margin:0 0 6px; font-size:14px;">${d.description}</p>
          <div style="font-size:13px; font-weight:700; color:#2a7b4f; margin-bottom:6px;">
            Effect: ${this.formatDeltaSummary(d.effects)}${d.stabilityBonus ? ` \u2022 Stability +${d.stabilityBonus}%` : ""}
          </div>
          <div style="font-size:12.5px; color:#3c465c; margin-bottom:8px;">${d.realWorldLink}</div>
          <button
            class="btn ${check.ok ? "btn-primary" : ""} decree-cast-btn"
            data-decree-id="${d.id}"
            type="button"
            ${check.ok ? "" : "disabled"}
          >
            ${isActive ? "Active This Season" : check.ok ? "Issue Decree" : check.reason ?? "Locked"}
          </button>
        </div>
      `;
      }).join("");
      this.showModal({
        eyebrow: `Royal Court Policy Tools \u2022 Treasury: ${sim.treasury} Tankas`,
        title: "Royal Decrees",
        bodyHtml: `<div class="decree-grid">${cardsHtml}</div>`,
        footerHtml: `<button id="decree-done" class="btn" type="button">Close</button>`
      });
      document.getElementById("decree-done")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeModal();
      });
      this.modalBody.querySelectorAll(".decree-cast-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.decreeId;
          if (id && sim.castDecree(id)) {
            this.closeModal();
          }
        });
      });
    }
    openGlossaryModal() {
      const itemsHtml = GLOSSARY.map(
        (g) => `
        <div class="glossary-item">
          <div class="decree-top">
            <span class="decree-name">${g.term}</span>
            <span class="decree-cost">${g.category}</span>
          </div>
          <p style="margin:0 0 5px; font-size:14px;">${g.plainDefinition}</p>
          <div style="font-size:13px; color:#4b473f; margin-bottom:4px;"><strong>In Game:</strong> ${g.inGameRole}</div>
          <div style="font-size:13px; color:#23304c;"><strong>Real World:</strong> ${g.realWorldConnection}</div>
        </div>
      `
      ).join("");
      this.showModal({
        eyebrow: "K\u201312 Study Guide & Economic Dictionary",
        title: "Quartermaster\u2019s Glossary",
        bodyHtml: `<div class="glossary-list">${itemsHtml}</div>`,
        footerHtml: `
        <button id="gloss-tutorial" class="btn" type="button">Replay Tutorial</button>
        <button id="gloss-close" class="btn btn-primary" type="button">Close</button>
      `
      });
      document.getElementById("gloss-tutorial")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.openTutorial(0);
      });
      document.getElementById("gloss-close")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeModal();
      });
    }
    openGameOverModal(res) {
      const takeaways = sim.getEndOfRunTakeaways().map((t) => `<li style="margin-bottom:6px;">${t}</li>`).join("");
      const collapsedText = res.collapsedPillars.length > 0 ? `Critical collapse: ${res.collapsedPillars.map((p) => PILLAR_INFO[p].label).join(", ")}.` : "";
      this.showModal({
        eyebrow: "Frontier Ledger Closed \u2022 Lesson Summary",
        title: "The Scales Have Tipped",
        bodyHtml: `
        <p><strong>${res.collapseReason ?? "Realm Stability fell to zero."}</strong> ${collapsedText}</p>
        <div class="summary-grid">
          <div class="summary-stat">
            <span class="val">${res.seasonNumber}</span>
            <span class="lbl">Seasons Served</span>
          </div>
          <div class="summary-stat">
            <span class="val">${sim.score}</span>
            <span class="lbl">Final Score</span>
          </div>
          <div class="summary-stat">
            <span class="val">${sim.currentRank.title}</span>
            <span class="lbl">Rank Earned</span>
          </div>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Key Economic Takeaways</div>
          <ul style="margin:4px 0 0; padding-left:18px;">${takeaways}</ul>
        </div>
      `,
        footerHtml: `<button id="btn-play-again" class="btn btn-primary" type="button">Play Again</button>`,
        allowCloseX: false
      });
      document.getElementById("btn-play-again")?.addEventListener("click", () => {
        gameAudio.playSfx("click");
        this.closeModal();
        sim.startNewRun(false);
      });
    }
    isModalOpen() {
      return !this.modalBackdrop.classList.contains("hidden");
    }
    activateModalPrimary() {
      if (!this.isModalOpen()) return false;
      const primary = this.modalFooter.querySelector(".btn-primary");
      if (primary && !primary.disabled) {
        primary.click();
        return true;
      }
      this.closeModal();
      return true;
    }
    showModal(opts) {
      this.modalEyebrow.textContent = opts.eyebrow;
      this.modalTitle.textContent = opts.title;
      this.modalBody.innerHTML = opts.bodyHtml;
      this.modalFooter.innerHTML = opts.footerHtml;
      this.modalCloseX.style.display = opts.allowCloseX === false ? "none" : "inline-flex";
      this.modalDismissCallback = opts.onDismiss ?? null;
      this.uiRoot.classList.add("hidden");
      this.modalBackdrop.classList.remove("hidden");
    }
    closeModal() {
      this.modalBackdrop.classList.add("hidden");
      if (sim.screen === "playing") {
        this.uiRoot.classList.remove("hidden");
      }
      const cb = this.modalDismissCallback;
      this.modalDismissCallback = null;
      if (cb) cb();
      if (this.conceptQueue.length > 0 && sim.screen === "playing") {
        const next = this.conceptQueue.shift();
        this.openConceptPopup(next);
      }
    }
  };

  // src/main.ts
  var STORAGE_KEY = "grain_garrison_records_v1";
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    void gameAudio.preload();
    const saved = await loadState(STORAGE_KEY, DEFAULT_RECORDS);
    sim.hydrateRecords(saved);
    const ui = new GameUI();
    ui.refreshTitleRecords();
    sim.on("recordsChanged", (records) => {
      void saveState(STORAGE_KEY, records);
    });
    registerAutoSave(() => ({ [STORAGE_KEY]: sim.records }), { intervalMs: 15e3 });
    const scaleScene = new ScaleScene();
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#2b2116",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [scaleScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    const pillarOrder = ["food", "tax", "cavalry"];
    let focusedPillarIdx = 2;
    const pickFirstAvailableWeight = () => {
      if (sim.selectedWeight && sim.getAvailableWeightCount(sim.selectedWeight) > 0) {
        return sim.selectedWeight;
      }
      const unlocked = sim.getUnlockedWeights();
      const preferred = {
        food: "grain",
        tax: "tax",
        cavalry: "cavalry"
      };
      const pref = preferred[pillarOrder[focusedPillarIdx]];
      if (sim.getAvailableWeightCount(pref) > 0) return pref;
      for (const w of unlocked) {
        if (sim.getAvailableWeightCount(w) > 0) return w;
      }
      return null;
    };
    window.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (sim.screen === "title") {
          e.preventDefault();
          gameAudio.unlockAndStartBgm();
          ui.startFromTitle();
          return;
        }
        if (ui.isModalOpen()) {
          e.preventDefault();
          gameAudio.unlockAndStartBgm();
          ui.activateModalPrimary();
          return;
        }
      }
      if (e.key === "Escape" && ui.isModalOpen()) {
        ui.closeModal();
        return;
      }
      if (sim.screen !== "playing" || ui.isModalOpen()) return;
      const k = e.key.toLowerCase();
      if (e.key === "1") sim.selectWeight("grain");
      else if (e.key === "2") sim.selectWeight("tax");
      else if (e.key === "3") sim.selectWeight("cavalry");
      else if (e.key === "4") sim.selectWeight("trade");
      else if (e.key === "5") sim.selectWeight("granary");
      else if (e.key === "ArrowUp" || k === "w") {
        focusedPillarIdx = (focusedPillarIdx + 2) % 3;
        gameAudio.playSfx("click", { volume: 0.45 });
      } else if (e.key === "ArrowDown" || k === "s") {
        focusedPillarIdx = (focusedPillarIdx + 1) % 3;
        gameAudio.playSfx("click", { volume: 0.45 });
      } else if (e.key === "ArrowRight" || k === "d") {
        const w = pickFirstAvailableWeight();
        if (w) sim.placeWeight(w, pillarOrder[focusedPillarIdx], "right");
      } else if (e.key === "ArrowLeft" || k === "a") {
        const w = pickFirstAvailableWeight();
        if (w) sim.placeWeight(w, pillarOrder[focusedPillarIdx], "left");
      } else if (k === "r") sim.clearPlacedWeights();
      else if (k === "g") ui.openGlossaryModal();
      else if (k === "c") ui.openDecreesModal();
      else if (k === "m") {
        gameAudio.toggleMute();
        ui.refreshMuteIcon();
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        sim.endSeason();
      }
    });
    window.game = {
      get state() {
        const pillars = sim.getEffectivePillars();
        return {
          screen: sim.screen,
          score: sim.score,
          lives: Math.max(0, Math.ceil(sim.stability / 25)),
          stability: sim.stability,
          treasury: sim.treasury,
          seasonNumber: sim.seasonNumber,
          year: sim.year,
          seasonName: sim.seasonName,
          rank: sim.currentRank.title,
          pillars,
          placedCount: sim.placedWeights.length,
          tutorialOpen: sim.tutorialOpen,
          player: { x: Math.round(window.innerWidth / 2), y: Math.round(window.innerHeight / 2) }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          if (scaleScene.sys?.isActive()) {
            scaleScene.stepSimulation(dt);
          }
        }
      },
      pause() {
        sim.paused = true;
        game.scene.pause("ScaleScene");
      },
      resume() {
        sim.paused = false;
        game.scene.resume("ScaleScene");
      },
      placeWeightForTest(type, pillar, side) {
        return sim.placeWeight(type, pillar, side);
      },
      endSeasonForTest() {
        return sim.endSeason();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWtiSFhRTS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvU2NhbGVTY2VuZS50cyIsICIuLi9zcmMvZGF0YS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCByZWdpc3RlckF1dG9TYXZlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IGdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgU2NhbGVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1NjYWxlU2NlbmUnO1xuaW1wb3J0IHsgREVGQVVMVF9SRUNPUkRTLCBzaW0gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgUGFuU2lkZSwgUGVyc2lzdGVudFJlY29yZHMsIFBpbGxhcklkLCBXZWlnaHRUeXBlIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBHYW1lVUkgfSBmcm9tICcuL3VpJztcblxuY29uc3QgU1RPUkFHRV9LRVkgPSAnZ3JhaW5fZ2Fycmlzb25fcmVjb3Jkc192MSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIEVuc3VyZSBvZmZsaW5lIFNwZWN0cmFsIGZvbnRzIGFyZSBsb2FkZWQgYmVmb3JlIFBoYXNlciBkcmF3cyBjYW52YXMgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmVcbiAgICB9XG4gIH1cblxuICAvLyBQcmVsb2FkIGF1ZGlvIGFzc2V0cyBpbiBiYWNrZ3JvdW5kXG4gIHZvaWQgZ2FtZUF1ZGlvLnByZWxvYWQoKTtcblxuICAvLyBIeWRyYXRlIHBlcnNpc3RlbnQgcmVjb3JkcyBzYWZlbHlcbiAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8UGVyc2lzdGVudFJlY29yZHM+KFNUT1JBR0VfS0VZLCBERUZBVUxUX1JFQ09SRFMpO1xuICBzaW0uaHlkcmF0ZVJlY29yZHMoc2F2ZWQpO1xuXG4gIGNvbnN0IHVpID0gbmV3IEdhbWVVSSgpO1xuICB1aS5yZWZyZXNoVGl0bGVSZWNvcmRzKCk7XG5cbiAgc2ltLm9uKCdyZWNvcmRzQ2hhbmdlZCcsIChyZWNvcmRzOiBQZXJzaXN0ZW50UmVjb3JkcykgPT4ge1xuICAgIHZvaWQgc2F2ZVN0YXRlKFNUT1JBR0VfS0VZLCByZWNvcmRzKTtcbiAgfSk7XG5cbiAgcmVnaXN0ZXJBdXRvU2F2ZSgoKSA9PiAoeyBbU1RPUkFHRV9LRVldOiBzaW0ucmVjb3JkcyB9KSwgeyBpbnRlcnZhbE1zOiAxNTAwMCB9KTtcblxuICBjb25zdCBzY2FsZVNjZW5lID0gbmV3IFNjYWxlU2NlbmUoKTtcbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMmIyMTE2JyxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NhbGVTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIGFjY2Vzc2liaWxpdHlcbiAgY29uc3QgcGlsbGFyT3JkZXI6IFBpbGxhcklkW10gPSBbJ2Zvb2QnLCAndGF4JywgJ2NhdmFscnknXTtcbiAgbGV0IGZvY3VzZWRQaWxsYXJJZHggPSAyOyAvLyBTdGFydCBmb2N1c2VkIG9uIENhdmFscnkgKG5lZWRzIGhlbHAgaW4gU2Vhc29uIDEpXG5cbiAgY29uc3QgcGlja0ZpcnN0QXZhaWxhYmxlV2VpZ2h0ID0gKCk6IFdlaWdodFR5cGUgfCBudWxsID0+IHtcbiAgICBpZiAoc2ltLnNlbGVjdGVkV2VpZ2h0ICYmIHNpbS5nZXRBdmFpbGFibGVXZWlnaHRDb3VudChzaW0uc2VsZWN0ZWRXZWlnaHQpID4gMCkge1xuICAgICAgcmV0dXJuIHNpbS5zZWxlY3RlZFdlaWdodDtcbiAgICB9XG4gICAgY29uc3QgdW5sb2NrZWQgPSBzaW0uZ2V0VW5sb2NrZWRXZWlnaHRzKCk7XG4gICAgLy8gUHJlZmVyIG1hdGNoaW5nIHdlaWdodCBmb3IgZm9jdXNlZCBwaWxsYXIgaWYgYXZhaWxhYmxlXG4gICAgY29uc3QgcHJlZmVycmVkOiBSZWNvcmQ8UGlsbGFySWQsIFdlaWdodFR5cGU+ID0ge1xuICAgICAgZm9vZDogJ2dyYWluJyxcbiAgICAgIHRheDogJ3RheCcsXG4gICAgICBjYXZhbHJ5OiAnY2F2YWxyeScsXG4gICAgfTtcbiAgICBjb25zdCBwcmVmID0gcHJlZmVycmVkW3BpbGxhck9yZGVyW2ZvY3VzZWRQaWxsYXJJZHhdXTtcbiAgICBpZiAoc2ltLmdldEF2YWlsYWJsZVdlaWdodENvdW50KHByZWYpID4gMCkgcmV0dXJuIHByZWY7XG4gICAgZm9yIChjb25zdCB3IG9mIHVubG9ja2VkKSB7XG4gICAgICBpZiAoc2ltLmdldEF2YWlsYWJsZVdlaWdodENvdW50KHcpID4gMCkgcmV0dXJuIHc7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9O1xuXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykge1xuICAgICAgaWYgKHNpbS5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdWkuc3RhcnRGcm9tVGl0bGUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHVpLmlzTW9kYWxPcGVuKCkpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdWkuYWN0aXZhdGVNb2RhbFByaW1hcnkoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZS5rZXkgPT09ICdFc2NhcGUnICYmIHVpLmlzTW9kYWxPcGVuKCkpIHtcbiAgICAgIHVpLmNsb3NlTW9kYWwoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB1aS5pc01vZGFsT3BlbigpKSByZXR1cm47XG5cbiAgICBjb25zdCBrID0gZS5rZXkudG9Mb3dlckNhc2UoKTtcbiAgICBpZiAoZS5rZXkgPT09ICcxJykgc2ltLnNlbGVjdFdlaWdodCgnZ3JhaW4nKTtcbiAgICBlbHNlIGlmIChlLmtleSA9PT0gJzInKSBzaW0uc2VsZWN0V2VpZ2h0KCd0YXgnKTtcbiAgICBlbHNlIGlmIChlLmtleSA9PT0gJzMnKSBzaW0uc2VsZWN0V2VpZ2h0KCdjYXZhbHJ5Jyk7XG4gICAgZWxzZSBpZiAoZS5rZXkgPT09ICc0Jykgc2ltLnNlbGVjdFdlaWdodCgndHJhZGUnKTtcbiAgICBlbHNlIGlmIChlLmtleSA9PT0gJzUnKSBzaW0uc2VsZWN0V2VpZ2h0KCdncmFuYXJ5Jyk7XG4gICAgZWxzZSBpZiAoZS5rZXkgPT09ICdBcnJvd1VwJyB8fCBrID09PSAndycpIHtcbiAgICAgIGZvY3VzZWRQaWxsYXJJZHggPSAoZm9jdXNlZFBpbGxhcklkeCArIDIpICUgMztcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdBcnJvd0Rvd24nIHx8IGsgPT09ICdzJykge1xuICAgICAgZm9jdXNlZFBpbGxhcklkeCA9IChmb2N1c2VkUGlsbGFySWR4ICsgMSkgJSAzO1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93UmlnaHQnIHx8IGsgPT09ICdkJykge1xuICAgICAgY29uc3QgdyA9IHBpY2tGaXJzdEF2YWlsYWJsZVdlaWdodCgpO1xuICAgICAgaWYgKHcpIHNpbS5wbGFjZVdlaWdodCh3LCBwaWxsYXJPcmRlcltmb2N1c2VkUGlsbGFySWR4XSwgJ3JpZ2h0Jyk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93TGVmdCcgfHwgayA9PT0gJ2EnKSB7XG4gICAgICBjb25zdCB3ID0gcGlja0ZpcnN0QXZhaWxhYmxlV2VpZ2h0KCk7XG4gICAgICBpZiAodykgc2ltLnBsYWNlV2VpZ2h0KHcsIHBpbGxhck9yZGVyW2ZvY3VzZWRQaWxsYXJJZHhdLCAnbGVmdCcpO1xuICAgIH0gZWxzZSBpZiAoayA9PT0gJ3InKSBzaW0uY2xlYXJQbGFjZWRXZWlnaHRzKCk7XG4gICAgZWxzZSBpZiAoayA9PT0gJ2cnKSB1aS5vcGVuR2xvc3NhcnlNb2RhbCgpO1xuICAgIGVsc2UgaWYgKGsgPT09ICdjJykgdWkub3BlbkRlY3JlZXNNb2RhbCgpO1xuICAgIGVsc2UgaWYgKGsgPT09ICdtJykge1xuICAgICAgZ2FtZUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHVpLnJlZnJlc2hNdXRlSWNvbigpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgc2ltLmVuZFNlYXNvbigpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdCAmIHZlcmlmaWNhdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBwaWxsYXJzID0gc2ltLmdldEVmZmVjdGl2ZVBpbGxhcnMoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc2ltLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHNpbS5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbChzaW0uc3RhYmlsaXR5IC8gMjUpKSxcbiAgICAgICAgc3RhYmlsaXR5OiBzaW0uc3RhYmlsaXR5LFxuICAgICAgICB0cmVhc3VyeTogc2ltLnRyZWFzdXJ5LFxuICAgICAgICBzZWFzb25OdW1iZXI6IHNpbS5zZWFzb25OdW1iZXIsXG4gICAgICAgIHllYXI6IHNpbS55ZWFyLFxuICAgICAgICBzZWFzb25OYW1lOiBzaW0uc2Vhc29uTmFtZSxcbiAgICAgICAgcmFuazogc2ltLmN1cnJlbnRSYW5rLnRpdGxlLFxuICAgICAgICBwaWxsYXJzLFxuICAgICAgICBwbGFjZWRDb3VudDogc2ltLnBsYWNlZFdlaWdodHMubGVuZ3RoLFxuICAgICAgICB0dXRvcmlhbE9wZW46IHNpbS50dXRvcmlhbE9wZW4sXG4gICAgICAgIHBsYXllcjogeyB4OiBNYXRoLnJvdW5kKHdpbmRvdy5pbm5lcldpZHRoIC8gMiksIHk6IE1hdGgucm91bmQod2luZG93LmlubmVySGVpZ2h0IC8gMikgfSxcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBpZiAoc2NhbGVTY2VuZS5zeXM/LmlzQWN0aXZlKCkpIHtcbiAgICAgICAgICBzY2FsZVNjZW5lLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICAgIGdhbWUuc2NlbmUucGF1c2UoJ1NjYWxlU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIGdhbWUuc2NlbmUucmVzdW1lKCdTY2FsZVNjZW5lJyk7XG4gICAgfSxcbiAgICBwbGFjZVdlaWdodEZvclRlc3QodHlwZTogV2VpZ2h0VHlwZSwgcGlsbGFyOiBQaWxsYXJJZCwgc2lkZTogUGFuU2lkZSkge1xuICAgICAgcmV0dXJuIHNpbS5wbGFjZVdlaWdodCh0eXBlLCBwaWxsYXIsIHNpZGUpO1xuICAgIH0sXG4gICAgZW5kU2Vhc29uRm9yVGVzdCgpIHtcbiAgICAgIHJldHVybiBzaW0uZW5kU2Vhc29uKCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjbGluaydcbiAgfCAnY3JlYWsnXG4gIHwgJ3J1c3RsZSdcbiAgfCAnaG9ybidcbiAgfCAnZGVjcmVlJ1xuICB8ICdzZWFzb24nXG4gIHwgJ3dhcm5pbmcnXG4gIHwgJ2NsaWNrJztcblxuY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzIsXG4gICAgICBzZnhWb2x1bWU6IDAuNzUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2dyYWluX2dhcnJpc29uX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tZ3IubG9hZCh7XG4gICAgICBiZ21fY291cnQ6ICdhc3NldHMvYXVkaW8vYmdtX2NvdXJ0Lm1wMycsXG4gICAgICBjbGluazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpbmsud2F2JyxcbiAgICAgIGNyZWFrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jcmVhay53YXYnLFxuICAgICAgcnVzdGxlOiAnYXNzZXRzL2F1ZGlvL3NmeF9ydXN0bGUud2F2JyxcbiAgICAgIGhvcm46ICdhc3NldHMvYXVkaW8vc2Z4X2hvcm4ud2F2JyxcbiAgICAgIGRlY3JlZTogJ2Fzc2V0cy9hdWRpby9zZnhfZGVjcmVlLndhdicsXG4gICAgICBzZWFzb246ICdhc3NldHMvYXVkaW8vc2Z4X3NlYXNvbi53YXYnLFxuICAgICAgd2FybmluZzogJ2Fzc2V0cy9hdWRpby9zZnhfd2FybmluZy53YXYnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ21fY291cnQnLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KGtleSwge1xuICAgICAgdm9sdW1lOiBvcHRzPy52b2x1bWUgPz8gMC44NSxcbiAgICAgIGppdHRlcjogb3B0cz8uaml0dGVyID8/IDAuMDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLmRpc3Bvc2UoKTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgZ2FtZUF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGdhbWVBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IFBJTExBUl9JTkZPLCBTQUZFX01BWCwgU0FGRV9NSU4sIFdFSUdIVF9ERUZTIH0gZnJvbSAnLi4vZGF0YSc7XG5pbXBvcnQgeyBNQVhfV0VJR0hUU19QRVJfUEFOLCBzaW0gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFBhblNpZGUsIFBpbGxhckRlbHRhLCBQaWxsYXJJZCwgV2VpZ2h0VHlwZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIEJlYW1WaXN1YWwge1xuICBpZDogUGlsbGFySWQ7XG4gIHk6IG51bWJlcjtcbiAgYmVhbUxlbmd0aDogbnVtYmVyO1xuICBjdXJyZW50QW5nbGU6IG51bWJlcjtcbiAgYW5nbGVWZWw6IG51bWJlcjtcbiAgdGFyZ2V0QW5nbGU6IG51bWJlcjtcbiAgZGlzcGxheVZhbHVlOiBudW1iZXI7XG4gIHRpdGxlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHZhbHVlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHN0YXR1c1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBkZWx0YVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBsZWZ0SGl0OiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcbiAgcmlnaHRIaXQ6IFBoYXNlci5HYW1lT2JqZWN0cy5ab25lO1xuICBsZWZ0TGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICByaWdodExhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgbGVmdFBvczogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICByaWdodFBvczogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xufVxuXG5pbnRlcmZhY2UgVHJheVNsb3RWaXN1YWwge1xuICB0eXBlOiBXZWlnaHRUeXBlO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBjb3VudFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB3OiBudW1iZXI7XG4gIGg6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIER1c3RNb3RlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNwYXJrIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBjb2xvcjogbnVtYmVyO1xuICByOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBTY2FsZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGZ4R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc2NhbGVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0cmF5QmdHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBiZWFtczogUmVjb3JkPFBpbGxhcklkLCBCZWFtVmlzdWFsPiA9IHt9IGFzIFJlY29yZDxQaWxsYXJJZCwgQmVhbVZpc3VhbD47XG4gIHByaXZhdGUgcGxhY2VkU3ByaXRlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSB0cmF5U2xvdHM6IFRyYXlTbG90VmlzdWFsW10gPSBbXTtcbiAgcHJpdmF0ZSBkcmFnR2hvc3Q6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdnaW5nVHlwZTogV2VpZ2h0VHlwZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGhvdmVyZWRQYW46IHsgcGlsbGFyOiBQaWxsYXJJZDsgc2lkZTogUGFuU2lkZSB9IHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSBkdXN0TW90ZXM6IER1c3RNb3RlW10gPSBbXTtcbiAgcHJpdmF0ZSBzcGFya3M6IFNwYXJrW10gPSBbXTtcbiAgcHJpdmF0ZSBlbGFwc2VkID0gMDtcblxuICAvLyBMYXlvdXQgbWV0cmljc1xuICBwcml2YXRlIGNlbnRlclggPSA2NDA7XG4gIHByaXZhdGUgcGlsbGFyVG9wWSA9IDE0MDtcbiAgcHJpdmF0ZSBwaWxsYXJCb3R0b21ZID0gNDgwO1xuICBwcml2YXRlIHRyYXlDZW50ZXJZID0gNjEwO1xuICBwcml2YXRlIHRyYXlXaWR0aCA9IDU2MDtcbiAgcHJpdmF0ZSB0cmF5SGVpZ2h0ID0gMTA0O1xuICBwcml2YXRlIHBhblJhZGl1cyA9IDM0O1xuXG4gIHByaXZhdGUgYm91bmRPblN0YXRlQ2hhbmdlZCA9ICgpID0+IHRoaXMuc3luY0Zyb21TaW0oKTtcbiAgcHJpdmF0ZSBib3VuZE9uU2VsZWN0aW9uQ2hhbmdlZCA9ICgpID0+IHRoaXMuc3luY0Zyb21TaW0oKTtcbiAgcHJpdmF0ZSBib3VuZE9uV2VpZ2h0UGxhY2VkID0gKHA6IHsgcGlsbGFyOiBQaWxsYXJJZDsgc2lkZTogUGFuU2lkZSB9KSA9PiB7XG4gICAgY29uc3QgYmVhbSA9IHRoaXMuYmVhbXNbcC5waWxsYXJdO1xuICAgIGlmIChiZWFtKSB7XG4gICAgICBjb25zdCBwb3MgPSBwLnNpZGUgPT09ICdsZWZ0JyA/IGJlYW0ubGVmdFBvcyA6IGJlYW0ucmlnaHRQb3M7XG4gICAgICB0aGlzLnNwYXduU3BhcmtzKHBvcy54LCBwb3MueSwgMHhmMmEwM2QsIDE0KTtcbiAgICAgIGJlYW0uYW5nbGVWZWwgKz0gcC5zaWRlID09PSAncmlnaHQnID8gMS44IDogLTEuODtcbiAgICB9XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaW5rJyk7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NyZWFrJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gIH07XG4gIHByaXZhdGUgYm91bmRPbldlaWdodFJlbW92ZWQgPSAoKSA9PiB7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3J1c3RsZScpO1xuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjcmVhaycsIHsgdm9sdW1lOiAwLjM1IH0pO1xuICB9O1xuICBwcml2YXRlIGJvdW5kT25TZWFzb25SZXNvbHZlZCA9ICgpID0+IHtcbiAgICB0aGlzLnNwYXduU3BhcmtzKHRoaXMuY2VudGVyWCwgKHRoaXMucGlsbGFyVG9wWSArIHRoaXMucGlsbGFyQm90dG9tWSkgKiAwLjUsIDB4ZmZkNzhhLCAyNCk7XG4gIH07XG4gIHByaXZhdGUgYm91bmRSZXNpemUgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICB0aGlzLmxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgfTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1NjYWxlU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkZXNrX3NhbmRzdG9uZScsICdhc3NldHMvYmFja2dyb3VuZHMvZGVza19zYW5kc3RvbmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3ZWlnaHRfZ3JhaW4nLCAnYXNzZXRzL3Nwcml0ZXMvd2VpZ2h0X2dyYWluLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2VpZ2h0X3RheCcsICdhc3NldHMvc3ByaXRlcy93ZWlnaHRfdGF4LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2VpZ2h0X2NhdmFscnknLCAnYXNzZXRzL3Nwcml0ZXMvd2VpZ2h0X2NhdmFscnkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3ZWlnaHRfdHJhZGUnLCAnYXNzZXRzL3Nwcml0ZXMvd2VpZ2h0X3RyYWRlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2VpZ2h0X2dyYW5hcnknLCAnYXNzZXRzL3Nwcml0ZXMvd2VpZ2h0X2dyYW5hcnkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyb3lhbF9lbWJsZW0nLCAnYXNzZXRzL3Nwcml0ZXMvcm95YWxfZW1ibGVtLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBsYWNlZFNwcml0ZXMgPSBbXTtcbiAgICB0aGlzLnRyYXlTbG90cyA9IFtdO1xuICAgIHRoaXMuc3BhcmtzID0gW107XG4gICAgdGhpcy5kcmFnZ2luZ1R5cGUgPSBudWxsO1xuICAgIHRoaXMuaG92ZXJlZFBhbiA9IG51bGw7XG5cbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZGVza19zYW5kc3RvbmUnKS5zZXRPcmlnaW4oMC41KS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmZ4R3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEpO1xuICAgIHRoaXMuc2NhbGVHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy50cmF5QmdHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG5cbiAgICAvLyBTZWVkIGFtYmllbnQgbGFudGVybiBkdXN0IG1vdGVzXG4gICAgdGhpcy5kdXN0TW90ZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE4OyBpKyspIHtcbiAgICAgIHRoaXMuZHVzdE1vdGVzLnB1c2goe1xuICAgICAgICB4OiBNYXRoLnJhbmRvbSgpICogdGhpcy5zY2FsZS53aWR0aCxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSAqIHRoaXMuc2NhbGUuaGVpZ2h0LFxuICAgICAgICB2eDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTAsXG4gICAgICAgIHZ5OiAtNCAtIE1hdGgucmFuZG9tKCkgKiA3LFxuICAgICAgICByOiAxLjUgKyBNYXRoLnJhbmRvbSgpICogMi4yLFxuICAgICAgICBhbHBoYTogMC4xNCArIE1hdGgucmFuZG9tKCkgKiAwLjIyLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gQ3JlYXRlIHRoZSAzIGJlYW0gdmlzdWFsc1xuICAgIGNvbnN0IGlkczogUGlsbGFySWRbXSA9IFsnZm9vZCcsICd0YXgnLCAnY2F2YWxyeSddO1xuICAgIGZvciAoY29uc3QgaWQgb2YgaWRzKSB7XG4gICAgICBjb25zdCBpbmZvID0gUElMTEFSX0lORk9baWRdO1xuICAgICAgY29uc3QgdGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgaW5mby5sYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMWUyNDM2JyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI0NywgMjM1LCAyMTAsIDAuODgpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgIC5zZXREZXB0aCg1KTtcblxuICAgICAgY29uc3QgdmFsdWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJzUwJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMWUyNDM2JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCg2KTtcblxuICAgICAgY29uc3Qgc3RhdHVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICdCQUxBTkNFRCcsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzJhN2I0ZicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNTUsIDI1MCwgMjM4LCAwLjkpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDEgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDApXG4gICAgICAgIC5zZXREZXB0aCg1KTtcblxuICAgICAgY29uc3QgZGVsdGFUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzIzMzA0YycsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMCwgMC41KVxuICAgICAgICAuc2V0RGVwdGgoOSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb25zdCBsZWZ0TGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnXHUyMjEyIEVhc2UnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyM0YjM4MjInLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ3LCAyMzUsIDIxMCwgMC44NiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgICAgLnNldERlcHRoKDUpO1xuXG4gICAgICBjb25zdCByaWdodExhYmVsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJysgQm9vc3QnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyM0YjM4MjInLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ3LCAyMzUsIDIxMCwgMC44NiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgICAgLnNldERlcHRoKDUpO1xuXG4gICAgICBjb25zdCBsZWZ0SGl0ID0gdGhpcy5hZGRcbiAgICAgICAgLnpvbmUoMCwgMCwgODYsIDg2KVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pXG4gICAgICAgIC5zZXREZXB0aCg4KTtcbiAgICAgIGNvbnN0IHJpZ2h0SGl0ID0gdGhpcy5hZGRcbiAgICAgICAgLnpvbmUoMCwgMCwgODYsIDg2KVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pXG4gICAgICAgIC5zZXREZXB0aCg4KTtcblxuICAgICAgbGVmdEhpdC5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaG92ZXJlZFBhbiA9IHsgcGlsbGFyOiBpZCwgc2lkZTogJ2xlZnQnIH07XG4gICAgICB9KTtcbiAgICAgIGxlZnRIaXQub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmhvdmVyZWRQYW4/LnBpbGxhciA9PT0gaWQgJiYgdGhpcy5ob3ZlcmVkUGFuPy5zaWRlID09PSAnbGVmdCcpIHtcbiAgICAgICAgICB0aGlzLmhvdmVyZWRQYW4gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGxlZnRIaXQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5vblBhbkNsaWNrZWQoaWQsICdsZWZ0JykpO1xuXG4gICAgICByaWdodEhpdC5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaG92ZXJlZFBhbiA9IHsgcGlsbGFyOiBpZCwgc2lkZTogJ3JpZ2h0JyB9O1xuICAgICAgfSk7XG4gICAgICByaWdodEhpdC5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuaG92ZXJlZFBhbj8ucGlsbGFyID09PSBpZCAmJiB0aGlzLmhvdmVyZWRQYW4/LnNpZGUgPT09ICdyaWdodCcpIHtcbiAgICAgICAgICB0aGlzLmhvdmVyZWRQYW4gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIHJpZ2h0SGl0Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMub25QYW5DbGlja2VkKGlkLCAncmlnaHQnKSk7XG5cbiAgICAgIHRoaXMuYmVhbXNbaWRdID0ge1xuICAgICAgICBpZCxcbiAgICAgICAgeTogMCxcbiAgICAgICAgYmVhbUxlbmd0aDogMzIwLFxuICAgICAgICBjdXJyZW50QW5nbGU6IDAsXG4gICAgICAgIGFuZ2xlVmVsOiAwLFxuICAgICAgICB0YXJnZXRBbmdsZTogMCxcbiAgICAgICAgZGlzcGxheVZhbHVlOiA1MCxcbiAgICAgICAgdGl0bGVUZXh0LFxuICAgICAgICB2YWx1ZVRleHQsXG4gICAgICAgIHN0YXR1c1RleHQsXG4gICAgICAgIGRlbHRhVGV4dCxcbiAgICAgICAgbGVmdEhpdCxcbiAgICAgICAgcmlnaHRIaXQsXG4gICAgICAgIGxlZnRMYWJlbCxcbiAgICAgICAgcmlnaHRMYWJlbCxcbiAgICAgICAgbGVmdFBvczogeyB4OiAwLCB5OiAwIH0sXG4gICAgICAgIHJpZ2h0UG9zOiB7IHg6IDAsIHk6IDAgfSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgLy8gUG9pbnRlciBtb3ZlICYgdXAgZm9yIHNtb290aCBkcmFnLWFuZC1kcm9wXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLmRyYWdnaW5nVHlwZSAmJiB0aGlzLmRyYWdHaG9zdCkge1xuICAgICAgICB0aGlzLmRyYWdHaG9zdC5zZXRQb3NpdGlvbihwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICAgIHRoaXMuaG92ZXJlZFBhbiA9IHRoaXMuZmluZFBhblVuZGVyKHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuZHJhZ2dpbmdUeXBlKSB7XG4gICAgICAgIGNvbnN0IGRyb3BQYW4gPSB0aGlzLmZpbmRQYW5VbmRlcihwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICAgIGNvbnN0IHdUeXBlID0gdGhpcy5kcmFnZ2luZ1R5cGU7XG4gICAgICAgIHRoaXMuZW5kRHJhZygpO1xuICAgICAgICBpZiAoZHJvcFBhbikge1xuICAgICAgICAgIHNpbS5wbGFjZVdlaWdodCh3VHlwZSwgZHJvcFBhbi5waWxsYXIsIGRyb3BQYW4uc2lkZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFN1YnNjcmliZSB0byBzaW11bGF0aW9uIGV2ZW50c1xuICAgIHNpbS5vbignc3RhdGVDaGFuZ2VkJywgdGhpcy5ib3VuZE9uU3RhdGVDaGFuZ2VkKTtcbiAgICBzaW0ub24oJ3NlbGVjdGlvbkNoYW5nZWQnLCB0aGlzLmJvdW5kT25TZWxlY3Rpb25DaGFuZ2VkKTtcbiAgICBzaW0ub24oJ3dlaWdodFBsYWNlZCcsIHRoaXMuYm91bmRPbldlaWdodFBsYWNlZCk7XG4gICAgc2ltLm9uKCd3ZWlnaHRSZW1vdmVkJywgdGhpcy5ib3VuZE9uV2VpZ2h0UmVtb3ZlZCk7XG4gICAgc2ltLm9uKCdzZWFzb25SZXNvbHZlZCcsIHRoaXMuYm91bmRPblNlYXNvblJlc29sdmVkKTtcblxuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgc2ltLm9mZignc3RhdGVDaGFuZ2VkJywgdGhpcy5ib3VuZE9uU3RhdGVDaGFuZ2VkKTtcbiAgICAgIHNpbS5vZmYoJ3NlbGVjdGlvbkNoYW5nZWQnLCB0aGlzLmJvdW5kT25TZWxlY3Rpb25DaGFuZ2VkKTtcbiAgICAgIHNpbS5vZmYoJ3dlaWdodFBsYWNlZCcsIHRoaXMuYm91bmRPbldlaWdodFBsYWNlZCk7XG4gICAgICBzaW0ub2ZmKCd3ZWlnaHRSZW1vdmVkJywgdGhpcy5ib3VuZE9uV2VpZ2h0UmVtb3ZlZCk7XG4gICAgICBzaW0ub2ZmKCdzZWFzb25SZXNvbHZlZCcsIHRoaXMuYm91bmRPblNlYXNvblJlc29sdmVkKTtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplKTtcbiAgICB9KTtcblxuICAgIHRoaXMubGF5b3V0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnN5bmNGcm9tU2ltKCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHRTZWNvbmRzO1xuXG4gICAgLy8gR2VudGxlIGlkbGUgc3dheSBvbiB0aXRsZSBzY3JlZW4sIHBoeXNpY3MtZHJpdmVuIHNwcmluZyB0aWx0IGR1cmluZyBnYW1lcGxheVxuICAgIGNvbnN0IGVmZiA9IHNpbS5nZXRFZmZlY3RpdmVQaWxsYXJzKCk7XG4gICAgY29uc3QgaWRzOiBQaWxsYXJJZFtdID0gWydmb29kJywgJ3RheCcsICdjYXZhbHJ5J107XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGlkcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgaWQgPSBpZHNbaV07XG4gICAgICBjb25zdCBiID0gdGhpcy5iZWFtc1tpZF07XG4gICAgICBpZiAoIWIpIGNvbnRpbnVlO1xuXG4gICAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICBiLnRhcmdldEFuZ2xlID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMC45ICsgaSAqIDEuNCkgKiAwLjA4O1xuICAgICAgICBiLmRpc3BsYXlWYWx1ZSA9IDUwO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgdmFsID0gZWZmW2lkXTtcbiAgICAgICAgYi5kaXNwbGF5VmFsdWUgKz0gKHZhbCAtIGIuZGlzcGxheVZhbHVlKSAqIE1hdGgubWluKDEsIGR0U2Vjb25kcyAqIDkpO1xuICAgICAgICAvLyBWYWx1ZSA+IDUwIHRpbHRzIHJpZ2h0IHBhbiBkb3duICgrYW5nbGUpOyBWYWx1ZSA8IDUwIHRpbHRzIGxlZnQgcGFuIGRvd24gKC1hbmdsZSlcbiAgICAgICAgY29uc3Qgbm9ybSA9IFBoYXNlci5NYXRoLkNsYW1wKCh2YWwgLSA1MCkgLyA1MCwgLTEsIDEpO1xuICAgICAgICBiLnRhcmdldEFuZ2xlID0gbm9ybSAqIDAuMjQ7IC8vIHVwIHRvIH4xMy44IGRlZ3JlZXNcbiAgICAgIH1cblxuICAgICAgLy8gU3ByaW5nLWRhbXBlciBwaHlzaWNzIGZvciBjcmlzcCBicmFzcyBzY2FsZSBmZWVsXG4gICAgICBjb25zdCBzdGlmZm5lc3MgPSAzNjtcbiAgICAgIGNvbnN0IGRhbXBpbmcgPSA3LjI7XG4gICAgICBjb25zdCBhY2MgPSAoYi50YXJnZXRBbmdsZSAtIGIuY3VycmVudEFuZ2xlKSAqIHN0aWZmbmVzcyAtIGIuYW5nbGVWZWwgKiBkYW1waW5nO1xuICAgICAgYi5hbmdsZVZlbCArPSBhY2MgKiBkdFNlY29uZHM7XG4gICAgICBiLmN1cnJlbnRBbmdsZSArPSBiLmFuZ2xlVmVsICogZHRTZWNvbmRzO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBkdXN0IG1vdGVzXG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLmR1c3RNb3Rlcykge1xuICAgICAgbS54ICs9IG0udnggKiBkdFNlY29uZHM7XG4gICAgICBtLnkgKz0gbS52eSAqIGR0U2Vjb25kcztcbiAgICAgIGlmIChtLnkgPCAtMTApIHtcbiAgICAgICAgbS55ID0gaCArIDEwO1xuICAgICAgICBtLnggPSBNYXRoLnJhbmRvbSgpICogdztcbiAgICAgIH1cbiAgICAgIGlmIChtLnggPCAtMTApIG0ueCA9IHcgKyAxMDtcbiAgICAgIGlmIChtLnggPiB3ICsgMTApIG0ueCA9IC0xMDtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgc3BhcmtzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc3BhcmtzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBzID0gdGhpcy5zcGFya3NbaV07XG4gICAgICBzLmxpZmUgLT0gZHRTZWNvbmRzO1xuICAgICAgaWYgKHMubGlmZSA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3BhcmtzLnNwbGljZShpLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHMueCArPSBzLnZ4ICogZHRTZWNvbmRzO1xuICAgICAgICBzLnkgKz0gcy52eSAqIGR0U2Vjb25kcztcbiAgICAgICAgcy52eSArPSAxMjAgKiBkdFNlY29uZHM7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3RnJhbWUoZWZmKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0KHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmJnSW1hZ2UpIHJldHVybjtcblxuICAgIC8vIENvdmVyIGJhY2tncm91bmQgY2xlYW5seVxuICAgIGNvbnN0IGJnU2NhbGUgPSBNYXRoLm1heCh3aWR0aCAvIDIwNDgsIGhlaWdodCAvIDEwMjQpO1xuICAgIHRoaXMuYmdJbWFnZS5zZXRQb3NpdGlvbih3aWR0aCAvIDIsIGhlaWdodCAvIDIpLnNldFNjYWxlKGJnU2NhbGUpO1xuXG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IGhlaWdodCA+IHdpZHRoO1xuICAgIGNvbnN0IGlzU2hvcnQgPSBoZWlnaHQgPCA0NjA7XG5cbiAgICB0aGlzLmNlbnRlclggPSB3aWR0aCAvIDI7XG4gICAgY29uc3QgdG9wU2FmZSA9IGlzU2hvcnQgPyA3OCA6IGlzUG9ydHJhaXQgPyAxMzIgOiAxMTI7XG4gICAgY29uc3QgYm90dG9tRG9ja1NwYWNlID0gaXNTaG9ydCA/IDUyIDogaXNQb3J0cmFpdCA/IDY0IDogNTg7XG4gICAgdGhpcy50cmF5SGVpZ2h0ID0gaXNTaG9ydCA/IDc0IDogaXNQb3J0cmFpdCA/IDkyIDogOTg7XG4gICAgdGhpcy50cmF5Q2VudGVyWSA9IGhlaWdodCAtIGJvdHRvbURvY2tTcGFjZSAtIHRoaXMudHJheUhlaWdodCAvIDIgLSA0O1xuXG4gICAgY29uc3Qgc2NhbGVBdmFpbFRvcCA9IHRvcFNhZmUgKyAoaXNTaG9ydCA/IDggOiAxNik7XG4gICAgY29uc3Qgc2NhbGVBdmFpbEJvdHRvbSA9IHRoaXMudHJheUNlbnRlclkgLSB0aGlzLnRyYXlIZWlnaHQgLyAyIC0gKGlzU2hvcnQgPyAxMiA6IDE4KTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgxNjAsIHNjYWxlQXZhaWxCb3R0b20gLSBzY2FsZUF2YWlsVG9wKTtcblxuICAgIGNvbnN0IGJlYW1MZW5ndGggPSBQaGFzZXIuTWF0aC5DbGFtcChcbiAgICAgIHdpZHRoICogKGlzUG9ydHJhaXQgPyAwLjY4IDogMC40NCksXG4gICAgICBpc1BvcnRyYWl0ID8gMjEwIDogMjgwLFxuICAgICAgNTAwXG4gICAgKTtcbiAgICB0aGlzLnBhblJhZGl1cyA9IGlzU2hvcnQgPyAyNiA6IGlzUG9ydHJhaXQgPyAyOCA6IDM0O1xuXG4gICAgY29uc3QgaWRzOiBQaWxsYXJJZFtdID0gWydmb29kJywgJ3RheCcsICdjYXZhbHJ5J107XG4gICAgY29uc3Qgcm93U3RlcCA9IGF2YWlsSCAvIDM7XG5cbiAgICB0aGlzLnBpbGxhclRvcFkgPSBzY2FsZUF2YWlsVG9wICsgcm93U3RlcCAqIDAuNDg7XG4gICAgdGhpcy5waWxsYXJCb3R0b21ZID0gc2NhbGVBdmFpbFRvcCArIHJvd1N0ZXAgKiAyLjUyO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmJlYW1zW2lkc1tpXV07XG4gICAgICBiLnkgPSBzY2FsZUF2YWlsVG9wICsgcm93U3RlcCAqIChpICsgMC40OCk7XG4gICAgICBiLmJlYW1MZW5ndGggPSBiZWFtTGVuZ3RoO1xuXG4gICAgICBjb25zdCBmb250U2l6ZSA9IGlzU2hvcnQgPyAnMTNweCcgOiBpc1BvcnRyYWl0ID8gJzE0cHgnIDogJzE2cHgnO1xuICAgICAgYi50aXRsZVRleHQuc2V0Rm9udFNpemUoZm9udFNpemUpO1xuICAgICAgYi50aXRsZVRleHQuc2V0VGV4dChpc1BvcnRyYWl0ID8gUElMTEFSX0lORk9baWRzW2ldXS5zaG9ydExhYmVsIDogUElMTEFSX0lORk9baWRzW2ldXS5sYWJlbCk7XG4gICAgICBiLnRpdGxlVGV4dC5zZXRQb3NpdGlvbih0aGlzLmNlbnRlclgsIGIueSAtIChpc1Nob3J0ID8gMjggOiAzNykpO1xuXG4gICAgICBiLnZhbHVlVGV4dC5zZXRGb250U2l6ZShpc1Nob3J0ID8gJzE1cHgnIDogJzE4cHgnKTtcbiAgICAgIGIudmFsdWVUZXh0LnNldFBvc2l0aW9uKHRoaXMuY2VudGVyWCwgYi55KTtcblxuICAgICAgYi5zdGF0dXNUZXh0LnNldFBvc2l0aW9uKHRoaXMuY2VudGVyWCwgYi55ICsgKGlzU2hvcnQgPyAxNiA6IDIwKSk7XG4gICAgICBiLmRlbHRhVGV4dC5zZXRQb3NpdGlvbih0aGlzLmNlbnRlclggKyAzNCwgYi55KTtcblxuICAgICAgY29uc3QgaGl0U2l6ZSA9IE1hdGgubWF4KDY2LCB0aGlzLnBhblJhZGl1cyAqIDIuMyk7XG4gICAgICBiLmxlZnRIaXQuc2V0U2l6ZShoaXRTaXplLCBoaXRTaXplKTtcbiAgICAgIGIucmlnaHRIaXQuc2V0U2l6ZShoaXRTaXplLCBoaXRTaXplKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlYnVpbGRUcmF5KHdpZHRoKTtcbiAgICB0aGlzLnJlYnVpbGRQbGFjZWRTcHJpdGVzKCk7XG4gIH1cblxuICBwcml2YXRlIHJlYnVpbGRUcmF5KHdpZHRoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy50cmF5U2xvdHMpIHtcbiAgICAgIHMuY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy50cmF5U2xvdHMgPSBbXTtcblxuICAgIGNvbnN0IHVubG9ja2VkID0gc2ltLmdldFVubG9ja2VkV2VpZ2h0cygpO1xuICAgIGNvbnN0IGNvdW50ID0gdW5sb2NrZWQubGVuZ3RoO1xuICAgIGNvbnN0IGlzU2hvcnQgPSB0aGlzLnNjYWxlLmhlaWdodCA8IDQ2MDtcbiAgICBjb25zdCBzbG90VyA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGguZmxvb3IoKHdpZHRoIC0gMzYpIC8gTWF0aC5tYXgoY291bnQsIDMpKSAtIDEwLCA2OCwgMTE0KTtcbiAgICBjb25zdCBzbG90SCA9IHRoaXMudHJheUhlaWdodCAtIDEyO1xuICAgIGNvbnN0IGdhcCA9IDEwO1xuICAgIGNvbnN0IHRvdGFsVyA9IGNvdW50ICogc2xvdFcgKyAoY291bnQgLSAxKSAqIGdhcDtcbiAgICB0aGlzLnRyYXlXaWR0aCA9IHRvdGFsVyArIDI0O1xuXG4gICAgY29uc3Qgc3RhcnRYID0gdGhpcy5jZW50ZXJYIC0gdG90YWxXIC8gMiArIHNsb3RXIC8gMjtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgdHlwZSA9IHVubG9ja2VkW2ldO1xuICAgICAgY29uc3QgZGVmID0gV0VJR0hUX0RFRlNbdHlwZV07XG4gICAgICBjb25zdCBzeCA9IHN0YXJ0WCArIGkgKiAoc2xvdFcgKyBnYXApO1xuICAgICAgY29uc3Qgc3kgPSB0aGlzLnRyYXlDZW50ZXJZO1xuXG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoc3gsIHN5KS5zZXREZXB0aCg2KTtcbiAgICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IHNwcml0ZVNpemUgPSBpc1Nob3J0ID8gMzYgOiA0ODtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCBpc1Nob3J0ID8gLTggOiAtMTEsIGRlZi5zcHJpdGVLZXkpXG4gICAgICAgIC5zZXREaXNwbGF5U2l6ZShzcHJpdGVTaXplLCBzcHJpdGVTaXplKTtcblxuICAgICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCBzbG90SCAvIDIgLSAoaXNTaG9ydCA/IDExIDogMTMpLCBkZWYuc2hvcnROYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6IGlzU2hvcnQgPyAnMTFweCcgOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMWUyNDM2JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb25zdCBjb3VudFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChzbG90VyAvIDIgLSA4LCAtc2xvdEggLyAyICsgOCwgJ1x1MDBENzInLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmZhZjAnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNiODVhMTQnLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDEsIDApO1xuXG4gICAgICBjb25zdCBoaXQgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAwLCBzbG90Vywgc2xvdEgpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGhpdC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgICAgaWYgKHNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBzaW0udHV0b3JpYWxPcGVuKSByZXR1cm47XG4gICAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICBpZiAoc2ltLmdldEF2YWlsYWJsZVdlaWdodENvdW50KHR5cGUpIDw9IDApIHtcbiAgICAgICAgICBnYW1lQXVkaW8ucGxheVNmeCgnd2FybmluZycsIHsgdm9sdW1lOiAwLjQgfSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdydXN0bGUnLCB7IHZvbHVtZTogMC43IH0pO1xuICAgICAgICBzaW0uc2VsZWN0V2VpZ2h0KHNpbS5zZWxlY3RlZFdlaWdodCA9PT0gdHlwZSA/IG51bGwgOiB0eXBlKTtcbiAgICAgICAgdGhpcy5iZWdpbkRyYWcodHlwZSwgcG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW2JnLCBzcHJpdGUsIG5hbWVUZXh0LCBjb3VudFRleHQsIGhpdF0pO1xuXG4gICAgICB0aGlzLnRyYXlTbG90cy5wdXNoKHtcbiAgICAgICAgdHlwZSxcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBiZyxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBjb3VudFRleHQsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgICB4OiBzeCxcbiAgICAgICAgeTogc3ksXG4gICAgICAgIHc6IHNsb3RXLFxuICAgICAgICBoOiBzbG90SCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd1RyYXlDaHJvbWUoKTtcbiAgICB0aGlzLnJlZnJlc2hUcmF5Q291bnRzKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdUcmF5Q2hyb21lKCk6IHZvaWQge1xuICAgIHRoaXMudHJheUJnR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJykgcmV0dXJuO1xuICAgIGNvbnN0IHggPSB0aGlzLmNlbnRlclggLSB0aGlzLnRyYXlXaWR0aCAvIDI7XG4gICAgY29uc3QgeSA9IHRoaXMudHJheUNlbnRlclkgLSB0aGlzLnRyYXlIZWlnaHQgLyAyO1xuICAgIHRoaXMudHJheUJnR3JhcGhpY3MuZmlsbFN0eWxlKDB4MjMzMDRjLCAwLjg2KTtcbiAgICB0aGlzLnRyYXlCZ0dyYXBoaWNzLmZpbGxSb3VuZGVkUmVjdCh4LCB5LCB0aGlzLnRyYXlXaWR0aCwgdGhpcy50cmF5SGVpZ2h0LCAxMik7XG4gICAgdGhpcy50cmF5QmdHcmFwaGljcy5saW5lU3R5bGUoMiwgMHhjOTk2M2IsIDEpO1xuICAgIHRoaXMudHJheUJnR3JhcGhpY3Muc3Ryb2tlUm91bmRlZFJlY3QoeCwgeSwgdGhpcy50cmF5V2lkdGgsIHRoaXMudHJheUhlaWdodCwgMTIpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoVHJheUNvdW50cygpOiB2b2lkIHtcbiAgICBjb25zdCB2aXNpYmxlID0gc2ltLnNjcmVlbiAhPT0gJ3RpdGxlJztcbiAgICB0aGlzLnRyYXlCZ0dyYXBoaWNzLnNldFZpc2libGUodmlzaWJsZSk7XG5cbiAgICBmb3IgKGNvbnN0IHNsb3Qgb2YgdGhpcy50cmF5U2xvdHMpIHtcbiAgICAgIHNsb3QuY29udGFpbmVyLnNldFZpc2libGUodmlzaWJsZSk7XG4gICAgICBjb25zdCBhdmFpbCA9IHNpbS5nZXRBdmFpbGFibGVXZWlnaHRDb3VudChzbG90LnR5cGUpO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHNpbS5zZWxlY3RlZFdlaWdodCA9PT0gc2xvdC50eXBlIHx8IHRoaXMuZHJhZ2dpbmdUeXBlID09PSBzbG90LnR5cGU7XG4gICAgICBzbG90LmNvdW50VGV4dC5zZXRUZXh0KGBcdTAwRDcke2F2YWlsfWApO1xuICAgICAgc2xvdC5zcHJpdGUuc2V0QWxwaGEoYXZhaWwgPiAwID8gMSA6IDAuMzYpO1xuICAgICAgc2xvdC5uYW1lVGV4dC5zZXRBbHBoYShhdmFpbCA+IDAgPyAxIDogMC40NSk7XG5cbiAgICAgIHNsb3QuYmcuY2xlYXIoKTtcbiAgICAgIHNsb3QuYmcuZmlsbFN0eWxlKGlzU2VsZWN0ZWQgPyAweGZmZjNjZiA6IDB4ZjRlM2JlLCBhdmFpbCA+IDAgPyAwLjk2IDogMC42NSk7XG4gICAgICBzbG90LmJnLmZpbGxSb3VuZGVkUmVjdCgtc2xvdC53IC8gMiwgLXNsb3QuaCAvIDIsIHNsb3Qudywgc2xvdC5oLCA5KTtcbiAgICAgIHNsb3QuYmcubGluZVN0eWxlKGlzU2VsZWN0ZWQgPyAzIDogMS41LCBpc1NlbGVjdGVkID8gMHhkOTc3MjQgOiAweDliNzAyOCwgMSk7XG4gICAgICBzbG90LmJnLnN0cm9rZVJvdW5kZWRSZWN0KC1zbG90LncgLyAyLCAtc2xvdC5oIC8gMiwgc2xvdC53LCBzbG90LmgsIDkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmVnaW5EcmFnKHR5cGU6IFdlaWdodFR5cGUsIHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbmREcmFnKCk7XG4gICAgdGhpcy5kcmFnZ2luZ1R5cGUgPSB0eXBlO1xuICAgIGNvbnN0IGRlZiA9IFdFSUdIVF9ERUZTW3R5cGVdO1xuICAgIHRoaXMuZHJhZ0dob3N0ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh4LCB5LCBkZWYuc3ByaXRlS2V5KVxuICAgICAgLnNldERpc3BsYXlTaXplKDU0LCA1NClcbiAgICAgIC5zZXRBbHBoYSgwLjkyKVxuICAgICAgLnNldERlcHRoKDIwKTtcbiAgICB0aGlzLnJlZnJlc2hUcmF5Q291bnRzKCk7XG4gIH1cblxuICBwcml2YXRlIGVuZERyYWcoKTogdm9pZCB7XG4gICAgdGhpcy5kcmFnZ2luZ1R5cGUgPSBudWxsO1xuICAgIGlmICh0aGlzLmRyYWdHaG9zdCkge1xuICAgICAgdGhpcy5kcmFnR2hvc3QuZGVzdHJveSgpO1xuICAgICAgdGhpcy5kcmFnR2hvc3QgPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLnJlZnJlc2hUcmF5Q291bnRzKCk7XG4gIH1cblxuICBwcml2YXRlIGZpbmRQYW5VbmRlcih4OiBudW1iZXIsIHk6IG51bWJlcik6IHsgcGlsbGFyOiBQaWxsYXJJZDsgc2lkZTogUGFuU2lkZSB9IHwgbnVsbCB7XG4gICAgY29uc3QgaWRzOiBQaWxsYXJJZFtdID0gWydmb29kJywgJ3RheCcsICdjYXZhbHJ5J107XG4gICAgY29uc3QgaGl0UiA9IE1hdGgubWF4KDQ2LCB0aGlzLnBhblJhZGl1cyArIDE2KTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIGlkcykge1xuICAgICAgY29uc3QgYiA9IHRoaXMuYmVhbXNbaWRdO1xuICAgICAgaWYgKCFiKSBjb250aW51ZTtcbiAgICAgIGlmIChQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHgsIHksIGIubGVmdFBvcy54LCBiLmxlZnRQb3MueSkgPD0gaGl0Uikge1xuICAgICAgICByZXR1cm4geyBwaWxsYXI6IGlkLCBzaWRlOiAnbGVmdCcgfTtcbiAgICAgIH1cbiAgICAgIGlmIChQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHgsIHksIGIucmlnaHRQb3MueCwgYi5yaWdodFBvcy55KSA8PSBoaXRSKSB7XG4gICAgICAgIHJldHVybiB7IHBpbGxhcjogaWQsIHNpZGU6ICdyaWdodCcgfTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwcml2YXRlIG9uUGFuQ2xpY2tlZChwaWxsYXI6IFBpbGxhcklkLCBzaWRlOiBQYW5TaWRlKTogdm9pZCB7XG4gICAgaWYgKHNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBzaW0udHV0b3JpYWxPcGVuKSByZXR1cm47XG4gICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG5cbiAgICBpZiAoc2ltLnNlbGVjdGVkV2VpZ2h0KSB7XG4gICAgICBjb25zdCBvayA9IHNpbS5wbGFjZVdlaWdodChzaW0uc2VsZWN0ZWRXZWlnaHQsIHBpbGxhciwgc2lkZSk7XG4gICAgICBpZiAoIW9rKSB7XG4gICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCd3YXJuaW5nJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gSWYgbm8gd2VpZ2h0IGlzIHNlbGVjdGVkLCB0YXBwaW5nIGEgcGFuIHdpdGggd2VpZ2h0cyByZW1vdmVzIHRoZSBtb3N0IHJlY2VudCB3ZWlnaHQgb24gaXRcbiAgICBjb25zdCBvblBhbiA9IHNpbS5wbGFjZWRXZWlnaHRzLmZpbHRlcigodykgPT4gdy5waWxsYXIgPT09IHBpbGxhciAmJiB3LnNpZGUgPT09IHNpZGUpO1xuICAgIGlmIChvblBhbi5sZW5ndGggPiAwKSB7XG4gICAgICBzaW0ucmVtb3ZlV2VpZ2h0KG9uUGFuW29uUGFuLmxlbmd0aCAtIDFdLnVpZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRnJvbVNpbSgpOiB2b2lkIHtcbiAgICAvLyBSZWJ1aWxkIHRyYXkgaWYgbmV3bHkgdW5sb2NrZWQgd2VpZ2h0cyBhcHBlYXJlZFxuICAgIGlmICh0aGlzLnRyYXlTbG90cy5sZW5ndGggIT09IHNpbS5nZXRVbmxvY2tlZFdlaWdodHMoKS5sZW5ndGgpIHtcbiAgICAgIHRoaXMucmVidWlsZFRyYXkodGhpcy5zY2FsZS53aWR0aCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZHJhd1RyYXlDaHJvbWUoKTtcbiAgICAgIHRoaXMucmVmcmVzaFRyYXlDb3VudHMoKTtcbiAgICB9XG4gICAgdGhpcy5yZWJ1aWxkUGxhY2VkU3ByaXRlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWJ1aWxkUGxhY2VkU3ByaXRlcygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy5wbGFjZWRTcHJpdGVzKSB7XG4gICAgICBzLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy5wbGFjZWRTcHJpdGVzID0gW107XG5cbiAgICBjb25zdCBzaXplID0gdGhpcy5zY2FsZS5oZWlnaHQgPCA0NjAgPyAzMCA6IDM4O1xuICAgIGZvciAoY29uc3QgdyBvZiBzaW0ucGxhY2VkV2VpZ2h0cykge1xuICAgICAgY29uc3QgZGVmID0gV0VJR0hUX0RFRlNbdy50eXBlXTtcbiAgICAgIGNvbnN0IGltZyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAwLCBkZWYuc3ByaXRlS2V5KVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoc2l6ZSwgc2l6ZSlcbiAgICAgICAgLnNldERlcHRoKDcpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSlcbiAgICAgICAgLnNldERhdGEoJ3VpZCcsIHcudWlkKVxuICAgICAgICAuc2V0RGF0YSgncGlsbGFyJywgdy5waWxsYXIpXG4gICAgICAgIC5zZXREYXRhKCdzaWRlJywgdy5zaWRlKTtcblxuICAgICAgaW1nLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBzaW0udHV0b3JpYWxPcGVuKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHVpZCA9IGltZy5nZXREYXRhKCd1aWQnKSBhcyBzdHJpbmc7XG4gICAgICAgIHNpbS5yZW1vdmVXZWlnaHQodWlkKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5wbGFjZWRTcHJpdGVzLnB1c2goaW1nKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduU3BhcmtzKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb2xvcjogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBhbmcgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICBjb25zdCBzcGQgPSA0NSArIE1hdGgucmFuZG9tKCkgKiAxMTA7XG4gICAgICB0aGlzLnNwYXJrcy5wdXNoKHtcbiAgICAgICAgeCxcbiAgICAgICAgeSxcbiAgICAgICAgdng6IE1hdGguY29zKGFuZykgKiBzcGQsXG4gICAgICAgIHZ5OiBNYXRoLnNpbihhbmcpICogc3BkIC0gNDAsXG4gICAgICAgIGxpZmU6IDAuNDUgKyBNYXRoLnJhbmRvbSgpICogMC4zNSxcbiAgICAgICAgbWF4TGlmZTogMC44LFxuICAgICAgICBjb2xvcixcbiAgICAgICAgcjogMiArIE1hdGgucmFuZG9tKCkgKiAyLjUsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdGcmFtZShlZmY6IFJlY29yZDxQaWxsYXJJZCwgbnVtYmVyPik6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnNjYWxlR3JhcGhpY3M7XG4gICAgY29uc3QgZnggPSB0aGlzLmZ4R3JhcGhpY3M7XG4gICAgZy5jbGVhcigpO1xuICAgIGZ4LmNsZWFyKCk7XG5cbiAgICAvLyBBbWJpZW50IGxhbnRlcm4gZHVzdCBtb3Rlc1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLmR1c3RNb3Rlcykge1xuICAgICAgZnguZmlsbFN0eWxlKDB4ZmZlN2E4LCBtLmFscGhhKTtcbiAgICAgIGZ4LmZpbGxDaXJjbGUobS54LCBtLnksIG0ucik7XG4gICAgfVxuXG4gICAgLy8gU3BhcmtzXG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc3BhcmtzKSB7XG4gICAgICBjb25zdCBhID0gTWF0aC5tYXgoMCwgcy5saWZlIC8gcy5tYXhMaWZlKTtcbiAgICAgIGZ4LmZpbGxTdHlsZShzLmNvbG9yLCBhKTtcbiAgICAgIGZ4LmZpbGxDaXJjbGUocy54LCBzLnksIHMucik7XG4gICAgfVxuXG4gICAgLy8gUHJldmlldyBkZWx0YSBpZiBob3ZlcmluZy9kcmFnZ2luZyBhIHdlaWdodCBvdmVyIGEgcGFuXG4gICAgY29uc3QgYWN0aXZlV2VpZ2h0ID0gdGhpcy5kcmFnZ2luZ1R5cGUgPz8gc2ltLnNlbGVjdGVkV2VpZ2h0O1xuICAgIGxldCBwcmV2aWV3RGVsdGE6IFBpbGxhckRlbHRhIHwgbnVsbCA9IG51bGw7XG4gICAgaWYgKGFjdGl2ZVdlaWdodCAmJiB0aGlzLmhvdmVyZWRQYW4gJiYgc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBwcmV2aWV3RGVsdGEgPSBzaW0uZ2V0UGxhY2VtZW50RGVsdGEoYWN0aXZlV2VpZ2h0LCB0aGlzLmhvdmVyZWRQYW4ucGlsbGFyLCB0aGlzLmhvdmVyZWRQYW4uc2lkZSk7XG4gICAgfVxuXG4gICAgLy8gQ2VudHJhbCBvcm5hdGUgYnJhc3MgZnVsY3J1bSBzcGluZSBjb25uZWN0aW5nIGFsbCAzIGJlYW1zXG4gICAgY29uc3Qgc3BpbmVUb3AgPSB0aGlzLnBpbGxhclRvcFkgLSAzNDtcbiAgICBjb25zdCBzcGluZUJvdHRvbSA9IHRoaXMucGlsbGFyQm90dG9tWSArIDQyO1xuICAgIGcuZmlsbFN0eWxlKDB4NWMzYzExLCAwLjQ1KTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCh0aGlzLmNlbnRlclggLSAxMCwgc3BpbmVUb3AgKyA0LCAyNCwgc3BpbmVCb3R0b20gLSBzcGluZVRvcCwgOCk7XG4gICAgZy5maWxsU3R5bGUoMHhiODg2MmQsIDEpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KHRoaXMuY2VudGVyWCAtIDEwLCBzcGluZVRvcCwgMjAsIHNwaW5lQm90dG9tIC0gc3BpbmVUb3AsIDgpO1xuICAgIGcuZmlsbFN0eWxlKDB4ZjJjODZiLCAwLjcpO1xuICAgIGcuZmlsbFJlY3QodGhpcy5jZW50ZXJYIC0gNCwgc3BpbmVUb3AgKyA2LCA0LCBzcGluZUJvdHRvbSAtIHNwaW5lVG9wIC0gMTIpO1xuICAgIGcubGluZVN0eWxlKDIsIDB4NWMzYzExLCAxKTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHRoaXMuY2VudGVyWCAtIDEwLCBzcGluZVRvcCwgMjAsIHNwaW5lQm90dG9tIC0gc3BpbmVUb3AsIDgpO1xuXG4gICAgLy8gT3JuYXRlIGJhc2UgcGVkZXN0YWwgdW5kZXIgYm90dG9tIGZ1bGNydW1cbiAgICBnLmZpbGxTdHlsZSgweDhlNjMxZSwgMSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QodGhpcy5jZW50ZXJYIC0gNTgsIHNwaW5lQm90dG9tIC0gNiwgMTE2LCAxNiwgNik7XG4gICAgZy5saW5lU3R5bGUoMiwgMHg0ZjMzMGMsIDEpO1xuICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QodGhpcy5jZW50ZXJYIC0gNTgsIHNwaW5lQm90dG9tIC0gNiwgMTE2LCAxNiwgNik7XG5cbiAgICAvLyBJbnRlcmNvbm5lY3RlZCB2ZXJ0aWNhbCBicmFzcyBsaW5rYWdlIHJvZHMgYmV0d2VlbiB0aGUgMyBiZWFtcyAoc2hvd3Mgc3lzdGVtIGNvdXBsaW5nKVxuICAgIGNvbnN0IGxpbmtPZmZzZXQgPSAodGhpcy5iZWFtcy5mb29kPy5iZWFtTGVuZ3RoID8/IDMyMCkgKiAwLjI3O1xuICAgIGcubGluZVN0eWxlKDMsIDB4OGY2NjIxLCAwLjUyKTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKHRoaXMuY2VudGVyWCAtIGxpbmtPZmZzZXQsIHRoaXMucGlsbGFyVG9wWSk7XG4gICAgZy5saW5lVG8odGhpcy5jZW50ZXJYIC0gbGlua09mZnNldCwgdGhpcy5waWxsYXJCb3R0b21ZKTtcbiAgICBnLm1vdmVUbyh0aGlzLmNlbnRlclggKyBsaW5rT2Zmc2V0LCB0aGlzLnBpbGxhclRvcFkpO1xuICAgIGcubGluZVRvKHRoaXMuY2VudGVyWCArIGxpbmtPZmZzZXQsIHRoaXMucGlsbGFyQm90dG9tWSk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICBjb25zdCBpZHM6IFBpbGxhcklkW10gPSBbJ2Zvb2QnLCAndGF4JywgJ2NhdmFscnknXTtcbiAgICBjb25zdCBjaGFpbkRyb3AgPSB0aGlzLnNjYWxlLmhlaWdodCA8IDQ2MCA/IDIyIDogMjg7XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIGlkcykge1xuICAgICAgY29uc3QgYiA9IHRoaXMuYmVhbXNbaWRdO1xuICAgICAgY29uc3QgdmFsID0gZWZmW2lkXTtcbiAgICAgIGNvbnN0IGlzQmFsYW5jZWQgPSBzaW0uaXNQaWxsYXJCYWxhbmNlZCh2YWwpO1xuICAgICAgY29uc3QgaXNDcml0aWNhbCA9IHZhbCA8PSAxNSB8fCB2YWwgPj0gODU7XG4gICAgICBjb25zdCBoYWxmTGVuID0gYi5iZWFtTGVuZ3RoIC8gMjtcbiAgICAgIGNvbnN0IGNvcyA9IE1hdGguY29zKGIuY3VycmVudEFuZ2xlKTtcbiAgICAgIGNvbnN0IHNpbiA9IE1hdGguc2luKGIuY3VycmVudEFuZ2xlKTtcblxuICAgICAgY29uc3QgbHggPSB0aGlzLmNlbnRlclggLSBoYWxmTGVuICogY29zO1xuICAgICAgY29uc3QgbHkgPSBiLnkgLSBoYWxmTGVuICogc2luO1xuICAgICAgY29uc3QgcnggPSB0aGlzLmNlbnRlclggKyBoYWxmTGVuICogY29zO1xuICAgICAgY29uc3QgcnkgPSBiLnkgKyBoYWxmTGVuICogc2luO1xuXG4gICAgICBiLmxlZnRQb3MgPSB7IHg6IGx4LCB5OiBseSArIGNoYWluRHJvcCB9O1xuICAgICAgYi5yaWdodFBvcyA9IHsgeDogcngsIHk6IHJ5ICsgY2hhaW5Ecm9wIH07XG4gICAgICBiLmxlZnRIaXQuc2V0UG9zaXRpb24oYi5sZWZ0UG9zLngsIGIubGVmdFBvcy55KTtcbiAgICAgIGIucmlnaHRIaXQuc2V0UG9zaXRpb24oYi5yaWdodFBvcy54LCBiLnJpZ2h0UG9zLnkpO1xuICAgICAgYi5sZWZ0TGFiZWwuc2V0UG9zaXRpb24oYi5sZWZ0UG9zLngsIGIubGVmdFBvcy55ICsgdGhpcy5wYW5SYWRpdXMgKiAwLjY1KTtcbiAgICAgIGIucmlnaHRMYWJlbC5zZXRQb3NpdGlvbihiLnJpZ2h0UG9zLngsIGIucmlnaHRQb3MueSArIHRoaXMucGFuUmFkaXVzICogMC42NSk7XG5cbiAgICAgIC8vIEVxdWlsaWJyaXVtIGFyYyBnYXVnZSBiZWhpbmQgcGl2b3QgKHNob3dzIDMwLTcwIGVtZXJhbGQgc2FmZSB6b25lKVxuICAgICAgY29uc3QgZ2F1Z2VSID0gdGhpcy5zY2FsZS5oZWlnaHQgPCA0NjAgPyAyNiA6IDMyO1xuICAgICAgZy5saW5lU3R5bGUoNiwgMHhiODMzMmEsIDAuNDUpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcuYXJjKHRoaXMuY2VudGVyWCwgYi55LCBnYXVnZVIsIFBoYXNlci5NYXRoLkRlZ1RvUmFkKC0xNTUpLCBQaGFzZXIuTWF0aC5EZWdUb1JhZCgtMjUpLCBmYWxzZSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgZy5saW5lU3R5bGUoNywgMHgyYTdiNGYsIDAuODUpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcuYXJjKHRoaXMuY2VudGVyWCwgYi55LCBnYXVnZVIsIFBoYXNlci5NYXRoLkRlZ1RvUmFkKC0xMjIpLCBQaGFzZXIuTWF0aC5EZWdUb1JhZCgtNTgpLCBmYWxzZSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gTWFpbiBicmFzcyBiYWxhbmNlIGJlYW0gYmFyXG4gICAgICBnLmxpbmVTdHlsZSg5LCAweDRmMzMwYywgMC40KTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhseCwgbHkgKyAzKTtcbiAgICAgIGcubGluZVRvKHJ4LCByeSArIDMpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIGcubGluZVN0eWxlKDgsIGlzQmFsYW5jZWQgPyAweGM5OTYzYiA6IGlzQ3JpdGljYWwgPyAweGI4MzMyYSA6IDB4ZDk3NzI0LCAxKTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhseCwgbHkpO1xuICAgICAgZy5saW5lVG8ocngsIHJ5KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4ZmZlNmEzLCAwLjg1KTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhseCwgbHkgLSAxLjUpO1xuICAgICAgZy5saW5lVG8ocngsIHJ5IC0gMS41KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBCcmFzcyBjaGFpbnMgJiBwYW5zIChMZWZ0ID0gRWFzZSwgUmlnaHQgPSBCb29zdClcbiAgICAgIHRoaXMuZHJhd1BhbihnLCBseCwgbHksIGIubGVmdFBvcy54LCBiLmxlZnRQb3MueSwgJ2xlZnQnLCBpZCwgYWN0aXZlV2VpZ2h0ICE9PSBudWxsKTtcbiAgICAgIHRoaXMuZHJhd1BhbihnLCByeCwgcnksIGIucmlnaHRQb3MueCwgYi5yaWdodFBvcy55LCAncmlnaHQnLCBpZCwgYWN0aXZlV2VpZ2h0ICE9PSBudWxsKTtcblxuICAgICAgLy8gQ2VudHJhbCBicmFzcyBtZWRhbGxpb24gaG91c2luZyB0aGUgdmFsdWVcbiAgICAgIGNvbnN0IG1lZFIgPSB0aGlzLnNjYWxlLmhlaWdodCA8IDQ2MCA/IDE4IDogMjI7XG4gICAgICBnLmZpbGxTdHlsZSgweGY5ZWRkNSwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUodGhpcy5jZW50ZXJYLCBiLnksIG1lZFIpO1xuICAgICAgZy5saW5lU3R5bGUoMywgaXNCYWxhbmNlZCA/IDB4MmE3YjRmIDogaXNDcml0aWNhbCA/IDB4YjgzMzJhIDogMHhkOTc3MjQsIDEpO1xuICAgICAgZy5zdHJva2VDaXJjbGUodGhpcy5jZW50ZXJYLCBiLnksIG1lZFIpO1xuXG4gICAgICAvLyBVcGRhdGUgdGV4dHNcbiAgICAgIGNvbnN0IHNob3dIdWRUZXh0ID0gc2ltLnNjcmVlbiAhPT0gJ3RpdGxlJztcbiAgICAgIGIudGl0bGVUZXh0LnNldFZpc2libGUoc2hvd0h1ZFRleHQpO1xuICAgICAgYi52YWx1ZVRleHQuc2V0VmlzaWJsZShzaG93SHVkVGV4dCkuc2V0VGV4dChgJHtNYXRoLnJvdW5kKGIuZGlzcGxheVZhbHVlKX1gKTtcbiAgICAgIGIudmFsdWVUZXh0LnNldENvbG9yKGlzQmFsYW5jZWQgPyAnIzFmNWUzYicgOiBpc0NyaXRpY2FsID8gJyM5ZTIxMTknIDogJyM5YzUyMGQnKTtcblxuICAgICAgY29uc3Qgc3RhdHVzU3RyID0gaXNCYWxhbmNlZCA/ICdCQUxBTkNFRCcgOiB2YWwgPCBTQUZFX01JTiA/ICdMT1cnIDogJ0hJR0gnO1xuICAgICAgYi5zdGF0dXNUZXh0XG4gICAgICAgIC5zZXRWaXNpYmxlKHNob3dIdWRUZXh0KVxuICAgICAgICAuc2V0VGV4dChzdGF0dXNTdHIpXG4gICAgICAgIC5zZXRDb2xvcihpc0JhbGFuY2VkID8gJyMxZjVlM2InIDogaXNDcml0aWNhbCA/ICcjOWUyMTE5JyA6ICcjYTg1YTBkJyk7XG5cbiAgICAgIGIubGVmdExhYmVsLnNldFZpc2libGUoc2hvd0h1ZFRleHQpO1xuICAgICAgYi5yaWdodExhYmVsLnNldFZpc2libGUoc2hvd0h1ZFRleHQpO1xuXG4gICAgICBpZiAocHJldmlld0RlbHRhICYmIHNob3dIdWRUZXh0KSB7XG4gICAgICAgIGNvbnN0IGQgPSBwcmV2aWV3RGVsdGFbaWRdO1xuICAgICAgICBpZiAoZCAhPT0gMCkge1xuICAgICAgICAgIGIuZGVsdGFUZXh0XG4gICAgICAgICAgICAuc2V0VmlzaWJsZSh0cnVlKVxuICAgICAgICAgICAgLnNldFRleHQoZCA+IDAgPyBgKyR7ZH1gIDogYCR7ZH1gKVxuICAgICAgICAgICAgLnNldEJhY2tncm91bmRDb2xvcihkID4gMCA/ICcjMmE3YjRmJyA6ICcjYjgzMzJhJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgYi5kZWx0YVRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGIuZGVsdGFUZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBvc2l0aW9uIHBsYWNlZCB3ZWlnaHQgc3ByaXRlcyBuZWF0bHkgaW5zaWRlIHRoZWlyIHBhbnNcbiAgICBjb25zdCBncm91cGVkID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdPigpO1xuICAgIGZvciAoY29uc3QgaW1nIG9mIHRoaXMucGxhY2VkU3ByaXRlcykge1xuICAgICAgY29uc3Qga2V5ID0gYCR7aW1nLmdldERhdGEoJ3BpbGxhcicpfV8ke2ltZy5nZXREYXRhKCdzaWRlJyl9YDtcbiAgICAgIGNvbnN0IGxpc3QgPSBncm91cGVkLmdldChrZXkpID8/IFtdO1xuICAgICAgbGlzdC5wdXNoKGltZyk7XG4gICAgICBncm91cGVkLnNldChrZXksIGxpc3QpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IFssIGxpc3RdIG9mIGdyb3VwZWQpIHtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGlzdC5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb25zdCBpbWcgPSBsaXN0W2ldO1xuICAgICAgICBjb25zdCBwaWxsYXIgPSBpbWcuZ2V0RGF0YSgncGlsbGFyJykgYXMgUGlsbGFySWQ7XG4gICAgICAgIGNvbnN0IHNpZGUgPSBpbWcuZ2V0RGF0YSgnc2lkZScpIGFzIFBhblNpZGU7XG4gICAgICAgIGNvbnN0IGIgPSB0aGlzLmJlYW1zW3BpbGxhcl07XG4gICAgICAgIGlmICghYikgY29udGludWU7XG4gICAgICAgIGNvbnN0IHBhblBvcyA9IHNpZGUgPT09ICdsZWZ0JyA/IGIubGVmdFBvcyA6IGIucmlnaHRQb3M7XG4gICAgICAgIGNvbnN0IG9mZnNldFggPSBsaXN0Lmxlbmd0aCA9PT0gMSA/IDAgOiBpID09PSAwID8gLTE0IDogMTQ7XG4gICAgICAgIGltZy5zZXRQb3NpdGlvbihwYW5Qb3MueCArIG9mZnNldFgsIHBhblBvcy55IC0gNik7XG4gICAgICAgIGltZy5zZXRWaXNpYmxlKHNpbS5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1BhbihcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgdGlwWDogbnVtYmVyLFxuICAgIHRpcFk6IG51bWJlcixcbiAgICBwYW5YOiBudW1iZXIsXG4gICAgcGFuWTogbnVtYmVyLFxuICAgIHNpZGU6IFBhblNpZGUsXG4gICAgcGlsbGFyOiBQaWxsYXJJZCxcbiAgICBjYW5Ecm9wOiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHIgPSB0aGlzLnBhblJhZGl1cztcbiAgICBjb25zdCBpc0hvdmVyZWQgPSB0aGlzLmhvdmVyZWRQYW4/LnBpbGxhciA9PT0gcGlsbGFyICYmIHRoaXMuaG92ZXJlZFBhbj8uc2lkZSA9PT0gc2lkZTtcbiAgICBjb25zdCBwYW5Db3VudCA9IHNpbS5wbGFjZWRXZWlnaHRzLmZpbHRlcigodykgPT4gdy5waWxsYXIgPT09IHBpbGxhciAmJiB3LnNpZGUgPT09IHNpZGUpLmxlbmd0aDtcbiAgICBjb25zdCBpc0Z1bGwgPSBwYW5Db3VudCA+PSBNQVhfV0VJR0hUU19QRVJfUEFOO1xuXG4gICAgLy8gQnJhc3MgY2hhaW5zIGZyb20gYmVhbSB0aXAgdG8gcGFuIHJpbVxuICAgIGcubGluZVN0eWxlKDIsIDB4N2E1NDE3LCAwLjkpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8odGlwWCwgdGlwWSk7XG4gICAgZy5saW5lVG8ocGFuWCAtIHIgKiAwLjc4LCBwYW5ZKTtcbiAgICBnLm1vdmVUbyh0aXBYLCB0aXBZKTtcbiAgICBnLmxpbmVUbyhwYW5YICsgciAqIDAuNzgsIHBhblkpO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgLy8gSGlnaGxpZ2h0IGhhbG8gd2hlbiBkcmFnZ2luZyBvciB3ZWlnaHQgc2VsZWN0ZWRcbiAgICBpZiAoY2FuRHJvcCAmJiAhaXNGdWxsICYmIHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgZy5saW5lU3R5bGUoaXNIb3ZlcmVkID8gMy41IDogMiwgaXNIb3ZlcmVkID8gMHhmMmEwM2QgOiAweDJhN2I0ZiwgaXNIb3ZlcmVkID8gMC45NSA6IDAuNDUpO1xuICAgICAgZy5zdHJva2VFbGxpcHNlKHBhblgsIHBhblkgKyAyLCByICogMi4yNSwgciAqIDAuOTUpO1xuICAgIH1cblxuICAgIC8vIEJyYXNzIGJvd2wgcGFuXG4gICAgZy5maWxsU3R5bGUoaXNIb3ZlcmVkICYmIGNhbkRyb3AgPyAweGYyYjg1NyA6IDB4Yzc5MjM4LCAxKTtcbiAgICBnLmZpbGxFbGxpcHNlKHBhblgsIHBhblkgKyAzLCByICogMS45LCByICogMC42OCk7XG4gICAgZy5saW5lU3R5bGUoMiwgMHg1YzNjMTEsIDEpO1xuICAgIGcuc3Ryb2tlRWxsaXBzZShwYW5YLCBwYW5ZICsgMywgciAqIDEuOSwgciAqIDAuNjgpO1xuXG4gICAgLy8gSW5uZXIgZGlzaCBoaWdobGlnaHRcbiAgICBnLmZpbGxTdHlsZSgweGY1ZGZhYywgMC43Mik7XG4gICAgZy5maWxsRWxsaXBzZShwYW5YLCBwYW5ZICsgMSwgciAqIDEuNDUsIHIgKiAwLjQyKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IERlY3JlZURlZiwgRXZlbnREZWYsIEdsb3NzYXJ5RW50cnksIFBpbGxhcklkLCBSYW5rRGVmLCBTZWFzb25OYW1lLCBXZWlnaHREZWYsIFdlaWdodFR5cGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFNBRkVfTUlOID0gMzA7XG5leHBvcnQgY29uc3QgU0FGRV9NQVggPSA3MDtcbmV4cG9ydCBjb25zdCBJREVBTF9WQUxVRSA9IDUwO1xuXG5leHBvcnQgY29uc3QgU0VBU09OUzogU2Vhc29uTmFtZVtdID0gWydIYXJ2ZXN0JywgJ1dpbnRlcicsICdTcHJpbmcnLCAnTW9uc29vbiddO1xuXG5leHBvcnQgY29uc3QgUElMTEFSX0lORk86IFJlY29yZDxcbiAgUGlsbGFySWQsXG4gIHtcbiAgICBsYWJlbDogc3RyaW5nO1xuICAgIHNob3J0TGFiZWw6IHN0cmluZztcbiAgICBzdWJ0aXRsZTogc3RyaW5nO1xuICAgIGxvd1dhcm5pbmc6IHN0cmluZztcbiAgICBoaWdoV2FybmluZzogc3RyaW5nO1xuICAgIGFjY2VudEhleDogc3RyaW5nO1xuICAgIGFjY2VudE51bTogbnVtYmVyO1xuICB9XG4+ID0ge1xuICBmb29kOiB7XG4gICAgbGFiZWw6ICdVcmJhbiBGb29kIEFmZm9yZGFiaWxpdHknLFxuICAgIHNob3J0TGFiZWw6ICdVcmJhbiBGb29kJyxcbiAgICBzdWJ0aXRsZTogJ0dyYWluIE1hcmtldHMgJiBQcmljZSBDb250cm9scycsXG4gICAgbG93V2FybmluZzogJ0dyYWluIFNob3J0YWdlIFx1MjAxNCBCcmVhZCBwcmljZXMgc3Bpa2UhJyxcbiAgICBoaWdoV2FybmluZzogJ1ByaWNlIENyYXNoIFx1MjAxNCBGYXJtZXJzIGNhbm5vdCBhZmZvcmQgc2VlZCEnLFxuICAgIGFjY2VudEhleDogJyNkOTc3MjQnLFxuICAgIGFjY2VudE51bTogMHhkOTc3MjQsXG4gIH0sXG4gIHRheDoge1xuICAgIGxhYmVsOiAnUHJvdmluY2lhbCBUYXggQ29sbGVjdGlvbicsXG4gICAgc2hvcnRMYWJlbDogJ1Byb3ZpbmNpYWwgVGF4JyxcbiAgICBzdWJ0aXRsZTogJ0lxdGEgTGFuZC1SZXZlbnVlIEdyYW50cycsXG4gICAgbG93V2FybmluZzogJ0VtcHR5IFRyZWFzdXJ5IFx1MjAxNCBQcm92aW5jZXMgdW5kZXItcGF5aW5nIScsXG4gICAgaGlnaFdhcm5pbmc6ICdUYXggUmV2b2x0IFx1MjAxNCBPdmVyLXRheGVkIG5vYmxlcyByZXNpc3QhJyxcbiAgICBhY2NlbnRIZXg6ICcjMmY2YjhlJyxcbiAgICBhY2NlbnROdW06IDB4MmY2YjhlLFxuICB9LFxuICBjYXZhbHJ5OiB7XG4gICAgbGFiZWw6ICdDYXZhbHJ5IFN1cHBseScsXG4gICAgc2hvcnRMYWJlbDogJ0NhdmFscnkgU3VwcGx5JyxcbiAgICBzdWJ0aXRsZTogJ0luZHVzIEZyb250aWVyIEdhcnJpc29ucycsXG4gICAgbG93V2FybmluZzogJ1dlYWsgRnJvbnRpZXIgXHUyMDE0IEdhcnJpc29ucyBsYWNrIG1vdW50cyEnLFxuICAgIGhpZ2hXYXJuaW5nOiAnT3Zlci1NaWxpdGFyaXplZCBcdTIwMTQgVXBrZWVwIHN0cmFpbnMgcmVhbG0hJyxcbiAgICBhY2NlbnRIZXg6ICcjOGQzYjMyJyxcbiAgICBhY2NlbnROdW06IDB4OGQzYjMyLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFdFSUdIVF9ERUZTOiBSZWNvcmQ8V2VpZ2h0VHlwZSwgV2VpZ2h0RGVmPiA9IHtcbiAgZ3JhaW46IHtcbiAgICBpZDogJ2dyYWluJyxcbiAgICBuYW1lOiAnR3JhaW4gU2FjaycsXG4gICAgc2hvcnROYW1lOiAnR3JhaW4nLFxuICAgIHNwcml0ZUtleTogJ3dlaWdodF9ncmFpbicsXG4gICAgc3ByaXRlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3dlaWdodF9ncmFpbi5wbmcnLFxuICAgIHVubG9ja1NlYXNvbjogMSxcbiAgICBiYXNlQ291bnQ6IDIsXG4gICAgYm9vc3RFZmZlY3Q6IHsgZm9vZDogMTgsIHRheDogLTYsIGNhdmFscnk6IDUgfSxcbiAgICBlYXNlRWZmZWN0OiB7IGZvb2Q6IC0xNiwgdGF4OiA3LCBjYXZhbHJ5OiAtNCB9LFxuICAgIGRlc2NyaXB0aW9uOiAnUmVsZWFzZXMgYWZmb3JkYWJsZSBncmFpbiBpbnRvIGNpdHkgbWFya2V0cywgZmVlZGluZyB0b3duc2ZvbGsgYW5kIGhvcnNlcyB3aGlsZSB0cmltbWluZyBtZXJjaGFudCB0YXggcmV2ZW51ZS4nLFxuICAgIHJlYWxXb3JsZE5vdGU6ICdGb29kIHN1YnNpZGllcyBoZWxwIGZhbWlsaWVzIGFmZm9yZCBncm9jZXJpZXMsIGZ1bmRlZCBieSBzbGlnaHRseSBsb3dlciBtYXJrZXQgdGF4IHJldmVudWUuJyxcbiAgfSxcbiAgdGF4OiB7XG4gICAgaWQ6ICd0YXgnLFxuICAgIG5hbWU6ICdTaWx2ZXIgVGFua2EgU2VhbCcsXG4gICAgc2hvcnROYW1lOiAnVGF4IFNlYWwnLFxuICAgIHNwcml0ZUtleTogJ3dlaWdodF90YXgnLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy93ZWlnaHRfdGF4LnBuZycsXG4gICAgdW5sb2NrU2Vhc29uOiAxLFxuICAgIGJhc2VDb3VudDogMixcbiAgICBib29zdEVmZmVjdDogeyBmb29kOiAtNywgdGF4OiAxOCwgY2F2YWxyeTogNiB9LFxuICAgIGVhc2VFZmZlY3Q6IHsgZm9vZDogOCwgdGF4OiAtMTYsIGNhdmFscnk6IC01IH0sXG4gICAgZGVzY3JpcHRpb246ICdDb2xsZWN0cyBpcXRhIGxhbmQtcmV2ZW51ZSBpbiBzaWx2ZXIgdGFua2FzIHRvIGZ1bmQgZnJvbnRpZXIgZGVmZW5zZXMsIHdoaWxlIHRpZ2h0ZW5pbmcgaG91c2Vob2xkIGJ1ZGdldHMuJyxcbiAgICByZWFsV29ybGROb3RlOiAnVGF4ZXMgZnVuZCBwdWJsaWMgc2VydmljZXMgYW5kIGRlZmVuc2UsIGJ1dCBvdmVybHkgaGlnaCB0YXhlcyByZWR1Y2UgaG91c2Vob2xkIHNwZW5kaW5nIHBvd2VyLicsXG4gIH0sXG4gIGNhdmFscnk6IHtcbiAgICBpZDogJ2NhdmFscnknLFxuICAgIG5hbWU6ICdDYXZhbHJ5IENyYXRlJyxcbiAgICBzaG9ydE5hbWU6ICdDYXZhbHJ5JyxcbiAgICBzcHJpdGVLZXk6ICd3ZWlnaHRfY2F2YWxyeScsXG4gICAgc3ByaXRlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3dlaWdodF9jYXZhbHJ5LnBuZycsXG4gICAgdW5sb2NrU2Vhc29uOiAxLFxuICAgIGJhc2VDb3VudDogMixcbiAgICBib29zdEVmZmVjdDogeyBmb29kOiAtNiwgdGF4OiAtOCwgY2F2YWxyeTogMjAgfSxcbiAgICBlYXNlRWZmZWN0OiB7IGZvb2Q6IDYsIHRheDogNywgY2F2YWxyeTogLTE4IH0sXG4gICAgZGVzY3JpcHRpb246ICdTaGlwcyBmb2RkZXIsIGhvcnNlcywgYW5kIGFybW9yIHRvIEluZHVzIGJvcmRlciBmb3J0cywgZHJhd2luZyBncmFpbiBhbmQgc2lsdmVyIGZyb20gdGhlIGludGVyaW9yLicsXG4gICAgcmVhbFdvcmxkTm90ZTogJ0RlZmVuc2UgbG9naXN0aWNzIHJlcXVpcmUgZnVlbCwgZm9vZCwgYW5kIGZ1bmRpbmdcdTIwMTRkZW1vbnN0cmF0aW5nIHRyYWRlLW9mZnMgaW4gZXZlcnkgbmF0aW9uYWwgYnVkZ2V0LicsXG4gIH0sXG4gIHRyYWRlOiB7XG4gICAgaWQ6ICd0cmFkZScsXG4gICAgbmFtZTogJ0NhcmF2YW4gTGVkZ2VyJyxcbiAgICBzaG9ydE5hbWU6ICdDYXJhdmFuJyxcbiAgICBzcHJpdGVLZXk6ICd3ZWlnaHRfdHJhZGUnLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy93ZWlnaHRfdHJhZGUucG5nJyxcbiAgICB1bmxvY2tTZWFzb246IDQsXG4gICAgYmFzZUNvdW50OiAxLFxuICAgIGJvb3N0RWZmZWN0OiB7IGZvb2Q6IDEwLCB0YXg6IDEyLCBjYXZhbHJ5OiAtNSB9LFxuICAgIGVhc2VFZmZlY3Q6IHsgZm9vZDogLTksIHRheDogLTEwLCBjYXZhbHJ5OiA2IH0sXG4gICAgZGVzY3JpcHRpb246ICdPcGVucyBzZWN1cmUgdHJhZGUgcm91dGVzIHRoYXQgYnJpbmcgYm90aCBncmFpbiBhbmQgY3VzdG9tcyByZXZlbnVlLCB1c2luZyBhIGZldyBjYXZhbHJ5IGVzY29ydHMuJyxcbiAgICByZWFsV29ybGROb3RlOiAnU2FmZSB0cmFkZSBpbmZyYXN0cnVjdHVyZSBncm93cyBib3RoIHN1cHBseSBhbmQgdGF4IHJldmVudWUgYXQgdGhlIHNhbWUgdGltZS4nLFxuICB9LFxuICBncmFuYXJ5OiB7XG4gICAgaWQ6ICdncmFuYXJ5JyxcbiAgICBuYW1lOiAnUm95YWwgR3JhbmFyeSBXZWlnaHQnLFxuICAgIHNob3J0TmFtZTogJ0dyYW5hcnknLFxuICAgIHNwcml0ZUtleTogJ3dlaWdodF9ncmFuYXJ5JyxcbiAgICBzcHJpdGVQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvd2VpZ2h0X2dyYW5hcnkucG5nJyxcbiAgICB1bmxvY2tTZWFzb246IDgsXG4gICAgYmFzZUNvdW50OiAxLFxuICAgIGJvb3N0RWZmZWN0OiB7IGZvb2Q6IDE0LCB0YXg6IC0yLCBjYXZhbHJ5OiAxMiB9LFxuICAgIGVhc2VFZmZlY3Q6IHsgZm9vZDogLTEyLCB0YXg6IDQsIGNhdmFscnk6IC0xMCB9LFxuICAgIGRlc2NyaXB0aW9uOiAnRHJhd3MgZnJvbSB0aGUgU3VsdGFuXHUyMDE5cyBjZW50cmFsIHN0b3JlaG91c2VzIHRvIG5vdXJpc2ggY2l0aWVzIGFuZCBib3JkZXIgY2F2YWxyeSB3aXRoIG1pbmltYWwgdGF4IHN0cmFpbi4nLFxuICAgIHJlYWxXb3JsZE5vdGU6ICdQdWJsaWMgZW1lcmdlbmN5IHJlc2VydmVzIGN1c2hpb24gc2hvY2tzIHdpdGhvdXQgc3VkZGVuIHRheCBoaWtlcy4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFJBTktTOiBSYW5rRGVmW10gPSBbXG4gIHtcbiAgICB0aXRsZTogJ0p1bmlvciBDbGVyaycsXG4gICAgbWluU2Vhc29uOiAxLFxuICAgIHJld2FyZFRleHQ6ICdFbnRydXN0ZWQgd2l0aCB0aGUgY29yZSAzLWJlYW0gZXF1aWxpYnJpdW0gc2NhbGUuJyxcbiAgICB0cmVhc3VyeUJvbnVzOiAwLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdRdWFydGVybWFzdGVyJyxcbiAgICBtaW5TZWFzb246IDQsXG4gICAgcmV3YXJkVGV4dDogJ1Byb3ZpbmNpYWwgRXhwYW5zaW9uISBVbmxvY2tlZCB0aGUgQ2FyYXZhbiBMZWRnZXIgd2VpZ2h0ICgrRm9vZCAmICtUYXgpLicsXG4gICAgdHJlYXN1cnlCb251czogMTUsXG4gICAgdW5sb2NrV2VpZ2h0OiAndHJhZGUnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdTZW5pb3IgRGl3YW4nLFxuICAgIG1pblNlYXNvbjogOCxcbiAgICByZXdhcmRUZXh0OiAnUHJvdmluY2lhbCBFeHBhbnNpb24hIFVubG9ja2VkIHRoZSBSb3lhbCBHcmFuYXJ5IFdlaWdodCAoK0Zvb2QgJiArQ2F2YWxyeSkuJyxcbiAgICB0cmVhc3VyeUJvbnVzOiAyMCxcbiAgICB1bmxvY2tXZWlnaHQ6ICdncmFuYXJ5JyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQ2hpZWYgRGl3YW4taS1BcnonLFxuICAgIG1pblNlYXNvbjogMTIsXG4gICAgcmV3YXJkVGV4dDogJ01hc3RlciBvZiB0aGUgRnJvbnRpZXIhIFlvdSBiYWxhbmNlZCB0aGUgcmVhbG0gZm9yIDMgZnVsbCB5ZWFycy4gQ29udGludWUgYXMgbG9uZyBhcyB5b3Ugd2lzaCEnLFxuICAgIHRyZWFzdXJ5Qm9udXM6IDMwLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEVWRU5UUzogRXZlbnREZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnZHJvdWdodCcsXG4gICAgdGl0bGU6ICdNb25zb29uIERyb3VnaHQnLFxuICAgIHRhZzogJ0NsaW1hdGUgU2hvY2snLFxuICAgIGRlc2NyaXB0aW9uOiAnRGVsYXllZCByYWlucyBwYXJjaCB0aGUgcml2ZXIgcGxhaW5zLiBHcmFpbiBoYXJ2ZXN0cyBzaHJpbmsgYW5kIHByb3ZpbmNpYWwgdGF4IHJlY2VpcHRzIGRpcC4nLFxuICAgIGVmZmVjdHM6IHsgZm9vZDogLTIwLCB0YXg6IC04LCBjYXZhbHJ5OiAtNCB9LFxuICAgIHJlYWxXb3JsZExpbms6ICdSZWFsLVdvcmxkIFN1cHBseSBTaG9jazogV2hlbiBkcm91Z2h0cyBzaHJpbmsgY3JvcCBzdXBwbHksIGZvb2QgcHJpY2VzIGNsaW1iIHVubGVzcyByZXNlcnZlcyBhcmUgcmVsZWFzZWQuJyxcbiAgICBjb25jZXB0SWQ6ICdkcm91Z2h0X3Nob2NrJyxcbiAgICBtaW5TZWFzb246IDIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2luY3Vyc2lvbicsXG4gICAgdGl0bGU6ICdGcm9udGllciBSYWlkZXIgSW5jdXJzaW9uJyxcbiAgICB0YWc6ICdCb3JkZXIgQWxlcnQnLFxuICAgIGRlc2NyaXB0aW9uOiAnU3dpZnQgc3RlcHBlIHJpZGVycyBwcm9iZSB0aGUgbm9ydGh3ZXN0ZXJuIEluZHVzIHBhc3NlcyEgR2Fycmlzb25zIHVyZ2VudGx5IG5lZWQgZnJlc2ggbW91bnRzIGFuZCBzdXBwbGllcy4nLFxuICAgIGVmZmVjdHM6IHsgZm9vZDogLTYsIHRheDogLTYsIGNhdmFscnk6IC0yMiB9LFxuICAgIHJlYWxXb3JsZExpbms6ICdSZWFsLVdvcmxkIENyaXNpcyBMb2dpc3RpY3M6IFN1ZGRlbiBlbWVyZ2VuY2llcyByZXF1aXJlIHNoaWZ0aW5nIGZ1bmRzIGFuZCBzdXBwbGllcyByYXBpZGx5IHRvIGZyb250bGluZSB0ZWFtcy4nLFxuICAgIGNvbmNlcHRJZDogJ2Zyb250aWVyX2dhcnJpc29uJyxcbiAgICBtaW5TZWFzb246IDIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ25vYmxlcycsXG4gICAgdGl0bGU6ICdSZXN0bGVzcyBJcXRhIE5vYmxlcycsXG4gICAgdGFnOiAnUHJvdmluY2lhbCBDcmlzaXMnLFxuICAgIGRlc2NyaXB0aW9uOiAnU2V2ZXJhbCBwcm92aW5jaWFsIGxhbmRob2xkZXJzIHdpdGhob2xkIHJldmVudWUgYW5kIGhvYXJkIGdyYWluLCB0ZXN0aW5nIHRoZSBSb3lhbCBDb3VydFx1MjAxOXMgYXV0aG9yaXR5LicsXG4gICAgZWZmZWN0czogeyBmb29kOiAtOCwgdGF4OiAtMjAsIGNhdmFscnk6IDAgfSxcbiAgICByZWFsV29ybGRMaW5rOiAnUmVhbC1Xb3JsZCBHb3Zlcm5hbmNlOiBGYWlyIG92ZXJzaWdodCBhbmQgdHJhbnNwYXJlbnQgYWNjb3VudGluZyBrZWVwIGxvY2FsIHRheCBzeXN0ZW1zIHdvcmtpbmcgZm9yIGV2ZXJ5b25lLicsXG4gICAgY29uY2VwdElkOiAnaXF0YScsXG4gICAgbWluU2Vhc29uOiAzLFxuICB9LFxuICB7XG4gICAgaWQ6ICdidW1wZXJfaGFydmVzdCcsXG4gICAgdGl0bGU6ICdCdW1wZXIgR3JhaW4gSGFydmVzdCcsXG4gICAgdGFnOiAnU3VycGx1cycsXG4gICAgZGVzY3JpcHRpb246ICdPdmVyZmxvd2luZyBncmFuYXJpZXMgZmxvb2QgdGhlIGNpdHkgbWFya2V0cyEgRm9vZCBiZWNvbWVzIHN1cGVyIGNoZWFwXHUyMDE0d2F0Y2ggb3V0IHRoYXQgZmFybWVycyBhcmVuXHUyMDE5dCBzcXVlZXplZCB0b28gaGFyZC4nLFxuICAgIGVmZmVjdHM6IHsgZm9vZDogMjIsIHRheDogNiwgY2F2YWxyeTogNCB9LFxuICAgIHJlYWxXb3JsZExpbms6ICdSZWFsLVdvcmxkIE1hcmtldCBTdXJwbHVzOiBUb28gbXVjaCBzdXBwbHkgY2FuIHB1c2ggcHJpY2VzIHNvIGxvdyB0aGF0IHByb2R1Y2VycyBzdHJ1Z2dsZSB0byBjb3ZlciBjb3N0cy4nLFxuICAgIGNvbmNlcHRJZDogJ3ByaWNlX2NvbnRyb2xzJyxcbiAgICBtaW5TZWFzb246IDIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NhcmF2YW4nLFxuICAgIHRpdGxlOiAnSW5kdXMgVHJhZGUgQ2FyYXZhbicsXG4gICAgdGFnOiAnQ29tbWVyY2UnLFxuICAgIGRlc2NyaXB0aW9uOiAnUmljaCBtZXJjaGFudCBjYXJhdmFucyBjcm9zcyB0aGUgZnJvbnRpZXIgdG9sbCBnYXRlcywgc3dlbGxpbmcgdGF4IGNoZXN0cyBhbmQgZHJhd2luZyBjYXZhbHJ5IGVzY29ydHMuJyxcbiAgICBlZmZlY3RzOiB7IGZvb2Q6IDQsIHRheDogMjAsIGNhdmFscnk6IC0xMCB9LFxuICAgIHJlYWxXb3JsZExpbms6ICdSZWFsLVdvcmxkIFRyYWRlOiBPcGVuIHRyYWRlIGJvb3N0cyB0YXggcmV2ZW51ZSwgd2hpbGUgcmVxdWlyaW5nIHNlY3VyaXR5IGFuZCByb2FkcyB0byBrZWVwIGdvb2RzIG1vdmluZy4nLFxuICAgIG1pblNlYXNvbjogMyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3BlY3VsYXRvcnMnLFxuICAgIHRpdGxlOiAnTWFya2V0IFNwZWN1bGF0b3JzJyxcbiAgICB0YWc6ICdNYXJrZXQgU2hpZnQnLFxuICAgIGRlc2NyaXB0aW9uOiAnSG9hcmRlcnMgYnV5IHVwIHdoZWF0IGJlZm9yZSB3aW50ZXIsIGRyaXZpbmcgdXAgY2l0eSBmb29kIHByaWNlcyB3aGlsZSBwYXlpbmcgYnJpc2sgdHJhZGluZyBkdXRpZXMuJyxcbiAgICBlZmZlY3RzOiB7IGZvb2Q6IC0xOCwgdGF4OiAxMiwgY2F2YWxyeTogMCB9LFxuICAgIHJlYWxXb3JsZExpbms6ICdSZWFsLVdvcmxkIFByaWNlIEdvdWdpbmc6IFNwZWN1bGF0aW9uIGNhbiByYWlzZSBldmVyeWRheSBwcmljZXM7IG1hcmtldCBydWxlcyBwcm90ZWN0IGNvbnN1bWVycyBmcm9tIHN1ZGRlbiBzcGlrZXMuJyxcbiAgICBjb25jZXB0SWQ6ICdwcmljZV9jb250cm9scycsXG4gICAgbWluU2Vhc29uOiAzLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtdXN0ZXJzJyxcbiAgICB0aXRsZTogJ1JveWFsIENhdmFscnkgUmV2aWV3JyxcbiAgICB0YWc6ICdNaWxpdGFyeSBNdXN0ZXInLFxuICAgIGRlc2NyaXB0aW9uOiAnVGhlIFN1bHRhbiBvcmRlcnMgYSBncmFuZCBpbnNwZWN0aW9uIG9mIGZyb250aWVyIGhvcnNlbWVuLiBHYXJyaXNvbnMgc3VyZ2UsIHN0cmFpbmluZyBncmFpbiBhbmQgc2lsdmVyIHJlc2VydmVzLicsXG4gICAgZWZmZWN0czogeyBmb29kOiAtMTAsIHRheDogLTEyLCBjYXZhbHJ5OiAyMiB9LFxuICAgIHJlYWxXb3JsZExpbms6ICdSZWFsLVdvcmxkIE9wcG9ydHVuaXR5IENvc3Q6IFNwZW5kaW5nIGhlYXZpbHkgb24gb25lIHB1YmxpYyBzZWN0b3IgbWVhbnMgbGVzcyBidWRnZXQgaXMgYXZhaWxhYmxlIGZvciBvdGhlcnMuJyxcbiAgICBtaW5TZWFzb246IDQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3dpbnRlcl9mcm9zdCcsXG4gICAgdGl0bGU6ICdCaXR0ZXIgTW91bnRhaW4gRnJvc3QnLFxuICAgIHRhZzogJ1dlYXRoZXInLFxuICAgIGRlc2NyaXB0aW9uOiAnU25vdyBjbG9zZXMgdGhlIGhpZ2ggZnJvbnRpZXIgcGFzc2VzLiBTdXBwbHkgd2Fnb25zIHNsb3cgZG93biBhbmQgd2ludGVyIGZvZGRlciBydW5zIHRoaW4uJyxcbiAgICBlZmZlY3RzOiB7IGZvb2Q6IC0xMCwgdGF4OiAtNCwgY2F2YWxyeTogLTE2IH0sXG4gICAgcmVhbFdvcmxkTGluazogJ1JlYWwtV29ybGQgU3VwcGx5IENoYWluczogV2VhdGhlciBkaXNydXB0aW9ucyBkZWxheSBkZWxpdmVyaWVzIGFuZCByYWlzZSB0cmFuc3BvcnRhdGlvbiBjb3N0cy4nLFxuICAgIG1pblNlYXNvbjogMyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBERUNSRUVTOiBEZWNyZWVEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnZ3JhaW5fY2VpbGluZycsXG4gICAgbmFtZTogJ0ZpeGVkIEdyYWluIENlaWxpbmcnLFxuICAgIGNvc3Q6IDE1LFxuICAgIHVubG9ja1NlYXNvbjogMixcbiAgICBlZmZlY3RzOiB7IGZvb2Q6IDE2LCB0YXg6IC0yLCBjYXZhbHJ5OiAwIH0sXG4gICAgZGVzY3JpcHRpb246ICdTZXRzIGFuIG9mZmljaWFsIGZhaXIgcHJpY2UgaW4gY2l0eSBncmFpbiBtYXJrZXRzIGZvciB0aGlzIHNlYXNvbiwgZWFzaW5nIGhvdXNlaG9sZCBmb29kIHByZXNzdXJlLicsXG4gICAgcmVhbFdvcmxkTGluazogJ1JlYWwtV29ybGQgUHJpY2UgQ2VpbGluZ3M6IENhcHMgb24gZXNzZW50aWFscyBrZWVwIGJhc2ljcyBhZmZvcmRhYmxlIGR1cmluZyBzaG9ydGFnZXMsIHRob3VnaCB0aGV5IG11c3QgYmUgYmFsYW5jZWQgY2FyZWZ1bGx5LicsXG4gICAgY29uY2VwdElkOiAncHJpY2VfY29udHJvbHMnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbWVyZ2VuY3lfZ3JhbmFyeScsXG4gICAgbmFtZTogJ0VtZXJnZW5jeSBHcmFuYXJ5JyxcbiAgICBjb3N0OiAyMCxcbiAgICB1bmxvY2tTZWFzb246IDMsXG4gICAgZWZmZWN0czogeyBmb29kOiAxOCwgdGF4OiAwLCBjYXZhbHJ5OiAxMiB9LFxuICAgIGRlc2NyaXB0aW9uOiAnT3BlbnMgdGhlIFJveWFsIENvdXJ0XHUyMDE5cyByZXNlcnZlIHNpbG9zIHRvIGZlZWQgYm90aCBjaXR5IHJlc2lkZW50cyBhbmQgSW5kdXMgZnJvbnRpZXIgY2F2YWxyeS4nLFxuICAgIHJlYWxXb3JsZExpbms6ICdSZWFsLVdvcmxkIFN0cmF0ZWdpYyBSZXNlcnZlczogR292ZXJubWVudHMga2VlcCBncmFpbiBhbmQgZW5lcmd5IHJlc2VydmVzIHRvIGNhbG0gZW1lcmdlbmNpZXMgd2l0aG91dCByYWlzaW5nIHRheGVzLicsXG4gICAgY29uY2VwdElkOiAncm95YWxfZGVjcmVlJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnaXF0YV9hdWRpdCcsXG4gICAgbmFtZTogJ0lxdGEgVGF4IEF1ZGl0JyxcbiAgICBjb3N0OiAxNSxcbiAgICB1bmxvY2tTZWFzb246IDMsXG4gICAgZWZmZWN0czogeyBmb29kOiAwLCB0YXg6IDIwLCBjYXZhbHJ5OiA0IH0sXG4gICAgc3RhYmlsaXR5Qm9udXM6IDQsXG4gICAgZGVzY3JpcHRpb246ICdEaXNwYXRjaGVzIHJveWFsIGFjY291bnRhbnRzIHRvIGNoZWNrIHByb3ZpbmNpYWwgbGFuZC1yZXZlbnVlIGxlZGdlcnMgYW5kIHJlY292ZXIgdW5wYWlkIHRheGVzLicsXG4gICAgcmVhbFdvcmxkTGluazogJ1JlYWwtV29ybGQgUHVibGljIEF1ZGl0czogSW5kZXBlbmRlbnQgYXVkaXRzIHByZXZlbnQgd2FzdGUgYW5kIGVuc3VyZSBjb2xsZWN0ZWQgdGF4ZXMgcmVhY2ggcHVibGljIHNlcnZpY2VzLicsXG4gICAgY29uY2VwdElkOiAnaXF0YScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zyb250aWVyX211c3RlcicsXG4gICAgbmFtZTogJ0Zyb250aWVyIE11c3RlciBPcmRlcicsXG4gICAgY29zdDogMjAsXG4gICAgdW5sb2NrU2Vhc29uOiA0LFxuICAgIGVmZmVjdHM6IHsgZm9vZDogLTIsIHRheDogLTIsIGNhdmFscnk6IDIyIH0sXG4gICAgZGVzY3JpcHRpb246ICdNb2JpbGl6ZXMgcmVzZXJ2ZSBob3JzZS1hcmNoZXJzIGFuZCBzdXBwbHkgY2FydHMgc3RyYWlnaHQgdG8gdGhlIEluZHVzIGJvcmRlciBwb3N0cy4nLFxuICAgIHJlYWxXb3JsZExpbms6ICdSZWFsLVdvcmxkIFJhcGlkIFJlc3BvbnNlOiBQcmUtcGxhbm5lZCByZXNlcnZlIHVuaXRzIGxldCBjb21tdW5pdGllcyByZXNwb25kIHF1aWNrbHkgdG8gc3VkZGVuIGVtZXJnZW5jaWVzLicsXG4gICAgY29uY2VwdElkOiAnZnJvbnRpZXJfZ2Fycmlzb24nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZOiBHbG9zc2FyeUVudHJ5W10gPSBbXG4gIHtcbiAgICBpZDogJ2Rpd2FuX2lfYXJ6JyxcbiAgICB0ZXJtOiAnRGl3YW4taS1BcnonLFxuICAgIGNhdGVnb3J5OiAnUm95YWwgT2ZmaWNlJyxcbiAgICBwbGFpbkRlZmluaXRpb246ICdUaGUgUm95YWwgTWlsaXRhcnkgJiBTdXBwbHkgRGVwYXJ0bWVudCByZXNwb25zaWJsZSBmb3IgZXF1aXBwaW5nLCBmZWVkaW5nLCBhbmQgb3JnYW5pemluZyBmcm9udGllciB0cm9vcHMuJyxcbiAgICBpbkdhbWVSb2xlOiAnWW91IHBsYXkgYXMgaXRzIFF1YXJ0ZXJtYXN0ZXIsIGJhbGFuY2luZyBncmFpbiwgdGF4IHNpbHZlciwgYW5kIGNhdmFscnkgbG9naXN0aWNzIGV2ZXJ5IHNlYXNvbi4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246ICdXb3JrcyBsaWtlIGEgbW9kZXJuIGxvZ2lzdGljcyBhbmQgYnVkZ2V0IG9mZmljZSB0aGF0IHBsYW5zIHN1cHBsaWVzLCBzYWxhcmllcywgYW5kIHRyYW5zcG9ydC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdpcXRhJyxcbiAgICB0ZXJtOiAnSXF0YSAoTGFuZC1SZXZlbnVlIEdyYW50KScsXG4gICAgY2F0ZWdvcnk6ICdUYXhhdGlvbicsXG4gICAgcGxhaW5EZWZpbml0aW9uOiAnQSBsYW5kIGFzc2lnbm1lbnQgd2hlcmUgYSBwcm92aW5jaWFsIG9mZmljZXIgY29sbGVjdGVkIGZhcm0gdGF4ZXMgYW5kIHVzZWQgcGFydCBvZiB0aGUgcmV2ZW51ZSB0byBtYWludGFpbiBzb2xkaWVycyBmb3IgdGhlIFN1bHRhbi4nLFxuICAgIGluR2FtZVJvbGU6ICdEcml2ZXMgdGhlIFByb3ZpbmNpYWwgVGF4IENvbGxlY3Rpb24gYmVhbS4gVG9vIGxvdyBzdGFydmVzIHRoZSB0cmVhc3VyeTsgdG9vIGhpZ2ggc3BhcmtzIG5vYmxlIHVucmVzdC4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246ICdTaW1pbGFyIHRvIGhvdyBsb2NhbCBwcm9wZXJ0eSBhbmQgc3RhdGUgdGF4ZXMgZnVuZCBjb21tdW5pdHkgaW5mcmFzdHJ1Y3R1cmUsIHNjaG9vbHMsIGFuZCBlbWVyZ2VuY3kgc2VydmljZXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncHJpY2VfY29udHJvbHMnLFxuICAgIHRlcm06ICdQcmljZSBDb250cm9scyAoTWFya2V0IENlaWxpbmcpJyxcbiAgICBjYXRlZ29yeTogJ0Vjb25vbWljcycsXG4gICAgcGxhaW5EZWZpbml0aW9uOiAnT2ZmaWNpYWwgcnVsZXMgc2V0dGluZyBhIG1heGltdW0gZmFpciBwcmljZSBmb3IgZXZlcnlkYXkgbmVjZXNzaXRpZXMgbGlrZSB3aGVhdCBhbmQgYmFybGV5IHNvIGNpdHkgZmFtaWxpZXMgYW5kIHNvbGRpZXJzIGNhbiBhZmZvcmQgZm9vZC4nLFxuICAgIGluR2FtZVJvbGU6ICdHb3Zlcm5lZCBieSB0aGUgVXJiYW4gRm9vZCBBZmZvcmRhYmlsaXR5IGJlYW0gYW5kIHRoZSBGaXhlZCBHcmFpbiBDZWlsaW5nIGRlY3JlZS4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246ICdDb25uZWN0cyB0byBzdXBwbHkgYW5kIGRlbWFuZDogc2V0dGluZyBwcmljZXMgdG9vIGxvdyBjYW4gZGlzY291cmFnZSBmYXJtZXJzLCB3aGlsZSB1bmNoZWNrZWQgc3Bpa2VzIGh1cnQgZmFtaWxpZXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZnJvbnRpZXJfZ2Fycmlzb24nLFxuICAgIHRlcm06ICdGcm9udGllciBHYXJyaXNvbicsXG4gICAgY2F0ZWdvcnk6ICdEZWZlbnNlJyxcbiAgICBwbGFpbkRlZmluaXRpb246ICdBIGZvcnRpZmllZCBvdXRwb3N0IGFsb25nIHRoZSBub3J0aHdlc3Rlcm4gSW5kdXMgYm9yZGVyIHN0YWZmZWQgd2l0aCBjYXZhbHJ5IHNjb3V0cyB0byBwcm90ZWN0IHRyYWRlIHJvdXRlcyBhbmQgY2l0aWVzLicsXG4gICAgaW5HYW1lUm9sZTogJ1RyYWNrZWQgYnkgdGhlIENhdmFscnkgU3VwcGx5IGJlYW0uIE5lZ2xlY3RpbmcgaXQgaW52aXRlcyBib3JkZXIgY29sbGFwc2U7IG92ZXItZnVuZGluZyBpdCBkcmFpbnMgZm9vZCBhbmQgdGF4ZXMuJyxcbiAgICByZWFsV29ybGRDb25uZWN0aW9uOiAnRGVtb25zdHJhdGVzIG9wcG9ydHVuaXR5IGNvc3RcdTIwMTRldmVyeSBjb2luIHNwZW50IG9uIGRlZmVuc2UgY2Fubm90IGJlIHNwZW50IGVsc2V3aGVyZSwgc28gcGxhbm5lcnMgc2VlayBiYWxhbmNlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JveWFsX2RlY3JlZScsXG4gICAgdGVybTogJ1JveWFsIERlY3JlZScsXG4gICAgY2F0ZWdvcnk6ICdQb2xpY3kgVG9vbCcsXG4gICAgcGxhaW5EZWZpbml0aW9uOiAnQSBzcGVjaWFsIHBvbGljeSBvcmRlciBpc3N1ZWQgYnkgdGhlIFJveWFsIENvdXJ0IHRvIHJlc3BvbmQgcXVpY2tseSB0byBkcm91Z2h0cywgc2hvcnRhZ2VzLCBvciBib3JkZXIgYWxlcnRzLicsXG4gICAgaW5HYW1lUm9sZTogJ1NwZW5kIFNpbHZlciBUYW5rYXMgZnJvbSB0aGUgVHJlYXN1cnkgaW4gdGhlIERlY3JlZXMgbWVudSB0byBhcHBseSB0YXJnZXRlZCBib29zdHMgZm9yIHRoZSBjdXJyZW50IHNlYXNvbi4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246ICdDb21wYXJhYmxlIHRvIGVtZXJnZW5jeSBleGVjdXRpdmUgYWN0aW9ucyBvciBkaXNhc3Rlci1yZWxpZWYgZnVuZHMgdXNlZCB3aGVuIG5vcm1hbCBidWRnZXRzIGFyZW5cdTIwMTl0IGVub3VnaC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkcm91Z2h0X3Nob2NrJyxcbiAgICB0ZXJtOiAnU3VwcGx5IFNob2NrJyxcbiAgICBjYXRlZ29yeTogJ0Vjb25vbWljcycsXG4gICAgcGxhaW5EZWZpbml0aW9uOiAnQSBzdWRkZW4gZHJvcCBpbiBhdmFpbGFibGUgZ29vZHNcdTIwMTRzdWNoIGFzIGEgZHJvdWdodCBydWluaW5nIGEgaGFydmVzdFx1MjAxNHRoYXQgcHVzaGVzIHByaWNlcyB1cCBhbmQgc3RyYWlucyBidWRnZXRzLicsXG4gICAgaW5HYW1lUm9sZTogJ0R5bmFtaWMgZXZlbnRzIGxpa2UgTW9uc29vbiBEcm91Z2h0IHNoaWZ0IHlvdXIgYmVhbXMgZG93bndhcmQgYmVmb3JlIHlvdSBwbGFjZSB3ZWlnaHRzLicsXG4gICAgcmVhbFdvcmxkQ29ubmVjdGlvbjogJ0V4cGxhaW5zIHdoeSB3ZWF0aGVyIGV2ZW50cyBvciBzaGlwcGluZyBkZWxheXMgY2FuIHF1aWNrbHkgY2hhbmdlIGdyb2NlcnkgcHJpY2VzIGluIHJlYWwgbGlmZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlcXVpbGlicml1bScsXG4gICAgdGVybTogJ0Vjb25vbWljIEVxdWlsaWJyaXVtJyxcbiAgICBjYXRlZ29yeTogJ0NvcmUgQ29uY2VwdCcsXG4gICAgcGxhaW5EZWZpbml0aW9uOiAnQSBoZWFsdGh5IG1pZGRsZSBiYWxhbmNlIHdoZXJlIGJ1eWVycyBjYW4gYWZmb3JkIGdvb2RzLCBwcm9kdWNlcnMgZWFybiBlbm91Z2ggdG8gY29udGludWUgd29ya2luZywgYW5kIHB1YmxpYyBzZXJ2aWNlcyBzdGF5IGZ1bmRlZC4nLFxuICAgIGluR2FtZVJvbGU6ICdLZWVwaW5nIGVhY2ggYmVhbSBpbiB0aGUgZW1lcmFsZC1hbmQtZ29sZCAzMFx1MjAxMzcwIHpvbmUgYnVpbGRzIFJlYWxtIFN0YWJpbGl0eSBhbmQgZWFybnMgSW1wZXJpYWwgUHJvbW90aW9ucy4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246ICdIb3VzZWhvbGQsIGNpdHksIGFuZCBuYXRpb25hbCBidWRnZXRzIGFsbCBhaW0gZm9yIHN1c3RhaW5hYmxlIGJhbGFuY2UgcmF0aGVyIHRoYW4gZXh0cmVtZXMuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgVHV0b3JpYWxTdGVwIHtcbiAgZXllYnJvdzogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIGNhbGxvdXRUaXRsZTogc3RyaW5nO1xuICBjYWxsb3V0VGV4dDogc3RyaW5nO1xuICByZWFsV29ybGQ6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIGV5ZWJyb3c6ICdTdGVwIDEgb2YgNCBcdTIwMjIgV2VsY29tZScsXG4gICAgdGl0bGU6ICdXZWxjb21lLCBSb3lhbCBRdWFydGVybWFzdGVyIScsXG4gICAgYm9keTogJ1RoZSBTdWx0YW4gaGFzIGFwcG9pbnRlZCB5b3UgdG8gdGhlIERpd2FuLWktQXJ6XHUyMDE0dGhlIFJveWFsIFN1cHBseSAmIExvZ2lzdGljcyBPZmZpY2Ugb24gdGhlIG5vcnRod2VzdGVybiBJbmR1cyBmcm9udGllci4gWW91ciBkZXNrIGhvbGRzIGEgdGhyZWUtYmVhbSBlcXVpbGlicml1bSBzY2FsZSB0aGF0IHRyYWNrcyB0aGUgaGVhbHRoIG9mIHRoZSByZWFsbS4nLFxuICAgIGNhbGxvdXRUaXRsZTogJ1lvdXIgR29hbCcsXG4gICAgY2FsbG91dFRleHQ6ICdLZWVwIGFsbCB0aHJlZSBiYWxhbmNlIGJlYW1zIGluc2lkZSB0aGUgZ3JlZW4tYW5kLWdvbGQgRXF1aWxpYnJpdW0gWm9uZSAoMzBcdTIwMTM3MCkgZWFjaCBzZWFzb24gdG8gcHJvdGVjdCBSZWFsbSBTdGFiaWxpdHkgYW5kIGVhcm4gSW1wZXJpYWwgUHJvbW90aW9ucy4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogSnVzdCBsaWtlIGEgY2l0eSBvciBmYW1pbHkgYnVkZ2V0LCBrZWVwaW5nIGV2ZXJ5IG5lZWQgaW4gYmFsYW5jZSBtYXR0ZXJzIG1vcmUgdGhhbiBtYXhpbmcgb3V0IGp1c3Qgb25lLicsXG4gIH0sXG4gIHtcbiAgICBleWVicm93OiAnU3RlcCAyIG9mIDQgXHUyMDIyIFRoZSBUaHJlZSBQaWxsYXJzJyxcbiAgICB0aXRsZTogJ1RocmVlIEludGVyY29ubmVjdGVkIEJlYW1zJyxcbiAgICBib2R5OiAnMS4gVXJiYW4gRm9vZCBBZmZvcmRhYmlsaXR5IFx1MjAxNCBrZWVwcyBjaXR5IGdyYWluIG1hcmtldHMgZmFpciBmb3IgYm90aCBmYW1pbGllcyBhbmQgZmFybWVycy5cXG4yLiBQcm92aW5jaWFsIFRheCBDb2xsZWN0aW9uIFx1MjAxNCBjb2xsZWN0cyBpcXRhIGxhbmQtcmV2ZW51ZSBncmFudHMgd2l0aG91dCB0cmlnZ2VyaW5nIHVucmVzdC5cXG4zLiBDYXZhbHJ5IFN1cHBseSBcdTIwMTQgZXF1aXBzIEluZHVzIGZyb250aWVyIGdhcnJpc29ucyB3aXRob3V0IGRyYWluaW5nIHRoZSB0cmVhc3VyeS4nLFxuICAgIGNhbGxvdXRUaXRsZTogJ1doeSBUb28gSGlnaCBBbHNvIEh1cnRzJyxcbiAgICBjYWxsb3V0VGV4dDogJ0lmIGEgYmVhbSBkcm9wcyBiZWxvdyAzMCAoc2hvcnRhZ2UpIE9SIHJpc2VzIGFib3ZlIDcwIChvdmVyZXh0ZW5zaW9uL3ByaWNlIGNyYXNoKSwgdGhlIHNjYWxlIHRpcHMgaW50byB3YXJuaW5nIHJlZCBhbmQgUmVhbG0gU3RhYmlsaXR5IGZhbGxzIScsXG4gICAgcmVhbFdvcmxkOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBFeHRyZW1lIHByaWNlIGNlaWxpbmdzIGh1cnQgZmFybWVycywgZXh0cmVtZSB0YXhlcyBzcGFyayBwcm90ZXN0cywgYW5kIGV4Y2Vzc2l2ZSBtaWxpdGFyeSBzcGVuZGluZyBzdHJhaW5zIHB1YmxpYyBmdW5kcy4nLFxuICB9LFxuICB7XG4gICAgZXllYnJvdzogJ1N0ZXAgMyBvZiA0IFx1MjAyMiBQbGFjaW5nIFdlaWdodHMnLFxuICAgIHRpdGxlOiAnV2VpZ2h0cyAmIENyb3NzLUJlYW0gUmlwcGxlcycsXG4gICAgYm9keTogJ0xvb2sgYXQgdGhlIEJyYXNzIFdlaWdodCBUcmF5IGF0IHRoZSBib3R0b20gb2YgeW91ciBkZXNrLiBEcmFnIGFueSB3ZWlnaHQgb250byBhIGJlYW1cdTIwMTlzICsgQm9vc3QgcGFuIChyaWdodCkgb3IgXHUyMjEyIEVhc2UgcGFuIChsZWZ0KVx1MjAxNG9yIHRhcCBhIHdlaWdodCB0byBzZWxlY3QgaXQsIHRoZW4gdGFwIGEgcGFuISBUYXAgYW55IHBsYWNlZCB3ZWlnaHQgb24gYSBwYW4gdG8gcmV0dXJuIGl0LicsXG4gICAgY2FsbG91dFRpdGxlOiAnRXZlcnl0aGluZyBJcyBDb25uZWN0ZWQnLFxuICAgIGNhbGxvdXRUZXh0OiAnTm90aWNlIHRoZSBicmFzcyByb2RzIGxpbmtpbmcgdGhlIGJlYW1zOiBhZGRpbmcgYSBDYXZhbHJ5IENyYXRlIGJvb3N0cyBDYXZhbHJ5IFN1cHBseSAoKzIwKSwgYnV0IHJpcHBsZXMgaW50byBUYXggKFx1MjIxMjgpIGFuZCBGb29kIChcdTIyMTI2KS4gV2F0Y2ggdGhlIGxpdmUgcHJldmlldyBudW1iZXJzIGJlZm9yZSB5b3UgZHJvcCEnLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogRWNvbm9taXN0cyBjYWxsIHRoZXNlIHRyYWRlLW9mZnMgXCJvcHBvcnR1bml0eSBjb3N0c1wiXHUyMDE0Y2hvb3Npbmcgb25lIHByaW9yaXR5IGFsd2F5cyBhZmZlY3RzIG90aGVycy4nLFxuICB9LFxuICB7XG4gICAgZXllYnJvdzogJ1N0ZXAgNCBvZiA0IFx1MjAyMiBTZWFzb25zICYgRGVjcmVlcycsXG4gICAgdGl0bGU6ICdFbmQgU2Vhc29uLCBFdmVudHMgJiBEZWNyZWVzJyxcbiAgICBib2R5OiAnT25jZSBhbGwgdGhyZWUgYmVhbXMgc2l0IHNhZmVseSBpbiB0aGUgZ3JlZW4gRXF1aWxpYnJpdW0gWm9uZSAoMzBcdTIwMTM3MCksIHByZXNzIEVuZCBTZWFzb24uIEVhY2ggbmV3IHNlYXNvbiBicmluZ3MgYSBGcm9udGllciBEaXNwYXRjaFx1MjAxNGxpa2UgYSBNb25zb29uIERyb3VnaHQsIEJ1bXBlciBIYXJ2ZXN0LCBvciBSYWlkZXIgSW5jdXJzaW9uLicsXG4gICAgY2FsbG91dFRpdGxlOiAnVG9vbHMgYXQgWW91ciBDb21tYW5kJyxcbiAgICBjYWxsb3V0VGV4dDogJ1VzZSBSb3lhbCBEZWNyZWVzICh0b3AgYmFyKSB0byBzcGVuZCBTaWx2ZXIgVGFua2FzIGR1cmluZyB0b3VnaCBjcmlzZXMsIGFuZCBvcGVuIHRoZSBHbG9zc2FyeSBhbnl0aW1lIHRvIHJldmlldyBoaXN0b3JpY2FsICYgZWNvbm9taWMgdGVybXMuJyxcbiAgICByZWFsV29ybGQ6ICdZb3UgYXJlIHJlYWR5ISBMZXRcdTIwMTlzIGJhbGFuY2UgU2Vhc29uIDEgYW5kIGVhcm4geW91ciBmaXJzdCBwcm9tb3Rpb24uJyxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIERFQ1JFRVMsXG4gIEVWRU5UUyxcbiAgR0xPU1NBUlksXG4gIElERUFMX1ZBTFVFLFxuICBQSUxMQVJfSU5GTyxcbiAgUkFOS1MsXG4gIFNBRkVfTUFYLFxuICBTQUZFX01JTixcbiAgU0VBU09OUyxcbiAgV0VJR0hUX0RFRlMsXG59IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQge1xuICBEZWNyZWVEZWYsXG4gIEV2ZW50RGVmLFxuICBHYW1lU2NyZWVuLFxuICBQYW5TaWRlLFxuICBQZXJzaXN0ZW50UmVjb3JkcyxcbiAgUGlsbGFyRGVsdGEsXG4gIFBpbGxhcklkLFxuICBQbGFjZWRXZWlnaHQsXG4gIFJhbmtEZWYsXG4gIFNlYXNvbk5hbWUsXG4gIFNlYXNvblJlc29sdXRpb24sXG4gIFdlaWdodFR5cGUsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9SRUNPUkRTOiBQZXJzaXN0ZW50UmVjb3JkcyA9IHtcbiAgaGlnaFNjb3JlOiAwLFxuICBiZXN0U2Vhc29uczogMCxcbiAgaGlnaGVzdFJhbms6ICdKdW5pb3IgQ2xlcmsnLFxuICB0dXRvcmlhbENvbXBsZXRlZDogZmFsc2UsXG59O1xuXG5leHBvcnQgY29uc3QgTUFYX1dFSUdIVFNfUEVSX1BBTiA9IDI7XG5cbmV4cG9ydCBjbGFzcyBHYW1lU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlciB7XG4gIHB1YmxpYyBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwdWJsaWMgc2Vhc29uTnVtYmVyID0gMTtcbiAgcHVibGljIHN0YWJpbGl0eSA9IDgwO1xuICBwdWJsaWMgdHJlYXN1cnkgPSA0MDtcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIGJhc2VQaWxsYXJzOiBSZWNvcmQ8UGlsbGFySWQsIG51bWJlcj4gPSB7IGZvb2Q6IDM4LCB0YXg6IDU0LCBjYXZhbHJ5OiAyNiB9O1xuICBwdWJsaWMgYWN0aXZlRXZlbnQ6IEV2ZW50RGVmIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBhY3RpdmVEZWNyZWVzOiBEZWNyZWVEZWZbXSA9IFtdO1xuICBwdWJsaWMgcGxhY2VkV2VpZ2h0czogUGxhY2VkV2VpZ2h0W10gPSBbXTtcbiAgcHVibGljIHNlbGVjdGVkV2VpZ2h0OiBXZWlnaHRUeXBlIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyByZWNvcmRzOiBQZXJzaXN0ZW50UmVjb3JkcyA9IHsgLi4uREVGQVVMVF9SRUNPUkRTIH07XG4gIHB1YmxpYyBzZWVuQ29uY2VwdHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHVibGljIHR1dG9yaWFsT3BlbiA9IGZhbHNlO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSB1aWRDb3VudGVyID0gMTtcbiAgcHJpdmF0ZSBybmdTZWVkID0gMTM2OTtcbiAgcHJpdmF0ZSBsYXN0RXZlbnRJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY29sbGFwc2VIaXN0b3J5OiBQaWxsYXJJZFtdID0gW107XG4gIHByaXZhdGUgZGVjcmVlc1VzZWRDb3VudCA9IDA7XG4gIHByaXZhdGUgdmljdG9yeUNlbGVicmF0ZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgaHlkcmF0ZVJlY29yZHMocmF3OiBQYXJ0aWFsPFBlcnNpc3RlbnRSZWNvcmRzPiB8IG51bGwgfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0JykgcmV0dXJuO1xuICAgIHRoaXMucmVjb3JkcyA9IHtcbiAgICAgIGhpZ2hTY29yZTogTnVtYmVyLmlzRmluaXRlKHJhdy5oaWdoU2NvcmUpID8gTnVtYmVyKHJhdy5oaWdoU2NvcmUpIDogMCxcbiAgICAgIGJlc3RTZWFzb25zOiBOdW1iZXIuaXNGaW5pdGUocmF3LmJlc3RTZWFzb25zKSA/IE51bWJlcihyYXcuYmVzdFNlYXNvbnMpIDogMCxcbiAgICAgIGhpZ2hlc3RSYW5rOiB0eXBlb2YgcmF3LmhpZ2hlc3RSYW5rID09PSAnc3RyaW5nJyAmJiByYXcuaGlnaGVzdFJhbmsgPyByYXcuaGlnaGVzdFJhbmsgOiAnSnVuaW9yIENsZXJrJyxcbiAgICAgIHR1dG9yaWFsQ29tcGxldGVkOiBCb29sZWFuKHJhdy50dXRvcmlhbENvbXBsZXRlZCksXG4gICAgfTtcbiAgICB0aGlzLmVtaXQoJ3JlY29yZHNDaGFuZ2VkJywgdGhpcy5yZWNvcmRzKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld1J1bihzaG93VHV0b3JpYWxJZkZpcnN0ID0gdHJ1ZSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc2Vhc29uTnVtYmVyID0gMTtcbiAgICB0aGlzLnN0YWJpbGl0eSA9IDgwO1xuICAgIHRoaXMudHJlYXN1cnkgPSA0MDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICAvLyBTZWFzb24gMSBzdGFydHMgd2l0aCBhbiBhcHByb2FjaGFibGUsIGltbWVkaWF0ZWx5IGNsZWFyIHB1enpsZTogQ2F2YWxyeSBpcyBsb3cgKDI2KSwgRm9vZCBzbGlnaHRseSB0aWdodCAoMzgpLCBUYXggc29saWQgKDU0KS5cbiAgICB0aGlzLmJhc2VQaWxsYXJzID0geyBmb29kOiAzOCwgdGF4OiA1NCwgY2F2YWxyeTogMjYgfTtcbiAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICB0aGlzLmFjdGl2ZURlY3JlZXMgPSBbXTtcbiAgICB0aGlzLnBsYWNlZFdlaWdodHMgPSBbXTtcbiAgICB0aGlzLnNlbGVjdGVkV2VpZ2h0ID0gbnVsbDtcbiAgICB0aGlzLmxhc3RFdmVudElkID0gbnVsbDtcbiAgICB0aGlzLmNvbGxhcHNlSGlzdG9yeSA9IFtdO1xuICAgIHRoaXMuZGVjcmVlc1VzZWRDb3VudCA9IDA7XG4gICAgdGhpcy52aWN0b3J5Q2VsZWJyYXRlZCA9IGZhbHNlO1xuICAgIHRoaXMucm5nU2VlZCA9IDEzNjkgKyAoRGF0ZS5ub3coKSAlIDk5Nyk7XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHRoaXMuZW1pdCgncnVuU3RhcnRlZCcsIHsgc2hvd1R1dG9yaWFsOiBzaG93VHV0b3JpYWxJZkZpcnN0ICYmICF0aGlzLnJlY29yZHMudHV0b3JpYWxDb21wbGV0ZWQgfSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0IHllYXIoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gTWF0aC5mbG9vcigodGhpcy5zZWFzb25OdW1iZXIgLSAxKSAvIDQpICsgMTtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgc2Vhc29uTmFtZSgpOiBTZWFzb25OYW1lIHtcbiAgICByZXR1cm4gU0VBU09OU1sodGhpcy5zZWFzb25OdW1iZXIgLSAxKSAlIDRdO1xuICB9XG5cbiAgcHVibGljIGdldCBjdXJyZW50UmFuaygpOiBSYW5rRGVmIHtcbiAgICBsZXQgYmVzdCA9IFJBTktTWzBdO1xuICAgIGZvciAoY29uc3QgciBvZiBSQU5LUykge1xuICAgICAgaWYgKHRoaXMuc2Vhc29uTnVtYmVyID49IHIubWluU2Vhc29uKSBiZXN0ID0gcjtcbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwdWJsaWMgZ2V0VW5sb2NrZWRXZWlnaHRzKCk6IFdlaWdodFR5cGVbXSB7XG4gICAgY29uc3QgdHlwZXM6IFdlaWdodFR5cGVbXSA9IFsnZ3JhaW4nLCAndGF4JywgJ2NhdmFscnknLCAndHJhZGUnLCAnZ3JhbmFyeSddO1xuICAgIHJldHVybiB0eXBlcy5maWx0ZXIoKHQpID0+IHRoaXMuc2Vhc29uTnVtYmVyID49IFdFSUdIVF9ERUZTW3RdLnVubG9ja1NlYXNvbik7XG4gIH1cblxuICBwdWJsaWMgZ2V0VW5sb2NrZWREZWNyZWVzKCk6IERlY3JlZURlZltdIHtcbiAgICByZXR1cm4gREVDUkVFUy5maWx0ZXIoKGQpID0+IHRoaXMuc2Vhc29uTnVtYmVyID49IGQudW5sb2NrU2Vhc29uKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRBdmFpbGFibGVXZWlnaHRDb3VudCh0eXBlOiBXZWlnaHRUeXBlKTogbnVtYmVyIHtcbiAgICBjb25zdCBkZWYgPSBXRUlHSFRfREVGU1t0eXBlXTtcbiAgICBpZiAodGhpcy5zZWFzb25OdW1iZXIgPCBkZWYudW5sb2NrU2Vhc29uKSByZXR1cm4gMDtcbiAgICBjb25zdCB1c2VkID0gdGhpcy5wbGFjZWRXZWlnaHRzLmZpbHRlcigodykgPT4gdy50eXBlID09PSB0eXBlKS5sZW5ndGg7XG4gICAgcmV0dXJuIE1hdGgubWF4KDAsIGRlZi5iYXNlQ291bnQgLSB1c2VkKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQbGFjZW1lbnREZWx0YSh0eXBlOiBXZWlnaHRUeXBlLCBwaWxsYXI6IFBpbGxhcklkLCBzaWRlOiBQYW5TaWRlKTogUGlsbGFyRGVsdGEge1xuICAgIGNvbnN0IGRlZiA9IFdFSUdIVF9ERUZTW3R5cGVdO1xuICAgIGNvbnN0IGJhc2UgPSBzaWRlID09PSAncmlnaHQnID8geyAuLi5kZWYuYm9vc3RFZmZlY3QgfSA6IHsgLi4uZGVmLmVhc2VFZmZlY3QgfTtcbiAgICAvLyBBZGQgZGlyZWN0aW9uYWwgcGFuIHJlc29uYW5jZSBzbyBjaG9vc2luZyBXSElDSCBiZWFtIHBhbiB0byBsb2FkIG1hdHRlcnMgbWVjaGFuaWNhbGx5XG4gICAgY29uc3QgcmVzb25hbmNlID0gc2lkZSA9PT0gJ3JpZ2h0JyA/IDQgOiAtNDtcbiAgICBiYXNlW3BpbGxhcl0gKz0gcmVzb25hbmNlO1xuICAgIHJldHVybiBiYXNlO1xuICB9XG5cbiAgcHVibGljIGdldEVmZmVjdGl2ZVBpbGxhcnMoZXh0cmFEZWx0YT86IFBpbGxhckRlbHRhKTogUmVjb3JkPFBpbGxhcklkLCBudW1iZXI+IHtcbiAgICBjb25zdCB2YWxzOiBSZWNvcmQ8UGlsbGFySWQsIG51bWJlcj4gPSB7XG4gICAgICBmb29kOiB0aGlzLmJhc2VQaWxsYXJzLmZvb2QsXG4gICAgICB0YXg6IHRoaXMuYmFzZVBpbGxhcnMudGF4LFxuICAgICAgY2F2YWxyeTogdGhpcy5iYXNlUGlsbGFycy5jYXZhbHJ5LFxuICAgIH07XG5cbiAgICBpZiAodGhpcy5hY3RpdmVFdmVudCkge1xuICAgICAgdmFscy5mb29kICs9IHRoaXMuYWN0aXZlRXZlbnQuZWZmZWN0cy5mb29kO1xuICAgICAgdmFscy50YXggKz0gdGhpcy5hY3RpdmVFdmVudC5lZmZlY3RzLnRheDtcbiAgICAgIHZhbHMuY2F2YWxyeSArPSB0aGlzLmFjdGl2ZUV2ZW50LmVmZmVjdHMuY2F2YWxyeTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGRlYyBvZiB0aGlzLmFjdGl2ZURlY3JlZXMpIHtcbiAgICAgIHZhbHMuZm9vZCArPSBkZWMuZWZmZWN0cy5mb29kO1xuICAgICAgdmFscy50YXggKz0gZGVjLmVmZmVjdHMudGF4O1xuICAgICAgdmFscy5jYXZhbHJ5ICs9IGRlYy5lZmZlY3RzLmNhdmFscnk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCB3IG9mIHRoaXMucGxhY2VkV2VpZ2h0cykge1xuICAgICAgY29uc3QgZCA9IHRoaXMuZ2V0UGxhY2VtZW50RGVsdGEody50eXBlLCB3LnBpbGxhciwgdy5zaWRlKTtcbiAgICAgIHZhbHMuZm9vZCArPSBkLmZvb2Q7XG4gICAgICB2YWxzLnRheCArPSBkLnRheDtcbiAgICAgIHZhbHMuY2F2YWxyeSArPSBkLmNhdmFscnk7XG4gICAgfVxuXG4gICAgaWYgKGV4dHJhRGVsdGEpIHtcbiAgICAgIHZhbHMuZm9vZCArPSBleHRyYURlbHRhLmZvb2Q7XG4gICAgICB2YWxzLnRheCArPSBleHRyYURlbHRhLnRheDtcbiAgICAgIHZhbHMuY2F2YWxyeSArPSBleHRyYURlbHRhLmNhdmFscnk7XG4gICAgfVxuXG4gICAgdmFscy5mb29kID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKHZhbHMuZm9vZCkpKTtcbiAgICB2YWxzLnRheCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCh2YWxzLnRheCkpKTtcbiAgICB2YWxzLmNhdmFscnkgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQodmFscy5jYXZhbHJ5KSkpO1xuICAgIHJldHVybiB2YWxzO1xuICB9XG5cbiAgcHVibGljIGlzUGlsbGFyQmFsYW5jZWQodmFsOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdmFsID49IFNBRkVfTUlOICYmIHZhbCA8PSBTQUZFX01BWDtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RXZWlnaHQodHlwZTogV2VpZ2h0VHlwZSB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAodHlwZSAhPT0gbnVsbCAmJiB0aGlzLmdldEF2YWlsYWJsZVdlaWdodENvdW50KHR5cGUpIDw9IDApIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRXZWlnaHQgPSBudWxsO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNlbGVjdGVkV2VpZ2h0ID0gdHlwZTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzZWxlY3Rpb25DaGFuZ2VkJywgdGhpcy5zZWxlY3RlZFdlaWdodCk7XG4gIH1cblxuICBwdWJsaWMgcGxhY2VXZWlnaHQodHlwZTogV2VpZ2h0VHlwZSwgcGlsbGFyOiBQaWxsYXJJZCwgc2lkZTogUGFuU2lkZSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuZ2V0QXZhaWxhYmxlV2VpZ2h0Q291bnQodHlwZSkgPD0gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG9uUGFuID0gdGhpcy5wbGFjZWRXZWlnaHRzLmZpbHRlcigodykgPT4gdy5waWxsYXIgPT09IHBpbGxhciAmJiB3LnNpZGUgPT09IHNpZGUpO1xuICAgIGlmIChvblBhbi5sZW5ndGggPj0gTUFYX1dFSUdIVFNfUEVSX1BBTikgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgcGxhY2VkOiBQbGFjZWRXZWlnaHQgPSB7XG4gICAgICB1aWQ6IGB3XyR7dGhpcy51aWRDb3VudGVyKyt9YCxcbiAgICAgIHR5cGUsXG4gICAgICBwaWxsYXIsXG4gICAgICBzaWRlLFxuICAgIH07XG4gICAgdGhpcy5wbGFjZWRXZWlnaHRzLnB1c2gocGxhY2VkKTtcbiAgICBpZiAodGhpcy5nZXRBdmFpbGFibGVXZWlnaHRDb3VudCh0eXBlKSA8PSAwICYmIHRoaXMuc2VsZWN0ZWRXZWlnaHQgPT09IHR5cGUpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRXZWlnaHQgPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3dlaWdodFBsYWNlZCcsIHBsYWNlZCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZW1vdmVXZWlnaHQodWlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGlkeCA9IHRoaXMucGxhY2VkV2VpZ2h0cy5maW5kSW5kZXgoKHcpID0+IHcudWlkID09PSB1aWQpO1xuICAgIGlmIChpZHggPT09IC0xKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgW3JlbW92ZWRdID0gdGhpcy5wbGFjZWRXZWlnaHRzLnNwbGljZShpZHgsIDEpO1xuICAgIHRoaXMuZW1pdCgnd2VpZ2h0UmVtb3ZlZCcsIHJlbW92ZWQpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgY2xlYXJQbGFjZWRXZWlnaHRzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGxhY2VkV2VpZ2h0cy5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICB0aGlzLnBsYWNlZFdlaWdodHMgPSBbXTtcbiAgICB0aGlzLnNlbGVjdGVkV2VpZ2h0ID0gbnVsbDtcbiAgICB0aGlzLmVtaXQoJ3dlaWdodHNDbGVhcmVkJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBjYW5DYXN0RGVjcmVlKGRlY3JlZUlkOiBzdHJpbmcpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgY29uc3QgZGVmID0gREVDUkVFUy5maW5kKChkKSA9PiBkLmlkID09PSBkZWNyZWVJZCk7XG4gICAgaWYgKCFkZWYpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnVW5rbm93biBkZWNyZWUnIH07XG4gICAgaWYgKHRoaXMuc2Vhc29uTnVtYmVyIDwgZGVmLnVubG9ja1NlYXNvbikgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246IGBVbmxvY2tzIFNlYXNvbiAke2RlZi51bmxvY2tTZWFzb259YCB9O1xuICAgIGlmICh0aGlzLmFjdGl2ZURlY3JlZXMuc29tZSgoZCkgPT4gZC5pZCA9PT0gZGVjcmVlSWQpKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0FjdGl2ZSB0aGlzIHNlYXNvbicgfTtcbiAgICBpZiAodGhpcy50cmVhc3VyeSA8IGRlZi5jb3N0KSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogYE5lZWRzICR7ZGVmLmNvc3R9IFRhbmthc2AgfTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICB9XG5cbiAgcHVibGljIGNhc3REZWNyZWUoZGVjcmVlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY2hlY2sgPSB0aGlzLmNhbkNhc3REZWNyZWUoZGVjcmVlSWQpO1xuICAgIGlmICghY2hlY2sub2spIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBkZWYgPSBERUNSRUVTLmZpbmQoKGQpID0+IGQuaWQgPT09IGRlY3JlZUlkKSE7XG4gICAgdGhpcy50cmVhc3VyeSAtPSBkZWYuY29zdDtcbiAgICB0aGlzLmFjdGl2ZURlY3JlZXMucHVzaChkZWYpO1xuICAgIHRoaXMuZGVjcmVlc1VzZWRDb3VudCArPSAxO1xuICAgIGlmIChkZWYuc3RhYmlsaXR5Qm9udXMpIHtcbiAgICAgIHRoaXMuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YWJpbGl0eSArIGRlZi5zdGFiaWxpdHlCb251cyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnZGVjcmVlQ2FzdCcsIGRlZik7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBtYXJrQ29uY2VwdFNlZW4oY29uY2VwdElkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zZWVuQ29uY2VwdHMuaGFzKGNvbmNlcHRJZCkpIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLnNlZW5Db25jZXB0cy5hZGQoY29uY2VwdElkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRHbG9zc2FyeUVudHJ5KGlkOiBzdHJpbmcpIHtcbiAgICByZXR1cm4gR0xPU1NBUlkuZmluZCgoZykgPT4gZy5pZCA9PT0gaWQpID8/IG51bGw7XG4gIH1cblxuICBwdWJsaWMgZW5kU2Vhc29uKCk6IFNlYXNvblJlc29sdXRpb24gfCBudWxsIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIG51bGw7XG5cbiAgICBjb25zdCBwaWxsYXJzID0gdGhpcy5nZXRFZmZlY3RpdmVQaWxsYXJzKCk7XG4gICAgY29uc3QgaWRzOiBQaWxsYXJJZFtdID0gWydmb29kJywgJ3RheCcsICdjYXZhbHJ5J107XG4gICAgbGV0IGJhbGFuY2VkQ291bnQgPSAwO1xuICAgIGxldCBzdGFiaWxpdHlEZWx0YSA9IDA7XG4gICAgbGV0IHNjb3JlRGVsdGEgPSAwO1xuICAgIGNvbnN0IGNvbGxhcHNlZFBpbGxhcnM6IFBpbGxhcklkW10gPSBbXTtcblxuICAgIGZvciAoY29uc3QgaWQgb2YgaWRzKSB7XG4gICAgICBjb25zdCB2ID0gcGlsbGFyc1tpZF07XG4gICAgICBpZiAodiA+PSBTQUZFX01JTiAmJiB2IDw9IFNBRkVfTUFYKSB7XG4gICAgICAgIGJhbGFuY2VkQ291bnQgKz0gMTtcbiAgICAgICAgc3RhYmlsaXR5RGVsdGEgKz0gNDtcbiAgICAgICAgc2NvcmVEZWx0YSArPSAxMDA7XG4gICAgICAgIGlmICh2ID49IDQyICYmIHYgPD0gNTgpIHtcbiAgICAgICAgICBzY29yZURlbHRhICs9IDM1OyAvLyBTd2VldCBzcG90IGJvbnVzXG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGRpc3QgPSB2IDwgU0FGRV9NSU4gPyBTQUZFX01JTiAtIHYgOiB2IC0gU0FGRV9NQVg7XG4gICAgICAgIGlmICh2IDw9IDAgfHwgdiA+PSAxMDApIHtcbiAgICAgICAgICBjb2xsYXBzZWRQaWxsYXJzLnB1c2goaWQpO1xuICAgICAgICAgIHRoaXMuY29sbGFwc2VIaXN0b3J5LnB1c2goaWQpO1xuICAgICAgICAgIHN0YWJpbGl0eURlbHRhIC09IDMyO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHN0YWJpbGl0eURlbHRhIC09IE1hdGgucm91bmQoOSArIGRpc3QgKiAwLjQ1KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChiYWxhbmNlZENvdW50ID09PSAzKSB7XG4gICAgICBzY29yZURlbHRhICs9IDc1OyAvLyBGdWxsIGVxdWlsaWJyaXVtIGJvbnVzXG4gICAgfVxuXG4gICAgY29uc3QgdHJlYXN1cnlEZWx0YSA9IHRoaXMuaXNQaWxsYXJCYWxhbmNlZChwaWxsYXJzLnRheCkgPyAxOCA6IHBpbGxhcnMudGF4IDwgU0FGRV9NSU4gPyA2IDogMTA7XG5cbiAgICB0aGlzLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy5zdGFiaWxpdHkgKyBzdGFiaWxpdHlEZWx0YSkpO1xuICAgIHRoaXMudHJlYXN1cnkgPSBNYXRoLm1heCgwLCB0aGlzLnRyZWFzdXJ5ICsgdHJlYXN1cnlEZWx0YSk7XG4gICAgdGhpcy5zY29yZSArPSBzY29yZURlbHRhO1xuXG4gICAgY29uc3QgcHJldlJhbmsgPSB0aGlzLmN1cnJlbnRSYW5rO1xuICAgIGNvbnN0IGNvbXBsZXRlZFNlYXNvbiA9IHRoaXMuc2Vhc29uTnVtYmVyO1xuICAgIGNvbnN0IGNvbXBsZXRlZFllYXIgPSB0aGlzLnllYXI7XG4gICAgY29uc3QgY29tcGxldGVkU2Vhc29uTmFtZSA9IHRoaXMuc2Vhc29uTmFtZTtcblxuICAgIC8vIENoZWNrIGNvbGxhcHNlIC8gZ2FtZSBvdmVyXG4gICAgbGV0IGdhbWVPdmVyID0gZmFsc2U7XG4gICAgbGV0IGNvbGxhcHNlUmVhc29uOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgaWYgKHRoaXMuc3RhYmlsaXR5IDw9IDApIHtcbiAgICAgIGdhbWVPdmVyID0gdHJ1ZTtcbiAgICAgIGNvbGxhcHNlUmVhc29uID1cbiAgICAgICAgY29sbGFwc2VkUGlsbGFycy5sZW5ndGggPiAwXG4gICAgICAgICAgPyBgJHtQSUxMQVJfSU5GT1tjb2xsYXBzZWRQaWxsYXJzWzBdXS5sYWJlbH0gY29sbGFwc2VkIGNvbXBsZXRlbHksIG92ZXJ3aGVsbWluZyBSZWFsbSBTdGFiaWxpdHkuYFxuICAgICAgICAgIDogJ1JlcGVhdGVkIGltYmFsYW5jZXMgYWNyb3NzIHRoZSB0aHJlZSBlY29ub21pYyBiZWFtcyBleGhhdXN0ZWQgUmVhbG0gU3RhYmlsaXR5Lic7XG4gICAgfSBlbHNlIGlmIChjb2xsYXBzZWRQaWxsYXJzLmxlbmd0aCA+PSAyKSB7XG4gICAgICBnYW1lT3ZlciA9IHRydWU7XG4gICAgICBjb2xsYXBzZVJlYXNvbiA9IGBUd28gcGlsbGFycyAoJHtjb2xsYXBzZWRQaWxsYXJzLm1hcCgocCkgPT4gUElMTEFSX0lORk9bcF0uc2hvcnRMYWJlbCkuam9pbignICYgJyl9KSBjb2xsYXBzZWQgc2ltdWx0YW5lb3VzbHkuYDtcbiAgICB9XG5cbiAgICBsZXQgcHJvbW90ZWRUbzogUmFua0RlZiB8IHVuZGVmaW5lZDtcbiAgICBsZXQgbmV3RXZlbnQ6IEV2ZW50RGVmIHwgdW5kZWZpbmVkO1xuICAgIGxldCB2aWN0b3J5TWlsZXN0b25lID0gZmFsc2U7XG5cbiAgICBpZiAoIWdhbWVPdmVyKSB7XG4gICAgICB0aGlzLnNlYXNvbk51bWJlciArPSAxO1xuICAgICAgY29uc3QgbmV4dFJhbmsgPSB0aGlzLmN1cnJlbnRSYW5rO1xuICAgICAgaWYgKG5leHRSYW5rLnRpdGxlICE9PSBwcmV2UmFuay50aXRsZSkge1xuICAgICAgICBwcm9tb3RlZFRvID0gbmV4dFJhbms7XG4gICAgICAgIHRoaXMudHJlYXN1cnkgKz0gbmV4dFJhbmsudHJlYXN1cnlCb251cztcbiAgICAgICAgdGhpcy5zY29yZSArPSAyNTA7XG4gICAgICAgIGlmIChuZXh0UmFuay5taW5TZWFzb24gPj0gMTIgJiYgIXRoaXMudmljdG9yeUNlbGVicmF0ZWQpIHtcbiAgICAgICAgICB2aWN0b3J5TWlsZXN0b25lID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLnZpY3RvcnlDZWxlYnJhdGVkID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBDYXJyeSA1NSUgb2YgY3VycmVudCBiYWxhbmNlICsgNDUlIGRyaWZ0IHRvd2FyZCA1MCBmb3IgcmVhbGlzdGljIHNlYXNvbmFsIGNvbnRpbnVpdHlcbiAgICAgIHRoaXMuYmFzZVBpbGxhcnMgPSB7XG4gICAgICAgIGZvb2Q6IE1hdGgucm91bmQocGlsbGFycy5mb29kICogMC41NSArIElERUFMX1ZBTFVFICogMC40NSksXG4gICAgICAgIHRheDogTWF0aC5yb3VuZChwaWxsYXJzLnRheCAqIDAuNTUgKyBJREVBTF9WQUxVRSAqIDAuNDUpLFxuICAgICAgICBjYXZhbHJ5OiBNYXRoLnJvdW5kKHBpbGxhcnMuY2F2YWxyeSAqIDAuNTUgKyBJREVBTF9WQUxVRSAqIDAuNDUpLFxuICAgICAgfTtcbiAgICAgIHRoaXMucGxhY2VkV2VpZ2h0cyA9IFtdO1xuICAgICAgdGhpcy5hY3RpdmVEZWNyZWVzID0gW107XG4gICAgICB0aGlzLnNlbGVjdGVkV2VpZ2h0ID0gbnVsbDtcblxuICAgICAgLy8gUGljayBuZXh0IGR5bmFtaWMgZnJvbnRpZXIgZXZlbnRcbiAgICAgIG5ld0V2ZW50ID0gdGhpcy5waWNrTmV4dEV2ZW50KCk7XG4gICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gbmV3RXZlbnQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgcGVyc2lzdGVudCByZWNvcmRzXG4gICAgbGV0IHJlY29yZHNVcGRhdGVkID0gZmFsc2U7XG4gICAgaWYgKHRoaXMuc2NvcmUgPiB0aGlzLnJlY29yZHMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLnJlY29yZHMuaGlnaFNjb3JlID0gdGhpcy5zY29yZTtcbiAgICAgIHJlY29yZHNVcGRhdGVkID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKGNvbXBsZXRlZFNlYXNvbiA+IHRoaXMucmVjb3Jkcy5iZXN0U2Vhc29ucykge1xuICAgICAgdGhpcy5yZWNvcmRzLmJlc3RTZWFzb25zID0gY29tcGxldGVkU2Vhc29uO1xuICAgICAgcmVjb3Jkc1VwZGF0ZWQgPSB0cnVlO1xuICAgIH1cbiAgICBjb25zdCByYW5rT3JkZXIgPSBSQU5LUy5tYXAoKHIpID0+IHIudGl0bGUpO1xuICAgIGlmIChyYW5rT3JkZXIuaW5kZXhPZih0aGlzLmN1cnJlbnRSYW5rLnRpdGxlKSA+IHJhbmtPcmRlci5pbmRleE9mKHRoaXMucmVjb3Jkcy5oaWdoZXN0UmFuaykpIHtcbiAgICAgIHRoaXMucmVjb3Jkcy5oaWdoZXN0UmFuayA9IHRoaXMuY3VycmVudFJhbmsudGl0bGU7XG4gICAgICByZWNvcmRzVXBkYXRlZCA9IHRydWU7XG4gICAgfVxuICAgIGlmIChyZWNvcmRzVXBkYXRlZCkge1xuICAgICAgdGhpcy5lbWl0KCdyZWNvcmRzQ2hhbmdlZCcsIHRoaXMucmVjb3Jkcyk7XG4gICAgfVxuXG4gICAgY29uc3QgbGVzc29uTm90ZSA9IHRoaXMuYnVpbGRMZXNzb25Ob3RlKHBpbGxhcnMsIGJhbGFuY2VkQ291bnQpO1xuICAgIGNvbnN0IHJlc29sdXRpb246IFNlYXNvblJlc29sdXRpb24gPSB7XG4gICAgICBzZWFzb25OdW1iZXI6IGNvbXBsZXRlZFNlYXNvbixcbiAgICAgIHllYXI6IGNvbXBsZXRlZFllYXIsXG4gICAgICBzZWFzb25OYW1lOiBjb21wbGV0ZWRTZWFzb25OYW1lLFxuICAgICAgcGlsbGFyVmFsdWVzOiBwaWxsYXJzLFxuICAgICAgYmFsYW5jZWRDb3VudCxcbiAgICAgIGNvbGxhcHNlZFBpbGxhcnMsXG4gICAgICBzdGFiaWxpdHlEZWx0YSxcbiAgICAgIHRyZWFzdXJ5RGVsdGEsXG4gICAgICBzY29yZURlbHRhLFxuICAgICAgcHJvbW90ZWRUbyxcbiAgICAgIG5ld0V2ZW50LFxuICAgICAgbGVzc29uTm90ZSxcbiAgICAgIGdhbWVPdmVyLFxuICAgICAgdmljdG9yeU1pbGVzdG9uZSxcbiAgICAgIGNvbGxhcHNlUmVhc29uLFxuICAgIH07XG5cbiAgICB0aGlzLmVtaXQoJ3NlYXNvblJlc29sdmVkJywgcmVzb2x1dGlvbik7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gcmVzb2x1dGlvbjtcbiAgfVxuXG4gIHB1YmxpYyBnZXRFbmRPZlJ1blRha2Vhd2F5cygpOiBzdHJpbmdbXSB7XG4gICAgY29uc3Qgbm90ZXM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKHRoaXMuY29sbGFwc2VIaXN0b3J5LmluY2x1ZGVzKCdmb29kJykpIHtcbiAgICAgIG5vdGVzLnB1c2goJ1VyYmFuIEZvb2QgJiBQcmljZSBDb250cm9sczogS2VlcGluZyBzdGFwbGUgZm9vZCBwcmljZXMgd2l0aGluIGEgZmFpciBiYW5kIHByb3RlY3RzIGNpdHkgZmFtaWxpZXMgd2l0aG91dCBiYW5rcnVwdGluZyBmYXJtZXJzLicpO1xuICAgIH1cbiAgICBpZiAodGhpcy5jb2xsYXBzZUhpc3RvcnkuaW5jbHVkZXMoJ3RheCcpKSB7XG4gICAgICBub3Rlcy5wdXNoKCdJcXRhIFRheGF0aW9uOiBQdWJsaWMgcmV2ZW51ZSBtdXN0IGJlIHN0ZWFkeSBlbm91Z2ggdG8gZnVuZCBzZXJ2aWNlcywgeWV0IGZhaXIgZW5vdWdoIHRoYXQgdGF4cGF5ZXJzIGFuZCBsb2NhbCBsZWFkZXJzIGNvb3BlcmF0ZS4nKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuY29sbGFwc2VIaXN0b3J5LmluY2x1ZGVzKCdjYXZhbHJ5JykpIHtcbiAgICAgIG5vdGVzLnB1c2goJ0Zyb250aWVyIExvZ2lzdGljczogRGVmZW5zZSBzcGVuZGluZyBjYXJyaWVzIGFuIG9wcG9ydHVuaXR5IGNvc3RcdTIwMTRldmVyeSBjcmF0ZSBzZW50IHRvIHRoZSBib3JkZXIgZHJhd3MgZ3JhaW4gYW5kIHNpbHZlciBmcm9tIGNpdGllcy4nKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuZGVjcmVlc1VzZWRDb3VudCA+IDApIHtcbiAgICAgIG5vdGVzLnB1c2goYEVtZXJnZW5jeSBQb2xpY3kgVG9vbHM6IFlvdSBpc3N1ZWQgJHt0aGlzLmRlY3JlZXNVc2VkQ291bnR9IFJveWFsIERlY3JlZSR7dGhpcy5kZWNyZWVzVXNlZENvdW50ID4gMSA/ICdzJyA6ICcnfSwgc2hvd2luZyBob3cgcmVzZXJ2ZXMgYW5kIGF1ZGl0cyBjdXNoaW9uIHN1ZGRlbiBzaG9ja3MuYCk7XG4gICAgfVxuICAgIGlmIChub3Rlcy5sZW5ndGggPCAzKSB7XG4gICAgICBub3Rlcy5wdXNoKCdJbnRlcmNvbm5lY3RlZCBTeXN0ZW1zOiBJbiBib3RoIG1lZGlldmFsIHN1bHRhbmF0ZXMgYW5kIG1vZGVybiBidWRnZXRzLCBjaGFuZ2luZyBvbmUgcGlsbGFyIGFsd2F5cyByaXBwbGVzIGludG8gdGhlIG90aGVycy4nKTtcbiAgICB9XG4gICAgaWYgKG5vdGVzLmxlbmd0aCA8IDMpIHtcbiAgICAgIG5vdGVzLnB1c2goJ0VxdWlsaWJyaXVtIFRoaW5raW5nOiBTdXN0YWluYWJsZSBiYWxhbmNlICgzMFx1MjAxMzcwKSBiZWF0cyBleHRyZW1lc1x1MjAxNG5laXRoZXIgc2hvcnRhZ2VzIG5vciBvdmVyZXh0ZW5zaW9uIGNhbiBsYXN0IGZvciBsb25nLicpO1xuICAgIH1cbiAgICByZXR1cm4gbm90ZXMuc2xpY2UoMCwgMyk7XG4gIH1cblxuICBwcml2YXRlIG5leHRSYW5kKCk6IG51bWJlciB7XG4gICAgdGhpcy5ybmdTZWVkID0gKHRoaXMucm5nU2VlZCAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ybmdTZWVkIC8gNDI5NDk2NzI5NjtcbiAgfVxuXG4gIHByaXZhdGUgcGlja05leHRFdmVudCgpOiBFdmVudERlZiB7XG4gICAgY29uc3QgZWxpZ2libGUgPSBFVkVOVFMuZmlsdGVyKFxuICAgICAgKGUpID0+IChlLm1pblNlYXNvbiA/PyAxKSA8PSB0aGlzLnNlYXNvbk51bWJlciAmJiBlLmlkICE9PSB0aGlzLmxhc3RFdmVudElkXG4gICAgKTtcbiAgICBjb25zdCBwb29sID0gZWxpZ2libGUubGVuZ3RoID4gMCA/IGVsaWdpYmxlIDogRVZFTlRTO1xuICAgIGNvbnN0IGlkeCA9IE1hdGguZmxvb3IodGhpcy5uZXh0UmFuZCgpICogcG9vbC5sZW5ndGgpO1xuICAgIGNvbnN0IGNob3NlbiA9IHBvb2xbaWR4XTtcbiAgICB0aGlzLmxhc3RFdmVudElkID0gY2hvc2VuLmlkO1xuICAgIHJldHVybiBjaG9zZW47XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkTGVzc29uTm90ZShwaWxsYXJzOiBSZWNvcmQ8UGlsbGFySWQsIG51bWJlcj4sIGJhbGFuY2VkQ291bnQ6IG51bWJlcik6IHN0cmluZyB7XG4gICAgaWYgKGJhbGFuY2VkQ291bnQgPT09IDMpIHtcbiAgICAgIHJldHVybiAnRnVsbCBFcXVpbGlicml1bSEgQWxsIHRocmVlIGJlYW1zIHN0YXllZCBpbiB0aGUgMzBcdTIwMTM3MCB6b25lXHUyMDE0Y2l0aWVzIGFyZSBmZWQsIGlxdGEgdGF4ZXMgZmxvdyBzbW9vdGhseSwgYW5kIEluZHVzIGdhcnJpc29ucyBzdGFuZCByZWFkeS4nO1xuICAgIH1cbiAgICBpZiAocGlsbGFycy5mb29kIDwgU0FGRV9NSU4pIHtcbiAgICAgIHJldHVybiAnQ2l0eSBncmFpbiBwcmljZXMgY2xpbWJlZCB0b28gaGlnaC4gUmVsZWFzaW5nIEdyYWluIFNhY2tzIG9yIGlzc3VpbmcgYSBGaXhlZCBHcmFpbiBDZWlsaW5nIGhlbHBzIHJlc3RvcmUgYWZmb3JkYWJpbGl0eS4nO1xuICAgIH1cbiAgICBpZiAocGlsbGFycy5mb29kID4gU0FGRV9NQVgpIHtcbiAgICAgIHJldHVybiAnR3JhaW4gcHJpY2VzIGRyb3BwZWQgdG9vIGxvdyBmb3IgZmFybWVycyB0byBwcm9maXQuIEVhc2luZyBwcmljZSBjb250cm9scyAoXHUyMjEyIEVhc2UgcGFuKSBrZWVwcyBoYXJ2ZXN0cyBzdXN0YWluYWJsZS4nO1xuICAgIH1cbiAgICBpZiAocGlsbGFycy50YXggPCBTQUZFX01JTikge1xuICAgICAgcmV0dXJuICdQcm92aW5jaWFsIHRheCByZXZlbnVlIGZlbGwgc2hvcnQuIFBsYWNpbmcgYSBTaWx2ZXIgVGFua2EgU2VhbCBvciBydW5uaW5nIGFuIElxdGEgVGF4IEF1ZGl0IHJlYnVpbGRzIHRoZSB0cmVhc3VyeS4nO1xuICAgIH1cbiAgICBpZiAocGlsbGFycy50YXggPiBTQUZFX01BWCkge1xuICAgICAgcmV0dXJuICdIZWF2eSB0YXggcHJlc3N1cmUgc3RpcnJlZCBwcm92aW5jaWFsIGRpc2NvbnRlbnQuIEVhc2luZyB0YXggd2VpZ2h0cyBwcmV2ZW50cyBub2JsZSByZWJlbGxpb24uJztcbiAgICB9XG4gICAgaWYgKHBpbGxhcnMuY2F2YWxyeSA8IFNBRkVfTUlOKSB7XG4gICAgICByZXR1cm4gJ0Zyb250aWVyIGdhcnJpc29ucyByYW4gbG93IG9uIGhvcnNlcyBhbmQgZm9kZGVyLiBCb2xzdGVyaW5nIENhdmFscnkgU3VwcGx5IGtlZXBzIHRyYWRlIHJvdXRlcyBzYWZlLic7XG4gICAgfVxuICAgIHJldHVybiAnT3Zlci1mdW5kaW5nIGZyb250aWVyIGdhcnJpc29ucyBzdHJhaW5lZCB0aGUgaW50ZXJpb3IgZWNvbm9teS4gQmFsYW5jZSBkZWZlbnNlIHdpdGggZm9vZCBhbmQgdGF4IGhlYWx0aC4nO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBzaW0gPSBuZXcgR2FtZVNpbXVsYXRpb24oKTtcbiIsICJpbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IERFQ1JFRVMsIEdMT1NTQVJZLCBQSUxMQVJfSU5GTywgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgc2ltIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IERlY3JlZURlZiwgRXZlbnREZWYsIEdsb3NzYXJ5RW50cnksIFNlYXNvblJlc29sdXRpb24gfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEdhbWVVSSB7XG4gIHByaXZhdGUgdGl0bGVTY3JlZW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtc2NyZWVuJykhO1xuICBwcml2YXRlIHRpdGxlUmVjb3JkcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1yZWNvcmRzJykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdWlSb290ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLXJvb3QnKSE7XG4gIHByaXZhdGUgaHVkU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZWFzb24nKSE7XG4gIHByaXZhdGUgaHVkUmFuayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcmFuaycpITtcbiAgcHJpdmF0ZSBodWRTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXN0YWJpbGl0eScpITtcbiAgcHJpdmF0ZSBodWRTdGFiaWxpdHlGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdGFiaWxpdHktZmlsbCcpITtcbiAgcHJpdmF0ZSBodWRUcmVhc3VyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdHJlYXN1cnknKSE7XG4gIHByaXZhdGUgaHVkU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuICBwcml2YXRlIGRlY3JlZUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlY3JlZS1iYWRnZScpITtcblxuICBwcml2YXRlIGJ0bkRlY3JlZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRlY3JlZXMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5HbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVzZXRXZWlnaHRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXNldC13ZWlnaHRzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuRW5kU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmQtc2Vhc29uJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgaGVscGVySGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoZWxwZXItaGludCcpITtcblxuICBwcml2YXRlIGV2ZW50U3RyaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtc3RyaXAnKSE7XG4gIHByaXZhdGUgZXZTdHJpcFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldi1zdHJpcC10YWcnKSE7XG4gIHByaXZhdGUgZXZTdHJpcFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2LXN0cmlwLXRpdGxlJykhO1xuICBwcml2YXRlIGV2U3RyaXBNb2RzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2LXN0cmlwLW1vZHMnKSE7XG5cbiAgcHJpdmF0ZSBtb2RhbEJhY2tkcm9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWJhY2tkcm9wJykhO1xuICBwcml2YXRlIG1vZGFsRXllYnJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1leWVicm93JykhO1xuICBwcml2YXRlIG1vZGFsVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtdGl0bGUnKSE7XG4gIHByaXZhdGUgbW9kYWxCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWJvZHknKSE7XG4gIHByaXZhdGUgbW9kYWxGb290ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtZm9vdGVyJykhO1xuICBwcml2YXRlIG1vZGFsQ2xvc2VYID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWNsb3NlLXgnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHR1dG9yaWFsU3RlcEluZGV4ID0gMDtcbiAgcHJpdmF0ZSBtb2RhbERpc21pc3NDYWxsYmFjazogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY29uY2VwdFF1ZXVlOiBHbG9zc2FyeUVudHJ5W10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnVwZGF0ZURldmljZUhpbnQoKTtcbiAgICB0aGlzLnJlZnJlc2hNdXRlSWNvbigpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zdGFydEZyb21UaXRsZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXNldFdlaWdodHMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdydXN0bGUnKTtcbiAgICAgIHNpbS5jbGVhclBsYWNlZFdlaWdodHMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRW5kU2Vhc29uLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBpZiAoc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHNpbS50dXRvcmlhbE9wZW4pIHJldHVybjtcbiAgICAgIHNpbS5lbmRTZWFzb24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRGVjcmVlcy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5EZWNyZWVzTW9kYWwoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuR2xvc3NhcnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnlNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBnYW1lQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5yZWZyZXNoTXV0ZUljb24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZXZlbnRTdHJpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmIChzaW0uYWN0aXZlRXZlbnQpIHtcbiAgICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMub3BlbkV2ZW50RGV0YWlsTW9kYWwoc2ltLmFjdGl2ZUV2ZW50KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMubW9kYWxDbG9zZVguYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoKSA9PiB0aGlzLnJlZnJlc2hIdWQoKSk7XG4gICAgc2ltLm9uKCdyZWNvcmRzQ2hhbmdlZCcsICgpID0+IHRoaXMucmVmcmVzaFRpdGxlUmVjb3JkcygpKTtcbiAgICBzaW0ub24oJ3J1blN0YXJ0ZWQnLCAocGF5bG9hZDogeyBzaG93VHV0b3JpYWw6IGJvb2xlYW4gfSkgPT4ge1xuICAgICAgdGhpcy50aXRsZVNjcmVlbi5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMudWlSb290LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5yZWZyZXNoSHVkKCk7XG4gICAgICBpZiAocGF5bG9hZC5zaG93VHV0b3JpYWwpIHtcbiAgICAgICAgdGhpcy5vcGVuVHV0b3JpYWwoMCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgc2ltLm9uKCdkZWNyZWVDYXN0JywgKGRlZjogRGVjcmVlRGVmKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnZGVjcmVlJyk7XG4gICAgICB0aGlzLnF1ZXVlQ29uY2VwdElmTmV3KGRlZi5jb25jZXB0SWQpO1xuICAgIH0pO1xuICAgIHNpbS5vbignc2Vhc29uUmVzb2x2ZWQnLCAocmVzOiBTZWFzb25SZXNvbHV0aW9uKSA9PiB7XG4gICAgICBpZiAocmVzLmdhbWVPdmVyKSB7XG4gICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCd3YXJuaW5nJyk7XG4gICAgICAgIHRoaXMub3BlbkdhbWVPdmVyTW9kYWwocmVzKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmIChyZXMucHJvbW90ZWRUbykge1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdkZWNyZWUnKTtcbiAgICAgICAgfSBlbHNlIGlmIChyZXMuYmFsYW5jZWRDb3VudCA9PT0gMykge1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdzZWFzb24nKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBnYW1lQXVkaW8ucGxheVNmeCgnaG9ybicpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMub3BlblNlYXNvbkRpc3BhdGNoTW9kYWwocmVzKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEZyb21UaXRsZSgpOiB2b2lkIHtcbiAgICBpZiAoc2ltLnNjcmVlbiAhPT0gJ3RpdGxlJykgcmV0dXJuO1xuICAgIHNpbS5zdGFydE5ld1J1bih0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyByZWZyZXNoVGl0bGVSZWNvcmRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHIgPSBzaW0ucmVjb3JkcztcbiAgICBpZiAoci5iZXN0U2Vhc29ucyA+IDAgfHwgci5oaWdoU2NvcmUgPiAwKSB7XG4gICAgICB0aGlzLnRpdGxlUmVjb3Jkcy5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMudGl0bGVSZWNvcmRzLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1waWxsXCI+PHNwYW4gY2xhc3M9XCJodWQtbGFiZWxcIj5CZXN0IFNjb3JlPC9zcGFuPjxzdHJvbmc+JHtyLmhpZ2hTY29yZX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1waWxsXCI+PHNwYW4gY2xhc3M9XCJodWQtbGFiZWxcIj5TZWFzb25zPC9zcGFuPjxzdHJvbmc+JHtyLmJlc3RTZWFzb25zfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLXBpbGxcIj48c3BhbiBjbGFzcz1cImh1ZC1sYWJlbFwiPlRvcCBSYW5rPC9zcGFuPjxzdHJvbmc+JHtyLmhpZ2hlc3RSYW5rfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50aXRsZVJlY29yZHMuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlZnJlc2hNdXRlSWNvbigpOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBnYW1lQXVkaW8uaXNNdXRlZCgpID8gJ1x1RDgzRFx1REQwNycgOiAnXHVEODNEXHVERDBBJztcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRGV2aWNlSGludCgpOiB2b2lkIHtcbiAgICBjb25zdCBjb2Fyc2UgPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgaWYgKGNvYXJzZSkge1xuICAgICAgdGhpcy5oZWxwZXJIaW50LmlubmVySFRNTCA9XG4gICAgICAgICdUYXAgYSB3ZWlnaHQgYmVsb3csIHRoZW4gdGFwIDxzdHJvbmc+XHUyMjEyIEVhc2U8L3N0cm9uZz4gb3IgPHN0cm9uZz4rIEJvb3N0PC9zdHJvbmc+IG9uIGFueSBiZWFtLic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaGVscGVySGludC5pbm5lckhUTUwgPVxuICAgICAgICAnRHJhZyBhIHdlaWdodCBvbnRvIGFueSBwYW4gXHUyMDE0IG9yIGNsaWNrIGEgd2VpZ2h0LCB0aGVuIGNsaWNrIDxzdHJvbmc+XHUyMjEyIEVhc2U8L3N0cm9uZz4gb3IgPHN0cm9uZz4rIEJvb3N0PC9zdHJvbmc+Lic7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlZnJlc2hIdWQoKTogdm9pZCB7XG4gICAgdGhpcy5odWRTZWFzb24udGV4dENvbnRlbnQgPSBgWSR7c2ltLnllYXJ9IFx1MjAyMiAke3NpbS5zZWFzb25OYW1lfWA7XG4gICAgdGhpcy5odWRSYW5rLnRleHRDb250ZW50ID0gc2ltLmN1cnJlbnRSYW5rLnRpdGxlO1xuICAgIHRoaXMuaHVkU3RhYmlsaXR5LnRleHRDb250ZW50ID0gYCR7c2ltLnN0YWJpbGl0eX0lYDtcbiAgICB0aGlzLmh1ZFN0YWJpbGl0eUZpbGwuc3R5bGUud2lkdGggPSBgJHtzaW0uc3RhYmlsaXR5fSVgO1xuICAgIGlmIChzaW0uc3RhYmlsaXR5ID49IDU1KSB7XG4gICAgICB0aGlzLmh1ZFN0YWJpbGl0eUZpbGwuc3R5bGUuYmFja2dyb3VuZCA9ICdsaW5lYXItZ3JhZGllbnQoOTBkZWcsICMyYTdiNGYsICM0N2E4NmIpJztcbiAgICB9IGVsc2UgaWYgKHNpbS5zdGFiaWxpdHkgPj0gMzApIHtcbiAgICAgIHRoaXMuaHVkU3RhYmlsaXR5RmlsbC5zdHlsZS5iYWNrZ3JvdW5kID0gJ2xpbmVhci1ncmFkaWVudCg5MGRlZywgI2M3N2IxOCwgI2U2OWQyYyknO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmh1ZFN0YWJpbGl0eUZpbGwuc3R5bGUuYmFja2dyb3VuZCA9ICdsaW5lYXItZ3JhZGllbnQoOTBkZWcsICNiODMzMmEsICNlMDUyNDgpJztcbiAgICB9XG5cbiAgICB0aGlzLmh1ZFRyZWFzdXJ5LnRleHRDb250ZW50ID0gYCR7c2ltLnRyZWFzdXJ5fSBcdUQ4M0VcdURFOTlgO1xuICAgIHRoaXMuaHVkU2NvcmUudGV4dENvbnRlbnQgPSBgJHtzaW0uc2NvcmV9YDtcblxuICAgIGNvbnN0IHVubG9ja2VkRGVjcmVlcyA9IHNpbS5nZXRVbmxvY2tlZERlY3JlZXMoKTtcbiAgICBjb25zdCBjYXN0YWJsZUNvdW50ID0gdW5sb2NrZWREZWNyZWVzLmZpbHRlcigoZCkgPT4gc2ltLmNhbkNhc3REZWNyZWUoZC5pZCkub2spLmxlbmd0aDtcbiAgICB0aGlzLmRlY3JlZUJhZGdlLnRleHRDb250ZW50ID0gYCR7Y2FzdGFibGVDb3VudH1gO1xuXG4gICAgaWYgKHNpbS5hY3RpdmVFdmVudCkge1xuICAgICAgdGhpcy5ldmVudFN0cmlwLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5ldlN0cmlwVGFnLnRleHRDb250ZW50ID0gc2ltLmFjdGl2ZUV2ZW50LnRhZztcbiAgICAgIHRoaXMuZXZTdHJpcFRpdGxlLnRleHRDb250ZW50ID0gc2ltLmFjdGl2ZUV2ZW50LnRpdGxlO1xuICAgICAgdGhpcy5ldlN0cmlwTW9kcy50ZXh0Q29udGVudCA9IHRoaXMuZm9ybWF0RGVsdGFTdW1tYXJ5KHNpbS5hY3RpdmVFdmVudC5lZmZlY3RzKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ldmVudFN0cmlwLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIHRoaXMuYnRuUmVzZXRXZWlnaHRzLmRpc2FibGVkID0gc2ltLnBsYWNlZFdlaWdodHMubGVuZ3RoID09PSAwO1xuICB9XG5cbiAgcHJpdmF0ZSBmb3JtYXREZWx0YVN1bW1hcnkoZDogeyBmb29kOiBudW1iZXI7IHRheDogbnVtYmVyOyBjYXZhbHJ5OiBudW1iZXIgfSk6IHN0cmluZyB7XG4gICAgY29uc3QgcGFydHM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKGQuZm9vZCAhPT0gMCkgcGFydHMucHVzaChgRm9vZCAke2QuZm9vZCA+IDAgPyAnKycgOiAnJ30ke2QuZm9vZH1gKTtcbiAgICBpZiAoZC50YXggIT09IDApIHBhcnRzLnB1c2goYFRheCAke2QudGF4ID4gMCA/ICcrJyA6ICcnfSR7ZC50YXh9YCk7XG4gICAgaWYgKGQuY2F2YWxyeSAhPT0gMCkgcGFydHMucHVzaChgQ2F2YWxyeSAke2QuY2F2YWxyeSA+IDAgPyAnKycgOiAnJ30ke2QuY2F2YWxyeX1gKTtcbiAgICByZXR1cm4gcGFydHMuam9pbignIFx1MjAyMiAnKTtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuVHV0b3JpYWwoc3RlcEluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID0gc3RlcEluZGV4O1xuICAgIHNpbS50dXRvcmlhbE9wZW4gPSB0cnVlO1xuICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1tzdGVwSW5kZXhdO1xuICAgIGNvbnN0IGRvdHNIdG1sID0gVFVUT1JJQUxfU1RFUFMubWFwKFxuICAgICAgKF8sIGkpID0+IGA8c3BhbiBjbGFzcz1cInN0ZXAtZG90ICR7aSA9PT0gc3RlcEluZGV4ID8gJ2FjdGl2ZScgOiAnJ31cIj48L3NwYW4+YFxuICAgICkuam9pbignJyk7XG5cbiAgICB0aGlzLnNob3dNb2RhbCh7XG4gICAgICBleWVicm93OiBzdGVwLmV5ZWJyb3csXG4gICAgICB0aXRsZTogc3RlcC50aXRsZSxcbiAgICAgIGJvZHlIdG1sOiBgXG4gICAgICAgIDxwPiR7c3RlcC5ib2R5LnJlcGxhY2UoL1xcbi9nLCAnPGJyLz4nKX08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYWxsb3V0LWJveFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYWxsb3V0LXRpdGxlXCI+JHtzdGVwLmNhbGxvdXRUaXRsZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2PiR7c3RlcC5jYWxsb3V0VGV4dH08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYWxsb3V0LWJveCByZWFsLXdvcmxkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhbGxvdXQtdGl0bGVcIj5SZWFsLVdvcmxkIExpbms8L2Rpdj5cbiAgICAgICAgICA8ZGl2PiR7c3RlcC5yZWFsV29ybGR9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYCxcbiAgICAgIGZvb3Rlckh0bWw6IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInN0ZXAtZG90c1wiPiR7ZG90c0h0bWx9PC9kaXY+XG4gICAgICAgIDxidXR0b24gaWQ9XCJ0dXQtc2tpcFwiIGNsYXNzPVwiYnRuXCIgdHlwZT1cImJ1dHRvblwiPlNraXA8L2J1dHRvbj5cbiAgICAgICAgJHtzdGVwSW5kZXggPiAwID8gJzxidXR0b24gaWQ9XCJ0dXQtcHJldlwiIGNsYXNzPVwiYnRuXCIgdHlwZT1cImJ1dHRvblwiPkJhY2s8L2J1dHRvbj4nIDogJyd9XG4gICAgICAgIDxidXR0b24gaWQ9XCJ0dXQtbmV4dFwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICR7c3RlcEluZGV4IDwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMSA/ICdOZXh0IFx1MjVCOCcgOiAnU3RhcnQgQmFsYW5jaW5nJ31cbiAgICAgICAgPC9idXR0b24+XG4gICAgICBgLFxuICAgICAgb25EaXNtaXNzOiAoKSA9PiB7XG4gICAgICAgIHNpbS50dXRvcmlhbE9wZW4gPSBmYWxzZTtcbiAgICAgICAgaWYgKCFzaW0ucmVjb3Jkcy50dXRvcmlhbENvbXBsZXRlZCkge1xuICAgICAgICAgIHNpbS5yZWNvcmRzLnR1dG9yaWFsQ29tcGxldGVkID0gdHJ1ZTtcbiAgICAgICAgICBzaW0uZW1pdCgncmVjb3Jkc0NoYW5nZWQnLCBzaW0ucmVjb3Jkcyk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXNraXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtcHJldicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuVHV0b3JpYWwoc3RlcEluZGV4IC0gMSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1uZXh0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICBpZiAoc3RlcEluZGV4IDwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMSkge1xuICAgICAgICB0aGlzLm9wZW5UdXRvcmlhbChzdGVwSW5kZXggKyAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBxdWV1ZUNvbmNlcHRJZk5ldyhjb25jZXB0SWQ/OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIWNvbmNlcHRJZCkgcmV0dXJuO1xuICAgIGlmICghc2ltLm1hcmtDb25jZXB0U2Vlbihjb25jZXB0SWQpKSByZXR1cm47XG4gICAgY29uc3QgZW50cnkgPSBzaW0uZ2V0R2xvc3NhcnlFbnRyeShjb25jZXB0SWQpO1xuICAgIGlmICghZW50cnkpIHJldHVybjtcbiAgICBpZiAodGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgIHRoaXMub3BlbkNvbmNlcHRQb3B1cChlbnRyeSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY29uY2VwdFF1ZXVlLnB1c2goZW50cnkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb3BlbkNvbmNlcHRQb3B1cChlbnRyeTogR2xvc3NhcnlFbnRyeSk6IHZvaWQge1xuICAgIHRoaXMuc2hvd01vZGFsKHtcbiAgICAgIGV5ZWJyb3c6IGBOZXcgQ29uY2VwdCBcdTIwMjIgJHtlbnRyeS5jYXRlZ29yeX1gLFxuICAgICAgdGl0bGU6IGVudHJ5LnRlcm0sXG4gICAgICBib2R5SHRtbDogYFxuICAgICAgICA8cD48c3Ryb25nPlBsYWluLUVuZ2xpc2ggTWVhbmluZzo8L3N0cm9uZz4gJHtlbnRyeS5wbGFpbkRlZmluaXRpb259PC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsbG91dC1ib3hcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsbG91dC10aXRsZVwiPkhvdyBJdCBXb3JrcyBpbiBHcmFpbiAmYW1wOyBHYXJyaXNvbjwvZGl2PlxuICAgICAgICAgIDxkaXY+JHtlbnRyeS5pbkdhbWVSb2xlfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhbGxvdXQtYm94IHJlYWwtd29ybGRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsbG91dC10aXRsZVwiPlJlYWwtV29ybGQgQ29ubmVjdGlvbjwvZGl2PlxuICAgICAgICAgIDxkaXY+JHtlbnRyeS5yZWFsV29ybGRDb25uZWN0aW9ufTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGAsXG4gICAgICBmb290ZXJIdG1sOiBgPGJ1dHRvbiBpZD1cImNvbmNlcHQtb2tcIiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIHR5cGU9XCJidXR0b25cIj5Hb3QgSXQhPC9idXR0b24+YCxcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1vaycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5TZWFzb25EaXNwYXRjaE1vZGFsKHJlczogU2Vhc29uUmVzb2x1dGlvbik6IHZvaWQge1xuICAgIGNvbnN0IHByb21vSHRtbCA9IHJlcy5wcm9tb3RlZFRvXG4gICAgICA/IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImNhbGxvdXQtYm94XCIgc3R5bGU9XCJib3JkZXItbGVmdC1jb2xvcjojMmE3YjRmOyBiYWNrZ3JvdW5kOnJnYmEoNDIsMTIzLDc5LDAuMTIpO1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYWxsb3V0LXRpdGxlXCIgc3R5bGU9XCJjb2xvcjojMWY1ZTNiO1wiPlx1MjYwNSBJbXBlcmlhbCBQcm9tb3Rpb246ICR7cmVzLnByb21vdGVkVG8udGl0bGV9PC9kaXY+XG4gICAgICAgICAgPGRpdj4ke3Jlcy5wcm9tb3RlZFRvLnJld2FyZFRleHR9ICgrJHtyZXMucHJvbW90ZWRUby50cmVhc3VyeUJvbnVzfSBTaWx2ZXIgVGFua2FzKTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGBcbiAgICAgIDogJyc7XG5cbiAgICBjb25zdCBldmVudEh0bWwgPSByZXMubmV3RXZlbnRcbiAgICAgID8gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsbG91dC1ib3hcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsbG91dC10aXRsZVwiPiR7cmVzLm5ld0V2ZW50LnRhZ30gXHUyMDE0ICR7cmVzLm5ld0V2ZW50LnRpdGxlfTwvZGl2PlxuICAgICAgICAgIDxwIHN0eWxlPVwibWFyZ2luOjAgMCA2cHg7XCI+JHtyZXMubmV3RXZlbnQuZGVzY3JpcHRpb259PC9wPlxuICAgICAgICAgIDxzdHJvbmc+U2NhbGUgU2hpZnQ6ICR7dGhpcy5mb3JtYXREZWx0YVN1bW1hcnkocmVzLm5ld0V2ZW50LmVmZmVjdHMpfTwvc3Ryb25nPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhbGxvdXQtYm94IHJlYWwtd29ybGRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsbG91dC10aXRsZVwiPlJlYWwtV29ybGQgQ29ubmVjdGlvbjwvZGl2PlxuICAgICAgICAgIDxkaXY+JHtyZXMubmV3RXZlbnQucmVhbFdvcmxkTGlua308L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgXG4gICAgICA6ICcnO1xuXG4gICAgLy8gUXVldWUgYXV0b21hdGljIGNvbmNlcHQgd2l6YXJkIHdoZW4gZGVjcmVlcyBmaXJzdCB1bmxvY2sgKFNlYXNvbiAyKSBvciBuZXcgZXZlbnQgY29uY2VwdCBhcHBlYXJzXG4gICAgaWYgKHNpbS5zZWFzb25OdW1iZXIgPT09IDIpIHtcbiAgICAgIHRoaXMucXVldWVDb25jZXB0SWZOZXcoJ3JveWFsX2RlY3JlZScpO1xuICAgIH1cbiAgICBpZiAocmVzLm5ld0V2ZW50Py5jb25jZXB0SWQpIHtcbiAgICAgIHRoaXMucXVldWVDb25jZXB0SWZOZXcocmVzLm5ld0V2ZW50LmNvbmNlcHRJZCk7XG4gICAgfVxuXG4gICAgdGhpcy5zaG93TW9kYWwoe1xuICAgICAgZXllYnJvdzogYFllYXIgJHtyZXMueWVhcn0gJHtyZXMuc2Vhc29uTmFtZX0gQ29tcGxldGVgLFxuICAgICAgdGl0bGU6IHJlcy52aWN0b3J5TWlsZXN0b25lXG4gICAgICAgID8gJ01hc3RlciBvZiB0aGUgRnJvbnRpZXIhJ1xuICAgICAgICA6IHJlcy5iYWxhbmNlZENvdW50ID09PSAzXG4gICAgICAgICAgPyAnRXF1aWxpYnJpdW0gTWFpbnRhaW5lZCEnXG4gICAgICAgICAgOiAnU2Vhc29uIFJlcG9ydCAmIE5ldyBEaXNwYXRjaCcsXG4gICAgICBib2R5SHRtbDogYFxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1ncmlkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ2YWxcIj4ke3Jlcy5zdGFiaWxpdHlEZWx0YSA+PSAwID8gJysnIDogJyd9JHtyZXMuc3RhYmlsaXR5RGVsdGF9JTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGJsXCI+U3RhYmlsaXR5PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidmFsXCI+KyR7cmVzLnRyZWFzdXJ5RGVsdGF9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJsYmxcIj5UcmVhc3VyeSBUYW5rYXM8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ2YWxcIj4rJHtyZXMuc2NvcmVEZWx0YX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxibFwiPlNjb3JlPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHA+JHtyZXMubGVzc29uTm90ZX08L3A+XG4gICAgICAgICR7cHJvbW9IdG1sfVxuICAgICAgICAke2V2ZW50SHRtbH1cbiAgICAgIGAsXG4gICAgICBmb290ZXJIdG1sOiBgPGJ1dHRvbiBpZD1cImRpc3BhdGNoLWNvbnRpbnVlXCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiB0eXBlPVwiYnV0dG9uXCI+QmVnaW4gWSR7c2ltLnllYXJ9ICR7c2ltLnNlYXNvbk5hbWV9IFx1MjVCODwvYnV0dG9uPmAsXG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcGF0Y2gtY29udGludWUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuRXZlbnREZXRhaWxNb2RhbChldjogRXZlbnREZWYpOiB2b2lkIHtcbiAgICB0aGlzLnNob3dNb2RhbCh7XG4gICAgICBleWVicm93OiBgQWN0aXZlIEZyb250aWVyIERpc3BhdGNoIFx1MjAyMiAke2V2LnRhZ31gLFxuICAgICAgdGl0bGU6IGV2LnRpdGxlLFxuICAgICAgYm9keUh0bWw6IGBcbiAgICAgICAgPHA+JHtldi5kZXNjcmlwdGlvbn08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYWxsb3V0LWJveFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYWxsb3V0LXRpdGxlXCI+Q3VycmVudCBCZWFtIE1vZGlmaWVyczwvZGl2PlxuICAgICAgICAgIDxkaXY+PHN0cm9uZz4ke3RoaXMuZm9ybWF0RGVsdGFTdW1tYXJ5KGV2LmVmZmVjdHMpfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhbGxvdXQtYm94IHJlYWwtd29ybGRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsbG91dC10aXRsZVwiPlJlYWwtV29ybGQgQ29ubmVjdGlvbjwvZGl2PlxuICAgICAgICAgIDxkaXY+JHtldi5yZWFsV29ybGRMaW5rfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGAsXG4gICAgICBmb290ZXJIdG1sOiBgPGJ1dHRvbiBpZD1cImV2LWNsb3NlXCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiB0eXBlPVwiYnV0dG9uXCI+UmV0dXJuIHRvIFNjYWxlPC9idXR0b24+YCxcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXYtY2xvc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIG9wZW5EZWNyZWVzTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3QgY2FyZHNIdG1sID0gREVDUkVFUy5tYXAoKGQpID0+IHtcbiAgICAgIGNvbnN0IGNoZWNrID0gc2ltLmNhbkNhc3REZWNyZWUoZC5pZCk7XG4gICAgICBjb25zdCBpc0FjdGl2ZSA9IHNpbS5hY3RpdmVEZWNyZWVzLnNvbWUoKGEpID0+IGEuaWQgPT09IGQuaWQpO1xuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImRlY3JlZS1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRlY3JlZS10b3BcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZGVjcmVlLW5hbWVcIj4ke2QubmFtZX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImRlY3JlZS1jb3N0XCI+JHtkLmNvc3R9IFRhbmthczwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbjowIDAgNnB4OyBmb250LXNpemU6MTRweDtcIj4ke2QuZGVzY3JpcHRpb259PC9wPlxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTNweDsgZm9udC13ZWlnaHQ6NzAwOyBjb2xvcjojMmE3YjRmOyBtYXJnaW4tYm90dG9tOjZweDtcIj5cbiAgICAgICAgICAgIEVmZmVjdDogJHt0aGlzLmZvcm1hdERlbHRhU3VtbWFyeShkLmVmZmVjdHMpfSR7ZC5zdGFiaWxpdHlCb251cyA/IGAgXHUyMDIyIFN0YWJpbGl0eSArJHtkLnN0YWJpbGl0eUJvbnVzfSVgIDogJyd9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMi41cHg7IGNvbG9yOiMzYzQ2NWM7IG1hcmdpbi1ib3R0b206OHB4O1wiPiR7ZC5yZWFsV29ybGRMaW5rfTwvZGl2PlxuICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgIGNsYXNzPVwiYnRuICR7Y2hlY2sub2sgPyAnYnRuLXByaW1hcnknIDogJyd9IGRlY3JlZS1jYXN0LWJ0blwiXG4gICAgICAgICAgICBkYXRhLWRlY3JlZS1pZD1cIiR7ZC5pZH1cIlxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAke2NoZWNrLm9rID8gJycgOiAnZGlzYWJsZWQnfVxuICAgICAgICAgID5cbiAgICAgICAgICAgICR7aXNBY3RpdmUgPyAnQWN0aXZlIFRoaXMgU2Vhc29uJyA6IGNoZWNrLm9rID8gJ0lzc3VlIERlY3JlZScgOiBjaGVjay5yZWFzb24gPz8gJ0xvY2tlZCd9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9KS5qb2luKCcnKTtcblxuICAgIHRoaXMuc2hvd01vZGFsKHtcbiAgICAgIGV5ZWJyb3c6IGBSb3lhbCBDb3VydCBQb2xpY3kgVG9vbHMgXHUyMDIyIFRyZWFzdXJ5OiAke3NpbS50cmVhc3VyeX0gVGFua2FzYCxcbiAgICAgIHRpdGxlOiAnUm95YWwgRGVjcmVlcycsXG4gICAgICBib2R5SHRtbDogYDxkaXYgY2xhc3M9XCJkZWNyZWUtZ3JpZFwiPiR7Y2FyZHNIdG1sfTwvZGl2PmAsXG4gICAgICBmb290ZXJIdG1sOiBgPGJ1dHRvbiBpZD1cImRlY3JlZS1kb25lXCIgY2xhc3M9XCJidG5cIiB0eXBlPVwiYnV0dG9uXCI+Q2xvc2U8L2J1dHRvbj5gLFxuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlY3JlZS1kb25lJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICB9KTtcblxuICAgIHRoaXMubW9kYWxCb2R5LnF1ZXJ5U2VsZWN0b3JBbGwoJy5kZWNyZWUtY2FzdC1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgaWQgPSAoYnRuIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0LmRlY3JlZUlkO1xuICAgICAgICBpZiAoaWQgJiYgc2ltLmNhc3REZWNyZWUoaWQpKSB7XG4gICAgICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIG9wZW5HbG9zc2FyeU1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IGl0ZW1zSHRtbCA9IEdMT1NTQVJZLm1hcChcbiAgICAgIChnKSA9PiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1pdGVtXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRlY3JlZS10b3BcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZGVjcmVlLW5hbWVcIj4ke2cudGVybX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImRlY3JlZS1jb3N0XCI+JHtnLmNhdGVnb3J5fTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbjowIDAgNXB4OyBmb250LXNpemU6MTRweDtcIj4ke2cucGxhaW5EZWZpbml0aW9ufTwvcD5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEzcHg7IGNvbG9yOiM0YjQ3M2Y7IG1hcmdpbi1ib3R0b206NHB4O1wiPjxzdHJvbmc+SW4gR2FtZTo8L3N0cm9uZz4gJHtnLmluR2FtZVJvbGV9PC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxM3B4OyBjb2xvcjojMjMzMDRjO1wiPjxzdHJvbmc+UmVhbCBXb3JsZDo8L3N0cm9uZz4gJHtnLnJlYWxXb3JsZENvbm5lY3Rpb259PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYFxuICAgICkuam9pbignJyk7XG5cbiAgICB0aGlzLnNob3dNb2RhbCh7XG4gICAgICBleWVicm93OiAnS1x1MjAxMzEyIFN0dWR5IEd1aWRlICYgRWNvbm9taWMgRGljdGlvbmFyeScsXG4gICAgICB0aXRsZTogJ1F1YXJ0ZXJtYXN0ZXJcdTIwMTlzIEdsb3NzYXJ5JyxcbiAgICAgIGJvZHlIdG1sOiBgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWxpc3RcIj4ke2l0ZW1zSHRtbH08L2Rpdj5gLFxuICAgICAgZm9vdGVySHRtbDogYFxuICAgICAgICA8YnV0dG9uIGlkPVwiZ2xvc3MtdHV0b3JpYWxcIiBjbGFzcz1cImJ0blwiIHR5cGU9XCJidXR0b25cIj5SZXBsYXkgVHV0b3JpYWw8L2J1dHRvbj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImdsb3NzLWNsb3NlXCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiB0eXBlPVwiYnV0dG9uXCI+Q2xvc2U8L2J1dHRvbj5cbiAgICAgIGAsXG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3MtdHV0b3JpYWwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMub3BlblR1dG9yaWFsKDApO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zcy1jbG9zZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5HYW1lT3Zlck1vZGFsKHJlczogU2Vhc29uUmVzb2x1dGlvbik6IHZvaWQge1xuICAgIGNvbnN0IHRha2Vhd2F5cyA9IHNpbVxuICAgICAgLmdldEVuZE9mUnVuVGFrZWF3YXlzKClcbiAgICAgIC5tYXAoKHQpID0+IGA8bGkgc3R5bGU9XCJtYXJnaW4tYm90dG9tOjZweDtcIj4ke3R9PC9saT5gKVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3QgY29sbGFwc2VkVGV4dCA9XG4gICAgICByZXMuY29sbGFwc2VkUGlsbGFycy5sZW5ndGggPiAwXG4gICAgICAgID8gYENyaXRpY2FsIGNvbGxhcHNlOiAke3Jlcy5jb2xsYXBzZWRQaWxsYXJzLm1hcCgocCkgPT4gUElMTEFSX0lORk9bcF0ubGFiZWwpLmpvaW4oJywgJyl9LmBcbiAgICAgICAgOiAnJztcblxuICAgIHRoaXMuc2hvd01vZGFsKHtcbiAgICAgIGV5ZWJyb3c6ICdGcm9udGllciBMZWRnZXIgQ2xvc2VkIFx1MjAyMiBMZXNzb24gU3VtbWFyeScsXG4gICAgICB0aXRsZTogJ1RoZSBTY2FsZXMgSGF2ZSBUaXBwZWQnLFxuICAgICAgYm9keUh0bWw6IGBcbiAgICAgICAgPHA+PHN0cm9uZz4ke3Jlcy5jb2xsYXBzZVJlYXNvbiA/PyAnUmVhbG0gU3RhYmlsaXR5IGZlbGwgdG8gemVyby4nfTwvc3Ryb25nPiAke2NvbGxhcHNlZFRleHR9PC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1ncmlkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ2YWxcIj4ke3Jlcy5zZWFzb25OdW1iZXJ9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJsYmxcIj5TZWFzb25zIFNlcnZlZDwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInZhbFwiPiR7c2ltLnNjb3JlfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGJsXCI+RmluYWwgU2NvcmU8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ2YWxcIj4ke3NpbS5jdXJyZW50UmFuay50aXRsZX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxibFwiPlJhbmsgRWFybmVkPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhbGxvdXQtYm94IHJlYWwtd29ybGRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsbG91dC10aXRsZVwiPktleSBFY29ub21pYyBUYWtlYXdheXM8L2Rpdj5cbiAgICAgICAgICA8dWwgc3R5bGU9XCJtYXJnaW46NHB4IDAgMDsgcGFkZGluZy1sZWZ0OjE4cHg7XCI+JHt0YWtlYXdheXN9PC91bD5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgLFxuICAgICAgZm9vdGVySHRtbDogYDxidXR0b24gaWQ9XCJidG4tcGxheS1hZ2FpblwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgdHlwZT1cImJ1dHRvblwiPlBsYXkgQWdhaW48L2J1dHRvbj5gLFxuICAgICAgYWxsb3dDbG9zZVg6IGZhbHNlLFxuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgIHNpbS5zdGFydE5ld1J1bihmYWxzZSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgaXNNb2RhbE9wZW4oKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuICF0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBhY3RpdmF0ZU1vZGFsUHJpbWFyeSgpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuaXNNb2RhbE9wZW4oKSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHByaW1hcnkgPSB0aGlzLm1vZGFsRm9vdGVyLnF1ZXJ5U2VsZWN0b3I8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuYnRuLXByaW1hcnknKTtcbiAgICBpZiAocHJpbWFyeSAmJiAhcHJpbWFyeS5kaXNhYmxlZCkge1xuICAgICAgcHJpbWFyeS5jbGljaygpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93TW9kYWwob3B0czoge1xuICAgIGV5ZWJyb3c6IHN0cmluZztcbiAgICB0aXRsZTogc3RyaW5nO1xuICAgIGJvZHlIdG1sOiBzdHJpbmc7XG4gICAgZm9vdGVySHRtbDogc3RyaW5nO1xuICAgIGFsbG93Q2xvc2VYPzogYm9vbGVhbjtcbiAgICBvbkRpc21pc3M/OiAoKSA9PiB2b2lkO1xuICB9KTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbEV5ZWJyb3cudGV4dENvbnRlbnQgPSBvcHRzLmV5ZWJyb3c7XG4gICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gb3B0cy50aXRsZTtcbiAgICB0aGlzLm1vZGFsQm9keS5pbm5lckhUTUwgPSBvcHRzLmJvZHlIdG1sO1xuICAgIHRoaXMubW9kYWxGb290ZXIuaW5uZXJIVE1MID0gb3B0cy5mb290ZXJIdG1sO1xuICAgIHRoaXMubW9kYWxDbG9zZVguc3R5bGUuZGlzcGxheSA9IG9wdHMuYWxsb3dDbG9zZVggPT09IGZhbHNlID8gJ25vbmUnIDogJ2lubGluZS1mbGV4JztcbiAgICB0aGlzLm1vZGFsRGlzbWlzc0NhbGxiYWNrID0gb3B0cy5vbkRpc21pc3MgPz8gbnVsbDtcbiAgICB0aGlzLnVpUm9vdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgY2xvc2VNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgaWYgKHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy51aVJvb3QuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfVxuICAgIGNvbnN0IGNiID0gdGhpcy5tb2RhbERpc21pc3NDYWxsYmFjaztcbiAgICB0aGlzLm1vZGFsRGlzbWlzc0NhbGxiYWNrID0gbnVsbDtcbiAgICBpZiAoY2IpIGNiKCk7XG5cbiAgICAvLyBPcGVuIG5leHQgcXVldWVkIGNvbmNlcHQgcG9wLXVwIGF1dG9tYXRpY2FsbHkgaWYgYW55XG4gICAgaWYgKHRoaXMuY29uY2VwdFF1ZXVlLmxlbmd0aCA+IDAgJiYgc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBjb25zdCBuZXh0ID0gdGhpcy5jb25jZXB0UXVldWUuc2hpZnQoKSE7XG4gICAgICB0aGlzLm9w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O0FBQzlCLGNBQUksV0FBVyxLQUFLLFNBQVMsR0FBRztBQUM5Qix1QkFBVyxlQUFlLEVBQUU7QUFBQSxVQUM5QjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxTQUFTO0FBQ2IsYUFBSyxNQUFNLE1BQU0sWUFBWTtBQUFBLE1BQy9CO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxTQUFTO0FBQ2IsYUFBSyxNQUFNLE9BQU8sWUFBWTtBQUFBLE1BQ2hDO0FBQUEsTUFDQSxtQkFBbUIsTUFBa0IsUUFBa0IsTUFBZTtBQUNwRSxlQUFPLElBQUksWUFBWSxNQUFNLFFBQVEsSUFBSTtBQUFBLE1BQzNDO0FBQUEsTUFDQSxtQkFBbUI7QUFDakIsZUFBTyxJQUFJLFVBQVU7QUFBQSxNQUN2QjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
