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

  // ../tmp/pf-build-phaser-shim-Ivvk4A/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-Ivvk4A/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/AudioController.ts
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "ledgers_of_rumelia_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/rumelia_bgm.mp3",
        quill: "assets/audio/sfx_quill.wav",
        coin: "assets/audio/sfx_coin.wav",
        repair: "assets/audio/sfx_repair.wav",
        horn: "assets/audio/sfx_horn.wav",
        blizzard: "assets/audio/sfx_blizzard.wav",
        season: "assets/audio/sfx_season.wav",
        alert: "assets/audio/sfx_alert.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    playQuill() {
      this.audio.unlock();
      this.audio.playSfx("quill", { volume: 0.55, jitter: 0.08 });
    }
    playCoin() {
      this.audio.unlock();
      this.audio.playSfx("coin", { volume: 0.55, jitter: 0.06 });
    }
    playRepair() {
      this.audio.unlock();
      this.audio.playSfx("repair", { volume: 0.72, jitter: 0.05 });
    }
    playHorn() {
      this.audio.unlock();
      this.audio.playSfx("horn", { volume: 0.62, jitter: 0.03 });
    }
    playBlizzard() {
      this.audio.unlock();
      this.audio.playSfx("blizzard", { volume: 0.75 });
    }
    playSeason() {
      this.audio.unlock();
      this.audio.playSfx("season", { volume: 0.65 });
    }
    playAlert() {
      this.audio.unlock();
      this.audio.playSfx("alert", { volume: 0.52 });
    }
    isMuted() {
      return this.audio.isMuted();
    }
    toggleMute() {
      this.audio.unlock();
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MAP_W = 2048;
  var MAP_H = 1024;
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onSelectEntity;
    mapImage;
    roadGraphics;
    weatherGraphics;
    winterTintRect;
    villageNodes = /* @__PURE__ */ new Map();
    bridgeNodes = /* @__PURE__ */ new Map();
    garrisonNodes = /* @__PURE__ */ new Map();
    patrolRiders = [];
    weatherParticles = [];
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    boundOnStateChanged;
    boundOnAction;
    boundOnResize;
    constructor() {
      super({ key: "MapScene" });
    }
    bindSimulation(sim, onSelectEntity) {
      this.sim = sim;
      this.onSelectEntity = onSelectEntity;
    }
    preload() {
      this.load.image("rumelia_map", "assets/backgrounds/rumelia_map.png");
      this.load.image("timar_village", "assets/sprites/timar_village.png");
      this.load.image("garrison_fort", "assets/sprites/garrison_fort.png");
      this.load.image("sipahi_rider", "assets/sprites/sipahi_rider.png");
      this.load.spritesheet("bridge_states", "assets/sprites/bridge_states_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
    }
    create() {
      this.villageNodes.clear();
      this.bridgeNodes.clear();
      this.garrisonNodes.clear();
      this.patrolRiders = [];
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      this.mapImage = this.add.image(MAP_W / 2, MAP_H / 2, "rumelia_map").setDepth(0);
      this.roadGraphics = this.add.graphics().setDepth(5);
      this.buildVillageNodes();
      this.buildBridgeNodes();
      this.buildGarrisonNodes();
      this.buildPatrolRiders();
      this.winterTintRect = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 2772845, 0).setOrigin(0, 0).setScrollFactor(0).setDepth(40);
      this.weatherGraphics = this.add.graphics().setScrollFactor(0).setDepth(42);
      this.initWeatherParticles();
      this.cameras.main.setBounds(0, 0, MAP_W, MAP_H);
      this.setupCameraPan();
      this.updateLayout(this.scale.width, this.scale.height);
      this.boundOnResize = (gameSize) => {
        this.updateLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.boundOnResize);
      this.boundOnStateChanged = () => this.syncMapVisuals();
      this.boundOnAction = (evt) => this.handleSimAction(evt);
      this.sim.on("stateChanged", this.boundOnStateChanged);
      this.sim.on("action", this.boundOnAction);
      this.events.once("shutdown", () => {
        if (this.boundOnResize) this.scale.off("resize", this.boundOnResize);
        if (this.boundOnStateChanged) this.sim.off("stateChanged", this.boundOnStateChanged);
        if (this.boundOnAction) this.sim.off("action", this.boundOnAction);
      });
      this.syncMapVisuals();
    }
    getEntityCoords(id) {
      const v = this.sim.state.villages.find((item) => item.id === id);
      if (v) return { x: v.u * MAP_W, y: v.v * MAP_H };
      const g = this.sim.state.garrisons.find((item) => item.id === id);
      if (g) return { x: g.u * MAP_W, y: g.v * MAP_H };
      return { x: MAP_W * 0.5, y: MAP_H * 0.5 };
    }
    buildVillageNodes() {
      for (const v of this.sim.state.villages) {
        const x = v.u * MAP_W;
        const y = v.v * MAP_H;
        const container = this.add.container(x, y).setDepth(15);
        const ring = this.add.circle(0, 8, 56, 13211436, 0.18).setStrokeStyle(3, 9117220, 0.85);
        const sprite = this.add.image(0, 0, "timar_village").setScale(0.46).setOrigin(0.5, 0.55);
        const labelBg = this.add.rectangle(0, 56, 152, 26, 16117728, 0.94).setStrokeStyle(2, 9117220, 1);
        const label = this.add.text(0, 56, v.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "16px",
          fontStyle: "bold",
          color: "#2B1D16"
        }).setOrigin(0.5, 0.5);
        const badge = this.add.text(0, -54, "Balanced", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#F5EFE0",
          backgroundColor: "#8B1E24",
          padding: { left: 7, right: 7, top: 2, bottom: 2 }
        }).setOrigin(0.5, 0.5);
        container.add([ring, sprite, labelBg, label, badge]);
        sprite.setInteractive({ useHandCursor: true });
        const onTap = () => {
          this.pulseContainer(container);
          this.onSelectEntity?.("village", v.id);
        };
        sprite.on("pointerup", onTap);
        this.villageNodes.set(v.id, { container, badge, ring });
      }
    }
    buildBridgeNodes() {
      for (const road of this.sim.state.roads) {
        const x = road.bridgeU * MAP_W;
        const y = road.bridgeV * MAP_H;
        const container = this.add.container(x, y).setDepth(12);
        const sprite = this.add.sprite(0, 0, "bridge_states", 0).setScale(0.26).setOrigin(0.5, 0.8);
        const status = this.add.text(0, 26, "Intact", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#2D5224",
          backgroundColor: "#F5EFE0",
          padding: { left: 6, right: 6, top: 2, bottom: 2 }
        }).setOrigin(0.5, 0.5);
        container.add([sprite, status]);
        sprite.setInteractive({ useHandCursor: true });
        const onTap = () => {
          this.pulseContainer(container);
          this.onSelectEntity?.("road", road.id);
        };
        sprite.on("pointerup", onTap);
        this.bridgeNodes.set(road.id, { container, sprite, status });
      }
    }
    buildGarrisonNodes() {
      for (const g of this.sim.state.garrisons) {
        const x = g.u * MAP_W;
        const y = g.v * MAP_H;
        const container = this.add.container(x, y).setDepth(16);
        const ring = this.add.circle(0, 12, 50, 9117220, 0.16).setStrokeStyle(3, 13211436, 0.9);
        const sprite = this.add.image(0, 0, "garrison_fort").setScale(0.42).setOrigin(0.5, 0.58);
        const labelBg = this.add.rectangle(0, 52, 158, 25, 6492695, 0.94).setStrokeStyle(2, 13211436, 1);
        const label = this.add.text(0, 52, g.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#F5EFE0"
        }).setOrigin(0.5, 0.5);
        const badge = this.add.text(0, -56, "Ready 80%", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#2B1D16",
          backgroundColor: "#E7C770",
          padding: { left: 7, right: 7, top: 2, bottom: 2 }
        }).setOrigin(0.5, 0.5);
        container.add([ring, sprite, labelBg, label, badge]);
        sprite.setInteractive({ useHandCursor: true });
        const onTap = () => {
          this.pulseContainer(container);
          this.onSelectEntity?.("garrison", g.id);
        };
        sprite.on("pointerup", onTap);
        this.garrisonNodes.set(g.id, { container, badge, ring });
      }
    }
    buildPatrolRiders() {
      const routes = [
        ["edirne", "balkan_pass"],
        ["bursa", "gelibolu"],
        ["filibe", "serez"]
      ];
      routes.forEach(([fromId, toId], idx) => {
        const a = this.getEntityCoords(fromId);
        const b = this.getEntityCoords(toId);
        const sprite = this.add.image(a.x, a.y, "sipahi_rider").setScale(0.24).setOrigin(0.5, 0.72).setDepth(18);
        this.patrolRiders.push({
          sprite,
          fromX: a.x,
          fromY: a.y,
          toX: b.x,
          toY: b.y,
          t: idx * 0.33 % 1,
          speed: 0.065 + idx * 0.012,
          dir: 1
        });
      });
    }
    pulseContainer(container) {
      this.tweens.add({
        targets: container,
        scaleX: 1.12,
        scaleY: 1.12,
        duration: 110,
        yoyo: true,
        ease: "Quad.easeOut"
      });
    }
    handleSimAction(evt) {
      if (evt.type === "repair" && evt.roadId) {
        const node = this.bridgeNodes.get(evt.roadId);
        if (node) {
          this.pulseContainer(node.container);
        }
      } else if (evt.type === "rotate" && evt.garrisonId) {
        const node = this.garrisonNodes.get(evt.garrisonId);
        if (node) {
          this.pulseContainer(node.container);
        }
      }
    }
    syncMapVisuals() {
      if (!this.roadGraphics) return;
      this.roadGraphics.clear();
      for (const road of this.sim.state.roads) {
        const a = this.getEntityCoords(road.fromId);
        const b = this.getEntityCoords(road.toId);
        const midX = road.bridgeU * MAP_W;
        const midY = road.bridgeV * MAP_H;
        const color = road.condition === "intact" ? 9117220 : road.condition === "worn" ? 13211436 : 6047286;
        const alpha = road.condition === "washed_out" ? 0.55 : 0.88;
        this.roadGraphics.lineStyle(8, 16117728, 0.72);
        this.roadGraphics.beginPath();
        this.roadGraphics.moveTo(a.x, a.y);
        this.roadGraphics.lineTo(midX, midY);
        this.roadGraphics.lineTo(b.x, b.y);
        this.roadGraphics.strokePath();
        this.roadGraphics.lineStyle(4.5, color, alpha);
        if (road.condition === "washed_out") {
          this.drawDashedLine(a.x, a.y, midX, midY, 14, 12);
          this.drawDashedLine(midX, midY, b.x, b.y, 14, 12);
        } else {
          this.roadGraphics.beginPath();
          this.roadGraphics.moveTo(a.x, a.y);
          this.roadGraphics.lineTo(midX, midY);
          this.roadGraphics.lineTo(b.x, b.y);
          this.roadGraphics.strokePath();
        }
        const bNode = this.bridgeNodes.get(road.id);
        if (bNode) {
          const frame = road.condition === "intact" ? 0 : road.condition === "worn" ? 1 : 2;
          bNode.sprite.setFrame(frame);
          if (road.condition === "intact") {
            bNode.status.setText("Intact").setColor("#2D5224").setBackgroundColor("#E4F0DD");
          } else if (road.condition === "worn") {
            bNode.status.setText("Worn").setColor("#7C520D").setBackgroundColor("#F6E8C7");
          } else {
            bNode.status.setText("Washed Out!").setColor("#F5EFE0").setBackgroundColor("#8B1E24");
          }
        }
      }
      for (const v of this.sim.state.villages) {
        const node = this.villageNodes.get(v.id);
        if (!node) continue;
        const taxText = v.taxLevel === "low" ? "Low Tax" : v.taxLevel === "balanced" ? "Balanced" : "High Tax";
        const bg = v.taxLevel === "low" ? "#4A6B41" : v.taxLevel === "balanced" ? "#8B1E24" : "#B53D1E";
        node.badge.setText(`${taxText} \xB7 ${v.morale}%`).setBackgroundColor(bg);
        node.ring.setStrokeStyle(3, v.morale < 40 ? 12593449 : 9117220, 0.9);
      }
      for (const g of this.sim.state.garrisons) {
        const node = this.garrisonNodes.get(g.id);
        if (!node) continue;
        const warn = g.readiness < 50;
        node.badge.setText(`Ready ${g.readiness}%`).setBackgroundColor(warn ? "#A61C1C" : "#E7C770").setColor(warn ? "#F5EFE0" : "#2B1D16");
        node.ring.setStrokeStyle(3, warn ? 14235704 : 13211436, 0.95);
      }
      const isWinter = this.sim.state.blizzardActive;
      this.tweens.add({
        targets: this.winterTintRect,
        fillAlpha: isWinter ? 0.22 : 0,
        duration: 450
      });
    }
    drawDashedLine(x1, y1, x2, y2, dash, gap) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 1) return;
      const ux = dx / len;
      const uy = dy / len;
      let dist = 0;
      while (dist < len) {
        const end = Math.min(len, dist + dash);
        this.roadGraphics.beginPath();
        this.roadGraphics.moveTo(x1 + ux * dist, y1 + uy * dist);
        this.roadGraphics.lineTo(x1 + ux * end, y1 + uy * end);
        this.roadGraphics.strokePath();
        dist += dash + gap;
      }
    }
    setupCameraPan() {
      this.input.on("pointerdown", (pointer) => {
        this.isDragging = true;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartX = this.cameras.main.scrollX;
        this.camStartY = this.cameras.main.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const zoom = this.cameras.main.zoom;
        const dx = (this.dragStartX - pointer.x) / zoom;
        const dy = (this.dragStartY - pointer.y) / zoom;
        this.cameras.main.scrollX = this.camStartX + dx;
        this.cameras.main.scrollY = this.camStartY + dy;
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
    }
    updateLayout(width, height) {
      const cam = this.cameras.main;
      if (!cam) return;
      const scaleX = width / MAP_W;
      const scaleY = height / MAP_H;
      const isPortrait = height > width;
      const zoom = isPortrait ? Math.max(scaleY * 0.72, scaleX * 1.45) : Math.max(scaleX, scaleY);
      cam.setZoom(zoom);
      cam.centerOn(MAP_W * 0.48, MAP_H * 0.5);
      if (this.winterTintRect) {
        this.winterTintRect.setSize(width, height);
      }
    }
    initWeatherParticles() {
      this.weatherParticles = [];
      for (let i = 0; i < 64; i++) {
        this.weatherParticles.push({
          x: Math.random() * 1400,
          y: Math.random() * 900,
          vx: -18 - Math.random() * 25,
          vy: 14 + Math.random() * 22,
          size: 1.5 + Math.random() * 2.5,
          alpha: 0.25 + Math.random() * 0.45
        });
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      const isWinter = this.sim?.state?.blizzardActive ?? false;
      const season = this.sim?.getSeason() ?? "Spring";
      for (const rider of this.patrolRiders) {
        const speedMult = isWinter ? 0.45 : 1;
        rider.t += rider.dir * rider.speed * speedMult * dt;
        if (rider.t >= 1) {
          rider.t = 1;
          rider.dir = -1;
        } else if (rider.t <= 0) {
          rider.t = 0;
          rider.dir = 1;
        }
        const nx = import_phaser.default.Math.Linear(rider.fromX, rider.toX, rider.t);
        const ny = import_phaser.default.Math.Linear(rider.fromY, rider.toY, rider.t);
        const dx = (rider.toX - rider.fromX) * rider.dir;
        rider.sprite.setPosition(nx, ny);
        rider.sprite.setFlipX(dx < 0);
      }
      const w = this.scale.width;
      const h = this.scale.height;
      this.weatherGraphics.clear();
      const particleColor = isWinter ? 16777215 : season === "Autumn" ? 13204012 : season === "Spring" ? 16246455 : 16771235;
      const speedScale = isWinter ? 4.2 : 0.7;
      for (const p of this.weatherParticles) {
        p.x += p.vx * speedScale * dt;
        p.y += p.vy * speedScale * dt;
        if (p.x < -20) p.x = w + 15;
        if (p.y > h + 20) {
          p.y = -15;
          p.x = Math.random() * (w + 120);
        }
        if (isWinter) {
          this.weatherGraphics.fillStyle(particleColor, p.alpha * 0.95);
          this.weatherGraphics.fillCircle(p.x, p.y, p.size * 1.25);
          if (p.size > 3.1) {
            this.weatherGraphics.lineStyle(1.2, 14478327, p.alpha * 0.45);
            this.weatherGraphics.beginPath();
            this.weatherGraphics.moveTo(p.x, p.y);
            this.weatherGraphics.lineTo(p.x + 22, p.y - 10);
            this.weatherGraphics.strokePath();
          }
        } else {
          this.weatherGraphics.fillStyle(particleColor, p.alpha * 0.42);
          this.weatherGraphics.fillCircle(p.x, p.y, p.size);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/simulation.ts
  var SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
  var VICTORY_YEARS = 4;
  var COLLAPSE_THRESHOLD = 15;
  var ROTATION_COST = 20;
  var GRAIN_PURCHASE_COST = 30;
  var GRAIN_PURCHASE_AMOUNT = 45;
  function getRoadRepairCost(condition) {
    if (condition === "worn") return 25;
    if (condition === "washed_out") return 45;
    return 0;
  }
  function createInitialState(bestScore = 0) {
    const villages = [
      {
        id: "bursa",
        name: "Bursa Valley",
        region: "Bithynia",
        u: 0.68,
        v: 0.84,
        baseTax: 22,
        baseHarvest: 26,
        taxLevel: "balanced",
        morale: 78,
        fertility: 1,
        connectedRoadIds: ["road_iznik_bursa", "road_bursa_gelibolu"]
      },
      {
        id: "iznik",
        name: "Iznik Basin",
        region: "Bithynia",
        u: 0.84,
        v: 0.72,
        baseTax: 18,
        baseHarvest: 24,
        taxLevel: "balanced",
        morale: 76,
        fertility: 1,
        connectedRoadIds: ["road_iznik_bursa"]
      },
      {
        id: "gelibolu",
        name: "Gelibolu Crossing",
        region: "Bithynia",
        u: 0.48,
        v: 0.68,
        baseTax: 20,
        baseHarvest: 18,
        taxLevel: "balanced",
        morale: 75,
        fertility: 1,
        connectedRoadIds: ["road_bursa_gelibolu", "road_gelibolu_edirne"]
      },
      {
        id: "edirne",
        name: "Edirne Plains",
        region: "Rumelia",
        u: 0.46,
        v: 0.45,
        baseTax: 24,
        baseHarvest: 30,
        taxLevel: "balanced",
        morale: 78,
        fertility: 1,
        connectedRoadIds: ["road_gelibolu_edirne", "road_edirne_filibe", "road_edirne_balkan"]
      },
      {
        id: "filibe",
        name: "Filibe Reach",
        region: "Rumelia",
        u: 0.29,
        v: 0.43,
        baseTax: 18,
        baseHarvest: 28,
        taxLevel: "balanced",
        morale: 75,
        fertility: 1,
        connectedRoadIds: ["road_edirne_filibe", "road_filibe_serez"]
      },
      {
        id: "serez",
        name: "Serez Marches",
        region: "Rumelia",
        u: 0.17,
        v: 0.56,
        baseTax: 19,
        baseHarvest: 22,
        taxLevel: "balanced",
        morale: 74,
        fertility: 1,
        connectedRoadIds: ["road_filibe_serez"]
      }
    ];
    const roads = [
      {
        id: "road_iznik_bursa",
        name: "Bithynian Silk Road",
        fromId: "iznik",
        toId: "bursa",
        bridgeU: 0.76,
        bridgeV: 0.78,
        condition: "intact",
        repairedThisSeason: false
      },
      {
        id: "road_bursa_gelibolu",
        name: "Marmara Coast Road",
        fromId: "bursa",
        toId: "gelibolu",
        bridgeU: 0.58,
        bridgeV: 0.77,
        condition: "worn",
        repairedThisSeason: false
      },
      {
        id: "road_gelibolu_edirne",
        name: "Imperial Strait Causeway",
        fromId: "gelibolu",
        toId: "edirne",
        bridgeU: 0.47,
        bridgeV: 0.57,
        condition: "intact",
        repairedThisSeason: false
      },
      {
        id: "road_edirne_filibe",
        name: "Maritsa Valley Highway",
        fromId: "edirne",
        toId: "filibe",
        bridgeU: 0.38,
        bridgeV: 0.44,
        condition: "worn",
        repairedThisSeason: false
      },
      {
        id: "road_filibe_serez",
        name: "Via Egnatia Branch",
        fromId: "filibe",
        toId: "serez",
        bridgeU: 0.23,
        bridgeV: 0.5,
        condition: "washed_out",
        repairedThisSeason: false
      },
      {
        id: "road_edirne_balkan",
        name: "Balkan Frontier Road",
        fromId: "edirne",
        toId: "balkan_pass",
        bridgeU: 0.44,
        bridgeV: 0.33,
        condition: "intact",
        repairedThisSeason: false
      }
    ];
    const garrisons = [
      {
        id: "balkan_pass",
        name: "Balkan Pass Post",
        u: 0.42,
        v: 0.21,
        readiness: 82,
        rotatedThisSeason: false,
        supplyRoadId: "road_edirne_balkan"
      },
      {
        id: "maritsa_ford",
        name: "Maritsa Ford Post",
        u: 0.22,
        v: 0.24,
        readiness: 74,
        rotatedThisSeason: false,
        supplyRoadId: "road_edirne_filibe"
      },
      {
        id: "rhodope_watch",
        name: "Rhodope Watch",
        u: 0.11,
        v: 0.41,
        readiness: 78,
        rotatedThisSeason: false,
        supplyRoadId: "road_filibe_serez"
      }
    ];
    return {
      screen: "title",
      year: 1380,
      seasonIndex: 0,
      turn: 1,
      endlessMode: false,
      treasury: 140,
      granary: 185,
      peasantMorale: 76,
      frontierSecurity: 78,
      peasantRations: "standard",
      soldierRations: "standard",
      guildDispatchesLeft: 2,
      blizzardActive: false,
      score: 0,
      bestScore,
      yearsCompleted: 0,
      villages,
      roads,
      garrisons,
      seenConcepts: [],
      tutorialCompleted: false,
      lastReport: null,
      endReason: ""
    };
  }
  var RumeliaSimulation = class extends eventemitter3_default {
    state;
    constructor(initialBestScore = 0) {
      super();
      this.state = createInitialState(initialBestScore);
    }
    getSeason() {
      return SEASONS[this.state.seasonIndex % 4];
    }
    hydrate(saved, bestScore) {
      const fallback = createInitialState(bestScore);
      this.state = {
        ...fallback,
        ...saved,
        bestScore: Math.max(bestScore, saved.bestScore || 0),
        treasury: Number.isFinite(saved.treasury) ? saved.treasury : fallback.treasury,
        granary: Number.isFinite(saved.granary) ? saved.granary : fallback.granary,
        peasantMorale: Number.isFinite(saved.peasantMorale) ? saved.peasantMorale : fallback.peasantMorale,
        frontierSecurity: Number.isFinite(saved.frontierSecurity) ? saved.frontierSecurity : fallback.frontierSecurity,
        villages: Array.isArray(saved.villages) && saved.villages.length === fallback.villages.length ? saved.villages : fallback.villages,
        roads: Array.isArray(saved.roads) && saved.roads.length === fallback.roads.length ? saved.roads : fallback.roads,
        garrisons: Array.isArray(saved.garrisons) && saved.garrisons.length === fallback.garrisons.length ? saved.garrisons : fallback.garrisons,
        seenConcepts: Array.isArray(saved.seenConcepts) ? saved.seenConcepts : []
      };
      this.emit("stateChanged", this.state);
    }
    startNewGame() {
      const best = this.state.bestScore;
      this.state = createInitialState(best);
      this.state.screen = "playing";
      this.emit("stateChanged", this.state);
    }
    resumeSavedGame() {
      if (this.state.screen === "title") {
        this.state.screen = "playing";
        this.emit("stateChanged", this.state);
      }
    }
    continueEndless() {
      this.state.endlessMode = true;
      this.state.screen = "playing";
      this.emit("stateChanged", this.state);
    }
    markTutorialCompleted() {
      if (!this.state.tutorialCompleted) {
        this.state.tutorialCompleted = true;
        this.emit("stateChanged", this.state);
      }
    }
    triggerConcept(conceptId) {
      if (this.state.seenConcepts.includes(conceptId)) return false;
      this.state.seenConcepts.push(conceptId);
      this.emit("conceptTriggered", conceptId);
      this.emit("stateChanged", this.state);
      return true;
    }
    setVillageTax(villageId, level) {
      if (this.state.screen !== "playing") return false;
      const v = this.state.villages.find((item) => item.id === villageId);
      if (!v || v.taxLevel === level) return false;
      v.taxLevel = level;
      this.emit("action", { type: "tax", villageId, level });
      this.emit("stateChanged", this.state);
      this.triggerConcept("timar_tax");
      return true;
    }
    repairRoad(roadId) {
      if (this.state.screen !== "playing") return { ok: false, reason: "Not playing" };
      const road = this.state.roads.find((r) => r.id === roadId);
      if (!road) return { ok: false, reason: "Road not found" };
      if (this.state.blizzardActive) {
        return { ok: false, reason: "Winter blizzard has stalled bridge-building guilds." };
      }
      if (road.condition === "intact") {
        return { ok: false, reason: "Road is already intact." };
      }
      if (this.state.guildDispatchesLeft <= 0) {
        return { ok: false, reason: "No guild crews remaining this season." };
      }
      const cost = getRoadRepairCost(road.condition);
      if (this.state.treasury < cost) {
        return { ok: false, reason: `Requires ${cost} Ak\xE7e.` };
      }
      const wasWashedOut = road.condition === "washed_out";
      this.state.treasury -= cost;
      this.state.guildDispatchesLeft -= 1;
      road.condition = "intact";
      road.repairedThisSeason = true;
      let springBonus = 0;
      if (wasWashedOut && this.getSeason() === "Spring") {
        springBonus = 18;
        this.state.treasury += springBonus;
        this.state.score += 25;
      } else {
        this.state.score += 15;
      }
      this.emit("action", { type: "repair", roadId, springBonus });
      this.emit("stateChanged", this.state);
      this.triggerConcept("roads_roi");
      return { ok: true, springBonus };
    }
    rotateGarrison(garrisonId) {
      if (this.state.screen !== "playing") return { ok: false, reason: "Not playing" };
      const g = this.state.garrisons.find((item) => item.id === garrisonId);
      if (!g) return { ok: false, reason: "Garrison not found" };
      if (g.rotatedThisSeason) return { ok: false, reason: "Already rotated this season." };
      if (this.state.treasury < ROTATION_COST) {
        return { ok: false, reason: `Requires ${ROTATION_COST} Ak\xE7e stipend.` };
      }
      this.state.treasury -= ROTATION_COST;
      g.readiness = 100;
      g.rotatedThisSeason = true;
      this.state.frontierSecurity = Math.min(100, this.state.frontierSecurity + 6);
      this.state.score += 12;
      this.emit("action", { type: "rotate", garrisonId });
      this.emit("stateChanged", this.state);
      this.triggerConcept("garrison_rotation");
      return { ok: true };
    }
    setRations(group, level) {
      if (this.state.screen !== "playing") return false;
      if (group === "peasant") {
        if (this.state.peasantRations === level) return false;
        this.state.peasantRations = level;
      } else {
        if (this.state.soldierRations === level) return false;
        this.state.soldierRations = level;
      }
      this.emit("action", { type: "rations", group, level });
      this.emit("stateChanged", this.state);
      this.triggerConcept("granary_rationing");
      return true;
    }
    buyEmergencyGrain() {
      if (this.state.screen !== "playing") return { ok: false, reason: "Not playing" };
      if (this.state.treasury < GRAIN_PURCHASE_COST) {
        return { ok: false, reason: `Requires ${GRAIN_PURCHASE_COST} Ak\xE7e.` };
      }
      this.state.treasury -= GRAIN_PURCHASE_COST;
      this.state.granary += GRAIN_PURCHASE_AMOUNT;
      this.emit("action", { type: "buyGrain" });
      this.emit("stateChanged", this.state);
      return { ok: true };
    }
    getRoadConditionFactor(cond) {
      if (cond === "intact") return 1.15;
      if (cond === "worn") return 0.85;
      return 0.45;
    }
    getVillageRoadEfficiency(village) {
      if (village.connectedRoadIds.length === 0) return 1;
      let sum = 0;
      for (const rId of village.connectedRoadIds) {
        const road = this.state.roads.find((r) => r.id === rId);
        sum += road ? this.getRoadConditionFactor(road.condition) : 1;
      }
      return sum / village.connectedRoadIds.length;
    }
    getProjectedTurnSummary() {
      const season = this.getSeason();
      const isWinter = season === "Winter";
      let estTax = 0;
      let effSum = 0;
      let estHarvest = 0;
      for (const v of this.state.villages) {
        const taxMult = v.taxLevel === "low" ? 0.65 : v.taxLevel === "balanced" ? 1 : 1.45;
        const roadEff = this.getVillageRoadEfficiency(v);
        effSum += roadEff;
        const moraleFactor = 0.65 + v.morale / 100 * 0.45;
        estTax += Math.round(v.baseTax * taxMult * roadEff * moraleFactor);
        const seasonHarvestMult = season === "Autumn" ? 1.25 : season === "Summer" ? 0.72 : season === "Spring" ? 0.22 : 0;
        estHarvest += Math.round(v.baseHarvest * v.fertility * seasonHarvestMult);
      }
      const peasantDemandBase = isWinter ? 64 : 38;
      const soldierDemandBase = isWinter ? 28 : 18;
      const pMult = this.state.peasantRations === "lean" ? 0.6 : this.state.peasantRations === "standard" ? 1 : 1.35;
      const sMult = this.state.soldierRations === "lean" ? 0.55 : this.state.soldierRations === "standard" ? 1 : 1.3;
      const estConsumption = Math.round(peasantDemandBase * pMult + soldierDemandBase * sMult);
      return {
        estTax,
        roadEfficiencyPct: Math.round(effSum / this.state.villages.length * 100),
        estHarvest,
        estConsumption,
        netGrain: estHarvest - estConsumption,
        isWinter,
        blizzardStall: this.state.blizzardActive,
        guildDispatchesLeft: this.state.guildDispatchesLeft
      };
    }
    advanceSeason() {
      if (this.state.screen !== "playing") return null;
      const currentSeason = this.getSeason();
      const currentYear = this.state.year;
      const proj = this.getProjectedTurnSummary();
      const prevMorale = this.state.peasantMorale;
      const prevSecurity = this.state.frontierSecurity;
      this.state.treasury += proj.estTax;
      this.state.granary += proj.estHarvest;
      let grainShortage = false;
      if (this.state.granary >= proj.estConsumption) {
        this.state.granary -= proj.estConsumption;
      } else {
        grainShortage = true;
        this.state.granary = 0;
      }
      let moraleSum = 0;
      for (const v of this.state.villages) {
        let dm = 0;
        let df = 0;
        if (v.taxLevel === "low") {
          dm += 5;
          df += 0.05;
        } else if (v.taxLevel === "balanced") {
          dm += 1;
          df += 0.01;
        } else {
          dm -= 8;
          df -= 0.09;
        }
        if (this.state.peasantRations === "full" && !grainShortage) {
          dm += 4;
          df += 0.03;
        } else if (this.state.peasantRations === "lean") {
          dm -= currentSeason === "Winter" ? 9 : 6;
          df -= 0.05;
        }
        if (grainShortage) {
          dm -= 12;
          df -= 0.08;
        }
        v.morale = Math.max(0, Math.min(100, Math.round(v.morale + dm)));
        v.fertility = Math.max(0.55, Math.min(1.18, Number((v.fertility + df).toFixed(2))));
        moraleSum += v.morale;
      }
      this.state.peasantMorale = Math.round(moraleSum / this.state.villages.length);
      let readinessSum = 0;
      for (const g of this.state.garrisons) {
        let drain = currentSeason === "Winter" ? 24 : 16;
        if (this.state.soldierRations === "lean") {
          drain += 3;
        } else if (this.state.soldierRations === "full" && !grainShortage) {
          drain -= 4;
        }
        if (grainShortage) drain += 10;
        if (!g.rotatedThisSeason) {
          g.readiness = Math.max(10, Math.min(100, g.readiness - drain));
        } else {
          g.readiness = Math.max(82, g.readiness - Math.round(drain * 0.35));
        }
        g.rotatedThisSeason = false;
        readinessSum += g.readiness;
      }
      const avgReadiness = readinessSum / this.state.garrisons.length;
      const secDrift = avgReadiness >= 70 ? 4 : avgReadiness >= 50 ? -2 : -11;
      this.state.frontierSecurity = Math.max(0, Math.min(100, Math.round(this.state.frontierSecurity + secDrift)));
      const nextSeasonIdx = (this.state.seasonIndex + 1) % 4;
      const wrappedYear = nextSeasonIdx === 0;
      this.state.seasonIndex = nextSeasonIdx;
      this.state.turn += 1;
      if (wrappedYear) {
        this.state.year += 1;
        this.state.yearsCompleted += 1;
      }
      const nextSeason = this.getSeason();
      const nextBlizzard = nextSeason === "Winter";
      this.state.blizzardActive = nextBlizzard;
      this.state.guildDispatchesLeft = nextBlizzard ? 0 : 2;
      let washedOutCount = 0;
      let wornCount = 0;
      for (const road of this.state.roads) {
        if (road.repairedThisSeason) {
          road.repairedThisSeason = false;
          continue;
        }
        if (nextSeason === "Spring") {
          if (road.condition === "worn") {
            road.condition = "washed_out";
            washedOutCount++;
          } else if (road.condition === "intact" && (this.state.turn + road.id.length) % 3 === 0) {
            road.condition = "worn";
            wornCount++;
          }
        } else if (nextSeason === "Winter") {
          if (road.condition === "intact" && (this.state.turn + road.id.length) % 4 === 0) {
            road.condition = "worn";
            wornCount++;
          }
        } else if (nextSeason === "Autumn") {
          if (road.condition === "intact" && (this.state.turn + road.id.length) % 5 === 0) {
            road.condition = "worn";
            wornCount++;
          }
        }
      }
      const seasonPoints = Math.round(this.state.peasantMorale * 0.6 + this.state.frontierSecurity * 0.6) + Math.round(proj.estTax * 0.25);
      this.state.score += seasonPoints;
      if (this.state.score > this.state.bestScore) {
        this.state.bestScore = this.state.score;
      }
      let headline = `${nextSeason}, Year ${this.state.year} begins.`;
      const notes = [];
      notes.push(`Collected +${proj.estTax} Ak\xE7e (${proj.roadEfficiencyPct}% road efficiency).`);
      if (proj.estHarvest > 0) {
        notes.push(`Harvested +${proj.estHarvest} bu; consumed -${proj.estConsumption} bu.`);
      } else {
        notes.push(`Winter granary draw: -${proj.estConsumption} bu.`);
      }
      if (grainShortage) {
        notes.push("Granary ran empty! Peasant morale and garrison readiness suffered.");
      }
      if (nextBlizzard) {
        headline = `Winter Blizzard grips Rumelia (${this.state.year})!`;
        notes.push("Bridge-building guilds are stalled until Spring. Ration the granary wisely.");
      } else if (nextSeason === "Spring" && washedOutCount > 0) {
        headline = `Spring Thaw (${this.state.year}): ${washedOutCount} route(s) washed out!`;
        notes.push("Dispatch bridge guilds to restore trade routes for a Spring Recovery bonus.");
      } else if (wornCount > 0) {
        notes.push(`${wornCount} imperial road(s) show seasonal wear.`);
      }
      const report = {
        season: currentSeason,
        year: currentYear,
        taxCollected: proj.estTax,
        roadEfficiencyPct: proj.roadEfficiencyPct,
        harvestGained: proj.estHarvest,
        grainConsumed: proj.estConsumption,
        moraleDelta: this.state.peasantMorale - prevMorale,
        securityDelta: this.state.frontierSecurity - prevSecurity,
        blizzardActive: nextBlizzard,
        headline,
        details: notes.join(" ")
      };
      this.state.lastReport = report;
      if (this.state.peasantMorale < COLLAPSE_THRESHOLD) {
        this.state.screen = "gameover";
        this.state.endReason = "Peasant Morale collapsed below 15%. Overtaxed and underfed timar villages could no longer sustain the province.";
      } else if (this.state.frontierSecurity < COLLAPSE_THRESHOLD) {
        this.state.screen = "gameover";
        this.state.endReason = "Frontier Security collapsed below 15%. Exhausted Gazi garrisons could no longer hold the Balkan passes.";
      } else if (!this.state.endlessMode && this.state.yearsCompleted >= VICTORY_YEARS) {
        this.state.screen = "victory";
        this.state.endReason = `You faithfully governed Bithynia and Rumelia for ${VICTORY_YEARS} full years (1380\u2013${this.state.year}), keeping timar harvests strong, imperial bridges open, and the Gazi frontier secure!`;
      }
      this.emit("seasonAdvanced", report);
      this.emit("stateChanged", this.state);
      if (this.state.screen === "playing") {
        if (nextBlizzard) {
          this.triggerConcept("winter_blizzard");
        } else if (nextSeason === "Spring" && this.state.year > 1380) {
          this.triggerConcept("spring_recovery");
        }
      }
      return report;
    }
  };

  // src/data/education.ts
  var TUTORIAL_STEPS = [
    {
      title: "Welcome, Beylerbey (Provincial Governor)",
      body: "It is Spring, 1380. You administer Bithynia and Rumelia. Your goal is to guide the province through 4 full years (16 seasons) without letting Peasant Morale or Frontier Security collapse below 15%.",
      realWorld: "Civic Budgeting: Just like a modern governor or city manager, you must balance public revenue, infrastructure upkeep, food security, and public trust.",
      targetTab: "taxes"
    },
    {
      title: "1. Village Tax Assessments (Timars)",
      body: "Each village is a non-hereditary timar land grant. In the Taxes tab, set rates to Low, Balanced, or High. High taxes raise silver (ak\xE7e) quickly, but overtaxing hurts peasant morale and shrinks future harvests.",
      realWorld: "Sustainable Taxation: Taxing too heavily can bring short-term cash while shrinking the local economy and future tax base.",
      targetTab: "taxes"
    },
    {
      title: "2. Imperial Roads & Bridge Guilds",
      body: "Open the Roads tab to dispatch Bridge-Building Guilds (2 crews per season). Intact bridges boost provincial tax collection and trade; washed-out bridges bottleneck your income!",
      realWorld: "Infrastructure ROI: Maintaining roads and bridges costs money up front, but pays itself back through smoother trade and higher tax efficiency.",
      targetTab: "roads"
    },
    {
      title: "3. Frontier Garrison Rotation",
      body: "Sipahi cavalry guard the northern and western mountain forts. Duty drains their readiness each season. Use the Garrisons tab to rotate fresh riders from resting villages so Frontier Security stays strong.",
      realWorld: "Workforce Rotation: Rotating tired crews prevents burnout and keeps essential services reliable during emergencies.",
      targetTab: "garrisons"
    },
    {
      title: "4. Winter Blizzards & Granary Rations",
      body: "Prepare for Winter! Blizzards freeze road repairs and double food demand. In the Granary tab, you can ration Peasants and Sipahi separately\u2014disciplined Sipahi accept Lean rations out of loyalty, while peasants need steady food to plant in Spring.",
      realWorld: "Emergency Resource Allocation: During shortages, planners prioritize essential producers and lean on disciplined public services.",
      targetTab: "granary"
    }
  ];
  var CONCEPT_POPUPS = {
    timar_tax: {
      id: "timar_tax",
      title: "Timar Land Grants & Tax Assessments",
      body: "Under the early Ottoman timar system, land belonged to the state rather than hereditary nobles. Administrators collected village taxes (in silver ak\xE7e) to fund provincial sipahi cavalry and public works. Pushing taxes to High yields extra silver now, but lowers peasant morale and reduces next season\u2019s harvest.",
      realWorldTitle: "Real-World Connection: Sustainable Taxation",
      realWorldBody: "Public budgets work best when tax rates leave families and farmers enough surplus to reinvest in their next season\u2019s work."
    },
    roads_roi: {
      id: "roads_roi",
      title: "Imperial Roads & Bridge-Building Guilds",
      body: "Bridge-building guilds (k\xF6pr\xFCc\xFC) kept rivers and mountain passes crossable for merchants and tax collectors. Every intact road boosts your provincial tax efficiency, while washed-out bridges bottleneck revenue from connected villages.",
      realWorldTitle: "Real-World Connection: Infrastructure Return on Investment (ROI)",
      realWorldBody: "Spending funds to repair roads and bridges is an investment: it costs money today so commerce and public revenue stay strong tomorrow."
    },
    garrison_rotation: {
      id: "garrison_rotation",
      title: "Gazi Frontier Garrisons & Sipahi Rotation",
      body: "Frontier posts along the Balkan and Rhodope passes defend the province. Soldiers stationed on the frontier lose readiness every season. Rotating them with rested sipahi cavalry from the villages restores readiness to 100% and secures the border.",
      realWorldTitle: "Real-World Connection: Shift Scheduling & Burnout Prevention",
      realWorldBody: "Emergency responders and teams perform best when leaders budget for regular shift rotations before exhaustion causes a crisis."
    },
    winter_blizzard: {
      id: "winter_blizzard",
      title: "Winter Blizzard Strikes Rumelia!",
      body: "Heavy snows and frozen rivers have stalled all bridge-building guild repairs for the winter, and food demand from the Imperial Granary has surged. Adjust Peasant and Sipahi rations in the Granary tab\u2014disciplined sipahi soldiers accept Lean rations out of loyalty to the state, helping you keep peasants fed!",
      realWorldTitle: "Real-World Connection: Emergency Rationing & Resilience",
      realWorldBody: "When storms disrupt supply chains, reserve planning and fair rationing protect vulnerable communities until trade reopens."
    },
    spring_recovery: {
      id: "spring_recovery",
      title: "Spring Thaw & Trade Route Recovery",
      body: "Winter snowmelt has washed out weakened bridges and roads, bottlenecking provincial tax collection. Prioritize dispatching your Bridge-Building Guilds this Spring\u2014restoring washed-out trade routes unlocks a Spring Recovery Trade Surge!",
      realWorldTitle: "Real-World Connection: Post-Disaster Infrastructure Priority",
      realWorldBody: "After severe weather, fixing key transport arteries first restores local markets and supplies far faster than waiting."
    },
    granary_rationing: {
      id: "granary_rationing",
      title: "Imperial Granary & Separate Rationing",
      body: "Summer and Autumn harvests fill your provincial granary, while every season consumes grain. Setting Peasants to Full rations boosts morale and planting, while Lean rations risk unrest. Disciplined Sipahi cavalry accept Lean rations with minimal penalty during lean winters.",
      realWorldTitle: "Real-World Connection: Supply Buffer Management",
      realWorldBody: "Saving surplus resources during abundant periods creates a safety buffer that carries a community through predictable seasonal lows."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Beylerbey",
      pronunciation: "BAY-ler-bay",
      definition: "The Provincial Governor-General who oversaw regional administration, tax registers, roads, and provincial cavalry.",
      realWorldParallel: "Real-World Link: Similar to a state governor or regional operations director managing a multi-department budget."
    },
    {
      term: "Timar",
      pronunciation: "tee-MAR",
      definition: "A non-hereditary state land grant whose local tax revenue funded a cavalryman (sipahi) and provincial upkeep instead of creating private feudal estates.",
      realWorldParallel: "Real-World Link: Dedicated public revenue streams earmarked to fund specific civic services."
    },
    {
      term: "Sipahi",
      pronunciation: "see-PAH-hee",
      definition: "Disciplined provincial armored cavalry supported by timar revenues, expected to serve loyally on frontier patrols and endure lean winter rations when needed.",
      realWorldParallel: "Real-World Link: Trained public-service corps funded by local taxes rather than private mercenaries."
    },
    {
      term: "Gazi Frontier",
      pronunciation: "GAH-zee",
      definition: "The active borderland marches of Rumelia where frontier forts guarded mountain passes, trade crossings, and farming valleys.",
      realWorldParallel: "Real-World Link: Regional security and border infrastructure protecting trade corridors."
    },
    {
      term: "Ak\xE7e",
      pronunciation: "ahk-CHEH",
      definition: "The standard silver coin used in early Ottoman tax registers to pay bridge guilds, garrison stipends, and emergency grain purchases.",
      realWorldParallel: "Real-World Link: Municipal currency and treasury cash flow."
    },
    {
      term: "Tax Assessment",
      pronunciation: "taks uh-SESS-ment",
      definition: "The official register setting how much each village contributes. Balanced taxes sustain both the treasury and peasant harvests.",
      realWorldParallel: "Real-World Link: Fiscal policy balancing public revenue against household prosperity."
    },
    {
      term: "Bridge-Building Guild (K\xF6pr\xFCc\xFC)",
      pronunciation: "kuh-pru-JOO",
      definition: "Specialized craftsmen and engineers tasked with maintaining stone arches, river crossings, and imperial highways.",
      realWorldParallel: "Real-World Link: Public works and civil engineering departments maintaining transport ROI."
    },
    {
      term: "Imperial Granary",
      pronunciation: "GRAN-uh-ree",
      definition: "Central provincial grain storehouses filled during Summer and Autumn harvests to feed villages and garrisons through harsh winters.",
      realWorldParallel: "Real-World Link: Strategic emergency reserves and seasonal inventory planning."
    }
  ];

  // src/ui/LedgerUI.ts
  var LedgerUI = class {
    sim;
    audio;
    onRestartNew;
    activeTab = "taxes";
    highlightedId = null;
    ledgerCollapsed = false;
    tutorialStepIndex = 0;
    tutorialOpen = false;
    conceptQueue = [];
    activeConcept = null;
    // DOM references
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start-game");
    btnContinue = document.getElementById("btn-continue-game");
    btnTitleGlossary = document.getElementById("btn-title-glossary");
    topHud = document.getElementById("top-hud");
    bottomArea = document.getElementById("bottom-area");
    hudSeason = document.getElementById("hud-season");
    hudTreasury = document.getElementById("hud-treasury");
    hudGranary = document.getElementById("hud-granary");
    hudMorale = document.getElementById("hud-morale");
    hudSecurity = document.getElementById("hud-security");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    chronicleBanner = document.getElementById("chronicle-banner");
    chronicleText = document.getElementById("chronicle-text");
    btnDismissChronicle = document.getElementById("btn-dismiss-chronicle");
    ledgerPanel = document.getElementById("ledger-panel");
    btnToggleLedger = document.getElementById("btn-toggle-ledger");
    ledgerBody = document.getElementById("ledger-body");
    ledgerForecast = document.getElementById("ledger-forecast");
    btnAdvanceSeason = document.getElementById("btn-advance-season");
    tabButtons = Array.from(document.querySelectorAll(".ledger-tab"));
    tutorialCard = document.getElementById("tutorial-card");
    tutorialStepLabel = document.getElementById("tutorial-step-label");
    tutorialTitle = document.getElementById("tutorial-title");
    tutorialBody = document.getElementById("tutorial-body");
    tutorialRealworld = document.getElementById("tutorial-realworld");
    btnTutorialSkip = document.getElementById("btn-tutorial-skip");
    btnTutorialPrev = document.getElementById("btn-tutorial-prev");
    btnTutorialNext = document.getElementById("btn-tutorial-next");
    conceptModal = document.getElementById("concept-modal");
    conceptTitle = document.getElementById("concept-title");
    conceptBody = document.getElementById("concept-body");
    conceptRealworld = document.getElementById("concept-realworld");
    btnConceptOk = document.getElementById("btn-concept-ok");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryBody = document.getElementById("glossary-body");
    btnCloseGlossary = document.getElementById("btn-close-glossary");
    btnCloseGlossaryBottom = document.getElementById("btn-close-glossary-bottom");
    endModal = document.getElementById("end-modal");
    endTitle = document.getElementById("end-title");
    endSummary = document.getElementById("end-summary");
    endStats = document.getElementById("end-stats");
    btnEndEndless = document.getElementById("btn-end-endless");
    btnEndRestart = document.getElementById("btn-end-restart");
    constructor(sim, audio, onRestartNew) {
      this.sim = sim;
      this.audio = audio;
      this.onRestartNew = onRestartNew;
      this.populateGlossary();
      this.bindEvents();
      this.syncMuteButton();
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("seasonAdvanced", (report) => this.showChronicle(report));
      this.sim.on("conceptTriggered", (conceptId) => this.enqueueConcept(conceptId));
      this.render();
    }
    setHasSavedRun(hasSave) {
      this.btnContinue.classList.toggle("hidden", !hasSave);
    }
    focusEntityFromMap(kind, id) {
      if (this.sim.state.screen !== "playing") return;
      this.audio.playQuill();
      this.highlightedId = id;
      this.activeTab = kind === "village" ? "taxes" : kind === "road" ? "roads" : "garrisons";
      this.ledgerCollapsed = false;
      this.ledgerPanel.classList.remove("collapsed");
      this.btnToggleLedger.textContent = "Hide";
      this.render();
      if (kind === "road") this.sim.triggerConcept("roads_roi");
      if (kind === "garrison") this.sim.triggerConcept("garrison_rotation");
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSeason();
        this.onRestartNew();
        this.sim.startNewGame();
        this.openTutorialIfNeeded();
      });
      this.btnContinue.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playQuill();
        this.sim.resumeSavedGame();
        this.openTutorialIfNeeded();
      });
      const openGlossary = () => {
        this.audio.playQuill();
        this.glossaryModal.classList.remove("hidden");
      };
      const closeGlossary = () => {
        this.audio.playQuill();
        this.glossaryModal.classList.add("hidden");
      };
      this.btnGlossary.addEventListener("click", openGlossary);
      this.btnTitleGlossary.addEventListener("click", openGlossary);
      this.btnCloseGlossary.addEventListener("click", closeGlossary);
      this.btnCloseGlossaryBottom.addEventListener("click", closeGlossary);
      this.btnMute.addEventListener("click", () => {
        this.audio.toggleMute();
        this.syncMuteButton();
      });
      this.btnDismissChronicle.addEventListener("click", () => {
        this.audio.playQuill();
        this.chronicleBanner.classList.add("hidden");
      });
      this.btnToggleLedger.addEventListener("click", () => {
        this.audio.playQuill();
        this.ledgerCollapsed = !this.ledgerCollapsed;
        this.ledgerPanel.classList.toggle("collapsed", this.ledgerCollapsed);
        this.btnToggleLedger.textContent = this.ledgerCollapsed ? "Open" : "Hide";
      });
      for (const tabBtn of this.tabButtons) {
        tabBtn.addEventListener("click", () => {
          const tab = tabBtn.dataset.tab;
          if (!tab) return;
          this.audio.playQuill();
          this.activeTab = tab;
          this.highlightedId = null;
          this.render();
        });
      }
      this.btnAdvanceSeason.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const report = this.sim.advanceSeason();
        if (report) {
          if (report.blizzardActive) {
            this.audio.playBlizzard();
          } else {
            this.audio.playSeason();
          }
        }
      });
      this.btnTutorialSkip.addEventListener("click", () => {
        this.audio.playQuill();
        this.closeTutorial();
      });
      this.btnTutorialPrev.addEventListener("click", () => {
        this.audio.playQuill();
        if (this.tutorialStepIndex > 0) {
          this.tutorialStepIndex -= 1;
          this.renderTutorial();
        }
      });
      this.btnTutorialNext.addEventListener("click", () => {
        this.audio.playQuill();
        if (this.tutorialStepIndex < TUTORIAL_STEPS.length - 1) {
          this.tutorialStepIndex += 1;
          this.renderTutorial();
        } else {
          this.closeTutorial();
        }
      });
      this.btnConceptOk.addEventListener("click", () => {
        this.audio.playQuill();
        this.activeConcept = null;
        this.conceptModal.classList.add("hidden");
        this.pumpConceptQueue();
      });
      this.btnEndEndless.addEventListener("click", () => {
        this.audio.playSeason();
        this.sim.continueEndless();
      });
      this.btnEndRestart.addEventListener("click", () => {
        this.audio.playSeason();
        this.onRestartNew();
        this.sim.startNewGame();
      });
    }
    syncMuteButton() {
      this.btnMute.textContent = this.audio.isMuted() ? "Sound: Off" : "Sound: On";
    }
    openTutorialIfNeeded() {
      if (!this.sim.state.tutorialCompleted) {
        this.tutorialStepIndex = 0;
        this.tutorialOpen = true;
        this.renderTutorial();
      }
    }
    closeTutorial() {
      this.tutorialOpen = false;
      this.tutorialCard.classList.add("hidden");
      this.sim.markTutorialCompleted();
      this.pumpConceptQueue();
    }
    renderTutorial() {
      if (!this.tutorialOpen || this.sim.state.screen !== "playing") {
        this.tutorialCard.classList.add("hidden");
        return;
      }
      const step = TUTORIAL_STEPS[this.tutorialStepIndex];
      this.tutorialCard.classList.remove("hidden");
      this.tutorialStepLabel.textContent = `Interactive Guide \xB7 Step ${this.tutorialStepIndex + 1} of ${TUTORIAL_STEPS.length}`;
      this.tutorialTitle.textContent = step.title;
      this.tutorialBody.textContent = step.body;
      this.tutorialRealworld.innerHTML = `<strong>Real-World Skill</strong>${step.realWorld}`;
      this.btnTutorialPrev.disabled = this.tutorialStepIndex === 0;
      this.btnTutorialNext.textContent = this.tutorialStepIndex === TUTORIAL_STEPS.length - 1 ? "Start Governing" : "Next Step";
      if (step.targetTab && this.activeTab !== step.targetTab) {
        this.activeTab = step.targetTab;
        this.renderLedgerContent();
      }
    }
    enqueueConcept(conceptId) {
      if (this.activeConcept === conceptId || this.conceptQueue.includes(conceptId)) return;
      this.conceptQueue.push(conceptId);
      this.pumpConceptQueue();
    }
    pumpConceptQueue() {
      if (this.tutorialOpen || this.activeConcept || this.conceptQueue.length === 0) return;
      if (this.sim.state.screen !== "playing") return;
      const nextId = this.conceptQueue.shift();
      const dialog = CONCEPT_POPUPS[nextId];
      if (!dialog) return;
      this.activeConcept = nextId;
      this.conceptTitle.textContent = dialog.title;
      this.conceptBody.textContent = dialog.body;
      this.conceptRealworld.innerHTML = `<strong>${dialog.realWorldTitle}</strong>${dialog.realWorldBody}`;
      this.conceptModal.classList.remove("hidden");
      this.audio.playAlert();
    }
    showChronicle(report) {
      if (this.sim.state.screen !== "playing") {
        this.chronicleBanner.classList.add("hidden");
        return;
      }
      this.chronicleBanner.classList.toggle("blizzard", report.blizzardActive);
      this.chronicleText.innerHTML = `<strong>${report.headline}</strong> ${report.details}`;
      this.chronicleBanner.classList.remove("hidden");
    }
    populateGlossary() {
      this.glossaryBody.innerHTML = GLOSSARY_ENTRIES.map(
        (entry) => `
      <div class="glossary-item">
        <div class="glossary-term">${entry.term} <span style="font-weight:400; font-size:13px; color:#5C4636;">(${entry.pronunciation})</span></div>
        <div>${entry.definition}</div>
        <div class="glossary-link">${entry.realWorldParallel}</div>
      </div>
    `
      ).join("");
    }
    render() {
      const s = this.sim.state;
      const season = this.sim.getSeason();
      const isTitle = s.screen === "title";
      const isPlaying = s.screen === "playing";
      const isEnded = s.screen === "victory" || s.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.topHud.classList.toggle("hidden", isTitle);
      this.bottomArea.classList.toggle("hidden", !isPlaying);
      if (isEnded) {
        this.tutorialCard.classList.add("hidden");
        this.conceptModal.classList.add("hidden");
        this.chronicleBanner.classList.add("hidden");
        this.endModal.classList.remove("hidden");
        this.endTitle.textContent = s.screen === "victory" ? "Imperial Commendation \u2014 Province Prosperous!" : "Provincial Crisis \u2014 Ledger Closed";
        this.endSummary.textContent = s.endReason;
        this.endStats.innerHTML = `
        <strong>Administration Record (1380\u2013${s.year})</strong>
        Years Completed: ${s.yearsCompleted} \xB7 Final Score: ${s.score} (Best: ${s.bestScore})<br/>
        Treasury: ${s.treasury} Ak\xE7e \xB7 Granary: ${s.granary} bu \xB7 Peasant Morale: ${s.peasantMorale}% \xB7 Frontier Security: ${s.frontierSecurity}%
      `;
        this.btnEndEndless.classList.toggle("hidden", s.screen !== "victory");
      } else {
        this.endModal.classList.add("hidden");
      }
      const goalTag = s.endlessMode ? "Endless" : `Yr ${Math.min(s.yearsCompleted + 1, VICTORY_YEARS)}/${VICTORY_YEARS}`;
      this.hudSeason.textContent = `${season} \xB7 ${s.year} (${goalTag})`;
      this.hudSeason.classList.toggle("winter", s.blizzardActive);
      this.hudTreasury.textContent = `${s.treasury} Ak\xE7e`;
      this.hudTreasury.className = `hud-val ${s.treasury < 25 ? "warn" : ""}`;
      this.hudGranary.textContent = `${s.granary} bu`;
      this.hudGranary.className = `hud-val ${s.granary < 60 ? "warn" : s.granary > 150 ? "good" : ""}`;
      this.hudMorale.textContent = `${s.peasantMorale}%`;
      this.hudMorale.className = `hud-val ${s.peasantMorale < 40 ? "warn" : s.peasantMorale >= 75 ? "good" : ""}`;
      this.hudSecurity.textContent = `${s.frontierSecurity}%`;
      this.hudSecurity.className = `hud-val ${s.frontierSecurity < 40 ? "warn" : s.frontierSecurity >= 75 ? "good" : ""}`;
      if (isPlaying) {
        this.renderLedgerContent();
      }
    }
    renderLedgerContent() {
      const s = this.sim.state;
      const proj = this.sim.getProjectedTurnSummary();
      for (const btn of this.tabButtons) {
        btn.classList.toggle("active", btn.dataset.tab === this.activeTab);
      }
      const netGrainSign = proj.netGrain >= 0 ? `+${proj.netGrain}` : `${proj.netGrain}`;
      this.ledgerForecast.innerHTML = `
      <strong>Next Season Forecast:</strong> +${proj.estTax} Ak\xE7e (${proj.roadEfficiencyPct}% roads) \xB7
      Grain ${netGrainSign} bu \xB7 Guilds: ${proj.blizzardStall ? "Stalled (Blizzard)" : `${proj.guildDispatchesLeft}/2`}
    `;
      this.ledgerBody.innerHTML = "";
      if (this.activeTab === "taxes") {
        for (const v of s.villages) {
          const eff = Math.round(this.sim.getVillageRoadEfficiency(v) * 100);
          const row = document.createElement("div");
          row.className = `ledger-row ${this.highlightedId === v.id ? "highlighted" : ""}`;
          row.innerHTML = `
          <div class="row-top">
            <div>
              <div class="row-name">${v.name}</div>
              <div class="row-meta">${v.region} \xB7 Morale ${v.morale}% \xB7 Harvest ${Math.round(v.fertility * 100)}% \xB7 Roads ${eff}%</div>
            </div>
            <div class="seg-group">
              <button class="seg-btn ${v.taxLevel === "low" ? "active" : ""}" data-tax="low" type="button">Low</button>
              <button class="seg-btn ${v.taxLevel === "balanced" ? "active" : ""}" data-tax="balanced" type="button">Balanced</button>
              <button class="seg-btn ${v.taxLevel === "high" ? "active" : ""}" data-tax="high" type="button">High</button>
            </div>
          </div>
        `;
          row.querySelectorAll("[data-tax]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const level = btn.dataset.tax;
              if (this.sim.setVillageTax(v.id, level)) {
                this.audio.playCoin();
              }
            });
          });
          this.ledgerBody.appendChild(row);
        }
      } else if (this.activeTab === "roads") {
        if (s.blizzardActive) {
          const alert = document.createElement("div");
          alert.className = "ledger-row";
          alert.innerHTML = `<span class="badge badge-winter">Winter Blizzard</span> <span class="row-meta">Frozen rivers and snowdrifts stall all Bridge-Building Guild repairs until Spring.</span>`;
          this.ledgerBody.appendChild(alert);
        }
        for (const road of s.roads) {
          const cost = getRoadRepairCost(road.condition);
          const badgeClass = road.condition === "intact" ? "badge-intact" : road.condition === "worn" ? "badge-worn" : "badge-washed";
          const condLabel = road.condition === "intact" ? "Intact (+15% Tax)" : road.condition === "worn" ? "Worn (-15%)" : "Washed Out (-55%)";
          const canRepair = !s.blizzardActive && road.condition !== "intact" && s.guildDispatchesLeft > 0 && s.treasury >= cost;
          const row = document.createElement("div");
          row.className = `ledger-row ${this.highlightedId === road.id ? "highlighted" : ""}`;
          row.innerHTML = `
          <div class="row-top">
            <div>
              <span class="row-name">${road.name}</span>
              <div><span class="badge ${badgeClass}">${condLabel}</span></div>
            </div>
            <button class="btn btn-sm ${canRepair ? "btn-primary" : ""}" ${canRepair ? "" : "disabled"} type="button">
              ${road.condition === "intact" ? "Maintained" : s.blizzardActive ? "Stalled" : `Repair (${cost} Ak\xE7e)`}
            </button>
          </div>
        `;
          const btn = row.querySelector("button");
          btn.addEventListener("click", () => {
            const res = this.sim.repairRoad(road.id);
            if (res.ok) {
              this.audio.playRepair();
            }
          });
          this.ledgerBody.appendChild(row);
        }
      } else if (this.activeTab === "garrisons") {
        for (const g of s.garrisons) {
          const canRotate = !g.rotatedThisSeason && s.treasury >= ROTATION_COST;
          const row = document.createElement("div");
          row.className = `ledger-row ${this.highlightedId === g.id ? "highlighted" : ""}`;
          row.innerHTML = `
          <div class="row-top">
            <div>
              <span class="row-name">${g.name}</span>
              <div class="row-meta">Sipahi Readiness: <strong>${g.readiness}%</strong> ${g.readiness < 50 ? "(Fatigued \u2014 Rotate!)" : ""}</div>
            </div>
            <button class="btn btn-sm ${canRotate ? "btn-primary" : ""}" ${canRotate ? "" : "disabled"} type="button">
              ${g.rotatedThisSeason ? "Freshly Rotated" : `Rotate (${ROTATION_COST} Ak\xE7e)`}
            </button>
          </div>
        `;
          const btn = row.querySelector("button");
          btn.addEventListener("click", () => {
            const res = this.sim.rotateGarrison(g.id);
            if (res.ok) {
              this.audio.playHorn();
            }
          });
          this.ledgerBody.appendChild(row);
        }
      } else if (this.activeTab === "granary") {
        const makeRationRow = (title, note, group, current) => {
          const row = document.createElement("div");
          row.className = "ledger-row";
          row.innerHTML = `
          <div class="row-top">
            <div>
              <span class="row-name">${title}</span>
              <div class="row-meta">${note}</div>
            </div>
            <div class="seg-group">
              <button class="seg-btn ${current === "lean" ? "active" : ""}" data-rat="lean" type="button">Lean</button>
              <button class="seg-btn ${current === "standard" ? "active" : ""}" data-rat="standard" type="button">Standard</button>
              <button class="seg-btn ${current === "full" ? "active" : ""}" data-rat="full" type="button">Full</button>
            </div>
          </div>
        `;
          row.querySelectorAll("[data-rat]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const level = btn.dataset.rat;
              if (this.sim.setRations(group, level)) {
                this.audio.playQuill();
              }
            });
          });
          return row;
        };
        this.ledgerBody.appendChild(
          makeRationRow(
            "Peasant Village Rations",
            "Peasants need Standard or Full rations to stay healthy and plant Spring crops.",
            "peasant",
            s.peasantRations
          )
        );
        this.ledgerBody.appendChild(
          makeRationRow(
            "Sipahi Cavalry Rations",
            "Disciplined sipahi accept Lean winter rations out of loyalty to the state.",
            "soldier",
            s.soldierRations
          )
        );
        const buyRow = document.createElement("div");
        buyRow.className = "ledger-row";
        const canBuy = s.treasury >= GRAIN_PURCHASE_COST;
        buyRow.innerHTML = `
        <div class="row-top">
          <div>
            <span class="row-name">Emergency Grain Caravan</span>
            <div class="row-meta">Import +${GRAIN_PURCHASE_AMOUNT} bushels from Anatolian merchants.</div>
          </div>
          <button class="btn btn-sm ${canBuy ? "btn-gold" : ""}" ${canBuy ? "" : "disabled"} type="button">
            Buy (${GRAIN_PURCHASE_COST} Ak\xE7e)
          </button>
        </div>
      `;
        buyRow.querySelector("button").addEventListener("click", () => {
          if (this.sim.buyEmergencyGrain().ok) {
            this.audio.playCoin();
          }
        });
        this.ledgerBody.appendChild(buyRow);
      }
    }
  };

  // src/main.ts
  var SAVE_KEY = "rumelia_ledger_save_v1";
  var BEST_SCORE_KEY = "rumelia_best_score_v1";
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const bestScore = await loadState(BEST_SCORE_KEY, 0);
    const sim = new RumeliaSimulation(Number.isFinite(bestScore) ? bestScore : 0);
    const audio = new AudioController();
    void audio.preload();
    const saved = await loadState(SAVE_KEY, null);
    const hasSavedRun = Boolean(saved && saved.schemaVersion === 1 && saved.state && saved.state.turn > 1);
    if (hasSavedRun && saved) {
      sim.hydrate({ ...saved.state, screen: "title" }, bestScore);
    }
    const mapScene = new MapScene();
    const ui = new LedgerUI(sim, audio, () => {
      void deleteState(SAVE_KEY);
    });
    ui.setHasSavedRun(hasSavedRun);
    mapScene.bindSimulation(sim, (kind, id) => {
      ui.focusEntityFromMap(kind, id);
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#2B1D16",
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
    sim.on("seasonAdvanced", () => {
      if (sim.state.screen === "playing") {
        void saveState(SAVE_KEY, { schemaVersion: 1, state: sim.state });
      } else {
        void deleteState(SAVE_KEY);
      }
      void saveState(BEST_SCORE_KEY, sim.state.bestScore);
    });
    registerAutoSave(
      () => ({
        [BEST_SCORE_KEY]: sim.state.bestScore,
        ...sim.state.screen === "playing" ? { [SAVE_KEY]: { schemaVersion: 1, state: sim.state } } : {}
      }),
      { intervalMs: 12e3 }
    );
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    const syncWindowGame = () => {
      const s = sim.state;
      window.game = {
        state: {
          screen: s.screen,
          score: s.score,
          lives: s.peasantMorale >= 15 && s.frontierSecurity >= 15 ? 1 : 0,
          year: s.year,
          season: sim.getSeason(),
          turn: s.turn,
          treasury: s.treasury,
          granary: s.granary,
          peasantMorale: s.peasantMorale,
          frontierSecurity: s.frontierSecurity,
          blizzardActive: s.blizzardActive,
          player: { x: 0.46, y: 0.45 }
        },
        sim(seconds) {
          const steps = Math.max(1, Math.round(seconds * 60));
          for (let i = 0; i < steps; i++) {
            mapScene.update(performance.now(), 16.667);
          }
        },
        pause() {
          game.scene.pause("MapScene");
        },
        resume() {
          game.scene.resume("MapScene");
        },
        advanceSeason() {
          sim.advanceSeason();
        },
        startGame() {
          sim.startNewGame();
        }
      };
    };
    sim.on("stateChanged", syncWindowGame);
    syncWindowGame();
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUl2dms0QS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL0F1ZGlvQ29udHJvbGxlci50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbS9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy9kYXRhL2VkdWNhdGlvbi50cyIsICIuLi9zcmMvdWkvTGVkZ2VyVUkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGRlbGV0ZVN0YXRlLCBsb2FkU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgQXVkaW9Db250cm9sbGVyIH0gZnJvbSAnLi9hdWRpby9BdWRpb0NvbnRyb2xsZXInO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBSdW1lbGlhU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgU2F2ZVBheWxvYWQgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IExlZGdlclVJIH0gZnJvbSAnLi91aS9MZWRnZXJVSSc7XG5cbmNvbnN0IFNBVkVfS0VZID0gJ3J1bWVsaWFfbGVkZ2VyX3NhdmVfdjEnO1xuY29uc3QgQkVTVF9TQ09SRV9LRVkgPSAncnVtZWxpYV9iZXN0X3Njb3JlX3YxJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3Igb2ZmbGluZSBTcGVjdHJhbCBmb250cyBzbyBjYW52YXMgbGFiZWxzIHJlbmRlciBjbGVhbmx5XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFByb2NlZWQgY2xlYW5seSBpZiBGb250RmFjZVNldCBpcyB1bmF2YWlsYWJsZVxuICB9XG5cbiAgY29uc3QgYmVzdFNjb3JlID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oQkVTVF9TQ09SRV9LRVksIDApO1xuICBjb25zdCBzaW0gPSBuZXcgUnVtZWxpYVNpbXVsYXRpb24oTnVtYmVyLmlzRmluaXRlKGJlc3RTY29yZSkgPyBiZXN0U2NvcmUgOiAwKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW9Db250cm9sbGVyKCk7XG4gIHZvaWQgYXVkaW8ucHJlbG9hZCgpO1xuXG4gIC8vIENoZWNrIGZvciBleGlzdGluZyBzYXZlZCBydW5cbiAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZVBheWxvYWQgfCBudWxsPihTQVZFX0tFWSwgbnVsbCk7XG4gIGNvbnN0IGhhc1NhdmVkUnVuID0gQm9vbGVhbihzYXZlZCAmJiBzYXZlZC5zY2hlbWFWZXJzaW9uID09PSAxICYmIHNhdmVkLnN0YXRlICYmIHNhdmVkLnN0YXRlLnR1cm4gPiAxKTtcbiAgaWYgKGhhc1NhdmVkUnVuICYmIHNhdmVkKSB7XG4gICAgc2ltLmh5ZHJhdGUoeyAuLi5zYXZlZC5zdGF0ZSwgc2NyZWVuOiAndGl0bGUnIH0sIGJlc3RTY29yZSk7XG4gIH1cblxuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuICBjb25zdCB1aSA9IG5ldyBMZWRnZXJVSShzaW0sIGF1ZGlvLCAoKSA9PiB7XG4gICAgdm9pZCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG4gIH0pO1xuICB1aS5zZXRIYXNTYXZlZFJ1bihoYXNTYXZlZFJ1bik7XG5cbiAgbWFwU2NlbmUuYmluZFNpbXVsYXRpb24oc2ltLCAoa2luZCwgaWQpID0+IHtcbiAgICB1aS5mb2N1c0VudGl0eUZyb21NYXAoa2luZCwgaWQpO1xuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyQjFEMTYnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIFNhdmUgb24gc2Vhc29uIGFkdmFuY2UgJiBwZXJpb2RpYy90YWItY2xvc2UgYXV0by1zYXZlXG4gIHNpbS5vbignc2Vhc29uQWR2YW5jZWQnLCAoKSA9PiB7XG4gICAgaWYgKHNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdm9pZCBzYXZlU3RhdGUoU0FWRV9LRVksIHsgc2NoZW1hVmVyc2lvbjogMSwgc3RhdGU6IHNpbS5zdGF0ZSB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdm9pZCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG4gICAgfVxuICAgIHZvaWQgc2F2ZVN0YXRlKEJFU1RfU0NPUkVfS0VZLCBzaW0uc3RhdGUuYmVzdFNjb3JlKTtcbiAgfSk7XG5cbiAgcmVnaXN0ZXJBdXRvU2F2ZShcbiAgICAoKSA9PiAoe1xuICAgICAgW0JFU1RfU0NPUkVfS0VZXTogc2ltLnN0YXRlLmJlc3RTY29yZSxcbiAgICAgIC4uLihzaW0uc3RhdGUuc2NyZWVuID09PSAncGxheWluZydcbiAgICAgICAgPyB7IFtTQVZFX0tFWV06IHsgc2NoZW1hVmVyc2lvbjogMSwgc3RhdGU6IHNpbS5zdGF0ZSB9IH1cbiAgICAgICAgOiB7fSksXG4gICAgfSksXG4gICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9LFxuICApO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyBhbmQgaW5zcGVjdGlvblxuICBjb25zdCBzeW5jV2luZG93R2FtZSA9ICgpID0+IHtcbiAgICBjb25zdCBzID0gc2ltLnN0YXRlO1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiBzLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHMuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBzLnBlYXNhbnRNb3JhbGUgPj0gMTUgJiYgcy5mcm9udGllclNlY3VyaXR5ID49IDE1ID8gMSA6IDAsXG4gICAgICAgIHllYXI6IHMueWVhcixcbiAgICAgICAgc2Vhc29uOiBzaW0uZ2V0U2Vhc29uKCksXG4gICAgICAgIHR1cm46IHMudHVybixcbiAgICAgICAgdHJlYXN1cnk6IHMudHJlYXN1cnksXG4gICAgICAgIGdyYW5hcnk6IHMuZ3JhbmFyeSxcbiAgICAgICAgcGVhc2FudE1vcmFsZTogcy5wZWFzYW50TW9yYWxlLFxuICAgICAgICBmcm9udGllclNlY3VyaXR5OiBzLmZyb250aWVyU2VjdXJpdHksXG4gICAgICAgIGJsaXp6YXJkQWN0aXZlOiBzLmJsaXp6YXJkQWN0aXZlLFxuICAgICAgICBwbGF5ZXI6IHsgeDogMC40NiwgeTogMC40NSB9LFxuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgLy8gU3RlcCBQaGFzZXIgc2NlbmUgYW5pbWF0aW9ucyBkZXRlcm1pbmlzdGljYWxseVxuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIG1hcFNjZW5lLnVwZGF0ZShwZXJmb3JtYW5jZS5ub3coKSwgMTYuNjY3KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHBhdXNlKCkge1xuICAgICAgICBnYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZSgpIHtcbiAgICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ01hcFNjZW5lJyk7XG4gICAgICB9LFxuICAgICAgYWR2YW5jZVNlYXNvbigpIHtcbiAgICAgICAgc2ltLmFkdmFuY2VTZWFzb24oKTtcbiAgICAgIH0sXG4gICAgICBzdGFydEdhbWUoKSB7XG4gICAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIH0sXG4gICAgfTtcbiAgfTtcblxuICBzaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIHN5bmNXaW5kb3dHYW1lKTtcbiAgc3luY1dpbmRvd0dhbWUoKTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgQXVkaW9Db250cm9sbGVyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdsZWRnZXJzX29mX3J1bWVsaWFfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL3J1bWVsaWFfYmdtLm1wMycsXG4gICAgICBxdWlsbDogJ2Fzc2V0cy9hdWRpby9zZnhfcXVpbGwud2F2JyxcbiAgICAgIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW4ud2F2JyxcbiAgICAgIHJlcGFpcjogJ2Fzc2V0cy9hdWRpby9zZnhfcmVwYWlyLndhdicsXG4gICAgICBob3JuOiAnYXNzZXRzL2F1ZGlvL3NmeF9ob3JuLndhdicsXG4gICAgICBibGl6emFyZDogJ2Fzc2V0cy9hdWRpby9zZnhfYmxpenphcmQud2F2JyxcbiAgICAgIHNlYXNvbjogJ2Fzc2V0cy9hdWRpby9zZnhfc2Vhc29uLndhdicsXG4gICAgICBhbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnQud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlRdWlsbCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncXVpbGwnLCB7IHZvbHVtZTogMC41NSwgaml0dGVyOiAwLjA4IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlDb2luKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjb2luJywgeyB2b2x1bWU6IDAuNTUsIGppdHRlcjogMC4wNiB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5UmVwYWlyKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdyZXBhaXInLCB7IHZvbHVtZTogMC43Miwgaml0dGVyOiAwLjA1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlIb3JuKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdob3JuJywgeyB2b2x1bWU6IDAuNjIsIGppdHRlcjogMC4wMyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5QmxpenphcmQoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2JsaXp6YXJkJywgeyB2b2x1bWU6IDAuNzUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNlYXNvbigpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Vhc29uJywgeyB2b2x1bWU6IDAuNjUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUFsZXJ0KCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdhbGVydCcsIHsgdm9sdW1lOiAwLjUyIH0pO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBSdW1lbGlhU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IEZyb250aWVyR2Fycmlzb24sIEltcGVyaWFsUm9hZCwgVGltYXJWaWxsYWdlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBNQVBfVyA9IDIwNDg7XG5jb25zdCBNQVBfSCA9IDEwMjQ7XG5cbmludGVyZmFjZSBXZWF0aGVyUGFydGljbGUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgc2l6ZTogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFJ1bWVsaWFTaW11bGF0aW9uO1xuICBwcml2YXRlIG9uU2VsZWN0RW50aXR5PzogKGtpbmQ6ICd2aWxsYWdlJyB8ICdyb2FkJyB8ICdnYXJyaXNvbicsIGlkOiBzdHJpbmcpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBtYXBJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb2FkR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2VhdGhlckdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdpbnRlclRpbnRSZWN0ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcblxuICBwcml2YXRlIHZpbGxhZ2VOb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCB7IGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjsgYmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0OyByaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjIH0+KCk7XG4gIHByaXZhdGUgYnJpZGdlTm9kZXMgPSBuZXcgTWFwPHN0cmluZywgeyBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7IHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTsgc3RhdHVzOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dCB9PigpO1xuICBwcml2YXRlIGdhcnJpc29uTm9kZXMgPSBuZXcgTWFwPHN0cmluZywgeyBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7IGJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDsgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYyB9PigpO1xuXG4gIHByaXZhdGUgcGF0cm9sUmlkZXJzOiBBcnJheTx7XG4gICAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gICAgZnJvbVg6IG51bWJlcjtcbiAgICBmcm9tWTogbnVtYmVyO1xuICAgIHRvWDogbnVtYmVyO1xuICAgIHRvWTogbnVtYmVyO1xuICAgIHQ6IG51bWJlcjtcbiAgICBzcGVlZDogbnVtYmVyO1xuICAgIGRpcjogbnVtYmVyO1xuICB9PiA9IFtdO1xuXG4gIHByaXZhdGUgd2VhdGhlclBhcnRpY2xlczogV2VhdGhlclBhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSBpc0RyYWdnaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WCA9IDA7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WSA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSBjYW1TdGFydFkgPSAwO1xuXG4gIHByaXZhdGUgYm91bmRPblN0YXRlQ2hhbmdlZD86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgYm91bmRPbkFjdGlvbj86IChldnQ6IHsgdHlwZTogc3RyaW5nOyBnYXJyaXNvbklkPzogc3RyaW5nOyByb2FkSWQ/OiBzdHJpbmcgfSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZE9uUmVzaXplPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRTaW11bGF0aW9uKFxuICAgIHNpbTogUnVtZWxpYVNpbXVsYXRpb24sXG4gICAgb25TZWxlY3RFbnRpdHk6IChraW5kOiAndmlsbGFnZScgfCAncm9hZCcgfCAnZ2Fycmlzb24nLCBpZDogc3RyaW5nKSA9PiB2b2lkLFxuICApOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uU2VsZWN0RW50aXR5ID0gb25TZWxlY3RFbnRpdHk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3J1bWVsaWFfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9ydW1lbGlhX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RpbWFyX3ZpbGxhZ2UnLCAnYXNzZXRzL3Nwcml0ZXMvdGltYXJfdmlsbGFnZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dhcnJpc29uX2ZvcnQnLCAnYXNzZXRzL3Nwcml0ZXMvZ2Fycmlzb25fZm9ydC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NpcGFoaV9yaWRlcicsICdhc3NldHMvc3ByaXRlcy9zaXBhaGlfcmlkZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdicmlkZ2Vfc3RhdGVzJywgJ2Fzc2V0cy9zcHJpdGVzL2JyaWRnZV9zdGF0ZXNfNHgxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMudmlsbGFnZU5vZGVzLmNsZWFyKCk7XG4gICAgdGhpcy5icmlkZ2VOb2Rlcy5jbGVhcigpO1xuICAgIHRoaXMuZ2Fycmlzb25Ob2Rlcy5jbGVhcigpO1xuICAgIHRoaXMucGF0cm9sUmlkZXJzID0gW107XG4gICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgdGhpcy5kcmFnU3RhcnRYID0gMDtcbiAgICB0aGlzLmRyYWdTdGFydFkgPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRYID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0WSA9IDA7XG5cbiAgICAvLyAxLiBCYXNlIE90dG9tYW4gbWluaWF0dXJlIG1hcFxuICAgIHRoaXMubWFwSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZShNQVBfVyAvIDIsIE1BUF9IIC8gMiwgJ3J1bWVsaWFfbWFwJykuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBIYW5kLWlua2VkIGltcGVyaWFsIHJvYWQgbGluZXMgbGF5ZXJcbiAgICB0aGlzLnJvYWRHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG5cbiAgICAvLyAzLiBCdWlsZCBpbnRlcmFjdGl2ZSBtYXAgbm9kZXMgZnJvbSBzaW11bGF0aW9uIHN0YXRlXG4gICAgdGhpcy5idWlsZFZpbGxhZ2VOb2RlcygpO1xuICAgIHRoaXMuYnVpbGRCcmlkZ2VOb2RlcygpO1xuICAgIHRoaXMuYnVpbGRHYXJyaXNvbk5vZGVzKCk7XG4gICAgdGhpcy5idWlsZFBhdHJvbFJpZGVycygpO1xuXG4gICAgLy8gNC4gU2Vhc29uYWwgd2VhdGhlciAmIHdpbnRlciBvdmVybGF5IChzY3JlZW4tc3BhY2UgdmlhIHNjcm9sbEZhY3RvciAwKVxuICAgIHRoaXMud2ludGVyVGludFJlY3QgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCB0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCwgMHgyYTRmNmQsIDApXG4gICAgICAuc2V0T3JpZ2luKDAsIDApXG4gICAgICAuc2V0U2Nyb2xsRmFjdG9yKDApXG4gICAgICAuc2V0RGVwdGgoNDApO1xuXG4gICAgdGhpcy53ZWF0aGVyR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldFNjcm9sbEZhY3RvcigwKS5zZXREZXB0aCg0Mik7XG4gICAgdGhpcy5pbml0V2VhdGhlclBhcnRpY2xlcygpO1xuXG4gICAgLy8gNS4gQ2FtZXJhIGJvdW5kcyAmIHRvdWNoL21vdXNlIGRyYWcgcGFubmluZ1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCBNQVBfVywgTUFQX0gpO1xuICAgIHRoaXMuc2V0dXBDYW1lcmFQYW4oKTtcblxuICAgIC8vIDYuIEluaXRpYWwgcmVzcG9uc2l2ZSBsYXlvdXQgKyByZXNpemUgc3Vic2NyaXB0aW9uXG4gICAgdGhpcy51cGRhdGVMYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMuYm91bmRPblJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy51cGRhdGVMYXlvdXQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kT25SZXNpemUpO1xuXG4gICAgLy8gNy4gU3Vic2NyaWJlIHRvIHNpbXVsYXRpb24gc3RhdGUgJiBhY3Rpb25zXG4gICAgdGhpcy5ib3VuZE9uU3RhdGVDaGFuZ2VkID0gKCkgPT4gdGhpcy5zeW5jTWFwVmlzdWFscygpO1xuICAgIHRoaXMuYm91bmRPbkFjdGlvbiA9IChldnQpID0+IHRoaXMuaGFuZGxlU2ltQWN0aW9uKGV2dCk7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuYm91bmRPblN0YXRlQ2hhbmdlZCk7XG4gICAgdGhpcy5zaW0ub24oJ2FjdGlvbicsIHRoaXMuYm91bmRPbkFjdGlvbik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmJvdW5kT25SZXNpemUpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmJvdW5kT25SZXNpemUpO1xuICAgICAgaWYgKHRoaXMuYm91bmRPblN0YXRlQ2hhbmdlZCkgdGhpcy5zaW0ub2ZmKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmJvdW5kT25TdGF0ZUNoYW5nZWQpO1xuICAgICAgaWYgKHRoaXMuYm91bmRPbkFjdGlvbikgdGhpcy5zaW0ub2ZmKCdhY3Rpb24nLCB0aGlzLmJvdW5kT25BY3Rpb24pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zeW5jTWFwVmlzdWFscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRFbnRpdHlDb29yZHMoaWQ6IHN0cmluZyk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgdiA9IHRoaXMuc2ltLnN0YXRlLnZpbGxhZ2VzLmZpbmQoKGl0ZW0pID0+IGl0ZW0uaWQgPT09IGlkKTtcbiAgICBpZiAodikgcmV0dXJuIHsgeDogdi51ICogTUFQX1csIHk6IHYudiAqIE1BUF9IIH07XG4gICAgY29uc3QgZyA9IHRoaXMuc2ltLnN0YXRlLmdhcnJpc29ucy5maW5kKChpdGVtKSA9PiBpdGVtLmlkID09PSBpZCk7XG4gICAgaWYgKGcpIHJldHVybiB7IHg6IGcudSAqIE1BUF9XLCB5OiBnLnYgKiBNQVBfSCB9O1xuICAgIHJldHVybiB7IHg6IE1BUF9XICogMC41LCB5OiBNQVBfSCAqIDAuNSB9O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFZpbGxhZ2VOb2RlcygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHYgb2YgdGhpcy5zaW0uc3RhdGUudmlsbGFnZXMpIHtcbiAgICAgIGNvbnN0IHggPSB2LnUgKiBNQVBfVztcbiAgICAgIGNvbnN0IHkgPSB2LnYgKiBNQVBfSDtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih4LCB5KS5zZXREZXB0aCgxNSk7XG5cbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoMCwgOCwgNTYsIDB4Yzk5NzJjLCAwLjE4KS5zZXRTdHJva2VTdHlsZSgzLCAweDhiMWUyNCwgMC44NSk7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAndGltYXJfdmlsbGFnZScpLnNldFNjYWxlKDAuNDYpLnNldE9yaWdpbigwLjUsIDAuNTUpO1xuXG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCA1NiwgMTUyLCAyNiwgMHhmNWVmZTAsIDAuOTQpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweDhiMWUyNCwgMSk7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDU2LCB2Lm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzJCMUQxNicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb25zdCBiYWRnZSA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIC01NCwgJ0JhbGFuY2VkJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjRjVFRkUwJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjOEIxRTI0JyxcbiAgICAgICAgICBwYWRkaW5nOiB7IGxlZnQ6IDcsIHJpZ2h0OiA3LCB0b3A6IDIsIGJvdHRvbTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbcmluZywgc3ByaXRlLCBsYWJlbEJnLCBsYWJlbCwgYmFkZ2VdKTtcbiAgICAgIHNwcml0ZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNvbnN0IG9uVGFwID0gKCkgPT4ge1xuICAgICAgICB0aGlzLnB1bHNlQ29udGFpbmVyKGNvbnRhaW5lcik7XG4gICAgICAgIHRoaXMub25TZWxlY3RFbnRpdHk/LigndmlsbGFnZScsIHYuaWQpO1xuICAgICAgfTtcbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcnVwJywgb25UYXApO1xuXG4gICAgICB0aGlzLnZpbGxhZ2VOb2Rlcy5zZXQodi5pZCwgeyBjb250YWluZXIsIGJhZGdlLCByaW5nIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRCcmlkZ2VOb2RlcygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHJvYWQgb2YgdGhpcy5zaW0uc3RhdGUucm9hZHMpIHtcbiAgICAgIGNvbnN0IHggPSByb2FkLmJyaWRnZVUgKiBNQVBfVztcbiAgICAgIGNvbnN0IHkgPSByb2FkLmJyaWRnZVYgKiBNQVBfSDtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih4LCB5KS5zZXREZXB0aCgxMik7XG5cbiAgICAgIC8vIEJyaWRnZSBhcnQgc2l0cyBpbiBsb3dlciBoYWxmIG9mIDUxMng1MTIgY2VsbCwgc28gb3JpZ2luICgwLjUsIDAuODApIGNlbnRlcnMgdGhlIGJyaWRnZSBjbGVhbmx5XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUoMCwgMCwgJ2JyaWRnZV9zdGF0ZXMnLCAwKS5zZXRTY2FsZSgwLjI2KS5zZXRPcmlnaW4oMC41LCAwLjgpO1xuICAgICAgY29uc3Qgc3RhdHVzID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMjYsICdJbnRhY3QnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMyRDUyMjQnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNGNUVGRTAnLFxuICAgICAgICAgIHBhZGRpbmc6IHsgbGVmdDogNiwgcmlnaHQ6IDYsIHRvcDogMiwgYm90dG9tOiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtzcHJpdGUsIHN0YXR1c10pO1xuICAgICAgc3ByaXRlLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgY29uc3Qgb25UYXAgPSAoKSA9PiB7XG4gICAgICAgIHRoaXMucHVsc2VDb250YWluZXIoY29udGFpbmVyKTtcbiAgICAgICAgdGhpcy5vblNlbGVjdEVudGl0eT8uKCdyb2FkJywgcm9hZC5pZCk7XG4gICAgICB9O1xuICAgICAgc3ByaXRlLm9uKCdwb2ludGVydXAnLCBvblRhcCk7XG5cbiAgICAgIHRoaXMuYnJpZGdlTm9kZXMuc2V0KHJvYWQuaWQsIHsgY29udGFpbmVyLCBzcHJpdGUsIHN0YXR1cyB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkR2Fycmlzb25Ob2RlcygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGcgb2YgdGhpcy5zaW0uc3RhdGUuZ2Fycmlzb25zKSB7XG4gICAgICBjb25zdCB4ID0gZy51ICogTUFQX1c7XG4gICAgICBjb25zdCB5ID0gZy52ICogTUFQX0g7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoeCwgeSkuc2V0RGVwdGgoMTYpO1xuXG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDEyLCA1MCwgMHg4YjFlMjQsIDAuMTYpLnNldFN0cm9rZVN0eWxlKDMsIDB4Yzk5NzJjLCAwLjkpO1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2dhcnJpc29uX2ZvcnQnKS5zZXRTY2FsZSgwLjQyKS5zZXRPcmlnaW4oMC41LCAwLjU4KTtcblxuICAgICAgY29uc3QgbGFiZWxCZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoMCwgNTIsIDE1OCwgMjUsIDB4NjMxMjE3LCAwLjk0KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHhjOTk3MmMsIDEpO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCA1MiwgZy5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNGNUVGRTAnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAtNTYsICdSZWFkeSA4MCUnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMyQjFEMTYnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNFN0M3NzAnLFxuICAgICAgICAgIHBhZGRpbmc6IHsgbGVmdDogNywgcmlnaHQ6IDcsIHRvcDogMiwgYm90dG9tOiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtyaW5nLCBzcHJpdGUsIGxhYmVsQmcsIGxhYmVsLCBiYWRnZV0pO1xuICAgICAgc3ByaXRlLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgY29uc3Qgb25UYXAgPSAoKSA9PiB7XG4gICAgICAgIHRoaXMucHVsc2VDb250YWluZXIoY29udGFpbmVyKTtcbiAgICAgICAgdGhpcy5vblNlbGVjdEVudGl0eT8uKCdnYXJyaXNvbicsIGcuaWQpO1xuICAgICAgfTtcbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcnVwJywgb25UYXApO1xuXG4gICAgICB0aGlzLmdhcnJpc29uTm9kZXMuc2V0KGcuaWQsIHsgY29udGFpbmVyLCBiYWRnZSwgcmluZyB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkUGF0cm9sUmlkZXJzKCk6IHZvaWQge1xuICAgIGNvbnN0IHJvdXRlczogQXJyYXk8W3N0cmluZywgc3RyaW5nXT4gPSBbXG4gICAgICBbJ2VkaXJuZScsICdiYWxrYW5fcGFzcyddLFxuICAgICAgWydidXJzYScsICdnZWxpYm9sdSddLFxuICAgICAgWydmaWxpYmUnLCAnc2VyZXonXSxcbiAgICBdO1xuICAgIHJvdXRlcy5mb3JFYWNoKChbZnJvbUlkLCB0b0lkXSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBhID0gdGhpcy5nZXRFbnRpdHlDb29yZHMoZnJvbUlkKTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmdldEVudGl0eUNvb3Jkcyh0b0lkKTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShhLngsIGEueSwgJ3NpcGFoaV9yaWRlcicpXG4gICAgICAgIC5zZXRTY2FsZSgwLjI0KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC43MilcbiAgICAgICAgLnNldERlcHRoKDE4KTtcbiAgICAgIHRoaXMucGF0cm9sUmlkZXJzLnB1c2goe1xuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGZyb21YOiBhLngsXG4gICAgICAgIGZyb21ZOiBhLnksXG4gICAgICAgIHRvWDogYi54LFxuICAgICAgICB0b1k6IGIueSxcbiAgICAgICAgdDogKGlkeCAqIDAuMzMpICUgMSxcbiAgICAgICAgc3BlZWQ6IDAuMDY1ICsgaWR4ICogMC4wMTIsXG4gICAgICAgIGRpcjogMSxcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBwdWxzZUNvbnRhaW5lcihjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIpOiB2b2lkIHtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogY29udGFpbmVyLFxuICAgICAgc2NhbGVYOiAxLjEyLFxuICAgICAgc2NhbGVZOiAxLjEyLFxuICAgICAgZHVyYXRpb246IDExMCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlU2ltQWN0aW9uKGV2dDogeyB0eXBlOiBzdHJpbmc7IGdhcnJpc29uSWQ/OiBzdHJpbmc7IHJvYWRJZD86IHN0cmluZyB9KTogdm9pZCB7XG4gICAgaWYgKGV2dC50eXBlID09PSAncmVwYWlyJyAmJiBldnQucm9hZElkKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5icmlkZ2VOb2Rlcy5nZXQoZXZ0LnJvYWRJZCk7XG4gICAgICBpZiAobm9kZSkge1xuICAgICAgICB0aGlzLnB1bHNlQ29udGFpbmVyKG5vZGUuY29udGFpbmVyKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGV2dC50eXBlID09PSAncm90YXRlJyAmJiBldnQuZ2Fycmlzb25JZCkge1xuICAgICAgY29uc3Qgbm9kZSA9IHRoaXMuZ2Fycmlzb25Ob2Rlcy5nZXQoZXZ0LmdhcnJpc29uSWQpO1xuICAgICAgaWYgKG5vZGUpIHtcbiAgICAgICAgdGhpcy5wdWxzZUNvbnRhaW5lcihub2RlLmNvbnRhaW5lcik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN5bmNNYXBWaXN1YWxzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5yb2FkR3JhcGhpY3MpIHJldHVybjtcblxuICAgIC8vIDEuIFJlZHJhdyBpbXBlcmlhbCByb2FkIGxpbmVzXG4gICAgdGhpcy5yb2FkR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IHJvYWQgb2YgdGhpcy5zaW0uc3RhdGUucm9hZHMpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLmdldEVudGl0eUNvb3Jkcyhyb2FkLmZyb21JZCk7XG4gICAgICBjb25zdCBiID0gdGhpcy5nZXRFbnRpdHlDb29yZHMocm9hZC50b0lkKTtcbiAgICAgIGNvbnN0IG1pZFggPSByb2FkLmJyaWRnZVUgKiBNQVBfVztcbiAgICAgIGNvbnN0IG1pZFkgPSByb2FkLmJyaWRnZVYgKiBNQVBfSDtcblxuICAgICAgY29uc3QgY29sb3IgPVxuICAgICAgICByb2FkLmNvbmRpdGlvbiA9PT0gJ2ludGFjdCcgPyAweDhiMWUyNCA6IHJvYWQuY29uZGl0aW9uID09PSAnd29ybicgPyAweGM5OTcyYyA6IDB4NWM0NjM2O1xuICAgICAgY29uc3QgYWxwaGEgPSByb2FkLmNvbmRpdGlvbiA9PT0gJ3dhc2hlZF9vdXQnID8gMC41NSA6IDAuODg7XG5cbiAgICAgIC8vIFN1YnRsZSBpdm9yeSBiYWNraW5nIHN0cm9rZSBmb3IgY29udHJhc3Qgb24gcGFyY2htZW50XG4gICAgICB0aGlzLnJvYWRHcmFwaGljcy5saW5lU3R5bGUoOCwgMHhmNWVmZTAsIDAuNzIpO1xuICAgICAgdGhpcy5yb2FkR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLnJvYWRHcmFwaGljcy5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgdGhpcy5yb2FkR3JhcGhpY3MubGluZVRvKG1pZFgsIG1pZFkpO1xuICAgICAgdGhpcy5yb2FkR3JhcGhpY3MubGluZVRvKGIueCwgYi55KTtcbiAgICAgIHRoaXMucm9hZEdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gUHJpbWFyeSByb2FkIGluayBsaW5lIChkYXNoZWQgaWYgd2FzaGVkIG91dClcbiAgICAgIHRoaXMucm9hZEdyYXBoaWNzLmxpbmVTdHlsZSg0LjUsIGNvbG9yLCBhbHBoYSk7XG4gICAgICBpZiAocm9hZC5jb25kaXRpb24gPT09ICd3YXNoZWRfb3V0Jykge1xuICAgICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKGEueCwgYS55LCBtaWRYLCBtaWRZLCAxNCwgMTIpO1xuICAgICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKG1pZFgsIG1pZFksIGIueCwgYi55LCAxNCwgMTIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5yb2FkR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMucm9hZEdyYXBoaWNzLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICAgIHRoaXMucm9hZEdyYXBoaWNzLmxpbmVUbyhtaWRYLCBtaWRZKTtcbiAgICAgICAgdGhpcy5yb2FkR3JhcGhpY3MubGluZVRvKGIueCwgYi55KTtcbiAgICAgICAgdGhpcy5yb2FkR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuXG4gICAgICAvLyBTeW5jIGJyaWRnZSBzcHJpdGUgZnJhbWUgKDA9aW50YWN0LCAxPXdvcm4sIDI9d2FzaGVkX291dClcbiAgICAgIGNvbnN0IGJOb2RlID0gdGhpcy5icmlkZ2VOb2Rlcy5nZXQocm9hZC5pZCk7XG4gICAgICBpZiAoYk5vZGUpIHtcbiAgICAgICAgY29uc3QgZnJhbWUgPSByb2FkLmNvbmRpdGlvbiA9PT0gJ2ludGFjdCcgPyAwIDogcm9hZC5jb25kaXRpb24gPT09ICd3b3JuJyA/IDEgOiAyO1xuICAgICAgICBiTm9kZS5zcHJpdGUuc2V0RnJhbWUoZnJhbWUpO1xuICAgICAgICBpZiAocm9hZC5jb25kaXRpb24gPT09ICdpbnRhY3QnKSB7XG4gICAgICAgICAgYk5vZGUuc3RhdHVzLnNldFRleHQoJ0ludGFjdCcpLnNldENvbG9yKCcjMkQ1MjI0Jykuc2V0QmFja2dyb3VuZENvbG9yKCcjRTRGMEREJyk7XG4gICAgICAgIH0gZWxzZSBpZiAocm9hZC5jb25kaXRpb24gPT09ICd3b3JuJykge1xuICAgICAgICAgIGJOb2RlLnN0YXR1cy5zZXRUZXh0KCdXb3JuJykuc2V0Q29sb3IoJyM3QzUyMEQnKS5zZXRCYWNrZ3JvdW5kQ29sb3IoJyNGNkU4QzcnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBiTm9kZS5zdGF0dXMuc2V0VGV4dCgnV2FzaGVkIE91dCEnKS5zZXRDb2xvcignI0Y1RUZFMCcpLnNldEJhY2tncm91bmRDb2xvcignIzhCMUUyNCcpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gU3luYyB2aWxsYWdlIGJhZGdlc1xuICAgIGZvciAoY29uc3QgdiBvZiB0aGlzLnNpbS5zdGF0ZS52aWxsYWdlcykge1xuICAgICAgY29uc3Qgbm9kZSA9IHRoaXMudmlsbGFnZU5vZGVzLmdldCh2LmlkKTtcbiAgICAgIGlmICghbm9kZSkgY29udGludWU7XG4gICAgICBjb25zdCB0YXhUZXh0ID0gdi50YXhMZXZlbCA9PT0gJ2xvdycgPyAnTG93IFRheCcgOiB2LnRheExldmVsID09PSAnYmFsYW5jZWQnID8gJ0JhbGFuY2VkJyA6ICdIaWdoIFRheCc7XG4gICAgICBjb25zdCBiZyA9IHYudGF4TGV2ZWwgPT09ICdsb3cnID8gJyM0QTZCNDEnIDogdi50YXhMZXZlbCA9PT0gJ2JhbGFuY2VkJyA/ICcjOEIxRTI0JyA6ICcjQjUzRDFFJztcbiAgICAgIG5vZGUuYmFkZ2Uuc2V0VGV4dChgJHt0YXhUZXh0fSBcdTAwQjcgJHt2Lm1vcmFsZX0lYCkuc2V0QmFja2dyb3VuZENvbG9yKGJnKTtcbiAgICAgIG5vZGUucmluZy5zZXRTdHJva2VTdHlsZSgzLCB2Lm1vcmFsZSA8IDQwID8gMHhjMDI5MjkgOiAweDhiMWUyNCwgMC45KTtcbiAgICB9XG5cbiAgICAvLyAzLiBTeW5jIGdhcnJpc29uIHJlYWRpbmVzcyBiYWRnZXNcbiAgICBmb3IgKGNvbnN0IGcgb2YgdGhpcy5zaW0uc3RhdGUuZ2Fycmlzb25zKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5nYXJyaXNvbk5vZGVzLmdldChnLmlkKTtcbiAgICAgIGlmICghbm9kZSkgY29udGludWU7XG4gICAgICBjb25zdCB3YXJuID0gZy5yZWFkaW5lc3MgPCA1MDtcbiAgICAgIG5vZGUuYmFkZ2VcbiAgICAgICAgLnNldFRleHQoYFJlYWR5ICR7Zy5yZWFkaW5lc3N9JWApXG4gICAgICAgIC5zZXRCYWNrZ3JvdW5kQ29sb3Iod2FybiA/ICcjQTYxQzFDJyA6ICcjRTdDNzcwJylcbiAgICAgICAgLnNldENvbG9yKHdhcm4gPyAnI0Y1RUZFMCcgOiAnIzJCMUQxNicpO1xuICAgICAgbm9kZS5yaW5nLnNldFN0cm9rZVN0eWxlKDMsIHdhcm4gPyAweGQ5MzgzOCA6IDB4Yzk5NzJjLCAwLjk1KTtcbiAgICB9XG5cbiAgICAvLyA0LiBXaW50ZXIgdGludCBvdmVybGF5XG4gICAgY29uc3QgaXNXaW50ZXIgPSB0aGlzLnNpbS5zdGF0ZS5ibGl6emFyZEFjdGl2ZTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy53aW50ZXJUaW50UmVjdCxcbiAgICAgIGZpbGxBbHBoYTogaXNXaW50ZXIgPyAwLjIyIDogMCxcbiAgICAgIGR1cmF0aW9uOiA0NTAsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdEYXNoZWRMaW5lKHgxOiBudW1iZXIsIHkxOiBudW1iZXIsIHgyOiBudW1iZXIsIHkyOiBudW1iZXIsIGRhc2g6IG51bWJlciwgZ2FwOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkeCA9IHgyIC0geDE7XG4gICAgY29uc3QgZHkgPSB5MiAtIHkxO1xuICAgIGNvbnN0IGxlbiA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBpZiAobGVuIDwgMSkgcmV0dXJuO1xuICAgIGNvbnN0IHV4ID0gZHggLyBsZW47XG4gICAgY29uc3QgdXkgPSBkeSAvIGxlbjtcbiAgICBsZXQgZGlzdCA9IDA7XG4gICAgd2hpbGUgKGRpc3QgPCBsZW4pIHtcbiAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGxlbiwgZGlzdCArIGRhc2gpO1xuICAgICAgdGhpcy5yb2FkR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLnJvYWRHcmFwaGljcy5tb3ZlVG8oeDEgKyB1eCAqIGRpc3QsIHkxICsgdXkgKiBkaXN0KTtcbiAgICAgIHRoaXMucm9hZEdyYXBoaWNzLmxpbmVUbyh4MSArIHV4ICogZW5kLCB5MSArIHV5ICogZW5kKTtcbiAgICAgIHRoaXMucm9hZEdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcbiAgICAgIGRpc3QgKz0gZGFzaCArIGdhcDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldHVwQ2FtZXJhUGFuKCk6IHZvaWQge1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5kcmFnU3RhcnRYID0gcG9pbnRlci54O1xuICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcG9pbnRlci55O1xuICAgICAgdGhpcy5jYW1TdGFydFggPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYO1xuICAgICAgdGhpcy5jYW1TdGFydFkgPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8ICFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3Qgem9vbSA9IHRoaXMuY2FtZXJhcy5tYWluLnpvb207XG4gICAgICBjb25zdCBkeCA9ICh0aGlzLmRyYWdTdGFydFggLSBwb2ludGVyLngpIC8gem9vbTtcbiAgICAgIGNvbnN0IGR5ID0gKHRoaXMuZHJhZ1N0YXJ0WSAtIHBvaW50ZXIueSkgLyB6b29tO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWCA9IHRoaXMuY2FtU3RhcnRYICsgZHg7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZID0gdGhpcy5jYW1TdGFydFkgKyBkeTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVMYXlvdXQod2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuXG4gICAgLy8gQ292ZXIgdmlld3BvcnQgbmljZWx5IHdoaWxlIGtlZXBpbmcgdGhlIGZ1bGwgUnVtZWxpYS1CaXRoeW5pYSBjb3JyaWRvciByZWFkYWJsZVxuICAgIGNvbnN0IHNjYWxlWCA9IHdpZHRoIC8gTUFQX1c7XG4gICAgY29uc3Qgc2NhbGVZID0gaGVpZ2h0IC8gTUFQX0g7XG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IGhlaWdodCA+IHdpZHRoO1xuICAgIGNvbnN0IHpvb20gPSBpc1BvcnRyYWl0ID8gTWF0aC5tYXgoc2NhbGVZICogMC43Miwgc2NhbGVYICogMS40NSkgOiBNYXRoLm1heChzY2FsZVgsIHNjYWxlWSk7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKE1BUF9XICogMC40OCwgTUFQX0ggKiAwLjUwKTtcblxuICAgIGlmICh0aGlzLndpbnRlclRpbnRSZWN0KSB7XG4gICAgICB0aGlzLndpbnRlclRpbnRSZWN0LnNldFNpemUod2lkdGgsIGhlaWdodCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBpbml0V2VhdGhlclBhcnRpY2xlcygpOiB2b2lkIHtcbiAgICB0aGlzLndlYXRoZXJQYXJ0aWNsZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY0OyBpKyspIHtcbiAgICAgIHRoaXMud2VhdGhlclBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIDE0MDAsXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiA5MDAsXG4gICAgICAgIHZ4OiAtMTggLSBNYXRoLnJhbmRvbSgpICogMjUsXG4gICAgICAgIHZ5OiAxNCArIE1hdGgucmFuZG9tKCkgKiAyMixcbiAgICAgICAgc2l6ZTogMS41ICsgTWF0aC5yYW5kb20oKSAqIDIuNSxcbiAgICAgICAgYWxwaGE6IDAuMjUgKyBNYXRoLnJhbmRvbSgpICogMC40NSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIGNvbnN0IGlzV2ludGVyID0gdGhpcy5zaW0/LnN0YXRlPy5ibGl6emFyZEFjdGl2ZSA/PyBmYWxzZTtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLnNpbT8uZ2V0U2Vhc29uKCkgPz8gJ1NwcmluZyc7XG5cbiAgICAvLyBBbmltYXRlIHBhdHJvbCBzaXBhaGkgcmlkZXJzIGFsb25nIGltcGVyaWFsIHJvYWRzXG4gICAgZm9yIChjb25zdCByaWRlciBvZiB0aGlzLnBhdHJvbFJpZGVycykge1xuICAgICAgY29uc3Qgc3BlZWRNdWx0ID0gaXNXaW50ZXIgPyAwLjQ1IDogMS4wO1xuICAgICAgcmlkZXIudCArPSByaWRlci5kaXIgKiByaWRlci5zcGVlZCAqIHNwZWVkTXVsdCAqIGR0O1xuICAgICAgaWYgKHJpZGVyLnQgPj0gMSkge1xuICAgICAgICByaWRlci50ID0gMTtcbiAgICAgICAgcmlkZXIuZGlyID0gLTE7XG4gICAgICB9IGVsc2UgaWYgKHJpZGVyLnQgPD0gMCkge1xuICAgICAgICByaWRlci50ID0gMDtcbiAgICAgICAgcmlkZXIuZGlyID0gMTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IG54ID0gUGhhc2VyLk1hdGguTGluZWFyKHJpZGVyLmZyb21YLCByaWRlci50b1gsIHJpZGVyLnQpO1xuICAgICAgY29uc3QgbnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIocmlkZXIuZnJvbVksIHJpZGVyLnRvWSwgcmlkZXIudCk7XG4gICAgICBjb25zdCBkeCA9IChyaWRlci50b1ggLSByaWRlci5mcm9tWCkgKiByaWRlci5kaXI7XG4gICAgICByaWRlci5zcHJpdGUuc2V0UG9zaXRpb24obngsIG55KTtcbiAgICAgIHJpZGVyLnNwcml0ZS5zZXRGbGlwWChkeCA8IDApO1xuICAgIH1cblxuICAgIC8vIFNlYXNvbmFsIHdlYXRoZXIgcGFydGljbGVzXG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmNsZWFyKCk7XG5cbiAgICBjb25zdCBwYXJ0aWNsZUNvbG9yID0gaXNXaW50ZXJcbiAgICAgID8gMHhmZmZmZmZcbiAgICAgIDogc2Vhc29uID09PSAnQXV0dW1uJ1xuICAgICAgICA/IDB4Yzk3YTJjXG4gICAgICAgIDogc2Vhc29uID09PSAnU3ByaW5nJ1xuICAgICAgICAgID8gMHhmN2U2YjdcbiAgICAgICAgICA6IDB4ZmZlOGEzO1xuICAgIGNvbnN0IHNwZWVkU2NhbGUgPSBpc1dpbnRlciA/IDQuMiA6IDAuNztcblxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLndlYXRoZXJQYXJ0aWNsZXMpIHtcbiAgICAgIHAueCArPSBwLnZ4ICogc3BlZWRTY2FsZSAqIGR0O1xuICAgICAgcC55ICs9IHAudnkgKiBzcGVlZFNjYWxlICogZHQ7XG4gICAgICBpZiAocC54IDwgLTIwKSBwLnggPSB3ICsgMTU7XG4gICAgICBpZiAocC55ID4gaCArIDIwKSB7XG4gICAgICAgIHAueSA9IC0xNTtcbiAgICAgICAgcC54ID0gTWF0aC5yYW5kb20oKSAqICh3ICsgMTIwKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGlzV2ludGVyKSB7XG4gICAgICAgIC8vIEJsaXp6YXJkIHNub3dmbGFrZXMgKyBzdWJ0bGUgZGlhZ29uYWwgd2luZCBzdHJlYWtzXG4gICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmZpbGxTdHlsZShwYXJ0aWNsZUNvbG9yLCBwLmFscGhhICogMC45NSk7XG4gICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmZpbGxDaXJjbGUocC54LCBwLnksIHAuc2l6ZSAqIDEuMjUpO1xuICAgICAgICBpZiAocC5zaXplID4gMy4xKSB7XG4gICAgICAgICAgdGhpcy53ZWF0aGVyR3JhcGhpY3MubGluZVN0eWxlKDEuMiwgMHhkY2ViZjcsIHAuYWxwaGEgKiAwLjQ1KTtcbiAgICAgICAgICB0aGlzLndlYXRoZXJHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgICAgICB0aGlzLndlYXRoZXJHcmFwaGljcy5tb3ZlVG8ocC54LCBwLnkpO1xuICAgICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmxpbmVUbyhwLnggKyAyMiwgcC55IC0gMTApO1xuICAgICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy53ZWF0aGVyR3JhcGhpY3MuZmlsbFN0eWxlKHBhcnRpY2xlQ29sb3IsIHAuYWxwaGEgKiAwLjQyKTtcbiAgICAgICAgdGhpcy53ZWF0aGVyR3JhcGhpY3MuZmlsbENpcmNsZShwLngsIHAueSwgcC5zaXplKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQ29uY2VwdElkLFxuICBGcm9udGllckdhcnJpc29uLFxuICBJbXBlcmlhbFJvYWQsXG4gIFByb2plY3RlZFR1cm5TdW1tYXJ5LFxuICBSYXRpb25MZXZlbCxcbiAgUm9hZENvbmRpdGlvbixcbiAgU2Vhc29uLFxuICBTZWFzb25SZXBvcnQsXG4gIFNpbVN0YXRlLFxuICBUYXhMZXZlbCxcbiAgVGltYXJWaWxsYWdlLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTRUFTT05TOiBTZWFzb25bXSA9IFsnU3ByaW5nJywgJ1N1bW1lcicsICdBdXR1bW4nLCAnV2ludGVyJ107XG5leHBvcnQgY29uc3QgVklDVE9SWV9ZRUFSUyA9IDQ7IC8vIFN1cnZpdmUgNCBmdWxsIHllYXJzICgxNiBzZWFzb25zIC0+IFNwcmluZyAxMzg0KVxuZXhwb3J0IGNvbnN0IENPTExBUFNFX1RIUkVTSE9MRCA9IDE1O1xuZXhwb3J0IGNvbnN0IFJPVEFUSU9OX0NPU1QgPSAyMDtcbmV4cG9ydCBjb25zdCBHUkFJTl9QVVJDSEFTRV9DT1NUID0gMzA7XG5leHBvcnQgY29uc3QgR1JBSU5fUFVSQ0hBU0VfQU1PVU5UID0gNDU7XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRSb2FkUmVwYWlyQ29zdChjb25kaXRpb246IFJvYWRDb25kaXRpb24pOiBudW1iZXIge1xuICBpZiAoY29uZGl0aW9uID09PSAnd29ybicpIHJldHVybiAyNTtcbiAgaWYgKGNvbmRpdGlvbiA9PT0gJ3dhc2hlZF9vdXQnKSByZXR1cm4gNDU7XG4gIHJldHVybiAwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFN0YXRlKGJlc3RTY29yZSA9IDApOiBTaW1TdGF0ZSB7XG4gIGNvbnN0IHZpbGxhZ2VzOiBUaW1hclZpbGxhZ2VbXSA9IFtcbiAgICB7XG4gICAgICBpZDogJ2J1cnNhJyxcbiAgICAgIG5hbWU6ICdCdXJzYSBWYWxsZXknLFxuICAgICAgcmVnaW9uOiAnQml0aHluaWEnLFxuICAgICAgdTogMC42OCxcbiAgICAgIHY6IDAuODQsXG4gICAgICBiYXNlVGF4OiAyMixcbiAgICAgIGJhc2VIYXJ2ZXN0OiAyNixcbiAgICAgIHRheExldmVsOiAnYmFsYW5jZWQnLFxuICAgICAgbW9yYWxlOiA3OCxcbiAgICAgIGZlcnRpbGl0eTogMS4wLFxuICAgICAgY29ubmVjdGVkUm9hZElkczogWydyb2FkX2l6bmlrX2J1cnNhJywgJ3JvYWRfYnVyc2FfZ2VsaWJvbHUnXSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnaXpuaWsnLFxuICAgICAgbmFtZTogJ0l6bmlrIEJhc2luJyxcbiAgICAgIHJlZ2lvbjogJ0JpdGh5bmlhJyxcbiAgICAgIHU6IDAuODQsXG4gICAgICB2OiAwLjcyLFxuICAgICAgYmFzZVRheDogMTgsXG4gICAgICBiYXNlSGFydmVzdDogMjQsXG4gICAgICB0YXhMZXZlbDogJ2JhbGFuY2VkJyxcbiAgICAgIG1vcmFsZTogNzYsXG4gICAgICBmZXJ0aWxpdHk6IDEuMCxcbiAgICAgIGNvbm5lY3RlZFJvYWRJZHM6IFsncm9hZF9pem5pa19idXJzYSddLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdnZWxpYm9sdScsXG4gICAgICBuYW1lOiAnR2VsaWJvbHUgQ3Jvc3NpbmcnLFxuICAgICAgcmVnaW9uOiAnQml0aHluaWEnLFxuICAgICAgdTogMC40OCxcbiAgICAgIHY6IDAuNjgsXG4gICAgICBiYXNlVGF4OiAyMCxcbiAgICAgIGJhc2VIYXJ2ZXN0OiAxOCxcbiAgICAgIHRheExldmVsOiAnYmFsYW5jZWQnLFxuICAgICAgbW9yYWxlOiA3NSxcbiAgICAgIGZlcnRpbGl0eTogMS4wLFxuICAgICAgY29ubmVjdGVkUm9hZElkczogWydyb2FkX2J1cnNhX2dlbGlib2x1JywgJ3JvYWRfZ2VsaWJvbHVfZWRpcm5lJ10sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2VkaXJuZScsXG4gICAgICBuYW1lOiAnRWRpcm5lIFBsYWlucycsXG4gICAgICByZWdpb246ICdSdW1lbGlhJyxcbiAgICAgIHU6IDAuNDYsXG4gICAgICB2OiAwLjQ1LFxuICAgICAgYmFzZVRheDogMjQsXG4gICAgICBiYXNlSGFydmVzdDogMzAsXG4gICAgICB0YXhMZXZlbDogJ2JhbGFuY2VkJyxcbiAgICAgIG1vcmFsZTogNzgsXG4gICAgICBmZXJ0aWxpdHk6IDEuMCxcbiAgICAgIGNvbm5lY3RlZFJvYWRJZHM6IFsncm9hZF9nZWxpYm9sdV9lZGlybmUnLCAncm9hZF9lZGlybmVfZmlsaWJlJywgJ3JvYWRfZWRpcm5lX2JhbGthbiddLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdmaWxpYmUnLFxuICAgICAgbmFtZTogJ0ZpbGliZSBSZWFjaCcsXG4gICAgICByZWdpb246ICdSdW1lbGlhJyxcbiAgICAgIHU6IDAuMjksXG4gICAgICB2OiAwLjQzLFxuICAgICAgYmFzZVRheDogMTgsXG4gICAgICBiYXNlSGFydmVzdDogMjgsXG4gICAgICB0YXhMZXZlbDogJ2JhbGFuY2VkJyxcbiAgICAgIG1vcmFsZTogNzUsXG4gICAgICBmZXJ0aWxpdHk6IDEuMCxcbiAgICAgIGNvbm5lY3RlZFJvYWRJZHM6IFsncm9hZF9lZGlybmVfZmlsaWJlJywgJ3JvYWRfZmlsaWJlX3NlcmV6J10sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3NlcmV6JyxcbiAgICAgIG5hbWU6ICdTZXJleiBNYXJjaGVzJyxcbiAgICAgIHJlZ2lvbjogJ1J1bWVsaWEnLFxuICAgICAgdTogMC4xNyxcbiAgICAgIHY6IDAuNTYsXG4gICAgICBiYXNlVGF4OiAxOSxcbiAgICAgIGJhc2VIYXJ2ZXN0OiAyMixcbiAgICAgIHRheExldmVsOiAnYmFsYW5jZWQnLFxuICAgICAgbW9yYWxlOiA3NCxcbiAgICAgIGZlcnRpbGl0eTogMS4wLFxuICAgICAgY29ubmVjdGVkUm9hZElkczogWydyb2FkX2ZpbGliZV9zZXJleiddLFxuICAgIH0sXG4gIF07XG5cbiAgY29uc3Qgcm9hZHM6IEltcGVyaWFsUm9hZFtdID0gW1xuICAgIHtcbiAgICAgIGlkOiAncm9hZF9pem5pa19idXJzYScsXG4gICAgICBuYW1lOiAnQml0aHluaWFuIFNpbGsgUm9hZCcsXG4gICAgICBmcm9tSWQ6ICdpem5paycsXG4gICAgICB0b0lkOiAnYnVyc2EnLFxuICAgICAgYnJpZGdlVTogMC43NixcbiAgICAgIGJyaWRnZVY6IDAuNzgsXG4gICAgICBjb25kaXRpb246ICdpbnRhY3QnLFxuICAgICAgcmVwYWlyZWRUaGlzU2Vhc29uOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncm9hZF9idXJzYV9nZWxpYm9sdScsXG4gICAgICBuYW1lOiAnTWFybWFyYSBDb2FzdCBSb2FkJyxcbiAgICAgIGZyb21JZDogJ2J1cnNhJyxcbiAgICAgIHRvSWQ6ICdnZWxpYm9sdScsXG4gICAgICBicmlkZ2VVOiAwLjU4LFxuICAgICAgYnJpZGdlVjogMC43NyxcbiAgICAgIGNvbmRpdGlvbjogJ3dvcm4nLFxuICAgICAgcmVwYWlyZWRUaGlzU2Vhc29uOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncm9hZF9nZWxpYm9sdV9lZGlybmUnLFxuICAgICAgbmFtZTogJ0ltcGVyaWFsIFN0cmFpdCBDYXVzZXdheScsXG4gICAgICBmcm9tSWQ6ICdnZWxpYm9sdScsXG4gICAgICB0b0lkOiAnZWRpcm5lJyxcbiAgICAgIGJyaWRnZVU6IDAuNDcsXG4gICAgICBicmlkZ2VWOiAwLjU3LFxuICAgICAgY29uZGl0aW9uOiAnaW50YWN0JyxcbiAgICAgIHJlcGFpcmVkVGhpc1NlYXNvbjogZmFsc2UsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3JvYWRfZWRpcm5lX2ZpbGliZScsXG4gICAgICBuYW1lOiAnTWFyaXRzYSBWYWxsZXkgSGlnaHdheScsXG4gICAgICBmcm9tSWQ6ICdlZGlybmUnLFxuICAgICAgdG9JZDogJ2ZpbGliZScsXG4gICAgICBicmlkZ2VVOiAwLjM4LFxuICAgICAgYnJpZGdlVjogMC40NCxcbiAgICAgIGNvbmRpdGlvbjogJ3dvcm4nLFxuICAgICAgcmVwYWlyZWRUaGlzU2Vhc29uOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncm9hZF9maWxpYmVfc2VyZXonLFxuICAgICAgbmFtZTogJ1ZpYSBFZ25hdGlhIEJyYW5jaCcsXG4gICAgICBmcm9tSWQ6ICdmaWxpYmUnLFxuICAgICAgdG9JZDogJ3NlcmV6JyxcbiAgICAgIGJyaWRnZVU6IDAuMjMsXG4gICAgICBicmlkZ2VWOiAwLjUwLFxuICAgICAgY29uZGl0aW9uOiAnd2FzaGVkX291dCcsXG4gICAgICByZXBhaXJlZFRoaXNTZWFzb246IGZhbHNlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdyb2FkX2VkaXJuZV9iYWxrYW4nLFxuICAgICAgbmFtZTogJ0JhbGthbiBGcm9udGllciBSb2FkJyxcbiAgICAgIGZyb21JZDogJ2VkaXJuZScsXG4gICAgICB0b0lkOiAnYmFsa2FuX3Bhc3MnLFxuICAgICAgYnJpZGdlVTogMC40NCxcbiAgICAgIGJyaWRnZVY6IDAuMzMsXG4gICAgICBjb25kaXRpb246ICdpbnRhY3QnLFxuICAgICAgcmVwYWlyZWRUaGlzU2Vhc29uOiBmYWxzZSxcbiAgICB9LFxuICBdO1xuXG4gIGNvbnN0IGdhcnJpc29uczogRnJvbnRpZXJHYXJyaXNvbltdID0gW1xuICAgIHtcbiAgICAgIGlkOiAnYmFsa2FuX3Bhc3MnLFxuICAgICAgbmFtZTogJ0JhbGthbiBQYXNzIFBvc3QnLFxuICAgICAgdTogMC40MixcbiAgICAgIHY6IDAuMjEsXG4gICAgICByZWFkaW5lc3M6IDgyLFxuICAgICAgcm90YXRlZFRoaXNTZWFzb246IGZhbHNlLFxuICAgICAgc3VwcGx5Um9hZElkOiAncm9hZF9lZGlybmVfYmFsa2FuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnbWFyaXRzYV9mb3JkJyxcbiAgICAgIG5hbWU6ICdNYXJpdHNhIEZvcmQgUG9zdCcsXG4gICAgICB1OiAwLjIyLFxuICAgICAgdjogMC4yNCxcbiAgICAgIHJlYWRpbmVzczogNzQsXG4gICAgICByb3RhdGVkVGhpc1NlYXNvbjogZmFsc2UsXG4gICAgICBzdXBwbHlSb2FkSWQ6ICdyb2FkX2VkaXJuZV9maWxpYmUnLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdyaG9kb3BlX3dhdGNoJyxcbiAgICAgIG5hbWU6ICdSaG9kb3BlIFdhdGNoJyxcbiAgICAgIHU6IDAuMTEsXG4gICAgICB2OiAwLjQxLFxuICAgICAgcmVhZGluZXNzOiA3OCxcbiAgICAgIHJvdGF0ZWRUaGlzU2Vhc29uOiBmYWxzZSxcbiAgICAgIHN1cHBseVJvYWRJZDogJ3JvYWRfZmlsaWJlX3NlcmV6JyxcbiAgICB9LFxuICBdO1xuXG4gIHJldHVybiB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHllYXI6IDEzODAsXG4gICAgc2Vhc29uSW5kZXg6IDAsXG4gICAgdHVybjogMSxcbiAgICBlbmRsZXNzTW9kZTogZmFsc2UsXG4gICAgdHJlYXN1cnk6IDE0MCxcbiAgICBncmFuYXJ5OiAxODUsXG4gICAgcGVhc2FudE1vcmFsZTogNzYsXG4gICAgZnJvbnRpZXJTZWN1cml0eTogNzgsXG4gICAgcGVhc2FudFJhdGlvbnM6ICdzdGFuZGFyZCcsXG4gICAgc29sZGllclJhdGlvbnM6ICdzdGFuZGFyZCcsXG4gICAgZ3VpbGREaXNwYXRjaGVzTGVmdDogMixcbiAgICBibGl6emFyZEFjdGl2ZTogZmFsc2UsXG4gICAgc2NvcmU6IDAsXG4gICAgYmVzdFNjb3JlLFxuICAgIHllYXJzQ29tcGxldGVkOiAwLFxuICAgIHZpbGxhZ2VzLFxuICAgIHJvYWRzLFxuICAgIGdhcnJpc29ucyxcbiAgICBzZWVuQ29uY2VwdHM6IFtdLFxuICAgIHR1dG9yaWFsQ29tcGxldGVkOiBmYWxzZSxcbiAgICBsYXN0UmVwb3J0OiBudWxsLFxuICAgIGVuZFJlYXNvbjogJycsXG4gIH07XG59XG5cbmV4cG9ydCBjbGFzcyBSdW1lbGlhU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlciB7XG4gIHB1YmxpYyBzdGF0ZTogU2ltU3RhdGU7XG5cbiAgY29uc3RydWN0b3IoaW5pdGlhbEJlc3RTY29yZSA9IDApIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoaW5pdGlhbEJlc3RTY29yZSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U2Vhc29uKCk6IFNlYXNvbiB7XG4gICAgcmV0dXJuIFNFQVNPTlNbdGhpcy5zdGF0ZS5zZWFzb25JbmRleCAlIDRdO1xuICB9XG5cbiAgcHVibGljIGh5ZHJhdGUoc2F2ZWQ6IFNpbVN0YXRlLCBiZXN0U2NvcmU6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGZhbGxiYWNrID0gY3JlYXRlSW5pdGlhbFN0YXRlKGJlc3RTY29yZSk7XG4gICAgdGhpcy5zdGF0ZSA9IHtcbiAgICAgIC4uLmZhbGxiYWNrLFxuICAgICAgLi4uc2F2ZWQsXG4gICAgICBiZXN0U2NvcmU6IE1hdGgubWF4KGJlc3RTY29yZSwgc2F2ZWQuYmVzdFNjb3JlIHx8IDApLFxuICAgICAgdHJlYXN1cnk6IE51bWJlci5pc0Zpbml0ZShzYXZlZC50cmVhc3VyeSkgPyBzYXZlZC50cmVhc3VyeSA6IGZhbGxiYWNrLnRyZWFzdXJ5LFxuICAgICAgZ3JhbmFyeTogTnVtYmVyLmlzRmluaXRlKHNhdmVkLmdyYW5hcnkpID8gc2F2ZWQuZ3JhbmFyeSA6IGZhbGxiYWNrLmdyYW5hcnksXG4gICAgICBwZWFzYW50TW9yYWxlOiBOdW1iZXIuaXNGaW5pdGUoc2F2ZWQucGVhc2FudE1vcmFsZSkgPyBzYXZlZC5wZWFzYW50TW9yYWxlIDogZmFsbGJhY2sucGVhc2FudE1vcmFsZSxcbiAgICAgIGZyb250aWVyU2VjdXJpdHk6IE51bWJlci5pc0Zpbml0ZShzYXZlZC5mcm9udGllclNlY3VyaXR5KSA/IHNhdmVkLmZyb250aWVyU2VjdXJpdHkgOiBmYWxsYmFjay5mcm9udGllclNlY3VyaXR5LFxuICAgICAgdmlsbGFnZXM6IEFycmF5LmlzQXJyYXkoc2F2ZWQudmlsbGFnZXMpICYmIHNhdmVkLnZpbGxhZ2VzLmxlbmd0aCA9PT0gZmFsbGJhY2sudmlsbGFnZXMubGVuZ3RoID8gc2F2ZWQudmlsbGFnZXMgOiBmYWxsYmFjay52aWxsYWdlcyxcbiAgICAgIHJvYWRzOiBBcnJheS5pc0FycmF5KHNhdmVkLnJvYWRzKSAmJiBzYXZlZC5yb2Fkcy5sZW5ndGggPT09IGZhbGxiYWNrLnJvYWRzLmxlbmd0aCA/IHNhdmVkLnJvYWRzIDogZmFsbGJhY2sucm9hZHMsXG4gICAgICBnYXJyaXNvbnM6IEFycmF5LmlzQXJyYXkoc2F2ZWQuZ2Fycmlzb25zKSAmJiBzYXZlZC5nYXJyaXNvbnMubGVuZ3RoID09PSBmYWxsYmFjay5nYXJyaXNvbnMubGVuZ3RoID8gc2F2ZWQuZ2Fycmlzb25zIDogZmFsbGJhY2suZ2Fycmlzb25zLFxuICAgICAgc2VlbkNvbmNlcHRzOiBBcnJheS5pc0FycmF5KHNhdmVkLnNlZW5Db25jZXB0cykgPyBzYXZlZC5zZWVuQ29uY2VwdHMgOiBbXSxcbiAgICB9O1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIGNvbnN0IGJlc3QgPSB0aGlzLnN0YXRlLmJlc3RTY29yZTtcbiAgICB0aGlzLnN0YXRlID0gY3JlYXRlSW5pdGlhbFN0YXRlKGJlc3QpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgcmVzdW1lU2F2ZWRHYW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjb250aW51ZUVuZGxlc3MoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5lbmRsZXNzTW9kZSA9IHRydWU7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBtYXJrVHV0b3JpYWxDb21wbGV0ZWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnN0YXRlLnR1dG9yaWFsQ29tcGxldGVkKSB7XG4gICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsQ29tcGxldGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRyaWdnZXJDb25jZXB0KGNvbmNlcHRJZDogQ29uY2VwdElkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2VlbkNvbmNlcHRzLmluY2x1ZGVzKGNvbmNlcHRJZCkpIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLnNlZW5Db25jZXB0cy5wdXNoKGNvbmNlcHRJZCk7XG4gICAgdGhpcy5lbWl0KCdjb25jZXB0VHJpZ2dlcmVkJywgY29uY2VwdElkKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHNldFZpbGxhZ2VUYXgodmlsbGFnZUlkOiBzdHJpbmcsIGxldmVsOiBUYXhMZXZlbCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgdiA9IHRoaXMuc3RhdGUudmlsbGFnZXMuZmluZCgoaXRlbSkgPT4gaXRlbS5pZCA9PT0gdmlsbGFnZUlkKTtcbiAgICBpZiAoIXYgfHwgdi50YXhMZXZlbCA9PT0gbGV2ZWwpIHJldHVybiBmYWxzZTtcbiAgICB2LnRheExldmVsID0gbGV2ZWw7XG4gICAgdGhpcy5lbWl0KCdhY3Rpb24nLCB7IHR5cGU6ICd0YXgnLCB2aWxsYWdlSWQsIGxldmVsIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgndGltYXJfdGF4Jyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVwYWlyUm9hZChyb2FkSWQ6IHN0cmluZyk6IHsgb2s6IGJvb2xlYW47IHJlYXNvbj86IHN0cmluZzsgc3ByaW5nQm9udXM/OiBudW1iZXIgfSB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTm90IHBsYXlpbmcnIH07XG4gICAgY29uc3Qgcm9hZCA9IHRoaXMuc3RhdGUucm9hZHMuZmluZCgocikgPT4gci5pZCA9PT0gcm9hZElkKTtcbiAgICBpZiAoIXJvYWQpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnUm9hZCBub3QgZm91bmQnIH07XG4gICAgaWYgKHRoaXMuc3RhdGUuYmxpenphcmRBY3RpdmUpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnV2ludGVyIGJsaXp6YXJkIGhhcyBzdGFsbGVkIGJyaWRnZS1idWlsZGluZyBndWlsZHMuJyB9O1xuICAgIH1cbiAgICBpZiAocm9hZC5jb25kaXRpb24gPT09ICdpbnRhY3QnKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ1JvYWQgaXMgYWxyZWFkeSBpbnRhY3QuJyB9O1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0ZS5ndWlsZERpc3BhdGNoZXNMZWZ0IDw9IDApIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTm8gZ3VpbGQgY3Jld3MgcmVtYWluaW5nIHRoaXMgc2Vhc29uLicgfTtcbiAgICB9XG4gICAgY29uc3QgY29zdCA9IGdldFJvYWRSZXBhaXJDb3N0KHJvYWQuY29uZGl0aW9uKTtcbiAgICBpZiAodGhpcy5zdGF0ZS50cmVhc3VyeSA8IGNvc3QpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBgUmVxdWlyZXMgJHtjb3N0fSBBa1x1MDBFN2UuYCB9O1xuICAgIH1cblxuICAgIGNvbnN0IHdhc1dhc2hlZE91dCA9IHJvYWQuY29uZGl0aW9uID09PSAnd2FzaGVkX291dCc7XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBjb3N0O1xuICAgIHRoaXMuc3RhdGUuZ3VpbGREaXNwYXRjaGVzTGVmdCAtPSAxO1xuICAgIHJvYWQuY29uZGl0aW9uID0gJ2ludGFjdCc7XG4gICAgcm9hZC5yZXBhaXJlZFRoaXNTZWFzb24gPSB0cnVlO1xuXG4gICAgLy8gU3ByaW5nIHJlY292ZXJ5IHRyYWRlIHN1cmdlIHdoZW4gcmVzdG9yaW5nIGEgd2FzaGVkLW91dCByb3V0ZSBpbiBTcHJpbmdcbiAgICBsZXQgc3ByaW5nQm9udXMgPSAwO1xuICAgIGlmICh3YXNXYXNoZWRPdXQgJiYgdGhpcy5nZXRTZWFzb24oKSA9PT0gJ1NwcmluZycpIHtcbiAgICAgIHNwcmluZ0JvbnVzID0gMTg7XG4gICAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5ICs9IHNwcmluZ0JvbnVzO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAyNTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxNTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ2FjdGlvbicsIHsgdHlwZTogJ3JlcGFpcicsIHJvYWRJZCwgc3ByaW5nQm9udXMgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdyb2Fkc19yb2knKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgc3ByaW5nQm9udXMgfTtcbiAgfVxuXG4gIHB1YmxpYyByb3RhdGVHYXJyaXNvbihnYXJyaXNvbklkOiBzdHJpbmcpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTm90IHBsYXlpbmcnIH07XG4gICAgY29uc3QgZyA9IHRoaXMuc3RhdGUuZ2Fycmlzb25zLmZpbmQoKGl0ZW0pID0+IGl0ZW0uaWQgPT09IGdhcnJpc29uSWQpO1xuICAgIGlmICghZykgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdHYXJyaXNvbiBub3QgZm91bmQnIH07XG4gICAgaWYgKGcucm90YXRlZFRoaXNTZWFzb24pIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnQWxyZWFkeSByb3RhdGVkIHRoaXMgc2Vhc29uLicgfTtcbiAgICBpZiAodGhpcy5zdGF0ZS50cmVhc3VyeSA8IFJPVEFUSU9OX0NPU1QpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBgUmVxdWlyZXMgJHtST1RBVElPTl9DT1NUfSBBa1x1MDBFN2Ugc3RpcGVuZC5gIH07XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBST1RBVElPTl9DT1NUO1xuICAgIGcucmVhZGluZXNzID0gMTAwO1xuICAgIGcucm90YXRlZFRoaXNTZWFzb24gPSB0cnVlO1xuICAgIHRoaXMuc3RhdGUuZnJvbnRpZXJTZWN1cml0eSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5mcm9udGllclNlY3VyaXR5ICsgNik7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxMjtcblxuICAgIHRoaXMuZW1pdCgnYWN0aW9uJywgeyB0eXBlOiAncm90YXRlJywgZ2Fycmlzb25JZCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ2dhcnJpc29uX3JvdGF0aW9uJyk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRSYXRpb25zKGdyb3VwOiAncGVhc2FudCcgfCAnc29sZGllcicsIGxldmVsOiBSYXRpb25MZXZlbCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKGdyb3VwID09PSAncGVhc2FudCcpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnBlYXNhbnRSYXRpb25zID09PSBsZXZlbCkgcmV0dXJuIGZhbHNlO1xuICAgICAgdGhpcy5zdGF0ZS5wZWFzYW50UmF0aW9ucyA9IGxldmVsO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zb2xkaWVyUmF0aW9ucyA9PT0gbGV2ZWwpIHJldHVybiBmYWxzZTtcbiAgICAgIHRoaXMuc3RhdGUuc29sZGllclJhdGlvbnMgPSBsZXZlbDtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdhY3Rpb24nLCB7IHR5cGU6ICdyYXRpb25zJywgZ3JvdXAsIGxldmVsIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnZ3JhbmFyeV9yYXRpb25pbmcnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBidXlFbWVyZ2VuY3lHcmFpbigpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTm90IHBsYXlpbmcnIH07XG4gICAgaWYgKHRoaXMuc3RhdGUudHJlYXN1cnkgPCBHUkFJTl9QVVJDSEFTRV9DT1NUKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogYFJlcXVpcmVzICR7R1JBSU5fUFVSQ0hBU0VfQ09TVH0gQWtcdTAwRTdlLmAgfTtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBHUkFJTl9QVVJDSEFTRV9DT1NUO1xuICAgIHRoaXMuc3RhdGUuZ3JhbmFyeSArPSBHUkFJTl9QVVJDSEFTRV9BTU9VTlQ7XG4gICAgdGhpcy5lbWl0KCdhY3Rpb24nLCB7IHR5cGU6ICdidXlHcmFpbicgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRSb2FkQ29uZGl0aW9uRmFjdG9yKGNvbmQ6IFJvYWRDb25kaXRpb24pOiBudW1iZXIge1xuICAgIGlmIChjb25kID09PSAnaW50YWN0JykgcmV0dXJuIDEuMTU7XG4gICAgaWYgKGNvbmQgPT09ICd3b3JuJykgcmV0dXJuIDAuODU7XG4gICAgcmV0dXJuIDAuNDU7XG4gIH1cblxuICBwdWJsaWMgZ2V0VmlsbGFnZVJvYWRFZmZpY2llbmN5KHZpbGxhZ2U6IFRpbWFyVmlsbGFnZSk6IG51bWJlciB7XG4gICAgaWYgKHZpbGxhZ2UuY29ubmVjdGVkUm9hZElkcy5sZW5ndGggPT09IDApIHJldHVybiAxLjA7XG4gICAgbGV0IHN1bSA9IDA7XG4gICAgZm9yIChjb25zdCBySWQgb2YgdmlsbGFnZS5jb25uZWN0ZWRSb2FkSWRzKSB7XG4gICAgICBjb25zdCByb2FkID0gdGhpcy5zdGF0ZS5yb2Fkcy5maW5kKChyKSA9PiByLmlkID09PSBySWQpO1xuICAgICAgc3VtICs9IHJvYWQgPyB0aGlzLmdldFJvYWRDb25kaXRpb25GYWN0b3Iocm9hZC5jb25kaXRpb24pIDogMS4wO1xuICAgIH1cbiAgICByZXR1cm4gc3VtIC8gdmlsbGFnZS5jb25uZWN0ZWRSb2FkSWRzLmxlbmd0aDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQcm9qZWN0ZWRUdXJuU3VtbWFyeSgpOiBQcm9qZWN0ZWRUdXJuU3VtbWFyeSB7XG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5nZXRTZWFzb24oKTtcbiAgICBjb25zdCBpc1dpbnRlciA9IHNlYXNvbiA9PT0gJ1dpbnRlcic7XG4gICAgbGV0IGVzdFRheCA9IDA7XG4gICAgbGV0IGVmZlN1bSA9IDA7XG4gICAgbGV0IGVzdEhhcnZlc3QgPSAwO1xuXG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMuc3RhdGUudmlsbGFnZXMpIHtcbiAgICAgIGNvbnN0IHRheE11bHQgPSB2LnRheExldmVsID09PSAnbG93JyA/IDAuNjUgOiB2LnRheExldmVsID09PSAnYmFsYW5jZWQnID8gMS4wIDogMS40NTtcbiAgICAgIGNvbnN0IHJvYWRFZmYgPSB0aGlzLmdldFZpbGxhZ2VSb2FkRWZmaWNpZW5jeSh2KTtcbiAgICAgIGVmZlN1bSArPSByb2FkRWZmO1xuICAgICAgY29uc3QgbW9yYWxlRmFjdG9yID0gMC42NSArICh2Lm1vcmFsZSAvIDEwMCkgKiAwLjQ1O1xuICAgICAgZXN0VGF4ICs9IE1hdGgucm91bmQodi5iYXNlVGF4ICogdGF4TXVsdCAqIHJvYWRFZmYgKiBtb3JhbGVGYWN0b3IpO1xuXG4gICAgICAvLyBIYXJ2ZXN0IGhhcHBlbnMgaW4gU3VtbWVyIChtb2RlcmF0ZSkgYW5kIEF1dHVtbiAoYnVtcGVyKSwgc21hbGwgZm9yYWdpbmcgaW4gU3ByaW5nLCBub25lIGluIFdpbnRlclxuICAgICAgY29uc3Qgc2Vhc29uSGFydmVzdE11bHQgPVxuICAgICAgICBzZWFzb24gPT09ICdBdXR1bW4nID8gMS4yNSA6IHNlYXNvbiA9PT0gJ1N1bW1lcicgPyAwLjcyIDogc2Vhc29uID09PSAnU3ByaW5nJyA/IDAuMjIgOiAwO1xuICAgICAgZXN0SGFydmVzdCArPSBNYXRoLnJvdW5kKHYuYmFzZUhhcnZlc3QgKiB2LmZlcnRpbGl0eSAqIHNlYXNvbkhhcnZlc3RNdWx0KTtcbiAgICB9XG5cbiAgICBjb25zdCBwZWFzYW50RGVtYW5kQmFzZSA9IGlzV2ludGVyID8gNjQgOiAzODtcbiAgICBjb25zdCBzb2xkaWVyRGVtYW5kQmFzZSA9IGlzV2ludGVyID8gMjggOiAxODtcbiAgICBjb25zdCBwTXVsdCA9IHRoaXMuc3RhdGUucGVhc2FudFJhdGlvbnMgPT09ICdsZWFuJyA/IDAuNiA6IHRoaXMuc3RhdGUucGVhc2FudFJhdGlvbnMgPT09ICdzdGFuZGFyZCcgPyAxLjAgOiAxLjM1O1xuICAgIGNvbnN0IHNNdWx0ID0gdGhpcy5zdGF0ZS5zb2xkaWVyUmF0aW9ucyA9PT0gJ2xlYW4nID8gMC41NSA6IHRoaXMuc3RhdGUuc29sZGllclJhdGlvbnMgPT09ICdzdGFuZGFyZCcgPyAxLjAgOiAxLjM7XG4gICAgY29uc3QgZXN0Q29uc3VtcHRpb24gPSBNYXRoLnJvdW5kKHBlYXNhbnREZW1hbmRCYXNlICogcE11bHQgKyBzb2xkaWVyRGVtYW5kQmFzZSAqIHNNdWx0KTtcblxuICAgIHJldHVybiB7XG4gICAgICBlc3RUYXgsXG4gICAgICByb2FkRWZmaWNpZW5jeVBjdDogTWF0aC5yb3VuZCgoZWZmU3VtIC8gdGhpcy5zdGF0ZS52aWxsYWdlcy5sZW5ndGgpICogMTAwKSxcbiAgICAgIGVzdEhhcnZlc3QsXG4gICAgICBlc3RDb25zdW1wdGlvbixcbiAgICAgIG5ldEdyYWluOiBlc3RIYXJ2ZXN0IC0gZXN0Q29uc3VtcHRpb24sXG4gICAgICBpc1dpbnRlcixcbiAgICAgIGJsaXp6YXJkU3RhbGw6IHRoaXMuc3RhdGUuYmxpenphcmRBY3RpdmUsXG4gICAgICBndWlsZERpc3BhdGNoZXNMZWZ0OiB0aGlzLnN0YXRlLmd1aWxkRGlzcGF0Y2hlc0xlZnQsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlU2Vhc29uKCk6IFNlYXNvblJlcG9ydCB8IG51bGwge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gbnVsbDtcblxuICAgIGNvbnN0IGN1cnJlbnRTZWFzb24gPSB0aGlzLmdldFNlYXNvbigpO1xuICAgIGNvbnN0IGN1cnJlbnRZZWFyID0gdGhpcy5zdGF0ZS55ZWFyO1xuICAgIGNvbnN0IHByb2ogPSB0aGlzLmdldFByb2plY3RlZFR1cm5TdW1tYXJ5KCk7XG5cbiAgICBjb25zdCBwcmV2TW9yYWxlID0gdGhpcy5zdGF0ZS5wZWFzYW50TW9yYWxlO1xuICAgIGNvbnN0IHByZXZTZWN1cml0eSA9IHRoaXMuc3RhdGUuZnJvbnRpZXJTZWN1cml0eTtcblxuICAgIC8vIDEuIENvbGxlY3QgdGF4ZXMgJiBoYXJ2ZXN0XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSArPSBwcm9qLmVzdFRheDtcbiAgICB0aGlzLnN0YXRlLmdyYW5hcnkgKz0gcHJvai5lc3RIYXJ2ZXN0O1xuXG4gICAgLy8gMi4gQ29uc3VtZSBncmFuYXJ5IHJlc2VydmVzXG4gICAgbGV0IGdyYWluU2hvcnRhZ2UgPSBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS5ncmFuYXJ5ID49IHByb2ouZXN0Q29uc3VtcHRpb24pIHtcbiAgICAgIHRoaXMuc3RhdGUuZ3JhbmFyeSAtPSBwcm9qLmVzdENvbnN1bXB0aW9uO1xuICAgIH0gZWxzZSB7XG4gICAgICBncmFpblNob3J0YWdlID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3RhdGUuZ3JhbmFyeSA9IDA7XG4gICAgfVxuXG4gICAgLy8gMy4gVXBkYXRlIHZpbGxhZ2UgbW9yYWxlICYgZmVydGlsaXR5IGJhc2VkIG9uIHRheGF0aW9uICYgcGVhc2FudCByYXRpb25zXG4gICAgbGV0IG1vcmFsZVN1bSA9IDA7XG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMuc3RhdGUudmlsbGFnZXMpIHtcbiAgICAgIGxldCBkbSA9IDA7XG4gICAgICBsZXQgZGYgPSAwO1xuICAgICAgaWYgKHYudGF4TGV2ZWwgPT09ICdsb3cnKSB7XG4gICAgICAgIGRtICs9IDU7XG4gICAgICAgIGRmICs9IDAuMDU7XG4gICAgICB9IGVsc2UgaWYgKHYudGF4TGV2ZWwgPT09ICdiYWxhbmNlZCcpIHtcbiAgICAgICAgZG0gKz0gMTtcbiAgICAgICAgZGYgKz0gMC4wMTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGRtIC09IDg7XG4gICAgICAgIGRmIC09IDAuMDk7XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnN0YXRlLnBlYXNhbnRSYXRpb25zID09PSAnZnVsbCcgJiYgIWdyYWluU2hvcnRhZ2UpIHtcbiAgICAgICAgZG0gKz0gNDtcbiAgICAgICAgZGYgKz0gMC4wMztcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5wZWFzYW50UmF0aW9ucyA9PT0gJ2xlYW4nKSB7XG4gICAgICAgIGRtIC09IGN1cnJlbnRTZWFzb24gPT09ICdXaW50ZXInID8gOSA6IDY7XG4gICAgICAgIGRmIC09IDAuMDU7XG4gICAgICB9XG5cbiAgICAgIGlmIChncmFpblNob3J0YWdlKSB7XG4gICAgICAgIGRtIC09IDEyO1xuICAgICAgICBkZiAtPSAwLjA4O1xuICAgICAgfVxuXG4gICAgICB2Lm1vcmFsZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCh2Lm1vcmFsZSArIGRtKSkpO1xuICAgICAgdi5mZXJ0aWxpdHkgPSBNYXRoLm1heCgwLjU1LCBNYXRoLm1pbigxLjE4LCBOdW1iZXIoKHYuZmVydGlsaXR5ICsgZGYpLnRvRml4ZWQoMikpKSk7XG4gICAgICBtb3JhbGVTdW0gKz0gdi5tb3JhbGU7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUucGVhc2FudE1vcmFsZSA9IE1hdGgucm91bmQobW9yYWxlU3VtIC8gdGhpcy5zdGF0ZS52aWxsYWdlcy5sZW5ndGgpO1xuXG4gICAgLy8gNC4gVXBkYXRlIGZyb250aWVyIGdhcnJpc29ucyAmIHNlY3VyaXR5XG4gICAgLy8gRGlzY2lwbGluZWQgc2lwYWhpIGNhdmFscnkgYWNjZXB0IGxlYW4gcmF0aW9ucyB3aXRoIG1pbmltYWwgcGVuYWx0eSBvdXQgb2YgbG95YWx0eSFcbiAgICBsZXQgcmVhZGluZXNzU3VtID0gMDtcbiAgICBmb3IgKGNvbnN0IGcgb2YgdGhpcy5zdGF0ZS5nYXJyaXNvbnMpIHtcbiAgICAgIGxldCBkcmFpbiA9IGN1cnJlbnRTZWFzb24gPT09ICdXaW50ZXInID8gMjQgOiAxNjtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnNvbGRpZXJSYXRpb25zID09PSAnbGVhbicpIHtcbiAgICAgICAgZHJhaW4gKz0gMzsgLy8gTG95YWwgJiBkaXNjaXBsaW5lZDogdmVyeSBzbWFsbCBwZW5hbHR5IGNvbXBhcmVkIHRvIHBlYXNhbnRzXG4gICAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuc29sZGllclJhdGlvbnMgPT09ICdmdWxsJyAmJiAhZ3JhaW5TaG9ydGFnZSkge1xuICAgICAgICBkcmFpbiAtPSA0O1xuICAgICAgfVxuICAgICAgaWYgKGdyYWluU2hvcnRhZ2UpIGRyYWluICs9IDEwO1xuXG4gICAgICBpZiAoIWcucm90YXRlZFRoaXNTZWFzb24pIHtcbiAgICAgICAgZy5yZWFkaW5lc3MgPSBNYXRoLm1heCgxMCwgTWF0aC5taW4oMTAwLCBnLnJlYWRpbmVzcyAtIGRyYWluKSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnLnJlYWRpbmVzcyA9IE1hdGgubWF4KDgyLCBnLnJlYWRpbmVzcyAtIE1hdGgucm91bmQoZHJhaW4gKiAwLjM1KSk7XG4gICAgICB9XG4gICAgICBnLnJvdGF0ZWRUaGlzU2Vhc29uID0gZmFsc2U7XG4gICAgICByZWFkaW5lc3NTdW0gKz0gZy5yZWFkaW5lc3M7XG4gICAgfVxuICAgIGNvbnN0IGF2Z1JlYWRpbmVzcyA9IHJlYWRpbmVzc1N1bSAvIHRoaXMuc3RhdGUuZ2Fycmlzb25zLmxlbmd0aDtcbiAgICBjb25zdCBzZWNEcmlmdCA9IGF2Z1JlYWRpbmVzcyA+PSA3MCA/IDQgOiBhdmdSZWFkaW5lc3MgPj0gNTAgPyAtMiA6IC0xMTtcbiAgICB0aGlzLnN0YXRlLmZyb250aWVyU2VjdXJpdHkgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQodGhpcy5zdGF0ZS5mcm9udGllclNlY3VyaXR5ICsgc2VjRHJpZnQpKSk7XG5cbiAgICAvLyA1LiBBZHZhbmNlIGNhbGVuZGFyIHRvIG5leHQgc2Vhc29uXG4gICAgY29uc3QgbmV4dFNlYXNvbklkeCA9ICh0aGlzLnN0YXRlLnNlYXNvbkluZGV4ICsgMSkgJSA0O1xuICAgIGNvbnN0IHdyYXBwZWRZZWFyID0gbmV4dFNlYXNvbklkeCA9PT0gMDtcbiAgICB0aGlzLnN0YXRlLnNlYXNvbkluZGV4ID0gbmV4dFNlYXNvbklkeDtcbiAgICB0aGlzLnN0YXRlLnR1cm4gKz0gMTtcbiAgICBpZiAod3JhcHBlZFllYXIpIHtcbiAgICAgIHRoaXMuc3RhdGUueWVhciArPSAxO1xuICAgICAgdGhpcy5zdGF0ZS55ZWFyc0NvbXBsZXRlZCArPSAxO1xuICAgIH1cblxuICAgIGNvbnN0IG5leHRTZWFzb24gPSB0aGlzLmdldFNlYXNvbigpO1xuICAgIGNvbnN0IG5leHRCbGl6emFyZCA9IG5leHRTZWFzb24gPT09ICdXaW50ZXInO1xuICAgIHRoaXMuc3RhdGUuYmxpenphcmRBY3RpdmUgPSBuZXh0QmxpenphcmQ7XG4gICAgdGhpcy5zdGF0ZS5ndWlsZERpc3BhdGNoZXNMZWZ0ID0gbmV4dEJsaXp6YXJkID8gMCA6IDI7XG5cbiAgICAvLyA2LiBSb2FkIHdlYXRoZXIgZGVncmFkYXRpb25cbiAgICBsZXQgd2FzaGVkT3V0Q291bnQgPSAwO1xuICAgIGxldCB3b3JuQ291bnQgPSAwO1xuICAgIGZvciAoY29uc3Qgcm9hZCBvZiB0aGlzLnN0YXRlLnJvYWRzKSB7XG4gICAgICBpZiAocm9hZC5yZXBhaXJlZFRoaXNTZWFzb24pIHtcbiAgICAgICAgcm9hZC5yZXBhaXJlZFRoaXNTZWFzb24gPSBmYWxzZTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAobmV4dFNlYXNvbiA9PT0gJ1NwcmluZycpIHtcbiAgICAgICAgLy8gU3ByaW5nIHNub3dtZWx0IHdhc2hlcyBvdXQgd29ybiByb2FkcyAmIHdlYXJzIGRvd24gc29tZSBpbnRhY3Qgb25lc1xuICAgICAgICBpZiAocm9hZC5jb25kaXRpb24gPT09ICd3b3JuJykge1xuICAgICAgICAgIHJvYWQuY29uZGl0aW9uID0gJ3dhc2hlZF9vdXQnO1xuICAgICAgICAgIHdhc2hlZE91dENvdW50Kys7XG4gICAgICAgIH0gZWxzZSBpZiAocm9hZC5jb25kaXRpb24gPT09ICdpbnRhY3QnICYmICh0aGlzLnN0YXRlLnR1cm4gKyByb2FkLmlkLmxlbmd0aCkgJSAzID09PSAwKSB7XG4gICAgICAgICAgcm9hZC5jb25kaXRpb24gPSAnd29ybic7XG4gICAgICAgICAgd29ybkNvdW50Kys7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAobmV4dFNlYXNvbiA9PT0gJ1dpbnRlcicpIHtcbiAgICAgICAgLy8gRWFybHkgZnJvc3Qgd2VhcnMgZG93biBvbmUgaW50YWN0IHJvYWRcbiAgICAgICAgaWYgKHJvYWQuY29uZGl0aW9uID09PSAnaW50YWN0JyAmJiAodGhpcy5zdGF0ZS50dXJuICsgcm9hZC5pZC5sZW5ndGgpICUgNCA9PT0gMCkge1xuICAgICAgICAgIHJvYWQuY29uZGl0aW9uID0gJ3dvcm4nO1xuICAgICAgICAgIHdvcm5Db3VudCsrO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKG5leHRTZWFzb24gPT09ICdBdXR1bW4nKSB7XG4gICAgICAgIC8vIEF1dHVtbiByYWlucyB3ZWFyIGRvd24gb25lIGludGFjdCByb2FkXG4gICAgICAgIGlmIChyb2FkLmNvbmRpdGlvbiA9PT0gJ2ludGFjdCcgJiYgKHRoaXMuc3RhdGUudHVybiArIHJvYWQuaWQubGVuZ3RoKSAlIDUgPT09IDApIHtcbiAgICAgICAgICByb2FkLmNvbmRpdGlvbiA9ICd3b3JuJztcbiAgICAgICAgICB3b3JuQ291bnQrKztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDcuIFNjb3JlIGNhbGN1bGF0aW9uXG4gICAgY29uc3Qgc2Vhc29uUG9pbnRzID1cbiAgICAgIE1hdGgucm91bmQodGhpcy5zdGF0ZS5wZWFzYW50TW9yYWxlICogMC42ICsgdGhpcy5zdGF0ZS5mcm9udGllclNlY3VyaXR5ICogMC42KSArXG4gICAgICBNYXRoLnJvdW5kKHByb2ouZXN0VGF4ICogMC4yNSk7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSBzZWFzb25Qb2ludHM7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NvcmUgPiB0aGlzLnN0YXRlLmJlc3RTY29yZSkge1xuICAgICAgdGhpcy5zdGF0ZS5iZXN0U2NvcmUgPSB0aGlzLnN0YXRlLnNjb3JlO1xuICAgIH1cblxuICAgIC8vIDguIEJ1aWxkIFNlYXNvbiBSZXBvcnRcbiAgICBsZXQgaGVhZGxpbmUgPSBgJHtuZXh0U2Vhc29ufSwgWWVhciAke3RoaXMuc3RhdGUueWVhcn0gYmVnaW5zLmA7XG4gICAgY29uc3Qgbm90ZXM6IHN0cmluZ1tdID0gW107XG4gICAgbm90ZXMucHVzaChgQ29sbGVjdGVkICske3Byb2ouZXN0VGF4fSBBa1x1MDBFN2UgKCR7cHJvai5yb2FkRWZmaWNpZW5jeVBjdH0lIHJvYWQgZWZmaWNpZW5jeSkuYCk7XG4gICAgaWYgKHByb2ouZXN0SGFydmVzdCA+IDApIHtcbiAgICAgIG5vdGVzLnB1c2goYEhhcnZlc3RlZCArJHtwcm9qLmVzdEhhcnZlc3R9IGJ1OyBjb25zdW1lZCAtJHtwcm9qLmVzdENvbnN1bXB0aW9ufSBidS5gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgbm90ZXMucHVzaChgV2ludGVyIGdyYW5hcnkgZHJhdzogLSR7cHJvai5lc3RDb25zdW1wdGlvbn0gYnUuYCk7XG4gICAgfVxuICAgIGlmIChncmFpblNob3J0YWdlKSB7XG4gICAgICBub3Rlcy5wdXNoKCdHcmFuYXJ5IHJhbiBlbXB0eSEgUGVhc2FudCBtb3JhbGUgYW5kIGdhcnJpc29uIHJlYWRpbmVzcyBzdWZmZXJlZC4nKTtcbiAgICB9XG4gICAgaWYgKG5leHRCbGl6emFyZCkge1xuICAgICAgaGVhZGxpbmUgPSBgV2ludGVyIEJsaXp6YXJkIGdyaXBzIFJ1bWVsaWEgKCR7dGhpcy5zdGF0ZS55ZWFyfSkhYDtcbiAgICAgIG5vdGVzLnB1c2goJ0JyaWRnZS1idWlsZGluZyBndWlsZHMgYXJlIHN0YWxsZWQgdW50aWwgU3ByaW5nLiBSYXRpb24gdGhlIGdyYW5hcnkgd2lzZWx5LicpO1xuICAgIH0gZWxzZSBpZiAobmV4dFNlYXNvbiA9PT0gJ1NwcmluZycgJiYgd2FzaGVkT3V0Q291bnQgPiAwKSB7XG4gICAgICBoZWFkbGluZSA9IGBTcHJpbmcgVGhhdyAoJHt0aGlzLnN0YXRlLnllYXJ9KTogJHt3YXNoZWRPdXRDb3VudH0gcm91dGUocykgd2FzaGVkIG91dCFgO1xuICAgICAgbm90ZXMucHVzaCgnRGlzcGF0Y2ggYnJpZGdlIGd1aWxkcyB0byByZXN0b3JlIHRyYWRlIHJvdXRlcyBmb3IgYSBTcHJpbmcgUmVjb3ZlcnkgYm9udXMuJyk7XG4gICAgfSBlbHNlIGlmICh3b3JuQ291bnQgPiAwKSB7XG4gICAgICBub3Rlcy5wdXNoKGAke3dvcm5Db3VudH0gaW1wZXJpYWwgcm9hZChzKSBzaG93IHNlYXNvbmFsIHdlYXIuYCk7XG4gICAgfVxuXG4gICAgY29uc3QgcmVwb3J0OiBTZWFzb25SZXBvcnQgPSB7XG4gICAgICBzZWFzb246IGN1cnJlbnRTZWFzb24sXG4gICAgICB5ZWFyOiBjdXJyZW50WWVhcixcbiAgICAgIHRheENvbGxlY3RlZDogcHJvai5lc3RUYXgsXG4gICAgICByb2FkRWZmaWNpZW5jeVBjdDogcHJvai5yb2FkRWZmaWNpZW5jeVBjdCxcbiAgICAgIGhhcnZlc3RHYWluZWQ6IHByb2ouZXN0SGFydmVzdCxcbiAgICAgIGdyYWluQ29uc3VtZWQ6IHByb2ouZXN0Q29uc3VtcHRpb24sXG4gICAgICBtb3JhbGVEZWx0YTogdGhpcy5zdGF0ZS5wZWFzYW50TW9yYWxlIC0gcHJldk1vcmFsZSxcbiAgICAgIHNlY3VyaXR5RGVsdGE6IHRoaXMuc3RhdGUuZnJvbnRpZXJTZWN1cml0eSAtIHByZXZTZWN1cml0eSxcbiAgICAgIGJsaXp6YXJkQWN0aXZlOiBuZXh0QmxpenphcmQsXG4gICAgICBoZWFkbGluZSxcbiAgICAgIGRldGFpbHM6IG5vdGVzLmpvaW4oJyAnKSxcbiAgICB9O1xuICAgIHRoaXMuc3RhdGUubGFzdFJlcG9ydCA9IHJlcG9ydDtcblxuICAgIC8vIDkuIENoZWNrIGNvbGxhcHNlIC8gdmljdG9yeVxuICAgIGlmICh0aGlzLnN0YXRlLnBlYXNhbnRNb3JhbGUgPCBDT0xMQVBTRV9USFJFU0hPTEQpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID1cbiAgICAgICAgJ1BlYXNhbnQgTW9yYWxlIGNvbGxhcHNlZCBiZWxvdyAxNSUuIE92ZXJ0YXhlZCBhbmQgdW5kZXJmZWQgdGltYXIgdmlsbGFnZXMgY291bGQgbm8gbG9uZ2VyIHN1c3RhaW4gdGhlIHByb3ZpbmNlLic7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLmZyb250aWVyU2VjdXJpdHkgPCBDT0xMQVBTRV9USFJFU0hPTEQpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID1cbiAgICAgICAgJ0Zyb250aWVyIFNlY3VyaXR5IGNvbGxhcHNlZCBiZWxvdyAxNSUuIEV4aGF1c3RlZCBHYXppIGdhcnJpc29ucyBjb3VsZCBubyBsb25nZXIgaG9sZCB0aGUgQmFsa2FuIHBhc3Nlcy4nO1xuICAgIH0gZWxzZSBpZiAoIXRoaXMuc3RhdGUuZW5kbGVzc01vZGUgJiYgdGhpcy5zdGF0ZS55ZWFyc0NvbXBsZXRlZCA+PSBWSUNUT1JZX1lFQVJTKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID1cbiAgICAgICAgYFlvdSBmYWl0aGZ1bGx5IGdvdmVybmVkIEJpdGh5bmlhIGFuZCBSdW1lbGlhIGZvciAke1ZJQ1RPUllfWUVBUlN9IGZ1bGwgeWVhcnMgKDEzODBcdTIwMTMke3RoaXMuc3RhdGUueWVhcn0pLCBrZWVwaW5nIHRpbWFyIGhhcnZlc3RzIHN0cm9uZywgaW1wZXJpYWwgYnJpZGdlcyBvcGVuLCBhbmQgdGhlIEdhemkgZnJvbnRpZXIgc2VjdXJlIWA7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzZWFzb25BZHZhbmNlZCcsIHJlcG9ydCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcblxuICAgIC8vIDEwLiBBdXRvbWF0aWMgZWR1Y2F0aW9uYWwgcG9wLXVwcyBvbiBrZXkgc2Vhc29uYWwgdHJhbnNpdGlvbnNcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgaWYgKG5leHRCbGl6emFyZCkge1xuICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCd3aW50ZXJfYmxpenphcmQnKTtcbiAgICAgIH0gZWxzZSBpZiAobmV4dFNlYXNvbiA9PT0gJ1NwcmluZycgJiYgdGhpcy5zdGF0ZS55ZWFyID4gMTM4MCkge1xuICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdzcHJpbmdfcmVjb3ZlcnknKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gcmVwb3J0O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ29uY2VwdElkLCBMZWRnZXJUYWIgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVHV0b3JpYWxTdGVwIHtcbiAgdGl0bGU6IHN0cmluZztcbiAgYm9keTogc3RyaW5nO1xuICByZWFsV29ybGQ6IHN0cmluZztcbiAgdGFyZ2V0VGFiPzogTGVkZ2VyVGFiO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIENvbmNlcHREaWFsb2cge1xuICBpZDogQ29uY2VwdElkO1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIHJlYWxXb3JsZFRpdGxlOiBzdHJpbmc7XG4gIHJlYWxXb3JsZEJvZHk6IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBHbG9zc2FyeUVudHJ5IHtcbiAgdGVybTogc3RyaW5nO1xuICBwcm9udW5jaWF0aW9uOiBzdHJpbmc7XG4gIGRlZmluaXRpb246IHN0cmluZztcbiAgcmVhbFdvcmxkUGFyYWxsZWw6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIHRpdGxlOiAnV2VsY29tZSwgQmV5bGVyYmV5IChQcm92aW5jaWFsIEdvdmVybm9yKScsXG4gICAgYm9keTogJ0l0IGlzIFNwcmluZywgMTM4MC4gWW91IGFkbWluaXN0ZXIgQml0aHluaWEgYW5kIFJ1bWVsaWEuIFlvdXIgZ29hbCBpcyB0byBndWlkZSB0aGUgcHJvdmluY2UgdGhyb3VnaCA0IGZ1bGwgeWVhcnMgKDE2IHNlYXNvbnMpIHdpdGhvdXQgbGV0dGluZyBQZWFzYW50IE1vcmFsZSBvciBGcm9udGllciBTZWN1cml0eSBjb2xsYXBzZSBiZWxvdyAxNSUuJyxcbiAgICByZWFsV29ybGQ6ICdDaXZpYyBCdWRnZXRpbmc6IEp1c3QgbGlrZSBhIG1vZGVybiBnb3Zlcm5vciBvciBjaXR5IG1hbmFnZXIsIHlvdSBtdXN0IGJhbGFuY2UgcHVibGljIHJldmVudWUsIGluZnJhc3RydWN0dXJlIHVwa2VlcCwgZm9vZCBzZWN1cml0eSwgYW5kIHB1YmxpYyB0cnVzdC4nLFxuICAgIHRhcmdldFRhYjogJ3RheGVzJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnMS4gVmlsbGFnZSBUYXggQXNzZXNzbWVudHMgKFRpbWFycyknLFxuICAgIGJvZHk6ICdFYWNoIHZpbGxhZ2UgaXMgYSBub24taGVyZWRpdGFyeSB0aW1hciBsYW5kIGdyYW50LiBJbiB0aGUgVGF4ZXMgdGFiLCBzZXQgcmF0ZXMgdG8gTG93LCBCYWxhbmNlZCwgb3IgSGlnaC4gSGlnaCB0YXhlcyByYWlzZSBzaWx2ZXIgKGFrXHUwMEU3ZSkgcXVpY2tseSwgYnV0IG92ZXJ0YXhpbmcgaHVydHMgcGVhc2FudCBtb3JhbGUgYW5kIHNocmlua3MgZnV0dXJlIGhhcnZlc3RzLicsXG4gICAgcmVhbFdvcmxkOiAnU3VzdGFpbmFibGUgVGF4YXRpb246IFRheGluZyB0b28gaGVhdmlseSBjYW4gYnJpbmcgc2hvcnQtdGVybSBjYXNoIHdoaWxlIHNocmlua2luZyB0aGUgbG9jYWwgZWNvbm9teSBhbmQgZnV0dXJlIHRheCBiYXNlLicsXG4gICAgdGFyZ2V0VGFiOiAndGF4ZXMnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICcyLiBJbXBlcmlhbCBSb2FkcyAmIEJyaWRnZSBHdWlsZHMnLFxuICAgIGJvZHk6ICdPcGVuIHRoZSBSb2FkcyB0YWIgdG8gZGlzcGF0Y2ggQnJpZGdlLUJ1aWxkaW5nIEd1aWxkcyAoMiBjcmV3cyBwZXIgc2Vhc29uKS4gSW50YWN0IGJyaWRnZXMgYm9vc3QgcHJvdmluY2lhbCB0YXggY29sbGVjdGlvbiBhbmQgdHJhZGU7IHdhc2hlZC1vdXQgYnJpZGdlcyBib3R0bGVuZWNrIHlvdXIgaW5jb21lIScsXG4gICAgcmVhbFdvcmxkOiAnSW5mcmFzdHJ1Y3R1cmUgUk9JOiBNYWludGFpbmluZyByb2FkcyBhbmQgYnJpZGdlcyBjb3N0cyBtb25leSB1cCBmcm9udCwgYnV0IHBheXMgaXRzZWxmIGJhY2sgdGhyb3VnaCBzbW9vdGhlciB0cmFkZSBhbmQgaGlnaGVyIHRheCBlZmZpY2llbmN5LicsXG4gICAgdGFyZ2V0VGFiOiAncm9hZHMnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICczLiBGcm9udGllciBHYXJyaXNvbiBSb3RhdGlvbicsXG4gICAgYm9keTogJ1NpcGFoaSBjYXZhbHJ5IGd1YXJkIHRoZSBub3J0aGVybiBhbmQgd2VzdGVybiBtb3VudGFpbiBmb3J0cy4gRHV0eSBkcmFpbnMgdGhlaXIgcmVhZGluZXNzIGVhY2ggc2Vhc29uLiBVc2UgdGhlIEdhcnJpc29ucyB0YWIgdG8gcm90YXRlIGZyZXNoIHJpZGVycyBmcm9tIHJlc3RpbmcgdmlsbGFnZXMgc28gRnJvbnRpZXIgU2VjdXJpdHkgc3RheXMgc3Ryb25nLicsXG4gICAgcmVhbFdvcmxkOiAnV29ya2ZvcmNlIFJvdGF0aW9uOiBSb3RhdGluZyB0aXJlZCBjcmV3cyBwcmV2ZW50cyBidXJub3V0IGFuZCBrZWVwcyBlc3NlbnRpYWwgc2VydmljZXMgcmVsaWFibGUgZHVyaW5nIGVtZXJnZW5jaWVzLicsXG4gICAgdGFyZ2V0VGFiOiAnZ2Fycmlzb25zJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnNC4gV2ludGVyIEJsaXp6YXJkcyAmIEdyYW5hcnkgUmF0aW9ucycsXG4gICAgYm9keTogJ1ByZXBhcmUgZm9yIFdpbnRlciEgQmxpenphcmRzIGZyZWV6ZSByb2FkIHJlcGFpcnMgYW5kIGRvdWJsZSBmb29kIGRlbWFuZC4gSW4gdGhlIEdyYW5hcnkgdGFiLCB5b3UgY2FuIHJhdGlvbiBQZWFzYW50cyBhbmQgU2lwYWhpIHNlcGFyYXRlbHlcdTIwMTRkaXNjaXBsaW5lZCBTaXBhaGkgYWNjZXB0IExlYW4gcmF0aW9ucyBvdXQgb2YgbG95YWx0eSwgd2hpbGUgcGVhc2FudHMgbmVlZCBzdGVhZHkgZm9vZCB0byBwbGFudCBpbiBTcHJpbmcuJyxcbiAgICByZWFsV29ybGQ6ICdFbWVyZ2VuY3kgUmVzb3VyY2UgQWxsb2NhdGlvbjogRHVyaW5nIHNob3J0YWdlcywgcGxhbm5lcnMgcHJpb3JpdGl6ZSBlc3NlbnRpYWwgcHJvZHVjZXJzIGFuZCBsZWFuIG9uIGRpc2NpcGxpbmVkIHB1YmxpYyBzZXJ2aWNlcy4nLFxuICAgIHRhcmdldFRhYjogJ2dyYW5hcnknLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfUE9QVVBTOiBSZWNvcmQ8Q29uY2VwdElkLCBDb25jZXB0RGlhbG9nPiA9IHtcbiAgdGltYXJfdGF4OiB7XG4gICAgaWQ6ICd0aW1hcl90YXgnLFxuICAgIHRpdGxlOiAnVGltYXIgTGFuZCBHcmFudHMgJiBUYXggQXNzZXNzbWVudHMnLFxuICAgIGJvZHk6ICdVbmRlciB0aGUgZWFybHkgT3R0b21hbiB0aW1hciBzeXN0ZW0sIGxhbmQgYmVsb25nZWQgdG8gdGhlIHN0YXRlIHJhdGhlciB0aGFuIGhlcmVkaXRhcnkgbm9ibGVzLiBBZG1pbmlzdHJhdG9ycyBjb2xsZWN0ZWQgdmlsbGFnZSB0YXhlcyAoaW4gc2lsdmVyIGFrXHUwMEU3ZSkgdG8gZnVuZCBwcm92aW5jaWFsIHNpcGFoaSBjYXZhbHJ5IGFuZCBwdWJsaWMgd29ya3MuIFB1c2hpbmcgdGF4ZXMgdG8gSGlnaCB5aWVsZHMgZXh0cmEgc2lsdmVyIG5vdywgYnV0IGxvd2VycyBwZWFzYW50IG1vcmFsZSBhbmQgcmVkdWNlcyBuZXh0IHNlYXNvblx1MjAxOXMgaGFydmVzdC4nLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBTdXN0YWluYWJsZSBUYXhhdGlvbicsXG4gICAgcmVhbFdvcmxkQm9keTogJ1B1YmxpYyBidWRnZXRzIHdvcmsgYmVzdCB3aGVuIHRheCByYXRlcyBsZWF2ZSBmYW1pbGllcyBhbmQgZmFybWVycyBlbm91Z2ggc3VycGx1cyB0byByZWludmVzdCBpbiB0aGVpciBuZXh0IHNlYXNvblx1MjAxOXMgd29yay4nLFxuICB9LFxuICByb2Fkc19yb2k6IHtcbiAgICBpZDogJ3JvYWRzX3JvaScsXG4gICAgdGl0bGU6ICdJbXBlcmlhbCBSb2FkcyAmIEJyaWRnZS1CdWlsZGluZyBHdWlsZHMnLFxuICAgIGJvZHk6ICdCcmlkZ2UtYnVpbGRpbmcgZ3VpbGRzIChrXHUwMEY2cHJcdTAwRkNjXHUwMEZDKSBrZXB0IHJpdmVycyBhbmQgbW91bnRhaW4gcGFzc2VzIGNyb3NzYWJsZSBmb3IgbWVyY2hhbnRzIGFuZCB0YXggY29sbGVjdG9ycy4gRXZlcnkgaW50YWN0IHJvYWQgYm9vc3RzIHlvdXIgcHJvdmluY2lhbCB0YXggZWZmaWNpZW5jeSwgd2hpbGUgd2FzaGVkLW91dCBicmlkZ2VzIGJvdHRsZW5lY2sgcmV2ZW51ZSBmcm9tIGNvbm5lY3RlZCB2aWxsYWdlcy4nLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBJbmZyYXN0cnVjdHVyZSBSZXR1cm4gb24gSW52ZXN0bWVudCAoUk9JKScsXG4gICAgcmVhbFdvcmxkQm9keTogJ1NwZW5kaW5nIGZ1bmRzIHRvIHJlcGFpciByb2FkcyBhbmQgYnJpZGdlcyBpcyBhbiBpbnZlc3RtZW50OiBpdCBjb3N0cyBtb25leSB0b2RheSBzbyBjb21tZXJjZSBhbmQgcHVibGljIHJldmVudWUgc3RheSBzdHJvbmcgdG9tb3Jyb3cuJyxcbiAgfSxcbiAgZ2Fycmlzb25fcm90YXRpb246IHtcbiAgICBpZDogJ2dhcnJpc29uX3JvdGF0aW9uJyxcbiAgICB0aXRsZTogJ0dhemkgRnJvbnRpZXIgR2Fycmlzb25zICYgU2lwYWhpIFJvdGF0aW9uJyxcbiAgICBib2R5OiAnRnJvbnRpZXIgcG9zdHMgYWxvbmcgdGhlIEJhbGthbiBhbmQgUmhvZG9wZSBwYXNzZXMgZGVmZW5kIHRoZSBwcm92aW5jZS4gU29sZGllcnMgc3RhdGlvbmVkIG9uIHRoZSBmcm9udGllciBsb3NlIHJlYWRpbmVzcyBldmVyeSBzZWFzb24uIFJvdGF0aW5nIHRoZW0gd2l0aCByZXN0ZWQgc2lwYWhpIGNhdmFscnkgZnJvbSB0aGUgdmlsbGFnZXMgcmVzdG9yZXMgcmVhZGluZXNzIHRvIDEwMCUgYW5kIHNlY3VyZXMgdGhlIGJvcmRlci4nLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBTaGlmdCBTY2hlZHVsaW5nICYgQnVybm91dCBQcmV2ZW50aW9uJyxcbiAgICByZWFsV29ybGRCb2R5OiAnRW1lcmdlbmN5IHJlc3BvbmRlcnMgYW5kIHRlYW1zIHBlcmZvcm0gYmVzdCB3aGVuIGxlYWRlcnMgYnVkZ2V0IGZvciByZWd1bGFyIHNoaWZ0IHJvdGF0aW9ucyBiZWZvcmUgZXhoYXVzdGlvbiBjYXVzZXMgYSBjcmlzaXMuJyxcbiAgfSxcbiAgd2ludGVyX2JsaXp6YXJkOiB7XG4gICAgaWQ6ICd3aW50ZXJfYmxpenphcmQnLFxuICAgIHRpdGxlOiAnV2ludGVyIEJsaXp6YXJkIFN0cmlrZXMgUnVtZWxpYSEnLFxuICAgIGJvZHk6ICdIZWF2eSBzbm93cyBhbmQgZnJvemVuIHJpdmVycyBoYXZlIHN0YWxsZWQgYWxsIGJyaWRnZS1idWlsZGluZyBndWlsZCByZXBhaXJzIGZvciB0aGUgd2ludGVyLCBhbmQgZm9vZCBkZW1hbmQgZnJvbSB0aGUgSW1wZXJpYWwgR3JhbmFyeSBoYXMgc3VyZ2VkLiBBZGp1c3QgUGVhc2FudCBhbmQgU2lwYWhpIHJhdGlvbnMgaW4gdGhlIEdyYW5hcnkgdGFiXHUyMDE0ZGlzY2lwbGluZWQgc2lwYWhpIHNvbGRpZXJzIGFjY2VwdCBMZWFuIHJhdGlvbnMgb3V0IG9mIGxveWFsdHkgdG8gdGhlIHN0YXRlLCBoZWxwaW5nIHlvdSBrZWVwIHBlYXNhbnRzIGZlZCEnLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBFbWVyZ2VuY3kgUmF0aW9uaW5nICYgUmVzaWxpZW5jZScsXG4gICAgcmVhbFdvcmxkQm9keTogJ1doZW4gc3Rvcm1zIGRpc3J1cHQgc3VwcGx5IGNoYWlucywgcmVzZXJ2ZSBwbGFubmluZyBhbmQgZmFpciByYXRpb25pbmcgcHJvdGVjdCB2dWxuZXJhYmxlIGNvbW11bml0aWVzIHVudGlsIHRyYWRlIHJlb3BlbnMuJyxcbiAgfSxcbiAgc3ByaW5nX3JlY292ZXJ5OiB7XG4gICAgaWQ6ICdzcHJpbmdfcmVjb3ZlcnknLFxuICAgIHRpdGxlOiAnU3ByaW5nIFRoYXcgJiBUcmFkZSBSb3V0ZSBSZWNvdmVyeScsXG4gICAgYm9keTogJ1dpbnRlciBzbm93bWVsdCBoYXMgd2FzaGVkIG91dCB3ZWFrZW5lZCBicmlkZ2VzIGFuZCByb2FkcywgYm90dGxlbmVja2luZyBwcm92aW5jaWFsIHRheCBjb2xsZWN0aW9uLiBQcmlvcml0aXplIGRpc3BhdGNoaW5nIHlvdXIgQnJpZGdlLUJ1aWxkaW5nIEd1aWxkcyB0aGlzIFNwcmluZ1x1MjAxNHJlc3RvcmluZyB3YXNoZWQtb3V0IHRyYWRlIHJvdXRlcyB1bmxvY2tzIGEgU3ByaW5nIFJlY292ZXJ5IFRyYWRlIFN1cmdlIScsXG4gICAgcmVhbFdvcmxkVGl0bGU6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IFBvc3QtRGlzYXN0ZXIgSW5mcmFzdHJ1Y3R1cmUgUHJpb3JpdHknLFxuICAgIHJlYWxXb3JsZEJvZHk6ICdBZnRlciBzZXZlcmUgd2VhdGhlciwgZml4aW5nIGtleSB0cmFuc3BvcnQgYXJ0ZXJpZXMgZmlyc3QgcmVzdG9yZXMgbG9jYWwgbWFya2V0cyBhbmQgc3VwcGxpZXMgZmFyIGZhc3RlciB0aGFuIHdhaXRpbmcuJyxcbiAgfSxcbiAgZ3JhbmFyeV9yYXRpb25pbmc6IHtcbiAgICBpZDogJ2dyYW5hcnlfcmF0aW9uaW5nJyxcbiAgICB0aXRsZTogJ0ltcGVyaWFsIEdyYW5hcnkgJiBTZXBhcmF0ZSBSYXRpb25pbmcnLFxuICAgIGJvZHk6ICdTdW1tZXIgYW5kIEF1dHVtbiBoYXJ2ZXN0cyBmaWxsIHlvdXIgcHJvdmluY2lhbCBncmFuYXJ5LCB3aGlsZSBldmVyeSBzZWFzb24gY29uc3VtZXMgZ3JhaW4uIFNldHRpbmcgUGVhc2FudHMgdG8gRnVsbCByYXRpb25zIGJvb3N0cyBtb3JhbGUgYW5kIHBsYW50aW5nLCB3aGlsZSBMZWFuIHJhdGlvbnMgcmlzayB1bnJlc3QuIERpc2NpcGxpbmVkIFNpcGFoaSBjYXZhbHJ5IGFjY2VwdCBMZWFuIHJhdGlvbnMgd2l0aCBtaW5pbWFsIHBlbmFsdHkgZHVyaW5nIGxlYW4gd2ludGVycy4nLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBTdXBwbHkgQnVmZmVyIE1hbmFnZW1lbnQnLFxuICAgIHJlYWxXb3JsZEJvZHk6ICdTYXZpbmcgc3VycGx1cyByZXNvdXJjZXMgZHVyaW5nIGFidW5kYW50IHBlcmlvZHMgY3JlYXRlcyBhIHNhZmV0eSBidWZmZXIgdGhhdCBjYXJyaWVzIGEgY29tbXVuaXR5IHRocm91Z2ggcHJlZGljdGFibGUgc2Vhc29uYWwgbG93cy4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZX0VOVFJJRVM6IEdsb3NzYXJ5RW50cnlbXSA9IFtcbiAge1xuICAgIHRlcm06ICdCZXlsZXJiZXknLFxuICAgIHByb251bmNpYXRpb246ICdCQVktbGVyLWJheScsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSBQcm92aW5jaWFsIEdvdmVybm9yLUdlbmVyYWwgd2hvIG92ZXJzYXcgcmVnaW9uYWwgYWRtaW5pc3RyYXRpb24sIHRheCByZWdpc3RlcnMsIHJvYWRzLCBhbmQgcHJvdmluY2lhbCBjYXZhbHJ5LicsXG4gICAgcmVhbFdvcmxkUGFyYWxsZWw6ICdSZWFsLVdvcmxkIExpbms6IFNpbWlsYXIgdG8gYSBzdGF0ZSBnb3Zlcm5vciBvciByZWdpb25hbCBvcGVyYXRpb25zIGRpcmVjdG9yIG1hbmFnaW5nIGEgbXVsdGktZGVwYXJ0bWVudCBidWRnZXQuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdUaW1hcicsXG4gICAgcHJvbnVuY2lhdGlvbjogJ3RlZS1NQVInLFxuICAgIGRlZmluaXRpb246ICdBIG5vbi1oZXJlZGl0YXJ5IHN0YXRlIGxhbmQgZ3JhbnQgd2hvc2UgbG9jYWwgdGF4IHJldmVudWUgZnVuZGVkIGEgY2F2YWxyeW1hbiAoc2lwYWhpKSBhbmQgcHJvdmluY2lhbCB1cGtlZXAgaW5zdGVhZCBvZiBjcmVhdGluZyBwcml2YXRlIGZldWRhbCBlc3RhdGVzLicsXG4gICAgcmVhbFdvcmxkUGFyYWxsZWw6ICdSZWFsLVdvcmxkIExpbms6IERlZGljYXRlZCBwdWJsaWMgcmV2ZW51ZSBzdHJlYW1zIGVhcm1hcmtlZCB0byBmdW5kIHNwZWNpZmljIGNpdmljIHNlcnZpY2VzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnU2lwYWhpJyxcbiAgICBwcm9udW5jaWF0aW9uOiAnc2VlLVBBSC1oZWUnLFxuICAgIGRlZmluaXRpb246ICdEaXNjaXBsaW5lZCBwcm92aW5jaWFsIGFybW9yZWQgY2F2YWxyeSBzdXBwb3J0ZWQgYnkgdGltYXIgcmV2ZW51ZXMsIGV4cGVjdGVkIHRvIHNlcnZlIGxveWFsbHkgb24gZnJvbnRpZXIgcGF0cm9scyBhbmQgZW5kdXJlIGxlYW4gd2ludGVyIHJhdGlvbnMgd2hlbiBuZWVkZWQuJyxcbiAgICByZWFsV29ybGRQYXJhbGxlbDogJ1JlYWwtV29ybGQgTGluazogVHJhaW5lZCBwdWJsaWMtc2VydmljZSBjb3JwcyBmdW5kZWQgYnkgbG9jYWwgdGF4ZXMgcmF0aGVyIHRoYW4gcHJpdmF0ZSBtZXJjZW5hcmllcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0dhemkgRnJvbnRpZXInLFxuICAgIHByb251bmNpYXRpb246ICdHQUgtemVlJyxcbiAgICBkZWZpbml0aW9uOiAnVGhlIGFjdGl2ZSBib3JkZXJsYW5kIG1hcmNoZXMgb2YgUnVtZWxpYSB3aGVyZSBmcm9udGllciBmb3J0cyBndWFyZGVkIG1vdW50YWluIHBhc3NlcywgdHJhZGUgY3Jvc3NpbmdzLCBhbmQgZmFybWluZyB2YWxsZXlzLicsXG4gICAgcmVhbFdvcmxkUGFyYWxsZWw6ICdSZWFsLVdvcmxkIExpbms6IFJlZ2lvbmFsIHNlY3VyaXR5IGFuZCBib3JkZXIgaW5mcmFzdHJ1Y3R1cmUgcHJvdGVjdGluZyB0cmFkZSBjb3JyaWRvcnMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdBa1x1MDBFN2UnLFxuICAgIHByb251bmNpYXRpb246ICdhaGstQ0hFSCcsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSBzdGFuZGFyZCBzaWx2ZXIgY29pbiB1c2VkIGluIGVhcmx5IE90dG9tYW4gdGF4IHJlZ2lzdGVycyB0byBwYXkgYnJpZGdlIGd1aWxkcywgZ2Fycmlzb24gc3RpcGVuZHMsIGFuZCBlbWVyZ2VuY3kgZ3JhaW4gcHVyY2hhc2VzLicsXG4gICAgcmVhbFdvcmxkUGFyYWxsZWw6ICdSZWFsLVdvcmxkIExpbms6IE11bmljaXBhbCBjdXJyZW5jeSBhbmQgdHJlYXN1cnkgY2FzaCBmbG93LicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnVGF4IEFzc2Vzc21lbnQnLFxuICAgIHByb251bmNpYXRpb246ICd0YWtzIHVoLVNFU1MtbWVudCcsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSBvZmZpY2lhbCByZWdpc3RlciBzZXR0aW5nIGhvdyBtdWNoIGVhY2ggdmlsbGFnZSBjb250cmlidXRlcy4gQmFsYW5jZWQgdGF4ZXMgc3VzdGFpbiBib3RoIHRoZSB0cmVhc3VyeSBhbmQgcGVhc2FudCBoYXJ2ZXN0cy4nLFxuICAgIHJlYWxXb3JsZFBhcmFsbGVsOiAnUmVhbC1Xb3JsZCBMaW5rOiBGaXNjYWwgcG9saWN5IGJhbGFuY2luZyBwdWJsaWMgcmV2ZW51ZSBhZ2FpbnN0IGhvdXNlaG9sZCBwcm9zcGVyaXR5LicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnQnJpZGdlLUJ1aWxkaW5nIEd1aWxkIChLXHUwMEY2cHJcdTAwRkNjXHUwMEZDKScsXG4gICAgcHJvbnVuY2lhdGlvbjogJ2t1aC1wcnUtSk9PJyxcbiAgICBkZWZpbml0aW9uOiAnU3BlY2lhbGl6ZWQgY3JhZnRzbWVuIGFuZCBlbmdpbmVlcnMgdGFza2VkIHdpdGggbWFpbnRhaW5pbmcgc3RvbmUgYXJjaGVzLCByaXZlciBjcm9zc2luZ3MsIGFuZCBpbXBlcmlhbCBoaWdod2F5cy4nLFxuICAgIHJlYWxXb3JsZFBhcmFsbGVsOiAnUmVhbC1Xb3JsZCBMaW5rOiBQdWJsaWMgd29ya3MgYW5kIGNpdmlsIGVuZ2luZWVyaW5nIGRlcGFydG1lbnRzIG1haW50YWluaW5nIHRyYW5zcG9ydCBST0kuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdJbXBlcmlhbCBHcmFuYXJ5JyxcbiAgICBwcm9udW5jaWF0aW9uOiAnR1JBTi11aC1yZWUnLFxuICAgIGRlZmluaXRpb246ICdDZW50cmFsIHByb3ZpbmNpYWwgZ3JhaW4gc3RvcmVob3VzZXMgZmlsbGVkIGR1cmluZyBTdW1tZXIgYW5kIEF1dHVtbiBoYXJ2ZXN0cyB0byBmZWVkIHZpbGxhZ2VzIGFuZCBnYXJyaXNvbnMgdGhyb3VnaCBoYXJzaCB3aW50ZXJzLicsXG4gICAgcmVhbFdvcmxkUGFyYWxsZWw6ICdSZWFsLVdvcmxkIExpbms6IFN0cmF0ZWdpYyBlbWVyZ2VuY3kgcmVzZXJ2ZXMgYW5kIHNlYXNvbmFsIGludmVudG9yeSBwbGFubmluZy4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgeyBBdWRpb0NvbnRyb2xsZXIgfSBmcm9tICcuLi9hdWRpby9BdWRpb0NvbnRyb2xsZXInO1xuaW1wb3J0IHsgQ09OQ0VQVF9QT1BVUFMsIEdMT1NTQVJZX0VOVFJJRVMsIFRVVE9SSUFMX1NURVBTIH0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHtcbiAgR1JBSU5fUFVSQ0hBU0VfQU1PVU5ULFxuICBHUkFJTl9QVVJDSEFTRV9DT1NULFxuICBST1RBVElPTl9DT1NULFxuICBSdW1lbGlhU2ltdWxhdGlvbixcbiAgVklDVE9SWV9ZRUFSUyxcbiAgZ2V0Um9hZFJlcGFpckNvc3QsXG59IGZyb20gJy4uL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IENvbmNlcHRJZCwgTGVkZ2VyVGFiLCBSYXRpb25MZXZlbCwgU2Vhc29uUmVwb3J0LCBUYXhMZXZlbCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIExlZGdlclVJIHtcbiAgcHJpdmF0ZSBzaW06IFJ1bWVsaWFTaW11bGF0aW9uO1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb0NvbnRyb2xsZXI7XG4gIHByaXZhdGUgb25SZXN0YXJ0TmV3OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgYWN0aXZlVGFiOiBMZWRnZXJUYWIgPSAndGF4ZXMnO1xuICBwcml2YXRlIGhpZ2hsaWdodGVkSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxlZGdlckNvbGxhcHNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHR1dG9yaWFsU3RlcEluZGV4ID0gMDtcbiAgcHJpdmF0ZSB0dXRvcmlhbE9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSBjb25jZXB0UXVldWU6IENvbmNlcHRJZFtdID0gW107XG4gIHByaXZhdGUgYWN0aXZlQ29uY2VwdDogQ29uY2VwdElkIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNvbnRpbnVlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb250aW51ZS1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVGl0bGVHbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGl0bGUtZ2xvc3NhcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICBwcml2YXRlIGJvdHRvbUFyZWEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWFyZWEnKSE7XG4gIHByaXZhdGUgaHVkU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZWFzb24nKSE7XG4gIHByaXZhdGUgaHVkVHJlYXN1cnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRyZWFzdXJ5JykhO1xuICBwcml2YXRlIGh1ZEdyYW5hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWdyYW5hcnknKSE7XG4gIHByaXZhdGUgaHVkTW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1tb3JhbGUnKSE7XG4gIHByaXZhdGUgaHVkU2VjdXJpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlY3VyaXR5JykhO1xuICBwcml2YXRlIGJ0bkdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGNocm9uaWNsZUJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaHJvbmljbGUtYmFubmVyJykhO1xuICBwcml2YXRlIGNocm9uaWNsZVRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hyb25pY2xlLXRleHQnKSE7XG4gIHByaXZhdGUgYnRuRGlzbWlzc0Nocm9uaWNsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGlzbWlzcy1jaHJvbmljbGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGxlZGdlclBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1wYW5lbCcpITtcbiAgcHJpdmF0ZSBidG5Ub2dnbGVMZWRnZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS1sZWRnZXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBsZWRnZXJCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1ib2R5JykhO1xuICBwcml2YXRlIGxlZGdlckZvcmVjYXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1mb3JlY2FzdCcpITtcbiAgcHJpdmF0ZSBidG5BZHZhbmNlU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hZHZhbmNlLXNlYXNvbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRhYkJ1dHRvbnMgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcubGVkZ2VyLXRhYicpKTtcblxuICBwcml2YXRlIHR1dG9yaWFsQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1jYXJkJykhO1xuICBwcml2YXRlIHR1dG9yaWFsU3RlcExhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLXN0ZXAtbGFiZWwnKSE7XG4gIHByaXZhdGUgdHV0b3JpYWxUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC10aXRsZScpITtcbiAgcHJpdmF0ZSB0dXRvcmlhbEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtYm9keScpITtcbiAgcHJpdmF0ZSB0dXRvcmlhbFJlYWx3b3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1yZWFsd29ybGQnKSE7XG4gIHByaXZhdGUgYnRuVHV0b3JpYWxTa2lwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXRvcmlhbC1za2lwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVHV0b3JpYWxQcmV2ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXRvcmlhbC1wcmV2JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVHV0b3JpYWxOZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXRvcmlhbC1uZXh0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBjb25jZXB0TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBjb25jZXB0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC10aXRsZScpITtcbiAgcHJpdmF0ZSBjb25jZXB0Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWJvZHknKSE7XG4gIHByaXZhdGUgY29uY2VwdFJlYWx3b3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXJlYWx3b3JsZCcpITtcbiAgcHJpdmF0ZSBidG5Db25jZXB0T2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbmNlcHQtb2snKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGdsb3NzYXJ5TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbW9kYWwnKSE7XG4gIHByaXZhdGUgZ2xvc3NhcnlCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWJvZHknKSE7XG4gIHByaXZhdGUgYnRuQ2xvc2VHbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZ2xvc3NhcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5DbG9zZUdsb3NzYXJ5Qm90dG9tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1nbG9zc2FyeS1ib3R0b20nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3VtbWFyeScpITtcbiAgcHJpdmF0ZSBlbmRTdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3RhdHMnKSE7XG4gIHByaXZhdGUgYnRuRW5kRW5kbGVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZW5kLWVuZGxlc3MnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5FbmRSZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmQtcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogUnVtZWxpYVNpbXVsYXRpb24sIGF1ZGlvOiBBdWRpb0NvbnRyb2xsZXIsIG9uUmVzdGFydE5ldzogKCkgPT4gdm9pZCkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLm9uUmVzdGFydE5ldyA9IG9uUmVzdGFydE5ldztcblxuICAgIHRoaXMucG9wdWxhdGVHbG9zc2FyeSgpO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMuc3luY011dGVCdXR0b24oKTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoKSA9PiB0aGlzLnJlbmRlcigpKTtcbiAgICB0aGlzLnNpbS5vbignc2Vhc29uQWR2YW5jZWQnLCAocmVwb3J0OiBTZWFzb25SZXBvcnQpID0+IHRoaXMuc2hvd0Nocm9uaWNsZShyZXBvcnQpKTtcbiAgICB0aGlzLnNpbS5vbignY29uY2VwdFRyaWdnZXJlZCcsIChjb25jZXB0SWQ6IENvbmNlcHRJZCkgPT4gdGhpcy5lbnF1ZXVlQ29uY2VwdChjb25jZXB0SWQpKTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0SGFzU2F2ZWRSdW4oaGFzU2F2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuQ29udGludWUuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWhhc1NhdmUpO1xuICB9XG5cbiAgcHVibGljIGZvY3VzRW50aXR5RnJvbU1hcChraW5kOiAndmlsbGFnZScgfCAncm9hZCcgfCAnZ2Fycmlzb24nLCBpZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5UXVpbGwoKTtcbiAgICB0aGlzLmhpZ2hsaWdodGVkSWQgPSBpZDtcbiAgICB0aGlzLmFjdGl2ZVRhYiA9IGtpbmQgPT09ICd2aWxsYWdlJyA/ICd0YXhlcycgOiBraW5kID09PSAncm9hZCcgPyAncm9hZHMnIDogJ2dhcnJpc29ucyc7XG4gICAgdGhpcy5sZWRnZXJDb2xsYXBzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmxlZGdlclBhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ2NvbGxhcHNlZCcpO1xuICAgIHRoaXMuYnRuVG9nZ2xlTGVkZ2VyLnRleHRDb250ZW50ID0gJ0hpZGUnO1xuICAgIHRoaXMucmVuZGVyKCk7XG5cbiAgICBpZiAoa2luZCA9PT0gJ3JvYWQnKSB0aGlzLnNpbS50cmlnZ2VyQ29uY2VwdCgncm9hZHNfcm9pJyk7XG4gICAgaWYgKGtpbmQgPT09ICdnYXJyaXNvbicpIHRoaXMuc2ltLnRyaWdnZXJDb25jZXB0KCdnYXJyaXNvbl9yb3RhdGlvbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZWFzb24oKTtcbiAgICAgIHRoaXMub25SZXN0YXJ0TmV3KCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIHRoaXMub3BlblR1dG9yaWFsSWZOZWVkZWQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ29udGludWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgICAgdGhpcy5zaW0ucmVzdW1lU2F2ZWRHYW1lKCk7XG4gICAgICB0aGlzLm9wZW5UdXRvcmlhbElmTmVlZGVkKCk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBvcGVuR2xvc3NhcnkgPSAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH07XG4gICAgY29uc3QgY2xvc2VHbG9zc2FyeSA9ICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVF1aWxsKCk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfTtcbiAgICB0aGlzLmJ0bkdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb3Blbkdsb3NzYXJ5KTtcbiAgICB0aGlzLmJ0blRpdGxlR2xvc3NhcnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvcGVuR2xvc3NhcnkpO1xuICAgIHRoaXMuYnRuQ2xvc2VHbG9zc2FyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGNsb3NlR2xvc3NhcnkpO1xuICAgIHRoaXMuYnRuQ2xvc2VHbG9zc2FyeUJvdHRvbS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGNsb3NlR2xvc3NhcnkpO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnN5bmNNdXRlQnV0dG9uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkRpc21pc3NDaHJvbmljbGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgICAgdGhpcy5jaHJvbmljbGVCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blRvZ2dsZUxlZGdlci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVF1aWxsKCk7XG4gICAgICB0aGlzLmxlZGdlckNvbGxhcHNlZCA9ICF0aGlzLmxlZGdlckNvbGxhcHNlZDtcbiAgICAgIHRoaXMubGVkZ2VyUGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgnY29sbGFwc2VkJywgdGhpcy5sZWRnZXJDb2xsYXBzZWQpO1xuICAgICAgdGhpcy5idG5Ub2dnbGVMZWRnZXIudGV4dENvbnRlbnQgPSB0aGlzLmxlZGdlckNvbGxhcHNlZCA/ICdPcGVuJyA6ICdIaWRlJztcbiAgICB9KTtcblxuICAgIGZvciAoY29uc3QgdGFiQnRuIG9mIHRoaXMudGFiQnV0dG9ucykge1xuICAgICAgdGFiQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB0YWIgPSB0YWJCdG4uZGF0YXNldC50YWIgYXMgTGVkZ2VyVGFiO1xuICAgICAgICBpZiAoIXRhYikgcmV0dXJuO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgICAgICB0aGlzLmFjdGl2ZVRhYiA9IHRhYjtcbiAgICAgICAgdGhpcy5oaWdobGlnaHRlZElkID0gbnVsbDtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuYnRuQWR2YW5jZVNlYXNvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IHJlcG9ydCA9IHRoaXMuc2ltLmFkdmFuY2VTZWFzb24oKTtcbiAgICAgIGlmIChyZXBvcnQpIHtcbiAgICAgICAgaWYgKHJlcG9ydC5ibGl6emFyZEFjdGl2ZSkge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUJsaXp6YXJkKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Vhc29uKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFR1dG9yaWFsIG5hdmlnYXRpb25cbiAgICB0aGlzLmJ0blR1dG9yaWFsU2tpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVF1aWxsKCk7XG4gICAgICB0aGlzLmNsb3NlVHV0b3JpYWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0blR1dG9yaWFsUHJldi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVF1aWxsKCk7XG4gICAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXBJbmRleCA+IDApIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCAtPSAxO1xuICAgICAgICB0aGlzLnJlbmRlclR1dG9yaWFsKCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgdGhpcy5idG5UdXRvcmlhbE5leHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwSW5kZXggPCBUVVRPUklBTF9TVEVQUy5sZW5ndGggLSAxKSB7XG4gICAgICAgIHRoaXMudHV0b3JpYWxTdGVwSW5kZXggKz0gMTtcbiAgICAgICAgdGhpcy5yZW5kZXJUdXRvcmlhbCgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jbG9zZVR1dG9yaWFsKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBDb25jZXB0IHBvcC11cCBkaXNtaXNzYWxcbiAgICB0aGlzLmJ0bkNvbmNlcHRPay5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVF1aWxsKCk7XG4gICAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBudWxsO1xuICAgICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnB1bXBDb25jZXB0UXVldWUoKTtcbiAgICB9KTtcblxuICAgIC8vIEVuZC1vZi1ydW4gYnV0dG9uc1xuICAgIHRoaXMuYnRuRW5kRW5kbGVzcy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNlYXNvbigpO1xuICAgICAgdGhpcy5zaW0uY29udGludWVFbmRsZXNzKCk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5FbmRSZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Vhc29uKCk7XG4gICAgICB0aGlzLm9uUmVzdGFydE5ldygpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNNdXRlQnV0dG9uKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gIH1cblxuICBwcml2YXRlIG9wZW5UdXRvcmlhbElmTmVlZGVkKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zaW0uc3RhdGUudHV0b3JpYWxDb21wbGV0ZWQpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwSW5kZXggPSAwO1xuICAgICAgdGhpcy50dXRvcmlhbE9wZW4gPSB0cnVlO1xuICAgICAgdGhpcy5yZW5kZXJUdXRvcmlhbCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2xvc2VUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsT3BlbiA9IGZhbHNlO1xuICAgIHRoaXMudHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2ltLm1hcmtUdXRvcmlhbENvbXBsZXRlZCgpO1xuICAgIHRoaXMucHVtcENvbmNlcHRRdWV1ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudHV0b3JpYWxPcGVuIHx8IHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxTdGVwSW5kZXhdO1xuICAgIHRoaXMudHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwTGFiZWwudGV4dENvbnRlbnQgPSBgSW50ZXJhY3RpdmUgR3VpZGUgXHUwMEI3IFN0ZXAgJHt0aGlzLnR1dG9yaWFsU3RlcEluZGV4ICsgMX0gb2YgJHtUVVRPUklBTF9TVEVQUy5sZW5ndGh9YDtcbiAgICB0aGlzLnR1dG9yaWFsVGl0bGUudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgIHRoaXMudHV0b3JpYWxCb2R5LnRleHRDb250ZW50ID0gc3RlcC5ib2R5O1xuICAgIHRoaXMudHV0b3JpYWxSZWFsd29ybGQuaW5uZXJIVE1MID0gYDxzdHJvbmc+UmVhbC1Xb3JsZCBTa2lsbDwvc3Ryb25nPiR7c3RlcC5yZWFsV29ybGR9YDtcbiAgICB0aGlzLmJ0blR1dG9yaWFsUHJldi5kaXNhYmxlZCA9IHRoaXMudHV0b3JpYWxTdGVwSW5kZXggPT09IDA7XG4gICAgdGhpcy5idG5UdXRvcmlhbE5leHQudGV4dENvbnRlbnQgPVxuICAgICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9PT0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMSA/ICdTdGFydCBHb3Zlcm5pbmcnIDogJ05leHQgU3RlcCc7XG5cbiAgICBpZiAoc3RlcC50YXJnZXRUYWIgJiYgdGhpcy5hY3RpdmVUYWIgIT09IHN0ZXAudGFyZ2V0VGFiKSB7XG4gICAgICB0aGlzLmFjdGl2ZVRhYiA9IHN0ZXAudGFyZ2V0VGFiO1xuICAgICAgdGhpcy5yZW5kZXJMZWRnZXJDb250ZW50KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBlbnF1ZXVlQ29uY2VwdChjb25jZXB0SWQ6IENvbmNlcHRJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmFjdGl2ZUNvbmNlcHQgPT09IGNvbmNlcHRJZCB8fCB0aGlzLmNvbmNlcHRRdWV1ZS5pbmNsdWRlcyhjb25jZXB0SWQpKSByZXR1cm47XG4gICAgdGhpcy5jb25jZXB0UXVldWUucHVzaChjb25jZXB0SWQpO1xuICAgIHRoaXMucHVtcENvbmNlcHRRdWV1ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwdW1wQ29uY2VwdFF1ZXVlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnR1dG9yaWFsT3BlbiB8fCB0aGlzLmFjdGl2ZUNvbmNlcHQgfHwgdGhpcy5jb25jZXB0UXVldWUubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBjb25zdCBuZXh0SWQgPSB0aGlzLmNvbmNlcHRRdWV1ZS5zaGlmdCgpITtcbiAgICBjb25zdCBkaWFsb2cgPSBDT05DRVBUX1BPUFVQU1tuZXh0SWRdO1xuICAgIGlmICghZGlhbG9nKSByZXR1cm47XG5cbiAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBuZXh0SWQ7XG4gICAgdGhpcy5jb25jZXB0VGl0bGUudGV4dENvbnRlbnQgPSBkaWFsb2cudGl0bGU7XG4gICAgdGhpcy5jb25jZXB0Qm9keS50ZXh0Q29udGVudCA9IGRpYWxvZy5ib2R5O1xuICAgIHRoaXMuY29uY2VwdFJlYWx3b3JsZC5pbm5lckhUTUwgPSBgPHN0cm9uZz4ke2RpYWxvZy5yZWFsV29ybGRUaXRsZX08L3N0cm9uZz4ke2RpYWxvZy5yZWFsV29ybGRCb2R5fWA7XG4gICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5hdWRpby5wbGF5QWxlcnQoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0Nocm9uaWNsZShyZXBvcnQ6IFNlYXNvblJlcG9ydCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5jaHJvbmljbGVCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuY2hyb25pY2xlQmFubmVyLmNsYXNzTGlzdC50b2dnbGUoJ2JsaXp6YXJkJywgcmVwb3J0LmJsaXp6YXJkQWN0aXZlKTtcbiAgICB0aGlzLmNocm9uaWNsZVRleHQuaW5uZXJIVE1MID0gYDxzdHJvbmc+JHtyZXBvcnQuaGVhZGxpbmV9PC9zdHJvbmc+ICR7cmVwb3J0LmRldGFpbHN9YDtcbiAgICB0aGlzLmNocm9uaWNsZUJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgcG9wdWxhdGVHbG9zc2FyeSgpOiB2b2lkIHtcbiAgICB0aGlzLmdsb3NzYXJ5Qm9keS5pbm5lckhUTUwgPSBHTE9TU0FSWV9FTlRSSUVTLm1hcChcbiAgICAgIChlbnRyeSkgPT4gYFxuICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LXRlcm1cIj4ke2VudHJ5LnRlcm19IDxzcGFuIHN0eWxlPVwiZm9udC13ZWlnaHQ6NDAwOyBmb250LXNpemU6MTNweDsgY29sb3I6IzVDNDYzNjtcIj4oJHtlbnRyeS5wcm9udW5jaWF0aW9ufSk8L3NwYW4+PC9kaXY+XG4gICAgICAgIDxkaXY+JHtlbnRyeS5kZWZpbml0aW9ufTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktbGlua1wiPiR7ZW50cnkucmVhbFdvcmxkUGFyYWxsZWx9PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgLFxuICAgICkuam9pbignJyk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLnNpbS5nZXRTZWFzb24oKTtcblxuICAgIC8vIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgY29uc3QgaXNUaXRsZSA9IHMuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHMuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgaXNFbmRlZCA9IHMuc2NyZWVuID09PSAndmljdG9yeScgfHwgcy5zY3JlZW4gPT09ICdnYW1lb3Zlcic7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy50b3BIdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy5ib3R0b21BcmVhLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuXG4gICAgaWYgKGlzRW5kZWQpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmNocm9uaWNsZUJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID1cbiAgICAgICAgcy5zY3JlZW4gPT09ICd2aWN0b3J5JyA/ICdJbXBlcmlhbCBDb21tZW5kYXRpb24gXHUyMDE0IFByb3ZpbmNlIFByb3NwZXJvdXMhJyA6ICdQcm92aW5jaWFsIENyaXNpcyBcdTIwMTQgTGVkZ2VyIENsb3NlZCc7XG4gICAgICB0aGlzLmVuZFN1bW1hcnkudGV4dENvbnRlbnQgPSBzLmVuZFJlYXNvbjtcbiAgICAgIHRoaXMuZW5kU3RhdHMuaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3Ryb25nPkFkbWluaXN0cmF0aW9uIFJlY29yZCAoMTM4MFx1MjAxMyR7cy55ZWFyfSk8L3N0cm9uZz5cbiAgICAgICAgWWVhcnMgQ29tcGxldGVkOiAke3MueWVhcnNDb21wbGV0ZWR9IFx1MDBCNyBGaW5hbCBTY29yZTogJHtzLnNjb3JlfSAoQmVzdDogJHtzLmJlc3RTY29yZX0pPGJyLz5cbiAgICAgICAgVHJlYXN1cnk6ICR7cy50cmVhc3VyeX0gQWtcdTAwRTdlIFx1MDBCNyBHcmFuYXJ5OiAke3MuZ3JhbmFyeX0gYnUgXHUwMEI3IFBlYXNhbnQgTW9yYWxlOiAke3MucGVhc2FudE1vcmFsZX0lIFx1MDBCNyBGcm9udGllciBTZWN1cml0eTogJHtzLmZyb250aWVyU2VjdXJpdHl9JVxuICAgICAgYDtcbiAgICAgIHRoaXMuYnRuRW5kRW5kbGVzcy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzLnNjcmVlbiAhPT0gJ3ZpY3RvcnknKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBUb3AgSFVEIHZhbHVlc1xuICAgIGNvbnN0IGdvYWxUYWcgPSBzLmVuZGxlc3NNb2RlID8gJ0VuZGxlc3MnIDogYFlyICR7TWF0aC5taW4ocy55ZWFyc0NvbXBsZXRlZCArIDEsIFZJQ1RPUllfWUVBUlMpfS8ke1ZJQ1RPUllfWUVBUlN9YDtcbiAgICB0aGlzLmh1ZFNlYXNvbi50ZXh0Q29udGVudCA9IGAke3NlYXNvbn0gXHUwMEI3ICR7cy55ZWFyfSAoJHtnb2FsVGFnfSlgO1xuICAgIHRoaXMuaHVkU2Vhc29uLmNsYXNzTGlzdC50b2dnbGUoJ3dpbnRlcicsIHMuYmxpenphcmRBY3RpdmUpO1xuXG4gICAgdGhpcy5odWRUcmVhc3VyeS50ZXh0Q29udGVudCA9IGAke3MudHJlYXN1cnl9IEFrXHUwMEU3ZWA7XG4gICAgdGhpcy5odWRUcmVhc3VyeS5jbGFzc05hbWUgPSBgaHVkLXZhbCAke3MudHJlYXN1cnkgPCAyNSA/ICd3YXJuJyA6ICcnfWA7XG5cbiAgICB0aGlzLmh1ZEdyYW5hcnkudGV4dENvbnRlbnQgPSBgJHtzLmdyYW5hcnl9IGJ1YDtcbiAgICB0aGlzLmh1ZEdyYW5hcnkuY2xhc3NOYW1lID0gYGh1ZC12YWwgJHtzLmdyYW5hcnkgPCA2MCA/ICd3YXJuJyA6IHMuZ3JhbmFyeSA+IDE1MCA/ICdnb29kJyA6ICcnfWA7XG5cbiAgICB0aGlzLmh1ZE1vcmFsZS50ZXh0Q29udGVudCA9IGAke3MucGVhc2FudE1vcmFsZX0lYDtcbiAgICB0aGlzLmh1ZE1vcmFsZS5jbGFzc05hbWUgPSBgaHVkLXZhbCAke3MucGVhc2FudE1vcmFsZSA8IDQwID8gJ3dhcm4nIDogcy5wZWFzYW50TW9yYWxlID49IDc1ID8gJ2dvb2QnIDogJyd9YDtcblxuICAgIHRoaXMuaHVkU2VjdXJpdHkudGV4dENvbnRlbnQgPSBgJHtzLmZyb250aWVyU2VjdXJpdHl9JWA7XG4gICAgdGhpcy5odWRTZWN1cml0eS5jbGFzc05hbWUgPSBgaHVkLXZhbCAke3MuZnJvbnRpZXJTZWN1cml0eSA8IDQwID8gJ3dhcm4nIDogcy5mcm9udGllclNlY3VyaXR5ID49IDc1ID8gJ2dvb2QnIDogJyd9YDtcblxuICAgIGlmIChpc1BsYXlpbmcpIHtcbiAgICAgIHRoaXMucmVuZGVyTGVkZ2VyQ29udGVudCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTGVkZ2VyQ29udGVudCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgY29uc3QgcHJvaiA9IHRoaXMuc2ltLmdldFByb2plY3RlZFR1cm5TdW1tYXJ5KCk7XG5cbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLnRhYkJ1dHRvbnMpIHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBidG4uZGF0YXNldC50YWIgPT09IHRoaXMuYWN0aXZlVGFiKTtcbiAgICB9XG5cbiAgICAvLyBGb290ZXIgZm9yZWNhc3RcbiAgICBjb25zdCBuZXRHcmFpblNpZ24gPSBwcm9qLm5ldEdyYWluID49IDAgPyBgKyR7cHJvai5uZXRHcmFpbn1gIDogYCR7cHJvai5uZXRHcmFpbn1gO1xuICAgIHRoaXMubGVkZ2VyRm9yZWNhc3QuaW5uZXJIVE1MID0gYFxuICAgICAgPHN0cm9uZz5OZXh0IFNlYXNvbiBGb3JlY2FzdDo8L3N0cm9uZz4gKyR7cHJvai5lc3RUYXh9IEFrXHUwMEU3ZSAoJHtwcm9qLnJvYWRFZmZpY2llbmN5UGN0fSUgcm9hZHMpIFx1MDBCN1xuICAgICAgR3JhaW4gJHtuZXRHcmFpblNpZ259IGJ1IFx1MDBCNyBHdWlsZHM6ICR7cHJvai5ibGl6emFyZFN0YWxsID8gJ1N0YWxsZWQgKEJsaXp6YXJkKScgOiBgJHtwcm9qLmd1aWxkRGlzcGF0Y2hlc0xlZnR9LzJgfVxuICAgIGA7XG5cbiAgICB0aGlzLmxlZGdlckJvZHkuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBpZiAodGhpcy5hY3RpdmVUYWIgPT09ICd0YXhlcycpIHtcbiAgICAgIGZvciAoY29uc3QgdiBvZiBzLnZpbGxhZ2VzKSB7XG4gICAgICAgIGNvbnN0IGVmZiA9IE1hdGgucm91bmQodGhpcy5zaW0uZ2V0VmlsbGFnZVJvYWRFZmZpY2llbmN5KHYpICogMTAwKTtcbiAgICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHJvdy5jbGFzc05hbWUgPSBgbGVkZ2VyLXJvdyAke3RoaXMuaGlnaGxpZ2h0ZWRJZCA9PT0gdi5pZCA/ICdoaWdobGlnaHRlZCcgOiAnJ31gO1xuICAgICAgICByb3cuaW5uZXJIVE1MID0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3ctdG9wXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93LW5hbWVcIj4ke3YubmFtZX08L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvdy1tZXRhXCI+JHt2LnJlZ2lvbn0gXHUwMEI3IE1vcmFsZSAke3YubW9yYWxlfSUgXHUwMEI3IEhhcnZlc3QgJHtNYXRoLnJvdW5kKHYuZmVydGlsaXR5ICogMTAwKX0lIFx1MDBCNyBSb2FkcyAke2VmZn0lPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWctZ3JvdXBcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNlZy1idG4gJHt2LnRheExldmVsID09PSAnbG93JyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS10YXg9XCJsb3dcIiB0eXBlPVwiYnV0dG9uXCI+TG93PC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7di50YXhMZXZlbCA9PT0gJ2JhbGFuY2VkJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS10YXg9XCJiYWxhbmNlZFwiIHR5cGU9XCJidXR0b25cIj5CYWxhbmNlZDwvYnV0dG9uPlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2VnLWJ0biAke3YudGF4TGV2ZWwgPT09ICdoaWdoJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS10YXg9XCJoaWdoXCIgdHlwZT1cImJ1dHRvblwiPkhpZ2g8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgICByb3cucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXRheF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBsZXZlbCA9IGJ0bi5kYXRhc2V0LnRheCBhcyBUYXhMZXZlbDtcbiAgICAgICAgICAgIGlmICh0aGlzLnNpbS5zZXRWaWxsYWdlVGF4KHYuaWQsIGxldmVsKSkge1xuICAgICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDb2luKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmxlZGdlckJvZHkuYXBwZW5kQ2hpbGQocm93KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlVGFiID09PSAncm9hZHMnKSB7XG4gICAgICBpZiAocy5ibGl6emFyZEFjdGl2ZSkge1xuICAgICAgICBjb25zdCBhbGVydCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICBhbGVydC5jbGFzc05hbWUgPSAnbGVkZ2VyLXJvdyc7XG4gICAgICAgIGFsZXJ0LmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImJhZGdlIGJhZGdlLXdpbnRlclwiPldpbnRlciBCbGl6emFyZDwvc3Bhbj4gPHNwYW4gY2xhc3M9XCJyb3ctbWV0YVwiPkZyb3plbiByaXZlcnMgYW5kIHNub3dkcmlmdHMgc3RhbGwgYWxsIEJyaWRnZS1CdWlsZGluZyBHdWlsZCByZXBhaXJzIHVudGlsIFNwcmluZy48L3NwYW4+YDtcbiAgICAgICAgdGhpcy5sZWRnZXJCb2R5LmFwcGVuZENoaWxkKGFsZXJ0KTtcbiAgICAgIH1cbiAgICAgIGZvciAoY29uc3Qgcm9hZCBvZiBzLnJvYWRzKSB7XG4gICAgICAgIGNvbnN0IGNvc3QgPSBnZXRSb2FkUmVwYWlyQ29zdChyb2FkLmNvbmRpdGlvbik7XG4gICAgICAgIGNvbnN0IGJhZGdlQ2xhc3MgPVxuICAgICAgICAgIHJvYWQuY29uZGl0aW9uID09PSAnaW50YWN0J1xuICAgICAgICAgICAgPyAnYmFkZ2UtaW50YWN0J1xuICAgICAgICAgICAgOiByb2FkLmNvbmRpdGlvbiA9PT0gJ3dvcm4nXG4gICAgICAgICAgICAgID8gJ2JhZGdlLXdvcm4nXG4gICAgICAgICAgICAgIDogJ2JhZGdlLXdhc2hlZCc7XG4gICAgICAgIGNvbnN0IGNvbmRMYWJlbCA9XG4gICAgICAgICAgcm9hZC5jb25kaXRpb24gPT09ICdpbnRhY3QnID8gJ0ludGFjdCAoKzE1JSBUYXgpJyA6IHJvYWQuY29uZGl0aW9uID09PSAnd29ybicgPyAnV29ybiAoLTE1JSknIDogJ1dhc2hlZCBPdXQgKC01NSUpJztcbiAgICAgICAgY29uc3QgY2FuUmVwYWlyID1cbiAgICAgICAgICAhcy5ibGl6emFyZEFjdGl2ZSAmJiByb2FkLmNvbmRpdGlvbiAhPT0gJ2ludGFjdCcgJiYgcy5ndWlsZERpc3BhdGNoZXNMZWZ0ID4gMCAmJiBzLnRyZWFzdXJ5ID49IGNvc3Q7XG5cbiAgICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHJvdy5jbGFzc05hbWUgPSBgbGVkZ2VyLXJvdyAke3RoaXMuaGlnaGxpZ2h0ZWRJZCA9PT0gcm9hZC5pZCA/ICdoaWdobGlnaHRlZCcgOiAnJ31gO1xuICAgICAgICByb3cuaW5uZXJIVE1MID0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3ctdG9wXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInJvdy1uYW1lXCI+JHtyb2FkLm5hbWV9PC9zcGFuPlxuICAgICAgICAgICAgICA8ZGl2PjxzcGFuIGNsYXNzPVwiYmFkZ2UgJHtiYWRnZUNsYXNzfVwiPiR7Y29uZExhYmVsfTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tc20gJHtjYW5SZXBhaXIgPyAnYnRuLXByaW1hcnknIDogJyd9XCIgJHtjYW5SZXBhaXIgPyAnJyA6ICdkaXNhYmxlZCd9IHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgJHtyb2FkLmNvbmRpdGlvbiA9PT0gJ2ludGFjdCcgPyAnTWFpbnRhaW5lZCcgOiBzLmJsaXp6YXJkQWN0aXZlID8gJ1N0YWxsZWQnIDogYFJlcGFpciAoJHtjb3N0fSBBa1x1MDBFN2UpYH1cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgICBjb25zdCBidG4gPSByb3cucXVlcnlTZWxlY3RvcignYnV0dG9uJykhO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0ucmVwYWlyUm9hZChyb2FkLmlkKTtcbiAgICAgICAgICBpZiAocmVzLm9rKSB7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlSZXBhaXIoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmxlZGdlckJvZHkuYXBwZW5kQ2hpbGQocm93KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlVGFiID09PSAnZ2Fycmlzb25zJykge1xuICAgICAgZm9yIChjb25zdCBnIG9mIHMuZ2Fycmlzb25zKSB7XG4gICAgICAgIGNvbnN0IGNhblJvdGF0ZSA9ICFnLnJvdGF0ZWRUaGlzU2Vhc29uICYmIHMudHJlYXN1cnkgPj0gUk9UQVRJT05fQ09TVDtcbiAgICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHJvdy5jbGFzc05hbWUgPSBgbGVkZ2VyLXJvdyAke3RoaXMuaGlnaGxpZ2h0ZWRJZCA9PT0gZy5pZCA/ICdoaWdobGlnaHRlZCcgOiAnJ31gO1xuICAgICAgICByb3cuaW5uZXJIVE1MID0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3ctdG9wXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInJvdy1uYW1lXCI+JHtnLm5hbWV9PC9zcGFuPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93LW1ldGFcIj5TaXBhaGkgUmVhZGluZXNzOiA8c3Ryb25nPiR7Zy5yZWFkaW5lc3N9JTwvc3Ryb25nPiAke2cucmVhZGluZXNzIDwgNTAgPyAnKEZhdGlndWVkIFx1MjAxNCBSb3RhdGUhKScgOiAnJ308L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tc20gJHtjYW5Sb3RhdGUgPyAnYnRuLXByaW1hcnknIDogJyd9XCIgJHtjYW5Sb3RhdGUgPyAnJyA6ICdkaXNhYmxlZCd9IHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgJHtnLnJvdGF0ZWRUaGlzU2Vhc29uID8gJ0ZyZXNobHkgUm90YXRlZCcgOiBgUm90YXRlICgke1JPVEFUSU9OX0NPU1R9IEFrXHUwMEU3ZSlgfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICAgIGNvbnN0IGJ0biA9IHJvdy5xdWVyeVNlbGVjdG9yKCdidXR0b24nKSE7XG4gICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICBjb25zdCByZXMgPSB0aGlzLnNpbS5yb3RhdGVHYXJyaXNvbihnLmlkKTtcbiAgICAgICAgICBpZiAocmVzLm9rKSB7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlIb3JuKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5sZWRnZXJCb2R5LmFwcGVuZENoaWxkKHJvdyk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZVRhYiA9PT0gJ2dyYW5hcnknKSB7XG4gICAgICBjb25zdCBtYWtlUmF0aW9uUm93ID0gKFxuICAgICAgICB0aXRsZTogc3RyaW5nLFxuICAgICAgICBub3RlOiBzdHJpbmcsXG4gICAgICAgIGdyb3VwOiAncGVhc2FudCcgfCAnc29sZGllcicsXG4gICAgICAgIGN1cnJlbnQ6IFJhdGlvbkxldmVsLFxuICAgICAgKSA9PiB7XG4gICAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICByb3cuY2xhc3NOYW1lID0gJ2xlZGdlci1yb3cnO1xuICAgICAgICByb3cuaW5uZXJIVE1MID0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3ctdG9wXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInJvdy1uYW1lXCI+JHt0aXRsZX08L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3ctbWV0YVwiPiR7bm90ZX08L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNlZy1ncm91cFwiPlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2VnLWJ0biAke2N1cnJlbnQgPT09ICdsZWFuJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1yYXQ9XCJsZWFuXCIgdHlwZT1cImJ1dHRvblwiPkxlYW48L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNlZy1idG4gJHtjdXJyZW50ID09PSAnc3RhbmRhcmQnID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXJhdD1cInN0YW5kYXJkXCIgdHlwZT1cImJ1dHRvblwiPlN0YW5kYXJkPC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7Y3VycmVudCA9PT0gJ2Z1bGwnID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXJhdD1cImZ1bGxcIiB0eXBlPVwiYnV0dG9uXCI+RnVsbDwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICAgIHJvdy5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtcmF0XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGxldmVsID0gYnRuLmRhdGFzZXQucmF0IGFzIFJhdGlvbkxldmVsO1xuICAgICAgICAgICAgaWYgKHRoaXMuc2ltLnNldFJhdGlvbnMoZ3JvdXAsIGxldmVsKSkge1xuICAgICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHJvdztcbiAgICAgIH07XG5cbiAgICAgIHRoaXMubGVkZ2VyQm9keS5hcHBlbmRDaGlsZChcbiAgICAgICAgbWFrZVJhdGlvblJvdyhcbiAgICAgICAgICAnUGVhc2FudCBWaWxsYWdlIFJhdGlvbnMnLFxuICAgICAgICAgICdQZWFzYW50cyBuZWVkIFN0YW5kYXJkIG9yIEZ1bGwgcmF0aW9ucyB0byBzdGF5IGhlYWx0aHkgYW5kIHBsYW50IFNwcmluZyBjcm9wcy4nLFxuICAgICAgICAgICdwZWFzYW50JyxcbiAgICAgICAgICBzLnBlYXNhbnRSYXRpb25zLFxuICAgICAgICApLFxuICAgICAgKTtcbiAgICAgIHRoaXMubGVkZ2VyQm9keS5hcHBlbmRDaGlsZChcbiAgICAgICAgbWFrZVJhdGlvblJvdyhcbiAgICAgICAgICAnU2lwYWhpIENhdmFscnkgUmF0aW9ucycsXG4gICAgICAgICAgJ0Rpc2NpcGxpbmVkIHNpcGFoaSBhY2NlcHQgTGVhbiB3aW50ZXIgcmF0aW9ucyBvdXQgb2YgbG95YWx0eSB0byB0aGUgc3RhdGUuJyxcbiAgICAgICAgICAnc29sZGllcicsXG4gICAgICAgICAgcy5zb2xkaWVyUmF0aW9ucyxcbiAgICAgICAgKSxcbiAgICAgICk7XG5cbiAgICAgIGNvbnN0IGJ1eVJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgYnV5Um93LmNsYXNzTmFtZSA9ICdsZWRnZXItcm93JztcbiAgICAgIGNvbnN0IGNhbkJ1eSA9IHMudHJlYXN1cnkgPj0gR1JBSU5fUFVSQ0hBU0VfQ09TVDtcbiAgICAgIGJ1eVJvdy5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb3ctdG9wXCI+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicm93LW5hbWVcIj5FbWVyZ2VuY3kgR3JhaW4gQ2FyYXZhbjwvc3Bhbj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3ctbWV0YVwiPkltcG9ydCArJHtHUkFJTl9QVVJDSEFTRV9BTU9VTlR9IGJ1c2hlbHMgZnJvbSBBbmF0b2xpYW4gbWVyY2hhbnRzLjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXNtICR7Y2FuQnV5ID8gJ2J0bi1nb2xkJyA6ICcnfVwiICR7Y2FuQnV5ID8gJycgOiAnZGlzYWJsZWQnfSB0eXBlPVwiYnV0dG9uXCI+XG4gICAgICAgICAgICBCdXkgKCR7R1JBSU5fUFVSQ0hBU0VfQ09TVH0gQWtcdTAwRTdlKVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICBidXlSb3cucXVlcnlTZWxlY3RvcignYnV0dG9uJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zaW0uYnV5RW1lcmdlbmN5R3JhaW4oKS5vaykge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUNvaW4oKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICB0aGlzLmxlZGdlckJvZHkuYXBwZW5kQ2hpbGQoYnV5Um93KTtcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFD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QUFVLEVBQUU7QUFBQSxVQUNaLFNBQVMsRUFBRTtBQUFBLFVBQ1gsZUFBZSxFQUFFO0FBQUEsVUFDakIsa0JBQWtCLEVBQUU7QUFBQSxVQUNwQixnQkFBZ0IsRUFBRTtBQUFBLFVBQ2xCLFFBQVEsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDN0I7QUFBQSxRQUNBLElBQUksU0FBaUI7QUFFbkIsZ0JBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsbUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLHFCQUFTLE9BQU8sWUFBWSxJQUFJLEdBQUcsTUFBTTtBQUFBLFVBQzNDO0FBQUEsUUFDRjtBQUFBLFFBQ0EsUUFBUTtBQUNOLGVBQUssTUFBTSxNQUFNLFVBQVU7QUFBQSxRQUM3QjtBQUFBLFFBQ0EsU0FBUztBQUNQLGVBQUssTUFBTSxPQUFPLFVBQVU7QUFBQSxRQUM5QjtBQUFBLFFBQ0EsZ0JBQWdCO0FBQ2QsY0FBSSxjQUFjO0FBQUEsUUFDcEI7QUFBQSxRQUNBLFlBQVk7QUFDVixjQUFJLGFBQWE7QUFBQSxRQUNuQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsUUFBSSxHQUFHLGdCQUFnQixjQUFjO0FBQ3JDLG1CQUFlO0FBQUEsRUFDakI7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
