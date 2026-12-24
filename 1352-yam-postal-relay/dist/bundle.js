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

  // ../tmp/pf-build-phaser-shim-Hdmshq/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-Hdmshq/phaser-global-shim.cjs"(exports, module) {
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

  // src/game/audio.ts
  var RelayAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "yam_relay_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm_steppe: "assets/audio/bgm_steppe.mp3",
        bell_arrival: "assets/audio/sfx_bell_arrival.wav",
        dispatch: "assets/audio/sfx_dispatch.wav",
        build: "assets/audio/sfx_build.wav",
        restock: "assets/audio/sfx_restock.wav",
        upgrade: "assets/audio/sfx_upgrade.wav",
        alert: "assets/audio/sfx_alert.wav",
        click: "assets/audio/sfx_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm_steppe", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    playSfx(key, volume = 0.72) {
      this.manager.unlock();
      this.manager.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      const next = this.manager.toggleMute();
      return next;
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/game/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/networkData.ts
  var MAP_WIDTH = 2048;
  var MAP_HEIGHT = 1024;
  var COSTS = {
    buildStation: 40,
    restockHorses: 15,
    repairStation: 20,
    reinforceStable: 75,
    repairRoute: 18
  };
  var MAP_NODES = [
    // 5 Major Imperial Hubs
    {
      id: "khanbaliq",
      name: "Khanbaliq",
      region: "Eastern Capital",
      kind: "hub",
      terrain: "steppe",
      x: 1690,
      y: 625,
      description: "Grand eastern capital where imperial decrees originate."
    },
    {
      id: "karakorum",
      name: "Karakorum",
      region: "Central Steppe",
      kind: "hub",
      terrain: "steppe",
      x: 1360,
      y: 495,
      description: "Heart of the steppe relay network and imperial crossroads."
    },
    {
      id: "kashgar",
      name: "Kashgar",
      region: "Tarim Oasis",
      kind: "hub",
      terrain: "desert",
      x: 1035,
      y: 655,
      description: "Vital Silk Road oasis hub linking desert and mountain trails."
    },
    {
      id: "samarkand",
      name: "Samarkand",
      region: "Transoxiana",
      kind: "hub",
      terrain: "river",
      x: 870,
      y: 650,
      description: "Prosperous western trade center on the river crossroads."
    },
    {
      id: "sarai",
      name: "Sarai",
      region: "Volga River",
      kind: "hub",
      terrain: "river",
      x: 515,
      y: 515,
      description: "Western imperial frontier hub on the lower Volga River."
    },
    // 11 Build Sites (Remount Station Junctions)
    {
      id: "orkhon",
      name: "Orkhon Valley",
      region: "Central Steppe",
      kind: "site",
      terrain: "steppe",
      x: 1520,
      y: 525,
      description: "Lush grassland interval between Khanbaliq and Karakorum."
    },
    {
      id: "gobi_post",
      name: "Gobi Border",
      region: "Southern Steppe",
      kind: "site",
      terrain: "desert",
      x: 1525,
      y: 655,
      description: "Arid southern shortcut guarding the edge of the Gobi."
    },
    {
      id: "dunhuang",
      name: "Dunhuang Oasis",
      region: "Hexi Corridor",
      kind: "site",
      terrain: "desert",
      x: 1365,
      y: 655,
      description: "Freshwater oasis connecting the eastern and southern Silk Roads."
    },
    {
      id: "baikal",
      name: "Baikal Overlook",
      region: "Northern Mountains",
      kind: "site",
      terrain: "mountain",
      x: 1260,
      y: 385,
      description: "High northern ridge with fast summer trails and winter snows."
    },
    {
      id: "altai_pass",
      name: "Altai Pass",
      region: "Northern Mountains",
      kind: "site",
      terrain: "mountain",
      x: 1155,
      y: 475,
      description: "Direct mountain pass linking Karakorum to the western steppe."
    },
    {
      id: "turpan",
      name: "Turpan Basin",
      region: "Northern Oasis",
      kind: "site",
      terrain: "desert",
      x: 1200,
      y: 595,
      description: "Warm sheltered basin that stays open when northern passes freeze."
    },
    {
      id: "taklamakan",
      name: "Taklamakan Well",
      region: "Southern Desert",
      kind: "site",
      terrain: "desert",
      x: 1205,
      y: 710,
      description: "Deep-desert spring providing a reliable blizzard-free bypass."
    },
    {
      id: "irtysh",
      name: "Irtysh Ridge",
      region: "Northern Steppe",
      kind: "site",
      terrain: "mountain",
      x: 980,
      y: 445,
      description: "Northern river-valley ridge prone to sudden winter storms."
    },
    {
      id: "sayan",
      name: "Steppe Crossroads",
      region: "Western Steppe",
      kind: "site",
      terrain: "steppe",
      x: 830,
      y: 495,
      description: "Wide steppe junction bridging northern and southern routes."
    },
    {
      id: "caspian",
      name: "Caspian Shore",
      region: "River Crossing",
      kind: "site",
      terrain: "river",
      x: 685,
      y: 575,
      description: "Coastal ferry crossing linking Samarkand to Sarai."
    },
    {
      id: "volga_ford",
      name: "Volga Ford",
      region: "Northern River",
      kind: "site",
      terrain: "river",
      x: 650,
      y: 445,
      description: "Fast northern river ford into the Volga basin."
    }
  ];
  var MAP_ROUTES = [
    // East to Central
    { id: "r_kh_or", from: "khanbaliq", to: "orkhon", terrain: "steppe", distance: 150 },
    { id: "r_or_ka", from: "orkhon", to: "karakorum", terrain: "steppe", distance: 145 },
    { id: "r_kh_go", from: "khanbaliq", to: "gobi_post", terrain: "desert", distance: 155 },
    { id: "r_go_du", from: "gobi_post", to: "dunhuang", terrain: "desert", distance: 150 },
    { id: "r_or_du", from: "orkhon", to: "dunhuang", terrain: "steppe", distance: 165 },
    { id: "r_ka_du", from: "karakorum", to: "dunhuang", terrain: "steppe", distance: 150 },
    // Northern Mountain Corridor (prone to blizzards)
    { id: "r_ka_ba", from: "karakorum", to: "baikal", terrain: "mountain", distance: 135 },
    { id: "r_ba_al", from: "baikal", to: "altai_pass", terrain: "mountain", distance: 130 },
    { id: "r_ka_al", from: "karakorum", to: "altai_pass", terrain: "mountain", distance: 165 },
    { id: "r_al_ir", from: "altai_pass", to: "irtysh", terrain: "mountain", distance: 155 },
    { id: "r_ir_sa", from: "irtysh", to: "sayan", terrain: "steppe", distance: 145 },
    // Central & Southern Oasis Bypass
    { id: "r_ka_tu", from: "karakorum", to: "turpan", terrain: "steppe", distance: 165 },
    { id: "r_du_tu", from: "dunhuang", to: "turpan", terrain: "desert", distance: 155 },
    { id: "r_du_ta", from: "dunhuang", to: "taklamakan", terrain: "desert", distance: 155 },
    { id: "r_tu_ks", from: "turpan", to: "kashgar", terrain: "desert", distance: 155 },
    { id: "r_ta_ks", from: "taklamakan", to: "kashgar", terrain: "desert", distance: 155 },
    { id: "r_al_tu", from: "altai_pass", to: "turpan", terrain: "mountain", distance: 125 },
    { id: "r_ir_ks", from: "irtysh", to: "kashgar", terrain: "mountain", distance: 185 },
    // Western Crossroads & Rivers
    { id: "r_ks_sm", from: "kashgar", to: "samarkand", terrain: "river", distance: 150 },
    { id: "r_sa_sm", from: "sayan", to: "samarkand", terrain: "steppe", distance: 150 },
    { id: "r_sm_ca", from: "samarkand", to: "caspian", terrain: "river", distance: 170 },
    { id: "r_sa_ca", from: "sayan", to: "caspian", terrain: "steppe", distance: 150 },
    { id: "r_sa_vo", from: "sayan", to: "volga_ford", terrain: "river", distance: 165 },
    { id: "r_vo_sr", from: "volga_ford", to: "sarai", terrain: "river", distance: 145 },
    { id: "r_ca_sr", from: "caspian", to: "sarai", terrain: "river", distance: 160 }
  ];
  var DECREE_TEMPLATES = [
    {
      title: "Grain Relief Order",
      flavor: "Emergency harvest rations requested for steppe townships."
    },
    {
      title: "Border Intelligence Scroll",
      flavor: "Scout report on mountain pass conditions and caravan safety."
    },
    {
      title: "Silk Road Tariff Charter",
      flavor: "Updated trade weights and safe-passage seals for merchants."
    },
    {
      title: "Astronomical Calendar",
      flavor: "Imperial observatory almanac for seasonal planting schedules."
    },
    {
      title: "Horse Census Ledger",
      flavor: "Regional tally of remount herds and winter hay reserves."
    },
    {
      title: "Diplomatic Envoy Seal",
      flavor: "Priority message establishing safe hospitality for visiting envoys."
    }
  ];
  var UPGRADES = [
    {
      id: "swift_steeds",
      name: "Swift Steppe Steeds",
      favorCost: 80,
      honorReq: 40,
      description: "+30% base courier speed across the entire Yam network.",
      realWorldNote: "Like upgrading delivery fleets to faster vehicles to cut transit time."
    },
    {
      id: "fodder_caravans",
      name: "Automated Fodder Caravans",
      favorCost: 100,
      honorReq: 75,
      description: "All built stations automatically regenerate +1 horse & fodder every 18s.",
      realWorldNote: "Mirroring scheduled supply-chain restocking so hubs never run dry."
    },
    {
      id: "winter_tack",
      name: "Winter Tack & Snowshoes",
      favorCost: 90,
      honorReq: 100,
      description: "Halves blizzard slowdown on mountain passes and reduces storm fatigue.",
      realWorldNote: "All-weather gear keeps logistics moving safely during harsh seasons."
    },
    {
      id: "golden_paiza",
      name: "Golden Paiza Express",
      favorCost: 140,
      honorReq: 140,
      description: "+25% Favor & Honor rewards per delivery and +20% courier stamina.",
      realWorldNote: "Priority express tiers increase value and reliability for urgent dispatches."
    }
  ];
  var VOCAB_TERMS = [
    {
      id: "yam",
      term: "\xD6rt\xF6\xF6 / Yam",
      definition: 'The historic Mongol relay postal network! "\xD6rt\xF6\xF6" (Mongolian for checkpoint) or "Yam" connected Eurasia with evenly spaced stations so messages could travel over 200 miles a day.'
    },
    {
      id: "paiza",
      term: "Paiza",
      definition: "An official metal or wooden tablet worn by imperial couriers. Showing a paiza gave riders instant access to fresh horses, food, and shelter at every relay station."
    },
    {
      id: "station",
      term: "Remount Station",
      definition: "A roadside hub stocked with rested horses and supplies. Instead of riding one tired horse for days, couriers swapped to a fresh horse in seconds \u2014 like a relay race!"
    },
    {
      id: "fodder",
      term: "Fodder",
      definition: "Hay, grain, and water stored to feed relay horses. If a station runs out of fodder, fresh horses are unavailable and couriers slow down."
    },
    {
      id: "logistics",
      term: "Logistics",
      definition: "The smart planning of how people, supplies, and information move from place to place \u2014 balancing speed, cost, weather, and backup routes."
    },
    {
      id: "bottleneck",
      term: "Bottleneck",
      definition: "A narrow or blocked part of a route (like a snowed-in mountain pass) that slows down the whole network until traffic is rerouted around it."
    },
    {
      id: "wear",
      term: "Terrain Wear",
      definition: "Damage to trails and stables caused by heavy hoof traffic and weather. Regular repairs keep couriers moving at top speed."
    },
    {
      id: "favor",
      term: "Imperial Favor",
      definition: "Resources and funding granted by the Imperial Court for fast, reliable deliveries. Spend Favor to build stations, restock fodder, and reinforce stables."
    }
  ];
  var TUTORIAL_STEPS = [
    {
      index: 0,
      tag: "Step 1 / 4",
      title: "Build a Remount Station",
      bodyHtml: 'Welcome, Chief of the Imperial Relay! Tap the glowing <strong style="color:#ffe294">Orkhon Valley</strong> site on the map and click <strong>Build Remount Station</strong>. Evenly spaced <span class="vocab-term" data-term="station">remount stations</span> let couriers swap to fresh horses!',
      highlightNodeId: "orkhon"
    },
    {
      index: 1,
      tag: "Step 2 / 4",
      title: "Dispatch a Paiza Courier",
      bodyHtml: 'Great work! Now click <strong>Dispatch Courier</strong> on the active Imperial Decree card (bottom right). Your <span class="vocab-term" data-term="paiza">paiza-pass</span> rider will gallop from Khanbaliq through Orkhon Valley to Karakorum!',
      highlightNodeId: "khanbaliq"
    },
    {
      index: 2,
      tag: "Step 3 / 4",
      title: "Stock Fresh Horses & Fodder",
      bodyHtml: 'Every horse swap uses <span class="vocab-term" data-term="fodder">fodder</span> and fresh mounts. Tap <strong>Orkhon Valley</strong> again and click <strong>Restock Horses</strong> to practice keeping your supply chain full.',
      highlightNodeId: "orkhon"
    },
    {
      index: 3,
      tag: "Step 4 / 4",
      title: "Handle a Winter Bottleneck",
      bodyHtml: 'A winter blizzard just hit the northern <strong>Altai Pass</strong>! That creates a <span class="vocab-term" data-term="bottleneck">bottleneck</span>. Tap <strong>Turpan Basin</strong> (to the south) and build a bypass station so couriers can detour around the storm!',
      highlightNodeId: "turpan",
      highlightRouteId: "r_ka_al"
    }
  ];
  var WIZARD_TOPICS = {
    blizzard: {
      topic: "blizzard",
      kicker: "Weather Hazard Discovered",
      title: "Winter Bottlenecks & Rerouting",
      bodyHtml: 'Harsh winter blizzards sweep across northern mountain passes, cutting courier speed to a crawl. You can tap any snowed-in route to <strong>Close Pass</strong> and force couriers onto a safer southern <span class="vocab-term" data-term="station">oasis bypass</span>, or build stations along alternative trails!',
      realWorld: "Airlines, shipping fleets, and delivery trucks use the exact same rerouting strategy during winter storms \u2014 building redundant paths prevents a single bottleneck from halting the entire network."
    },
    wear: {
      topic: "wear",
      kicker: "Infrastructure Alert",
      title: "Terrain Wear & Maintenance",
      bodyHtml: 'Heavy courier traffic gradually causes <span class="vocab-term" data-term="wear">terrain wear</span> on stations and trails. When durability drops low, horse swaps slow down. Tap worn stations to <strong>Repair</strong> them, or upgrade to a <strong>Reinforced Stable</strong> to cut wear in half.',
      realWorld: "Preventive maintenance on highways, railways, and airport runways costs far less than letting busy infrastructure break down during peak demand."
    },
    bandits: {
      topic: "bandits",
      kicker: "Security Alert",
      title: "Bandit Raids & Reinforced Stables",
      bodyHtml: 'Steppe bandits occasionally ambush unguarded stretches, delaying couriers and costing <span class="vocab-term" data-term="favor">Imperial Favor</span>. Upgrade an adjacent station into a <strong>Reinforced Stable</strong> \u2014 its watchtower guards automatically protect every connected route!',
      realWorld: "Real-world logistics networks combine physical security, escort patrols, and monitored checkpoints to keep valuable shipments safe across long distances."
    },
    upgrades: {
      topic: "upgrades",
      kicker: "Network Evolution",
      title: "Imperial Upgrades Unlocked",
      bodyHtml: 'Your growing Honor has caught the attention of the Imperial Chancery! Open the <strong>\u2605 Upgrades</strong> menu in the top bar to invest in faster steppe steeds, automated <span class="vocab-term" data-term="fodder">fodder</span> caravans, and winter riding gear.',
      realWorld: "As real supply networks mature, reinvesting earnings into automation, faster fleets, and all-weather equipment multiplies efficiency across every route."
    }
  };

  // src/game/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    routeGraphics;
    trailGraphics;
    fxGraphics;
    nodeVisuals = /* @__PURE__ */ new Map();
    courierVisuals = /* @__PURE__ */ new Map();
    banditIcons = /* @__PURE__ */ new Map();
    isDragging = false;
    dragMoved = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    pulseTime = 0;
    onResizeBound;
    onFloatingTextBound;
    onArrivalBound;
    constructor() {
      super({ key: "MapScene" });
    }
    setSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("eurasia_map", "assets/backgrounds/eurasia_map.png");
      this.load.image("city_hub", "assets/sprites/city_hub.png");
      this.load.image("station_basic", "assets/sprites/station_basic.png");
      this.load.image("station_reinforced", "assets/sprites/station_reinforced.png");
      this.load.image("courier_rider", "assets/sprites/courier_rider.png");
      this.load.image("bandit_camp", "assets/sprites/bandit_camp.png");
    }
    create() {
      this.nodeVisuals.clear();
      this.courierVisuals.clear();
      this.banditIcons.clear();
      this.pulseTime = 0;
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      const bg = this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, "eurasia_map");
      bg.setDepth(0);
      this.routeGraphics = this.add.graphics().setDepth(5);
      this.trailGraphics = this.add.graphics().setDepth(15);
      this.fxGraphics = this.add.graphics().setDepth(25);
      for (const node of this.sim.nodes.values()) {
        this.createNodeVisual(node);
      }
      for (const route of this.sim.routes.values()) {
        const a = this.sim.nodes.get(route.from);
        const b = this.sim.nodes.get(route.to);
        const icon = this.add.image((a.x + b.x) / 2, (a.y + b.y) / 2, "bandit_camp");
        icon.setScale(0.18).setDepth(18).setVisible(false);
        this.banditIcons.set(route.id, icon);
      }
      this.cameras.main.setBounds(140, 120, MAP_WIDTH - 240, MAP_HEIGHT - 160);
      this.resetCameraView();
      this.onResizeBound = () => this.resetCameraView();
      this.scale.on("resize", this.onResizeBound);
      this.input.on("pointerdown", (pointer) => {
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartX = this.cameras.main.scrollX;
        this.camStartY = this.cameras.main.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 7) {
          this.dragMoved = true;
        }
        if (this.dragMoved) {
          const z = this.cameras.main.zoom;
          this.cameras.main.scrollX = this.camStartX - dx / z;
          this.cameras.main.scrollY = this.camStartY - dy / z;
        }
      });
      this.input.on("pointerup", (pointer) => {
        const wasDrag = this.dragMoved;
        this.isDragging = false;
        this.dragMoved = false;
        if (!wasDrag && this.sim.screen === "playing") {
          this.handleMapTap(pointer.worldX, pointer.worldY);
        }
      });
      this.input.on(
        "wheel",
        (_pointer, _objs, _dx, dy) => {
          const cam = this.cameras.main;
          const nextZoom = import_phaser.default.Math.Clamp(cam.zoom - dy * 8e-4, 0.52, 1.85);
          cam.setZoom(nextZoom);
        }
      );
      this.onFloatingTextBound = (x, y, text, color) => {
        const ft = this.add.text(x, y, text, {
          fontFamily: "SpaceMono, monospace",
          fontSize: "15px",
          fontStyle: "bold",
          color,
          stroke: "#090e18",
          strokeThickness: 4
        }).setOrigin(0.5).setDepth(40);
        this.tweens.add({
          targets: ft,
          y: y - 42,
          alpha: 0,
          duration: 1350,
          ease: "Cubic.easeOut",
          onComplete: () => ft.destroy()
        });
      };
      this.sim.on("floatingText", this.onFloatingTextBound);
      this.onArrivalBound = (_d, _c, x, y) => {
        const ring = this.add.circle(x, y, 16, 16769684, 0.38).setDepth(35);
        ring.setStrokeStyle(3, 5759186, 0.95);
        this.tweens.add({
          targets: ring,
          scale: 3.4,
          alpha: 0,
          duration: 750,
          ease: "Cubic.easeOut",
          onComplete: () => ring.destroy()
        });
      };
      this.sim.on("courierArrived", this.onArrivalBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) this.scale.off("resize", this.onResizeBound);
        if (this.onFloatingTextBound) this.sim.off("floatingText", this.onFloatingTextBound);
        if (this.onArrivalBound) this.sim.off("courierArrived", this.onArrivalBound);
      });
    }
    resetCameraView() {
      if (!this.cameras?.main) return;
      const cam = this.cameras.main;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const corridorW = 1360;
      const corridorH = 540;
      const zoomX = vw / corridorW;
      const zoomY = vh / corridorH;
      const targetZoom = import_phaser.default.Math.Clamp(Math.min(zoomX, zoomY) * 0.96, 0.42, 1.35);
      cam.setZoom(targetZoom);
      cam.centerOn(1125, 555);
    }
    createNodeVisual(node) {
      const container = this.add.container(node.x, node.y).setDepth(12);
      const ring = this.add.graphics();
      const isHub = node.kind === "hub";
      const sprite = this.add.image(0, 0, isHub ? "city_hub" : "station_basic");
      sprite.setScale(isHub ? 0.27 : 0.21);
      sprite.setVisible(isHub || node.built);
      const statusBar = this.add.graphics();
      const label = this.add.text(0, isHub ? 42 : 34, node.name, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: isHub ? "17px" : "14px",
        fontStyle: "bold",
        color: isHub ? "#ffe294" : "#e8dec8",
        backgroundColor: "rgba(11, 17, 29, 0.78)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5, 0);
      container.add([ring, sprite, statusBar, label]);
      this.nodeVisuals.set(node.id, { container, sprite, ring, label, statusBar });
    }
    handleMapTap(wx, wy) {
      let closestNode = null;
      let bestDist = 48;
      for (const node of this.sim.nodes.values()) {
        const d = Math.hypot(wx - node.x, wy - node.y);
        if (d < bestDist) {
          bestDist = d;
          closestNode = node.id;
        }
      }
      if (closestNode) {
        this.sim.selectNode(closestNode);
        return;
      }
      let closestRoute = null;
      let bestRouteDist = 26;
      for (const r of this.sim.routes.values()) {
        const a = this.sim.nodes.get(r.from);
        const b = this.sim.nodes.get(r.to);
        const d = pointToSegmentDist(wx, wy, a.x, a.y, b.x, b.y);
        if (d < bestRouteDist) {
          bestRouteDist = d;
          closestRoute = r.id;
        }
      }
      if (closestRoute) {
        this.sim.selectRoute(closestRoute);
        return;
      }
      this.sim.selectNode(null);
    }
    update(_time, delta) {
      const dt = delta / 1e3;
      this.pulseTime += dt;
      this.sim.step(dt);
      this.renderRoutes();
      this.renderNodes();
      this.renderCouriers();
    }
    renderRoutes() {
      const g = this.routeGraphics;
      const fx = this.fxGraphics;
      g.clear();
      fx.clear();
      const previewRouteIds = /* @__PURE__ */ new Set();
      if (this.sim.previewDecreeId) {
        const dec = this.sim.decrees.find((d) => d.id === this.sim.previewDecreeId);
        if (dec) {
          const res = this.sim.getPathForDecree(dec);
          if (res) {
            for (const id of res.routeIds) previewRouteIds.add(id);
          }
        }
      }
      const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 4.2);
      for (const route of this.sim.routes.values()) {
        const a = this.sim.nodes.get(route.from);
        const b = this.sim.nodes.get(route.to);
        const isSelected = this.sim.selectedRouteId === route.id;
        const isPreview = previewRouteIds.has(route.id);
        const bothStocked = (a.kind === "hub" || a.built && a.horses > 0) && (b.kind === "hub" || b.built && b.horses > 0);
        let color = 9337944;
        let alpha = 0.52;
        let width = 3;
        if (route.closed) {
          color = 6055544;
          alpha = 0.35;
          width = 2.5;
        } else if (route.blizzard) {
          color = 8177663;
          alpha = 0.72 + pulse * 0.25;
          width = 5;
        } else if (route.bandits) {
          color = 14964824;
          alpha = 0.7 + pulse * 0.25;
          width = 4.5;
        } else if (bothStocked) {
          color = 15778395;
          alpha = 0.78;
          width = 4.2;
        } else if (route.wear > 45) {
          color = 14255683;
          alpha = 0.65;
          width = 3.2;
        }
        if (isPreview) {
          g.lineStyle(9, 5759186, 0.26 + pulse * 0.16);
          g.beginPath();
          g.moveTo(a.x, a.y);
          g.lineTo(b.x, b.y);
          g.strokePath();
          color = 5759186;
          alpha = 0.95;
          width = 4.5;
        } else if (isSelected) {
          g.lineStyle(9, 16769684, 0.32);
          g.beginPath();
          g.moveTo(a.x, a.y);
          g.lineTo(b.x, b.y);
          g.strokePath();
        }
        g.lineStyle(width + 2.5, 593432, 0.55);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
        g.lineStyle(width, color, alpha);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
        if (route.blizzard) {
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          fx.fillStyle(14217727, 0.75);
          for (let i = 0; i < 6; i++) {
            const ang = this.pulseTime * 2.2 + i * 1.05;
            const rad = 14 + i % 3 * 10;
            fx.fillCircle(mx + Math.cos(ang) * rad, my + Math.sin(ang) * rad * 0.7, 2.6);
          }
        }
        const banditSprite = this.banditIcons.get(route.id);
        if (banditSprite) {
          banditSprite.setVisible(route.bandits);
          if (route.bandits) {
            banditSprite.setScale(0.17 + pulse * 0.02);
          }
        }
        if (route.closed) {
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          fx.lineStyle(3.5, 14964824, 0.9);
          fx.beginPath();
          fx.moveTo(mx - 8, my - 8);
          fx.lineTo(mx + 8, my + 8);
          fx.moveTo(mx + 8, my - 8);
          fx.lineTo(mx - 8, my + 8);
          fx.strokePath();
        }
      }
    }
    renderNodes() {
      const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 5);
      const tutStep = this.sim.getCurrentTutorialStep();
      for (const node of this.sim.nodes.values()) {
        const vis = this.nodeVisuals.get(node.id);
        if (!vis) continue;
        const isSelected = this.sim.selectedNodeId === node.id;
        const isTutorialTarget = tutStep?.highlightNodeId === node.id;
        if (node.kind === "hub") {
          vis.sprite.setVisible(true);
        } else if (node.built) {
          const targetTex = node.reinforced ? "station_reinforced" : "station_basic";
          if (vis.sprite.texture.key !== targetTex) {
            vis.sprite.setTexture(targetTex);
          }
          vis.sprite.setVisible(true);
          vis.sprite.setScale(node.reinforced ? 0.23 : 0.21);
        } else {
          vis.sprite.setVisible(false);
        }
        const r = vis.ring;
        r.clear();
        if (isTutorialTarget) {
          r.lineStyle(4, 5759186, 0.65 + pulse * 0.35);
          r.strokeCircle(0, 0, 36 + pulse * 8);
        }
        if (isSelected) {
          r.lineStyle(3.5, 16769684, 0.95);
          r.strokeCircle(0, 0, node.kind === "hub" ? 40 : 32);
        }
        if (node.kind === "hub") {
          r.fillStyle(15778395, 0.16 + pulse * 0.08);
          r.fillCircle(0, 0, 38);
        } else if (node.built) {
          const ringColor = node.horses <= 1 ? 14964824 : node.reinforced ? 5759186 : 15778395;
          r.fillStyle(ringColor, 0.16 + pulse * 0.08);
          r.fillCircle(0, 0, 30);
          r.lineStyle(2, ringColor, 0.72);
          r.strokeCircle(0, 0, 28);
        } else {
          r.fillStyle(1252398, 0.85);
          r.fillCircle(0, 0, 14);
          r.lineStyle(2.2, 15778395, 0.55 + pulse * 0.3);
          r.strokeCircle(0, 0, 14);
          r.fillStyle(16769684, 0.85);
          r.fillCircle(0, 0, 3.5);
        }
        const sb = vis.statusBar;
        sb.clear();
        if (node.kind === "site" && node.built) {
          const bw = 42;
          const bx = -bw / 2;
          const by = 24;
          sb.fillStyle(593432, 0.88);
          sb.fillRoundedRect(bx - 1, by - 1, bw + 2, 7, 3);
          const stockPct = import_phaser.default.Math.Clamp(node.horses / node.maxHorses, 0, 1);
          const barCol = stockPct > 0.35 ? 6936708 : stockPct > 0 ? 15778395 : 14964824;
          sb.fillStyle(barCol, 1);
          sb.fillRoundedRect(bx, by, bw * stockPct, 5, 2);
        }
      }
    }
    renderCouriers() {
      const tg = this.trailGraphics;
      tg.clear();
      const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 8);
      const activeIds = /* @__PURE__ */ new Set();
      for (const c of this.sim.couriers) {
        activeIds.add(c.id);
        if (c.trail.length >= 2) {
          const trailCol = c.freshHorse ? 5759186 : 14977605;
          for (let i = 1; i < c.trail.length; i++) {
            const pct = i / c.trail.length;
            tg.lineStyle(4 + pct * 7, trailCol, pct * 0.34);
            tg.beginPath();
            tg.moveTo(c.trail[i - 1].x, c.trail[i - 1].y);
            tg.lineTo(c.trail[i].x, c.trail[i].y);
            tg.strokePath();
            tg.lineStyle(1.8 + pct * 3, 16774084, pct * 0.85);
            tg.beginPath();
            tg.moveTo(c.trail[i - 1].x, c.trail[i - 1].y);
            tg.lineTo(c.trail[i].x, c.trail[i].y);
            tg.strokePath();
          }
        }
        let vis = this.courierVisuals.get(c.id);
        if (!vis) {
          const glow = this.add.circle(c.x, c.y, 20, 5759186, 0.32).setDepth(19);
          const sprite = this.add.image(c.x, c.y, "courier_rider").setScale(0.24).setDepth(20);
          vis = { sprite, glow };
          this.courierVisuals.set(c.id, vis);
        }
        vis.glow.setPosition(c.x, c.y);
        vis.glow.setScale(0.95 + pulse * 0.28);
        vis.glow.setFillStyle(c.freshHorse ? 5759186 : 14964824, 0.34);
        vis.sprite.setPosition(c.x, c.y);
        const goingLeft = Math.abs(c.angle) > Math.PI / 2;
        vis.sprite.setFlipY(goingLeft);
        vis.sprite.setRotation(c.angle);
      }
      for (const [id, vis] of this.courierVisuals.entries()) {
        if (!activeIds.has(id)) {
          vis.sprite.destroy();
          vis.glow.destroy();
          this.courierVisuals.delete(id);
        }
      }
    }
  };
  function pointToSegmentDist(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/game/pathfinding.ts
  function findOptimalPath(originId, destinationId, nodes, routes, unlockedUpgrades, allowClosedFallback = true) {
    const runDijkstra = (ignoreClosed) => {
      const dist = /* @__PURE__ */ new Map();
      const prevNode = /* @__PURE__ */ new Map();
      const prevRoute = /* @__PURE__ */ new Map();
      const visited = /* @__PURE__ */ new Set();
      for (const id of nodes.keys()) {
        dist.set(id, Infinity);
      }
      dist.set(originId, 0);
      const adj = /* @__PURE__ */ new Map();
      for (const r of routes.values()) {
        if (r.closed && !ignoreClosed) continue;
        if (!adj.has(r.from)) adj.set(r.from, []);
        if (!adj.has(r.to)) adj.set(r.to, []);
        adj.get(r.from).push({ neighbor: r.to, route: r });
        adj.get(r.to).push({ neighbor: r.from, route: r });
      }
      while (visited.size < nodes.size) {
        let u = null;
        let best = Infinity;
        for (const [id, d] of dist.entries()) {
          if (!visited.has(id) && d < best) {
            best = d;
            u = id;
          }
        }
        if (u === null || best === Infinity) break;
        if (u === destinationId) break;
        visited.add(u);
        const uNode = nodes.get(u);
        const edges = adj.get(u) ?? [];
        for (const { neighbor, route } of edges) {
          if (visited.has(neighbor)) continue;
          const vNode = nodes.get(neighbor);
          const edgeTime = estimateSegmentSeconds(uNode, vNode, route, unlockedUpgrades);
          const alt = best + edgeTime;
          if (alt < (dist.get(neighbor) ?? Infinity)) {
            dist.set(neighbor, alt);
            prevNode.set(neighbor, u);
            prevRoute.set(neighbor, route.id);
          }
        }
      }
      if ((dist.get(destinationId) ?? Infinity) === Infinity) {
        return null;
      }
      const pathNodes = [];
      const routeIds = [];
      let curr = destinationId;
      while (curr) {
        pathNodes.unshift(curr);
        const rId = prevRoute.get(curr);
        if (rId) routeIds.unshift(rId);
        curr = prevNode.get(curr);
      }
      let hasBlizzard = false;
      let hasBandits = false;
      let lowStockStops = 0;
      for (const rId of routeIds) {
        const r = routes.get(rId);
        if (r?.blizzard) hasBlizzard = true;
        if (r?.bandits) hasBandits = true;
      }
      for (let i = 1; i < pathNodes.length - 1; i++) {
        const n = nodes.get(pathNodes[i]);
        if (n && n.kind === "site" && (!n.built || n.horses <= 0)) {
          lowStockStops++;
        }
      }
      return {
        nodes: pathNodes,
        routeIds,
        estimatedSec: dist.get(destinationId) ?? 0,
        hasBlizzard,
        hasBandits,
        lowStockStops
      };
    };
    const primary = runDijkstra(false);
    if (primary || !allowClosedFallback) return primary;
    return runDijkstra(true);
  }
  function estimateSegmentSeconds(fromNode, toNode, route, unlockedUpgrades) {
    let speed = 28;
    if (unlockedUpgrades.has("swift_steeds")) {
      speed *= 1.3;
    }
    const hasFreshStart = fromNode && (fromNode.kind === "hub" || fromNode.built && fromNode.horses > 0);
    if (hasFreshStart) {
      speed *= 1.85;
    } else {
      speed *= 0.62;
    }
    if (fromNode && fromNode.built && fromNode.durability < 40) {
      speed *= 0.78;
    }
    const wearFactor = 1 - route.wear / 100 * 0.35;
    speed *= wearFactor;
    if (route.blizzard) {
      speed *= unlockedUpgrades.has("winter_tack") ? 0.68 : 0.36;
    }
    const guarded = Boolean(fromNode?.reinforced || toNode?.reinforced);
    if (route.bandits && !guarded) {
      speed *= 0.6;
    }
    if (route.terrain === "mountain") speed *= 0.92;
    if (route.terrain === "desert") speed *= 0.95;
    if (toNode && toNode.built && toNode.horses > 0) {
      speed *= 1.06;
    }
    return route.distance / Math.max(6, speed);
  }

  // src/game/simulation.ts
  var YamSimulation = class extends eventemitter3_default {
    screen = "title";
    favor = 120;
    honor = 0;
    highScore = 0;
    lives = 3;
    // Imperial Seals
    era = 1;
    deliveries = 0;
    streak = 0;
    speedMultiplier = 1;
    paused = false;
    wizardPaused = false;
    tutorialStep = -1;
    // 0..3 when active, -1 when done/skipped
    seenWizards = /* @__PURE__ */ new Set();
    unlockedUpgrades = /* @__PURE__ */ new Set();
    nodes = /* @__PURE__ */ new Map();
    routes = /* @__PURE__ */ new Map();
    decrees = [];
    couriers = [];
    selectedNodeId = null;
    selectedRouteId = null;
    previewDecreeId = null;
    elapsedSec = 0;
    nextDecreeTimer = 6;
    nextHazardTimer = 18;
    fodderRegenTimer = 0;
    idCounter = 1;
    rngState = 1352;
    constructor() {
      super();
      this.initNetwork();
      this.spawnTitleDemoCouriers();
    }
    rand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967295;
    }
    initNetwork() {
      this.nodes.clear();
      this.routes.clear();
      for (const cfg of MAP_NODES) {
        const isHub = cfg.kind === "hub";
        this.nodes.set(cfg.id, {
          ...cfg,
          built: isHub,
          reinforced: false,
          horses: isHub ? 10 : 0,
          maxHorses: isHub ? 10 : 8,
          durability: 100
        });
      }
      for (const r of MAP_ROUTES) {
        this.routes.set(r.id, {
          ...r,
          wear: 0,
          blizzard: false,
          blizzardTimer: 0,
          bandits: false,
          banditTimer: 0,
          closed: false
        });
      }
    }
    spawnTitleDemoCouriers() {
      this.couriers = [];
      const demoPairs = [
        ["khanbaliq", "sarai"],
        ["sarai", "khanbaliq"],
        ["kashgar", "karakorum"]
      ];
      for (const [orig, dest] of demoPairs) {
        const res = findOptimalPath(orig, dest, this.nodes, this.routes, this.unlockedUpgrades);
        if (res && res.nodes.length >= 2) {
          const start = this.nodes.get(res.nodes[0]);
          this.couriers.push({
            id: `demo_${this.idCounter++}`,
            decreeId: "demo",
            path: res.nodes,
            segmentIndex: 0,
            segmentProgress: this.rand() * 0.6,
            x: start.x,
            y: start.y,
            angle: 0,
            freshHorse: true,
            stamina: 100,
            speedFactor: 1.5,
            trail: [],
            delayedByBandits: false
          });
        }
      }
    }
    startNewGame(withTutorial) {
      this.initNetwork();
      this.screen = "playing";
      this.favor = 120;
      this.honor = 0;
      this.lives = 3;
      this.era = 1;
      this.deliveries = 0;
      this.streak = 0;
      this.speedMultiplier = 1;
      this.paused = false;
      this.wizardPaused = false;
      this.seenWizards.clear();
      this.unlockedUpgrades.clear();
      this.decrees = [];
      this.couriers = [];
      this.selectedNodeId = null;
      this.selectedRouteId = null;
      this.previewDecreeId = null;
      this.elapsedSec = 0;
      this.fodderRegenTimer = 0;
      this.rngState = 1352;
      if (withTutorial) {
        this.tutorialStep = 0;
        this.nextDecreeTimer = 999;
        this.nextHazardTimer = 999;
        this.spawnSpecificDecree(
          "khanbaliq",
          "karakorum",
          "Imperial Relay Charter",
          "Deliver the founding relay decree from Khanbaliq to Karakorum.",
          90,
          45,
          25
        );
        this.selectedNodeId = "orkhon";
      } else {
        this.tutorialStep = -1;
        const orkhon = this.nodes.get("orkhon");
        if (orkhon) {
          orkhon.built = true;
          orkhon.horses = 6;
        }
        this.nextDecreeTimer = 4;
        this.nextHazardTimer = 16;
        this.spawnSpecificDecree(
          "khanbaliq",
          "karakorum",
          "Grain Relief Order",
          "Urgent harvest dispatch for the central steppe.",
          58,
          45,
          25
        );
        this.spawnSpecificDecree(
          "karakorum",
          "kashgar",
          "Silk Road Tariff Charter",
          "Updated caravan schedules for the Tarim Oasis.",
          68,
          55,
          30
        );
      }
      this.emit("stateChanged");
    }
    skipTutorial() {
      if (this.tutorialStep === -1) return;
      this.tutorialStep = -1;
      this.nextDecreeTimer = 5;
      this.nextHazardTimer = 14;
      this.emit("toast", "Tutorial skipped \u2014 full Eurasian relay active!", "info");
      this.emit("stateChanged");
    }
    restartTutorial() {
      this.startNewGame(true);
    }
    setSpeed(mult) {
      this.speedMultiplier = mult;
      this.paused = false;
      this.emit("stateChanged");
    }
    togglePause() {
      this.paused = !this.paused;
      this.emit("stateChanged");
    }
    setWizardPaused(flag) {
      this.wizardPaused = flag;
      this.emit("stateChanged");
    }
    selectNode(nodeId) {
      this.selectedNodeId = nodeId;
      this.selectedRouteId = null;
      this.emit("stateChanged");
    }
    selectRoute(routeId) {
      this.selectedRouteId = routeId;
      this.selectedNodeId = null;
      this.emit("stateChanged");
    }
    setPreviewDecree(decreeId) {
      this.previewDecreeId = decreeId;
    }
    getRouteBetween(a, b) {
      for (const r of this.routes.values()) {
        if (r.from === a && r.to === b || r.from === b && r.to === a) {
          return r;
        }
      }
      return void 0;
    }
    getPathForDecree(decree) {
      return findOptimalPath(
        decree.originId,
        decree.destinationId,
        this.nodes,
        this.routes,
        this.unlockedUpgrades
      );
    }
    buildStation(nodeId) {
      const node = this.nodes.get(nodeId);
      if (!node || node.kind !== "site" || node.built) return false;
      if (this.favor < COSTS.buildStation) {
        this.emit("toast", `Need ${COSTS.buildStation} Favor to build a station.`, "alert");
        return false;
      }
      this.favor -= COSTS.buildStation;
      node.built = true;
      node.horses = 6;
      node.maxHorses = 8;
      node.durability = 100;
      this.emit("stationBuilt", node);
      this.emit("floatingText", node.x, node.y - 26, "Station Built!", "#ffe294");
      this.emit("toast", `Remount Station built at ${node.name}!`, "success");
      if (this.tutorialStep === 0 && nodeId === "orkhon") {
        this.tutorialStep = 1;
        this.selectedNodeId = null;
      } else if (this.tutorialStep === 3 && (nodeId === "turpan" || nodeId === "dunhuang")) {
        this.finishTutorial();
      }
      this.emit("stateChanged");
      return true;
    }
    restockStation(nodeId) {
      const node = this.nodes.get(nodeId);
      if (!node || !node.built || node.horses >= node.maxHorses) return false;
      if (this.favor < COSTS.restockHorses) {
        this.emit("toast", `Need ${COSTS.restockHorses} Favor to restock horses & fodder.`, "alert");
        return false;
      }
      this.favor -= COSTS.restockHorses;
      node.horses = Math.min(node.maxHorses, node.horses + 5);
      this.emit("stationRestocked", node);
      this.emit("floatingText", node.x, node.y - 26, "+5 Horses & Fodder", "#69d884");
      if (this.tutorialStep === 2 && nodeId === "orkhon") {
        this.advanceToBlizzardTutorialStep();
      }
      this.emit("stateChanged");
      return true;
    }
    repairStation(nodeId) {
      const node = this.nodes.get(nodeId);
      if (!node || !node.built || node.durability >= 98) return false;
      if (this.favor < COSTS.repairStation) {
        this.emit("toast", `Need ${COSTS.repairStation} Favor to repair station.`, "alert");
        return false;
      }
      this.favor -= COSTS.repairStation;
      node.durability = 100;
      for (const r of this.routes.values()) {
        if (r.from === nodeId || r.to === nodeId) {
          r.wear = Math.max(0, r.wear - 35);
        }
      }
      this.emit("stationRestocked", node);
      this.emit("floatingText", node.x, node.y - 26, "Repaired 100%", "#57e0d2");
      this.emit("stateChanged");
      return true;
    }
    reinforceStation(nodeId) {
      const node = this.nodes.get(nodeId);
      if (!node || !node.built || node.reinforced) return false;
      if (this.favor < COSTS.reinforceStable) {
        this.emit("toast", `Need ${COSTS.reinforceStable} Favor for a Reinforced Stable.`, "alert");
        return false;
      }
      this.favor -= COSTS.reinforceStable;
      node.reinforced = true;
      node.maxHorses = 14;
      node.horses = Math.min(node.maxHorses, node.horses + 4);
      node.durability = 100;
      for (const r of this.routes.values()) {
        if ((r.from === nodeId || r.to === nodeId) && r.bandits) {
          r.bandits = false;
          r.banditTimer = 0;
        }
      }
      this.emit("upgradeBought", "swift_steeds");
      this.emit("floatingText", node.x, node.y - 28, "Reinforced Stable!", "#ffe294");
      this.emit("toast", `${node.name} fortified! Guards now repel bandits on adjacent routes.`, "success");
      this.emit("stateChanged");
      return true;
    }
    toggleRouteClosed(routeId) {
      const route = this.routes.get(routeId);
      if (!route) return false;
      route.closed = !route.closed;
      this.emit(
        "toast",
        route.closed ? "Route closed \u2014 couriers will automatically detour!" : "Route reopened for imperial couriers.",
        "info"
      );
      if (this.tutorialStep === 3 && route.id === "r_ka_al" && route.closed) {
        this.finishTutorial();
      }
      this.emit("stateChanged");
      return true;
    }
    repairRoute(routeId) {
      const route = this.routes.get(routeId);
      if (!route || route.wear < 10) return false;
      if (this.favor < COSTS.repairRoute) {
        this.emit("toast", `Need ${COSTS.repairRoute} Favor to repair trail wear.`, "alert");
        return false;
      }
      this.favor -= COSTS.repairRoute;
      route.wear = 0;
      const from = this.nodes.get(route.from);
      const to = this.nodes.get(route.to);
      this.emit("floatingText", (from.x + to.x) / 2, (from.y + to.y) / 2, "Trail Repaired", "#57e0d2");
      this.emit("stateChanged");
      return true;
    }
    buyUpgrade(id) {
      if (this.unlockedUpgrades.has(id)) return false;
      const cfg = UPGRADES.find((u) => u.id === id);
      if (!cfg) return false;
      if (this.honor < cfg.honorReq || this.favor < cfg.favorCost) return false;
      this.favor -= cfg.favorCost;
      this.unlockedUpgrades.add(id);
      this.emit("upgradeBought", id);
      this.emit("toast", `Unlocked: ${cfg.name}!`, "success");
      this.emit("stateChanged");
      return true;
    }
    dispatchDecree(decreeId) {
      const decree = this.decrees.find((d) => d.id === decreeId && d.status === "pending");
      if (!decree) return false;
      const pathRes = this.getPathForDecree(decree);
      if (!pathRes || pathRes.nodes.length < 2) {
        this.emit("toast", "No open route available! Reopen a pass to dispatch.", "alert");
        return false;
      }
      const startNode = this.nodes.get(pathRes.nodes[0]);
      const courier = {
        id: `c_${this.idCounter++}`,
        decreeId: decree.id,
        path: pathRes.nodes,
        segmentIndex: 0,
        segmentProgress: 0,
        x: startNode.x,
        y: startNode.y,
        angle: 0,
        freshHorse: true,
        stamina: this.unlockedUpgrades.has("golden_paiza") ? 120 : 100,
        speedFactor: 1.85,
        trail: [{ x: startNode.x, y: startNode.y }],
        delayedByBandits: false
      };
      decree.status = "dispatched";
      decree.courierId = courier.id;
      this.couriers.push(courier);
      this.previewDecreeId = null;
      this.emit("courierDispatched", decree, courier);
      if (this.tutorialStep === 1) {
        const orkhon = this.nodes.get("orkhon");
        if (orkhon && orkhon.horses > 4) {
          orkhon.horses = 4;
        }
        this.tutorialStep = 2;
        this.selectedNodeId = "orkhon";
      }
      this.emit("stateChanged");
      return true;
    }
    advanceToBlizzardTutorialStep() {
      this.tutorialStep = 3;
      const pass = this.routes.get("r_ka_al");
      if (pass) {
        pass.blizzard = true;
        pass.blizzardTimer = 55;
      }
      const pass2 = this.routes.get("r_al_ir");
      if (pass2) {
        pass2.blizzard = true;
        pass2.blizzardTimer = 55;
      }
      this.spawnSpecificDecree(
        "karakorum",
        "kashgar",
        "Winter Pass Detour",
        "Route this urgent dispatch around the Altai blizzard!",
        85,
        55,
        30
      );
      this.selectedNodeId = "turpan";
      this.triggerWizardOnce("blizzard");
    }
    finishTutorial() {
      this.tutorialStep = -1;
      this.nextDecreeTimer = 6;
      this.nextHazardTimer = 16;
      this.favor += 30;
      this.emit("toast", "Tutorial complete! +30 Imperial Favor bonus \u2014 Eurasia awaits!", "success");
      this.emit("stateChanged");
    }
    triggerWizardOnce(topic) {
      if (this.seenWizards.has(topic)) return;
      this.seenWizards.add(topic);
      this.wizardPaused = true;
      this.emit("wizardPrompt", topic);
    }
    spawnSpecificDecree(originId, destinationId, title, flavor, deadlineSec, favorReward, honorReward) {
      this.decrees.push({
        id: `d_${this.idCounter++}`,
        title,
        flavor,
        originId,
        destinationId,
        deadlineSec,
        remainingSec: deadlineSec,
        favorReward,
        honorReward,
        status: "pending",
        courierId: null
      });
    }
    spawnRandomDecree() {
      if (this.decrees.filter((d) => d.status === "pending" || d.status === "dispatched").length >= 4) {
        return;
      }
      const hubs = ["khanbaliq", "karakorum", "kashgar", "samarkand", "sarai"];
      const pool = this.era === 1 ? hubs.slice(0, 4) : hubs;
      const originId = pool[Math.floor(this.rand() * pool.length)];
      const others = pool.filter((h) => h !== originId);
      const destinationId = others[Math.floor(this.rand() * others.length)];
      const path = findOptimalPath(
        originId,
        destinationId,
        this.nodes,
        this.routes,
        this.unlockedUpgrades
      );
      const est = path ? path.estimatedSec : 24;
      const deadlineSec = Math.round(Math.max(36, est * 2.15 + 14 - Math.min(8, this.era * 1.5)));
      const tpl = DECREE_TEMPLATES[Math.floor(this.rand() * DECREE_TEMPLATES.length)];
      const hops = path ? path.nodes.length - 1 : 3;
      const favorReward = 30 + hops * 9;
      const honorReward = 18 + hops * 6;
      this.spawnSpecificDecree(
        originId,
        destinationId,
        tpl.title,
        tpl.flavor,
        deadlineSec,
        favorReward,
        honorReward
      );
      this.emit("toast", `New Decree: ${tpl.title}`, "info");
    }
    triggerRandomHazard() {
      const roll = this.rand();
      if (roll < 0.55) {
        const mountainRoutes = [...this.routes.values()].filter(
          (r) => r.terrain === "mountain" && !r.blizzard
        );
        if (mountainRoutes.length > 0) {
          const pick = mountainRoutes[Math.floor(this.rand() * mountainRoutes.length)];
          pick.blizzard = true;
          pick.blizzardTimer = 32 + this.rand() * 14;
          this.emit("hazardTriggered", "blizzard", pick.id);
          this.emit("toast", "Blizzard warning on northern mountain pass!", "alert");
          this.triggerWizardOnce("blizzard");
          return;
        }
      }
      const unguarded = [...this.routes.values()].filter((r) => {
        if (r.bandits || r.blizzard) return false;
        const a = this.nodes.get(r.from);
        const b = this.nodes.get(r.to);
        return !a?.reinforced && !b?.reinforced;
      });
      if (unguarded.length > 0) {
        const pick = unguarded[Math.floor(this.rand() * unguarded.length)];
        pick.bandits = true;
        pick.banditTimer = 36 + this.rand() * 12;
        this.emit("hazardTriggered", "bandits", pick.id);
        this.emit("toast", "Bandit raid spotted on an unguarded route!", "alert");
        this.triggerWizardOnce("bandits");
      }
    }
    step(rawDt) {
      const dt = Math.min(rawDt, 0.1);
      if (this.screen === "title") {
        this.stepDemoCouriers(dt);
        return;
      }
      if (this.screen !== "playing" || this.paused || this.wizardPaused) {
        return;
      }
      const simDt = dt * this.speedMultiplier;
      this.elapsedSec += simDt;
      if (this.unlockedUpgrades.has("fodder_caravans")) {
        this.fodderRegenTimer += simDt;
        if (this.fodderRegenTimer >= 18) {
          this.fodderRegenTimer = 0;
          for (const n of this.nodes.values()) {
            if (n.built && n.horses < n.maxHorses) {
              n.horses = Math.min(n.maxHorses, n.horses + 1);
            }
          }
        }
      }
      for (const r of this.routes.values()) {
        if (r.blizzard) {
          r.blizzardTimer -= simDt;
          if (r.blizzardTimer <= 0) {
            r.blizzard = false;
            r.blizzardTimer = 0;
          }
        }
        if (r.bandits) {
          r.banditTimer -= simDt;
          if (r.banditTimer <= 0) {
            r.bandits = false;
            r.banditTimer = 0;
          }
        }
      }
      if (this.tutorialStep === -1) {
        this.nextDecreeTimer -= simDt;
        if (this.nextDecreeTimer <= 0) {
          this.spawnRandomDecree();
          this.nextDecreeTimer = Math.max(9, 17 - this.era * 1.4);
        }
        this.nextHazardTimer -= simDt;
        if (this.nextHazardTimer <= 0) {
          this.triggerRandomHazard();
          this.nextHazardTimer = Math.max(15, 25 - this.era * 1.5);
        }
      }
      for (const d of this.decrees) {
        if (d.status !== "pending" && d.status !== "dispatched") continue;
        if (this.tutorialStep === 0 || this.tutorialStep === 1) continue;
        d.remainingSec -= simDt;
        if (d.remainingSec <= 0) {
          d.remainingSec = 0;
          d.status = "expired";
          this.streak = 0;
          this.lives -= 1;
          if (d.courierId) {
            this.couriers = this.couriers.filter((c) => c.id !== d.courierId);
          }
          this.emit("toast", `Decree "${d.title}" missed deadline! -1 Imperial Seal`, "alert");
          this.emit("hazardTriggered", "wear", d.originId);
          if (this.lives <= 0) {
            this.screen = "gameover";
            this.highScore = Math.max(this.highScore, this.honor);
            this.emit("gameOver", "All Imperial Seals were lost to overdue decrees.");
            this.emit("stateChanged");
            return;
          }
        }
      }
      this.decrees = this.decrees.filter(
        (d) => d.status === "pending" || d.status === "dispatched"
      );
      const arrivedCourierIds = /* @__PURE__ */ new Set();
      for (const c of this.couriers) {
        const fromId = c.path[c.segmentIndex];
        const toId = c.path[c.segmentIndex + 1];
        const fromNode = this.nodes.get(fromId);
        const toNode = this.nodes.get(toId);
        const route = this.getRouteBetween(fromId, toId);
        if (!fromNode || !toNode || !route) {
          arrivedCourierIds.add(c.id);
          continue;
        }
        let speed = 28;
        if (this.unlockedUpgrades.has("swift_steeds")) speed *= 1.3;
        speed *= c.freshHorse ? 1.85 : 0.62;
        if (route.blizzard) {
          speed *= this.unlockedUpgrades.has("winter_tack") ? 0.68 : 0.36;
        }
        speed *= 1 - route.wear / 100 * 0.35;
        const guarded = fromNode.reinforced || toNode.reinforced;
        if (route.bandits && !guarded && !c.delayedByBandits && c.segmentProgress >= 0.45) {
          c.delayedByBandits = true;
          const stolen = Math.min(this.favor, 12);
          this.favor -= stolen;
          c.freshHorse = false;
          this.emit("floatingText", c.x, c.y - 24, `Bandit Ambush! -${stolen} Favor`, "#e45858");
          this.emit("toast", "A courier was ambushed by bandits! Reinforce nearby stables.", "alert");
          this.emit("hazardTriggered", "bandits", route.id);
        }
        c.speedFactor = speed / 28;
        c.segmentProgress += speed * simDt / route.distance;
        const t = Math.min(1, c.segmentProgress);
        c.x = fromNode.x + (toNode.x - fromNode.x) * t;
        c.y = fromNode.y + (toNode.y - fromNode.y) * t;
        c.angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
        c.trail.push({ x: c.x, y: c.y });
        if (c.trail.length > 22) c.trail.shift();
        if (c.segmentProgress >= 1) {
          route.wear = Math.min(100, route.wear + (route.terrain === "mountain" ? 9 : 6));
          c.segmentIndex += 1;
          c.segmentProgress = 0;
          c.delayedByBandits = false;
          if (c.segmentIndex >= c.path.length - 1) {
            arrivedCourierIds.add(c.id);
            const decree = this.decrees.find((d) => d.id === c.decreeId);
            if (decree && decree.status === "dispatched") {
              decree.status = "delivered";
              this.deliveries += 1;
              this.streak += 1;
              const paizaMult = this.unlockedUpgrades.has("golden_paiza") ? 1.25 : 1;
              const streakBonus = Math.min(20, (this.streak - 1) * 4);
              const favorGain = Math.round((decree.favorReward + streakBonus) * paizaMult);
              const honorGain = Math.round((decree.honorReward + Math.floor(streakBonus / 2)) * paizaMult);
              this.favor += favorGain;
              this.honor += honorGain;
              this.highScore = Math.max(this.highScore, this.honor);
              const nextEra = 1 + Math.floor(this.deliveries / 4);
              if (nextEra > this.era) {
                this.era = nextEra;
                this.emit("toast", `Imperial Relay reached Era ${this.era}!`, "success");
              }
              if (this.honor >= 40 && this.tutorialStep === -1) {
                this.triggerWizardOnce("upgrades");
              }
              this.emit("courierArrived", decree, c, toNode.x, toNode.y);
              this.emit(
                "floatingText",
                toNode.x,
                toNode.y - 30,
                `+${favorGain} Favor  +${honorGain} Honor`,
                "#ffe294"
              );
            }
          } else {
            const stopNode = this.nodes.get(c.path[c.segmentIndex]);
            if (stopNode) {
              if (stopNode.built && stopNode.horses > 0) {
                if (stopNode.kind === "site") {
                  stopNode.horses -= 1;
                  const wearAmt = stopNode.reinforced ? 5 : 11;
                  stopNode.durability = Math.max(15, stopNode.durability - wearAmt);
                  if (stopNode.durability <= 65 && this.tutorialStep === -1) {
                    this.triggerWizardOnce("wear");
                  }
                }
                c.freshHorse = true;
                c.stamina = 100;
                this.emit("floatingText", stopNode.x, stopNode.y - 22, "Fresh Horse!", "#57e0d2");
              } else {
                c.freshHorse = false;
                c.stamina = 35;
                this.emit("floatingText", stopNode.x, stopNode.y - 22, "Fatigued!", "#e45858");
              }
            }
          }
        }
      }
      if (arrivedCourierIds.size > 0) {
        this.couriers = this.couriers.filter((c) => !arrivedCourierIds.has(c.id));
      }
      this.emit("stateChanged");
    }
    stepDemoCouriers(dt) {
      for (const c of this.couriers) {
        const fromId = c.path[c.segmentIndex];
        const toId = c.path[c.segmentIndex + 1];
        const fromNode = this.nodes.get(fromId);
        const toNode = this.nodes.get(toId);
        const route = this.getRouteBetween(fromId, toId);
        if (!fromNode || !toNode || !route) continue;
        c.segmentProgress += 54 * dt / route.distance;
        const t = Math.min(1, c.segmentProgress);
        c.x = fromNode.x + (toNode.x - fromNode.x) * t;
        c.y = fromNode.y + (toNode.y - fromNode.y) * t;
        c.angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
        c.trail.push({ x: c.x, y: c.y });
        if (c.trail.length > 22) c.trail.shift();
        if (c.segmentProgress >= 1) {
          c.segmentIndex += 1;
          c.segmentProgress = 0;
          if (c.segmentIndex >= c.path.length - 1) {
            c.path.reverse();
            c.segmentIndex = 0;
            c.trail = [];
          }
        }
      }
    }
    getCurrentTutorialStep() {
      if (this.tutorialStep < 0 || this.tutorialStep >= TUTORIAL_STEPS.length) return null;
      return TUTORIAL_STEPS[this.tutorialStep];
    }
    getSnapshot() {
      const builtStations = [...this.nodes.values()].filter(
        (n) => n.kind === "site" && n.built
      ).length;
      const sel = this.selectedNodeId ? this.nodes.get(this.selectedNodeId) : null;
      return {
        screen: this.screen,
        score: this.honor,
        favor: this.favor,
        honor: this.honor,
        lives: this.lives,
        era: this.era,
        deliveries: this.deliveries,
        streak: this.streak,
        speedMultiplier: this.speedMultiplier,
        paused: this.paused || this.wizardPaused,
        tutorialStep: this.tutorialStep,
        activeDecrees: this.decrees.filter((d) => d.status === "pending" || d.status === "dispatched").length,
        activeCouriers: this.couriers.length,
        builtStations,
        highScore: this.highScore,
        player: {
          x: sel ? sel.x : 1200,
          y: sel ? sel.y : 560,
          selectedNodeId: this.selectedNodeId,
          selectedRouteId: this.selectedRouteId
        }
      };
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    audio;
    getScene;
    topHud = document.getElementById("top-hud");
    favorEl = document.getElementById("hud-favor");
    honorEl = document.getElementById("hud-honor");
    sealsEl = document.getElementById("hud-seals");
    eraEl = document.getElementById("hud-era");
    btnPause = document.getElementById("btn-pause");
    btnSpeed1 = document.getElementById("btn-speed-1");
    btnSpeed2 = document.getElementById("btn-speed-2");
    btnUpgrades = document.getElementById("btn-upgrades");
    btnGlossary = document.getElementById("btn-glossary");
    btnResetCam = document.getElementById("btn-reset-cam");
    btnMute = document.getElementById("btn-mute");
    tutBanner = document.getElementById("tutorial-banner");
    tutStepTag = document.getElementById("tut-step-tag");
    tutTitle = document.getElementById("tut-title");
    tutBody = document.getElementById("tut-body");
    btnTutSkip = document.getElementById("btn-tut-skip");
    inspPanel = document.getElementById("inspector-panel");
    inspTitle = document.getElementById("insp-title");
    inspSub = document.getElementById("insp-sub");
    inspMetrics = document.getElementById("insp-metrics");
    inspActions = document.getElementById("insp-actions");
    inspTip = document.getElementById("insp-tip");
    decreesPanel = document.getElementById("decrees-panel");
    decreesCount = document.getElementById("decrees-count");
    decreesList = document.getElementById("decrees-list");
    titleOverlay = document.getElementById("title-overlay");
    titleHighscore = document.getElementById("title-highscore");
    wizardModal = document.getElementById("wizard-modal");
    wizKicker = document.getElementById("wiz-kicker");
    wizTitle = document.getElementById("wiz-title");
    wizBody = document.getElementById("wiz-body");
    wizRealworld = document.getElementById("wiz-realworld");
    upgradesModal = document.getElementById("upgrades-modal");
    upgradesList = document.getElementById("upgrades-list");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryList = document.getElementById("glossary-list");
    gameoverModal = document.getElementById("gameover-modal");
    goSummary = document.getElementById("go-summary");
    goStats = document.getElementById("go-stats");
    toastContainer = document.getElementById("toast-container");
    vocabTooltip = document.getElementById("vocab-tooltip");
    vtipTitle = document.getElementById("vtip-title");
    vtipBody = document.getElementById("vtip-body");
    lastUiRenderMs = 0;
    constructor(sim, audio, getScene) {
      this.sim = sim;
      this.audio = audio;
      this.getScene = getScene;
      this.populateGlossary();
      this.bindControls();
      this.bindSimEvents();
      this.render();
    }
    bindControls() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click");
        this.sim.startNewGame(true);
        this.render(true);
      });
      document.getElementById("btn-start-freeplay").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click");
        this.sim.startNewGame(false);
        this.render(true);
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.togglePause();
      });
      this.btnSpeed1.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.setSpeed(1);
      });
      this.btnSpeed2.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.setSpeed(2);
      });
      this.btnUpgrades.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.openUpgradesModal();
      });
      document.getElementById("btn-upgrades-close").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.upgradesModal.classList.remove("visible");
        this.sim.setWizardPaused(false);
      });
      this.btnGlossary.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.setWizardPaused(true);
        this.glossaryModal.classList.add("visible");
      });
      document.getElementById("btn-glossary-close").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.glossaryModal.classList.remove("visible");
        this.sim.setWizardPaused(false);
      });
      document.getElementById("btn-replay-tutorial").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.glossaryModal.classList.remove("visible");
        this.sim.restartTutorial();
        this.render(true);
      });
      this.btnResetCam.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.getScene()?.resetCameraView();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      this.btnTutSkip.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.skipTutorial();
      });
      document.getElementById("btn-insp-close").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.selectNode(null);
      });
      document.getElementById("btn-wiz-continue").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.wizardModal.classList.remove("visible");
        this.sim.setWizardPaused(false);
      });
      document.getElementById("btn-play-again").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.gameoverModal.classList.remove("visible");
        this.sim.startNewGame(false);
        this.render(true);
      });
      document.addEventListener("click", (ev) => {
        const target = ev.target;
        const chip = target?.closest(".vocab-term");
        if (chip) {
          ev.stopPropagation();
          this.showVocabTooltip(chip.dataset.term ?? "", chip);
          return;
        }
        if (!target?.closest("#vocab-tooltip")) {
          this.vocabTooltip.classList.remove("visible");
        }
      });
      window.addEventListener("keydown", (ev) => {
        if (this.sim.screen !== "playing") return;
        if (ev.code === "Space") {
          ev.preventDefault();
          this.sim.togglePause();
        } else if (ev.key === "1") {
          this.sim.setSpeed(1);
        } else if (ev.key === "2") {
          this.sim.setSpeed(2);
        } else if (ev.key === "Escape") {
          this.sim.selectNode(null);
          this.vocabTooltip.classList.remove("visible");
        }
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("toast", (msg, kind) => {
        const el = document.createElement("div");
        el.className = `toast ${kind}`;
        el.textContent = msg;
        this.toastContainer.appendChild(el);
        window.setTimeout(() => el.remove(), 3200);
      });
      this.sim.on("courierArrived", () => {
        this.audio.playSfx("bell_arrival", 0.85);
      });
      this.sim.on("courierDispatched", () => {
        this.audio.playSfx("dispatch", 0.72);
      });
      this.sim.on("stationBuilt", () => {
        this.audio.playSfx("build", 0.75);
      });
      this.sim.on("stationRestocked", () => {
        this.audio.playSfx("restock", 0.7);
      });
      this.sim.on("upgradeBought", () => {
        this.audio.playSfx("upgrade", 0.8);
      });
      this.sim.on("hazardTriggered", () => {
        this.audio.playSfx("alert", 0.65);
      });
      this.sim.on("wizardPrompt", (topic) => {
        this.showWizard(topic);
      });
      this.sim.on("gameOver", (reason) => {
        this.goSummary.textContent = reason;
        this.goStats.innerHTML = `
        <div class="metric-box"><div class="metric-label">Final Honor</div><div class="metric-val">${this.sim.honor}</div></div>
        <div class="metric-box"><div class="metric-label">Best Honor</div><div class="metric-val">${this.sim.highScore}</div></div>
        <div class="metric-box"><div class="metric-label">Deliveries</div><div class="metric-val">${this.sim.deliveries}</div></div>
        <div class="metric-box"><div class="metric-label">Network Era</div><div class="metric-val">Era ${this.sim.era}</div></div>
      `;
        this.gameoverModal.classList.add("visible");
      });
    }
    populateGlossary() {
      this.glossaryList.innerHTML = VOCAB_TERMS.map(
        (t) => `
      <div class="glossary-item">
        <div class="glossary-term-name">${t.term}</div>
        <p class="glossary-term-def">${t.definition}</p>
      </div>
    `
      ).join("");
    }
    showVocabTooltip(termId, anchor) {
      const entry = VOCAB_TERMS.find((t) => t.id === termId);
      if (!entry) return;
      this.vtipTitle.textContent = entry.term;
      this.vtipBody.textContent = entry.definition;
      this.vocabTooltip.classList.add("visible");
      const rect = anchor.getBoundingClientRect();
      const tipRect = this.vocabTooltip.getBoundingClientRect();
      let left = rect.left + rect.width / 2 - tipRect.width / 2;
      let top = rect.bottom + 8;
      left = Math.max(10, Math.min(window.innerWidth - tipRect.width - 10, left));
      if (top + tipRect.height > window.innerHeight - 10) {
        top = Math.max(10, rect.top - tipRect.height - 8);
      }
      this.vocabTooltip.style.left = `${left}px`;
      this.vocabTooltip.style.top = `${top}px`;
    }
    showWizard(topic) {
      const data = WIZARD_TOPICS[topic];
      if (!data) return;
      this.wizKicker.textContent = data.kicker;
      this.wizTitle.textContent = data.title;
      this.wizBody.innerHTML = data.bodyHtml;
      this.wizRealworld.textContent = data.realWorld;
      this.wizardModal.classList.add("visible");
    }
    openUpgradesModal() {
      this.sim.setWizardPaused(true);
      this.upgradesList.innerHTML = "";
      for (const u of UPGRADES) {
        const owned = this.sim.unlockedUpgrades.has(u.id);
        const canHonor = this.sim.honor >= u.honorReq;
        const canFavor = this.sim.favor >= u.favorCost;
        const item = document.createElement("div");
        item.className = "upgrade-item";
        item.innerHTML = `
        <div class="upgrade-top">
          <span class="upgrade-name">${u.name}</span>
          <span style="font-family: SpaceMono, monospace; font-size: 12px; color: ${owned ? "#69d884" : "#f0c25b"}">
            ${owned ? "UNLOCKED" : `${u.favorCost} Favor \u2022 ${u.honorReq} Honor`}
          </span>
        </div>
        <p class="upgrade-desc">${u.description}<br/><span style="color:#57e0d2">Real-world link:</span> ${u.realWorldNote}</p>
      `;
        if (!owned) {
          const btn = document.createElement("button");
          btn.className = "btn primary";
          btn.style.width = "100%";
          btn.disabled = !(canHonor && canFavor);
          btn.textContent = !canHonor ? `Requires ${u.honorReq} Honor` : !canFavor ? `Need ${u.favorCost} Favor` : `Unlock (${u.favorCost} Favor)`;
          btn.addEventListener("click", () => {
            if (this.sim.buyUpgrade(u.id)) {
              this.openUpgradesModal();
            }
          });
          item.appendChild(btn);
        }
        this.upgradesList.appendChild(item);
      }
      this.upgradesModal.classList.add("visible");
    }
    render(force = false) {
      const now = performance.now();
      if (!force && now - this.lastUiRenderMs < 110) return;
      this.lastUiRenderMs = now;
      const isTitle = this.sim.screen === "title";
      this.titleOverlay.classList.toggle("visible", isTitle);
      this.topHud.style.display = isTitle ? "none" : "flex";
      this.topHud.style.opacity = isTitle ? "0" : "1";
      this.topHud.style.pointerEvents = isTitle ? "none" : "";
      this.decreesPanel.style.display = isTitle ? "none" : "flex";
      if (this.sim.highScore > 0) {
        this.titleHighscore.textContent = `Best Imperial Honor Record: ${this.sim.highScore}`;
      }
      this.favorEl.textContent = String(this.sim.favor);
      this.honorEl.textContent = String(this.sim.honor);
      this.sealsEl.textContent = "\u2666".repeat(Math.max(0, this.sim.lives)) + "\u2662".repeat(Math.max(0, 3 - this.sim.lives));
      this.eraEl.textContent = String(this.sim.era);
      this.btnPause.textContent = this.sim.paused ? "\u25B6 Play" : "\u23F8 Pause";
      this.btnPause.classList.toggle("active-toggle", this.sim.paused);
      this.btnSpeed1.classList.toggle("active-toggle", !this.sim.paused && this.sim.speedMultiplier === 1);
      this.btnSpeed2.classList.toggle("active-toggle", !this.sim.paused && this.sim.speedMultiplier === 2);
      this.btnMute.textContent = this.audio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
      const hasAffordableUpgrade = UPGRADES.some(
        (u) => !this.sim.unlockedUpgrades.has(u.id) && this.sim.honor >= u.honorReq && this.sim.favor >= u.favorCost
      );
      this.btnUpgrades.innerHTML = hasAffordableUpgrade ? '<span class="badge-dot"></span> \u2605 Upgrades' : "\u2605 Upgrades";
      const tut = this.sim.getCurrentTutorialStep();
      if (tut && this.sim.screen === "playing") {
        this.tutBanner.classList.add("visible");
        this.tutStepTag.textContent = tut.tag;
        this.tutTitle.textContent = tut.title;
        if (this.tutBody.innerHTML !== tut.bodyHtml) {
          this.tutBody.innerHTML = tut.bodyHtml;
        }
      } else {
        this.tutBanner.classList.remove("visible");
      }
      this.renderInspector();
      this.renderDecrees();
    }
    renderInspector() {
      if (this.sim.screen !== "playing") {
        this.inspPanel.classList.remove("visible");
        return;
      }
      if (this.sim.selectedNodeId) {
        const node = this.sim.nodes.get(this.sim.selectedNodeId);
        if (node) {
          this.renderNodeInspector(node);
          return;
        }
      }
      if (this.sim.selectedRouteId) {
        const route = this.sim.routes.get(this.sim.selectedRouteId);
        if (route) {
          this.renderRouteInspector(route);
          return;
        }
      }
      this.inspPanel.classList.remove("visible");
    }
    renderNodeInspector(node) {
      this.inspPanel.classList.add("visible");
      this.inspTitle.textContent = node.name;
      this.inspSub.textContent = node.kind === "hub" ? `${node.region} \u2022 Imperial Capital Hub` : node.built ? `${node.region} \u2022 ${node.reinforced ? "Reinforced Stable" : "\xD6rt\xF6\xF6 Remount Station"}` : `${node.region} \u2022 Empty ${node.terrain.toUpperCase()} Build Site`;
      this.inspMetrics.innerHTML = "";
      this.inspActions.innerHTML = "";
      if (node.kind === "hub") {
        this.inspMetrics.innerHTML = `
        <div class="metric-box"><div class="metric-label">Fresh Horses</div><div class="metric-val">Unlimited</div></div>
        <div class="metric-box"><div class="metric-label">Role</div><div class="metric-val">Decree Hub</div></div>
      `;
        this.inspTip.textContent = node.description;
        return;
      }
      if (!node.built) {
        this.inspMetrics.innerHTML = `
        <div class="metric-box"><div class="metric-label">Terrain</div><div class="metric-val">${node.terrain}</div></div>
        <div class="metric-box"><div class="metric-label">Build Cost</div><div class="metric-val">${COSTS.buildStation} Favor</div></div>
      `;
        const buildBtn = document.createElement("button");
        buildBtn.className = "btn primary";
        buildBtn.disabled = this.sim.favor < COSTS.buildStation;
        buildBtn.innerHTML = `<span>Build Remount Station</span><span>${COSTS.buildStation} Favor</span>`;
        buildBtn.addEventListener("click", () => this.sim.buildStation(node.id));
        this.inspActions.appendChild(buildBtn);
        this.inspTip.textContent = "Placing a station here lets couriers swap to fresh horses for a 2\xD7 speed boost.";
        return;
      }
      const stockPct = Math.round(node.horses / node.maxHorses * 100);
      const durPct = Math.round(node.durability);
      this.inspMetrics.innerHTML = `
      <div class="metric-box">
        <div class="metric-label">Horses &amp; Fodder</div>
        <div class="metric-val">${node.horses} / ${node.maxHorses}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${stockPct}%;background:${stockPct > 35 ? "#69d884" : "#e45858"}"></div></div>
      </div>
      <div class="metric-box">
        <div class="metric-label">Station Durability</div>
        <div class="metric-val">${durPct}%</div>
        <div class="bar-track"><div class="bar-fill" style="width:${durPct}%;background:${durPct > 50 ? "#57e0d2" : "#f0c25b"}"></div></div>
      </div>
    `;
      const restockBtn = document.createElement("button");
      restockBtn.className = "btn primary";
      restockBtn.disabled = node.horses >= node.maxHorses || this.sim.favor < COSTS.restockHorses;
      restockBtn.innerHTML = `<span>Restock Horses &amp; Fodder (+5)</span><span>${COSTS.restockHorses} Favor</span>`;
      restockBtn.addEventListener("click", () => this.sim.restockStation(node.id));
      this.inspActions.appendChild(restockBtn);
      if (node.durability < 98) {
        const repBtn = document.createElement("button");
        repBtn.className = "btn";
        repBtn.disabled = this.sim.favor < COSTS.repairStation;
        repBtn.innerHTML = `<span>Repair Station &amp; Trails</span><span>${COSTS.repairStation} Favor</span>`;
        repBtn.addEventListener("click", () => this.sim.repairStation(node.id));
        this.inspActions.appendChild(repBtn);
      }
      if (!node.reinforced) {
        const reinfBtn = document.createElement("button");
        reinfBtn.className = "btn";
        reinfBtn.disabled = this.sim.favor < COSTS.reinforceStable;
        reinfBtn.innerHTML = `<span>Upgrade: Reinforced Stable</span><span>${COSTS.reinforceStable} Favor</span>`;
        reinfBtn.addEventListener("click", () => this.sim.reinforceStation(node.id));
        this.inspActions.appendChild(reinfBtn);
      }
      this.inspTip.textContent = node.reinforced ? "Fortified with watchtower guards! Adjacent routes are protected from bandit raids and wear 50% slower." : "Keep horses stocked so passing couriers never fatigue. Upgrade to a Reinforced Stable to repel bandits.";
    }
    renderRouteInspector(route) {
      const a = this.sim.nodes.get(route.from);
      const b = this.sim.nodes.get(route.to);
      this.inspPanel.classList.add("visible");
      this.inspTitle.textContent = `${a.name} \u2194 ${b.name}`;
      this.inspSub.textContent = `${route.terrain.toUpperCase()} Trail \u2022 ${route.distance} li`;
      const hazardLabel = route.blizzard ? "BLIZZARD" : route.bandits ? "BANDIT RAID" : route.closed ? "CLOSED" : "CLEAR";
      this.inspMetrics.innerHTML = `
      <div class="metric-box"><div class="metric-label">Status</div><div class="metric-val" style="color:${route.blizzard ? "#7cc7ff" : route.bandits ? "#e45858" : "#69d884"}">${hazardLabel}</div></div>
      <div class="metric-box"><div class="metric-label">Terrain Wear</div><div class="metric-val">${Math.round(route.wear)}%</div></div>
    `;
      this.inspActions.innerHTML = "";
      const toggleBtn = document.createElement("button");
      toggleBtn.className = route.closed ? "btn primary" : "btn danger";
      toggleBtn.innerHTML = route.closed ? "<span>Reopen Pass for Couriers</span><span>FREE</span>" : "<span>Close Pass (Force Reroute)</span><span>FREE</span>";
      toggleBtn.addEventListener("click", () => this.sim.toggleRouteClosed(route.id));
      this.inspActions.appendChild(toggleBtn);
      if (route.wear >= 15) {
        const repBtn = document.createElement("button");
        repBtn.className = "btn";
        repBtn.disabled = this.sim.favor < COSTS.repairRoute;
        repBtn.innerHTML = `<span>Repair Trail Wear</span><span>${COSTS.repairRoute} Favor</span>`;
        repBtn.addEventListener("click", () => this.sim.repairRoute(route.id));
        this.inspActions.appendChild(repBtn);
      }
      this.inspTip.textContent = route.blizzard ? "Winter blizzard cuts speed severely. Close this pass to route couriers through southern oases!" : route.bandits ? "Bandits patrol this stretch. Reinforce either endpoint station to drive them away." : "Close hazardous passes anytime to redirect couriers onto safer alternate routes.";
    }
    renderDecrees() {
      const active = this.sim.decrees.filter(
        (d) => d.status === "pending" || d.status === "dispatched"
      );
      this.decreesCount.textContent = `${active.length} Active`;
      this.decreesList.innerHTML = "";
      if (active.length === 0) {
        const empty = document.createElement("div");
        empty.className = "decree-card";
        empty.innerHTML = '<div class="decree-route" style="color:var(--parchment-muted)">Awaiting next Imperial Decree...</div>';
        this.decreesList.appendChild(empty);
        return;
      }
      for (const d of active) {
        const orig = this.sim.nodes.get(d.originId);
        const dest = this.sim.nodes.get(d.destinationId);
        const pct = Math.max(0, Math.min(100, d.remainingSec / d.deadlineSec * 100));
        const urgent = d.remainingSec < 16;
        const card = document.createElement("div");
        card.className = `decree-card${urgent ? " urgent" : ""}`;
        card.addEventListener("mouseenter", () => this.sim.setPreviewDecree(d.id));
        card.addEventListener("mouseleave", () => this.sim.setPreviewDecree(null));
        const pathInfo = this.sim.getPathForDecree(d);
        const warnTag = pathInfo?.hasBlizzard ? " \u2744 Blizzard" : pathInfo?.hasBandits ? " \u2694 Bandits" : "";
        card.innerHTML = `
        <div class="decree-top">
          <span class="decree-title">${d.title}</span>
          <span class="decree-timer${urgent ? " urgent" : ""}">${Math.ceil(d.remainingSec)}s</span>
        </div>
        <div class="decree-route">${orig.name} \u2192 ${dest.name}<span style="color:#7cc7ff;font-size:12px">${warnTag}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${urgent ? "#e45858" : "#f0c25b"}"></div></div>
      `;
        const meta = document.createElement("div");
        meta.className = "decree-meta";
        meta.innerHTML = `<span class="decree-reward">+${d.favorReward} Favor \u2022 +${d.honorReward} Honor</span>`;
        if (d.status === "pending") {
          const btn = document.createElement("button");
          btn.className = "btn primary";
          btn.style.minHeight = "34px";
          btn.style.padding = "5px 12px";
          btn.style.fontSize = "13px";
          btn.textContent = "Dispatch Courier";
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.sim.dispatchDecree(d.id);
          });
          meta.appendChild(btn);
        } else {
          const pill = document.createElement("span");
          pill.className = "decree-status-pill";
          pill.textContent = "IN TRANSIT";
          meta.appendChild(pill);
        }
        card.appendChild(meta);
        this.decreesList.appendChild(card);
      }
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
    const sim = new YamSimulation();
    const audio = new RelayAudio();
    void audio.preload();
    const savedHigh = await loadState("yam_high_score", 0);
    if (Number.isFinite(savedHigh) && savedHigh > 0) {
      sim.highScore = savedHigh;
    }
    const mapScene = new MapScene();
    mapScene.setSimulation(sim);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#0b111d",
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
    const hud = new HudController(sim, audio, () => mapScene);
    sim.on("courierArrived", () => {
      void saveState("yam_high_score", sim.highScore);
    });
    registerAutoSave(() => ({ yam_high_score: sim.highScore }), { intervalMs: 15e3 });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const stepDt = 1 / 30;
        let remaining = Math.max(0, seconds);
        while (remaining > 0) {
          const dt = Math.min(stepDt, remaining);
          sim.step(dt);
          remaining -= dt;
        }
        hud.render(true);
      },
      pause() {
        sim.paused = true;
        hud.render(true);
      },
      resume() {
        sim.paused = false;
        sim.wizardPaused = false;
        hud.render(true);
      },
      startGame(withTutorial = true) {
        audio.unlockAndStartBgm();
        sim.startNewGame(withTutorial);
        hud.render(true);
      },
      dispatchFirstDecree() {
        const pending = sim.decrees.find((d) => d.status === "pending");
        if (!pending) return false;
        const ok = sim.dispatchDecree(pending.id);
        hud.render(true);
        return ok;
      },
      buildStation(nodeId) {
        const ok = sim.buildStation(nodeId);
        hud.render(true);
        return ok;
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUhkbXNocS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2dhbWUvYXVkaW8udHMiLCAiLi4vc3JjL2dhbWUvTWFwU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvbmV0d29ya0RhdGEudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZ2FtZS9wYXRoZmluZGluZy50cyIsICIuLi9zcmMvZ2FtZS9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgUmVsYXlBdWRpbyB9IGZyb20gJy4vZ2FtZS9hdWRpbyc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vZ2FtZS9NYXBTY2VuZSc7XG5pbXBvcnQgeyBZYW1TaW11bGF0aW9uIH0gZnJvbSAnLi9nYW1lL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvSHVkQ29udHJvbGxlcic7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gRW5zdXJlIG9mZmxpbmUgT0ZMIGZvbnRzIGFyZSByZWFkeSBiZWZvcmUgcmVuZGVyaW5nIENhbnZhcy9QaGFzZXIgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQ29udGludWUgd2l0aCBmYWxsYmFjayBzZXJpZiBpZiBmb250IEFQSSBpcyB1bmF2YWlsYWJsZVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBZYW1TaW11bGF0aW9uKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IFJlbGF5QXVkaW8oKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgLy8gSHlkcmF0ZSBwZXJzaXN0ZW50IGhpZ2ggc2NvcmVcbiAgY29uc3Qgc2F2ZWRIaWdoID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oJ3lhbV9oaWdoX3Njb3JlJywgMCk7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUoc2F2ZWRIaWdoKSAmJiBzYXZlZEhpZ2ggPiAwKSB7XG4gICAgc2ltLmhpZ2hTY29yZSA9IHNhdmVkSGlnaDtcbiAgfVxuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLnNldFNpbXVsYXRpb24oc2ltKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLXJvb3QnLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMGIxMTFkJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBhdWRpbywgKCkgPT4gbWFwU2NlbmUpO1xuXG4gIC8vIFBlcnNpc3QgaGlnaCBzY29yZSBvbiBkZWxpdmVyaWVzICYgYXV0by1zYXZlXG4gIHNpbS5vbignY291cmllckFycml2ZWQnLCAoKSA9PiB7XG4gICAgdm9pZCBzYXZlU3RhdGUoJ3lhbV9oaWdoX3Njb3JlJywgc2ltLmhpZ2hTY29yZSk7XG4gIH0pO1xuICByZWdpc3RlckF1dG9TYXZlKCgpID0+ICh7IHlhbV9oaWdoX3Njb3JlOiBzaW0uaGlnaFNjb3JlIH0pLCB7IGludGVydmFsTXM6IDE1MDAwIH0pO1xuXG4gIC8vIEV4cG9zZSB0eXBlZCB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGRldGVybWluaXN0aWMgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBEdCA9IDEgLyAzMDtcbiAgICAgIGxldCByZW1haW5pbmcgPSBNYXRoLm1heCgwLCBzZWNvbmRzKTtcbiAgICAgIHdoaWxlIChyZW1haW5pbmcgPiAwKSB7XG4gICAgICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oc3RlcER0LCByZW1haW5pbmcpO1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICAgIHJlbWFpbmluZyAtPSBkdDtcbiAgICAgIH1cbiAgICAgIGh1ZC5yZW5kZXIodHJ1ZSk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICAgICAgaHVkLnJlbmRlcih0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHNpbS53aXphcmRQYXVzZWQgPSBmYWxzZTtcbiAgICAgIGh1ZC5yZW5kZXIodHJ1ZSk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUod2l0aFR1dG9yaWFsID0gdHJ1ZSkge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUod2l0aFR1dG9yaWFsKTtcbiAgICAgIGh1ZC5yZW5kZXIodHJ1ZSk7XG4gICAgfSxcbiAgICBkaXNwYXRjaEZpcnN0RGVjcmVlKCkge1xuICAgICAgY29uc3QgcGVuZGluZyA9IHNpbS5kZWNyZWVzLmZpbmQoKGQpID0+IGQuc3RhdHVzID09PSAncGVuZGluZycpO1xuICAgICAgaWYgKCFwZW5kaW5nKSByZXR1cm4gZmFsc2U7XG4gICAgICBjb25zdCBvayA9IHNpbS5kaXNwYXRjaERlY3JlZShwZW5kaW5nLmlkKTtcbiAgICAgIGh1ZC5yZW5kZXIodHJ1ZSk7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgICBidWlsZFN0YXRpb24obm9kZUlkOiBzdHJpbmcpIHtcbiAgICAgIGNvbnN0IG9rID0gc2ltLmJ1aWxkU3RhdGlvbihub2RlSWQpO1xuICAgICAgaHVkLnJlbmRlcih0cnVlKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnYmVsbF9hcnJpdmFsJ1xuICB8ICdkaXNwYXRjaCdcbiAgfCAnYnVpbGQnXG4gIHwgJ3Jlc3RvY2snXG4gIHwgJ3VwZ3JhZGUnXG4gIHwgJ2FsZXJ0J1xuICB8ICdjbGljayc7XG5cbmV4cG9ydCBjbGFzcyBSZWxheUF1ZGlvIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAneWFtX3JlbGF5X211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNjAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgYmdtX3N0ZXBwZTogJ2Fzc2V0cy9hdWRpby9iZ21fc3RlcHBlLm1wMycsXG4gICAgICBiZWxsX2Fycml2YWw6ICdhc3NldHMvYXVkaW8vc2Z4X2JlbGxfYXJyaXZhbC53YXYnLFxuICAgICAgZGlzcGF0Y2g6ICdhc3NldHMvYXVkaW8vc2Z4X2Rpc3BhdGNoLndhdicsXG4gICAgICBidWlsZDogJ2Fzc2V0cy9hdWRpby9zZnhfYnVpbGQud2F2JyxcbiAgICAgIHJlc3RvY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3Jlc3RvY2sud2F2JyxcbiAgICAgIHVwZ3JhZGU6ICdhc3NldHMvYXVkaW8vc2Z4X3VwZ3JhZGUud2F2JyxcbiAgICAgIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGVydC53YXYnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbV9zdGVwcGUnLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNzIpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoa2V5LCB7IHZvbHVtZSwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbmV4dCA9IHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIG5leHQ7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IE1BUF9IRUlHSFQsIE1BUF9XSURUSCB9IGZyb20gJy4uL2RhdGEvbmV0d29ya0RhdGEnO1xuaW1wb3J0IHR5cGUgeyBNYXBOb2RlU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgdHlwZSB7IFlhbVNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuXG5pbnRlcmZhY2UgTm9kZVZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGF0dXNCYXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbn1cblxuaW50ZXJmYWNlIENvdXJpZXJWaXN1YWwge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgZ2xvdzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBZYW1TaW11bGF0aW9uO1xuICBwcml2YXRlIHJvdXRlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdHJhaWxHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmeEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG5vZGVWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIE5vZGVWaXN1YWw+KCk7XG4gIHByaXZhdGUgY291cmllclZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgQ291cmllclZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBiYW5kaXRJY29ucyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG5cbiAgcHJpdmF0ZSBpc0RyYWdnaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ01vdmVkID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WCA9IDA7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WSA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSBjYW1TdGFydFkgPSAwO1xuICBwcml2YXRlIHB1bHNlVGltZSA9IDA7XG5cbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uRmxvYXRpbmdUZXh0Qm91bmQ/OiAoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvbkFycml2YWxCb3VuZD86IChkZWNyZWU6IHVua25vd24sIGNvdXJpZXI6IHVua25vd24sIHg6IG51bWJlciwgeTogbnVtYmVyKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHNldFNpbXVsYXRpb24oc2ltOiBZYW1TaW11bGF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2V1cmFzaWFfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9ldXJhc2lhX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NpdHlfaHViJywgJ2Fzc2V0cy9zcHJpdGVzL2NpdHlfaHViLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RhdGlvbl9iYXNpYycsICdhc3NldHMvc3ByaXRlcy9zdGF0aW9uX2Jhc2ljLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RhdGlvbl9yZWluZm9yY2VkJywgJ2Fzc2V0cy9zcHJpdGVzL3N0YXRpb25fcmVpbmZvcmNlZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvdXJpZXJfcmlkZXInLCAnYXNzZXRzL3Nwcml0ZXMvY291cmllcl9yaWRlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JhbmRpdF9jYW1wJywgJ2Fzc2V0cy9zcHJpdGVzL2JhbmRpdF9jYW1wLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLm5vZGVWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5jb3VyaWVyVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuYmFuZGl0SWNvbnMuY2xlYXIoKTtcbiAgICB0aGlzLnB1bHNlVGltZSA9IDA7XG4gICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmRyYWdTdGFydFggPSAwO1xuICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IDA7XG4gICAgdGhpcy5jYW1TdGFydFggPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRZID0gMDtcblxuICAgIC8vIDEuIEJhY2tncm91bmQgTWFwXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5pbWFnZShNQVBfV0lEVEggLyAyLCBNQVBfSEVJR0hUIC8gMiwgJ2V1cmFzaWFfbWFwJyk7XG4gICAgYmcuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBHcmFwaGljcyBMYXllcnNcbiAgICB0aGlzLnJvdXRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuICAgIHRoaXMudHJhaWxHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTUpO1xuICAgIHRoaXMuZnhHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjUpO1xuXG4gICAgLy8gMy4gTm9kZSBTcHJpdGVzICYgTGFiZWxzXG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMuc2ltLm5vZGVzLnZhbHVlcygpKSB7XG4gICAgICB0aGlzLmNyZWF0ZU5vZGVWaXN1YWwobm9kZSk7XG4gICAgfVxuXG4gICAgLy8gNC4gQmFuZGl0IEFtYnVzaCBJY29ucyAob25lIHJldXNhYmxlIHNwcml0ZSBwZXIgcm91dGUsIGhpZGRlbiB1bnRpbCBhY3RpdmUpXG4gICAgZm9yIChjb25zdCByb3V0ZSBvZiB0aGlzLnNpbS5yb3V0ZXMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnNpbS5ub2Rlcy5nZXQocm91dGUuZnJvbSkhO1xuICAgICAgY29uc3QgYiA9IHRoaXMuc2ltLm5vZGVzLmdldChyb3V0ZS50bykhO1xuICAgICAgY29uc3QgaWNvbiA9IHRoaXMuYWRkLmltYWdlKChhLnggKyBiLngpIC8gMiwgKGEueSArIGIueSkgLyAyLCAnYmFuZGl0X2NhbXAnKTtcbiAgICAgIGljb24uc2V0U2NhbGUoMC4xOCkuc2V0RGVwdGgoMTgpLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy5iYW5kaXRJY29ucy5zZXQocm91dGUuaWQsIGljb24pO1xuICAgIH1cblxuICAgIC8vIDUuIENhbWVyYSAmIFJlc3BvbnNpdmUgRnJhbWluZ1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygxNDAsIDEyMCwgTUFQX1dJRFRIIC0gMjQwLCBNQVBfSEVJR0hUIC0gMTYwKTtcbiAgICB0aGlzLnJlc2V0Q2FtZXJhVmlldygpO1xuXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKCkgPT4gdGhpcy5yZXNldENhbWVyYVZpZXcoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgLy8gNi4gQ2FtZXJhIFBhbiwgWm9vbSAmIFJvdXRlL05vZGUgUGlja2luZ1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IHBvaW50ZXIueTtcbiAgICAgIHRoaXMuY2FtU3RhcnRYID0gdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWDtcbiAgICAgIHRoaXMuY2FtU3RhcnRZID0gdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJtb3ZlJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuaXNEcmFnZ2luZyB8fCAhcG9pbnRlci5pc0Rvd24pIHJldHVybjtcbiAgICAgIGNvbnN0IGR4ID0gcG9pbnRlci54IC0gdGhpcy5kcmFnU3RhcnRYO1xuICAgICAgY29uc3QgZHkgPSBwb2ludGVyLnkgLSB0aGlzLmRyYWdTdGFydFk7XG4gICAgICBpZiAoTWF0aC5oeXBvdChkeCwgZHkpID4gNykge1xuICAgICAgICB0aGlzLmRyYWdNb3ZlZCA9IHRydWU7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5kcmFnTW92ZWQpIHtcbiAgICAgICAgY29uc3QgeiA9IHRoaXMuY2FtZXJhcy5tYWluLnpvb207XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFggPSB0aGlzLmNhbVN0YXJ0WCAtIGR4IC8gejtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWSA9IHRoaXMuY2FtU3RhcnRZIC0gZHkgLyB6O1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBjb25zdCB3YXNEcmFnID0gdGhpcy5kcmFnTW92ZWQ7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ01vdmVkID0gZmFsc2U7XG4gICAgICBpZiAoIXdhc0RyYWcgJiYgdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5oYW5kbGVNYXBUYXAocG9pbnRlci53b3JsZFgsIHBvaW50ZXIud29ybGRZKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oXG4gICAgICAnd2hlZWwnLFxuICAgICAgKF9wb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlciwgX29ianM6IHVua25vd24sIF9keDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgICAgICBjb25zdCBuZXh0Wm9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKGNhbS56b29tIC0gZHkgKiAwLjAwMDgsIDAuNTIsIDEuODUpO1xuICAgICAgICBjYW0uc2V0Wm9vbShuZXh0Wm9vbSk7XG4gICAgICB9XG4gICAgKTtcblxuICAgIC8vIDcuIFNpbXVsYXRpb24gVkZYIExpc3RlbmVyc1xuICAgIHRoaXMub25GbG9hdGluZ1RleHRCb3VuZCA9ICh4LCB5LCB0ZXh0LCBjb2xvcikgPT4ge1xuICAgICAgY29uc3QgZnQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCh4LCB5LCB0ZXh0LCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yLFxuICAgICAgICAgIHN0cm9rZTogJyMwOTBlMTgnLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCg0MCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBmdCxcbiAgICAgICAgeTogeSAtIDQyLFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgZHVyYXRpb246IDEzNTAsXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gZnQuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfTtcbiAgICB0aGlzLnNpbS5vbignZmxvYXRpbmdUZXh0JywgdGhpcy5vbkZsb2F0aW5nVGV4dEJvdW5kKTtcblxuICAgIHRoaXMub25BcnJpdmFsQm91bmQgPSAoX2QsIF9jLCB4LCB5KSA9PiB7XG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKHgsIHksIDE2LCAweGZmZTI5NCwgMC4zOCkuc2V0RGVwdGgoMzUpO1xuICAgICAgcmluZy5zZXRTdHJva2VTdHlsZSgzLCAweDU3ZTBkMiwgMC45NSk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiByaW5nLFxuICAgICAgICBzY2FsZTogMy40LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgZHVyYXRpb246IDc1MCxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaW5nLmRlc3Ryb3koKSxcbiAgICAgIH0pO1xuICAgIH07XG4gICAgdGhpcy5zaW0ub24oJ2NvdXJpZXJBcnJpdmVkJywgdGhpcy5vbkFycml2YWxCb3VuZCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLm9uUmVzaXplQm91bmQpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgICAgaWYgKHRoaXMub25GbG9hdGluZ1RleHRCb3VuZCkgdGhpcy5zaW0ub2ZmKCdmbG9hdGluZ1RleHQnLCB0aGlzLm9uRmxvYXRpbmdUZXh0Qm91bmQpO1xuICAgICAgaWYgKHRoaXMub25BcnJpdmFsQm91bmQpIHRoaXMuc2ltLm9mZignY291cmllckFycml2ZWQnLCB0aGlzLm9uQXJyaXZhbEJvdW5kKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldENhbWVyYVZpZXcoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmNhbWVyYXM/Lm1haW4pIHJldHVybjtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIEZyYW1lIHRoZSBhY3RpdmUgRXVyYXNpYW4gY29ycmlkb3IgKHg6IDQ0MC4uMTc2MCwgeTogMzEwLi43OTApXG4gICAgY29uc3QgY29ycmlkb3JXID0gMTM2MDtcbiAgICBjb25zdCBjb3JyaWRvckggPSA1NDA7XG4gICAgY29uc3Qgem9vbVggPSB2dyAvIGNvcnJpZG9yVztcbiAgICBjb25zdCB6b29tWSA9IHZoIC8gY29ycmlkb3JIO1xuICAgIGNvbnN0IHRhcmdldFpvb20gPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbih6b29tWCwgem9vbVkpICogMC45NiwgMC40MiwgMS4zNSk7XG5cbiAgICBjYW0uc2V0Wm9vbSh0YXJnZXRab29tKTtcbiAgICBjYW0uY2VudGVyT24oMTEyNSwgNTU1KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTm9kZVZpc3VhbChub2RlOiBNYXBOb2RlU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIobm9kZS54LCBub2RlLnkpLnNldERlcHRoKDEyKTtcbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCBpc0h1YiA9IG5vZGUua2luZCA9PT0gJ2h1Yic7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgaXNIdWIgPyAnY2l0eV9odWInIDogJ3N0YXRpb25fYmFzaWMnKTtcbiAgICBzcHJpdGUuc2V0U2NhbGUoaXNIdWIgPyAwLjI3IDogMC4yMSk7XG4gICAgc3ByaXRlLnNldFZpc2libGUoaXNIdWIgfHwgbm9kZS5idWlsdCk7XG5cbiAgICBjb25zdCBzdGF0dXNCYXIgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuXG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgaXNIdWIgPyA0MiA6IDM0LCBub2RlLm5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBpc0h1YiA/ICcxN3B4JyA6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBpc0h1YiA/ICcjZmZlMjk0JyA6ICcjZThkZWM4JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxMSwgMTcsIDI5LCAwLjc4KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcblxuICAgIGNvbnRhaW5lci5hZGQoW3JpbmcsIHNwcml0ZSwgc3RhdHVzQmFyLCBsYWJlbF0pO1xuICAgIHRoaXMubm9kZVZpc3VhbHMuc2V0KG5vZGUuaWQsIHsgY29udGFpbmVyLCBzcHJpdGUsIHJpbmcsIGxhYmVsLCBzdGF0dXNCYXIgfSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZU1hcFRhcCh3eDogbnVtYmVyLCB3eTogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gMS4gQ2hlY2sgbm9kZXMgZmlyc3QgKGdlbmVyb3VzIHRhcCByYWRpdXMgZm9yIHRvdWNoICYgbW91c2UpXG4gICAgbGV0IGNsb3Nlc3ROb2RlOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSA0ODtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zaW0ubm9kZXMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KHd4IC0gbm9kZS54LCB3eSAtIG5vZGUueSk7XG4gICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgY2xvc2VzdE5vZGUgPSBub2RlLmlkO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoY2xvc2VzdE5vZGUpIHtcbiAgICAgIHRoaXMuc2ltLnNlbGVjdE5vZGUoY2xvc2VzdE5vZGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDIuIENoZWNrIHJvdXRlIG1pZHBvaW50cyAvIHNlZ21lbnRzXG4gICAgbGV0IGNsb3Nlc3RSb3V0ZTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3RSb3V0ZURpc3QgPSAyNjtcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5zaW0ucm91dGVzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5zaW0ubm9kZXMuZ2V0KHIuZnJvbSkhO1xuICAgICAgY29uc3QgYiA9IHRoaXMuc2ltLm5vZGVzLmdldChyLnRvKSE7XG4gICAgICBjb25zdCBkID0gcG9pbnRUb1NlZ21lbnREaXN0KHd4LCB3eSwgYS54LCBhLnksIGIueCwgYi55KTtcbiAgICAgIGlmIChkIDwgYmVzdFJvdXRlRGlzdCkge1xuICAgICAgICBiZXN0Um91dGVEaXN0ID0gZDtcbiAgICAgICAgY2xvc2VzdFJvdXRlID0gci5pZDtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGNsb3Nlc3RSb3V0ZSkge1xuICAgICAgdGhpcy5zaW0uc2VsZWN0Um91dGUoY2xvc2VzdFJvdXRlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnNpbS5zZWxlY3ROb2RlKG51bGwpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBkZWx0YSAvIDEwMDA7XG4gICAgdGhpcy5wdWxzZVRpbWUgKz0gZHQ7XG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG5cbiAgICB0aGlzLnJlbmRlclJvdXRlcygpO1xuICAgIHRoaXMucmVuZGVyTm9kZXMoKTtcbiAgICB0aGlzLnJlbmRlckNvdXJpZXJzKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclJvdXRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5yb3V0ZUdyYXBoaWNzO1xuICAgIGNvbnN0IGZ4ID0gdGhpcy5meEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcbiAgICBmeC5jbGVhcigpO1xuXG4gICAgLy8gUHJldmlldyBwYXRoIGlmIGhvdmVyaW5nL3NlbGVjdGluZyBhIGRlY3JlZVxuICAgIGNvbnN0IHByZXZpZXdSb3V0ZUlkcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIGlmICh0aGlzLnNpbS5wcmV2aWV3RGVjcmVlSWQpIHtcbiAgICAgIGNvbnN0IGRlYyA9IHRoaXMuc2ltLmRlY3JlZXMuZmluZCgoZCkgPT4gZC5pZCA9PT0gdGhpcy5zaW0ucHJldmlld0RlY3JlZUlkKTtcbiAgICAgIGlmIChkZWMpIHtcbiAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0uZ2V0UGF0aEZvckRlY3JlZShkZWMpO1xuICAgICAgICBpZiAocmVzKSB7XG4gICAgICAgICAgZm9yIChjb25zdCBpZCBvZiByZXMucm91dGVJZHMpIHByZXZpZXdSb3V0ZUlkcy5hZGQoaWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDQuMik7XG5cbiAgICBmb3IgKGNvbnN0IHJvdXRlIG9mIHRoaXMuc2ltLnJvdXRlcy52YWx1ZXMoKSkge1xuICAgICAgY29uc3QgYSA9IHRoaXMuc2ltLm5vZGVzLmdldChyb3V0ZS5mcm9tKSE7XG4gICAgICBjb25zdCBiID0gdGhpcy5zaW0ubm9kZXMuZ2V0KHJvdXRlLnRvKSE7XG5cbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSB0aGlzLnNpbS5zZWxlY3RlZFJvdXRlSWQgPT09IHJvdXRlLmlkO1xuICAgICAgY29uc3QgaXNQcmV2aWV3ID0gcHJldmlld1JvdXRlSWRzLmhhcyhyb3V0ZS5pZCk7XG4gICAgICBjb25zdCBib3RoU3RvY2tlZCA9XG4gICAgICAgIChhLmtpbmQgPT09ICdodWInIHx8IChhLmJ1aWx0ICYmIGEuaG9yc2VzID4gMCkpICYmXG4gICAgICAgIChiLmtpbmQgPT09ICdodWInIHx8IChiLmJ1aWx0ICYmIGIuaG9yc2VzID4gMCkpO1xuXG4gICAgICBsZXQgY29sb3IgPSAweDhlN2M1ODtcbiAgICAgIGxldCBhbHBoYSA9IDAuNTI7XG4gICAgICBsZXQgd2lkdGggPSAzO1xuXG4gICAgICBpZiAocm91dGUuY2xvc2VkKSB7XG4gICAgICAgIGNvbG9yID0gMHg1YzY2Nzg7XG4gICAgICAgIGFscGhhID0gMC4zNTtcbiAgICAgICAgd2lkdGggPSAyLjU7XG4gICAgICB9IGVsc2UgaWYgKHJvdXRlLmJsaXp6YXJkKSB7XG4gICAgICAgIGNvbG9yID0gMHg3Y2M3ZmY7XG4gICAgICAgIGFscGhhID0gMC43MiArIHB1bHNlICogMC4yNTtcbiAgICAgICAgd2lkdGggPSA1O1xuICAgICAgfSBlbHNlIGlmIChyb3V0ZS5iYW5kaXRzKSB7XG4gICAgICAgIGNvbG9yID0gMHhlNDU4NTg7XG4gICAgICAgIGFscGhhID0gMC43ICsgcHVsc2UgKiAwLjI1O1xuICAgICAgICB3aWR0aCA9IDQuNTtcbiAgICAgIH0gZWxzZSBpZiAoYm90aFN0b2NrZWQpIHtcbiAgICAgICAgY29sb3IgPSAweGYwYzI1YjtcbiAgICAgICAgYWxwaGEgPSAwLjc4O1xuICAgICAgICB3aWR0aCA9IDQuMjtcbiAgICAgIH0gZWxzZSBpZiAocm91dGUud2VhciA+IDQ1KSB7XG4gICAgICAgIGNvbG9yID0gMHhkOTg2NDM7XG4gICAgICAgIGFscGhhID0gMC42NTtcbiAgICAgICAgd2lkdGggPSAzLjI7XG4gICAgICB9XG5cbiAgICAgIGlmIChpc1ByZXZpZXcpIHtcbiAgICAgICAgZy5saW5lU3R5bGUoOSwgMHg1N2UwZDIsIDAuMjYgKyBwdWxzZSAqIDAuMTYpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICAgIGcubGluZVRvKGIueCwgYi55KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICAgIGNvbG9yID0gMHg1N2UwZDI7XG4gICAgICAgIGFscGhhID0gMC45NTtcbiAgICAgICAgd2lkdGggPSA0LjU7XG4gICAgICB9IGVsc2UgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgICAgZy5saW5lU3R5bGUoOSwgMHhmZmUyOTQsIDAuMzIpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICAgIGcubGluZVRvKGIueCwgYi55KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFN1YnRsZSBkYXJrIGJhY2tpbmcgZm9yIGhpZ2ggY29udHJhc3Qgb3ZlciBtYXAgdGVycmFpblxuICAgICAgZy5saW5lU3R5bGUod2lkdGggKyAyLjUsIDB4MDkwZTE4LCAwLjU1KTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICBnLmxpbmVUbyhiLngsIGIueSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgZy5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgZy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIEJsaXp6YXJkIHNub3cgcGFydGljbGVzIGFsb25nIGFmZmVjdGVkIHJvdXRlXG4gICAgICBpZiAocm91dGUuYmxpenphcmQpIHtcbiAgICAgICAgY29uc3QgbXggPSAoYS54ICsgYi54KSAvIDI7XG4gICAgICAgIGNvbnN0IG15ID0gKGEueSArIGIueSkgLyAyO1xuICAgICAgICBmeC5maWxsU3R5bGUoMHhkOGYxZmYsIDAuNzUpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykge1xuICAgICAgICAgIGNvbnN0IGFuZyA9IHRoaXMucHVsc2VUaW1lICogMi4yICsgaSAqIDEuMDU7XG4gICAgICAgICAgY29uc3QgcmFkID0gMTQgKyAoaSAlIDMpICogMTA7XG4gICAgICAgICAgZnguZmlsbENpcmNsZShteCArIE1hdGguY29zKGFuZykgKiByYWQsIG15ICsgTWF0aC5zaW4oYW5nKSAqIHJhZCAqIDAuNywgMi42KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBCYW5kaXQgY2FtcCBzcHJpdGUgdG9nZ2xlXG4gICAgICBjb25zdCBiYW5kaXRTcHJpdGUgPSB0aGlzLmJhbmRpdEljb25zLmdldChyb3V0ZS5pZCk7XG4gICAgICBpZiAoYmFuZGl0U3ByaXRlKSB7XG4gICAgICAgIGJhbmRpdFNwcml0ZS5zZXRWaXNpYmxlKHJvdXRlLmJhbmRpdHMpO1xuICAgICAgICBpZiAocm91dGUuYmFuZGl0cykge1xuICAgICAgICAgIGJhbmRpdFNwcml0ZS5zZXRTY2FsZSgwLjE3ICsgcHVsc2UgKiAwLjAyKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBDbG9zZWQgcGFzcyBYIG1hcmtlclxuICAgICAgaWYgKHJvdXRlLmNsb3NlZCkge1xuICAgICAgICBjb25zdCBteCA9IChhLnggKyBiLngpIC8gMjtcbiAgICAgICAgY29uc3QgbXkgPSAoYS55ICsgYi55KSAvIDI7XG4gICAgICAgIGZ4LmxpbmVTdHlsZSgzLjUsIDB4ZTQ1ODU4LCAwLjkpO1xuICAgICAgICBmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgZngubW92ZVRvKG14IC0gOCwgbXkgLSA4KTtcbiAgICAgICAgZngubGluZVRvKG14ICsgOCwgbXkgKyA4KTtcbiAgICAgICAgZngubW92ZVRvKG14ICsgOCwgbXkgLSA4KTtcbiAgICAgICAgZngubGluZVRvKG14IC0gOCwgbXkgKyA4KTtcbiAgICAgICAgZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTm9kZXMoKTogdm9pZCB7XG4gICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDUpO1xuICAgIGNvbnN0IHR1dFN0ZXAgPSB0aGlzLnNpbS5nZXRDdXJyZW50VHV0b3JpYWxTdGVwKCk7XG5cbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zaW0ubm9kZXMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMubm9kZVZpc3VhbHMuZ2V0KG5vZGUuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gdGhpcy5zaW0uc2VsZWN0ZWROb2RlSWQgPT09IG5vZGUuaWQ7XG4gICAgICBjb25zdCBpc1R1dG9yaWFsVGFyZ2V0ID0gdHV0U3RlcD8uaGlnaGxpZ2h0Tm9kZUlkID09PSBub2RlLmlkO1xuXG4gICAgICAvLyBTcHJpdGUgdGV4dHVyZSAmIHZpc2liaWxpdHlcbiAgICAgIGlmIChub2RlLmtpbmQgPT09ICdodWInKSB7XG4gICAgICAgIHZpcy5zcHJpdGUuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAobm9kZS5idWlsdCkge1xuICAgICAgICBjb25zdCB0YXJnZXRUZXggPSBub2RlLnJlaW5mb3JjZWQgPyAnc3RhdGlvbl9yZWluZm9yY2VkJyA6ICdzdGF0aW9uX2Jhc2ljJztcbiAgICAgICAgaWYgKHZpcy5zcHJpdGUudGV4dHVyZS5rZXkgIT09IHRhcmdldFRleCkge1xuICAgICAgICAgIHZpcy5zcHJpdGUuc2V0VGV4dHVyZSh0YXJnZXRUZXgpO1xuICAgICAgICB9XG4gICAgICAgIHZpcy5zcHJpdGUuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRTY2FsZShub2RlLnJlaW5mb3JjZWQgPyAwLjIzIDogMC4yMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuc3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuXG4gICAgICAvLyBOb2RlIEdsb3cgUmluZ1xuICAgICAgY29uc3QgciA9IHZpcy5yaW5nO1xuICAgICAgci5jbGVhcigpO1xuXG4gICAgICBpZiAoaXNUdXRvcmlhbFRhcmdldCkge1xuICAgICAgICByLmxpbmVTdHlsZSg0LCAweDU3ZTBkMiwgMC42NSArIHB1bHNlICogMC4zNSk7XG4gICAgICAgIHIuc3Ryb2tlQ2lyY2xlKDAsIDAsIDM2ICsgcHVsc2UgKiA4KTtcbiAgICAgIH1cblxuICAgICAgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgICAgci5saW5lU3R5bGUoMy41LCAweGZmZTI5NCwgMC45NSk7XG4gICAgICAgIHIuc3Ryb2tlQ2lyY2xlKDAsIDAsIG5vZGUua2luZCA9PT0gJ2h1YicgPyA0MCA6IDMyKTtcbiAgICAgIH1cblxuICAgICAgaWYgKG5vZGUua2luZCA9PT0gJ2h1YicpIHtcbiAgICAgICAgci5maWxsU3R5bGUoMHhmMGMyNWIsIDAuMTYgKyBwdWxzZSAqIDAuMDgpO1xuICAgICAgICByLmZpbGxDaXJjbGUoMCwgMCwgMzgpO1xuICAgICAgfSBlbHNlIGlmIChub2RlLmJ1aWx0KSB7XG4gICAgICAgIGNvbnN0IHJpbmdDb2xvciA9XG4gICAgICAgICAgbm9kZS5ob3JzZXMgPD0gMSA/IDB4ZTQ1ODU4IDogbm9kZS5yZWluZm9yY2VkID8gMHg1N2UwZDIgOiAweGYwYzI1YjtcbiAgICAgICAgci5maWxsU3R5bGUocmluZ0NvbG9yLCAwLjE2ICsgcHVsc2UgKiAwLjA4KTtcbiAgICAgICAgci5maWxsQ2lyY2xlKDAsIDAsIDMwKTtcbiAgICAgICAgci5saW5lU3R5bGUoMiwgcmluZ0NvbG9yLCAwLjcyKTtcbiAgICAgICAgci5zdHJva2VDaXJjbGUoMCwgMCwgMjgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gRW1wdHkgYnVpbGQgc2l0ZSB3YXlwb2ludFxuICAgICAgICByLmZpbGxTdHlsZSgweDEzMWMyZSwgMC44NSk7XG4gICAgICAgIHIuZmlsbENpcmNsZSgwLCAwLCAxNCk7XG4gICAgICAgIHIubGluZVN0eWxlKDIuMiwgMHhmMGMyNWIsIDAuNTUgKyBwdWxzZSAqIDAuMyk7XG4gICAgICAgIHIuc3Ryb2tlQ2lyY2xlKDAsIDAsIDE0KTtcbiAgICAgICAgci5maWxsU3R5bGUoMHhmZmUyOTQsIDAuODUpO1xuICAgICAgICByLmZpbGxDaXJjbGUoMCwgMCwgMy41KTtcbiAgICAgIH1cblxuICAgICAgLy8gTWluaSBob3JzZS9mb2RkZXIgJiBkdXJhYmlsaXR5IGJhciBmb3IgYnVpbHQgc2l0ZXNcbiAgICAgIGNvbnN0IHNiID0gdmlzLnN0YXR1c0JhcjtcbiAgICAgIHNiLmNsZWFyKCk7XG4gICAgICBpZiAobm9kZS5raW5kID09PSAnc2l0ZScgJiYgbm9kZS5idWlsdCkge1xuICAgICAgICBjb25zdCBidyA9IDQyO1xuICAgICAgICBjb25zdCBieCA9IC1idyAvIDI7XG4gICAgICAgIGNvbnN0IGJ5ID0gMjQ7XG4gICAgICAgIC8vIEJhY2tncm91bmRcbiAgICAgICAgc2IuZmlsbFN0eWxlKDB4MDkwZTE4LCAwLjg4KTtcbiAgICAgICAgc2IuZmlsbFJvdW5kZWRSZWN0KGJ4IC0gMSwgYnkgLSAxLCBidyArIDIsIDcsIDMpO1xuICAgICAgICAvLyBIb3JzZSBzdG9jayBiYXJcbiAgICAgICAgY29uc3Qgc3RvY2tQY3QgPSBQaGFzZXIuTWF0aC5DbGFtcChub2RlLmhvcnNlcyAvIG5vZGUubWF4SG9yc2VzLCAwLCAxKTtcbiAgICAgICAgY29uc3QgYmFyQ29sID0gc3RvY2tQY3QgPiAwLjM1ID8gMHg2OWQ4ODQgOiBzdG9ja1BjdCA+IDAgPyAweGYwYzI1YiA6IDB4ZTQ1ODU4O1xuICAgICAgICBzYi5maWxsU3R5bGUoYmFyQ29sLCAxKTtcbiAgICAgICAgc2IuZmlsbFJvdW5kZWRSZWN0KGJ4LCBieSwgYncgKiBzdG9ja1BjdCwgNSwgMik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDb3VyaWVycygpOiB2b2lkIHtcbiAgICBjb25zdCB0ZyA9IHRoaXMudHJhaWxHcmFwaGljcztcbiAgICB0Zy5jbGVhcigpO1xuXG4gICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDgpO1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLnNpbS5jb3VyaWVycykge1xuICAgICAgYWN0aXZlSWRzLmFkZChjLmlkKTtcblxuICAgICAgLy8gR2xvd2luZyBjb3VyaWVyIHB1bHNlIHRyYWlsIChvdXRlciBzb2Z0IGF1cmEgKyBicmlnaHQgaW5uZXIgY29yZSlcbiAgICAgIGlmIChjLnRyYWlsLmxlbmd0aCA+PSAyKSB7XG4gICAgICAgIGNvbnN0IHRyYWlsQ29sID0gYy5mcmVzaEhvcnNlID8gMHg1N2UwZDIgOiAweGU0OGE0NTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCBjLnRyYWlsLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgY29uc3QgcGN0ID0gaSAvIGMudHJhaWwubGVuZ3RoO1xuICAgICAgICAgIHRnLmxpbmVTdHlsZSg0ICsgcGN0ICogNywgdHJhaWxDb2wsIHBjdCAqIDAuMzQpO1xuICAgICAgICAgIHRnLmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHRnLm1vdmVUbyhjLnRyYWlsW2kgLSAxXS54LCBjLnRyYWlsW2kgLSAxXS55KTtcbiAgICAgICAgICB0Zy5saW5lVG8oYy50cmFpbFtpXS54LCBjLnRyYWlsW2ldLnkpO1xuICAgICAgICAgIHRnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgICAgIHRnLmxpbmVTdHlsZSgxLjggKyBwY3QgKiAzLCAweGZmZjNjNCwgcGN0ICogMC44NSk7XG4gICAgICAgICAgdGcuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgdGcubW92ZVRvKGMudHJhaWxbaSAtIDFdLngsIGMudHJhaWxbaSAtIDFdLnkpO1xuICAgICAgICAgIHRnLmxpbmVUbyhjLnRyYWlsW2ldLngsIGMudHJhaWxbaV0ueSk7XG4gICAgICAgICAgdGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGxldCB2aXMgPSB0aGlzLmNvdXJpZXJWaXN1YWxzLmdldChjLmlkKTtcbiAgICAgIGlmICghdmlzKSB7XG4gICAgICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZC5jaXJjbGUoYy54LCBjLnksIDIwLCAweDU3ZTBkMiwgMC4zMikuc2V0RGVwdGgoMTkpO1xuICAgICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShjLngsIGMueSwgJ2NvdXJpZXJfcmlkZXInKS5zZXRTY2FsZSgwLjI0KS5zZXREZXB0aCgyMCk7XG4gICAgICAgIHZpcyA9IHsgc3ByaXRlLCBnbG93IH07XG4gICAgICAgIHRoaXMuY291cmllclZpc3VhbHMuc2V0KGMuaWQsIHZpcyk7XG4gICAgICB9XG5cbiAgICAgIHZpcy5nbG93LnNldFBvc2l0aW9uKGMueCwgYy55KTtcbiAgICAgIHZpcy5nbG93LnNldFNjYWxlKDAuOTUgKyBwdWxzZSAqIDAuMjgpO1xuICAgICAgdmlzLmdsb3cuc2V0RmlsbFN0eWxlKGMuZnJlc2hIb3JzZSA/IDB4NTdlMGQyIDogMHhlNDU4NTgsIDAuMzQpO1xuICAgICAgdmlzLnNwcml0ZS5zZXRQb3NpdGlvbihjLngsIGMueSk7XG4gICAgICAvLyBGbGlwIHZlcnRpY2FsbHkgaWYgcmlkaW5nIGxlZnQgc28gY291cmllciBzdGF5cyB1cHJpZ2h0XG4gICAgICBjb25zdCBnb2luZ0xlZnQgPSBNYXRoLmFicyhjLmFuZ2xlKSA+IE1hdGguUEkgLyAyO1xuICAgICAgdmlzLnNwcml0ZS5zZXRGbGlwWShnb2luZ0xlZnQpO1xuICAgICAgdmlzLnNwcml0ZS5zZXRSb3RhdGlvbihjLmFuZ2xlKTtcbiAgICB9XG5cbiAgICAvLyBDbGVhbnVwIGRlc3Bhd25lZCBjb3VyaWVyc1xuICAgIGZvciAoY29uc3QgW2lkLCB2aXNdIG9mIHRoaXMuY291cmllclZpc3VhbHMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHZpcy5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB2aXMuZ2xvdy5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuY291cmllclZpc3VhbHMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gcG9pbnRUb1NlZ21lbnREaXN0KFxuICBweDogbnVtYmVyLFxuICBweTogbnVtYmVyLFxuICB4MTogbnVtYmVyLFxuICB5MTogbnVtYmVyLFxuICB4MjogbnVtYmVyLFxuICB5MjogbnVtYmVyXG4pOiBudW1iZXIge1xuICBjb25zdCBkeCA9IHgyIC0geDE7XG4gIGNvbnN0IGR5ID0geTIgLSB5MTtcbiAgY29uc3QgbGVuU3EgPSBkeCAqIGR4ICsgZHkgKiBkeTtcbiAgaWYgKGxlblNxID09PSAwKSByZXR1cm4gTWF0aC5oeXBvdChweCAtIHgxLCBweSAtIHkxKTtcbiAgbGV0IHQgPSAoKHB4IC0geDEpICogZHggKyAocHkgLSB5MSkgKiBkeSkgLyBsZW5TcTtcbiAgdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHQpKTtcbiAgcmV0dXJuIE1hdGguaHlwb3QocHggLSAoeDEgKyB0ICogZHgpLCBweSAtICh5MSArIHQgKiBkeSkpO1xufVxuIiwgImltcG9ydCB0eXBlIHtcbiAgTWFwTm9kZUNvbmZpZyxcbiAgTWFwUm91dGVDb25maWcsXG4gIFVwZ3JhZGVDb25maWcsXG4gIFZvY2FiVGVybSxcbiAgV2l6YXJkQ29udGVudCxcbiAgV2l6YXJkVG9waWMsXG4gIFR1dG9yaWFsU3RlcCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFQX1dJRFRIID0gMjA0ODtcbmV4cG9ydCBjb25zdCBNQVBfSEVJR0hUID0gMTAyNDtcblxuZXhwb3J0IGNvbnN0IENPU1RTID0ge1xuICBidWlsZFN0YXRpb246IDQwLFxuICByZXN0b2NrSG9yc2VzOiAxNSxcbiAgcmVwYWlyU3RhdGlvbjogMjAsXG4gIHJlaW5mb3JjZVN0YWJsZTogNzUsXG4gIHJlcGFpclJvdXRlOiAxOCxcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBNQVBfTk9ERVM6IE1hcE5vZGVDb25maWdbXSA9IFtcbiAgLy8gNSBNYWpvciBJbXBlcmlhbCBIdWJzXG4gIHtcbiAgICBpZDogJ2toYW5iYWxpcScsXG4gICAgbmFtZTogJ0toYW5iYWxpcScsXG4gICAgcmVnaW9uOiAnRWFzdGVybiBDYXBpdGFsJyxcbiAgICBraW5kOiAnaHViJyxcbiAgICB0ZXJyYWluOiAnc3RlcHBlJyxcbiAgICB4OiAxNjkwLFxuICAgIHk6IDYyNSxcbiAgICBkZXNjcmlwdGlvbjogJ0dyYW5kIGVhc3Rlcm4gY2FwaXRhbCB3aGVyZSBpbXBlcmlhbCBkZWNyZWVzIG9yaWdpbmF0ZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdrYXJha29ydW0nLFxuICAgIG5hbWU6ICdLYXJha29ydW0nLFxuICAgIHJlZ2lvbjogJ0NlbnRyYWwgU3RlcHBlJyxcbiAgICBraW5kOiAnaHViJyxcbiAgICB0ZXJyYWluOiAnc3RlcHBlJyxcbiAgICB4OiAxMzYwLFxuICAgIHk6IDQ5NSxcbiAgICBkZXNjcmlwdGlvbjogJ0hlYXJ0IG9mIHRoZSBzdGVwcGUgcmVsYXkgbmV0d29yayBhbmQgaW1wZXJpYWwgY3Jvc3Nyb2Fkcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdrYXNoZ2FyJyxcbiAgICBuYW1lOiAnS2FzaGdhcicsXG4gICAgcmVnaW9uOiAnVGFyaW0gT2FzaXMnLFxuICAgIGtpbmQ6ICdodWInLFxuICAgIHRlcnJhaW46ICdkZXNlcnQnLFxuICAgIHg6IDEwMzUsXG4gICAgeTogNjU1LFxuICAgIGRlc2NyaXB0aW9uOiAnVml0YWwgU2lsayBSb2FkIG9hc2lzIGh1YiBsaW5raW5nIGRlc2VydCBhbmQgbW91bnRhaW4gdHJhaWxzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NhbWFya2FuZCcsXG4gICAgbmFtZTogJ1NhbWFya2FuZCcsXG4gICAgcmVnaW9uOiAnVHJhbnNveGlhbmEnLFxuICAgIGtpbmQ6ICdodWInLFxuICAgIHRlcnJhaW46ICdyaXZlcicsXG4gICAgeDogODcwLFxuICAgIHk6IDY1MCxcbiAgICBkZXNjcmlwdGlvbjogJ1Byb3NwZXJvdXMgd2VzdGVybiB0cmFkZSBjZW50ZXIgb24gdGhlIHJpdmVyIGNyb3Nzcm9hZHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FyYWknLFxuICAgIG5hbWU6ICdTYXJhaScsXG4gICAgcmVnaW9uOiAnVm9sZ2EgUml2ZXInLFxuICAgIGtpbmQ6ICdodWInLFxuICAgIHRlcnJhaW46ICdyaXZlcicsXG4gICAgeDogNTE1LFxuICAgIHk6IDUxNSxcbiAgICBkZXNjcmlwdGlvbjogJ1dlc3Rlcm4gaW1wZXJpYWwgZnJvbnRpZXIgaHViIG9uIHRoZSBsb3dlciBWb2xnYSBSaXZlci4nLFxuICB9LFxuXG4gIC8vIDExIEJ1aWxkIFNpdGVzIChSZW1vdW50IFN0YXRpb24gSnVuY3Rpb25zKVxuICB7XG4gICAgaWQ6ICdvcmtob24nLFxuICAgIG5hbWU6ICdPcmtob24gVmFsbGV5JyxcbiAgICByZWdpb246ICdDZW50cmFsIFN0ZXBwZScsXG4gICAga2luZDogJ3NpdGUnLFxuICAgIHRlcnJhaW46ICdzdGVwcGUnLFxuICAgIHg6IDE1MjAsXG4gICAgeTogNTI1LFxuICAgIGRlc2NyaXB0aW9uOiAnTHVzaCBncmFzc2xhbmQgaW50ZXJ2YWwgYmV0d2VlbiBLaGFuYmFsaXEgYW5kIEthcmFrb3J1bS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdnb2JpX3Bvc3QnLFxuICAgIG5hbWU6ICdHb2JpIEJvcmRlcicsXG4gICAgcmVnaW9uOiAnU291dGhlcm4gU3RlcHBlJyxcbiAgICBraW5kOiAnc2l0ZScsXG4gICAgdGVycmFpbjogJ2Rlc2VydCcsXG4gICAgeDogMTUyNSxcbiAgICB5OiA2NTUsXG4gICAgZGVzY3JpcHRpb246ICdBcmlkIHNvdXRoZXJuIHNob3J0Y3V0IGd1YXJkaW5nIHRoZSBlZGdlIG9mIHRoZSBHb2JpLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2R1bmh1YW5nJyxcbiAgICBuYW1lOiAnRHVuaHVhbmcgT2FzaXMnLFxuICAgIHJlZ2lvbjogJ0hleGkgQ29ycmlkb3InLFxuICAgIGtpbmQ6ICdzaXRlJyxcbiAgICB0ZXJyYWluOiAnZGVzZXJ0JyxcbiAgICB4OiAxMzY1LFxuICAgIHk6IDY1NSxcbiAgICBkZXNjcmlwdGlvbjogJ0ZyZXNod2F0ZXIgb2FzaXMgY29ubmVjdGluZyB0aGUgZWFzdGVybiBhbmQgc291dGhlcm4gU2lsayBSb2Fkcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiYWlrYWwnLFxuICAgIG5hbWU6ICdCYWlrYWwgT3Zlcmxvb2snLFxuICAgIHJlZ2lvbjogJ05vcnRoZXJuIE1vdW50YWlucycsXG4gICAga2luZDogJ3NpdGUnLFxuICAgIHRlcnJhaW46ICdtb3VudGFpbicsXG4gICAgeDogMTI2MCxcbiAgICB5OiAzODUsXG4gICAgZGVzY3JpcHRpb246ICdIaWdoIG5vcnRoZXJuIHJpZGdlIHdpdGggZmFzdCBzdW1tZXIgdHJhaWxzIGFuZCB3aW50ZXIgc25vd3MuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYWx0YWlfcGFzcycsXG4gICAgbmFtZTogJ0FsdGFpIFBhc3MnLFxuICAgIHJlZ2lvbjogJ05vcnRoZXJuIE1vdW50YWlucycsXG4gICAga2luZDogJ3NpdGUnLFxuICAgIHRlcnJhaW46ICdtb3VudGFpbicsXG4gICAgeDogMTE1NSxcbiAgICB5OiA0NzUsXG4gICAgZGVzY3JpcHRpb246ICdEaXJlY3QgbW91bnRhaW4gcGFzcyBsaW5raW5nIEthcmFrb3J1bSB0byB0aGUgd2VzdGVybiBzdGVwcGUuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndHVycGFuJyxcbiAgICBuYW1lOiAnVHVycGFuIEJhc2luJyxcbiAgICByZWdpb246ICdOb3J0aGVybiBPYXNpcycsXG4gICAga2luZDogJ3NpdGUnLFxuICAgIHRlcnJhaW46ICdkZXNlcnQnLFxuICAgIHg6IDEyMDAsXG4gICAgeTogNTk1LFxuICAgIGRlc2NyaXB0aW9uOiAnV2FybSBzaGVsdGVyZWQgYmFzaW4gdGhhdCBzdGF5cyBvcGVuIHdoZW4gbm9ydGhlcm4gcGFzc2VzIGZyZWV6ZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0YWtsYW1ha2FuJyxcbiAgICBuYW1lOiAnVGFrbGFtYWthbiBXZWxsJyxcbiAgICByZWdpb246ICdTb3V0aGVybiBEZXNlcnQnLFxuICAgIGtpbmQ6ICdzaXRlJyxcbiAgICB0ZXJyYWluOiAnZGVzZXJ0JyxcbiAgICB4OiAxMjA1LFxuICAgIHk6IDcxMCxcbiAgICBkZXNjcmlwdGlvbjogJ0RlZXAtZGVzZXJ0IHNwcmluZyBwcm92aWRpbmcgYSByZWxpYWJsZSBibGl6emFyZC1mcmVlIGJ5cGFzcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdpcnR5c2gnLFxuICAgIG5hbWU6ICdJcnR5c2ggUmlkZ2UnLFxuICAgIHJlZ2lvbjogJ05vcnRoZXJuIFN0ZXBwZScsXG4gICAga2luZDogJ3NpdGUnLFxuICAgIHRlcnJhaW46ICdtb3VudGFpbicsXG4gICAgeDogOTgwLFxuICAgIHk6IDQ0NSxcbiAgICBkZXNjcmlwdGlvbjogJ05vcnRoZXJuIHJpdmVyLXZhbGxleSByaWRnZSBwcm9uZSB0byBzdWRkZW4gd2ludGVyIHN0b3Jtcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzYXlhbicsXG4gICAgbmFtZTogJ1N0ZXBwZSBDcm9zc3JvYWRzJyxcbiAgICByZWdpb246ICdXZXN0ZXJuIFN0ZXBwZScsXG4gICAga2luZDogJ3NpdGUnLFxuICAgIHRlcnJhaW46ICdzdGVwcGUnLFxuICAgIHg6IDgzMCxcbiAgICB5OiA0OTUsXG4gICAgZGVzY3JpcHRpb246ICdXaWRlIHN0ZXBwZSBqdW5jdGlvbiBicmlkZ2luZyBub3J0aGVybiBhbmQgc291dGhlcm4gcm91dGVzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Nhc3BpYW4nLFxuICAgIG5hbWU6ICdDYXNwaWFuIFNob3JlJyxcbiAgICByZWdpb246ICdSaXZlciBDcm9zc2luZycsXG4gICAga2luZDogJ3NpdGUnLFxuICAgIHRlcnJhaW46ICdyaXZlcicsXG4gICAgeDogNjg1LFxuICAgIHk6IDU3NSxcbiAgICBkZXNjcmlwdGlvbjogJ0NvYXN0YWwgZmVycnkgY3Jvc3NpbmcgbGlua2luZyBTYW1hcmthbmQgdG8gU2FyYWkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndm9sZ2FfZm9yZCcsXG4gICAgbmFtZTogJ1ZvbGdhIEZvcmQnLFxuICAgIHJlZ2lvbjogJ05vcnRoZXJuIFJpdmVyJyxcbiAgICBraW5kOiAnc2l0ZScsXG4gICAgdGVycmFpbjogJ3JpdmVyJyxcbiAgICB4OiA2NTAsXG4gICAgeTogNDQ1LFxuICAgIGRlc2NyaXB0aW9uOiAnRmFzdCBub3J0aGVybiByaXZlciBmb3JkIGludG8gdGhlIFZvbGdhIGJhc2luLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgTUFQX1JPVVRFUzogTWFwUm91dGVDb25maWdbXSA9IFtcbiAgLy8gRWFzdCB0byBDZW50cmFsXG4gIHsgaWQ6ICdyX2toX29yJywgZnJvbTogJ2toYW5iYWxpcScsIHRvOiAnb3JraG9uJywgdGVycmFpbjogJ3N0ZXBwZScsIGRpc3RhbmNlOiAxNTAgfSxcbiAgeyBpZDogJ3Jfb3Jfa2EnLCBmcm9tOiAnb3JraG9uJywgdG86ICdrYXJha29ydW0nLCB0ZXJyYWluOiAnc3RlcHBlJywgZGlzdGFuY2U6IDE0NSB9LFxuICB7IGlkOiAncl9raF9nbycsIGZyb206ICdraGFuYmFsaXEnLCB0bzogJ2dvYmlfcG9zdCcsIHRlcnJhaW46ICdkZXNlcnQnLCBkaXN0YW5jZTogMTU1IH0sXG4gIHsgaWQ6ICdyX2dvX2R1JywgZnJvbTogJ2dvYmlfcG9zdCcsIHRvOiAnZHVuaHVhbmcnLCB0ZXJyYWluOiAnZGVzZXJ0JywgZGlzdGFuY2U6IDE1MCB9LFxuICB7IGlkOiAncl9vcl9kdScsIGZyb206ICdvcmtob24nLCB0bzogJ2R1bmh1YW5nJywgdGVycmFpbjogJ3N0ZXBwZScsIGRpc3RhbmNlOiAxNjUgfSxcbiAgeyBpZDogJ3Jfa2FfZHUnLCBmcm9tOiAna2FyYWtvcnVtJywgdG86ICdkdW5odWFuZycsIHRlcnJhaW46ICdzdGVwcGUnLCBkaXN0YW5jZTogMTUwIH0sXG5cbiAgLy8gTm9ydGhlcm4gTW91bnRhaW4gQ29ycmlkb3IgKHByb25lIHRvIGJsaXp6YXJkcylcbiAgeyBpZDogJ3Jfa2FfYmEnLCBmcm9tOiAna2FyYWtvcnVtJywgdG86ICdiYWlrYWwnLCB0ZXJyYWluOiAnbW91bnRhaW4nLCBkaXN0YW5jZTogMTM1IH0sXG4gIHsgaWQ6ICdyX2JhX2FsJywgZnJvbTogJ2JhaWthbCcsIHRvOiAnYWx0YWlfcGFzcycsIHRlcnJhaW46ICdtb3VudGFpbicsIGRpc3RhbmNlOiAxMzAgfSxcbiAgeyBpZDogJ3Jfa2FfYWwnLCBmcm9tOiAna2FyYWtvcnVtJywgdG86ICdhbHRhaV9wYXNzJywgdGVycmFpbjogJ21vdW50YWluJywgZGlzdGFuY2U6IDE2NSB9LFxuICB7IGlkOiAncl9hbF9pcicsIGZyb206ICdhbHRhaV9wYXNzJywgdG86ICdpcnR5c2gnLCB0ZXJyYWluOiAnbW91bnRhaW4nLCBkaXN0YW5jZTogMTU1IH0sXG4gIHsgaWQ6ICdyX2lyX3NhJywgZnJvbTogJ2lydHlzaCcsIHRvOiAnc2F5YW4nLCB0ZXJyYWluOiAnc3RlcHBlJywgZGlzdGFuY2U6IDE0NSB9LFxuXG4gIC8vIENlbnRyYWwgJiBTb3V0aGVybiBPYXNpcyBCeXBhc3NcbiAgeyBpZDogJ3Jfa2FfdHUnLCBmcm9tOiAna2FyYWtvcnVtJywgdG86ICd0dXJwYW4nLCB0ZXJyYWluOiAnc3RlcHBlJywgZGlzdGFuY2U6IDE2NSB9LFxuICB7IGlkOiAncl9kdV90dScsIGZyb206ICdkdW5odWFuZycsIHRvOiAndHVycGFuJywgdGVycmFpbjogJ2Rlc2VydCcsIGRpc3RhbmNlOiAxNTUgfSxcbiAgeyBpZDogJ3JfZHVfdGEnLCBmcm9tOiAnZHVuaHVhbmcnLCB0bzogJ3Rha2xhbWFrYW4nLCB0ZXJyYWluOiAnZGVzZXJ0JywgZGlzdGFuY2U6IDE1NSB9LFxuICB7IGlkOiAncl90dV9rcycsIGZyb206ICd0dXJwYW4nLCB0bzogJ2thc2hnYXInLCB0ZXJyYWluOiAnZGVzZXJ0JywgZGlzdGFuY2U6IDE1NSB9LFxuICB7IGlkOiAncl90YV9rcycsIGZyb206ICd0YWtsYW1ha2FuJywgdG86ICdrYXNoZ2FyJywgdGVycmFpbjogJ2Rlc2VydCcsIGRpc3RhbmNlOiAxNTUgfSxcbiAgeyBpZDogJ3JfYWxfdHUnLCBmcm9tOiAnYWx0YWlfcGFzcycsIHRvOiAndHVycGFuJywgdGVycmFpbjogJ21vdW50YWluJywgZGlzdGFuY2U6IDEyNSB9LFxuICB7IGlkOiAncl9pcl9rcycsIGZyb206ICdpcnR5c2gnLCB0bzogJ2thc2hnYXInLCB0ZXJyYWluOiAnbW91bnRhaW4nLCBkaXN0YW5jZTogMTg1IH0sXG5cbiAgLy8gV2VzdGVybiBDcm9zc3JvYWRzICYgUml2ZXJzXG4gIHsgaWQ6ICdyX2tzX3NtJywgZnJvbTogJ2thc2hnYXInLCB0bzogJ3NhbWFya2FuZCcsIHRlcnJhaW46ICdyaXZlcicsIGRpc3RhbmNlOiAxNTAgfSxcbiAgeyBpZDogJ3Jfc2Ffc20nLCBmcm9tOiAnc2F5YW4nLCB0bzogJ3NhbWFya2FuZCcsIHRlcnJhaW46ICdzdGVwcGUnLCBkaXN0YW5jZTogMTUwIH0sXG4gIHsgaWQ6ICdyX3NtX2NhJywgZnJvbTogJ3NhbWFya2FuZCcsIHRvOiAnY2FzcGlhbicsIHRlcnJhaW46ICdyaXZlcicsIGRpc3RhbmNlOiAxNzAgfSxcbiAgeyBpZDogJ3Jfc2FfY2EnLCBmcm9tOiAnc2F5YW4nLCB0bzogJ2Nhc3BpYW4nLCB0ZXJyYWluOiAnc3RlcHBlJywgZGlzdGFuY2U6IDE1MCB9LFxuICB7IGlkOiAncl9zYV92bycsIGZyb206ICdzYXlhbicsIHRvOiAndm9sZ2FfZm9yZCcsIHRlcnJhaW46ICdyaXZlcicsIGRpc3RhbmNlOiAxNjUgfSxcbiAgeyBpZDogJ3Jfdm9fc3InLCBmcm9tOiAndm9sZ2FfZm9yZCcsIHRvOiAnc2FyYWknLCB0ZXJyYWluOiAncml2ZXInLCBkaXN0YW5jZTogMTQ1IH0sXG4gIHsgaWQ6ICdyX2NhX3NyJywgZnJvbTogJ2Nhc3BpYW4nLCB0bzogJ3NhcmFpJywgdGVycmFpbjogJ3JpdmVyJywgZGlzdGFuY2U6IDE2MCB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IERFQ1JFRV9URU1QTEFURVMgPSBbXG4gIHtcbiAgICB0aXRsZTogJ0dyYWluIFJlbGllZiBPcmRlcicsXG4gICAgZmxhdm9yOiAnRW1lcmdlbmN5IGhhcnZlc3QgcmF0aW9ucyByZXF1ZXN0ZWQgZm9yIHN0ZXBwZSB0b3duc2hpcHMuJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQm9yZGVyIEludGVsbGlnZW5jZSBTY3JvbGwnLFxuICAgIGZsYXZvcjogJ1Njb3V0IHJlcG9ydCBvbiBtb3VudGFpbiBwYXNzIGNvbmRpdGlvbnMgYW5kIGNhcmF2YW4gc2FmZXR5LicsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1NpbGsgUm9hZCBUYXJpZmYgQ2hhcnRlcicsXG4gICAgZmxhdm9yOiAnVXBkYXRlZCB0cmFkZSB3ZWlnaHRzIGFuZCBzYWZlLXBhc3NhZ2Ugc2VhbHMgZm9yIG1lcmNoYW50cy4nLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdBc3Ryb25vbWljYWwgQ2FsZW5kYXInLFxuICAgIGZsYXZvcjogJ0ltcGVyaWFsIG9ic2VydmF0b3J5IGFsbWFuYWMgZm9yIHNlYXNvbmFsIHBsYW50aW5nIHNjaGVkdWxlcy4nLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdIb3JzZSBDZW5zdXMgTGVkZ2VyJyxcbiAgICBmbGF2b3I6ICdSZWdpb25hbCB0YWxseSBvZiByZW1vdW50IGhlcmRzIGFuZCB3aW50ZXIgaGF5IHJlc2VydmVzLicsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ0RpcGxvbWF0aWMgRW52b3kgU2VhbCcsXG4gICAgZmxhdm9yOiAnUHJpb3JpdHkgbWVzc2FnZSBlc3RhYmxpc2hpbmcgc2FmZSBob3NwaXRhbGl0eSBmb3IgdmlzaXRpbmcgZW52b3lzLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgVVBHUkFERVM6IFVwZ3JhZGVDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnc3dpZnRfc3RlZWRzJyxcbiAgICBuYW1lOiAnU3dpZnQgU3RlcHBlIFN0ZWVkcycsXG4gICAgZmF2b3JDb3N0OiA4MCxcbiAgICBob25vclJlcTogNDAsXG4gICAgZGVzY3JpcHRpb246ICcrMzAlIGJhc2UgY291cmllciBzcGVlZCBhY3Jvc3MgdGhlIGVudGlyZSBZYW0gbmV0d29yay4nLFxuICAgIHJlYWxXb3JsZE5vdGU6ICdMaWtlIHVwZ3JhZGluZyBkZWxpdmVyeSBmbGVldHMgdG8gZmFzdGVyIHZlaGljbGVzIHRvIGN1dCB0cmFuc2l0IHRpbWUuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9kZGVyX2NhcmF2YW5zJyxcbiAgICBuYW1lOiAnQXV0b21hdGVkIEZvZGRlciBDYXJhdmFucycsXG4gICAgZmF2b3JDb3N0OiAxMDAsXG4gICAgaG9ub3JSZXE6IDc1LFxuICAgIGRlc2NyaXB0aW9uOiAnQWxsIGJ1aWx0IHN0YXRpb25zIGF1dG9tYXRpY2FsbHkgcmVnZW5lcmF0ZSArMSBob3JzZSAmIGZvZGRlciBldmVyeSAxOHMuJyxcbiAgICByZWFsV29ybGROb3RlOiAnTWlycm9yaW5nIHNjaGVkdWxlZCBzdXBwbHktY2hhaW4gcmVzdG9ja2luZyBzbyBodWJzIG5ldmVyIHJ1biBkcnkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2ludGVyX3RhY2snLFxuICAgIG5hbWU6ICdXaW50ZXIgVGFjayAmIFNub3dzaG9lcycsXG4gICAgZmF2b3JDb3N0OiA5MCxcbiAgICBob25vclJlcTogMTAwLFxuICAgIGRlc2NyaXB0aW9uOiAnSGFsdmVzIGJsaXp6YXJkIHNsb3dkb3duIG9uIG1vdW50YWluIHBhc3NlcyBhbmQgcmVkdWNlcyBzdG9ybSBmYXRpZ3VlLicsXG4gICAgcmVhbFdvcmxkTm90ZTogJ0FsbC13ZWF0aGVyIGdlYXIga2VlcHMgbG9naXN0aWNzIG1vdmluZyBzYWZlbHkgZHVyaW5nIGhhcnNoIHNlYXNvbnMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ29sZGVuX3BhaXphJyxcbiAgICBuYW1lOiAnR29sZGVuIFBhaXphIEV4cHJlc3MnLFxuICAgIGZhdm9yQ29zdDogMTQwLFxuICAgIGhvbm9yUmVxOiAxNDAsXG4gICAgZGVzY3JpcHRpb246ICcrMjUlIEZhdm9yICYgSG9ub3IgcmV3YXJkcyBwZXIgZGVsaXZlcnkgYW5kICsyMCUgY291cmllciBzdGFtaW5hLicsXG4gICAgcmVhbFdvcmxkTm90ZTogJ1ByaW9yaXR5IGV4cHJlc3MgdGllcnMgaW5jcmVhc2UgdmFsdWUgYW5kIHJlbGlhYmlsaXR5IGZvciB1cmdlbnQgZGlzcGF0Y2hlcy4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFZPQ0FCX1RFUk1TOiBWb2NhYlRlcm1bXSA9IFtcbiAge1xuICAgIGlkOiAneWFtJyxcbiAgICB0ZXJtOiAnXHUwMEQ2cnRcdTAwRjZcdTAwRjYgLyBZYW0nLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnVGhlIGhpc3RvcmljIE1vbmdvbCByZWxheSBwb3N0YWwgbmV0d29yayEgXCJcdTAwRDZydFx1MDBGNlx1MDBGNlwiIChNb25nb2xpYW4gZm9yIGNoZWNrcG9pbnQpIG9yIFwiWWFtXCIgY29ubmVjdGVkIEV1cmFzaWEgd2l0aCBldmVubHkgc3BhY2VkIHN0YXRpb25zIHNvIG1lc3NhZ2VzIGNvdWxkIHRyYXZlbCBvdmVyIDIwMCBtaWxlcyBhIGRheS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwYWl6YScsXG4gICAgdGVybTogJ1BhaXphJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0FuIG9mZmljaWFsIG1ldGFsIG9yIHdvb2RlbiB0YWJsZXQgd29ybiBieSBpbXBlcmlhbCBjb3VyaWVycy4gU2hvd2luZyBhIHBhaXphIGdhdmUgcmlkZXJzIGluc3RhbnQgYWNjZXNzIHRvIGZyZXNoIGhvcnNlcywgZm9vZCwgYW5kIHNoZWx0ZXIgYXQgZXZlcnkgcmVsYXkgc3RhdGlvbi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzdGF0aW9uJyxcbiAgICB0ZXJtOiAnUmVtb3VudCBTdGF0aW9uJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0Egcm9hZHNpZGUgaHViIHN0b2NrZWQgd2l0aCByZXN0ZWQgaG9yc2VzIGFuZCBzdXBwbGllcy4gSW5zdGVhZCBvZiByaWRpbmcgb25lIHRpcmVkIGhvcnNlIGZvciBkYXlzLCBjb3VyaWVycyBzd2FwcGVkIHRvIGEgZnJlc2ggaG9yc2UgaW4gc2Vjb25kcyBcdTIwMTQgbGlrZSBhIHJlbGF5IHJhY2UhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9kZGVyJyxcbiAgICB0ZXJtOiAnRm9kZGVyJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0hheSwgZ3JhaW4sIGFuZCB3YXRlciBzdG9yZWQgdG8gZmVlZCByZWxheSBob3JzZXMuIElmIGEgc3RhdGlvbiBydW5zIG91dCBvZiBmb2RkZXIsIGZyZXNoIGhvcnNlcyBhcmUgdW5hdmFpbGFibGUgYW5kIGNvdXJpZXJzIHNsb3cgZG93bi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsb2dpc3RpY3MnLFxuICAgIHRlcm06ICdMb2dpc3RpY3MnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnVGhlIHNtYXJ0IHBsYW5uaW5nIG9mIGhvdyBwZW9wbGUsIHN1cHBsaWVzLCBhbmQgaW5mb3JtYXRpb24gbW92ZSBmcm9tIHBsYWNlIHRvIHBsYWNlIFx1MjAxNCBiYWxhbmNpbmcgc3BlZWQsIGNvc3QsIHdlYXRoZXIsIGFuZCBiYWNrdXAgcm91dGVzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JvdHRsZW5lY2snLFxuICAgIHRlcm06ICdCb3R0bGVuZWNrJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgbmFycm93IG9yIGJsb2NrZWQgcGFydCBvZiBhIHJvdXRlIChsaWtlIGEgc25vd2VkLWluIG1vdW50YWluIHBhc3MpIHRoYXQgc2xvd3MgZG93biB0aGUgd2hvbGUgbmV0d29yayB1bnRpbCB0cmFmZmljIGlzIHJlcm91dGVkIGFyb3VuZCBpdC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd3ZWFyJyxcbiAgICB0ZXJtOiAnVGVycmFpbiBXZWFyJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0RhbWFnZSB0byB0cmFpbHMgYW5kIHN0YWJsZXMgY2F1c2VkIGJ5IGhlYXZ5IGhvb2YgdHJhZmZpYyBhbmQgd2VhdGhlci4gUmVndWxhciByZXBhaXJzIGtlZXAgY291cmllcnMgbW92aW5nIGF0IHRvcCBzcGVlZC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmYXZvcicsXG4gICAgdGVybTogJ0ltcGVyaWFsIEZhdm9yJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1Jlc291cmNlcyBhbmQgZnVuZGluZyBncmFudGVkIGJ5IHRoZSBJbXBlcmlhbCBDb3VydCBmb3IgZmFzdCwgcmVsaWFibGUgZGVsaXZlcmllcy4gU3BlbmQgRmF2b3IgdG8gYnVpbGQgc3RhdGlvbnMsIHJlc3RvY2sgZm9kZGVyLCBhbmQgcmVpbmZvcmNlIHN0YWJsZXMuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TVEVQUzogVHV0b3JpYWxTdGVwW10gPSBbXG4gIHtcbiAgICBpbmRleDogMCxcbiAgICB0YWc6ICdTdGVwIDEgLyA0JyxcbiAgICB0aXRsZTogJ0J1aWxkIGEgUmVtb3VudCBTdGF0aW9uJyxcbiAgICBib2R5SHRtbDpcbiAgICAgICdXZWxjb21lLCBDaGllZiBvZiB0aGUgSW1wZXJpYWwgUmVsYXkhIFRhcCB0aGUgZ2xvd2luZyA8c3Ryb25nIHN0eWxlPVwiY29sb3I6I2ZmZTI5NFwiPk9ya2hvbiBWYWxsZXk8L3N0cm9uZz4gc2l0ZSBvbiB0aGUgbWFwIGFuZCBjbGljayA8c3Ryb25nPkJ1aWxkIFJlbW91bnQgU3RhdGlvbjwvc3Ryb25nPi4gRXZlbmx5IHNwYWNlZCA8c3BhbiBjbGFzcz1cInZvY2FiLXRlcm1cIiBkYXRhLXRlcm09XCJzdGF0aW9uXCI+cmVtb3VudCBzdGF0aW9uczwvc3Bhbj4gbGV0IGNvdXJpZXJzIHN3YXAgdG8gZnJlc2ggaG9yc2VzIScsXG4gICAgaGlnaGxpZ2h0Tm9kZUlkOiAnb3JraG9uJyxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAxLFxuICAgIHRhZzogJ1N0ZXAgMiAvIDQnLFxuICAgIHRpdGxlOiAnRGlzcGF0Y2ggYSBQYWl6YSBDb3VyaWVyJyxcbiAgICBib2R5SHRtbDpcbiAgICAgICdHcmVhdCB3b3JrISBOb3cgY2xpY2sgPHN0cm9uZz5EaXNwYXRjaCBDb3VyaWVyPC9zdHJvbmc+IG9uIHRoZSBhY3RpdmUgSW1wZXJpYWwgRGVjcmVlIGNhcmQgKGJvdHRvbSByaWdodCkuIFlvdXIgPHNwYW4gY2xhc3M9XCJ2b2NhYi10ZXJtXCIgZGF0YS10ZXJtPVwicGFpemFcIj5wYWl6YS1wYXNzPC9zcGFuPiByaWRlciB3aWxsIGdhbGxvcCBmcm9tIEtoYW5iYWxpcSB0aHJvdWdoIE9ya2hvbiBWYWxsZXkgdG8gS2FyYWtvcnVtIScsXG4gICAgaGlnaGxpZ2h0Tm9kZUlkOiAna2hhbmJhbGlxJyxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAyLFxuICAgIHRhZzogJ1N0ZXAgMyAvIDQnLFxuICAgIHRpdGxlOiAnU3RvY2sgRnJlc2ggSG9yc2VzICYgRm9kZGVyJyxcbiAgICBib2R5SHRtbDpcbiAgICAgICdFdmVyeSBob3JzZSBzd2FwIHVzZXMgPHNwYW4gY2xhc3M9XCJ2b2NhYi10ZXJtXCIgZGF0YS10ZXJtPVwiZm9kZGVyXCI+Zm9kZGVyPC9zcGFuPiBhbmQgZnJlc2ggbW91bnRzLiBUYXAgPHN0cm9uZz5Pcmtob24gVmFsbGV5PC9zdHJvbmc+IGFnYWluIGFuZCBjbGljayA8c3Ryb25nPlJlc3RvY2sgSG9yc2VzPC9zdHJvbmc+IHRvIHByYWN0aWNlIGtlZXBpbmcgeW91ciBzdXBwbHkgY2hhaW4gZnVsbC4nLFxuICAgIGhpZ2hsaWdodE5vZGVJZDogJ29ya2hvbicsXG4gIH0sXG4gIHtcbiAgICBpbmRleDogMyxcbiAgICB0YWc6ICdTdGVwIDQgLyA0JyxcbiAgICB0aXRsZTogJ0hhbmRsZSBhIFdpbnRlciBCb3R0bGVuZWNrJyxcbiAgICBib2R5SHRtbDpcbiAgICAgICdBIHdpbnRlciBibGl6emFyZCBqdXN0IGhpdCB0aGUgbm9ydGhlcm4gPHN0cm9uZz5BbHRhaSBQYXNzPC9zdHJvbmc+ISBUaGF0IGNyZWF0ZXMgYSA8c3BhbiBjbGFzcz1cInZvY2FiLXRlcm1cIiBkYXRhLXRlcm09XCJib3R0bGVuZWNrXCI+Ym90dGxlbmVjazwvc3Bhbj4uIFRhcCA8c3Ryb25nPlR1cnBhbiBCYXNpbjwvc3Ryb25nPiAodG8gdGhlIHNvdXRoKSBhbmQgYnVpbGQgYSBieXBhc3Mgc3RhdGlvbiBzbyBjb3VyaWVycyBjYW4gZGV0b3VyIGFyb3VuZCB0aGUgc3Rvcm0hJyxcbiAgICBoaWdobGlnaHROb2RlSWQ6ICd0dXJwYW4nLFxuICAgIGhpZ2hsaWdodFJvdXRlSWQ6ICdyX2thX2FsJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBXSVpBUkRfVE9QSUNTOiBSZWNvcmQ8V2l6YXJkVG9waWMsIFdpemFyZENvbnRlbnQ+ID0ge1xuICBibGl6emFyZDoge1xuICAgIHRvcGljOiAnYmxpenphcmQnLFxuICAgIGtpY2tlcjogJ1dlYXRoZXIgSGF6YXJkIERpc2NvdmVyZWQnLFxuICAgIHRpdGxlOiAnV2ludGVyIEJvdHRsZW5lY2tzICYgUmVyb3V0aW5nJyxcbiAgICBib2R5SHRtbDpcbiAgICAgICdIYXJzaCB3aW50ZXIgYmxpenphcmRzIHN3ZWVwIGFjcm9zcyBub3J0aGVybiBtb3VudGFpbiBwYXNzZXMsIGN1dHRpbmcgY291cmllciBzcGVlZCB0byBhIGNyYXdsLiBZb3UgY2FuIHRhcCBhbnkgc25vd2VkLWluIHJvdXRlIHRvIDxzdHJvbmc+Q2xvc2UgUGFzczwvc3Ryb25nPiBhbmQgZm9yY2UgY291cmllcnMgb250byBhIHNhZmVyIHNvdXRoZXJuIDxzcGFuIGNsYXNzPVwidm9jYWItdGVybVwiIGRhdGEtdGVybT1cInN0YXRpb25cIj5vYXNpcyBieXBhc3M8L3NwYW4+LCBvciBidWlsZCBzdGF0aW9ucyBhbG9uZyBhbHRlcm5hdGl2ZSB0cmFpbHMhJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnQWlybGluZXMsIHNoaXBwaW5nIGZsZWV0cywgYW5kIGRlbGl2ZXJ5IHRydWNrcyB1c2UgdGhlIGV4YWN0IHNhbWUgcmVyb3V0aW5nIHN0cmF0ZWd5IGR1cmluZyB3aW50ZXIgc3Rvcm1zIFx1MjAxNCBidWlsZGluZyByZWR1bmRhbnQgcGF0aHMgcHJldmVudHMgYSBzaW5nbGUgYm90dGxlbmVjayBmcm9tIGhhbHRpbmcgdGhlIGVudGlyZSBuZXR3b3JrLicsXG4gIH0sXG4gIHdlYXI6IHtcbiAgICB0b3BpYzogJ3dlYXInLFxuICAgIGtpY2tlcjogJ0luZnJhc3RydWN0dXJlIEFsZXJ0JyxcbiAgICB0aXRsZTogJ1RlcnJhaW4gV2VhciAmIE1haW50ZW5hbmNlJyxcbiAgICBib2R5SHRtbDpcbiAgICAgICdIZWF2eSBjb3VyaWVyIHRyYWZmaWMgZ3JhZHVhbGx5IGNhdXNlcyA8c3BhbiBjbGFzcz1cInZvY2FiLXRlcm1cIiBkYXRhLXRlcm09XCJ3ZWFyXCI+dGVycmFpbiB3ZWFyPC9zcGFuPiBvbiBzdGF0aW9ucyBhbmQgdHJhaWxzLiBXaGVuIGR1cmFiaWxpdHkgZHJvcHMgbG93LCBob3JzZSBzd2FwcyBzbG93IGRvd24uIFRhcCB3b3JuIHN0YXRpb25zIHRvIDxzdHJvbmc+UmVwYWlyPC9zdHJvbmc+IHRoZW0sIG9yIHVwZ3JhZGUgdG8gYSA8c3Ryb25nPlJlaW5mb3JjZWQgU3RhYmxlPC9zdHJvbmc+IHRvIGN1dCB3ZWFyIGluIGhhbGYuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnUHJldmVudGl2ZSBtYWludGVuYW5jZSBvbiBoaWdod2F5cywgcmFpbHdheXMsIGFuZCBhaXJwb3J0IHJ1bndheXMgY29zdHMgZmFyIGxlc3MgdGhhbiBsZXR0aW5nIGJ1c3kgaW5mcmFzdHJ1Y3R1cmUgYnJlYWsgZG93biBkdXJpbmcgcGVhayBkZW1hbmQuJyxcbiAgfSxcbiAgYmFuZGl0czoge1xuICAgIHRvcGljOiAnYmFuZGl0cycsXG4gICAga2lja2VyOiAnU2VjdXJpdHkgQWxlcnQnLFxuICAgIHRpdGxlOiAnQmFuZGl0IFJhaWRzICYgUmVpbmZvcmNlZCBTdGFibGVzJyxcbiAgICBib2R5SHRtbDpcbiAgICAgICdTdGVwcGUgYmFuZGl0cyBvY2Nhc2lvbmFsbHkgYW1idXNoIHVuZ3VhcmRlZCBzdHJldGNoZXMsIGRlbGF5aW5nIGNvdXJpZXJzIGFuZCBjb3N0aW5nIDxzcGFuIGNsYXNzPVwidm9jYWItdGVybVwiIGRhdGEtdGVybT1cImZhdm9yXCI+SW1wZXJpYWwgRmF2b3I8L3NwYW4+LiBVcGdyYWRlIGFuIGFkamFjZW50IHN0YXRpb24gaW50byBhIDxzdHJvbmc+UmVpbmZvcmNlZCBTdGFibGU8L3N0cm9uZz4gXHUyMDE0IGl0cyB3YXRjaHRvd2VyIGd1YXJkcyBhdXRvbWF0aWNhbGx5IHByb3RlY3QgZXZlcnkgY29ubmVjdGVkIHJvdXRlIScsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ1JlYWwtd29ybGQgbG9naXN0aWNzIG5ldHdvcmtzIGNvbWJpbmUgcGh5c2ljYWwgc2VjdXJpdHksIGVzY29ydCBwYXRyb2xzLCBhbmQgbW9uaXRvcmVkIGNoZWNrcG9pbnRzIHRvIGtlZXAgdmFsdWFibGUgc2hpcG1lbnRzIHNhZmUgYWNyb3NzIGxvbmcgZGlzdGFuY2VzLicsXG4gIH0sXG4gIHVwZ3JhZGVzOiB7XG4gICAgdG9waWM6ICd1cGdyYWRlcycsXG4gICAga2lja2VyOiAnTmV0d29yayBFdm9sdXRpb24nLFxuICAgIHRpdGxlOiAnSW1wZXJpYWwgVXBncmFkZXMgVW5sb2NrZWQnLFxuICAgIGJvZHlIdG1sOlxuICAgICAgJ1lvdXIgZ3Jvd2luZyBIb25vciBoYXMgY2F1Z2h0IHRoZSBhdHRlbnRpb24gb2YgdGhlIEltcGVyaWFsIENoYW5jZXJ5ISBPcGVuIHRoZSA8c3Ryb25nPlx1MjYwNSBVcGdyYWRlczwvc3Ryb25nPiBtZW51IGluIHRoZSB0b3AgYmFyIHRvIGludmVzdCBpbiBmYXN0ZXIgc3RlcHBlIHN0ZWVkcywgYXV0b21hdGVkIDxzcGFuIGNsYXNzPVwidm9jYWItdGVybVwiIGRhdGEtdGVybT1cImZvZGRlclwiPmZvZGRlcjwvc3Bhbj4gY2FyYXZhbnMsIGFuZCB3aW50ZXIgcmlkaW5nIGdlYXIuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnQXMgcmVhbCBzdXBwbHkgbmV0d29ya3MgbWF0dXJlLCByZWludmVzdGluZyBlYXJuaW5ncyBpbnRvIGF1dG9tYXRpb24sIGZhc3RlciBmbGVldHMsIGFuZCBhbGwtd2VhdGhlciBlcXVpcG1lbnQgbXVsdGlwbGllcyBlZmZpY2llbmN5IGFjcm9zcyBldmVyeSByb3V0ZS4nLFxuICB9LFxufTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgdHlwZSB7IE1hcE5vZGVTdGF0ZSwgTWFwUm91dGVTdGF0ZSwgUGF0aFJlc3VsdCwgVXBncmFkZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG4vKipcbiAqIENvbXB1dGVzIHRoZSBmYXN0ZXN0IHRyYXZlbCBwYXRoIGJldHdlZW4gb3JpZ2luSWQgYW5kIGRlc3RpbmF0aW9uSWQgdXNpbmcgRGlqa3N0cmEncyBhbGdvcml0aG0sXG4gKiBhY2NvdW50aW5nIGZvciBzdG9ja2VkIHJlbW91bnQgc3RhdGlvbnMsIGJsaXp6YXJkcywgdGVycmFpbiB3ZWFyLCBiYW5kaXRzLCBjbG9zZWQgcGFzc2VzLCBhbmQgdXBncmFkZXMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBmaW5kT3B0aW1hbFBhdGgoXG4gIG9yaWdpbklkOiBzdHJpbmcsXG4gIGRlc3RpbmF0aW9uSWQ6IHN0cmluZyxcbiAgbm9kZXM6IE1hcDxzdHJpbmcsIE1hcE5vZGVTdGF0ZT4sXG4gIHJvdXRlczogTWFwPHN0cmluZywgTWFwUm91dGVTdGF0ZT4sXG4gIHVubG9ja2VkVXBncmFkZXM6IFNldDxVcGdyYWRlSWQ+LFxuICBhbGxvd0Nsb3NlZEZhbGxiYWNrID0gdHJ1ZVxuKTogUGF0aFJlc3VsdCB8IG51bGwge1xuICBjb25zdCBydW5EaWprc3RyYSA9IChpZ25vcmVDbG9zZWQ6IGJvb2xlYW4pOiBQYXRoUmVzdWx0IHwgbnVsbCA9PiB7XG4gICAgY29uc3QgZGlzdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG4gICAgY29uc3QgcHJldk5vZGUgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xuICAgIGNvbnN0IHByZXZSb3V0ZSA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmc+KCk7XG4gICAgY29uc3QgdmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiBub2Rlcy5rZXlzKCkpIHtcbiAgICAgIGRpc3Quc2V0KGlkLCBJbmZpbml0eSk7XG4gICAgfVxuICAgIGRpc3Quc2V0KG9yaWdpbklkLCAwKTtcblxuICAgIC8vIEJ1aWxkIGFkamFjZW5jeSBsaXN0XG4gICAgY29uc3QgYWRqID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5PHsgbmVpZ2hib3I6IHN0cmluZzsgcm91dGU6IE1hcFJvdXRlU3RhdGUgfT4+KCk7XG4gICAgZm9yIChjb25zdCByIG9mIHJvdXRlcy52YWx1ZXMoKSkge1xuICAgICAgaWYgKHIuY2xvc2VkICYmICFpZ25vcmVDbG9zZWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKCFhZGouaGFzKHIuZnJvbSkpIGFkai5zZXQoci5mcm9tLCBbXSk7XG4gICAgICBpZiAoIWFkai5oYXMoci50bykpIGFkai5zZXQoci50bywgW10pO1xuICAgICAgYWRqLmdldChyLmZyb20pIS5wdXNoKHsgbmVpZ2hib3I6IHIudG8sIHJvdXRlOiByIH0pO1xuICAgICAgYWRqLmdldChyLnRvKSEucHVzaCh7IG5laWdoYm9yOiByLmZyb20sIHJvdXRlOiByIH0pO1xuICAgIH1cblxuICAgIHdoaWxlICh2aXNpdGVkLnNpemUgPCBub2Rlcy5zaXplKSB7XG4gICAgICBsZXQgdTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gICAgICBsZXQgYmVzdCA9IEluZmluaXR5O1xuICAgICAgZm9yIChjb25zdCBbaWQsIGRdIG9mIGRpc3QuZW50cmllcygpKSB7XG4gICAgICAgIGlmICghdmlzaXRlZC5oYXMoaWQpICYmIGQgPCBiZXN0KSB7XG4gICAgICAgICAgYmVzdCA9IGQ7XG4gICAgICAgICAgdSA9IGlkO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAodSA9PT0gbnVsbCB8fCBiZXN0ID09PSBJbmZpbml0eSkgYnJlYWs7XG4gICAgICBpZiAodSA9PT0gZGVzdGluYXRpb25JZCkgYnJlYWs7XG4gICAgICB2aXNpdGVkLmFkZCh1KTtcblxuICAgICAgY29uc3QgdU5vZGUgPSBub2Rlcy5nZXQodSk7XG4gICAgICBjb25zdCBlZGdlcyA9IGFkai5nZXQodSkgPz8gW107XG4gICAgICBmb3IgKGNvbnN0IHsgbmVpZ2hib3IsIHJvdXRlIH0gb2YgZWRnZXMpIHtcbiAgICAgICAgaWYgKHZpc2l0ZWQuaGFzKG5laWdoYm9yKSkgY29udGludWU7XG4gICAgICAgIGNvbnN0IHZOb2RlID0gbm9kZXMuZ2V0KG5laWdoYm9yKTtcbiAgICAgICAgY29uc3QgZWRnZVRpbWUgPSBlc3RpbWF0ZVNlZ21lbnRTZWNvbmRzKHVOb2RlLCB2Tm9kZSwgcm91dGUsIHVubG9ja2VkVXBncmFkZXMpO1xuICAgICAgICBjb25zdCBhbHQgPSBiZXN0ICsgZWRnZVRpbWU7XG4gICAgICAgIGlmIChhbHQgPCAoZGlzdC5nZXQobmVpZ2hib3IpID8/IEluZmluaXR5KSkge1xuICAgICAgICAgIGRpc3Quc2V0KG5laWdoYm9yLCBhbHQpO1xuICAgICAgICAgIHByZXZOb2RlLnNldChuZWlnaGJvciwgdSk7XG4gICAgICAgICAgcHJldlJvdXRlLnNldChuZWlnaGJvciwgcm91dGUuaWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKChkaXN0LmdldChkZXN0aW5hdGlvbklkKSA/PyBJbmZpbml0eSkgPT09IEluZmluaXR5KSB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG5cbiAgICBjb25zdCBwYXRoTm9kZXM6IHN0cmluZ1tdID0gW107XG4gICAgY29uc3Qgcm91dGVJZHM6IHN0cmluZ1tdID0gW107XG4gICAgbGV0IGN1cnI6IHN0cmluZyB8IHVuZGVmaW5lZCA9IGRlc3RpbmF0aW9uSWQ7XG4gICAgd2hpbGUgKGN1cnIpIHtcbiAgICAgIHBhdGhOb2Rlcy51bnNoaWZ0KGN1cnIpO1xuICAgICAgY29uc3QgcklkID0gcHJldlJvdXRlLmdldChjdXJyKTtcbiAgICAgIGlmIChySWQpIHJvdXRlSWRzLnVuc2hpZnQocklkKTtcbiAgICAgIGN1cnIgPSBwcmV2Tm9kZS5nZXQoY3Vycik7XG4gICAgfVxuXG4gICAgbGV0IGhhc0JsaXp6YXJkID0gZmFsc2U7XG4gICAgbGV0IGhhc0JhbmRpdHMgPSBmYWxzZTtcbiAgICBsZXQgbG93U3RvY2tTdG9wcyA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHJJZCBvZiByb3V0ZUlkcykge1xuICAgICAgY29uc3QgciA9IHJvdXRlcy5nZXQocklkKTtcbiAgICAgIGlmIChyPy5ibGl6emFyZCkgaGFzQmxpenphcmQgPSB0cnVlO1xuICAgICAgaWYgKHI/LmJhbmRpdHMpIGhhc0JhbmRpdHMgPSB0cnVlO1xuICAgIH1cbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IHBhdGhOb2Rlcy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IG4gPSBub2Rlcy5nZXQocGF0aE5vZGVzW2ldKTtcbiAgICAgIGlmIChuICYmIG4ua2luZCA9PT0gJ3NpdGUnICYmICghbi5idWlsdCB8fCBuLmhvcnNlcyA8PSAwKSkge1xuICAgICAgICBsb3dTdG9ja1N0b3BzKys7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIG5vZGVzOiBwYXRoTm9kZXMsXG4gICAgICByb3V0ZUlkcyxcbiAgICAgIGVzdGltYXRlZFNlYzogZGlzdC5nZXQoZGVzdGluYXRpb25JZCkgPz8gMCxcbiAgICAgIGhhc0JsaXp6YXJkLFxuICAgICAgaGFzQmFuZGl0cyxcbiAgICAgIGxvd1N0b2NrU3RvcHMsXG4gICAgfTtcbiAgfTtcblxuICBjb25zdCBwcmltYXJ5ID0gcnVuRGlqa3N0cmEoZmFsc2UpO1xuICBpZiAocHJpbWFyeSB8fCAhYWxsb3dDbG9zZWRGYWxsYmFjaykgcmV0dXJuIHByaW1hcnk7XG4gIHJldHVybiBydW5EaWprc3RyYSh0cnVlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVzdGltYXRlU2VnbWVudFNlY29uZHMoXG4gIGZyb21Ob2RlOiBNYXBOb2RlU3RhdGUgfCB1bmRlZmluZWQsXG4gIHRvTm9kZTogTWFwTm9kZVN0YXRlIHwgdW5kZWZpbmVkLFxuICByb3V0ZTogTWFwUm91dGVTdGF0ZSxcbiAgdW5sb2NrZWRVcGdyYWRlczogU2V0PFVwZ3JhZGVJZD5cbik6IG51bWJlciB7XG4gIC8vIEJhc2Ugc3BlZWQgaW4gZGlzdGFuY2UgdW5pdHMgcGVyIHNlY29uZFxuICBsZXQgc3BlZWQgPSAyODtcbiAgaWYgKHVubG9ja2VkVXBncmFkZXMuaGFzKCdzd2lmdF9zdGVlZHMnKSkge1xuICAgIHNwZWVkICo9IDEuMztcbiAgfVxuXG4gIC8vIFJlbW91bnQgc3RhdGlvbiBmcmVzaCBob3JzZSBib29zdFxuICBjb25zdCBoYXNGcmVzaFN0YXJ0ID1cbiAgICBmcm9tTm9kZSAmJiAoZnJvbU5vZGUua2luZCA9PT0gJ2h1YicgfHwgKGZyb21Ob2RlLmJ1aWx0ICYmIGZyb21Ob2RlLmhvcnNlcyA+IDApKTtcbiAgaWYgKGhhc0ZyZXNoU3RhcnQpIHtcbiAgICBzcGVlZCAqPSAxLjg1O1xuICB9IGVsc2Uge1xuICAgIHNwZWVkICo9IDAuNjI7XG4gIH1cblxuICAvLyBTdGF0aW9uIGR1cmFiaWxpdHkgcGVuYWx0eVxuICBpZiAoZnJvbU5vZGUgJiYgZnJvbU5vZGUuYnVpbHQgJiYgZnJvbU5vZGUuZHVyYWJpbGl0eSA8IDQwKSB7XG4gICAgc3BlZWQgKj0gMC43ODtcbiAgfVxuXG4gIC8vIFJvdXRlIHdlYXIgcGVuYWx0eVxuICBjb25zdCB3ZWFyRmFjdG9yID0gMSAtIChyb3V0ZS53ZWFyIC8gMTAwKSAqIDAuMzU7XG4gIHNwZWVkICo9IHdlYXJGYWN0b3I7XG5cbiAgLy8gQmxpenphcmQgcGVuYWx0eVxuICBpZiAocm91dGUuYmxpenphcmQpIHtcbiAgICBzcGVlZCAqPSB1bmxvY2tlZFVwZ3JhZGVzLmhhcygnd2ludGVyX3RhY2snKSA/IDAuNjggOiAwLjM2O1xuICB9XG5cbiAgLy8gQmFuZGl0IHJpc2sgcGVuYWx0eSBpbiBwYXRoZmluZGluZyBzbyBjb3VyaWVycyBwcmVmZXIgZ3VhcmRlZCByb3V0ZXNcbiAgY29uc3QgZ3VhcmRlZCA9IEJvb2xlYW4oZnJvbU5vZGU/LnJlaW5mb3JjZWQgfHwgdG9Ob2RlPy5yZWluZm9yY2VkKTtcbiAgaWYgKHJvdXRlLmJhbmRpdHMgJiYgIWd1YXJkZWQpIHtcbiAgICBzcGVlZCAqPSAwLjY7XG4gIH1cblxuICAvLyBTbGlnaHQgdGVycmFpbiBtb2RpZmllclxuICBpZiAocm91dGUudGVycmFpbiA9PT0gJ21vdW50YWluJykgc3BlZWQgKj0gMC45MjtcbiAgaWYgKHJvdXRlLnRlcnJhaW4gPT09ICdkZXNlcnQnKSBzcGVlZCAqPSAwLjk1O1xuXG4gIC8vIFByZWZlciBidWlsdCBzdGF0aW9ucyBzbGlnaHRseSBldmVuIGF0IGVxdWFsIGRpc3RhbmNlXG4gIGlmICh0b05vZGUgJiYgdG9Ob2RlLmJ1aWx0ICYmIHRvTm9kZS5ob3JzZXMgPiAwKSB7XG4gICAgc3BlZWQgKj0gMS4wNjtcbiAgfVxuXG4gIHJldHVybiByb3V0ZS5kaXN0YW5jZSAvIE1hdGgubWF4KDYsIHNwZWVkKTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQ09TVFMsXG4gIERFQ1JFRV9URU1QTEFURVMsXG4gIE1BUF9OT0RFUyxcbiAgTUFQX1JPVVRFUyxcbiAgVFVUT1JJQUxfU1RFUFMsXG4gIFVQR1JBREVTLFxufSBmcm9tICcuLi9kYXRhL25ldHdvcmtEYXRhJztcbmltcG9ydCB0eXBlIHtcbiAgQ291cmllcixcbiAgRGVjcmVlLFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgTWFwTm9kZVN0YXRlLFxuICBNYXBSb3V0ZVN0YXRlLFxuICBQYXRoUmVzdWx0LFxuICBVcGdyYWRlSWQsXG4gIFdpemFyZFRvcGljLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBmaW5kT3B0aW1hbFBhdGggfSBmcm9tICcuL3BhdGhmaW5kaW5nJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICBzdGF0ZUNoYW5nZWQ6IFtdO1xuICB0b2FzdDogW21lc3NhZ2U6IHN0cmluZywga2luZDogJ2luZm8nIHwgJ3N1Y2Nlc3MnIHwgJ2FsZXJ0J107XG4gIGZsb2F0aW5nVGV4dDogW3g6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmddO1xuICBjb3VyaWVyQXJyaXZlZDogW2RlY3JlZTogRGVjcmVlLCBjb3VyaWVyOiBDb3VyaWVyLCB4OiBudW1iZXIsIHk6IG51bWJlcl07XG4gIGNvdXJpZXJEaXNwYXRjaGVkOiBbZGVjcmVlOiBEZWNyZWUsIGNvdXJpZXI6IENvdXJpZXJdO1xuICBzdGF0aW9uQnVpbHQ6IFtub2RlOiBNYXBOb2RlU3RhdGVdO1xuICBzdGF0aW9uUmVzdG9ja2VkOiBbbm9kZTogTWFwTm9kZVN0YXRlXTtcbiAgdXBncmFkZUJvdWdodDogW2lkOiBVcGdyYWRlSWRdO1xuICBoYXphcmRUcmlnZ2VyZWQ6IFtraW5kOiAnYmxpenphcmQnIHwgJ2JhbmRpdHMnIHwgJ3dlYXInLCByb3V0ZU9yTm9kZUlkOiBzdHJpbmddO1xuICB3aXphcmRQcm9tcHQ6IFt0b3BpYzogV2l6YXJkVG9waWNdO1xuICBnYW1lT3ZlcjogW3JlYXNvbjogc3RyaW5nXTtcbn1cblxuZXhwb3J0IGNsYXNzIFlhbVNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInID0gJ3RpdGxlJztcbiAgcHVibGljIGZhdm9yID0gMTIwO1xuICBwdWJsaWMgaG9ub3IgPSAwO1xuICBwdWJsaWMgaGlnaFNjb3JlID0gMDtcbiAgcHVibGljIGxpdmVzID0gMzsgLy8gSW1wZXJpYWwgU2VhbHNcbiAgcHVibGljIGVyYSA9IDE7XG4gIHB1YmxpYyBkZWxpdmVyaWVzID0gMDtcbiAgcHVibGljIHN0cmVhayA9IDA7XG4gIHB1YmxpYyBzcGVlZE11bHRpcGxpZXIgPSAxO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG4gIHB1YmxpYyB3aXphcmRQYXVzZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgdHV0b3JpYWxTdGVwID0gLTE7IC8vIDAuLjMgd2hlbiBhY3RpdmUsIC0xIHdoZW4gZG9uZS9za2lwcGVkXG4gIHB1YmxpYyBzZWVuV2l6YXJkcyA9IG5ldyBTZXQ8V2l6YXJkVG9waWM+KCk7XG4gIHB1YmxpYyB1bmxvY2tlZFVwZ3JhZGVzID0gbmV3IFNldDxVcGdyYWRlSWQ+KCk7XG5cbiAgcHVibGljIG5vZGVzID0gbmV3IE1hcDxzdHJpbmcsIE1hcE5vZGVTdGF0ZT4oKTtcbiAgcHVibGljIHJvdXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBNYXBSb3V0ZVN0YXRlPigpO1xuICBwdWJsaWMgZGVjcmVlczogRGVjcmVlW10gPSBbXTtcbiAgcHVibGljIGNvdXJpZXJzOiBDb3VyaWVyW10gPSBbXTtcblxuICBwdWJsaWMgc2VsZWN0ZWROb2RlSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgc2VsZWN0ZWRSb3V0ZUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHByZXZpZXdEZWNyZWVJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSBlbGFwc2VkU2VjID0gMDtcbiAgcHJpdmF0ZSBuZXh0RGVjcmVlVGltZXIgPSA2O1xuICBwcml2YXRlIG5leHRIYXphcmRUaW1lciA9IDE4O1xuICBwcml2YXRlIGZvZGRlclJlZ2VuVGltZXIgPSAwO1xuICBwcml2YXRlIGlkQ291bnRlciA9IDE7XG4gIHByaXZhdGUgcm5nU3RhdGUgPSAxMzUyO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5pbml0TmV0d29yaygpO1xuICAgIHRoaXMuc3Bhd25UaXRsZURlbW9Db3VyaWVycygpO1xuICB9XG5cbiAgcHJpdmF0ZSByYW5kKCk6IG51bWJlciB7XG4gICAgdGhpcy5ybmdTdGF0ZSA9ICh0aGlzLnJuZ1N0YXRlICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1N0YXRlIC8gMHhmZmZmZmZmZjtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdE5ldHdvcmsoKTogdm9pZCB7XG4gICAgdGhpcy5ub2Rlcy5jbGVhcigpO1xuICAgIHRoaXMucm91dGVzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBjZmcgb2YgTUFQX05PREVTKSB7XG4gICAgICBjb25zdCBpc0h1YiA9IGNmZy5raW5kID09PSAnaHViJztcbiAgICAgIHRoaXMubm9kZXMuc2V0KGNmZy5pZCwge1xuICAgICAgICAuLi5jZmcsXG4gICAgICAgIGJ1aWx0OiBpc0h1YixcbiAgICAgICAgcmVpbmZvcmNlZDogZmFsc2UsXG4gICAgICAgIGhvcnNlczogaXNIdWIgPyAxMCA6IDAsXG4gICAgICAgIG1heEhvcnNlczogaXNIdWIgPyAxMCA6IDgsXG4gICAgICAgIGR1cmFiaWxpdHk6IDEwMCxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IHIgb2YgTUFQX1JPVVRFUykge1xuICAgICAgdGhpcy5yb3V0ZXMuc2V0KHIuaWQsIHtcbiAgICAgICAgLi4ucixcbiAgICAgICAgd2VhcjogMCxcbiAgICAgICAgYmxpenphcmQ6IGZhbHNlLFxuICAgICAgICBibGl6emFyZFRpbWVyOiAwLFxuICAgICAgICBiYW5kaXRzOiBmYWxzZSxcbiAgICAgICAgYmFuZGl0VGltZXI6IDAsXG4gICAgICAgIGNsb3NlZDogZmFsc2UsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduVGl0bGVEZW1vQ291cmllcnMoKTogdm9pZCB7XG4gICAgdGhpcy5jb3VyaWVycyA9IFtdO1xuICAgIGNvbnN0IGRlbW9QYWlyczogQXJyYXk8W3N0cmluZywgc3RyaW5nXT4gPSBbXG4gICAgICBbJ2toYW5iYWxpcScsICdzYXJhaSddLFxuICAgICAgWydzYXJhaScsICdraGFuYmFsaXEnXSxcbiAgICAgIFsna2FzaGdhcicsICdrYXJha29ydW0nXSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgW29yaWcsIGRlc3RdIG9mIGRlbW9QYWlycykge1xuICAgICAgY29uc3QgcmVzID0gZmluZE9wdGltYWxQYXRoKG9yaWcsIGRlc3QsIHRoaXMubm9kZXMsIHRoaXMucm91dGVzLCB0aGlzLnVubG9ja2VkVXBncmFkZXMpO1xuICAgICAgaWYgKHJlcyAmJiByZXMubm9kZXMubGVuZ3RoID49IDIpIHtcbiAgICAgICAgY29uc3Qgc3RhcnQgPSB0aGlzLm5vZGVzLmdldChyZXMubm9kZXNbMF0pITtcbiAgICAgICAgdGhpcy5jb3VyaWVycy5wdXNoKHtcbiAgICAgICAgICBpZDogYGRlbW9fJHt0aGlzLmlkQ291bnRlcisrfWAsXG4gICAgICAgICAgZGVjcmVlSWQ6ICdkZW1vJyxcbiAgICAgICAgICBwYXRoOiByZXMubm9kZXMsXG4gICAgICAgICAgc2VnbWVudEluZGV4OiAwLFxuICAgICAgICAgIHNlZ21lbnRQcm9ncmVzczogdGhpcy5yYW5kKCkgKiAwLjYsXG4gICAgICAgICAgeDogc3RhcnQueCxcbiAgICAgICAgICB5OiBzdGFydC55LFxuICAgICAgICAgIGFuZ2xlOiAwLFxuICAgICAgICAgIGZyZXNoSG9yc2U6IHRydWUsXG4gICAgICAgICAgc3RhbWluYTogMTAwLFxuICAgICAgICAgIHNwZWVkRmFjdG9yOiAxLjUsXG4gICAgICAgICAgdHJhaWw6IFtdLFxuICAgICAgICAgIGRlbGF5ZWRCeUJhbmRpdHM6IGZhbHNlLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKHdpdGhUdXRvcmlhbDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuaW5pdE5ldHdvcmsoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmZhdm9yID0gMTIwO1xuICAgIHRoaXMuaG9ub3IgPSAwO1xuICAgIHRoaXMubGl2ZXMgPSAzO1xuICAgIHRoaXMuZXJhID0gMTtcbiAgICB0aGlzLmRlbGl2ZXJpZXMgPSAwO1xuICAgIHRoaXMuc3RyZWFrID0gMDtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IDE7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLndpemFyZFBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2VlbldpemFyZHMuY2xlYXIoKTtcbiAgICB0aGlzLnVubG9ja2VkVXBncmFkZXMuY2xlYXIoKTtcbiAgICB0aGlzLmRlY3JlZXMgPSBbXTtcbiAgICB0aGlzLmNvdXJpZXJzID0gW107XG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZFJvdXRlSWQgPSBudWxsO1xuICAgIHRoaXMucHJldmlld0RlY3JlZUlkID0gbnVsbDtcbiAgICB0aGlzLmVsYXBzZWRTZWMgPSAwO1xuICAgIHRoaXMuZm9kZGVyUmVnZW5UaW1lciA9IDA7XG4gICAgdGhpcy5ybmdTdGF0ZSA9IDEzNTI7XG5cbiAgICBpZiAod2l0aFR1dG9yaWFsKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDA7XG4gICAgICB0aGlzLm5leHREZWNyZWVUaW1lciA9IDk5OTtcbiAgICAgIHRoaXMubmV4dEhhemFyZFRpbWVyID0gOTk5O1xuICAgICAgLy8gU3Bhd24gdGhlIGludHJvZHVjdG9yeSBkZWNyZWUgZnJvbSBLaGFuYmFsaXEgdG8gS2FyYWtvcnVtXG4gICAgICB0aGlzLnNwYXduU3BlY2lmaWNEZWNyZWUoXG4gICAgICAgICdraGFuYmFsaXEnLFxuICAgICAgICAna2FyYWtvcnVtJyxcbiAgICAgICAgJ0ltcGVyaWFsIFJlbGF5IENoYXJ0ZXInLFxuICAgICAgICAnRGVsaXZlciB0aGUgZm91bmRpbmcgcmVsYXkgZGVjcmVlIGZyb20gS2hhbmJhbGlxIHRvIEthcmFrb3J1bS4nLFxuICAgICAgICA5MCxcbiAgICAgICAgNDUsXG4gICAgICAgIDI1XG4gICAgICApO1xuICAgICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9ICdvcmtob24nO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IC0xO1xuICAgICAgLy8gR2l2ZSAxIHN0YXJ0ZXIgc3RhdGlvbiBpbiBmcmVlIHBsYXkgc28gYWN0aW9uIHN0YXJ0cyBicmlza2x5XG4gICAgICBjb25zdCBvcmtob24gPSB0aGlzLm5vZGVzLmdldCgnb3JraG9uJyk7XG4gICAgICBpZiAob3JraG9uKSB7XG4gICAgICAgIG9ya2hvbi5idWlsdCA9IHRydWU7XG4gICAgICAgIG9ya2hvbi5ob3JzZXMgPSA2O1xuICAgICAgfVxuICAgICAgdGhpcy5uZXh0RGVjcmVlVGltZXIgPSA0O1xuICAgICAgdGhpcy5uZXh0SGF6YXJkVGltZXIgPSAxNjtcbiAgICAgIHRoaXMuc3Bhd25TcGVjaWZpY0RlY3JlZShcbiAgICAgICAgJ2toYW5iYWxpcScsXG4gICAgICAgICdrYXJha29ydW0nLFxuICAgICAgICAnR3JhaW4gUmVsaWVmIE9yZGVyJyxcbiAgICAgICAgJ1VyZ2VudCBoYXJ2ZXN0IGRpc3BhdGNoIGZvciB0aGUgY2VudHJhbCBzdGVwcGUuJyxcbiAgICAgICAgNTgsXG4gICAgICAgIDQ1LFxuICAgICAgICAyNVxuICAgICAgKTtcbiAgICAgIHRoaXMuc3Bhd25TcGVjaWZpY0RlY3JlZShcbiAgICAgICAgJ2thcmFrb3J1bScsXG4gICAgICAgICdrYXNoZ2FyJyxcbiAgICAgICAgJ1NpbGsgUm9hZCBUYXJpZmYgQ2hhcnRlcicsXG4gICAgICAgICdVcGRhdGVkIGNhcmF2YW4gc2NoZWR1bGVzIGZvciB0aGUgVGFyaW0gT2FzaXMuJyxcbiAgICAgICAgNjgsXG4gICAgICAgIDU1LFxuICAgICAgICAzMFxuICAgICAgKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHNraXBUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IC0xKSByZXR1cm47XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAtMTtcbiAgICB0aGlzLm5leHREZWNyZWVUaW1lciA9IDU7XG4gICAgdGhpcy5uZXh0SGF6YXJkVGltZXIgPSAxNDtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1R1dG9yaWFsIHNraXBwZWQgXHUyMDE0IGZ1bGwgRXVyYXNpYW4gcmVsYXkgYWN0aXZlIScsICdpbmZvJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyByZXN0YXJ0VHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydE5ld0dhbWUodHJ1ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U3BlZWQobXVsdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zcGVlZE11bHRpcGxpZXIgPSBtdWx0O1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVQYXVzZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9ICF0aGlzLnBhdXNlZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHNldFdpemFyZFBhdXNlZChmbGFnOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy53aXphcmRQYXVzZWQgPSBmbGFnO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Tm9kZShub2RlSWQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkTm9kZUlkID0gbm9kZUlkO1xuICAgIHRoaXMuc2VsZWN0ZWRSb3V0ZUlkID0gbnVsbDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFJvdXRlKHJvdXRlSWQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkUm91dGVJZCA9IHJvdXRlSWQ7XG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQcmV2aWV3RGVjcmVlKGRlY3JlZUlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5wcmV2aWV3RGVjcmVlSWQgPSBkZWNyZWVJZDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSb3V0ZUJldHdlZW4oYTogc3RyaW5nLCBiOiBzdHJpbmcpOiBNYXBSb3V0ZVN0YXRlIHwgdW5kZWZpbmVkIHtcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yb3V0ZXMudmFsdWVzKCkpIHtcbiAgICAgIGlmICgoci5mcm9tID09PSBhICYmIHIudG8gPT09IGIpIHx8IChyLmZyb20gPT09IGIgJiYgci50byA9PT0gYSkpIHtcbiAgICAgICAgcmV0dXJuIHI7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cblxuICBwdWJsaWMgZ2V0UGF0aEZvckRlY3JlZShkZWNyZWU6IERlY3JlZSk6IFBhdGhSZXN1bHQgfCBudWxsIHtcbiAgICByZXR1cm4gZmluZE9wdGltYWxQYXRoKFxuICAgICAgZGVjcmVlLm9yaWdpbklkLFxuICAgICAgZGVjcmVlLmRlc3RpbmF0aW9uSWQsXG4gICAgICB0aGlzLm5vZGVzLFxuICAgICAgdGhpcy5yb3V0ZXMsXG4gICAgICB0aGlzLnVubG9ja2VkVXBncmFkZXNcbiAgICApO1xuICB9XG5cbiAgcHVibGljIGJ1aWxkU3RhdGlvbihub2RlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzLmdldChub2RlSWQpO1xuICAgIGlmICghbm9kZSB8fCBub2RlLmtpbmQgIT09ICdzaXRlJyB8fCBub2RlLmJ1aWx0KSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuZmF2b3IgPCBDT1NUUy5idWlsZFN0YXRpb24pIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAke0NPU1RTLmJ1aWxkU3RhdGlvbn0gRmF2b3IgdG8gYnVpbGQgYSBzdGF0aW9uLmAsICdhbGVydCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuZmF2b3IgLT0gQ09TVFMuYnVpbGRTdGF0aW9uO1xuICAgIG5vZGUuYnVpbHQgPSB0cnVlO1xuICAgIG5vZGUuaG9yc2VzID0gNjtcbiAgICBub2RlLm1heEhvcnNlcyA9IDg7XG4gICAgbm9kZS5kdXJhYmlsaXR5ID0gMTAwO1xuXG4gICAgdGhpcy5lbWl0KCdzdGF0aW9uQnVpbHQnLCBub2RlKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIG5vZGUueCwgbm9kZS55IC0gMjYsICdTdGF0aW9uIEJ1aWx0IScsICcjZmZlMjk0Jyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBSZW1vdW50IFN0YXRpb24gYnVpbHQgYXQgJHtub2RlLm5hbWV9IWAsICdzdWNjZXNzJyk7XG5cbiAgICAvLyBUdXRvcmlhbCBwcm9ncmVzc2lvblxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMCAmJiBub2RlSWQgPT09ICdvcmtob24nKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDE7XG4gICAgICB0aGlzLnNlbGVjdGVkTm9kZUlkID0gbnVsbDtcbiAgICB9IGVsc2UgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAzICYmIChub2RlSWQgPT09ICd0dXJwYW4nIHx8IG5vZGVJZCA9PT0gJ2R1bmh1YW5nJykpIHtcbiAgICAgIHRoaXMuZmluaXNoVHV0b3JpYWwoKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJlc3RvY2tTdGF0aW9uKG5vZGVJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgY29uc3Qgbm9kZSA9IHRoaXMubm9kZXMuZ2V0KG5vZGVJZCk7XG4gICAgaWYgKCFub2RlIHx8ICFub2RlLmJ1aWx0IHx8IG5vZGUuaG9yc2VzID49IG5vZGUubWF4SG9yc2VzKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuZmF2b3IgPCBDT1NUUy5yZXN0b2NrSG9yc2VzKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYE5lZWQgJHtDT1NUUy5yZXN0b2NrSG9yc2VzfSBGYXZvciB0byByZXN0b2NrIGhvcnNlcyAmIGZvZGRlci5gLCAnYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmZhdm9yIC09IENPU1RTLnJlc3RvY2tIb3JzZXM7XG4gICAgbm9kZS5ob3JzZXMgPSBNYXRoLm1pbihub2RlLm1heEhvcnNlcywgbm9kZS5ob3JzZXMgKyA1KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRpb25SZXN0b2NrZWQnLCBub2RlKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIG5vZGUueCwgbm9kZS55IC0gMjYsICcrNSBIb3JzZXMgJiBGb2RkZXInLCAnIzY5ZDg4NCcpO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAyICYmIG5vZGVJZCA9PT0gJ29ya2hvbicpIHtcbiAgICAgIHRoaXMuYWR2YW5jZVRvQmxpenphcmRUdXRvcmlhbFN0ZXAoKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJlcGFpclN0YXRpb24obm9kZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCBub2RlID0gdGhpcy5ub2Rlcy5nZXQobm9kZUlkKTtcbiAgICBpZiAoIW5vZGUgfHwgIW5vZGUuYnVpbHQgfHwgbm9kZS5kdXJhYmlsaXR5ID49IDk4KSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuZmF2b3IgPCBDT1NUUy5yZXBhaXJTdGF0aW9uKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYE5lZWQgJHtDT1NUUy5yZXBhaXJTdGF0aW9ufSBGYXZvciB0byByZXBhaXIgc3RhdGlvbi5gLCAnYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmZhdm9yIC09IENPU1RTLnJlcGFpclN0YXRpb247XG4gICAgbm9kZS5kdXJhYmlsaXR5ID0gMTAwO1xuICAgIC8vIEFsc28gcmVzdG9yZSBwYXJ0aWFsIHdlYXIgb24gY29ubmVjdGVkIHJvdXRlc1xuICAgIGZvciAoY29uc3QgciBvZiB0aGlzLnJvdXRlcy52YWx1ZXMoKSkge1xuICAgICAgaWYgKHIuZnJvbSA9PT0gbm9kZUlkIHx8IHIudG8gPT09IG5vZGVJZCkge1xuICAgICAgICByLndlYXIgPSBNYXRoLm1heCgwLCByLndlYXIgLSAzNSk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGlvblJlc3RvY2tlZCcsIG5vZGUpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywgbm9kZS54LCBub2RlLnkgLSAyNiwgJ1JlcGFpcmVkIDEwMCUnLCAnIzU3ZTBkMicpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVpbmZvcmNlU3RhdGlvbihub2RlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzLmdldChub2RlSWQpO1xuICAgIGlmICghbm9kZSB8fCAhbm9kZS5idWlsdCB8fCBub2RlLnJlaW5mb3JjZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5mYXZvciA8IENPU1RTLnJlaW5mb3JjZVN0YWJsZSkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7Q09TVFMucmVpbmZvcmNlU3RhYmxlfSBGYXZvciBmb3IgYSBSZWluZm9yY2VkIFN0YWJsZS5gLCAnYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmZhdm9yIC09IENPU1RTLnJlaW5mb3JjZVN0YWJsZTtcbiAgICBub2RlLnJlaW5mb3JjZWQgPSB0cnVlO1xuICAgIG5vZGUubWF4SG9yc2VzID0gMTQ7XG4gICAgbm9kZS5ob3JzZXMgPSBNYXRoLm1pbihub2RlLm1heEhvcnNlcywgbm9kZS5ob3JzZXMgKyA0KTtcbiAgICBub2RlLmR1cmFiaWxpdHkgPSAxMDA7XG5cbiAgICAvLyBDbGVhciBhY3RpdmUgYmFuZGl0cyBvbiBjb25uZWN0ZWQgcm91dGVzIVxuICAgIGZvciAoY29uc3QgciBvZiB0aGlzLnJvdXRlcy52YWx1ZXMoKSkge1xuICAgICAgaWYgKChyLmZyb20gPT09IG5vZGVJZCB8fCByLnRvID09PSBub2RlSWQpICYmIHIuYmFuZGl0cykge1xuICAgICAgICByLmJhbmRpdHMgPSBmYWxzZTtcbiAgICAgICAgci5iYW5kaXRUaW1lciA9IDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCd1cGdyYWRlQm91Z2h0JywgJ3N3aWZ0X3N0ZWVkcycpOyAvLyByZXVzZSBmYW5mYXJlIGF1ZGlvXG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBub2RlLngsIG5vZGUueSAtIDI4LCAnUmVpbmZvcmNlZCBTdGFibGUhJywgJyNmZmUyOTQnKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7bm9kZS5uYW1lfSBmb3J0aWZpZWQhIEd1YXJkcyBub3cgcmVwZWwgYmFuZGl0cyBvbiBhZGphY2VudCByb3V0ZXMuYCwgJ3N1Y2Nlc3MnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVJvdXRlQ2xvc2VkKHJvdXRlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHJvdXRlID0gdGhpcy5yb3V0ZXMuZ2V0KHJvdXRlSWQpO1xuICAgIGlmICghcm91dGUpIHJldHVybiBmYWxzZTtcbiAgICByb3V0ZS5jbG9zZWQgPSAhcm91dGUuY2xvc2VkO1xuICAgIHRoaXMuZW1pdChcbiAgICAgICd0b2FzdCcsXG4gICAgICByb3V0ZS5jbG9zZWRcbiAgICAgICAgPyAnUm91dGUgY2xvc2VkIFx1MjAxNCBjb3VyaWVycyB3aWxsIGF1dG9tYXRpY2FsbHkgZGV0b3VyISdcbiAgICAgICAgOiAnUm91dGUgcmVvcGVuZWQgZm9yIGltcGVyaWFsIGNvdXJpZXJzLicsXG4gICAgICAnaW5mbydcbiAgICApO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMyAmJiByb3V0ZS5pZCA9PT0gJ3Jfa2FfYWwnICYmIHJvdXRlLmNsb3NlZCkge1xuICAgICAgdGhpcy5maW5pc2hUdXRvcmlhbCgpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJlcGFpclJvdXRlKHJvdXRlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHJvdXRlID0gdGhpcy5yb3V0ZXMuZ2V0KHJvdXRlSWQpO1xuICAgIGlmICghcm91dGUgfHwgcm91dGUud2VhciA8IDEwKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuZmF2b3IgPCBDT1NUUy5yZXBhaXJSb3V0ZSkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7Q09TVFMucmVwYWlyUm91dGV9IEZhdm9yIHRvIHJlcGFpciB0cmFpbCB3ZWFyLmAsICdhbGVydCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLmZhdm9yIC09IENPU1RTLnJlcGFpclJvdXRlO1xuICAgIHJvdXRlLndlYXIgPSAwO1xuICAgIGNvbnN0IGZyb20gPSB0aGlzLm5vZGVzLmdldChyb3V0ZS5mcm9tKSE7XG4gICAgY29uc3QgdG8gPSB0aGlzLm5vZGVzLmdldChyb3V0ZS50bykhO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgKGZyb20ueCArIHRvLngpIC8gMiwgKGZyb20ueSArIHRvLnkpIC8gMiwgJ1RyYWlsIFJlcGFpcmVkJywgJyM1N2UwZDInKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGJ1eVVwZ3JhZGUoaWQ6IFVwZ3JhZGVJZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnVubG9ja2VkVXBncmFkZXMuaGFzKGlkKSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNmZyA9IFVQR1JBREVTLmZpbmQoKHUpID0+IHUuaWQgPT09IGlkKTtcbiAgICBpZiAoIWNmZykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmhvbm9yIDwgY2ZnLmhvbm9yUmVxIHx8IHRoaXMuZmF2b3IgPCBjZmcuZmF2b3JDb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLmZhdm9yIC09IGNmZy5mYXZvckNvc3Q7XG4gICAgdGhpcy51bmxvY2tlZFVwZ3JhZGVzLmFkZChpZCk7XG4gICAgdGhpcy5lbWl0KCd1cGdyYWRlQm91Z2h0JywgaWQpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgVW5sb2NrZWQ6ICR7Y2ZnLm5hbWV9IWAsICdzdWNjZXNzJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaERlY3JlZShkZWNyZWVJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZGVjcmVlID0gdGhpcy5kZWNyZWVzLmZpbmQoKGQpID0+IGQuaWQgPT09IGRlY3JlZUlkICYmIGQuc3RhdHVzID09PSAncGVuZGluZycpO1xuICAgIGlmICghZGVjcmVlKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBwYXRoUmVzID0gdGhpcy5nZXRQYXRoRm9yRGVjcmVlKGRlY3JlZSk7XG4gICAgaWYgKCFwYXRoUmVzIHx8IHBhdGhSZXMubm9kZXMubGVuZ3RoIDwgMikge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdObyBvcGVuIHJvdXRlIGF2YWlsYWJsZSEgUmVvcGVuIGEgcGFzcyB0byBkaXNwYXRjaC4nLCAnYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBjb25zdCBzdGFydE5vZGUgPSB0aGlzLm5vZGVzLmdldChwYXRoUmVzLm5vZGVzWzBdKSE7XG4gICAgY29uc3QgY291cmllcjogQ291cmllciA9IHtcbiAgICAgIGlkOiBgY18ke3RoaXMuaWRDb3VudGVyKyt9YCxcbiAgICAgIGRlY3JlZUlkOiBkZWNyZWUuaWQsXG4gICAgICBwYXRoOiBwYXRoUmVzLm5vZGVzLFxuICAgICAgc2VnbWVudEluZGV4OiAwLFxuICAgICAgc2VnbWVudFByb2dyZXNzOiAwLFxuICAgICAgeDogc3RhcnROb2RlLngsXG4gICAgICB5OiBzdGFydE5vZGUueSxcbiAgICAgIGFuZ2xlOiAwLFxuICAgICAgZnJlc2hIb3JzZTogdHJ1ZSxcbiAgICAgIHN0YW1pbmE6IHRoaXMudW5sb2NrZWRVcGdyYWRlcy5oYXMoJ2dvbGRlbl9wYWl6YScpID8gMTIwIDogMTAwLFxuICAgICAgc3BlZWRGYWN0b3I6IDEuODUsXG4gICAgICB0cmFpbDogW3sgeDogc3RhcnROb2RlLngsIHk6IHN0YXJ0Tm9kZS55IH1dLFxuICAgICAgZGVsYXllZEJ5QmFuZGl0czogZmFsc2UsXG4gICAgfTtcblxuICAgIGRlY3JlZS5zdGF0dXMgPSAnZGlzcGF0Y2hlZCc7XG4gICAgZGVjcmVlLmNvdXJpZXJJZCA9IGNvdXJpZXIuaWQ7XG4gICAgdGhpcy5jb3VyaWVycy5wdXNoKGNvdXJpZXIpO1xuICAgIHRoaXMucHJldmlld0RlY3JlZUlkID0gbnVsbDtcblxuICAgIHRoaXMuZW1pdCgnY291cmllckRpc3BhdGNoZWQnLCBkZWNyZWUsIGNvdXJpZXIpO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICAvLyBTbGlnaHRseSByZWR1Y2UgT3JraG9uIHN0b2NrIGFmdGVyIGRpc3BhdGNoIHNvIFN0ZXAgMyByZXN0b2NrIGZlZWxzIG5hdHVyYWxcbiAgICAgIGNvbnN0IG9ya2hvbiA9IHRoaXMubm9kZXMuZ2V0KCdvcmtob24nKTtcbiAgICAgIGlmIChvcmtob24gJiYgb3JraG9uLmhvcnNlcyA+IDQpIHtcbiAgICAgICAgb3JraG9uLmhvcnNlcyA9IDQ7XG4gICAgICB9XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDI7XG4gICAgICB0aGlzLnNlbGVjdGVkTm9kZUlkID0gJ29ya2hvbic7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZVRvQmxpenphcmRUdXRvcmlhbFN0ZXAoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAzO1xuICAgIGNvbnN0IHBhc3MgPSB0aGlzLnJvdXRlcy5nZXQoJ3Jfa2FfYWwnKTtcbiAgICBpZiAocGFzcykge1xuICAgICAgcGFzcy5ibGl6emFyZCA9IHRydWU7XG4gICAgICBwYXNzLmJsaXp6YXJkVGltZXIgPSA1NTtcbiAgICB9XG4gICAgY29uc3QgcGFzczIgPSB0aGlzLnJvdXRlcy5nZXQoJ3JfYWxfaXInKTtcbiAgICBpZiAocGFzczIpIHtcbiAgICAgIHBhc3MyLmJsaXp6YXJkID0gdHJ1ZTtcbiAgICAgIHBhc3MyLmJsaXp6YXJkVGltZXIgPSA1NTtcbiAgICB9XG4gICAgdGhpcy5zcGF3blNwZWNpZmljRGVjcmVlKFxuICAgICAgJ2thcmFrb3J1bScsXG4gICAgICAna2FzaGdhcicsXG4gICAgICAnV2ludGVyIFBhc3MgRGV0b3VyJyxcbiAgICAgICdSb3V0ZSB0aGlzIHVyZ2VudCBkaXNwYXRjaCBhcm91bmQgdGhlIEFsdGFpIGJsaXp6YXJkIScsXG4gICAgICA4NSxcbiAgICAgIDU1LFxuICAgICAgMzBcbiAgICApO1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSAndHVycGFuJztcbiAgICB0aGlzLnRyaWdnZXJXaXphcmRPbmNlKCdibGl6emFyZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IC0xO1xuICAgIHRoaXMubmV4dERlY3JlZVRpbWVyID0gNjtcbiAgICB0aGlzLm5leHRIYXphcmRUaW1lciA9IDE2O1xuICAgIHRoaXMuZmF2b3IgKz0gMzA7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdUdXRvcmlhbCBjb21wbGV0ZSEgKzMwIEltcGVyaWFsIEZhdm9yIGJvbnVzIFx1MjAxNCBFdXJhc2lhIGF3YWl0cyEnLCAnc3VjY2VzcycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJXaXphcmRPbmNlKHRvcGljOiBXaXphcmRUb3BpYyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNlZW5XaXphcmRzLmhhcyh0b3BpYykpIHJldHVybjtcbiAgICB0aGlzLnNlZW5XaXphcmRzLmFkZCh0b3BpYyk7XG4gICAgdGhpcy53aXphcmRQYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMuZW1pdCgnd2l6YXJkUHJvbXB0JywgdG9waWMpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blNwZWNpZmljRGVjcmVlKFxuICAgIG9yaWdpbklkOiBzdHJpbmcsXG4gICAgZGVzdGluYXRpb25JZDogc3RyaW5nLFxuICAgIHRpdGxlOiBzdHJpbmcsXG4gICAgZmxhdm9yOiBzdHJpbmcsXG4gICAgZGVhZGxpbmVTZWM6IG51bWJlcixcbiAgICBmYXZvclJld2FyZDogbnVtYmVyLFxuICAgIGhvbm9yUmV3YXJkOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5kZWNyZWVzLnB1c2goe1xuICAgICAgaWQ6IGBkXyR7dGhpcy5pZENvdW50ZXIrK31gLFxuICAgICAgdGl0bGUsXG4gICAgICBmbGF2b3IsXG4gICAgICBvcmlnaW5JZCxcbiAgICAgIGRlc3RpbmF0aW9uSWQsXG4gICAgICBkZWFkbGluZVNlYyxcbiAgICAgIHJlbWFpbmluZ1NlYzogZGVhZGxpbmVTZWMsXG4gICAgICBmYXZvclJld2FyZCxcbiAgICAgIGhvbm9yUmV3YXJkLFxuICAgICAgc3RhdHVzOiAncGVuZGluZycsXG4gICAgICBjb3VyaWVySWQ6IG51bGwsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduUmFuZG9tRGVjcmVlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmRlY3JlZXMuZmlsdGVyKChkKSA9PiBkLnN0YXR1cyA9PT0gJ3BlbmRpbmcnIHx8IGQuc3RhdHVzID09PSAnZGlzcGF0Y2hlZCcpLmxlbmd0aCA+PSA0KSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGh1YnMgPSBbJ2toYW5iYWxpcScsICdrYXJha29ydW0nLCAna2FzaGdhcicsICdzYW1hcmthbmQnLCAnc2FyYWknXTtcbiAgICAvLyBFcmEgMSBmYXZvcnMgY2xvc2VyIGh1YnM7IEVyYSAyKyBzcGFucyB0aGUgd2hvbGUgY29udGluZW50XG4gICAgY29uc3QgcG9vbCA9IHRoaXMuZXJhID09PSAxID8gaHVicy5zbGljZSgwLCA0KSA6IGh1YnM7XG4gICAgY29uc3Qgb3JpZ2luSWQgPSBwb29sW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBwb29sLmxlbmd0aCldO1xuICAgIGNvbnN0IG90aGVycyA9IHBvb2wuZmlsdGVyKChoKSA9PiBoICE9PSBvcmlnaW5JZCk7XG4gICAgY29uc3QgZGVzdGluYXRpb25JZCA9IG90aGVyc1tNYXRoLmZsb29yKHRoaXMucmFuZCgpICogb3RoZXJzLmxlbmd0aCldO1xuXG4gICAgY29uc3QgcGF0aCA9IGZpbmRPcHRpbWFsUGF0aChcbiAgICAgIG9yaWdpbklkLFxuICAgICAgZGVzdGluYXRpb25JZCxcbiAgICAgIHRoaXMubm9kZXMsXG4gICAgICB0aGlzLnJvdXRlcyxcbiAgICAgIHRoaXMudW5sb2NrZWRVcGdyYWRlc1xuICAgICk7XG4gICAgY29uc3QgZXN0ID0gcGF0aCA/IHBhdGguZXN0aW1hdGVkU2VjIDogMjQ7XG4gICAgY29uc3QgZGVhZGxpbmVTZWMgPSBNYXRoLnJvdW5kKE1hdGgubWF4KDM2LCBlc3QgKiAyLjE1ICsgMTQgLSBNYXRoLm1pbig4LCB0aGlzLmVyYSAqIDEuNSkpKTtcbiAgICBjb25zdCB0cGwgPSBERUNSRUVfVEVNUExBVEVTW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBERUNSRUVfVEVNUExBVEVTLmxlbmd0aCldO1xuICAgIGNvbnN0IGhvcHMgPSBwYXRoID8gcGF0aC5ub2Rlcy5sZW5ndGggLSAxIDogMztcbiAgICBjb25zdCBmYXZvclJld2FyZCA9IDMwICsgaG9wcyAqIDk7XG4gICAgY29uc3QgaG9ub3JSZXdhcmQgPSAxOCArIGhvcHMgKiA2O1xuXG4gICAgdGhpcy5zcGF3blNwZWNpZmljRGVjcmVlKFxuICAgICAgb3JpZ2luSWQsXG4gICAgICBkZXN0aW5hdGlvbklkLFxuICAgICAgdHBsLnRpdGxlLFxuICAgICAgdHBsLmZsYXZvcixcbiAgICAgIGRlYWRsaW5lU2VjLFxuICAgICAgZmF2b3JSZXdhcmQsXG4gICAgICBob25vclJld2FyZFxuICAgICk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZXcgRGVjcmVlOiAke3RwbC50aXRsZX1gLCAnaW5mbycpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyUmFuZG9tSGF6YXJkKCk6IHZvaWQge1xuICAgIGNvbnN0IHJvbGwgPSB0aGlzLnJhbmQoKTtcbiAgICBpZiAocm9sbCA8IDAuNTUpIHtcbiAgICAgIC8vIEJsaXp6YXJkIG9uIGEgbm9ydGhlcm4gbW91bnRhaW4gcm91dGVcbiAgICAgIGNvbnN0IG1vdW50YWluUm91dGVzID0gWy4uLnRoaXMucm91dGVzLnZhbHVlcygpXS5maWx0ZXIoXG4gICAgICAgIChyKSA9PiByLnRlcnJhaW4gPT09ICdtb3VudGFpbicgJiYgIXIuYmxpenphcmRcbiAgICAgICk7XG4gICAgICBpZiAobW91bnRhaW5Sb3V0ZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBwaWNrID0gbW91bnRhaW5Sb3V0ZXNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIG1vdW50YWluUm91dGVzLmxlbmd0aCldO1xuICAgICAgICBwaWNrLmJsaXp6YXJkID0gdHJ1ZTtcbiAgICAgICAgcGljay5ibGl6emFyZFRpbWVyID0gMzIgKyB0aGlzLnJhbmQoKSAqIDE0O1xuICAgICAgICB0aGlzLmVtaXQoJ2hhemFyZFRyaWdnZXJlZCcsICdibGl6emFyZCcsIHBpY2suaWQpO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0JsaXp6YXJkIHdhcm5pbmcgb24gbm9ydGhlcm4gbW91bnRhaW4gcGFzcyEnLCAnYWxlcnQnKTtcbiAgICAgICAgdGhpcy50cmlnZ2VyV2l6YXJkT25jZSgnYmxpenphcmQnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEJhbmRpdCByYWlkIG9uIGFuIHVuZ3VhcmRlZCByb3V0ZVxuICAgIGNvbnN0IHVuZ3VhcmRlZCA9IFsuLi50aGlzLnJvdXRlcy52YWx1ZXMoKV0uZmlsdGVyKChyKSA9PiB7XG4gICAgICBpZiAoci5iYW5kaXRzIHx8IHIuYmxpenphcmQpIHJldHVybiBmYWxzZTtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLm5vZGVzLmdldChyLmZyb20pO1xuICAgICAgY29uc3QgYiA9IHRoaXMubm9kZXMuZ2V0KHIudG8pO1xuICAgICAgcmV0dXJuICFhPy5yZWluZm9yY2VkICYmICFiPy5yZWluZm9yY2VkO1xuICAgIH0pO1xuICAgIGlmICh1bmd1YXJkZWQubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgcGljayA9IHVuZ3VhcmRlZFtNYXRoLmZsb29yKHRoaXMucmFuZCgpICogdW5ndWFyZGVkLmxlbmd0aCldO1xuICAgICAgcGljay5iYW5kaXRzID0gdHJ1ZTtcbiAgICAgIHBpY2suYmFuZGl0VGltZXIgPSAzNiArIHRoaXMucmFuZCgpICogMTI7XG4gICAgICB0aGlzLmVtaXQoJ2hhemFyZFRyaWdnZXJlZCcsICdiYW5kaXRzJywgcGljay5pZCk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0JhbmRpdCByYWlkIHNwb3R0ZWQgb24gYW4gdW5ndWFyZGVkIHJvdXRlIScsICdhbGVydCcpO1xuICAgICAgdGhpcy50cmlnZ2VyV2l6YXJkT25jZSgnYmFuZGl0cycpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGVwKHJhd0R0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKHJhd0R0LCAwLjEpO1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnN0ZXBEZW1vQ291cmllcnMoZHQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkIHx8IHRoaXMud2l6YXJkUGF1c2VkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc2ltRHQgPSBkdCAqIHRoaXMuc3BlZWRNdWx0aXBsaWVyO1xuICAgIHRoaXMuZWxhcHNlZFNlYyArPSBzaW1EdDtcblxuICAgIC8vIDEuIEF1dG9tYXRlZCBGb2RkZXIgQ2FyYXZhbnMgdXBncmFkZVxuICAgIGlmICh0aGlzLnVubG9ja2VkVXBncmFkZXMuaGFzKCdmb2RkZXJfY2FyYXZhbnMnKSkge1xuICAgICAgdGhpcy5mb2RkZXJSZWdlblRpbWVyICs9IHNpbUR0O1xuICAgICAgaWYgKHRoaXMuZm9kZGVyUmVnZW5UaW1lciA+PSAxOCkge1xuICAgICAgICB0aGlzLmZvZGRlclJlZ2VuVGltZXIgPSAwO1xuICAgICAgICBmb3IgKGNvbnN0IG4gb2YgdGhpcy5ub2Rlcy52YWx1ZXMoKSkge1xuICAgICAgICAgIGlmIChuLmJ1aWx0ICYmIG4uaG9yc2VzIDwgbi5tYXhIb3JzZXMpIHtcbiAgICAgICAgICAgIG4uaG9yc2VzID0gTWF0aC5taW4obi5tYXhIb3JzZXMsIG4uaG9yc2VzICsgMSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gVXBkYXRlIFJvdXRlIEhhemFyZCBUaW1lcnNcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yb3V0ZXMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChyLmJsaXp6YXJkKSB7XG4gICAgICAgIHIuYmxpenphcmRUaW1lciAtPSBzaW1EdDtcbiAgICAgICAgaWYgKHIuYmxpenphcmRUaW1lciA8PSAwKSB7XG4gICAgICAgICAgci5ibGl6emFyZCA9IGZhbHNlO1xuICAgICAgICAgIHIuYmxpenphcmRUaW1lciA9IDA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChyLmJhbmRpdHMpIHtcbiAgICAgICAgci5iYW5kaXRUaW1lciAtPSBzaW1EdDtcbiAgICAgICAgaWYgKHIuYmFuZGl0VGltZXIgPD0gMCkge1xuICAgICAgICAgIHIuYmFuZGl0cyA9IGZhbHNlO1xuICAgICAgICAgIHIuYmFuZGl0VGltZXIgPSAwO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gU3Bhd24gRGVjcmVlcyAmIEhhemFyZHMgKG91dHNpZGUgdHV0b3JpYWwpXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAtMSkge1xuICAgICAgdGhpcy5uZXh0RGVjcmVlVGltZXIgLT0gc2ltRHQ7XG4gICAgICBpZiAodGhpcy5uZXh0RGVjcmVlVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnNwYXduUmFuZG9tRGVjcmVlKCk7XG4gICAgICAgIHRoaXMubmV4dERlY3JlZVRpbWVyID0gTWF0aC5tYXgoOSwgMTcgLSB0aGlzLmVyYSAqIDEuNCk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMubmV4dEhhemFyZFRpbWVyIC09IHNpbUR0O1xuICAgICAgaWYgKHRoaXMubmV4dEhhemFyZFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyUmFuZG9tSGF6YXJkKCk7XG4gICAgICAgIHRoaXMubmV4dEhhemFyZFRpbWVyID0gTWF0aC5tYXgoMTUsIDI1IC0gdGhpcy5lcmEgKiAxLjUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIFVwZGF0ZSBEZWNyZWVzIERlYWRsaW5lc1xuICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLmRlY3JlZXMpIHtcbiAgICAgIGlmIChkLnN0YXR1cyAhPT0gJ3BlbmRpbmcnICYmIGQuc3RhdHVzICE9PSAnZGlzcGF0Y2hlZCcpIGNvbnRpbnVlO1xuICAgICAgLy8gUGF1c2UgZGVhZGxpbmUgZGVjYXkgZHVyaW5nIGVhcmx5IHR1dG9yaWFsIHN0ZXBzIHNvIGxlYXJuZXJzIGFyZW4ndCBzdHJlc3NlZFxuICAgICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwIHx8IHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSBjb250aW51ZTtcblxuICAgICAgZC5yZW1haW5pbmdTZWMgLT0gc2ltRHQ7XG4gICAgICBpZiAoZC5yZW1haW5pbmdTZWMgPD0gMCkge1xuICAgICAgICBkLnJlbWFpbmluZ1NlYyA9IDA7XG4gICAgICAgIGQuc3RhdHVzID0gJ2V4cGlyZWQnO1xuICAgICAgICB0aGlzLnN0cmVhayA9IDA7XG4gICAgICAgIHRoaXMubGl2ZXMgLT0gMTtcbiAgICAgICAgLy8gUmVtb3ZlIGFzc29jaWF0ZWQgY291cmllciBpZiBpbiB0cmFuc2l0XG4gICAgICAgIGlmIChkLmNvdXJpZXJJZCkge1xuICAgICAgICAgIHRoaXMuY291cmllcnMgPSB0aGlzLmNvdXJpZXJzLmZpbHRlcigoYykgPT4gYy5pZCAhPT0gZC5jb3VyaWVySWQpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgRGVjcmVlIFwiJHtkLnRpdGxlfVwiIG1pc3NlZCBkZWFkbGluZSEgLTEgSW1wZXJpYWwgU2VhbGAsICdhbGVydCcpO1xuICAgICAgICB0aGlzLmVtaXQoJ2hhemFyZFRyaWdnZXJlZCcsICd3ZWFyJywgZC5vcmlnaW5JZCk7XG4gICAgICAgIGlmICh0aGlzLmxpdmVzIDw9IDApIHtcbiAgICAgICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgICAgdGhpcy5oaWdoU2NvcmUgPSBNYXRoLm1heCh0aGlzLmhpZ2hTY29yZSwgdGhpcy5ob25vcik7XG4gICAgICAgICAgdGhpcy5lbWl0KCdnYW1lT3ZlcicsICdBbGwgSW1wZXJpYWwgU2VhbHMgd2VyZSBsb3N0IHRvIG92ZXJkdWUgZGVjcmVlcy4nKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRyaW0gY29tcGxldGVkL2V4cGlyZWQgZGVjcmVlcyBvbGRlciB0aGFuIGxpc3QgY2FwXG4gICAgdGhpcy5kZWNyZWVzID0gdGhpcy5kZWNyZWVzLmZpbHRlcihcbiAgICAgIChkKSA9PiBkLnN0YXR1cyA9PT0gJ3BlbmRpbmcnIHx8IGQuc3RhdHVzID09PSAnZGlzcGF0Y2hlZCdcbiAgICApO1xuXG4gICAgLy8gNS4gTW92ZSBBY3RpdmUgQ291cmllcnNcbiAgICBjb25zdCBhcnJpdmVkQ291cmllcklkcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNvdXJpZXJzKSB7XG4gICAgICBjb25zdCBmcm9tSWQgPSBjLnBhdGhbYy5zZWdtZW50SW5kZXhdO1xuICAgICAgY29uc3QgdG9JZCA9IGMucGF0aFtjLnNlZ21lbnRJbmRleCArIDFdO1xuICAgICAgY29uc3QgZnJvbU5vZGUgPSB0aGlzLm5vZGVzLmdldChmcm9tSWQpO1xuICAgICAgY29uc3QgdG9Ob2RlID0gdGhpcy5ub2Rlcy5nZXQodG9JZCk7XG4gICAgICBjb25zdCByb3V0ZSA9IHRoaXMuZ2V0Um91dGVCZXR3ZWVuKGZyb21JZCwgdG9JZCk7XG4gICAgICBpZiAoIWZyb21Ob2RlIHx8ICF0b05vZGUgfHwgIXJvdXRlKSB7XG4gICAgICAgIGFycml2ZWRDb3VyaWVySWRzLmFkZChjLmlkKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGxldCBzcGVlZCA9IDI4O1xuICAgICAgaWYgKHRoaXMudW5sb2NrZWRVcGdyYWRlcy5oYXMoJ3N3aWZ0X3N0ZWVkcycpKSBzcGVlZCAqPSAxLjM7XG4gICAgICBzcGVlZCAqPSBjLmZyZXNoSG9yc2UgPyAxLjg1IDogMC42MjtcbiAgICAgIGlmIChyb3V0ZS5ibGl6emFyZCkge1xuICAgICAgICBzcGVlZCAqPSB0aGlzLnVubG9ja2VkVXBncmFkZXMuaGFzKCd3aW50ZXJfdGFjaycpID8gMC42OCA6IDAuMzY7XG4gICAgICB9XG4gICAgICBzcGVlZCAqPSAxIC0gKHJvdXRlLndlYXIgLyAxMDApICogMC4zNTtcblxuICAgICAgLy8gQmFuZGl0IGFtYnVzaCBjaGVjayBtaWR3YXkgYWxvbmcgdW5ndWFyZGVkIHJvdXRlXG4gICAgICBjb25zdCBndWFyZGVkID0gZnJvbU5vZGUucmVpbmZvcmNlZCB8fCB0b05vZGUucmVpbmZvcmNlZDtcbiAgICAgIGlmIChyb3V0ZS5iYW5kaXRzICYmICFndWFyZGVkICYmICFjLmRlbGF5ZWRCeUJhbmRpdHMgJiYgYy5zZWdtZW50UHJvZ3Jlc3MgPj0gMC40NSkge1xuICAgICAgICBjLmRlbGF5ZWRCeUJhbmRpdHMgPSB0cnVlO1xuICAgICAgICBjb25zdCBzdG9sZW4gPSBNYXRoLm1pbih0aGlzLmZhdm9yLCAxMik7XG4gICAgICAgIHRoaXMuZmF2b3IgLT0gc3RvbGVuO1xuICAgICAgICBjLmZyZXNoSG9yc2UgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBjLngsIGMueSAtIDI0LCBgQmFuZGl0IEFtYnVzaCEgLSR7c3RvbGVufSBGYXZvcmAsICcjZTQ1ODU4Jyk7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQSBjb3VyaWVyIHdhcyBhbWJ1c2hlZCBieSBiYW5kaXRzISBSZWluZm9yY2UgbmVhcmJ5IHN0YWJsZXMuJywgJ2FsZXJ0Jyk7XG4gICAgICAgIHRoaXMuZW1pdCgnaGF6YXJkVHJpZ2dlcmVkJywgJ2JhbmRpdHMnLCByb3V0ZS5pZCk7XG4gICAgICB9XG5cbiAgICAgIGMuc3BlZWRGYWN0b3IgPSBzcGVlZCAvIDI4O1xuICAgICAgYy5zZWdtZW50UHJvZ3Jlc3MgKz0gKHNwZWVkICogc2ltRHQpIC8gcm91dGUuZGlzdGFuY2U7XG5cbiAgICAgIC8vIEludGVycG9sYXRlIHBvc2l0aW9uXG4gICAgICBjb25zdCB0ID0gTWF0aC5taW4oMSwgYy5zZWdtZW50UHJvZ3Jlc3MpO1xuICAgICAgYy54ID0gZnJvbU5vZGUueCArICh0b05vZGUueCAtIGZyb21Ob2RlLngpICogdDtcbiAgICAgIGMueSA9IGZyb21Ob2RlLnkgKyAodG9Ob2RlLnkgLSBmcm9tTm9kZS55KSAqIHQ7XG4gICAgICBjLmFuZ2xlID0gTWF0aC5hdGFuMih0b05vZGUueSAtIGZyb21Ob2RlLnksIHRvTm9kZS54IC0gZnJvbU5vZGUueCk7XG5cbiAgICAgIGMudHJhaWwucHVzaCh7IHg6IGMueCwgeTogYy55IH0pO1xuICAgICAgaWYgKGMudHJhaWwubGVuZ3RoID4gMjIpIGMudHJhaWwuc2hpZnQoKTtcblxuICAgICAgaWYgKGMuc2VnbWVudFByb2dyZXNzID49IDEpIHtcbiAgICAgICAgLy8gQXBwbHkgdGVycmFpbiB3ZWFyIHRvIHJvdXRlIGFuZCBhcnJpdmFsIG5vZGVcbiAgICAgICAgcm91dGUud2VhciA9IE1hdGgubWluKDEwMCwgcm91dGUud2VhciArIChyb3V0ZS50ZXJyYWluID09PSAnbW91bnRhaW4nID8gOSA6IDYpKTtcbiAgICAgICAgYy5zZWdtZW50SW5kZXggKz0gMTtcbiAgICAgICAgYy5zZWdtZW50UHJvZ3Jlc3MgPSAwO1xuICAgICAgICBjLmRlbGF5ZWRCeUJhbmRpdHMgPSBmYWxzZTtcblxuICAgICAgICBpZiAoYy5zZWdtZW50SW5kZXggPj0gYy5wYXRoLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgICAvLyBBcnJpdmVkIGF0IGRlc3RpbmF0aW9uIGh1YiFcbiAgICAgICAgICBhcnJpdmVkQ291cmllcklkcy5hZGQoYy5pZCk7XG4gICAgICAgICAgY29uc3QgZGVjcmVlID0gdGhpcy5kZWNyZWVzLmZpbmQoKGQpID0+IGQuaWQgPT09IGMuZGVjcmVlSWQpO1xuICAgICAgICAgIGlmIChkZWNyZWUgJiYgZGVjcmVlLnN0YXR1cyA9PT0gJ2Rpc3BhdGNoZWQnKSB7XG4gICAgICAgICAgICBkZWNyZWUuc3RhdHVzID0gJ2RlbGl2ZXJlZCc7XG4gICAgICAgICAgICB0aGlzLmRlbGl2ZXJpZXMgKz0gMTtcbiAgICAgICAgICAgIHRoaXMuc3RyZWFrICs9IDE7XG4gICAgICAgICAgICBjb25zdCBwYWl6YU11bHQgPSB0aGlzLnVubG9ja2VkVXBncmFkZXMuaGFzKCdnb2xkZW5fcGFpemEnKSA/IDEuMjUgOiAxO1xuICAgICAgICAgICAgY29uc3Qgc3RyZWFrQm9udXMgPSBNYXRoLm1pbigyMCwgKHRoaXMuc3RyZWFrIC0gMSkgKiA0KTtcbiAgICAgICAgICAgIGNvbnN0IGZhdm9yR2FpbiA9IE1hdGgucm91bmQoKGRlY3JlZS5mYXZvclJld2FyZCArIHN0cmVha0JvbnVzKSAqIHBhaXphTXVsdCk7XG4gICAgICAgICAgICBjb25zdCBob25vckdhaW4gPSBNYXRoLnJvdW5kKChkZWNyZWUuaG9ub3JSZXdhcmQgKyBNYXRoLmZsb29yKHN0cmVha0JvbnVzIC8gMikpICogcGFpemFNdWx0KTtcbiAgICAgICAgICAgIHRoaXMuZmF2b3IgKz0gZmF2b3JHYWluO1xuICAgICAgICAgICAgdGhpcy5ob25vciArPSBob25vckdhaW47XG4gICAgICAgICAgICB0aGlzLmhpZ2hTY29yZSA9IE1hdGgubWF4KHRoaXMuaGlnaFNjb3JlLCB0aGlzLmhvbm9yKTtcblxuICAgICAgICAgICAgLy8gRXJhIHByb2dyZXNzaW9uIGV2ZXJ5IDQgZGVsaXZlcmllc1xuICAgICAgICAgICAgY29uc3QgbmV4dEVyYSA9IDEgKyBNYXRoLmZsb29yKHRoaXMuZGVsaXZlcmllcyAvIDQpO1xuICAgICAgICAgICAgaWYgKG5leHRFcmEgPiB0aGlzLmVyYSkge1xuICAgICAgICAgICAgICB0aGlzLmVyYSA9IG5leHRFcmE7XG4gICAgICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgSW1wZXJpYWwgUmVsYXkgcmVhY2hlZCBFcmEgJHt0aGlzLmVyYX0hYCwgJ3N1Y2Nlc3MnKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gVHJpZ2dlciBVcGdyYWRlcyBXaXphcmQgb25jZSBIb25vciA+PSA0MFxuICAgICAgICAgICAgaWYgKHRoaXMuaG9ub3IgPj0gNDAgJiYgdGhpcy50dXRvcmlhbFN0ZXAgPT09IC0xKSB7XG4gICAgICAgICAgICAgIHRoaXMudHJpZ2dlcldpemFyZE9uY2UoJ3VwZ3JhZGVzJyk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHRoaXMuZW1pdCgnY291cmllckFycml2ZWQnLCBkZWNyZWUsIGMsIHRvTm9kZS54LCB0b05vZGUueSk7XG4gICAgICAgICAgICB0aGlzLmVtaXQoXG4gICAgICAgICAgICAgICdmbG9hdGluZ1RleHQnLFxuICAgICAgICAgICAgICB0b05vZGUueCxcbiAgICAgICAgICAgICAgdG9Ob2RlLnkgLSAzMCxcbiAgICAgICAgICAgICAgYCske2Zhdm9yR2Fpbn0gRmF2b3IgICske2hvbm9yR2Fpbn0gSG9ub3JgLFxuICAgICAgICAgICAgICAnI2ZmZTI5NCdcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIEludGVybWVkaWF0ZSBub2RlOiBzd2FwIGhvcnNlIGlmIHN0b2NrZWQgc3RhdGlvbiFcbiAgICAgICAgICBjb25zdCBzdG9wTm9kZSA9IHRoaXMubm9kZXMuZ2V0KGMucGF0aFtjLnNlZ21lbnRJbmRleF0pO1xuICAgICAgICAgIGlmIChzdG9wTm9kZSkge1xuICAgICAgICAgICAgaWYgKHN0b3BOb2RlLmJ1aWx0ICYmIHN0b3BOb2RlLmhvcnNlcyA+IDApIHtcbiAgICAgICAgICAgICAgaWYgKHN0b3BOb2RlLmtpbmQgPT09ICdzaXRlJykge1xuICAgICAgICAgICAgICAgIHN0b3BOb2RlLmhvcnNlcyAtPSAxO1xuICAgICAgICAgICAgICAgIGNvbnN0IHdlYXJBbXQgPSBzdG9wTm9kZS5yZWluZm9yY2VkID8gNSA6IDExO1xuICAgICAgICAgICAgICAgIHN0b3BOb2RlLmR1cmFiaWxpdHkgPSBNYXRoLm1heCgxNSwgc3RvcE5vZGUuZHVyYWJpbGl0eSAtIHdlYXJBbXQpO1xuICAgICAgICAgICAgICAgIGlmIChzdG9wTm9kZS5kdXJhYmlsaXR5IDw9IDY1ICYmIHRoaXMudHV0b3JpYWxTdGVwID09PSAtMSkge1xuICAgICAgICAgICAgICAgICAgdGhpcy50cmlnZ2VyV2l6YXJkT25jZSgnd2VhcicpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBjLmZyZXNoSG9yc2UgPSB0cnVlO1xuICAgICAgICAgICAgICBjLnN0YW1pbmEgPSAxMDA7XG4gICAgICAgICAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywgc3RvcE5vZGUueCwgc3RvcE5vZGUueSAtIDIyLCAnRnJlc2ggSG9yc2UhJywgJyM1N2UwZDInKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGMuZnJlc2hIb3JzZSA9IGZhbHNlO1xuICAgICAgICAgICAgICBjLnN0YW1pbmEgPSAzNTtcbiAgICAgICAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBzdG9wTm9kZS54LCBzdG9wTm9kZS55IC0gMjIsICdGYXRpZ3VlZCEnLCAnI2U0NTg1OCcpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChhcnJpdmVkQ291cmllcklkcy5zaXplID4gMCkge1xuICAgICAgdGhpcy5jb3VyaWVycyA9IHRoaXMuY291cmllcnMuZmlsdGVyKChjKSA9PiAhYXJyaXZlZENvdXJpZXJJZHMuaGFzKGMuaWQpKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwRGVtb0NvdXJpZXJzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jb3VyaWVycykge1xuICAgICAgY29uc3QgZnJvbUlkID0gYy5wYXRoW2Muc2VnbWVudEluZGV4XTtcbiAgICAgIGNvbnN0IHRvSWQgPSBjLnBhdGhbYy5zZWdtZW50SW5kZXggKyAxXTtcbiAgICAgIGNvbnN0IGZyb21Ob2RlID0gdGhpcy5ub2Rlcy5nZXQoZnJvbUlkKTtcbiAgICAgIGNvbnN0IHRvTm9kZSA9IHRoaXMubm9kZXMuZ2V0KHRvSWQpO1xuICAgICAgY29uc3Qgcm91dGUgPSB0aGlzLmdldFJvdXRlQmV0d2Vlbihmcm9tSWQsIHRvSWQpO1xuICAgICAgaWYgKCFmcm9tTm9kZSB8fCAhdG9Ob2RlIHx8ICFyb3V0ZSkgY29udGludWU7XG5cbiAgICAgIGMuc2VnbWVudFByb2dyZXNzICs9ICg1NCAqIGR0KSAvIHJvdXRlLmRpc3RhbmNlO1xuICAgICAgY29uc3QgdCA9IE1hdGgubWluKDEsIGMuc2VnbWVudFByb2dyZXNzKTtcbiAgICAgIGMueCA9IGZyb21Ob2RlLnggKyAodG9Ob2RlLnggLSBmcm9tTm9kZS54KSAqIHQ7XG4gICAgICBjLnkgPSBmcm9tTm9kZS55ICsgKHRvTm9kZS55IC0gZnJvbU5vZGUueSkgKiB0O1xuICAgICAgYy5hbmdsZSA9IE1hdGguYXRhbjIodG9Ob2RlLnkgLSBmcm9tTm9kZS55LCB0b05vZGUueCAtIGZyb21Ob2RlLngpO1xuICAgICAgYy50cmFpbC5wdXNoKHsgeDogYy54LCB5OiBjLnkgfSk7XG4gICAgICBpZiAoYy50cmFpbC5sZW5ndGggPiAyMikgYy50cmFpbC5zaGlmdCgpO1xuXG4gICAgICBpZiAoYy5zZWdtZW50UHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICBjLnNlZ21lbnRJbmRleCArPSAxO1xuICAgICAgICBjLnNlZ21lbnRQcm9ncmVzcyA9IDA7XG4gICAgICAgIGlmIChjLnNlZ21lbnRJbmRleCA+PSBjLnBhdGgubGVuZ3RoIC0gMSkge1xuICAgICAgICAgIGMucGF0aC5yZXZlcnNlKCk7XG4gICAgICAgICAgYy5zZWdtZW50SW5kZXggPSAwO1xuICAgICAgICAgIGMudHJhaWwgPSBbXTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRDdXJyZW50VHV0b3JpYWxTdGVwKCkge1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA8IDAgfHwgdGhpcy50dXRvcmlhbFN0ZXAgPj0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gVFVUT1JJQUxfU1RFUFNbdGhpcy50dXRvcmlhbFN0ZXBdO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBidWlsdFN0YXRpb25zID0gWy4uLnRoaXMubm9kZXMudmFsdWVzKCldLmZpbHRlcihcbiAgICAgIChuKSA9PiBuLmtpbmQgPT09ICdzaXRlJyAmJiBuLmJ1aWx0XG4gICAgKS5sZW5ndGg7XG4gICAgY29uc3Qgc2VsID0gdGhpcy5zZWxlY3RlZE5vZGVJZCA/IHRoaXMubm9kZXMuZ2V0KHRoaXMuc2VsZWN0ZWROb2RlSWQpIDogbnVsbDtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiB0aGlzLmhvbm9yLFxuICAgICAgZmF2b3I6IHRoaXMuZmF2b3IsXG4gICAgICBob25vcjogdGhpcy5ob25vcixcbiAgICAgIGxpdmVzOiB0aGlzLmxpdmVzLFxuICAgICAgZXJhOiB0aGlzLmVyYSxcbiAgICAgIGRlbGl2ZXJpZXM6IHRoaXMuZGVsaXZlcmllcyxcbiAgICAgIHN0cmVhazogdGhpcy5zdHJlYWssXG4gICAgICBzcGVlZE11bHRpcGxpZXI6IHRoaXMuc3BlZWRNdWx0aXBsaWVyLFxuICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCB8fCB0aGlzLndpemFyZFBhdXNlZCxcbiAgICAgIHR1dG9yaWFsU3RlcDogdGhpcy50dXRvcmlhbFN0ZXAsXG4gICAgICBhY3RpdmVEZWNyZWVzOiB0aGlzLmRlY3JlZXMuZmlsdGVyKChkKSA9PiBkLnN0YXR1cyA9PT0gJ3BlbmRpbmcnIHx8IGQuc3RhdHVzID09PSAnZGlzcGF0Y2hlZCcpXG4gICAgICAgIC5sZW5ndGgsXG4gICAgICBhY3RpdmVDb3VyaWVyczogdGhpcy5jb3VyaWVycy5sZW5ndGgsXG4gICAgICBidWlsdFN0YXRpb25zLFxuICAgICAgaGlnaFNjb3JlOiB0aGlzLmhpZ2hTY29yZSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBzZWwgPyBzZWwueCA6IDEyMDAsXG4gICAgICAgIHk6IHNlbCA/IHNlbC55IDogNTYwLFxuICAgICAgICBzZWxlY3RlZE5vZGVJZDogdGhpcy5zZWxlY3RlZE5vZGVJZCxcbiAgICAgICAgc2VsZWN0ZWRSb3V0ZUlkOiB0aGlzLnNlbGVjdGVkUm91dGVJZCxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENPU1RTLCBVUEdSQURFUywgVk9DQUJfVEVSTVMsIFdJWkFSRF9UT1BJQ1MgfSBmcm9tICcuLi9kYXRhL25ldHdvcmtEYXRhJztcbmltcG9ydCB0eXBlIHsgTWFwTm9kZVN0YXRlLCBNYXBSb3V0ZVN0YXRlLCBXaXphcmRUb3BpYyB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB0eXBlIHsgUmVsYXlBdWRpbyB9IGZyb20gJy4uL2dhbWUvYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBNYXBTY2VuZSB9IGZyb20gJy4uL2dhbWUvTWFwU2NlbmUnO1xuaW1wb3J0IHR5cGUgeyBZYW1TaW11bGF0aW9uIH0gZnJvbSAnLi4vZ2FtZS9zaW11bGF0aW9uJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogWWFtU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBhdWRpbzogUmVsYXlBdWRpbztcbiAgcHJpdmF0ZSBnZXRTY2VuZTogKCkgPT4gTWFwU2NlbmUgfCBudWxsO1xuXG4gIHByaXZhdGUgdG9wSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1odWQnKSE7XG4gIHByaXZhdGUgZmF2b3JFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZmF2b3InKSE7XG4gIHByaXZhdGUgaG9ub3JFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtaG9ub3InKSE7XG4gIHByaXZhdGUgc2VhbHNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2VhbHMnKSE7XG4gIHByaXZhdGUgZXJhRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWVyYScpITtcblxuICBwcml2YXRlIGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpITtcbiAgcHJpdmF0ZSBidG5TcGVlZDEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLTEnKSE7XG4gIHByaXZhdGUgYnRuU3BlZWQyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZC0yJykhO1xuICBwcml2YXRlIGJ0blVwZ3JhZGVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi11cGdyYWRlcycpITtcbiAgcHJpdmF0ZSBidG5HbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnknKSE7XG4gIHByaXZhdGUgYnRuUmVzZXRDYW0gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc2V0LWNhbScpITtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhO1xuXG4gIHByaXZhdGUgdHV0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0dXRTdGVwVGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1zdGVwLXRhZycpITtcbiAgcHJpdmF0ZSB0dXRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdGl0bGUnKSE7XG4gIHByaXZhdGUgdHV0Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtYm9keScpITtcbiAgcHJpdmF0ZSBidG5UdXRTa2lwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtc2tpcCcpITtcblxuICBwcml2YXRlIGluc3BQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwZWN0b3ItcGFuZWwnKSE7XG4gIHByaXZhdGUgaW5zcFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtdGl0bGUnKSE7XG4gIHByaXZhdGUgaW5zcFN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXN1YicpITtcbiAgcHJpdmF0ZSBpbnNwTWV0cmljcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLW1ldHJpY3MnKSE7XG4gIHByaXZhdGUgaW5zcEFjdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1hY3Rpb25zJykhO1xuICBwcml2YXRlIGluc3BUaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC10aXAnKSE7XG5cbiAgcHJpdmF0ZSBkZWNyZWVzUGFuZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVjcmVlcy1wYW5lbCcpITtcbiAgcHJpdmF0ZSBkZWNyZWVzQ291bnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVjcmVlcy1jb3VudCcpITtcbiAgcHJpdmF0ZSBkZWNyZWVzTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWNyZWVzLWxpc3QnKSE7XG5cbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSB0aXRsZUhpZ2hzY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1oaWdoc2NvcmUnKSE7XG4gIHByaXZhdGUgd2l6YXJkTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2l6YXJkLW1vZGFsJykhO1xuICBwcml2YXRlIHdpektpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aXota2lja2VyJykhO1xuICBwcml2YXRlIHdpelRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dpei10aXRsZScpITtcbiAgcHJpdmF0ZSB3aXpCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dpei1ib2R5JykhO1xuICBwcml2YXRlIHdpelJlYWx3b3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aXotcmVhbHdvcmxkJykhO1xuXG4gIHByaXZhdGUgdXBncmFkZXNNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1cGdyYWRlcy1tb2RhbCcpITtcbiAgcHJpdmF0ZSB1cGdyYWRlc0xpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndXBncmFkZXMtbGlzdCcpITtcblxuICBwcml2YXRlIGdsb3NzYXJ5TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbW9kYWwnKSE7XG4gIHByaXZhdGUgZ2xvc3NhcnlMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWxpc3QnKSE7XG5cbiAgcHJpdmF0ZSBnYW1lb3Zlck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW1vZGFsJykhO1xuICBwcml2YXRlIGdvU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGdvU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tc3RhdHMnKSE7XG5cbiAgcHJpdmF0ZSB0b2FzdENvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1jb250YWluZXInKSE7XG4gIHByaXZhdGUgdm9jYWJUb29sdGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZvY2FiLXRvb2x0aXAnKSE7XG4gIHByaXZhdGUgdnRpcFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Z0aXAtdGl0bGUnKSE7XG4gIHByaXZhdGUgdnRpcEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndnRpcC1ib2R5JykhO1xuXG4gIHByaXZhdGUgbGFzdFVpUmVuZGVyTXMgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogWWFtU2ltdWxhdGlvbiwgYXVkaW86IFJlbGF5QXVkaW8sIGdldFNjZW5lOiAoKSA9PiBNYXBTY2VuZSB8IG51bGwpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5nZXRTY2VuZSA9IGdldFNjZW5lO1xuXG4gICAgdGhpcy5wb3B1bGF0ZUdsb3NzYXJ5KCk7XG4gICAgdGhpcy5iaW5kQ29udHJvbHMoKTtcbiAgICB0aGlzLmJpbmRTaW1FdmVudHMoKTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kQ29udHJvbHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKHRydWUpO1xuICAgICAgdGhpcy5yZW5kZXIodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWZyZWVwbGF5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKGZhbHNlKTtcbiAgICAgIHRoaXMucmVuZGVyKHRydWUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkMS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDEpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZDIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zZXRTcGVlZCgyKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVXBncmFkZXMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5VcGdyYWRlc01vZGFsKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXVwZ3JhZGVzLWNsb3NlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy51cGdyYWRlc01vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuc2ltLnNldFdpemFyZFBhdXNlZChmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc2V0V2l6YXJkUGF1c2VkKHRydWUpO1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnktY2xvc2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5zaW0uc2V0V2l6YXJkUGF1c2VkKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVwbGF5LXR1dG9yaWFsJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuc2ltLnJlc3RhcnRUdXRvcmlhbCgpO1xuICAgICAgdGhpcy5yZW5kZXIodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc2V0Q2FtLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5nZXRTY2VuZSgpPy5yZXNldENhbWVyYVZpZXcoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blR1dFNraXAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5za2lwVHV0b3JpYWwoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taW5zcC1jbG9zZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNlbGVjdE5vZGUobnVsbCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXdpei1jb250aW51ZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMud2l6YXJkTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5zaW0uc2V0V2l6YXJkUGF1c2VkKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGxheS1hZ2FpbicpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuZ2FtZW92ZXJNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgICAgdGhpcy5yZW5kZXIodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICAvLyBHbG9iYWwgZGVsZWdhdGVkIHZvY2FidWxhcnkgdG9vbHRpcCBoYW5kbGVyXG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXYpID0+IHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IGV2LnRhcmdldCBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG4gICAgICBjb25zdCBjaGlwID0gdGFyZ2V0Py5jbG9zZXN0KCcudm9jYWItdGVybScpIGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmIChjaGlwKSB7XG4gICAgICAgIGV2LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICB0aGlzLnNob3dWb2NhYlRvb2x0aXAoY2hpcC5kYXRhc2V0LnRlcm0gPz8gJycsIGNoaXApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoIXRhcmdldD8uY2xvc2VzdCgnI3ZvY2FiLXRvb2x0aXAnKSkge1xuICAgICAgICB0aGlzLnZvY2FiVG9vbHRpcC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHNcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChldikgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZXYuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgICAgfSBlbHNlIGlmIChldi5rZXkgPT09ICcxJykge1xuICAgICAgICB0aGlzLnNpbS5zZXRTcGVlZCgxKTtcbiAgICAgIH0gZWxzZSBpZiAoZXYua2V5ID09PSAnMicpIHtcbiAgICAgICAgdGhpcy5zaW0uc2V0U3BlZWQoMik7XG4gICAgICB9IGVsc2UgaWYgKGV2LmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0Tm9kZShudWxsKTtcbiAgICAgICAgdGhpcy52b2NhYlRvb2x0aXAuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU2ltRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoKSA9PiB0aGlzLnJlbmRlcigpKTtcblxuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2csIGtpbmQpID0+IHtcbiAgICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBlbC5jbGFzc05hbWUgPSBgdG9hc3QgJHtraW5kfWA7XG4gICAgICBlbC50ZXh0Q29udGVudCA9IG1zZztcbiAgICAgIHRoaXMudG9hc3RDb250YWluZXIuYXBwZW5kQ2hpbGQoZWwpO1xuICAgICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4gZWwucmVtb3ZlKCksIDMyMDApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2NvdXJpZXJBcnJpdmVkJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdiZWxsX2Fycml2YWwnLCAwLjg1KTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdjb3VyaWVyRGlzcGF0Y2hlZCcsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZGlzcGF0Y2gnLCAwLjcyKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0aW9uQnVpbHQnLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2J1aWxkJywgMC43NSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignc3RhdGlvblJlc3RvY2tlZCcsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncmVzdG9jaycsIDAuNyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbigndXBncmFkZUJvdWdodCcsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndXBncmFkZScsIDAuOCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignaGF6YXJkVHJpZ2dlcmVkJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdhbGVydCcsIDAuNjUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ3dpemFyZFByb21wdCcsICh0b3BpYzogV2l6YXJkVG9waWMpID0+IHtcbiAgICAgIHRoaXMuc2hvd1dpemFyZCh0b3BpYyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignZ2FtZU92ZXInLCAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICAgIHRoaXMuZ29TdW1tYXJ5LnRleHRDb250ZW50ID0gcmVhc29uO1xuICAgICAgdGhpcy5nb1N0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy1ib3hcIj48ZGl2IGNsYXNzPVwibWV0cmljLWxhYmVsXCI+RmluYWwgSG9ub3I8L2Rpdj48ZGl2IGNsYXNzPVwibWV0cmljLXZhbFwiPiR7dGhpcy5zaW0uaG9ub3J9PC9kaXY+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtYm94XCI+PGRpdiBjbGFzcz1cIm1ldHJpYy1sYWJlbFwiPkJlc3QgSG9ub3I8L2Rpdj48ZGl2IGNsYXNzPVwibWV0cmljLXZhbFwiPiR7dGhpcy5zaW0uaGlnaFNjb3JlfTwvZGl2PjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLWJveFwiPjxkaXYgY2xhc3M9XCJtZXRyaWMtbGFiZWxcIj5EZWxpdmVyaWVzPC9kaXY+PGRpdiBjbGFzcz1cIm1ldHJpYy12YWxcIj4ke3RoaXMuc2ltLmRlbGl2ZXJpZXN9PC9kaXY+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtYm94XCI+PGRpdiBjbGFzcz1cIm1ldHJpYy1sYWJlbFwiPk5ldHdvcmsgRXJhPC9kaXY+PGRpdiBjbGFzcz1cIm1ldHJpYy12YWxcIj5FcmEgJHt0aGlzLnNpbS5lcmF9PC9kaXY+PC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5nYW1lb3Zlck1vZGFsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcG9wdWxhdGVHbG9zc2FyeSgpOiB2b2lkIHtcbiAgICB0aGlzLmdsb3NzYXJ5TGlzdC5pbm5lckhUTUwgPSBWT0NBQl9URVJNUy5tYXAoXG4gICAgICAodCkgPT4gYFxuICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LXRlcm0tbmFtZVwiPiR7dC50ZXJtfTwvZGl2PlxuICAgICAgICA8cCBjbGFzcz1cImdsb3NzYXJ5LXRlcm0tZGVmXCI+JHt0LmRlZmluaXRpb259PC9wPlxuICAgICAgPC9kaXY+XG4gICAgYFxuICAgICkuam9pbignJyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dWb2NhYlRvb2x0aXAodGVybUlkOiBzdHJpbmcsIGFuY2hvcjogSFRNTEVsZW1lbnQpOiB2b2lkIHtcbiAgICBjb25zdCBlbnRyeSA9IFZPQ0FCX1RFUk1TLmZpbmQoKHQpID0+IHQuaWQgPT09IHRlcm1JZCk7XG4gICAgaWYgKCFlbnRyeSkgcmV0dXJuO1xuICAgIHRoaXMudnRpcFRpdGxlLnRleHRDb250ZW50ID0gZW50cnkudGVybTtcbiAgICB0aGlzLnZ0aXBCb2R5LnRleHRDb250ZW50ID0gZW50cnkuZGVmaW5pdGlvbjtcbiAgICB0aGlzLnZvY2FiVG9vbHRpcC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG5cbiAgICBjb25zdCByZWN0ID0gYW5jaG9yLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGNvbnN0IHRpcFJlY3QgPSB0aGlzLnZvY2FiVG9vbHRpcC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBsZXQgbGVmdCA9IHJlY3QubGVmdCArIHJlY3Qud2lkdGggLyAyIC0gdGlwUmVjdC53aWR0aCAvIDI7XG4gICAgbGV0IHRvcCA9IHJlY3QuYm90dG9tICsgODtcbiAgICBsZWZ0ID0gTWF0aC5tYXgoMTAsIE1hdGgubWluKHdpbmRvdy5pbm5lcldpZHRoIC0gdGlwUmVjdC53aWR0aCAtIDEwLCBsZWZ0KSk7XG4gICAgaWYgKHRvcCArIHRpcFJlY3QuaGVpZ2h0ID4gd2luZG93LmlubmVySGVpZ2h0IC0gMTApIHtcbiAgICAgIHRvcCA9IE1hdGgubWF4KDEwLCByZWN0LnRvcCAtIHRpcFJlY3QuaGVpZ2h0IC0gOCk7XG4gICAgfVxuICAgIHRoaXMudm9jYWJUb29sdGlwLnN0eWxlLmxlZnQgPSBgJHtsZWZ0fXB4YDtcbiAgICB0aGlzLnZvY2FiVG9vbHRpcC5zdHlsZS50b3AgPSBgJHt0b3B9cHhgO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93V2l6YXJkKHRvcGljOiBXaXphcmRUb3BpYyk6IHZvaWQge1xuICAgIGNvbnN0IGRhdGEgPSBXSVpBUkRfVE9QSUNTW3RvcGljXTtcbiAgICBpZiAoIWRhdGEpIHJldHVybjtcbiAgICB0aGlzLndpektpY2tlci50ZXh0Q29udGVudCA9IGRhdGEua2lja2VyO1xuICAgIHRoaXMud2l6VGl0bGUudGV4dENvbnRlbnQgPSBkYXRhLnRpdGxlO1xuICAgIHRoaXMud2l6Qm9keS5pbm5lckhUTUwgPSBkYXRhLmJvZHlIdG1sO1xuICAgIHRoaXMud2l6UmVhbHdvcmxkLnRleHRDb250ZW50ID0gZGF0YS5yZWFsV29ybGQ7XG4gICAgdGhpcy53aXphcmRNb2RhbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5VcGdyYWRlc01vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLnNldFdpemFyZFBhdXNlZCh0cnVlKTtcbiAgICB0aGlzLnVwZ3JhZGVzTGlzdC5pbm5lckhUTUwgPSAnJztcblxuICAgIGZvciAoY29uc3QgdSBvZiBVUEdSQURFUykge1xuICAgICAgY29uc3Qgb3duZWQgPSB0aGlzLnNpbS51bmxvY2tlZFVwZ3JhZGVzLmhhcyh1LmlkKTtcbiAgICAgIGNvbnN0IGNhbkhvbm9yID0gdGhpcy5zaW0uaG9ub3IgPj0gdS5ob25vclJlcTtcbiAgICAgIGNvbnN0IGNhbkZhdm9yID0gdGhpcy5zaW0uZmF2b3IgPj0gdS5mYXZvckNvc3Q7XG5cbiAgICAgIGNvbnN0IGl0ZW0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGl0ZW0uY2xhc3NOYW1lID0gJ3VwZ3JhZGUtaXRlbSc7XG4gICAgICBpdGVtLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInVwZ3JhZGUtdG9wXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJ1cGdyYWRlLW5hbWVcIj4ke3UubmFtZX08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LWZhbWlseTogU3BhY2VNb25vLCBtb25vc3BhY2U7IGZvbnQtc2l6ZTogMTJweDsgY29sb3I6ICR7b3duZWQgPyAnIzY5ZDg4NCcgOiAnI2YwYzI1Yid9XCI+XG4gICAgICAgICAgICAke293bmVkID8gJ1VOTE9DS0VEJyA6IGAke3UuZmF2b3JDb3N0fSBGYXZvciBcdTIwMjIgJHt1Lmhvbm9yUmVxfSBIb25vcmB9XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHAgY2xhc3M9XCJ1cGdyYWRlLWRlc2NcIj4ke3UuZGVzY3JpcHRpb259PGJyLz48c3BhbiBzdHlsZT1cImNvbG9yOiM1N2UwZDJcIj5SZWFsLXdvcmxkIGxpbms6PC9zcGFuPiAke3UucmVhbFdvcmxkTm90ZX08L3A+XG4gICAgICBgO1xuXG4gICAgICBpZiAoIW93bmVkKSB7XG4gICAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBidG4uY2xhc3NOYW1lID0gJ2J0biBwcmltYXJ5JztcbiAgICAgICAgYnRuLnN0eWxlLndpZHRoID0gJzEwMCUnO1xuICAgICAgICBidG4uZGlzYWJsZWQgPSAhKGNhbkhvbm9yICYmIGNhbkZhdm9yKTtcbiAgICAgICAgYnRuLnRleHRDb250ZW50ID0gIWNhbkhvbm9yXG4gICAgICAgICAgPyBgUmVxdWlyZXMgJHt1Lmhvbm9yUmVxfSBIb25vcmBcbiAgICAgICAgICA6ICFjYW5GYXZvclxuICAgICAgICAgICAgPyBgTmVlZCAke3UuZmF2b3JDb3N0fSBGYXZvcmBcbiAgICAgICAgICAgIDogYFVubG9jayAoJHt1LmZhdm9yQ29zdH0gRmF2b3IpYDtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLnNpbS5idXlVcGdyYWRlKHUuaWQpKSB7XG4gICAgICAgICAgICB0aGlzLm9wZW5VcGdyYWRlc01vZGFsKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgaXRlbS5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnVwZ3JhZGVzTGlzdC5hcHBlbmRDaGlsZChpdGVtKTtcbiAgICB9XG5cbiAgICB0aGlzLnVwZ3JhZGVzTW9kYWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcihmb3JjZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3Qgbm93ID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgaWYgKCFmb3JjZSAmJiBub3cgLSB0aGlzLmxhc3RVaVJlbmRlck1zIDwgMTEwKSByZXR1cm47XG4gICAgdGhpcy5sYXN0VWlSZW5kZXJNcyA9IG5vdztcblxuICAgIC8vIFRpdGxlIG92ZXJsYXkgdmlzaWJpbGl0eVxuICAgIGNvbnN0IGlzVGl0bGUgPSB0aGlzLnNpbS5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIGlzVGl0bGUpO1xuICAgIHRoaXMudG9wSHVkLnN0eWxlLmRpc3BsYXkgPSBpc1RpdGxlID8gJ25vbmUnIDogJ2ZsZXgnO1xuICAgIHRoaXMudG9wSHVkLnN0eWxlLm9wYWNpdHkgPSBpc1RpdGxlID8gJzAnIDogJzEnO1xuICAgIHRoaXMudG9wSHVkLnN0eWxlLnBvaW50ZXJFdmVudHMgPSBpc1RpdGxlID8gJ25vbmUnIDogJyc7XG4gICAgdGhpcy5kZWNyZWVzUGFuZWwuc3R5bGUuZGlzcGxheSA9IGlzVGl0bGUgPyAnbm9uZScgOiAnZmxleCc7XG5cbiAgICBpZiAodGhpcy5zaW0uaGlnaFNjb3JlID4gMCkge1xuICAgICAgdGhpcy50aXRsZUhpZ2hzY29yZS50ZXh0Q29udGVudCA9IGBCZXN0IEltcGVyaWFsIEhvbm9yIFJlY29yZDogJHt0aGlzLnNpbS5oaWdoU2NvcmV9YDtcbiAgICB9XG5cbiAgICAvLyBUb3AgSFVEIGNvdW50ZXJzXG4gICAgdGhpcy5mYXZvckVsLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuc2ltLmZhdm9yKTtcbiAgICB0aGlzLmhvbm9yRWwudGV4dENvbnRlbnQgPSBTdHJpbmcodGhpcy5zaW0uaG9ub3IpO1xuICAgIHRoaXMuc2VhbHNFbC50ZXh0Q29udGVudCA9ICdcdTI2NjYnLnJlcGVhdChNYXRoLm1heCgwLCB0aGlzLnNpbS5saXZlcykpICsgJ1x1MjY2MicucmVwZWF0KE1hdGgubWF4KDAsIDMgLSB0aGlzLnNpbS5saXZlcykpO1xuICAgIHRoaXMuZXJhRWwudGV4dENvbnRlbnQgPSBTdHJpbmcodGhpcy5zaW0uZXJhKTtcblxuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSB0aGlzLnNpbS5wYXVzZWQgPyAnXHUyNUI2IFBsYXknIDogJ1x1MjNGOCBQYXVzZSc7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUtdG9nZ2xlJywgdGhpcy5zaW0ucGF1c2VkKTtcbiAgICB0aGlzLmJ0blNwZWVkMS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUtdG9nZ2xlJywgIXRoaXMuc2ltLnBhdXNlZCAmJiB0aGlzLnNpbS5zcGVlZE11bHRpcGxpZXIgPT09IDEpO1xuICAgIHRoaXMuYnRuU3BlZWQyLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZS10b2dnbGUnLCAhdGhpcy5zaW0ucGF1c2VkICYmIHRoaXMuc2ltLnNwZWVkTXVsdGlwbGllciA9PT0gMik7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuXG4gICAgLy8gVXBncmFkZSBhdmFpbGFibGUgZG90IGluZGljYXRvclxuICAgIGNvbnN0IGhhc0FmZm9yZGFibGVVcGdyYWRlID0gVVBHUkFERVMuc29tZShcbiAgICAgICh1KSA9PlxuICAgICAgICAhdGhpcy5zaW0udW5sb2NrZWRVcGdyYWRlcy5oYXModS5pZCkgJiZcbiAgICAgICAgdGhpcy5zaW0uaG9ub3IgPj0gdS5ob25vclJlcSAmJlxuICAgICAgICB0aGlzLnNpbS5mYXZvciA+PSB1LmZhdm9yQ29zdFxuICAgICk7XG4gICAgdGhpcy5idG5VcGdyYWRlcy5pbm5lckhUTUwgPSBoYXNBZmZvcmRhYmxlVXBncmFkZVxuICAgICAgPyAnPHNwYW4gY2xhc3M9XCJiYWRnZS1kb3RcIj48L3NwYW4+IFx1MjYwNSBVcGdyYWRlcydcbiAgICAgIDogJ1x1MjYwNSBVcGdyYWRlcyc7XG5cbiAgICAvLyBUdXRvcmlhbCBCYW5uZXJcbiAgICBjb25zdCB0dXQgPSB0aGlzLnNpbS5nZXRDdXJyZW50VHV0b3JpYWxTdGVwKCk7XG4gICAgaWYgKHR1dCAmJiB0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy50dXRCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgICAgdGhpcy50dXRTdGVwVGFnLnRleHRDb250ZW50ID0gdHV0LnRhZztcbiAgICAgIHRoaXMudHV0VGl0bGUudGV4dENvbnRlbnQgPSB0dXQudGl0bGU7XG4gICAgICBpZiAodGhpcy50dXRCb2R5LmlubmVySFRNTCAhPT0gdHV0LmJvZHlIdG1sKSB7XG4gICAgICAgIHRoaXMudHV0Qm9keS5pbm5lckhUTUwgPSB0dXQuYm9keUh0bWw7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlckluc3BlY3RvcigpO1xuICAgIHRoaXMucmVuZGVyRGVjcmVlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJJbnNwZWN0b3IoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmluc3BQYW5lbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2ltLnNlbGVjdGVkTm9kZUlkKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5zaW0ubm9kZXMuZ2V0KHRoaXMuc2ltLnNlbGVjdGVkTm9kZUlkKTtcbiAgICAgIGlmIChub2RlKSB7XG4gICAgICAgIHRoaXMucmVuZGVyTm9kZUluc3BlY3Rvcihub2RlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLnNpbS5zZWxlY3RlZFJvdXRlSWQpIHtcbiAgICAgIGNvbnN0IHJvdXRlID0gdGhpcy5zaW0ucm91dGVzLmdldCh0aGlzLnNpbS5zZWxlY3RlZFJvdXRlSWQpO1xuICAgICAgaWYgKHJvdXRlKSB7XG4gICAgICAgIHRoaXMucmVuZGVyUm91dGVJbnNwZWN0b3Iocm91dGUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5pbnNwUGFuZWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJOb2RlSW5zcGVjdG9yKG5vZGU6IE1hcE5vZGVTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuaW5zcFBhbmVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB0aGlzLmluc3BUaXRsZS50ZXh0Q29udGVudCA9IG5vZGUubmFtZTtcbiAgICB0aGlzLmluc3BTdWIudGV4dENvbnRlbnQgPVxuICAgICAgbm9kZS5raW5kID09PSAnaHViJ1xuICAgICAgICA/IGAke25vZGUucmVnaW9ufSBcdTIwMjIgSW1wZXJpYWwgQ2FwaXRhbCBIdWJgXG4gICAgICAgIDogbm9kZS5idWlsdFxuICAgICAgICAgID8gYCR7bm9kZS5yZWdpb259IFx1MjAyMiAke25vZGUucmVpbmZvcmNlZCA/ICdSZWluZm9yY2VkIFN0YWJsZScgOiAnXHUwMEQ2cnRcdTAwRjZcdTAwRjYgUmVtb3VudCBTdGF0aW9uJ31gXG4gICAgICAgICAgOiBgJHtub2RlLnJlZ2lvbn0gXHUyMDIyIEVtcHR5ICR7bm9kZS50ZXJyYWluLnRvVXBwZXJDYXNlKCl9IEJ1aWxkIFNpdGVgO1xuXG4gICAgdGhpcy5pbnNwTWV0cmljcy5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLmluc3BBY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuXG4gICAgaWYgKG5vZGUua2luZCA9PT0gJ2h1YicpIHtcbiAgICAgIHRoaXMuaW5zcE1ldHJpY3MuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLWJveFwiPjxkaXYgY2xhc3M9XCJtZXRyaWMtbGFiZWxcIj5GcmVzaCBIb3JzZXM8L2Rpdj48ZGl2IGNsYXNzPVwibWV0cmljLXZhbFwiPlVubGltaXRlZDwvZGl2PjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLWJveFwiPjxkaXYgY2xhc3M9XCJtZXRyaWMtbGFiZWxcIj5Sb2xlPC9kaXY+PGRpdiBjbGFzcz1cIm1ldHJpYy12YWxcIj5EZWNyZWUgSHViPC9kaXY+PC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5pbnNwVGlwLnRleHRDb250ZW50ID0gbm9kZS5kZXNjcmlwdGlvbjtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoIW5vZGUuYnVpbHQpIHtcbiAgICAgIHRoaXMuaW5zcE1ldHJpY3MuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLWJveFwiPjxkaXYgY2xhc3M9XCJtZXRyaWMtbGFiZWxcIj5UZXJyYWluPC9kaXY+PGRpdiBjbGFzcz1cIm1ldHJpYy12YWxcIj4ke25vZGUudGVycmFpbn08L2Rpdj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy1ib3hcIj48ZGl2IGNsYXNzPVwibWV0cmljLWxhYmVsXCI+QnVpbGQgQ29zdDwvZGl2PjxkaXYgY2xhc3M9XCJtZXRyaWMtdmFsXCI+JHtDT1NUUy5idWlsZFN0YXRpb259IEZhdm9yPC9kaXY+PC9kaXY+XG4gICAgICBgO1xuICAgICAgY29uc3QgYnVpbGRCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ1aWxkQnRuLmNsYXNzTmFtZSA9ICdidG4gcHJpbWFyeSc7XG4gICAgICBidWlsZEJ0bi5kaXNhYmxlZCA9IHRoaXMuc2ltLmZhdm9yIDwgQ09TVFMuYnVpbGRTdGF0aW9uO1xuICAgICAgYnVpbGRCdG4uaW5uZXJIVE1MID0gYDxzcGFuPkJ1aWxkIFJlbW91bnQgU3RhdGlvbjwvc3Bhbj48c3Bhbj4ke0NPU1RTLmJ1aWxkU3RhdGlvbn0gRmF2b3I8L3NwYW4+YDtcbiAgICAgIGJ1aWxkQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uYnVpbGRTdGF0aW9uKG5vZGUuaWQpKTtcbiAgICAgIHRoaXMuaW5zcEFjdGlvbnMuYXBwZW5kQ2hpbGQoYnVpbGRCdG4pO1xuICAgICAgdGhpcy5pbnNwVGlwLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1BsYWNpbmcgYSBzdGF0aW9uIGhlcmUgbGV0cyBjb3VyaWVycyBzd2FwIHRvIGZyZXNoIGhvcnNlcyBmb3IgYSAyXHUwMEQ3IHNwZWVkIGJvb3N0Lic7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQnVpbHQgU3RhdGlvblxuICAgIGNvbnN0IHN0b2NrUGN0ID0gTWF0aC5yb3VuZCgobm9kZS5ob3JzZXMgLyBub2RlLm1heEhvcnNlcykgKiAxMDApO1xuICAgIGNvbnN0IGR1clBjdCA9IE1hdGgucm91bmQobm9kZS5kdXJhYmlsaXR5KTtcbiAgICB0aGlzLmluc3BNZXRyaWNzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtYm94XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtbGFiZWxcIj5Ib3JzZXMgJmFtcDsgRm9kZGVyPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtdmFsXCI+JHtub2RlLmhvcnNlc30gLyAke25vZGUubWF4SG9yc2VzfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYmFyLXRyYWNrXCI+PGRpdiBjbGFzcz1cImJhci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3N0b2NrUGN0fSU7YmFja2dyb3VuZDoke3N0b2NrUGN0ID4gMzUgPyAnIzY5ZDg4NCcgOiAnI2U0NTg1OCd9XCI+PC9kaXY+PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtYm94XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtbGFiZWxcIj5TdGF0aW9uIER1cmFiaWxpdHk8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy12YWxcIj4ke2R1clBjdH0lPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJiYXItdHJhY2tcIj48ZGl2IGNsYXNzPVwiYmFyLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7ZHVyUGN0fSU7YmFja2dyb3VuZDoke2R1clBjdCA+IDUwID8gJyM1N2UwZDInIDogJyNmMGMyNWInfVwiPjwvZGl2PjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IHJlc3RvY2tCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICByZXN0b2NrQnRuLmNsYXNzTmFtZSA9ICdidG4gcHJpbWFyeSc7XG4gICAgcmVzdG9ja0J0bi5kaXNhYmxlZCA9IG5vZGUuaG9yc2VzID49IG5vZGUubWF4SG9yc2VzIHx8IHRoaXMuc2ltLmZhdm9yIDwgQ09TVFMucmVzdG9ja0hvcnNlcztcbiAgICByZXN0b2NrQnRuLmlubmVySFRNTCA9IGA8c3Bhbj5SZXN0b2NrIEhvcnNlcyAmYW1wOyBGb2RkZXIgKCs1KTwvc3Bhbj48c3Bhbj4ke0NPU1RTLnJlc3RvY2tIb3JzZXN9IEZhdm9yPC9zcGFuPmA7XG4gICAgcmVzdG9ja0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnJlc3RvY2tTdGF0aW9uKG5vZGUuaWQpKTtcbiAgICB0aGlzLmluc3BBY3Rpb25zLmFwcGVuZENoaWxkKHJlc3RvY2tCdG4pO1xuXG4gICAgaWYgKG5vZGUuZHVyYWJpbGl0eSA8IDk4KSB7XG4gICAgICBjb25zdCByZXBCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHJlcEJ0bi5jbGFzc05hbWUgPSAnYnRuJztcbiAgICAgIHJlcEJ0bi5kaXNhYmxlZCA9IHRoaXMuc2ltLmZhdm9yIDwgQ09TVFMucmVwYWlyU3RhdGlvbjtcbiAgICAgIHJlcEJ0bi5pbm5lckhUTUwgPSBgPHNwYW4+UmVwYWlyIFN0YXRpb24gJmFtcDsgVHJhaWxzPC9zcGFuPjxzcGFuPiR7Q09TVFMucmVwYWlyU3RhdGlvbn0gRmF2b3I8L3NwYW4+YDtcbiAgICAgIHJlcEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnJlcGFpclN0YXRpb24obm9kZS5pZCkpO1xuICAgICAgdGhpcy5pbnNwQWN0aW9ucy5hcHBlbmRDaGlsZChyZXBCdG4pO1xuICAgIH1cblxuICAgIGlmICghbm9kZS5yZWluZm9yY2VkKSB7XG4gICAgICBjb25zdCByZWluZkJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgcmVpbmZCdG4uY2xhc3NOYW1lID0gJ2J0bic7XG4gICAgICByZWluZkJ0bi5kaXNhYmxlZCA9IHRoaXMuc2ltLmZhdm9yIDwgQ09TVFMucmVpbmZvcmNlU3RhYmxlO1xuICAgICAgcmVpbmZCdG4uaW5uZXJIVE1MID0gYDxzcGFuPlVwZ3JhZGU6IFJlaW5mb3JjZWQgU3RhYmxlPC9zcGFuPjxzcGFuPiR7Q09TVFMucmVpbmZvcmNlU3RhYmxlfSBGYXZvcjwvc3Bhbj5gO1xuICAgICAgcmVpbmZCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5yZWluZm9yY2VTdGF0aW9uKG5vZGUuaWQpKTtcbiAgICAgIHRoaXMuaW5zcEFjdGlvbnMuYXBwZW5kQ2hpbGQocmVpbmZCdG4pO1xuICAgIH1cblxuICAgIHRoaXMuaW5zcFRpcC50ZXh0Q29udGVudCA9IG5vZGUucmVpbmZvcmNlZFxuICAgICAgPyAnRm9ydGlmaWVkIHdpdGggd2F0Y2h0b3dlciBndWFyZHMhIEFkamFjZW50IHJvdXRlcyBhcmUgcHJvdGVjdGVkIGZyb20gYmFuZGl0IHJhaWRzIGFuZCB3ZWFyIDUwJSBzbG93ZXIuJ1xuICAgICAgOiAnS2VlcCBob3JzZXMgc3RvY2tlZCBzbyBwYXNzaW5nIGNvdXJpZXJzIG5ldmVyIGZhdGlndWUuIFVwZ3JhZGUgdG8gYSBSZWluZm9yY2VkIFN0YWJsZSB0byByZXBlbCBiYW5kaXRzLic7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclJvdXRlSW5zcGVjdG9yKHJvdXRlOiBNYXBSb3V0ZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgYSA9IHRoaXMuc2ltLm5vZGVzLmdldChyb3V0ZS5mcm9tKSE7XG4gICAgY29uc3QgYiA9IHRoaXMuc2ltLm5vZGVzLmdldChyb3V0ZS50bykhO1xuICAgIHRoaXMuaW5zcFBhbmVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB0aGlzLmluc3BUaXRsZS50ZXh0Q29udGVudCA9IGAke2EubmFtZX0gXHUyMTk0ICR7Yi5uYW1lfWA7XG4gICAgdGhpcy5pbnNwU3ViLnRleHRDb250ZW50ID0gYCR7cm91dGUudGVycmFpbi50b1VwcGVyQ2FzZSgpfSBUcmFpbCBcdTIwMjIgJHtyb3V0ZS5kaXN0YW5jZX0gbGlgO1xuXG4gICAgY29uc3QgaGF6YXJkTGFiZWwgPSByb3V0ZS5ibGl6emFyZFxuICAgICAgPyAnQkxJWlpBUkQnXG4gICAgICA6IHJvdXRlLmJhbmRpdHNcbiAgICAgICAgPyAnQkFORElUIFJBSUQnXG4gICAgICAgIDogcm91dGUuY2xvc2VkXG4gICAgICAgICAgPyAnQ0xPU0VEJ1xuICAgICAgICAgIDogJ0NMRUFSJztcblxuICAgIHRoaXMuaW5zcE1ldHJpY3MuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy1ib3hcIj48ZGl2IGNsYXNzPVwibWV0cmljLWxhYmVsXCI+U3RhdHVzPC9kaXY+PGRpdiBjbGFzcz1cIm1ldHJpYy12YWxcIiBzdHlsZT1cImNvbG9yOiR7cm91dGUuYmxpenphcmQgPyAnIzdjYzdmZicgOiByb3V0ZS5iYW5kaXRzID8gJyNlNDU4NTgnIDogJyM2OWQ4ODQnfVwiPiR7aGF6YXJkTGFiZWx9PC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLWJveFwiPjxkaXYgY2xhc3M9XCJtZXRyaWMtbGFiZWxcIj5UZXJyYWluIFdlYXI8L2Rpdj48ZGl2IGNsYXNzPVwibWV0cmljLXZhbFwiPiR7TWF0aC5yb3VuZChyb3V0ZS53ZWFyKX0lPC9kaXY+PC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuaW5zcEFjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG4gICAgY29uc3QgdG9nZ2xlQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgdG9nZ2xlQnRuLmNsYXNzTmFtZSA9IHJvdXRlLmNsb3NlZCA/ICdidG4gcHJpbWFyeScgOiAnYnRuIGRhbmdlcic7XG4gICAgdG9nZ2xlQnRuLmlubmVySFRNTCA9IHJvdXRlLmNsb3NlZFxuICAgICAgPyAnPHNwYW4+UmVvcGVuIFBhc3MgZm9yIENvdXJpZXJzPC9zcGFuPjxzcGFuPkZSRUU8L3NwYW4+J1xuICAgICAgOiAnPHNwYW4+Q2xvc2UgUGFzcyAoRm9yY2UgUmVyb3V0ZSk8L3NwYW4+PHNwYW4+RlJFRTwvc3Bhbj4nO1xuICAgIHRvZ2dsZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnRvZ2dsZVJvdXRlQ2xvc2VkKHJvdXRlLmlkKSk7XG4gICAgdGhpcy5pbnNwQWN0aW9ucy5hcHBlbmRDaGlsZCh0b2dnbGVCdG4pO1xuXG4gICAgaWYgKHJvdXRlLndlYXIgPj0gMTUpIHtcbiAgICAgIGNvbnN0IHJlcEJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgcmVwQnRuLmNsYXNzTmFtZSA9ICdidG4nO1xuICAgICAgcmVwQnRuLmRpc2FibGVkID0gdGhpcy5zaW0uZmF2b3IgPCBDT1NUUy5yZXBhaXJSb3V0ZTtcbiAgICAgIHJlcEJ0bi5pbm5lckhUTUwgPSBgPHNwYW4+UmVwYWlyIFRyYWlsIFdlYXI8L3NwYW4+PHNwYW4+JHtDT1NUUy5yZXBhaXJSb3V0ZX0gRmF2b3I8L3NwYW4+YDtcbiAgICAgIHJlcEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnJlcGFpclJvdXRlKHJvdXRlLmlkKSk7XG4gICAgICB0aGlzLmluc3BBY3Rpb25zLmFwcGVuZENoaWxkKHJlcEJ0bik7XG4gICAgfVxuXG4gICAgdGhpcy5pbnNwVGlwLnRleHRDb250ZW50ID0gcm91dGUuYmxpenphcmRcbiAgICAgID8gJ1dpbnRlciBibGl6emFyZCBjdXRzIHNwZWVkIHNldmVyZWx5LiBDbG9zZSB0aGlzIHBhc3MgdG8gcm91dGUgY291cmllcnMgdGhyb3VnaCBzb3V0aGVybiBvYXNlcyEnXG4gICAgICA6IHJvdXRlLmJhbmRpdHNcbiAgICAgICAgPyAnQmFuZGl0cyBwYXRyb2wgdGhpcyBzdHJldGNoLiBSZWluZm9yY2UgZWl0aGVyIGVuZHBvaW50IHN0YXRpb24gdG8gZHJpdmUgdGhlbSBhd2F5LidcbiAgICAgICAgOiAnQ2xvc2UgaGF6YXJkb3VzIHBhc3NlcyBhbnl0aW1lIHRvIHJlZGlyZWN0IGNvdXJpZXJzIG9udG8gc2FmZXIgYWx0ZXJuYXRlIHJvdXRlcy4nO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEZWNyZWVzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZSA9IHRoaXMuc2ltLmRlY3JlZXMuZmlsdGVyKFxuICAgICAgKGQpID0+IGQuc3RhdHVzID09PSAncGVuZGluZycgfHwgZC5zdGF0dXMgPT09ICdkaXNwYXRjaGVkJ1xuICAgICk7XG4gICAgdGhpcy5kZWNyZWVzQ291bnQudGV4dENvbnRlbnQgPSBgJHthY3RpdmUubGVuZ3RofSBBY3RpdmVgO1xuICAgIHRoaXMuZGVjcmVlc0xpc3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBpZiAoYWN0aXZlLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc3QgZW1wdHkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGVtcHR5LmNsYXNzTmFtZSA9ICdkZWNyZWUtY2FyZCc7XG4gICAgICBlbXB0eS5pbm5lckhUTUwgPVxuICAgICAgICAnPGRpdiBjbGFzcz1cImRlY3JlZS1yb3V0ZVwiIHN0eWxlPVwiY29sb3I6dmFyKC0tcGFyY2htZW50LW11dGVkKVwiPkF3YWl0aW5nIG5leHQgSW1wZXJpYWwgRGVjcmVlLi4uPC9kaXY+JztcbiAgICAgIHRoaXMuZGVjcmVlc0xpc3QuYXBwZW5kQ2hpbGQoZW1wdHkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgZCBvZiBhY3RpdmUpIHtcbiAgICAgIGNvbnN0IG9yaWcgPSB0aGlzLnNpbS5ub2Rlcy5nZXQoZC5vcmlnaW5JZCkhO1xuICAgICAgY29uc3QgZGVzdCA9IHRoaXMuc2ltLm5vZGVzLmdldChkLmRlc3RpbmF0aW9uSWQpITtcbiAgICAgIGNvbnN0IHBjdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgKGQucmVtYWluaW5nU2VjIC8gZC5kZWFkbGluZVNlYykgKiAxMDApKTtcbiAgICAgIGNvbnN0IHVyZ2VudCA9IGQucmVtYWluaW5nU2VjIDwgMTY7XG5cbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gYGRlY3JlZS1jYXJkJHt1cmdlbnQgPyAnIHVyZ2VudCcgOiAnJ31gO1xuICAgICAgY2FyZC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZWVudGVyJywgKCkgPT4gdGhpcy5zaW0uc2V0UHJldmlld0RlY3JlZShkLmlkKSk7XG4gICAgICBjYXJkLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlbGVhdmUnLCAoKSA9PiB0aGlzLnNpbS5zZXRQcmV2aWV3RGVjcmVlKG51bGwpKTtcblxuICAgICAgY29uc3QgcGF0aEluZm8gPSB0aGlzLnNpbS5nZXRQYXRoRm9yRGVjcmVlKGQpO1xuICAgICAgY29uc3Qgd2FyblRhZyA9IHBhdGhJbmZvPy5oYXNCbGl6emFyZFxuICAgICAgICA/ICcgXHUyNzQ0IEJsaXp6YXJkJ1xuICAgICAgICA6IHBhdGhJbmZvPy5oYXNCYW5kaXRzXG4gICAgICAgICAgPyAnIFx1MjY5NCBCYW5kaXRzJ1xuICAgICAgICAgIDogJyc7XG5cbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVjcmVlLXRvcFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZGVjcmVlLXRpdGxlXCI+JHtkLnRpdGxlfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImRlY3JlZS10aW1lciR7dXJnZW50ID8gJyB1cmdlbnQnIDogJyd9XCI+JHtNYXRoLmNlaWwoZC5yZW1haW5pbmdTZWMpfXM8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVjcmVlLXJvdXRlXCI+JHtvcmlnLm5hbWV9IFx1MjE5MiAke2Rlc3QubmFtZX08c3BhbiBzdHlsZT1cImNvbG9yOiM3Y2M3ZmY7Zm9udC1zaXplOjEycHhcIj4ke3dhcm5UYWd9PC9zcGFuPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYmFyLXRyYWNrXCI+PGRpdiBjbGFzcz1cImJhci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3BjdH0lO2JhY2tncm91bmQ6JHt1cmdlbnQgPyAnI2U0NTg1OCcgOiAnI2YwYzI1Yid9XCI+PC9kaXY+PC9kaXY+XG4gICAgICBgO1xuXG4gICAgICBjb25zdCBtZXRhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBtZXRhLmNsYXNzTmFtZSA9ICdkZWNyZWUtbWV0YSc7XG4gICAgICBtZXRhLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImRlY3JlZS1yZXdhcmRcIj4rJHtkLmZhdm9yUmV3YXJkfSBGYXZvciBcdTIwMjIgKyR7ZC5ob25vclJld2FyZH0gSG9ub3I8L3NwYW4+YDtcblxuICAgICAgaWYgKGQuc3RhdHVzID09PSAncGVuZGluZycpIHtcbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGJ0bi5jbGFzc05hbWUgPSAnYnRuIHByaW1hcnknO1xuICAgICAgICBidG4uc3R5bGUubWluSGVpZ2h0ID0gJzM0cHgnO1xuICAgICAgICBidG4uc3R5bGUucGFkZGluZyA9ICc1cHggMTJweCc7XG4gICAgICAgIGJ0bi5zdHlsZS5mb250U2l6ZSA9ICcxM3B4JztcbiAgICAgICAgYnRuLnRleHRDb250ZW50ID0gJ0Rpc3BhdGNoIENvdXJpZXInO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgdGhpcy5zaW0uZGlzcGF0Y2hEZWNyZWUoZC5pZCk7XG4gICAgICAgIH0pO1xuICAgICAgICBtZXRhLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBwaWxsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBwaWxsLmNsYXNzTmFtZSA9ICdkZWNyZWUtc3RhdHVzLXBpbGwnO1xuICAgICAgICBwaWxsLnRleHRDb250ZW50ID0gJ0lOIFRSQU5TSVQnO1xuICAgICAgICBtZXRhLmFwcGVuZENoaWxkKHBpbGwpO1xuICAgICAgfVxuXG4gICAgICBjYXJkLmFwcGVuZENoaWxkKG1ldGEpO1xuICAgICAgdGhpcy5kZWNyZWVzTGlzdC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxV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QUFLLFNBQVMsTUFBTTtBQUM5QixZQUFNLFNBQVMsS0FBSztBQUNwQixVQUFJLFFBQVE7QUFDVixlQUFPLGlCQUFpQixvQkFBb0IsQ0FBQyxPQUFPO0FBQ2xELGFBQUcsZUFBZTtBQUFBLFFBQ3BCLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRixDQUFDO0FBRUQsVUFBTSxNQUFNLElBQUksY0FBYyxLQUFLLE9BQU8sTUFBTSxRQUFRO0FBR3hELFFBQUksR0FBRyxrQkFBa0IsTUFBTTtBQUM3QixXQUFLLFVBQVUsa0JBQWtCLElBQUksU0FBUztBQUFBLElBQ2hELENBQUM7QUFDRCxxQkFBaUIsT0FBTyxFQUFFLGdCQUFnQixJQUFJLFVBQVUsSUFBSSxFQUFFLFlBQVksS0FBTSxDQUFDO0FBR2pGLFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxJQUFJLFlBQVk7QUFBQSxNQUN6QjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFNBQVMsSUFBSTtBQUNuQixZQUFJLFlBQVksS0FBSyxJQUFJLEdBQUcsT0FBTztBQUNuQyxlQUFPLFlBQVksR0FBRztBQUNwQixnQkFBTSxLQUFLLEtBQUssSUFBSSxRQUFRLFNBQVM7QUFDckMsY0FBSSxLQUFLLEVBQUU7QUFDWCx1QkFBYTtBQUFBLFFBQ2Y7QUFDQSxZQUFJLE9BQU8sSUFBSTtBQUFBLE1BQ2pCO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxTQUFTO0FBQ2IsWUFBSSxPQUFPLElBQUk7QUFBQSxNQUNqQjtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksU0FBUztBQUNiLFlBQUksZUFBZTtBQUNuQixZQUFJLE9BQU8sSUFBSTtBQUFBLE1BQ2pCO0FBQUEsTUFDQSxVQUFVLGVBQWUsTUFBTTtBQUM3QixjQUFNLGtCQUFrQjtBQUN4QixZQUFJLGFBQWEsWUFBWTtBQUM3QixZQUFJLE9BQU8sSUFBSTtBQUFBLE1BQ2pCO0FBQUEsTUFDQSxzQkFBc0I7QUFDcEIsY0FBTSxVQUFVLElBQUksUUFBUSxLQUFLLENBQUMsTUFBTSxFQUFFLFdBQVcsU0FBUztBQUM5RCxZQUFJLENBQUMsUUFBUyxRQUFPO0FBQ3JCLGNBQU0sS0FBSyxJQUFJLGVBQWUsUUFBUSxFQUFFO0FBQ3hDLFlBQUksT0FBTyxJQUFJO0FBQ2YsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLGFBQWEsUUFBZ0I7QUFDM0IsY0FBTSxLQUFLLElBQUksYUFBYSxNQUFNO0FBQ2xDLFlBQUksT0FBTyxJQUFJO0FBQ2YsZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
