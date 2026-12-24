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

  // ../tmp/pf-build-phaser-shim-BERwvX/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-BERwvX/phaser-global-shim.cjs"(exports, module) {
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
  async function deleteState(key) {
    const storage = getPillowfort()?.storage;
    if (storage?.delete) {
      try {
        await callHostStorage(storage, () => storage.delete(key));
        return;
      } catch {
      }
    }
    try {
      globalThis.localStorage?.removeItem(key);
    } catch {
    }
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

  // src/audio/SoundManager.ts
  var AUDIO_TRACKS = {
    bgm: "assets/audio/bgm_monsoon.mp3",
    click: "assets/audio/sfx_click.wav",
    depart: "assets/audio/sfx_depart.wav",
    arrive: "assets/audio/sfx_arrive.wav",
    wind_shift: "assets/audio/sfx_wind_shift.wav",
    storm: "assets/audio/sfx_storm.wav",
    beacon: "assets/audio/sfx_beacon.wav",
    upgrade: "assets/audio/sfx_upgrade.wav",
    fair: "assets/audio/sfx_fair.wav"
  };
  var SoundManager = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.7,
        muteStorageKey: "monsoon_dhow_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.audio.load(AUDIO_TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key) {
      if (!AUDIO_TRACKS[key]) return;
      this.audio.playSfx(key, { jitter: 0.04 });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/OceanChartScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/worldData.ts
  var GOODS = {
    ivory: {
      id: "ivory",
      name: "East African Ivory",
      icon: "\u{1F418}",
      originNote: "Traded at Mombasa & Kilwa; prized in Arabia & India.",
      baseWeight: 1
    },
    gold: {
      id: "gold",
      name: "Sofala Gold",
      icon: "\u{1FA99}",
      originNote: "Mined inland and shipped from Sofala & Kilwa.",
      baseWeight: 1
    },
    cotton: {
      id: "cotton",
      name: "Indian Cotton Cloth",
      icon: "\u{1F9F5}",
      originNote: "Woven in Cambay & Calicut; sought along the Swahili Coast.",
      baseWeight: 1
    },
    ceramics: {
      id: "ceramics",
      name: "Glazed Ceramics",
      icon: "\u{1F3FA}",
      originNote: "Fine pottery traded through Aden & Muscat bazaars.",
      baseWeight: 1
    }
  };
  var GOOD_LIST = ["ivory", "gold", "cotton", "ceramics"];
  var PORTS = {
    kilwa: {
      id: "kilwa",
      name: "Kilwa",
      region: "swahili",
      subtitle: "Your Home Hub \xB7 Coral-Stone Sultanate",
      nx: 0.275,
      ny: 0.685,
      hasBeacon: true,
      exports: ["ivory", "gold"],
      demands: ["cotton", "ceramics"],
      buyPrices: { ivory: 45, gold: 70, cotton: 68, ceramics: 74 },
      sellPrices: { ivory: 50, gold: 76, cotton: 118, ceramics: 128 }
    },
    mombasa: {
      id: "mombasa",
      name: "Mombasa",
      region: "swahili",
      subtitle: "Northern Swahili Island Harbor",
      nx: 0.305,
      ny: 0.535,
      hasBeacon: true,
      exports: ["ivory"],
      demands: ["cotton", "ceramics"],
      buyPrices: { ivory: 40, gold: 78, cotton: 66, ceramics: 72 },
      sellPrices: { ivory: 46, gold: 92, cotton: 112, ceramics: 122 }
    },
    sofala: {
      id: "sofala",
      name: "Sofala",
      region: "swahili",
      subtitle: "Southern Gold-Trading Port",
      nx: 0.27,
      ny: 0.825,
      hasBeacon: true,
      exports: ["gold"],
      demands: ["cotton", "ceramics"],
      buyPrices: { ivory: 52, gold: 58, cotton: 72, ceramics: 78 },
      sellPrices: { ivory: 62, gold: 65, cotton: 124, ceramics: 132 }
    },
    aden: {
      id: "aden",
      name: "Aden",
      region: "overseas",
      subtitle: "Arabian Sea Spice & Pottery Gateway",
      nx: 0.39,
      ny: 0.205,
      hasBeacon: false,
      exports: ["ceramics", "cotton"],
      demands: ["ivory", "gold"],
      buyPrices: { ivory: 76, gold: 108, cotton: 46, ceramics: 42 },
      sellPrices: { ivory: 102, gold: 138, cotton: 52, ceramics: 48 }
    },
    muscat: {
      id: "muscat",
      name: "Muscat",
      region: "overseas",
      subtitle: "Arabian Gulf Ceramic & Date Port",
      nx: 0.555,
      ny: 0.16,
      hasBeacon: false,
      exports: ["ceramics"],
      demands: ["ivory", "gold"],
      buyPrices: { ivory: 82, gold: 112, cotton: 48, ceramics: 38 },
      sellPrices: { ivory: 116, gold: 146, cotton: 54, ceramics: 44 }
    },
    cambay: {
      id: "cambay",
      name: "Cambay",
      region: "overseas",
      subtitle: "Gujarat Cotton Textile Hub",
      nx: 0.83,
      ny: 0.18,
      hasBeacon: false,
      exports: ["cotton"],
      demands: ["gold", "ivory"],
      buyPrices: { ivory: 86, gold: 120, cotton: 36, ceramics: 52 },
      sellPrices: { ivory: 122, gold: 162, cotton: 44, ceramics: 62 }
    },
    calicut: {
      id: "calicut",
      name: "Calicut",
      region: "overseas",
      subtitle: "Malabar Coast Cloth & Spice Emporium",
      nx: 0.88,
      ny: 0.375,
      hasBeacon: false,
      exports: ["cotton", "ceramics"],
      demands: ["gold", "ivory"],
      buyPrices: { ivory: 88, gold: 122, cotton: 38, ceramics: 44 },
      sellPrices: { ivory: 126, gold: 168, cotton: 46, ceramics: 54 }
    }
  };
  var PORT_LIST = [
    "kilwa",
    "mombasa",
    "sofala",
    "aden",
    "muscat",
    "cambay",
    "calicut"
  ];
  function getRouteControlPoint(a, b) {
    const pa = PORTS[a];
    const pb = PORTS[b];
    const mx = (pa.nx + pb.nx) * 0.5;
    const my = (pa.ny + pb.ny) * 0.5;
    const involvesAden = a === "aden" || b === "aden";
    const involvesSwahili = pa.region === "swahili" || pb.region === "swahili";
    if (involvesAden && involvesSwahili) {
      return { cx: 0.52, cy: 0.38 };
    }
    if (pa.region === "swahili" && pb.region === "swahili") {
      return { cx: Math.max(pa.nx, pb.nx) + 0.065, cy: my };
    }
    if (pa.region === "overseas" && pb.region === "overseas") {
      return { cx: mx, cy: Math.max(pa.ny, pb.ny) + 0.09 };
    }
    return {
      cx: mx + 0.04,
      cy: my + 0.07
    };
  }
  var UPGRADES = [
    {
      key: "warehouse",
      name: "Stone Warehouses",
      maxLevel: 3,
      costs: [180, 340],
      benefitByLevel: [
        "Lv 1: Standard cargo hold (1\xD7 cargo units per voyage).",
        "Lv 2: Larger coral-stone vaults (+30% cargo profit per trip).",
        "Lv 3: Grand Kilwa Emporium (+65% cargo profit per trip)."
      ],
      realWorldNote: "Bulk warehousing lets traders store seasonal goods until prices peak and fill larger shipments per trip."
    },
    {
      key: "lighthouse",
      name: "Lighthouse Beacons",
      maxLevel: 3,
      costs: [160, 310],
      benefitByLevel: [
        "Lv 1: Coastal beacons burn at normal speed.",
        "Lv 2: Taller coral towers \u2014 beacons last 45% longer & cut storm risk.",
        "Lv 3: Grand Coastal Signal Chain \u2014 75% longer burn & pilot rescue discount."
      ],
      realWorldNote: "Navigation infrastructure (lighthouses, buoys, GPS) lowers insurance and accident losses across an entire shipping network."
    },
    {
      key: "shipwright",
      name: "Shipwright Docks",
      maxLevel: 3,
      costs: [220, 420],
      benefitByLevel: [
        "Lv 1: 2 Dhows in fleet, standard lateen sails.",
        'Lv 2: Builds a 3rd Dhow ("Zanzibar Star") + 25% tougher sails.',
        'Lv 3: Builds a 4th Dhow ("Monsoon Swift") + 45% tougher sails & free port repairs.'
      ],
      realWorldNote: "Preventive maintenance and fleet capacity let a logistics hub handle peak seasonal demand without breakdowns."
    }
  ];
  var TUTORIAL_STEPS = [
    {
      title: "Welcome, Kilwa Harbor Master!",
      body: "It is 1387 on the Swahili Coast. Your goal is to guide lateen-rigged dhows between East Africa (Kilwa, Mombasa, Sofala) and Arabia/India (Aden, Muscat, Cambay, Calicut) to build a thriving maritime exchange.",
      hint: "Tip: Check the Monsoon Clock Dial at the top center!"
    },
    {
      title: "Ride the Reversing Monsoon Winds",
      body: "Right now the Kusi (Southwest Monsoon) is blowing Northeast toward Arabia and India! Ships sailing WITH the wind move fast and save water & sails. Never fight a headwind unless you must.",
      hint: 'Green "Tailwind" routes are fast and safe.'
    },
    {
      title: "Dispatch Your First Dhow",
      body: 'Click or tap "Kilwa" on the chart (or select "Dhow Kilwa Dawn" at the bottom) to choose cargo like Sofala Gold or Ivory, pick an overseas port like Aden or Cambay, and click Set Sail!',
      hint: "Try sending a dhow to Aden, Muscat, Cambay, or Calicut now!"
    },
    {
      title: "Tend Coral-Stone Beacons & Plan Ahead",
      body: "Keep your coastal Coral-Stone Beacons lit to guide dhows safely through storms. When the Monsoon Clock flips to Kaskazi, the wind reverses \u2014 bring your dhows home loaded with Cotton Cloth and Glazed Ceramics!",
      hint: "You can open the Glossary anytime for maritime definitions."
    }
  ];
  var CONCEPT_WIZARDS = {
    wind_reversal: {
      id: "wind_reversal",
      badge: "Seasonal Wind Shift",
      title: "The Monsoon Winds Have Reversed!",
      body: "Twice a year, the Indian Ocean monsoon reverses direction. During Kusi (Apr\u2013Oct), winds blow Northeast toward Arabia and India. During Kaskazi (Nov\u2013Mar), winds blow Southwest back to the Swahili Coast! Time your return voyages to ride the new tailwind home.",
      realWorld: "Modern global shipping still plans around seasonal weather windows, harvest cycles, and port schedules to save fuel and avoid delays."
    },
    beacon_dim: {
      id: "beacon_dim",
      badge: "Harbor Safety Alert",
      title: "A Coral-Stone Beacon Is Dimming",
      body: "Swahili harbors burned resin and oil braziers atop coral-stone towers so dhows could spot reefs and harbor channels at night. Click any dimming beacon on the map (or the Relight Beacons button) to keep your coast safe from storm drift!",
      realWorld: "Maintaining shared safety systems \u2014 from lighthouses to air-traffic radar \u2014 prevents costly delays and cargo loss."
    },
    storm_scramble: {
      id: "storm_scramble",
      badge: "Emergency Logistics",
      title: "Sudden Monsoon Squall!",
      body: "Indian Ocean squalls can tear lateen sails or push dhows off course. During a Storm Recovery Scramble, weigh your ship\u2019s sail durability, fresh water rations, and coins to choose the safest recovery plan.",
      realWorld: "Supply chain managers keep emergency budgets and contingency plans ready so unexpected storms do not wipe out a whole shipment."
    },
    harbor_upgrades: {
      id: "harbor_upgrades",
      badge: "Growing Your Port",
      title: "Invest in Kilwa Harbor Upgrades",
      body: 'You have earned enough Dinars to upgrade Kilwa Harbor! Click "Upgrades" in the top bar to expand Stone Warehouses (bigger cargo profits), Lighthouse Beacons (safer seas), or Shipwright Docks (extra dhows & stronger sails).',
      realWorld: "Reinvesting early profits into warehouses, tools, and fleet capacity compounds your earnings over future seasons."
    },
    annual_fair: {
      id: "annual_fair",
      badge: "Annual Monsoon Arrival Fair",
      title: "The Fleet Returns for the Fair!",
      body: "At the end of each full Kusi + Kaskazi year, merchants gather at Kilwa for the Monsoon Arrival Fair. You earn bonus Dinars and Reputation based on your completed voyages, profits, and harbor safety.",
      realWorld: "Annual trade reviews help businesses measure what worked, budget for next year, and reward reliable logistics partners."
    }
  };
  var GLOSSARY_TERMS = [
    {
      term: "Monsoon",
      definition: "A predictable seasonal wind system in the Indian Ocean that reverses direction twice a year, letting sailors plan round-trip ocean voyages."
    },
    {
      term: "Kusi (Southwest Monsoon)",
      definition: "The April\u2013October wind blowing from East Africa toward Arabia and India \u2014 the ideal tailwind for outbound Swahili trade ships."
    },
    {
      term: "Kaskazi (Northeast Monsoon)",
      definition: "The November\u2013March wind blowing from Arabia and India back toward the Swahili Coast \u2014 carrying ships home with cloth and ceramics."
    },
    {
      term: "Dhow",
      definition: "A traditional wooden sailing vessel of the Indian Ocean with planks sewn together with coconut-husk coir fiber, built for long coastal and open-sea voyages."
    },
    {
      term: "Lateen Sail",
      definition: "A large triangular sail rigged at an angle on a long yardarm. It catches shifting monsoon breezes efficiently and makes dhows nimble near coastal reefs."
    },
    {
      term: "Coral-Stone Beacon",
      definition: "A coastal tower built from harvested reef coral blocks (coral rag) with a fire brazier on top to guide ships safely into Swahili harbors."
    },
    {
      term: "Swahili Coast",
      definition: "The thriving East African coastline stretching from Mogadishu and Mombasa through Kilwa down to Sofala, famous for maritime trade in 1387."
    },
    {
      term: "Seasonal Supply Chain",
      definition: "Coordinating buying, storing, shipping, and selling goods around predictable calendar cycles so ships travel full in both directions."
    }
  ];

  // src/scenes/OceanChartScene.ts
  var OceanChartScene = class extends import_phaser.default.Scene {
    sim;
    onPortSelected;
    onDhowSelected;
    onBeaconClicked;
    chartBg;
    routeGfx;
    windGfx;
    wakeGfx;
    portVisuals = /* @__PURE__ */ new Map();
    beaconVisuals = /* @__PURE__ */ new Map();
    dhowVisuals = /* @__PURE__ */ new Map();
    stormSprites = /* @__PURE__ */ new Map();
    windStreaks = [];
    previewRoute = null;
    // Computed chart projection rectangle in screen pixels
    chartLeft = 0;
    chartTop = 0;
    chartW = 1280;
    chartH = 720;
    uiScale = 1;
    elapsedTime = 0;
    readyCallback;
    constructor() {
      super({ key: "OceanChartScene" });
    }
    configure(opts) {
      this.sim = opts.sim;
      this.onPortSelected = opts.onPortSelected;
      this.onDhowSelected = opts.onDhowSelected;
      this.onBeaconClicked = opts.onBeaconClicked;
      this.readyCallback = opts.onReady;
    }
    setPreviewRoute(route) {
      this.previewRoute = route;
    }
    preload() {
      this.load.image("chart_bg", "assets/backgrounds/indian_ocean_chart.png");
      this.load.image("dhow_ship", "assets/sprites/dhow_ship.png");
      this.load.image("port_swahili", "assets/sprites/port_swahili.png");
      this.load.image("port_foreign", "assets/sprites/port_foreign.png");
      this.load.image("coral_beacon", "assets/sprites/coral_beacon.png");
      this.load.image("storm_cyclone", "assets/sprites/storm_cyclone.png");
    }
    create() {
      this.portVisuals.clear();
      this.beaconVisuals.clear();
      this.dhowVisuals.clear();
      this.stormSprites.clear();
      this.windStreaks = [];
      this.elapsedTime = 0;
      this.chartBg = this.add.image(0, 0, "chart_bg").setOrigin(0, 0).setDepth(0);
      this.windGfx = this.add.graphics().setDepth(2);
      this.routeGfx = this.add.graphics().setDepth(3);
      this.wakeGfx = this.add.graphics().setDepth(5);
      for (let i = 0; i < 34; i++) {
        this.windStreaks.push({
          nx: 0.28 + Math.random() * 0.62,
          ny: 0.14 + Math.random() * 0.76,
          len: 0.03 + Math.random() * 0.035,
          speed: 0.045 + Math.random() * 0.035,
          alpha: 0.22 + Math.random() * 0.25
        });
      }
      for (const pid of PORT_LIST) {
        const def = PORTS[pid];
        const texKey = def.region === "swahili" ? "port_swahili" : "port_foreign";
        const ring = this.add.circle(0, 0, 32, def.region === "swahili" ? 14248780 : 2861224, 0.22).setStrokeStyle(2.5, def.region === "swahili" ? 16765562 : 9368302, 0.9).setDepth(4);
        const sprite = this.add.image(0, 0, texKey).setDepth(6).setInteractive({ useHandCursor: true });
        sprite.on("pointerdown", () => {
          this.onPortSelected?.(pid);
        });
        sprite.on("pointerover", () => {
          ring.setFillStyle(16765562, 0.36);
        });
        sprite.on("pointerout", () => {
          ring.setFillStyle(def.region === "swahili" ? 14248780 : 2861224, 0.22);
        });
        const labelBg = this.add.graphics().setDepth(9);
        const labelText = this.add.text(0, 0, def.name, {
          fontFamily: "SpectralChart, Georgia, serif",
          fontSize: "15px",
          color: "#fff7e6",
          fontStyle: "bold"
        }).setOrigin(0.5, 0.5).setDepth(10);
        const dockedBadge = this.add.text(0, 0, "", {
          fontFamily: "VarelaUI, sans-serif",
          fontSize: "12px",
          color: "#261b12",
          backgroundColor: "#ffd97d",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 0.5).setDepth(11).setVisible(false);
        this.portVisuals.set(pid, {
          portId: pid,
          sprite,
          ring,
          labelBg,
          labelText,
          dockedBadge
        });
        if (def.hasBeacon) {
          const glow = this.add.circle(0, 0, 34, 16762460, 0.28).setDepth(4);
          const beaconSprite = this.add.image(0, 0, "coral_beacon").setOrigin(0.5, 0.78).setDepth(8).setInteractive({ useHandCursor: true });
          beaconSprite.on("pointerdown", () => {
            this.onBeaconClicked?.(pid);
          });
          const fuelBarBg = this.add.rectangle(0, 0, 32, 5, 1709072, 0.85).setDepth(10);
          const fuelBarFill = this.add.rectangle(0, 0, 30, 3, 16762967, 1).setOrigin(0, 0.5).setDepth(11);
          this.beaconVisuals.set(pid, {
            portId: pid,
            glow,
            sprite: beaconSprite,
            fuelBarBg,
            fuelBarFill
          });
        }
      }
      const handleArrived = (info) => {
        const { x, y } = this.toScreen(PORTS[info.portId].nx, PORTS[info.portId].ny);
        this.spawnFloatingText(
          x,
          y - 26,
          `+${info.revenue} Dinars`,
          info.profit >= 0 ? "#ffe184" : "#ffb4a2"
        );
      };
      this.sim.on("dhowArrived", handleArrived);
      this.layoutAll(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        this.layoutAll(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        this.sim.off("dhowArrived", handleArrived);
      });
      this.readyCallback?.();
    }
    toScreen(nx, ny) {
      return {
        x: this.chartLeft + nx * this.chartW,
        y: this.chartTop + ny * this.chartH
      };
    }
    layoutAll(viewW, viewH) {
      const texAspect = 2;
      const safeTop = viewW < 760 ? 96 : 82;
      const safeBottom = viewW < 760 ? 70 : 68;
      const availH = Math.max(240, viewH - safeTop - safeBottom);
      const spanX = 0.74;
      const spanY = 0.88;
      const scaleByW = viewW / (spanX * 2048);
      const scaleByH = availH / (spanY * 1024);
      const coverScale = Math.max(viewW / 2048, viewH / 1024);
      let scale;
      if (viewW >= viewH * 1.15) {
        scale = coverScale;
      } else {
        scale = Math.max(viewH / 1024, Math.min(scaleByW, scaleByH));
        if (spanX * 2048 * scale > viewW * 1.05) {
          scale = viewW / (spanX * 2048);
        }
      }
      this.chartW = 2048 * scale;
      this.chartH = 1024 * scale;
      const safeCenterX = viewW * 0.5;
      const safeCenterY = safeTop + availH * 0.5;
      this.chartLeft = safeCenterX - 0.57 * this.chartW;
      this.chartTop = safeCenterY - 0.5 * this.chartH;
      if (this.chartW >= viewW) {
        this.chartLeft = Math.min(0, Math.max(viewW - this.chartW, this.chartLeft));
      }
      if (this.chartH >= viewH) {
        this.chartTop = Math.min(0, Math.max(viewH - this.chartH, this.chartTop));
      }
      this.uiScale = Math.max(0.62, Math.min(1.15, Math.min(viewW, viewH) / 720));
      this.chartBg.setPosition(this.chartLeft, this.chartTop);
      this.chartBg.setDisplaySize(this.chartW, this.chartH);
      for (const pid of PORT_LIST) {
        const def = PORTS[pid];
        const pv = this.portVisuals.get(pid);
        if (!pv) continue;
        const { x, y } = this.toScreen(def.nx, def.ny);
        const portPx = Math.round(54 * this.uiScale);
        pv.ring.setPosition(x, y).setRadius(portPx * 0.56);
        pv.sprite.setPosition(x, y).setDisplaySize(portPx, portPx);
        const labelY = y + portPx * 0.54 + 10;
        pv.labelText.setFontSize(`${Math.max(12, Math.round(14 * this.uiScale))}px`);
        pv.labelText.setPosition(x, labelY);
        const lw = pv.labelText.width + 14;
        const lh = pv.labelText.height + 6;
        pv.labelBg.clear();
        pv.labelBg.fillStyle(736073, 0.88);
        pv.labelBg.lineStyle(1.5, def.region === "swahili" ? 15116622 : 6084310, 0.95);
        pv.labelBg.fillRoundedRect(x - lw / 2, labelY - lh / 2, lw, lh, 7);
        pv.labelBg.strokeRoundedRect(x - lw / 2, labelY - lh / 2, lw, lh, 7);
        pv.dockedBadge.setPosition(x, y - portPx * 0.58);
        const bv = this.beaconVisuals.get(pid);
        if (bv) {
          const bx = x - portPx * 0.68;
          const by = y + portPx * 0.06;
          const bh = Math.round(46 * this.uiScale);
          const bw = Math.round(bh * 0.5);
          bv.glow.setPosition(bx, by - bh * 0.45);
          bv.sprite.setPosition(bx, by).setDisplaySize(bw, bh);
          bv.fuelBarBg.setPosition(bx, by + 7).setSize(30 * this.uiScale, 5);
          bv.fuelBarFill.setPosition(bx - 14 * this.uiScale, by + 7);
        }
      }
    }
    spawnFloatingText(x, y, msg, color) {
      const txt = this.add.text(x, y, msg, {
        fontFamily: "SpectralChart, Georgia, serif",
        fontSize: "18px",
        color,
        stroke: "#0b2b36",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(20);
      this.tweens.add({
        targets: txt,
        y: y - 42,
        alpha: 0,
        duration: 1500,
        ease: "Cubic.Out",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.elapsedTime += dt;
      this.sim.step(dt);
      this.renderWindStreaks(dt);
      this.renderTradeRoutes();
      this.syncBeacons();
      this.syncPorts();
      this.syncStorms(dt);
      this.syncDhows();
    }
    renderWindStreaks(dt) {
      this.windGfx.clear();
      const { wx, wy } = this.sim.getWindVector();
      const color = this.sim.season === "kusi" ? 14286840 : 16768926;
      for (const s of this.windStreaks) {
        s.nx += wx * s.speed * dt;
        s.ny += wy * s.speed * dt;
        if (s.nx > 0.92) s.nx = 0.28;
        if (s.nx < 0.26) s.nx = 0.9;
        if (s.ny > 0.9) s.ny = 0.14;
        if (s.ny < 0.12) s.ny = 0.88;
        const p1 = this.toScreen(s.nx, s.ny);
        const p2 = this.toScreen(s.nx + wx * s.len, s.ny + wy * s.len);
        this.windGfx.lineStyle(2, color, s.alpha);
        this.windGfx.beginPath();
        this.windGfx.moveTo(p1.x, p1.y);
        this.windGfx.lineTo(p2.x, p2.y);
        this.windGfx.strokePath();
        const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
        const head = 5 * this.uiScale;
        this.windGfx.beginPath();
        this.windGfx.moveTo(p2.x, p2.y);
        this.windGfx.lineTo(
          p2.x - Math.cos(ang - 0.5) * head,
          p2.y - Math.sin(ang - 0.5) * head
        );
        this.windGfx.moveTo(p2.x, p2.y);
        this.windGfx.lineTo(
          p2.x - Math.cos(ang + 0.5) * head,
          p2.y - Math.sin(ang + 0.5) * head
        );
        this.windGfx.strokePath();
      }
    }
    drawDashedQuadratic(gfx, a, b, color, width, alpha) {
      const pa = PORTS[a];
      const pb = PORTS[b];
      const ctrl = getRouteControlPoint(a, b);
      const steps = 28;
      gfx.lineStyle(width, color, alpha);
      for (let i = 0; i < steps; i += 2) {
        const t0 = i / steps;
        const t1 = Math.min(1, (i + 1.15) / steps);
        const p0 = this.evalQuad(pa.nx, pa.ny, ctrl.cx, ctrl.cy, pb.nx, pb.ny, t0);
        const p1 = this.evalQuad(pa.nx, pa.ny, ctrl.cx, ctrl.cy, pb.nx, pb.ny, t1);
        gfx.beginPath();
        gfx.moveTo(p0.x, p0.y);
        gfx.lineTo(p1.x, p1.y);
        gfx.strokePath();
      }
    }
    evalQuad(ax, ay, cx, cy, bx, by, t) {
      const u = 1 - t;
      const nx = u * u * ax + 2 * u * t * cx + t * t * bx;
      const ny = u * u * ay + 2 * u * t * cy + t * t * by;
      return this.toScreen(nx, ny);
    }
    renderTradeRoutes() {
      this.routeGfx.clear();
      const basePairs = [
        ["kilwa", "mombasa"],
        ["kilwa", "sofala"],
        ["kilwa", "aden"],
        ["kilwa", "cambay"],
        ["kilwa", "calicut"],
        ["mombasa", "aden"],
        ["mombasa", "muscat"],
        ["mombasa", "calicut"],
        ["sofala", "calicut"],
        ["aden", "muscat"],
        ["muscat", "cambay"],
        ["cambay", "calicut"]
      ];
      for (const [a, b] of basePairs) {
        this.drawDashedQuadratic(this.routeGfx, a, b, 16182489, 1.5, 0.28);
      }
      for (const dhow of this.sim.dhows) {
        if (dhow.status !== "docked") {
          const col = dhow.windAlignment === "tailwind" ? 5431461 : dhow.windAlignment === "headwind" ? 16743270 : 16765286;
          this.drawDashedQuadratic(this.routeGfx, dhow.originId, dhow.destId, col, 3, 0.75);
        }
      }
      if (this.previewRoute) {
        const col = this.previewRoute.alignment === "tailwind" ? 4124832 : this.previewRoute.alignment === "headwind" ? 16736077 : 16764758;
        this.drawDashedQuadratic(
          this.routeGfx,
          this.previewRoute.originId,
          this.previewRoute.destId,
          col,
          4,
          0.95
        );
      }
    }
    syncBeacons() {
      const pulse = 0.88 + 0.12 * Math.sin(this.elapsedTime * 5.2);
      for (const [pid, bv] of this.beaconVisuals) {
        const fuel = this.sim.beacons[pid];
        const frac = Math.max(0, Math.min(1, fuel / 100));
        const radius = (14 + 28 * frac + (this.sim.upgrades.lighthouse - 1) * 7) * this.uiScale * pulse;
        bv.glow.setRadius(radius);
        bv.glow.setFillStyle(fuel < 40 ? 16739146 : 16763479, 0.08 + 0.3 * frac);
        bv.sprite.setAlpha(0.55 + 0.45 * frac);
        bv.fuelBarFill.setSize(Math.max(1, 28 * this.uiScale * frac), 3);
        bv.fuelBarFill.setFillStyle(fuel < 40 ? 16734791 : 16765286, 1);
      }
    }
    syncPorts() {
      for (const pid of PORT_LIST) {
        const pv = this.portVisuals.get(pid);
        if (!pv) continue;
        const dockedCount = this.sim.dhows.filter(
          (d) => d.status === "docked" && d.portId === pid
        ).length;
        if (dockedCount > 0) {
          pv.dockedBadge.setText(`${dockedCount} Dhow${dockedCount > 1 ? "s" : ""}`);
          pv.dockedBadge.setVisible(true);
        } else {
          pv.dockedBadge.setVisible(false);
        }
      }
    }
    syncStorms(dt) {
      const activeIds = new Set(this.sim.storms.map((s) => s.id));
      for (const [id, sprite] of this.stormSprites) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.stormSprites.delete(id);
        }
      }
      for (const st of this.sim.storms) {
        let sprite = this.stormSprites.get(st.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "storm_cyclone").setDepth(12).setAlpha(0.86);
          this.stormSprites.set(st.id, sprite);
        }
        const { x, y } = this.toScreen(st.nx, st.ny);
        const size = Math.round(78 * this.uiScale);
        sprite.setPosition(x, y).setDisplaySize(size, size);
        sprite.rotation += dt * 1.15;
      }
    }
    syncDhows() {
      this.wakeGfx.clear();
      for (const dhow of this.sim.dhows) {
        let dv = this.dhowVisuals.get(dhow.id);
        if (!dv) {
          const alertRing = this.add.circle(0, 0, 26, 16731469, 0.25).setStrokeStyle(2.5, 16739159, 0.95).setDepth(13).setVisible(false);
          const sprite = this.add.image(0, 0, "dhow_ship").setDepth(14).setInteractive({ useHandCursor: true });
          sprite.on("pointerdown", () => {
            this.onDhowSelected?.(dhow.id);
          });
          const label = this.add.text(0, 0, dhow.name, {
            fontFamily: "VarelaUI, sans-serif",
            fontSize: "11px",
            color: "#fff8e8",
            backgroundColor: "rgba(11, 59, 73, 0.85)",
            padding: { x: 4, y: 1 }
          }).setOrigin(0.5, 0.5).setDepth(15);
          dv = { id: dhow.id, sprite, alertRing, label };
          this.dhowVisuals.set(dhow.id, dv);
        }
        if (dhow.status === "docked") {
          dv.sprite.setVisible(false);
          dv.alertRing.setVisible(false);
          dv.label.setVisible(false);
          continue;
        }
        const pos = this.sim.getDhowChartPos(dhow);
        const { x, y } = this.toScreen(pos.nx, pos.ny);
        const size = Math.round(52 * this.uiScale);
        dv.sprite.setVisible(true);
        dv.sprite.setPosition(x, y);
        dv.sprite.setDisplaySize(size, size);
        const bob = Math.sin(this.elapsedTime * 4.5 + dhow.progress * 10) * 0.06;
        dv.sprite.setRotation(pos.angle + bob);
        const backX = x - Math.cos(pos.angle) * (size * 0.42);
        const backY = y - Math.sin(pos.angle) * (size * 0.42);
        this.wakeGfx.lineStyle(2.5, 15269884, 0.55);
        this.wakeGfx.beginPath();
        this.wakeGfx.moveTo(x, y);
        this.wakeGfx.lineTo(backX, backY);
        this.wakeGfx.strokePath();
        dv.label.setVisible(true);
        dv.label.setPosition(x, y - size * 0.52);
        if (dhow.status === "storm") {
          dv.alertRing.setVisible(true);
          dv.alertRing.setPosition(x, y);
          dv.alertRing.setRadius(size * (0.62 + 0.1 * Math.sin(this.elapsedTime * 8)));
        } else {
          dv.alertRing.setVisible(false);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/TradeSim.ts
  var SEASON_LENGTH_SEC = 42;
  var BEACON_RELIGHT_COST = 15;
  var EXTRA_DHOW_NAMES = ["Zanzibar Star", "Monsoon Swift"];
  var TradeSim = class extends eventemitter3_default {
    screen = "title";
    coins = 350;
    reputation = 100;
    year = 1387;
    season = "kusi";
    seasonTimer = 0;
    seasonLength = SEASON_LENGTH_SEC;
    speedMultiplier = 1;
    paused = false;
    beacons = {
      kilwa: 92,
      mombasa: 86,
      sofala: 84,
      aden: 100,
      muscat: 100,
      cambay: 100,
      calicut: 100
    };
    upgrades = {
      warehouse: 1,
      lighthouse: 1,
      shipwright: 1
    };
    dhows = [];
    storms = [];
    activeStorm = null;
    voyagesCompletedTotal = 0;
    bestWealth = 350;
    tutorialStep = 0;
    // 0..3, -1 when finished
    seenConcepts = /* @__PURE__ */ new Set();
    // Yearly counters for the Annual Monsoon Arrival Fair
    yearVoyages = 0;
    yearProfit = 0;
    yearBeaconsLit = 0;
    yearStormsSurvived = 0;
    stormSpawnCooldown = 14;
    nextStormNum = 1;
    rngState = 138701;
    constructor() {
      super();
      this.resetRun(false);
    }
    rand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967296;
    }
    resetRun(startPlaying) {
      this.screen = startPlaying ? "playing" : "title";
      this.coins = 350;
      this.reputation = 100;
      this.year = 1387;
      this.season = "kusi";
      this.seasonTimer = 0;
      this.speedMultiplier = 1;
      this.paused = false;
      this.beacons = {
        kilwa: 94,
        mombasa: 86,
        sofala: 82,
        aden: 100,
        muscat: 100,
        cambay: 100,
        calicut: 100
      };
      this.upgrades = {
        warehouse: 1,
        lighthouse: 1,
        shipwright: 1
      };
      this.dhows = [
        this.createDhow("dhow-1", "Kilwa Dawn", "kilwa"),
        this.createDhow("dhow-2", "Coral Breeze", "mombasa")
      ];
      this.storms = [];
      this.activeStorm = null;
      this.voyagesCompletedTotal = 0;
      this.yearVoyages = 0;
      this.yearProfit = 0;
      this.yearBeaconsLit = 0;
      this.yearStormsSurvived = 0;
      this.stormSpawnCooldown = 16;
      this.tutorialStep = 0;
      this.seenConcepts.clear();
      this.emitState();
    }
    createDhow(id, name, portId) {
      return {
        id,
        name,
        status: "docked",
        portId,
        originId: portId,
        destId: portId,
        progress: 0,
        voyageDuration: 1,
        cargo: null,
        cargoUnits: 1,
        cargoCostPaid: 0,
        expectedRevenue: 0,
        water: 100,
        morale: 92,
        sailDurability: 100,
        rationLevel: "standard",
        windAlignment: "tailwind",
        stormChecked: false
      };
    }
    startNewGame() {
      this.resetRun(true);
      this.emit("sfx", "depart");
    }
    hydrateFromSave(saved) {
      if (!saved || typeof saved !== "object") return;
      if (typeof saved.bestWealth === "number" && Number.isFinite(saved.bestWealth)) {
        this.bestWealth = Math.max(this.bestWealth, saved.bestWealth);
      }
      if (typeof saved.coins === "number" && Number.isFinite(saved.coins)) {
        this.coins = Math.max(0, Math.round(saved.coins));
      }
      if (typeof saved.reputation === "number" && Number.isFinite(saved.reputation)) {
        this.reputation = Math.max(0, Math.round(saved.reputation));
      }
      if (typeof saved.year === "number" && Number.isFinite(saved.year)) {
        this.year = Math.max(1387, Math.round(saved.year));
      }
      if (saved.season === "kusi" || saved.season === "kaskazi") {
        this.season = saved.season;
      }
      if (typeof saved.seasonTimer === "number" && Number.isFinite(saved.seasonTimer)) {
        this.seasonTimer = Math.max(0, Math.min(this.seasonLength - 0.1, saved.seasonTimer));
      }
      if (saved.upgrades && typeof saved.upgrades === "object") {
        this.upgrades = {
          warehouse: Math.max(1, Math.min(3, Number(saved.upgrades.warehouse) || 1)),
          lighthouse: Math.max(1, Math.min(3, Number(saved.upgrades.lighthouse) || 1)),
          shipwright: Math.max(1, Math.min(3, Number(saved.upgrades.shipwright) || 1))
        };
      }
      if (saved.beacons && typeof saved.beacons === "object") {
        for (const k of ["kilwa", "mombasa", "sofala"]) {
          const val = saved.beacons[k];
          if (typeof val === "number" && Number.isFinite(val)) {
            this.beacons[k] = Math.max(0, Math.min(100, val));
          }
        }
      }
      if (Array.isArray(saved.dhows) && saved.dhows.length > 0) {
        this.dhows = saved.dhows.map((d) => ({
          ...d,
          status: d.status === "storm" ? "sailing" : d.status
        }));
      }
      if (typeof saved.voyagesCompletedTotal === "number") {
        this.voyagesCompletedTotal = Math.max(0, saved.voyagesCompletedTotal);
      }
      if (Array.isArray(saved.seenConcepts)) {
        this.seenConcepts = new Set(saved.seenConcepts);
      }
      this.tutorialStep = -1;
      this.screen = "playing";
      this.activeStorm = null;
      this.emitState();
    }
    getSnapshot() {
      return {
        screen: this.screen,
        coins: Math.round(this.coins),
        reputation: Math.round(this.reputation),
        year: this.year,
        season: this.season,
        seasonTimer: this.seasonTimer,
        seasonLength: this.seasonLength,
        speedMultiplier: this.speedMultiplier,
        paused: this.paused,
        beacons: { ...this.beacons },
        upgrades: { ...this.upgrades },
        dhows: this.dhows.map((d) => ({ ...d })),
        storms: this.storms.map((s) => ({ ...s })),
        activeStorm: this.activeStorm ? { ...this.activeStorm } : null,
        voyagesCompletedTotal: this.voyagesCompletedTotal,
        bestWealth: Math.round(this.bestWealth),
        tutorialStep: this.tutorialStep,
        seenConcepts: Array.from(this.seenConcepts)
      };
    }
    emitState() {
      this.emit("stateChanged", this.getSnapshot());
    }
    /**
     * Returns prevailing wind unit vector in chart coordinates (+x = East, -y = North).
     * Kusi (SW Monsoon): blows Northeast (+x, -y).
     * Kaskazi (NE Monsoon): blows Southwest (-x, +y).
     */
    getWindVector() {
      if (this.season === "kusi") {
        return { wx: 0.7071, wy: -0.7071 };
      }
      return { wx: -0.7071, wy: 0.7071 };
    }
    getWindAlignment(originId, destId) {
      const a = PORTS[originId];
      const b = PORTS[destId];
      const dx = b.nx - a.nx;
      const dy = b.ny - a.ny;
      const len = Math.hypot(dx, dy) || 1;
      const { wx, wy } = this.getWindVector();
      const dot = dx / len * wx + dy / len * wy;
      if (dot >= 0.32) return "tailwind";
      if (dot <= -0.32) return "headwind";
      return "crosswind";
    }
    getCargoMultiplier() {
      if (this.upgrades.warehouse === 3) return 1.65;
      if (this.upgrades.warehouse === 2) return 1.3;
      return 1;
    }
    getSailWearMultiplier() {
      if (this.upgrades.shipwright === 3) return 0.55;
      if (this.upgrades.shipwright === 2) return 0.75;
      return 1;
    }
    getAverageSwahiliBeacon() {
      return (this.beacons.kilwa + this.beacons.mombasa + this.beacons.sofala) / 3;
    }
    previewVoyage(originId, destId, goodId, rationLevel, dhowSailDurability = 100) {
      const a = PORTS[originId];
      const b = PORTS[destId];
      const dist = Math.hypot(b.nx - a.nx, b.ny - a.ny);
      const windAlignment = this.getWindAlignment(originId, destId);
      let speedFactor = 1;
      if (windAlignment === "tailwind") speedFactor = 1.42;
      else if (windAlignment === "headwind") speedFactor = 0.58;
      const sailFactor = 0.75 + 0.25 * (dhowSailDurability / 100);
      const baseSeconds = 9 + dist * 26;
      const durationSec = Math.max(7, Math.round(baseSeconds / (speedFactor * sailFactor) * 10) / 10);
      const cargoUnits = this.getCargoMultiplier();
      const buyCost = Math.round(a.buyPrices[goodId] * cargoUnits);
      const rationCost = rationLevel === "generous" ? 18 : 6;
      const expectedRevenue = Math.round(b.sellPrices[goodId] * cargoUnits);
      const estimatedProfit = expectedRevenue - buyCost - rationCost;
      let risk = 10 + dist * 24;
      if (windAlignment === "headwind") risk += 22;
      else if (windAlignment === "tailwind") risk -= 8;
      const avgBeacon = this.getAverageSwahiliBeacon();
      if (avgBeacon < 45) risk += 18;
      else if (avgBeacon >= 70) risk -= 8;
      risk -= (this.upgrades.lighthouse - 1) * 7;
      if (dhowSailDurability < 50) risk += 12;
      const stormRiskPct = Math.max(5, Math.min(78, Math.round(risk)));
      return {
        originId,
        destId,
        goodId,
        rationLevel,
        windAlignment,
        durationSec,
        cargoUnits,
        buyCost,
        rationCost,
        expectedRevenue,
        estimatedProfit,
        stormRiskPct,
        canAfford: this.coins >= buyCost + rationCost
      };
    }
    dispatchDhow(dhowId, destId, goodId, rationLevel) {
      const dhow = this.dhows.find((d) => d.id === dhowId);
      if (!dhow || dhow.status !== "docked" || dhow.portId === destId) return false;
      const preview = this.previewVoyage(
        dhow.portId,
        destId,
        goodId,
        rationLevel,
        dhow.sailDurability
      );
      const totalCost = preview.buyCost + preview.rationCost;
      if (this.coins < totalCost) {
        this.emit("toast", `Need ${totalCost} Dinars to load cargo & fresh water!`);
        return false;
      }
      this.coins -= totalCost;
      dhow.status = "sailing";
      dhow.originId = dhow.portId;
      dhow.destId = destId;
      dhow.progress = 0;
      dhow.voyageDuration = preview.durationSec;
      dhow.cargo = goodId;
      dhow.cargoUnits = preview.cargoUnits;
      dhow.cargoCostPaid = totalCost;
      dhow.expectedRevenue = preview.expectedRevenue;
      dhow.rationLevel = rationLevel;
      dhow.water = rationLevel === "generous" ? 100 : 78;
      dhow.windAlignment = preview.windAlignment;
      dhow.stormChecked = false;
      if (rationLevel === "generous") {
        dhow.morale = Math.min(100, dhow.morale + 10);
      }
      if (this.tutorialStep === 2) {
        this.tutorialStep = 3;
      }
      this.emit("sfx", "depart");
      this.emit(
        "toast",
        `${dhow.name} sailed for ${PORTS[destId].name} with ${GOODS[goodId].name}!`
      );
      this.emitState();
      return true;
    }
    repairDhow(dhowId) {
      const dhow = this.dhows.find((d) => d.id === dhowId);
      if (!dhow || dhow.status !== "docked" || dhow.sailDurability >= 100) return false;
      const missing = 100 - dhow.sailDurability;
      const cost = this.upgrades.shipwright >= 3 ? 0 : Math.max(10, Math.round(missing * 0.45));
      if (this.coins < cost) {
        this.emit("toast", `Need ${cost} Dinars to stitch lateen sails.`);
        return false;
      }
      this.coins -= cost;
      dhow.sailDurability = 100;
      dhow.morale = Math.min(100, dhow.morale + 6);
      this.emit("sfx", "upgrade");
      this.emit(
        "toast",
        cost === 0 ? `${dhow.name} sails repaired free at Shipwright Docks!` : `${dhow.name} sails repaired for ${cost} Dinars.`
      );
      this.emitState();
      return true;
    }
    relightBeacon(portId) {
      if (!PORTS[portId].hasBeacon) return false;
      if (this.beacons[portId] >= 95) return false;
      if (this.coins < BEACON_RELIGHT_COST) {
        this.emit("toast", `Need ${BEACON_RELIGHT_COST} Dinars for beacon oil & resin.`);
        return false;
      }
      this.coins -= BEACON_RELIGHT_COST;
      this.beacons[portId] = 100;
      this.yearBeaconsLit += 1;
      this.reputation = Math.min(999, this.reputation + 2);
      this.emit("sfx", "beacon");
      this.emit("toast", `${PORTS[portId].name} Coral-Stone Beacon relit!`);
      this.emitState();
      return true;
    }
    relightAllDimBeacons() {
      const dimPorts = ["kilwa", "mombasa", "sofala"].filter(
        (p) => this.beacons[p] < 75
      );
      if (dimPorts.length === 0) return false;
      let litAny = false;
      for (const p of dimPorts) {
        if (this.coins >= BEACON_RELIGHT_COST) {
          this.coins -= BEACON_RELIGHT_COST;
          this.beacons[p] = 100;
          this.yearBeaconsLit += 1;
          litAny = true;
        }
      }
      if (litAny) {
        this.reputation = Math.min(999, this.reputation + 3);
        this.emit("sfx", "beacon");
        this.emit("toast", "Coastal Coral-Stone Beacons relit!");
        this.emitState();
      } else {
        this.emit("toast", `Need ${BEACON_RELIGHT_COST} Dinars to relight a beacon.`);
      }
      return litAny;
    }
    buyUpgrade(key) {
      const def = UPGRADES.find((u) => u.key === key);
      if (!def) return false;
      const currentLv = this.upgrades[key];
      if (currentLv >= def.maxLevel) return false;
      const cost = def.costs[currentLv - 1];
      if (this.coins < cost) {
        this.emit("toast", `Need ${cost} Dinars for ${def.name} Lv ${currentLv + 1}.`);
        return false;
      }
      this.coins -= cost;
      this.upgrades[key] = currentLv + 1;
      this.reputation += 15;
      if (key === "shipwright") {
        const idx = this.upgrades.shipwright - 2;
        const newName = EXTRA_DHOW_NAMES[idx] ?? `Swahili Voyager ${this.dhows.length + 1}`;
        this.dhows.push(this.createDhow(`dhow-${this.dhows.length + 1}`, newName, "kilwa"));
        this.emit("toast", `Shipwright built new dhow: ${newName} at Kilwa!`);
      } else {
        this.emit("toast", `${def.name} upgraded to Level ${currentLv + 1}!`);
      }
      this.emit("sfx", "upgrade");
      this.emitState();
      return true;
    }
    resolveStormChoice(choice) {
      const evt = this.activeStorm;
      if (!evt) return;
      const dhow = this.dhows.find((d) => d.id === evt.dhowId);
      this.activeStorm = null;
      if (!dhow) {
        this.emitState();
        return;
      }
      dhow.status = "sailing";
      this.yearStormsSurvived += 1;
      if (choice === "reef") {
        dhow.voyageDuration += 4.5;
        dhow.sailDurability = Math.max(25, dhow.sailDurability - 8);
        dhow.water = Math.max(15, dhow.water - 10);
        this.emit("toast", `${dhow.name} reefed its lateen sail and rode out the squall safely!`);
      } else if (choice === "rally") {
        dhow.water = Math.max(10, dhow.water - 26);
        dhow.morale = Math.min(100, dhow.morale + 14);
        dhow.sailDurability = Math.max(20, dhow.sailDurability - 16);
        if (dhow.water <= 15) {
          dhow.expectedRevenue = Math.round(dhow.expectedRevenue * 0.88);
          this.emit("toast", `${dhow.name} pushed through on low water \u2014 slight cargo loss.`);
        } else {
          this.emit("toast", `${dhow.name}'s crew rallied with extra water and held course!`);
        }
      } else if (choice === "pilot") {
        const pilotCost = this.upgrades.lighthouse >= 3 ? 15 : 30;
        if (this.coins >= pilotCost) {
          this.coins -= pilotCost;
          dhow.morale = Math.min(100, dhow.morale + 12);
          this.reputation += 5;
          this.emit("sfx", "beacon");
          this.emit("toast", `Harbor pilot & beacon flares guided ${dhow.name} safely through!`);
        } else {
          dhow.voyageDuration += 5;
          dhow.expectedRevenue = Math.round(dhow.expectedRevenue * 0.85);
          this.emit("toast", `Not enough Dinars for pilot \u2014 ${dhow.name} drifted slightly off course.`);
        }
      }
      this.paused = false;
      this.emitState();
    }
    advanceTutorial() {
      if (this.tutorialStep < 0) return;
      if (this.tutorialStep >= 3) {
        this.tutorialStep = -1;
      } else {
        this.tutorialStep += 1;
      }
      this.emit("sfx", "click");
      this.emitState();
    }
    skipTutorial() {
      this.tutorialStep = -1;
      this.emit("sfx", "click");
      this.emitState();
    }
    toggleSpeed() {
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.emit("sfx", "click");
      this.emitState();
    }
    setPaused(p) {
      this.paused = p;
      this.emitState();
    }
    triggerConceptOnce(id) {
      if (this.seenConcepts.has(id)) return;
      this.seenConcepts.add(id);
      this.paused = true;
      this.emit("conceptTrigger", id);
    }
    /**
     * Deterministic simulation step in seconds.
     */
    step(rawDt) {
      if (this.screen !== "playing" || this.paused || this.activeStorm) return;
      const dt = Math.min(rawDt, 0.25) * this.speedMultiplier;
      if (dt <= 0) return;
      this.seasonTimer += dt;
      if (this.seasonTimer >= this.seasonLength) {
        this.seasonTimer -= this.seasonLength;
        if (this.season === "kusi") {
          this.season = "kaskazi";
          this.emit("sfx", "wind_shift");
          this.emit("windShifted", "kaskazi");
          this.emit("toast", "Kaskazi (Northeast Monsoon) begins \u2014 winds now blow toward Swahili Coast!");
          this.triggerConceptOnce("wind_reversal");
        } else {
          this.season = "kusi";
          this.triggerAnnualFair();
          this.year += 1;
          this.emit("windShifted", "kusi");
        }
      }
      const beaconDecayRate = this.upgrades.lighthouse === 3 ? 0.42 : this.upgrades.lighthouse === 2 ? 0.65 : 1.05;
      let anyDim = false;
      for (const pid of ["kilwa", "mombasa", "sofala"]) {
        this.beacons[pid] = Math.max(0, this.beacons[pid] - beaconDecayRate * dt);
        if (this.beacons[pid] < 40) anyDim = true;
      }
      if (anyDim && this.tutorialStep === -1) {
        this.triggerConceptOnce("beacon_dim");
      }
      if (this.coins >= 440 && this.tutorialStep === -1 && this.voyagesCompletedTotal >= 1) {
        this.triggerConceptOnce("harbor_upgrades");
      }
      this.stormSpawnCooldown -= dt;
      if (this.stormSpawnCooldown <= 0 && this.storms.length < 2) {
        this.spawnStorm();
        this.stormSpawnCooldown = 18 + this.rand() * 14;
      }
      for (let i = this.storms.length - 1; i >= 0; i--) {
        const s = this.storms[i];
        s.nx += s.vx * dt;
        s.ny += s.vy * dt;
        s.ttl -= dt;
        if (s.ttl <= 0 || s.nx < 0.25 || s.nx > 0.92 || s.ny < 0.1 || s.ny > 0.92) {
          this.storms.splice(i, 1);
        }
      }
      const sailWearMult = this.getSailWearMultiplier();
      for (const dhow of this.dhows) {
        if (dhow.status !== "sailing") continue;
        const liveAlign = this.getWindAlignment(dhow.originId, dhow.destId);
        dhow.windAlignment = liveAlign;
        const liveRate = liveAlign === "tailwind" ? 1.15 : liveAlign === "headwind" ? 0.72 : 0.95;
        dhow.progress += dt * liveRate / Math.max(5, dhow.voyageDuration);
        const waterDrain = (liveAlign === "headwind" ? 2.6 : 1.35) * dt;
        dhow.water = Math.max(0, dhow.water - waterDrain);
        const sailDrain = (liveAlign === "headwind" ? 1.55 : 0.62) * sailWearMult * dt;
        dhow.sailDurability = Math.max(10, dhow.sailDurability - sailDrain);
        if (dhow.water < 20) {
          dhow.morale = Math.max(25, dhow.morale - 3 * dt);
        }
        if (!dhow.stormChecked && dhow.progress >= 0.42 && dhow.progress <= 0.65) {
          dhow.stormChecked = true;
          const pos = this.getDhowChartPos(dhow);
          const nearStorm = this.storms.some(
            (st) => Math.hypot(st.nx - pos.nx, st.ny - pos.ny) < st.radius + 0.1
          );
          const avgBeacon = this.getAverageSwahiliBeacon();
          let chance = nearStorm ? 0.55 : 0.14;
          if (liveAlign === "headwind") chance += 0.2;
          if (avgBeacon < 45) chance += 0.16;
          chance -= (this.upgrades.lighthouse - 1) * 0.05;
          if (this.tutorialStep === -1 && this.rand() < chance) {
            this.triggerStormScramble(dhow);
            break;
          }
        }
        if (dhow.progress >= 1) {
          this.completeVoyage(dhow);
        }
      }
      this.bestWealth = Math.max(this.bestWealth, this.coins);
      this.emitState();
    }
    spawnStorm() {
      const { wx, wy } = this.getWindVector();
      const nx = 0.45 + this.rand() * 0.34;
      const ny = 0.26 + this.rand() * 0.44;
      this.storms.push({
        id: `storm-${this.nextStormNum++}`,
        nx,
        ny,
        vx: wx * 0.012,
        vy: wy * 0.012,
        radius: 0.065,
        ttl: 20 + this.rand() * 10
      });
    }
    triggerStormScramble(dhow) {
      dhow.status = "storm";
      this.paused = true;
      const nearLitBeacon = this.getAverageSwahiliBeacon() >= 50;
      const pilotCost = this.upgrades.lighthouse >= 3 ? 15 : 30;
      const evt = {
        dhowId: dhow.id,
        dhowName: dhow.name,
        cargoName: dhow.cargo ? GOODS[dhow.cargo].name : "Cargo",
        nearLitBeacon,
        waterAvailable: Math.round(dhow.water),
        sailDurability: Math.round(dhow.sailDurability),
        canSendPilot: this.coins >= pilotCost
      };
      this.activeStorm = evt;
      this.emit("sfx", "storm");
      if (!this.seenConcepts.has("storm_scramble")) {
        this.seenConcepts.add("storm_scramble");
      }
      this.emit("stormScramble", evt);
      this.emitState();
    }
    completeVoyage(dhow) {
      const moraleBonus = dhow.morale >= 85 ? 1.08 : dhow.morale < 50 ? 0.86 : 1;
      const revenue = Math.round(dhow.expectedRevenue * moraleBonus);
      const profit = revenue - dhow.cargoCostPaid;
      const goodName = dhow.cargo ? GOODS[dhow.cargo].name : "Goods";
      this.coins += revenue;
      this.reputation = Math.min(999, this.reputation + (profit > 0 ? 8 : 2));
      this.voyagesCompletedTotal += 1;
      this.yearVoyages += 1;
      this.yearProfit += Math.max(0, profit);
      dhow.status = "docked";
      dhow.portId = dhow.destId;
      dhow.originId = dhow.destId;
      dhow.progress = 0;
      dhow.cargo = null;
      dhow.water = 100;
      dhow.morale = Math.min(100, dhow.morale + 8);
      this.emit("sfx", "arrive");
      this.emit("dhowArrived", {
        dhowId: dhow.id,
        dhowName: dhow.name,
        portId: dhow.portId,
        revenue,
        profit,
        goodName
      });
      this.emit(
        "toast",
        `${dhow.name} arrived at ${PORTS[dhow.portId].name}! Sold ${goodName} for ${revenue} Dinars (${profit >= 0 ? "+" : ""}${profit} profit).`
      );
    }
    triggerAnnualFair() {
      this.paused = true;
      const voyages = this.yearVoyages;
      const profit = this.yearProfit;
      let grade = "C";
      if (voyages >= 3 && profit >= 160) grade = "A";
      else if (voyages >= 2 || profit >= 80) grade = "B";
      const bonusCoins = grade === "A" ? 140 : grade === "B" ? 90 : 50;
      const bonusRep = grade === "A" ? 30 : grade === "B" ? 18 : 10;
      this.coins += bonusCoins;
      this.reputation += bonusRep;
      this.bestWealth = Math.max(this.bestWealth, this.coins);
      const milestoneReached = this.coins >= 1500 || this.year >= 1390;
      const insight = grade === "A" ? "Outstanding seasonal planning! By pairing outbound Kusi voyages with Kaskazi returns, your fleet kept warehouses full and merchants eager to trade." : grade === "B" ? "Solid trade year! Try sending all dhows out together right as each monsoon begins so no vessel sits idle during peak wind windows." : "A quiet year at Kilwa Harbor. Watch the Monsoon Clock Dial closely and dispatch dhows with green Tailwind routes to grow your treasury.";
      const summary = {
        year: this.year,
        voyagesCompleted: voyages,
        profitEarned: profit,
        beaconsLitCount: this.yearBeaconsLit,
        stormsSurvived: this.yearStormsSurvived,
        bonusCoins,
        bonusRep,
        grade,
        insight,
        milestoneReached
      };
      this.yearVoyages = 0;
      this.yearProfit = 0;
      this.yearBeaconsLit = 0;
      this.yearStormsSurvived = 0;
      if (!this.seenConcepts.has("annual_fair")) {
        this.seenConcepts.add("annual_fair");
      }
      this.emit("sfx", "fair");
      this.emit("annualFair", summary);
    }
    getDhowChartPos(dhow) {
      if (dhow.status === "docked") {
        const p = PORTS[dhow.portId];
        return { nx: p.nx, ny: p.ny, angle: 0 };
      }
      const a = PORTS[dhow.originId];
      const b = PORTS[dhow.destId];
      const ctrl = getRouteControlPoint(dhow.originId, dhow.destId);
      const t = Math.max(0, Math.min(1, dhow.progress));
      const u = 1 - t;
      const nx = u * u * a.nx + 2 * u * t * ctrl.cx + t * t * b.nx;
      const ny = u * u * a.ny + 2 * u * t * ctrl.cy + t * t * b.ny;
      const dxdt = 2 * u * (ctrl.cx - a.nx) + 2 * t * (b.nx - ctrl.cx);
      const dydt = 2 * u * (ctrl.cy - a.ny) + 2 * t * (b.ny - ctrl.cy);
      const angle = Math.atan2(dydt, dxdt);
      return { nx, ny, angle };
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    sound;
    sceneGetter;
    onRequestContinue;
    onRequestFreshRun;
    // Dispatch drawer state
    selectedDhowId = null;
    draftDestId = "aden";
    draftGoodId = "gold";
    draftRation = "standard";
    // DOM elements
    titleOverlay = document.getElementById("title-overlay");
    uiRoot = document.getElementById("ui-root");
    btnStart = document.getElementById("btn-start-game");
    btnContinue = document.getElementById("btn-continue-game");
    hudCoins = document.getElementById("hud-coins");
    hudRep = document.getElementById("hud-rep");
    hudYear = document.getElementById("hud-year");
    dialCard = document.getElementById("monsoon-dial");
    dialArrow = document.getElementById("dial-arrow-group");
    dialSeason = document.getElementById("dial-season-name");
    dialWindDir = document.getElementById("dial-wind-dir");
    dialProgress = document.getElementById("dial-progress");
    btnSpeed = document.getElementById("btn-speed");
    btnUpgrades = document.getElementById("btn-upgrades");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    btnRelightAll = document.getElementById("btn-relight-all");
    fleetBar = document.getElementById("fleet-bar");
    toastStack = document.getElementById("toast-stack");
    tutBanner = document.getElementById("tutorial-banner");
    tutStepBadge = document.getElementById("tut-step-badge");
    tutTitle = document.getElementById("tut-title");
    tutBody = document.getElementById("tut-body");
    tutHint = document.getElementById("tut-hint");
    btnTutNext = document.getElementById("btn-tut-next");
    btnTutSkip = document.getElementById("btn-tut-skip");
    dispatchDrawer = document.getElementById("dispatch-drawer");
    drawerTitle = document.getElementById("drawer-title");
    drawerContent = document.getElementById("drawer-content");
    btnCloseDrawer = document.getElementById("btn-close-drawer");
    conceptModal = document.getElementById("concept-modal");
    conceptBadge = document.getElementById("concept-badge");
    conceptTitle = document.getElementById("concept-title");
    conceptBody = document.getElementById("concept-body");
    conceptRealWorld = document.getElementById("concept-realworld");
    btnConceptOk = document.getElementById("btn-concept-ok");
    stormModal = document.getElementById("storm-modal");
    stormTitle = document.getElementById("storm-title");
    stormBody = document.getElementById("storm-body");
    stormOptions = document.getElementById("storm-options");
    upgradesModal = document.getElementById("upgrades-modal");
    upgradesList = document.getElementById("upgrades-list");
    btnCloseUpgrades = document.getElementById("btn-close-upgrades");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryList = document.getElementById("glossary-list");
    btnCloseGlossary = document.getElementById("btn-close-glossary");
    fairModal = document.getElementById("fair-modal");
    fairTitle = document.getElementById("fair-title");
    fairSubtitle = document.getElementById("fair-subtitle");
    fairStats = document.getElementById("fair-stats");
    fairInsight = document.getElementById("fair-insight");
    btnFairContinue = document.getElementById("btn-fair-continue");
    btnFairNewRun = document.getElementById("btn-fair-newrun");
    constructor(opts) {
      this.sim = opts.sim;
      this.sound = opts.sound;
      this.sceneGetter = opts.getScene;
      this.onRequestContinue = opts.onRequestContinue;
      this.onRequestFreshRun = opts.onRequestFreshRun;
      this.bindEvents();
      this.populateGlossary();
      this.syncMuteButton();
    }
    setHasSave(hasSave) {
      this.btnContinue.style.display = hasSave ? "inline-flex" : "none";
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sim.startNewGame();
      });
      this.btnContinue.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.onRequestContinue?.();
      });
      this.dialCard.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("click");
        this.openConceptModal("wind_reversal");
      });
      this.btnSpeed.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sim.toggleSpeed();
      });
      this.btnUpgrades.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("click");
        this.openUpgradesModal();
      });
      this.btnCloseUpgrades.addEventListener("click", () => {
        this.sound.playSfx("click");
        this.upgradesModal.classList.remove("visible");
        this.sim.setPaused(false);
      });
      this.btnGlossary.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("click");
        this.sim.setPaused(true);
        this.glossaryModal.classList.add("visible");
      });
      this.btnCloseGlossary.addEventListener("click", () => {
        this.sound.playSfx("click");
        this.glossaryModal.classList.remove("visible");
        this.sim.setPaused(false);
      });
      this.btnMute.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.toggleMute();
        this.syncMuteButton();
      });
      this.btnRelightAll.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sim.relightAllDimBeacons();
      });
      this.btnTutNext.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sim.advanceTutorial();
      });
      this.btnTutSkip.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sim.skipTutorial();
      });
      this.btnCloseDrawer.addEventListener("click", () => {
        this.sound.playSfx("click");
        this.closeDispatchDrawer();
      });
      this.btnConceptOk.addEventListener("click", () => {
        this.sound.playSfx("click");
        this.conceptModal.classList.remove("visible");
        this.sim.setPaused(false);
      });
      this.btnFairContinue.addEventListener("click", () => {
        this.sound.playSfx("click");
        this.fairModal.classList.remove("visible");
        this.sim.setPaused(false);
      });
      this.btnFairNewRun.addEventListener("click", () => {
        this.sound.playSfx("click");
        this.fairModal.classList.remove("visible");
        this.onRequestFreshRun?.();
      });
      this.sim.on("stateChanged", (snap) => this.render(snap));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("sfx", (key) => this.sound.playSfx(key));
      this.sim.on("conceptTrigger", (id) => this.openConceptModal(id));
      this.sim.on("stormScramble", (evt) => this.openStormModal(evt));
      this.sim.on("annualFair", (summary) => this.openFairModal(summary));
    }
    syncMuteButton() {
      this.btnMute.textContent = this.sound.isMuted() ? "Sound: Off" : "Sound: On";
    }
    showToast(msg) {
      const el = document.createElement("div");
      el.className = "toast-item";
      el.textContent = msg;
      this.toastStack.appendChild(el);
      window.setTimeout(() => {
        el.remove();
      }, 3600);
    }
    handlePortClick(portId) {
      if (this.sim.screen !== "playing") return;
      this.sound.unlockAndStartBgm();
      this.sound.playSfx("click");
      const dockedHere = this.sim.dhows.find(
        (d) => d.status === "docked" && d.portId === portId
      );
      if (dockedHere) {
        this.openDispatchForDhow(dockedHere.id);
        return;
      }
      if (this.selectedDhowId) {
        const dhow = this.sim.dhows.find((d) => d.id === this.selectedDhowId);
        if (dhow && dhow.status === "docked" && dhow.portId !== portId) {
          this.draftDestId = portId;
          this.renderDispatchDrawer();
          return;
        }
      }
      const p = PORTS[portId];
      const exportsStr = p.exports.map((g) => GOODS[g].name).join(", ");
      const demandsStr = p.demands.map((g) => GOODS[g].name).join(", ");
      this.showToast(`${p.name}: Exports ${exportsStr} \xB7 Wants ${demandsStr}`);
    }
    handleDhowClick(dhowId) {
      if (this.sim.screen !== "playing") return;
      this.sound.unlockAndStartBgm();
      this.sound.playSfx("click");
      const dhow = this.sim.dhows.find((d) => d.id === dhowId);
      if (!dhow) return;
      if (dhow.status === "storm" && this.sim.activeStorm) {
        this.openStormModal(this.sim.activeStorm);
        return;
      }
      this.openDispatchForDhow(dhowId);
    }
    handleBeaconClick(portId) {
      if (this.sim.screen !== "playing") return;
      this.sound.unlockAndStartBgm();
      if (!this.sim.relightBeacon(portId)) {
        const fuel = Math.round(this.sim.beacons[portId]);
        this.showToast(`${PORTS[portId].name} Coral-Stone Beacon is burning bright (${fuel}%).`);
      }
    }
    openDispatchForDhow(dhowId) {
      const dhow = this.sim.dhows.find((d) => d.id === dhowId);
      if (!dhow) return;
      this.selectedDhowId = dhowId;
      if (dhow.status === "docked") {
        const origin = PORTS[dhow.portId];
        const candidates = PORT_LIST.filter((p) => p !== dhow.portId);
        const bestTailwind = candidates.find(
          (dest) => PORTS[dest].region !== origin.region && this.sim.getWindAlignment(dhow.portId, dest) === "tailwind"
        );
        this.draftDestId = bestTailwind ?? candidates[0];
        this.draftGoodId = origin.exports[0] ?? "gold";
        this.draftRation = "standard";
      }
      this.dispatchDrawer.classList.add("visible");
      document.body.classList.add("drawer-open");
      this.renderDispatchDrawer();
    }
    closeDispatchDrawer() {
      this.selectedDhowId = null;
      this.dispatchDrawer.classList.remove("visible");
      document.body.classList.remove("drawer-open");
      this.sceneGetter()?.setPreviewRoute(null);
    }
    renderDispatchDrawer() {
      if (!this.selectedDhowId) return;
      const dhow = this.sim.dhows.find((d) => d.id === this.selectedDhowId);
      if (!dhow) {
        this.closeDispatchDrawer();
        return;
      }
      if (dhow.status !== "docked") {
        this.sceneGetter()?.setPreviewRoute(null);
        this.drawerTitle.textContent = `${dhow.name} (At Sea)`;
        const pct = Math.round(dhow.progress * 100);
        const cargoName = dhow.cargo ? GOODS[dhow.cargo].name : "Cargo";
        this.drawerContent.innerHTML = `
        <div class="voyage-summary-box" style="margin-bottom:10px;">
          <div><strong>Route</strong><br/>${PORTS[dhow.originId].name} \u2192 ${PORTS[dhow.destId].name}</div>
          <div><strong>Progress</strong><br/>${pct}% complete</div>
          <div><strong>Cargo</strong><br/>${cargoName}</div>
          <div><strong>Est. Sale</strong><br/>${dhow.expectedRevenue} Dinars</div>
          <div><strong>Fresh Water</strong><br/>${Math.round(dhow.water)}%</div>
          <div><strong>Crew Morale</strong><br/>${Math.round(dhow.morale)}%</div>
          <div><strong>Lateen Sail</strong><br/>${Math.round(dhow.sailDurability)}%</div>
          <div><strong>Wind</strong><br/>${this.windBadgeHtml(dhow.windAlignment)}</div>
        </div>
        <p style="font-size:13px;color:var(--ink-soft);margin:0;">
          Your dhow is crossing the Indian Ocean. Watch the Monsoon Clock Dial and keep Swahili Coast beacons lit!
        </p>
      `;
        return;
      }
      const origin = PORTS[dhow.portId];
      if (this.draftDestId === dhow.portId) {
        this.draftDestId = PORT_LIST.find((p) => p !== dhow.portId) ?? "aden";
      }
      const preview = this.sim.previewVoyage(
        dhow.portId,
        this.draftDestId,
        this.draftGoodId,
        this.draftRation,
        dhow.sailDurability
      );
      this.sceneGetter()?.setPreviewRoute({
        originId: dhow.portId,
        destId: this.draftDestId,
        alignment: preview.windAlignment
      });
      this.drawerTitle.textContent = `${dhow.name} \xB7 ${origin.name}`;
      const repairCost = dhow.sailDurability >= 100 ? 0 : this.sim.upgrades.shipwright >= 3 ? 0 : Math.max(10, Math.round((100 - dhow.sailDurability) * 0.45));
      const destCards = PORT_LIST.filter((pid) => pid !== dhow.portId).map((pid) => {
        const align = this.sim.getWindAlignment(dhow.portId, pid);
        const sel = pid === this.draftDestId ? "selected" : "";
        return `
          <button class="choice-card ${sel}" data-dest="${pid}">
            <div class="choice-title">${PORTS[pid].name}</div>
            <div class="choice-sub">${this.windBadgeHtml(align)}</div>
          </button>
        `;
      }).join("");
      const goodCards = GOOD_LIST.map((gid) => {
        const g = GOODS[gid];
        const pTest = this.sim.previewVoyage(
          dhow.portId,
          this.draftDestId,
          gid,
          this.draftRation,
          dhow.sailDurability
        );
        const sel = gid === this.draftGoodId ? "selected" : "";
        const profColor = pTest.estimatedProfit >= 0 ? "var(--emerald)" : "var(--danger)";
        return `
        <button class="choice-card ${sel}" data-good="${gid}">
          <div class="choice-title">${g.icon} ${g.name.split(" ").slice(-1)[0]}</div>
          <div class="choice-sub">Buy ${pTest.buyCost}d \u2192 <strong style="color:${profColor}">${pTest.estimatedProfit >= 0 ? "+" : ""}${pTest.estimatedProfit}d</strong></div>
        </button>
      `;
      }).join("");
      this.drawerContent.innerHTML = `
      <div class="drawer-scroll">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:13px;">
          <span>Sail: <strong>${Math.round(dhow.sailDurability)}%</strong> \xB7 Morale: <strong>${Math.round(dhow.morale)}%</strong></span>
          ${dhow.sailDurability < 100 ? `<button id="btn-repair-dhow" class="btn btn-parchment btn-sm">Repair (${repairCost === 0 ? "Free" : repairCost + "d"})</button>` : ""}
        </div>

        <div class="section-label">1. Destination Port</div>
        <div class="option-grid" style="margin-bottom:8px;">${destCards}</div>

        <div class="section-label">2. Cargo to Load</div>
        <div class="option-grid" style="margin-bottom:8px;">${goodCards}</div>

        <div class="section-label">3. Fresh Water Rations</div>
        <div class="option-grid" style="margin-bottom:8px;">
          <button class="choice-card ${this.draftRation === "standard" ? "selected" : ""}" data-ration="standard">
            <div class="choice-title">Standard (6d)</div>
            <div class="choice-sub">Normal barrels \xB7 Tailwinds</div>
          </button>
          <button class="choice-card ${this.draftRation === "generous" ? "selected" : ""}" data-ration="generous">
            <div class="choice-title">Extra Barrels (18d)</div>
            <div class="choice-sub">+10 Morale \xB7 Squall safety</div>
          </button>
        </div>

        <div class="voyage-summary-box">
          <div><strong>Wind</strong><br/>${this.windBadgeHtml(preview.windAlignment)}</div>
          <div><strong>Crossing</strong><br/>${preview.durationSec}s \xB7 Risk ${preview.stormRiskPct}%</div>
          <div><strong>Total Cost</strong><br/>${preview.buyCost + preview.rationCost} Dinars</div>
          <div><strong>Est. Profit</strong><br/><strong style="color:${preview.estimatedProfit >= 0 ? "var(--emerald)" : "var(--danger)"}">${preview.estimatedProfit >= 0 ? "+" : ""}${preview.estimatedProfit} Dinars</strong></div>
        </div>
      </div>

      <button id="btn-set-sail" class="btn btn-coral" style="width:100%;flex-shrink:0;" ${preview.canAfford ? "" : "disabled"}>
        ${preview.canAfford ? `Set Sail to ${PORTS[this.draftDestId].name}!` : `Need ${preview.buyCost + preview.rationCost} Dinars`}
      </button>
    `;
      this.drawerContent.querySelectorAll("[data-dest]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sound.playSfx("click");
          this.draftDestId = btn.dataset.dest;
          this.renderDispatchDrawer();
        });
      });
      this.drawerContent.querySelectorAll("[data-good]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sound.playSfx("click");
          this.draftGoodId = btn.dataset.good;
          this.renderDispatchDrawer();
        });
      });
      this.drawerContent.querySelectorAll("[data-ration]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sound.playSfx("click");
          this.draftRation = btn.dataset.ration;
          this.renderDispatchDrawer();
        });
      });
      const repairBtn = document.getElementById("btn-repair-dhow");
      if (repairBtn) {
        repairBtn.addEventListener("click", () => {
          this.sim.repairDhow(dhow.id);
          this.renderDispatchDrawer();
        });
      }
      const sailBtn = document.getElementById("btn-set-sail");
      if (sailBtn) {
        sailBtn.addEventListener("click", () => {
          const ok = this.sim.dispatchDhow(
            dhow.id,
            this.draftDestId,
            this.draftGoodId,
            this.draftRation
          );
          if (ok) {
            this.closeDispatchDrawer();
          }
        });
      }
    }
    windBadgeHtml(align) {
      if (align === "tailwind") {
        return '<span class="wind-pill wind-tailwind">Tailwind (Fast)</span>';
      }
      if (align === "headwind") {
        return '<span class="wind-pill wind-headwind">Headwind (Risky)</span>';
      }
      return '<span class="wind-pill wind-crosswind">Crosswind</span>';
    }
    openConceptModal(id) {
      const def = CONCEPT_WIZARDS[id];
      if (!def) return;
      this.sim.setPaused(true);
      this.conceptBadge.textContent = def.badge;
      this.conceptTitle.textContent = def.title;
      this.conceptBody.textContent = def.body;
      this.conceptRealWorld.textContent = def.realWorld;
      this.conceptModal.classList.add("visible");
    }
    openStormModal(evt) {
      const pilotCost = this.sim.upgrades.lighthouse >= 3 ? 15 : 30;
      this.stormTitle.textContent = `${evt.dhowName} Caught in a Squall!`;
      this.stormBody.textContent = `Heavy monsoon winds and towering swells threaten ${evt.dhowName}'s shipment of ${evt.cargoName}. Water: ${evt.waterAvailable}% \xB7 Lateen Sail: ${evt.sailDurability}%. Choose how your crew responds:`;
      this.stormOptions.innerHTML = `
      <button class="storm-option" data-storm="reef">
        <div class="choice-title">1. Reef the Lateen Sail (Safe & Steady)</div>
        <div class="choice-sub">Lower part of the triangular sail to protect rigging & cargo. Adds a short delay (+4.5s) and uses 10% water.</div>
      </button>
      <button class="storm-option" data-storm="rally">
        <div class="choice-title">2. Issue Extra Water & Rally Crew (Keep Speed)</div>
        <div class="choice-sub">Uses 26% fresh water and wears sails (-16%), but keeps the dhow on schedule with high morale.</div>
      </button>
      <button class="storm-option" data-storm="pilot" ${evt.canSendPilot ? "" : "disabled"}>
        <div class="choice-title">3. Dispatch Harbor Pilot & Beacon Flares (${pilotCost} Dinars)</div>
        <div class="choice-sub">${evt.canSendPilot ? "Guides the dhow cleanly around reefs with zero cargo loss and +5 Reputation!" : `Requires ${pilotCost} Dinars.`}</div>
      </button>
    `;
      this.stormOptions.querySelectorAll("[data-storm]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const choice = btn.dataset.storm;
          this.stormModal.classList.remove("visible");
          this.sim.resolveStormChoice(choice);
        });
      });
      this.stormModal.classList.add("visible");
    }
    openUpgradesModal() {
      this.sim.setPaused(true);
      this.renderUpgradesList();
      this.upgradesModal.classList.add("visible");
    }
    renderUpgradesList() {
      this.upgradesList.innerHTML = UPGRADES.map((u) => {
        const lv = this.sim.upgrades[u.key];
        const isMax = lv >= u.maxLevel;
        const nextCost = isMax ? 0 : u.costs[lv - 1];
        const canBuy = !isMax && this.sim.coins >= nextCost;
        return `
        <div class="upgrade-row">
          <div class="upgrade-top">
            <span class="upgrade-name">${u.name} \xB7 Lv ${lv}/${u.maxLevel}</span>
            ${isMax ? '<span class="wind-pill wind-tailwind">Max Level</span>' : `<button class="btn btn-coral btn-sm" data-upg="${u.key}" ${canBuy ? "" : "disabled"}>Upgrade (${nextCost}d)</button>`}
          </div>
          <div style="font-size:13.5px;margin-bottom:4px;"><strong>Current:</strong> ${u.benefitByLevel[lv - 1]}</div>
          ${!isMax ? `<div style="font-size:13.5px;color:var(--teal-mid);margin-bottom:4px;"><strong>Next:</strong> ${u.benefitByLevel[lv]}</div>` : ""}
          <div style="font-size:12.5px;color:var(--ink-soft);"><em>Real-World Logistics:</em> ${u.realWorldNote}</div>
        </div>
      `;
      }).join("");
      this.upgradesList.querySelectorAll("[data-upg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.upg;
          if (this.sim.buyUpgrade(key)) {
            this.renderUpgradesList();
          }
        });
      });
    }
    populateGlossary() {
      this.glossaryList.innerHTML = GLOSSARY_TERMS.map(
        (item) => `
        <div class="glossary-row">
          <div style="font-family:var(--font-display);font-size:17px;color:var(--teal-deep);margin-bottom:3px;">${item.term}</div>
          <div style="font-size:14px;line-height:1.45;">${item.definition}</div>
        </div>
      `
      ).join("");
    }
    openFairModal(summary) {
      this.fairTitle.textContent = summary.milestoneReached ? `${summary.year} Grand Monsoon Fair \u2014 Master Navigator!` : `${summary.year} Monsoon Arrival Fair`;
      this.fairSubtitle.textContent = `Merchants from Kilwa, Mombasa, Aden, and Calicut gather at the coral-stone quays! Logistics Grade: ${summary.grade}`;
      this.fairStats.innerHTML = `
      <div><strong>Voyages Completed</strong><br/>${summary.voyagesCompleted}</div>
      <div><strong>Trade Profit</strong><br/>+${summary.profitEarned} Dinars</div>
      <div><strong>Beacons Relit</strong><br/>${summary.beaconsLitCount}</div>
      <div><strong>Storms Survived</strong><br/>${summary.stormsSurvived}</div>
      <div><strong>Fair Bonus</strong><br/>+${summary.bonusCoins} Dinars</div>
      <div><strong>Reputation Earned</strong><br/>+${summary.bonusRep}</div>
    `;
      this.fairInsight.textContent = summary.insight;
      this.btnFairContinue.textContent = summary.milestoneReached ? "Keep Sailing (Endless)" : `Begin Year ${summary.year + 1}`;
      this.btnFairNewRun.style.display = summary.milestoneReached ? "inline-flex" : "none";
      this.fairModal.classList.add("visible");
    }
    render(snap) {
      const isPlaying = snap.screen === "playing";
      this.titleOverlay.classList.toggle("hidden", isPlaying);
      this.uiRoot.style.display = isPlaying ? "flex" : "none";
      if (!isPlaying) return;
      this.hudCoins.textContent = String(snap.coins);
      this.hudRep.textContent = String(snap.reputation);
      this.hudYear.textContent = String(snap.year);
      const isKusi = snap.season === "kusi";
      this.dialSeason.textContent = isKusi ? "Kusi Monsoon" : "Kaskazi Monsoon";
      this.dialWindDir.textContent = isKusi ? "Blowing NE \u2192 Arabia/India" : "Blowing SW \u2192 Swahili Coast";
      this.dialArrow.setAttribute("transform", isKusi ? "rotate(45 32 32)" : "rotate(225 32 32)");
      const pct = Math.min(100, Math.max(0, snap.seasonTimer / snap.seasonLength * 100));
      this.dialProgress.style.width = `${pct.toFixed(1)}%`;
      this.btnSpeed.textContent = `${snap.speedMultiplier}\xD7 Speed`;
      const dimCount = ["kilwa", "mombasa", "sofala"].filter(
        (p) => snap.beacons[p] < 65
      ).length;
      if (dimCount > 0) {
        this.btnRelightAll.style.display = "inline-flex";
        this.btnRelightAll.textContent = `Relight ${dimCount} Beacon${dimCount > 1 ? "s" : ""} (${dimCount * 15}d)`;
      } else {
        this.btnRelightAll.style.display = "none";
      }
      this.renderFleetBar(snap.dhows);
      if (snap.tutorialStep >= 0 && snap.tutorialStep < TUTORIAL_STEPS.length) {
        const step = TUTORIAL_STEPS[snap.tutorialStep];
        this.tutBanner.classList.add("visible");
        this.tutStepBadge.textContent = `Step ${snap.tutorialStep + 1} of ${TUTORIAL_STEPS.length}`;
        this.tutTitle.textContent = step.title;
        this.tutBody.textContent = step.body;
        this.tutHint.textContent = step.hint;
        this.btnTutNext.textContent = snap.tutorialStep === TUTORIAL_STEPS.length - 1 ? "Finish Guide" : "Next \u2192";
      } else {
        this.tutBanner.classList.remove("visible");
      }
      if (this.selectedDhowId) {
        const d = snap.dhows.find((x) => x.id === this.selectedDhowId);
        if (d && d.status !== "docked") {
          this.renderDispatchDrawer();
        }
      }
    }
    renderFleetBar(dhows) {
      const sig = dhows.map(
        (d) => `${d.id}:${d.status}:${d.portId}:${d.destId}:${Math.round(d.progress * 20)}:${d.id === this.selectedDhowId}`
      ).join("|");
      if (this.fleetBar.dataset.sig === sig) return;
      this.fleetBar.dataset.sig = sig;
      this.fleetBar.innerHTML = dhows.map((d) => {
        const active = d.id === this.selectedDhowId ? "active" : "";
        const alert = d.status === "storm" ? "alert" : "";
        const sub = d.status === "docked" ? `Docked \xB7 ${PORTS[d.portId].name}` : d.status === "storm" ? "SQUALL ALERT!" : `\u2192 ${PORTS[d.destId].name} (${Math.round(d.progress * 100)}%)`;
        return `
          <button class="dhow-chip ${active} ${alert}" data-dhow="${d.id}">
            <div>
              <div class="dhow-chip-title">\u26F5 ${d.name}</div>
              <div class="dhow-chip-sub">${sub}</div>
            </div>
          </button>
        `;
      }).join("");
      this.fleetBar.querySelectorAll("[data-dhow]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.dhow;
          this.handleDhowClick(id);
        });
      });
    }
  };

  // src/main.ts
  var SAVE_KEY = "monsoon_dhow_save_v1";
  var BEST_KEY = "monsoon_dhow_best_wealth";
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const sim = new TradeSim();
    const sound = new SoundManager();
    void sound.preload();
    let activeScene = null;
    let savedRun = null;
    const hud = new HudController({
      sim,
      sound,
      getScene: () => activeScene,
      onRequestContinue: () => {
        if (savedRun) {
          sim.hydrateFromSave(savedRun);
        } else {
          sim.startNewGame();
        }
      },
      onRequestFreshRun: () => {
        void deleteState(SAVE_KEY);
        savedRun = null;
        hud.setHasSave(false);
        sim.startNewGame();
      }
    });
    try {
      const [loadedSave, loadedBest] = await Promise.all([
        loadState(SAVE_KEY, null),
        loadState(BEST_KEY, 350)
      ]);
      if (typeof loadedBest === "number" && Number.isFinite(loadedBest)) {
        sim.bestWealth = Math.max(sim.bestWealth, loadedBest);
      }
      if (loadedSave && typeof loadedSave === "object" && Array.isArray(loadedSave.dhows)) {
        savedRun = loadedSave;
        hud.setHasSave(true);
      }
    } catch {
    }
    registerAutoSave(
      () => {
        if (sim.screen !== "playing") return void 0;
        return {
          [SAVE_KEY]: sim.getSnapshot(),
          [BEST_KEY]: Math.max(sim.bestWealth, sim.coins)
        };
      },
      { intervalMs: 12e3 }
    );
    sim.on("dhowArrived", () => {
      void saveState(BEST_KEY, Math.max(sim.bestWealth, sim.coins));
    });
    sim.on("annualFair", () => {
      void saveState(SAVE_KEY, sim.getSnapshot());
      void saveState(BEST_KEY, Math.max(sim.bestWealth, sim.coins));
    });
    const chartScene = new OceanChartScene();
    chartScene.configure({
      sim,
      onPortSelected: (portId) => hud.handlePortClick(portId),
      onDhowSelected: (dhowId) => hud.handleDhowClick(dhowId),
      onBeaconClicked: (portId) => hud.handleBeaconClick(portId),
      onReady: () => {
        activeScene = chartScene;
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#0d4554",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [chartScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      sim.setPaused(true);
    });
    game.canvas?.addEventListener("webglcontextrestored", () => {
      sim.setPaused(false);
    });
    const syncWindowState = () => {
      const snap = sim.getSnapshot();
      if (!window.game) return;
      window.game.state.screen = snap.screen;
      window.game.state.score = snap.coins;
      window.game.state.lives = snap.dhows.length;
      window.game.state.player = {
        coins: snap.coins,
        reputation: snap.reputation,
        year: snap.year,
        season: snap.season,
        dhows: snap.dhows.length
      };
    };
    window.game = {
      state: {
        screen: sim.screen,
        score: sim.coins,
        lives: sim.dhows.length,
        player: {
          coins: sim.coins,
          reputation: sim.reputation,
          year: sim.year,
          season: sim.season,
          dhows: sim.dhows.length
        }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        syncWindowState();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      start() {
        sound.unlockAndStartBgm();
        sim.startNewGame();
      }
    };
    sim.on("stateChanged", syncWindowState);
    syncWindowState();
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUJFUnd2WC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL1NvdW5kTWFuYWdlci50cyIsICIuLi9zcmMvc2NlbmVzL09jZWFuQ2hhcnRTY2VuZS50cyIsICIuLi9zcmMvZGF0YS93b3JsZERhdGEudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltL1RyYWRlU2ltLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQge1xuICBkZWxldGVTdGF0ZSxcbiAgbG9hZFN0YXRlLFxuICByZWdpc3RlckF1dG9TYXZlLFxuICBzYXZlU3RhdGUsXG59IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi9hdWRpby9Tb3VuZE1hbmFnZXInO1xuaW1wb3J0IHsgT2NlYW5DaGFydFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvT2NlYW5DaGFydFNjZW5lJztcbmltcG9ydCB7IFRyYWRlU2ltIH0gZnJvbSAnLi9zaW0vVHJhZGVTaW0nO1xuaW1wb3J0IHR5cGUgeyBTaW1TbmFwc2hvdCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvSHVkQ29udHJvbGxlcic7XG5cbmNvbnN0IFNBVkVfS0VZID0gJ21vbnNvb25fZGhvd19zYXZlX3YxJztcbmNvbnN0IEJFU1RfS0VZID0gJ21vbnNvb25fZGhvd19iZXN0X3dlYWx0aCc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIGN1cmF0ZWQgb2ZmbGluZSBmb250cyB0byBsb2FkIGJlZm9yZSByZW5kZXJpbmcgY2FudmFzIHRleHRcbiAgdHJ5IHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gQ29udGludWUgZ3JhY2VmdWxseSBpZiBGb250RmFjZVNldCB1bmF2YWlsYWJsZVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFRyYWRlU2ltKCk7XG4gIGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kTWFuYWdlcigpO1xuICB2b2lkIHNvdW5kLnByZWxvYWQoKTtcblxuICBsZXQgYWN0aXZlU2NlbmU6IE9jZWFuQ2hhcnRTY2VuZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2F2ZWRSdW46IFBhcnRpYWw8U2ltU25hcHNob3Q+IHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoe1xuICAgIHNpbSxcbiAgICBzb3VuZCxcbiAgICBnZXRTY2VuZTogKCkgPT4gYWN0aXZlU2NlbmUsXG4gICAgb25SZXF1ZXN0Q29udGludWU6ICgpID0+IHtcbiAgICAgIGlmIChzYXZlZFJ1bikge1xuICAgICAgICBzaW0uaHlkcmF0ZUZyb21TYXZlKHNhdmVkUnVuKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIG9uUmVxdWVzdEZyZXNoUnVuOiAoKSA9PiB7XG4gICAgICB2b2lkIGRlbGV0ZVN0YXRlKFNBVkVfS0VZKTtcbiAgICAgIHNhdmVkUnVuID0gbnVsbDtcbiAgICAgIGh1ZC5zZXRIYXNTYXZlKGZhbHNlKTtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9LFxuICB9KTtcblxuICAvLyBMb2FkIHBlcnNpc3RlZCBzdGF0ZSB2aWEgUGlsbG93Zm9ydCBwbGF0Zm9ybSBzdG9yYWdlXG4gIHRyeSB7XG4gICAgY29uc3QgW2xvYWRlZFNhdmUsIGxvYWRlZEJlc3RdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAgbG9hZFN0YXRlPFBhcnRpYWw8U2ltU25hcHNob3Q+IHwgbnVsbD4oU0FWRV9LRVksIG51bGwpLFxuICAgICAgbG9hZFN0YXRlPG51bWJlcj4oQkVTVF9LRVksIDM1MCksXG4gICAgXSk7XG4gICAgaWYgKHR5cGVvZiBsb2FkZWRCZXN0ID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkQmVzdCkpIHtcbiAgICAgIHNpbS5iZXN0V2VhbHRoID0gTWF0aC5tYXgoc2ltLmJlc3RXZWFsdGgsIGxvYWRlZEJlc3QpO1xuICAgIH1cbiAgICBpZiAobG9hZGVkU2F2ZSAmJiB0eXBlb2YgbG9hZGVkU2F2ZSA9PT0gJ29iamVjdCcgJiYgQXJyYXkuaXNBcnJheShsb2FkZWRTYXZlLmRob3dzKSkge1xuICAgICAgc2F2ZWRSdW4gPSBsb2FkZWRTYXZlO1xuICAgICAgaHVkLnNldEhhc1NhdmUodHJ1ZSk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBGYWxsYmFjayBjbGVhbmx5IHdpdGggZnJlc2ggc3RhdGVcbiAgfVxuXG4gIC8vIEF1dG8tc2F2ZSBvbiB0YWIgY2xvc2UgJiBwZXJpb2RpY2FsbHkgZHVyaW5nIGFjdGl2ZSBwbGF5XG4gIHJlZ2lzdGVyQXV0b1NhdmUoXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKHNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIFtTQVZFX0tFWV06IHNpbS5nZXRTbmFwc2hvdCgpLFxuICAgICAgICBbQkVTVF9LRVldOiBNYXRoLm1heChzaW0uYmVzdFdlYWx0aCwgc2ltLmNvaW5zKSxcbiAgICAgIH07XG4gICAgfSxcbiAgICB7IGludGVydmFsTXM6IDEyMDAwIH1cbiAgKTtcblxuICAvLyBTYXZlIGRpc2NyZXRlIG1pbGVzdG9uZXMgKHZveWFnZSBhcnJpdmFsLCBhbm51YWwgZmFpcilcbiAgc2ltLm9uKCdkaG93QXJyaXZlZCcsICgpID0+IHtcbiAgICB2b2lkIHNhdmVTdGF0ZShCRVNUX0tFWSwgTWF0aC5tYXgoc2ltLmJlc3RXZWFsdGgsIHNpbS5jb2lucykpO1xuICB9KTtcbiAgc2ltLm9uKCdhbm51YWxGYWlyJywgKCkgPT4ge1xuICAgIHZvaWQgc2F2ZVN0YXRlKFNBVkVfS0VZLCBzaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgdm9pZCBzYXZlU3RhdGUoQkVTVF9LRVksIE1hdGgubWF4KHNpbS5iZXN0V2VhbHRoLCBzaW0uY29pbnMpKTtcbiAgfSk7XG5cbiAgLy8gQ3JlYXRlIFBoYXNlciA0IFNjZW5lICYgR2FtZVxuICBjb25zdCBjaGFydFNjZW5lID0gbmV3IE9jZWFuQ2hhcnRTY2VuZSgpO1xuICBjaGFydFNjZW5lLmNvbmZpZ3VyZSh7XG4gICAgc2ltLFxuICAgIG9uUG9ydFNlbGVjdGVkOiAocG9ydElkKSA9PiBodWQuaGFuZGxlUG9ydENsaWNrKHBvcnRJZCksXG4gICAgb25EaG93U2VsZWN0ZWQ6IChkaG93SWQpID0+IGh1ZC5oYW5kbGVEaG93Q2xpY2soZGhvd0lkKSxcbiAgICBvbkJlYWNvbkNsaWNrZWQ6IChwb3J0SWQpID0+IGh1ZC5oYW5kbGVCZWFjb25DbGljayhwb3J0SWQpLFxuICAgIG9uUmVhZHk6ICgpID0+IHtcbiAgICAgIGFjdGl2ZVNjZW5lID0gY2hhcnRTY2VuZTtcbiAgICB9LFxuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzBkNDU1NCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtjaGFydFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gV2ViR0wgY29udGV4dCBsb3NzIHNhZmVndWFyZFxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gIH0pO1xuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0cmVzdG9yZWQnLCAoKSA9PiB7XG4gICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBkZWJ1Z2dpbmdcbiAgY29uc3Qgc3luY1dpbmRvd1N0YXRlID0gKCkgPT4ge1xuICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NyZWVuID0gc25hcC5zY3JlZW47XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NvcmUgPSBzbmFwLmNvaW5zO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmxpdmVzID0gc25hcC5kaG93cy5sZW5ndGg7XG4gICAgd2luZG93LmdhbWUuc3RhdGUucGxheWVyID0ge1xuICAgICAgY29pbnM6IHNuYXAuY29pbnMsXG4gICAgICByZXB1dGF0aW9uOiBzbmFwLnJlcHV0YXRpb24sXG4gICAgICB5ZWFyOiBzbmFwLnllYXIsXG4gICAgICBzZWFzb246IHNuYXAuc2Vhc29uLFxuICAgICAgZGhvd3M6IHNuYXAuZGhvd3MubGVuZ3RoLFxuICAgIH07XG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgc3RhdGU6IHtcbiAgICAgIHNjcmVlbjogc2ltLnNjcmVlbixcbiAgICAgIHNjb3JlOiBzaW0uY29pbnMsXG4gICAgICBsaXZlczogc2ltLmRob3dzLmxlbmd0aCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBjb2luczogc2ltLmNvaW5zLFxuICAgICAgICByZXB1dGF0aW9uOiBzaW0ucmVwdXRhdGlvbixcbiAgICAgICAgeWVhcjogc2ltLnllYXIsXG4gICAgICAgIHNlYXNvbjogc2ltLnNlYXNvbixcbiAgICAgICAgZGhvd3M6IHNpbS5kaG93cy5sZW5ndGgsXG4gICAgICB9LFxuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMSkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgICAgc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0KCkge1xuICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9LFxuICB9O1xuXG4gIHNpbS5vbignc3RhdGVDaGFuZ2VkJywgc3luY1dpbmRvd1N0YXRlKTtcbiAgc3luY1dpbmRvd1N0YXRlKCk7XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgQVVESU9fVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX21vbnNvb24ubXAzJyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gIGRlcGFydDogJ2Fzc2V0cy9hdWRpby9zZnhfZGVwYXJ0LndhdicsXG4gIGFycml2ZTogJ2Fzc2V0cy9hdWRpby9zZnhfYXJyaXZlLndhdicsXG4gIHdpbmRfc2hpZnQ6ICdhc3NldHMvYXVkaW8vc2Z4X3dpbmRfc2hpZnQud2F2JyxcbiAgc3Rvcm06ICdhc3NldHMvYXVkaW8vc2Z4X3N0b3JtLndhdicsXG4gIGJlYWNvbjogJ2Fzc2V0cy9hdWRpby9zZnhfYmVhY29uLndhdicsXG4gIHVwZ3JhZGU6ICdhc3NldHMvYXVkaW8vc2Z4X3VwZ3JhZGUud2F2JyxcbiAgZmFpcjogJ2Fzc2V0cy9hdWRpby9zZnhfZmFpci53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIFNvdW5kTWFuYWdlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC43LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdtb25zb29uX2Rob3dfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoQVVESU9fVFJBQ0tTKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNhZmUgZmFsbGJhY2sgaWYgYnJvd3NlciBibG9ja3MgZWFybHkgZGVjb2RlXG4gICAgfVxuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlTZngoa2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIUFVRElPX1RSQUNLU1trZXldKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFBPUlRTLCBQT1JUX0xJU1QsIGdldFJvdXRlQ29udHJvbFBvaW50IH0gZnJvbSAnLi4vZGF0YS93b3JsZERhdGEnO1xuaW1wb3J0IHR5cGUgeyBUcmFkZVNpbSB9IGZyb20gJy4uL3NpbS9UcmFkZVNpbSc7XG5pbXBvcnQgdHlwZSB7IFBvcnRJZCwgV2luZEFsaWdubWVudCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFdpbmRTdHJlYWsge1xuICBueDogbnVtYmVyO1xuICBueTogbnVtYmVyO1xuICBsZW46IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFBvcnRWaXN1YWwge1xuICBwb3J0SWQ6IFBvcnRJZDtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhYmVsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbGFiZWxUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgZG9ja2VkQmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgQmVhY29uVmlzdWFsIHtcbiAgcG9ydElkOiBQb3J0SWQ7XG4gIGdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBmdWVsQmFyQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGZ1ZWxCYXJGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xufVxuXG5pbnRlcmZhY2UgRGhvd1Zpc3VhbCB7XG4gIGlkOiBzdHJpbmc7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBhbGVydFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuZXhwb3J0IGNsYXNzIE9jZWFuQ2hhcnRTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogVHJhZGVTaW07XG4gIHByaXZhdGUgb25Qb3J0U2VsZWN0ZWQ/OiAocG9ydElkOiBQb3J0SWQpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25EaG93U2VsZWN0ZWQ/OiAoZGhvd0lkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25CZWFjb25DbGlja2VkPzogKHBvcnRJZDogUG9ydElkKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgY2hhcnRCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb3V0ZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3aW5kR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdha2VHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBwb3J0VmlzdWFsczogTWFwPFBvcnRJZCwgUG9ydFZpc3VhbD4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgYmVhY29uVmlzdWFsczogTWFwPFBvcnRJZCwgQmVhY29uVmlzdWFsPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBkaG93VmlzdWFsczogTWFwPHN0cmluZywgRGhvd1Zpc3VhbD4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgc3Rvcm1TcHJpdGVzOiBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+ID0gbmV3IE1hcCgpO1xuXG4gIHByaXZhdGUgd2luZFN0cmVha3M6IFdpbmRTdHJlYWtbXSA9IFtdO1xuICBwcml2YXRlIHByZXZpZXdSb3V0ZToge1xuICAgIG9yaWdpbklkOiBQb3J0SWQ7XG4gICAgZGVzdElkOiBQb3J0SWQ7XG4gICAgYWxpZ25tZW50OiBXaW5kQWxpZ25tZW50O1xuICB9IHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gQ29tcHV0ZWQgY2hhcnQgcHJvamVjdGlvbiByZWN0YW5nbGUgaW4gc2NyZWVuIHBpeGVsc1xuICBwcml2YXRlIGNoYXJ0TGVmdCA9IDA7XG4gIHByaXZhdGUgY2hhcnRUb3AgPSAwO1xuICBwcml2YXRlIGNoYXJ0VyA9IDEyODA7XG4gIHByaXZhdGUgY2hhcnRIID0gNzIwO1xuICBwcml2YXRlIHVpU2NhbGUgPSAxO1xuICBwcml2YXRlIGVsYXBzZWRUaW1lID0gMDtcbiAgcHJpdmF0ZSByZWFkeUNhbGxiYWNrPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ09jZWFuQ2hhcnRTY2VuZScgfSk7XG4gIH1cblxuICBjb25maWd1cmUob3B0czoge1xuICAgIHNpbTogVHJhZGVTaW07XG4gICAgb25Qb3J0U2VsZWN0ZWQ6IChwb3J0SWQ6IFBvcnRJZCkgPT4gdm9pZDtcbiAgICBvbkRob3dTZWxlY3RlZDogKGRob3dJZDogc3RyaW5nKSA9PiB2b2lkO1xuICAgIG9uQmVhY29uQ2xpY2tlZDogKHBvcnRJZDogUG9ydElkKSA9PiB2b2lkO1xuICAgIG9uUmVhZHk/OiAoKSA9PiB2b2lkO1xuICB9KTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBvcHRzLnNpbTtcbiAgICB0aGlzLm9uUG9ydFNlbGVjdGVkID0gb3B0cy5vblBvcnRTZWxlY3RlZDtcbiAgICB0aGlzLm9uRGhvd1NlbGVjdGVkID0gb3B0cy5vbkRob3dTZWxlY3RlZDtcbiAgICB0aGlzLm9uQmVhY29uQ2xpY2tlZCA9IG9wdHMub25CZWFjb25DbGlja2VkO1xuICAgIHRoaXMucmVhZHlDYWxsYmFjayA9IG9wdHMub25SZWFkeTtcbiAgfVxuXG4gIHNldFByZXZpZXdSb3V0ZShcbiAgICByb3V0ZTogeyBvcmlnaW5JZDogUG9ydElkOyBkZXN0SWQ6IFBvcnRJZDsgYWxpZ25tZW50OiBXaW5kQWxpZ25tZW50IH0gfCBudWxsXG4gICk6IHZvaWQge1xuICAgIHRoaXMucHJldmlld1JvdXRlID0gcm91dGU7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2hhcnRfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL2luZGlhbl9vY2Vhbl9jaGFydC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Rob3dfc2hpcCcsICdhc3NldHMvc3ByaXRlcy9kaG93X3NoaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwb3J0X3N3YWhpbGknLCAnYXNzZXRzL3Nwcml0ZXMvcG9ydF9zd2FoaWxpLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG9ydF9mb3JlaWduJywgJ2Fzc2V0cy9zcHJpdGVzL3BvcnRfZm9yZWlnbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvcmFsX2JlYWNvbicsICdhc3NldHMvc3ByaXRlcy9jb3JhbF9iZWFjb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdG9ybV9jeWNsb25lJywgJ2Fzc2V0cy9zcHJpdGVzL3N0b3JtX2N5Y2xvbmUucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5wb3J0VmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuYmVhY29uVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuZGhvd1Zpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLnN0b3JtU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMud2luZFN0cmVha3MgPSBbXTtcbiAgICB0aGlzLmVsYXBzZWRUaW1lID0gMDtcblxuICAgIC8vIDEuIEJhY2tncm91bmQgSW5kaWFuIE9jZWFuIENoYXJ0XG4gICAgdGhpcy5jaGFydEJnID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NoYXJ0X2JnJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gQW5pbWF0ZWQgV2luZCAmIFJvdXRlIEdyYXBoaWNzXG4gICAgdGhpcy53aW5kR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnJvdXRlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcbiAgICB0aGlzLndha2VHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuXG4gICAgLy8gU2VlZCB3aW5kIHN0cmVha3MgYWNyb3NzIHRoZSBJbmRpYW4gT2NlYW4gcmVnaW9uXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzNDsgaSsrKSB7XG4gICAgICB0aGlzLndpbmRTdHJlYWtzLnB1c2goe1xuICAgICAgICBueDogMC4yOCArIE1hdGgucmFuZG9tKCkgKiAwLjYyLFxuICAgICAgICBueTogMC4xNCArIE1hdGgucmFuZG9tKCkgKiAwLjc2LFxuICAgICAgICBsZW46IDAuMDMgKyBNYXRoLnJhbmRvbSgpICogMC4wMzUsXG4gICAgICAgIHNwZWVkOiAwLjA0NSArIE1hdGgucmFuZG9tKCkgKiAwLjAzNSxcbiAgICAgICAgYWxwaGE6IDAuMjIgKyBNYXRoLnJhbmRvbSgpICogMC4yNSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDMuIENyZWF0ZSBQb3J0cyAmIENvcmFsLVN0b25lIEhhcmJvciBCZWFjb25zXG4gICAgZm9yIChjb25zdCBwaWQgb2YgUE9SVF9MSVNUKSB7XG4gICAgICBjb25zdCBkZWYgPSBQT1JUU1twaWRdO1xuICAgICAgY29uc3QgdGV4S2V5ID0gZGVmLnJlZ2lvbiA9PT0gJ3N3YWhpbGknID8gJ3BvcnRfc3dhaGlsaScgOiAncG9ydF9mb3JlaWduJztcblxuICAgICAgY29uc3QgcmluZyA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoMCwgMCwgMzIsIGRlZi5yZWdpb24gPT09ICdzd2FoaWxpJyA/IDB4ZDk2YjRjIDogMHgyYmE4YTgsIDAuMjIpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgyLjUsIGRlZi5yZWdpb24gPT09ICdzd2FoaWxpJyA/IDB4ZmZkMjdhIDogMHg4ZWYyZWUsIDAuOSlcbiAgICAgICAgLnNldERlcHRoKDQpO1xuXG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoMCwgMCwgdGV4S2V5KVxuICAgICAgICAuc2V0RGVwdGgoNilcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5vblBvcnRTZWxlY3RlZD8uKHBpZCk7XG4gICAgICB9KTtcbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIHJpbmcuc2V0RmlsbFN0eWxlKDB4ZmZkMjdhLCAwLjM2KTtcbiAgICAgIH0pO1xuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgICByaW5nLnNldEZpbGxTdHlsZShkZWYucmVnaW9uID09PSAnc3dhaGlsaScgPyAweGQ5NmI0YyA6IDB4MmJhOGE4LCAwLjIyKTtcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg5KTtcbiAgICAgIGNvbnN0IGxhYmVsVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIGRlZi5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsQ2hhcnQsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjdlNicsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMCk7XG5cbiAgICAgIGNvbnN0IGRvY2tlZEJhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhVUksIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgY29sb3I6ICcjMjYxYjEyJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZmZkOTdkJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldERlcHRoKDExKVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIHRoaXMucG9ydFZpc3VhbHMuc2V0KHBpZCwge1xuICAgICAgICBwb3J0SWQ6IHBpZCxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICByaW5nLFxuICAgICAgICBsYWJlbEJnLFxuICAgICAgICBsYWJlbFRleHQsXG4gICAgICAgIGRvY2tlZEJhZGdlLFxuICAgICAgfSk7XG5cbiAgICAgIC8vIFN3YWhpbGkgQ29hc3QgQ29yYWwtU3RvbmUgQmVhY29uc1xuICAgICAgaWYgKGRlZi5oYXNCZWFjb24pIHtcbiAgICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkXG4gICAgICAgICAgLmNpcmNsZSgwLCAwLCAzNCwgMHhmZmM2NWMsIDAuMjgpXG4gICAgICAgICAgLnNldERlcHRoKDQpO1xuICAgICAgICBjb25zdCBiZWFjb25TcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgICAgIC5pbWFnZSgwLCAwLCAnY29yYWxfYmVhY29uJylcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC43OClcbiAgICAgICAgICAuc2V0RGVwdGgoOClcbiAgICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICAgIGJlYWNvblNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5vbkJlYWNvbkNsaWNrZWQ/LihwaWQpO1xuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBmdWVsQmFyQmcgPSB0aGlzLmFkZFxuICAgICAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMzIsIDUsIDB4MWExNDEwLCAwLjg1KVxuICAgICAgICAgIC5zZXREZXB0aCgxMCk7XG4gICAgICAgIGNvbnN0IGZ1ZWxCYXJGaWxsID0gdGhpcy5hZGRcbiAgICAgICAgICAucmVjdGFuZ2xlKDAsIDAsIDMwLCAzLCAweGZmYzg1NywgMSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMTEpO1xuXG4gICAgICAgIHRoaXMuYmVhY29uVmlzdWFscy5zZXQocGlkLCB7XG4gICAgICAgICAgcG9ydElkOiBwaWQsXG4gICAgICAgICAgZ2xvdyxcbiAgICAgICAgICBzcHJpdGU6IGJlYWNvblNwcml0ZSxcbiAgICAgICAgICBmdWVsQmFyQmcsXG4gICAgICAgICAgZnVlbEJhckZpbGwsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIExpc3RlbiBmb3IgZGhvdyBhcnJpdmFscyB0byBzcGF3biBmbG9hdGluZyBwcm9maXQgcG9wdXBzXG4gICAgY29uc3QgaGFuZGxlQXJyaXZlZCA9IChpbmZvOiB7XG4gICAgICBwb3J0SWQ6IFBvcnRJZDtcbiAgICAgIHJldmVudWU6IG51bWJlcjtcbiAgICAgIHByb2ZpdDogbnVtYmVyO1xuICAgIH0pID0+IHtcbiAgICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy50b1NjcmVlbihQT1JUU1tpbmZvLnBvcnRJZF0ubngsIFBPUlRTW2luZm8ucG9ydElkXS5ueSk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFxuICAgICAgICB4LFxuICAgICAgICB5IC0gMjYsXG4gICAgICAgIGArJHtpbmZvLnJldmVudWV9IERpbmFyc2AsXG4gICAgICAgIGluZm8ucHJvZml0ID49IDAgPyAnI2ZmZTE4NCcgOiAnI2ZmYjRhMidcbiAgICAgICk7XG4gICAgfTtcbiAgICB0aGlzLnNpbS5vbignZGhvd0Fycml2ZWQnLCBoYW5kbGVBcnJpdmVkKTtcblxuICAgIC8vIEluaXRpYWwgbGF5b3V0ICsgcmVzaXplIGxpc3RlbmVyXG4gICAgdGhpcy5sYXlvdXRBbGwodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIGNvbnN0IG9uUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dEFsbChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICAgIHRoaXMuc2ltLm9mZignZGhvd0Fycml2ZWQnLCBoYW5kbGVBcnJpdmVkKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVhZHlDYWxsYmFjaz8uKCk7XG4gIH1cblxuICBwcml2YXRlIHRvU2NyZWVuKG54OiBudW1iZXIsIG55OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLmNoYXJ0TGVmdCArIG54ICogdGhpcy5jaGFydFcsXG4gICAgICB5OiB0aGlzLmNoYXJ0VG9wICsgbnkgKiB0aGlzLmNoYXJ0SCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRBbGwodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHRleEFzcGVjdCA9IDIuMDsgLy8gMjA0OHgxMDI0XG4gICAgY29uc3Qgc2FmZVRvcCA9IHZpZXdXIDwgNzYwID8gOTYgOiA4MjtcbiAgICBjb25zdCBzYWZlQm90dG9tID0gdmlld1cgPCA3NjAgPyA3MCA6IDY4O1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDI0MCwgdmlld0ggLSBzYWZlVG9wIC0gc2FmZUJvdHRvbSk7XG5cbiAgICAvLyBLZWVwIGFjdGl2ZSBwb3J0IHNwYW4gbng6WzAuMjIuLjAuOTNdLCBueTpbMC4wNy4uMC45M10gY29tZm9ydGFibHkgaW5zaWRlIHZpZXdwb3J0XG4gICAgY29uc3Qgc3BhblggPSAwLjc0O1xuICAgIGNvbnN0IHNwYW5ZID0gMC44ODtcbiAgICBjb25zdCBzY2FsZUJ5VyA9IHZpZXdXIC8gKHNwYW5YICogMjA0OCk7XG4gICAgY29uc3Qgc2NhbGVCeUggPSBhdmFpbEggLyAoc3BhblkgKiAxMDI0KTtcbiAgICBjb25zdCBjb3ZlclNjYWxlID0gTWF0aC5tYXgodmlld1cgLyAyMDQ4LCB2aWV3SCAvIDEwMjQpO1xuXG4gICAgLy8gT24gbGFuZHNjYXBlLCBmaWxsIHZpZXdwb3J0IGVkZ2UtdG8tZWRnZSBjbGVhbmx5O1xuICAgIC8vIG9uIHBvcnRyYWl0IHBob25lcywgZml0IHRoZSBhY3RpdmUgdHJhZGUgYmFzaW4gaG9yaXpvbnRhbGx5IHNvIGV2ZXJ5IHBvcnQgaXMgdGFwcGFibGUuXG4gICAgbGV0IHNjYWxlOiBudW1iZXI7XG4gICAgaWYgKHZpZXdXID49IHZpZXdIICogMS4xNSkge1xuICAgICAgc2NhbGUgPSBjb3ZlclNjYWxlO1xuICAgIH0gZWxzZSB7XG4gICAgICBzY2FsZSA9IE1hdGgubWF4KHZpZXdIIC8gMTAyNCwgTWF0aC5taW4oc2NhbGVCeVcsIHNjYWxlQnlIKSk7XG4gICAgICAvLyBLZWVwIHBvcnRyYWl0IGhvcml6b250YWwgcG9ydCBzcGFuIHZpc2libGVcbiAgICAgIGlmIChzcGFuWCAqIDIwNDggKiBzY2FsZSA+IHZpZXdXICogMS4wNSkge1xuICAgICAgICBzY2FsZSA9IHZpZXdXIC8gKHNwYW5YICogMjA0OCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5jaGFydFcgPSAyMDQ4ICogc2NhbGU7XG4gICAgdGhpcy5jaGFydEggPSAxMDI0ICogc2NhbGU7XG5cbiAgICAvLyBDZW50ZXIgdGhlIGFjdGl2ZSBvY2VhbiBiYXNpbiAobng9MC41Nywgbnk9MC41MCkgaW4gdGhlIHNhZmUgdmlld3BvcnQgY2VudGVyXG4gICAgY29uc3Qgc2FmZUNlbnRlclggPSB2aWV3VyAqIDAuNTtcbiAgICBjb25zdCBzYWZlQ2VudGVyWSA9IHNhZmVUb3AgKyBhdmFpbEggKiAwLjU7XG4gICAgdGhpcy5jaGFydExlZnQgPSBzYWZlQ2VudGVyWCAtIDAuNTcgKiB0aGlzLmNoYXJ0VztcbiAgICB0aGlzLmNoYXJ0VG9wID0gc2FmZUNlbnRlclkgLSAwLjUwICogdGhpcy5jaGFydEg7XG5cbiAgICAvLyBDbGFtcCBzbyBubyBlbXB0eSBibGFjayBiYXJzIGFwcGVhciB3aGVuIGNoYXJ0IGlzIGxhcmdlciB0aGFuIHZpZXdwb3J0XG4gICAgaWYgKHRoaXMuY2hhcnRXID49IHZpZXdXKSB7XG4gICAgICB0aGlzLmNoYXJ0TGVmdCA9IE1hdGgubWluKDAsIE1hdGgubWF4KHZpZXdXIC0gdGhpcy5jaGFydFcsIHRoaXMuY2hhcnRMZWZ0KSk7XG4gICAgfVxuICAgIGlmICh0aGlzLmNoYXJ0SCA+PSB2aWV3SCkge1xuICAgICAgdGhpcy5jaGFydFRvcCA9IE1hdGgubWluKDAsIE1hdGgubWF4KHZpZXdIIC0gdGhpcy5jaGFydEgsIHRoaXMuY2hhcnRUb3ApKTtcbiAgICB9XG5cbiAgICB0aGlzLnVpU2NhbGUgPSBNYXRoLm1heCgwLjYyLCBNYXRoLm1pbigxLjE1LCBNYXRoLm1pbih2aWV3Vywgdmlld0gpIC8gNzIwKSk7XG5cbiAgICB0aGlzLmNoYXJ0Qmcuc2V0UG9zaXRpb24odGhpcy5jaGFydExlZnQsIHRoaXMuY2hhcnRUb3ApO1xuICAgIHRoaXMuY2hhcnRCZy5zZXREaXNwbGF5U2l6ZSh0aGlzLmNoYXJ0VywgdGhpcy5jaGFydEgpO1xuXG4gICAgLy8gUmVwb3NpdGlvbiBwb3J0cyAmIGJlYWNvbnNcbiAgICBmb3IgKGNvbnN0IHBpZCBvZiBQT1JUX0xJU1QpIHtcbiAgICAgIGNvbnN0IGRlZiA9IFBPUlRTW3BpZF07XG4gICAgICBjb25zdCBwdiA9IHRoaXMucG9ydFZpc3VhbHMuZ2V0KHBpZCk7XG4gICAgICBpZiAoIXB2KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy50b1NjcmVlbihkZWYubngsIGRlZi5ueSk7XG4gICAgICBjb25zdCBwb3J0UHggPSBNYXRoLnJvdW5kKDU0ICogdGhpcy51aVNjYWxlKTtcblxuICAgICAgcHYucmluZy5zZXRQb3NpdGlvbih4LCB5KS5zZXRSYWRpdXMocG9ydFB4ICogMC41Nik7XG4gICAgICBwdi5zcHJpdGUuc2V0UG9zaXRpb24oeCwgeSkuc2V0RGlzcGxheVNpemUocG9ydFB4LCBwb3J0UHgpO1xuXG4gICAgICBjb25zdCBsYWJlbFkgPSB5ICsgcG9ydFB4ICogMC41NCArIDEwO1xuICAgICAgcHYubGFiZWxUZXh0LnNldEZvbnRTaXplKGAke01hdGgubWF4KDEyLCBNYXRoLnJvdW5kKDE0ICogdGhpcy51aVNjYWxlKSl9cHhgKTtcbiAgICAgIHB2LmxhYmVsVGV4dC5zZXRQb3NpdGlvbih4LCBsYWJlbFkpO1xuXG4gICAgICBjb25zdCBsdyA9IHB2LmxhYmVsVGV4dC53aWR0aCArIDE0O1xuICAgICAgY29uc3QgbGggPSBwdi5sYWJlbFRleHQuaGVpZ2h0ICsgNjtcbiAgICAgIHB2LmxhYmVsQmcuY2xlYXIoKTtcbiAgICAgIHB2LmxhYmVsQmcuZmlsbFN0eWxlKDB4MGIzYjQ5LCAwLjg4KTtcbiAgICAgIHB2LmxhYmVsQmcubGluZVN0eWxlKDEuNSwgZGVmLnJlZ2lvbiA9PT0gJ3N3YWhpbGknID8gMHhlNmE5NGUgOiAweDVjZDZkNiwgMC45NSk7XG4gICAgICBwdi5sYWJlbEJnLmZpbGxSb3VuZGVkUmVjdCh4IC0gbHcgLyAyLCBsYWJlbFkgLSBsaCAvIDIsIGx3LCBsaCwgNyk7XG4gICAgICBwdi5sYWJlbEJnLnN0cm9rZVJvdW5kZWRSZWN0KHggLSBsdyAvIDIsIGxhYmVsWSAtIGxoIC8gMiwgbHcsIGxoLCA3KTtcblxuICAgICAgcHYuZG9ja2VkQmFkZ2Uuc2V0UG9zaXRpb24oeCwgeSAtIHBvcnRQeCAqIDAuNTgpO1xuXG4gICAgICBjb25zdCBidiA9IHRoaXMuYmVhY29uVmlzdWFscy5nZXQocGlkKTtcbiAgICAgIGlmIChidikge1xuICAgICAgICBjb25zdCBieCA9IHggLSBwb3J0UHggKiAwLjY4O1xuICAgICAgICBjb25zdCBieSA9IHkgKyBwb3J0UHggKiAwLjA2O1xuICAgICAgICBjb25zdCBiaCA9IE1hdGgucm91bmQoNDYgKiB0aGlzLnVpU2NhbGUpO1xuICAgICAgICBjb25zdCBidyA9IE1hdGgucm91bmQoYmggKiAwLjUpO1xuICAgICAgICBidi5nbG93LnNldFBvc2l0aW9uKGJ4LCBieSAtIGJoICogMC40NSk7XG4gICAgICAgIGJ2LnNwcml0ZS5zZXRQb3NpdGlvbihieCwgYnkpLnNldERpc3BsYXlTaXplKGJ3LCBiaCk7XG4gICAgICAgIGJ2LmZ1ZWxCYXJCZy5zZXRQb3NpdGlvbihieCwgYnkgKyA3KS5zZXRTaXplKDMwICogdGhpcy51aVNjYWxlLCA1KTtcbiAgICAgICAgYnYuZnVlbEJhckZpbGwuc2V0UG9zaXRpb24oYnggLSAxNCAqIHRoaXMudWlTY2FsZSwgYnkgKyA3KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtc2c6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBtc2csIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsQ2hhcnQsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMwYjJiMzYnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHkgLSA0MixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDE1MDAsXG4gICAgICBlYXNlOiAnQ3ViaWMuT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuZWxhcHNlZFRpbWUgKz0gZHQ7XG5cbiAgICAvLyBTdGVwIHNpbXVsYXRpb24gd2hlbiBwbGF5aW5nXG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG5cbiAgICB0aGlzLnJlbmRlcldpbmRTdHJlYWtzKGR0KTtcbiAgICB0aGlzLnJlbmRlclRyYWRlUm91dGVzKCk7XG4gICAgdGhpcy5zeW5jQmVhY29ucygpO1xuICAgIHRoaXMuc3luY1BvcnRzKCk7XG4gICAgdGhpcy5zeW5jU3Rvcm1zKGR0KTtcbiAgICB0aGlzLnN5bmNEaG93cygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJXaW5kU3RyZWFrcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy53aW5kR2Z4LmNsZWFyKCk7XG4gICAgY29uc3QgeyB3eCwgd3kgfSA9IHRoaXMuc2ltLmdldFdpbmRWZWN0b3IoKTtcbiAgICBjb25zdCBjb2xvciA9IHRoaXMuc2ltLnNlYXNvbiA9PT0gJ2t1c2knID8gMHhkOWZmZjggOiAweGZmZGY5ZTtcblxuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLndpbmRTdHJlYWtzKSB7XG4gICAgICBzLm54ICs9IHd4ICogcy5zcGVlZCAqIGR0O1xuICAgICAgcy5ueSArPSB3eSAqIHMuc3BlZWQgKiBkdDtcblxuICAgICAgaWYgKHMubnggPiAwLjkyKSBzLm54ID0gMC4yODtcbiAgICAgIGlmIChzLm54IDwgMC4yNikgcy5ueCA9IDAuOTA7XG4gICAgICBpZiAocy5ueSA+IDAuOTApIHMubnkgPSAwLjE0O1xuICAgICAgaWYgKHMubnkgPCAwLjEyKSBzLm55ID0gMC44ODtcblxuICAgICAgY29uc3QgcDEgPSB0aGlzLnRvU2NyZWVuKHMubngsIHMubnkpO1xuICAgICAgY29uc3QgcDIgPSB0aGlzLnRvU2NyZWVuKHMubnggKyB3eCAqIHMubGVuLCBzLm55ICsgd3kgKiBzLmxlbik7XG5cbiAgICAgIHRoaXMud2luZEdmeC5saW5lU3R5bGUoMiwgY29sb3IsIHMuYWxwaGEpO1xuICAgICAgdGhpcy53aW5kR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy53aW5kR2Z4Lm1vdmVUbyhwMS54LCBwMS55KTtcbiAgICAgIHRoaXMud2luZEdmeC5saW5lVG8ocDIueCwgcDIueSk7XG4gICAgICB0aGlzLndpbmRHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBUaW55IGFycm93aGVhZCBzaG93aW5nIHdpbmQgZGlyZWN0aW9uXG4gICAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHAyLnkgLSBwMS55LCBwMi54IC0gcDEueCk7XG4gICAgICBjb25zdCBoZWFkID0gNSAqIHRoaXMudWlTY2FsZTtcbiAgICAgIHRoaXMud2luZEdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMud2luZEdmeC5tb3ZlVG8ocDIueCwgcDIueSk7XG4gICAgICB0aGlzLndpbmRHZngubGluZVRvKFxuICAgICAgICBwMi54IC0gTWF0aC5jb3MoYW5nIC0gMC41KSAqIGhlYWQsXG4gICAgICAgIHAyLnkgLSBNYXRoLnNpbihhbmcgLSAwLjUpICogaGVhZFxuICAgICAgKTtcbiAgICAgIHRoaXMud2luZEdmeC5tb3ZlVG8ocDIueCwgcDIueSk7XG4gICAgICB0aGlzLndpbmRHZngubGluZVRvKFxuICAgICAgICBwMi54IC0gTWF0aC5jb3MoYW5nICsgMC41KSAqIGhlYWQsXG4gICAgICAgIHAyLnkgLSBNYXRoLnNpbihhbmcgKyAwLjUpICogaGVhZFxuICAgICAgKTtcbiAgICAgIHRoaXMud2luZEdmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RGFzaGVkUXVhZHJhdGljKFxuICAgIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIGE6IFBvcnRJZCxcbiAgICBiOiBQb3J0SWQsXG4gICAgY29sb3I6IG51bWJlcixcbiAgICB3aWR0aDogbnVtYmVyLFxuICAgIGFscGhhOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgcGEgPSBQT1JUU1thXTtcbiAgICBjb25zdCBwYiA9IFBPUlRTW2JdO1xuICAgIGNvbnN0IGN0cmwgPSBnZXRSb3V0ZUNvbnRyb2xQb2ludChhLCBiKTtcbiAgICBjb25zdCBzdGVwcyA9IDI4O1xuICAgIGdmeC5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpICs9IDIpIHtcbiAgICAgIGNvbnN0IHQwID0gaSAvIHN0ZXBzO1xuICAgICAgY29uc3QgdDEgPSBNYXRoLm1pbigxLCAoaSArIDEuMTUpIC8gc3RlcHMpO1xuICAgICAgY29uc3QgcDAgPSB0aGlzLmV2YWxRdWFkKHBhLm54LCBwYS5ueSwgY3RybC5jeCwgY3RybC5jeSwgcGIubngsIHBiLm55LCB0MCk7XG4gICAgICBjb25zdCBwMSA9IHRoaXMuZXZhbFF1YWQocGEubngsIHBhLm55LCBjdHJsLmN4LCBjdHJsLmN5LCBwYi5ueCwgcGIubnksIHQxKTtcbiAgICAgIGdmeC5iZWdpblBhdGgoKTtcbiAgICAgIGdmeC5tb3ZlVG8ocDAueCwgcDAueSk7XG4gICAgICBnZngubGluZVRvKHAxLngsIHAxLnkpO1xuICAgICAgZ2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGV2YWxRdWFkKFxuICAgIGF4OiBudW1iZXIsXG4gICAgYXk6IG51bWJlcixcbiAgICBjeDogbnVtYmVyLFxuICAgIGN5OiBudW1iZXIsXG4gICAgYng6IG51bWJlcixcbiAgICBieTogbnVtYmVyLFxuICAgIHQ6IG51bWJlclxuICApOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IHUgPSAxIC0gdDtcbiAgICBjb25zdCBueCA9IHUgKiB1ICogYXggKyAyICogdSAqIHQgKiBjeCArIHQgKiB0ICogYng7XG4gICAgY29uc3QgbnkgPSB1ICogdSAqIGF5ICsgMiAqIHUgKiB0ICogY3kgKyB0ICogdCAqIGJ5O1xuICAgIHJldHVybiB0aGlzLnRvU2NyZWVuKG54LCBueSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRyYWRlUm91dGVzKCk6IHZvaWQge1xuICAgIHRoaXMucm91dGVHZnguY2xlYXIoKTtcblxuICAgIC8vIFN1YnRsZSBpY29uaWMgdHJhZGUgbmV0d29yayBsaW5lc1xuICAgIGNvbnN0IGJhc2VQYWlyczogW1BvcnRJZCwgUG9ydElkXVtdID0gW1xuICAgICAgWydraWx3YScsICdtb21iYXNhJ10sXG4gICAgICBbJ2tpbHdhJywgJ3NvZmFsYSddLFxuICAgICAgWydraWx3YScsICdhZGVuJ10sXG4gICAgICBbJ2tpbHdhJywgJ2NhbWJheSddLFxuICAgICAgWydraWx3YScsICdjYWxpY3V0J10sXG4gICAgICBbJ21vbWJhc2EnLCAnYWRlbiddLFxuICAgICAgWydtb21iYXNhJywgJ211c2NhdCddLFxuICAgICAgWydtb21iYXNhJywgJ2NhbGljdXQnXSxcbiAgICAgIFsnc29mYWxhJywgJ2NhbGljdXQnXSxcbiAgICAgIFsnYWRlbicsICdtdXNjYXQnXSxcbiAgICAgIFsnbXVzY2F0JywgJ2NhbWJheSddLFxuICAgICAgWydjYW1iYXknLCAnY2FsaWN1dCddLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbYSwgYl0gb2YgYmFzZVBhaXJzKSB7XG4gICAgICB0aGlzLmRyYXdEYXNoZWRRdWFkcmF0aWModGhpcy5yb3V0ZUdmeCwgYSwgYiwgMHhmNmVjZDksIDEuNSwgMC4yOCk7XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIGRob3cgcm91dGVzXG4gICAgZm9yIChjb25zdCBkaG93IG9mIHRoaXMuc2ltLmRob3dzKSB7XG4gICAgICBpZiAoZGhvdy5zdGF0dXMgIT09ICdkb2NrZWQnKSB7XG4gICAgICAgIGNvbnN0IGNvbCA9XG4gICAgICAgICAgZGhvdy53aW5kQWxpZ25tZW50ID09PSAndGFpbHdpbmQnXG4gICAgICAgICAgICA/IDB4NTJlMGE1XG4gICAgICAgICAgICA6IGRob3cud2luZEFsaWdubWVudCA9PT0gJ2hlYWR3aW5kJ1xuICAgICAgICAgICAgICA/IDB4ZmY3YjY2XG4gICAgICAgICAgICAgIDogMHhmZmQxNjY7XG4gICAgICAgIHRoaXMuZHJhd0Rhc2hlZFF1YWRyYXRpYyh0aGlzLnJvdXRlR2Z4LCBkaG93Lm9yaWdpbklkLCBkaG93LmRlc3RJZCwgY29sLCAzLCAwLjc1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQcmV2aWV3IHJvdXRlIHdoZW4gZGlzcGF0Y2ggZHJhd2VyIGlzIG9wZW5cbiAgICBpZiAodGhpcy5wcmV2aWV3Um91dGUpIHtcbiAgICAgIGNvbnN0IGNvbCA9XG4gICAgICAgIHRoaXMucHJldmlld1JvdXRlLmFsaWdubWVudCA9PT0gJ3RhaWx3aW5kJ1xuICAgICAgICAgID8gMHgzZWYwYTBcbiAgICAgICAgICA6IHRoaXMucHJldmlld1JvdXRlLmFsaWdubWVudCA9PT0gJ2hlYWR3aW5kJ1xuICAgICAgICAgICAgPyAweGZmNWY0ZFxuICAgICAgICAgICAgOiAweGZmY2Y1NjtcbiAgICAgIHRoaXMuZHJhd0Rhc2hlZFF1YWRyYXRpYyhcbiAgICAgICAgdGhpcy5yb3V0ZUdmeCxcbiAgICAgICAgdGhpcy5wcmV2aWV3Um91dGUub3JpZ2luSWQsXG4gICAgICAgIHRoaXMucHJldmlld1JvdXRlLmRlc3RJZCxcbiAgICAgICAgY29sLFxuICAgICAgICA0LFxuICAgICAgICAwLjk1XG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0JlYWNvbnMoKTogdm9pZCB7XG4gICAgY29uc3QgcHVsc2UgPSAwLjg4ICsgMC4xMiAqIE1hdGguc2luKHRoaXMuZWxhcHNlZFRpbWUgKiA1LjIpO1xuICAgIGZvciAoY29uc3QgW3BpZCwgYnZdIG9mIHRoaXMuYmVhY29uVmlzdWFscykge1xuICAgICAgY29uc3QgZnVlbCA9IHRoaXMuc2ltLmJlYWNvbnNbcGlkXTtcbiAgICAgIGNvbnN0IGZyYWMgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBmdWVsIC8gMTAwKSk7XG4gICAgICBjb25zdCByYWRpdXMgPSAoMTQgKyAyOCAqIGZyYWMgKyAodGhpcy5zaW0udXBncmFkZXMubGlnaHRob3VzZSAtIDEpICogNykgKiB0aGlzLnVpU2NhbGUgKiBwdWxzZTtcbiAgICAgIGJ2Lmdsb3cuc2V0UmFkaXVzKHJhZGl1cyk7XG4gICAgICBidi5nbG93LnNldEZpbGxTdHlsZShmdWVsIDwgNDAgPyAweGZmNmI0YSA6IDB4ZmZjYTU3LCAwLjA4ICsgMC4zICogZnJhYyk7XG4gICAgICBidi5zcHJpdGUuc2V0QWxwaGEoMC41NSArIDAuNDUgKiBmcmFjKTtcbiAgICAgIGJ2LmZ1ZWxCYXJGaWxsLnNldFNpemUoTWF0aC5tYXgoMSwgMjggKiB0aGlzLnVpU2NhbGUgKiBmcmFjKSwgMyk7XG4gICAgICBidi5mdWVsQmFyRmlsbC5zZXRGaWxsU3R5bGUoZnVlbCA8IDQwID8gMHhmZjVhNDcgOiAweGZmZDE2NiwgMSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jUG9ydHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBwaWQgb2YgUE9SVF9MSVNUKSB7XG4gICAgICBjb25zdCBwdiA9IHRoaXMucG9ydFZpc3VhbHMuZ2V0KHBpZCk7XG4gICAgICBpZiAoIXB2KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGRvY2tlZENvdW50ID0gdGhpcy5zaW0uZGhvd3MuZmlsdGVyKFxuICAgICAgICAoZCkgPT4gZC5zdGF0dXMgPT09ICdkb2NrZWQnICYmIGQucG9ydElkID09PSBwaWRcbiAgICAgICkubGVuZ3RoO1xuICAgICAgaWYgKGRvY2tlZENvdW50ID4gMCkge1xuICAgICAgICBwdi5kb2NrZWRCYWRnZS5zZXRUZXh0KGAke2RvY2tlZENvdW50fSBEaG93JHtkb2NrZWRDb3VudCA+IDEgPyAncycgOiAnJ31gKTtcbiAgICAgICAgcHYuZG9ja2VkQmFkZ2Uuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHB2LmRvY2tlZEJhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY1N0b3JtcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldCh0aGlzLnNpbS5zdG9ybXMubWFwKChzKSA9PiBzLmlkKSk7XG4gICAgZm9yIChjb25zdCBbaWQsIHNwcml0ZV0gb2YgdGhpcy5zdG9ybVNwcml0ZXMpIHtcbiAgICAgIGlmICghYWN0aXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5zdG9ybVNwcml0ZXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc2ltLnN0b3Jtcykge1xuICAgICAgbGV0IHNwcml0ZSA9IHRoaXMuc3Rvcm1TcHJpdGVzLmdldChzdC5pZCk7XG4gICAgICBpZiAoIXNwcml0ZSkge1xuICAgICAgICBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnc3Rvcm1fY3ljbG9uZScpLnNldERlcHRoKDEyKS5zZXRBbHBoYSgwLjg2KTtcbiAgICAgICAgdGhpcy5zdG9ybVNwcml0ZXMuc2V0KHN0LmlkLCBzcHJpdGUpO1xuICAgICAgfVxuICAgICAgY29uc3QgeyB4LCB5IH0gPSB0aGlzLnRvU2NyZWVuKHN0Lm54LCBzdC5ueSk7XG4gICAgICBjb25zdCBzaXplID0gTWF0aC5yb3VuZCg3OCAqIHRoaXMudWlTY2FsZSk7XG4gICAgICBzcHJpdGUuc2V0UG9zaXRpb24oeCwgeSkuc2V0RGlzcGxheVNpemUoc2l6ZSwgc2l6ZSk7XG4gICAgICBzcHJpdGUucm90YXRpb24gKz0gZHQgKiAxLjE1O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0Rob3dzKCk6IHZvaWQge1xuICAgIHRoaXMud2FrZUdmeC5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBkaG93IG9mIHRoaXMuc2ltLmRob3dzKSB7XG4gICAgICBsZXQgZHYgPSB0aGlzLmRob3dWaXN1YWxzLmdldChkaG93LmlkKTtcbiAgICAgIGlmICghZHYpIHtcbiAgICAgICAgY29uc3QgYWxlcnRSaW5nID0gdGhpcy5hZGRcbiAgICAgICAgICAuY2lyY2xlKDAsIDAsIDI2LCAweGZmNGQ0ZCwgMC4yNSlcbiAgICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMi41LCAweGZmNmI1NywgMC45NSlcbiAgICAgICAgICAuc2V0RGVwdGgoMTMpXG4gICAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKDAsIDAsICdkaG93X3NoaXAnKVxuICAgICAgICAgIC5zZXREZXB0aCgxNClcbiAgICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICAgIHNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5vbkRob3dTZWxlY3RlZD8uKGRob3cuaWQpO1xuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoMCwgMCwgZGhvdy5uYW1lLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhVUksIHNhbnMtc2VyaWYnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICAgIGNvbG9yOiAnI2ZmZjhlOCcsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDExLCA1OSwgNzMsIDAuODUpJyxcbiAgICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgICAgIGR2ID0geyBpZDogZGhvdy5pZCwgc3ByaXRlLCBhbGVydFJpbmcsIGxhYmVsIH07XG4gICAgICAgIHRoaXMuZGhvd1Zpc3VhbHMuc2V0KGRob3cuaWQsIGR2KTtcbiAgICAgIH1cblxuICAgICAgaWYgKGRob3cuc3RhdHVzID09PSAnZG9ja2VkJykge1xuICAgICAgICBkdi5zcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIGR2LmFsZXJ0UmluZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgZHYubGFiZWwuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBwb3MgPSB0aGlzLnNpbS5nZXREaG93Q2hhcnRQb3MoZGhvdyk7XG4gICAgICBjb25zdCB7IHgsIHkgfSA9IHRoaXMudG9TY3JlZW4ocG9zLm54LCBwb3MubnkpO1xuICAgICAgY29uc3Qgc2l6ZSA9IE1hdGgucm91bmQoNTIgKiB0aGlzLnVpU2NhbGUpO1xuXG4gICAgICBkdi5zcHJpdGUuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIGR2LnNwcml0ZS5zZXRQb3NpdGlvbih4LCB5KTtcbiAgICAgIGR2LnNwcml0ZS5zZXREaXNwbGF5U2l6ZShzaXplLCBzaXplKTtcbiAgICAgIC8vIEdlbnRsZSBvY2VhbiBib2IgKyBmYWNpbmcgYWxvbmcgc2VhIGxhbmUgdGFuZ2VudFxuICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkVGltZSAqIDQuNSArIGRob3cucHJvZ3Jlc3MgKiAxMCkgKiAwLjA2O1xuICAgICAgZHYuc3ByaXRlLnNldFJvdGF0aW9uKHBvcy5hbmdsZSArIGJvYik7XG5cbiAgICAgIC8vIFN1YnRsZSB3YWtlIHRyYWlsIGJlaGluZCBzaGlwXG4gICAgICBjb25zdCBiYWNrWCA9IHggLSBNYXRoLmNvcyhwb3MuYW5nbGUpICogKHNpemUgKiAwLjQyKTtcbiAgICAgIGNvbnN0IGJhY2tZID0geSAtIE1hdGguc2luKHBvcy5hbmdsZSkgKiAoc2l6ZSAqIDAuNDIpO1xuICAgICAgdGhpcy53YWtlR2Z4LmxpbmVTdHlsZSgyLjUsIDB4ZThmZmZjLCAwLjU1KTtcbiAgICAgIHRoaXMud2FrZUdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMud2FrZUdmeC5tb3ZlVG8oeCwgeSk7XG4gICAgICB0aGlzLndha2VHZngubGluZVRvKGJhY2tYLCBiYWNrWSk7XG4gICAgICB0aGlzLndha2VHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICBkdi5sYWJlbC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgZHYubGFiZWwuc2V0UG9zaXRpb24oeCwgeSAtIHNpemUgKiAwLjUyKTtcblxuICAgICAgaWYgKGRob3cuc3RhdHVzID09PSAnc3Rvcm0nKSB7XG4gICAgICAgIGR2LmFsZXJ0UmluZy5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICBkdi5hbGVydFJpbmcuc2V0UG9zaXRpb24oeCwgeSk7XG4gICAgICAgIGR2LmFsZXJ0UmluZy5zZXRSYWRpdXMoc2l6ZSAqICgwLjYyICsgMC4xICogTWF0aC5zaW4odGhpcy5lbGFwc2VkVGltZSAqIDgpKSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBkdi5hbGVydFJpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBDb25jZXB0SWQsIEdvb2REZWYsIEdvb2RJZCwgUG9ydERlZiwgUG9ydElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgR09PRFM6IFJlY29yZDxHb29kSWQsIEdvb2REZWY+ID0ge1xuICBpdm9yeToge1xuICAgIGlkOiAnaXZvcnknLFxuICAgIG5hbWU6ICdFYXN0IEFmcmljYW4gSXZvcnknLFxuICAgIGljb246ICdcdUQ4M0RcdURDMTgnLFxuICAgIG9yaWdpbk5vdGU6ICdUcmFkZWQgYXQgTW9tYmFzYSAmIEtpbHdhOyBwcml6ZWQgaW4gQXJhYmlhICYgSW5kaWEuJyxcbiAgICBiYXNlV2VpZ2h0OiAxLFxuICB9LFxuICBnb2xkOiB7XG4gICAgaWQ6ICdnb2xkJyxcbiAgICBuYW1lOiAnU29mYWxhIEdvbGQnLFxuICAgIGljb246ICdcdUQ4M0VcdURFOTknLFxuICAgIG9yaWdpbk5vdGU6ICdNaW5lZCBpbmxhbmQgYW5kIHNoaXBwZWQgZnJvbSBTb2ZhbGEgJiBLaWx3YS4nLFxuICAgIGJhc2VXZWlnaHQ6IDEsXG4gIH0sXG4gIGNvdHRvbjoge1xuICAgIGlkOiAnY290dG9uJyxcbiAgICBuYW1lOiAnSW5kaWFuIENvdHRvbiBDbG90aCcsXG4gICAgaWNvbjogJ1x1RDgzRVx1RERGNScsXG4gICAgb3JpZ2luTm90ZTogJ1dvdmVuIGluIENhbWJheSAmIENhbGljdXQ7IHNvdWdodCBhbG9uZyB0aGUgU3dhaGlsaSBDb2FzdC4nLFxuICAgIGJhc2VXZWlnaHQ6IDEsXG4gIH0sXG4gIGNlcmFtaWNzOiB7XG4gICAgaWQ6ICdjZXJhbWljcycsXG4gICAgbmFtZTogJ0dsYXplZCBDZXJhbWljcycsXG4gICAgaWNvbjogJ1x1RDgzQ1x1REZGQScsXG4gICAgb3JpZ2luTm90ZTogJ0ZpbmUgcG90dGVyeSB0cmFkZWQgdGhyb3VnaCBBZGVuICYgTXVzY2F0IGJhemFhcnMuJyxcbiAgICBiYXNlV2VpZ2h0OiAxLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEdPT0RfTElTVDogR29vZElkW10gPSBbJ2l2b3J5JywgJ2dvbGQnLCAnY290dG9uJywgJ2NlcmFtaWNzJ107XG5cbmV4cG9ydCBjb25zdCBQT1JUUzogUmVjb3JkPFBvcnRJZCwgUG9ydERlZj4gPSB7XG4gIGtpbHdhOiB7XG4gICAgaWQ6ICdraWx3YScsXG4gICAgbmFtZTogJ0tpbHdhJyxcbiAgICByZWdpb246ICdzd2FoaWxpJyxcbiAgICBzdWJ0aXRsZTogJ1lvdXIgSG9tZSBIdWIgXHUwMEI3IENvcmFsLVN0b25lIFN1bHRhbmF0ZScsXG4gICAgbng6IDAuMjc1LFxuICAgIG55OiAwLjY4NSxcbiAgICBoYXNCZWFjb246IHRydWUsXG4gICAgZXhwb3J0czogWydpdm9yeScsICdnb2xkJ10sXG4gICAgZGVtYW5kczogWydjb3R0b24nLCAnY2VyYW1pY3MnXSxcbiAgICBidXlQcmljZXM6IHsgaXZvcnk6IDQ1LCBnb2xkOiA3MCwgY290dG9uOiA2OCwgY2VyYW1pY3M6IDc0IH0sXG4gICAgc2VsbFByaWNlczogeyBpdm9yeTogNTAsIGdvbGQ6IDc2LCBjb3R0b246IDExOCwgY2VyYW1pY3M6IDEyOCB9LFxuICB9LFxuICBtb21iYXNhOiB7XG4gICAgaWQ6ICdtb21iYXNhJyxcbiAgICBuYW1lOiAnTW9tYmFzYScsXG4gICAgcmVnaW9uOiAnc3dhaGlsaScsXG4gICAgc3VidGl0bGU6ICdOb3J0aGVybiBTd2FoaWxpIElzbGFuZCBIYXJib3InLFxuICAgIG54OiAwLjMwNSxcbiAgICBueTogMC41MzUsXG4gICAgaGFzQmVhY29uOiB0cnVlLFxuICAgIGV4cG9ydHM6IFsnaXZvcnknXSxcbiAgICBkZW1hbmRzOiBbJ2NvdHRvbicsICdjZXJhbWljcyddLFxuICAgIGJ1eVByaWNlczogeyBpdm9yeTogNDAsIGdvbGQ6IDc4LCBjb3R0b246IDY2LCBjZXJhbWljczogNzIgfSxcbiAgICBzZWxsUHJpY2VzOiB7IGl2b3J5OiA0NiwgZ29sZDogOTIsIGNvdHRvbjogMTEyLCBjZXJhbWljczogMTIyIH0sXG4gIH0sXG4gIHNvZmFsYToge1xuICAgIGlkOiAnc29mYWxhJyxcbiAgICBuYW1lOiAnU29mYWxhJyxcbiAgICByZWdpb246ICdzd2FoaWxpJyxcbiAgICBzdWJ0aXRsZTogJ1NvdXRoZXJuIEdvbGQtVHJhZGluZyBQb3J0JyxcbiAgICBueDogMC4yNyxcbiAgICBueTogMC44MjUsXG4gICAgaGFzQmVhY29uOiB0cnVlLFxuICAgIGV4cG9ydHM6IFsnZ29sZCddLFxuICAgIGRlbWFuZHM6IFsnY290dG9uJywgJ2NlcmFtaWNzJ10sXG4gICAgYnV5UHJpY2VzOiB7IGl2b3J5OiA1MiwgZ29sZDogNTgsIGNvdHRvbjogNzIsIGNlcmFtaWNzOiA3OCB9LFxuICAgIHNlbGxQcmljZXM6IHsgaXZvcnk6IDYyLCBnb2xkOiA2NSwgY290dG9uOiAxMjQsIGNlcmFtaWNzOiAxMzIgfSxcbiAgfSxcbiAgYWRlbjoge1xuICAgIGlkOiAnYWRlbicsXG4gICAgbmFtZTogJ0FkZW4nLFxuICAgIHJlZ2lvbjogJ292ZXJzZWFzJyxcbiAgICBzdWJ0aXRsZTogJ0FyYWJpYW4gU2VhIFNwaWNlICYgUG90dGVyeSBHYXRld2F5JyxcbiAgICBueDogMC4zOSxcbiAgICBueTogMC4yMDUsXG4gICAgaGFzQmVhY29uOiBmYWxzZSxcbiAgICBleHBvcnRzOiBbJ2NlcmFtaWNzJywgJ2NvdHRvbiddLFxuICAgIGRlbWFuZHM6IFsnaXZvcnknLCAnZ29sZCddLFxuICAgIGJ1eVByaWNlczogeyBpdm9yeTogNzYsIGdvbGQ6IDEwOCwgY290dG9uOiA0NiwgY2VyYW1pY3M6IDQyIH0sXG4gICAgc2VsbFByaWNlczogeyBpdm9yeTogMTAyLCBnb2xkOiAxMzgsIGNvdHRvbjogNTIsIGNlcmFtaWNzOiA0OCB9LFxuICB9LFxuICBtdXNjYXQ6IHtcbiAgICBpZDogJ211c2NhdCcsXG4gICAgbmFtZTogJ011c2NhdCcsXG4gICAgcmVnaW9uOiAnb3ZlcnNlYXMnLFxuICAgIHN1YnRpdGxlOiAnQXJhYmlhbiBHdWxmIENlcmFtaWMgJiBEYXRlIFBvcnQnLFxuICAgIG54OiAwLjU1NSxcbiAgICBueTogMC4xNixcbiAgICBoYXNCZWFjb246IGZhbHNlLFxuICAgIGV4cG9ydHM6IFsnY2VyYW1pY3MnXSxcbiAgICBkZW1hbmRzOiBbJ2l2b3J5JywgJ2dvbGQnXSxcbiAgICBidXlQcmljZXM6IHsgaXZvcnk6IDgyLCBnb2xkOiAxMTIsIGNvdHRvbjogNDgsIGNlcmFtaWNzOiAzOCB9LFxuICAgIHNlbGxQcmljZXM6IHsgaXZvcnk6IDExNiwgZ29sZDogMTQ2LCBjb3R0b246IDU0LCBjZXJhbWljczogNDQgfSxcbiAgfSxcbiAgY2FtYmF5OiB7XG4gICAgaWQ6ICdjYW1iYXknLFxuICAgIG5hbWU6ICdDYW1iYXknLFxuICAgIHJlZ2lvbjogJ292ZXJzZWFzJyxcbiAgICBzdWJ0aXRsZTogJ0d1amFyYXQgQ290dG9uIFRleHRpbGUgSHViJyxcbiAgICBueDogMC44MyxcbiAgICBueTogMC4xOCxcbiAgICBoYXNCZWFjb246IGZhbHNlLFxuICAgIGV4cG9ydHM6IFsnY290dG9uJ10sXG4gICAgZGVtYW5kczogWydnb2xkJywgJ2l2b3J5J10sXG4gICAgYnV5UHJpY2VzOiB7IGl2b3J5OiA4NiwgZ29sZDogMTIwLCBjb3R0b246IDM2LCBjZXJhbWljczogNTIgfSxcbiAgICBzZWxsUHJpY2VzOiB7IGl2b3J5OiAxMjIsIGdvbGQ6IDE2MiwgY290dG9uOiA0NCwgY2VyYW1pY3M6IDYyIH0sXG4gIH0sXG4gIGNhbGljdXQ6IHtcbiAgICBpZDogJ2NhbGljdXQnLFxuICAgIG5hbWU6ICdDYWxpY3V0JyxcbiAgICByZWdpb246ICdvdmVyc2VhcycsXG4gICAgc3VidGl0bGU6ICdNYWxhYmFyIENvYXN0IENsb3RoICYgU3BpY2UgRW1wb3JpdW0nLFxuICAgIG54OiAwLjg4LFxuICAgIG55OiAwLjM3NSxcbiAgICBoYXNCZWFjb246IGZhbHNlLFxuICAgIGV4cG9ydHM6IFsnY290dG9uJywgJ2NlcmFtaWNzJ10sXG4gICAgZGVtYW5kczogWydnb2xkJywgJ2l2b3J5J10sXG4gICAgYnV5UHJpY2VzOiB7IGl2b3J5OiA4OCwgZ29sZDogMTIyLCBjb3R0b246IDM4LCBjZXJhbWljczogNDQgfSxcbiAgICBzZWxsUHJpY2VzOiB7IGl2b3J5OiAxMjYsIGdvbGQ6IDE2OCwgY290dG9uOiA0NiwgY2VyYW1pY3M6IDU0IH0sXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgUE9SVF9MSVNUOiBQb3J0SWRbXSA9IFtcbiAgJ2tpbHdhJyxcbiAgJ21vbWJhc2EnLFxuICAnc29mYWxhJyxcbiAgJ2FkZW4nLFxuICAnbXVzY2F0JyxcbiAgJ2NhbWJheScsXG4gICdjYWxpY3V0Jyxcbl07XG5cbi8qKlxuICogUmV0dXJucyBhIHF1YWRyYXRpYyBCZXppZXIgY29udHJvbCBwb2ludCBpbiBub3JtYWxpemVkIGNoYXJ0IGNvb3JkaW5hdGVzIFswLi4xXVxuICogc28gZXZlcnkgc2VhIGxhbmUgYXJjaGVzIGdyYWNlZnVsbHkgb3ZlciBvcGVuIHR1cnF1b2lzZSBvY2VhbiB3YXRlciBhbmQgbmV2ZXIgY2xpcHMgbGFuZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldFJvdXRlQ29udHJvbFBvaW50KGE6IFBvcnRJZCwgYjogUG9ydElkKTogeyBjeDogbnVtYmVyOyBjeTogbnVtYmVyIH0ge1xuICBjb25zdCBwYSA9IFBPUlRTW2FdO1xuICBjb25zdCBwYiA9IFBPUlRTW2JdO1xuICBjb25zdCBteCA9IChwYS5ueCArIHBiLm54KSAqIDAuNTtcbiAgY29uc3QgbXkgPSAocGEubnkgKyBwYi5ueSkgKiAwLjU7XG5cbiAgLy8gUm91dGVzIHRvdWNoaW5nIEFkZW4gZnJvbSBTd2FoaWxpIENvYXN0IGN1cnZlIGVhc3QgYXJvdW5kIHRoZSBIb3JuIG9mIEFmcmljYVxuICBjb25zdCBpbnZvbHZlc0FkZW4gPSBhID09PSAnYWRlbicgfHwgYiA9PT0gJ2FkZW4nO1xuICBjb25zdCBpbnZvbHZlc1N3YWhpbGkgPSBwYS5yZWdpb24gPT09ICdzd2FoaWxpJyB8fCBwYi5yZWdpb24gPT09ICdzd2FoaWxpJztcbiAgaWYgKGludm9sdmVzQWRlbiAmJiBpbnZvbHZlc1N3YWhpbGkpIHtcbiAgICByZXR1cm4geyBjeDogMC41MiwgY3k6IDAuMzggfTtcbiAgfVxuXG4gIC8vIFN3YWhpbGkgY29hc3RhbCBob3BzIGJvdyBnZW50bHkgb3V0IHRvIHNlYSAoZWFzdHdhcmQpXG4gIGlmIChwYS5yZWdpb24gPT09ICdzd2FoaWxpJyAmJiBwYi5yZWdpb24gPT09ICdzd2FoaWxpJykge1xuICAgIHJldHVybiB7IGN4OiBNYXRoLm1heChwYS5ueCwgcGIubngpICsgMC4wNjUsIGN5OiBteSB9O1xuICB9XG5cbiAgLy8gT3ZlcnNlYXMgaG9wcyBiZXR3ZWVuIEFyYWJpYSBhbmQgSW5kaWEgYm93IHNvdXRod2FyZCBpbnRvIHRoZSBBcmFiaWFuIFNlYVxuICBpZiAocGEucmVnaW9uID09PSAnb3ZlcnNlYXMnICYmIHBiLnJlZ2lvbiA9PT0gJ292ZXJzZWFzJykge1xuICAgIHJldHVybiB7IGN4OiBteCwgY3k6IE1hdGgubWF4KHBhLm55LCBwYi5ueSkgKyAwLjA5IH07XG4gIH1cblxuICAvLyBPcGVuIEluZGlhbiBPY2VhbiBjcm9zc2luZ3MgYm93IGdlbnRseSB0b3dhcmQgdGhlIGNlbnRyYWwgb2NlYW4gY29tcGFzc1xuICByZXR1cm4ge1xuICAgIGN4OiBteCArIDAuMDQsXG4gICAgY3k6IG15ICsgMC4wNyxcbiAgfTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBVcGdyYWRlRGVmIHtcbiAga2V5OiAnd2FyZWhvdXNlJyB8ICdsaWdodGhvdXNlJyB8ICdzaGlwd3JpZ2h0JztcbiAgbmFtZTogc3RyaW5nO1xuICBtYXhMZXZlbDogbnVtYmVyO1xuICBjb3N0czogW251bWJlciwgbnVtYmVyXTsgLy8gY29zdCB0byB1cGdyYWRlIHRvIEx2MiwgTHYzXG4gIGJlbmVmaXRCeUxldmVsOiBbc3RyaW5nLCBzdHJpbmcsIHN0cmluZ107XG4gIHJlYWxXb3JsZE5vdGU6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFVQR1JBREVTOiBVcGdyYWRlRGVmW10gPSBbXG4gIHtcbiAgICBrZXk6ICd3YXJlaG91c2UnLFxuICAgIG5hbWU6ICdTdG9uZSBXYXJlaG91c2VzJyxcbiAgICBtYXhMZXZlbDogMyxcbiAgICBjb3N0czogWzE4MCwgMzQwXSxcbiAgICBiZW5lZml0QnlMZXZlbDogW1xuICAgICAgJ0x2IDE6IFN0YW5kYXJkIGNhcmdvIGhvbGQgKDFcdTAwRDcgY2FyZ28gdW5pdHMgcGVyIHZveWFnZSkuJyxcbiAgICAgICdMdiAyOiBMYXJnZXIgY29yYWwtc3RvbmUgdmF1bHRzICgrMzAlIGNhcmdvIHByb2ZpdCBwZXIgdHJpcCkuJyxcbiAgICAgICdMdiAzOiBHcmFuZCBLaWx3YSBFbXBvcml1bSAoKzY1JSBjYXJnbyBwcm9maXQgcGVyIHRyaXApLicsXG4gICAgXSxcbiAgICByZWFsV29ybGROb3RlOlxuICAgICAgJ0J1bGsgd2FyZWhvdXNpbmcgbGV0cyB0cmFkZXJzIHN0b3JlIHNlYXNvbmFsIGdvb2RzIHVudGlsIHByaWNlcyBwZWFrIGFuZCBmaWxsIGxhcmdlciBzaGlwbWVudHMgcGVyIHRyaXAuJyxcbiAgfSxcbiAge1xuICAgIGtleTogJ2xpZ2h0aG91c2UnLFxuICAgIG5hbWU6ICdMaWdodGhvdXNlIEJlYWNvbnMnLFxuICAgIG1heExldmVsOiAzLFxuICAgIGNvc3RzOiBbMTYwLCAzMTBdLFxuICAgIGJlbmVmaXRCeUxldmVsOiBbXG4gICAgICAnTHYgMTogQ29hc3RhbCBiZWFjb25zIGJ1cm4gYXQgbm9ybWFsIHNwZWVkLicsXG4gICAgICAnTHYgMjogVGFsbGVyIGNvcmFsIHRvd2VycyBcdTIwMTQgYmVhY29ucyBsYXN0IDQ1JSBsb25nZXIgJiBjdXQgc3Rvcm0gcmlzay4nLFxuICAgICAgJ0x2IDM6IEdyYW5kIENvYXN0YWwgU2lnbmFsIENoYWluIFx1MjAxNCA3NSUgbG9uZ2VyIGJ1cm4gJiBwaWxvdCByZXNjdWUgZGlzY291bnQuJyxcbiAgICBdLFxuICAgIHJlYWxXb3JsZE5vdGU6XG4gICAgICAnTmF2aWdhdGlvbiBpbmZyYXN0cnVjdHVyZSAobGlnaHRob3VzZXMsIGJ1b3lzLCBHUFMpIGxvd2VycyBpbnN1cmFuY2UgYW5kIGFjY2lkZW50IGxvc3NlcyBhY3Jvc3MgYW4gZW50aXJlIHNoaXBwaW5nIG5ldHdvcmsuJyxcbiAgfSxcbiAge1xuICAgIGtleTogJ3NoaXB3cmlnaHQnLFxuICAgIG5hbWU6ICdTaGlwd3JpZ2h0IERvY2tzJyxcbiAgICBtYXhMZXZlbDogMyxcbiAgICBjb3N0czogWzIyMCwgNDIwXSxcbiAgICBiZW5lZml0QnlMZXZlbDogW1xuICAgICAgJ0x2IDE6IDIgRGhvd3MgaW4gZmxlZXQsIHN0YW5kYXJkIGxhdGVlbiBzYWlscy4nLFxuICAgICAgJ0x2IDI6IEJ1aWxkcyBhIDNyZCBEaG93IChcIlphbnppYmFyIFN0YXJcIikgKyAyNSUgdG91Z2hlciBzYWlscy4nLFxuICAgICAgJ0x2IDM6IEJ1aWxkcyBhIDR0aCBEaG93IChcIk1vbnNvb24gU3dpZnRcIikgKyA0NSUgdG91Z2hlciBzYWlscyAmIGZyZWUgcG9ydCByZXBhaXJzLicsXG4gICAgXSxcbiAgICByZWFsV29ybGROb3RlOlxuICAgICAgJ1ByZXZlbnRpdmUgbWFpbnRlbmFuY2UgYW5kIGZsZWV0IGNhcGFjaXR5IGxldCBhIGxvZ2lzdGljcyBodWIgaGFuZGxlIHBlYWsgc2Vhc29uYWwgZGVtYW5kIHdpdGhvdXQgYnJlYWtkb3ducy4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGludGVyZmFjZSBUdXRvcmlhbFN0ZXBEZWYge1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIGhpbnQ6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBEZWZbXSA9IFtcbiAge1xuICAgIHRpdGxlOiAnV2VsY29tZSwgS2lsd2EgSGFyYm9yIE1hc3RlciEnLFxuICAgIGJvZHk6ICdJdCBpcyAxMzg3IG9uIHRoZSBTd2FoaWxpIENvYXN0LiBZb3VyIGdvYWwgaXMgdG8gZ3VpZGUgbGF0ZWVuLXJpZ2dlZCBkaG93cyBiZXR3ZWVuIEVhc3QgQWZyaWNhIChLaWx3YSwgTW9tYmFzYSwgU29mYWxhKSBhbmQgQXJhYmlhL0luZGlhIChBZGVuLCBNdXNjYXQsIENhbWJheSwgQ2FsaWN1dCkgdG8gYnVpbGQgYSB0aHJpdmluZyBtYXJpdGltZSBleGNoYW5nZS4nLFxuICAgIGhpbnQ6ICdUaXA6IENoZWNrIHRoZSBNb25zb29uIENsb2NrIERpYWwgYXQgdGhlIHRvcCBjZW50ZXIhJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnUmlkZSB0aGUgUmV2ZXJzaW5nIE1vbnNvb24gV2luZHMnLFxuICAgIGJvZHk6ICdSaWdodCBub3cgdGhlIEt1c2kgKFNvdXRod2VzdCBNb25zb29uKSBpcyBibG93aW5nIE5vcnRoZWFzdCB0b3dhcmQgQXJhYmlhIGFuZCBJbmRpYSEgU2hpcHMgc2FpbGluZyBXSVRIIHRoZSB3aW5kIG1vdmUgZmFzdCBhbmQgc2F2ZSB3YXRlciAmIHNhaWxzLiBOZXZlciBmaWdodCBhIGhlYWR3aW5kIHVubGVzcyB5b3UgbXVzdC4nLFxuICAgIGhpbnQ6ICdHcmVlbiBcIlRhaWx3aW5kXCIgcm91dGVzIGFyZSBmYXN0IGFuZCBzYWZlLicsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ0Rpc3BhdGNoIFlvdXIgRmlyc3QgRGhvdycsXG4gICAgYm9keTogJ0NsaWNrIG9yIHRhcCBcIktpbHdhXCIgb24gdGhlIGNoYXJ0IChvciBzZWxlY3QgXCJEaG93IEtpbHdhIERhd25cIiBhdCB0aGUgYm90dG9tKSB0byBjaG9vc2UgY2FyZ28gbGlrZSBTb2ZhbGEgR29sZCBvciBJdm9yeSwgcGljayBhbiBvdmVyc2VhcyBwb3J0IGxpa2UgQWRlbiBvciBDYW1iYXksIGFuZCBjbGljayBTZXQgU2FpbCEnLFxuICAgIGhpbnQ6ICdUcnkgc2VuZGluZyBhIGRob3cgdG8gQWRlbiwgTXVzY2F0LCBDYW1iYXksIG9yIENhbGljdXQgbm93IScsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1RlbmQgQ29yYWwtU3RvbmUgQmVhY29ucyAmIFBsYW4gQWhlYWQnLFxuICAgIGJvZHk6ICdLZWVwIHlvdXIgY29hc3RhbCBDb3JhbC1TdG9uZSBCZWFjb25zIGxpdCB0byBndWlkZSBkaG93cyBzYWZlbHkgdGhyb3VnaCBzdG9ybXMuIFdoZW4gdGhlIE1vbnNvb24gQ2xvY2sgZmxpcHMgdG8gS2Fza2F6aSwgdGhlIHdpbmQgcmV2ZXJzZXMgXHUyMDE0IGJyaW5nIHlvdXIgZGhvd3MgaG9tZSBsb2FkZWQgd2l0aCBDb3R0b24gQ2xvdGggYW5kIEdsYXplZCBDZXJhbWljcyEnLFxuICAgIGhpbnQ6ICdZb3UgY2FuIG9wZW4gdGhlIEdsb3NzYXJ5IGFueXRpbWUgZm9yIG1hcml0aW1lIGRlZmluaXRpb25zLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIENvbmNlcHRXaXphcmREZWYge1xuICBpZDogQ29uY2VwdElkO1xuICBiYWRnZTogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIHJlYWxXb3JsZDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgQ09OQ0VQVF9XSVpBUkRTOiBSZWNvcmQ8Q29uY2VwdElkLCBDb25jZXB0V2l6YXJkRGVmPiA9IHtcbiAgd2luZF9yZXZlcnNhbDoge1xuICAgIGlkOiAnd2luZF9yZXZlcnNhbCcsXG4gICAgYmFkZ2U6ICdTZWFzb25hbCBXaW5kIFNoaWZ0JyxcbiAgICB0aXRsZTogJ1RoZSBNb25zb29uIFdpbmRzIEhhdmUgUmV2ZXJzZWQhJyxcbiAgICBib2R5OiAnVHdpY2UgYSB5ZWFyLCB0aGUgSW5kaWFuIE9jZWFuIG1vbnNvb24gcmV2ZXJzZXMgZGlyZWN0aW9uLiBEdXJpbmcgS3VzaSAoQXByXHUyMDEzT2N0KSwgd2luZHMgYmxvdyBOb3J0aGVhc3QgdG93YXJkIEFyYWJpYSBhbmQgSW5kaWEuIER1cmluZyBLYXNrYXppIChOb3ZcdTIwMTNNYXIpLCB3aW5kcyBibG93IFNvdXRod2VzdCBiYWNrIHRvIHRoZSBTd2FoaWxpIENvYXN0ISBUaW1lIHlvdXIgcmV0dXJuIHZveWFnZXMgdG8gcmlkZSB0aGUgbmV3IHRhaWx3aW5kIGhvbWUuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnTW9kZXJuIGdsb2JhbCBzaGlwcGluZyBzdGlsbCBwbGFucyBhcm91bmQgc2Vhc29uYWwgd2VhdGhlciB3aW5kb3dzLCBoYXJ2ZXN0IGN5Y2xlcywgYW5kIHBvcnQgc2NoZWR1bGVzIHRvIHNhdmUgZnVlbCBhbmQgYXZvaWQgZGVsYXlzLicsXG4gIH0sXG4gIGJlYWNvbl9kaW06IHtcbiAgICBpZDogJ2JlYWNvbl9kaW0nLFxuICAgIGJhZGdlOiAnSGFyYm9yIFNhZmV0eSBBbGVydCcsXG4gICAgdGl0bGU6ICdBIENvcmFsLVN0b25lIEJlYWNvbiBJcyBEaW1taW5nJyxcbiAgICBib2R5OiAnU3dhaGlsaSBoYXJib3JzIGJ1cm5lZCByZXNpbiBhbmQgb2lsIGJyYXppZXJzIGF0b3AgY29yYWwtc3RvbmUgdG93ZXJzIHNvIGRob3dzIGNvdWxkIHNwb3QgcmVlZnMgYW5kIGhhcmJvciBjaGFubmVscyBhdCBuaWdodC4gQ2xpY2sgYW55IGRpbW1pbmcgYmVhY29uIG9uIHRoZSBtYXAgKG9yIHRoZSBSZWxpZ2h0IEJlYWNvbnMgYnV0dG9uKSB0byBrZWVwIHlvdXIgY29hc3Qgc2FmZSBmcm9tIHN0b3JtIGRyaWZ0IScsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ01haW50YWluaW5nIHNoYXJlZCBzYWZldHkgc3lzdGVtcyBcdTIwMTQgZnJvbSBsaWdodGhvdXNlcyB0byBhaXItdHJhZmZpYyByYWRhciBcdTIwMTQgcHJldmVudHMgY29zdGx5IGRlbGF5cyBhbmQgY2FyZ28gbG9zcy4nLFxuICB9LFxuICBzdG9ybV9zY3JhbWJsZToge1xuICAgIGlkOiAnc3Rvcm1fc2NyYW1ibGUnLFxuICAgIGJhZGdlOiAnRW1lcmdlbmN5IExvZ2lzdGljcycsXG4gICAgdGl0bGU6ICdTdWRkZW4gTW9uc29vbiBTcXVhbGwhJyxcbiAgICBib2R5OiAnSW5kaWFuIE9jZWFuIHNxdWFsbHMgY2FuIHRlYXIgbGF0ZWVuIHNhaWxzIG9yIHB1c2ggZGhvd3Mgb2ZmIGNvdXJzZS4gRHVyaW5nIGEgU3Rvcm0gUmVjb3ZlcnkgU2NyYW1ibGUsIHdlaWdoIHlvdXIgc2hpcFx1MjAxOXMgc2FpbCBkdXJhYmlsaXR5LCBmcmVzaCB3YXRlciByYXRpb25zLCBhbmQgY29pbnMgdG8gY2hvb3NlIHRoZSBzYWZlc3QgcmVjb3ZlcnkgcGxhbi4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdTdXBwbHkgY2hhaW4gbWFuYWdlcnMga2VlcCBlbWVyZ2VuY3kgYnVkZ2V0cyBhbmQgY29udGluZ2VuY3kgcGxhbnMgcmVhZHkgc28gdW5leHBlY3RlZCBzdG9ybXMgZG8gbm90IHdpcGUgb3V0IGEgd2hvbGUgc2hpcG1lbnQuJyxcbiAgfSxcbiAgaGFyYm9yX3VwZ3JhZGVzOiB7XG4gICAgaWQ6ICdoYXJib3JfdXBncmFkZXMnLFxuICAgIGJhZGdlOiAnR3Jvd2luZyBZb3VyIFBvcnQnLFxuICAgIHRpdGxlOiAnSW52ZXN0IGluIEtpbHdhIEhhcmJvciBVcGdyYWRlcycsXG4gICAgYm9keTogJ1lvdSBoYXZlIGVhcm5lZCBlbm91Z2ggRGluYXJzIHRvIHVwZ3JhZGUgS2lsd2EgSGFyYm9yISBDbGljayBcIlVwZ3JhZGVzXCIgaW4gdGhlIHRvcCBiYXIgdG8gZXhwYW5kIFN0b25lIFdhcmVob3VzZXMgKGJpZ2dlciBjYXJnbyBwcm9maXRzKSwgTGlnaHRob3VzZSBCZWFjb25zIChzYWZlciBzZWFzKSwgb3IgU2hpcHdyaWdodCBEb2NrcyAoZXh0cmEgZGhvd3MgJiBzdHJvbmdlciBzYWlscykuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnUmVpbnZlc3RpbmcgZWFybHkgcHJvZml0cyBpbnRvIHdhcmVob3VzZXMsIHRvb2xzLCBhbmQgZmxlZXQgY2FwYWNpdHkgY29tcG91bmRzIHlvdXIgZWFybmluZ3Mgb3ZlciBmdXR1cmUgc2Vhc29ucy4nLFxuICB9LFxuICBhbm51YWxfZmFpcjoge1xuICAgIGlkOiAnYW5udWFsX2ZhaXInLFxuICAgIGJhZGdlOiAnQW5udWFsIE1vbnNvb24gQXJyaXZhbCBGYWlyJyxcbiAgICB0aXRsZTogJ1RoZSBGbGVldCBSZXR1cm5zIGZvciB0aGUgRmFpciEnLFxuICAgIGJvZHk6ICdBdCB0aGUgZW5kIG9mIGVhY2ggZnVsbCBLdXNpICsgS2Fza2F6aSB5ZWFyLCBtZXJjaGFudHMgZ2F0aGVyIGF0IEtpbHdhIGZvciB0aGUgTW9uc29vbiBBcnJpdmFsIEZhaXIuIFlvdSBlYXJuIGJvbnVzIERpbmFycyBhbmQgUmVwdXRhdGlvbiBiYXNlZCBvbiB5b3VyIGNvbXBsZXRlZCB2b3lhZ2VzLCBwcm9maXRzLCBhbmQgaGFyYm9yIHNhZmV0eS4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdBbm51YWwgdHJhZGUgcmV2aWV3cyBoZWxwIGJ1c2luZXNzZXMgbWVhc3VyZSB3aGF0IHdvcmtlZCwgYnVkZ2V0IGZvciBuZXh0IHllYXIsIGFuZCByZXdhcmQgcmVsaWFibGUgbG9naXN0aWNzIHBhcnRuZXJzLicsXG4gIH0sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIEdsb3NzYXJ5VGVybSB7XG4gIHRlcm06IHN0cmluZztcbiAgZGVmaW5pdGlvbjogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgR0xPU1NBUllfVEVSTVM6IEdsb3NzYXJ5VGVybVtdID0gW1xuICB7XG4gICAgdGVybTogJ01vbnNvb24nLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBwcmVkaWN0YWJsZSBzZWFzb25hbCB3aW5kIHN5c3RlbSBpbiB0aGUgSW5kaWFuIE9jZWFuIHRoYXQgcmV2ZXJzZXMgZGlyZWN0aW9uIHR3aWNlIGEgeWVhciwgbGV0dGluZyBzYWlsb3JzIHBsYW4gcm91bmQtdHJpcCBvY2VhbiB2b3lhZ2VzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnS3VzaSAoU291dGh3ZXN0IE1vbnNvb24pJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1RoZSBBcHJpbFx1MjAxM09jdG9iZXIgd2luZCBibG93aW5nIGZyb20gRWFzdCBBZnJpY2EgdG93YXJkIEFyYWJpYSBhbmQgSW5kaWEgXHUyMDE0IHRoZSBpZGVhbCB0YWlsd2luZCBmb3Igb3V0Ym91bmQgU3dhaGlsaSB0cmFkZSBzaGlwcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0thc2themkgKE5vcnRoZWFzdCBNb25zb29uKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgTm92ZW1iZXJcdTIwMTNNYXJjaCB3aW5kIGJsb3dpbmcgZnJvbSBBcmFiaWEgYW5kIEluZGlhIGJhY2sgdG93YXJkIHRoZSBTd2FoaWxpIENvYXN0IFx1MjAxNCBjYXJyeWluZyBzaGlwcyBob21lIHdpdGggY2xvdGggYW5kIGNlcmFtaWNzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnRGhvdycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBIHRyYWRpdGlvbmFsIHdvb2RlbiBzYWlsaW5nIHZlc3NlbCBvZiB0aGUgSW5kaWFuIE9jZWFuIHdpdGggcGxhbmtzIHNld24gdG9nZXRoZXIgd2l0aCBjb2NvbnV0LWh1c2sgY29pciBmaWJlciwgYnVpbHQgZm9yIGxvbmcgY29hc3RhbCBhbmQgb3Blbi1zZWEgdm95YWdlcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0xhdGVlbiBTYWlsJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgbGFyZ2UgdHJpYW5ndWxhciBzYWlsIHJpZ2dlZCBhdCBhbiBhbmdsZSBvbiBhIGxvbmcgeWFyZGFybS4gSXQgY2F0Y2hlcyBzaGlmdGluZyBtb25zb29uIGJyZWV6ZXMgZWZmaWNpZW50bHkgYW5kIG1ha2VzIGRob3dzIG5pbWJsZSBuZWFyIGNvYXN0YWwgcmVlZnMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdDb3JhbC1TdG9uZSBCZWFjb24nLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBjb2FzdGFsIHRvd2VyIGJ1aWx0IGZyb20gaGFydmVzdGVkIHJlZWYgY29yYWwgYmxvY2tzIChjb3JhbCByYWcpIHdpdGggYSBmaXJlIGJyYXppZXIgb24gdG9wIHRvIGd1aWRlIHNoaXBzIHNhZmVseSBpbnRvIFN3YWhpbGkgaGFyYm9ycy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1N3YWhpbGkgQ29hc3QnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnVGhlIHRocml2aW5nIEVhc3QgQWZyaWNhbiBjb2FzdGxpbmUgc3RyZXRjaGluZyBmcm9tIE1vZ2FkaXNodSBhbmQgTW9tYmFzYSB0aHJvdWdoIEtpbHdhIGRvd24gdG8gU29mYWxhLCBmYW1vdXMgZm9yIG1hcml0aW1lIHRyYWRlIGluIDEzODcuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdTZWFzb25hbCBTdXBwbHkgQ2hhaW4nLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQ29vcmRpbmF0aW5nIGJ1eWluZywgc3RvcmluZywgc2hpcHBpbmcsIGFuZCBzZWxsaW5nIGdvb2RzIGFyb3VuZCBwcmVkaWN0YWJsZSBjYWxlbmRhciBjeWNsZXMgc28gc2hpcHMgdHJhdmVsIGZ1bGwgaW4gYm90aCBkaXJlY3Rpb25zLicsXG4gIH0sXG5dO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBHT09EUyxcbiAgUE9SVFMsXG4gIFVQR1JBREVTLFxuICBnZXRSb3V0ZUNvbnRyb2xQb2ludCxcbn0gZnJvbSAnLi4vZGF0YS93b3JsZERhdGEnO1xuaW1wb3J0IHR5cGUge1xuICBBY3RpdmVTdG9ybUV2ZW50LFxuICBDb25jZXB0SWQsXG4gIERob3csXG4gIEZhaXJTdW1tYXJ5LFxuICBHb29kSWQsXG4gIE1vbnNvb25TZWFzb24sXG4gIFBvcnRJZCxcbiAgUmF0aW9uTGV2ZWwsXG4gIFNpbVNuYXBzaG90LFxuICBTdG9ybSxcbiAgVXBncmFkZUxldmVscyxcbiAgV2luZEFsaWdubWVudCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFZveWFnZVByZXZpZXcge1xuICBvcmlnaW5JZDogUG9ydElkO1xuICBkZXN0SWQ6IFBvcnRJZDtcbiAgZ29vZElkOiBHb29kSWQ7XG4gIHJhdGlvbkxldmVsOiBSYXRpb25MZXZlbDtcbiAgd2luZEFsaWdubWVudDogV2luZEFsaWdubWVudDtcbiAgZHVyYXRpb25TZWM6IG51bWJlcjtcbiAgY2FyZ29Vbml0czogbnVtYmVyO1xuICBidXlDb3N0OiBudW1iZXI7XG4gIHJhdGlvbkNvc3Q6IG51bWJlcjtcbiAgZXhwZWN0ZWRSZXZlbnVlOiBudW1iZXI7XG4gIGVzdGltYXRlZFByb2ZpdDogbnVtYmVyO1xuICBzdG9ybVJpc2tQY3Q6IG51bWJlcjtcbiAgY2FuQWZmb3JkOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFRyYWRlU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc25hcDogU2ltU25hcHNob3QpID0+IHZvaWQ7XG4gIHRvYXN0OiAobXNnOiBzdHJpbmcpID0+IHZvaWQ7XG4gIHNmeDogKGtleTogc3RyaW5nKSA9PiB2b2lkO1xuICBkaG93QXJyaXZlZDogKGluZm86IHtcbiAgICBkaG93SWQ6IHN0cmluZztcbiAgICBkaG93TmFtZTogc3RyaW5nO1xuICAgIHBvcnRJZDogUG9ydElkO1xuICAgIHJldmVudWU6IG51bWJlcjtcbiAgICBwcm9maXQ6IG51bWJlcjtcbiAgICBnb29kTmFtZTogc3RyaW5nO1xuICB9KSA9PiB2b2lkO1xuICBjb25jZXB0VHJpZ2dlcjogKGlkOiBDb25jZXB0SWQpID0+IHZvaWQ7XG4gIHN0b3JtU2NyYW1ibGU6IChldmVudDogQWN0aXZlU3Rvcm1FdmVudCkgPT4gdm9pZDtcbiAgYW5udWFsRmFpcjogKHN1bW1hcnk6IEZhaXJTdW1tYXJ5KSA9PiB2b2lkO1xuICB3aW5kU2hpZnRlZDogKHNlYXNvbjogTW9uc29vblNlYXNvbikgPT4gdm9pZDtcbn1cblxuY29uc3QgU0VBU09OX0xFTkdUSF9TRUMgPSA0MjsgLy8gNDJzIEt1c2kgKyA0MnMgS2Fza2F6aSA9IDg0cyBwZXIgeWVhclxuY29uc3QgQkVBQ09OX1JFTElHSFRfQ09TVCA9IDE1O1xuY29uc3QgRVhUUkFfREhPV19OQU1FUyA9IFsnWmFuemliYXIgU3RhcicsICdNb25zb29uIFN3aWZ0J107XG5cbmV4cG9ydCBjbGFzcyBUcmFkZVNpbSBleHRlbmRzIEV2ZW50RW1pdHRlcjxUcmFkZVNpbUV2ZW50cz4ge1xuICBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInID0gJ3RpdGxlJztcbiAgY29pbnMgPSAzNTA7XG4gIHJlcHV0YXRpb24gPSAxMDA7XG4gIHllYXIgPSAxMzg3O1xuICBzZWFzb246IE1vbnNvb25TZWFzb24gPSAna3VzaSc7XG4gIHNlYXNvblRpbWVyID0gMDtcbiAgc2Vhc29uTGVuZ3RoID0gU0VBU09OX0xFTkdUSF9TRUM7XG4gIHNwZWVkTXVsdGlwbGllciA9IDE7XG4gIHBhdXNlZCA9IGZhbHNlO1xuXG4gIGJlYWNvbnM6IFJlY29yZDxQb3J0SWQsIG51bWJlcj4gPSB7XG4gICAga2lsd2E6IDkyLFxuICAgIG1vbWJhc2E6IDg2LFxuICAgIHNvZmFsYTogODQsXG4gICAgYWRlbjogMTAwLFxuICAgIG11c2NhdDogMTAwLFxuICAgIGNhbWJheTogMTAwLFxuICAgIGNhbGljdXQ6IDEwMCxcbiAgfTtcblxuICB1cGdyYWRlczogVXBncmFkZUxldmVscyA9IHtcbiAgICB3YXJlaG91c2U6IDEsXG4gICAgbGlnaHRob3VzZTogMSxcbiAgICBzaGlwd3JpZ2h0OiAxLFxuICB9O1xuXG4gIGRob3dzOiBEaG93W10gPSBbXTtcbiAgc3Rvcm1zOiBTdG9ybVtdID0gW107XG4gIGFjdGl2ZVN0b3JtOiBBY3RpdmVTdG9ybUV2ZW50IHwgbnVsbCA9IG51bGw7XG5cbiAgdm95YWdlc0NvbXBsZXRlZFRvdGFsID0gMDtcbiAgYmVzdFdlYWx0aCA9IDM1MDtcbiAgdHV0b3JpYWxTdGVwID0gMDsgLy8gMC4uMywgLTEgd2hlbiBmaW5pc2hlZFxuICBzZWVuQ29uY2VwdHM6IFNldDxDb25jZXB0SWQ+ID0gbmV3IFNldCgpO1xuXG4gIC8vIFllYXJseSBjb3VudGVycyBmb3IgdGhlIEFubnVhbCBNb25zb29uIEFycml2YWwgRmFpclxuICBwcml2YXRlIHllYXJWb3lhZ2VzID0gMDtcbiAgcHJpdmF0ZSB5ZWFyUHJvZml0ID0gMDtcbiAgcHJpdmF0ZSB5ZWFyQmVhY29uc0xpdCA9IDA7XG4gIHByaXZhdGUgeWVhclN0b3Jtc1N1cnZpdmVkID0gMDtcbiAgcHJpdmF0ZSBzdG9ybVNwYXduQ29vbGRvd24gPSAxNDtcbiAgcHJpdmF0ZSBuZXh0U3Rvcm1OdW0gPSAxO1xuICBwcml2YXRlIHJuZ1N0YXRlID0gMTM4NzAxO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5yZXNldFJ1bihmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIHJhbmQoKTogbnVtYmVyIHtcbiAgICAvLyBEZXRlcm1pbmlzdGljIExDRyBmb3IgcmVwcm9kdWNpYmxlIHBsYXl0ZXN0IHNpbXVsYXRpb25zXG4gICAgdGhpcy5ybmdTdGF0ZSA9ICh0aGlzLnJuZ1N0YXRlICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1N0YXRlIC8gNDI5NDk2NzI5NjtcbiAgfVxuXG4gIHJlc2V0UnVuKHN0YXJ0UGxheWluZzogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gc3RhcnRQbGF5aW5nID8gJ3BsYXlpbmcnIDogJ3RpdGxlJztcbiAgICB0aGlzLmNvaW5zID0gMzUwO1xuICAgIHRoaXMucmVwdXRhdGlvbiA9IDEwMDtcbiAgICB0aGlzLnllYXIgPSAxMzg3O1xuICAgIHRoaXMuc2Vhc29uID0gJ2t1c2knO1xuICAgIHRoaXMuc2Vhc29uVGltZXIgPSAwO1xuICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gMTtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuYmVhY29ucyA9IHtcbiAgICAgIGtpbHdhOiA5NCxcbiAgICAgIG1vbWJhc2E6IDg2LFxuICAgICAgc29mYWxhOiA4MixcbiAgICAgIGFkZW46IDEwMCxcbiAgICAgIG11c2NhdDogMTAwLFxuICAgICAgY2FtYmF5OiAxMDAsXG4gICAgICBjYWxpY3V0OiAxMDAsXG4gICAgfTtcbiAgICB0aGlzLnVwZ3JhZGVzID0ge1xuICAgICAgd2FyZWhvdXNlOiAxLFxuICAgICAgbGlnaHRob3VzZTogMSxcbiAgICAgIHNoaXB3cmlnaHQ6IDEsXG4gICAgfTtcbiAgICB0aGlzLmRob3dzID0gW1xuICAgICAgdGhpcy5jcmVhdGVEaG93KCdkaG93LTEnLCAnS2lsd2EgRGF3bicsICdraWx3YScpLFxuICAgICAgdGhpcy5jcmVhdGVEaG93KCdkaG93LTInLCAnQ29yYWwgQnJlZXplJywgJ21vbWJhc2EnKSxcbiAgICBdO1xuICAgIHRoaXMuc3Rvcm1zID0gW107XG4gICAgdGhpcy5hY3RpdmVTdG9ybSA9IG51bGw7XG4gICAgdGhpcy52b3lhZ2VzQ29tcGxldGVkVG90YWwgPSAwO1xuICAgIHRoaXMueWVhclZveWFnZXMgPSAwO1xuICAgIHRoaXMueWVhclByb2ZpdCA9IDA7XG4gICAgdGhpcy55ZWFyQmVhY29uc0xpdCA9IDA7XG4gICAgdGhpcy55ZWFyU3Rvcm1zU3Vydml2ZWQgPSAwO1xuICAgIHRoaXMuc3Rvcm1TcGF3bkNvb2xkb3duID0gMTY7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAwO1xuICAgIHRoaXMuc2VlbkNvbmNlcHRzLmNsZWFyKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRGhvdyhpZDogc3RyaW5nLCBuYW1lOiBzdHJpbmcsIHBvcnRJZDogUG9ydElkKTogRGhvdyB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkLFxuICAgICAgbmFtZSxcbiAgICAgIHN0YXR1czogJ2RvY2tlZCcsXG4gICAgICBwb3J0SWQsXG4gICAgICBvcmlnaW5JZDogcG9ydElkLFxuICAgICAgZGVzdElkOiBwb3J0SWQsXG4gICAgICBwcm9ncmVzczogMCxcbiAgICAgIHZveWFnZUR1cmF0aW9uOiAxLFxuICAgICAgY2FyZ286IG51bGwsXG4gICAgICBjYXJnb1VuaXRzOiAxLFxuICAgICAgY2FyZ29Db3N0UGFpZDogMCxcbiAgICAgIGV4cGVjdGVkUmV2ZW51ZTogMCxcbiAgICAgIHdhdGVyOiAxMDAsXG4gICAgICBtb3JhbGU6IDkyLFxuICAgICAgc2FpbER1cmFiaWxpdHk6IDEwMCxcbiAgICAgIHJhdGlvbkxldmVsOiAnc3RhbmRhcmQnLFxuICAgICAgd2luZEFsaWdubWVudDogJ3RhaWx3aW5kJyxcbiAgICAgIHN0b3JtQ2hlY2tlZDogZmFsc2UsXG4gICAgfTtcbiAgfVxuXG4gIHN0YXJ0TmV3R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0UnVuKHRydWUpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2RlcGFydCcpO1xuICB9XG5cbiAgaHlkcmF0ZUZyb21TYXZlKHNhdmVkOiBQYXJ0aWFsPFNpbVNuYXBzaG90PiB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoIXNhdmVkIHx8IHR5cGVvZiBzYXZlZCAhPT0gJ29iamVjdCcpIHJldHVybjtcbiAgICBpZiAodHlwZW9mIHNhdmVkLmJlc3RXZWFsdGggPT09ICdudW1iZXInICYmIE51bWJlci5pc0Zpbml0ZShzYXZlZC5iZXN0V2VhbHRoKSkge1xuICAgICAgdGhpcy5iZXN0V2VhbHRoID0gTWF0aC5tYXgodGhpcy5iZXN0V2VhbHRoLCBzYXZlZC5iZXN0V2VhbHRoKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBzYXZlZC5jb2lucyA9PT0gJ251bWJlcicgJiYgTnVtYmVyLmlzRmluaXRlKHNhdmVkLmNvaW5zKSkge1xuICAgICAgdGhpcy5jb2lucyA9IE1hdGgubWF4KDAsIE1hdGgucm91bmQoc2F2ZWQuY29pbnMpKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBzYXZlZC5yZXB1dGF0aW9uID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUoc2F2ZWQucmVwdXRhdGlvbikpIHtcbiAgICAgIHRoaXMucmVwdXRhdGlvbiA9IE1hdGgubWF4KDAsIE1hdGgucm91bmQoc2F2ZWQucmVwdXRhdGlvbikpO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIHNhdmVkLnllYXIgPT09ICdudW1iZXInICYmIE51bWJlci5pc0Zpbml0ZShzYXZlZC55ZWFyKSkge1xuICAgICAgdGhpcy55ZWFyID0gTWF0aC5tYXgoMTM4NywgTWF0aC5yb3VuZChzYXZlZC55ZWFyKSk7XG4gICAgfVxuICAgIGlmIChzYXZlZC5zZWFzb24gPT09ICdrdXNpJyB8fCBzYXZlZC5zZWFzb24gPT09ICdrYXNrYXppJykge1xuICAgICAgdGhpcy5zZWFzb24gPSBzYXZlZC5zZWFzb247XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygc2F2ZWQuc2Vhc29uVGltZXIgPT09ICdudW1iZXInICYmIE51bWJlci5pc0Zpbml0ZShzYXZlZC5zZWFzb25UaW1lcikpIHtcbiAgICAgIHRoaXMuc2Vhc29uVGltZXIgPSBNYXRoLm1heCgwLCBNYXRoLm1pbih0aGlzLnNlYXNvbkxlbmd0aCAtIDAuMSwgc2F2ZWQuc2Vhc29uVGltZXIpKTtcbiAgICB9XG4gICAgaWYgKHNhdmVkLnVwZ3JhZGVzICYmIHR5cGVvZiBzYXZlZC51cGdyYWRlcyA9PT0gJ29iamVjdCcpIHtcbiAgICAgIHRoaXMudXBncmFkZXMgPSB7XG4gICAgICAgIHdhcmVob3VzZTogTWF0aC5tYXgoMSwgTWF0aC5taW4oMywgTnVtYmVyKHNhdmVkLnVwZ3JhZGVzLndhcmVob3VzZSkgfHwgMSkpLFxuICAgICAgICBsaWdodGhvdXNlOiBNYXRoLm1heCgxLCBNYXRoLm1pbigzLCBOdW1iZXIoc2F2ZWQudXBncmFkZXMubGlnaHRob3VzZSkgfHwgMSkpLFxuICAgICAgICBzaGlwd3JpZ2h0OiBNYXRoLm1heCgxLCBNYXRoLm1pbigzLCBOdW1iZXIoc2F2ZWQudXBncmFkZXMuc2hpcHdyaWdodCkgfHwgMSkpLFxuICAgICAgfTtcbiAgICB9XG4gICAgaWYgKHNhdmVkLmJlYWNvbnMgJiYgdHlwZW9mIHNhdmVkLmJlYWNvbnMgPT09ICdvYmplY3QnKSB7XG4gICAgICBmb3IgKGNvbnN0IGsgb2YgWydraWx3YScsICdtb21iYXNhJywgJ3NvZmFsYSddIGFzIFBvcnRJZFtdKSB7XG4gICAgICAgIGNvbnN0IHZhbCA9IHNhdmVkLmJlYWNvbnNba107XG4gICAgICAgIGlmICh0eXBlb2YgdmFsID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUodmFsKSkge1xuICAgICAgICAgIHRoaXMuYmVhY29uc1trXSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdmFsKSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKEFycmF5LmlzQXJyYXkoc2F2ZWQuZGhvd3MpICYmIHNhdmVkLmRob3dzLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuZGhvd3MgPSBzYXZlZC5kaG93cy5tYXAoKGQpID0+ICh7XG4gICAgICAgIC4uLmQsXG4gICAgICAgIHN0YXR1czogZC5zdGF0dXMgPT09ICdzdG9ybScgPyAnc2FpbGluZycgOiBkLnN0YXR1cyxcbiAgICAgIH0pKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBzYXZlZC52b3lhZ2VzQ29tcGxldGVkVG90YWwgPT09ICdudW1iZXInKSB7XG4gICAgICB0aGlzLnZveWFnZXNDb21wbGV0ZWRUb3RhbCA9IE1hdGgubWF4KDAsIHNhdmVkLnZveWFnZXNDb21wbGV0ZWRUb3RhbCk7XG4gICAgfVxuICAgIGlmIChBcnJheS5pc0FycmF5KHNhdmVkLnNlZW5Db25jZXB0cykpIHtcbiAgICAgIHRoaXMuc2VlbkNvbmNlcHRzID0gbmV3IFNldChzYXZlZC5zZWVuQ29uY2VwdHMpO1xuICAgIH1cbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IC0xO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuYWN0aXZlU3Rvcm0gPSBudWxsO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBnZXRTbmFwc2hvdCgpOiBTaW1TbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBjb2luczogTWF0aC5yb3VuZCh0aGlzLmNvaW5zKSxcbiAgICAgIHJlcHV0YXRpb246IE1hdGgucm91bmQodGhpcy5yZXB1dGF0aW9uKSxcbiAgICAgIHllYXI6IHRoaXMueWVhcixcbiAgICAgIHNlYXNvbjogdGhpcy5zZWFzb24sXG4gICAgICBzZWFzb25UaW1lcjogdGhpcy5zZWFzb25UaW1lcixcbiAgICAgIHNlYXNvbkxlbmd0aDogdGhpcy5zZWFzb25MZW5ndGgsXG4gICAgICBzcGVlZE11bHRpcGxpZXI6IHRoaXMuc3BlZWRNdWx0aXBsaWVyLFxuICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCxcbiAgICAgIGJlYWNvbnM6IHsgLi4udGhpcy5iZWFjb25zIH0sXG4gICAgICB1cGdyYWRlczogeyAuLi50aGlzLnVwZ3JhZGVzIH0sXG4gICAgICBkaG93czogdGhpcy5kaG93cy5tYXAoKGQpID0+ICh7IC4uLmQgfSkpLFxuICAgICAgc3Rvcm1zOiB0aGlzLnN0b3Jtcy5tYXAoKHMpID0+ICh7IC4uLnMgfSkpLFxuICAgICAgYWN0aXZlU3Rvcm06IHRoaXMuYWN0aXZlU3Rvcm0gPyB7IC4uLnRoaXMuYWN0aXZlU3Rvcm0gfSA6IG51bGwsXG4gICAgICB2b3lhZ2VzQ29tcGxldGVkVG90YWw6IHRoaXMudm95YWdlc0NvbXBsZXRlZFRvdGFsLFxuICAgICAgYmVzdFdlYWx0aDogTWF0aC5yb3VuZCh0aGlzLmJlc3RXZWFsdGgpLFxuICAgICAgdHV0b3JpYWxTdGVwOiB0aGlzLnR1dG9yaWFsU3RlcCxcbiAgICAgIHNlZW5Db25jZXB0czogQXJyYXkuZnJvbSh0aGlzLnNlZW5Db25jZXB0cyksXG4gICAgfTtcbiAgfVxuXG4gIGVtaXRTdGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICAvKipcbiAgICogUmV0dXJucyBwcmV2YWlsaW5nIHdpbmQgdW5pdCB2ZWN0b3IgaW4gY2hhcnQgY29vcmRpbmF0ZXMgKCt4ID0gRWFzdCwgLXkgPSBOb3J0aCkuXG4gICAqIEt1c2kgKFNXIE1vbnNvb24pOiBibG93cyBOb3J0aGVhc3QgKCt4LCAteSkuXG4gICAqIEthc2themkgKE5FIE1vbnNvb24pOiBibG93cyBTb3V0aHdlc3QgKC14LCAreSkuXG4gICAqL1xuICBnZXRXaW5kVmVjdG9yKCk6IHsgd3g6IG51bWJlcjsgd3k6IG51bWJlciB9IHtcbiAgICBpZiAodGhpcy5zZWFzb24gPT09ICdrdXNpJykge1xuICAgICAgcmV0dXJuIHsgd3g6IDAuNzA3MSwgd3k6IC0wLjcwNzEgfTtcbiAgICB9XG4gICAgcmV0dXJuIHsgd3g6IC0wLjcwNzEsIHd5OiAwLjcwNzEgfTtcbiAgfVxuXG4gIGdldFdpbmRBbGlnbm1lbnQob3JpZ2luSWQ6IFBvcnRJZCwgZGVzdElkOiBQb3J0SWQpOiBXaW5kQWxpZ25tZW50IHtcbiAgICBjb25zdCBhID0gUE9SVFNbb3JpZ2luSWRdO1xuICAgIGNvbnN0IGIgPSBQT1JUU1tkZXN0SWRdO1xuICAgIGNvbnN0IGR4ID0gYi5ueCAtIGEubng7XG4gICAgY29uc3QgZHkgPSBiLm55IC0gYS5ueTtcbiAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGR4LCBkeSkgfHwgMTtcbiAgICBjb25zdCB7IHd4LCB3eSB9ID0gdGhpcy5nZXRXaW5kVmVjdG9yKCk7XG4gICAgY29uc3QgZG90ID0gKGR4IC8gbGVuKSAqIHd4ICsgKGR5IC8gbGVuKSAqIHd5O1xuICAgIGlmIChkb3QgPj0gMC4zMikgcmV0dXJuICd0YWlsd2luZCc7XG4gICAgaWYgKGRvdCA8PSAtMC4zMikgcmV0dXJuICdoZWFkd2luZCc7XG4gICAgcmV0dXJuICdjcm9zc3dpbmQnO1xuICB9XG5cbiAgZ2V0Q2FyZ29NdWx0aXBsaWVyKCk6IG51bWJlciB7XG4gICAgaWYgKHRoaXMudXBncmFkZXMud2FyZWhvdXNlID09PSAzKSByZXR1cm4gMS42NTtcbiAgICBpZiAodGhpcy51cGdyYWRlcy53YXJlaG91c2UgPT09IDIpIHJldHVybiAxLjM7XG4gICAgcmV0dXJuIDEuMDtcbiAgfVxuXG4gIGdldFNhaWxXZWFyTXVsdGlwbGllcigpOiBudW1iZXIge1xuICAgIGlmICh0aGlzLnVwZ3JhZGVzLnNoaXB3cmlnaHQgPT09IDMpIHJldHVybiAwLjU1O1xuICAgIGlmICh0aGlzLnVwZ3JhZGVzLnNoaXB3cmlnaHQgPT09IDIpIHJldHVybiAwLjc1O1xuICAgIHJldHVybiAxLjA7XG4gIH1cblxuICBnZXRBdmVyYWdlU3dhaGlsaUJlYWNvbigpOiBudW1iZXIge1xuICAgIHJldHVybiAodGhpcy5iZWFjb25zLmtpbHdhICsgdGhpcy5iZWFjb25zLm1vbWJhc2EgKyB0aGlzLmJlYWNvbnMuc29mYWxhKSAvIDM7XG4gIH1cblxuICBwcmV2aWV3Vm95YWdlKFxuICAgIG9yaWdpbklkOiBQb3J0SWQsXG4gICAgZGVzdElkOiBQb3J0SWQsXG4gICAgZ29vZElkOiBHb29kSWQsXG4gICAgcmF0aW9uTGV2ZWw6IFJhdGlvbkxldmVsLFxuICAgIGRob3dTYWlsRHVyYWJpbGl0eSA9IDEwMFxuICApOiBWb3lhZ2VQcmV2aWV3IHtcbiAgICBjb25zdCBhID0gUE9SVFNbb3JpZ2luSWRdO1xuICAgIGNvbnN0IGIgPSBQT1JUU1tkZXN0SWRdO1xuICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGIubnggLSBhLm54LCBiLm55IC0gYS5ueSk7XG4gICAgY29uc3Qgd2luZEFsaWdubWVudCA9IHRoaXMuZ2V0V2luZEFsaWdubWVudChvcmlnaW5JZCwgZGVzdElkKTtcblxuICAgIGxldCBzcGVlZEZhY3RvciA9IDEuMDtcbiAgICBpZiAod2luZEFsaWdubWVudCA9PT0gJ3RhaWx3aW5kJykgc3BlZWRGYWN0b3IgPSAxLjQyO1xuICAgIGVsc2UgaWYgKHdpbmRBbGlnbm1lbnQgPT09ICdoZWFkd2luZCcpIHNwZWVkRmFjdG9yID0gMC41ODtcblxuICAgIGNvbnN0IHNhaWxGYWN0b3IgPSAwLjc1ICsgMC4yNSAqIChkaG93U2FpbER1cmFiaWxpdHkgLyAxMDApO1xuICAgIGNvbnN0IGJhc2VTZWNvbmRzID0gOSArIGRpc3QgKiAyNjtcbiAgICBjb25zdCBkdXJhdGlvblNlYyA9IE1hdGgubWF4KDcsIE1hdGgucm91bmQoKGJhc2VTZWNvbmRzIC8gKHNwZWVkRmFjdG9yICogc2FpbEZhY3RvcikpICogMTApIC8gMTApO1xuXG4gICAgY29uc3QgY2FyZ29Vbml0cyA9IHRoaXMuZ2V0Q2FyZ29NdWx0aXBsaWVyKCk7XG4gICAgY29uc3QgYnV5Q29zdCA9IE1hdGgucm91bmQoYS5idXlQcmljZXNbZ29vZElkXSAqIGNhcmdvVW5pdHMpO1xuICAgIGNvbnN0IHJhdGlvbkNvc3QgPSByYXRpb25MZXZlbCA9PT0gJ2dlbmVyb3VzJyA/IDE4IDogNjtcbiAgICBjb25zdCBleHBlY3RlZFJldmVudWUgPSBNYXRoLnJvdW5kKGIuc2VsbFByaWNlc1tnb29kSWRdICogY2FyZ29Vbml0cyk7XG4gICAgY29uc3QgZXN0aW1hdGVkUHJvZml0ID0gZXhwZWN0ZWRSZXZlbnVlIC0gYnV5Q29zdCAtIHJhdGlvbkNvc3Q7XG5cbiAgICAvLyBTdG9ybSByaXNrIGRlcGVuZHMgb24gZGlzdGFuY2UsIHdpbmQgYWxpZ25tZW50LCBsaWdodGhvdXNlIGxldmVsLCBhbmQgU3dhaGlsaSBiZWFjb24gYnJpZ2h0bmVzc1xuICAgIGxldCByaXNrID0gMTAgKyBkaXN0ICogMjQ7XG4gICAgaWYgKHdpbmRBbGlnbm1lbnQgPT09ICdoZWFkd2luZCcpIHJpc2sgKz0gMjI7XG4gICAgZWxzZSBpZiAod2luZEFsaWdubWVudCA9PT0gJ3RhaWx3aW5kJykgcmlzayAtPSA4O1xuICAgIGNvbnN0IGF2Z0JlYWNvbiA9IHRoaXMuZ2V0QXZlcmFnZVN3YWhpbGlCZWFjb24oKTtcbiAgICBpZiAoYXZnQmVhY29uIDwgNDUpIHJpc2sgKz0gMTg7XG4gICAgZWxzZSBpZiAoYXZnQmVhY29uID49IDcwKSByaXNrIC09IDg7XG4gICAgcmlzayAtPSAodGhpcy51cGdyYWRlcy5saWdodGhvdXNlIC0gMSkgKiA3O1xuICAgIGlmIChkaG93U2FpbER1cmFiaWxpdHkgPCA1MCkgcmlzayArPSAxMjtcbiAgICBjb25zdCBzdG9ybVJpc2tQY3QgPSBNYXRoLm1heCg1LCBNYXRoLm1pbig3OCwgTWF0aC5yb3VuZChyaXNrKSkpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIG9yaWdpbklkLFxuICAgICAgZGVzdElkLFxuICAgICAgZ29vZElkLFxuICAgICAgcmF0aW9uTGV2ZWwsXG4gICAgICB3aW5kQWxpZ25tZW50LFxuICAgICAgZHVyYXRpb25TZWMsXG4gICAgICBjYXJnb1VuaXRzLFxuICAgICAgYnV5Q29zdCxcbiAgICAgIHJhdGlvbkNvc3QsXG4gICAgICBleHBlY3RlZFJldmVudWUsXG4gICAgICBlc3RpbWF0ZWRQcm9maXQsXG4gICAgICBzdG9ybVJpc2tQY3QsXG4gICAgICBjYW5BZmZvcmQ6IHRoaXMuY29pbnMgPj0gYnV5Q29zdCArIHJhdGlvbkNvc3QsXG4gICAgfTtcbiAgfVxuXG4gIGRpc3BhdGNoRGhvdyhcbiAgICBkaG93SWQ6IHN0cmluZyxcbiAgICBkZXN0SWQ6IFBvcnRJZCxcbiAgICBnb29kSWQ6IEdvb2RJZCxcbiAgICByYXRpb25MZXZlbDogUmF0aW9uTGV2ZWxcbiAgKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZGhvdyA9IHRoaXMuZGhvd3MuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGhvd0lkKTtcbiAgICBpZiAoIWRob3cgfHwgZGhvdy5zdGF0dXMgIT09ICdkb2NrZWQnIHx8IGRob3cucG9ydElkID09PSBkZXN0SWQpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IHByZXZpZXcgPSB0aGlzLnByZXZpZXdWb3lhZ2UoXG4gICAgICBkaG93LnBvcnRJZCxcbiAgICAgIGRlc3RJZCxcbiAgICAgIGdvb2RJZCxcbiAgICAgIHJhdGlvbkxldmVsLFxuICAgICAgZGhvdy5zYWlsRHVyYWJpbGl0eVxuICAgICk7XG4gICAgY29uc3QgdG90YWxDb3N0ID0gcHJldmlldy5idXlDb3N0ICsgcHJldmlldy5yYXRpb25Db3N0O1xuICAgIGlmICh0aGlzLmNvaW5zIDwgdG90YWxDb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYE5lZWQgJHt0b3RhbENvc3R9IERpbmFycyB0byBsb2FkIGNhcmdvICYgZnJlc2ggd2F0ZXIhYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5jb2lucyAtPSB0b3RhbENvc3Q7XG4gICAgZGhvdy5zdGF0dXMgPSAnc2FpbGluZyc7XG4gICAgZGhvdy5vcmlnaW5JZCA9IGRob3cucG9ydElkO1xuICAgIGRob3cuZGVzdElkID0gZGVzdElkO1xuICAgIGRob3cucHJvZ3Jlc3MgPSAwO1xuICAgIGRob3cudm95YWdlRHVyYXRpb24gPSBwcmV2aWV3LmR1cmF0aW9uU2VjO1xuICAgIGRob3cuY2FyZ28gPSBnb29kSWQ7XG4gICAgZGhvdy5jYXJnb1VuaXRzID0gcHJldmlldy5jYXJnb1VuaXRzO1xuICAgIGRob3cuY2FyZ29Db3N0UGFpZCA9IHRvdGFsQ29zdDtcbiAgICBkaG93LmV4cGVjdGVkUmV2ZW51ZSA9IHByZXZpZXcuZXhwZWN0ZWRSZXZlbnVlO1xuICAgIGRob3cucmF0aW9uTGV2ZWwgPSByYXRpb25MZXZlbDtcbiAgICBkaG93LndhdGVyID0gcmF0aW9uTGV2ZWwgPT09ICdnZW5lcm91cycgPyAxMDAgOiA3ODtcbiAgICBkaG93LndpbmRBbGlnbm1lbnQgPSBwcmV2aWV3LndpbmRBbGlnbm1lbnQ7XG4gICAgZGhvdy5zdG9ybUNoZWNrZWQgPSBmYWxzZTtcbiAgICBpZiAocmF0aW9uTGV2ZWwgPT09ICdnZW5lcm91cycpIHtcbiAgICAgIGRob3cubW9yYWxlID0gTWF0aC5taW4oMTAwLCBkaG93Lm1vcmFsZSArIDEwKTtcbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIGludGVyYWN0aXZlIHR1dG9yaWFsIGlmIG9uIHN0ZXAgMiAoZGlzcGF0Y2ggZmlyc3QgZGhvdylcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMztcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdkZXBhcnQnKTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAndG9hc3QnLFxuICAgICAgYCR7ZGhvdy5uYW1lfSBzYWlsZWQgZm9yICR7UE9SVFNbZGVzdElkXS5uYW1lfSB3aXRoICR7R09PRFNbZ29vZElkXS5uYW1lfSFgXG4gICAgKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcmVwYWlyRGhvdyhkaG93SWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGRob3cgPSB0aGlzLmRob3dzLmZpbmQoKGQpID0+IGQuaWQgPT09IGRob3dJZCk7XG4gICAgaWYgKCFkaG93IHx8IGRob3cuc3RhdHVzICE9PSAnZG9ja2VkJyB8fCBkaG93LnNhaWxEdXJhYmlsaXR5ID49IDEwMCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG1pc3NpbmcgPSAxMDAgLSBkaG93LnNhaWxEdXJhYmlsaXR5O1xuICAgIGNvbnN0IGNvc3QgPSB0aGlzLnVwZ3JhZGVzLnNoaXB3cmlnaHQgPj0gMyA/IDAgOiBNYXRoLm1heCgxMCwgTWF0aC5yb3VuZChtaXNzaW5nICogMC40NSkpO1xuICAgIGlmICh0aGlzLmNvaW5zIDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7Y29zdH0gRGluYXJzIHRvIHN0aXRjaCBsYXRlZW4gc2FpbHMuYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuY29pbnMgLT0gY29zdDtcbiAgICBkaG93LnNhaWxEdXJhYmlsaXR5ID0gMTAwO1xuICAgIGRob3cubW9yYWxlID0gTWF0aC5taW4oMTAwLCBkaG93Lm1vcmFsZSArIDYpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VwZ3JhZGUnKTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAndG9hc3QnLFxuICAgICAgY29zdCA9PT0gMFxuICAgICAgICA/IGAke2Rob3cubmFtZX0gc2FpbHMgcmVwYWlyZWQgZnJlZSBhdCBTaGlwd3JpZ2h0IERvY2tzIWBcbiAgICAgICAgOiBgJHtkaG93Lm5hbWV9IHNhaWxzIHJlcGFpcmVkIGZvciAke2Nvc3R9IERpbmFycy5gXG4gICAgKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcmVsaWdodEJlYWNvbihwb3J0SWQ6IFBvcnRJZCk6IGJvb2xlYW4ge1xuICAgIGlmICghUE9SVFNbcG9ydElkXS5oYXNCZWFjb24pIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5iZWFjb25zW3BvcnRJZF0gPj0gOTUpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5jb2lucyA8IEJFQUNPTl9SRUxJR0hUX0NPU1QpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAke0JFQUNPTl9SRUxJR0hUX0NPU1R9IERpbmFycyBmb3IgYmVhY29uIG9pbCAmIHJlc2luLmApO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLmNvaW5zIC09IEJFQUNPTl9SRUxJR0hUX0NPU1Q7XG4gICAgdGhpcy5iZWFjb25zW3BvcnRJZF0gPSAxMDA7XG4gICAgdGhpcy55ZWFyQmVhY29uc0xpdCArPSAxO1xuICAgIHRoaXMucmVwdXRhdGlvbiA9IE1hdGgubWluKDk5OSwgdGhpcy5yZXB1dGF0aW9uICsgMik7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVhY29uJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke1BPUlRTW3BvcnRJZF0ubmFtZX0gQ29yYWwtU3RvbmUgQmVhY29uIHJlbGl0IWApO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICByZWxpZ2h0QWxsRGltQmVhY29ucygpOiBib29sZWFuIHtcbiAgICBjb25zdCBkaW1Qb3J0cyA9IChbJ2tpbHdhJywgJ21vbWJhc2EnLCAnc29mYWxhJ10gYXMgUG9ydElkW10pLmZpbHRlcihcbiAgICAgIChwKSA9PiB0aGlzLmJlYWNvbnNbcF0gPCA3NVxuICAgICk7XG4gICAgaWYgKGRpbVBvcnRzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGxldCBsaXRBbnkgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgZGltUG9ydHMpIHtcbiAgICAgIGlmICh0aGlzLmNvaW5zID49IEJFQUNPTl9SRUxJR0hUX0NPU1QpIHtcbiAgICAgICAgdGhpcy5jb2lucyAtPSBCRUFDT05fUkVMSUdIVF9DT1NUO1xuICAgICAgICB0aGlzLmJlYWNvbnNbcF0gPSAxMDA7XG4gICAgICAgIHRoaXMueWVhckJlYWNvbnNMaXQgKz0gMTtcbiAgICAgICAgbGl0QW55ID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGxpdEFueSkge1xuICAgICAgdGhpcy5yZXB1dGF0aW9uID0gTWF0aC5taW4oOTk5LCB0aGlzLnJlcHV0YXRpb24gKyAzKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlYWNvbicpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdDb2FzdGFsIENvcmFsLVN0b25lIEJlYWNvbnMgcmVsaXQhJyk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYE5lZWQgJHtCRUFDT05fUkVMSUdIVF9DT1NUfSBEaW5hcnMgdG8gcmVsaWdodCBhIGJlYWNvbi5gKTtcbiAgICB9XG4gICAgcmV0dXJuIGxpdEFueTtcbiAgfVxuXG4gIGJ1eVVwZ3JhZGUoa2V5OiAnd2FyZWhvdXNlJyB8ICdsaWdodGhvdXNlJyB8ICdzaGlwd3JpZ2h0Jyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGRlZiA9IFVQR1JBREVTLmZpbmQoKHUpID0+IHUua2V5ID09PSBrZXkpO1xuICAgIGlmICghZGVmKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY3VycmVudEx2ID0gdGhpcy51cGdyYWRlc1trZXldO1xuICAgIGlmIChjdXJyZW50THYgPj0gZGVmLm1heExldmVsKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IGRlZi5jb3N0c1tjdXJyZW50THYgLSAxXTtcbiAgICBpZiAodGhpcy5jb2lucyA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAke2Nvc3R9IERpbmFycyBmb3IgJHtkZWYubmFtZX0gTHYgJHtjdXJyZW50THYgKyAxfS5gKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5jb2lucyAtPSBjb3N0O1xuICAgIHRoaXMudXBncmFkZXNba2V5XSA9IGN1cnJlbnRMdiArIDE7XG4gICAgdGhpcy5yZXB1dGF0aW9uICs9IDE1O1xuXG4gICAgaWYgKGtleSA9PT0gJ3NoaXB3cmlnaHQnKSB7XG4gICAgICBjb25zdCBpZHggPSB0aGlzLnVwZ3JhZGVzLnNoaXB3cmlnaHQgLSAyO1xuICAgICAgY29uc3QgbmV3TmFtZSA9IEVYVFJBX0RIT1dfTkFNRVNbaWR4XSA/PyBgU3dhaGlsaSBWb3lhZ2VyICR7dGhpcy5kaG93cy5sZW5ndGggKyAxfWA7XG4gICAgICB0aGlzLmRob3dzLnB1c2godGhpcy5jcmVhdGVEaG93KGBkaG93LSR7dGhpcy5kaG93cy5sZW5ndGggKyAxfWAsIG5ld05hbWUsICdraWx3YScpKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgU2hpcHdyaWdodCBidWlsdCBuZXcgZGhvdzogJHtuZXdOYW1lfSBhdCBLaWx3YSFgKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2RlZi5uYW1lfSB1cGdyYWRlZCB0byBMZXZlbCAke2N1cnJlbnRMdiArIDF9IWApO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VwZ3JhZGUnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcmVzb2x2ZVN0b3JtQ2hvaWNlKGNob2ljZTogJ3JlZWYnIHwgJ3JhbGx5JyB8ICdwaWxvdCcpOiB2b2lkIHtcbiAgICBjb25zdCBldnQgPSB0aGlzLmFjdGl2ZVN0b3JtO1xuICAgIGlmICghZXZ0KSByZXR1cm47XG4gICAgY29uc3QgZGhvdyA9IHRoaXMuZGhvd3MuZmluZCgoZCkgPT4gZC5pZCA9PT0gZXZ0LmRob3dJZCk7XG4gICAgdGhpcy5hY3RpdmVTdG9ybSA9IG51bGw7XG5cbiAgICBpZiAoIWRob3cpIHtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgZGhvdy5zdGF0dXMgPSAnc2FpbGluZyc7XG4gICAgdGhpcy55ZWFyU3Rvcm1zU3Vydml2ZWQgKz0gMTtcblxuICAgIGlmIChjaG9pY2UgPT09ICdyZWVmJykge1xuICAgICAgLy8gUmVlZmluZyBsYXRlZW4gc2FpbCBwcm90ZWN0cyBodWxsICYgY2FyZ28sIHNtYWxsIGRlbGF5XG4gICAgICBkaG93LnZveWFnZUR1cmF0aW9uICs9IDQuNTtcbiAgICAgIGRob3cuc2FpbER1cmFiaWxpdHkgPSBNYXRoLm1heCgyNSwgZGhvdy5zYWlsRHVyYWJpbGl0eSAtIDgpO1xuICAgICAgZGhvdy53YXRlciA9IE1hdGgubWF4KDE1LCBkaG93LndhdGVyIC0gMTApO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2Rob3cubmFtZX0gcmVlZmVkIGl0cyBsYXRlZW4gc2FpbCBhbmQgcm9kZSBvdXQgdGhlIHNxdWFsbCBzYWZlbHkhYCk7XG4gICAgfSBlbHNlIGlmIChjaG9pY2UgPT09ICdyYWxseScpIHtcbiAgICAgIC8vIEV4dHJhIHdhdGVyIHJhdGlvbnMgcmFsbHkgY3JldyB0byBrZWVwIGZ1bGwgc3BlZWRcbiAgICAgIGRob3cud2F0ZXIgPSBNYXRoLm1heCgxMCwgZGhvdy53YXRlciAtIDI2KTtcbiAgICAgIGRob3cubW9yYWxlID0gTWF0aC5taW4oMTAwLCBkaG93Lm1vcmFsZSArIDE0KTtcbiAgICAgIGRob3cuc2FpbER1cmFiaWxpdHkgPSBNYXRoLm1heCgyMCwgZGhvdy5zYWlsRHVyYWJpbGl0eSAtIDE2KTtcbiAgICAgIGlmIChkaG93LndhdGVyIDw9IDE1KSB7XG4gICAgICAgIC8vIE1pbm9yIGNhcmdvIGRhbWFnZSBpZiB3YXRlciBnb3QgdG9vIGxvd1xuICAgICAgICBkaG93LmV4cGVjdGVkUmV2ZW51ZSA9IE1hdGgucm91bmQoZGhvdy5leHBlY3RlZFJldmVudWUgKiAwLjg4KTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2Rob3cubmFtZX0gcHVzaGVkIHRocm91Z2ggb24gbG93IHdhdGVyIFx1MjAxNCBzbGlnaHQgY2FyZ28gbG9zcy5gKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtkaG93Lm5hbWV9J3MgY3JldyByYWxsaWVkIHdpdGggZXh0cmEgd2F0ZXIgYW5kIGhlbGQgY291cnNlIWApO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoY2hvaWNlID09PSAncGlsb3QnKSB7XG4gICAgICBjb25zdCBwaWxvdENvc3QgPSB0aGlzLnVwZ3JhZGVzLmxpZ2h0aG91c2UgPj0gMyA/IDE1IDogMzA7XG4gICAgICBpZiAodGhpcy5jb2lucyA+PSBwaWxvdENvc3QpIHtcbiAgICAgICAgdGhpcy5jb2lucyAtPSBwaWxvdENvc3Q7XG4gICAgICAgIGRob3cubW9yYWxlID0gTWF0aC5taW4oMTAwLCBkaG93Lm1vcmFsZSArIDEyKTtcbiAgICAgICAgdGhpcy5yZXB1dGF0aW9uICs9IDU7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlYWNvbicpO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYEhhcmJvciBwaWxvdCAmIGJlYWNvbiBmbGFyZXMgZ3VpZGVkICR7ZGhvdy5uYW1lfSBzYWZlbHkgdGhyb3VnaCFgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGRob3cudm95YWdlRHVyYXRpb24gKz0gNTtcbiAgICAgICAgZGhvdy5leHBlY3RlZFJldmVudWUgPSBNYXRoLnJvdW5kKGRob3cuZXhwZWN0ZWRSZXZlbnVlICogMC44NSk7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTm90IGVub3VnaCBEaW5hcnMgZm9yIHBpbG90IFx1MjAxNCAke2Rob3cubmFtZX0gZHJpZnRlZCBzbGlnaHRseSBvZmYgY291cnNlLmApO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIGFkdmFuY2VUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPCAwKSByZXR1cm47XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID49IDMpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gLTE7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwICs9IDE7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHNraXBUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IC0xO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHRvZ2dsZVNwZWVkKCk6IHZvaWQge1xuICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gdGhpcy5zcGVlZE11bHRpcGxpZXIgPT09IDEgPyAyIDogMTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQ29uY2VwdE9uY2UoaWQ6IENvbmNlcHRJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNlZW5Db25jZXB0cy5oYXMoaWQpKSByZXR1cm47XG4gICAgdGhpcy5zZWVuQ29uY2VwdHMuYWRkKGlkKTtcbiAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdjb25jZXB0VHJpZ2dlcicsIGlkKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBEZXRlcm1pbmlzdGljIHNpbXVsYXRpb24gc3RlcCBpbiBzZWNvbmRzLlxuICAgKi9cbiAgc3RlcChyYXdEdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5hY3RpdmVTdG9ybSkgcmV0dXJuO1xuXG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihyYXdEdCwgMC4yNSkgKiB0aGlzLnNwZWVkTXVsdGlwbGllcjtcbiAgICBpZiAoZHQgPD0gMCkgcmV0dXJuO1xuXG4gICAgLy8gMS4gQWR2YW5jZSBNb25zb29uIENsb2NrXG4gICAgdGhpcy5zZWFzb25UaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy5zZWFzb25UaW1lciA+PSB0aGlzLnNlYXNvbkxlbmd0aCkge1xuICAgICAgdGhpcy5zZWFzb25UaW1lciAtPSB0aGlzLnNlYXNvbkxlbmd0aDtcbiAgICAgIGlmICh0aGlzLnNlYXNvbiA9PT0gJ2t1c2knKSB7XG4gICAgICAgIHRoaXMuc2Vhc29uID0gJ2thc2themknO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICd3aW5kX3NoaWZ0Jyk7XG4gICAgICAgIHRoaXMuZW1pdCgnd2luZFNoaWZ0ZWQnLCAna2Fza2F6aScpO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0thc2themkgKE5vcnRoZWFzdCBNb25zb29uKSBiZWdpbnMgXHUyMDE0IHdpbmRzIG5vdyBibG93IHRvd2FyZCBTd2FoaWxpIENvYXN0IScpO1xuICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0T25jZSgnd2luZF9yZXZlcnNhbCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gQ29tcGxldGVkIGZ1bGwgeWVhciAoS3VzaSArIEthc2themkpIC0+IEFubnVhbCBNb25zb29uIEFycml2YWwgRmFpciFcbiAgICAgICAgdGhpcy5zZWFzb24gPSAna3VzaSc7XG4gICAgICAgIHRoaXMudHJpZ2dlckFubnVhbEZhaXIoKTtcbiAgICAgICAgdGhpcy55ZWFyICs9IDE7XG4gICAgICAgIHRoaXMuZW1pdCgnd2luZFNoaWZ0ZWQnLCAna3VzaScpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIERlY2F5IFN3YWhpbGkgQ29yYWwtU3RvbmUgQmVhY29uc1xuICAgIGNvbnN0IGJlYWNvbkRlY2F5UmF0ZSA9XG4gICAgICB0aGlzLnVwZ3JhZGVzLmxpZ2h0aG91c2UgPT09IDMgPyAwLjQyIDogdGhpcy51cGdyYWRlcy5saWdodGhvdXNlID09PSAyID8gMC42NSA6IDEuMDU7XG4gICAgbGV0IGFueURpbSA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgcGlkIG9mIFsna2lsd2EnLCAnbW9tYmFzYScsICdzb2ZhbGEnXSBhcyBQb3J0SWRbXSkge1xuICAgICAgdGhpcy5iZWFjb25zW3BpZF0gPSBNYXRoLm1heCgwLCB0aGlzLmJlYWNvbnNbcGlkXSAtIGJlYWNvbkRlY2F5UmF0ZSAqIGR0KTtcbiAgICAgIGlmICh0aGlzLmJlYWNvbnNbcGlkXSA8IDQwKSBhbnlEaW0gPSB0cnVlO1xuICAgIH1cbiAgICBpZiAoYW55RGltICYmIHRoaXMudHV0b3JpYWxTdGVwID09PSAtMSkge1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdE9uY2UoJ2JlYWNvbl9kaW0nKTtcbiAgICB9XG5cbiAgICAvLyAzLiBVcGdyYWRlIHN1Z2dlc3Rpb24gb25jZSBwbGF5ZXIgY2FuIGFmZm9yZCBhbiB1cGdyYWRlXG4gICAgaWYgKHRoaXMuY29pbnMgPj0gNDQwICYmIHRoaXMudHV0b3JpYWxTdGVwID09PSAtMSAmJiB0aGlzLnZveWFnZXNDb21wbGV0ZWRUb3RhbCA+PSAxKSB7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0T25jZSgnaGFyYm9yX3VwZ3JhZGVzJyk7XG4gICAgfVxuXG4gICAgLy8gNC4gU3Bhd24gJiBtb3ZlIG9jZWFuIHN0b3Jtc1xuICAgIHRoaXMuc3Rvcm1TcGF3bkNvb2xkb3duIC09IGR0O1xuICAgIGlmICh0aGlzLnN0b3JtU3Bhd25Db29sZG93biA8PSAwICYmIHRoaXMuc3Rvcm1zLmxlbmd0aCA8IDIpIHtcbiAgICAgIHRoaXMuc3Bhd25TdG9ybSgpO1xuICAgICAgdGhpcy5zdG9ybVNwYXduQ29vbGRvd24gPSAxOCArIHRoaXMucmFuZCgpICogMTQ7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSB0aGlzLnN0b3Jtcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcyA9IHRoaXMuc3Rvcm1zW2ldO1xuICAgICAgcy5ueCArPSBzLnZ4ICogZHQ7XG4gICAgICBzLm55ICs9IHMudnkgKiBkdDtcbiAgICAgIHMudHRsIC09IGR0O1xuICAgICAgaWYgKHMudHRsIDw9IDAgfHwgcy5ueCA8IDAuMjUgfHwgcy5ueCA+IDAuOTIgfHwgcy5ueSA8IDAuMSB8fCBzLm55ID4gMC45Mikge1xuICAgICAgICB0aGlzLnN0b3Jtcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gVXBkYXRlIHNhaWxpbmcgZGhvd3NcbiAgICBjb25zdCBzYWlsV2Vhck11bHQgPSB0aGlzLmdldFNhaWxXZWFyTXVsdGlwbGllcigpO1xuICAgIGZvciAoY29uc3QgZGhvdyBvZiB0aGlzLmRob3dzKSB7XG4gICAgICBpZiAoZGhvdy5zdGF0dXMgIT09ICdzYWlsaW5nJykgY29udGludWU7XG5cbiAgICAgIC8vIER5bmFtaWMgd2luZCBhbGlnbm1lbnQgZHVyaW5nIGNyb3NzaW5nXG4gICAgICBjb25zdCBsaXZlQWxpZ24gPSB0aGlzLmdldFdpbmRBbGlnbm1lbnQoZGhvdy5vcmlnaW5JZCwgZGhvdy5kZXN0SWQpO1xuICAgICAgZGhvdy53aW5kQWxpZ25tZW50ID0gbGl2ZUFsaWduO1xuICAgICAgY29uc3QgbGl2ZVJhdGUgPSBsaXZlQWxpZ24gPT09ICd0YWlsd2luZCcgPyAxLjE1IDogbGl2ZUFsaWduID09PSAnaGVhZHdpbmQnID8gMC43MiA6IDAuOTU7XG5cbiAgICAgIGRob3cucHJvZ3Jlc3MgKz0gKGR0ICogbGl2ZVJhdGUpIC8gTWF0aC5tYXgoNSwgZGhvdy52b3lhZ2VEdXJhdGlvbik7XG5cbiAgICAgIC8vIERyYWluIHdhdGVyICYgc2FpbCBkdXJhYmlsaXR5XG4gICAgICBjb25zdCB3YXRlckRyYWluID0gKGxpdmVBbGlnbiA9PT0gJ2hlYWR3aW5kJyA/IDIuNiA6IDEuMzUpICogZHQ7XG4gICAgICBkaG93LndhdGVyID0gTWF0aC5tYXgoMCwgZGhvdy53YXRlciAtIHdhdGVyRHJhaW4pO1xuICAgICAgY29uc3Qgc2FpbERyYWluID0gKGxpdmVBbGlnbiA9PT0gJ2hlYWR3aW5kJyA/IDEuNTUgOiAwLjYyKSAqIHNhaWxXZWFyTXVsdCAqIGR0O1xuICAgICAgZGhvdy5zYWlsRHVyYWJpbGl0eSA9IE1hdGgubWF4KDEwLCBkaG93LnNhaWxEdXJhYmlsaXR5IC0gc2FpbERyYWluKTtcblxuICAgICAgaWYgKGRob3cud2F0ZXIgPCAyMCkge1xuICAgICAgICBkaG93Lm1vcmFsZSA9IE1hdGgubWF4KDI1LCBkaG93Lm1vcmFsZSAtIDMuMCAqIGR0KTtcbiAgICAgIH1cblxuICAgICAgLy8gTWlkLXZveWFnZSBzdG9ybSBlbmNvdW50ZXIgY2hlY2tcbiAgICAgIGlmICghZGhvdy5zdG9ybUNoZWNrZWQgJiYgZGhvdy5wcm9ncmVzcyA+PSAwLjQyICYmIGRob3cucHJvZ3Jlc3MgPD0gMC42NSkge1xuICAgICAgICBkaG93LnN0b3JtQ2hlY2tlZCA9IHRydWU7XG4gICAgICAgIGNvbnN0IHBvcyA9IHRoaXMuZ2V0RGhvd0NoYXJ0UG9zKGRob3cpO1xuICAgICAgICBjb25zdCBuZWFyU3Rvcm0gPSB0aGlzLnN0b3Jtcy5zb21lKFxuICAgICAgICAgIChzdCkgPT4gTWF0aC5oeXBvdChzdC5ueCAtIHBvcy5ueCwgc3QubnkgLSBwb3MubnkpIDwgc3QucmFkaXVzICsgMC4xXG4gICAgICAgICk7XG4gICAgICAgIGNvbnN0IGF2Z0JlYWNvbiA9IHRoaXMuZ2V0QXZlcmFnZVN3YWhpbGlCZWFjb24oKTtcbiAgICAgICAgbGV0IGNoYW5jZSA9IG5lYXJTdG9ybSA/IDAuNTUgOiAwLjE0O1xuICAgICAgICBpZiAobGl2ZUFsaWduID09PSAnaGVhZHdpbmQnKSBjaGFuY2UgKz0gMC4yO1xuICAgICAgICBpZiAoYXZnQmVhY29uIDwgNDUpIGNoYW5jZSArPSAwLjE2O1xuICAgICAgICBjaGFuY2UgLT0gKHRoaXMudXBncmFkZXMubGlnaHRob3VzZSAtIDEpICogMC4wNTtcblxuICAgICAgICAvLyBBdm9pZCB0cmlnZ2VyaW5nIGEgc3Rvcm0gYmVmb3JlIHR1dG9yaWFsIGNvbXBsZXRlcyBzbyBvbmJvYXJkaW5nIHN0YXlzIHNtb290aFxuICAgICAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IC0xICYmIHRoaXMucmFuZCgpIDwgY2hhbmNlKSB7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyU3Rvcm1TY3JhbWJsZShkaG93KTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBBcnJpdmFsIVxuICAgICAgaWYgKGRob3cucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICB0aGlzLmNvbXBsZXRlVm95YWdlKGRob3cpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuYmVzdFdlYWx0aCA9IE1hdGgubWF4KHRoaXMuYmVzdFdlYWx0aCwgdGhpcy5jb2lucyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TdG9ybSgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHd4LCB3eSB9ID0gdGhpcy5nZXRXaW5kVmVjdG9yKCk7XG4gICAgY29uc3QgbnggPSAwLjQ1ICsgdGhpcy5yYW5kKCkgKiAwLjM0O1xuICAgIGNvbnN0IG55ID0gMC4yNiArIHRoaXMucmFuZCgpICogMC40NDtcbiAgICB0aGlzLnN0b3Jtcy5wdXNoKHtcbiAgICAgIGlkOiBgc3Rvcm0tJHt0aGlzLm5leHRTdG9ybU51bSsrfWAsXG4gICAgICBueCxcbiAgICAgIG55LFxuICAgICAgdng6IHd4ICogMC4wMTIsXG4gICAgICB2eTogd3kgKiAwLjAxMixcbiAgICAgIHJhZGl1czogMC4wNjUsXG4gICAgICB0dGw6IDIwICsgdGhpcy5yYW5kKCkgKiAxMCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclN0b3JtU2NyYW1ibGUoZGhvdzogRGhvdyk6IHZvaWQge1xuICAgIGRob3cuc3RhdHVzID0gJ3N0b3JtJztcbiAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgY29uc3QgbmVhckxpdEJlYWNvbiA9IHRoaXMuZ2V0QXZlcmFnZVN3YWhpbGlCZWFjb24oKSA+PSA1MDtcbiAgICBjb25zdCBwaWxvdENvc3QgPSB0aGlzLnVwZ3JhZGVzLmxpZ2h0aG91c2UgPj0gMyA/IDE1IDogMzA7XG4gICAgY29uc3QgZXZ0OiBBY3RpdmVTdG9ybUV2ZW50ID0ge1xuICAgICAgZGhvd0lkOiBkaG93LmlkLFxuICAgICAgZGhvd05hbWU6IGRob3cubmFtZSxcbiAgICAgIGNhcmdvTmFtZTogZGhvdy5jYXJnbyA/IEdPT0RTW2Rob3cuY2FyZ29dLm5hbWUgOiAnQ2FyZ28nLFxuICAgICAgbmVhckxpdEJlYWNvbixcbiAgICAgIHdhdGVyQXZhaWxhYmxlOiBNYXRoLnJvdW5kKGRob3cud2F0ZXIpLFxuICAgICAgc2FpbER1cmFiaWxpdHk6IE1hdGgucm91bmQoZGhvdy5zYWlsRHVyYWJpbGl0eSksXG4gICAgICBjYW5TZW5kUGlsb3Q6IHRoaXMuY29pbnMgPj0gcGlsb3RDb3N0LFxuICAgIH07XG4gICAgdGhpcy5hY3RpdmVTdG9ybSA9IGV2dDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdG9ybScpO1xuICAgIGlmICghdGhpcy5zZWVuQ29uY2VwdHMuaGFzKCdzdG9ybV9zY3JhbWJsZScpKSB7XG4gICAgICB0aGlzLnNlZW5Db25jZXB0cy5hZGQoJ3N0b3JtX3NjcmFtYmxlJyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3Rvcm1TY3JhbWJsZScsIGV2dCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcGxldGVWb3lhZ2UoZGhvdzogRGhvdyk6IHZvaWQge1xuICAgIGNvbnN0IG1vcmFsZUJvbnVzID0gZGhvdy5tb3JhbGUgPj0gODUgPyAxLjA4IDogZGhvdy5tb3JhbGUgPCA1MCA/IDAuODYgOiAxLjA7XG4gICAgY29uc3QgcmV2ZW51ZSA9IE1hdGgucm91bmQoZGhvdy5leHBlY3RlZFJldmVudWUgKiBtb3JhbGVCb251cyk7XG4gICAgY29uc3QgcHJvZml0ID0gcmV2ZW51ZSAtIGRob3cuY2FyZ29Db3N0UGFpZDtcbiAgICBjb25zdCBnb29kTmFtZSA9IGRob3cuY2FyZ28gPyBHT09EU1tkaG93LmNhcmdvXS5uYW1lIDogJ0dvb2RzJztcblxuICAgIHRoaXMuY29pbnMgKz0gcmV2ZW51ZTtcbiAgICB0aGlzLnJlcHV0YXRpb24gPSBNYXRoLm1pbig5OTksIHRoaXMucmVwdXRhdGlvbiArIChwcm9maXQgPiAwID8gOCA6IDIpKTtcbiAgICB0aGlzLnZveWFnZXNDb21wbGV0ZWRUb3RhbCArPSAxO1xuICAgIHRoaXMueWVhclZveWFnZXMgKz0gMTtcbiAgICB0aGlzLnllYXJQcm9maXQgKz0gTWF0aC5tYXgoMCwgcHJvZml0KTtcblxuICAgIGRob3cuc3RhdHVzID0gJ2RvY2tlZCc7XG4gICAgZGhvdy5wb3J0SWQgPSBkaG93LmRlc3RJZDtcbiAgICBkaG93Lm9yaWdpbklkID0gZGhvdy5kZXN0SWQ7XG4gICAgZGhvdy5wcm9ncmVzcyA9IDA7XG4gICAgZGhvdy5jYXJnbyA9IG51bGw7XG4gICAgZGhvdy53YXRlciA9IDEwMDtcbiAgICBkaG93Lm1vcmFsZSA9IE1hdGgubWluKDEwMCwgZGhvdy5tb3JhbGUgKyA4KTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2Fycml2ZScpO1xuICAgIHRoaXMuZW1pdCgnZGhvd0Fycml2ZWQnLCB7XG4gICAgICBkaG93SWQ6IGRob3cuaWQsXG4gICAgICBkaG93TmFtZTogZGhvdy5uYW1lLFxuICAgICAgcG9ydElkOiBkaG93LnBvcnRJZCxcbiAgICAgIHJldmVudWUsXG4gICAgICBwcm9maXQsXG4gICAgICBnb29kTmFtZSxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAndG9hc3QnLFxuICAgICAgYCR7ZGhvdy5uYW1lfSBhcnJpdmVkIGF0ICR7UE9SVFNbZGhvdy5wb3J0SWRdLm5hbWV9ISBTb2xkICR7Z29vZE5hbWV9IGZvciAke3JldmVudWV9IERpbmFycyAoJHtwcm9maXQgPj0gMCA/ICcrJyA6ICcnfSR7cHJvZml0fSBwcm9maXQpLmBcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQW5udWFsRmFpcigpOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgY29uc3Qgdm95YWdlcyA9IHRoaXMueWVhclZveWFnZXM7XG4gICAgY29uc3QgcHJvZml0ID0gdGhpcy55ZWFyUHJvZml0O1xuICAgIGxldCBncmFkZTogJ0EnIHwgJ0InIHwgJ0MnID0gJ0MnO1xuICAgIGlmICh2b3lhZ2VzID49IDMgJiYgcHJvZml0ID49IDE2MCkgZ3JhZGUgPSAnQSc7XG4gICAgZWxzZSBpZiAodm95YWdlcyA+PSAyIHx8IHByb2ZpdCA+PSA4MCkgZ3JhZGUgPSAnQic7XG5cbiAgICBjb25zdCBib251c0NvaW5zID0gZ3JhZGUgPT09ICdBJyA/IDE0MCA6IGdyYWRlID09PSAnQicgPyA5MCA6IDUwO1xuICAgIGNvbnN0IGJvbnVzUmVwID0gZ3JhZGUgPT09ICdBJyA/IDMwIDogZ3JhZGUgPT09ICdCJyA/IDE4IDogMTA7XG4gICAgdGhpcy5jb2lucyArPSBib251c0NvaW5zO1xuICAgIHRoaXMucmVwdXRhdGlvbiArPSBib251c1JlcDtcbiAgICB0aGlzLmJlc3RXZWFsdGggPSBNYXRoLm1heCh0aGlzLmJlc3RXZWFsdGgsIHRoaXMuY29pbnMpO1xuXG4gICAgY29uc3QgbWlsZXN0b25lUmVhY2hlZCA9IHRoaXMuY29pbnMgPj0gMTUwMCB8fCB0aGlzLnllYXIgPj0gMTM5MDtcblxuICAgIGNvbnN0IGluc2lnaHQgPVxuICAgICAgZ3JhZGUgPT09ICdBJ1xuICAgICAgICA/ICdPdXRzdGFuZGluZyBzZWFzb25hbCBwbGFubmluZyEgQnkgcGFpcmluZyBvdXRib3VuZCBLdXNpIHZveWFnZXMgd2l0aCBLYXNrYXppIHJldHVybnMsIHlvdXIgZmxlZXQga2VwdCB3YXJlaG91c2VzIGZ1bGwgYW5kIG1lcmNoYW50cyBlYWdlciB0byB0cmFkZS4nXG4gICAgICAgIDogZ3JhZGUgPT09ICdCJ1xuICAgICAgICAgID8gJ1NvbGlkIHRyYWRlIHllYXIhIFRyeSBzZW5kaW5nIGFsbCBkaG93cyBvdXQgdG9nZXRoZXIgcmlnaHQgYXMgZWFjaCBtb25zb29uIGJlZ2lucyBzbyBubyB2ZXNzZWwgc2l0cyBpZGxlIGR1cmluZyBwZWFrIHdpbmQgd2luZG93cy4nXG4gICAgICAgICAgOiAnQSBxdWlldCB5ZWFyIGF0IEtpbHdhIEhhcmJvci4gV2F0Y2ggdGhlIE1vbnNvb24gQ2xvY2sgRGlhbCBjbG9zZWx5IGFuZCBkaXNwYXRjaCBkaG93cyB3aXRoIGdyZWVuIFRhaWx3aW5kIHJvdXRlcyB0byBncm93IHlvdXIgdHJlYXN1cnkuJztcblxuICAgIGNvbnN0IHN1bW1hcnk6IEZhaXJTdW1tYXJ5ID0ge1xuICAgICAgeWVhcjogdGhpcy55ZWFyLFxuICAgICAgdm95YWdlc0NvbXBsZXRlZDogdm95YWdlcyxcbiAgICAgIHByb2ZpdEVhcm5lZDogcHJvZml0LFxuICAgICAgYmVhY29uc0xpdENvdW50OiB0aGlzLnllYXJCZWFjb25zTGl0LFxuICAgICAgc3Rvcm1zU3Vydml2ZWQ6IHRoaXMueWVhclN0b3Jtc1N1cnZpdmVkLFxuICAgICAgYm9udXNDb2lucyxcbiAgICAgIGJvbnVzUmVwLFxuICAgICAgZ3JhZGUsXG4gICAgICBpbnNpZ2h0LFxuICAgICAgbWlsZXN0b25lUmVhY2hlZCxcbiAgICB9O1xuXG4gICAgdGhpcy55ZWFyVm95YWdlcyA9IDA7XG4gICAgdGhpcy55ZWFyUHJvZml0ID0gMDtcbiAgICB0aGlzLnllYXJCZWFjb25zTGl0ID0gMDtcbiAgICB0aGlzLnllYXJTdG9ybXNTdXJ2aXZlZCA9IDA7XG5cbiAgICBpZiAoIXRoaXMuc2VlbkNvbmNlcHRzLmhhcygnYW5udWFsX2ZhaXInKSkge1xuICAgICAgdGhpcy5zZWVuQ29uY2VwdHMuYWRkKCdhbm51YWxfZmFpcicpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2ZhaXInKTtcbiAgICB0aGlzLmVtaXQoJ2FubnVhbEZhaXInLCBzdW1tYXJ5KTtcbiAgfVxuXG4gIGdldERob3dDaGFydFBvcyhkaG93OiBEaG93KTogeyBueDogbnVtYmVyOyBueTogbnVtYmVyOyBhbmdsZTogbnVtYmVyIH0ge1xuICAgIGlmIChkaG93LnN0YXR1cyA9PT0gJ2RvY2tlZCcpIHtcbiAgICAgIGNvbnN0IHAgPSBQT1JUU1tkaG93LnBvcnRJZF07XG4gICAgICByZXR1cm4geyBueDogcC5ueCwgbnk6IHAubnksIGFuZ2xlOiAwIH07XG4gICAgfVxuICAgIGNvbnN0IGEgPSBQT1JUU1tkaG93Lm9yaWdpbklkXTtcbiAgICBjb25zdCBiID0gUE9SVFNbZGhvdy5kZXN0SWRdO1xuICAgIGNvbnN0IGN0cmwgPSBnZXRSb3V0ZUNvbnRyb2xQb2ludChkaG93Lm9yaWdpbklkLCBkaG93LmRlc3RJZCk7XG4gICAgY29uc3QgdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIGRob3cucHJvZ3Jlc3MpKTtcbiAgICBjb25zdCB1ID0gMSAtIHQ7XG5cbiAgICBjb25zdCBueCA9IHUgKiB1ICogYS5ueCArIDIgKiB1ICogdCAqIGN0cmwuY3ggKyB0ICogdCAqIGIubng7XG4gICAgY29uc3QgbnkgPSB1ICogdSAqIGEubnkgKyAyICogdSAqIHQgKiBjdHJsLmN5ICsgdCAqIHQgKiBiLm55O1xuXG4gICAgLy8gRGVyaXZhdGl2ZSBmb3Igc2hpcCBoZWFkaW5nIGFuZ2xlXG4gICAgY29uc3QgZHhkdCA9IDIgKiB1ICogKGN0cmwuY3ggLSBhLm54KSArIDIgKiB0ICogKGIubnggLSBjdHJsLmN4KTtcbiAgICBjb25zdCBkeWR0ID0gMiAqIHUgKiAoY3RybC5jeSAtIGEubnkpICsgMiAqIHQgKiAoYi5ueSAtIGN0cmwuY3kpO1xuICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5hdGFuMihkeWR0LCBkeGR0KTtcbiAgICByZXR1cm4geyBueCwgbnksIGFuZ2xlIH07XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBDT05DRVBUX1dJWkFSRFMsXG4gIEdMT1NTQVJZX1RFUk1TLFxuICBHT09EUyxcbiAgR09PRF9MSVNULFxuICBQT1JUUyxcbiAgUE9SVF9MSVNULFxuICBUVVRPUklBTF9TVEVQUyxcbiAgVVBHUkFERVMsXG59IGZyb20gJy4uL2RhdGEvd29ybGREYXRhJztcbmltcG9ydCB0eXBlIHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi4vYXVkaW8vU291bmRNYW5hZ2VyJztcbmltcG9ydCB0eXBlIHsgT2NlYW5DaGFydFNjZW5lIH0gZnJvbSAnLi4vc2NlbmVzL09jZWFuQ2hhcnRTY2VuZSc7XG5pbXBvcnQgdHlwZSB7IFRyYWRlU2ltIH0gZnJvbSAnLi4vc2ltL1RyYWRlU2ltJztcbmltcG9ydCB0eXBlIHtcbiAgQWN0aXZlU3Rvcm1FdmVudCxcbiAgQ29uY2VwdElkLFxuICBEaG93LFxuICBGYWlyU3VtbWFyeSxcbiAgR29vZElkLFxuICBQb3J0SWQsXG4gIFJhdGlvbkxldmVsLFxuICBTaW1TbmFwc2hvdCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBUcmFkZVNpbTtcbiAgcHJpdmF0ZSBzb3VuZDogU291bmRNYW5hZ2VyO1xuICBwcml2YXRlIHNjZW5lR2V0dGVyOiAoKSA9PiBPY2VhbkNoYXJ0U2NlbmUgfCBudWxsO1xuICBwcml2YXRlIG9uUmVxdWVzdENvbnRpbnVlPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlcXVlc3RGcmVzaFJ1bj86ICgpID0+IHZvaWQ7XG5cbiAgLy8gRGlzcGF0Y2ggZHJhd2VyIHN0YXRlXG4gIHByaXZhdGUgc2VsZWN0ZWREaG93SWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWZ0RGVzdElkOiBQb3J0SWQgPSAnYWRlbic7XG4gIHByaXZhdGUgZHJhZnRHb29kSWQ6IEdvb2RJZCA9ICdnb2xkJztcbiAgcHJpdmF0ZSBkcmFmdFJhdGlvbjogUmF0aW9uTGV2ZWwgPSAnc3RhbmRhcmQnO1xuXG4gIC8vIERPTSBlbGVtZW50c1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290JykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ29udGludWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlLWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGh1ZENvaW5zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jb2lucycpITtcbiAgcHJpdmF0ZSBodWRSZXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJlcCcpITtcbiAgcHJpdmF0ZSBodWRZZWFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC15ZWFyJykhO1xuXG4gIHByaXZhdGUgZGlhbENhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9uc29vbi1kaWFsJykhO1xuICBwcml2YXRlIGRpYWxBcnJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaWFsLWFycm93LWdyb3VwJykhO1xuICBwcml2YXRlIGRpYWxTZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlhbC1zZWFzb24tbmFtZScpITtcbiAgcHJpdmF0ZSBkaWFsV2luZERpciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaWFsLXdpbmQtZGlyJykhO1xuICBwcml2YXRlIGRpYWxQcm9ncmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaWFsLXByb2dyZXNzJykhO1xuXG4gIHByaXZhdGUgYnRuU3BlZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVXBncmFkZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXVwZ3JhZGVzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuR2xvc3NhcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlbGlnaHRBbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlbGlnaHQtYWxsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBmbGVldEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmbGVldC1iYXInKSE7XG4gIHByaXZhdGUgdG9hc3RTdGFjayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1zdGFjaycpITtcblxuICBwcml2YXRlIHR1dEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1iYW5uZXInKSE7XG4gIHByaXZhdGUgdHV0U3RlcEJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1zdGVwLWJhZGdlJykhO1xuICBwcml2YXRlIHR1dFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC10aXRsZScpITtcbiAgcHJpdmF0ZSB0dXRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1ib2R5JykhO1xuICBwcml2YXRlIHR1dEhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWhpbnQnKSE7XG4gIHByaXZhdGUgYnRuVHV0TmV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LW5leHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5UdXRTa2lwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtc2tpcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZGlzcGF0Y2hEcmF3ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcGF0Y2gtZHJhd2VyJykhO1xuICBwcml2YXRlIGRyYXdlclRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci10aXRsZScpITtcbiAgcHJpdmF0ZSBkcmF3ZXJDb250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci1jb250ZW50JykhO1xuICBwcml2YXRlIGJ0bkNsb3NlRHJhd2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1kcmF3ZXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGNvbmNlcHRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LW1vZGFsJykhO1xuICBwcml2YXRlIGNvbmNlcHRCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWJhZGdlJykhO1xuICBwcml2YXRlIGNvbmNlcHRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXRpdGxlJykhO1xuICBwcml2YXRlIGNvbmNlcHRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtYm9keScpITtcbiAgcHJpdmF0ZSBjb25jZXB0UmVhbFdvcmxkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtcmVhbHdvcmxkJykhO1xuICBwcml2YXRlIGJ0bkNvbmNlcHRPayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29uY2VwdC1vaycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgc3Rvcm1Nb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdG9ybS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBzdG9ybVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0b3JtLXRpdGxlJykhO1xuICBwcml2YXRlIHN0b3JtQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdG9ybS1ib2R5JykhO1xuICBwcml2YXRlIHN0b3JtT3B0aW9ucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdG9ybS1vcHRpb25zJykhO1xuXG4gIHByaXZhdGUgdXBncmFkZXNNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1cGdyYWRlcy1tb2RhbCcpITtcbiAgcHJpdmF0ZSB1cGdyYWRlc0xpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndXBncmFkZXMtbGlzdCcpITtcbiAgcHJpdmF0ZSBidG5DbG9zZVVwZ3JhZGVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS11cGdyYWRlcycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZ2xvc3NhcnlNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBnbG9zc2FyeUxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbGlzdCcpITtcbiAgcHJpdmF0ZSBidG5DbG9zZUdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1nbG9zc2FyeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZmFpck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZhaXItbW9kYWwnKSE7XG4gIHByaXZhdGUgZmFpclRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZhaXItdGl0bGUnKSE7XG4gIHByaXZhdGUgZmFpclN1YnRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZhaXItc3VidGl0bGUnKSE7XG4gIHByaXZhdGUgZmFpclN0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZhaXItc3RhdHMnKSE7XG4gIHByaXZhdGUgZmFpckluc2lnaHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmFpci1pbnNpZ2h0JykhO1xuICBwcml2YXRlIGJ0bkZhaXJDb250aW51ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZmFpci1jb250aW51ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkZhaXJOZXdSdW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWZhaXItbmV3cnVuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3Iob3B0czoge1xuICAgIHNpbTogVHJhZGVTaW07XG4gICAgc291bmQ6IFNvdW5kTWFuYWdlcjtcbiAgICBnZXRTY2VuZTogKCkgPT4gT2NlYW5DaGFydFNjZW5lIHwgbnVsbDtcbiAgICBvblJlcXVlc3RDb250aW51ZTogKCkgPT4gdm9pZDtcbiAgICBvblJlcXVlc3RGcmVzaFJ1bjogKCkgPT4gdm9pZDtcbiAgfSkge1xuICAgIHRoaXMuc2ltID0gb3B0cy5zaW07XG4gICAgdGhpcy5zb3VuZCA9IG9wdHMuc291bmQ7XG4gICAgdGhpcy5zY2VuZUdldHRlciA9IG9wdHMuZ2V0U2NlbmU7XG4gICAgdGhpcy5vblJlcXVlc3RDb250aW51ZSA9IG9wdHMub25SZXF1ZXN0Q29udGludWU7XG4gICAgdGhpcy5vblJlcXVlc3RGcmVzaFJ1biA9IG9wdHMub25SZXF1ZXN0RnJlc2hSdW47XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnBvcHVsYXRlR2xvc3NhcnkoKTtcbiAgICB0aGlzLnN5bmNNdXRlQnV0dG9uKCk7XG4gIH1cblxuICBzZXRIYXNTYXZlKGhhc1NhdmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0bkNvbnRpbnVlLnN0eWxlLmRpc3BsYXkgPSBoYXNTYXZlID8gJ2lubGluZS1mbGV4JyA6ICdub25lJztcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbnRpbnVlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5vblJlcXVlc3RDb250aW51ZT8uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmRpYWxDYXJkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuQ29uY2VwdE1vZGFsKCd3aW5kX3JldmVyc2FsJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0udG9nZ2xlU3BlZWQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVXBncmFkZXMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5VcGdyYWRlc01vZGFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNsb3NlVXBncmFkZXMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnVwZ3JhZGVzTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuR2xvc3NhcnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZUdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc3luY011dGVCdXR0b24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUmVsaWdodEFsbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnJlbGlnaHRBbGxEaW1CZWFjb25zKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blR1dE5leHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5hZHZhbmNlVHV0b3JpYWwoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVHV0U2tpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnNraXBUdXRvcmlhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZURyYXdlci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VEaXNwYXRjaERyYXdlcigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Db25jZXB0T2suYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNvbmNlcHRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5GYWlyQ29udGludWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmZhaXJNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5GYWlyTmV3UnVuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5mYWlyTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5vblJlcXVlc3RGcmVzaFJ1bj8uKCk7XG4gICAgfSk7XG5cbiAgICAvLyBMaXN0ZW4gdG8gc2ltdWxhdGlvbiBldmVudHNcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKHNuYXApID0+IHRoaXMucmVuZGVyKHNuYXApKTtcbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCAobXNnKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgICB0aGlzLnNpbS5vbignc2Z4JywgKGtleSkgPT4gdGhpcy5zb3VuZC5wbGF5U2Z4KGtleSkpO1xuICAgIHRoaXMuc2ltLm9uKCdjb25jZXB0VHJpZ2dlcicsIChpZCkgPT4gdGhpcy5vcGVuQ29uY2VwdE1vZGFsKGlkKSk7XG4gICAgdGhpcy5zaW0ub24oJ3N0b3JtU2NyYW1ibGUnLCAoZXZ0KSA9PiB0aGlzLm9wZW5TdG9ybU1vZGFsKGV2dCkpO1xuICAgIHRoaXMuc2ltLm9uKCdhbm51YWxGYWlyJywgKHN1bW1hcnkpID0+IHRoaXMub3BlbkZhaXJNb2RhbChzdW1tYXJ5KSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNNdXRlQnV0dG9uKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuc291bmQuaXNNdXRlZCgpID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gIH1cblxuICBzaG93VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGVsLmNsYXNzTmFtZSA9ICd0b2FzdC1pdGVtJztcbiAgICBlbC50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLnRvYXN0U3RhY2suYXBwZW5kQ2hpbGQoZWwpO1xuICAgIHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGVsLnJlbW92ZSgpO1xuICAgIH0sIDM2MDApO1xuICB9XG5cbiAgaGFuZGxlUG9ydENsaWNrKHBvcnRJZDogUG9ydElkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuc291bmQucGxheVNmeCgnY2xpY2snKTtcblxuICAgIC8vIEZpbmQgYSBkb2NrZWQgZGhvdyBhdCB0aGlzIHBvcnRcbiAgICBjb25zdCBkb2NrZWRIZXJlID0gdGhpcy5zaW0uZGhvd3MuZmluZChcbiAgICAgIChkKSA9PiBkLnN0YXR1cyA9PT0gJ2RvY2tlZCcgJiYgZC5wb3J0SWQgPT09IHBvcnRJZFxuICAgICk7XG4gICAgaWYgKGRvY2tlZEhlcmUpIHtcbiAgICAgIHRoaXMub3BlbkRpc3BhdGNoRm9yRGhvdyhkb2NrZWRIZXJlLmlkKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBJZiBkaXNwYXRjaCBkcmF3ZXIgaXMgYWxyZWFkeSBvcGVuIGZvciBhIGRvY2tlZCBkaG93IGF0IGFub3RoZXIgcG9ydCwgc2VsZWN0IHRoaXMgcG9ydCBhcyBkZXN0aW5hdGlvbiFcbiAgICBpZiAodGhpcy5zZWxlY3RlZERob3dJZCkge1xuICAgICAgY29uc3QgZGhvdyA9IHRoaXMuc2ltLmRob3dzLmZpbmQoKGQpID0+IGQuaWQgPT09IHRoaXMuc2VsZWN0ZWREaG93SWQpO1xuICAgICAgaWYgKGRob3cgJiYgZGhvdy5zdGF0dXMgPT09ICdkb2NrZWQnICYmIGRob3cucG9ydElkICE9PSBwb3J0SWQpIHtcbiAgICAgICAgdGhpcy5kcmFmdERlc3RJZCA9IHBvcnRJZDtcbiAgICAgICAgdGhpcy5yZW5kZXJEaXNwYXRjaERyYXdlcigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gT3RoZXJ3aXNlIGluZm9ybSBwbGF5ZXIgYWJvdXQgdGhlIHBvcnRcbiAgICBjb25zdCBwID0gUE9SVFNbcG9ydElkXTtcbiAgICBjb25zdCBleHBvcnRzU3RyID0gcC5leHBvcnRzLm1hcCgoZykgPT4gR09PRFNbZ10ubmFtZSkuam9pbignLCAnKTtcbiAgICBjb25zdCBkZW1hbmRzU3RyID0gcC5kZW1hbmRzLm1hcCgoZykgPT4gR09PRFNbZ10ubmFtZSkuam9pbignLCAnKTtcbiAgICB0aGlzLnNob3dUb2FzdChgJHtwLm5hbWV9OiBFeHBvcnRzICR7ZXhwb3J0c1N0cn0gXHUwMEI3IFdhbnRzICR7ZGVtYW5kc1N0cn1gKTtcbiAgfVxuXG4gIGhhbmRsZURob3dDbGljayhkaG93SWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgY29uc3QgZGhvdyA9IHRoaXMuc2ltLmRob3dzLmZpbmQoKGQpID0+IGQuaWQgPT09IGRob3dJZCk7XG4gICAgaWYgKCFkaG93KSByZXR1cm47XG5cbiAgICBpZiAoZGhvdy5zdGF0dXMgPT09ICdzdG9ybScgJiYgdGhpcy5zaW0uYWN0aXZlU3Rvcm0pIHtcbiAgICAgIHRoaXMub3BlblN0b3JtTW9kYWwodGhpcy5zaW0uYWN0aXZlU3Rvcm0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLm9wZW5EaXNwYXRjaEZvckRob3coZGhvd0lkKTtcbiAgfVxuXG4gIGhhbmRsZUJlYWNvbkNsaWNrKHBvcnRJZDogUG9ydElkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGlmICghdGhpcy5zaW0ucmVsaWdodEJlYWNvbihwb3J0SWQpKSB7XG4gICAgICBjb25zdCBmdWVsID0gTWF0aC5yb3VuZCh0aGlzLnNpbS5iZWFjb25zW3BvcnRJZF0pO1xuICAgICAgdGhpcy5zaG93VG9hc3QoYCR7UE9SVFNbcG9ydElkXS5uYW1lfSBDb3JhbC1TdG9uZSBCZWFjb24gaXMgYnVybmluZyBicmlnaHQgKCR7ZnVlbH0lKS5gKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9wZW5EaXNwYXRjaEZvckRob3coZGhvd0lkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBkaG93ID0gdGhpcy5zaW0uZGhvd3MuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGhvd0lkKTtcbiAgICBpZiAoIWRob3cpIHJldHVybjtcbiAgICB0aGlzLnNlbGVjdGVkRGhvd0lkID0gZGhvd0lkO1xuXG4gICAgaWYgKGRob3cuc3RhdHVzID09PSAnZG9ja2VkJykge1xuICAgICAgY29uc3Qgb3JpZ2luID0gUE9SVFNbZGhvdy5wb3J0SWRdO1xuICAgICAgLy8gU21hcnQgZGVmYXVsdCBkZXN0aW5hdGlvbiBtYXRjaGluZyBjdXJyZW50IG1vbnNvb24gd2luZCFcbiAgICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSBQT1JUX0xJU1QuZmlsdGVyKChwKSA9PiBwICE9PSBkaG93LnBvcnRJZCk7XG4gICAgICBjb25zdCBiZXN0VGFpbHdpbmQgPSBjYW5kaWRhdGVzLmZpbmQoXG4gICAgICAgIChkZXN0KSA9PlxuICAgICAgICAgIFBPUlRTW2Rlc3RdLnJlZ2lvbiAhPT0gb3JpZ2luLnJlZ2lvbiAmJlxuICAgICAgICAgIHRoaXMuc2ltLmdldFdpbmRBbGlnbm1lbnQoZGhvdy5wb3J0SWQsIGRlc3QpID09PSAndGFpbHdpbmQnXG4gICAgICApO1xuICAgICAgdGhpcy5kcmFmdERlc3RJZCA9IGJlc3RUYWlsd2luZCA/PyBjYW5kaWRhdGVzWzBdO1xuICAgICAgdGhpcy5kcmFmdEdvb2RJZCA9IG9yaWdpbi5leHBvcnRzWzBdID8/ICdnb2xkJztcbiAgICAgIHRoaXMuZHJhZnRSYXRpb24gPSAnc3RhbmRhcmQnO1xuICAgIH1cblxuICAgIHRoaXMuZGlzcGF0Y2hEcmF3ZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LmFkZCgnZHJhd2VyLW9wZW4nKTtcbiAgICB0aGlzLnJlbmRlckRpc3BhdGNoRHJhd2VyKCk7XG4gIH1cblxuICBjbG9zZURpc3BhdGNoRHJhd2VyKCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWREaG93SWQgPSBudWxsO1xuICAgIHRoaXMuZGlzcGF0Y2hEcmF3ZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LnJlbW92ZSgnZHJhd2VyLW9wZW4nKTtcbiAgICB0aGlzLnNjZW5lR2V0dGVyKCk/LnNldFByZXZpZXdSb3V0ZShudWxsKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGlzcGF0Y2hEcmF3ZXIoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNlbGVjdGVkRGhvd0lkKSByZXR1cm47XG4gICAgY29uc3QgZGhvdyA9IHRoaXMuc2ltLmRob3dzLmZpbmQoKGQpID0+IGQuaWQgPT09IHRoaXMuc2VsZWN0ZWREaG93SWQpO1xuICAgIGlmICghZGhvdykge1xuICAgICAgdGhpcy5jbG9zZURpc3BhdGNoRHJhd2VyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGRob3cuc3RhdHVzICE9PSAnZG9ja2VkJykge1xuICAgICAgdGhpcy5zY2VuZUdldHRlcigpPy5zZXRQcmV2aWV3Um91dGUobnVsbCk7XG4gICAgICB0aGlzLmRyYXdlclRpdGxlLnRleHRDb250ZW50ID0gYCR7ZGhvdy5uYW1lfSAoQXQgU2VhKWA7XG4gICAgICBjb25zdCBwY3QgPSBNYXRoLnJvdW5kKGRob3cucHJvZ3Jlc3MgKiAxMDApO1xuICAgICAgY29uc3QgY2FyZ29OYW1lID0gZGhvdy5jYXJnbyA/IEdPT0RTW2Rob3cuY2FyZ29dLm5hbWUgOiAnQ2FyZ28nO1xuICAgICAgdGhpcy5kcmF3ZXJDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInZveWFnZS1zdW1tYXJ5LWJveFwiIHN0eWxlPVwibWFyZ2luLWJvdHRvbToxMHB4O1wiPlxuICAgICAgICAgIDxkaXY+PHN0cm9uZz5Sb3V0ZTwvc3Ryb25nPjxici8+JHtQT1JUU1tkaG93Lm9yaWdpbklkXS5uYW1lfSBcdTIxOTIgJHtQT1JUU1tkaG93LmRlc3RJZF0ubmFtZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2PjxzdHJvbmc+UHJvZ3Jlc3M8L3N0cm9uZz48YnIvPiR7cGN0fSUgY29tcGxldGU8L2Rpdj5cbiAgICAgICAgICA8ZGl2PjxzdHJvbmc+Q2FyZ288L3N0cm9uZz48YnIvPiR7Y2FyZ29OYW1lfTwvZGl2PlxuICAgICAgICAgIDxkaXY+PHN0cm9uZz5Fc3QuIFNhbGU8L3N0cm9uZz48YnIvPiR7ZGhvdy5leHBlY3RlZFJldmVudWV9IERpbmFyczwvZGl2PlxuICAgICAgICAgIDxkaXY+PHN0cm9uZz5GcmVzaCBXYXRlcjwvc3Ryb25nPjxici8+JHtNYXRoLnJvdW5kKGRob3cud2F0ZXIpfSU8L2Rpdj5cbiAgICAgICAgICA8ZGl2PjxzdHJvbmc+Q3JldyBNb3JhbGU8L3N0cm9uZz48YnIvPiR7TWF0aC5yb3VuZChkaG93Lm1vcmFsZSl9JTwvZGl2PlxuICAgICAgICAgIDxkaXY+PHN0cm9uZz5MYXRlZW4gU2FpbDwvc3Ryb25nPjxici8+JHtNYXRoLnJvdW5kKGRob3cuc2FpbER1cmFiaWxpdHkpfSU8L2Rpdj5cbiAgICAgICAgICA8ZGl2PjxzdHJvbmc+V2luZDwvc3Ryb25nPjxici8+JHt0aGlzLndpbmRCYWRnZUh0bWwoZGhvdy53aW5kQWxpZ25tZW50KX08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxwIHN0eWxlPVwiZm9udC1zaXplOjEzcHg7Y29sb3I6dmFyKC0taW5rLXNvZnQpO21hcmdpbjowO1wiPlxuICAgICAgICAgIFlvdXIgZGhvdyBpcyBjcm9zc2luZyB0aGUgSW5kaWFuIE9jZWFuLiBXYXRjaCB0aGUgTW9uc29vbiBDbG9jayBEaWFsIGFuZCBrZWVwIFN3YWhpbGkgQ29hc3QgYmVhY29ucyBsaXQhXG4gICAgICAgIDwvcD5cbiAgICAgIGA7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgb3JpZ2luID0gUE9SVFNbZGhvdy5wb3J0SWRdO1xuICAgIGlmICh0aGlzLmRyYWZ0RGVzdElkID09PSBkaG93LnBvcnRJZCkge1xuICAgICAgdGhpcy5kcmFmdERlc3RJZCA9IFBPUlRfTElTVC5maW5kKChwKSA9PiBwICE9PSBkaG93LnBvcnRJZCkgPz8gJ2FkZW4nO1xuICAgIH1cblxuICAgIGNvbnN0IHByZXZpZXcgPSB0aGlzLnNpbS5wcmV2aWV3Vm95YWdlKFxuICAgICAgZGhvdy5wb3J0SWQsXG4gICAgICB0aGlzLmRyYWZ0RGVzdElkLFxuICAgICAgdGhpcy5kcmFmdEdvb2RJZCxcbiAgICAgIHRoaXMuZHJhZnRSYXRpb24sXG4gICAgICBkaG93LnNhaWxEdXJhYmlsaXR5XG4gICAgKTtcblxuICAgIHRoaXMuc2NlbmVHZXR0ZXIoKT8uc2V0UHJldmlld1JvdXRlKHtcbiAgICAgIG9yaWdpbklkOiBkaG93LnBvcnRJZCxcbiAgICAgIGRlc3RJZDogdGhpcy5kcmFmdERlc3RJZCxcbiAgICAgIGFsaWdubWVudDogcHJldmlldy53aW5kQWxpZ25tZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5kcmF3ZXJUaXRsZS50ZXh0Q29udGVudCA9IGAke2Rob3cubmFtZX0gXHUwMEI3ICR7b3JpZ2luLm5hbWV9YDtcblxuICAgIGNvbnN0IHJlcGFpckNvc3QgPVxuICAgICAgZGhvdy5zYWlsRHVyYWJpbGl0eSA+PSAxMDBcbiAgICAgICAgPyAwXG4gICAgICAgIDogdGhpcy5zaW0udXBncmFkZXMuc2hpcHdyaWdodCA+PSAzXG4gICAgICAgICAgPyAwXG4gICAgICAgICAgOiBNYXRoLm1heCgxMCwgTWF0aC5yb3VuZCgoMTAwIC0gZGhvdy5zYWlsRHVyYWJpbGl0eSkgKiAwLjQ1KSk7XG5cbiAgICBjb25zdCBkZXN0Q2FyZHMgPSBQT1JUX0xJU1QuZmlsdGVyKChwaWQpID0+IHBpZCAhPT0gZGhvdy5wb3J0SWQpXG4gICAgICAubWFwKChwaWQpID0+IHtcbiAgICAgICAgY29uc3QgYWxpZ24gPSB0aGlzLnNpbS5nZXRXaW5kQWxpZ25tZW50KGRob3cucG9ydElkLCBwaWQpO1xuICAgICAgICBjb25zdCBzZWwgPSBwaWQgPT09IHRoaXMuZHJhZnREZXN0SWQgPyAnc2VsZWN0ZWQnIDogJyc7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNob2ljZS1jYXJkICR7c2VsfVwiIGRhdGEtZGVzdD1cIiR7cGlkfVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS10aXRsZVwiPiR7UE9SVFNbcGlkXS5uYW1lfTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1zdWJcIj4ke3RoaXMud2luZEJhZGdlSHRtbChhbGlnbil9PC9kaXY+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3QgZ29vZENhcmRzID0gR09PRF9MSVNULm1hcCgoZ2lkKSA9PiB7XG4gICAgICBjb25zdCBnID0gR09PRFNbZ2lkXTtcbiAgICAgIGNvbnN0IHBUZXN0ID0gdGhpcy5zaW0ucHJldmlld1ZveWFnZShcbiAgICAgICAgZGhvdy5wb3J0SWQsXG4gICAgICAgIHRoaXMuZHJhZnREZXN0SWQsXG4gICAgICAgIGdpZCxcbiAgICAgICAgdGhpcy5kcmFmdFJhdGlvbixcbiAgICAgICAgZGhvdy5zYWlsRHVyYWJpbGl0eVxuICAgICAgKTtcbiAgICAgIGNvbnN0IHNlbCA9IGdpZCA9PT0gdGhpcy5kcmFmdEdvb2RJZCA/ICdzZWxlY3RlZCcgOiAnJztcbiAgICAgIGNvbnN0IHByb2ZDb2xvciA9IHBUZXN0LmVzdGltYXRlZFByb2ZpdCA+PSAwID8gJ3ZhcigtLWVtZXJhbGQpJyA6ICd2YXIoLS1kYW5nZXIpJztcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJjaG9pY2UtY2FyZCAke3NlbH1cIiBkYXRhLWdvb2Q9XCIke2dpZH1cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLXRpdGxlXCI+JHtnLmljb259ICR7Zy5uYW1lLnNwbGl0KCcgJykuc2xpY2UoLTEpWzBdfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2Utc3ViXCI+QnV5ICR7cFRlc3QuYnV5Q29zdH1kIFx1MjE5MiA8c3Ryb25nIHN0eWxlPVwiY29sb3I6JHtwcm9mQ29sb3J9XCI+JHtwVGVzdC5lc3RpbWF0ZWRQcm9maXQgPj0gMCA/ICcrJyA6ICcnfSR7cFRlc3QuZXN0aW1hdGVkUHJvZml0fWQ8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICBgO1xuICAgIH0pLmpvaW4oJycpO1xuXG4gICAgdGhpcy5kcmF3ZXJDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItc2Nyb2xsXCI+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47YWxpZ24taXRlbXM6Y2VudGVyO21hcmdpbi1ib3R0b206NnB4O2ZvbnQtc2l6ZToxM3B4O1wiPlxuICAgICAgICAgIDxzcGFuPlNhaWw6IDxzdHJvbmc+JHtNYXRoLnJvdW5kKGRob3cuc2FpbER1cmFiaWxpdHkpfSU8L3N0cm9uZz4gXHUwMEI3IE1vcmFsZTogPHN0cm9uZz4ke01hdGgucm91bmQoZGhvdy5tb3JhbGUpfSU8L3N0cm9uZz48L3NwYW4+XG4gICAgICAgICAgJHtcbiAgICAgICAgICAgIGRob3cuc2FpbER1cmFiaWxpdHkgPCAxMDBcbiAgICAgICAgICAgICAgPyBgPGJ1dHRvbiBpZD1cImJ0bi1yZXBhaXItZGhvd1wiIGNsYXNzPVwiYnRuIGJ0bi1wYXJjaG1lbnQgYnRuLXNtXCI+UmVwYWlyICgke3JlcGFpckNvc3QgPT09IDAgPyAnRnJlZScgOiByZXBhaXJDb3N0ICsgJ2QnfSk8L2J1dHRvbj5gXG4gICAgICAgICAgICAgIDogJydcbiAgICAgICAgICB9XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+MS4gRGVzdGluYXRpb24gUG9ydDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwib3B0aW9uLWdyaWRcIiBzdHlsZT1cIm1hcmdpbi1ib3R0b206OHB4O1wiPiR7ZGVzdENhcmRzfTwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+Mi4gQ2FyZ28gdG8gTG9hZDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwib3B0aW9uLWdyaWRcIiBzdHlsZT1cIm1hcmdpbi1ib3R0b206OHB4O1wiPiR7Z29vZENhcmRzfTwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+My4gRnJlc2ggV2F0ZXIgUmF0aW9uczwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwib3B0aW9uLWdyaWRcIiBzdHlsZT1cIm1hcmdpbi1ib3R0b206OHB4O1wiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjaG9pY2UtY2FyZCAke3RoaXMuZHJhZnRSYXRpb24gPT09ICdzdGFuZGFyZCcgPyAnc2VsZWN0ZWQnIDogJyd9XCIgZGF0YS1yYXRpb249XCJzdGFuZGFyZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS10aXRsZVwiPlN0YW5kYXJkICg2ZCk8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2Utc3ViXCI+Tm9ybWFsIGJhcnJlbHMgXHUwMEI3IFRhaWx3aW5kczwvZGl2PlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjaG9pY2UtY2FyZCAke3RoaXMuZHJhZnRSYXRpb24gPT09ICdnZW5lcm91cycgPyAnc2VsZWN0ZWQnIDogJyd9XCIgZGF0YS1yYXRpb249XCJnZW5lcm91c1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS10aXRsZVwiPkV4dHJhIEJhcnJlbHMgKDE4ZCk8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2Utc3ViXCI+KzEwIE1vcmFsZSBcdTAwQjcgU3F1YWxsIHNhZmV0eTwvZGl2PlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwidm95YWdlLXN1bW1hcnktYm94XCI+XG4gICAgICAgICAgPGRpdj48c3Ryb25nPldpbmQ8L3N0cm9uZz48YnIvPiR7dGhpcy53aW5kQmFkZ2VIdG1sKHByZXZpZXcud2luZEFsaWdubWVudCl9PC9kaXY+XG4gICAgICAgICAgPGRpdj48c3Ryb25nPkNyb3NzaW5nPC9zdHJvbmc+PGJyLz4ke3ByZXZpZXcuZHVyYXRpb25TZWN9cyBcdTAwQjcgUmlzayAke3ByZXZpZXcuc3Rvcm1SaXNrUGN0fSU8L2Rpdj5cbiAgICAgICAgICA8ZGl2PjxzdHJvbmc+VG90YWwgQ29zdDwvc3Ryb25nPjxici8+JHtwcmV2aWV3LmJ1eUNvc3QgKyBwcmV2aWV3LnJhdGlvbkNvc3R9IERpbmFyczwvZGl2PlxuICAgICAgICAgIDxkaXY+PHN0cm9uZz5Fc3QuIFByb2ZpdDwvc3Ryb25nPjxici8+PHN0cm9uZyBzdHlsZT1cImNvbG9yOiR7cHJldmlldy5lc3RpbWF0ZWRQcm9maXQgPj0gMCA/ICd2YXIoLS1lbWVyYWxkKScgOiAndmFyKC0tZGFuZ2VyKSd9XCI+JHtwcmV2aWV3LmVzdGltYXRlZFByb2ZpdCA+PSAwID8gJysnIDogJyd9JHtwcmV2aWV3LmVzdGltYXRlZFByb2ZpdH0gRGluYXJzPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxidXR0b24gaWQ9XCJidG4tc2V0LXNhaWxcIiBjbGFzcz1cImJ0biBidG4tY29yYWxcIiBzdHlsZT1cIndpZHRoOjEwMCU7ZmxleC1zaHJpbms6MDtcIiAke3ByZXZpZXcuY2FuQWZmb3JkID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgJHtwcmV2aWV3LmNhbkFmZm9yZCA/IGBTZXQgU2FpbCB0byAke1BPUlRTW3RoaXMuZHJhZnREZXN0SWRdLm5hbWV9IWAgOiBgTmVlZCAke3ByZXZpZXcuYnV5Q29zdCArIHByZXZpZXcucmF0aW9uQ29zdH0gRGluYXJzYH1cbiAgICAgIDwvYnV0dG9uPlxuICAgIGA7XG5cbiAgICAvLyBCaW5kIGR5bmFtaWMgZHJhd2VyIGJ1dHRvbnNcbiAgICB0aGlzLmRyYXdlckNvbnRlbnQucXVlcnlTZWxlY3RvckFsbCgnW2RhdGEtZGVzdF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLmRyYWZ0RGVzdElkID0gKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC5kZXN0IGFzIFBvcnRJZDtcbiAgICAgICAgdGhpcy5yZW5kZXJEaXNwYXRjaERyYXdlcigpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmRyYXdlckNvbnRlbnQucXVlcnlTZWxlY3RvckFsbCgnW2RhdGEtZ29vZF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLmRyYWZ0R29vZElkID0gKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC5nb29kIGFzIEdvb2RJZDtcbiAgICAgICAgdGhpcy5yZW5kZXJEaXNwYXRjaERyYXdlcigpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmRyYXdlckNvbnRlbnQucXVlcnlTZWxlY3RvckFsbCgnW2RhdGEtcmF0aW9uXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuZHJhZnRSYXRpb24gPSAoYnRuIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0LnJhdGlvbiBhcyBSYXRpb25MZXZlbDtcbiAgICAgICAgdGhpcy5yZW5kZXJEaXNwYXRjaERyYXdlcigpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBjb25zdCByZXBhaXJCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlcGFpci1kaG93Jyk7XG4gICAgaWYgKHJlcGFpckJ0bikge1xuICAgICAgcmVwYWlyQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5yZXBhaXJEaG93KGRob3cuaWQpO1xuICAgICAgICB0aGlzLnJlbmRlckRpc3BhdGNoRHJhd2VyKCk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBjb25zdCBzYWlsQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zZXQtc2FpbCcpO1xuICAgIGlmIChzYWlsQnRuKSB7XG4gICAgICBzYWlsQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBvayA9IHRoaXMuc2ltLmRpc3BhdGNoRGhvdyhcbiAgICAgICAgICBkaG93LmlkLFxuICAgICAgICAgIHRoaXMuZHJhZnREZXN0SWQsXG4gICAgICAgICAgdGhpcy5kcmFmdEdvb2RJZCxcbiAgICAgICAgICB0aGlzLmRyYWZ0UmF0aW9uXG4gICAgICAgICk7XG4gICAgICAgIGlmIChvaykge1xuICAgICAgICAgIHRoaXMuY2xvc2VEaXNwYXRjaERyYXdlcigpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHdpbmRCYWRnZUh0bWwoYWxpZ246IHN0cmluZyk6IHN0cmluZyB7XG4gICAgaWYgKGFsaWduID09PSAndGFpbHdpbmQnKSB7XG4gICAgICByZXR1cm4gJzxzcGFuIGNsYXNzPVwid2luZC1waWxsIHdpbmQtdGFpbHdpbmRcIj5UYWlsd2luZCAoRmFzdCk8L3NwYW4+JztcbiAgICB9XG4gICAgaWYgKGFsaWduID09PSAnaGVhZHdpbmQnKSB7XG4gICAgICByZXR1cm4gJzxzcGFuIGNsYXNzPVwid2luZC1waWxsIHdpbmQtaGVhZHdpbmRcIj5IZWFkd2luZCAoUmlza3kpPC9zcGFuPic7XG4gICAgfVxuICAgIHJldHVybiAnPHNwYW4gY2xhc3M9XCJ3aW5kLXBpbGwgd2luZC1jcm9zc3dpbmRcIj5Dcm9zc3dpbmQ8L3NwYW4+JztcbiAgfVxuXG4gIHByaXZhdGUgb3BlbkNvbmNlcHRNb2RhbChpZDogQ29uY2VwdElkKTogdm9pZCB7XG4gICAgY29uc3QgZGVmID0gQ09OQ0VQVF9XSVpBUkRTW2lkXTtcbiAgICBpZiAoIWRlZikgcmV0dXJuO1xuICAgIHRoaXMuc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB0aGlzLmNvbmNlcHRCYWRnZS50ZXh0Q29udGVudCA9IGRlZi5iYWRnZTtcbiAgICB0aGlzLmNvbmNlcHRUaXRsZS50ZXh0Q29udGVudCA9IGRlZi50aXRsZTtcbiAgICB0aGlzLmNvbmNlcHRCb2R5LnRleHRDb250ZW50ID0gZGVmLmJvZHk7XG4gICAgdGhpcy5jb25jZXB0UmVhbFdvcmxkLnRleHRDb250ZW50ID0gZGVmLnJlYWxXb3JsZDtcbiAgICB0aGlzLmNvbmNlcHRNb2RhbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5TdG9ybU1vZGFsKGV2dDogQWN0aXZlU3Rvcm1FdmVudCk6IHZvaWQge1xuICAgIGNvbnN0IHBpbG90Q29zdCA9IHRoaXMuc2ltLnVwZ3JhZGVzLmxpZ2h0aG91c2UgPj0gMyA/IDE1IDogMzA7XG4gICAgdGhpcy5zdG9ybVRpdGxlLnRleHRDb250ZW50ID0gYCR7ZXZ0LmRob3dOYW1lfSBDYXVnaHQgaW4gYSBTcXVhbGwhYDtcbiAgICB0aGlzLnN0b3JtQm9keS50ZXh0Q29udGVudCA9IGBIZWF2eSBtb25zb29uIHdpbmRzIGFuZCB0b3dlcmluZyBzd2VsbHMgdGhyZWF0ZW4gJHtldnQuZGhvd05hbWV9J3Mgc2hpcG1lbnQgb2YgJHtldnQuY2FyZ29OYW1lfS4gV2F0ZXI6ICR7ZXZ0LndhdGVyQXZhaWxhYmxlfSUgXHUwMEI3IExhdGVlbiBTYWlsOiAke2V2dC5zYWlsRHVyYWJpbGl0eX0lLiBDaG9vc2UgaG93IHlvdXIgY3JldyByZXNwb25kczpgO1xuXG4gICAgdGhpcy5zdG9ybU9wdGlvbnMuaW5uZXJIVE1MID0gYFxuICAgICAgPGJ1dHRvbiBjbGFzcz1cInN0b3JtLW9wdGlvblwiIGRhdGEtc3Rvcm09XCJyZWVmXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtdGl0bGVcIj4xLiBSZWVmIHRoZSBMYXRlZW4gU2FpbCAoU2FmZSAmIFN0ZWFkeSk8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1zdWJcIj5Mb3dlciBwYXJ0IG9mIHRoZSB0cmlhbmd1bGFyIHNhaWwgdG8gcHJvdGVjdCByaWdnaW5nICYgY2FyZ28uIEFkZHMgYSBzaG9ydCBkZWxheSAoKzQuNXMpIGFuZCB1c2VzIDEwJSB3YXRlci48L2Rpdj5cbiAgICAgIDwvYnV0dG9uPlxuICAgICAgPGJ1dHRvbiBjbGFzcz1cInN0b3JtLW9wdGlvblwiIGRhdGEtc3Rvcm09XCJyYWxseVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLXRpdGxlXCI+Mi4gSXNzdWUgRXh0cmEgV2F0ZXIgJiBSYWxseSBDcmV3IChLZWVwIFNwZWVkKTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLXN1YlwiPlVzZXMgMjYlIGZyZXNoIHdhdGVyIGFuZCB3ZWFycyBzYWlscyAoLTE2JSksIGJ1dCBrZWVwcyB0aGUgZGhvdyBvbiBzY2hlZHVsZSB3aXRoIGhpZ2ggbW9yYWxlLjwvZGl2PlxuICAgICAgPC9idXR0b24+XG4gICAgICA8YnV0dG9uIGNsYXNzPVwic3Rvcm0tb3B0aW9uXCIgZGF0YS1zdG9ybT1cInBpbG90XCIgJHtldnQuY2FuU2VuZFBpbG90ID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS10aXRsZVwiPjMuIERpc3BhdGNoIEhhcmJvciBQaWxvdCAmIEJlYWNvbiBGbGFyZXMgKCR7cGlsb3RDb3N0fSBEaW5hcnMpPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2Utc3ViXCI+JHtldnQuY2FuU2VuZFBpbG90ID8gJ0d1aWRlcyB0aGUgZGhvdyBjbGVhbmx5IGFyb3VuZCByZWVmcyB3aXRoIHplcm8gY2FyZ28gbG9zcyBhbmQgKzUgUmVwdXRhdGlvbiEnIDogYFJlcXVpcmVzICR7cGlsb3RDb3N0fSBEaW5hcnMuYH08L2Rpdj5cbiAgICAgIDwvYnV0dG9uPlxuICAgIGA7XG5cbiAgICB0aGlzLnN0b3JtT3B0aW9ucy5xdWVyeVNlbGVjdG9yQWxsKCdbZGF0YS1zdG9ybV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgY2hvaWNlID0gKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC5zdG9ybSBhcyAncmVlZicgfCAncmFsbHknIHwgJ3BpbG90JztcbiAgICAgICAgdGhpcy5zdG9ybU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgICAgdGhpcy5zaW0ucmVzb2x2ZVN0b3JtQ2hvaWNlKGNob2ljZSk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMuc3Rvcm1Nb2RhbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5VcGdyYWRlc01vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB0aGlzLnJlbmRlclVwZ3JhZGVzTGlzdCgpO1xuICAgIHRoaXMudXBncmFkZXNNb2RhbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclVwZ3JhZGVzTGlzdCgpOiB2b2lkIHtcbiAgICB0aGlzLnVwZ3JhZGVzTGlzdC5pbm5lckhUTUwgPSBVUEdSQURFUy5tYXAoKHUpID0+IHtcbiAgICAgIGNvbnN0IGx2ID0gdGhpcy5zaW0udXBncmFkZXNbdS5rZXldO1xuICAgICAgY29uc3QgaXNNYXggPSBsdiA+PSB1Lm1heExldmVsO1xuICAgICAgY29uc3QgbmV4dENvc3QgPSBpc01heCA/IDAgOiB1LmNvc3RzW2x2IC0gMV07XG4gICAgICBjb25zdCBjYW5CdXkgPSAhaXNNYXggJiYgdGhpcy5zaW0uY29pbnMgPj0gbmV4dENvc3Q7XG4gICAgICByZXR1cm4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwidXBncmFkZS1yb3dcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidXBncmFkZS10b3BcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidXBncmFkZS1uYW1lXCI+JHt1Lm5hbWV9IFx1MDBCNyBMdiAke2x2fS8ke3UubWF4TGV2ZWx9PC9zcGFuPlxuICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgaXNNYXhcbiAgICAgICAgICAgICAgICA/ICc8c3BhbiBjbGFzcz1cIndpbmQtcGlsbCB3aW5kLXRhaWx3aW5kXCI+TWF4IExldmVsPC9zcGFuPidcbiAgICAgICAgICAgICAgICA6IGA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1jb3JhbCBidG4tc21cIiBkYXRhLXVwZz1cIiR7dS5rZXl9XCIgJHtjYW5CdXkgPyAnJyA6ICdkaXNhYmxlZCd9PlVwZ3JhZGUgKCR7bmV4dENvc3R9ZCk8L2J1dHRvbj5gXG4gICAgICAgICAgICB9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMy41cHg7bWFyZ2luLWJvdHRvbTo0cHg7XCI+PHN0cm9uZz5DdXJyZW50Ojwvc3Ryb25nPiAke3UuYmVuZWZpdEJ5TGV2ZWxbbHYgLSAxXX08L2Rpdj5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgIWlzTWF4XG4gICAgICAgICAgICAgID8gYDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTMuNXB4O2NvbG9yOnZhcigtLXRlYWwtbWlkKTttYXJnaW4tYm90dG9tOjRweDtcIj48c3Ryb25nPk5leHQ6PC9zdHJvbmc+ICR7dS5iZW5lZml0QnlMZXZlbFtsdl19PC9kaXY+YFxuICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgfVxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTIuNXB4O2NvbG9yOnZhcigtLWluay1zb2Z0KTtcIj48ZW0+UmVhbC1Xb3JsZCBMb2dpc3RpY3M6PC9lbT4gJHt1LnJlYWxXb3JsZE5vdGV9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9KS5qb2luKCcnKTtcblxuICAgIHRoaXMudXBncmFkZXNMaXN0LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLXVwZ10nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3Qga2V5ID0gKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC51cGcgYXNcbiAgICAgICAgICB8ICd3YXJlaG91c2UnXG4gICAgICAgICAgfCAnbGlnaHRob3VzZSdcbiAgICAgICAgICB8ICdzaGlwd3JpZ2h0JztcbiAgICAgICAgaWYgKHRoaXMuc2ltLmJ1eVVwZ3JhZGUoa2V5KSkge1xuICAgICAgICAgIHRoaXMucmVuZGVyVXBncmFkZXNMaXN0KCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3B1bGF0ZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmlubmVySFRNTCA9IEdMT1NTQVJZX1RFUk1TLm1hcChcbiAgICAgIChpdGVtKSA9PiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1yb3dcIj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1mYW1pbHk6dmFyKC0tZm9udC1kaXNwbGF5KTtmb250LXNpemU6MTdweDtjb2xvcjp2YXIoLS10ZWFsLWRlZXApO21hcmdpbi1ib3R0b206M3B4O1wiPiR7aXRlbS50ZXJtfTwvZGl2PlxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTRweDtsaW5lLWhlaWdodDoxLjQ1O1wiPiR7aXRlbS5kZWZpbml0aW9ufTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGBcbiAgICApLmpvaW4oJycpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuRmFpck1vZGFsKHN1bW1hcnk6IEZhaXJTdW1tYXJ5KTogdm9pZCB7XG4gICAgdGhpcy5mYWlyVGl0bGUudGV4dENvbnRlbnQgPSBzdW1tYXJ5Lm1pbGVzdG9uZVJlYWNoZWRcbiAgICAgID8gYCR7c3VtbWFyeS55ZWFyfSBHcmFuZCBNb25zb29uIEZhaXIgXHUyMDE0IE1hc3RlciBOYXZpZ2F0b3IhYFxuICAgICAgOiBgJHtzdW1tYXJ5LnllYXJ9IE1vbnNvb24gQXJyaXZhbCBGYWlyYDtcbiAgICB0aGlzLmZhaXJTdWJ0aXRsZS50ZXh0Q29udGVudCA9IGBNZXJjaGFudHMgZnJvbSBLaWx3YSwgTW9tYmFzYSwgQWRlbiwgYW5kIENhbGljdXQgZ2F0aGVyIGF0IHRoZSBjb3JhbC1zdG9uZSBxdWF5cyEgTG9naXN0aWNzIEdyYWRlOiAke3N1bW1hcnkuZ3JhZGV9YDtcbiAgICB0aGlzLmZhaXJTdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2PjxzdHJvbmc+Vm95YWdlcyBDb21wbGV0ZWQ8L3N0cm9uZz48YnIvPiR7c3VtbWFyeS52b3lhZ2VzQ29tcGxldGVkfTwvZGl2PlxuICAgICAgPGRpdj48c3Ryb25nPlRyYWRlIFByb2ZpdDwvc3Ryb25nPjxici8+KyR7c3VtbWFyeS5wcm9maXRFYXJuZWR9IERpbmFyczwvZGl2PlxuICAgICAgPGRpdj48c3Ryb25nPkJlYWNvbnMgUmVsaXQ8L3N0cm9uZz48YnIvPiR7c3VtbWFyeS5iZWFjb25zTGl0Q291bnR9PC9kaXY+XG4gICAgICA8ZGl2PjxzdHJvbmc+U3Rvcm1zIFN1cnZpdmVkPC9zdHJvbmc+PGJyLz4ke3N1bW1hcnkuc3Rvcm1zU3Vydml2ZWR9PC9kaXY+XG4gICAgICA8ZGl2PjxzdHJvbmc+RmFpciBCb251czwvc3Ryb25nPjxici8+KyR7c3VtbWFyeS5ib251c0NvaW5zfSBEaW5hcnM8L2Rpdj5cbiAgICAgIDxkaXY+PHN0cm9uZz5SZXB1dGF0aW9uIEVhcm5lZDwvc3Ryb25nPjxici8+KyR7c3VtbWFyeS5ib251c1JlcH08L2Rpdj5cbiAgICBgO1xuICAgIHRoaXMuZmFpckluc2lnaHQudGV4dENvbnRlbnQgPSBzdW1tYXJ5Lmluc2lnaHQ7XG4gICAgdGhpcy5idG5GYWlyQ29udGludWUudGV4dENvbnRlbnQgPSBzdW1tYXJ5Lm1pbGVzdG9uZVJlYWNoZWRcbiAgICAgID8gJ0tlZXAgU2FpbGluZyAoRW5kbGVzcyknXG4gICAgICA6IGBCZWdpbiBZZWFyICR7c3VtbWFyeS55ZWFyICsgMX1gO1xuICAgIHRoaXMuYnRuRmFpck5ld1J1bi5zdHlsZS5kaXNwbGF5ID0gc3VtbWFyeS5taWxlc3RvbmVSZWFjaGVkID8gJ2lubGluZS1mbGV4JyA6ICdub25lJztcbiAgICB0aGlzLmZhaXJNb2RhbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cblxuICByZW5kZXIoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzUGxheWluZyk7XG4gICAgdGhpcy51aVJvb3Quc3R5bGUuZGlzcGxheSA9IGlzUGxheWluZyA/ICdmbGV4JyA6ICdub25lJztcbiAgICBpZiAoIWlzUGxheWluZykgcmV0dXJuO1xuXG4gICAgdGhpcy5odWRDb2lucy50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmNvaW5zKTtcbiAgICB0aGlzLmh1ZFJlcC50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnJlcHV0YXRpb24pO1xuICAgIHRoaXMuaHVkWWVhci50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnllYXIpO1xuXG4gICAgLy8gTW9uc29vbiBDbG9jayBEaWFsXG4gICAgY29uc3QgaXNLdXNpID0gc25hcC5zZWFzb24gPT09ICdrdXNpJztcbiAgICB0aGlzLmRpYWxTZWFzb24udGV4dENvbnRlbnQgPSBpc0t1c2kgPyAnS3VzaSBNb25zb29uJyA6ICdLYXNrYXppIE1vbnNvb24nO1xuICAgIHRoaXMuZGlhbFdpbmREaXIudGV4dENvbnRlbnQgPSBpc0t1c2lcbiAgICAgID8gJ0Jsb3dpbmcgTkUgXHUyMTkyIEFyYWJpYS9JbmRpYSdcbiAgICAgIDogJ0Jsb3dpbmcgU1cgXHUyMTkyIFN3YWhpbGkgQ29hc3QnO1xuICAgIHRoaXMuZGlhbEFycm93LnNldEF0dHJpYnV0ZSgndHJhbnNmb3JtJywgaXNLdXNpID8gJ3JvdGF0ZSg0NSAzMiAzMiknIDogJ3JvdGF0ZSgyMjUgMzIgMzIpJyk7XG4gICAgY29uc3QgcGN0ID0gTWF0aC5taW4oMTAwLCBNYXRoLm1heCgwLCAoc25hcC5zZWFzb25UaW1lciAvIHNuYXAuc2Vhc29uTGVuZ3RoKSAqIDEwMCkpO1xuICAgIHRoaXMuZGlhbFByb2dyZXNzLnN0eWxlLndpZHRoID0gYCR7cGN0LnRvRml4ZWQoMSl9JWA7XG5cbiAgICB0aGlzLmJ0blNwZWVkLnRleHRDb250ZW50ID0gYCR7c25hcC5zcGVlZE11bHRpcGxpZXJ9XHUwMEQ3IFNwZWVkYDtcblxuICAgIC8vIFJlbGlnaHQgYmVhY29ucyBxdWljayBidXR0b25cbiAgICBjb25zdCBkaW1Db3VudCA9IChbJ2tpbHdhJywgJ21vbWJhc2EnLCAnc29mYWxhJ10gYXMgUG9ydElkW10pLmZpbHRlcihcbiAgICAgIChwKSA9PiBzbmFwLmJlYWNvbnNbcF0gPCA2NVxuICAgICkubGVuZ3RoO1xuICAgIGlmIChkaW1Db3VudCA+IDApIHtcbiAgICAgIHRoaXMuYnRuUmVsaWdodEFsbC5zdHlsZS5kaXNwbGF5ID0gJ2lubGluZS1mbGV4JztcbiAgICAgIHRoaXMuYnRuUmVsaWdodEFsbC50ZXh0Q29udGVudCA9IGBSZWxpZ2h0ICR7ZGltQ291bnR9IEJlYWNvbiR7ZGltQ291bnQgPiAxID8gJ3MnIDogJyd9ICgke2RpbUNvdW50ICogMTV9ZClgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJ0blJlbGlnaHRBbGwuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB9XG5cbiAgICAvLyBGbGVldCBzdGF0dXMgY2hpcHMgYXQgYm90dG9tXG4gICAgdGhpcy5yZW5kZXJGbGVldEJhcihzbmFwLmRob3dzKTtcblxuICAgIC8vIEludGVyYWN0aXZlIFR1dG9yaWFsIEJhbm5lclxuICAgIGlmIChzbmFwLnR1dG9yaWFsU3RlcCA+PSAwICYmIHNuYXAudHV0b3JpYWxTdGVwIDwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoKSB7XG4gICAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbc25hcC50dXRvcmlhbFN0ZXBdO1xuICAgICAgdGhpcy50dXRCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgICAgdGhpcy50dXRTdGVwQmFkZ2UudGV4dENvbnRlbnQgPSBgU3RlcCAke3NuYXAudHV0b3JpYWxTdGVwICsgMX0gb2YgJHtUVVRPUklBTF9TVEVQUy5sZW5ndGh9YDtcbiAgICAgIHRoaXMudHV0VGl0bGUudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgICAgdGhpcy50dXRCb2R5LnRleHRDb250ZW50ID0gc3RlcC5ib2R5O1xuICAgICAgdGhpcy50dXRIaW50LnRleHRDb250ZW50ID0gc3RlcC5oaW50O1xuICAgICAgdGhpcy5idG5UdXROZXh0LnRleHRDb250ZW50ID1cbiAgICAgICAgc25hcC50dXRvcmlhbFN0ZXAgPT09IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEgPyAnRmluaXNoIEd1aWRlJyA6ICdOZXh0IFx1MjE5Mic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9XG5cbiAgICAvLyBLZWVwIGxpdmUgYXQtc2VhIGRyYXdlciBzdGF0cyByZWZyZXNoZWRcbiAgICBpZiAodGhpcy5zZWxlY3RlZERob3dJZCkge1xuICAgICAgY29uc3QgZCA9IHNuYXAuZGhvd3MuZmluZCgoeCkgPT4geC5pZCA9PT0gdGhpcy5zZWxlY3RlZERob3dJZCk7XG4gICAgICBpZiAoZCAmJiBkLnN0YXR1cyAhPT0gJ2RvY2tlZCcpIHtcbiAgICAgICAgdGhpcy5yZW5kZXJEaXNwYXRjaERyYXdlcigpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRmxlZXRCYXIoZGhvd3M6IERob3dbXSk6IHZvaWQge1xuICAgIC8vIFJlYnVpbGQgb25seSB3aGVuIGNvdW50IG9yIGNvbmNpc2Ugc2lnbmF0dXJlIGNoYW5nZXMgdG8gYXZvaWQgYnJlYWtpbmcgY2xpY2tzXG4gICAgY29uc3Qgc2lnID0gZGhvd3NcbiAgICAgIC5tYXAoXG4gICAgICAgIChkKSA9PlxuICAgICAgICAgIGAke2QuaWR9OiR7ZC5zdGF0dXN9OiR7ZC5wb3J0SWR9OiR7ZC5kZXN0SWR9OiR7TWF0aC5yb3VuZChkLnByb2dyZXNzICogMjApfToke2QuaWQgPT09IHRoaXMuc2VsZWN0ZWREaG93SWR9YFxuICAgICAgKVxuICAgICAgLmpvaW4oJ3wnKTtcbiAgICBpZiAodGhpcy5mbGVldEJhci5kYXRhc2V0LnNpZyA9PT0gc2lnKSByZXR1cm47XG4gICAgdGhpcy5mbGVldEJhci5kYXRhc2V0LnNpZyA9IHNpZztcblxuICAgIHRoaXMuZmxlZXRCYXIuaW5uZXJIVE1MID0gZGhvd3NcbiAgICAgIC5tYXAoKGQpID0+IHtcbiAgICAgICAgY29uc3QgYWN0aXZlID0gZC5pZCA9PT0gdGhpcy5zZWxlY3RlZERob3dJZCA/ICdhY3RpdmUnIDogJyc7XG4gICAgICAgIGNvbnN0IGFsZXJ0ID0gZC5zdGF0dXMgPT09ICdzdG9ybScgPyAnYWxlcnQnIDogJyc7XG4gICAgICAgIGNvbnN0IHN1YiA9XG4gICAgICAgICAgZC5zdGF0dXMgPT09ICdkb2NrZWQnXG4gICAgICAgICAgICA/IGBEb2NrZWQgXHUwMEI3ICR7UE9SVFNbZC5wb3J0SWRdLm5hbWV9YFxuICAgICAgICAgICAgOiBkLnN0YXR1cyA9PT0gJ3N0b3JtJ1xuICAgICAgICAgICAgICA/ICdTUVVBTEwgQUxFUlQhJ1xuICAgICAgICAgICAgICA6IGBcdTIxOTIgJHtQT1JUU1tkLmRlc3RJZF0ubmFtZX0gKCR7TWF0aC5yb3VuZChkLnByb2dyZXNzICogMTAwKX0lKWA7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImRob3ctY2hpcCAke2FjdGl2ZX0gJHthbGVydH1cIiBkYXRhLWRob3c9XCIke2QuaWR9XCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGhvdy1jaGlwLXRpdGxlXCI+XHUyNkY1ICR7ZC5uYW1lfTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGhvdy1jaGlwLXN1YlwiPiR7c3VifTwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgdGhpcy5mbGVldEJhci5xdWVyeVNlbGVjdG9yQWxsKCdbZGF0YS1kaG93XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZCA9IChidG4gYXMgSFRNTEVsZW1lbnQpLmRhdGFzZXQuZGhvdyE7XG4gICAgICAgIHRoaXMuaGFuZGxlRGhvd0NsaWNrKGlkKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxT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QUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osV0FBVztBQUFBLE1BQ1gsU0FBUyxDQUFDLFNBQVMsTUFBTTtBQUFBLE1BQ3pCLFNBQVMsQ0FBQyxVQUFVLFVBQVU7QUFBQSxNQUM5QixXQUFXLEVBQUUsT0FBTyxJQUFJLE1BQU0sSUFBSSxRQUFRLElBQUksVUFBVSxHQUFHO0FBQUEsTUFDM0QsWUFBWSxFQUFFLE9BQU8sSUFBSSxNQUFNLElBQUksUUFBUSxLQUFLLFVBQVUsSUFBSTtBQUFBLElBQ2hFO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUCxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixVQUFVO0FBQUEsTUFDVixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixXQUFXO0FBQUEsTUFDWCxTQUFTLENBQUMsT0FBTztBQUFBLE1BQ2pCLFNBQVMsQ0FBQyxVQUFVLFVBQVU7QUFBQSxNQUM5QixXQUFXLEVBQUUsT0FBTyxJQUFJLE1BQU0sSUFBSSxRQUFRLElBQUksVUFBVSxHQUFHO0FBQUEsTUFDM0QsWUFBWSxFQUFFLE9BQU8sSUFBSSxNQUFNLElBQUksUUFBUSxLQUFLLFVBQVUsSUFBSTtBQUFBLElBQ2hFO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixVQUFVO0FBQUEsTUFDVixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixXQUFXO0FBQUEsTUFDWCxTQUFTLENBQUMsTUFBTTtBQUFBLE1BQ2hCLFNBQVMsQ0FBQyxVQUFVLFVBQVU7QUFBQSxNQUM5QixXQUFXLEVBQUUsT0FBTyxJQUFJLE1BQU0sSUFBSSxRQUFRLElBQUksVUFBVSxHQUFHO0FBQUEsTUFDM0QsWUFBWSxFQUFFLE9BQU8sSUFBSSxNQUFNLElBQUksUUFBUSxLQUFLLFVBQVUsSUFBSTtBQUFBLElBQ2hFO0FBQUEsSUFDQSxNQUFNO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFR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LEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLEdBQUcsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQ0Esd0JBQWdCO0FBQUEsTUFDbEI7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVUsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxVQUFVLEtBQUs7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGNBQU0sa0JBQWtCO0FBQ3hCLFlBQUksYUFBYTtBQUFBLE1BQ25CO0FBQUEsSUFDRjtBQUVBLFFBQUksR0FBRyxnQkFBZ0IsZUFBZTtBQUN0QyxvQkFBZ0I7QUFBQSxFQUNsQjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
