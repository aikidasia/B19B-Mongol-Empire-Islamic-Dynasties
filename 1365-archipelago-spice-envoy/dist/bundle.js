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

  // ../tmp/pf-build-phaser-shim-LsH7BT/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-LsH7BT/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/soundManager.ts
  var SoundManager = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.65,
        muteStorageKey: "archipelago_spice_envoy_mute",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/gamelan_bgm.mp3",
        click: "assets/audio/sfx_click.wav",
        scroll: "assets/audio/sfx_scroll.wav",
        seal: "assets/audio/sfx_seal.wav",
        coin: "assets/audio/sfx_coin.wav",
        gong: "assets/audio/sfx_gong.wav",
        diplomat: "assets/audio/sfx_diplomat.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    play(key) {
      this.audio.unlock();
      this.audio.playSfx(key, { jitter: 0.04 });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/gameData.ts
  var MAX_SEASONS = 8;
  var SEASON_LABELS = [
    "West Monsoon \xB7 1365",
    "East Monsoon \xB7 1365",
    "Harvest Winds \xB7 1366",
    "Grand Festival \xB7 1366",
    "Crisis Monsoon \xB7 1366",
    "Trade Renewal \xB7 1367",
    "High Seas \xB7 1367",
    "Mandala Summit \xB7 1367"
  ];
  var PORT_CONFIGS = [
    {
      id: "trowulan",
      name: "Trowulan",
      region: "East Java \xB7 Majapahit Capital",
      rulerTitle: "Royal Court of Majapahit",
      isCapital: true,
      specialty: "rice",
      mapX: 0.395,
      mapY: 0.74,
      baseLoyalty: 100,
      baseAutonomy: 100,
      description: "Heart of the Majapahit mandala. Fertile volcanic rice plains supply grain ships sailing to spice islands across the archipelago."
    },
    {
      id: "pasai",
      name: "Pasai",
      region: "Northern Sumatra",
      rulerTitle: "Sultanate Harbor Council",
      isCapital: false,
      specialty: "pepper",
      mapX: 0.085,
      mapY: 0.285,
      baseLoyalty: 68,
      baseAutonomy: 72,
      description: "Key Strait of Malacca gateway connecting Indian Ocean merchants with Java. Values local autonomy and fair harbor tariffs."
    },
    {
      id: "palembang",
      name: "Palembang",
      region: "Southeastern Sumatra",
      rulerTitle: "Musi River Adipati",
      isCapital: false,
      specialty: "gold",
      mapX: 0.22,
      mapY: 0.56,
      baseLoyalty: 72,
      baseAutonomy: 65,
      description: "Historic riverine trading hub controlling western sea lanes. Sends gold tribute when Java honors local merchant charters."
    },
    {
      id: "makassar",
      name: "Makassar",
      region: "South Sulawesi",
      rulerTitle: "Gowa Maritime Lords",
      isCapital: false,
      specialty: "cloves",
      mapX: 0.585,
      mapY: 0.615,
      baseLoyalty: 70,
      baseAutonomy: 70,
      description: "Master navigators and vital mid-sea relay port for eastern spices. Relies on Javanese rice shipments during dry monsoons."
    },
    {
      id: "maluku",
      name: "Maluku",
      region: "Ternate & Tidore Spice Islands",
      rulerTitle: "Kolano of the Clove Isles",
      isCapital: false,
      specialty: "cloves",
      mapX: 0.768,
      mapY: 0.435,
      baseLoyalty: 66,
      baseAutonomy: 76,
      description: "World source of aromatic cloves. Traders gladly exchange cloves for Javanese rice, provided Majapahit respects island autonomy."
    },
    {
      id: "banda",
      name: "Banda",
      region: "Banda Sea Islands",
      rulerTitle: "Orang Kaya Council",
      isCapital: false,
      specialty: "nutmeg",
      mapX: 0.775,
      mapY: 0.635,
      baseLoyalty: 64,
      baseAutonomy: 78,
      description: "Rare volcanic home of nutmeg and mace. Governed by merchant elders who fiercely guard fair local trading rates."
    }
  ];
  var SEA_LANES = [
    ["trowulan", "palembang"],
    ["palembang", "pasai"],
    ["trowulan", "makassar"],
    ["makassar", "maluku"],
    ["makassar", "banda"],
    ["trowulan", "banda"]
  ];
  var GLOSSARY_TERMS = [
    {
      id: "mandala",
      term: "Mandala",
      definition: "A Southeast Asian political network where a central kingdom (like Majapahit in Java) unites outer islands through trade pacts, diplomacy, and shared prestige rather than strict direct rule.",
      example: "In-Game: Keep Mandala Stability high by balancing port loyalty and fair trade charters."
    },
    {
      id: "tribute",
      term: "Tribute",
      definition: "Goods, spices, or gold sent by outer ports to the capital in exchange for naval protection, royal recognition, and reliable grain supplies.",
      example: "In-Game: Heavy tribute brings more spice right away, but lowers local autonomy and loyalty."
    },
    {
      id: "autonomy",
      term: "Autonomy",
      definition: "The freedom of local rulers and merchants to govern their own harbor affairs and set fair daily market rules.",
      example: "In-Game: Respecting autonomy keeps outer islands loyal and prevents rebellions."
    },
    {
      id: "tariff",
      term: "Tariff (Port Fee)",
      definition: "A tax or fee charged on ships entering a harbor to buy or sell goods. Governments use tariffs to raise revenue or protect local markets.",
      example: "In-Game: Raising port fees makes trade expensive for rival fleets."
    },
    {
      id: "embargo",
      term: "Embargo",
      definition: "A strict trade barrier\u2014such as heavy port fees or a ban\u2014used to block or price a rival group out of a market.",
      example: "In-Game: Set Heavy Embargo (50% fee) at ports with Rival Fleet posts to drive them out!"
    },
    {
      id: "compromise",
      term: "Compromise Rate",
      definition: "A negotiated middle-ground agreement where both sides give a little so local merchants stay prosperous while rival fleets remain blocked.",
      example: "In-Game: Send a Royal Diplomat to exempt local merchants from embargo pushback."
    },
    {
      id: "charter",
      term: "Trade Charter",
      definition: "A written, wax-sealed agreement outlining what goods each port exchanges\u2014such as Javanese rice for Maluku cloves or Banda nutmeg.",
      example: "In-Game: Tap any port to adjust its Trade Charter and stamp the Royal Seal."
    },
    {
      id: "reserves",
      term: "Spice Reserves",
      definition: "Stored supplies of high-value cloves and nutmeg kept in the royal warehouses for trade, diplomacy, and emergency gifts.",
      example: "In-Game: Save cloves and nutmeg for the Regional Festival Crisis!"
    }
  ];
  var TUTORIAL_STEPS = [
    {
      title: "Welcome, Mahapatih Envoy!",
      subtitle: "Interactive Briefing \xB7 Step 1 of 3",
      paragraphs: [
        "The year is <strong>1365</strong>. You represent <strong>Majapahit</strong>, the great maritime kingdom of Java. Your mission is to hold together the <strong>Mandala</strong> network of outer-island ports for <strong>8 Monsoon Seasons</strong>.",
        "Java grows abundant <strong>Rice</strong>, while eastern islands like <strong>Maluku</strong> and <strong>Banda</strong> grow prized <strong>Cloves</strong> and <strong>Nutmeg</strong>. Trade connects everyone!"
      ],
      vocabKey: "mandala"
    },
    {
      title: "Balancing Autonomy & Tribute",
      subtitle: "Interactive Briefing \xB7 Step 2 of 3",
      paragraphs: [
        "Tap any port on the batik chart to open its <strong>Treaty Scroll</strong>. There you choose how much <strong>Rice</strong> to ship and what <strong>Tribute</strong> level to request.",
        "<strong>Light or Balanced Tribute</strong> respects local <strong>Autonomy</strong> and keeps ports loyal. <strong>Heavy Tribute</strong> brings extra spice, but angers local rulers if you do not send plenty of Rice in return!"
      ],
      vocabKey: "autonomy"
    },
    {
      title: "Your First Treaty & Trade Ledger",
      subtitle: "Interactive Briefing \xB7 Step 3 of 3",
      paragraphs: [
        "Try tapping <strong>Maluku</strong> or <strong>Banda</strong> first! Send Rice, choose a fair Tribute rate, and click <strong>Stamp Treaty Seal</strong>. When ready, press <strong>Advance Season</strong> at the bottom right.",
        "You can check the <strong>Ledger</strong> anytime to inspect your economy like a real merchant council, or open the <strong>Glossary</strong> to review any diplomacy term."
      ],
      vocabKey: "charter"
    }
  ];
  var SYSTEM_EXPLANATIONS = {
    rival_embargo: {
      id: "rival_embargo",
      title: "New System: Rival Fleet & Port Fees",
      subtitle: "Season 2 \xB7 Trade Competition",
      paragraphs: [
        "Crimson-sailed <strong>Rival Fleet</strong> ships have set up competing trade posts at outer spice ports! If left unchecked, they siphon away your cloves, nutmeg, and port loyalty.",
        "<strong>How to respond:</strong> Open a port with a Rival Post and raise its <strong>Port Fee / Tariff</strong> to <strong>Heavy Embargo (50%)</strong>. Heavy port fees price the rival fleet out of the spice market and force them to withdraw!"
      ],
      vocabKey: "embargo"
    },
    royal_diplomats: {
      id: "royal_diplomats",
      title: "New System: Royal Diplomats & Compromise Rates",
      subtitle: "Season 3 \xB7 Handling Merchant Pushback",
      paragraphs: [
        "Heavy Embargo fees drive away rival fleets, but local outer-island merchants sometimes complain that high harbor fees hurt their own trade\u2014causing <strong>pushback</strong> (loyalty loss).",
        "<strong>How to respond:</strong> Use a <strong>Royal Diplomat</strong> inside the Treaty Scroll to negotiate a <strong>Compromise Rate</strong>. This exempts local merchants while keeping the embargo active against rivals!"
      ],
      vocabKey: "compromise"
    },
    festival_crisis: {
      id: "festival_crisis",
      title: "Diplomatic Crisis: Grand Regional Festival!",
      subtitle: "Season 4 \xB7 Urgent Envoy Action Required",
      paragraphs: [
        "A sudden archipelago-wide <strong>Grand Regional Festival</strong> has begun! Festival leaders at outer ports are demanding <strong>lavish royal gifts of Cloves and Nutmeg</strong> instead of ordinary grain, while rival fleets try to exploit the unrest.",
        "<strong>Your 3-Step Crisis Plan:</strong><br>1. <strong>Pay off Festival Leaders</strong> using your Spice Reserves.<br>2. <strong>Embargo Rival Posts</strong> with Heavy Port Fees.<br>3. <strong>Send Royal Diplomats</strong> to negotiate Compromise Rates for local merchants."
      ],
      vocabKey: "reserves"
    }
  };

  // src/simulation/engine.ts
  var SAVE_KEY = "archipelago_spice_envoy_run_v1";
  var HIGH_SCORE_KEY = "archipelago_spice_envoy_high_score";
  var SimulationEngine = class extends eventemitter3_default {
    state;
    hasSavedRun = false;
    savedRunCache = null;
    unsubAutoSave = null;
    constructor() {
      super();
      this.state = this.createInitialState(0);
    }
    createInitialState(highScore) {
      const ports = {};
      for (const cfg of PORT_CONFIGS) {
        ports[cfg.id] = {
          id: cfg.id,
          name: cfg.name,
          region: cfg.region,
          rulerTitle: cfg.rulerTitle,
          isCapital: cfg.isCapital,
          specialty: cfg.specialty,
          mapX: cfg.mapX,
          mapY: cfg.mapY,
          description: cfg.description,
          loyalty: cfg.baseLoyalty,
          autonomy: cfg.baseAutonomy,
          tributeRate: "balanced",
          riceShipment: cfg.isCapital ? 0 : 10,
          tariffLevel: "standard",
          hasRivalPost: false,
          rivalEmbargoTurns: 0,
          compromiseActive: false,
          festivalDemand: false,
          festivalSpiceType: cfg.specialty === "nutmeg" ? "nutmeg" : "cloves",
          festivalSpiceCost: 12,
          treatySignedThisSeason: false,
          rebelled: false
        };
      }
      return {
        screen: "title",
        season: 1,
        maxSeasons: MAX_SEASONS,
        rice: 95,
        cloves: 24,
        nutmeg: 20,
        gold: 120,
        diplomats: 2,
        maxDiplomats: 2,
        stability: 74,
        score: 0,
        highScore,
        selectedPortId: null,
        crisisActive: false,
        crisisResolvedCount: 0,
        crisisTotalDemands: 0,
        rivalsExpelledCount: 0,
        compromisesNegotiatedCount: 0,
        ports,
        ledger: [],
        seenExplanations: [],
        tutorialCompleted: false,
        victory: false,
        endReason: ""
      };
    }
    async hydrateStorage() {
      const highScore = await loadState(HIGH_SCORE_KEY, 0);
      this.state.highScore = Number.isFinite(highScore) ? highScore : 0;
      const saved = await loadState(SAVE_KEY, null);
      if (saved && saved.schemaVersion === 1 && saved.state && saved.state.screen === "playing") {
        this.hasSavedRun = true;
        this.savedRunCache = saved.state;
      } else {
        this.hasSavedRun = false;
        this.savedRunCache = null;
      }
      if (!this.unsubAutoSave) {
        this.unsubAutoSave = registerAutoSave(
          () => {
            if (this.state.screen === "playing") {
              return {
                [HIGH_SCORE_KEY]: Math.max(this.state.highScore, this.state.score),
                [SAVE_KEY]: { schemaVersion: 1, state: this.state }
              };
            }
            return {
              [HIGH_SCORE_KEY]: Math.max(this.state.highScore, this.state.score)
            };
          },
          { intervalMs: 12e3 }
        );
      }
      this.emit("storage-ready", { hasSavedRun: this.hasSavedRun });
      return { hasSavedRun: this.hasSavedRun };
    }
    canContinueSavedRun() {
      return this.hasSavedRun && this.savedRunCache !== null;
    }
    startNewGame() {
      const hs = Math.max(this.state.highScore, this.state.score);
      this.state = this.createInitialState(hs);
      this.state.screen = "playing";
      this.hasSavedRun = false;
      this.savedRunCache = null;
      void deleteState(SAVE_KEY);
      this.recomputeStability();
      this.emit("state-changed", this.state);
      this.emit("show-tutorial");
    }
    continueSavedGame() {
      if (!this.savedRunCache) {
        this.startNewGame();
        return;
      }
      this.state = structuredClone(this.savedRunCache);
      this.state.screen = "playing";
      this.state.selectedPortId = null;
      this.emit("state-changed", this.state);
    }
    completeTutorial() {
      this.state.tutorialCompleted = true;
      this.emit("state-changed", this.state);
    }
    selectPort(portId) {
      if (portId !== null && !this.state.ports[portId]) return;
      this.state.selectedPortId = portId;
      this.emit("port-selected", portId);
      this.emit("state-changed", this.state);
    }
    /** Calculate the projected 1-season outcome for a single outer-island port */
    projectPort(port) {
      if (port.isCapital || port.rebelled) {
        return {
          clovesDelta: 0,
          nutmegDelta: 0,
          goldDelta: 0,
          riceCost: 0,
          loyaltyDelta: 0,
          autonomyDelta: 0,
          willExpelRival: false,
          hasEmbargoPushback: false
        };
      }
      const tributeMult = port.tributeRate === "light" ? 0.7 : port.tributeRate === "balanced" ? 1 : 1.45;
      const riceBonus = port.riceShipment / 10;
      const rivalPenalty = port.hasRivalPost && port.tariffLevel !== "embargo" ? 0.55 : 1;
      let clovesDelta = 0;
      let nutmegDelta = 0;
      let goldDelta = Math.round((8 + riceBonus * 3) * tributeMult * rivalPenalty);
      if (port.specialty === "cloves") {
        clovesDelta = Math.round((7 + riceBonus * 4) * tributeMult * rivalPenalty);
      } else if (port.specialty === "nutmeg") {
        nutmegDelta = Math.round((6 + riceBonus * 4) * tributeMult * rivalPenalty);
      } else if (port.specialty === "pepper") {
        goldDelta += Math.round((10 + riceBonus * 3) * tributeMult * rivalPenalty);
        clovesDelta += Math.round(2 * tributeMult);
      } else if (port.specialty === "gold") {
        goldDelta += Math.round((16 + riceBonus * 4) * tributeMult * rivalPenalty);
      }
      if (port.tariffLevel === "protective") goldDelta += 6;
      if (port.tariffLevel === "embargo") goldDelta += 10;
      let autonomyDelta = port.tributeRate === "light" ? 6 : port.tributeRate === "balanced" ? 1 : -9;
      let loyaltyDelta = (port.tributeRate === "light" ? 6 : port.tributeRate === "balanced" ? 1 : -8) + Math.round((port.riceShipment - 10) * 0.45);
      if (port.hasRivalPost && port.tariffLevel === "standard") {
        loyaltyDelta -= 7;
      }
      const hasEmbargoPushback = port.tariffLevel === "embargo" && !port.compromiseActive;
      if (hasEmbargoPushback) {
        loyaltyDelta -= 9;
        autonomyDelta -= 6;
      } else if (port.tariffLevel === "protective" && !port.compromiseActive) {
        loyaltyDelta -= 2;
      }
      if (port.compromiseActive) {
        loyaltyDelta += 6;
        autonomyDelta += 5;
      }
      if (port.festivalDemand) {
        loyaltyDelta -= 12;
      }
      const willExpelRival = port.hasRivalPost && port.tariffLevel === "embargo";
      return {
        clovesDelta,
        nutmegDelta,
        goldDelta,
        riceCost: port.riceShipment,
        loyaltyDelta,
        autonomyDelta,
        willExpelRival,
        hasEmbargoPushback
      };
    }
    getTotalCommittedRice() {
      let sum = 0;
      for (const p of Object.values(this.state.ports)) {
        if (!p.isCapital && !p.rebelled) sum += p.riceShipment;
      }
      return sum;
    }
    updatePortTreaty(portId, updates) {
      const port = this.state.ports[portId];
      if (!port || port.isCapital || port.rebelled) return false;
      if (updates.tributeRate) port.tributeRate = updates.tributeRate;
      if (typeof updates.riceShipment === "number") {
        const clamped = Math.max(0, Math.min(30, Math.round(updates.riceShipment / 10) * 10));
        port.riceShipment = clamped;
      }
      if (updates.tariffLevel) port.tariffLevel = updates.tariffLevel;
      port.treatySignedThisSeason = true;
      this.emit("treaty-sealed", { portId, port });
      this.emit("state-changed", this.state);
      this.persistCheckpoint();
      return true;
    }
    sendRoyalDiplomat(portId) {
      const port = this.state.ports[portId];
      if (!port || port.isCapital || port.rebelled) {
        return { ok: false, message: "Cannot send a Royal Diplomat to this port." };
      }
      if (port.compromiseActive) {
        return { ok: false, message: `${port.name} already has a Compromise Rate in place.` };
      }
      if (this.state.diplomats <= 0) {
        return { ok: false, message: "No Royal Diplomats left this season. Advance season to refresh." };
      }
      this.state.diplomats -= 1;
      port.compromiseActive = true;
      port.loyalty = Math.min(100, port.loyalty + 14);
      port.autonomy = Math.min(100, port.autonomy + 12);
      this.state.compromisesNegotiatedCount += 1;
      this.state.score += 120;
      this.recomputeStability();
      this.emit("diplomat-sent", { portId, port });
      this.emit("state-changed", this.state);
      this.persistCheckpoint();
      return {
        ok: true,
        message: `Royal Diplomat negotiated a Compromise Rate in ${port.name}! Local merchants are exempt from embargo pushback.`
      };
    }
    payFestivalGift(portId) {
      const port = this.state.ports[portId];
      if (!port || !port.festivalDemand) {
        return { ok: false, message: "No active festival demand at this port." };
      }
      const spiceType = port.festivalSpiceType;
      const cost = port.festivalSpiceCost;
      if (this.state[spiceType] < cost) {
        return {
          ok: false,
          message: `Need ${cost} ${spiceType === "cloves" ? "Cloves" : "Nutmeg"} in reserve (you have ${this.state[spiceType]}).`
        };
      }
      this.state[spiceType] -= cost;
      port.festivalDemand = false;
      port.loyalty = Math.min(100, port.loyalty + 18);
      port.autonomy = Math.min(100, port.autonomy + 6);
      this.state.crisisResolvedCount += 1;
      this.state.score += 220;
      this.recomputeStability();
      const remaining = Object.values(this.state.ports).filter((p) => p.festivalDemand).length;
      if (remaining === 0 && this.state.season >= 5) {
        this.state.crisisActive = false;
      }
      this.emit("festival-paid", { portId, port, spiceType, cost });
      this.emit("state-changed", this.state);
      this.persistCheckpoint();
      return {
        ok: true,
        message: `Delivered ${cost} ${spiceType} as Royal Festival Gifts to ${port.name}! Loyalty surged.`
      };
    }
    advanceSeason() {
      if (this.state.screen !== "playing") return;
      const javaHarvest = 68;
      let totalRiceSent = 0;
      let totalCloves = 0;
      let totalNutmeg = 0;
      let totalGold = 0;
      const events = [];
      let availableRice = this.state.rice + javaHarvest;
      for (const port of Object.values(this.state.ports)) {
        if (port.isCapital || port.rebelled) continue;
        if (port.riceShipment > availableRice) {
          port.riceShipment = Math.floor(availableRice / 10) * 10;
        }
        const proj = this.projectPort(port);
        availableRice -= proj.riceCost;
        totalRiceSent += proj.riceCost;
        totalCloves += proj.clovesDelta;
        totalNutmeg += proj.nutmegDelta;
        totalGold += proj.goldDelta;
        port.loyalty = Math.max(0, Math.min(100, port.loyalty + proj.loyaltyDelta));
        port.autonomy = Math.max(0, Math.min(100, port.autonomy + proj.autonomyDelta));
        port.treatySignedThisSeason = false;
        if (proj.willExpelRival) {
          port.hasRivalPost = false;
          port.rivalEmbargoTurns += 1;
          this.state.rivalsExpelledCount += 1;
          this.state.score += 180;
          events.push(`Embargo priced rival fleet out of ${port.name}!`);
        }
        if (port.loyalty <= 18) {
          port.rebelled = true;
          events.push(`${port.name} broke away from the Mandala!`);
        }
      }
      const riceNet = javaHarvest - totalRiceSent;
      this.state.rice = Math.max(0, this.state.rice + riceNet);
      this.state.cloves = Math.max(0, this.state.cloves + totalCloves);
      this.state.nutmeg = Math.max(0, this.state.nutmeg + totalNutmeg);
      this.state.gold = Math.max(0, this.state.gold + totalGold);
      this.state.diplomats = this.state.maxDiplomats;
      this.state.score += Math.round(totalCloves * 4 + totalNutmeg * 5 + totalGold * 1.5);
      this.recomputeStability();
      const logEntry = {
        season: this.state.season,
        yearLabel: SEASON_LABELS[this.state.season - 1] ?? `Season ${this.state.season}`,
        riceNet,
        clovesNet: totalCloves,
        nutmegNet: totalNutmeg,
        goldNet: totalGold,
        stabilityEnd: this.state.stability,
        summary: events.length > 0 ? events.join(" ") : "Steady monsoon trade across the archipelago."
      };
      this.state.ledger.unshift(logEntry);
      const rebelCount = Object.values(this.state.ports).filter((p) => p.rebelled).length;
      if (rebelCount >= 2 || this.state.stability <= 22) {
        this.finishGame(
          false,
          rebelCount >= 2 ? `${rebelCount} outer-island ports broke away from the Majapahit Mandala.` : "Mandala Stability fell critically low across the archipelago."
        );
        return;
      }
      if (this.state.season >= this.state.maxSeasons) {
        const won = this.state.stability >= 50 && rebelCount === 0;
        this.finishGame(
          won,
          won ? "You united the Majapahit Mandala through all 8 monsoon seasons, balancing trade, autonomy, and diplomacy!" : "The 8 seasons ended, but unrest left the archipelago weakened. Try balancing tribute and compromise rates."
        );
        return;
      }
      this.state.season += 1;
      this.triggerSeasonEvents(this.state.season);
      this.recomputeStability();
      this.emit("season-advanced", { season: this.state.season, logEntry });
      this.emit("state-changed", this.state);
      this.persistCheckpoint();
    }
    triggerSeasonEvents(season) {
      const queuedExplanations = [];
      if (season === 2) {
        this.state.ports["banda"].hasRivalPost = true;
        this.state.ports["pasai"].hasRivalPost = true;
        this.queueExplanationIfNew("rival_embargo", queuedExplanations);
      } else if (season === 3) {
        this.state.ports["maluku"].hasRivalPost = true;
        this.queueExplanationIfNew("royal_diplomats", queuedExplanations);
      } else if (season === 4) {
        this.state.crisisActive = true;
        const maluku = this.state.ports["maluku"];
        const banda = this.state.ports["banda"];
        const makassar = this.state.ports["makassar"];
        if (!maluku.rebelled) {
          maluku.festivalDemand = true;
          maluku.festivalSpiceType = "cloves";
          maluku.festivalSpiceCost = 14;
          this.state.crisisTotalDemands += 1;
        }
        if (!banda.rebelled) {
          banda.festivalDemand = true;
          banda.festivalSpiceType = "nutmeg";
          banda.festivalSpiceCost = 12;
          banda.hasRivalPost = true;
          this.state.crisisTotalDemands += 1;
        }
        if (!makassar.rebelled) {
          makassar.hasRivalPost = true;
        }
        this.queueExplanationIfNew("festival_crisis", queuedExplanations);
      } else if (season === 5) {
        const palembang = this.state.ports["palembang"];
        if (!palembang.rebelled) {
          palembang.festivalDemand = true;
          palembang.festivalSpiceType = "cloves";
          palembang.festivalSpiceCost = 14;
          this.state.crisisTotalDemands += 1;
        }
      } else if (season === 6) {
        const remaining = Object.values(this.state.ports).filter((p) => p.festivalDemand).length;
        if (remaining === 0) {
          this.state.crisisActive = false;
        }
      }
      if (queuedExplanations.length > 0) {
        this.emit("show-explanation", queuedExplanations[0]);
      }
    }
    queueExplanationIfNew(id, queue) {
      if (!this.state.seenExplanations.includes(id) && SYSTEM_EXPLANATIONS[id]) {
        this.state.seenExplanations.push(id);
        queue.push(SYSTEM_EXPLANATIONS[id]);
      }
    }
    recomputeStability() {
      const outer = Object.values(this.state.ports).filter((p) => !p.isCapital);
      if (outer.length === 0) return;
      let sum = 0;
      for (const p of outer) {
        if (p.rebelled) {
          sum += 0;
        } else {
          sum += p.loyalty * 0.65 + p.autonomy * 0.35;
        }
      }
      this.state.stability = Math.round(sum / outer.length);
    }
    finishGame(victory, reason) {
      this.state.screen = "gameover";
      this.state.victory = victory;
      this.state.endReason = reason;
      if (victory) {
        this.state.score += this.state.stability * 10 + this.state.gold;
      }
      this.state.highScore = Math.max(this.state.highScore, this.state.score);
      this.state.selectedPortId = null;
      void saveState(HIGH_SCORE_KEY, this.state.highScore);
      void deleteState(SAVE_KEY);
      this.hasSavedRun = false;
      this.savedRunCache = null;
      this.emit("game-over", { victory, reason, score: this.state.score });
      this.emit("state-changed", this.state);
    }
    persistCheckpoint() {
      if (this.state.screen !== "playing") return;
      void saveState(SAVE_KEY, { schemaVersion: 1, state: this.state });
      if (this.state.score > this.state.highScore) {
        this.state.highScore = this.state.score;
        void saveState(HIGH_SCORE_KEY, this.state.highScore);
      }
    }
    getCurrentObjectiveText() {
      if (this.state.screen !== "playing") return "";
      const activeFestival = Object.values(this.state.ports).filter((p) => p.festivalDemand);
      const activeRivals = Object.values(this.state.ports).filter((p) => p.hasRivalPost && !p.rebelled);
      const embargoPushback = Object.values(this.state.ports).filter(
        (p) => p.tariffLevel === "embargo" && !p.compromiseActive && !p.rebelled
      );
      if (activeFestival.length > 0) {
        const names = activeFestival.map((p) => p.name).join(", ");
        return `<strong>Festival Crisis:</strong> Tap <strong>${names}</strong> to deliver Royal Spice Gifts, embargo rival posts, and send Royal Diplomats!`;
      }
      if (activeRivals.length > 0) {
        const names = activeRivals.map((p) => p.name).join(", ");
        return `<strong>Rival Fleet Alert:</strong> Tap <strong>${names}</strong> and raise Port Fees to <strong>Heavy Embargo (50%)</strong> to price them out.`;
      }
      if (embargoPushback.length > 0 && this.state.diplomats > 0) {
        return `<strong>Merchant Pushback:</strong> Send a <strong>Royal Diplomat</strong> to <strong>${embargoPushback[0].name}</strong> to negotiate a Compromise Rate.`;
      }
      if (this.state.season === 1) {
        return `<strong>Season 1 Goal:</strong> Tap <strong>Maluku</strong> or <strong>Banda</strong> on the map to ship Rice, set a fair Tribute, and stamp your first Treaty Seal.`;
      }
      return `<strong>Season ${this.state.season} / ${this.state.maxSeasons}:</strong> Review port treaties to balance Autonomy &amp; Tribute, then press <strong>Advance Season</strong>.`;
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    engine;
    soundMgr;
    mapBg;
    lanesGraphics;
    portVisuals = /* @__PURE__ */ new Map();
    ships = [];
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    simTime = 0;
    onStateChangedBound;
    onTreatySealedBound;
    onDiplomatSentBound;
    onFestivalPaidBound;
    onResizeBound;
    constructor() {
      super({ key: "MapScene" });
    }
    init(data) {
      this.engine = data.engine;
      this.soundMgr = data.soundMgr;
      this.portVisuals = /* @__PURE__ */ new Map();
      this.ships = [];
      this.simTime = 0;
    }
    preload() {
      this.load.image("archipelago_chart", "assets/backgrounds/archipelago_chart.png");
      this.load.image("majapahit_capital", "assets/sprites/majapahit_capital.png");
      this.load.image("port_harbor", "assets/sprites/port_harbor.png");
      this.load.image("jong_ship", "assets/sprites/jong_ship.png");
      this.load.image("rival_ship", "assets/sprites/rival_ship.png");
    }
    create() {
      this.mapBg = this.add.image(0, 0, "archipelago_chart").setOrigin(0.5, 0.5).setDepth(0);
      this.lanesGraphics = this.add.graphics().setDepth(2);
      for (let i = 0; i < SEA_LANES.length; i++) {
        const [fromId, toId] = SEA_LANES[i];
        const sprite = this.add.image(0, 0, "jong_ship").setDepth(4).setOrigin(0.5, 0.55);
        this.ships.push({
          sprite,
          fromId,
          toId,
          progress: i * 0.23 % 1,
          speed: 0.045 + i % 3 * 0.012,
          forward: i % 2 === 0
        });
      }
      for (const port of Object.values(this.engine.state.ports)) {
        this.createPortVisual(port);
      }
      this.onStateChangedBound = () => this.refreshPortVisuals();
      this.onTreatySealedBound = ({ portId }) => this.spawnPopFeedback(portId, "Treaty Sealed!", "#f2ca6b");
      this.onDiplomatSentBound = ({ portId }) => this.spawnPopFeedback(portId, "Compromise Rate!", "#6be59d");
      this.onFestivalPaidBound = ({ portId }) => this.spawnPopFeedback(portId, "Festival Honored!", "#ffd66b");
      this.onResizeBound = (size) => this.layoutMap(size.width, size.height);
      this.engine.on("state-changed", this.onStateChangedBound);
      this.engine.on("treaty-sealed", this.onTreatySealedBound);
      this.engine.on("diplomat-sent", this.onDiplomatSentBound);
      this.engine.on("festival-paid", this.onFestivalPaidBound);
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        this.engine.off("state-changed", this.onStateChangedBound);
        this.engine.off("treaty-sealed", this.onTreatySealedBound);
        this.engine.off("diplomat-sent", this.onDiplomatSentBound);
        this.engine.off("festival-paid", this.onFestivalPaidBound);
        this.scale.off("resize", this.onResizeBound);
      });
      this.layoutMap(this.scale.width, this.scale.height);
      this.refreshPortVisuals();
    }
    createPortVisual(port) {
      const container = this.add.container(0, 0).setDepth(6);
      const alertRing = this.add.circle(0, 0, 38, 11940395, 0.22).setStrokeStyle(2.5, 15911531, 0.9);
      alertRing.setVisible(false);
      const ring = this.add.circle(0, 0, 34, 1253938, 0.45).setStrokeStyle(2, 14263361, 0.85);
      const textureKey = port.isCapital ? "majapahit_capital" : "port_harbor";
      const icon = this.add.image(0, -4, textureKey).setOrigin(0.5, 0.5);
      const rivalShip = this.add.image(34, -18, "rival_ship").setOrigin(0.5, 0.5).setVisible(false);
      const labelBg = this.add.rectangle(0, 32, 108, 22, 1253938, 0.9).setStrokeStyle(1.2, 14263361, 0.9);
      const labelText = this.add.text(0, 32, port.name, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#f7ebd2"
      }).setOrigin(0.5, 0.5);
      const barBg = this.add.rectangle(0, 47, 74, 6, 792097, 0.9).setStrokeStyle(1, 10451250, 0.7);
      const barFill = this.add.rectangle(-37, 47, 74, 6, 5814392, 1).setOrigin(0, 0.5);
      const badgeText = this.add.text(0, -38, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#fff6e0",
        backgroundColor: "#8f1d18",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5, 0.5).setVisible(false);
      container.add([alertRing, ring, icon, rivalShip, labelBg, labelText, barBg, barFill, badgeText]);
      const hitZone = new import_phaser.default.Geom.Circle(0, 0, 46);
      container.setInteractive(hitZone, import_phaser.default.Geom.Circle.Contains);
      if (container.input) {
        container.input.cursor = "pointer";
      }
      container.on("pointerdown", () => {
        if (this.engine.state.screen !== "playing" || document.body.classList.contains("modal-open")) return;
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.play("scroll");
        this.engine.selectPort(port.id);
      });
      container.on("pointerover", () => {
        if (this.engine.state.screen !== "playing") return;
        this.tweens.add({
          targets: icon,
          scaleX: icon.getData("baseScale") * 1.1,
          scaleY: icon.getData("baseScale") * 1.1,
          duration: 120,
          ease: "Quad.easeOut"
        });
      });
      container.on("pointerout", () => {
        const base = icon.getData("baseScale") || 0.24;
        this.tweens.add({
          targets: icon,
          scaleX: base,
          scaleY: base,
          duration: 120,
          ease: "Quad.easeOut"
        });
      });
      this.portVisuals.set(port.id, {
        id: port.id,
        container,
        icon,
        ring,
        alertRing,
        labelBg,
        labelText,
        barBg,
        barFill,
        badgeText,
        rivalShip
      });
    }
    getPortScreenPos(portId) {
      const port = this.engine.state.ports[portId];
      if (!port) return { x: this.scale.width / 2, y: this.scale.height / 2 };
      return {
        x: this.mapRect.x + port.mapX * this.mapRect.w,
        y: this.mapRect.y + port.mapY * this.mapRect.h
      };
    }
    layoutMap(width, height) {
      const imgW = 2048;
      const imgH = 1024;
      const isPortrait = height > width;
      const topSafe = isPortrait ? 110 : 72;
      const bottomSafe = isPortrait ? 104 : 74;
      const sideSafe = isPortrait ? 16 : 24;
      const usableW = Math.max(260, width - sideSafe * 2);
      const usableH = Math.max(240, height - topSafe - bottomSafe);
      const coverScale = Math.max(width / imgW, height / imgH);
      this.mapBg.setPosition(width / 2, height / 2).setDisplaySize(imgW * coverScale, imgH * coverScale);
      const fitScale = Math.min(usableW / (imgW * 0.82), usableH / (imgH * 0.72));
      const rectW = Math.min(imgW * coverScale, imgW * fitScale);
      const rectH = rectW * (imgH / imgW);
      const centerX = width / 2;
      const centerY = topSafe + usableH / 2;
      this.mapRect = {
        x: centerX - rectW * 0.44,
        y: centerY - rectH * 0.54,
        w: rectW,
        h: rectH
      };
      const markerScale = import_phaser.default.Math.Clamp(Math.min(width, height) / 1450, 0.16, 0.28);
      const shipScale = import_phaser.default.Math.Clamp(markerScale * 0.62, 0.1, 0.17);
      for (const [id, vis] of this.portVisuals.entries()) {
        const pos = this.getPortScreenPos(id);
        const port = this.engine.state.ports[id];
        const iconScale = port.isCapital ? markerScale * 1.18 : markerScale;
        vis.container.setPosition(pos.x, pos.y);
        vis.icon.setScale(iconScale);
        vis.icon.setData("baseScale", iconScale);
        vis.rivalShip.setScale(shipScale);
        vis.rivalShip.setPosition(iconScale * 135, -iconScale * 65);
        const labelW = Math.max(76, vis.labelText.width + 18);
        vis.labelBg.setSize(labelW, 22);
        vis.barBg.setVisible(!port.isCapital);
        vis.barFill.setVisible(!port.isCapital);
      }
      for (const s of this.ships) {
        s.sprite.setScale(shipScale);
      }
      this.drawSeaLanes();
    }
    drawSeaLanes() {
      this.lanesGraphics.clear();
      this.lanesGraphics.lineStyle(2, 15911531, 0.36);
      for (const [fromId, toId] of SEA_LANES) {
        const a = this.getPortScreenPos(fromId);
        const b = this.getPortScreenPos(toId);
        const dist = import_phaser.default.Math.Distance.Between(a.x, a.y, b.x, b.y);
        const steps = Math.max(6, Math.floor(dist / 16));
        for (let i = 0; i < steps; i += 2) {
          const t0 = i / steps;
          const t1 = Math.min(1, (i + 1) / steps);
          this.lanesGraphics.beginPath();
          this.lanesGraphics.moveTo(import_phaser.default.Math.Linear(a.x, b.x, t0), import_phaser.default.Math.Linear(a.y, b.y, t0));
          this.lanesGraphics.lineTo(import_phaser.default.Math.Linear(a.x, b.x, t1), import_phaser.default.Math.Linear(a.y, b.y, t1));
          this.lanesGraphics.strokePath();
        }
      }
    }
    refreshPortVisuals() {
      const selectedId = this.engine.state.selectedPortId;
      for (const [id, vis] of this.portVisuals.entries()) {
        const port = this.engine.state.ports[id];
        if (!port) continue;
        const isSelected = selectedId === id;
        vis.ring.setStrokeStyle(isSelected ? 3.5 : 2, isSelected ? 16773288 : 14263361, isSelected ? 1 : 0.8);
        vis.ring.setFillStyle(isSelected ? 2905717 : 1253938, isSelected ? 0.65 : 0.42);
        if (!port.isCapital) {
          const ratio = import_phaser.default.Math.Clamp(port.loyalty / 100, 0, 1);
          vis.barFill.setDisplaySize(74 * ratio, 6);
          const color = port.rebelled ? 7020576 : port.loyalty >= 60 ? 5814392 : port.loyalty >= 35 ? 14721590 : 14238523;
          vis.barFill.setFillStyle(color, 1);
        }
        vis.rivalShip.setVisible(port.hasRivalPost && !port.rebelled);
        if (port.rebelled) {
          vis.badgeText.setText("REBELLED").setBackgroundColor("#5c1616").setVisible(true);
          vis.alertRing.setVisible(false);
          vis.icon.setAlpha(0.5);
        } else if (port.festivalDemand) {
          vis.badgeText.setText("FESTIVAL GIFT!").setBackgroundColor("#a85a08").setVisible(true);
          vis.alertRing.setStrokeStyle(3, 16765542, 0.95).setFillStyle(13073182, 0.25).setVisible(true);
          vis.icon.setAlpha(1);
        } else if (port.hasRivalPost) {
          vis.badgeText.setText("RIVAL POST").setBackgroundColor("#9e241e").setVisible(true);
          vis.alertRing.setStrokeStyle(2.5, 16740454, 0.9).setFillStyle(11940395, 0.22).setVisible(true);
          vis.icon.setAlpha(1);
        } else if (port.compromiseActive) {
          vis.badgeText.setText("COMPROMISE").setBackgroundColor("#1f663c").setVisible(true);
          vis.alertRing.setVisible(false);
          vis.icon.setAlpha(1);
        } else {
          vis.badgeText.setVisible(false);
          vis.alertRing.setVisible(false);
          vis.icon.setAlpha(1);
        }
      }
    }
    spawnPopFeedback(portId, text, color) {
      const pos = this.getPortScreenPos(portId);
      const floater = this.add.text(pos.x, pos.y - 46, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "16px",
        fontStyle: "bold",
        color,
        stroke: "#132232",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(20);
      this.tweens.add({
        targets: floater,
        y: pos.y - 92,
        alpha: 0,
        duration: 1200,
        ease: "Cubic.easeOut",
        onComplete: () => floater.destroy()
      });
    }
    stepSimulation(dtSeconds) {
      this.simTime += dtSeconds;
      for (const s of this.ships) {
        s.progress += dtSeconds * s.speed;
        if (s.progress >= 1) {
          s.progress -= 1;
          s.forward = !s.forward;
        }
        const a = this.getPortScreenPos(s.forward ? s.fromId : s.toId);
        const b = this.getPortScreenPos(s.forward ? s.toId : s.fromId);
        const t = s.progress;
        const x = import_phaser.default.Math.Linear(a.x, b.x, t);
        const y = import_phaser.default.Math.Linear(a.y, b.y, t) + Math.sin(this.simTime * 2.5 + t * 6) * 2.5;
        s.sprite.setPosition(x, y);
        s.sprite.setFlipX(b.x < a.x);
      }
      const pulse = 1 + Math.sin(this.simTime * 3.8) * 0.09;
      for (const vis of this.portVisuals.values()) {
        if (vis.alertRing.visible) {
          vis.alertRing.setScale(pulse);
        }
        if (vis.rivalShip.visible) {
          const baseY = -(vis.icon.getData("baseScale") || 0.22) * 65;
          vis.rivalShip.y = baseY + Math.sin(this.simTime * 3.2) * 3;
        }
      }
    }
    update(_time, delta) {
      this.stepSimulation(Math.min(delta, 50) / 1e3);
    }
  };

  // src/ui/hudController.ts
  var HudController = class {
    engine;
    soundMgr;
    // Draft values while editing a port's treaty scroll
    draftPortId = null;
    draftTribute = "balanced";
    draftRice = 10;
    draftTariff = "standard";
    // Tutorial state
    tutorialIndex = 0;
    wizardMode = null;
    toastTimer = null;
    // Cached DOM references
    elTopHud;
    elBottomHud;
    elCrisisBanner;
    elTitleOverlay;
    elBtnStart;
    elBtnContinue;
    elSeason;
    elStabilityBar;
    elStabilityVal;
    elRice;
    elCloves;
    elNutmeg;
    elGold;
    elDiplomats;
    elObjective;
    elBtnNextSeason;
    elBtnMute;
    elTreatyPanel;
    elTreatyPortName;
    elTreatyPortSub;
    elTreatyBody;
    elTreatyFooter;
    elWizardModal;
    elWizardTitle;
    elWizardStepLabel;
    elWizardContent;
    elWizardFooter;
    elLedgerModal;
    elLedgerBody;
    elGlossaryModal;
    elGlossaryBody;
    elEndModal;
    elEndTitle;
    elEndSubtitle;
    elEndBody;
    elToast;
    constructor(engine, soundMgr) {
      this.engine = engine;
      this.soundMgr = soundMgr;
      this.cacheDom();
      this.bindEvents();
      this.renderGlossary();
      this.syncAll();
    }
    q(id) {
      const el = document.getElementById(id);
      if (!el) throw new Error(`Missing required UI element #${id}`);
      return el;
    }
    cacheDom() {
      this.elTopHud = this.q("top-hud");
      this.elBottomHud = this.q("bottom-hud");
      this.elCrisisBanner = this.q("crisis-banner");
      this.elTitleOverlay = this.q("title-overlay");
      this.elBtnStart = this.q("btn-start-game");
      this.elBtnContinue = this.q("btn-continue-game");
      this.elSeason = this.q("hud-season");
      this.elStabilityBar = this.q("hud-stability-bar");
      this.elStabilityVal = this.q("hud-stability-val");
      this.elRice = this.q("res-rice");
      this.elCloves = this.q("res-cloves");
      this.elNutmeg = this.q("res-nutmeg");
      this.elGold = this.q("res-gold");
      this.elDiplomats = this.q("res-diplomats");
      this.elObjective = this.q("objective-text");
      this.elBtnNextSeason = this.q("btn-next-season");
      this.elBtnMute = this.q("btn-mute");
      this.elTreatyPanel = this.q("treaty-panel");
      this.elTreatyPortName = this.q("treaty-port-name");
      this.elTreatyPortSub = this.q("treaty-port-sub");
      this.elTreatyBody = this.q("treaty-body");
      this.elTreatyFooter = this.q("treaty-footer");
      this.elWizardModal = this.q("wizard-modal");
      this.elWizardTitle = this.q("wizard-title");
      this.elWizardStepLabel = this.q("wizard-step-label");
      this.elWizardContent = this.q("wizard-content");
      this.elWizardFooter = this.q("wizard-footer");
      this.elLedgerModal = this.q("ledger-modal");
      this.elLedgerBody = this.q("ledger-body");
      this.elGlossaryModal = this.q("glossary-modal");
      this.elGlossaryBody = this.q("glossary-body");
      this.elEndModal = this.q("end-modal");
      this.elEndTitle = this.q("end-title");
      this.elEndSubtitle = this.q("end-subtitle");
      this.elEndBody = this.q("end-body");
      this.elToast = this.q("toast-box");
    }
    bindEvents() {
      this.elBtnStart.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.play("gong");
        this.engine.startNewGame();
      });
      this.elBtnContinue.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.play("scroll");
        this.engine.continueSavedGame();
      });
      this.elBtnNextSeason.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.play("gong");
        this.engine.selectPort(null);
        this.engine.advanceSeason();
      });
      this.q("btn-ledger").addEventListener("click", () => {
        this.soundMgr.play("scroll");
        this.renderLedger();
        this.elLedgerModal.classList.remove("hidden");
        this.syncModalClass();
      });
      this.q("btn-close-ledger").addEventListener("click", () => this.closeLedger());
      this.q("btn-ledger-done").addEventListener("click", () => this.closeLedger());
      this.q("btn-glossary").addEventListener("click", () => {
        this.soundMgr.play("scroll");
        this.openGlossary();
      });
      this.q("btn-close-glossary").addEventListener("click", () => this.closeGlossary());
      this.q("btn-glossary-done").addEventListener("click", () => this.closeGlossary());
      this.elBtnMute.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        const muted = this.soundMgr.toggleMute();
        this.elBtnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.q("btn-close-treaty").addEventListener("click", () => {
        this.soundMgr.play("click");
        this.engine.selectPort(null);
      });
      this.q("btn-wizard-close").addEventListener("click", () => this.closeWizard());
      this.elCrisisBanner.addEventListener("click", () => {
        this.soundMgr.play("scroll");
        const festivalPort = Object.values(this.engine.state.ports).find((p) => p.festivalDemand);
        if (festivalPort) {
          this.engine.selectPort(festivalPort.id);
        }
      });
      this.q("btn-play-again").addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.play("gong");
        this.elEndModal.classList.add("hidden");
        this.syncModalClass();
        this.engine.startNewGame();
      });
      this.engine.on("storage-ready", ({ hasSavedRun }) => {
        this.elBtnContinue.classList.toggle("hidden", !hasSavedRun);
      });
      this.engine.on("state-changed", () => this.syncAll());
      this.engine.on("port-selected", (portId) => {
        if (portId) {
          const port = this.engine.state.ports[portId];
          if (port) {
            this.draftPortId = port.id;
            this.draftTribute = port.tributeRate;
            this.draftRice = port.riceShipment;
            this.draftTariff = port.tariffLevel;
          }
        } else {
          this.draftPortId = null;
        }
        this.renderTreatyPanel();
      });
      this.engine.on("show-tutorial", () => {
        this.tutorialIndex = 0;
        this.wizardMode = "tutorial";
        this.renderTutorialStep();
      });
      this.engine.on("show-explanation", (dialog) => {
        this.soundMgr.play("gong");
        this.wizardMode = "explanation";
        this.renderExplanation(dialog);
      });
      this.engine.on("season-advanced", ({ season }) => {
        this.showToast(`Entered Season ${season}: ${SEASON_LABELS[season - 1] ?? ""}`);
      });
      this.engine.on("game-over", () => {
        this.soundMgr.play("gong");
        this.renderEndModal();
      });
    }
    syncModalClass() {
      const anyModalOpen = !this.elWizardModal.classList.contains("hidden") || !this.elLedgerModal.classList.contains("hidden") || !this.elGlossaryModal.classList.contains("hidden") || !this.elEndModal.classList.contains("hidden");
      document.body.classList.toggle("modal-open", anyModalOpen);
    }
    syncAll() {
      const s = this.engine.state;
      const isPlaying = s.screen === "playing";
      const isTitle = s.screen === "title";
      this.elTitleOverlay.classList.toggle("hidden", !isTitle);
      this.elTopHud.classList.toggle("hidden", !isPlaying);
      this.elBottomHud.classList.toggle("hidden", !isPlaying);
      this.elBtnMute.textContent = this.soundMgr.isMuted() ? "Sound: Off" : "Sound: On";
      if (!isPlaying) {
        this.elTreatyPanel.classList.add("hidden");
        this.elCrisisBanner.classList.add("hidden");
        this.elWizardModal.classList.add("hidden");
        this.syncModalClass();
        return;
      }
      this.syncModalClass();
      const seasonLabel = SEASON_LABELS[s.season - 1] ?? `Season ${s.season}`;
      this.elSeason.textContent = `S${s.season}/${s.maxSeasons} \xB7 ${seasonLabel}`;
      this.elStabilityVal.textContent = `${s.stability}%`;
      this.elStabilityBar.style.width = `${Math.max(4, Math.min(100, s.stability))}%`;
      this.elStabilityBar.style.background = s.stability >= 60 ? "linear-gradient(90deg, #d9a441 0%, #58b878 100%)" : s.stability >= 38 ? "linear-gradient(90deg, #c77b1e 0%, #f2ca6b 100%)" : "linear-gradient(90deg, #8f1d18 0%, #e05a4f 100%)";
      this.elRice.textContent = String(s.rice);
      this.elCloves.textContent = String(s.cloves);
      this.elNutmeg.textContent = String(s.nutmeg);
      this.elGold.textContent = String(s.gold);
      this.elDiplomats.textContent = `${s.diplomats}/${s.maxDiplomats}`;
      const festivalPorts = Object.values(s.ports).filter((p) => p.festivalDemand);
      if (s.crisisActive && festivalPorts.length > 0) {
        this.elCrisisBanner.textContent = `FESTIVAL CRISIS: ${festivalPorts.map((p) => p.name).join(" & ")} demand Royal Spice Gifts! Tap here to respond.`;
        this.elCrisisBanner.classList.remove("hidden");
      } else {
        this.elCrisisBanner.classList.add("hidden");
      }
      this.elObjective.innerHTML = this.engine.getCurrentObjectiveText();
      this.elBtnNextSeason.textContent = s.season >= s.maxSeasons ? "Complete Mandate \u2192" : `Advance to Season ${s.season + 1} \u2192`;
      this.renderTreatyPanel();
    }
    renderTreatyPanel() {
      const portId = this.engine.state.selectedPortId;
      if (!portId || this.engine.state.screen !== "playing") {
        this.elTreatyPanel.classList.add("hidden");
        return;
      }
      const port = this.engine.state.ports[portId];
      if (!port) {
        this.elTreatyPanel.classList.add("hidden");
        return;
      }
      this.elTreatyPanel.classList.remove("hidden");
      this.elTreatyPortName.textContent = port.name;
      this.elTreatyPortSub.textContent = `${port.rulerTitle} \xB7 ${port.region}`;
      if (port.isCapital) {
        const committedRice = this.engine.getTotalCommittedRice();
        this.elTreatyBody.innerHTML = `
        <div class="section-box">
          <p style="margin:0 0 8px;font-size:14px;line-height:1.45;">${port.description}</p>
          <div class="preview-strip">
            <strong>Java Seasonal Harvest:</strong> +68 Rice per season.<br>
            <strong>Currently Committed Shipments:</strong> ${committedRice} Rice across outer islands.<br>
            <strong>Royal Diplomats Ready:</strong> ${this.engine.state.diplomats} / ${this.engine.state.maxDiplomats}
          </div>
        </div>
        <div class="section-box">
          <div class="section-title">Mahapatih Strategy Tip</div>
          <p style="margin:0;font-size:13.5px;line-height:1.4;">
            Tap outer-island ports (<strong>Maluku</strong>, <strong>Banda</strong>, <strong>Makassar</strong>, <strong>Palembang</strong>, <strong>Pasai</strong>) to sign spice exchange pacts, raise tariffs on rival fleets, and dispatch Royal Diplomats.
          </p>
        </div>
      `;
        this.elTreatyFooter.innerHTML = `<button class="btn-secondary" id="btn-capital-close" type="button">Return to Chart</button>`;
        this.elTreatyFooter.querySelector("#btn-capital-close")?.addEventListener("click", () => {
          this.soundMgr.play("click");
          this.engine.selectPort(null);
        });
        return;
      }
      if (port.rebelled) {
        this.elTreatyBody.innerHTML = `
        <div class="section-box">
          <span class="alert-pill rival">Port Rebelled</span>
          <p style="margin:6px 0 0;font-size:14px;line-height:1.45;">
            ${port.name} has broken away from the Majapahit Mandala due to low loyalty. Focus your treaties and Royal Diplomats on keeping the remaining ports united!
          </p>
        </div>
      `;
        this.elTreatyFooter.innerHTML = `<button class="btn-secondary" id="btn-rebel-close" type="button">Close Scroll</button>`;
        this.elTreatyFooter.querySelector("#btn-rebel-close")?.addEventListener("click", () => {
          this.soundMgr.play("click");
          this.engine.selectPort(null);
        });
        return;
      }
      const previewPort = {
        ...port,
        tributeRate: this.draftTribute,
        riceShipment: this.draftRice,
        tariffLevel: this.draftTariff
      };
      const proj = this.engine.projectPort(previewPort);
      let statusPills = "";
      if (port.festivalDemand) {
        statusPills += `<span class="alert-pill festival">Festival Crisis: Demands ${port.festivalSpiceCost} ${port.festivalSpiceType === "cloves" ? "Cloves" : "Nutmeg"}</span>`;
      }
      if (port.hasRivalPost) {
        statusPills += `<span class="alert-pill rival">Rival Fleet Post Active</span>`;
      }
      if (port.compromiseActive) {
        statusPills += `<span class="alert-pill compromise">Compromise Rate Active</span>`;
      }
      const loyaltyColor = port.loyalty >= 60 ? "#2f7d4f" : port.loyalty >= 35 ? "#c77b1e" : "#b6322b";
      const autonomyColor = port.autonomy >= 60 ? "#25608a" : "#8a5d26";
      const spiceOutLabel = proj.clovesDelta > 0 && proj.nutmegDelta > 0 ? `+${proj.clovesDelta} Cloves, +${proj.nutmegDelta} Nutmeg` : proj.clovesDelta > 0 ? `+${proj.clovesDelta} Cloves` : proj.nutmegDelta > 0 ? `+${proj.nutmegDelta} Nutmeg` : "Gold & Maritime Trade";
      const loyaltySign = proj.loyaltyDelta >= 0 ? "+" : "";
      const autonomySign = proj.autonomyDelta >= 0 ? "+" : "";
      this.elTreatyBody.innerHTML = `
      <div>${statusPills}</div>
      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-card-label"><span>Port Loyalty</span><span class="stat-card-val">${port.loyalty}%</span></div>
          <div class="meter-track"><div class="meter-fill" style="width:${port.loyalty}%;background:${loyaltyColor};"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label"><span class="vocab-link" data-vocab="autonomy">Autonomy ?</span><span class="stat-card-val">${port.autonomy}%</span></div>
          <div class="meter-track"><div class="meter-fill" style="width:${port.autonomy}%;background:${autonomyColor};"></div></div>
        </div>
      </div>

      <div class="section-box">
        <div class="section-title">
          <span>1. <span class="vocab-link" data-vocab="tribute">Tribute</span> Obligation</span>
          <span style="font-size:12px;font-weight:400;color:var(--ink-muted);">Specialty: ${port.specialty.toUpperCase()}</span>
        </div>
        <div class="option-row" id="opt-tribute">
          <button type="button" class="opt-btn ${this.draftTribute === "light" ? "active" : ""}" data-val="light">Light<span class="sub">+Loyalty</span></button>
          <button type="button" class="opt-btn ${this.draftTribute === "balanced" ? "active" : ""}" data-val="balanced">Balanced<span class="sub">Steady</span></button>
          <button type="button" class="opt-btn ${this.draftTribute === "heavy" ? "active" : ""}" data-val="heavy">Heavy<span class="sub">+Spice, -Trust</span></button>
        </div>
      </div>

      <div class="section-box">
        <div class="section-title">
          <span>2. Javanese Rice Shipment</span>
          <span style="font-size:12px;font-weight:400;color:var(--ink-muted);">Feeds island farmers</span>
        </div>
        <div class="option-row four-col" id="opt-rice">
          <button type="button" class="opt-btn ${this.draftRice === 0 ? "active" : ""}" data-val="0">0<span class="sub">None</span></button>
          <button type="button" class="opt-btn ${this.draftRice === 10 ? "active" : ""}" data-val="10">10<span class="sub">Fair</span></button>
          <button type="button" class="opt-btn ${this.draftRice === 20 ? "active" : ""}" data-val="20">20<span class="sub">Generous</span></button>
          <button type="button" class="opt-btn ${this.draftRice === 30 ? "active" : ""}" data-val="30">30<span class="sub">Abundant</span></button>
        </div>
      </div>

      <div class="section-box">
        <div class="section-title">
          <span>3. <span class="vocab-link" data-vocab="tariff">Port Fee</span> &amp; <span class="vocab-link" data-vocab="embargo">Embargo</span></span>
        </div>
        <div class="option-row" id="opt-tariff">
          <button type="button" class="opt-btn ${this.draftTariff === "standard" ? "active" : ""}" data-val="standard">Standard<span class="sub">5% Fee</span></button>
          <button type="button" class="opt-btn ${this.draftTariff === "protective" ? "active" : ""}" data-val="protective">Protective<span class="sub">20% Fee</span></button>
          <button type="button" class="opt-btn danger ${this.draftTariff === "embargo" ? "active" : ""}" data-val="embargo">Embargo<span class="sub">50% Fee</span></button>
        </div>
      </div>

      <div class="preview-strip">
        <strong>Projected Next Season:</strong> ${spiceOutLabel}, +${proj.goldDelta} Gold, -${proj.riceCost} Rice<br>
        <strong>Mood:</strong> Loyalty ${loyaltySign}${proj.loyaltyDelta}, Autonomy ${autonomySign}${proj.autonomyDelta}
        ${proj.willExpelRival ? '<br><strong style="color:#1f663c;">&check; Heavy Port Fees will price the Rival Fleet out!</strong>' : ""}
        ${proj.hasEmbargoPushback ? '<br><strong style="color:#9e241e;">&excl; Embargo causes merchant pushback \u2014 send a Royal Diplomat!</strong>' : ""}
      </div>

      <div class="section-box action-card">
        <div class="section-title">4. Diplomatic Envoy Actions</div>
        ${port.festivalDemand ? `<button type="button" class="action-btn-full festival-btn" id="btn-pay-festival" ${this.engine.state[port.festivalSpiceType] < port.festivalSpiceCost ? "disabled" : ""}>
                <span>Pay Festival Leaders (${port.festivalSpiceCost} ${port.festivalSpiceType === "cloves" ? "Cloves" : "Nutmeg"})</span>
                <span>+18 Loyalty</span>
              </button>` : ""}
        <button type="button" class="action-btn-full" id="btn-send-diplomat" ${port.compromiseActive || this.engine.state.diplomats <= 0 ? "disabled" : ""}>
          <span>${port.compromiseActive ? "Compromise Rate Active" : "Send Royal Diplomat (Compromise Rate)"}</span>
          <span>${port.compromiseActive ? "Done" : "1 Diplomat"}</span>
        </button>
      </div>
    `;
      this.elTreatyFooter.innerHTML = `
      <button class="btn-secondary" id="btn-cancel-treaty" type="button">Close</button>
      <button class="btn-primary" id="btn-seal-treaty" type="button">Stamp Treaty Seal</button>
    `;
      this.elTreatyBody.querySelectorAll("#opt-tribute .opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.soundMgr.play("click");
          this.draftTribute = btn.dataset.val;
          this.renderTreatyPanel();
        });
      });
      this.elTreatyBody.querySelectorAll("#opt-rice .opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.soundMgr.play("click");
          this.draftRice = Number(btn.dataset.val || 10);
          this.renderTreatyPanel();
        });
      });
      this.elTreatyBody.querySelectorAll("#opt-tariff .opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.soundMgr.play("click");
          this.draftTariff = btn.dataset.val;
          this.renderTreatyPanel();
        });
      });
      this.elTreatyBody.querySelectorAll(".vocab-link").forEach((el) => {
        el.addEventListener("click", () => {
          this.soundMgr.play("scroll");
          this.openGlossary(el.dataset.vocab);
        });
      });
      this.elTreatyBody.querySelector("#btn-send-diplomat")?.addEventListener("click", () => {
        const res = this.engine.sendRoyalDiplomat(port.id);
        if (res.ok) {
          this.soundMgr.play("diplomat");
        } else {
          this.soundMgr.play("click");
        }
        this.showToast(res.message);
      });
      this.elTreatyBody.querySelector("#btn-pay-festival")?.addEventListener("click", () => {
        const res = this.engine.payFestivalGift(port.id);
        if (res.ok) {
          this.soundMgr.play("coin");
        } else {
          this.soundMgr.play("click");
        }
        this.showToast(res.message);
      });
      this.elTreatyFooter.querySelector("#btn-cancel-treaty")?.addEventListener("click", () => {
        this.soundMgr.play("click");
        this.engine.selectPort(null);
      });
      this.elTreatyFooter.querySelector("#btn-seal-treaty")?.addEventListener("click", () => {
        this.soundMgr.play("seal");
        this.engine.updatePortTreaty(port.id, {
          tributeRate: this.draftTribute,
          riceShipment: this.draftRice,
          tariffLevel: this.draftTariff
        });
        this.showToast(`Royal Treaty sealed for ${port.name}!`);
        this.engine.selectPort(null);
      });
    }
    renderTutorialStep() {
      const step = TUTORIAL_STEPS[this.tutorialIndex];
      if (!step) {
        this.closeWizard();
        return;
      }
      this.elWizardTitle.textContent = step.title;
      this.elWizardStepLabel.textContent = step.subtitle;
      const vocab = step.vocabKey ? GLOSSARY_TERMS.find((g) => g.id === step.vocabKey) : null;
      this.elWizardContent.innerHTML = step.paragraphs.map((p) => `<p>${p}</p>`).join("") + (vocab ? `<div class="vocab-callout"><strong>Key Term \u2014 ${vocab.term}:</strong> ${vocab.definition}</div>` : "");
      const isLast = this.tutorialIndex >= TUTORIAL_STEPS.length - 1;
      this.elWizardFooter.innerHTML = `
      <button class="btn-secondary" id="btn-tut-skip" type="button">Skip Briefing</button>
      <button class="btn-primary" id="btn-tut-next" type="button">${isLast ? "Begin Diplomacy" : "Next Step \u2192"}</button>
    `;
      this.elWizardFooter.querySelector("#btn-tut-skip")?.addEventListener("click", () => {
        this.soundMgr.play("click");
        this.engine.completeTutorial();
        this.closeWizard();
      });
      this.elWizardFooter.querySelector("#btn-tut-next")?.addEventListener("click", () => {
        this.soundMgr.play("click");
        if (isLast) {
          this.engine.completeTutorial();
          this.closeWizard();
        } else {
          this.tutorialIndex += 1;
          this.renderTutorialStep();
        }
      });
      this.elWizardModal.classList.remove("hidden");
      this.syncModalClass();
    }
    renderExplanation(dialog) {
      this.elWizardTitle.textContent = dialog.title;
      this.elWizardStepLabel.textContent = dialog.subtitle;
      const vocab = dialog.vocabKey ? GLOSSARY_TERMS.find((g) => g.id === dialog.vocabKey) : null;
      this.elWizardContent.innerHTML = dialog.paragraphs.map((p) => `<p>${p}</p>`).join("") + (vocab ? `<div class="vocab-callout"><strong>Key Term \u2014 ${vocab.term}:</strong> ${vocab.definition}</div>` : "");
      this.elWizardFooter.innerHTML = `
      <button class="btn-primary" id="btn-exp-ok" type="button">Understood, Envoy</button>
    `;
      this.elWizardFooter.querySelector("#btn-exp-ok")?.addEventListener("click", () => {
        this.soundMgr.play("click");
        this.closeWizard();
      });
      this.elWizardModal.classList.remove("hidden");
      this.syncModalClass();
    }
    closeWizard() {
      this.wizardMode = null;
      this.elWizardModal.classList.add("hidden");
      this.syncModalClass();
    }
    renderLedger() {
      const s = this.engine.state;
      let projCloves = 0;
      let projNutmeg = 0;
      let projGold = 0;
      let projRice = 0;
      for (const p of Object.values(s.ports)) {
        const pr = this.engine.projectPort(p);
        projCloves += pr.clovesDelta;
        projNutmeg += pr.nutmegDelta;
        projGold += pr.goldDelta;
        projRice += pr.riceCost;
      }
      const rowsHtml = s.ledger.length === 0 ? `<tr><td colspan="6" style="text-align:center;color:var(--ink-muted);">No completed seasons yet. Seal treaties and advance Season 1!</td></tr>` : s.ledger.map(
        (entry) => `
          <tr>
            <td><strong>S${entry.season}</strong></td>
            <td>${entry.riceNet >= 0 ? "+" : ""}${entry.riceNet}</td>
            <td>+${entry.clovesNet}</td>
            <td>+${entry.nutmegNet}</td>
            <td>+${entry.goldNet}</td>
            <td>${entry.stabilityEnd}%</td>
          </tr>
          <tr>
            <td colspan="6" style="font-size:12px;color:var(--ink-muted);padding-top:2px;">${entry.summary}</td>
          </tr>
        `
      ).join("");
      this.elLedgerBody.innerHTML = `
      <div class="section-box">
        <div class="section-title">Current Season Projected Balance Sheet</div>
        <div class="preview-strip">
          <strong>Java Rice Harvest:</strong> +68 &nbsp;|&nbsp; <strong>Committed Exports:</strong> -${projRice} &nbsp;|&nbsp; <strong>Net Rice:</strong> ${68 - projRice >= 0 ? "+" : ""}${68 - projRice}<br>
          <strong>Expected Imports:</strong> +${projCloves} Cloves, +${projNutmeg} Nutmeg, +${projGold} Gold Dinars
        </div>
      </div>
      <div class="section-box">
        <div class="section-title">Historical Season Log</div>
        <table class="ledger-table">
          <thead>
            <tr>
              <th>Season</th>
              <th>Rice</th>
              <th>Cloves</th>
              <th>Nutmeg</th>
              <th>Gold</th>
              <th>Mandala</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
    }
    closeLedger() {
      this.soundMgr.play("click");
      this.elLedgerModal.classList.add("hidden");
      this.syncModalClass();
    }
    renderGlossary() {
      this.elGlossaryBody.innerHTML = GLOSSARY_TERMS.map(
        (item) => `
      <div class="glossary-item" id="glossary-term-${item.id}">
        <h4>${item.term}</h4>
        <p>${item.definition}</p>
        <div class="example">${item.example}</div>
      </div>
    `
      ).join("");
    }
    openGlossary(focusTermId) {
      this.elGlossaryModal.classList.remove("hidden");
      this.syncModalClass();
      if (focusTermId) {
        const target = document.getElementById(`glossary-term-${focusTermId}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.style.borderColor = "#b6322b";
          window.setTimeout(() => {
            target.style.borderColor = "";
          }, 1600);
        }
      }
    }
    closeGlossary() {
      this.soundMgr.play("click");
      this.elGlossaryModal.classList.add("hidden");
      this.syncModalClass();
    }
    renderEndModal() {
      const s = this.engine.state;
      const unitedPorts = Object.values(s.ports).filter((p) => !p.isCapital && !p.rebelled).length;
      this.elEndTitle.textContent = s.victory ? "Mandala United \u2014 Victory!" : "Mandala Fractured \u2014 Try Again";
      this.elEndSubtitle.textContent = `Final Score: ${s.score} (Best: ${s.highScore})`;
      this.elEndBody.innerHTML = `
      <p>${s.endReason}</p>
      <div class="preview-strip" style="margin:10px 0;">
        <strong>Mandala Stability:</strong> ${s.stability}%<br>
        <strong>United Outer Ports:</strong> ${unitedPorts} / 5<br>
        <strong>Festival Demands Fulfilled:</strong> ${s.crisisResolvedCount} / ${Math.max(1, s.crisisTotalDemands)}<br>
        <strong>Rival Fleet Posts Priced Out:</strong> ${s.rivalsExpelledCount}<br>
        <strong>Compromise Rates Negotiated:</strong> ${s.compromisesNegotiatedCount}
      </div>
      <div class="vocab-callout">
        <strong>Real-World Takeaway:</strong> Successful maritime networks like 14th-century Majapahit relied on mutually beneficial trade (rice for spices), targeted tariffs against unfair rivals, and diplomatic compromise to respect local autonomy.
      </div>
    `;
      this.elEndModal.classList.remove("hidden");
      this.syncModalClass();
    }
    showToast(msg) {
      this.elToast.textContent = msg;
      this.elToast.classList.add("show");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.elToast.classList.remove("show");
        this.toastTimer = null;
      }, 3200);
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 1500))
        ]);
      } catch {
      }
    }
    const soundMgr = new SoundManager();
    void soundMgr.preload();
    const engine = new SimulationEngine();
    void engine.hydrateStorage();
    const mapScene = new MapScene();
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#132232",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    };
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.scene.start("MapScene", { engine, soundMgr });
    phaserGame.events.once("ready", () => {
      const canvas = phaserGame.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    new HudController(engine, soundMgr);
    const handle = {
      get state() {
        const s = engine.state;
        const rebelCount = Object.values(s.ports).filter((p) => p.rebelled).length;
        return {
          screen: s.screen,
          score: s.score,
          lives: Math.max(0, 2 - rebelCount),
          season: s.season,
          stability: s.stability,
          rice: s.rice,
          cloves: s.cloves,
          nutmeg: s.nutmeg,
          gold: s.gold,
          diplomats: s.diplomats,
          crisisActive: s.crisisActive,
          selectedPortId: s.selectedPortId,
          player: { x: 0.395, y: 0.74 }
        };
      },
      sim(seconds) {
        const scene = phaserGame.scene.getScene("MapScene");
        if (scene && scene.scene.isActive()) {
          const steps = Math.max(1, Math.ceil(seconds / 0.05));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            scene.stepSimulation(dt);
          }
        }
      },
      pause() {
        phaserGame.scene.pause("MapScene");
      },
      resume() {
        phaserGame.scene.resume("MapScene");
      },
      startNewGame() {
        engine.startNewGame();
      },
      selectPort(portId) {
        engine.selectPort(portId);
      },
      advanceSeason() {
        engine.advanceSeason();
      }
    };
    window.game = handle;
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUxzSDdCVC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NvdW5kTWFuYWdlci50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2dhbWVEYXRhLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uL2VuZ2luZS50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy91aS9odWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBTb3VuZE1hbmFnZXIgfSBmcm9tICcuL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgeyBTaW11bGF0aW9uRW5naW5lIH0gZnJvbSAnLi9zaW11bGF0aW9uL2VuZ2luZSc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL2h1ZENvbnRyb2xsZXInO1xuaW1wb3J0IHR5cGUgeyBHYW1lSGFuZGxlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgbG9jYWwgb2ZmbGluZSBPRkwgU3BlY3RyYWwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBDYW52YXMgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlPHZvaWQ+KChyZXNvbHZlKSA9PiB3aW5kb3cuc2V0VGltZW91dChyZXNvbHZlLCAxNTAwKSksXG4gICAgICBdKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGxiYWNrIHRvIEdlb3JnaWEgc2VyaWZcbiAgICB9XG4gIH1cblxuICBjb25zdCBzb3VuZE1nciA9IG5ldyBTb3VuZE1hbmFnZXIoKTtcbiAgdm9pZCBzb3VuZE1nci5wcmVsb2FkKCk7XG5cbiAgY29uc3QgZW5naW5lID0gbmV3IFNpbXVsYXRpb25FbmdpbmUoKTtcbiAgdm9pZCBlbmdpbmUuaHlkcmF0ZVN0b3JhZ2UoKTtcblxuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxMzIyMzInLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuICBwaGFzZXJHYW1lLnNjZW5lLnN0YXJ0KCdNYXBTY2VuZScsIHsgZW5naW5lLCBzb3VuZE1nciB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgcGhhc2VyR2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gcGhhc2VyR2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIE1vdW50IGRpZWdldGljIEhUTUwvQ1NTIEhVRCAmIFRyZWF0eSBTY3JvbGwgQ29udHJvbGxlclxuICBuZXcgSHVkQ29udHJvbGxlcihlbmdpbmUsIHNvdW5kTWdyKTtcblxuICAvLyBSZWdpc3RlciBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgYW5kIGluc3BlY3Rpb25cbiAgY29uc3QgaGFuZGxlOiBHYW1lSGFuZGxlID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHMgPSBlbmdpbmUuc3RhdGU7XG4gICAgICBjb25zdCByZWJlbENvdW50ID0gT2JqZWN0LnZhbHVlcyhzLnBvcnRzKS5maWx0ZXIoKHApID0+IHAucmViZWxsZWQpLmxlbmd0aDtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzLnNjb3JlLFxuICAgICAgICBsaXZlczogTWF0aC5tYXgoMCwgMiAtIHJlYmVsQ291bnQpLFxuICAgICAgICBzZWFzb246IHMuc2Vhc29uLFxuICAgICAgICBzdGFiaWxpdHk6IHMuc3RhYmlsaXR5LFxuICAgICAgICByaWNlOiBzLnJpY2UsXG4gICAgICAgIGNsb3Zlczogcy5jbG92ZXMsXG4gICAgICAgIG51dG1lZzogcy5udXRtZWcsXG4gICAgICAgIGdvbGQ6IHMuZ29sZCxcbiAgICAgICAgZGlwbG9tYXRzOiBzLmRpcGxvbWF0cyxcbiAgICAgICAgY3Jpc2lzQWN0aXZlOiBzLmNyaXNpc0FjdGl2ZSxcbiAgICAgICAgc2VsZWN0ZWRQb3J0SWQ6IHMuc2VsZWN0ZWRQb3J0SWQsXG4gICAgICAgIHBsYXllcjogeyB4OiAwLjM5NSwgeTogMC43NCB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgIGNvbnN0IHNjZW5lID0gcGhhc2VyR2FtZS5zY2VuZS5nZXRTY2VuZSgnTWFwU2NlbmUnKSBhcyBNYXBTY2VuZSB8IG51bGw7XG4gICAgICBpZiAoc2NlbmUgJiYgc2NlbmUuc2NlbmUuaXNBY3RpdmUoKSkge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4wNSkpO1xuICAgICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgc2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpOiB2b2lkIHtcbiAgICAgIHBoYXNlckdhbWUuc2NlbmUucGF1c2UoJ01hcFNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKTogdm9pZCB7XG4gICAgICBwaGFzZXJHYW1lLnNjZW5lLnJlc3VtZSgnTWFwU2NlbmUnKTtcbiAgICB9LFxuICAgIHN0YXJ0TmV3R2FtZSgpOiB2b2lkIHtcbiAgICAgIGVuZ2luZS5zdGFydE5ld0dhbWUoKTtcbiAgICB9LFxuICAgIHNlbGVjdFBvcnQocG9ydElkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgICBlbmdpbmUuc2VsZWN0UG9ydChwb3J0SWQpO1xuICAgIH0sXG4gICAgYWR2YW5jZVNlYXNvbigpOiB2b2lkIHtcbiAgICAgIGVuZ2luZS5hZHZhbmNlU2Vhc29uKCk7XG4gICAgfSxcbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IGhhbmRsZTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9ICdjbGljaycgfCAnc2Nyb2xsJyB8ICdzZWFsJyB8ICdjb2luJyB8ICdnb25nJyB8ICdkaXBsb21hdCc7XG5cbmV4cG9ydCBjbGFzcyBTb3VuZE1hbmFnZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzYsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2FyY2hpcGVsYWdvX3NwaWNlX2Vudm95X211dGUnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vZ2FtZWxhbl9iZ20ubXAzJyxcbiAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICAgICAgc2Nyb2xsOiAnYXNzZXRzL2F1ZGlvL3NmeF9zY3JvbGwud2F2JyxcbiAgICAgIHNlYWw6ICdhc3NldHMvYXVkaW8vc2Z4X3NlYWwud2F2JyxcbiAgICAgIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW4ud2F2JyxcbiAgICAgIGdvbmc6ICdhc3NldHMvYXVkaW8vc2Z4X2dvbmcud2F2JyxcbiAgICAgIGRpcGxvbWF0OiAnYXNzZXRzL2F1ZGlvL3NmeF9kaXBsb21hdC53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXkoa2V5OiBTZnhLZXkpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIHsgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB0eXBlIHsgRXhwbGFuYXRpb25EaWFsb2csIEdsb3NzYXJ5VGVybSwgUG9ydENvbmZpZywgVHV0b3JpYWxTdGVwIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFYX1NFQVNPTlMgPSA4O1xuXG5leHBvcnQgY29uc3QgU0VBU09OX0xBQkVMUzogc3RyaW5nW10gPSBbXG4gICdXZXN0IE1vbnNvb24gXHUwMEI3IDEzNjUnLFxuICAnRWFzdCBNb25zb29uIFx1MDBCNyAxMzY1JyxcbiAgJ0hhcnZlc3QgV2luZHMgXHUwMEI3IDEzNjYnLFxuICAnR3JhbmQgRmVzdGl2YWwgXHUwMEI3IDEzNjYnLFxuICAnQ3Jpc2lzIE1vbnNvb24gXHUwMEI3IDEzNjYnLFxuICAnVHJhZGUgUmVuZXdhbCBcdTAwQjcgMTM2NycsXG4gICdIaWdoIFNlYXMgXHUwMEI3IDEzNjcnLFxuICAnTWFuZGFsYSBTdW1taXQgXHUwMEI3IDEzNjcnLFxuXTtcblxuZXhwb3J0IGNvbnN0IFBPUlRfQ09ORklHUzogUG9ydENvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6ICd0cm93dWxhbicsXG4gICAgbmFtZTogJ1Ryb3d1bGFuJyxcbiAgICByZWdpb246ICdFYXN0IEphdmEgXHUwMEI3IE1hamFwYWhpdCBDYXBpdGFsJyxcbiAgICBydWxlclRpdGxlOiAnUm95YWwgQ291cnQgb2YgTWFqYXBhaGl0JyxcbiAgICBpc0NhcGl0YWw6IHRydWUsXG4gICAgc3BlY2lhbHR5OiAncmljZScsXG4gICAgbWFwWDogMC4zOTUsXG4gICAgbWFwWTogMC43NCxcbiAgICBiYXNlTG95YWx0eTogMTAwLFxuICAgIGJhc2VBdXRvbm9teTogMTAwLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0hlYXJ0IG9mIHRoZSBNYWphcGFoaXQgbWFuZGFsYS4gRmVydGlsZSB2b2xjYW5pYyByaWNlIHBsYWlucyBzdXBwbHkgZ3JhaW4gc2hpcHMgc2FpbGluZyB0byBzcGljZSBpc2xhbmRzIGFjcm9zcyB0aGUgYXJjaGlwZWxhZ28uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncGFzYWknLFxuICAgIG5hbWU6ICdQYXNhaScsXG4gICAgcmVnaW9uOiAnTm9ydGhlcm4gU3VtYXRyYScsXG4gICAgcnVsZXJUaXRsZTogJ1N1bHRhbmF0ZSBIYXJib3IgQ291bmNpbCcsXG4gICAgaXNDYXBpdGFsOiBmYWxzZSxcbiAgICBzcGVjaWFsdHk6ICdwZXBwZXInLFxuICAgIG1hcFg6IDAuMDg1LFxuICAgIG1hcFk6IDAuMjg1LFxuICAgIGJhc2VMb3lhbHR5OiA2OCxcbiAgICBiYXNlQXV0b25vbXk6IDcyLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0tleSBTdHJhaXQgb2YgTWFsYWNjYSBnYXRld2F5IGNvbm5lY3RpbmcgSW5kaWFuIE9jZWFuIG1lcmNoYW50cyB3aXRoIEphdmEuIFZhbHVlcyBsb2NhbCBhdXRvbm9teSBhbmQgZmFpciBoYXJib3IgdGFyaWZmcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwYWxlbWJhbmcnLFxuICAgIG5hbWU6ICdQYWxlbWJhbmcnLFxuICAgIHJlZ2lvbjogJ1NvdXRoZWFzdGVybiBTdW1hdHJhJyxcbiAgICBydWxlclRpdGxlOiAnTXVzaSBSaXZlciBBZGlwYXRpJyxcbiAgICBpc0NhcGl0YWw6IGZhbHNlLFxuICAgIHNwZWNpYWx0eTogJ2dvbGQnLFxuICAgIG1hcFg6IDAuMjIsXG4gICAgbWFwWTogMC41NixcbiAgICBiYXNlTG95YWx0eTogNzIsXG4gICAgYmFzZUF1dG9ub215OiA2NSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdIaXN0b3JpYyByaXZlcmluZSB0cmFkaW5nIGh1YiBjb250cm9sbGluZyB3ZXN0ZXJuIHNlYSBsYW5lcy4gU2VuZHMgZ29sZCB0cmlidXRlIHdoZW4gSmF2YSBob25vcnMgbG9jYWwgbWVyY2hhbnQgY2hhcnRlcnMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWFrYXNzYXInLFxuICAgIG5hbWU6ICdNYWthc3NhcicsXG4gICAgcmVnaW9uOiAnU291dGggU3VsYXdlc2knLFxuICAgIHJ1bGVyVGl0bGU6ICdHb3dhIE1hcml0aW1lIExvcmRzJyxcbiAgICBpc0NhcGl0YWw6IGZhbHNlLFxuICAgIHNwZWNpYWx0eTogJ2Nsb3ZlcycsXG4gICAgbWFwWDogMC41ODUsXG4gICAgbWFwWTogMC42MTUsXG4gICAgYmFzZUxveWFsdHk6IDcwLFxuICAgIGJhc2VBdXRvbm9teTogNzAsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnTWFzdGVyIG5hdmlnYXRvcnMgYW5kIHZpdGFsIG1pZC1zZWEgcmVsYXkgcG9ydCBmb3IgZWFzdGVybiBzcGljZXMuIFJlbGllcyBvbiBKYXZhbmVzZSByaWNlIHNoaXBtZW50cyBkdXJpbmcgZHJ5IG1vbnNvb25zLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21hbHVrdScsXG4gICAgbmFtZTogJ01hbHVrdScsXG4gICAgcmVnaW9uOiAnVGVybmF0ZSAmIFRpZG9yZSBTcGljZSBJc2xhbmRzJyxcbiAgICBydWxlclRpdGxlOiAnS29sYW5vIG9mIHRoZSBDbG92ZSBJc2xlcycsXG4gICAgaXNDYXBpdGFsOiBmYWxzZSxcbiAgICBzcGVjaWFsdHk6ICdjbG92ZXMnLFxuICAgIG1hcFg6IDAuNzY4LFxuICAgIG1hcFk6IDAuNDM1LFxuICAgIGJhc2VMb3lhbHR5OiA2NixcbiAgICBiYXNlQXV0b25vbXk6IDc2LFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1dvcmxkIHNvdXJjZSBvZiBhcm9tYXRpYyBjbG92ZXMuIFRyYWRlcnMgZ2xhZGx5IGV4Y2hhbmdlIGNsb3ZlcyBmb3IgSmF2YW5lc2UgcmljZSwgcHJvdmlkZWQgTWFqYXBhaGl0IHJlc3BlY3RzIGlzbGFuZCBhdXRvbm9teS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiYW5kYScsXG4gICAgbmFtZTogJ0JhbmRhJyxcbiAgICByZWdpb246ICdCYW5kYSBTZWEgSXNsYW5kcycsXG4gICAgcnVsZXJUaXRsZTogJ09yYW5nIEtheWEgQ291bmNpbCcsXG4gICAgaXNDYXBpdGFsOiBmYWxzZSxcbiAgICBzcGVjaWFsdHk6ICdudXRtZWcnLFxuICAgIG1hcFg6IDAuNzc1LFxuICAgIG1hcFk6IDAuNjM1LFxuICAgIGJhc2VMb3lhbHR5OiA2NCxcbiAgICBiYXNlQXV0b25vbXk6IDc4LFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1JhcmUgdm9sY2FuaWMgaG9tZSBvZiBudXRtZWcgYW5kIG1hY2UuIEdvdmVybmVkIGJ5IG1lcmNoYW50IGVsZGVycyB3aG8gZmllcmNlbHkgZ3VhcmQgZmFpciBsb2NhbCB0cmFkaW5nIHJhdGVzLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgU0VBX0xBTkVTOiBBcnJheTxbc3RyaW5nLCBzdHJpbmddPiA9IFtcbiAgWyd0cm93dWxhbicsICdwYWxlbWJhbmcnXSxcbiAgWydwYWxlbWJhbmcnLCAncGFzYWknXSxcbiAgWyd0cm93dWxhbicsICdtYWthc3NhciddLFxuICBbJ21ha2Fzc2FyJywgJ21hbHVrdSddLFxuICBbJ21ha2Fzc2FyJywgJ2JhbmRhJ10sXG4gIFsndHJvd3VsYW4nLCAnYmFuZGEnXSxcbl07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9URVJNUzogR2xvc3NhcnlUZXJtW10gPSBbXG4gIHtcbiAgICBpZDogJ21hbmRhbGEnLFxuICAgIHRlcm06ICdNYW5kYWxhJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgU291dGhlYXN0IEFzaWFuIHBvbGl0aWNhbCBuZXR3b3JrIHdoZXJlIGEgY2VudHJhbCBraW5nZG9tIChsaWtlIE1hamFwYWhpdCBpbiBKYXZhKSB1bml0ZXMgb3V0ZXIgaXNsYW5kcyB0aHJvdWdoIHRyYWRlIHBhY3RzLCBkaXBsb21hY3ksIGFuZCBzaGFyZWQgcHJlc3RpZ2UgcmF0aGVyIHRoYW4gc3RyaWN0IGRpcmVjdCBydWxlLicsXG4gICAgZXhhbXBsZTogJ0luLUdhbWU6IEtlZXAgTWFuZGFsYSBTdGFiaWxpdHkgaGlnaCBieSBiYWxhbmNpbmcgcG9ydCBsb3lhbHR5IGFuZCBmYWlyIHRyYWRlIGNoYXJ0ZXJzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RyaWJ1dGUnLFxuICAgIHRlcm06ICdUcmlidXRlJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0dvb2RzLCBzcGljZXMsIG9yIGdvbGQgc2VudCBieSBvdXRlciBwb3J0cyB0byB0aGUgY2FwaXRhbCBpbiBleGNoYW5nZSBmb3IgbmF2YWwgcHJvdGVjdGlvbiwgcm95YWwgcmVjb2duaXRpb24sIGFuZCByZWxpYWJsZSBncmFpbiBzdXBwbGllcy4nLFxuICAgIGV4YW1wbGU6ICdJbi1HYW1lOiBIZWF2eSB0cmlidXRlIGJyaW5ncyBtb3JlIHNwaWNlIHJpZ2h0IGF3YXksIGJ1dCBsb3dlcnMgbG9jYWwgYXV0b25vbXkgYW5kIGxveWFsdHkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXV0b25vbXknLFxuICAgIHRlcm06ICdBdXRvbm9teScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgZnJlZWRvbSBvZiBsb2NhbCBydWxlcnMgYW5kIG1lcmNoYW50cyB0byBnb3Zlcm4gdGhlaXIgb3duIGhhcmJvciBhZmZhaXJzIGFuZCBzZXQgZmFpciBkYWlseSBtYXJrZXQgcnVsZXMuJyxcbiAgICBleGFtcGxlOiAnSW4tR2FtZTogUmVzcGVjdGluZyBhdXRvbm9teSBrZWVwcyBvdXRlciBpc2xhbmRzIGxveWFsIGFuZCBwcmV2ZW50cyByZWJlbGxpb25zLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RhcmlmZicsXG4gICAgdGVybTogJ1RhcmlmZiAoUG9ydCBGZWUpJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgdGF4IG9yIGZlZSBjaGFyZ2VkIG9uIHNoaXBzIGVudGVyaW5nIGEgaGFyYm9yIHRvIGJ1eSBvciBzZWxsIGdvb2RzLiBHb3Zlcm5tZW50cyB1c2UgdGFyaWZmcyB0byByYWlzZSByZXZlbnVlIG9yIHByb3RlY3QgbG9jYWwgbWFya2V0cy4nLFxuICAgIGV4YW1wbGU6ICdJbi1HYW1lOiBSYWlzaW5nIHBvcnQgZmVlcyBtYWtlcyB0cmFkZSBleHBlbnNpdmUgZm9yIHJpdmFsIGZsZWV0cy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbWJhcmdvJyxcbiAgICB0ZXJtOiAnRW1iYXJnbycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBIHN0cmljdCB0cmFkZSBiYXJyaWVyXHUyMDE0c3VjaCBhcyBoZWF2eSBwb3J0IGZlZXMgb3IgYSBiYW5cdTIwMTR1c2VkIHRvIGJsb2NrIG9yIHByaWNlIGEgcml2YWwgZ3JvdXAgb3V0IG9mIGEgbWFya2V0LicsXG4gICAgZXhhbXBsZTogJ0luLUdhbWU6IFNldCBIZWF2eSBFbWJhcmdvICg1MCUgZmVlKSBhdCBwb3J0cyB3aXRoIFJpdmFsIEZsZWV0IHBvc3RzIHRvIGRyaXZlIHRoZW0gb3V0IScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvbXByb21pc2UnLFxuICAgIHRlcm06ICdDb21wcm9taXNlIFJhdGUnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBuZWdvdGlhdGVkIG1pZGRsZS1ncm91bmQgYWdyZWVtZW50IHdoZXJlIGJvdGggc2lkZXMgZ2l2ZSBhIGxpdHRsZSBzbyBsb2NhbCBtZXJjaGFudHMgc3RheSBwcm9zcGVyb3VzIHdoaWxlIHJpdmFsIGZsZWV0cyByZW1haW4gYmxvY2tlZC4nLFxuICAgIGV4YW1wbGU6ICdJbi1HYW1lOiBTZW5kIGEgUm95YWwgRGlwbG9tYXQgdG8gZXhlbXB0IGxvY2FsIG1lcmNoYW50cyBmcm9tIGVtYmFyZ28gcHVzaGJhY2suJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2hhcnRlcicsXG4gICAgdGVybTogJ1RyYWRlIENoYXJ0ZXInLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSB3cml0dGVuLCB3YXgtc2VhbGVkIGFncmVlbWVudCBvdXRsaW5pbmcgd2hhdCBnb29kcyBlYWNoIHBvcnQgZXhjaGFuZ2VzXHUyMDE0c3VjaCBhcyBKYXZhbmVzZSByaWNlIGZvciBNYWx1a3UgY2xvdmVzIG9yIEJhbmRhIG51dG1lZy4nLFxuICAgIGV4YW1wbGU6ICdJbi1HYW1lOiBUYXAgYW55IHBvcnQgdG8gYWRqdXN0IGl0cyBUcmFkZSBDaGFydGVyIGFuZCBzdGFtcCB0aGUgUm95YWwgU2VhbC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyZXNlcnZlcycsXG4gICAgdGVybTogJ1NwaWNlIFJlc2VydmVzJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1N0b3JlZCBzdXBwbGllcyBvZiBoaWdoLXZhbHVlIGNsb3ZlcyBhbmQgbnV0bWVnIGtlcHQgaW4gdGhlIHJveWFsIHdhcmVob3VzZXMgZm9yIHRyYWRlLCBkaXBsb21hY3ksIGFuZCBlbWVyZ2VuY3kgZ2lmdHMuJyxcbiAgICBleGFtcGxlOiAnSW4tR2FtZTogU2F2ZSBjbG92ZXMgYW5kIG51dG1lZyBmb3IgdGhlIFJlZ2lvbmFsIEZlc3RpdmFsIENyaXNpcyEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIHRpdGxlOiAnV2VsY29tZSwgTWFoYXBhdGloIEVudm95IScsXG4gICAgc3VidGl0bGU6ICdJbnRlcmFjdGl2ZSBCcmllZmluZyBcdTAwQjcgU3RlcCAxIG9mIDMnLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdUaGUgeWVhciBpcyA8c3Ryb25nPjEzNjU8L3N0cm9uZz4uIFlvdSByZXByZXNlbnQgPHN0cm9uZz5NYWphcGFoaXQ8L3N0cm9uZz4sIHRoZSBncmVhdCBtYXJpdGltZSBraW5nZG9tIG9mIEphdmEuIFlvdXIgbWlzc2lvbiBpcyB0byBob2xkIHRvZ2V0aGVyIHRoZSA8c3Ryb25nPk1hbmRhbGE8L3N0cm9uZz4gbmV0d29yayBvZiBvdXRlci1pc2xhbmQgcG9ydHMgZm9yIDxzdHJvbmc+OCBNb25zb29uIFNlYXNvbnM8L3N0cm9uZz4uJyxcbiAgICAgICdKYXZhIGdyb3dzIGFidW5kYW50IDxzdHJvbmc+UmljZTwvc3Ryb25nPiwgd2hpbGUgZWFzdGVybiBpc2xhbmRzIGxpa2UgPHN0cm9uZz5NYWx1a3U8L3N0cm9uZz4gYW5kIDxzdHJvbmc+QmFuZGE8L3N0cm9uZz4gZ3JvdyBwcml6ZWQgPHN0cm9uZz5DbG92ZXM8L3N0cm9uZz4gYW5kIDxzdHJvbmc+TnV0bWVnPC9zdHJvbmc+LiBUcmFkZSBjb25uZWN0cyBldmVyeW9uZSEnLFxuICAgIF0sXG4gICAgdm9jYWJLZXk6ICdtYW5kYWxhJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQmFsYW5jaW5nIEF1dG9ub215ICYgVHJpYnV0ZScsXG4gICAgc3VidGl0bGU6ICdJbnRlcmFjdGl2ZSBCcmllZmluZyBcdTAwQjcgU3RlcCAyIG9mIDMnLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdUYXAgYW55IHBvcnQgb24gdGhlIGJhdGlrIGNoYXJ0IHRvIG9wZW4gaXRzIDxzdHJvbmc+VHJlYXR5IFNjcm9sbDwvc3Ryb25nPi4gVGhlcmUgeW91IGNob29zZSBob3cgbXVjaCA8c3Ryb25nPlJpY2U8L3N0cm9uZz4gdG8gc2hpcCBhbmQgd2hhdCA8c3Ryb25nPlRyaWJ1dGU8L3N0cm9uZz4gbGV2ZWwgdG8gcmVxdWVzdC4nLFxuICAgICAgJzxzdHJvbmc+TGlnaHQgb3IgQmFsYW5jZWQgVHJpYnV0ZTwvc3Ryb25nPiByZXNwZWN0cyBsb2NhbCA8c3Ryb25nPkF1dG9ub215PC9zdHJvbmc+IGFuZCBrZWVwcyBwb3J0cyBsb3lhbC4gPHN0cm9uZz5IZWF2eSBUcmlidXRlPC9zdHJvbmc+IGJyaW5ncyBleHRyYSBzcGljZSwgYnV0IGFuZ2VycyBsb2NhbCBydWxlcnMgaWYgeW91IGRvIG5vdCBzZW5kIHBsZW50eSBvZiBSaWNlIGluIHJldHVybiEnLFxuICAgIF0sXG4gICAgdm9jYWJLZXk6ICdhdXRvbm9teScsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1lvdXIgRmlyc3QgVHJlYXR5ICYgVHJhZGUgTGVkZ2VyJyxcbiAgICBzdWJ0aXRsZTogJ0ludGVyYWN0aXZlIEJyaWVmaW5nIFx1MDBCNyBTdGVwIDMgb2YgMycsXG4gICAgcGFyYWdyYXBoczogW1xuICAgICAgJ1RyeSB0YXBwaW5nIDxzdHJvbmc+TWFsdWt1PC9zdHJvbmc+IG9yIDxzdHJvbmc+QmFuZGE8L3N0cm9uZz4gZmlyc3QhIFNlbmQgUmljZSwgY2hvb3NlIGEgZmFpciBUcmlidXRlIHJhdGUsIGFuZCBjbGljayA8c3Ryb25nPlN0YW1wIFRyZWF0eSBTZWFsPC9zdHJvbmc+LiBXaGVuIHJlYWR5LCBwcmVzcyA8c3Ryb25nPkFkdmFuY2UgU2Vhc29uPC9zdHJvbmc+IGF0IHRoZSBib3R0b20gcmlnaHQuJyxcbiAgICAgICdZb3UgY2FuIGNoZWNrIHRoZSA8c3Ryb25nPkxlZGdlcjwvc3Ryb25nPiBhbnl0aW1lIHRvIGluc3BlY3QgeW91ciBlY29ub215IGxpa2UgYSByZWFsIG1lcmNoYW50IGNvdW5jaWwsIG9yIG9wZW4gdGhlIDxzdHJvbmc+R2xvc3Nhcnk8L3N0cm9uZz4gdG8gcmV2aWV3IGFueSBkaXBsb21hY3kgdGVybS4nLFxuICAgIF0sXG4gICAgdm9jYWJLZXk6ICdjaGFydGVyJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBTWVNURU1fRVhQTEFOQVRJT05TOiBSZWNvcmQ8c3RyaW5nLCBFeHBsYW5hdGlvbkRpYWxvZz4gPSB7XG4gIHJpdmFsX2VtYmFyZ286IHtcbiAgICBpZDogJ3JpdmFsX2VtYmFyZ28nLFxuICAgIHRpdGxlOiAnTmV3IFN5c3RlbTogUml2YWwgRmxlZXQgJiBQb3J0IEZlZXMnLFxuICAgIHN1YnRpdGxlOiAnU2Vhc29uIDIgXHUwMEI3IFRyYWRlIENvbXBldGl0aW9uJyxcbiAgICBwYXJhZ3JhcGhzOiBbXG4gICAgICAnQ3JpbXNvbi1zYWlsZWQgPHN0cm9uZz5SaXZhbCBGbGVldDwvc3Ryb25nPiBzaGlwcyBoYXZlIHNldCB1cCBjb21wZXRpbmcgdHJhZGUgcG9zdHMgYXQgb3V0ZXIgc3BpY2UgcG9ydHMhIElmIGxlZnQgdW5jaGVja2VkLCB0aGV5IHNpcGhvbiBhd2F5IHlvdXIgY2xvdmVzLCBudXRtZWcsIGFuZCBwb3J0IGxveWFsdHkuJyxcbiAgICAgICc8c3Ryb25nPkhvdyB0byByZXNwb25kOjwvc3Ryb25nPiBPcGVuIGEgcG9ydCB3aXRoIGEgUml2YWwgUG9zdCBhbmQgcmFpc2UgaXRzIDxzdHJvbmc+UG9ydCBGZWUgLyBUYXJpZmY8L3N0cm9uZz4gdG8gPHN0cm9uZz5IZWF2eSBFbWJhcmdvICg1MCUpPC9zdHJvbmc+LiBIZWF2eSBwb3J0IGZlZXMgcHJpY2UgdGhlIHJpdmFsIGZsZWV0IG91dCBvZiB0aGUgc3BpY2UgbWFya2V0IGFuZCBmb3JjZSB0aGVtIHRvIHdpdGhkcmF3IScsXG4gICAgXSxcbiAgICB2b2NhYktleTogJ2VtYmFyZ28nLFxuICB9LFxuICByb3lhbF9kaXBsb21hdHM6IHtcbiAgICBpZDogJ3JveWFsX2RpcGxvbWF0cycsXG4gICAgdGl0bGU6ICdOZXcgU3lzdGVtOiBSb3lhbCBEaXBsb21hdHMgJiBDb21wcm9taXNlIFJhdGVzJyxcbiAgICBzdWJ0aXRsZTogJ1NlYXNvbiAzIFx1MDBCNyBIYW5kbGluZyBNZXJjaGFudCBQdXNoYmFjaycsXG4gICAgcGFyYWdyYXBoczogW1xuICAgICAgJ0hlYXZ5IEVtYmFyZ28gZmVlcyBkcml2ZSBhd2F5IHJpdmFsIGZsZWV0cywgYnV0IGxvY2FsIG91dGVyLWlzbGFuZCBtZXJjaGFudHMgc29tZXRpbWVzIGNvbXBsYWluIHRoYXQgaGlnaCBoYXJib3IgZmVlcyBodXJ0IHRoZWlyIG93biB0cmFkZVx1MjAxNGNhdXNpbmcgPHN0cm9uZz5wdXNoYmFjazwvc3Ryb25nPiAobG95YWx0eSBsb3NzKS4nLFxuICAgICAgJzxzdHJvbmc+SG93IHRvIHJlc3BvbmQ6PC9zdHJvbmc+IFVzZSBhIDxzdHJvbmc+Um95YWwgRGlwbG9tYXQ8L3N0cm9uZz4gaW5zaWRlIHRoZSBUcmVhdHkgU2Nyb2xsIHRvIG5lZ290aWF0ZSBhIDxzdHJvbmc+Q29tcHJvbWlzZSBSYXRlPC9zdHJvbmc+LiBUaGlzIGV4ZW1wdHMgbG9jYWwgbWVyY2hhbnRzIHdoaWxlIGtlZXBpbmcgdGhlIGVtYmFyZ28gYWN0aXZlIGFnYWluc3Qgcml2YWxzIScsXG4gICAgXSxcbiAgICB2b2NhYktleTogJ2NvbXByb21pc2UnLFxuICB9LFxuICBmZXN0aXZhbF9jcmlzaXM6IHtcbiAgICBpZDogJ2Zlc3RpdmFsX2NyaXNpcycsXG4gICAgdGl0bGU6ICdEaXBsb21hdGljIENyaXNpczogR3JhbmQgUmVnaW9uYWwgRmVzdGl2YWwhJyxcbiAgICBzdWJ0aXRsZTogJ1NlYXNvbiA0IFx1MDBCNyBVcmdlbnQgRW52b3kgQWN0aW9uIFJlcXVpcmVkJyxcbiAgICBwYXJhZ3JhcGhzOiBbXG4gICAgICAnQSBzdWRkZW4gYXJjaGlwZWxhZ28td2lkZSA8c3Ryb25nPkdyYW5kIFJlZ2lvbmFsIEZlc3RpdmFsPC9zdHJvbmc+IGhhcyBiZWd1biEgRmVzdGl2YWwgbGVhZGVycyBhdCBvdXRlciBwb3J0cyBhcmUgZGVtYW5kaW5nIDxzdHJvbmc+bGF2aXNoIHJveWFsIGdpZnRzIG9mIENsb3ZlcyBhbmQgTnV0bWVnPC9zdHJvbmc+IGluc3RlYWQgb2Ygb3JkaW5hcnkgZ3JhaW4sIHdoaWxlIHJpdmFsIGZsZWV0cyB0cnkgdG8gZXhwbG9pdCB0aGUgdW5yZXN0LicsXG4gICAgICAnPHN0cm9uZz5Zb3VyIDMtU3RlcCBDcmlzaXMgUGxhbjo8L3N0cm9uZz48YnI+MS4gPHN0cm9uZz5QYXkgb2ZmIEZlc3RpdmFsIExlYWRlcnM8L3N0cm9uZz4gdXNpbmcgeW91ciBTcGljZSBSZXNlcnZlcy48YnI+Mi4gPHN0cm9uZz5FbWJhcmdvIFJpdmFsIFBvc3RzPC9zdHJvbmc+IHdpdGggSGVhdnkgUG9ydCBGZWVzLjxicj4zLiA8c3Ryb25nPlNlbmQgUm95YWwgRGlwbG9tYXRzPC9zdHJvbmc+IHRvIG5lZ290aWF0ZSBDb21wcm9taXNlIFJhdGVzIGZvciBsb2NhbCBtZXJjaGFudHMuJyxcbiAgICBdLFxuICAgIHZvY2FiS2V5OiAncmVzZXJ2ZXMnLFxuICB9LFxufTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgZGVsZXRlU3RhdGUsIGxvYWRTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBNQVhfU0VBU09OUywgUE9SVF9DT05GSUdTLCBTRUFTT05fTEFCRUxTLCBTWVNURU1fRVhQTEFOQVRJT05TIH0gZnJvbSAnLi4vZGF0YS9nYW1lRGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIEV4cGxhbmF0aW9uRGlhbG9nLFxuICBQb3J0U3RhdGUsXG4gIFNhdmVkUnVuRGF0YSxcbiAgU2Vhc29uTG9nRW50cnksXG4gIFNpbXVsYXRpb25TdGF0ZSxcbiAgVGFyaWZmTGV2ZWwsXG4gIFRyaWJ1dGVMZXZlbCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdhcmNoaXBlbGFnb19zcGljZV9lbnZveV9ydW5fdjEnO1xuY29uc3QgSElHSF9TQ09SRV9LRVkgPSAnYXJjaGlwZWxhZ29fc3BpY2VfZW52b3lfaGlnaF9zY29yZSc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUG9ydFByb2plY3Rpb24ge1xuICBjbG92ZXNEZWx0YTogbnVtYmVyO1xuICBudXRtZWdEZWx0YTogbnVtYmVyO1xuICBnb2xkRGVsdGE6IG51bWJlcjtcbiAgcmljZUNvc3Q6IG51bWJlcjtcbiAgbG95YWx0eURlbHRhOiBudW1iZXI7XG4gIGF1dG9ub215RGVsdGE6IG51bWJlcjtcbiAgd2lsbEV4cGVsUml2YWw6IGJvb2xlYW47XG4gIGhhc0VtYmFyZ29QdXNoYmFjazogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIFNpbXVsYXRpb25FbmdpbmUgZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwdWJsaWMgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZTtcbiAgcHJpdmF0ZSBoYXNTYXZlZFJ1biA9IGZhbHNlO1xuICBwcml2YXRlIHNhdmVkUnVuQ2FjaGU6IFNpbXVsYXRpb25TdGF0ZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHVuc3ViQXV0b1NhdmU6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKDApO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdGUoaGlnaFNjb3JlOiBudW1iZXIpOiBTaW11bGF0aW9uU3RhdGUge1xuICAgIGNvbnN0IHBvcnRzOiBSZWNvcmQ8c3RyaW5nLCBQb3J0U3RhdGU+ID0ge307XG4gICAgZm9yIChjb25zdCBjZmcgb2YgUE9SVF9DT05GSUdTKSB7XG4gICAgICBwb3J0c1tjZmcuaWRdID0ge1xuICAgICAgICBpZDogY2ZnLmlkLFxuICAgICAgICBuYW1lOiBjZmcubmFtZSxcbiAgICAgICAgcmVnaW9uOiBjZmcucmVnaW9uLFxuICAgICAgICBydWxlclRpdGxlOiBjZmcucnVsZXJUaXRsZSxcbiAgICAgICAgaXNDYXBpdGFsOiBjZmcuaXNDYXBpdGFsLFxuICAgICAgICBzcGVjaWFsdHk6IGNmZy5zcGVjaWFsdHksXG4gICAgICAgIG1hcFg6IGNmZy5tYXBYLFxuICAgICAgICBtYXBZOiBjZmcubWFwWSxcbiAgICAgICAgZGVzY3JpcHRpb246IGNmZy5kZXNjcmlwdGlvbixcbiAgICAgICAgbG95YWx0eTogY2ZnLmJhc2VMb3lhbHR5LFxuICAgICAgICBhdXRvbm9teTogY2ZnLmJhc2VBdXRvbm9teSxcbiAgICAgICAgdHJpYnV0ZVJhdGU6ICdiYWxhbmNlZCcsXG4gICAgICAgIHJpY2VTaGlwbWVudDogY2ZnLmlzQ2FwaXRhbCA/IDAgOiAxMCxcbiAgICAgICAgdGFyaWZmTGV2ZWw6ICdzdGFuZGFyZCcsXG4gICAgICAgIGhhc1JpdmFsUG9zdDogZmFsc2UsXG4gICAgICAgIHJpdmFsRW1iYXJnb1R1cm5zOiAwLFxuICAgICAgICBjb21wcm9taXNlQWN0aXZlOiBmYWxzZSxcbiAgICAgICAgZmVzdGl2YWxEZW1hbmQ6IGZhbHNlLFxuICAgICAgICBmZXN0aXZhbFNwaWNlVHlwZTogY2ZnLnNwZWNpYWx0eSA9PT0gJ251dG1lZycgPyAnbnV0bWVnJyA6ICdjbG92ZXMnLFxuICAgICAgICBmZXN0aXZhbFNwaWNlQ29zdDogMTIsXG4gICAgICAgIHRyZWF0eVNpZ25lZFRoaXNTZWFzb246IGZhbHNlLFxuICAgICAgICByZWJlbGxlZDogZmFsc2UsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICBzZWFzb246IDEsXG4gICAgICBtYXhTZWFzb25zOiBNQVhfU0VBU09OUyxcbiAgICAgIHJpY2U6IDk1LFxuICAgICAgY2xvdmVzOiAyNCxcbiAgICAgIG51dG1lZzogMjAsXG4gICAgICBnb2xkOiAxMjAsXG4gICAgICBkaXBsb21hdHM6IDIsXG4gICAgICBtYXhEaXBsb21hdHM6IDIsXG4gICAgICBzdGFiaWxpdHk6IDc0LFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBoaWdoU2NvcmUsXG4gICAgICBzZWxlY3RlZFBvcnRJZDogbnVsbCxcbiAgICAgIGNyaXNpc0FjdGl2ZTogZmFsc2UsXG4gICAgICBjcmlzaXNSZXNvbHZlZENvdW50OiAwLFxuICAgICAgY3Jpc2lzVG90YWxEZW1hbmRzOiAwLFxuICAgICAgcml2YWxzRXhwZWxsZWRDb3VudDogMCxcbiAgICAgIGNvbXByb21pc2VzTmVnb3RpYXRlZENvdW50OiAwLFxuICAgICAgcG9ydHMsXG4gICAgICBsZWRnZXI6IFtdLFxuICAgICAgc2VlbkV4cGxhbmF0aW9uczogW10sXG4gICAgICB0dXRvcmlhbENvbXBsZXRlZDogZmFsc2UsXG4gICAgICB2aWN0b3J5OiBmYWxzZSxcbiAgICAgIGVuZFJlYXNvbjogJycsXG4gICAgfTtcbiAgfVxuXG4gIGFzeW5jIGh5ZHJhdGVTdG9yYWdlKCk6IFByb21pc2U8eyBoYXNTYXZlZFJ1bjogYm9vbGVhbiB9PiB7XG4gICAgY29uc3QgaGlnaFNjb3JlID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oSElHSF9TQ09SRV9LRVksIDApO1xuICAgIHRoaXMuc3RhdGUuaGlnaFNjb3JlID0gTnVtYmVyLmlzRmluaXRlKGhpZ2hTY29yZSkgPyBoaWdoU2NvcmUgOiAwO1xuXG4gICAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZWRSdW5EYXRhIHwgbnVsbD4oU0FWRV9LRVksIG51bGwpO1xuICAgIGlmIChzYXZlZCAmJiBzYXZlZC5zY2hlbWFWZXJzaW9uID09PSAxICYmIHNhdmVkLnN0YXRlICYmIHNhdmVkLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmhhc1NhdmVkUnVuID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2F2ZWRSdW5DYWNoZSA9IHNhdmVkLnN0YXRlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmhhc1NhdmVkUnVuID0gZmFsc2U7XG4gICAgICB0aGlzLnNhdmVkUnVuQ2FjaGUgPSBudWxsO1xuICAgIH1cblxuICAgIGlmICghdGhpcy51bnN1YkF1dG9TYXZlKSB7XG4gICAgICB0aGlzLnVuc3ViQXV0b1NhdmUgPSByZWdpc3RlckF1dG9TYXZlKFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgIFtISUdIX1NDT1JFX0tFWV06IE1hdGgubWF4KHRoaXMuc3RhdGUuaGlnaFNjb3JlLCB0aGlzLnN0YXRlLnNjb3JlKSxcbiAgICAgICAgICAgICAgW1NBVkVfS0VZXTogeyBzY2hlbWFWZXJzaW9uOiAxLCBzdGF0ZTogdGhpcy5zdGF0ZSB9LFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIFtISUdIX1NDT1JFX0tFWV06IE1hdGgubWF4KHRoaXMuc3RhdGUuaGlnaFNjb3JlLCB0aGlzLnN0YXRlLnNjb3JlKSxcbiAgICAgICAgICB9O1xuICAgICAgICB9LFxuICAgICAgICB7IGludGVydmFsTXM6IDEyMDAwIH1cbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdG9yYWdlLXJlYWR5JywgeyBoYXNTYXZlZFJ1bjogdGhpcy5oYXNTYXZlZFJ1biB9KTtcbiAgICByZXR1cm4geyBoYXNTYXZlZFJ1bjogdGhpcy5oYXNTYXZlZFJ1biB9O1xuICB9XG5cbiAgY2FuQ29udGludWVTYXZlZFJ1bigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5oYXNTYXZlZFJ1biAmJiB0aGlzLnNhdmVkUnVuQ2FjaGUgIT09IG51bGw7XG4gIH1cblxuICBzdGFydE5ld0dhbWUoKTogdm9pZCB7XG4gICAgY29uc3QgaHMgPSBNYXRoLm1heCh0aGlzLnN0YXRlLmhpZ2hTY29yZSwgdGhpcy5zdGF0ZS5zY29yZSk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKGhzKTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmhhc1NhdmVkUnVuID0gZmFsc2U7XG4gICAgdGhpcy5zYXZlZFJ1bkNhY2hlID0gbnVsbDtcbiAgICB2b2lkIGRlbGV0ZVN0YXRlKFNBVkVfS0VZKTtcbiAgICB0aGlzLnJlY29tcHV0ZVN0YWJpbGl0eSgpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnc2hvdy10dXRvcmlhbCcpO1xuICB9XG5cbiAgY29udGludWVTYXZlZEdhbWUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNhdmVkUnVuQ2FjaGUpIHtcbiAgICAgIHRoaXMuc3RhcnROZXdHYW1lKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RhdGUgPSBzdHJ1Y3R1cmVkQ2xvbmUodGhpcy5zYXZlZFJ1bkNhY2hlKTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkUG9ydElkID0gbnVsbDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIGNvbXBsZXRlVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS50dXRvcmlhbENvbXBsZXRlZCA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBzZWxlY3RQb3J0KHBvcnRJZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmIChwb3J0SWQgIT09IG51bGwgJiYgIXRoaXMuc3RhdGUucG9ydHNbcG9ydElkXSkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRQb3J0SWQgPSBwb3J0SWQ7XG4gICAgdGhpcy5lbWl0KCdwb3J0LXNlbGVjdGVkJywgcG9ydElkKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIC8qKiBDYWxjdWxhdGUgdGhlIHByb2plY3RlZCAxLXNlYXNvbiBvdXRjb21lIGZvciBhIHNpbmdsZSBvdXRlci1pc2xhbmQgcG9ydCAqL1xuICBwcm9qZWN0UG9ydChwb3J0OiBQb3J0U3RhdGUpOiBQb3J0UHJvamVjdGlvbiB7XG4gICAgaWYgKHBvcnQuaXNDYXBpdGFsIHx8IHBvcnQucmViZWxsZWQpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGNsb3Zlc0RlbHRhOiAwLFxuICAgICAgICBudXRtZWdEZWx0YTogMCxcbiAgICAgICAgZ29sZERlbHRhOiAwLFxuICAgICAgICByaWNlQ29zdDogMCxcbiAgICAgICAgbG95YWx0eURlbHRhOiAwLFxuICAgICAgICBhdXRvbm9teURlbHRhOiAwLFxuICAgICAgICB3aWxsRXhwZWxSaXZhbDogZmFsc2UsXG4gICAgICAgIGhhc0VtYmFyZ29QdXNoYmFjazogZmFsc2UsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGNvbnN0IHRyaWJ1dGVNdWx0ID0gcG9ydC50cmlidXRlUmF0ZSA9PT0gJ2xpZ2h0JyA/IDAuNyA6IHBvcnQudHJpYnV0ZVJhdGUgPT09ICdiYWxhbmNlZCcgPyAxLjAgOiAxLjQ1O1xuICAgIGNvbnN0IHJpY2VCb251cyA9IHBvcnQucmljZVNoaXBtZW50IC8gMTA7IC8vIDAsIDEsIDIsIDNcbiAgICBjb25zdCByaXZhbFBlbmFsdHkgPSBwb3J0Lmhhc1JpdmFsUG9zdCAmJiBwb3J0LnRhcmlmZkxldmVsICE9PSAnZW1iYXJnbycgPyAwLjU1IDogMS4wO1xuXG4gICAgbGV0IGNsb3Zlc0RlbHRhID0gMDtcbiAgICBsZXQgbnV0bWVnRGVsdGEgPSAwO1xuICAgIGxldCBnb2xkRGVsdGEgPSBNYXRoLnJvdW5kKCg4ICsgcmljZUJvbnVzICogMykgKiB0cmlidXRlTXVsdCAqIHJpdmFsUGVuYWx0eSk7XG5cbiAgICBpZiAocG9ydC5zcGVjaWFsdHkgPT09ICdjbG92ZXMnKSB7XG4gICAgICBjbG92ZXNEZWx0YSA9IE1hdGgucm91bmQoKDcgKyByaWNlQm9udXMgKiA0KSAqIHRyaWJ1dGVNdWx0ICogcml2YWxQZW5hbHR5KTtcbiAgICB9IGVsc2UgaWYgKHBvcnQuc3BlY2lhbHR5ID09PSAnbnV0bWVnJykge1xuICAgICAgbnV0bWVnRGVsdGEgPSBNYXRoLnJvdW5kKCg2ICsgcmljZUJvbnVzICogNCkgKiB0cmlidXRlTXVsdCAqIHJpdmFsUGVuYWx0eSk7XG4gICAgfSBlbHNlIGlmIChwb3J0LnNwZWNpYWx0eSA9PT0gJ3BlcHBlcicpIHtcbiAgICAgIGdvbGREZWx0YSArPSBNYXRoLnJvdW5kKCgxMCArIHJpY2VCb251cyAqIDMpICogdHJpYnV0ZU11bHQgKiByaXZhbFBlbmFsdHkpO1xuICAgICAgY2xvdmVzRGVsdGEgKz0gTWF0aC5yb3VuZCgyICogdHJpYnV0ZU11bHQpO1xuICAgIH0gZWxzZSBpZiAocG9ydC5zcGVjaWFsdHkgPT09ICdnb2xkJykge1xuICAgICAgZ29sZERlbHRhICs9IE1hdGgucm91bmQoKDE2ICsgcmljZUJvbnVzICogNCkgKiB0cmlidXRlTXVsdCAqIHJpdmFsUGVuYWx0eSk7XG4gICAgfVxuXG4gICAgLy8gVGFyaWZmIHJldmVudWVcbiAgICBpZiAocG9ydC50YXJpZmZMZXZlbCA9PT0gJ3Byb3RlY3RpdmUnKSBnb2xkRGVsdGEgKz0gNjtcbiAgICBpZiAocG9ydC50YXJpZmZMZXZlbCA9PT0gJ2VtYmFyZ28nKSBnb2xkRGVsdGEgKz0gMTA7XG5cbiAgICAvLyBBdXRvbm9teSAmIExveWFsdHkgbWF0aFxuICAgIGxldCBhdXRvbm9teURlbHRhID0gcG9ydC50cmlidXRlUmF0ZSA9PT0gJ2xpZ2h0JyA/IDYgOiBwb3J0LnRyaWJ1dGVSYXRlID09PSAnYmFsYW5jZWQnID8gMSA6IC05O1xuICAgIGxldCBsb3lhbHR5RGVsdGEgPVxuICAgICAgKHBvcnQudHJpYnV0ZVJhdGUgPT09ICdsaWdodCcgPyA2IDogcG9ydC50cmlidXRlUmF0ZSA9PT0gJ2JhbGFuY2VkJyA/IDEgOiAtOCkgK1xuICAgICAgTWF0aC5yb3VuZCgocG9ydC5yaWNlU2hpcG1lbnQgLSAxMCkgKiAwLjQ1KTtcblxuICAgIGlmIChwb3J0Lmhhc1JpdmFsUG9zdCAmJiBwb3J0LnRhcmlmZkxldmVsID09PSAnc3RhbmRhcmQnKSB7XG4gICAgICBsb3lhbHR5RGVsdGEgLT0gNztcbiAgICB9XG5cbiAgICBjb25zdCBoYXNFbWJhcmdvUHVzaGJhY2sgPSBwb3J0LnRhcmlmZkxldmVsID09PSAnZW1iYXJnbycgJiYgIXBvcnQuY29tcHJvbWlzZUFjdGl2ZTtcbiAgICBpZiAoaGFzRW1iYXJnb1B1c2hiYWNrKSB7XG4gICAgICBsb3lhbHR5RGVsdGEgLT0gOTtcbiAgICAgIGF1dG9ub215RGVsdGEgLT0gNjtcbiAgICB9IGVsc2UgaWYgKHBvcnQudGFyaWZmTGV2ZWwgPT09ICdwcm90ZWN0aXZlJyAmJiAhcG9ydC5jb21wcm9taXNlQWN0aXZlKSB7XG4gICAgICBsb3lhbHR5RGVsdGEgLT0gMjtcbiAgICB9XG5cbiAgICBpZiAocG9ydC5jb21wcm9taXNlQWN0aXZlKSB7XG4gICAgICBsb3lhbHR5RGVsdGEgKz0gNjtcbiAgICAgIGF1dG9ub215RGVsdGEgKz0gNTtcbiAgICB9XG5cbiAgICBpZiAocG9ydC5mZXN0aXZhbERlbWFuZCkge1xuICAgICAgbG95YWx0eURlbHRhIC09IDEyOyAvLyBVbm1ldCBmZXN0aXZhbCBnaWZ0IGRlbWFuZCBjYXVzZXMgdW5yZXN0IVxuICAgIH1cblxuICAgIGNvbnN0IHdpbGxFeHBlbFJpdmFsID0gcG9ydC5oYXNSaXZhbFBvc3QgJiYgcG9ydC50YXJpZmZMZXZlbCA9PT0gJ2VtYmFyZ28nO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIGNsb3Zlc0RlbHRhLFxuICAgICAgbnV0bWVnRGVsdGEsXG4gICAgICBnb2xkRGVsdGEsXG4gICAgICByaWNlQ29zdDogcG9ydC5yaWNlU2hpcG1lbnQsXG4gICAgICBsb3lhbHR5RGVsdGEsXG4gICAgICBhdXRvbm9teURlbHRhLFxuICAgICAgd2lsbEV4cGVsUml2YWwsXG4gICAgICBoYXNFbWJhcmdvUHVzaGJhY2ssXG4gICAgfTtcbiAgfVxuXG4gIGdldFRvdGFsQ29tbWl0dGVkUmljZSgpOiBudW1iZXIge1xuICAgIGxldCBzdW0gPSAwO1xuICAgIGZvciAoY29uc3QgcCBvZiBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGUucG9ydHMpKSB7XG4gICAgICBpZiAoIXAuaXNDYXBpdGFsICYmICFwLnJlYmVsbGVkKSBzdW0gKz0gcC5yaWNlU2hpcG1lbnQ7XG4gICAgfVxuICAgIHJldHVybiBzdW07XG4gIH1cblxuICB1cGRhdGVQb3J0VHJlYXR5KFxuICAgIHBvcnRJZDogc3RyaW5nLFxuICAgIHVwZGF0ZXM6IHsgdHJpYnV0ZVJhdGU/OiBUcmlidXRlTGV2ZWw7IHJpY2VTaGlwbWVudD86IG51bWJlcjsgdGFyaWZmTGV2ZWw/OiBUYXJpZmZMZXZlbCB9XG4gICk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHBvcnQgPSB0aGlzLnN0YXRlLnBvcnRzW3BvcnRJZF07XG4gICAgaWYgKCFwb3J0IHx8IHBvcnQuaXNDYXBpdGFsIHx8IHBvcnQucmViZWxsZWQpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh1cGRhdGVzLnRyaWJ1dGVSYXRlKSBwb3J0LnRyaWJ1dGVSYXRlID0gdXBkYXRlcy50cmlidXRlUmF0ZTtcbiAgICBpZiAodHlwZW9mIHVwZGF0ZXMucmljZVNoaXBtZW50ID09PSAnbnVtYmVyJykge1xuICAgICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDMwLCBNYXRoLnJvdW5kKHVwZGF0ZXMucmljZVNoaXBtZW50IC8gMTApICogMTApKTtcbiAgICAgIHBvcnQucmljZVNoaXBtZW50ID0gY2xhbXBlZDtcbiAgICB9XG4gICAgaWYgKHVwZGF0ZXMudGFyaWZmTGV2ZWwpIHBvcnQudGFyaWZmTGV2ZWwgPSB1cGRhdGVzLnRhcmlmZkxldmVsO1xuXG4gICAgcG9ydC50cmVhdHlTaWduZWRUaGlzU2Vhc29uID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXQoJ3RyZWF0eS1zZWFsZWQnLCB7IHBvcnRJZCwgcG9ydCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICB0aGlzLnBlcnNpc3RDaGVja3BvaW50KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBzZW5kUm95YWxEaXBsb21hdChwb3J0SWQ6IHN0cmluZyk6IHsgb2s6IGJvb2xlYW47IG1lc3NhZ2U6IHN0cmluZyB9IHtcbiAgICBjb25zdCBwb3J0ID0gdGhpcy5zdGF0ZS5wb3J0c1twb3J0SWRdO1xuICAgIGlmICghcG9ydCB8fCBwb3J0LmlzQ2FwaXRhbCB8fCBwb3J0LnJlYmVsbGVkKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdDYW5ub3Qgc2VuZCBhIFJveWFsIERpcGxvbWF0IHRvIHRoaXMgcG9ydC4nIH07XG4gICAgfVxuICAgIGlmIChwb3J0LmNvbXByb21pc2VBY3RpdmUpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYCR7cG9ydC5uYW1lfSBhbHJlYWR5IGhhcyBhIENvbXByb21pc2UgUmF0ZSBpbiBwbGFjZS5gIH07XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLmRpcGxvbWF0cyA8PSAwKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdObyBSb3lhbCBEaXBsb21hdHMgbGVmdCB0aGlzIHNlYXNvbi4gQWR2YW5jZSBzZWFzb24gdG8gcmVmcmVzaC4nIH07XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5kaXBsb21hdHMgLT0gMTtcbiAgICBwb3J0LmNvbXByb21pc2VBY3RpdmUgPSB0cnVlO1xuICAgIHBvcnQubG95YWx0eSA9IE1hdGgubWluKDEwMCwgcG9ydC5sb3lhbHR5ICsgMTQpO1xuICAgIHBvcnQuYXV0b25vbXkgPSBNYXRoLm1pbigxMDAsIHBvcnQuYXV0b25vbXkgKyAxMik7XG4gICAgdGhpcy5zdGF0ZS5jb21wcm9taXNlc05lZ290aWF0ZWRDb3VudCArPSAxO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMTIwO1xuICAgIHRoaXMucmVjb21wdXRlU3RhYmlsaXR5KCk7XG5cbiAgICB0aGlzLmVtaXQoJ2RpcGxvbWF0LXNlbnQnLCB7IHBvcnRJZCwgcG9ydCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICB0aGlzLnBlcnNpc3RDaGVja3BvaW50KCk7XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiB0cnVlLFxuICAgICAgbWVzc2FnZTogYFJveWFsIERpcGxvbWF0IG5lZ290aWF0ZWQgYSBDb21wcm9taXNlIFJhdGUgaW4gJHtwb3J0Lm5hbWV9ISBMb2NhbCBtZXJjaGFudHMgYXJlIGV4ZW1wdCBmcm9tIGVtYmFyZ28gcHVzaGJhY2suYCxcbiAgICB9O1xuICB9XG5cbiAgcGF5RmVzdGl2YWxHaWZ0KHBvcnRJZDogc3RyaW5nKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICAgIGNvbnN0IHBvcnQgPSB0aGlzLnN0YXRlLnBvcnRzW3BvcnRJZF07XG4gICAgaWYgKCFwb3J0IHx8ICFwb3J0LmZlc3RpdmFsRGVtYW5kKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdObyBhY3RpdmUgZmVzdGl2YWwgZGVtYW5kIGF0IHRoaXMgcG9ydC4nIH07XG4gICAgfVxuXG4gICAgY29uc3Qgc3BpY2VUeXBlID0gcG9ydC5mZXN0aXZhbFNwaWNlVHlwZTtcbiAgICBjb25zdCBjb3N0ID0gcG9ydC5mZXN0aXZhbFNwaWNlQ29zdDtcbiAgICBpZiAodGhpcy5zdGF0ZVtzcGljZVR5cGVdIDwgY29zdCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgb2s6IGZhbHNlLFxuICAgICAgICBtZXNzYWdlOiBgTmVlZCAke2Nvc3R9ICR7c3BpY2VUeXBlID09PSAnY2xvdmVzJyA/ICdDbG92ZXMnIDogJ051dG1lZyd9IGluIHJlc2VydmUgKHlvdSBoYXZlICR7dGhpcy5zdGF0ZVtzcGljZVR5cGVdfSkuYCxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZVtzcGljZVR5cGVdIC09IGNvc3Q7XG4gICAgcG9ydC5mZXN0aXZhbERlbWFuZCA9IGZhbHNlO1xuICAgIHBvcnQubG95YWx0eSA9IE1hdGgubWluKDEwMCwgcG9ydC5sb3lhbHR5ICsgMTgpO1xuICAgIHBvcnQuYXV0b25vbXkgPSBNYXRoLm1pbigxMDAsIHBvcnQuYXV0b25vbXkgKyA2KTtcbiAgICB0aGlzLnN0YXRlLmNyaXNpc1Jlc29sdmVkQ291bnQgKz0gMTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDIyMDtcbiAgICB0aGlzLnJlY29tcHV0ZVN0YWJpbGl0eSgpO1xuXG4gICAgLy8gQ2hlY2sgaWYgYWxsIGN1cnJlbnQgZmVzdGl2YWwgZGVtYW5kcyBhcmUgcmVzb2x2ZWRcbiAgICBjb25zdCByZW1haW5pbmcgPSBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGUucG9ydHMpLmZpbHRlcigocCkgPT4gcC5mZXN0aXZhbERlbWFuZCkubGVuZ3RoO1xuICAgIGlmIChyZW1haW5pbmcgPT09IDAgJiYgdGhpcy5zdGF0ZS5zZWFzb24gPj0gNSkge1xuICAgICAgdGhpcy5zdGF0ZS5jcmlzaXNBY3RpdmUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ2Zlc3RpdmFsLXBhaWQnLCB7IHBvcnRJZCwgcG9ydCwgc3BpY2VUeXBlLCBjb3N0IH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMucGVyc2lzdENoZWNrcG9pbnQoKTtcbiAgICByZXR1cm4ge1xuICAgICAgb2s6IHRydWUsXG4gICAgICBtZXNzYWdlOiBgRGVsaXZlcmVkICR7Y29zdH0gJHtzcGljZVR5cGV9IGFzIFJveWFsIEZlc3RpdmFsIEdpZnRzIHRvICR7cG9ydC5uYW1lfSEgTG95YWx0eSBzdXJnZWQuYCxcbiAgICB9O1xuICB9XG5cbiAgYWR2YW5jZVNlYXNvbigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgLy8gMS4gSmF2YSdzIHNlYXNvbmFsIHJpY2UgaGFydmVzdFxuICAgIGNvbnN0IGphdmFIYXJ2ZXN0ID0gNjg7XG4gICAgbGV0IHRvdGFsUmljZVNlbnQgPSAwO1xuICAgIGxldCB0b3RhbENsb3ZlcyA9IDA7XG4gICAgbGV0IHRvdGFsTnV0bWVnID0gMDtcbiAgICBsZXQgdG90YWxHb2xkID0gMDtcbiAgICBjb25zdCBldmVudHM6IHN0cmluZ1tdID0gW107XG5cbiAgICAvLyBDYXAgcmljZSBzaGlwbWVudHMgaWYgcGxheWVyIGNvbW1pdHRlZCBtb3JlIHRoYW4gYXZhaWxhYmxlXG4gICAgbGV0IGF2YWlsYWJsZVJpY2UgPSB0aGlzLnN0YXRlLnJpY2UgKyBqYXZhSGFydmVzdDtcblxuICAgIGZvciAoY29uc3QgcG9ydCBvZiBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGUucG9ydHMpKSB7XG4gICAgICBpZiAocG9ydC5pc0NhcGl0YWwgfHwgcG9ydC5yZWJlbGxlZCkgY29udGludWU7XG5cbiAgICAgIC8vIEVuc3VyZSByaWNlIGRvZXNuJ3QgZ28gbmVnYXRpdmVcbiAgICAgIGlmIChwb3J0LnJpY2VTaGlwbWVudCA+IGF2YWlsYWJsZVJpY2UpIHtcbiAgICAgICAgcG9ydC5yaWNlU2hpcG1lbnQgPSBNYXRoLmZsb29yKGF2YWlsYWJsZVJpY2UgLyAxMCkgKiAxMDtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHByb2ogPSB0aGlzLnByb2plY3RQb3J0KHBvcnQpO1xuICAgICAgYXZhaWxhYmxlUmljZSAtPSBwcm9qLnJpY2VDb3N0O1xuICAgICAgdG90YWxSaWNlU2VudCArPSBwcm9qLnJpY2VDb3N0O1xuICAgICAgdG90YWxDbG92ZXMgKz0gcHJvai5jbG92ZXNEZWx0YTtcbiAgICAgIHRvdGFsTnV0bWVnICs9IHByb2oubnV0bWVnRGVsdGE7XG4gICAgICB0b3RhbEdvbGQgKz0gcHJvai5nb2xkRGVsdGE7XG5cbiAgICAgIHBvcnQubG95YWx0eSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgcG9ydC5sb3lhbHR5ICsgcHJvai5sb3lhbHR5RGVsdGEpKTtcbiAgICAgIHBvcnQuYXV0b25vbXkgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHBvcnQuYXV0b25vbXkgKyBwcm9qLmF1dG9ub215RGVsdGEpKTtcbiAgICAgIHBvcnQudHJlYXR5U2lnbmVkVGhpc1NlYXNvbiA9IGZhbHNlO1xuXG4gICAgICAvLyBFbWJhcmdvIGRyaXZlcyBvdXQgcml2YWwgcG9zdHMhXG4gICAgICBpZiAocHJvai53aWxsRXhwZWxSaXZhbCkge1xuICAgICAgICBwb3J0Lmhhc1JpdmFsUG9zdCA9IGZhbHNlO1xuICAgICAgICBwb3J0LnJpdmFsRW1iYXJnb1R1cm5zICs9IDE7XG4gICAgICAgIHRoaXMuc3RhdGUucml2YWxzRXhwZWxsZWRDb3VudCArPSAxO1xuICAgICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDE4MDtcbiAgICAgICAgZXZlbnRzLnB1c2goYEVtYmFyZ28gcHJpY2VkIHJpdmFsIGZsZWV0IG91dCBvZiAke3BvcnQubmFtZX0hYCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENoZWNrIHJlYmVsbGlvbiB0aHJlc2hvbGRcbiAgICAgIGlmIChwb3J0LmxveWFsdHkgPD0gMTgpIHtcbiAgICAgICAgcG9ydC5yZWJlbGxlZCA9IHRydWU7XG4gICAgICAgIGV2ZW50cy5wdXNoKGAke3BvcnQubmFtZX0gYnJva2UgYXdheSBmcm9tIHRoZSBNYW5kYWxhIWApO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHJpY2VOZXQgPSBqYXZhSGFydmVzdCAtIHRvdGFsUmljZVNlbnQ7XG4gICAgdGhpcy5zdGF0ZS5yaWNlID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5yaWNlICsgcmljZU5ldCk7XG4gICAgdGhpcy5zdGF0ZS5jbG92ZXMgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmNsb3ZlcyArIHRvdGFsQ2xvdmVzKTtcbiAgICB0aGlzLnN0YXRlLm51dG1lZyA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUubnV0bWVnICsgdG90YWxOdXRtZWcpO1xuICAgIHRoaXMuc3RhdGUuZ29sZCA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuZ29sZCArIHRvdGFsR29sZCk7XG4gICAgdGhpcy5zdGF0ZS5kaXBsb21hdHMgPSB0aGlzLnN0YXRlLm1heERpcGxvbWF0cztcblxuICAgIC8vIFNjb3JlIGZvciBzdGVhZHkgcHJvc3Blcml0eVxuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gTWF0aC5yb3VuZCh0b3RhbENsb3ZlcyAqIDQgKyB0b3RhbE51dG1lZyAqIDUgKyB0b3RhbEdvbGQgKiAxLjUpO1xuXG4gICAgdGhpcy5yZWNvbXB1dGVTdGFiaWxpdHkoKTtcblxuICAgIGNvbnN0IGxvZ0VudHJ5OiBTZWFzb25Mb2dFbnRyeSA9IHtcbiAgICAgIHNlYXNvbjogdGhpcy5zdGF0ZS5zZWFzb24sXG4gICAgICB5ZWFyTGFiZWw6IFNFQVNPTl9MQUJFTFNbdGhpcy5zdGF0ZS5zZWFzb24gLSAxXSA/PyBgU2Vhc29uICR7dGhpcy5zdGF0ZS5zZWFzb259YCxcbiAgICAgIHJpY2VOZXQsXG4gICAgICBjbG92ZXNOZXQ6IHRvdGFsQ2xvdmVzLFxuICAgICAgbnV0bWVnTmV0OiB0b3RhbE51dG1lZyxcbiAgICAgIGdvbGROZXQ6IHRvdGFsR29sZCxcbiAgICAgIHN0YWJpbGl0eUVuZDogdGhpcy5zdGF0ZS5zdGFiaWxpdHksXG4gICAgICBzdW1tYXJ5OiBldmVudHMubGVuZ3RoID4gMCA/IGV2ZW50cy5qb2luKCcgJykgOiAnU3RlYWR5IG1vbnNvb24gdHJhZGUgYWNyb3NzIHRoZSBhcmNoaXBlbGFnby4nLFxuICAgIH07XG4gICAgdGhpcy5zdGF0ZS5sZWRnZXIudW5zaGlmdChsb2dFbnRyeSk7XG5cbiAgICAvLyBDaGVjayBkZWZlYXQgY29uZGl0aW9uc1xuICAgIGNvbnN0IHJlYmVsQ291bnQgPSBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGUucG9ydHMpLmZpbHRlcigocCkgPT4gcC5yZWJlbGxlZCkubGVuZ3RoO1xuICAgIGlmIChyZWJlbENvdW50ID49IDIgfHwgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgPD0gMjIpIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgIHJlYmVsQ291bnQgPj0gMlxuICAgICAgICAgID8gYCR7cmViZWxDb3VudH0gb3V0ZXItaXNsYW5kIHBvcnRzIGJyb2tlIGF3YXkgZnJvbSB0aGUgTWFqYXBhaGl0IE1hbmRhbGEuYFxuICAgICAgICAgIDogJ01hbmRhbGEgU3RhYmlsaXR5IGZlbGwgY3JpdGljYWxseSBsb3cgYWNyb3NzIHRoZSBhcmNoaXBlbGFnby4nXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENoZWNrIHZpY3RvcnkgYXQgZW5kIG9mIGZpbmFsIHNlYXNvblxuICAgIGlmICh0aGlzLnN0YXRlLnNlYXNvbiA+PSB0aGlzLnN0YXRlLm1heFNlYXNvbnMpIHtcbiAgICAgIGNvbnN0IHdvbiA9IHRoaXMuc3RhdGUuc3RhYmlsaXR5ID49IDUwICYmIHJlYmVsQ291bnQgPT09IDA7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgIHdvbixcbiAgICAgICAgd29uXG4gICAgICAgICAgPyAnWW91IHVuaXRlZCB0aGUgTWFqYXBhaGl0IE1hbmRhbGEgdGhyb3VnaCBhbGwgOCBtb25zb29uIHNlYXNvbnMsIGJhbGFuY2luZyB0cmFkZSwgYXV0b25vbXksIGFuZCBkaXBsb21hY3khJ1xuICAgICAgICAgIDogJ1RoZSA4IHNlYXNvbnMgZW5kZWQsIGJ1dCB1bnJlc3QgbGVmdCB0aGUgYXJjaGlwZWxhZ28gd2Vha2VuZWQuIFRyeSBiYWxhbmNpbmcgdHJpYnV0ZSBhbmQgY29tcHJvbWlzZSByYXRlcy4nXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEFkdmFuY2UgdG8gbmV4dCBzZWFzb24gJiB0cmlnZ2VyIHNjcmlwdGVkIGhpc3RvcmljYWwvZWR1Y2F0aW9uYWwgbWlsZXN0b25lc1xuICAgIHRoaXMuc3RhdGUuc2Vhc29uICs9IDE7XG4gICAgdGhpcy50cmlnZ2VyU2Vhc29uRXZlbnRzKHRoaXMuc3RhdGUuc2Vhc29uKTtcbiAgICB0aGlzLnJlY29tcHV0ZVN0YWJpbGl0eSgpO1xuXG4gICAgdGhpcy5lbWl0KCdzZWFzb24tYWR2YW5jZWQnLCB7IHNlYXNvbjogdGhpcy5zdGF0ZS5zZWFzb24sIGxvZ0VudHJ5IH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMucGVyc2lzdENoZWNrcG9pbnQoKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclNlYXNvbkV2ZW50cyhzZWFzb246IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHF1ZXVlZEV4cGxhbmF0aW9uczogRXhwbGFuYXRpb25EaWFsb2dbXSA9IFtdO1xuXG4gICAgaWYgKHNlYXNvbiA9PT0gMikge1xuICAgICAgLy8gUml2YWwgZmxlZXQgZXN0YWJsaXNoZXMgZmlyc3QgdHJhZGUgcG9zdHNcbiAgICAgIHRoaXMuc3RhdGUucG9ydHNbJ2JhbmRhJ10uaGFzUml2YWxQb3N0ID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3RhdGUucG9ydHNbJ3Bhc2FpJ10uaGFzUml2YWxQb3N0ID0gdHJ1ZTtcbiAgICAgIHRoaXMucXVldWVFeHBsYW5hdGlvbklmTmV3KCdyaXZhbF9lbWJhcmdvJywgcXVldWVkRXhwbGFuYXRpb25zKTtcbiAgICB9IGVsc2UgaWYgKHNlYXNvbiA9PT0gMykge1xuICAgICAgLy8gUml2YWwgZmxlZXQgcHVzaGVzIGludG8gTWFsdWt1OyBpbnRyb2R1Y2UgUm95YWwgRGlwbG9tYXRzICYgQ29tcHJvbWlzZSBSYXRlc1xuICAgICAgdGhpcy5zdGF0ZS5wb3J0c1snbWFsdWt1J10uaGFzUml2YWxQb3N0ID0gdHJ1ZTtcbiAgICAgIHRoaXMucXVldWVFeHBsYW5hdGlvbklmTmV3KCdyb3lhbF9kaXBsb21hdHMnLCBxdWV1ZWRFeHBsYW5hdGlvbnMpO1xuICAgIH0gZWxzZSBpZiAoc2Vhc29uID09PSA0KSB7XG4gICAgICAvLyBHUkFORCBSRUdJT05BTCBGRVNUSVZBTCBDUklTSVMhXG4gICAgICB0aGlzLnN0YXRlLmNyaXNpc0FjdGl2ZSA9IHRydWU7XG4gICAgICBjb25zdCBtYWx1a3UgPSB0aGlzLnN0YXRlLnBvcnRzWydtYWx1a3UnXTtcbiAgICAgIGNvbnN0IGJhbmRhID0gdGhpcy5zdGF0ZS5wb3J0c1snYmFuZGEnXTtcbiAgICAgIGNvbnN0IG1ha2Fzc2FyID0gdGhpcy5zdGF0ZS5wb3J0c1snbWFrYXNzYXInXTtcblxuICAgICAgaWYgKCFtYWx1a3UucmViZWxsZWQpIHtcbiAgICAgICAgbWFsdWt1LmZlc3RpdmFsRGVtYW5kID0gdHJ1ZTtcbiAgICAgICAgbWFsdWt1LmZlc3RpdmFsU3BpY2VUeXBlID0gJ2Nsb3Zlcyc7XG4gICAgICAgIG1hbHVrdS5mZXN0aXZhbFNwaWNlQ29zdCA9IDE0O1xuICAgICAgICB0aGlzLnN0YXRlLmNyaXNpc1RvdGFsRGVtYW5kcyArPSAxO1xuICAgICAgfVxuICAgICAgaWYgKCFiYW5kYS5yZWJlbGxlZCkge1xuICAgICAgICBiYW5kYS5mZXN0aXZhbERlbWFuZCA9IHRydWU7XG4gICAgICAgIGJhbmRhLmZlc3RpdmFsU3BpY2VUeXBlID0gJ251dG1lZyc7XG4gICAgICAgIGJhbmRhLmZlc3RpdmFsU3BpY2VDb3N0ID0gMTI7XG4gICAgICAgIGJhbmRhLmhhc1JpdmFsUG9zdCA9IHRydWU7XG4gICAgICAgIHRoaXMuc3RhdGUuY3Jpc2lzVG90YWxEZW1hbmRzICs9IDE7XG4gICAgICB9XG4gICAgICBpZiAoIW1ha2Fzc2FyLnJlYmVsbGVkKSB7XG4gICAgICAgIG1ha2Fzc2FyLmhhc1JpdmFsUG9zdCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIHRoaXMucXVldWVFeHBsYW5hdGlvbklmTmV3KCdmZXN0aXZhbF9jcmlzaXMnLCBxdWV1ZWRFeHBsYW5hdGlvbnMpO1xuICAgIH0gZWxzZSBpZiAoc2Vhc29uID09PSA1KSB7XG4gICAgICAvLyBTZWNvbmQgd2F2ZSBvZiBmZXN0aXZhbCBkZW1hbmQgYXQgUGFsZW1iYW5nIGlmIHN0aWxsIGxveWFsXG4gICAgICBjb25zdCBwYWxlbWJhbmcgPSB0aGlzLnN0YXRlLnBvcnRzWydwYWxlbWJhbmcnXTtcbiAgICAgIGlmICghcGFsZW1iYW5nLnJlYmVsbGVkKSB7XG4gICAgICAgIHBhbGVtYmFuZy5mZXN0aXZhbERlbWFuZCA9IHRydWU7XG4gICAgICAgIHBhbGVtYmFuZy5mZXN0aXZhbFNwaWNlVHlwZSA9ICdjbG92ZXMnO1xuICAgICAgICBwYWxlbWJhbmcuZmVzdGl2YWxTcGljZUNvc3QgPSAxNDtcbiAgICAgICAgdGhpcy5zdGF0ZS5jcmlzaXNUb3RhbERlbWFuZHMgKz0gMTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHNlYXNvbiA9PT0gNikge1xuICAgICAgLy8gRmVzdGl2YWwgd2luZHMgZG93biBpZiBwbGF5ZXIgcmVzb2x2ZWQgZGVtYW5kc1xuICAgICAgY29uc3QgcmVtYWluaW5nID0gT2JqZWN0LnZhbHVlcyh0aGlzLnN0YXRlLnBvcnRzKS5maWx0ZXIoKHApID0+IHAuZmVzdGl2YWxEZW1hbmQpLmxlbmd0aDtcbiAgICAgIGlmIChyZW1haW5pbmcgPT09IDApIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5jcmlzaXNBY3RpdmUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAocXVldWVkRXhwbGFuYXRpb25zLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuZW1pdCgnc2hvdy1leHBsYW5hdGlvbicsIHF1ZXVlZEV4cGxhbmF0aW9uc1swXSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBxdWV1ZUV4cGxhbmF0aW9uSWZOZXcoaWQ6IHN0cmluZywgcXVldWU6IEV4cGxhbmF0aW9uRGlhbG9nW10pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc3RhdGUuc2VlbkV4cGxhbmF0aW9ucy5pbmNsdWRlcyhpZCkgJiYgU1lTVEVNX0VYUExBTkFUSU9OU1tpZF0pIHtcbiAgICAgIHRoaXMuc3RhdGUuc2VlbkV4cGxhbmF0aW9ucy5wdXNoKGlkKTtcbiAgICAgIHF1ZXVlLnB1c2goU1lTVEVNX0VYUExBTkFUSU9OU1tpZF0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVjb21wdXRlU3RhYmlsaXR5KCk6IHZvaWQge1xuICAgIGNvbnN0IG91dGVyID0gT2JqZWN0LnZhbHVlcyh0aGlzLnN0YXRlLnBvcnRzKS5maWx0ZXIoKHApID0+ICFwLmlzQ2FwaXRhbCk7XG4gICAgaWYgKG91dGVyLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIGxldCBzdW0gPSAwO1xuICAgIGZvciAoY29uc3QgcCBvZiBvdXRlcikge1xuICAgICAgaWYgKHAucmViZWxsZWQpIHtcbiAgICAgICAgc3VtICs9IDA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzdW0gKz0gcC5sb3lhbHR5ICogMC42NSArIHAuYXV0b25vbXkgKiAwLjM1O1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnN0YXRlLnN0YWJpbGl0eSA9IE1hdGgucm91bmQoc3VtIC8gb3V0ZXIubGVuZ3RoKTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoR2FtZSh2aWN0b3J5OiBib29sZWFuLCByZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSB2aWN0b3J5O1xuICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID0gcmVhc29uO1xuICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IHRoaXMuc3RhdGUuc3RhYmlsaXR5ICogMTAgKyB0aGlzLnN0YXRlLmdvbGQ7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuaGlnaFNjb3JlID0gTWF0aC5tYXgodGhpcy5zdGF0ZS5oaWdoU2NvcmUsIHRoaXMuc3RhdGUuc2NvcmUpO1xuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRQb3J0SWQgPSBudWxsO1xuICAgIHZvaWQgc2F2ZVN0YXRlKEhJR0hfU0NPUkVfS0VZLCB0aGlzLnN0YXRlLmhpZ2hTY29yZSk7XG4gICAgdm9pZCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG4gICAgdGhpcy5oYXNTYXZlZFJ1biA9IGZhbHNlO1xuICAgIHRoaXMuc2F2ZWRSdW5DYWNoZSA9IG51bGw7XG5cbiAgICB0aGlzLmVtaXQoJ2dhbWUtb3ZlcicsIHsgdmljdG9yeSwgcmVhc29uLCBzY29yZTogdGhpcy5zdGF0ZS5zY29yZSB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgcGVyc2lzdENoZWNrcG9pbnQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB2b2lkIHNhdmVTdGF0ZShTQVZFX0tFWSwgeyBzY2hlbWFWZXJzaW9uOiAxLCBzdGF0ZTogdGhpcy5zdGF0ZSB9KTtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY29yZSA+IHRoaXMuc3RhdGUuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLnN0YXRlLmhpZ2hTY29yZSA9IHRoaXMuc3RhdGUuc2NvcmU7XG4gICAgICB2b2lkIHNhdmVTdGF0ZShISUdIX1NDT1JFX0tFWSwgdGhpcy5zdGF0ZS5oaWdoU2NvcmUpO1xuICAgIH1cbiAgfVxuXG4gIGdldEN1cnJlbnRPYmplY3RpdmVUZXh0KCk6IHN0cmluZyB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiAnJztcbiAgICBjb25zdCBhY3RpdmVGZXN0aXZhbCA9IE9iamVjdC52YWx1ZXModGhpcy5zdGF0ZS5wb3J0cykuZmlsdGVyKChwKSA9PiBwLmZlc3RpdmFsRGVtYW5kKTtcbiAgICBjb25zdCBhY3RpdmVSaXZhbHMgPSBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGUucG9ydHMpLmZpbHRlcigocCkgPT4gcC5oYXNSaXZhbFBvc3QgJiYgIXAucmViZWxsZWQpO1xuICAgIGNvbnN0IGVtYmFyZ29QdXNoYmFjayA9IE9iamVjdC52YWx1ZXModGhpcy5zdGF0ZS5wb3J0cykuZmlsdGVyKFxuICAgICAgKHApID0+IHAudGFyaWZmTGV2ZWwgPT09ICdlbWJhcmdvJyAmJiAhcC5jb21wcm9taXNlQWN0aXZlICYmICFwLnJlYmVsbGVkXG4gICAgKTtcblxuICAgIGlmIChhY3RpdmVGZXN0aXZhbC5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBuYW1lcyA9IGFjdGl2ZUZlc3RpdmFsLm1hcCgocCkgPT4gcC5uYW1lKS5qb2luKCcsICcpO1xuICAgICAgcmV0dXJuIGA8c3Ryb25nPkZlc3RpdmFsIENyaXNpczo8L3N0cm9uZz4gVGFwIDxzdHJvbmc+JHtuYW1lc308L3N0cm9uZz4gdG8gZGVsaXZlciBSb3lhbCBTcGljZSBHaWZ0cywgZW1iYXJnbyByaXZhbCBwb3N0cywgYW5kIHNlbmQgUm95YWwgRGlwbG9tYXRzIWA7XG4gICAgfVxuICAgIGlmIChhY3RpdmVSaXZhbHMubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgbmFtZXMgPSBhY3RpdmVSaXZhbHMubWFwKChwKSA9PiBwLm5hbWUpLmpvaW4oJywgJyk7XG4gICAgICByZXR1cm4gYDxzdHJvbmc+Uml2YWwgRmxlZXQgQWxlcnQ6PC9zdHJvbmc+IFRhcCA8c3Ryb25nPiR7bmFtZXN9PC9zdHJvbmc+IGFuZCByYWlzZSBQb3J0IEZlZXMgdG8gPHN0cm9uZz5IZWF2eSBFbWJhcmdvICg1MCUpPC9zdHJvbmc+IHRvIHByaWNlIHRoZW0gb3V0LmA7XG4gICAgfVxuICAgIGlmIChlbWJhcmdvUHVzaGJhY2subGVuZ3RoID4gMCAmJiB0aGlzLnN0YXRlLmRpcGxvbWF0cyA+IDApIHtcbiAgICAgIHJldHVybiBgPHN0cm9uZz5NZXJjaGFudCBQdXNoYmFjazo8L3N0cm9uZz4gU2VuZCBhIDxzdHJvbmc+Um95YWwgRGlwbG9tYXQ8L3N0cm9uZz4gdG8gPHN0cm9uZz4ke2VtYmFyZ29QdXNoYmFja1swXS5uYW1lfTwvc3Ryb25nPiB0byBuZWdvdGlhdGUgYSBDb21wcm9taXNlIFJhdGUuYDtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuc2Vhc29uID09PSAxKSB7XG4gICAgICByZXR1cm4gYDxzdHJvbmc+U2Vhc29uIDEgR29hbDo8L3N0cm9uZz4gVGFwIDxzdHJvbmc+TWFsdWt1PC9zdHJvbmc+IG9yIDxzdHJvbmc+QmFuZGE8L3N0cm9uZz4gb24gdGhlIG1hcCB0byBzaGlwIFJpY2UsIHNldCBhIGZhaXIgVHJpYnV0ZSwgYW5kIHN0YW1wIHlvdXIgZmlyc3QgVHJlYXR5IFNlYWwuYDtcbiAgICB9XG4gICAgcmV0dXJuIGA8c3Ryb25nPlNlYXNvbiAke3RoaXMuc3RhdGUuc2Vhc29ufSAvICR7dGhpcy5zdGF0ZS5tYXhTZWFzb25zfTo8L3N0cm9uZz4gUmV2aWV3IHBvcnQgdHJlYXRpZXMgdG8gYmFsYW5jZSBBdXRvbm9teSAmYW1wOyBUcmlidXRlLCB0aGVuIHByZXNzIDxzdHJvbmc+QWR2YW5jZSBTZWFzb248L3N0cm9uZz4uYDtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFNFQV9MQU5FUyB9IGZyb20gJy4uL2RhdGEvZ2FtZURhdGEnO1xuaW1wb3J0IHR5cGUgeyBTaW11bGF0aW9uRW5naW5lIH0gZnJvbSAnLi4vc2ltdWxhdGlvbi9lbmdpbmUnO1xuaW1wb3J0IHR5cGUgeyBTb3VuZE1hbmFnZXIgfSBmcm9tICcuLi9hdWRpby9zb3VuZE1hbmFnZXInO1xuaW1wb3J0IHR5cGUgeyBQb3J0U3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBQb3J0VmlzdWFsIHtcbiAgaWQ6IHN0cmluZztcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBpY29uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGFsZXJ0UmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbGFiZWxCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbGFiZWxUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYmFyQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGJhckZpbGw6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGJhZGdlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHJpdmFsU2hpcDogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xufVxuXG5pbnRlcmZhY2UgU2FpbGluZ1NoaXAge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgZnJvbUlkOiBzdHJpbmc7XG4gIHRvSWQ6IHN0cmluZztcbiAgcHJvZ3Jlc3M6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgZm9yd2FyZDogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBlbmdpbmUhOiBTaW11bGF0aW9uRW5naW5lO1xuICBwcml2YXRlIHNvdW5kTWdyITogU291bmRNYW5hZ2VyO1xuICBwcml2YXRlIG1hcEJnITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGxhbmVzR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcG9ydFZpc3VhbHM6IE1hcDxzdHJpbmcsIFBvcnRWaXN1YWw+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIHNoaXBzOiBTYWlsaW5nU2hpcFtdID0gW107XG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNzIwIH07XG4gIHByaXZhdGUgc2ltVGltZSA9IDA7XG4gIHByaXZhdGUgb25TdGF0ZUNoYW5nZWRCb3VuZCE6ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25UcmVhdHlTZWFsZWRCb3VuZCE6IChwYXlsb2FkOiB7IHBvcnRJZDogc3RyaW5nIH0pID0+IHZvaWQ7XG4gIHByaXZhdGUgb25EaXBsb21hdFNlbnRCb3VuZCE6IChwYXlsb2FkOiB7IHBvcnRJZDogc3RyaW5nIH0pID0+IHZvaWQ7XG4gIHByaXZhdGUgb25GZXN0aXZhbFBhaWRCb3VuZCE6IChwYXlsb2FkOiB7IHBvcnRJZDogc3RyaW5nIH0pID0+IHZvaWQ7XG4gIHByaXZhdGUgb25SZXNpemVCb3VuZCE6IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIGluaXQoZGF0YTogeyBlbmdpbmU6IFNpbXVsYXRpb25FbmdpbmU7IHNvdW5kTWdyOiBTb3VuZE1hbmFnZXIgfSk6IHZvaWQge1xuICAgIHRoaXMuZW5naW5lID0gZGF0YS5lbmdpbmU7XG4gICAgdGhpcy5zb3VuZE1nciA9IGRhdGEuc291bmRNZ3I7XG4gICAgdGhpcy5wb3J0VmlzdWFscyA9IG5ldyBNYXAoKTtcbiAgICB0aGlzLnNoaXBzID0gW107XG4gICAgdGhpcy5zaW1UaW1lID0gMDtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdhcmNoaXBlbGFnb19jaGFydCcsICdhc3NldHMvYmFja2dyb3VuZHMvYXJjaGlwZWxhZ29fY2hhcnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYWphcGFoaXRfY2FwaXRhbCcsICdhc3NldHMvc3ByaXRlcy9tYWphcGFoaXRfY2FwaXRhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BvcnRfaGFyYm9yJywgJ2Fzc2V0cy9zcHJpdGVzL3BvcnRfaGFyYm9yLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnam9uZ19zaGlwJywgJ2Fzc2V0cy9zcHJpdGVzL2pvbmdfc2hpcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3JpdmFsX3NoaXAnLCAnYXNzZXRzL3Nwcml0ZXMvcml2YWxfc2hpcC5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyAxLiBCYWNrZ3JvdW5kIEJhdGlrIEFyY2hpcGVsYWdvIENoYXJ0XG4gICAgdGhpcy5tYXBCZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdhcmNoaXBlbGFnb19jaGFydCcpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBTZWEgTGFuZXMgR3JhcGhpY3MgTGF5ZXJcbiAgICB0aGlzLmxhbmVzR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuXG4gICAgLy8gMy4gQ3JlYXRlIE1lcmNoYW50IEpvbmcgU2hpcHMgc2FpbGluZyBhbG9uZyBrZXkgbGFuZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IFNFQV9MQU5FUy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgW2Zyb21JZCwgdG9JZF0gPSBTRUFfTEFORVNbaV07XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnam9uZ19zaGlwJykuc2V0RGVwdGgoNCkuc2V0T3JpZ2luKDAuNSwgMC41NSk7XG4gICAgICB0aGlzLnNoaXBzLnB1c2goe1xuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGZyb21JZCxcbiAgICAgICAgdG9JZCxcbiAgICAgICAgcHJvZ3Jlc3M6IChpICogMC4yMykgJSAxLFxuICAgICAgICBzcGVlZDogMC4wNDUgKyAoaSAlIDMpICogMC4wMTIsXG4gICAgICAgIGZvcndhcmQ6IGkgJSAyID09PSAwLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gNC4gQ3JlYXRlIEludGVyYWN0aXZlIFBvcnQgTm9kZXNcbiAgICBmb3IgKGNvbnN0IHBvcnQgb2YgT2JqZWN0LnZhbHVlcyh0aGlzLmVuZ2luZS5zdGF0ZS5wb3J0cykpIHtcbiAgICAgIHRoaXMuY3JlYXRlUG9ydFZpc3VhbChwb3J0KTtcbiAgICB9XG5cbiAgICAvLyA1LiBTdWJzY3JpYmUgdG8gRW5naW5lICYgUmVzaXplIGV2ZW50c1xuICAgIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCA9ICgpID0+IHRoaXMucmVmcmVzaFBvcnRWaXN1YWxzKCk7XG4gICAgdGhpcy5vblRyZWF0eVNlYWxlZEJvdW5kID0gKHsgcG9ydElkIH0pID0+IHRoaXMuc3Bhd25Qb3BGZWVkYmFjayhwb3J0SWQsICdUcmVhdHkgU2VhbGVkIScsICcjZjJjYTZiJyk7XG4gICAgdGhpcy5vbkRpcGxvbWF0U2VudEJvdW5kID0gKHsgcG9ydElkIH0pID0+IHRoaXMuc3Bhd25Qb3BGZWVkYmFjayhwb3J0SWQsICdDb21wcm9taXNlIFJhdGUhJywgJyM2YmU1OWQnKTtcbiAgICB0aGlzLm9uRmVzdGl2YWxQYWlkQm91bmQgPSAoeyBwb3J0SWQgfSkgPT4gdGhpcy5zcGF3blBvcEZlZWRiYWNrKHBvcnRJZCwgJ0Zlc3RpdmFsIEhvbm9yZWQhJywgJyNmZmQ2NmInKTtcbiAgICB0aGlzLm9uUmVzaXplQm91bmQgPSAoc2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdGhpcy5sYXlvdXRNYXAoc2l6ZS53aWR0aCwgc2l6ZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5lbmdpbmUub24oJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLm9uU3RhdGVDaGFuZ2VkQm91bmQpO1xuICAgIHRoaXMuZW5naW5lLm9uKCd0cmVhdHktc2VhbGVkJywgdGhpcy5vblRyZWF0eVNlYWxlZEJvdW5kKTtcbiAgICB0aGlzLmVuZ2luZS5vbignZGlwbG9tYXQtc2VudCcsIHRoaXMub25EaXBsb21hdFNlbnRCb3VuZCk7XG4gICAgdGhpcy5lbmdpbmUub24oJ2Zlc3RpdmFsLXBhaWQnLCB0aGlzLm9uRmVzdGl2YWxQYWlkQm91bmQpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuZW5naW5lLm9mZignc3RhdGUtY2hhbmdlZCcsIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCk7XG4gICAgICB0aGlzLmVuZ2luZS5vZmYoJ3RyZWF0eS1zZWFsZWQnLCB0aGlzLm9uVHJlYXR5U2VhbGVkQm91bmQpO1xuICAgICAgdGhpcy5lbmdpbmUub2ZmKCdkaXBsb21hdC1zZW50JywgdGhpcy5vbkRpcGxvbWF0U2VudEJvdW5kKTtcbiAgICAgIHRoaXMuZW5naW5lLm9mZignZmVzdGl2YWwtcGFpZCcsIHRoaXMub25GZXN0aXZhbFBhaWRCb3VuZCk7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICB9KTtcblxuICAgIC8vIEluaXRpYWwgbGF5b3V0ICYgc3luY1xuICAgIHRoaXMubGF5b3V0TWFwKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlZnJlc2hQb3J0VmlzdWFscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQb3J0VmlzdWFsKHBvcnQ6IFBvcnRTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg2KTtcblxuICAgIGNvbnN0IGFsZXJ0UmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzOCwgMHhiNjMyMmIsIDAuMjIpLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhmMmNhNmIsIDAuOSk7XG4gICAgYWxlcnRSaW5nLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzNCwgMHgxMzIyMzIsIDAuNDUpLnNldFN0cm9rZVN0eWxlKDIsIDB4ZDlhNDQxLCAwLjg1KTtcblxuICAgIGNvbnN0IHRleHR1cmVLZXkgPSBwb3J0LmlzQ2FwaXRhbCA/ICdtYWphcGFoaXRfY2FwaXRhbCcgOiAncG9ydF9oYXJib3InO1xuICAgIGNvbnN0IGljb24gPSB0aGlzLmFkZC5pbWFnZSgwLCAtNCwgdGV4dHVyZUtleSkuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIGNvbnN0IHJpdmFsU2hpcCA9IHRoaXMuYWRkLmltYWdlKDM0LCAtMTgsICdyaXZhbF9zaGlwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIGNvbnN0IGxhYmVsQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMzIsIDEwOCwgMjIsIDB4MTMyMjMyLCAwLjkpLnNldFN0cm9rZVN0eWxlKDEuMiwgMHhkOWE0NDEsIDAuOSk7XG4gICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDMyLCBwb3J0Lm5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmN2ViZDInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3QgYmFyQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgNDcsIDc0LCA2LCAweDBjMTYyMSwgMC45KS5zZXRTdHJva2VTdHlsZSgxLCAweDlmNzkzMiwgMC43KTtcbiAgICBjb25zdCBiYXJGaWxsID0gdGhpcy5hZGQucmVjdGFuZ2xlKC0zNywgNDcsIDc0LCA2LCAweDU4Yjg3OCwgMSkuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICBjb25zdCBiYWRnZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTM4LCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjZlMCcsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyM4ZjFkMTgnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgY29udGFpbmVyLmFkZChbYWxlcnRSaW5nLCByaW5nLCBpY29uLCByaXZhbFNoaXAsIGxhYmVsQmcsIGxhYmVsVGV4dCwgYmFyQmcsIGJhckZpbGwsIGJhZGdlVGV4dF0pO1xuXG4gICAgLy8gR2VuZXJvdXMgaW50ZXJhY3RpdmUgaGl0IGFyZWEgZm9yIGNvbWZvcnRhYmxlIGRlc2t0b3AgY2xpY2sgJiBtb2JpbGUgdGFwXG4gICAgY29uc3QgaGl0Wm9uZSA9IG5ldyBQaGFzZXIuR2VvbS5DaXJjbGUoMCwgMCwgNDYpO1xuICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZShoaXRab25lLCBQaGFzZXIuR2VvbS5DaXJjbGUuQ29udGFpbnMpO1xuICAgIGlmIChjb250YWluZXIuaW5wdXQpIHtcbiAgICAgIGNvbnRhaW5lci5pbnB1dC5jdXJzb3IgPSAncG9pbnRlcic7XG4gICAgfVxuXG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmVuZ2luZS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5jb250YWlucygnbW9kYWwtb3BlbicpKSByZXR1cm47XG4gICAgICB0aGlzLnNvdW5kTWdyLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ3Njcm9sbCcpO1xuICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0UG9ydChwb3J0LmlkKTtcbiAgICB9KTtcblxuICAgIGNvbnRhaW5lci5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5lbmdpbmUuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGljb24sXG4gICAgICAgIHNjYWxlWDogaWNvbi5nZXREYXRhKCdiYXNlU2NhbGUnKSAqIDEuMSxcbiAgICAgICAgc2NhbGVZOiBpY29uLmdldERhdGEoJ2Jhc2VTY2FsZScpICogMS4xLFxuICAgICAgICBkdXJhdGlvbjogMTIwLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgY29uc3QgYmFzZSA9IChpY29uLmdldERhdGEoJ2Jhc2VTY2FsZScpIGFzIG51bWJlcikgfHwgMC4yNDtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGljb24sXG4gICAgICAgIHNjYWxlWDogYmFzZSxcbiAgICAgICAgc2NhbGVZOiBiYXNlLFxuICAgICAgICBkdXJhdGlvbjogMTIwLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5wb3J0VmlzdWFscy5zZXQocG9ydC5pZCwge1xuICAgICAgaWQ6IHBvcnQuaWQsXG4gICAgICBjb250YWluZXIsXG4gICAgICBpY29uLFxuICAgICAgcmluZyxcbiAgICAgIGFsZXJ0UmluZyxcbiAgICAgIGxhYmVsQmcsXG4gICAgICBsYWJlbFRleHQsXG4gICAgICBiYXJCZyxcbiAgICAgIGJhckZpbGwsXG4gICAgICBiYWRnZVRleHQsXG4gICAgICByaXZhbFNoaXAsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGdldFBvcnRTY3JlZW5Qb3MocG9ydElkOiBzdHJpbmcpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IHBvcnQgPSB0aGlzLmVuZ2luZS5zdGF0ZS5wb3J0c1twb3J0SWRdO1xuICAgIGlmICghcG9ydCkgcmV0dXJuIHsgeDogdGhpcy5zY2FsZS53aWR0aCAvIDIsIHk6IHRoaXMuc2NhbGUuaGVpZ2h0IC8gMiB9O1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcFJlY3QueCArIHBvcnQubWFwWCAqIHRoaXMubWFwUmVjdC53LFxuICAgICAgeTogdGhpcy5tYXBSZWN0LnkgKyBwb3J0Lm1hcFkgKiB0aGlzLm1hcFJlY3QuaCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRNYXAod2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBDb3ZlciB0aGUgdmlld3BvcnQgY2xlYW5seSB3aGlsZSBrZWVwaW5nIGFsbCBwb3J0cyBbMC4wOC4uMC44MCwgMC4yOC4uMC43NV0gaW5zaWRlIEhVRCBzYWZlIG1hcmdpbnNcbiAgICBjb25zdCBpbWdXID0gMjA0ODtcbiAgICBjb25zdCBpbWdIID0gMTAyNDtcbiAgICBjb25zdCBpc1BvcnRyYWl0ID0gaGVpZ2h0ID4gd2lkdGg7XG5cbiAgICBjb25zdCB0b3BTYWZlID0gaXNQb3J0cmFpdCA/IDExMCA6IDcyO1xuICAgIGNvbnN0IGJvdHRvbVNhZmUgPSBpc1BvcnRyYWl0ID8gMTA0IDogNzQ7XG4gICAgY29uc3Qgc2lkZVNhZmUgPSBpc1BvcnRyYWl0ID8gMTYgOiAyNDtcbiAgICBjb25zdCB1c2FibGVXID0gTWF0aC5tYXgoMjYwLCB3aWR0aCAtIHNpZGVTYWZlICogMik7XG4gICAgY29uc3QgdXNhYmxlSCA9IE1hdGgubWF4KDI0MCwgaGVpZ2h0IC0gdG9wU2FmZSAtIGJvdHRvbVNhZmUpO1xuXG4gICAgLy8gQmFja2dyb3VuZCBmaWxscyB2aWV3cG9ydCB2aWEgY292ZXJcbiAgICBjb25zdCBjb3ZlclNjYWxlID0gTWF0aC5tYXgod2lkdGggLyBpbWdXLCBoZWlnaHQgLyBpbWdIKTtcbiAgICB0aGlzLm1hcEJnLnNldFBvc2l0aW9uKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMikuc2V0RGlzcGxheVNpemUoaW1nVyAqIGNvdmVyU2NhbGUsIGltZ0ggKiBjb3ZlclNjYWxlKTtcblxuICAgIC8vIENvbXB1dGUgaW50ZXJhY3RpdmUgY29vcmRpbmF0ZSByZWN0IHNvIGFsbCA2IHBvcnRzIHN0YXkgY29tZm9ydGFibHkgaW5zaWRlIHVzYWJsZVcgeCB1c2FibGVIXG4gICAgY29uc3QgZml0U2NhbGUgPSBNYXRoLm1pbih1c2FibGVXIC8gKGltZ1cgKiAwLjgyKSwgdXNhYmxlSCAvIChpbWdIICogMC43MikpO1xuICAgIGNvbnN0IHJlY3RXID0gTWF0aC5taW4oaW1nVyAqIGNvdmVyU2NhbGUsIGltZ1cgKiBmaXRTY2FsZSk7XG4gICAgY29uc3QgcmVjdEggPSByZWN0VyAqIChpbWdIIC8gaW1nVyk7XG5cbiAgICAvLyBBbmNob3Igc28gdGhlIGNsdXN0ZXIgY2VudGVyICh+MC40NSwgMC41NCkgbGFuZHMgaW4gdGhlIGNlbnRlciBvZiB0aGUgc2FmZSBhcmVhXG4gICAgY29uc3QgY2VudGVyWCA9IHdpZHRoIC8gMjtcbiAgICBjb25zdCBjZW50ZXJZID0gdG9wU2FmZSArIHVzYWJsZUggLyAyO1xuICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgIHg6IGNlbnRlclggLSByZWN0VyAqIDAuNDQsXG4gICAgICB5OiBjZW50ZXJZIC0gcmVjdEggKiAwLjU0LFxuICAgICAgdzogcmVjdFcsXG4gICAgICBoOiByZWN0SCxcbiAgICB9O1xuXG4gICAgLy8gU2NhbGUgc3ByaXRlcyBwcm9wb3J0aW9uYWxseSB0byB2aWV3cG9ydFxuICAgIGNvbnN0IG1hcmtlclNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4od2lkdGgsIGhlaWdodCkgLyAxNDUwLCAwLjE2LCAwLjI4KTtcbiAgICBjb25zdCBzaGlwU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChtYXJrZXJTY2FsZSAqIDAuNjIsIDAuMSwgMC4xNyk7XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgdmlzXSBvZiB0aGlzLnBvcnRWaXN1YWxzLmVudHJpZXMoKSkge1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5nZXRQb3J0U2NyZWVuUG9zKGlkKTtcbiAgICAgIGNvbnN0IHBvcnQgPSB0aGlzLmVuZ2luZS5zdGF0ZS5wb3J0c1tpZF07XG4gICAgICBjb25zdCBpY29uU2NhbGUgPSBwb3J0LmlzQ2FwaXRhbCA/IG1hcmtlclNjYWxlICogMS4xOCA6IG1hcmtlclNjYWxlO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgICAgdmlzLmljb24uc2V0U2NhbGUoaWNvblNjYWxlKTtcbiAgICAgIHZpcy5pY29uLnNldERhdGEoJ2Jhc2VTY2FsZScsIGljb25TY2FsZSk7XG4gICAgICB2aXMucml2YWxTaGlwLnNldFNjYWxlKHNoaXBTY2FsZSk7XG4gICAgICB2aXMucml2YWxTaGlwLnNldFBvc2l0aW9uKGljb25TY2FsZSAqIDEzNSwgLWljb25TY2FsZSAqIDY1KTtcblxuICAgICAgY29uc3QgbGFiZWxXID0gTWF0aC5tYXgoNzYsIHZpcy5sYWJlbFRleHQud2lkdGggKyAxOCk7XG4gICAgICB2aXMubGFiZWxCZy5zZXRTaXplKGxhYmVsVywgMjIpO1xuICAgICAgdmlzLmJhckJnLnNldFZpc2libGUoIXBvcnQuaXNDYXBpdGFsKTtcbiAgICAgIHZpcy5iYXJGaWxsLnNldFZpc2libGUoIXBvcnQuaXNDYXBpdGFsKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy5zaGlwcykge1xuICAgICAgcy5zcHJpdGUuc2V0U2NhbGUoc2hpcFNjYWxlKTtcbiAgICB9XG5cbiAgICB0aGlzLmRyYXdTZWFMYW5lcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U2VhTGFuZXMoKTogdm9pZCB7XG4gICAgdGhpcy5sYW5lc0dyYXBoaWNzLmNsZWFyKCk7XG4gICAgdGhpcy5sYW5lc0dyYXBoaWNzLmxpbmVTdHlsZSgyLCAweGYyY2E2YiwgMC4zNik7XG5cbiAgICBmb3IgKGNvbnN0IFtmcm9tSWQsIHRvSWRdIG9mIFNFQV9MQU5FUykge1xuICAgICAgY29uc3QgYSA9IHRoaXMuZ2V0UG9ydFNjcmVlblBvcyhmcm9tSWQpO1xuICAgICAgY29uc3QgYiA9IHRoaXMuZ2V0UG9ydFNjcmVlblBvcyh0b0lkKTtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKGEueCwgYS55LCBiLngsIGIueSk7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDYsIE1hdGguZmxvb3IoZGlzdCAvIDE2KSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpICs9IDIpIHtcbiAgICAgICAgY29uc3QgdDAgPSBpIC8gc3RlcHM7XG4gICAgICAgIGNvbnN0IHQxID0gTWF0aC5taW4oMSwgKGkgKyAxKSAvIHN0ZXBzKTtcbiAgICAgICAgdGhpcy5sYW5lc0dyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLmxhbmVzR3JhcGhpY3MubW92ZVRvKFBoYXNlci5NYXRoLkxpbmVhcihhLngsIGIueCwgdDApLCBQaGFzZXIuTWF0aC5MaW5lYXIoYS55LCBiLnksIHQwKSk7XG4gICAgICAgIHRoaXMubGFuZXNHcmFwaGljcy5saW5lVG8oUGhhc2VyLk1hdGguTGluZWFyKGEueCwgYi54LCB0MSksIFBoYXNlci5NYXRoLkxpbmVhcihhLnksIGIueSwgdDEpKTtcbiAgICAgICAgdGhpcy5sYW5lc0dyYXBoaWNzLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hQb3J0VmlzdWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBzZWxlY3RlZElkID0gdGhpcy5lbmdpbmUuc3RhdGUuc2VsZWN0ZWRQb3J0SWQ7XG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy5wb3J0VmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IHBvcnQgPSB0aGlzLmVuZ2luZS5zdGF0ZS5wb3J0c1tpZF07XG4gICAgICBpZiAoIXBvcnQpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gc2VsZWN0ZWRJZCA9PT0gaWQ7XG4gICAgICB2aXMucmluZy5zZXRTdHJva2VTdHlsZShpc1NlbGVjdGVkID8gMy41IDogMiwgaXNTZWxlY3RlZCA/IDB4ZmZmMGE4IDogMHhkOWE0NDEsIGlzU2VsZWN0ZWQgPyAxIDogMC44KTtcbiAgICAgIHZpcy5yaW5nLnNldEZpbGxTdHlsZShpc1NlbGVjdGVkID8gMHgyYzU2NzUgOiAweDEzMjIzMiwgaXNTZWxlY3RlZCA/IDAuNjUgOiAwLjQyKTtcblxuICAgICAgLy8gTG95YWx0eSBiYXJcbiAgICAgIGlmICghcG9ydC5pc0NhcGl0YWwpIHtcbiAgICAgICAgY29uc3QgcmF0aW8gPSBQaGFzZXIuTWF0aC5DbGFtcChwb3J0LmxveWFsdHkgLyAxMDAsIDAsIDEpO1xuICAgICAgICB2aXMuYmFyRmlsbC5zZXREaXNwbGF5U2l6ZSg3NCAqIHJhdGlvLCA2KTtcbiAgICAgICAgY29uc3QgY29sb3IgPSBwb3J0LnJlYmVsbGVkID8gMHg2YjIwMjAgOiBwb3J0LmxveWFsdHkgPj0gNjAgPyAweDU4Yjg3OCA6IHBvcnQubG95YWx0eSA+PSAzNSA/IDB4ZTBhMjM2IDogMHhkOTQzM2I7XG4gICAgICAgIHZpcy5iYXJGaWxsLnNldEZpbGxTdHlsZShjb2xvciwgMSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFJpdmFsIHNoaXAgdmlzdWFsXG4gICAgICB2aXMucml2YWxTaGlwLnNldFZpc2libGUocG9ydC5oYXNSaXZhbFBvc3QgJiYgIXBvcnQucmViZWxsZWQpO1xuXG4gICAgICAvLyBVcmdlbnQgc3RhdHVzIGJhZGdlXG4gICAgICBpZiAocG9ydC5yZWJlbGxlZCkge1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ1JFQkVMTEVEJykuc2V0QmFja2dyb3VuZENvbG9yKCcjNWMxNjE2Jykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgdmlzLmljb24uc2V0QWxwaGEoMC41KTtcbiAgICAgIH0gZWxzZSBpZiAocG9ydC5mZXN0aXZhbERlbWFuZCkge1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ0ZFU1RJVkFMIEdJRlQhJykuc2V0QmFja2dyb3VuZENvbG9yKCcjYTg1YTA4Jykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGZmZDI2NiwgMC45NSkuc2V0RmlsbFN0eWxlKDB4Yzc3YjFlLCAwLjI1KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICB2aXMuaWNvbi5zZXRBbHBoYSgxKTtcbiAgICAgIH0gZWxzZSBpZiAocG9ydC5oYXNSaXZhbFBvc3QpIHtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KCdSSVZBTCBQT1NUJykuc2V0QmFja2dyb3VuZENvbG9yKCcjOWUyNDFlJykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRTdHJva2VTdHlsZSgyLjUsIDB4ZmY3MDY2LCAwLjkpLnNldEZpbGxTdHlsZSgweGI2MzIyYiwgMC4yMikuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgdmlzLmljb24uc2V0QWxwaGEoMSk7XG4gICAgICB9IGVsc2UgaWYgKHBvcnQuY29tcHJvbWlzZUFjdGl2ZSkge1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ0NPTVBST01JU0UnKS5zZXRCYWNrZ3JvdW5kQ29sb3IoJyMxZjY2M2MnKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICB2aXMuYWxlcnRSaW5nLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB2aXMuaWNvbi5zZXRBbHBoYSgxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIHZpcy5hbGVydFJpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIHZpcy5pY29uLnNldEFscGhhKDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Qb3BGZWVkYmFjayhwb3J0SWQ6IHN0cmluZywgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgcG9zID0gdGhpcy5nZXRQb3J0U2NyZWVuUG9zKHBvcnRJZCk7XG4gICAgY29uc3QgZmxvYXRlciA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwb3MueCwgcG9zLnkgLSA0NiwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMTMyMjMyJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMjApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGZsb2F0ZXIsXG4gICAgICB5OiBwb3MueSAtIDkyLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTIwMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGZsb2F0ZXIuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zaW1UaW1lICs9IGR0U2Vjb25kcztcblxuICAgIC8vIEFuaW1hdGUgbWVyY2hhbnQgam9uZyBzaGlwcyBzbW9vdGhseSBhbG9uZyBzZWEgbGFuZXNcbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy5zaGlwcykge1xuICAgICAgcy5wcm9ncmVzcyArPSBkdFNlY29uZHMgKiBzLnNwZWVkO1xuICAgICAgaWYgKHMucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICBzLnByb2dyZXNzIC09IDE7XG4gICAgICAgIHMuZm9yd2FyZCA9ICFzLmZvcndhcmQ7XG4gICAgICB9XG4gICAgICBjb25zdCBhID0gdGhpcy5nZXRQb3J0U2NyZWVuUG9zKHMuZm9yd2FyZCA/IHMuZnJvbUlkIDogcy50b0lkKTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmdldFBvcnRTY3JlZW5Qb3Mocy5mb3J3YXJkID8gcy50b0lkIDogcy5mcm9tSWQpO1xuICAgICAgY29uc3QgdCA9IHMucHJvZ3Jlc3M7XG4gICAgICBjb25zdCB4ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueCwgYi54LCB0KTtcbiAgICAgIGNvbnN0IHkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS55LCBiLnksIHQpICsgTWF0aC5zaW4odGhpcy5zaW1UaW1lICogMi41ICsgdCAqIDYpICogMi41O1xuICAgICAgcy5zcHJpdGUuc2V0UG9zaXRpb24oeCwgeSk7XG4gICAgICBzLnNwcml0ZS5zZXRGbGlwWChiLnggPCBhLngpO1xuICAgIH1cblxuICAgIC8vIFB1bHNlIGFsZXJ0IHJpbmdzIGFuZCBib2Igcml2YWwgc2hpcHNcbiAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAzLjgpICogMC4wOTtcbiAgICBmb3IgKGNvbnN0IHZpcyBvZiB0aGlzLnBvcnRWaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBpZiAodmlzLmFsZXJ0UmluZy52aXNpYmxlKSB7XG4gICAgICAgIHZpcy5hbGVydFJpbmcuc2V0U2NhbGUocHVsc2UpO1xuICAgICAgfVxuICAgICAgaWYgKHZpcy5yaXZhbFNoaXAudmlzaWJsZSkge1xuICAgICAgICBjb25zdCBiYXNlWSA9IC0oKHZpcy5pY29uLmdldERhdGEoJ2Jhc2VTY2FsZScpIGFzIG51bWJlcikgfHwgMC4yMikgKiA2NTtcbiAgICAgICAgdmlzLnJpdmFsU2hpcC55ID0gYmFzZVkgKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAzLjIpICogMztcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oTWF0aC5taW4oZGVsdGEsIDUwKSAvIDEwMDApO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgR0xPU1NBUllfVEVSTVMsIFNFQVNPTl9MQUJFTFMsIFRVVE9SSUFMX1NURVBTIH0gZnJvbSAnLi4vZGF0YS9nYW1lRGF0YSc7XG5pbXBvcnQgdHlwZSB7IFNpbXVsYXRpb25FbmdpbmUgfSBmcm9tICcuLi9zaW11bGF0aW9uL2VuZ2luZSc7XG5pbXBvcnQgdHlwZSB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4uL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgdHlwZSB7IEV4cGxhbmF0aW9uRGlhbG9nLCBQb3J0U3RhdGUsIFRhcmlmZkxldmVsLCBUcmlidXRlTGV2ZWwgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBlbmdpbmU6IFNpbXVsYXRpb25FbmdpbmU7XG4gIHByaXZhdGUgc291bmRNZ3I6IFNvdW5kTWFuYWdlcjtcblxuICAvLyBEcmFmdCB2YWx1ZXMgd2hpbGUgZWRpdGluZyBhIHBvcnQncyB0cmVhdHkgc2Nyb2xsXG4gIHByaXZhdGUgZHJhZnRQb3J0SWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWZ0VHJpYnV0ZTogVHJpYnV0ZUxldmVsID0gJ2JhbGFuY2VkJztcbiAgcHJpdmF0ZSBkcmFmdFJpY2UgPSAxMDtcbiAgcHJpdmF0ZSBkcmFmdFRhcmlmZjogVGFyaWZmTGV2ZWwgPSAnc3RhbmRhcmQnO1xuXG4gIC8vIFR1dG9yaWFsIHN0YXRlXG4gIHByaXZhdGUgdHV0b3JpYWxJbmRleCA9IDA7XG4gIHByaXZhdGUgd2l6YXJkTW9kZTogJ3R1dG9yaWFsJyB8ICdleHBsYW5hdGlvbicgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSBlbFRvcEh1ZCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsQm90dG9tSHVkITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxDcmlzaXNCYW5uZXIhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbFRpdGxlT3ZlcmxheSE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsQnRuU3RhcnQhOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEJ0bkNvbnRpbnVlITogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZWxTZWFzb24hOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbFN0YWJpbGl0eUJhciE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsU3RhYmlsaXR5VmFsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxSaWNlITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxDbG92ZXMhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbE51dG1lZyE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsR29sZCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsRGlwbG9tYXRzITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxPYmplY3RpdmUhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEJ0bk5leHRTZWFzb24hOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEJ0bk11dGUhOiBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVsVHJlYXR5UGFuZWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbFRyZWF0eVBvcnROYW1lITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxUcmVhdHlQb3J0U3ViITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxUcmVhdHlCb2R5ITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxUcmVhdHlGb290ZXIhOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGVsV2l6YXJkTW9kYWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbFdpemFyZFRpdGxlITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxXaXphcmRTdGVwTGFiZWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbFdpemFyZENvbnRlbnQhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbFdpemFyZEZvb3RlciE6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgZWxMZWRnZXJNb2RhbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsTGVkZ2VyQm9keSE6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgZWxHbG9zc2FyeU1vZGFsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxHbG9zc2FyeUJvZHkhOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGVsRW5kTW9kYWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbEVuZFRpdGxlITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZWxFbmRTdWJ0aXRsZSE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsRW5kQm9keSE6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgZWxUb2FzdCE6IEhUTUxFbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKGVuZ2luZTogU2ltdWxhdGlvbkVuZ2luZSwgc291bmRNZ3I6IFNvdW5kTWFuYWdlcikge1xuICAgIHRoaXMuZW5naW5lID0gZW5naW5lO1xuICAgIHRoaXMuc291bmRNZ3IgPSBzb3VuZE1ncjtcbiAgICB0aGlzLmNhY2hlRG9tKCk7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXJHbG9zc2FyeSgpO1xuICAgIHRoaXMuc3luY0FsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBxPFQgZXh0ZW5kcyBIVE1MRWxlbWVudD4oaWQ6IHN0cmluZyk6IFQge1xuICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpO1xuICAgIGlmICghZWwpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyByZXF1aXJlZCBVSSBlbGVtZW50ICMke2lkfWApO1xuICAgIHJldHVybiBlbCBhcyBUO1xuICB9XG5cbiAgcHJpdmF0ZSBjYWNoZURvbSgpOiB2b2lkIHtcbiAgICB0aGlzLmVsVG9wSHVkID0gdGhpcy5xKCd0b3AtaHVkJyk7XG4gICAgdGhpcy5lbEJvdHRvbUh1ZCA9IHRoaXMucSgnYm90dG9tLWh1ZCcpO1xuICAgIHRoaXMuZWxDcmlzaXNCYW5uZXIgPSB0aGlzLnEoJ2NyaXNpcy1iYW5uZXInKTtcbiAgICB0aGlzLmVsVGl0bGVPdmVybGF5ID0gdGhpcy5xKCd0aXRsZS1vdmVybGF5Jyk7XG4gICAgdGhpcy5lbEJ0blN0YXJ0ID0gdGhpcy5xKCdidG4tc3RhcnQtZ2FtZScpO1xuICAgIHRoaXMuZWxCdG5Db250aW51ZSA9IHRoaXMucSgnYnRuLWNvbnRpbnVlLWdhbWUnKTtcblxuICAgIHRoaXMuZWxTZWFzb24gPSB0aGlzLnEoJ2h1ZC1zZWFzb24nKTtcbiAgICB0aGlzLmVsU3RhYmlsaXR5QmFyID0gdGhpcy5xKCdodWQtc3RhYmlsaXR5LWJhcicpO1xuICAgIHRoaXMuZWxTdGFiaWxpdHlWYWwgPSB0aGlzLnEoJ2h1ZC1zdGFiaWxpdHktdmFsJyk7XG4gICAgdGhpcy5lbFJpY2UgPSB0aGlzLnEoJ3Jlcy1yaWNlJyk7XG4gICAgdGhpcy5lbENsb3ZlcyA9IHRoaXMucSgncmVzLWNsb3ZlcycpO1xuICAgIHRoaXMuZWxOdXRtZWcgPSB0aGlzLnEoJ3Jlcy1udXRtZWcnKTtcbiAgICB0aGlzLmVsR29sZCA9IHRoaXMucSgncmVzLWdvbGQnKTtcbiAgICB0aGlzLmVsRGlwbG9tYXRzID0gdGhpcy5xKCdyZXMtZGlwbG9tYXRzJyk7XG4gICAgdGhpcy5lbE9iamVjdGl2ZSA9IHRoaXMucSgnb2JqZWN0aXZlLXRleHQnKTtcbiAgICB0aGlzLmVsQnRuTmV4dFNlYXNvbiA9IHRoaXMucSgnYnRuLW5leHQtc2Vhc29uJyk7XG4gICAgdGhpcy5lbEJ0bk11dGUgPSB0aGlzLnEoJ2J0bi1tdXRlJyk7XG5cbiAgICB0aGlzLmVsVHJlYXR5UGFuZWwgPSB0aGlzLnEoJ3RyZWF0eS1wYW5lbCcpO1xuICAgIHRoaXMuZWxUcmVhdHlQb3J0TmFtZSA9IHRoaXMucSgndHJlYXR5LXBvcnQtbmFtZScpO1xuICAgIHRoaXMuZWxUcmVhdHlQb3J0U3ViID0gdGhpcy5xKCd0cmVhdHktcG9ydC1zdWInKTtcbiAgICB0aGlzLmVsVHJlYXR5Qm9keSA9IHRoaXMucSgndHJlYXR5LWJvZHknKTtcbiAgICB0aGlzLmVsVHJlYXR5Rm9vdGVyID0gdGhpcy5xKCd0cmVhdHktZm9vdGVyJyk7XG5cbiAgICB0aGlzLmVsV2l6YXJkTW9kYWwgPSB0aGlzLnEoJ3dpemFyZC1tb2RhbCcpO1xuICAgIHRoaXMuZWxXaXphcmRUaXRsZSA9IHRoaXMucSgnd2l6YXJkLXRpdGxlJyk7XG4gICAgdGhpcy5lbFdpemFyZFN0ZXBMYWJlbCA9IHRoaXMucSgnd2l6YXJkLXN0ZXAtbGFiZWwnKTtcbiAgICB0aGlzLmVsV2l6YXJkQ29udGVudCA9IHRoaXMucSgnd2l6YXJkLWNvbnRlbnQnKTtcbiAgICB0aGlzLmVsV2l6YXJkRm9vdGVyID0gdGhpcy5xKCd3aXphcmQtZm9vdGVyJyk7XG5cbiAgICB0aGlzLmVsTGVkZ2VyTW9kYWwgPSB0aGlzLnEoJ2xlZGdlci1tb2RhbCcpO1xuICAgIHRoaXMuZWxMZWRnZXJCb2R5ID0gdGhpcy5xKCdsZWRnZXItYm9keScpO1xuXG4gICAgdGhpcy5lbEdsb3NzYXJ5TW9kYWwgPSB0aGlzLnEoJ2dsb3NzYXJ5LW1vZGFsJyk7XG4gICAgdGhpcy5lbEdsb3NzYXJ5Qm9keSA9IHRoaXMucSgnZ2xvc3NhcnktYm9keScpO1xuXG4gICAgdGhpcy5lbEVuZE1vZGFsID0gdGhpcy5xKCdlbmQtbW9kYWwnKTtcbiAgICB0aGlzLmVsRW5kVGl0bGUgPSB0aGlzLnEoJ2VuZC10aXRsZScpO1xuICAgIHRoaXMuZWxFbmRTdWJ0aXRsZSA9IHRoaXMucSgnZW5kLXN1YnRpdGxlJyk7XG4gICAgdGhpcy5lbEVuZEJvZHkgPSB0aGlzLnEoJ2VuZC1ib2R5Jyk7XG5cbiAgICB0aGlzLmVsVG9hc3QgPSB0aGlzLnEoJ3RvYXN0LWJveCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuZWxCdG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheSgnZ29uZycpO1xuICAgICAgdGhpcy5lbmdpbmUuc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVsQnRuQ29udGludWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ3Njcm9sbCcpO1xuICAgICAgdGhpcy5lbmdpbmUuY29udGludWVTYXZlZEdhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxCdG5OZXh0U2Vhc29uLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5KCdnb25nJyk7XG4gICAgICB0aGlzLmVuZ2luZS5zZWxlY3RQb3J0KG51bGwpO1xuICAgICAgdGhpcy5lbmdpbmUuYWR2YW5jZVNlYXNvbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5xKCdidG4tbGVkZ2VyJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ3Njcm9sbCcpO1xuICAgICAgdGhpcy5yZW5kZXJMZWRnZXIoKTtcbiAgICAgIHRoaXMuZWxMZWRnZXJNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc3luY01vZGFsQ2xhc3MoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucSgnYnRuLWNsb3NlLWxlZGdlcicpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZUxlZGdlcigpKTtcbiAgICB0aGlzLnEoJ2J0bi1sZWRnZXItZG9uZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZUxlZGdlcigpKTtcblxuICAgIHRoaXMucSgnYnRuLWdsb3NzYXJ5JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ3Njcm9sbCcpO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucSgnYnRuLWNsb3NlLWdsb3NzYXJ5JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNsb3NlR2xvc3NhcnkoKSk7XG4gICAgdGhpcy5xKCdidG4tZ2xvc3NhcnktZG9uZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZUdsb3NzYXJ5KCkpO1xuXG4gICAgdGhpcy5lbEJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuc291bmRNZ3IudG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5lbEJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgIH0pO1xuXG4gICAgdGhpcy5xKCdidG4tY2xvc2UtdHJlYXR5JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmVuZ2luZS5zZWxlY3RQb3J0KG51bGwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5xKCdidG4td2l6YXJkLWNsb3NlJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNsb3NlV2l6YXJkKCkpO1xuXG4gICAgdGhpcy5lbENyaXNpc0Jhbm5lci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheSgnc2Nyb2xsJyk7XG4gICAgICBjb25zdCBmZXN0aXZhbFBvcnQgPSBPYmplY3QudmFsdWVzKHRoaXMuZW5naW5lLnN0YXRlLnBvcnRzKS5maW5kKChwKSA9PiBwLmZlc3RpdmFsRGVtYW5kKTtcbiAgICAgIGlmIChmZXN0aXZhbFBvcnQpIHtcbiAgICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0UG9ydChmZXN0aXZhbFBvcnQuaWQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5xKCdidG4tcGxheS1hZ2FpbicpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5KCdnb25nJyk7XG4gICAgICB0aGlzLmVsRW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnN5bmNNb2RhbENsYXNzKCk7XG4gICAgICB0aGlzLmVuZ2luZS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcblxuICAgIC8vIEVuZ2luZSBsaXN0ZW5lcnNcbiAgICB0aGlzLmVuZ2luZS5vbignc3RvcmFnZS1yZWFkeScsICh7IGhhc1NhdmVkUnVuIH06IHsgaGFzU2F2ZWRSdW46IGJvb2xlYW4gfSkgPT4ge1xuICAgICAgdGhpcy5lbEJ0bkNvbnRpbnVlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFoYXNTYXZlZFJ1bik7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVuZ2luZS5vbignc3RhdGUtY2hhbmdlZCcsICgpID0+IHRoaXMuc3luY0FsbCgpKTtcblxuICAgIHRoaXMuZW5naW5lLm9uKCdwb3J0LXNlbGVjdGVkJywgKHBvcnRJZDogc3RyaW5nIHwgbnVsbCkgPT4ge1xuICAgICAgaWYgKHBvcnRJZCkge1xuICAgICAgICBjb25zdCBwb3J0ID0gdGhpcy5lbmdpbmUuc3RhdGUucG9ydHNbcG9ydElkXTtcbiAgICAgICAgaWYgKHBvcnQpIHtcbiAgICAgICAgICB0aGlzLmRyYWZ0UG9ydElkID0gcG9ydC5pZDtcbiAgICAgICAgICB0aGlzLmRyYWZ0VHJpYnV0ZSA9IHBvcnQudHJpYnV0ZVJhdGU7XG4gICAgICAgICAgdGhpcy5kcmFmdFJpY2UgPSBwb3J0LnJpY2VTaGlwbWVudDtcbiAgICAgICAgICB0aGlzLmRyYWZ0VGFyaWZmID0gcG9ydC50YXJpZmZMZXZlbDtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5kcmFmdFBvcnRJZCA9IG51bGw7XG4gICAgICB9XG4gICAgICB0aGlzLnJlbmRlclRyZWF0eVBhbmVsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVuZ2luZS5vbignc2hvdy10dXRvcmlhbCcsICgpID0+IHtcbiAgICAgIHRoaXMudHV0b3JpYWxJbmRleCA9IDA7XG4gICAgICB0aGlzLndpemFyZE1vZGUgPSAndHV0b3JpYWwnO1xuICAgICAgdGhpcy5yZW5kZXJUdXRvcmlhbFN0ZXAoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZW5naW5lLm9uKCdzaG93LWV4cGxhbmF0aW9uJywgKGRpYWxvZzogRXhwbGFuYXRpb25EaWFsb2cpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheSgnZ29uZycpO1xuICAgICAgdGhpcy53aXphcmRNb2RlID0gJ2V4cGxhbmF0aW9uJztcbiAgICAgIHRoaXMucmVuZGVyRXhwbGFuYXRpb24oZGlhbG9nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZW5naW5lLm9uKCdzZWFzb24tYWR2YW5jZWQnLCAoeyBzZWFzb24gfTogeyBzZWFzb246IG51bWJlciB9KSA9PiB7XG4gICAgICB0aGlzLnNob3dUb2FzdChgRW50ZXJlZCBTZWFzb24gJHtzZWFzb259OiAke1NFQVNPTl9MQUJFTFNbc2Vhc29uIC0gMV0gPz8gJyd9YCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVuZ2luZS5vbignZ2FtZS1vdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5KCdnb25nJyk7XG4gICAgICB0aGlzLnJlbmRlckVuZE1vZGFsKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNNb2RhbENsYXNzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFueU1vZGFsT3BlbiA9XG4gICAgICAhdGhpcy5lbFdpemFyZE1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykgfHxcbiAgICAgICF0aGlzLmVsTGVkZ2VyTW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSB8fFxuICAgICAgIXRoaXMuZWxHbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykgfHxcbiAgICAgICF0aGlzLmVsRW5kTW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKTtcbiAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC50b2dnbGUoJ21vZGFsLW9wZW4nLCBhbnlNb2RhbE9wZW4pO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLmVuZ2luZS5zdGF0ZTtcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlzVGl0bGUgPSBzLnNjcmVlbiA9PT0gJ3RpdGxlJztcblxuICAgIHRoaXMuZWxUaXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMuZWxUb3BIdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5lbEJvdHRvbUh1ZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcbiAgICB0aGlzLmVsQnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuc291bmRNZ3IuaXNNdXRlZCgpID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG5cbiAgICBpZiAoIWlzUGxheWluZykge1xuICAgICAgdGhpcy5lbFRyZWF0eVBhbmVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5lbENyaXNpc0Jhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZWxXaXphcmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc3luY01vZGFsQ2xhc3MoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnN5bmNNb2RhbENsYXNzKCk7XG5cbiAgICAvLyBUb3AgSFVEIHZhbHVlc1xuICAgIGNvbnN0IHNlYXNvbkxhYmVsID0gU0VBU09OX0xBQkVMU1tzLnNlYXNvbiAtIDFdID8/IGBTZWFzb24gJHtzLnNlYXNvbn1gO1xuICAgIHRoaXMuZWxTZWFzb24udGV4dENvbnRlbnQgPSBgUyR7cy5zZWFzb259LyR7cy5tYXhTZWFzb25zfSBcdTAwQjcgJHtzZWFzb25MYWJlbH1gO1xuICAgIHRoaXMuZWxTdGFiaWxpdHlWYWwudGV4dENvbnRlbnQgPSBgJHtzLnN0YWJpbGl0eX0lYDtcbiAgICB0aGlzLmVsU3RhYmlsaXR5QmFyLnN0eWxlLndpZHRoID0gYCR7TWF0aC5tYXgoNCwgTWF0aC5taW4oMTAwLCBzLnN0YWJpbGl0eSkpfSVgO1xuICAgIHRoaXMuZWxTdGFiaWxpdHlCYXIuc3R5bGUuYmFja2dyb3VuZCA9XG4gICAgICBzLnN0YWJpbGl0eSA+PSA2MFxuICAgICAgICA/ICdsaW5lYXItZ3JhZGllbnQoOTBkZWcsICNkOWE0NDEgMCUsICM1OGI4NzggMTAwJSknXG4gICAgICAgIDogcy5zdGFiaWxpdHkgPj0gMzhcbiAgICAgICAgICA/ICdsaW5lYXItZ3JhZGllbnQoOTBkZWcsICNjNzdiMWUgMCUsICNmMmNhNmIgMTAwJSknXG4gICAgICAgICAgOiAnbGluZWFyLWdyYWRpZW50KDkwZGVnLCAjOGYxZDE4IDAlLCAjZTA1YTRmIDEwMCUpJztcblxuICAgIHRoaXMuZWxSaWNlLnRleHRDb250ZW50ID0gU3RyaW5nKHMucmljZSk7XG4gICAgdGhpcy5lbENsb3Zlcy50ZXh0Q29udGVudCA9IFN0cmluZyhzLmNsb3Zlcyk7XG4gICAgdGhpcy5lbE51dG1lZy50ZXh0Q29udGVudCA9IFN0cmluZyhzLm51dG1lZyk7XG4gICAgdGhpcy5lbEdvbGQudGV4dENvbnRlbnQgPSBTdHJpbmcocy5nb2xkKTtcbiAgICB0aGlzLmVsRGlwbG9tYXRzLnRleHRDb250ZW50ID0gYCR7cy5kaXBsb21hdHN9LyR7cy5tYXhEaXBsb21hdHN9YDtcblxuICAgIC8vIENyaXNpcyBCYW5uZXJcbiAgICBjb25zdCBmZXN0aXZhbFBvcnRzID0gT2JqZWN0LnZhbHVlcyhzLnBvcnRzKS5maWx0ZXIoKHApID0+IHAuZmVzdGl2YWxEZW1hbmQpO1xuICAgIGlmIChzLmNyaXNpc0FjdGl2ZSAmJiBmZXN0aXZhbFBvcnRzLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuZWxDcmlzaXNCYW5uZXIudGV4dENvbnRlbnQgPSBgRkVTVElWQUwgQ1JJU0lTOiAke2Zlc3RpdmFsUG9ydHMubWFwKChwKSA9PiBwLm5hbWUpLmpvaW4oJyAmICcpfSBkZW1hbmQgUm95YWwgU3BpY2UgR2lmdHMhIFRhcCBoZXJlIHRvIHJlc3BvbmQuYDtcbiAgICAgIHRoaXMuZWxDcmlzaXNCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxDcmlzaXNCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gT2JqZWN0aXZlIFN0cmlwXG4gICAgdGhpcy5lbE9iamVjdGl2ZS5pbm5lckhUTUwgPSB0aGlzLmVuZ2luZS5nZXRDdXJyZW50T2JqZWN0aXZlVGV4dCgpO1xuICAgIHRoaXMuZWxCdG5OZXh0U2Vhc29uLnRleHRDb250ZW50ID1cbiAgICAgIHMuc2Vhc29uID49IHMubWF4U2Vhc29ucyA/ICdDb21wbGV0ZSBNYW5kYXRlIFx1MjE5MicgOiBgQWR2YW5jZSB0byBTZWFzb24gJHtzLnNlYXNvbiArIDF9IFx1MjE5MmA7XG5cbiAgICAvLyBLZWVwIHRyZWF0eSBwYW5lbCBmcmVzaCBpZiBvcGVuXG4gICAgdGhpcy5yZW5kZXJUcmVhdHlQYW5lbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUcmVhdHlQYW5lbCgpOiB2b2lkIHtcbiAgICBjb25zdCBwb3J0SWQgPSB0aGlzLmVuZ2luZS5zdGF0ZS5zZWxlY3RlZFBvcnRJZDtcbiAgICBpZiAoIXBvcnRJZCB8fCB0aGlzLmVuZ2luZS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5lbFRyZWF0eVBhbmVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHBvcnQgPSB0aGlzLmVuZ2luZS5zdGF0ZS5wb3J0c1twb3J0SWRdO1xuICAgIGlmICghcG9ydCkge1xuICAgICAgdGhpcy5lbFRyZWF0eVBhbmVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZWxUcmVhdHlQYW5lbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsVHJlYXR5UG9ydE5hbWUudGV4dENvbnRlbnQgPSBwb3J0Lm5hbWU7XG4gICAgdGhpcy5lbFRyZWF0eVBvcnRTdWIudGV4dENvbnRlbnQgPSBgJHtwb3J0LnJ1bGVyVGl0bGV9IFx1MDBCNyAke3BvcnQucmVnaW9ufWA7XG5cbiAgICBpZiAocG9ydC5pc0NhcGl0YWwpIHtcbiAgICAgIGNvbnN0IGNvbW1pdHRlZFJpY2UgPSB0aGlzLmVuZ2luZS5nZXRUb3RhbENvbW1pdHRlZFJpY2UoKTtcbiAgICAgIHRoaXMuZWxUcmVhdHlCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tYm94XCI+XG4gICAgICAgICAgPHAgc3R5bGU9XCJtYXJnaW46MCAwIDhweDtmb250LXNpemU6MTRweDtsaW5lLWhlaWdodDoxLjQ1O1wiPiR7cG9ydC5kZXNjcmlwdGlvbn08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInByZXZpZXctc3RyaXBcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+SmF2YSBTZWFzb25hbCBIYXJ2ZXN0Ojwvc3Ryb25nPiArNjggUmljZSBwZXIgc2Vhc29uLjxicj5cbiAgICAgICAgICAgIDxzdHJvbmc+Q3VycmVudGx5IENvbW1pdHRlZCBTaGlwbWVudHM6PC9zdHJvbmc+ICR7Y29tbWl0dGVkUmljZX0gUmljZSBhY3Jvc3Mgb3V0ZXIgaXNsYW5kcy48YnI+XG4gICAgICAgICAgICA8c3Ryb25nPlJveWFsIERpcGxvbWF0cyBSZWFkeTo8L3N0cm9uZz4gJHt0aGlzLmVuZ2luZS5zdGF0ZS5kaXBsb21hdHN9IC8gJHt0aGlzLmVuZ2luZS5zdGF0ZS5tYXhEaXBsb21hdHN9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1ib3hcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPk1haGFwYXRpaCBTdHJhdGVneSBUaXA8L2Rpdj5cbiAgICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbjowO2ZvbnQtc2l6ZToxMy41cHg7bGluZS1oZWlnaHQ6MS40O1wiPlxuICAgICAgICAgICAgVGFwIG91dGVyLWlzbGFuZCBwb3J0cyAoPHN0cm9uZz5NYWx1a3U8L3N0cm9uZz4sIDxzdHJvbmc+QmFuZGE8L3N0cm9uZz4sIDxzdHJvbmc+TWFrYXNzYXI8L3N0cm9uZz4sIDxzdHJvbmc+UGFsZW1iYW5nPC9zdHJvbmc+LCA8c3Ryb25nPlBhc2FpPC9zdHJvbmc+KSB0byBzaWduIHNwaWNlIGV4Y2hhbmdlIHBhY3RzLCByYWlzZSB0YXJpZmZzIG9uIHJpdmFsIGZsZWV0cywgYW5kIGRpc3BhdGNoIFJveWFsIERpcGxvbWF0cy5cbiAgICAgICAgICA8L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuZWxUcmVhdHlGb290ZXIuaW5uZXJIVE1MID0gYDxidXR0b24gY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCIgaWQ9XCJidG4tY2FwaXRhbC1jbG9zZVwiIHR5cGU9XCJidXR0b25cIj5SZXR1cm4gdG8gQ2hhcnQ8L2J1dHRvbj5gO1xuICAgICAgdGhpcy5lbFRyZWF0eUZvb3Rlci5xdWVyeVNlbGVjdG9yKCcjYnRuLWNhcGl0YWwtY2xvc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmRNZ3IucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0UG9ydChudWxsKTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChwb3J0LnJlYmVsbGVkKSB7XG4gICAgICB0aGlzLmVsVHJlYXR5Qm9keS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWJveFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYWxlcnQtcGlsbCByaXZhbFwiPlBvcnQgUmViZWxsZWQ8L3NwYW4+XG4gICAgICAgICAgPHAgc3R5bGU9XCJtYXJnaW46NnB4IDAgMDtmb250LXNpemU6MTRweDtsaW5lLWhlaWdodDoxLjQ1O1wiPlxuICAgICAgICAgICAgJHtwb3J0Lm5hbWV9IGhhcyBicm9rZW4gYXdheSBmcm9tIHRoZSBNYWphcGFoaXQgTWFuZGFsYSBkdWUgdG8gbG93IGxveWFsdHkuIEZvY3VzIHlvdXIgdHJlYXRpZXMgYW5kIFJveWFsIERpcGxvbWF0cyBvbiBrZWVwaW5nIHRoZSByZW1haW5pbmcgcG9ydHMgdW5pdGVkIVxuICAgICAgICAgIDwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5lbFRyZWF0eUZvb3Rlci5pbm5lckhUTUwgPSBgPGJ1dHRvbiBjbGFzcz1cImJ0bi1zZWNvbmRhcnlcIiBpZD1cImJ0bi1yZWJlbC1jbG9zZVwiIHR5cGU9XCJidXR0b25cIj5DbG9zZSBTY3JvbGw8L2J1dHRvbj5gO1xuICAgICAgdGhpcy5lbFRyZWF0eUZvb3Rlci5xdWVyeVNlbGVjdG9yKCcjYnRuLXJlYmVsLWNsb3NlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuZW5naW5lLnNlbGVjdFBvcnQobnVsbCk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBCdWlsZCBkcmFmdCBwb3J0IHByZXZpZXdcbiAgICBjb25zdCBwcmV2aWV3UG9ydDogUG9ydFN0YXRlID0ge1xuICAgICAgLi4ucG9ydCxcbiAgICAgIHRyaWJ1dGVSYXRlOiB0aGlzLmRyYWZ0VHJpYnV0ZSxcbiAgICAgIHJpY2VTaGlwbWVudDogdGhpcy5kcmFmdFJpY2UsXG4gICAgICB0YXJpZmZMZXZlbDogdGhpcy5kcmFmdFRhcmlmZixcbiAgICB9O1xuICAgIGNvbnN0IHByb2ogPSB0aGlzLmVuZ2luZS5wcm9qZWN0UG9ydChwcmV2aWV3UG9ydCk7XG5cbiAgICAvLyBTdGF0dXMgcGlsbHNcbiAgICBsZXQgc3RhdHVzUGlsbHMgPSAnJztcbiAgICBpZiAocG9ydC5mZXN0aXZhbERlbWFuZCkge1xuICAgICAgc3RhdHVzUGlsbHMgKz0gYDxzcGFuIGNsYXNzPVwiYWxlcnQtcGlsbCBmZXN0aXZhbFwiPkZlc3RpdmFsIENyaXNpczogRGVtYW5kcyAke3BvcnQuZmVzdGl2YWxTcGljZUNvc3R9ICR7cG9ydC5mZXN0aXZhbFNwaWNlVHlwZSA9PT0gJ2Nsb3ZlcycgPyAnQ2xvdmVzJyA6ICdOdXRtZWcnfTwvc3Bhbj5gO1xuICAgIH1cbiAgICBpZiAocG9ydC5oYXNSaXZhbFBvc3QpIHtcbiAgICAgIHN0YXR1c1BpbGxzICs9IGA8c3BhbiBjbGFzcz1cImFsZXJ0LXBpbGwgcml2YWxcIj5SaXZhbCBGbGVldCBQb3N0IEFjdGl2ZTwvc3Bhbj5gO1xuICAgIH1cbiAgICBpZiAocG9ydC5jb21wcm9taXNlQWN0aXZlKSB7XG4gICAgICBzdGF0dXNQaWxscyArPSBgPHNwYW4gY2xhc3M9XCJhbGVydC1waWxsIGNvbXByb21pc2VcIj5Db21wcm9taXNlIFJhdGUgQWN0aXZlPC9zcGFuPmA7XG4gICAgfVxuXG4gICAgY29uc3QgbG95YWx0eUNvbG9yID0gcG9ydC5sb3lhbHR5ID49IDYwID8gJyMyZjdkNGYnIDogcG9ydC5sb3lhbHR5ID49IDM1ID8gJyNjNzdiMWUnIDogJyNiNjMyMmInO1xuICAgIGNvbnN0IGF1dG9ub215Q29sb3IgPSBwb3J0LmF1dG9ub215ID49IDYwID8gJyMyNTYwOGEnIDogJyM4YTVkMjYnO1xuXG4gICAgY29uc3Qgc3BpY2VPdXRMYWJlbCA9XG4gICAgICBwcm9qLmNsb3Zlc0RlbHRhID4gMCAmJiBwcm9qLm51dG1lZ0RlbHRhID4gMFxuICAgICAgICA/IGArJHtwcm9qLmNsb3Zlc0RlbHRhfSBDbG92ZXMsICske3Byb2oubnV0bWVnRGVsdGF9IE51dG1lZ2BcbiAgICAgICAgOiBwcm9qLmNsb3Zlc0RlbHRhID4gMFxuICAgICAgICAgID8gYCske3Byb2ouY2xvdmVzRGVsdGF9IENsb3Zlc2BcbiAgICAgICAgICA6IHByb2oubnV0bWVnRGVsdGEgPiAwXG4gICAgICAgICAgICA/IGArJHtwcm9qLm51dG1lZ0RlbHRhfSBOdXRtZWdgXG4gICAgICAgICAgICA6ICdHb2xkICYgTWFyaXRpbWUgVHJhZGUnO1xuXG4gICAgY29uc3QgbG95YWx0eVNpZ24gPSBwcm9qLmxveWFsdHlEZWx0YSA+PSAwID8gJysnIDogJyc7XG4gICAgY29uc3QgYXV0b25vbXlTaWduID0gcHJvai5hdXRvbm9teURlbHRhID49IDAgPyAnKycgOiAnJztcblxuICAgIHRoaXMuZWxUcmVhdHlCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXY+JHtzdGF0dXNQaWxsc308L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWdyaWRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWNhcmQtbGFiZWxcIj48c3Bhbj5Qb3J0IExveWFsdHk8L3NwYW4+PHNwYW4gY2xhc3M9XCJzdGF0LWNhcmQtdmFsXCI+JHtwb3J0LmxveWFsdHl9JTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItdHJhY2tcIj48ZGl2IGNsYXNzPVwibWV0ZXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHtwb3J0LmxveWFsdHl9JTtiYWNrZ3JvdW5kOiR7bG95YWx0eUNvbG9yfTtcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jYXJkLWxhYmVsXCI+PHNwYW4gY2xhc3M9XCJ2b2NhYi1saW5rXCIgZGF0YS12b2NhYj1cImF1dG9ub215XCI+QXV0b25vbXkgPzwvc3Bhbj48c3BhbiBjbGFzcz1cInN0YXQtY2FyZC12YWxcIj4ke3BvcnQuYXV0b25vbXl9JTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItdHJhY2tcIj48ZGl2IGNsYXNzPVwibWV0ZXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHtwb3J0LmF1dG9ub215fSU7YmFja2dyb3VuZDoke2F1dG9ub215Q29sb3J9O1wiPjwvZGl2PjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1ib3hcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj5cbiAgICAgICAgICA8c3Bhbj4xLiA8c3BhbiBjbGFzcz1cInZvY2FiLWxpbmtcIiBkYXRhLXZvY2FiPVwidHJpYnV0ZVwiPlRyaWJ1dGU8L3NwYW4+IE9ibGlnYXRpb248L3NwYW4+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTJweDtmb250LXdlaWdodDo0MDA7Y29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj5TcGVjaWFsdHk6ICR7cG9ydC5zcGVjaWFsdHkudG9VcHBlckNhc2UoKX08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwib3B0aW9uLXJvd1wiIGlkPVwib3B0LXRyaWJ1dGVcIj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cIm9wdC1idG4gJHt0aGlzLmRyYWZ0VHJpYnV0ZSA9PT0gJ2xpZ2h0JyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS12YWw9XCJsaWdodFwiPkxpZ2h0PHNwYW4gY2xhc3M9XCJzdWJcIj4rTG95YWx0eTwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cIm9wdC1idG4gJHt0aGlzLmRyYWZ0VHJpYnV0ZSA9PT0gJ2JhbGFuY2VkJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS12YWw9XCJiYWxhbmNlZFwiPkJhbGFuY2VkPHNwYW4gY2xhc3M9XCJzdWJcIj5TdGVhZHk8L3NwYW4+PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJvcHQtYnRuICR7dGhpcy5kcmFmdFRyaWJ1dGUgPT09ICdoZWF2eScgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtdmFsPVwiaGVhdnlcIj5IZWF2eTxzcGFuIGNsYXNzPVwic3ViXCI+K1NwaWNlLCAtVHJ1c3Q8L3NwYW4+PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWJveFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPlxuICAgICAgICAgIDxzcGFuPjIuIEphdmFuZXNlIFJpY2UgU2hpcG1lbnQ8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTJweDtmb250LXdlaWdodDo0MDA7Y29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj5GZWVkcyBpc2xhbmQgZmFybWVyczwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJvcHRpb24tcm93IGZvdXItY29sXCIgaWQ9XCJvcHQtcmljZVwiPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwib3B0LWJ0biAke3RoaXMuZHJhZnRSaWNlID09PSAwID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXZhbD1cIjBcIj4wPHNwYW4gY2xhc3M9XCJzdWJcIj5Ob25lPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwib3B0LWJ0biAke3RoaXMuZHJhZnRSaWNlID09PSAxMCA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS12YWw9XCIxMFwiPjEwPHNwYW4gY2xhc3M9XCJzdWJcIj5GYWlyPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwib3B0LWJ0biAke3RoaXMuZHJhZnRSaWNlID09PSAyMCA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS12YWw9XCIyMFwiPjIwPHNwYW4gY2xhc3M9XCJzdWJcIj5HZW5lcm91czwvc3Bhbj48L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cIm9wdC1idG4gJHt0aGlzLmRyYWZ0UmljZSA9PT0gMzAgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtdmFsPVwiMzBcIj4zMDxzcGFuIGNsYXNzPVwic3ViXCI+QWJ1bmRhbnQ8L3NwYW4+PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWJveFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPlxuICAgICAgICAgIDxzcGFuPjMuIDxzcGFuIGNsYXNzPVwidm9jYWItbGlua1wiIGRhdGEtdm9jYWI9XCJ0YXJpZmZcIj5Qb3J0IEZlZTwvc3Bhbj4gJmFtcDsgPHNwYW4gY2xhc3M9XCJ2b2NhYi1saW5rXCIgZGF0YS12b2NhYj1cImVtYmFyZ29cIj5FbWJhcmdvPC9zcGFuPjwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJvcHRpb24tcm93XCIgaWQ9XCJvcHQtdGFyaWZmXCI+XG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJvcHQtYnRuICR7dGhpcy5kcmFmdFRhcmlmZiA9PT0gJ3N0YW5kYXJkJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS12YWw9XCJzdGFuZGFyZFwiPlN0YW5kYXJkPHNwYW4gY2xhc3M9XCJzdWJcIj41JSBGZWU8L3NwYW4+PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJvcHQtYnRuICR7dGhpcy5kcmFmdFRhcmlmZiA9PT0gJ3Byb3RlY3RpdmUnID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXZhbD1cInByb3RlY3RpdmVcIj5Qcm90ZWN0aXZlPHNwYW4gY2xhc3M9XCJzdWJcIj4yMCUgRmVlPC9zcGFuPjwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwib3B0LWJ0biBkYW5nZXIgJHt0aGlzLmRyYWZ0VGFyaWZmID09PSAnZW1iYXJnbycgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtdmFsPVwiZW1iYXJnb1wiPkVtYmFyZ288c3BhbiBjbGFzcz1cInN1YlwiPjUwJSBGZWU8L3NwYW4+PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJwcmV2aWV3LXN0cmlwXCI+XG4gICAgICAgIDxzdHJvbmc+UHJvamVjdGVkIE5leHQgU2Vhc29uOjwvc3Ryb25nPiAke3NwaWNlT3V0TGFiZWx9LCArJHtwcm9qLmdvbGREZWx0YX0gR29sZCwgLSR7cHJvai5yaWNlQ29zdH0gUmljZTxicj5cbiAgICAgICAgPHN0cm9uZz5Nb29kOjwvc3Ryb25nPiBMb3lhbHR5ICR7bG95YWx0eVNpZ259JHtwcm9qLmxveWFsdHlEZWx0YX0sIEF1dG9ub215ICR7YXV0b25vbXlTaWdufSR7cHJvai5hdXRvbm9teURlbHRhfVxuICAgICAgICAke3Byb2oud2lsbEV4cGVsUml2YWwgPyAnPGJyPjxzdHJvbmcgc3R5bGU9XCJjb2xvcjojMWY2NjNjO1wiPiZjaGVjazsgSGVhdnkgUG9ydCBGZWVzIHdpbGwgcHJpY2UgdGhlIFJpdmFsIEZsZWV0IG91dCE8L3N0cm9uZz4nIDogJyd9XG4gICAgICAgICR7cHJvai5oYXNFbWJhcmdvUHVzaGJhY2sgPyAnPGJyPjxzdHJvbmcgc3R5bGU9XCJjb2xvcjojOWUyNDFlO1wiPiZleGNsOyBFbWJhcmdvIGNhdXNlcyBtZXJjaGFudCBwdXNoYmFjayBcdTIwMTQgc2VuZCBhIFJveWFsIERpcGxvbWF0ITwvc3Ryb25nPicgOiAnJ31cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1ib3ggYWN0aW9uLWNhcmRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj40LiBEaXBsb21hdGljIEVudm95IEFjdGlvbnM8L2Rpdj5cbiAgICAgICAgJHtcbiAgICAgICAgICBwb3J0LmZlc3RpdmFsRGVtYW5kXG4gICAgICAgICAgICA/IGA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImFjdGlvbi1idG4tZnVsbCBmZXN0aXZhbC1idG5cIiBpZD1cImJ0bi1wYXktZmVzdGl2YWxcIiAke3RoaXMuZW5naW5lLnN0YXRlW3BvcnQuZmVzdGl2YWxTcGljZVR5cGVdIDwgcG9ydC5mZXN0aXZhbFNwaWNlQ29zdCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgICAgPHNwYW4+UGF5IEZlc3RpdmFsIExlYWRlcnMgKCR7cG9ydC5mZXN0aXZhbFNwaWNlQ29zdH0gJHtwb3J0LmZlc3RpdmFsU3BpY2VUeXBlID09PSAnY2xvdmVzJyA/ICdDbG92ZXMnIDogJ051dG1lZyd9KTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3Bhbj4rMTggTG95YWx0eTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9idXR0b24+YFxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICB9XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYWN0aW9uLWJ0bi1mdWxsXCIgaWQ9XCJidG4tc2VuZC1kaXBsb21hdFwiICR7cG9ydC5jb21wcm9taXNlQWN0aXZlIHx8IHRoaXMuZW5naW5lLnN0YXRlLmRpcGxvbWF0cyA8PSAwID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICA8c3Bhbj4ke3BvcnQuY29tcHJvbWlzZUFjdGl2ZSA/ICdDb21wcm9taXNlIFJhdGUgQWN0aXZlJyA6ICdTZW5kIFJveWFsIERpcGxvbWF0IChDb21wcm9taXNlIFJhdGUpJ308L3NwYW4+XG4gICAgICAgICAgPHNwYW4+JHtwb3J0LmNvbXByb21pc2VBY3RpdmUgPyAnRG9uZScgOiAnMSBEaXBsb21hdCd9PC9zcGFuPlxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmVsVHJlYXR5Rm9vdGVyLmlubmVySFRNTCA9IGBcbiAgICAgIDxidXR0b24gY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCIgaWQ9XCJidG4tY2FuY2VsLXRyZWF0eVwiIHR5cGU9XCJidXR0b25cIj5DbG9zZTwvYnV0dG9uPlxuICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tc2VhbC10cmVhdHlcIiB0eXBlPVwiYnV0dG9uXCI+U3RhbXAgVHJlYXR5IFNlYWw8L2J1dHRvbj5cbiAgICBgO1xuXG4gICAgLy8gQmluZCBpbnRlcmFjdGl2ZSBjb250cm9scyBpbnNpZGUgdHJlYXR5IHNjcm9sbFxuICAgIHRoaXMuZWxUcmVhdHlCb2R5LnF1ZXJ5U2VsZWN0b3JBbGwoJyNvcHQtdHJpYnV0ZSAub3B0LWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuZHJhZnRUcmlidXRlID0gKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC52YWwgYXMgVHJpYnV0ZUxldmVsO1xuICAgICAgICB0aGlzLnJlbmRlclRyZWF0eVBhbmVsKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxUcmVhdHlCb2R5LnF1ZXJ5U2VsZWN0b3JBbGwoJyNvcHQtcmljZSAub3B0LWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuZHJhZnRSaWNlID0gTnVtYmVyKChidG4gYXMgSFRNTEVsZW1lbnQpLmRhdGFzZXQudmFsIHx8IDEwKTtcbiAgICAgICAgdGhpcy5yZW5kZXJUcmVhdHlQYW5lbCgpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVsVHJlYXR5Qm9keS5xdWVyeVNlbGVjdG9yQWxsKCcjb3B0LXRhcmlmZiAub3B0LWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuZHJhZnRUYXJpZmYgPSAoYnRuIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0LnZhbCBhcyBUYXJpZmZMZXZlbDtcbiAgICAgICAgdGhpcy5yZW5kZXJUcmVhdHlQYW5lbCgpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVsVHJlYXR5Qm9keS5xdWVyeVNlbGVjdG9yQWxsKCcudm9jYWItbGluaycpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZE1nci5wbGF5KCdzY3JvbGwnKTtcbiAgICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoKGVsIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0LnZvY2FiKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbFRyZWF0eUJvZHkucXVlcnlTZWxlY3RvcignI2J0bi1zZW5kLWRpcGxvbWF0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgcmVzID0gdGhpcy5lbmdpbmUuc2VuZFJveWFsRGlwbG9tYXQocG9ydC5pZCk7XG4gICAgICBpZiAocmVzLm9rKSB7XG4gICAgICAgIHRoaXMuc291bmRNZ3IucGxheSgnZGlwbG9tYXQnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc291bmRNZ3IucGxheSgnY2xpY2snKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2hvd1RvYXN0KHJlcy5tZXNzYWdlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxUcmVhdHlCb2R5LnF1ZXJ5U2VsZWN0b3IoJyNidG4tcGF5LWZlc3RpdmFsJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgcmVzID0gdGhpcy5lbmdpbmUucGF5RmVzdGl2YWxHaWZ0KHBvcnQuaWQpO1xuICAgICAgaWYgKHJlcy5vaykge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ2NvaW4nKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc291bmRNZ3IucGxheSgnY2xpY2snKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2hvd1RvYXN0KHJlcy5tZXNzYWdlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxUcmVhdHlGb290ZXIucXVlcnlTZWxlY3RvcignI2J0bi1jYW5jZWwtdHJlYXR5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0UG9ydChudWxsKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxUcmVhdHlGb290ZXIucXVlcnlTZWxlY3RvcignI2J0bi1zZWFsLXRyZWF0eScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheSgnc2VhbCcpO1xuICAgICAgdGhpcy5lbmdpbmUudXBkYXRlUG9ydFRyZWF0eShwb3J0LmlkLCB7XG4gICAgICAgIHRyaWJ1dGVSYXRlOiB0aGlzLmRyYWZ0VHJpYnV0ZSxcbiAgICAgICAgcmljZVNoaXBtZW50OiB0aGlzLmRyYWZ0UmljZSxcbiAgICAgICAgdGFyaWZmTGV2ZWw6IHRoaXMuZHJhZnRUYXJpZmYsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KGBSb3lhbCBUcmVhdHkgc2VhbGVkIGZvciAke3BvcnQubmFtZX0hYCk7XG4gICAgICB0aGlzLmVuZ2luZS5zZWxlY3RQb3J0KG51bGwpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUdXRvcmlhbFN0ZXAoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxJbmRleF07XG4gICAgaWYgKCFzdGVwKSB7XG4gICAgICB0aGlzLmNsb3NlV2l6YXJkKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbFdpemFyZFRpdGxlLnRleHRDb250ZW50ID0gc3RlcC50aXRsZTtcbiAgICB0aGlzLmVsV2l6YXJkU3RlcExhYmVsLnRleHRDb250ZW50ID0gc3RlcC5zdWJ0aXRsZTtcblxuICAgIGNvbnN0IHZvY2FiID0gc3RlcC52b2NhYktleSA/IEdMT1NTQVJZX1RFUk1TLmZpbmQoKGcpID0+IGcuaWQgPT09IHN0ZXAudm9jYWJLZXkpIDogbnVsbDtcbiAgICB0aGlzLmVsV2l6YXJkQ29udGVudC5pbm5lckhUTUwgPVxuICAgICAgc3RlcC5wYXJhZ3JhcGhzLm1hcCgocCkgPT4gYDxwPiR7cH08L3A+YCkuam9pbignJykgK1xuICAgICAgKHZvY2FiXG4gICAgICAgID8gYDxkaXYgY2xhc3M9XCJ2b2NhYi1jYWxsb3V0XCI+PHN0cm9uZz5LZXkgVGVybSBcdTIwMTQgJHt2b2NhYi50ZXJtfTo8L3N0cm9uZz4gJHt2b2NhYi5kZWZpbml0aW9ufTwvZGl2PmBcbiAgICAgICAgOiAnJyk7XG5cbiAgICBjb25zdCBpc0xhc3QgPSB0aGlzLnR1dG9yaWFsSW5kZXggPj0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMTtcbiAgICB0aGlzLmVsV2l6YXJkRm9vdGVyLmlubmVySFRNTCA9IGBcbiAgICAgIDxidXR0b24gY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCIgaWQ9XCJidG4tdHV0LXNraXBcIiB0eXBlPVwiYnV0dG9uXCI+U2tpcCBCcmllZmluZzwvYnV0dG9uPlxuICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tdHV0LW5leHRcIiB0eXBlPVwiYnV0dG9uXCI+JHtpc0xhc3QgPyAnQmVnaW4gRGlwbG9tYWN5JyA6ICdOZXh0IFN0ZXAgXHUyMTkyJ308L2J1dHRvbj5cbiAgICBgO1xuXG4gICAgdGhpcy5lbFdpemFyZEZvb3Rlci5xdWVyeVNlbGVjdG9yKCcjYnRuLXR1dC1za2lwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5lbmdpbmUuY29tcGxldGVUdXRvcmlhbCgpO1xuICAgICAgdGhpcy5jbG9zZVdpemFyZCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbFdpemFyZEZvb3Rlci5xdWVyeVNlbGVjdG9yKCcjYnRuLXR1dC1uZXh0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5KCdjbGljaycpO1xuICAgICAgaWYgKGlzTGFzdCkge1xuICAgICAgICB0aGlzLmVuZ2luZS5jb21wbGV0ZVR1dG9yaWFsKCk7XG4gICAgICAgIHRoaXMuY2xvc2VXaXphcmQoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMudHV0b3JpYWxJbmRleCArPSAxO1xuICAgICAgICB0aGlzLnJlbmRlclR1dG9yaWFsU3RlcCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5lbFdpemFyZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuc3luY01vZGFsQ2xhc3MoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRXhwbGFuYXRpb24oZGlhbG9nOiBFeHBsYW5hdGlvbkRpYWxvZyk6IHZvaWQge1xuICAgIHRoaXMuZWxXaXphcmRUaXRsZS50ZXh0Q29udGVudCA9IGRpYWxvZy50aXRsZTtcbiAgICB0aGlzLmVsV2l6YXJkU3RlcExhYmVsLnRleHRDb250ZW50ID0gZGlhbG9nLnN1YnRpdGxlO1xuXG4gICAgY29uc3Qgdm9jYWIgPSBkaWFsb2cudm9jYWJLZXkgPyBHTE9TU0FSWV9URVJNUy5maW5kKChnKSA9PiBnLmlkID09PSBkaWFsb2cudm9jYWJLZXkpIDogbnVsbDtcbiAgICB0aGlzLmVsV2l6YXJkQ29udGVudC5pbm5lckhUTUwgPVxuICAgICAgZGlhbG9nLnBhcmFncmFwaHMubWFwKChwKSA9PiBgPHA+JHtwfTwvcD5gKS5qb2luKCcnKSArXG4gICAgICAodm9jYWJcbiAgICAgICAgPyBgPGRpdiBjbGFzcz1cInZvY2FiLWNhbGxvdXRcIj48c3Ryb25nPktleSBUZXJtIFx1MjAxNCAke3ZvY2FiLnRlcm19Ojwvc3Ryb25nPiAke3ZvY2FiLmRlZmluaXRpb259PC9kaXY+YFxuICAgICAgICA6ICcnKTtcblxuICAgIHRoaXMuZWxXaXphcmRGb290ZXIuaW5uZXJIVE1MID0gYFxuICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tZXhwLW9rXCIgdHlwZT1cImJ1dHRvblwiPlVuZGVyc3Rvb2QsIEVudm95PC9idXR0b24+XG4gICAgYDtcblxuICAgIHRoaXMuZWxXaXphcmRGb290ZXIucXVlcnlTZWxlY3RvcignI2J0bi1leHAtb2snKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlV2l6YXJkKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVsV2l6YXJkTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5zeW5jTW9kYWxDbGFzcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZVdpemFyZCgpOiB2b2lkIHtcbiAgICB0aGlzLndpemFyZE1vZGUgPSBudWxsO1xuICAgIHRoaXMuZWxXaXphcmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN5bmNNb2RhbENsYXNzKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckxlZGdlcigpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5lbmdpbmUuc3RhdGU7XG4gICAgbGV0IHByb2pDbG92ZXMgPSAwO1xuICAgIGxldCBwcm9qTnV0bWVnID0gMDtcbiAgICBsZXQgcHJvakdvbGQgPSAwO1xuICAgIGxldCBwcm9qUmljZSA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHAgb2YgT2JqZWN0LnZhbHVlcyhzLnBvcnRzKSkge1xuICAgICAgY29uc3QgcHIgPSB0aGlzLmVuZ2luZS5wcm9qZWN0UG9ydChwKTtcbiAgICAgIHByb2pDbG92ZXMgKz0gcHIuY2xvdmVzRGVsdGE7XG4gICAgICBwcm9qTnV0bWVnICs9IHByLm51dG1lZ0RlbHRhO1xuICAgICAgcHJvakdvbGQgKz0gcHIuZ29sZERlbHRhO1xuICAgICAgcHJvalJpY2UgKz0gcHIucmljZUNvc3Q7XG4gICAgfVxuXG4gICAgY29uc3Qgcm93c0h0bWwgPVxuICAgICAgcy5sZWRnZXIubGVuZ3RoID09PSAwXG4gICAgICAgID8gYDx0cj48dGQgY29sc3Bhbj1cIjZcIiBzdHlsZT1cInRleHQtYWxpZ246Y2VudGVyO2NvbG9yOnZhcigtLWluay1tdXRlZCk7XCI+Tm8gY29tcGxldGVkIHNlYXNvbnMgeWV0LiBTZWFsIHRyZWF0aWVzIGFuZCBhZHZhbmNlIFNlYXNvbiAxITwvdGQ+PC90cj5gXG4gICAgICAgIDogcy5sZWRnZXJcbiAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgIChlbnRyeSkgPT4gYFxuICAgICAgICAgIDx0cj5cbiAgICAgICAgICAgIDx0ZD48c3Ryb25nPlMke2VudHJ5LnNlYXNvbn08L3N0cm9uZz48L3RkPlxuICAgICAgICAgICAgPHRkPiR7ZW50cnkucmljZU5ldCA+PSAwID8gJysnIDogJyd9JHtlbnRyeS5yaWNlTmV0fTwvdGQ+XG4gICAgICAgICAgICA8dGQ+KyR7ZW50cnkuY2xvdmVzTmV0fTwvdGQ+XG4gICAgICAgICAgICA8dGQ+KyR7ZW50cnkubnV0bWVnTmV0fTwvdGQ+XG4gICAgICAgICAgICA8dGQ+KyR7ZW50cnkuZ29sZE5ldH08L3RkPlxuICAgICAgICAgICAgPHRkPiR7ZW50cnkuc3RhYmlsaXR5RW5kfSU8L3RkPlxuICAgICAgICAgIDwvdHI+XG4gICAgICAgICAgPHRyPlxuICAgICAgICAgICAgPHRkIGNvbHNwYW49XCI2XCIgc3R5bGU9XCJmb250LXNpemU6MTJweDtjb2xvcjp2YXIoLS1pbmstbXV0ZWQpO3BhZGRpbmctdG9wOjJweDtcIj4ke2VudHJ5LnN1bW1hcnl9PC90ZD5cbiAgICAgICAgICA8L3RyPlxuICAgICAgICBgXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLmVsTGVkZ2VyQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1ib3hcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj5DdXJyZW50IFNlYXNvbiBQcm9qZWN0ZWQgQmFsYW5jZSBTaGVldDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicHJldmlldy1zdHJpcFwiPlxuICAgICAgICAgIDxzdHJvbmc+SmF2YSBSaWNlIEhhcnZlc3Q6PC9zdHJvbmc+ICs2OCAmbmJzcDt8Jm5ic3A7IDxzdHJvbmc+Q29tbWl0dGVkIEV4cG9ydHM6PC9zdHJvbmc+IC0ke3Byb2pSaWNlfSAmbmJzcDt8Jm5ic3A7IDxzdHJvbmc+TmV0IFJpY2U6PC9zdHJvbmc+ICR7NjggLSBwcm9qUmljZSA+PSAwID8gJysnIDogJyd9JHs2OCAtIHByb2pSaWNlfTxicj5cbiAgICAgICAgICA8c3Ryb25nPkV4cGVjdGVkIEltcG9ydHM6PC9zdHJvbmc+ICske3Byb2pDbG92ZXN9IENsb3ZlcywgKyR7cHJvak51dG1lZ30gTnV0bWVnLCArJHtwcm9qR29sZH0gR29sZCBEaW5hcnNcbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWJveFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPkhpc3RvcmljYWwgU2Vhc29uIExvZzwvZGl2PlxuICAgICAgICA8dGFibGUgY2xhc3M9XCJsZWRnZXItdGFibGVcIj5cbiAgICAgICAgICA8dGhlYWQ+XG4gICAgICAgICAgICA8dHI+XG4gICAgICAgICAgICAgIDx0aD5TZWFzb248L3RoPlxuICAgICAgICAgICAgICA8dGg+UmljZTwvdGg+XG4gICAgICAgICAgICAgIDx0aD5DbG92ZXM8L3RoPlxuICAgICAgICAgICAgICA8dGg+TnV0bWVnPC90aD5cbiAgICAgICAgICAgICAgPHRoPkdvbGQ8L3RoPlxuICAgICAgICAgICAgICA8dGg+TWFuZGFsYTwvdGg+XG4gICAgICAgICAgICA8L3RyPlxuICAgICAgICAgIDwvdGhlYWQ+XG4gICAgICAgICAgPHRib2R5PiR7cm93c0h0bWx9PC90Ym9keT5cbiAgICAgICAgPC90YWJsZT5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlTGVkZ2VyKCk6IHZvaWQge1xuICAgIHRoaXMuc291bmRNZ3IucGxheSgnY2xpY2snKTtcbiAgICB0aGlzLmVsTGVkZ2VyTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5zeW5jTW9kYWxDbGFzcygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHbG9zc2FyeSgpOiB2b2lkIHtcbiAgICB0aGlzLmVsR2xvc3NhcnlCb2R5LmlubmVySFRNTCA9IEdMT1NTQVJZX1RFUk1TLm1hcChcbiAgICAgIChpdGVtKSA9PiBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiIGlkPVwiZ2xvc3NhcnktdGVybS0ke2l0ZW0uaWR9XCI+XG4gICAgICAgIDxoND4ke2l0ZW0udGVybX08L2g0PlxuICAgICAgICA8cD4ke2l0ZW0uZGVmaW5pdGlvbn08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJleGFtcGxlXCI+JHtpdGVtLmV4YW1wbGV9PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgXG4gICAgKS5qb2luKCcnKTtcbiAgfVxuXG4gIHByaXZhdGUgb3Blbkdsb3NzYXJ5KGZvY3VzVGVybUlkPzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5lbEdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5zeW5jTW9kYWxDbGFzcygpO1xuICAgIGlmIChmb2N1c1Rlcm1JZCkge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGdsb3NzYXJ5LXRlcm0tJHtmb2N1c1Rlcm1JZH1gKTtcbiAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgdGFyZ2V0LnNjcm9sbEludG9WaWV3KHsgYmVoYXZpb3I6ICdzbW9vdGgnLCBibG9jazogJ2NlbnRlcicgfSk7XG4gICAgICAgIHRhcmdldC5zdHlsZS5ib3JkZXJDb2xvciA9ICcjYjYzMjJiJztcbiAgICAgICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgIHRhcmdldC5zdHlsZS5ib3JkZXJDb2xvciA9ICcnO1xuICAgICAgICB9LCAxNjAwKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNsb3NlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy5zb3VuZE1nci5wbGF5KCdjbGljaycpO1xuICAgIHRoaXMuZWxHbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuc3luY01vZGFsQ2xhc3MoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuZW5naW5lLnN0YXRlO1xuICAgIGNvbnN0IHVuaXRlZFBvcnRzID0gT2JqZWN0LnZhbHVlcyhzLnBvcnRzKS5maWx0ZXIoKHApID0+ICFwLmlzQ2FwaXRhbCAmJiAhcC5yZWJlbGxlZCkubGVuZ3RoO1xuICAgIHRoaXMuZWxFbmRUaXRsZS50ZXh0Q29udGVudCA9IHMudmljdG9yeSA/ICdNYW5kYWxhIFVuaXRlZCBcdTIwMTQgVmljdG9yeSEnIDogJ01hbmRhbGEgRnJhY3R1cmVkIFx1MjAxNCBUcnkgQWdhaW4nO1xuICAgIHRoaXMuZWxFbmRTdWJ0aXRsZS50ZXh0Q29udGVudCA9IGBGaW5hbCBTY29yZTogJHtzLnNjb3JlfSAoQmVzdDogJHtzLmhpZ2hTY29yZX0pYDtcblxuICAgIHRoaXMuZWxFbmRCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgIDxwPiR7cy5lbmRSZWFzb259PC9wPlxuICAgICAgPGRpdiBjbGFzcz1cInByZXZpZXctc3RyaXBcIiBzdHlsZT1cIm1hcmdpbjoxMHB4IDA7XCI+XG4gICAgICAgIDxzdHJvbmc+TWFuZGFsYSBTdGFiaWxpdHk6PC9zdHJvbmc+ICR7cy5zdGFiaWxpdHl9JTxicj5cbiAgICAgICAgPHN0cm9uZz5Vbml0ZWQgT3V0ZXIgUG9ydHM6PC9zdHJvbmc+ICR7dW5pdGVkUG9ydHN9IC8gNTxicj5cbiAgICAgICAgPHN0cm9uZz5GZXN0aXZhbCBEZW1hbmRzIEZ1bGZpbGxlZDo8L3N0cm9uZz4gJHtzLmNyaXNpc1Jlc29sdmVkQ291bnR9IC8gJHtNYXRoLm1heCgxLCBzLmNyaXNpc1RvdGFsRGVtYW5kcyl9PGJyPlxuICAgICAgICA8c3Ryb25nPlJpdmFsIEZsZWV0IFBvc3RzIFByaWNlZCBPdXQ6PC9zdHJvbmc+ICR7cy5yaXZhbHNFeHBlbGxlZENvdW50fTxicj5cbiAgICAgICAgPHN0cm9uZz5Db21wcm9taXNlIFJhdGVzIE5lZ290aWF0ZWQ6PC9zdHJvbmc+ICR7cy5jb21wcm9taXNlc05lZ290aWF0ZWRDb3VudH1cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInZvY2FiLWNhbGxvdXRcIj5cbiAgICAgICAgPHN0cm9uZz5SZWFsLVdvcmxkIFRha2Vhd2F5Ojwvc3Ryb25nPiBTdWNjZXNzZnVsIG1hcml0aW1lIG5ldHdvcmtzIGxpa2UgMTR0aC1jZW50dXJ5IE1hamFwYWhpdCByZWxpZWQgb24gbXV0dWFsbHkgYmVuZWZpY2lhbCB0cmFkZSAocmljZSBmb3Igc3BpY2VzKSwgdGFyZ2V0ZWQgdGFyaWZmcyBhZ2FpbnN0IHVuZmFpciByaXZhbHMsIGFuZCBkaXBsb21hdGljIGNvbXByb21pc2UgdG8gcmVzcGVjdCBsb2NhbCBhdXRvbm9teS5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy5lbEVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuc3luY01vZGFsQ2xhc3MoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5lbFRvYXN0LnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMuZWxUb2FzdC5jbGFzc0xpc3QuYWRkKCdzaG93Jyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmVsVG9hc3QuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgdGhpcy50b2FzdFRpbWVyID0gbnVsbDtcbiAgICB9LCAzMjAwKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFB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Q0FBQztBQUdELFFBQUksY0FBYyxRQUFRLFFBQVE7QUFHbEMsVUFBTSxTQUFxQjtBQUFBLE1BQ3pCLElBQUksUUFBUTtBQUNWLGNBQU0sSUFBSSxPQUFPO0FBQ2pCLGNBQU0sYUFBYSxPQUFPLE9BQU8sRUFBRSxLQUFLLEVBQUUsT0FBTyxDQUFDLE1BQU0sRUFBRSxRQUFRLEVBQUU7QUFDcEUsZUFBTztBQUFBLFVBQ0wsUUFBUSxFQUFFO0FBQUEsVUFDVixPQUFPLEVBQUU7QUFBQSxVQUNULE9BQU8sS0FBSyxJQUFJLEdBQUcsSUFBSSxVQUFVO0FBQUEsVUFDakMsUUFBUSxFQUFFO0FBQUEsVUFDVixXQUFXLEVBQUU7QUFBQSxVQUNiLE1BQU0sRUFBRTtBQUFBLFVBQ1IsUUFBUSxFQUFFO0FBQUEsVUFDVixRQUFRLEVBQUU7QUFBQSxVQUNWLE1BQU0sRUFBRTtBQUFBLFVBQ1IsV0FBVyxFQUFFO0FBQUEsVUFDYixjQUFjLEVBQUU7QUFBQSxVQUNoQixnQkFBZ0IsRUFBRTtBQUFBLFVBQ2xCLFFBQVEsRUFBRSxHQUFHLE9BQU8sR0FBRyxLQUFLO0FBQUEsUUFDOUI7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQXVCO0FBQ3pCLGNBQU0sUUFBUSxXQUFXLE1BQU0sU0FBUyxVQUFVO0FBQ2xELFlBQUksU0FBUyxNQUFNLE1BQU0sU0FBUyxHQUFHO0FBQ25DLGdCQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLFVBQVUsSUFBSSxDQUFDO0FBQ25ELGdCQUFNLEtBQUssVUFBVTtBQUNyQixtQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsa0JBQU0sZUFBZSxFQUFFO0FBQUEsVUFDekI7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBYztBQUNaLG1CQUFXLE1BQU0sTUFBTSxVQUFVO0FBQUEsTUFDbkM7QUFBQSxNQUNBLFNBQWU7QUFDYixtQkFBVyxNQUFNLE9BQU8sVUFBVTtBQUFBLE1BQ3BDO0FBQUEsTUFDQSxlQUFxQjtBQUNuQixlQUFPLGFBQWE7QUFBQSxNQUN0QjtBQUFBLE1BQ0EsV0FBVyxRQUE2QjtBQUN0QyxlQUFPLFdBQVcsTUFBTTtBQUFBLE1BQzFCO0FBQUEsTUFDQSxnQkFBc0I7QUFDcEIsZUFBTyxjQUFjO0FBQUEsTUFDdkI7QUFBQSxJQUNGO0FBRUEsV0FBTyxPQUFPO0FBQUEsRUFDaEI7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
