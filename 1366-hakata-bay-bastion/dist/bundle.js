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

  // ../tmp/pf-build-phaser-shim-3oFjAx/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-3oFjAx/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/soundManager.ts
  var SoundManager = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "hakata_bay_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_hakata.mp3",
        stone_place: "assets/audio/sfx_stone_place.wav",
        clan_assign: "assets/audio/sfx_clan_assign.wav",
        wave_alert: "assets/audio/sfx_wave_alert.wav",
        rough_tide: "assets/audio/sfx_rough_tide.wav",
        arrow: "assets/audio/sfx_arrow.wav",
        medal: "assets/audio/sfx_medal.wav",
        ui_click: "assets/audio/sfx_ui_click.wav",
        impact: "assets/audio/sfx_impact.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    isMuted() {
      return this.audio.isMuted();
    }
    toggleMute() {
      this.audio.unlock();
      const next = this.audio.toggleMute();
      if (!next && !this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
      }
      return next;
    }
    playStonePlace() {
      this.audio.playSfx("stone_place", { volume: 0.85, jitter: 0.08 });
    }
    playClanAssign() {
      this.audio.playSfx("clan_assign", { volume: 0.8, jitter: 0.05 });
    }
    playWaveAlert() {
      this.audio.playSfx("wave_alert", { volume: 0.9, minGapMs: 300 });
    }
    playRoughTide() {
      this.audio.playSfx("rough_tide", { volume: 0.75, minGapMs: 400 });
    }
    playArrow() {
      this.audio.playSfx("arrow", { volume: 0.42, jitter: 0.14, minGapMs: 90 });
    }
    playMedal() {
      this.audio.playSfx("medal", { volume: 0.85, minGapMs: 250 });
    }
    playClick() {
      this.audio.playSfx("ui_click", { volume: 0.55, jitter: 0.06, minGapMs: 40 });
    }
    playImpact() {
      this.audio.playSfx("impact", { volume: 0.65, jitter: 0.1, minGapMs: 120 });
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/campaignData.ts
  var GRID_COLS = 14;
  var GRID_ROWS = 9;
  var BASE_WALL_COST = 25;
  var BASE_REPAIR_COST = 10;
  var BASE_WALL_HP = 100;
  var BASE_QUARRY_INCOME = 4.5;
  var WALL_UPKEEP_PER_TILE = 0.25;
  var BUILD_PHASE_DURATION = 26;
  var SECTORS = [
    {
      id: "imazu",
      name: "Imazu",
      subtitle: "Western Cove",
      startCol: 0,
      endCol: 3,
      beachRows: { 0: 4, 1: 4, 2: 5, 3: 5 },
      quarryCol: 1,
      quarryRow: 7,
      bannerCol: 1.5
    },
    {
      id: "meinohama",
      name: "Meinohama",
      subtitle: "West-Central Beach",
      startCol: 4,
      endCol: 6,
      beachRows: { 4: 5, 5: 5, 6: 5 },
      quarryCol: 5,
      quarryRow: 7,
      bannerCol: 5
    },
    {
      id: "hakozaki",
      name: "Hakozaki",
      subtitle: "Shrine Coast",
      startCol: 7,
      endCol: 10,
      beachRows: { 7: 5, 8: 4, 9: 4, 10: 4 },
      quarryCol: 8,
      quarryRow: 7,
      bannerCol: 8.5
    },
    {
      id: "kashii",
      name: "Kashii",
      subtitle: "Eastern Headland",
      startCol: 11,
      endCol: 13,
      beachRows: { 11: 4, 12: 4, 13: 3 },
      quarryCol: 12,
      quarryRow: 6,
      bannerCol: 12
    }
  ];
  var CLANS = [
    {
      id: "shoni",
      name: "Shoni Clan",
      title: "Master Masons",
      monFrame: 0,
      monIconPath: "assets/sprites/mon_shoni.png",
      accentColor: "#b93b2a",
      accentHex: 12139306,
      traitName: "Stonecraft",
      traitSummary: "Walls in their sector cost 20% less stone and repair 50% faster.",
      costMultiplier: 0.8,
      repairMultiplier: 1.5,
      arrowDamage: 14,
      arrowCooldown: 1.35,
      damageReduction: 0.15,
      patrolBonus: 1
    },
    {
      id: "otomo",
      name: "Otomo Clan",
      title: "Swift Archers",
      monFrame: 1,
      monIconPath: "assets/sprites/mon_otomo.png",
      accentColor: "#294c7a",
      accentHex: 2706554,
      traitName: "Volley Fire",
      traitSummary: "Fires rapid arrow volleys that sink approaching ships offshore.",
      costMultiplier: 1,
      repairMultiplier: 1,
      arrowDamage: 22,
      arrowCooldown: 0.85,
      damageReduction: 0.1,
      patrolBonus: 1
    },
    {
      id: "shimazu",
      name: "Shimazu Clan",
      title: "Iron Patrol",
      monFrame: 2,
      monIconPath: "assets/sprites/mon_shimazu.png",
      accentColor: "#2f6a47",
      accentHex: 3107399,
      traitName: "Shield Line",
      traitSummary: "Reduces wall damage by 35% and boosts sector patrol coverage.",
      costMultiplier: 1,
      repairMultiplier: 1.15,
      arrowDamage: 16,
      arrowCooldown: 1.2,
      damageReduction: 0.35,
      patrolBonus: 1.4
    }
  ];
  var UPGRADES = [
    {
      id: "masonry",
      name: "Reinforced Masonry",
      maxLevel: 3,
      baseMedalCost: 1,
      description: "Adds timber watchtowers and deeper granite foundations (+35% Wall HP per level).",
      realWorldNote: "Real coastal walls used sloped stone aprons so waves and rams could not undercut them."
    },
    {
      id: "beacons",
      name: "Signal Beacons",
      maxLevel: 3,
      baseMedalCost: 1,
      description: "Improves clan coordination (+25% Arrow Damage & +20% Patrol Coverage per level).",
      realWorldNote: "Signal fires and drums let defenders shift troops quickly to whichever beach was threatened."
    },
    {
      id: "roads",
      name: "Quarry Cart Roads",
      maxLevel: 3,
      baseMedalCost: 1,
      description: "Paves inland supply roads (+30% Quarry Stone income & faster clan marching per level).",
      realWorldNote: "Good logistics\u2014moving heavy stone smoothly from quarry to coast\u2014kept the 20 km wall on schedule."
    }
  ];
  var WAVES = [
    {
      waveNumber: 1,
      year: 1274,
      title: "Bun\u2019ei Scout Fleet",
      description: "First reconnaissance ships test the western beaches of Imazu.",
      targetSectors: ["imazu"],
      shipCount: 3,
      shipHp: 58,
      shipSpeed: 0.58,
      shipDamage: 12,
      spawnInterval: 2.8,
      hasRoughTide: false,
      roughTideDelay: 0
    },
    {
      waveNumber: 2,
      year: 1275,
      title: "Coastal Probe",
      description: "Raiders probe Meinohama and Imazu while stone crews race to extend the wall.",
      targetSectors: ["imazu", "meinohama"],
      shipCount: 5,
      shipHp: 72,
      shipSpeed: 0.62,
      shipDamage: 14,
      spawnInterval: 2.3,
      hasRoughTide: false,
      roughTideDelay: 0
    },
    {
      waveNumber: 3,
      year: 1277,
      title: "Hakozaki Push & Rising Squall",
      description: "A larger fleet heads for Hakozaki, but rough coastal tides slow their oars!",
      targetSectors: ["meinohama", "hakozaki"],
      shipCount: 6,
      shipHp: 88,
      shipSpeed: 0.65,
      shipDamage: 16,
      spawnInterval: 2.1,
      hasRoughTide: true,
      roughTideDelay: 3.5
    },
    {
      waveNumber: 4,
      year: 1279,
      title: "Eastern Headland Raid",
      description: "Ships split across Hakozaki and Kashii. Redeploy clans to cover threatened shores!",
      targetSectors: ["hakozaki", "kashii"],
      shipCount: 8,
      shipHp: 102,
      shipSpeed: 0.68,
      shipDamage: 18,
      spawnInterval: 1.9,
      hasRoughTide: false,
      roughTideDelay: 0
    },
    {
      waveNumber: 5,
      year: 1280,
      title: "Twin-Flank Armada",
      description: "Heavy transports strike both west and east. Strong patrols and upgraded masonry are vital.",
      targetSectors: ["imazu", "hakozaki", "kashii"],
      shipCount: 10,
      shipHp: 118,
      shipSpeed: 0.7,
      shipDamage: 20,
      spawnInterval: 1.75,
      hasRoughTide: true,
      roughTideDelay: 4
    },
    {
      waveNumber: 6,
      year: 1281,
      title: "Koan Great Fleet",
      description: "The decisive 1281 assault across all of Hakata Bay\u2014hold the Genko Borui until the storm turns the tide!",
      targetSectors: ["imazu", "meinohama", "hakozaki", "kashii"],
      shipCount: 13,
      shipHp: 132,
      shipSpeed: 0.72,
      shipDamage: 22,
      spawnInterval: 1.55,
      hasRoughTide: true,
      roughTideDelay: 3
    }
  ];
  var TUTORIAL_STEPS = [
    {
      id: "build_wall",
      stepNumber: 1,
      title: "Step 1: Build the Genko Borui",
      body: "Welcome, Coastal Commissioner! The Kamakura Shogunate needs you to build a 20 km stone wall along Hakata Bay. Tap any glowing sandy beach tile in Imazu (left) to lay your first stone wall segment.",
      vocabTerm: "Genko Borui",
      vocabDef: "A real 13th-century stone defensive wall built along Hakata Bay to stop enemy landing craft.",
      actionHint: "Tap a glowing beach tile in Imazu to build a stone wall.",
      highlightType: "beach"
    },
    {
      id: "assign_clan",
      stepNumber: 2,
      title: "Step 2: Garrison a Kyushu Clan",
      body: "A stone wall needs defenders! Select a Kyushu Clan badge below (try Shoni or Otomo), then tap the Imazu sector to station their garrison there.",
      vocabTerm: "Garrison",
      vocabDef: "Troops stationed at a fort or wall to patrol, spot ships, and repel attacks.",
      actionHint: "Tap a Clan button below, then tap Imazu on the map.",
      highlightType: "clan"
    },
    {
      id: "quarry_logistics",
      stepNumber: 3,
      title: "Step 3: Supply Lines & Quarries",
      body: "Inland stone quarries automatically mine Quarry Stone and send carts to the coast. Tap any Quarry icon on the map for an express stone delivery\u2014and watch your Net Stone rate in the top bar!",
      vocabTerm: "Logistics",
      vocabDef: "Planning how materials (stone) and people (patrols) move from where they are made to where they are needed.",
      actionHint: "Tap a Quarry on the map to rush a stone cart!",
      highlightType: "quarry"
    },
    {
      id: "ready_wave",
      stepNumber: 4,
      title: "Step 4: Prepare for the 1274 Fleet",
      body: 'Seal all 4 beaches in Imazu if you can\u2014sealing an entire sector earns a Sector Defense Medal for upgrades! When ready, tap "Sound Drum" to face Wave 1 (or wait for the timer).',
      vocabTerm: "Shogunate",
      vocabDef: "Japan\u2019s military government in Kamakura that coordinated provincial clans to defend the coast.",
      actionHint: 'Build more walls or tap "Sound Drum" to start Wave 1.',
      highlightType: "wave"
    }
  ];
  var EDU_POPUPS = {
    sector_fortified: {
      id: "sector_fortified",
      title: "Sector Fortified! Medal Awarded",
      subtitle: "Continuous Coastal Wall Complete",
      body: "You sealed every landing beach in this sector! Connecting stone wall tiles into one continuous line prevents ships from slipping around the flanks, earning you a Sector Defense Medal.",
      vocabTerm: "Sector Defense Medal",
      vocabDef: "A commendation from the Coastal Commissioner that unlocks better masonry, signal beacons, or quarry roads.",
      realWorldLink: "Historically, each Kyushu province was assigned a specific stretch of Hakata Bay to build and guard."
    },
    rough_tide: {
      id: "rough_tide",
      title: "Rough Tides Rolling In!",
      subtitle: "Coastal Weather Advantage",
      body: "Strong bay winds and choppy swells have arrived! Enemy warships move 45% slower through rough water, giving your clan archers extra time to repel them and your masons time to repair walls.",
      vocabTerm: "Rough Tide",
      vocabDef: "High waves and shifting coastal currents that make wooden landing boats slow and hard to steer.",
      realWorldLink: "Weather and coastal geography played a huge role in 1274 and 1281, disrupting fleets anchored in Hakata Bay."
    },
    armory_unlock: {
      id: "armory_unlock",
      title: "Commissioner\u2019s Armory Ready",
      subtitle: "Invest Your Defense Medals",
      body: "You earned a Sector Defense Medal! Open the Armory button in the command bar to upgrade Reinforced Masonry, Signal Beacons, or Quarry Cart Roads.",
      vocabTerm: "Infrastructure Upgrade",
      vocabDef: "Improving tools, roads, or structures so your whole team works more safely and efficiently.",
      realWorldLink: "Just like real civic projects, investing in better roads and communication multiplies every worker\u2019s impact."
    },
    logistics_tip: {
      id: "logistics_tip",
      title: "Watch Your Patrol Coverage!",
      subtitle: "Balancing Walls & Garrisons",
      body: "You have built walls in a sector without a stationed clan! Unpatrolled walls take full damage and cannot fire arrows. Reassign a clan by tapping their crest and tapping the threatened sector.",
      vocabTerm: "Patrol Coverage",
      vocabDef: "How much of your defensive wall is actively watched and protected by stationed clan defenders.",
      realWorldLink: "Real-world defense and emergency teams must balance fixed structures with mobile responders."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Genko Borui",
      pronunciation: "gen-koh boh-roo-ee",
      definition: "A 20-kilometer stone defensive wall built along Hakata Bay between 1274 and 1281.",
      inGameRole: "Place connected stone wall tiles on sandy landing beaches to block enemy ships."
    },
    {
      term: "Kamakura Shogunate",
      pronunciation: "kah-mah-koo-rah shoh-goo-nayt",
      definition: "Japan\u2019s samurai government based in Kamakura that organized coastal defense across Kyushu.",
      inGameRole: "You serve as their Coastal Commissioner, directing stone budgets and clan assignments."
    },
    {
      term: "Garrison",
      definition: "A group of defenders stationed at a fortified area to keep watch and repel attackers.",
      inGameRole: "Assign Kyushu clans to sectors so their archers fire at ships and reduce wall damage."
    },
    {
      term: "Quarry",
      definition: "An open-air stone pit where workers cut granite blocks for construction.",
      inGameRole: "Each sector has an inland quarry that produces Quarry Stone; tap one for a rush cart!"
    },
    {
      term: "Logistics",
      definition: "The real-world system of managing supplies, transport roads, and upkeep budgets.",
      inGameRole: "Balance Stone Income from quarries against wall upkeep and repair costs."
    },
    {
      term: "Clan Mon",
      pronunciation: "mohn",
      definition: "A circular family emblem or crest used by Japanese clans on banners and armor.",
      inGameRole: "Identifies the Shoni, Otomo, and Shimazu clans and their special defensive traits."
    },
    {
      term: "Rough Tide",
      definition: "Stormy coastal waves and currents that slow ships approaching shallow beaches.",
      inGameRole: "Periodically slows enemy fleets by 45%, giving you breathing room to repair and fire."
    }
  ];

  // src/game/simulation.ts
  var HakataSimulation = class extends eventemitter3_default {
    screen = "title";
    tiles = [];
    sectors = {};
    clans = {};
    ships = [];
    upgrades = { masonry: 0, beacons: 0, roads: 0 };
    score = 0;
    lives = 100;
    // Coastal Integrity %
    year = 1274;
    waveIndex = 0;
    // 0-based into WAVES
    phase = "build";
    phaseTimer = BUILD_PHASE_DURATION;
    stone = 100;
    stoneIncome = 0;
    stoneUpkeep = 0;
    netStoneRate = 0;
    patrolCoverage = 0;
    medals = 0;
    totalMedalsEarned = 0;
    tide = "calm";
    tideTimer = 0;
    shipsRepelled = 0;
    selectedTool = "build";
    selectedClanId = null;
    activeSector = "imazu";
    paused = false;
    // Interactive tutorial & educational popups
    tutorialActive = true;
    tutorialStepIndex = 0;
    seenPopups = /* @__PURE__ */ new Set();
    activePopup = null;
    // Internal wave spawning & ambient timers
    nextShipId = 1;
    shipsToSpawn = 0;
    spawnTimer = 0;
    waveElapsed = 0;
    waveRoughTideTriggered = false;
    waveStartLives = 100;
    cartVisualTimer = 0;
    stateEmitAccum = 0;
    deterministicSeed = 1274;
    constructor() {
      super();
      this.initGridAndState();
    }
    nextRand() {
      this.deterministicSeed = this.deterministicSeed * 1664525 + 1013904223 >>> 0;
      return this.deterministicSeed / 4294967295;
    }
    initGridAndState() {
      this.tiles = [];
      this.ships = [];
      this.upgrades = { masonry: 0, beacons: 0, roads: 0 };
      this.score = 0;
      this.lives = 100;
      this.year = 1274;
      this.waveIndex = 0;
      this.phase = "build";
      this.phaseTimer = BUILD_PHASE_DURATION;
      this.stone = 100;
      this.medals = 0;
      this.totalMedalsEarned = 0;
      this.tide = "calm";
      this.tideTimer = 0;
      this.shipsRepelled = 0;
      this.selectedTool = "build";
      this.selectedClanId = null;
      this.activeSector = "imazu";
      this.paused = false;
      this.tutorialActive = true;
      this.tutorialStepIndex = 0;
      this.seenPopups.clear();
      this.activePopup = null;
      this.nextShipId = 1;
      this.shipsToSpawn = 0;
      this.spawnTimer = 0;
      this.waveElapsed = 0;
      this.waveRoughTideTriggered = false;
      this.cartVisualTimer = 0;
      this.deterministicSeed = 1274;
      for (let row = 0; row < GRID_ROWS; row++) {
        const rowArr = [];
        for (let col = 0; col < GRID_COLS; col++) {
          const sector = this.getSectorDefForCol(col);
          const beachRow = sector.beachRows[col] ?? 5;
          let terrain;
          if (col === sector.quarryCol && row === sector.quarryRow) {
            terrain = "quarry";
          } else if (row === beachRow) {
            terrain = "beach";
          } else if (row === beachRow - 1) {
            terrain = "shoal";
          } else if (row < beachRow - 1) {
            terrain = "sea";
          } else {
            terrain = "inland";
          }
          rowArr.push({
            col,
            row,
            terrain,
            sectorId: sector.id,
            hasWall: false,
            wallHp: 0,
            wallMaxHp: BASE_WALL_HP,
            wallLevel: 0,
            quarryBoostTimer: 0
          });
        }
        this.tiles.push(rowArr);
      }
      for (const sec of SECTORS) {
        const totalBeaches = Object.keys(sec.beachRows).length;
        this.sectors[sec.id] = {
          id: sec.id,
          fortified: false,
          medalAwarded: false,
          sealedCount: 0,
          totalBeaches,
          patrolStrength: 0,
          incomingThreat: false
        };
      }
      for (const clan of CLANS) {
        this.clans[clan.id] = {
          id: clan.id,
          sectorId: null,
          marchTimer: 0,
          fireCooldown: 0
        };
      }
      this.recomputeLogistics();
      this.refreshIncomingThreatMarkers();
    }
    startNewCampaign(skipTutorial = false) {
      this.initGridAndState();
      this.screen = "playing";
      this.tutorialActive = !skipTutorial;
      this.tutorialStepIndex = 0;
      this.emitState();
    }
    skipTutorial() {
      if (!this.tutorialActive) return;
      this.tutorialActive = false;
      this.emitState();
    }
    dismissPopup() {
      this.activePopup = null;
      this.emitState();
    }
    setTool(tool) {
      this.selectedTool = tool;
      if (tool !== "assign") {
        this.selectedClanId = null;
      }
      this.emitState();
    }
    selectClan(clanId) {
      if (this.selectedClanId === clanId && this.selectedTool === "assign") {
        this.selectedClanId = null;
        this.selectedTool = "build";
      } else {
        this.selectedClanId = clanId;
        this.selectedTool = "assign";
      }
      this.emitState();
    }
    getSectorDef(id) {
      return SECTORS.find((s) => s.id === id) ?? SECTORS[0];
    }
    getSectorDefForCol(col) {
      return SECTORS.find((s) => col >= s.startCol && col <= s.endCol) ?? SECTORS[0];
    }
    getClanDef(id) {
      return CLANS.find((c) => c.id === id) ?? CLANS[0];
    }
    getClansInSector(sectorId) {
      const out = [];
      for (const c of CLANS) {
        const rt = this.clans[c.id];
        if (rt.sectorId === sectorId && rt.marchTimer <= 0) {
          out.push(c);
        }
      }
      return out;
    }
    getWallCostForSector(sectorId) {
      const clans = this.getClansInSector(sectorId);
      let mult = 1;
      for (const c of clans) {
        mult = Math.min(mult, c.costMultiplier);
      }
      return Math.round(BASE_WALL_COST * mult);
    }
    getWallMaxHp() {
      return Math.round(BASE_WALL_HP * (1 + this.upgrades.masonry * 0.35));
    }
    getTile(col, row) {
      if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) return null;
      return this.tiles[row][col];
    }
    getCurrentWave() {
      return WAVES[Math.min(this.waveIndex, WAVES.length - 1)];
    }
    interactTile(col, row) {
      if (this.screen !== "playing" || this.paused) return false;
      const tile = this.getTile(col, row);
      if (!tile) return false;
      this.activeSector = tile.sectorId;
      if (this.selectedTool === "assign" && this.selectedClanId) {
        return this.assignClanToSector(this.selectedClanId, tile.sectorId);
      }
      if (tile.terrain === "quarry") {
        if (tile.quarryBoostTimer > 0) {
          this.emit("toast", `Quarry cart reloading (${Math.ceil(tile.quarryBoostTimer)}s)`, "info");
          return false;
        }
        const bonus = Math.round(18 * (1 + this.upgrades.roads * 0.25));
        this.stone += bonus;
        tile.quarryBoostTimer = 8.5;
        const sec = this.getSectorDef(tile.sectorId);
        const targetCol = Math.round(sec.bannerCol);
        const targetRow = sec.beachRows[targetCol] ?? 5;
        this.emit("cartDispatched", tile.col, tile.row, targetCol, targetRow, bonus);
        this.emit("toast", `+${bonus} Quarry Stone delivered to ${sec.name}!`, "good");
        if (this.tutorialActive && this.tutorialStepIndex === 2) {
          this.tutorialStepIndex = 3;
        }
        this.emitState();
        return true;
      }
      if (tile.terrain === "beach") {
        if (!tile.hasWall) {
          return this.buildWallAt(tile);
        } else if (tile.wallHp < tile.wallMaxHp) {
          return this.repairWallAt(tile);
        } else {
          this.emit("toast", "Wall segment is already at full strength.", "info");
          return false;
        }
      }
      return false;
    }
    buildWallAt(tile) {
      if (tile.terrain !== "beach" || tile.hasWall) return false;
      const cost = this.getWallCostForSector(tile.sectorId);
      if (this.stone < cost) {
        this.emit("toast", `Need ${cost} Quarry Stone (tap a Quarry for a rush cart!)`, "warn");
        return false;
      }
      this.stone -= cost;
      tile.hasWall = true;
      tile.wallMaxHp = this.getWallMaxHp();
      tile.wallHp = tile.wallMaxHp;
      tile.wallLevel = this.upgrades.masonry;
      this.score += 35;
      this.emit("tileChanged", tile, "build");
      this.recomputeLogistics();
      this.checkSectorFortification(tile.sectorId);
      if (this.tutorialActive && this.tutorialStepIndex === 0) {
        this.tutorialStepIndex = 1;
      }
      if (!this.tutorialActive && this.getClansInSector(tile.sectorId).length === 0 && !this.seenPopups.has("logistics_tip") && this.getTotalWallsBuilt() >= 5) {
        this.triggerEduPopup("logistics_tip");
      }
      this.emitState();
      return true;
    }
    repairWallAt(tile) {
      if (!tile.hasWall || tile.wallHp >= tile.wallMaxHp) return false;
      const cost = BASE_REPAIR_COST;
      if (this.stone < cost) {
        this.emit("toast", `Need ${cost} Quarry Stone to repair.`, "warn");
        return false;
      }
      this.stone -= cost;
      const clans = this.getClansInSector(tile.sectorId);
      let repairMult = 1;
      for (const c of clans) {
        repairMult = Math.max(repairMult, c.repairMultiplier);
      }
      const heal = Math.round(tile.wallMaxHp * 0.5 * repairMult);
      tile.wallHp = Math.min(tile.wallMaxHp, tile.wallHp + heal);
      this.score += 15;
      this.emit("tileChanged", tile, "repair");
      this.emitState();
      return true;
    }
    assignClanToSector(clanId, sectorId) {
      const rt = this.clans[clanId];
      const def = this.getClanDef(clanId);
      const sec = this.getSectorDef(sectorId);
      const wasNull = rt.sectorId === null;
      if (rt.sectorId === sectorId && rt.marchTimer <= 0) {
        this.selectedClanId = null;
        this.selectedTool = "build";
        this.emitState();
        return false;
      }
      rt.sectorId = sectorId;
      rt.marchTimer = wasNull ? 0 : Math.max(0.8, 2.2 - this.upgrades.roads * 0.45);
      this.selectedClanId = null;
      this.selectedTool = "build";
      this.recomputeLogistics();
      this.emit("clanMoved", clanId, sectorId);
      this.emit("toast", `${def.name} garrisoned at ${sec.name}!`, "good");
      if (this.tutorialActive && this.tutorialStepIndex === 1) {
        this.tutorialStepIndex = 2;
      }
      this.emitState();
      return true;
    }
    purchaseUpgrade(upgradeId) {
      if (this.screen !== "playing") return false;
      const def = UPGRADES.find((u) => u.id === upgradeId);
      if (!def) return false;
      const curLevel = this.upgrades[upgradeId];
      if (curLevel >= def.maxLevel) return false;
      const cost = def.baseMedalCost;
      if (this.medals < cost) {
        this.emit("toast", `Need ${cost} Sector Defense Medal.`, "warn");
        return false;
      }
      this.medals -= cost;
      this.upgrades[upgradeId] = curLevel + 1;
      this.score += 120;
      if (upgradeId === "masonry") {
        const newMax = this.getWallMaxHp();
        for (let r = 0; r < GRID_ROWS; r++) {
          for (let c = 0; c < GRID_COLS; c++) {
            const t = this.tiles[r][c];
            if (t.hasWall) {
              const hpDelta = newMax - t.wallMaxHp;
              t.wallMaxHp = newMax;
              t.wallHp = Math.min(newMax, t.wallHp + Math.max(0, hpDelta));
              t.wallLevel = this.upgrades.masonry;
              this.emit("tileChanged", t, "upgrade");
            }
          }
        }
      }
      this.recomputeLogistics();
      this.emit("toast", `${def.name} upgraded to Lv.${this.upgrades[upgradeId]}!`, "good");
      this.emitState();
      return true;
    }
    launchWaveEarly() {
      if (this.screen !== "playing" || this.phase !== "build") return false;
      if (this.tutorialActive && this.tutorialStepIndex < 3) {
        this.tutorialActive = false;
      } else if (this.tutorialActive && this.tutorialStepIndex === 3) {
        this.tutorialActive = false;
      }
      const bonusStone = Math.min(25, Math.max(5, Math.round(this.phaseTimer * 0.8)));
      this.stone += bonusStone;
      this.startCombatWave();
      this.emit("toast", `War drums sounded! +${bonusStone} early-readiness Stone.`, "good");
      return true;
    }
    startCombatWave() {
      const wave = this.getCurrentWave();
      this.phase = "combat";
      this.year = wave.year;
      this.shipsToSpawn = wave.shipCount;
      this.spawnTimer = 0.6;
      this.waveElapsed = 0;
      this.waveRoughTideTriggered = false;
      this.waveStartLives = this.lives;
      this.refreshIncomingThreatMarkers();
      this.emit("waveStarted", wave);
      this.emitState();
    }
    checkSectorFortification(sectorId) {
      const secDef = this.getSectorDef(sectorId);
      const secRt = this.sectors[sectorId];
      let sealed = 0;
      let total = 0;
      for (const [colStr, row] of Object.entries(secDef.beachRows)) {
        total++;
        const tile = this.getTile(Number(colStr), row);
        if (tile?.hasWall) sealed++;
      }
      secRt.sealedCount = sealed;
      secRt.totalBeaches = total;
      secRt.fortified = sealed === total && total > 0;
      if (secRt.fortified && !secRt.medalAwarded) {
        secRt.medalAwarded = true;
        this.medals += 1;
        this.totalMedalsEarned += 1;
        this.score += 200;
        this.emit("sectorFortified", secDef);
        this.emit("toast", `${secDef.name} sealed! +1 Sector Defense Medal!`, "good");
        if (!this.seenPopups.has("sector_fortified")) {
          this.triggerEduPopup("sector_fortified");
        } else if (!this.seenPopups.has("armory_unlock")) {
          this.triggerEduPopup("armory_unlock");
        }
      }
    }
    triggerEduPopup(popupId) {
      if (this.seenPopups.has(popupId)) return;
      const popup = EDU_POPUPS[popupId];
      if (!popup) return;
      this.seenPopups.add(popupId);
      this.activePopup = popup;
      this.emit("eduPopup", popup);
      this.emitState();
    }
    refreshIncomingThreatMarkers() {
      const wave = this.getCurrentWave();
      for (const sec of SECTORS) {
        this.sectors[sec.id].incomingThreat = wave.targetSectors.includes(sec.id);
      }
    }
    getTotalWallsBuilt() {
      let count = 0;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          if (this.tiles[r][c].hasWall) count++;
        }
      }
      return count;
    }
    getTotalBeaches() {
      let count = 0;
      for (const sec of SECTORS) {
        count += Object.keys(sec.beachRows).length;
      }
      return count;
    }
    recomputeLogistics() {
      const roadMult = 1 + this.upgrades.roads * 0.3;
      const beaconMult = 1 + this.upgrades.beacons * 0.2;
      this.stoneIncome = Number((SECTORS.length * BASE_QUARRY_INCOME * roadMult).toFixed(1));
      const walls = this.getTotalWallsBuilt();
      this.stoneUpkeep = Number((walls * WALL_UPKEEP_PER_TILE).toFixed(1));
      this.netStoneRate = Number(Math.max(1, this.stoneIncome - this.stoneUpkeep).toFixed(1));
      let coveredWalls = 0;
      let totalWalls = 0;
      for (const sec of SECTORS) {
        const rt = this.sectors[sec.id];
        const stationed = this.getClansInSector(sec.id);
        let patrolPower = 0;
        for (const c of stationed) {
          patrolPower += 65 * c.patrolBonus * beaconMult;
        }
        rt.patrolStrength = Math.min(100, Math.round(patrolPower));
        let sealed = 0;
        for (const [colStr, row] of Object.entries(sec.beachRows)) {
          const tile = this.getTile(Number(colStr), row);
          if (tile?.hasWall) {
            sealed++;
            totalWalls++;
            if (rt.patrolStrength > 0) coveredWalls++;
          }
        }
        rt.sealedCount = sealed;
        rt.fortified = sealed === rt.totalBeaches && rt.totalBeaches > 0;
      }
      if (totalWalls === 0) {
        const assignedClans = CLANS.filter((c) => this.clans[c.id].sectorId !== null).length;
        this.patrolCoverage = Math.min(100, assignedClans * 34);
      } else {
        this.patrolCoverage = Math.round(coveredWalls / totalWalls * 100);
      }
    }
    step(dt) {
      if (this.screen !== "playing" || this.paused) return;
      const clampedDt = Math.min(dt, 0.1);
      this.stone = Math.min(999, this.stone + this.netStoneRate * clampedDt);
      for (const sec of SECTORS) {
        const qTile = this.getTile(sec.quarryCol, sec.quarryRow);
        if (qTile && qTile.quarryBoostTimer > 0) {
          qTile.quarryBoostTimer = Math.max(0, qTile.quarryBoostTimer - clampedDt);
        }
      }
      this.cartVisualTimer += clampedDt;
      if (this.cartVisualTimer >= 4.2) {
        this.cartVisualTimer = 0;
        const sec = SECTORS[Math.floor(this.nextRand() * SECTORS.length)];
        const targetCol = Math.round(sec.bannerCol);
        const targetRow = sec.beachRows[targetCol] ?? 5;
        this.emit("cartDispatched", sec.quarryCol, sec.quarryRow, targetCol, targetRow, 0);
      }
      for (const clan of CLANS) {
        const rt = this.clans[clan.id];
        if (rt.marchTimer > 0) {
          rt.marchTimer = Math.max(0, rt.marchTimer - clampedDt);
          if (rt.marchTimer === 0) {
            this.recomputeLogistics();
          }
        }
        if (rt.fireCooldown > 0) {
          rt.fireCooldown = Math.max(0, rt.fireCooldown - clampedDt);
        }
        if (rt.sectorId && rt.marchTimer <= 0 && rt.fireCooldown <= 0 && this.ships.length > 0) {
          this.tryClanFireArrow(clan, rt);
        }
      }
      if (this.tide === "rough" && this.tideTimer > 0) {
        this.tideTimer -= clampedDt;
        if (this.tideTimer <= 0) {
          this.tide = "calm";
          this.tideTimer = 0;
          this.emit("tideChanged", "calm");
        }
      }
      if (this.phase === "build") {
        const holdForTutorial = this.tutorialActive && this.tutorialStepIndex < 3;
        if (!holdForTutorial && !this.activePopup) {
          this.phaseTimer -= clampedDt;
          if (this.phaseTimer <= 0) {
            this.tutorialActive = false;
            this.startCombatWave();
          }
        }
      } else if (this.phase === "combat") {
        this.stepCombatWave(clampedDt);
      }
      this.stateEmitAccum += clampedDt;
      if (this.stateEmitAccum >= 0.15) {
        this.stateEmitAccum = 0;
        this.emitState();
      }
    }
    tryClanFireArrow(clan, rt) {
      if (!rt.sectorId) return;
      const beaconLvl = this.upgrades.beacons;
      let bestShip = null;
      let bestY = -999;
      const secOrder = ["imazu", "meinohama", "hakozaki", "kashii"];
      const myIdx = secOrder.indexOf(rt.sectorId);
      for (const ship of this.ships) {
        if (ship.state === "sinking" || ship.y < 0.15) continue;
        const shipIdx = secOrder.indexOf(ship.sectorId);
        const distSec = Math.abs(shipIdx - myIdx);
        const canReach = distSec === 0 || beaconLvl >= 2 && distSec === 1;
        if (canReach && ship.y > bestY) {
          bestY = ship.y;
          bestShip = ship;
        }
      }
      if (!bestShip) return;
      const dmg = Math.round(clan.arrowDamage * (1 + beaconLvl * 0.25));
      bestShip.hp -= dmg;
      bestShip.hitFlash = 0.16;
      rt.fireCooldown = clan.arrowCooldown / (1 + beaconLvl * 0.14);
      const secDef = this.getSectorDef(rt.sectorId);
      const fromCol = secDef.bannerCol;
      const fromRow = (secDef.beachRows[Math.round(fromCol)] ?? 5) + 0.35;
      this.emit("arrowFired", fromCol, fromRow, bestShip, clan.id);
      if (bestShip.hp <= 0) {
        bestShip.state = "sinking";
        this.shipsRepelled += 1;
        this.score += bestShip.isHeavy ? 95 : 60;
        this.stone = Math.min(999, this.stone + 6);
        this.emit("shipDestroyed", bestShip);
      }
    }
    stepCombatWave(dt) {
      const wave = this.getCurrentWave();
      this.waveElapsed += dt;
      if (wave.hasRoughTide && !this.waveRoughTideTriggered && this.waveElapsed >= wave.roughTideDelay) {
        this.waveRoughTideTriggered = true;
        this.tide = "rough";
        this.tideTimer = 11.5;
        this.emit("tideChanged", "rough");
        this.emit("toast", "Rough Tides! Enemy ships slowed by 45%!", "good");
        if (!this.seenPopups.has("rough_tide")) {
          this.triggerEduPopup("rough_tide");
        }
      }
      if (this.shipsToSpawn > 0) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          this.spawnWaveShip(wave);
          this.shipsToSpawn--;
          this.spawnTimer = wave.spawnInterval;
        }
      }
      const tideSpeedMult = this.tide === "rough" ? 0.55 : 1;
      for (let i = this.ships.length - 1; i >= 0; i--) {
        const ship = this.ships[i];
        if (ship.hitFlash > 0) ship.hitFlash = Math.max(0, ship.hitFlash - dt);
        if (ship.state === "sinking") {
          this.ships.splice(i, 1);
          continue;
        }
        const stopY = ship.targetRow - 0.62;
        if (ship.state === "approaching") {
          const shoalFactor = ship.y >= ship.targetRow - 1.5 && this.tide === "rough" ? 0.8 : 1;
          ship.y += ship.speed * tideSpeedMult * shoalFactor * dt;
          if (ship.y >= stopY) {
            ship.y = stopY;
            ship.state = "engaging";
            ship.attackCooldown = 0.25;
          }
        } else if (ship.state === "engaging") {
          ship.attackCooldown -= dt;
          if (ship.attackCooldown <= 0) {
            ship.attackCooldown = 1.45;
            const tile = this.getTile(ship.targetCol, ship.targetRow);
            if (tile) {
              this.resolveShipAttack(ship, tile);
            }
          }
        }
      }
      if (this.shipsToSpawn === 0 && this.ships.length === 0 && this.screen === "playing") {
        this.completeCurrentWave(wave);
      }
    }
    spawnWaveShip(wave) {
      const sectorId = wave.targetSectors[Math.floor(this.nextRand() * wave.targetSectors.length)];
      const secDef = this.getSectorDef(sectorId);
      const cols = Object.keys(secDef.beachRows).map(Number);
      const targetCol = cols[Math.floor(this.nextRand() * cols.length)];
      const targetRow = secDef.beachRows[targetCol];
      const isHeavy = wave.waveNumber >= 4 && this.nextRand() < 0.35;
      const maxHp = Math.round(wave.shipHp * (isHeavy ? 1.4 : 1));
      const ship = {
        id: this.nextShipId++,
        sectorId,
        targetCol,
        targetRow,
        x: targetCol + (this.nextRand() - 0.5) * 0.28,
        y: -0.35,
        hp: maxHp,
        maxHp,
        speed: wave.shipSpeed * (isHeavy ? 0.85 : 1),
        damage: Math.round(wave.shipDamage * (isHeavy ? 1.3 : 1)),
        isHeavy,
        attackCooldown: 0,
        state: "approaching",
        hitFlash: 0
      };
      this.ships.push(ship);
      this.emit("shipSpawned", ship);
    }
    resolveShipAttack(ship, tile) {
      const clans = this.getClansInSector(tile.sectorId);
      let dmgReduction = 0;
      for (const c of clans) {
        dmgReduction = Math.max(dmgReduction, c.damageReduction);
      }
      if (tile.hasWall) {
        const wallDmg = Math.max(4, Math.round(ship.damage * (1 - dmgReduction)));
        tile.wallHp -= wallDmg;
        this.emit("shipImpact", ship, true, tile);
        const counterDmg = clans.length > 0 ? 18 : 8;
        ship.hp -= counterDmg;
        ship.hitFlash = 0.14;
        if (tile.wallHp <= 0) {
          tile.hasWall = false;
          tile.wallHp = 0;
          this.recomputeLogistics();
          this.emit("tileChanged", tile, "destroy");
          this.emit("toast", `Wall breached in ${this.getSectorDef(tile.sectorId).name}! Rebuild quickly!`, "warn");
        } else {
          this.emit("tileChanged", tile, "damage");
        }
        if (ship.hp <= 0) {
          ship.state = "sinking";
          this.shipsRepelled += 1;
          this.score += ship.isHeavy ? 95 : 60;
          this.emit("shipDestroyed", ship);
        }
      } else {
        const coastDmg = Math.max(5, Math.round(ship.damage * 0.65 * (1 - dmgReduction * 0.5)));
        this.lives = Math.max(0, this.lives - coastDmg);
        this.emit("shipImpact", ship, false, tile);
        ship.hp -= 24;
        ship.hitFlash = 0.14;
        if (ship.hp <= 0) {
          ship.state = "sinking";
          this.shipsRepelled += 1;
          this.emit("shipDestroyed", ship);
        }
        if (this.lives <= 0) {
          this.screen = "gameover";
          this.emitState();
          this.emit("gameOver", false, this.getSnapshot());
        }
      }
    }
    completeCurrentWave(wave) {
      const cleanDefense = this.lives >= this.waveStartLives;
      const earnedMedal = cleanDefense || wave.waveNumber % 2 === 0;
      const bonusStone = 35 + wave.waveNumber * 8;
      this.stone = Math.min(999, this.stone + bonusStone);
      this.score += 180 + (cleanDefense ? 100 : 0);
      if (earnedMedal) {
        this.medals += 1;
        this.totalMedalsEarned += 1;
      }
      this.emit("waveCleared", wave, bonusStone, earnedMedal);
      if (this.waveIndex >= WAVES.length - 1) {
        this.screen = "victory";
        this.score += this.lives * 5 + this.getTotalWallsBuilt() * 25;
        this.emitState();
        this.emit("gameOver", true, this.getSnapshot());
        return;
      }
      this.waveIndex += 1;
      const nextWave = this.getCurrentWave();
      this.year = nextWave.year;
      this.phase = "build";
      this.phaseTimer = BUILD_PHASE_DURATION;
      this.refreshIncomingThreatMarkers();
      if (earnedMedal && !this.seenPopups.has("armory_unlock")) {
        this.triggerEduPopup("armory_unlock");
      }
      this.emitState();
    }
    getSnapshot() {
      const wallsBuilt = this.getTotalWallsBuilt();
      const sectorsFortified = SECTORS.filter((s) => this.sectors[s.id].fortified).length;
      return {
        screen: this.screen,
        score: this.score,
        lives: this.lives,
        year: this.year,
        wave: this.waveIndex + 1,
        totalWaves: WAVES.length,
        phase: this.phase,
        phaseTimer: Math.max(0, Math.ceil(this.phaseTimer)),
        stone: Math.floor(this.stone),
        stoneIncome: this.stoneIncome,
        stoneUpkeep: this.stoneUpkeep,
        netStoneRate: this.netStoneRate,
        patrolCoverage: this.patrolCoverage,
        medals: this.medals,
        totalMedalsEarned: this.totalMedalsEarned,
        tide: this.tide,
        tideTimer: Math.max(0, Math.ceil(this.tideTimer)),
        wallsBuilt,
        totalBeaches: this.getTotalBeaches(),
        sectorsFortified,
        shipsRepelled: this.shipsRepelled,
        activeShips: this.ships.length,
        selectedTool: this.selectedTool,
        selectedClanId: this.selectedClanId,
        tutorialActive: this.tutorialActive,
        tutorialStepIndex: this.tutorialStepIndex,
        upgrades: { ...this.upgrades },
        paused: this.paused,
        player: {
          sector: this.activeSector,
          wallsBuilt,
          medals: this.medals
        }
      };
    }
    getCurrentTutorialStep() {
      if (!this.tutorialActive) return null;
      return TUTORIAL_STEPS[this.tutorialStepIndex] ?? null;
    }
    emitState() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

  // src/scenes/HakataMapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var HakataMapScene = class extends import_phaser.default.Scene {
    sim;
    soundMgr;
    // Layout geometry
    boardX = 0;
    boardY = 0;
    tileSize = 56;
    boardW = 0;
    boardH = 0;
    // Scene layers
    bgSprite;
    mapGraphics;
    waveGraphics;
    wallConnectorGraphics;
    highlightGraphics;
    wallSprites = /* @__PURE__ */ new Map();
    wallHpBars = /* @__PURE__ */ new Map();
    quarrySprites = /* @__PURE__ */ new Map();
    quarryReadyRings = /* @__PURE__ */ new Map();
    sectorLabels = /* @__PURE__ */ new Map();
    sectorMedals = /* @__PURE__ */ new Map();
    clanSprites = /* @__PURE__ */ new Map();
    shipVisuals = /* @__PURE__ */ new Map();
    carts = [];
    arrows = [];
    hoverTile = null;
    animTime = 0;
    simUnsubscribers = [];
    constructor() {
      super({ key: "HakataMapScene" });
    }
    bindContext(sim, soundMgr) {
      this.sim = sim;
      this.soundMgr = soundMgr;
    }
    preload() {
      if (!this.textures.exists("hakata_scroll_bg")) {
        this.load.image("hakata_scroll_bg", "assets/backgrounds/hakata_scroll_bg.png");
      }
      if (!this.textures.exists("stone_wall_states")) {
        this.load.spritesheet("stone_wall_states", "assets/sprites/stone_wall_states_4x1.png", {
          frameWidth: 256,
          frameHeight: 256
        });
      }
      if (!this.textures.exists("quarry_node")) {
        this.load.image("quarry_node", "assets/sprites/quarry_node.png");
      }
      if (!this.textures.exists("fleet_ship")) {
        this.load.image("fleet_ship", "assets/sprites/fleet_ship.png");
      }
      if (!this.textures.exists("clan_mon_crests")) {
        this.load.spritesheet("clan_mon_crests", "assets/sprites/clan_mon_crests_4x1.png", {
          frameWidth: 256,
          frameHeight: 256
        });
      }
      if (!this.textures.exists("defense_medal")) {
        this.load.image("defense_medal", "assets/sprites/defense_medal.png");
      }
    }
    create() {
      this.wallSprites.clear();
      this.wallHpBars.clear();
      this.quarrySprites.clear();
      this.quarryReadyRings.clear();
      this.sectorLabels.clear();
      this.sectorMedals.clear();
      this.clanSprites.clear();
      this.shipVisuals.clear();
      this.carts = [];
      this.arrows = [];
      this.animTime = 0;
      this.bgSprite = this.add.image(0, 0, "hakata_scroll_bg").setOrigin(0.5, 0.5).setDepth(0);
      this.mapGraphics = this.add.graphics().setDepth(2);
      this.waveGraphics = this.add.graphics().setDepth(3);
      this.wallConnectorGraphics = this.add.graphics().setDepth(5);
      this.highlightGraphics = this.add.graphics().setDepth(8);
      for (const sec of SECTORS) {
        const qKey = `${sec.quarryCol},${sec.quarryRow}`;
        const ring = this.add.circle(0, 0, 20, 13935682, 0.18).setStrokeStyle(2, 12092968, 0.85).setDepth(5);
        this.quarryReadyRings.set(qKey, ring);
        const qSprite = this.add.image(0, 0, "quarry_node").setOrigin(0.5, 0.5).setDepth(6);
        this.quarrySprites.set(qKey, qSprite);
        const label = this.add.text(0, 0, sec.name.toUpperCase(), {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: "15px",
          fontStyle: "bold",
          color: "#2b2118",
          backgroundColor: "rgba(247, 239, 222, 0.86)",
          padding: { x: 7, y: 3 }
        }).setOrigin(0.5, 0.5).setDepth(14);
        this.sectorLabels.set(sec.id, label);
        const medalImg = this.add.image(0, 0, "defense_medal").setOrigin(0.5, 0.5).setDepth(15).setVisible(false);
        this.sectorMedals.set(sec.id, medalImg);
      }
      for (const clan of CLANS) {
        const sprite = this.add.sprite(0, 0, "clan_mon_crests", clan.monFrame).setOrigin(0.5, 0.5).setDepth(13).setVisible(false);
        this.clanSprites.set(clan.id, sprite);
      }
      this.bindSimEvents();
      this.input.on("pointermove", (pointer) => {
        this.hoverTile = this.screenToGrid(pointer.x, pointer.y);
      });
      this.input.on("pointerdown", (pointer) => {
        this.soundMgr.unlockAndStartBgm();
        const cell = this.screenToGrid(pointer.x, pointer.y);
        if (cell) {
          this.sim.interactTile(cell.col, cell.row);
        }
      });
      this.layoutBoard(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        this.layoutBoard(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        for (const unsub of this.simUnsubscribers) unsub();
        this.simUnsubscribers = [];
      });
      this.syncAllWalls();
      this.syncClanPositions();
    }
    bindSimEvents() {
      const onTileChanged = (tile, reason) => {
        this.syncWallAt(tile);
        this.redrawWallConnectors();
        if (reason === "build" || reason === "repair") {
          this.soundMgr.playStonePlace();
          this.spawnBuildDust(tile.col, tile.row);
        } else if (reason === "destroy") {
          this.soundMgr.playImpact();
          this.cameras.main.shake(140, 4e-3);
        }
      };
      const onClanMoved = () => {
        this.soundMgr.playClanAssign();
        this.syncClanPositions();
      };
      const onWaveStarted = () => {
        this.soundMgr.playWaveAlert();
      };
      const onWaveCleared = (_w, _b, earnedMedal) => {
        if (earnedMedal) {
          this.soundMgr.playMedal();
        } else {
          this.soundMgr.playClanAssign();
        }
      };
      const onShipSpawned = (ship) => {
        this.createShipVisual(ship);
      };
      const onShipDestroyed = (ship) => {
        this.destroyShipVisual(ship);
        this.spawnSplash(ship.x, ship.y, 3894924);
      };
      const onShipImpact = (ship, hitWall, tile) => {
        this.soundMgr.playImpact();
        this.spawnSplash(tile.col, tile.row, hitWall ? 12759704 : 12597547);
        if (!hitWall) {
          this.cameras.main.shake(110, 3e-3);
        }
        const vis = this.shipVisuals.get(ship.id);
        if (vis) {
          this.tweens.add({
            targets: vis.sprite,
            y: vis.sprite.y - 6,
            duration: 90,
            yoyo: true
          });
        }
      };
      const onArrowFired = (fromCol, fromRow, ship, clanId) => {
        this.soundMgr.playArrow();
        const from = this.gridToScreen(fromCol, fromRow);
        const to = this.gridToScreen(ship.x, ship.y);
        const clan = CLANS.find((c) => c.id === clanId);
        const color = clan ? clan.accentHex : 2826520;
        const line = this.add.line(0, 0, from.x, from.y, from.x, from.y, color, 0.92).setLineWidth(2.5).setDepth(16);
        this.arrows.push({
          line,
          fromX: from.x,
          fromY: from.y,
          toX: to.x,
          toY: to.y,
          t: 0,
          duration: 0.22
        });
      };
      const onCartDispatched = (fromCol, fromRow, toCol, toRow, amount) => {
        const from = this.gridToScreen(fromCol, fromRow);
        const to = this.gridToScreen(toCol, toRow);
        const dot = this.add.circle(from.x, from.y, amount > 0 ? 6 : 4, amount > 0 ? 13933354 : 9075042, 0.95).setStrokeStyle(1.5, 2826520, 0.9).setDepth(12);
        let label;
        if (amount > 0) {
          this.soundMgr.playStonePlace();
          label = this.add.text(from.x, from.y - 14, `+${amount}`, {
            fontFamily: '"Spectral", Georgia, serif',
            fontSize: "14px",
            fontStyle: "bold",
            color: "#6e4710",
            backgroundColor: "rgba(249,241,222,0.9)",
            padding: { x: 4, y: 1 }
          }).setOrigin(0.5, 0.5).setDepth(17);
        }
        this.carts.push({
          dot,
          label,
          fromX: from.x,
          fromY: from.y,
          toX: to.x,
          toY: to.y,
          t: 0,
          duration: 0.95
        });
      };
      const onTideChanged = (tide) => {
        if (tide === "rough") {
          this.soundMgr.playRoughTide();
        }
      };
      const onSectorFortified = () => {
        this.soundMgr.playMedal();
        this.syncSectorMedals();
      };
      const onStateChanged = () => {
        this.syncSectorMedals();
        this.syncClanPositions();
        if (this.sim.ships.length === 0 && this.shipVisuals.size > 0) {
          for (const [, vis] of this.shipVisuals) {
            vis.sprite.destroy();
            vis.hpBg.destroy();
            vis.hpFill.destroy();
          }
          this.shipVisuals.clear();
        }
        if (this.sim.getTotalWallsBuilt() === 0 && this.wallSprites.size > 0) {
          this.syncAllWalls();
        }
      };
      this.sim.on("tileChanged", onTileChanged);
      this.sim.on("clanMoved", onClanMoved);
      this.sim.on("waveStarted", onWaveStarted);
      this.sim.on("waveCleared", onWaveCleared);
      this.sim.on("shipSpawned", onShipSpawned);
      this.sim.on("shipDestroyed", onShipDestroyed);
      this.sim.on("shipImpact", onShipImpact);
      this.sim.on("arrowFired", onArrowFired);
      this.sim.on("cartDispatched", onCartDispatched);
      this.sim.on("tideChanged", onTideChanged);
      this.sim.on("sectorFortified", onSectorFortified);
      this.sim.on("stateChanged", onStateChanged);
      this.simUnsubscribers.push(
        () => this.sim.off("tileChanged", onTileChanged),
        () => this.sim.off("clanMoved", onClanMoved),
        () => this.sim.off("waveStarted", onWaveStarted),
        () => this.sim.off("waveCleared", onWaveCleared),
        () => this.sim.off("shipSpawned", onShipSpawned),
        () => this.sim.off("shipDestroyed", onShipDestroyed),
        () => this.sim.off("shipImpact", onShipImpact),
        () => this.sim.off("arrowFired", onArrowFired),
        () => this.sim.off("cartDispatched", onCartDispatched),
        () => this.sim.off("tideChanged", onTideChanged),
        () => this.sim.off("sectorFortified", onSectorFortified),
        () => this.sim.off("stateChanged", onStateChanged)
      );
    }
    layoutBoard(viewW, viewH) {
      if (this.bgSprite) {
        this.bgSprite.setPosition(viewW / 2, viewH / 2);
        const scaleX = viewW / 2048;
        const scaleY = viewH / 1024;
        this.bgSprite.setScale(Math.max(scaleX, scaleY));
      }
      const isPortrait = viewH > viewW;
      const isShortLandscape = viewH < 460;
      const topSafe = isShortLandscape ? 54 : isPortrait ? 112 : 76;
      const bottomSafe = isShortLandscape ? 74 : isPortrait ? 168 : 114;
      const sideSafe = isPortrait ? 10 : 24;
      const availW = Math.max(240, viewW - sideSafe * 2);
      const availH = Math.max(180, viewH - topSafe - bottomSafe);
      this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
      this.boardW = this.tileSize * GRID_COLS;
      this.boardH = this.tileSize * GRID_ROWS;
      this.boardX = Math.floor((viewW - this.boardW) / 2);
      this.boardY = Math.floor(topSafe + (availH - this.boardH) / 2);
      this.redrawStaticMap();
      this.redrawWallConnectors();
      this.repositionStaticObjects();
      this.syncAllWalls();
      this.syncClanPositions();
      this.syncSectorMedals();
    }
    gridToScreen(col, row) {
      return {
        x: this.boardX + (col + 0.5) * this.tileSize,
        y: this.boardY + (row + 0.5) * this.tileSize
      };
    }
    screenToGrid(x, y) {
      const col = Math.floor((x - this.boardX) / this.tileSize);
      const row = Math.floor((y - this.boardY) / this.tileSize);
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
      return { col, row };
    }
    redrawStaticMap() {
      const g = this.mapGraphics;
      g.clear();
      g.fillStyle(16116951, 0.72);
      g.fillRoundedRect(this.boardX - 8, this.boardY - 8, this.boardW + 16, this.boardH + 16, 10);
      g.lineStyle(2.5, 3878692, 0.85);
      g.strokeRoundedRect(this.boardX - 8, this.boardY - 8, this.boardW + 16, this.boardH + 16, 10);
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.getTile(c, r);
          if (!tile) continue;
          const x = this.boardX + c * this.tileSize;
          const y = this.boardY + r * this.tileSize;
          if (tile.terrain === "sea") {
            g.fillStyle(4615559, 0.78);
            g.fillRect(x, y, this.tileSize, this.tileSize);
          } else if (tile.terrain === "shoal") {
            g.fillStyle(7247272, 0.72);
            g.fillRect(x, y, this.tileSize, this.tileSize);
          } else if (tile.terrain === "beach") {
            g.fillStyle(15127463, 0.92);
            g.fillRect(x, y, this.tileSize, this.tileSize);
            g.fillStyle(16249572, 0.65);
            g.fillRect(x, y, this.tileSize, Math.max(3, this.tileSize * 0.08));
            g.lineStyle(1.2, 9402196, 0.55);
            g.strokeRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4);
          } else {
            const shade = (c + r) % 2 === 0 ? 14274473 : 13813663;
            g.fillStyle(shade, 0.76);
            g.fillRect(x, y, this.tileSize, this.tileSize);
          }
        }
      }
      g.lineStyle(1, 3878692, 0.14);
      for (let c = 0; c <= GRID_COLS; c++) {
        const x = this.boardX + c * this.tileSize;
        g.lineBetween(x, this.boardY, x, this.boardY + this.boardH);
      }
      for (let r = 0; r <= GRID_ROWS; r++) {
        const y = this.boardY + r * this.tileSize;
        g.lineBetween(this.boardX, y, this.boardX + this.boardW, y);
      }
      g.lineStyle(2, 2826520, 0.42);
      for (let i = 1; i < SECTORS.length; i++) {
        const x = this.boardX + SECTORS[i].startCol * this.tileSize;
        g.lineBetween(x, this.boardY, x, this.boardY + this.boardH);
      }
      g.lineStyle(3, 10256985, 0.6);
      for (const sec of SECTORS) {
        const qPos = this.gridToScreen(sec.quarryCol, sec.quarryRow);
        const bCol = Math.round(sec.bannerCol);
        const bRow = sec.beachRows[bCol] ?? 5;
        const bPos = this.gridToScreen(bCol, bRow);
        g.lineBetween(qPos.x, qPos.y, bPos.x, bPos.y);
      }
    }
    redrawWallConnectors() {
      const g = this.wallConnectorGraphics;
      g.clear();
      const thickness = Math.max(8, this.tileSize * 0.24);
      for (let c = 0; c < GRID_COLS - 1; c++) {
        const secA = this.sim.getSectorDefForCol(c);
        const secB = this.sim.getSectorDefForCol(c + 1);
        const rA = secA.beachRows[c];
        const rB = secB.beachRows[c + 1];
        if (rA === void 0 || rB === void 0) continue;
        const tA = this.sim.getTile(c, rA);
        const tB = this.sim.getTile(c + 1, rB);
        if (tA?.hasWall && tB?.hasWall) {
          const pA = this.gridToScreen(c, rA);
          const pB = this.gridToScreen(c + 1, rB);
          g.lineStyle(thickness + 3, 3879208, 0.92);
          g.lineBetween(pA.x, pA.y, pB.x, pB.y);
          g.lineStyle(thickness - 2, 11050897, 0.95);
          g.lineBetween(pA.x, pA.y, pB.x, pB.y);
        }
      }
    }
    repositionStaticObjects() {
      const quarryScale = this.tileSize * 1.08 / 256;
      const medalScale = this.tileSize * 0.56 / 256;
      const fontSize = Math.max(11, Math.min(15, Math.floor(this.tileSize * 0.25)));
      for (const sec of SECTORS) {
        const qKey = `${sec.quarryCol},${sec.quarryRow}`;
        const qPos = this.gridToScreen(sec.quarryCol, sec.quarryRow);
        const qSprite = this.quarrySprites.get(qKey);
        if (qSprite) {
          qSprite.setPosition(qPos.x, qPos.y).setScale(quarryScale);
        }
        const ring = this.quarryReadyRings.get(qKey);
        if (ring) {
          ring.setPosition(qPos.x, qPos.y).setRadius(this.tileSize * 0.48);
        }
        const labelX = this.boardX + (sec.startCol + sec.endCol + 1) / 2 * this.tileSize;
        const labelY = this.boardY + this.boardH - Math.max(14, this.tileSize * 0.32);
        const label = this.sectorLabels.get(sec.id);
        if (label) {
          label.setPosition(labelX, labelY).setFontSize(`${fontSize}px`);
        }
        const medal = this.sectorMedals.get(sec.id);
        if (medal && label) {
          medal.setPosition(labelX + label.width * 0.5 + this.tileSize * 0.26, labelY).setScale(medalScale);
        }
      }
    }
    syncAllWalls() {
      for (const [, sp] of this.wallSprites) sp.destroy();
      this.wallSprites.clear();
      for (const [, bar] of this.wallHpBars) {
        bar.bg.destroy();
        bar.fill.destroy();
      }
      this.wallHpBars.clear();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.getTile(c, r);
          if (tile?.hasWall) {
            this.syncWallAt(tile);
          }
        }
      }
      this.redrawWallConnectors();
    }
    syncWallAt(tile) {
      const key = `${tile.col},${tile.row}`;
      const pos = this.gridToScreen(tile.col, tile.row);
      if (!tile.hasWall) {
        const existing = this.wallSprites.get(key);
        if (existing) {
          existing.destroy();
          this.wallSprites.delete(key);
        }
        const bar2 = this.wallHpBars.get(key);
        if (bar2) {
          bar2.bg.destroy();
          bar2.fill.destroy();
          this.wallHpBars.delete(key);
        }
        return;
      }
      const hpRatio = tile.wallMaxHp > 0 ? tile.wallHp / tile.wallMaxHp : 1;
      const frame = hpRatio < 0.5 ? 2 : tile.wallLevel >= 1 ? 1 : 0;
      const scale = this.tileSize * 1.06 / 256;
      let sprite = this.wallSprites.get(key);
      if (!sprite) {
        sprite = this.add.sprite(pos.x, pos.y, "stone_wall_states", frame).setOrigin(0.5, 0.5).setDepth(7);
        this.wallSprites.set(key, sprite);
      } else {
        sprite.setFrame(frame);
      }
      sprite.setPosition(pos.x, pos.y).setScale(scale);
      let bar = this.wallHpBars.get(key);
      if (hpRatio < 0.99) {
        const barW = Math.max(24, this.tileSize * 0.72);
        const barH = 5;
        const barY = pos.y + this.tileSize * 0.34;
        if (!bar) {
          const bg = this.add.rectangle(pos.x, barY, barW, barH, 2826520, 0.85).setDepth(11);
          const fill = this.add.rectangle(pos.x - barW / 2, barY, barW * hpRatio, barH - 2, hpRatio < 0.4 ? 12597547 : 5606191, 1).setOrigin(0, 0.5).setDepth(12);
          bar = { bg, fill };
          this.wallHpBars.set(key, bar);
        } else {
          bar.bg.setPosition(pos.x, barY).setSize(barW, barH).setVisible(true);
          bar.fill.setPosition(pos.x - barW / 2, barY).setSize(Math.max(2, barW * hpRatio), barH - 2).setFillStyle(hpRatio < 0.4 ? 12597547 : 5606191, 1).setVisible(true);
        }
      } else if (bar) {
        bar.bg.setVisible(false);
        bar.fill.setVisible(false);
      }
    }
    syncClanPositions() {
      const monScale = this.tileSize * 0.72 / 256;
      const perSector = /* @__PURE__ */ new Map();
      for (const clan of CLANS) {
        const rt = this.sim.clans[clan.id];
        if (rt.sectorId) {
          const arr = perSector.get(rt.sectorId) ?? [];
          arr.push(clan.id);
          perSector.set(rt.sectorId, arr);
        }
      }
      for (const clan of CLANS) {
        const sprite = this.clanSprites.get(clan.id);
        if (!sprite) continue;
        const rt = this.sim.clans[clan.id];
        if (!rt.sectorId) {
          sprite.setVisible(false);
          continue;
        }
        const sec = this.sim.getSectorDef(rt.sectorId);
        const list = perSector.get(rt.sectorId) ?? [clan.id];
        const idx = list.indexOf(clan.id);
        const offsetCols = (idx - (list.length - 1) / 2) * 0.85;
        const baseCol = sec.bannerCol + offsetCols;
        const beachRow = sec.beachRows[Math.round(sec.bannerCol)] ?? 5;
        const pos = this.gridToScreen(baseCol, beachRow + 1.05);
        sprite.setVisible(true).setScale(monScale).setAlpha(rt.marchTimer > 0 ? 0.6 : 1);
        this.tweens.killTweensOf(sprite);
        this.tweens.add({
          targets: sprite,
          x: pos.x,
          y: pos.y,
          duration: 240,
          ease: "Quad.easeOut"
        });
      }
    }
    syncSectorMedals() {
      for (const sec of SECTORS) {
        const medal = this.sectorMedals.get(sec.id);
        if (medal) {
          medal.setVisible(this.sim.sectors[sec.id].fortified);
        }
      }
    }
    createShipVisual(ship) {
      const pos = this.gridToScreen(ship.x, ship.y);
      const scale = this.tileSize * (ship.isHeavy ? 0.96 : 0.78) / 256;
      const sprite = this.add.sprite(pos.x, pos.y, "fleet_ship").setOrigin(0.5, 0.5).setScale(scale).setDepth(10);
      const barW = Math.max(24, this.tileSize * 0.65);
      const hpBg = this.add.rectangle(pos.x, pos.y - this.tileSize * 0.42, barW, 5, 2038036, 0.85).setDepth(11).setVisible(false);
      const hpFill = this.add.rectangle(pos.x - barW / 2, pos.y - this.tileSize * 0.42, barW, 3, 14042424, 1).setOrigin(0, 0.5).setDepth(12).setVisible(false);
      this.shipVisuals.set(ship.id, { sprite, hpBg, hpFill });
    }
    destroyShipVisual(ship) {
      const vis = this.shipVisuals.get(ship.id);
      if (!vis) return;
      vis.hpBg.destroy();
      vis.hpFill.destroy();
      this.tweens.add({
        targets: vis.sprite,
        alpha: 0,
        scale: vis.sprite.scale * 0.5,
        duration: 220,
        onComplete: () => vis.sprite.destroy()
      });
      this.shipVisuals.delete(ship.id);
    }
    spawnBuildDust(col, row) {
      const pos = this.gridToScreen(col, row);
      for (let i = 0; i < 6; i++) {
        const ang = Math.PI * 2 * i / 6;
        const p = this.add.circle(pos.x, pos.y, 4, 15260864, 0.85).setDepth(15);
        this.tweens.add({
          targets: p,
          x: pos.x + Math.cos(ang) * this.tileSize * 0.42,
          y: pos.y + Math.sin(ang) * this.tileSize * 0.42,
          alpha: 0,
          scale: 0.3,
          duration: 320,
          onComplete: () => p.destroy()
        });
      }
    }
    spawnSplash(col, row, color) {
      const pos = this.gridToScreen(col, row);
      const ring = this.add.circle(pos.x, pos.y, 5, color, 0).setStrokeStyle(2.5, color, 0.9).setDepth(15);
      this.tweens.add({
        targets: ring,
        radius: this.tileSize * 0.48,
        alpha: 0,
        duration: 360,
        onComplete: () => ring.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      this.sim.step(dt);
      this.drawAnimatedWaves();
      this.drawHighlights();
      for (const sec of SECTORS) {
        const qTile = this.sim.getTile(sec.quarryCol, sec.quarryRow);
        const ring = this.quarryReadyRings.get(`${sec.quarryCol},${sec.quarryRow}`);
        if (ring && qTile) {
          const ready = qTile.quarryBoostTimer <= 0;
          ring.setVisible(ready);
          if (ready) {
            const pulse = 0.94 + Math.sin(this.animTime * 3.5) * 0.08;
            ring.setScale(pulse);
          }
        }
      }
      for (const ship of this.sim.ships) {
        let vis = this.shipVisuals.get(ship.id);
        if (!vis) {
          this.createShipVisual(ship);
          vis = this.shipVisuals.get(ship.id);
        }
        if (!vis) continue;
        const pos = this.gridToScreen(ship.x, ship.y);
        const sway = Math.sin(this.animTime * (this.sim.tide === "rough" ? 6.5 : 3.2) + ship.id) * 2.5;
        vis.sprite.setPosition(pos.x + sway, pos.y);
        vis.sprite.setRotation(Math.sin(this.animTime * 2.5 + ship.id) * (this.sim.tide === "rough" ? 0.14 : 0.05));
        if (ship.hitFlash > 0) {
          vis.sprite.setTint(16777215).setTintMode(import_phaser.default.TintModes.FILL);
        } else {
          vis.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
        }
        const ratio = Math.max(0, ship.hp / ship.maxHp);
        const showHp = ratio < 0.99;
        vis.hpBg.setVisible(showHp);
        vis.hpFill.setVisible(showHp);
        if (showHp) {
          const barW = Math.max(24, this.tileSize * 0.65);
          const by = pos.y - this.tileSize * 0.42;
          vis.hpBg.setPosition(pos.x, by);
          vis.hpFill.setPosition(pos.x - barW / 2, by).setSize(Math.max(2, barW * ratio), 3);
        }
      }
      for (let i = this.arrows.length - 1; i >= 0; i--) {
        const a = this.arrows[i];
        a.t += dt;
        const p = Math.min(1, a.t / a.duration);
        const pTail = Math.max(0, p - 0.35);
        const x1 = import_phaser.default.Math.Linear(a.fromX, a.toX, pTail);
        const y1 = import_phaser.default.Math.Linear(a.fromY, a.toY, pTail);
        const x2 = import_phaser.default.Math.Linear(a.fromX, a.toX, p);
        const y2 = import_phaser.default.Math.Linear(a.fromY, a.toY, p);
        a.line.setTo(x1, y1, x2, y2);
        if (p >= 1) {
          a.line.destroy();
          this.arrows.splice(i, 1);
        }
      }
      for (let i = this.carts.length - 1; i >= 0; i--) {
        const c = this.carts[i];
        c.t += dt;
        const p = Math.min(1, c.t / c.duration);
        const cx = import_phaser.default.Math.Linear(c.fromX, c.toX, p);
        const cy = import_phaser.default.Math.Linear(c.fromY, c.toY, p);
        c.dot.setPosition(cx, cy);
        if (c.label) {
          c.label.setPosition(cx, cy - 16 - p * 12).setAlpha(1 - p * 0.7);
        }
        if (p >= 1) {
          c.dot.destroy();
          c.label?.destroy();
          this.carts.splice(i, 1);
        }
      }
    }
    drawAnimatedWaves() {
      const g = this.waveGraphics;
      g.clear();
      const isRough = this.sim.tide === "rough";
      const waveColor = isRough ? 15923194 : 14411758;
      const alpha = isRough ? 0.55 : 0.28;
      const speed = isRough ? 34 : 14;
      const amp = isRough ? 4.5 : 2.2;
      g.lineStyle(isRough ? 2.4 : 1.4, waveColor, alpha);
      for (let r = 0; r < 4; r++) {
        const baseY = this.boardY + (r + 0.5) * this.tileSize;
        for (let seg = 0; seg < 6; seg++) {
          const shift = (this.animTime * speed + seg * 120 + r * 55) % (this.boardW - 40);
          const sx = this.boardX + 16 + shift;
          const sy = baseY + Math.sin(this.animTime * 2.5 + seg + r) * amp;
          g.beginPath();
          g.moveTo(sx, sy);
          g.lineTo(sx + 14, sy - amp * 0.7);
          g.lineTo(sx + 28, sy);
          g.strokePath();
        }
      }
      if (isRough) {
        g.fillStyle(2047062, 0.22);
        g.fillRect(this.boardX, this.boardY, this.boardW, this.tileSize * 4);
      }
    }
    drawHighlights() {
      const g = this.highlightGraphics;
      g.clear();
      if (this.sim.screen !== "playing") return;
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4.5);
      const tutStep = this.sim.getCurrentTutorialStep();
      for (const sec of SECTORS) {
        if (this.sim.sectors[sec.id].incomingThreat) {
          const cx = this.boardX + (sec.startCol + sec.endCol + 1) / 2 * this.tileSize;
          const cy = this.boardY + 12 + pulse * 4;
          g.fillStyle(12597547, 0.72 + pulse * 0.25);
          g.fillTriangle(cx - 9, cy - 6, cx + 9, cy - 6, cx, cy + 7);
        }
      }
      if (this.sim.selectedTool === "assign" && this.sim.selectedClanId) {
        const clan = CLANS.find((c) => c.id === this.sim.selectedClanId);
        const color = clan ? clan.accentHex : 12139306;
        for (const sec of SECTORS) {
          const sx = this.boardX + sec.startCol * this.tileSize + 2;
          const sw = (sec.endCol - sec.startCol + 1) * this.tileSize - 4;
          g.lineStyle(3, color, 0.45 + pulse * 0.4);
          g.strokeRoundedRect(sx, this.boardY + 2, sw, this.boardH - 4, 6);
        }
      }
      if (tutStep?.highlightType === "beach") {
        const imazu = SECTORS[0];
        for (const [colStr, row] of Object.entries(imazu.beachRows)) {
          const col = Number(colStr);
          const tile = this.sim.getTile(col, row);
          if (tile && !tile.hasWall) {
            const x = this.boardX + col * this.tileSize + 3;
            const y = this.boardY + row * this.tileSize + 3;
            g.lineStyle(3, 13929244, 0.65 + pulse * 0.35);
            g.strokeRoundedRect(x, y, this.tileSize - 6, this.tileSize - 6, 6);
          }
        }
      } else if (tutStep?.highlightType === "quarry") {
        const imazu = SECTORS[0];
        const qPos = this.gridToScreen(imazu.quarryCol, imazu.quarryRow);
        g.lineStyle(3.5, 13929244, 0.7 + pulse * 0.3);
        g.strokeCircle(qPos.x, qPos.y, this.tileSize * (0.52 + pulse * 0.08));
      }
      if (this.hoverTile) {
        const tile = this.sim.getTile(this.hoverTile.col, this.hoverTile.row);
        if (tile && (tile.terrain === "beach" || tile.terrain === "quarry")) {
          const x = this.boardX + tile.col * this.tileSize + 2;
          const y = this.boardY + tile.row * this.tileSize + 2;
          g.lineStyle(2.5, 2826520, 0.75);
          g.strokeRoundedRect(x, y, this.tileSize - 4, this.tileSize - 4, 5);
        }
      }
    }
  };

  // src/ui/hudController.ts
  var HudController = class {
    sim;
    soundMgr;
    saveData;
    // DOM containers
    titleOverlay;
    hudLayer;
    tutorialCard;
    eduModal;
    armoryModal;
    glossaryModal;
    endModal;
    toastContainer;
    // HUD readouts
    yearWaveEl;
    integrityEl;
    stoneEl;
    logisticsEl;
    patrolEl;
    medalsEl;
    tideBadgeEl;
    muteBtn;
    waveBtn;
    armoryBtn;
    clanButtons = /* @__PURE__ */ new Map();
    armoryOpen = false;
    glossaryOpen = false;
    constructor(sim, soundMgr, saveData) {
      this.sim = sim;
      this.soundMgr = soundMgr;
      this.saveData = saveData;
      this.titleOverlay = document.getElementById("title-overlay");
      this.hudLayer = document.getElementById("hud-layer");
      this.tutorialCard = document.getElementById("tutorial-card");
      this.eduModal = document.getElementById("edu-modal");
      this.armoryModal = document.getElementById("armory-modal");
      this.glossaryModal = document.getElementById("glossary-modal");
      this.endModal = document.getElementById("end-modal");
      this.toastContainer = document.getElementById("toast-container");
      this.yearWaveEl = document.getElementById("hud-year-wave");
      this.integrityEl = document.getElementById("hud-integrity");
      this.stoneEl = document.getElementById("hud-stone");
      this.logisticsEl = document.getElementById("hud-logistics");
      this.patrolEl = document.getElementById("hud-patrol");
      this.medalsEl = document.getElementById("hud-medals");
      this.tideBadgeEl = document.getElementById("hud-tide");
      this.muteBtn = document.getElementById("btn-mute");
      this.waveBtn = document.getElementById("btn-wave");
      this.armoryBtn = document.getElementById("btn-armory");
      this.buildClanDock();
      this.buildGlossaryContent();
      this.bindControls();
      this.bindSimEvents();
      this.updateTitleBestRecord();
      this.syncState(this.sim.getSnapshot());
    }
    setSaveData(save) {
      this.saveData = save;
      this.updateTitleBestRecord();
    }
    updateTitleBestRecord() {
      const el = document.getElementById("title-best-record");
      if (!el) return;
      if (this.saveData.highScore > 0) {
        el.textContent = `Best Score: ${this.saveData.highScore} \xB7 Campaigns Won: ${this.saveData.victories}`;
        el.style.display = "inline-block";
      } else {
        el.style.display = "none";
      }
    }
    buildClanDock() {
      const dock = document.getElementById("clan-dock");
      dock.innerHTML = "";
      for (const clan of CLANS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "clan-btn";
        btn.dataset.clanId = clan.id;
        btn.innerHTML = `
        <img class="clan-mon-img" src="${clan.monIconPath}" alt="${clan.name} crest" />
        <div class="clan-meta">
          <span class="clan-name">${clan.name.replace(" Clan", "")}</span>
          <span class="clan-sector" data-role="sector">Reserve</span>
        </div>
      `;
        btn.title = `${clan.name} (${clan.title}): ${clan.traitSummary}`;
        btn.addEventListener("click", () => {
          this.soundMgr.unlockAndStartBgm();
          this.soundMgr.playClick();
          this.sim.selectClan(clan.id);
        });
        dock.appendChild(btn);
        this.clanButtons.set(clan.id, btn);
      }
    }
    buildGlossaryContent() {
      const list = document.getElementById("glossary-list");
      list.innerHTML = GLOSSARY_ENTRIES.map(
        (entry) => `
      <div class="glossary-item">
        <div class="glossary-term-row">
          <strong>${entry.term}</strong>
          ${entry.pronunciation ? `<span class="glossary-pron">(${entry.pronunciation})</span>` : ""}
        </div>
        <p class="glossary-def">${entry.definition}</p>
        <p class="glossary-role"><em>In Hakata Bay Bastion:</em> ${entry.inGameRole}</p>
      </div>
    `
      ).join("");
    }
    bindControls() {
      const startBtn = document.getElementById("btn-start-campaign");
      startBtn.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playClanAssign();
        this.sim.startNewCampaign(false);
      });
      const quickStartBtn = document.getElementById("btn-quick-start");
      quickStartBtn.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playClanAssign();
        this.sim.startNewCampaign(true);
      });
      this.muteBtn.addEventListener("click", () => {
        const muted = this.soundMgr.toggleMute();
        this.muteBtn.textContent = muted ? "\u{1F507} Muted" : "\u{1F50A} Sound";
      });
      this.waveBtn.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.sim.launchWaveEarly();
      });
      this.armoryBtn.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playClick();
        this.toggleArmory(true);
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playClick();
        this.toggleGlossary(true);
      });
      document.getElementById("btn-close-armory").addEventListener("click", () => {
        this.soundMgr.playClick();
        this.toggleArmory(false);
      });
      document.getElementById("btn-close-glossary").addEventListener("click", () => {
        this.soundMgr.playClick();
        this.toggleGlossary(false);
      });
      document.getElementById("btn-tutorial-skip").addEventListener("click", () => {
        this.soundMgr.playClick();
        this.sim.skipTutorial();
      });
      document.getElementById("btn-edu-dismiss").addEventListener("click", () => {
        this.soundMgr.playClick();
        this.sim.dismissPopup();
      });
      document.getElementById("btn-play-again").addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playClanAssign();
        this.endModal.classList.add("hidden");
        this.sim.startNewCampaign(true);
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.soundMgr.unlockAndStartBgm();
          this.sim.startNewCampaign(false);
          return;
        }
        if (this.sim.screen !== "playing") return;
        if (e.key === "1") this.sim.selectClan("shoni");
        else if (e.key === "2") this.sim.selectClan("otomo");
        else if (e.key === "3") this.sim.selectClan("shimazu");
        else if (e.key === "m" || e.key === "M") {
          const muted = this.soundMgr.toggleMute();
          this.muteBtn.textContent = muted ? "\u{1F507} Muted" : "\u{1F50A} Sound";
        } else if (e.key === "Escape") {
          this.toggleArmory(false);
          this.toggleGlossary(false);
          this.sim.setTool("build");
        }
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", (state) => this.syncState(state));
      this.sim.on("eduPopup", (popup) => this.showEduPopup(popup));
      this.sim.on("toast", (msg, tone) => this.showToast(msg, tone ?? "info"));
      this.sim.on("gameOver", (victory, state) => this.showEndScreen(victory, state));
    }
    toggleArmory(open) {
      this.armoryOpen = open;
      if (open) {
        this.glossaryOpen = false;
        this.glossaryModal.classList.add("hidden");
        this.renderArmoryCards();
        this.armoryModal.classList.remove("hidden");
        this.sim.paused = true;
      } else {
        this.armoryModal.classList.add("hidden");
        this.sim.paused = false;
      }
    }
    toggleGlossary(open) {
      this.glossaryOpen = open;
      if (open) {
        this.armoryOpen = false;
        this.armoryModal.classList.add("hidden");
        this.glossaryModal.classList.remove("hidden");
        this.sim.paused = true;
      } else {
        this.glossaryModal.classList.add("hidden");
        this.sim.paused = false;
      }
    }
    renderArmoryCards() {
      const list = document.getElementById("armory-list");
      const medalCountEl = document.getElementById("armory-medal-count");
      medalCountEl.textContent = `${this.sim.medals}`;
      list.innerHTML = "";
      for (const upg of UPGRADES) {
        const level = this.sim.upgrades[upg.id];
        const maxed = level >= upg.maxLevel;
        const canAfford = this.sim.medals >= upg.baseMedalCost && !maxed;
        const card = document.createElement("div");
        card.className = "armory-card";
        card.innerHTML = `
        <div class="armory-card-head">
          <h4>${upg.name}</h4>
          <span class="armory-lvl">Lv. ${level} / ${upg.maxLevel}</span>
        </div>
        <p class="armory-desc">${upg.description}</p>
        <p class="armory-note"><strong>History & Logistics:</strong> ${upg.realWorldNote}</p>
        <button type="button" class="scroll-btn primary" ${canAfford ? "" : "disabled"}>
          ${maxed ? "Fully Upgraded" : `Upgrade (${upg.baseMedalCost} Medal)`}
        </button>
      `;
        const btn = card.querySelector("button");
        btn.addEventListener("click", () => {
          if (this.sim.purchaseUpgrade(upg.id)) {
            this.soundMgr.playMedal();
            this.renderArmoryCards();
          }
        });
        list.appendChild(card);
      }
    }
    showEduPopup(popup) {
      document.getElementById("edu-title").textContent = popup.title;
      document.getElementById("edu-subtitle").textContent = popup.subtitle;
      document.getElementById("edu-body").textContent = popup.body;
      document.getElementById("edu-vocab-term").textContent = popup.vocabTerm;
      document.getElementById("edu-vocab-def").textContent = popup.vocabDef;
      document.getElementById("edu-realworld").textContent = popup.realWorldLink;
      this.eduModal.classList.remove("hidden");
    }
    showEndScreen(victory, state) {
      this.toggleArmory(false);
      this.toggleGlossary(false);
      this.eduModal.classList.add("hidden");
      this.tutorialCard.classList.add("hidden");
      document.getElementById("end-title").textContent = victory ? "Hakata Bay Secured! (1274\u20131281)" : "Coastal Line Breached";
      document.getElementById("end-summary").textContent = victory ? "Your Genko Borui stone bastion and Kyushu clan garrisons stood firm through the 1281 storm, protecting the coast through smart logistics and teamwork!" : "Enemy landing craft overwhelmed an unsealed stretch of Hakata Bay. Seal coastal beaches early and shift clan patrols to threatened sectors!";
      document.getElementById("end-stats").innerHTML = `
      <div><span>Final Score</span><strong>${state.score}</strong></div>
      <div><span>Coastal Integrity</span><strong>${state.lives}%</strong></div>
      <div><span>Walls Built</span><strong>${state.wallsBuilt} / ${state.totalBeaches}</strong></div>
      <div><span>Ships Repelled</span><strong>${state.shipsRepelled}</strong></div>
      <div><span>Medals Earned</span><strong>${state.totalMedalsEarned}</strong></div>
    `;
      this.endModal.classList.remove("hidden");
    }
    showToast(message, tone) {
      const el = document.createElement("div");
      el.className = `toast toast-${tone}`;
      el.textContent = message;
      this.toastContainer.appendChild(el);
      while (this.toastContainer.children.length > 3) {
        this.toastContainer.firstElementChild?.remove();
      }
      window.setTimeout(() => {
        el.classList.add("toast-fade");
        window.setTimeout(() => el.remove(), 260);
      }, 2400);
    }
    syncState(state) {
      const isTitle = state.screen === "title";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudLayer.classList.toggle("hidden", isTitle);
      if (isTitle) return;
      this.yearWaveEl.textContent = `${state.year} \xB7 Wave ${state.wave}/${state.totalWaves}`;
      this.integrityEl.textContent = `${state.lives}%`;
      this.integrityEl.classList.toggle("danger", state.lives <= 35);
      this.stoneEl.textContent = `${state.stone}`;
      this.logisticsEl.textContent = `+${state.stoneIncome} / -${state.stoneUpkeep}/s`;
      this.patrolEl.textContent = `${state.patrolCoverage}%`;
      this.medalsEl.textContent = `${state.medals}`;
      if (state.tide === "rough") {
        this.tideBadgeEl.textContent = `\u{1F30A} Rough Tide (${state.tideTimer}s)`;
        this.tideBadgeEl.className = "hud-pill tide-rough";
      } else {
        this.tideBadgeEl.textContent = "\u26F5 Calm Bay";
        this.tideBadgeEl.className = "hud-pill tide-calm";
      }
      if (state.phase === "build") {
        this.waveBtn.disabled = false;
        this.waveBtn.textContent = state.tutorialActive && state.tutorialStepIndex < 3 ? "\u{1F941} Sound Drum" : `\u{1F941} Wave ${state.wave} (${state.phaseTimer}s)`;
        this.waveBtn.classList.add("ready");
      } else {
        this.waveBtn.disabled = true;
        this.waveBtn.textContent = `\u2694\uFE0F Fleet Active (${state.activeShips})`;
        this.waveBtn.classList.remove("ready");
      }
      this.armoryBtn.textContent = state.medals > 0 ? `\u{1F3C5} Armory (${state.medals})` : "\u{1F3C5} Armory";
      this.armoryBtn.classList.toggle("has-medals", state.medals > 0);
      for (const clan of CLANS) {
        const btn = this.clanButtons.get(clan.id);
        if (!btn) continue;
        const rt = this.sim.clans[clan.id];
        const secName = rt.sectorId ? SECTORS.find((s) => s.id === rt.sectorId)?.name ?? "Stationed" : "Reserve";
        const sectorSpan = btn.querySelector('[data-role="sector"]');
        if (sectorSpan) {
          sectorSpan.textContent = rt.marchTimer > 0 ? `\u2192 ${secName}` : secName;
        }
        btn.classList.toggle("selected", state.selectedClanId === clan.id && state.selectedTool === "assign");
      }
      const tutStep = this.sim.getCurrentTutorialStep();
      if (tutStep && state.screen === "playing" && !this.sim.activePopup && !this.armoryOpen && !this.glossaryOpen) {
        this.tutorialCard.classList.remove("hidden");
        document.getElementById("tut-title").textContent = tutStep.title;
        document.getElementById("tut-body").textContent = tutStep.body;
        document.getElementById("tut-hint").textContent = tutStep.actionHint;
        const vocabBox = document.getElementById("tut-vocab");
        if (tutStep.vocabTerm && tutStep.vocabDef) {
          vocabBox.style.display = "block";
          vocabBox.innerHTML = `<strong>${tutStep.vocabTerm}:</strong> ${tutStep.vocabDef}`;
        } else {
          vocabBox.style.display = "none";
        }
      } else {
        this.tutorialCard.classList.add("hidden");
      }
      if (!this.sim.activePopup) {
        this.eduModal.classList.add("hidden");
      }
      this.muteBtn.textContent = this.soundMgr.isMuted() ? "\u{1F507} Muted" : "\u{1F50A} Sound";
    }
  };

  // src/main.ts
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    highScore: 0,
    bestWave: 1,
    victories: 0
  };
  async function hydrateSave() {
    const raw = await loadState("hakata_lifetime_v1", DEFAULT_SAVE);
    if (!raw || typeof raw !== "object") return { ...DEFAULT_SAVE };
    return {
      schemaVersion: 1,
      highScore: Number.isFinite(raw.highScore) ? Number(raw.highScore) : 0,
      bestWave: Number.isFinite(raw.bestWave) ? Number(raw.bestWave) : 1,
      victories: Number.isFinite(raw.victories) ? Number(raw.victories) : 0
    };
  }
  async function boot() {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 400))
      ]);
    } catch {
    }
    const sim = new HakataSimulation();
    const soundMgr = new SoundManager();
    void soundMgr.preload();
    const saveData = await hydrateSave();
    const hud = new HudController(sim, soundMgr, saveData);
    const persistRecords = (victory = false) => {
      const snap = sim.getSnapshot();
      const next = {
        schemaVersion: 1,
        highScore: Math.max(saveData.highScore, snap.score),
        bestWave: Math.max(saveData.bestWave, snap.wave),
        victories: saveData.victories + (victory ? 1 : 0)
      };
      Object.assign(saveData, next);
      hud.setSaveData(saveData);
      void saveState("hakata_lifetime_v1", saveData);
    };
    sim.on("waveCleared", () => persistRecords(false));
    sim.on("gameOver", (victory) => persistRecords(victory));
    registerAutoSave(
      () => ({
        hakata_lifetime_v1: {
          ...saveData,
          highScore: Math.max(saveData.highScore, sim.score),
          bestWave: Math.max(saveData.bestWave, sim.waveIndex + 1)
        }
      }),
      { intervalMs: 15e3 }
    );
    const mapScene = new HakataMapScene();
    mapScene.bindContext(sim, soundMgr);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#efe5cc",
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
    game.events.once(import_phaser2.default.Core.Events.READY, () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.style.touchAction = "none";
        canvas.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
          sim.paused = true;
        });
        canvas.addEventListener("webglcontextrestored", () => {
          sim.paused = false;
        });
      }
    });
    const handle = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        sim.emitState();
      },
      pause() {
        sim.paused = true;
        sim.emitState();
      },
      resume() {
        sim.paused = false;
        sim.emitState();
      },
      startCampaign() {
        sim.startNewCampaign(false);
      },
      skipTutorial() {
        sim.skipTutorial();
      }
    };
    window.game = handle;
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTNvRmpBeC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NvdW5kTWFuYWdlci50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2NhbXBhaWduRGF0YS50cyIsICIuLi9zcmMvZ2FtZS9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy9zY2VuZXMvSGFrYXRhTWFwU2NlbmUudHMiLCAiLi4vc3JjL3VpL2h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBTb3VuZE1hbmFnZXIgfSBmcm9tICcuL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgeyBIYWthdGFTaW11bGF0aW9uIH0gZnJvbSAnLi9nYW1lL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgSGFrYXRhTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9IYWthdGFNYXBTY2VuZSc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWRDb250cm9sbGVyJztcbmltcG9ydCB0eXBlIHsgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgREVGQVVMVF9TQVZFOiBTYXZlRGF0YSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgaGlnaFNjb3JlOiAwLFxuICBiZXN0V2F2ZTogMSxcbiAgdmljdG9yaWVzOiAwLFxufTtcblxuYXN5bmMgZnVuY3Rpb24gaHlkcmF0ZVNhdmUoKTogUHJvbWlzZTxTYXZlRGF0YT4ge1xuICBjb25zdCByYXcgPSBhd2FpdCBsb2FkU3RhdGU8UGFydGlhbDxTYXZlRGF0YT4+KCdoYWthdGFfbGlmZXRpbWVfdjEnLCBERUZBVUxUX1NBVkUpO1xuICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0JykgcmV0dXJuIHsgLi4uREVGQVVMVF9TQVZFIH07XG4gIHJldHVybiB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICBoaWdoU2NvcmU6IE51bWJlci5pc0Zpbml0ZShyYXcuaGlnaFNjb3JlKSA/IE51bWJlcihyYXcuaGlnaFNjb3JlKSA6IDAsXG4gICAgYmVzdFdhdmU6IE51bWJlci5pc0Zpbml0ZShyYXcuYmVzdFdhdmUpID8gTnVtYmVyKHJhdy5iZXN0V2F2ZSkgOiAxLFxuICAgIHZpY3RvcmllczogTnVtYmVyLmlzRmluaXRlKHJhdy52aWN0b3JpZXMpID8gTnVtYmVyKHJhdy52aWN0b3JpZXMpIDogMCxcbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgdHJ5IHtcbiAgICBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gd2luZG93LnNldFRpbWVvdXQocmVzb2x2ZSwgNDAwKSksXG4gICAgXSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBmb250LXJlYWR5IGZhbGxiYWNrIGVycm9yc1xuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IEhha2F0YVNpbXVsYXRpb24oKTtcbiAgY29uc3Qgc291bmRNZ3IgPSBuZXcgU291bmRNYW5hZ2VyKCk7XG4gIHZvaWQgc291bmRNZ3IucHJlbG9hZCgpO1xuXG4gIGNvbnN0IHNhdmVEYXRhID0gYXdhaXQgaHlkcmF0ZVNhdmUoKTtcbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBzb3VuZE1nciwgc2F2ZURhdGEpO1xuXG4gIC8vIFBlcnNpc3QgbGlmZXRpbWUgcmVjb3JkcyBvbiB3YXZlIGNsZWFyIGFuZCBjYW1wYWlnbiBjb21wbGV0aW9uXG4gIGNvbnN0IHBlcnNpc3RSZWNvcmRzID0gKHZpY3RvcnkgPSBmYWxzZSkgPT4ge1xuICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBuZXh0OiBTYXZlRGF0YSA9IHtcbiAgICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgICBoaWdoU2NvcmU6IE1hdGgubWF4KHNhdmVEYXRhLmhpZ2hTY29yZSwgc25hcC5zY29yZSksXG4gICAgICBiZXN0V2F2ZTogTWF0aC5tYXgoc2F2ZURhdGEuYmVzdFdhdmUsIHNuYXAud2F2ZSksXG4gICAgICB2aWN0b3JpZXM6IHNhdmVEYXRhLnZpY3RvcmllcyArICh2aWN0b3J5ID8gMSA6IDApLFxuICAgIH07XG4gICAgT2JqZWN0LmFzc2lnbihzYXZlRGF0YSwgbmV4dCk7XG4gICAgaHVkLnNldFNhdmVEYXRhKHNhdmVEYXRhKTtcbiAgICB2b2lkIHNhdmVTdGF0ZSgnaGFrYXRhX2xpZmV0aW1lX3YxJywgc2F2ZURhdGEpO1xuICB9O1xuXG4gIHNpbS5vbignd2F2ZUNsZWFyZWQnLCAoKSA9PiBwZXJzaXN0UmVjb3JkcyhmYWxzZSkpO1xuICBzaW0ub24oJ2dhbWVPdmVyJywgKHZpY3RvcnkpID0+IHBlcnNpc3RSZWNvcmRzKHZpY3RvcnkpKTtcblxuICByZWdpc3RlckF1dG9TYXZlKFxuICAgICgpID0+ICh7XG4gICAgICBoYWthdGFfbGlmZXRpbWVfdjE6IHtcbiAgICAgICAgLi4uc2F2ZURhdGEsXG4gICAgICAgIGhpZ2hTY29yZTogTWF0aC5tYXgoc2F2ZURhdGEuaGlnaFNjb3JlLCBzaW0uc2NvcmUpLFxuICAgICAgICBiZXN0V2F2ZTogTWF0aC5tYXgoc2F2ZURhdGEuYmVzdFdhdmUsIHNpbS53YXZlSW5kZXggKyAxKSxcbiAgICAgIH0sXG4gICAgfSksXG4gICAgeyBpbnRlcnZhbE1zOiAxNTAwMCB9XG4gICk7XG5cbiAgLy8gQ3JlYXRlIFBoYXNlciA0IHNjZW5lIGFuZCBnYW1lXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IEhha2F0YU1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLmJpbmRDb250ZXh0KHNpbSwgc291bmRNZ3IpO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2VmZTVjYycsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW21hcFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBzYWZlbHlcbiAgZ2FtZS5ldmVudHMub25jZShQaGFzZXIuQ29yZS5FdmVudHMuUkVBRFksICgpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICBjYW52YXMuc3R5bGUudG91Y2hBY3Rpb24gPSAnbm9uZSc7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChldikgPT4ge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICAgIH0pO1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dHJlc3RvcmVkJywgKCkgPT4ge1xuICAgICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIGNvbnN0IGhhbmRsZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIHNpbS5lbWl0U3RhdGUoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICBzaW0uZW1pdFN0YXRlKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICBzaW0uZW1pdFN0YXRlKCk7XG4gICAgfSxcbiAgICBzdGFydENhbXBhaWduKCkge1xuICAgICAgc2ltLnN0YXJ0TmV3Q2FtcGFpZ24oZmFsc2UpO1xuICAgIH0sXG4gICAgc2tpcFR1dG9yaWFsKCkge1xuICAgICAgc2ltLnNraXBUdXRvcmlhbCgpO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kTWFuYWdlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnaGFrYXRhX2JheV9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21faGFrYXRhLm1wMycsXG4gICAgICBzdG9uZV9wbGFjZTogJ2Fzc2V0cy9hdWRpby9zZnhfc3RvbmVfcGxhY2Uud2F2JyxcbiAgICAgIGNsYW5fYXNzaWduOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGFuX2Fzc2lnbi53YXYnLFxuICAgICAgd2F2ZV9hbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfd2F2ZV9hbGVydC53YXYnLFxuICAgICAgcm91Z2hfdGlkZTogJ2Fzc2V0cy9hdWRpby9zZnhfcm91Z2hfdGlkZS53YXYnLFxuICAgICAgYXJyb3c6ICdhc3NldHMvYXVkaW8vc2Z4X2Fycm93LndhdicsXG4gICAgICBtZWRhbDogJ2Fzc2V0cy9hdWRpby9zZnhfbWVkYWwud2F2JyxcbiAgICAgIHVpX2NsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF91aV9jbGljay53YXYnLFxuICAgICAgaW1wYWN0OiAnYXNzZXRzL2F1ZGlvL3NmeF9pbXBhY3Qud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBjb25zdCBuZXh0ID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgaWYgKCFuZXh0ICYmICF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDQwMCB9KTtcbiAgICB9XG4gICAgcmV0dXJuIG5leHQ7XG4gIH1cblxuICBwbGF5U3RvbmVQbGFjZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N0b25lX3BsYWNlJywgeyB2b2x1bWU6IDAuODUsIGppdHRlcjogMC4wOCB9KTtcbiAgfVxuXG4gIHBsYXlDbGFuQXNzaWduKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xhbl9hc3NpZ24nLCB7IHZvbHVtZTogMC44LCBqaXR0ZXI6IDAuMDUgfSk7XG4gIH1cblxuICBwbGF5V2F2ZUFsZXJ0KCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnd2F2ZV9hbGVydCcsIHsgdm9sdW1lOiAwLjksIG1pbkdhcE1zOiAzMDAgfSk7XG4gIH1cblxuICBwbGF5Um91Z2hUaWRlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncm91Z2hfdGlkZScsIHsgdm9sdW1lOiAwLjc1LCBtaW5HYXBNczogNDAwIH0pO1xuICB9XG5cbiAgcGxheUFycm93KCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnYXJyb3cnLCB7IHZvbHVtZTogMC40Miwgaml0dGVyOiAwLjE0LCBtaW5HYXBNczogOTAgfSk7XG4gIH1cblxuICBwbGF5TWVkYWwoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdtZWRhbCcsIHsgdm9sdW1lOiAwLjg1LCBtaW5HYXBNczogMjUwIH0pO1xuICB9XG5cbiAgcGxheUNsaWNrKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCB7IHZvbHVtZTogMC41NSwgaml0dGVyOiAwLjA2LCBtaW5HYXBNczogNDAgfSk7XG4gIH1cblxuICBwbGF5SW1wYWN0KCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnaW1wYWN0JywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4xLCBtaW5HYXBNczogMTIwIH0pO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB0eXBlIHtcbiAgQ2xhbkRlZixcbiAgRWR1UG9wdXAsXG4gIEdsb3NzYXJ5RW50cnksXG4gIFNlY3RvckRlZixcbiAgVHV0b3JpYWxTdGVwLFxuICBVcGdyYWRlRGVmLFxuICBXYXZlRGVmLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHUklEX0NPTFMgPSAxNDtcbmV4cG9ydCBjb25zdCBHUklEX1JPV1MgPSA5O1xuXG5leHBvcnQgY29uc3QgQkFTRV9XQUxMX0NPU1QgPSAyNTtcbmV4cG9ydCBjb25zdCBCQVNFX1JFUEFJUl9DT1NUID0gMTA7XG5leHBvcnQgY29uc3QgQkFTRV9XQUxMX0hQID0gMTAwO1xuZXhwb3J0IGNvbnN0IEJBU0VfUVVBUlJZX0lOQ09NRSA9IDQuNTsgLy8gc3RvbmUgcGVyIHNlYyBwZXIgcXVhcnJ5XG5leHBvcnQgY29uc3QgV0FMTF9VUEtFRVBfUEVSX1RJTEUgPSAwLjI1OyAvLyBzdG9uZSBwZXIgc2VjIHBlciBidWlsdCB3YWxsIChzdXBwbHkgdXBrZWVwKVxuZXhwb3J0IGNvbnN0IEJVSUxEX1BIQVNFX0RVUkFUSU9OID0gMjY7IC8vIHNlY29uZHMgYmV0d2VlbiB3YXZlc1xuXG4vKipcbiAqIEZvdXIgaGlzdG9yaWNhbCBjb2FzdGFsIHNlY3RvcnMgYWxvbmcgSGFrYXRhIEJheSAod2VzdCB0byBlYXN0KS5cbiAqIEJlYWNoIHJvd3MgY3VydmUgb3JnYW5pY2FsbHkgdG8gbWlycm9yIHRoZSBiYXkncyBjcmVzY2VudCBzaG9yZWxpbmUuXG4gKi9cbmV4cG9ydCBjb25zdCBTRUNUT1JTOiBTZWN0b3JEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnaW1henUnLFxuICAgIG5hbWU6ICdJbWF6dScsXG4gICAgc3VidGl0bGU6ICdXZXN0ZXJuIENvdmUnLFxuICAgIHN0YXJ0Q29sOiAwLFxuICAgIGVuZENvbDogMyxcbiAgICBiZWFjaFJvd3M6IHsgMDogNCwgMTogNCwgMjogNSwgMzogNSB9LFxuICAgIHF1YXJyeUNvbDogMSxcbiAgICBxdWFycnlSb3c6IDcsXG4gICAgYmFubmVyQ29sOiAxLjUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21laW5vaGFtYScsXG4gICAgbmFtZTogJ01laW5vaGFtYScsXG4gICAgc3VidGl0bGU6ICdXZXN0LUNlbnRyYWwgQmVhY2gnLFxuICAgIHN0YXJ0Q29sOiA0LFxuICAgIGVuZENvbDogNixcbiAgICBiZWFjaFJvd3M6IHsgNDogNSwgNTogNSwgNjogNSB9LFxuICAgIHF1YXJyeUNvbDogNSxcbiAgICBxdWFycnlSb3c6IDcsXG4gICAgYmFubmVyQ29sOiA1LFxuICB9LFxuICB7XG4gICAgaWQ6ICdoYWtvemFraScsXG4gICAgbmFtZTogJ0hha296YWtpJyxcbiAgICBzdWJ0aXRsZTogJ1NocmluZSBDb2FzdCcsXG4gICAgc3RhcnRDb2w6IDcsXG4gICAgZW5kQ29sOiAxMCxcbiAgICBiZWFjaFJvd3M6IHsgNzogNSwgODogNCwgOTogNCwgMTA6IDQgfSxcbiAgICBxdWFycnlDb2w6IDgsXG4gICAgcXVhcnJ5Um93OiA3LFxuICAgIGJhbm5lckNvbDogOC41LFxuICB9LFxuICB7XG4gICAgaWQ6ICdrYXNoaWknLFxuICAgIG5hbWU6ICdLYXNoaWknLFxuICAgIHN1YnRpdGxlOiAnRWFzdGVybiBIZWFkbGFuZCcsXG4gICAgc3RhcnRDb2w6IDExLFxuICAgIGVuZENvbDogMTMsXG4gICAgYmVhY2hSb3dzOiB7IDExOiA0LCAxMjogNCwgMTM6IDMgfSxcbiAgICBxdWFycnlDb2w6IDEyLFxuICAgIHF1YXJyeVJvdzogNixcbiAgICBiYW5uZXJDb2w6IDEyLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENMQU5TOiBDbGFuRGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ3Nob25pJyxcbiAgICBuYW1lOiAnU2hvbmkgQ2xhbicsXG4gICAgdGl0bGU6ICdNYXN0ZXIgTWFzb25zJyxcbiAgICBtb25GcmFtZTogMCxcbiAgICBtb25JY29uUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL21vbl9zaG9uaS5wbmcnLFxuICAgIGFjY2VudENvbG9yOiAnI2I5M2IyYScsXG4gICAgYWNjZW50SGV4OiAweGI5M2IyYSxcbiAgICB0cmFpdE5hbWU6ICdTdG9uZWNyYWZ0JyxcbiAgICB0cmFpdFN1bW1hcnk6ICdXYWxscyBpbiB0aGVpciBzZWN0b3IgY29zdCAyMCUgbGVzcyBzdG9uZSBhbmQgcmVwYWlyIDUwJSBmYXN0ZXIuJyxcbiAgICBjb3N0TXVsdGlwbGllcjogMC44LFxuICAgIHJlcGFpck11bHRpcGxpZXI6IDEuNSxcbiAgICBhcnJvd0RhbWFnZTogMTQsXG4gICAgYXJyb3dDb29sZG93bjogMS4zNSxcbiAgICBkYW1hZ2VSZWR1Y3Rpb246IDAuMTUsXG4gICAgcGF0cm9sQm9udXM6IDEuMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnb3RvbW8nLFxuICAgIG5hbWU6ICdPdG9tbyBDbGFuJyxcbiAgICB0aXRsZTogJ1N3aWZ0IEFyY2hlcnMnLFxuICAgIG1vbkZyYW1lOiAxLFxuICAgIG1vbkljb25QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbW9uX290b21vLnBuZycsXG4gICAgYWNjZW50Q29sb3I6ICcjMjk0YzdhJyxcbiAgICBhY2NlbnRIZXg6IDB4Mjk0YzdhLFxuICAgIHRyYWl0TmFtZTogJ1ZvbGxleSBGaXJlJyxcbiAgICB0cmFpdFN1bW1hcnk6ICdGaXJlcyByYXBpZCBhcnJvdyB2b2xsZXlzIHRoYXQgc2luayBhcHByb2FjaGluZyBzaGlwcyBvZmZzaG9yZS4nLFxuICAgIGNvc3RNdWx0aXBsaWVyOiAxLjAsXG4gICAgcmVwYWlyTXVsdGlwbGllcjogMS4wLFxuICAgIGFycm93RGFtYWdlOiAyMixcbiAgICBhcnJvd0Nvb2xkb3duOiAwLjg1LFxuICAgIGRhbWFnZVJlZHVjdGlvbjogMC4xLFxuICAgIHBhdHJvbEJvbnVzOiAxLjAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NoaW1henUnLFxuICAgIG5hbWU6ICdTaGltYXp1IENsYW4nLFxuICAgIHRpdGxlOiAnSXJvbiBQYXRyb2wnLFxuICAgIG1vbkZyYW1lOiAyLFxuICAgIG1vbkljb25QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbW9uX3NoaW1henUucG5nJyxcbiAgICBhY2NlbnRDb2xvcjogJyMyZjZhNDcnLFxuICAgIGFjY2VudEhleDogMHgyZjZhNDcsXG4gICAgdHJhaXROYW1lOiAnU2hpZWxkIExpbmUnLFxuICAgIHRyYWl0U3VtbWFyeTogJ1JlZHVjZXMgd2FsbCBkYW1hZ2UgYnkgMzUlIGFuZCBib29zdHMgc2VjdG9yIHBhdHJvbCBjb3ZlcmFnZS4nLFxuICAgIGNvc3RNdWx0aXBsaWVyOiAxLjAsXG4gICAgcmVwYWlyTXVsdGlwbGllcjogMS4xNSxcbiAgICBhcnJvd0RhbWFnZTogMTYsXG4gICAgYXJyb3dDb29sZG93bjogMS4yLFxuICAgIGRhbWFnZVJlZHVjdGlvbjogMC4zNSxcbiAgICBwYXRyb2xCb251czogMS40LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFVQR1JBREVTOiBVcGdyYWRlRGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ21hc29ucnknLFxuICAgIG5hbWU6ICdSZWluZm9yY2VkIE1hc29ucnknLFxuICAgIG1heExldmVsOiAzLFxuICAgIGJhc2VNZWRhbENvc3Q6IDEsXG4gICAgZGVzY3JpcHRpb246ICdBZGRzIHRpbWJlciB3YXRjaHRvd2VycyBhbmQgZGVlcGVyIGdyYW5pdGUgZm91bmRhdGlvbnMgKCszNSUgV2FsbCBIUCBwZXIgbGV2ZWwpLicsXG4gICAgcmVhbFdvcmxkTm90ZTogJ1JlYWwgY29hc3RhbCB3YWxscyB1c2VkIHNsb3BlZCBzdG9uZSBhcHJvbnMgc28gd2F2ZXMgYW5kIHJhbXMgY291bGQgbm90IHVuZGVyY3V0IHRoZW0uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYmVhY29ucycsXG4gICAgbmFtZTogJ1NpZ25hbCBCZWFjb25zJyxcbiAgICBtYXhMZXZlbDogMyxcbiAgICBiYXNlTWVkYWxDb3N0OiAxLFxuICAgIGRlc2NyaXB0aW9uOiAnSW1wcm92ZXMgY2xhbiBjb29yZGluYXRpb24gKCsyNSUgQXJyb3cgRGFtYWdlICYgKzIwJSBQYXRyb2wgQ292ZXJhZ2UgcGVyIGxldmVsKS4nLFxuICAgIHJlYWxXb3JsZE5vdGU6ICdTaWduYWwgZmlyZXMgYW5kIGRydW1zIGxldCBkZWZlbmRlcnMgc2hpZnQgdHJvb3BzIHF1aWNrbHkgdG8gd2hpY2hldmVyIGJlYWNoIHdhcyB0aHJlYXRlbmVkLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JvYWRzJyxcbiAgICBuYW1lOiAnUXVhcnJ5IENhcnQgUm9hZHMnLFxuICAgIG1heExldmVsOiAzLFxuICAgIGJhc2VNZWRhbENvc3Q6IDEsXG4gICAgZGVzY3JpcHRpb246ICdQYXZlcyBpbmxhbmQgc3VwcGx5IHJvYWRzICgrMzAlIFF1YXJyeSBTdG9uZSBpbmNvbWUgJiBmYXN0ZXIgY2xhbiBtYXJjaGluZyBwZXIgbGV2ZWwpLicsXG4gICAgcmVhbFdvcmxkTm90ZTogJ0dvb2QgbG9naXN0aWNzXHUyMDE0bW92aW5nIGhlYXZ5IHN0b25lIHNtb290aGx5IGZyb20gcXVhcnJ5IHRvIGNvYXN0XHUyMDE0a2VwdCB0aGUgMjAga20gd2FsbCBvbiBzY2hlZHVsZS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFdBVkVTOiBXYXZlRGVmW10gPSBbXG4gIHtcbiAgICB3YXZlTnVtYmVyOiAxLFxuICAgIHllYXI6IDEyNzQsXG4gICAgdGl0bGU6ICdCdW5cdTIwMTllaSBTY291dCBGbGVldCcsXG4gICAgZGVzY3JpcHRpb246ICdGaXJzdCByZWNvbm5haXNzYW5jZSBzaGlwcyB0ZXN0IHRoZSB3ZXN0ZXJuIGJlYWNoZXMgb2YgSW1henUuJyxcbiAgICB0YXJnZXRTZWN0b3JzOiBbJ2ltYXp1J10sXG4gICAgc2hpcENvdW50OiAzLFxuICAgIHNoaXBIcDogNTgsXG4gICAgc2hpcFNwZWVkOiAwLjU4LFxuICAgIHNoaXBEYW1hZ2U6IDEyLFxuICAgIHNwYXduSW50ZXJ2YWw6IDIuOCxcbiAgICBoYXNSb3VnaFRpZGU6IGZhbHNlLFxuICAgIHJvdWdoVGlkZURlbGF5OiAwLFxuICB9LFxuICB7XG4gICAgd2F2ZU51bWJlcjogMixcbiAgICB5ZWFyOiAxMjc1LFxuICAgIHRpdGxlOiAnQ29hc3RhbCBQcm9iZScsXG4gICAgZGVzY3JpcHRpb246ICdSYWlkZXJzIHByb2JlIE1laW5vaGFtYSBhbmQgSW1henUgd2hpbGUgc3RvbmUgY3Jld3MgcmFjZSB0byBleHRlbmQgdGhlIHdhbGwuJyxcbiAgICB0YXJnZXRTZWN0b3JzOiBbJ2ltYXp1JywgJ21laW5vaGFtYSddLFxuICAgIHNoaXBDb3VudDogNSxcbiAgICBzaGlwSHA6IDcyLFxuICAgIHNoaXBTcGVlZDogMC42MixcbiAgICBzaGlwRGFtYWdlOiAxNCxcbiAgICBzcGF3bkludGVydmFsOiAyLjMsXG4gICAgaGFzUm91Z2hUaWRlOiBmYWxzZSxcbiAgICByb3VnaFRpZGVEZWxheTogMCxcbiAgfSxcbiAge1xuICAgIHdhdmVOdW1iZXI6IDMsXG4gICAgeWVhcjogMTI3NyxcbiAgICB0aXRsZTogJ0hha296YWtpIFB1c2ggJiBSaXNpbmcgU3F1YWxsJyxcbiAgICBkZXNjcmlwdGlvbjogJ0EgbGFyZ2VyIGZsZWV0IGhlYWRzIGZvciBIYWtvemFraSwgYnV0IHJvdWdoIGNvYXN0YWwgdGlkZXMgc2xvdyB0aGVpciBvYXJzIScsXG4gICAgdGFyZ2V0U2VjdG9yczogWydtZWlub2hhbWEnLCAnaGFrb3pha2knXSxcbiAgICBzaGlwQ291bnQ6IDYsXG4gICAgc2hpcEhwOiA4OCxcbiAgICBzaGlwU3BlZWQ6IDAuNjUsXG4gICAgc2hpcERhbWFnZTogMTYsXG4gICAgc3Bhd25JbnRlcnZhbDogMi4xLFxuICAgIGhhc1JvdWdoVGlkZTogdHJ1ZSxcbiAgICByb3VnaFRpZGVEZWxheTogMy41LFxuICB9LFxuICB7XG4gICAgd2F2ZU51bWJlcjogNCxcbiAgICB5ZWFyOiAxMjc5LFxuICAgIHRpdGxlOiAnRWFzdGVybiBIZWFkbGFuZCBSYWlkJyxcbiAgICBkZXNjcmlwdGlvbjogJ1NoaXBzIHNwbGl0IGFjcm9zcyBIYWtvemFraSBhbmQgS2FzaGlpLiBSZWRlcGxveSBjbGFucyB0byBjb3ZlciB0aHJlYXRlbmVkIHNob3JlcyEnLFxuICAgIHRhcmdldFNlY3RvcnM6IFsnaGFrb3pha2knLCAna2FzaGlpJ10sXG4gICAgc2hpcENvdW50OiA4LFxuICAgIHNoaXBIcDogMTAyLFxuICAgIHNoaXBTcGVlZDogMC42OCxcbiAgICBzaGlwRGFtYWdlOiAxOCxcbiAgICBzcGF3bkludGVydmFsOiAxLjksXG4gICAgaGFzUm91Z2hUaWRlOiBmYWxzZSxcbiAgICByb3VnaFRpZGVEZWxheTogMCxcbiAgfSxcbiAge1xuICAgIHdhdmVOdW1iZXI6IDUsXG4gICAgeWVhcjogMTI4MCxcbiAgICB0aXRsZTogJ1R3aW4tRmxhbmsgQXJtYWRhJyxcbiAgICBkZXNjcmlwdGlvbjogJ0hlYXZ5IHRyYW5zcG9ydHMgc3RyaWtlIGJvdGggd2VzdCBhbmQgZWFzdC4gU3Ryb25nIHBhdHJvbHMgYW5kIHVwZ3JhZGVkIG1hc29ucnkgYXJlIHZpdGFsLicsXG4gICAgdGFyZ2V0U2VjdG9yczogWydpbWF6dScsICdoYWtvemFraScsICdrYXNoaWknXSxcbiAgICBzaGlwQ291bnQ6IDEwLFxuICAgIHNoaXBIcDogMTE4LFxuICAgIHNoaXBTcGVlZDogMC43LFxuICAgIHNoaXBEYW1hZ2U6IDIwLFxuICAgIHNwYXduSW50ZXJ2YWw6IDEuNzUsXG4gICAgaGFzUm91Z2hUaWRlOiB0cnVlLFxuICAgIHJvdWdoVGlkZURlbGF5OiA0LjAsXG4gIH0sXG4gIHtcbiAgICB3YXZlTnVtYmVyOiA2LFxuICAgIHllYXI6IDEyODEsXG4gICAgdGl0bGU6ICdLb2FuIEdyZWF0IEZsZWV0JyxcbiAgICBkZXNjcmlwdGlvbjogJ1RoZSBkZWNpc2l2ZSAxMjgxIGFzc2F1bHQgYWNyb3NzIGFsbCBvZiBIYWthdGEgQmF5XHUyMDE0aG9sZCB0aGUgR2Vua28gQm9ydWkgdW50aWwgdGhlIHN0b3JtIHR1cm5zIHRoZSB0aWRlIScsXG4gICAgdGFyZ2V0U2VjdG9yczogWydpbWF6dScsICdtZWlub2hhbWEnLCAnaGFrb3pha2knLCAna2FzaGlpJ10sXG4gICAgc2hpcENvdW50OiAxMyxcbiAgICBzaGlwSHA6IDEzMixcbiAgICBzaGlwU3BlZWQ6IDAuNzIsXG4gICAgc2hpcERhbWFnZTogMjIsXG4gICAgc3Bhd25JbnRlcnZhbDogMS41NSxcbiAgICBoYXNSb3VnaFRpZGU6IHRydWUsXG4gICAgcm91Z2hUaWRlRGVsYXk6IDMuMCxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TVEVQUzogVHV0b3JpYWxTdGVwW10gPSBbXG4gIHtcbiAgICBpZDogJ2J1aWxkX3dhbGwnLFxuICAgIHN0ZXBOdW1iZXI6IDEsXG4gICAgdGl0bGU6ICdTdGVwIDE6IEJ1aWxkIHRoZSBHZW5rbyBCb3J1aScsXG4gICAgYm9keTogJ1dlbGNvbWUsIENvYXN0YWwgQ29tbWlzc2lvbmVyISBUaGUgS2FtYWt1cmEgU2hvZ3VuYXRlIG5lZWRzIHlvdSB0byBidWlsZCBhIDIwIGttIHN0b25lIHdhbGwgYWxvbmcgSGFrYXRhIEJheS4gVGFwIGFueSBnbG93aW5nIHNhbmR5IGJlYWNoIHRpbGUgaW4gSW1henUgKGxlZnQpIHRvIGxheSB5b3VyIGZpcnN0IHN0b25lIHdhbGwgc2VnbWVudC4nLFxuICAgIHZvY2FiVGVybTogJ0dlbmtvIEJvcnVpJyxcbiAgICB2b2NhYkRlZjogJ0EgcmVhbCAxM3RoLWNlbnR1cnkgc3RvbmUgZGVmZW5zaXZlIHdhbGwgYnVpbHQgYWxvbmcgSGFrYXRhIEJheSB0byBzdG9wIGVuZW15IGxhbmRpbmcgY3JhZnQuJyxcbiAgICBhY3Rpb25IaW50OiAnVGFwIGEgZ2xvd2luZyBiZWFjaCB0aWxlIGluIEltYXp1IHRvIGJ1aWxkIGEgc3RvbmUgd2FsbC4nLFxuICAgIGhpZ2hsaWdodFR5cGU6ICdiZWFjaCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Fzc2lnbl9jbGFuJyxcbiAgICBzdGVwTnVtYmVyOiAyLFxuICAgIHRpdGxlOiAnU3RlcCAyOiBHYXJyaXNvbiBhIEt5dXNodSBDbGFuJyxcbiAgICBib2R5OiAnQSBzdG9uZSB3YWxsIG5lZWRzIGRlZmVuZGVycyEgU2VsZWN0IGEgS3l1c2h1IENsYW4gYmFkZ2UgYmVsb3cgKHRyeSBTaG9uaSBvciBPdG9tbyksIHRoZW4gdGFwIHRoZSBJbWF6dSBzZWN0b3IgdG8gc3RhdGlvbiB0aGVpciBnYXJyaXNvbiB0aGVyZS4nLFxuICAgIHZvY2FiVGVybTogJ0dhcnJpc29uJyxcbiAgICB2b2NhYkRlZjogJ1Ryb29wcyBzdGF0aW9uZWQgYXQgYSBmb3J0IG9yIHdhbGwgdG8gcGF0cm9sLCBzcG90IHNoaXBzLCBhbmQgcmVwZWwgYXR0YWNrcy4nLFxuICAgIGFjdGlvbkhpbnQ6ICdUYXAgYSBDbGFuIGJ1dHRvbiBiZWxvdywgdGhlbiB0YXAgSW1henUgb24gdGhlIG1hcC4nLFxuICAgIGhpZ2hsaWdodFR5cGU6ICdjbGFuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncXVhcnJ5X2xvZ2lzdGljcycsXG4gICAgc3RlcE51bWJlcjogMyxcbiAgICB0aXRsZTogJ1N0ZXAgMzogU3VwcGx5IExpbmVzICYgUXVhcnJpZXMnLFxuICAgIGJvZHk6ICdJbmxhbmQgc3RvbmUgcXVhcnJpZXMgYXV0b21hdGljYWxseSBtaW5lIFF1YXJyeSBTdG9uZSBhbmQgc2VuZCBjYXJ0cyB0byB0aGUgY29hc3QuIFRhcCBhbnkgUXVhcnJ5IGljb24gb24gdGhlIG1hcCBmb3IgYW4gZXhwcmVzcyBzdG9uZSBkZWxpdmVyeVx1MjAxNGFuZCB3YXRjaCB5b3VyIE5ldCBTdG9uZSByYXRlIGluIHRoZSB0b3AgYmFyIScsXG4gICAgdm9jYWJUZXJtOiAnTG9naXN0aWNzJyxcbiAgICB2b2NhYkRlZjogJ1BsYW5uaW5nIGhvdyBtYXRlcmlhbHMgKHN0b25lKSBhbmQgcGVvcGxlIChwYXRyb2xzKSBtb3ZlIGZyb20gd2hlcmUgdGhleSBhcmUgbWFkZSB0byB3aGVyZSB0aGV5IGFyZSBuZWVkZWQuJyxcbiAgICBhY3Rpb25IaW50OiAnVGFwIGEgUXVhcnJ5IG9uIHRoZSBtYXAgdG8gcnVzaCBhIHN0b25lIGNhcnQhJyxcbiAgICBoaWdobGlnaHRUeXBlOiAncXVhcnJ5JyxcbiAgfSxcbiAge1xuICAgIGlkOiAncmVhZHlfd2F2ZScsXG4gICAgc3RlcE51bWJlcjogNCxcbiAgICB0aXRsZTogJ1N0ZXAgNDogUHJlcGFyZSBmb3IgdGhlIDEyNzQgRmxlZXQnLFxuICAgIGJvZHk6ICdTZWFsIGFsbCA0IGJlYWNoZXMgaW4gSW1henUgaWYgeW91IGNhblx1MjAxNHNlYWxpbmcgYW4gZW50aXJlIHNlY3RvciBlYXJucyBhIFNlY3RvciBEZWZlbnNlIE1lZGFsIGZvciB1cGdyYWRlcyEgV2hlbiByZWFkeSwgdGFwIFwiU291bmQgRHJ1bVwiIHRvIGZhY2UgV2F2ZSAxIChvciB3YWl0IGZvciB0aGUgdGltZXIpLicsXG4gICAgdm9jYWJUZXJtOiAnU2hvZ3VuYXRlJyxcbiAgICB2b2NhYkRlZjogJ0phcGFuXHUyMDE5cyBtaWxpdGFyeSBnb3Zlcm5tZW50IGluIEthbWFrdXJhIHRoYXQgY29vcmRpbmF0ZWQgcHJvdmluY2lhbCBjbGFucyB0byBkZWZlbmQgdGhlIGNvYXN0LicsXG4gICAgYWN0aW9uSGludDogJ0J1aWxkIG1vcmUgd2FsbHMgb3IgdGFwIFwiU291bmQgRHJ1bVwiIHRvIHN0YXJ0IFdhdmUgMS4nLFxuICAgIGhpZ2hsaWdodFR5cGU6ICd3YXZlJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBFRFVfUE9QVVBTOiBSZWNvcmQ8c3RyaW5nLCBFZHVQb3B1cD4gPSB7XG4gIHNlY3Rvcl9mb3J0aWZpZWQ6IHtcbiAgICBpZDogJ3NlY3Rvcl9mb3J0aWZpZWQnLFxuICAgIHRpdGxlOiAnU2VjdG9yIEZvcnRpZmllZCEgTWVkYWwgQXdhcmRlZCcsXG4gICAgc3VidGl0bGU6ICdDb250aW51b3VzIENvYXN0YWwgV2FsbCBDb21wbGV0ZScsXG4gICAgYm9keTogJ1lvdSBzZWFsZWQgZXZlcnkgbGFuZGluZyBiZWFjaCBpbiB0aGlzIHNlY3RvciEgQ29ubmVjdGluZyBzdG9uZSB3YWxsIHRpbGVzIGludG8gb25lIGNvbnRpbnVvdXMgbGluZSBwcmV2ZW50cyBzaGlwcyBmcm9tIHNsaXBwaW5nIGFyb3VuZCB0aGUgZmxhbmtzLCBlYXJuaW5nIHlvdSBhIFNlY3RvciBEZWZlbnNlIE1lZGFsLicsXG4gICAgdm9jYWJUZXJtOiAnU2VjdG9yIERlZmVuc2UgTWVkYWwnLFxuICAgIHZvY2FiRGVmOiAnQSBjb21tZW5kYXRpb24gZnJvbSB0aGUgQ29hc3RhbCBDb21taXNzaW9uZXIgdGhhdCB1bmxvY2tzIGJldHRlciBtYXNvbnJ5LCBzaWduYWwgYmVhY29ucywgb3IgcXVhcnJ5IHJvYWRzLicsXG4gICAgcmVhbFdvcmxkTGluazogJ0hpc3RvcmljYWxseSwgZWFjaCBLeXVzaHUgcHJvdmluY2Ugd2FzIGFzc2lnbmVkIGEgc3BlY2lmaWMgc3RyZXRjaCBvZiBIYWthdGEgQmF5IHRvIGJ1aWxkIGFuZCBndWFyZC4nLFxuICB9LFxuICByb3VnaF90aWRlOiB7XG4gICAgaWQ6ICdyb3VnaF90aWRlJyxcbiAgICB0aXRsZTogJ1JvdWdoIFRpZGVzIFJvbGxpbmcgSW4hJyxcbiAgICBzdWJ0aXRsZTogJ0NvYXN0YWwgV2VhdGhlciBBZHZhbnRhZ2UnLFxuICAgIGJvZHk6ICdTdHJvbmcgYmF5IHdpbmRzIGFuZCBjaG9wcHkgc3dlbGxzIGhhdmUgYXJyaXZlZCEgRW5lbXkgd2Fyc2hpcHMgbW92ZSA0NSUgc2xvd2VyIHRocm91Z2ggcm91Z2ggd2F0ZXIsIGdpdmluZyB5b3VyIGNsYW4gYXJjaGVycyBleHRyYSB0aW1lIHRvIHJlcGVsIHRoZW0gYW5kIHlvdXIgbWFzb25zIHRpbWUgdG8gcmVwYWlyIHdhbGxzLicsXG4gICAgdm9jYWJUZXJtOiAnUm91Z2ggVGlkZScsXG4gICAgdm9jYWJEZWY6ICdIaWdoIHdhdmVzIGFuZCBzaGlmdGluZyBjb2FzdGFsIGN1cnJlbnRzIHRoYXQgbWFrZSB3b29kZW4gbGFuZGluZyBib2F0cyBzbG93IGFuZCBoYXJkIHRvIHN0ZWVyLicsXG4gICAgcmVhbFdvcmxkTGluazogJ1dlYXRoZXIgYW5kIGNvYXN0YWwgZ2VvZ3JhcGh5IHBsYXllZCBhIGh1Z2Ugcm9sZSBpbiAxMjc0IGFuZCAxMjgxLCBkaXNydXB0aW5nIGZsZWV0cyBhbmNob3JlZCBpbiBIYWthdGEgQmF5LicsXG4gIH0sXG4gIGFybW9yeV91bmxvY2s6IHtcbiAgICBpZDogJ2FybW9yeV91bmxvY2snLFxuICAgIHRpdGxlOiAnQ29tbWlzc2lvbmVyXHUyMDE5cyBBcm1vcnkgUmVhZHknLFxuICAgIHN1YnRpdGxlOiAnSW52ZXN0IFlvdXIgRGVmZW5zZSBNZWRhbHMnLFxuICAgIGJvZHk6ICdZb3UgZWFybmVkIGEgU2VjdG9yIERlZmVuc2UgTWVkYWwhIE9wZW4gdGhlIEFybW9yeSBidXR0b24gaW4gdGhlIGNvbW1hbmQgYmFyIHRvIHVwZ3JhZGUgUmVpbmZvcmNlZCBNYXNvbnJ5LCBTaWduYWwgQmVhY29ucywgb3IgUXVhcnJ5IENhcnQgUm9hZHMuJyxcbiAgICB2b2NhYlRlcm06ICdJbmZyYXN0cnVjdHVyZSBVcGdyYWRlJyxcbiAgICB2b2NhYkRlZjogJ0ltcHJvdmluZyB0b29scywgcm9hZHMsIG9yIHN0cnVjdHVyZXMgc28geW91ciB3aG9sZSB0ZWFtIHdvcmtzIG1vcmUgc2FmZWx5IGFuZCBlZmZpY2llbnRseS4nLFxuICAgIHJlYWxXb3JsZExpbms6ICdKdXN0IGxpa2UgcmVhbCBjaXZpYyBwcm9qZWN0cywgaW52ZXN0aW5nIGluIGJldHRlciByb2FkcyBhbmQgY29tbXVuaWNhdGlvbiBtdWx0aXBsaWVzIGV2ZXJ5IHdvcmtlclx1MjAxOXMgaW1wYWN0LicsXG4gIH0sXG4gIGxvZ2lzdGljc190aXA6IHtcbiAgICBpZDogJ2xvZ2lzdGljc190aXAnLFxuICAgIHRpdGxlOiAnV2F0Y2ggWW91ciBQYXRyb2wgQ292ZXJhZ2UhJyxcbiAgICBzdWJ0aXRsZTogJ0JhbGFuY2luZyBXYWxscyAmIEdhcnJpc29ucycsXG4gICAgYm9keTogJ1lvdSBoYXZlIGJ1aWx0IHdhbGxzIGluIGEgc2VjdG9yIHdpdGhvdXQgYSBzdGF0aW9uZWQgY2xhbiEgVW5wYXRyb2xsZWQgd2FsbHMgdGFrZSBmdWxsIGRhbWFnZSBhbmQgY2Fubm90IGZpcmUgYXJyb3dzLiBSZWFzc2lnbiBhIGNsYW4gYnkgdGFwcGluZyB0aGVpciBjcmVzdCBhbmQgdGFwcGluZyB0aGUgdGhyZWF0ZW5lZCBzZWN0b3IuJyxcbiAgICB2b2NhYlRlcm06ICdQYXRyb2wgQ292ZXJhZ2UnLFxuICAgIHZvY2FiRGVmOiAnSG93IG11Y2ggb2YgeW91ciBkZWZlbnNpdmUgd2FsbCBpcyBhY3RpdmVseSB3YXRjaGVkIGFuZCBwcm90ZWN0ZWQgYnkgc3RhdGlvbmVkIGNsYW4gZGVmZW5kZXJzLicsXG4gICAgcmVhbFdvcmxkTGluazogJ1JlYWwtd29ybGQgZGVmZW5zZSBhbmQgZW1lcmdlbmN5IHRlYW1zIG11c3QgYmFsYW5jZSBmaXhlZCBzdHJ1Y3R1cmVzIHdpdGggbW9iaWxlIHJlc3BvbmRlcnMuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9FTlRSSUVTOiBHbG9zc2FyeUVudHJ5W10gPSBbXG4gIHtcbiAgICB0ZXJtOiAnR2Vua28gQm9ydWknLFxuICAgIHByb251bmNpYXRpb246ICdnZW4ta29oIGJvaC1yb28tZWUnLFxuICAgIGRlZmluaXRpb246ICdBIDIwLWtpbG9tZXRlciBzdG9uZSBkZWZlbnNpdmUgd2FsbCBidWlsdCBhbG9uZyBIYWthdGEgQmF5IGJldHdlZW4gMTI3NCBhbmQgMTI4MS4nLFxuICAgIGluR2FtZVJvbGU6ICdQbGFjZSBjb25uZWN0ZWQgc3RvbmUgd2FsbCB0aWxlcyBvbiBzYW5keSBsYW5kaW5nIGJlYWNoZXMgdG8gYmxvY2sgZW5lbXkgc2hpcHMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdLYW1ha3VyYSBTaG9ndW5hdGUnLFxuICAgIHByb251bmNpYXRpb246ICdrYWgtbWFoLWtvby1yYWggc2hvaC1nb28tbmF5dCcsXG4gICAgZGVmaW5pdGlvbjogJ0phcGFuXHUyMDE5cyBzYW11cmFpIGdvdmVybm1lbnQgYmFzZWQgaW4gS2FtYWt1cmEgdGhhdCBvcmdhbml6ZWQgY29hc3RhbCBkZWZlbnNlIGFjcm9zcyBLeXVzaHUuJyxcbiAgICBpbkdhbWVSb2xlOiAnWW91IHNlcnZlIGFzIHRoZWlyIENvYXN0YWwgQ29tbWlzc2lvbmVyLCBkaXJlY3Rpbmcgc3RvbmUgYnVkZ2V0cyBhbmQgY2xhbiBhc3NpZ25tZW50cy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0dhcnJpc29uJyxcbiAgICBkZWZpbml0aW9uOiAnQSBncm91cCBvZiBkZWZlbmRlcnMgc3RhdGlvbmVkIGF0IGEgZm9ydGlmaWVkIGFyZWEgdG8ga2VlcCB3YXRjaCBhbmQgcmVwZWwgYXR0YWNrZXJzLicsXG4gICAgaW5HYW1lUm9sZTogJ0Fzc2lnbiBLeXVzaHUgY2xhbnMgdG8gc2VjdG9ycyBzbyB0aGVpciBhcmNoZXJzIGZpcmUgYXQgc2hpcHMgYW5kIHJlZHVjZSB3YWxsIGRhbWFnZS4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1F1YXJyeScsXG4gICAgZGVmaW5pdGlvbjogJ0FuIG9wZW4tYWlyIHN0b25lIHBpdCB3aGVyZSB3b3JrZXJzIGN1dCBncmFuaXRlIGJsb2NrcyBmb3IgY29uc3RydWN0aW9uLicsXG4gICAgaW5HYW1lUm9sZTogJ0VhY2ggc2VjdG9yIGhhcyBhbiBpbmxhbmQgcXVhcnJ5IHRoYXQgcHJvZHVjZXMgUXVhcnJ5IFN0b25lOyB0YXAgb25lIGZvciBhIHJ1c2ggY2FydCEnLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0xvZ2lzdGljcycsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSByZWFsLXdvcmxkIHN5c3RlbSBvZiBtYW5hZ2luZyBzdXBwbGllcywgdHJhbnNwb3J0IHJvYWRzLCBhbmQgdXBrZWVwIGJ1ZGdldHMuJyxcbiAgICBpbkdhbWVSb2xlOiAnQmFsYW5jZSBTdG9uZSBJbmNvbWUgZnJvbSBxdWFycmllcyBhZ2FpbnN0IHdhbGwgdXBrZWVwIGFuZCByZXBhaXIgY29zdHMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdDbGFuIE1vbicsXG4gICAgcHJvbnVuY2lhdGlvbjogJ21vaG4nLFxuICAgIGRlZmluaXRpb246ICdBIGNpcmN1bGFyIGZhbWlseSBlbWJsZW0gb3IgY3Jlc3QgdXNlZCBieSBKYXBhbmVzZSBjbGFucyBvbiBiYW5uZXJzIGFuZCBhcm1vci4nLFxuICAgIGluR2FtZVJvbGU6ICdJZGVudGlmaWVzIHRoZSBTaG9uaSwgT3RvbW8sIGFuZCBTaGltYXp1IGNsYW5zIGFuZCB0aGVpciBzcGVjaWFsIGRlZmVuc2l2ZSB0cmFpdHMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdSb3VnaCBUaWRlJyxcbiAgICBkZWZpbml0aW9uOiAnU3Rvcm15IGNvYXN0YWwgd2F2ZXMgYW5kIGN1cnJlbnRzIHRoYXQgc2xvdyBzaGlwcyBhcHByb2FjaGluZyBzaGFsbG93IGJlYWNoZXMuJyxcbiAgICBpbkdhbWVSb2xlOiAnUGVyaW9kaWNhbGx5IHNsb3dzIGVuZW15IGZsZWV0cyBieSA0NSUsIGdpdmluZyB5b3UgYnJlYXRoaW5nIHJvb20gdG8gcmVwYWlyIGFuZCBmaXJlLicsXG4gIH0sXG5dO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBCQVNFX1FVQVJSWV9JTkNPTUUsXG4gIEJBU0VfUkVQQUlSX0NPU1QsXG4gIEJBU0VfV0FMTF9DT1NULFxuICBCQVNFX1dBTExfSFAsXG4gIEJVSUxEX1BIQVNFX0RVUkFUSU9OLFxuICBDTEFOUyxcbiAgRURVX1BPUFVQUyxcbiAgR1JJRF9DT0xTLFxuICBHUklEX1JPV1MsXG4gIFNFQ1RPUlMsXG4gIFRVVE9SSUFMX1NURVBTLFxuICBVUEdSQURFUyxcbiAgV0FMTF9VUEtFRVBfUEVSX1RJTEUsXG4gIFdBVkVTLFxufSBmcm9tICcuLi9kYXRhL2NhbXBhaWduRGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIENsYW5EZWYsXG4gIENsYW5JZCxcbiAgQ2xhblJ1bnRpbWUsXG4gIEVkdVBvcHVwLFxuICBGbGVldFNoaXAsXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBHcmlkVGlsZSxcbiAgU2NyZWVuU3RhdGUsXG4gIFNlY3RvckRlZixcbiAgU2VjdG9ySWQsXG4gIFNlY3RvclJ1bnRpbWUsXG4gIFRpZGVTdGF0ZSxcbiAgVGlsZVRlcnJhaW4sXG4gIFRvb2xNb2RlLFxuICBVcGdyYWRlSWQsXG4gIFdhdmVEZWYsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICBzdGF0ZUNoYW5nZWQ6IChzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpID0+IHZvaWQ7XG4gIHRpbGVDaGFuZ2VkOiAodGlsZTogR3JpZFRpbGUsIHJlYXNvbjogJ2J1aWxkJyB8ICdyZXBhaXInIHwgJ2RhbWFnZScgfCAnZGVzdHJveScgfCAndXBncmFkZScpID0+IHZvaWQ7XG4gIGNsYW5Nb3ZlZDogKGNsYW5JZDogQ2xhbklkLCBzZWN0b3JJZDogU2VjdG9ySWQpID0+IHZvaWQ7XG4gIHdhdmVTdGFydGVkOiAod2F2ZTogV2F2ZURlZikgPT4gdm9pZDtcbiAgd2F2ZUNsZWFyZWQ6ICh3YXZlOiBXYXZlRGVmLCBib251c1N0b25lOiBudW1iZXIsIGVhcm5lZE1lZGFsOiBib29sZWFuKSA9PiB2b2lkO1xuICBzaGlwU3Bhd25lZDogKHNoaXA6IEZsZWV0U2hpcCkgPT4gdm9pZDtcbiAgc2hpcERlc3Ryb3llZDogKHNoaXA6IEZsZWV0U2hpcCkgPT4gdm9pZDtcbiAgc2hpcEltcGFjdDogKHNoaXA6IEZsZWV0U2hpcCwgaGl0V2FsbDogYm9vbGVhbiwgdGlsZTogR3JpZFRpbGUpID0+IHZvaWQ7XG4gIGFycm93RmlyZWQ6IChmcm9tQ29sOiBudW1iZXIsIGZyb21Sb3c6IG51bWJlciwgc2hpcDogRmxlZXRTaGlwLCBjbGFuSWQ6IENsYW5JZCkgPT4gdm9pZDtcbiAgY2FydERpc3BhdGNoZWQ6IChmcm9tQ29sOiBudW1iZXIsIGZyb21Sb3c6IG51bWJlciwgdG9Db2w6IG51bWJlciwgdG9Sb3c6IG51bWJlciwgYW1vdW50OiBudW1iZXIpID0+IHZvaWQ7XG4gIHRpZGVDaGFuZ2VkOiAodGlkZTogVGlkZVN0YXRlKSA9PiB2b2lkO1xuICBzZWN0b3JGb3J0aWZpZWQ6IChzZWN0b3I6IFNlY3RvckRlZikgPT4gdm9pZDtcbiAgZWR1UG9wdXA6IChwb3B1cDogRWR1UG9wdXApID0+IHZvaWQ7XG4gIHRvYXN0OiAobWVzc2FnZTogc3RyaW5nLCB0b25lPzogJ2luZm8nIHwgJ2dvb2QnIHwgJ3dhcm4nKSA9PiB2b2lkO1xuICBnYW1lT3ZlcjogKHZpY3Rvcnk6IGJvb2xlYW4sIHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIEhha2F0YVNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIHRpbGVzOiBHcmlkVGlsZVtdW10gPSBbXTtcbiAgcHVibGljIHNlY3RvcnM6IFJlY29yZDxTZWN0b3JJZCwgU2VjdG9yUnVudGltZT4gPSB7fSBhcyBSZWNvcmQ8U2VjdG9ySWQsIFNlY3RvclJ1bnRpbWU+O1xuICBwdWJsaWMgY2xhbnM6IFJlY29yZDxDbGFuSWQsIENsYW5SdW50aW1lPiA9IHt9IGFzIFJlY29yZDxDbGFuSWQsIENsYW5SdW50aW1lPjtcbiAgcHVibGljIHNoaXBzOiBGbGVldFNoaXBbXSA9IFtdO1xuICBwdWJsaWMgdXBncmFkZXM6IFJlY29yZDxVcGdyYWRlSWQsIG51bWJlcj4gPSB7IG1hc29ucnk6IDAsIGJlYWNvbnM6IDAsIHJvYWRzOiAwIH07XG5cbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIGxpdmVzID0gMTAwOyAvLyBDb2FzdGFsIEludGVncml0eSAlXG4gIHB1YmxpYyB5ZWFyID0gMTI3NDtcbiAgcHVibGljIHdhdmVJbmRleCA9IDA7IC8vIDAtYmFzZWQgaW50byBXQVZFU1xuICBwdWJsaWMgcGhhc2U6ICdidWlsZCcgfCAnY29tYmF0JyA9ICdidWlsZCc7XG4gIHB1YmxpYyBwaGFzZVRpbWVyID0gQlVJTERfUEhBU0VfRFVSQVRJT047XG5cbiAgcHVibGljIHN0b25lID0gMTAwO1xuICBwdWJsaWMgc3RvbmVJbmNvbWUgPSAwO1xuICBwdWJsaWMgc3RvbmVVcGtlZXAgPSAwO1xuICBwdWJsaWMgbmV0U3RvbmVSYXRlID0gMDtcbiAgcHVibGljIHBhdHJvbENvdmVyYWdlID0gMDtcblxuICBwdWJsaWMgbWVkYWxzID0gMDtcbiAgcHVibGljIHRvdGFsTWVkYWxzRWFybmVkID0gMDtcbiAgcHVibGljIHRpZGU6IFRpZGVTdGF0ZSA9ICdjYWxtJztcbiAgcHVibGljIHRpZGVUaW1lciA9IDA7XG4gIHB1YmxpYyBzaGlwc1JlcGVsbGVkID0gMDtcblxuICBwdWJsaWMgc2VsZWN0ZWRUb29sOiBUb29sTW9kZSA9ICdidWlsZCc7XG4gIHB1YmxpYyBzZWxlY3RlZENsYW5JZDogQ2xhbklkIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBhY3RpdmVTZWN0b3I6IFNlY3RvcklkID0gJ2ltYXp1JztcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuXG4gIC8vIEludGVyYWN0aXZlIHR1dG9yaWFsICYgZWR1Y2F0aW9uYWwgcG9wdXBzXG4gIHB1YmxpYyB0dXRvcmlhbEFjdGl2ZSA9IHRydWU7XG4gIHB1YmxpYyB0dXRvcmlhbFN0ZXBJbmRleCA9IDA7XG4gIHByaXZhdGUgc2VlblBvcHVwcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwdWJsaWMgYWN0aXZlUG9wdXA6IEVkdVBvcHVwIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gSW50ZXJuYWwgd2F2ZSBzcGF3bmluZyAmIGFtYmllbnQgdGltZXJzXG4gIHByaXZhdGUgbmV4dFNoaXBJZCA9IDE7XG4gIHByaXZhdGUgc2hpcHNUb1NwYXduID0gMDtcbiAgcHJpdmF0ZSBzcGF3blRpbWVyID0gMDtcbiAgcHJpdmF0ZSB3YXZlRWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgd2F2ZVJvdWdoVGlkZVRyaWdnZXJlZCA9IGZhbHNlO1xuICBwcml2YXRlIHdhdmVTdGFydExpdmVzID0gMTAwO1xuICBwcml2YXRlIGNhcnRWaXN1YWxUaW1lciA9IDA7XG4gIHByaXZhdGUgc3RhdGVFbWl0QWNjdW0gPSAwO1xuICBwcml2YXRlIGRldGVybWluaXN0aWNTZWVkID0gMTI3NDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuaW5pdEdyaWRBbmRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBuZXh0UmFuZCgpOiBudW1iZXIge1xuICAgIC8vIFNpbXBsZSBkZXRlcm1pbmlzdGljIExDRyBzbyBzaW0oKSBydW5zIHJlcGVhdGFibHlcbiAgICB0aGlzLmRldGVybWluaXN0aWNTZWVkID0gKHRoaXMuZGV0ZXJtaW5pc3RpY1NlZWQgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMuZGV0ZXJtaW5pc3RpY1NlZWQgLyAweGZmZmZmZmZmO1xuICB9XG5cbiAgcHVibGljIGluaXRHcmlkQW5kU3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy50aWxlcyA9IFtdO1xuICAgIHRoaXMuc2hpcHMgPSBbXTtcbiAgICB0aGlzLnVwZ3JhZGVzID0geyBtYXNvbnJ5OiAwLCBiZWFjb25zOiAwLCByb2FkczogMCB9O1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMubGl2ZXMgPSAxMDA7XG4gICAgdGhpcy55ZWFyID0gMTI3NDtcbiAgICB0aGlzLndhdmVJbmRleCA9IDA7XG4gICAgdGhpcy5waGFzZSA9ICdidWlsZCc7XG4gICAgdGhpcy5waGFzZVRpbWVyID0gQlVJTERfUEhBU0VfRFVSQVRJT047XG4gICAgdGhpcy5zdG9uZSA9IDEwMDtcbiAgICB0aGlzLm1lZGFscyA9IDA7XG4gICAgdGhpcy50b3RhbE1lZGFsc0Vhcm5lZCA9IDA7XG4gICAgdGhpcy50aWRlID0gJ2NhbG0nO1xuICAgIHRoaXMudGlkZVRpbWVyID0gMDtcbiAgICB0aGlzLnNoaXBzUmVwZWxsZWQgPSAwO1xuICAgIHRoaXMuc2VsZWN0ZWRUb29sID0gJ2J1aWxkJztcbiAgICB0aGlzLnNlbGVjdGVkQ2xhbklkID0gbnVsbDtcbiAgICB0aGlzLmFjdGl2ZVNlY3RvciA9ICdpbWF6dSc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gdHJ1ZTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID0gMDtcbiAgICB0aGlzLnNlZW5Qb3B1cHMuY2xlYXIoKTtcbiAgICB0aGlzLmFjdGl2ZVBvcHVwID0gbnVsbDtcbiAgICB0aGlzLm5leHRTaGlwSWQgPSAxO1xuICAgIHRoaXMuc2hpcHNUb1NwYXduID0gMDtcbiAgICB0aGlzLnNwYXduVGltZXIgPSAwO1xuICAgIHRoaXMud2F2ZUVsYXBzZWQgPSAwO1xuICAgIHRoaXMud2F2ZVJvdWdoVGlkZVRyaWdnZXJlZCA9IGZhbHNlO1xuICAgIHRoaXMuY2FydFZpc3VhbFRpbWVyID0gMDtcbiAgICB0aGlzLmRldGVybWluaXN0aWNTZWVkID0gMTI3NDtcblxuICAgIC8vIEJ1aWxkIDE0eDkgY29hc3RhbCBtYXAgZ3JpZFxuICAgIGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IEdSSURfUk9XUzsgcm93KyspIHtcbiAgICAgIGNvbnN0IHJvd0FycjogR3JpZFRpbGVbXSA9IFtdO1xuICAgICAgZm9yIChsZXQgY29sID0gMDsgY29sIDwgR1JJRF9DT0xTOyBjb2wrKykge1xuICAgICAgICBjb25zdCBzZWN0b3IgPSB0aGlzLmdldFNlY3RvckRlZkZvckNvbChjb2wpO1xuICAgICAgICBjb25zdCBiZWFjaFJvdyA9IHNlY3Rvci5iZWFjaFJvd3NbY29sXSA/PyA1O1xuICAgICAgICBsZXQgdGVycmFpbjogVGlsZVRlcnJhaW47XG4gICAgICAgIGlmIChjb2wgPT09IHNlY3Rvci5xdWFycnlDb2wgJiYgcm93ID09PSBzZWN0b3IucXVhcnJ5Um93KSB7XG4gICAgICAgICAgdGVycmFpbiA9ICdxdWFycnknO1xuICAgICAgICB9IGVsc2UgaWYgKHJvdyA9PT0gYmVhY2hSb3cpIHtcbiAgICAgICAgICB0ZXJyYWluID0gJ2JlYWNoJztcbiAgICAgICAgfSBlbHNlIGlmIChyb3cgPT09IGJlYWNoUm93IC0gMSkge1xuICAgICAgICAgIHRlcnJhaW4gPSAnc2hvYWwnO1xuICAgICAgICB9IGVsc2UgaWYgKHJvdyA8IGJlYWNoUm93IC0gMSkge1xuICAgICAgICAgIHRlcnJhaW4gPSAnc2VhJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0ZXJyYWluID0gJ2lubGFuZCc7XG4gICAgICAgIH1cblxuICAgICAgICByb3dBcnIucHVzaCh7XG4gICAgICAgICAgY29sLFxuICAgICAgICAgIHJvdyxcbiAgICAgICAgICB0ZXJyYWluLFxuICAgICAgICAgIHNlY3RvcklkOiBzZWN0b3IuaWQsXG4gICAgICAgICAgaGFzV2FsbDogZmFsc2UsXG4gICAgICAgICAgd2FsbEhwOiAwLFxuICAgICAgICAgIHdhbGxNYXhIcDogQkFTRV9XQUxMX0hQLFxuICAgICAgICAgIHdhbGxMZXZlbDogMCxcbiAgICAgICAgICBxdWFycnlCb29zdFRpbWVyOiAwLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIHRoaXMudGlsZXMucHVzaChyb3dBcnIpO1xuICAgIH1cblxuICAgIC8vIEluaXQgc2VjdG9yc1xuICAgIGZvciAoY29uc3Qgc2VjIG9mIFNFQ1RPUlMpIHtcbiAgICAgIGNvbnN0IHRvdGFsQmVhY2hlcyA9IE9iamVjdC5rZXlzKHNlYy5iZWFjaFJvd3MpLmxlbmd0aDtcbiAgICAgIHRoaXMuc2VjdG9yc1tzZWMuaWRdID0ge1xuICAgICAgICBpZDogc2VjLmlkLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtZWRhbEF3YXJkZWQ6IGZhbHNlLFxuICAgICAgICBzZWFsZWRDb3VudDogMCxcbiAgICAgICAgdG90YWxCZWFjaGVzLFxuICAgICAgICBwYXRyb2xTdHJlbmd0aDogMCxcbiAgICAgICAgaW5jb21pbmdUaHJlYXQ6IGZhbHNlLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBJbml0IGNsYW5zICh1bmFzc2lnbmVkIGF0IHN0YXJ0IHNvIHBsYXllciBhc3NpZ25zIGZpcnN0IGNsYW4gaW4gdHV0b3JpYWwsIG9yIE90b21vL1NoaW1henUgcmVhZHkgaW4gcmVzZXJ2ZSlcbiAgICBmb3IgKGNvbnN0IGNsYW4gb2YgQ0xBTlMpIHtcbiAgICAgIHRoaXMuY2xhbnNbY2xhbi5pZF0gPSB7XG4gICAgICAgIGlkOiBjbGFuLmlkLFxuICAgICAgICBzZWN0b3JJZDogbnVsbCxcbiAgICAgICAgbWFyY2hUaW1lcjogMCxcbiAgICAgICAgZmlyZUNvb2xkb3duOiAwLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0aGlzLnJlY29tcHV0ZUxvZ2lzdGljcygpO1xuICAgIHRoaXMucmVmcmVzaEluY29taW5nVGhyZWF0TWFya2VycygpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3Q2FtcGFpZ24oc2tpcFR1dG9yaWFsID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLmluaXRHcmlkQW5kU3RhdGUoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gIXNraXBUdXRvcmlhbDtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID0gMDtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHNraXBUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudHV0b3JpYWxBY3RpdmUpIHJldHVybjtcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgLy8gRW5zdXJlIGF0IGxlYXN0IFNob25pIGNsYW4gaXMgcmVhZHkgaWYgcGxheWVyIHNraXBzIGltbWVkaWF0ZWx5XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNtaXNzUG9wdXAoKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVQb3B1cCA9IG51bGw7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRUb29sKHRvb2w6IFRvb2xNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZFRvb2wgPSB0b29sO1xuICAgIGlmICh0b29sICE9PSAnYXNzaWduJykge1xuICAgICAgdGhpcy5zZWxlY3RlZENsYW5JZCA9IG51bGw7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Q2xhbihjbGFuSWQ6IENsYW5JZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNlbGVjdGVkQ2xhbklkID09PSBjbGFuSWQgJiYgdGhpcy5zZWxlY3RlZFRvb2wgPT09ICdhc3NpZ24nKSB7XG4gICAgICB0aGlzLnNlbGVjdGVkQ2xhbklkID0gbnVsbDtcbiAgICAgIHRoaXMuc2VsZWN0ZWRUb29sID0gJ2J1aWxkJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zZWxlY3RlZENsYW5JZCA9IGNsYW5JZDtcbiAgICAgIHRoaXMuc2VsZWN0ZWRUb29sID0gJ2Fzc2lnbic7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U2VjdG9yRGVmKGlkOiBTZWN0b3JJZCk6IFNlY3RvckRlZiB7XG4gICAgcmV0dXJuIFNFQ1RPUlMuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpID8/IFNFQ1RPUlNbMF07XG4gIH1cblxuICBwdWJsaWMgZ2V0U2VjdG9yRGVmRm9yQ29sKGNvbDogbnVtYmVyKTogU2VjdG9yRGVmIHtcbiAgICByZXR1cm4gU0VDVE9SUy5maW5kKChzKSA9PiBjb2wgPj0gcy5zdGFydENvbCAmJiBjb2wgPD0gcy5lbmRDb2wpID8/IFNFQ1RPUlNbMF07XG4gIH1cblxuICBwdWJsaWMgZ2V0Q2xhbkRlZihpZDogQ2xhbklkKTogQ2xhbkRlZiB7XG4gICAgcmV0dXJuIENMQU5TLmZpbmQoKGMpID0+IGMuaWQgPT09IGlkKSA/PyBDTEFOU1swXTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDbGFuc0luU2VjdG9yKHNlY3RvcklkOiBTZWN0b3JJZCk6IENsYW5EZWZbXSB7XG4gICAgY29uc3Qgb3V0OiBDbGFuRGVmW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IGMgb2YgQ0xBTlMpIHtcbiAgICAgIGNvbnN0IHJ0ID0gdGhpcy5jbGFuc1tjLmlkXTtcbiAgICAgIGlmIChydC5zZWN0b3JJZCA9PT0gc2VjdG9ySWQgJiYgcnQubWFyY2hUaW1lciA8PSAwKSB7XG4gICAgICAgIG91dC5wdXNoKGMpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gb3V0O1xuICB9XG5cbiAgcHVibGljIGdldFdhbGxDb3N0Rm9yU2VjdG9yKHNlY3RvcklkOiBTZWN0b3JJZCk6IG51bWJlciB7XG4gICAgY29uc3QgY2xhbnMgPSB0aGlzLmdldENsYW5zSW5TZWN0b3Ioc2VjdG9ySWQpO1xuICAgIGxldCBtdWx0ID0gMS4wO1xuICAgIGZvciAoY29uc3QgYyBvZiBjbGFucykge1xuICAgICAgbXVsdCA9IE1hdGgubWluKG11bHQsIGMuY29zdE11bHRpcGxpZXIpO1xuICAgIH1cbiAgICByZXR1cm4gTWF0aC5yb3VuZChCQVNFX1dBTExfQ09TVCAqIG11bHQpO1xuICB9XG5cbiAgcHVibGljIGdldFdhbGxNYXhIcCgpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLnJvdW5kKEJBU0VfV0FMTF9IUCAqICgxICsgdGhpcy51cGdyYWRlcy5tYXNvbnJ5ICogMC4zNSkpO1xuICB9XG5cbiAgcHVibGljIGdldFRpbGUoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogR3JpZFRpbGUgfCBudWxsIHtcbiAgICBpZiAocm93IDwgMCB8fCByb3cgPj0gR1JJRF9ST1dTIHx8IGNvbCA8IDAgfHwgY29sID49IEdSSURfQ09MUykgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHRoaXMudGlsZXNbcm93XVtjb2xdO1xuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRXYXZlKCk6IFdhdmVEZWYge1xuICAgIHJldHVybiBXQVZFU1tNYXRoLm1pbih0aGlzLndhdmVJbmRleCwgV0FWRVMubGVuZ3RoIC0gMSldO1xuICB9XG5cbiAgcHVibGljIGludGVyYWN0VGlsZShjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdldFRpbGUoY29sLCByb3cpO1xuICAgIGlmICghdGlsZSkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuYWN0aXZlU2VjdG9yID0gdGlsZS5zZWN0b3JJZDtcblxuICAgIC8vIDEuIElmIGFzc2lnbmluZyBhIGNsYW4sIHRhcHBpbmcgYW55d2hlcmUgaW4gYSBzZWN0b3IgYXNzaWducyB0aGUgY2xhbiB0aGVyZVxuICAgIGlmICh0aGlzLnNlbGVjdGVkVG9vbCA9PT0gJ2Fzc2lnbicgJiYgdGhpcy5zZWxlY3RlZENsYW5JZCkge1xuICAgICAgcmV0dXJuIHRoaXMuYXNzaWduQ2xhblRvU2VjdG9yKHRoaXMuc2VsZWN0ZWRDbGFuSWQsIHRpbGUuc2VjdG9ySWQpO1xuICAgIH1cblxuICAgIC8vIDIuIFRhcHBpbmcgYSBxdWFycnkgbm9kZSBydXNoZXMgYW4gZXhwcmVzcyBzdG9uZSBjYXJ0IVxuICAgIGlmICh0aWxlLnRlcnJhaW4gPT09ICdxdWFycnknKSB7XG4gICAgICBpZiAodGlsZS5xdWFycnlCb29zdFRpbWVyID4gMCkge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYFF1YXJyeSBjYXJ0IHJlbG9hZGluZyAoJHtNYXRoLmNlaWwodGlsZS5xdWFycnlCb29zdFRpbWVyKX1zKWAsICdpbmZvJyk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGJvbnVzID0gTWF0aC5yb3VuZCgxOCAqICgxICsgdGhpcy51cGdyYWRlcy5yb2FkcyAqIDAuMjUpKTtcbiAgICAgIHRoaXMuc3RvbmUgKz0gYm9udXM7XG4gICAgICB0aWxlLnF1YXJyeUJvb3N0VGltZXIgPSA4LjU7XG4gICAgICBjb25zdCBzZWMgPSB0aGlzLmdldFNlY3RvckRlZih0aWxlLnNlY3RvcklkKTtcbiAgICAgIGNvbnN0IHRhcmdldENvbCA9IE1hdGgucm91bmQoc2VjLmJhbm5lckNvbCk7XG4gICAgICBjb25zdCB0YXJnZXRSb3cgPSBzZWMuYmVhY2hSb3dzW3RhcmdldENvbF0gPz8gNTtcbiAgICAgIHRoaXMuZW1pdCgnY2FydERpc3BhdGNoZWQnLCB0aWxlLmNvbCwgdGlsZS5yb3csIHRhcmdldENvbCwgdGFyZ2V0Um93LCBib251cyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCske2JvbnVzfSBRdWFycnkgU3RvbmUgZGVsaXZlcmVkIHRvICR7c2VjLm5hbWV9IWAsICdnb29kJyk7XG5cbiAgICAgIGlmICh0aGlzLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMudHV0b3JpYWxTdGVwSW5kZXggPT09IDIpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9IDM7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgLy8gMy4gQmVhY2ggdGlsZSBpbnRlcmFjdGlvbnM6IGJ1aWxkIG9yIHJlcGFpclxuICAgIGlmICh0aWxlLnRlcnJhaW4gPT09ICdiZWFjaCcpIHtcbiAgICAgIGlmICghdGlsZS5oYXNXYWxsKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmJ1aWxkV2FsbEF0KHRpbGUpO1xuICAgICAgfSBlbHNlIGlmICh0aWxlLndhbGxIcCA8IHRpbGUud2FsbE1heEhwKSB7XG4gICAgICAgIHJldHVybiB0aGlzLnJlcGFpcldhbGxBdCh0aWxlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnV2FsbCBzZWdtZW50IGlzIGFscmVhZHkgYXQgZnVsbCBzdHJlbmd0aC4nLCAnaW5mbycpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIGJ1aWxkV2FsbEF0KHRpbGU6IEdyaWRUaWxlKTogYm9vbGVhbiB7XG4gICAgaWYgKHRpbGUudGVycmFpbiAhPT0gJ2JlYWNoJyB8fCB0aWxlLmhhc1dhbGwpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gdGhpcy5nZXRXYWxsQ29zdEZvclNlY3Rvcih0aWxlLnNlY3RvcklkKTtcbiAgICBpZiAodGhpcy5zdG9uZSA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAke2Nvc3R9IFF1YXJyeSBTdG9uZSAodGFwIGEgUXVhcnJ5IGZvciBhIHJ1c2ggY2FydCEpYCwgJ3dhcm4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnN0b25lIC09IGNvc3Q7XG4gICAgdGlsZS5oYXNXYWxsID0gdHJ1ZTtcbiAgICB0aWxlLndhbGxNYXhIcCA9IHRoaXMuZ2V0V2FsbE1heEhwKCk7XG4gICAgdGlsZS53YWxsSHAgPSB0aWxlLndhbGxNYXhIcDtcbiAgICB0aWxlLndhbGxMZXZlbCA9IHRoaXMudXBncmFkZXMubWFzb25yeTtcbiAgICB0aGlzLnNjb3JlICs9IDM1O1xuXG4gICAgdGhpcy5lbWl0KCd0aWxlQ2hhbmdlZCcsIHRpbGUsICdidWlsZCcpO1xuICAgIHRoaXMucmVjb21wdXRlTG9naXN0aWNzKCk7XG4gICAgdGhpcy5jaGVja1NlY3RvckZvcnRpZmljYXRpb24odGlsZS5zZWN0b3JJZCk7XG5cbiAgICAvLyBUdXRvcmlhbCBwcm9ncmVzc2lvbjogU3RlcCAwIC0+IFN0ZXAgMSB3aGVuIGZpcnN0IHdhbGwgaXMgYnVpbHRcbiAgICBpZiAodGhpcy50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID09PSAwKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID0gMTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayB1bnBhdHJvbGxlZCB3YWxsIGVkdWNhdGlvbmFsIHRpcCAoYWZ0ZXIgdHV0b3JpYWwgY29tcGxldGVzKVxuICAgIGlmIChcbiAgICAgICF0aGlzLnR1dG9yaWFsQWN0aXZlICYmXG4gICAgICB0aGlzLmdldENsYW5zSW5TZWN0b3IodGlsZS5zZWN0b3JJZCkubGVuZ3RoID09PSAwICYmXG4gICAgICAhdGhpcy5zZWVuUG9wdXBzLmhhcygnbG9naXN0aWNzX3RpcCcpICYmXG4gICAgICB0aGlzLmdldFRvdGFsV2FsbHNCdWlsdCgpID49IDVcbiAgICApIHtcbiAgICAgIHRoaXMudHJpZ2dlckVkdVBvcHVwKCdsb2dpc3RpY3NfdGlwJyk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZXBhaXJXYWxsQXQodGlsZTogR3JpZFRpbGUpOiBib29sZWFuIHtcbiAgICBpZiAoIXRpbGUuaGFzV2FsbCB8fCB0aWxlLndhbGxIcCA+PSB0aWxlLndhbGxNYXhIcCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNvc3QgPSBCQVNFX1JFUEFJUl9DT1NUO1xuICAgIGlmICh0aGlzLnN0b25lIDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7Y29zdH0gUXVhcnJ5IFN0b25lIHRvIHJlcGFpci5gLCAnd2FybicpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnN0b25lIC09IGNvc3Q7XG4gICAgY29uc3QgY2xhbnMgPSB0aGlzLmdldENsYW5zSW5TZWN0b3IodGlsZS5zZWN0b3JJZCk7XG4gICAgbGV0IHJlcGFpck11bHQgPSAxLjA7XG4gICAgZm9yIChjb25zdCBjIG9mIGNsYW5zKSB7XG4gICAgICByZXBhaXJNdWx0ID0gTWF0aC5tYXgocmVwYWlyTXVsdCwgYy5yZXBhaXJNdWx0aXBsaWVyKTtcbiAgICB9XG4gICAgY29uc3QgaGVhbCA9IE1hdGgucm91bmQodGlsZS53YWxsTWF4SHAgKiAwLjUgKiByZXBhaXJNdWx0KTtcbiAgICB0aWxlLndhbGxIcCA9IE1hdGgubWluKHRpbGUud2FsbE1heEhwLCB0aWxlLndhbGxIcCArIGhlYWwpO1xuICAgIHRoaXMuc2NvcmUgKz0gMTU7XG4gICAgdGhpcy5lbWl0KCd0aWxlQ2hhbmdlZCcsIHRpbGUsICdyZXBhaXInKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGFzc2lnbkNsYW5Ub1NlY3RvcihjbGFuSWQ6IENsYW5JZCwgc2VjdG9ySWQ6IFNlY3RvcklkKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcnQgPSB0aGlzLmNsYW5zW2NsYW5JZF07XG4gICAgY29uc3QgZGVmID0gdGhpcy5nZXRDbGFuRGVmKGNsYW5JZCk7XG4gICAgY29uc3Qgc2VjID0gdGhpcy5nZXRTZWN0b3JEZWYoc2VjdG9ySWQpO1xuICAgIGNvbnN0IHdhc051bGwgPSBydC5zZWN0b3JJZCA9PT0gbnVsbDtcbiAgICBpZiAocnQuc2VjdG9ySWQgPT09IHNlY3RvcklkICYmIHJ0Lm1hcmNoVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5zZWxlY3RlZENsYW5JZCA9IG51bGw7XG4gICAgICB0aGlzLnNlbGVjdGVkVG9vbCA9ICdidWlsZCc7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHJ0LnNlY3RvcklkID0gc2VjdG9ySWQ7XG4gICAgLy8gRmlyc3QgZGVwbG95bWVudCBpcyBpbnN0YW50IHNvIG9uYm9hcmRpbmcgZmVlbHMgY3Jpc3A7IHJlZGVwbG95bWVudCBtYXJjaGVzIHF1aWNrbHkgYWxvbmcgY29hc3RhbCByb2FkXG4gICAgcnQubWFyY2hUaW1lciA9IHdhc051bGwgPyAwIDogTWF0aC5tYXgoMC44LCAyLjIgLSB0aGlzLnVwZ3JhZGVzLnJvYWRzICogMC40NSk7XG4gICAgdGhpcy5zZWxlY3RlZENsYW5JZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZFRvb2wgPSAnYnVpbGQnO1xuXG4gICAgdGhpcy5yZWNvbXB1dGVMb2dpc3RpY3MoKTtcbiAgICB0aGlzLmVtaXQoJ2NsYW5Nb3ZlZCcsIGNsYW5JZCwgc2VjdG9ySWQpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtkZWYubmFtZX0gZ2Fycmlzb25lZCBhdCAke3NlYy5uYW1lfSFgLCAnZ29vZCcpO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxBY3RpdmUgJiYgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9PT0gMSkge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9IDI7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBwdXJjaGFzZVVwZ3JhZGUodXBncmFkZUlkOiBVcGdyYWRlSWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGRlZiA9IFVQR1JBREVTLmZpbmQoKHUpID0+IHUuaWQgPT09IHVwZ3JhZGVJZCk7XG4gICAgaWYgKCFkZWYpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjdXJMZXZlbCA9IHRoaXMudXBncmFkZXNbdXBncmFkZUlkXTtcbiAgICBpZiAoY3VyTGV2ZWwgPj0gZGVmLm1heExldmVsKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IGRlZi5iYXNlTWVkYWxDb3N0O1xuICAgIGlmICh0aGlzLm1lZGFscyA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAke2Nvc3R9IFNlY3RvciBEZWZlbnNlIE1lZGFsLmAsICd3YXJuJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5tZWRhbHMgLT0gY29zdDtcbiAgICB0aGlzLnVwZ3JhZGVzW3VwZ3JhZGVJZF0gPSBjdXJMZXZlbCArIDE7XG4gICAgdGhpcy5zY29yZSArPSAxMjA7XG5cbiAgICBpZiAodXBncmFkZUlkID09PSAnbWFzb25yeScpIHtcbiAgICAgIGNvbnN0IG5ld01heCA9IHRoaXMuZ2V0V2FsbE1heEhwKCk7XG4gICAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgICBjb25zdCB0ID0gdGhpcy50aWxlc1tyXVtjXTtcbiAgICAgICAgICBpZiAodC5oYXNXYWxsKSB7XG4gICAgICAgICAgICBjb25zdCBocERlbHRhID0gbmV3TWF4IC0gdC53YWxsTWF4SHA7XG4gICAgICAgICAgICB0LndhbGxNYXhIcCA9IG5ld01heDtcbiAgICAgICAgICAgIHQud2FsbEhwID0gTWF0aC5taW4obmV3TWF4LCB0LndhbGxIcCArIE1hdGgubWF4KDAsIGhwRGVsdGEpKTtcbiAgICAgICAgICAgIHQud2FsbExldmVsID0gdGhpcy51cGdyYWRlcy5tYXNvbnJ5O1xuICAgICAgICAgICAgdGhpcy5lbWl0KCd0aWxlQ2hhbmdlZCcsIHQsICd1cGdyYWRlJyk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5yZWNvbXB1dGVMb2dpc3RpY3MoKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7ZGVmLm5hbWV9IHVwZ3JhZGVkIHRvIEx2LiR7dGhpcy51cGdyYWRlc1t1cGdyYWRlSWRdfSFgLCAnZ29vZCcpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgbGF1bmNoV2F2ZUVhcmx5KCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdidWlsZCcpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnR1dG9yaWFsU3RlcEluZGV4IDwgMykge1xuICAgICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIH0gZWxzZSBpZiAodGhpcy50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID09PSAzKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgfVxuICAgIGNvbnN0IGJvbnVzU3RvbmUgPSBNYXRoLm1pbigyNSwgTWF0aC5tYXgoNSwgTWF0aC5yb3VuZCh0aGlzLnBoYXNlVGltZXIgKiAwLjgpKSk7XG4gICAgdGhpcy5zdG9uZSArPSBib251c1N0b25lO1xuICAgIHRoaXMuc3RhcnRDb21iYXRXYXZlKCk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBXYXIgZHJ1bXMgc291bmRlZCEgKyR7Ym9udXNTdG9uZX0gZWFybHktcmVhZGluZXNzIFN0b25lLmAsICdnb29kJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0Q29tYmF0V2F2ZSgpOiB2b2lkIHtcbiAgICBjb25zdCB3YXZlID0gdGhpcy5nZXRDdXJyZW50V2F2ZSgpO1xuICAgIHRoaXMucGhhc2UgPSAnY29tYmF0JztcbiAgICB0aGlzLnllYXIgPSB3YXZlLnllYXI7XG4gICAgdGhpcy5zaGlwc1RvU3Bhd24gPSB3YXZlLnNoaXBDb3VudDtcbiAgICB0aGlzLnNwYXduVGltZXIgPSAwLjY7XG4gICAgdGhpcy53YXZlRWxhcHNlZCA9IDA7XG4gICAgdGhpcy53YXZlUm91Z2hUaWRlVHJpZ2dlcmVkID0gZmFsc2U7XG4gICAgdGhpcy53YXZlU3RhcnRMaXZlcyA9IHRoaXMubGl2ZXM7XG4gICAgdGhpcy5yZWZyZXNoSW5jb21pbmdUaHJlYXRNYXJrZXJzKCk7XG4gICAgdGhpcy5lbWl0KCd3YXZlU3RhcnRlZCcsIHdhdmUpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrU2VjdG9yRm9ydGlmaWNhdGlvbihzZWN0b3JJZDogU2VjdG9ySWQpOiB2b2lkIHtcbiAgICBjb25zdCBzZWNEZWYgPSB0aGlzLmdldFNlY3RvckRlZihzZWN0b3JJZCk7XG4gICAgY29uc3Qgc2VjUnQgPSB0aGlzLnNlY3RvcnNbc2VjdG9ySWRdO1xuICAgIGxldCBzZWFsZWQgPSAwO1xuICAgIGxldCB0b3RhbCA9IDA7XG4gICAgZm9yIChjb25zdCBbY29sU3RyLCByb3ddIG9mIE9iamVjdC5lbnRyaWVzKHNlY0RlZi5iZWFjaFJvd3MpKSB7XG4gICAgICB0b3RhbCsrO1xuICAgICAgY29uc3QgdGlsZSA9IHRoaXMuZ2V0VGlsZShOdW1iZXIoY29sU3RyKSwgcm93KTtcbiAgICAgIGlmICh0aWxlPy5oYXNXYWxsKSBzZWFsZWQrKztcbiAgICB9XG4gICAgc2VjUnQuc2VhbGVkQ291bnQgPSBzZWFsZWQ7XG4gICAgc2VjUnQudG90YWxCZWFjaGVzID0gdG90YWw7XG4gICAgc2VjUnQuZm9ydGlmaWVkID0gc2VhbGVkID09PSB0b3RhbCAmJiB0b3RhbCA+IDA7XG5cbiAgICBpZiAoc2VjUnQuZm9ydGlmaWVkICYmICFzZWNSdC5tZWRhbEF3YXJkZWQpIHtcbiAgICAgIHNlY1J0Lm1lZGFsQXdhcmRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1lZGFscyArPSAxO1xuICAgICAgdGhpcy50b3RhbE1lZGFsc0Vhcm5lZCArPSAxO1xuICAgICAgdGhpcy5zY29yZSArPSAyMDA7XG4gICAgICB0aGlzLmVtaXQoJ3NlY3RvckZvcnRpZmllZCcsIHNlY0RlZik7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7c2VjRGVmLm5hbWV9IHNlYWxlZCEgKzEgU2VjdG9yIERlZmVuc2UgTWVkYWwhYCwgJ2dvb2QnKTtcblxuICAgICAgaWYgKCF0aGlzLnNlZW5Qb3B1cHMuaGFzKCdzZWN0b3JfZm9ydGlmaWVkJykpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyRWR1UG9wdXAoJ3NlY3Rvcl9mb3J0aWZpZWQnKTtcbiAgICAgIH0gZWxzZSBpZiAoIXRoaXMuc2VlblBvcHVwcy5oYXMoJ2FybW9yeV91bmxvY2snKSkge1xuICAgICAgICB0aGlzLnRyaWdnZXJFZHVQb3B1cCgnYXJtb3J5X3VubG9jaycpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckVkdVBvcHVwKHBvcHVwSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNlZW5Qb3B1cHMuaGFzKHBvcHVwSWQpKSByZXR1cm47XG4gICAgY29uc3QgcG9wdXAgPSBFRFVfUE9QVVBTW3BvcHVwSWRdO1xuICAgIGlmICghcG9wdXApIHJldHVybjtcbiAgICB0aGlzLnNlZW5Qb3B1cHMuYWRkKHBvcHVwSWQpO1xuICAgIHRoaXMuYWN0aXZlUG9wdXAgPSBwb3B1cDtcbiAgICB0aGlzLmVtaXQoJ2VkdVBvcHVwJywgcG9wdXApO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hJbmNvbWluZ1RocmVhdE1hcmtlcnMoKTogdm9pZCB7XG4gICAgY29uc3Qgd2F2ZSA9IHRoaXMuZ2V0Q3VycmVudFdhdmUoKTtcbiAgICBmb3IgKGNvbnN0IHNlYyBvZiBTRUNUT1JTKSB7XG4gICAgICB0aGlzLnNlY3RvcnNbc2VjLmlkXS5pbmNvbWluZ1RocmVhdCA9IHdhdmUudGFyZ2V0U2VjdG9ycy5pbmNsdWRlcyhzZWMuaWQpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRUb3RhbFdhbGxzQnVpbHQoKTogbnVtYmVyIHtcbiAgICBsZXQgY291bnQgPSAwO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgaWYgKHRoaXMudGlsZXNbcl1bY10uaGFzV2FsbCkgY291bnQrKztcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGNvdW50O1xuICB9XG5cbiAgcHVibGljIGdldFRvdGFsQmVhY2hlcygpOiBudW1iZXIge1xuICAgIGxldCBjb3VudCA9IDA7XG4gICAgZm9yIChjb25zdCBzZWMgb2YgU0VDVE9SUykge1xuICAgICAgY291bnQgKz0gT2JqZWN0LmtleXMoc2VjLmJlYWNoUm93cykubGVuZ3RoO1xuICAgIH1cbiAgICByZXR1cm4gY291bnQ7XG4gIH1cblxuICBwdWJsaWMgcmVjb21wdXRlTG9naXN0aWNzKCk6IHZvaWQge1xuICAgIGNvbnN0IHJvYWRNdWx0ID0gMSArIHRoaXMudXBncmFkZXMucm9hZHMgKiAwLjM7XG4gICAgY29uc3QgYmVhY29uTXVsdCA9IDEgKyB0aGlzLnVwZ3JhZGVzLmJlYWNvbnMgKiAwLjI7XG5cbiAgICB0aGlzLnN0b25lSW5jb21lID0gTnVtYmVyKChTRUNUT1JTLmxlbmd0aCAqIEJBU0VfUVVBUlJZX0lOQ09NRSAqIHJvYWRNdWx0KS50b0ZpeGVkKDEpKTtcbiAgICBjb25zdCB3YWxscyA9IHRoaXMuZ2V0VG90YWxXYWxsc0J1aWx0KCk7XG4gICAgdGhpcy5zdG9uZVVwa2VlcCA9IE51bWJlcigod2FsbHMgKiBXQUxMX1VQS0VFUF9QRVJfVElMRSkudG9GaXhlZCgxKSk7XG4gICAgdGhpcy5uZXRTdG9uZVJhdGUgPSBOdW1iZXIoTWF0aC5tYXgoMS4wLCB0aGlzLnN0b25lSW5jb21lIC0gdGhpcy5zdG9uZVVwa2VlcCkudG9GaXhlZCgxKSk7XG5cbiAgICBsZXQgY292ZXJlZFdhbGxzID0gMDtcbiAgICBsZXQgdG90YWxXYWxscyA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHNlYyBvZiBTRUNUT1JTKSB7XG4gICAgICBjb25zdCBydCA9IHRoaXMuc2VjdG9yc1tzZWMuaWRdO1xuICAgICAgY29uc3Qgc3RhdGlvbmVkID0gdGhpcy5nZXRDbGFuc0luU2VjdG9yKHNlYy5pZCk7XG4gICAgICBsZXQgcGF0cm9sUG93ZXIgPSAwO1xuICAgICAgZm9yIChjb25zdCBjIG9mIHN0YXRpb25lZCkge1xuICAgICAgICBwYXRyb2xQb3dlciArPSA2NSAqIGMucGF0cm9sQm9udXMgKiBiZWFjb25NdWx0O1xuICAgICAgfVxuICAgICAgcnQucGF0cm9sU3RyZW5ndGggPSBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQocGF0cm9sUG93ZXIpKTtcblxuICAgICAgbGV0IHNlYWxlZCA9IDA7XG4gICAgICBmb3IgKGNvbnN0IFtjb2xTdHIsIHJvd10gb2YgT2JqZWN0LmVudHJpZXMoc2VjLmJlYWNoUm93cykpIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IHRoaXMuZ2V0VGlsZShOdW1iZXIoY29sU3RyKSwgcm93KTtcbiAgICAgICAgaWYgKHRpbGU/Lmhhc1dhbGwpIHtcbiAgICAgICAgICBzZWFsZWQrKztcbiAgICAgICAgICB0b3RhbFdhbGxzKys7XG4gICAgICAgICAgaWYgKHJ0LnBhdHJvbFN0cmVuZ3RoID4gMCkgY292ZXJlZFdhbGxzKys7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHJ0LnNlYWxlZENvdW50ID0gc2VhbGVkO1xuICAgICAgcnQuZm9ydGlmaWVkID0gc2VhbGVkID09PSBydC50b3RhbEJlYWNoZXMgJiYgcnQudG90YWxCZWFjaGVzID4gMDtcbiAgICB9XG5cbiAgICBpZiAodG90YWxXYWxscyA9PT0gMCkge1xuICAgICAgY29uc3QgYXNzaWduZWRDbGFucyA9IENMQU5TLmZpbHRlcigoYykgPT4gdGhpcy5jbGFuc1tjLmlkXS5zZWN0b3JJZCAhPT0gbnVsbCkubGVuZ3RoO1xuICAgICAgdGhpcy5wYXRyb2xDb3ZlcmFnZSA9IE1hdGgubWluKDEwMCwgYXNzaWduZWRDbGFucyAqIDM0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wYXRyb2xDb3ZlcmFnZSA9IE1hdGgucm91bmQoKGNvdmVyZWRXYWxscyAvIHRvdGFsV2FsbHMpICogMTAwKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RlcChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcbiAgICBjb25zdCBjbGFtcGVkRHQgPSBNYXRoLm1pbihkdCwgMC4xKTtcblxuICAgIC8vIDEuIFN0b25lIGxvZ2lzdGljcyBwcm9kdWN0aW9uIChhbHdheXMgYWN0aXZlIHNvIHBsYXllciBuZXZlciBzb2Z0LWxvY2tzKVxuICAgIHRoaXMuc3RvbmUgPSBNYXRoLm1pbig5OTksIHRoaXMuc3RvbmUgKyB0aGlzLm5ldFN0b25lUmF0ZSAqIGNsYW1wZWREdCk7XG5cbiAgICAvLyAyLiBRdWFycnkgYm9vc3QgY29vbGRvd25zICYgcGVyaW9kaWMgc3VwcGx5IGNhcnQgdmlzdWFsc1xuICAgIGZvciAoY29uc3Qgc2VjIG9mIFNFQ1RPUlMpIHtcbiAgICAgIGNvbnN0IHFUaWxlID0gdGhpcy5nZXRUaWxlKHNlYy5xdWFycnlDb2wsIHNlYy5xdWFycnlSb3cpO1xuICAgICAgaWYgKHFUaWxlICYmIHFUaWxlLnF1YXJyeUJvb3N0VGltZXIgPiAwKSB7XG4gICAgICAgIHFUaWxlLnF1YXJyeUJvb3N0VGltZXIgPSBNYXRoLm1heCgwLCBxVGlsZS5xdWFycnlCb29zdFRpbWVyIC0gY2xhbXBlZER0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmNhcnRWaXN1YWxUaW1lciArPSBjbGFtcGVkRHQ7XG4gICAgaWYgKHRoaXMuY2FydFZpc3VhbFRpbWVyID49IDQuMikge1xuICAgICAgdGhpcy5jYXJ0VmlzdWFsVGltZXIgPSAwO1xuICAgICAgY29uc3Qgc2VjID0gU0VDVE9SU1tNYXRoLmZsb29yKHRoaXMubmV4dFJhbmQoKSAqIFNFQ1RPUlMubGVuZ3RoKV07XG4gICAgICBjb25zdCB0YXJnZXRDb2wgPSBNYXRoLnJvdW5kKHNlYy5iYW5uZXJDb2wpO1xuICAgICAgY29uc3QgdGFyZ2V0Um93ID0gc2VjLmJlYWNoUm93c1t0YXJnZXRDb2xdID8/IDU7XG4gICAgICB0aGlzLmVtaXQoJ2NhcnREaXNwYXRjaGVkJywgc2VjLnF1YXJyeUNvbCwgc2VjLnF1YXJyeVJvdywgdGFyZ2V0Q29sLCB0YXJnZXRSb3csIDApO1xuICAgIH1cblxuICAgIC8vIDMuIENsYW4gbWFyY2hpbmcgJiBhcnJvdyB2b2xsZXlzXG4gICAgZm9yIChjb25zdCBjbGFuIG9mIENMQU5TKSB7XG4gICAgICBjb25zdCBydCA9IHRoaXMuY2xhbnNbY2xhbi5pZF07XG4gICAgICBpZiAocnQubWFyY2hUaW1lciA+IDApIHtcbiAgICAgICAgcnQubWFyY2hUaW1lciA9IE1hdGgubWF4KDAsIHJ0Lm1hcmNoVGltZXIgLSBjbGFtcGVkRHQpO1xuICAgICAgICBpZiAocnQubWFyY2hUaW1lciA9PT0gMCkge1xuICAgICAgICAgIHRoaXMucmVjb21wdXRlTG9naXN0aWNzKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChydC5maXJlQ29vbGRvd24gPiAwKSB7XG4gICAgICAgIHJ0LmZpcmVDb29sZG93biA9IE1hdGgubWF4KDAsIHJ0LmZpcmVDb29sZG93biAtIGNsYW1wZWREdCk7XG4gICAgICB9XG4gICAgICBpZiAocnQuc2VjdG9ySWQgJiYgcnQubWFyY2hUaW1lciA8PSAwICYmIHJ0LmZpcmVDb29sZG93biA8PSAwICYmIHRoaXMuc2hpcHMubGVuZ3RoID4gMCkge1xuICAgICAgICB0aGlzLnRyeUNsYW5GaXJlQXJyb3coY2xhbiwgcnQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIFRpZGUgdGltZXIgZGVjYXlcbiAgICBpZiAodGhpcy50aWRlID09PSAncm91Z2gnICYmIHRoaXMudGlkZVRpbWVyID4gMCkge1xuICAgICAgdGhpcy50aWRlVGltZXIgLT0gY2xhbXBlZER0O1xuICAgICAgaWYgKHRoaXMudGlkZVRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy50aWRlID0gJ2NhbG0nO1xuICAgICAgICB0aGlzLnRpZGVUaW1lciA9IDA7XG4gICAgICAgIHRoaXMuZW1pdCgndGlkZUNoYW5nZWQnLCAnY2FsbScpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIFBoYXNlIHByb2dyZXNzaW9uIChCdWlsZCBjb3VudGRvd24gdnMgQ29tYmF0IHdhdmUpXG4gICAgaWYgKHRoaXMucGhhc2UgPT09ICdidWlsZCcpIHtcbiAgICAgIC8vIFBhdXNlIGNvdW50ZG93biBkdXJpbmcgaW50ZXJhY3RpdmUgdHV0b3JpYWwgc3RlcHMgMC4uMiBzbyBLLTEyIGxlYXJuZXJzIGNhbiByZWFkIGNhbG1seVxuICAgICAgY29uc3QgaG9sZEZvclR1dG9yaWFsID0gdGhpcy50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnR1dG9yaWFsU3RlcEluZGV4IDwgMztcbiAgICAgIGlmICghaG9sZEZvclR1dG9yaWFsICYmICF0aGlzLmFjdGl2ZVBvcHVwKSB7XG4gICAgICAgIHRoaXMucGhhc2VUaW1lciAtPSBjbGFtcGVkRHQ7XG4gICAgICAgIGlmICh0aGlzLnBoYXNlVGltZXIgPD0gMCkge1xuICAgICAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLnN0YXJ0Q29tYmF0V2F2ZSgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLnBoYXNlID09PSAnY29tYmF0Jykge1xuICAgICAgdGhpcy5zdGVwQ29tYmF0V2F2ZShjbGFtcGVkRHQpO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGVFbWl0QWNjdW0gKz0gY2xhbXBlZER0O1xuICAgIGlmICh0aGlzLnN0YXRlRW1pdEFjY3VtID49IDAuMTUpIHtcbiAgICAgIHRoaXMuc3RhdGVFbWl0QWNjdW0gPSAwO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyeUNsYW5GaXJlQXJyb3coY2xhbjogQ2xhbkRlZiwgcnQ6IENsYW5SdW50aW1lKTogdm9pZCB7XG4gICAgaWYgKCFydC5zZWN0b3JJZCkgcmV0dXJuO1xuICAgIGNvbnN0IGJlYWNvbkx2bCA9IHRoaXMudXBncmFkZXMuYmVhY29ucztcbiAgICAvLyBGaW5kIGNsb3Nlc3QgYWN0aXZlIHNoaXAgaW4gY2xhbidzIHNlY3RvciAob3IgYWRqYWNlbnQgc2VjdG9yIGlmIGJlYWNvbnMgPj0gMilcbiAgICBsZXQgYmVzdFNoaXA6IEZsZWV0U2hpcCB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0WSA9IC05OTk7XG5cbiAgICBjb25zdCBzZWNPcmRlcjogU2VjdG9ySWRbXSA9IFsnaW1henUnLCAnbWVpbm9oYW1hJywgJ2hha296YWtpJywgJ2thc2hpaSddO1xuICAgIGNvbnN0IG15SWR4ID0gc2VjT3JkZXIuaW5kZXhPZihydC5zZWN0b3JJZCk7XG5cbiAgICBmb3IgKGNvbnN0IHNoaXAgb2YgdGhpcy5zaGlwcykge1xuICAgICAgaWYgKHNoaXAuc3RhdGUgPT09ICdzaW5raW5nJyB8fCBzaGlwLnkgPCAwLjE1KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHNoaXBJZHggPSBzZWNPcmRlci5pbmRleE9mKHNoaXAuc2VjdG9ySWQpO1xuICAgICAgY29uc3QgZGlzdFNlYyA9IE1hdGguYWJzKHNoaXBJZHggLSBteUlkeCk7XG4gICAgICBjb25zdCBjYW5SZWFjaCA9IGRpc3RTZWMgPT09IDAgfHwgKGJlYWNvbkx2bCA+PSAyICYmIGRpc3RTZWMgPT09IDEpO1xuICAgICAgaWYgKGNhblJlYWNoICYmIHNoaXAueSA+IGJlc3RZKSB7XG4gICAgICAgIGJlc3RZID0gc2hpcC55O1xuICAgICAgICBiZXN0U2hpcCA9IHNoaXA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCFiZXN0U2hpcCkgcmV0dXJuO1xuXG4gICAgY29uc3QgZG1nID0gTWF0aC5yb3VuZChjbGFuLmFycm93RGFtYWdlICogKDEgKyBiZWFjb25MdmwgKiAwLjI1KSk7XG4gICAgYmVzdFNoaXAuaHAgLT0gZG1nO1xuICAgIGJlc3RTaGlwLmhpdEZsYXNoID0gMC4xNjtcbiAgICBydC5maXJlQ29vbGRvd24gPSBjbGFuLmFycm93Q29vbGRvd24gLyAoMSArIGJlYWNvbkx2bCAqIDAuMTQpO1xuXG4gICAgY29uc3Qgc2VjRGVmID0gdGhpcy5nZXRTZWN0b3JEZWYocnQuc2VjdG9ySWQpO1xuICAgIGNvbnN0IGZyb21Db2wgPSBzZWNEZWYuYmFubmVyQ29sO1xuICAgIGNvbnN0IGZyb21Sb3cgPSAoc2VjRGVmLmJlYWNoUm93c1tNYXRoLnJvdW5kKGZyb21Db2wpXSA/PyA1KSArIDAuMzU7XG4gICAgdGhpcy5lbWl0KCdhcnJvd0ZpcmVkJywgZnJvbUNvbCwgZnJvbVJvdywgYmVzdFNoaXAsIGNsYW4uaWQpO1xuXG4gICAgaWYgKGJlc3RTaGlwLmhwIDw9IDApIHtcbiAgICAgIGJlc3RTaGlwLnN0YXRlID0gJ3NpbmtpbmcnO1xuICAgICAgdGhpcy5zaGlwc1JlcGVsbGVkICs9IDE7XG4gICAgICB0aGlzLnNjb3JlICs9IGJlc3RTaGlwLmlzSGVhdnkgPyA5NSA6IDYwO1xuICAgICAgdGhpcy5zdG9uZSA9IE1hdGgubWluKDk5OSwgdGhpcy5zdG9uZSArIDYpO1xuICAgICAgdGhpcy5lbWl0KCdzaGlwRGVzdHJveWVkJywgYmVzdFNoaXApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlcENvbWJhdFdhdmUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHdhdmUgPSB0aGlzLmdldEN1cnJlbnRXYXZlKCk7XG4gICAgdGhpcy53YXZlRWxhcHNlZCArPSBkdDtcblxuICAgIC8vIFRyaWdnZXIgc2NyaXB0ZWQgUm91Z2ggVGlkZSBldmVudFxuICAgIGlmICh3YXZlLmhhc1JvdWdoVGlkZSAmJiAhdGhpcy53YXZlUm91Z2hUaWRlVHJpZ2dlcmVkICYmIHRoaXMud2F2ZUVsYXBzZWQgPj0gd2F2ZS5yb3VnaFRpZGVEZWxheSkge1xuICAgICAgdGhpcy53YXZlUm91Z2hUaWRlVHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMudGlkZSA9ICdyb3VnaCc7XG4gICAgICB0aGlzLnRpZGVUaW1lciA9IDExLjU7XG4gICAgICB0aGlzLmVtaXQoJ3RpZGVDaGFuZ2VkJywgJ3JvdWdoJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1JvdWdoIFRpZGVzISBFbmVteSBzaGlwcyBzbG93ZWQgYnkgNDUlIScsICdnb29kJyk7XG4gICAgICBpZiAoIXRoaXMuc2VlblBvcHVwcy5oYXMoJ3JvdWdoX3RpZGUnKSkge1xuICAgICAgICB0aGlzLnRyaWdnZXJFZHVQb3B1cCgncm91Z2hfdGlkZScpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNwYXduIHNoaXBzXG4gICAgaWYgKHRoaXMuc2hpcHNUb1NwYXduID4gMCkge1xuICAgICAgdGhpcy5zcGF3blRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuc3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3Bhd25XYXZlU2hpcCh3YXZlKTtcbiAgICAgICAgdGhpcy5zaGlwc1RvU3Bhd24tLTtcbiAgICAgICAgdGhpcy5zcGF3blRpbWVyID0gd2F2ZS5zcGF3bkludGVydmFsO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBhY3RpdmUgc2hpcHNcbiAgICBjb25zdCB0aWRlU3BlZWRNdWx0ID0gdGhpcy50aWRlID09PSAncm91Z2gnID8gMC41NSA6IDEuMDtcblxuICAgIGZvciAobGV0IGkgPSB0aGlzLnNoaXBzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBzaGlwID0gdGhpcy5zaGlwc1tpXTtcbiAgICAgIGlmIChzaGlwLmhpdEZsYXNoID4gMCkgc2hpcC5oaXRGbGFzaCA9IE1hdGgubWF4KDAsIHNoaXAuaGl0Rmxhc2ggLSBkdCk7XG5cbiAgICAgIGlmIChzaGlwLnN0YXRlID09PSAnc2lua2luZycpIHtcbiAgICAgICAgdGhpcy5zaGlwcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBzdG9wWSA9IHNoaXAudGFyZ2V0Um93IC0gMC42MjtcbiAgICAgIGlmIChzaGlwLnN0YXRlID09PSAnYXBwcm9hY2hpbmcnKSB7XG4gICAgICAgIGNvbnN0IHNob2FsRmFjdG9yID0gc2hpcC55ID49IHNoaXAudGFyZ2V0Um93IC0gMS41ICYmIHRoaXMudGlkZSA9PT0gJ3JvdWdoJyA/IDAuOCA6IDEuMDtcbiAgICAgICAgc2hpcC55ICs9IHNoaXAuc3BlZWQgKiB0aWRlU3BlZWRNdWx0ICogc2hvYWxGYWN0b3IgKiBkdDtcbiAgICAgICAgaWYgKHNoaXAueSA+PSBzdG9wWSkge1xuICAgICAgICAgIHNoaXAueSA9IHN0b3BZO1xuICAgICAgICAgIHNoaXAuc3RhdGUgPSAnZW5nYWdpbmcnO1xuICAgICAgICAgIHNoaXAuYXR0YWNrQ29vbGRvd24gPSAwLjI1O1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHNoaXAuc3RhdGUgPT09ICdlbmdhZ2luZycpIHtcbiAgICAgICAgc2hpcC5hdHRhY2tDb29sZG93biAtPSBkdDtcbiAgICAgICAgaWYgKHNoaXAuYXR0YWNrQ29vbGRvd24gPD0gMCkge1xuICAgICAgICAgIHNoaXAuYXR0YWNrQ29vbGRvd24gPSAxLjQ1O1xuICAgICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdldFRpbGUoc2hpcC50YXJnZXRDb2wsIHNoaXAudGFyZ2V0Um93KTtcbiAgICAgICAgICBpZiAodGlsZSkge1xuICAgICAgICAgICAgdGhpcy5yZXNvbHZlU2hpcEF0dGFjayhzaGlwLCB0aWxlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGVjayB3YXZlIGNvbXBsZXRpb25cbiAgICBpZiAodGhpcy5zaGlwc1RvU3Bhd24gPT09IDAgJiYgdGhpcy5zaGlwcy5sZW5ndGggPT09IDAgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5jb21wbGV0ZUN1cnJlbnRXYXZlKHdhdmUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25XYXZlU2hpcCh3YXZlOiBXYXZlRGVmKTogdm9pZCB7XG4gICAgY29uc3Qgc2VjdG9ySWQgPSB3YXZlLnRhcmdldFNlY3RvcnNbTWF0aC5mbG9vcih0aGlzLm5leHRSYW5kKCkgKiB3YXZlLnRhcmdldFNlY3RvcnMubGVuZ3RoKV07XG4gICAgY29uc3Qgc2VjRGVmID0gdGhpcy5nZXRTZWN0b3JEZWYoc2VjdG9ySWQpO1xuICAgIGNvbnN0IGNvbHMgPSBPYmplY3Qua2V5cyhzZWNEZWYuYmVhY2hSb3dzKS5tYXAoTnVtYmVyKTtcbiAgICBjb25zdCB0YXJnZXRDb2wgPSBjb2xzW01hdGguZmxvb3IodGhpcy5uZXh0UmFuZCgpICogY29scy5sZW5ndGgpXTtcbiAgICBjb25zdCB0YXJnZXRSb3cgPSBzZWNEZWYuYmVhY2hSb3dzW3RhcmdldENvbF07XG4gICAgY29uc3QgaXNIZWF2eSA9IHdhdmUud2F2ZU51bWJlciA+PSA0ICYmIHRoaXMubmV4dFJhbmQoKSA8IDAuMzU7XG4gICAgY29uc3QgbWF4SHAgPSBNYXRoLnJvdW5kKHdhdmUuc2hpcEhwICogKGlzSGVhdnkgPyAxLjQgOiAxLjApKTtcblxuICAgIGNvbnN0IHNoaXA6IEZsZWV0U2hpcCA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRTaGlwSWQrKyxcbiAgICAgIHNlY3RvcklkLFxuICAgICAgdGFyZ2V0Q29sLFxuICAgICAgdGFyZ2V0Um93LFxuICAgICAgeDogdGFyZ2V0Q29sICsgKHRoaXMubmV4dFJhbmQoKSAtIDAuNSkgKiAwLjI4LFxuICAgICAgeTogLTAuMzUsXG4gICAgICBocDogbWF4SHAsXG4gICAgICBtYXhIcCxcbiAgICAgIHNwZWVkOiB3YXZlLnNoaXBTcGVlZCAqIChpc0hlYXZ5ID8gMC44NSA6IDEuMCksXG4gICAgICBkYW1hZ2U6IE1hdGgucm91bmQod2F2ZS5zaGlwRGFtYWdlICogKGlzSGVhdnkgPyAxLjMgOiAxLjApKSxcbiAgICAgIGlzSGVhdnksXG4gICAgICBhdHRhY2tDb29sZG93bjogMCxcbiAgICAgIHN0YXRlOiAnYXBwcm9hY2hpbmcnLFxuICAgICAgaGl0Rmxhc2g6IDAsXG4gICAgfTtcblxuICAgIHRoaXMuc2hpcHMucHVzaChzaGlwKTtcbiAgICB0aGlzLmVtaXQoJ3NoaXBTcGF3bmVkJywgc2hpcCk7XG4gIH1cblxuICBwcml2YXRlIHJlc29sdmVTaGlwQXR0YWNrKHNoaXA6IEZsZWV0U2hpcCwgdGlsZTogR3JpZFRpbGUpOiB2b2lkIHtcbiAgICBjb25zdCBjbGFucyA9IHRoaXMuZ2V0Q2xhbnNJblNlY3Rvcih0aWxlLnNlY3RvcklkKTtcbiAgICBsZXQgZG1nUmVkdWN0aW9uID0gMDtcbiAgICBmb3IgKGNvbnN0IGMgb2YgY2xhbnMpIHtcbiAgICAgIGRtZ1JlZHVjdGlvbiA9IE1hdGgubWF4KGRtZ1JlZHVjdGlvbiwgYy5kYW1hZ2VSZWR1Y3Rpb24pO1xuICAgIH1cblxuICAgIGlmICh0aWxlLmhhc1dhbGwpIHtcbiAgICAgIC8vIFdhbGwgYmxvY2tzIGxhbmRpbmchIEFsc28gZGVhbHMgcGFzc2l2ZSBjb3VudGVyLWRhbWFnZSBmcm9tIGdhcnJpc29uZWQgYmF0dGxlbWVudHNcbiAgICAgIGNvbnN0IHdhbGxEbWcgPSBNYXRoLm1heCg0LCBNYXRoLnJvdW5kKHNoaXAuZGFtYWdlICogKDEgLSBkbWdSZWR1Y3Rpb24pKSk7XG4gICAgICB0aWxlLndhbGxIcCAtPSB3YWxsRG1nO1xuICAgICAgdGhpcy5lbWl0KCdzaGlwSW1wYWN0Jywgc2hpcCwgdHJ1ZSwgdGlsZSk7XG5cbiAgICAgIC8vIEV2ZW4gd2l0aG91dCBhIGNsYW4sIHN0b25lIGJhdHRsZW1lbnRzIHJlcGVsIHNoaXBzIHNsb3dseTsgd2l0aCBhIGNsYW4sIG11Y2ggZmFzdGVyXG4gICAgICBjb25zdCBjb3VudGVyRG1nID0gY2xhbnMubGVuZ3RoID4gMCA/IDE4IDogODtcbiAgICAgIHNoaXAuaHAgLT0gY291bnRlckRtZztcbiAgICAgIHNoaXAuaGl0Rmxhc2ggPSAwLjE0O1xuXG4gICAgICBpZiAodGlsZS53YWxsSHAgPD0gMCkge1xuICAgICAgICB0aWxlLmhhc1dhbGwgPSBmYWxzZTtcbiAgICAgICAgdGlsZS53YWxsSHAgPSAwO1xuICAgICAgICB0aGlzLnJlY29tcHV0ZUxvZ2lzdGljcygpO1xuICAgICAgICB0aGlzLmVtaXQoJ3RpbGVDaGFuZ2VkJywgdGlsZSwgJ2Rlc3Ryb3knKTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBXYWxsIGJyZWFjaGVkIGluICR7dGhpcy5nZXRTZWN0b3JEZWYodGlsZS5zZWN0b3JJZCkubmFtZX0hIFJlYnVpbGQgcXVpY2tseSFgLCAnd2FybicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0aWxlQ2hhbmdlZCcsIHRpbGUsICdkYW1hZ2UnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHNoaXAuaHAgPD0gMCkge1xuICAgICAgICBzaGlwLnN0YXRlID0gJ3NpbmtpbmcnO1xuICAgICAgICB0aGlzLnNoaXBzUmVwZWxsZWQgKz0gMTtcbiAgICAgICAgdGhpcy5zY29yZSArPSBzaGlwLmlzSGVhdnkgPyA5NSA6IDYwO1xuICAgICAgICB0aGlzLmVtaXQoJ3NoaXBEZXN0cm95ZWQnLCBzaGlwKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gVW5zZWFsZWQgYmVhY2ggXHUyMDE0IHJhaWRlcnMgbGFuZCBhbmQgZGFtYWdlIENvYXN0YWwgSW50ZWdyaXR5IVxuICAgICAgY29uc3QgY29hc3REbWcgPSBNYXRoLm1heCg1LCBNYXRoLnJvdW5kKHNoaXAuZGFtYWdlICogMC42NSAqICgxIC0gZG1nUmVkdWN0aW9uICogMC41KSkpO1xuICAgICAgdGhpcy5saXZlcyA9IE1hdGgubWF4KDAsIHRoaXMubGl2ZXMgLSBjb2FzdERtZyk7XG4gICAgICB0aGlzLmVtaXQoJ3NoaXBJbXBhY3QnLCBzaGlwLCBmYWxzZSwgdGlsZSk7XG5cbiAgICAgIC8vIFNoaXAgdGFrZXMgbWlsaXRpYSBhdHRyaXRpb24gYW5kIHdpdGhkcmF3cyBhZnRlciByYWlkaW5nXG4gICAgICBzaGlwLmhwIC09IDI0O1xuICAgICAgc2hpcC5oaXRGbGFzaCA9IDAuMTQ7XG4gICAgICBpZiAoc2hpcC5ocCA8PSAwKSB7XG4gICAgICAgIHNoaXAuc3RhdGUgPSAnc2lua2luZyc7XG4gICAgICAgIHRoaXMuc2hpcHNSZXBlbGxlZCArPSAxO1xuICAgICAgICB0aGlzLmVtaXQoJ3NoaXBEZXN0cm95ZWQnLCBzaGlwKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMubGl2ZXMgPD0gMCkge1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICAgIHRoaXMuZW1pdCgnZ2FtZU92ZXInLCBmYWxzZSwgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlQ3VycmVudFdhdmUod2F2ZTogV2F2ZURlZik6IHZvaWQge1xuICAgIGNvbnN0IGNsZWFuRGVmZW5zZSA9IHRoaXMubGl2ZXMgPj0gdGhpcy53YXZlU3RhcnRMaXZlcztcbiAgICBjb25zdCBlYXJuZWRNZWRhbCA9IGNsZWFuRGVmZW5zZSB8fCB3YXZlLndhdmVOdW1iZXIgJSAyID09PSAwO1xuICAgIGNvbnN0IGJvbnVzU3RvbmUgPSAzNSArIHdhdmUud2F2ZU51bWJlciAqIDg7XG5cbiAgICB0aGlzLnN0b25lID0gTWF0aC5taW4oOTk5LCB0aGlzLnN0b25lICsgYm9udXNTdG9uZSk7XG4gICAgdGhpcy5zY29yZSArPSAxODAgKyAoY2xlYW5EZWZlbnNlID8gMTAwIDogMCk7XG4gICAgaWYgKGVhcm5lZE1lZGFsKSB7XG4gICAgICB0aGlzLm1lZGFscyArPSAxO1xuICAgICAgdGhpcy50b3RhbE1lZGFsc0Vhcm5lZCArPSAxO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnd2F2ZUNsZWFyZWQnLCB3YXZlLCBib251c1N0b25lLCBlYXJuZWRNZWRhbCk7XG5cbiAgICBpZiAodGhpcy53YXZlSW5kZXggPj0gV0FWRVMubGVuZ3RoIC0gMSkge1xuICAgICAgLy8gQ2FtcGFpZ24gVmljdG9yeSAoMTI4MSBLb2FuIEdyZWF0IEZsZWV0IHJlcGVsbGVkISlcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5zY29yZSArPSB0aGlzLmxpdmVzICogNSArIHRoaXMuZ2V0VG90YWxXYWxsc0J1aWx0KCkgKiAyNTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICB0aGlzLmVtaXQoJ2dhbWVPdmVyJywgdHJ1ZSwgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIHRvIG5leHQgeWVhcidzIGJ1aWxkIHBoYXNlXG4gICAgdGhpcy53YXZlSW5kZXggKz0gMTtcbiAgICBjb25zdCBuZXh0V2F2ZSA9IHRoaXMuZ2V0Q3VycmVudFdhdmUoKTtcbiAgICB0aGlzLnllYXIgPSBuZXh0V2F2ZS55ZWFyO1xuICAgIHRoaXMucGhhc2UgPSAnYnVpbGQnO1xuICAgIHRoaXMucGhhc2VUaW1lciA9IEJVSUxEX1BIQVNFX0RVUkFUSU9OO1xuICAgIHRoaXMucmVmcmVzaEluY29taW5nVGhyZWF0TWFya2VycygpO1xuXG4gICAgaWYgKGVhcm5lZE1lZGFsICYmICF0aGlzLnNlZW5Qb3B1cHMuaGFzKCdhcm1vcnlfdW5sb2NrJykpIHtcbiAgICAgIHRoaXMudHJpZ2dlckVkdVBvcHVwKCdhcm1vcnlfdW5sb2NrJyk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgY29uc3Qgd2FsbHNCdWlsdCA9IHRoaXMuZ2V0VG90YWxXYWxsc0J1aWx0KCk7XG4gICAgY29uc3Qgc2VjdG9yc0ZvcnRpZmllZCA9IFNFQ1RPUlMuZmlsdGVyKChzKSA9PiB0aGlzLnNlY3RvcnNbcy5pZF0uZm9ydGlmaWVkKS5sZW5ndGg7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGxpdmVzOiB0aGlzLmxpdmVzLFxuICAgICAgeWVhcjogdGhpcy55ZWFyLFxuICAgICAgd2F2ZTogdGhpcy53YXZlSW5kZXggKyAxLFxuICAgICAgdG90YWxXYXZlczogV0FWRVMubGVuZ3RoLFxuICAgICAgcGhhc2U6IHRoaXMucGhhc2UsXG4gICAgICBwaGFzZVRpbWVyOiBNYXRoLm1heCgwLCBNYXRoLmNlaWwodGhpcy5waGFzZVRpbWVyKSksXG4gICAgICBzdG9uZTogTWF0aC5mbG9vcih0aGlzLnN0b25lKSxcbiAgICAgIHN0b25lSW5jb21lOiB0aGlzLnN0b25lSW5jb21lLFxuICAgICAgc3RvbmVVcGtlZXA6IHRoaXMuc3RvbmVVcGtlZXAsXG4gICAgICBuZXRTdG9uZVJhdGU6IHRoaXMubmV0U3RvbmVSYXRlLFxuICAgICAgcGF0cm9sQ292ZXJhZ2U6IHRoaXMucGF0cm9sQ292ZXJhZ2UsXG4gICAgICBtZWRhbHM6IHRoaXMubWVkYWxzLFxuICAgICAgdG90YWxNZWRhbHNFYXJuZWQ6IHRoaXMudG90YWxNZWRhbHNFYXJuZWQsXG4gICAgICB0aWRlOiB0aGlzLnRpZGUsXG4gICAgICB0aWRlVGltZXI6IE1hdGgubWF4KDAsIE1hdGguY2VpbCh0aGlzLnRpZGVUaW1lcikpLFxuICAgICAgd2FsbHNCdWlsdCxcbiAgICAgIHRvdGFsQmVhY2hlczogdGhpcy5nZXRUb3RhbEJlYWNoZXMoKSxcbiAgICAgIHNlY3RvcnNGb3J0aWZpZWQsXG4gICAgICBzaGlwc1JlcGVsbGVkOiB0aGlzLnNoaXBzUmVwZWxsZWQsXG4gICAgICBhY3RpdmVTaGlwczogdGhpcy5zaGlwcy5sZW5ndGgsXG4gICAgICBzZWxlY3RlZFRvb2w6IHRoaXMuc2VsZWN0ZWRUb29sLFxuICAgICAgc2VsZWN0ZWRDbGFuSWQ6IHRoaXMuc2VsZWN0ZWRDbGFuSWQsXG4gICAgICB0dXRvcmlhbEFjdGl2ZTogdGhpcy50dXRvcmlhbEFjdGl2ZSxcbiAgICAgIHR1dG9yaWFsU3RlcEluZGV4OiB0aGlzLnR1dG9yaWFsU3RlcEluZGV4LFxuICAgICAgdXBncmFkZXM6IHsgLi4udGhpcy51cGdyYWRlcyB9LFxuICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBzZWN0b3I6IHRoaXMuYWN0aXZlU2VjdG9yLFxuICAgICAgICB3YWxsc0J1aWx0LFxuICAgICAgICBtZWRhbHM6IHRoaXMubWVkYWxzLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRUdXRvcmlhbFN0ZXAoKSB7XG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsQWN0aXZlKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gVFVUT1JJQUxfU1RFUFNbdGhpcy50dXRvcmlhbFN0ZXBJbmRleF0gPz8gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyBlbWl0U3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQ0xBTlMsIEdSSURfQ09MUywgR1JJRF9ST1dTLCBTRUNUT1JTIH0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuaW1wb3J0IHR5cGUgeyBIYWthdGFTaW11bGF0aW9uIH0gZnJvbSAnLi4vZ2FtZS9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi4vYXVkaW8vc291bmRNYW5hZ2VyJztcbmltcG9ydCB0eXBlIHsgQ2xhbklkLCBGbGVldFNoaXAsIEdyaWRUaWxlLCBTZWN0b3JJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFNoaXBWaXN1YWwge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIGhwQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGhwRmlsbDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbn1cblxuaW50ZXJmYWNlIFN1cHBseUNhcnRWaXN1YWwge1xuICBkb3Q6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhYmVsPzogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGZyb21YOiBudW1iZXI7XG4gIGZyb21ZOiBudW1iZXI7XG4gIHRvWDogbnVtYmVyO1xuICB0b1k6IG51bWJlcjtcbiAgdDogbnVtYmVyO1xuICBkdXJhdGlvbjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQXJyb3dWaXN1YWwge1xuICBsaW5lOiBQaGFzZXIuR2FtZU9iamVjdHMuTGluZTtcbiAgZnJvbVg6IG51bWJlcjtcbiAgZnJvbVk6IG51bWJlcjtcbiAgdG9YOiBudW1iZXI7XG4gIHRvWTogbnVtYmVyO1xuICB0OiBudW1iZXI7XG4gIGR1cmF0aW9uOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBIYWthdGFNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogSGFrYXRhU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBzb3VuZE1nciE6IFNvdW5kTWFuYWdlcjtcblxuICAvLyBMYXlvdXQgZ2VvbWV0cnlcbiAgcHJpdmF0ZSBib2FyZFggPSAwO1xuICBwcml2YXRlIGJvYXJkWSA9IDA7XG4gIHByaXZhdGUgdGlsZVNpemUgPSA1NjtcbiAgcHJpdmF0ZSBib2FyZFcgPSAwO1xuICBwcml2YXRlIGJvYXJkSCA9IDA7XG5cbiAgLy8gU2NlbmUgbGF5ZXJzXG4gIHByaXZhdGUgYmdTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgbWFwR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2F2ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdhbGxDb25uZWN0b3JHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBoaWdobGlnaHRHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIHdhbGxTcHJpdGVzID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU+KCk7XG4gIHByaXZhdGUgd2FsbEhwQmFycyA9IG5ldyBNYXA8c3RyaW5nLCB7IGJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlOyBmaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlIH0+KCk7XG4gIHByaXZhdGUgcXVhcnJ5U3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgcXVhcnJ5UmVhZHlSaW5ncyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuQXJjPigpO1xuICBwcml2YXRlIHNlY3RvckxhYmVscyA9IG5ldyBNYXA8U2VjdG9ySWQsIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0PigpO1xuICBwcml2YXRlIHNlY3Rvck1lZGFscyA9IG5ldyBNYXA8U2VjdG9ySWQsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBjbGFuU3ByaXRlcyA9IG5ldyBNYXA8Q2xhbklkLCBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlPigpO1xuICBwcml2YXRlIHNoaXBWaXN1YWxzID0gbmV3IE1hcDxudW1iZXIsIFNoaXBWaXN1YWw+KCk7XG5cbiAgcHJpdmF0ZSBjYXJ0czogU3VwcGx5Q2FydFZpc3VhbFtdID0gW107XG4gIHByaXZhdGUgYXJyb3dzOiBBcnJvd1Zpc3VhbFtdID0gW107XG4gIHByaXZhdGUgaG92ZXJUaWxlOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIHNpbVVuc3Vic2NyaWJlcnM6IEFycmF5PCgpID0+IHZvaWQ+ID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdIYWthdGFNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZENvbnRleHQoc2ltOiBIYWthdGFTaW11bGF0aW9uLCBzb3VuZE1ncjogU291bmRNYW5hZ2VyKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5zb3VuZE1nciA9IHNvdW5kTWdyO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdoYWthdGFfc2Nyb2xsX2JnJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnaGFrYXRhX3Njcm9sbF9iZycsICdhc3NldHMvYmFja2dyb3VuZHMvaGFrYXRhX3Njcm9sbF9iZy5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnc3RvbmVfd2FsbF9zdGF0ZXMnKSkge1xuICAgICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdzdG9uZV93YWxsX3N0YXRlcycsICdhc3NldHMvc3ByaXRlcy9zdG9uZV93YWxsX3N0YXRlc180eDEucG5nJywge1xuICAgICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygncXVhcnJ5X25vZGUnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdxdWFycnlfbm9kZScsICdhc3NldHMvc3ByaXRlcy9xdWFycnlfbm9kZS5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnZmxlZXRfc2hpcCcpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ZsZWV0X3NoaXAnLCAnYXNzZXRzL3Nwcml0ZXMvZmxlZXRfc2hpcC5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnY2xhbl9tb25fY3Jlc3RzJykpIHtcbiAgICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnY2xhbl9tb25fY3Jlc3RzJywgJ2Fzc2V0cy9zcHJpdGVzL2NsYW5fbW9uX2NyZXN0c180eDEucG5nJywge1xuICAgICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnZGVmZW5zZV9tZWRhbCcpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2RlZmVuc2VfbWVkYWwnLCAnYXNzZXRzL3Nwcml0ZXMvZGVmZW5zZV9tZWRhbC5wbmcnKTtcbiAgICB9XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy53YWxsU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMud2FsbEhwQmFycy5jbGVhcigpO1xuICAgIHRoaXMucXVhcnJ5U3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMucXVhcnJ5UmVhZHlSaW5ncy5jbGVhcigpO1xuICAgIHRoaXMuc2VjdG9yTGFiZWxzLmNsZWFyKCk7XG4gICAgdGhpcy5zZWN0b3JNZWRhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmNsYW5TcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5zaGlwVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuY2FydHMgPSBbXTtcbiAgICB0aGlzLmFycm93cyA9IFtdO1xuICAgIHRoaXMuYW5pbVRpbWUgPSAwO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCB3YXNoaSBzY3JvbGxcbiAgICB0aGlzLmJnU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2hha2F0YV9zY3JvbGxfYmcnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gTGF5ZXJlZCBzY3JvbGwtbWFwIGdyYXBoaWNzXG4gICAgdGhpcy5tYXBHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy53YXZlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMpO1xuICAgIHRoaXMud2FsbENvbm5lY3RvckdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcbiAgICB0aGlzLmhpZ2hsaWdodEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg4KTtcblxuICAgIC8vIDMuIENyZWF0ZSBzdGF0aWMgUXVhcnJ5IHNwcml0ZXMgJiBTZWN0b3IgbGFiZWxzXG4gICAgZm9yIChjb25zdCBzZWMgb2YgU0VDVE9SUykge1xuICAgICAgY29uc3QgcUtleSA9IGAke3NlYy5xdWFycnlDb2x9LCR7c2VjLnF1YXJyeVJvd31gO1xuICAgICAgY29uc3QgcmluZyA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoMCwgMCwgMjAsIDB4ZDRhNDQyLCAwLjE4KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHhiODg2MjgsIDAuODUpXG4gICAgICAgIC5zZXREZXB0aCg1KTtcbiAgICAgIHRoaXMucXVhcnJ5UmVhZHlSaW5ncy5zZXQocUtleSwgcmluZyk7XG5cbiAgICAgIGNvbnN0IHFTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncXVhcnJ5X25vZGUnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDYpO1xuICAgICAgdGhpcy5xdWFycnlTcHJpdGVzLnNldChxS2V5LCBxU3ByaXRlKTtcblxuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBzZWMubmFtZS50b1VwcGVyQ2FzZSgpLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMmIyMTE4JyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI0NywgMjM5LCAyMjIsIDAuODYpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDcsIHk6IDMgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldERlcHRoKDE0KTtcbiAgICAgIHRoaXMuc2VjdG9yTGFiZWxzLnNldChzZWMuaWQsIGxhYmVsKTtcblxuICAgICAgY29uc3QgbWVkYWxJbWcgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoMCwgMCwgJ2RlZmVuc2VfbWVkYWwnKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAuc2V0RGVwdGgoMTUpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHRoaXMuc2VjdG9yTWVkYWxzLnNldChzZWMuaWQsIG1lZGFsSW1nKTtcbiAgICB9XG5cbiAgICAvLyA0LiBDcmVhdGUgQ2xhbiBNb24gc3ByaXRlcyAoc2hvd24gd2hlbiBhc3NpZ25lZCB0byBhIHNlY3RvcilcbiAgICBmb3IgKGNvbnN0IGNsYW4gb2YgQ0xBTlMpIHtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5zcHJpdGUoMCwgMCwgJ2NsYW5fbW9uX2NyZXN0cycsIGNsYW4ubW9uRnJhbWUpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMylcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy5jbGFuU3ByaXRlcy5zZXQoY2xhbi5pZCwgc3ByaXRlKTtcbiAgICB9XG5cbiAgICAvLyA1LiBCaW5kIHNpbXVsYXRpb24gZXZlbnRzXG4gICAgdGhpcy5iaW5kU2ltRXZlbnRzKCk7XG5cbiAgICAvLyA2LiBQb2ludGVyIGludGVyYWN0aW9uICh3b3JrcyBpZGVudGljYWxseSBmb3IgbW91c2UgJiB0b3VjaClcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5ob3ZlclRpbGUgPSB0aGlzLnNjcmVlblRvR3JpZChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgY2VsbCA9IHRoaXMuc2NyZWVuVG9HcmlkKHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgIGlmIChjZWxsKSB7XG4gICAgICAgIHRoaXMuc2ltLmludGVyYWN0VGlsZShjZWxsLmNvbCwgY2VsbC5yb3cpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gNy4gSW5pdGlhbCBsYXlvdXQgKyByZXNpemUgbGlzdGVuZXJcbiAgICB0aGlzLmxheW91dEJvYXJkKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICBjb25zdCBvblJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRCb2FyZChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICAgIGZvciAoY29uc3QgdW5zdWIgb2YgdGhpcy5zaW1VbnN1YnNjcmliZXJzKSB1bnN1YigpO1xuICAgICAgdGhpcy5zaW1VbnN1YnNjcmliZXJzID0gW107XG4gICAgfSk7XG5cbiAgICAvLyBTeW5jIGFueSBleGlzdGluZyBzdGF0ZSAoZS5nLiBvbiByZXN0YXJ0KVxuICAgIHRoaXMuc3luY0FsbFdhbGxzKCk7XG4gICAgdGhpcy5zeW5jQ2xhblBvc2l0aW9ucygpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU2ltRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IG9uVGlsZUNoYW5nZWQgPSAodGlsZTogR3JpZFRpbGUsIHJlYXNvbjogJ2J1aWxkJyB8ICdyZXBhaXInIHwgJ2RhbWFnZScgfCAnZGVzdHJveScgfCAndXBncmFkZScpID0+IHtcbiAgICAgIHRoaXMuc3luY1dhbGxBdCh0aWxlKTtcbiAgICAgIHRoaXMucmVkcmF3V2FsbENvbm5lY3RvcnMoKTtcbiAgICAgIGlmIChyZWFzb24gPT09ICdidWlsZCcgfHwgcmVhc29uID09PSAncmVwYWlyJykge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXlTdG9uZVBsYWNlKCk7XG4gICAgICAgIHRoaXMuc3Bhd25CdWlsZER1c3QodGlsZS5jb2wsIHRpbGUucm93KTtcbiAgICAgIH0gZWxzZSBpZiAocmVhc29uID09PSAnZGVzdHJveScpIHtcbiAgICAgICAgdGhpcy5zb3VuZE1nci5wbGF5SW1wYWN0KCk7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDE0MCwgMC4wMDQpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICBjb25zdCBvbkNsYW5Nb3ZlZCA9ICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheUNsYW5Bc3NpZ24oKTtcbiAgICAgIHRoaXMuc3luY0NsYW5Qb3NpdGlvbnMoKTtcbiAgICB9O1xuXG4gICAgY29uc3Qgb25XYXZlU3RhcnRlZCA9ICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheVdhdmVBbGVydCgpO1xuICAgIH07XG5cbiAgICBjb25zdCBvbldhdmVDbGVhcmVkID0gKF93OiB1bmtub3duLCBfYjogbnVtYmVyLCBlYXJuZWRNZWRhbDogYm9vbGVhbikgPT4ge1xuICAgICAgaWYgKGVhcm5lZE1lZGFsKSB7XG4gICAgICAgIHRoaXMuc291bmRNZ3IucGxheU1lZGFsKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXlDbGFuQXNzaWduKCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIGNvbnN0IG9uU2hpcFNwYXduZWQgPSAoc2hpcDogRmxlZXRTaGlwKSA9PiB7XG4gICAgICB0aGlzLmNyZWF0ZVNoaXBWaXN1YWwoc2hpcCk7XG4gICAgfTtcblxuICAgIGNvbnN0IG9uU2hpcERlc3Ryb3llZCA9IChzaGlwOiBGbGVldFNoaXApID0+IHtcbiAgICAgIHRoaXMuZGVzdHJveVNoaXBWaXN1YWwoc2hpcCk7XG4gICAgICB0aGlzLnNwYXduU3BsYXNoKHNoaXAueCwgc2hpcC55LCAweDNiNmU4Yyk7XG4gICAgfTtcblxuICAgIGNvbnN0IG9uU2hpcEltcGFjdCA9IChzaGlwOiBGbGVldFNoaXAsIGhpdFdhbGw6IGJvb2xlYW4sIHRpbGU6IEdyaWRUaWxlKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXlJbXBhY3QoKTtcbiAgICAgIHRoaXMuc3Bhd25TcGxhc2godGlsZS5jb2wsIHRpbGUucm93LCBoaXRXYWxsID8gMHhjMmIyOTggOiAweGMwMzkyYik7XG4gICAgICBpZiAoIWhpdFdhbGwpIHtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTEwLCAwLjAwMyk7XG4gICAgICB9XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnNoaXBWaXN1YWxzLmdldChzaGlwLmlkKTtcbiAgICAgIGlmICh2aXMpIHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiB2aXMuc3ByaXRlLFxuICAgICAgICAgIHk6IHZpcy5zcHJpdGUueSAtIDYsXG4gICAgICAgICAgZHVyYXRpb246IDkwLFxuICAgICAgICAgIHlveW86IHRydWUsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH07XG5cbiAgICBjb25zdCBvbkFycm93RmlyZWQgPSAoZnJvbUNvbDogbnVtYmVyLCBmcm9tUm93OiBudW1iZXIsIHNoaXA6IEZsZWV0U2hpcCwgY2xhbklkOiBDbGFuSWQpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheUFycm93KCk7XG4gICAgICBjb25zdCBmcm9tID0gdGhpcy5ncmlkVG9TY3JlZW4oZnJvbUNvbCwgZnJvbVJvdyk7XG4gICAgICBjb25zdCB0byA9IHRoaXMuZ3JpZFRvU2NyZWVuKHNoaXAueCwgc2hpcC55KTtcbiAgICAgIGNvbnN0IGNsYW4gPSBDTEFOUy5maW5kKChjKSA9PiBjLmlkID09PSBjbGFuSWQpO1xuICAgICAgY29uc3QgY29sb3IgPSBjbGFuID8gY2xhbi5hY2NlbnRIZXggOiAweDJiMjExODtcbiAgICAgIGNvbnN0IGxpbmUgPSB0aGlzLmFkZC5saW5lKDAsIDAsIGZyb20ueCwgZnJvbS55LCBmcm9tLngsIGZyb20ueSwgY29sb3IsIDAuOTIpLnNldExpbmVXaWR0aCgyLjUpLnNldERlcHRoKDE2KTtcbiAgICAgIHRoaXMuYXJyb3dzLnB1c2goe1xuICAgICAgICBsaW5lLFxuICAgICAgICBmcm9tWDogZnJvbS54LFxuICAgICAgICBmcm9tWTogZnJvbS55LFxuICAgICAgICB0b1g6IHRvLngsXG4gICAgICAgIHRvWTogdG8ueSxcbiAgICAgICAgdDogMCxcbiAgICAgICAgZHVyYXRpb246IDAuMjIsXG4gICAgICB9KTtcbiAgICB9O1xuXG4gICAgY29uc3Qgb25DYXJ0RGlzcGF0Y2hlZCA9IChmcm9tQ29sOiBudW1iZXIsIGZyb21Sb3c6IG51bWJlciwgdG9Db2w6IG51bWJlciwgdG9Sb3c6IG51bWJlciwgYW1vdW50OiBudW1iZXIpID0+IHtcbiAgICAgIGNvbnN0IGZyb20gPSB0aGlzLmdyaWRUb1NjcmVlbihmcm9tQ29sLCBmcm9tUm93KTtcbiAgICAgIGNvbnN0IHRvID0gdGhpcy5ncmlkVG9TY3JlZW4odG9Db2wsIHRvUm93KTtcbiAgICAgIGNvbnN0IGRvdCA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoZnJvbS54LCBmcm9tLnksIGFtb3VudCA+IDAgPyA2IDogNCwgYW1vdW50ID4gMCA/IDB4ZDQ5YjJhIDogMHg4YTc5NjIsIDAuOTUpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIDB4MmIyMTE4LCAwLjkpXG4gICAgICAgIC5zZXREZXB0aCgxMik7XG4gICAgICBsZXQgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0IHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKGFtb3VudCA+IDApIHtcbiAgICAgICAgdGhpcy5zb3VuZE1nci5wbGF5U3RvbmVQbGFjZSgpO1xuICAgICAgICBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoZnJvbS54LCBmcm9tLnkgLSAxNCwgYCske2Ftb3VudH1gLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGVjdHJhbFwiLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgICBjb2xvcjogJyM2ZTQ3MTAnLFxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDksMjQxLDIyMiwwLjkpJyxcbiAgICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMTcpO1xuICAgICAgfVxuICAgICAgdGhpcy5jYXJ0cy5wdXNoKHtcbiAgICAgICAgZG90LFxuICAgICAgICBsYWJlbCxcbiAgICAgICAgZnJvbVg6IGZyb20ueCxcbiAgICAgICAgZnJvbVk6IGZyb20ueSxcbiAgICAgICAgdG9YOiB0by54LFxuICAgICAgICB0b1k6IHRvLnksXG4gICAgICAgIHQ6IDAsXG4gICAgICAgIGR1cmF0aW9uOiAwLjk1LFxuICAgICAgfSk7XG4gICAgfTtcblxuICAgIGNvbnN0IG9uVGlkZUNoYW5nZWQgPSAodGlkZTogc3RyaW5nKSA9PiB7XG4gICAgICBpZiAodGlkZSA9PT0gJ3JvdWdoJykge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXlSb3VnaFRpZGUoKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgY29uc3Qgb25TZWN0b3JGb3J0aWZpZWQgPSAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXlNZWRhbCgpO1xuICAgICAgdGhpcy5zeW5jU2VjdG9yTWVkYWxzKCk7XG4gICAgfTtcblxuICAgIGNvbnN0IG9uU3RhdGVDaGFuZ2VkID0gKCkgPT4ge1xuICAgICAgdGhpcy5zeW5jU2VjdG9yTWVkYWxzKCk7XG4gICAgICB0aGlzLnN5bmNDbGFuUG9zaXRpb25zKCk7XG4gICAgICAvLyBJZiBjYW1wYWlnbiB3YXMgcmVzZXQsIGNsZWFuIHVwIHZpc3VhbHMgY2xlYW5seVxuICAgICAgaWYgKHRoaXMuc2ltLnNoaXBzLmxlbmd0aCA9PT0gMCAmJiB0aGlzLnNoaXBWaXN1YWxzLnNpemUgPiAwKSB7XG4gICAgICAgIGZvciAoY29uc3QgWywgdmlzXSBvZiB0aGlzLnNoaXBWaXN1YWxzKSB7XG4gICAgICAgICAgdmlzLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgICAgdmlzLmhwQmcuZGVzdHJveSgpO1xuICAgICAgICAgIHZpcy5ocEZpbGwuZGVzdHJveSgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2hpcFZpc3VhbHMuY2xlYXIoKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNpbS5nZXRUb3RhbFdhbGxzQnVpbHQoKSA9PT0gMCAmJiB0aGlzLndhbGxTcHJpdGVzLnNpemUgPiAwKSB7XG4gICAgICAgIHRoaXMuc3luY0FsbFdhbGxzKCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIHRoaXMuc2ltLm9uKCd0aWxlQ2hhbmdlZCcsIG9uVGlsZUNoYW5nZWQpO1xuICAgIHRoaXMuc2ltLm9uKCdjbGFuTW92ZWQnLCBvbkNsYW5Nb3ZlZCk7XG4gICAgdGhpcy5zaW0ub24oJ3dhdmVTdGFydGVkJywgb25XYXZlU3RhcnRlZCk7XG4gICAgdGhpcy5zaW0ub24oJ3dhdmVDbGVhcmVkJywgb25XYXZlQ2xlYXJlZCk7XG4gICAgdGhpcy5zaW0ub24oJ3NoaXBTcGF3bmVkJywgb25TaGlwU3Bhd25lZCk7XG4gICAgdGhpcy5zaW0ub24oJ3NoaXBEZXN0cm95ZWQnLCBvblNoaXBEZXN0cm95ZWQpO1xuICAgIHRoaXMuc2ltLm9uKCdzaGlwSW1wYWN0Jywgb25TaGlwSW1wYWN0KTtcbiAgICB0aGlzLnNpbS5vbignYXJyb3dGaXJlZCcsIG9uQXJyb3dGaXJlZCk7XG4gICAgdGhpcy5zaW0ub24oJ2NhcnREaXNwYXRjaGVkJywgb25DYXJ0RGlzcGF0Y2hlZCk7XG4gICAgdGhpcy5zaW0ub24oJ3RpZGVDaGFuZ2VkJywgb25UaWRlQ2hhbmdlZCk7XG4gICAgdGhpcy5zaW0ub24oJ3NlY3RvckZvcnRpZmllZCcsIG9uU2VjdG9yRm9ydGlmaWVkKTtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgb25TdGF0ZUNoYW5nZWQpO1xuXG4gICAgdGhpcy5zaW1VbnN1YnNjcmliZXJzLnB1c2goXG4gICAgICAoKSA9PiB0aGlzLnNpbS5vZmYoJ3RpbGVDaGFuZ2VkJywgb25UaWxlQ2hhbmdlZCksXG4gICAgICAoKSA9PiB0aGlzLnNpbS5vZmYoJ2NsYW5Nb3ZlZCcsIG9uQ2xhbk1vdmVkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignd2F2ZVN0YXJ0ZWQnLCBvbldhdmVTdGFydGVkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignd2F2ZUNsZWFyZWQnLCBvbldhdmVDbGVhcmVkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignc2hpcFNwYXduZWQnLCBvblNoaXBTcGF3bmVkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignc2hpcERlc3Ryb3llZCcsIG9uU2hpcERlc3Ryb3llZCksXG4gICAgICAoKSA9PiB0aGlzLnNpbS5vZmYoJ3NoaXBJbXBhY3QnLCBvblNoaXBJbXBhY3QpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdhcnJvd0ZpcmVkJywgb25BcnJvd0ZpcmVkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignY2FydERpc3BhdGNoZWQnLCBvbkNhcnREaXNwYXRjaGVkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZigndGlkZUNoYW5nZWQnLCBvblRpZGVDaGFuZ2VkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignc2VjdG9yRm9ydGlmaWVkJywgb25TZWN0b3JGb3J0aWZpZWQpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdzdGF0ZUNoYW5nZWQnLCBvblN0YXRlQ2hhbmdlZClcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRCb2FyZCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gQ292ZXIgdmlld3BvcnQgd2l0aCBwYXJjaG1lbnQgYmFja2Ryb3BcbiAgICBpZiAodGhpcy5iZ1Nwcml0ZSkge1xuICAgICAgdGhpcy5iZ1Nwcml0ZS5zZXRQb3NpdGlvbih2aWV3VyAvIDIsIHZpZXdIIC8gMik7XG4gICAgICBjb25zdCBzY2FsZVggPSB2aWV3VyAvIDIwNDg7XG4gICAgICBjb25zdCBzY2FsZVkgPSB2aWV3SCAvIDEwMjQ7XG4gICAgICB0aGlzLmJnU3ByaXRlLnNldFNjYWxlKE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKSk7XG4gICAgfVxuXG4gICAgLy8gUmVzZXJ2ZSBjbGVhbiBzYWZlIG1hcmdpbnMgZm9yIHRvcCBIVUQgYmFyIGFuZCBib3R0b20gQ29tbWFuZCBEb2NrXG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IHZpZXdIID4gdmlld1c7XG4gICAgY29uc3QgaXNTaG9ydExhbmRzY2FwZSA9IHZpZXdIIDwgNDYwO1xuICAgIGNvbnN0IHRvcFNhZmUgPSBpc1Nob3J0TGFuZHNjYXBlID8gNTQgOiBpc1BvcnRyYWl0ID8gMTEyIDogNzY7XG4gICAgY29uc3QgYm90dG9tU2FmZSA9IGlzU2hvcnRMYW5kc2NhcGUgPyA3NCA6IGlzUG9ydHJhaXQgPyAxNjggOiAxMTQ7XG4gICAgY29uc3Qgc2lkZVNhZmUgPSBpc1BvcnRyYWl0ID8gMTAgOiAyNDtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDI0MCwgdmlld1cgLSBzaWRlU2FmZSAqIDIpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDE4MCwgdmlld0ggLSB0b3BTYWZlIC0gYm90dG9tU2FmZSk7XG5cbiAgICB0aGlzLnRpbGVTaXplID0gTWF0aC5mbG9vcihNYXRoLm1pbihhdmFpbFcgLyBHUklEX0NPTFMsIGF2YWlsSCAvIEdSSURfUk9XUykpO1xuICAgIHRoaXMuYm9hcmRXID0gdGhpcy50aWxlU2l6ZSAqIEdSSURfQ09MUztcbiAgICB0aGlzLmJvYXJkSCA9IHRoaXMudGlsZVNpemUgKiBHUklEX1JPV1M7XG4gICAgdGhpcy5ib2FyZFggPSBNYXRoLmZsb29yKCh2aWV3VyAtIHRoaXMuYm9hcmRXKSAvIDIpO1xuICAgIHRoaXMuYm9hcmRZID0gTWF0aC5mbG9vcih0b3BTYWZlICsgKGF2YWlsSCAtIHRoaXMuYm9hcmRIKSAvIDIpO1xuXG4gICAgdGhpcy5yZWRyYXdTdGF0aWNNYXAoKTtcbiAgICB0aGlzLnJlZHJhd1dhbGxDb25uZWN0b3JzKCk7XG4gICAgdGhpcy5yZXBvc2l0aW9uU3RhdGljT2JqZWN0cygpO1xuICAgIHRoaXMuc3luY0FsbFdhbGxzKCk7XG4gICAgdGhpcy5zeW5jQ2xhblBvc2l0aW9ucygpO1xuICAgIHRoaXMuc3luY1NlY3Rvck1lZGFscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBncmlkVG9TY3JlZW4oY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5ib2FyZFggKyAoY29sICsgMC41KSAqIHRoaXMudGlsZVNpemUsXG4gICAgICB5OiB0aGlzLmJvYXJkWSArIChyb3cgKyAwLjUpICogdGhpcy50aWxlU2l6ZSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzY3JlZW5Ub0dyaWQoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9IHwgbnVsbCB7XG4gICAgY29uc3QgY29sID0gTWF0aC5mbG9vcigoeCAtIHRoaXMuYm9hcmRYKSAvIHRoaXMudGlsZVNpemUpO1xuICAgIGNvbnN0IHJvdyA9IE1hdGguZmxvb3IoKHkgLSB0aGlzLmJvYXJkWSkgLyB0aGlzLnRpbGVTaXplKTtcbiAgICBpZiAoY29sIDwgMCB8fCBjb2wgPj0gR1JJRF9DT0xTIHx8IHJvdyA8IDAgfHwgcm93ID49IEdSSURfUk9XUykgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHsgY29sLCByb3cgfTtcbiAgfVxuXG4gIHByaXZhdGUgcmVkcmF3U3RhdGljTWFwKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLm1hcEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIE91dGVyIHNjcm9sbC1tYXAgaW5rIGZyYW1lXG4gICAgZy5maWxsU3R5bGUoMHhmNWVjZDcsIDAuNzIpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KHRoaXMuYm9hcmRYIC0gOCwgdGhpcy5ib2FyZFkgLSA4LCB0aGlzLmJvYXJkVyArIDE2LCB0aGlzLmJvYXJkSCArIDE2LCAxMCk7XG4gICAgZy5saW5lU3R5bGUoMi41LCAweDNiMmYyNCwgMC44NSk7XG4gICAgZy5zdHJva2VSb3VuZGVkUmVjdCh0aGlzLmJvYXJkWCAtIDgsIHRoaXMuYm9hcmRZIC0gOCwgdGhpcy5ib2FyZFcgKyAxNiwgdGhpcy5ib2FyZEggKyAxNiwgMTApO1xuXG4gICAgLy8gRHJhdyBlYWNoIHRpbGUgd2l0aCBKYXBhbmVzZSB3b29kYmxvY2sgLyBpbmstd2FzaCBzY3JvbGwgcGFsZXR0ZVxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdldFRpbGUoYywgcik7XG4gICAgICAgIGlmICghdGlsZSkgY29udGludWU7XG4gICAgICAgIGNvbnN0IHggPSB0aGlzLmJvYXJkWCArIGMgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgICBjb25zdCB5ID0gdGhpcy5ib2FyZFkgKyByICogdGhpcy50aWxlU2l6ZTtcblxuICAgICAgICBpZiAodGlsZS50ZXJyYWluID09PSAnc2VhJykge1xuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4NDY2ZDg3LCAwLjc4KTtcbiAgICAgICAgICBnLmZpbGxSZWN0KHgsIHksIHRoaXMudGlsZVNpemUsIHRoaXMudGlsZVNpemUpO1xuICAgICAgICB9IGVsc2UgaWYgKHRpbGUudGVycmFpbiA9PT0gJ3Nob2FsJykge1xuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4NmU5NWE4LCAwLjcyKTtcbiAgICAgICAgICBnLmZpbGxSZWN0KHgsIHksIHRoaXMudGlsZVNpemUsIHRoaXMudGlsZVNpemUpO1xuICAgICAgICB9IGVsc2UgaWYgKHRpbGUudGVycmFpbiA9PT0gJ2JlYWNoJykge1xuICAgICAgICAgIC8vIFdhcm0gc2FuZHkgY29hc3RhbCBsYW5kaW5nIHN0cmlwXG4gICAgICAgICAgZy5maWxsU3R5bGUoMHhlNmQzYTcsIDAuOTIpO1xuICAgICAgICAgIGcuZmlsbFJlY3QoeCwgeSwgdGhpcy50aWxlU2l6ZSwgdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgICAgLy8gU3VidGxlIHNob3JlbGluZSBmb2FtIGVkZ2Ugb24gdG9wIGJvcmRlclxuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4ZjdmMmU0LCAwLjY1KTtcbiAgICAgICAgICBnLmZpbGxSZWN0KHgsIHksIHRoaXMudGlsZVNpemUsIE1hdGgubWF4KDMsIHRoaXMudGlsZVNpemUgKiAwLjA4KSk7XG4gICAgICAgICAgLy8gQnVpbGRhYmxlIGJlYWNoIG91dGxpbmVcbiAgICAgICAgICBnLmxpbmVTdHlsZSgxLjIsIDB4OGY3NzU0LCAwLjU1KTtcbiAgICAgICAgICBnLnN0cm9rZVJlY3QoeCArIDIsIHkgKyAyLCB0aGlzLnRpbGVTaXplIC0gNCwgdGhpcy50aWxlU2l6ZSAtIDQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIElubGFuZCBwYXJjaG1lbnQgaGlsbHMgLyBwaW5lIHBsYWluc1xuICAgICAgICAgIGNvbnN0IHNoYWRlID0gKGMgKyByKSAlIDIgPT09IDAgPyAweGQ5Y2ZhOSA6IDB4ZDJjNzlmO1xuICAgICAgICAgIGcuZmlsbFN0eWxlKHNoYWRlLCAwLjc2KTtcbiAgICAgICAgICBnLmZpbGxSZWN0KHgsIHksIHRoaXMudGlsZVNpemUsIHRoaXMudGlsZVNpemUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIHNjcm9sbC1tYXAgZ3JpZCBsaW5lc1xuICAgIGcubGluZVN0eWxlKDEsIDB4M2IyZjI0LCAwLjE0KTtcbiAgICBmb3IgKGxldCBjID0gMDsgYyA8PSBHUklEX0NPTFM7IGMrKykge1xuICAgICAgY29uc3QgeCA9IHRoaXMuYm9hcmRYICsgYyAqIHRoaXMudGlsZVNpemU7XG4gICAgICBnLmxpbmVCZXR3ZWVuKHgsIHRoaXMuYm9hcmRZLCB4LCB0aGlzLmJvYXJkWSArIHRoaXMuYm9hcmRIKTtcbiAgICB9XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPD0gR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGNvbnN0IHkgPSB0aGlzLmJvYXJkWSArIHIgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgZy5saW5lQmV0d2Vlbih0aGlzLmJvYXJkWCwgeSwgdGhpcy5ib2FyZFggKyB0aGlzLmJvYXJkVywgeSk7XG4gICAgfVxuXG4gICAgLy8gU2VjdG9yIHZlcnRpY2FsIGJvdW5kYXJ5IGxpbmVzIChjcmlzcCBpbmsgZGl2aWRlcnMpXG4gICAgZy5saW5lU3R5bGUoMiwgMHgyYjIxMTgsIDAuNDIpO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgU0VDVE9SUy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgeCA9IHRoaXMuYm9hcmRYICsgU0VDVE9SU1tpXS5zdGFydENvbCAqIHRoaXMudGlsZVNpemU7XG4gICAgICBnLmxpbmVCZXR3ZWVuKHgsIHRoaXMuYm9hcmRZLCB4LCB0aGlzLmJvYXJkWSArIHRoaXMuYm9hcmRIKTtcbiAgICB9XG5cbiAgICAvLyBJbmxhbmQgc3VwcGx5IHJvYWRzIGNvbm5lY3RpbmcgZWFjaCBRdWFycnkgdG8gaXRzIGNvYXN0YWwgc2VjdG9yIGNlbnRlclxuICAgIGcubGluZVN0eWxlKDMsIDB4OWM4MjU5LCAwLjYpO1xuICAgIGZvciAoY29uc3Qgc2VjIG9mIFNFQ1RPUlMpIHtcbiAgICAgIGNvbnN0IHFQb3MgPSB0aGlzLmdyaWRUb1NjcmVlbihzZWMucXVhcnJ5Q29sLCBzZWMucXVhcnJ5Um93KTtcbiAgICAgIGNvbnN0IGJDb2wgPSBNYXRoLnJvdW5kKHNlYy5iYW5uZXJDb2wpO1xuICAgICAgY29uc3QgYlJvdyA9IHNlYy5iZWFjaFJvd3NbYkNvbF0gPz8gNTtcbiAgICAgIGNvbnN0IGJQb3MgPSB0aGlzLmdyaWRUb1NjcmVlbihiQ29sLCBiUm93KTtcbiAgICAgIGcubGluZUJldHdlZW4ocVBvcy54LCBxUG9zLnksIGJQb3MueCwgYlBvcy55KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd1dhbGxDb25uZWN0b3JzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLndhbGxDb25uZWN0b3JHcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICAvLyBEcmF3IHN0b25lIG1hc29ucnkgYnJpZGdlIGpvaW50cyBiZXR3ZWVuIGFkamFjZW50IGNvYXN0YWwgd2FsbCB0aWxlcyBzbyB0aGUgR2Vua28gQm9ydWkgcmVhZHMgYXMgb25lIGNvbnRpbnVvdXMgd2FsbFxuICAgIGNvbnN0IHRoaWNrbmVzcyA9IE1hdGgubWF4KDgsIHRoaXMudGlsZVNpemUgKiAwLjI0KTtcbiAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUyAtIDE7IGMrKykge1xuICAgICAgY29uc3Qgc2VjQSA9IHRoaXMuc2ltLmdldFNlY3RvckRlZkZvckNvbChjKTtcbiAgICAgIGNvbnN0IHNlY0IgPSB0aGlzLnNpbS5nZXRTZWN0b3JEZWZGb3JDb2woYyArIDEpO1xuICAgICAgY29uc3QgckEgPSBzZWNBLmJlYWNoUm93c1tjXTtcbiAgICAgIGNvbnN0IHJCID0gc2VjQi5iZWFjaFJvd3NbYyArIDFdO1xuICAgICAgaWYgKHJBID09PSB1bmRlZmluZWQgfHwgckIgPT09IHVuZGVmaW5lZCkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHRBID0gdGhpcy5zaW0uZ2V0VGlsZShjLCByQSk7XG4gICAgICBjb25zdCB0QiA9IHRoaXMuc2ltLmdldFRpbGUoYyArIDEsIHJCKTtcbiAgICAgIGlmICh0QT8uaGFzV2FsbCAmJiB0Qj8uaGFzV2FsbCkge1xuICAgICAgICBjb25zdCBwQSA9IHRoaXMuZ3JpZFRvU2NyZWVuKGMsIHJBKTtcbiAgICAgICAgY29uc3QgcEIgPSB0aGlzLmdyaWRUb1NjcmVlbihjICsgMSwgckIpO1xuICAgICAgICBnLmxpbmVTdHlsZSh0aGlja25lc3MgKyAzLCAweDNiMzEyOCwgMC45Mik7XG4gICAgICAgIGcubGluZUJldHdlZW4ocEEueCwgcEEueSwgcEIueCwgcEIueSk7XG4gICAgICAgIGcubGluZVN0eWxlKHRoaWNrbmVzcyAtIDIsIDB4YTg5ZjkxLCAwLjk1KTtcbiAgICAgICAgZy5saW5lQmV0d2VlbihwQS54LCBwQS55LCBwQi54LCBwQi55KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlcG9zaXRpb25TdGF0aWNPYmplY3RzKCk6IHZvaWQge1xuICAgIGNvbnN0IHF1YXJyeVNjYWxlID0gKHRoaXMudGlsZVNpemUgKiAxLjA4KSAvIDI1NjtcbiAgICBjb25zdCBtZWRhbFNjYWxlID0gKHRoaXMudGlsZVNpemUgKiAwLjU2KSAvIDI1NjtcbiAgICBjb25zdCBmb250U2l6ZSA9IE1hdGgubWF4KDExLCBNYXRoLm1pbigxNSwgTWF0aC5mbG9vcih0aGlzLnRpbGVTaXplICogMC4yNSkpKTtcblxuICAgIGZvciAoY29uc3Qgc2VjIG9mIFNFQ1RPUlMpIHtcbiAgICAgIGNvbnN0IHFLZXkgPSBgJHtzZWMucXVhcnJ5Q29sfSwke3NlYy5xdWFycnlSb3d9YDtcbiAgICAgIGNvbnN0IHFQb3MgPSB0aGlzLmdyaWRUb1NjcmVlbihzZWMucXVhcnJ5Q29sLCBzZWMucXVhcnJ5Um93KTtcbiAgICAgIGNvbnN0IHFTcHJpdGUgPSB0aGlzLnF1YXJyeVNwcml0ZXMuZ2V0KHFLZXkpO1xuICAgICAgaWYgKHFTcHJpdGUpIHtcbiAgICAgICAgcVNwcml0ZS5zZXRQb3NpdGlvbihxUG9zLngsIHFQb3MueSkuc2V0U2NhbGUocXVhcnJ5U2NhbGUpO1xuICAgICAgfVxuICAgICAgY29uc3QgcmluZyA9IHRoaXMucXVhcnJ5UmVhZHlSaW5ncy5nZXQocUtleSk7XG4gICAgICBpZiAocmluZykge1xuICAgICAgICByaW5nLnNldFBvc2l0aW9uKHFQb3MueCwgcVBvcy55KS5zZXRSYWRpdXModGhpcy50aWxlU2l6ZSAqIDAuNDgpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBsYWJlbFggPSB0aGlzLmJvYXJkWCArICgoc2VjLnN0YXJ0Q29sICsgc2VjLmVuZENvbCArIDEpIC8gMikgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgY29uc3QgbGFiZWxZID0gdGhpcy5ib2FyZFkgKyB0aGlzLmJvYXJkSCAtIE1hdGgubWF4KDE0LCB0aGlzLnRpbGVTaXplICogMC4zMik7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuc2VjdG9yTGFiZWxzLmdldChzZWMuaWQpO1xuICAgICAgaWYgKGxhYmVsKSB7XG4gICAgICAgIGxhYmVsLnNldFBvc2l0aW9uKGxhYmVsWCwgbGFiZWxZKS5zZXRGb250U2l6ZShgJHtmb250U2l6ZX1weGApO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBtZWRhbCA9IHRoaXMuc2VjdG9yTWVkYWxzLmdldChzZWMuaWQpO1xuICAgICAgaWYgKG1lZGFsICYmIGxhYmVsKSB7XG4gICAgICAgIG1lZGFsLnNldFBvc2l0aW9uKGxhYmVsWCArIGxhYmVsLndpZHRoICogMC41ICsgdGhpcy50aWxlU2l6ZSAqIDAuMjYsIGxhYmVsWSkuc2V0U2NhbGUobWVkYWxTY2FsZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQWxsV2FsbHMoKTogdm9pZCB7XG4gICAgLy8gQ2xlYXIgc3RhbGUgc3ByaXRlc1xuICAgIGZvciAoY29uc3QgWywgc3BdIG9mIHRoaXMud2FsbFNwcml0ZXMpIHNwLmRlc3Ryb3koKTtcbiAgICB0aGlzLndhbGxTcHJpdGVzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBbLCBiYXJdIG9mIHRoaXMud2FsbEhwQmFycykge1xuICAgICAgYmFyLmJnLmRlc3Ryb3koKTtcbiAgICAgIGJhci5maWxsLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy53YWxsSHBCYXJzLmNsZWFyKCk7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5nZXRUaWxlKGMsIHIpO1xuICAgICAgICBpZiAodGlsZT8uaGFzV2FsbCkge1xuICAgICAgICAgIHRoaXMuc3luY1dhbGxBdCh0aWxlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnJlZHJhd1dhbGxDb25uZWN0b3JzKCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNXYWxsQXQodGlsZTogR3JpZFRpbGUpOiB2b2lkIHtcbiAgICBjb25zdCBrZXkgPSBgJHt0aWxlLmNvbH0sJHt0aWxlLnJvd31gO1xuICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvU2NyZWVuKHRpbGUuY29sLCB0aWxlLnJvdyk7XG5cbiAgICBpZiAoIXRpbGUuaGFzV2FsbCkge1xuICAgICAgY29uc3QgZXhpc3RpbmcgPSB0aGlzLndhbGxTcHJpdGVzLmdldChrZXkpO1xuICAgICAgaWYgKGV4aXN0aW5nKSB7XG4gICAgICAgIGV4aXN0aW5nLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy53YWxsU3ByaXRlcy5kZWxldGUoa2V5KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGJhciA9IHRoaXMud2FsbEhwQmFycy5nZXQoa2V5KTtcbiAgICAgIGlmIChiYXIpIHtcbiAgICAgICAgYmFyLmJnLmRlc3Ryb3koKTtcbiAgICAgICAgYmFyLmZpbGwuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLndhbGxIcEJhcnMuZGVsZXRlKGtleSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgaHBSYXRpbyA9IHRpbGUud2FsbE1heEhwID4gMCA/IHRpbGUud2FsbEhwIC8gdGlsZS53YWxsTWF4SHAgOiAxO1xuICAgIC8vIEZyYW1lIDAgPSBpbnRhY3Qgc3RvbmUgd2FsbCwgRnJhbWUgMSA9IHVwZ3JhZGVkIHdhdGNodG93ZXIgd2FsbCwgRnJhbWUgMiA9IGNyYWNrZWQgZGFtYWdlZCB3YWxsXG4gICAgY29uc3QgZnJhbWUgPSBocFJhdGlvIDwgMC41ID8gMiA6IHRpbGUud2FsbExldmVsID49IDEgPyAxIDogMDtcbiAgICBjb25zdCBzY2FsZSA9ICh0aGlzLnRpbGVTaXplICogMS4wNikgLyAyNTY7XG5cbiAgICBsZXQgc3ByaXRlID0gdGhpcy53YWxsU3ByaXRlcy5nZXQoa2V5KTtcbiAgICBpZiAoIXNwcml0ZSkge1xuICAgICAgc3ByaXRlID0gdGhpcy5hZGQuc3ByaXRlKHBvcy54LCBwb3MueSwgJ3N0b25lX3dhbGxfc3RhdGVzJywgZnJhbWUpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoNyk7XG4gICAgICB0aGlzLndhbGxTcHJpdGVzLnNldChrZXksIHNwcml0ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNwcml0ZS5zZXRGcmFtZShmcmFtZSk7XG4gICAgfVxuICAgIHNwcml0ZS5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpLnNldFNjYWxlKHNjYWxlKTtcblxuICAgIC8vIFNob3cgbWluaSBIUCBiYXIgb25seSB3aGVuIGRhbWFnZWRcbiAgICBsZXQgYmFyID0gdGhpcy53YWxsSHBCYXJzLmdldChrZXkpO1xuICAgIGlmIChocFJhdGlvIDwgMC45OSkge1xuICAgICAgY29uc3QgYmFyVyA9IE1hdGgubWF4KDI0LCB0aGlzLnRpbGVTaXplICogMC43Mik7XG4gICAgICBjb25zdCBiYXJIID0gNTtcbiAgICAgIGNvbnN0IGJhclkgPSBwb3MueSArIHRoaXMudGlsZVNpemUgKiAwLjM0O1xuICAgICAgaWYgKCFiYXIpIHtcbiAgICAgICAgY29uc3QgYmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUocG9zLngsIGJhclksIGJhclcsIGJhckgsIDB4MmIyMTE4LCAwLjg1KS5zZXREZXB0aCgxMSk7XG4gICAgICAgIGNvbnN0IGZpbGwgPSB0aGlzLmFkZFxuICAgICAgICAgIC5yZWN0YW5nbGUocG9zLnggLSBiYXJXIC8gMiwgYmFyWSwgYmFyVyAqIGhwUmF0aW8sIGJhckggLSAyLCBocFJhdGlvIDwgMC40ID8gMHhjMDM5MmIgOiAweDU1OGIyZiwgMSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMTIpO1xuICAgICAgICBiYXIgPSB7IGJnLCBmaWxsIH07XG4gICAgICAgIHRoaXMud2FsbEhwQmFycy5zZXQoa2V5LCBiYXIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYmFyLmJnLnNldFBvc2l0aW9uKHBvcy54LCBiYXJZKS5zZXRTaXplKGJhclcsIGJhckgpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIGJhci5maWxsXG4gICAgICAgICAgLnNldFBvc2l0aW9uKHBvcy54IC0gYmFyVyAvIDIsIGJhclkpXG4gICAgICAgICAgLnNldFNpemUoTWF0aC5tYXgoMiwgYmFyVyAqIGhwUmF0aW8pLCBiYXJIIC0gMilcbiAgICAgICAgICAuc2V0RmlsbFN0eWxlKGhwUmF0aW8gPCAwLjQgPyAweGMwMzkyYiA6IDB4NTU4YjJmLCAxKVxuICAgICAgICAgIC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoYmFyKSB7XG4gICAgICBiYXIuYmcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICBiYXIuZmlsbC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNDbGFuUG9zaXRpb25zKCk6IHZvaWQge1xuICAgIGNvbnN0IG1vblNjYWxlID0gKHRoaXMudGlsZVNpemUgKiAwLjcyKSAvIDI1NjtcbiAgICBjb25zdCBwZXJTZWN0b3IgPSBuZXcgTWFwPFNlY3RvcklkLCBDbGFuSWRbXT4oKTtcblxuICAgIGZvciAoY29uc3QgY2xhbiBvZiBDTEFOUykge1xuICAgICAgY29uc3QgcnQgPSB0aGlzLnNpbS5jbGFuc1tjbGFuLmlkXTtcbiAgICAgIGlmIChydC5zZWN0b3JJZCkge1xuICAgICAgICBjb25zdCBhcnIgPSBwZXJTZWN0b3IuZ2V0KHJ0LnNlY3RvcklkKSA/PyBbXTtcbiAgICAgICAgYXJyLnB1c2goY2xhbi5pZCk7XG4gICAgICAgIHBlclNlY3Rvci5zZXQocnQuc2VjdG9ySWQsIGFycik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBjbGFuIG9mIENMQU5TKSB7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmNsYW5TcHJpdGVzLmdldChjbGFuLmlkKTtcbiAgICAgIGlmICghc3ByaXRlKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHJ0ID0gdGhpcy5zaW0uY2xhbnNbY2xhbi5pZF07XG4gICAgICBpZiAoIXJ0LnNlY3RvcklkKSB7XG4gICAgICAgIHNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHNlYyA9IHRoaXMuc2ltLmdldFNlY3RvckRlZihydC5zZWN0b3JJZCk7XG4gICAgICBjb25zdCBsaXN0ID0gcGVyU2VjdG9yLmdldChydC5zZWN0b3JJZCkgPz8gW2NsYW4uaWRdO1xuICAgICAgY29uc3QgaWR4ID0gbGlzdC5pbmRleE9mKGNsYW4uaWQpO1xuICAgICAgY29uc3Qgb2Zmc2V0Q29scyA9IChpZHggLSAobGlzdC5sZW5ndGggLSAxKSAvIDIpICogMC44NTtcbiAgICAgIGNvbnN0IGJhc2VDb2wgPSBzZWMuYmFubmVyQ29sICsgb2Zmc2V0Q29scztcbiAgICAgIGNvbnN0IGJlYWNoUm93ID0gc2VjLmJlYWNoUm93c1tNYXRoLnJvdW5kKHNlYy5iYW5uZXJDb2wpXSA/PyA1O1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9TY3JlZW4oYmFzZUNvbCwgYmVhY2hSb3cgKyAxLjA1KTtcblxuICAgICAgc3ByaXRlLnNldFZpc2libGUodHJ1ZSkuc2V0U2NhbGUobW9uU2NhbGUpLnNldEFscGhhKHJ0Lm1hcmNoVGltZXIgPiAwID8gMC42IDogMSk7XG4gICAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2Yoc3ByaXRlKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNwcml0ZSxcbiAgICAgICAgeDogcG9zLngsXG4gICAgICAgIHk6IHBvcy55LFxuICAgICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY1NlY3Rvck1lZGFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHNlYyBvZiBTRUNUT1JTKSB7XG4gICAgICBjb25zdCBtZWRhbCA9IHRoaXMuc2VjdG9yTWVkYWxzLmdldChzZWMuaWQpO1xuICAgICAgaWYgKG1lZGFsKSB7XG4gICAgICAgIG1lZGFsLnNldFZpc2libGUodGhpcy5zaW0uc2VjdG9yc1tzZWMuaWRdLmZvcnRpZmllZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVTaGlwVmlzdWFsKHNoaXA6IEZsZWV0U2hpcCk6IHZvaWQge1xuICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvU2NyZWVuKHNoaXAueCwgc2hpcC55KTtcbiAgICBjb25zdCBzY2FsZSA9ICh0aGlzLnRpbGVTaXplICogKHNoaXAuaXNIZWF2eSA/IDAuOTYgOiAwLjc4KSkgLyAyNTY7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuc3ByaXRlKHBvcy54LCBwb3MueSwgJ2ZsZWV0X3NoaXAnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldFNjYWxlKHNjYWxlKS5zZXREZXB0aCgxMCk7XG4gICAgY29uc3QgYmFyVyA9IE1hdGgubWF4KDI0LCB0aGlzLnRpbGVTaXplICogMC42NSk7XG4gICAgY29uc3QgaHBCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZShwb3MueCwgcG9zLnkgLSB0aGlzLnRpbGVTaXplICogMC40MiwgYmFyVywgNSwgMHgxZjE5MTQsIDAuODUpLnNldERlcHRoKDExKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBjb25zdCBocEZpbGwgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShwb3MueCAtIGJhclcgLyAyLCBwb3MueSAtIHRoaXMudGlsZVNpemUgKiAwLjQyLCBiYXJXLCAzLCAweGQ2NDUzOCwgMSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMC41KVxuICAgICAgLnNldERlcHRoKDEyKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMuc2hpcFZpc3VhbHMuc2V0KHNoaXAuaWQsIHsgc3ByaXRlLCBocEJnLCBocEZpbGwgfSk7XG4gIH1cblxuICBwcml2YXRlIGRlc3Ryb3lTaGlwVmlzdWFsKHNoaXA6IEZsZWV0U2hpcCk6IHZvaWQge1xuICAgIGNvbnN0IHZpcyA9IHRoaXMuc2hpcFZpc3VhbHMuZ2V0KHNoaXAuaWQpO1xuICAgIGlmICghdmlzKSByZXR1cm47XG4gICAgdmlzLmhwQmcuZGVzdHJveSgpO1xuICAgIHZpcy5ocEZpbGwuZGVzdHJveSgpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB2aXMuc3ByaXRlLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBzY2FsZTogdmlzLnNwcml0ZS5zY2FsZSAqIDAuNSxcbiAgICAgIGR1cmF0aW9uOiAyMjAsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB2aXMuc3ByaXRlLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgICB0aGlzLnNoaXBWaXN1YWxzLmRlbGV0ZShzaGlwLmlkKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25CdWlsZER1c3QoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9TY3JlZW4oY29sLCByb3cpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgICBjb25zdCBhbmcgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIDY7XG4gICAgICBjb25zdCBwID0gdGhpcy5hZGQuY2lyY2xlKHBvcy54LCBwb3MueSwgNCwgMHhlOGRjYzAsIDAuODUpLnNldERlcHRoKDE1KTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHAsXG4gICAgICAgIHg6IHBvcy54ICsgTWF0aC5jb3MoYW5nKSAqIHRoaXMudGlsZVNpemUgKiAwLjQyLFxuICAgICAgICB5OiBwb3MueSArIE1hdGguc2luKGFuZykgKiB0aGlzLnRpbGVTaXplICogMC40MixcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIHNjYWxlOiAwLjMsXG4gICAgICAgIGR1cmF0aW9uOiAzMjAsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHAuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blNwbGFzaChjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIGNvbG9yOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb1NjcmVlbihjb2wsIHJvdyk7XG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmNpcmNsZShwb3MueCwgcG9zLnksIDUsIGNvbG9yLCAwKS5zZXRTdHJva2VTdHlsZSgyLjUsIGNvbG9yLCAwLjkpLnNldERlcHRoKDE1KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcmluZyxcbiAgICAgIHJhZGl1czogdGhpcy50aWxlU2l6ZSAqIDAuNDgsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAzNjAsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaW5nLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIC8vIFN0ZXAgZGV0ZXJtaW5pc3RpYyBzaW11bGF0aW9uXG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG5cbiAgICAvLyBBbmltYXRlIHdhdmVzIChzdWJ0bGUgY2FsbSByaXBwbGVzIHZzIGRyYW1hdGljIFJvdWdoIFRpZGUgd2hpdGVjYXBzKVxuICAgIHRoaXMuZHJhd0FuaW1hdGVkV2F2ZXMoKTtcblxuICAgIC8vIERyYXcgaW50ZXJhY3RpdmUgaGlnaGxpZ2h0cywgdHV0b3JpYWwgc3BvdGxpZ2h0cyAmIHRocmVhdCBtYXJrZXJzXG4gICAgdGhpcy5kcmF3SGlnaGxpZ2h0cygpO1xuXG4gICAgLy8gVXBkYXRlIHF1YXJyeSByZWFkeSBwdWxzZSByaW5nc1xuICAgIGZvciAoY29uc3Qgc2VjIG9mIFNFQ1RPUlMpIHtcbiAgICAgIGNvbnN0IHFUaWxlID0gdGhpcy5zaW0uZ2V0VGlsZShzZWMucXVhcnJ5Q29sLCBzZWMucXVhcnJ5Um93KTtcbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLnF1YXJyeVJlYWR5UmluZ3MuZ2V0KGAke3NlYy5xdWFycnlDb2x9LCR7c2VjLnF1YXJyeVJvd31gKTtcbiAgICAgIGlmIChyaW5nICYmIHFUaWxlKSB7XG4gICAgICAgIGNvbnN0IHJlYWR5ID0gcVRpbGUucXVhcnJ5Qm9vc3RUaW1lciA8PSAwO1xuICAgICAgICByaW5nLnNldFZpc2libGUocmVhZHkpO1xuICAgICAgICBpZiAocmVhZHkpIHtcbiAgICAgICAgICBjb25zdCBwdWxzZSA9IDAuOTQgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMy41KSAqIDAuMDg7XG4gICAgICAgICAgcmluZy5zZXRTY2FsZShwdWxzZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTeW5jIGFjdGl2ZSBzaGlwc1xuICAgIGZvciAoY29uc3Qgc2hpcCBvZiB0aGlzLnNpbS5zaGlwcykge1xuICAgICAgbGV0IHZpcyA9IHRoaXMuc2hpcFZpc3VhbHMuZ2V0KHNoaXAuaWQpO1xuICAgICAgaWYgKCF2aXMpIHtcbiAgICAgICAgdGhpcy5jcmVhdGVTaGlwVmlzdWFsKHNoaXApO1xuICAgICAgICB2aXMgPSB0aGlzLnNoaXBWaXN1YWxzLmdldChzaGlwLmlkKTtcbiAgICAgIH1cbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9TY3JlZW4oc2hpcC54LCBzaGlwLnkpO1xuICAgICAgY29uc3Qgc3dheSA9IE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAodGhpcy5zaW0udGlkZSA9PT0gJ3JvdWdoJyA/IDYuNSA6IDMuMikgKyBzaGlwLmlkKSAqIDIuNTtcbiAgICAgIHZpcy5zcHJpdGUuc2V0UG9zaXRpb24ocG9zLnggKyBzd2F5LCBwb3MueSk7XG4gICAgICB2aXMuc3ByaXRlLnNldFJvdGF0aW9uKE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyLjUgKyBzaGlwLmlkKSAqICh0aGlzLnNpbS50aWRlID09PSAncm91Z2gnID8gMC4xNCA6IDAuMDUpKTtcblxuICAgICAgLy8gUGhhc2VyIDQgc2FmZSBmaWxsIHRpbnQgZmxhc2ggb24gaGl0XG4gICAgICBpZiAoc2hpcC5oaXRGbGFzaCA+IDApIHtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRUaW50KDB4ZmZmZmZmKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLkZJTEwpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLnNwcml0ZS5jbGVhclRpbnQoKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgcmF0aW8gPSBNYXRoLm1heCgwLCBzaGlwLmhwIC8gc2hpcC5tYXhIcCk7XG4gICAgICBjb25zdCBzaG93SHAgPSByYXRpbyA8IDAuOTk7XG4gICAgICB2aXMuaHBCZy5zZXRWaXNpYmxlKHNob3dIcCk7XG4gICAgICB2aXMuaHBGaWxsLnNldFZpc2libGUoc2hvd0hwKTtcbiAgICAgIGlmIChzaG93SHApIHtcbiAgICAgICAgY29uc3QgYmFyVyA9IE1hdGgubWF4KDI0LCB0aGlzLnRpbGVTaXplICogMC42NSk7XG4gICAgICAgIGNvbnN0IGJ5ID0gcG9zLnkgLSB0aGlzLnRpbGVTaXplICogMC40MjtcbiAgICAgICAgdmlzLmhwQmcuc2V0UG9zaXRpb24ocG9zLngsIGJ5KTtcbiAgICAgICAgdmlzLmhwRmlsbC5zZXRQb3NpdGlvbihwb3MueCAtIGJhclcgLyAyLCBieSkuc2V0U2l6ZShNYXRoLm1heCgyLCBiYXJXICogcmF0aW8pLCAzKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBbmltYXRlIGFycm93c1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmFycm93cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYSA9IHRoaXMuYXJyb3dzW2ldO1xuICAgICAgYS50ICs9IGR0O1xuICAgICAgY29uc3QgcCA9IE1hdGgubWluKDEsIGEudCAvIGEuZHVyYXRpb24pO1xuICAgICAgY29uc3QgcFRhaWwgPSBNYXRoLm1heCgwLCBwIC0gMC4zNSk7XG4gICAgICBjb25zdCB4MSA9IFBoYXNlci5NYXRoLkxpbmVhcihhLmZyb21YLCBhLnRvWCwgcFRhaWwpO1xuICAgICAgY29uc3QgeTEgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS5mcm9tWSwgYS50b1ksIHBUYWlsKTtcbiAgICAgIGNvbnN0IHgyID0gUGhhc2VyLk1hdGguTGluZWFyKGEuZnJvbVgsIGEudG9YLCBwKTtcbiAgICAgIGNvbnN0IHkyID0gUGhhc2VyLk1hdGguTGluZWFyKGEuZnJvbVksIGEudG9ZLCBwKTtcbiAgICAgIGEubGluZS5zZXRUbyh4MSwgeTEsIHgyLCB5Mik7XG4gICAgICBpZiAocCA+PSAxKSB7XG4gICAgICAgIGEubGluZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuYXJyb3dzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBbmltYXRlIHN1cHBseSBjYXJ0cyBhbG9uZyByb2Fkc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmNhcnRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5jYXJ0c1tpXTtcbiAgICAgIGMudCArPSBkdDtcbiAgICAgIGNvbnN0IHAgPSBNYXRoLm1pbigxLCBjLnQgLyBjLmR1cmF0aW9uKTtcbiAgICAgIGNvbnN0IGN4ID0gUGhhc2VyLk1hdGguTGluZWFyKGMuZnJvbVgsIGMudG9YLCBwKTtcbiAgICAgIGNvbnN0IGN5ID0gUGhhc2VyLk1hdGguTGluZWFyKGMuZnJvbVksIGMudG9ZLCBwKTtcbiAgICAgIGMuZG90LnNldFBvc2l0aW9uKGN4LCBjeSk7XG4gICAgICBpZiAoYy5sYWJlbCkge1xuICAgICAgICBjLmxhYmVsLnNldFBvc2l0aW9uKGN4LCBjeSAtIDE2IC0gcCAqIDEyKS5zZXRBbHBoYSgxIC0gcCAqIDAuNyk7XG4gICAgICB9XG4gICAgICBpZiAocCA+PSAxKSB7XG4gICAgICAgIGMuZG90LmRlc3Ryb3koKTtcbiAgICAgICAgYy5sYWJlbD8uZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNhcnRzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdBbmltYXRlZFdhdmVzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLndhdmVHcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG4gICAgY29uc3QgaXNSb3VnaCA9IHRoaXMuc2ltLnRpZGUgPT09ICdyb3VnaCc7XG4gICAgY29uc3Qgd2F2ZUNvbG9yID0gaXNSb3VnaCA/IDB4ZjJmN2ZhIDogMHhkYmU3ZWU7XG4gICAgY29uc3QgYWxwaGEgPSBpc1JvdWdoID8gMC41NSA6IDAuMjg7XG4gICAgY29uc3Qgc3BlZWQgPSBpc1JvdWdoID8gMzQgOiAxNDtcbiAgICBjb25zdCBhbXAgPSBpc1JvdWdoID8gNC41IDogMi4yO1xuXG4gICAgZy5saW5lU3R5bGUoaXNSb3VnaCA/IDIuNCA6IDEuNCwgd2F2ZUNvbG9yLCBhbHBoYSk7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IDQ7IHIrKykge1xuICAgICAgY29uc3QgYmFzZVkgPSB0aGlzLmJvYXJkWSArIChyICsgMC41KSAqIHRoaXMudGlsZVNpemU7XG4gICAgICBmb3IgKGxldCBzZWcgPSAwOyBzZWcgPCA2OyBzZWcrKykge1xuICAgICAgICBjb25zdCBzaGlmdCA9ICgodGhpcy5hbmltVGltZSAqIHNwZWVkICsgc2VnICogMTIwICsgciAqIDU1KSAlICh0aGlzLmJvYXJkVyAtIDQwKSk7XG4gICAgICAgIGNvbnN0IHN4ID0gdGhpcy5ib2FyZFggKyAxNiArIHNoaWZ0O1xuICAgICAgICBjb25zdCBzeSA9IGJhc2VZICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuNSArIHNlZyArIHIpICogYW1wO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhzeCwgc3kpO1xuICAgICAgICBnLmxpbmVUbyhzeCArIDE0LCBzeSAtIGFtcCAqIDAuNyk7XG4gICAgICAgIGcubGluZVRvKHN4ICsgMjgsIHN5KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIHN0b3JteSBpbmRpZ28gdGludCBhY3Jvc3MgYmF5IHdhdGVyIGR1cmluZyBSb3VnaCBUaWRlc1xuICAgIGlmIChpc1JvdWdoKSB7XG4gICAgICBnLmZpbGxTdHlsZSgweDFmM2M1NiwgMC4yMik7XG4gICAgICBnLmZpbGxSZWN0KHRoaXMuYm9hcmRYLCB0aGlzLmJvYXJkWSwgdGhpcy5ib2FyZFcsIHRoaXMudGlsZVNpemUgKiA0KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdIaWdobGlnaHRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmhpZ2hsaWdodEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcbiAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDQuNSk7XG4gICAgY29uc3QgdHV0U3RlcCA9IHRoaXMuc2ltLmdldEN1cnJlbnRUdXRvcmlhbFN0ZXAoKTtcblxuICAgIC8vIDEuIEluY29taW5nIHdhdmUgdGhyZWF0IGFycm93cyBhdCB0b3Agb2YgdGhyZWF0ZW5lZCBzZWN0b3JzXG4gICAgZm9yIChjb25zdCBzZWMgb2YgU0VDVE9SUykge1xuICAgICAgaWYgKHRoaXMuc2ltLnNlY3RvcnNbc2VjLmlkXS5pbmNvbWluZ1RocmVhdCkge1xuICAgICAgICBjb25zdCBjeCA9IHRoaXMuYm9hcmRYICsgKChzZWMuc3RhcnRDb2wgKyBzZWMuZW5kQ29sICsgMSkgLyAyKSAqIHRoaXMudGlsZVNpemU7XG4gICAgICAgIGNvbnN0IGN5ID0gdGhpcy5ib2FyZFkgKyAxMiArIHB1bHNlICogNDtcbiAgICAgICAgZy5maWxsU3R5bGUoMHhjMDM5MmIsIDAuNzIgKyBwdWxzZSAqIDAuMjUpO1xuICAgICAgICBnLmZpbGxUcmlhbmdsZShjeCAtIDksIGN5IC0gNiwgY3ggKyA5LCBjeSAtIDYsIGN4LCBjeSArIDcpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIENsYW4gYXNzaWdubWVudCBtb2RlIGhpZ2hsaWdodDogb3V0bGluZSBzZWN0b3JzIGNsZWFubHlcbiAgICBpZiAodGhpcy5zaW0uc2VsZWN0ZWRUb29sID09PSAnYXNzaWduJyAmJiB0aGlzLnNpbS5zZWxlY3RlZENsYW5JZCkge1xuICAgICAgY29uc3QgY2xhbiA9IENMQU5TLmZpbmQoKGMpID0+IGMuaWQgPT09IHRoaXMuc2ltLnNlbGVjdGVkQ2xhbklkKTtcbiAgICAgIGNvbnN0IGNvbG9yID0gY2xhbiA/IGNsYW4uYWNjZW50SGV4IDogMHhiOTNiMmE7XG4gICAgICBmb3IgKGNvbnN0IHNlYyBvZiBTRUNUT1JTKSB7XG4gICAgICAgIGNvbnN0IHN4ID0gdGhpcy5ib2FyZFggKyBzZWMuc3RhcnRDb2wgKiB0aGlzLnRpbGVTaXplICsgMjtcbiAgICAgICAgY29uc3Qgc3cgPSAoc2VjLmVuZENvbCAtIHNlYy5zdGFydENvbCArIDEpICogdGhpcy50aWxlU2l6ZSAtIDQ7XG4gICAgICAgIGcubGluZVN0eWxlKDMsIGNvbG9yLCAwLjQ1ICsgcHVsc2UgKiAwLjQpO1xuICAgICAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHN4LCB0aGlzLmJvYXJkWSArIDIsIHN3LCB0aGlzLmJvYXJkSCAtIDQsIDYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFR1dG9yaWFsIHNwb3RsaWdodCBjdWVzXG4gICAgaWYgKHR1dFN0ZXA/LmhpZ2hsaWdodFR5cGUgPT09ICdiZWFjaCcpIHtcbiAgICAgIGNvbnN0IGltYXp1ID0gU0VDVE9SU1swXTtcbiAgICAgIGZvciAoY29uc3QgW2NvbFN0ciwgcm93XSBvZiBPYmplY3QuZW50cmllcyhpbWF6dS5iZWFjaFJvd3MpKSB7XG4gICAgICAgIGNvbnN0IGNvbCA9IE51bWJlcihjb2xTdHIpO1xuICAgICAgICBjb25zdCB0aWxlID0gdGhpcy5zaW0uZ2V0VGlsZShjb2wsIHJvdyk7XG4gICAgICAgIGlmICh0aWxlICYmICF0aWxlLmhhc1dhbGwpIHtcbiAgICAgICAgICBjb25zdCB4ID0gdGhpcy5ib2FyZFggKyBjb2wgKiB0aGlzLnRpbGVTaXplICsgMztcbiAgICAgICAgICBjb25zdCB5ID0gdGhpcy5ib2FyZFkgKyByb3cgKiB0aGlzLnRpbGVTaXplICsgMztcbiAgICAgICAgICBnLmxpbmVTdHlsZSgzLCAweGQ0OGIxYywgMC42NSArIHB1bHNlICogMC4zNSk7XG4gICAgICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdCh4LCB5LCB0aGlzLnRpbGVTaXplIC0gNiwgdGhpcy50aWxlU2l6ZSAtIDYsIDYpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0dXRTdGVwPy5oaWdobGlnaHRUeXBlID09PSAncXVhcnJ5Jykge1xuICAgICAgY29uc3QgaW1henUgPSBTRUNUT1JTWzBdO1xuICAgICAgY29uc3QgcVBvcyA9IHRoaXMuZ3JpZFRvU2NyZWVuKGltYXp1LnF1YXJyeUNvbCwgaW1henUucXVhcnJ5Um93KTtcbiAgICAgIGcubGluZVN0eWxlKDMuNSwgMHhkNDhiMWMsIDAuNyArIHB1bHNlICogMC4zKTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKHFQb3MueCwgcVBvcy55LCB0aGlzLnRpbGVTaXplICogKDAuNTIgKyBwdWxzZSAqIDAuMDgpKTtcbiAgICB9XG5cbiAgICAvLyA0LiBIb3ZlciAvIGZvY3VzIHRpbGUgb3V0bGluZVxuICAgIGlmICh0aGlzLmhvdmVyVGlsZSkge1xuICAgICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdldFRpbGUodGhpcy5ob3ZlclRpbGUuY29sLCB0aGlzLmhvdmVyVGlsZS5yb3cpO1xuICAgICAgaWYgKHRpbGUgJiYgKHRpbGUudGVycmFpbiA9PT0gJ2JlYWNoJyB8fCB0aWxlLnRlcnJhaW4gPT09ICdxdWFycnknKSkge1xuICAgICAgICBjb25zdCB4ID0gdGhpcy5ib2FyZFggKyB0aWxlLmNvbCAqIHRoaXMudGlsZVNpemUgKyAyO1xuICAgICAgICBjb25zdCB5ID0gdGhpcy5ib2FyZFkgKyB0aWxlLnJvdyAqIHRoaXMudGlsZVNpemUgKyAyO1xuICAgICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4MmIyMTE4LCAwLjc1KTtcbiAgICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdCh4LCB5LCB0aGlzLnRpbGVTaXplIC0gNCwgdGhpcy50aWxlU2l6ZSAtIDQsIDUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IENMQU5TLCBHTE9TU0FSWV9FTlRSSUVTLCBTRUNUT1JTLCBVUEdSQURFUyB9IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB0eXBlIHsgSGFrYXRhU2ltdWxhdGlvbiB9IGZyb20gJy4uL2dhbWUvc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4uL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgdHlwZSB7IENsYW5JZCwgRWR1UG9wdXAsIEdhbWVTdGF0ZVNuYXBzaG90LCBTYXZlRGF0YSwgVXBncmFkZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBIYWthdGFTaW11bGF0aW9uO1xuICBwcml2YXRlIHNvdW5kTWdyOiBTb3VuZE1hbmFnZXI7XG4gIHByaXZhdGUgc2F2ZURhdGE6IFNhdmVEYXRhO1xuXG4gIC8vIERPTSBjb250YWluZXJzXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRMYXllcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdHV0b3JpYWxDYXJkOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlZHVNb2RhbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYXJtb3J5TW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdsb3NzYXJ5TW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZE1vZGFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0b2FzdENvbnRhaW5lcjogSFRNTEVsZW1lbnQ7XG5cbiAgLy8gSFVEIHJlYWRvdXRzXG4gIHByaXZhdGUgeWVhcldhdmVFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaW50ZWdyaXR5RWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0b25lRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGxvZ2lzdGljc0VsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBwYXRyb2xFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbWVkYWxzRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRpZGVCYWRnZUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtdXRlQnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSB3YXZlQnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBhcm1vcnlCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgY2xhbkJ1dHRvbnMgPSBuZXcgTWFwPENsYW5JZCwgSFRNTEJ1dHRvbkVsZW1lbnQ+KCk7XG4gIHByaXZhdGUgYXJtb3J5T3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIGdsb3NzYXJ5T3BlbiA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogSGFrYXRhU2ltdWxhdGlvbiwgc291bmRNZ3I6IFNvdW5kTWFuYWdlciwgc2F2ZURhdGE6IFNhdmVEYXRhKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5zb3VuZE1nciA9IHNvdW5kTWdyO1xuICAgIHRoaXMuc2F2ZURhdGEgPSBzYXZlRGF0YTtcblxuICAgIHRoaXMudGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gICAgdGhpcy5odWRMYXllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbGF5ZXInKSE7XG4gICAgdGhpcy50dXRvcmlhbENhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtY2FyZCcpITtcbiAgICB0aGlzLmVkdU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1tb2RhbCcpITtcbiAgICB0aGlzLmFybW9yeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FybW9yeS1tb2RhbCcpITtcbiAgICB0aGlzLmdsb3NzYXJ5TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbW9kYWwnKSE7XG4gICAgdGhpcy5lbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbW9kYWwnKSE7XG4gICAgdGhpcy50b2FzdENvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1jb250YWluZXInKSE7XG5cbiAgICB0aGlzLnllYXJXYXZlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXllYXItd2F2ZScpITtcbiAgICB0aGlzLmludGVncml0eUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1pbnRlZ3JpdHknKSE7XG4gICAgdGhpcy5zdG9uZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdG9uZScpITtcbiAgICB0aGlzLmxvZ2lzdGljc0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1sb2dpc3RpY3MnKSE7XG4gICAgdGhpcy5wYXRyb2xFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcGF0cm9sJykhO1xuICAgIHRoaXMubWVkYWxzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW1lZGFscycpITtcbiAgICB0aGlzLnRpZGVCYWRnZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10aWRlJykhO1xuICAgIHRoaXMubXV0ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMud2F2ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4td2F2ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYXJtb3J5QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hcm1vcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMuYnVpbGRDbGFuRG9jaygpO1xuICAgIHRoaXMuYnVpbGRHbG9zc2FyeUNvbnRlbnQoKTtcbiAgICB0aGlzLmJpbmRDb250cm9scygpO1xuICAgIHRoaXMuYmluZFNpbUV2ZW50cygpO1xuICAgIHRoaXMudXBkYXRlVGl0bGVCZXN0UmVjb3JkKCk7XG4gICAgdGhpcy5zeW5jU3RhdGUodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2F2ZURhdGEoc2F2ZTogU2F2ZURhdGEpOiB2b2lkIHtcbiAgICB0aGlzLnNhdmVEYXRhID0gc2F2ZTtcbiAgICB0aGlzLnVwZGF0ZVRpdGxlQmVzdFJlY29yZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVUaXRsZUJlc3RSZWNvcmQoKTogdm9pZCB7XG4gICAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtYmVzdC1yZWNvcmQnKTtcbiAgICBpZiAoIWVsKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc2F2ZURhdGEuaGlnaFNjb3JlID4gMCkge1xuICAgICAgZWwudGV4dENvbnRlbnQgPSBgQmVzdCBTY29yZTogJHt0aGlzLnNhdmVEYXRhLmhpZ2hTY29yZX0gXHUwMEI3IENhbXBhaWducyBXb246ICR7dGhpcy5zYXZlRGF0YS52aWN0b3JpZXN9YDtcbiAgICAgIGVsLnN0eWxlLmRpc3BsYXkgPSAnaW5saW5lLWJsb2NrJztcbiAgICB9IGVsc2Uge1xuICAgICAgZWwuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQ2xhbkRvY2soKTogdm9pZCB7XG4gICAgY29uc3QgZG9jayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjbGFuLWRvY2snKSE7XG4gICAgZG9jay5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGNsYW4gb2YgQ0xBTlMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnY2xhbi1idG4nO1xuICAgICAgYnRuLmRhdGFzZXQuY2xhbklkID0gY2xhbi5pZDtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxpbWcgY2xhc3M9XCJjbGFuLW1vbi1pbWdcIiBzcmM9XCIke2NsYW4ubW9uSWNvblBhdGh9XCIgYWx0PVwiJHtjbGFuLm5hbWV9IGNyZXN0XCIgLz5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNsYW4tbWV0YVwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2xhbi1uYW1lXCI+JHtjbGFuLm5hbWUucmVwbGFjZSgnIENsYW4nLCAnJyl9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2xhbi1zZWN0b3JcIiBkYXRhLXJvbGU9XCJzZWN0b3JcIj5SZXNlcnZlPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICBidG4udGl0bGUgPSBgJHtjbGFuLm5hbWV9ICgke2NsYW4udGl0bGV9KTogJHtjbGFuLnRyYWl0U3VtbWFyeX1gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc291bmRNZ3IucGxheUNsaWNrKCk7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdENsYW4oY2xhbi5pZCk7XG4gICAgICB9KTtcbiAgICAgIGRvY2suYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICAgIHRoaXMuY2xhbkJ1dHRvbnMuc2V0KGNsYW4uaWQsIGJ0bik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEdsb3NzYXJ5Q29udGVudCgpOiB2b2lkIHtcbiAgICBjb25zdCBsaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWxpc3QnKSE7XG4gICAgbGlzdC5pbm5lckhUTUwgPSBHTE9TU0FSWV9FTlRSSUVTLm1hcChcbiAgICAgIChlbnRyeSkgPT4gYFxuICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LXRlcm0tcm93XCI+XG4gICAgICAgICAgPHN0cm9uZz4ke2VudHJ5LnRlcm19PC9zdHJvbmc+XG4gICAgICAgICAgJHtlbnRyeS5wcm9udW5jaWF0aW9uID8gYDxzcGFuIGNsYXNzPVwiZ2xvc3NhcnktcHJvblwiPigke2VudHJ5LnByb251bmNpYXRpb259KTwvc3Bhbj5gIDogJyd9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8cCBjbGFzcz1cImdsb3NzYXJ5LWRlZlwiPiR7ZW50cnkuZGVmaW5pdGlvbn08L3A+XG4gICAgICAgIDxwIGNsYXNzPVwiZ2xvc3Nhcnktcm9sZVwiPjxlbT5JbiBIYWthdGEgQmF5IEJhc3Rpb246PC9lbT4gJHtlbnRyeS5pbkdhbWVSb2xlfTwvcD5cbiAgICAgIDwvZGl2PlxuICAgIGBcbiAgICApLmpvaW4oJycpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kQ29udHJvbHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWNhbXBhaWduJykhO1xuICAgIHN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5Q2xhbkFzc2lnbigpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdDYW1wYWlnbihmYWxzZSk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBxdWlja1N0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1xdWljay1zdGFydCcpITtcbiAgICBxdWlja1N0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5Q2xhbkFzc2lnbigpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdDYW1wYWlnbih0cnVlKTtcbiAgICB9KTtcblxuICAgIHRoaXMubXV0ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5zb3VuZE1nci50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLm11dGVCdG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcgTXV0ZWQnIDogJ1x1RDgzRFx1REQwQSBTb3VuZCc7XG4gICAgfSk7XG5cbiAgICB0aGlzLndhdmVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5sYXVuY2hXYXZlRWFybHkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYXJtb3J5QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMudG9nZ2xlQXJtb3J5KHRydWUpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnRvZ2dsZUdsb3NzYXJ5KHRydWUpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1hcm1vcnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy50b2dnbGVBcm1vcnkoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1nbG9zc2FyeScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnRvZ2dsZUdsb3NzYXJ5KGZhbHNlKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0b3JpYWwtc2tpcCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnNpbS5za2lwVHV0b3JpYWwoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZWR1LWRpc21pc3MnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zaW0uZGlzbWlzc1BvcHVwKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBsYXktYWdhaW4nKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXlDbGFuQXNzaWduKCk7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdDYW1wYWlnbih0cnVlKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBhY2Nlc3NpYmlsaXR5XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3Q2FtcGFpZ24oZmFsc2UpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmIChlLmtleSA9PT0gJzEnKSB0aGlzLnNpbS5zZWxlY3RDbGFuKCdzaG9uaScpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICcyJykgdGhpcy5zaW0uc2VsZWN0Q2xhbignb3RvbW8nKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMycpIHRoaXMuc2ltLnNlbGVjdENsYW4oJ3NoaW1henUnKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnbScgfHwgZS5rZXkgPT09ICdNJykge1xuICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuc291bmRNZ3IudG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLm11dGVCdG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcgTXV0ZWQnIDogJ1x1RDgzRFx1REQwQSBTb3VuZCc7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgICB0aGlzLnRvZ2dsZUFybW9yeShmYWxzZSk7XG4gICAgICAgIHRoaXMudG9nZ2xlR2xvc3NhcnkoZmFsc2UpO1xuICAgICAgICB0aGlzLnNpbS5zZXRUb29sKCdidWlsZCcpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU2ltRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc3RhdGUpID0+IHRoaXMuc3luY1N0YXRlKHN0YXRlKSk7XG4gICAgdGhpcy5zaW0ub24oJ2VkdVBvcHVwJywgKHBvcHVwKSA9PiB0aGlzLnNob3dFZHVQb3B1cChwb3B1cCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2csIHRvbmUpID0+IHRoaXMuc2hvd1RvYXN0KG1zZywgdG9uZSA/PyAnaW5mbycpKTtcbiAgICB0aGlzLnNpbS5vbignZ2FtZU92ZXInLCAodmljdG9yeSwgc3RhdGUpID0+IHRoaXMuc2hvd0VuZFNjcmVlbih2aWN0b3J5LCBzdGF0ZSkpO1xuICB9XG5cbiAgcHJpdmF0ZSB0b2dnbGVBcm1vcnkob3BlbjogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYXJtb3J5T3BlbiA9IG9wZW47XG4gICAgaWYgKG9wZW4pIHtcbiAgICAgIHRoaXMuZ2xvc3NhcnlPcGVuID0gZmFsc2U7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnJlbmRlckFybW9yeUNhcmRzKCk7XG4gICAgICB0aGlzLmFybW9yeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hcm1vcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnBhdXNlZCA9IGZhbHNlO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdG9nZ2xlR2xvc3Nhcnkob3BlbjogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlPcGVuID0gb3BlbjtcbiAgICBpZiAob3Blbikge1xuICAgICAgdGhpcy5hcm1vcnlPcGVuID0gZmFsc2U7XG4gICAgICB0aGlzLmFybW9yeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJBcm1vcnlDYXJkcygpOiB2b2lkIHtcbiAgICBjb25zdCBsaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FybW9yeS1saXN0JykhO1xuICAgIGNvbnN0IG1lZGFsQ291bnRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhcm1vcnktbWVkYWwtY291bnQnKSE7XG4gICAgbWVkYWxDb3VudEVsLnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0ubWVkYWxzfWA7XG5cbiAgICBsaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgdXBnIG9mIFVQR1JBREVTKSB7XG4gICAgICBjb25zdCBsZXZlbCA9IHRoaXMuc2ltLnVwZ3JhZGVzW3VwZy5pZF07XG4gICAgICBjb25zdCBtYXhlZCA9IGxldmVsID49IHVwZy5tYXhMZXZlbDtcbiAgICAgIGNvbnN0IGNhbkFmZm9yZCA9IHRoaXMuc2ltLm1lZGFscyA+PSB1cGcuYmFzZU1lZGFsQ29zdCAmJiAhbWF4ZWQ7XG5cbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gJ2FybW9yeS1jYXJkJztcbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiYXJtb3J5LWNhcmQtaGVhZFwiPlxuICAgICAgICAgIDxoND4ke3VwZy5uYW1lfTwvaDQ+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJhcm1vcnktbHZsXCI+THYuICR7bGV2ZWx9IC8gJHt1cGcubWF4TGV2ZWx9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHAgY2xhc3M9XCJhcm1vcnktZGVzY1wiPiR7dXBnLmRlc2NyaXB0aW9ufTwvcD5cbiAgICAgICAgPHAgY2xhc3M9XCJhcm1vcnktbm90ZVwiPjxzdHJvbmc+SGlzdG9yeSAmIExvZ2lzdGljczo8L3N0cm9uZz4gJHt1cGcucmVhbFdvcmxkTm90ZX08L3A+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwic2Nyb2xsLWJ0biBwcmltYXJ5XCIgJHtjYW5BZmZvcmQgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICR7bWF4ZWQgPyAnRnVsbHkgVXBncmFkZWQnIDogYFVwZ3JhZGUgKCR7dXBnLmJhc2VNZWRhbENvc3R9IE1lZGFsKWB9XG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgYDtcblxuICAgICAgY29uc3QgYnRuID0gY2FyZC5xdWVyeVNlbGVjdG9yKCdidXR0b24nKSE7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5wdXJjaGFzZVVwZ3JhZGUodXBnLmlkIGFzIFVwZ3JhZGVJZCkpIHtcbiAgICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXlNZWRhbCgpO1xuICAgICAgICAgIHRoaXMucmVuZGVyQXJtb3J5Q2FyZHMoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBsaXN0LmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2hvd0VkdVBvcHVwKHBvcHVwOiBFZHVQb3B1cCk6IHZvaWQge1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtdGl0bGUnKSEudGV4dENvbnRlbnQgPSBwb3B1cC50aXRsZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXN1YnRpdGxlJykhLnRleHRDb250ZW50ID0gcG9wdXAuc3VidGl0bGU7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1ib2R5JykhLnRleHRDb250ZW50ID0gcG9wdXAuYm9keTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXZvY2FiLXRlcm0nKSEudGV4dENvbnRlbnQgPSBwb3B1cC52b2NhYlRlcm07XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS12b2NhYi1kZWYnKSEudGV4dENvbnRlbnQgPSBwb3B1cC52b2NhYkRlZjtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXJlYWx3b3JsZCcpIS50ZXh0Q29udGVudCA9IHBvcHVwLnJlYWxXb3JsZExpbms7XG4gICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0VuZFNjcmVlbih2aWN0b3J5OiBib29sZWFuLCBzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLnRvZ2dsZUFybW9yeShmYWxzZSk7XG4gICAgdGhpcy50b2dnbGVHbG9zc2FyeShmYWxzZSk7XG4gICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSEudGV4dENvbnRlbnQgPSB2aWN0b3J5XG4gICAgICA/ICdIYWthdGEgQmF5IFNlY3VyZWQhICgxMjc0XHUyMDEzMTI4MSknXG4gICAgICA6ICdDb2FzdGFsIExpbmUgQnJlYWNoZWQnO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3VtbWFyeScpIS50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgID8gJ1lvdXIgR2Vua28gQm9ydWkgc3RvbmUgYmFzdGlvbiBhbmQgS3l1c2h1IGNsYW4gZ2Fycmlzb25zIHN0b29kIGZpcm0gdGhyb3VnaCB0aGUgMTI4MSBzdG9ybSwgcHJvdGVjdGluZyB0aGUgY29hc3QgdGhyb3VnaCBzbWFydCBsb2dpc3RpY3MgYW5kIHRlYW13b3JrISdcbiAgICAgIDogJ0VuZW15IGxhbmRpbmcgY3JhZnQgb3ZlcndoZWxtZWQgYW4gdW5zZWFsZWQgc3RyZXRjaCBvZiBIYWthdGEgQmF5LiBTZWFsIGNvYXN0YWwgYmVhY2hlcyBlYXJseSBhbmQgc2hpZnQgY2xhbiBwYXRyb2xzIHRvIHRocmVhdGVuZWQgc2VjdG9ycyEnO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0cycpIS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2PjxzcGFuPkZpbmFsIFNjb3JlPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5zY29yZX08L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXY+PHNwYW4+Q29hc3RhbCBJbnRlZ3JpdHk8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLmxpdmVzfSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXY+PHNwYW4+V2FsbHMgQnVpbHQ8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLndhbGxzQnVpbHR9IC8gJHtzdGF0ZS50b3RhbEJlYWNoZXN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2PjxzcGFuPlNoaXBzIFJlcGVsbGVkPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5zaGlwc1JlcGVsbGVkfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdj48c3Bhbj5NZWRhbHMgRWFybmVkPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS50b3RhbE1lZGFsc0Vhcm5lZH08L3N0cm9uZz48L2Rpdj5cbiAgICBgO1xuICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcsIHRvbmU6ICdpbmZvJyB8ICdnb29kJyB8ICd3YXJuJyk6IHZvaWQge1xuICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZWwuY2xhc3NOYW1lID0gYHRvYXN0IHRvYXN0LSR7dG9uZX1gO1xuICAgIGVsLnRleHRDb250ZW50ID0gbWVzc2FnZTtcbiAgICB0aGlzLnRvYXN0Q29udGFpbmVyLmFwcGVuZENoaWxkKGVsKTtcbiAgICB3aGlsZSAodGhpcy50b2FzdENvbnRhaW5lci5jaGlsZHJlbi5sZW5ndGggPiAzKSB7XG4gICAgICB0aGlzLnRvYXN0Q29udGFpbmVyLmZpcnN0RWxlbWVudENoaWxkPy5yZW1vdmUoKTtcbiAgICB9XG4gICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgZWwuY2xhc3NMaXN0LmFkZCgndG9hc3QtZmFkZScpO1xuICAgICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4gZWwucmVtb3ZlKCksIDI2MCk7XG4gICAgfSwgMjQwMCk7XG4gIH1cblxuICBwdWJsaWMgc3luY1N0YXRlKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIC8vIFRvZ2dsZSBUaXRsZSB2cyBBY3RpdmUgSFVEXG4gICAgY29uc3QgaXNUaXRsZSA9IHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy5odWRMYXllci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcblxuICAgIGlmIChpc1RpdGxlKSByZXR1cm47XG5cbiAgICAvLyBUb3AgSFVEIHJlYWRvdXRzXG4gICAgdGhpcy55ZWFyV2F2ZUVsLnRleHRDb250ZW50ID0gYCR7c3RhdGUueWVhcn0gXHUwMEI3IFdhdmUgJHtzdGF0ZS53YXZlfS8ke3N0YXRlLnRvdGFsV2F2ZXN9YDtcbiAgICB0aGlzLmludGVncml0eUVsLnRleHRDb250ZW50ID0gYCR7c3RhdGUubGl2ZXN9JWA7XG4gICAgdGhpcy5pbnRlZ3JpdHlFbC5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBzdGF0ZS5saXZlcyA8PSAzNSk7XG4gICAgdGhpcy5zdG9uZUVsLnRleHRDb250ZW50ID0gYCR7c3RhdGUuc3RvbmV9YDtcbiAgICB0aGlzLmxvZ2lzdGljc0VsLnRleHRDb250ZW50ID0gYCske3N0YXRlLnN0b25lSW5jb21lfSAvIC0ke3N0YXRlLnN0b25lVXBrZWVwfS9zYDtcbiAgICB0aGlzLnBhdHJvbEVsLnRleHRDb250ZW50ID0gYCR7c3RhdGUucGF0cm9sQ292ZXJhZ2V9JWA7XG4gICAgdGhpcy5tZWRhbHNFbC50ZXh0Q29udGVudCA9IGAke3N0YXRlLm1lZGFsc31gO1xuXG4gICAgLy8gVGlkZSBpbmRpY2F0b3JcbiAgICBpZiAoc3RhdGUudGlkZSA9PT0gJ3JvdWdoJykge1xuICAgICAgdGhpcy50aWRlQmFkZ2VFbC50ZXh0Q29udGVudCA9IGBcdUQ4M0NcdURGMEEgUm91Z2ggVGlkZSAoJHtzdGF0ZS50aWRlVGltZXJ9cylgO1xuICAgICAgdGhpcy50aWRlQmFkZ2VFbC5jbGFzc05hbWUgPSAnaHVkLXBpbGwgdGlkZS1yb3VnaCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGlkZUJhZGdlRWwudGV4dENvbnRlbnQgPSAnXHUyNkY1IENhbG0gQmF5JztcbiAgICAgIHRoaXMudGlkZUJhZGdlRWwuY2xhc3NOYW1lID0gJ2h1ZC1waWxsIHRpZGUtY2FsbSc7XG4gICAgfVxuXG4gICAgLy8gV2F2ZSAvIFNvdW5kIERydW0gYnV0dG9uXG4gICAgaWYgKHN0YXRlLnBoYXNlID09PSAnYnVpbGQnKSB7XG4gICAgICB0aGlzLndhdmVCdG4uZGlzYWJsZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMud2F2ZUJ0bi50ZXh0Q29udGVudCA9XG4gICAgICAgIHN0YXRlLnR1dG9yaWFsQWN0aXZlICYmIHN0YXRlLnR1dG9yaWFsU3RlcEluZGV4IDwgM1xuICAgICAgICAgID8gJ1x1RDgzRVx1REQ0MSBTb3VuZCBEcnVtJ1xuICAgICAgICAgIDogYFx1RDgzRVx1REQ0MSBXYXZlICR7c3RhdGUud2F2ZX0gKCR7c3RhdGUucGhhc2VUaW1lcn1zKWA7XG4gICAgICB0aGlzLndhdmVCdG4uY2xhc3NMaXN0LmFkZCgncmVhZHknKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy53YXZlQnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMud2F2ZUJ0bi50ZXh0Q29udGVudCA9IGBcdTI2OTRcdUZFMEYgRmxlZXQgQWN0aXZlICgke3N0YXRlLmFjdGl2ZVNoaXBzfSlgO1xuICAgICAgdGhpcy53YXZlQnRuLmNsYXNzTGlzdC5yZW1vdmUoJ3JlYWR5Jyk7XG4gICAgfVxuXG4gICAgLy8gQXJtb3J5IGJ1dHRvbiBiYWRnZVxuICAgIHRoaXMuYXJtb3J5QnRuLnRleHRDb250ZW50ID0gc3RhdGUubWVkYWxzID4gMCA/IGBcdUQ4M0NcdURGQzUgQXJtb3J5ICgke3N0YXRlLm1lZGFsc30pYCA6ICdcdUQ4M0NcdURGQzUgQXJtb3J5JztcbiAgICB0aGlzLmFybW9yeUJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdoYXMtbWVkYWxzJywgc3RhdGUubWVkYWxzID4gMCk7XG5cbiAgICAvLyBTeW5jIENsYW4gRG9jayBidXR0b25zXG4gICAgZm9yIChjb25zdCBjbGFuIG9mIENMQU5TKSB7XG4gICAgICBjb25zdCBidG4gPSB0aGlzLmNsYW5CdXR0b25zLmdldChjbGFuLmlkKTtcbiAgICAgIGlmICghYnRuKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHJ0ID0gdGhpcy5zaW0uY2xhbnNbY2xhbi5pZF07XG4gICAgICBjb25zdCBzZWNOYW1lID0gcnQuc2VjdG9ySWQgPyBTRUNUT1JTLmZpbmQoKHMpID0+IHMuaWQgPT09IHJ0LnNlY3RvcklkKT8ubmFtZSA/PyAnU3RhdGlvbmVkJyA6ICdSZXNlcnZlJztcbiAgICAgIGNvbnN0IHNlY3RvclNwYW4gPSBidG4ucXVlcnlTZWxlY3RvcignW2RhdGEtcm9sZT1cInNlY3RvclwiXScpO1xuICAgICAgaWYgKHNlY3RvclNwYW4pIHtcbiAgICAgICAgc2VjdG9yU3Bhbi50ZXh0Q29udGVudCA9IHJ0Lm1hcmNoVGltZXIgPiAwID8gYFx1MjE5MiAke3NlY05hbWV9YCA6IHNlY05hbWU7XG4gICAgICB9XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnc2VsZWN0ZWQnLCBzdGF0ZS5zZWxlY3RlZENsYW5JZCA9PT0gY2xhbi5pZCAmJiBzdGF0ZS5zZWxlY3RlZFRvb2wgPT09ICdhc3NpZ24nKTtcbiAgICB9XG5cbiAgICAvLyBJbnRlcmFjdGl2ZSBUdXRvcmlhbCBDYXJkXG4gICAgY29uc3QgdHV0U3RlcCA9IHRoaXMuc2ltLmdldEN1cnJlbnRUdXRvcmlhbFN0ZXAoKTtcbiAgICBpZiAodHV0U3RlcCAmJiBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5zaW0uYWN0aXZlUG9wdXAgJiYgIXRoaXMuYXJtb3J5T3BlbiAmJiAhdGhpcy5nbG9zc2FyeU9wZW4pIHtcbiAgICAgIHRoaXMudHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC10aXRsZScpIS50ZXh0Q29udGVudCA9IHR1dFN0ZXAudGl0bGU7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWJvZHknKSEudGV4dENvbnRlbnQgPSB0dXRTdGVwLmJvZHk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWhpbnQnKSEudGV4dENvbnRlbnQgPSB0dXRTdGVwLmFjdGlvbkhpbnQ7XG4gICAgICBjb25zdCB2b2NhYkJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdm9jYWInKSE7XG4gICAgICBpZiAodHV0U3RlcC52b2NhYlRlcm0gJiYgdHV0U3RlcC52b2NhYkRlZikge1xuICAgICAgICB2b2NhYkJveC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcbiAgICAgICAgdm9jYWJCb3guaW5uZXJIVE1MID0gYDxzdHJvbmc+JHt0dXRTdGVwLnZvY2FiVGVybX06PC9zdHJvbmc+ICR7dHV0U3RlcC52b2NhYkRlZn1gO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdm9jYWJCb3guc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbENhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gSGlkZSBlZHUgbW9kYWwgaWYgZGlzbWlzc2VkXG4gICAgaWYgKCF0aGlzLnNpbS5hY3RpdmVQb3B1cCkge1xuICAgICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBNdXRlIGxhYmVsIHN5bmNcbiAgICB0aGlzLm11dGVCdG4udGV4dENvbnRlbnQgPSB0aGlzLnNvdW5kTWdyLmlzTXV0ZWQoKSA/ICdcdUQ4M0RcdUREMDcgTXV0ZWQnIDogJ1x1RDgzRFx1REQwQSBTb3VuZCc7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMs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LEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQ0EsWUFBSSxVQUFVO0FBQUEsTUFDaEI7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFNBQVM7QUFDYixZQUFJLFVBQVU7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksU0FBUztBQUNiLFlBQUksVUFBVTtBQUFBLE1BQ2hCO0FBQUEsTUFDQSxnQkFBZ0I7QUFDZCxZQUFJLGlCQUFpQixLQUFLO0FBQUEsTUFDNUI7QUFBQSxNQUNBLGVBQWU7QUFDYixZQUFJLGFBQWE7QUFBQSxNQUNuQjtBQUFBLElBQ0Y7QUFFQSxXQUFPLE9BQU87QUFBQSxFQUNoQjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJiYXIiLCAiUGhhc2VyIl0KfQo=
