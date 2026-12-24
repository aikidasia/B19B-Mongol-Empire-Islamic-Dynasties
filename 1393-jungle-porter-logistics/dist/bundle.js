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

  // ../tmp/pf-build-phaser-shim-u2m35i/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-u2m35i/phaser-global-shim.cjs"(exports, module) {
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
  var SFX_URLS = {
    click: "assets/audio/sfx_click.wav",
    waypoint: "assets/audio/sfx_waypoint.wav",
    staging: "assets/audio/sfx_staging.wav",
    sacbe: "assets/audio/sfx_sacbe.wav",
    dispatch: "assets/audio/sfx_dispatch.wav",
    step: "assets/audio/sfx_step.wav",
    success: "assets/audio/sfx_success.wav",
    fail: "assets/audio/sfx_fail.wav"
  };
  var BGM_KEY = "peten_bgm";
  var BGM_URL = "assets/audio/peten_ambient.mp3";
  var GameAudio = class {
    manager;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "maya_logistics_muted",
        defaultSfxMinGapMs: 45
      });
    }
    unlockAndStart() {
      this.manager.unlock();
      if (!this.loadingPromise) {
        this.loadingPromise = this.manager.load({ [BGM_KEY]: BGM_URL, ...SFX_URLS }).then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.manager.playBgm(BGM_KEY, { loop: true, volume: 0.34, fadeMs: 900 });
          }
        }).catch(() => {
        });
      } else if (this.loaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm(BGM_KEY, { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, opts) {
      if (!this.loaded) return;
      this.manager.playSfx(key, opts);
    }
    toggleMute() {
      this.manager.unlock();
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

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/glossary.ts
  var GLOSSARY = {
    pack_animals: {
      key: "pack_animals",
      term: "Pack Animals",
      plainEnglish: "Large working animals like horses, donkeys, oxen, or mules that carry heavy cargo or pull wheeled carts.",
      mayaContext: "Ancient Mesoamerica had no domesticated horses, oxen, or donkeys. Every bag of maize, jade, or tools moving overland between Calakmul and Tikal had to be carried by human porters.",
      realWorldExample: "Think of carrying all your groceries home in a backpack for 20 miles instead of driving a pickup truck\u2014you can carry far less and you get tired much faster."
    },
    caloric_burn: {
      key: "caloric_burn",
      term: "Caloric Burn",
      plainEnglish: "The amount of food energy (measured in kilocalories, or kcal) a person uses up while walking and carrying weight.",
      mayaContext: "Walking 1 kilometer through dense Pet\xE9n jungle or sticky swamps burns far more calories than walking on a flat limestone road. Porters had to eat part of the maize they carried just to keep moving!",
      realWorldExample: "Just like a delivery van burns more fuel driving uphill on mud than cruising on a paved highway, human porters burned more food energy in rough jungle."
    },
    operational_reach: {
      key: "operational_reach",
      term: "Operational Reach",
      plainEnglish: "The maximum distance a supply team can travel before they use up 100% of their food just to make the round trip.",
      mayaContext: "On the map, the outer dashed terracotta ring shows Operational Reach. Beyond that ring, a Maya porter would eat their entire 35 kg maize pack just walking there and back\u2014leaving zero supplies to deliver!",
      realWorldExample: "Airplanes have a maximum flight range based on how much fuel they can hold. Past that range, they must stop to refuel."
    },
    sacbe: {
      key: "sacbe",
      term: "Sacbe (pl. Sacbeob)",
      pronunciation: "SAHK-beh",
      plainEnglish: "A raised, paved white limestone road built by the Classic Maya through forests and swamps.",
      mayaContext: 'Meaning "white road" in Yucatec Maya, a sacbe kept porters out of deep mud and tangled vines, cutting caloric burn nearly in half and stretching how far supplies could travel.',
      realWorldExample: "Paved interstate highways and rail lines serve the exact same purpose today: reducing friction so cargo moves faster using less energy."
    },
    bajo: {
      key: "bajo",
      term: "Bajo",
      pronunciation: "BAH-hoh",
      plainEnglish: "A low-lying seasonal wetland or scrub swamp that turns into thick, sticky mud during the rainy season.",
      mayaContext: "Roughly 40% of the Pet\xE9n basin between Calakmul and Tikal consists of bajos. Trudging through them with a 35 kg pack was exhausting and burned over 2.5\xD7 the calories of a sacbe.",
      realWorldExample: "Trying to hike through ankle-deep mud with a heavy school backpack takes much more energy per step than walking on a sidewalk."
    },
    staging_post: {
      key: "staging_post",
      term: "Ally-Staging Post",
      plainEnglish: "A friendly town along a long route where food is stored ahead of time so fresh relay teams can take over.",
      mayaContext: "Because Calakmul and Tikal were about 100 km apart, neither city could march straight to the other. Kings built alliances with mid-route towns like El Mirador, Naachtun, and Uaxact\xFAn to act as supply hubs.",
      realWorldExample: "Modern shipping companies use regional distribution warehouses so local trucks only drive short hops instead of one driver crossing the whole country nonstop."
    },
    mecapal: {
      key: "mecapal",
      term: "Mecapal (Tumpline)",
      pronunciation: "meh-kah-PAHL",
      plainEnglish: "A woven strap worn across the forehead that connects to a wooden frame on the porter\u2019s back to balance heavy loads.",
      mayaContext: "Classic Maya porters (tamemes) used the mecapal to carry ~35 kg (77 lbs) of maize along narrow jungle trails where wheeled carts could never fit.",
      realWorldExample: "Modern hiking backpacks use hip belts and shoulder frames to spread weight safely across the spine\u2014the mecapal was an ingenious ancient version of ergonomic load-bearing."
    },
    net_payload: {
      key: "net_payload",
      term: "Net Payload",
      plainEnglish: "The leftover cargo that actually arrives at the destination after subtracting the food the porter ate on the round trip.",
      mayaContext: "If a porter starts with 35 kg of maize and eats 21 kg on the walk out and back, the Net Payload delivered is 14 kg.",
      realWorldExample: 'Space rockets face the same rule: most of a rocket\u2019s launch weight is fuel, leaving only a small percentage as actual satellite "net payload."'
    },
    bottleneck: {
      key: "bottleneck",
      term: "Relay Bottleneck",
      plainEnglish: "The hardest or busiest section of a supply chain that limits how much cargo the whole route can deliver.",
      mayaContext: "In a multi-hop Maya relay, the first leg leaving Calakmul often becomes a bottleneck because it has to carry food for the destination PLUS all the food eaten by later relay teams!",
      realWorldExample: "If a 4-lane highway narrows down to 1 lane at a bridge, that bridge is the bottleneck for the entire trip."
    }
  };
  function termLink(key, label) {
    const entry = GLOSSARY[key];
    const text = label ?? entry?.term ?? key;
    return `<button type="button" class="glossary-term" data-term="${key}">${text}</button>`;
  }

  // src/data/petenMap.ts
  var PORTER_MAX_LOAD_KG = 35;
  var MAIZE_KCAL_PER_KG = 3600;
  var PORTER_TOTAL_KCAL = PORTER_MAX_LOAD_KG * MAIZE_KCAL_PER_KG;
  var TERRAIN_SPECS = {
    sacbe: {
      id: "sacbe",
      label: "Sacbe (Limestone Causeway)",
      shortLabel: "Sacbe",
      kcalPerKmRoundTrip: 1500,
      maizeKgPerKm: 1500 / MAIZE_KCAL_PER_KG,
      // ~0.417 kg/km
      dailySpeedKm: 22,
      maxReachKm: Math.floor(PORTER_TOTAL_KCAL / 1500),
      // 84 km
      colorHex: 16051158,
      cssColor: "#e8dcc0",
      summary: "Raised white limestone road \u2014 lowest caloric burn and fastest pace."
    },
    jungle: {
      id: "jungle",
      label: "Dense Pet\xE9n Jungle Trail",
      shortLabel: "Jungle",
      kcalPerKmRoundTrip: 2700,
      maizeKgPerKm: 2700 / MAIZE_KCAL_PER_KG,
      // 0.75 kg/km
      dailySpeedKm: 14,
      maxReachKm: Math.floor(PORTER_TOTAL_KCAL / 2700),
      // 46 km
      colorHex: 3897943,
      cssColor: "#3b7a57",
      summary: "Humid forest canopy with roots and hills \u2014 moderate-high caloric burn."
    },
    bajo: {
      id: "bajo",
      label: "Swampy Bajo Crossing",
      shortLabel: "Bajo",
      kcalPerKmRoundTrip: 3960,
      maizeKgPerKm: 3960 / MAIZE_KCAL_PER_KG,
      // 1.10 kg/km
      dailySpeedKm: 9,
      maxReachKm: Math.floor(PORTER_TOTAL_KCAL / 3960),
      // 31 km
      colorHex: 5208189,
      cssColor: "#4f787d",
      summary: "Muddy seasonal wetland \u2014 exhausting footing and highest caloric burn."
    }
  };
  var MAP_WIDTH = 1600;
  var MAP_HEIGHT = 900;
  var PX_PER_KM = 9.5;
  var MAP_NODES = [
    {
      id: "calakmul",
      name: "Calakmul",
      mayaTitle: "Kaanul (Snake Kingdom)",
      kind: "capital_origin",
      x: 270,
      y: 300,
      description: "Northern Classic Maya superpower. Launch point for overland porter caravans heading south through the Pet\xE9n.",
      allyNote: "Home capital granaries \u2014 full maize stores ready for dispatch.",
      stagingCost: 0
    },
    {
      id: "naachtun",
      name: "Naachtun",
      mayaTitle: "Northern Frontier Town",
      kind: "settlement",
      x: 590,
      y: 280,
      description: "Strategic border city sitting between Calakmul and Tikal. Ideal first staging hub along the northern ridge.",
      allyNote: "Local rulers can cache maize in limestone storehouses if granted a Tribute Seal.",
      stagingCost: 1
    },
    {
      id: "el_mirador",
      name: "El Mirador",
      mayaTitle: "Ancient Basin Crossroads",
      kind: "settlement",
      x: 495,
      y: 500,
      description: "Historic Preclassic center surrounded by seasonal bajos, famous for its ancient raised limestone sacbeob.",
      allyNote: "Old stone platforms make an excellent relay depot for southern caravans.",
      stagingCost: 1
    },
    {
      id: "rio_azul",
      name: "R\xEDo Azul",
      mayaTitle: "Eastern River Outpost",
      kind: "settlement",
      x: 935,
      y: 265,
      description: "Eastern Pet\xE9n trading post linking river valleys to upland forest trails.",
      allyNote: "Offers a dry eastern corridor bypassing the central swamps.",
      stagingCost: 1
    },
    {
      id: "el_tintal",
      name: "El Tintal",
      mayaTitle: "Southern Causeway Town",
      kind: "settlement",
      x: 685,
      y: 660,
      description: "Connected to El Mirador by an authentic ancient Maya limestone sacbe across the lowlands.",
      allyNote: "Well-positioned western staging town for flanking approaches.",
      stagingCost: 1
    },
    {
      id: "uaxactun",
      name: "Uaxact\xFAn",
      mayaTitle: "Gateway to Tikal",
      kind: "settlement",
      x: 1035,
      y: 435,
      description: "Major Classic Maya city just north of Tikal. Controlling or allying with Uaxact\xFAn unlocks the final hop.",
      allyNote: "Essential staging post for any expedition trying to reach Tikal intact.",
      stagingCost: 1
    },
    {
      id: "el_zotz",
      name: "El Zotz",
      mayaTitle: "Western Ridge Stronghold",
      kind: "settlement",
      x: 980,
      y: 690,
      description: "Hilltop ally town overlooking the western approaches to Tikal.",
      allyNote: "Provides a high-ground staging depot on the southern forest route.",
      stagingCost: 1
    },
    {
      id: "tikal",
      name: "Tikal",
      mayaTitle: "Mutul (Southern Rival)",
      kind: "capital_target",
      x: 1335,
      y: 550,
      description: "Rival Classic Maya superpower ~100 km south of Calakmul \u2014 completely beyond single-porter reach without relay staging.",
      allyNote: "Final expedition target for your Pet\xE9n overland logistics study.",
      stagingCost: 0
    }
  ];
  var MAP_EDGES = [
    {
      id: "calakmul-naachtun",
      from: "calakmul",
      to: "naachtun",
      distanceKm: 28,
      baseTerrain: "jungle",
      upgradableToSacbe: true,
      historicalNote: "Well-worn northern upland forest trail linking Calakmul to Naachtun."
    },
    {
      id: "calakmul-el_mirador",
      from: "calakmul",
      to: "el_mirador",
      distanceKm: 26,
      baseTerrain: "bajo",
      upgradableToSacbe: true,
      historicalNote: "Lowland swamp corridor \u2014 brutal on foot unless paved as a raised limestone sacbe."
    },
    {
      id: "naachtun-el_mirador",
      from: "naachtun",
      to: "el_mirador",
      distanceKm: 22,
      baseTerrain: "jungle",
      upgradableToSacbe: true,
      historicalNote: "Hilly jungle trail descending into the Mirador basin."
    },
    {
      id: "el_mirador-el_tintal",
      from: "el_mirador",
      to: "el_tintal",
      distanceKm: 24,
      baseTerrain: "sacbe",
      upgradableToSacbe: false,
      historicalNote: "An authentic ancient Maya white limestone sacbe (~20+ km) built across the wetlands!"
    },
    {
      id: "naachtun-rio_azul",
      from: "naachtun",
      to: "rio_azul",
      distanceKm: 30,
      baseTerrain: "jungle",
      upgradableToSacbe: true,
      historicalNote: "Long forest ridge path heading east toward R\xEDo Azul."
    },
    {
      id: "naachtun-uaxactun",
      from: "naachtun",
      to: "uaxactun",
      distanceKm: 34,
      baseTerrain: "bajo",
      upgradableToSacbe: true,
      historicalNote: "Direct north-south corridor cut by wide seasonal bajos."
    },
    {
      id: "el_mirador-uaxactun",
      from: "el_mirador",
      to: "uaxactun",
      distanceKm: 36,
      baseTerrain: "jungle",
      upgradableToSacbe: true,
      historicalNote: "Dense rainforest trail cutting southeast across central Pet\xE9n."
    },
    {
      id: "rio_azul-uaxactun",
      from: "rio_azul",
      to: "uaxactun",
      distanceKm: 28,
      baseTerrain: "jungle",
      upgradableToSacbe: true,
      historicalNote: "Eastern forest trail avoiding the deepest swamps."
    },
    {
      id: "el_tintal-el_zotz",
      from: "el_tintal",
      to: "el_zotz",
      distanceKm: 29,
      baseTerrain: "jungle",
      upgradableToSacbe: true,
      historicalNote: "Southern jungle path linking El Tintal to El Zotz."
    },
    {
      id: "uaxactun-tikal",
      from: "uaxactun",
      to: "tikal",
      distanceKm: 24,
      baseTerrain: "sacbe",
      upgradableToSacbe: false,
      historicalNote: "Short well-cleared limestone corridor connecting Uaxact\xFAn directly into Tikal."
    },
    {
      id: "el_zotz-tikal",
      from: "el_zotz",
      to: "tikal",
      distanceKm: 27,
      baseTerrain: "jungle",
      upgradableToSacbe: true,
      historicalNote: "Western forest approach climbing toward Tikal\u2019s central plaza."
    }
  ];
  var TUTORIAL_STEPS = [
    {
      id: "tut_1",
      title: "Welcome, Logistics Researcher!",
      bodyHtml: `Around 600 CE, rival Classic Maya cities <strong>Calakmul</strong> and <strong>Tikal</strong> lay ~100 km apart in the Pet\xE9n rainforest. With no ${termLink("pack_animals", "pack animals")} (no horses or oxen), every kilogram of food moved on a human porter\u2019s back using a ${termLink("mecapal", "mecapal")} strap.`,
      hint: "Click Next to learn how porter range rings work.",
      highlightNodeId: "calakmul"
    },
    {
      id: "tut_2",
      title: "Reading the Porter-Range Rings",
      bodyHtml: `Each porter carries <strong>35 kg of maize</strong>. As they walk, ${termLink("caloric_burn", "caloric burn")} forces them to eat their own cargo to survive the round trip! The dashed terracotta ring around Calakmul marks their ${termLink("operational_reach", "operational reach")} \u2014 past it, zero food is left to deliver.`,
      hint: "Click Next to plan your first supply route.",
      highlightNodeId: "naachtun"
    },
    {
      id: "tut_3",
      title: "Plot Your First Route",
      bodyHtml: `Your route starts at <strong>Calakmul</strong>. Tap or click <strong>Naachtun</strong> (inside the green/gold range rings) to connect a supply trail, then press <strong>Dispatch Porters</strong> to test your ${termLink("net_payload", "net payload")}!`,
      hint: "Tap Naachtun on the map, then click Dispatch Porters.",
      highlightNodeId: "naachtun"
    }
  ];
  var MISSIONS = [
    {
      id: 1,
      code: "CASE 01",
      title: "Basic Porter Reach",
      subtitle: "Calakmul \u2192 Naachtun (28 km Jungle)",
      originId: "calakmul",
      targetId: "naachtun",
      targetDeliveryKg: 25,
      minNetPerPorterKg: 12,
      maxTotalPorters: 4,
      tributeBudget: 0,
      sacbeBudget: 0,
      unlockedNodes: ["calakmul", "naachtun", "el_mirador"],
      unlockedTools: {
        manifest: false,
        sacbeUpgrade: false,
        stagingPosts: false,
        bottleneckInspector: false
      },
      briefingHtml: `Measure how far a single human porter team can carry maize from <strong>Calakmul</strong> to <strong>Naachtun</strong> without running out of food. Deliver <strong>25 kg</strong> using at most <strong>4 porters</strong>.`,
      conceptWizard: {
        id: "concept_reach",
        badge: "CORE CONCEPT 1",
        title: "Human-Porter Caloric Burn & Operational Reach",
        summaryHtml: `Every porter starts with a <strong>35 kg maize pack</strong> (126,000 kcal). Because they must eat on the way out <em>and</em> the walk back home, longer trips shrink the ${termLink("net_payload", "net payload")} that arrives.`,
        bulletPoints: [
          "Green inner ring: High efficiency (>50% of pack delivered).",
          "Gold middle ring: Moderate efficiency (25\u201350% delivered).",
          "Dashed terracotta ring: Operational Reach limit (0 kg left!)."
        ],
        realWorldTieIn: "Just like a hiking trip where you carry your own trail food, the farther you hike, the heavier your food bag has to be."
      },
      successNote: "Great work! Each porter burned 21 kg of maize on the 28 km round trip, delivering 14 kg net \u2014 so just 2 porters easily delivered 28 kg to Naachtun."
    },
    {
      id: 2,
      code: "CASE 02",
      title: "Terrain & Sacbeob Efficiency",
      subtitle: "Calakmul \u2192 El Tintal (50 km Corridor)",
      originId: "calakmul",
      targetId: "el_tintal",
      targetDeliveryKg: 28,
      minNetPerPorterKg: 12,
      maxTotalPorters: 4,
      tributeBudget: 0,
      sacbeBudget: 1,
      unlockedNodes: ["calakmul", "naachtun", "el_mirador", "el_tintal"],
      unlockedTools: {
        manifest: true,
        sacbeUpgrade: true,
        stagingPosts: false,
        bottleneckInspector: false
      },
      briefingHtml: `<strong>El Tintal</strong> lies 50 km south \u2014 outside normal jungle reach! Use your <strong>1 Sacbe Grant</strong> to pave the swampy ${termLink("bajo", "bajo")} between Calakmul and El Mirador into a white limestone ${termLink("sacbe", "sacbe")}, then route to El Tintal.`,
      conceptWizard: {
        id: "concept_sacbe",
        badge: "NEW SYSTEM UNLOCKED",
        title: "Terrain Cost & White Limestone Sacbeob",
        summaryHtml: `Not all kilometers cost the same energy! Open the new <strong>Supply Manifest</strong> tool to compare ${termLink("caloric_burn", "caloric burn")} across terrains:`,
        bulletPoints: [
          "Swampy Bajo: 3,960 kcal/km (1.10 kg maize/km) \u2014 drains packs fast!",
          "Dense Jungle: 2,700 kcal/km (0.75 kg maize/km) \u2014 standard forest trail.",
          "Paved Sacbe: 1,500 kcal/km (0.42 kg maize/km) \u2014 stretches reach to 84 km!"
        ],
        realWorldTieIn: "Building a paved sacbe worked like upgrading a dirt logging road into a smooth highway \u2014 cutting energy use per kilometer by more than 60%!"
      },
      successNote: "By paving the Calakmul\u2013El Mirador bajo into a sacbe and connecting to the ancient El Mirador\u2013El Tintal sacbe, porters cut caloric burn in half and reached 50 km in a single hop!"
    },
    {
      id: 3,
      code: "CASE 03",
      title: "Ally-Staging Relay Network",
      subtitle: "Calakmul \u2192 Uaxact\xFAn (~62 km Corridor)",
      originId: "calakmul",
      targetId: "uaxactun",
      targetDeliveryKg: 40,
      maxTotalPorters: 16,
      tributeBudget: 1,
      sacbeBudget: 1,
      unlockedNodes: ["calakmul", "naachtun", "el_mirador", "rio_azul", "el_tintal", "uaxactun"],
      unlockedTools: {
        manifest: true,
        sacbeUpgrade: true,
        stagingPosts: true,
        bottleneckInspector: true
      },
      briefingHtml: `To reach <strong>Uaxact\xFAn</strong>, a single porter team runs out of calories! Click an intermediate town (like <strong>Naachtun</strong> or <strong>El Mirador</strong>) and spend a <strong>Tribute Seal</strong> to build an ${termLink("staging_post", "Ally-Staging Post")}, then deliver <strong>40 kg</strong> with \u2264 <strong>16 porters</strong>.`,
      conceptWizard: {
        id: "concept_staging",
        badge: "NEW SYSTEM UNLOCKED",
        title: "Ally-Staging Posts & Relay Bottlenecks",
        summaryHtml: `When a destination sits outside your outer ring, you must establish an ${termLink("staging_post", "Ally-Staging Post")}. A staging post spawns a <strong>fresh set of range rings</strong> so a second relay team can pick up cached maize!`,
        bulletPoints: [
          'Tap any mid-route settlement and click "Establish Staging Post".',
          "Leg 1 porters stock the depot; Leg 2 porters carry food the rest of the way.",
          "Check the Relay Bottleneck Inspector: Leg 1 must carry food for BOTH legs!"
        ],
        realWorldTieIn: "Modern package delivery uses regional distribution hubs for the exact same reason: splitting one impossible trip into efficient short hops."
      },
      successNote: "Excellent diplomacy! Establishing an Ally-Staging Post reset your concentric porter rings and unlocked deep Pet\xE9n reach while keeping your porter count under budget."
    },
    {
      id: 4,
      code: "CASE 04",
      title: "Full Calakmul\u2013Tikal Supply Line",
      subtitle: "Calakmul \u2192 Tikal (~100 km Grand Campaign)",
      originId: "calakmul",
      targetId: "tikal",
      targetDeliveryKg: 50,
      maxTotalPorters: 32,
      tributeBudget: 2,
      sacbeBudget: 1,
      unlockedNodes: [
        "calakmul",
        "naachtun",
        "el_mirador",
        "rio_azul",
        "el_tintal",
        "uaxactun",
        "el_zotz",
        "tikal"
      ],
      unlockedTools: {
        manifest: true,
        sacbeUpgrade: true,
        stagingPosts: true,
        bottleneckInspector: true
      },
      briefingHtml: `The ultimate Classic Maya logistics puzzle: span the full <strong>~100 km</strong> Pet\xE9n corridor from <strong>Calakmul</strong> to <strong>Tikal</strong>! Combine up to <strong>2 Ally-Staging Posts</strong> and <strong>1 Sacbe Grant</strong> to deliver <strong>50 kg</strong> using \u2264 <strong>32 porters</strong>.`,
      conceptWizard: {
        id: "concept_campaign",
        badge: "FINAL EXPEDITION",
        title: "The Multi-Hop Supply Chain Challenge",
        summaryHtml: `Spanning 100 km without ${termLink("pack_animals", "pack animals")} requires chaining multiple allies AND choosing low-burn ${termLink("sacbe", "sacbe")} corridors. Watch your ${termLink("bottleneck", "Relay Bottleneck")}!`,
        bulletPoints: [
          "Each extra hop multiplies how many porters are needed on Leg 1.",
          "Use your Sacbe Grant on a swampy bajo or key first-leg bottleneck to slash total porters!",
          "Complete this mission to unlock the Real-World Logistics Connection report."
        ],
        realWorldTieIn: "In both ancient Maya geopolitics and modern global trade, geography and energy-per-kilometer decide which alliances matter most."
      },
      successNote: "Expedition Complete! You solved the Classic Maya Calakmul\u2013Tikal overland logistics problem and proved why alliances and limestone causeways shaped Pet\xE9n history."
    }
  ];
  var REAL_WORLD_CONNECTIONS = [
    {
      title: "Hub-and-Spoke Distribution Networks",
      ancient: "Calakmul allied with towns like Naachtun, El Mirador, and Uaxact\xFAn as maize relay depots.",
      modern: "Parcel carriers and grocery chains build regional warehouses every few hundred miles so local trucks stay inside efficient daily range rings."
    },
    {
      title: "Infrastructure Cuts Energy per Kilometer",
      ancient: "Paving a swampy bajo into a raised white limestone sacbe cut porter caloric burn by ~62%.",
      modern: "Freight rail, paved highways, and container ports reduce fuel burned per ton-kilometer, lowering food prices and emissions."
    },
    {
      title: 'The "Tyranny of Payload vs. Fuel"',
      ancient: "A human porter carrying 35 kg of maize eats their own cargo\u2014leaving 0 kg past ~46 km of jungle.",
      modern: "Space rockets face the exact same math (the Tsiolkovsky rocket equation): carrying fuel to lift more fuel is why rockets use multi-stage boosters!"
    },
    {
      title: "Emergency & Disaster-Relief Staging",
      ancient: "Rulers had to pre-stock granaries at allied staging posts before any long expedition began.",
      modern: "Red Cross and FEMA teams pre-position water, food, and generators at regional staging hubs before hurricanes hit so last-mile crews can reach cut-off towns."
    }
  ];

  // src/sim/logistics.ts
  function getNodeById(id) {
    return MAP_NODES.find((n) => n.id === id);
  }
  function findEdgeBetween(a, b) {
    return MAP_EDGES.find(
      (e) => e.from === a && e.to === b || e.from === b && e.to === a
    );
  }
  function getNeighbors(nodeId, unlockedNodes) {
    const allowed = unlockedNodes ? new Set(unlockedNodes) : null;
    const out = [];
    for (const e of MAP_EDGES) {
      let other = null;
      if (e.from === nodeId) other = e.to;
      else if (e.to === nodeId) other = e.from;
      if (other && (!allowed || allowed.has(other))) {
        out.push(other);
      }
    }
    return out;
  }
  function getEffectiveTerrain(edge, pavedEdges) {
    if (pavedEdges.has(edge.id)) return "sacbe";
    return edge.baseTerrain;
  }
  function evaluateRoute(path, stagingPosts, pavedEdges, mission) {
    const edges = [];
    for (let i = 0; i < path.length - 1; i++) {
      const e = findEdgeBetween(path[i], path[i + 1]);
      if (e) edges.push(e);
    }
    if (path.length < 2 || edges.length !== path.length - 1) {
      return {
        path,
        edges,
        totalDistanceKm: 0,
        totalCaloriesPerPorterChain: 0,
        legs: [],
        feasible: false,
        failureReason: "Select a connected settlement on the map to begin planning your route.",
        reachedTarget: false,
        netPerPorterFinalLegKg: 0,
        effectiveEndToEndPct: 0,
        totalPortersRequired: 0,
        bottleneckLegIndex: -1,
        meetsMissionGoal: false
      };
    }
    const rawLegs = [];
    let currentNodes = [path[0]];
    let currentEdges = [];
    for (let i = 0; i < edges.length; i++) {
      const nextNode = path[i + 1];
      currentNodes.push(nextNode);
      currentEdges.push(edges[i]);
      const isLast = i === edges.length - 1;
      if (isLast || stagingPosts.has(nextNode)) {
        rawLegs.push({ nodePath: currentNodes, legEdges: currentEdges });
        currentNodes = [nextNode];
        currentEdges = [];
      }
    }
    const legs = [];
    let totalDistanceKm = 0;
    let totalCaloriesPerPorterChain = 0;
    let allFeasible = true;
    let failureReason;
    for (let idx = 0; idx < rawLegs.length; idx++) {
      const rl = rawLegs[idx];
      let legDist = 0;
      let legKcal = 0;
      const terrainDist = { sacbe: 0, jungle: 0, bajo: 0 };
      for (const e of rl.legEdges) {
        const t = getEffectiveTerrain(e, pavedEdges);
        legDist += e.distanceKm;
        legKcal += e.distanceKm * TERRAIN_SPECS[t].kcalPerKmRoundTrip;
        terrainDist[t] += e.distanceKm;
      }
      const maizeBurnedKg = legKcal / MAIZE_KCAL_PER_KG;
      const netPayloadPerPorterKg = Math.max(0, PORTER_MAX_LOAD_KG - maizeBurnedKg);
      const efficiencyPct = netPayloadPerPorterKg / PORTER_MAX_LOAD_KG * 100;
      const feasible = netPayloadPerPorterKg >= 0.5;
      let dominantTerrain = "jungle";
      if (terrainDist.bajo >= terrainDist.jungle && terrainDist.bajo >= terrainDist.sacbe) {
        dominantTerrain = "bajo";
      } else if (terrainDist.sacbe >= terrainDist.jungle && terrainDist.sacbe >= terrainDist.bajo) {
        dominantTerrain = "sacbe";
      }
      if (!feasible && allFeasible) {
        allFeasible = false;
        const startName = getNodeById(rl.nodePath[0])?.name ?? rl.nodePath[0];
        const endName = getNodeById(rl.nodePath[rl.nodePath.length - 1])?.name ?? rl.nodePath[rl.nodePath.length - 1];
        failureReason = `Leg ${idx + 1} (${startName} \u2192 ${endName}, ${legDist} km) exceeds porter operational reach! Porters burn ${maizeBurnedKg.toFixed(1)} kg out of their 35 kg pack. Add an Ally-Staging Post or pave a Sacbe.`;
      }
      totalDistanceKm += legDist;
      totalCaloriesPerPorterChain += legKcal;
      legs.push({
        legIndex: idx,
        fromId: rl.nodePath[0],
        toId: rl.nodePath[rl.nodePath.length - 1],
        hubStartId: rl.nodePath[0],
        hubEndId: rl.nodePath[rl.nodePath.length - 1],
        nodePath: rl.nodePath,
        edgeIds: rl.legEdges.map((e) => e.id),
        distanceKm: legDist,
        caloricBurnKcal: legKcal,
        maizeBurnedKg,
        netPayloadPerPorterKg,
        efficiencyPct,
        feasible,
        portersNeeded: 0,
        totalMaizeLoadedKg: 0,
        deliveredKg: 0,
        dominantTerrain
      });
    }
    let totalPortersRequired = 0;
    let bottleneckLegIndex = -1;
    let maxPortersOnLeg = -1;
    if (allFeasible) {
      let requiredAtLegEndKg = mission.targetDeliveryKg;
      for (let idx = legs.length - 1; idx >= 0; idx--) {
        const leg = legs[idx];
        const porters = Math.ceil(requiredAtLegEndKg / leg.netPayloadPerPorterKg);
        leg.portersNeeded = porters;
        leg.totalMaizeLoadedKg = porters * PORTER_MAX_LOAD_KG;
        leg.deliveredKg = Number((porters * leg.netPayloadPerPorterKg).toFixed(1));
        totalPortersRequired += porters;
        if (porters > maxPortersOnLeg) {
          maxPortersOnLeg = porters;
          bottleneckLegIndex = idx;
        }
        requiredAtLegEndKg = leg.totalMaizeLoadedKg;
      }
    }
    const reachedTarget = path[path.length - 1] === mission.targetId;
    const netPerPorterFinalLegKg = legs.length > 0 ? legs[legs.length - 1].netPayloadPerPorterKg : 0;
    const firstLegLoaded = legs.length > 0 ? legs[0].totalMaizeLoadedKg : 0;
    const effectiveEndToEndPct = allFeasible && firstLegLoaded > 0 ? mission.targetDeliveryKg / firstLegLoaded * 100 : 0;
    let meetsMissionGoal = false;
    if (allFeasible && reachedTarget) {
      const underPorterCap = totalPortersRequired <= mission.maxTotalPorters;
      const meetsMinNet = mission.minNetPerPorterKg === void 0 || netPerPorterFinalLegKg >= mission.minNetPerPorterKg;
      meetsMissionGoal = underPorterCap && meetsMinNet;
      if (!underPorterCap && !failureReason) {
        failureReason = `Route works, but requires ${totalPortersRequired} porters (budget limit: ${mission.maxTotalPorters}). Try paving a Sacbe or choosing a more efficient staging hub!`;
      } else if (!meetsMinNet && !failureReason) {
        failureReason = `Net payload per porter (${netPerPorterFinalLegKg.toFixed(1)} kg) is below the ${mission.minNetPerPorterKg} kg efficiency goal. Try upgrading a trail to a Sacbe!`;
      }
    } else if (allFeasible && !reachedTarget) {
      const targetName = getNodeById(mission.targetId)?.name ?? mission.targetId;
      failureReason = `Continue extending your route until it reaches ${targetName}.`;
    }
    return {
      path,
      edges,
      totalDistanceKm,
      totalCaloriesPerPorterChain,
      legs,
      feasible: allFeasible,
      failureReason,
      reachedTarget,
      netPerPorterFinalLegKg,
      effectiveEndToEndPct,
      totalPortersRequired,
      bottleneckLegIndex,
      meetsMissionGoal
    };
  }
  function getHubRangeRingsKm(hubId, pavedEdges) {
    const connected = MAP_EDGES.filter((e) => e.from === hubId || e.to === hubId);
    const hasSacbe = connected.some((e) => getEffectiveTerrain(e, pavedEdges) === "sacbe");
    return {
      highEffKm: 23,
      // ~50% net payload in jungle
      medEffKm: 35,
      // ~25% net payload in jungle
      maxJungleKm: TERRAIN_SPECS.jungle.maxReachKm,
      // 46 km
      hasSacbe,
      maxSacbeKm: TERRAIN_SPECS.sacbe.maxReachKm
      // 84 km
    };
  }

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    bus = new eventemitter3_default();
    mission;
    path = ["calakmul"];
    stagingPosts = /* @__PURE__ */ new Set(["calakmul"]);
    pavedEdges = /* @__PURE__ */ new Set();
    selectedNodeId = null;
    tutorialHighlightNodeId = null;
    hoveredNodeId = null;
    bgImage;
    ringsGfx;
    edgesGfx;
    routeGfx;
    fxGfx;
    edgeLabels = [];
    nodeVisuals = /* @__PURE__ */ new Map();
    porterAnim = null;
    pulseTime = 0;
    resizeHandler;
    constructor() {
      super({ key: "MapScene" });
    }
    preload() {
      if (!this.textures.exists("peten_map")) {
        this.load.image("peten_map", "assets/backgrounds/peten_map.png");
      }
      if (!this.textures.exists("city_calakmul")) {
        this.load.image("city_calakmul", "assets/sprites/city_calakmul.png");
      }
      if (!this.textures.exists("city_tikal")) {
        this.load.image("city_tikal", "assets/sprites/city_tikal.png");
      }
      if (!this.textures.exists("settlement")) {
        this.load.image("settlement", "assets/sprites/settlement.png");
      }
      if (!this.textures.exists("staging_post")) {
        this.load.image("staging_post", "assets/sprites/staging_post.png");
      }
      if (!this.textures.exists("porter")) {
        this.load.image("porter", "assets/sprites/porter.png");
      }
    }
    create() {
      this.nodeVisuals.clear();
      this.edgeLabels = [];
      this.porterAnim = null;
      this.pulseTime = 0;
      this.bgImage = this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, "peten_map");
      this.bgImage.setDisplaySize(MAP_WIDTH, MAP_HEIGHT);
      this.bgImage.setDepth(0);
      this.ringsGfx = this.add.graphics().setDepth(2);
      const ringMaskShape = this.add.graphics().setVisible(false);
      ringMaskShape.fillStyle(16777215);
      ringMaskShape.fillRect(68, 52, MAP_WIDTH - 136, MAP_HEIGHT - 104);
      this.ringsGfx.setMask(ringMaskShape.createGeometryMask());
      this.edgesGfx = this.add.graphics().setDepth(4);
      this.routeGfx = this.add.graphics().setDepth(6);
      this.fxGfx = this.add.graphics().setDepth(25);
      this.buildEdgeLabels();
      this.buildNodeVisuals();
      this.updateCameraLayout(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.updateCameraLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.bus.emit("ready");
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.pulseTime += dt;
      this.drawPulseFx();
      if (this.porterAnim) {
        this.updatePorterAnim(dt);
      }
    }
    syncState(params) {
      this.mission = params.mission;
      this.path = [...params.path];
      this.stagingPosts = new Set(params.stagingPosts);
      this.pavedEdges = new Set(params.pavedEdges);
      this.selectedNodeId = params.selectedNodeId;
      this.tutorialHighlightNodeId = params.tutorialHighlightNodeId;
      this.cancelPorterAnim();
      this.redrawAll();
    }
    startPorterDispatch(evaluation) {
      this.cancelPorterAnim();
      if (this.path.length < 2) return;
      const segments = [];
      for (let li = 0; li < evaluation.legs.length; li++) {
        const leg = evaluation.legs[li];
        for (let i = 0; i < leg.nodePath.length - 1; i++) {
          const from = getNodeById(leg.nodePath[i]);
          const to = getNodeById(leg.nodePath[i + 1]);
          const edge = MAP_EDGES.find((e) => e.id === leg.edgeIds[i]);
          if (from && to && edge) {
            segments.push({ from, to, edge, legIdx: li, failed: !leg.feasible });
          }
        }
      }
      if (segments.length === 0) return;
      const startNode = segments[0].from;
      const sprite = this.add.image(startNode.x, startNode.y - 12, "porter");
      sprite.setScale(0.32);
      sprite.setDepth(30);
      const label = this.add.text(startNode.x, startNode.y - 54, "35.0 kg", {
        fontFamily: '"SpaceMono", monospace',
        fontSize: "15px",
        fontStyle: "bold",
        color: "#fef6e4",
        backgroundColor: "#1f2b24",
        padding: { x: 6, y: 3 }
      }).setOrigin(0.5, 1).setDepth(32);
      this.porterAnim = {
        sprite,
        legs: segments,
        segmentIdx: 0,
        t: 0,
        stepTimer: 0,
        evaluation,
        label
      };
    }
    isDispatching() {
      return this.porterAnim !== null;
    }
    getPorterPosition() {
      if (this.porterAnim) {
        return { x: this.porterAnim.sprite.x, y: this.porterAnim.sprite.y };
      }
      const lastId = this.path[this.path.length - 1] ?? "calakmul";
      const node = getNodeById(lastId);
      return node ? { x: node.x, y: node.y } : { x: 245, y: 220 };
    }
    cancelPorterAnim() {
      if (this.porterAnim) {
        this.porterAnim.sprite.destroy();
        this.porterAnim.label.destroy();
        this.porterAnim = null;
      }
    }
    updatePorterAnim(dt) {
      const anim = this.porterAnim;
      if (!anim) return;
      const seg = anim.legs[anim.segmentIdx];
      const speed = 1.05;
      anim.t += dt * speed;
      anim.stepTimer += dt;
      if (anim.stepTimer >= 0.24) {
        anim.stepTimer = 0;
        this.bus.emit("porterStep");
      }
      const clampedT = Math.min(1, anim.t);
      const x = import_phaser.default.Math.Linear(seg.from.x, seg.to.x, clampedT);
      const y = import_phaser.default.Math.Linear(seg.from.y, seg.to.y, clampedT);
      const bob = Math.abs(Math.sin(anim.t * Math.PI * 5)) * 6;
      anim.sprite.setPosition(x, y - 14 - bob);
      anim.sprite.setFlipX(seg.to.x < seg.from.x);
      const legEval = anim.evaluation.legs[seg.legIdx];
      if (legEval) {
        const approxRemain = Math.max(
          0,
          35 - legEval.maizeBurnedKg * (anim.segmentIdx === anim.legs.length - 1 ? clampedT : clampedT * 0.8 + 0.1)
        );
        anim.label.setPosition(x, y - 58 - bob);
        anim.label.setText(
          seg.failed && clampedT > 0.65 ? "0.0 kg \u2014 OUT OF FOOD!" : `${approxRemain.toFixed(1)} kg maize`
        );
        anim.label.setStyle({
          backgroundColor: seg.failed && clampedT > 0.65 ? "#9e2a2b" : "#1f2b24"
        });
      }
      if (anim.t >= 1) {
        if (seg.failed) {
          const evaluation = anim.evaluation;
          this.cancelPorterAnim();
          this.bus.emit("dispatchComplete", evaluation);
          return;
        }
        anim.segmentIdx++;
        anim.t = 0;
        if (anim.segmentIdx >= anim.legs.length) {
          const evaluation = anim.evaluation;
          this.cancelPorterAnim();
          this.bus.emit("dispatchComplete", evaluation);
        }
      }
    }
    buildNodeVisuals() {
      for (const node of MAP_NODES) {
        const container = this.add.container(node.x, node.y).setDepth(14);
        const halo = this.add.graphics();
        container.add(halo);
        let texKey = "settlement";
        let baseScale = 0.34;
        if (node.kind === "capital_origin") {
          texKey = "city_calakmul";
          baseScale = 0.44;
        } else if (node.kind === "capital_target") {
          texKey = "city_tikal";
          baseScale = 0.44;
        }
        const sprite = this.add.image(0, -10, texKey).setScale(baseScale);
        container.add(sprite);
        const badgeBg = this.add.graphics();
        container.add(badgeBg);
        const nameText = this.add.text(0, 44, node.name, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: "18px",
          fontStyle: "bold",
          color: "#fdf7eb",
          align: "center"
        }).setOrigin(0.5, 0.5);
        container.add(nameText);
        const tagText = this.add.text(0, 64, "", {
          fontFamily: '"SpaceMono", monospace',
          fontSize: "11px",
          fontStyle: "bold",
          color: "#f3d58d",
          align: "center"
        }).setOrigin(0.5, 0.5);
        container.add(tagText);
        const hitZone = this.add.zone(0, 0, 128, 128).setInteractive({ useHandCursor: true });
        container.add(hitZone);
        hitZone.on("pointerover", () => {
          this.hoveredNodeId = node.id;
          sprite.setScale(baseScale * 1.08);
        });
        hitZone.on("pointerout", () => {
          if (this.hoveredNodeId === node.id) this.hoveredNodeId = null;
          sprite.setScale(baseScale);
        });
        hitZone.on("pointerdown", () => {
          this.bus.emit("nodeClicked", node.id);
        });
        this.nodeVisuals.set(node.id, {
          node,
          container,
          sprite,
          halo,
          badgeBg,
          nameText,
          tagText,
          hitZone
        });
      }
    }
    buildEdgeLabels() {
      for (const edge of MAP_EDGES) {
        const a = getNodeById(edge.from);
        const b = getNodeById(edge.to);
        if (!a || !b) continue;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const container = this.add.container(mx, my).setDepth(10);
        const bg = this.add.graphics();
        const label = this.add.text(0, 0, "", {
          fontFamily: '"SpaceMono", monospace',
          fontSize: "12px",
          fontStyle: "bold",
          color: "#fdf6e3",
          align: "center"
        }).setOrigin(0.5, 0.5);
        const hit = this.add.zone(0, 0, 96, 36).setInteractive({ useHandCursor: true });
        hit.on("pointerdown", () => {
          this.bus.emit("edgeClicked", edge.id);
        });
        container.add([bg, label, hit]);
        container.setData("edge", edge);
        container.setData("bg", bg);
        container.setData("label", label);
        this.edgeLabels.push(container);
      }
    }
    redrawAll() {
      if (!this.mission) return;
      const unlocked = new Set(this.mission.unlockedNodes);
      const evaluation = evaluateRoute(
        this.path,
        this.stagingPosts,
        this.pavedEdges,
        this.mission
      );
      this.drawConcentricRings(unlocked);
      this.drawEdges(unlocked);
      this.drawPlannedRoute(evaluation);
      this.updateNodesVisuals(unlocked);
    }
    drawConcentricRings(unlocked) {
      this.ringsGfx.clear();
      for (const hubId of this.stagingPosts) {
        if (!unlocked.has(hubId)) continue;
        const hub = getNodeById(hubId);
        if (!hub) continue;
        const rings = getHubRangeRingsKm(hubId, this.pavedEdges);
        const r1 = rings.highEffKm * PX_PER_KM;
        this.ringsGfx.fillStyle(2788470, 0.08);
        this.ringsGfx.fillCircle(hub.x, hub.y, r1);
        this.ringsGfx.lineStyle(2, 2788470, 0.55);
        this.ringsGfx.strokeCircle(hub.x, hub.y, r1);
        const r2 = rings.medEffKm * PX_PER_KM;
        this.ringsGfx.fillStyle(13210670, 0.045);
        this.ringsGfx.fillCircle(hub.x, hub.y, r2);
        this.ringsGfx.lineStyle(2, 13210670, 0.5);
        this.ringsGfx.strokeCircle(hub.x, hub.y, r2);
        const r3 = rings.maxJungleKm * PX_PER_KM;
        this.drawDashedCircle(this.ringsGfx, hub.x, hub.y, r3, 12866357, 0.78, 3, 44);
        if (rings.hasSacbe) {
          const rSacbe = rings.maxSacbeKm * PX_PER_KM;
          this.drawDashedCircle(this.ringsGfx, hub.x, hub.y, rSacbe, 15918276, 0.42, 2, 64);
        }
      }
    }
    drawDashedCircle(gfx, cx, cy, radius, color, alpha, lineWidth, segments) {
      gfx.lineStyle(lineWidth, color, alpha);
      const step = Math.PI * 2 / segments;
      for (let i = 0; i < segments; i += 2) {
        const a0 = i * step;
        const a1 = (i + 1) * step;
        gfx.beginPath();
        gfx.arc(cx, cy, radius, a0, a1, false);
        gfx.strokePath();
      }
    }
    drawEdges(unlocked) {
      this.edgesGfx.clear();
      for (const container of this.edgeLabels) {
        const edge = container.getData("edge");
        const bg = container.getData("bg");
        const label = container.getData("label");
        const visible = unlocked.has(edge.from) && unlocked.has(edge.to);
        container.setVisible(visible);
        if (!visible) continue;
        const a = getNodeById(edge.from);
        const b = getNodeById(edge.to);
        const terrain = getEffectiveTerrain(edge, this.pavedEdges);
        const spec = TERRAIN_SPECS[terrain];
        if (terrain === "sacbe") {
          this.edgesGfx.lineStyle(11, 4932148, 0.75);
          this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
          this.edgesGfx.lineStyle(7, 16051158, 0.96);
          this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
        } else if (terrain === "jungle") {
          this.edgesGfx.lineStyle(7, 1783336, 0.6);
          this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
          this.edgesGfx.lineStyle(4, 4886373, 0.85);
          this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
        } else {
          this.edgesGfx.lineStyle(8, 2506562, 0.65);
          this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
          this.edgesGfx.lineStyle(4, 7117728, 0.9);
          this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
        }
        const canPave = this.mission.unlockedTools.sacbeUpgrade && edge.upgradableToSacbe && terrain !== "sacbe";
        const pillText = `${edge.distanceKm}km ${spec.shortLabel}${canPave ? " \u2692" : ""}`;
        label.setText(pillText);
        const padX = 8;
        const padY = 4;
        const w = label.width + padX * 2;
        const h = label.height + padY * 2;
        bg.clear();
        const fillCol = terrain === "sacbe" ? 3879718 : terrain === "bajo" ? 2112320 : 1979688;
        const strokeCol = terrain === "sacbe" ? 15918276 : terrain === "bajo" ? 8172988 : 7191431;
        bg.fillStyle(fillCol, 0.9);
        bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
        bg.lineStyle(1.5, strokeCol, 0.9);
        bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);
      }
    }
    drawPlannedRoute(evaluation) {
      this.routeGfx.clear();
      if (this.path.length < 2) return;
      for (const leg of evaluation.legs) {
        const color = leg.feasible ? 16103227 : 14239803;
        for (let i = 0; i < leg.nodePath.length - 1; i++) {
          const a = getNodeById(leg.nodePath[i]);
          const b = getNodeById(leg.nodePath[i + 1]);
          if (!a || !b) continue;
          this.routeGfx.lineStyle(14, color, 0.25);
          this.routeGfx.lineBetween(a.x, a.y, b.x, b.y);
          this.routeGfx.lineStyle(5, color, 0.95);
          this.routeGfx.lineBetween(a.x, a.y, b.x, b.y);
          const mx = import_phaser.default.Math.Linear(a.x, b.x, 0.62);
          const my = import_phaser.default.Math.Linear(a.y, b.y, 0.62);
          const angle = Math.atan2(b.y - a.y, b.x - a.x);
          const head = 13;
          this.routeGfx.fillStyle(color, 1);
          this.routeGfx.fillTriangle(
            mx + Math.cos(angle) * head,
            my + Math.sin(angle) * head,
            mx + Math.cos(angle + 2.45) * head,
            my + Math.sin(angle + 2.45) * head,
            mx + Math.cos(angle - 2.45) * head,
            my + Math.sin(angle - 2.45) * head
          );
        }
      }
    }
    updateNodesVisuals(unlocked) {
      const lastInPath = this.path[this.path.length - 1];
      const nextReachable = new Set(getNeighbors(lastInPath, this.mission.unlockedNodes));
      for (const [id, vis] of this.nodeVisuals.entries()) {
        const isUnlocked = unlocked.has(id);
        vis.container.setVisible(isUnlocked);
        if (!isUnlocked) continue;
        const isStaging = this.stagingPosts.has(id) && vis.node.kind === "settlement";
        const isOrigin = id === this.mission.originId;
        const isTarget = id === this.mission.targetId;
        const isInPath = this.path.includes(id);
        const isNextCandidate = nextReachable.has(id) && !isInPath;
        const isSelected = this.selectedNodeId === id;
        if (vis.node.kind === "settlement") {
          const wantKey = isStaging ? "staging_post" : "settlement";
          if (vis.sprite.texture.key !== wantKey) {
            vis.sprite.setTexture(wantKey);
          }
        }
        vis.halo.clear();
        if (isSelected) {
          vis.halo.lineStyle(4, 16240736, 0.95);
          vis.halo.strokeCircle(0, -4, 54);
        } else if (isTarget) {
          vis.halo.lineStyle(4, 14703940, 0.9);
          vis.halo.strokeCircle(0, -4, 58);
        } else if (isStaging) {
          vis.halo.lineStyle(3.5, 3518610, 0.95);
          vis.halo.strokeCircle(0, -4, 48);
        } else if (isNextCandidate) {
          vis.halo.lineStyle(3, 16103227, 0.72);
          vis.halo.strokeCircle(0, -4, 46);
        }
        let tag = "";
        if (isOrigin) tag = "ORIGIN HUB";
        else if (isTarget) tag = "TARGET GOAL";
        else if (isStaging) tag = "ALLY STAGING POST";
        else if (isInPath) tag = "WAYPOINT";
        else if (isNextCandidate) tag = "TAP TO ROUTE";
        vis.tagText.setText(tag);
        const w = Math.max(vis.nameText.width, vis.tagText.width) + 22;
        const h = tag ? 42 : 26;
        vis.badgeBg.clear();
        vis.badgeBg.fillStyle(1778718, 0.88);
        vis.badgeBg.fillRoundedRect(-w / 2, 31, w, h, 8);
        vis.badgeBg.lineStyle(
          1.5,
          isTarget ? 14703940 : isStaging ? 3518610 : isInPath ? 16103227 : 11903357,
          0.9
        );
        vis.badgeBg.strokeRoundedRect(-w / 2, 31, w, h, 8);
      }
    }
    drawPulseFx() {
      this.fxGfx.clear();
      if (!this.mission) return;
      const pulse = (Math.sin(this.pulseTime * 3.5) + 1) / 2;
      const highlightId = this.tutorialHighlightNodeId ?? this.mission.targetId;
      const node = getNodeById(highlightId);
      if (!node) return;
      if (!this.mission.unlockedNodes.includes(highlightId)) return;
      const r = 52 + pulse * 14;
      const col = this.tutorialHighlightNodeId ? 16240736 : 14703940;
      this.fxGfx.lineStyle(3, col, 0.75 - pulse * 0.45);
      this.fxGfx.strokeCircle(node.x, node.y - 4, r);
    }
    updateCameraLayout(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam) return;
      const isPortrait = viewH > viewW;
      const padX = isPortrait ? 40 : 120;
      const padY = isPortrait ? 190 : 150;
      const zoomX = viewW / (MAP_WIDTH + padX);
      const zoomY = viewH / (MAP_HEIGHT + padY);
      const zoom = Math.max(0.24, Math.min(zoomX, zoomY));
      cam.setZoom(zoom);
      cam.centerOn(MAP_WIDTH / 2, MAP_HEIGHT / 2 + (isPortrait ? 10 : 18));
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    scene;
    audio;
    progress;
    callbacks;
    screen = "title";
    currentMission = MISSIONS[0];
    path = ["calakmul"];
    stagingPosts = /* @__PURE__ */ new Set(["calakmul"]);
    pavedEdges = /* @__PURE__ */ new Set();
    selectedNodeId = null;
    score = 0;
    tutorialIndex = -1;
    // 0..2 while active
    activeDrawer = "none";
    toastTimer = null;
    // DOM Elements
    elTitleOverlay;
    elHudRoot;
    elMissionCode;
    elMissionTitle;
    elMissionObjective;
    elBudgetBadges;
    elMuteBtn;
    elRouteBar;
    elRouteSummary;
    elDispatchBtn;
    elResetBtn;
    elNodeCard;
    elTutorialCard;
    elModalBackdrop;
    elModalContent;
    elGlossaryPopover;
    elToast;
    elToolsRow;
    constructor(scene, audio, progress, callbacks) {
      this.scene = scene;
      this.audio = audio;
      this.progress = progress;
      this.callbacks = callbacks;
      this.cacheDom();
      this.bindDomEvents();
      this.bindSceneEvents();
      const startMission = MISSIONS.find((m) => m.id === progress.currentMissionId) ?? MISSIONS[0];
      this.loadMission(startMission.id, false);
      this.updateMuteLabel();
    }
    cacheDom() {
      const req = (id) => {
        const el = document.getElementById(id);
        if (!el) throw new Error(`Missing DOM element #${id}`);
        return el;
      };
      this.elTitleOverlay = req("title-overlay");
      this.elHudRoot = req("hud-root");
      this.elMissionCode = req("hud-mission-code");
      this.elMissionTitle = req("hud-mission-title");
      this.elMissionObjective = req("hud-mission-objective");
      this.elBudgetBadges = req("hud-budget-badges");
      this.elMuteBtn = req("btn-mute");
      this.elRouteBar = req("route-bar");
      this.elRouteSummary = req("route-summary");
      this.elDispatchBtn = req("btn-dispatch");
      this.elResetBtn = req("btn-reset");
      this.elNodeCard = req("node-inspector");
      this.elTutorialCard = req("tutorial-card");
      this.elModalBackdrop = req("modal-backdrop");
      this.elModalContent = req("modal-content");
      this.elGlossaryPopover = req("glossary-popover");
      this.elToast = req("toast-banner");
      this.elToolsRow = req("tools-row");
    }
    bindDomEvents() {
      const startBtn = document.getElementById("btn-start");
      startBtn?.addEventListener("click", () => this.startGame());
      this.elMuteBtn.addEventListener("click", () => {
        this.audio.toggleMute();
        this.updateMuteLabel();
      });
      this.elResetBtn.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.resetCurrentMissionState();
      });
      this.elDispatchBtn.addEventListener("click", () => {
        this.handleDispatch();
      });
      document.getElementById("btn-missions")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.openMissionsModal();
      });
      document.getElementById("btn-glossary")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.openGlossaryModal();
      });
      document.getElementById("btn-manifest")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.openManifestModal();
      });
      document.getElementById("btn-relay")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.openRelayModal();
      });
      document.getElementById("btn-realworld")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.openRealWorldModal();
      });
      document.addEventListener("click", (ev) => {
        const target = ev.target;
        const termBtn = target?.closest?.(".glossary-term");
        if (termBtn) {
          ev.stopPropagation();
          const key = termBtn.dataset.term;
          if (key && GLOSSARY[key]) {
            this.audio.playSfx("click");
            this.showGlossaryPopover(key);
          }
          return;
        }
        if (!this.elGlossaryPopover.classList.contains("hidden") && !target?.closest?.("#glossary-popover")) {
          this.elGlossaryPopover.classList.add("hidden");
        }
      });
      this.elModalBackdrop.addEventListener("click", (ev) => {
        if (ev.target === this.elModalBackdrop) {
          this.closeModal();
        }
      });
    }
    bindSceneEvents() {
      this.scene.bus.on("nodeClicked", (nodeId) => this.handleNodeClick(nodeId));
      this.scene.bus.on("edgeClicked", (edgeId) => this.handleEdgeClick(edgeId));
      this.scene.bus.on("porterStep", () => {
        this.audio.playSfx("step", { volume: 0.4, jitter: 0.14 });
      });
      this.scene.bus.on("dispatchComplete", (evaluation) => {
        this.handleDispatchComplete(evaluation);
      });
    }
    startGame() {
      this.audio.unlockAndStart();
      this.audio.playSfx("dispatch");
      this.screen = "playing";
      this.elTitleOverlay.classList.add("hidden");
      this.elHudRoot.classList.remove("hidden");
      if (!this.progress.tutorialDone && this.currentMission.id === 1) {
        this.tutorialIndex = 0;
        this.renderTutorial();
      } else {
        this.maybeShowConceptWizard(this.currentMission);
      }
      this.syncMap();
      this.renderHud();
      this.callbacks.onStateChange();
    }
    loadMission(missionId, showWizard = true) {
      const mission = MISSIONS.find((m) => m.id === missionId) ?? MISSIONS[0];
      this.currentMission = mission;
      this.progress.currentMissionId = mission.id;
      this.resetCurrentMissionState(false);
      if (mission.id !== 1 || !showWizard) {
        this.tutorialIndex = -1;
        this.elTutorialCard.classList.add("hidden");
      }
      if (showWizard && this.screen === "playing") {
        if (mission.id === 1 && !this.progress.tutorialDone) {
          this.tutorialIndex = 0;
          this.renderTutorial();
        } else {
          this.tutorialIndex = -1;
          this.elTutorialCard.classList.add("hidden");
          this.maybeShowConceptWizard(mission);
        }
      }
      this.syncMap();
      this.renderHud();
      this.callbacks.onSaveProgress();
      this.callbacks.onStateChange();
    }
    resetCurrentMissionState(redraw = true) {
      this.path = [this.currentMission.originId];
      this.stagingPosts = /* @__PURE__ */ new Set([this.currentMission.originId]);
      this.pavedEdges = /* @__PURE__ */ new Set();
      this.selectedNodeId = null;
      this.elNodeCard.classList.add("hidden");
      if (redraw) {
        this.syncMap();
        this.renderHud();
        this.callbacks.onStateChange();
      }
    }
    handleNodeClick(nodeId) {
      if (this.screen !== "playing" || this.scene.isDispatching()) return;
      if (!this.currentMission.unlockedNodes.includes(nodeId)) return;
      this.selectedNodeId = nodeId;
      const lastId = this.path[this.path.length - 1];
      if (nodeId === lastId && this.path.length > 1) {
        this.audio.playSfx("click");
      } else if (this.path.includes(nodeId)) {
        const idx = this.path.indexOf(nodeId);
        this.path = this.path.slice(0, idx + 1);
        this.audio.playSfx("click");
      } else {
        const edge = findEdgeBetween(lastId, nodeId);
        if (edge) {
          this.path.push(nodeId);
          this.audio.playSfx("waypoint");
          if (this.tutorialIndex === 2 && nodeId === "naachtun") {
            this.showToast("Route connected to Naachtun! Now press Dispatch Porters.");
          }
        } else {
          this.audio.playSfx("click");
          const lastName = getNodeById(lastId)?.name ?? lastId;
          const clickedName = getNodeById(nodeId)?.name ?? nodeId;
          this.showToast(
            `${clickedName} is not directly connected to ${lastName}. Tap an adjacent glowing settlement first!`
          );
        }
      }
      this.syncMap();
      this.renderHud();
      this.renderNodeInspector(nodeId);
      this.callbacks.onStateChange();
    }
    handleEdgeClick(edgeId) {
      if (this.screen !== "playing" || this.scene.isDispatching()) return;
      const edge = MAP_EDGES.find((e) => e.id === edgeId);
      if (!edge) return;
      const terrain = getEffectiveTerrain(edge, this.pavedEdges);
      const fromName = getNodeById(edge.from)?.name ?? edge.from;
      const toName = getNodeById(edge.to)?.name ?? edge.to;
      if (!this.currentMission.unlockedTools.sacbeUpgrade) {
        this.audio.playSfx("click");
        this.showToast(
          `${fromName} \u2194 ${toName}: ${edge.distanceKm} km ${TERRAIN_SPECS[terrain].label} (${TERRAIN_SPECS[terrain].kcalPerKmRoundTrip.toLocaleString()} kcal/km).`
        );
        return;
      }
      if (!edge.upgradableToSacbe) {
        this.audio.playSfx("click");
        this.showToast(`${fromName} \u2194 ${toName} is already an ancient paved Sacbe!`);
        return;
      }
      if (this.pavedEdges.has(edge.id)) {
        this.pavedEdges.delete(edge.id);
        this.audio.playSfx("click");
        this.showToast(`Removed Sacbe paving from ${fromName} \u2194 ${toName}. Grant refunded.`);
      } else {
        const remaining = this.currentMission.sacbeBudget - this.pavedEdges.size;
        if (remaining <= 0) {
          this.audio.playSfx("fail");
          this.showToast(
            "No Sacbe Grants left! Tap an already-paved trail to refund its grant, or press Reset."
          );
          return;
        }
        this.pavedEdges.add(edge.id);
        this.audio.playSfx("sacbe");
        this.showToast(
          `Paved ${fromName} \u2194 ${toName} into a white limestone Sacbe! Caloric burn dropped to 1,500 kcal/km.`
        );
      }
      this.syncMap();
      this.renderHud();
      this.callbacks.onStateChange();
    }
    toggleStagingPost(nodeId) {
      if (!this.currentMission.unlockedTools.stagingPosts) return;
      const node = getNodeById(nodeId);
      if (!node || node.kind !== "settlement") return;
      if (this.stagingPosts.has(nodeId)) {
        this.stagingPosts.delete(nodeId);
        this.audio.playSfx("click");
        this.showToast(`Closed staging post at ${node.name}. Tribute Seal refunded.`);
      } else {
        const usedSeals = this.stagingPosts.size - 1;
        if (usedSeals >= this.currentMission.tributeBudget) {
          this.audio.playSfx("fail");
          this.showToast(
            "All Tribute Seals are in use! Close another staging post first to reassign it."
          );
          return;
        }
        this.stagingPosts.add(nodeId);
        this.audio.playSfx("staging");
        this.showToast(
          `Ally-Staging Post established at ${node.name}! New concentric porter-range rings unlocked.`
        );
      }
      this.syncMap();
      this.renderHud();
      this.renderNodeInspector(nodeId);
      this.callbacks.onStateChange();
    }
    handleDispatch() {
      if (this.scene.isDispatching()) return;
      const evaluation = evaluateRoute(
        this.path,
        this.stagingPosts,
        this.pavedEdges,
        this.currentMission
      );
      if (this.path.length < 2) {
        this.audio.playSfx("fail");
        this.showToast("Tap at least one connected settlement on the map before dispatching!");
        return;
      }
      this.audio.playSfx("dispatch");
      this.elNodeCard.classList.add("hidden");
      this.elDispatchBtn.disabled = true;
      this.elDispatchBtn.textContent = "Marching...";
      this.scene.startPorterDispatch(evaluation);
      this.callbacks.onStateChange();
    }
    handleDispatchComplete(evaluation) {
      this.elDispatchBtn.disabled = false;
      this.elDispatchBtn.textContent = "Dispatch Porters";
      if (evaluation.meetsMissionGoal) {
        this.audio.playSfx("success");
        if (!this.progress.completedMissions.includes(this.currentMission.id)) {
          this.progress.completedMissions.push(this.currentMission.id);
        }
        const prevBest = this.progress.bestPortersByMission[String(this.currentMission.id)];
        if (!prevBest || evaluation.totalPortersRequired < prevBest) {
          this.progress.bestPortersByMission[String(this.currentMission.id)] = evaluation.totalPortersRequired;
        }
        if (this.currentMission.id === 1 && !this.progress.tutorialDone) {
          this.progress.tutorialDone = true;
          this.tutorialIndex = -1;
          this.elTutorialCard.classList.add("hidden");
        }
        this.score = this.progress.completedMissions.length * 250 + Math.max(0, 100 - evaluation.totalPortersRequired * 2);
        this.callbacks.onSaveProgress();
        this.openMissionSuccessModal(evaluation);
      } else {
        this.audio.playSfx("fail");
        this.openDispatchFeedbackModal(evaluation);
      }
      this.renderHud();
      this.callbacks.onStateChange();
    }
    syncMap() {
      const tutHighlight = this.tutorialIndex >= 0 && this.tutorialIndex < TUTORIAL_STEPS.length ? TUTORIAL_STEPS[this.tutorialIndex].highlightNodeId ?? null : null;
      this.scene.syncState({
        mission: this.currentMission,
        path: this.path,
        stagingPosts: this.stagingPosts,
        pavedEdges: this.pavedEdges,
        selectedNodeId: this.selectedNodeId,
        tutorialHighlightNodeId: tutHighlight
      });
    }
    renderHud() {
      const m = this.currentMission;
      const evaluation = evaluateRoute(this.path, this.stagingPosts, this.pavedEdges, m);
      this.elMissionCode.textContent = m.code;
      this.elMissionTitle.textContent = m.title;
      this.elMissionObjective.innerHTML = m.briefingHtml;
      const sealsLeft = Math.max(0, m.tributeBudget - (this.stagingPosts.size - 1));
      const sacbeLeft = Math.max(0, m.sacbeBudget - this.pavedEdges.size);
      const badges = [];
      badges.push(
        `<span class="badge badge-goal">Goal: ${m.targetDeliveryKg} kg (\u2264${m.maxTotalPorters} porters)</span>`
      );
      if (m.unlockedTools.sacbeUpgrade) {
        badges.push(`<span class="badge badge-sacbe">Sacbe Grants: ${sacbeLeft}/${m.sacbeBudget}</span>`);
      }
      if (m.unlockedTools.stagingPosts) {
        badges.push(`<span class="badge badge-ally">Tribute Seals: ${sealsLeft}/${m.tributeBudget}</span>`);
      }
      this.elBudgetBadges.innerHTML = badges.join("");
      const btnManifest = document.getElementById("btn-manifest");
      const btnRelay = document.getElementById("btn-relay");
      const btnRealWorld = document.getElementById("btn-realworld");
      btnManifest?.classList.toggle("hidden", !m.unlockedTools.manifest);
      btnRelay?.classList.toggle("hidden", !m.unlockedTools.bottleneckInspector);
      btnRealWorld?.classList.toggle(
        "hidden",
        !this.progress.completedMissions.includes(4) && m.id < 4
      );
      this.elToolsRow.classList.remove("hidden");
      const pathNames = this.path.map((id) => getNodeById(id)?.name ?? id).join(" \u2192 ");
      if (this.path.length < 2) {
        this.elRouteSummary.innerHTML = `
        <div class="route-path"><strong>Route:</strong> ${pathNames} <span class="muted">(Tap an adjacent settlement to extend)</span></div>
        <div class="route-metrics">
          <span>Pack: <strong>${PORTER_MAX_LOAD_KG} kg</strong> maize</span>
          <span>\u2022</span>
          <span>Tap ${termLink("operational_reach", "range rings")} & terms for plain-English definitions</span>
        </div>
      `;
      } else {
        const statusCls = evaluation.meetsMissionGoal ? "status-ok" : evaluation.feasible ? "status-warn" : "status-bad";
        const statusLabel = evaluation.meetsMissionGoal ? "Goal Ready" : evaluation.feasible ? evaluation.reachedTarget ? "Over Budget" : "In Progress" : "Out of Reach";
        this.elRouteSummary.innerHTML = `
        <div class="route-path">
          <strong>Route:</strong> ${pathNames}
          <span class="pill ${statusCls}">${statusLabel}</span>
        </div>
        <div class="route-metrics">
          <span>Dist: <strong>${evaluation.totalDistanceKm} km</strong></span>
          <span>Legs: <strong>${evaluation.legs.length}</strong></span>
          <span>Final Net/Porter: <strong>${evaluation.netPerPorterFinalLegKg.toFixed(1)} kg</strong></span>
          <span>Porters Needed: <strong>${evaluation.feasible ? evaluation.totalPortersRequired : "\u221E"}</strong> / ${m.maxTotalPorters}</span>
        </div>
      `;
      }
      this.elDispatchBtn.disabled = this.path.length < 2 || this.scene.isDispatching();
    }
    renderNodeInspector(nodeId) {
      const node = getNodeById(nodeId);
      if (!node) {
        this.elNodeCard.classList.add("hidden");
        return;
      }
      const isStaging = this.stagingPosts.has(nodeId);
      const canStage = this.currentMission.unlockedTools.stagingPosts && node.kind === "settlement";
      const neighbors = getNeighbors(nodeId, this.currentMission.unlockedNodes);
      const edgeButtonsHtml = this.currentMission.unlockedTools.sacbeUpgrade ? neighbors.map((nid) => {
        const e = findEdgeBetween(nodeId, nid);
        if (!e) return "";
        const t = getEffectiveTerrain(e, this.pavedEdges);
        const otherName = getNodeById(nid)?.name ?? nid;
        if (!e.upgradableToSacbe) {
          return `<div class="edge-mini">Road to ${otherName} (${e.distanceKm} km): <strong>Ancient Sacbe</strong></div>`;
        }
        const isPaved = this.pavedEdges.has(e.id);
        return `
              <button type="button" class="btn btn-sm ${isPaved ? "btn-secondary" : "btn-sacbe"}" data-pave-edge="${e.id}">
                ${isPaved ? `Refund Sacbe (${otherName})` : `Pave Sacbe \u2192 ${otherName} (${e.distanceKm} km ${TERRAIN_SPECS[t].shortLabel})`}
              </button>
            `;
      }).join("") : "";
      this.elNodeCard.innerHTML = `
      <div class="card-header">
        <div>
          <div class="card-kicker">${node.mayaTitle}</div>
          <h3 class="card-title">${node.name}</h3>
        </div>
        <button type="button" class="btn-icon" id="btn-close-inspector" aria-label="Close">\u2715</button>
      </div>
      <p class="card-body">${node.description}</p>
      <div class="card-actions">
        ${canStage ? `<button type="button" class="btn ${isStaging ? "btn-secondary" : "btn-primary"}" id="btn-toggle-staging">
                ${isStaging ? "Close Ally-Staging Post (Refund Seal)" : "Establish Ally-Staging Post (1 Seal)"}
              </button>` : ""}
        ${edgeButtonsHtml}
      </div>
    `;
      this.elNodeCard.classList.remove("hidden");
      document.getElementById("btn-close-inspector")?.addEventListener("click", () => {
        this.elNodeCard.classList.add("hidden");
        this.selectedNodeId = null;
        this.syncMap();
      });
      document.getElementById("btn-toggle-staging")?.addEventListener("click", () => {
        this.toggleStagingPost(nodeId);
      });
      this.elNodeCard.querySelectorAll("[data-pave-edge]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const edgeId = btn.dataset.paveEdge;
          if (edgeId) {
            this.handleEdgeClick(edgeId);
            this.renderNodeInspector(nodeId);
          }
        });
      });
    }
    renderTutorial() {
      if (this.tutorialIndex < 0 || this.tutorialIndex >= TUTORIAL_STEPS.length) {
        this.elTutorialCard.classList.add("hidden");
        this.syncMap();
        return;
      }
      const step = TUTORIAL_STEPS[this.tutorialIndex];
      const isLast = this.tutorialIndex === TUTORIAL_STEPS.length - 1;
      this.elTutorialCard.innerHTML = `
      <div class="tut-kicker">INTERACTIVE TUTORIAL \u2022 STEP ${this.tutorialIndex + 1} OF ${TUTORIAL_STEPS.length}</div>
      <h3 class="tut-title">${step.title}</h3>
      <p class="tut-body">${step.bodyHtml}</p>
      <div class="tut-footer">
        <span class="tut-hint">${step.hint}</span>
        <div class="tut-btns">
          <button type="button" class="btn btn-sm btn-secondary" id="btn-tut-skip">Skip</button>
          <button type="button" class="btn btn-sm btn-primary" id="btn-tut-next">${isLast ? "Got It!" : "Next \u2192"}</button>
        </div>
      </div>
    `;
      this.elTutorialCard.classList.remove("hidden");
      document.getElementById("btn-tut-skip")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.progress.tutorialDone = true;
        this.tutorialIndex = -1;
        this.elTutorialCard.classList.add("hidden");
        this.callbacks.onSaveProgress();
        this.syncMap();
      });
      document.getElementById("btn-tut-next")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        if (isLast) {
          this.progress.tutorialDone = true;
          this.tutorialIndex = -1;
          this.elTutorialCard.classList.add("hidden");
          this.callbacks.onSaveProgress();
        } else {
          this.tutorialIndex++;
          this.renderTutorial();
        }
        this.syncMap();
      });
      this.syncMap();
    }
    maybeShowConceptWizard(mission) {
      const wiz = mission.conceptWizard;
      if (this.progress.seenConcepts.includes(wiz.id)) return;
      this.progress.seenConcepts.push(wiz.id);
      this.callbacks.onSaveProgress();
      this.openModal(`
      <div class="modal-kicker">${wiz.badge}</div>
      <h2 class="modal-title">${wiz.title}</h2>
      <p class="modal-lead">${wiz.summaryHtml}</p>
      <ul class="modal-list">
        ${wiz.bulletPoints.map((b) => `<li>${b}</li>`).join("")}
      </ul>
      <div class="callout-box">
        <strong>Real-World Connection:</strong> ${wiz.realWorldTieIn}
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Start Investigation</button>
      </div>
    `);
    }
    openMissionSuccessModal(evaluation) {
      const nextMission = MISSIONS.find((m) => m.id === this.currentMission.id + 1);
      const isFinal = this.currentMission.id === 4;
      this.openModal(`
      <div class="modal-kicker success-kicker">EXPEDITION VERIFIED \u2022 ${this.currentMission.code}</div>
      <h2 class="modal-title">${this.currentMission.title} Complete!</h2>
      <p class="modal-lead">${this.currentMission.successNote}</p>
      <div class="stats-grid">
        <div class="stat-box"><span>Total Distance</span><strong>${evaluation.totalDistanceKm} km</strong></div>
        <div class="stat-box"><span>Relay Legs</span><strong>${evaluation.legs.length}</strong></div>
        <div class="stat-box"><span>Porters Used</span><strong>${evaluation.totalPortersRequired} / ${this.currentMission.maxTotalPorters}</strong></div>
        <div class="stat-box"><span>End-to-End Yield</span><strong>${evaluation.effectiveEndToEndPct.toFixed(0)}%</strong></div>
      </div>
      <div class="modal-actions">
        ${isFinal ? `<button type="button" class="btn btn-primary" id="btn-open-realworld">View Real-World Logistics Report</button>` : nextMission ? `<button type="button" class="btn btn-primary" id="btn-next-mission">Next Case: ${nextMission.title} \u2192</button>` : ""}
        <button type="button" class="btn btn-secondary" id="btn-modal-close">Keep Exploring Map</button>
      </div>
    `);
      document.getElementById("btn-next-mission")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.closeModal();
        if (nextMission) this.loadMission(nextMission.id, true);
      });
      document.getElementById("btn-open-realworld")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.openRealWorldModal();
      });
    }
    openDispatchFeedbackModal(evaluation) {
      this.openModal(`
      <div class="modal-kicker warn-kicker">SUPPLY LIMIT REACHED</div>
      <h2 class="modal-title">Caravan Could Not Complete Goal</h2>
      <p class="modal-lead">${evaluation.failureReason ?? "Adjust your route, pave a Sacbe, or add an Ally-Staging Post."}</p>
      <div class="callout-box">
        <strong>Researcher Tip:</strong> Check the dashed terracotta ${termLink("operational_reach", "Operational Reach")} ring around each hub. If your next hop crosses outside the ring, porters eat all 35 kg of maize before returning!
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Revise Supply Plan</button>
      </div>
    `);
    }
    openManifestModal() {
      this.activeDrawer = "manifest";
      const rows = Object.values(TERRAIN_SPECS).map(
        (t) => `
        <tr>
          <td><span class="swatch" style="background:${t.cssColor}"></span> <strong>${t.label}</strong></td>
          <td class="mono">${t.kcalPerKmRoundTrip.toLocaleString()} kcal</td>
          <td class="mono">${t.maizeKgPerKm.toFixed(2)} kg</td>
          <td class="mono">${t.maxReachKm} km</td>
        </tr>
      `
      ).join("");
      this.openModal(`
      <div class="modal-kicker">RESEARCHER FIELD TOOL</div>
      <h2 class="modal-title">Supply Manifest & Caloric-Efficiency Table</h2>
      <p class="modal-lead">Each human porter carries <strong>35 kg of dried maize</strong> (126,000 kcal) using a ${termLink("mecapal", "mecapal")}. Compare how terrain changes ${termLink("caloric_burn", "caloric burn")} per round-trip kilometer:</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Terrain Type</th>
              <th>Burn / km</th>
              <th>Maize / km</th>
              <th>Max Reach (0 kg left)</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="modal-note">Tip: Click any trail badge marked <strong>\u2692</strong> on the map to pave it into a white limestone ${termLink("sacbe", "Sacbe")} when you have a Sacbe Grant!</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Close Manifest</button>
      </div>
    `);
    }
    openRelayModal() {
      this.activeDrawer = "relay";
      const evaluation = evaluateRoute(
        this.path,
        this.stagingPosts,
        this.pavedEdges,
        this.currentMission
      );
      const legRows = evaluation.legs.length === 0 ? `<tr><td colspan="5">No route plotted yet. Click settlements on the map to build a relay chain.</td></tr>` : evaluation.legs.map((leg, i) => {
        const fromName = getNodeById(leg.hubStartId)?.name ?? leg.hubStartId;
        const toName = getNodeById(leg.hubEndId)?.name ?? leg.hubEndId;
        const isBottleneck = i === evaluation.bottleneckLegIndex && evaluation.legs.length > 1;
        return `
                <tr class="${!leg.feasible ? "row-fail" : isBottleneck ? "row-bottleneck" : ""}">
                  <td><strong>Leg ${i + 1}:</strong> ${fromName} \u2192 ${toName} ${isBottleneck ? '<span class="pill status-warn">Bottleneck</span>' : ""}</td>
                  <td class="mono">${leg.distanceKm} km</td>
                  <td class="mono">${leg.maizeBurnedKg.toFixed(1)} kg</td>
                  <td class="mono">${leg.netPayloadPerPorterKg.toFixed(1)} kg</td>
                  <td class="mono">${leg.feasible ? `${leg.portersNeeded} porters` : "FAIL"}</td>
                </tr>
              `;
      }).join("");
      this.openModal(`
      <div class="modal-kicker">RESEARCHER FIELD TOOL</div>
      <h2 class="modal-title">Relay Schedule & Bottleneck Inspector</h2>
      <p class="modal-lead">Inspect every leg of your ${termLink("staging_post", "Ally-Staging")} relay chain. Notice how the ${termLink("bottleneck", "Relay Bottleneck")} leg (usually Leg 1) must haul food for all later legs too!</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Relay Leg</th>
              <th>Distance</th>
              <th>Burned / Porter</th>
              <th>Net / Porter</th>
              <th>Team Size</th>
            </tr>
          </thead>
          <tbody>${legRows}</tbody>
        </table>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Close Inspector</button>
      </div>
    `);
    }
    openGlossaryModal() {
      this.activeDrawer = "glossary";
      const entries = Object.values(GLOSSARY).map(
        (g) => `
        <div class="glossary-item">
          <div class="glossary-head">
            <strong>${g.term}</strong>
            ${g.pronunciation ? `<span class="pron">(${g.pronunciation})</span>` : ""}
          </div>
          <p><strong>Plain English:</strong> ${g.plainEnglish}</p>
          <p class="muted"><strong>Maya Context:</strong> ${g.mayaContext}</p>
        </div>
      `
      ).join("");
      this.openModal(`
      <div class="modal-kicker">K\u201312 & FAMILY VOCABULARY GUIDE</div>
      <h2 class="modal-title">Mesoamerican Logistics Glossary</h2>
      <div class="glossary-scroll">${entries}</div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Close Glossary</button>
      </div>
    `);
    }
    openMissionsModal() {
      this.activeDrawer = "missions";
      const cards = MISSIONS.map((m) => {
        const done = this.progress.completedMissions.includes(m.id);
        const active = m.id === this.currentMission.id;
        const best = this.progress.bestPortersByMission[String(m.id)];
        return `
        <button type="button" class="mission-card ${active ? "active" : ""}" data-select-mission="${m.id}">
          <div class="mc-top">
            <span class="mc-code">${m.code}</span>
            <span class="pill ${done ? "status-ok" : "status-warn"}">${done ? `Cleared (${best} porters)` : "Open"}</span>
          </div>
          <div class="mc-title">${m.title}</div>
          <div class="mc-sub">${m.subtitle}</div>
        </button>
      `;
      }).join("");
      this.openModal(`
      <div class="modal-kicker">EXPEDITION CASE FILES</div>
      <h2 class="modal-title">Select Research Case</h2>
      <div class="mission-grid">${cards}</div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="btn-modal-close">Close</button>
      </div>
    `);
      this.elModalContent.querySelectorAll("[data-select-mission]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = Number(b.dataset.selectMission);
          this.audio.playSfx("click");
          this.closeModal();
          this.loadMission(id, true);
        });
      });
    }
    openRealWorldModal() {
      this.activeDrawer = "realworld";
      const items = REAL_WORLD_CONNECTIONS.map(
        (c) => `
      <div class="rw-card">
        <h4>${c.title}</h4>
        <p><strong>Classic Maya (c. 600 CE):</strong> ${c.ancient}</p>
        <p><strong>Modern Supply Chains:</strong> ${c.modern}</p>
      </div>
    `
      ).join("");
      this.openModal(`
      <div class="modal-kicker">CAPSTONE RESEARCH SUMMARY</div>
      <h2 class="modal-title">Real-World Logistics Connection</h2>
      <p class="modal-lead">Without pack animals, Calakmul and Tikal faced the exact same physics of energy-vs-distance that still govern modern global shipping, spaceflight, and disaster relief today:</p>
      <div class="rw-grid">${items}</div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Back to Pet\xE9n Map</button>
      </div>
    `);
    }
    showGlossaryPopover(termKey) {
      const g = GLOSSARY[termKey];
      if (!g) return;
      this.elGlossaryPopover.innerHTML = `
      <div class="gp-header">
        <strong>${g.term}</strong> ${g.pronunciation ? `<span class="pron">(${g.pronunciation})</span>` : ""}
        <button type="button" class="btn-icon" id="btn-close-gp" aria-label="Close">\u2715</button>
      </div>
      <p><strong>Plain English:</strong> ${g.plainEnglish}</p>
      <p><strong>Classic Maya:</strong> ${g.mayaContext}</p>
      <p class="gp-rw"><strong>Real-World Example:</strong> ${g.realWorldExample}</p>
    `;
      this.elGlossaryPopover.classList.remove("hidden");
      document.getElementById("btn-close-gp")?.addEventListener("click", () => {
        this.elGlossaryPopover.classList.add("hidden");
      });
    }
    openModal(innerHtml) {
      this.elModalContent.innerHTML = innerHtml;
      this.elModalBackdrop.classList.remove("hidden");
      document.getElementById("btn-modal-close")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.closeModal();
      });
    }
    closeModal() {
      this.activeDrawer = "none";
      this.elModalBackdrop.classList.add("hidden");
    }
    showToast(message) {
      this.elToast.textContent = message;
      this.elToast.classList.remove("hidden");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.elToast.classList.add("hidden");
        this.toastTimer = null;
      }, 4400);
    }
    updateMuteLabel() {
      const muted = this.audio.isMuted();
      this.elMuteBtn.textContent = muted ? "\u{1F507} Muted" : "\u{1F50A} Audio";
      this.elMuteBtn.setAttribute("aria-pressed", String(muted));
    }
    getDrawerState() {
      return this.activeDrawer;
    }
  };

  // src/main.ts
  var SAVE_KEY = "maya_calakmul_tikal_progress_v1";
  var DEFAULT_PROGRESS = {
    schemaVersion: 1,
    completedMissions: [],
    currentMissionId: 1,
    seenConcepts: [],
    tutorialDone: false,
    bestPortersByMission: {}
  };
  function hydrateProgress(raw) {
    if (!raw || typeof raw !== "object") return structuredClone(DEFAULT_PROGRESS);
    const r = raw;
    return {
      schemaVersion: 1,
      completedMissions: Array.isArray(r.completedMissions) ? r.completedMissions.filter((n) => typeof n === "number" && n >= 1 && n <= 4) : [],
      currentMissionId: typeof r.currentMissionId === "number" && r.currentMissionId >= 1 && r.currentMissionId <= 4 ? r.currentMissionId : 1,
      seenConcepts: Array.isArray(r.seenConcepts) ? r.seenConcepts.filter((s) => typeof s === "string") : [],
      tutorialDone: Boolean(r.tutorialDone),
      bestPortersByMission: r.bestPortersByMission && typeof r.bestPortersByMission === "object" ? { ...r.bestPortersByMission } : {}
    };
  }
  async function bootstrap() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const audio = new GameAudio();
    const savedRaw = await loadState(SAVE_KEY, DEFAULT_PROGRESS);
    const progress = hydrateProgress(savedRaw);
    const mapScene = new MapScene();
    const container = document.getElementById("game-container");
    if (!container) throw new Error("Missing #game-container");
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      backgroundColor: "#1a2721",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
    });
    let hud = null;
    const syncWindowGameState = () => {
      if (!window.game || !hud) return;
      window.game.state.screen = hud.screen;
      window.game.state.score = hud.score;
      window.game.state.missionId = hud.currentMission.id;
      window.game.state.path = [...hud.path];
      window.game.state.stagingPosts = [...hud.stagingPosts];
      window.game.state.pavedEdges = [...hud.pavedEdges];
      window.game.state.dispatched = mapScene.isDispatching();
      window.game.state.completedMissions = [...progress.completedMissions];
      window.game.state.player = mapScene.getPorterPosition();
    };
    window.game = {
      state: {
        screen: "title",
        score: 0,
        lives: 3,
        missionId: progress.currentMissionId,
        path: ["calakmul"],
        stagingPosts: ["calakmul"],
        pavedEdges: [],
        dispatched: false,
        completedMissions: [...progress.completedMissions],
        player: { x: 245, y: 220 }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          mapScene.stepSimulation(dt);
        }
        syncWindowGameState();
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      startGame() {
        hud?.startGame();
      },
      selectMission(id) {
        hud?.loadMission(id, false);
      }
    };
    mapScene.bus.once("ready", () => {
      hud = new HudController(mapScene, audio, progress, {
        onStateChange: syncWindowGameState,
        onSaveProgress: () => {
          void saveState(SAVE_KEY, progress);
        }
      });
      const startBtn = document.getElementById("btn-start");
      if (startBtn) {
        startBtn.disabled = false;
        startBtn.textContent = "Begin Field Research";
      }
      registerAutoSave(() => ({ [SAVE_KEY]: progress }), { intervalMs: 12e3, key: SAVE_KEY });
      syncWindowGameState();
    });
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXUybTM1aS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZGF0YS9nbG9zc2FyeS50cyIsICIuLi9zcmMvZGF0YS9wZXRlbk1hcC50cyIsICIuLi9zcmMvc2ltL2xvZ2lzdGljcy50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCByZWdpc3RlckF1dG9TYXZlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcbmltcG9ydCB0eXBlIHsgU2F2ZVByb2dyZXNzIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFNBVkVfS0VZID0gJ21heWFfY2FsYWttdWxfdGlrYWxfcHJvZ3Jlc3NfdjEnO1xuXG5jb25zdCBERUZBVUxUX1BST0dSRVNTOiBTYXZlUHJvZ3Jlc3MgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIGNvbXBsZXRlZE1pc3Npb25zOiBbXSxcbiAgY3VycmVudE1pc3Npb25JZDogMSxcbiAgc2VlbkNvbmNlcHRzOiBbXSxcbiAgdHV0b3JpYWxEb25lOiBmYWxzZSxcbiAgYmVzdFBvcnRlcnNCeU1pc3Npb246IHt9LFxufTtcblxuZnVuY3Rpb24gaHlkcmF0ZVByb2dyZXNzKHJhdzogdW5rbm93bik6IFNhdmVQcm9ncmVzcyB7XG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSByZXR1cm4gc3RydWN0dXJlZENsb25lKERFRkFVTFRfUFJPR1JFU1MpO1xuICBjb25zdCByID0gcmF3IGFzIFBhcnRpYWw8U2F2ZVByb2dyZXNzPjtcbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgIGNvbXBsZXRlZE1pc3Npb25zOiBBcnJheS5pc0FycmF5KHIuY29tcGxldGVkTWlzc2lvbnMpXG4gICAgICA/IHIuY29tcGxldGVkTWlzc2lvbnMuZmlsdGVyKChuKSA9PiB0eXBlb2YgbiA9PT0gJ251bWJlcicgJiYgbiA+PSAxICYmIG4gPD0gNClcbiAgICAgIDogW10sXG4gICAgY3VycmVudE1pc3Npb25JZDpcbiAgICAgIHR5cGVvZiByLmN1cnJlbnRNaXNzaW9uSWQgPT09ICdudW1iZXInICYmIHIuY3VycmVudE1pc3Npb25JZCA+PSAxICYmIHIuY3VycmVudE1pc3Npb25JZCA8PSA0XG4gICAgICAgID8gci5jdXJyZW50TWlzc2lvbklkXG4gICAgICAgIDogMSxcbiAgICBzZWVuQ29uY2VwdHM6IEFycmF5LmlzQXJyYXkoci5zZWVuQ29uY2VwdHMpXG4gICAgICA/IHIuc2VlbkNvbmNlcHRzLmZpbHRlcigocykgPT4gdHlwZW9mIHMgPT09ICdzdHJpbmcnKVxuICAgICAgOiBbXSxcbiAgICB0dXRvcmlhbERvbmU6IEJvb2xlYW4oci50dXRvcmlhbERvbmUpLFxuICAgIGJlc3RQb3J0ZXJzQnlNaXNzaW9uOlxuICAgICAgci5iZXN0UG9ydGVyc0J5TWlzc2lvbiAmJiB0eXBlb2Ygci5iZXN0UG9ydGVyc0J5TWlzc2lvbiA9PT0gJ29iamVjdCdcbiAgICAgICAgPyB7IC4uLnIuYmVzdFBvcnRlcnNCeU1pc3Npb24gfVxuICAgICAgICA6IHt9LFxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIGJ1bmRsZWQgb2ZmbGluZSBPRkwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBQaGFzZXIgY2FudmFzIHRleHRcbiAgaWYgKGRvY3VtZW50LmZvbnRzPy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBmb250IHJlYWRpbmVzcyBmYWxsYmFja1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICBjb25zdCBzYXZlZFJhdyA9IGF3YWl0IGxvYWRTdGF0ZTxTYXZlUHJvZ3Jlc3M+KFNBVkVfS0VZLCBERUZBVUxUX1BST0dSRVNTKTtcbiAgY29uc3QgcHJvZ3Jlc3MgPSBoeWRyYXRlUHJvZ3Jlc3Moc2F2ZWRSYXcpO1xuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG5cbiAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtY29udGFpbmVyJyk7XG4gIGlmICghY29udGFpbmVyKSB0aHJvdyBuZXcgRXJyb3IoJ01pc3NpbmcgI2dhbWUtY29udGFpbmVyJyk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFhMjcyMScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChldikgPT4ge1xuICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIGxldCBodWQ6IEh1ZENvbnRyb2xsZXIgfCBudWxsID0gbnVsbDtcblxuICBjb25zdCBzeW5jV2luZG93R2FtZVN0YXRlID0gKCk6IHZvaWQgPT4ge1xuICAgIGlmICghd2luZG93LmdhbWUgfHwgIWh1ZCkgcmV0dXJuO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnNjcmVlbiA9IGh1ZC5zY3JlZW47XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NvcmUgPSBodWQuc2NvcmU7XG4gICAgd2luZG93LmdhbWUuc3RhdGUubWlzc2lvbklkID0gaHVkLmN1cnJlbnRNaXNzaW9uLmlkO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnBhdGggPSBbLi4uaHVkLnBhdGhdO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnN0YWdpbmdQb3N0cyA9IFsuLi5odWQuc3RhZ2luZ1Bvc3RzXTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5wYXZlZEVkZ2VzID0gWy4uLmh1ZC5wYXZlZEVkZ2VzXTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5kaXNwYXRjaGVkID0gbWFwU2NlbmUuaXNEaXNwYXRjaGluZygpO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmNvbXBsZXRlZE1pc3Npb25zID0gWy4uLnByb2dyZXNzLmNvbXBsZXRlZE1pc3Npb25zXTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5wbGF5ZXIgPSBtYXBTY2VuZS5nZXRQb3J0ZXJQb3NpdGlvbigpO1xuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlOiB7XG4gICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGxpdmVzOiAzLFxuICAgICAgbWlzc2lvbklkOiBwcm9ncmVzcy5jdXJyZW50TWlzc2lvbklkLFxuICAgICAgcGF0aDogWydjYWxha211bCddLFxuICAgICAgc3RhZ2luZ1Bvc3RzOiBbJ2NhbGFrbXVsJ10sXG4gICAgICBwYXZlZEVkZ2VzOiBbXSxcbiAgICAgIGRpc3BhdGNoZWQ6IGZhbHNlLFxuICAgICAgY29tcGxldGVkTWlzc2lvbnM6IFsuLi5wcm9ncmVzcy5jb21wbGV0ZWRNaXNzaW9uc10sXG4gICAgICBwbGF5ZXI6IHsgeDogMjQ1LCB5OiAyMjAgfSxcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIG1hcFNjZW5lLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgIH1cbiAgICAgIHN5bmNXaW5kb3dHYW1lU3RhdGUoKTtcbiAgICB9LFxuICAgIHBhdXNlKCk6IHZvaWQge1xuICAgICAgZ2FtZS5zY2VuZS5wYXVzZSgnTWFwU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpOiB2b2lkIHtcbiAgICAgIGdhbWUuc2NlbmUucmVzdW1lKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgICAgaHVkPy5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHNlbGVjdE1pc3Npb24oaWQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgaHVkPy5sb2FkTWlzc2lvbihpZCwgZmFsc2UpO1xuICAgIH0sXG4gIH07XG5cbiAgbWFwU2NlbmUuYnVzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKG1hcFNjZW5lLCBhdWRpbywgcHJvZ3Jlc3MsIHtcbiAgICAgIG9uU3RhdGVDaGFuZ2U6IHN5bmNXaW5kb3dHYW1lU3RhdGUsXG4gICAgICBvblNhdmVQcm9ncmVzczogKCkgPT4ge1xuICAgICAgICB2b2lkIHNhdmVTdGF0ZShTQVZFX0tFWSwgcHJvZ3Jlc3MpO1xuICAgICAgfSxcbiAgICB9KTtcblxuICAgIC8vIEVuYWJsZSB0aXRsZSBTdGFydCBidXR0b24gb25seSBvbmNlIFBoYXNlciBzY2VuZSBpcyByZWFkeVxuICAgIGNvbnN0IHN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbDtcbiAgICBpZiAoc3RhcnRCdG4pIHtcbiAgICAgIHN0YXJ0QnRuLmRpc2FibGVkID0gZmFsc2U7XG4gICAgICBzdGFydEJ0bi50ZXh0Q29udGVudCA9ICdCZWdpbiBGaWVsZCBSZXNlYXJjaCc7XG4gICAgfVxuXG4gICAgcmVnaXN0ZXJBdXRvU2F2ZSgoKSA9PiAoeyBbU0FWRV9LRVldOiBwcm9ncmVzcyB9KSwgeyBpbnRlcnZhbE1zOiAxMjAwMCwga2V5OiBTQVZFX0tFWSB9KTtcbiAgICBzeW5jV2luZG93R2FtZVN0YXRlKCk7XG4gIH0pO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgU0ZYX1VSTFM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICB3YXlwb2ludDogJ2Fzc2V0cy9hdWRpby9zZnhfd2F5cG9pbnQud2F2JyxcbiAgc3RhZ2luZzogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhZ2luZy53YXYnLFxuICBzYWNiZTogJ2Fzc2V0cy9hdWRpby9zZnhfc2FjYmUud2F2JyxcbiAgZGlzcGF0Y2g6ICdhc3NldHMvYXVkaW8vc2Z4X2Rpc3BhdGNoLndhdicsXG4gIHN0ZXA6ICdhc3NldHMvYXVkaW8vc2Z4X3N0ZXAud2F2JyxcbiAgc3VjY2VzczogJ2Fzc2V0cy9hdWRpby9zZnhfc3VjY2Vzcy53YXYnLFxuICBmYWlsOiAnYXNzZXRzL2F1ZGlvL3NmeF9mYWlsLndhdicsXG59O1xuXG5jb25zdCBCR01fS0VZID0gJ3BldGVuX2JnbSc7XG5jb25zdCBCR01fVVJMID0gJ2Fzc2V0cy9hdWRpby9wZXRlbl9hbWJpZW50Lm1wMyc7XG5cbmV4cG9ydCBjbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb2FkaW5nUHJvbWlzZTogUHJvbWlzZTx2b2lkPiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ21heWFfbG9naXN0aWNzX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnQoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkaW5nUHJvbWlzZSkge1xuICAgICAgdGhpcy5sb2FkaW5nUHJvbWlzZSA9IHRoaXMubWFuYWdlclxuICAgICAgICAubG9hZCh7IFtCR01fS0VZXTogQkdNX1VSTCwgLi4uU0ZYX1VSTFMgfSlcbiAgICAgICAgLnRoZW4oKCkgPT4ge1xuICAgICAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKEJHTV9LRVksIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pXG4gICAgICAgIC5jYXRjaCgoKSA9PiB7XG4gICAgICAgICAgLy8gQXVkaW8gbG9hZCBmYWlsdXJlIHNob3VsZCBuZXZlciBicmVhayBnYW1lcGxheVxuICAgICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubG9hZGVkICYmICF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbShCR01fS0VZLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoXG4gICAga2V5OiBrZXlvZiB0eXBlb2YgU0ZYX1VSTFMsXG4gICAgb3B0cz86IHsgdm9sdW1lPzogbnVtYmVyOyByYXRlPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXIgfSxcbiAgKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwgb3B0cyk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBNQVBfRURHRVMsXG4gIE1BUF9IRUlHSFQsXG4gIE1BUF9OT0RFUyxcbiAgTUFQX1dJRFRILFxuICBQWF9QRVJfS00sXG4gIFRFUlJBSU5fU1BFQ1MsXG59IGZyb20gJy4uL2RhdGEvcGV0ZW5NYXAnO1xuaW1wb3J0IHtcbiAgZXZhbHVhdGVSb3V0ZSxcbiAgZ2V0RWZmZWN0aXZlVGVycmFpbixcbiAgZ2V0SHViUmFuZ2VSaW5nc0ttLFxuICBnZXROZWlnaGJvcnMsXG4gIGdldE5vZGVCeUlkLFxufSBmcm9tICcuLi9zaW0vbG9naXN0aWNzJztcbmltcG9ydCB0eXBlIHsgTWFwRWRnZSwgTWFwTm9kZSwgTWlzc2lvbkNvbmZpZywgUm91dGVFdmFsdWF0aW9uIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIE1hcFNjZW5lRXZlbnRzIHtcbiAgcmVhZHk6ICgpID0+IHZvaWQ7XG4gIG5vZGVDbGlja2VkOiAobm9kZUlkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIGVkZ2VDbGlja2VkOiAoZWRnZUlkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIGRpc3BhdGNoQ29tcGxldGU6IChldmFsdWF0aW9uOiBSb3V0ZUV2YWx1YXRpb24pID0+IHZvaWQ7XG4gIHBvcnRlclN0ZXA6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBOb2RlVmlzdWFsIHtcbiAgbm9kZTogTWFwTm9kZTtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaGFsbzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBiYWRnZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIG5hbWVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgdGFnVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGhpdFpvbmU6IFBoYXNlci5HYW1lT2JqZWN0cy5ab25lO1xufVxuXG5pbnRlcmZhY2UgQWN0aXZlUG9ydGVyQW5pbSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBsZWdzOiB7IGZyb206IE1hcE5vZGU7IHRvOiBNYXBOb2RlOyBlZGdlOiBNYXBFZGdlOyBsZWdJZHg6IG51bWJlcjsgZmFpbGVkOiBib29sZWFuIH1bXTtcbiAgc2VnbWVudElkeDogbnVtYmVyO1xuICB0OiBudW1iZXI7IC8vIDAuLjEgYWxvbmcgY3VycmVudCBzZWdtZW50XG4gIHN0ZXBUaW1lcjogbnVtYmVyO1xuICBldmFsdWF0aW9uOiBSb3V0ZUV2YWx1YXRpb247XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHVibGljIGJ1cyA9IG5ldyBFdmVudEVtaXR0ZXI8TWFwU2NlbmVFdmVudHM+KCk7XG5cbiAgcHJpdmF0ZSBtaXNzaW9uITogTWlzc2lvbkNvbmZpZztcbiAgcHJpdmF0ZSBwYXRoOiBzdHJpbmdbXSA9IFsnY2FsYWttdWwnXTtcbiAgcHJpdmF0ZSBzdGFnaW5nUG9zdHMgPSBuZXcgU2V0PHN0cmluZz4oWydjYWxha211bCddKTtcbiAgcHJpdmF0ZSBwYXZlZEVkZ2VzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgc2VsZWN0ZWROb2RlSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHR1dG9yaWFsSGlnaGxpZ2h0Tm9kZUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBob3ZlcmVkTm9kZUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcmluZ3NHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZWRnZXNHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcm91dGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZnhHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZWRnZUxhYmVsczogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcltdID0gW107XG4gIHByaXZhdGUgbm9kZVZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgTm9kZVZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBwb3J0ZXJBbmltOiBBY3RpdmVQb3J0ZXJBbmltIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcHVsc2VUaW1lID0gMDtcblxuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdwZXRlbl9tYXAnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdwZXRlbl9tYXAnLCAnYXNzZXRzL2JhY2tncm91bmRzL3BldGVuX21hcC5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnY2l0eV9jYWxha211bCcpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NpdHlfY2FsYWttdWwnLCAnYXNzZXRzL3Nwcml0ZXMvY2l0eV9jYWxha211bC5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnY2l0eV90aWthbCcpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NpdHlfdGlrYWwnLCAnYXNzZXRzL3Nwcml0ZXMvY2l0eV90aWthbC5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnc2V0dGxlbWVudCcpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NldHRsZW1lbnQnLCAnYXNzZXRzL3Nwcml0ZXMvc2V0dGxlbWVudC5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnc3RhZ2luZ19wb3N0JykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnc3RhZ2luZ19wb3N0JywgJ2Fzc2V0cy9zcHJpdGVzL3N0YWdpbmdfcG9zdC5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygncG9ydGVyJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgncG9ydGVyJywgJ2Fzc2V0cy9zcHJpdGVzL3BvcnRlci5wbmcnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMubm9kZVZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmVkZ2VMYWJlbHMgPSBbXTtcbiAgICB0aGlzLnBvcnRlckFuaW0gPSBudWxsO1xuICAgIHRoaXMucHVsc2VUaW1lID0gMDtcblxuICAgIC8vIDEuIEJhY2tncm91bmQgbGltZXN0b25lICYgUGV0XHUwMEU5biBqdW5nbGUgZ2x5cGggbWFwXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoTUFQX1dJRFRIIC8gMiwgTUFQX0hFSUdIVCAvIDIsICdwZXRlbl9tYXAnKTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0RGlzcGxheVNpemUoTUFQX1dJRFRILCBNQVBfSEVJR0hUKTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgd2FybSBwYXJjaG1lbnQgdGludCAmIHZpZ25ldHRlIGRlcHRoIGxheWVyc1xuICAgIHRoaXMucmluZ3NHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIGNvbnN0IHJpbmdNYXNrU2hhcGUgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHJpbmdNYXNrU2hhcGUuZmlsbFN0eWxlKDB4ZmZmZmZmKTtcbiAgICByaW5nTWFza1NoYXBlLmZpbGxSZWN0KDY4LCA1MiwgTUFQX1dJRFRIIC0gMTM2LCBNQVBfSEVJR0hUIC0gMTA0KTtcbiAgICB0aGlzLnJpbmdzR2Z4LnNldE1hc2socmluZ01hc2tTaGFwZS5jcmVhdGVHZW9tZXRyeU1hc2soKSk7XG5cbiAgICB0aGlzLmVkZ2VzR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcbiAgICB0aGlzLnJvdXRlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg2KTtcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyNSk7XG5cbiAgICAvLyAyLiBCdWlsZCBpbnRlcmFjdGl2ZSBlZGdlIGxhYmVscyAoY2xpY2thYmxlIHRvIHBhdmUgU2FjYmUgd2hlbiB1bmxvY2tlZClcbiAgICB0aGlzLmJ1aWxkRWRnZUxhYmVscygpO1xuXG4gICAgLy8gMy4gQnVpbGQgaW50ZXJhY3RpdmUgc2V0dGxlbWVudC9jaXR5IG5vZGVzXG4gICAgdGhpcy5idWlsZE5vZGVWaXN1YWxzKCk7XG5cbiAgICAvLyA0LiBDYW1lcmEgZnJhbWluZyAmIHJlc3BvbnNpdmUgcmVzaXplIGxpc3RlbmVyXG4gICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYnVzLmVtaXQoJ3JlYWR5Jyk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhLCA1MCkgLyAxMDAwO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnB1bHNlVGltZSArPSBkdDtcblxuICAgIC8vIEFuaW1hdGUgc3VidGxlIHB1bHNlIG9uIHRhcmdldCBub2RlIC8gdHV0b3JpYWwgaGlnaGxpZ2h0IC8gYWN0aXZlIHJhbmdlIHJpbmdzXG4gICAgdGhpcy5kcmF3UHVsc2VGeCgpO1xuXG4gICAgaWYgKHRoaXMucG9ydGVyQW5pbSkge1xuICAgICAgdGhpcy51cGRhdGVQb3J0ZXJBbmltKGR0KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3luY1N0YXRlKHBhcmFtczoge1xuICAgIG1pc3Npb246IE1pc3Npb25Db25maWc7XG4gICAgcGF0aDogc3RyaW5nW107XG4gICAgc3RhZ2luZ1Bvc3RzOiBTZXQ8c3RyaW5nPjtcbiAgICBwYXZlZEVkZ2VzOiBTZXQ8c3RyaW5nPjtcbiAgICBzZWxlY3RlZE5vZGVJZDogc3RyaW5nIHwgbnVsbDtcbiAgICB0dXRvcmlhbEhpZ2hsaWdodE5vZGVJZDogc3RyaW5nIHwgbnVsbDtcbiAgfSk6IHZvaWQge1xuICAgIHRoaXMubWlzc2lvbiA9IHBhcmFtcy5taXNzaW9uO1xuICAgIHRoaXMucGF0aCA9IFsuLi5wYXJhbXMucGF0aF07XG4gICAgdGhpcy5zdGFnaW5nUG9zdHMgPSBuZXcgU2V0KHBhcmFtcy5zdGFnaW5nUG9zdHMpO1xuICAgIHRoaXMucGF2ZWRFZGdlcyA9IG5ldyBTZXQocGFyYW1zLnBhdmVkRWRnZXMpO1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSBwYXJhbXMuc2VsZWN0ZWROb2RlSWQ7XG4gICAgdGhpcy50dXRvcmlhbEhpZ2hsaWdodE5vZGVJZCA9IHBhcmFtcy50dXRvcmlhbEhpZ2hsaWdodE5vZGVJZDtcblxuICAgIHRoaXMuY2FuY2VsUG9ydGVyQW5pbSgpO1xuICAgIHRoaXMucmVkcmF3QWxsKCk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRQb3J0ZXJEaXNwYXRjaChldmFsdWF0aW9uOiBSb3V0ZUV2YWx1YXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLmNhbmNlbFBvcnRlckFuaW0oKTtcbiAgICBpZiAodGhpcy5wYXRoLmxlbmd0aCA8IDIpIHJldHVybjtcblxuICAgIGNvbnN0IHNlZ21lbnRzOiBBY3RpdmVQb3J0ZXJBbmltWydsZWdzJ10gPSBbXTtcbiAgICBmb3IgKGxldCBsaSA9IDA7IGxpIDwgZXZhbHVhdGlvbi5sZWdzLmxlbmd0aDsgbGkrKykge1xuICAgICAgY29uc3QgbGVnID0gZXZhbHVhdGlvbi5sZWdzW2xpXTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVnLm5vZGVQYXRoLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgICBjb25zdCBmcm9tID0gZ2V0Tm9kZUJ5SWQobGVnLm5vZGVQYXRoW2ldKTtcbiAgICAgICAgY29uc3QgdG8gPSBnZXROb2RlQnlJZChsZWcubm9kZVBhdGhbaSArIDFdKTtcbiAgICAgICAgY29uc3QgZWRnZSA9IE1BUF9FREdFUy5maW5kKChlKSA9PiBlLmlkID09PSBsZWcuZWRnZUlkc1tpXSk7XG4gICAgICAgIGlmIChmcm9tICYmIHRvICYmIGVkZ2UpIHtcbiAgICAgICAgICBzZWdtZW50cy5wdXNoKHsgZnJvbSwgdG8sIGVkZ2UsIGxlZ0lkeDogbGksIGZhaWxlZDogIWxlZy5mZWFzaWJsZSB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoc2VnbWVudHMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgICBjb25zdCBzdGFydE5vZGUgPSBzZWdtZW50c1swXS5mcm9tO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKHN0YXJ0Tm9kZS54LCBzdGFydE5vZGUueSAtIDEyLCAncG9ydGVyJyk7XG4gICAgc3ByaXRlLnNldFNjYWxlKDAuMzIpO1xuICAgIHNwcml0ZS5zZXREZXB0aCgzMCk7XG5cbiAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChzdGFydE5vZGUueCwgc3RhcnROb2RlLnkgLSA1NCwgJzM1LjAga2cnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmVmNmU0JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzFmMmIyNCcsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldERlcHRoKDMyKTtcblxuICAgIHRoaXMucG9ydGVyQW5pbSA9IHtcbiAgICAgIHNwcml0ZSxcbiAgICAgIGxlZ3M6IHNlZ21lbnRzLFxuICAgICAgc2VnbWVudElkeDogMCxcbiAgICAgIHQ6IDAsXG4gICAgICBzdGVwVGltZXI6IDAsXG4gICAgICBldmFsdWF0aW9uLFxuICAgICAgbGFiZWwsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBpc0Rpc3BhdGNoaW5nKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLnBvcnRlckFuaW0gIT09IG51bGw7XG4gIH1cblxuICBwdWJsaWMgZ2V0UG9ydGVyUG9zaXRpb24oKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICBpZiAodGhpcy5wb3J0ZXJBbmltKSB7XG4gICAgICByZXR1cm4geyB4OiB0aGlzLnBvcnRlckFuaW0uc3ByaXRlLngsIHk6IHRoaXMucG9ydGVyQW5pbS5zcHJpdGUueSB9O1xuICAgIH1cbiAgICBjb25zdCBsYXN0SWQgPSB0aGlzLnBhdGhbdGhpcy5wYXRoLmxlbmd0aCAtIDFdID8/ICdjYWxha211bCc7XG4gICAgY29uc3Qgbm9kZSA9IGdldE5vZGVCeUlkKGxhc3RJZCk7XG4gICAgcmV0dXJuIG5vZGUgPyB7IHg6IG5vZGUueCwgeTogbm9kZS55IH0gOiB7IHg6IDI0NSwgeTogMjIwIH07XG4gIH1cblxuICBwcml2YXRlIGNhbmNlbFBvcnRlckFuaW0oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucG9ydGVyQW5pbSkge1xuICAgICAgdGhpcy5wb3J0ZXJBbmltLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICB0aGlzLnBvcnRlckFuaW0ubGFiZWwuZGVzdHJveSgpO1xuICAgICAgdGhpcy5wb3J0ZXJBbmltID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBvcnRlckFuaW0oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGFuaW0gPSB0aGlzLnBvcnRlckFuaW07XG4gICAgaWYgKCFhbmltKSByZXR1cm47XG5cbiAgICBjb25zdCBzZWcgPSBhbmltLmxlZ3NbYW5pbS5zZWdtZW50SWR4XTtcbiAgICBjb25zdCBzcGVlZCA9IDEuMDU7IC8vIH4wLjk1cyBwZXIgc2VnbWVudCBmb3IgY3Jpc3AgdmlzdWFsIHBhY2luZ1xuICAgIGFuaW0udCArPSBkdCAqIHNwZWVkO1xuICAgIGFuaW0uc3RlcFRpbWVyICs9IGR0O1xuXG4gICAgaWYgKGFuaW0uc3RlcFRpbWVyID49IDAuMjQpIHtcbiAgICAgIGFuaW0uc3RlcFRpbWVyID0gMDtcbiAgICAgIHRoaXMuYnVzLmVtaXQoJ3BvcnRlclN0ZXAnKTtcbiAgICB9XG5cbiAgICBjb25zdCBjbGFtcGVkVCA9IE1hdGgubWluKDEsIGFuaW0udCk7XG4gICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkxpbmVhcihzZWcuZnJvbS54LCBzZWcudG8ueCwgY2xhbXBlZFQpO1xuICAgIGNvbnN0IHkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoc2VnLmZyb20ueSwgc2VnLnRvLnksIGNsYW1wZWRUKTtcbiAgICBjb25zdCBib2IgPSBNYXRoLmFicyhNYXRoLnNpbihhbmltLnQgKiBNYXRoLlBJICogNSkpICogNjtcblxuICAgIGFuaW0uc3ByaXRlLnNldFBvc2l0aW9uKHgsIHkgLSAxNCAtIGJvYik7XG4gICAgYW5pbS5zcHJpdGUuc2V0RmxpcFgoc2VnLnRvLnggPCBzZWcuZnJvbS54KTtcblxuICAgIC8vIExpdmUgbWFpemUgcGFjayByZWFkb3V0IGFsb25nIGN1cnJlbnQgbGVnXG4gICAgY29uc3QgbGVnRXZhbCA9IGFuaW0uZXZhbHVhdGlvbi5sZWdzW3NlZy5sZWdJZHhdO1xuICAgIGlmIChsZWdFdmFsKSB7XG4gICAgICBjb25zdCBhcHByb3hSZW1haW4gPSBNYXRoLm1heChcbiAgICAgICAgMCxcbiAgICAgICAgMzUgLSBsZWdFdmFsLm1haXplQnVybmVkS2cgKiAoKGFuaW0uc2VnbWVudElkeCA9PT0gYW5pbS5sZWdzLmxlbmd0aCAtIDEgPyBjbGFtcGVkVCA6IGNsYW1wZWRUICogMC44ICsgMC4xKSksXG4gICAgICApO1xuICAgICAgYW5pbS5sYWJlbC5zZXRQb3NpdGlvbih4LCB5IC0gNTggLSBib2IpO1xuICAgICAgYW5pbS5sYWJlbC5zZXRUZXh0KFxuICAgICAgICBzZWcuZmFpbGVkICYmIGNsYW1wZWRUID4gMC42NVxuICAgICAgICAgID8gJzAuMCBrZyBcdTIwMTQgT1VUIE9GIEZPT0QhJ1xuICAgICAgICAgIDogYCR7YXBwcm94UmVtYWluLnRvRml4ZWQoMSl9IGtnIG1haXplYCxcbiAgICAgICk7XG4gICAgICBhbmltLmxhYmVsLnNldFN0eWxlKHtcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBzZWcuZmFpbGVkICYmIGNsYW1wZWRUID4gMC42NSA/ICcjOWUyYTJiJyA6ICcjMWYyYjI0JyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGlmIChhbmltLnQgPj0gMSkge1xuICAgICAgaWYgKHNlZy5mYWlsZWQpIHtcbiAgICAgICAgLy8gU3RvcCBlYXJseSBvbiBmYWlsZWQgbGVnXG4gICAgICAgIGNvbnN0IGV2YWx1YXRpb24gPSBhbmltLmV2YWx1YXRpb247XG4gICAgICAgIHRoaXMuY2FuY2VsUG9ydGVyQW5pbSgpO1xuICAgICAgICB0aGlzLmJ1cy5lbWl0KCdkaXNwYXRjaENvbXBsZXRlJywgZXZhbHVhdGlvbik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGFuaW0uc2VnbWVudElkeCsrO1xuICAgICAgYW5pbS50ID0gMDtcbiAgICAgIGlmIChhbmltLnNlZ21lbnRJZHggPj0gYW5pbS5sZWdzLmxlbmd0aCkge1xuICAgICAgICBjb25zdCBldmFsdWF0aW9uID0gYW5pbS5ldmFsdWF0aW9uO1xuICAgICAgICB0aGlzLmNhbmNlbFBvcnRlckFuaW0oKTtcbiAgICAgICAgdGhpcy5idXMuZW1pdCgnZGlzcGF0Y2hDb21wbGV0ZScsIGV2YWx1YXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGROb2RlVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgTUFQX05PREVTKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIobm9kZS54LCBub2RlLnkpLnNldERlcHRoKDE0KTtcbiAgICAgIGNvbnN0IGhhbG8gPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29udGFpbmVyLmFkZChoYWxvKTtcblxuICAgICAgbGV0IHRleEtleSA9ICdzZXR0bGVtZW50JztcbiAgICAgIGxldCBiYXNlU2NhbGUgPSAwLjM0O1xuICAgICAgaWYgKG5vZGUua2luZCA9PT0gJ2NhcGl0YWxfb3JpZ2luJykge1xuICAgICAgICB0ZXhLZXkgPSAnY2l0eV9jYWxha211bCc7XG4gICAgICAgIGJhc2VTY2FsZSA9IDAuNDQ7XG4gICAgICB9IGVsc2UgaWYgKG5vZGUua2luZCA9PT0gJ2NhcGl0YWxfdGFyZ2V0Jykge1xuICAgICAgICB0ZXhLZXkgPSAnY2l0eV90aWthbCc7XG4gICAgICAgIGJhc2VTY2FsZSA9IDAuNDQ7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIC0xMCwgdGV4S2V5KS5zZXRTY2FsZShiYXNlU2NhbGUpO1xuICAgICAgY29udGFpbmVyLmFkZChzcHJpdGUpO1xuXG4gICAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnRhaW5lci5hZGQoYmFkZ2VCZyk7XG5cbiAgICAgIGNvbnN0IG5hbWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgNDQsIG5vZGUubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwZWN0cmFsXCIsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZkZjdlYicsXG4gICAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICAgIGNvbnRhaW5lci5hZGQobmFtZVRleHQpO1xuXG4gICAgICBjb25zdCB0YWdUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgNjQsICcnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2VNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmM2Q1OGQnLFxuICAgICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICBjb250YWluZXIuYWRkKHRhZ1RleHQpO1xuXG4gICAgICAvLyBHZW5lcm91cyBoaXQgYXJlYSBmb3IgY29tZm9ydGFibGUgZGVza3RvcCBjbGlja3MgYW5kIHBob25lIHRhcHNcbiAgICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAwLCAxMjgsIDEyOClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGNvbnRhaW5lci5hZGQoaGl0Wm9uZSk7XG5cbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmhvdmVyZWROb2RlSWQgPSBub2RlLmlkO1xuICAgICAgICBzcHJpdGUuc2V0U2NhbGUoYmFzZVNjYWxlICogMS4wOCk7XG4gICAgICB9KTtcbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmhvdmVyZWROb2RlSWQgPT09IG5vZGUuaWQpIHRoaXMuaG92ZXJlZE5vZGVJZCA9IG51bGw7XG4gICAgICAgIHNwcml0ZS5zZXRTY2FsZShiYXNlU2NhbGUpO1xuICAgICAgfSk7XG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5idXMuZW1pdCgnbm9kZUNsaWNrZWQnLCBub2RlLmlkKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLm5vZGVWaXN1YWxzLnNldChub2RlLmlkLCB7XG4gICAgICAgIG5vZGUsXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBoYWxvLFxuICAgICAgICBiYWRnZUJnLFxuICAgICAgICBuYW1lVGV4dCxcbiAgICAgICAgdGFnVGV4dCxcbiAgICAgICAgaGl0Wm9uZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRFZGdlTGFiZWxzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZWRnZSBvZiBNQVBfRURHRVMpIHtcbiAgICAgIGNvbnN0IGEgPSBnZXROb2RlQnlJZChlZGdlLmZyb20pO1xuICAgICAgY29uc3QgYiA9IGdldE5vZGVCeUlkKGVkZ2UudG8pO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgbXggPSAoYS54ICsgYi54KSAvIDI7XG4gICAgICBjb25zdCBteSA9IChhLnkgKyBiLnkpIC8gMjtcblxuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKG14LCBteSkuc2V0RGVwdGgoMTApO1xuICAgICAgY29uc3QgYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmRmNmUzJyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb25zdCBoaXQgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAwLCA5NiwgMzYpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBoaXQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmJ1cy5lbWl0KCdlZGdlQ2xpY2tlZCcsIGVkZ2UuaWQpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW2JnLCBsYWJlbCwgaGl0XSk7XG4gICAgICBjb250YWluZXIuc2V0RGF0YSgnZWRnZScsIGVkZ2UpO1xuICAgICAgY29udGFpbmVyLnNldERhdGEoJ2JnJywgYmcpO1xuICAgICAgY29udGFpbmVyLnNldERhdGEoJ2xhYmVsJywgbGFiZWwpO1xuICAgICAgdGhpcy5lZGdlTGFiZWxzLnB1c2goY29udGFpbmVyKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd0FsbCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubWlzc2lvbikgcmV0dXJuO1xuICAgIGNvbnN0IHVubG9ja2VkID0gbmV3IFNldCh0aGlzLm1pc3Npb24udW5sb2NrZWROb2Rlcyk7XG4gICAgY29uc3QgZXZhbHVhdGlvbiA9IGV2YWx1YXRlUm91dGUoXG4gICAgICB0aGlzLnBhdGgsXG4gICAgICB0aGlzLnN0YWdpbmdQb3N0cyxcbiAgICAgIHRoaXMucGF2ZWRFZGdlcyxcbiAgICAgIHRoaXMubWlzc2lvbixcbiAgICApO1xuXG4gICAgdGhpcy5kcmF3Q29uY2VudHJpY1JpbmdzKHVubG9ja2VkKTtcbiAgICB0aGlzLmRyYXdFZGdlcyh1bmxvY2tlZCk7XG4gICAgdGhpcy5kcmF3UGxhbm5lZFJvdXRlKGV2YWx1YXRpb24pO1xuICAgIHRoaXMudXBkYXRlTm9kZXNWaXN1YWxzKHVubG9ja2VkKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NvbmNlbnRyaWNSaW5ncyh1bmxvY2tlZDogU2V0PHN0cmluZz4pOiB2b2lkIHtcbiAgICB0aGlzLnJpbmdzR2Z4LmNsZWFyKCk7XG5cbiAgICAvLyBEcmF3IGNvbmNlbnRyaWMgcG9ydGVyLXJhbmdlIHJpbmdzIGFyb3VuZCBDYWxha211bCAmIGV2ZXJ5IGFjdGl2ZSBBbGx5LVN0YWdpbmcgUG9zdFxuICAgIGZvciAoY29uc3QgaHViSWQgb2YgdGhpcy5zdGFnaW5nUG9zdHMpIHtcbiAgICAgIGlmICghdW5sb2NrZWQuaGFzKGh1YklkKSkgY29udGludWU7XG4gICAgICBjb25zdCBodWIgPSBnZXROb2RlQnlJZChodWJJZCk7XG4gICAgICBpZiAoIWh1YikgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHJpbmdzID0gZ2V0SHViUmFuZ2VSaW5nc0ttKGh1YklkLCB0aGlzLnBhdmVkRWRnZXMpO1xuXG4gICAgICAvLyAxLiBJbm5lciBIaWdoLUVmZmljaWVuY3kgSmFkZSBSaW5nICg+NTAlIHBheWxvYWQpXG4gICAgICBjb25zdCByMSA9IHJpbmdzLmhpZ2hFZmZLbSAqIFBYX1BFUl9LTTtcbiAgICAgIHRoaXMucmluZ3NHZnguZmlsbFN0eWxlKDB4MmE4Yzc2LCAwLjA4KTtcbiAgICAgIHRoaXMucmluZ3NHZnguZmlsbENpcmNsZShodWIueCwgaHViLnksIHIxKTtcbiAgICAgIHRoaXMucmluZ3NHZngubGluZVN0eWxlKDIsIDB4MmE4Yzc2LCAwLjU1KTtcbiAgICAgIHRoaXMucmluZ3NHZnguc3Ryb2tlQ2lyY2xlKGh1Yi54LCBodWIueSwgcjEpO1xuXG4gICAgICAvLyAyLiBNaWRkbGUgTW9kZXJhdGUtRWZmaWNpZW5jeSBPY2hyZSBSaW5nICgyNS01MCUgcGF5bG9hZClcbiAgICAgIGNvbnN0IHIyID0gcmluZ3MubWVkRWZmS20gKiBQWF9QRVJfS007XG4gICAgICB0aGlzLnJpbmdzR2Z4LmZpbGxTdHlsZSgweGM5OTQyZSwgMC4wNDUpO1xuICAgICAgdGhpcy5yaW5nc0dmeC5maWxsQ2lyY2xlKGh1Yi54LCBodWIueSwgcjIpO1xuICAgICAgdGhpcy5yaW5nc0dmeC5saW5lU3R5bGUoMiwgMHhjOTk0MmUsIDAuNSk7XG4gICAgICB0aGlzLnJpbmdzR2Z4LnN0cm9rZUNpcmNsZShodWIueCwgaHViLnksIHIyKTtcblxuICAgICAgLy8gMy4gT3V0ZXIgWmVyby1TdXJwbHVzIE9wZXJhdGlvbmFsIFJlYWNoIFJpbmcgKGRhc2hlZCB0ZXJyYWNvdHRhKVxuICAgICAgY29uc3QgcjMgPSByaW5ncy5tYXhKdW5nbGVLbSAqIFBYX1BFUl9LTTtcbiAgICAgIHRoaXMuZHJhd0Rhc2hlZENpcmNsZSh0aGlzLnJpbmdzR2Z4LCBodWIueCwgaHViLnksIHIzLCAweGM0NTMzNSwgMC43OCwgMywgNDQpO1xuXG4gICAgICAvLyA0LiBJZiBjb25uZWN0ZWQgdG8gYSBTYWNiZSwgZmFpbnQgaXZvcnkgb3V0ZXIgY2F1c2V3YXkgcmVhY2ggaGFsb1xuICAgICAgaWYgKHJpbmdzLmhhc1NhY2JlKSB7XG4gICAgICAgIGNvbnN0IHJTYWNiZSA9IHJpbmdzLm1heFNhY2JlS20gKiBQWF9QRVJfS007XG4gICAgICAgIHRoaXMuZHJhd0Rhc2hlZENpcmNsZSh0aGlzLnJpbmdzR2Z4LCBodWIueCwgaHViLnksIHJTYWNiZSwgMHhmMmU0YzQsIDAuNDIsIDIsIDY0KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEYXNoZWRDaXJjbGUoXG4gICAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgY3g6IG51bWJlcixcbiAgICBjeTogbnVtYmVyLFxuICAgIHJhZGl1czogbnVtYmVyLFxuICAgIGNvbG9yOiBudW1iZXIsXG4gICAgYWxwaGE6IG51bWJlcixcbiAgICBsaW5lV2lkdGg6IG51bWJlcixcbiAgICBzZWdtZW50czogbnVtYmVyLFxuICApOiB2b2lkIHtcbiAgICBnZngubGluZVN0eWxlKGxpbmVXaWR0aCwgY29sb3IsIGFscGhhKTtcbiAgICBjb25zdCBzdGVwID0gKE1hdGguUEkgKiAyKSAvIHNlZ21lbnRzO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2VnbWVudHM7IGkgKz0gMikge1xuICAgICAgY29uc3QgYTAgPSBpICogc3RlcDtcbiAgICAgIGNvbnN0IGExID0gKGkgKyAxKSAqIHN0ZXA7XG4gICAgICBnZnguYmVnaW5QYXRoKCk7XG4gICAgICBnZnguYXJjKGN4LCBjeSwgcmFkaXVzLCBhMCwgYTEsIGZhbHNlKTtcbiAgICAgIGdmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RWRnZXModW5sb2NrZWQ6IFNldDxzdHJpbmc+KTogdm9pZCB7XG4gICAgdGhpcy5lZGdlc0dmeC5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBjb250YWluZXIgb2YgdGhpcy5lZGdlTGFiZWxzKSB7XG4gICAgICBjb25zdCBlZGdlID0gY29udGFpbmVyLmdldERhdGEoJ2VkZ2UnKSBhcyBNYXBFZGdlO1xuICAgICAgY29uc3QgYmcgPSBjb250YWluZXIuZ2V0RGF0YSgnYmcnKSBhcyBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gICAgICBjb25zdCBsYWJlbCA9IGNvbnRhaW5lci5nZXREYXRhKCdsYWJlbCcpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gICAgICBjb25zdCB2aXNpYmxlID0gdW5sb2NrZWQuaGFzKGVkZ2UuZnJvbSkgJiYgdW5sb2NrZWQuaGFzKGVkZ2UudG8pO1xuICAgICAgY29udGFpbmVyLnNldFZpc2libGUodmlzaWJsZSk7XG4gICAgICBpZiAoIXZpc2libGUpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBhID0gZ2V0Tm9kZUJ5SWQoZWRnZS5mcm9tKSE7XG4gICAgICBjb25zdCBiID0gZ2V0Tm9kZUJ5SWQoZWRnZS50bykhO1xuICAgICAgY29uc3QgdGVycmFpbiA9IGdldEVmZmVjdGl2ZVRlcnJhaW4oZWRnZSwgdGhpcy5wYXZlZEVkZ2VzKTtcbiAgICAgIGNvbnN0IHNwZWMgPSBURVJSQUlOX1NQRUNTW3RlcnJhaW5dO1xuXG4gICAgICAvLyBEcmF3IHN0eWxlZCB0ZXJyYWluIHJvYWQgYmV0d2VlbiBhIGFuZCBiXG4gICAgICBpZiAodGVycmFpbiA9PT0gJ3NhY2JlJykge1xuICAgICAgICAvLyBSYWlzZWQgd2hpdGUgbGltZXN0b25lIGNhdXNld2F5IHdpdGggZGFyayBzdG9uZSBib3JkZXJcbiAgICAgICAgdGhpcy5lZGdlc0dmeC5saW5lU3R5bGUoMTEsIDB4NGI0MjM0LCAwLjc1KTtcbiAgICAgICAgdGhpcy5lZGdlc0dmeC5saW5lQmV0d2VlbihhLngsIGEueSwgYi54LCBiLnkpO1xuICAgICAgICB0aGlzLmVkZ2VzR2Z4LmxpbmVTdHlsZSg3LCAweGY0ZWJkNiwgMC45Nik7XG4gICAgICAgIHRoaXMuZWRnZXNHZngubGluZUJldHdlZW4oYS54LCBhLnksIGIueCwgYi55KTtcbiAgICAgIH0gZWxzZSBpZiAodGVycmFpbiA9PT0gJ2p1bmdsZScpIHtcbiAgICAgICAgdGhpcy5lZGdlc0dmeC5saW5lU3R5bGUoNywgMHgxYjM2MjgsIDAuNik7XG4gICAgICAgIHRoaXMuZWRnZXNHZngubGluZUJldHdlZW4oYS54LCBhLnksIGIueCwgYi55KTtcbiAgICAgICAgdGhpcy5lZGdlc0dmeC5saW5lU3R5bGUoNCwgMHg0YThmNjUsIDAuODUpO1xuICAgICAgICB0aGlzLmVkZ2VzR2Z4LmxpbmVCZXR3ZWVuKGEueCwgYS55LCBiLngsIGIueSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBTd2FtcHkgYmFqbzogbXVkZHkgZGFzaGVkLWxpa2UgZGFyayB0ZWFsIGNvcnJpZG9yXG4gICAgICAgIHRoaXMuZWRnZXNHZngubGluZVN0eWxlKDgsIDB4MjYzZjQyLCAwLjY1KTtcbiAgICAgICAgdGhpcy5lZGdlc0dmeC5saW5lQmV0d2VlbihhLngsIGEueSwgYi54LCBiLnkpO1xuICAgICAgICB0aGlzLmVkZ2VzR2Z4LmxpbmVTdHlsZSg0LCAweDZjOWJhMCwgMC45KTtcbiAgICAgICAgdGhpcy5lZGdlc0dmeC5saW5lQmV0d2VlbihhLngsIGEueSwgYi54LCBiLnkpO1xuICAgICAgfVxuXG4gICAgICAvLyBFZGdlIGRpc3RhbmNlICYgdGVycmFpbiBwaWxsXG4gICAgICBjb25zdCBjYW5QYXZlID1cbiAgICAgICAgdGhpcy5taXNzaW9uLnVubG9ja2VkVG9vbHMuc2FjYmVVcGdyYWRlICYmXG4gICAgICAgIGVkZ2UudXBncmFkYWJsZVRvU2FjYmUgJiZcbiAgICAgICAgdGVycmFpbiAhPT0gJ3NhY2JlJztcbiAgICAgIGNvbnN0IHBpbGxUZXh0ID0gYCR7ZWRnZS5kaXN0YW5jZUttfWttICR7c3BlYy5zaG9ydExhYmVsfSR7Y2FuUGF2ZSA/ICcgXHUyNjkyJyA6ICcnfWA7XG4gICAgICBsYWJlbC5zZXRUZXh0KHBpbGxUZXh0KTtcblxuICAgICAgY29uc3QgcGFkWCA9IDg7XG4gICAgICBjb25zdCBwYWRZID0gNDtcbiAgICAgIGNvbnN0IHcgPSBsYWJlbC53aWR0aCArIHBhZFggKiAyO1xuICAgICAgY29uc3QgaCA9IGxhYmVsLmhlaWdodCArIHBhZFkgKiAyO1xuICAgICAgYmcuY2xlYXIoKTtcbiAgICAgIGNvbnN0IGZpbGxDb2wgPVxuICAgICAgICB0ZXJyYWluID09PSAnc2FjYmUnID8gMHgzYjMzMjYgOiB0ZXJyYWluID09PSAnYmFqbycgPyAweDIwM2I0MCA6IDB4MWUzNTI4O1xuICAgICAgY29uc3Qgc3Ryb2tlQ29sID1cbiAgICAgICAgdGVycmFpbiA9PT0gJ3NhY2JlJyA/IDB4ZjJlNGM0IDogdGVycmFpbiA9PT0gJ2Jham8nID8gMHg3Y2I1YmMgOiAweDZkYmI4NztcbiAgICAgIGJnLmZpbGxTdHlsZShmaWxsQ29sLCAwLjkpO1xuICAgICAgYmcuZmlsbFJvdW5kZWRSZWN0KC13IC8gMiwgLWggLyAyLCB3LCBoLCA4KTtcbiAgICAgIGJnLmxpbmVTdHlsZSgxLjUsIHN0cm9rZUNvbCwgMC45KTtcbiAgICAgIGJnLnN0cm9rZVJvdW5kZWRSZWN0KC13IC8gMiwgLWggLyAyLCB3LCBoLCA4KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdQbGFubmVkUm91dGUoZXZhbHVhdGlvbjogUm91dGVFdmFsdWF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5yb3V0ZUdmeC5jbGVhcigpO1xuICAgIGlmICh0aGlzLnBhdGgubGVuZ3RoIDwgMikgcmV0dXJuO1xuXG4gICAgZm9yIChjb25zdCBsZWcgb2YgZXZhbHVhdGlvbi5sZWdzKSB7XG4gICAgICBjb25zdCBjb2xvciA9IGxlZy5mZWFzaWJsZSA/IDB4ZjViNzNiIDogMHhkOTQ4M2I7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlZy5ub2RlUGF0aC5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgICAgY29uc3QgYSA9IGdldE5vZGVCeUlkKGxlZy5ub2RlUGF0aFtpXSk7XG4gICAgICAgIGNvbnN0IGIgPSBnZXROb2RlQnlJZChsZWcubm9kZVBhdGhbaSArIDFdKTtcbiAgICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcblxuICAgICAgICAvLyBHbG93IHVuZGVyLXN0cm9rZVxuICAgICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVTdHlsZSgxNCwgY29sb3IsIDAuMjUpO1xuICAgICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVCZXR3ZWVuKGEueCwgYS55LCBiLngsIGIueSk7XG5cbiAgICAgICAgLy8gQ3Jpc3Agcm91dGUgbGluZVxuICAgICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVTdHlsZSg1LCBjb2xvciwgMC45NSk7XG4gICAgICAgIHRoaXMucm91dGVHZngubGluZUJldHdlZW4oYS54LCBhLnksIGIueCwgYi55KTtcblxuICAgICAgICAvLyBEaXJlY3Rpb24gYXJyb3doZWFkIGF0IDYyJSBhbG9uZyBzZWdtZW50XG4gICAgICAgIGNvbnN0IG14ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueCwgYi54LCAwLjYyKTtcbiAgICAgICAgY29uc3QgbXkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS55LCBiLnksIDAuNjIpO1xuICAgICAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIoYi55IC0gYS55LCBiLnggLSBhLngpO1xuICAgICAgICBjb25zdCBoZWFkID0gMTM7XG4gICAgICAgIHRoaXMucm91dGVHZnguZmlsbFN0eWxlKGNvbG9yLCAxKTtcbiAgICAgICAgdGhpcy5yb3V0ZUdmeC5maWxsVHJpYW5nbGUoXG4gICAgICAgICAgbXggKyBNYXRoLmNvcyhhbmdsZSkgKiBoZWFkLFxuICAgICAgICAgIG15ICsgTWF0aC5zaW4oYW5nbGUpICogaGVhZCxcbiAgICAgICAgICBteCArIE1hdGguY29zKGFuZ2xlICsgMi40NSkgKiBoZWFkLFxuICAgICAgICAgIG15ICsgTWF0aC5zaW4oYW5nbGUgKyAyLjQ1KSAqIGhlYWQsXG4gICAgICAgICAgbXggKyBNYXRoLmNvcyhhbmdsZSAtIDIuNDUpICogaGVhZCxcbiAgICAgICAgICBteSArIE1hdGguc2luKGFuZ2xlIC0gMi40NSkgKiBoZWFkLFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTm9kZXNWaXN1YWxzKHVubG9ja2VkOiBTZXQ8c3RyaW5nPik6IHZvaWQge1xuICAgIGNvbnN0IGxhc3RJblBhdGggPSB0aGlzLnBhdGhbdGhpcy5wYXRoLmxlbmd0aCAtIDFdO1xuICAgIGNvbnN0IG5leHRSZWFjaGFibGUgPSBuZXcgU2V0KGdldE5laWdoYm9ycyhsYXN0SW5QYXRoLCB0aGlzLm1pc3Npb24udW5sb2NrZWROb2RlcykpO1xuXG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy5ub2RlVmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IGlzVW5sb2NrZWQgPSB1bmxvY2tlZC5oYXMoaWQpO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRWaXNpYmxlKGlzVW5sb2NrZWQpO1xuICAgICAgaWYgKCFpc1VubG9ja2VkKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgaXNTdGFnaW5nID0gdGhpcy5zdGFnaW5nUG9zdHMuaGFzKGlkKSAmJiB2aXMubm9kZS5raW5kID09PSAnc2V0dGxlbWVudCc7XG4gICAgICBjb25zdCBpc09yaWdpbiA9IGlkID09PSB0aGlzLm1pc3Npb24ub3JpZ2luSWQ7XG4gICAgICBjb25zdCBpc1RhcmdldCA9IGlkID09PSB0aGlzLm1pc3Npb24udGFyZ2V0SWQ7XG4gICAgICBjb25zdCBpc0luUGF0aCA9IHRoaXMucGF0aC5pbmNsdWRlcyhpZCk7XG4gICAgICBjb25zdCBpc05leHRDYW5kaWRhdGUgPSBuZXh0UmVhY2hhYmxlLmhhcyhpZCkgJiYgIWlzSW5QYXRoO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHRoaXMuc2VsZWN0ZWROb2RlSWQgPT09IGlkO1xuXG4gICAgICAvLyBTd2FwIHRleHR1cmUgdG8gc3RhZ2luZ19wb3N0IHdoZW4gYWxsaWVkIVxuICAgICAgaWYgKHZpcy5ub2RlLmtpbmQgPT09ICdzZXR0bGVtZW50Jykge1xuICAgICAgICBjb25zdCB3YW50S2V5ID0gaXNTdGFnaW5nID8gJ3N0YWdpbmdfcG9zdCcgOiAnc2V0dGxlbWVudCc7XG4gICAgICAgIGlmICh2aXMuc3ByaXRlLnRleHR1cmUua2V5ICE9PSB3YW50S2V5KSB7XG4gICAgICAgICAgdmlzLnNwcml0ZS5zZXRUZXh0dXJlKHdhbnRLZXkpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIERyYXcgc2VsZWN0aW9uIC8gc3RhdHVzIGhhbG9cbiAgICAgIHZpcy5oYWxvLmNsZWFyKCk7XG4gICAgICBpZiAoaXNTZWxlY3RlZCkge1xuICAgICAgICB2aXMuaGFsby5saW5lU3R5bGUoNCwgMHhmN2QwNjAsIDAuOTUpO1xuICAgICAgICB2aXMuaGFsby5zdHJva2VDaXJjbGUoMCwgLTQsIDU0KTtcbiAgICAgIH0gZWxzZSBpZiAoaXNUYXJnZXQpIHtcbiAgICAgICAgdmlzLmhhbG8ubGluZVN0eWxlKDQsIDB4ZTA1ZDQ0LCAwLjkpO1xuICAgICAgICB2aXMuaGFsby5zdHJva2VDaXJjbGUoMCwgLTQsIDU4KTtcbiAgICAgIH0gZWxzZSBpZiAoaXNTdGFnaW5nKSB7XG4gICAgICAgIHZpcy5oYWxvLmxpbmVTdHlsZSgzLjUsIDB4MzViMDkyLCAwLjk1KTtcbiAgICAgICAgdmlzLmhhbG8uc3Ryb2tlQ2lyY2xlKDAsIC00LCA0OCk7XG4gICAgICB9IGVsc2UgaWYgKGlzTmV4dENhbmRpZGF0ZSkge1xuICAgICAgICB2aXMuaGFsby5saW5lU3R5bGUoMywgMHhmNWI3M2IsIDAuNzIpO1xuICAgICAgICB2aXMuaGFsby5zdHJva2VDaXJjbGUoMCwgLTQsIDQ2KTtcbiAgICAgIH1cblxuICAgICAgLy8gVGFnIHN1YnRpdGxlXG4gICAgICBsZXQgdGFnID0gJyc7XG4gICAgICBpZiAoaXNPcmlnaW4pIHRhZyA9ICdPUklHSU4gSFVCJztcbiAgICAgIGVsc2UgaWYgKGlzVGFyZ2V0KSB0YWcgPSAnVEFSR0VUIEdPQUwnO1xuICAgICAgZWxzZSBpZiAoaXNTdGFnaW5nKSB0YWcgPSAnQUxMWSBTVEFHSU5HIFBPU1QnO1xuICAgICAgZWxzZSBpZiAoaXNJblBhdGgpIHRhZyA9ICdXQVlQT0lOVCc7XG4gICAgICBlbHNlIGlmIChpc05leHRDYW5kaWRhdGUpIHRhZyA9ICdUQVAgVE8gUk9VVEUnO1xuICAgICAgdmlzLnRhZ1RleHQuc2V0VGV4dCh0YWcpO1xuXG4gICAgICAvLyBDb250cmFzdCBwbGF0ZSBiZWhpbmQgbm9kZSBuYW1lICsgdGFnXG4gICAgICBjb25zdCB3ID0gTWF0aC5tYXgodmlzLm5hbWVUZXh0LndpZHRoLCB2aXMudGFnVGV4dC53aWR0aCkgKyAyMjtcbiAgICAgIGNvbnN0IGggPSB0YWcgPyA0MiA6IDI2O1xuICAgICAgdmlzLmJhZGdlQmcuY2xlYXIoKTtcbiAgICAgIHZpcy5iYWRnZUJnLmZpbGxTdHlsZSgweDFiMjQxZSwgMC44OCk7XG4gICAgICB2aXMuYmFkZ2VCZy5maWxsUm91bmRlZFJlY3QoLXcgLyAyLCAzMSwgdywgaCwgOCk7XG4gICAgICB2aXMuYmFkZ2VCZy5saW5lU3R5bGUoXG4gICAgICAgIDEuNSxcbiAgICAgICAgaXNUYXJnZXQgPyAweGUwNWQ0NCA6IGlzU3RhZ2luZyA/IDB4MzViMDkyIDogaXNJblBhdGggPyAweGY1YjczYiA6IDB4YjVhMTdkLFxuICAgICAgICAwLjksXG4gICAgICApO1xuICAgICAgdmlzLmJhZGdlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLXcgLyAyLCAzMSwgdywgaCwgOCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3UHVsc2VGeCgpOiB2b2lkIHtcbiAgICB0aGlzLmZ4R2Z4LmNsZWFyKCk7XG4gICAgaWYgKCF0aGlzLm1pc3Npb24pIHJldHVybjtcblxuICAgIGNvbnN0IHB1bHNlID0gKE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogMy41KSArIDEpIC8gMjtcbiAgICBjb25zdCBoaWdobGlnaHRJZCA9IHRoaXMudHV0b3JpYWxIaWdobGlnaHROb2RlSWQgPz8gdGhpcy5taXNzaW9uLnRhcmdldElkO1xuICAgIGNvbnN0IG5vZGUgPSBnZXROb2RlQnlJZChoaWdobGlnaHRJZCk7XG4gICAgaWYgKCFub2RlKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLm1pc3Npb24udW5sb2NrZWROb2Rlcy5pbmNsdWRlcyhoaWdobGlnaHRJZCkpIHJldHVybjtcblxuICAgIGNvbnN0IHIgPSA1MiArIHB1bHNlICogMTQ7XG4gICAgY29uc3QgY29sID0gdGhpcy50dXRvcmlhbEhpZ2hsaWdodE5vZGVJZCA/IDB4ZjdkMDYwIDogMHhlMDVkNDQ7XG4gICAgdGhpcy5meEdmeC5saW5lU3R5bGUoMywgY29sLCAwLjc1IC0gcHVsc2UgKiAwLjQ1KTtcbiAgICB0aGlzLmZ4R2Z4LnN0cm9rZUNpcmNsZShub2RlLngsIG5vZGUueSAtIDQsIHIpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmFMYXlvdXQodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG5cbiAgICAvLyBGaXQgdGhlIDE2MDB4OTAwIFBldFx1MDBFOW4gbWFwIGNsZWFubHkgd2l0aCByb29tIGZvciB0b3AvYm90dG9tIEhVRCBwbGF0ZXNcbiAgICBjb25zdCBpc1BvcnRyYWl0ID0gdmlld0ggPiB2aWV3VztcbiAgICBjb25zdCBwYWRYID0gaXNQb3J0cmFpdCA/IDQwIDogMTIwO1xuICAgIGNvbnN0IHBhZFkgPSBpc1BvcnRyYWl0ID8gMTkwIDogMTUwO1xuICAgIGNvbnN0IHpvb21YID0gdmlld1cgLyAoTUFQX1dJRFRIICsgcGFkWCk7XG4gICAgY29uc3Qgem9vbVkgPSB2aWV3SCAvIChNQVBfSEVJR0hUICsgcGFkWSk7XG4gICAgY29uc3Qgem9vbSA9IE1hdGgubWF4KDAuMjQsIE1hdGgubWluKHpvb21YLCB6b29tWSkpO1xuXG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKE1BUF9XSURUSCAvIDIsIE1BUF9IRUlHSFQgLyAyICsgKGlzUG9ydHJhaXQgPyAxMCA6IDE4KSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgdHlwZSB7IEdsb3NzYXJ5RW50cnkgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWTogUmVjb3JkPHN0cmluZywgR2xvc3NhcnlFbnRyeT4gPSB7XG4gIHBhY2tfYW5pbWFsczoge1xuICAgIGtleTogJ3BhY2tfYW5pbWFscycsXG4gICAgdGVybTogJ1BhY2sgQW5pbWFscycsXG4gICAgcGxhaW5FbmdsaXNoOlxuICAgICAgJ0xhcmdlIHdvcmtpbmcgYW5pbWFscyBsaWtlIGhvcnNlcywgZG9ua2V5cywgb3hlbiwgb3IgbXVsZXMgdGhhdCBjYXJyeSBoZWF2eSBjYXJnbyBvciBwdWxsIHdoZWVsZWQgY2FydHMuJyxcbiAgICBtYXlhQ29udGV4dDpcbiAgICAgICdBbmNpZW50IE1lc29hbWVyaWNhIGhhZCBubyBkb21lc3RpY2F0ZWQgaG9yc2VzLCBveGVuLCBvciBkb25rZXlzLiBFdmVyeSBiYWcgb2YgbWFpemUsIGphZGUsIG9yIHRvb2xzIG1vdmluZyBvdmVybGFuZCBiZXR3ZWVuIENhbGFrbXVsIGFuZCBUaWthbCBoYWQgdG8gYmUgY2FycmllZCBieSBodW1hbiBwb3J0ZXJzLicsXG4gICAgcmVhbFdvcmxkRXhhbXBsZTpcbiAgICAgICdUaGluayBvZiBjYXJyeWluZyBhbGwgeW91ciBncm9jZXJpZXMgaG9tZSBpbiBhIGJhY2twYWNrIGZvciAyMCBtaWxlcyBpbnN0ZWFkIG9mIGRyaXZpbmcgYSBwaWNrdXAgdHJ1Y2tcdTIwMTR5b3UgY2FuIGNhcnJ5IGZhciBsZXNzIGFuZCB5b3UgZ2V0IHRpcmVkIG11Y2ggZmFzdGVyLicsXG4gIH0sXG4gIGNhbG9yaWNfYnVybjoge1xuICAgIGtleTogJ2NhbG9yaWNfYnVybicsXG4gICAgdGVybTogJ0NhbG9yaWMgQnVybicsXG4gICAgcGxhaW5FbmdsaXNoOlxuICAgICAgJ1RoZSBhbW91bnQgb2YgZm9vZCBlbmVyZ3kgKG1lYXN1cmVkIGluIGtpbG9jYWxvcmllcywgb3Iga2NhbCkgYSBwZXJzb24gdXNlcyB1cCB3aGlsZSB3YWxraW5nIGFuZCBjYXJyeWluZyB3ZWlnaHQuJyxcbiAgICBtYXlhQ29udGV4dDpcbiAgICAgICdXYWxraW5nIDEga2lsb21ldGVyIHRocm91Z2ggZGVuc2UgUGV0XHUwMEU5biBqdW5nbGUgb3Igc3RpY2t5IHN3YW1wcyBidXJucyBmYXIgbW9yZSBjYWxvcmllcyB0aGFuIHdhbGtpbmcgb24gYSBmbGF0IGxpbWVzdG9uZSByb2FkLiBQb3J0ZXJzIGhhZCB0byBlYXQgcGFydCBvZiB0aGUgbWFpemUgdGhleSBjYXJyaWVkIGp1c3QgdG8ga2VlcCBtb3ZpbmchJyxcbiAgICByZWFsV29ybGRFeGFtcGxlOlxuICAgICAgJ0p1c3QgbGlrZSBhIGRlbGl2ZXJ5IHZhbiBidXJucyBtb3JlIGZ1ZWwgZHJpdmluZyB1cGhpbGwgb24gbXVkIHRoYW4gY3J1aXNpbmcgb24gYSBwYXZlZCBoaWdod2F5LCBodW1hbiBwb3J0ZXJzIGJ1cm5lZCBtb3JlIGZvb2QgZW5lcmd5IGluIHJvdWdoIGp1bmdsZS4nLFxuICB9LFxuICBvcGVyYXRpb25hbF9yZWFjaDoge1xuICAgIGtleTogJ29wZXJhdGlvbmFsX3JlYWNoJyxcbiAgICB0ZXJtOiAnT3BlcmF0aW9uYWwgUmVhY2gnLFxuICAgIHBsYWluRW5nbGlzaDpcbiAgICAgICdUaGUgbWF4aW11bSBkaXN0YW5jZSBhIHN1cHBseSB0ZWFtIGNhbiB0cmF2ZWwgYmVmb3JlIHRoZXkgdXNlIHVwIDEwMCUgb2YgdGhlaXIgZm9vZCBqdXN0IHRvIG1ha2UgdGhlIHJvdW5kIHRyaXAuJyxcbiAgICBtYXlhQ29udGV4dDpcbiAgICAgICdPbiB0aGUgbWFwLCB0aGUgb3V0ZXIgZGFzaGVkIHRlcnJhY290dGEgcmluZyBzaG93cyBPcGVyYXRpb25hbCBSZWFjaC4gQmV5b25kIHRoYXQgcmluZywgYSBNYXlhIHBvcnRlciB3b3VsZCBlYXQgdGhlaXIgZW50aXJlIDM1IGtnIG1haXplIHBhY2sganVzdCB3YWxraW5nIHRoZXJlIGFuZCBiYWNrXHUyMDE0bGVhdmluZyB6ZXJvIHN1cHBsaWVzIHRvIGRlbGl2ZXIhJyxcbiAgICByZWFsV29ybGRFeGFtcGxlOlxuICAgICAgJ0FpcnBsYW5lcyBoYXZlIGEgbWF4aW11bSBmbGlnaHQgcmFuZ2UgYmFzZWQgb24gaG93IG11Y2ggZnVlbCB0aGV5IGNhbiBob2xkLiBQYXN0IHRoYXQgcmFuZ2UsIHRoZXkgbXVzdCBzdG9wIHRvIHJlZnVlbC4nLFxuICB9LFxuICBzYWNiZToge1xuICAgIGtleTogJ3NhY2JlJyxcbiAgICB0ZXJtOiAnU2FjYmUgKHBsLiBTYWNiZW9iKScsXG4gICAgcHJvbnVuY2lhdGlvbjogJ1NBSEstYmVoJyxcbiAgICBwbGFpbkVuZ2xpc2g6XG4gICAgICAnQSByYWlzZWQsIHBhdmVkIHdoaXRlIGxpbWVzdG9uZSByb2FkIGJ1aWx0IGJ5IHRoZSBDbGFzc2ljIE1heWEgdGhyb3VnaCBmb3Jlc3RzIGFuZCBzd2FtcHMuJyxcbiAgICBtYXlhQ29udGV4dDpcbiAgICAgICdNZWFuaW5nIFwid2hpdGUgcm9hZFwiIGluIFl1Y2F0ZWMgTWF5YSwgYSBzYWNiZSBrZXB0IHBvcnRlcnMgb3V0IG9mIGRlZXAgbXVkIGFuZCB0YW5nbGVkIHZpbmVzLCBjdXR0aW5nIGNhbG9yaWMgYnVybiBuZWFybHkgaW4gaGFsZiBhbmQgc3RyZXRjaGluZyBob3cgZmFyIHN1cHBsaWVzIGNvdWxkIHRyYXZlbC4nLFxuICAgIHJlYWxXb3JsZEV4YW1wbGU6XG4gICAgICAnUGF2ZWQgaW50ZXJzdGF0ZSBoaWdod2F5cyBhbmQgcmFpbCBsaW5lcyBzZXJ2ZSB0aGUgZXhhY3Qgc2FtZSBwdXJwb3NlIHRvZGF5OiByZWR1Y2luZyBmcmljdGlvbiBzbyBjYXJnbyBtb3ZlcyBmYXN0ZXIgdXNpbmcgbGVzcyBlbmVyZ3kuJyxcbiAgfSxcbiAgYmFqbzoge1xuICAgIGtleTogJ2Jham8nLFxuICAgIHRlcm06ICdCYWpvJyxcbiAgICBwcm9udW5jaWF0aW9uOiAnQkFILWhvaCcsXG4gICAgcGxhaW5FbmdsaXNoOlxuICAgICAgJ0EgbG93LWx5aW5nIHNlYXNvbmFsIHdldGxhbmQgb3Igc2NydWIgc3dhbXAgdGhhdCB0dXJucyBpbnRvIHRoaWNrLCBzdGlja3kgbXVkIGR1cmluZyB0aGUgcmFpbnkgc2Vhc29uLicsXG4gICAgbWF5YUNvbnRleHQ6XG4gICAgICAnUm91Z2hseSA0MCUgb2YgdGhlIFBldFx1MDBFOW4gYmFzaW4gYmV0d2VlbiBDYWxha211bCBhbmQgVGlrYWwgY29uc2lzdHMgb2YgYmFqb3MuIFRydWRnaW5nIHRocm91Z2ggdGhlbSB3aXRoIGEgMzUga2cgcGFjayB3YXMgZXhoYXVzdGluZyBhbmQgYnVybmVkIG92ZXIgMi41XHUwMEQ3IHRoZSBjYWxvcmllcyBvZiBhIHNhY2JlLicsXG4gICAgcmVhbFdvcmxkRXhhbXBsZTpcbiAgICAgICdUcnlpbmcgdG8gaGlrZSB0aHJvdWdoIGFua2xlLWRlZXAgbXVkIHdpdGggYSBoZWF2eSBzY2hvb2wgYmFja3BhY2sgdGFrZXMgbXVjaCBtb3JlIGVuZXJneSBwZXIgc3RlcCB0aGFuIHdhbGtpbmcgb24gYSBzaWRld2Fsay4nLFxuICB9LFxuICBzdGFnaW5nX3Bvc3Q6IHtcbiAgICBrZXk6ICdzdGFnaW5nX3Bvc3QnLFxuICAgIHRlcm06ICdBbGx5LVN0YWdpbmcgUG9zdCcsXG4gICAgcGxhaW5FbmdsaXNoOlxuICAgICAgJ0EgZnJpZW5kbHkgdG93biBhbG9uZyBhIGxvbmcgcm91dGUgd2hlcmUgZm9vZCBpcyBzdG9yZWQgYWhlYWQgb2YgdGltZSBzbyBmcmVzaCByZWxheSB0ZWFtcyBjYW4gdGFrZSBvdmVyLicsXG4gICAgbWF5YUNvbnRleHQ6XG4gICAgICAnQmVjYXVzZSBDYWxha211bCBhbmQgVGlrYWwgd2VyZSBhYm91dCAxMDAga20gYXBhcnQsIG5laXRoZXIgY2l0eSBjb3VsZCBtYXJjaCBzdHJhaWdodCB0byB0aGUgb3RoZXIuIEtpbmdzIGJ1aWx0IGFsbGlhbmNlcyB3aXRoIG1pZC1yb3V0ZSB0b3ducyBsaWtlIEVsIE1pcmFkb3IsIE5hYWNodHVuLCBhbmQgVWF4YWN0XHUwMEZBbiB0byBhY3QgYXMgc3VwcGx5IGh1YnMuJyxcbiAgICByZWFsV29ybGRFeGFtcGxlOlxuICAgICAgJ01vZGVybiBzaGlwcGluZyBjb21wYW5pZXMgdXNlIHJlZ2lvbmFsIGRpc3RyaWJ1dGlvbiB3YXJlaG91c2VzIHNvIGxvY2FsIHRydWNrcyBvbmx5IGRyaXZlIHNob3J0IGhvcHMgaW5zdGVhZCBvZiBvbmUgZHJpdmVyIGNyb3NzaW5nIHRoZSB3aG9sZSBjb3VudHJ5IG5vbnN0b3AuJyxcbiAgfSxcbiAgbWVjYXBhbDoge1xuICAgIGtleTogJ21lY2FwYWwnLFxuICAgIHRlcm06ICdNZWNhcGFsIChUdW1wbGluZSknLFxuICAgIHByb251bmNpYXRpb246ICdtZWgta2FoLVBBSEwnLFxuICAgIHBsYWluRW5nbGlzaDpcbiAgICAgICdBIHdvdmVuIHN0cmFwIHdvcm4gYWNyb3NzIHRoZSBmb3JlaGVhZCB0aGF0IGNvbm5lY3RzIHRvIGEgd29vZGVuIGZyYW1lIG9uIHRoZSBwb3J0ZXJcdTIwMTlzIGJhY2sgdG8gYmFsYW5jZSBoZWF2eSBsb2Fkcy4nLFxuICAgIG1heWFDb250ZXh0OlxuICAgICAgJ0NsYXNzaWMgTWF5YSBwb3J0ZXJzICh0YW1lbWVzKSB1c2VkIHRoZSBtZWNhcGFsIHRvIGNhcnJ5IH4zNSBrZyAoNzcgbGJzKSBvZiBtYWl6ZSBhbG9uZyBuYXJyb3cganVuZ2xlIHRyYWlscyB3aGVyZSB3aGVlbGVkIGNhcnRzIGNvdWxkIG5ldmVyIGZpdC4nLFxuICAgIHJlYWxXb3JsZEV4YW1wbGU6XG4gICAgICAnTW9kZXJuIGhpa2luZyBiYWNrcGFja3MgdXNlIGhpcCBiZWx0cyBhbmQgc2hvdWxkZXIgZnJhbWVzIHRvIHNwcmVhZCB3ZWlnaHQgc2FmZWx5IGFjcm9zcyB0aGUgc3BpbmVcdTIwMTR0aGUgbWVjYXBhbCB3YXMgYW4gaW5nZW5pb3VzIGFuY2llbnQgdmVyc2lvbiBvZiBlcmdvbm9taWMgbG9hZC1iZWFyaW5nLicsXG4gIH0sXG4gIG5ldF9wYXlsb2FkOiB7XG4gICAga2V5OiAnbmV0X3BheWxvYWQnLFxuICAgIHRlcm06ICdOZXQgUGF5bG9hZCcsXG4gICAgcGxhaW5FbmdsaXNoOlxuICAgICAgJ1RoZSBsZWZ0b3ZlciBjYXJnbyB0aGF0IGFjdHVhbGx5IGFycml2ZXMgYXQgdGhlIGRlc3RpbmF0aW9uIGFmdGVyIHN1YnRyYWN0aW5nIHRoZSBmb29kIHRoZSBwb3J0ZXIgYXRlIG9uIHRoZSByb3VuZCB0cmlwLicsXG4gICAgbWF5YUNvbnRleHQ6XG4gICAgICAnSWYgYSBwb3J0ZXIgc3RhcnRzIHdpdGggMzUga2cgb2YgbWFpemUgYW5kIGVhdHMgMjEga2cgb24gdGhlIHdhbGsgb3V0IGFuZCBiYWNrLCB0aGUgTmV0IFBheWxvYWQgZGVsaXZlcmVkIGlzIDE0IGtnLicsXG4gICAgcmVhbFdvcmxkRXhhbXBsZTpcbiAgICAgICdTcGFjZSByb2NrZXRzIGZhY2UgdGhlIHNhbWUgcnVsZTogbW9zdCBvZiBhIHJvY2tldFx1MjAxOXMgbGF1bmNoIHdlaWdodCBpcyBmdWVsLCBsZWF2aW5nIG9ubHkgYSBzbWFsbCBwZXJjZW50YWdlIGFzIGFjdHVhbCBzYXRlbGxpdGUgXCJuZXQgcGF5bG9hZC5cIicsXG4gIH0sXG4gIGJvdHRsZW5lY2s6IHtcbiAgICBrZXk6ICdib3R0bGVuZWNrJyxcbiAgICB0ZXJtOiAnUmVsYXkgQm90dGxlbmVjaycsXG4gICAgcGxhaW5FbmdsaXNoOlxuICAgICAgJ1RoZSBoYXJkZXN0IG9yIGJ1c2llc3Qgc2VjdGlvbiBvZiBhIHN1cHBseSBjaGFpbiB0aGF0IGxpbWl0cyBob3cgbXVjaCBjYXJnbyB0aGUgd2hvbGUgcm91dGUgY2FuIGRlbGl2ZXIuJyxcbiAgICBtYXlhQ29udGV4dDpcbiAgICAgICdJbiBhIG11bHRpLWhvcCBNYXlhIHJlbGF5LCB0aGUgZmlyc3QgbGVnIGxlYXZpbmcgQ2FsYWttdWwgb2Z0ZW4gYmVjb21lcyBhIGJvdHRsZW5lY2sgYmVjYXVzZSBpdCBoYXMgdG8gY2FycnkgZm9vZCBmb3IgdGhlIGRlc3RpbmF0aW9uIFBMVVMgYWxsIHRoZSBmb29kIGVhdGVuIGJ5IGxhdGVyIHJlbGF5IHRlYW1zIScsXG4gICAgcmVhbFdvcmxkRXhhbXBsZTpcbiAgICAgICdJZiBhIDQtbGFuZSBoaWdod2F5IG5hcnJvd3MgZG93biB0byAxIGxhbmUgYXQgYSBicmlkZ2UsIHRoYXQgYnJpZGdlIGlzIHRoZSBib3R0bGVuZWNrIGZvciB0aGUgZW50aXJlIHRyaXAuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiB0ZXJtTGluayhrZXk6IHN0cmluZywgbGFiZWw/OiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCBlbnRyeSA9IEdMT1NTQVJZW2tleV07XG4gIGNvbnN0IHRleHQgPSBsYWJlbCA/PyBlbnRyeT8udGVybSA/PyBrZXk7XG4gIHJldHVybiBgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJnbG9zc2FyeS10ZXJtXCIgZGF0YS10ZXJtPVwiJHtrZXl9XCI+JHt0ZXh0fTwvYnV0dG9uPmA7XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBNYXBFZGdlLCBNYXBOb2RlLCBNaXNzaW9uQ29uZmlnLCBUZXJyYWluVHlwZSwgVHV0b3JpYWxTdGVwIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgdGVybUxpbmsgfSBmcm9tICcuL2dsb3NzYXJ5JztcblxuLy8gQ29yZSBoaXN0b3JpY2FsIHNpbXVsYXRpb24gY29uc3RhbnRzIChDbGFzc2ljIE1heWEgb3ZlcmxhbmQgcG9ydGVyIGxvZ2lzdGljcylcbmV4cG9ydCBjb25zdCBQT1JURVJfTUFYX0xPQURfS0cgPSAzNTsgLy8gfjc3IGxicyBjYXJyaWVkIHdpdGggbWVjYXBhbCB0dW1wbGluZVxuZXhwb3J0IGNvbnN0IE1BSVpFX0tDQUxfUEVSX0tHID0gMzYwMDsgLy8gRHJpZWQgbWFpemUga2VybmVscyBlbmVyZ3kgZGVuc2l0eVxuZXhwb3J0IGNvbnN0IFBPUlRFUl9UT1RBTF9LQ0FMID0gUE9SVEVSX01BWF9MT0FEX0tHICogTUFJWkVfS0NBTF9QRVJfS0c7IC8vIDEyNiwwMDAga2NhbFxuXG5leHBvcnQgaW50ZXJmYWNlIFRlcnJhaW5TcGVjIHtcbiAgaWQ6IFRlcnJhaW5UeXBlO1xuICBsYWJlbDogc3RyaW5nO1xuICBzaG9ydExhYmVsOiBzdHJpbmc7XG4gIGtjYWxQZXJLbVJvdW5kVHJpcDogbnVtYmVyOyAvLyBPdXRib3VuZCBsb2FkZWQgKyB1bmxvYWRlZCByZXR1cm4gKyBjYW1wIHJlc3RcbiAgbWFpemVLZ1BlckttOiBudW1iZXI7XG4gIGRhaWx5U3BlZWRLbTogbnVtYmVyO1xuICBtYXhSZWFjaEttOiBudW1iZXI7XG4gIGNvbG9ySGV4OiBudW1iZXI7XG4gIGNzc0NvbG9yOiBzdHJpbmc7XG4gIHN1bW1hcnk6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRFUlJBSU5fU1BFQ1M6IFJlY29yZDxUZXJyYWluVHlwZSwgVGVycmFpblNwZWM+ID0ge1xuICBzYWNiZToge1xuICAgIGlkOiAnc2FjYmUnLFxuICAgIGxhYmVsOiAnU2FjYmUgKExpbWVzdG9uZSBDYXVzZXdheSknLFxuICAgIHNob3J0TGFiZWw6ICdTYWNiZScsXG4gICAga2NhbFBlckttUm91bmRUcmlwOiAxNTAwLFxuICAgIG1haXplS2dQZXJLbTogMTUwMCAvIE1BSVpFX0tDQUxfUEVSX0tHLCAvLyB+MC40MTcga2cva21cbiAgICBkYWlseVNwZWVkS206IDIyLFxuICAgIG1heFJlYWNoS206IE1hdGguZmxvb3IoUE9SVEVSX1RPVEFMX0tDQUwgLyAxNTAwKSwgLy8gODQga21cbiAgICBjb2xvckhleDogMHhmNGViZDYsXG4gICAgY3NzQ29sb3I6ICcjZThkY2MwJyxcbiAgICBzdW1tYXJ5OiAnUmFpc2VkIHdoaXRlIGxpbWVzdG9uZSByb2FkIFx1MjAxNCBsb3dlc3QgY2Fsb3JpYyBidXJuIGFuZCBmYXN0ZXN0IHBhY2UuJyxcbiAgfSxcbiAganVuZ2xlOiB7XG4gICAgaWQ6ICdqdW5nbGUnLFxuICAgIGxhYmVsOiAnRGVuc2UgUGV0XHUwMEU5biBKdW5nbGUgVHJhaWwnLFxuICAgIHNob3J0TGFiZWw6ICdKdW5nbGUnLFxuICAgIGtjYWxQZXJLbVJvdW5kVHJpcDogMjcwMCxcbiAgICBtYWl6ZUtnUGVyS206IDI3MDAgLyBNQUlaRV9LQ0FMX1BFUl9LRywgLy8gMC43NSBrZy9rbVxuICAgIGRhaWx5U3BlZWRLbTogMTQsXG4gICAgbWF4UmVhY2hLbTogTWF0aC5mbG9vcihQT1JURVJfVE9UQUxfS0NBTCAvIDI3MDApLCAvLyA0NiBrbVxuICAgIGNvbG9ySGV4OiAweDNiN2E1NyxcbiAgICBjc3NDb2xvcjogJyMzYjdhNTcnLFxuICAgIHN1bW1hcnk6ICdIdW1pZCBmb3Jlc3QgY2Fub3B5IHdpdGggcm9vdHMgYW5kIGhpbGxzIFx1MjAxNCBtb2RlcmF0ZS1oaWdoIGNhbG9yaWMgYnVybi4nLFxuICB9LFxuICBiYWpvOiB7XG4gICAgaWQ6ICdiYWpvJyxcbiAgICBsYWJlbDogJ1N3YW1weSBCYWpvIENyb3NzaW5nJyxcbiAgICBzaG9ydExhYmVsOiAnQmFqbycsXG4gICAga2NhbFBlckttUm91bmRUcmlwOiAzOTYwLFxuICAgIG1haXplS2dQZXJLbTogMzk2MCAvIE1BSVpFX0tDQUxfUEVSX0tHLCAvLyAxLjEwIGtnL2ttXG4gICAgZGFpbHlTcGVlZEttOiA5LFxuICAgIG1heFJlYWNoS206IE1hdGguZmxvb3IoUE9SVEVSX1RPVEFMX0tDQUwgLyAzOTYwKSwgLy8gMzEga21cbiAgICBjb2xvckhleDogMHg0Zjc4N2QsXG4gICAgY3NzQ29sb3I6ICcjNGY3ODdkJyxcbiAgICBzdW1tYXJ5OiAnTXVkZHkgc2Vhc29uYWwgd2V0bGFuZCBcdTIwMTQgZXhoYXVzdGluZyBmb290aW5nIGFuZCBoaWdoZXN0IGNhbG9yaWMgYnVybi4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IE1BUF9XSURUSCA9IDE2MDA7XG5leHBvcnQgY29uc3QgTUFQX0hFSUdIVCA9IDkwMDtcbmV4cG9ydCBjb25zdCBQWF9QRVJfS00gPSA5LjU7IC8vIE1hcCBzY2FsZSBmb3IgY29uY2VudHJpYyBwb3J0ZXItcmFuZ2UgcmluZ3NcblxuZXhwb3J0IGNvbnN0IE1BUF9OT0RFUzogTWFwTm9kZVtdID0gW1xuICB7XG4gICAgaWQ6ICdjYWxha211bCcsXG4gICAgbmFtZTogJ0NhbGFrbXVsJyxcbiAgICBtYXlhVGl0bGU6ICdLYWFudWwgKFNuYWtlIEtpbmdkb20pJyxcbiAgICBraW5kOiAnY2FwaXRhbF9vcmlnaW4nLFxuICAgIHg6IDI3MCxcbiAgICB5OiAzMDAsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnTm9ydGhlcm4gQ2xhc3NpYyBNYXlhIHN1cGVycG93ZXIuIExhdW5jaCBwb2ludCBmb3Igb3ZlcmxhbmQgcG9ydGVyIGNhcmF2YW5zIGhlYWRpbmcgc291dGggdGhyb3VnaCB0aGUgUGV0XHUwMEU5bi4nLFxuICAgIGFsbHlOb3RlOiAnSG9tZSBjYXBpdGFsIGdyYW5hcmllcyBcdTIwMTQgZnVsbCBtYWl6ZSBzdG9yZXMgcmVhZHkgZm9yIGRpc3BhdGNoLicsXG4gICAgc3RhZ2luZ0Nvc3Q6IDAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ25hYWNodHVuJyxcbiAgICBuYW1lOiAnTmFhY2h0dW4nLFxuICAgIG1heWFUaXRsZTogJ05vcnRoZXJuIEZyb250aWVyIFRvd24nLFxuICAgIGtpbmQ6ICdzZXR0bGVtZW50JyxcbiAgICB4OiA1OTAsXG4gICAgeTogMjgwLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1N0cmF0ZWdpYyBib3JkZXIgY2l0eSBzaXR0aW5nIGJldHdlZW4gQ2FsYWttdWwgYW5kIFRpa2FsLiBJZGVhbCBmaXJzdCBzdGFnaW5nIGh1YiBhbG9uZyB0aGUgbm9ydGhlcm4gcmlkZ2UuJyxcbiAgICBhbGx5Tm90ZTogJ0xvY2FsIHJ1bGVycyBjYW4gY2FjaGUgbWFpemUgaW4gbGltZXN0b25lIHN0b3JlaG91c2VzIGlmIGdyYW50ZWQgYSBUcmlidXRlIFNlYWwuJyxcbiAgICBzdGFnaW5nQ29zdDogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZWxfbWlyYWRvcicsXG4gICAgbmFtZTogJ0VsIE1pcmFkb3InLFxuICAgIG1heWFUaXRsZTogJ0FuY2llbnQgQmFzaW4gQ3Jvc3Nyb2FkcycsXG4gICAga2luZDogJ3NldHRsZW1lbnQnLFxuICAgIHg6IDQ5NSxcbiAgICB5OiA1MDAsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnSGlzdG9yaWMgUHJlY2xhc3NpYyBjZW50ZXIgc3Vycm91bmRlZCBieSBzZWFzb25hbCBiYWpvcywgZmFtb3VzIGZvciBpdHMgYW5jaWVudCByYWlzZWQgbGltZXN0b25lIHNhY2Jlb2IuJyxcbiAgICBhbGx5Tm90ZTogJ09sZCBzdG9uZSBwbGF0Zm9ybXMgbWFrZSBhbiBleGNlbGxlbnQgcmVsYXkgZGVwb3QgZm9yIHNvdXRoZXJuIGNhcmF2YW5zLicsXG4gICAgc3RhZ2luZ0Nvc3Q6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Jpb19henVsJyxcbiAgICBuYW1lOiAnUlx1MDBFRG8gQXp1bCcsXG4gICAgbWF5YVRpdGxlOiAnRWFzdGVybiBSaXZlciBPdXRwb3N0JyxcbiAgICBraW5kOiAnc2V0dGxlbWVudCcsXG4gICAgeDogOTM1LFxuICAgIHk6IDI2NSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdFYXN0ZXJuIFBldFx1MDBFOW4gdHJhZGluZyBwb3N0IGxpbmtpbmcgcml2ZXIgdmFsbGV5cyB0byB1cGxhbmQgZm9yZXN0IHRyYWlscy4nLFxuICAgIGFsbHlOb3RlOiAnT2ZmZXJzIGEgZHJ5IGVhc3Rlcm4gY29ycmlkb3IgYnlwYXNzaW5nIHRoZSBjZW50cmFsIHN3YW1wcy4nLFxuICAgIHN0YWdpbmdDb3N0OiAxLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbF90aW50YWwnLFxuICAgIG5hbWU6ICdFbCBUaW50YWwnLFxuICAgIG1heWFUaXRsZTogJ1NvdXRoZXJuIENhdXNld2F5IFRvd24nLFxuICAgIGtpbmQ6ICdzZXR0bGVtZW50JyxcbiAgICB4OiA2ODUsXG4gICAgeTogNjYwLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0Nvbm5lY3RlZCB0byBFbCBNaXJhZG9yIGJ5IGFuIGF1dGhlbnRpYyBhbmNpZW50IE1heWEgbGltZXN0b25lIHNhY2JlIGFjcm9zcyB0aGUgbG93bGFuZHMuJyxcbiAgICBhbGx5Tm90ZTogJ1dlbGwtcG9zaXRpb25lZCB3ZXN0ZXJuIHN0YWdpbmcgdG93biBmb3IgZmxhbmtpbmcgYXBwcm9hY2hlcy4nLFxuICAgIHN0YWdpbmdDb3N0OiAxLFxuICB9LFxuICB7XG4gICAgaWQ6ICd1YXhhY3R1bicsXG4gICAgbmFtZTogJ1VheGFjdFx1MDBGQW4nLFxuICAgIG1heWFUaXRsZTogJ0dhdGV3YXkgdG8gVGlrYWwnLFxuICAgIGtpbmQ6ICdzZXR0bGVtZW50JyxcbiAgICB4OiAxMDM1LFxuICAgIHk6IDQzNSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdNYWpvciBDbGFzc2ljIE1heWEgY2l0eSBqdXN0IG5vcnRoIG9mIFRpa2FsLiBDb250cm9sbGluZyBvciBhbGx5aW5nIHdpdGggVWF4YWN0XHUwMEZBbiB1bmxvY2tzIHRoZSBmaW5hbCBob3AuJyxcbiAgICBhbGx5Tm90ZTogJ0Vzc2VudGlhbCBzdGFnaW5nIHBvc3QgZm9yIGFueSBleHBlZGl0aW9uIHRyeWluZyB0byByZWFjaCBUaWthbCBpbnRhY3QuJyxcbiAgICBzdGFnaW5nQ29zdDogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZWxfem90eicsXG4gICAgbmFtZTogJ0VsIFpvdHonLFxuICAgIG1heWFUaXRsZTogJ1dlc3Rlcm4gUmlkZ2UgU3Ryb25naG9sZCcsXG4gICAga2luZDogJ3NldHRsZW1lbnQnLFxuICAgIHg6IDk4MCxcbiAgICB5OiA2OTAsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnSGlsbHRvcCBhbGx5IHRvd24gb3Zlcmxvb2tpbmcgdGhlIHdlc3Rlcm4gYXBwcm9hY2hlcyB0byBUaWthbC4nLFxuICAgIGFsbHlOb3RlOiAnUHJvdmlkZXMgYSBoaWdoLWdyb3VuZCBzdGFnaW5nIGRlcG90IG9uIHRoZSBzb3V0aGVybiBmb3Jlc3Qgcm91dGUuJyxcbiAgICBzdGFnaW5nQ29zdDogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAndGlrYWwnLFxuICAgIG5hbWU6ICdUaWthbCcsXG4gICAgbWF5YVRpdGxlOiAnTXV0dWwgKFNvdXRoZXJuIFJpdmFsKScsXG4gICAga2luZDogJ2NhcGl0YWxfdGFyZ2V0JyxcbiAgICB4OiAxMzM1LFxuICAgIHk6IDU1MCxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdSaXZhbCBDbGFzc2ljIE1heWEgc3VwZXJwb3dlciB+MTAwIGttIHNvdXRoIG9mIENhbGFrbXVsIFx1MjAxNCBjb21wbGV0ZWx5IGJleW9uZCBzaW5nbGUtcG9ydGVyIHJlYWNoIHdpdGhvdXQgcmVsYXkgc3RhZ2luZy4nLFxuICAgIGFsbHlOb3RlOiAnRmluYWwgZXhwZWRpdGlvbiB0YXJnZXQgZm9yIHlvdXIgUGV0XHUwMEU5biBvdmVybGFuZCBsb2dpc3RpY3Mgc3R1ZHkuJyxcbiAgICBzdGFnaW5nQ29zdDogMCxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBNQVBfRURHRVM6IE1hcEVkZ2VbXSA9IFtcbiAge1xuICAgIGlkOiAnY2FsYWttdWwtbmFhY2h0dW4nLFxuICAgIGZyb206ICdjYWxha211bCcsXG4gICAgdG86ICduYWFjaHR1bicsXG4gICAgZGlzdGFuY2VLbTogMjgsXG4gICAgYmFzZVRlcnJhaW46ICdqdW5nbGUnLFxuICAgIHVwZ3JhZGFibGVUb1NhY2JlOiB0cnVlLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnV2VsbC13b3JuIG5vcnRoZXJuIHVwbGFuZCBmb3Jlc3QgdHJhaWwgbGlua2luZyBDYWxha211bCB0byBOYWFjaHR1bi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYWxha211bC1lbF9taXJhZG9yJyxcbiAgICBmcm9tOiAnY2FsYWttdWwnLFxuICAgIHRvOiAnZWxfbWlyYWRvcicsXG4gICAgZGlzdGFuY2VLbTogMjYsXG4gICAgYmFzZVRlcnJhaW46ICdiYWpvJyxcbiAgICB1cGdyYWRhYmxlVG9TYWNiZTogdHJ1ZSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0xvd2xhbmQgc3dhbXAgY29ycmlkb3IgXHUyMDE0IGJydXRhbCBvbiBmb290IHVubGVzcyBwYXZlZCBhcyBhIHJhaXNlZCBsaW1lc3RvbmUgc2FjYmUuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmFhY2h0dW4tZWxfbWlyYWRvcicsXG4gICAgZnJvbTogJ25hYWNodHVuJyxcbiAgICB0bzogJ2VsX21pcmFkb3InLFxuICAgIGRpc3RhbmNlS206IDIyLFxuICAgIGJhc2VUZXJyYWluOiAnanVuZ2xlJyxcbiAgICB1cGdyYWRhYmxlVG9TYWNiZTogdHJ1ZSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0hpbGx5IGp1bmdsZSB0cmFpbCBkZXNjZW5kaW5nIGludG8gdGhlIE1pcmFkb3IgYmFzaW4uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZWxfbWlyYWRvci1lbF90aW50YWwnLFxuICAgIGZyb206ICdlbF9taXJhZG9yJyxcbiAgICB0bzogJ2VsX3RpbnRhbCcsXG4gICAgZGlzdGFuY2VLbTogMjQsXG4gICAgYmFzZVRlcnJhaW46ICdzYWNiZScsXG4gICAgdXBncmFkYWJsZVRvU2FjYmU6IGZhbHNlLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQW4gYXV0aGVudGljIGFuY2llbnQgTWF5YSB3aGl0ZSBsaW1lc3RvbmUgc2FjYmUgKH4yMCsga20pIGJ1aWx0IGFjcm9zcyB0aGUgd2V0bGFuZHMhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmFhY2h0dW4tcmlvX2F6dWwnLFxuICAgIGZyb206ICduYWFjaHR1bicsXG4gICAgdG86ICdyaW9fYXp1bCcsXG4gICAgZGlzdGFuY2VLbTogMzAsXG4gICAgYmFzZVRlcnJhaW46ICdqdW5nbGUnLFxuICAgIHVwZ3JhZGFibGVUb1NhY2JlOiB0cnVlLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnTG9uZyBmb3Jlc3QgcmlkZ2UgcGF0aCBoZWFkaW5nIGVhc3QgdG93YXJkIFJcdTAwRURvIEF6dWwuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmFhY2h0dW4tdWF4YWN0dW4nLFxuICAgIGZyb206ICduYWFjaHR1bicsXG4gICAgdG86ICd1YXhhY3R1bicsXG4gICAgZGlzdGFuY2VLbTogMzQsXG4gICAgYmFzZVRlcnJhaW46ICdiYWpvJyxcbiAgICB1cGdyYWRhYmxlVG9TYWNiZTogdHJ1ZSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0RpcmVjdCBub3J0aC1zb3V0aCBjb3JyaWRvciBjdXQgYnkgd2lkZSBzZWFzb25hbCBiYWpvcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbF9taXJhZG9yLXVheGFjdHVuJyxcbiAgICBmcm9tOiAnZWxfbWlyYWRvcicsXG4gICAgdG86ICd1YXhhY3R1bicsXG4gICAgZGlzdGFuY2VLbTogMzYsXG4gICAgYmFzZVRlcnJhaW46ICdqdW5nbGUnLFxuICAgIHVwZ3JhZGFibGVUb1NhY2JlOiB0cnVlLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnRGVuc2UgcmFpbmZvcmVzdCB0cmFpbCBjdXR0aW5nIHNvdXRoZWFzdCBhY3Jvc3MgY2VudHJhbCBQZXRcdTAwRTluLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Jpb19henVsLXVheGFjdHVuJyxcbiAgICBmcm9tOiAncmlvX2F6dWwnLFxuICAgIHRvOiAndWF4YWN0dW4nLFxuICAgIGRpc3RhbmNlS206IDI4LFxuICAgIGJhc2VUZXJyYWluOiAnanVuZ2xlJyxcbiAgICB1cGdyYWRhYmxlVG9TYWNiZTogdHJ1ZSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0Vhc3Rlcm4gZm9yZXN0IHRyYWlsIGF2b2lkaW5nIHRoZSBkZWVwZXN0IHN3YW1wcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbF90aW50YWwtZWxfem90eicsXG4gICAgZnJvbTogJ2VsX3RpbnRhbCcsXG4gICAgdG86ICdlbF96b3R6JyxcbiAgICBkaXN0YW5jZUttOiAyOSxcbiAgICBiYXNlVGVycmFpbjogJ2p1bmdsZScsXG4gICAgdXBncmFkYWJsZVRvU2FjYmU6IHRydWUsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdTb3V0aGVybiBqdW5nbGUgcGF0aCBsaW5raW5nIEVsIFRpbnRhbCB0byBFbCBab3R6LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3VheGFjdHVuLXRpa2FsJyxcbiAgICBmcm9tOiAndWF4YWN0dW4nLFxuICAgIHRvOiAndGlrYWwnLFxuICAgIGRpc3RhbmNlS206IDI0LFxuICAgIGJhc2VUZXJyYWluOiAnc2FjYmUnLFxuICAgIHVwZ3JhZGFibGVUb1NhY2JlOiBmYWxzZSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1Nob3J0IHdlbGwtY2xlYXJlZCBsaW1lc3RvbmUgY29ycmlkb3IgY29ubmVjdGluZyBVYXhhY3RcdTAwRkFuIGRpcmVjdGx5IGludG8gVGlrYWwuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZWxfem90ei10aWthbCcsXG4gICAgZnJvbTogJ2VsX3pvdHonLFxuICAgIHRvOiAndGlrYWwnLFxuICAgIGRpc3RhbmNlS206IDI3LFxuICAgIGJhc2VUZXJyYWluOiAnanVuZ2xlJyxcbiAgICB1cGdyYWRhYmxlVG9TYWNiZTogdHJ1ZSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1dlc3Rlcm4gZm9yZXN0IGFwcHJvYWNoIGNsaW1iaW5nIHRvd2FyZCBUaWthbFx1MjAxOXMgY2VudHJhbCBwbGF6YS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIGlkOiAndHV0XzEnLFxuICAgIHRpdGxlOiAnV2VsY29tZSwgTG9naXN0aWNzIFJlc2VhcmNoZXIhJyxcbiAgICBib2R5SHRtbDogYEFyb3VuZCA2MDAgQ0UsIHJpdmFsIENsYXNzaWMgTWF5YSBjaXRpZXMgPHN0cm9uZz5DYWxha211bDwvc3Ryb25nPiBhbmQgPHN0cm9uZz5UaWthbDwvc3Ryb25nPiBsYXkgfjEwMCBrbSBhcGFydCBpbiB0aGUgUGV0XHUwMEU5biByYWluZm9yZXN0LiBXaXRoIG5vICR7dGVybUxpbmsoJ3BhY2tfYW5pbWFscycsICdwYWNrIGFuaW1hbHMnKX0gKG5vIGhvcnNlcyBvciBveGVuKSwgZXZlcnkga2lsb2dyYW0gb2YgZm9vZCBtb3ZlZCBvbiBhIGh1bWFuIHBvcnRlclx1MjAxOXMgYmFjayB1c2luZyBhICR7dGVybUxpbmsoJ21lY2FwYWwnLCAnbWVjYXBhbCcpfSBzdHJhcC5gLFxuICAgIGhpbnQ6ICdDbGljayBOZXh0IHRvIGxlYXJuIGhvdyBwb3J0ZXIgcmFuZ2UgcmluZ3Mgd29yay4nLFxuICAgIGhpZ2hsaWdodE5vZGVJZDogJ2NhbGFrbXVsJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndHV0XzInLFxuICAgIHRpdGxlOiAnUmVhZGluZyB0aGUgUG9ydGVyLVJhbmdlIFJpbmdzJyxcbiAgICBib2R5SHRtbDogYEVhY2ggcG9ydGVyIGNhcnJpZXMgPHN0cm9uZz4zNSBrZyBvZiBtYWl6ZTwvc3Ryb25nPi4gQXMgdGhleSB3YWxrLCAke3Rlcm1MaW5rKCdjYWxvcmljX2J1cm4nLCAnY2Fsb3JpYyBidXJuJyl9IGZvcmNlcyB0aGVtIHRvIGVhdCB0aGVpciBvd24gY2FyZ28gdG8gc3Vydml2ZSB0aGUgcm91bmQgdHJpcCEgVGhlIGRhc2hlZCB0ZXJyYWNvdHRhIHJpbmcgYXJvdW5kIENhbGFrbXVsIG1hcmtzIHRoZWlyICR7dGVybUxpbmsoJ29wZXJhdGlvbmFsX3JlYWNoJywgJ29wZXJhdGlvbmFsIHJlYWNoJyl9IFx1MjAxNCBwYXN0IGl0LCB6ZXJvIGZvb2QgaXMgbGVmdCB0byBkZWxpdmVyLmAsXG4gICAgaGludDogJ0NsaWNrIE5leHQgdG8gcGxhbiB5b3VyIGZpcnN0IHN1cHBseSByb3V0ZS4nLFxuICAgIGhpZ2hsaWdodE5vZGVJZDogJ25hYWNodHVuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndHV0XzMnLFxuICAgIHRpdGxlOiAnUGxvdCBZb3VyIEZpcnN0IFJvdXRlJyxcbiAgICBib2R5SHRtbDogYFlvdXIgcm91dGUgc3RhcnRzIGF0IDxzdHJvbmc+Q2FsYWttdWw8L3N0cm9uZz4uIFRhcCBvciBjbGljayA8c3Ryb25nPk5hYWNodHVuPC9zdHJvbmc+IChpbnNpZGUgdGhlIGdyZWVuL2dvbGQgcmFuZ2UgcmluZ3MpIHRvIGNvbm5lY3QgYSBzdXBwbHkgdHJhaWwsIHRoZW4gcHJlc3MgPHN0cm9uZz5EaXNwYXRjaCBQb3J0ZXJzPC9zdHJvbmc+IHRvIHRlc3QgeW91ciAke3Rlcm1MaW5rKCduZXRfcGF5bG9hZCcsICduZXQgcGF5bG9hZCcpfSFgLFxuICAgIGhpbnQ6ICdUYXAgTmFhY2h0dW4gb24gdGhlIG1hcCwgdGhlbiBjbGljayBEaXNwYXRjaCBQb3J0ZXJzLicsXG4gICAgaGlnaGxpZ2h0Tm9kZUlkOiAnbmFhY2h0dW4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IE1JU1NJT05TOiBNaXNzaW9uQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogMSxcbiAgICBjb2RlOiAnQ0FTRSAwMScsXG4gICAgdGl0bGU6ICdCYXNpYyBQb3J0ZXIgUmVhY2gnLFxuICAgIHN1YnRpdGxlOiAnQ2FsYWttdWwgXHUyMTkyIE5hYWNodHVuICgyOCBrbSBKdW5nbGUpJyxcbiAgICBvcmlnaW5JZDogJ2NhbGFrbXVsJyxcbiAgICB0YXJnZXRJZDogJ25hYWNodHVuJyxcbiAgICB0YXJnZXREZWxpdmVyeUtnOiAyNSxcbiAgICBtaW5OZXRQZXJQb3J0ZXJLZzogMTIsXG4gICAgbWF4VG90YWxQb3J0ZXJzOiA0LFxuICAgIHRyaWJ1dGVCdWRnZXQ6IDAsXG4gICAgc2FjYmVCdWRnZXQ6IDAsXG4gICAgdW5sb2NrZWROb2RlczogWydjYWxha211bCcsICduYWFjaHR1bicsICdlbF9taXJhZG9yJ10sXG4gICAgdW5sb2NrZWRUb29sczoge1xuICAgICAgbWFuaWZlc3Q6IGZhbHNlLFxuICAgICAgc2FjYmVVcGdyYWRlOiBmYWxzZSxcbiAgICAgIHN0YWdpbmdQb3N0czogZmFsc2UsXG4gICAgICBib3R0bGVuZWNrSW5zcGVjdG9yOiBmYWxzZSxcbiAgICB9LFxuICAgIGJyaWVmaW5nSHRtbDogYE1lYXN1cmUgaG93IGZhciBhIHNpbmdsZSBodW1hbiBwb3J0ZXIgdGVhbSBjYW4gY2FycnkgbWFpemUgZnJvbSA8c3Ryb25nPkNhbGFrbXVsPC9zdHJvbmc+IHRvIDxzdHJvbmc+TmFhY2h0dW48L3N0cm9uZz4gd2l0aG91dCBydW5uaW5nIG91dCBvZiBmb29kLiBEZWxpdmVyIDxzdHJvbmc+MjUga2c8L3N0cm9uZz4gdXNpbmcgYXQgbW9zdCA8c3Ryb25nPjQgcG9ydGVyczwvc3Ryb25nPi5gLFxuICAgIGNvbmNlcHRXaXphcmQ6IHtcbiAgICAgIGlkOiAnY29uY2VwdF9yZWFjaCcsXG4gICAgICBiYWRnZTogJ0NPUkUgQ09OQ0VQVCAxJyxcbiAgICAgIHRpdGxlOiAnSHVtYW4tUG9ydGVyIENhbG9yaWMgQnVybiAmIE9wZXJhdGlvbmFsIFJlYWNoJyxcbiAgICAgIHN1bW1hcnlIdG1sOiBgRXZlcnkgcG9ydGVyIHN0YXJ0cyB3aXRoIGEgPHN0cm9uZz4zNSBrZyBtYWl6ZSBwYWNrPC9zdHJvbmc+ICgxMjYsMDAwIGtjYWwpLiBCZWNhdXNlIHRoZXkgbXVzdCBlYXQgb24gdGhlIHdheSBvdXQgPGVtPmFuZDwvZW0+IHRoZSB3YWxrIGJhY2sgaG9tZSwgbG9uZ2VyIHRyaXBzIHNocmluayB0aGUgJHt0ZXJtTGluaygnbmV0X3BheWxvYWQnLCAnbmV0IHBheWxvYWQnKX0gdGhhdCBhcnJpdmVzLmAsXG4gICAgICBidWxsZXRQb2ludHM6IFtcbiAgICAgICAgJ0dyZWVuIGlubmVyIHJpbmc6IEhpZ2ggZWZmaWNpZW5jeSAoPjUwJSBvZiBwYWNrIGRlbGl2ZXJlZCkuJyxcbiAgICAgICAgJ0dvbGQgbWlkZGxlIHJpbmc6IE1vZGVyYXRlIGVmZmljaWVuY3kgKDI1XHUyMDEzNTAlIGRlbGl2ZXJlZCkuJyxcbiAgICAgICAgJ0Rhc2hlZCB0ZXJyYWNvdHRhIHJpbmc6IE9wZXJhdGlvbmFsIFJlYWNoIGxpbWl0ICgwIGtnIGxlZnQhKS4nLFxuICAgICAgXSxcbiAgICAgIHJlYWxXb3JsZFRpZUluOlxuICAgICAgICAnSnVzdCBsaWtlIGEgaGlraW5nIHRyaXAgd2hlcmUgeW91IGNhcnJ5IHlvdXIgb3duIHRyYWlsIGZvb2QsIHRoZSBmYXJ0aGVyIHlvdSBoaWtlLCB0aGUgaGVhdmllciB5b3VyIGZvb2QgYmFnIGhhcyB0byBiZS4nLFxuICAgIH0sXG4gICAgc3VjY2Vzc05vdGU6XG4gICAgICAnR3JlYXQgd29yayEgRWFjaCBwb3J0ZXIgYnVybmVkIDIxIGtnIG9mIG1haXplIG9uIHRoZSAyOCBrbSByb3VuZCB0cmlwLCBkZWxpdmVyaW5nIDE0IGtnIG5ldCBcdTIwMTQgc28ganVzdCAyIHBvcnRlcnMgZWFzaWx5IGRlbGl2ZXJlZCAyOCBrZyB0byBOYWFjaHR1bi4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDIsXG4gICAgY29kZTogJ0NBU0UgMDInLFxuICAgIHRpdGxlOiAnVGVycmFpbiAmIFNhY2Jlb2IgRWZmaWNpZW5jeScsXG4gICAgc3VidGl0bGU6ICdDYWxha211bCBcdTIxOTIgRWwgVGludGFsICg1MCBrbSBDb3JyaWRvciknLFxuICAgIG9yaWdpbklkOiAnY2FsYWttdWwnLFxuICAgIHRhcmdldElkOiAnZWxfdGludGFsJyxcbiAgICB0YXJnZXREZWxpdmVyeUtnOiAyOCxcbiAgICBtaW5OZXRQZXJQb3J0ZXJLZzogMTIsXG4gICAgbWF4VG90YWxQb3J0ZXJzOiA0LFxuICAgIHRyaWJ1dGVCdWRnZXQ6IDAsXG4gICAgc2FjYmVCdWRnZXQ6IDEsXG4gICAgdW5sb2NrZWROb2RlczogWydjYWxha211bCcsICduYWFjaHR1bicsICdlbF9taXJhZG9yJywgJ2VsX3RpbnRhbCddLFxuICAgIHVubG9ja2VkVG9vbHM6IHtcbiAgICAgIG1hbmlmZXN0OiB0cnVlLFxuICAgICAgc2FjYmVVcGdyYWRlOiB0cnVlLFxuICAgICAgc3RhZ2luZ1Bvc3RzOiBmYWxzZSxcbiAgICAgIGJvdHRsZW5lY2tJbnNwZWN0b3I6IGZhbHNlLFxuICAgIH0sXG4gICAgYnJpZWZpbmdIdG1sOiBgPHN0cm9uZz5FbCBUaW50YWw8L3N0cm9uZz4gbGllcyA1MCBrbSBzb3V0aCBcdTIwMTQgb3V0c2lkZSBub3JtYWwganVuZ2xlIHJlYWNoISBVc2UgeW91ciA8c3Ryb25nPjEgU2FjYmUgR3JhbnQ8L3N0cm9uZz4gdG8gcGF2ZSB0aGUgc3dhbXB5ICR7dGVybUxpbmsoJ2Jham8nLCAnYmFqbycpfSBiZXR3ZWVuIENhbGFrbXVsIGFuZCBFbCBNaXJhZG9yIGludG8gYSB3aGl0ZSBsaW1lc3RvbmUgJHt0ZXJtTGluaygnc2FjYmUnLCAnc2FjYmUnKX0sIHRoZW4gcm91dGUgdG8gRWwgVGludGFsLmAsXG4gICAgY29uY2VwdFdpemFyZDoge1xuICAgICAgaWQ6ICdjb25jZXB0X3NhY2JlJyxcbiAgICAgIGJhZGdlOiAnTkVXIFNZU1RFTSBVTkxPQ0tFRCcsXG4gICAgICB0aXRsZTogJ1RlcnJhaW4gQ29zdCAmIFdoaXRlIExpbWVzdG9uZSBTYWNiZW9iJyxcbiAgICAgIHN1bW1hcnlIdG1sOiBgTm90IGFsbCBraWxvbWV0ZXJzIGNvc3QgdGhlIHNhbWUgZW5lcmd5ISBPcGVuIHRoZSBuZXcgPHN0cm9uZz5TdXBwbHkgTWFuaWZlc3Q8L3N0cm9uZz4gdG9vbCB0byBjb21wYXJlICR7dGVybUxpbmsoJ2NhbG9yaWNfYnVybicsICdjYWxvcmljIGJ1cm4nKX0gYWNyb3NzIHRlcnJhaW5zOmAsXG4gICAgICBidWxsZXRQb2ludHM6IFtcbiAgICAgICAgJ1N3YW1weSBCYWpvOiAzLDk2MCBrY2FsL2ttICgxLjEwIGtnIG1haXplL2ttKSBcdTIwMTQgZHJhaW5zIHBhY2tzIGZhc3QhJyxcbiAgICAgICAgJ0RlbnNlIEp1bmdsZTogMiw3MDAga2NhbC9rbSAoMC43NSBrZyBtYWl6ZS9rbSkgXHUyMDE0IHN0YW5kYXJkIGZvcmVzdCB0cmFpbC4nLFxuICAgICAgICAnUGF2ZWQgU2FjYmU6IDEsNTAwIGtjYWwva20gKDAuNDIga2cgbWFpemUva20pIFx1MjAxNCBzdHJldGNoZXMgcmVhY2ggdG8gODQga20hJyxcbiAgICAgIF0sXG4gICAgICByZWFsV29ybGRUaWVJbjpcbiAgICAgICAgJ0J1aWxkaW5nIGEgcGF2ZWQgc2FjYmUgd29ya2VkIGxpa2UgdXBncmFkaW5nIGEgZGlydCBsb2dnaW5nIHJvYWQgaW50byBhIHNtb290aCBoaWdod2F5IFx1MjAxNCBjdXR0aW5nIGVuZXJneSB1c2UgcGVyIGtpbG9tZXRlciBieSBtb3JlIHRoYW4gNjAlIScsXG4gICAgfSxcbiAgICBzdWNjZXNzTm90ZTpcbiAgICAgICdCeSBwYXZpbmcgdGhlIENhbGFrbXVsXHUyMDEzRWwgTWlyYWRvciBiYWpvIGludG8gYSBzYWNiZSBhbmQgY29ubmVjdGluZyB0byB0aGUgYW5jaWVudCBFbCBNaXJhZG9yXHUyMDEzRWwgVGludGFsIHNhY2JlLCBwb3J0ZXJzIGN1dCBjYWxvcmljIGJ1cm4gaW4gaGFsZiBhbmQgcmVhY2hlZCA1MCBrbSBpbiBhIHNpbmdsZSBob3AhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAzLFxuICAgIGNvZGU6ICdDQVNFIDAzJyxcbiAgICB0aXRsZTogJ0FsbHktU3RhZ2luZyBSZWxheSBOZXR3b3JrJyxcbiAgICBzdWJ0aXRsZTogJ0NhbGFrbXVsIFx1MjE5MiBVYXhhY3RcdTAwRkFuICh+NjIga20gQ29ycmlkb3IpJyxcbiAgICBvcmlnaW5JZDogJ2NhbGFrbXVsJyxcbiAgICB0YXJnZXRJZDogJ3VheGFjdHVuJyxcbiAgICB0YXJnZXREZWxpdmVyeUtnOiA0MCxcbiAgICBtYXhUb3RhbFBvcnRlcnM6IDE2LFxuICAgIHRyaWJ1dGVCdWRnZXQ6IDEsXG4gICAgc2FjYmVCdWRnZXQ6IDEsXG4gICAgdW5sb2NrZWROb2RlczogWydjYWxha211bCcsICduYWFjaHR1bicsICdlbF9taXJhZG9yJywgJ3Jpb19henVsJywgJ2VsX3RpbnRhbCcsICd1YXhhY3R1biddLFxuICAgIHVubG9ja2VkVG9vbHM6IHtcbiAgICAgIG1hbmlmZXN0OiB0cnVlLFxuICAgICAgc2FjYmVVcGdyYWRlOiB0cnVlLFxuICAgICAgc3RhZ2luZ1Bvc3RzOiB0cnVlLFxuICAgICAgYm90dGxlbmVja0luc3BlY3RvcjogdHJ1ZSxcbiAgICB9LFxuICAgIGJyaWVmaW5nSHRtbDogYFRvIHJlYWNoIDxzdHJvbmc+VWF4YWN0XHUwMEZBbjwvc3Ryb25nPiwgYSBzaW5nbGUgcG9ydGVyIHRlYW0gcnVucyBvdXQgb2YgY2Fsb3JpZXMhIENsaWNrIGFuIGludGVybWVkaWF0ZSB0b3duIChsaWtlIDxzdHJvbmc+TmFhY2h0dW48L3N0cm9uZz4gb3IgPHN0cm9uZz5FbCBNaXJhZG9yPC9zdHJvbmc+KSBhbmQgc3BlbmQgYSA8c3Ryb25nPlRyaWJ1dGUgU2VhbDwvc3Ryb25nPiB0byBidWlsZCBhbiAke3Rlcm1MaW5rKCdzdGFnaW5nX3Bvc3QnLCAnQWxseS1TdGFnaW5nIFBvc3QnKX0sIHRoZW4gZGVsaXZlciA8c3Ryb25nPjQwIGtnPC9zdHJvbmc+IHdpdGggXHUyMjY0IDxzdHJvbmc+MTYgcG9ydGVyczwvc3Ryb25nPi5gLFxuICAgIGNvbmNlcHRXaXphcmQ6IHtcbiAgICAgIGlkOiAnY29uY2VwdF9zdGFnaW5nJyxcbiAgICAgIGJhZGdlOiAnTkVXIFNZU1RFTSBVTkxPQ0tFRCcsXG4gICAgICB0aXRsZTogJ0FsbHktU3RhZ2luZyBQb3N0cyAmIFJlbGF5IEJvdHRsZW5lY2tzJyxcbiAgICAgIHN1bW1hcnlIdG1sOiBgV2hlbiBhIGRlc3RpbmF0aW9uIHNpdHMgb3V0c2lkZSB5b3VyIG91dGVyIHJpbmcsIHlvdSBtdXN0IGVzdGFibGlzaCBhbiAke3Rlcm1MaW5rKCdzdGFnaW5nX3Bvc3QnLCAnQWxseS1TdGFnaW5nIFBvc3QnKX0uIEEgc3RhZ2luZyBwb3N0IHNwYXducyBhIDxzdHJvbmc+ZnJlc2ggc2V0IG9mIHJhbmdlIHJpbmdzPC9zdHJvbmc+IHNvIGEgc2Vjb25kIHJlbGF5IHRlYW0gY2FuIHBpY2sgdXAgY2FjaGVkIG1haXplIWAsXG4gICAgICBidWxsZXRQb2ludHM6IFtcbiAgICAgICAgJ1RhcCBhbnkgbWlkLXJvdXRlIHNldHRsZW1lbnQgYW5kIGNsaWNrIFwiRXN0YWJsaXNoIFN0YWdpbmcgUG9zdFwiLicsXG4gICAgICAgICdMZWcgMSBwb3J0ZXJzIHN0b2NrIHRoZSBkZXBvdDsgTGVnIDIgcG9ydGVycyBjYXJyeSBmb29kIHRoZSByZXN0IG9mIHRoZSB3YXkuJyxcbiAgICAgICAgJ0NoZWNrIHRoZSBSZWxheSBCb3R0bGVuZWNrIEluc3BlY3RvcjogTGVnIDEgbXVzdCBjYXJyeSBmb29kIGZvciBCT1RIIGxlZ3MhJyxcbiAgICAgIF0sXG4gICAgICByZWFsV29ybGRUaWVJbjpcbiAgICAgICAgJ01vZGVybiBwYWNrYWdlIGRlbGl2ZXJ5IHVzZXMgcmVnaW9uYWwgZGlzdHJpYnV0aW9uIGh1YnMgZm9yIHRoZSBleGFjdCBzYW1lIHJlYXNvbjogc3BsaXR0aW5nIG9uZSBpbXBvc3NpYmxlIHRyaXAgaW50byBlZmZpY2llbnQgc2hvcnQgaG9wcy4nLFxuICAgIH0sXG4gICAgc3VjY2Vzc05vdGU6XG4gICAgICAnRXhjZWxsZW50IGRpcGxvbWFjeSEgRXN0YWJsaXNoaW5nIGFuIEFsbHktU3RhZ2luZyBQb3N0IHJlc2V0IHlvdXIgY29uY2VudHJpYyBwb3J0ZXIgcmluZ3MgYW5kIHVubG9ja2VkIGRlZXAgUGV0XHUwMEU5biByZWFjaCB3aGlsZSBrZWVwaW5nIHlvdXIgcG9ydGVyIGNvdW50IHVuZGVyIGJ1ZGdldC4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDQsXG4gICAgY29kZTogJ0NBU0UgMDQnLFxuICAgIHRpdGxlOiAnRnVsbCBDYWxha211bFx1MjAxM1Rpa2FsIFN1cHBseSBMaW5lJyxcbiAgICBzdWJ0aXRsZTogJ0NhbGFrbXVsIFx1MjE5MiBUaWthbCAofjEwMCBrbSBHcmFuZCBDYW1wYWlnbiknLFxuICAgIG9yaWdpbklkOiAnY2FsYWttdWwnLFxuICAgIHRhcmdldElkOiAndGlrYWwnLFxuICAgIHRhcmdldERlbGl2ZXJ5S2c6IDUwLFxuICAgIG1heFRvdGFsUG9ydGVyczogMzIsXG4gICAgdHJpYnV0ZUJ1ZGdldDogMixcbiAgICBzYWNiZUJ1ZGdldDogMSxcbiAgICB1bmxvY2tlZE5vZGVzOiBbXG4gICAgICAnY2FsYWttdWwnLFxuICAgICAgJ25hYWNodHVuJyxcbiAgICAgICdlbF9taXJhZG9yJyxcbiAgICAgICdyaW9fYXp1bCcsXG4gICAgICAnZWxfdGludGFsJyxcbiAgICAgICd1YXhhY3R1bicsXG4gICAgICAnZWxfem90eicsXG4gICAgICAndGlrYWwnLFxuICAgIF0sXG4gICAgdW5sb2NrZWRUb29sczoge1xuICAgICAgbWFuaWZlc3Q6IHRydWUsXG4gICAgICBzYWNiZVVwZ3JhZGU6IHRydWUsXG4gICAgICBzdGFnaW5nUG9zdHM6IHRydWUsXG4gICAgICBib3R0bGVuZWNrSW5zcGVjdG9yOiB0cnVlLFxuICAgIH0sXG4gICAgYnJpZWZpbmdIdG1sOiBgVGhlIHVsdGltYXRlIENsYXNzaWMgTWF5YSBsb2dpc3RpY3MgcHV6emxlOiBzcGFuIHRoZSBmdWxsIDxzdHJvbmc+fjEwMCBrbTwvc3Ryb25nPiBQZXRcdTAwRTluIGNvcnJpZG9yIGZyb20gPHN0cm9uZz5DYWxha211bDwvc3Ryb25nPiB0byA8c3Ryb25nPlRpa2FsPC9zdHJvbmc+ISBDb21iaW5lIHVwIHRvIDxzdHJvbmc+MiBBbGx5LVN0YWdpbmcgUG9zdHM8L3N0cm9uZz4gYW5kIDxzdHJvbmc+MSBTYWNiZSBHcmFudDwvc3Ryb25nPiB0byBkZWxpdmVyIDxzdHJvbmc+NTAga2c8L3N0cm9uZz4gdXNpbmcgXHUyMjY0IDxzdHJvbmc+MzIgcG9ydGVyczwvc3Ryb25nPi5gLFxuICAgIGNvbmNlcHRXaXphcmQ6IHtcbiAgICAgIGlkOiAnY29uY2VwdF9jYW1wYWlnbicsXG4gICAgICBiYWRnZTogJ0ZJTkFMIEVYUEVESVRJT04nLFxuICAgICAgdGl0bGU6ICdUaGUgTXVsdGktSG9wIFN1cHBseSBDaGFpbiBDaGFsbGVuZ2UnLFxuICAgICAgc3VtbWFyeUh0bWw6IGBTcGFubmluZyAxMDAga20gd2l0aG91dCAke3Rlcm1MaW5rKCdwYWNrX2FuaW1hbHMnLCAncGFjayBhbmltYWxzJyl9IHJlcXVpcmVzIGNoYWluaW5nIG11bHRpcGxlIGFsbGllcyBBTkQgY2hvb3NpbmcgbG93LWJ1cm4gJHt0ZXJtTGluaygnc2FjYmUnLCAnc2FjYmUnKX0gY29ycmlkb3JzLiBXYXRjaCB5b3VyICR7dGVybUxpbmsoJ2JvdHRsZW5lY2snLCAnUmVsYXkgQm90dGxlbmVjaycpfSFgLFxuICAgICAgYnVsbGV0UG9pbnRzOiBbXG4gICAgICAgICdFYWNoIGV4dHJhIGhvcCBtdWx0aXBsaWVzIGhvdyBtYW55IHBvcnRlcnMgYXJlIG5lZWRlZCBvbiBMZWcgMS4nLFxuICAgICAgICAnVXNlIHlvdXIgU2FjYmUgR3JhbnQgb24gYSBzd2FtcHkgYmFqbyBvciBrZXkgZmlyc3QtbGVnIGJvdHRsZW5lY2sgdG8gc2xhc2ggdG90YWwgcG9ydGVycyEnLFxuICAgICAgICAnQ29tcGxldGUgdGhpcyBtaXNzaW9uIHRvIHVubG9jayB0aGUgUmVhbC1Xb3JsZCBMb2dpc3RpY3MgQ29ubmVjdGlvbiByZXBvcnQuJyxcbiAgICAgIF0sXG4gICAgICByZWFsV29ybGRUaWVJbjpcbiAgICAgICAgJ0luIGJvdGggYW5jaWVudCBNYXlhIGdlb3BvbGl0aWNzIGFuZCBtb2Rlcm4gZ2xvYmFsIHRyYWRlLCBnZW9ncmFwaHkgYW5kIGVuZXJneS1wZXIta2lsb21ldGVyIGRlY2lkZSB3aGljaCBhbGxpYW5jZXMgbWF0dGVyIG1vc3QuJyxcbiAgICB9LFxuICAgIHN1Y2Nlc3NOb3RlOlxuICAgICAgJ0V4cGVkaXRpb24gQ29tcGxldGUhIFlvdSBzb2x2ZWQgdGhlIENsYXNzaWMgTWF5YSBDYWxha211bFx1MjAxM1Rpa2FsIG92ZXJsYW5kIGxvZ2lzdGljcyBwcm9ibGVtIGFuZCBwcm92ZWQgd2h5IGFsbGlhbmNlcyBhbmQgbGltZXN0b25lIGNhdXNld2F5cyBzaGFwZWQgUGV0XHUwMEU5biBoaXN0b3J5LicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUkVBTF9XT1JMRF9DT05ORUNUSU9OUyA9IFtcbiAge1xuICAgIHRpdGxlOiAnSHViLWFuZC1TcG9rZSBEaXN0cmlidXRpb24gTmV0d29ya3MnLFxuICAgIGFuY2llbnQ6ICdDYWxha211bCBhbGxpZWQgd2l0aCB0b3ducyBsaWtlIE5hYWNodHVuLCBFbCBNaXJhZG9yLCBhbmQgVWF4YWN0XHUwMEZBbiBhcyBtYWl6ZSByZWxheSBkZXBvdHMuJyxcbiAgICBtb2Rlcm46XG4gICAgICAnUGFyY2VsIGNhcnJpZXJzIGFuZCBncm9jZXJ5IGNoYWlucyBidWlsZCByZWdpb25hbCB3YXJlaG91c2VzIGV2ZXJ5IGZldyBodW5kcmVkIG1pbGVzIHNvIGxvY2FsIHRydWNrcyBzdGF5IGluc2lkZSBlZmZpY2llbnQgZGFpbHkgcmFuZ2UgcmluZ3MuJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnSW5mcmFzdHJ1Y3R1cmUgQ3V0cyBFbmVyZ3kgcGVyIEtpbG9tZXRlcicsXG4gICAgYW5jaWVudDogJ1BhdmluZyBhIHN3YW1weSBiYWpvIGludG8gYSByYWlzZWQgd2hpdGUgbGltZXN0b25lIHNhY2JlIGN1dCBwb3J0ZXIgY2Fsb3JpYyBidXJuIGJ5IH42MiUuJyxcbiAgICBtb2Rlcm46XG4gICAgICAnRnJlaWdodCByYWlsLCBwYXZlZCBoaWdod2F5cywgYW5kIGNvbnRhaW5lciBwb3J0cyByZWR1Y2UgZnVlbCBidXJuZWQgcGVyIHRvbi1raWxvbWV0ZXIsIGxvd2VyaW5nIGZvb2QgcHJpY2VzIGFuZCBlbWlzc2lvbnMuJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnVGhlIFwiVHlyYW5ueSBvZiBQYXlsb2FkIHZzLiBGdWVsXCInLFxuICAgIGFuY2llbnQ6ICdBIGh1bWFuIHBvcnRlciBjYXJyeWluZyAzNSBrZyBvZiBtYWl6ZSBlYXRzIHRoZWlyIG93biBjYXJnb1x1MjAxNGxlYXZpbmcgMCBrZyBwYXN0IH40NiBrbSBvZiBqdW5nbGUuJyxcbiAgICBtb2Rlcm46XG4gICAgICAnU3BhY2Ugcm9ja2V0cyBmYWNlIHRoZSBleGFjdCBzYW1lIG1hdGggKHRoZSBUc2lvbGtvdnNreSByb2NrZXQgZXF1YXRpb24pOiBjYXJyeWluZyBmdWVsIHRvIGxpZnQgbW9yZSBmdWVsIGlzIHdoeSByb2NrZXRzIHVzZSBtdWx0aS1zdGFnZSBib29zdGVycyEnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdFbWVyZ2VuY3kgJiBEaXNhc3Rlci1SZWxpZWYgU3RhZ2luZycsXG4gICAgYW5jaWVudDogJ1J1bGVycyBoYWQgdG8gcHJlLXN0b2NrIGdyYW5hcmllcyBhdCBhbGxpZWQgc3RhZ2luZyBwb3N0cyBiZWZvcmUgYW55IGxvbmcgZXhwZWRpdGlvbiBiZWdhbi4nLFxuICAgIG1vZGVybjpcbiAgICAgICdSZWQgQ3Jvc3MgYW5kIEZFTUEgdGVhbXMgcHJlLXBvc2l0aW9uIHdhdGVyLCBmb29kLCBhbmQgZ2VuZXJhdG9ycyBhdCByZWdpb25hbCBzdGFnaW5nIGh1YnMgYmVmb3JlIGh1cnJpY2FuZXMgaGl0IHNvIGxhc3QtbWlsZSBjcmV3cyBjYW4gcmVhY2ggY3V0LW9mZiB0b3ducy4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQge1xuICBNQUlaRV9LQ0FMX1BFUl9LRyxcbiAgTUFQX0VER0VTLFxuICBNQVBfTk9ERVMsXG4gIFBPUlRFUl9NQVhfTE9BRF9LRyxcbiAgVEVSUkFJTl9TUEVDUyxcbn0gZnJvbSAnLi4vZGF0YS9wZXRlbk1hcCc7XG5pbXBvcnQgdHlwZSB7XG4gIExlZ0V2YWx1YXRpb24sXG4gIE1hcEVkZ2UsXG4gIE1hcE5vZGUsXG4gIE1pc3Npb25Db25maWcsXG4gIFJvdXRlRXZhbHVhdGlvbixcbiAgVGVycmFpblR5cGUsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGZ1bmN0aW9uIGdldE5vZGVCeUlkKGlkOiBzdHJpbmcpOiBNYXBOb2RlIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIE1BUF9OT0RFUy5maW5kKChuKSA9PiBuLmlkID09PSBpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmaW5kRWRnZUJldHdlZW4oYTogc3RyaW5nLCBiOiBzdHJpbmcpOiBNYXBFZGdlIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIE1BUF9FREdFUy5maW5kKFxuICAgIChlKSA9PiAoZS5mcm9tID09PSBhICYmIGUudG8gPT09IGIpIHx8IChlLmZyb20gPT09IGIgJiYgZS50byA9PT0gYSksXG4gICk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXROZWlnaGJvcnMobm9kZUlkOiBzdHJpbmcsIHVubG9ja2VkTm9kZXM/OiBzdHJpbmdbXSk6IHN0cmluZ1tdIHtcbiAgY29uc3QgYWxsb3dlZCA9IHVubG9ja2VkTm9kZXMgPyBuZXcgU2V0KHVubG9ja2VkTm9kZXMpIDogbnVsbDtcbiAgY29uc3Qgb3V0OiBzdHJpbmdbXSA9IFtdO1xuICBmb3IgKGNvbnN0IGUgb2YgTUFQX0VER0VTKSB7XG4gICAgbGV0IG90aGVyOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgICBpZiAoZS5mcm9tID09PSBub2RlSWQpIG90aGVyID0gZS50bztcbiAgICBlbHNlIGlmIChlLnRvID09PSBub2RlSWQpIG90aGVyID0gZS5mcm9tO1xuICAgIGlmIChvdGhlciAmJiAoIWFsbG93ZWQgfHwgYWxsb3dlZC5oYXMob3RoZXIpKSkge1xuICAgICAgb3V0LnB1c2gob3RoZXIpO1xuICAgIH1cbiAgfVxuICByZXR1cm4gb3V0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0RWZmZWN0aXZlVGVycmFpbihlZGdlOiBNYXBFZGdlLCBwYXZlZEVkZ2VzOiBTZXQ8c3RyaW5nPik6IFRlcnJhaW5UeXBlIHtcbiAgaWYgKHBhdmVkRWRnZXMuaGFzKGVkZ2UuaWQpKSByZXR1cm4gJ3NhY2JlJztcbiAgcmV0dXJuIGVkZ2UuYmFzZVRlcnJhaW47XG59XG5cbi8qKlxuICogRXZhbHVhdGVzIGEgcGxhbm5lZCByb3V0ZSBmcm9tIG9yaWdpbiB0aHJvdWdoIGludGVybWVkaWF0ZSB3YXlwb2ludHMgdG8gZGVzdGluYXRpb24uXG4gKiBTcGxpdHMgdGhlIHBhdGggaW50byByZWxheSBsZWdzIHdoZW5ldmVyIHRoZSByb3V0ZSBwYXNzZXMgdGhyb3VnaCBhbiBhY3RpdmUgQWxseS1TdGFnaW5nIFBvc3QuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBldmFsdWF0ZVJvdXRlKFxuICBwYXRoOiBzdHJpbmdbXSxcbiAgc3RhZ2luZ1Bvc3RzOiBTZXQ8c3RyaW5nPixcbiAgcGF2ZWRFZGdlczogU2V0PHN0cmluZz4sXG4gIG1pc3Npb246IE1pc3Npb25Db25maWcsXG4pOiBSb3V0ZUV2YWx1YXRpb24ge1xuICBjb25zdCBlZGdlczogTWFwRWRnZVtdID0gW107XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcGF0aC5sZW5ndGggLSAxOyBpKyspIHtcbiAgICBjb25zdCBlID0gZmluZEVkZ2VCZXR3ZWVuKHBhdGhbaV0sIHBhdGhbaSArIDFdKTtcbiAgICBpZiAoZSkgZWRnZXMucHVzaChlKTtcbiAgfVxuXG4gIGlmIChwYXRoLmxlbmd0aCA8IDIgfHwgZWRnZXMubGVuZ3RoICE9PSBwYXRoLmxlbmd0aCAtIDEpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcGF0aCxcbiAgICAgIGVkZ2VzLFxuICAgICAgdG90YWxEaXN0YW5jZUttOiAwLFxuICAgICAgdG90YWxDYWxvcmllc1BlclBvcnRlckNoYWluOiAwLFxuICAgICAgbGVnczogW10sXG4gICAgICBmZWFzaWJsZTogZmFsc2UsXG4gICAgICBmYWlsdXJlUmVhc29uOiAnU2VsZWN0IGEgY29ubmVjdGVkIHNldHRsZW1lbnQgb24gdGhlIG1hcCB0byBiZWdpbiBwbGFubmluZyB5b3VyIHJvdXRlLicsXG4gICAgICByZWFjaGVkVGFyZ2V0OiBmYWxzZSxcbiAgICAgIG5ldFBlclBvcnRlckZpbmFsTGVnS2c6IDAsXG4gICAgICBlZmZlY3RpdmVFbmRUb0VuZFBjdDogMCxcbiAgICAgIHRvdGFsUG9ydGVyc1JlcXVpcmVkOiAwLFxuICAgICAgYm90dGxlbmVja0xlZ0luZGV4OiAtMSxcbiAgICAgIG1lZXRzTWlzc2lvbkdvYWw6IGZhbHNlLFxuICAgIH07XG4gIH1cblxuICAvLyBQYXJ0aXRpb24gcGF0aCBpbnRvIHJlbGF5IGxlZ3MgYXQgZWFjaCBpbnRlcm1lZGlhdGUgc3RhZ2luZyBwb3N0XG4gIGNvbnN0IHJhd0xlZ3M6IHsgbm9kZVBhdGg6IHN0cmluZ1tdOyBsZWdFZGdlczogTWFwRWRnZVtdIH1bXSA9IFtdO1xuICBsZXQgY3VycmVudE5vZGVzID0gW3BhdGhbMF1dO1xuICBsZXQgY3VycmVudEVkZ2VzOiBNYXBFZGdlW10gPSBbXTtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IGVkZ2VzLmxlbmd0aDsgaSsrKSB7XG4gICAgY29uc3QgbmV4dE5vZGUgPSBwYXRoW2kgKyAxXTtcbiAgICBjdXJyZW50Tm9kZXMucHVzaChuZXh0Tm9kZSk7XG4gICAgY3VycmVudEVkZ2VzLnB1c2goZWRnZXNbaV0pO1xuXG4gICAgY29uc3QgaXNMYXN0ID0gaSA9PT0gZWRnZXMubGVuZ3RoIC0gMTtcbiAgICBpZiAoaXNMYXN0IHx8IHN0YWdpbmdQb3N0cy5oYXMobmV4dE5vZGUpKSB7XG4gICAgICByYXdMZWdzLnB1c2goeyBub2RlUGF0aDogY3VycmVudE5vZGVzLCBsZWdFZGdlczogY3VycmVudEVkZ2VzIH0pO1xuICAgICAgY3VycmVudE5vZGVzID0gW25leHROb2RlXTtcbiAgICAgIGN1cnJlbnRFZGdlcyA9IFtdO1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGxlZ3M6IExlZ0V2YWx1YXRpb25bXSA9IFtdO1xuICBsZXQgdG90YWxEaXN0YW5jZUttID0gMDtcbiAgbGV0IHRvdGFsQ2Fsb3JpZXNQZXJQb3J0ZXJDaGFpbiA9IDA7XG4gIGxldCBhbGxGZWFzaWJsZSA9IHRydWU7XG4gIGxldCBmYWlsdXJlUmVhc29uOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG5cbiAgZm9yIChsZXQgaWR4ID0gMDsgaWR4IDwgcmF3TGVncy5sZW5ndGg7IGlkeCsrKSB7XG4gICAgY29uc3QgcmwgPSByYXdMZWdzW2lkeF07XG4gICAgbGV0IGxlZ0Rpc3QgPSAwO1xuICAgIGxldCBsZWdLY2FsID0gMDtcbiAgICBjb25zdCB0ZXJyYWluRGlzdDogUmVjb3JkPFRlcnJhaW5UeXBlLCBudW1iZXI+ID0geyBzYWNiZTogMCwganVuZ2xlOiAwLCBiYWpvOiAwIH07XG5cbiAgICBmb3IgKGNvbnN0IGUgb2YgcmwubGVnRWRnZXMpIHtcbiAgICAgIGNvbnN0IHQgPSBnZXRFZmZlY3RpdmVUZXJyYWluKGUsIHBhdmVkRWRnZXMpO1xuICAgICAgbGVnRGlzdCArPSBlLmRpc3RhbmNlS207XG4gICAgICBsZWdLY2FsICs9IGUuZGlzdGFuY2VLbSAqIFRFUlJBSU5fU1BFQ1NbdF0ua2NhbFBlckttUm91bmRUcmlwO1xuICAgICAgdGVycmFpbkRpc3RbdF0gKz0gZS5kaXN0YW5jZUttO1xuICAgIH1cblxuICAgIGNvbnN0IG1haXplQnVybmVkS2cgPSBsZWdLY2FsIC8gTUFJWkVfS0NBTF9QRVJfS0c7XG4gICAgY29uc3QgbmV0UGF5bG9hZFBlclBvcnRlcktnID0gTWF0aC5tYXgoMCwgUE9SVEVSX01BWF9MT0FEX0tHIC0gbWFpemVCdXJuZWRLZyk7XG4gICAgY29uc3QgZWZmaWNpZW5jeVBjdCA9IChuZXRQYXlsb2FkUGVyUG9ydGVyS2cgLyBQT1JURVJfTUFYX0xPQURfS0cpICogMTAwO1xuICAgIGNvbnN0IGZlYXNpYmxlID0gbmV0UGF5bG9hZFBlclBvcnRlcktnID49IDAuNTtcblxuICAgIGxldCBkb21pbmFudFRlcnJhaW46IFRlcnJhaW5UeXBlID0gJ2p1bmdsZSc7XG4gICAgaWYgKHRlcnJhaW5EaXN0LmJham8gPj0gdGVycmFpbkRpc3QuanVuZ2xlICYmIHRlcnJhaW5EaXN0LmJham8gPj0gdGVycmFpbkRpc3Quc2FjYmUpIHtcbiAgICAgIGRvbWluYW50VGVycmFpbiA9ICdiYWpvJztcbiAgICB9IGVsc2UgaWYgKHRlcnJhaW5EaXN0LnNhY2JlID49IHRlcnJhaW5EaXN0Lmp1bmdsZSAmJiB0ZXJyYWluRGlzdC5zYWNiZSA+PSB0ZXJyYWluRGlzdC5iYWpvKSB7XG4gICAgICBkb21pbmFudFRlcnJhaW4gPSAnc2FjYmUnO1xuICAgIH1cblxuICAgIGlmICghZmVhc2libGUgJiYgYWxsRmVhc2libGUpIHtcbiAgICAgIGFsbEZlYXNpYmxlID0gZmFsc2U7XG4gICAgICBjb25zdCBzdGFydE5hbWUgPSBnZXROb2RlQnlJZChybC5ub2RlUGF0aFswXSk/Lm5hbWUgPz8gcmwubm9kZVBhdGhbMF07XG4gICAgICBjb25zdCBlbmROYW1lID0gZ2V0Tm9kZUJ5SWQocmwubm9kZVBhdGhbcmwubm9kZVBhdGgubGVuZ3RoIC0gMV0pPy5uYW1lID8/IHJsLm5vZGVQYXRoW3JsLm5vZGVQYXRoLmxlbmd0aCAtIDFdO1xuICAgICAgZmFpbHVyZVJlYXNvbiA9IGBMZWcgJHtpZHggKyAxfSAoJHtzdGFydE5hbWV9IFx1MjE5MiAke2VuZE5hbWV9LCAke2xlZ0Rpc3R9IGttKSBleGNlZWRzIHBvcnRlciBvcGVyYXRpb25hbCByZWFjaCEgUG9ydGVycyBidXJuICR7bWFpemVCdXJuZWRLZy50b0ZpeGVkKDEpfSBrZyBvdXQgb2YgdGhlaXIgMzUga2cgcGFjay4gQWRkIGFuIEFsbHktU3RhZ2luZyBQb3N0IG9yIHBhdmUgYSBTYWNiZS5gO1xuICAgIH1cblxuICAgIHRvdGFsRGlzdGFuY2VLbSArPSBsZWdEaXN0O1xuICAgIHRvdGFsQ2Fsb3JpZXNQZXJQb3J0ZXJDaGFpbiArPSBsZWdLY2FsO1xuXG4gICAgbGVncy5wdXNoKHtcbiAgICAgIGxlZ0luZGV4OiBpZHgsXG4gICAgICBmcm9tSWQ6IHJsLm5vZGVQYXRoWzBdLFxuICAgICAgdG9JZDogcmwubm9kZVBhdGhbcmwubm9kZVBhdGgubGVuZ3RoIC0gMV0sXG4gICAgICBodWJTdGFydElkOiBybC5ub2RlUGF0aFswXSxcbiAgICAgIGh1YkVuZElkOiBybC5ub2RlUGF0aFtybC5ub2RlUGF0aC5sZW5ndGggLSAxXSxcbiAgICAgIG5vZGVQYXRoOiBybC5ub2RlUGF0aCxcbiAgICAgIGVkZ2VJZHM6IHJsLmxlZ0VkZ2VzLm1hcCgoZSkgPT4gZS5pZCksXG4gICAgICBkaXN0YW5jZUttOiBsZWdEaXN0LFxuICAgICAgY2Fsb3JpY0J1cm5LY2FsOiBsZWdLY2FsLFxuICAgICAgbWFpemVCdXJuZWRLZyxcbiAgICAgIG5ldFBheWxvYWRQZXJQb3J0ZXJLZyxcbiAgICAgIGVmZmljaWVuY3lQY3QsXG4gICAgICBmZWFzaWJsZSxcbiAgICAgIHBvcnRlcnNOZWVkZWQ6IDAsXG4gICAgICB0b3RhbE1haXplTG9hZGVkS2c6IDAsXG4gICAgICBkZWxpdmVyZWRLZzogMCxcbiAgICAgIGRvbWluYW50VGVycmFpbixcbiAgICB9KTtcbiAgfVxuXG4gIC8vIEJhY2t3YXJkIHJlbGF5IHByb3BhZ2F0aW9uOiBjYWxjdWxhdGUgZXhhY3QgcG9ydGVycyBuZWVkZWQgcGVyIGxlZyB0byBkZWxpdmVyIG1pc3Npb24udGFyZ2V0RGVsaXZlcnlLZ1xuICBsZXQgdG90YWxQb3J0ZXJzUmVxdWlyZWQgPSAwO1xuICBsZXQgYm90dGxlbmVja0xlZ0luZGV4ID0gLTE7XG4gIGxldCBtYXhQb3J0ZXJzT25MZWcgPSAtMTtcblxuICBpZiAoYWxsRmVhc2libGUpIHtcbiAgICBsZXQgcmVxdWlyZWRBdExlZ0VuZEtnID0gbWlzc2lvbi50YXJnZXREZWxpdmVyeUtnO1xuICAgIGZvciAobGV0IGlkeCA9IGxlZ3MubGVuZ3RoIC0gMTsgaWR4ID49IDA7IGlkeC0tKSB7XG4gICAgICBjb25zdCBsZWcgPSBsZWdzW2lkeF07XG4gICAgICBjb25zdCBwb3J0ZXJzID0gTWF0aC5jZWlsKHJlcXVpcmVkQXRMZWdFbmRLZyAvIGxlZy5uZXRQYXlsb2FkUGVyUG9ydGVyS2cpO1xuICAgICAgbGVnLnBvcnRlcnNOZWVkZWQgPSBwb3J0ZXJzO1xuICAgICAgbGVnLnRvdGFsTWFpemVMb2FkZWRLZyA9IHBvcnRlcnMgKiBQT1JURVJfTUFYX0xPQURfS0c7XG4gICAgICBsZWcuZGVsaXZlcmVkS2cgPSBOdW1iZXIoKHBvcnRlcnMgKiBsZWcubmV0UGF5bG9hZFBlclBvcnRlcktnKS50b0ZpeGVkKDEpKTtcbiAgICAgIHRvdGFsUG9ydGVyc1JlcXVpcmVkICs9IHBvcnRlcnM7XG5cbiAgICAgIGlmIChwb3J0ZXJzID4gbWF4UG9ydGVyc09uTGVnKSB7XG4gICAgICAgIG1heFBvcnRlcnNPbkxlZyA9IHBvcnRlcnM7XG4gICAgICAgIGJvdHRsZW5lY2tMZWdJbmRleCA9IGlkeDtcbiAgICAgIH1cblxuICAgICAgLy8gUHJldmlvdXMgbGVnIG11c3Qgc3VwcGx5IHRoZSBleGFjdCBtYWl6ZSBsb2FkZWQgb250byB0aGlzIGxlZydzIHBvcnRlcnNcbiAgICAgIHJlcXVpcmVkQXRMZWdFbmRLZyA9IGxlZy50b3RhbE1haXplTG9hZGVkS2c7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgcmVhY2hlZFRhcmdldCA9IHBhdGhbcGF0aC5sZW5ndGggLSAxXSA9PT0gbWlzc2lvbi50YXJnZXRJZDtcbiAgY29uc3QgbmV0UGVyUG9ydGVyRmluYWxMZWdLZyA9IGxlZ3MubGVuZ3RoID4gMCA/IGxlZ3NbbGVncy5sZW5ndGggLSAxXS5uZXRQYXlsb2FkUGVyUG9ydGVyS2cgOiAwO1xuICBjb25zdCBmaXJzdExlZ0xvYWRlZCA9IGxlZ3MubGVuZ3RoID4gMCA/IGxlZ3NbMF0udG90YWxNYWl6ZUxvYWRlZEtnIDogMDtcbiAgY29uc3QgZWZmZWN0aXZlRW5kVG9FbmRQY3QgPVxuICAgIGFsbEZlYXNpYmxlICYmIGZpcnN0TGVnTG9hZGVkID4gMCA/IChtaXNzaW9uLnRhcmdldERlbGl2ZXJ5S2cgLyBmaXJzdExlZ0xvYWRlZCkgKiAxMDAgOiAwO1xuXG4gIGxldCBtZWV0c01pc3Npb25Hb2FsID0gZmFsc2U7XG4gIGlmIChhbGxGZWFzaWJsZSAmJiByZWFjaGVkVGFyZ2V0KSB7XG4gICAgY29uc3QgdW5kZXJQb3J0ZXJDYXAgPSB0b3RhbFBvcnRlcnNSZXF1aXJlZCA8PSBtaXNzaW9uLm1heFRvdGFsUG9ydGVycztcbiAgICBjb25zdCBtZWV0c01pbk5ldCA9XG4gICAgICBtaXNzaW9uLm1pbk5ldFBlclBvcnRlcktnID09PSB1bmRlZmluZWQgfHxcbiAgICAgIG5ldFBlclBvcnRlckZpbmFsTGVnS2cgPj0gbWlzc2lvbi5taW5OZXRQZXJQb3J0ZXJLZztcbiAgICBtZWV0c01pc3Npb25Hb2FsID0gdW5kZXJQb3J0ZXJDYXAgJiYgbWVldHNNaW5OZXQ7XG4gICAgaWYgKCF1bmRlclBvcnRlckNhcCAmJiAhZmFpbHVyZVJlYXNvbikge1xuICAgICAgZmFpbHVyZVJlYXNvbiA9IGBSb3V0ZSB3b3JrcywgYnV0IHJlcXVpcmVzICR7dG90YWxQb3J0ZXJzUmVxdWlyZWR9IHBvcnRlcnMgKGJ1ZGdldCBsaW1pdDogJHttaXNzaW9uLm1heFRvdGFsUG9ydGVyc30pLiBUcnkgcGF2aW5nIGEgU2FjYmUgb3IgY2hvb3NpbmcgYSBtb3JlIGVmZmljaWVudCBzdGFnaW5nIGh1YiFgO1xuICAgIH0gZWxzZSBpZiAoIW1lZXRzTWluTmV0ICYmICFmYWlsdXJlUmVhc29uKSB7XG4gICAgICBmYWlsdXJlUmVhc29uID0gYE5ldCBwYXlsb2FkIHBlciBwb3J0ZXIgKCR7bmV0UGVyUG9ydGVyRmluYWxMZWdLZy50b0ZpeGVkKDEpfSBrZykgaXMgYmVsb3cgdGhlICR7bWlzc2lvbi5taW5OZXRQZXJQb3J0ZXJLZ30ga2cgZWZmaWNpZW5jeSBnb2FsLiBUcnkgdXBncmFkaW5nIGEgdHJhaWwgdG8gYSBTYWNiZSFgO1xuICAgIH1cbiAgfSBlbHNlIGlmIChhbGxGZWFzaWJsZSAmJiAhcmVhY2hlZFRhcmdldCkge1xuICAgIGNvbnN0IHRhcmdldE5hbWUgPSBnZXROb2RlQnlJZChtaXNzaW9uLnRhcmdldElkKT8ubmFtZSA/PyBtaXNzaW9uLnRhcmdldElkO1xuICAgIGZhaWx1cmVSZWFzb24gPSBgQ29udGludWUgZXh0ZW5kaW5nIHlvdXIgcm91dGUgdW50aWwgaXQgcmVhY2hlcyAke3RhcmdldE5hbWV9LmA7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHBhdGgsXG4gICAgZWRnZXMsXG4gICAgdG90YWxEaXN0YW5jZUttLFxuICAgIHRvdGFsQ2Fsb3JpZXNQZXJQb3J0ZXJDaGFpbixcbiAgICBsZWdzLFxuICAgIGZlYXNpYmxlOiBhbGxGZWFzaWJsZSxcbiAgICBmYWlsdXJlUmVhc29uLFxuICAgIHJlYWNoZWRUYXJnZXQsXG4gICAgbmV0UGVyUG9ydGVyRmluYWxMZWdLZyxcbiAgICBlZmZlY3RpdmVFbmRUb0VuZFBjdCxcbiAgICB0b3RhbFBvcnRlcnNSZXF1aXJlZCxcbiAgICBib3R0bGVuZWNrTGVnSW5kZXgsXG4gICAgbWVldHNNaXNzaW9uR29hbCxcbiAgfTtcbn1cblxuLyoqXG4gKiBDb21wdXRlcyBjb25jZW50cmljIHBvcnRlci1yYW5nZSByaW5nIHJhZGlpIChpbiBrbSkgYXJvdW5kIGEgaHViLlxuICogSWYgdGhlIGh1YiBoYXMgYXQgbGVhc3Qgb25lIGNvbm5lY3RlZCBTYWNiZSwgc2hvd3MgdGhlIGV4dGVuZGVkIHNhY2JlIHJlYWNoIHJpbmcgYXMgd2VsbC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEh1YlJhbmdlUmluZ3NLbShodWJJZDogc3RyaW5nLCBwYXZlZEVkZ2VzOiBTZXQ8c3RyaW5nPik6IHtcbiAgaGlnaEVmZkttOiBudW1iZXI7XG4gIG1lZEVmZkttOiBudW1iZXI7XG4gIG1heEp1bmdsZUttOiBudW1iZXI7XG4gIGhhc1NhY2JlOiBib29sZWFuO1xuICBtYXhTYWNiZUttOiBudW1iZXI7XG59IHtcbiAgY29uc3QgY29ubmVjdGVkID0gTUFQX0VER0VTLmZpbHRlcigoZSkgPT4gZS5mcm9tID09PSBodWJJZCB8fCBlLnRvID09PSBodWJJZCk7XG4gIGNvbnN0IGhhc1NhY2JlID0gY29ubmVjdGVkLnNvbWUoKGUpID0+IGdldEVmZmVjdGl2ZVRlcnJhaW4oZSwgcGF2ZWRFZGdlcykgPT09ICdzYWNiZScpO1xuICByZXR1cm4ge1xuICAgIGhpZ2hFZmZLbTogMjMsIC8vIH41MCUgbmV0IHBheWxvYWQgaW4ganVuZ2xlXG4gICAgbWVkRWZmS206IDM1LCAvLyB+MjUlIG5ldCBwYXlsb2FkIGluIGp1bmdsZVxuICAgIG1heEp1bmdsZUttOiBURVJSQUlOX1NQRUNTLmp1bmdsZS5tYXhSZWFjaEttLCAvLyA0NiBrbVxuICAgIGhhc1NhY2JlLFxuICAgIG1heFNhY2JlS206IFRFUlJBSU5fU1BFQ1Muc2FjYmUubWF4UmVhY2hLbSwgLy8gODQga21cbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBHTE9TU0FSWSwgdGVybUxpbmsgfSBmcm9tICcuLi9kYXRhL2dsb3NzYXJ5JztcbmltcG9ydCB7XG4gIE1BUF9FREdFUyxcbiAgTUlTU0lPTlMsXG4gIFBPUlRFUl9NQVhfTE9BRF9LRyxcbiAgUkVBTF9XT1JMRF9DT05ORUNUSU9OUyxcbiAgVEVSUkFJTl9TUEVDUyxcbiAgVFVUT1JJQUxfU1RFUFMsXG59IGZyb20gJy4uL2RhdGEvcGV0ZW5NYXAnO1xuaW1wb3J0IHtcbiAgZXZhbHVhdGVSb3V0ZSxcbiAgZmluZEVkZ2VCZXR3ZWVuLFxuICBnZXRFZmZlY3RpdmVUZXJyYWluLFxuICBnZXROZWlnaGJvcnMsXG4gIGdldE5vZGVCeUlkLFxufSBmcm9tICcuLi9zaW0vbG9naXN0aWNzJztcbmltcG9ydCB0eXBlIHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBNYXBTY2VuZSB9IGZyb20gJy4uL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgdHlwZSB7IE1pc3Npb25Db25maWcsIFJvdXRlRXZhbHVhdGlvbiwgU2F2ZVByb2dyZXNzLCBTY3JlZW5Nb2RlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEh1ZENhbGxiYWNrcyB7XG4gIG9uU3RhdGVDaGFuZ2U6ICgpID0+IHZvaWQ7XG4gIG9uU2F2ZVByb2dyZXNzOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2NlbmU6IE1hcFNjZW5lO1xuICBwcml2YXRlIGF1ZGlvOiBHYW1lQXVkaW87XG4gIHByaXZhdGUgcHJvZ3Jlc3M6IFNhdmVQcm9ncmVzcztcbiAgcHJpdmF0ZSBjYWxsYmFja3M6IEh1ZENhbGxiYWNrcztcblxuICBwdWJsaWMgc2NyZWVuOiBTY3JlZW5Nb2RlID0gJ3RpdGxlJztcbiAgcHVibGljIGN1cnJlbnRNaXNzaW9uOiBNaXNzaW9uQ29uZmlnID0gTUlTU0lPTlNbMF07XG4gIHB1YmxpYyBwYXRoOiBzdHJpbmdbXSA9IFsnY2FsYWttdWwnXTtcbiAgcHVibGljIHN0YWdpbmdQb3N0cyA9IG5ldyBTZXQ8c3RyaW5nPihbJ2NhbGFrbXVsJ10pO1xuICBwdWJsaWMgcGF2ZWRFZGdlcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwdWJsaWMgc2VsZWN0ZWROb2RlSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuXG4gIHByaXZhdGUgdHV0b3JpYWxJbmRleCA9IC0xOyAvLyAwLi4yIHdoaWxlIGFjdGl2ZVxuICBwcml2YXRlIGFjdGl2ZURyYXdlcjogJ25vbmUnIHwgJ21hbmlmZXN0JyB8ICdyZWxheScgfCAnZ2xvc3NhcnknIHwgJ21pc3Npb25zJyB8ICdyZWFsd29ybGQnID1cbiAgICAnbm9uZSc7XG4gIHByaXZhdGUgdG9hc3RUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gRE9NIEVsZW1lbnRzXG4gIHByaXZhdGUgZWxUaXRsZU92ZXJsYXkhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEh1ZFJvb3QhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbE1pc3Npb25Db2RlITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxNaXNzaW9uVGl0bGUhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbE1pc3Npb25PYmplY3RpdmUhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEJ1ZGdldEJhZGdlcyE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsTXV0ZUJ0biE6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGVsUm91dGVCYXIhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbFJvdXRlU3VtbWFyeSE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsRGlzcGF0Y2hCdG4hOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBlbFJlc2V0QnRuITogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZWxOb2RlQ2FyZCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsVHV0b3JpYWxDYXJkITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxNb2RhbEJhY2tkcm9wITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxNb2RhbENvbnRlbnQhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEdsb3NzYXJ5UG9wb3ZlciE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsVG9hc3QhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbFRvb2xzUm93ITogSFRNTEVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgc2NlbmU6IE1hcFNjZW5lLFxuICAgIGF1ZGlvOiBHYW1lQXVkaW8sXG4gICAgcHJvZ3Jlc3M6IFNhdmVQcm9ncmVzcyxcbiAgICBjYWxsYmFja3M6IEh1ZENhbGxiYWNrcyxcbiAgKSB7XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLnByb2dyZXNzID0gcHJvZ3Jlc3M7XG4gICAgdGhpcy5jYWxsYmFja3MgPSBjYWxsYmFja3M7XG5cbiAgICB0aGlzLmNhY2hlRG9tKCk7XG4gICAgdGhpcy5iaW5kRG9tRXZlbnRzKCk7XG4gICAgdGhpcy5iaW5kU2NlbmVFdmVudHMoKTtcblxuICAgIGNvbnN0IHN0YXJ0TWlzc2lvbiA9XG4gICAgICBNSVNTSU9OUy5maW5kKChtKSA9PiBtLmlkID09PSBwcm9ncmVzcy5jdXJyZW50TWlzc2lvbklkKSA/PyBNSVNTSU9OU1swXTtcbiAgICB0aGlzLmxvYWRNaXNzaW9uKHN0YXJ0TWlzc2lvbi5pZCwgZmFsc2UpO1xuICAgIHRoaXMudXBkYXRlTXV0ZUxhYmVsKCk7XG4gIH1cblxuICBwcml2YXRlIGNhY2hlRG9tKCk6IHZvaWQge1xuICAgIGNvbnN0IHJlcSA9IDxUIGV4dGVuZHMgSFRNTEVsZW1lbnQ+KGlkOiBzdHJpbmcpOiBUID0+IHtcbiAgICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpO1xuICAgICAgaWYgKCFlbCkgdGhyb3cgbmV3IEVycm9yKGBNaXNzaW5nIERPTSBlbGVtZW50ICMke2lkfWApO1xuICAgICAgcmV0dXJuIGVsIGFzIFQ7XG4gICAgfTtcbiAgICB0aGlzLmVsVGl0bGVPdmVybGF5ID0gcmVxKCd0aXRsZS1vdmVybGF5Jyk7XG4gICAgdGhpcy5lbEh1ZFJvb3QgPSByZXEoJ2h1ZC1yb290Jyk7XG4gICAgdGhpcy5lbE1pc3Npb25Db2RlID0gcmVxKCdodWQtbWlzc2lvbi1jb2RlJyk7XG4gICAgdGhpcy5lbE1pc3Npb25UaXRsZSA9IHJlcSgnaHVkLW1pc3Npb24tdGl0bGUnKTtcbiAgICB0aGlzLmVsTWlzc2lvbk9iamVjdGl2ZSA9IHJlcSgnaHVkLW1pc3Npb24tb2JqZWN0aXZlJyk7XG4gICAgdGhpcy5lbEJ1ZGdldEJhZGdlcyA9IHJlcSgnaHVkLWJ1ZGdldC1iYWRnZXMnKTtcbiAgICB0aGlzLmVsTXV0ZUJ0biA9IHJlcTxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1tdXRlJyk7XG4gICAgdGhpcy5lbFJvdXRlQmFyID0gcmVxKCdyb3V0ZS1iYXInKTtcbiAgICB0aGlzLmVsUm91dGVTdW1tYXJ5ID0gcmVxKCdyb3V0ZS1zdW1tYXJ5Jyk7XG4gICAgdGhpcy5lbERpc3BhdGNoQnRuID0gcmVxPEhUTUxCdXR0b25FbGVtZW50PignYnRuLWRpc3BhdGNoJyk7XG4gICAgdGhpcy5lbFJlc2V0QnRuID0gcmVxPEhUTUxCdXR0b25FbGVtZW50PignYnRuLXJlc2V0Jyk7XG4gICAgdGhpcy5lbE5vZGVDYXJkID0gcmVxKCdub2RlLWluc3BlY3RvcicpO1xuICAgIHRoaXMuZWxUdXRvcmlhbENhcmQgPSByZXEoJ3R1dG9yaWFsLWNhcmQnKTtcbiAgICB0aGlzLmVsTW9kYWxCYWNrZHJvcCA9IHJlcSgnbW9kYWwtYmFja2Ryb3AnKTtcbiAgICB0aGlzLmVsTW9kYWxDb250ZW50ID0gcmVxKCdtb2RhbC1jb250ZW50Jyk7XG4gICAgdGhpcy5lbEdsb3NzYXJ5UG9wb3ZlciA9IHJlcSgnZ2xvc3NhcnktcG9wb3ZlcicpO1xuICAgIHRoaXMuZWxUb2FzdCA9IHJlcSgndG9hc3QtYmFubmVyJyk7XG4gICAgdGhpcy5lbFRvb2xzUm93ID0gcmVxKCd0b29scy1yb3cnKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZERvbUV2ZW50cygpOiB2b2lkIHtcbiAgICAvLyBUaXRsZSBzY3JlZW4gU3RhcnQgQ1RBXG4gICAgY29uc3Qgc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0Jyk7XG4gICAgc3RhcnRCdG4/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zdGFydEdhbWUoKSk7XG5cbiAgICAvLyBNdXRlIHRvZ2dsZVxuICAgIHRoaXMuZWxNdXRlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnVwZGF0ZU11dGVMYWJlbCgpO1xuICAgIH0pO1xuXG4gICAgLy8gUmVzZXQgcm91dGVcbiAgICB0aGlzLmVsUmVzZXRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnJlc2V0Q3VycmVudE1pc3Npb25TdGF0ZSgpO1xuICAgIH0pO1xuXG4gICAgLy8gRGlzcGF0Y2ggUG9ydGVyc1xuICAgIHRoaXMuZWxEaXNwYXRjaEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGFuZGxlRGlzcGF0Y2goKTtcbiAgICB9KTtcblxuICAgIC8vIFRvcC1yaWdodCB0b29sIGJ1dHRvbnNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1pc3Npb25zJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuTWlzc2lvbnNNb2RhbCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeU1vZGFsKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tYW5pZmVzdCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMub3Blbk1hbmlmZXN0TW9kYWwoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlbGF5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuUmVsYXlNb2RhbCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVhbHdvcmxkJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuUmVhbFdvcmxkTW9kYWwoKTtcbiAgICB9KTtcblxuICAgIC8vIEdsb2JhbCBkZWxlZ2F0ZWQgY2xpY2sgaGFuZGxlciBmb3IgaW5saW5lIGdsb3NzYXJ5IHRlcm1zIVxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2KSA9PiB7XG4gICAgICBjb25zdCB0YXJnZXQgPSBldi50YXJnZXQgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgICAgY29uc3QgdGVybUJ0biA9IHRhcmdldD8uY2xvc2VzdD8uKCcuZ2xvc3NhcnktdGVybScpIGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmICh0ZXJtQnRuKSB7XG4gICAgICAgIGV2LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICBjb25zdCBrZXkgPSB0ZXJtQnRuLmRhdGFzZXQudGVybTtcbiAgICAgICAgaWYgKGtleSAmJiBHTE9TU0FSWVtrZXldKSB7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuc2hvd0dsb3NzYXJ5UG9wb3ZlcihrZXkpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKFxuICAgICAgICAhdGhpcy5lbEdsb3NzYXJ5UG9wb3Zlci5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpICYmXG4gICAgICAgICF0YXJnZXQ/LmNsb3Nlc3Q/LignI2dsb3NzYXJ5LXBvcG92ZXInKVxuICAgICAgKSB7XG4gICAgICAgIHRoaXMuZWxHbG9zc2FyeVBvcG92ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBDbG9zZSBtb2RhbCB3aGVuIGNsaWNraW5nIGJhY2tkcm9wIG91dHNpZGUgY2FyZFxuICAgIHRoaXMuZWxNb2RhbEJhY2tkcm9wLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2KSA9PiB7XG4gICAgICBpZiAoZXYudGFyZ2V0ID09PSB0aGlzLmVsTW9kYWxCYWNrZHJvcCkge1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNjZW5lRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuc2NlbmUuYnVzLm9uKCdub2RlQ2xpY2tlZCcsIChub2RlSWQpID0+IHRoaXMuaGFuZGxlTm9kZUNsaWNrKG5vZGVJZCkpO1xuICAgIHRoaXMuc2NlbmUuYnVzLm9uKCdlZGdlQ2xpY2tlZCcsIChlZGdlSWQpID0+IHRoaXMuaGFuZGxlRWRnZUNsaWNrKGVkZ2VJZCkpO1xuICAgIHRoaXMuc2NlbmUuYnVzLm9uKCdwb3J0ZXJTdGVwJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzdGVwJywgeyB2b2x1bWU6IDAuNCwgaml0dGVyOiAwLjE0IH0pO1xuICAgIH0pO1xuICAgIHRoaXMuc2NlbmUuYnVzLm9uKCdkaXNwYXRjaENvbXBsZXRlJywgKGV2YWx1YXRpb24pID0+IHtcbiAgICAgIHRoaXMuaGFuZGxlRGlzcGF0Y2hDb21wbGV0ZShldmFsdWF0aW9uKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZGlzcGF0Y2gnKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmVsVGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxIdWRSb290LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgaWYgKCF0aGlzLnByb2dyZXNzLnR1dG9yaWFsRG9uZSAmJiB0aGlzLmN1cnJlbnRNaXNzaW9uLmlkID09PSAxKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsSW5kZXggPSAwO1xuICAgICAgdGhpcy5yZW5kZXJUdXRvcmlhbCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1heWJlU2hvd0NvbmNlcHRXaXphcmQodGhpcy5jdXJyZW50TWlzc2lvbik7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jTWFwKCk7XG4gICAgdGhpcy5yZW5kZXJIdWQoKTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgbG9hZE1pc3Npb24obWlzc2lvbklkOiBudW1iZXIsIHNob3dXaXphcmQgPSB0cnVlKTogdm9pZCB7XG4gICAgY29uc3QgbWlzc2lvbiA9IE1JU1NJT05TLmZpbmQoKG0pID0+IG0uaWQgPT09IG1pc3Npb25JZCkgPz8gTUlTU0lPTlNbMF07XG4gICAgdGhpcy5jdXJyZW50TWlzc2lvbiA9IG1pc3Npb247XG4gICAgdGhpcy5wcm9ncmVzcy5jdXJyZW50TWlzc2lvbklkID0gbWlzc2lvbi5pZDtcbiAgICB0aGlzLnJlc2V0Q3VycmVudE1pc3Npb25TdGF0ZShmYWxzZSk7XG5cbiAgICBpZiAobWlzc2lvbi5pZCAhPT0gMSB8fCAhc2hvd1dpemFyZCkge1xuICAgICAgdGhpcy50dXRvcmlhbEluZGV4ID0gLTE7XG4gICAgICB0aGlzLmVsVHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIGlmIChzaG93V2l6YXJkICYmIHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIGlmIChtaXNzaW9uLmlkID09PSAxICYmICF0aGlzLnByb2dyZXNzLnR1dG9yaWFsRG9uZSkge1xuICAgICAgICB0aGlzLnR1dG9yaWFsSW5kZXggPSAwO1xuICAgICAgICB0aGlzLnJlbmRlclR1dG9yaWFsKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnR1dG9yaWFsSW5kZXggPSAtMTtcbiAgICAgICAgdGhpcy5lbFR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgdGhpcy5tYXliZVNob3dDb25jZXB0V2l6YXJkKG1pc3Npb24pO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3luY01hcCgpO1xuICAgIHRoaXMucmVuZGVySHVkKCk7XG4gICAgdGhpcy5jYWxsYmFja3Mub25TYXZlUHJvZ3Jlc3MoKTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIHJlc2V0Q3VycmVudE1pc3Npb25TdGF0ZShyZWRyYXcgPSB0cnVlKTogdm9pZCB7XG4gICAgdGhpcy5wYXRoID0gW3RoaXMuY3VycmVudE1pc3Npb24ub3JpZ2luSWRdO1xuICAgIHRoaXMuc3RhZ2luZ1Bvc3RzID0gbmV3IFNldDxzdHJpbmc+KFt0aGlzLmN1cnJlbnRNaXNzaW9uLm9yaWdpbklkXSk7XG4gICAgdGhpcy5wYXZlZEVkZ2VzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG51bGw7XG4gICAgdGhpcy5lbE5vZGVDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGlmIChyZWRyYXcpIHtcbiAgICAgIHRoaXMuc3luY01hcCgpO1xuICAgICAgdGhpcy5yZW5kZXJIdWQoKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhdGVDaGFuZ2UoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZU5vZGVDbGljayhub2RlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2NlbmUuaXNEaXNwYXRjaGluZygpKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLmN1cnJlbnRNaXNzaW9uLnVubG9ja2VkTm9kZXMuaW5jbHVkZXMobm9kZUlkKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG5vZGVJZDtcbiAgICBjb25zdCBsYXN0SWQgPSB0aGlzLnBhdGhbdGhpcy5wYXRoLmxlbmd0aCAtIDFdO1xuXG4gICAgaWYgKG5vZGVJZCA9PT0gbGFzdElkICYmIHRoaXMucGF0aC5sZW5ndGggPiAxKSB7XG4gICAgICAvLyBDbGlja2luZyB0aGUgdGlwIG9mIHRoZSByb3V0ZSBvcGVucyBpbnNwZWN0b3Igd2l0aG91dCByZW1vdmluZyBpdFxuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5wYXRoLmluY2x1ZGVzKG5vZGVJZCkpIHtcbiAgICAgIC8vIENsaWNraW5nIGFuIGVhcmxpZXIgd2F5cG9pbnQgdHJpbXMgdGhlIHJvdXRlIGJhY2sgdG8gdGhhdCBub2RlXG4gICAgICBjb25zdCBpZHggPSB0aGlzLnBhdGguaW5kZXhPZihub2RlSWQpO1xuICAgICAgdGhpcy5wYXRoID0gdGhpcy5wYXRoLnNsaWNlKDAsIGlkeCArIDEpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBDaGVjayBpZiBkaXJlY3RseSBhZGphY2VudCB0byB0aGUgY3VycmVudCByb3V0ZSB0aXBcbiAgICAgIGNvbnN0IGVkZ2UgPSBmaW5kRWRnZUJldHdlZW4obGFzdElkLCBub2RlSWQpO1xuICAgICAgaWYgKGVkZ2UpIHtcbiAgICAgICAgdGhpcy5wYXRoLnB1c2gobm9kZUlkKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd3YXlwb2ludCcpO1xuICAgICAgICBpZiAodGhpcy50dXRvcmlhbEluZGV4ID09PSAyICYmIG5vZGVJZCA9PT0gJ25hYWNodHVuJykge1xuICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KCdSb3V0ZSBjb25uZWN0ZWQgdG8gTmFhY2h0dW4hIE5vdyBwcmVzcyBEaXNwYXRjaCBQb3J0ZXJzLicpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBOb3QgYWRqYWNlbnQgdG8gdGlwIFx1MjAxNCBpbnNwZWN0IHRoZSBub2RlIGFuZCBndWlkZSB0aGUgcGxheWVyXG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgY29uc3QgbGFzdE5hbWUgPSBnZXROb2RlQnlJZChsYXN0SWQpPy5uYW1lID8/IGxhc3RJZDtcbiAgICAgICAgY29uc3QgY2xpY2tlZE5hbWUgPSBnZXROb2RlQnlJZChub2RlSWQpPy5uYW1lID8/IG5vZGVJZDtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgICAgYCR7Y2xpY2tlZE5hbWV9IGlzIG5vdCBkaXJlY3RseSBjb25uZWN0ZWQgdG8gJHtsYXN0TmFtZX0uIFRhcCBhbiBhZGphY2VudCBnbG93aW5nIHNldHRsZW1lbnQgZmlyc3QhYCxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnN5bmNNYXAoKTtcbiAgICB0aGlzLnJlbmRlckh1ZCgpO1xuICAgIHRoaXMucmVuZGVyTm9kZUluc3BlY3Rvcihub2RlSWQpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlRWRnZUNsaWNrKGVkZ2VJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zY2VuZS5pc0Rpc3BhdGNoaW5nKCkpIHJldHVybjtcbiAgICBjb25zdCBlZGdlID0gTUFQX0VER0VTLmZpbmQoKGUpID0+IGUuaWQgPT09IGVkZ2VJZCk7XG4gICAgaWYgKCFlZGdlKSByZXR1cm47XG5cbiAgICBjb25zdCB0ZXJyYWluID0gZ2V0RWZmZWN0aXZlVGVycmFpbihlZGdlLCB0aGlzLnBhdmVkRWRnZXMpO1xuICAgIGNvbnN0IGZyb21OYW1lID0gZ2V0Tm9kZUJ5SWQoZWRnZS5mcm9tKT8ubmFtZSA/PyBlZGdlLmZyb207XG4gICAgY29uc3QgdG9OYW1lID0gZ2V0Tm9kZUJ5SWQoZWRnZS50byk/Lm5hbWUgPz8gZWRnZS50bztcblxuICAgIGlmICghdGhpcy5jdXJyZW50TWlzc2lvbi51bmxvY2tlZFRvb2xzLnNhY2JlVXBncmFkZSkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgIGAke2Zyb21OYW1lfSBcdTIxOTQgJHt0b05hbWV9OiAke2VkZ2UuZGlzdGFuY2VLbX0ga20gJHtURVJSQUlOX1NQRUNTW3RlcnJhaW5dLmxhYmVsfSAoJHtURVJSQUlOX1NQRUNTW3RlcnJhaW5dLmtjYWxQZXJLbVJvdW5kVHJpcC50b0xvY2FsZVN0cmluZygpfSBrY2FsL2ttKS5gLFxuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoIWVkZ2UudXBncmFkYWJsZVRvU2FjYmUpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KGAke2Zyb21OYW1lfSBcdTIxOTQgJHt0b05hbWV9IGlzIGFscmVhZHkgYW4gYW5jaWVudCBwYXZlZCBTYWNiZSFgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBUb2dnbGUgU2FjYmUgcGF2aW5nIG9uIHRoaXMgZWRnZVxuICAgIGlmICh0aGlzLnBhdmVkRWRnZXMuaGFzKGVkZ2UuaWQpKSB7XG4gICAgICB0aGlzLnBhdmVkRWRnZXMuZGVsZXRlKGVkZ2UuaWQpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoYFJlbW92ZWQgU2FjYmUgcGF2aW5nIGZyb20gJHtmcm9tTmFtZX0gXHUyMTk0ICR7dG9OYW1lfS4gR3JhbnQgcmVmdW5kZWQuYCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHJlbWFpbmluZyA9IHRoaXMuY3VycmVudE1pc3Npb24uc2FjYmVCdWRnZXQgLSB0aGlzLnBhdmVkRWRnZXMuc2l6ZTtcbiAgICAgIGlmIChyZW1haW5pbmcgPD0gMCkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2ZhaWwnKTtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgICAgJ05vIFNhY2JlIEdyYW50cyBsZWZ0ISBUYXAgYW4gYWxyZWFkeS1wYXZlZCB0cmFpbCB0byByZWZ1bmQgaXRzIGdyYW50LCBvciBwcmVzcyBSZXNldC4nLFxuICAgICAgICApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLnBhdmVkRWRnZXMuYWRkKGVkZ2UuaWQpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzYWNiZScpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgIGBQYXZlZCAke2Zyb21OYW1lfSBcdTIxOTQgJHt0b05hbWV9IGludG8gYSB3aGl0ZSBsaW1lc3RvbmUgU2FjYmUhIENhbG9yaWMgYnVybiBkcm9wcGVkIHRvIDEsNTAwIGtjYWwva20uYCxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jTWFwKCk7XG4gICAgdGhpcy5yZW5kZXJIdWQoKTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIHRvZ2dsZVN0YWdpbmdQb3N0KG5vZGVJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN1cnJlbnRNaXNzaW9uLnVubG9ja2VkVG9vbHMuc3RhZ2luZ1Bvc3RzKSByZXR1cm47XG4gICAgY29uc3Qgbm9kZSA9IGdldE5vZGVCeUlkKG5vZGVJZCk7XG4gICAgaWYgKCFub2RlIHx8IG5vZGUua2luZCAhPT0gJ3NldHRsZW1lbnQnKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy5zdGFnaW5nUG9zdHMuaGFzKG5vZGVJZCkpIHtcbiAgICAgIHRoaXMuc3RhZ2luZ1Bvc3RzLmRlbGV0ZShub2RlSWQpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoYENsb3NlZCBzdGFnaW5nIHBvc3QgYXQgJHtub2RlLm5hbWV9LiBUcmlidXRlIFNlYWwgcmVmdW5kZWQuYCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHVzZWRTZWFscyA9IHRoaXMuc3RhZ2luZ1Bvc3RzLnNpemUgLSAxOyAvLyBleGNsdWRpbmcgQ2FsYWttdWxcbiAgICAgIGlmICh1c2VkU2VhbHMgPj0gdGhpcy5jdXJyZW50TWlzc2lvbi50cmlidXRlQnVkZ2V0KSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZmFpbCcpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdChcbiAgICAgICAgICAnQWxsIFRyaWJ1dGUgU2VhbHMgYXJlIGluIHVzZSEgQ2xvc2UgYW5vdGhlciBzdGFnaW5nIHBvc3QgZmlyc3QgdG8gcmVhc3NpZ24gaXQuJyxcbiAgICAgICAgKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5zdGFnaW5nUG9zdHMuYWRkKG5vZGVJZCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N0YWdpbmcnKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KFxuICAgICAgICBgQWxseS1TdGFnaW5nIFBvc3QgZXN0YWJsaXNoZWQgYXQgJHtub2RlLm5hbWV9ISBOZXcgY29uY2VudHJpYyBwb3J0ZXItcmFuZ2UgcmluZ3MgdW5sb2NrZWQuYCxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jTWFwKCk7XG4gICAgdGhpcy5yZW5kZXJIdWQoKTtcbiAgICB0aGlzLnJlbmRlck5vZGVJbnNwZWN0b3Iobm9kZUlkKTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZURpc3BhdGNoKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjZW5lLmlzRGlzcGF0Y2hpbmcoKSkgcmV0dXJuO1xuICAgIGNvbnN0IGV2YWx1YXRpb24gPSBldmFsdWF0ZVJvdXRlKFxuICAgICAgdGhpcy5wYXRoLFxuICAgICAgdGhpcy5zdGFnaW5nUG9zdHMsXG4gICAgICB0aGlzLnBhdmVkRWRnZXMsXG4gICAgICB0aGlzLmN1cnJlbnRNaXNzaW9uLFxuICAgICk7XG5cbiAgICBpZiAodGhpcy5wYXRoLmxlbmd0aCA8IDIpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZmFpbCcpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoJ1RhcCBhdCBsZWFzdCBvbmUgY29ubmVjdGVkIHNldHRsZW1lbnQgb24gdGhlIG1hcCBiZWZvcmUgZGlzcGF0Y2hpbmchJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdkaXNwYXRjaCcpO1xuICAgIHRoaXMuZWxOb2RlQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsRGlzcGF0Y2hCdG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgIHRoaXMuZWxEaXNwYXRjaEJ0bi50ZXh0Q29udGVudCA9ICdNYXJjaGluZy4uLic7XG4gICAgdGhpcy5zY2VuZS5zdGFydFBvcnRlckRpc3BhdGNoKGV2YWx1YXRpb24pO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlRGlzcGF0Y2hDb21wbGV0ZShldmFsdWF0aW9uOiBSb3V0ZUV2YWx1YXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLmVsRGlzcGF0Y2hCdG4uZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVsRGlzcGF0Y2hCdG4udGV4dENvbnRlbnQgPSAnRGlzcGF0Y2ggUG9ydGVycyc7XG5cbiAgICBpZiAoZXZhbHVhdGlvbi5tZWV0c01pc3Npb25Hb2FsKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N1Y2Nlc3MnKTtcbiAgICAgIGlmICghdGhpcy5wcm9ncmVzcy5jb21wbGV0ZWRNaXNzaW9ucy5pbmNsdWRlcyh0aGlzLmN1cnJlbnRNaXNzaW9uLmlkKSkge1xuICAgICAgICB0aGlzLnByb2dyZXNzLmNvbXBsZXRlZE1pc3Npb25zLnB1c2godGhpcy5jdXJyZW50TWlzc2lvbi5pZCk7XG4gICAgICB9XG4gICAgICBjb25zdCBwcmV2QmVzdCA9IHRoaXMucHJvZ3Jlc3MuYmVzdFBvcnRlcnNCeU1pc3Npb25bU3RyaW5nKHRoaXMuY3VycmVudE1pc3Npb24uaWQpXTtcbiAgICAgIGlmICghcHJldkJlc3QgfHwgZXZhbHVhdGlvbi50b3RhbFBvcnRlcnNSZXF1aXJlZCA8IHByZXZCZXN0KSB7XG4gICAgICAgIHRoaXMucHJvZ3Jlc3MuYmVzdFBvcnRlcnNCeU1pc3Npb25bU3RyaW5nKHRoaXMuY3VycmVudE1pc3Npb24uaWQpXSA9XG4gICAgICAgICAgZXZhbHVhdGlvbi50b3RhbFBvcnRlcnNSZXF1aXJlZDtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmN1cnJlbnRNaXNzaW9uLmlkID09PSAxICYmICF0aGlzLnByb2dyZXNzLnR1dG9yaWFsRG9uZSkge1xuICAgICAgICB0aGlzLnByb2dyZXNzLnR1dG9yaWFsRG9uZSA9IHRydWU7XG4gICAgICAgIHRoaXMudHV0b3JpYWxJbmRleCA9IC0xO1xuICAgICAgICB0aGlzLmVsVHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgICAgdGhpcy5zY29yZSA9IHRoaXMucHJvZ3Jlc3MuY29tcGxldGVkTWlzc2lvbnMubGVuZ3RoICogMjUwICsgTWF0aC5tYXgoMCwgMTAwIC0gZXZhbHVhdGlvbi50b3RhbFBvcnRlcnNSZXF1aXJlZCAqIDIpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TYXZlUHJvZ3Jlc3MoKTtcbiAgICAgIHRoaXMub3Blbk1pc3Npb25TdWNjZXNzTW9kYWwoZXZhbHVhdGlvbik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZmFpbCcpO1xuICAgICAgdGhpcy5vcGVuRGlzcGF0Y2hGZWVkYmFja01vZGFsKGV2YWx1YXRpb24pO1xuICAgIH1cblxuICAgIHRoaXMucmVuZGVySHVkKCk7XG4gICAgdGhpcy5jYWxsYmFja3Mub25TdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jTWFwKCk6IHZvaWQge1xuICAgIGNvbnN0IHR1dEhpZ2hsaWdodCA9XG4gICAgICB0aGlzLnR1dG9yaWFsSW5kZXggPj0gMCAmJiB0aGlzLnR1dG9yaWFsSW5kZXggPCBUVVRPUklBTF9TVEVQUy5sZW5ndGhcbiAgICAgICAgPyAoVFVUT1JJQUxfU1RFUFNbdGhpcy50dXRvcmlhbEluZGV4XS5oaWdobGlnaHROb2RlSWQgPz8gbnVsbClcbiAgICAgICAgOiBudWxsO1xuXG4gICAgdGhpcy5zY2VuZS5zeW5jU3RhdGUoe1xuICAgICAgbWlzc2lvbjogdGhpcy5jdXJyZW50TWlzc2lvbixcbiAgICAgIHBhdGg6IHRoaXMucGF0aCxcbiAgICAgIHN0YWdpbmdQb3N0czogdGhpcy5zdGFnaW5nUG9zdHMsXG4gICAgICBwYXZlZEVkZ2VzOiB0aGlzLnBhdmVkRWRnZXMsXG4gICAgICBzZWxlY3RlZE5vZGVJZDogdGhpcy5zZWxlY3RlZE5vZGVJZCxcbiAgICAgIHR1dG9yaWFsSGlnaGxpZ2h0Tm9kZUlkOiB0dXRIaWdobGlnaHQsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckh1ZCgpOiB2b2lkIHtcbiAgICBjb25zdCBtID0gdGhpcy5jdXJyZW50TWlzc2lvbjtcbiAgICBjb25zdCBldmFsdWF0aW9uID0gZXZhbHVhdGVSb3V0ZSh0aGlzLnBhdGgsIHRoaXMuc3RhZ2luZ1Bvc3RzLCB0aGlzLnBhdmVkRWRnZXMsIG0pO1xuXG4gICAgdGhpcy5lbE1pc3Npb25Db2RlLnRleHRDb250ZW50ID0gbS5jb2RlO1xuICAgIHRoaXMuZWxNaXNzaW9uVGl0bGUudGV4dENvbnRlbnQgPSBtLnRpdGxlO1xuICAgIHRoaXMuZWxNaXNzaW9uT2JqZWN0aXZlLmlubmVySFRNTCA9IG0uYnJpZWZpbmdIdG1sO1xuXG4gICAgLy8gQnVkZ2V0IGJhZGdlc1xuICAgIGNvbnN0IHNlYWxzTGVmdCA9IE1hdGgubWF4KDAsIG0udHJpYnV0ZUJ1ZGdldCAtICh0aGlzLnN0YWdpbmdQb3N0cy5zaXplIC0gMSkpO1xuICAgIGNvbnN0IHNhY2JlTGVmdCA9IE1hdGgubWF4KDAsIG0uc2FjYmVCdWRnZXQgLSB0aGlzLnBhdmVkRWRnZXMuc2l6ZSk7XG4gICAgY29uc3QgYmFkZ2VzOiBzdHJpbmdbXSA9IFtdO1xuICAgIGJhZGdlcy5wdXNoKFxuICAgICAgYDxzcGFuIGNsYXNzPVwiYmFkZ2UgYmFkZ2UtZ29hbFwiPkdvYWw6ICR7bS50YXJnZXREZWxpdmVyeUtnfSBrZyAoXHUyMjY0JHttLm1heFRvdGFsUG9ydGVyc30gcG9ydGVycyk8L3NwYW4+YCxcbiAgICApO1xuICAgIGlmIChtLnVubG9ja2VkVG9vbHMuc2FjYmVVcGdyYWRlKSB7XG4gICAgICBiYWRnZXMucHVzaChgPHNwYW4gY2xhc3M9XCJiYWRnZSBiYWRnZS1zYWNiZVwiPlNhY2JlIEdyYW50czogJHtzYWNiZUxlZnR9LyR7bS5zYWNiZUJ1ZGdldH08L3NwYW4+YCk7XG4gICAgfVxuICAgIGlmIChtLnVubG9ja2VkVG9vbHMuc3RhZ2luZ1Bvc3RzKSB7XG4gICAgICBiYWRnZXMucHVzaChgPHNwYW4gY2xhc3M9XCJiYWRnZSBiYWRnZS1hbGx5XCI+VHJpYnV0ZSBTZWFsczogJHtzZWFsc0xlZnR9LyR7bS50cmlidXRlQnVkZ2V0fTwvc3Bhbj5gKTtcbiAgICB9XG4gICAgdGhpcy5lbEJ1ZGdldEJhZGdlcy5pbm5lckhUTUwgPSBiYWRnZXMuam9pbignJyk7XG5cbiAgICAvLyBTaG93L2hpZGUgZXZvbHZpbmcgbG9naXN0aWNzIHRvb2wgYnV0dG9uc1xuICAgIGNvbnN0IGJ0bk1hbmlmZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tYW5pZmVzdCcpO1xuICAgIGNvbnN0IGJ0blJlbGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZWxheScpO1xuICAgIGNvbnN0IGJ0blJlYWxXb3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVhbHdvcmxkJyk7XG4gICAgYnRuTWFuaWZlc3Q/LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFtLnVubG9ja2VkVG9vbHMubWFuaWZlc3QpO1xuICAgIGJ0blJlbGF5Py5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhbS51bmxvY2tlZFRvb2xzLmJvdHRsZW5lY2tJbnNwZWN0b3IpO1xuICAgIGJ0blJlYWxXb3JsZD8uY2xhc3NMaXN0LnRvZ2dsZShcbiAgICAgICdoaWRkZW4nLFxuICAgICAgIXRoaXMucHJvZ3Jlc3MuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMoNCkgJiYgbS5pZCA8IDQsXG4gICAgKTtcbiAgICB0aGlzLmVsVG9vbHNSb3cuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICAvLyBCb3R0b20gUm91dGUgVGVsZW1ldHJ5IEJhclxuICAgIGNvbnN0IHBhdGhOYW1lcyA9IHRoaXMucGF0aC5tYXAoKGlkKSA9PiBnZXROb2RlQnlJZChpZCk/Lm5hbWUgPz8gaWQpLmpvaW4oJyBcdTIxOTIgJyk7XG4gICAgaWYgKHRoaXMucGF0aC5sZW5ndGggPCAyKSB7XG4gICAgICB0aGlzLmVsUm91dGVTdW1tYXJ5LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInJvdXRlLXBhdGhcIj48c3Ryb25nPlJvdXRlOjwvc3Ryb25nPiAke3BhdGhOYW1lc30gPHNwYW4gY2xhc3M9XCJtdXRlZFwiPihUYXAgYW4gYWRqYWNlbnQgc2V0dGxlbWVudCB0byBleHRlbmQpPC9zcGFuPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicm91dGUtbWV0cmljc1wiPlxuICAgICAgICAgIDxzcGFuPlBhY2s6IDxzdHJvbmc+JHtQT1JURVJfTUFYX0xPQURfS0d9IGtnPC9zdHJvbmc+IG1haXplPC9zcGFuPlxuICAgICAgICAgIDxzcGFuPlx1MjAyMjwvc3Bhbj5cbiAgICAgICAgICA8c3Bhbj5UYXAgJHt0ZXJtTGluaygnb3BlcmF0aW9uYWxfcmVhY2gnLCAncmFuZ2UgcmluZ3MnKX0gJiB0ZXJtcyBmb3IgcGxhaW4tRW5nbGlzaCBkZWZpbml0aW9uczwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzdGF0dXNDbHMgPSBldmFsdWF0aW9uLm1lZXRzTWlzc2lvbkdvYWxcbiAgICAgICAgPyAnc3RhdHVzLW9rJ1xuICAgICAgICA6IGV2YWx1YXRpb24uZmVhc2libGVcbiAgICAgICAgICA/ICdzdGF0dXMtd2FybidcbiAgICAgICAgICA6ICdzdGF0dXMtYmFkJztcbiAgICAgIGNvbnN0IHN0YXR1c0xhYmVsID0gZXZhbHVhdGlvbi5tZWV0c01pc3Npb25Hb2FsXG4gICAgICAgID8gJ0dvYWwgUmVhZHknXG4gICAgICAgIDogZXZhbHVhdGlvbi5mZWFzaWJsZVxuICAgICAgICAgID8gZXZhbHVhdGlvbi5yZWFjaGVkVGFyZ2V0XG4gICAgICAgICAgICA/ICdPdmVyIEJ1ZGdldCdcbiAgICAgICAgICAgIDogJ0luIFByb2dyZXNzJ1xuICAgICAgICAgIDogJ091dCBvZiBSZWFjaCc7XG5cbiAgICAgIHRoaXMuZWxSb3V0ZVN1bW1hcnkuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwicm91dGUtcGF0aFwiPlxuICAgICAgICAgIDxzdHJvbmc+Um91dGU6PC9zdHJvbmc+ICR7cGF0aE5hbWVzfVxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicGlsbCAke3N0YXR1c0Nsc31cIj4ke3N0YXR1c0xhYmVsfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb3V0ZS1tZXRyaWNzXCI+XG4gICAgICAgICAgPHNwYW4+RGlzdDogPHN0cm9uZz4ke2V2YWx1YXRpb24udG90YWxEaXN0YW5jZUttfSBrbTwvc3Ryb25nPjwvc3Bhbj5cbiAgICAgICAgICA8c3Bhbj5MZWdzOiA8c3Ryb25nPiR7ZXZhbHVhdGlvbi5sZWdzLmxlbmd0aH08L3N0cm9uZz48L3NwYW4+XG4gICAgICAgICAgPHNwYW4+RmluYWwgTmV0L1BvcnRlcjogPHN0cm9uZz4ke2V2YWx1YXRpb24ubmV0UGVyUG9ydGVyRmluYWxMZWdLZy50b0ZpeGVkKDEpfSBrZzwvc3Ryb25nPjwvc3Bhbj5cbiAgICAgICAgICA8c3Bhbj5Qb3J0ZXJzIE5lZWRlZDogPHN0cm9uZz4ke2V2YWx1YXRpb24uZmVhc2libGUgPyBldmFsdWF0aW9uLnRvdGFsUG9ydGVyc1JlcXVpcmVkIDogJ1x1MjIxRSd9PC9zdHJvbmc+IC8gJHttLm1heFRvdGFsUG9ydGVyc308L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICB0aGlzLmVsRGlzcGF0Y2hCdG4uZGlzYWJsZWQgPSB0aGlzLnBhdGgubGVuZ3RoIDwgMiB8fCB0aGlzLnNjZW5lLmlzRGlzcGF0Y2hpbmcoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTm9kZUluc3BlY3Rvcihub2RlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IG5vZGUgPSBnZXROb2RlQnlJZChub2RlSWQpO1xuICAgIGlmICghbm9kZSkge1xuICAgICAgdGhpcy5lbE5vZGVDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGlzU3RhZ2luZyA9IHRoaXMuc3RhZ2luZ1Bvc3RzLmhhcyhub2RlSWQpO1xuICAgIGNvbnN0IGNhblN0YWdlID1cbiAgICAgIHRoaXMuY3VycmVudE1pc3Npb24udW5sb2NrZWRUb29scy5zdGFnaW5nUG9zdHMgJiYgbm9kZS5raW5kID09PSAnc2V0dGxlbWVudCc7XG5cbiAgICAvLyBMaXN0IGFkamFjZW50IGVkZ2VzIGZvciBxdWljayBTYWNiZSB1cGdyYWRlIHJpZ2h0IGluc2lkZSBpbnNwZWN0b3IgdG9vIVxuICAgIGNvbnN0IG5laWdoYm9ycyA9IGdldE5laWdoYm9ycyhub2RlSWQsIHRoaXMuY3VycmVudE1pc3Npb24udW5sb2NrZWROb2Rlcyk7XG4gICAgY29uc3QgZWRnZUJ1dHRvbnNIdG1sID0gdGhpcy5jdXJyZW50TWlzc2lvbi51bmxvY2tlZFRvb2xzLnNhY2JlVXBncmFkZVxuICAgICAgPyBuZWlnaGJvcnNcbiAgICAgICAgICAubWFwKChuaWQpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGUgPSBmaW5kRWRnZUJldHdlZW4obm9kZUlkLCBuaWQpO1xuICAgICAgICAgICAgaWYgKCFlKSByZXR1cm4gJyc7XG4gICAgICAgICAgICBjb25zdCB0ID0gZ2V0RWZmZWN0aXZlVGVycmFpbihlLCB0aGlzLnBhdmVkRWRnZXMpO1xuICAgICAgICAgICAgY29uc3Qgb3RoZXJOYW1lID0gZ2V0Tm9kZUJ5SWQobmlkKT8ubmFtZSA/PyBuaWQ7XG4gICAgICAgICAgICBpZiAoIWUudXBncmFkYWJsZVRvU2FjYmUpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGA8ZGl2IGNsYXNzPVwiZWRnZS1taW5pXCI+Um9hZCB0byAke290aGVyTmFtZX0gKCR7ZS5kaXN0YW5jZUttfSBrbSk6IDxzdHJvbmc+QW5jaWVudCBTYWNiZTwvc3Ryb25nPjwvZGl2PmA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zdCBpc1BhdmVkID0gdGhpcy5wYXZlZEVkZ2VzLmhhcyhlLmlkKTtcbiAgICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1zbSAke2lzUGF2ZWQgPyAnYnRuLXNlY29uZGFyeScgOiAnYnRuLXNhY2JlJ31cIiBkYXRhLXBhdmUtZWRnZT1cIiR7ZS5pZH1cIj5cbiAgICAgICAgICAgICAgICAke2lzUGF2ZWQgPyBgUmVmdW5kIFNhY2JlICgke290aGVyTmFtZX0pYCA6IGBQYXZlIFNhY2JlIFx1MjE5MiAke290aGVyTmFtZX0gKCR7ZS5kaXN0YW5jZUttfSBrbSAke1RFUlJBSU5fU1BFQ1NbdF0uc2hvcnRMYWJlbH0pYH1cbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICBgO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgLmpvaW4oJycpXG4gICAgICA6ICcnO1xuXG4gICAgdGhpcy5lbE5vZGVDYXJkLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWtpY2tlclwiPiR7bm9kZS5tYXlhVGl0bGV9PC9kaXY+XG4gICAgICAgICAgPGgzIGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7bm9kZS5uYW1lfTwvaDM+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0bi1pY29uXCIgaWQ9XCJidG4tY2xvc2UtaW5zcGVjdG9yXCIgYXJpYS1sYWJlbD1cIkNsb3NlXCI+XHUyNzE1PC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxwIGNsYXNzPVwiY2FyZC1ib2R5XCI+JHtub2RlLmRlc2NyaXB0aW9ufTwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWFjdGlvbnNcIj5cbiAgICAgICAgJHtcbiAgICAgICAgICBjYW5TdGFnZVxuICAgICAgICAgICAgPyBgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4gJHtpc1N0YWdpbmcgPyAnYnRuLXNlY29uZGFyeScgOiAnYnRuLXByaW1hcnknfVwiIGlkPVwiYnRuLXRvZ2dsZS1zdGFnaW5nXCI+XG4gICAgICAgICAgICAgICAgJHtpc1N0YWdpbmcgPyAnQ2xvc2UgQWxseS1TdGFnaW5nIFBvc3QgKFJlZnVuZCBTZWFsKScgOiAnRXN0YWJsaXNoIEFsbHktU3RhZ2luZyBQb3N0ICgxIFNlYWwpJ31cbiAgICAgICAgICAgICAgPC9idXR0b24+YFxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICB9XG4gICAgICAgICR7ZWRnZUJ1dHRvbnNIdG1sfVxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuZWxOb2RlQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtaW5zcGVjdG9yJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbE5vZGVDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG51bGw7XG4gICAgICB0aGlzLnN5bmNNYXAoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdG9nZ2xlLXN0YWdpbmcnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnRvZ2dsZVN0YWdpbmdQb3N0KG5vZGVJZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVsTm9kZUNhcmQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXBhdmUtZWRnZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgZWRnZUlkID0gYnRuLmRhdGFzZXQucGF2ZUVkZ2U7XG4gICAgICAgIGlmIChlZGdlSWQpIHtcbiAgICAgICAgICB0aGlzLmhhbmRsZUVkZ2VDbGljayhlZGdlSWQpO1xuICAgICAgICAgIHRoaXMucmVuZGVyTm9kZUluc3BlY3Rvcihub2RlSWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxJbmRleCA8IDAgfHwgdGhpcy50dXRvcmlhbEluZGV4ID49IFRVVE9SSUFMX1NURVBTLmxlbmd0aCkge1xuICAgICAgdGhpcy5lbFR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc3luY01hcCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1t0aGlzLnR1dG9yaWFsSW5kZXhdO1xuICAgIGNvbnN0IGlzTGFzdCA9IHRoaXMudHV0b3JpYWxJbmRleCA9PT0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMTtcblxuICAgIHRoaXMuZWxUdXRvcmlhbENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInR1dC1raWNrZXJcIj5JTlRFUkFDVElWRSBUVVRPUklBTCBcdTIwMjIgU1RFUCAke3RoaXMudHV0b3JpYWxJbmRleCArIDF9IE9GICR7VFVUT1JJQUxfU1RFUFMubGVuZ3RofTwvZGl2PlxuICAgICAgPGgzIGNsYXNzPVwidHV0LXRpdGxlXCI+JHtzdGVwLnRpdGxlfTwvaDM+XG4gICAgICA8cCBjbGFzcz1cInR1dC1ib2R5XCI+JHtzdGVwLmJvZHlIdG1sfTwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJ0dXQtZm9vdGVyXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidHV0LWhpbnRcIj4ke3N0ZXAuaGludH08L3NwYW4+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0dXQtYnRuc1wiPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1zbSBidG4tc2Vjb25kYXJ5XCIgaWQ9XCJidG4tdHV0LXNraXBcIj5Ta2lwPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4gYnRuLXNtIGJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tdHV0LW5leHRcIj4ke2lzTGFzdCA/ICdHb3QgSXQhJyA6ICdOZXh0IFx1MjE5Mid9PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgICB0aGlzLmVsVHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtc2tpcCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMucHJvZ3Jlc3MudHV0b3JpYWxEb25lID0gdHJ1ZTtcbiAgICAgIHRoaXMudHV0b3JpYWxJbmRleCA9IC0xO1xuICAgICAgdGhpcy5lbFR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2F2ZVByb2dyZXNzKCk7XG4gICAgICB0aGlzLnN5bmNNYXAoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LW5leHQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICBpZiAoaXNMYXN0KSB7XG4gICAgICAgIHRoaXMucHJvZ3Jlc3MudHV0b3JpYWxEb25lID0gdHJ1ZTtcbiAgICAgICAgdGhpcy50dXRvcmlhbEluZGV4ID0gLTE7XG4gICAgICAgIHRoaXMuZWxUdXRvcmlhbENhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2F2ZVByb2dyZXNzKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnR1dG9yaWFsSW5kZXgrKztcbiAgICAgICAgdGhpcy5yZW5kZXJUdXRvcmlhbCgpO1xuICAgICAgfVxuICAgICAgdGhpcy5zeW5jTWFwKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN5bmNNYXAoKTtcbiAgfVxuXG4gIHByaXZhdGUgbWF5YmVTaG93Q29uY2VwdFdpemFyZChtaXNzaW9uOiBNaXNzaW9uQ29uZmlnKTogdm9pZCB7XG4gICAgY29uc3Qgd2l6ID0gbWlzc2lvbi5jb25jZXB0V2l6YXJkO1xuICAgIGlmICh0aGlzLnByb2dyZXNzLnNlZW5Db25jZXB0cy5pbmNsdWRlcyh3aXouaWQpKSByZXR1cm47XG4gICAgdGhpcy5wcm9ncmVzcy5zZWVuQ29uY2VwdHMucHVzaCh3aXouaWQpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uU2F2ZVByb2dyZXNzKCk7XG5cbiAgICB0aGlzLm9wZW5Nb2RhbChgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwta2lja2VyXCI+JHt3aXouYmFkZ2V9PC9kaXY+XG4gICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7d2l6LnRpdGxlfTwvaDI+XG4gICAgICA8cCBjbGFzcz1cIm1vZGFsLWxlYWRcIj4ke3dpei5zdW1tYXJ5SHRtbH08L3A+XG4gICAgICA8dWwgY2xhc3M9XCJtb2RhbC1saXN0XCI+XG4gICAgICAgICR7d2l6LmJ1bGxldFBvaW50cy5tYXAoKGIpID0+IGA8bGk+JHtifTwvbGk+YCkuam9pbignJyl9XG4gICAgICA8L3VsPlxuICAgICAgPGRpdiBjbGFzcz1cImNhbGxvdXQtYm94XCI+XG4gICAgICAgIDxzdHJvbmc+UmVhbC1Xb3JsZCBDb25uZWN0aW9uOjwvc3Ryb25nPiAke3dpei5yZWFsV29ybGRUaWVJbn1cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWFjdGlvbnNcIj5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImJ0bi1tb2RhbC1jbG9zZVwiPlN0YXJ0IEludmVzdGlnYXRpb248L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGApO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuTWlzc2lvblN1Y2Nlc3NNb2RhbChldmFsdWF0aW9uOiBSb3V0ZUV2YWx1YXRpb24pOiB2b2lkIHtcbiAgICBjb25zdCBuZXh0TWlzc2lvbiA9IE1JU1NJT05TLmZpbmQoKG0pID0+IG0uaWQgPT09IHRoaXMuY3VycmVudE1pc3Npb24uaWQgKyAxKTtcbiAgICBjb25zdCBpc0ZpbmFsID0gdGhpcy5jdXJyZW50TWlzc2lvbi5pZCA9PT0gNDtcblxuICAgIHRoaXMub3Blbk1vZGFsKGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1raWNrZXIgc3VjY2Vzcy1raWNrZXJcIj5FWFBFRElUSU9OIFZFUklGSUVEIFx1MjAyMiAke3RoaXMuY3VycmVudE1pc3Npb24uY29kZX08L2Rpdj5cbiAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHt0aGlzLmN1cnJlbnRNaXNzaW9uLnRpdGxlfSBDb21wbGV0ZSE8L2gyPlxuICAgICAgPHAgY2xhc3M9XCJtb2RhbC1sZWFkXCI+JHt0aGlzLmN1cnJlbnRNaXNzaW9uLnN1Y2Nlc3NOb3RlfTwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0cy1ncmlkXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPlRvdGFsIERpc3RhbmNlPC9zcGFuPjxzdHJvbmc+JHtldmFsdWF0aW9uLnRvdGFsRGlzdGFuY2VLbX0ga208L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4+UmVsYXkgTGVnczwvc3Bhbj48c3Ryb25nPiR7ZXZhbHVhdGlvbi5sZWdzLmxlbmd0aH08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4+UG9ydGVycyBVc2VkPC9zcGFuPjxzdHJvbmc+JHtldmFsdWF0aW9uLnRvdGFsUG9ydGVyc1JlcXVpcmVkfSAvICR7dGhpcy5jdXJyZW50TWlzc2lvbi5tYXhUb3RhbFBvcnRlcnN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPkVuZC10by1FbmQgWWllbGQ8L3NwYW4+PHN0cm9uZz4ke2V2YWx1YXRpb24uZWZmZWN0aXZlRW5kVG9FbmRQY3QudG9GaXhlZCgwKX0lPC9zdHJvbmc+PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICR7XG4gICAgICAgICAgaXNGaW5hbFxuICAgICAgICAgICAgPyBgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImJ0bi1vcGVuLXJlYWx3b3JsZFwiPlZpZXcgUmVhbC1Xb3JsZCBMb2dpc3RpY3MgUmVwb3J0PC9idXR0b24+YFxuICAgICAgICAgICAgOiBuZXh0TWlzc2lvblxuICAgICAgICAgICAgICA/IGA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGlkPVwiYnRuLW5leHQtbWlzc2lvblwiPk5leHQgQ2FzZTogJHtuZXh0TWlzc2lvbi50aXRsZX0gXHUyMTkyPC9idXR0b24+YFxuICAgICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4gYnRuLXNlY29uZGFyeVwiIGlkPVwiYnRuLW1vZGFsLWNsb3NlXCI+S2VlcCBFeHBsb3JpbmcgTWFwPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbmV4dC1taXNzaW9uJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICBpZiAobmV4dE1pc3Npb24pIHRoaXMubG9hZE1pc3Npb24obmV4dE1pc3Npb24uaWQsIHRydWUpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1vcGVuLXJlYWx3b3JsZCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMub3BlblJlYWxXb3JsZE1vZGFsKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5EaXNwYXRjaEZlZWRiYWNrTW9kYWwoZXZhbHVhdGlvbjogUm91dGVFdmFsdWF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5vcGVuTW9kYWwoYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWtpY2tlciB3YXJuLWtpY2tlclwiPlNVUFBMWSBMSU1JVCBSRUFDSEVEPC9kaXY+XG4gICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPkNhcmF2YW4gQ291bGQgTm90IENvbXBsZXRlIEdvYWw8L2gyPlxuICAgICAgPHAgY2xhc3M9XCJtb2RhbC1sZWFkXCI+JHtldmFsdWF0aW9uLmZhaWx1cmVSZWFzb24gPz8gJ0FkanVzdCB5b3VyIHJvdXRlLCBwYXZlIGEgU2FjYmUsIG9yIGFkZCBhbiBBbGx5LVN0YWdpbmcgUG9zdC4nfTwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJjYWxsb3V0LWJveFwiPlxuICAgICAgICA8c3Ryb25nPlJlc2VhcmNoZXIgVGlwOjwvc3Ryb25nPiBDaGVjayB0aGUgZGFzaGVkIHRlcnJhY290dGEgJHt0ZXJtTGluaygnb3BlcmF0aW9uYWxfcmVhY2gnLCAnT3BlcmF0aW9uYWwgUmVhY2gnKX0gcmluZyBhcm91bmQgZWFjaCBodWIuIElmIHlvdXIgbmV4dCBob3AgY3Jvc3NlcyBvdXRzaWRlIHRoZSByaW5nLCBwb3J0ZXJzIGVhdCBhbGwgMzUga2cgb2YgbWFpemUgYmVmb3JlIHJldHVybmluZyFcbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWFjdGlvbnNcIj5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImJ0bi1tb2RhbC1jbG9zZVwiPlJldmlzZSBTdXBwbHkgUGxhbjwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYCk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5NYW5pZmVzdE1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlRHJhd2VyID0gJ21hbmlmZXN0JztcbiAgICBjb25zdCByb3dzID0gT2JqZWN0LnZhbHVlcyhURVJSQUlOX1NQRUNTKVxuICAgICAgLm1hcChcbiAgICAgICAgKHQpID0+IGBcbiAgICAgICAgPHRyPlxuICAgICAgICAgIDx0ZD48c3BhbiBjbGFzcz1cInN3YXRjaFwiIHN0eWxlPVwiYmFja2dyb3VuZDoke3QuY3NzQ29sb3J9XCI+PC9zcGFuPiA8c3Ryb25nPiR7dC5sYWJlbH08L3N0cm9uZz48L3RkPlxuICAgICAgICAgIDx0ZCBjbGFzcz1cIm1vbm9cIj4ke3Qua2NhbFBlckttUm91bmRUcmlwLnRvTG9jYWxlU3RyaW5nKCl9IGtjYWw8L3RkPlxuICAgICAgICAgIDx0ZCBjbGFzcz1cIm1vbm9cIj4ke3QubWFpemVLZ1BlckttLnRvRml4ZWQoMil9IGtnPC90ZD5cbiAgICAgICAgICA8dGQgY2xhc3M9XCJtb25vXCI+JHt0Lm1heFJlYWNoS219IGttPC90ZD5cbiAgICAgICAgPC90cj5cbiAgICAgIGAsXG4gICAgICApXG4gICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLm9wZW5Nb2RhbChgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwta2lja2VyXCI+UkVTRUFSQ0hFUiBGSUVMRCBUT09MPC9kaXY+XG4gICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPlN1cHBseSBNYW5pZmVzdCAmIENhbG9yaWMtRWZmaWNpZW5jeSBUYWJsZTwvaDI+XG4gICAgICA8cCBjbGFzcz1cIm1vZGFsLWxlYWRcIj5FYWNoIGh1bWFuIHBvcnRlciBjYXJyaWVzIDxzdHJvbmc+MzUga2cgb2YgZHJpZWQgbWFpemU8L3N0cm9uZz4gKDEyNiwwMDAga2NhbCkgdXNpbmcgYSAke3Rlcm1MaW5rKCdtZWNhcGFsJywgJ21lY2FwYWwnKX0uIENvbXBhcmUgaG93IHRlcnJhaW4gY2hhbmdlcyAke3Rlcm1MaW5rKCdjYWxvcmljX2J1cm4nLCAnY2Fsb3JpYyBidXJuJyl9IHBlciByb3VuZC10cmlwIGtpbG9tZXRlcjo8L3A+XG4gICAgICA8ZGl2IGNsYXNzPVwidGFibGUtd3JhcFwiPlxuICAgICAgICA8dGFibGUgY2xhc3M9XCJkYXRhLXRhYmxlXCI+XG4gICAgICAgICAgPHRoZWFkPlxuICAgICAgICAgICAgPHRyPlxuICAgICAgICAgICAgICA8dGg+VGVycmFpbiBUeXBlPC90aD5cbiAgICAgICAgICAgICAgPHRoPkJ1cm4gLyBrbTwvdGg+XG4gICAgICAgICAgICAgIDx0aD5NYWl6ZSAvIGttPC90aD5cbiAgICAgICAgICAgICAgPHRoPk1heCBSZWFjaCAoMCBrZyBsZWZ0KTwvdGg+XG4gICAgICAgICAgICA8L3RyPlxuICAgICAgICAgIDwvdGhlYWQ+XG4gICAgICAgICAgPHRib2R5PiR7cm93c308L3Rib2R5PlxuICAgICAgICA8L3RhYmxlPlxuICAgICAgPC9kaXY+XG4gICAgICA8cCBjbGFzcz1cIm1vZGFsLW5vdGVcIj5UaXA6IENsaWNrIGFueSB0cmFpbCBiYWRnZSBtYXJrZWQgPHN0cm9uZz5cdTI2OTI8L3N0cm9uZz4gb24gdGhlIG1hcCB0byBwYXZlIGl0IGludG8gYSB3aGl0ZSBsaW1lc3RvbmUgJHt0ZXJtTGluaygnc2FjYmUnLCAnU2FjYmUnKX0gd2hlbiB5b3UgaGF2ZSBhIFNhY2JlIEdyYW50ITwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tbW9kYWwtY2xvc2VcIj5DbG9zZSBNYW5pZmVzdDwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYCk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5SZWxheU1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlRHJhd2VyID0gJ3JlbGF5JztcbiAgICBjb25zdCBldmFsdWF0aW9uID0gZXZhbHVhdGVSb3V0ZShcbiAgICAgIHRoaXMucGF0aCxcbiAgICAgIHRoaXMuc3RhZ2luZ1Bvc3RzLFxuICAgICAgdGhpcy5wYXZlZEVkZ2VzLFxuICAgICAgdGhpcy5jdXJyZW50TWlzc2lvbixcbiAgICApO1xuXG4gICAgY29uc3QgbGVnUm93cyA9XG4gICAgICBldmFsdWF0aW9uLmxlZ3MubGVuZ3RoID09PSAwXG4gICAgICAgID8gYDx0cj48dGQgY29sc3Bhbj1cIjVcIj5ObyByb3V0ZSBwbG90dGVkIHlldC4gQ2xpY2sgc2V0dGxlbWVudHMgb24gdGhlIG1hcCB0byBidWlsZCBhIHJlbGF5IGNoYWluLjwvdGQ+PC90cj5gXG4gICAgICAgIDogZXZhbHVhdGlvbi5sZWdzXG4gICAgICAgICAgICAubWFwKChsZWcsIGkpID0+IHtcbiAgICAgICAgICAgICAgY29uc3QgZnJvbU5hbWUgPSBnZXROb2RlQnlJZChsZWcuaHViU3RhcnRJZCk/Lm5hbWUgPz8gbGVnLmh1YlN0YXJ0SWQ7XG4gICAgICAgICAgICAgIGNvbnN0IHRvTmFtZSA9IGdldE5vZGVCeUlkKGxlZy5odWJFbmRJZCk/Lm5hbWUgPz8gbGVnLmh1YkVuZElkO1xuICAgICAgICAgICAgICBjb25zdCBpc0JvdHRsZW5lY2sgPSBpID09PSBldmFsdWF0aW9uLmJvdHRsZW5lY2tMZWdJbmRleCAmJiBldmFsdWF0aW9uLmxlZ3MubGVuZ3RoID4gMTtcbiAgICAgICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgICAgICA8dHIgY2xhc3M9XCIkeyFsZWcuZmVhc2libGUgPyAncm93LWZhaWwnIDogaXNCb3R0bGVuZWNrID8gJ3Jvdy1ib3R0bGVuZWNrJyA6ICcnfVwiPlxuICAgICAgICAgICAgICAgICAgPHRkPjxzdHJvbmc+TGVnICR7aSArIDF9Ojwvc3Ryb25nPiAke2Zyb21OYW1lfSBcdTIxOTIgJHt0b05hbWV9ICR7aXNCb3R0bGVuZWNrID8gJzxzcGFuIGNsYXNzPVwicGlsbCBzdGF0dXMtd2FyblwiPkJvdHRsZW5lY2s8L3NwYW4+JyA6ICcnfTwvdGQ+XG4gICAgICAgICAgICAgICAgICA8dGQgY2xhc3M9XCJtb25vXCI+JHtsZWcuZGlzdGFuY2VLbX0ga208L3RkPlxuICAgICAgICAgICAgICAgICAgPHRkIGNsYXNzPVwibW9ub1wiPiR7bGVnLm1haXplQnVybmVkS2cudG9GaXhlZCgxKX0ga2c8L3RkPlxuICAgICAgICAgICAgICAgICAgPHRkIGNsYXNzPVwibW9ub1wiPiR7bGVnLm5ldFBheWxvYWRQZXJQb3J0ZXJLZy50b0ZpeGVkKDEpfSBrZzwvdGQ+XG4gICAgICAgICAgICAgICAgICA8dGQgY2xhc3M9XCJtb25vXCI+JHtsZWcuZmVhc2libGUgPyBgJHtsZWcucG9ydGVyc05lZWRlZH0gcG9ydGVyc2AgOiAnRkFJTCd9PC90ZD5cbiAgICAgICAgICAgICAgICA8L3RyPlxuICAgICAgICAgICAgICBgO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC5qb2luKCcnKTtcblxuICAgIHRoaXMub3Blbk1vZGFsKGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1raWNrZXJcIj5SRVNFQVJDSEVSIEZJRUxEIFRPT0w8L2Rpdj5cbiAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+UmVsYXkgU2NoZWR1bGUgJiBCb3R0bGVuZWNrIEluc3BlY3RvcjwvaDI+XG4gICAgICA8cCBjbGFzcz1cIm1vZGFsLWxlYWRcIj5JbnNwZWN0IGV2ZXJ5IGxlZyBvZiB5b3VyICR7dGVybUxpbmsoJ3N0YWdpbmdfcG9zdCcsICdBbGx5LVN0YWdpbmcnKX0gcmVsYXkgY2hhaW4uIE5vdGljZSBob3cgdGhlICR7dGVybUxpbmsoJ2JvdHRsZW5lY2snLCAnUmVsYXkgQm90dGxlbmVjaycpfSBsZWcgKHVzdWFsbHkgTGVnIDEpIG11c3QgaGF1bCBmb29kIGZvciBhbGwgbGF0ZXIgbGVncyB0b28hPC9wPlxuICAgICAgPGRpdiBjbGFzcz1cInRhYmxlLXdyYXBcIj5cbiAgICAgICAgPHRhYmxlIGNsYXNzPVwiZGF0YS10YWJsZVwiPlxuICAgICAgICAgIDx0aGVhZD5cbiAgICAgICAgICAgIDx0cj5cbiAgICAgICAgICAgICAgPHRoPlJlbGF5IExlZzwvdGg+XG4gICAgICAgICAgICAgIDx0aD5EaXN0YW5jZTwvdGg+XG4gICAgICAgICAgICAgIDx0aD5CdXJuZWQgLyBQb3J0ZXI8L3RoPlxuICAgICAgICAgICAgICA8dGg+TmV0IC8gUG9ydGVyPC90aD5cbiAgICAgICAgICAgICAgPHRoPlRlYW0gU2l6ZTwvdGg+XG4gICAgICAgICAgICA8L3RyPlxuICAgICAgICAgIDwvdGhlYWQ+XG4gICAgICAgICAgPHRib2R5PiR7bGVnUm93c308L3Rib2R5PlxuICAgICAgICA8L3RhYmxlPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYWN0aW9uc1wiPlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGlkPVwiYnRuLW1vZGFsLWNsb3NlXCI+Q2xvc2UgSW5zcGVjdG9yPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgKTtcbiAgfVxuXG4gIHByaXZhdGUgb3Blbkdsb3NzYXJ5TW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVEcmF3ZXIgPSAnZ2xvc3NhcnknO1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QudmFsdWVzKEdMT1NTQVJZKVxuICAgICAgLm1hcChcbiAgICAgICAgKGcpID0+IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaGVhZFwiPlxuICAgICAgICAgICAgPHN0cm9uZz4ke2cudGVybX08L3N0cm9uZz5cbiAgICAgICAgICAgICR7Zy5wcm9udW5jaWF0aW9uID8gYDxzcGFuIGNsYXNzPVwicHJvblwiPigke2cucHJvbnVuY2lhdGlvbn0pPC9zcGFuPmAgOiAnJ31cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cD48c3Ryb25nPlBsYWluIEVuZ2xpc2g6PC9zdHJvbmc+ICR7Zy5wbGFpbkVuZ2xpc2h9PC9wPlxuICAgICAgICAgIDxwIGNsYXNzPVwibXV0ZWRcIj48c3Ryb25nPk1heWEgQ29udGV4dDo8L3N0cm9uZz4gJHtnLm1heWFDb250ZXh0fTwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgLFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgdGhpcy5vcGVuTW9kYWwoYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWtpY2tlclwiPktcdTIwMTMxMiAmIEZBTUlMWSBWT0NBQlVMQVJZIEdVSURFPC9kaXY+XG4gICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPk1lc29hbWVyaWNhbiBMb2dpc3RpY3MgR2xvc3Nhcnk8L2gyPlxuICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LXNjcm9sbFwiPiR7ZW50cmllc308L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tbW9kYWwtY2xvc2VcIj5DbG9zZSBHbG9zc2FyeTwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYCk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5NaXNzaW9uc01vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlRHJhd2VyID0gJ21pc3Npb25zJztcbiAgICBjb25zdCBjYXJkcyA9IE1JU1NJT05TLm1hcCgobSkgPT4ge1xuICAgICAgY29uc3QgZG9uZSA9IHRoaXMucHJvZ3Jlc3MuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMobS5pZCk7XG4gICAgICBjb25zdCBhY3RpdmUgPSBtLmlkID09PSB0aGlzLmN1cnJlbnRNaXNzaW9uLmlkO1xuICAgICAgY29uc3QgYmVzdCA9IHRoaXMucHJvZ3Jlc3MuYmVzdFBvcnRlcnNCeU1pc3Npb25bU3RyaW5nKG0uaWQpXTtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwibWlzc2lvbi1jYXJkICR7YWN0aXZlID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXNlbGVjdC1taXNzaW9uPVwiJHttLmlkfVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtYy10b3BcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWMtY29kZVwiPiR7bS5jb2RlfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicGlsbCAke2RvbmUgPyAnc3RhdHVzLW9rJyA6ICdzdGF0dXMtd2Fybid9XCI+JHtkb25lID8gYENsZWFyZWQgKCR7YmVzdH0gcG9ydGVycylgIDogJ09wZW4nfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWMtdGl0bGVcIj4ke20udGl0bGV9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1jLXN1YlwiPiR7bS5zdWJ0aXRsZX08L2Rpdj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICBgO1xuICAgIH0pLmpvaW4oJycpO1xuXG4gICAgdGhpcy5vcGVuTW9kYWwoYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWtpY2tlclwiPkVYUEVESVRJT04gQ0FTRSBGSUxFUzwvZGl2PlxuICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5TZWxlY3QgUmVzZWFyY2ggQ2FzZTwvaDI+XG4gICAgICA8ZGl2IGNsYXNzPVwibWlzc2lvbi1ncmlkXCI+JHtjYXJkc308L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1zZWNvbmRhcnlcIiBpZD1cImJ0bi1tb2RhbC1jbG9zZVwiPkNsb3NlPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgKTtcblxuICAgIHRoaXMuZWxNb2RhbENvbnRlbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXNlbGVjdC1taXNzaW9uXScpLmZvckVhY2goKGIpID0+IHtcbiAgICAgIGIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGlkID0gTnVtYmVyKGIuZGF0YXNldC5zZWxlY3RNaXNzaW9uKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgICAgdGhpcy5sb2FkTWlzc2lvbihpZCwgdHJ1ZSk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgb3BlblJlYWxXb3JsZE1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlRHJhd2VyID0gJ3JlYWx3b3JsZCc7XG4gICAgY29uc3QgaXRlbXMgPSBSRUFMX1dPUkxEX0NPTk5FQ1RJT05TLm1hcChcbiAgICAgIChjKSA9PiBgXG4gICAgICA8ZGl2IGNsYXNzPVwicnctY2FyZFwiPlxuICAgICAgICA8aDQ+JHtjLnRpdGxlfTwvaDQ+XG4gICAgICAgIDxwPjxzdHJvbmc+Q2xhc3NpYyBNYXlhIChjLiA2MDAgQ0UpOjwvc3Ryb25nPiAke2MuYW5jaWVudH08L3A+XG4gICAgICAgIDxwPjxzdHJvbmc+TW9kZXJuIFN1cHBseSBDaGFpbnM6PC9zdHJvbmc+ICR7Yy5tb2Rlcm59PC9wPlxuICAgICAgPC9kaXY+XG4gICAgYCxcbiAgICApLmpvaW4oJycpO1xuXG4gICAgdGhpcy5vcGVuTW9kYWwoYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWtpY2tlclwiPkNBUFNUT05FIFJFU0VBUkNIIFNVTU1BUlk8L2Rpdj5cbiAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+UmVhbC1Xb3JsZCBMb2dpc3RpY3MgQ29ubmVjdGlvbjwvaDI+XG4gICAgICA8cCBjbGFzcz1cIm1vZGFsLWxlYWRcIj5XaXRob3V0IHBhY2sgYW5pbWFscywgQ2FsYWttdWwgYW5kIFRpa2FsIGZhY2VkIHRoZSBleGFjdCBzYW1lIHBoeXNpY3Mgb2YgZW5lcmd5LXZzLWRpc3RhbmNlIHRoYXQgc3RpbGwgZ292ZXJuIG1vZGVybiBnbG9iYWwgc2hpcHBpbmcsIHNwYWNlZmxpZ2h0LCBhbmQgZGlzYXN0ZXIgcmVsaWVmIHRvZGF5OjwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJydy1ncmlkXCI+JHtpdGVtc308L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tbW9kYWwtY2xvc2VcIj5CYWNrIHRvIFBldFx1MDBFOW4gTWFwPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0dsb3NzYXJ5UG9wb3Zlcih0ZXJtS2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gR0xPU1NBUllbdGVybUtleV07XG4gICAgaWYgKCFnKSByZXR1cm47XG4gICAgdGhpcy5lbEdsb3NzYXJ5UG9wb3Zlci5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZ3AtaGVhZGVyXCI+XG4gICAgICAgIDxzdHJvbmc+JHtnLnRlcm19PC9zdHJvbmc+ICR7Zy5wcm9udW5jaWF0aW9uID8gYDxzcGFuIGNsYXNzPVwicHJvblwiPigke2cucHJvbnVuY2lhdGlvbn0pPC9zcGFuPmAgOiAnJ31cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4taWNvblwiIGlkPVwiYnRuLWNsb3NlLWdwXCIgYXJpYS1sYWJlbD1cIkNsb3NlXCI+XHUyNzE1PC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxwPjxzdHJvbmc+UGxhaW4gRW5nbGlzaDo8L3N0cm9uZz4gJHtnLnBsYWluRW5nbGlzaH08L3A+XG4gICAgICA8cD48c3Ryb25nPkNsYXNzaWMgTWF5YTo8L3N0cm9uZz4gJHtnLm1heWFDb250ZXh0fTwvcD5cbiAgICAgIDxwIGNsYXNzPVwiZ3AtcndcIj48c3Ryb25nPlJlYWwtV29ybGQgRXhhbXBsZTo8L3N0cm9uZz4gJHtnLnJlYWxXb3JsZEV4YW1wbGV9PC9wPlxuICAgIGA7XG4gICAgdGhpcy5lbEdsb3NzYXJ5UG9wb3Zlci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWdwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbEdsb3NzYXJ5UG9wb3Zlci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgb3Blbk1vZGFsKGlubmVySHRtbDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5lbE1vZGFsQ29udGVudC5pbm5lckhUTUwgPSBpbm5lckh0bWw7XG4gICAgdGhpcy5lbE1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tb2RhbC1jbG9zZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZU1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlRHJhd2VyID0gJ25vbmUnO1xuICAgIHRoaXMuZWxNb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobWVzc2FnZTogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5lbFRvYXN0LnRleHRDb250ZW50ID0gbWVzc2FnZTtcbiAgICB0aGlzLmVsVG9hc3QuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmVsVG9hc3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnRvYXN0VGltZXIgPSBudWxsO1xuICAgIH0sIDQ0MDApO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVNdXRlTGFiZWwoKTogdm9pZCB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgICB0aGlzLmVsTXV0ZUJ0bi50ZXh0Q29udGVudCA9IG11dGVkID8gJ1x1RDgzRFx1REQwNyBNdXRlZCcgOiAnXHVEODNEXHVERDBBIEF1ZGlvJztcbiAgICB0aGlzLmVsTXV0ZUJ0bi5zZXRBdHRyaWJ1dGUoJ2FyaWEtcHJlc3NlZCcsIFN0cmluZyhtdXRlZCkpO1xuICB9XG5cbiAgcHVibGljIGdldERyYXdlclN0YXRlKCk6IHN0cmluZyB7XG4gICAgcmV0dXJuIHRoaXMuYWN0aXZlRHJhd2VyO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdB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LE1BQzVCO0FBQUEsSUFDRjtBQUVBLGFBQVMsSUFBSSxLQUFLLFNBQVMsTUFBTTtBQUMvQixZQUFNLElBQUksY0FBYyxVQUFVLE9BQU8sVUFBVTtBQUFBLFFBQ2pELGVBQWU7QUFBQSxRQUNmLGdCQUFnQixNQUFNO0FBQ3BCLGVBQUssVUFBVSxVQUFVLFFBQVE7QUFBQSxRQUNuQztBQUFBLE1BQ0YsQ0FBQztBQUdELFlBQU0sV0FBVyxTQUFTLGVBQWUsV0FBVztBQUNwRCxVQUFJLFVBQVU7QUFDWixpQkFBUyxXQUFXO0FBQ3BCLGlCQUFTLGNBQWM7QUFBQSxNQUN6QjtBQUVBLHVCQUFpQixPQUFPLEVBQUUsQ0FBQyxRQUFRLEdBQUcsU0FBUyxJQUFJLEVBQUUsWUFBWSxNQUFPLEtBQUssU0FBUyxDQUFDO0FBQ3ZGLDBCQUFvQjtBQUFBLElBQ3RCLENBQUM7QUFBQSxFQUNIO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
