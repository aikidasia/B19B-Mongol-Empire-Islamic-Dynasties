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

  // src/systems/audio.ts
  var AUDIO_TRACKS = {
    bgm: "assets/audio/fair_bgm.mp3",
    parchment: "assets/audio/sfx_parchment.wav",
    quill: "assets/audio/sfx_quill.wav",
    seal: "assets/audio/sfx_seal.wav",
    coin: "assets/audio/sfx_coin.wav",
    dial: "assets/audio/sfx_dial.wav",
    chime: "assets/audio/sfx_chime.wav",
    dispute: "assets/audio/sfx_dispute.wav"
  };
  var FairAudio = class {
    manager;
    bgmStarted = false;
    loaded = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.28,
        sfxVolume: 0.72,
        muteStorageKey: "fair_masters_ledger_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.manager.load(AUDIO_TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.3, fadeMs: 650 });
      }
    }
    play(sfx, rateJitter = 0.04) {
      this.manager.unlock();
      this.manager.playSfx(sfx, {
        volume: sfx === "dial" ? 0.52 : 0.72,
        jitter: rateJitter,
        minGapMs: sfx === "dial" ? 35 : 55
      });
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

  // src/systems/bgCanvas.ts
  var BgCanvas = class {
    canvas;
    ctx;
    bgImg;
    bgReady = false;
    width = 1280;
    height = 720;
    time = 0;
    motes = [];
    resizeHandler;
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.bgImg = new Image();
      this.bgImg.onload = () => {
        this.bgReady = true;
      };
      this.bgImg.src = "assets/images/parchment_desk_bg.png";
      for (let i = 0; i < 28; i++) {
        this.motes.push({
          x: Math.random(),
          y: Math.random(),
          r: 1.2 + Math.random() * 2.4,
          vx: (Math.random() - 0.5) * 8e-3,
          vy: -4e-3 - Math.random() * 8e-3,
          alpha: 0.16 + Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2
        });
      }
      this.resizeHandler = () => this.resize();
      window.addEventListener("resize", this.resizeHandler);
      this.resize();
    }
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      this.width = w;
      this.height = h;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      if (this.ctx) {
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
    step(dt) {
      this.time += dt;
      for (const m of this.motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -0.04) {
          m.y = 1.04;
          m.x = Math.random();
        }
        if (m.x < -0.04) m.x = 1.04;
        if (m.x > 1.04) m.x = -0.04;
      }
    }
    render() {
      const ctx = this.ctx;
      if (!ctx) return;
      const { width: w, height: h } = this;
      ctx.fillStyle = "#2d1f14";
      ctx.fillRect(0, 0, w, h);
      if (this.bgReady && this.bgImg.naturalWidth > 0) {
        const iw = this.bgImg.naturalWidth;
        const ih = this.bgImg.naturalHeight;
        const scale = Math.max(w / iw, h / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (w - dw) * 0.5;
        const dy = (h - dh) * 0.5;
        ctx.drawImage(this.bgImg, dx, dy, dw, dh);
      }
      const flicker = 0.88 + 0.12 * Math.sin(this.time * 4.3) * Math.cos(this.time * 2.7);
      const cx = w * 0.86;
      const cy = h * 0.16;
      const rad = Math.max(w, h) * 0.45;
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, rad);
      grad.addColorStop(0, `rgba(255, 212, 128, ${0.22 * flicker})`);
      grad.addColorStop(0.45, `rgba(235, 168, 72, ${0.09 * flicker})`);
      grad.addColorStop(1, "rgba(35, 22, 12, 0.24)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (const m of this.motes) {
        const pulse = 0.55 + 0.45 * Math.sin(this.time * 1.9 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 206, 118, ${m.alpha * pulse})`;
        ctx.fill();
      }
    }
    dispose() {
      window.removeEventListener("resize", this.resizeHandler);
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/fairs.ts
  var FAIRS = [
    // FAIR 1: LAGNY-SUR-MARNE (January) — Gentle onboarding
    {
      index: 0,
      name: "Lagny-sur-Marne",
      season: "Winter Fair",
      month: "January 1396",
      locationNote: "Opening fair of the year near the Marne river, famous for heavy winter woolens.",
      twistTitle: "Opening of the 1396 Ledger",
      twistDescription: "Clean baseline silver rates: 2 GR = 1 LT, 4 VG = 1 LT, 20 PD = 1 LT. Verify every bill and contract!",
      conceptTrigger: "bills_of_exchange",
      rates: { GR: 2, VG: 4, PD: 20 },
      bills: [
        {
          id: "f1-b1",
          drawer: "Bruges Drapers Guild",
          originCity: "Bruges",
          drawee: "Troyes Cloth Hall",
          foreignCurrency: "GR",
          foreignAmount: 120,
          claimedLivres: 60,
          actualLivres: 60,
          sealIntact: true,
          shouldFlag: false,
          issueSummary: "Exact conversion (120 GR \xF7 2 = 60 LT) and intact guild wax seal.",
          note: "Payment for 12 bolts of winter broadcloth."
        },
        {
          id: "f1-b2",
          drawer: "Venetian Spice Syndicate",
          originCity: "Venice",
          drawee: "Lagny Apothecary",
          foreignCurrency: "VG",
          foreignAmount: 160,
          claimedLivres: 50,
          actualLivres: 40,
          sealIntact: true,
          shouldFlag: true,
          issueSummary: "Overclaimed by 10 LT! 160 VG \xF7 4 = 40 LT, not 50 LT.",
          note: "Draft for black pepper & cloves."
        }
      ],
      contracts: [
        {
          id: "f1-c1",
          commodity: "wool",
          title: "Flemish Winter Broadcloth",
          merchantGuild: "Ghent Weavers Guild",
          originCity: "Ghent",
          buyerCity: "Paris",
          quantityLabel: "18 Bales of Wool",
          valueLivres: 90,
          promisedDay: 6,
          arrivedDay: 5,
          requiredGrade: "First-Grade",
          deliveredGrade: "First-Grade",
          sealIntact: true,
          hasBreach: false,
          breachReason: "All terms honored: early arrival, First-Grade wool, intact seal.",
          courtRemedy: "No court action needed."
        },
        {
          id: "f1-c2",
          commodity: "spice",
          title: "Lombard Pepper & Ginger Crate",
          merchantGuild: "Genoa Caravan Co.",
          originCity: "Genoa",
          buyerCity: "Lagny",
          quantityLabel: "6 Chests of Spice",
          valueLivres: 75,
          promisedDay: 5,
          arrivedDay: 9,
          requiredGrade: "Standard",
          deliveredGrade: "Damaged",
          sealIntact: true,
          hasBreach: true,
          breachReason: "Arrived 4 days late (Day 9 vs Day 5) and water-damaged in rain.",
          courtRemedy: "Merchant Court orders 25 LT compensation to the buyer."
        }
      ],
      debts: [
        { id: "f1-d1", fromCity: "Bruges", toCity: "Venice", amountLT: 60, goodsNote: "Spice import draft" },
        { id: "f1-d2", fromCity: "Venice", toCity: "Troyes", amountLT: 60, goodsNote: "Champagne cloth balance" },
        { id: "f1-d3", fromCity: "Troyes", toCity: "Bruges", amountLT: 40, goodsNote: "Raw Flemish wool" }
      ],
      nettingOpportunities: [
        {
          id: "f1-n1",
          title: "Clear Triangular Loop (Bruges \u2192 Venice \u2192 Troyes \u2192 Bruges)",
          description: "Each city owes 40 LT around the triangle! Netting cancels 40 LT from all three legs at once.",
          edgeIds: ["f1-d1", "f1-d2", "f1-d3"],
          offsetAmountLT: 40,
          chestsSaved: 3
        }
      ]
    },
    // FAIR 2: BAR-SUR-AUBE (March) — Shifting Exchange Rates
    {
      index: 1,
      name: "Bar-sur-Aube",
      season: "Spring Fair",
      month: "March 1396",
      locationNote: "Hillside market town where Italian spice caravans meet Flemish wool merchants.",
      twistTitle: "Spring Silver Rate Shift",
      twistDescription: "Venetian Grosso strengthened (now 3 VG = 1 LT) while Provins Denier eased (25 PD = 1 LT). Check the Dial carefully!",
      conceptTrigger: "exchange_rates",
      rates: { GR: 2, VG: 3, PD: 25 },
      bills: [
        {
          id: "f2-b1",
          drawer: "Rialto Spice House",
          originCity: "Venice",
          drawee: "Bar-sur-Aube Mercers",
          foreignCurrency: "VG",
          foreignAmount: 150,
          claimedLivres: 50,
          actualLivres: 50,
          sealIntact: true,
          shouldFlag: false,
          issueSummary: "Correct at the new spring rate: 150 VG \xF7 3 = 50 LT.",
          note: "Saffron & nutmeg caravan draft."
        },
        {
          id: "f2-b2",
          drawer: "Champagne Tannery",
          originCity: "Provins",
          drawee: "Ghent Wool Brokers",
          foreignCurrency: "PD",
          foreignAmount: 500,
          claimedLivres: 25,
          actualLivres: 20,
          sealIntact: true,
          shouldFlag: true,
          issueSummary: "Used last fair's old rate! At 25 PD = 1 LT, 500 PD = 20 LT (not 25 LT).",
          note: "Local Provins Denier settlement draft."
        },
        {
          id: "f2-b3",
          drawer: "Ypres Loom Syndicate",
          originCity: "Ypres",
          drawee: "Florence Silk Bank",
          foreignCurrency: "GR",
          foreignAmount: 140,
          claimedLivres: 70,
          actualLivres: 70,
          sealIntact: false,
          shouldFlag: true,
          issueSummary: "Math is right (70 LT), but the guild wax seal is BROKEN / missing!",
          note: "Unsealed bill cannot be cleared without guild verification."
        }
      ],
      contracts: [
        {
          id: "f2-c1",
          commodity: "spice",
          title: "Venetian Golden Saffron",
          merchantGuild: "San Marco Traders",
          originCity: "Venice",
          buyerCity: "Bar-sur-Aube",
          quantityLabel: "4 Sealed Spice Coffers",
          valueLivres: 110,
          promisedDay: 7,
          arrivedDay: 7,
          requiredGrade: "First-Grade",
          deliveredGrade: "First-Grade",
          sealIntact: true,
          hasBreach: false,
          breachReason: "Delivered right on Day 7 in First-Grade condition with unbroken seal.",
          courtRemedy: "No court action needed."
        },
        {
          id: "f2-c2",
          commodity: "wool",
          title: "Dyed Indigo Wool Bolts",
          merchantGuild: "Bruges Dye Works",
          originCity: "Bruges",
          buyerCity: "Florence",
          quantityLabel: "14 Bales of Wool",
          valueLivres: 95,
          promisedDay: 6,
          arrivedDay: 6,
          requiredGrade: "First-Grade",
          deliveredGrade: "Standard",
          sealIntact: true,
          hasBreach: true,
          breachReason: "Quality mismatch: Buyer paid for First-Grade wool, but only Standard grade arrived.",
          courtRemedy: "Merchant Court adjusts price downward by 20 LT."
        }
      ],
      debts: [
        { id: "f2-d1", fromCity: "Ghent", toCity: "Venice", amountLT: 80, goodsNote: "Saffron & cinnamon" },
        { id: "f2-d2", fromCity: "Venice", toCity: "Ghent", amountLT: 55, goodsNote: "Flemish scarlet cloth" },
        { id: "f2-d3", fromCity: "Florence", toCity: "Bar-sur-Aube", amountLT: 45, goodsNote: "Fair stall leases" },
        { id: "f2-d4", fromCity: "Bar-sur-Aube", toCity: "Florence", amountLT: 45, goodsNote: "Silk brocade order" }
      ],
      nettingOpportunities: [
        {
          id: "f2-n1",
          title: "Bilateral Offset (Ghent \u21C4 Venice)",
          description: "Ghent owes Venice 80 LT and Venice owes Ghent 55 LT. Cancel 55 LT so only 25 LT moves!",
          edgeIds: ["f2-d1", "f2-d2"],
          offsetAmountLT: 55,
          chestsSaved: 3
        },
        {
          id: "f2-n2",
          title: "Full Mutual Cancel (Florence \u21C4 Bar-sur-Aube)",
          description: "Both cities owe each other exactly 45 LT\u2014cancel both to 0 LT with zero coin wagons!",
          edgeIds: ["f2-d3", "f2-d4"],
          offsetAmountLT: 45,
          chestsSaved: 2
        }
      ]
    },
    // FAIR 3: PROVINS MAY (May) — Merchant Court Focus
    {
      index: 2,
      name: "Provins May",
      season: "Late Spring Fair",
      month: "May 1396",
      locationNote: "Bustling upper-town fair of St. Quiriace, renowned for its strict Fair Wardens.",
      twistTitle: "Merchant Court Inspection",
      twistDescription: "Rival guilds report tampered seals and late spice caravans. Enforce Fair Law decisively!",
      conceptTrigger: "merchant_court",
      rates: { GR: 2.5, VG: 4, PD: 20 },
      bills: [
        {
          id: "f3-b1",
          drawer: "Bruges Wool Exchange",
          originCity: "Bruges",
          drawee: "Provins Clothiers",
          foreignCurrency: "GR",
          foreignAmount: 150,
          claimedLivres: 60,
          actualLivres: 60,
          sealIntact: true,
          shouldFlag: false,
          issueSummary: "Spot-on conversion: 150 GR \xF7 2.5 = 60 LT with intact wax seal.",
          note: "Spring shearings shipment."
        },
        {
          id: "f3-b2",
          drawer: "Genoa Maritime Bankers",
          originCity: "Genoa",
          drawee: "Provins Spice Hall",
          foreignCurrency: "VG",
          foreignAmount: 240,
          claimedLivres: 80,
          actualLivres: 60,
          sealIntact: true,
          shouldFlag: true,
          issueSummary: "Math error: 240 VG \xF7 4 = 60 LT, not 80 LT!",
          note: "Draft for cardamom & ginger."
        },
        {
          id: "f3-b3",
          drawer: "Provins Mint Factors",
          originCity: "Provins",
          drawee: "Venice Factor House",
          foreignCurrency: "PD",
          foreignAmount: 700,
          claimedLivres: 35,
          actualLivres: 35,
          sealIntact: true,
          shouldFlag: false,
          issueSummary: "Verified: 700 PD \xF7 20 = 35 LT, seal intact.",
          note: "Local carriage & warehouse fees."
        }
      ],
      contracts: [
        {
          id: "f3-c1",
          commodity: "wool",
          title: "Ghent Scarlet Broadcloth",
          merchantGuild: "Ghent Guild of St. Bavo",
          originCity: "Ghent",
          buyerCity: "Venice",
          quantityLabel: "20 Bales of Wool",
          valueLivres: 130,
          promisedDay: 8,
          arrivedDay: 7,
          requiredGrade: "First-Grade",
          deliveredGrade: "First-Grade",
          sealIntact: true,
          hasBreach: false,
          breachReason: "Honest shipment: early, First-Grade, and properly sealed.",
          courtRemedy: "No court action needed."
        },
        {
          id: "f3-c2",
          commodity: "spice",
          title: "Cinnamon & Clove Chests",
          merchantGuild: "Adriatic Spice Factors",
          originCity: "Venice",
          buyerCity: "Provins",
          quantityLabel: "8 Chests of Spice",
          valueLivres: 120,
          promisedDay: 6,
          arrivedDay: 6,
          requiredGrade: "Standard",
          deliveredGrade: "Standard",
          sealIntact: false,
          hasBreach: true,
          breachReason: "Broken Wax Seal! Cargo lock was tampered with before inspection.",
          courtRemedy: "Merchant Court impounds cargo for re-weighing and fines carrier."
        },
        {
          id: "f3-c3",
          commodity: "wool",
          title: "Raw Unbleached Fleece",
          merchantGuild: "Ypres Fleece Co.",
          originCity: "Ypres",
          buyerCity: "Troyes",
          quantityLabel: "16 Bales of Wool",
          valueLivres: 85,
          promisedDay: 5,
          arrivedDay: 8,
          requiredGrade: "Standard",
          deliveredGrade: "Standard",
          sealIntact: true,
          hasBreach: true,
          breachReason: "Missed deadline by 3 days (Day 8 vs Day 5), causing missed dye-house schedule.",
          courtRemedy: "Merchant Court awards 15 LT late-delivery penalty."
        }
      ],
      debts: [
        { id: "f3-d1", fromCity: "Bruges", toCity: "Venice", amountLT: 90, goodsNote: "Mediterranean spices" },
        { id: "f3-d2", fromCity: "Venice", toCity: "Provins", amountLT: 70, goodsNote: "Champagne linen" },
        { id: "f3-d3", fromCity: "Provins", toCity: "Bruges", amountLT: 70, goodsNote: "Flemish dyed cloth" },
        { id: "f3-d4", fromCity: "Genoa", toCity: "Provins", amountLT: 50, goodsNote: "Silver assay fees" },
        { id: "f3-d5", fromCity: "Provins", toCity: "Genoa", amountLT: 35, goodsNote: "Alum & dye" }
      ],
      nettingOpportunities: [
        {
          id: "f3-n1",
          title: "Triangular Clearing (Bruges \u2192 Venice \u2192 Provins \u2192 Bruges)",
          description: "Cancel 70 LT across the entire three-city triangle, leaving only 20 LT owed by Bruges!",
          edgeIds: ["f3-d1", "f3-d2", "f3-d3"],
          offsetAmountLT: 70,
          chestsSaved: 4
        },
        {
          id: "f3-n2",
          title: "Bilateral Offset (Genoa \u21C4 Provins)",
          description: "Cancel 35 LT between Genoa and Provins so only 15 LT settles in silver.",
          edgeIds: ["f3-d4", "f3-d5"],
          offsetAmountLT: 35,
          chestsSaved: 2
        }
      ]
    },
    // FAIR 4: TROYES HOT (July) — Peak Summer Volume & Guild Credit
    {
      index: 3,
      name: "Troyes Hot Fair",
      season: "Summer Fair",
      month: "July 1396",
      locationNote: "The grand St. John Summer Fair\u2014busiest clearinghouse in Western Europe!",
      twistTitle: "Guild Credit Rollovers Unlocked",
      twistDescription: "Trusted guilds (75%+ Trust) now earn +35 LT Guild Credit bonus when you settle cleanly. Watch the 5 VG = 1 LT summer rate!",
      conceptTrigger: "guild_credit",
      guildCreditBonusLT: 35,
      rates: { GR: 2, VG: 5, PD: 20 },
      bills: [
        {
          id: "f4-b1",
          drawer: "Venetian Galley Syndicate",
          originCity: "Venice",
          drawee: "Troyes Grand Exchange",
          foreignCurrency: "VG",
          foreignAmount: 350,
          claimedLivres: 70,
          actualLivres: 70,
          sealIntact: true,
          shouldFlag: false,
          issueSummary: "Exact summer conversion: 350 VG \xF7 5 = 70 LT, seal intact.",
          note: "Summer galley pepper cargo."
        },
        {
          id: "f4-b2",
          drawer: "Ghent Cloth Masters",
          originCity: "Ghent",
          drawee: "Florence Wool Bank",
          foreignCurrency: "GR",
          foreignAmount: 180,
          claimedLivres: 100,
          actualLivres: 90,
          sealIntact: true,
          shouldFlag: true,
          issueSummary: "Overstated by 10 LT: 180 GR \xF7 2 = 90 LT, not 100 LT.",
          note: "Summer worsted wool bill."
        },
        {
          id: "f4-b3",
          drawer: "Troyes Salt & Linen Guild",
          originCity: "Troyes",
          drawee: "Bruges Factors",
          foreignCurrency: "PD",
          foreignAmount: 900,
          claimedLivres: 45,
          actualLivres: 45,
          sealIntact: true,
          shouldFlag: false,
          issueSummary: "Accurate: 900 PD \xF7 20 = 45 LT, unbroken wax seal.",
          note: "Champagne linen export bill."
        }
      ],
      contracts: [
        {
          id: "f4-c1",
          commodity: "spice",
          title: "Royal Saffron & Mace",
          merchantGuild: "Florence Spice House",
          originCity: "Florence",
          buyerCity: "Troyes",
          quantityLabel: "5 Velvet-Lined Chests",
          valueLivres: 150,
          promisedDay: 8,
          arrivedDay: 7,
          requiredGrade: "First-Grade",
          deliveredGrade: "First-Grade",
          sealIntact: true,
          hasBreach: false,
          breachReason: "Pristine First-Grade spices delivered ahead of schedule.",
          courtRemedy: "No court action needed."
        },
        {
          id: "f4-c2",
          commodity: "wool",
          title: "Bruges Fine Serge Cloth",
          merchantGuild: "Bruges Drapers",
          originCity: "Bruges",
          buyerCity: "Genoa",
          quantityLabel: "22 Bales of Wool",
          valueLivres: 140,
          promisedDay: 7,
          arrivedDay: 10,
          requiredGrade: "First-Grade",
          deliveredGrade: "First-Grade",
          sealIntact: true,
          hasBreach: true,
          breachReason: "Arrived 3 days past deadline (Day 10 vs Day 7), missing the Genoa ship.",
          courtRemedy: "Merchant Court deducts 20 LT late fee."
        },
        {
          id: "f4-c3",
          commodity: "spice",
          title: "Black Peppercorn Sacks",
          merchantGuild: "Venice Levant Co.",
          originCity: "Venice",
          buyerCity: "Ghent",
          quantityLabel: "10 Spice Chests",
          valueLivres: 125,
          promisedDay: 9,
          arrivedDay: 8,
          requiredGrade: "Standard",
          deliveredGrade: "Damaged",
          sealIntact: true,
          hasBreach: true,
          breachReason: "Delivered Damaged! Damp peppercorn sacks fail Standard grade.",
          courtRemedy: "Merchant Court orders 30 LT quality refund."
        }
      ],
      debts: [
        { id: "f4-d1", fromCity: "Ghent", toCity: "Florence", amountLT: 100, goodsNote: "Silk & saffron" },
        { id: "f4-d2", fromCity: "Florence", toCity: "Troyes", amountLT: 85, goodsNote: "Champagne linen" },
        { id: "f4-d3", fromCity: "Troyes", toCity: "Ghent", amountLT: 85, goodsNote: "Summer woolens" },
        { id: "f4-d4", fromCity: "Venice", toCity: "Bruges", amountLT: 75, goodsNote: "Flemish broadcloth" },
        { id: "f4-d5", fromCity: "Bruges", toCity: "Venice", amountLT: 60, goodsNote: "Cloves & ginger" }
      ],
      nettingOpportunities: [
        {
          id: "f4-n1",
          title: "Summer Triangle (Ghent \u2192 Florence \u2192 Troyes \u2192 Ghent)",
          description: "Cancel 85 LT across all three cities in one ledger entry!",
          edgeIds: ["f4-d1", "f4-d2", "f4-d3"],
          offsetAmountLT: 85,
          chestsSaved: 5
        },
        {
          id: "f4-n2",
          title: "Bilateral Offset (Venice \u21C4 Bruges)",
          description: "Offset 60 LT between Venice and Bruges, leaving just 15 LT net!",
          edgeIds: ["f4-d4", "f4-d5"],
          offsetAmountLT: 60,
          chestsSaved: 3
        }
      ]
    },
    // FAIR 5: PROVINS SAINT-AYOUL (September) — Autumn Silver Crunch
    {
      index: 4,
      name: "Provins Saint-Ayoul",
      season: "Autumn Fair",
      month: "September 1396",
      locationNote: "Lower-town harvest fair near the abbey of Saint-Ayoul, busy with autumn wool contracts.",
      twistTitle: "Autumn Silver Bullion Shift",
      twistDescription: "Flemish Groot surges to 4 GR = 1 LT and Provins Denier tightens to 16 PD = 1 LT. Stay sharp!",
      guildCreditBonusLT: 40,
      rates: { GR: 4, VG: 4, PD: 16 },
      bills: [
        {
          id: "f5-b1",
          drawer: "Bruges Autumn Looms",
          originCity: "Bruges",
          drawee: "Provins Drapers",
          foreignCurrency: "GR",
          foreignAmount: 280,
          claimedLivres: 70,
          actualLivres: 70,
          sealIntact: true,
          shouldFlag: false,
          issueSummary: "Correct at autumn rate: 280 GR \xF7 4 = 70 LT, seal intact.",
          note: "Autumn dyed wool shipment."
        },
        {
          id: "f5-b2",
          drawer: "Champagne Abbey Treasury",
          originCity: "Provins",
          drawee: "Venice Silk Brokers",
          foreignCurrency: "PD",
          foreignAmount: 640,
          claimedLivres: 32,
          actualLivres: 40,
          sealIntact: true,
          shouldFlag: true,
          issueSummary: "Underpaid! At 16 PD = 1 LT, 640 PD = 40 LT (not 32 LT).",
          note: "Merchant used old 20 PD rate by mistake."
        },
        {
          id: "f5-b3",
          drawer: "Venice Spice Wharf",
          originCity: "Venice",
          drawee: "Ghent Guildhall",
          foreignCurrency: "VG",
          foreignAmount: 320,
          claimedLivres: 80,
          actualLivres: 80,
          sealIntact: false,
          shouldFlag: true,
          issueSummary: "Math checks out (80 LT), but the crimson wax seal is BROKEN!",
          note: "Hold for Guild Warden verification."
        }
      ],
      contracts: [
        {
          id: "f5-c1",
          commodity: "wool",
          title: "Heavy Autumn Cloaking Wool",
          merchantGuild: "Ypres Master Weavers",
          originCity: "Ypres",
          buyerCity: "Provins",
          quantityLabel: "24 Bales of Wool",
          valueLivres: 160,
          promisedDay: 8,
          arrivedDay: 8,
          requiredGrade: "First-Grade",
          deliveredGrade: "First-Grade",
          sealIntact: true,
          hasBreach: false,
          breachReason: "Arrived on Day 8, First-Grade quality, wax seal intact.",
          courtRemedy: "No court action needed."
        },
        {
          id: "f5-c2",
          commodity: "spice",
          title: "Genoese Cinnamon & Anise",
          merchantGuild: "Genoa Spice Factors",
          originCity: "Genoa",
          buyerCity: "Bruges",
          quantityLabel: "7 Chests of Spice",
          valueLivres: 135,
          promisedDay: 7,
          arrivedDay: 6,
          requiredGrade: "First-Grade",
          deliveredGrade: "Standard",
          sealIntact: true,
          hasBreach: true,
          breachReason: "Grade shortfall: Standard spices delivered for a First-Grade contract.",
          courtRemedy: "Merchant Court orders 25 LT grade rebate."
        },
        {
          id: "f5-c3",
          commodity: "spice",
          title: "Florentine Saffron Reserve",
          merchantGuild: "Medici-Era Factors",
          originCity: "Florence",
          buyerCity: "Troyes",
          quantityLabel: "5 Chests of Saffron",
          valueLivres: 145,
          promisedDay: 9,
          arrivedDay: 8,
          requiredGrade: "First-Grade",
          deliveredGrade: "First-Grade",
          sealIntact: true,
          hasBreach: false,
          breachReason: "Early delivery, First-Grade saffron, intact guild seal.",
          courtRemedy: "No court action needed."
        }
      ],
      debts: [
        { id: "f5-d1", fromCity: "Bruges", toCity: "Genoa", amountLT: 110, goodsNote: "Autumn spices" },
        { id: "f5-d2", fromCity: "Genoa", toCity: "Florence", amountLT: 90, goodsNote: "Tuscan banking draft" },
        { id: "f5-d3", fromCity: "Florence", toCity: "Bruges", amountLT: 90, goodsNote: "Flemish tapestry wool" },
        { id: "f5-d4", fromCity: "Provins", toCity: "Venice", amountLT: 65, goodsNote: "Nutmeg & cloves" },
        { id: "f5-d5", fromCity: "Venice", toCity: "Provins", amountLT: 65, goodsNote: "Champagne cloth" }
      ],
      nettingOpportunities: [
        {
          id: "f5-n1",
          title: "Three-Hub Clearing (Bruges \u2192 Genoa \u2192 Florence \u2192 Bruges)",
          description: "Net out 90 LT around the Bruges-Genoa-Florence loop!",
          edgeIds: ["f5-d1", "f5-d2", "f5-d3"],
          offsetAmountLT: 90,
          chestsSaved: 5
        },
        {
          id: "f5-n2",
          title: "Exact Mutual Cancel (Provins \u21C4 Venice)",
          description: "Both hubs owe 65 LT\u2014clear both to zero with no coin chests hauled!",
          edgeIds: ["f5-d4", "f5-d5"],
          offsetAmountLT: 65,
          chestsSaved: 3
        }
      ]
    },
    // FAIR 6: TROYES COLD (November) — Grand Year-End Clearinghouse Audit
    {
      index: 5,
      name: "Troyes Cold Fair",
      season: "Year-End Fair",
      month: "November 1396",
      locationNote: "The St. Remi Closing Fair\u2014all six fairs' final accounts settle before winter snows!",
      twistTitle: "Grand Year-End Clearing Audit",
      twistDescription: "Final 1396 rates: 2.5 GR = 1 LT, 5 VG = 1 LT, 25 PD = 1 LT. Close the year with a spotless ledger!",
      guildCreditBonusLT: 50,
      rates: { GR: 2.5, VG: 5, PD: 25 },
      bills: [
        {
          id: "f6-b1",
          drawer: "Bruges Grand Drapers",
          originCity: "Bruges",
          drawee: "Troyes Clearinghouse",
          foreignCurrency: "GR",
          foreignAmount: 250,
          claimedLivres: 100,
          actualLivres: 100,
          sealIntact: true,
          shouldFlag: false,
          issueSummary: "Exact conversion: 250 GR \xF7 2.5 = 100 LT, seal intact.",
          note: "Year-end Flemish wool settlement."
        },
        {
          id: "f6-b2",
          drawer: "Venice Grand Canal Bank",
          originCity: "Venice",
          drawee: "Troyes Spice Guild",
          foreignCurrency: "VG",
          foreignAmount: 450,
          claimedLivres: 112,
          actualLivres: 90,
          sealIntact: true,
          shouldFlag: true,
          issueSummary: "Overstated! At 5 VG = 1 LT, 450 VG = 90 LT (not 112 LT).",
          note: "Winter spice reserve bill."
        },
        {
          id: "f6-b3",
          drawer: "Troyes Guild of Mercers",
          originCity: "Troyes",
          drawee: "Ghent Loom Hall",
          foreignCurrency: "PD",
          foreignAmount: 1e3,
          claimedLivres: 40,
          actualLivres: 40,
          sealIntact: true,
          shouldFlag: false,
          issueSummary: "Exact: 1000 PD \xF7 25 = 40 LT, unbroken seal.",
          note: "Final fair-duty draft."
        },
        {
          id: "f6-b4",
          drawer: "Genoa Harbor Exchange",
          originCity: "Genoa",
          drawee: "Florence Factor Desk",
          foreignCurrency: "VG",
          foreignAmount: 300,
          claimedLivres: 60,
          actualLivres: 60,
          sealIntact: false,
          shouldFlag: true,
          issueSummary: "Amount matches (60 LT), but the wax seal is BROKEN\u2014must be flagged!",
          note: "Suspicious unsealed year-end draft."
        }
      ],
      contracts: [
        {
          id: "f6-c1",
          commodity: "wool",
          title: "Royal Winter Fleece Reserve",
          merchantGuild: "Ghent Guildmasters",
          originCity: "Ghent",
          buyerCity: "Troyes",
          quantityLabel: "26 Bales of Wool",
          valueLivres: 180,
          promisedDay: 8,
          arrivedDay: 7,
          requiredGrade: "First-Grade",
          deliveredGrade: "First-Grade",
          sealIntact: true,
          hasBreach: false,
          breachReason: "Delivered early in First-Grade condition with intact wax seal.",
          courtRemedy: "No court action needed."
        },
        {
          id: "f6-c2",
          commodity: "spice",
          title: "Winter Solstice Spice Caravan",
          merchantGuild: "Venice Levant Syndicate",
          originCity: "Venice",
          buyerCity: "Bruges",
          quantityLabel: "12 Chests of Spice",
          valueLivres: 195,
          promisedDay: 6,
          arrivedDay: 9,
          requiredGrade: "First-Grade",
          deliveredGrade: "Damaged",
          sealIntact: false,
          hasBreach: true,
          breachReason: "Multiple breaches: 3 days late, Damaged cargo, and Broken seal!",
          courtRemedy: "Merchant Court awards full 45 LT compensation to Bruges buyers."
        },
        {
          id: "f6-c3",
          commodity: "wool",
          title: "Fine Ypres Broadcloth",
          merchantGuild: "Ypres Guild of Clothiers",
          originCity: "Ypres",
          buyerCity: "Florence",
          quantityLabel: "18 Bales of Wool",
          valueLivres: 150,
          promisedDay: 9,
          arrivedDay: 9,
          requiredGrade: "Standard",
          deliveredGrade: "First-Grade",
          sealIntact: true,
          hasBreach: false,
          breachReason: "On time, exceeded Standard grade (First-Grade!), intact seal.",
          courtRemedy: "No court action needed."
        }
      ],
      debts: [
        { id: "f6-d1", fromCity: "Bruges", toCity: "Venice", amountLT: 120, goodsNote: "Year-end spice ledger" },
        { id: "f6-d2", fromCity: "Venice", toCity: "Troyes", amountLT: 105, goodsNote: "Fair clearing balance" },
        { id: "f6-d3", fromCity: "Troyes", toCity: "Bruges", amountLT: 105, goodsNote: "Flemish winter wool" },
        { id: "f6-d4", fromCity: "Ghent", toCity: "Florence", amountLT: 80, goodsNote: "Tuscan silk & alum" },
        { id: "f6-d5", fromCity: "Florence", toCity: "Ghent", amountLT: 80, goodsNote: "Ghent scarlet cloth" }
      ],
      nettingOpportunities: [
        {
          id: "f6-n1",
          title: "Grand European Loop (Bruges \u2192 Venice \u2192 Troyes \u2192 Bruges)",
          description: "Cancel 105 LT around the main European trade ring\u2014saving 6 heavy silver wagons!",
          edgeIds: ["f6-d1", "f6-d2", "f6-d3"],
          offsetAmountLT: 105,
          chestsSaved: 6
        },
        {
          id: "f6-n2",
          title: "Year-End Mutual Clear (Ghent \u21C4 Florence)",
          description: "Cancel 80 LT in both directions so Ghent and Florence settle at 0 LT!",
          edgeIds: ["f6-d4", "f6-d5"],
          offsetAmountLT: 80,
          chestsSaved: 4
        }
      ]
    }
  ];

  // src/data/education.ts
  var CURRENCIES = {
    LT: {
      code: "LT",
      name: "Livre Tournois",
      shortName: "Livres (LT)",
      region: "Champagne Fair Standard",
      symbol: "\u20B6",
      accentColor: "#9c6b1f"
    },
    GR: {
      code: "GR",
      name: "Flemish Groot",
      shortName: "Groot (GR)",
      region: "Bruges & Ghent",
      symbol: "gr",
      accentColor: "#2c5b84"
    },
    VG: {
      code: "VG",
      name: "Venetian Grosso",
      shortName: "Grosso (VG)",
      region: "Venice & Italy",
      symbol: "vg",
      accentColor: "#8d2a2a"
    },
    PD: {
      code: "PD",
      name: "Provins Denier",
      shortName: "Denier (PD)",
      region: "Local Champagne",
      symbol: "d",
      accentColor: "#4c6b3c"
    }
  };
  var TUTORIAL_STEPS = [
    {
      title: "Welcome, Master of Accounts!",
      body: "It is 1396. Merchants from Flanders, Italy, and France meet at the six Champagne Fairs to trade wool and spices. Your job is to check their paperwork, settle debts fairly, and keep heavy silver chests off the dangerous roads.",
      realWorldTip: "Just like modern banks and clearinghouses, medieval fairs made long-distance trade safer and faster."
    },
    {
      title: "Step 1: Read a Bill of Exchange",
      body: `In the "Bills of Exchange" tab, each card is a written promise to pay in a foreign silver coin (like Flemish Groot or Venetian Grosso). Check two things: is the guild wax seal intact, and does the merchant's math match the Fair's exchange rate?`,
      realWorldTip: "A Bill of Exchange was the ancestor of modern checks and bank wire transfers.",
      targetSelector: "#tab-btn-bills",
      tab: "bills"
    },
    {
      title: "Step 2: Use the Silver Conversion Dial",
      body: `Click "Load in Dial" on any bill (or spin the brass dial yourself) to convert foreign silver coins into the Fair's standard unit: Livre Tournois (LT). If the claimed LT matches the dial and the seal is intact, Clear it. If the math is wrong or the seal is broken, Flag it!`,
      realWorldTip: "Formula: Foreign Coins \xF7 Exchange Rate = Livre Tournois (LT).",
      targetSelector: "#currency-dial-panel",
      tab: "bills"
    },
    {
      title: "Step 3: Enforce Guild Contracts",
      body: 'Switch to "Contracts & Shipments" to inspect Flemish wool bales and Italian spice chests. Check the arrival day against the deadline, verify the cargo quality, and check the seal. Approve honest deliveries, or send broken promises to the Merchant Court!',
      realWorldTip: "Fair courts protected buyers and sellers so merchants trusted strangers from faraway cities.",
      targetSelector: "#tab-btn-contracts",
      tab: "contracts"
    },
    {
      title: "Step 4: Net Balances & Save Coin Chests",
      body: 'Finally, open "Settlement & Clearing". Instead of hauling heavy silver chests across Europe, click Netting Offsets to cancel out overlapping debts (for example, if Bruges owes Venice and Venice owes Troyes). Then close the Fair to advance to the next city!',
      realWorldTip: 'Click "Fair Guide" in the top bar anytime to look up terms in plain English.',
      targetSelector: "#tab-btn-settlement",
      tab: "settlement"
    }
  ];
  var CONCEPT_EXPLANATIONS = {
    bills_of_exchange: {
      key: "bills_of_exchange",
      badge: "New Concept",
      title: "What Is a Bill of Exchange?",
      summary: 'Carrying heavy chests of silver coins across medieval Europe risked bandits and muddy roads. Instead, merchants wrote a signed "Bill of Exchange"\u2014a promise that a partner banker at the Fair would pay the debt.',
      howToPlay: "Use the Brass Conversion Dial to check if the bill's claimed Livre Tournois (LT) matches the Fair's official rate, and verify the crimson wax seal is intact.",
      realWorldLink: "Real-World Link: Bills of Exchange evolved into modern bank checks, debit transfers, and international wire payments."
    },
    exchange_rates: {
      key: "exchange_rates",
      badge: "Market Shift",
      title: "Why Do Exchange Rates Shift?",
      summary: "Every medieval city minted its own silver coins with slightly different weight and purity. When lots of merchants arrive needing Venetian Grosso or Flemish Groot, that coin's value rises or falls compared to the Livre Tournois.",
      howToPlay: "Check the new Fair Exchange Rate Board at the top of the Dial each round\u2014rates change between fairs!",
      realWorldLink: "Real-World Link: Today's foreign exchange (FX) markets work the same way when travelers swap dollars, euros, or yen."
    },
    merchant_court: {
      key: "merchant_court",
      badge: "Guild Law",
      title: "The Merchant Court (Lex Mercatoria)",
      summary: "The Champagne Fairs had their own fast, fair judges called Wardens of the Fair. If a guild delivered late, swapped in damaged wool, or forged a wax seal, the Merchant Court ordered a fair refund or fine.",
      howToPlay: 'In the Contracts tab, compare Arrived Day vs. Deadline, Delivered Quality vs. Required Quality, and Seal status. Click "Enforce in Court" whenever a contract is breached.',
      realWorldLink: "Real-World Link: Modern contract law, warranties, and commercial arbitration grew directly out of medieval Merchant Courts."
    },
    netting_balances: {
      key: "netting_balances",
      badge: "Clearinghouse Magic",
      title: "Netting Balances Without Hauling Coins",
      summary: "Suppose Bruges owes Venice 60 LT, and Venice owes Troyes 60 LT. Instead of shipping two heavy silver wagons, the Fair Master cancels the middle leg so Bruges simply pays Troyes 60 LT\u2014cutting coin transport in half!",
      howToPlay: "In the Settlement tab, click each highlighted Netting Offset button to cancel opposing debts and rack up Coin Chests Saved before closing the Fair.",
      realWorldLink: 'Real-World Link: Modern central banks and credit card networks use "net settlement" every night to clear billions of transactions with minimal cash movement.'
    },
    guild_credit: {
      key: "guild_credit",
      badge: "Advanced Finance",
      title: "Guild Credit & Fair-to-Fair Rollovers",
      summary: "Because the Champagne Fairs rotated six times a year, trusted guilds didn't even have to settle every last coin at one fair\u2014they could roll a verified balance forward on credit to the next fair!",
      howToPlay: "Keep your Guild Trust high (75%+) to unlock extra Treasury bonuses from trusted guild credit settlements during the final fairs.",
      realWorldLink: "Real-World Link: Reliable repayment builds a strong credit reputation, just like business credit lines and credit scores today."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Champagne Fair Cycle",
      category: "History",
      plainDefinition: "Six rotating international trade fairs held every year across four towns in Champagne, France (Lagny, Bar-sur-Aube, Provins, and Troyes), connecting northern wool weavers with southern spice traders.",
      example: "A merchant could sell cloth at Lagny in January and collect payment at Troyes in July."
    },
    {
      term: "Bill of Exchange",
      category: "Clearinghouse",
      plainDefinition: "A written, sealed payment order instructing a merchant or banker in another city to pay a set amount of money, so traders didn't have to carry heavy coin chests on the road.",
      example: "Bruges Wool Guild writes a 120 Groot bill payable at Troyes as 60 Livre Tournois."
    },
    {
      term: "Clearinghouse",
      category: "Clearinghouse",
      plainDefinition: "A central accounting desk where all buyers and sellers bring their bills at the end of a fair to compare who owes whom and settle only the leftover differences.",
      example: "The Champagne Fair Master's desk cleared hundreds of accounts in the final days of each fair."
    },
    {
      term: "Netting (Net Balance)",
      category: "Clearinghouse",
      plainDefinition: 'Canceling out overlapping debts so only the remaining difference ("net balance") has to be paid in physical silver.',
      example: "If Venice owes Ghent 50 LT and Ghent owes Venice 50 LT, netting reduces both debts to 0 LT!"
    },
    {
      term: "Silver Standard",
      category: "Currency",
      plainDefinition: "A money system where coin values are based on the weight and purity of real silver inside each coin.",
      example: "Because silver coins varied by city, Fair Masters published official conversion rates at every fair."
    },
    {
      term: "Livre Tournois (LT)",
      category: "Currency",
      plainDefinition: "The standard unit of account used in our Champagne Fair Ledger to compare prices from different regions on one scale.",
      example: "All Flemish Groot, Venetian Grosso, and Provins Denier bills are converted into LT for clearing."
    },
    {
      term: "Flemish Groot (GR)",
      category: "Currency",
      plainDefinition: "A sturdy silver coin minted in Flanders (modern Belgium), widely used by famous wool-weaving guilds in Bruges and Ghent.",
      example: "At 2 Groot per 1 LT, a 100 Groot bill equals 50 LT."
    },
    {
      term: "Venetian Grosso (VG)",
      category: "Currency",
      plainDefinition: "A high-purity silver coin minted by the Republic of Venice for Mediterranean spice and silk trade.",
      example: "At 4 Grosso per 1 LT, a 240 Grosso bill equals 60 LT."
    },
    {
      term: "Provins Denier (PD)",
      category: "Currency",
      plainDefinition: "A smaller local silver penny minted in Champagne, popular for everyday fair expenses and regional trade.",
      example: "At 20 Denier per 1 LT, 600 Denier equals 30 LT."
    },
    {
      term: "Merchant Court",
      category: "Law & Guilds",
      plainDefinition: "A fast, specialized fair court run by Fair Wardens to settle trade disputes, punish broken seals or late deliveries, and keep trade honest.",
      example: "If saffron arrives water-damaged, the Merchant Court orders a partial refund to the buyer."
    }
  ];

  // src/systems/simulation.ts
  var SAVE_KEY = "fair_masters_ledger_progress_v1";
  var DEFAULT_SAVED = {
    schemaVersion: 1,
    bestScore: 0,
    bestChestsSaved: 0,
    fairsCompletedEver: 0,
    tutorialCompleted: false,
    seenConcepts: []
  };
  var FairSimulation = class extends eventemitter3_default {
    state;
    savedProgress = structuredClone(DEFAULT_SAVED);
    fairStartTreasury = 200;
    fairStartTrust = 80;
    fairStartChests = 0;
    unsubscribeAutoSave = null;
    constructor() {
      super();
      this.state = this.createFreshState();
    }
    createFreshState() {
      const firstFair = FAIRS[0];
      return {
        screen: "title",
        activeTab: "bills",
        fairIndex: 0,
        treasuryLT: 200,
        trust: 80,
        coinChestsSaved: 0,
        score: 0,
        totalCorrect: 0,
        totalDecisions: 0,
        selectedBillId: firstFair.bills[0]?.id ?? null,
        dialCurrency: firstFair.bills[0]?.foreignCurrency ?? "GR",
        dialAmount: firstFair.bills[0]?.foreignAmount ?? 120,
        bills: [],
        contracts: [],
        debts: [],
        nettingOpportunities: [],
        settlementFinalized: false,
        tutorialActive: false,
        tutorialStep: 0,
        seenConcepts: [],
        activeConcept: null,
        glossaryOpen: false,
        lastSummary: null,
        bestScore: this.savedProgress.bestScore,
        paused: false,
        elapsedSeconds: 0
      };
    }
    async hydrate() {
      try {
        const loaded = await loadState(SAVE_KEY, DEFAULT_SAVED);
        if (loaded && typeof loaded === "object") {
          this.savedProgress = {
            ...structuredClone(DEFAULT_SAVED),
            ...loaded,
            bestScore: Number.isFinite(loaded.bestScore) ? loaded.bestScore : 0,
            bestChestsSaved: Number.isFinite(loaded.bestChestsSaved) ? loaded.bestChestsSaved : 0,
            fairsCompletedEver: Number.isFinite(loaded.fairsCompletedEver) ? loaded.fairsCompletedEver : 0,
            seenConcepts: Array.isArray(loaded.seenConcepts) ? loaded.seenConcepts : []
          };
          this.state.bestScore = this.savedProgress.bestScore;
        }
      } catch {
      }
      this.unsubscribeAutoSave = registerAutoSave(
        () => this.buildProgressPayload(),
        { intervalMs: 15e3, key: SAVE_KEY }
      );
      this.emit("change");
    }
    buildProgressPayload() {
      return {
        schemaVersion: 1,
        bestScore: Math.max(this.savedProgress.bestScore, this.state.score),
        bestChestsSaved: Math.max(this.savedProgress.bestChestsSaved, this.state.coinChestsSaved),
        fairsCompletedEver: this.savedProgress.fairsCompletedEver,
        tutorialCompleted: this.savedProgress.tutorialCompleted,
        seenConcepts: Array.from(/* @__PURE__ */ new Set([...this.savedProgress.seenConcepts, ...this.state.seenConcepts]))
      };
    }
    persist() {
      this.savedProgress = this.buildProgressPayload();
      this.state.bestScore = this.savedProgress.bestScore;
      void saveState(SAVE_KEY, this.savedProgress);
    }
    getCurrentFair() {
      return FAIRS[Math.max(0, Math.min(FAIRS.length - 1, this.state.fairIndex))];
    }
    convertToLivres(currency, amount) {
      const rate = this.getCurrentFair().rates[currency];
      const raw = amount / rate;
      return Math.round(raw * 10) / 10;
    }
    startNewGame(withTutorial) {
      this.state = this.createFreshState();
      this.state.screen = "playing";
      this.state.bestScore = this.savedProgress.bestScore;
      const showTutorial = withTutorial ?? !this.savedProgress.tutorialCompleted;
      this.state.tutorialActive = showTutorial;
      this.state.tutorialStep = 0;
      this.loadFair(0, !showTutorial);
      this.emit("change");
    }
    loadFair(index, triggerConcept = true) {
      const fair = FAIRS[index];
      if (!fair) return;
      this.state.fairIndex = index;
      this.state.activeTab = "bills";
      this.state.bills = fair.bills.map((b) => ({ ...b, status: "pending" }));
      this.state.contracts = fair.contracts.map((c) => ({ ...c, status: "pending" }));
      this.state.debts = fair.debts.map((d) => ({ ...d, originalAmountLT: d.amountLT }));
      this.state.nettingOpportunities = fair.nettingOpportunities.map((n) => ({ ...n, applied: false }));
      this.state.settlementFinalized = false;
      this.state.lastSummary = null;
      const firstBill = this.state.bills[0];
      if (firstBill) {
        this.state.selectedBillId = firstBill.id;
        this.state.dialCurrency = firstBill.foreignCurrency;
        this.state.dialAmount = firstBill.foreignAmount;
      } else {
        this.state.selectedBillId = null;
      }
      this.fairStartTreasury = this.state.treasuryLT;
      this.fairStartTrust = this.state.trust;
      this.fairStartChests = this.state.coinChestsSaved;
      if (triggerConcept && fair.conceptTrigger) {
        this.maybeTriggerConcept(fair.conceptTrigger);
      }
      this.emit("change");
    }
    maybeTriggerConcept(concept) {
      if (this.state.tutorialActive) return;
      if (this.state.seenConcepts.includes(concept)) return;
      this.state.seenConcepts.push(concept);
      this.state.activeConcept = concept;
      this.persist();
      this.emit("change");
    }
    dismissConcept() {
      this.state.activeConcept = null;
      this.emit("change");
    }
    setTab(tab) {
      if (this.state.activeTab === tab) return;
      this.state.activeTab = tab;
      if (tab === "contracts") {
        this.maybeTriggerConcept("merchant_court");
      } else if (tab === "settlement") {
        this.maybeTriggerConcept("netting_balances");
      }
      this.emit("sfx", "parchment");
      this.emit("change");
    }
    selectBill(billId) {
      const bill = this.state.bills.find((b) => b.id === billId);
      if (!bill) return;
      this.state.selectedBillId = bill.id;
      this.state.dialCurrency = bill.foreignCurrency;
      this.state.dialAmount = bill.foreignAmount;
      this.emit("sfx", "dial");
      this.emit("change");
    }
    setDialCurrency(currency) {
      this.state.dialCurrency = currency;
      this.emit("sfx", "dial");
      this.emit("change");
    }
    setDialAmount(amount) {
      const clamped = Math.max(0, Math.min(1200, Math.round(amount)));
      if (clamped === this.state.dialAmount) return;
      this.state.dialAmount = clamped;
      this.emit("sfx", "dial");
      this.emit("change");
    }
    decideBill(billId, action) {
      const bill = this.state.bills.find((b) => b.id === billId);
      if (!bill || bill.status !== "pending") return;
      const correct = action === "flag" ? bill.shouldFlag : !bill.shouldFlag;
      bill.status = action === "clear" ? "cleared" : "flagged";
      bill.outcomeCorrect = correct;
      this.state.totalDecisions += 1;
      if (correct) {
        this.state.totalCorrect += 1;
        const reward = action === "clear" ? 20 : 25;
        this.state.treasuryLT += reward;
        this.state.trust = Math.min(100, this.state.trust + 4);
        this.state.score += 120;
        bill.feedbackText = action === "clear" ? `Cleared accurately (+${reward} LT fee). ${bill.issueSummary}` : `Caught error & flagged (+${reward} LT audit reward). ${bill.issueSummary}`;
        this.emit("sfx", action === "clear" ? "seal" : "quill");
        this.emit("toast", {
          tone: "good",
          title: action === "clear" ? "Bill Cleared!" : "Discrepancy Flagged!",
          detail: bill.feedbackText
        });
      } else {
        this.state.treasuryLT = Math.max(0, this.state.treasuryLT - 15);
        this.state.trust = Math.max(15, this.state.trust - 9);
        bill.feedbackText = action === "clear" ? `Audit slip (-15 LT): ${bill.issueSummary}` : `False alarm (-15 LT): ${bill.issueSummary}`;
        this.emit("sfx", "dispute");
        this.emit("toast", {
          tone: "warn",
          title: "Ledger Discrepancy",
          detail: bill.feedbackText
        });
      }
      const nextPending = this.state.bills.find((b) => b.status === "pending");
      if (nextPending) {
        this.state.selectedBillId = nextPending.id;
        this.state.dialCurrency = nextPending.foreignCurrency;
        this.state.dialAmount = nextPending.foreignAmount;
      }
      this.emit("change");
    }
    decideContract(contractId, action) {
      const contract = this.state.contracts.find((c) => c.id === contractId);
      if (!contract || contract.status !== "pending") return;
      const correct = action === "enforce" ? contract.hasBreach : !contract.hasBreach;
      contract.status = action === "approve" ? "approved" : "enforced";
      contract.outcomeCorrect = correct;
      this.state.totalDecisions += 1;
      if (correct) {
        this.state.totalCorrect += 1;
        const reward = action === "enforce" ? 30 : 25;
        this.state.treasuryLT += reward;
        this.state.trust = Math.min(100, this.state.trust + 5);
        this.state.score += 140;
        contract.feedbackText = action === "approve" ? `Contract honored (+${reward} LT). ${contract.breachReason}` : `Merchant Court ruled justly (+${reward} LT). ${contract.courtRemedy}`;
        this.emit("sfx", action === "approve" ? "seal" : "chime");
        this.emit("toast", {
          tone: "good",
          title: action === "approve" ? "Shipment Approved!" : "Merchant Court Enforced!",
          detail: contract.feedbackText
        });
      } else {
        this.state.treasuryLT = Math.max(0, this.state.treasuryLT - 20);
        this.state.trust = Math.max(15, this.state.trust - 10);
        contract.feedbackText = action === "approve" ? `Missed breach (-20 LT): ${contract.breachReason}` : `Unfair court ruling (-20 LT): ${contract.breachReason}`;
        this.emit("sfx", "dispute");
        this.emit("toast", {
          tone: "warn",
          title: "Guild Complaint",
          detail: contract.feedbackText
        });
      }
      this.emit("change");
    }
    applyNetting(opportunityId) {
      const opp = this.state.nettingOpportunities.find((n) => n.id === opportunityId);
      if (!opp || opp.applied) return;
      opp.applied = true;
      for (const edgeId of opp.edgeIds) {
        const edge = this.state.debts.find((d) => d.id === edgeId);
        if (edge) {
          edge.amountLT = Math.max(0, edge.amountLT - opp.offsetAmountLT);
        }
      }
      this.state.coinChestsSaved += opp.chestsSaved;
      const feeEarned = opp.chestsSaved * 12;
      this.state.treasuryLT += feeEarned;
      this.state.trust = Math.min(100, this.state.trust + 4);
      this.state.score += opp.chestsSaved * 85;
      this.emit("sfx", "coin");
      this.emit("toast", {
        tone: "good",
        title: `Netted ${opp.offsetAmountLT} LT!`,
        detail: `Saved ${opp.chestsSaved} heavy silver chests from the roads (+${feeEarned} LT clearing fee).`
      });
      this.emit("change");
    }
    getPendingCounts() {
      return {
        bills: this.state.bills.filter((b) => b.status === "pending").length,
        contracts: this.state.contracts.filter((c) => c.status === "pending").length,
        netting: this.state.nettingOpportunities.filter((n) => !n.applied).length
      };
    }
    canCloseFair() {
      const pending = this.getPendingCounts();
      return pending.bills === 0 && pending.contracts === 0;
    }
    closeCurrentFair() {
      if (!this.canCloseFair()) {
        this.emit("sfx", "dispute");
        this.emit("toast", {
          tone: "warn",
          title: "Pending Ledger Items",
          detail: "Please finish all Bills of Exchange and Guild Contracts before closing this Fair."
        });
        return;
      }
      const fair = this.getCurrentFair();
      let creditBonus = 0;
      if (fair.guildCreditBonusLT && this.state.trust >= 75) {
        creditBonus = fair.guildCreditBonusLT;
        this.state.treasuryLT += creditBonus;
        this.state.score += creditBonus * 3;
      }
      const billsCorrect = this.state.bills.filter((b) => b.outcomeCorrect).length;
      const contractsCorrect = this.state.contracts.filter((c) => c.outcomeCorrect).length;
      const nettingDone = this.state.nettingOpportunities.filter((n) => n.applied).length;
      const totalTasks = this.state.bills.length + this.state.contracts.length + this.state.nettingOpportunities.length;
      const doneWell = billsCorrect + contractsCorrect + nettingDone;
      const ratio = totalTasks > 0 ? doneWell / totalTasks : 1;
      let grade = "Needs Review";
      if (ratio >= 0.92) grade = "Masterful";
      else if (ratio >= 0.72) grade = "Commendable";
      else if (ratio >= 0.5) grade = "Passable";
      this.state.settlementFinalized = true;
      this.state.lastSummary = {
        fairIndex: fair.index,
        fairName: fair.name,
        billsCorrect,
        billsTotal: this.state.bills.length,
        contractsCorrect,
        contractsTotal: this.state.contracts.length,
        nettingDone,
        nettingTotal: this.state.nettingOpportunities.length,
        chestsSavedThisFair: this.state.coinChestsSaved - this.fairStartChests,
        treasuryEarnedThisFair: this.state.treasuryLT - this.fairStartTreasury,
        trustDelta: this.state.trust - this.fairStartTrust,
        grade
      };
      this.savedProgress.fairsCompletedEver += 1;
      this.persist();
      this.state.screen = fair.index >= FAIRS.length - 1 ? "gameover" : "fair_summary";
      this.emit("sfx", "chime");
      this.emit("change");
    }
    advanceToNextFair() {
      if (this.state.fairIndex + 1 >= FAIRS.length) {
        this.state.screen = "gameover";
        this.emit("change");
        return;
      }
      this.state.screen = "playing";
      this.loadFair(this.state.fairIndex + 1, true);
      this.emit("sfx", "parchment");
      this.emit("change");
    }
    nextTutorialStep() {
      if (!this.state.tutorialActive) return;
      if (this.state.tutorialStep + 1 >= TUTORIAL_STEPS.length) {
        this.finishTutorial();
        return;
      }
      this.state.tutorialStep += 1;
      const step = TUTORIAL_STEPS[this.state.tutorialStep];
      if (step?.tab) {
        this.state.activeTab = step.tab;
      }
      this.emit("sfx", "parchment");
      this.emit("change");
    }
    prevTutorialStep() {
      if (!this.state.tutorialActive || this.state.tutorialStep <= 0) return;
      this.state.tutorialStep -= 1;
      const step = TUTORIAL_STEPS[this.state.tutorialStep];
      if (step?.tab) {
        this.state.activeTab = step.tab;
      }
      this.emit("sfx", "parchment");
      this.emit("change");
    }
    finishTutorial() {
      this.state.tutorialActive = false;
      this.state.activeTab = "bills";
      this.savedProgress.tutorialCompleted = true;
      this.persist();
      const fair = this.getCurrentFair();
      if (fair.conceptTrigger) {
        this.maybeTriggerConcept(fair.conceptTrigger);
      }
      this.emit("sfx", "chime");
      this.emit("change");
    }
    toggleGlossary(open) {
      this.state.glossaryOpen = open ?? !this.state.glossaryOpen;
      this.emit("sfx", "parchment");
      this.emit("change");
    }
    stepTime(seconds) {
      if (!this.state.paused && this.state.screen === "playing") {
        this.state.elapsedSeconds += seconds;
      }
    }
    dispose() {
      this.unsubscribeAutoSave?.();
    }
  };

  // src/ui/currencyDial.ts
  function renderCurrencyDialHtml(props) {
    const { rates, currency, amount, convertedLT, selectedBill } = props;
    const info = CURRENCIES[currency];
    const rate = rates[currency];
    const clamped = Math.max(0, Math.min(1200, amount));
    const needleAngle = -135 + clamped / 1200 * 270;
    let comparisonHtml = "";
    if (selectedBill && selectedBill.status === "pending") {
      const sameCurrency = selectedBill.foreignCurrency === currency;
      const sameAmount = selectedBill.foreignAmount === amount;
      if (sameCurrency && sameAmount) {
        const mathMatches = Math.abs(convertedLT - selectedBill.claimedLivres) < 0.05;
        if (!selectedBill.sealIntact) {
          comparisonHtml = `
          <div class="dial-compare warn">
            <strong>Seal Alert:</strong> Math is ${mathMatches ? "correct" : "off"}, but this bill's guild wax seal is <b>BROKEN</b>!
          </div>`;
        } else if (mathMatches) {
          comparisonHtml = `
          <div class="dial-compare match">
            <strong>Matches Selected Bill:</strong> Claimed ${selectedBill.claimedLivres} LT equals ${convertedLT} LT &amp; seal is intact.
          </div>`;
        } else {
          comparisonHtml = `
          <div class="dial-compare warn">
            <strong>Math Mismatch!</strong> Bill claims <b>${selectedBill.claimedLivres} LT</b>, but Dial shows <b>${convertedLT} LT</b>.
          </div>`;
        }
      } else {
        comparisonHtml = `
        <div class="dial-compare neutral">
          Comparing manually. <button type="button" class="link-btn" data-action="load-selected-bill">Sync to Selected Bill (${selectedBill.foreignAmount} ${selectedBill.foreignCurrency})</button>
        </div>`;
      }
    }
    const currencyCodes = ["GR", "VG", "PD"];
    return `
    <aside id="currency-dial-panel" class="dial-panel parchment-card" aria-label="Silver Currency Conversion Dial">
      <div class="dial-header">
        <div>
          <h3 class="section-title">Silver Conversion Dial</h3>
          <p class="section-sub">Convert foreign silver into Fair Livre Tournois (LT)</p>
        </div>
      </div>

      <div class="rate-board" aria-label="Current Fair Exchange Rates">
        ${currencyCodes.map((code) => {
      const c = CURRENCIES[code];
      const active = code === currency ? "active" : "";
      return `
              <button type="button" class="rate-chip ${active}" data-action="dial-currency" data-currency="${code}">
                <span class="rate-code" style="color:${c.accentColor}">${code}</span>
                <span class="rate-val">${rates[code]} = 1 LT</span>
                <span class="rate-region">${c.name}</span>
              </button>`;
    }).join("")}
      </div>

      <div class="dial-wheel-wrap">
        <svg class="brass-dial-svg" viewBox="0 0 220 170" role="img" aria-label="Interactive Brass Conversion Wheel">
          <defs>
            <radialGradient id="brassRim" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stop-color="#f3d893"/>
              <stop offset="68%" stop-color="#c8943a"/>
              <stop offset="100%" stop-color="#7c5218"/>
            </radialGradient>
            <radialGradient id="dialFace" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stop-color="#fbf3df"/>
              <stop offset="100%" stop-color="#e3cfa4"/>
            </radialGradient>
          </defs>
          <!-- Outer brass ring -->
          <circle cx="110" cy="96" r="72" fill="url(#brassRim)" stroke="#5b3a10" stroke-width="2.5"/>
          <circle cx="110" cy="96" r="61" fill="url(#dialFace)" stroke="#8b6224" stroke-width="1.5"/>
          <!-- Engraved tick arc -->
          <path d="M 65 138 A 62 62 0 1 1 155 138" fill="none" stroke="#9e7430" stroke-width="1.5" stroke-dasharray="3 5"/>
          <!-- Scale labels -->
          <text x="58" y="147" font-size="10" fill="#5e4321" font-family="Spectral, serif" text-anchor="middle">0</text>
          <text x="110" y="47" font-size="10" fill="#5e4321" font-family="Spectral, serif" text-anchor="middle">600</text>
          <text x="162" y="147" font-size="10" fill="#5e4321" font-family="Spectral, serif" text-anchor="middle">1200</text>
          <!-- Rotating brass pointer -->
          <g transform="translate(110,96) rotate(${needleAngle})">
            <polygon points="0,-52 5,8 0,15 -5,8" fill="#8e2323" stroke="#471111" stroke-width="1"/>
            <circle cx="0" cy="0" r="7" fill="url(#brassRim)" stroke="#5b3a10" stroke-width="1.5"/>
          </g>
          <!-- Digital-style parchment plaque -->
          <rect x="44" y="128" width="132" height="34" rx="6" fill="#2a1c11" stroke="#c29238" stroke-width="1.5"/>
          <text x="110" y="149" font-size="16" font-weight="bold" fill="#f7e2a8" font-family="Spectral, serif" text-anchor="middle">
            ${convertedLT} LT
          </text>
        </svg>
      </div>

      <div class="dial-formula">
        <span class="formula-pill">${amount} ${info.code}</span>
        <span class="formula-op">\xF7</span>
        <span class="formula-pill">${rate} (${info.code}/LT)</span>
        <span class="formula-op">=</span>
        <span class="formula-result">${convertedLT} LT</span>
      </div>

      <div class="dial-controls">
        <div class="dial-slider-row">
          <button type="button" class="step-btn" data-action="dial-step" data-delta="-20" aria-label="Decrease by 20">\u221220</button>
          <input
            id="dial-range-input"
            type="range"
            min="0"
            max="1200"
            step="10"
            value="${amount}"
            aria-label="Foreign coin amount"
          />
          <button type="button" class="step-btn" data-action="dial-step" data-delta="20" aria-label="Increase by 20">+20</button>
        </div>
      </div>

      ${comparisonHtml}
    </aside>
  `;
  }

  // src/ui/dashboard.ts
  var DashboardUI = class {
    root;
    sim;
    audio;
    toast = null;
    toastTimer = null;
    glossaryFilter = "All";
    constructor(root, sim, audio) {
      this.root = root;
      this.sim = sim;
      this.audio = audio;
      this.sim.on("change", () => this.render());
      this.sim.on("sfx", (name) => {
        this.audio.play(name);
      });
      this.sim.on("toast", (t) => this.showToast(t));
      this.root.addEventListener("click", (e) => this.handleClick(e));
      this.root.addEventListener("input", (e) => this.handleInput(e));
    }
    showToast(toast) {
      this.toast = toast;
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.renderToastOnly();
      this.toastTimer = window.setTimeout(() => {
        this.toast = null;
        this.renderToastOnly();
      }, 4200);
    }
    renderToastOnly() {
      const slot = this.root.querySelector("#toast-slot");
      if (!slot) return;
      if (!this.toast) {
        slot.innerHTML = "";
        return;
      }
      slot.innerHTML = `
      <div class="toast-banner toast-${this.toast.tone}" role="status" aria-live="polite">
        <strong>${this.toast.title}</strong>
        <span>${this.toast.detail}</span>
      </div>`;
    }
    handleInput(e) {
      const target = e.target;
      if (!target) return;
      if (target.id === "dial-range-input") {
        this.audio.unlockAndStartBgm();
        const val = Number(target.value);
        if (Number.isFinite(val)) {
          this.sim.setDialAmount(val);
        }
      }
    }
    handleClick(e) {
      const target = e.target?.closest("[data-action]");
      if (!target) return;
      this.audio.unlockAndStartBgm();
      const action = target.dataset.action;
      switch (action) {
        case "start-game":
          this.sim.startNewGame(true);
          this.audio.play("chime");
          break;
        case "start-quick":
          this.sim.startNewGame(false);
          this.audio.play("chime");
          break;
        case "switch-tab": {
          const tab = target.dataset.tab;
          if (tab) this.sim.setTab(tab);
          break;
        }
        case "select-bill": {
          const id = target.dataset.id;
          if (id) this.sim.selectBill(id);
          break;
        }
        case "load-selected-bill": {
          const id = this.sim.state.selectedBillId;
          if (id) this.sim.selectBill(id);
          break;
        }
        case "dial-currency": {
          const cur = target.dataset.currency;
          if (cur) this.sim.setDialCurrency(cur);
          break;
        }
        case "dial-step": {
          const delta = Number(target.dataset.delta || 0);
          this.sim.setDialAmount(this.sim.state.dialAmount + delta);
          break;
        }
        case "clear-bill": {
          const id = target.dataset.id;
          if (id) this.sim.decideBill(id, "clear");
          break;
        }
        case "flag-bill": {
          const id = target.dataset.id;
          if (id) this.sim.decideBill(id, "flag");
          break;
        }
        case "approve-contract": {
          const id = target.dataset.id;
          if (id) this.sim.decideContract(id, "approve");
          break;
        }
        case "enforce-contract": {
          const id = target.dataset.id;
          if (id) this.sim.decideContract(id, "enforce");
          break;
        }
        case "apply-netting": {
          const id = target.dataset.id;
          if (id) this.sim.applyNetting(id);
          break;
        }
        case "close-fair":
          this.sim.closeCurrentFair();
          break;
        case "next-fair":
          this.sim.advanceToNextFair();
          break;
        case "tutorial-next":
          this.sim.nextTutorialStep();
          break;
        case "tutorial-prev":
          this.sim.prevTutorialStep();
          break;
        case "tutorial-skip":
          this.sim.finishTutorial();
          break;
        case "dismiss-concept":
          this.sim.dismissConcept();
          break;
        case "open-glossary":
          this.sim.toggleGlossary(true);
          break;
        case "close-glossary":
          this.sim.toggleGlossary(false);
          break;
        case "filter-glossary": {
          this.glossaryFilter = target.dataset.cat || "All";
          this.audio.play("parchment");
          this.render();
          break;
        }
        case "toggle-mute":
          this.audio.toggleMute();
          this.render();
          break;
        case "replay-tutorial":
          this.sim.state.glossaryOpen = false;
          this.sim.state.tutorialActive = true;
          this.sim.state.tutorialStep = 0;
          this.sim.state.activeTab = "bills";
          this.audio.play("parchment");
          this.render();
          break;
      }
    }
    render() {
      const s = this.sim.state;
      const fair = this.sim.getCurrentFair();
      if (s.screen === "title") {
        this.root.innerHTML = this.renderTitleScreen();
        return;
      }
      if (s.screen === "fair_summary") {
        this.root.innerHTML = this.renderFairSummaryModal();
        return;
      }
      if (s.screen === "gameover") {
        this.root.innerHTML = this.renderVictoryModal();
        return;
      }
      if (s.glossaryOpen) {
        this.root.innerHTML = this.renderGlossaryModal();
        return;
      }
      if (!s.tutorialActive && s.activeConcept) {
        this.root.innerHTML = this.renderConceptModal();
        return;
      }
      const pending = this.sim.getPendingCounts();
      const muted = this.audio.isMuted();
      this.root.innerHTML = `
      <div class="dashboard-shell">
        <header class="top-bar">
          <div class="fair-identity">
            <img class="mini-emblem" src="assets/images/fair_banner_emblem.png" alt="Champagne Fair Crest" />
            <div class="fair-title-block">
              <div class="fair-cycle-pill">Fair ${fair.index + 1} of ${FAIRS.length} \xB7 ${fair.month}</div>
              <h1 class="fair-name">${fair.name}</h1>
            </div>
          </div>

          <div class="hud-metrics" aria-label="Account Metrics">
            <div class="metric-chip" title="Your Clearinghouse Treasury in Livre Tournois">
              <span class="metric-label">Treasury</span>
              <span class="metric-value gold-text">${s.treasuryLT} LT</span>
            </div>
            <div class="metric-chip" title="Reputation with European Merchant Guilds">
              <span class="metric-label">Guild Trust</span>
              <div class="trust-row">
                <div class="trust-track"><div class="trust-fill" style="width:${s.trust}%"></div></div>
                <span class="metric-value">${s.trust}%</span>
              </div>
            </div>
            <div class="metric-chip" title="Heavy silver coin chests kept off the roads through netting">
              <span class="metric-label">Chests Saved</span>
              <span class="metric-value crimson-text">${s.coinChestsSaved}</span>
            </div>
          </div>

          <div class="top-actions">
            <button type="button" class="icon-btn" data-action="open-glossary" aria-label="Open Fair Master's Guide Glossary">
              Fair Guide
            </button>
            <button type="button" class="icon-btn" data-action="toggle-mute" aria-label="${muted ? "Unmute audio" : "Mute audio"}">
              ${muted ? "Muted" : "Audio On"}
            </button>
          </div>
        </header>

        <section class="fair-notice-strip">
          <div class="notice-badge">${fair.twistTitle}</div>
          <p class="notice-text">${fair.twistDescription}</p>
        </section>

        <nav class="ledger-tabs" role="tablist" aria-label="Ledger Sections">
          <button
            id="tab-btn-bills"
            type="button"
            role="tab"
            aria-selected="${s.activeTab === "bills"}"
            class="ledger-tab ${s.activeTab === "bills" ? "active" : ""}"
            data-action="switch-tab"
            data-tab="bills"
          >
            <span>1. Bills of Exchange</span>
            ${pending.bills > 0 ? `<span class="tab-badge">${pending.bills}</span>` : `<span class="tab-badge done">\u2713</span>`}
          </button>

          <button
            id="tab-btn-contracts"
            type="button"
            role="tab"
            aria-selected="${s.activeTab === "contracts"}"
            class="ledger-tab ${s.activeTab === "contracts" ? "active" : ""}"
            data-action="switch-tab"
            data-tab="contracts"
          >
            <span>2. Contracts &amp; Shipments</span>
            ${pending.contracts > 0 ? `<span class="tab-badge">${pending.contracts}</span>` : `<span class="tab-badge done">\u2713</span>`}
          </button>

          <button
            id="tab-btn-settlement"
            type="button"
            role="tab"
            aria-selected="${s.activeTab === "settlement"}"
            class="ledger-tab ${s.activeTab === "settlement" ? "active" : ""}"
            data-action="switch-tab"
            data-tab="settlement"
          >
            <span>3. Settlement &amp; Clearing</span>
            ${pending.netting > 0 ? `<span class="tab-badge gold">${pending.netting}</span>` : `<span class="tab-badge done">\u2713</span>`}
          </button>
        </nav>

        <main class="ledger-main">
          ${s.tutorialActive ? this.renderTutorialBanner() : ""}
          ${this.renderActiveTab()}
        </main>

        <div id="toast-slot"></div>
      </div>
    `;
      this.renderToastOnly();
    }
    renderTitleScreen() {
      const best = this.sim.state.bestScore;
      return `
      <div class="title-overlay">
        <div class="title-charter parchment-card">
          <img class="title-emblem" src="assets/images/fair_banner_emblem.png" alt="The Fair Master's Ledger Guild Crest" />
          <div class="title-eyebrow">Anno Domini 1396 \xB7 County of Champagne</div>
          <h1 class="title-heading">The Fair Master's Ledger</h1>
          <p class="title-lead">
            Step into the shoes of the <strong>Champagne Fair Master of Accounts</strong>.
            Reconcile silver currencies across six rotating fairs, enforce guild wool &amp; spice contracts,
            and net European balances without hauling heavy coin chests!
          </p>

          <div class="title-pillars">
            <div class="pillar-item">
              <strong>6 Rotating Fairs</strong>
              <span>Lagny to Troyes Cold</span>
            </div>
            <div class="pillar-item">
              <strong>Silver Conversion Dial</strong>
              <span>Groot, Grosso &amp; Denier</span>
            </div>
            <div class="pillar-item">
              <strong>Clearinghouse Netting</strong>
              <span>Cancel overlapping debts</span>
            </div>
          </div>

          <div class="title-cta-row">
            <button id="btn-start-game" type="button" class="primary-btn large-btn" data-action="start-game">
              Start the 1396 Ledger
            </button>
            ${best > 0 ? `<button type="button" class="secondary-btn" data-action="start-quick">Quick Start (Skip Tutorial)</button>` : ""}
          </div>

          ${best > 0 ? `<div class="best-score-note">Highest Master's Score: <strong>${best}</strong></div>` : ""}
        </div>
      </div>
    `;
    }
    renderActiveTab() {
      const tab = this.sim.state.activeTab;
      if (tab === "bills") return this.renderBillsTab();
      if (tab === "contracts") return this.renderContractsTab();
      return this.renderSettlementTab();
    }
    renderBillsTab() {
      const s = this.sim.state;
      const fair = this.sim.getCurrentFair();
      const selectedBill = s.bills.find((b) => b.id === s.selectedBillId) ?? null;
      const convertedLT = this.sim.convertToLivres(s.dialCurrency, s.dialAmount);
      const billsHtml = s.bills.map((bill) => {
        const cur = CURRENCIES[bill.foreignCurrency];
        const isSelected = bill.id === s.selectedBillId;
        const statusClass = bill.status === "pending" ? isSelected ? "selected" : "" : bill.outcomeCorrect ? "resolved-good" : "resolved-bad";
        return `
          <article class="ledger-card bill-card ${statusClass}" data-bill-id="${bill.id}">
            <div class="card-top-row">
              <div>
                <div class="card-kicker">${bill.originCity} \u2192 ${bill.drawee}</div>
                <h3 class="card-title">${bill.drawer}</h3>
              </div>
              <div class="seal-pill ${bill.sealIntact ? "seal-ok" : "seal-broken"}">
                ${bill.sealIntact ? `<img class="seal-tiny" src="assets/images/wax_seal.png" alt="Intact Wax Seal" /><span>Seal Intact</span>` : `<span>\u2715 Seal Broken</span>`}
              </div>
            </div>

            <p class="card-note">${bill.note}</p>

            <div class="bill-figures">
              <div class="figure-box">
                <span class="fig-label">Draft Amount</span>
                <strong class="fig-value" style="color:${cur.accentColor}">${bill.foreignAmount} ${bill.foreignCurrency}</strong>
              </div>
              <div class="figure-arrow">\u2192</div>
              <div class="figure-box">
                <span class="fig-label">Claimed Value</span>
                <strong class="fig-value">${bill.claimedLivres} LT</strong>
              </div>
            </div>

            ${bill.status === "pending" ? `
                  <div class="card-actions">
                    <button type="button" class="ghost-btn" data-action="select-bill" data-id="${bill.id}">
                      Check in Dial
                    </button>
                    <button type="button" class="approve-btn" data-action="clear-bill" data-id="${bill.id}">
                      Clear Bill
                    </button>
                    <button type="button" class="flag-btn" data-action="flag-bill" data-id="${bill.id}">
                      Flag Error
                    </button>
                  </div>` : `
                  <div class="card-feedback ${bill.outcomeCorrect ? "good" : "bad"}">
                    <strong>${bill.status === "cleared" ? "Cleared" : "Flagged"}:</strong> ${bill.feedbackText}
                  </div>`}
          </article>
        `;
      }).join("");
      const allBillsDone = s.bills.every((b) => b.status !== "pending");
      return `
      <div class="bills-layout">
        <div class="bills-column">
          <div class="column-header">
            <h2 class="section-title">Incoming Bills of Exchange</h2>
            <p class="section-sub">Check each draft's wax seal and verify the silver conversion on the brass dial.</p>
          </div>
          <div class="card-stack">
            ${billsHtml}
          </div>
          ${allBillsDone ? `
                <div class="next-step-banner">
                  <span>All Bills of Exchange reviewed for ${fair.name}!</span>
                  <button type="button" class="primary-btn" data-action="switch-tab" data-tab="contracts">
                    Proceed to Contracts \u2192
                  </button>
                </div>` : ""}
        </div>

        ${renderCurrencyDialHtml({
        rates: fair.rates,
        currency: s.dialCurrency,
        amount: s.dialAmount,
        convertedLT,
        selectedBill
      })}
      </div>
    `;
    }
    renderContractsTab() {
      const s = this.sim.state;
      const fair = this.sim.getCurrentFair();
      const cardsHtml = s.contracts.map((c) => {
        const iconSrc = c.commodity === "wool" ? "assets/images/wool_bale_icon.png" : "assets/images/spice_crate_icon.png";
        const late = c.arrivedDay > c.promisedDay;
        const gradeBad = c.deliveredGrade === "Damaged" || c.requiredGrade === "First-Grade" && c.deliveredGrade !== "First-Grade";
        const statusClass = c.status === "pending" ? "" : c.outcomeCorrect ? "resolved-good" : "resolved-bad";
        return `
          <article class="ledger-card contract-card ${statusClass}">
            <div class="contract-head">
              <img class="cargo-icon" src="${iconSrc}" alt="${c.commodity === "wool" ? "Flemish Wool Bale" : "Italian Spice Chest"}" />
              <div class="contract-head-text">
                <div class="card-kicker">${c.originCity} \u2192 ${c.buyerCity} \xB7 ${c.quantityLabel}</div>
                <h3 class="card-title">${c.title}</h3>
                <div class="contract-guild">${c.merchantGuild} \xB7 Value: <strong>${c.valueLivres} LT</strong></div>
              </div>
            </div>

            <div class="inspection-grid">
              <div class="inspect-cell ${late ? "cell-alert" : "cell-ok"}">
                <span class="fig-label">Delivery Schedule</span>
                <strong>Day ${c.arrivedDay} / Due Day ${c.promisedDay}</strong>
                <span class="inspect-tag">${late ? "Late Arrival" : "On Time"}</span>
              </div>
              <div class="inspect-cell ${gradeBad ? "cell-alert" : "cell-ok"}">
                <span class="fig-label">Cargo Quality</span>
                <strong>${c.deliveredGrade}</strong>
                <span class="inspect-tag">Required: ${c.requiredGrade}</span>
              </div>
              <div class="inspect-cell ${c.sealIntact ? "cell-ok" : "cell-alert"}">
                <span class="fig-label">Guild Wax Seal</span>
                <strong>${c.sealIntact ? "Intact" : "Broken"}</strong>
                <span class="inspect-tag">${c.sealIntact ? "Verified" : "Tampered!"}</span>
              </div>
            </div>

            ${c.status === "pending" ? `
                  <div class="card-actions">
                    <button type="button" class="approve-btn" data-action="approve-contract" data-id="${c.id}">
                      Approve Shipment
                    </button>
                    <button type="button" class="flag-btn" data-action="enforce-contract" data-id="${c.id}">
                      Enforce in Court
                    </button>
                  </div>` : `
                  <div class="card-feedback ${c.outcomeCorrect ? "good" : "bad"}">
                    <strong>${c.status === "approved" ? "Approved" : "Court Enforced"}:</strong> ${c.feedbackText}
                  </div>`}
          </article>
        `;
      }).join("");
      const allDone = s.contracts.every((c) => c.status !== "pending");
      return `
      <div class="contracts-layout">
        <div class="column-header">
          <h2 class="section-title">Flemish Wool &amp; Italian Spice Contracts</h2>
          <p class="section-sub">Compare delivery day, cargo quality, and guild seal against contract terms. Enforce breaches in the Merchant Court.</p>
        </div>

        <div class="contracts-grid">
          ${cardsHtml}
        </div>

        ${allDone ? `
              <div class="next-step-banner">
                <span>All ${fair.name} guild contracts adjudicated!</span>
                <button type="button" class="primary-btn" data-action="switch-tab" data-tab="settlement">
                  Proceed to Settlement &amp; Clearing \u2192
                </button>
              </div>` : ""}
      </div>
    `;
    }
    renderSettlementTab() {
      const s = this.sim.state;
      const fair = this.sim.getCurrentFair();
      const pending = this.sim.getPendingCounts();
      const canClose = this.sim.canCloseFair();
      const grossTotal = s.debts.reduce((acc, d) => acc + d.originalAmountLT, 0);
      const remainingTotal = s.debts.reduce((acc, d) => acc + d.amountLT, 0);
      const clearedByNetting = grossTotal - remainingTotal;
      const pctCleared = grossTotal > 0 ? Math.round(clearedByNetting / grossTotal * 100) : 0;
      const debtsHtml = s.debts.map((d) => {
        const reduced = d.amountLT < d.originalAmountLT;
        const zeroed = d.amountLT === 0;
        return `
          <div class="debt-row ${zeroed ? "debt-zero" : reduced ? "debt-reduced" : ""}">
            <div class="debt-route">
              <strong>${d.fromCity}</strong>
              <span class="debt-arrow">owes \u2192</span>
              <strong>${d.toCity}</strong>
              <span class="debt-goods">(${d.goodsNote})</span>
            </div>
            <div class="debt-amounts">
              ${reduced ? `<span class="debt-old">${d.originalAmountLT} LT</span>` : ""}
              <strong class="debt-now">${zeroed ? "0 LT (Cleared!)" : `${d.amountLT} LT`}</strong>
            </div>
          </div>
        `;
      }).join("");
      const oppsHtml = s.nettingOpportunities.map((opp) => {
        return `
          <div class="netting-card ${opp.applied ? "netting-done" : ""}">
            <div class="netting-info">
              <div class="netting-title">${opp.title}</div>
              <p class="netting-desc">${opp.description}</p>
              <div class="netting-reward">Saves <strong>${opp.chestsSaved} Coin Chests</strong> \xB7 Cancels ${opp.offsetAmountLT} LT per leg</div>
            </div>
            <div class="netting-cta">
              ${opp.applied ? `<span class="stamped-badge">\u2713 Netted</span>` : `<button type="button" class="primary-btn" data-action="apply-netting" data-id="${opp.id}">Net Balances</button>`}
            </div>
          </div>
        `;
      }).join("");
      return `
      <div class="settlement-layout">
        <div class="settlement-summary-bar parchment-card">
          <div class="settle-stat">
            <span class="fig-label">Gross Debts</span>
            <strong>${grossTotal} LT</strong>
          </div>
          <div class="settle-stat">
            <span class="fig-label">Canceled by Netting</span>
            <strong class="good-text">${clearedByNetting} LT (${pctCleared}%)</strong>
          </div>
          <div class="settle-stat">
            <span class="fig-label">Physical Silver Left</span>
            <strong class="crimson-text">${remainingTotal} LT</strong>
          </div>
        </div>

        <div class="settlement-columns">
          <section class="parchment-card settlement-box">
            <h2 class="section-title">Clearinghouse Netting Offsets</h2>
            <p class="section-sub">Cancel overlapping debts between cities so merchants keep heavy silver chests off the roads.</p>
            <div class="netting-list">
              ${oppsHtml}
            </div>
          </section>

          <section class="parchment-card settlement-box">
            <h2 class="section-title">Inter-City Debt Ledger</h2>
            <p class="section-sub">Watch bilateral balances shrink as you net opposing claims.</p>
            <div class="debt-list">
              ${debtsHtml}
            </div>
          </section>
        </div>

        <div class="close-fair-bar parchment-card">
          <div class="close-fair-status">
            ${canClose ? `<strong>Ready to Seal ${fair.name}!</strong> ${pending.netting > 0 ? `Tip: You still have ${pending.netting} netting offset(s) available for bonus Coin Chests Saved.` : "All bills, contracts, and netting offsets are complete!"}` : `<strong>Before closing ${fair.name}:</strong> Finish ${pending.bills} pending bill(s) and ${pending.contracts} pending contract(s).`}
          </div>
          <button
            type="button"
            class="primary-btn large-btn"
            data-action="close-fair"
            ${canClose ? "" : 'aria-disabled="true"'}
          >
            ${fair.index >= FAIRS.length - 1 ? "Seal Final 1396 Charter" : "Close Fair & Advance \u2192"}
          </button>
        </div>
      </div>
    `;
    }
    renderTutorialBanner() {
      const idx = this.sim.state.tutorialStep;
      const step = TUTORIAL_STEPS[idx];
      if (!step) return "";
      const isLast = idx >= TUTORIAL_STEPS.length - 1;
      return `
      <section class="tutorial-dock parchment-card" aria-label="Guided Tutorial">
        <div class="tutorial-dock-head">
          <div>
            <div class="modal-eyebrow">Interactive Tutorial \xB7 Step ${idx + 1} of ${TUTORIAL_STEPS.length}</div>
            <h2 class="tutorial-dock-title">${step.title}</h2>
          </div>
          <div class="tutorial-dock-actions">
            <button type="button" class="ghost-btn" data-action="tutorial-skip">Skip</button>
            ${idx > 0 ? `<button type="button" class="secondary-btn" data-action="tutorial-prev">Back</button>` : ""}
            <button type="button" class="primary-btn" data-action="tutorial-next">
              ${isLast ? "Finish Guide" : "Next Step \u2192"}
            </button>
          </div>
        </div>
        <p class="tutorial-dock-body">${step.body}</p>
        <div class="tutorial-dock-tip"><strong>Real-World Link:</strong> ${step.realWorldTip}</div>
      </section>
    `;
    }
    renderConceptModal() {
      const key = this.sim.state.activeConcept;
      if (!key) return "";
      const info = CONCEPT_EXPLANATIONS[key];
      return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="concept-title">
        <div class="modal-card parchment-card concept-card">
          <div class="modal-eyebrow">${info.badge}</div>
          <h2 id="concept-title" class="modal-title">${info.title}</h2>
          <p class="modal-body">${info.summary}</p>
          <div class="how-to-box">
            <strong>At Your Desk:</strong> ${info.howToPlay}
          </div>
          <div class="real-world-box">
            ${info.realWorldLink}
          </div>
          <div class="modal-footer end">
            <button type="button" class="primary-btn" data-action="dismiss-concept">Got It, Master!</button>
          </div>
        </div>
      </div>
    `;
    }
    renderGlossaryModal() {
      const categories = ["All", "Currency", "Clearinghouse", "Law & Guilds", "History"];
      const filtered = this.glossaryFilter === "All" ? GLOSSARY_ENTRIES : GLOSSARY_ENTRIES.filter((g) => g.category === this.glossaryFilter);
      return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="glossary-title">
        <div class="modal-card parchment-card glossary-card">
          <div class="glossary-head">
            <div>
              <div class="modal-eyebrow">Fair Master's Guide \xB7 Plain-English Glossary</div>
              <h2 id="glossary-title" class="modal-title">1396 Trade &amp; Accounting Terms</h2>
            </div>
            <button type="button" class="ghost-btn" data-action="close-glossary" aria-label="Close Glossary">\u2715 Close</button>
          </div>

          <div class="glossary-filters">
            ${categories.map(
        (cat) => `
                  <button
                    type="button"
                    class="filter-chip ${this.glossaryFilter === cat ? "active" : ""}"
                    data-action="filter-glossary"
                    data-cat="${cat}"
                  >${cat}</button>`
      ).join("")}
          </div>

          <div class="glossary-list">
            ${filtered.map(
        (item) => `
                  <div class="glossary-item">
                    <div class="glossary-term-row">
                      <strong>${item.term}</strong>
                      <span class="glossary-cat">${item.category}</span>
                    </div>
                    <p>${item.plainDefinition}</p>
                    <div class="glossary-ex"><em>Example:</em> ${item.example}</div>
                  </div>`
      ).join("")}
          </div>

          <div class="modal-footer">
            <button type="button" class="secondary-btn" data-action="replay-tutorial">Replay Guided Tutorial</button>
            <button type="button" class="primary-btn" data-action="close-glossary">Return to Ledger</button>
          </div>
        </div>
      </div>
    `;
    }
    renderFairSummaryModal() {
      const sum = this.sim.state.lastSummary;
      if (!sum) return "";
      const nextFair = FAIRS[sum.fairIndex + 1];
      return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="summary-title">
        <div class="modal-card parchment-card summary-card">
          <div class="summary-seal-row">
            <img class="summary-seal" src="assets/images/wax_seal.png" alt="Fair Sealed" />
            <div>
              <div class="modal-eyebrow">Fair ${sum.fairIndex + 1} of 6 Closed</div>
              <h2 id="summary-title" class="modal-title">${sum.fairName} Tallied!</h2>
            </div>
            <div class="grade-badge">${sum.grade}</div>
          </div>

          <div class="summary-grid">
            <div class="summary-stat">
              <span>Bills Verified</span>
              <strong>${sum.billsCorrect} / ${sum.billsTotal}</strong>
            </div>
            <div class="summary-stat">
              <span>Contracts Judged</span>
              <strong>${sum.contractsCorrect} / ${sum.contractsTotal}</strong>
            </div>
            <div class="summary-stat">
              <span>Netting Applied</span>
              <strong>${sum.nettingDone} / ${sum.nettingTotal}</strong>
            </div>
            <div class="summary-stat">
              <span>Chests Saved</span>
              <strong class="crimson-text">+${sum.chestsSavedThisFair}</strong>
            </div>
          </div>

          ${nextFair ? `
                <div class="next-fair-preview">
                  <strong>Next Stop: Fair ${nextFair.index + 1} \u2014 ${nextFair.name} (${nextFair.month})</strong>
                  <p>${nextFair.twistDescription}</p>
                </div>` : ""}

          <div class="modal-footer end">
            <button type="button" class="primary-btn large-btn" data-action="next-fair">
              Travel to ${nextFair ? nextFair.name : "Final Charter"} \u2192
            </button>
          </div>
        </div>
      </div>
    `;
    }
    renderVictoryModal() {
      const s = this.sim.state;
      const accuracy = s.totalDecisions > 0 ? Math.round(s.totalCorrect / s.totalDecisions * 100) : 100;
      return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="victory-title">
        <div class="modal-card parchment-card victory-card">
          <img class="title-emblem small" src="assets/images/fair_banner_emblem.png" alt="Grand Charter Seal" />
          <div class="modal-eyebrow">1396 Champagne Cycle Complete!</div>
          <h2 id="victory-title" class="modal-title">Master of Accounts Charter</h2>
          <p class="modal-body">
            You guided merchants across all six Champagne Fairs\u2014from Lagny in January to Troyes Cold in November\u2014keeping
            currencies balanced, contracts honored, and silver chests safely off the roads!
          </p>

          <div class="summary-grid">
            <div class="summary-stat">
              <span>Final Treasury</span>
              <strong class="gold-text">${s.treasuryLT} LT</strong>
            </div>
            <div class="summary-stat">
              <span>Guild Trust</span>
              <strong>${s.trust}%</strong>
            </div>
            <div class="summary-stat">
              <span>Coin Chests Saved</span>
              <strong class="crimson-text">${s.coinChestsSaved}</strong>
            </div>
            <div class="summary-stat">
              <span>Audit Accuracy</span>
              <strong>${accuracy}%</strong>
            </div>
          </div>

          <div class="final-score-line">
            Master's Score: <strong>${s.score}</strong> \xB7 Best: <strong>${Math.max(s.score, s.bestScore)}</strong>
          </div>

          <div class="modal-footer end">
            <button type="button" class="secondary-btn" data-action="open-glossary">Review Glossary</button>
            <button type="button" class="primary-btn large-btn" data-action="start-quick">
              Begin New 1396 Cycle
            </button>
          </div>
        </div>
      </div>
    `;
    }
  };

  // src/main.ts
  function bootstrap() {
    const canvas = document.getElementById("bg-canvas");
    const appRoot = document.getElementById("app");
    if (!canvas || !appRoot) return;
    const bg = new BgCanvas(canvas);
    const audio = new FairAudio();
    const sim = new FairSimulation();
    const ui = new DashboardUI(appRoot, sim, audio);
    void audio.init();
    void sim.hydrate();
    ui.render();
    window.addEventListener("keydown", (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (sim.state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        audio.unlockAndStartBgm();
        sim.startNewGame(true);
        audio.play("chime");
        return;
      }
      if (sim.state.screen !== "playing") return;
      const tabs = ["bills", "contracts", "settlement"];
      const curIdx = tabs.indexOf(sim.state.activeTab);
      if (e.key === "1") sim.setTab("bills");
      else if (e.key === "2") sim.setTab("contracts");
      else if (e.key === "3") sim.setTab("settlement");
      else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        sim.setTab(tabs[(curIdx + 1) % tabs.length]);
      } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        sim.setTab(tabs[(curIdx + tabs.length - 1) % tabs.length]);
      } else if ((e.key === " " || e.key === "Enter") && sim.state.tutorialActive) {
        e.preventDefault();
        sim.nextTutorialStep();
      } else if (e.key.toLowerCase() === "g") sim.toggleGlossary();
      else if (e.key.toLowerCase() === "m") {
        audio.toggleMute();
        ui.render();
      } else if (e.key === "Escape") {
        if (sim.state.glossaryOpen) sim.toggleGlossary(false);
        else if (sim.state.activeConcept) sim.dismissConcept();
      }
    });
    let lastTs = performance.now();
    let rafId = 0;
    const frame = (now) => {
      const dt = Math.min(0.1, Math.max(0, (now - lastTs) / 1e3));
      lastTs = now;
      if (!sim.state.paused) {
        bg.step(dt);
        sim.stepTime(dt);
      }
      bg.render();
      rafId = window.requestAnimationFrame(frame);
    };
    rafId = window.requestAnimationFrame(frame);
    const handle = {
      get state() {
        const fair = sim.getCurrentFair();
        return {
          screen: sim.state.screen,
          score: sim.state.score,
          lives: Math.max(1, Math.round(sim.state.trust / 20)),
          fairIndex: sim.state.fairIndex,
          activeTab: sim.state.activeTab,
          treasuryLT: sim.state.treasuryLT,
          trust: sim.state.trust,
          coinChestsSaved: sim.state.coinChestsSaved,
          tutorialActive: sim.state.tutorialActive,
          player: {
            role: "Champagne Fair Master of Accounts",
            fairName: fair.name,
            tab: sim.state.activeTab
          }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          bg.step(dt);
          sim.stepTime(dt);
        }
        bg.render();
      },
      pause() {
        sim.state.paused = true;
      },
      resume() {
        sim.state.paused = false;
      },
      startNewGame() {
        sim.startNewGame(false);
      },
      skipTutorial() {
        sim.finishTutorial();
      },
      setTab(tab) {
        sim.setTab(tab);
      }
    };
    window.game = handle;
    window.addEventListener("beforeunload", () => {
      window.cancelAnimationFrame(rafId);
      bg.dispose();
      sim.dispose();
      audio.dispose();
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4LmpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvc3lzdGVtcy9hdWRpby50cyIsICIuLi9zcmMvc3lzdGVtcy9iZ0NhbnZhcy50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2ZhaXJzLnRzIiwgIi4uL3NyYy9kYXRhL2VkdWNhdGlvbi50cyIsICIuLi9zcmMvc3lzdGVtcy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9jdXJyZW5jeURpYWwudHMiLCAiLi4vc3JjL3VpL2Rhc2hib2FyZC50cyIsICIuLi9zcmMvbWFpbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4TmFtZSA9XG4gIHwgJ3BhcmNobWVudCdcbiAgfCAncXVpbGwnXG4gIHwgJ3NlYWwnXG4gIHwgJ2NvaW4nXG4gIHwgJ2RpYWwnXG4gIHwgJ2NoaW1lJ1xuICB8ICdkaXNwdXRlJztcblxuY29uc3QgQVVESU9fVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vZmFpcl9iZ20ubXAzJyxcbiAgcGFyY2htZW50OiAnYXNzZXRzL2F1ZGlvL3NmeF9wYXJjaG1lbnQud2F2JyxcbiAgcXVpbGw6ICdhc3NldHMvYXVkaW8vc2Z4X3F1aWxsLndhdicsXG4gIHNlYWw6ICdhc3NldHMvYXVkaW8vc2Z4X3NlYWwud2F2JyxcbiAgY29pbjogJ2Fzc2V0cy9hdWRpby9zZnhfY29pbi53YXYnLFxuICBkaWFsOiAnYXNzZXRzL2F1ZGlvL3NmeF9kaWFsLndhdicsXG4gIGNoaW1lOiAnYXNzZXRzL2F1ZGlvL3NmeF9jaGltZS53YXYnLFxuICBkaXNwdXRlOiAnYXNzZXRzL2F1ZGlvL3NmeF9kaXNwdXRlLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgRmFpckF1ZGlvIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4yOCxcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnZmFpcl9tYXN0ZXJzX2xlZGdlcl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMubWFuYWdlci5sb2FkKEFVRElPX1RSQUNLUyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBOb24tZmF0YWwgaWYgYXVkaW8gZmFpbHMgaW4gaGVhZGxlc3MgZW52aXJvbm1lbnRcbiAgICB9XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMywgZmFkZU1zOiA2NTAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheShzZng6IFNmeE5hbWUsIHJhdGVKaXR0ZXIgPSAwLjA0KTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KHNmeCwge1xuICAgICAgdm9sdW1lOiBzZnggPT09ICdkaWFsJyA/IDAuNTIgOiAwLjcyLFxuICAgICAgaml0dGVyOiByYXRlSml0dGVyLFxuICAgICAgbWluR2FwTXM6IHNmeCA9PT0gJ2RpYWwnID8gMzUgOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIuZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW50ZXJmYWNlIER1c3RNb3RlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEJnQ2FudmFzIHtcbiAgcHJpdmF0ZSBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEIHwgbnVsbDtcbiAgcHJpdmF0ZSBiZ0ltZzogSFRNTEltYWdlRWxlbWVudDtcbiAgcHJpdmF0ZSBiZ1JlYWR5ID0gZmFsc2U7XG4gIHByaXZhdGUgd2lkdGggPSAxMjgwO1xuICBwcml2YXRlIGhlaWdodCA9IDcyMDtcbiAgcHJpdmF0ZSB0aW1lID0gMDtcbiAgcHJpdmF0ZSBtb3RlczogRHVzdE1vdGVbXSA9IFtdO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI6ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCkge1xuICAgIHRoaXMuY2FudmFzID0gY2FudmFzO1xuICAgIHRoaXMuY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgdGhpcy5iZ0ltZyA9IG5ldyBJbWFnZSgpO1xuICAgIHRoaXMuYmdJbWcub25sb2FkID0gKCkgPT4ge1xuICAgICAgdGhpcy5iZ1JlYWR5ID0gdHJ1ZTtcbiAgICB9O1xuICAgIHRoaXMuYmdJbWcuc3JjID0gJ2Fzc2V0cy9pbWFnZXMvcGFyY2htZW50X2Rlc2tfYmcucG5nJztcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjg7IGkrKykge1xuICAgICAgdGhpcy5tb3Rlcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgcjogMS4yICsgTWF0aC5yYW5kb20oKSAqIDIuNCxcbiAgICAgICAgdng6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMDA4LFxuICAgICAgICB2eTogLTAuMDA0IC0gTWF0aC5yYW5kb20oKSAqIDAuMDA4LFxuICAgICAgICBhbHBoYTogMC4xNiArIE1hdGgucmFuZG9tKCkgKiAwLjI4LFxuICAgICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy5yZXNpemUoKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLnJlc2l6ZSgpO1xuICB9XG5cbiAgcmVzaXplKCk6IHZvaWQge1xuICAgIGNvbnN0IGRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuICAgIGNvbnN0IHcgPSBNYXRoLm1heCgxLCB3aW5kb3cuaW5uZXJXaWR0aCk7XG4gICAgY29uc3QgaCA9IE1hdGgubWF4KDEsIHdpbmRvdy5pbm5lckhlaWdodCk7XG4gICAgdGhpcy53aWR0aCA9IHc7XG4gICAgdGhpcy5oZWlnaHQgPSBoO1xuICAgIHRoaXMuY2FudmFzLndpZHRoID0gTWF0aC5yb3VuZCh3ICogZHByKTtcbiAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKGggKiBkcHIpO1xuICAgIGlmICh0aGlzLmN0eCkge1xuICAgICAgdGhpcy5jdHguc2V0VHJhbnNmb3JtKGRwciwgMCwgMCwgZHByLCAwLCAwKTtcbiAgICB9XG4gIH1cblxuICBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnRpbWUgKz0gZHQ7XG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMubW90ZXMpIHtcbiAgICAgIG0ueCArPSBtLnZ4ICogZHQ7XG4gICAgICBtLnkgKz0gbS52eSAqIGR0O1xuICAgICAgaWYgKG0ueSA8IC0wLjA0KSB7XG4gICAgICAgIG0ueSA9IDEuMDQ7XG4gICAgICAgIG0ueCA9IE1hdGgucmFuZG9tKCk7XG4gICAgICB9XG4gICAgICBpZiAobS54IDwgLTAuMDQpIG0ueCA9IDEuMDQ7XG4gICAgICBpZiAobS54ID4gMS4wNCkgbS54ID0gLTAuMDQ7XG4gICAgfVxuICB9XG5cbiAgcmVuZGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGlmICghY3R4KSByZXR1cm47XG5cbiAgICBjb25zdCB7IHdpZHRoOiB3LCBoZWlnaHQ6IGggfSA9IHRoaXM7XG5cbiAgICAvLyBXYXJtIGJhc2UgZmlsbCB3aGlsZSBpbWFnZSBsb2Fkc1xuICAgIGN0eC5maWxsU3R5bGUgPSAnIzJkMWYxNCc7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgaWYgKHRoaXMuYmdSZWFkeSAmJiB0aGlzLmJnSW1nLm5hdHVyYWxXaWR0aCA+IDApIHtcbiAgICAgIGNvbnN0IGl3ID0gdGhpcy5iZ0ltZy5uYXR1cmFsV2lkdGg7XG4gICAgICBjb25zdCBpaCA9IHRoaXMuYmdJbWcubmF0dXJhbEhlaWdodDtcbiAgICAgIGNvbnN0IHNjYWxlID0gTWF0aC5tYXgodyAvIGl3LCBoIC8gaWgpO1xuICAgICAgY29uc3QgZHcgPSBpdyAqIHNjYWxlO1xuICAgICAgY29uc3QgZGggPSBpaCAqIHNjYWxlO1xuICAgICAgY29uc3QgZHggPSAodyAtIGR3KSAqIDAuNTtcbiAgICAgIGNvbnN0IGR5ID0gKGggLSBkaCkgKiAwLjU7XG4gICAgICBjdHguZHJhd0ltYWdlKHRoaXMuYmdJbWcsIGR4LCBkeSwgZHcsIGRoKTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgd2FybSBjYW5kbGVsaWdodCBmbGlja2VyIGluIHRvcC1yaWdodCBjb3JuZXJcbiAgICBjb25zdCBmbGlja2VyID0gMC44OCArIDAuMTIgKiBNYXRoLnNpbih0aGlzLnRpbWUgKiA0LjMpICogTWF0aC5jb3ModGhpcy50aW1lICogMi43KTtcbiAgICBjb25zdCBjeCA9IHcgKiAwLjg2O1xuICAgIGNvbnN0IGN5ID0gaCAqIDAuMTY7XG4gICAgY29uc3QgcmFkID0gTWF0aC5tYXgodywgaCkgKiAwLjQ1O1xuICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoY3gsIGN5LCA4LCBjeCwgY3ksIHJhZCk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgYHJnYmEoMjU1LCAyMTIsIDEyOCwgJHswLjIyICogZmxpY2tlcn0pYCk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMC40NSwgYHJnYmEoMjM1LCAxNjgsIDcyLCAkezAuMDkgKiBmbGlja2VyfSlgKTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgzNSwgMjIsIDEyLCAwLjI0KScpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIC8vIEdlbnRseSBkcmlmdGluZyBnb2xkZW4gZHVzdCBtb3Rlc1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLm1vdGVzKSB7XG4gICAgICBjb25zdCBwdWxzZSA9IDAuNTUgKyAwLjQ1ICogTWF0aC5zaW4odGhpcy50aW1lICogMS45ICsgbS5waGFzZSk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKG0ueCAqIHcsIG0ueSAqIGgsIG0uciwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGByZ2JhKDI0NiwgMjA2LCAxMTgsICR7bS5hbHBoYSAqIHB1bHNlfSlgO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHR5cGUgeyBGYWlyRGVmaW5pdGlvbiB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEZBSVJTOiBGYWlyRGVmaW5pdGlvbltdID0gW1xuICAvLyBGQUlSIDE6IExBR05ZLVNVUi1NQVJORSAoSmFudWFyeSkgXHUyMDE0IEdlbnRsZSBvbmJvYXJkaW5nXG4gIHtcbiAgICBpbmRleDogMCxcbiAgICBuYW1lOiAnTGFnbnktc3VyLU1hcm5lJyxcbiAgICBzZWFzb246ICdXaW50ZXIgRmFpcicsXG4gICAgbW9udGg6ICdKYW51YXJ5IDEzOTYnLFxuICAgIGxvY2F0aW9uTm90ZTogJ09wZW5pbmcgZmFpciBvZiB0aGUgeWVhciBuZWFyIHRoZSBNYXJuZSByaXZlciwgZmFtb3VzIGZvciBoZWF2eSB3aW50ZXIgd29vbGVucy4nLFxuICAgIHR3aXN0VGl0bGU6ICdPcGVuaW5nIG9mIHRoZSAxMzk2IExlZGdlcicsXG4gICAgdHdpc3REZXNjcmlwdGlvbjogJ0NsZWFuIGJhc2VsaW5lIHNpbHZlciByYXRlczogMiBHUiA9IDEgTFQsIDQgVkcgPSAxIExULCAyMCBQRCA9IDEgTFQuIFZlcmlmeSBldmVyeSBiaWxsIGFuZCBjb250cmFjdCEnLFxuICAgIGNvbmNlcHRUcmlnZ2VyOiAnYmlsbHNfb2ZfZXhjaGFuZ2UnLFxuICAgIHJhdGVzOiB7IEdSOiAyLCBWRzogNCwgUEQ6IDIwIH0sXG4gICAgYmlsbHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmMS1iMScsXG4gICAgICAgIGRyYXdlcjogJ0JydWdlcyBEcmFwZXJzIEd1aWxkJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ0JydWdlcycsXG4gICAgICAgIGRyYXdlZTogJ1Ryb3llcyBDbG90aCBIYWxsJyxcbiAgICAgICAgZm9yZWlnbkN1cnJlbmN5OiAnR1InLFxuICAgICAgICBmb3JlaWduQW1vdW50OiAxMjAsXG4gICAgICAgIGNsYWltZWRMaXZyZXM6IDYwLFxuICAgICAgICBhY3R1YWxMaXZyZXM6IDYwLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBzaG91bGRGbGFnOiBmYWxzZSxcbiAgICAgICAgaXNzdWVTdW1tYXJ5OiAnRXhhY3QgY29udmVyc2lvbiAoMTIwIEdSIFx1MDBGNyAyID0gNjAgTFQpIGFuZCBpbnRhY3QgZ3VpbGQgd2F4IHNlYWwuJyxcbiAgICAgICAgbm90ZTogJ1BheW1lbnQgZm9yIDEyIGJvbHRzIG9mIHdpbnRlciBicm9hZGNsb3RoLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2YxLWIyJyxcbiAgICAgICAgZHJhd2VyOiAnVmVuZXRpYW4gU3BpY2UgU3luZGljYXRlJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ1ZlbmljZScsXG4gICAgICAgIGRyYXdlZTogJ0xhZ255IEFwb3RoZWNhcnknLFxuICAgICAgICBmb3JlaWduQ3VycmVuY3k6ICdWRycsXG4gICAgICAgIGZvcmVpZ25BbW91bnQ6IDE2MCxcbiAgICAgICAgY2xhaW1lZExpdnJlczogNTAsXG4gICAgICAgIGFjdHVhbExpdnJlczogNDAsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIHNob3VsZEZsYWc6IHRydWUsXG4gICAgICAgIGlzc3VlU3VtbWFyeTogJ092ZXJjbGFpbWVkIGJ5IDEwIExUISAxNjAgVkcgXHUwMEY3IDQgPSA0MCBMVCwgbm90IDUwIExULicsXG4gICAgICAgIG5vdGU6ICdEcmFmdCBmb3IgYmxhY2sgcGVwcGVyICYgY2xvdmVzLicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgY29udHJhY3RzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjEtYzEnLFxuICAgICAgICBjb21tb2RpdHk6ICd3b29sJyxcbiAgICAgICAgdGl0bGU6ICdGbGVtaXNoIFdpbnRlciBCcm9hZGNsb3RoJyxcbiAgICAgICAgbWVyY2hhbnRHdWlsZDogJ0doZW50IFdlYXZlcnMgR3VpbGQnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnR2hlbnQnLFxuICAgICAgICBidXllckNpdHk6ICdQYXJpcycsXG4gICAgICAgIHF1YW50aXR5TGFiZWw6ICcxOCBCYWxlcyBvZiBXb29sJyxcbiAgICAgICAgdmFsdWVMaXZyZXM6IDkwLFxuICAgICAgICBwcm9taXNlZERheTogNixcbiAgICAgICAgYXJyaXZlZERheTogNSxcbiAgICAgICAgcmVxdWlyZWRHcmFkZTogJ0ZpcnN0LUdyYWRlJyxcbiAgICAgICAgZGVsaXZlcmVkR3JhZGU6ICdGaXJzdC1HcmFkZScsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIGhhc0JyZWFjaDogZmFsc2UsXG4gICAgICAgIGJyZWFjaFJlYXNvbjogJ0FsbCB0ZXJtcyBob25vcmVkOiBlYXJseSBhcnJpdmFsLCBGaXJzdC1HcmFkZSB3b29sLCBpbnRhY3Qgc2VhbC4nLFxuICAgICAgICBjb3VydFJlbWVkeTogJ05vIGNvdXJ0IGFjdGlvbiBuZWVkZWQuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjEtYzInLFxuICAgICAgICBjb21tb2RpdHk6ICdzcGljZScsXG4gICAgICAgIHRpdGxlOiAnTG9tYmFyZCBQZXBwZXIgJiBHaW5nZXIgQ3JhdGUnLFxuICAgICAgICBtZXJjaGFudEd1aWxkOiAnR2Vub2EgQ2FyYXZhbiBDby4nLFxuICAgICAgICBvcmlnaW5DaXR5OiAnR2Vub2EnLFxuICAgICAgICBidXllckNpdHk6ICdMYWdueScsXG4gICAgICAgIHF1YW50aXR5TGFiZWw6ICc2IENoZXN0cyBvZiBTcGljZScsXG4gICAgICAgIHZhbHVlTGl2cmVzOiA3NSxcbiAgICAgICAgcHJvbWlzZWREYXk6IDUsXG4gICAgICAgIGFycml2ZWREYXk6IDksXG4gICAgICAgIHJlcXVpcmVkR3JhZGU6ICdTdGFuZGFyZCcsXG4gICAgICAgIGRlbGl2ZXJlZEdyYWRlOiAnRGFtYWdlZCcsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIGhhc0JyZWFjaDogdHJ1ZSxcbiAgICAgICAgYnJlYWNoUmVhc29uOiAnQXJyaXZlZCA0IGRheXMgbGF0ZSAoRGF5IDkgdnMgRGF5IDUpIGFuZCB3YXRlci1kYW1hZ2VkIGluIHJhaW4uJyxcbiAgICAgICAgY291cnRSZW1lZHk6ICdNZXJjaGFudCBDb3VydCBvcmRlcnMgMjUgTFQgY29tcGVuc2F0aW9uIHRvIHRoZSBidXllci4nLFxuICAgICAgfSxcbiAgICBdLFxuICAgIGRlYnRzOiBbXG4gICAgICB7IGlkOiAnZjEtZDEnLCBmcm9tQ2l0eTogJ0JydWdlcycsIHRvQ2l0eTogJ1ZlbmljZScsIGFtb3VudExUOiA2MCwgZ29vZHNOb3RlOiAnU3BpY2UgaW1wb3J0IGRyYWZ0JyB9LFxuICAgICAgeyBpZDogJ2YxLWQyJywgZnJvbUNpdHk6ICdWZW5pY2UnLCB0b0NpdHk6ICdUcm95ZXMnLCBhbW91bnRMVDogNjAsIGdvb2RzTm90ZTogJ0NoYW1wYWduZSBjbG90aCBiYWxhbmNlJyB9LFxuICAgICAgeyBpZDogJ2YxLWQzJywgZnJvbUNpdHk6ICdUcm95ZXMnLCB0b0NpdHk6ICdCcnVnZXMnLCBhbW91bnRMVDogNDAsIGdvb2RzTm90ZTogJ1JhdyBGbGVtaXNoIHdvb2wnIH0sXG4gICAgXSxcbiAgICBuZXR0aW5nT3Bwb3J0dW5pdGllczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2YxLW4xJyxcbiAgICAgICAgdGl0bGU6ICdDbGVhciBUcmlhbmd1bGFyIExvb3AgKEJydWdlcyBcdTIxOTIgVmVuaWNlIFx1MjE5MiBUcm95ZXMgXHUyMTkyIEJydWdlcyknLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0VhY2ggY2l0eSBvd2VzIDQwIExUIGFyb3VuZCB0aGUgdHJpYW5nbGUhIE5ldHRpbmcgY2FuY2VscyA0MCBMVCBmcm9tIGFsbCB0aHJlZSBsZWdzIGF0IG9uY2UuJyxcbiAgICAgICAgZWRnZUlkczogWydmMS1kMScsICdmMS1kMicsICdmMS1kMyddLFxuICAgICAgICBvZmZzZXRBbW91bnRMVDogNDAsXG4gICAgICAgIGNoZXN0c1NhdmVkOiAzLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIC8vIEZBSVIgMjogQkFSLVNVUi1BVUJFIChNYXJjaCkgXHUyMDE0IFNoaWZ0aW5nIEV4Y2hhbmdlIFJhdGVzXG4gIHtcbiAgICBpbmRleDogMSxcbiAgICBuYW1lOiAnQmFyLXN1ci1BdWJlJyxcbiAgICBzZWFzb246ICdTcHJpbmcgRmFpcicsXG4gICAgbW9udGg6ICdNYXJjaCAxMzk2JyxcbiAgICBsb2NhdGlvbk5vdGU6ICdIaWxsc2lkZSBtYXJrZXQgdG93biB3aGVyZSBJdGFsaWFuIHNwaWNlIGNhcmF2YW5zIG1lZXQgRmxlbWlzaCB3b29sIG1lcmNoYW50cy4nLFxuICAgIHR3aXN0VGl0bGU6ICdTcHJpbmcgU2lsdmVyIFJhdGUgU2hpZnQnLFxuICAgIHR3aXN0RGVzY3JpcHRpb246ICdWZW5ldGlhbiBHcm9zc28gc3RyZW5ndGhlbmVkIChub3cgMyBWRyA9IDEgTFQpIHdoaWxlIFByb3ZpbnMgRGVuaWVyIGVhc2VkICgyNSBQRCA9IDEgTFQpLiBDaGVjayB0aGUgRGlhbCBjYXJlZnVsbHkhJyxcbiAgICBjb25jZXB0VHJpZ2dlcjogJ2V4Y2hhbmdlX3JhdGVzJyxcbiAgICByYXRlczogeyBHUjogMiwgVkc6IDMsIFBEOiAyNSB9LFxuICAgIGJpbGxzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjItYjEnLFxuICAgICAgICBkcmF3ZXI6ICdSaWFsdG8gU3BpY2UgSG91c2UnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnVmVuaWNlJyxcbiAgICAgICAgZHJhd2VlOiAnQmFyLXN1ci1BdWJlIE1lcmNlcnMnLFxuICAgICAgICBmb3JlaWduQ3VycmVuY3k6ICdWRycsXG4gICAgICAgIGZvcmVpZ25BbW91bnQ6IDE1MCxcbiAgICAgICAgY2xhaW1lZExpdnJlczogNTAsXG4gICAgICAgIGFjdHVhbExpdnJlczogNTAsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIHNob3VsZEZsYWc6IGZhbHNlLFxuICAgICAgICBpc3N1ZVN1bW1hcnk6ICdDb3JyZWN0IGF0IHRoZSBuZXcgc3ByaW5nIHJhdGU6IDE1MCBWRyBcdTAwRjcgMyA9IDUwIExULicsXG4gICAgICAgIG5vdGU6ICdTYWZmcm9uICYgbnV0bWVnIGNhcmF2YW4gZHJhZnQuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjItYjInLFxuICAgICAgICBkcmF3ZXI6ICdDaGFtcGFnbmUgVGFubmVyeScsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdQcm92aW5zJyxcbiAgICAgICAgZHJhd2VlOiAnR2hlbnQgV29vbCBCcm9rZXJzJyxcbiAgICAgICAgZm9yZWlnbkN1cnJlbmN5OiAnUEQnLFxuICAgICAgICBmb3JlaWduQW1vdW50OiA1MDAsXG4gICAgICAgIGNsYWltZWRMaXZyZXM6IDI1LFxuICAgICAgICBhY3R1YWxMaXZyZXM6IDIwLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBzaG91bGRGbGFnOiB0cnVlLFxuICAgICAgICBpc3N1ZVN1bW1hcnk6ICdVc2VkIGxhc3QgZmFpclxcJ3Mgb2xkIHJhdGUhIEF0IDI1IFBEID0gMSBMVCwgNTAwIFBEID0gMjAgTFQgKG5vdCAyNSBMVCkuJyxcbiAgICAgICAgbm90ZTogJ0xvY2FsIFByb3ZpbnMgRGVuaWVyIHNldHRsZW1lbnQgZHJhZnQuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjItYjMnLFxuICAgICAgICBkcmF3ZXI6ICdZcHJlcyBMb29tIFN5bmRpY2F0ZScsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdZcHJlcycsXG4gICAgICAgIGRyYXdlZTogJ0Zsb3JlbmNlIFNpbGsgQmFuaycsXG4gICAgICAgIGZvcmVpZ25DdXJyZW5jeTogJ0dSJyxcbiAgICAgICAgZm9yZWlnbkFtb3VudDogMTQwLFxuICAgICAgICBjbGFpbWVkTGl2cmVzOiA3MCxcbiAgICAgICAgYWN0dWFsTGl2cmVzOiA3MCxcbiAgICAgICAgc2VhbEludGFjdDogZmFsc2UsXG4gICAgICAgIHNob3VsZEZsYWc6IHRydWUsXG4gICAgICAgIGlzc3VlU3VtbWFyeTogJ01hdGggaXMgcmlnaHQgKDcwIExUKSwgYnV0IHRoZSBndWlsZCB3YXggc2VhbCBpcyBCUk9LRU4gLyBtaXNzaW5nIScsXG4gICAgICAgIG5vdGU6ICdVbnNlYWxlZCBiaWxsIGNhbm5vdCBiZSBjbGVhcmVkIHdpdGhvdXQgZ3VpbGQgdmVyaWZpY2F0aW9uLicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgY29udHJhY3RzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjItYzEnLFxuICAgICAgICBjb21tb2RpdHk6ICdzcGljZScsXG4gICAgICAgIHRpdGxlOiAnVmVuZXRpYW4gR29sZGVuIFNhZmZyb24nLFxuICAgICAgICBtZXJjaGFudEd1aWxkOiAnU2FuIE1hcmNvIFRyYWRlcnMnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnVmVuaWNlJyxcbiAgICAgICAgYnV5ZXJDaXR5OiAnQmFyLXN1ci1BdWJlJyxcbiAgICAgICAgcXVhbnRpdHlMYWJlbDogJzQgU2VhbGVkIFNwaWNlIENvZmZlcnMnLFxuICAgICAgICB2YWx1ZUxpdnJlczogMTEwLFxuICAgICAgICBwcm9taXNlZERheTogNyxcbiAgICAgICAgYXJyaXZlZERheTogNyxcbiAgICAgICAgcmVxdWlyZWRHcmFkZTogJ0ZpcnN0LUdyYWRlJyxcbiAgICAgICAgZGVsaXZlcmVkR3JhZGU6ICdGaXJzdC1HcmFkZScsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIGhhc0JyZWFjaDogZmFsc2UsXG4gICAgICAgIGJyZWFjaFJlYXNvbjogJ0RlbGl2ZXJlZCByaWdodCBvbiBEYXkgNyBpbiBGaXJzdC1HcmFkZSBjb25kaXRpb24gd2l0aCB1bmJyb2tlbiBzZWFsLicsXG4gICAgICAgIGNvdXJ0UmVtZWR5OiAnTm8gY291cnQgYWN0aW9uIG5lZWRlZC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmMi1jMicsXG4gICAgICAgIGNvbW1vZGl0eTogJ3dvb2wnLFxuICAgICAgICB0aXRsZTogJ0R5ZWQgSW5kaWdvIFdvb2wgQm9sdHMnLFxuICAgICAgICBtZXJjaGFudEd1aWxkOiAnQnJ1Z2VzIER5ZSBXb3JrcycsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdCcnVnZXMnLFxuICAgICAgICBidXllckNpdHk6ICdGbG9yZW5jZScsXG4gICAgICAgIHF1YW50aXR5TGFiZWw6ICcxNCBCYWxlcyBvZiBXb29sJyxcbiAgICAgICAgdmFsdWVMaXZyZXM6IDk1LFxuICAgICAgICBwcm9taXNlZERheTogNixcbiAgICAgICAgYXJyaXZlZERheTogNixcbiAgICAgICAgcmVxdWlyZWRHcmFkZTogJ0ZpcnN0LUdyYWRlJyxcbiAgICAgICAgZGVsaXZlcmVkR3JhZGU6ICdTdGFuZGFyZCcsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIGhhc0JyZWFjaDogdHJ1ZSxcbiAgICAgICAgYnJlYWNoUmVhc29uOiAnUXVhbGl0eSBtaXNtYXRjaDogQnV5ZXIgcGFpZCBmb3IgRmlyc3QtR3JhZGUgd29vbCwgYnV0IG9ubHkgU3RhbmRhcmQgZ3JhZGUgYXJyaXZlZC4nLFxuICAgICAgICBjb3VydFJlbWVkeTogJ01lcmNoYW50IENvdXJ0IGFkanVzdHMgcHJpY2UgZG93bndhcmQgYnkgMjAgTFQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBkZWJ0czogW1xuICAgICAgeyBpZDogJ2YyLWQxJywgZnJvbUNpdHk6ICdHaGVudCcsIHRvQ2l0eTogJ1ZlbmljZScsIGFtb3VudExUOiA4MCwgZ29vZHNOb3RlOiAnU2FmZnJvbiAmIGNpbm5hbW9uJyB9LFxuICAgICAgeyBpZDogJ2YyLWQyJywgZnJvbUNpdHk6ICdWZW5pY2UnLCB0b0NpdHk6ICdHaGVudCcsIGFtb3VudExUOiA1NSwgZ29vZHNOb3RlOiAnRmxlbWlzaCBzY2FybGV0IGNsb3RoJyB9LFxuICAgICAgeyBpZDogJ2YyLWQzJywgZnJvbUNpdHk6ICdGbG9yZW5jZScsIHRvQ2l0eTogJ0Jhci1zdXItQXViZScsIGFtb3VudExUOiA0NSwgZ29vZHNOb3RlOiAnRmFpciBzdGFsbCBsZWFzZXMnIH0sXG4gICAgICB7IGlkOiAnZjItZDQnLCBmcm9tQ2l0eTogJ0Jhci1zdXItQXViZScsIHRvQ2l0eTogJ0Zsb3JlbmNlJywgYW1vdW50TFQ6IDQ1LCBnb29kc05vdGU6ICdTaWxrIGJyb2NhZGUgb3JkZXInIH0sXG4gICAgXSxcbiAgICBuZXR0aW5nT3Bwb3J0dW5pdGllczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2YyLW4xJyxcbiAgICAgICAgdGl0bGU6ICdCaWxhdGVyYWwgT2Zmc2V0IChHaGVudCBcdTIxQzQgVmVuaWNlKScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnR2hlbnQgb3dlcyBWZW5pY2UgODAgTFQgYW5kIFZlbmljZSBvd2VzIEdoZW50IDU1IExULiBDYW5jZWwgNTUgTFQgc28gb25seSAyNSBMVCBtb3ZlcyEnLFxuICAgICAgICBlZGdlSWRzOiBbJ2YyLWQxJywgJ2YyLWQyJ10sXG4gICAgICAgIG9mZnNldEFtb3VudExUOiA1NSxcbiAgICAgICAgY2hlc3RzU2F2ZWQ6IDMsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2YyLW4yJyxcbiAgICAgICAgdGl0bGU6ICdGdWxsIE11dHVhbCBDYW5jZWwgKEZsb3JlbmNlIFx1MjFDNCBCYXItc3VyLUF1YmUpJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdCb3RoIGNpdGllcyBvd2UgZWFjaCBvdGhlciBleGFjdGx5IDQ1IExUXHUyMDE0Y2FuY2VsIGJvdGggdG8gMCBMVCB3aXRoIHplcm8gY29pbiB3YWdvbnMhJyxcbiAgICAgICAgZWRnZUlkczogWydmMi1kMycsICdmMi1kNCddLFxuICAgICAgICBvZmZzZXRBbW91bnRMVDogNDUsXG4gICAgICAgIGNoZXN0c1NhdmVkOiAyLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIC8vIEZBSVIgMzogUFJPVklOUyBNQVkgKE1heSkgXHUyMDE0IE1lcmNoYW50IENvdXJ0IEZvY3VzXG4gIHtcbiAgICBpbmRleDogMixcbiAgICBuYW1lOiAnUHJvdmlucyBNYXknLFxuICAgIHNlYXNvbjogJ0xhdGUgU3ByaW5nIEZhaXInLFxuICAgIG1vbnRoOiAnTWF5IDEzOTYnLFxuICAgIGxvY2F0aW9uTm90ZTogJ0J1c3RsaW5nIHVwcGVyLXRvd24gZmFpciBvZiBTdC4gUXVpcmlhY2UsIHJlbm93bmVkIGZvciBpdHMgc3RyaWN0IEZhaXIgV2FyZGVucy4nLFxuICAgIHR3aXN0VGl0bGU6ICdNZXJjaGFudCBDb3VydCBJbnNwZWN0aW9uJyxcbiAgICB0d2lzdERlc2NyaXB0aW9uOiAnUml2YWwgZ3VpbGRzIHJlcG9ydCB0YW1wZXJlZCBzZWFscyBhbmQgbGF0ZSBzcGljZSBjYXJhdmFucy4gRW5mb3JjZSBGYWlyIExhdyBkZWNpc2l2ZWx5IScsXG4gICAgY29uY2VwdFRyaWdnZXI6ICdtZXJjaGFudF9jb3VydCcsXG4gICAgcmF0ZXM6IHsgR1I6IDIuNSwgVkc6IDQsIFBEOiAyMCB9LFxuICAgIGJpbGxzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjMtYjEnLFxuICAgICAgICBkcmF3ZXI6ICdCcnVnZXMgV29vbCBFeGNoYW5nZScsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdCcnVnZXMnLFxuICAgICAgICBkcmF3ZWU6ICdQcm92aW5zIENsb3RoaWVycycsXG4gICAgICAgIGZvcmVpZ25DdXJyZW5jeTogJ0dSJyxcbiAgICAgICAgZm9yZWlnbkFtb3VudDogMTUwLFxuICAgICAgICBjbGFpbWVkTGl2cmVzOiA2MCxcbiAgICAgICAgYWN0dWFsTGl2cmVzOiA2MCxcbiAgICAgICAgc2VhbEludGFjdDogdHJ1ZSxcbiAgICAgICAgc2hvdWxkRmxhZzogZmFsc2UsXG4gICAgICAgIGlzc3VlU3VtbWFyeTogJ1Nwb3Qtb24gY29udmVyc2lvbjogMTUwIEdSIFx1MDBGNyAyLjUgPSA2MCBMVCB3aXRoIGludGFjdCB3YXggc2VhbC4nLFxuICAgICAgICBub3RlOiAnU3ByaW5nIHNoZWFyaW5ncyBzaGlwbWVudC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmMy1iMicsXG4gICAgICAgIGRyYXdlcjogJ0dlbm9hIE1hcml0aW1lIEJhbmtlcnMnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnR2Vub2EnLFxuICAgICAgICBkcmF3ZWU6ICdQcm92aW5zIFNwaWNlIEhhbGwnLFxuICAgICAgICBmb3JlaWduQ3VycmVuY3k6ICdWRycsXG4gICAgICAgIGZvcmVpZ25BbW91bnQ6IDI0MCxcbiAgICAgICAgY2xhaW1lZExpdnJlczogODAsXG4gICAgICAgIGFjdHVhbExpdnJlczogNjAsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIHNob3VsZEZsYWc6IHRydWUsXG4gICAgICAgIGlzc3VlU3VtbWFyeTogJ01hdGggZXJyb3I6IDI0MCBWRyBcdTAwRjcgNCA9IDYwIExULCBub3QgODAgTFQhJyxcbiAgICAgICAgbm90ZTogJ0RyYWZ0IGZvciBjYXJkYW1vbSAmIGdpbmdlci4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmMy1iMycsXG4gICAgICAgIGRyYXdlcjogJ1Byb3ZpbnMgTWludCBGYWN0b3JzJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ1Byb3ZpbnMnLFxuICAgICAgICBkcmF3ZWU6ICdWZW5pY2UgRmFjdG9yIEhvdXNlJyxcbiAgICAgICAgZm9yZWlnbkN1cnJlbmN5OiAnUEQnLFxuICAgICAgICBmb3JlaWduQW1vdW50OiA3MDAsXG4gICAgICAgIGNsYWltZWRMaXZyZXM6IDM1LFxuICAgICAgICBhY3R1YWxMaXZyZXM6IDM1LFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBzaG91bGRGbGFnOiBmYWxzZSxcbiAgICAgICAgaXNzdWVTdW1tYXJ5OiAnVmVyaWZpZWQ6IDcwMCBQRCBcdTAwRjcgMjAgPSAzNSBMVCwgc2VhbCBpbnRhY3QuJyxcbiAgICAgICAgbm90ZTogJ0xvY2FsIGNhcnJpYWdlICYgd2FyZWhvdXNlIGZlZXMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBjb250cmFjdHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmMy1jMScsXG4gICAgICAgIGNvbW1vZGl0eTogJ3dvb2wnLFxuICAgICAgICB0aXRsZTogJ0doZW50IFNjYXJsZXQgQnJvYWRjbG90aCcsXG4gICAgICAgIG1lcmNoYW50R3VpbGQ6ICdHaGVudCBHdWlsZCBvZiBTdC4gQmF2bycsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdHaGVudCcsXG4gICAgICAgIGJ1eWVyQ2l0eTogJ1ZlbmljZScsXG4gICAgICAgIHF1YW50aXR5TGFiZWw6ICcyMCBCYWxlcyBvZiBXb29sJyxcbiAgICAgICAgdmFsdWVMaXZyZXM6IDEzMCxcbiAgICAgICAgcHJvbWlzZWREYXk6IDgsXG4gICAgICAgIGFycml2ZWREYXk6IDcsXG4gICAgICAgIHJlcXVpcmVkR3JhZGU6ICdGaXJzdC1HcmFkZScsXG4gICAgICAgIGRlbGl2ZXJlZEdyYWRlOiAnRmlyc3QtR3JhZGUnLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBoYXNCcmVhY2g6IGZhbHNlLFxuICAgICAgICBicmVhY2hSZWFzb246ICdIb25lc3Qgc2hpcG1lbnQ6IGVhcmx5LCBGaXJzdC1HcmFkZSwgYW5kIHByb3Blcmx5IHNlYWxlZC4nLFxuICAgICAgICBjb3VydFJlbWVkeTogJ05vIGNvdXJ0IGFjdGlvbiBuZWVkZWQuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjMtYzInLFxuICAgICAgICBjb21tb2RpdHk6ICdzcGljZScsXG4gICAgICAgIHRpdGxlOiAnQ2lubmFtb24gJiBDbG92ZSBDaGVzdHMnLFxuICAgICAgICBtZXJjaGFudEd1aWxkOiAnQWRyaWF0aWMgU3BpY2UgRmFjdG9ycycsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdWZW5pY2UnLFxuICAgICAgICBidXllckNpdHk6ICdQcm92aW5zJyxcbiAgICAgICAgcXVhbnRpdHlMYWJlbDogJzggQ2hlc3RzIG9mIFNwaWNlJyxcbiAgICAgICAgdmFsdWVMaXZyZXM6IDEyMCxcbiAgICAgICAgcHJvbWlzZWREYXk6IDYsXG4gICAgICAgIGFycml2ZWREYXk6IDYsXG4gICAgICAgIHJlcXVpcmVkR3JhZGU6ICdTdGFuZGFyZCcsXG4gICAgICAgIGRlbGl2ZXJlZEdyYWRlOiAnU3RhbmRhcmQnLFxuICAgICAgICBzZWFsSW50YWN0OiBmYWxzZSxcbiAgICAgICAgaGFzQnJlYWNoOiB0cnVlLFxuICAgICAgICBicmVhY2hSZWFzb246ICdCcm9rZW4gV2F4IFNlYWwhIENhcmdvIGxvY2sgd2FzIHRhbXBlcmVkIHdpdGggYmVmb3JlIGluc3BlY3Rpb24uJyxcbiAgICAgICAgY291cnRSZW1lZHk6ICdNZXJjaGFudCBDb3VydCBpbXBvdW5kcyBjYXJnbyBmb3IgcmUtd2VpZ2hpbmcgYW5kIGZpbmVzIGNhcnJpZXIuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjMtYzMnLFxuICAgICAgICBjb21tb2RpdHk6ICd3b29sJyxcbiAgICAgICAgdGl0bGU6ICdSYXcgVW5ibGVhY2hlZCBGbGVlY2UnLFxuICAgICAgICBtZXJjaGFudEd1aWxkOiAnWXByZXMgRmxlZWNlIENvLicsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdZcHJlcycsXG4gICAgICAgIGJ1eWVyQ2l0eTogJ1Ryb3llcycsXG4gICAgICAgIHF1YW50aXR5TGFiZWw6ICcxNiBCYWxlcyBvZiBXb29sJyxcbiAgICAgICAgdmFsdWVMaXZyZXM6IDg1LFxuICAgICAgICBwcm9taXNlZERheTogNSxcbiAgICAgICAgYXJyaXZlZERheTogOCxcbiAgICAgICAgcmVxdWlyZWRHcmFkZTogJ1N0YW5kYXJkJyxcbiAgICAgICAgZGVsaXZlcmVkR3JhZGU6ICdTdGFuZGFyZCcsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIGhhc0JyZWFjaDogdHJ1ZSxcbiAgICAgICAgYnJlYWNoUmVhc29uOiAnTWlzc2VkIGRlYWRsaW5lIGJ5IDMgZGF5cyAoRGF5IDggdnMgRGF5IDUpLCBjYXVzaW5nIG1pc3NlZCBkeWUtaG91c2Ugc2NoZWR1bGUuJyxcbiAgICAgICAgY291cnRSZW1lZHk6ICdNZXJjaGFudCBDb3VydCBhd2FyZHMgMTUgTFQgbGF0ZS1kZWxpdmVyeSBwZW5hbHR5LicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgZGVidHM6IFtcbiAgICAgIHsgaWQ6ICdmMy1kMScsIGZyb21DaXR5OiAnQnJ1Z2VzJywgdG9DaXR5OiAnVmVuaWNlJywgYW1vdW50TFQ6IDkwLCBnb29kc05vdGU6ICdNZWRpdGVycmFuZWFuIHNwaWNlcycgfSxcbiAgICAgIHsgaWQ6ICdmMy1kMicsIGZyb21DaXR5OiAnVmVuaWNlJywgdG9DaXR5OiAnUHJvdmlucycsIGFtb3VudExUOiA3MCwgZ29vZHNOb3RlOiAnQ2hhbXBhZ25lIGxpbmVuJyB9LFxuICAgICAgeyBpZDogJ2YzLWQzJywgZnJvbUNpdHk6ICdQcm92aW5zJywgdG9DaXR5OiAnQnJ1Z2VzJywgYW1vdW50TFQ6IDcwLCBnb29kc05vdGU6ICdGbGVtaXNoIGR5ZWQgY2xvdGgnIH0sXG4gICAgICB7IGlkOiAnZjMtZDQnLCBmcm9tQ2l0eTogJ0dlbm9hJywgdG9DaXR5OiAnUHJvdmlucycsIGFtb3VudExUOiA1MCwgZ29vZHNOb3RlOiAnU2lsdmVyIGFzc2F5IGZlZXMnIH0sXG4gICAgICB7IGlkOiAnZjMtZDUnLCBmcm9tQ2l0eTogJ1Byb3ZpbnMnLCB0b0NpdHk6ICdHZW5vYScsIGFtb3VudExUOiAzNSwgZ29vZHNOb3RlOiAnQWx1bSAmIGR5ZScgfSxcbiAgICBdLFxuICAgIG5ldHRpbmdPcHBvcnR1bml0aWVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjMtbjEnLFxuICAgICAgICB0aXRsZTogJ1RyaWFuZ3VsYXIgQ2xlYXJpbmcgKEJydWdlcyBcdTIxOTIgVmVuaWNlIFx1MjE5MiBQcm92aW5zIFx1MjE5MiBCcnVnZXMpJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdDYW5jZWwgNzAgTFQgYWNyb3NzIHRoZSBlbnRpcmUgdGhyZWUtY2l0eSB0cmlhbmdsZSwgbGVhdmluZyBvbmx5IDIwIExUIG93ZWQgYnkgQnJ1Z2VzIScsXG4gICAgICAgIGVkZ2VJZHM6IFsnZjMtZDEnLCAnZjMtZDInLCAnZjMtZDMnXSxcbiAgICAgICAgb2Zmc2V0QW1vdW50TFQ6IDcwLFxuICAgICAgICBjaGVzdHNTYXZlZDogNCxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjMtbjInLFxuICAgICAgICB0aXRsZTogJ0JpbGF0ZXJhbCBPZmZzZXQgKEdlbm9hIFx1MjFDNCBQcm92aW5zKScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQ2FuY2VsIDM1IExUIGJldHdlZW4gR2Vub2EgYW5kIFByb3ZpbnMgc28gb25seSAxNSBMVCBzZXR0bGVzIGluIHNpbHZlci4nLFxuICAgICAgICBlZGdlSWRzOiBbJ2YzLWQ0JywgJ2YzLWQ1J10sXG4gICAgICAgIG9mZnNldEFtb3VudExUOiAzNSxcbiAgICAgICAgY2hlc3RzU2F2ZWQ6IDIsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgLy8gRkFJUiA0OiBUUk9ZRVMgSE9UIChKdWx5KSBcdTIwMTQgUGVhayBTdW1tZXIgVm9sdW1lICYgR3VpbGQgQ3JlZGl0XG4gIHtcbiAgICBpbmRleDogMyxcbiAgICBuYW1lOiAnVHJveWVzIEhvdCBGYWlyJyxcbiAgICBzZWFzb246ICdTdW1tZXIgRmFpcicsXG4gICAgbW9udGg6ICdKdWx5IDEzOTYnLFxuICAgIGxvY2F0aW9uTm90ZTogJ1RoZSBncmFuZCBTdC4gSm9obiBTdW1tZXIgRmFpclx1MjAxNGJ1c2llc3QgY2xlYXJpbmdob3VzZSBpbiBXZXN0ZXJuIEV1cm9wZSEnLFxuICAgIHR3aXN0VGl0bGU6ICdHdWlsZCBDcmVkaXQgUm9sbG92ZXJzIFVubG9ja2VkJyxcbiAgICB0d2lzdERlc2NyaXB0aW9uOiAnVHJ1c3RlZCBndWlsZHMgKDc1JSsgVHJ1c3QpIG5vdyBlYXJuICszNSBMVCBHdWlsZCBDcmVkaXQgYm9udXMgd2hlbiB5b3Ugc2V0dGxlIGNsZWFubHkuIFdhdGNoIHRoZSA1IFZHID0gMSBMVCBzdW1tZXIgcmF0ZSEnLFxuICAgIGNvbmNlcHRUcmlnZ2VyOiAnZ3VpbGRfY3JlZGl0JyxcbiAgICBndWlsZENyZWRpdEJvbnVzTFQ6IDM1LFxuICAgIHJhdGVzOiB7IEdSOiAyLCBWRzogNSwgUEQ6IDIwIH0sXG4gICAgYmlsbHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNC1iMScsXG4gICAgICAgIGRyYXdlcjogJ1ZlbmV0aWFuIEdhbGxleSBTeW5kaWNhdGUnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnVmVuaWNlJyxcbiAgICAgICAgZHJhd2VlOiAnVHJveWVzIEdyYW5kIEV4Y2hhbmdlJyxcbiAgICAgICAgZm9yZWlnbkN1cnJlbmN5OiAnVkcnLFxuICAgICAgICBmb3JlaWduQW1vdW50OiAzNTAsXG4gICAgICAgIGNsYWltZWRMaXZyZXM6IDcwLFxuICAgICAgICBhY3R1YWxMaXZyZXM6IDcwLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBzaG91bGRGbGFnOiBmYWxzZSxcbiAgICAgICAgaXNzdWVTdW1tYXJ5OiAnRXhhY3Qgc3VtbWVyIGNvbnZlcnNpb246IDM1MCBWRyBcdTAwRjcgNSA9IDcwIExULCBzZWFsIGludGFjdC4nLFxuICAgICAgICBub3RlOiAnU3VtbWVyIGdhbGxleSBwZXBwZXIgY2FyZ28uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjQtYjInLFxuICAgICAgICBkcmF3ZXI6ICdHaGVudCBDbG90aCBNYXN0ZXJzJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ0doZW50JyxcbiAgICAgICAgZHJhd2VlOiAnRmxvcmVuY2UgV29vbCBCYW5rJyxcbiAgICAgICAgZm9yZWlnbkN1cnJlbmN5OiAnR1InLFxuICAgICAgICBmb3JlaWduQW1vdW50OiAxODAsXG4gICAgICAgIGNsYWltZWRMaXZyZXM6IDEwMCxcbiAgICAgICAgYWN0dWFsTGl2cmVzOiA5MCxcbiAgICAgICAgc2VhbEludGFjdDogdHJ1ZSxcbiAgICAgICAgc2hvdWxkRmxhZzogdHJ1ZSxcbiAgICAgICAgaXNzdWVTdW1tYXJ5OiAnT3ZlcnN0YXRlZCBieSAxMCBMVDogMTgwIEdSIFx1MDBGNyAyID0gOTAgTFQsIG5vdCAxMDAgTFQuJyxcbiAgICAgICAgbm90ZTogJ1N1bW1lciB3b3JzdGVkIHdvb2wgYmlsbC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNC1iMycsXG4gICAgICAgIGRyYXdlcjogJ1Ryb3llcyBTYWx0ICYgTGluZW4gR3VpbGQnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnVHJveWVzJyxcbiAgICAgICAgZHJhd2VlOiAnQnJ1Z2VzIEZhY3RvcnMnLFxuICAgICAgICBmb3JlaWduQ3VycmVuY3k6ICdQRCcsXG4gICAgICAgIGZvcmVpZ25BbW91bnQ6IDkwMCxcbiAgICAgICAgY2xhaW1lZExpdnJlczogNDUsXG4gICAgICAgIGFjdHVhbExpdnJlczogNDUsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIHNob3VsZEZsYWc6IGZhbHNlLFxuICAgICAgICBpc3N1ZVN1bW1hcnk6ICdBY2N1cmF0ZTogOTAwIFBEIFx1MDBGNyAyMCA9IDQ1IExULCB1bmJyb2tlbiB3YXggc2VhbC4nLFxuICAgICAgICBub3RlOiAnQ2hhbXBhZ25lIGxpbmVuIGV4cG9ydCBiaWxsLicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgY29udHJhY3RzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjQtYzEnLFxuICAgICAgICBjb21tb2RpdHk6ICdzcGljZScsXG4gICAgICAgIHRpdGxlOiAnUm95YWwgU2FmZnJvbiAmIE1hY2UnLFxuICAgICAgICBtZXJjaGFudEd1aWxkOiAnRmxvcmVuY2UgU3BpY2UgSG91c2UnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnRmxvcmVuY2UnLFxuICAgICAgICBidXllckNpdHk6ICdUcm95ZXMnLFxuICAgICAgICBxdWFudGl0eUxhYmVsOiAnNSBWZWx2ZXQtTGluZWQgQ2hlc3RzJyxcbiAgICAgICAgdmFsdWVMaXZyZXM6IDE1MCxcbiAgICAgICAgcHJvbWlzZWREYXk6IDgsXG4gICAgICAgIGFycml2ZWREYXk6IDcsXG4gICAgICAgIHJlcXVpcmVkR3JhZGU6ICdGaXJzdC1HcmFkZScsXG4gICAgICAgIGRlbGl2ZXJlZEdyYWRlOiAnRmlyc3QtR3JhZGUnLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBoYXNCcmVhY2g6IGZhbHNlLFxuICAgICAgICBicmVhY2hSZWFzb246ICdQcmlzdGluZSBGaXJzdC1HcmFkZSBzcGljZXMgZGVsaXZlcmVkIGFoZWFkIG9mIHNjaGVkdWxlLicsXG4gICAgICAgIGNvdXJ0UmVtZWR5OiAnTm8gY291cnQgYWN0aW9uIG5lZWRlZC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNC1jMicsXG4gICAgICAgIGNvbW1vZGl0eTogJ3dvb2wnLFxuICAgICAgICB0aXRsZTogJ0JydWdlcyBGaW5lIFNlcmdlIENsb3RoJyxcbiAgICAgICAgbWVyY2hhbnRHdWlsZDogJ0JydWdlcyBEcmFwZXJzJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ0JydWdlcycsXG4gICAgICAgIGJ1eWVyQ2l0eTogJ0dlbm9hJyxcbiAgICAgICAgcXVhbnRpdHlMYWJlbDogJzIyIEJhbGVzIG9mIFdvb2wnLFxuICAgICAgICB2YWx1ZUxpdnJlczogMTQwLFxuICAgICAgICBwcm9taXNlZERheTogNyxcbiAgICAgICAgYXJyaXZlZERheTogMTAsXG4gICAgICAgIHJlcXVpcmVkR3JhZGU6ICdGaXJzdC1HcmFkZScsXG4gICAgICAgIGRlbGl2ZXJlZEdyYWRlOiAnRmlyc3QtR3JhZGUnLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBoYXNCcmVhY2g6IHRydWUsXG4gICAgICAgIGJyZWFjaFJlYXNvbjogJ0Fycml2ZWQgMyBkYXlzIHBhc3QgZGVhZGxpbmUgKERheSAxMCB2cyBEYXkgNyksIG1pc3NpbmcgdGhlIEdlbm9hIHNoaXAuJyxcbiAgICAgICAgY291cnRSZW1lZHk6ICdNZXJjaGFudCBDb3VydCBkZWR1Y3RzIDIwIExUIGxhdGUgZmVlLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Y0LWMzJyxcbiAgICAgICAgY29tbW9kaXR5OiAnc3BpY2UnLFxuICAgICAgICB0aXRsZTogJ0JsYWNrIFBlcHBlcmNvcm4gU2Fja3MnLFxuICAgICAgICBtZXJjaGFudEd1aWxkOiAnVmVuaWNlIExldmFudCBDby4nLFxuICAgICAgICBvcmlnaW5DaXR5OiAnVmVuaWNlJyxcbiAgICAgICAgYnV5ZXJDaXR5OiAnR2hlbnQnLFxuICAgICAgICBxdWFudGl0eUxhYmVsOiAnMTAgU3BpY2UgQ2hlc3RzJyxcbiAgICAgICAgdmFsdWVMaXZyZXM6IDEyNSxcbiAgICAgICAgcHJvbWlzZWREYXk6IDksXG4gICAgICAgIGFycml2ZWREYXk6IDgsXG4gICAgICAgIHJlcXVpcmVkR3JhZGU6ICdTdGFuZGFyZCcsXG4gICAgICAgIGRlbGl2ZXJlZEdyYWRlOiAnRGFtYWdlZCcsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIGhhc0JyZWFjaDogdHJ1ZSxcbiAgICAgICAgYnJlYWNoUmVhc29uOiAnRGVsaXZlcmVkIERhbWFnZWQhIERhbXAgcGVwcGVyY29ybiBzYWNrcyBmYWlsIFN0YW5kYXJkIGdyYWRlLicsXG4gICAgICAgIGNvdXJ0UmVtZWR5OiAnTWVyY2hhbnQgQ291cnQgb3JkZXJzIDMwIExUIHF1YWxpdHkgcmVmdW5kLicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgZGVidHM6IFtcbiAgICAgIHsgaWQ6ICdmNC1kMScsIGZyb21DaXR5OiAnR2hlbnQnLCB0b0NpdHk6ICdGbG9yZW5jZScsIGFtb3VudExUOiAxMDAsIGdvb2RzTm90ZTogJ1NpbGsgJiBzYWZmcm9uJyB9LFxuICAgICAgeyBpZDogJ2Y0LWQyJywgZnJvbUNpdHk6ICdGbG9yZW5jZScsIHRvQ2l0eTogJ1Ryb3llcycsIGFtb3VudExUOiA4NSwgZ29vZHNOb3RlOiAnQ2hhbXBhZ25lIGxpbmVuJyB9LFxuICAgICAgeyBpZDogJ2Y0LWQzJywgZnJvbUNpdHk6ICdUcm95ZXMnLCB0b0NpdHk6ICdHaGVudCcsIGFtb3VudExUOiA4NSwgZ29vZHNOb3RlOiAnU3VtbWVyIHdvb2xlbnMnIH0sXG4gICAgICB7IGlkOiAnZjQtZDQnLCBmcm9tQ2l0eTogJ1ZlbmljZScsIHRvQ2l0eTogJ0JydWdlcycsIGFtb3VudExUOiA3NSwgZ29vZHNOb3RlOiAnRmxlbWlzaCBicm9hZGNsb3RoJyB9LFxuICAgICAgeyBpZDogJ2Y0LWQ1JywgZnJvbUNpdHk6ICdCcnVnZXMnLCB0b0NpdHk6ICdWZW5pY2UnLCBhbW91bnRMVDogNjAsIGdvb2RzTm90ZTogJ0Nsb3ZlcyAmIGdpbmdlcicgfSxcbiAgICBdLFxuICAgIG5ldHRpbmdPcHBvcnR1bml0aWVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjQtbjEnLFxuICAgICAgICB0aXRsZTogJ1N1bW1lciBUcmlhbmdsZSAoR2hlbnQgXHUyMTkyIEZsb3JlbmNlIFx1MjE5MiBUcm95ZXMgXHUyMTkyIEdoZW50KScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQ2FuY2VsIDg1IExUIGFjcm9zcyBhbGwgdGhyZWUgY2l0aWVzIGluIG9uZSBsZWRnZXIgZW50cnkhJyxcbiAgICAgICAgZWRnZUlkczogWydmNC1kMScsICdmNC1kMicsICdmNC1kMyddLFxuICAgICAgICBvZmZzZXRBbW91bnRMVDogODUsXG4gICAgICAgIGNoZXN0c1NhdmVkOiA1LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNC1uMicsXG4gICAgICAgIHRpdGxlOiAnQmlsYXRlcmFsIE9mZnNldCAoVmVuaWNlIFx1MjFDNCBCcnVnZXMpJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdPZmZzZXQgNjAgTFQgYmV0d2VlbiBWZW5pY2UgYW5kIEJydWdlcywgbGVhdmluZyBqdXN0IDE1IExUIG5ldCEnLFxuICAgICAgICBlZGdlSWRzOiBbJ2Y0LWQ0JywgJ2Y0LWQ1J10sXG4gICAgICAgIG9mZnNldEFtb3VudExUOiA2MCxcbiAgICAgICAgY2hlc3RzU2F2ZWQ6IDMsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgLy8gRkFJUiA1OiBQUk9WSU5TIFNBSU5ULUFZT1VMIChTZXB0ZW1iZXIpIFx1MjAxNCBBdXR1bW4gU2lsdmVyIENydW5jaFxuICB7XG4gICAgaW5kZXg6IDQsXG4gICAgbmFtZTogJ1Byb3ZpbnMgU2FpbnQtQXlvdWwnLFxuICAgIHNlYXNvbjogJ0F1dHVtbiBGYWlyJyxcbiAgICBtb250aDogJ1NlcHRlbWJlciAxMzk2JyxcbiAgICBsb2NhdGlvbk5vdGU6ICdMb3dlci10b3duIGhhcnZlc3QgZmFpciBuZWFyIHRoZSBhYmJleSBvZiBTYWludC1BeW91bCwgYnVzeSB3aXRoIGF1dHVtbiB3b29sIGNvbnRyYWN0cy4nLFxuICAgIHR3aXN0VGl0bGU6ICdBdXR1bW4gU2lsdmVyIEJ1bGxpb24gU2hpZnQnLFxuICAgIHR3aXN0RGVzY3JpcHRpb246ICdGbGVtaXNoIEdyb290IHN1cmdlcyB0byA0IEdSID0gMSBMVCBhbmQgUHJvdmlucyBEZW5pZXIgdGlnaHRlbnMgdG8gMTYgUEQgPSAxIExULiBTdGF5IHNoYXJwIScsXG4gICAgZ3VpbGRDcmVkaXRCb251c0xUOiA0MCxcbiAgICByYXRlczogeyBHUjogNCwgVkc6IDQsIFBEOiAxNiB9LFxuICAgIGJpbGxzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjUtYjEnLFxuICAgICAgICBkcmF3ZXI6ICdCcnVnZXMgQXV0dW1uIExvb21zJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ0JydWdlcycsXG4gICAgICAgIGRyYXdlZTogJ1Byb3ZpbnMgRHJhcGVycycsXG4gICAgICAgIGZvcmVpZ25DdXJyZW5jeTogJ0dSJyxcbiAgICAgICAgZm9yZWlnbkFtb3VudDogMjgwLFxuICAgICAgICBjbGFpbWVkTGl2cmVzOiA3MCxcbiAgICAgICAgYWN0dWFsTGl2cmVzOiA3MCxcbiAgICAgICAgc2VhbEludGFjdDogdHJ1ZSxcbiAgICAgICAgc2hvdWxkRmxhZzogZmFsc2UsXG4gICAgICAgIGlzc3VlU3VtbWFyeTogJ0NvcnJlY3QgYXQgYXV0dW1uIHJhdGU6IDI4MCBHUiBcdTAwRjcgNCA9IDcwIExULCBzZWFsIGludGFjdC4nLFxuICAgICAgICBub3RlOiAnQXV0dW1uIGR5ZWQgd29vbCBzaGlwbWVudC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNS1iMicsXG4gICAgICAgIGRyYXdlcjogJ0NoYW1wYWduZSBBYmJleSBUcmVhc3VyeScsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdQcm92aW5zJyxcbiAgICAgICAgZHJhd2VlOiAnVmVuaWNlIFNpbGsgQnJva2VycycsXG4gICAgICAgIGZvcmVpZ25DdXJyZW5jeTogJ1BEJyxcbiAgICAgICAgZm9yZWlnbkFtb3VudDogNjQwLFxuICAgICAgICBjbGFpbWVkTGl2cmVzOiAzMixcbiAgICAgICAgYWN0dWFsTGl2cmVzOiA0MCxcbiAgICAgICAgc2VhbEludGFjdDogdHJ1ZSxcbiAgICAgICAgc2hvdWxkRmxhZzogdHJ1ZSxcbiAgICAgICAgaXNzdWVTdW1tYXJ5OiAnVW5kZXJwYWlkISBBdCAxNiBQRCA9IDEgTFQsIDY0MCBQRCA9IDQwIExUIChub3QgMzIgTFQpLicsXG4gICAgICAgIG5vdGU6ICdNZXJjaGFudCB1c2VkIG9sZCAyMCBQRCByYXRlIGJ5IG1pc3Rha2UuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjUtYjMnLFxuICAgICAgICBkcmF3ZXI6ICdWZW5pY2UgU3BpY2UgV2hhcmYnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnVmVuaWNlJyxcbiAgICAgICAgZHJhd2VlOiAnR2hlbnQgR3VpbGRoYWxsJyxcbiAgICAgICAgZm9yZWlnbkN1cnJlbmN5OiAnVkcnLFxuICAgICAgICBmb3JlaWduQW1vdW50OiAzMjAsXG4gICAgICAgIGNsYWltZWRMaXZyZXM6IDgwLFxuICAgICAgICBhY3R1YWxMaXZyZXM6IDgwLFxuICAgICAgICBzZWFsSW50YWN0OiBmYWxzZSxcbiAgICAgICAgc2hvdWxkRmxhZzogdHJ1ZSxcbiAgICAgICAgaXNzdWVTdW1tYXJ5OiAnTWF0aCBjaGVja3Mgb3V0ICg4MCBMVCksIGJ1dCB0aGUgY3JpbXNvbiB3YXggc2VhbCBpcyBCUk9LRU4hJyxcbiAgICAgICAgbm90ZTogJ0hvbGQgZm9yIEd1aWxkIFdhcmRlbiB2ZXJpZmljYXRpb24uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBjb250cmFjdHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNS1jMScsXG4gICAgICAgIGNvbW1vZGl0eTogJ3dvb2wnLFxuICAgICAgICB0aXRsZTogJ0hlYXZ5IEF1dHVtbiBDbG9ha2luZyBXb29sJyxcbiAgICAgICAgbWVyY2hhbnRHdWlsZDogJ1lwcmVzIE1hc3RlciBXZWF2ZXJzJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ1lwcmVzJyxcbiAgICAgICAgYnV5ZXJDaXR5OiAnUHJvdmlucycsXG4gICAgICAgIHF1YW50aXR5TGFiZWw6ICcyNCBCYWxlcyBvZiBXb29sJyxcbiAgICAgICAgdmFsdWVMaXZyZXM6IDE2MCxcbiAgICAgICAgcHJvbWlzZWREYXk6IDgsXG4gICAgICAgIGFycml2ZWREYXk6IDgsXG4gICAgICAgIHJlcXVpcmVkR3JhZGU6ICdGaXJzdC1HcmFkZScsXG4gICAgICAgIGRlbGl2ZXJlZEdyYWRlOiAnRmlyc3QtR3JhZGUnLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBoYXNCcmVhY2g6IGZhbHNlLFxuICAgICAgICBicmVhY2hSZWFzb246ICdBcnJpdmVkIG9uIERheSA4LCBGaXJzdC1HcmFkZSBxdWFsaXR5LCB3YXggc2VhbCBpbnRhY3QuJyxcbiAgICAgICAgY291cnRSZW1lZHk6ICdObyBjb3VydCBhY3Rpb24gbmVlZGVkLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Y1LWMyJyxcbiAgICAgICAgY29tbW9kaXR5OiAnc3BpY2UnLFxuICAgICAgICB0aXRsZTogJ0dlbm9lc2UgQ2lubmFtb24gJiBBbmlzZScsXG4gICAgICAgIG1lcmNoYW50R3VpbGQ6ICdHZW5vYSBTcGljZSBGYWN0b3JzJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ0dlbm9hJyxcbiAgICAgICAgYnV5ZXJDaXR5OiAnQnJ1Z2VzJyxcbiAgICAgICAgcXVhbnRpdHlMYWJlbDogJzcgQ2hlc3RzIG9mIFNwaWNlJyxcbiAgICAgICAgdmFsdWVMaXZyZXM6IDEzNSxcbiAgICAgICAgcHJvbWlzZWREYXk6IDcsXG4gICAgICAgIGFycml2ZWREYXk6IDYsXG4gICAgICAgIHJlcXVpcmVkR3JhZGU6ICdGaXJzdC1HcmFkZScsXG4gICAgICAgIGRlbGl2ZXJlZEdyYWRlOiAnU3RhbmRhcmQnLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBoYXNCcmVhY2g6IHRydWUsXG4gICAgICAgIGJyZWFjaFJlYXNvbjogJ0dyYWRlIHNob3J0ZmFsbDogU3RhbmRhcmQgc3BpY2VzIGRlbGl2ZXJlZCBmb3IgYSBGaXJzdC1HcmFkZSBjb250cmFjdC4nLFxuICAgICAgICBjb3VydFJlbWVkeTogJ01lcmNoYW50IENvdXJ0IG9yZGVycyAyNSBMVCBncmFkZSByZWJhdGUuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjUtYzMnLFxuICAgICAgICBjb21tb2RpdHk6ICdzcGljZScsXG4gICAgICAgIHRpdGxlOiAnRmxvcmVudGluZSBTYWZmcm9uIFJlc2VydmUnLFxuICAgICAgICBtZXJjaGFudEd1aWxkOiAnTWVkaWNpLUVyYSBGYWN0b3JzJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ0Zsb3JlbmNlJyxcbiAgICAgICAgYnV5ZXJDaXR5OiAnVHJveWVzJyxcbiAgICAgICAgcXVhbnRpdHlMYWJlbDogJzUgQ2hlc3RzIG9mIFNhZmZyb24nLFxuICAgICAgICB2YWx1ZUxpdnJlczogMTQ1LFxuICAgICAgICBwcm9taXNlZERheTogOSxcbiAgICAgICAgYXJyaXZlZERheTogOCxcbiAgICAgICAgcmVxdWlyZWRHcmFkZTogJ0ZpcnN0LUdyYWRlJyxcbiAgICAgICAgZGVsaXZlcmVkR3JhZGU6ICdGaXJzdC1HcmFkZScsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIGhhc0JyZWFjaDogZmFsc2UsXG4gICAgICAgIGJyZWFjaFJlYXNvbjogJ0Vhcmx5IGRlbGl2ZXJ5LCBGaXJzdC1HcmFkZSBzYWZmcm9uLCBpbnRhY3QgZ3VpbGQgc2VhbC4nLFxuICAgICAgICBjb3VydFJlbWVkeTogJ05vIGNvdXJ0IGFjdGlvbiBuZWVkZWQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBkZWJ0czogW1xuICAgICAgeyBpZDogJ2Y1LWQxJywgZnJvbUNpdHk6ICdCcnVnZXMnLCB0b0NpdHk6ICdHZW5vYScsIGFtb3VudExUOiAxMTAsIGdvb2RzTm90ZTogJ0F1dHVtbiBzcGljZXMnIH0sXG4gICAgICB7IGlkOiAnZjUtZDInLCBmcm9tQ2l0eTogJ0dlbm9hJywgdG9DaXR5OiAnRmxvcmVuY2UnLCBhbW91bnRMVDogOTAsIGdvb2RzTm90ZTogJ1R1c2NhbiBiYW5raW5nIGRyYWZ0JyB9LFxuICAgICAgeyBpZDogJ2Y1LWQzJywgZnJvbUNpdHk6ICdGbG9yZW5jZScsIHRvQ2l0eTogJ0JydWdlcycsIGFtb3VudExUOiA5MCwgZ29vZHNOb3RlOiAnRmxlbWlzaCB0YXBlc3RyeSB3b29sJyB9LFxuICAgICAgeyBpZDogJ2Y1LWQ0JywgZnJvbUNpdHk6ICdQcm92aW5zJywgdG9DaXR5OiAnVmVuaWNlJywgYW1vdW50TFQ6IDY1LCBnb29kc05vdGU6ICdOdXRtZWcgJiBjbG92ZXMnIH0sXG4gICAgICB7IGlkOiAnZjUtZDUnLCBmcm9tQ2l0eTogJ1ZlbmljZScsIHRvQ2l0eTogJ1Byb3ZpbnMnLCBhbW91bnRMVDogNjUsIGdvb2RzTm90ZTogJ0NoYW1wYWduZSBjbG90aCcgfSxcbiAgICBdLFxuICAgIG5ldHRpbmdPcHBvcnR1bml0aWVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjUtbjEnLFxuICAgICAgICB0aXRsZTogJ1RocmVlLUh1YiBDbGVhcmluZyAoQnJ1Z2VzIFx1MjE5MiBHZW5vYSBcdTIxOTIgRmxvcmVuY2UgXHUyMTkyIEJydWdlcyknLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ05ldCBvdXQgOTAgTFQgYXJvdW5kIHRoZSBCcnVnZXMtR2Vub2EtRmxvcmVuY2UgbG9vcCEnLFxuICAgICAgICBlZGdlSWRzOiBbJ2Y1LWQxJywgJ2Y1LWQyJywgJ2Y1LWQzJ10sXG4gICAgICAgIG9mZnNldEFtb3VudExUOiA5MCxcbiAgICAgICAgY2hlc3RzU2F2ZWQ6IDUsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Y1LW4yJyxcbiAgICAgICAgdGl0bGU6ICdFeGFjdCBNdXR1YWwgQ2FuY2VsIChQcm92aW5zIFx1MjFDNCBWZW5pY2UpJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdCb3RoIGh1YnMgb3dlIDY1IExUXHUyMDE0Y2xlYXIgYm90aCB0byB6ZXJvIHdpdGggbm8gY29pbiBjaGVzdHMgaGF1bGVkIScsXG4gICAgICAgIGVkZ2VJZHM6IFsnZjUtZDQnLCAnZjUtZDUnXSxcbiAgICAgICAgb2Zmc2V0QW1vdW50TFQ6IDY1LFxuICAgICAgICBjaGVzdHNTYXZlZDogMyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICAvLyBGQUlSIDY6IFRST1lFUyBDT0xEIChOb3ZlbWJlcikgXHUyMDE0IEdyYW5kIFllYXItRW5kIENsZWFyaW5naG91c2UgQXVkaXRcbiAge1xuICAgIGluZGV4OiA1LFxuICAgIG5hbWU6ICdUcm95ZXMgQ29sZCBGYWlyJyxcbiAgICBzZWFzb246ICdZZWFyLUVuZCBGYWlyJyxcbiAgICBtb250aDogJ05vdmVtYmVyIDEzOTYnLFxuICAgIGxvY2F0aW9uTm90ZTogJ1RoZSBTdC4gUmVtaSBDbG9zaW5nIEZhaXJcdTIwMTRhbGwgc2l4IGZhaXJzXFwnIGZpbmFsIGFjY291bnRzIHNldHRsZSBiZWZvcmUgd2ludGVyIHNub3dzIScsXG4gICAgdHdpc3RUaXRsZTogJ0dyYW5kIFllYXItRW5kIENsZWFyaW5nIEF1ZGl0JyxcbiAgICB0d2lzdERlc2NyaXB0aW9uOiAnRmluYWwgMTM5NiByYXRlczogMi41IEdSID0gMSBMVCwgNSBWRyA9IDEgTFQsIDI1IFBEID0gMSBMVC4gQ2xvc2UgdGhlIHllYXIgd2l0aCBhIHNwb3RsZXNzIGxlZGdlciEnLFxuICAgIGd1aWxkQ3JlZGl0Qm9udXNMVDogNTAsXG4gICAgcmF0ZXM6IHsgR1I6IDIuNSwgVkc6IDUsIFBEOiAyNSB9LFxuICAgIGJpbGxzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjYtYjEnLFxuICAgICAgICBkcmF3ZXI6ICdCcnVnZXMgR3JhbmQgRHJhcGVycycsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdCcnVnZXMnLFxuICAgICAgICBkcmF3ZWU6ICdUcm95ZXMgQ2xlYXJpbmdob3VzZScsXG4gICAgICAgIGZvcmVpZ25DdXJyZW5jeTogJ0dSJyxcbiAgICAgICAgZm9yZWlnbkFtb3VudDogMjUwLFxuICAgICAgICBjbGFpbWVkTGl2cmVzOiAxMDAsXG4gICAgICAgIGFjdHVhbExpdnJlczogMTAwLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBzaG91bGRGbGFnOiBmYWxzZSxcbiAgICAgICAgaXNzdWVTdW1tYXJ5OiAnRXhhY3QgY29udmVyc2lvbjogMjUwIEdSIFx1MDBGNyAyLjUgPSAxMDAgTFQsIHNlYWwgaW50YWN0LicsXG4gICAgICAgIG5vdGU6ICdZZWFyLWVuZCBGbGVtaXNoIHdvb2wgc2V0dGxlbWVudC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNi1iMicsXG4gICAgICAgIGRyYXdlcjogJ1ZlbmljZSBHcmFuZCBDYW5hbCBCYW5rJyxcbiAgICAgICAgb3JpZ2luQ2l0eTogJ1ZlbmljZScsXG4gICAgICAgIGRyYXdlZTogJ1Ryb3llcyBTcGljZSBHdWlsZCcsXG4gICAgICAgIGZvcmVpZ25DdXJyZW5jeTogJ1ZHJyxcbiAgICAgICAgZm9yZWlnbkFtb3VudDogNDUwLFxuICAgICAgICBjbGFpbWVkTGl2cmVzOiAxMTIsXG4gICAgICAgIGFjdHVhbExpdnJlczogOTAsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIHNob3VsZEZsYWc6IHRydWUsXG4gICAgICAgIGlzc3VlU3VtbWFyeTogJ092ZXJzdGF0ZWQhIEF0IDUgVkcgPSAxIExULCA0NTAgVkcgPSA5MCBMVCAobm90IDExMiBMVCkuJyxcbiAgICAgICAgbm90ZTogJ1dpbnRlciBzcGljZSByZXNlcnZlIGJpbGwuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjYtYjMnLFxuICAgICAgICBkcmF3ZXI6ICdUcm95ZXMgR3VpbGQgb2YgTWVyY2VycycsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdUcm95ZXMnLFxuICAgICAgICBkcmF3ZWU6ICdHaGVudCBMb29tIEhhbGwnLFxuICAgICAgICBmb3JlaWduQ3VycmVuY3k6ICdQRCcsXG4gICAgICAgIGZvcmVpZ25BbW91bnQ6IDEwMDAsXG4gICAgICAgIGNsYWltZWRMaXZyZXM6IDQwLFxuICAgICAgICBhY3R1YWxMaXZyZXM6IDQwLFxuICAgICAgICBzZWFsSW50YWN0OiB0cnVlLFxuICAgICAgICBzaG91bGRGbGFnOiBmYWxzZSxcbiAgICAgICAgaXNzdWVTdW1tYXJ5OiAnRXhhY3Q6IDEwMDAgUEQgXHUwMEY3IDI1ID0gNDAgTFQsIHVuYnJva2VuIHNlYWwuJyxcbiAgICAgICAgbm90ZTogJ0ZpbmFsIGZhaXItZHV0eSBkcmFmdC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNi1iNCcsXG4gICAgICAgIGRyYXdlcjogJ0dlbm9hIEhhcmJvciBFeGNoYW5nZScsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdHZW5vYScsXG4gICAgICAgIGRyYXdlZTogJ0Zsb3JlbmNlIEZhY3RvciBEZXNrJyxcbiAgICAgICAgZm9yZWlnbkN1cnJlbmN5OiAnVkcnLFxuICAgICAgICBmb3JlaWduQW1vdW50OiAzMDAsXG4gICAgICAgIGNsYWltZWRMaXZyZXM6IDYwLFxuICAgICAgICBhY3R1YWxMaXZyZXM6IDYwLFxuICAgICAgICBzZWFsSW50YWN0OiBmYWxzZSxcbiAgICAgICAgc2hvdWxkRmxhZzogdHJ1ZSxcbiAgICAgICAgaXNzdWVTdW1tYXJ5OiAnQW1vdW50IG1hdGNoZXMgKDYwIExUKSwgYnV0IHRoZSB3YXggc2VhbCBpcyBCUk9LRU5cdTIwMTRtdXN0IGJlIGZsYWdnZWQhJyxcbiAgICAgICAgbm90ZTogJ1N1c3BpY2lvdXMgdW5zZWFsZWQgeWVhci1lbmQgZHJhZnQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBjb250cmFjdHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNi1jMScsXG4gICAgICAgIGNvbW1vZGl0eTogJ3dvb2wnLFxuICAgICAgICB0aXRsZTogJ1JveWFsIFdpbnRlciBGbGVlY2UgUmVzZXJ2ZScsXG4gICAgICAgIG1lcmNoYW50R3VpbGQ6ICdHaGVudCBHdWlsZG1hc3RlcnMnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnR2hlbnQnLFxuICAgICAgICBidXllckNpdHk6ICdUcm95ZXMnLFxuICAgICAgICBxdWFudGl0eUxhYmVsOiAnMjYgQmFsZXMgb2YgV29vbCcsXG4gICAgICAgIHZhbHVlTGl2cmVzOiAxODAsXG4gICAgICAgIHByb21pc2VkRGF5OiA4LFxuICAgICAgICBhcnJpdmVkRGF5OiA3LFxuICAgICAgICByZXF1aXJlZEdyYWRlOiAnRmlyc3QtR3JhZGUnLFxuICAgICAgICBkZWxpdmVyZWRHcmFkZTogJ0ZpcnN0LUdyYWRlJyxcbiAgICAgICAgc2VhbEludGFjdDogdHJ1ZSxcbiAgICAgICAgaGFzQnJlYWNoOiBmYWxzZSxcbiAgICAgICAgYnJlYWNoUmVhc29uOiAnRGVsaXZlcmVkIGVhcmx5IGluIEZpcnN0LUdyYWRlIGNvbmRpdGlvbiB3aXRoIGludGFjdCB3YXggc2VhbC4nLFxuICAgICAgICBjb3VydFJlbWVkeTogJ05vIGNvdXJ0IGFjdGlvbiBuZWVkZWQuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjYtYzInLFxuICAgICAgICBjb21tb2RpdHk6ICdzcGljZScsXG4gICAgICAgIHRpdGxlOiAnV2ludGVyIFNvbHN0aWNlIFNwaWNlIENhcmF2YW4nLFxuICAgICAgICBtZXJjaGFudEd1aWxkOiAnVmVuaWNlIExldmFudCBTeW5kaWNhdGUnLFxuICAgICAgICBvcmlnaW5DaXR5OiAnVmVuaWNlJyxcbiAgICAgICAgYnV5ZXJDaXR5OiAnQnJ1Z2VzJyxcbiAgICAgICAgcXVhbnRpdHlMYWJlbDogJzEyIENoZXN0cyBvZiBTcGljZScsXG4gICAgICAgIHZhbHVlTGl2cmVzOiAxOTUsXG4gICAgICAgIHByb21pc2VkRGF5OiA2LFxuICAgICAgICBhcnJpdmVkRGF5OiA5LFxuICAgICAgICByZXF1aXJlZEdyYWRlOiAnRmlyc3QtR3JhZGUnLFxuICAgICAgICBkZWxpdmVyZWRHcmFkZTogJ0RhbWFnZWQnLFxuICAgICAgICBzZWFsSW50YWN0OiBmYWxzZSxcbiAgICAgICAgaGFzQnJlYWNoOiB0cnVlLFxuICAgICAgICBicmVhY2hSZWFzb246ICdNdWx0aXBsZSBicmVhY2hlczogMyBkYXlzIGxhdGUsIERhbWFnZWQgY2FyZ28sIGFuZCBCcm9rZW4gc2VhbCEnLFxuICAgICAgICBjb3VydFJlbWVkeTogJ01lcmNoYW50IENvdXJ0IGF3YXJkcyBmdWxsIDQ1IExUIGNvbXBlbnNhdGlvbiB0byBCcnVnZXMgYnV5ZXJzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Y2LWMzJyxcbiAgICAgICAgY29tbW9kaXR5OiAnd29vbCcsXG4gICAgICAgIHRpdGxlOiAnRmluZSBZcHJlcyBCcm9hZGNsb3RoJyxcbiAgICAgICAgbWVyY2hhbnRHdWlsZDogJ1lwcmVzIEd1aWxkIG9mIENsb3RoaWVycycsXG4gICAgICAgIG9yaWdpbkNpdHk6ICdZcHJlcycsXG4gICAgICAgIGJ1eWVyQ2l0eTogJ0Zsb3JlbmNlJyxcbiAgICAgICAgcXVhbnRpdHlMYWJlbDogJzE4IEJhbGVzIG9mIFdvb2wnLFxuICAgICAgICB2YWx1ZUxpdnJlczogMTUwLFxuICAgICAgICBwcm9taXNlZERheTogOSxcbiAgICAgICAgYXJyaXZlZERheTogOSxcbiAgICAgICAgcmVxdWlyZWRHcmFkZTogJ1N0YW5kYXJkJyxcbiAgICAgICAgZGVsaXZlcmVkR3JhZGU6ICdGaXJzdC1HcmFkZScsXG4gICAgICAgIHNlYWxJbnRhY3Q6IHRydWUsXG4gICAgICAgIGhhc0JyZWFjaDogZmFsc2UsXG4gICAgICAgIGJyZWFjaFJlYXNvbjogJ09uIHRpbWUsIGV4Y2VlZGVkIFN0YW5kYXJkIGdyYWRlIChGaXJzdC1HcmFkZSEpLCBpbnRhY3Qgc2VhbC4nLFxuICAgICAgICBjb3VydFJlbWVkeTogJ05vIGNvdXJ0IGFjdGlvbiBuZWVkZWQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBkZWJ0czogW1xuICAgICAgeyBpZDogJ2Y2LWQxJywgZnJvbUNpdHk6ICdCcnVnZXMnLCB0b0NpdHk6ICdWZW5pY2UnLCBhbW91bnRMVDogMTIwLCBnb29kc05vdGU6ICdZZWFyLWVuZCBzcGljZSBsZWRnZXInIH0sXG4gICAgICB7IGlkOiAnZjYtZDInLCBmcm9tQ2l0eTogJ1ZlbmljZScsIHRvQ2l0eTogJ1Ryb3llcycsIGFtb3VudExUOiAxMDUsIGdvb2RzTm90ZTogJ0ZhaXIgY2xlYXJpbmcgYmFsYW5jZScgfSxcbiAgICAgIHsgaWQ6ICdmNi1kMycsIGZyb21DaXR5OiAnVHJveWVzJywgdG9DaXR5OiAnQnJ1Z2VzJywgYW1vdW50TFQ6IDEwNSwgZ29vZHNOb3RlOiAnRmxlbWlzaCB3aW50ZXIgd29vbCcgfSxcbiAgICAgIHsgaWQ6ICdmNi1kNCcsIGZyb21DaXR5OiAnR2hlbnQnLCB0b0NpdHk6ICdGbG9yZW5jZScsIGFtb3VudExUOiA4MCwgZ29vZHNOb3RlOiAnVHVzY2FuIHNpbGsgJiBhbHVtJyB9LFxuICAgICAgeyBpZDogJ2Y2LWQ1JywgZnJvbUNpdHk6ICdGbG9yZW5jZScsIHRvQ2l0eTogJ0doZW50JywgYW1vdW50TFQ6IDgwLCBnb29kc05vdGU6ICdHaGVudCBzY2FybGV0IGNsb3RoJyB9LFxuICAgIF0sXG4gICAgbmV0dGluZ09wcG9ydHVuaXRpZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmNi1uMScsXG4gICAgICAgIHRpdGxlOiAnR3JhbmQgRXVyb3BlYW4gTG9vcCAoQnJ1Z2VzIFx1MjE5MiBWZW5pY2UgXHUyMTkyIFRyb3llcyBcdTIxOTIgQnJ1Z2VzKScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQ2FuY2VsIDEwNSBMVCBhcm91bmQgdGhlIG1haW4gRXVyb3BlYW4gdHJhZGUgcmluZ1x1MjAxNHNhdmluZyA2IGhlYXZ5IHNpbHZlciB3YWdvbnMhJyxcbiAgICAgICAgZWRnZUlkczogWydmNi1kMScsICdmNi1kMicsICdmNi1kMyddLFxuICAgICAgICBvZmZzZXRBbW91bnRMVDogMTA1LFxuICAgICAgICBjaGVzdHNTYXZlZDogNixcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZjYtbjInLFxuICAgICAgICB0aXRsZTogJ1llYXItRW5kIE11dHVhbCBDbGVhciAoR2hlbnQgXHUyMUM0IEZsb3JlbmNlKScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQ2FuY2VsIDgwIExUIGluIGJvdGggZGlyZWN0aW9ucyBzbyBHaGVudCBhbmQgRmxvcmVuY2Ugc2V0dGxlIGF0IDAgTFQhJyxcbiAgICAgICAgZWRnZUlkczogWydmNi1kNCcsICdmNi1kNSddLFxuICAgICAgICBvZmZzZXRBbW91bnRMVDogODAsXG4gICAgICAgIGNoZXN0c1NhdmVkOiA0LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgdHlwZSB7IENvbmNlcHRLZXksIEN1cnJlbmN5SW5mbyB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IENVUlJFTkNJRVM6IFJlY29yZDwnTFQnIHwgJ0dSJyB8ICdWRycgfCAnUEQnLCBDdXJyZW5jeUluZm8+ID0ge1xuICBMVDoge1xuICAgIGNvZGU6ICdMVCcsXG4gICAgbmFtZTogJ0xpdnJlIFRvdXJub2lzJyxcbiAgICBzaG9ydE5hbWU6ICdMaXZyZXMgKExUKScsXG4gICAgcmVnaW9uOiAnQ2hhbXBhZ25lIEZhaXIgU3RhbmRhcmQnLFxuICAgIHN5bWJvbDogJ1x1MjBCNicsXG4gICAgYWNjZW50Q29sb3I6ICcjOWM2YjFmJyxcbiAgfSxcbiAgR1I6IHtcbiAgICBjb2RlOiAnR1InLFxuICAgIG5hbWU6ICdGbGVtaXNoIEdyb290JyxcbiAgICBzaG9ydE5hbWU6ICdHcm9vdCAoR1IpJyxcbiAgICByZWdpb246ICdCcnVnZXMgJiBHaGVudCcsXG4gICAgc3ltYm9sOiAnZ3InLFxuICAgIGFjY2VudENvbG9yOiAnIzJjNWI4NCcsXG4gIH0sXG4gIFZHOiB7XG4gICAgY29kZTogJ1ZHJyxcbiAgICBuYW1lOiAnVmVuZXRpYW4gR3Jvc3NvJyxcbiAgICBzaG9ydE5hbWU6ICdHcm9zc28gKFZHKScsXG4gICAgcmVnaW9uOiAnVmVuaWNlICYgSXRhbHknLFxuICAgIHN5bWJvbDogJ3ZnJyxcbiAgICBhY2NlbnRDb2xvcjogJyM4ZDJhMmEnLFxuICB9LFxuICBQRDoge1xuICAgIGNvZGU6ICdQRCcsXG4gICAgbmFtZTogJ1Byb3ZpbnMgRGVuaWVyJyxcbiAgICBzaG9ydE5hbWU6ICdEZW5pZXIgKFBEKScsXG4gICAgcmVnaW9uOiAnTG9jYWwgQ2hhbXBhZ25lJyxcbiAgICBzeW1ib2w6ICdkJyxcbiAgICBhY2NlbnRDb2xvcjogJyM0YzZiM2MnLFxuICB9LFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBUdXRvcmlhbFN0ZXAge1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIHJlYWxXb3JsZFRpcDogc3RyaW5nO1xuICB0YXJnZXRTZWxlY3Rvcj86IHN0cmluZztcbiAgdGFiPzogJ2JpbGxzJyB8ICdjb250cmFjdHMnIHwgJ3NldHRsZW1lbnQnO1xufVxuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgdGl0bGU6ICdXZWxjb21lLCBNYXN0ZXIgb2YgQWNjb3VudHMhJyxcbiAgICBib2R5OiAnSXQgaXMgMTM5Ni4gTWVyY2hhbnRzIGZyb20gRmxhbmRlcnMsIEl0YWx5LCBhbmQgRnJhbmNlIG1lZXQgYXQgdGhlIHNpeCBDaGFtcGFnbmUgRmFpcnMgdG8gdHJhZGUgd29vbCBhbmQgc3BpY2VzLiBZb3VyIGpvYiBpcyB0byBjaGVjayB0aGVpciBwYXBlcndvcmssIHNldHRsZSBkZWJ0cyBmYWlybHksIGFuZCBrZWVwIGhlYXZ5IHNpbHZlciBjaGVzdHMgb2ZmIHRoZSBkYW5nZXJvdXMgcm9hZHMuJyxcbiAgICByZWFsV29ybGRUaXA6ICdKdXN0IGxpa2UgbW9kZXJuIGJhbmtzIGFuZCBjbGVhcmluZ2hvdXNlcywgbWVkaWV2YWwgZmFpcnMgbWFkZSBsb25nLWRpc3RhbmNlIHRyYWRlIHNhZmVyIGFuZCBmYXN0ZXIuJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnU3RlcCAxOiBSZWFkIGEgQmlsbCBvZiBFeGNoYW5nZScsXG4gICAgYm9keTogJ0luIHRoZSBcIkJpbGxzIG9mIEV4Y2hhbmdlXCIgdGFiLCBlYWNoIGNhcmQgaXMgYSB3cml0dGVuIHByb21pc2UgdG8gcGF5IGluIGEgZm9yZWlnbiBzaWx2ZXIgY29pbiAobGlrZSBGbGVtaXNoIEdyb290IG9yIFZlbmV0aWFuIEdyb3NzbykuIENoZWNrIHR3byB0aGluZ3M6IGlzIHRoZSBndWlsZCB3YXggc2VhbCBpbnRhY3QsIGFuZCBkb2VzIHRoZSBtZXJjaGFudFxcJ3MgbWF0aCBtYXRjaCB0aGUgRmFpclxcJ3MgZXhjaGFuZ2UgcmF0ZT8nLFxuICAgIHJlYWxXb3JsZFRpcDogJ0EgQmlsbCBvZiBFeGNoYW5nZSB3YXMgdGhlIGFuY2VzdG9yIG9mIG1vZGVybiBjaGVja3MgYW5kIGJhbmsgd2lyZSB0cmFuc2ZlcnMuJyxcbiAgICB0YXJnZXRTZWxlY3RvcjogJyN0YWItYnRuLWJpbGxzJyxcbiAgICB0YWI6ICdiaWxscycsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1N0ZXAgMjogVXNlIHRoZSBTaWx2ZXIgQ29udmVyc2lvbiBEaWFsJyxcbiAgICBib2R5OiAnQ2xpY2sgXCJMb2FkIGluIERpYWxcIiBvbiBhbnkgYmlsbCAob3Igc3BpbiB0aGUgYnJhc3MgZGlhbCB5b3Vyc2VsZikgdG8gY29udmVydCBmb3JlaWduIHNpbHZlciBjb2lucyBpbnRvIHRoZSBGYWlyXFwncyBzdGFuZGFyZCB1bml0OiBMaXZyZSBUb3Vybm9pcyAoTFQpLiBJZiB0aGUgY2xhaW1lZCBMVCBtYXRjaGVzIHRoZSBkaWFsIGFuZCB0aGUgc2VhbCBpcyBpbnRhY3QsIENsZWFyIGl0LiBJZiB0aGUgbWF0aCBpcyB3cm9uZyBvciB0aGUgc2VhbCBpcyBicm9rZW4sIEZsYWcgaXQhJyxcbiAgICByZWFsV29ybGRUaXA6ICdGb3JtdWxhOiBGb3JlaWduIENvaW5zIFx1MDBGNyBFeGNoYW5nZSBSYXRlID0gTGl2cmUgVG91cm5vaXMgKExUKS4nLFxuICAgIHRhcmdldFNlbGVjdG9yOiAnI2N1cnJlbmN5LWRpYWwtcGFuZWwnLFxuICAgIHRhYjogJ2JpbGxzJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnU3RlcCAzOiBFbmZvcmNlIEd1aWxkIENvbnRyYWN0cycsXG4gICAgYm9keTogJ1N3aXRjaCB0byBcIkNvbnRyYWN0cyAmIFNoaXBtZW50c1wiIHRvIGluc3BlY3QgRmxlbWlzaCB3b29sIGJhbGVzIGFuZCBJdGFsaWFuIHNwaWNlIGNoZXN0cy4gQ2hlY2sgdGhlIGFycml2YWwgZGF5IGFnYWluc3QgdGhlIGRlYWRsaW5lLCB2ZXJpZnkgdGhlIGNhcmdvIHF1YWxpdHksIGFuZCBjaGVjayB0aGUgc2VhbC4gQXBwcm92ZSBob25lc3QgZGVsaXZlcmllcywgb3Igc2VuZCBicm9rZW4gcHJvbWlzZXMgdG8gdGhlIE1lcmNoYW50IENvdXJ0IScsXG4gICAgcmVhbFdvcmxkVGlwOiAnRmFpciBjb3VydHMgcHJvdGVjdGVkIGJ1eWVycyBhbmQgc2VsbGVycyBzbyBtZXJjaGFudHMgdHJ1c3RlZCBzdHJhbmdlcnMgZnJvbSBmYXJhd2F5IGNpdGllcy4nLFxuICAgIHRhcmdldFNlbGVjdG9yOiAnI3RhYi1idG4tY29udHJhY3RzJyxcbiAgICB0YWI6ICdjb250cmFjdHMnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdTdGVwIDQ6IE5ldCBCYWxhbmNlcyAmIFNhdmUgQ29pbiBDaGVzdHMnLFxuICAgIGJvZHk6ICdGaW5hbGx5LCBvcGVuIFwiU2V0dGxlbWVudCAmIENsZWFyaW5nXCIuIEluc3RlYWQgb2YgaGF1bGluZyBoZWF2eSBzaWx2ZXIgY2hlc3RzIGFjcm9zcyBFdXJvcGUsIGNsaWNrIE5ldHRpbmcgT2Zmc2V0cyB0byBjYW5jZWwgb3V0IG92ZXJsYXBwaW5nIGRlYnRzIChmb3IgZXhhbXBsZSwgaWYgQnJ1Z2VzIG93ZXMgVmVuaWNlIGFuZCBWZW5pY2Ugb3dlcyBUcm95ZXMpLiBUaGVuIGNsb3NlIHRoZSBGYWlyIHRvIGFkdmFuY2UgdG8gdGhlIG5leHQgY2l0eSEnLFxuICAgIHJlYWxXb3JsZFRpcDogJ0NsaWNrIFwiRmFpciBHdWlkZVwiIGluIHRoZSB0b3AgYmFyIGFueXRpbWUgdG8gbG9vayB1cCB0ZXJtcyBpbiBwbGFpbiBFbmdsaXNoLicsXG4gICAgdGFyZ2V0U2VsZWN0b3I6ICcjdGFiLWJ0bi1zZXR0bGVtZW50JyxcbiAgICB0YWI6ICdzZXR0bGVtZW50JyxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ29uY2VwdEV4cGxhbmF0aW9uIHtcbiAga2V5OiBDb25jZXB0S2V5O1xuICBiYWRnZTogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBzdW1tYXJ5OiBzdHJpbmc7XG4gIGhvd1RvUGxheTogc3RyaW5nO1xuICByZWFsV29ybGRMaW5rOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUX0VYUExBTkFUSU9OUzogUmVjb3JkPENvbmNlcHRLZXksIENvbmNlcHRFeHBsYW5hdGlvbj4gPSB7XG4gIGJpbGxzX29mX2V4Y2hhbmdlOiB7XG4gICAga2V5OiAnYmlsbHNfb2ZfZXhjaGFuZ2UnLFxuICAgIGJhZGdlOiAnTmV3IENvbmNlcHQnLFxuICAgIHRpdGxlOiAnV2hhdCBJcyBhIEJpbGwgb2YgRXhjaGFuZ2U/JyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ0NhcnJ5aW5nIGhlYXZ5IGNoZXN0cyBvZiBzaWx2ZXIgY29pbnMgYWNyb3NzIG1lZGlldmFsIEV1cm9wZSByaXNrZWQgYmFuZGl0cyBhbmQgbXVkZHkgcm9hZHMuIEluc3RlYWQsIG1lcmNoYW50cyB3cm90ZSBhIHNpZ25lZCBcIkJpbGwgb2YgRXhjaGFuZ2VcIlx1MjAxNGEgcHJvbWlzZSB0aGF0IGEgcGFydG5lciBiYW5rZXIgYXQgdGhlIEZhaXIgd291bGQgcGF5IHRoZSBkZWJ0LicsXG4gICAgaG93VG9QbGF5OlxuICAgICAgJ1VzZSB0aGUgQnJhc3MgQ29udmVyc2lvbiBEaWFsIHRvIGNoZWNrIGlmIHRoZSBiaWxsXFwncyBjbGFpbWVkIExpdnJlIFRvdXJub2lzIChMVCkgbWF0Y2hlcyB0aGUgRmFpclxcJ3Mgb2ZmaWNpYWwgcmF0ZSwgYW5kIHZlcmlmeSB0aGUgY3JpbXNvbiB3YXggc2VhbCBpcyBpbnRhY3QuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogQmlsbHMgb2YgRXhjaGFuZ2UgZXZvbHZlZCBpbnRvIG1vZGVybiBiYW5rIGNoZWNrcywgZGViaXQgdHJhbnNmZXJzLCBhbmQgaW50ZXJuYXRpb25hbCB3aXJlIHBheW1lbnRzLicsXG4gIH0sXG4gIGV4Y2hhbmdlX3JhdGVzOiB7XG4gICAga2V5OiAnZXhjaGFuZ2VfcmF0ZXMnLFxuICAgIGJhZGdlOiAnTWFya2V0IFNoaWZ0JyxcbiAgICB0aXRsZTogJ1doeSBEbyBFeGNoYW5nZSBSYXRlcyBTaGlmdD8nLFxuICAgIHN1bW1hcnk6XG4gICAgICAnRXZlcnkgbWVkaWV2YWwgY2l0eSBtaW50ZWQgaXRzIG93biBzaWx2ZXIgY29pbnMgd2l0aCBzbGlnaHRseSBkaWZmZXJlbnQgd2VpZ2h0IGFuZCBwdXJpdHkuIFdoZW4gbG90cyBvZiBtZXJjaGFudHMgYXJyaXZlIG5lZWRpbmcgVmVuZXRpYW4gR3Jvc3NvIG9yIEZsZW1pc2ggR3Jvb3QsIHRoYXQgY29pblxcJ3MgdmFsdWUgcmlzZXMgb3IgZmFsbHMgY29tcGFyZWQgdG8gdGhlIExpdnJlIFRvdXJub2lzLicsXG4gICAgaG93VG9QbGF5OlxuICAgICAgJ0NoZWNrIHRoZSBuZXcgRmFpciBFeGNoYW5nZSBSYXRlIEJvYXJkIGF0IHRoZSB0b3Agb2YgdGhlIERpYWwgZWFjaCByb3VuZFx1MjAxNHJhdGVzIGNoYW5nZSBiZXR3ZWVuIGZhaXJzIScsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdSZWFsLVdvcmxkIExpbms6IFRvZGF5XFwncyBmb3JlaWduIGV4Y2hhbmdlIChGWCkgbWFya2V0cyB3b3JrIHRoZSBzYW1lIHdheSB3aGVuIHRyYXZlbGVycyBzd2FwIGRvbGxhcnMsIGV1cm9zLCBvciB5ZW4uJyxcbiAgfSxcbiAgbWVyY2hhbnRfY291cnQ6IHtcbiAgICBrZXk6ICdtZXJjaGFudF9jb3VydCcsXG4gICAgYmFkZ2U6ICdHdWlsZCBMYXcnLFxuICAgIHRpdGxlOiAnVGhlIE1lcmNoYW50IENvdXJ0IChMZXggTWVyY2F0b3JpYSknLFxuICAgIHN1bW1hcnk6XG4gICAgICAnVGhlIENoYW1wYWduZSBGYWlycyBoYWQgdGhlaXIgb3duIGZhc3QsIGZhaXIganVkZ2VzIGNhbGxlZCBXYXJkZW5zIG9mIHRoZSBGYWlyLiBJZiBhIGd1aWxkIGRlbGl2ZXJlZCBsYXRlLCBzd2FwcGVkIGluIGRhbWFnZWQgd29vbCwgb3IgZm9yZ2VkIGEgd2F4IHNlYWwsIHRoZSBNZXJjaGFudCBDb3VydCBvcmRlcmVkIGEgZmFpciByZWZ1bmQgb3IgZmluZS4nLFxuICAgIGhvd1RvUGxheTpcbiAgICAgICdJbiB0aGUgQ29udHJhY3RzIHRhYiwgY29tcGFyZSBBcnJpdmVkIERheSB2cy4gRGVhZGxpbmUsIERlbGl2ZXJlZCBRdWFsaXR5IHZzLiBSZXF1aXJlZCBRdWFsaXR5LCBhbmQgU2VhbCBzdGF0dXMuIENsaWNrIFwiRW5mb3JjZSBpbiBDb3VydFwiIHdoZW5ldmVyIGEgY29udHJhY3QgaXMgYnJlYWNoZWQuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogTW9kZXJuIGNvbnRyYWN0IGxhdywgd2FycmFudGllcywgYW5kIGNvbW1lcmNpYWwgYXJiaXRyYXRpb24gZ3JldyBkaXJlY3RseSBvdXQgb2YgbWVkaWV2YWwgTWVyY2hhbnQgQ291cnRzLicsXG4gIH0sXG4gIG5ldHRpbmdfYmFsYW5jZXM6IHtcbiAgICBrZXk6ICduZXR0aW5nX2JhbGFuY2VzJyxcbiAgICBiYWRnZTogJ0NsZWFyaW5naG91c2UgTWFnaWMnLFxuICAgIHRpdGxlOiAnTmV0dGluZyBCYWxhbmNlcyBXaXRob3V0IEhhdWxpbmcgQ29pbnMnLFxuICAgIHN1bW1hcnk6XG4gICAgICAnU3VwcG9zZSBCcnVnZXMgb3dlcyBWZW5pY2UgNjAgTFQsIGFuZCBWZW5pY2Ugb3dlcyBUcm95ZXMgNjAgTFQuIEluc3RlYWQgb2Ygc2hpcHBpbmcgdHdvIGhlYXZ5IHNpbHZlciB3YWdvbnMsIHRoZSBGYWlyIE1hc3RlciBjYW5jZWxzIHRoZSBtaWRkbGUgbGVnIHNvIEJydWdlcyBzaW1wbHkgcGF5cyBUcm95ZXMgNjAgTFRcdTIwMTRjdXR0aW5nIGNvaW4gdHJhbnNwb3J0IGluIGhhbGYhJyxcbiAgICBob3dUb1BsYXk6XG4gICAgICAnSW4gdGhlIFNldHRsZW1lbnQgdGFiLCBjbGljayBlYWNoIGhpZ2hsaWdodGVkIE5ldHRpbmcgT2Zmc2V0IGJ1dHRvbiB0byBjYW5jZWwgb3Bwb3NpbmcgZGVidHMgYW5kIHJhY2sgdXAgQ29pbiBDaGVzdHMgU2F2ZWQgYmVmb3JlIGNsb3NpbmcgdGhlIEZhaXIuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogTW9kZXJuIGNlbnRyYWwgYmFua3MgYW5kIGNyZWRpdCBjYXJkIG5ldHdvcmtzIHVzZSBcIm5ldCBzZXR0bGVtZW50XCIgZXZlcnkgbmlnaHQgdG8gY2xlYXIgYmlsbGlvbnMgb2YgdHJhbnNhY3Rpb25zIHdpdGggbWluaW1hbCBjYXNoIG1vdmVtZW50LicsXG4gIH0sXG4gIGd1aWxkX2NyZWRpdDoge1xuICAgIGtleTogJ2d1aWxkX2NyZWRpdCcsXG4gICAgYmFkZ2U6ICdBZHZhbmNlZCBGaW5hbmNlJyxcbiAgICB0aXRsZTogJ0d1aWxkIENyZWRpdCAmIEZhaXItdG8tRmFpciBSb2xsb3ZlcnMnLFxuICAgIHN1bW1hcnk6XG4gICAgICAnQmVjYXVzZSB0aGUgQ2hhbXBhZ25lIEZhaXJzIHJvdGF0ZWQgc2l4IHRpbWVzIGEgeWVhciwgdHJ1c3RlZCBndWlsZHMgZGlkblxcJ3QgZXZlbiBoYXZlIHRvIHNldHRsZSBldmVyeSBsYXN0IGNvaW4gYXQgb25lIGZhaXJcdTIwMTR0aGV5IGNvdWxkIHJvbGwgYSB2ZXJpZmllZCBiYWxhbmNlIGZvcndhcmQgb24gY3JlZGl0IHRvIHRoZSBuZXh0IGZhaXIhJyxcbiAgICBob3dUb1BsYXk6XG4gICAgICAnS2VlcCB5b3VyIEd1aWxkIFRydXN0IGhpZ2ggKDc1JSspIHRvIHVubG9jayBleHRyYSBUcmVhc3VyeSBib251c2VzIGZyb20gdHJ1c3RlZCBndWlsZCBjcmVkaXQgc2V0dGxlbWVudHMgZHVyaW5nIHRoZSBmaW5hbCBmYWlycy4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnUmVhbC1Xb3JsZCBMaW5rOiBSZWxpYWJsZSByZXBheW1lbnQgYnVpbGRzIGEgc3Ryb25nIGNyZWRpdCByZXB1dGF0aW9uLCBqdXN0IGxpa2UgYnVzaW5lc3MgY3JlZGl0IGxpbmVzIGFuZCBjcmVkaXQgc2NvcmVzIHRvZGF5LicsXG4gIH0sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIEdsb3NzYXJ5RW50cnkge1xuICB0ZXJtOiBzdHJpbmc7XG4gIGNhdGVnb3J5OiAnQ3VycmVuY3knIHwgJ0NsZWFyaW5naG91c2UnIHwgJ0xhdyAmIEd1aWxkcycgfCAnSGlzdG9yeSc7XG4gIHBsYWluRGVmaW5pdGlvbjogc3RyaW5nO1xuICBleGFtcGxlOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9FTlRSSUVTOiBHbG9zc2FyeUVudHJ5W10gPSBbXG4gIHtcbiAgICB0ZXJtOiAnQ2hhbXBhZ25lIEZhaXIgQ3ljbGUnLFxuICAgIGNhdGVnb3J5OiAnSGlzdG9yeScsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ1NpeCByb3RhdGluZyBpbnRlcm5hdGlvbmFsIHRyYWRlIGZhaXJzIGhlbGQgZXZlcnkgeWVhciBhY3Jvc3MgZm91ciB0b3ducyBpbiBDaGFtcGFnbmUsIEZyYW5jZSAoTGFnbnksIEJhci1zdXItQXViZSwgUHJvdmlucywgYW5kIFRyb3llcyksIGNvbm5lY3Rpbmcgbm9ydGhlcm4gd29vbCB3ZWF2ZXJzIHdpdGggc291dGhlcm4gc3BpY2UgdHJhZGVycy4nLFxuICAgIGV4YW1wbGU6ICdBIG1lcmNoYW50IGNvdWxkIHNlbGwgY2xvdGggYXQgTGFnbnkgaW4gSmFudWFyeSBhbmQgY29sbGVjdCBwYXltZW50IGF0IFRyb3llcyBpbiBKdWx5LicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnQmlsbCBvZiBFeGNoYW5nZScsXG4gICAgY2F0ZWdvcnk6ICdDbGVhcmluZ2hvdXNlJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSB3cml0dGVuLCBzZWFsZWQgcGF5bWVudCBvcmRlciBpbnN0cnVjdGluZyBhIG1lcmNoYW50IG9yIGJhbmtlciBpbiBhbm90aGVyIGNpdHkgdG8gcGF5IGEgc2V0IGFtb3VudCBvZiBtb25leSwgc28gdHJhZGVycyBkaWRuXFwndCBoYXZlIHRvIGNhcnJ5IGhlYXZ5IGNvaW4gY2hlc3RzIG9uIHRoZSByb2FkLicsXG4gICAgZXhhbXBsZTogJ0JydWdlcyBXb29sIEd1aWxkIHdyaXRlcyBhIDEyMCBHcm9vdCBiaWxsIHBheWFibGUgYXQgVHJveWVzIGFzIDYwIExpdnJlIFRvdXJub2lzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnQ2xlYXJpbmdob3VzZScsXG4gICAgY2F0ZWdvcnk6ICdDbGVhcmluZ2hvdXNlJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBjZW50cmFsIGFjY291bnRpbmcgZGVzayB3aGVyZSBhbGwgYnV5ZXJzIGFuZCBzZWxsZXJzIGJyaW5nIHRoZWlyIGJpbGxzIGF0IHRoZSBlbmQgb2YgYSBmYWlyIHRvIGNvbXBhcmUgd2hvIG93ZXMgd2hvbSBhbmQgc2V0dGxlIG9ubHkgdGhlIGxlZnRvdmVyIGRpZmZlcmVuY2VzLicsXG4gICAgZXhhbXBsZTogJ1RoZSBDaGFtcGFnbmUgRmFpciBNYXN0ZXJcXCdzIGRlc2sgY2xlYXJlZCBodW5kcmVkcyBvZiBhY2NvdW50cyBpbiB0aGUgZmluYWwgZGF5cyBvZiBlYWNoIGZhaXIuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdOZXR0aW5nIChOZXQgQmFsYW5jZSknLFxuICAgIGNhdGVnb3J5OiAnQ2xlYXJpbmdob3VzZScsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0NhbmNlbGluZyBvdXQgb3ZlcmxhcHBpbmcgZGVidHMgc28gb25seSB0aGUgcmVtYWluaW5nIGRpZmZlcmVuY2UgKFwibmV0IGJhbGFuY2VcIikgaGFzIHRvIGJlIHBhaWQgaW4gcGh5c2ljYWwgc2lsdmVyLicsXG4gICAgZXhhbXBsZTogJ0lmIFZlbmljZSBvd2VzIEdoZW50IDUwIExUIGFuZCBHaGVudCBvd2VzIFZlbmljZSA1MCBMVCwgbmV0dGluZyByZWR1Y2VzIGJvdGggZGVidHMgdG8gMCBMVCEnLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1NpbHZlciBTdGFuZGFyZCcsXG4gICAgY2F0ZWdvcnk6ICdDdXJyZW5jeScsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0EgbW9uZXkgc3lzdGVtIHdoZXJlIGNvaW4gdmFsdWVzIGFyZSBiYXNlZCBvbiB0aGUgd2VpZ2h0IGFuZCBwdXJpdHkgb2YgcmVhbCBzaWx2ZXIgaW5zaWRlIGVhY2ggY29pbi4nLFxuICAgIGV4YW1wbGU6ICdCZWNhdXNlIHNpbHZlciBjb2lucyB2YXJpZWQgYnkgY2l0eSwgRmFpciBNYXN0ZXJzIHB1Ymxpc2hlZCBvZmZpY2lhbCBjb252ZXJzaW9uIHJhdGVzIGF0IGV2ZXJ5IGZhaXIuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdMaXZyZSBUb3Vybm9pcyAoTFQpJyxcbiAgICBjYXRlZ29yeTogJ0N1cnJlbmN5JyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnVGhlIHN0YW5kYXJkIHVuaXQgb2YgYWNjb3VudCB1c2VkIGluIG91ciBDaGFtcGFnbmUgRmFpciBMZWRnZXIgdG8gY29tcGFyZSBwcmljZXMgZnJvbSBkaWZmZXJlbnQgcmVnaW9ucyBvbiBvbmUgc2NhbGUuJyxcbiAgICBleGFtcGxlOiAnQWxsIEZsZW1pc2ggR3Jvb3QsIFZlbmV0aWFuIEdyb3NzbywgYW5kIFByb3ZpbnMgRGVuaWVyIGJpbGxzIGFyZSBjb252ZXJ0ZWQgaW50byBMVCBmb3IgY2xlYXJpbmcuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdGbGVtaXNoIEdyb290IChHUiknLFxuICAgIGNhdGVnb3J5OiAnQ3VycmVuY3knLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdBIHN0dXJkeSBzaWx2ZXIgY29pbiBtaW50ZWQgaW4gRmxhbmRlcnMgKG1vZGVybiBCZWxnaXVtKSwgd2lkZWx5IHVzZWQgYnkgZmFtb3VzIHdvb2wtd2VhdmluZyBndWlsZHMgaW4gQnJ1Z2VzIGFuZCBHaGVudC4nLFxuICAgIGV4YW1wbGU6ICdBdCAyIEdyb290IHBlciAxIExULCBhIDEwMCBHcm9vdCBiaWxsIGVxdWFscyA1MCBMVC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1ZlbmV0aWFuIEdyb3NzbyAoVkcpJyxcbiAgICBjYXRlZ29yeTogJ0N1cnJlbmN5JyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBoaWdoLXB1cml0eSBzaWx2ZXIgY29pbiBtaW50ZWQgYnkgdGhlIFJlcHVibGljIG9mIFZlbmljZSBmb3IgTWVkaXRlcnJhbmVhbiBzcGljZSBhbmQgc2lsayB0cmFkZS4nLFxuICAgIGV4YW1wbGU6ICdBdCA0IEdyb3NzbyBwZXIgMSBMVCwgYSAyNDAgR3Jvc3NvIGJpbGwgZXF1YWxzIDYwIExULicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnUHJvdmlucyBEZW5pZXIgKFBEKScsXG4gICAgY2F0ZWdvcnk6ICdDdXJyZW5jeScsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0Egc21hbGxlciBsb2NhbCBzaWx2ZXIgcGVubnkgbWludGVkIGluIENoYW1wYWduZSwgcG9wdWxhciBmb3IgZXZlcnlkYXkgZmFpciBleHBlbnNlcyBhbmQgcmVnaW9uYWwgdHJhZGUuJyxcbiAgICBleGFtcGxlOiAnQXQgMjAgRGVuaWVyIHBlciAxIExULCA2MDAgRGVuaWVyIGVxdWFscyAzMCBMVC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ01lcmNoYW50IENvdXJ0JyxcbiAgICBjYXRlZ29yeTogJ0xhdyAmIEd1aWxkcycsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0EgZmFzdCwgc3BlY2lhbGl6ZWQgZmFpciBjb3VydCBydW4gYnkgRmFpciBXYXJkZW5zIHRvIHNldHRsZSB0cmFkZSBkaXNwdXRlcywgcHVuaXNoIGJyb2tlbiBzZWFscyBvciBsYXRlIGRlbGl2ZXJpZXMsIGFuZCBrZWVwIHRyYWRlIGhvbmVzdC4nLFxuICAgIGV4YW1wbGU6ICdJZiBzYWZmcm9uIGFycml2ZXMgd2F0ZXItZGFtYWdlZCwgdGhlIE1lcmNoYW50IENvdXJ0IG9yZGVycyBhIHBhcnRpYWwgcmVmdW5kIHRvIHRoZSBidXllci4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IEZBSVJTIH0gZnJvbSAnLi4vZGF0YS9mYWlycyc7XG5pbXBvcnQgeyBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uJztcbmltcG9ydCB0eXBlIHtcbiAgQmlsbE9mRXhjaGFuZ2UsXG4gIENvbmNlcHRLZXksXG4gIEN1cnJlbmN5Q29kZSxcbiAgRmFpckRlZmluaXRpb24sXG4gIEZhaXJTdW1tYXJ5LFxuICBHYW1lU3RhdGUsXG4gIEd1aWxkQ29udHJhY3QsXG4gIFNhdmVkUHJvZ3Jlc3MsXG4gIFRhYklkLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IFNBVkVfS0VZID0gJ2ZhaXJfbWFzdGVyc19sZWRnZXJfcHJvZ3Jlc3NfdjEnO1xuXG5jb25zdCBERUZBVUxUX1NBVkVEOiBTYXZlZFByb2dyZXNzID0ge1xuICBzY2hlbWFWZXJzaW9uOiAxLFxuICBiZXN0U2NvcmU6IDAsXG4gIGJlc3RDaGVzdHNTYXZlZDogMCxcbiAgZmFpcnNDb21wbGV0ZWRFdmVyOiAwLFxuICB0dXRvcmlhbENvbXBsZXRlZDogZmFsc2UsXG4gIHNlZW5Db25jZXB0czogW10sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIEZlZWRiYWNrVG9hc3Qge1xuICB0b25lOiAnZ29vZCcgfCAnd2FybicgfCAnaW5mbyc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGRldGFpbDogc3RyaW5nO1xufVxuXG5leHBvcnQgY2xhc3MgRmFpclNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwdWJsaWMgc3RhdGU6IEdhbWVTdGF0ZTtcbiAgcHJpdmF0ZSBzYXZlZFByb2dyZXNzOiBTYXZlZFByb2dyZXNzID0gc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRUQpO1xuICBwcml2YXRlIGZhaXJTdGFydFRyZWFzdXJ5ID0gMjAwO1xuICBwcml2YXRlIGZhaXJTdGFydFRydXN0ID0gODA7XG4gIHByaXZhdGUgZmFpclN0YXJ0Q2hlc3RzID0gMDtcbiAgcHJpdmF0ZSB1bnN1YnNjcmliZUF1dG9TYXZlOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUZyZXNoU3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRnJlc2hTdGF0ZSgpOiBHYW1lU3RhdGUge1xuICAgIGNvbnN0IGZpcnN0RmFpciA9IEZBSVJTWzBdO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICBhY3RpdmVUYWI6ICdiaWxscycsXG4gICAgICBmYWlySW5kZXg6IDAsXG4gICAgICB0cmVhc3VyeUxUOiAyMDAsXG4gICAgICB0cnVzdDogODAsXG4gICAgICBjb2luQ2hlc3RzU2F2ZWQ6IDAsXG4gICAgICBzY29yZTogMCxcbiAgICAgIHRvdGFsQ29ycmVjdDogMCxcbiAgICAgIHRvdGFsRGVjaXNpb25zOiAwLFxuICAgICAgc2VsZWN0ZWRCaWxsSWQ6IGZpcnN0RmFpci5iaWxsc1swXT8uaWQgPz8gbnVsbCxcbiAgICAgIGRpYWxDdXJyZW5jeTogZmlyc3RGYWlyLmJpbGxzWzBdPy5mb3JlaWduQ3VycmVuY3kgPz8gJ0dSJyxcbiAgICAgIGRpYWxBbW91bnQ6IGZpcnN0RmFpci5iaWxsc1swXT8uZm9yZWlnbkFtb3VudCA/PyAxMjAsXG4gICAgICBiaWxsczogW10sXG4gICAgICBjb250cmFjdHM6IFtdLFxuICAgICAgZGVidHM6IFtdLFxuICAgICAgbmV0dGluZ09wcG9ydHVuaXRpZXM6IFtdLFxuICAgICAgc2V0dGxlbWVudEZpbmFsaXplZDogZmFsc2UsXG4gICAgICB0dXRvcmlhbEFjdGl2ZTogZmFsc2UsXG4gICAgICB0dXRvcmlhbFN0ZXA6IDAsXG4gICAgICBzZWVuQ29uY2VwdHM6IFtdLFxuICAgICAgYWN0aXZlQ29uY2VwdDogbnVsbCxcbiAgICAgIGdsb3NzYXJ5T3BlbjogZmFsc2UsXG4gICAgICBsYXN0U3VtbWFyeTogbnVsbCxcbiAgICAgIGJlc3RTY29yZTogdGhpcy5zYXZlZFByb2dyZXNzLmJlc3RTY29yZSxcbiAgICAgIHBhdXNlZDogZmFsc2UsXG4gICAgICBlbGFwc2VkU2Vjb25kczogMCxcbiAgICB9O1xuICB9XG5cbiAgYXN5bmMgaHlkcmF0ZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgbG9hZGVkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVkUHJvZ3Jlc3M+KFNBVkVfS0VZLCBERUZBVUxUX1NBVkVEKTtcbiAgICAgIGlmIChsb2FkZWQgJiYgdHlwZW9mIGxvYWRlZCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgdGhpcy5zYXZlZFByb2dyZXNzID0ge1xuICAgICAgICAgIC4uLnN0cnVjdHVyZWRDbG9uZShERUZBVUxUX1NBVkVEKSxcbiAgICAgICAgICAuLi5sb2FkZWQsXG4gICAgICAgICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkLmJlc3RTY29yZSkgPyBsb2FkZWQuYmVzdFNjb3JlIDogMCxcbiAgICAgICAgICBiZXN0Q2hlc3RzU2F2ZWQ6IE51bWJlci5pc0Zpbml0ZShsb2FkZWQuYmVzdENoZXN0c1NhdmVkKSA/IGxvYWRlZC5iZXN0Q2hlc3RzU2F2ZWQgOiAwLFxuICAgICAgICAgIGZhaXJzQ29tcGxldGVkRXZlcjogTnVtYmVyLmlzRmluaXRlKGxvYWRlZC5mYWlyc0NvbXBsZXRlZEV2ZXIpID8gbG9hZGVkLmZhaXJzQ29tcGxldGVkRXZlciA6IDAsXG4gICAgICAgICAgc2VlbkNvbmNlcHRzOiBBcnJheS5pc0FycmF5KGxvYWRlZC5zZWVuQ29uY2VwdHMpID8gbG9hZGVkLnNlZW5Db25jZXB0cyA6IFtdLFxuICAgICAgICB9O1xuICAgICAgICB0aGlzLnN0YXRlLmJlc3RTY29yZSA9IHRoaXMuc2F2ZWRQcm9ncmVzcy5iZXN0U2NvcmU7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsYmFjayBzYWZlbHlcbiAgICB9XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmUgPSByZWdpc3RlckF1dG9TYXZlKFxuICAgICAgKCkgPT4gdGhpcy5idWlsZFByb2dyZXNzUGF5bG9hZCgpLFxuICAgICAgeyBpbnRlcnZhbE1zOiAxNTAwMCwga2V5OiBTQVZFX0tFWSB9LFxuICAgICk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRQcm9ncmVzc1BheWxvYWQoKTogU2F2ZWRQcm9ncmVzcyB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgICBiZXN0U2NvcmU6IE1hdGgubWF4KHRoaXMuc2F2ZWRQcm9ncmVzcy5iZXN0U2NvcmUsIHRoaXMuc3RhdGUuc2NvcmUpLFxuICAgICAgYmVzdENoZXN0c1NhdmVkOiBNYXRoLm1heCh0aGlzLnNhdmVkUHJvZ3Jlc3MuYmVzdENoZXN0c1NhdmVkLCB0aGlzLnN0YXRlLmNvaW5DaGVzdHNTYXZlZCksXG4gICAgICBmYWlyc0NvbXBsZXRlZEV2ZXI6IHRoaXMuc2F2ZWRQcm9ncmVzcy5mYWlyc0NvbXBsZXRlZEV2ZXIsXG4gICAgICB0dXRvcmlhbENvbXBsZXRlZDogdGhpcy5zYXZlZFByb2dyZXNzLnR1dG9yaWFsQ29tcGxldGVkLFxuICAgICAgc2VlbkNvbmNlcHRzOiBBcnJheS5mcm9tKG5ldyBTZXQoWy4uLnRoaXMuc2F2ZWRQcm9ncmVzcy5zZWVuQ29uY2VwdHMsIC4uLnRoaXMuc3RhdGUuc2VlbkNvbmNlcHRzXSkpLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHBlcnNpc3QoKTogdm9pZCB7XG4gICAgdGhpcy5zYXZlZFByb2dyZXNzID0gdGhpcy5idWlsZFByb2dyZXNzUGF5bG9hZCgpO1xuICAgIHRoaXMuc3RhdGUuYmVzdFNjb3JlID0gdGhpcy5zYXZlZFByb2dyZXNzLmJlc3RTY29yZTtcbiAgICB2b2lkIHNhdmVTdGF0ZShTQVZFX0tFWSwgdGhpcy5zYXZlZFByb2dyZXNzKTtcbiAgfVxuXG4gIGdldEN1cnJlbnRGYWlyKCk6IEZhaXJEZWZpbml0aW9uIHtcbiAgICByZXR1cm4gRkFJUlNbTWF0aC5tYXgoMCwgTWF0aC5taW4oRkFJUlMubGVuZ3RoIC0gMSwgdGhpcy5zdGF0ZS5mYWlySW5kZXgpKV07XG4gIH1cblxuICBjb252ZXJ0VG9MaXZyZXMoY3VycmVuY3k6IEV4Y2x1ZGU8Q3VycmVuY3lDb2RlLCAnTFQnPiwgYW1vdW50OiBudW1iZXIpOiBudW1iZXIge1xuICAgIGNvbnN0IHJhdGUgPSB0aGlzLmdldEN1cnJlbnRGYWlyKCkucmF0ZXNbY3VycmVuY3ldO1xuICAgIGNvbnN0IHJhdyA9IGFtb3VudCAvIHJhdGU7XG4gICAgcmV0dXJuIE1hdGgucm91bmQocmF3ICogMTApIC8gMTA7XG4gIH1cblxuICBzdGFydE5ld0dhbWUod2l0aFR1dG9yaWFsPzogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUZyZXNoU3RhdGUoKTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnN0YXRlLmJlc3RTY29yZSA9IHRoaXMuc2F2ZWRQcm9ncmVzcy5iZXN0U2NvcmU7XG4gICAgLy8gQWx3YXlzIHNob3cgdHV0b3JpYWwgb24gZmlyc3QtZXZlciBsYXVuY2gsIG9yIGlmIHJlcXVlc3RlZFxuICAgIGNvbnN0IHNob3dUdXRvcmlhbCA9IHdpdGhUdXRvcmlhbCA/PyAhdGhpcy5zYXZlZFByb2dyZXNzLnR1dG9yaWFsQ29tcGxldGVkO1xuICAgIHRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUgPSBzaG93VHV0b3JpYWw7XG4gICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPSAwO1xuICAgIHRoaXMubG9hZEZhaXIoMCwgIXNob3dUdXRvcmlhbCk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIGxvYWRGYWlyKGluZGV4OiBudW1iZXIsIHRyaWdnZXJDb25jZXB0ID0gdHJ1ZSk6IHZvaWQge1xuICAgIGNvbnN0IGZhaXIgPSBGQUlSU1tpbmRleF07XG4gICAgaWYgKCFmYWlyKSByZXR1cm47XG5cbiAgICB0aGlzLnN0YXRlLmZhaXJJbmRleCA9IGluZGV4O1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlVGFiID0gJ2JpbGxzJztcbiAgICB0aGlzLnN0YXRlLmJpbGxzID0gZmFpci5iaWxscy5tYXAoKGIpID0+ICh7IC4uLmIsIHN0YXR1czogJ3BlbmRpbmcnIH0pKTtcbiAgICB0aGlzLnN0YXRlLmNvbnRyYWN0cyA9IGZhaXIuY29udHJhY3RzLm1hcCgoYykgPT4gKHsgLi4uYywgc3RhdHVzOiAncGVuZGluZycgfSkpO1xuICAgIHRoaXMuc3RhdGUuZGVidHMgPSBmYWlyLmRlYnRzLm1hcCgoZCkgPT4gKHsgLi4uZCwgb3JpZ2luYWxBbW91bnRMVDogZC5hbW91bnRMVCB9KSk7XG4gICAgdGhpcy5zdGF0ZS5uZXR0aW5nT3Bwb3J0dW5pdGllcyA9IGZhaXIubmV0dGluZ09wcG9ydHVuaXRpZXMubWFwKChuKSA9PiAoeyAuLi5uLCBhcHBsaWVkOiBmYWxzZSB9KSk7XG4gICAgdGhpcy5zdGF0ZS5zZXR0bGVtZW50RmluYWxpemVkID0gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZS5sYXN0U3VtbWFyeSA9IG51bGw7XG5cbiAgICBjb25zdCBmaXJzdEJpbGwgPSB0aGlzLnN0YXRlLmJpbGxzWzBdO1xuICAgIGlmIChmaXJzdEJpbGwpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRCaWxsSWQgPSBmaXJzdEJpbGwuaWQ7XG4gICAgICB0aGlzLnN0YXRlLmRpYWxDdXJyZW5jeSA9IGZpcnN0QmlsbC5mb3JlaWduQ3VycmVuY3k7XG4gICAgICB0aGlzLnN0YXRlLmRpYWxBbW91bnQgPSBmaXJzdEJpbGwuZm9yZWlnbkFtb3VudDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5zZWxlY3RlZEJpbGxJZCA9IG51bGw7XG4gICAgfVxuXG4gICAgdGhpcy5mYWlyU3RhcnRUcmVhc3VyeSA9IHRoaXMuc3RhdGUudHJlYXN1cnlMVDtcbiAgICB0aGlzLmZhaXJTdGFydFRydXN0ID0gdGhpcy5zdGF0ZS50cnVzdDtcbiAgICB0aGlzLmZhaXJTdGFydENoZXN0cyA9IHRoaXMuc3RhdGUuY29pbkNoZXN0c1NhdmVkO1xuXG4gICAgaWYgKHRyaWdnZXJDb25jZXB0ICYmIGZhaXIuY29uY2VwdFRyaWdnZXIpIHtcbiAgICAgIHRoaXMubWF5YmVUcmlnZ2VyQ29uY2VwdChmYWlyLmNvbmNlcHRUcmlnZ2VyKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICB9XG5cbiAgbWF5YmVUcmlnZ2VyQ29uY2VwdChjb25jZXB0OiBDb25jZXB0S2V5KTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zZWVuQ29uY2VwdHMuaW5jbHVkZXMoY29uY2VwdCkpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnNlZW5Db25jZXB0cy5wdXNoKGNvbmNlcHQpO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlQ29uY2VwdCA9IGNvbmNlcHQ7XG4gICAgdGhpcy5wZXJzaXN0KCk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIGRpc21pc3NDb25jZXB0KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHNldFRhYih0YWI6IFRhYklkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlVGFiID09PSB0YWIpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZVRhYiA9IHRhYjtcbiAgICBpZiAodGFiID09PSAnY29udHJhY3RzJykge1xuICAgICAgdGhpcy5tYXliZVRyaWdnZXJDb25jZXB0KCdtZXJjaGFudF9jb3VydCcpO1xuICAgIH0gZWxzZSBpZiAodGFiID09PSAnc2V0dGxlbWVudCcpIHtcbiAgICAgIHRoaXMubWF5YmVUcmlnZ2VyQ29uY2VwdCgnbmV0dGluZ19iYWxhbmNlcycpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXJjaG1lbnQnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICB9XG5cbiAgc2VsZWN0QmlsbChiaWxsSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGJpbGwgPSB0aGlzLnN0YXRlLmJpbGxzLmZpbmQoKGIpID0+IGIuaWQgPT09IGJpbGxJZCk7XG4gICAgaWYgKCFiaWxsKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZEJpbGxJZCA9IGJpbGwuaWQ7XG4gICAgdGhpcy5zdGF0ZS5kaWFsQ3VycmVuY3kgPSBiaWxsLmZvcmVpZ25DdXJyZW5jeTtcbiAgICB0aGlzLnN0YXRlLmRpYWxBbW91bnQgPSBiaWxsLmZvcmVpZ25BbW91bnQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZGlhbCcpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBzZXREaWFsQ3VycmVuY3koY3VycmVuY3k6IEV4Y2x1ZGU8Q3VycmVuY3lDb2RlLCAnTFQnPik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuZGlhbEN1cnJlbmN5ID0gY3VycmVuY3k7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZGlhbCcpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBzZXREaWFsQW1vdW50KGFtb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEyMDAsIE1hdGgucm91bmQoYW1vdW50KSkpO1xuICAgIGlmIChjbGFtcGVkID09PSB0aGlzLnN0YXRlLmRpYWxBbW91bnQpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLmRpYWxBbW91bnQgPSBjbGFtcGVkO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2RpYWwnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICB9XG5cbiAgZGVjaWRlQmlsbChiaWxsSWQ6IHN0cmluZywgYWN0aW9uOiAnY2xlYXInIHwgJ2ZsYWcnKTogdm9pZCB7XG4gICAgY29uc3QgYmlsbCA9IHRoaXMuc3RhdGUuYmlsbHMuZmluZCgoYikgPT4gYi5pZCA9PT0gYmlsbElkKTtcbiAgICBpZiAoIWJpbGwgfHwgYmlsbC5zdGF0dXMgIT09ICdwZW5kaW5nJykgcmV0dXJuO1xuXG4gICAgY29uc3QgY29ycmVjdCA9IGFjdGlvbiA9PT0gJ2ZsYWcnID8gYmlsbC5zaG91bGRGbGFnIDogIWJpbGwuc2hvdWxkRmxhZztcbiAgICBiaWxsLnN0YXR1cyA9IGFjdGlvbiA9PT0gJ2NsZWFyJyA/ICdjbGVhcmVkJyA6ICdmbGFnZ2VkJztcbiAgICBiaWxsLm91dGNvbWVDb3JyZWN0ID0gY29ycmVjdDtcbiAgICB0aGlzLnN0YXRlLnRvdGFsRGVjaXNpb25zICs9IDE7XG5cbiAgICBpZiAoY29ycmVjdCkge1xuICAgICAgdGhpcy5zdGF0ZS50b3RhbENvcnJlY3QgKz0gMTtcbiAgICAgIGNvbnN0IHJld2FyZCA9IGFjdGlvbiA9PT0gJ2NsZWFyJyA/IDIwIDogMjU7XG4gICAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5TFQgKz0gcmV3YXJkO1xuICAgICAgdGhpcy5zdGF0ZS50cnVzdCA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS50cnVzdCArIDQpO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxMjA7XG4gICAgICBiaWxsLmZlZWRiYWNrVGV4dCA9XG4gICAgICAgIGFjdGlvbiA9PT0gJ2NsZWFyJ1xuICAgICAgICAgID8gYENsZWFyZWQgYWNjdXJhdGVseSAoKyR7cmV3YXJkfSBMVCBmZWUpLiAke2JpbGwuaXNzdWVTdW1tYXJ5fWBcbiAgICAgICAgICA6IGBDYXVnaHQgZXJyb3IgJiBmbGFnZ2VkICgrJHtyZXdhcmR9IExUIGF1ZGl0IHJld2FyZCkuICR7YmlsbC5pc3N1ZVN1bW1hcnl9YDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgYWN0aW9uID09PSAnY2xlYXInID8gJ3NlYWwnIDogJ3F1aWxsJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICB0b25lOiAnZ29vZCcsXG4gICAgICAgIHRpdGxlOiBhY3Rpb24gPT09ICdjbGVhcicgPyAnQmlsbCBDbGVhcmVkIScgOiAnRGlzY3JlcGFuY3kgRmxhZ2dlZCEnLFxuICAgICAgICBkZXRhaWw6IGJpbGwuZmVlZGJhY2tUZXh0LFxuICAgICAgfSBzYXRpc2ZpZXMgRmVlZGJhY2tUb2FzdCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGUudHJlYXN1cnlMVCA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUudHJlYXN1cnlMVCAtIDE1KTtcbiAgICAgIHRoaXMuc3RhdGUudHJ1c3QgPSBNYXRoLm1heCgxNSwgdGhpcy5zdGF0ZS50cnVzdCAtIDkpO1xuICAgICAgYmlsbC5mZWVkYmFja1RleHQgPVxuICAgICAgICBhY3Rpb24gPT09ICdjbGVhcidcbiAgICAgICAgICA/IGBBdWRpdCBzbGlwICgtMTUgTFQpOiAke2JpbGwuaXNzdWVTdW1tYXJ5fWBcbiAgICAgICAgICA6IGBGYWxzZSBhbGFybSAoLTE1IExUKTogJHtiaWxsLmlzc3VlU3VtbWFyeX1gO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlzcHV0ZScpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgdG9uZTogJ3dhcm4nLFxuICAgICAgICB0aXRsZTogJ0xlZGdlciBEaXNjcmVwYW5jeScsXG4gICAgICAgIGRldGFpbDogYmlsbC5mZWVkYmFja1RleHQsXG4gICAgICB9IHNhdGlzZmllcyBGZWVkYmFja1RvYXN0KTtcbiAgICB9XG5cbiAgICAvLyBBdXRvLXNlbGVjdCBuZXh0IHBlbmRpbmcgYmlsbCBpZiBhdmFpbGFibGVcbiAgICBjb25zdCBuZXh0UGVuZGluZyA9IHRoaXMuc3RhdGUuYmlsbHMuZmluZCgoYikgPT4gYi5zdGF0dXMgPT09ICdwZW5kaW5nJyk7XG4gICAgaWYgKG5leHRQZW5kaW5nKSB7XG4gICAgICB0aGlzLnN0YXRlLnNlbGVjdGVkQmlsbElkID0gbmV4dFBlbmRpbmcuaWQ7XG4gICAgICB0aGlzLnN0YXRlLmRpYWxDdXJyZW5jeSA9IG5leHRQZW5kaW5nLmZvcmVpZ25DdXJyZW5jeTtcbiAgICAgIHRoaXMuc3RhdGUuZGlhbEFtb3VudCA9IG5leHRQZW5kaW5nLmZvcmVpZ25BbW91bnQ7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIGRlY2lkZUNvbnRyYWN0KGNvbnRyYWN0SWQ6IHN0cmluZywgYWN0aW9uOiAnYXBwcm92ZScgfCAnZW5mb3JjZScpOiB2b2lkIHtcbiAgICBjb25zdCBjb250cmFjdCA9IHRoaXMuc3RhdGUuY29udHJhY3RzLmZpbmQoKGMpID0+IGMuaWQgPT09IGNvbnRyYWN0SWQpO1xuICAgIGlmICghY29udHJhY3QgfHwgY29udHJhY3Quc3RhdHVzICE9PSAncGVuZGluZycpIHJldHVybjtcblxuICAgIGNvbnN0IGNvcnJlY3QgPSBhY3Rpb24gPT09ICdlbmZvcmNlJyA/IGNvbnRyYWN0Lmhhc0JyZWFjaCA6ICFjb250cmFjdC5oYXNCcmVhY2g7XG4gICAgY29udHJhY3Quc3RhdHVzID0gYWN0aW9uID09PSAnYXBwcm92ZScgPyAnYXBwcm92ZWQnIDogJ2VuZm9yY2VkJztcbiAgICBjb250cmFjdC5vdXRjb21lQ29ycmVjdCA9IGNvcnJlY3Q7XG4gICAgdGhpcy5zdGF0ZS50b3RhbERlY2lzaW9ucyArPSAxO1xuXG4gICAgaWYgKGNvcnJlY3QpIHtcbiAgICAgIHRoaXMuc3RhdGUudG90YWxDb3JyZWN0ICs9IDE7XG4gICAgICBjb25zdCByZXdhcmQgPSBhY3Rpb24gPT09ICdlbmZvcmNlJyA/IDMwIDogMjU7XG4gICAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5TFQgKz0gcmV3YXJkO1xuICAgICAgdGhpcy5zdGF0ZS50cnVzdCA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS50cnVzdCArIDUpO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxNDA7XG4gICAgICBjb250cmFjdC5mZWVkYmFja1RleHQgPVxuICAgICAgICBhY3Rpb24gPT09ICdhcHByb3ZlJ1xuICAgICAgICAgID8gYENvbnRyYWN0IGhvbm9yZWQgKCske3Jld2FyZH0gTFQpLiAke2NvbnRyYWN0LmJyZWFjaFJlYXNvbn1gXG4gICAgICAgICAgOiBgTWVyY2hhbnQgQ291cnQgcnVsZWQganVzdGx5ICgrJHtyZXdhcmR9IExUKS4gJHtjb250cmFjdC5jb3VydFJlbWVkeX1gO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCBhY3Rpb24gPT09ICdhcHByb3ZlJyA/ICdzZWFsJyA6ICdjaGltZScpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgdG9uZTogJ2dvb2QnLFxuICAgICAgICB0aXRsZTogYWN0aW9uID09PSAnYXBwcm92ZScgPyAnU2hpcG1lbnQgQXBwcm92ZWQhJyA6ICdNZXJjaGFudCBDb3VydCBFbmZvcmNlZCEnLFxuICAgICAgICBkZXRhaWw6IGNvbnRyYWN0LmZlZWRiYWNrVGV4dCxcbiAgICAgIH0gc2F0aXNmaWVzIEZlZWRiYWNrVG9hc3QpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5TFQgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnRyZWFzdXJ5TFQgLSAyMCk7XG4gICAgICB0aGlzLnN0YXRlLnRydXN0ID0gTWF0aC5tYXgoMTUsIHRoaXMuc3RhdGUudHJ1c3QgLSAxMCk7XG4gICAgICBjb250cmFjdC5mZWVkYmFja1RleHQgPVxuICAgICAgICBhY3Rpb24gPT09ICdhcHByb3ZlJ1xuICAgICAgICAgID8gYE1pc3NlZCBicmVhY2ggKC0yMCBMVCk6ICR7Y29udHJhY3QuYnJlYWNoUmVhc29ufWBcbiAgICAgICAgICA6IGBVbmZhaXIgY291cnQgcnVsaW5nICgtMjAgTFQpOiAke2NvbnRyYWN0LmJyZWFjaFJlYXNvbn1gO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlzcHV0ZScpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgdG9uZTogJ3dhcm4nLFxuICAgICAgICB0aXRsZTogJ0d1aWxkIENvbXBsYWludCcsXG4gICAgICAgIGRldGFpbDogY29udHJhY3QuZmVlZGJhY2tUZXh0LFxuICAgICAgfSBzYXRpc2ZpZXMgRmVlZGJhY2tUb2FzdCk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIGFwcGx5TmV0dGluZyhvcHBvcnR1bml0eUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBvcHAgPSB0aGlzLnN0YXRlLm5ldHRpbmdPcHBvcnR1bml0aWVzLmZpbmQoKG4pID0+IG4uaWQgPT09IG9wcG9ydHVuaXR5SWQpO1xuICAgIGlmICghb3BwIHx8IG9wcC5hcHBsaWVkKSByZXR1cm47XG5cbiAgICBvcHAuYXBwbGllZCA9IHRydWU7XG4gICAgZm9yIChjb25zdCBlZGdlSWQgb2Ygb3BwLmVkZ2VJZHMpIHtcbiAgICAgIGNvbnN0IGVkZ2UgPSB0aGlzLnN0YXRlLmRlYnRzLmZpbmQoKGQpID0+IGQuaWQgPT09IGVkZ2VJZCk7XG4gICAgICBpZiAoZWRnZSkge1xuICAgICAgICBlZGdlLmFtb3VudExUID0gTWF0aC5tYXgoMCwgZWRnZS5hbW91bnRMVCAtIG9wcC5vZmZzZXRBbW91bnRMVCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5jb2luQ2hlc3RzU2F2ZWQgKz0gb3BwLmNoZXN0c1NhdmVkO1xuICAgIGNvbnN0IGZlZUVhcm5lZCA9IG9wcC5jaGVzdHNTYXZlZCAqIDEyO1xuICAgIHRoaXMuc3RhdGUudHJlYXN1cnlMVCArPSBmZWVFYXJuZWQ7XG4gICAgdGhpcy5zdGF0ZS50cnVzdCA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS50cnVzdCArIDQpO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gb3BwLmNoZXN0c1NhdmVkICogODU7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgIHRvbmU6ICdnb29kJyxcbiAgICAgIHRpdGxlOiBgTmV0dGVkICR7b3BwLm9mZnNldEFtb3VudExUfSBMVCFgLFxuICAgICAgZGV0YWlsOiBgU2F2ZWQgJHtvcHAuY2hlc3RzU2F2ZWR9IGhlYXZ5IHNpbHZlciBjaGVzdHMgZnJvbSB0aGUgcm9hZHMgKCske2ZlZUVhcm5lZH0gTFQgY2xlYXJpbmcgZmVlKS5gLFxuICAgIH0gc2F0aXNmaWVzIEZlZWRiYWNrVG9hc3QpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBnZXRQZW5kaW5nQ291bnRzKCk6IHsgYmlsbHM6IG51bWJlcjsgY29udHJhY3RzOiBudW1iZXI7IG5ldHRpbmc6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgYmlsbHM6IHRoaXMuc3RhdGUuYmlsbHMuZmlsdGVyKChiKSA9PiBiLnN0YXR1cyA9PT0gJ3BlbmRpbmcnKS5sZW5ndGgsXG4gICAgICBjb250cmFjdHM6IHRoaXMuc3RhdGUuY29udHJhY3RzLmZpbHRlcigoYykgPT4gYy5zdGF0dXMgPT09ICdwZW5kaW5nJykubGVuZ3RoLFxuICAgICAgbmV0dGluZzogdGhpcy5zdGF0ZS5uZXR0aW5nT3Bwb3J0dW5pdGllcy5maWx0ZXIoKG4pID0+ICFuLmFwcGxpZWQpLmxlbmd0aCxcbiAgICB9O1xuICB9XG5cbiAgY2FuQ2xvc2VGYWlyKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHBlbmRpbmcgPSB0aGlzLmdldFBlbmRpbmdDb3VudHMoKTtcbiAgICByZXR1cm4gcGVuZGluZy5iaWxscyA9PT0gMCAmJiBwZW5kaW5nLmNvbnRyYWN0cyA9PT0gMDtcbiAgfVxuXG4gIGNsb3NlQ3VycmVudEZhaXIoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmNhbkNsb3NlRmFpcigpKSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaXNwdXRlJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICB0b25lOiAnd2FybicsXG4gICAgICAgIHRpdGxlOiAnUGVuZGluZyBMZWRnZXIgSXRlbXMnLFxuICAgICAgICBkZXRhaWw6ICdQbGVhc2UgZmluaXNoIGFsbCBCaWxscyBvZiBFeGNoYW5nZSBhbmQgR3VpbGQgQ29udHJhY3RzIGJlZm9yZSBjbG9zaW5nIHRoaXMgRmFpci4nLFxuICAgICAgfSBzYXRpc2ZpZXMgRmVlZGJhY2tUb2FzdCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgZmFpciA9IHRoaXMuZ2V0Q3VycmVudEZhaXIoKTtcbiAgICBsZXQgY3JlZGl0Qm9udXMgPSAwO1xuICAgIGlmIChmYWlyLmd1aWxkQ3JlZGl0Qm9udXNMVCAmJiB0aGlzLnN0YXRlLnRydXN0ID49IDc1KSB7XG4gICAgICBjcmVkaXRCb251cyA9IGZhaXIuZ3VpbGRDcmVkaXRCb251c0xUO1xuICAgICAgdGhpcy5zdGF0ZS50cmVhc3VyeUxUICs9IGNyZWRpdEJvbnVzO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSBjcmVkaXRCb251cyAqIDM7XG4gICAgfVxuXG4gICAgY29uc3QgYmlsbHNDb3JyZWN0ID0gdGhpcy5zdGF0ZS5iaWxscy5maWx0ZXIoKGIpID0+IGIub3V0Y29tZUNvcnJlY3QpLmxlbmd0aDtcbiAgICBjb25zdCBjb250cmFjdHNDb3JyZWN0ID0gdGhpcy5zdGF0ZS5jb250cmFjdHMuZmlsdGVyKChjKSA9PiBjLm91dGNvbWVDb3JyZWN0KS5sZW5ndGg7XG4gICAgY29uc3QgbmV0dGluZ0RvbmUgPSB0aGlzLnN0YXRlLm5ldHRpbmdPcHBvcnR1bml0aWVzLmZpbHRlcigobikgPT4gbi5hcHBsaWVkKS5sZW5ndGg7XG4gICAgY29uc3QgdG90YWxUYXNrcyA9XG4gICAgICB0aGlzLnN0YXRlLmJpbGxzLmxlbmd0aCArIHRoaXMuc3RhdGUuY29udHJhY3RzLmxlbmd0aCArIHRoaXMuc3RhdGUubmV0dGluZ09wcG9ydHVuaXRpZXMubGVuZ3RoO1xuICAgIGNvbnN0IGRvbmVXZWxsID0gYmlsbHNDb3JyZWN0ICsgY29udHJhY3RzQ29ycmVjdCArIG5ldHRpbmdEb25lO1xuICAgIGNvbnN0IHJhdGlvID0gdG90YWxUYXNrcyA+IDAgPyBkb25lV2VsbCAvIHRvdGFsVGFza3MgOiAxO1xuXG4gICAgbGV0IGdyYWRlOiBGYWlyU3VtbWFyeVsnZ3JhZGUnXSA9ICdOZWVkcyBSZXZpZXcnO1xuICAgIGlmIChyYXRpbyA+PSAwLjkyKSBncmFkZSA9ICdNYXN0ZXJmdWwnO1xuICAgIGVsc2UgaWYgKHJhdGlvID49IDAuNzIpIGdyYWRlID0gJ0NvbW1lbmRhYmxlJztcbiAgICBlbHNlIGlmIChyYXRpbyA+PSAwLjUpIGdyYWRlID0gJ1Bhc3NhYmxlJztcblxuICAgIHRoaXMuc3RhdGUuc2V0dGxlbWVudEZpbmFsaXplZCA9IHRydWU7XG4gICAgdGhpcy5zdGF0ZS5sYXN0U3VtbWFyeSA9IHtcbiAgICAgIGZhaXJJbmRleDogZmFpci5pbmRleCxcbiAgICAgIGZhaXJOYW1lOiBmYWlyLm5hbWUsXG4gICAgICBiaWxsc0NvcnJlY3QsXG4gICAgICBiaWxsc1RvdGFsOiB0aGlzLnN0YXRlLmJpbGxzLmxlbmd0aCxcbiAgICAgIGNvbnRyYWN0c0NvcnJlY3QsXG4gICAgICBjb250cmFjdHNUb3RhbDogdGhpcy5zdGF0ZS5jb250cmFjdHMubGVuZ3RoLFxuICAgICAgbmV0dGluZ0RvbmUsXG4gICAgICBuZXR0aW5nVG90YWw6IHRoaXMuc3RhdGUubmV0dGluZ09wcG9ydHVuaXRpZXMubGVuZ3RoLFxuICAgICAgY2hlc3RzU2F2ZWRUaGlzRmFpcjogdGhpcy5zdGF0ZS5jb2luQ2hlc3RzU2F2ZWQgLSB0aGlzLmZhaXJTdGFydENoZXN0cyxcbiAgICAgIHRyZWFzdXJ5RWFybmVkVGhpc0ZhaXI6IHRoaXMuc3RhdGUudHJlYXN1cnlMVCAtIHRoaXMuZmFpclN0YXJ0VHJlYXN1cnksXG4gICAgICB0cnVzdERlbHRhOiB0aGlzLnN0YXRlLnRydXN0IC0gdGhpcy5mYWlyU3RhcnRUcnVzdCxcbiAgICAgIGdyYWRlLFxuICAgIH07XG5cbiAgICB0aGlzLnNhdmVkUHJvZ3Jlc3MuZmFpcnNDb21wbGV0ZWRFdmVyICs9IDE7XG4gICAgdGhpcy5wZXJzaXN0KCk7XG5cbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9IGZhaXIuaW5kZXggPj0gRkFJUlMubGVuZ3RoIC0gMSA/ICdnYW1lb3ZlcicgOiAnZmFpcl9zdW1tYXJ5JztcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjaGltZScpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBhZHZhbmNlVG9OZXh0RmFpcigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5mYWlySW5kZXggKyAxID49IEZBSVJTLmxlbmd0aCkge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5sb2FkRmFpcih0aGlzLnN0YXRlLmZhaXJJbmRleCArIDEsIHRydWUpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BhcmNobWVudCcpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBuZXh0VHV0b3JpYWxTdGVwKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCArIDEgPj0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoKSB7XG4gICAgICB0aGlzLmZpbmlzaFR1dG9yaWFsKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwICs9IDE7XG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3RoaXMuc3RhdGUudHV0b3JpYWxTdGVwXTtcbiAgICBpZiAoc3RlcD8udGFiKSB7XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZVRhYiA9IHN0ZXAudGFiO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXJjaG1lbnQnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICB9XG5cbiAgcHJldlR1dG9yaWFsU3RlcCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUgfHwgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPD0gMCkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwIC09IDE7XG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3RoaXMuc3RhdGUudHV0b3JpYWxTdGVwXTtcbiAgICBpZiAoc3RlcD8udGFiKSB7XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZVRhYiA9IHN0ZXAudGFiO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXJjaG1lbnQnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICB9XG5cbiAgZmluaXNoVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlVGFiID0gJ2JpbGxzJztcbiAgICB0aGlzLnNhdmVkUHJvZ3Jlc3MudHV0b3JpYWxDb21wbGV0ZWQgPSB0cnVlO1xuICAgIHRoaXMucGVyc2lzdCgpO1xuICAgIC8vIFRyaWdnZXIgdGhlIG9wZW5pbmcgY29uY2VwdCBjYXJkIGlmIG5vdCB5ZXQgc2VlblxuICAgIGNvbnN0IGZhaXIgPSB0aGlzLmdldEN1cnJlbnRGYWlyKCk7XG4gICAgaWYgKGZhaXIuY29uY2VwdFRyaWdnZXIpIHtcbiAgICAgIHRoaXMubWF5YmVUcmlnZ2VyQ29uY2VwdChmYWlyLmNvbmNlcHRUcmlnZ2VyKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2hpbWUnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICB9XG5cbiAgdG9nZ2xlR2xvc3Nhcnkob3Blbj86IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmdsb3NzYXJ5T3BlbiA9IG9wZW4gPz8gIXRoaXMuc3RhdGUuZ2xvc3NhcnlPcGVuO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BhcmNobWVudCcpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBzdGVwVGltZShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc3RhdGUucGF1c2VkICYmIHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuc3RhdGUuZWxhcHNlZFNlY29uZHMgKz0gc2Vjb25kcztcbiAgICB9XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMudW5zdWJzY3JpYmVBdXRvU2F2ZT8uKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDVVJSRU5DSUVTIH0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBCaWxsT2ZFeGNoYW5nZSwgQ3VycmVuY3lDb2RlLCBFeGNoYW5nZVJhdGVzIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIERpYWxSZW5kZXJQcm9wcyB7XG4gIHJhdGVzOiBFeGNoYW5nZVJhdGVzO1xuICBjdXJyZW5jeTogRXhjbHVkZTxDdXJyZW5jeUNvZGUsICdMVCc+O1xuICBhbW91bnQ6IG51bWJlcjtcbiAgY29udmVydGVkTFQ6IG51bWJlcjtcbiAgc2VsZWN0ZWRCaWxsOiBCaWxsT2ZFeGNoYW5nZSB8IG51bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXJDdXJyZW5jeURpYWxIdG1sKHByb3BzOiBEaWFsUmVuZGVyUHJvcHMpOiBzdHJpbmcge1xuICBjb25zdCB7IHJhdGVzLCBjdXJyZW5jeSwgYW1vdW50LCBjb252ZXJ0ZWRMVCwgc2VsZWN0ZWRCaWxsIH0gPSBwcm9wcztcbiAgY29uc3QgaW5mbyA9IENVUlJFTkNJRVNbY3VycmVuY3ldO1xuICBjb25zdCByYXRlID0gcmF0ZXNbY3VycmVuY3ldO1xuXG4gIC8vIE1hcCAwLi4xMjAwIHRvIC0xMzVkZWcuLisxMzVkZWcgb24gdGhlIGJyYXNzIGRpYWxcbiAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEyMDAsIGFtb3VudCkpO1xuICBjb25zdCBuZWVkbGVBbmdsZSA9IC0xMzUgKyAoY2xhbXBlZCAvIDEyMDApICogMjcwO1xuXG4gIGxldCBjb21wYXJpc29uSHRtbCA9ICcnO1xuICBpZiAoc2VsZWN0ZWRCaWxsICYmIHNlbGVjdGVkQmlsbC5zdGF0dXMgPT09ICdwZW5kaW5nJykge1xuICAgIGNvbnN0IHNhbWVDdXJyZW5jeSA9IHNlbGVjdGVkQmlsbC5mb3JlaWduQ3VycmVuY3kgPT09IGN1cnJlbmN5O1xuICAgIGNvbnN0IHNhbWVBbW91bnQgPSBzZWxlY3RlZEJpbGwuZm9yZWlnbkFtb3VudCA9PT0gYW1vdW50O1xuICAgIGlmIChzYW1lQ3VycmVuY3kgJiYgc2FtZUFtb3VudCkge1xuICAgICAgY29uc3QgbWF0aE1hdGNoZXMgPSBNYXRoLmFicyhjb252ZXJ0ZWRMVCAtIHNlbGVjdGVkQmlsbC5jbGFpbWVkTGl2cmVzKSA8IDAuMDU7XG4gICAgICBpZiAoIXNlbGVjdGVkQmlsbC5zZWFsSW50YWN0KSB7XG4gICAgICAgIGNvbXBhcmlzb25IdG1sID0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkaWFsLWNvbXBhcmUgd2FyblwiPlxuICAgICAgICAgICAgPHN0cm9uZz5TZWFsIEFsZXJ0Ojwvc3Ryb25nPiBNYXRoIGlzICR7bWF0aE1hdGNoZXMgPyAnY29ycmVjdCcgOiAnb2ZmJ30sIGJ1dCB0aGlzIGJpbGwncyBndWlsZCB3YXggc2VhbCBpcyA8Yj5CUk9LRU48L2I+IVxuICAgICAgICAgIDwvZGl2PmA7XG4gICAgICB9IGVsc2UgaWYgKG1hdGhNYXRjaGVzKSB7XG4gICAgICAgIGNvbXBhcmlzb25IdG1sID0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkaWFsLWNvbXBhcmUgbWF0Y2hcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+TWF0Y2hlcyBTZWxlY3RlZCBCaWxsOjwvc3Ryb25nPiBDbGFpbWVkICR7c2VsZWN0ZWRCaWxsLmNsYWltZWRMaXZyZXN9IExUIGVxdWFscyAke2NvbnZlcnRlZExUfSBMVCAmYW1wOyBzZWFsIGlzIGludGFjdC5cbiAgICAgICAgICA8L2Rpdj5gO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29tcGFyaXNvbkh0bWwgPSBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRpYWwtY29tcGFyZSB3YXJuXCI+XG4gICAgICAgICAgICA8c3Ryb25nPk1hdGggTWlzbWF0Y2ghPC9zdHJvbmc+IEJpbGwgY2xhaW1zIDxiPiR7c2VsZWN0ZWRCaWxsLmNsYWltZWRMaXZyZXN9IExUPC9iPiwgYnV0IERpYWwgc2hvd3MgPGI+JHtjb252ZXJ0ZWRMVH0gTFQ8L2I+LlxuICAgICAgICAgIDwvZGl2PmA7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbXBhcmlzb25IdG1sID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGlhbC1jb21wYXJlIG5ldXRyYWxcIj5cbiAgICAgICAgICBDb21wYXJpbmcgbWFudWFsbHkuIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwibGluay1idG5cIiBkYXRhLWFjdGlvbj1cImxvYWQtc2VsZWN0ZWQtYmlsbFwiPlN5bmMgdG8gU2VsZWN0ZWQgQmlsbCAoJHtzZWxlY3RlZEJpbGwuZm9yZWlnbkFtb3VudH0gJHtzZWxlY3RlZEJpbGwuZm9yZWlnbkN1cnJlbmN5fSk8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+YDtcbiAgICB9XG4gIH1cblxuICBjb25zdCBjdXJyZW5jeUNvZGVzOiBFeGNsdWRlPEN1cnJlbmN5Q29kZSwgJ0xUJz5bXSA9IFsnR1InLCAnVkcnLCAnUEQnXTtcblxuICByZXR1cm4gYFxuICAgIDxhc2lkZSBpZD1cImN1cnJlbmN5LWRpYWwtcGFuZWxcIiBjbGFzcz1cImRpYWwtcGFuZWwgcGFyY2htZW50LWNhcmRcIiBhcmlhLWxhYmVsPVwiU2lsdmVyIEN1cnJlbmN5IENvbnZlcnNpb24gRGlhbFwiPlxuICAgICAgPGRpdiBjbGFzcz1cImRpYWwtaGVhZGVyXCI+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGgzIGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPlNpbHZlciBDb252ZXJzaW9uIERpYWw8L2gzPlxuICAgICAgICAgIDxwIGNsYXNzPVwic2VjdGlvbi1zdWJcIj5Db252ZXJ0IGZvcmVpZ24gc2lsdmVyIGludG8gRmFpciBMaXZyZSBUb3Vybm9pcyAoTFQpPC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwicmF0ZS1ib2FyZFwiIGFyaWEtbGFiZWw9XCJDdXJyZW50IEZhaXIgRXhjaGFuZ2UgUmF0ZXNcIj5cbiAgICAgICAgJHtjdXJyZW5jeUNvZGVzXG4gICAgICAgICAgLm1hcCgoY29kZSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYyA9IENVUlJFTkNJRVNbY29kZV07XG4gICAgICAgICAgICBjb25zdCBhY3RpdmUgPSBjb2RlID09PSBjdXJyZW5jeSA/ICdhY3RpdmUnIDogJyc7XG4gICAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInJhdGUtY2hpcCAke2FjdGl2ZX1cIiBkYXRhLWFjdGlvbj1cImRpYWwtY3VycmVuY3lcIiBkYXRhLWN1cnJlbmN5PVwiJHtjb2RlfVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicmF0ZS1jb2RlXCIgc3R5bGU9XCJjb2xvcjoke2MuYWNjZW50Q29sb3J9XCI+JHtjb2RlfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInJhdGUtdmFsXCI+JHtyYXRlc1tjb2RlXX0gPSAxIExUPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicmF0ZS1yZWdpb25cIj4ke2MubmFtZX08L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPmA7XG4gICAgICAgICAgfSlcbiAgICAgICAgICAuam9pbignJyl9XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cImRpYWwtd2hlZWwtd3JhcFwiPlxuICAgICAgICA8c3ZnIGNsYXNzPVwiYnJhc3MtZGlhbC1zdmdcIiB2aWV3Qm94PVwiMCAwIDIyMCAxNzBcIiByb2xlPVwiaW1nXCIgYXJpYS1sYWJlbD1cIkludGVyYWN0aXZlIEJyYXNzIENvbnZlcnNpb24gV2hlZWxcIj5cbiAgICAgICAgICA8ZGVmcz5cbiAgICAgICAgICAgIDxyYWRpYWxHcmFkaWVudCBpZD1cImJyYXNzUmltXCIgY3g9XCI1MCVcIiBjeT1cIjQ1JVwiIHI9XCI1NSVcIj5cbiAgICAgICAgICAgICAgPHN0b3Agb2Zmc2V0PVwiMCVcIiBzdG9wLWNvbG9yPVwiI2YzZDg5M1wiLz5cbiAgICAgICAgICAgICAgPHN0b3Agb2Zmc2V0PVwiNjglXCIgc3RvcC1jb2xvcj1cIiNjODk0M2FcIi8+XG4gICAgICAgICAgICAgIDxzdG9wIG9mZnNldD1cIjEwMCVcIiBzdG9wLWNvbG9yPVwiIzdjNTIxOFwiLz5cbiAgICAgICAgICAgIDwvcmFkaWFsR3JhZGllbnQ+XG4gICAgICAgICAgICA8cmFkaWFsR3JhZGllbnQgaWQ9XCJkaWFsRmFjZVwiIGN4PVwiNTAlXCIgY3k9XCI0MCVcIiByPVwiNjAlXCI+XG4gICAgICAgICAgICAgIDxzdG9wIG9mZnNldD1cIjAlXCIgc3RvcC1jb2xvcj1cIiNmYmYzZGZcIi8+XG4gICAgICAgICAgICAgIDxzdG9wIG9mZnNldD1cIjEwMCVcIiBzdG9wLWNvbG9yPVwiI2UzY2ZhNFwiLz5cbiAgICAgICAgICAgIDwvcmFkaWFsR3JhZGllbnQ+XG4gICAgICAgICAgPC9kZWZzPlxuICAgICAgICAgIDwhLS0gT3V0ZXIgYnJhc3MgcmluZyAtLT5cbiAgICAgICAgICA8Y2lyY2xlIGN4PVwiMTEwXCIgY3k9XCI5NlwiIHI9XCI3MlwiIGZpbGw9XCJ1cmwoI2JyYXNzUmltKVwiIHN0cm9rZT1cIiM1YjNhMTBcIiBzdHJva2Utd2lkdGg9XCIyLjVcIi8+XG4gICAgICAgICAgPGNpcmNsZSBjeD1cIjExMFwiIGN5PVwiOTZcIiByPVwiNjFcIiBmaWxsPVwidXJsKCNkaWFsRmFjZSlcIiBzdHJva2U9XCIjOGI2MjI0XCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIvPlxuICAgICAgICAgIDwhLS0gRW5ncmF2ZWQgdGljayBhcmMgLS0+XG4gICAgICAgICAgPHBhdGggZD1cIk0gNjUgMTM4IEEgNjIgNjIgMCAxIDEgMTU1IDEzOFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzllNzQzMFwiIHN0cm9rZS13aWR0aD1cIjEuNVwiIHN0cm9rZS1kYXNoYXJyYXk9XCIzIDVcIi8+XG4gICAgICAgICAgPCEtLSBTY2FsZSBsYWJlbHMgLS0+XG4gICAgICAgICAgPHRleHQgeD1cIjU4XCIgeT1cIjE0N1wiIGZvbnQtc2l6ZT1cIjEwXCIgZmlsbD1cIiM1ZTQzMjFcIiBmb250LWZhbWlseT1cIlNwZWN0cmFsLCBzZXJpZlwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+MDwvdGV4dD5cbiAgICAgICAgICA8dGV4dCB4PVwiMTEwXCIgeT1cIjQ3XCIgZm9udC1zaXplPVwiMTBcIiBmaWxsPVwiIzVlNDMyMVwiIGZvbnQtZmFtaWx5PVwiU3BlY3RyYWwsIHNlcmlmXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj42MDA8L3RleHQ+XG4gICAgICAgICAgPHRleHQgeD1cIjE2MlwiIHk9XCIxNDdcIiBmb250LXNpemU9XCIxMFwiIGZpbGw9XCIjNWU0MzIxXCIgZm9udC1mYW1pbHk9XCJTcGVjdHJhbCwgc2VyaWZcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPjEyMDA8L3RleHQ+XG4gICAgICAgICAgPCEtLSBSb3RhdGluZyBicmFzcyBwb2ludGVyIC0tPlxuICAgICAgICAgIDxnIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgxMTAsOTYpIHJvdGF0ZSgke25lZWRsZUFuZ2xlfSlcIj5cbiAgICAgICAgICAgIDxwb2x5Z29uIHBvaW50cz1cIjAsLTUyIDUsOCAwLDE1IC01LDhcIiBmaWxsPVwiIzhlMjMyM1wiIHN0cm9rZT1cIiM0NzExMTFcIiBzdHJva2Utd2lkdGg9XCIxXCIvPlxuICAgICAgICAgICAgPGNpcmNsZSBjeD1cIjBcIiBjeT1cIjBcIiByPVwiN1wiIGZpbGw9XCJ1cmwoI2JyYXNzUmltKVwiIHN0cm9rZT1cIiM1YjNhMTBcIiBzdHJva2Utd2lkdGg9XCIxLjVcIi8+XG4gICAgICAgICAgPC9nPlxuICAgICAgICAgIDwhLS0gRGlnaXRhbC1zdHlsZSBwYXJjaG1lbnQgcGxhcXVlIC0tPlxuICAgICAgICAgIDxyZWN0IHg9XCI0NFwiIHk9XCIxMjhcIiB3aWR0aD1cIjEzMlwiIGhlaWdodD1cIjM0XCIgcng9XCI2XCIgZmlsbD1cIiMyYTFjMTFcIiBzdHJva2U9XCIjYzI5MjM4XCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIvPlxuICAgICAgICAgIDx0ZXh0IHg9XCIxMTBcIiB5PVwiMTQ5XCIgZm9udC1zaXplPVwiMTZcIiBmb250LXdlaWdodD1cImJvbGRcIiBmaWxsPVwiI2Y3ZTJhOFwiIGZvbnQtZmFtaWx5PVwiU3BlY3RyYWwsIHNlcmlmXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj5cbiAgICAgICAgICAgICR7Y29udmVydGVkTFR9IExUXG4gICAgICAgICAgPC90ZXh0PlxuICAgICAgICA8L3N2Zz5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiZGlhbC1mb3JtdWxhXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiZm9ybXVsYS1waWxsXCI+JHthbW91bnR9ICR7aW5mby5jb2RlfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJmb3JtdWxhLW9wXCI+XHUwMEY3PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImZvcm11bGEtcGlsbFwiPiR7cmF0ZX0gKCR7aW5mby5jb2RlfS9MVCk8L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiZm9ybXVsYS1vcFwiPj08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiZm9ybXVsYS1yZXN1bHRcIj4ke2NvbnZlcnRlZExUfSBMVDwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiZGlhbC1jb250cm9sc1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGlhbC1zbGlkZXItcm93XCI+XG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJzdGVwLWJ0blwiIGRhdGEtYWN0aW9uPVwiZGlhbC1zdGVwXCIgZGF0YS1kZWx0YT1cIi0yMFwiIGFyaWEtbGFiZWw9XCJEZWNyZWFzZSBieSAyMFwiPlx1MjIxMjIwPC9idXR0b24+XG4gICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICBpZD1cImRpYWwtcmFuZ2UtaW5wdXRcIlxuICAgICAgICAgICAgdHlwZT1cInJhbmdlXCJcbiAgICAgICAgICAgIG1pbj1cIjBcIlxuICAgICAgICAgICAgbWF4PVwiMTIwMFwiXG4gICAgICAgICAgICBzdGVwPVwiMTBcIlxuICAgICAgICAgICAgdmFsdWU9XCIke2Ftb3VudH1cIlxuICAgICAgICAgICAgYXJpYS1sYWJlbD1cIkZvcmVpZ24gY29pbiBhbW91bnRcIlxuICAgICAgICAgIC8+XG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJzdGVwLWJ0blwiIGRhdGEtYWN0aW9uPVwiZGlhbC1zdGVwXCIgZGF0YS1kZWx0YT1cIjIwXCIgYXJpYS1sYWJlbD1cIkluY3JlYXNlIGJ5IDIwXCI+KzIwPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgICR7Y29tcGFyaXNvbkh0bWx9XG4gICAgPC9hc2lkZT5cbiAgYDtcbn1cbiIsICJpbXBvcnQge1xuICBDT05DRVBUX0VYUExBTkFUSU9OUyxcbiAgQ1VSUkVOQ0lFUyxcbiAgR0xPU1NBUllfRU5UUklFUyxcbiAgVFVUT1JJQUxfU1RFUFMsXG59IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uJztcbmltcG9ydCB7IEZBSVJTIH0gZnJvbSAnLi4vZGF0YS9mYWlycyc7XG5pbXBvcnQgdHlwZSB7IEZlZWRiYWNrVG9hc3QsIEZhaXJTaW11bGF0aW9uIH0gZnJvbSAnLi4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgRmFpckF1ZGlvIH0gZnJvbSAnLi4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyByZW5kZXJDdXJyZW5jeURpYWxIdG1sIH0gZnJvbSAnLi9jdXJyZW5jeURpYWwnO1xuaW1wb3J0IHR5cGUgeyBDdXJyZW5jeUNvZGUsIFRhYklkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgRGFzaGJvYXJkVUkge1xuICBwcml2YXRlIHJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHNpbTogRmFpclNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEZhaXJBdWRpbztcbiAgcHJpdmF0ZSB0b2FzdDogRmVlZGJhY2tUb2FzdCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGdsb3NzYXJ5RmlsdGVyOiBzdHJpbmcgPSAnQWxsJztcblxuICBjb25zdHJ1Y3Rvcihyb290OiBIVE1MRWxlbWVudCwgc2ltOiBGYWlyU2ltdWxhdGlvbiwgYXVkaW86IEZhaXJBdWRpbykge1xuICAgIHRoaXMucm9vdCA9IHJvb3Q7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgdGhpcy5zaW0ub24oJ2NoYW5nZScsICgpID0+IHRoaXMucmVuZGVyKCkpO1xuICAgIHRoaXMuc2ltLm9uKCdzZngnLCAobmFtZTogUGFyYW1ldGVyczxGYWlyQXVkaW9bJ3BsYXknXT5bMF0pID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheShuYW1lKTtcbiAgICB9KTtcbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCAodDogRmVlZGJhY2tUb2FzdCkgPT4gdGhpcy5zaG93VG9hc3QodCkpO1xuXG4gICAgdGhpcy5yb290LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHRoaXMuaGFuZGxlQ2xpY2soZSkpO1xuICAgIHRoaXMucm9vdC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsIChlKSA9PiB0aGlzLmhhbmRsZUlucHV0KGUpKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KHRvYXN0OiBGZWVkYmFja1RvYXN0KTogdm9pZCB7XG4gICAgdGhpcy50b2FzdCA9IHRvYXN0O1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy5yZW5kZXJUb2FzdE9ubHkoKTtcbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0ID0gbnVsbDtcbiAgICAgIHRoaXMucmVuZGVyVG9hc3RPbmx5KCk7XG4gICAgfSwgNDIwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRvYXN0T25seSgpOiB2b2lkIHtcbiAgICBjb25zdCBzbG90ID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN0b2FzdC1zbG90Jyk7XG4gICAgaWYgKCFzbG90KSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnRvYXN0KSB7XG4gICAgICBzbG90LmlubmVySFRNTCA9ICcnO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzbG90LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0b2FzdC1iYW5uZXIgdG9hc3QtJHt0aGlzLnRvYXN0LnRvbmV9XCIgcm9sZT1cInN0YXR1c1wiIGFyaWEtbGl2ZT1cInBvbGl0ZVwiPlxuICAgICAgICA8c3Ryb25nPiR7dGhpcy50b2FzdC50aXRsZX08L3N0cm9uZz5cbiAgICAgICAgPHNwYW4+JHt0aGlzLnRvYXN0LmRldGFpbH08L3NwYW4+XG4gICAgICA8L2Rpdj5gO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVJbnB1dChlOiBFdmVudCk6IHZvaWQge1xuICAgIGNvbnN0IHRhcmdldCA9IGUudGFyZ2V0IGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICBpZiAoIXRhcmdldCkgcmV0dXJuO1xuICAgIGlmICh0YXJnZXQuaWQgPT09ICdkaWFsLXJhbmdlLWlucHV0Jykge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgdmFsID0gTnVtYmVyKCh0YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUpO1xuICAgICAgaWYgKE51bWJlci5pc0Zpbml0ZSh2YWwpKSB7XG4gICAgICAgIHRoaXMuc2ltLnNldERpYWxBbW91bnQodmFsKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUNsaWNrKGU6IEV2ZW50KTogdm9pZCB7XG4gICAgY29uc3QgdGFyZ2V0ID0gKGUudGFyZ2V0IGFzIEhUTUxFbGVtZW50IHwgbnVsbCk/LmNsb3Nlc3Q8SFRNTEVsZW1lbnQ+KCdbZGF0YS1hY3Rpb25dJyk7XG4gICAgaWYgKCF0YXJnZXQpIHJldHVybjtcblxuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBjb25zdCBhY3Rpb24gPSB0YXJnZXQuZGF0YXNldC5hY3Rpb247XG5cbiAgICBzd2l0Y2ggKGFjdGlvbikge1xuICAgICAgY2FzZSAnc3RhcnQtZ2FtZSc6XG4gICAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZSh0cnVlKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdjaGltZScpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3N0YXJ0LXF1aWNrJzpcbiAgICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKGZhbHNlKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdjaGltZScpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3N3aXRjaC10YWInOiB7XG4gICAgICAgIGNvbnN0IHRhYiA9IHRhcmdldC5kYXRhc2V0LnRhYiBhcyBUYWJJZCB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKHRhYikgdGhpcy5zaW0uc2V0VGFiKHRhYik7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnc2VsZWN0LWJpbGwnOiB7XG4gICAgICAgIGNvbnN0IGlkID0gdGFyZ2V0LmRhdGFzZXQuaWQ7XG4gICAgICAgIGlmIChpZCkgdGhpcy5zaW0uc2VsZWN0QmlsbChpZCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnbG9hZC1zZWxlY3RlZC1iaWxsJzoge1xuICAgICAgICBjb25zdCBpZCA9IHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkQmlsbElkO1xuICAgICAgICBpZiAoaWQpIHRoaXMuc2ltLnNlbGVjdEJpbGwoaWQpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2RpYWwtY3VycmVuY3knOiB7XG4gICAgICAgIGNvbnN0IGN1ciA9IHRhcmdldC5kYXRhc2V0LmN1cnJlbmN5IGFzIEV4Y2x1ZGU8Q3VycmVuY3lDb2RlLCAnTFQnPiB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKGN1cikgdGhpcy5zaW0uc2V0RGlhbEN1cnJlbmN5KGN1cik7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnZGlhbC1zdGVwJzoge1xuICAgICAgICBjb25zdCBkZWx0YSA9IE51bWJlcih0YXJnZXQuZGF0YXNldC5kZWx0YSB8fCAwKTtcbiAgICAgICAgdGhpcy5zaW0uc2V0RGlhbEFtb3VudCh0aGlzLnNpbS5zdGF0ZS5kaWFsQW1vdW50ICsgZGVsdGEpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2NsZWFyLWJpbGwnOiB7XG4gICAgICAgIGNvbnN0IGlkID0gdGFyZ2V0LmRhdGFzZXQuaWQ7XG4gICAgICAgIGlmIChpZCkgdGhpcy5zaW0uZGVjaWRlQmlsbChpZCwgJ2NsZWFyJyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnZmxhZy1iaWxsJzoge1xuICAgICAgICBjb25zdCBpZCA9IHRhcmdldC5kYXRhc2V0LmlkO1xuICAgICAgICBpZiAoaWQpIHRoaXMuc2ltLmRlY2lkZUJpbGwoaWQsICdmbGFnJyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnYXBwcm92ZS1jb250cmFjdCc6IHtcbiAgICAgICAgY29uc3QgaWQgPSB0YXJnZXQuZGF0YXNldC5pZDtcbiAgICAgICAgaWYgKGlkKSB0aGlzLnNpbS5kZWNpZGVDb250cmFjdChpZCwgJ2FwcHJvdmUnKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdlbmZvcmNlLWNvbnRyYWN0Jzoge1xuICAgICAgICBjb25zdCBpZCA9IHRhcmdldC5kYXRhc2V0LmlkO1xuICAgICAgICBpZiAoaWQpIHRoaXMuc2ltLmRlY2lkZUNvbnRyYWN0KGlkLCAnZW5mb3JjZScpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2FwcGx5LW5ldHRpbmcnOiB7XG4gICAgICAgIGNvbnN0IGlkID0gdGFyZ2V0LmRhdGFzZXQuaWQ7XG4gICAgICAgIGlmIChpZCkgdGhpcy5zaW0uYXBwbHlOZXR0aW5nKGlkKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdjbG9zZS1mYWlyJzpcbiAgICAgICAgdGhpcy5zaW0uY2xvc2VDdXJyZW50RmFpcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ25leHQtZmFpcic6XG4gICAgICAgIHRoaXMuc2ltLmFkdmFuY2VUb05leHRGYWlyKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAndHV0b3JpYWwtbmV4dCc6XG4gICAgICAgIHRoaXMuc2ltLm5leHRUdXRvcmlhbFN0ZXAoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICd0dXRvcmlhbC1wcmV2JzpcbiAgICAgICAgdGhpcy5zaW0ucHJldlR1dG9yaWFsU3RlcCgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3R1dG9yaWFsLXNraXAnOlxuICAgICAgICB0aGlzLnNpbS5maW5pc2hUdXRvcmlhbCgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2Rpc21pc3MtY29uY2VwdCc6XG4gICAgICAgIHRoaXMuc2ltLmRpc21pc3NDb25jZXB0KCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnb3Blbi1nbG9zc2FyeSc6XG4gICAgICAgIHRoaXMuc2ltLnRvZ2dsZUdsb3NzYXJ5KHRydWUpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2Nsb3NlLWdsb3NzYXJ5JzpcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlR2xvc3NhcnkoZmFsc2UpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2ZpbHRlci1nbG9zc2FyeSc6IHtcbiAgICAgICAgdGhpcy5nbG9zc2FyeUZpbHRlciA9IHRhcmdldC5kYXRhc2V0LmNhdCB8fCAnQWxsJztcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdwYXJjaG1lbnQnKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICd0b2dnbGUtbXV0ZSc6XG4gICAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3JlcGxheS10dXRvcmlhbCc6XG4gICAgICAgIHRoaXMuc2ltLnN0YXRlLmdsb3NzYXJ5T3BlbiA9IGZhbHNlO1xuICAgICAgICB0aGlzLnNpbS5zdGF0ZS50dXRvcmlhbEFjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMuc2ltLnN0YXRlLnR1dG9yaWFsU3RlcCA9IDA7XG4gICAgICAgIHRoaXMuc2ltLnN0YXRlLmFjdGl2ZVRhYiA9ICdiaWxscyc7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgncGFyY2htZW50Jyk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHJlbmRlcigpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgY29uc3QgZmFpciA9IHRoaXMuc2ltLmdldEN1cnJlbnRGYWlyKCk7XG5cbiAgICBpZiAocy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSB0aGlzLnJlbmRlclRpdGxlU2NyZWVuKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHMuc2NyZWVuID09PSAnZmFpcl9zdW1tYXJ5Jykge1xuICAgICAgdGhpcy5yb290LmlubmVySFRNTCA9IHRoaXMucmVuZGVyRmFpclN1bW1hcnlNb2RhbCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5yb290LmlubmVySFRNTCA9IHRoaXMucmVuZGVyVmljdG9yeU1vZGFsKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHMuZ2xvc3NhcnlPcGVuKSB7XG4gICAgICB0aGlzLnJvb3QuaW5uZXJIVE1MID0gdGhpcy5yZW5kZXJHbG9zc2FyeU1vZGFsKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCFzLnR1dG9yaWFsQWN0aXZlICYmIHMuYWN0aXZlQ29uY2VwdCkge1xuICAgICAgdGhpcy5yb290LmlubmVySFRNTCA9IHRoaXMucmVuZGVyQ29uY2VwdE1vZGFsKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcGVuZGluZyA9IHRoaXMuc2ltLmdldFBlbmRpbmdDb3VudHMoKTtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuXG4gICAgdGhpcy5yb290LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJkYXNoYm9hcmQtc2hlbGxcIj5cbiAgICAgICAgPGhlYWRlciBjbGFzcz1cInRvcC1iYXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmFpci1pZGVudGl0eVwiPlxuICAgICAgICAgICAgPGltZyBjbGFzcz1cIm1pbmktZW1ibGVtXCIgc3JjPVwiYXNzZXRzL2ltYWdlcy9mYWlyX2Jhbm5lcl9lbWJsZW0ucG5nXCIgYWx0PVwiQ2hhbXBhZ25lIEZhaXIgQ3Jlc3RcIiAvPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZhaXItdGl0bGUtYmxvY2tcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZhaXItY3ljbGUtcGlsbFwiPkZhaXIgJHtmYWlyLmluZGV4ICsgMX0gb2YgJHtGQUlSUy5sZW5ndGh9IFx1MDBCNyAke2ZhaXIubW9udGh9PC9kaXY+XG4gICAgICAgICAgICAgIDxoMSBjbGFzcz1cImZhaXItbmFtZVwiPiR7ZmFpci5uYW1lfTwvaDE+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtbWV0cmljc1wiIGFyaWEtbGFiZWw9XCJBY2NvdW50IE1ldHJpY3NcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtY2hpcFwiIHRpdGxlPVwiWW91ciBDbGVhcmluZ2hvdXNlIFRyZWFzdXJ5IGluIExpdnJlIFRvdXJub2lzXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWV0cmljLWxhYmVsXCI+VHJlYXN1cnk8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWV0cmljLXZhbHVlIGdvbGQtdGV4dFwiPiR7cy50cmVhc3VyeUxUfSBMVDwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy1jaGlwXCIgdGl0bGU9XCJSZXB1dGF0aW9uIHdpdGggRXVyb3BlYW4gTWVyY2hhbnQgR3VpbGRzXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWV0cmljLWxhYmVsXCI+R3VpbGQgVHJ1c3Q8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cnVzdC1yb3dcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJ1c3QtdHJhY2tcIj48ZGl2IGNsYXNzPVwidHJ1c3QtZmlsbFwiIHN0eWxlPVwid2lkdGg6JHtzLnRydXN0fSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldHJpYy12YWx1ZVwiPiR7cy50cnVzdH0lPC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy1jaGlwXCIgdGl0bGU9XCJIZWF2eSBzaWx2ZXIgY29pbiBjaGVzdHMga2VwdCBvZmYgdGhlIHJvYWRzIHRocm91Z2ggbmV0dGluZ1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldHJpYy1sYWJlbFwiPkNoZXN0cyBTYXZlZDwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZXRyaWMtdmFsdWUgY3JpbXNvbi10ZXh0XCI+JHtzLmNvaW5DaGVzdHNTYXZlZH08L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0b3AtYWN0aW9uc1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJpY29uLWJ0blwiIGRhdGEtYWN0aW9uPVwib3Blbi1nbG9zc2FyeVwiIGFyaWEtbGFiZWw9XCJPcGVuIEZhaXIgTWFzdGVyJ3MgR3VpZGUgR2xvc3NhcnlcIj5cbiAgICAgICAgICAgICAgRmFpciBHdWlkZVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImljb24tYnRuXCIgZGF0YS1hY3Rpb249XCJ0b2dnbGUtbXV0ZVwiIGFyaWEtbGFiZWw9XCIke211dGVkID8gJ1VubXV0ZSBhdWRpbycgOiAnTXV0ZSBhdWRpbyd9XCI+XG4gICAgICAgICAgICAgICR7bXV0ZWQgPyAnTXV0ZWQnIDogJ0F1ZGlvIE9uJ31cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2hlYWRlcj5cblxuICAgICAgICA8c2VjdGlvbiBjbGFzcz1cImZhaXItbm90aWNlLXN0cmlwXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm5vdGljZS1iYWRnZVwiPiR7ZmFpci50d2lzdFRpdGxlfTwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwibm90aWNlLXRleHRcIj4ke2ZhaXIudHdpc3REZXNjcmlwdGlvbn08L3A+XG4gICAgICAgIDwvc2VjdGlvbj5cblxuICAgICAgICA8bmF2IGNsYXNzPVwibGVkZ2VyLXRhYnNcIiByb2xlPVwidGFibGlzdFwiIGFyaWEtbGFiZWw9XCJMZWRnZXIgU2VjdGlvbnNcIj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICBpZD1cInRhYi1idG4tYmlsbHNcIlxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICByb2xlPVwidGFiXCJcbiAgICAgICAgICAgIGFyaWEtc2VsZWN0ZWQ9XCIke3MuYWN0aXZlVGFiID09PSAnYmlsbHMnfVwiXG4gICAgICAgICAgICBjbGFzcz1cImxlZGdlci10YWIgJHtzLmFjdGl2ZVRhYiA9PT0gJ2JpbGxzJyA/ICdhY3RpdmUnIDogJyd9XCJcbiAgICAgICAgICAgIGRhdGEtYWN0aW9uPVwic3dpdGNoLXRhYlwiXG4gICAgICAgICAgICBkYXRhLXRhYj1cImJpbGxzXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8c3Bhbj4xLiBCaWxscyBvZiBFeGNoYW5nZTwvc3Bhbj5cbiAgICAgICAgICAgICR7cGVuZGluZy5iaWxscyA+IDAgPyBgPHNwYW4gY2xhc3M9XCJ0YWItYmFkZ2VcIj4ke3BlbmRpbmcuYmlsbHN9PC9zcGFuPmAgOiBgPHNwYW4gY2xhc3M9XCJ0YWItYmFkZ2UgZG9uZVwiPlx1MjcxMzwvc3Bhbj5gfVxuICAgICAgICAgIDwvYnV0dG9uPlxuXG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgaWQ9XCJ0YWItYnRuLWNvbnRyYWN0c1wiXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIHJvbGU9XCJ0YWJcIlxuICAgICAgICAgICAgYXJpYS1zZWxlY3RlZD1cIiR7cy5hY3RpdmVUYWIgPT09ICdjb250cmFjdHMnfVwiXG4gICAgICAgICAgICBjbGFzcz1cImxlZGdlci10YWIgJHtzLmFjdGl2ZVRhYiA9PT0gJ2NvbnRyYWN0cycgPyAnYWN0aXZlJyA6ICcnfVwiXG4gICAgICAgICAgICBkYXRhLWFjdGlvbj1cInN3aXRjaC10YWJcIlxuICAgICAgICAgICAgZGF0YS10YWI9XCJjb250cmFjdHNcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxzcGFuPjIuIENvbnRyYWN0cyAmYW1wOyBTaGlwbWVudHM8L3NwYW4+XG4gICAgICAgICAgICAke3BlbmRpbmcuY29udHJhY3RzID4gMCA/IGA8c3BhbiBjbGFzcz1cInRhYi1iYWRnZVwiPiR7cGVuZGluZy5jb250cmFjdHN9PC9zcGFuPmAgOiBgPHNwYW4gY2xhc3M9XCJ0YWItYmFkZ2UgZG9uZVwiPlx1MjcxMzwvc3Bhbj5gfVxuICAgICAgICAgIDwvYnV0dG9uPlxuXG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgaWQ9XCJ0YWItYnRuLXNldHRsZW1lbnRcIlxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICByb2xlPVwidGFiXCJcbiAgICAgICAgICAgIGFyaWEtc2VsZWN0ZWQ9XCIke3MuYWN0aXZlVGFiID09PSAnc2V0dGxlbWVudCd9XCJcbiAgICAgICAgICAgIGNsYXNzPVwibGVkZ2VyLXRhYiAke3MuYWN0aXZlVGFiID09PSAnc2V0dGxlbWVudCcgPyAnYWN0aXZlJyA6ICcnfVwiXG4gICAgICAgICAgICBkYXRhLWFjdGlvbj1cInN3aXRjaC10YWJcIlxuICAgICAgICAgICAgZGF0YS10YWI9XCJzZXR0bGVtZW50XCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8c3Bhbj4zLiBTZXR0bGVtZW50ICZhbXA7IENsZWFyaW5nPC9zcGFuPlxuICAgICAgICAgICAgJHtwZW5kaW5nLm5ldHRpbmcgPiAwID8gYDxzcGFuIGNsYXNzPVwidGFiLWJhZGdlIGdvbGRcIj4ke3BlbmRpbmcubmV0dGluZ308L3NwYW4+YCA6IGA8c3BhbiBjbGFzcz1cInRhYi1iYWRnZSBkb25lXCI+XHUyNzEzPC9zcGFuPmB9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvbmF2PlxuXG4gICAgICAgIDxtYWluIGNsYXNzPVwibGVkZ2VyLW1haW5cIj5cbiAgICAgICAgICAke3MudHV0b3JpYWxBY3RpdmUgPyB0aGlzLnJlbmRlclR1dG9yaWFsQmFubmVyKCkgOiAnJ31cbiAgICAgICAgICAke3RoaXMucmVuZGVyQWN0aXZlVGFiKCl9XG4gICAgICAgIDwvbWFpbj5cblxuICAgICAgICA8ZGl2IGlkPVwidG9hc3Qtc2xvdFwiPjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMucmVuZGVyVG9hc3RPbmx5KCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRpdGxlU2NyZWVuKCk6IHN0cmluZyB7XG4gICAgY29uc3QgYmVzdCA9IHRoaXMuc2ltLnN0YXRlLmJlc3RTY29yZTtcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLW92ZXJsYXlcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWNoYXJ0ZXIgcGFyY2htZW50LWNhcmRcIj5cbiAgICAgICAgICA8aW1nIGNsYXNzPVwidGl0bGUtZW1ibGVtXCIgc3JjPVwiYXNzZXRzL2ltYWdlcy9mYWlyX2Jhbm5lcl9lbWJsZW0ucG5nXCIgYWx0PVwiVGhlIEZhaXIgTWFzdGVyJ3MgTGVkZ2VyIEd1aWxkIENyZXN0XCIgLz5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtZXllYnJvd1wiPkFubm8gRG9taW5pIDEzOTYgXHUwMEI3IENvdW50eSBvZiBDaGFtcGFnbmU8L2Rpdj5cbiAgICAgICAgICA8aDEgY2xhc3M9XCJ0aXRsZS1oZWFkaW5nXCI+VGhlIEZhaXIgTWFzdGVyJ3MgTGVkZ2VyPC9oMT5cbiAgICAgICAgICA8cCBjbGFzcz1cInRpdGxlLWxlYWRcIj5cbiAgICAgICAgICAgIFN0ZXAgaW50byB0aGUgc2hvZXMgb2YgdGhlIDxzdHJvbmc+Q2hhbXBhZ25lIEZhaXIgTWFzdGVyIG9mIEFjY291bnRzPC9zdHJvbmc+LlxuICAgICAgICAgICAgUmVjb25jaWxlIHNpbHZlciBjdXJyZW5jaWVzIGFjcm9zcyBzaXggcm90YXRpbmcgZmFpcnMsIGVuZm9yY2UgZ3VpbGQgd29vbCAmYW1wOyBzcGljZSBjb250cmFjdHMsXG4gICAgICAgICAgICBhbmQgbmV0IEV1cm9wZWFuIGJhbGFuY2VzIHdpdGhvdXQgaGF1bGluZyBoZWF2eSBjb2luIGNoZXN0cyFcbiAgICAgICAgICA8L3A+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtcGlsbGFyc1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhci1pdGVtXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+NiBSb3RhdGluZyBGYWlyczwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3Bhbj5MYWdueSB0byBUcm95ZXMgQ29sZDwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhci1pdGVtXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+U2lsdmVyIENvbnZlcnNpb24gRGlhbDwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3Bhbj5Hcm9vdCwgR3Jvc3NvICZhbXA7IERlbmllcjwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhci1pdGVtXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+Q2xlYXJpbmdob3VzZSBOZXR0aW5nPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxzcGFuPkNhbmNlbCBvdmVybGFwcGluZyBkZWJ0czwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWN0YS1yb3dcIj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tc3RhcnQtZ2FtZVwiIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInByaW1hcnktYnRuIGxhcmdlLWJ0blwiIGRhdGEtYWN0aW9uPVwic3RhcnQtZ2FtZVwiPlxuICAgICAgICAgICAgICBTdGFydCB0aGUgMTM5NiBMZWRnZXJcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgYmVzdCA+IDBcbiAgICAgICAgICAgICAgICA/IGA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInNlY29uZGFyeS1idG5cIiBkYXRhLWFjdGlvbj1cInN0YXJ0LXF1aWNrXCI+UXVpY2sgU3RhcnQgKFNraXAgVHV0b3JpYWwpPC9idXR0b24+YFxuICAgICAgICAgICAgICAgIDogJydcbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICR7YmVzdCA+IDAgPyBgPGRpdiBjbGFzcz1cImJlc3Qtc2NvcmUtbm90ZVwiPkhpZ2hlc3QgTWFzdGVyJ3MgU2NvcmU6IDxzdHJvbmc+JHtiZXN0fTwvc3Ryb25nPjwvZGl2PmAgOiAnJ31cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJBY3RpdmVUYWIoKTogc3RyaW5nIHtcbiAgICBjb25zdCB0YWIgPSB0aGlzLnNpbS5zdGF0ZS5hY3RpdmVUYWI7XG4gICAgaWYgKHRhYiA9PT0gJ2JpbGxzJykgcmV0dXJuIHRoaXMucmVuZGVyQmlsbHNUYWIoKTtcbiAgICBpZiAodGFiID09PSAnY29udHJhY3RzJykgcmV0dXJuIHRoaXMucmVuZGVyQ29udHJhY3RzVGFiKCk7XG4gICAgcmV0dXJuIHRoaXMucmVuZGVyU2V0dGxlbWVudFRhYigpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJCaWxsc1RhYigpOiBzdHJpbmcge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICBjb25zdCBmYWlyID0gdGhpcy5zaW0uZ2V0Q3VycmVudEZhaXIoKTtcbiAgICBjb25zdCBzZWxlY3RlZEJpbGwgPSBzLmJpbGxzLmZpbmQoKGIpID0+IGIuaWQgPT09IHMuc2VsZWN0ZWRCaWxsSWQpID8/IG51bGw7XG4gICAgY29uc3QgY29udmVydGVkTFQgPSB0aGlzLnNpbS5jb252ZXJ0VG9MaXZyZXMocy5kaWFsQ3VycmVuY3ksIHMuZGlhbEFtb3VudCk7XG5cbiAgICBjb25zdCBiaWxsc0h0bWwgPSBzLmJpbGxzXG4gICAgICAubWFwKChiaWxsKSA9PiB7XG4gICAgICAgIGNvbnN0IGN1ciA9IENVUlJFTkNJRVNbYmlsbC5mb3JlaWduQ3VycmVuY3ldO1xuICAgICAgICBjb25zdCBpc1NlbGVjdGVkID0gYmlsbC5pZCA9PT0gcy5zZWxlY3RlZEJpbGxJZDtcbiAgICAgICAgY29uc3Qgc3RhdHVzQ2xhc3MgPVxuICAgICAgICAgIGJpbGwuc3RhdHVzID09PSAncGVuZGluZydcbiAgICAgICAgICAgID8gaXNTZWxlY3RlZFxuICAgICAgICAgICAgICA/ICdzZWxlY3RlZCdcbiAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgICAgOiBiaWxsLm91dGNvbWVDb3JyZWN0XG4gICAgICAgICAgICAgID8gJ3Jlc29sdmVkLWdvb2QnXG4gICAgICAgICAgICAgIDogJ3Jlc29sdmVkLWJhZCc7XG5cbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8YXJ0aWNsZSBjbGFzcz1cImxlZGdlci1jYXJkIGJpbGwtY2FyZCAke3N0YXR1c0NsYXNzfVwiIGRhdGEtYmlsbC1pZD1cIiR7YmlsbC5pZH1cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXRvcC1yb3dcIj5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1raWNrZXJcIj4ke2JpbGwub3JpZ2luQ2l0eX0gXHUyMTkyICR7YmlsbC5kcmF3ZWV9PC9kaXY+XG4gICAgICAgICAgICAgICAgPGgzIGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7YmlsbC5kcmF3ZXJ9PC9oMz5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWFsLXBpbGwgJHtiaWxsLnNlYWxJbnRhY3QgPyAnc2VhbC1vaycgOiAnc2VhbC1icm9rZW4nfVwiPlxuICAgICAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgICAgICBiaWxsLnNlYWxJbnRhY3RcbiAgICAgICAgICAgICAgICAgICAgPyBgPGltZyBjbGFzcz1cInNlYWwtdGlueVwiIHNyYz1cImFzc2V0cy9pbWFnZXMvd2F4X3NlYWwucG5nXCIgYWx0PVwiSW50YWN0IFdheCBTZWFsXCIgLz48c3Bhbj5TZWFsIEludGFjdDwvc3Bhbj5gXG4gICAgICAgICAgICAgICAgICAgIDogYDxzcGFuPlx1MjcxNSBTZWFsIEJyb2tlbjwvc3Bhbj5gXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8cCBjbGFzcz1cImNhcmQtbm90ZVwiPiR7YmlsbC5ub3RlfTwvcD5cblxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJpbGwtZmlndXJlc1wiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmlndXJlLWJveFwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZmlnLWxhYmVsXCI+RHJhZnQgQW1vdW50PC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzdHJvbmcgY2xhc3M9XCJmaWctdmFsdWVcIiBzdHlsZT1cImNvbG9yOiR7Y3VyLmFjY2VudENvbG9yfVwiPiR7YmlsbC5mb3JlaWduQW1vdW50fSAke2JpbGwuZm9yZWlnbkN1cnJlbmN5fTwvc3Ryb25nPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZpZ3VyZS1hcnJvd1wiPlx1MjE5MjwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmlndXJlLWJveFwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZmlnLWxhYmVsXCI+Q2xhaW1lZCBWYWx1ZTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3Ryb25nIGNsYXNzPVwiZmlnLXZhbHVlXCI+JHtiaWxsLmNsYWltZWRMaXZyZXN9IExUPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIGJpbGwuc3RhdHVzID09PSAncGVuZGluZydcbiAgICAgICAgICAgICAgICA/IGBcbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJnaG9zdC1idG5cIiBkYXRhLWFjdGlvbj1cInNlbGVjdC1iaWxsXCIgZGF0YS1pZD1cIiR7YmlsbC5pZH1cIj5cbiAgICAgICAgICAgICAgICAgICAgICBDaGVjayBpbiBEaWFsXG4gICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImFwcHJvdmUtYnRuXCIgZGF0YS1hY3Rpb249XCJjbGVhci1iaWxsXCIgZGF0YS1pZD1cIiR7YmlsbC5pZH1cIj5cbiAgICAgICAgICAgICAgICAgICAgICBDbGVhciBCaWxsXG4gICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImZsYWctYnRuXCIgZGF0YS1hY3Rpb249XCJmbGFnLWJpbGxcIiBkYXRhLWlkPVwiJHtiaWxsLmlkfVwiPlxuICAgICAgICAgICAgICAgICAgICAgIEZsYWcgRXJyb3JcbiAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgICAgICAgICAgOiBgXG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1mZWVkYmFjayAke2JpbGwub3V0Y29tZUNvcnJlY3QgPyAnZ29vZCcgOiAnYmFkJ31cIj5cbiAgICAgICAgICAgICAgICAgICAgPHN0cm9uZz4ke2JpbGwuc3RhdHVzID09PSAnY2xlYXJlZCcgPyAnQ2xlYXJlZCcgOiAnRmxhZ2dlZCd9Ojwvc3Ryb25nPiAke2JpbGwuZmVlZGJhY2tUZXh0fVxuICAgICAgICAgICAgICAgICAgPC9kaXY+YFxuICAgICAgICAgICAgfVxuICAgICAgICAgIDwvYXJ0aWNsZT5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICBjb25zdCBhbGxCaWxsc0RvbmUgPSBzLmJpbGxzLmV2ZXJ5KChiKSA9PiBiLnN0YXR1cyAhPT0gJ3BlbmRpbmcnKTtcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwiYmlsbHMtbGF5b3V0XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJiaWxscy1jb2x1bW5cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29sdW1uLWhlYWRlclwiPlxuICAgICAgICAgICAgPGgyIGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPkluY29taW5nIEJpbGxzIG9mIEV4Y2hhbmdlPC9oMj5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwic2VjdGlvbi1zdWJcIj5DaGVjayBlYWNoIGRyYWZ0J3Mgd2F4IHNlYWwgYW5kIHZlcmlmeSB0aGUgc2lsdmVyIGNvbnZlcnNpb24gb24gdGhlIGJyYXNzIGRpYWwuPC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXN0YWNrXCI+XG4gICAgICAgICAgICAke2JpbGxzSHRtbH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgYWxsQmlsbHNEb25lXG4gICAgICAgICAgICAgID8gYFxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJuZXh0LXN0ZXAtYmFubmVyXCI+XG4gICAgICAgICAgICAgICAgICA8c3Bhbj5BbGwgQmlsbHMgb2YgRXhjaGFuZ2UgcmV2aWV3ZWQgZm9yICR7ZmFpci5uYW1lfSE8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInByaW1hcnktYnRuXCIgZGF0YS1hY3Rpb249XCJzd2l0Y2gtdGFiXCIgZGF0YS10YWI9XCJjb250cmFjdHNcIj5cbiAgICAgICAgICAgICAgICAgICAgUHJvY2VlZCB0byBDb250cmFjdHMgXHUyMTkyXG4gICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgICAgICAgIDogJydcbiAgICAgICAgICB9XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgICR7cmVuZGVyQ3VycmVuY3lEaWFsSHRtbCh7XG4gICAgICAgICAgcmF0ZXM6IGZhaXIucmF0ZXMsXG4gICAgICAgICAgY3VycmVuY3k6IHMuZGlhbEN1cnJlbmN5LFxuICAgICAgICAgIGFtb3VudDogcy5kaWFsQW1vdW50LFxuICAgICAgICAgIGNvbnZlcnRlZExULFxuICAgICAgICAgIHNlbGVjdGVkQmlsbCxcbiAgICAgICAgfSl9XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDb250cmFjdHNUYWIoKTogc3RyaW5nIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgY29uc3QgZmFpciA9IHRoaXMuc2ltLmdldEN1cnJlbnRGYWlyKCk7XG5cbiAgICBjb25zdCBjYXJkc0h0bWwgPSBzLmNvbnRyYWN0c1xuICAgICAgLm1hcCgoYykgPT4ge1xuICAgICAgICBjb25zdCBpY29uU3JjID1cbiAgICAgICAgICBjLmNvbW1vZGl0eSA9PT0gJ3dvb2wnXG4gICAgICAgICAgICA/ICdhc3NldHMvaW1hZ2VzL3dvb2xfYmFsZV9pY29uLnBuZydcbiAgICAgICAgICAgIDogJ2Fzc2V0cy9pbWFnZXMvc3BpY2VfY3JhdGVfaWNvbi5wbmcnO1xuICAgICAgICBjb25zdCBsYXRlID0gYy5hcnJpdmVkRGF5ID4gYy5wcm9taXNlZERheTtcbiAgICAgICAgY29uc3QgZ3JhZGVCYWQgPVxuICAgICAgICAgIGMuZGVsaXZlcmVkR3JhZGUgPT09ICdEYW1hZ2VkJyB8fFxuICAgICAgICAgIChjLnJlcXVpcmVkR3JhZGUgPT09ICdGaXJzdC1HcmFkZScgJiYgYy5kZWxpdmVyZWRHcmFkZSAhPT0gJ0ZpcnN0LUdyYWRlJyk7XG5cbiAgICAgICAgY29uc3Qgc3RhdHVzQ2xhc3MgPVxuICAgICAgICAgIGMuc3RhdHVzID09PSAncGVuZGluZycgPyAnJyA6IGMub3V0Y29tZUNvcnJlY3QgPyAncmVzb2x2ZWQtZ29vZCcgOiAncmVzb2x2ZWQtYmFkJztcblxuICAgICAgICByZXR1cm4gYFxuICAgICAgICAgIDxhcnRpY2xlIGNsYXNzPVwibGVkZ2VyLWNhcmQgY29udHJhY3QtY2FyZCAke3N0YXR1c0NsYXNzfVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyYWN0LWhlYWRcIj5cbiAgICAgICAgICAgICAgPGltZyBjbGFzcz1cImNhcmdvLWljb25cIiBzcmM9XCIke2ljb25TcmN9XCIgYWx0PVwiJHtjLmNvbW1vZGl0eSA9PT0gJ3dvb2wnID8gJ0ZsZW1pc2ggV29vbCBCYWxlJyA6ICdJdGFsaWFuIFNwaWNlIENoZXN0J31cIiAvPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJhY3QtaGVhZC10ZXh0XCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQta2lja2VyXCI+JHtjLm9yaWdpbkNpdHl9IFx1MjE5MiAke2MuYnV5ZXJDaXR5fSBcdTAwQjcgJHtjLnF1YW50aXR5TGFiZWx9PC9kaXY+XG4gICAgICAgICAgICAgICAgPGgzIGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7Yy50aXRsZX08L2gzPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb250cmFjdC1ndWlsZFwiPiR7Yy5tZXJjaGFudEd1aWxkfSBcdTAwQjcgVmFsdWU6IDxzdHJvbmc+JHtjLnZhbHVlTGl2cmVzfSBMVDwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaW5zcGVjdGlvbi1ncmlkXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJpbnNwZWN0LWNlbGwgJHtsYXRlID8gJ2NlbGwtYWxlcnQnIDogJ2NlbGwtb2snfVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZmlnLWxhYmVsXCI+RGVsaXZlcnkgU2NoZWR1bGU8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHN0cm9uZz5EYXkgJHtjLmFycml2ZWREYXl9IC8gRHVlIERheSAke2MucHJvbWlzZWREYXl9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpbnNwZWN0LXRhZ1wiPiR7bGF0ZSA/ICdMYXRlIEFycml2YWwnIDogJ09uIFRpbWUnfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJpbnNwZWN0LWNlbGwgJHtncmFkZUJhZCA/ICdjZWxsLWFsZXJ0JyA6ICdjZWxsLW9rJ31cIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImZpZy1sYWJlbFwiPkNhcmdvIFF1YWxpdHk8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHN0cm9uZz4ke2MuZGVsaXZlcmVkR3JhZGV9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpbnNwZWN0LXRhZ1wiPlJlcXVpcmVkOiAke2MucmVxdWlyZWRHcmFkZX08L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaW5zcGVjdC1jZWxsICR7Yy5zZWFsSW50YWN0ID8gJ2NlbGwtb2snIDogJ2NlbGwtYWxlcnQnfVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZmlnLWxhYmVsXCI+R3VpbGQgV2F4IFNlYWw8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHN0cm9uZz4ke2Muc2VhbEludGFjdCA/ICdJbnRhY3QnIDogJ0Jyb2tlbid9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpbnNwZWN0LXRhZ1wiPiR7Yy5zZWFsSW50YWN0ID8gJ1ZlcmlmaWVkJyA6ICdUYW1wZXJlZCEnfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgYy5zdGF0dXMgPT09ICdwZW5kaW5nJ1xuICAgICAgICAgICAgICAgID8gYFxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImFwcHJvdmUtYnRuXCIgZGF0YS1hY3Rpb249XCJhcHByb3ZlLWNvbnRyYWN0XCIgZGF0YS1pZD1cIiR7Yy5pZH1cIj5cbiAgICAgICAgICAgICAgICAgICAgICBBcHByb3ZlIFNoaXBtZW50XG4gICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImZsYWctYnRuXCIgZGF0YS1hY3Rpb249XCJlbmZvcmNlLWNvbnRyYWN0XCIgZGF0YS1pZD1cIiR7Yy5pZH1cIj5cbiAgICAgICAgICAgICAgICAgICAgICBFbmZvcmNlIGluIENvdXJ0XG4gICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+YFxuICAgICAgICAgICAgICAgIDogYFxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtZmVlZGJhY2sgJHtjLm91dGNvbWVDb3JyZWN0ID8gJ2dvb2QnIDogJ2JhZCd9XCI+XG4gICAgICAgICAgICAgICAgICAgIDxzdHJvbmc+JHtjLnN0YXR1cyA9PT0gJ2FwcHJvdmVkJyA/ICdBcHByb3ZlZCcgOiAnQ291cnQgRW5mb3JjZWQnfTo8L3N0cm9uZz4gJHtjLmZlZWRiYWNrVGV4dH1cbiAgICAgICAgICAgICAgICAgIDwvZGl2PmBcbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L2FydGljbGU+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3QgYWxsRG9uZSA9IHMuY29udHJhY3RzLmV2ZXJ5KChjKSA9PiBjLnN0YXR1cyAhPT0gJ3BlbmRpbmcnKTtcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY29udHJhY3RzLWxheW91dFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29sdW1uLWhlYWRlclwiPlxuICAgICAgICAgIDxoMiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj5GbGVtaXNoIFdvb2wgJmFtcDsgSXRhbGlhbiBTcGljZSBDb250cmFjdHM8L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwic2VjdGlvbi1zdWJcIj5Db21wYXJlIGRlbGl2ZXJ5IGRheSwgY2FyZ28gcXVhbGl0eSwgYW5kIGd1aWxkIHNlYWwgYWdhaW5zdCBjb250cmFjdCB0ZXJtcy4gRW5mb3JjZSBicmVhY2hlcyBpbiB0aGUgTWVyY2hhbnQgQ291cnQuPC9wPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJhY3RzLWdyaWRcIj5cbiAgICAgICAgICAke2NhcmRzSHRtbH1cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgJHtcbiAgICAgICAgICBhbGxEb25lXG4gICAgICAgICAgICA/IGBcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm5leHQtc3RlcC1iYW5uZXJcIj5cbiAgICAgICAgICAgICAgICA8c3Bhbj5BbGwgJHtmYWlyLm5hbWV9IGd1aWxkIGNvbnRyYWN0cyBhZGp1ZGljYXRlZCE8L3NwYW4+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJwcmltYXJ5LWJ0blwiIGRhdGEtYWN0aW9uPVwic3dpdGNoLXRhYlwiIGRhdGEtdGFiPVwic2V0dGxlbWVudFwiPlxuICAgICAgICAgICAgICAgICAgUHJvY2VlZCB0byBTZXR0bGVtZW50ICZhbXA7IENsZWFyaW5nIFx1MjE5MlxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNldHRsZW1lbnRUYWIoKTogc3RyaW5nIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgY29uc3QgZmFpciA9IHRoaXMuc2ltLmdldEN1cnJlbnRGYWlyKCk7XG4gICAgY29uc3QgcGVuZGluZyA9IHRoaXMuc2ltLmdldFBlbmRpbmdDb3VudHMoKTtcbiAgICBjb25zdCBjYW5DbG9zZSA9IHRoaXMuc2ltLmNhbkNsb3NlRmFpcigpO1xuXG4gICAgY29uc3QgZ3Jvc3NUb3RhbCA9IHMuZGVidHMucmVkdWNlKChhY2MsIGQpID0+IGFjYyArIGQub3JpZ2luYWxBbW91bnRMVCwgMCk7XG4gICAgY29uc3QgcmVtYWluaW5nVG90YWwgPSBzLmRlYnRzLnJlZHVjZSgoYWNjLCBkKSA9PiBhY2MgKyBkLmFtb3VudExULCAwKTtcbiAgICBjb25zdCBjbGVhcmVkQnlOZXR0aW5nID0gZ3Jvc3NUb3RhbCAtIHJlbWFpbmluZ1RvdGFsO1xuICAgIGNvbnN0IHBjdENsZWFyZWQgPSBncm9zc1RvdGFsID4gMCA/IE1hdGgucm91bmQoKGNsZWFyZWRCeU5ldHRpbmcgLyBncm9zc1RvdGFsKSAqIDEwMCkgOiAwO1xuXG4gICAgY29uc3QgZGVidHNIdG1sID0gcy5kZWJ0c1xuICAgICAgLm1hcCgoZCkgPT4ge1xuICAgICAgICBjb25zdCByZWR1Y2VkID0gZC5hbW91bnRMVCA8IGQub3JpZ2luYWxBbW91bnRMVDtcbiAgICAgICAgY29uc3QgemVyb2VkID0gZC5hbW91bnRMVCA9PT0gMDtcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVidC1yb3cgJHt6ZXJvZWQgPyAnZGVidC16ZXJvJyA6IHJlZHVjZWQgPyAnZGVidC1yZWR1Y2VkJyA6ICcnfVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRlYnQtcm91dGVcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke2QuZnJvbUNpdHl9PC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZGVidC1hcnJvd1wiPm93ZXMgXHUyMTkyPC9zcGFuPlxuICAgICAgICAgICAgICA8c3Ryb25nPiR7ZC50b0NpdHl9PC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZGVidC1nb29kc1wiPigke2QuZ29vZHNOb3RlfSk8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJkZWJ0LWFtb3VudHNcIj5cbiAgICAgICAgICAgICAgJHtyZWR1Y2VkID8gYDxzcGFuIGNsYXNzPVwiZGVidC1vbGRcIj4ke2Qub3JpZ2luYWxBbW91bnRMVH0gTFQ8L3NwYW4+YCA6ICcnfVxuICAgICAgICAgICAgICA8c3Ryb25nIGNsYXNzPVwiZGVidC1ub3dcIj4ke3plcm9lZCA/ICcwIExUIChDbGVhcmVkISknIDogYCR7ZC5hbW91bnRMVH0gTFRgfTwvc3Ryb25nPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3Qgb3Bwc0h0bWwgPSBzLm5ldHRpbmdPcHBvcnR1bml0aWVzXG4gICAgICAubWFwKChvcHApID0+IHtcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibmV0dGluZy1jYXJkICR7b3BwLmFwcGxpZWQgPyAnbmV0dGluZy1kb25lJyA6ICcnfVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm5ldHRpbmctaW5mb1wiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibmV0dGluZy10aXRsZVwiPiR7b3BwLnRpdGxlfTwvZGl2PlxuICAgICAgICAgICAgICA8cCBjbGFzcz1cIm5ldHRpbmctZGVzY1wiPiR7b3BwLmRlc2NyaXB0aW9ufTwvcD5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm5ldHRpbmctcmV3YXJkXCI+U2F2ZXMgPHN0cm9uZz4ke29wcC5jaGVzdHNTYXZlZH0gQ29pbiBDaGVzdHM8L3N0cm9uZz4gXHUwMEI3IENhbmNlbHMgJHtvcHAub2Zmc2V0QW1vdW50TFR9IExUIHBlciBsZWc8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm5ldHRpbmctY3RhXCI+XG4gICAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgICAgb3BwLmFwcGxpZWRcbiAgICAgICAgICAgICAgICAgID8gYDxzcGFuIGNsYXNzPVwic3RhbXBlZC1iYWRnZVwiPlx1MjcxMyBOZXR0ZWQ8L3NwYW4+YFxuICAgICAgICAgICAgICAgICAgOiBgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJwcmltYXJ5LWJ0blwiIGRhdGEtYWN0aW9uPVwiYXBwbHktbmV0dGluZ1wiIGRhdGEtaWQ9XCIke29wcC5pZH1cIj5OZXQgQmFsYW5jZXM8L2J1dHRvbj5gXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwic2V0dGxlbWVudC1sYXlvdXRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNldHRsZW1lbnQtc3VtbWFyeS1iYXIgcGFyY2htZW50LWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2V0dGxlLXN0YXRcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZmlnLWxhYmVsXCI+R3Jvc3MgRGVidHM8L3NwYW4+XG4gICAgICAgICAgICA8c3Ryb25nPiR7Z3Jvc3NUb3RhbH0gTFQ8L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2V0dGxlLXN0YXRcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZmlnLWxhYmVsXCI+Q2FuY2VsZWQgYnkgTmV0dGluZzwvc3Bhbj5cbiAgICAgICAgICAgIDxzdHJvbmcgY2xhc3M9XCJnb29kLXRleHRcIj4ke2NsZWFyZWRCeU5ldHRpbmd9IExUICgke3BjdENsZWFyZWR9JSk8L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2V0dGxlLXN0YXRcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZmlnLWxhYmVsXCI+UGh5c2ljYWwgU2lsdmVyIExlZnQ8L3NwYW4+XG4gICAgICAgICAgICA8c3Ryb25nIGNsYXNzPVwiY3JpbXNvbi10ZXh0XCI+JHtyZW1haW5pbmdUb3RhbH0gTFQ8L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNldHRsZW1lbnQtY29sdW1uc1wiPlxuICAgICAgICAgIDxzZWN0aW9uIGNsYXNzPVwicGFyY2htZW50LWNhcmQgc2V0dGxlbWVudC1ib3hcIj5cbiAgICAgICAgICAgIDxoMiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj5DbGVhcmluZ2hvdXNlIE5ldHRpbmcgT2Zmc2V0czwvaDI+XG4gICAgICAgICAgICA8cCBjbGFzcz1cInNlY3Rpb24tc3ViXCI+Q2FuY2VsIG92ZXJsYXBwaW5nIGRlYnRzIGJldHdlZW4gY2l0aWVzIHNvIG1lcmNoYW50cyBrZWVwIGhlYXZ5IHNpbHZlciBjaGVzdHMgb2ZmIHRoZSByb2Fkcy48L3A+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibmV0dGluZy1saXN0XCI+XG4gICAgICAgICAgICAgICR7b3Bwc0h0bWx9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L3NlY3Rpb24+XG5cbiAgICAgICAgICA8c2VjdGlvbiBjbGFzcz1cInBhcmNobWVudC1jYXJkIHNldHRsZW1lbnQtYm94XCI+XG4gICAgICAgICAgICA8aDIgY2xhc3M9XCJzZWN0aW9uLXRpdGxlXCI+SW50ZXItQ2l0eSBEZWJ0IExlZGdlcjwvaDI+XG4gICAgICAgICAgICA8cCBjbGFzcz1cInNlY3Rpb24tc3ViXCI+V2F0Y2ggYmlsYXRlcmFsIGJhbGFuY2VzIHNocmluayBhcyB5b3UgbmV0IG9wcG9zaW5nIGNsYWltcy48L3A+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVidC1saXN0XCI+XG4gICAgICAgICAgICAgICR7ZGVidHNIdG1sfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2xvc2UtZmFpci1iYXIgcGFyY2htZW50LWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2xvc2UtZmFpci1zdGF0dXNcIj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIGNhbkNsb3NlXG4gICAgICAgICAgICAgICAgPyBgPHN0cm9uZz5SZWFkeSB0byBTZWFsICR7ZmFpci5uYW1lfSE8L3N0cm9uZz4gJHtcbiAgICAgICAgICAgICAgICAgICAgcGVuZGluZy5uZXR0aW5nID4gMFxuICAgICAgICAgICAgICAgICAgICAgID8gYFRpcDogWW91IHN0aWxsIGhhdmUgJHtwZW5kaW5nLm5ldHRpbmd9IG5ldHRpbmcgb2Zmc2V0KHMpIGF2YWlsYWJsZSBmb3IgYm9udXMgQ29pbiBDaGVzdHMgU2F2ZWQuYFxuICAgICAgICAgICAgICAgICAgICAgIDogJ0FsbCBiaWxscywgY29udHJhY3RzLCBhbmQgbmV0dGluZyBvZmZzZXRzIGFyZSBjb21wbGV0ZSEnXG4gICAgICAgICAgICAgICAgICB9YFxuICAgICAgICAgICAgICAgIDogYDxzdHJvbmc+QmVmb3JlIGNsb3NpbmcgJHtmYWlyLm5hbWV9Ojwvc3Ryb25nPiBGaW5pc2ggJHtwZW5kaW5nLmJpbGxzfSBwZW5kaW5nIGJpbGwocykgYW5kICR7cGVuZGluZy5jb250cmFjdHN9IHBlbmRpbmcgY29udHJhY3QocykuYFxuICAgICAgICAgICAgfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgY2xhc3M9XCJwcmltYXJ5LWJ0biBsYXJnZS1idG5cIlxuICAgICAgICAgICAgZGF0YS1hY3Rpb249XCJjbG9zZS1mYWlyXCJcbiAgICAgICAgICAgICR7Y2FuQ2xvc2UgPyAnJyA6ICdhcmlhLWRpc2FibGVkPVwidHJ1ZVwiJ31cbiAgICAgICAgICA+XG4gICAgICAgICAgICAke2ZhaXIuaW5kZXggPj0gRkFJUlMubGVuZ3RoIC0gMSA/ICdTZWFsIEZpbmFsIDEzOTYgQ2hhcnRlcicgOiAnQ2xvc2UgRmFpciAmIEFkdmFuY2UgXHUyMTkyJ31cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUdXRvcmlhbEJhbm5lcigpOiBzdHJpbmcge1xuICAgIGNvbnN0IGlkeCA9IHRoaXMuc2ltLnN0YXRlLnR1dG9yaWFsU3RlcDtcbiAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbaWR4XTtcbiAgICBpZiAoIXN0ZXApIHJldHVybiAnJztcbiAgICBjb25zdCBpc0xhc3QgPSBpZHggPj0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoIC0gMTtcblxuICAgIHJldHVybiBgXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cInR1dG9yaWFsLWRvY2sgcGFyY2htZW50LWNhcmRcIiBhcmlhLWxhYmVsPVwiR3VpZGVkIFR1dG9yaWFsXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC1kb2NrLWhlYWRcIj5cbiAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWV5ZWJyb3dcIj5JbnRlcmFjdGl2ZSBUdXRvcmlhbCBcdTAwQjcgU3RlcCAke2lkeCArIDF9IG9mICR7VFVUT1JJQUxfU1RFUFMubGVuZ3RofTwvZGl2PlxuICAgICAgICAgICAgPGgyIGNsYXNzPVwidHV0b3JpYWwtZG9jay10aXRsZVwiPiR7c3RlcC50aXRsZX08L2gyPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC1kb2NrLWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiZ2hvc3QtYnRuXCIgZGF0YS1hY3Rpb249XCJ0dXRvcmlhbC1za2lwXCI+U2tpcDwvYnV0dG9uPlxuICAgICAgICAgICAgJHtpZHggPiAwID8gYDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwic2Vjb25kYXJ5LWJ0blwiIGRhdGEtYWN0aW9uPVwidHV0b3JpYWwtcHJldlwiPkJhY2s8L2J1dHRvbj5gIDogJyd9XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInByaW1hcnktYnRuXCIgZGF0YS1hY3Rpb249XCJ0dXRvcmlhbC1uZXh0XCI+XG4gICAgICAgICAgICAgICR7aXNMYXN0ID8gJ0ZpbmlzaCBHdWlkZScgOiAnTmV4dCBTdGVwIFx1MjE5Mid9XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxwIGNsYXNzPVwidHV0b3JpYWwtZG9jay1ib2R5XCI+JHtzdGVwLmJvZHl9PC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidHV0b3JpYWwtZG9jay10aXBcIj48c3Ryb25nPlJlYWwtV29ybGQgTGluazo8L3N0cm9uZz4gJHtzdGVwLnJlYWxXb3JsZFRpcH08L2Rpdj5cbiAgICAgIDwvc2VjdGlvbj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDb25jZXB0TW9kYWwoKTogc3RyaW5nIHtcbiAgICBjb25zdCBrZXkgPSB0aGlzLnNpbS5zdGF0ZS5hY3RpdmVDb25jZXB0O1xuICAgIGlmICgha2V5KSByZXR1cm4gJyc7XG4gICAgY29uc3QgaW5mbyA9IENPTkNFUFRfRVhQTEFOQVRJT05TW2tleV07XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbW9kYWw9XCJ0cnVlXCIgYXJpYS1sYWJlbGxlZGJ5PVwiY29uY2VwdC10aXRsZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZCBwYXJjaG1lbnQtY2FyZCBjb25jZXB0LWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZXllYnJvd1wiPiR7aW5mby5iYWRnZX08L2Rpdj5cbiAgICAgICAgICA8aDIgaWQ9XCJjb25jZXB0LXRpdGxlXCIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7aW5mby50aXRsZX08L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwibW9kYWwtYm9keVwiPiR7aW5mby5zdW1tYXJ5fTwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaG93LXRvLWJveFwiPlxuICAgICAgICAgICAgPHN0cm9uZz5BdCBZb3VyIERlc2s6PC9zdHJvbmc+ICR7aW5mby5ob3dUb1BsYXl9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlYWwtd29ybGQtYm94XCI+XG4gICAgICAgICAgICAke2luZm8ucmVhbFdvcmxkTGlua31cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyIGVuZFwiPlxuICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJwcmltYXJ5LWJ0blwiIGRhdGEtYWN0aW9uPVwiZGlzbWlzcy1jb25jZXB0XCI+R290IEl0LCBNYXN0ZXIhPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyR2xvc3NhcnlNb2RhbCgpOiBzdHJpbmcge1xuICAgIGNvbnN0IGNhdGVnb3JpZXMgPSBbJ0FsbCcsICdDdXJyZW5jeScsICdDbGVhcmluZ2hvdXNlJywgJ0xhdyAmIEd1aWxkcycsICdIaXN0b3J5J107XG4gICAgY29uc3QgZmlsdGVyZWQgPVxuICAgICAgdGhpcy5nbG9zc2FyeUZpbHRlciA9PT0gJ0FsbCdcbiAgICAgICAgPyBHTE9TU0FSWV9FTlRSSUVTXG4gICAgICAgIDogR0xPU1NBUllfRU5UUklFUy5maWx0ZXIoKGcpID0+IGcuY2F0ZWdvcnkgPT09IHRoaXMuZ2xvc3NhcnlGaWx0ZXIpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLW1vZGFsPVwidHJ1ZVwiIGFyaWEtbGFiZWxsZWRieT1cImdsb3NzYXJ5LXRpdGxlXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jYXJkIHBhcmNobWVudC1jYXJkIGdsb3NzYXJ5LWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaGVhZFwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWV5ZWJyb3dcIj5GYWlyIE1hc3RlcidzIEd1aWRlIFx1MDBCNyBQbGFpbi1FbmdsaXNoIEdsb3NzYXJ5PC9kaXY+XG4gICAgICAgICAgICAgIDxoMiBpZD1cImdsb3NzYXJ5LXRpdGxlXCIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPjEzOTYgVHJhZGUgJmFtcDsgQWNjb3VudGluZyBUZXJtczwvaDI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiZ2hvc3QtYnRuXCIgZGF0YS1hY3Rpb249XCJjbG9zZS1nbG9zc2FyeVwiIGFyaWEtbGFiZWw9XCJDbG9zZSBHbG9zc2FyeVwiPlx1MjcxNSBDbG9zZTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWZpbHRlcnNcIj5cbiAgICAgICAgICAgICR7Y2F0ZWdvcmllc1xuICAgICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAgIChjYXQpID0+IGBcbiAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwiZmlsdGVyLWNoaXAgJHt0aGlzLmdsb3NzYXJ5RmlsdGVyID09PSBjYXQgPyAnYWN0aXZlJyA6ICcnfVwiXG4gICAgICAgICAgICAgICAgICAgIGRhdGEtYWN0aW9uPVwiZmlsdGVyLWdsb3NzYXJ5XCJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS1jYXQ9XCIke2NhdH1cIlxuICAgICAgICAgICAgICAgICAgPiR7Y2F0fTwvYnV0dG9uPmAsXG4gICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWxpc3RcIj5cbiAgICAgICAgICAgICR7ZmlsdGVyZWRcbiAgICAgICAgICAgICAgLm1hcChcbiAgICAgICAgICAgICAgICAoaXRlbSkgPT4gYFxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LXRlcm0tcm93XCI+XG4gICAgICAgICAgICAgICAgICAgICAgPHN0cm9uZz4ke2l0ZW0udGVybX08L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdsb3NzYXJ5LWNhdFwiPiR7aXRlbS5jYXRlZ29yeX08L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8cD4ke2l0ZW0ucGxhaW5EZWZpbml0aW9ufTwvcD5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWV4XCI+PGVtPkV4YW1wbGU6PC9lbT4gJHtpdGVtLmV4YW1wbGV9PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5gLFxuICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1mb290ZXJcIj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwic2Vjb25kYXJ5LWJ0blwiIGRhdGEtYWN0aW9uPVwicmVwbGF5LXR1dG9yaWFsXCI+UmVwbGF5IEd1aWRlZCBUdXRvcmlhbDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJwcmltYXJ5LWJ0blwiIGRhdGEtYWN0aW9uPVwiY2xvc2UtZ2xvc3NhcnlcIj5SZXR1cm4gdG8gTGVkZ2VyPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRmFpclN1bW1hcnlNb2RhbCgpOiBzdHJpbmcge1xuICAgIGNvbnN0IHN1bSA9IHRoaXMuc2ltLnN0YXRlLmxhc3RTdW1tYXJ5O1xuICAgIGlmICghc3VtKSByZXR1cm4gJyc7XG4gICAgY29uc3QgbmV4dEZhaXIgPSBGQUlSU1tzdW0uZmFpckluZGV4ICsgMV07XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbW9kYWw9XCJ0cnVlXCIgYXJpYS1sYWJlbGxlZGJ5PVwic3VtbWFyeS10aXRsZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZCBwYXJjaG1lbnQtY2FyZCBzdW1tYXJ5LWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zZWFsLXJvd1wiPlxuICAgICAgICAgICAgPGltZyBjbGFzcz1cInN1bW1hcnktc2VhbFwiIHNyYz1cImFzc2V0cy9pbWFnZXMvd2F4X3NlYWwucG5nXCIgYWx0PVwiRmFpciBTZWFsZWRcIiAvPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWV5ZWJyb3dcIj5GYWlyICR7c3VtLmZhaXJJbmRleCArIDF9IG9mIDYgQ2xvc2VkPC9kaXY+XG4gICAgICAgICAgICAgIDxoMiBpZD1cInN1bW1hcnktdGl0bGVcIiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtzdW0uZmFpck5hbWV9IFRhbGxpZWQhPC9oMj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdyYWRlLWJhZGdlXCI+JHtzdW0uZ3JhZGV9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1ncmlkXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+XG4gICAgICAgICAgICAgIDxzcGFuPkJpbGxzIFZlcmlmaWVkPC9zcGFuPlxuICAgICAgICAgICAgICA8c3Ryb25nPiR7c3VtLmJpbGxzQ29ycmVjdH0gLyAke3N1bS5iaWxsc1RvdGFsfTwvc3Ryb25nPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+XG4gICAgICAgICAgICAgIDxzcGFuPkNvbnRyYWN0cyBKdWRnZWQ8L3NwYW4+XG4gICAgICAgICAgICAgIDxzdHJvbmc+JHtzdW0uY29udHJhY3RzQ29ycmVjdH0gLyAke3N1bS5jb250cmFjdHNUb3RhbH08L3N0cm9uZz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPlxuICAgICAgICAgICAgICA8c3Bhbj5OZXR0aW5nIEFwcGxpZWQ8L3NwYW4+XG4gICAgICAgICAgICAgIDxzdHJvbmc+JHtzdW0ubmV0dGluZ0RvbmV9IC8gJHtzdW0ubmV0dGluZ1RvdGFsfTwvc3Ryb25nPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+XG4gICAgICAgICAgICAgIDxzcGFuPkNoZXN0cyBTYXZlZDwvc3Bhbj5cbiAgICAgICAgICAgICAgPHN0cm9uZyBjbGFzcz1cImNyaW1zb24tdGV4dFwiPiske3N1bS5jaGVzdHNTYXZlZFRoaXNGYWlyfTwvc3Ryb25nPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgbmV4dEZhaXJcbiAgICAgICAgICAgICAgPyBgXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm5leHQtZmFpci1wcmV2aWV3XCI+XG4gICAgICAgICAgICAgICAgICA8c3Ryb25nPk5leHQgU3RvcDogRmFpciAke25leHRGYWlyLmluZGV4ICsgMX0gXHUyMDE0ICR7bmV4dEZhaXIubmFtZX0gKCR7bmV4dEZhaXIubW9udGh9KTwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgPHA+JHtuZXh0RmFpci50d2lzdERlc2NyaXB0aW9ufTwvcD5cbiAgICAgICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgICAgICAgIDogJydcbiAgICAgICAgICB9XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyIGVuZFwiPlxuICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJwcmltYXJ5LWJ0biBsYXJnZS1idG5cIiBkYXRhLWFjdGlvbj1cIm5leHQtZmFpclwiPlxuICAgICAgICAgICAgICBUcmF2ZWwgdG8gJHtuZXh0RmFpciA/IG5leHRGYWlyLm5hbWUgOiAnRmluYWwgQ2hhcnRlcid9IFx1MjE5MlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVmljdG9yeU1vZGFsKCk6IHN0cmluZyB7XG4gICAgY29uc3QgcyA9IHRoaXMuc2ltLnN0YXRlO1xuICAgIGNvbnN0IGFjY3VyYWN5ID1cbiAgICAgIHMudG90YWxEZWNpc2lvbnMgPiAwID8gTWF0aC5yb3VuZCgocy50b3RhbENvcnJlY3QgLyBzLnRvdGFsRGVjaXNpb25zKSAqIDEwMCkgOiAxMDA7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbW9kYWw9XCJ0cnVlXCIgYXJpYS1sYWJlbGxlZGJ5PVwidmljdG9yeS10aXRsZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZCBwYXJjaG1lbnQtY2FyZCB2aWN0b3J5LWNhcmRcIj5cbiAgICAgICAgICA8aW1nIGNsYXNzPVwidGl0bGUtZW1ibGVtIHNtYWxsXCIgc3JjPVwiYXNzZXRzL2ltYWdlcy9mYWlyX2Jhbm5lcl9lbWJsZW0ucG5nXCIgYWx0PVwiR3JhbmQgQ2hhcnRlciBTZWFsXCIgLz5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZXllYnJvd1wiPjEzOTYgQ2hhbXBhZ25lIEN5Y2xlIENvbXBsZXRlITwvZGl2PlxuICAgICAgICAgIDxoMiBpZD1cInZpY3RvcnktdGl0bGVcIiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+TWFzdGVyIG9mIEFjY291bnRzIENoYXJ0ZXI8L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwibW9kYWwtYm9keVwiPlxuICAgICAgICAgICAgWW91IGd1aWRlZCBtZXJjaGFudHMgYWNyb3NzIGFsbCBzaXggQ2hhbXBhZ25lIEZhaXJzXHUyMDE0ZnJvbSBMYWdueSBpbiBKYW51YXJ5IHRvIFRyb3llcyBDb2xkIGluIE5vdmVtYmVyXHUyMDE0a2VlcGluZ1xuICAgICAgICAgICAgY3VycmVuY2llcyBiYWxhbmNlZCwgY29udHJhY3RzIGhvbm9yZWQsIGFuZCBzaWx2ZXIgY2hlc3RzIHNhZmVseSBvZmYgdGhlIHJvYWRzIVxuICAgICAgICAgIDwvcD5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWdyaWRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj5cbiAgICAgICAgICAgICAgPHNwYW4+RmluYWwgVHJlYXN1cnk8L3NwYW4+XG4gICAgICAgICAgICAgIDxzdHJvbmcgY2xhc3M9XCJnb2xkLXRleHRcIj4ke3MudHJlYXN1cnlMVH0gTFQ8L3N0cm9uZz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPlxuICAgICAgICAgICAgICA8c3Bhbj5HdWlsZCBUcnVzdDwvc3Bhbj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke3MudHJ1c3R9JTwvc3Ryb25nPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+XG4gICAgICAgICAgICAgIDxzcGFuPkNvaW4gQ2hlc3RzIFNhdmVkPC9zcGFuPlxuICAgICAgICAgICAgICA8c3Ryb25nIGNsYXNzPVwiY3JpbXNvbi10ZXh0XCI+JHtzLmNvaW5DaGVzdHNTYXZlZH08L3N0cm9uZz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPlxuICAgICAgICAgICAgICA8c3Bhbj5BdWRpdCBBY2N1cmFjeTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke2FjY3VyYWN5fSU8L3N0cm9uZz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZpbmFsLXNjb3JlLWxpbmVcIj5cbiAgICAgICAgICAgIE1hc3RlcidzIFNjb3JlOiA8c3Ryb25nPiR7cy5zY29yZX08L3N0cm9uZz4gXHUwMEI3IEJlc3Q6IDxzdHJvbmc+JHtNYXRoLm1heChzLnNjb3JlLCBzLmJlc3RTY29yZSl9PC9zdHJvbmc+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyIGVuZFwiPlxuICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJzZWNvbmRhcnktYnRuXCIgZGF0YS1hY3Rpb249XCJvcGVuLWdsb3NzYXJ5XCI+UmV2aWV3IEdsb3NzYXJ5PC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInByaW1hcnktYnRuIGxhcmdlLWJ0blwiIGRhdGEtYWN0aW9uPVwic3RhcnQtcXVpY2tcIj5cbiAgICAgICAgICAgICAgQmVnaW4gTmV3IDEzOTYgQ3ljbGVcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBGYWlyQXVkaW8gfSBmcm9tICcuL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHsgQmdDYW52YXMgfSBmcm9tICcuL3N5c3RlbXMvYmdDYW52YXMnO1xuaW1wb3J0IHsgRmFpclNpbXVsYXRpb24gfSBmcm9tICcuL3N5c3RlbXMvc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBEYXNoYm9hcmRVSSB9IGZyb20gJy4vdWkvZGFzaGJvYXJkJztcbmltcG9ydCB0eXBlIHsgR2FtZUhhbmRsZSwgVGFiSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gYm9vdHN0cmFwKCk6IHZvaWQge1xuICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmctY2FudmFzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQgfCBudWxsO1xuICBjb25zdCBhcHBSb290ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FwcCcpO1xuICBpZiAoIWNhbnZhcyB8fCAhYXBwUm9vdCkgcmV0dXJuO1xuXG4gIGNvbnN0IGJnID0gbmV3IEJnQ2FudmFzKGNhbnZhcyk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEZhaXJBdWRpbygpO1xuICBjb25zdCBzaW0gPSBuZXcgRmFpclNpbXVsYXRpb24oKTtcbiAgY29uc3QgdWkgPSBuZXcgRGFzaGJvYXJkVUkoYXBwUm9vdCwgc2ltLCBhdWRpbyk7XG5cbiAgdm9pZCBhdWRpby5pbml0KCk7XG4gIHZvaWQgc2ltLmh5ZHJhdGUoKTtcbiAgdWkucmVuZGVyKCk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIGFjY2Vzc2liaWxpdHlcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGlmIChlLnRhcmdldCBpbnN0YW5jZW9mIEhUTUxJbnB1dEVsZW1lbnQgfHwgZS50YXJnZXQgaW5zdGFuY2VvZiBIVE1MVGV4dEFyZWFFbGVtZW50KSByZXR1cm47XG4gICAgaWYgKHNpbS5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLnN0YXJ0TmV3R2FtZSh0cnVlKTtcbiAgICAgIGF1ZGlvLnBsYXkoJ2NoaW1lJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChzaW0uc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGNvbnN0IHRhYnM6IFRhYklkW10gPSBbJ2JpbGxzJywgJ2NvbnRyYWN0cycsICdzZXR0bGVtZW50J107XG4gICAgY29uc3QgY3VySWR4ID0gdGFicy5pbmRleE9mKHNpbS5zdGF0ZS5hY3RpdmVUYWIpO1xuXG4gICAgaWYgKGUua2V5ID09PSAnMScpIHNpbS5zZXRUYWIoJ2JpbGxzJyk7XG4gICAgZWxzZSBpZiAoZS5rZXkgPT09ICcyJykgc2ltLnNldFRhYignY29udHJhY3RzJyk7XG4gICAgZWxzZSBpZiAoZS5rZXkgPT09ICczJykgc2ltLnNldFRhYignc2V0dGxlbWVudCcpO1xuICAgIGVsc2UgaWYgKGUua2V5ID09PSAnQXJyb3dSaWdodCcgfHwgZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ2QnKSB7XG4gICAgICBzaW0uc2V0VGFiKHRhYnNbKGN1cklkeCArIDEpICUgdGFicy5sZW5ndGhdKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnQXJyb3dMZWZ0JyB8fCBlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnYScpIHtcbiAgICAgIHNpbS5zZXRUYWIodGFic1soY3VySWR4ICsgdGFicy5sZW5ndGggLSAxKSAlIHRhYnMubGVuZ3RoXSk7XG4gICAgfSBlbHNlIGlmICgoZS5rZXkgPT09ICcgJyB8fCBlLmtleSA9PT0gJ0VudGVyJykgJiYgc2ltLnN0YXRlLnR1dG9yaWFsQWN0aXZlKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBzaW0ubmV4dFR1dG9yaWFsU3RlcCgpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ2cnKSBzaW0udG9nZ2xlR2xvc3NhcnkoKTtcbiAgICBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnbScpIHtcbiAgICAgIGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHVpLnJlbmRlcigpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICBpZiAoc2ltLnN0YXRlLmdsb3NzYXJ5T3Blbikgc2ltLnRvZ2dsZUdsb3NzYXJ5KGZhbHNlKTtcbiAgICAgIGVsc2UgaWYgKHNpbS5zdGF0ZS5hY3RpdmVDb25jZXB0KSBzaW0uZGlzbWlzc0NvbmNlcHQoKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIE1haW4gYW5pbWF0aW9uIGxvb3AgZm9yIGFtYmllbnQgY2FuZGxlbGlnaHQgJiBwYXJjaG1lbnQgZHVzdCBtb3Rlc1xuICBsZXQgbGFzdFRzID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gIGxldCByYWZJZCA9IDA7XG5cbiAgY29uc3QgZnJhbWUgPSAobm93OiBudW1iZXIpID0+IHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMSwgTWF0aC5tYXgoMCwgKG5vdyAtIGxhc3RUcykgLyAxMDAwKSk7XG4gICAgbGFzdFRzID0gbm93O1xuICAgIGlmICghc2ltLnN0YXRlLnBhdXNlZCkge1xuICAgICAgYmcuc3RlcChkdCk7XG4gICAgICBzaW0uc3RlcFRpbWUoZHQpO1xuICAgIH1cbiAgICBiZy5yZW5kZXIoKTtcbiAgICByYWZJZCA9IHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUoZnJhbWUpO1xuICB9O1xuICByYWZJZCA9IHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUoZnJhbWUpO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgYW5kIGluc3BlY3Rpb25cbiAgY29uc3QgaGFuZGxlOiBHYW1lSGFuZGxlID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IGZhaXIgPSBzaW0uZ2V0Q3VycmVudEZhaXIoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc2ltLnN0YXRlLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHNpbS5zdGF0ZS5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2ltLnN0YXRlLnRydXN0IC8gMjApKSxcbiAgICAgICAgZmFpckluZGV4OiBzaW0uc3RhdGUuZmFpckluZGV4LFxuICAgICAgICBhY3RpdmVUYWI6IHNpbS5zdGF0ZS5hY3RpdmVUYWIsXG4gICAgICAgIHRyZWFzdXJ5TFQ6IHNpbS5zdGF0ZS50cmVhc3VyeUxULFxuICAgICAgICB0cnVzdDogc2ltLnN0YXRlLnRydXN0LFxuICAgICAgICBjb2luQ2hlc3RzU2F2ZWQ6IHNpbS5zdGF0ZS5jb2luQ2hlc3RzU2F2ZWQsXG4gICAgICAgIHR1dG9yaWFsQWN0aXZlOiBzaW0uc3RhdGUudHV0b3JpYWxBY3RpdmUsXG4gICAgICAgIHBsYXllcjoge1xuICAgICAgICAgIHJvbGU6ICdDaGFtcGFnbmUgRmFpciBNYXN0ZXIgb2YgQWNjb3VudHMnLFxuICAgICAgICAgIGZhaXJOYW1lOiBmYWlyLm5hbWUsXG4gICAgICAgICAgdGFiOiBzaW0uc3RhdGUuYWN0aXZlVGFiLFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIGJnLnN0ZXAoZHQpO1xuICAgICAgICBzaW0uc3RlcFRpbWUoZHQpO1xuICAgICAgfVxuICAgICAgYmcucmVuZGVyKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zdGF0ZS5wYXVzZWQgPSB0cnVlO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgIH0sXG4gICAgc3RhcnROZXdHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0TmV3R2FtZShmYWxzZSk7XG4gICAgfSxcbiAgICBza2lwVHV0b3JpYWwoKSB7XG4gICAgICBzaW0uZmluaXNoVHV0b3JpYWwoKTtcbiAgICB9LFxuICAgIHNldFRhYih0YWI6IFRhYklkKSB7XG4gICAgICBzaW0uc2V0VGFiKHRhYik7XG4gICAgfSxcbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IGhhbmRsZTtcblxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignYmVmb3JldW5sb2FkJywgKCkgPT4ge1xuICAgIHdpbmRvdy5jYW5jZWxBbmltYXRpb25GcmFtZShyYWZJZCk7XG4gICAgYmcuZGlzcG9zZSgpO1xuICAgIHNpbS5kaXNwb3NlKCk7XG4gICAgYXVkaW8uZGlzcG9zZSgpO1xuICB9KTtcbn1cblxuaWYgKGRvY3VtZW50LnJlYWR5U3RhdGUgPT09ICdsb2FkaW5nJykge1xuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJywgYm9vdHN0cmFwKTtcbn0gZWxzZSB7XG4gIGJvb3RzdHJhcCgpO1xufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlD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QyxJQUFJLE1BQU0sUUFBUTtBQUNyQixXQUFHLEtBQUssRUFBRTtBQUNWLFlBQUksU0FBUyxFQUFFO0FBQUEsTUFDakI7QUFDQSxTQUFHLE9BQU87QUFDVixjQUFRLE9BQU8sc0JBQXNCLEtBQUs7QUFBQSxJQUM1QztBQUNBLFlBQVEsT0FBTyxzQkFBc0IsS0FBSztBQUcxQyxVQUFNLFNBQXFCO0FBQUEsTUFDekIsSUFBSSxRQUFRO0FBQ1YsY0FBTSxPQUFPLElBQUksZUFBZTtBQUNoQyxlQUFPO0FBQUEsVUFDTCxRQUFRLElBQUksTUFBTTtBQUFBLFVBQ2xCLE9BQU8sSUFBSSxNQUFNO0FBQUEsVUFDakIsT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sSUFBSSxNQUFNLFFBQVEsRUFBRSxDQUFDO0FBQUEsVUFDbkQsV0FBVyxJQUFJLE1BQU07QUFBQSxVQUNyQixXQUFXLElBQUksTUFBTTtBQUFBLFVBQ3JCLFlBQVksSUFBSSxNQUFNO0FBQUEsVUFDdEIsT0FBTyxJQUFJLE1BQU07QUFBQSxVQUNqQixpQkFBaUIsSUFBSSxNQUFNO0FBQUEsVUFDM0IsZ0JBQWdCLElBQUksTUFBTTtBQUFBLFVBQzFCLFFBQVE7QUFBQSxZQUNOLE1BQU07QUFBQSxZQUNOLFVBQVUsS0FBSztBQUFBLFlBQ2YsS0FBSyxJQUFJLE1BQU07QUFBQSxVQUNqQjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGFBQUcsS0FBSyxFQUFFO0FBQ1YsY0FBSSxTQUFTLEVBQUU7QUFBQSxRQUNqQjtBQUNBLFdBQUcsT0FBTztBQUFBLE1BQ1o7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLE1BQU0sU0FBUztBQUFBLE1BQ3JCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxNQUFNLFNBQVM7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsZUFBZTtBQUNiLFlBQUksYUFBYSxLQUFLO0FBQUEsTUFDeEI7QUFBQSxNQUNBLGVBQWU7QUFDYixZQUFJLGVBQWU7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsT0FBTyxLQUFZO0FBQ2pCLFlBQUksT0FBTyxHQUFHO0FBQUEsTUFDaEI7QUFBQSxJQUNGO0FBRUEsV0FBTyxPQUFPO0FBRWQsV0FBTyxpQkFBaUIsZ0JBQWdCLE1BQU07QUFDNUMsYUFBTyxxQkFBcUIsS0FBSztBQUNqQyxTQUFHLFFBQVE7QUFDWCxVQUFJLFFBQVE7QUFDWixZQUFNLFFBQVE7QUFBQSxJQUNoQixDQUFDO0FBQUEsRUFDSDtBQUVBLE1BQUksU0FBUyxlQUFlLFdBQVc7QUFDckMsYUFBUyxpQkFBaUIsb0JBQW9CLFNBQVM7QUFBQSxFQUN6RCxPQUFPO0FBQ0wsY0FBVTtBQUFBLEVBQ1o7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJFdmVudEVtaXR0ZXIiXQp9Cg==
