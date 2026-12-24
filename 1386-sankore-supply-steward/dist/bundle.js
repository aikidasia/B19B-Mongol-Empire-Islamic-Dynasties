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

  // ../tmp/pf-build-phaser-shim-C16lTU/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-C16lTU/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/SoundController.ts
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    windBuffer = null;
    windSource = null;
    windGain = null;
    sandstormActive = false;
    pulseTime = 0;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.42,
        sfxVolume: 0.72,
        muteStorageKey: "sankore_supply_steward_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_timbuktu.mp3",
        wind: "assets/audio/amb_sandstorm_wind.mp3",
        click: "assets/audio/sfx_click.wav",
        barge: "assets/audio/sfx_barge.wav",
        caravan: "assets/audio/sfx_caravan.wav",
        page: "assets/audio/sfx_page.wav",
        well: "assets/audio/sfx_well.wav",
        festival: "assets/audio/sfx_festival.wav",
        alert: "assets/audio/sfx_alert.wav",
        victory: "assets/audio/sfx_victory.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 700 });
      }
      if (this.sandstormActive) {
        this.ensureWindLoop();
      }
    }
    playSfx(key, rate = 1) {
      this.audio.unlock();
      this.audio.playSfx(key, {
        rate,
        jitter: 0.04,
        volume: key === "click" ? 0.5 : 0.75
      });
    }
    setSandstormActive(active) {
      this.sandstormActive = active;
      if (active) {
        this.ensureWindLoop();
      } else if (this.windGain && this.audio.context) {
        const now = this.audio.context.currentTime;
        this.windGain.gain.cancelScheduledValues(now);
        this.windGain.gain.setTargetAtTime(1e-4, now, 0.35);
      }
    }
    update(dt) {
      if (!this.sandstormActive || !this.windGain || !this.audio.context) return;
      this.pulseTime += dt;
      const pulse = 0.24 + 0.14 * Math.sin(this.pulseTime * 1.3) + 0.06 * Math.sin(this.pulseTime * 2.9);
      const target = this.audio.isMuted() ? 1e-4 : Math.max(0.08, pulse);
      this.windGain.gain.setTargetAtTime(target, this.audio.context.currentTime, 0.12);
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    async ensureWindLoop() {
      const ctx = this.audio.context;
      const bgmGain = this.audio.bgmGain;
      if (!ctx || !bgmGain) return;
      if (this.windSource && this.windGain) {
        this.windGain.gain.setTargetAtTime(0.26, ctx.currentTime, 0.4);
        return;
      }
      try {
        if (!this.windBuffer) {
          const res = await fetch("assets/audio/amb_sandstorm_wind.mp3");
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          this.windBuffer = await ctx.decodeAudioData(arr);
        }
        if (!this.sandstormActive || this.windSource) return;
        const src = ctx.createBufferSource();
        src.buffer = this.windBuffer;
        src.loop = true;
        const gain = ctx.createGain();
        gain.gain.value = 1e-4;
        src.connect(gain);
        gain.connect(bgmGain);
        src.start();
        gain.gain.setTargetAtTime(0.28, ctx.currentTime, 0.5);
        this.windSource = src;
        this.windGain = gain;
      } catch {
      }
    }
    dispose() {
      try {
        this.windSource?.stop();
      } catch {
      }
      this.windSource = null;
      this.windGain = null;
      this.audio.dispose();
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/education.ts
  var HUB_META = {
    river_port: {
      name: "Niger River Port",
      shortName: "River Port",
      role: "Grain Barges & River Trade",
      description: "Wooden pinasse barges bring millet and rice along the Niger River to feed Timbuktu\u2019s scholars and families.",
      mapX: 475,
      mapY: 675
    },
    caravan_gate: {
      name: "Saharan Caravan Gate",
      shortName: "Caravan Gate",
      role: "Paper Imports & Caravan Tolls",
      description: "Camel caravans cross the Sahara carrying fine paper reams and salt slabs\u2014the lifeblood of Sankore\u2019s bookmakers.",
      mapX: 1420,
      mapY: 345
    },
    sankore: {
      name: "Sankore University & Archives",
      shortName: "Sankore",
      role: "Scribe Patronage & Libraries",
      description: "Scholars copy astronomy, medicine, law, and poetry onto imported paper. Expand archive wings to preserve more folios.",
      mapX: 965,
      mapY: 365
    },
    oasis_wells: {
      name: "Oasis Wells",
      shortName: "Oasis Wells",
      role: "Water Table & Irrigation",
      description: "Stone-rimmed wells draw from the underground water table. Keep them dredged and irrigated before dry peaks and sandstorms.",
      mapX: 1270,
      mapY: 585
    },
    festival_plaza: {
      name: "Festival Plaza",
      shortName: "Festival Plaza",
      role: "Manuscript Festivals & Renown",
      description: "Showcase Sankore\u2019s manuscripts under indigo canopies to attract visiting scholars, gifts, and lasting Civic Renown.",
      mapX: 825,
      mapY: 565
    }
  };
  var SEASON_META = {
    flood: {
      name: "Niger Flood Season",
      shortLabel: "Flood Season",
      badgeColor: "#255c7a",
      summary: "High river waters make Grain Barges cheaper and naturally recharge the Oasis Wells."
    },
    trade_peak: {
      name: "Dry-Season Trade Peak",
      shortLabel: "Trade Peak",
      badgeColor: "#b86a24",
      summary: "Saharan camel routes bustle! Paper caravans cost less and Caravan Tolls & Festivals earn bonus Cowries, but Water drops faster."
    },
    sandstorm: {
      name: "Harmattan Sandstorm",
      shortLabel: "Sandstorm",
      badgeColor: "#a64d1f",
      summary: "Dry Saharan winds blow amber dust and shifting dunes! Water drains rapidly and dunes raise caravan costs until cleared."
    }
  };
  var TUTORIAL_STEPS = [
    {
      id: "welcome",
      title: "Welcome, Steward of Sankore!",
      body: "It is 1386 in Timbuktu, where the Niger River meets the Sahara. Your mission is to keep the city fed, watered, and supplied with paper so scholars can preserve manuscripts.",
      tip: "Goal: Reach 120 Civic Renown and Archive Tier 3 within 12 seasons without running out of Grain or Water."
    },
    {
      id: "hubs",
      title: "Tap Any Hub on the Map",
      body: "Timbuktu has 5 vital hubs: River Port (Grain), Caravan Gate (Paper & Cowries), Sankore University (Scribes & Archives), Oasis Wells (Water), and Festival Plaza (Renown).",
      tip: "Tap a building directly on the map\u2014or tap its name button at the bottom\u2014to issue Steward Orders.",
      focusHub: "sankore"
    },
    {
      id: "ledger",
      title: "Plan With the Supply Ledger",
      body: "The top bar shows your current Grain, Paper, Water, Manuscripts, Cowries, and Renown. Open the Ledger anytime to forecast next season\u2019s gains and shortages.",
      tip: "Real-world stewards budget ahead: always keep Grain and Water reserves above zero before the season ends!",
      focusUi: "ledger"
    },
    {
      id: "seasons",
      title: "3 Orders Per Season",
      body: "You have 3 Steward Orders each season. When you are ready, press Next Season to collect scribe manuscripts, pay upkeep, and face the next weather cycle.",
      tip: "Try ordering a Grain Barge at the River Port or collecting Caravan Tolls, then advance the season!",
      focusUi: "next_season"
    }
  ];
  var CONCEPTS = {
    supply_chain: {
      id: "supply_chain",
      term: "Supply Chain",
      subtitle: "Connecting River Farms to Desert Scholars",
      plainDefinition: "A supply chain is the connected path that moves raw materials\u2014like grain on river barges and paper on camel caravans\u2014from where they are made to the people who need them.",
      inGameTip: "Buy Grain during Flood Season and Paper during Dry-Season Trade Peak when transport costs are lowest.",
      realWorldLink: "Modern cities still rely on ports, highways, and warehouses working together so food, medicine, and school supplies arrive on time."
    },
    patronage: {
      id: "patronage",
      term: "Scholarly Patronage",
      subtitle: "Investing in Knowledge & Scribes",
      plainDefinition: "Patronage means funding artists, teachers, or scribes so they can focus on creating books and discoveries instead of worrying about daily expenses.",
      inGameTip: "Each Scribe Guild you patronize turns Paper, Grain, and Water into Manuscripts every season\u2014and draws tuition Cowries from visiting students.",
      realWorldLink: "Today, public libraries, scholarships, and research grants work like patronage to support learning and science."
    },
    trade_peak: {
      id: "trade_peak",
      term: "Dry-Season Trade Peak",
      subtitle: "Seasonal Supply & Demand",
      plainDefinition: "When desert roads dry out after the rains, hundreds of camel caravans arrive at once. High supply makes Paper cheaper, and busy markets bring higher trade tolls!",
      inGameTip: "Collect Caravan Tolls, stock up on Paper, or host a Manuscript Festival now for bonus Civic Renown and Cowries\u2014while watching your Water level.",
      realWorldLink: "Seasonal demand still shapes real economies, from harvest markets to holiday shipping peaks."
    },
    water_table: {
      id: "water_table",
      term: "Harmattan Sandstorm & Water Table",
      subtitle: "Resilience Against Harsh Weather",
      plainDefinition: "The Harmattan is a hot, dry Saharan wind that blows fine sand across West Africa. It speeds up evaporation and can lower the water table\u2014the underground layer of rock and soil holding fresh water.",
      inGameTip: "Dredge Oasis Wells, build Stone Irrigation Channels, and clear Shifting Dunes at the Caravan Gate to protect your city during sandstorms.",
      realWorldLink: "Cities in arid regions use underground aquifers, lined canals, and windbreaks to conserve water during droughts."
    },
    archive_preservation: {
      id: "archive_preservation",
      term: "Archive Preservation",
      subtitle: "Protecting Shared Knowledge",
      plainDefinition: "An archive is a safe, organized library built to protect important records and books from dust, insects, and time so future generations can read them.",
      inGameTip: "Expanding Sankore\u2019s Archive Wings raises your storage limit, boosts Civic Renown, and brings steady endowment Cowries every season.",
      realWorldLink: "Museums, national archives, and digital backups preserve history, climate records, and literature around the world."
    },
    civic_renown: {
      id: "civic_renown",
      term: "Civic Renown & Cultural Festivals",
      subtitle: "Turning Knowledge Into Community Pride",
      plainDefinition: "Civic Renown is a city\u2019s reputation for wisdom, hospitality, and fairness. Hosting Manuscript Festivals invites scholars and merchants from afar to celebrate learning.",
      inGameTip: "Make sure you have extra Grain and Water before hosting a big Festival so your guests are welcomed without draining city reserves.",
      realWorldLink: "Book fairs, science expos, and cultural festivals bring communities together and strengthen local economies."
    }
  };

  // src/scenes/MapScene.ts
  var WORLD_W = 2048;
  var WORLD_H = 1024;
  var FOCUS_CENTER_X = 970;
  var FOCUS_CENTER_Y = 515;
  var MapScene = class extends import_phaser.default.Scene {
    simRef;
    soundRef;
    hubs = {};
    duneSprites = [];
    sandHaze;
    dustParticles = [];
    ambientTimer = 0;
    elapsed = 0;
    sandstormIntensity = 0;
    targetSandstorm = 0;
    // Camera pan state for narrow / portrait viewports
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    dragMoved = false;
    // Bound handlers for clean teardown
    onStateChangedBound;
    onActionPerformedBound;
    onSeasonAdvancedBound;
    onResizeBound;
    constructor() {
      super({ key: "MapScene" });
    }
    init(data) {
      if (data?.sim) this.simRef = data.sim;
      if (data?.sound) this.soundRef = data.sound;
      this.hubs = {};
      this.duneSprites = [];
      this.dustParticles = [];
      this.ambientTimer = 0;
      this.elapsed = 0;
      this.sandstormIntensity = 0;
      this.targetSandstorm = 0;
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
    }
    preload() {
      this.load.image("map_bg", "assets/backgrounds/niger_bend_map.png");
      this.load.image("hub_river_port", "assets/sprites/hub_river_port.png");
      this.load.image("hub_caravan_gate", "assets/sprites/hub_caravan_gate.png");
      this.load.image("hub_sankore", "assets/sprites/hub_sankore_university.png");
      this.load.image("hub_oasis_wells", "assets/sprites/hub_oasis_wells.png");
      this.load.image("hub_festival_plaza", "assets/sprites/hub_festival_plaza.png");
      this.load.image("token_barge", "assets/sprites/token_grain_barge.png");
      this.load.image("token_caravan", "assets/sprites/token_camel_caravan.png");
      this.load.image("token_manuscript", "assets/sprites/token_manuscript.png");
      this.load.image("hazard_dune", "assets/sprites/hazard_sand_dune.png");
    }
    create() {
      const bg = this.add.image(WORLD_W / 2, WORLD_H / 2, "map_bg");
      bg.setDepth(0);
      const riverSpots = [
        { x: 250, y: 635 },
        { x: 430, y: 745 },
        { x: 700, y: 830 },
        { x: 1080, y: 865 },
        { x: 1490, y: 885 }
      ];
      riverSpots.forEach((pt, idx) => {
        const shimmer = this.add.ellipse(pt.x, pt.y, 84, 18, 14281983, 0.14);
        shimmer.setDepth(2);
        this.tweens.add({
          targets: shimmer,
          alpha: { from: 0.06, to: 0.22 },
          scaleX: { from: 0.85, to: 1.18 },
          duration: 2400 + idx * 320,
          yoyo: true,
          repeat: -1,
          ease: "Sine.easeInOut"
        });
      });
      const hubConfigs = [
        { id: "river_port", tex: "hub_river_port", scale: 0.56, labelOffsetY: 96 },
        { id: "caravan_gate", tex: "hub_caravan_gate", scale: 0.44, labelOffsetY: 108 },
        { id: "sankore", tex: "hub_sankore", scale: 0.54, labelOffsetY: 118 },
        { id: "oasis_wells", tex: "hub_oasis_wells", scale: 0.44, labelOffsetY: 106 },
        { id: "festival_plaza", tex: "hub_festival_plaza", scale: 0.56, labelOffsetY: 94 }
      ];
      hubConfigs.forEach((cfg) => {
        const meta = HUB_META[cfg.id];
        const ring = this.add.circle(meta.mapX, meta.mapY + 26, 98, 15909198, 0.14);
        ring.setStrokeStyle(4, 16176506, 0);
        ring.setDepth(5);
        const sprite = this.add.image(meta.mapX, meta.mapY, cfg.tex);
        sprite.setScale(cfg.scale);
        sprite.setDepth(10 + Math.floor(meta.mapY / 40));
        sprite.setInteractive({ useHandCursor: true });
        const labelBg = this.add.rectangle(
          meta.mapX,
          meta.mapY + cfg.labelOffsetY,
          172,
          30,
          1911620,
          0.86
        );
        labelBg.setStrokeStyle(1.5, 15254650, 0.78);
        labelBg.setDepth(32);
        const labelText = this.add.text(meta.mapX, meta.mapY + cfg.labelOffsetY, meta.shortName, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: "16px",
          fontStyle: "bold",
          color: "#fbf3e0"
        }).setOrigin(0.5);
        labelText.setDepth(33);
        const alertDot = this.add.circle(meta.mapX + 74, meta.mapY + cfg.labelOffsetY - 12, 8, 14240555, 1);
        alertDot.setStrokeStyle(2, 16774361, 1);
        alertDot.setDepth(34);
        alertDot.setVisible(false);
        sprite.on("pointerover", () => {
          if (!this.isDragging) {
            this.tweens.add({
              targets: sprite,
              scale: cfg.scale * 1.06,
              duration: 140,
              ease: "Quad.easeOut"
            });
          }
        });
        sprite.on("pointerout", () => {
          const selected = this.simRef?.getSnapshot().selectedHub === cfg.id;
          this.tweens.add({
            targets: sprite,
            scale: selected ? cfg.scale * 1.05 : cfg.scale,
            duration: 140,
            ease: "Quad.easeOut"
          });
        });
        sprite.on("pointerup", () => {
          if (this.dragMoved) return;
          this.soundRef?.unlockAndStartBgm();
          this.soundRef?.playSfx("click", 1.04);
          this.simRef?.selectHub(cfg.id);
        });
        this.hubs[cfg.id] = {
          id: cfg.id,
          sprite,
          ring,
          labelBg,
          labelText,
          alertDot,
          baseScale: cfg.scale
        };
      });
      const duneCoords = [
        { x: 1555, y: 315, scale: 0.62 },
        { x: 1140, y: 505, scale: 0.56 },
        { x: 1365, y: 475, scale: 0.48 }
      ];
      duneCoords.forEach((d) => {
        const dune = this.add.image(d.x, d.y, "hazard_dune");
        dune.setScale(d.scale);
        dune.setDepth(24);
        dune.setAlpha(0);
        dune.setVisible(false);
        this.duneSprites.push(dune);
      });
      this.sandHaze = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 14255926, 0).setOrigin(0, 0).setScrollFactor(0).setDepth(90);
      for (let i = 0; i < 34; i++) {
        const w = import_phaser.default.Math.Between(36, 110);
        const h = import_phaser.default.Math.Between(3, 8);
        const px = import_phaser.default.Math.Between(0, Math.max(1280, this.scale.width));
        const py = import_phaser.default.Math.Between(0, Math.max(720, this.scale.height));
        const p = this.add.ellipse(px, py, w, h, i % 3 === 0 ? 16176025 : 14916431, 0).setScrollFactor(0).setDepth(91);
        p.setRotation(-0.18);
        this.dustParticles.push({
          gfx: p,
          speedX: import_phaser.default.Math.Between(210, 420),
          speedY: import_phaser.default.Math.Between(28, 86),
          baseAlpha: import_phaser.default.Math.FloatBetween(0.18, 0.44),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
      this.applyResponsiveCamera(this.scale.width, this.scale.height);
      this.input.on("pointerdown", (pointer) => {
        this.soundRef?.unlockAndStartBgm();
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
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
          this.dragMoved = true;
          const zoom = this.cameras.main.zoom || 1;
          this.cameras.main.scrollX = this.camStartX - dx / zoom;
          this.cameras.main.scrollY = this.camStartY - dy / zoom;
        }
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      this.onResizeBound = (gameSize) => {
        this.applyResponsiveCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      if (this.simRef) {
        this.onStateChangedBound = (snap) => this.syncFromState(snap);
        this.onActionPerformedBound = (payload) => this.playActionVisual(payload);
        this.onSeasonAdvancedBound = (payload) => this.onSeasonAdvanced(payload);
        this.simRef.on("stateChanged", this.onStateChangedBound);
        this.simRef.on("actionPerformed", this.onActionPerformedBound);
        this.simRef.on("seasonAdvanced", this.onSeasonAdvancedBound);
        this.syncFromState(this.simRef.getSnapshot());
      }
      this.spawnGrainBarge(false);
      this.time.delayedCall(900, () => this.spawnCamelCaravan(false));
      this.events.once("shutdown", () => {
        if (this.onResizeBound) this.scale.off("resize", this.onResizeBound);
        if (this.simRef) {
          if (this.onStateChangedBound) this.simRef.off("stateChanged", this.onStateChangedBound);
          if (this.onActionPerformedBound) this.simRef.off("actionPerformed", this.onActionPerformedBound);
          if (this.onSeasonAdvancedBound) this.simRef.off("seasonAdvanced", this.onSeasonAdvancedBound);
        }
      });
    }
    applyResponsiveCamera(width, height) {
      const cam = this.cameras?.main;
      if (!cam) return;
      const isPortrait = height > width * 1.05;
      const coverZoom = Math.max(width / WORLD_W, height / WORLD_H);
      const zoom = isPortrait ? Math.max(coverZoom, 0.78) : Math.max(coverZoom, 0.65);
      cam.setZoom(zoom);
      cam.centerOn(FOCUS_CENTER_X, FOCUS_CENTER_Y);
      if (this.sandHaze) {
        this.sandHaze.setSize(width, height);
      }
    }
    focusHub(hubId) {
      const meta = HUB_META[hubId];
      if (!meta || !this.cameras?.main) return;
      this.cameras.main.pan(meta.mapX, meta.mapY + 25, 360, "Sine.easeInOut");
    }
    syncFromState(snap) {
      this.targetSandstorm = snap.seasonType === "sandstorm" ? 1 : 0;
      this.soundRef?.setSandstormActive(snap.seasonType === "sandstorm" && snap.screen === "playing");
      this.duneSprites.forEach((dune, idx) => {
        if (snap.duneBlocked) {
          dune.setVisible(true);
          this.tweens.add({
            targets: dune,
            alpha: 0.94,
            duration: 450 + idx * 120,
            ease: "Quad.easeOut"
          });
        } else if (dune.visible) {
          this.tweens.add({
            targets: dune,
            alpha: 0,
            duration: 380,
            onComplete: () => dune.setVisible(false)
          });
        }
      });
      Object.keys(this.hubs).forEach((id) => {
        const hv = this.hubs[id];
        if (!hv) return;
        const isSelected = snap.selectedHub === id;
        hv.ring.setStrokeStyle(isSelected ? 5 : 2, isSelected ? 16769154 : 16043894, isSelected ? 0.95 : 0);
        hv.ring.setFillStyle(15909198, isSelected ? 0.22 : 0);
        hv.sprite.setScale(isSelected ? hv.baseScale * 1.05 : hv.baseScale);
        let needsAttention = false;
        if (id === "river_port" && snap.resources.grain < 14) needsAttention = true;
        if (id === "caravan_gate" && (snap.duneBlocked || snap.resources.paper < 8)) needsAttention = true;
        if (id === "oasis_wells" && (snap.resources.water < 15 || snap.wellIntegrity < 65)) needsAttention = true;
        if (id === "festival_plaza" && snap.resources.manuscripts >= 5 && snap.resources.grain >= 14 && snap.resources.water >= 12) {
          needsAttention = true;
        }
        hv.alertDot.setVisible(snap.screen === "playing" && needsAttention);
      });
      if (snap.selectedHub) {
        this.focusHub(snap.selectedHub);
      }
    }
    onSeasonAdvanced(payload) {
      this.targetSandstorm = payload.sandstorm ? 1 : 0;
      if (payload.seasonType === "flood") {
        this.spawnGrainBarge(true);
      } else if (payload.seasonType === "trade_peak") {
        this.spawnCamelCaravan(true);
      } else if (payload.sandstorm) {
        this.soundRef?.playSfx("alert");
      }
    }
    playActionVisual(payload) {
      const meta = HUB_META[payload.hub];
      if (!meta) return;
      this.spawnFloatingText(meta.mapX, meta.mapY - 50, payload.floatText);
      if (payload.tokenType === "barge") {
        this.soundRef?.playSfx("barge");
        this.spawnGrainBarge(true);
      } else if (payload.tokenType === "caravan") {
        this.soundRef?.playSfx("caravan");
        this.spawnCamelCaravan(true);
      } else if (payload.tokenType === "manuscript") {
        this.soundRef?.playSfx("page");
        this.spawnManuscriptBurst(meta.mapX, meta.mapY - 20, 2);
      } else if (payload.tokenType === "water") {
        this.soundRef?.playSfx("well");
        this.spawnWaterRipple(meta.mapX, meta.mapY + 12);
      } else if (payload.tokenType === "festival") {
        this.soundRef?.playSfx("festival");
        this.spawnManuscriptBurst(meta.mapX, meta.mapY - 24, 3);
        this.spawnFestivalGlow(meta.mapX, meta.mapY);
      } else if (payload.tokenType === "dune_clear") {
        this.soundRef?.playSfx("well", 0.88);
      }
    }
    spawnGrainBarge(express) {
      const barge = this.add.image(110, 565, "token_barge");
      barge.setScale(express ? 0.56 : 0.46);
      barge.setDepth(22);
      this.tweens.add({
        targets: barge,
        x: 495,
        y: 775,
        duration: express ? 1900 : 4800,
        ease: "Sine.easeInOut",
        onComplete: () => {
          this.tweens.add({
            targets: barge,
            x: 1120,
            y: 875,
            alpha: 0,
            duration: express ? 2100 : 4600,
            ease: "Sine.easeIn",
            onComplete: () => barge.destroy()
          });
        }
      });
    }
    spawnCamelCaravan(express) {
      const camel = this.add.image(1885, 225, "token_caravan");
      camel.setScale(express ? 0.36 : 0.3);
      camel.setDepth(23);
      this.tweens.add({
        targets: camel,
        x: 1475,
        y: 355,
        duration: express ? 1800 : 4600,
        ease: "Sine.easeInOut",
        onComplete: () => {
          this.tweens.add({
            targets: camel,
            alpha: 0,
            duration: 600,
            onComplete: () => camel.destroy()
          });
        }
      });
    }
    spawnManuscriptBurst(x, y, count) {
      for (let i = 0; i < count; i++) {
        const offsetX = (i - (count - 1) / 2) * 46;
        const ms = this.add.image(x + offsetX, y, "token_manuscript");
        ms.setScale(0.24);
        ms.setDepth(45);
        this.tweens.add({
          targets: ms,
          y: y - 95,
          alpha: { from: 1, to: 0 },
          scale: 0.34,
          duration: 1350 + i * 160,
          ease: "Cubic.easeOut",
          onComplete: () => ms.destroy()
        });
      }
    }
    spawnWaterRipple(x, y) {
      for (let i = 0; i < 2; i++) {
        const ripple = this.add.circle(x, y, 28, 3907268, 0.14);
        ripple.setStrokeStyle(4, 8378613, 0.9);
        ripple.setDepth(35);
        this.tweens.add({
          targets: ripple,
          scale: 3.1 + i * 0.7,
          alpha: 0,
          delay: i * 220,
          duration: 950,
          ease: "Sine.easeOut",
          onComplete: () => ripple.destroy()
        });
      }
    }
    spawnFestivalGlow(x, y) {
      const glow = this.add.circle(x, y, 42, 16765286, 0.38);
      glow.setStrokeStyle(6, 16771235, 0.95);
      glow.setDepth(35);
      this.tweens.add({
        targets: glow,
        scale: 3.8,
        alpha: 0,
        duration: 1150,
        ease: "Cubic.easeOut",
        onComplete: () => glow.destroy()
      });
    }
    spawnFloatingText(x, y, msg) {
      const txt = this.add.text(x, y, msg, {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: "24px",
        fontStyle: "bold",
        color: "#fff6d8",
        stroke: "#2b1b12",
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(50);
      this.tweens.add({
        targets: txt,
        y: y - 78,
        alpha: 0,
        duration: 1650,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.elapsed += dt;
      this.soundRef?.update(dt);
      this.ambientTimer += dt;
      if (this.ambientTimer >= 7.5) {
        this.ambientTimer = 0;
        if (Math.random() < 0.55) {
          this.spawnGrainBarge(false);
        } else {
          this.spawnCamelCaravan(false);
        }
      }
      this.sandstormIntensity += (this.targetSandstorm - this.sandstormIntensity) * Math.min(1, dt * 2.4);
      const pulse = 0.84 + 0.16 * Math.sin(this.elapsed * 1.45);
      if (this.sandHaze) {
        this.sandHaze.setFillStyle(14254120, this.sandstormIntensity * 0.34 * pulse);
      }
      const vw = this.scale.width;
      const vh = this.scale.height;
      for (const p of this.dustParticles) {
        if (this.sandstormIntensity > 0.02) {
          p.gfx.x -= p.speedX * dt;
          p.gfx.y += p.speedY * dt + Math.sin(this.elapsed * 2.1 + p.phase) * 14 * dt;
          if (p.gfx.x < -120) p.gfx.x = vw + 120;
          if (p.gfx.y > vh + 40) p.gfx.y = -20;
          p.gfx.setAlpha(p.baseAlpha * this.sandstormIntensity * pulse);
        } else {
          p.gfx.setAlpha(0);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/SettlementSim.ts
  var SEASON_CYCLE = ["flood", "trade_peak", "sandstorm"];
  var SettlementSim = class extends eventemitter3_default {
    screen = "title";
    season = 1;
    maxSeasons = 12;
    actionsLeft = 3;
    maxActions = 3;
    resources = {
      grain: 26,
      paper: 14,
      water: 28,
      manuscripts: 4,
      renown: 15,
      cowries: 42
    };
    scribes = 2;
    maxScribes = 5;
    archiveTier = 1;
    maxArchiveTier = 4;
    wellIntegrity = 100;
    irrigationLevel = 0;
    maxIrrigationLevel = 3;
    duneBlocked = false;
    crisisStrikes = 0;
    selectedHub = null;
    targetRenown = 120;
    targetArchiveTier = 3;
    outcome = "none";
    outcomeTitle = "";
    outcomeReason = "";
    festivalsHosted = 0;
    manuscriptsCreatedTotal = 4;
    lastEventBanner = "Niger waters rise gently. Sankore\u2019s scribes await your stewardship.";
    unlockedConcepts = /* @__PURE__ */ new Set();
    tutorialActive = true;
    tutorialStepIndex = 0;
    paused = false;
    bestRenown = 0;
    logs = [];
    constructor(bestRenown = 0) {
      super();
      this.bestRenown = bestRenown;
    }
    getSeasonType(seasonNum = this.season) {
      return SEASON_CYCLE[(seasonNum - 1) % SEASON_CYCLE.length];
    }
    getArchiveCapacity(tier = this.archiveTier) {
      return 10 + (tier - 1) * 10;
    }
    startNewGame(skipTutorial = false) {
      this.screen = "playing";
      this.season = 1;
      this.actionsLeft = this.maxActions;
      this.resources = {
        grain: 26,
        paper: 14,
        water: 28,
        manuscripts: 4,
        renown: 15,
        cowries: 42
      };
      this.scribes = 2;
      this.archiveTier = 1;
      this.wellIntegrity = 100;
      this.irrigationLevel = 0;
      this.duneBlocked = false;
      this.crisisStrikes = 0;
      this.selectedHub = null;
      this.outcome = "none";
      this.outcomeTitle = "";
      this.outcomeReason = "";
      this.festivalsHosted = 0;
      this.manuscriptsCreatedTotal = 4;
      this.unlockedConcepts.clear();
      this.tutorialActive = !skipTutorial;
      this.tutorialStepIndex = 0;
      this.paused = false;
      this.lastEventBanner = "Season 1 \u2014 Niger Flood Season: Barges are cheap and wells are full!";
      this.logs = [
        {
          season: 1,
          seasonType: "flood",
          headline: "Appointed Steward of Sankore",
          details: "Begin balancing river grain, Saharan paper, oasis water, and scholarly archives."
        }
      ];
      this.emitState();
    }
    setPaused(paused) {
      this.paused = paused;
      this.emitState();
    }
    setBestRenown(val) {
      if (val > this.bestRenown) {
        this.bestRenown = val;
      }
    }
    selectHub(hub) {
      if (this.screen !== "playing") return;
      this.selectedHub = hub;
      if (this.tutorialActive && this.tutorialStepIndex === 1 && hub !== null) {
        this.tutorialStepIndex = 2;
      }
      this.emitState();
    }
    nextTutorialStep() {
      if (!this.tutorialActive) return;
      if (this.tutorialStepIndex + 1 >= TUTORIAL_STEPS.length) {
        this.tutorialActive = false;
      } else {
        this.tutorialStepIndex += 1;
      }
      this.emitState();
    }
    skipTutorial() {
      if (!this.tutorialActive) return;
      this.tutorialActive = false;
      this.emitState();
    }
    getLogs() {
      return this.logs.slice(-8).reverse();
    }
    getHubActions(hub) {
      const sType = this.getSeasonType();
      const hasAp = this.actionsLeft > 0;
      const apReason = hasAp ? void 0 : "No Steward Orders left \u2014 advance season";
      const r = this.resources;
      if (hub === "river_port") {
        const bargeCost = sType === "flood" ? 8 : 12;
        const sellReward = sType === "trade_peak" ? 24 : 18;
        return [
          {
            id: "charter_barge",
            hub,
            label: "Charter Grain Barge",
            summary: sType === "flood" ? "Flood Season discount! High river carries full grain pinasses." : "Send a river barge to bring fresh millet and rice.",
            costText: `${bargeCost} Cowries \xB7 1 Order`,
            effectText: "+18 Grain",
            canAfford: hasAp && r.cowries >= bargeCost,
            disabledReason: !hasAp ? apReason : r.cowries < bargeCost ? "Need more Cowries" : void 0,
            highlight: r.grain < 14
          },
          {
            id: "sell_grain",
            hub,
            label: "Trade Surplus Grain",
            summary: "Sell extra grain to passing merchants for treasury Cowries.",
            costText: "12 Grain \xB7 1 Order",
            effectText: `+${sellReward} Cowries`,
            canAfford: hasAp && r.grain >= 12,
            disabledReason: !hasAp ? apReason : r.grain < 12 ? "Need at least 12 Grain" : void 0
          }
        ];
      }
      if (hub === "caravan_gate") {
        const basePaperCost = sType === "trade_peak" ? 10 : 14;
        const paperCost = basePaperCost + (this.duneBlocked ? 4 : 0);
        const tollGain = sType === "trade_peak" ? 28 : sType === "sandstorm" ? 14 : 20;
        const actions = [
          {
            id: "import_paper",
            hub,
            label: "Import Paper Caravan",
            summary: this.duneBlocked ? "Shifting dunes add +4 Cowries until cleared!" : sType === "trade_peak" ? "Trade Peak discount on fine Saharan paper reams!" : "Bring camel loads of writing paper for Sankore scribes.",
            costText: `${paperCost} Cowries \xB7 1 Order`,
            effectText: "+14 Paper",
            canAfford: hasAp && r.cowries >= paperCost,
            disabledReason: !hasAp ? apReason : r.cowries < paperCost ? "Need more Cowries" : void 0,
            highlight: r.paper < 8
          },
          {
            id: "collect_tolls",
            hub,
            label: "Collect Caravan Tolls",
            summary: sType === "trade_peak" ? "Busy dry-season caravans pay generous gate duties!" : "Gather safe-passage duties from salt & gold traders.",
            costText: "1 Order",
            effectText: `+${tollGain} Cowries`,
            canAfford: hasAp,
            disabledReason: apReason,
            highlight: r.cowries < 15
          }
        ];
        if (this.duneBlocked) {
          actions.unshift({
            id: "clear_dunes",
            hub,
            label: "Clear Shifting Dunes",
            summary: "Send work crews to shovel wind-blown sand off the caravan tracks.",
            costText: "8 Cowries \xB7 1 Order",
            effectText: "Removes dune surcharge & saves Water",
            canAfford: hasAp && r.cowries >= 8,
            disabledReason: !hasAp ? apReason : r.cowries < 8 ? "Need 8 Cowries" : void 0,
            highlight: true
          });
        }
        return actions;
      }
      if (hub === "sankore") {
        const nextTier = this.archiveTier + 1;
        const expandMsCost = 4 + this.archiveTier * 2;
        const expandCowryCost = 14 + this.archiveTier * 8;
        const canExpand = this.archiveTier < this.maxArchiveTier;
        const cap = this.getArchiveCapacity();
        return [
          {
            id: "patronize_scribe",
            hub,
            label: `Patronize Scribe Guild (${this.scribes}/${this.maxScribes})`,
            summary: "Sponsor a new guild (+2 Manuscripts & +6 Cowries per season; uses 3 Paper, 3 Grain, 3 Water).",
            costText: "15 Cowries \xB7 1 Order",
            effectText: "+1 Scribe Guild \xB7 +5 Renown",
            canAfford: hasAp && this.scribes < this.maxScribes && r.cowries >= 15,
            disabledReason: !hasAp ? apReason : this.scribes >= this.maxScribes ? "Maximum Scribe Guilds reached" : r.cowries < 15 ? "Need 15 Cowries" : void 0
          },
          {
            id: "commission_folio",
            hub,
            label: "Commission Express Folio",
            summary: "Pay master calligraphers to finish manuscripts right away.",
            costText: "6 Paper \xB7 8 Cowries \xB7 1 Order",
            effectText: "+3 Manuscripts",
            canAfford: hasAp && r.paper >= 6 && r.cowries >= 8 && r.manuscripts < cap,
            disabledReason: !hasAp ? apReason : r.manuscripts >= cap ? "Archive shelves full \u2014 expand or host a festival" : r.paper < 6 ? "Need 6 Paper" : r.cowries < 8 ? "Need 8 Cowries" : void 0
          },
          {
            id: "expand_archive",
            hub,
            label: canExpand ? `Expand Archive to Tier ${nextTier}` : "Grand Archive Complete",
            summary: canExpand ? `Build a larger adobe library wing (+10 shelf capacity, +25 Renown, +6 Cowries/season).` : "Sankore\u2019s Grand Archives stand renowned across the world!",
            costText: canExpand ? `${expandMsCost} Manuscripts \xB7 ${expandCowryCost} Cowries \xB7 1 Order` : "Max Tier",
            effectText: canExpand ? `Archive Tier ${nextTier} \xB7 +25 Renown` : "Mastered",
            canAfford: hasAp && canExpand && r.manuscripts >= expandMsCost && r.cowries >= expandCowryCost,
            disabledReason: !canExpand ? "Already at Max Archive Tier" : !hasAp ? apReason : r.manuscripts < expandMsCost ? `Need ${expandMsCost} Manuscripts` : r.cowries < expandCowryCost ? `Need ${expandCowryCost} Cowries` : void 0,
            highlight: canExpand && r.manuscripts >= expandMsCost && r.cowries >= expandCowryCost
          }
        ];
      }
      if (hub === "oasis_wells") {
        const canIrrigate = this.irrigationLevel < this.maxIrrigationLevel;
        const irrCost = 16 + this.irrigationLevel * 6;
        return [
          {
            id: "maintain_wells",
            hub,
            label: "Dredge & Maintain Wells",
            summary: "Clean silt from the oasis wells to draw fresh water from the water table.",
            costText: "10 Cowries \xB7 1 Order",
            effectText: "+22 Water \xB7 100% Well Integrity",
            canAfford: hasAp && r.cowries >= 10,
            disabledReason: !hasAp ? apReason : r.cowries < 10 ? "Need 10 Cowries" : void 0,
            highlight: r.water < 15 || this.wellIntegrity < 75
          },
          {
            id: "build_irrigation",
            hub,
            label: canIrrigate ? `Stone Irrigation Channels (Lv.${this.irrigationLevel + 1})` : "Irrigation Mastered (Lv.3)",
            summary: canIrrigate ? "Line channels with stone to reduce evaporation (+4 Water/season & softer Sandstorm loss)." : "Oasis water channels are fully stone-lined!",
            costText: canIrrigate ? `${irrCost} Cowries \xB7 1 Order` : "Max Level",
            effectText: canIrrigate ? "+4 Water/season \xB7 Sandstorm shield" : "Active",
            canAfford: hasAp && canIrrigate && r.cowries >= irrCost,
            disabledReason: !canIrrigate ? "Max Irrigation reached" : !hasAp ? apReason : r.cowries < irrCost ? `Need ${irrCost} Cowries` : void 0
          }
        ];
      }
      const festRenown = sType === "trade_peak" ? 38 : 30;
      const festCowries = sType === "trade_peak" ? 26 : 20;
      return [
        {
          id: "host_festival",
          hub,
          label: "Host Manuscript Festival",
          summary: sType === "trade_peak" ? "Dry-Season Trade Peak bonus! Visiting scholars flock to Timbuktu." : "Display Sankore\u2019s finest folios under indigo canopies to boost Civic Renown.",
          costText: "5 Manuscripts \xB7 8 Grain \xB7 6 Water \xB7 1 Order",
          effectText: `+${festRenown} Renown \xB7 +${festCowries} Cowries`,
          canAfford: hasAp && r.manuscripts >= 5 && r.grain >= 8 && r.water >= 6,
          disabledReason: !hasAp ? apReason : r.manuscripts < 5 ? "Need 5 Manuscripts" : r.grain < 8 ? "Need 8 Grain" : r.water < 6 ? "Need 6 Water" : void 0,
          highlight: r.manuscripts >= 5 && r.grain >= 14 && r.water >= 12
        },
        {
          id: "reading_circle",
          hub,
          label: "Public Reading Circle",
          summary: "Host an intimate courtyard lecture sharing newly copied manuscripts.",
          costText: "2 Manuscripts \xB7 1 Order",
          effectText: "+12 Renown \xB7 +10 Cowries",
          canAfford: hasAp && r.manuscripts >= 2,
          disabledReason: !hasAp ? apReason : r.manuscripts < 2 ? "Need 2 Manuscripts" : void 0
        }
      ];
    }
    performAction(actionId) {
      if (this.screen !== "playing" || this.outcome !== "none") return false;
      if (this.actionsLeft <= 0) return false;
      const sType = this.getSeasonType();
      const r = this.resources;
      let hub = "sankore";
      let label = "";
      let floatText = "";
      let tokenType;
      let conceptToTrigger = null;
      switch (actionId) {
        case "charter_barge": {
          const cost = sType === "flood" ? 8 : 12;
          if (r.cowries < cost) return false;
          r.cowries -= cost;
          r.grain += 18;
          hub = "river_port";
          label = "Charter Grain Barge";
          floatText = "+18 Grain";
          tokenType = "barge";
          conceptToTrigger = "supply_chain";
          break;
        }
        case "sell_grain": {
          if (r.grain < 12) return false;
          const gain = sType === "trade_peak" ? 24 : 18;
          r.grain -= 12;
          r.cowries += gain;
          hub = "river_port";
          label = "Trade Surplus Grain";
          floatText = `+${gain} Cowries`;
          tokenType = "barge";
          break;
        }
        case "import_paper": {
          const cost = (sType === "trade_peak" ? 10 : 14) + (this.duneBlocked ? 4 : 0);
          if (r.cowries < cost) return false;
          r.cowries -= cost;
          r.paper += 14;
          hub = "caravan_gate";
          label = "Import Paper Caravan";
          floatText = "+14 Paper";
          tokenType = "caravan";
          conceptToTrigger = "supply_chain";
          break;
        }
        case "collect_tolls": {
          const gain = sType === "trade_peak" ? 28 : sType === "sandstorm" ? 14 : 20;
          r.cowries += gain;
          hub = "caravan_gate";
          label = "Collect Caravan Tolls";
          floatText = `+${gain} Cowries`;
          tokenType = "caravan";
          break;
        }
        case "clear_dunes": {
          if (!this.duneBlocked || r.cowries < 8) return false;
          r.cowries -= 8;
          this.duneBlocked = false;
          r.renown += 4;
          hub = "caravan_gate";
          label = "Clear Shifting Dunes";
          floatText = "Routes Cleared! +4 Renown";
          tokenType = "dune_clear";
          break;
        }
        case "patronize_scribe": {
          if (this.scribes >= this.maxScribes || r.cowries < 15) return false;
          r.cowries -= 15;
          this.scribes += 1;
          r.renown += 5;
          hub = "sankore";
          label = "Patronize Scribe Guild";
          floatText = "+1 Scribe \xB7 +5 Renown";
          tokenType = "manuscript";
          conceptToTrigger = "patronage";
          break;
        }
        case "commission_folio": {
          const cap = this.getArchiveCapacity();
          if (r.paper < 6 || r.cowries < 8 || r.manuscripts >= cap) return false;
          r.paper -= 6;
          r.cowries -= 8;
          const added = Math.min(3, cap - r.manuscripts);
          r.manuscripts += added;
          this.manuscriptsCreatedTotal += added;
          hub = "sankore";
          label = "Commission Express Folio";
          floatText = `+${added} Manuscripts`;
          tokenType = "manuscript";
          conceptToTrigger = "patronage";
          break;
        }
        case "expand_archive": {
          if (this.archiveTier >= this.maxArchiveTier) return false;
          const msCost = 4 + this.archiveTier * 2;
          const cowryCost = 14 + this.archiveTier * 8;
          if (r.manuscripts < msCost || r.cowries < cowryCost) return false;
          r.manuscripts -= msCost;
          r.cowries -= cowryCost;
          this.archiveTier += 1;
          r.renown += 25;
          hub = "sankore";
          label = `Archive Tier ${this.archiveTier}`;
          floatText = `Tier ${this.archiveTier}! +25 Renown`;
          tokenType = "manuscript";
          conceptToTrigger = "archive_preservation";
          break;
        }
        case "maintain_wells": {
          if (r.cowries < 10) return false;
          r.cowries -= 10;
          r.water += 22;
          this.wellIntegrity = 100;
          hub = "oasis_wells";
          label = "Dredge & Maintain Wells";
          floatText = "+22 Water";
          tokenType = "water";
          break;
        }
        case "build_irrigation": {
          if (this.irrigationLevel >= this.maxIrrigationLevel) return false;
          const cost = 16 + this.irrigationLevel * 6;
          if (r.cowries < cost) return false;
          r.cowries -= cost;
          this.irrigationLevel += 1;
          r.water += 6;
          hub = "oasis_wells";
          label = `Stone Irrigation Lv.${this.irrigationLevel}`;
          floatText = "+4 Water/Season";
          tokenType = "water";
          break;
        }
        case "host_festival": {
          if (r.manuscripts < 5 || r.grain < 8 || r.water < 6) return false;
          const renownGain = sType === "trade_peak" ? 38 : 30;
          const cowryGain = sType === "trade_peak" ? 26 : 20;
          r.manuscripts -= 5;
          r.grain -= 8;
          r.water -= 6;
          r.renown += renownGain;
          r.cowries += cowryGain;
          this.festivalsHosted += 1;
          hub = "festival_plaza";
          label = "Manuscript Festival";
          floatText = `+${renownGain} Renown \xB7 +${cowryGain} Cowries`;
          tokenType = "festival";
          conceptToTrigger = "civic_renown";
          break;
        }
        case "reading_circle": {
          if (r.manuscripts < 2) return false;
          r.manuscripts -= 2;
          r.renown += 12;
          r.cowries += 10;
          hub = "festival_plaza";
          label = "Public Reading Circle";
          floatText = "+12 Renown \xB7 +10 Cowries";
          tokenType = "festival";
          conceptToTrigger = "civic_renown";
          break;
        }
        default:
          return false;
      }
      this.actionsLeft -= 1;
      this.lastEventBanner = `${label}: ${floatText}`;
      if (this.resources.renown > this.bestRenown) {
        this.bestRenown = this.resources.renown;
      }
      this.emit("actionPerformed", { actionId, hub, label, floatText, tokenType });
      if (conceptToTrigger) {
        this.tryUnlockConcept(conceptToTrigger);
      }
      this.checkEarlyVictory();
      this.emitState();
      return true;
    }
    computeForecast() {
      const nextSeasonNum = Math.min(this.season + 1, this.maxSeasons);
      const nextType = this.getSeasonType(nextSeasonNum);
      const curType = this.getSeasonType(this.season);
      const grainUse = 4 + this.scribes * 3;
      const grainIn = curType === "flood" ? 4 : 0;
      const activeScribes = Math.min(this.scribes, Math.floor(this.resources.paper / 3));
      const paperUse = activeScribes * 3;
      const cap = this.getArchiveCapacity();
      const rawMs = activeScribes * 2;
      const msGain = Math.max(0, Math.min(rawMs, cap - this.resources.manuscripts));
      let waterUse = 4 + this.scribes * 3;
      if (curType === "trade_peak") waterUse += 4;
      if (curType === "sandstorm") {
        waterUse += Math.max(3, 9 - this.irrigationLevel * 2);
        if (this.duneBlocked) waterUse += 3;
      }
      const wellFactor = this.wellIntegrity < 65 ? -3 : 0;
      const floodWater = curType === "flood" ? 6 : 0;
      const waterIn = 4 + this.irrigationLevel * 4 + floodWater + wellFactor;
      const cowryIn = 6 + this.scribes * 5 + (this.archiveTier - 1) * 6;
      const renownIn = this.archiveTier >= 2 ? (this.archiveTier - 1) * 3 : 0;
      const warnings = [];
      if (this.resources.grain + grainIn - grainUse <= 0) {
        warnings.push("Grain shortage! Charter a Grain Barge at the River Port.");
      }
      if (this.resources.water + waterIn - waterUse <= 0) {
        warnings.push("Water table low! Dredge the Oasis Wells.");
      }
      if (activeScribes < this.scribes) {
        warnings.push("Low Paper: some scribes will sit idle unless you import Paper.");
      }
      if (this.resources.manuscripts + rawMs > cap) {
        warnings.push("Archive shelves nearly full: Expand Archives or host a Festival.");
      }
      if (nextType === "sandstorm") {
        warnings.push("Forecast: Harmattan Sandstorm arrives next season \u2014 stock Water!");
      }
      return {
        grain: grainIn - grainUse,
        paper: -paperUse,
        water: waterIn - waterUse,
        manuscripts: msGain,
        cowries: cowryIn,
        renown: renownIn,
        nextSeasonType: nextType,
        nextSeasonName: SEASON_META[nextType].name,
        warnings
      };
    }
    advanceSeason() {
      if (this.screen !== "playing" || this.outcome !== "none") return;
      if (this.tutorialActive) {
        this.tutorialActive = false;
      }
      const forecast = this.computeForecast();
      const r = this.resources;
      r.grain = Math.max(0, r.grain + forecast.grain);
      r.paper = Math.max(0, r.paper + forecast.paper);
      r.water = Math.max(0, r.water + forecast.water);
      r.manuscripts = Math.min(this.getArchiveCapacity(), r.manuscripts + forecast.manuscripts);
      this.manuscriptsCreatedTotal += forecast.manuscripts;
      r.cowries += forecast.cowries;
      r.renown += forecast.renown;
      const curType = this.getSeasonType(this.season);
      const wear = curType === "sandstorm" ? 24 : curType === "trade_peak" ? 14 : 6;
      this.wellIntegrity = Math.max(30, this.wellIntegrity - wear);
      let crisisNote = "";
      if (r.grain === 0 || r.water === 0) {
        this.crisisStrikes += 1;
        const missing = r.grain === 0 && r.water === 0 ? "Grain & Water" : r.grain === 0 ? "Grain" : "Water";
        r.renown = Math.max(0, r.renown - 8);
        crisisNote = `Crisis Warning (${this.crisisStrikes}/2): Timbuktu ran out of ${missing}!`;
      } else if (this.crisisStrikes > 0) {
        this.crisisStrikes = 0;
      }
      if (r.renown > this.bestRenown) {
        this.bestRenown = r.renown;
      }
      if (this.crisisStrikes >= 2) {
        this.finishGame(
          "defeat",
          "Supply Crisis in Timbuktu",
          "Two consecutive seasons without Grain or Water forced scholars to leave Sankore. Balance river barges and oasis wells earlier next time!"
        );
        return;
      }
      if (r.cowries <= 0 && r.grain < 12 && r.manuscripts < 2) {
        this.finishGame(
          "defeat",
          "Treasury Exhausted",
          "With an empty treasury and no trade goods left, Timbuktu could not fund barges or caravans. Collect Caravan Tolls during Trade Peaks!"
        );
        return;
      }
      if (this.season >= this.maxSeasons) {
        if (r.renown >= 100 && this.archiveTier >= 2) {
          this.finishGame(
            "victory",
            "Golden Age of Sankore!",
            `Across 12 seasons you preserved ${this.manuscriptsCreatedTotal} manuscripts, reached Archive Tier ${this.archiveTier}, and earned ${r.renown} Civic Renown!`
          );
        } else {
          this.finishGame(
            "defeat",
            "Stewardship Term Complete",
            `You sustained Timbuktu through 12 seasons with ${r.renown} Civic Renown and Archive Tier ${this.archiveTier}, just short of the Golden Age goal (120 Renown & Tier 3). Try hosting more Manuscript Festivals!`
          );
        }
        return;
      }
      this.season += 1;
      this.actionsLeft = this.maxActions;
      const newType = this.getSeasonType(this.season);
      this.duneBlocked = newType === "sandstorm";
      const sMeta = SEASON_META[newType];
      const headline = crisisNote || `Season ${this.season}: ${sMeta.name} \u2014 ${sMeta.summary}`;
      this.lastEventBanner = headline;
      this.logs.push({
        season: this.season,
        seasonType: newType,
        headline: sMeta.name,
        details: `Produced +${forecast.manuscripts} Manuscripts, +${forecast.cowries} Cowries.${crisisNote ? " " + crisisNote : ""}`
      });
      this.emit("seasonAdvanced", {
        season: this.season,
        seasonType: newType,
        headline,
        sandstorm: newType === "sandstorm"
      });
      if (newType === "trade_peak") {
        this.tryUnlockConcept("trade_peak");
      } else if (newType === "sandstorm") {
        this.tryUnlockConcept("water_table");
      }
      this.checkEarlyVictory();
      this.emitState();
    }
    checkEarlyVictory() {
      if (this.outcome === "none" && this.resources.renown >= this.targetRenown && this.archiveTier >= this.targetArchiveTier) {
        this.finishGame(
          "victory",
          "Sankore Shines Across the Sahara!",
          `Remarkable stewardship! By Season ${this.season} you reached ${this.resources.renown} Civic Renown and Archive Tier ${this.archiveTier}, making Timbuktu a beacon of world scholarship.`
        );
      }
    }
    finishGame(outcome, title, reason) {
      this.outcome = outcome;
      this.outcomeTitle = title;
      this.outcomeReason = reason;
      this.screen = "gameover";
      this.selectedHub = null;
      if (this.resources.renown > this.bestRenown) {
        this.bestRenown = this.resources.renown;
      }
      const snap = this.getSnapshot();
      this.emit("stateChanged", snap);
      this.emit("gameOver", snap);
    }
    tryUnlockConcept(id) {
      if (!CONCEPTS[id] || this.unlockedConcepts.has(id)) return;
      this.unlockedConcepts.add(id);
      this.emit("conceptUnlocked", id);
    }
    getSnapshot() {
      const seasonType = this.getSeasonType();
      return {
        screen: this.screen,
        season: this.season,
        maxSeasons: this.maxSeasons,
        year: Math.floor((this.season - 1) / 3) + 1,
        seasonType,
        seasonName: SEASON_META[seasonType].name,
        actionsLeft: this.actionsLeft,
        maxActions: this.maxActions,
        resources: { ...this.resources },
        scribes: this.scribes,
        maxScribes: this.maxScribes,
        archiveTier: this.archiveTier,
        maxArchiveTier: this.maxArchiveTier,
        archiveCapacity: this.getArchiveCapacity(),
        wellIntegrity: this.wellIntegrity,
        irrigationLevel: this.irrigationLevel,
        maxIrrigationLevel: this.maxIrrigationLevel,
        duneBlocked: this.duneBlocked,
        crisisStrikes: this.crisisStrikes,
        selectedHub: this.selectedHub,
        targetRenown: this.targetRenown,
        targetArchiveTier: this.targetArchiveTier,
        outcome: this.outcome,
        outcomeTitle: this.outcomeTitle,
        outcomeReason: this.outcomeReason,
        festivalsHosted: this.festivalsHosted,
        manuscriptsCreatedTotal: this.manuscriptsCreatedTotal,
        forecast: this.computeForecast(),
        lastEventBanner: this.lastEventBanner,
        unlockedConcepts: Array.from(this.unlockedConcepts),
        tutorialActive: this.tutorialActive,
        tutorialStepIndex: this.tutorialStepIndex,
        paused: this.paused,
        bestRenown: this.bestRenown
      };
    }
    emitState() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    sound;
    root;
    ledgerOpen = false;
    ledgerTab = "forecast";
    activeConceptId = null;
    lastSnap;
    // Cached containers
    titleEl;
    topBarEl;
    bannerEl;
    hubDrawerEl;
    dockEl;
    tutorialEl;
    conceptModalEl;
    ledgerModalEl;
    summaryModalEl;
    constructor(root, sim, sound) {
      this.root = root;
      this.sim = sim;
      this.sound = sound;
      this.lastSnap = sim.getSnapshot();
      this.buildShell();
      this.bindSimEvents();
      this.render(this.lastSnap);
    }
    buildShell() {
      this.root.innerHTML = `
      <div id="title-overlay" class="overlay-screen">
        <div class="title-card">
          <div class="eyebrow">1386 \xB7 TIMBUKTU \xB7 NIGER RIVER BEND</div>
          <h1 class="game-title">Sankore Supply Steward</h1>
          <p class="title-subtitle">
            Balance Niger grain barges, Saharan paper caravans, oasis wells, and scribe patronage to grow Timbuktu\u2019s legendary libraries across 12 seasons.
          </p>
          <div class="title-pillars">
            <div class="pillar"><strong>Feed &amp; Water</strong><span>Grain Barges &amp; Oasis Wells</span></div>
            <div class="pillar"><strong>Copy Folios</strong><span>Paper Caravans &amp; Scribes</span></div>
            <div class="pillar"><strong>Inspire Renown</strong><span>Archives &amp; Festivals</span></div>
          </div>
          <div class="title-actions">
            <button id="btn-start-game" class="btn btn-primary btn-lg" type="button">Begin Stewardship</button>
            <button id="btn-start-skip" class="btn btn-secondary" type="button">Quick Start (Skip Tutorial)</button>
          </div>
          <div id="title-best-score" class="best-badge"></div>
        </div>
      </div>

      <header id="top-hud" class="hud-top hidden">
        <div class="hud-row hud-row-meta">
          <div class="season-pill" id="hud-season-pill">
            <span id="hud-season-num">Season 1/12</span>
            <span class="dot">\xB7</span>
            <span id="hud-season-name">Flood Season</span>
          </div>
          <div class="goal-pill" id="hud-goal-pill">
            Goal: <strong>120 Renown</strong> &amp; <strong>Tier 3</strong>
          </div>
          <div class="hud-controls">
            <button id="btn-ledger" class="btn btn-chip" type="button" aria-label="Open Supply Ledger">Ledger</button>
            <button id="btn-mute" class="btn btn-chip" type="button" aria-label="Toggle Audio">Sound On</button>
            <button id="btn-next-season" class="btn btn-primary btn-chip" type="button">Next Season</button>
          </div>
        </div>
        <div class="hud-row hud-resources" id="hud-resources"></div>
      </header>

      <div id="event-banner" class="event-banner hidden"></div>

      <aside id="tutorial-card" class="tutorial-card hidden" role="dialog" aria-label="Interactive Tutorial"></aside>

      <section id="hub-drawer" class="hub-drawer hidden" aria-label="Hub Actions"></section>

      <nav id="hub-dock" class="hub-dock hidden" aria-label="Timbuktu Hubs"></nav>

      <div id="concept-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true"></div>
      <div id="ledger-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true"></div>
      <div id="summary-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true"></div>
    `;
      this.titleEl = this.root.querySelector("#title-overlay");
      this.topBarEl = this.root.querySelector("#top-hud");
      this.bannerEl = this.root.querySelector("#event-banner");
      this.hubDrawerEl = this.root.querySelector("#hub-drawer");
      this.dockEl = this.root.querySelector("#hub-dock");
      this.tutorialEl = this.root.querySelector("#tutorial-card");
      this.conceptModalEl = this.root.querySelector("#concept-modal");
      this.ledgerModalEl = this.root.querySelector("#ledger-modal");
      this.summaryModalEl = this.root.querySelector("#summary-modal");
      this.root.querySelector("#btn-start-game")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("festival", 1);
        this.sim.startNewGame(false);
      });
      this.root.querySelector("#btn-start-skip")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("click", 1);
        this.sim.startNewGame(true);
      });
      this.root.querySelector("#btn-ledger")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("page", 1);
        this.ledgerOpen = !this.ledgerOpen;
        this.renderLedger(this.lastSnap);
      });
      this.root.querySelector("#btn-mute")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.toggleMute();
        this.updateMuteButton();
      });
      this.root.querySelector("#btn-next-season")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("click", 0.92);
        this.sim.advanceSeason();
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", (snap) => {
        this.lastSnap = snap;
        this.render(snap);
      });
      this.sim.on("conceptUnlocked", (conceptId) => {
        this.activeConceptId = conceptId;
        this.renderConceptModal();
      });
      this.sim.on("gameOver", (snap) => {
        this.activeConceptId = null;
        this.ledgerOpen = false;
        this.sound.setSandstormActive(false);
        this.sound.playSfx(snap.outcome === "victory" ? "victory" : "alert");
        this.render(snap);
      });
    }
    dismissConcept() {
      if (!this.activeConceptId) return;
      this.activeConceptId = null;
      this.renderConceptModal();
    }
    updateMuteButton() {
      const btn = this.root.querySelector("#btn-mute");
      if (btn) {
        btn.textContent = this.sound.isMuted() ? "Muted" : "Sound On";
      }
    }
    render(snap) {
      const isTitle = snap.screen === "title";
      const isPlaying = snap.screen === "playing";
      const isGameOver = snap.screen === "gameover";
      this.titleEl.classList.toggle("hidden", !isTitle);
      this.topBarEl.classList.toggle("hidden", !isPlaying);
      this.bannerEl.classList.toggle("hidden", !isPlaying);
      this.dockEl.classList.toggle("hidden", !isPlaying);
      this.summaryModalEl.classList.toggle("hidden", !isGameOver);
      const bestEl = this.root.querySelector("#title-best-score");
      if (bestEl) {
        bestEl.textContent = snap.bestRenown > 0 ? `Best Steward Renown: ${snap.bestRenown}` : "";
      }
      this.updateMuteButton();
      if (isPlaying) {
        this.renderTopBar(snap);
        this.renderBanner(snap);
        this.renderHubDock(snap);
        this.renderHubDrawer(snap);
        this.renderTutorial(snap);
        this.renderLedger(snap);
        this.renderConceptModal();
      } else {
        this.hubDrawerEl.classList.add("hidden");
        this.tutorialEl.classList.add("hidden");
        this.conceptModalEl.classList.add("hidden");
        this.ledgerModalEl.classList.add("hidden");
      }
      if (isGameOver) {
        this.renderSummary(snap);
      }
    }
    renderTopBar(snap) {
      const sMeta = SEASON_META[snap.seasonType];
      const seasonPill = this.root.querySelector("#hud-season-pill");
      const seasonNum = this.root.querySelector("#hud-season-num");
      const seasonName = this.root.querySelector("#hud-season-name");
      const goalPill = this.root.querySelector("#hud-goal-pill");
      const nextBtn = this.root.querySelector("#btn-next-season");
      seasonNum.textContent = `Season ${snap.season}/${snap.maxSeasons}`;
      seasonName.textContent = sMeta.shortLabel;
      if (seasonPill) {
        seasonPill.style.background = sMeta.badgeColor;
      }
      goalPill.innerHTML = `Orders: <strong>${snap.actionsLeft}/${snap.maxActions}</strong> \xB7 Tier <strong>${snap.archiveTier}/${snap.targetArchiveTier}</strong>`;
      if (nextBtn) {
        nextBtn.textContent = snap.actionsLeft === 0 ? "Next Season \u2192" : "End Season";
        nextBtn.classList.toggle("pulse-cta", snap.actionsLeft === 0);
      }
      const r = snap.resources;
      const f = snap.forecast;
      const fmtDelta = (v) => v > 0 ? `+${v}` : `${v}`;
      const clsDelta = (v) => v > 0 ? "pos" : v < 0 ? "neg" : "neu";
      const resEl = this.root.querySelector("#hud-resources");
      resEl.innerHTML = `
      <div class="res-pill ${r.grain < 14 ? "warn" : ""}">
        <span class="res-label">Grain</span>
        <span class="res-val">${r.grain}</span>
        <span class="res-delta ${clsDelta(f.grain)}">${fmtDelta(f.grain)}</span>
      </div>
      <div class="res-pill ${r.paper < 8 ? "warn" : ""}">
        <span class="res-label">Paper</span>
        <span class="res-val">${r.paper}</span>
        <span class="res-delta ${clsDelta(f.paper)}">${fmtDelta(f.paper)}</span>
      </div>
      <div class="res-pill ${r.water < 15 ? "warn" : ""}">
        <span class="res-label">Water</span>
        <span class="res-val">${r.water}</span>
        <span class="res-delta ${clsDelta(f.water)}">${fmtDelta(f.water)}</span>
      </div>
      <div class="res-pill">
        <span class="res-label">Folios</span>
        <span class="res-val">${r.manuscripts}/${snap.archiveCapacity}</span>
        <span class="res-delta ${clsDelta(f.manuscripts)}">${fmtDelta(f.manuscripts)}</span>
      </div>
      <div class="res-pill">
        <span class="res-label">Cowries</span>
        <span class="res-val">${r.cowries}</span>
        <span class="res-delta ${clsDelta(f.cowries)}">${fmtDelta(f.cowries)}</span>
      </div>
      <div class="res-pill renown-pill">
        <span class="res-label">Renown</span>
        <span class="res-val">${r.renown}/${snap.targetRenown}</span>
      </div>
    `;
    }
    renderBanner(snap) {
      const isWarn = snap.crisisStrikes > 0 || snap.duneBlocked;
      this.bannerEl.classList.toggle("banner-warn", isWarn);
      this.bannerEl.textContent = snap.lastEventBanner;
    }
    renderHubDock(snap) {
      const hubIds = [
        "river_port",
        "caravan_gate",
        "sankore",
        "oasis_wells",
        "festival_plaza"
      ];
      this.dockEl.innerHTML = hubIds.map((id) => {
        const meta = HUB_META[id];
        const active = snap.selectedHub === id ? "active" : "";
        const alert = id === "river_port" && snap.resources.grain < 14 || id === "caravan_gate" && (snap.duneBlocked || snap.resources.paper < 8) || id === "oasis_wells" && (snap.resources.water < 15 || snap.wellIntegrity < 65);
        return `<button class="dock-btn ${active}" data-hub="${id}" type="button">
          ${alert ? '<span class="dock-dot"></span>' : ""}
          <span>${meta.shortName}</span>
        </button>`;
      }).join("");
      this.dockEl.querySelectorAll(".dock-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.hub;
          this.sound.unlockAndStartBgm();
          this.sound.playSfx("click", 1.05);
          this.sim.selectHub(this.lastSnap.selectedHub === id ? null : id);
        });
      });
    }
    renderHubDrawer(snap) {
      if (!snap.selectedHub) {
        this.hubDrawerEl.classList.add("hidden");
        return;
      }
      this.hubDrawerEl.classList.remove("hidden");
      const hub = snap.selectedHub;
      const meta = HUB_META[hub];
      const actions = this.sim.getHubActions(hub);
      let statusBadge = "";
      if (hub === "sankore") {
        statusBadge = `Scribes: ${snap.scribes}/${snap.maxScribes} \xB7 Archive Tier ${snap.archiveTier}`;
      } else if (hub === "oasis_wells") {
        statusBadge = `Well Integrity: ${snap.wellIntegrity}% \xB7 Irrigation Lv.${snap.irrigationLevel}`;
      } else if (hub === "caravan_gate") {
        statusBadge = snap.duneBlocked ? "Shifting Dunes Blocking Trail!" : "Caravan Route Clear";
      } else if (hub === "river_port") {
        statusBadge = snap.seasonType === "flood" ? "Flood Season: Barge Discount!" : "Niger Pinasse Port Open";
      } else if (hub === "festival_plaza") {
        statusBadge = `Festivals Hosted: ${snap.festivalsHosted}`;
      }
      this.hubDrawerEl.innerHTML = `
      <div class="drawer-header">
        <div>
          <div class="drawer-title">${meta.name}</div>
          <div class="drawer-sub">${statusBadge}</div>
        </div>
        <button id="btn-close-drawer" class="btn-icon" type="button" aria-label="Close Hub Panel">\u2715</button>
      </div>
      <p class="drawer-desc">${meta.description}</p>
      <div class="action-list">
        ${actions.map(
        (a) => `
          <button class="action-card ${a.highlight && a.canAfford ? "action-highlight" : ""}" data-action="${a.id}" ${a.canAfford ? "" : "disabled"} type="button">
            <div class="action-top">
              <span class="action-name">${a.label}</span>
              <span class="action-effect">${a.effectText}</span>
            </div>
            <div class="action-summary">${a.summary}</div>
            <div class="action-meta">
              <span class="action-cost">${a.costText}</span>
              ${a.disabledReason ? `<span class="action-disabled">${a.disabledReason}</span>` : ""}
            </div>
          </button>
        `
      ).join("")}
      </div>
    `;
      this.hubDrawerEl.querySelector("#btn-close-drawer")?.addEventListener("click", () => {
        this.sound.playSfx("click", 0.9);
        this.sim.selectHub(null);
      });
      this.hubDrawerEl.querySelectorAll(".action-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          const actionId = btn.dataset.action;
          this.sound.unlockAndStartBgm();
          this.sim.performAction(actionId);
        });
      });
    }
    renderTutorial(snap) {
      if (!snap.tutorialActive || this.activeConceptId || this.ledgerOpen) {
        this.tutorialEl.classList.add("hidden");
        return;
      }
      const step = TUTORIAL_STEPS[snap.tutorialStepIndex];
      if (!step) {
        this.tutorialEl.classList.add("hidden");
        return;
      }
      this.tutorialEl.classList.remove("hidden");
      const isLast = snap.tutorialStepIndex === TUTORIAL_STEPS.length - 1;
      this.tutorialEl.innerHTML = `
      <div class="tut-step">Steward Guide \xB7 Step ${snap.tutorialStepIndex + 1} of ${TUTORIAL_STEPS.length}</div>
      <div class="tut-title">${step.title}</div>
      <p class="tut-body">${step.body}</p>
      <div class="tut-tip">${step.tip}</div>
      <div class="tut-actions">
        <button id="btn-tut-skip" class="btn btn-secondary btn-sm" type="button">Skip Guide</button>
        <button id="btn-tut-next" class="btn btn-primary btn-sm" type="button">${isLast ? "Start Stewarding" : "Next Tip \u2192"}</button>
      </div>
    `;
      this.tutorialEl.querySelector("#btn-tut-skip")?.addEventListener("click", () => {
        this.sound.playSfx("click", 0.95);
        this.sim.skipTutorial();
      });
      this.tutorialEl.querySelector("#btn-tut-next")?.addEventListener("click", () => {
        this.sound.playSfx("click", 1.05);
        this.sim.nextTutorialStep();
      });
    }
    renderConceptModal() {
      if (!this.activeConceptId || !CONCEPTS[this.activeConceptId]) {
        this.conceptModalEl.classList.add("hidden");
        return;
      }
      const c = CONCEPTS[this.activeConceptId];
      this.conceptModalEl.classList.remove("hidden");
      this.conceptModalEl.innerHTML = `
      <div class="modal-card concept-card">
        <div class="eyebrow">NEW STEWARDSHIP CONCEPT</div>
        <h2 class="modal-title">${c.term}</h2>
        <div class="concept-sub">${c.subtitle}</div>
        <div class="concept-block">
          <strong>What It Means</strong>
          <p>${c.plainDefinition}</p>
        </div>
        <div class="concept-block">
          <strong>In Timbuktu</strong>
          <p>${c.inGameTip}</p>
        </div>
        <div class="concept-block concept-realworld">
          <strong>Real-World Connection</strong>
          <p>${c.realWorldLink}</p>
        </div>
        <div class="modal-footer">
          <button id="btn-concept-ok" class="btn btn-primary" type="button">Got It!</button>
        </div>
      </div>
    `;
      this.conceptModalEl.querySelector("#btn-concept-ok")?.addEventListener("click", () => {
        this.sound.playSfx("click", 1.02);
        this.dismissConcept();
      });
    }
    renderLedger(snap) {
      if (!this.ledgerOpen) {
        this.ledgerModalEl.classList.add("hidden");
        return;
      }
      this.ledgerModalEl.classList.remove("hidden");
      const r = snap.resources;
      const f = snap.forecast;
      const rows = [
        { name: "Grain (Food)", cur: r.grain, delta: f.grain, end: Math.max(0, r.grain + f.grain) },
        { name: "Paper (Imports)", cur: r.paper, delta: f.paper, end: Math.max(0, r.paper + f.paper) },
        { name: "Water (Wells)", cur: r.water, delta: f.water, end: Math.max(0, r.water + f.water) },
        {
          name: "Manuscripts",
          cur: r.manuscripts,
          delta: f.manuscripts,
          end: Math.min(snap.archiveCapacity, r.manuscripts + f.manuscripts)
        },
        { name: "Cowries (Treasury)", cur: r.cowries, delta: f.cowries, end: r.cowries + f.cowries }
      ];
      const forecastHtml = `
      <p class="ledger-intro">
        <strong>Next Weather:</strong> ${f.nextSeasonName}. Review projected supply &amp; demand before ending Season ${snap.season}.
      </p>
      <table class="ledger-table">
        <thead>
          <tr><th>Resource</th><th>Now</th><th>Season Net</th><th>Projected</th></tr>
        </thead>
        <tbody>
          ${rows.map(
        (row) => `
            <tr>
              <td>${row.name}</td>
              <td>${row.cur}</td>
              <td class="${row.delta >= 0 ? "pos" : "neg"}">${row.delta >= 0 ? "+" : ""}${row.delta}</td>
              <td class="${row.end <= 4 && (row.name.startsWith("Grain") || row.name.startsWith("Water")) ? "neg" : ""}"><strong>${row.end}</strong></td>
            </tr>
          `
      ).join("")}
        </tbody>
      </table>
      ${f.warnings.length > 0 ? `<div class="ledger-warnings"><strong>Steward Advisories</strong><ul>${f.warnings.map((w) => `<li>${w}</li>`).join("")}</ul></div>` : `<div class="ledger-ok">Supplies look balanced for this season!</div>`}
      <div class="ledger-logs">
        <strong>Recent Chronicle</strong>
        <ul>
          ${this.sim.getLogs().slice(0, 4).map((l) => `<li><em>S${l.season} (${l.headline}):</em> ${l.details}</li>`).join("")}
        </ul>
      </div>
    `;
      const glossaryHtml = `
      <div class="glossary-list">
        ${Object.values(CONCEPTS).map(
        (c) => `
          <div class="glossary-item">
            <div class="glossary-term">${c.term}</div>
            <p>${c.plainDefinition}</p>
            <div class="glossary-rw"><strong>Real-World:</strong> ${c.realWorldLink}</div>
          </div>
        `
      ).join("")}
      </div>
    `;
      this.ledgerModalEl.innerHTML = `
      <div class="modal-card ledger-card">
        <div class="drawer-header">
          <div>
            <div class="eyebrow">STEWARD'S TOOLKIT</div>
            <h2 class="modal-title">Supply &amp; Demand Ledger</h2>
          </div>
          <button id="btn-close-ledger" class="btn-icon" type="button" aria-label="Close Ledger">\u2715</button>
        </div>
        <div class="tab-bar">
          <button class="tab-btn ${this.ledgerTab === "forecast" ? "active" : ""}" data-tab="forecast" type="button">Forecast &amp; Budget</button>
          <button class="tab-btn ${this.ledgerTab === "glossary" ? "active" : ""}" data-tab="glossary" type="button">K\u201312 Glossary</button>
        </div>
        <div class="ledger-body">
          ${this.ledgerTab === "forecast" ? forecastHtml : glossaryHtml}
        </div>
      </div>
    `;
      this.ledgerModalEl.querySelector("#btn-close-ledger")?.addEventListener("click", () => {
        this.sound.playSfx("click", 0.9);
        this.ledgerOpen = false;
        this.renderLedger(this.lastSnap);
        this.renderTutorial(this.lastSnap);
      });
      this.ledgerModalEl.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sound.playSfx("click", 1);
          this.ledgerTab = btn.dataset.tab;
          this.renderLedger(this.lastSnap);
        });
      });
    }
    renderSummary(snap) {
      const isWin = snap.outcome === "victory";
      this.summaryModalEl.innerHTML = `
      <div class="modal-card summary-card ${isWin ? "summary-win" : "summary-loss"}">
        <div class="eyebrow">${isWin ? "STEWARDSHIP TRIUMPH" : "CHRONICLE CONCLUDED"}</div>
        <h2 class="modal-title">${snap.outcomeTitle}</h2>
        <p class="summary-reason">${snap.outcomeReason}</p>
        <div class="summary-grid">
          <div class="stat-box"><span>Civic Renown</span><strong>${snap.resources.renown}</strong></div>
          <div class="stat-box"><span>Archive Tier</span><strong>Tier ${snap.archiveTier}</strong></div>
          <div class="stat-box"><span>Manuscripts Copied</span><strong>${snap.manuscriptsCreatedTotal}</strong></div>
          <div class="stat-box"><span>Festivals Hosted</span><strong>${snap.festivalsHosted}</strong></div>
          <div class="stat-box"><span>Seasons Guided</span><strong>${snap.season}/${snap.maxSeasons}</strong></div>
          <div class="stat-box"><span>Best Renown</span><strong>${snap.bestRenown}</strong></div>
        </div>
        <div class="modal-footer">
          <button id="btn-play-again" class="btn btn-primary btn-lg" type="button">Play Again</button>
        </div>
      </div>
    `;
      this.summaryModalEl.querySelector("#btn-play-again")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("festival", 1);
        this.sim.startNewGame(true);
      });
    }
  };

  // src/main.ts
  var SAVE_KEY = "sankore_supply_steward_v1";
  async function bootstrap() {
    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => void 0);
    }
    const saved = await loadState(SAVE_KEY, { bestRenown: 0 }).catch(() => ({
      bestRenown: 0
    }));
    const sim = new SettlementSim(saved?.bestRenown ?? 0);
    const sound = new SoundController();
    void sound.preload();
    const uiRoot = document.getElementById("ui-root");
    if (!uiRoot) {
      throw new Error("Missing #ui-root container");
    }
    const hud = new HudController(uiRoot, sim, sound);
    sim.on("gameOver", (snap) => {
      void saveState(SAVE_KEY, { bestRenown: snap.bestRenown });
    });
    const gameContainer = document.getElementById("game-container") ?? void 0;
    const mapScene = new MapScene();
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: gameContainer,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#c99a5d",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        powerPreference: "default"
      },
      scene: [mapScene]
    });
    game.events.once("ready", () => {
      game.scene.start("MapScene", { sim, sound });
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const syncWindowHandle = () => {
      const snap = sim.getSnapshot();
      const handle = window.game;
      if (!handle) return;
      handle.state.screen = snap.screen;
      handle.state.score = snap.resources.renown;
      handle.state.lives = Math.max(0, 2 - snap.crisisStrikes);
      handle.state.season = snap.season;
      handle.state.seasonType = snap.seasonType;
      handle.state.renown = snap.resources.renown;
      handle.state.archiveTier = snap.archiveTier;
      handle.state.actionsLeft = snap.actionsLeft;
      handle.state.resources = { ...snap.resources };
      handle.state.outcome = snap.outcome;
      handle.state.tutorialActive = snap.tutorialActive;
    };
    window.game = {
      state: {
        screen: "title",
        score: 15,
        lives: 2,
        season: 1,
        seasonType: "flood",
        renown: 15,
        archiveTier: 1,
        actionsLeft: 3,
        resources: sim.getSnapshot().resources,
        outcome: "none",
        tutorialActive: true,
        player: { x: 965, y: 365 }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapScene.update(performance.now(), 16.67);
        }
        syncWindowHandle();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startGame() {
        sim.startNewGame(false);
      },
      selectHub(hub) {
        sim.selectHub(hub);
      },
      performAction(actionId) {
        return sim.performAction(actionId);
      },
      advanceSeason() {
        sim.advanceSeason();
      },
      skipTutorial() {
        sim.skipTutorial();
      },
      dismissConcept() {
        hud.dismissConcept();
      }
    };
    sim.on("stateChanged", syncWindowHandle);
    syncWindowHandle();
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUMxNmxUVS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL1NvdW5kQ29udHJvbGxlci50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL2VkdWNhdGlvbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW0vU2V0dGxlbWVudFNpbS50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IFNvdW5kQ29udHJvbGxlciB9IGZyb20gJy4vYXVkaW8vU291bmRDb250cm9sbGVyJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgU2V0dGxlbWVudFNpbSB9IGZyb20gJy4vc2ltL1NldHRsZW1lbnRTaW0nO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvSHVkQ29udHJvbGxlcic7XG5pbXBvcnQgdHlwZSB7IEh1YklkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmludGVyZmFjZSBTYXZlZFJlY29yZCB7XG4gIGJlc3RSZW5vd246IG51bWJlcjtcbn1cblxuY29uc3QgU0FWRV9LRVkgPSAnc2Fua29yZV9zdXBwbHlfc3Rld2FyZF92MSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzPy5yZWFkeSkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5LmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG4gIH1cblxuICBjb25zdCBzYXZlZCA9IGF3YWl0IGxvYWRTdGF0ZTxTYXZlZFJlY29yZD4oU0FWRV9LRVksIHsgYmVzdFJlbm93bjogMCB9KS5jYXRjaCgoKSA9PiAoe1xuICAgIGJlc3RSZW5vd246IDAsXG4gIH0pKTtcblxuICBjb25zdCBzaW0gPSBuZXcgU2V0dGxlbWVudFNpbShzYXZlZD8uYmVzdFJlbm93biA/PyAwKTtcbiAgY29uc3Qgc291bmQgPSBuZXcgU291bmRDb250cm9sbGVyKCk7XG4gIHZvaWQgc291bmQucHJlbG9hZCgpO1xuXG4gIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290Jyk7XG4gIGlmICghdWlSb290KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKCdNaXNzaW5nICN1aS1yb290IGNvbnRhaW5lcicpO1xuICB9XG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHVpUm9vdCwgc2ltLCBzb3VuZCk7XG5cbiAgLy8gUGVyc2lzdCBiZXN0IHJlbm93biBjbGVhbmx5IG9uIGdhbWUgb3ZlclxuICBzaW0ub24oJ2dhbWVPdmVyJywgKHNuYXApID0+IHtcbiAgICB2b2lkIHNhdmVTdGF0ZTxTYXZlZFJlY29yZD4oU0FWRV9LRVksIHsgYmVzdFJlbm93bjogc25hcC5iZXN0UmVub3duIH0pO1xuICB9KTtcblxuICBjb25zdCBnYW1lQ29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtY29udGFpbmVyJykgPz8gdW5kZWZpbmVkO1xuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogZ2FtZUNvbnRhaW5lcixcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2M5OWE1ZCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICBwb3dlclByZWZlcmVuY2U6ICdkZWZhdWx0JyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBQYXNzIHJlZmVyZW5jZXMgb25jZSBzY2VuZSBib290c1xuICBnYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBnYW1lLnNjZW5lLnN0YXJ0KCdNYXBTY2VuZScsIHsgc2ltLCBzb3VuZCB9KTtcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIGNvbnN0IHN5bmNXaW5kb3dIYW5kbGUgPSAoKSA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IGhhbmRsZSA9IHdpbmRvdy5nYW1lO1xuICAgIGlmICghaGFuZGxlKSByZXR1cm47XG4gICAgaGFuZGxlLnN0YXRlLnNjcmVlbiA9IHNuYXAuc2NyZWVuO1xuICAgIGhhbmRsZS5zdGF0ZS5zY29yZSA9IHNuYXAucmVzb3VyY2VzLnJlbm93bjtcbiAgICBoYW5kbGUuc3RhdGUubGl2ZXMgPSBNYXRoLm1heCgwLCAyIC0gc25hcC5jcmlzaXNTdHJpa2VzKTtcbiAgICBoYW5kbGUuc3RhdGUuc2Vhc29uID0gc25hcC5zZWFzb247XG4gICAgaGFuZGxlLnN0YXRlLnNlYXNvblR5cGUgPSBzbmFwLnNlYXNvblR5cGU7XG4gICAgaGFuZGxlLnN0YXRlLnJlbm93biA9IHNuYXAucmVzb3VyY2VzLnJlbm93bjtcbiAgICBoYW5kbGUuc3RhdGUuYXJjaGl2ZVRpZXIgPSBzbmFwLmFyY2hpdmVUaWVyO1xuICAgIGhhbmRsZS5zdGF0ZS5hY3Rpb25zTGVmdCA9IHNuYXAuYWN0aW9uc0xlZnQ7XG4gICAgaGFuZGxlLnN0YXRlLnJlc291cmNlcyA9IHsgLi4uc25hcC5yZXNvdXJjZXMgfTtcbiAgICBoYW5kbGUuc3RhdGUub3V0Y29tZSA9IHNuYXAub3V0Y29tZTtcbiAgICBoYW5kbGUuc3RhdGUudHV0b3JpYWxBY3RpdmUgPSBzbmFwLnR1dG9yaWFsQWN0aXZlO1xuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlOiB7XG4gICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICBzY29yZTogMTUsXG4gICAgICBsaXZlczogMixcbiAgICAgIHNlYXNvbjogMSxcbiAgICAgIHNlYXNvblR5cGU6ICdmbG9vZCcsXG4gICAgICByZW5vd246IDE1LFxuICAgICAgYXJjaGl2ZVRpZXI6IDEsXG4gICAgICBhY3Rpb25zTGVmdDogMyxcbiAgICAgIHJlc291cmNlczogc2ltLmdldFNuYXBzaG90KCkucmVzb3VyY2VzLFxuICAgICAgb3V0Y29tZTogJ25vbmUnLFxuICAgICAgdHV0b3JpYWxBY3RpdmU6IHRydWUsXG4gICAgICBwbGF5ZXI6IHsgeDogOTY1LCB5OiAzNjUgfSxcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBtYXBTY2VuZS51cGRhdGUocGVyZm9ybWFuY2Uubm93KCksIDE2LjY3KTtcbiAgICAgIH1cbiAgICAgIHN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0TmV3R2FtZShmYWxzZSk7XG4gICAgfSxcbiAgICBzZWxlY3RIdWIoaHViOiBIdWJJZCB8IG51bGwpIHtcbiAgICAgIHNpbS5zZWxlY3RIdWIoaHViKTtcbiAgICB9LFxuICAgIHBlcmZvcm1BY3Rpb24oYWN0aW9uSWQ6IHN0cmluZykge1xuICAgICAgcmV0dXJuIHNpbS5wZXJmb3JtQWN0aW9uKGFjdGlvbklkKTtcbiAgICB9LFxuICAgIGFkdmFuY2VTZWFzb24oKSB7XG4gICAgICBzaW0uYWR2YW5jZVNlYXNvbigpO1xuICAgIH0sXG4gICAgc2tpcFR1dG9yaWFsKCkge1xuICAgICAgc2ltLnNraXBUdXRvcmlhbCgpO1xuICAgIH0sXG4gICAgZGlzbWlzc0NvbmNlcHQoKSB7XG4gICAgICBodWQuZGlzbWlzc0NvbmNlcHQoKTtcbiAgICB9LFxuICB9O1xuXG4gIHNpbS5vbignc3RhdGVDaGFuZ2VkJywgc3luY1dpbmRvd0hhbmRsZSk7XG4gIHN5bmNXaW5kb3dIYW5kbGUoKTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ2NsaWNrJ1xuICB8ICdiYXJnZSdcbiAgfCAnY2FyYXZhbidcbiAgfCAncGFnZSdcbiAgfCAnd2VsbCdcbiAgfCAnZmVzdGl2YWwnXG4gIHwgJ2FsZXJ0J1xuICB8ICd2aWN0b3J5JztcblxuZXhwb3J0IGNsYXNzIFNvdW5kQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG4gIHByaXZhdGUgd2luZEJ1ZmZlcjogQXVkaW9CdWZmZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB3aW5kU291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB3aW5kR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzYW5kc3Rvcm1BY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwdWxzZVRpbWUgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuNDIsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3NhbmtvcmVfc3VwcGx5X3N0ZXdhcmRfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3RpbWJ1a3R1Lm1wMycsXG4gICAgICB3aW5kOiAnYXNzZXRzL2F1ZGlvL2FtYl9zYW5kc3Rvcm1fd2luZC5tcDMnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICBiYXJnZTogJ2Fzc2V0cy9hdWRpby9zZnhfYmFyZ2Uud2F2JyxcbiAgICAgIGNhcmF2YW46ICdhc3NldHMvYXVkaW8vc2Z4X2NhcmF2YW4ud2F2JyxcbiAgICAgIHBhZ2U6ICdhc3NldHMvYXVkaW8vc2Z4X3BhZ2Uud2F2JyxcbiAgICAgIHdlbGw6ICdhc3NldHMvYXVkaW8vc2Z4X3dlbGwud2F2JyxcbiAgICAgIGZlc3RpdmFsOiAnYXNzZXRzL2F1ZGlvL3NmeF9mZXN0aXZhbC53YXYnLFxuICAgICAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2FsZXJ0LndhdicsXG4gICAgICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC40MiwgZmFkZU1zOiA3MDAgfSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnNhbmRzdG9ybUFjdGl2ZSkge1xuICAgICAgdGhpcy5lbnN1cmVXaW5kTG9vcCgpO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlTZngoa2V5OiBTZnhLZXksIHJhdGUgPSAxKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7XG4gICAgICByYXRlLFxuICAgICAgaml0dGVyOiAwLjA0LFxuICAgICAgdm9sdW1lOiBrZXkgPT09ICdjbGljaycgPyAwLjUgOiAwLjc1LFxuICAgIH0pO1xuICB9XG5cbiAgc2V0U2FuZHN0b3JtQWN0aXZlKGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc2FuZHN0b3JtQWN0aXZlID0gYWN0aXZlO1xuICAgIGlmIChhY3RpdmUpIHtcbiAgICAgIHRoaXMuZW5zdXJlV2luZExvb3AoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMud2luZEdhaW4gJiYgdGhpcy5hdWRpby5jb250ZXh0KSB7XG4gICAgICBjb25zdCBub3cgPSB0aGlzLmF1ZGlvLmNvbnRleHQuY3VycmVudFRpbWU7XG4gICAgICB0aGlzLndpbmRHYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzKG5vdyk7XG4gICAgICB0aGlzLndpbmRHYWluLmdhaW4uc2V0VGFyZ2V0QXRUaW1lKDAuMDAwMSwgbm93LCAwLjM1KTtcbiAgICB9XG4gIH1cblxuICB1cGRhdGUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5zYW5kc3Rvcm1BY3RpdmUgfHwgIXRoaXMud2luZEdhaW4gfHwgIXRoaXMuYXVkaW8uY29udGV4dCkgcmV0dXJuO1xuICAgIHRoaXMucHVsc2VUaW1lICs9IGR0O1xuICAgIC8vIEdlbnRsZSBwdWxzaW5nIFNhaGFyYW4gd2luZCBzd2VsbCAocGVyaW9kIH40LjhzKVxuICAgIGNvbnN0IHB1bHNlID0gMC4yNCArIDAuMTQgKiBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDEuMykgKyAwLjA2ICogTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAyLjkpO1xuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gMC4wMDAxIDogTWF0aC5tYXgoMC4wOCwgcHVsc2UpO1xuICAgIHRoaXMud2luZEdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUodGFyZ2V0LCB0aGlzLmF1ZGlvLmNvbnRleHQuY3VycmVudFRpbWUsIDAuMTIpO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZW5zdXJlV2luZExvb3AoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5hdWRpby5jb250ZXh0O1xuICAgIGNvbnN0IGJnbUdhaW4gPSB0aGlzLmF1ZGlvLmJnbUdhaW47XG4gICAgaWYgKCFjdHggfHwgIWJnbUdhaW4pIHJldHVybjtcbiAgICBpZiAodGhpcy53aW5kU291cmNlICYmIHRoaXMud2luZEdhaW4pIHtcbiAgICAgIHRoaXMud2luZEdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUoMC4yNiwgY3R4LmN1cnJlbnRUaW1lLCAwLjQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgaWYgKCF0aGlzLndpbmRCdWZmZXIpIHtcbiAgICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goJ2Fzc2V0cy9hdWRpby9hbWJfc2FuZHN0b3JtX3dpbmQubXAzJyk7XG4gICAgICAgIGlmICghcmVzLm9rKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGFyciA9IGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgICAgICB0aGlzLndpbmRCdWZmZXIgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGFycik7XG4gICAgICB9XG4gICAgICBpZiAoIXRoaXMuc2FuZHN0b3JtQWN0aXZlIHx8IHRoaXMud2luZFNvdXJjZSkgcmV0dXJuO1xuICAgICAgY29uc3Qgc3JjID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgc3JjLmJ1ZmZlciA9IHRoaXMud2luZEJ1ZmZlcjtcbiAgICAgIHNyYy5sb29wID0gdHJ1ZTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gMC4wMDAxO1xuICAgICAgc3JjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBzcmMuc3RhcnQoKTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUoMC4yOCwgY3R4LmN1cnJlbnRUaW1lLCAwLjUpO1xuICAgICAgdGhpcy53aW5kU291cmNlID0gc3JjO1xuICAgICAgdGhpcy53aW5kR2FpbiA9IGdhaW47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBOb24tZmF0YWwgaWYgYXVkaW8gZGVjb2RlIGlzIHVuYXZhaWxhYmxlIGluIGhlYWRsZXNzIG1vZGVcbiAgICB9XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICB0aGlzLndpbmRTb3VyY2U/LnN0b3AoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICB0aGlzLndpbmRTb3VyY2UgPSBudWxsO1xuICAgIHRoaXMud2luZEdhaW4gPSBudWxsO1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgSFVCX01FVEEgfSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQgdHlwZSB7IFNldHRsZW1lbnRTaW0gfSBmcm9tICcuLi9zaW0vU2V0dGxlbWVudFNpbSc7XG5pbXBvcnQgdHlwZSB7IFNvdW5kQ29udHJvbGxlciB9IGZyb20gJy4uL2F1ZGlvL1NvdW5kQ29udHJvbGxlcic7XG5pbXBvcnQgdHlwZSB7IEh1YklkLCBTaW1TbmFwc2hvdCB9IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgV09STERfVyA9IDIwNDg7XG5jb25zdCBXT1JMRF9IID0gMTAyNDtcbmNvbnN0IEZPQ1VTX0NFTlRFUl9YID0gOTcwO1xuY29uc3QgRk9DVVNfQ0VOVEVSX1kgPSA1MTU7XG5cbmludGVyZmFjZSBIdWJWaXN1YWwge1xuICBpZDogSHViSWQ7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICByaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBsYWJlbEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBsYWJlbFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBhbGVydERvdDogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgYmFzZVNjYWxlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBEdXN0UGFydGljbGUge1xuICBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICBzcGVlZFg6IG51bWJlcjtcbiAgc3BlZWRZOiBudW1iZXI7XG4gIGJhc2VBbHBoYTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbVJlZiE6IFNldHRsZW1lbnRTaW07XG4gIHByaXZhdGUgc291bmRSZWYhOiBTb3VuZENvbnRyb2xsZXI7XG4gIHByaXZhdGUgaHViczogUGFydGlhbDxSZWNvcmQ8SHViSWQsIEh1YlZpc3VhbD4+ID0ge307XG4gIHByaXZhdGUgZHVuZVNwcml0ZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gIHByaXZhdGUgc2FuZEhhemUhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGR1c3RQYXJ0aWNsZXM6IER1c3RQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgYW1iaWVudFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBlbGFwc2VkID0gMDtcbiAgcHJpdmF0ZSBzYW5kc3Rvcm1JbnRlbnNpdHkgPSAwO1xuICBwcml2YXRlIHRhcmdldFNhbmRzdG9ybSA9IDA7XG5cbiAgLy8gQ2FtZXJhIHBhbiBzdGF0ZSBmb3IgbmFycm93IC8gcG9ydHJhaXQgdmlld3BvcnRzXG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdTdGFydFggPSAwO1xuICBwcml2YXRlIGRyYWdTdGFydFkgPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0WCA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRZID0gMDtcbiAgcHJpdmF0ZSBkcmFnTW92ZWQgPSBmYWxzZTtcblxuICAvLyBCb3VuZCBoYW5kbGVycyBmb3IgY2xlYW4gdGVhcmRvd25cbiAgcHJpdmF0ZSBvblN0YXRlQ2hhbmdlZEJvdW5kPzogKHNuYXA6IFNpbVNuYXBzaG90KSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQWN0aW9uUGVyZm9ybWVkQm91bmQ/OiAocGF5bG9hZDoge1xuICAgIGFjdGlvbklkOiBzdHJpbmc7XG4gICAgaHViOiBIdWJJZDtcbiAgICBsYWJlbDogc3RyaW5nO1xuICAgIGZsb2F0VGV4dDogc3RyaW5nO1xuICAgIHRva2VuVHlwZT86ICdiYXJnZScgfCAnY2FyYXZhbicgfCAnbWFudXNjcmlwdCcgfCAnd2F0ZXInIHwgJ2Zlc3RpdmFsJyB8ICdkdW5lX2NsZWFyJztcbiAgfSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblNlYXNvbkFkdmFuY2VkQm91bmQ/OiAocGF5bG9hZDoge1xuICAgIHNlYXNvbjogbnVtYmVyO1xuICAgIHNlYXNvblR5cGU6IHN0cmluZztcbiAgICBoZWFkbGluZTogc3RyaW5nO1xuICAgIHNhbmRzdG9ybTogYm9vbGVhbjtcbiAgfSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgaW5pdChkYXRhPzogeyBzaW0/OiBTZXR0bGVtZW50U2ltOyBzb3VuZD86IFNvdW5kQ29udHJvbGxlciB9KTogdm9pZCB7XG4gICAgaWYgKGRhdGE/LnNpbSkgdGhpcy5zaW1SZWYgPSBkYXRhLnNpbTtcbiAgICBpZiAoZGF0YT8uc291bmQpIHRoaXMuc291bmRSZWYgPSBkYXRhLnNvdW5kO1xuICAgIHRoaXMuaHVicyA9IHt9O1xuICAgIHRoaXMuZHVuZVNwcml0ZXMgPSBbXTtcbiAgICB0aGlzLmR1c3RQYXJ0aWNsZXMgPSBbXTtcbiAgICB0aGlzLmFtYmllbnRUaW1lciA9IDA7XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgICB0aGlzLnNhbmRzdG9ybUludGVuc2l0eSA9IDA7XG4gICAgdGhpcy50YXJnZXRTYW5kc3Rvcm0gPSAwO1xuICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgIHRoaXMuZHJhZ01vdmVkID0gZmFsc2U7XG4gICAgdGhpcy5kcmFnU3RhcnRYID0gMDtcbiAgICB0aGlzLmRyYWdTdGFydFkgPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRYID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0WSA9IDA7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbWFwX2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9uaWdlcl9iZW5kX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2h1Yl9yaXZlcl9wb3J0JywgJ2Fzc2V0cy9zcHJpdGVzL2h1Yl9yaXZlcl9wb3J0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaHViX2NhcmF2YW5fZ2F0ZScsICdhc3NldHMvc3ByaXRlcy9odWJfY2FyYXZhbl9nYXRlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaHViX3NhbmtvcmUnLCAnYXNzZXRzL3Nwcml0ZXMvaHViX3NhbmtvcmVfdW5pdmVyc2l0eS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2h1Yl9vYXNpc193ZWxscycsICdhc3NldHMvc3ByaXRlcy9odWJfb2FzaXNfd2VsbHMucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdodWJfZmVzdGl2YWxfcGxhemEnLCAnYXNzZXRzL3Nwcml0ZXMvaHViX2Zlc3RpdmFsX3BsYXphLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndG9rZW5fYmFyZ2UnLCAnYXNzZXRzL3Nwcml0ZXMvdG9rZW5fZ3JhaW5fYmFyZ2UucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0b2tlbl9jYXJhdmFuJywgJ2Fzc2V0cy9zcHJpdGVzL3Rva2VuX2NhbWVsX2NhcmF2YW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0b2tlbl9tYW51c2NyaXB0JywgJ2Fzc2V0cy9zcHJpdGVzL3Rva2VuX21hbnVzY3JpcHQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdoYXphcmRfZHVuZScsICdhc3NldHMvc3ByaXRlcy9oYXphcmRfc2FuZF9kdW5lLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIEJhY2tncm91bmQgbWFwXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5pbWFnZShXT1JMRF9XIC8gMiwgV09STERfSCAvIDIsICdtYXBfYmcnKTtcbiAgICBiZy5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1YnRsZSBhbmltYXRlZCB3YXRlciBzaGltbWVyIGNpcmNsZXMgYWxvbmcgTmlnZXIgUml2ZXJcbiAgICBjb25zdCByaXZlclNwb3RzID0gW1xuICAgICAgeyB4OiAyNTAsIHk6IDYzNSB9LFxuICAgICAgeyB4OiA0MzAsIHk6IDc0NSB9LFxuICAgICAgeyB4OiA3MDAsIHk6IDgzMCB9LFxuICAgICAgeyB4OiAxMDgwLCB5OiA4NjUgfSxcbiAgICAgIHsgeDogMTQ5MCwgeTogODg1IH0sXG4gICAgXTtcbiAgICByaXZlclNwb3RzLmZvckVhY2goKHB0LCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHNoaW1tZXIgPSB0aGlzLmFkZC5lbGxpcHNlKHB0LngsIHB0LnksIDg0LCAxOCwgMHhkOWVjZmYsIDAuMTQpO1xuICAgICAgc2hpbW1lci5zZXREZXB0aCgyKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNoaW1tZXIsXG4gICAgICAgIGFscGhhOiB7IGZyb206IDAuMDYsIHRvOiAwLjIyIH0sXG4gICAgICAgIHNjYWxlWDogeyBmcm9tOiAwLjg1LCB0bzogMS4xOCB9LFxuICAgICAgICBkdXJhdGlvbjogMjQwMCArIGlkeCAqIDMyMCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgcmVwZWF0OiAtMSxcbiAgICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gUGxhY2UgdGhlIDUgaW50ZXJhY3RpdmUgaHVic1xuICAgIGNvbnN0IGh1YkNvbmZpZ3M6IEFycmF5PHsgaWQ6IEh1YklkOyB0ZXg6IHN0cmluZzsgc2NhbGU6IG51bWJlcjsgbGFiZWxPZmZzZXRZOiBudW1iZXIgfT4gPSBbXG4gICAgICB7IGlkOiAncml2ZXJfcG9ydCcsIHRleDogJ2h1Yl9yaXZlcl9wb3J0Jywgc2NhbGU6IDAuNTYsIGxhYmVsT2Zmc2V0WTogOTYgfSxcbiAgICAgIHsgaWQ6ICdjYXJhdmFuX2dhdGUnLCB0ZXg6ICdodWJfY2FyYXZhbl9nYXRlJywgc2NhbGU6IDAuNDQsIGxhYmVsT2Zmc2V0WTogMTA4IH0sXG4gICAgICB7IGlkOiAnc2Fua29yZScsIHRleDogJ2h1Yl9zYW5rb3JlJywgc2NhbGU6IDAuNTQsIGxhYmVsT2Zmc2V0WTogMTE4IH0sXG4gICAgICB7IGlkOiAnb2FzaXNfd2VsbHMnLCB0ZXg6ICdodWJfb2FzaXNfd2VsbHMnLCBzY2FsZTogMC40NCwgbGFiZWxPZmZzZXRZOiAxMDYgfSxcbiAgICAgIHsgaWQ6ICdmZXN0aXZhbF9wbGF6YScsIHRleDogJ2h1Yl9mZXN0aXZhbF9wbGF6YScsIHNjYWxlOiAwLjU2LCBsYWJlbE9mZnNldFk6IDk0IH0sXG4gICAgXTtcblxuICAgIGh1YkNvbmZpZ3MuZm9yRWFjaCgoY2ZnKSA9PiB7XG4gICAgICBjb25zdCBtZXRhID0gSFVCX01FVEFbY2ZnLmlkXTtcbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUobWV0YS5tYXBYLCBtZXRhLm1hcFkgKyAyNiwgOTgsIDB4ZjJjMTRlLCAwLjE0KTtcbiAgICAgIHJpbmcuc2V0U3Ryb2tlU3R5bGUoNCwgMHhmNmQ1N2EsIDAuMCk7XG4gICAgICByaW5nLnNldERlcHRoKDUpO1xuXG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShtZXRhLm1hcFgsIG1ldGEubWFwWSwgY2ZnLnRleCk7XG4gICAgICBzcHJpdGUuc2V0U2NhbGUoY2ZnLnNjYWxlKTtcbiAgICAgIHNwcml0ZS5zZXREZXB0aCgxMCArIE1hdGguZmxvb3IobWV0YS5tYXBZIC8gNDApKTtcbiAgICAgIHNwcml0ZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNvbnN0IGxhYmVsQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoXG4gICAgICAgIG1ldGEubWFwWCxcbiAgICAgICAgbWV0YS5tYXBZICsgY2ZnLmxhYmVsT2Zmc2V0WSxcbiAgICAgICAgMTcyLFxuICAgICAgICAzMCxcbiAgICAgICAgMHgxZDJiNDQsXG4gICAgICAgIDAuODZcbiAgICAgICk7XG4gICAgICBsYWJlbEJnLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhlOGM0N2EsIDAuNzgpO1xuICAgICAgbGFiZWxCZy5zZXREZXB0aCgzMik7XG5cbiAgICAgIGNvbnN0IGxhYmVsVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KG1ldGEubWFwWCwgbWV0YS5tYXBZICsgY2ZnLmxhYmVsT2Zmc2V0WSwgbWV0YS5zaG9ydE5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGVjdHJhbFwiLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmYmYzZTAnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgICBsYWJlbFRleHQuc2V0RGVwdGgoMzMpO1xuXG4gICAgICBjb25zdCBhbGVydERvdCA9IHRoaXMuYWRkLmNpcmNsZShtZXRhLm1hcFggKyA3NCwgbWV0YS5tYXBZICsgY2ZnLmxhYmVsT2Zmc2V0WSAtIDEyLCA4LCAweGQ5NGIyYiwgMSk7XG4gICAgICBhbGVydERvdC5zZXRTdHJva2VTdHlsZSgyLCAweGZmZjRkOSwgMSk7XG4gICAgICBhbGVydERvdC5zZXREZXB0aCgzNCk7XG4gICAgICBhbGVydERvdC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLmlzRHJhZ2dpbmcpIHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICAgICAgc2NhbGU6IGNmZy5zY2FsZSAqIDEuMDYsXG4gICAgICAgICAgICBkdXJhdGlvbjogMTQwLFxuICAgICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBzcHJpdGUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHNlbGVjdGVkID0gdGhpcy5zaW1SZWY/LmdldFNuYXBzaG90KCkuc2VsZWN0ZWRIdWIgPT09IGNmZy5pZDtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBzcHJpdGUsXG4gICAgICAgICAgc2NhbGU6IHNlbGVjdGVkID8gY2ZnLnNjYWxlICogMS4wNSA6IGNmZy5zY2FsZSxcbiAgICAgICAgICBkdXJhdGlvbjogMTQwLFxuICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuXG4gICAgICBzcHJpdGUub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuZHJhZ01vdmVkKSByZXR1cm47XG4gICAgICAgIHRoaXMuc291bmRSZWY/LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc291bmRSZWY/LnBsYXlTZngoJ2NsaWNrJywgMS4wNCk7XG4gICAgICAgIHRoaXMuc2ltUmVmPy5zZWxlY3RIdWIoY2ZnLmlkKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLmh1YnNbY2ZnLmlkXSA9IHtcbiAgICAgICAgaWQ6IGNmZy5pZCxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICByaW5nLFxuICAgICAgICBsYWJlbEJnLFxuICAgICAgICBsYWJlbFRleHQsXG4gICAgICAgIGFsZXJ0RG90LFxuICAgICAgICBiYXNlU2NhbGU6IGNmZy5zY2FsZSxcbiAgICAgIH07XG4gICAgfSk7XG5cbiAgICAvLyBTaGlmdGluZyBzYW5kIGR1bmUgaGF6YXJkcyAoc2hvd24gZHVyaW5nIHNhbmRzdG9ybXMpXG4gICAgY29uc3QgZHVuZUNvb3JkcyA9IFtcbiAgICAgIHsgeDogMTU1NSwgeTogMzE1LCBzY2FsZTogMC42MiB9LFxuICAgICAgeyB4OiAxMTQwLCB5OiA1MDUsIHNjYWxlOiAwLjU2IH0sXG4gICAgICB7IHg6IDEzNjUsIHk6IDQ3NSwgc2NhbGU6IDAuNDggfSxcbiAgICBdO1xuICAgIGR1bmVDb29yZHMuZm9yRWFjaCgoZCkgPT4ge1xuICAgICAgY29uc3QgZHVuZSA9IHRoaXMuYWRkLmltYWdlKGQueCwgZC55LCAnaGF6YXJkX2R1bmUnKTtcbiAgICAgIGR1bmUuc2V0U2NhbGUoZC5zY2FsZSk7XG4gICAgICBkdW5lLnNldERlcHRoKDI0KTtcbiAgICAgIGR1bmUuc2V0QWxwaGEoMCk7XG4gICAgICBkdW5lLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy5kdW5lU3ByaXRlcy5wdXNoKGR1bmUpO1xuICAgIH0pO1xuXG4gICAgLy8gU2NyZWVuLXNwYWNlIGFtYmVyIHNhbmRzdG9ybSBoYXplICYgc3dpcmxpbmcgZHVzdCBzdHJlYWtzXG4gICAgdGhpcy5zYW5kSGF6ZSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0LCAweGQ5ODczNiwgMClcbiAgICAgIC5zZXRPcmlnaW4oMCwgMClcbiAgICAgIC5zZXRTY3JvbGxGYWN0b3IoMClcbiAgICAgIC5zZXREZXB0aCg5MCk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM0OyBpKyspIHtcbiAgICAgIGNvbnN0IHcgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDM2LCAxMTApO1xuICAgICAgY29uc3QgaCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMywgOCk7XG4gICAgICBjb25zdCBweCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMCwgTWF0aC5tYXgoMTI4MCwgdGhpcy5zY2FsZS53aWR0aCkpO1xuICAgICAgY29uc3QgcHkgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIE1hdGgubWF4KDcyMCwgdGhpcy5zY2FsZS5oZWlnaHQpKTtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmFkZFxuICAgICAgICAuZWxsaXBzZShweCwgcHksIHcsIGgsIGkgJSAzID09PSAwID8gMHhmNmQzOTkgOiAweGUzOWI0ZiwgMClcbiAgICAgICAgLnNldFNjcm9sbEZhY3RvcigwKVxuICAgICAgICAuc2V0RGVwdGgoOTEpO1xuICAgICAgcC5zZXRSb3RhdGlvbigtMC4xOCk7XG4gICAgICB0aGlzLmR1c3RQYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIGdmeDogcCxcbiAgICAgICAgc3BlZWRYOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDIxMCwgNDIwKSxcbiAgICAgICAgc3BlZWRZOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDI4LCA4NiksXG4gICAgICAgIGJhc2VBbHBoYTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMTgsIDAuNDQpLFxuICAgICAgICBwaGFzZTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIE1hdGguUEkgKiAyKSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIENhbWVyYSBzZXR1cCAmIGRyYWctcGFubmluZ1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCBXT1JMRF9XLCBXT1JMRF9IKTtcbiAgICB0aGlzLmFwcGx5UmVzcG9uc2l2ZUNhbWVyYSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5zb3VuZFJlZj8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XG4gICAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5kcmFnU3RhcnRYID0gcG9pbnRlci54O1xuICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcG9pbnRlci55O1xuICAgICAgdGhpcy5jYW1TdGFydFggPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYO1xuICAgICAgdGhpcy5jYW1TdGFydFkgPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8ICFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICBjb25zdCBkeSA9IHBvaW50ZXIueSAtIHRoaXMuZHJhZ1N0YXJ0WTtcbiAgICAgIGlmIChNYXRoLmFicyhkeCkgPiA4IHx8IE1hdGguYWJzKGR5KSA+IDgpIHtcbiAgICAgICAgdGhpcy5kcmFnTW92ZWQgPSB0cnVlO1xuICAgICAgICBjb25zdCB6b29tID0gdGhpcy5jYW1lcmFzLm1haW4uem9vbSB8fCAxO1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYID0gdGhpcy5jYW1TdGFydFggLSBkeCAvIHpvb207XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFkgPSB0aGlzLmNhbVN0YXJ0WSAtIGR5IC8gem9vbTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgLy8gUmVzaXplIGxpc3RlbmVyXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmFwcGx5UmVzcG9uc2l2ZUNhbWVyYShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG5cbiAgICAvLyBTdWJzY3JpYmUgdG8gU2V0dGxlbWVudFNpbSBldmVudHNcbiAgICBpZiAodGhpcy5zaW1SZWYpIHtcbiAgICAgIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCA9IChzbmFwKSA9PiB0aGlzLnN5bmNGcm9tU3RhdGUoc25hcCk7XG4gICAgICB0aGlzLm9uQWN0aW9uUGVyZm9ybWVkQm91bmQgPSAocGF5bG9hZCkgPT4gdGhpcy5wbGF5QWN0aW9uVmlzdWFsKHBheWxvYWQpO1xuICAgICAgdGhpcy5vblNlYXNvbkFkdmFuY2VkQm91bmQgPSAocGF5bG9hZCkgPT4gdGhpcy5vblNlYXNvbkFkdmFuY2VkKHBheWxvYWQpO1xuXG4gICAgICB0aGlzLnNpbVJlZi5vbignc3RhdGVDaGFuZ2VkJywgdGhpcy5vblN0YXRlQ2hhbmdlZEJvdW5kKTtcbiAgICAgIHRoaXMuc2ltUmVmLm9uKCdhY3Rpb25QZXJmb3JtZWQnLCB0aGlzLm9uQWN0aW9uUGVyZm9ybWVkQm91bmQpO1xuICAgICAgdGhpcy5zaW1SZWYub24oJ3NlYXNvbkFkdmFuY2VkJywgdGhpcy5vblNlYXNvbkFkdmFuY2VkQm91bmQpO1xuICAgICAgdGhpcy5zeW5jRnJvbVN0YXRlKHRoaXMuc2ltUmVmLmdldFNuYXBzaG90KCkpO1xuICAgIH1cblxuICAgIC8vIEluaXRpYWwgYW1iaWVudCBiYXJnZSAmIGNhcmF2YW4gc28gdGl0bGUgc2NyZWVuIGZlZWxzIGFsaXZlIGltbWVkaWF0ZWx5XG4gICAgdGhpcy5zcGF3bkdyYWluQmFyZ2UoZmFsc2UpO1xuICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCg5MDAsICgpID0+IHRoaXMuc3Bhd25DYW1lbENhcmF2YW4oZmFsc2UpKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMub25SZXNpemVCb3VuZCkgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgICBpZiAodGhpcy5zaW1SZWYpIHtcbiAgICAgICAgaWYgKHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCkgdGhpcy5zaW1SZWYub2ZmKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLm9uU3RhdGVDaGFuZ2VkQm91bmQpO1xuICAgICAgICBpZiAodGhpcy5vbkFjdGlvblBlcmZvcm1lZEJvdW5kKSB0aGlzLnNpbVJlZi5vZmYoJ2FjdGlvblBlcmZvcm1lZCcsIHRoaXMub25BY3Rpb25QZXJmb3JtZWRCb3VuZCk7XG4gICAgICAgIGlmICh0aGlzLm9uU2Vhc29uQWR2YW5jZWRCb3VuZCkgdGhpcy5zaW1SZWYub2ZmKCdzZWFzb25BZHZhbmNlZCcsIHRoaXMub25TZWFzb25BZHZhbmNlZEJvdW5kKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlSZXNwb25zaXZlQ2FtZXJhKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzPy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IGhlaWdodCA+IHdpZHRoICogMS4wNTtcbiAgICAvLyBDb3ZlciB0aGUgdmlld3BvcnQgY2xlYW5seSB3aXRob3V0IGJsYWNrIGxldHRlcmJveCBiYXJzXG4gICAgY29uc3QgY292ZXJab29tID0gTWF0aC5tYXgod2lkdGggLyBXT1JMRF9XLCBoZWlnaHQgLyBXT1JMRF9IKTtcbiAgICAvLyBPbiBwb3J0cmFpdCwga2VlcCBhIGNvbWZvcnRhYmxlIHpvb20gc28gaHVicyBhcmUgbGFyZ2UgJiB0YXBwYWJsZSB3aGlsZSBwYW5uYWJsZVxuICAgIGNvbnN0IHpvb20gPSBpc1BvcnRyYWl0ID8gTWF0aC5tYXgoY292ZXJab29tLCAwLjc4KSA6IE1hdGgubWF4KGNvdmVyWm9vbSwgMC42NSk7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKEZPQ1VTX0NFTlRFUl9YLCBGT0NVU19DRU5URVJfWSk7XG5cbiAgICBpZiAodGhpcy5zYW5kSGF6ZSkge1xuICAgICAgdGhpcy5zYW5kSGF6ZS5zZXRTaXplKHdpZHRoLCBoZWlnaHQpO1xuICAgIH1cbiAgfVxuXG4gIGZvY3VzSHViKGh1YklkOiBIdWJJZCk6IHZvaWQge1xuICAgIGNvbnN0IG1ldGEgPSBIVUJfTUVUQVtodWJJZF07XG4gICAgaWYgKCFtZXRhIHx8ICF0aGlzLmNhbWVyYXM/Lm1haW4pIHJldHVybjtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5wYW4obWV0YS5tYXBYLCBtZXRhLm1hcFkgKyAyNSwgMzYwLCAnU2luZS5lYXNlSW5PdXQnKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0Zyb21TdGF0ZShzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMudGFyZ2V0U2FuZHN0b3JtID0gc25hcC5zZWFzb25UeXBlID09PSAnc2FuZHN0b3JtJyA/IDEgOiAwO1xuICAgIHRoaXMuc291bmRSZWY/LnNldFNhbmRzdG9ybUFjdGl2ZShzbmFwLnNlYXNvblR5cGUgPT09ICdzYW5kc3Rvcm0nICYmIHNuYXAuc2NyZWVuID09PSAncGxheWluZycpO1xuXG4gICAgLy8gVXBkYXRlIHNoaWZ0aW5nIHNhbmQgZHVuZXMgdmlzaWJpbGl0eVxuICAgIHRoaXMuZHVuZVNwcml0ZXMuZm9yRWFjaCgoZHVuZSwgaWR4KSA9PiB7XG4gICAgICBpZiAoc25hcC5kdW5lQmxvY2tlZCkge1xuICAgICAgICBkdW5lLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogZHVuZSxcbiAgICAgICAgICBhbHBoYTogMC45NCxcbiAgICAgICAgICBkdXJhdGlvbjogNDUwICsgaWR4ICogMTIwLFxuICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSBpZiAoZHVuZS52aXNpYmxlKSB7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogZHVuZSxcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkdXJhdGlvbjogMzgwLFxuICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IGR1bmUuc2V0VmlzaWJsZShmYWxzZSksXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gVXBkYXRlIGh1YiBzZWxlY3Rpb24gcmluZ3MgJiBzaG9ydGFnZSBhbGVydCBkb3RzXG4gICAgKE9iamVjdC5rZXlzKHRoaXMuaHVicykgYXMgSHViSWRbXSkuZm9yRWFjaCgoaWQpID0+IHtcbiAgICAgIGNvbnN0IGh2ID0gdGhpcy5odWJzW2lkXTtcbiAgICAgIGlmICghaHYpIHJldHVybjtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBzbmFwLnNlbGVjdGVkSHViID09PSBpZDtcbiAgICAgIGh2LnJpbmcuc2V0U3Ryb2tlU3R5bGUoaXNTZWxlY3RlZCA/IDUgOiAyLCBpc1NlbGVjdGVkID8gMHhmZmUwODIgOiAweGY0Y2Y3NiwgaXNTZWxlY3RlZCA/IDAuOTUgOiAwLjApO1xuICAgICAgaHYucmluZy5zZXRGaWxsU3R5bGUoMHhmMmMxNGUsIGlzU2VsZWN0ZWQgPyAwLjIyIDogMC4wKTtcbiAgICAgIGh2LnNwcml0ZS5zZXRTY2FsZShpc1NlbGVjdGVkID8gaHYuYmFzZVNjYWxlICogMS4wNSA6IGh2LmJhc2VTY2FsZSk7XG5cbiAgICAgIGxldCBuZWVkc0F0dGVudGlvbiA9IGZhbHNlO1xuICAgICAgaWYgKGlkID09PSAncml2ZXJfcG9ydCcgJiYgc25hcC5yZXNvdXJjZXMuZ3JhaW4gPCAxNCkgbmVlZHNBdHRlbnRpb24gPSB0cnVlO1xuICAgICAgaWYgKGlkID09PSAnY2FyYXZhbl9nYXRlJyAmJiAoc25hcC5kdW5lQmxvY2tlZCB8fCBzbmFwLnJlc291cmNlcy5wYXBlciA8IDgpKSBuZWVkc0F0dGVudGlvbiA9IHRydWU7XG4gICAgICBpZiAoaWQgPT09ICdvYXNpc193ZWxscycgJiYgKHNuYXAucmVzb3VyY2VzLndhdGVyIDwgMTUgfHwgc25hcC53ZWxsSW50ZWdyaXR5IDwgNjUpKSBuZWVkc0F0dGVudGlvbiA9IHRydWU7XG4gICAgICBpZiAoaWQgPT09ICdmZXN0aXZhbF9wbGF6YScgJiYgc25hcC5yZXNvdXJjZXMubWFudXNjcmlwdHMgPj0gNSAmJiBzbmFwLnJlc291cmNlcy5ncmFpbiA+PSAxNCAmJiBzbmFwLnJlc291cmNlcy53YXRlciA+PSAxMikge1xuICAgICAgICBuZWVkc0F0dGVudGlvbiA9IHRydWU7XG4gICAgICB9XG4gICAgICBodi5hbGVydERvdC5zZXRWaXNpYmxlKHNuYXAuc2NyZWVuID09PSAncGxheWluZycgJiYgbmVlZHNBdHRlbnRpb24pO1xuICAgIH0pO1xuXG4gICAgaWYgKHNuYXAuc2VsZWN0ZWRIdWIpIHtcbiAgICAgIHRoaXMuZm9jdXNIdWIoc25hcC5zZWxlY3RlZEh1Yik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvblNlYXNvbkFkdmFuY2VkKHBheWxvYWQ6IHtcbiAgICBzZWFzb246IG51bWJlcjtcbiAgICBzZWFzb25UeXBlOiBzdHJpbmc7XG4gICAgaGVhZGxpbmU6IHN0cmluZztcbiAgICBzYW5kc3Rvcm06IGJvb2xlYW47XG4gIH0pOiB2b2lkIHtcbiAgICB0aGlzLnRhcmdldFNhbmRzdG9ybSA9IHBheWxvYWQuc2FuZHN0b3JtID8gMSA6IDA7XG4gICAgaWYgKHBheWxvYWQuc2Vhc29uVHlwZSA9PT0gJ2Zsb29kJykge1xuICAgICAgdGhpcy5zcGF3bkdyYWluQmFyZ2UodHJ1ZSk7XG4gICAgfSBlbHNlIGlmIChwYXlsb2FkLnNlYXNvblR5cGUgPT09ICd0cmFkZV9wZWFrJykge1xuICAgICAgdGhpcy5zcGF3bkNhbWVsQ2FyYXZhbih0cnVlKTtcbiAgICB9IGVsc2UgaWYgKHBheWxvYWQuc2FuZHN0b3JtKSB7XG4gICAgICB0aGlzLnNvdW5kUmVmPy5wbGF5U2Z4KCdhbGVydCcpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheUFjdGlvblZpc3VhbChwYXlsb2FkOiB7XG4gICAgYWN0aW9uSWQ6IHN0cmluZztcbiAgICBodWI6IEh1YklkO1xuICAgIGxhYmVsOiBzdHJpbmc7XG4gICAgZmxvYXRUZXh0OiBzdHJpbmc7XG4gICAgdG9rZW5UeXBlPzogJ2JhcmdlJyB8ICdjYXJhdmFuJyB8ICdtYW51c2NyaXB0JyB8ICd3YXRlcicgfCAnZmVzdGl2YWwnIHwgJ2R1bmVfY2xlYXInO1xuICB9KTogdm9pZCB7XG4gICAgY29uc3QgbWV0YSA9IEhVQl9NRVRBW3BheWxvYWQuaHViXTtcbiAgICBpZiAoIW1ldGEpIHJldHVybjtcblxuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQobWV0YS5tYXBYLCBtZXRhLm1hcFkgLSA1MCwgcGF5bG9hZC5mbG9hdFRleHQpO1xuXG4gICAgaWYgKHBheWxvYWQudG9rZW5UeXBlID09PSAnYmFyZ2UnKSB7XG4gICAgICB0aGlzLnNvdW5kUmVmPy5wbGF5U2Z4KCdiYXJnZScpO1xuICAgICAgdGhpcy5zcGF3bkdyYWluQmFyZ2UodHJ1ZSk7XG4gICAgfSBlbHNlIGlmIChwYXlsb2FkLnRva2VuVHlwZSA9PT0gJ2NhcmF2YW4nKSB7XG4gICAgICB0aGlzLnNvdW5kUmVmPy5wbGF5U2Z4KCdjYXJhdmFuJyk7XG4gICAgICB0aGlzLnNwYXduQ2FtZWxDYXJhdmFuKHRydWUpO1xuICAgIH0gZWxzZSBpZiAocGF5bG9hZC50b2tlblR5cGUgPT09ICdtYW51c2NyaXB0Jykge1xuICAgICAgdGhpcy5zb3VuZFJlZj8ucGxheVNmeCgncGFnZScpO1xuICAgICAgdGhpcy5zcGF3bk1hbnVzY3JpcHRCdXJzdChtZXRhLm1hcFgsIG1ldGEubWFwWSAtIDIwLCAyKTtcbiAgICB9IGVsc2UgaWYgKHBheWxvYWQudG9rZW5UeXBlID09PSAnd2F0ZXInKSB7XG4gICAgICB0aGlzLnNvdW5kUmVmPy5wbGF5U2Z4KCd3ZWxsJyk7XG4gICAgICB0aGlzLnNwYXduV2F0ZXJSaXBwbGUobWV0YS5tYXBYLCBtZXRhLm1hcFkgKyAxMik7XG4gICAgfSBlbHNlIGlmIChwYXlsb2FkLnRva2VuVHlwZSA9PT0gJ2Zlc3RpdmFsJykge1xuICAgICAgdGhpcy5zb3VuZFJlZj8ucGxheVNmeCgnZmVzdGl2YWwnKTtcbiAgICAgIHRoaXMuc3Bhd25NYW51c2NyaXB0QnVyc3QobWV0YS5tYXBYLCBtZXRhLm1hcFkgLSAyNCwgMyk7XG4gICAgICB0aGlzLnNwYXduRmVzdGl2YWxHbG93KG1ldGEubWFwWCwgbWV0YS5tYXBZKTtcbiAgICB9IGVsc2UgaWYgKHBheWxvYWQudG9rZW5UeXBlID09PSAnZHVuZV9jbGVhcicpIHtcbiAgICAgIHRoaXMuc291bmRSZWY/LnBsYXlTZngoJ3dlbGwnLCAwLjg4KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduR3JhaW5CYXJnZShleHByZXNzOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgYmFyZ2UgPSB0aGlzLmFkZC5pbWFnZSgxMTAsIDU2NSwgJ3Rva2VuX2JhcmdlJyk7XG4gICAgYmFyZ2Uuc2V0U2NhbGUoZXhwcmVzcyA/IDAuNTYgOiAwLjQ2KTtcbiAgICBiYXJnZS5zZXREZXB0aCgyMik7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogYmFyZ2UsXG4gICAgICB4OiA0OTUsXG4gICAgICB5OiA3NzUsXG4gICAgICBkdXJhdGlvbjogZXhwcmVzcyA/IDE5MDAgOiA0ODAwLFxuICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBiYXJnZSxcbiAgICAgICAgICB4OiAxMTIwLFxuICAgICAgICAgIHk6IDg3NSxcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkdXJhdGlvbjogZXhwcmVzcyA/IDIxMDAgOiA0NjAwLFxuICAgICAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbicsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gYmFyZ2UuZGVzdHJveSgpLFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQ2FtZWxDYXJhdmFuKGV4cHJlc3M6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBjYW1lbCA9IHRoaXMuYWRkLmltYWdlKDE4ODUsIDIyNSwgJ3Rva2VuX2NhcmF2YW4nKTtcbiAgICBjYW1lbC5zZXRTY2FsZShleHByZXNzID8gMC4zNiA6IDAuMyk7XG4gICAgY2FtZWwuc2V0RGVwdGgoMjMpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGNhbWVsLFxuICAgICAgeDogMTQ3NSxcbiAgICAgIHk6IDM1NSxcbiAgICAgIGR1cmF0aW9uOiBleHByZXNzID8gMTgwMCA6IDQ2MDAsXG4gICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IGNhbWVsLFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIGR1cmF0aW9uOiA2MDAsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gY2FtZWwuZGVzdHJveSgpLFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduTWFudXNjcmlwdEJ1cnN0KHg6IG51bWJlciwgeTogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBvZmZzZXRYID0gKGkgLSAoY291bnQgLSAxKSAvIDIpICogNDY7XG4gICAgICBjb25zdCBtcyA9IHRoaXMuYWRkLmltYWdlKHggKyBvZmZzZXRYLCB5LCAndG9rZW5fbWFudXNjcmlwdCcpO1xuICAgICAgbXMuc2V0U2NhbGUoMC4yNCk7XG4gICAgICBtcy5zZXREZXB0aCg0NSk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBtcyxcbiAgICAgICAgeTogeSAtIDk1LFxuICAgICAgICBhbHBoYTogeyBmcm9tOiAxLCB0bzogMCB9LFxuICAgICAgICBzY2FsZTogMC4zNCxcbiAgICAgICAgZHVyYXRpb246IDEzNTAgKyBpICogMTYwLFxuICAgICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IG1zLmRlc3Ryb3koKSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25XYXRlclJpcHBsZSh4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjsgaSsrKSB7XG4gICAgICBjb25zdCByaXBwbGUgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgMjgsIDB4M2I5ZWM0LCAwLjE0KTtcbiAgICAgIHJpcHBsZS5zZXRTdHJva2VTdHlsZSg0LCAweDdmZDhmNSwgMC45KTtcbiAgICAgIHJpcHBsZS5zZXREZXB0aCgzNSk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiByaXBwbGUsXG4gICAgICAgIHNjYWxlOiAzLjEgKyBpICogMC43LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgZGVsYXk6IGkgKiAyMjAsXG4gICAgICAgIGR1cmF0aW9uOiA5NTAsXG4gICAgICAgIGVhc2U6ICdTaW5lLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaXBwbGUuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZlc3RpdmFsR2xvdyh4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgNDIsIDB4ZmZkMTY2LCAwLjM4KTtcbiAgICBnbG93LnNldFN0cm9rZVN0eWxlKDYsIDB4ZmZlOGEzLCAwLjk1KTtcbiAgICBnbG93LnNldERlcHRoKDM1KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZ2xvdyxcbiAgICAgIHNjYWxlOiAzLjgsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxMTUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gZ2xvdy5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBtc2csIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmNmQ4JyxcbiAgICAgICAgc3Ryb2tlOiAnIzJiMWIxMicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg1MCk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIDc4LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTY1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdDtcbiAgICB0aGlzLnNvdW5kUmVmPy51cGRhdGUoZHQpO1xuXG4gICAgLy8gR2VudGxlIGFtYmllbnQgdHJhZmZpYyBvbiByaXZlciAmIFNhaGFyYW4gdHJhY2tcbiAgICB0aGlzLmFtYmllbnRUaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy5hbWJpZW50VGltZXIgPj0gNy41KSB7XG4gICAgICB0aGlzLmFtYmllbnRUaW1lciA9IDA7XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuNTUpIHtcbiAgICAgICAgdGhpcy5zcGF3bkdyYWluQmFyZ2UoZmFsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zcGF3bkNhbWVsQ2FyYXZhbihmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU21vb3RobHkgYmxlbmQgYW1iZXIgc2FuZHN0b3JtIGhhemUgJiBzd2lybGluZyBkdXN0IHN0cmVha3NcbiAgICB0aGlzLnNhbmRzdG9ybUludGVuc2l0eSArPSAodGhpcy50YXJnZXRTYW5kc3Rvcm0gLSB0aGlzLnNhbmRzdG9ybUludGVuc2l0eSkgKiBNYXRoLm1pbigxLCBkdCAqIDIuNCk7XG4gICAgY29uc3QgcHVsc2UgPSAwLjg0ICsgMC4xNiAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEuNDUpO1xuICAgIGlmICh0aGlzLnNhbmRIYXplKSB7XG4gICAgICB0aGlzLnNhbmRIYXplLnNldEZpbGxTdHlsZSgweGQ5ODAyOCwgdGhpcy5zYW5kc3Rvcm1JbnRlbnNpdHkgKiAwLjM0ICogcHVsc2UpO1xuICAgIH1cblxuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLmR1c3RQYXJ0aWNsZXMpIHtcbiAgICAgIGlmICh0aGlzLnNhbmRzdG9ybUludGVuc2l0eSA+IDAuMDIpIHtcbiAgICAgICAgcC5nZngueCAtPSBwLnNwZWVkWCAqIGR0O1xuICAgICAgICBwLmdmeC55ICs9IHAuc3BlZWRZICogZHQgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyLjEgKyBwLnBoYXNlKSAqIDE0ICogZHQ7XG4gICAgICAgIGlmIChwLmdmeC54IDwgLTEyMCkgcC5nZngueCA9IHZ3ICsgMTIwO1xuICAgICAgICBpZiAocC5nZngueSA+IHZoICsgNDApIHAuZ2Z4LnkgPSAtMjA7XG4gICAgICAgIHAuZ2Z4LnNldEFscGhhKHAuYmFzZUFscGhhICogdGhpcy5zYW5kc3Rvcm1JbnRlbnNpdHkgKiBwdWxzZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwLmdmeC5zZXRBbHBoYSgwKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IENvbmNlcHRFbnRyeSwgSHViSWQsIFNlYXNvblR5cGUsIFR1dG9yaWFsU3RlcCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEhVQl9NRVRBOiBSZWNvcmQ8XG4gIEh1YklkLFxuICB7XG4gICAgbmFtZTogc3RyaW5nO1xuICAgIHNob3J0TmFtZTogc3RyaW5nO1xuICAgIHJvbGU6IHN0cmluZztcbiAgICBkZXNjcmlwdGlvbjogc3RyaW5nO1xuICAgIG1hcFg6IG51bWJlcjtcbiAgICBtYXBZOiBudW1iZXI7XG4gIH1cbj4gPSB7XG4gIHJpdmVyX3BvcnQ6IHtcbiAgICBuYW1lOiAnTmlnZXIgUml2ZXIgUG9ydCcsXG4gICAgc2hvcnROYW1lOiAnUml2ZXIgUG9ydCcsXG4gICAgcm9sZTogJ0dyYWluIEJhcmdlcyAmIFJpdmVyIFRyYWRlJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdXb29kZW4gcGluYXNzZSBiYXJnZXMgYnJpbmcgbWlsbGV0IGFuZCByaWNlIGFsb25nIHRoZSBOaWdlciBSaXZlciB0byBmZWVkIFRpbWJ1a3R1XHUyMDE5cyBzY2hvbGFycyBhbmQgZmFtaWxpZXMuJyxcbiAgICBtYXBYOiA0NzUsXG4gICAgbWFwWTogNjc1LFxuICB9LFxuICBjYXJhdmFuX2dhdGU6IHtcbiAgICBuYW1lOiAnU2FoYXJhbiBDYXJhdmFuIEdhdGUnLFxuICAgIHNob3J0TmFtZTogJ0NhcmF2YW4gR2F0ZScsXG4gICAgcm9sZTogJ1BhcGVyIEltcG9ydHMgJiBDYXJhdmFuIFRvbGxzJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdDYW1lbCBjYXJhdmFucyBjcm9zcyB0aGUgU2FoYXJhIGNhcnJ5aW5nIGZpbmUgcGFwZXIgcmVhbXMgYW5kIHNhbHQgc2xhYnNcdTIwMTR0aGUgbGlmZWJsb29kIG9mIFNhbmtvcmVcdTIwMTlzIGJvb2ttYWtlcnMuJyxcbiAgICBtYXBYOiAxNDIwLFxuICAgIG1hcFk6IDM0NSxcbiAgfSxcbiAgc2Fua29yZToge1xuICAgIG5hbWU6ICdTYW5rb3JlIFVuaXZlcnNpdHkgJiBBcmNoaXZlcycsXG4gICAgc2hvcnROYW1lOiAnU2Fua29yZScsXG4gICAgcm9sZTogJ1NjcmliZSBQYXRyb25hZ2UgJiBMaWJyYXJpZXMnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1NjaG9sYXJzIGNvcHkgYXN0cm9ub215LCBtZWRpY2luZSwgbGF3LCBhbmQgcG9ldHJ5IG9udG8gaW1wb3J0ZWQgcGFwZXIuIEV4cGFuZCBhcmNoaXZlIHdpbmdzIHRvIHByZXNlcnZlIG1vcmUgZm9saW9zLicsXG4gICAgbWFwWDogOTY1LFxuICAgIG1hcFk6IDM2NSxcbiAgfSxcbiAgb2FzaXNfd2VsbHM6IHtcbiAgICBuYW1lOiAnT2FzaXMgV2VsbHMnLFxuICAgIHNob3J0TmFtZTogJ09hc2lzIFdlbGxzJyxcbiAgICByb2xlOiAnV2F0ZXIgVGFibGUgJiBJcnJpZ2F0aW9uJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdTdG9uZS1yaW1tZWQgd2VsbHMgZHJhdyBmcm9tIHRoZSB1bmRlcmdyb3VuZCB3YXRlciB0YWJsZS4gS2VlcCB0aGVtIGRyZWRnZWQgYW5kIGlycmlnYXRlZCBiZWZvcmUgZHJ5IHBlYWtzIGFuZCBzYW5kc3Rvcm1zLicsXG4gICAgbWFwWDogMTI3MCxcbiAgICBtYXBZOiA1ODUsXG4gIH0sXG4gIGZlc3RpdmFsX3BsYXphOiB7XG4gICAgbmFtZTogJ0Zlc3RpdmFsIFBsYXphJyxcbiAgICBzaG9ydE5hbWU6ICdGZXN0aXZhbCBQbGF6YScsXG4gICAgcm9sZTogJ01hbnVzY3JpcHQgRmVzdGl2YWxzICYgUmVub3duJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdTaG93Y2FzZSBTYW5rb3JlXHUyMDE5cyBtYW51c2NyaXB0cyB1bmRlciBpbmRpZ28gY2Fub3BpZXMgdG8gYXR0cmFjdCB2aXNpdGluZyBzY2hvbGFycywgZ2lmdHMsIGFuZCBsYXN0aW5nIENpdmljIFJlbm93bi4nLFxuICAgIG1hcFg6IDgyNSxcbiAgICBtYXBZOiA1NjUsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgU0VBU09OX01FVEE6IFJlY29yZDxcbiAgU2Vhc29uVHlwZSxcbiAge1xuICAgIG5hbWU6IHN0cmluZztcbiAgICBzaG9ydExhYmVsOiBzdHJpbmc7XG4gICAgYmFkZ2VDb2xvcjogc3RyaW5nO1xuICAgIHN1bW1hcnk6IHN0cmluZztcbiAgfVxuPiA9IHtcbiAgZmxvb2Q6IHtcbiAgICBuYW1lOiAnTmlnZXIgRmxvb2QgU2Vhc29uJyxcbiAgICBzaG9ydExhYmVsOiAnRmxvb2QgU2Vhc29uJyxcbiAgICBiYWRnZUNvbG9yOiAnIzI1NWM3YScsXG4gICAgc3VtbWFyeTpcbiAgICAgICdIaWdoIHJpdmVyIHdhdGVycyBtYWtlIEdyYWluIEJhcmdlcyBjaGVhcGVyIGFuZCBuYXR1cmFsbHkgcmVjaGFyZ2UgdGhlIE9hc2lzIFdlbGxzLicsXG4gIH0sXG4gIHRyYWRlX3BlYWs6IHtcbiAgICBuYW1lOiAnRHJ5LVNlYXNvbiBUcmFkZSBQZWFrJyxcbiAgICBzaG9ydExhYmVsOiAnVHJhZGUgUGVhaycsXG4gICAgYmFkZ2VDb2xvcjogJyNiODZhMjQnLFxuICAgIHN1bW1hcnk6XG4gICAgICAnU2FoYXJhbiBjYW1lbCByb3V0ZXMgYnVzdGxlISBQYXBlciBjYXJhdmFucyBjb3N0IGxlc3MgYW5kIENhcmF2YW4gVG9sbHMgJiBGZXN0aXZhbHMgZWFybiBib251cyBDb3dyaWVzLCBidXQgV2F0ZXIgZHJvcHMgZmFzdGVyLicsXG4gIH0sXG4gIHNhbmRzdG9ybToge1xuICAgIG5hbWU6ICdIYXJtYXR0YW4gU2FuZHN0b3JtJyxcbiAgICBzaG9ydExhYmVsOiAnU2FuZHN0b3JtJyxcbiAgICBiYWRnZUNvbG9yOiAnI2E2NGQxZicsXG4gICAgc3VtbWFyeTpcbiAgICAgICdEcnkgU2FoYXJhbiB3aW5kcyBibG93IGFtYmVyIGR1c3QgYW5kIHNoaWZ0aW5nIGR1bmVzISBXYXRlciBkcmFpbnMgcmFwaWRseSBhbmQgZHVuZXMgcmFpc2UgY2FyYXZhbiBjb3N0cyB1bnRpbCBjbGVhcmVkLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgaWQ6ICd3ZWxjb21lJyxcbiAgICB0aXRsZTogJ1dlbGNvbWUsIFN0ZXdhcmQgb2YgU2Fua29yZSEnLFxuICAgIGJvZHk6ICdJdCBpcyAxMzg2IGluIFRpbWJ1a3R1LCB3aGVyZSB0aGUgTmlnZXIgUml2ZXIgbWVldHMgdGhlIFNhaGFyYS4gWW91ciBtaXNzaW9uIGlzIHRvIGtlZXAgdGhlIGNpdHkgZmVkLCB3YXRlcmVkLCBhbmQgc3VwcGxpZWQgd2l0aCBwYXBlciBzbyBzY2hvbGFycyBjYW4gcHJlc2VydmUgbWFudXNjcmlwdHMuJyxcbiAgICB0aXA6ICdHb2FsOiBSZWFjaCAxMjAgQ2l2aWMgUmVub3duIGFuZCBBcmNoaXZlIFRpZXIgMyB3aXRoaW4gMTIgc2Vhc29ucyB3aXRob3V0IHJ1bm5pbmcgb3V0IG9mIEdyYWluIG9yIFdhdGVyLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2h1YnMnLFxuICAgIHRpdGxlOiAnVGFwIEFueSBIdWIgb24gdGhlIE1hcCcsXG4gICAgYm9keTogJ1RpbWJ1a3R1IGhhcyA1IHZpdGFsIGh1YnM6IFJpdmVyIFBvcnQgKEdyYWluKSwgQ2FyYXZhbiBHYXRlIChQYXBlciAmIENvd3JpZXMpLCBTYW5rb3JlIFVuaXZlcnNpdHkgKFNjcmliZXMgJiBBcmNoaXZlcyksIE9hc2lzIFdlbGxzIChXYXRlciksIGFuZCBGZXN0aXZhbCBQbGF6YSAoUmVub3duKS4nLFxuICAgIHRpcDogJ1RhcCBhIGJ1aWxkaW5nIGRpcmVjdGx5IG9uIHRoZSBtYXBcdTIwMTRvciB0YXAgaXRzIG5hbWUgYnV0dG9uIGF0IHRoZSBib3R0b21cdTIwMTR0byBpc3N1ZSBTdGV3YXJkIE9yZGVycy4nLFxuICAgIGZvY3VzSHViOiAnc2Fua29yZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xlZGdlcicsXG4gICAgdGl0bGU6ICdQbGFuIFdpdGggdGhlIFN1cHBseSBMZWRnZXInLFxuICAgIGJvZHk6ICdUaGUgdG9wIGJhciBzaG93cyB5b3VyIGN1cnJlbnQgR3JhaW4sIFBhcGVyLCBXYXRlciwgTWFudXNjcmlwdHMsIENvd3JpZXMsIGFuZCBSZW5vd24uIE9wZW4gdGhlIExlZGdlciBhbnl0aW1lIHRvIGZvcmVjYXN0IG5leHQgc2Vhc29uXHUyMDE5cyBnYWlucyBhbmQgc2hvcnRhZ2VzLicsXG4gICAgdGlwOiAnUmVhbC13b3JsZCBzdGV3YXJkcyBidWRnZXQgYWhlYWQ6IGFsd2F5cyBrZWVwIEdyYWluIGFuZCBXYXRlciByZXNlcnZlcyBhYm92ZSB6ZXJvIGJlZm9yZSB0aGUgc2Vhc29uIGVuZHMhJyxcbiAgICBmb2N1c1VpOiAnbGVkZ2VyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2Vhc29ucycsXG4gICAgdGl0bGU6ICczIE9yZGVycyBQZXIgU2Vhc29uJyxcbiAgICBib2R5OiAnWW91IGhhdmUgMyBTdGV3YXJkIE9yZGVycyBlYWNoIHNlYXNvbi4gV2hlbiB5b3UgYXJlIHJlYWR5LCBwcmVzcyBOZXh0IFNlYXNvbiB0byBjb2xsZWN0IHNjcmliZSBtYW51c2NyaXB0cywgcGF5IHVwa2VlcCwgYW5kIGZhY2UgdGhlIG5leHQgd2VhdGhlciBjeWNsZS4nLFxuICAgIHRpcDogJ1RyeSBvcmRlcmluZyBhIEdyYWluIEJhcmdlIGF0IHRoZSBSaXZlciBQb3J0IG9yIGNvbGxlY3RpbmcgQ2FyYXZhbiBUb2xscywgdGhlbiBhZHZhbmNlIHRoZSBzZWFzb24hJyxcbiAgICBmb2N1c1VpOiAnbmV4dF9zZWFzb24nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRTOiBSZWNvcmQ8c3RyaW5nLCBDb25jZXB0RW50cnk+ID0ge1xuICBzdXBwbHlfY2hhaW46IHtcbiAgICBpZDogJ3N1cHBseV9jaGFpbicsXG4gICAgdGVybTogJ1N1cHBseSBDaGFpbicsXG4gICAgc3VidGl0bGU6ICdDb25uZWN0aW5nIFJpdmVyIEZhcm1zIHRvIERlc2VydCBTY2hvbGFycycsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0Egc3VwcGx5IGNoYWluIGlzIHRoZSBjb25uZWN0ZWQgcGF0aCB0aGF0IG1vdmVzIHJhdyBtYXRlcmlhbHNcdTIwMTRsaWtlIGdyYWluIG9uIHJpdmVyIGJhcmdlcyBhbmQgcGFwZXIgb24gY2FtZWwgY2FyYXZhbnNcdTIwMTRmcm9tIHdoZXJlIHRoZXkgYXJlIG1hZGUgdG8gdGhlIHBlb3BsZSB3aG8gbmVlZCB0aGVtLicsXG4gICAgaW5HYW1lVGlwOlxuICAgICAgJ0J1eSBHcmFpbiBkdXJpbmcgRmxvb2QgU2Vhc29uIGFuZCBQYXBlciBkdXJpbmcgRHJ5LVNlYXNvbiBUcmFkZSBQZWFrIHdoZW4gdHJhbnNwb3J0IGNvc3RzIGFyZSBsb3dlc3QuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ01vZGVybiBjaXRpZXMgc3RpbGwgcmVseSBvbiBwb3J0cywgaGlnaHdheXMsIGFuZCB3YXJlaG91c2VzIHdvcmtpbmcgdG9nZXRoZXIgc28gZm9vZCwgbWVkaWNpbmUsIGFuZCBzY2hvb2wgc3VwcGxpZXMgYXJyaXZlIG9uIHRpbWUuJyxcbiAgfSxcbiAgcGF0cm9uYWdlOiB7XG4gICAgaWQ6ICdwYXRyb25hZ2UnLFxuICAgIHRlcm06ICdTY2hvbGFybHkgUGF0cm9uYWdlJyxcbiAgICBzdWJ0aXRsZTogJ0ludmVzdGluZyBpbiBLbm93bGVkZ2UgJiBTY3JpYmVzJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnUGF0cm9uYWdlIG1lYW5zIGZ1bmRpbmcgYXJ0aXN0cywgdGVhY2hlcnMsIG9yIHNjcmliZXMgc28gdGhleSBjYW4gZm9jdXMgb24gY3JlYXRpbmcgYm9va3MgYW5kIGRpc2NvdmVyaWVzIGluc3RlYWQgb2Ygd29ycnlpbmcgYWJvdXQgZGFpbHkgZXhwZW5zZXMuJyxcbiAgICBpbkdhbWVUaXA6XG4gICAgICAnRWFjaCBTY3JpYmUgR3VpbGQgeW91IHBhdHJvbml6ZSB0dXJucyBQYXBlciwgR3JhaW4sIGFuZCBXYXRlciBpbnRvIE1hbnVzY3JpcHRzIGV2ZXJ5IHNlYXNvblx1MjAxNGFuZCBkcmF3cyB0dWl0aW9uIENvd3JpZXMgZnJvbSB2aXNpdGluZyBzdHVkZW50cy4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnVG9kYXksIHB1YmxpYyBsaWJyYXJpZXMsIHNjaG9sYXJzaGlwcywgYW5kIHJlc2VhcmNoIGdyYW50cyB3b3JrIGxpa2UgcGF0cm9uYWdlIHRvIHN1cHBvcnQgbGVhcm5pbmcgYW5kIHNjaWVuY2UuJyxcbiAgfSxcbiAgdHJhZGVfcGVhazoge1xuICAgIGlkOiAndHJhZGVfcGVhaycsXG4gICAgdGVybTogJ0RyeS1TZWFzb24gVHJhZGUgUGVhaycsXG4gICAgc3VidGl0bGU6ICdTZWFzb25hbCBTdXBwbHkgJiBEZW1hbmQnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdXaGVuIGRlc2VydCByb2FkcyBkcnkgb3V0IGFmdGVyIHRoZSByYWlucywgaHVuZHJlZHMgb2YgY2FtZWwgY2FyYXZhbnMgYXJyaXZlIGF0IG9uY2UuIEhpZ2ggc3VwcGx5IG1ha2VzIFBhcGVyIGNoZWFwZXIsIGFuZCBidXN5IG1hcmtldHMgYnJpbmcgaGlnaGVyIHRyYWRlIHRvbGxzIScsXG4gICAgaW5HYW1lVGlwOlxuICAgICAgJ0NvbGxlY3QgQ2FyYXZhbiBUb2xscywgc3RvY2sgdXAgb24gUGFwZXIsIG9yIGhvc3QgYSBNYW51c2NyaXB0IEZlc3RpdmFsIG5vdyBmb3IgYm9udXMgQ2l2aWMgUmVub3duIGFuZCBDb3dyaWVzXHUyMDE0d2hpbGUgd2F0Y2hpbmcgeW91ciBXYXRlciBsZXZlbC4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnU2Vhc29uYWwgZGVtYW5kIHN0aWxsIHNoYXBlcyByZWFsIGVjb25vbWllcywgZnJvbSBoYXJ2ZXN0IG1hcmtldHMgdG8gaG9saWRheSBzaGlwcGluZyBwZWFrcy4nLFxuICB9LFxuICB3YXRlcl90YWJsZToge1xuICAgIGlkOiAnd2F0ZXJfdGFibGUnLFxuICAgIHRlcm06ICdIYXJtYXR0YW4gU2FuZHN0b3JtICYgV2F0ZXIgVGFibGUnLFxuICAgIHN1YnRpdGxlOiAnUmVzaWxpZW5jZSBBZ2FpbnN0IEhhcnNoIFdlYXRoZXInLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdUaGUgSGFybWF0dGFuIGlzIGEgaG90LCBkcnkgU2FoYXJhbiB3aW5kIHRoYXQgYmxvd3MgZmluZSBzYW5kIGFjcm9zcyBXZXN0IEFmcmljYS4gSXQgc3BlZWRzIHVwIGV2YXBvcmF0aW9uIGFuZCBjYW4gbG93ZXIgdGhlIHdhdGVyIHRhYmxlXHUyMDE0dGhlIHVuZGVyZ3JvdW5kIGxheWVyIG9mIHJvY2sgYW5kIHNvaWwgaG9sZGluZyBmcmVzaCB3YXRlci4nLFxuICAgIGluR2FtZVRpcDpcbiAgICAgICdEcmVkZ2UgT2FzaXMgV2VsbHMsIGJ1aWxkIFN0b25lIElycmlnYXRpb24gQ2hhbm5lbHMsIGFuZCBjbGVhciBTaGlmdGluZyBEdW5lcyBhdCB0aGUgQ2FyYXZhbiBHYXRlIHRvIHByb3RlY3QgeW91ciBjaXR5IGR1cmluZyBzYW5kc3Rvcm1zLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdDaXRpZXMgaW4gYXJpZCByZWdpb25zIHVzZSB1bmRlcmdyb3VuZCBhcXVpZmVycywgbGluZWQgY2FuYWxzLCBhbmQgd2luZGJyZWFrcyB0byBjb25zZXJ2ZSB3YXRlciBkdXJpbmcgZHJvdWdodHMuJyxcbiAgfSxcbiAgYXJjaGl2ZV9wcmVzZXJ2YXRpb246IHtcbiAgICBpZDogJ2FyY2hpdmVfcHJlc2VydmF0aW9uJyxcbiAgICB0ZXJtOiAnQXJjaGl2ZSBQcmVzZXJ2YXRpb24nLFxuICAgIHN1YnRpdGxlOiAnUHJvdGVjdGluZyBTaGFyZWQgS25vd2xlZGdlJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQW4gYXJjaGl2ZSBpcyBhIHNhZmUsIG9yZ2FuaXplZCBsaWJyYXJ5IGJ1aWx0IHRvIHByb3RlY3QgaW1wb3J0YW50IHJlY29yZHMgYW5kIGJvb2tzIGZyb20gZHVzdCwgaW5zZWN0cywgYW5kIHRpbWUgc28gZnV0dXJlIGdlbmVyYXRpb25zIGNhbiByZWFkIHRoZW0uJyxcbiAgICBpbkdhbWVUaXA6XG4gICAgICAnRXhwYW5kaW5nIFNhbmtvcmVcdTIwMTlzIEFyY2hpdmUgV2luZ3MgcmFpc2VzIHlvdXIgc3RvcmFnZSBsaW1pdCwgYm9vc3RzIENpdmljIFJlbm93biwgYW5kIGJyaW5ncyBzdGVhZHkgZW5kb3dtZW50IENvd3JpZXMgZXZlcnkgc2Vhc29uLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdNdXNldW1zLCBuYXRpb25hbCBhcmNoaXZlcywgYW5kIGRpZ2l0YWwgYmFja3VwcyBwcmVzZXJ2ZSBoaXN0b3J5LCBjbGltYXRlIHJlY29yZHMsIGFuZCBsaXRlcmF0dXJlIGFyb3VuZCB0aGUgd29ybGQuJyxcbiAgfSxcbiAgY2l2aWNfcmVub3duOiB7XG4gICAgaWQ6ICdjaXZpY19yZW5vd24nLFxuICAgIHRlcm06ICdDaXZpYyBSZW5vd24gJiBDdWx0dXJhbCBGZXN0aXZhbHMnLFxuICAgIHN1YnRpdGxlOiAnVHVybmluZyBLbm93bGVkZ2UgSW50byBDb21tdW5pdHkgUHJpZGUnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdDaXZpYyBSZW5vd24gaXMgYSBjaXR5XHUyMDE5cyByZXB1dGF0aW9uIGZvciB3aXNkb20sIGhvc3BpdGFsaXR5LCBhbmQgZmFpcm5lc3MuIEhvc3RpbmcgTWFudXNjcmlwdCBGZXN0aXZhbHMgaW52aXRlcyBzY2hvbGFycyBhbmQgbWVyY2hhbnRzIGZyb20gYWZhciB0byBjZWxlYnJhdGUgbGVhcm5pbmcuJyxcbiAgICBpbkdhbWVUaXA6XG4gICAgICAnTWFrZSBzdXJlIHlvdSBoYXZlIGV4dHJhIEdyYWluIGFuZCBXYXRlciBiZWZvcmUgaG9zdGluZyBhIGJpZyBGZXN0aXZhbCBzbyB5b3VyIGd1ZXN0cyBhcmUgd2VsY29tZWQgd2l0aG91dCBkcmFpbmluZyBjaXR5IHJlc2VydmVzLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdCb29rIGZhaXJzLCBzY2llbmNlIGV4cG9zLCBhbmQgY3VsdHVyYWwgZmVzdGl2YWxzIGJyaW5nIGNvbW11bml0aWVzIHRvZ2V0aGVyIGFuZCBzdHJlbmd0aGVuIGxvY2FsIGVjb25vbWllcy4nLFxuICB9LFxufTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgQ09OQ0VQVFMsIFNFQVNPTl9NRVRBLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uJztcbmltcG9ydCB0eXBlIHtcbiAgRm9yZWNhc3REZWx0YSxcbiAgSHViQWN0aW9uRGVmLFxuICBIdWJJZCxcbiAgUmVzb3VyY2VzLFxuICBTY3JlZW5TdGF0ZSxcbiAgU2Vhc29uTG9nRW50cnksXG4gIFNlYXNvblR5cGUsXG4gIFNpbVNuYXBzaG90LFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc25hcHNob3Q6IFNpbVNuYXBzaG90KSA9PiB2b2lkO1xuICBhY3Rpb25QZXJmb3JtZWQ6IChwYXlsb2FkOiB7XG4gICAgYWN0aW9uSWQ6IHN0cmluZztcbiAgICBodWI6IEh1YklkO1xuICAgIGxhYmVsOiBzdHJpbmc7XG4gICAgZmxvYXRUZXh0OiBzdHJpbmc7XG4gICAgdG9rZW5UeXBlPzogJ2JhcmdlJyB8ICdjYXJhdmFuJyB8ICdtYW51c2NyaXB0JyB8ICd3YXRlcicgfCAnZmVzdGl2YWwnIHwgJ2R1bmVfY2xlYXInO1xuICB9KSA9PiB2b2lkO1xuICBzZWFzb25BZHZhbmNlZDogKHBheWxvYWQ6IHtcbiAgICBzZWFzb246IG51bWJlcjtcbiAgICBzZWFzb25UeXBlOiBTZWFzb25UeXBlO1xuICAgIGhlYWRsaW5lOiBzdHJpbmc7XG4gICAgc2FuZHN0b3JtOiBib29sZWFuO1xuICB9KSA9PiB2b2lkO1xuICBjb25jZXB0VW5sb2NrZWQ6IChjb25jZXB0SWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgZ2FtZU92ZXI6IChzbmFwc2hvdDogU2ltU25hcHNob3QpID0+IHZvaWQ7XG59XG5cbmNvbnN0IFNFQVNPTl9DWUNMRTogU2Vhc29uVHlwZVtdID0gWydmbG9vZCcsICd0cmFkZV9wZWFrJywgJ3NhbmRzdG9ybSddO1xuXG5leHBvcnQgY2xhc3MgU2V0dGxlbWVudFNpbSBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudHM+IHtcbiAgcHJpdmF0ZSBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBzZWFzb24gPSAxO1xuICBwcml2YXRlIHJlYWRvbmx5IG1heFNlYXNvbnMgPSAxMjtcbiAgcHJpdmF0ZSBhY3Rpb25zTGVmdCA9IDM7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWF4QWN0aW9ucyA9IDM7XG4gIHByaXZhdGUgcmVzb3VyY2VzOiBSZXNvdXJjZXMgPSB7XG4gICAgZ3JhaW46IDI2LFxuICAgIHBhcGVyOiAxNCxcbiAgICB3YXRlcjogMjgsXG4gICAgbWFudXNjcmlwdHM6IDQsXG4gICAgcmVub3duOiAxNSxcbiAgICBjb3dyaWVzOiA0MixcbiAgfTtcbiAgcHJpdmF0ZSBzY3JpYmVzID0gMjtcbiAgcHJpdmF0ZSByZWFkb25seSBtYXhTY3JpYmVzID0gNTtcbiAgcHJpdmF0ZSBhcmNoaXZlVGllciA9IDE7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWF4QXJjaGl2ZVRpZXIgPSA0O1xuICBwcml2YXRlIHdlbGxJbnRlZ3JpdHkgPSAxMDA7XG4gIHByaXZhdGUgaXJyaWdhdGlvbkxldmVsID0gMDtcbiAgcHJpdmF0ZSByZWFkb25seSBtYXhJcnJpZ2F0aW9uTGV2ZWwgPSAzO1xuICBwcml2YXRlIGR1bmVCbG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgY3Jpc2lzU3RyaWtlcyA9IDA7XG4gIHByaXZhdGUgc2VsZWN0ZWRIdWI6IEh1YklkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcmVhZG9ubHkgdGFyZ2V0UmVub3duID0gMTIwO1xuICBwcml2YXRlIHJlYWRvbmx5IHRhcmdldEFyY2hpdmVUaWVyID0gMztcbiAgcHJpdmF0ZSBvdXRjb21lOiAnbm9uZScgfCAndmljdG9yeScgfCAnZGVmZWF0JyA9ICdub25lJztcbiAgcHJpdmF0ZSBvdXRjb21lVGl0bGUgPSAnJztcbiAgcHJpdmF0ZSBvdXRjb21lUmVhc29uID0gJyc7XG4gIHByaXZhdGUgZmVzdGl2YWxzSG9zdGVkID0gMDtcbiAgcHJpdmF0ZSBtYW51c2NyaXB0c0NyZWF0ZWRUb3RhbCA9IDQ7XG4gIHByaXZhdGUgbGFzdEV2ZW50QmFubmVyID0gJ05pZ2VyIHdhdGVycyByaXNlIGdlbnRseS4gU2Fua29yZVx1MjAxOXMgc2NyaWJlcyBhd2FpdCB5b3VyIHN0ZXdhcmRzaGlwLic7XG4gIHByaXZhdGUgdW5sb2NrZWRDb25jZXB0cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIHR1dG9yaWFsQWN0aXZlID0gdHJ1ZTtcbiAgcHJpdmF0ZSB0dXRvcmlhbFN0ZXBJbmRleCA9IDA7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgYmVzdFJlbm93biA9IDA7XG4gIHByaXZhdGUgbG9nczogU2Vhc29uTG9nRW50cnlbXSA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKGJlc3RSZW5vd24gPSAwKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLmJlc3RSZW5vd24gPSBiZXN0UmVub3duO1xuICB9XG5cbiAgZ2V0U2Vhc29uVHlwZShzZWFzb25OdW0gPSB0aGlzLnNlYXNvbik6IFNlYXNvblR5cGUge1xuICAgIHJldHVybiBTRUFTT05fQ1lDTEVbKHNlYXNvbk51bSAtIDEpICUgU0VBU09OX0NZQ0xFLmxlbmd0aF07XG4gIH1cblxuICBnZXRBcmNoaXZlQ2FwYWNpdHkodGllciA9IHRoaXMuYXJjaGl2ZVRpZXIpOiBudW1iZXIge1xuICAgIHJldHVybiAxMCArICh0aWVyIC0gMSkgKiAxMDtcbiAgfVxuXG4gIHN0YXJ0TmV3R2FtZShza2lwVHV0b3JpYWwgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc2Vhc29uID0gMTtcbiAgICB0aGlzLmFjdGlvbnNMZWZ0ID0gdGhpcy5tYXhBY3Rpb25zO1xuICAgIHRoaXMucmVzb3VyY2VzID0ge1xuICAgICAgZ3JhaW46IDI2LFxuICAgICAgcGFwZXI6IDE0LFxuICAgICAgd2F0ZXI6IDI4LFxuICAgICAgbWFudXNjcmlwdHM6IDQsXG4gICAgICByZW5vd246IDE1LFxuICAgICAgY293cmllczogNDIsXG4gICAgfTtcbiAgICB0aGlzLnNjcmliZXMgPSAyO1xuICAgIHRoaXMuYXJjaGl2ZVRpZXIgPSAxO1xuICAgIHRoaXMud2VsbEludGVncml0eSA9IDEwMDtcbiAgICB0aGlzLmlycmlnYXRpb25MZXZlbCA9IDA7XG4gICAgdGhpcy5kdW5lQmxvY2tlZCA9IGZhbHNlO1xuICAgIHRoaXMuY3Jpc2lzU3RyaWtlcyA9IDA7XG4gICAgdGhpcy5zZWxlY3RlZEh1YiA9IG51bGw7XG4gICAgdGhpcy5vdXRjb21lID0gJ25vbmUnO1xuICAgIHRoaXMub3V0Y29tZVRpdGxlID0gJyc7XG4gICAgdGhpcy5vdXRjb21lUmVhc29uID0gJyc7XG4gICAgdGhpcy5mZXN0aXZhbHNIb3N0ZWQgPSAwO1xuICAgIHRoaXMubWFudXNjcmlwdHNDcmVhdGVkVG90YWwgPSA0O1xuICAgIHRoaXMudW5sb2NrZWRDb25jZXB0cy5jbGVhcigpO1xuICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSAhc2tpcFR1dG9yaWFsO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwSW5kZXggPSAwO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5sYXN0RXZlbnRCYW5uZXIgPSAnU2Vhc29uIDEgXHUyMDE0IE5pZ2VyIEZsb29kIFNlYXNvbjogQmFyZ2VzIGFyZSBjaGVhcCBhbmQgd2VsbHMgYXJlIGZ1bGwhJztcbiAgICB0aGlzLmxvZ3MgPSBbXG4gICAgICB7XG4gICAgICAgIHNlYXNvbjogMSxcbiAgICAgICAgc2Vhc29uVHlwZTogJ2Zsb29kJyxcbiAgICAgICAgaGVhZGxpbmU6ICdBcHBvaW50ZWQgU3Rld2FyZCBvZiBTYW5rb3JlJyxcbiAgICAgICAgZGV0YWlsczogJ0JlZ2luIGJhbGFuY2luZyByaXZlciBncmFpbiwgU2FoYXJhbiBwYXBlciwgb2FzaXMgd2F0ZXIsIGFuZCBzY2hvbGFybHkgYXJjaGl2ZXMuJyxcbiAgICAgIH0sXG4gICAgXTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgc2V0UGF1c2VkKHBhdXNlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcGF1c2VkO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBzZXRCZXN0UmVub3duKHZhbDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHZhbCA+IHRoaXMuYmVzdFJlbm93bikge1xuICAgICAgdGhpcy5iZXN0UmVub3duID0gdmFsO1xuICAgIH1cbiAgfVxuXG4gIHNlbGVjdEh1YihodWI6IEh1YklkIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zZWxlY3RlZEh1YiA9IGh1YjtcbiAgICBpZiAodGhpcy50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID09PSAxICYmIGh1YiAhPT0gbnVsbCkge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9IDI7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBuZXh0VHV0b3JpYWxTdGVwKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50dXRvcmlhbEFjdGl2ZSkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcEluZGV4ICsgMSA+PSBUVVRPUklBTF9TVEVQUy5sZW5ndGgpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCArPSAxO1xuICAgIH1cbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50dXRvcmlhbEFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgZ2V0TG9ncygpOiBTZWFzb25Mb2dFbnRyeVtdIHtcbiAgICByZXR1cm4gdGhpcy5sb2dzLnNsaWNlKC04KS5yZXZlcnNlKCk7XG4gIH1cblxuICBnZXRIdWJBY3Rpb25zKGh1YjogSHViSWQpOiBIdWJBY3Rpb25EZWZbXSB7XG4gICAgY29uc3Qgc1R5cGUgPSB0aGlzLmdldFNlYXNvblR5cGUoKTtcbiAgICBjb25zdCBoYXNBcCA9IHRoaXMuYWN0aW9uc0xlZnQgPiAwO1xuICAgIGNvbnN0IGFwUmVhc29uID0gaGFzQXAgPyB1bmRlZmluZWQgOiAnTm8gU3Rld2FyZCBPcmRlcnMgbGVmdCBcdTIwMTQgYWR2YW5jZSBzZWFzb24nO1xuICAgIGNvbnN0IHIgPSB0aGlzLnJlc291cmNlcztcblxuICAgIGlmIChodWIgPT09ICdyaXZlcl9wb3J0Jykge1xuICAgICAgY29uc3QgYmFyZ2VDb3N0ID0gc1R5cGUgPT09ICdmbG9vZCcgPyA4IDogMTI7XG4gICAgICBjb25zdCBzZWxsUmV3YXJkID0gc1R5cGUgPT09ICd0cmFkZV9wZWFrJyA/IDI0IDogMTg7XG4gICAgICByZXR1cm4gW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdjaGFydGVyX2JhcmdlJyxcbiAgICAgICAgICBodWIsXG4gICAgICAgICAgbGFiZWw6ICdDaGFydGVyIEdyYWluIEJhcmdlJyxcbiAgICAgICAgICBzdW1tYXJ5OlxuICAgICAgICAgICAgc1R5cGUgPT09ICdmbG9vZCdcbiAgICAgICAgICAgICAgPyAnRmxvb2QgU2Vhc29uIGRpc2NvdW50ISBIaWdoIHJpdmVyIGNhcnJpZXMgZnVsbCBncmFpbiBwaW5hc3Nlcy4nXG4gICAgICAgICAgICAgIDogJ1NlbmQgYSByaXZlciBiYXJnZSB0byBicmluZyBmcmVzaCBtaWxsZXQgYW5kIHJpY2UuJyxcbiAgICAgICAgICBjb3N0VGV4dDogYCR7YmFyZ2VDb3N0fSBDb3dyaWVzIFx1MDBCNyAxIE9yZGVyYCxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnKzE4IEdyYWluJyxcbiAgICAgICAgICBjYW5BZmZvcmQ6IGhhc0FwICYmIHIuY293cmllcyA+PSBiYXJnZUNvc3QsXG4gICAgICAgICAgZGlzYWJsZWRSZWFzb246ICFoYXNBcCA/IGFwUmVhc29uIDogci5jb3dyaWVzIDwgYmFyZ2VDb3N0ID8gJ05lZWQgbW9yZSBDb3dyaWVzJyA6IHVuZGVmaW5lZCxcbiAgICAgICAgICBoaWdobGlnaHQ6IHIuZ3JhaW4gPCAxNCxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnc2VsbF9ncmFpbicsXG4gICAgICAgICAgaHViLFxuICAgICAgICAgIGxhYmVsOiAnVHJhZGUgU3VycGx1cyBHcmFpbicsXG4gICAgICAgICAgc3VtbWFyeTogJ1NlbGwgZXh0cmEgZ3JhaW4gdG8gcGFzc2luZyBtZXJjaGFudHMgZm9yIHRyZWFzdXJ5IENvd3JpZXMuJyxcbiAgICAgICAgICBjb3N0VGV4dDogJzEyIEdyYWluIFx1MDBCNyAxIE9yZGVyJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiBgKyR7c2VsbFJld2FyZH0gQ293cmllc2AsXG4gICAgICAgICAgY2FuQWZmb3JkOiBoYXNBcCAmJiByLmdyYWluID49IDEyLFxuICAgICAgICAgIGRpc2FibGVkUmVhc29uOiAhaGFzQXAgPyBhcFJlYXNvbiA6IHIuZ3JhaW4gPCAxMiA/ICdOZWVkIGF0IGxlYXN0IDEyIEdyYWluJyA6IHVuZGVmaW5lZCxcbiAgICAgICAgfSxcbiAgICAgIF07XG4gICAgfVxuXG4gICAgaWYgKGh1YiA9PT0gJ2NhcmF2YW5fZ2F0ZScpIHtcbiAgICAgIGNvbnN0IGJhc2VQYXBlckNvc3QgPSBzVHlwZSA9PT0gJ3RyYWRlX3BlYWsnID8gMTAgOiAxNDtcbiAgICAgIGNvbnN0IHBhcGVyQ29zdCA9IGJhc2VQYXBlckNvc3QgKyAodGhpcy5kdW5lQmxvY2tlZCA/IDQgOiAwKTtcbiAgICAgIGNvbnN0IHRvbGxHYWluID0gc1R5cGUgPT09ICd0cmFkZV9wZWFrJyA/IDI4IDogc1R5cGUgPT09ICdzYW5kc3Rvcm0nID8gMTQgOiAyMDtcbiAgICAgIGNvbnN0IGFjdGlvbnM6IEh1YkFjdGlvbkRlZltdID0gW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdpbXBvcnRfcGFwZXInLFxuICAgICAgICAgIGh1YixcbiAgICAgICAgICBsYWJlbDogJ0ltcG9ydCBQYXBlciBDYXJhdmFuJyxcbiAgICAgICAgICBzdW1tYXJ5OiB0aGlzLmR1bmVCbG9ja2VkXG4gICAgICAgICAgICA/ICdTaGlmdGluZyBkdW5lcyBhZGQgKzQgQ293cmllcyB1bnRpbCBjbGVhcmVkISdcbiAgICAgICAgICAgIDogc1R5cGUgPT09ICd0cmFkZV9wZWFrJ1xuICAgICAgICAgICAgICA/ICdUcmFkZSBQZWFrIGRpc2NvdW50IG9uIGZpbmUgU2FoYXJhbiBwYXBlciByZWFtcyEnXG4gICAgICAgICAgICAgIDogJ0JyaW5nIGNhbWVsIGxvYWRzIG9mIHdyaXRpbmcgcGFwZXIgZm9yIFNhbmtvcmUgc2NyaWJlcy4nLFxuICAgICAgICAgIGNvc3RUZXh0OiBgJHtwYXBlckNvc3R9IENvd3JpZXMgXHUwMEI3IDEgT3JkZXJgLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICcrMTQgUGFwZXInLFxuICAgICAgICAgIGNhbkFmZm9yZDogaGFzQXAgJiYgci5jb3dyaWVzID49IHBhcGVyQ29zdCxcbiAgICAgICAgICBkaXNhYmxlZFJlYXNvbjogIWhhc0FwID8gYXBSZWFzb24gOiByLmNvd3JpZXMgPCBwYXBlckNvc3QgPyAnTmVlZCBtb3JlIENvd3JpZXMnIDogdW5kZWZpbmVkLFxuICAgICAgICAgIGhpZ2hsaWdodDogci5wYXBlciA8IDgsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2NvbGxlY3RfdG9sbHMnLFxuICAgICAgICAgIGh1YixcbiAgICAgICAgICBsYWJlbDogJ0NvbGxlY3QgQ2FyYXZhbiBUb2xscycsXG4gICAgICAgICAgc3VtbWFyeTpcbiAgICAgICAgICAgIHNUeXBlID09PSAndHJhZGVfcGVhaydcbiAgICAgICAgICAgICAgPyAnQnVzeSBkcnktc2Vhc29uIGNhcmF2YW5zIHBheSBnZW5lcm91cyBnYXRlIGR1dGllcyEnXG4gICAgICAgICAgICAgIDogJ0dhdGhlciBzYWZlLXBhc3NhZ2UgZHV0aWVzIGZyb20gc2FsdCAmIGdvbGQgdHJhZGVycy4nLFxuICAgICAgICAgIGNvc3RUZXh0OiAnMSBPcmRlcicsXG4gICAgICAgICAgZWZmZWN0VGV4dDogYCske3RvbGxHYWlufSBDb3dyaWVzYCxcbiAgICAgICAgICBjYW5BZmZvcmQ6IGhhc0FwLFxuICAgICAgICAgIGRpc2FibGVkUmVhc29uOiBhcFJlYXNvbixcbiAgICAgICAgICBoaWdobGlnaHQ6IHIuY293cmllcyA8IDE1LFxuICAgICAgICB9LFxuICAgICAgXTtcbiAgICAgIGlmICh0aGlzLmR1bmVCbG9ja2VkKSB7XG4gICAgICAgIGFjdGlvbnMudW5zaGlmdCh7XG4gICAgICAgICAgaWQ6ICdjbGVhcl9kdW5lcycsXG4gICAgICAgICAgaHViLFxuICAgICAgICAgIGxhYmVsOiAnQ2xlYXIgU2hpZnRpbmcgRHVuZXMnLFxuICAgICAgICAgIHN1bW1hcnk6ICdTZW5kIHdvcmsgY3Jld3MgdG8gc2hvdmVsIHdpbmQtYmxvd24gc2FuZCBvZmYgdGhlIGNhcmF2YW4gdHJhY2tzLicsXG4gICAgICAgICAgY29zdFRleHQ6ICc4IENvd3JpZXMgXHUwMEI3IDEgT3JkZXInLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICdSZW1vdmVzIGR1bmUgc3VyY2hhcmdlICYgc2F2ZXMgV2F0ZXInLFxuICAgICAgICAgIGNhbkFmZm9yZDogaGFzQXAgJiYgci5jb3dyaWVzID49IDgsXG4gICAgICAgICAgZGlzYWJsZWRSZWFzb246ICFoYXNBcCA/IGFwUmVhc29uIDogci5jb3dyaWVzIDwgOCA/ICdOZWVkIDggQ293cmllcycgOiB1bmRlZmluZWQsXG4gICAgICAgICAgaGlnaGxpZ2h0OiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBhY3Rpb25zO1xuICAgIH1cblxuICAgIGlmIChodWIgPT09ICdzYW5rb3JlJykge1xuICAgICAgY29uc3QgbmV4dFRpZXIgPSB0aGlzLmFyY2hpdmVUaWVyICsgMTtcbiAgICAgIGNvbnN0IGV4cGFuZE1zQ29zdCA9IDQgKyB0aGlzLmFyY2hpdmVUaWVyICogMjsgLy8gNiwgOCwgMTBcbiAgICAgIGNvbnN0IGV4cGFuZENvd3J5Q29zdCA9IDE0ICsgdGhpcy5hcmNoaXZlVGllciAqIDg7IC8vIDIyLCAzMCwgMzhcbiAgICAgIGNvbnN0IGNhbkV4cGFuZCA9IHRoaXMuYXJjaGl2ZVRpZXIgPCB0aGlzLm1heEFyY2hpdmVUaWVyO1xuICAgICAgY29uc3QgY2FwID0gdGhpcy5nZXRBcmNoaXZlQ2FwYWNpdHkoKTtcbiAgICAgIHJldHVybiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3BhdHJvbml6ZV9zY3JpYmUnLFxuICAgICAgICAgIGh1YixcbiAgICAgICAgICBsYWJlbDogYFBhdHJvbml6ZSBTY3JpYmUgR3VpbGQgKCR7dGhpcy5zY3JpYmVzfS8ke3RoaXMubWF4U2NyaWJlc30pYCxcbiAgICAgICAgICBzdW1tYXJ5OiAnU3BvbnNvciBhIG5ldyBndWlsZCAoKzIgTWFudXNjcmlwdHMgJiArNiBDb3dyaWVzIHBlciBzZWFzb247IHVzZXMgMyBQYXBlciwgMyBHcmFpbiwgMyBXYXRlcikuJyxcbiAgICAgICAgICBjb3N0VGV4dDogJzE1IENvd3JpZXMgXHUwMEI3IDEgT3JkZXInLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICcrMSBTY3JpYmUgR3VpbGQgXHUwMEI3ICs1IFJlbm93bicsXG4gICAgICAgICAgY2FuQWZmb3JkOiBoYXNBcCAmJiB0aGlzLnNjcmliZXMgPCB0aGlzLm1heFNjcmliZXMgJiYgci5jb3dyaWVzID49IDE1LFxuICAgICAgICAgIGRpc2FibGVkUmVhc29uOiAhaGFzQXBcbiAgICAgICAgICAgID8gYXBSZWFzb25cbiAgICAgICAgICAgIDogdGhpcy5zY3JpYmVzID49IHRoaXMubWF4U2NyaWJlc1xuICAgICAgICAgICAgICA/ICdNYXhpbXVtIFNjcmliZSBHdWlsZHMgcmVhY2hlZCdcbiAgICAgICAgICAgICAgOiByLmNvd3JpZXMgPCAxNVxuICAgICAgICAgICAgICAgID8gJ05lZWQgMTUgQ293cmllcydcbiAgICAgICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnY29tbWlzc2lvbl9mb2xpbycsXG4gICAgICAgICAgaHViLFxuICAgICAgICAgIGxhYmVsOiAnQ29tbWlzc2lvbiBFeHByZXNzIEZvbGlvJyxcbiAgICAgICAgICBzdW1tYXJ5OiAnUGF5IG1hc3RlciBjYWxsaWdyYXBoZXJzIHRvIGZpbmlzaCBtYW51c2NyaXB0cyByaWdodCBhd2F5LicsXG4gICAgICAgICAgY29zdFRleHQ6ICc2IFBhcGVyIFx1MDBCNyA4IENvd3JpZXMgXHUwMEI3IDEgT3JkZXInLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICcrMyBNYW51c2NyaXB0cycsXG4gICAgICAgICAgY2FuQWZmb3JkOiBoYXNBcCAmJiByLnBhcGVyID49IDYgJiYgci5jb3dyaWVzID49IDggJiYgci5tYW51c2NyaXB0cyA8IGNhcCxcbiAgICAgICAgICBkaXNhYmxlZFJlYXNvbjogIWhhc0FwXG4gICAgICAgICAgICA/IGFwUmVhc29uXG4gICAgICAgICAgICA6IHIubWFudXNjcmlwdHMgPj0gY2FwXG4gICAgICAgICAgICAgID8gJ0FyY2hpdmUgc2hlbHZlcyBmdWxsIFx1MjAxNCBleHBhbmQgb3IgaG9zdCBhIGZlc3RpdmFsJ1xuICAgICAgICAgICAgICA6IHIucGFwZXIgPCA2XG4gICAgICAgICAgICAgICAgPyAnTmVlZCA2IFBhcGVyJ1xuICAgICAgICAgICAgICAgIDogci5jb3dyaWVzIDwgOFxuICAgICAgICAgICAgICAgICAgPyAnTmVlZCA4IENvd3JpZXMnXG4gICAgICAgICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnZXhwYW5kX2FyY2hpdmUnLFxuICAgICAgICAgIGh1YixcbiAgICAgICAgICBsYWJlbDogY2FuRXhwYW5kID8gYEV4cGFuZCBBcmNoaXZlIHRvIFRpZXIgJHtuZXh0VGllcn1gIDogJ0dyYW5kIEFyY2hpdmUgQ29tcGxldGUnLFxuICAgICAgICAgIHN1bW1hcnk6IGNhbkV4cGFuZFxuICAgICAgICAgICAgPyBgQnVpbGQgYSBsYXJnZXIgYWRvYmUgbGlicmFyeSB3aW5nICgrMTAgc2hlbGYgY2FwYWNpdHksICsyNSBSZW5vd24sICs2IENvd3JpZXMvc2Vhc29uKS5gXG4gICAgICAgICAgICA6ICdTYW5rb3JlXHUyMDE5cyBHcmFuZCBBcmNoaXZlcyBzdGFuZCByZW5vd25lZCBhY3Jvc3MgdGhlIHdvcmxkIScsXG4gICAgICAgICAgY29zdFRleHQ6IGNhbkV4cGFuZCA/IGAke2V4cGFuZE1zQ29zdH0gTWFudXNjcmlwdHMgXHUwMEI3ICR7ZXhwYW5kQ293cnlDb3N0fSBDb3dyaWVzIFx1MDBCNyAxIE9yZGVyYCA6ICdNYXggVGllcicsXG4gICAgICAgICAgZWZmZWN0VGV4dDogY2FuRXhwYW5kID8gYEFyY2hpdmUgVGllciAke25leHRUaWVyfSBcdTAwQjcgKzI1IFJlbm93bmAgOiAnTWFzdGVyZWQnLFxuICAgICAgICAgIGNhbkFmZm9yZDpcbiAgICAgICAgICAgIGhhc0FwICYmIGNhbkV4cGFuZCAmJiByLm1hbnVzY3JpcHRzID49IGV4cGFuZE1zQ29zdCAmJiByLmNvd3JpZXMgPj0gZXhwYW5kQ293cnlDb3N0LFxuICAgICAgICAgIGRpc2FibGVkUmVhc29uOiAhY2FuRXhwYW5kXG4gICAgICAgICAgICA/ICdBbHJlYWR5IGF0IE1heCBBcmNoaXZlIFRpZXInXG4gICAgICAgICAgICA6ICFoYXNBcFxuICAgICAgICAgICAgICA/IGFwUmVhc29uXG4gICAgICAgICAgICAgIDogci5tYW51c2NyaXB0cyA8IGV4cGFuZE1zQ29zdFxuICAgICAgICAgICAgICAgID8gYE5lZWQgJHtleHBhbmRNc0Nvc3R9IE1hbnVzY3JpcHRzYFxuICAgICAgICAgICAgICAgIDogci5jb3dyaWVzIDwgZXhwYW5kQ293cnlDb3N0XG4gICAgICAgICAgICAgICAgICA/IGBOZWVkICR7ZXhwYW5kQ293cnlDb3N0fSBDb3dyaWVzYFxuICAgICAgICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgICAgaGlnaGxpZ2h0OiBjYW5FeHBhbmQgJiYgci5tYW51c2NyaXB0cyA+PSBleHBhbmRNc0Nvc3QgJiYgci5jb3dyaWVzID49IGV4cGFuZENvd3J5Q29zdCxcbiAgICAgICAgfSxcbiAgICAgIF07XG4gICAgfVxuXG4gICAgaWYgKGh1YiA9PT0gJ29hc2lzX3dlbGxzJykge1xuICAgICAgY29uc3QgY2FuSXJyaWdhdGUgPSB0aGlzLmlycmlnYXRpb25MZXZlbCA8IHRoaXMubWF4SXJyaWdhdGlvbkxldmVsO1xuICAgICAgY29uc3QgaXJyQ29zdCA9IDE2ICsgdGhpcy5pcnJpZ2F0aW9uTGV2ZWwgKiA2O1xuICAgICAgcmV0dXJuIFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnbWFpbnRhaW5fd2VsbHMnLFxuICAgICAgICAgIGh1YixcbiAgICAgICAgICBsYWJlbDogJ0RyZWRnZSAmIE1haW50YWluIFdlbGxzJyxcbiAgICAgICAgICBzdW1tYXJ5OiAnQ2xlYW4gc2lsdCBmcm9tIHRoZSBvYXNpcyB3ZWxscyB0byBkcmF3IGZyZXNoIHdhdGVyIGZyb20gdGhlIHdhdGVyIHRhYmxlLicsXG4gICAgICAgICAgY29zdFRleHQ6ICcxMCBDb3dyaWVzIFx1MDBCNyAxIE9yZGVyJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnKzIyIFdhdGVyIFx1MDBCNyAxMDAlIFdlbGwgSW50ZWdyaXR5JyxcbiAgICAgICAgICBjYW5BZmZvcmQ6IGhhc0FwICYmIHIuY293cmllcyA+PSAxMCxcbiAgICAgICAgICBkaXNhYmxlZFJlYXNvbjogIWhhc0FwID8gYXBSZWFzb24gOiByLmNvd3JpZXMgPCAxMCA/ICdOZWVkIDEwIENvd3JpZXMnIDogdW5kZWZpbmVkLFxuICAgICAgICAgIGhpZ2hsaWdodDogci53YXRlciA8IDE1IHx8IHRoaXMud2VsbEludGVncml0eSA8IDc1LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdidWlsZF9pcnJpZ2F0aW9uJyxcbiAgICAgICAgICBodWIsXG4gICAgICAgICAgbGFiZWw6IGNhbklycmlnYXRlXG4gICAgICAgICAgICA/IGBTdG9uZSBJcnJpZ2F0aW9uIENoYW5uZWxzIChMdi4ke3RoaXMuaXJyaWdhdGlvbkxldmVsICsgMX0pYFxuICAgICAgICAgICAgOiAnSXJyaWdhdGlvbiBNYXN0ZXJlZCAoTHYuMyknLFxuICAgICAgICAgIHN1bW1hcnk6IGNhbklycmlnYXRlXG4gICAgICAgICAgICA/ICdMaW5lIGNoYW5uZWxzIHdpdGggc3RvbmUgdG8gcmVkdWNlIGV2YXBvcmF0aW9uICgrNCBXYXRlci9zZWFzb24gJiBzb2Z0ZXIgU2FuZHN0b3JtIGxvc3MpLidcbiAgICAgICAgICAgIDogJ09hc2lzIHdhdGVyIGNoYW5uZWxzIGFyZSBmdWxseSBzdG9uZS1saW5lZCEnLFxuICAgICAgICAgIGNvc3RUZXh0OiBjYW5JcnJpZ2F0ZSA/IGAke2lyckNvc3R9IENvd3JpZXMgXHUwMEI3IDEgT3JkZXJgIDogJ01heCBMZXZlbCcsXG4gICAgICAgICAgZWZmZWN0VGV4dDogY2FuSXJyaWdhdGUgPyAnKzQgV2F0ZXIvc2Vhc29uIFx1MDBCNyBTYW5kc3Rvcm0gc2hpZWxkJyA6ICdBY3RpdmUnLFxuICAgICAgICAgIGNhbkFmZm9yZDogaGFzQXAgJiYgY2FuSXJyaWdhdGUgJiYgci5jb3dyaWVzID49IGlyckNvc3QsXG4gICAgICAgICAgZGlzYWJsZWRSZWFzb246ICFjYW5JcnJpZ2F0ZVxuICAgICAgICAgICAgPyAnTWF4IElycmlnYXRpb24gcmVhY2hlZCdcbiAgICAgICAgICAgIDogIWhhc0FwXG4gICAgICAgICAgICAgID8gYXBSZWFzb25cbiAgICAgICAgICAgICAgOiByLmNvd3JpZXMgPCBpcnJDb3N0XG4gICAgICAgICAgICAgICAgPyBgTmVlZCAke2lyckNvc3R9IENvd3JpZXNgXG4gICAgICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIH0sXG4gICAgICBdO1xuICAgIH1cblxuICAgIC8vIGZlc3RpdmFsX3BsYXphXG4gICAgY29uc3QgZmVzdFJlbm93biA9IHNUeXBlID09PSAndHJhZGVfcGVhaycgPyAzOCA6IDMwO1xuICAgIGNvbnN0IGZlc3RDb3dyaWVzID0gc1R5cGUgPT09ICd0cmFkZV9wZWFrJyA/IDI2IDogMjA7XG4gICAgcmV0dXJuIFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdob3N0X2Zlc3RpdmFsJyxcbiAgICAgICAgaHViLFxuICAgICAgICBsYWJlbDogJ0hvc3QgTWFudXNjcmlwdCBGZXN0aXZhbCcsXG4gICAgICAgIHN1bW1hcnk6XG4gICAgICAgICAgc1R5cGUgPT09ICd0cmFkZV9wZWFrJ1xuICAgICAgICAgICAgPyAnRHJ5LVNlYXNvbiBUcmFkZSBQZWFrIGJvbnVzISBWaXNpdGluZyBzY2hvbGFycyBmbG9jayB0byBUaW1idWt0dS4nXG4gICAgICAgICAgICA6ICdEaXNwbGF5IFNhbmtvcmVcdTIwMTlzIGZpbmVzdCBmb2xpb3MgdW5kZXIgaW5kaWdvIGNhbm9waWVzIHRvIGJvb3N0IENpdmljIFJlbm93bi4nLFxuICAgICAgICBjb3N0VGV4dDogJzUgTWFudXNjcmlwdHMgXHUwMEI3IDggR3JhaW4gXHUwMEI3IDYgV2F0ZXIgXHUwMEI3IDEgT3JkZXInLFxuICAgICAgICBlZmZlY3RUZXh0OiBgKyR7ZmVzdFJlbm93bn0gUmVub3duIFx1MDBCNyArJHtmZXN0Q293cmllc30gQ293cmllc2AsXG4gICAgICAgIGNhbkFmZm9yZDpcbiAgICAgICAgICBoYXNBcCAmJiByLm1hbnVzY3JpcHRzID49IDUgJiYgci5ncmFpbiA+PSA4ICYmIHIud2F0ZXIgPj0gNixcbiAgICAgICAgZGlzYWJsZWRSZWFzb246ICFoYXNBcFxuICAgICAgICAgID8gYXBSZWFzb25cbiAgICAgICAgICA6IHIubWFudXNjcmlwdHMgPCA1XG4gICAgICAgICAgICA/ICdOZWVkIDUgTWFudXNjcmlwdHMnXG4gICAgICAgICAgICA6IHIuZ3JhaW4gPCA4XG4gICAgICAgICAgICAgID8gJ05lZWQgOCBHcmFpbidcbiAgICAgICAgICAgICAgOiByLndhdGVyIDwgNlxuICAgICAgICAgICAgICAgID8gJ05lZWQgNiBXYXRlcidcbiAgICAgICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgaGlnaGxpZ2h0OiByLm1hbnVzY3JpcHRzID49IDUgJiYgci5ncmFpbiA+PSAxNCAmJiByLndhdGVyID49IDEyLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyZWFkaW5nX2NpcmNsZScsXG4gICAgICAgIGh1YixcbiAgICAgICAgbGFiZWw6ICdQdWJsaWMgUmVhZGluZyBDaXJjbGUnLFxuICAgICAgICBzdW1tYXJ5OiAnSG9zdCBhbiBpbnRpbWF0ZSBjb3VydHlhcmQgbGVjdHVyZSBzaGFyaW5nIG5ld2x5IGNvcGllZCBtYW51c2NyaXB0cy4nLFxuICAgICAgICBjb3N0VGV4dDogJzIgTWFudXNjcmlwdHMgXHUwMEI3IDEgT3JkZXInLFxuICAgICAgICBlZmZlY3RUZXh0OiAnKzEyIFJlbm93biBcdTAwQjcgKzEwIENvd3JpZXMnLFxuICAgICAgICBjYW5BZmZvcmQ6IGhhc0FwICYmIHIubWFudXNjcmlwdHMgPj0gMixcbiAgICAgICAgZGlzYWJsZWRSZWFzb246ICFoYXNBcCA/IGFwUmVhc29uIDogci5tYW51c2NyaXB0cyA8IDIgPyAnTmVlZCAyIE1hbnVzY3JpcHRzJyA6IHVuZGVmaW5lZCxcbiAgICAgIH0sXG4gICAgXTtcbiAgfVxuXG4gIHBlcmZvcm1BY3Rpb24oYWN0aW9uSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMub3V0Y29tZSAhPT0gJ25vbmUnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuYWN0aW9uc0xlZnQgPD0gMCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3Qgc1R5cGUgPSB0aGlzLmdldFNlYXNvblR5cGUoKTtcbiAgICBjb25zdCByID0gdGhpcy5yZXNvdXJjZXM7XG4gICAgbGV0IGh1YjogSHViSWQgPSAnc2Fua29yZSc7XG4gICAgbGV0IGxhYmVsID0gJyc7XG4gICAgbGV0IGZsb2F0VGV4dCA9ICcnO1xuICAgIGxldCB0b2tlblR5cGU6ICdiYXJnZScgfCAnY2FyYXZhbicgfCAnbWFudXNjcmlwdCcgfCAnd2F0ZXInIHwgJ2Zlc3RpdmFsJyB8ICdkdW5lX2NsZWFyJyB8IHVuZGVmaW5lZDtcbiAgICBsZXQgY29uY2VwdFRvVHJpZ2dlcjogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgICBzd2l0Y2ggKGFjdGlvbklkKSB7XG4gICAgICBjYXNlICdjaGFydGVyX2JhcmdlJzoge1xuICAgICAgICBjb25zdCBjb3N0ID0gc1R5cGUgPT09ICdmbG9vZCcgPyA4IDogMTI7XG4gICAgICAgIGlmIChyLmNvd3JpZXMgPCBjb3N0KSByZXR1cm4gZmFsc2U7XG4gICAgICAgIHIuY293cmllcyAtPSBjb3N0O1xuICAgICAgICByLmdyYWluICs9IDE4O1xuICAgICAgICBodWIgPSAncml2ZXJfcG9ydCc7XG4gICAgICAgIGxhYmVsID0gJ0NoYXJ0ZXIgR3JhaW4gQmFyZ2UnO1xuICAgICAgICBmbG9hdFRleHQgPSAnKzE4IEdyYWluJztcbiAgICAgICAgdG9rZW5UeXBlID0gJ2JhcmdlJztcbiAgICAgICAgY29uY2VwdFRvVHJpZ2dlciA9ICdzdXBwbHlfY2hhaW4nO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3NlbGxfZ3JhaW4nOiB7XG4gICAgICAgIGlmIChyLmdyYWluIDwgMTIpIHJldHVybiBmYWxzZTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IHNUeXBlID09PSAndHJhZGVfcGVhaycgPyAyNCA6IDE4O1xuICAgICAgICByLmdyYWluIC09IDEyO1xuICAgICAgICByLmNvd3JpZXMgKz0gZ2FpbjtcbiAgICAgICAgaHViID0gJ3JpdmVyX3BvcnQnO1xuICAgICAgICBsYWJlbCA9ICdUcmFkZSBTdXJwbHVzIEdyYWluJztcbiAgICAgICAgZmxvYXRUZXh0ID0gYCske2dhaW59IENvd3JpZXNgO1xuICAgICAgICB0b2tlblR5cGUgPSAnYmFyZ2UnO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2ltcG9ydF9wYXBlcic6IHtcbiAgICAgICAgY29uc3QgY29zdCA9IChzVHlwZSA9PT0gJ3RyYWRlX3BlYWsnID8gMTAgOiAxNCkgKyAodGhpcy5kdW5lQmxvY2tlZCA/IDQgOiAwKTtcbiAgICAgICAgaWYgKHIuY293cmllcyA8IGNvc3QpIHJldHVybiBmYWxzZTtcbiAgICAgICAgci5jb3dyaWVzIC09IGNvc3Q7XG4gICAgICAgIHIucGFwZXIgKz0gMTQ7XG4gICAgICAgIGh1YiA9ICdjYXJhdmFuX2dhdGUnO1xuICAgICAgICBsYWJlbCA9ICdJbXBvcnQgUGFwZXIgQ2FyYXZhbic7XG4gICAgICAgIGZsb2F0VGV4dCA9ICcrMTQgUGFwZXInO1xuICAgICAgICB0b2tlblR5cGUgPSAnY2FyYXZhbic7XG4gICAgICAgIGNvbmNlcHRUb1RyaWdnZXIgPSAnc3VwcGx5X2NoYWluJztcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdjb2xsZWN0X3RvbGxzJzoge1xuICAgICAgICBjb25zdCBnYWluID0gc1R5cGUgPT09ICd0cmFkZV9wZWFrJyA/IDI4IDogc1R5cGUgPT09ICdzYW5kc3Rvcm0nID8gMTQgOiAyMDtcbiAgICAgICAgci5jb3dyaWVzICs9IGdhaW47XG4gICAgICAgIGh1YiA9ICdjYXJhdmFuX2dhdGUnO1xuICAgICAgICBsYWJlbCA9ICdDb2xsZWN0IENhcmF2YW4gVG9sbHMnO1xuICAgICAgICBmbG9hdFRleHQgPSBgKyR7Z2Fpbn0gQ293cmllc2A7XG4gICAgICAgIHRva2VuVHlwZSA9ICdjYXJhdmFuJztcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdjbGVhcl9kdW5lcyc6IHtcbiAgICAgICAgaWYgKCF0aGlzLmR1bmVCbG9ja2VkIHx8IHIuY293cmllcyA8IDgpIHJldHVybiBmYWxzZTtcbiAgICAgICAgci5jb3dyaWVzIC09IDg7XG4gICAgICAgIHRoaXMuZHVuZUJsb2NrZWQgPSBmYWxzZTtcbiAgICAgICAgci5yZW5vd24gKz0gNDtcbiAgICAgICAgaHViID0gJ2NhcmF2YW5fZ2F0ZSc7XG4gICAgICAgIGxhYmVsID0gJ0NsZWFyIFNoaWZ0aW5nIER1bmVzJztcbiAgICAgICAgZmxvYXRUZXh0ID0gJ1JvdXRlcyBDbGVhcmVkISArNCBSZW5vd24nO1xuICAgICAgICB0b2tlblR5cGUgPSAnZHVuZV9jbGVhcic7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAncGF0cm9uaXplX3NjcmliZSc6IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyaWJlcyA+PSB0aGlzLm1heFNjcmliZXMgfHwgci5jb3dyaWVzIDwgMTUpIHJldHVybiBmYWxzZTtcbiAgICAgICAgci5jb3dyaWVzIC09IDE1O1xuICAgICAgICB0aGlzLnNjcmliZXMgKz0gMTtcbiAgICAgICAgci5yZW5vd24gKz0gNTtcbiAgICAgICAgaHViID0gJ3NhbmtvcmUnO1xuICAgICAgICBsYWJlbCA9ICdQYXRyb25pemUgU2NyaWJlIEd1aWxkJztcbiAgICAgICAgZmxvYXRUZXh0ID0gJysxIFNjcmliZSBcdTAwQjcgKzUgUmVub3duJztcbiAgICAgICAgdG9rZW5UeXBlID0gJ21hbnVzY3JpcHQnO1xuICAgICAgICBjb25jZXB0VG9UcmlnZ2VyID0gJ3BhdHJvbmFnZSc7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnY29tbWlzc2lvbl9mb2xpbyc6IHtcbiAgICAgICAgY29uc3QgY2FwID0gdGhpcy5nZXRBcmNoaXZlQ2FwYWNpdHkoKTtcbiAgICAgICAgaWYgKHIucGFwZXIgPCA2IHx8IHIuY293cmllcyA8IDggfHwgci5tYW51c2NyaXB0cyA+PSBjYXApIHJldHVybiBmYWxzZTtcbiAgICAgICAgci5wYXBlciAtPSA2O1xuICAgICAgICByLmNvd3JpZXMgLT0gODtcbiAgICAgICAgY29uc3QgYWRkZWQgPSBNYXRoLm1pbigzLCBjYXAgLSByLm1hbnVzY3JpcHRzKTtcbiAgICAgICAgci5tYW51c2NyaXB0cyArPSBhZGRlZDtcbiAgICAgICAgdGhpcy5tYW51c2NyaXB0c0NyZWF0ZWRUb3RhbCArPSBhZGRlZDtcbiAgICAgICAgaHViID0gJ3NhbmtvcmUnO1xuICAgICAgICBsYWJlbCA9ICdDb21taXNzaW9uIEV4cHJlc3MgRm9saW8nO1xuICAgICAgICBmbG9hdFRleHQgPSBgKyR7YWRkZWR9IE1hbnVzY3JpcHRzYDtcbiAgICAgICAgdG9rZW5UeXBlID0gJ21hbnVzY3JpcHQnO1xuICAgICAgICBjb25jZXB0VG9UcmlnZ2VyID0gJ3BhdHJvbmFnZSc7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnZXhwYW5kX2FyY2hpdmUnOiB7XG4gICAgICAgIGlmICh0aGlzLmFyY2hpdmVUaWVyID49IHRoaXMubWF4QXJjaGl2ZVRpZXIpIHJldHVybiBmYWxzZTtcbiAgICAgICAgY29uc3QgbXNDb3N0ID0gNCArIHRoaXMuYXJjaGl2ZVRpZXIgKiAyO1xuICAgICAgICBjb25zdCBjb3dyeUNvc3QgPSAxNCArIHRoaXMuYXJjaGl2ZVRpZXIgKiA4O1xuICAgICAgICBpZiAoci5tYW51c2NyaXB0cyA8IG1zQ29zdCB8fCByLmNvd3JpZXMgPCBjb3dyeUNvc3QpIHJldHVybiBmYWxzZTtcbiAgICAgICAgci5tYW51c2NyaXB0cyAtPSBtc0Nvc3Q7XG4gICAgICAgIHIuY293cmllcyAtPSBjb3dyeUNvc3Q7XG4gICAgICAgIHRoaXMuYXJjaGl2ZVRpZXIgKz0gMTtcbiAgICAgICAgci5yZW5vd24gKz0gMjU7XG4gICAgICAgIGh1YiA9ICdzYW5rb3JlJztcbiAgICAgICAgbGFiZWwgPSBgQXJjaGl2ZSBUaWVyICR7dGhpcy5hcmNoaXZlVGllcn1gO1xuICAgICAgICBmbG9hdFRleHQgPSBgVGllciAke3RoaXMuYXJjaGl2ZVRpZXJ9ISArMjUgUmVub3duYDtcbiAgICAgICAgdG9rZW5UeXBlID0gJ21hbnVzY3JpcHQnO1xuICAgICAgICBjb25jZXB0VG9UcmlnZ2VyID0gJ2FyY2hpdmVfcHJlc2VydmF0aW9uJztcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdtYWludGFpbl93ZWxscyc6IHtcbiAgICAgICAgaWYgKHIuY293cmllcyA8IDEwKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIHIuY293cmllcyAtPSAxMDtcbiAgICAgICAgci53YXRlciArPSAyMjtcbiAgICAgICAgdGhpcy53ZWxsSW50ZWdyaXR5ID0gMTAwO1xuICAgICAgICBodWIgPSAnb2FzaXNfd2VsbHMnO1xuICAgICAgICBsYWJlbCA9ICdEcmVkZ2UgJiBNYWludGFpbiBXZWxscyc7XG4gICAgICAgIGZsb2F0VGV4dCA9ICcrMjIgV2F0ZXInO1xuICAgICAgICB0b2tlblR5cGUgPSAnd2F0ZXInO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2J1aWxkX2lycmlnYXRpb24nOiB7XG4gICAgICAgIGlmICh0aGlzLmlycmlnYXRpb25MZXZlbCA+PSB0aGlzLm1heElycmlnYXRpb25MZXZlbCkgcmV0dXJuIGZhbHNlO1xuICAgICAgICBjb25zdCBjb3N0ID0gMTYgKyB0aGlzLmlycmlnYXRpb25MZXZlbCAqIDY7XG4gICAgICAgIGlmIChyLmNvd3JpZXMgPCBjb3N0KSByZXR1cm4gZmFsc2U7XG4gICAgICAgIHIuY293cmllcyAtPSBjb3N0O1xuICAgICAgICB0aGlzLmlycmlnYXRpb25MZXZlbCArPSAxO1xuICAgICAgICByLndhdGVyICs9IDY7XG4gICAgICAgIGh1YiA9ICdvYXNpc193ZWxscyc7XG4gICAgICAgIGxhYmVsID0gYFN0b25lIElycmlnYXRpb24gTHYuJHt0aGlzLmlycmlnYXRpb25MZXZlbH1gO1xuICAgICAgICBmbG9hdFRleHQgPSAnKzQgV2F0ZXIvU2Vhc29uJztcbiAgICAgICAgdG9rZW5UeXBlID0gJ3dhdGVyJztcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdob3N0X2Zlc3RpdmFsJzoge1xuICAgICAgICBpZiAoci5tYW51c2NyaXB0cyA8IDUgfHwgci5ncmFpbiA8IDggfHwgci53YXRlciA8IDYpIHJldHVybiBmYWxzZTtcbiAgICAgICAgY29uc3QgcmVub3duR2FpbiA9IHNUeXBlID09PSAndHJhZGVfcGVhaycgPyAzOCA6IDMwO1xuICAgICAgICBjb25zdCBjb3dyeUdhaW4gPSBzVHlwZSA9PT0gJ3RyYWRlX3BlYWsnID8gMjYgOiAyMDtcbiAgICAgICAgci5tYW51c2NyaXB0cyAtPSA1O1xuICAgICAgICByLmdyYWluIC09IDg7XG4gICAgICAgIHIud2F0ZXIgLT0gNjtcbiAgICAgICAgci5yZW5vd24gKz0gcmVub3duR2FpbjtcbiAgICAgICAgci5jb3dyaWVzICs9IGNvd3J5R2FpbjtcbiAgICAgICAgdGhpcy5mZXN0aXZhbHNIb3N0ZWQgKz0gMTtcbiAgICAgICAgaHViID0gJ2Zlc3RpdmFsX3BsYXphJztcbiAgICAgICAgbGFiZWwgPSAnTWFudXNjcmlwdCBGZXN0aXZhbCc7XG4gICAgICAgIGZsb2F0VGV4dCA9IGArJHtyZW5vd25HYWlufSBSZW5vd24gXHUwMEI3ICske2Nvd3J5R2Fpbn0gQ293cmllc2A7XG4gICAgICAgIHRva2VuVHlwZSA9ICdmZXN0aXZhbCc7XG4gICAgICAgIGNvbmNlcHRUb1RyaWdnZXIgPSAnY2l2aWNfcmVub3duJztcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdyZWFkaW5nX2NpcmNsZSc6IHtcbiAgICAgICAgaWYgKHIubWFudXNjcmlwdHMgPCAyKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIHIubWFudXNjcmlwdHMgLT0gMjtcbiAgICAgICAgci5yZW5vd24gKz0gMTI7XG4gICAgICAgIHIuY293cmllcyArPSAxMDtcbiAgICAgICAgaHViID0gJ2Zlc3RpdmFsX3BsYXphJztcbiAgICAgICAgbGFiZWwgPSAnUHVibGljIFJlYWRpbmcgQ2lyY2xlJztcbiAgICAgICAgZmxvYXRUZXh0ID0gJysxMiBSZW5vd24gXHUwMEI3ICsxMCBDb3dyaWVzJztcbiAgICAgICAgdG9rZW5UeXBlID0gJ2Zlc3RpdmFsJztcbiAgICAgICAgY29uY2VwdFRvVHJpZ2dlciA9ICdjaXZpY19yZW5vd24nO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmFjdGlvbnNMZWZ0IC09IDE7XG4gICAgdGhpcy5sYXN0RXZlbnRCYW5uZXIgPSBgJHtsYWJlbH06ICR7ZmxvYXRUZXh0fWA7XG4gICAgaWYgKHRoaXMucmVzb3VyY2VzLnJlbm93biA+IHRoaXMuYmVzdFJlbm93bikge1xuICAgICAgdGhpcy5iZXN0UmVub3duID0gdGhpcy5yZXNvdXJjZXMucmVub3duO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnYWN0aW9uUGVyZm9ybWVkJywgeyBhY3Rpb25JZCwgaHViLCBsYWJlbCwgZmxvYXRUZXh0LCB0b2tlblR5cGUgfSk7XG5cbiAgICBpZiAoY29uY2VwdFRvVHJpZ2dlcikge1xuICAgICAgdGhpcy50cnlVbmxvY2tDb25jZXB0KGNvbmNlcHRUb1RyaWdnZXIpO1xuICAgIH1cblxuICAgIHRoaXMuY2hlY2tFYXJseVZpY3RvcnkoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgY29tcHV0ZUZvcmVjYXN0KCk6IEZvcmVjYXN0RGVsdGEge1xuICAgIGNvbnN0IG5leHRTZWFzb25OdW0gPSBNYXRoLm1pbih0aGlzLnNlYXNvbiArIDEsIHRoaXMubWF4U2Vhc29ucyk7XG4gICAgY29uc3QgbmV4dFR5cGUgPSB0aGlzLmdldFNlYXNvblR5cGUobmV4dFNlYXNvbk51bSk7XG4gICAgY29uc3QgY3VyVHlwZSA9IHRoaXMuZ2V0U2Vhc29uVHlwZSh0aGlzLnNlYXNvbik7XG5cbiAgICAvLyBHcmFpbiBjb25zdW1wdGlvbjogYmFzZSB0b3duIDQgKyAzIHBlciBzY3JpYmUgZ3VpbGRcbiAgICBjb25zdCBncmFpblVzZSA9IDQgKyB0aGlzLnNjcmliZXMgKiAzO1xuICAgIGNvbnN0IGdyYWluSW4gPSBjdXJUeXBlID09PSAnZmxvb2QnID8gNCA6IDA7IC8vIGZsb29kIGhhcnZlc3QgYm9udXNcblxuICAgIC8vIFBhcGVyIGNvbnN1bXB0aW9uICYgbWFudXNjcmlwdCBvdXRwdXRcbiAgICBjb25zdCBhY3RpdmVTY3JpYmVzID0gTWF0aC5taW4odGhpcy5zY3JpYmVzLCBNYXRoLmZsb29yKHRoaXMucmVzb3VyY2VzLnBhcGVyIC8gMykpO1xuICAgIGNvbnN0IHBhcGVyVXNlID0gYWN0aXZlU2NyaWJlcyAqIDM7XG4gICAgY29uc3QgY2FwID0gdGhpcy5nZXRBcmNoaXZlQ2FwYWNpdHkoKTtcbiAgICBjb25zdCByYXdNcyA9IGFjdGl2ZVNjcmliZXMgKiAyO1xuICAgIGNvbnN0IG1zR2FpbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKHJhd01zLCBjYXAgLSB0aGlzLnJlc291cmNlcy5tYW51c2NyaXB0cykpO1xuXG4gICAgLy8gV2F0ZXIgY29uc3VtcHRpb24gJiByZWNoYXJnZVxuICAgIGxldCB3YXRlclVzZSA9IDQgKyB0aGlzLnNjcmliZXMgKiAzO1xuICAgIGlmIChjdXJUeXBlID09PSAndHJhZGVfcGVhaycpIHdhdGVyVXNlICs9IDQ7XG4gICAgaWYgKGN1clR5cGUgPT09ICdzYW5kc3Rvcm0nKSB7XG4gICAgICB3YXRlclVzZSArPSBNYXRoLm1heCgzLCA5IC0gdGhpcy5pcnJpZ2F0aW9uTGV2ZWwgKiAyKTtcbiAgICAgIGlmICh0aGlzLmR1bmVCbG9ja2VkKSB3YXRlclVzZSArPSAzO1xuICAgIH1cbiAgICBjb25zdCB3ZWxsRmFjdG9yID0gdGhpcy53ZWxsSW50ZWdyaXR5IDwgNjUgPyAtMyA6IDA7XG4gICAgY29uc3QgZmxvb2RXYXRlciA9IGN1clR5cGUgPT09ICdmbG9vZCcgPyA2IDogMDtcbiAgICBjb25zdCB3YXRlckluID0gNCArIHRoaXMuaXJyaWdhdGlvbkxldmVsICogNCArIGZsb29kV2F0ZXIgKyB3ZWxsRmFjdG9yO1xuXG4gICAgLy8gQ293cmllcyBwYXNzaXZlIGluY29tZSAoc2NyaWJlIHR1aXRpb24gKyBhcmNoaXZlIGVuZG93bWVudClcbiAgICBjb25zdCBjb3dyeUluID0gNiArIHRoaXMuc2NyaWJlcyAqIDUgKyAodGhpcy5hcmNoaXZlVGllciAtIDEpICogNjtcbiAgICBjb25zdCByZW5vd25JbiA9IHRoaXMuYXJjaGl2ZVRpZXIgPj0gMiA/ICh0aGlzLmFyY2hpdmVUaWVyIC0gMSkgKiAzIDogMDtcblxuICAgIGNvbnN0IHdhcm5pbmdzOiBzdHJpbmdbXSA9IFtdO1xuICAgIGlmICh0aGlzLnJlc291cmNlcy5ncmFpbiArIGdyYWluSW4gLSBncmFpblVzZSA8PSAwKSB7XG4gICAgICB3YXJuaW5ncy5wdXNoKCdHcmFpbiBzaG9ydGFnZSEgQ2hhcnRlciBhIEdyYWluIEJhcmdlIGF0IHRoZSBSaXZlciBQb3J0LicpO1xuICAgIH1cbiAgICBpZiAodGhpcy5yZXNvdXJjZXMud2F0ZXIgKyB3YXRlckluIC0gd2F0ZXJVc2UgPD0gMCkge1xuICAgICAgd2FybmluZ3MucHVzaCgnV2F0ZXIgdGFibGUgbG93ISBEcmVkZ2UgdGhlIE9hc2lzIFdlbGxzLicpO1xuICAgIH1cbiAgICBpZiAoYWN0aXZlU2NyaWJlcyA8IHRoaXMuc2NyaWJlcykge1xuICAgICAgd2FybmluZ3MucHVzaCgnTG93IFBhcGVyOiBzb21lIHNjcmliZXMgd2lsbCBzaXQgaWRsZSB1bmxlc3MgeW91IGltcG9ydCBQYXBlci4nKTtcbiAgICB9XG4gICAgaWYgKHRoaXMucmVzb3VyY2VzLm1hbnVzY3JpcHRzICsgcmF3TXMgPiBjYXApIHtcbiAgICAgIHdhcm5pbmdzLnB1c2goJ0FyY2hpdmUgc2hlbHZlcyBuZWFybHkgZnVsbDogRXhwYW5kIEFyY2hpdmVzIG9yIGhvc3QgYSBGZXN0aXZhbC4nKTtcbiAgICB9XG4gICAgaWYgKG5leHRUeXBlID09PSAnc2FuZHN0b3JtJykge1xuICAgICAgd2FybmluZ3MucHVzaCgnRm9yZWNhc3Q6IEhhcm1hdHRhbiBTYW5kc3Rvcm0gYXJyaXZlcyBuZXh0IHNlYXNvbiBcdTIwMTQgc3RvY2sgV2F0ZXIhJyk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIGdyYWluOiBncmFpbkluIC0gZ3JhaW5Vc2UsXG4gICAgICBwYXBlcjogLXBhcGVyVXNlLFxuICAgICAgd2F0ZXI6IHdhdGVySW4gLSB3YXRlclVzZSxcbiAgICAgIG1hbnVzY3JpcHRzOiBtc0dhaW4sXG4gICAgICBjb3dyaWVzOiBjb3dyeUluLFxuICAgICAgcmVub3duOiByZW5vd25JbixcbiAgICAgIG5leHRTZWFzb25UeXBlOiBuZXh0VHlwZSxcbiAgICAgIG5leHRTZWFzb25OYW1lOiBTRUFTT05fTUVUQVtuZXh0VHlwZV0ubmFtZSxcbiAgICAgIHdhcm5pbmdzLFxuICAgIH07XG4gIH1cblxuICBhZHZhbmNlU2Vhc29uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMub3V0Y29tZSAhPT0gJ25vbmUnKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIGNvbnN0IGZvcmVjYXN0ID0gdGhpcy5jb21wdXRlRm9yZWNhc3QoKTtcbiAgICBjb25zdCByID0gdGhpcy5yZXNvdXJjZXM7XG5cbiAgICByLmdyYWluID0gTWF0aC5tYXgoMCwgci5ncmFpbiArIGZvcmVjYXN0LmdyYWluKTtcbiAgICByLnBhcGVyID0gTWF0aC5tYXgoMCwgci5wYXBlciArIGZvcmVjYXN0LnBhcGVyKTtcbiAgICByLndhdGVyID0gTWF0aC5tYXgoMCwgci53YXRlciArIGZvcmVjYXN0LndhdGVyKTtcbiAgICByLm1hbnVzY3JpcHRzID0gTWF0aC5taW4odGhpcy5nZXRBcmNoaXZlQ2FwYWNpdHkoKSwgci5tYW51c2NyaXB0cyArIGZvcmVjYXN0Lm1hbnVzY3JpcHRzKTtcbiAgICB0aGlzLm1hbnVzY3JpcHRzQ3JlYXRlZFRvdGFsICs9IGZvcmVjYXN0Lm1hbnVzY3JpcHRzO1xuICAgIHIuY293cmllcyArPSBmb3JlY2FzdC5jb3dyaWVzO1xuICAgIHIucmVub3duICs9IGZvcmVjYXN0LnJlbm93bjtcblxuICAgIC8vIFdlbGwgd2VhclxuICAgIGNvbnN0IGN1clR5cGUgPSB0aGlzLmdldFNlYXNvblR5cGUodGhpcy5zZWFzb24pO1xuICAgIGNvbnN0IHdlYXIgPSBjdXJUeXBlID09PSAnc2FuZHN0b3JtJyA/IDI0IDogY3VyVHlwZSA9PT0gJ3RyYWRlX3BlYWsnID8gMTQgOiA2O1xuICAgIHRoaXMud2VsbEludGVncml0eSA9IE1hdGgubWF4KDMwLCB0aGlzLndlbGxJbnRlZ3JpdHkgLSB3ZWFyKTtcblxuICAgIC8vIENoZWNrIGNyaXNpcyAoZmFtaW5lIG9yIGRyb3VnaHQpXG4gICAgbGV0IGNyaXNpc05vdGUgPSAnJztcbiAgICBpZiAoci5ncmFpbiA9PT0gMCB8fCByLndhdGVyID09PSAwKSB7XG4gICAgICB0aGlzLmNyaXNpc1N0cmlrZXMgKz0gMTtcbiAgICAgIGNvbnN0IG1pc3NpbmcgPSByLmdyYWluID09PSAwICYmIHIud2F0ZXIgPT09IDAgPyAnR3JhaW4gJiBXYXRlcicgOiByLmdyYWluID09PSAwID8gJ0dyYWluJyA6ICdXYXRlcic7XG4gICAgICByLnJlbm93biA9IE1hdGgubWF4KDAsIHIucmVub3duIC0gOCk7XG4gICAgICBjcmlzaXNOb3RlID0gYENyaXNpcyBXYXJuaW5nICgke3RoaXMuY3Jpc2lzU3RyaWtlc30vMik6IFRpbWJ1a3R1IHJhbiBvdXQgb2YgJHttaXNzaW5nfSFgO1xuICAgIH0gZWxzZSBpZiAodGhpcy5jcmlzaXNTdHJpa2VzID4gMCkge1xuICAgICAgdGhpcy5jcmlzaXNTdHJpa2VzID0gMDtcbiAgICB9XG5cbiAgICBpZiAoci5yZW5vd24gPiB0aGlzLmJlc3RSZW5vd24pIHtcbiAgICAgIHRoaXMuYmVzdFJlbm93biA9IHIucmVub3duO1xuICAgIH1cblxuICAgIC8vIERlZmVhdCBjaGVja3NcbiAgICBpZiAodGhpcy5jcmlzaXNTdHJpa2VzID49IDIpIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZShcbiAgICAgICAgJ2RlZmVhdCcsXG4gICAgICAgICdTdXBwbHkgQ3Jpc2lzIGluIFRpbWJ1a3R1JyxcbiAgICAgICAgJ1R3byBjb25zZWN1dGl2ZSBzZWFzb25zIHdpdGhvdXQgR3JhaW4gb3IgV2F0ZXIgZm9yY2VkIHNjaG9sYXJzIHRvIGxlYXZlIFNhbmtvcmUuIEJhbGFuY2Ugcml2ZXIgYmFyZ2VzIGFuZCBvYXNpcyB3ZWxscyBlYXJsaWVyIG5leHQgdGltZSEnXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChyLmNvd3JpZXMgPD0gMCAmJiByLmdyYWluIDwgMTIgJiYgci5tYW51c2NyaXB0cyA8IDIpIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZShcbiAgICAgICAgJ2RlZmVhdCcsXG4gICAgICAgICdUcmVhc3VyeSBFeGhhdXN0ZWQnLFxuICAgICAgICAnV2l0aCBhbiBlbXB0eSB0cmVhc3VyeSBhbmQgbm8gdHJhZGUgZ29vZHMgbGVmdCwgVGltYnVrdHUgY291bGQgbm90IGZ1bmQgYmFyZ2VzIG9yIGNhcmF2YW5zLiBDb2xsZWN0IENhcmF2YW4gVG9sbHMgZHVyaW5nIFRyYWRlIFBlYWtzISdcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gRW5kIG9mIDEyIHNlYXNvbnMgY2hlY2tcbiAgICBpZiAodGhpcy5zZWFzb24gPj0gdGhpcy5tYXhTZWFzb25zKSB7XG4gICAgICBpZiAoci5yZW5vd24gPj0gMTAwICYmIHRoaXMuYXJjaGl2ZVRpZXIgPj0gMikge1xuICAgICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgICAgJ3ZpY3RvcnknLFxuICAgICAgICAgICdHb2xkZW4gQWdlIG9mIFNhbmtvcmUhJyxcbiAgICAgICAgICBgQWNyb3NzIDEyIHNlYXNvbnMgeW91IHByZXNlcnZlZCAke3RoaXMubWFudXNjcmlwdHNDcmVhdGVkVG90YWx9IG1hbnVzY3JpcHRzLCByZWFjaGVkIEFyY2hpdmUgVGllciAke3RoaXMuYXJjaGl2ZVRpZXJ9LCBhbmQgZWFybmVkICR7ci5yZW5vd259IENpdmljIFJlbm93biFgXG4gICAgICAgICk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgICAgJ2RlZmVhdCcsXG4gICAgICAgICAgJ1N0ZXdhcmRzaGlwIFRlcm0gQ29tcGxldGUnLFxuICAgICAgICAgIGBZb3Ugc3VzdGFpbmVkIFRpbWJ1a3R1IHRocm91Z2ggMTIgc2Vhc29ucyB3aXRoICR7ci5yZW5vd259IENpdmljIFJlbm93biBhbmQgQXJjaGl2ZSBUaWVyICR7dGhpcy5hcmNoaXZlVGllcn0sIGp1c3Qgc2hvcnQgb2YgdGhlIEdvbGRlbiBBZ2UgZ29hbCAoMTIwIFJlbm93biAmIFRpZXIgMykuIFRyeSBob3N0aW5nIG1vcmUgTWFudXNjcmlwdCBGZXN0aXZhbHMhYFxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEFkdmFuY2UgdG8gbmV4dCBzZWFzb25cbiAgICB0aGlzLnNlYXNvbiArPSAxO1xuICAgIHRoaXMuYWN0aW9uc0xlZnQgPSB0aGlzLm1heEFjdGlvbnM7XG4gICAgY29uc3QgbmV3VHlwZSA9IHRoaXMuZ2V0U2Vhc29uVHlwZSh0aGlzLnNlYXNvbik7XG4gICAgdGhpcy5kdW5lQmxvY2tlZCA9IG5ld1R5cGUgPT09ICdzYW5kc3Rvcm0nO1xuXG4gICAgY29uc3Qgc01ldGEgPSBTRUFTT05fTUVUQVtuZXdUeXBlXTtcbiAgICBjb25zdCBoZWFkbGluZSA9IGNyaXNpc05vdGUgfHwgYFNlYXNvbiAke3RoaXMuc2Vhc29ufTogJHtzTWV0YS5uYW1lfSBcdTIwMTQgJHtzTWV0YS5zdW1tYXJ5fWA7XG4gICAgdGhpcy5sYXN0RXZlbnRCYW5uZXIgPSBoZWFkbGluZTtcblxuICAgIHRoaXMubG9ncy5wdXNoKHtcbiAgICAgIHNlYXNvbjogdGhpcy5zZWFzb24sXG4gICAgICBzZWFzb25UeXBlOiBuZXdUeXBlLFxuICAgICAgaGVhZGxpbmU6IHNNZXRhLm5hbWUsXG4gICAgICBkZXRhaWxzOiBgUHJvZHVjZWQgKyR7Zm9yZWNhc3QubWFudXNjcmlwdHN9IE1hbnVzY3JpcHRzLCArJHtmb3JlY2FzdC5jb3dyaWVzfSBDb3dyaWVzLiR7Y3Jpc2lzTm90ZSA/ICcgJyArIGNyaXNpc05vdGUgOiAnJ31gLFxuICAgIH0pO1xuXG4gICAgdGhpcy5lbWl0KCdzZWFzb25BZHZhbmNlZCcsIHtcbiAgICAgIHNlYXNvbjogdGhpcy5zZWFzb24sXG4gICAgICBzZWFzb25UeXBlOiBuZXdUeXBlLFxuICAgICAgaGVhZGxpbmUsXG4gICAgICBzYW5kc3Rvcm06IG5ld1R5cGUgPT09ICdzYW5kc3Rvcm0nLFxuICAgIH0pO1xuXG4gICAgaWYgKG5ld1R5cGUgPT09ICd0cmFkZV9wZWFrJykge1xuICAgICAgdGhpcy50cnlVbmxvY2tDb25jZXB0KCd0cmFkZV9wZWFrJyk7XG4gICAgfSBlbHNlIGlmIChuZXdUeXBlID09PSAnc2FuZHN0b3JtJykge1xuICAgICAgdGhpcy50cnlVbmxvY2tDb25jZXB0KCd3YXRlcl90YWJsZScpO1xuICAgIH1cblxuICAgIHRoaXMuY2hlY2tFYXJseVZpY3RvcnkoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0Vhcmx5VmljdG9yeSgpOiB2b2lkIHtcbiAgICBpZiAoXG4gICAgICB0aGlzLm91dGNvbWUgPT09ICdub25lJyAmJlxuICAgICAgdGhpcy5yZXNvdXJjZXMucmVub3duID49IHRoaXMudGFyZ2V0UmVub3duICYmXG4gICAgICB0aGlzLmFyY2hpdmVUaWVyID49IHRoaXMudGFyZ2V0QXJjaGl2ZVRpZXJcbiAgICApIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZShcbiAgICAgICAgJ3ZpY3RvcnknLFxuICAgICAgICAnU2Fua29yZSBTaGluZXMgQWNyb3NzIHRoZSBTYWhhcmEhJyxcbiAgICAgICAgYFJlbWFya2FibGUgc3Rld2FyZHNoaXAhIEJ5IFNlYXNvbiAke3RoaXMuc2Vhc29ufSB5b3UgcmVhY2hlZCAke3RoaXMucmVzb3VyY2VzLnJlbm93bn0gQ2l2aWMgUmVub3duIGFuZCBBcmNoaXZlIFRpZXIgJHt0aGlzLmFyY2hpdmVUaWVyfSwgbWFraW5nIFRpbWJ1a3R1IGEgYmVhY29uIG9mIHdvcmxkIHNjaG9sYXJzaGlwLmBcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hHYW1lKG91dGNvbWU6ICd2aWN0b3J5JyB8ICdkZWZlYXQnLCB0aXRsZTogc3RyaW5nLCByZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMub3V0Y29tZSA9IG91dGNvbWU7XG4gICAgdGhpcy5vdXRjb21lVGl0bGUgPSB0aXRsZTtcbiAgICB0aGlzLm91dGNvbWVSZWFzb24gPSByZWFzb247XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMuc2VsZWN0ZWRIdWIgPSBudWxsO1xuICAgIGlmICh0aGlzLnJlc291cmNlcy5yZW5vd24gPiB0aGlzLmJlc3RSZW5vd24pIHtcbiAgICAgIHRoaXMuYmVzdFJlbm93biA9IHRoaXMucmVzb3VyY2VzLnJlbm93bjtcbiAgICB9XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHNuYXApO1xuICAgIHRoaXMuZW1pdCgnZ2FtZU92ZXInLCBzbmFwKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJ5VW5sb2NrQ29uY2VwdChpZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKCFDT05DRVBUU1tpZF0gfHwgdGhpcy51bmxvY2tlZENvbmNlcHRzLmhhcyhpZCkpIHJldHVybjtcbiAgICB0aGlzLnVubG9ja2VkQ29uY2VwdHMuYWRkKGlkKTtcbiAgICB0aGlzLmVtaXQoJ2NvbmNlcHRVbmxvY2tlZCcsIGlkKTtcbiAgfVxuXG4gIGdldFNuYXBzaG90KCk6IFNpbVNuYXBzaG90IHtcbiAgICBjb25zdCBzZWFzb25UeXBlID0gdGhpcy5nZXRTZWFzb25UeXBlKCk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzZWFzb246IHRoaXMuc2Vhc29uLFxuICAgICAgbWF4U2Vhc29uczogdGhpcy5tYXhTZWFzb25zLFxuICAgICAgeWVhcjogTWF0aC5mbG9vcigodGhpcy5zZWFzb24gLSAxKSAvIDMpICsgMSxcbiAgICAgIHNlYXNvblR5cGUsXG4gICAgICBzZWFzb25OYW1lOiBTRUFTT05fTUVUQVtzZWFzb25UeXBlXS5uYW1lLFxuICAgICAgYWN0aW9uc0xlZnQ6IHRoaXMuYWN0aW9uc0xlZnQsXG4gICAgICBtYXhBY3Rpb25zOiB0aGlzLm1heEFjdGlvbnMsXG4gICAgICByZXNvdXJjZXM6IHsgLi4udGhpcy5yZXNvdXJjZXMgfSxcbiAgICAgIHNjcmliZXM6IHRoaXMuc2NyaWJlcyxcbiAgICAgIG1heFNjcmliZXM6IHRoaXMubWF4U2NyaWJlcyxcbiAgICAgIGFyY2hpdmVUaWVyOiB0aGlzLmFyY2hpdmVUaWVyLFxuICAgICAgbWF4QXJjaGl2ZVRpZXI6IHRoaXMubWF4QXJjaGl2ZVRpZXIsXG4gICAgICBhcmNoaXZlQ2FwYWNpdHk6IHRoaXMuZ2V0QXJjaGl2ZUNhcGFjaXR5KCksXG4gICAgICB3ZWxsSW50ZWdyaXR5OiB0aGlzLndlbGxJbnRlZ3JpdHksXG4gICAgICBpcnJpZ2F0aW9uTGV2ZWw6IHRoaXMuaXJyaWdhdGlvbkxldmVsLFxuICAgICAgbWF4SXJyaWdhdGlvbkxldmVsOiB0aGlzLm1heElycmlnYXRpb25MZXZlbCxcbiAgICAgIGR1bmVCbG9ja2VkOiB0aGlzLmR1bmVCbG9ja2VkLFxuICAgICAgY3Jpc2lzU3RyaWtlczogdGhpcy5jcmlzaXNTdHJpa2VzLFxuICAgICAgc2VsZWN0ZWRIdWI6IHRoaXMuc2VsZWN0ZWRIdWIsXG4gICAgICB0YXJnZXRSZW5vd246IHRoaXMudGFyZ2V0UmVub3duLFxuICAgICAgdGFyZ2V0QXJjaGl2ZVRpZXI6IHRoaXMudGFyZ2V0QXJjaGl2ZVRpZXIsXG4gICAgICBvdXRjb21lOiB0aGlzLm91dGNvbWUsXG4gICAgICBvdXRjb21lVGl0bGU6IHRoaXMub3V0Y29tZVRpdGxlLFxuICAgICAgb3V0Y29tZVJlYXNvbjogdGhpcy5vdXRjb21lUmVhc29uLFxuICAgICAgZmVzdGl2YWxzSG9zdGVkOiB0aGlzLmZlc3RpdmFsc0hvc3RlZCxcbiAgICAgIG1hbnVzY3JpcHRzQ3JlYXRlZFRvdGFsOiB0aGlzLm1hbnVzY3JpcHRzQ3JlYXRlZFRvdGFsLFxuICAgICAgZm9yZWNhc3Q6IHRoaXMuY29tcHV0ZUZvcmVjYXN0KCksXG4gICAgICBsYXN0RXZlbnRCYW5uZXI6IHRoaXMubGFzdEV2ZW50QmFubmVyLFxuICAgICAgdW5sb2NrZWRDb25jZXB0czogQXJyYXkuZnJvbSh0aGlzLnVubG9ja2VkQ29uY2VwdHMpLFxuICAgICAgdHV0b3JpYWxBY3RpdmU6IHRoaXMudHV0b3JpYWxBY3RpdmUsXG4gICAgICB0dXRvcmlhbFN0ZXBJbmRleDogdGhpcy50dXRvcmlhbFN0ZXBJbmRleCxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBiZXN0UmVub3duOiB0aGlzLmJlc3RSZW5vd24sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdFN0YXRlKCk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENPTkNFUFRTLCBIVUJfTUVUQSwgU0VBU09OX01FVEEsIFRVVE9SSUFMX1NURVBTIH0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBTZXR0bGVtZW50U2ltIH0gZnJvbSAnLi4vc2ltL1NldHRsZW1lbnRTaW0nO1xuaW1wb3J0IHR5cGUgeyBTb3VuZENvbnRyb2xsZXIgfSBmcm9tICcuLi9hdWRpby9Tb3VuZENvbnRyb2xsZXInO1xuaW1wb3J0IHR5cGUgeyBIdWJJZCwgU2ltU25hcHNob3QgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IFNldHRsZW1lbnRTaW07XG4gIHByaXZhdGUgc291bmQ6IFNvdW5kQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSByb290OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBsZWRnZXJPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgbGVkZ2VyVGFiOiAnZm9yZWNhc3QnIHwgJ2dsb3NzYXJ5JyA9ICdmb3JlY2FzdCc7XG4gIHByaXZhdGUgYWN0aXZlQ29uY2VwdElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0U25hcDogU2ltU25hcHNob3Q7XG5cbiAgLy8gQ2FjaGVkIGNvbnRhaW5lcnNcbiAgcHJpdmF0ZSB0aXRsZUVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdG9wQmFyRWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBiYW5uZXJFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1YkRyYXdlckVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZG9ja0VsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdHV0b3JpYWxFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNvbmNlcHRNb2RhbEVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbGVkZ2VyTW9kYWxFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN1bW1hcnlNb2RhbEVsITogSFRNTEVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3Iocm9vdDogSFRNTEVsZW1lbnQsIHNpbTogU2V0dGxlbWVudFNpbSwgc291bmQ6IFNvdW5kQ29udHJvbGxlcikge1xuICAgIHRoaXMucm9vdCA9IHJvb3Q7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5zb3VuZCA9IHNvdW5kO1xuICAgIHRoaXMubGFzdFNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcblxuICAgIHRoaXMuYnVpbGRTaGVsbCgpO1xuICAgIHRoaXMuYmluZFNpbUV2ZW50cygpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMubGFzdFNuYXApO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFNoZWxsKCk6IHZvaWQge1xuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGlkPVwidGl0bGUtb3ZlcmxheVwiIGNsYXNzPVwib3ZlcmxheS1zY3JlZW5cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXllYnJvd1wiPjEzODYgXHUwMEI3IFRJTUJVS1RVIFx1MDBCNyBOSUdFUiBSSVZFUiBCRU5EPC9kaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwiZ2FtZS10aXRsZVwiPlNhbmtvcmUgU3VwcGx5IFN0ZXdhcmQ8L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwidGl0bGUtc3VidGl0bGVcIj5cbiAgICAgICAgICAgIEJhbGFuY2UgTmlnZXIgZ3JhaW4gYmFyZ2VzLCBTYWhhcmFuIHBhcGVyIGNhcmF2YW5zLCBvYXNpcyB3ZWxscywgYW5kIHNjcmliZSBwYXRyb25hZ2UgdG8gZ3JvdyBUaW1idWt0dVx1MjAxOXMgbGVnZW5kYXJ5IGxpYnJhcmllcyBhY3Jvc3MgMTIgc2Vhc29ucy5cbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLXBpbGxhcnNcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXJcIj48c3Ryb25nPkZlZWQgJmFtcDsgV2F0ZXI8L3N0cm9uZz48c3Bhbj5HcmFpbiBCYXJnZXMgJmFtcDsgT2FzaXMgV2VsbHM8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyXCI+PHN0cm9uZz5Db3B5IEZvbGlvczwvc3Ryb25nPjxzcGFuPlBhcGVyIENhcmF2YW5zICZhbXA7IFNjcmliZXM8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyXCI+PHN0cm9uZz5JbnNwaXJlIFJlbm93bjwvc3Ryb25nPjxzcGFuPkFyY2hpdmVzICZhbXA7IEZlc3RpdmFsczwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtYWN0aW9uc1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1zdGFydC1nYW1lXCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnkgYnRuLWxnXCIgdHlwZT1cImJ1dHRvblwiPkJlZ2luIFN0ZXdhcmRzaGlwPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXN0YXJ0LXNraXBcIiBjbGFzcz1cImJ0biBidG4tc2Vjb25kYXJ5XCIgdHlwZT1cImJ1dHRvblwiPlF1aWNrIFN0YXJ0IChTa2lwIFR1dG9yaWFsKTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgaWQ9XCJ0aXRsZS1iZXN0LXNjb3JlXCIgY2xhc3M9XCJiZXN0LWJhZGdlXCI+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxoZWFkZXIgaWQ9XCJ0b3AtaHVkXCIgY2xhc3M9XCJodWQtdG9wIGhpZGRlblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLXJvdyBodWQtcm93LW1ldGFcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2Vhc29uLXBpbGxcIiBpZD1cImh1ZC1zZWFzb24tcGlsbFwiPlxuICAgICAgICAgICAgPHNwYW4gaWQ9XCJodWQtc2Vhc29uLW51bVwiPlNlYXNvbiAxLzEyPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJkb3RcIj5cdTAwQjc8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBpZD1cImh1ZC1zZWFzb24tbmFtZVwiPkZsb29kIFNlYXNvbjwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ29hbC1waWxsXCIgaWQ9XCJodWQtZ29hbC1waWxsXCI+XG4gICAgICAgICAgICBHb2FsOiA8c3Ryb25nPjEyMCBSZW5vd248L3N0cm9uZz4gJmFtcDsgPHN0cm9uZz5UaWVyIDM8L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWNvbnRyb2xzXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWxlZGdlclwiIGNsYXNzPVwiYnRuIGJ0bi1jaGlwXCIgdHlwZT1cImJ1dHRvblwiIGFyaWEtbGFiZWw9XCJPcGVuIFN1cHBseSBMZWRnZXJcIj5MZWRnZXI8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbXV0ZVwiIGNsYXNzPVwiYnRuIGJ0bi1jaGlwXCIgdHlwZT1cImJ1dHRvblwiIGFyaWEtbGFiZWw9XCJUb2dnbGUgQXVkaW9cIj5Tb3VuZCBPbjwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1uZXh0LXNlYXNvblwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5IGJ0bi1jaGlwXCIgdHlwZT1cImJ1dHRvblwiPk5leHQgU2Vhc29uPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLXJvdyBodWQtcmVzb3VyY2VzXCIgaWQ9XCJodWQtcmVzb3VyY2VzXCI+PC9kaXY+XG4gICAgICA8L2hlYWRlcj5cblxuICAgICAgPGRpdiBpZD1cImV2ZW50LWJhbm5lclwiIGNsYXNzPVwiZXZlbnQtYmFubmVyIGhpZGRlblwiPjwvZGl2PlxuXG4gICAgICA8YXNpZGUgaWQ9XCJ0dXRvcmlhbC1jYXJkXCIgY2xhc3M9XCJ0dXRvcmlhbC1jYXJkIGhpZGRlblwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLWxhYmVsPVwiSW50ZXJhY3RpdmUgVHV0b3JpYWxcIj48L2FzaWRlPlxuXG4gICAgICA8c2VjdGlvbiBpZD1cImh1Yi1kcmF3ZXJcIiBjbGFzcz1cImh1Yi1kcmF3ZXIgaGlkZGVuXCIgYXJpYS1sYWJlbD1cIkh1YiBBY3Rpb25zXCI+PC9zZWN0aW9uPlxuXG4gICAgICA8bmF2IGlkPVwiaHViLWRvY2tcIiBjbGFzcz1cImh1Yi1kb2NrIGhpZGRlblwiIGFyaWEtbGFiZWw9XCJUaW1idWt0dSBIdWJzXCI+PC9uYXY+XG5cbiAgICAgIDxkaXYgaWQ9XCJjb25jZXB0LW1vZGFsXCIgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcCBoaWRkZW5cIiByb2xlPVwiZGlhbG9nXCIgYXJpYS1tb2RhbD1cInRydWVcIj48L2Rpdj5cbiAgICAgIDxkaXYgaWQ9XCJsZWRnZXItbW9kYWxcIiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wIGhpZGRlblwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLW1vZGFsPVwidHJ1ZVwiPjwvZGl2PlxuICAgICAgPGRpdiBpZD1cInN1bW1hcnktbW9kYWxcIiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wIGhpZGRlblwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLW1vZGFsPVwidHJ1ZVwiPjwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLnRpdGxlRWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3RpdGxlLW92ZXJsYXknKSE7XG4gICAgdGhpcy50b3BCYXJFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdG9wLWh1ZCcpITtcbiAgICB0aGlzLmJhbm5lckVsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNldmVudC1iYW5uZXInKSE7XG4gICAgdGhpcy5odWJEcmF3ZXJFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjaHViLWRyYXdlcicpITtcbiAgICB0aGlzLmRvY2tFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjaHViLWRvY2snKSE7XG4gICAgdGhpcy50dXRvcmlhbEVsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN0dXRvcmlhbC1jYXJkJykhO1xuICAgIHRoaXMuY29uY2VwdE1vZGFsRWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2NvbmNlcHQtbW9kYWwnKSE7XG4gICAgdGhpcy5sZWRnZXJNb2RhbEVsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNsZWRnZXItbW9kYWwnKSE7XG4gICAgdGhpcy5zdW1tYXJ5TW9kYWxFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjc3VtbWFyeS1tb2RhbCcpITtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXN0YXJ0LWdhbWUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2Zlc3RpdmFsJywgMS4wKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZShmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1zdGFydC1za2lwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdjbGljaycsIDEuMCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1sZWRnZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3BhZ2UnLCAxLjApO1xuICAgICAgdGhpcy5sZWRnZXJPcGVuID0gIXRoaXMubGVkZ2VyT3BlbjtcbiAgICAgIHRoaXMucmVuZGVyTGVkZ2VyKHRoaXMubGFzdFNuYXApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tbXV0ZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1uZXh0LXNlYXNvbicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeCgnY2xpY2snLCAwLjkyKTtcbiAgICAgIHRoaXMuc2ltLmFkdmFuY2VTZWFzb24oKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKHNuYXApID0+IHtcbiAgICAgIHRoaXMubGFzdFNuYXAgPSBzbmFwO1xuICAgICAgdGhpcy5yZW5kZXIoc25hcCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignY29uY2VwdFVubG9ja2VkJywgKGNvbmNlcHRJZCkgPT4ge1xuICAgICAgdGhpcy5hY3RpdmVDb25jZXB0SWQgPSBjb25jZXB0SWQ7XG4gICAgICB0aGlzLnJlbmRlckNvbmNlcHRNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2dhbWVPdmVyJywgKHNuYXApID0+IHtcbiAgICAgIHRoaXMuYWN0aXZlQ29uY2VwdElkID0gbnVsbDtcbiAgICAgIHRoaXMubGVkZ2VyT3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5zb3VuZC5zZXRTYW5kc3Rvcm1BY3RpdmUoZmFsc2UpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KHNuYXAub3V0Y29tZSA9PT0gJ3ZpY3RvcnknID8gJ3ZpY3RvcnknIDogJ2FsZXJ0Jyk7XG4gICAgICB0aGlzLnJlbmRlcihzbmFwKTtcbiAgICB9KTtcbiAgfVxuXG4gIGRpc21pc3NDb25jZXB0KCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hY3RpdmVDb25jZXB0SWQpIHJldHVybjtcbiAgICB0aGlzLmFjdGl2ZUNvbmNlcHRJZCA9IG51bGw7XG4gICAgdGhpcy5yZW5kZXJDb25jZXB0TW9kYWwoKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTXV0ZUJ1dHRvbigpOiB2b2lkIHtcbiAgICBjb25zdCBidG4gPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1tdXRlJyk7XG4gICAgaWYgKGJ0bikge1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gdGhpcy5zb3VuZC5pc011dGVkKCkgPyAnTXV0ZWQnIDogJ1NvdW5kIE9uJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlzVGl0bGUgPSBzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlzR2FtZU92ZXIgPSBzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgIHRoaXMudGl0bGVFbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy50b3BCYXJFbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcbiAgICB0aGlzLmJhbm5lckVsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuZG9ja0VsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuc3VtbWFyeU1vZGFsRWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzR2FtZU92ZXIpO1xuXG4gICAgY29uc3QgYmVzdEVsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN0aXRsZS1iZXN0LXNjb3JlJyk7XG4gICAgaWYgKGJlc3RFbCkge1xuICAgICAgYmVzdEVsLnRleHRDb250ZW50ID1cbiAgICAgICAgc25hcC5iZXN0UmVub3duID4gMCA/IGBCZXN0IFN0ZXdhcmQgUmVub3duOiAke3NuYXAuYmVzdFJlbm93bn1gIDogJyc7XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKCk7XG5cbiAgICBpZiAoaXNQbGF5aW5nKSB7XG4gICAgICB0aGlzLnJlbmRlclRvcEJhcihzbmFwKTtcbiAgICAgIHRoaXMucmVuZGVyQmFubmVyKHNuYXApO1xuICAgICAgdGhpcy5yZW5kZXJIdWJEb2NrKHNuYXApO1xuICAgICAgdGhpcy5yZW5kZXJIdWJEcmF3ZXIoc25hcCk7XG4gICAgICB0aGlzLnJlbmRlclR1dG9yaWFsKHNuYXApO1xuICAgICAgdGhpcy5yZW5kZXJMZWRnZXIoc25hcCk7XG4gICAgICB0aGlzLnJlbmRlckNvbmNlcHRNb2RhbCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmh1YkRyYXdlckVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy50dXRvcmlhbEVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5jb25jZXB0TW9kYWxFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMubGVkZ2VyTW9kYWxFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICBpZiAoaXNHYW1lT3Zlcikge1xuICAgICAgdGhpcy5yZW5kZXJTdW1tYXJ5KHNuYXApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVG9wQmFyKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3Qgc01ldGEgPSBTRUFTT05fTUVUQVtzbmFwLnNlYXNvblR5cGVdO1xuICAgIGNvbnN0IHNlYXNvblBpbGwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2h1ZC1zZWFzb24tcGlsbCcpIGFzIEhUTUxFbGVtZW50O1xuICAgIGNvbnN0IHNlYXNvbk51bSA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjaHVkLXNlYXNvbi1udW0nKSE7XG4gICAgY29uc3Qgc2Vhc29uTmFtZSA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjaHVkLXNlYXNvbi1uYW1lJykhO1xuICAgIGNvbnN0IGdvYWxQaWxsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNodWQtZ29hbC1waWxsJykhO1xuICAgIGNvbnN0IG5leHRCdG4gPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1uZXh0LXNlYXNvbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgc2Vhc29uTnVtLnRleHRDb250ZW50ID0gYFNlYXNvbiAke3NuYXAuc2Vhc29ufS8ke3NuYXAubWF4U2Vhc29uc31gO1xuICAgIHNlYXNvbk5hbWUudGV4dENvbnRlbnQgPSBzTWV0YS5zaG9ydExhYmVsO1xuICAgIGlmIChzZWFzb25QaWxsKSB7XG4gICAgICBzZWFzb25QaWxsLnN0eWxlLmJhY2tncm91bmQgPSBzTWV0YS5iYWRnZUNvbG9yO1xuICAgIH1cblxuICAgIGdvYWxQaWxsLmlubmVySFRNTCA9IGBPcmRlcnM6IDxzdHJvbmc+JHtzbmFwLmFjdGlvbnNMZWZ0fS8ke3NuYXAubWF4QWN0aW9uc308L3N0cm9uZz4gXHUwMEI3IFRpZXIgPHN0cm9uZz4ke3NuYXAuYXJjaGl2ZVRpZXJ9LyR7c25hcC50YXJnZXRBcmNoaXZlVGllcn08L3N0cm9uZz5gO1xuICAgIGlmIChuZXh0QnRuKSB7XG4gICAgICBuZXh0QnRuLnRleHRDb250ZW50ID0gc25hcC5hY3Rpb25zTGVmdCA9PT0gMCA/ICdOZXh0IFNlYXNvbiBcdTIxOTInIDogJ0VuZCBTZWFzb24nO1xuICAgICAgbmV4dEJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdwdWxzZS1jdGEnLCBzbmFwLmFjdGlvbnNMZWZ0ID09PSAwKTtcbiAgICB9XG5cbiAgICBjb25zdCByID0gc25hcC5yZXNvdXJjZXM7XG4gICAgY29uc3QgZiA9IHNuYXAuZm9yZWNhc3Q7XG4gICAgY29uc3QgZm10RGVsdGEgPSAodjogbnVtYmVyKSA9PiAodiA+IDAgPyBgKyR7dn1gIDogYCR7dn1gKTtcbiAgICBjb25zdCBjbHNEZWx0YSA9ICh2OiBudW1iZXIpID0+ICh2ID4gMCA/ICdwb3MnIDogdiA8IDAgPyAnbmVnJyA6ICduZXUnKTtcblxuICAgIGNvbnN0IHJlc0VsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNodWQtcmVzb3VyY2VzJykhO1xuICAgIHJlc0VsLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJyZXMtcGlsbCAke3IuZ3JhaW4gPCAxNCA/ICd3YXJuJyA6ICcnfVwiPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInJlcy1sYWJlbFwiPkdyYWluPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInJlcy12YWxcIj4ke3IuZ3JhaW59PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInJlcy1kZWx0YSAke2Nsc0RlbHRhKGYuZ3JhaW4pfVwiPiR7Zm10RGVsdGEoZi5ncmFpbil9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicmVzLXBpbGwgJHtyLnBhcGVyIDwgOCA/ICd3YXJuJyA6ICcnfVwiPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInJlcy1sYWJlbFwiPlBhcGVyPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInJlcy12YWxcIj4ke3IucGFwZXJ9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInJlcy1kZWx0YSAke2Nsc0RlbHRhKGYucGFwZXIpfVwiPiR7Zm10RGVsdGEoZi5wYXBlcil9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicmVzLXBpbGwgJHtyLndhdGVyIDwgMTUgPyAnd2FybicgOiAnJ31cIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJyZXMtbGFiZWxcIj5XYXRlcjwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJyZXMtdmFsXCI+JHtyLndhdGVyfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJyZXMtZGVsdGEgJHtjbHNEZWx0YShmLndhdGVyKX1cIj4ke2ZtdERlbHRhKGYud2F0ZXIpfTwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInJlcy1waWxsXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwicmVzLWxhYmVsXCI+Rm9saW9zPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInJlcy12YWxcIj4ke3IubWFudXNjcmlwdHN9LyR7c25hcC5hcmNoaXZlQ2FwYWNpdHl9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInJlcy1kZWx0YSAke2Nsc0RlbHRhKGYubWFudXNjcmlwdHMpfVwiPiR7Zm10RGVsdGEoZi5tYW51c2NyaXB0cyl9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicmVzLXBpbGxcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJyZXMtbGFiZWxcIj5Db3dyaWVzPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInJlcy12YWxcIj4ke3IuY293cmllc308L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwicmVzLWRlbHRhICR7Y2xzRGVsdGEoZi5jb3dyaWVzKX1cIj4ke2ZtdERlbHRhKGYuY293cmllcyl9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicmVzLXBpbGwgcmVub3duLXBpbGxcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJyZXMtbGFiZWxcIj5SZW5vd248L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwicmVzLXZhbFwiPiR7ci5yZW5vd259LyR7c25hcC50YXJnZXRSZW5vd259PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQmFubmVyKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgaXNXYXJuID0gc25hcC5jcmlzaXNTdHJpa2VzID4gMCB8fCBzbmFwLmR1bmVCbG9ja2VkO1xuICAgIHRoaXMuYmFubmVyRWwuY2xhc3NMaXN0LnRvZ2dsZSgnYmFubmVyLXdhcm4nLCBpc1dhcm4pO1xuICAgIHRoaXMuYmFubmVyRWwudGV4dENvbnRlbnQgPSBzbmFwLmxhc3RFdmVudEJhbm5lcjtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySHViRG9jayhzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGh1YklkczogSHViSWRbXSA9IFtcbiAgICAgICdyaXZlcl9wb3J0JyxcbiAgICAgICdjYXJhdmFuX2dhdGUnLFxuICAgICAgJ3NhbmtvcmUnLFxuICAgICAgJ29hc2lzX3dlbGxzJyxcbiAgICAgICdmZXN0aXZhbF9wbGF6YScsXG4gICAgXTtcbiAgICB0aGlzLmRvY2tFbC5pbm5lckhUTUwgPSBodWJJZHNcbiAgICAgIC5tYXAoKGlkKSA9PiB7XG4gICAgICAgIGNvbnN0IG1ldGEgPSBIVUJfTUVUQVtpZF07XG4gICAgICAgIGNvbnN0IGFjdGl2ZSA9IHNuYXAuc2VsZWN0ZWRIdWIgPT09IGlkID8gJ2FjdGl2ZScgOiAnJztcbiAgICAgICAgY29uc3QgYWxlcnQgPVxuICAgICAgICAgIChpZCA9PT0gJ3JpdmVyX3BvcnQnICYmIHNuYXAucmVzb3VyY2VzLmdyYWluIDwgMTQpIHx8XG4gICAgICAgICAgKGlkID09PSAnY2FyYXZhbl9nYXRlJyAmJiAoc25hcC5kdW5lQmxvY2tlZCB8fCBzbmFwLnJlc291cmNlcy5wYXBlciA8IDgpKSB8fFxuICAgICAgICAgIChpZCA9PT0gJ29hc2lzX3dlbGxzJyAmJiAoc25hcC5yZXNvdXJjZXMud2F0ZXIgPCAxNSB8fCBzbmFwLndlbGxJbnRlZ3JpdHkgPCA2NSkpO1xuICAgICAgICByZXR1cm4gYDxidXR0b24gY2xhc3M9XCJkb2NrLWJ0biAke2FjdGl2ZX1cIiBkYXRhLWh1Yj1cIiR7aWR9XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICR7YWxlcnQgPyAnPHNwYW4gY2xhc3M9XCJkb2NrLWRvdFwiPjwvc3Bhbj4nIDogJyd9XG4gICAgICAgICAgPHNwYW4+JHttZXRhLnNob3J0TmFtZX08L3NwYW4+XG4gICAgICAgIDwvYnV0dG9uPmA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgdGhpcy5kb2NrRWwucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5kb2NrLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZCA9IGJ0bi5kYXRhc2V0Lmh1YiBhcyBIdWJJZDtcbiAgICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJywgMS4wNSk7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdEh1Yih0aGlzLmxhc3RTbmFwLnNlbGVjdGVkSHViID09PSBpZCA/IG51bGwgOiBpZCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySHViRHJhd2VyKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKCFzbmFwLnNlbGVjdGVkSHViKSB7XG4gICAgICB0aGlzLmh1YkRyYXdlckVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmh1YkRyYXdlckVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGNvbnN0IGh1YiA9IHNuYXAuc2VsZWN0ZWRIdWI7XG4gICAgY29uc3QgbWV0YSA9IEhVQl9NRVRBW2h1Yl07XG4gICAgY29uc3QgYWN0aW9ucyA9IHRoaXMuc2ltLmdldEh1YkFjdGlvbnMoaHViKTtcblxuICAgIGxldCBzdGF0dXNCYWRnZSA9ICcnO1xuICAgIGlmIChodWIgPT09ICdzYW5rb3JlJykge1xuICAgICAgc3RhdHVzQmFkZ2UgPSBgU2NyaWJlczogJHtzbmFwLnNjcmliZXN9LyR7c25hcC5tYXhTY3JpYmVzfSBcdTAwQjcgQXJjaGl2ZSBUaWVyICR7c25hcC5hcmNoaXZlVGllcn1gO1xuICAgIH0gZWxzZSBpZiAoaHViID09PSAnb2FzaXNfd2VsbHMnKSB7XG4gICAgICBzdGF0dXNCYWRnZSA9IGBXZWxsIEludGVncml0eTogJHtzbmFwLndlbGxJbnRlZ3JpdHl9JSBcdTAwQjcgSXJyaWdhdGlvbiBMdi4ke3NuYXAuaXJyaWdhdGlvbkxldmVsfWA7XG4gICAgfSBlbHNlIGlmIChodWIgPT09ICdjYXJhdmFuX2dhdGUnKSB7XG4gICAgICBzdGF0dXNCYWRnZSA9IHNuYXAuZHVuZUJsb2NrZWQgPyAnU2hpZnRpbmcgRHVuZXMgQmxvY2tpbmcgVHJhaWwhJyA6ICdDYXJhdmFuIFJvdXRlIENsZWFyJztcbiAgICB9IGVsc2UgaWYgKGh1YiA9PT0gJ3JpdmVyX3BvcnQnKSB7XG4gICAgICBzdGF0dXNCYWRnZSA9XG4gICAgICAgIHNuYXAuc2Vhc29uVHlwZSA9PT0gJ2Zsb29kJyA/ICdGbG9vZCBTZWFzb246IEJhcmdlIERpc2NvdW50IScgOiAnTmlnZXIgUGluYXNzZSBQb3J0IE9wZW4nO1xuICAgIH0gZWxzZSBpZiAoaHViID09PSAnZmVzdGl2YWxfcGxhemEnKSB7XG4gICAgICBzdGF0dXNCYWRnZSA9IGBGZXN0aXZhbHMgSG9zdGVkOiAke3NuYXAuZmVzdGl2YWxzSG9zdGVkfWA7XG4gICAgfVxuXG4gICAgdGhpcy5odWJEcmF3ZXJFbC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZHJhd2VyLWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItdGl0bGVcIj4ke21ldGEubmFtZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhd2VyLXN1YlwiPiR7c3RhdHVzQmFkZ2V9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNsb3NlLWRyYXdlclwiIGNsYXNzPVwiYnRuLWljb25cIiB0eXBlPVwiYnV0dG9uXCIgYXJpYS1sYWJlbD1cIkNsb3NlIEh1YiBQYW5lbFwiPlx1MjcxNTwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgICA8cCBjbGFzcz1cImRyYXdlci1kZXNjXCI+JHttZXRhLmRlc2NyaXB0aW9ufTwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tbGlzdFwiPlxuICAgICAgICAke2FjdGlvbnNcbiAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgKGEpID0+IGBcbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYWN0aW9uLWNhcmQgJHthLmhpZ2hsaWdodCAmJiBhLmNhbkFmZm9yZCA/ICdhY3Rpb24taGlnaGxpZ2h0JyA6ICcnfVwiIGRhdGEtYWN0aW9uPVwiJHthLmlkfVwiICR7XG4gICAgICAgICAgICBhLmNhbkFmZm9yZCA/ICcnIDogJ2Rpc2FibGVkJ1xuICAgICAgICAgIH0gdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi10b3BcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3Rpb24tbmFtZVwiPiR7YS5sYWJlbH08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYWN0aW9uLWVmZmVjdFwiPiR7YS5lZmZlY3RUZXh0fTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1zdW1tYXJ5XCI+JHthLnN1bW1hcnl9PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLW1ldGFcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3Rpb24tY29zdFwiPiR7YS5jb3N0VGV4dH08L3NwYW4+XG4gICAgICAgICAgICAgICR7YS5kaXNhYmxlZFJlYXNvbiA/IGA8c3BhbiBjbGFzcz1cImFjdGlvbi1kaXNhYmxlZFwiPiR7YS5kaXNhYmxlZFJlYXNvbn08L3NwYW4+YCA6ICcnfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGBcbiAgICAgICAgICApXG4gICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuaHViRHJhd2VyRWwucXVlcnlTZWxlY3RvcignI2J0bi1jbG9zZS1kcmF3ZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJywgMC45KTtcbiAgICAgIHRoaXMuc2ltLnNlbGVjdEh1YihudWxsKTtcbiAgICB9KTtcblxuICAgIHRoaXMuaHViRHJhd2VyRWwucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5hY3Rpb24tY2FyZCcpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBhY3Rpb25JZCA9IGJ0bi5kYXRhc2V0LmFjdGlvbiE7XG4gICAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zaW0ucGVyZm9ybUFjdGlvbihhY3Rpb25JZCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVHV0b3JpYWwoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBpZiAoIXNuYXAudHV0b3JpYWxBY3RpdmUgfHwgdGhpcy5hY3RpdmVDb25jZXB0SWQgfHwgdGhpcy5sZWRnZXJPcGVuKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsRWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1tzbmFwLnR1dG9yaWFsU3RlcEluZGV4XTtcbiAgICBpZiAoIXN0ZXApIHtcbiAgICAgIHRoaXMudHV0b3JpYWxFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy50dXRvcmlhbEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGNvbnN0IGlzTGFzdCA9IHNuYXAudHV0b3JpYWxTdGVwSW5kZXggPT09IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDE7XG4gICAgdGhpcy50dXRvcmlhbEVsLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0dXQtc3RlcFwiPlN0ZXdhcmQgR3VpZGUgXHUwMEI3IFN0ZXAgJHtzbmFwLnR1dG9yaWFsU3RlcEluZGV4ICsgMX0gb2YgJHtUVVRPUklBTF9TVEVQUy5sZW5ndGh9PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwidHV0LXRpdGxlXCI+JHtzdGVwLnRpdGxlfTwvZGl2PlxuICAgICAgPHAgY2xhc3M9XCJ0dXQtYm9keVwiPiR7c3RlcC5ib2R5fTwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJ0dXQtdGlwXCI+JHtzdGVwLnRpcH08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJ0dXQtYWN0aW9uc1wiPlxuICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXR1dC1za2lwXCIgY2xhc3M9XCJidG4gYnRuLXNlY29uZGFyeSBidG4tc21cIiB0eXBlPVwiYnV0dG9uXCI+U2tpcCBHdWlkZTwvYnV0dG9uPlxuICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXR1dC1uZXh0XCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnkgYnRuLXNtXCIgdHlwZT1cImJ1dHRvblwiPiR7aXNMYXN0ID8gJ1N0YXJ0IFN0ZXdhcmRpbmcnIDogJ05leHQgVGlwIFx1MjE5Mid9PC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy50dXRvcmlhbEVsLnF1ZXJ5U2VsZWN0b3IoJyNidG4tdHV0LXNraXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJywgMC45NSk7XG4gICAgICB0aGlzLnNpbS5za2lwVHV0b3JpYWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLnR1dG9yaWFsRWwucXVlcnlTZWxlY3RvcignI2J0bi10dXQtbmV4dCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeCgnY2xpY2snLCAxLjA1KTtcbiAgICAgIHRoaXMuc2ltLm5leHRUdXRvcmlhbFN0ZXAoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ29uY2VwdE1vZGFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hY3RpdmVDb25jZXB0SWQgfHwgIUNPTkNFUFRTW3RoaXMuYWN0aXZlQ29uY2VwdElkXSkge1xuICAgICAgdGhpcy5jb25jZXB0TW9kYWxFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgYyA9IENPTkNFUFRTW3RoaXMuYWN0aXZlQ29uY2VwdElkXTtcbiAgICB0aGlzLmNvbmNlcHRNb2RhbEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuY29uY2VwdE1vZGFsRWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmQgY29uY2VwdC1jYXJkXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJleWVicm93XCI+TkVXIFNURVdBUkRTSElQIENPTkNFUFQ8L2Rpdj5cbiAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke2MudGVybX08L2gyPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29uY2VwdC1zdWJcIj4ke2Muc3VidGl0bGV9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb25jZXB0LWJsb2NrXCI+XG4gICAgICAgICAgPHN0cm9uZz5XaGF0IEl0IE1lYW5zPC9zdHJvbmc+XG4gICAgICAgICAgPHA+JHtjLnBsYWluRGVmaW5pdGlvbn08L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29uY2VwdC1ibG9ja1wiPlxuICAgICAgICAgIDxzdHJvbmc+SW4gVGltYnVrdHU8L3N0cm9uZz5cbiAgICAgICAgICA8cD4ke2MuaW5HYW1lVGlwfTwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb25jZXB0LWJsb2NrIGNvbmNlcHQtcmVhbHdvcmxkXCI+XG4gICAgICAgICAgPHN0cm9uZz5SZWFsLVdvcmxkIENvbm5lY3Rpb248L3N0cm9uZz5cbiAgICAgICAgICA8cD4ke2MucmVhbFdvcmxkTGlua308L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jb25jZXB0LW9rXCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiB0eXBlPVwiYnV0dG9uXCI+R290IEl0ITwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmNvbmNlcHRNb2RhbEVsLnF1ZXJ5U2VsZWN0b3IoJyNidG4tY29uY2VwdC1vaycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeCgnY2xpY2snLCAxLjAyKTtcbiAgICAgIHRoaXMuZGlzbWlzc0NvbmNlcHQoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTGVkZ2VyKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxlZGdlck9wZW4pIHtcbiAgICAgIHRoaXMubGVkZ2VyTW9kYWxFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5sZWRnZXJNb2RhbEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGNvbnN0IHIgPSBzbmFwLnJlc291cmNlcztcbiAgICBjb25zdCBmID0gc25hcC5mb3JlY2FzdDtcblxuICAgIGNvbnN0IHJvd3MgPSBbXG4gICAgICB7IG5hbWU6ICdHcmFpbiAoRm9vZCknLCBjdXI6IHIuZ3JhaW4sIGRlbHRhOiBmLmdyYWluLCBlbmQ6IE1hdGgubWF4KDAsIHIuZ3JhaW4gKyBmLmdyYWluKSB9LFxuICAgICAgeyBuYW1lOiAnUGFwZXIgKEltcG9ydHMpJywgY3VyOiByLnBhcGVyLCBkZWx0YTogZi5wYXBlciwgZW5kOiBNYXRoLm1heCgwLCByLnBhcGVyICsgZi5wYXBlcikgfSxcbiAgICAgIHsgbmFtZTogJ1dhdGVyIChXZWxscyknLCBjdXI6IHIud2F0ZXIsIGRlbHRhOiBmLndhdGVyLCBlbmQ6IE1hdGgubWF4KDAsIHIud2F0ZXIgKyBmLndhdGVyKSB9LFxuICAgICAge1xuICAgICAgICBuYW1lOiAnTWFudXNjcmlwdHMnLFxuICAgICAgICBjdXI6IHIubWFudXNjcmlwdHMsXG4gICAgICAgIGRlbHRhOiBmLm1hbnVzY3JpcHRzLFxuICAgICAgICBlbmQ6IE1hdGgubWluKHNuYXAuYXJjaGl2ZUNhcGFjaXR5LCByLm1hbnVzY3JpcHRzICsgZi5tYW51c2NyaXB0cyksXG4gICAgICB9LFxuICAgICAgeyBuYW1lOiAnQ293cmllcyAoVHJlYXN1cnkpJywgY3VyOiByLmNvd3JpZXMsIGRlbHRhOiBmLmNvd3JpZXMsIGVuZDogci5jb3dyaWVzICsgZi5jb3dyaWVzIH0sXG4gICAgXTtcblxuICAgIGNvbnN0IGZvcmVjYXN0SHRtbCA9IGBcbiAgICAgIDxwIGNsYXNzPVwibGVkZ2VyLWludHJvXCI+XG4gICAgICAgIDxzdHJvbmc+TmV4dCBXZWF0aGVyOjwvc3Ryb25nPiAke2YubmV4dFNlYXNvbk5hbWV9LiBSZXZpZXcgcHJvamVjdGVkIHN1cHBseSAmYW1wOyBkZW1hbmQgYmVmb3JlIGVuZGluZyBTZWFzb24gJHtzbmFwLnNlYXNvbn0uXG4gICAgICA8L3A+XG4gICAgICA8dGFibGUgY2xhc3M9XCJsZWRnZXItdGFibGVcIj5cbiAgICAgICAgPHRoZWFkPlxuICAgICAgICAgIDx0cj48dGg+UmVzb3VyY2U8L3RoPjx0aD5Ob3c8L3RoPjx0aD5TZWFzb24gTmV0PC90aD48dGg+UHJvamVjdGVkPC90aD48L3RyPlxuICAgICAgICA8L3RoZWFkPlxuICAgICAgICA8dGJvZHk+XG4gICAgICAgICAgJHtyb3dzXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAocm93KSA9PiBgXG4gICAgICAgICAgICA8dHI+XG4gICAgICAgICAgICAgIDx0ZD4ke3Jvdy5uYW1lfTwvdGQ+XG4gICAgICAgICAgICAgIDx0ZD4ke3Jvdy5jdXJ9PC90ZD5cbiAgICAgICAgICAgICAgPHRkIGNsYXNzPVwiJHtyb3cuZGVsdGEgPj0gMCA/ICdwb3MnIDogJ25lZyd9XCI+JHtyb3cuZGVsdGEgPj0gMCA/ICcrJyA6ICcnfSR7cm93LmRlbHRhfTwvdGQ+XG4gICAgICAgICAgICAgIDx0ZCBjbGFzcz1cIiR7cm93LmVuZCA8PSA0ICYmIChyb3cubmFtZS5zdGFydHNXaXRoKCdHcmFpbicpIHx8IHJvdy5uYW1lLnN0YXJ0c1dpdGgoJ1dhdGVyJykpID8gJ25lZycgOiAnJ31cIj48c3Ryb25nPiR7cm93LmVuZH08L3N0cm9uZz48L3RkPlxuICAgICAgICAgICAgPC90cj5cbiAgICAgICAgICBgXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgIDwvdGJvZHk+XG4gICAgICA8L3RhYmxlPlxuICAgICAgJHtcbiAgICAgICAgZi53YXJuaW5ncy5sZW5ndGggPiAwXG4gICAgICAgICAgPyBgPGRpdiBjbGFzcz1cImxlZGdlci13YXJuaW5nc1wiPjxzdHJvbmc+U3Rld2FyZCBBZHZpc29yaWVzPC9zdHJvbmc+PHVsPiR7Zi53YXJuaW5nc1xuICAgICAgICAgICAgICAubWFwKCh3KSA9PiBgPGxpPiR7d308L2xpPmApXG4gICAgICAgICAgICAgIC5qb2luKCcnKX08L3VsPjwvZGl2PmBcbiAgICAgICAgICA6IGA8ZGl2IGNsYXNzPVwibGVkZ2VyLW9rXCI+U3VwcGxpZXMgbG9vayBiYWxhbmNlZCBmb3IgdGhpcyBzZWFzb24hPC9kaXY+YFxuICAgICAgfVxuICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1sb2dzXCI+XG4gICAgICAgIDxzdHJvbmc+UmVjZW50IENocm9uaWNsZTwvc3Ryb25nPlxuICAgICAgICA8dWw+XG4gICAgICAgICAgJHt0aGlzLnNpbVxuICAgICAgICAgICAgLmdldExvZ3MoKVxuICAgICAgICAgICAgLnNsaWNlKDAsIDQpXG4gICAgICAgICAgICAubWFwKChsKSA9PiBgPGxpPjxlbT5TJHtsLnNlYXNvbn0gKCR7bC5oZWFkbGluZX0pOjwvZW0+ICR7bC5kZXRhaWxzfTwvbGk+YClcbiAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgPC91bD5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBnbG9zc2FyeUh0bWwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktbGlzdFwiPlxuICAgICAgICAke09iamVjdC52YWx1ZXMoQ09OQ0VQVFMpXG4gICAgICAgICAgLm1hcChcbiAgICAgICAgICAgIChjKSA9PiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWl0ZW1cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS10ZXJtXCI+JHtjLnRlcm19PC9kaXY+XG4gICAgICAgICAgICA8cD4ke2MucGxhaW5EZWZpbml0aW9ufTwvcD5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1yd1wiPjxzdHJvbmc+UmVhbC1Xb3JsZDo8L3N0cm9uZz4gJHtjLnJlYWxXb3JsZExpbmt9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGBcbiAgICAgICAgICApXG4gICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMubGVkZ2VyTW9kYWxFbC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZCBsZWRnZXItY2FyZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhd2VyLWhlYWRlclwiPlxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXllYnJvd1wiPlNURVdBUkQnUyBUT09MS0lUPC9kaXY+XG4gICAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPlN1cHBseSAmYW1wOyBEZW1hbmQgTGVkZ2VyPC9oMj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNsb3NlLWxlZGdlclwiIGNsYXNzPVwiYnRuLWljb25cIiB0eXBlPVwiYnV0dG9uXCIgYXJpYS1sYWJlbD1cIkNsb3NlIExlZGdlclwiPlx1MjcxNTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRhYi1iYXJcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwidGFiLWJ0biAke3RoaXMubGVkZ2VyVGFiID09PSAnZm9yZWNhc3QnID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXRhYj1cImZvcmVjYXN0XCIgdHlwZT1cImJ1dHRvblwiPkZvcmVjYXN0ICZhbXA7IEJ1ZGdldDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJ0YWItYnRuICR7dGhpcy5sZWRnZXJUYWIgPT09ICdnbG9zc2FyeScgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtdGFiPVwiZ2xvc3NhcnlcIiB0eXBlPVwiYnV0dG9uXCI+S1x1MjAxMzEyIEdsb3NzYXJ5PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWJvZHlcIj5cbiAgICAgICAgICAke3RoaXMubGVkZ2VyVGFiID09PSAnZm9yZWNhc3QnID8gZm9yZWNhc3RIdG1sIDogZ2xvc3NhcnlIdG1sfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmxlZGdlck1vZGFsRWwucXVlcnlTZWxlY3RvcignI2J0bi1jbG9zZS1sZWRnZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJywgMC45KTtcbiAgICAgIHRoaXMubGVkZ2VyT3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5yZW5kZXJMZWRnZXIodGhpcy5sYXN0U25hcCk7XG4gICAgICB0aGlzLnJlbmRlclR1dG9yaWFsKHRoaXMubGFzdFNuYXApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5sZWRnZXJNb2RhbEVsLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcudGFiLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJywgMS4wKTtcbiAgICAgICAgdGhpcy5sZWRnZXJUYWIgPSBidG4uZGF0YXNldC50YWIgYXMgJ2ZvcmVjYXN0JyB8ICdnbG9zc2FyeSc7XG4gICAgICAgIHRoaXMucmVuZGVyTGVkZ2VyKHRoaXMubGFzdFNuYXApO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclN1bW1hcnkoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1dpbiA9IHNuYXAub3V0Y29tZSA9PT0gJ3ZpY3RvcnknO1xuICAgIHRoaXMuc3VtbWFyeU1vZGFsRWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmQgc3VtbWFyeS1jYXJkICR7aXNXaW4gPyAnc3VtbWFyeS13aW4nIDogJ3N1bW1hcnktbG9zcyd9XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJleWVicm93XCI+JHtpc1dpbiA/ICdTVEVXQVJEU0hJUCBUUklVTVBIJyA6ICdDSFJPTklDTEUgQ09OQ0xVREVEJ308L2Rpdj5cbiAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke3NuYXAub3V0Y29tZVRpdGxlfTwvaDI+XG4gICAgICAgIDxwIGNsYXNzPVwic3VtbWFyeS1yZWFzb25cIj4ke3NuYXAub3V0Y29tZVJlYXNvbn08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWdyaWRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3Bhbj5DaXZpYyBSZW5vd248L3NwYW4+PHN0cm9uZz4ke3NuYXAucmVzb3VyY2VzLnJlbm93bn08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3Bhbj5BcmNoaXZlIFRpZXI8L3NwYW4+PHN0cm9uZz5UaWVyICR7c25hcC5hcmNoaXZlVGllcn08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3Bhbj5NYW51c2NyaXB0cyBDb3BpZWQ8L3NwYW4+PHN0cm9uZz4ke3NuYXAubWFudXNjcmlwdHNDcmVhdGVkVG90YWx9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4+RmVzdGl2YWxzIEhvc3RlZDwvc3Bhbj48c3Ryb25nPiR7c25hcC5mZXN0aXZhbHNIb3N0ZWR9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4+U2Vhc29ucyBHdWlkZWQ8L3NwYW4+PHN0cm9uZz4ke3NuYXAuc2Vhc29ufS8ke3NuYXAubWF4U2Vhc29uc308L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3Bhbj5CZXN0IFJlbm93bjwvc3Bhbj48c3Ryb25nPiR7c25hcC5iZXN0UmVub3dufTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWZvb3RlclwiPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcGxheS1hZ2FpblwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5IGJ0bi1sZ1wiIHR5cGU9XCJidXR0b25cIj5QbGF5IEFnYWluPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuc3VtbWFyeU1vZGFsRWwucXVlcnlTZWxlY3RvcignI2J0bi1wbGF5LWFnYWluJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdmZXN0aXZhbCcsIDEuMCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUodHJ1ZSk7XG4gICAgfSk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUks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LGFBQWE7QUFBQSxRQUNiLGFBQWE7QUFBQSxRQUNiLFdBQVcsSUFBSSxZQUFZLEVBQUU7QUFBQSxRQUM3QixTQUFTO0FBQUEsUUFDVCxnQkFBZ0I7QUFBQSxRQUNoQixRQUFRLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLE1BQzNCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLG1CQUFTLE9BQU8sWUFBWSxJQUFJLEdBQUcsS0FBSztBQUFBLFFBQzFDO0FBQ0EseUJBQWlCO0FBQUEsTUFDbkI7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVUsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxVQUFVLEtBQUs7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsWUFBWTtBQUNWLFlBQUksYUFBYSxLQUFLO0FBQUEsTUFDeEI7QUFBQSxNQUNBLFVBQVUsS0FBbUI7QUFDM0IsWUFBSSxVQUFVLEdBQUc7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsY0FBYyxVQUFrQjtBQUM5QixlQUFPLElBQUksY0FBYyxRQUFRO0FBQUEsTUFDbkM7QUFBQSxNQUNBLGdCQUFnQjtBQUNkLFlBQUksY0FBYztBQUFBLE1BQ3BCO0FBQUEsTUFDQSxlQUFlO0FBQ2IsWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxNQUNBLGlCQUFpQjtBQUNmLFlBQUksZUFBZTtBQUFBLE1BQ3JCO0FBQUEsSUFDRjtBQUVBLFFBQUksR0FBRyxnQkFBZ0IsZ0JBQWdCO0FBQ3ZDLHFCQUFpQjtBQUFBLEVBQ25CO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
