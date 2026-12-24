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

  // ../tmp/pf-build-phaser-shim-PeQrgO/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-PeQrgO/phaser-global-shim.cjs"(exports, module) {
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
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "hampi_trade_fortresses_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm: "assets/audio/hampi_bgm.mp3",
        click: "assets/audio/click.wav",
        build: "assets/audio/build.wav",
        water_flow: "assets/audio/water_flow.wav",
        silt_clear: "assets/audio/silt_clear.wav",
        caravan: "assets/audio/caravan.wav",
        alert: "assets/audio/alert.wav",
        festival: "assets/audio/festival.wav",
        victory: "assets/audio/victory.wav"
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    play(name, opts) {
      this.mgr.unlock();
      this.mgr.playSfx(name, {
        volume: opts?.volume ?? 0.75,
        rate: opts?.rate ?? 1,
        jitter: 0.04
      });
    }
    toggleMute() {
      this.mgr.toggleMute();
      return this.mgr.isMuted();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    dispose() {
      this.mgr.dispose();
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/education.ts
  var TUTORIAL_STEPS = [
    {
      id: "welcome",
      title: "Welcome, Steward of Hampi!",
      description: "It is 1370 CE in the Vijayanagara Empire. Your goal is to grow Hampi to 100% Royal Charter Prosperity within 5 years by balancing river water, trade caravans, and citizen morale.",
      goalText: 'Tap "Next" to inspect the Tungabhadra River Aqueducts.',
      focusTarget: { x: 1030, y: 520 }
    },
    {
      id: "aqueducts",
      title: "Balance the Tungabhadra Aqueducts",
      description: "Blue aqueduct channels carry river water to your stepped crop terraces. Use the Sluice Flow buttons below: Balanced is steady, High fills stepwells fast (but builds silt), and Low prevents monsoon floods.",
      goalText: "Try tapping any Sluice Flow button below, or press Next.",
      focusTarget: { x: 1030, y: 200 }
    },
    {
      id: "stepwell",
      title: "Invest in a Stone Stepwell (Pushkarani)",
      description: "Tap a glowing golden build marker on the map\u2014like the Central Stepwell\u2014to invest Gold. Stepwells store extra water so your crop terraces stay green even if an aqueduct gets blocked!",
      goalText: "Tip: Tap any building or plot on the map to inspect & upgrade it.",
      focusTarget: { x: 1090, y: 420 }
    },
    {
      id: "caravans",
      title: "Guide Arabian Horse & Diamond Caravans",
      description: "Caravans carry Arabian horses and coastal goods from the Coastal Port (southwest) through the Diamond Guild to the Upland Fortress Granary (east). Watch the two Temple Roads and reroute if one is disrupted!",
      goalText: 'Tap "Dispatch" anytime to send an extra caravan for 20 Gold.',
      focusTarget: { x: 980, y: 740 }
    },
    {
      id: "festivals",
      title: "Keep Morale Bright with Festivals",
      description: "If water runs dry or floods strike, terraces can wither and citizen morale drops. Host a Harvest Jubilee or Temple Procession below to lift spirits and revive withered fields!",
      goalText: 'You are ready to lead Hampi! Tap "Start Playing" to begin.',
      focusTarget: { x: 1220, y: 620 }
    }
  ];
  var CONCEPT_WIZARDS = {
    silt: {
      id: "silt",
      tag: "Civil Engineering \u2022 Water Maintenance",
      title: "Silt Buildup in an Aqueduct!",
      plainEnglish: "<strong>What is Silt?</strong> Silt is fine sand and mud carried by flowing river water. Over time, silt settles on the floor of stone aqueducts and clogs the channel\u2014marked by <strong>pulsing blue ripples</strong>.",
      whatToDo: "<strong>What to Do:</strong> Tap the pulsing aqueduct (or its <em>Clear Silt</em> badge) to dredge the mud for 15 Gold. Clearing it early keeps water flowing to your crop terraces!",
      realWorld: "<strong>Real-World Connection:</strong> Modern cities still dredge canals, storm drains, and reservoirs every year so sediment does not block drinking water or cause neighborhood flooding."
    },
    monsoon: {
      id: "monsoon",
      tag: "Weather & Risk \u2022 Flood Control",
      title: "Monsoon Surge Arriving!",
      plainEnglish: "<strong>What is a Monsoon?</strong> A seasonal wind that brings heavy rains to South India. Monsoon rains refill rivers and stepwells, but too much water rushing into open channels causes <strong>Aqueduct Overflow</strong>.",
      whatToDo: "<strong>What to Do:</strong> Switch your Sluice Flow to <em>Low</em> during Monsoon Surges to prevent overflow damage and road washouts, then return to <em>Balanced</em> afterward.",
      realWorld: "<strong>Real-World Connection:</strong> Civil engineers operate dam spillways and floodgates the exact same way\u2014adjusting flow rates ahead of heavy storms to protect farms and bridges downstream."
    },
    reroute: {
      id: "reroute",
      tag: "Supply Chain \u2022 Logistics Routing",
      title: "Temple Road Disrupted \u2014 Reroute Caravans!",
      plainEnglish: "<strong>What Happened?</strong> Heavy rain or rockslides from Hampi\u2019s granite boulders have temporarily blocked one of the Temple Roads, stalling trade caravans.",
      whatToDo: "<strong>What to Do:</strong> Tap the alternate <em>North Road</em> or <em>South Road</em> button in the Trade Route bar (or tap the amber warning on the map) to reroute caravans safely!",
      realWorld: "<strong>Real-World Connection:</strong> Supply chains rely on <em>redundancy</em>\u2014having backup highways, ports, and delivery routes so food and medicine still arrive when weather disrupts a main route."
    },
    withered: {
      id: "withered",
      tag: "Agriculture \u2022 Irrigation Buffers",
      title: "A Drying Basin Withered Your Crops!",
      plainEnglish: "<strong>What Happened?</strong> When an aqueduct stays blocked or starved of water, its basin dries out and the surrounding rice and millet terraces turn dry and brown, reducing Grain harvests.",
      whatToDo: "<strong>What to Do:</strong> Restore water flow (clear silt or raise sluice flow), build a nearby <em>Stepwell</em> as a water buffer, or host a <em>Harvest Jubilee</em> to revitalize withered terraces right away!",
      realWorld: "<strong>Real-World Connection:</strong> Farmers and water planners use reservoirs and rainwater tanks as emergency buffers so crops survive dry spells without causing food shortages."
    },
    festival: {
      id: "festival",
      tag: "Civic Leadership \u2022 Community Morale",
      title: "Hosting a Hampi Festival!",
      plainEnglish: "<strong>Why Festivals Matter:</strong> In 14th-century Vijayanagara, grand Harvest Jubilees and Temple Processions brought farmers, artisans, and merchants together to celebrate, trade, and rebuild community trust.",
      whatToDo: "<strong>Effect:</strong> Festivals restore Civic Morale, revitalize withered terraces, and boost guild activity. Budget your Grain and Gold so you can celebrate after tough monsoons!",
      realWorld: "<strong>Real-World Connection:</strong> Strong communities invest in public parks, cultural events, and civic pride\u2014not just roads and factories\u2014because morale helps people cooperate during challenges."
    },
    stepwell: {
      id: "stepwell",
      tag: "Architecture \u2022 Sustainable Storage",
      title: "Stepwell (Pushkarani) Built!",
      plainEnglish: "<strong>What is a Stepwell?</strong> A Pushkarani is a geometric stepped stone water tank carved into the Deccan granite. People walked down the stone stairs to reach cool, clean water year-round.",
      whatToDo: "<strong>Effect:</strong> Your new Stepwell automatically stores extra water and shields its connected crop terrace from drying out whenever you lower the sluice gate or clear silt.",
      realWorld: "<strong>Real-World Connection:</strong> Today\u2019s water towers and underground cisterns work on the same principle as ancient stepwells\u2014storing water when it is plentiful so it is ready during droughts."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Aqueduct",
      definition: "A stone channel engineered to carry water from a river (like the Tungabhadra) across valleys to farms and city basins.",
      realWorld: "Real-world link: Modern municipal water mains and California/Roman aqueduct systems."
    },
    {
      term: "Sluice Gate",
      definition: "A sliding water gate at the river intake that controls how fast water enters the aqueduct network (Low, Balanced, or High).",
      realWorld: "Real-world link: Hydroelectric dam spillways and flood-control lock gates."
    },
    {
      term: "Silt",
      definition: "Fine mud, clay, and sand carried by river water that settles in channels and can clog flow if not cleared.",
      realWorld: "Real-world link: Dredging harbors and cleaning city stormwater culverts."
    },
    {
      term: "Stepwell (Pushkarani)",
      definition: "A symmetrical, stepped stone water reservoir that stores monsoon rainwater and keeps nearby terraces hydrated during dry spells.",
      realWorld: "Real-world link: Rainwater harvesting cisterns and urban water-storage towers."
    },
    {
      term: "Fortress Granary",
      definition: "A fortified upland stone storehouse that safeguards grain harvests and supplies for the capital and its cavalry horses.",
      realWorld: "Real-world link: National grain reserves and emergency food supply warehouses."
    },
    {
      term: "Diamond-Market Guild & Artisan Quarter",
      definition: "Organized workshops of skilled stonecutters, weavers, and gem merchants who turn raw imports into high-value trade goods.",
      realWorld: "Real-world link: Value-added manufacturing and local small-business districts."
    },
    {
      term: "Supply Chain & Temple Roads",
      definition: "The paved trade corridors linking coastal ports (importing Arabian horses & spices) to inland markets and fortresses.",
      realWorld: "Real-world link: Freight logistics networks that reroute trucks and ships around storms."
    },
    {
      term: "Monsoon",
      definition: "A predictable seasonal shift in wind that brings heavy rain across South India\u2014vital for farming, but risky for floods.",
      realWorld: "Real-world link: Seasonal climate forecasting and flood-risk planning."
    }
  ];

  // src/sim.ts
  var SEASON_ORDER = [
    { type: "dry", name: "Dry Harvest" },
    { type: "trade", name: "Trade Fair" },
    { type: "monsoon", name: "Monsoon Surge" },
    { type: "festival", name: "Festival Season" }
  ];
  var SEASON_DURATION_SEC = 22;
  var MAX_YEARS = 5;
  var LANDMARKS = {
    sluice: { x: 1030, y: 170 },
    port: { x: 270, y: 790 },
    guild: { x: 980, y: 740 },
    temple: { x: 1220, y: 620 },
    fortress: { x: 1710, y: 690 }
  };
  function createInitialAqueducts() {
    return [
      {
        id: "west",
        name: "West Terraces Aqueduct",
        points: [
          { x: 1030, y: 170 },
          { x: 790, y: 255 },
          { x: 560, y: 390 },
          { x: 410, y: 505 }
        ],
        silt: 12,
        overflowing: false,
        blocked: false,
        basinMoisture: 78,
        linkedTerraceId: "west",
        linkedStepwellId: "stepwell_west"
      },
      {
        id: "central",
        name: "Royal Basin Aqueduct",
        points: [
          { x: 1030, y: 170 },
          { x: 1065, y: 325 },
          { x: 1015, y: 455 },
          { x: 895, y: 575 }
        ],
        silt: 18,
        overflowing: false,
        blocked: false,
        basinMoisture: 82,
        linkedTerraceId: "central",
        linkedStepwellId: "stepwell_central"
      },
      {
        id: "east",
        name: "Upland Granary Aqueduct",
        points: [
          { x: 1030, y: 170 },
          { x: 1300, y: 235 },
          { x: 1475, y: 355 },
          { x: 1540, y: 500 }
        ],
        silt: 10,
        overflowing: false,
        blocked: false,
        basinMoisture: 76,
        linkedTerraceId: "east",
        linkedStepwellId: "stepwell_east"
      }
    ];
  }
  function createInitialTerraces() {
    return [
      { id: "west", name: "West Valley Terraces", x: 400, y: 525, withered: false, health: 85 },
      { id: "central", name: "Royal Rice Terraces", x: 890, y: 590, withered: false, health: 90 },
      { id: "east", name: "East Hillside Terraces", x: 1545, y: 520, withered: false, health: 84 }
    ];
  }
  function createInitialSites() {
    return [
      {
        id: "stepwell_west",
        name: "West Stepwell",
        kind: "stepwell",
        x: 560,
        y: 415,
        level: 0,
        maxLevel: 2,
        baseCost: 45,
        linkedAqueduct: "west",
        description: "Carved granite water tank that stores surplus flow and protects the West Valley Terraces from drying out.",
        realWorldNote: "Works like a modern water tower or rainwater cistern\u2014buffering supply during shortages."
      },
      {
        id: "stepwell_central",
        name: "Royal Pushkarani Stepwell",
        kind: "stepwell",
        x: 1090,
        y: 420,
        level: 0,
        maxLevel: 2,
        baseCost: 45,
        linkedAqueduct: "central",
        description: "Central stepped stone reservoir protecting the Royal Rice Terraces and supplying clean city water.",
        realWorldNote: "Hampi\u2019s real Pushkaranis were fed by stone aqueducts from the Tungabhadra River."
      },
      {
        id: "stepwell_east",
        name: "Upland Stepwell",
        kind: "stepwell",
        x: 1390,
        y: 345,
        level: 0,
        maxLevel: 2,
        baseCost: 45,
        linkedAqueduct: "east",
        description: "Highland stone tank keeping the East Hillside Terraces green near the Fortress Granary.",
        realWorldNote: "Gravity-fed upland storage reduces energy needed to irrigate sloped farms."
      },
      {
        id: "artisan_south",
        name: "South Artisan Quarter",
        kind: "artisan",
        x: 715,
        y: 785,
        level: 0,
        maxLevel: 2,
        baseCost: 55,
        description: "Stonecutters, weavers, and spice packers who add extra Gold value to every passing caravan.",
        realWorldNote: "Value-added craft districts turn raw imports into higher-income local goods."
      },
      {
        id: "guild_main",
        name: "Diamond-Market Guild",
        kind: "guild",
        x: 980,
        y: 740,
        level: 1,
        maxLevel: 3,
        baseCost: 65,
        description: "Famous Vijayanagara gem and trade guild. Upgrading increases Gold earned from every caravan.",
        realWorldNote: "Trade guilds set quality standards and connect coastal importers with inland buyers."
      },
      {
        id: "temple_hub",
        name: "Royal Temple Pavilion",
        kind: "temple",
        x: 1220,
        y: 620,
        level: 1,
        maxLevel: 2,
        baseCost: 60,
        description: "Sacred gopuram hub along the North Temple Road. Upgrading boosts passive Morale and festival rewards.",
        realWorldNote: "Civic centers and cultural landmarks anchor public life and trade routes."
      },
      {
        id: "fortress_granary",
        name: "Upland Fortress Granary",
        kind: "fortress",
        x: 1710,
        y: 690,
        level: 1,
        maxLevel: 3,
        baseCost: 70,
        description: "Boulder-ringed royal stronghold storing Grain and Arabian horses. Upgrading adds major Charter Prosperity!",
        realWorldNote: "Strategic reserves protect cities from famines and stabilize food prices."
      }
    ];
  }
  function createInitialRoads() {
    return {
      north: {
        id: "north",
        name: "North Royal Temple Road",
        points: [
          { x: 270, y: 790 },
          { x: 520, y: 675 },
          { x: 775, y: 675 },
          { x: 980, y: 740 },
          { x: 1220, y: 620 },
          { x: 1475, y: 635 },
          { x: 1710, y: 690 }
        ],
        paved: false,
        disrupted: false,
        disruptTimer: 0
      },
      south: {
        id: "south",
        name: "South Canyon Temple Road",
        points: [
          { x: 270, y: 790 },
          { x: 520, y: 865 },
          { x: 745, y: 830 },
          { x: 980, y: 740 },
          { x: 1265, y: 825 },
          { x: 1515, y: 810 },
          { x: 1710, y: 690 }
        ],
        paved: false,
        disrupted: false,
        disruptTimer: 0
      }
    };
  }
  var HampiSimulation = class extends eventemitter3_default {
    screen = "title";
    paused = false;
    endlessMode = false;
    year = 1;
    seasonIndex = 0;
    seasonTimer = 0;
    gold = 135;
    grain = 85;
    horses = 4;
    morale = 82;
    prosperity = 14;
    score = 0;
    caravansDelivered = 0;
    festivalsHosted = 0;
    siltClearedCount = 0;
    sluiceLevel = "balanced";
    activeRoute = "north";
    aqueducts = createInitialAqueducts();
    terraces = createInitialTerraces();
    sites = createInitialSites();
    roads = createInitialRoads();
    caravans = [];
    nextCaravanId = 1;
    autoCaravanTimer = 4;
    harvestTickTimer = 0;
    roadEventCooldown = 26;
    processionBoostTimer = 0;
    festivalFxTimer = 0;
    endReason = "";
    tutorialActive = false;
    tutorialStepIndex = 0;
    seenConcepts = /* @__PURE__ */ new Set();
    activeConcept = null;
    activeAlert = null;
    constructor() {
      super();
      this.spawnCaravan(true);
    }
    startNewGame(withTutorial = true) {
      this.screen = "playing";
      this.paused = false;
      this.endlessMode = false;
      this.year = 1;
      this.seasonIndex = 0;
      this.seasonTimer = 0;
      this.gold = 135;
      this.grain = 85;
      this.horses = 4;
      this.morale = 82;
      this.prosperity = 14;
      this.score = 140;
      this.caravansDelivered = 0;
      this.festivalsHosted = 0;
      this.siltClearedCount = 0;
      this.sluiceLevel = "balanced";
      this.activeRoute = "north";
      this.aqueducts = createInitialAqueducts();
      this.terraces = createInitialTerraces();
      this.sites = createInitialSites();
      this.roads = createInitialRoads();
      this.caravans = [];
      this.nextCaravanId = 1;
      this.autoCaravanTimer = 5;
      this.harvestTickTimer = 0;
      this.roadEventCooldown = 28;
      this.processionBoostTimer = 0;
      this.festivalFxTimer = 0;
      this.endReason = "";
      this.seenConcepts.clear();
      this.activeConcept = null;
      this.activeAlert = null;
      this.tutorialActive = withTutorial;
      this.tutorialStepIndex = 0;
      this.spawnCaravan(true);
      this.emitChange();
      if (withTutorial && TUTORIAL_STEPS[0]?.focusTarget) {
        this.emit("focus", TUTORIAL_STEPS[0].focusTarget);
      }
    }
    getSnapshot() {
      const seasonInfo = SEASON_ORDER[this.seasonIndex];
      return {
        screen: this.screen,
        paused: this.paused,
        endlessMode: this.endlessMode,
        year: this.year,
        seasonIndex: this.seasonIndex,
        season: seasonInfo.type,
        seasonName: seasonInfo.name,
        seasonProgress: Math.min(1, this.seasonTimer / SEASON_DURATION_SEC),
        gold: Math.floor(this.gold),
        grain: Math.floor(this.grain),
        horses: this.horses,
        morale: Math.round(this.morale),
        prosperity: Math.round(this.prosperity),
        score: Math.round(this.score),
        caravansDelivered: this.caravansDelivered,
        festivalsHosted: this.festivalsHosted,
        siltClearedCount: this.siltClearedCount,
        sluiceLevel: this.sluiceLevel,
        activeRoute: this.activeRoute,
        aqueducts: this.aqueducts.map((a) => ({ ...a })),
        terraces: this.terraces.map((t) => ({ ...t })),
        sites: this.sites.map((s) => ({ ...s })),
        roads: {
          north: { ...this.roads.north },
          south: { ...this.roads.south }
        },
        caravans: this.caravans.map((c) => ({ ...c })),
        tutorialActive: this.tutorialActive,
        tutorialStepIndex: this.tutorialStepIndex,
        activeConcept: this.activeConcept,
        activeAlert: this.activeAlert,
        festivalFxTimer: this.festivalFxTimer,
        endReason: this.endReason
      };
    }
    setPaused(p) {
      this.paused = p;
      this.emitChange();
    }
    togglePause() {
      if (this.screen !== "playing") return;
      this.paused = !this.paused;
      this.emit("sfx", "click");
      this.emitChange();
    }
    advanceTutorial() {
      if (!this.tutorialActive) return;
      this.emit("sfx", "click");
      if (this.tutorialStepIndex < TUTORIAL_STEPS.length - 1) {
        this.tutorialStepIndex++;
        const step = TUTORIAL_STEPS[this.tutorialStepIndex];
        if (step.focusTarget) this.emit("focus", step.focusTarget);
      } else {
        this.tutorialActive = false;
      }
      this.emitChange();
    }
    skipTutorial() {
      this.tutorialActive = false;
      this.emit("sfx", "click");
      this.emitChange();
    }
    dismissConcept() {
      this.activeConcept = null;
      this.emit("sfx", "click");
      this.emitChange();
    }
    continueEndless() {
      this.endlessMode = true;
      this.screen = "playing";
      this.paused = false;
      this.emit("sfx", "click");
      this.emitChange();
    }
    setSluiceLevel(level) {
      if (this.sluiceLevel === level) return;
      this.sluiceLevel = level;
      this.emit("sfx", "water_flow");
      this.emitFloat(LANDMARKS.sluice.x, LANDMARKS.sluice.y - 24, `Sluice: ${level.toUpperCase()}`, "#7dd3fc");
      if (level === "low") {
        for (const aq of this.aqueducts) {
          aq.overflowing = false;
        }
      }
      this.updateAlertBanner();
      this.emitChange();
    }
    setActiveRoute(routeId) {
      this.activeRoute = routeId;
      this.emit("sfx", "click");
      const targetRoad = this.roads[routeId];
      if (!targetRoad.disrupted) {
        for (const c of this.caravans) {
          if (c.stalled) {
            c.routeId = routeId;
            c.stalled = false;
          }
        }
      }
      const mid = targetRoad.points[3];
      this.emitFloat(mid.x, mid.y - 36, `Route: ${routeId === "north" ? "North" : "South"} Road`, "#fde68a");
      this.updateAlertBanner();
      this.emitChange();
    }
    clearSilt(aqueductId) {
      const aq = this.aqueducts.find((a) => a.id === aqueductId);
      if (!aq) return false;
      const cost = 15;
      if (aq.silt < 15 && !aq.blocked) return false;
      if (this.gold < cost) {
        this.emitFloat(aq.points[2].x, aq.points[2].y, "Need 15 Gold", "#f87171");
        this.emit("sfx", "alert");
        return false;
      }
      this.gold -= cost;
      aq.silt = 0;
      aq.blocked = false;
      aq.overflowing = false;
      aq.basinMoisture = Math.min(100, aq.basinMoisture + 22);
      this.siltClearedCount++;
      this.score += 35;
      this.emit("sfx", "silt_clear");
      this.emitFloat(aq.points[2].x, aq.points[2].y - 20, "Silt Cleared! -15g", "#38bdf8");
      this.updateAlertBanner();
      this.emitChange();
      return true;
    }
    paveRoad(routeId) {
      const road = this.roads[routeId];
      if (!road || road.paved) return false;
      const cost = 40;
      if (this.gold < cost) {
        this.emitFloat(road.points[2].x, road.points[2].y, "Need 40 Gold", "#f87171");
        this.emit("sfx", "alert");
        return false;
      }
      this.gold -= cost;
      road.paved = true;
      road.disrupted = false;
      this.addProsperity(7);
      this.score += 90;
      this.emit("sfx", "build");
      this.emitFloat(road.points[2].x, road.points[2].y - 24, "Granite Road Paved! +7%", "#fbbf24");
      this.updateAlertBanner();
      this.emitChange();
      return true;
    }
    getSiteUpgradeCost(site) {
      return site.baseCost + site.level * 25;
    }
    buildOrUpgradeSite(siteId) {
      const site = this.sites.find((s) => s.id === siteId);
      if (!site || site.level >= site.maxLevel) return false;
      const cost = this.getSiteUpgradeCost(site);
      if (this.gold < cost) {
        this.emitFloat(site.x, site.y - 30, `Need ${cost} Gold`, "#f87171");
        this.emit("sfx", "alert");
        return false;
      }
      this.gold -= cost;
      site.level += 1;
      const prosperityGain = site.kind === "fortress" ? 11 : site.kind === "stepwell" ? 7 : 8;
      this.addProsperity(prosperityGain);
      this.score += 110;
      this.emit("sfx", "build");
      this.emitFloat(site.x, site.y - 40, `${site.name} Lv.${site.level}! +${prosperityGain}%`, "#34d399");
      if (site.kind === "stepwell") {
        if (site.linkedAqueduct) {
          const aq = this.aqueducts.find((a) => a.id === site.linkedAqueduct);
          if (aq) aq.basinMoisture = Math.min(100, aq.basinMoisture + 35);
          const ter = this.terraces.find((t) => t.id === site.linkedAqueduct);
          if (ter && ter.withered) {
            ter.withered = false;
            ter.health = 75;
          }
        }
        this.triggerConcept("stepwell");
      }
      this.updateAlertBanner();
      this.emitChange();
      return true;
    }
    dispatchCaravan() {
      const cost = 20;
      if (this.gold < cost) {
        this.emitFloat(LANDMARKS.port.x, LANDMARKS.port.y - 30, "Need 20 Gold", "#f87171");
        this.emit("sfx", "alert");
        return false;
      }
      if (this.caravans.length >= 4) {
        this.emitFloat(LANDMARKS.port.x, LANDMARKS.port.y - 30, "Roads Busy (Max 4)", "#fde68a");
        return false;
      }
      this.gold -= cost;
      this.spawnCaravan(false);
      this.emit("sfx", "caravan");
      this.emitFloat(LANDMARKS.port.x, LANDMARKS.port.y - 36, "Caravan Dispatched!", "#fbbf24");
      this.emitChange();
      return true;
    }
    hostFestival(kind) {
      if (kind === "jubilee") {
        if (this.grain < 35 || this.gold < 25) {
          this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 36, "Need 35 Grain & 25 Gold", "#f87171");
          this.emit("sfx", "alert");
          return false;
        }
        this.grain -= 35;
        this.gold -= 25;
        this.morale = Math.min(100, this.morale + 24);
        this.addProsperity(6);
        for (const ter of this.terraces) {
          ter.withered = false;
          ter.health = Math.max(ter.health, 82);
        }
        for (const aq of this.aqueducts) {
          aq.basinMoisture = Math.max(aq.basinMoisture, 78);
        }
        this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 45, "Harvest Jubilee! +24 Morale & Revived Crops!", "#34d399");
      } else {
        if (this.gold < 45) {
          this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 36, "Need 45 Gold", "#f87171");
          this.emit("sfx", "alert");
          return false;
        }
        this.gold -= 45;
        this.morale = Math.min(100, this.morale + 20);
        this.processionBoostTimer = 18;
        this.addProsperity(5);
        this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 45, "Temple Procession! +20 Morale & Trade Boost!", "#7dd3fc");
      }
      const temple = this.sites.find((s) => s.id === "temple_hub");
      if (temple && temple.level >= 2) {
        this.morale = Math.min(100, this.morale + 6);
      }
      this.festivalsHosted++;
      this.festivalFxTimer = 4.5;
      this.score += 130;
      this.emit("sfx", "festival");
      this.triggerConcept("festival");
      this.updateAlertBanner();
      this.emitChange();
      return true;
    }
    spawnCaravan(free) {
      const cargos = ["horses", "spices", "diamonds"];
      const cargo = cargos[this.nextCaravanId % cargos.length];
      const guild = this.sites.find((s) => s.id === "guild_main");
      const artisan = this.sites.find((s) => s.id === "artisan_south");
      const baseVal = 32 + ((guild?.level ?? 1) - 1) * 14 + (artisan?.level ?? 0) * 10;
      this.caravans.push({
        id: this.nextCaravanId++,
        routeId: this.activeRoute,
        progress: 0,
        speed: free ? 0.055 : 0.068,
        cargo,
        goldValue: baseVal,
        stalled: false
      });
    }
    step(dtSeconds) {
      const dt = Math.min(Math.max(dtSeconds, 0), 0.25);
      if (dt <= 0) return;
      if (this.screen === "title") {
        for (const c of this.caravans) {
          c.progress += c.speed * dt * 0.7;
          if (c.progress >= 1) c.progress = 0;
        }
        return;
      }
      if (this.screen !== "playing" || this.paused || this.activeConcept !== null || this.tutorialActive) {
        return;
      }
      if (this.festivalFxTimer > 0) {
        this.festivalFxTimer = Math.max(0, this.festivalFxTimer - dt);
      }
      if (this.processionBoostTimer > 0) {
        this.processionBoostTimer = Math.max(0, this.processionBoostTimer - dt);
      }
      const currentSeason = SEASON_ORDER[this.seasonIndex].type;
      this.seasonTimer += dt;
      if (this.seasonTimer >= SEASON_DURATION_SEC) {
        this.seasonTimer -= SEASON_DURATION_SEC;
        this.seasonIndex = (this.seasonIndex + 1) % SEASON_ORDER.length;
        if (this.seasonIndex === 0) {
          this.year++;
          if (!this.endlessMode && this.year > MAX_YEARS) {
            this.triggerGameOver(
              "Five years have passed before Hampi reached 100% Royal Charter Prosperity. Try upgrading Stepwells, the Diamond Guild, and the Upland Fortress earlier!"
            );
            return;
          }
        }
        const nextSeason = SEASON_ORDER[this.seasonIndex].type;
        if (nextSeason === "monsoon") {
          this.emit("sfx", "alert");
          this.triggerConcept("monsoon");
        } else if (nextSeason === "festival") {
          this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 30, "Festival Season! Trade & Morale Bonus", "#fbbf24");
        }
      }
      const isMonsoon = currentSeason === "monsoon";
      const isDry = currentSeason === "dry";
      for (const aq of this.aqueducts) {
        const stepwell = this.sites.find((s) => s.id === aq.linkedStepwellId);
        const stepwellLv = stepwell?.level ?? 0;
        let siltRate = this.sluiceLevel === "high" ? 3.2 : this.sluiceLevel === "balanced" ? 1.85 : 0.8;
        if (isMonsoon) siltRate += 1.3;
        if (stepwellLv > 0) siltRate *= 0.82;
        aq.silt = Math.min(100, aq.silt + siltRate * dt);
        if (aq.silt >= 70 && !aq.blocked) {
          aq.blocked = true;
          this.emit("sfx", "alert");
          this.triggerConcept("silt");
        }
        const shouldOverflow = isMonsoon && (this.sluiceLevel === "high" && aq.silt >= 25 || this.sluiceLevel === "balanced" && aq.silt >= 55);
        if (shouldOverflow && !aq.overflowing) {
          aq.overflowing = true;
          this.emit("sfx", "alert");
          this.triggerConcept("monsoon");
        } else if (!isMonsoon && aq.overflowing) {
          aq.overflowing = false;
        }
        let moistureDelta = 0;
        if (aq.blocked) {
          moistureDelta = stepwellLv >= 2 ? -1.4 : stepwellLv === 1 ? -2.8 : -6.2;
        } else if (this.sluiceLevel === "low") {
          moistureDelta = isMonsoon ? 3 : stepwellLv > 0 ? -0.6 : -2.6;
        } else if (this.sluiceLevel === "balanced") {
          moistureDelta = isDry ? stepwellLv > 0 ? 1.8 : 0.6 : 2.6;
        } else {
          moistureDelta = 4.6;
        }
        if (aq.overflowing) {
          this.morale = Math.max(0, this.morale - 1.3 * dt);
        }
        aq.basinMoisture = Math.max(0, Math.min(100, aq.basinMoisture + moistureDelta * dt));
        const ter = this.terraces.find((t) => t.id === aq.linkedTerraceId);
        if (ter) {
          if (aq.basinMoisture < 25) {
            ter.health = Math.max(0, ter.health - 7.5 * dt);
            if (ter.health <= 30 && !ter.withered) {
              ter.withered = true;
              this.emit("sfx", "alert");
              this.triggerConcept("withered");
            }
          } else if (aq.basinMoisture > 55) {
            ter.health = Math.min(100, ter.health + 4.5 * dt);
            if (ter.withered && ter.health >= 72) {
              ter.withered = false;
            }
          }
        }
      }
      this.harvestTickTimer += dt;
      if (this.harvestTickTimer >= 3) {
        this.harvestTickTimer -= 3;
        const healthyCount = this.terraces.filter((t) => !t.withered).length;
        const witheredCount = this.terraces.length - healthyCount;
        const fortress = this.sites.find((s) => s.id === "fortress_granary");
        const temple = this.sites.find((s) => s.id === "temple_hub");
        const grainProduced = healthyCount * (isDry ? 3.2 : 4.2) + (fortress ? fortress.level * 1.2 : 0);
        const cityConsumption = 4.5;
        this.grain = Math.max(0, Math.min(300, this.grain + grainProduced - cityConsumption));
        let moraleDelta = 0;
        if (witheredCount > 0) moraleDelta -= witheredCount * 2.2;
        else moraleDelta += 0.6;
        if (this.grain < 20) moraleDelta -= 3.2;
        if (temple && temple.level >= 2) moraleDelta += 0.8;
        if (currentSeason === "festival") moraleDelta += 1;
        this.morale = Math.max(0, Math.min(100, this.morale + moraleDelta));
        if (witheredCount === 0 && this.morale >= 75) {
          this.addProsperity(0.6);
        }
      }
      this.roadEventCooldown -= dt;
      if (this.roadEventCooldown <= 0) {
        this.roadEventCooldown = isMonsoon ? 24 : 34;
        const targetRoad = this.roads[this.activeRoute];
        if (!targetRoad.disrupted && !targetRoad.paved) {
          targetRoad.disrupted = true;
          targetRoad.disruptTimer = 18;
          this.emit("sfx", "alert");
          this.triggerConcept("reroute");
        } else if (!targetRoad.disrupted && targetRoad.paved && isMonsoon) {
          targetRoad.disrupted = true;
          targetRoad.disruptTimer = 10;
          this.emit("sfx", "alert");
          this.triggerConcept("reroute");
        }
      }
      for (const rId of ["north", "south"]) {
        const road = this.roads[rId];
        if (road.disrupted) {
          road.disruptTimer -= dt;
          if (road.disruptTimer <= 0) {
            road.disrupted = false;
            road.disruptTimer = 0;
          }
        }
      }
      this.autoCaravanTimer -= dt;
      if (this.autoCaravanTimer <= 0) {
        this.autoCaravanTimer = currentSeason === "trade" ? 11 : 15;
        if (this.caravans.length < 3) {
          this.spawnCaravan(true);
        }
      }
      for (let i = this.caravans.length - 1; i >= 0; i--) {
        const c = this.caravans[i];
        const road = this.roads[c.routeId];
        if (road.disrupted) {
          c.stalled = true;
          continue;
        }
        c.stalled = false;
        const speedMult = (road.paved ? 1.4 : 1) * (this.processionBoostTimer > 0 ? 1.3 : 1);
        c.progress += c.speed * speedMult * dt;
        if (c.progress >= 1) {
          const boost = this.processionBoostTimer > 0 ? 1.3 : 1;
          const earnedGold = Math.round(c.goldValue * boost);
          this.gold += earnedGold;
          this.horses += 1;
          this.grain = Math.min(300, this.grain + 8);
          this.caravansDelivered++;
          this.addProsperity(3.2);
          this.score += 65 + earnedGold;
          this.emit("sfx", "caravan");
          this.emitFloat(
            LANDMARKS.fortress.x,
            LANDMARKS.fortress.y - 45,
            `+${earnedGold}g  +1 Horse`,
            "#fbbf24"
          );
          this.caravans.splice(i, 1);
        }
      }
      if (this.morale <= 0) {
        this.triggerGameOver(
          "Civic Morale fell to 0%. Keep aqueducts flowing, build Stepwells, and host Harvest Jubilees whenever terraces dry out!"
        );
        return;
      }
      if (this.grain <= 0 && this.gold < 15) {
        this.triggerGameOver(
          "The Upland Fortress Granary ran out of Grain with no Gold left to clear channels. Balance water flow and keep caravans delivering!"
        );
        return;
      }
      this.updateAlertBanner();
      this.emitChange();
    }
    addProsperity(amount) {
      this.prosperity = Math.min(100, this.prosperity + amount);
      if (!this.endlessMode && this.prosperity >= 100 && this.screen === "playing") {
        this.screen = "victory";
        this.score += 500 + Math.round(this.morale * 5);
        this.endReason = "Hampi has blossomed into the jewel of the Deccan! Your river aqueducts, granite stepwells, and rerouted Arabian horse caravans fulfilled the Royal Charter.";
        this.emit("sfx", "victory");
        this.emitChange();
      }
    }
    triggerGameOver(reason) {
      this.screen = "gameover";
      this.endReason = reason;
      this.emit("sfx", "alert");
      this.emitChange();
    }
    triggerConcept(id) {
      if (this.seenConcepts.has(id) || this.tutorialActive) return;
      this.seenConcepts.add(id);
      this.activeConcept = id;
      this.emit("concept", id);
      this.emitChange();
    }
    updateAlertBanner() {
      const blockedAq = this.aqueducts.find((a) => a.blocked);
      const overflowAq = this.aqueducts.find((a) => a.overflowing);
      const disruptedRoad = this.roads[this.activeRoute].disrupted ? this.roads[this.activeRoute] : null;
      const withered = this.terraces.find((t) => t.withered);
      if (overflowAq) {
        this.activeAlert = {
          text: `\u{1F30A} Monsoon Overflow in ${overflowAq.name}! Lower Sluice Flow to LOW to stop flood damage.`,
          severity: "warn"
        };
      } else if (blockedAq) {
        this.activeAlert = {
          text: `\u{1F4A7} Silt Blocked ${blockedAq.name}! Tap the pulsing blue channel to Clear Silt (15 Gold).`,
          severity: "warn"
        };
      } else if (disruptedRoad) {
        const alt = this.activeRoute === "north" ? "South Road" : "North Road";
        this.activeAlert = {
          text: `\u{1F6E4} ${disruptedRoad.name} is disrupted! Switch Trade Route to ${alt} to keep caravans moving.`,
          severity: "warn"
        };
      } else if (withered) {
        this.activeAlert = {
          text: `\u{1F33E} ${withered.name} withered from a dry basin! Restore water or host a Harvest Jubilee.`,
          severity: "warn"
        };
      } else if (SEASON_ORDER[this.seasonIndex].type === "monsoon") {
        this.activeAlert = {
          text: `\u{1F327} Monsoon Surge active \u2014 keep Sluice Flow on LOW to prevent aqueduct overflow.`,
          severity: "info"
        };
      } else {
        this.activeAlert = null;
      }
    }
    emitFloat(x, y, text, color) {
      this.emit("floatText", { x, y, text, color });
    }
    emitChange() {
      this.emit("change", this.getSnapshot());
    }
  };
  function samplePolyline(points, t) {
    if (points.length === 0) return { x: 0, y: 0 };
    if (points.length === 1) return points[0];
    const clamped = Math.max(0, Math.min(1, t));
    const segLengths = [];
    let total = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const dx = points[i + 1].x - points[i].x;
      const dy = points[i + 1].y - points[i].y;
      const len = Math.hypot(dx, dy);
      segLengths.push(len);
      total += len;
    }
    let target = clamped * total;
    for (let i = 0; i < segLengths.length; i++) {
      if (target <= segLengths[i] || i === segLengths.length - 1) {
        const localT = segLengths[i] > 0 ? target / segLengths[i] : 0;
        return {
          x: points[i].x + (points[i + 1].x - points[i].x) * localT,
          y: points[i].y + (points[i + 1].y - points[i].y) * localT
        };
      }
      target -= segLengths[i];
    }
    return points[points.length - 1];
  }

  // src/scenes/MapScene.ts
  var WORLD_W = 2048;
  var WORLD_H = 1024;
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onSelect;
    waterGfx;
    roadGfx;
    fxGfx;
    siteVisuals = /* @__PURE__ */ new Map();
    terraceVisuals = /* @__PURE__ */ new Map();
    caravanSprites = /* @__PURE__ */ new Map();
    aqueductBadges = /* @__PURE__ */ new Map();
    roadBadges = /* @__PURE__ */ new Map();
    flowAnimTime = 0;
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    boundResize;
    boundFloatText;
    boundFocus;
    constructor() {
      super({ key: "MapScene" });
    }
    bindController(sim, onSelect) {
      this.sim = sim;
      this.onSelect = onSelect;
    }
    preload() {
      this.load.image("hampi_map", "assets/backgrounds/hampi_plateau_map.png");
      this.load.image("fortress_granary", "assets/sprites/fortress_granary.png");
      this.load.image("stepwell", "assets/sprites/stepwell.png");
      this.load.image("artisan_guild", "assets/sprites/artisan_guild.png");
      this.load.image("temple_pavilion", "assets/sprites/temple_pavilion.png");
      this.load.image("coastal_port", "assets/sprites/coastal_port.png");
      this.load.image("caravan_token", "assets/sprites/caravan_token.png");
      this.load.spritesheet("crop_terrace", "assets/sprites/crop_terrace_states_2x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.siteVisuals.clear();
      this.terraceVisuals.clear();
      this.caravanSprites.clear();
      this.aqueductBadges.clear();
      this.roadBadges.clear();
      this.flowAnimTime = 0;
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      this.add.image(WORLD_W / 2, WORLD_H / 2, "hampi_map").setDepth(0);
      this.roadGfx = this.add.graphics().setDepth(2);
      this.waterGfx = this.add.graphics().setDepth(4);
      this.fxGfx = this.add.graphics().setDepth(40);
      const snap = this.sim.getSnapshot();
      const portImg = this.add.image(LANDMARKS.port.x, LANDMARKS.port.y, "coastal_port").setScale(0.68).setDepth(14).setInteractive({ useHandCursor: true });
      portImg.on("pointerup", (pointer) => {
        if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: "port" });
      });
      this.createMapLabel(LANDMARKS.port.x, LANDMARKS.port.y + 62, "Coastal Port", 15);
      const sluiceBtn = this.add.text(LANDMARKS.sluice.x, LANDMARKS.sluice.y, "\u{1F30A} River Sluice Gate", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "15px",
        color: "#e0f2fe",
        backgroundColor: "#0c4a6e",
        padding: { x: 10, y: 5 }
      }).setOrigin(0.5).setDepth(25).setInteractive({ useHandCursor: true });
      sluiceBtn.on("pointerup", (pointer) => {
        if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: "sluice" });
      });
      for (const ter of snap.terraces) {
        const sp = this.add.sprite(ter.x, ter.y, "crop_terrace", ter.withered ? 1 : 0).setScale(0.62).setDepth(10).setInteractive({ useHandCursor: true });
        sp.on("pointerup", (pointer) => {
          if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: "aqueduct", id: ter.id });
        });
        const lbl = this.createMapLabel(ter.x, ter.y + 56, ter.name, 11);
        this.terraceVisuals.set(ter.id, { id: ter.id, sprite: sp, label: lbl });
      }
      for (const site of snap.sites) {
        const texKey = site.kind === "stepwell" ? "stepwell" : site.kind === "fortress" ? "fortress_granary" : site.kind === "temple" ? "temple_pavilion" : "artisan_guild";
        const scale = site.kind === "fortress" ? 0.78 : site.kind === "temple" ? 0.64 : site.kind === "guild" ? 0.66 : 0.56;
        const basePlate = this.add.circle(site.x, site.y + 12, 42, 16039497, 0.24).setStrokeStyle(3, 16639626, 0.9).setDepth(11).setInteractive({ useHandCursor: true });
        const sp = this.add.image(site.x, site.y, texKey).setScale(scale).setDepth(14).setInteractive({ useHandCursor: true });
        const onTapSite = (pointer) => {
          if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: "site", id: site.id });
        };
        basePlate.on("pointerup", onTapSite);
        sp.on("pointerup", onTapSite);
        const lbl = this.createMapLabel(site.x, site.y + 56, site.name, 15);
        const badge = this.add.text(site.x, site.y - 44, "", {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "13px",
          color: "#fffbeb",
          backgroundColor: "#b45309",
          padding: { x: 7, y: 3 }
        }).setOrigin(0.5).setDepth(24).setInteractive({ useHandCursor: true });
        badge.on("pointerup", onTapSite);
        this.siteVisuals.set(site.id, { id: site.id, basePlate, sprite: sp, label: lbl, badge });
      }
      for (const aq of snap.aqueducts) {
        const mid = samplePolyline(aq.points, 0.52);
        const badge = this.add.text(mid.x, mid.y - 26, "", {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "14px",
          color: "#f0f9ff",
          backgroundColor: "#0369a1",
          padding: { x: 8, y: 4 }
        }).setOrigin(0.5).setDepth(28).setVisible(false).setInteractive({ useHandCursor: true });
        badge.on("pointerup", (pointer) => {
          if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: "aqueduct", id: aq.id });
        });
        this.aqueductBadges.set(aq.id, badge);
      }
      for (const rId of ["north", "south"]) {
        const road = snap.roads[rId];
        const pt = samplePolyline(road.points, 0.28);
        const badge = this.add.text(pt.x, pt.y - 24, "", {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "13px",
          color: "#fff7ed",
          backgroundColor: "#9a3412",
          padding: { x: 8, y: 4 }
        }).setOrigin(0.5).setDepth(27).setVisible(false).setInteractive({ useHandCursor: true });
        badge.on("pointerup", (pointer) => {
          if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: "road", id: rId });
        });
        this.roadBadges.set(rId, badge);
      }
      const cam = this.cameras.main;
      cam.setBounds(0, 0, WORLD_W, WORLD_H);
      this.fitCamera(this.scale.width, this.scale.height);
      this.input.on("pointerdown", (pointer) => {
        this.isDragging = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartX = cam.scrollX;
        this.camStartY = cam.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!pointer.isDown) return;
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 8) {
          this.isDragging = true;
          cam.scrollX = this.camStartX - dx / cam.zoom;
          cam.scrollY = this.camStartY - dy / cam.zoom;
        }
      });
      this.input.on("wheel", (_pointer, _objs, _dx, dy) => {
        const minZoom = this.getMinZoom(this.scale.width, this.scale.height);
        const nextZoom = import_phaser.default.Math.Clamp(cam.zoom - dy * 8e-4, minZoom, 1.45);
        cam.setZoom(nextZoom);
      });
      this.boundResize = (gameSize) => {
        this.fitCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.boundResize);
      this.boundFloatText = (ev) => this.spawnFloatingText(ev);
      this.boundFocus = (pt) => {
        cam.pan(pt.x, pt.y, 450, "Sine.easeInOut");
      };
      this.sim.on("floatText", this.boundFloatText);
      this.sim.on("focus", this.boundFocus);
      this.events.once("shutdown", () => {
        if (this.boundResize) this.scale.off("resize", this.boundResize);
        if (this.boundFloatText) this.sim.off("floatText", this.boundFloatText);
        if (this.boundFocus) this.sim.off("focus", this.boundFocus);
      });
    }
    canSelectFromPointer(pointer) {
      if (this.isDragging) return false;
      const snap = this.sim.getSnapshot();
      if (snap.screen !== "playing" || snap.activeConcept !== null) return false;
      const domEvent = pointer.event;
      if (domEvent && domEvent.target && domEvent.target !== this.game.canvas) {
        return false;
      }
      return true;
    }
    getMinZoom(viewW, viewH) {
      return Math.max(viewW / WORLD_W, viewH / WORLD_H);
    }
    fitCamera(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam) return;
      const coverZoom = this.getMinZoom(viewW, viewH);
      const fitZoom = Math.min(viewW / WORLD_W, viewH / WORLD_H);
      const zoom = viewW >= viewH ? Math.max(coverZoom, fitZoom) : Math.max(coverZoom * 0.98, 0.72);
      cam.setZoom(zoom);
      cam.centerOn(1010, 560);
    }
    createMapLabel(x, y, text, depth) {
      return this.add.text(x, y, text, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "13px",
        color: "#fdf6e9",
        backgroundColor: "rgba(34, 21, 12, 0.82)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5).setDepth(depth);
    }
    spawnFloatingText(ev) {
      const txt = this.add.text(ev.x, ev.y, ev.text, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "16px",
        fontStyle: "bold",
        color: ev.color,
        stroke: "#1c1008",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(50);
      this.tweens.add({
        targets: txt,
        y: ev.y - 46,
        alpha: 0,
        duration: 1400,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.sim.step(dt);
      this.flowAnimTime += dt;
      const snap = this.sim.getSnapshot();
      this.renderRoads(snap);
      this.renderAqueducts(snap);
      this.renderSitesAndTerraces(snap);
      this.renderCaravans(snap);
      this.renderAtmosphereFx(snap);
    }
    renderRoads(snap) {
      const g = this.roadGfx;
      g.clear();
      for (const rId of ["north", "south"]) {
        const road = snap.roads[rId];
        const isSelected = snap.activeRoute === rId;
        g.lineStyle(road.paved ? 16 : 12, road.disrupted ? 10033947 : 6044964, 0.85);
        this.strokePolyline(g, road.points);
        const innerColor = road.disrupted ? 16347926 : road.paved ? 15980451 : isSelected ? 14069880 : 11569752;
        g.lineStyle(road.paved ? 10 : 6, innerColor, isSelected ? 0.95 : 0.6);
        this.strokePolyline(g, road.points);
        if (isSelected && !road.disrupted) {
          g.fillStyle(16707722, 0.9);
          const dotCount = 12;
          const speed = road.paved ? 0.16 : 0.11;
          for (let i = 0; i < dotCount; i++) {
            const t = (i / dotCount + this.flowAnimTime * speed) % 1;
            const pt = samplePolyline(road.points, t);
            g.fillCircle(pt.x, pt.y, 3.5);
          }
        }
        const badge = this.roadBadges.get(rId);
        if (badge) {
          if (road.disrupted) {
            const mid = samplePolyline(road.points, 0.28);
            const pulse = 1 + 0.28 * Math.sin(this.flowAnimTime * 7);
            g.lineStyle(4, 16486972, 0.85);
            g.strokeCircle(mid.x, mid.y, 20 * pulse);
            badge.setText("\u26A0 Road Blocked! Tap").setVisible(true);
          } else {
            badge.setVisible(false);
          }
        }
      }
    }
    renderAqueducts(snap) {
      const g = this.waterGfx;
      g.clear();
      const flowSpeed = snap.sluiceLevel === "high" ? 0.34 : snap.sluiceLevel === "balanced" ? 0.22 : 0.11;
      for (const aq of snap.aqueducts) {
        g.lineStyle(16, 4929576, 0.92);
        this.strokePolyline(g, aq.points);
        const waterColor = aq.blocked ? 1982639 : aq.overflowing ? 3718648 : 959977;
        g.lineStyle(9, waterColor, 0.95);
        this.strokePolyline(g, aq.points);
        if (!aq.blocked) {
          g.fillStyle(14742270, 0.9);
          const dropCount = 9;
          for (let i = 0; i < dropCount; i++) {
            const t = (i / dropCount + this.flowAnimTime * flowSpeed) % 1;
            const pt = samplePolyline(aq.points, t);
            g.fillCircle(pt.x, pt.y, aq.overflowing ? 4.8 : 3.2);
          }
        }
        if (aq.silt >= 35) {
          g.fillStyle(9584654, 0.85);
          const count = Math.floor(aq.silt / 18);
          for (let i = 0; i < count; i++) {
            const pt = samplePolyline(aq.points, 0.32 + i * 0.1);
            g.fillCircle(pt.x, pt.y, 4.5);
          }
        }
        const badge = this.aqueductBadges.get(aq.id);
        if (aq.blocked || aq.overflowing) {
          const rippleSpots = [0.35, 0.55, 0.78];
          for (let idx = 0; idx < rippleSpots.length; idx++) {
            const pt = samplePolyline(aq.points, rippleSpots[idx]);
            const phase = (this.flowAnimTime * 1.4 + idx * 0.33) % 1;
            const radius = 10 + phase * 28;
            const alpha = (1 - phase) * 0.9;
            g.lineStyle(3.5, aq.overflowing ? 8246268 : 3718648, alpha);
            g.strokeCircle(pt.x, pt.y, radius);
          }
          if (badge) {
            badge.setText(aq.overflowing ? "\u{1F30A} Overflow! Lower Sluice" : "\u{1F4A7} Silt! Clear (15g)").setVisible(true);
          }
        } else if (badge) {
          badge.setVisible(false);
        }
      }
    }
    renderSitesAndTerraces(snap) {
      for (const ter of snap.terraces) {
        const vis = this.terraceVisuals.get(ter.id);
        if (!vis) continue;
        vis.sprite.setFrame(ter.withered ? 1 : 0);
        vis.label.setText(ter.withered ? `${ter.name} (Dry!)` : ter.name);
        vis.label.setColor(ter.withered ? "#fca5a5" : "#fdf6e9");
      }
      const pulse = 0.85 + 0.15 * Math.sin(this.flowAnimTime * 4);
      for (const site of snap.sites) {
        const vis = this.siteVisuals.get(site.id);
        if (!vis) continue;
        if (site.level === 0) {
          vis.sprite.setAlpha(0.32);
          vis.basePlate.setVisible(true).setScale(pulse);
          const cost = this.sim.getSiteUpgradeCost(site);
          vis.badge.setText(`+ Build (${cost}g)`).setVisible(true);
        } else {
          vis.sprite.setAlpha(1);
          vis.basePlate.setVisible(false);
          if (site.level < site.maxLevel) {
            vis.badge.setText(`Lv.${site.level}`).setVisible(true);
          } else {
            vis.badge.setText(`Lv.${site.level} \u2605`).setVisible(true);
          }
        }
      }
    }
    renderCaravans(snap) {
      const activeIds = /* @__PURE__ */ new Set();
      for (const c of snap.caravans) {
        activeIds.add(c.id);
        const road = snap.roads[c.routeId];
        const pt = samplePolyline(road.points, c.progress);
        let sp = this.caravanSprites.get(c.id);
        if (!sp) {
          sp = this.add.image(pt.x, pt.y, "caravan_token").setScale(0.26).setDepth(22);
          this.caravanSprites.set(c.id, sp);
        }
        const bob = c.stalled ? 0 : Math.sin(this.flowAnimTime * 8 + c.id) * 3;
        sp.setPosition(pt.x, pt.y - 12 + bob);
        if (c.stalled) {
          sp.setTint(16557477);
        } else {
          sp.clearTint();
        }
      }
      for (const [id, sp] of this.caravanSprites.entries()) {
        if (!activeIds.has(id)) {
          sp.destroy();
          this.caravanSprites.delete(id);
        }
      }
    }
    renderAtmosphereFx(snap) {
      const g = this.fxGfx;
      g.clear();
      if (snap.season === "monsoon") {
        g.lineStyle(2, 12248829, 0.35);
        for (let i = 0; i < 42; i++) {
          const rx = (i * 197 + this.flowAnimTime * 220) % WORLD_W;
          const ry = (i * 131 + this.flowAnimTime * 460) % WORLD_H;
          g.lineBetween(rx, ry, rx - 14, ry + 26);
        }
      }
      if (snap.festivalFxTimer > 0) {
        const colors = [16498468, 16020150, 3462041, 16707722];
        for (let i = 0; i < 36; i++) {
          const angle = i * 0.7 + this.flowAnimTime * 2.2;
          const dist = 40 + (i * 29 + this.flowAnimTime * 75) % 260;
          const px = LANDMARKS.temple.x + Math.cos(angle) * dist;
          const py = LANDMARKS.temple.y + Math.sin(angle) * dist * 0.65 - 20;
          g.fillStyle(colors[i % colors.length], Math.min(1, snap.festivalFxTimer / 2));
          g.fillCircle(px, py, 4.5);
        }
      }
    }
    strokePolyline(g, pts) {
      if (pts.length < 2) return;
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        g.lineTo(pts[i].x, pts[i].y);
      }
      g.strokePath();
    }
  };

  // src/ui.ts
  function $(id) {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing DOM element #${id}`);
    return el;
  }
  var UIController = class {
    sim;
    audio;
    selection = null;
    isCoarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.populateGlossary();
      this.bindStaticButtons();
      this.sim.on("change", (snap) => this.render(snap));
      this.sim.on("concept", (id) => this.showConceptModal(id));
      this.render(this.sim.getSnapshot());
    }
    selectMapObject(sel) {
      this.audio.play("click");
      this.selection = sel;
      this.renderInspector(this.sim.getSnapshot());
    }
    clearSelection() {
      this.selection = null;
      $("inspector-card").classList.add("hidden");
    }
    populateGlossary() {
      const list = $("glossary-list");
      list.innerHTML = "";
      for (const entry of GLOSSARY_ENTRIES) {
        const div = document.createElement("div");
        div.className = "glossary-item";
        div.innerHTML = `
        <div class="term">${entry.term}</div>
        <div class="def">${entry.definition}</div>
        <div class="real">${entry.realWorld}</div>
      `;
        list.appendChild(div);
      }
    }
    bindStaticButtons() {
      $("btn-start-game").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("build");
        this.clearSelection();
        this.sim.startNewGame(true);
      });
      $("btn-glossary").addEventListener("click", () => {
        this.audio.play("click");
        this.sim.setPaused(true);
        $("glossary-modal").classList.remove("hidden");
      });
      $("btn-glossary-close").addEventListener("click", () => {
        this.audio.play("click");
        $("glossary-modal").classList.add("hidden");
        this.sim.setPaused(false);
      });
      $("btn-pause").addEventListener("click", () => {
        this.sim.togglePause();
      });
      $("btn-mute").addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        $("btn-mute").textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      $("btn-insp-close").addEventListener("click", () => {
        this.audio.play("click");
        this.clearSelection();
      });
      $("btn-flow-low").addEventListener("click", () => this.sim.setSluiceLevel("low"));
      $("btn-flow-balanced").addEventListener("click", () => this.sim.setSluiceLevel("balanced"));
      $("btn-flow-high").addEventListener("click", () => this.sim.setSluiceLevel("high"));
      $("btn-route-north").addEventListener("click", () => this.sim.setActiveRoute("north"));
      $("btn-route-south").addEventListener("click", () => this.sim.setActiveRoute("south"));
      $("btn-dispatch").addEventListener("click", () => this.sim.dispatchCaravan());
      $("btn-jubilee").addEventListener("click", () => this.sim.hostFestival("jubilee"));
      $("btn-procession").addEventListener("click", () => this.sim.hostFestival("procession"));
      $("btn-tut-next").addEventListener("click", () => this.sim.advanceTutorial());
      $("btn-tut-skip").addEventListener("click", () => this.sim.skipTutorial());
      $("btn-concept-ok").addEventListener("click", () => {
        $("concept-modal").classList.add("hidden");
        this.sim.dismissConcept();
      });
      $("btn-continue-endless").addEventListener("click", () => {
        $("end-modal").classList.add("hidden");
        this.sim.continueEndless();
      });
      $("btn-restart-game").addEventListener("click", () => {
        $("end-modal").classList.add("hidden");
        this.clearSelection();
        this.sim.startNewGame(false);
      });
    }
    showConceptModal(id) {
      const content = CONCEPT_WIZARDS[id];
      if (!content) return;
      $("concept-tag").textContent = content.tag;
      $("concept-title").textContent = content.title;
      $("concept-plain").innerHTML = content.plainEnglish;
      $("concept-action").innerHTML = content.whatToDo;
      $("concept-realworld").innerHTML = content.realWorld;
      $("concept-modal").classList.remove("hidden");
    }
    render(snap) {
      const isTitle = snap.screen === "title";
      const isPlaying = snap.screen === "playing";
      const isEnded = snap.screen === "victory" || snap.screen === "gameover";
      $("title-modal").classList.toggle("hidden", !isTitle);
      $("top-hud").classList.toggle("hidden", isTitle);
      $("bottom-hud").classList.toggle("hidden", !isPlaying);
      if (isEnded) {
        this.renderEndModal(snap);
      } else {
        $("end-modal").classList.add("hidden");
      }
      $("val-gold").textContent = String(snap.gold);
      $("val-grain").textContent = String(snap.grain);
      $("val-horses").textContent = String(snap.horses);
      $("val-morale").textContent = `${snap.morale}%`;
      $("pill-grain").classList.toggle("warn", snap.grain < 25);
      $("pill-morale").classList.toggle("warn", snap.morale < 45);
      $("val-year").textContent = snap.endlessMode ? `Year ${snap.year}` : `Year ${snap.year}/5`;
      const seasonChip = $("val-season");
      seasonChip.textContent = snap.seasonName;
      seasonChip.classList.toggle("monsoon", snap.season === "monsoon");
      $("bar-prosperity").style.width = `${snap.prosperity}%`;
      $("val-prosperity").textContent = `${snap.prosperity}%`;
      $("btn-pause").textContent = snap.paused ? "\u25B6" : "\u23F8";
      $("btn-mute").textContent = this.audio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
      $("btn-flow-low").classList.toggle("active-toggle", snap.sluiceLevel === "low");
      $("btn-flow-balanced").classList.toggle("active-toggle", snap.sluiceLevel === "balanced");
      $("btn-flow-high").classList.toggle("active-toggle", snap.sluiceLevel === "high");
      const btnNorth = $("btn-route-north");
      const btnSouth = $("btn-route-south");
      btnNorth.classList.toggle("active-toggle", snap.activeRoute === "north");
      btnSouth.classList.toggle("active-toggle", snap.activeRoute === "south");
      btnNorth.textContent = snap.roads.north.disrupted ? "\u26A0 North Road" : "\u{1F6E4} North Road";
      btnSouth.textContent = snap.roads.south.disrupted ? "\u26A0 South Road" : "\u{1F6E4} South Road";
      const alertEl = $("alert-strip");
      if (isPlaying && snap.activeAlert && !snap.tutorialActive) {
        alertEl.textContent = snap.activeAlert.text;
        alertEl.classList.remove("hidden");
        alertEl.classList.toggle("info", snap.activeAlert.severity === "info");
      } else {
        alertEl.classList.add("hidden");
      }
      const tutBox = $("tutorial-box");
      if (isPlaying && snap.tutorialActive) {
        const step = TUTORIAL_STEPS[snap.tutorialStepIndex];
        const verb = this.isCoarsePointer ? "Tap" : "Click";
        $("tut-step-tag").textContent = `Steward Tour \u2022 Step ${snap.tutorialStepIndex + 1} of ${TUTORIAL_STEPS.length}`;
        $("tut-title").textContent = step.title;
        $("tut-desc").textContent = step.description.replace(/\bTap\b/g, verb);
        $("tut-goal").textContent = step.goalText.replace(/\bTap\b/g, verb);
        $("btn-tut-next").textContent = snap.tutorialStepIndex === TUTORIAL_STEPS.length - 1 ? "Start Playing \u25B6" : "Next \u2192";
        tutBox.classList.remove("hidden");
      } else {
        tutBox.classList.add("hidden");
      }
      if (this.selection && isPlaying) {
        this.renderInspector(snap);
      }
    }
    renderInspector(snap) {
      const card = $("inspector-card");
      if (!this.selection) {
        card.classList.add("hidden");
        return;
      }
      const titleEl = $("insp-title");
      const bodyEl = $("insp-body");
      const factEl = $("insp-fact");
      const actionsEl = $("insp-actions");
      actionsEl.innerHTML = "";
      if (this.selection.kind === "site") {
        const site = snap.sites.find((s) => s.id === this.selection.kind && false);
        void site;
        const found = snap.sites.find((s) => s.id === this.selection.id);
        if (!found) {
          card.classList.add("hidden");
          return;
        }
        titleEl.textContent = `${found.name} ${found.level > 0 ? `(Lv.${found.level})` : "(Open Plot)"}`;
        bodyEl.textContent = found.description;
        factEl.textContent = `\u{1F4A1} Real-World Link: ${found.realWorldNote}`;
        if (found.level < found.maxLevel) {
          const cost = this.sim.getSiteUpgradeCost(found);
          const btn = document.createElement("button");
          btn.className = "btn btn-primary";
          btn.type = "button";
          btn.textContent = found.level === 0 ? `Build (${cost} Gold)` : `Upgrade Lv.${found.level + 1} (${cost} Gold)`;
          btn.disabled = snap.gold < cost;
          btn.addEventListener("click", () => this.sim.buildOrUpgradeSite(found.id));
          actionsEl.appendChild(btn);
        } else {
          const done = document.createElement("span");
          done.style.color = "#6ee7b7";
          done.style.fontSize = "13px";
          done.textContent = "\u2605 Fully Upgraded!";
          actionsEl.appendChild(done);
        }
      } else if (this.selection.kind === "aqueduct") {
        const aq = snap.aqueducts.find((a) => a.id === this.selection.id);
        if (!aq) return;
        const ter = snap.terraces.find((t) => t.id === aq.linkedTerraceId);
        titleEl.textContent = aq.name;
        const status = aq.overflowing ? "\u{1F30A} OVERFLOWING \u2014 Lower Sluice to LOW!" : aq.blocked ? "\u26A0 BLOCKED BY SILT \u2014 Clear immediately!" : "\u2713 Flowing cleanly";
        bodyEl.innerHTML = `
        <strong>Status:</strong> ${status}<br/>
        <strong>Silt Buildup:</strong> ${Math.round(aq.silt)}% &nbsp;|&nbsp;
        <strong>Basin Water:</strong> ${Math.round(aq.basinMoisture)}%<br/>
        <strong>Linked Crops:</strong> ${ter?.withered ? "Withered (Dry!)" : "Healthy Green"}
      `;
        factEl.textContent = "\u{1F4A1} Real-World Link: Clearing sediment (dredging) keeps canals flowing so downstream farms never run dry.";
        const clearBtn = document.createElement("button");
        clearBtn.className = "btn btn-aqua";
        clearBtn.type = "button";
        clearBtn.textContent = "\u{1F9F9} Clear Silt (15 Gold)";
        clearBtn.disabled = snap.gold < 15 || aq.silt < 15 && !aq.blocked;
        clearBtn.addEventListener("click", () => this.sim.clearSilt(aq.id));
        actionsEl.appendChild(clearBtn);
        if (aq.overflowing) {
          const lowBtn = document.createElement("button");
          lowBtn.className = "btn btn-primary";
          lowBtn.type = "button";
          lowBtn.textContent = "\u{1F4A7} Set Sluice Low";
          lowBtn.addEventListener("click", () => this.sim.setSluiceLevel("low"));
          actionsEl.appendChild(lowBtn);
        }
      } else if (this.selection.kind === "road") {
        const rId = this.selection.id;
        const road = snap.roads[rId];
        titleEl.textContent = road.name;
        bodyEl.innerHTML = `
        <strong>Condition:</strong> ${road.disrupted ? "\u26A0 Temporarily Disrupted!" : road.paved ? "\u2605 Paved Granite Road (+40% Speed)" : "Standard Dirt Trail"}<br/>
        <strong>Active Route:</strong> ${snap.activeRoute === rId ? "Yes (Caravans using this road)" : "Standby Backup Route"}
      `;
        factEl.textContent = "\u{1F4A1} Real-World Link: Paved highways and backup routes make supply chains faster and resilient to storms.";
        const altId = rId === "north" ? "south" : "north";
        if (road.disrupted && snap.activeRoute === rId) {
          const rerouteBtn = document.createElement("button");
          rerouteBtn.className = "btn btn-primary";
          rerouteBtn.type = "button";
          rerouteBtn.textContent = `\u21AA Reroute to ${altId === "north" ? "North" : "South"} Road`;
          rerouteBtn.addEventListener("click", () => this.sim.setActiveRoute(altId));
          actionsEl.appendChild(rerouteBtn);
        }
        if (!road.paved) {
          const paveBtn = document.createElement("button");
          paveBtn.className = "btn btn-emerald";
          paveBtn.type = "button";
          paveBtn.textContent = "\u{1F9F1} Pave Temple Road (40 Gold)";
          paveBtn.disabled = snap.gold < 40;
          paveBtn.addEventListener("click", () => this.sim.paveRoad(rId));
          actionsEl.appendChild(paveBtn);
        }
      } else if (this.selection.kind === "sluice") {
        titleEl.textContent = "Tungabhadra River Sluice Gate";
        bodyEl.innerHTML = `
        Controls water flowing into all 3 aqueducts.<br/>
        <strong>Low:</strong> Safe in Monsoons &amp; low silt.<br/>
        <strong>Balanced:</strong> Steady irrigation.<br/>
        <strong>High:</strong> Fast basin refill, faster silt.
      `;
        factEl.textContent = "\u{1F4A1} Real-World Link: Civil engineers regulate dam floodgates to balance irrigation needs against flood risks.";
      } else if (this.selection.kind === "port") {
        titleEl.textContent = "Coastal Trade Port Pass";
        bodyEl.textContent = "Gateway linking Deccan seaports to Hampi. Caravans bring Arabian horses, spices, and gems along the Temple Roads.";
        factEl.textContent = "\u{1F4A1} Real-World Link: Ports connect maritime global trade to inland cities via road and rail corridors.";
        const btn = document.createElement("button");
        btn.className = "btn btn-primary";
        btn.type = "button";
        btn.textContent = "\u{1F40E} Dispatch Caravan (20 Gold)";
        btn.disabled = snap.gold < 20;
        btn.addEventListener("click", () => this.sim.dispatchCaravan());
        actionsEl.appendChild(btn);
      }
      card.classList.remove("hidden");
    }
    renderEndModal(snap) {
      const isVictory = snap.screen === "victory";
      $("end-crest").textContent = isVictory ? "Royal Charter Fulfilled!" : "Steward\u2019s Debrief";
      $("end-title").textContent = isVictory ? "Grand Capital of Vijayanagara!" : "Hampi Needs Your Leadership";
      $("end-desc").textContent = snap.endReason;
      $("end-stats").innerHTML = `
      <div class="stat-box"><div class="s-val">${snap.prosperity}%</div><div class="s-lbl">Charter Prosperity</div></div>
      <div class="stat-box"><div class="s-val">${snap.caravansDelivered}</div><div class="s-lbl">Caravans Delivered</div></div>
      <div class="stat-box"><div class="s-val">${snap.siltClearedCount}</div><div class="s-lbl">Channels Dredged</div></div>
      <div class="stat-box"><div class="s-val">${snap.festivalsHosted}</div><div class="s-lbl">Festivals Hosted</div></div>
    `;
      $("end-takeaway").innerHTML = isVictory ? "<strong>What You Mastered:</strong> Just like real urban planners and civil engineers, you balanced water infrastructure (aqueducts &amp; stepwells), resilient supply chains (caravan rerouting), and community morale!" : "<strong>Steward\u2019s Tip:</strong> Build a Stepwell early to buffer your crop terraces, lower the Sluice Gate to <em>Low</em> during Monsoon Surges, and keep a small Gold reserve to clear silt quickly.";
      $("btn-continue-endless").classList.toggle("hidden", !isVictory);
      $("end-modal").classList.remove("hidden");
    }
  };

  // src/main.ts
  async function bootstrap() {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600))
      ]);
    } catch {
    }
    const sim = new HampiSimulation();
    const audio = new GameAudio();
    void audio.init();
    sim.on("sfx", (name) => {
      audio.play(name);
    });
    const ui = new UIController(sim, audio);
    const mapScene = new MapScene();
    mapScene.bindController(sim, (sel) => ui.selectMapObject(sel));
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#231810",
      scene: [mapScene],
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      }
    };
    const phaserGame = new import_phaser2.default.Game(config);
    const bindContextLoss = () => {
      const canvas = phaserGame.canvas;
      if (!canvas) return;
      canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        sim.setPaused(true);
      });
      canvas.addEventListener("webglcontextrestored", () => {
        sim.setPaused(false);
      });
    };
    phaserGame.events.once("ready", bindContextLoss);
    const unlockOnce = () => {
      audio.unlockAndStartBgm();
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
    };
    window.addEventListener("pointerdown", unlockOnce, { passive: true });
    window.addEventListener("keydown", unlockOnce, { passive: true });
    const handle = {
      get state() {
        const s = sim.getSnapshot();
        return {
          screen: s.screen,
          score: s.score,
          lives: Math.max(0, Math.ceil(s.morale / 34)),
          player: {
            gold: s.gold,
            grain: s.grain,
            horses: s.horses,
            morale: s.morale,
            prosperity: s.prosperity
          },
          year: s.year,
          season: s.season,
          sluiceLevel: s.sluiceLevel,
          activeRoute: s.activeRoute
        };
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
      start() {
        sim.startNewGame(false);
      },
      restart() {
        sim.startNewGame(false);
      }
    };
    window.game = handle;
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVBlUXJnTy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZWR1Y2F0aW9uLnRzIiwgIi4uL3NyYy9zaW0udHMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgSGFtcGlTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW0nO1xuaW1wb3J0IHsgR2FtZUhhbmRsZSB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBicmllZmx5IGZvciBvZmZsaW5lIGZvbnRzIHNvIGNhbnZhcyB0ZXh0IHVzZXMgVmFyZWxhUm91bmQvU3BlY3RyYWxCb2xkIGNsZWFubHlcbiAgdHJ5IHtcbiAgICBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCA2MDApKSxcbiAgICBdKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gUHJvY2VlZCBjbGVhbmx5IGlmIGZvbnRzIEFQSSB1bmF2YWlsYWJsZVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IEhhbXBpU2ltdWxhdGlvbigpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5pbml0KCk7XG5cbiAgc2ltLm9uKCdzZngnLCAobmFtZSkgPT4ge1xuICAgIGF1ZGlvLnBsYXkobmFtZSk7XG4gIH0pO1xuXG4gIGNvbnN0IHVpID0gbmV3IFVJQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcbiAgbWFwU2NlbmUuYmluZENvbnRyb2xsZXIoc2ltLCAoc2VsKSA9PiB1aS5zZWxlY3RNYXBPYmplY3Qoc2VsKSk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtcm9vdCcsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyMzE4MTAnLFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEdyYWNlZnVsIFdlYkdMIGNvbnRleHQgbG9zcyBoYW5kbGluZ1xuICBjb25zdCBiaW5kQ29udGV4dExvc3MgPSAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gcGhhc2VyR2FtZS5jYW52YXM7XG4gICAgaWYgKCFjYW52YXMpIHJldHVybjtcbiAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBzaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgIH0pO1xuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0pO1xuICB9O1xuICBwaGFzZXJHYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsIGJpbmRDb250ZXh0TG9zcyk7XG5cbiAgLy8gVW5sb2NrIFdlYkF1ZGlvIG9uIGZpcnN0IHVzZXIgZ2VzdHVyZSBhbnl3aGVyZVxuICBjb25zdCB1bmxvY2tPbmNlID0gKCkgPT4ge1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgdW5sb2NrT25jZSk7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB1bmxvY2tPbmNlKTtcbiAgfTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgdW5sb2NrT25jZSwgeyBwYXNzaXZlOiB0cnVlIH0pO1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHVubG9ja09uY2UsIHsgcGFzc2l2ZTogdHJ1ZSB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgaW5zcGVjdGlvblxuICBjb25zdCBoYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3QgcyA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NyZWVuOiBzLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHMuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCBNYXRoLmNlaWwocy5tb3JhbGUgLyAzNCkpLFxuICAgICAgICBwbGF5ZXI6IHtcbiAgICAgICAgICBnb2xkOiBzLmdvbGQsXG4gICAgICAgICAgZ3JhaW46IHMuZ3JhaW4sXG4gICAgICAgICAgaG9yc2VzOiBzLmhvcnNlcyxcbiAgICAgICAgICBtb3JhbGU6IHMubW9yYWxlLFxuICAgICAgICAgIHByb3NwZXJpdHk6IHMucHJvc3Blcml0eSxcbiAgICAgICAgfSxcbiAgICAgICAgeWVhcjogcy55ZWFyLFxuICAgICAgICBzZWFzb246IHMuc2Vhc29uLFxuICAgICAgICBzbHVpY2VMZXZlbDogcy5zbHVpY2VMZXZlbCxcbiAgICAgICAgYWN0aXZlUm91dGU6IHMuYWN0aXZlUm91dGUsXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMSkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBzdGFydCgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgIH0sXG4gICAgcmVzdGFydCgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhOYW1lID1cbiAgfCAnY2xpY2snXG4gIHwgJ2J1aWxkJ1xuICB8ICd3YXRlcl9mbG93J1xuICB8ICdzaWx0X2NsZWFyJ1xuICB8ICdjYXJhdmFuJ1xuICB8ICdhbGVydCdcbiAgfCAnZmVzdGl2YWwnXG4gIHwgJ3ZpY3RvcnknO1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2hhbXBpX3RyYWRlX2ZvcnRyZXNzZXNfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA3MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMubWdyLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2hhbXBpX2JnbS5tcDMnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vY2xpY2sud2F2JyxcbiAgICAgIGJ1aWxkOiAnYXNzZXRzL2F1ZGlvL2J1aWxkLndhdicsXG4gICAgICB3YXRlcl9mbG93OiAnYXNzZXRzL2F1ZGlvL3dhdGVyX2Zsb3cud2F2JyxcbiAgICAgIHNpbHRfY2xlYXI6ICdhc3NldHMvYXVkaW8vc2lsdF9jbGVhci53YXYnLFxuICAgICAgY2FyYXZhbjogJ2Fzc2V0cy9hdWRpby9jYXJhdmFuLndhdicsXG4gICAgICBhbGVydDogJ2Fzc2V0cy9hdWRpby9hbGVydC53YXYnLFxuICAgICAgZmVzdGl2YWw6ICdhc3NldHMvYXVkaW8vZmVzdGl2YWwud2F2JyxcbiAgICAgIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vdmljdG9yeS53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheShuYW1lOiBTZnhOYW1lLCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IHJhdGU/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIHRoaXMubWdyLnBsYXlTZngobmFtZSwge1xuICAgICAgdm9sdW1lOiBvcHRzPy52b2x1bWUgPz8gMC43NSxcbiAgICAgIHJhdGU6IG9wdHM/LnJhdGUgPz8gMSxcbiAgICAgIGppdHRlcjogMC4wNCxcbiAgICB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEZsb2F0VGV4dEV2ZW50LCBIYW1waVNpbXVsYXRpb24sIExBTkRNQVJLUywgc2FtcGxlUG9seWxpbmUgfSBmcm9tICcuLi9zaW0nO1xuaW1wb3J0IHsgQXF1ZWR1Y3RJZCwgUm91dGVJZCwgU2ltU25hcHNob3QgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCB0eXBlIE1hcFNlbGVjdGlvbiA9XG4gIHwgeyBraW5kOiAnc2l0ZSc7IGlkOiBzdHJpbmcgfVxuICB8IHsga2luZDogJ2FxdWVkdWN0JzsgaWQ6IEFxdWVkdWN0SWQgfVxuICB8IHsga2luZDogJ3JvYWQnOyBpZDogUm91dGVJZCB9XG4gIHwgeyBraW5kOiAnc2x1aWNlJyB9XG4gIHwgeyBraW5kOiAncG9ydCcgfTtcblxuY29uc3QgV09STERfVyA9IDIwNDg7XG5jb25zdCBXT1JMRF9IID0gMTAyNDtcblxuaW50ZXJmYWNlIFNpdGVWaXN1YWwge1xuICBpZDogc3RyaW5nO1xuICBiYXNlUGxhdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuaW50ZXJmYWNlIFRlcnJhY2VWaXN1YWwge1xuICBpZDogQXF1ZWR1Y3RJZDtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogSGFtcGlTaW11bGF0aW9uO1xuICBwcml2YXRlIG9uU2VsZWN0ITogKHNlbDogTWFwU2VsZWN0aW9uKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgd2F0ZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcm9hZEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmeEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIHNpdGVWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIFNpdGVWaXN1YWw+KCk7XG4gIHByaXZhdGUgdGVycmFjZVZpc3VhbHMgPSBuZXcgTWFwPEFxdWVkdWN0SWQsIFRlcnJhY2VWaXN1YWw+KCk7XG4gIHByaXZhdGUgY2FyYXZhblNwcml0ZXMgPSBuZXcgTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPigpO1xuICBwcml2YXRlIGFxdWVkdWN0QmFkZ2VzID0gbmV3IE1hcDxBcXVlZHVjdElkLCBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dD4oKTtcbiAgcHJpdmF0ZSByb2FkQmFkZ2VzID0gbmV3IE1hcDxSb3V0ZUlkLCBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dD4oKTtcblxuICBwcml2YXRlIGZsb3dBbmltVGltZSA9IDA7XG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdTdGFydFggPSAwO1xuICBwcml2YXRlIGRyYWdTdGFydFkgPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0WCA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRZID0gMDtcblxuICBwcml2YXRlIGJvdW5kUmVzaXplPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuICBwcml2YXRlIGJvdW5kRmxvYXRUZXh0PzogKGV2OiBGbG9hdFRleHRFdmVudCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZEZvY3VzPzogKHB0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0pID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZENvbnRyb2xsZXIoc2ltOiBIYW1waVNpbXVsYXRpb24sIG9uU2VsZWN0OiAoc2VsOiBNYXBTZWxlY3Rpb24pID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uU2VsZWN0ID0gb25TZWxlY3Q7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaGFtcGlfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9oYW1waV9wbGF0ZWF1X21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ZvcnRyZXNzX2dyYW5hcnknLCAnYXNzZXRzL3Nwcml0ZXMvZm9ydHJlc3NfZ3JhbmFyeS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N0ZXB3ZWxsJywgJ2Fzc2V0cy9zcHJpdGVzL3N0ZXB3ZWxsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXJ0aXNhbl9ndWlsZCcsICdhc3NldHMvc3ByaXRlcy9hcnRpc2FuX2d1aWxkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndGVtcGxlX3BhdmlsaW9uJywgJ2Fzc2V0cy9zcHJpdGVzL3RlbXBsZV9wYXZpbGlvbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvYXN0YWxfcG9ydCcsICdhc3NldHMvc3ByaXRlcy9jb2FzdGFsX3BvcnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYXJhdmFuX3Rva2VuJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcmF2YW5fdG9rZW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdjcm9wX3RlcnJhY2UnLCAnYXNzZXRzL3Nwcml0ZXMvY3JvcF90ZXJyYWNlX3N0YXRlc18yeDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNpdGVWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy50ZXJyYWNlVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuY2FyYXZhblNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmFxdWVkdWN0QmFkZ2VzLmNsZWFyKCk7XG4gICAgdGhpcy5yb2FkQmFkZ2VzLmNsZWFyKCk7XG4gICAgdGhpcy5mbG93QW5pbVRpbWUgPSAwO1xuICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IDA7XG4gICAgdGhpcy5kcmFnU3RhcnRZID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0WCA9IDA7XG4gICAgdGhpcy5jYW1TdGFydFkgPSAwO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCBHcmFuaXRlLU9jaHJlIERlY2NhbiBQbGF0ZWF1IE1hcFxuICAgIHRoaXMuYWRkLmltYWdlKFdPUkxEX1cgLyAyLCBXT1JMRF9IIC8gMiwgJ2hhbXBpX21hcCcpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gRHluYW1pYyBHcmFwaGljcyBMYXllcnMgKFJvYWRzLCBBcXVlZHVjdHMgKyBSaXBwbGVzLCBXZWF0aGVyL0Zlc3RpdmFsIEZYKVxuICAgIHRoaXMucm9hZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy53YXRlckdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5meEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNDApO1xuXG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG5cbiAgICAvLyAzLiBDb2FzdGFsIFBvcnQgTGFuZG1hcmtcbiAgICBjb25zdCBwb3J0SW1nID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShMQU5ETUFSS1MucG9ydC54LCBMQU5ETUFSS1MucG9ydC55LCAnY29hc3RhbF9wb3J0JylcbiAgICAgIC5zZXRTY2FsZSgwLjY4KVxuICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBwb3J0SW1nLm9uKCdwb2ludGVydXAnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLmNhblNlbGVjdEZyb21Qb2ludGVyKHBvaW50ZXIpKSB0aGlzLm9uU2VsZWN0KHsga2luZDogJ3BvcnQnIH0pO1xuICAgIH0pO1xuICAgIHRoaXMuY3JlYXRlTWFwTGFiZWwoTEFORE1BUktTLnBvcnQueCwgTEFORE1BUktTLnBvcnQueSArIDYyLCAnQ29hc3RhbCBQb3J0JywgMTUpO1xuXG4gICAgLy8gNC4gVHVuZ2FiaGFkcmEgU2x1aWNlIEdhdGUgSW50ZXJhY3RpdmUgTWFya2VyXG4gICAgY29uc3Qgc2x1aWNlQnRuID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KExBTkRNQVJLUy5zbHVpY2UueCwgTEFORE1BUktTLnNsdWljZS55LCAnXHVEODNDXHVERjBBIFJpdmVyIFNsdWljZSBHYXRlJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBjb2xvcjogJyNlMGYyZmUnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMGM0YTZlJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxMCwgeTogNSB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDI1KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBzbHVpY2VCdG4ub24oJ3BvaW50ZXJ1cCcsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuY2FuU2VsZWN0RnJvbVBvaW50ZXIocG9pbnRlcikpIHRoaXMub25TZWxlY3QoeyBraW5kOiAnc2x1aWNlJyB9KTtcbiAgICB9KTtcblxuICAgIC8vIDUuIENyb3AgVGVycmFjZXMgKDItc3RhdGUgc3ByaXRlc2hlZXQ6IGZyYW1lIDAgbHVzaCwgZnJhbWUgMSB3aXRoZXJlZClcbiAgICBmb3IgKGNvbnN0IHRlciBvZiBzbmFwLnRlcnJhY2VzKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5zcHJpdGUodGVyLngsIHRlci55LCAnY3JvcF90ZXJyYWNlJywgdGVyLndpdGhlcmVkID8gMSA6IDApXG4gICAgICAgIC5zZXRTY2FsZSgwLjYyKVxuICAgICAgICAuc2V0RGVwdGgoMTApXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBzcC5vbigncG9pbnRlcnVwJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmNhblNlbGVjdEZyb21Qb2ludGVyKHBvaW50ZXIpKSB0aGlzLm9uU2VsZWN0KHsga2luZDogJ2FxdWVkdWN0JywgaWQ6IHRlci5pZCB9KTtcbiAgICAgIH0pO1xuICAgICAgY29uc3QgbGJsID0gdGhpcy5jcmVhdGVNYXBMYWJlbCh0ZXIueCwgdGVyLnkgKyA1NiwgdGVyLm5hbWUsIDExKTtcbiAgICAgIHRoaXMudGVycmFjZVZpc3VhbHMuc2V0KHRlci5pZCwgeyBpZDogdGVyLmlkLCBzcHJpdGU6IHNwLCBsYWJlbDogbGJsIH0pO1xuICAgIH1cblxuICAgIC8vIDYuIEJ1aWxkYWJsZSAvIFVwZ3JhZGVhYmxlIFNpdGVzXG4gICAgZm9yIChjb25zdCBzaXRlIG9mIHNuYXAuc2l0ZXMpIHtcbiAgICAgIGNvbnN0IHRleEtleSA9XG4gICAgICAgIHNpdGUua2luZCA9PT0gJ3N0ZXB3ZWxsJ1xuICAgICAgICAgID8gJ3N0ZXB3ZWxsJ1xuICAgICAgICAgIDogc2l0ZS5raW5kID09PSAnZm9ydHJlc3MnXG4gICAgICAgICAgICA/ICdmb3J0cmVzc19ncmFuYXJ5J1xuICAgICAgICAgICAgOiBzaXRlLmtpbmQgPT09ICd0ZW1wbGUnXG4gICAgICAgICAgICAgID8gJ3RlbXBsZV9wYXZpbGlvbidcbiAgICAgICAgICAgICAgOiAnYXJ0aXNhbl9ndWlsZCc7XG5cbiAgICAgIGNvbnN0IHNjYWxlID1cbiAgICAgICAgc2l0ZS5raW5kID09PSAnZm9ydHJlc3MnXG4gICAgICAgICAgPyAwLjc4XG4gICAgICAgICAgOiBzaXRlLmtpbmQgPT09ICd0ZW1wbGUnXG4gICAgICAgICAgICA/IDAuNjRcbiAgICAgICAgICAgIDogc2l0ZS5raW5kID09PSAnZ3VpbGQnXG4gICAgICAgICAgICAgID8gMC42NlxuICAgICAgICAgICAgICA6IDAuNTY7XG5cbiAgICAgIGNvbnN0IGJhc2VQbGF0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoc2l0ZS54LCBzaXRlLnkgKyAxMiwgNDIsIDB4ZjRiZTQ5LCAwLjI0KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZGU2OGEsIDAuOSlcbiAgICAgICAgLnNldERlcHRoKDExKVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzaXRlLngsIHNpdGUueSwgdGV4S2V5KVxuICAgICAgICAuc2V0U2NhbGUoc2NhbGUpXG4gICAgICAgIC5zZXREZXB0aCgxNClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgY29uc3Qgb25UYXBTaXRlID0gKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmNhblNlbGVjdEZyb21Qb2ludGVyKHBvaW50ZXIpKSB0aGlzLm9uU2VsZWN0KHsga2luZDogJ3NpdGUnLCBpZDogc2l0ZS5pZCB9KTtcbiAgICAgIH07XG4gICAgICBiYXNlUGxhdGUub24oJ3BvaW50ZXJ1cCcsIG9uVGFwU2l0ZSk7XG4gICAgICBzcC5vbigncG9pbnRlcnVwJywgb25UYXBTaXRlKTtcblxuICAgICAgY29uc3QgbGJsID0gdGhpcy5jcmVhdGVNYXBMYWJlbChzaXRlLngsIHNpdGUueSArIDU2LCBzaXRlLm5hbWUsIDE1KTtcbiAgICAgIGNvbnN0IGJhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoc2l0ZS54LCBzaXRlLnkgLSA0NCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZmYmViJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjYjQ1MzA5JyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDcsIHk6IDMgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgyNClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGJhZGdlLm9uKCdwb2ludGVydXAnLCBvblRhcFNpdGUpO1xuXG4gICAgICB0aGlzLnNpdGVWaXN1YWxzLnNldChzaXRlLmlkLCB7IGlkOiBzaXRlLmlkLCBiYXNlUGxhdGUsIHNwcml0ZTogc3AsIGxhYmVsOiBsYmwsIGJhZGdlIH0pO1xuICAgIH1cblxuICAgIC8vIDcuIEludGVyYWN0aXZlIEFxdWVkdWN0IEFsZXJ0IEJhZGdlc1xuICAgIGZvciAoY29uc3QgYXEgb2Ygc25hcC5hcXVlZHVjdHMpIHtcbiAgICAgIGNvbnN0IG1pZCA9IHNhbXBsZVBvbHlsaW5lKGFxLnBvaW50cywgMC41Mik7XG4gICAgICBjb25zdCBiYWRnZSA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KG1pZC54LCBtaWQueSAtIDI2LCAnJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgICBjb2xvcjogJyNmMGY5ZmYnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMwMzY5YTEnLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogNCB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDI4KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSlcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGJhZGdlLm9uKCdwb2ludGVydXAnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuY2FuU2VsZWN0RnJvbVBvaW50ZXIocG9pbnRlcikpIHRoaXMub25TZWxlY3QoeyBraW5kOiAnYXF1ZWR1Y3QnLCBpZDogYXEuaWQgfSk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuYXF1ZWR1Y3RCYWRnZXMuc2V0KGFxLmlkLCBiYWRnZSk7XG4gICAgfVxuXG4gICAgLy8gOC4gSW50ZXJhY3RpdmUgUm9hZCBCYWRnZXMgKGZvciBQYXZpbmcgLyBSZXJvdXRpbmcpXG4gICAgZm9yIChjb25zdCBySWQgb2YgWydub3J0aCcsICdzb3V0aCddIGFzIFJvdXRlSWRbXSkge1xuICAgICAgY29uc3Qgcm9hZCA9IHNuYXAucm9hZHNbcklkXTtcbiAgICAgIGNvbnN0IHB0ID0gc2FtcGxlUG9seWxpbmUocm9hZC5wb2ludHMsIDAuMjgpO1xuICAgICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChwdC54LCBwdC55IC0gMjQsICcnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjdlZCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzlhMzQxMicsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiA0IH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgoMjcpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgYmFkZ2Uub24oJ3BvaW50ZXJ1cCcsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgICBpZiAodGhpcy5jYW5TZWxlY3RGcm9tUG9pbnRlcihwb2ludGVyKSkgdGhpcy5vblNlbGVjdCh7IGtpbmQ6ICdyb2FkJywgaWQ6IHJJZCB9KTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5yb2FkQmFkZ2VzLnNldChySWQsIGJhZGdlKTtcbiAgICB9XG5cbiAgICAvLyA5LiBDYW1lcmEgUGFuLCBab29tLCAmIFJlc3BvbnNpdmUgRnJhbWluZ1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGNhbS5zZXRCb3VuZHMoMCwgMCwgV09STERfVywgV09STERfSCk7XG4gICAgdGhpcy5maXRDYW1lcmEodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgICAgdGhpcy5kcmFnU3RhcnRYID0gcG9pbnRlci54O1xuICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcG9pbnRlci55O1xuICAgICAgdGhpcy5jYW1TdGFydFggPSBjYW0uc2Nyb2xsWDtcbiAgICAgIHRoaXMuY2FtU3RhcnRZID0gY2FtLnNjcm9sbFk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICBjb25zdCBkeSA9IHBvaW50ZXIueSAtIHRoaXMuZHJhZ1N0YXJ0WTtcbiAgICAgIGlmIChNYXRoLmh5cG90KGR4LCBkeSkgPiA4KSB7XG4gICAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XG4gICAgICAgIGNhbS5zY3JvbGxYID0gdGhpcy5jYW1TdGFydFggLSBkeCAvIGNhbS56b29tO1xuICAgICAgICBjYW0uc2Nyb2xsWSA9IHRoaXMuY2FtU3RhcnRZIC0gZHkgLyBjYW0uem9vbTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3doZWVsJywgKF9wb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlciwgX29ianM6IHVua25vd24sIF9keDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBtaW5ab29tID0gdGhpcy5nZXRNaW5ab29tKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICAgIGNvbnN0IG5leHRab29tID0gUGhhc2VyLk1hdGguQ2xhbXAoY2FtLnpvb20gLSBkeSAqIDAuMDAwOCwgbWluWm9vbSwgMS40NSk7XG4gICAgICBjYW0uc2V0Wm9vbShuZXh0Wm9vbSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJvdW5kUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmZpdENhbWVyYShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemUpO1xuXG4gICAgLy8gMTAuIFN1YnNjcmliZSB0byBmbG9hdGluZyB0ZXh0ICYgZm9jdXMgZXZlbnRzIGZyb20gc2ltdWxhdGlvblxuICAgIHRoaXMuYm91bmRGbG9hdFRleHQgPSAoZXY6IEZsb2F0VGV4dEV2ZW50KSA9PiB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGV2KTtcbiAgICB0aGlzLmJvdW5kRm9jdXMgPSAocHQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSkgPT4ge1xuICAgICAgY2FtLnBhbihwdC54LCBwdC55LCA0NTAsICdTaW5lLmVhc2VJbk91dCcpO1xuICAgIH07XG4gICAgdGhpcy5zaW0ub24oJ2Zsb2F0VGV4dCcsIHRoaXMuYm91bmRGbG9hdFRleHQpO1xuICAgIHRoaXMuc2ltLm9uKCdmb2N1cycsIHRoaXMuYm91bmRGb2N1cyk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmJvdW5kUmVzaXplKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5ib3VuZFJlc2l6ZSk7XG4gICAgICBpZiAodGhpcy5ib3VuZEZsb2F0VGV4dCkgdGhpcy5zaW0ub2ZmKCdmbG9hdFRleHQnLCB0aGlzLmJvdW5kRmxvYXRUZXh0KTtcbiAgICAgIGlmICh0aGlzLmJvdW5kRm9jdXMpIHRoaXMuc2ltLm9mZignZm9jdXMnLCB0aGlzLmJvdW5kRm9jdXMpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjYW5TZWxlY3RGcm9tUG9pbnRlcihwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLmlzRHJhZ2dpbmcpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICBpZiAoc25hcC5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBzbmFwLmFjdGl2ZUNvbmNlcHQgIT09IG51bGwpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBkb21FdmVudCA9IHBvaW50ZXIuZXZlbnQgYXMgRXZlbnQgfCB1bmRlZmluZWQ7XG4gICAgaWYgKGRvbUV2ZW50ICYmIGRvbUV2ZW50LnRhcmdldCAmJiBkb21FdmVudC50YXJnZXQgIT09IHRoaXMuZ2FtZS5jYW52YXMpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIGdldE1pblpvb20odmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IG51bWJlciB7XG4gICAgcmV0dXJuIE1hdGgubWF4KHZpZXdXIC8gV09STERfVywgdmlld0ggLyBXT1JMRF9IKTtcbiAgfVxuXG4gIHByaXZhdGUgZml0Q2FtZXJhKHZpZXdXOiBudW1iZXIsIHZpZXdIOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIC8vIENvdmVyIHZpZXdwb3J0IGNsZWFubHkgd2l0aG91dCBibGFjayBiYXJzLCBjZW50ZXJlZCBvbiBIYW1waSdzIGhlYXJ0XG4gICAgY29uc3QgY292ZXJab29tID0gdGhpcy5nZXRNaW5ab29tKHZpZXdXLCB2aWV3SCk7XG4gICAgY29uc3QgZml0Wm9vbSA9IE1hdGgubWluKHZpZXdXIC8gV09STERfVywgdmlld0ggLyBXT1JMRF9IKTtcbiAgICAvLyBPbiB3aWRlIGRlc2t0b3Agc2hvdyBhbG1vc3QgdGhlIHdob2xlIG1hcDsgb24gcG9ydHJhaXQgcGhvbmUgem9vbSBzbGlnaHRseSBzbyBidWlsZGluZ3MgYXJlIGxhcmdlICYgdGFwcGFibGVcbiAgICBjb25zdCB6b29tID0gdmlld1cgPj0gdmlld0ggPyBNYXRoLm1heChjb3Zlclpvb20sIGZpdFpvb20pIDogTWF0aC5tYXgoY292ZXJab29tICogMC45OCwgMC43Mik7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKDEwMTAsIDU2MCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZU1hcExhYmVsKHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGRlcHRoOiBudW1iZXIpOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dCB7XG4gICAgcmV0dXJuIHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCB0ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZkZjZlOScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMzQsIDIxLCAxMiwgMC44MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aChkZXB0aCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KGV2OiBGbG9hdFRleHRFdmVudCk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChldi54LCBldi55LCBldi50ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogZXYuY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMxYzEwMDgnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNTApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IGV2LnkgLSA0NixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDE0MDAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcbiAgICB0aGlzLmZsb3dBbmltVGltZSArPSBkdDtcblxuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIHRoaXMucmVuZGVyUm9hZHMoc25hcCk7XG4gICAgdGhpcy5yZW5kZXJBcXVlZHVjdHMoc25hcCk7XG4gICAgdGhpcy5yZW5kZXJTaXRlc0FuZFRlcnJhY2VzKHNuYXApO1xuICAgIHRoaXMucmVuZGVyQ2FyYXZhbnMoc25hcCk7XG4gICAgdGhpcy5yZW5kZXJBdG1vc3BoZXJlRngoc25hcCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclJvYWRzKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucm9hZEdmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBmb3IgKGNvbnN0IHJJZCBvZiBbJ25vcnRoJywgJ3NvdXRoJ10gYXMgUm91dGVJZFtdKSB7XG4gICAgICBjb25zdCByb2FkID0gc25hcC5yb2Fkc1tySWRdO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHNuYXAuYWN0aXZlUm91dGUgPT09IHJJZDtcblxuICAgICAgLy8gT3V0ZXIgc3RvbmUgcm9hZCBib3JkZXJcbiAgICAgIGcubGluZVN0eWxlKHJvYWQucGF2ZWQgPyAxNiA6IDEyLCByb2FkLmRpc3J1cHRlZCA/IDB4OTkxYjFiIDogMHg1YzNkMjQsIDAuODUpO1xuICAgICAgdGhpcy5zdHJva2VQb2x5bGluZShnLCByb2FkLnBvaW50cyk7XG5cbiAgICAgIC8vIElubmVyIHJvYWQgZmlsbFxuICAgICAgY29uc3QgaW5uZXJDb2xvciA9IHJvYWQuZGlzcnVwdGVkXG4gICAgICAgID8gMHhmOTczMTZcbiAgICAgICAgOiByb2FkLnBhdmVkXG4gICAgICAgICAgPyAweGYzZDdhM1xuICAgICAgICAgIDogaXNTZWxlY3RlZFxuICAgICAgICAgICAgPyAweGQ2YjA3OFxuICAgICAgICAgICAgOiAweGIwOGE1ODtcbiAgICAgIGcubGluZVN0eWxlKHJvYWQucGF2ZWQgPyAxMCA6IDYsIGlubmVyQ29sb3IsIGlzU2VsZWN0ZWQgPyAwLjk1IDogMC42KTtcbiAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUoZywgcm9hZC5wb2ludHMpO1xuXG4gICAgICAvLyBBbmltYXRlZCB0cmFkZSByb3V0ZSBkaXJlY3Rpb24gZG90cyBvbiBhY3RpdmUgcm91dGVcbiAgICAgIGlmIChpc1NlbGVjdGVkICYmICFyb2FkLmRpc3J1cHRlZCkge1xuICAgICAgICBnLmZpbGxTdHlsZSgweGZlZjA4YSwgMC45KTtcbiAgICAgICAgY29uc3QgZG90Q291bnQgPSAxMjtcbiAgICAgICAgY29uc3Qgc3BlZWQgPSByb2FkLnBhdmVkID8gMC4xNiA6IDAuMTE7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZG90Q291bnQ7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHQgPSAoaSAvIGRvdENvdW50ICsgdGhpcy5mbG93QW5pbVRpbWUgKiBzcGVlZCkgJSAxO1xuICAgICAgICAgIGNvbnN0IHB0ID0gc2FtcGxlUG9seWxpbmUocm9hZC5wb2ludHMsIHQpO1xuICAgICAgICAgIGcuZmlsbENpcmNsZShwdC54LCBwdC55LCAzLjUpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIERpc3J1cHRlZCByb2FkIHB1bHNpbmcgYW1iZXIgd2FybmluZyAmIGJhZGdlXG4gICAgICBjb25zdCBiYWRnZSA9IHRoaXMucm9hZEJhZGdlcy5nZXQocklkKTtcbiAgICAgIGlmIChiYWRnZSkge1xuICAgICAgICBpZiAocm9hZC5kaXNydXB0ZWQpIHtcbiAgICAgICAgICBjb25zdCBtaWQgPSBzYW1wbGVQb2x5bGluZShyb2FkLnBvaW50cywgMC4yOCk7XG4gICAgICAgICAgY29uc3QgcHVsc2UgPSAxICsgMC4yOCAqIE1hdGguc2luKHRoaXMuZmxvd0FuaW1UaW1lICogNyk7XG4gICAgICAgICAgZy5saW5lU3R5bGUoNCwgMHhmYjkyM2MsIDAuODUpO1xuICAgICAgICAgIGcuc3Ryb2tlQ2lyY2xlKG1pZC54LCBtaWQueSwgMjAgKiBwdWxzZSk7XG4gICAgICAgICAgYmFkZ2Uuc2V0VGV4dCgnXHUyNkEwIFJvYWQgQmxvY2tlZCEgVGFwJykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBiYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQXF1ZWR1Y3RzKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMud2F0ZXJHZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgY29uc3QgZmxvd1NwZWVkID1cbiAgICAgIHNuYXAuc2x1aWNlTGV2ZWwgPT09ICdoaWdoJyA/IDAuMzQgOiBzbmFwLnNsdWljZUxldmVsID09PSAnYmFsYW5jZWQnID8gMC4yMiA6IDAuMTE7XG5cbiAgICBmb3IgKGNvbnN0IGFxIG9mIHNuYXAuYXF1ZWR1Y3RzKSB7XG4gICAgICAvLyBTdG9uZSBhcXVlZHVjdCBjaGFubmVsIHdhbGxzXG4gICAgICBnLmxpbmVTdHlsZSgxNiwgMHg0YjM4MjgsIDAuOTIpO1xuICAgICAgdGhpcy5zdHJva2VQb2x5bGluZShnLCBhcS5wb2ludHMpO1xuXG4gICAgICAvLyBEaXN0aW5jdCBBcXVlZHVjdCBCbHVlIExpbmVcbiAgICAgIGNvbnN0IHdhdGVyQ29sb3IgPSBhcS5ibG9ja2VkID8gMHgxZTQwYWYgOiBhcS5vdmVyZmxvd2luZyA/IDB4MzhiZGY4IDogMHgwZWE1ZTk7XG4gICAgICBnLmxpbmVTdHlsZSg5LCB3YXRlckNvbG9yLCAwLjk1KTtcbiAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUoZywgYXEucG9pbnRzKTtcblxuICAgICAgLy8gQW5pbWF0ZWQgZmxvd2luZyB3YXRlciBzaGltbWVyIGRyb3BsZXRzXG4gICAgICBpZiAoIWFxLmJsb2NrZWQpIHtcbiAgICAgICAgZy5maWxsU3R5bGUoMHhlMGYyZmUsIDAuOSk7XG4gICAgICAgIGNvbnN0IGRyb3BDb3VudCA9IDk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZHJvcENvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCB0ID0gKGkgLyBkcm9wQ291bnQgKyB0aGlzLmZsb3dBbmltVGltZSAqIGZsb3dTcGVlZCkgJSAxO1xuICAgICAgICAgIGNvbnN0IHB0ID0gc2FtcGxlUG9seWxpbmUoYXEucG9pbnRzLCB0KTtcbiAgICAgICAgICBnLmZpbGxDaXJjbGUocHQueCwgcHQueSwgYXEub3ZlcmZsb3dpbmcgPyA0LjggOiAzLjIpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFNpbHQgbXVkIHNwZWNrcyB3aGVuIGJ1aWxkaW5nIHVwXG4gICAgICBpZiAoYXEuc2lsdCA+PSAzNSkge1xuICAgICAgICBnLmZpbGxTdHlsZSgweDkyNDAwZSwgMC44NSk7XG4gICAgICAgIGNvbnN0IGNvdW50ID0gTWF0aC5mbG9vcihhcS5zaWx0IC8gMTgpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCBwdCA9IHNhbXBsZVBvbHlsaW5lKGFxLnBvaW50cywgMC4zMiArIGkgKiAwLjEpO1xuICAgICAgICAgIGcuZmlsbENpcmNsZShwdC54LCBwdC55LCA0LjUpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFBVTFNJTkcgQkxVRSBSSVBQTEVTIHdoZW4gb3ZlcmZsb3dpbmcgb3IgYmxvY2tlZCBieSBzaWx0IVxuICAgICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFxdWVkdWN0QmFkZ2VzLmdldChhcS5pZCk7XG4gICAgICBpZiAoYXEuYmxvY2tlZCB8fCBhcS5vdmVyZmxvd2luZykge1xuICAgICAgICBjb25zdCByaXBwbGVTcG90cyA9IFswLjM1LCAwLjU1LCAwLjc4XTtcbiAgICAgICAgZm9yIChsZXQgaWR4ID0gMDsgaWR4IDwgcmlwcGxlU3BvdHMubGVuZ3RoOyBpZHgrKykge1xuICAgICAgICAgIGNvbnN0IHB0ID0gc2FtcGxlUG9seWxpbmUoYXEucG9pbnRzLCByaXBwbGVTcG90c1tpZHhdKTtcbiAgICAgICAgICBjb25zdCBwaGFzZSA9ICh0aGlzLmZsb3dBbmltVGltZSAqIDEuNCArIGlkeCAqIDAuMzMpICUgMTtcbiAgICAgICAgICBjb25zdCByYWRpdXMgPSAxMCArIHBoYXNlICogMjg7XG4gICAgICAgICAgY29uc3QgYWxwaGEgPSAoMSAtIHBoYXNlKSAqIDAuOTtcbiAgICAgICAgICBnLmxpbmVTdHlsZSgzLjUsIGFxLm92ZXJmbG93aW5nID8gMHg3ZGQzZmMgOiAweDM4YmRmOCwgYWxwaGEpO1xuICAgICAgICAgIGcuc3Ryb2tlQ2lyY2xlKHB0LngsIHB0LnksIHJhZGl1cyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJhZGdlKSB7XG4gICAgICAgICAgYmFkZ2VcbiAgICAgICAgICAgIC5zZXRUZXh0KGFxLm92ZXJmbG93aW5nID8gJ1x1RDgzQ1x1REYwQSBPdmVyZmxvdyEgTG93ZXIgU2x1aWNlJyA6ICdcdUQ4M0RcdURDQTcgU2lsdCEgQ2xlYXIgKDE1ZyknKVxuICAgICAgICAgICAgLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYmFkZ2UpIHtcbiAgICAgICAgYmFkZ2Uuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTaXRlc0FuZFRlcnJhY2VzKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gVXBkYXRlIFRlcnJhY2VzIChoZWFsdGh5IGZyYW1lIDAgdnMgd2l0aGVyZWQgZnJhbWUgMSlcbiAgICBmb3IgKGNvbnN0IHRlciBvZiBzbmFwLnRlcnJhY2VzKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnRlcnJhY2VWaXN1YWxzLmdldCh0ZXIuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuICAgICAgdmlzLnNwcml0ZS5zZXRGcmFtZSh0ZXIud2l0aGVyZWQgPyAxIDogMCk7XG4gICAgICB2aXMubGFiZWwuc2V0VGV4dCh0ZXIud2l0aGVyZWQgPyBgJHt0ZXIubmFtZX0gKERyeSEpYCA6IHRlci5uYW1lKTtcbiAgICAgIHZpcy5sYWJlbC5zZXRDb2xvcih0ZXIud2l0aGVyZWQgPyAnI2ZjYTVhNScgOiAnI2ZkZjZlOScpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBCdWlsZC9VcGdyYWRlIFNpdGVzXG4gICAgY29uc3QgcHVsc2UgPSAwLjg1ICsgMC4xNSAqIE1hdGguc2luKHRoaXMuZmxvd0FuaW1UaW1lICogNCk7XG4gICAgZm9yIChjb25zdCBzaXRlIG9mIHNuYXAuc2l0ZXMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuc2l0ZVZpc3VhbHMuZ2V0KHNpdGUuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuICAgICAgaWYgKHNpdGUubGV2ZWwgPT09IDApIHtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRBbHBoYSgwLjMyKTtcbiAgICAgICAgdmlzLmJhc2VQbGF0ZS5zZXRWaXNpYmxlKHRydWUpLnNldFNjYWxlKHB1bHNlKTtcbiAgICAgICAgY29uc3QgY29zdCA9IHRoaXMuc2ltLmdldFNpdGVVcGdyYWRlQ29zdChzaXRlKTtcbiAgICAgICAgdmlzLmJhZGdlLnNldFRleHQoYCsgQnVpbGQgKCR7Y29zdH1nKWApLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuc3ByaXRlLnNldEFscGhhKDEpO1xuICAgICAgICB2aXMuYmFzZVBsYXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICBpZiAoc2l0ZS5sZXZlbCA8IHNpdGUubWF4TGV2ZWwpIHtcbiAgICAgICAgICB2aXMuYmFkZ2Uuc2V0VGV4dChgTHYuJHtzaXRlLmxldmVsfWApLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdmlzLmJhZGdlLnNldFRleHQoYEx2LiR7c2l0ZS5sZXZlbH0gXHUyNjA1YCkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ2FyYXZhbnMoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcblxuICAgIGZvciAoY29uc3QgYyBvZiBzbmFwLmNhcmF2YW5zKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKGMuaWQpO1xuICAgICAgY29uc3Qgcm9hZCA9IHNuYXAucm9hZHNbYy5yb3V0ZUlkXTtcbiAgICAgIGNvbnN0IHB0ID0gc2FtcGxlUG9seWxpbmUocm9hZC5wb2ludHMsIGMucHJvZ3Jlc3MpO1xuICAgICAgbGV0IHNwID0gdGhpcy5jYXJhdmFuU3ByaXRlcy5nZXQoYy5pZCk7XG4gICAgICBpZiAoIXNwKSB7XG4gICAgICAgIHNwID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UocHQueCwgcHQueSwgJ2NhcmF2YW5fdG9rZW4nKVxuICAgICAgICAgIC5zZXRTY2FsZSgwLjI2KVxuICAgICAgICAgIC5zZXREZXB0aCgyMik7XG4gICAgICAgIHRoaXMuY2FyYXZhblNwcml0ZXMuc2V0KGMuaWQsIHNwKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGJvYiA9IGMuc3RhbGxlZCA/IDAgOiBNYXRoLnNpbih0aGlzLmZsb3dBbmltVGltZSAqIDggKyBjLmlkKSAqIDM7XG4gICAgICBzcC5zZXRQb3NpdGlvbihwdC54LCBwdC55IC0gMTIgKyBib2IpO1xuICAgICAgaWYgKGMuc3RhbGxlZCkge1xuICAgICAgICBzcC5zZXRUaW50KDB4ZmNhNWE1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNwLmNsZWFyVGludCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCBzcF0gb2YgdGhpcy5jYXJhdmFuU3ByaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgc3AuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNhcmF2YW5TcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJBdG1vc3BoZXJlRngoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5meEdmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICAvLyBNb25zb29uIFJhaW4gU3RyZWFrc1xuICAgIGlmIChzbmFwLnNlYXNvbiA9PT0gJ21vbnNvb24nKSB7XG4gICAgICBnLmxpbmVTdHlsZSgyLCAweGJhZTZmZCwgMC4zNSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQyOyBpKyspIHtcbiAgICAgICAgY29uc3QgcnggPSAoKGkgKiAxOTcgKyB0aGlzLmZsb3dBbmltVGltZSAqIDIyMCkgJSBXT1JMRF9XKTtcbiAgICAgICAgY29uc3QgcnkgPSAoKGkgKiAxMzEgKyB0aGlzLmZsb3dBbmltVGltZSAqIDQ2MCkgJSBXT1JMRF9IKTtcbiAgICAgICAgZy5saW5lQmV0d2VlbihyeCwgcnksIHJ4IC0gMTQsIHJ5ICsgMjYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEZlc3RpdmFsIEdvbGRlbiBQZXRhbHMgJiBMYW50ZXJuIEdsb3dcbiAgICBpZiAoc25hcC5mZXN0aXZhbEZ4VGltZXIgPiAwKSB7XG4gICAgICBjb25zdCBjb2xvcnMgPSBbMHhmYmJmMjQsIDB4ZjQ3MmI2LCAweDM0ZDM5OSwgMHhmZWYwOGFdO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzNjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gaSAqIDAuNyArIHRoaXMuZmxvd0FuaW1UaW1lICogMi4yO1xuICAgICAgICBjb25zdCBkaXN0ID0gNDAgKyAoKGkgKiAyOSArIHRoaXMuZmxvd0FuaW1UaW1lICogNzUpICUgMjYwKTtcbiAgICAgICAgY29uc3QgcHggPSBMQU5ETUFSS1MudGVtcGxlLnggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0O1xuICAgICAgICBjb25zdCBweSA9IExBTkRNQVJLUy50ZW1wbGUueSArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QgKiAwLjY1IC0gMjA7XG4gICAgICAgIGcuZmlsbFN0eWxlKGNvbG9yc1tpICUgY29sb3JzLmxlbmd0aF0sIE1hdGgubWluKDEsIHNuYXAuZmVzdGl2YWxGeFRpbWVyIC8gMikpO1xuICAgICAgICBnLmZpbGxDaXJjbGUocHgsIHB5LCA0LjUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Ryb2tlUG9seWxpbmUoZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLCBwdHM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfVtdKTogdm9pZCB7XG4gICAgaWYgKHB0cy5sZW5ndGggPCAyKSByZXR1cm47XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyhwdHNbMF0ueCwgcHRzWzBdLnkpO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBnLmxpbmVUbyhwdHNbaV0ueCwgcHRzW2ldLnkpO1xuICAgIH1cbiAgICBnLnN0cm9rZVBhdGgoKTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IENvbmNlcHRJZCwgQ29uY2VwdFdpemFyZENvbnRlbnQsIEdsb3NzYXJ5RW50cnksIFR1dG9yaWFsU3RlcCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgaWQ6ICd3ZWxjb21lJyxcbiAgICB0aXRsZTogJ1dlbGNvbWUsIFN0ZXdhcmQgb2YgSGFtcGkhJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdJdCBpcyAxMzcwIENFIGluIHRoZSBWaWpheWFuYWdhcmEgRW1waXJlLiBZb3VyIGdvYWwgaXMgdG8gZ3JvdyBIYW1waSB0byAxMDAlIFJveWFsIENoYXJ0ZXIgUHJvc3Blcml0eSB3aXRoaW4gNSB5ZWFycyBieSBiYWxhbmNpbmcgcml2ZXIgd2F0ZXIsIHRyYWRlIGNhcmF2YW5zLCBhbmQgY2l0aXplbiBtb3JhbGUuJyxcbiAgICBnb2FsVGV4dDogJ1RhcCBcIk5leHRcIiB0byBpbnNwZWN0IHRoZSBUdW5nYWJoYWRyYSBSaXZlciBBcXVlZHVjdHMuJyxcbiAgICBmb2N1c1RhcmdldDogeyB4OiAxMDMwLCB5OiA1MjAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXF1ZWR1Y3RzJyxcbiAgICB0aXRsZTogJ0JhbGFuY2UgdGhlIFR1bmdhYmhhZHJhIEFxdWVkdWN0cycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnQmx1ZSBhcXVlZHVjdCBjaGFubmVscyBjYXJyeSByaXZlciB3YXRlciB0byB5b3VyIHN0ZXBwZWQgY3JvcCB0ZXJyYWNlcy4gVXNlIHRoZSBTbHVpY2UgRmxvdyBidXR0b25zIGJlbG93OiBCYWxhbmNlZCBpcyBzdGVhZHksIEhpZ2ggZmlsbHMgc3RlcHdlbGxzIGZhc3QgKGJ1dCBidWlsZHMgc2lsdCksIGFuZCBMb3cgcHJldmVudHMgbW9uc29vbiBmbG9vZHMuJyxcbiAgICBnb2FsVGV4dDogJ1RyeSB0YXBwaW5nIGFueSBTbHVpY2UgRmxvdyBidXR0b24gYmVsb3csIG9yIHByZXNzIE5leHQuJyxcbiAgICBmb2N1c1RhcmdldDogeyB4OiAxMDMwLCB5OiAyMDAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3RlcHdlbGwnLFxuICAgIHRpdGxlOiAnSW52ZXN0IGluIGEgU3RvbmUgU3RlcHdlbGwgKFB1c2hrYXJhbmkpJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdUYXAgYSBnbG93aW5nIGdvbGRlbiBidWlsZCBtYXJrZXIgb24gdGhlIG1hcFx1MjAxNGxpa2UgdGhlIENlbnRyYWwgU3RlcHdlbGxcdTIwMTR0byBpbnZlc3QgR29sZC4gU3RlcHdlbGxzIHN0b3JlIGV4dHJhIHdhdGVyIHNvIHlvdXIgY3JvcCB0ZXJyYWNlcyBzdGF5IGdyZWVuIGV2ZW4gaWYgYW4gYXF1ZWR1Y3QgZ2V0cyBibG9ja2VkIScsXG4gICAgZ29hbFRleHQ6ICdUaXA6IFRhcCBhbnkgYnVpbGRpbmcgb3IgcGxvdCBvbiB0aGUgbWFwIHRvIGluc3BlY3QgJiB1cGdyYWRlIGl0LicsXG4gICAgZm9jdXNUYXJnZXQ6IHsgeDogMTA5MCwgeTogNDIwIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NhcmF2YW5zJyxcbiAgICB0aXRsZTogJ0d1aWRlIEFyYWJpYW4gSG9yc2UgJiBEaWFtb25kIENhcmF2YW5zJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdDYXJhdmFucyBjYXJyeSBBcmFiaWFuIGhvcnNlcyBhbmQgY29hc3RhbCBnb29kcyBmcm9tIHRoZSBDb2FzdGFsIFBvcnQgKHNvdXRod2VzdCkgdGhyb3VnaCB0aGUgRGlhbW9uZCBHdWlsZCB0byB0aGUgVXBsYW5kIEZvcnRyZXNzIEdyYW5hcnkgKGVhc3QpLiBXYXRjaCB0aGUgdHdvIFRlbXBsZSBSb2FkcyBhbmQgcmVyb3V0ZSBpZiBvbmUgaXMgZGlzcnVwdGVkIScsXG4gICAgZ29hbFRleHQ6ICdUYXAgXCJEaXNwYXRjaFwiIGFueXRpbWUgdG8gc2VuZCBhbiBleHRyYSBjYXJhdmFuIGZvciAyMCBHb2xkLicsXG4gICAgZm9jdXNUYXJnZXQ6IHsgeDogOTgwLCB5OiA3NDAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZmVzdGl2YWxzJyxcbiAgICB0aXRsZTogJ0tlZXAgTW9yYWxlIEJyaWdodCB3aXRoIEZlc3RpdmFscycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnSWYgd2F0ZXIgcnVucyBkcnkgb3IgZmxvb2RzIHN0cmlrZSwgdGVycmFjZXMgY2FuIHdpdGhlciBhbmQgY2l0aXplbiBtb3JhbGUgZHJvcHMuIEhvc3QgYSBIYXJ2ZXN0IEp1YmlsZWUgb3IgVGVtcGxlIFByb2Nlc3Npb24gYmVsb3cgdG8gbGlmdCBzcGlyaXRzIGFuZCByZXZpdmUgd2l0aGVyZWQgZmllbGRzIScsXG4gICAgZ29hbFRleHQ6ICdZb3UgYXJlIHJlYWR5IHRvIGxlYWQgSGFtcGkhIFRhcCBcIlN0YXJ0IFBsYXlpbmdcIiB0byBiZWdpbi4nLFxuICAgIGZvY3VzVGFyZ2V0OiB7IHg6IDEyMjAsIHk6IDYyMCB9LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfV0laQVJEUzogUmVjb3JkPENvbmNlcHRJZCwgQ29uY2VwdFdpemFyZENvbnRlbnQ+ID0ge1xuICBzaWx0OiB7XG4gICAgaWQ6ICdzaWx0JyxcbiAgICB0YWc6ICdDaXZpbCBFbmdpbmVlcmluZyBcdTIwMjIgV2F0ZXIgTWFpbnRlbmFuY2UnLFxuICAgIHRpdGxlOiAnU2lsdCBCdWlsZHVwIGluIGFuIEFxdWVkdWN0IScsXG4gICAgcGxhaW5FbmdsaXNoOlxuICAgICAgJzxzdHJvbmc+V2hhdCBpcyBTaWx0Pzwvc3Ryb25nPiBTaWx0IGlzIGZpbmUgc2FuZCBhbmQgbXVkIGNhcnJpZWQgYnkgZmxvd2luZyByaXZlciB3YXRlci4gT3ZlciB0aW1lLCBzaWx0IHNldHRsZXMgb24gdGhlIGZsb29yIG9mIHN0b25lIGFxdWVkdWN0cyBhbmQgY2xvZ3MgdGhlIGNoYW5uZWxcdTIwMTRtYXJrZWQgYnkgPHN0cm9uZz5wdWxzaW5nIGJsdWUgcmlwcGxlczwvc3Ryb25nPi4nLFxuICAgIHdoYXRUb0RvOlxuICAgICAgJzxzdHJvbmc+V2hhdCB0byBEbzo8L3N0cm9uZz4gVGFwIHRoZSBwdWxzaW5nIGFxdWVkdWN0IChvciBpdHMgPGVtPkNsZWFyIFNpbHQ8L2VtPiBiYWRnZSkgdG8gZHJlZGdlIHRoZSBtdWQgZm9yIDE1IEdvbGQuIENsZWFyaW5nIGl0IGVhcmx5IGtlZXBzIHdhdGVyIGZsb3dpbmcgdG8geW91ciBjcm9wIHRlcnJhY2VzIScsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJzxzdHJvbmc+UmVhbC1Xb3JsZCBDb25uZWN0aW9uOjwvc3Ryb25nPiBNb2Rlcm4gY2l0aWVzIHN0aWxsIGRyZWRnZSBjYW5hbHMsIHN0b3JtIGRyYWlucywgYW5kIHJlc2Vydm9pcnMgZXZlcnkgeWVhciBzbyBzZWRpbWVudCBkb2VzIG5vdCBibG9jayBkcmlua2luZyB3YXRlciBvciBjYXVzZSBuZWlnaGJvcmhvb2QgZmxvb2RpbmcuJyxcbiAgfSxcbiAgbW9uc29vbjoge1xuICAgIGlkOiAnbW9uc29vbicsXG4gICAgdGFnOiAnV2VhdGhlciAmIFJpc2sgXHUyMDIyIEZsb29kIENvbnRyb2wnLFxuICAgIHRpdGxlOiAnTW9uc29vbiBTdXJnZSBBcnJpdmluZyEnLFxuICAgIHBsYWluRW5nbGlzaDpcbiAgICAgICc8c3Ryb25nPldoYXQgaXMgYSBNb25zb29uPzwvc3Ryb25nPiBBIHNlYXNvbmFsIHdpbmQgdGhhdCBicmluZ3MgaGVhdnkgcmFpbnMgdG8gU291dGggSW5kaWEuIE1vbnNvb24gcmFpbnMgcmVmaWxsIHJpdmVycyBhbmQgc3RlcHdlbGxzLCBidXQgdG9vIG11Y2ggd2F0ZXIgcnVzaGluZyBpbnRvIG9wZW4gY2hhbm5lbHMgY2F1c2VzIDxzdHJvbmc+QXF1ZWR1Y3QgT3ZlcmZsb3c8L3N0cm9uZz4uJyxcbiAgICB3aGF0VG9EbzpcbiAgICAgICc8c3Ryb25nPldoYXQgdG8gRG86PC9zdHJvbmc+IFN3aXRjaCB5b3VyIFNsdWljZSBGbG93IHRvIDxlbT5Mb3c8L2VtPiBkdXJpbmcgTW9uc29vbiBTdXJnZXMgdG8gcHJldmVudCBvdmVyZmxvdyBkYW1hZ2UgYW5kIHJvYWQgd2FzaG91dHMsIHRoZW4gcmV0dXJuIHRvIDxlbT5CYWxhbmNlZDwvZW0+IGFmdGVyd2FyZC4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICc8c3Ryb25nPlJlYWwtV29ybGQgQ29ubmVjdGlvbjo8L3N0cm9uZz4gQ2l2aWwgZW5naW5lZXJzIG9wZXJhdGUgZGFtIHNwaWxsd2F5cyBhbmQgZmxvb2RnYXRlcyB0aGUgZXhhY3Qgc2FtZSB3YXlcdTIwMTRhZGp1c3RpbmcgZmxvdyByYXRlcyBhaGVhZCBvZiBoZWF2eSBzdG9ybXMgdG8gcHJvdGVjdCBmYXJtcyBhbmQgYnJpZGdlcyBkb3duc3RyZWFtLicsXG4gIH0sXG4gIHJlcm91dGU6IHtcbiAgICBpZDogJ3Jlcm91dGUnLFxuICAgIHRhZzogJ1N1cHBseSBDaGFpbiBcdTIwMjIgTG9naXN0aWNzIFJvdXRpbmcnLFxuICAgIHRpdGxlOiAnVGVtcGxlIFJvYWQgRGlzcnVwdGVkIFx1MjAxNCBSZXJvdXRlIENhcmF2YW5zIScsXG4gICAgcGxhaW5FbmdsaXNoOlxuICAgICAgJzxzdHJvbmc+V2hhdCBIYXBwZW5lZD88L3N0cm9uZz4gSGVhdnkgcmFpbiBvciByb2Nrc2xpZGVzIGZyb20gSGFtcGlcdTIwMTlzIGdyYW5pdGUgYm91bGRlcnMgaGF2ZSB0ZW1wb3JhcmlseSBibG9ja2VkIG9uZSBvZiB0aGUgVGVtcGxlIFJvYWRzLCBzdGFsbGluZyB0cmFkZSBjYXJhdmFucy4nLFxuICAgIHdoYXRUb0RvOlxuICAgICAgJzxzdHJvbmc+V2hhdCB0byBEbzo8L3N0cm9uZz4gVGFwIHRoZSBhbHRlcm5hdGUgPGVtPk5vcnRoIFJvYWQ8L2VtPiBvciA8ZW0+U291dGggUm9hZDwvZW0+IGJ1dHRvbiBpbiB0aGUgVHJhZGUgUm91dGUgYmFyIChvciB0YXAgdGhlIGFtYmVyIHdhcm5pbmcgb24gdGhlIG1hcCkgdG8gcmVyb3V0ZSBjYXJhdmFucyBzYWZlbHkhJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnPHN0cm9uZz5SZWFsLVdvcmxkIENvbm5lY3Rpb246PC9zdHJvbmc+IFN1cHBseSBjaGFpbnMgcmVseSBvbiA8ZW0+cmVkdW5kYW5jeTwvZW0+XHUyMDE0aGF2aW5nIGJhY2t1cCBoaWdod2F5cywgcG9ydHMsIGFuZCBkZWxpdmVyeSByb3V0ZXMgc28gZm9vZCBhbmQgbWVkaWNpbmUgc3RpbGwgYXJyaXZlIHdoZW4gd2VhdGhlciBkaXNydXB0cyBhIG1haW4gcm91dGUuJyxcbiAgfSxcbiAgd2l0aGVyZWQ6IHtcbiAgICBpZDogJ3dpdGhlcmVkJyxcbiAgICB0YWc6ICdBZ3JpY3VsdHVyZSBcdTIwMjIgSXJyaWdhdGlvbiBCdWZmZXJzJyxcbiAgICB0aXRsZTogJ0EgRHJ5aW5nIEJhc2luIFdpdGhlcmVkIFlvdXIgQ3JvcHMhJyxcbiAgICBwbGFpbkVuZ2xpc2g6XG4gICAgICAnPHN0cm9uZz5XaGF0IEhhcHBlbmVkPzwvc3Ryb25nPiBXaGVuIGFuIGFxdWVkdWN0IHN0YXlzIGJsb2NrZWQgb3Igc3RhcnZlZCBvZiB3YXRlciwgaXRzIGJhc2luIGRyaWVzIG91dCBhbmQgdGhlIHN1cnJvdW5kaW5nIHJpY2UgYW5kIG1pbGxldCB0ZXJyYWNlcyB0dXJuIGRyeSBhbmQgYnJvd24sIHJlZHVjaW5nIEdyYWluIGhhcnZlc3RzLicsXG4gICAgd2hhdFRvRG86XG4gICAgICAnPHN0cm9uZz5XaGF0IHRvIERvOjwvc3Ryb25nPiBSZXN0b3JlIHdhdGVyIGZsb3cgKGNsZWFyIHNpbHQgb3IgcmFpc2Ugc2x1aWNlIGZsb3cpLCBidWlsZCBhIG5lYXJieSA8ZW0+U3RlcHdlbGw8L2VtPiBhcyBhIHdhdGVyIGJ1ZmZlciwgb3IgaG9zdCBhIDxlbT5IYXJ2ZXN0IEp1YmlsZWU8L2VtPiB0byByZXZpdGFsaXplIHdpdGhlcmVkIHRlcnJhY2VzIHJpZ2h0IGF3YXkhJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnPHN0cm9uZz5SZWFsLVdvcmxkIENvbm5lY3Rpb246PC9zdHJvbmc+IEZhcm1lcnMgYW5kIHdhdGVyIHBsYW5uZXJzIHVzZSByZXNlcnZvaXJzIGFuZCByYWlud2F0ZXIgdGFua3MgYXMgZW1lcmdlbmN5IGJ1ZmZlcnMgc28gY3JvcHMgc3Vydml2ZSBkcnkgc3BlbGxzIHdpdGhvdXQgY2F1c2luZyBmb29kIHNob3J0YWdlcy4nLFxuICB9LFxuICBmZXN0aXZhbDoge1xuICAgIGlkOiAnZmVzdGl2YWwnLFxuICAgIHRhZzogJ0NpdmljIExlYWRlcnNoaXAgXHUyMDIyIENvbW11bml0eSBNb3JhbGUnLFxuICAgIHRpdGxlOiAnSG9zdGluZyBhIEhhbXBpIEZlc3RpdmFsIScsXG4gICAgcGxhaW5FbmdsaXNoOlxuICAgICAgJzxzdHJvbmc+V2h5IEZlc3RpdmFscyBNYXR0ZXI6PC9zdHJvbmc+IEluIDE0dGgtY2VudHVyeSBWaWpheWFuYWdhcmEsIGdyYW5kIEhhcnZlc3QgSnViaWxlZXMgYW5kIFRlbXBsZSBQcm9jZXNzaW9ucyBicm91Z2h0IGZhcm1lcnMsIGFydGlzYW5zLCBhbmQgbWVyY2hhbnRzIHRvZ2V0aGVyIHRvIGNlbGVicmF0ZSwgdHJhZGUsIGFuZCByZWJ1aWxkIGNvbW11bml0eSB0cnVzdC4nLFxuICAgIHdoYXRUb0RvOlxuICAgICAgJzxzdHJvbmc+RWZmZWN0Ojwvc3Ryb25nPiBGZXN0aXZhbHMgcmVzdG9yZSBDaXZpYyBNb3JhbGUsIHJldml0YWxpemUgd2l0aGVyZWQgdGVycmFjZXMsIGFuZCBib29zdCBndWlsZCBhY3Rpdml0eS4gQnVkZ2V0IHlvdXIgR3JhaW4gYW5kIEdvbGQgc28geW91IGNhbiBjZWxlYnJhdGUgYWZ0ZXIgdG91Z2ggbW9uc29vbnMhJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnPHN0cm9uZz5SZWFsLVdvcmxkIENvbm5lY3Rpb246PC9zdHJvbmc+IFN0cm9uZyBjb21tdW5pdGllcyBpbnZlc3QgaW4gcHVibGljIHBhcmtzLCBjdWx0dXJhbCBldmVudHMsIGFuZCBjaXZpYyBwcmlkZVx1MjAxNG5vdCBqdXN0IHJvYWRzIGFuZCBmYWN0b3JpZXNcdTIwMTRiZWNhdXNlIG1vcmFsZSBoZWxwcyBwZW9wbGUgY29vcGVyYXRlIGR1cmluZyBjaGFsbGVuZ2VzLicsXG4gIH0sXG4gIHN0ZXB3ZWxsOiB7XG4gICAgaWQ6ICdzdGVwd2VsbCcsXG4gICAgdGFnOiAnQXJjaGl0ZWN0dXJlIFx1MjAyMiBTdXN0YWluYWJsZSBTdG9yYWdlJyxcbiAgICB0aXRsZTogJ1N0ZXB3ZWxsIChQdXNoa2FyYW5pKSBCdWlsdCEnLFxuICAgIHBsYWluRW5nbGlzaDpcbiAgICAgICc8c3Ryb25nPldoYXQgaXMgYSBTdGVwd2VsbD88L3N0cm9uZz4gQSBQdXNoa2FyYW5pIGlzIGEgZ2VvbWV0cmljIHN0ZXBwZWQgc3RvbmUgd2F0ZXIgdGFuayBjYXJ2ZWQgaW50byB0aGUgRGVjY2FuIGdyYW5pdGUuIFBlb3BsZSB3YWxrZWQgZG93biB0aGUgc3RvbmUgc3RhaXJzIHRvIHJlYWNoIGNvb2wsIGNsZWFuIHdhdGVyIHllYXItcm91bmQuJyxcbiAgICB3aGF0VG9EbzpcbiAgICAgICc8c3Ryb25nPkVmZmVjdDo8L3N0cm9uZz4gWW91ciBuZXcgU3RlcHdlbGwgYXV0b21hdGljYWxseSBzdG9yZXMgZXh0cmEgd2F0ZXIgYW5kIHNoaWVsZHMgaXRzIGNvbm5lY3RlZCBjcm9wIHRlcnJhY2UgZnJvbSBkcnlpbmcgb3V0IHdoZW5ldmVyIHlvdSBsb3dlciB0aGUgc2x1aWNlIGdhdGUgb3IgY2xlYXIgc2lsdC4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICc8c3Ryb25nPlJlYWwtV29ybGQgQ29ubmVjdGlvbjo8L3N0cm9uZz4gVG9kYXlcdTIwMTlzIHdhdGVyIHRvd2VycyBhbmQgdW5kZXJncm91bmQgY2lzdGVybnMgd29yayBvbiB0aGUgc2FtZSBwcmluY2lwbGUgYXMgYW5jaWVudCBzdGVwd2VsbHNcdTIwMTRzdG9yaW5nIHdhdGVyIHdoZW4gaXQgaXMgcGxlbnRpZnVsIHNvIGl0IGlzIHJlYWR5IGR1cmluZyBkcm91Z2h0cy4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZX0VOVFJJRVM6IEdsb3NzYXJ5RW50cnlbXSA9IFtcbiAge1xuICAgIHRlcm06ICdBcXVlZHVjdCcsXG4gICAgZGVmaW5pdGlvbjogJ0Egc3RvbmUgY2hhbm5lbCBlbmdpbmVlcmVkIHRvIGNhcnJ5IHdhdGVyIGZyb20gYSByaXZlciAobGlrZSB0aGUgVHVuZ2FiaGFkcmEpIGFjcm9zcyB2YWxsZXlzIHRvIGZhcm1zIGFuZCBjaXR5IGJhc2lucy4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtd29ybGQgbGluazogTW9kZXJuIG11bmljaXBhbCB3YXRlciBtYWlucyBhbmQgQ2FsaWZvcm5pYS9Sb21hbiBhcXVlZHVjdCBzeXN0ZW1zLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnU2x1aWNlIEdhdGUnLFxuICAgIGRlZmluaXRpb246ICdBIHNsaWRpbmcgd2F0ZXIgZ2F0ZSBhdCB0aGUgcml2ZXIgaW50YWtlIHRoYXQgY29udHJvbHMgaG93IGZhc3Qgd2F0ZXIgZW50ZXJzIHRoZSBhcXVlZHVjdCBuZXR3b3JrIChMb3csIEJhbGFuY2VkLCBvciBIaWdoKS4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtd29ybGQgbGluazogSHlkcm9lbGVjdHJpYyBkYW0gc3BpbGx3YXlzIGFuZCBmbG9vZC1jb250cm9sIGxvY2sgZ2F0ZXMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdTaWx0JyxcbiAgICBkZWZpbml0aW9uOiAnRmluZSBtdWQsIGNsYXksIGFuZCBzYW5kIGNhcnJpZWQgYnkgcml2ZXIgd2F0ZXIgdGhhdCBzZXR0bGVzIGluIGNoYW5uZWxzIGFuZCBjYW4gY2xvZyBmbG93IGlmIG5vdCBjbGVhcmVkLicsXG4gICAgcmVhbFdvcmxkOiAnUmVhbC13b3JsZCBsaW5rOiBEcmVkZ2luZyBoYXJib3JzIGFuZCBjbGVhbmluZyBjaXR5IHN0b3Jtd2F0ZXIgY3VsdmVydHMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdTdGVwd2VsbCAoUHVzaGthcmFuaSknLFxuICAgIGRlZmluaXRpb246ICdBIHN5bW1ldHJpY2FsLCBzdGVwcGVkIHN0b25lIHdhdGVyIHJlc2Vydm9pciB0aGF0IHN0b3JlcyBtb25zb29uIHJhaW53YXRlciBhbmQga2VlcHMgbmVhcmJ5IHRlcnJhY2VzIGh5ZHJhdGVkIGR1cmluZyBkcnkgc3BlbGxzLicsXG4gICAgcmVhbFdvcmxkOiAnUmVhbC13b3JsZCBsaW5rOiBSYWlud2F0ZXIgaGFydmVzdGluZyBjaXN0ZXJucyBhbmQgdXJiYW4gd2F0ZXItc3RvcmFnZSB0b3dlcnMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdGb3J0cmVzcyBHcmFuYXJ5JyxcbiAgICBkZWZpbml0aW9uOiAnQSBmb3J0aWZpZWQgdXBsYW5kIHN0b25lIHN0b3JlaG91c2UgdGhhdCBzYWZlZ3VhcmRzIGdyYWluIGhhcnZlc3RzIGFuZCBzdXBwbGllcyBmb3IgdGhlIGNhcGl0YWwgYW5kIGl0cyBjYXZhbHJ5IGhvcnNlcy4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtd29ybGQgbGluazogTmF0aW9uYWwgZ3JhaW4gcmVzZXJ2ZXMgYW5kIGVtZXJnZW5jeSBmb29kIHN1cHBseSB3YXJlaG91c2VzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnRGlhbW9uZC1NYXJrZXQgR3VpbGQgJiBBcnRpc2FuIFF1YXJ0ZXInLFxuICAgIGRlZmluaXRpb246ICdPcmdhbml6ZWQgd29ya3Nob3BzIG9mIHNraWxsZWQgc3RvbmVjdXR0ZXJzLCB3ZWF2ZXJzLCBhbmQgZ2VtIG1lcmNoYW50cyB3aG8gdHVybiByYXcgaW1wb3J0cyBpbnRvIGhpZ2gtdmFsdWUgdHJhZGUgZ29vZHMuJyxcbiAgICByZWFsV29ybGQ6ICdSZWFsLXdvcmxkIGxpbms6IFZhbHVlLWFkZGVkIG1hbnVmYWN0dXJpbmcgYW5kIGxvY2FsIHNtYWxsLWJ1c2luZXNzIGRpc3RyaWN0cy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1N1cHBseSBDaGFpbiAmIFRlbXBsZSBSb2FkcycsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSBwYXZlZCB0cmFkZSBjb3JyaWRvcnMgbGlua2luZyBjb2FzdGFsIHBvcnRzIChpbXBvcnRpbmcgQXJhYmlhbiBob3JzZXMgJiBzcGljZXMpIHRvIGlubGFuZCBtYXJrZXRzIGFuZCBmb3J0cmVzc2VzLicsXG4gICAgcmVhbFdvcmxkOiAnUmVhbC13b3JsZCBsaW5rOiBGcmVpZ2h0IGxvZ2lzdGljcyBuZXR3b3JrcyB0aGF0IHJlcm91dGUgdHJ1Y2tzIGFuZCBzaGlwcyBhcm91bmQgc3Rvcm1zLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnTW9uc29vbicsXG4gICAgZGVmaW5pdGlvbjogJ0EgcHJlZGljdGFibGUgc2Vhc29uYWwgc2hpZnQgaW4gd2luZCB0aGF0IGJyaW5ncyBoZWF2eSByYWluIGFjcm9zcyBTb3V0aCBJbmRpYVx1MjAxNHZpdGFsIGZvciBmYXJtaW5nLCBidXQgcmlza3kgZm9yIGZsb29kcy4nLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtd29ybGQgbGluazogU2Vhc29uYWwgY2xpbWF0ZSBmb3JlY2FzdGluZyBhbmQgZmxvb2QtcmlzayBwbGFubmluZy4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuL2VkdWNhdGlvbic7XG5pbXBvcnQge1xuICBBcXVlZHVjdElkLFxuICBBcXVlZHVjdFN0YXRlLFxuICBCdWlsZFNpdGVTdGF0ZSxcbiAgQ2FyYXZhblN0YXRlLFxuICBDb25jZXB0SWQsXG4gIFBvaW50MkQsXG4gIFJvYWRTdGF0ZSxcbiAgUm91dGVJZCxcbiAgU2NyZWVuTW9kZSxcbiAgU2Vhc29uVHlwZSxcbiAgU2ltU25hcHNob3QsXG4gIFNsdWljZUxldmVsLFxuICBUZXJyYWNlU3RhdGUsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEZsb2F0VGV4dEV2ZW50IHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHRleHQ6IHN0cmluZztcbiAgY29sb3I6IHN0cmluZztcbn1cblxuY29uc3QgU0VBU09OX09SREVSOiB7IHR5cGU6IFNlYXNvblR5cGU7IG5hbWU6IHN0cmluZyB9W10gPSBbXG4gIHsgdHlwZTogJ2RyeScsIG5hbWU6ICdEcnkgSGFydmVzdCcgfSxcbiAgeyB0eXBlOiAndHJhZGUnLCBuYW1lOiAnVHJhZGUgRmFpcicgfSxcbiAgeyB0eXBlOiAnbW9uc29vbicsIG5hbWU6ICdNb25zb29uIFN1cmdlJyB9LFxuICB7IHR5cGU6ICdmZXN0aXZhbCcsIG5hbWU6ICdGZXN0aXZhbCBTZWFzb24nIH0sXG5dO1xuXG5jb25zdCBTRUFTT05fRFVSQVRJT05fU0VDID0gMjI7XG5jb25zdCBNQVhfWUVBUlMgPSA1O1xuXG5leHBvcnQgY29uc3QgTEFORE1BUktTID0ge1xuICBzbHVpY2U6IHsgeDogMTAzMCwgeTogMTcwIH0sXG4gIHBvcnQ6IHsgeDogMjcwLCB5OiA3OTAgfSxcbiAgZ3VpbGQ6IHsgeDogOTgwLCB5OiA3NDAgfSxcbiAgdGVtcGxlOiB7IHg6IDEyMjAsIHk6IDYyMCB9LFxuICBmb3J0cmVzczogeyB4OiAxNzEwLCB5OiA2OTAgfSxcbn07XG5cbmZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxBcXVlZHVjdHMoKTogQXF1ZWR1Y3RTdGF0ZVtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogJ3dlc3QnLFxuICAgICAgbmFtZTogJ1dlc3QgVGVycmFjZXMgQXF1ZWR1Y3QnLFxuICAgICAgcG9pbnRzOiBbXG4gICAgICAgIHsgeDogMTAzMCwgeTogMTcwIH0sXG4gICAgICAgIHsgeDogNzkwLCB5OiAyNTUgfSxcbiAgICAgICAgeyB4OiA1NjAsIHk6IDM5MCB9LFxuICAgICAgICB7IHg6IDQxMCwgeTogNTA1IH0sXG4gICAgICBdLFxuICAgICAgc2lsdDogMTIsXG4gICAgICBvdmVyZmxvd2luZzogZmFsc2UsXG4gICAgICBibG9ja2VkOiBmYWxzZSxcbiAgICAgIGJhc2luTW9pc3R1cmU6IDc4LFxuICAgICAgbGlua2VkVGVycmFjZUlkOiAnd2VzdCcsXG4gICAgICBsaW5rZWRTdGVwd2VsbElkOiAnc3RlcHdlbGxfd2VzdCcsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2NlbnRyYWwnLFxuICAgICAgbmFtZTogJ1JveWFsIEJhc2luIEFxdWVkdWN0JyxcbiAgICAgIHBvaW50czogW1xuICAgICAgICB7IHg6IDEwMzAsIHk6IDE3MCB9LFxuICAgICAgICB7IHg6IDEwNjUsIHk6IDMyNSB9LFxuICAgICAgICB7IHg6IDEwMTUsIHk6IDQ1NSB9LFxuICAgICAgICB7IHg6IDg5NSwgeTogNTc1IH0sXG4gICAgICBdLFxuICAgICAgc2lsdDogMTgsXG4gICAgICBvdmVyZmxvd2luZzogZmFsc2UsXG4gICAgICBibG9ja2VkOiBmYWxzZSxcbiAgICAgIGJhc2luTW9pc3R1cmU6IDgyLFxuICAgICAgbGlua2VkVGVycmFjZUlkOiAnY2VudHJhbCcsXG4gICAgICBsaW5rZWRTdGVwd2VsbElkOiAnc3RlcHdlbGxfY2VudHJhbCcsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2Vhc3QnLFxuICAgICAgbmFtZTogJ1VwbGFuZCBHcmFuYXJ5IEFxdWVkdWN0JyxcbiAgICAgIHBvaW50czogW1xuICAgICAgICB7IHg6IDEwMzAsIHk6IDE3MCB9LFxuICAgICAgICB7IHg6IDEzMDAsIHk6IDIzNSB9LFxuICAgICAgICB7IHg6IDE0NzUsIHk6IDM1NSB9LFxuICAgICAgICB7IHg6IDE1NDAsIHk6IDUwMCB9LFxuICAgICAgXSxcbiAgICAgIHNpbHQ6IDEwLFxuICAgICAgb3ZlcmZsb3dpbmc6IGZhbHNlLFxuICAgICAgYmxvY2tlZDogZmFsc2UsXG4gICAgICBiYXNpbk1vaXN0dXJlOiA3NixcbiAgICAgIGxpbmtlZFRlcnJhY2VJZDogJ2Vhc3QnLFxuICAgICAgbGlua2VkU3RlcHdlbGxJZDogJ3N0ZXB3ZWxsX2Vhc3QnLFxuICAgIH0sXG4gIF07XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxUZXJyYWNlcygpOiBUZXJyYWNlU3RhdGVbXSB7XG4gIHJldHVybiBbXG4gICAgeyBpZDogJ3dlc3QnLCBuYW1lOiAnV2VzdCBWYWxsZXkgVGVycmFjZXMnLCB4OiA0MDAsIHk6IDUyNSwgd2l0aGVyZWQ6IGZhbHNlLCBoZWFsdGg6IDg1IH0sXG4gICAgeyBpZDogJ2NlbnRyYWwnLCBuYW1lOiAnUm95YWwgUmljZSBUZXJyYWNlcycsIHg6IDg5MCwgeTogNTkwLCB3aXRoZXJlZDogZmFsc2UsIGhlYWx0aDogOTAgfSxcbiAgICB7IGlkOiAnZWFzdCcsIG5hbWU6ICdFYXN0IEhpbGxzaWRlIFRlcnJhY2VzJywgeDogMTU0NSwgeTogNTIwLCB3aXRoZXJlZDogZmFsc2UsIGhlYWx0aDogODQgfSxcbiAgXTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFNpdGVzKCk6IEJ1aWxkU2l0ZVN0YXRlW10ge1xuICByZXR1cm4gW1xuICAgIHtcbiAgICAgIGlkOiAnc3RlcHdlbGxfd2VzdCcsXG4gICAgICBuYW1lOiAnV2VzdCBTdGVwd2VsbCcsXG4gICAgICBraW5kOiAnc3RlcHdlbGwnLFxuICAgICAgeDogNTYwLFxuICAgICAgeTogNDE1LFxuICAgICAgbGV2ZWw6IDAsXG4gICAgICBtYXhMZXZlbDogMixcbiAgICAgIGJhc2VDb3N0OiA0NSxcbiAgICAgIGxpbmtlZEFxdWVkdWN0OiAnd2VzdCcsXG4gICAgICBkZXNjcmlwdGlvbjogJ0NhcnZlZCBncmFuaXRlIHdhdGVyIHRhbmsgdGhhdCBzdG9yZXMgc3VycGx1cyBmbG93IGFuZCBwcm90ZWN0cyB0aGUgV2VzdCBWYWxsZXkgVGVycmFjZXMgZnJvbSBkcnlpbmcgb3V0LicsXG4gICAgICByZWFsV29ybGROb3RlOiAnV29ya3MgbGlrZSBhIG1vZGVybiB3YXRlciB0b3dlciBvciByYWlud2F0ZXIgY2lzdGVyblx1MjAxNGJ1ZmZlcmluZyBzdXBwbHkgZHVyaW5nIHNob3J0YWdlcy4nLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdzdGVwd2VsbF9jZW50cmFsJyxcbiAgICAgIG5hbWU6ICdSb3lhbCBQdXNoa2FyYW5pIFN0ZXB3ZWxsJyxcbiAgICAgIGtpbmQ6ICdzdGVwd2VsbCcsXG4gICAgICB4OiAxMDkwLFxuICAgICAgeTogNDIwLFxuICAgICAgbGV2ZWw6IDAsXG4gICAgICBtYXhMZXZlbDogMixcbiAgICAgIGJhc2VDb3N0OiA0NSxcbiAgICAgIGxpbmtlZEFxdWVkdWN0OiAnY2VudHJhbCcsXG4gICAgICBkZXNjcmlwdGlvbjogJ0NlbnRyYWwgc3RlcHBlZCBzdG9uZSByZXNlcnZvaXIgcHJvdGVjdGluZyB0aGUgUm95YWwgUmljZSBUZXJyYWNlcyBhbmQgc3VwcGx5aW5nIGNsZWFuIGNpdHkgd2F0ZXIuJyxcbiAgICAgIHJlYWxXb3JsZE5vdGU6ICdIYW1waVx1MjAxOXMgcmVhbCBQdXNoa2FyYW5pcyB3ZXJlIGZlZCBieSBzdG9uZSBhcXVlZHVjdHMgZnJvbSB0aGUgVHVuZ2FiaGFkcmEgUml2ZXIuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnc3RlcHdlbGxfZWFzdCcsXG4gICAgICBuYW1lOiAnVXBsYW5kIFN0ZXB3ZWxsJyxcbiAgICAgIGtpbmQ6ICdzdGVwd2VsbCcsXG4gICAgICB4OiAxMzkwLFxuICAgICAgeTogMzQ1LFxuICAgICAgbGV2ZWw6IDAsXG4gICAgICBtYXhMZXZlbDogMixcbiAgICAgIGJhc2VDb3N0OiA0NSxcbiAgICAgIGxpbmtlZEFxdWVkdWN0OiAnZWFzdCcsXG4gICAgICBkZXNjcmlwdGlvbjogJ0hpZ2hsYW5kIHN0b25lIHRhbmsga2VlcGluZyB0aGUgRWFzdCBIaWxsc2lkZSBUZXJyYWNlcyBncmVlbiBuZWFyIHRoZSBGb3J0cmVzcyBHcmFuYXJ5LicsXG4gICAgICByZWFsV29ybGROb3RlOiAnR3Jhdml0eS1mZWQgdXBsYW5kIHN0b3JhZ2UgcmVkdWNlcyBlbmVyZ3kgbmVlZGVkIHRvIGlycmlnYXRlIHNsb3BlZCBmYXJtcy4nLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdhcnRpc2FuX3NvdXRoJyxcbiAgICAgIG5hbWU6ICdTb3V0aCBBcnRpc2FuIFF1YXJ0ZXInLFxuICAgICAga2luZDogJ2FydGlzYW4nLFxuICAgICAgeDogNzE1LFxuICAgICAgeTogNzg1LFxuICAgICAgbGV2ZWw6IDAsXG4gICAgICBtYXhMZXZlbDogMixcbiAgICAgIGJhc2VDb3N0OiA1NSxcbiAgICAgIGRlc2NyaXB0aW9uOiAnU3RvbmVjdXR0ZXJzLCB3ZWF2ZXJzLCBhbmQgc3BpY2UgcGFja2VycyB3aG8gYWRkIGV4dHJhIEdvbGQgdmFsdWUgdG8gZXZlcnkgcGFzc2luZyBjYXJhdmFuLicsXG4gICAgICByZWFsV29ybGROb3RlOiAnVmFsdWUtYWRkZWQgY3JhZnQgZGlzdHJpY3RzIHR1cm4gcmF3IGltcG9ydHMgaW50byBoaWdoZXItaW5jb21lIGxvY2FsIGdvb2RzLicsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2d1aWxkX21haW4nLFxuICAgICAgbmFtZTogJ0RpYW1vbmQtTWFya2V0IEd1aWxkJyxcbiAgICAgIGtpbmQ6ICdndWlsZCcsXG4gICAgICB4OiA5ODAsXG4gICAgICB5OiA3NDAsXG4gICAgICBsZXZlbDogMSxcbiAgICAgIG1heExldmVsOiAzLFxuICAgICAgYmFzZUNvc3Q6IDY1LFxuICAgICAgZGVzY3JpcHRpb246ICdGYW1vdXMgVmlqYXlhbmFnYXJhIGdlbSBhbmQgdHJhZGUgZ3VpbGQuIFVwZ3JhZGluZyBpbmNyZWFzZXMgR29sZCBlYXJuZWQgZnJvbSBldmVyeSBjYXJhdmFuLicsXG4gICAgICByZWFsV29ybGROb3RlOiAnVHJhZGUgZ3VpbGRzIHNldCBxdWFsaXR5IHN0YW5kYXJkcyBhbmQgY29ubmVjdCBjb2FzdGFsIGltcG9ydGVycyB3aXRoIGlubGFuZCBidXllcnMuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAndGVtcGxlX2h1YicsXG4gICAgICBuYW1lOiAnUm95YWwgVGVtcGxlIFBhdmlsaW9uJyxcbiAgICAgIGtpbmQ6ICd0ZW1wbGUnLFxuICAgICAgeDogMTIyMCxcbiAgICAgIHk6IDYyMCxcbiAgICAgIGxldmVsOiAxLFxuICAgICAgbWF4TGV2ZWw6IDIsXG4gICAgICBiYXNlQ29zdDogNjAsXG4gICAgICBkZXNjcmlwdGlvbjogJ1NhY3JlZCBnb3B1cmFtIGh1YiBhbG9uZyB0aGUgTm9ydGggVGVtcGxlIFJvYWQuIFVwZ3JhZGluZyBib29zdHMgcGFzc2l2ZSBNb3JhbGUgYW5kIGZlc3RpdmFsIHJld2FyZHMuJyxcbiAgICAgIHJlYWxXb3JsZE5vdGU6ICdDaXZpYyBjZW50ZXJzIGFuZCBjdWx0dXJhbCBsYW5kbWFya3MgYW5jaG9yIHB1YmxpYyBsaWZlIGFuZCB0cmFkZSByb3V0ZXMuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnZm9ydHJlc3NfZ3JhbmFyeScsXG4gICAgICBuYW1lOiAnVXBsYW5kIEZvcnRyZXNzIEdyYW5hcnknLFxuICAgICAga2luZDogJ2ZvcnRyZXNzJyxcbiAgICAgIHg6IDE3MTAsXG4gICAgICB5OiA2OTAsXG4gICAgICBsZXZlbDogMSxcbiAgICAgIG1heExldmVsOiAzLFxuICAgICAgYmFzZUNvc3Q6IDcwLFxuICAgICAgZGVzY3JpcHRpb246ICdCb3VsZGVyLXJpbmdlZCByb3lhbCBzdHJvbmdob2xkIHN0b3JpbmcgR3JhaW4gYW5kIEFyYWJpYW4gaG9yc2VzLiBVcGdyYWRpbmcgYWRkcyBtYWpvciBDaGFydGVyIFByb3NwZXJpdHkhJyxcbiAgICAgIHJlYWxXb3JsZE5vdGU6ICdTdHJhdGVnaWMgcmVzZXJ2ZXMgcHJvdGVjdCBjaXRpZXMgZnJvbSBmYW1pbmVzIGFuZCBzdGFiaWxpemUgZm9vZCBwcmljZXMuJyxcbiAgICB9LFxuICBdO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVJbml0aWFsUm9hZHMoKTogUmVjb3JkPFJvdXRlSWQsIFJvYWRTdGF0ZT4ge1xuICByZXR1cm4ge1xuICAgIG5vcnRoOiB7XG4gICAgICBpZDogJ25vcnRoJyxcbiAgICAgIG5hbWU6ICdOb3J0aCBSb3lhbCBUZW1wbGUgUm9hZCcsXG4gICAgICBwb2ludHM6IFtcbiAgICAgICAgeyB4OiAyNzAsIHk6IDc5MCB9LFxuICAgICAgICB7IHg6IDUyMCwgeTogNjc1IH0sXG4gICAgICAgIHsgeDogNzc1LCB5OiA2NzUgfSxcbiAgICAgICAgeyB4OiA5ODAsIHk6IDc0MCB9LFxuICAgICAgICB7IHg6IDEyMjAsIHk6IDYyMCB9LFxuICAgICAgICB7IHg6IDE0NzUsIHk6IDYzNSB9LFxuICAgICAgICB7IHg6IDE3MTAsIHk6IDY5MCB9LFxuICAgICAgXSxcbiAgICAgIHBhdmVkOiBmYWxzZSxcbiAgICAgIGRpc3J1cHRlZDogZmFsc2UsXG4gICAgICBkaXNydXB0VGltZXI6IDAsXG4gICAgfSxcbiAgICBzb3V0aDoge1xuICAgICAgaWQ6ICdzb3V0aCcsXG4gICAgICBuYW1lOiAnU291dGggQ2FueW9uIFRlbXBsZSBSb2FkJyxcbiAgICAgIHBvaW50czogW1xuICAgICAgICB7IHg6IDI3MCwgeTogNzkwIH0sXG4gICAgICAgIHsgeDogNTIwLCB5OiA4NjUgfSxcbiAgICAgICAgeyB4OiA3NDUsIHk6IDgzMCB9LFxuICAgICAgICB7IHg6IDk4MCwgeTogNzQwIH0sXG4gICAgICAgIHsgeDogMTI2NSwgeTogODI1IH0sXG4gICAgICAgIHsgeDogMTUxNSwgeTogODEwIH0sXG4gICAgICAgIHsgeDogMTcxMCwgeTogNjkwIH0sXG4gICAgICBdLFxuICAgICAgcGF2ZWQ6IGZhbHNlLFxuICAgICAgZGlzcnVwdGVkOiBmYWxzZSxcbiAgICAgIGRpc3J1cHRUaW1lcjogMCxcbiAgICB9LFxuICB9O1xufVxuXG5leHBvcnQgY2xhc3MgSGFtcGlTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHJpdmF0ZSBzY3JlZW46IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIGVuZGxlc3NNb2RlID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSB5ZWFyID0gMTtcbiAgcHJpdmF0ZSBzZWFzb25JbmRleCA9IDA7XG4gIHByaXZhdGUgc2Vhc29uVGltZXIgPSAwO1xuXG4gIHByaXZhdGUgZ29sZCA9IDEzNTtcbiAgcHJpdmF0ZSBncmFpbiA9IDg1O1xuICBwcml2YXRlIGhvcnNlcyA9IDQ7XG4gIHByaXZhdGUgbW9yYWxlID0gODI7XG4gIHByaXZhdGUgcHJvc3Blcml0eSA9IDE0O1xuICBwcml2YXRlIHNjb3JlID0gMDtcblxuICBwcml2YXRlIGNhcmF2YW5zRGVsaXZlcmVkID0gMDtcbiAgcHJpdmF0ZSBmZXN0aXZhbHNIb3N0ZWQgPSAwO1xuICBwcml2YXRlIHNpbHRDbGVhcmVkQ291bnQgPSAwO1xuXG4gIHByaXZhdGUgc2x1aWNlTGV2ZWw6IFNsdWljZUxldmVsID0gJ2JhbGFuY2VkJztcbiAgcHJpdmF0ZSBhY3RpdmVSb3V0ZTogUm91dGVJZCA9ICdub3J0aCc7XG5cbiAgcHJpdmF0ZSBhcXVlZHVjdHM6IEFxdWVkdWN0U3RhdGVbXSA9IGNyZWF0ZUluaXRpYWxBcXVlZHVjdHMoKTtcbiAgcHJpdmF0ZSB0ZXJyYWNlczogVGVycmFjZVN0YXRlW10gPSBjcmVhdGVJbml0aWFsVGVycmFjZXMoKTtcbiAgcHJpdmF0ZSBzaXRlczogQnVpbGRTaXRlU3RhdGVbXSA9IGNyZWF0ZUluaXRpYWxTaXRlcygpO1xuICBwcml2YXRlIHJvYWRzOiBSZWNvcmQ8Um91dGVJZCwgUm9hZFN0YXRlPiA9IGNyZWF0ZUluaXRpYWxSb2FkcygpO1xuICBwcml2YXRlIGNhcmF2YW5zOiBDYXJhdmFuU3RhdGVbXSA9IFtdO1xuXG4gIHByaXZhdGUgbmV4dENhcmF2YW5JZCA9IDE7XG4gIHByaXZhdGUgYXV0b0NhcmF2YW5UaW1lciA9IDQ7XG4gIHByaXZhdGUgaGFydmVzdFRpY2tUaW1lciA9IDA7XG4gIHByaXZhdGUgcm9hZEV2ZW50Q29vbGRvd24gPSAyNjtcbiAgcHJpdmF0ZSBwcm9jZXNzaW9uQm9vc3RUaW1lciA9IDA7XG4gIHByaXZhdGUgZmVzdGl2YWxGeFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBlbmRSZWFzb24gPSAnJztcblxuICBwcml2YXRlIHR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gIHByaXZhdGUgdHV0b3JpYWxTdGVwSW5kZXggPSAwO1xuXG4gIHByaXZhdGUgc2VlbkNvbmNlcHRzID0gbmV3IFNldDxDb25jZXB0SWQ+KCk7XG4gIHByaXZhdGUgYWN0aXZlQ29uY2VwdDogQ29uY2VwdElkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYWN0aXZlQWxlcnQ6IHsgdGV4dDogc3RyaW5nOyBzZXZlcml0eTogJ3dhcm4nIHwgJ2luZm8nIH0gfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIC8vIFNwYXduIG9uZSBzY2VuaWMgaW5pdGlhbCBjYXJhdmFuIHNvIHRoZSB0aXRsZSBzY3JlZW4gbWFwIGFscmVhZHkgbG9va3MgYWxpdmVcbiAgICB0aGlzLnNwYXduQ2FyYXZhbih0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUod2l0aFR1dG9yaWFsID0gdHJ1ZSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbmRsZXNzTW9kZSA9IGZhbHNlO1xuICAgIHRoaXMueWVhciA9IDE7XG4gICAgdGhpcy5zZWFzb25JbmRleCA9IDA7XG4gICAgdGhpcy5zZWFzb25UaW1lciA9IDA7XG4gICAgdGhpcy5nb2xkID0gMTM1O1xuICAgIHRoaXMuZ3JhaW4gPSA4NTtcbiAgICB0aGlzLmhvcnNlcyA9IDQ7XG4gICAgdGhpcy5tb3JhbGUgPSA4MjtcbiAgICB0aGlzLnByb3NwZXJpdHkgPSAxNDtcbiAgICB0aGlzLnNjb3JlID0gMTQwO1xuICAgIHRoaXMuY2FyYXZhbnNEZWxpdmVyZWQgPSAwO1xuICAgIHRoaXMuZmVzdGl2YWxzSG9zdGVkID0gMDtcbiAgICB0aGlzLnNpbHRDbGVhcmVkQ291bnQgPSAwO1xuICAgIHRoaXMuc2x1aWNlTGV2ZWwgPSAnYmFsYW5jZWQnO1xuICAgIHRoaXMuYWN0aXZlUm91dGUgPSAnbm9ydGgnO1xuICAgIHRoaXMuYXF1ZWR1Y3RzID0gY3JlYXRlSW5pdGlhbEFxdWVkdWN0cygpO1xuICAgIHRoaXMudGVycmFjZXMgPSBjcmVhdGVJbml0aWFsVGVycmFjZXMoKTtcbiAgICB0aGlzLnNpdGVzID0gY3JlYXRlSW5pdGlhbFNpdGVzKCk7XG4gICAgdGhpcy5yb2FkcyA9IGNyZWF0ZUluaXRpYWxSb2FkcygpO1xuICAgIHRoaXMuY2FyYXZhbnMgPSBbXTtcbiAgICB0aGlzLm5leHRDYXJhdmFuSWQgPSAxO1xuICAgIHRoaXMuYXV0b0NhcmF2YW5UaW1lciA9IDU7XG4gICAgdGhpcy5oYXJ2ZXN0VGlja1RpbWVyID0gMDtcbiAgICB0aGlzLnJvYWRFdmVudENvb2xkb3duID0gMjg7XG4gICAgdGhpcy5wcm9jZXNzaW9uQm9vc3RUaW1lciA9IDA7XG4gICAgdGhpcy5mZXN0aXZhbEZ4VGltZXIgPSAwO1xuICAgIHRoaXMuZW5kUmVhc29uID0gJyc7XG4gICAgdGhpcy5zZWVuQ29uY2VwdHMuY2xlYXIoKTtcbiAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBudWxsO1xuICAgIHRoaXMuYWN0aXZlQWxlcnQgPSBudWxsO1xuICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSB3aXRoVHV0b3JpYWw7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9IDA7XG5cbiAgICB0aGlzLnNwYXduQ2FyYXZhbih0cnVlKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICBpZiAod2l0aFR1dG9yaWFsICYmIFRVVE9SSUFMX1NURVBTWzBdPy5mb2N1c1RhcmdldCkge1xuICAgICAgdGhpcy5lbWl0KCdmb2N1cycsIFRVVE9SSUFMX1NURVBTWzBdLmZvY3VzVGFyZ2V0KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogU2ltU25hcHNob3Qge1xuICAgIGNvbnN0IHNlYXNvbkluZm8gPSBTRUFTT05fT1JERVJbdGhpcy5zZWFzb25JbmRleF07XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgZW5kbGVzc01vZGU6IHRoaXMuZW5kbGVzc01vZGUsXG4gICAgICB5ZWFyOiB0aGlzLnllYXIsXG4gICAgICBzZWFzb25JbmRleDogdGhpcy5zZWFzb25JbmRleCxcbiAgICAgIHNlYXNvbjogc2Vhc29uSW5mby50eXBlLFxuICAgICAgc2Vhc29uTmFtZTogc2Vhc29uSW5mby5uYW1lLFxuICAgICAgc2Vhc29uUHJvZ3Jlc3M6IE1hdGgubWluKDEsIHRoaXMuc2Vhc29uVGltZXIgLyBTRUFTT05fRFVSQVRJT05fU0VDKSxcbiAgICAgIGdvbGQ6IE1hdGguZmxvb3IodGhpcy5nb2xkKSxcbiAgICAgIGdyYWluOiBNYXRoLmZsb29yKHRoaXMuZ3JhaW4pLFxuICAgICAgaG9yc2VzOiB0aGlzLmhvcnNlcyxcbiAgICAgIG1vcmFsZTogTWF0aC5yb3VuZCh0aGlzLm1vcmFsZSksXG4gICAgICBwcm9zcGVyaXR5OiBNYXRoLnJvdW5kKHRoaXMucHJvc3Blcml0eSksXG4gICAgICBzY29yZTogTWF0aC5yb3VuZCh0aGlzLnNjb3JlKSxcbiAgICAgIGNhcmF2YW5zRGVsaXZlcmVkOiB0aGlzLmNhcmF2YW5zRGVsaXZlcmVkLFxuICAgICAgZmVzdGl2YWxzSG9zdGVkOiB0aGlzLmZlc3RpdmFsc0hvc3RlZCxcbiAgICAgIHNpbHRDbGVhcmVkQ291bnQ6IHRoaXMuc2lsdENsZWFyZWRDb3VudCxcbiAgICAgIHNsdWljZUxldmVsOiB0aGlzLnNsdWljZUxldmVsLFxuICAgICAgYWN0aXZlUm91dGU6IHRoaXMuYWN0aXZlUm91dGUsXG4gICAgICBhcXVlZHVjdHM6IHRoaXMuYXF1ZWR1Y3RzLm1hcCgoYSkgPT4gKHsgLi4uYSB9KSksXG4gICAgICB0ZXJyYWNlczogdGhpcy50ZXJyYWNlcy5tYXAoKHQpID0+ICh7IC4uLnQgfSkpLFxuICAgICAgc2l0ZXM6IHRoaXMuc2l0ZXMubWFwKChzKSA9PiAoeyAuLi5zIH0pKSxcbiAgICAgIHJvYWRzOiB7XG4gICAgICAgIG5vcnRoOiB7IC4uLnRoaXMucm9hZHMubm9ydGggfSxcbiAgICAgICAgc291dGg6IHsgLi4udGhpcy5yb2Fkcy5zb3V0aCB9LFxuICAgICAgfSxcbiAgICAgIGNhcmF2YW5zOiB0aGlzLmNhcmF2YW5zLm1hcCgoYykgPT4gKHsgLi4uYyB9KSksXG4gICAgICB0dXRvcmlhbEFjdGl2ZTogdGhpcy50dXRvcmlhbEFjdGl2ZSxcbiAgICAgIHR1dG9yaWFsU3RlcEluZGV4OiB0aGlzLnR1dG9yaWFsU3RlcEluZGV4LFxuICAgICAgYWN0aXZlQ29uY2VwdDogdGhpcy5hY3RpdmVDb25jZXB0LFxuICAgICAgYWN0aXZlQWxlcnQ6IHRoaXMuYWN0aXZlQWxlcnQsXG4gICAgICBmZXN0aXZhbEZ4VGltZXI6IHRoaXMuZmVzdGl2YWxGeFRpbWVyLFxuICAgICAgZW5kUmVhc29uOiB0aGlzLmVuZFJlYXNvbixcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVBhdXNlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5wYXVzZWQgPSAhdGhpcy5wYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsQWN0aXZlKSByZXR1cm47XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXBJbmRleCA8IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwSW5kZXgrKztcbiAgICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1t0aGlzLnR1dG9yaWFsU3RlcEluZGV4XTtcbiAgICAgIGlmIChzdGVwLmZvY3VzVGFyZ2V0KSB0aGlzLmVtaXQoJ2ZvY3VzJywgc3RlcC5mb2N1c1RhcmdldCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIGRpc21pc3NDb25jZXB0KCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBjb250aW51ZUVuZGxlc3MoKTogdm9pZCB7XG4gICAgdGhpcy5lbmRsZXNzTW9kZSA9IHRydWU7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHNldFNsdWljZUxldmVsKGxldmVsOiBTbHVpY2VMZXZlbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNsdWljZUxldmVsID09PSBsZXZlbCkgcmV0dXJuO1xuICAgIHRoaXMuc2x1aWNlTGV2ZWwgPSBsZXZlbDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YXRlcl9mbG93Jyk7XG4gICAgdGhpcy5lbWl0RmxvYXQoTEFORE1BUktTLnNsdWljZS54LCBMQU5ETUFSS1Muc2x1aWNlLnkgLSAyNCwgYFNsdWljZTogJHtsZXZlbC50b1VwcGVyQ2FzZSgpfWAsICcjN2RkM2ZjJyk7XG4gICAgLy8gSW1tZWRpYXRlbHkgcmVsaWV2ZSBvdmVyZmxvdyBpZiBsb3dlcmVkIHRvIGxvd1xuICAgIGlmIChsZXZlbCA9PT0gJ2xvdycpIHtcbiAgICAgIGZvciAoY29uc3QgYXEgb2YgdGhpcy5hcXVlZHVjdHMpIHtcbiAgICAgICAgYXEub3ZlcmZsb3dpbmcgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy51cGRhdGVBbGVydEJhbm5lcigpO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHNldEFjdGl2ZVJvdXRlKHJvdXRlSWQ6IFJvdXRlSWQpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVJvdXRlID0gcm91dGVJZDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIC8vIFJlcm91dGUgYW55IHN0YWxsZWQgY2FyYXZhbnMgb250byB0aGUgbmV3bHkgc2VsZWN0ZWQgcm91dGUgaWYgaXQgaXMgY2xlYXJcbiAgICBjb25zdCB0YXJnZXRSb2FkID0gdGhpcy5yb2Fkc1tyb3V0ZUlkXTtcbiAgICBpZiAoIXRhcmdldFJvYWQuZGlzcnVwdGVkKSB7XG4gICAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jYXJhdmFucykge1xuICAgICAgICBpZiAoYy5zdGFsbGVkKSB7XG4gICAgICAgICAgYy5yb3V0ZUlkID0gcm91dGVJZDtcbiAgICAgICAgICBjLnN0YWxsZWQgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBtaWQgPSB0YXJnZXRSb2FkLnBvaW50c1szXTtcbiAgICB0aGlzLmVtaXRGbG9hdChtaWQueCwgbWlkLnkgLSAzNiwgYFJvdXRlOiAke3JvdXRlSWQgPT09ICdub3J0aCcgPyAnTm9ydGgnIDogJ1NvdXRoJ30gUm9hZGAsICcjZmRlNjhhJyk7XG4gICAgdGhpcy51cGRhdGVBbGVydEJhbm5lcigpO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIGNsZWFyU2lsdChhcXVlZHVjdElkOiBBcXVlZHVjdElkKTogYm9vbGVhbiB7XG4gICAgY29uc3QgYXEgPSB0aGlzLmFxdWVkdWN0cy5maW5kKChhKSA9PiBhLmlkID09PSBhcXVlZHVjdElkKTtcbiAgICBpZiAoIWFxKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IDE1O1xuICAgIGlmIChhcS5zaWx0IDwgMTUgJiYgIWFxLmJsb2NrZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5nb2xkIDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0RmxvYXQoYXEucG9pbnRzWzJdLngsIGFxLnBvaW50c1syXS55LCAnTmVlZCAxNSBHb2xkJywgJyNmODcxNzEnKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuZ29sZCAtPSBjb3N0O1xuICAgIGFxLnNpbHQgPSAwO1xuICAgIGFxLmJsb2NrZWQgPSBmYWxzZTtcbiAgICBhcS5vdmVyZmxvd2luZyA9IGZhbHNlO1xuICAgIGFxLmJhc2luTW9pc3R1cmUgPSBNYXRoLm1pbigxMDAsIGFxLmJhc2luTW9pc3R1cmUgKyAyMik7XG4gICAgdGhpcy5zaWx0Q2xlYXJlZENvdW50Kys7XG4gICAgdGhpcy5zY29yZSArPSAzNTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzaWx0X2NsZWFyJyk7XG4gICAgdGhpcy5lbWl0RmxvYXQoYXEucG9pbnRzWzJdLngsIGFxLnBvaW50c1syXS55IC0gMjAsICdTaWx0IENsZWFyZWQhIC0xNWcnLCAnIzM4YmRmOCcpO1xuICAgIHRoaXMudXBkYXRlQWxlcnRCYW5uZXIoKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBwYXZlUm9hZChyb3V0ZUlkOiBSb3V0ZUlkKTogYm9vbGVhbiB7XG4gICAgY29uc3Qgcm9hZCA9IHRoaXMucm9hZHNbcm91dGVJZF07XG4gICAgaWYgKCFyb2FkIHx8IHJvYWQucGF2ZWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gNDA7XG4gICAgaWYgKHRoaXMuZ29sZCA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdEZsb2F0KHJvYWQucG9pbnRzWzJdLngsIHJvYWQucG9pbnRzWzJdLnksICdOZWVkIDQwIEdvbGQnLCAnI2Y4NzE3MScpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5nb2xkIC09IGNvc3Q7XG4gICAgcm9hZC5wYXZlZCA9IHRydWU7XG4gICAgcm9hZC5kaXNydXB0ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmFkZFByb3NwZXJpdHkoNyk7XG4gICAgdGhpcy5zY29yZSArPSA5MDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdidWlsZCcpO1xuICAgIHRoaXMuZW1pdEZsb2F0KHJvYWQucG9pbnRzWzJdLngsIHJvYWQucG9pbnRzWzJdLnkgLSAyNCwgJ0dyYW5pdGUgUm9hZCBQYXZlZCEgKzclJywgJyNmYmJmMjQnKTtcbiAgICB0aGlzLnVwZGF0ZUFsZXJ0QmFubmVyKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZ2V0U2l0ZVVwZ3JhZGVDb3N0KHNpdGU6IEJ1aWxkU2l0ZVN0YXRlKTogbnVtYmVyIHtcbiAgICByZXR1cm4gc2l0ZS5iYXNlQ29zdCArIHNpdGUubGV2ZWwgKiAyNTtcbiAgfVxuXG4gIHB1YmxpYyBidWlsZE9yVXBncmFkZVNpdGUoc2l0ZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCBzaXRlID0gdGhpcy5zaXRlcy5maW5kKChzKSA9PiBzLmlkID09PSBzaXRlSWQpO1xuICAgIGlmICghc2l0ZSB8fCBzaXRlLmxldmVsID49IHNpdGUubWF4TGV2ZWwpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gdGhpcy5nZXRTaXRlVXBncmFkZUNvc3Qoc2l0ZSk7XG4gICAgaWYgKHRoaXMuZ29sZCA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdEZsb2F0KHNpdGUueCwgc2l0ZS55IC0gMzAsIGBOZWVkICR7Y29zdH0gR29sZGAsICcjZjg3MTcxJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLmdvbGQgLT0gY29zdDtcbiAgICBzaXRlLmxldmVsICs9IDE7XG4gICAgY29uc3QgcHJvc3Blcml0eUdhaW4gPSBzaXRlLmtpbmQgPT09ICdmb3J0cmVzcycgPyAxMSA6IHNpdGUua2luZCA9PT0gJ3N0ZXB3ZWxsJyA/IDcgOiA4O1xuICAgIHRoaXMuYWRkUHJvc3Blcml0eShwcm9zcGVyaXR5R2Fpbik7XG4gICAgdGhpcy5zY29yZSArPSAxMTA7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYnVpbGQnKTtcbiAgICB0aGlzLmVtaXRGbG9hdChzaXRlLngsIHNpdGUueSAtIDQwLCBgJHtzaXRlLm5hbWV9IEx2LiR7c2l0ZS5sZXZlbH0hICske3Byb3NwZXJpdHlHYWlufSVgLCAnIzM0ZDM5OScpO1xuXG4gICAgaWYgKHNpdGUua2luZCA9PT0gJ3N0ZXB3ZWxsJykge1xuICAgICAgLy8gSW1tZWRpYXRlbHkgcmVmaWxsIGxpbmtlZCBiYXNpbiAmIHJldml2ZSB0ZXJyYWNlIGlmIHdpdGhlcmVkXG4gICAgICBpZiAoc2l0ZS5saW5rZWRBcXVlZHVjdCkge1xuICAgICAgICBjb25zdCBhcSA9IHRoaXMuYXF1ZWR1Y3RzLmZpbmQoKGEpID0+IGEuaWQgPT09IHNpdGUubGlua2VkQXF1ZWR1Y3QpO1xuICAgICAgICBpZiAoYXEpIGFxLmJhc2luTW9pc3R1cmUgPSBNYXRoLm1pbigxMDAsIGFxLmJhc2luTW9pc3R1cmUgKyAzNSk7XG4gICAgICAgIGNvbnN0IHRlciA9IHRoaXMudGVycmFjZXMuZmluZCgodCkgPT4gdC5pZCA9PT0gc2l0ZS5saW5rZWRBcXVlZHVjdCk7XG4gICAgICAgIGlmICh0ZXIgJiYgdGVyLndpdGhlcmVkKSB7XG4gICAgICAgICAgdGVyLndpdGhlcmVkID0gZmFsc2U7XG4gICAgICAgICAgdGVyLmhlYWx0aCA9IDc1O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdzdGVwd2VsbCcpO1xuICAgIH1cblxuICAgIHRoaXMudXBkYXRlQWxlcnRCYW5uZXIoKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaENhcmF2YW4oKTogYm9vbGVhbiB7XG4gICAgY29uc3QgY29zdCA9IDIwO1xuICAgIGlmICh0aGlzLmdvbGQgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXRGbG9hdChMQU5ETUFSS1MucG9ydC54LCBMQU5ETUFSS1MucG9ydC55IC0gMzAsICdOZWVkIDIwIEdvbGQnLCAnI2Y4NzE3MScpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuY2FyYXZhbnMubGVuZ3RoID49IDQpIHtcbiAgICAgIHRoaXMuZW1pdEZsb2F0KExBTkRNQVJLUy5wb3J0LngsIExBTkRNQVJLUy5wb3J0LnkgLSAzMCwgJ1JvYWRzIEJ1c3kgKE1heCA0KScsICcjZmRlNjhhJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuZ29sZCAtPSBjb3N0O1xuICAgIHRoaXMuc3Bhd25DYXJhdmFuKGZhbHNlKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYXJhdmFuJyk7XG4gICAgdGhpcy5lbWl0RmxvYXQoTEFORE1BUktTLnBvcnQueCwgTEFORE1BUktTLnBvcnQueSAtIDM2LCAnQ2FyYXZhbiBEaXNwYXRjaGVkIScsICcjZmJiZjI0Jyk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgaG9zdEZlc3RpdmFsKGtpbmQ6ICdqdWJpbGVlJyB8ICdwcm9jZXNzaW9uJyk6IGJvb2xlYW4ge1xuICAgIGlmIChraW5kID09PSAnanViaWxlZScpIHtcbiAgICAgIGlmICh0aGlzLmdyYWluIDwgMzUgfHwgdGhpcy5nb2xkIDwgMjUpIHtcbiAgICAgICAgdGhpcy5lbWl0RmxvYXQoTEFORE1BUktTLnRlbXBsZS54LCBMQU5ETUFSS1MudGVtcGxlLnkgLSAzNiwgJ05lZWQgMzUgR3JhaW4gJiAyNSBHb2xkJywgJyNmODcxNzEnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5ncmFpbiAtPSAzNTtcbiAgICAgIHRoaXMuZ29sZCAtPSAyNTtcbiAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDI0KTtcbiAgICAgIHRoaXMuYWRkUHJvc3Blcml0eSg2KTtcbiAgICAgIC8vIFJldml0YWxpemUgYWxsIHdpdGhlcmVkIGNyb3AgdGVycmFjZXMhXG4gICAgICBmb3IgKGNvbnN0IHRlciBvZiB0aGlzLnRlcnJhY2VzKSB7XG4gICAgICAgIHRlci53aXRoZXJlZCA9IGZhbHNlO1xuICAgICAgICB0ZXIuaGVhbHRoID0gTWF0aC5tYXgodGVyLmhlYWx0aCwgODIpO1xuICAgICAgfVxuICAgICAgZm9yIChjb25zdCBhcSBvZiB0aGlzLmFxdWVkdWN0cykge1xuICAgICAgICBhcS5iYXNpbk1vaXN0dXJlID0gTWF0aC5tYXgoYXEuYmFzaW5Nb2lzdHVyZSwgNzgpO1xuICAgICAgfVxuICAgICAgdGhpcy5lbWl0RmxvYXQoTEFORE1BUktTLnRlbXBsZS54LCBMQU5ETUFSS1MudGVtcGxlLnkgLSA0NSwgJ0hhcnZlc3QgSnViaWxlZSEgKzI0IE1vcmFsZSAmIFJldml2ZWQgQ3JvcHMhJywgJyMzNGQzOTknKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHRoaXMuZ29sZCA8IDQ1KSB7XG4gICAgICAgIHRoaXMuZW1pdEZsb2F0KExBTkRNQVJLUy50ZW1wbGUueCwgTEFORE1BUktTLnRlbXBsZS55IC0gMzYsICdOZWVkIDQ1IEdvbGQnLCAnI2Y4NzE3MScpO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLmdvbGQgLT0gNDU7XG4gICAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb3JhbGUgKyAyMCk7XG4gICAgICB0aGlzLnByb2Nlc3Npb25Cb29zdFRpbWVyID0gMTg7XG4gICAgICB0aGlzLmFkZFByb3NwZXJpdHkoNSk7XG4gICAgICB0aGlzLmVtaXRGbG9hdChMQU5ETUFSS1MudGVtcGxlLngsIExBTkRNQVJLUy50ZW1wbGUueSAtIDQ1LCAnVGVtcGxlIFByb2Nlc3Npb24hICsyMCBNb3JhbGUgJiBUcmFkZSBCb29zdCEnLCAnIzdkZDNmYycpO1xuICAgIH1cblxuICAgIGNvbnN0IHRlbXBsZSA9IHRoaXMuc2l0ZXMuZmluZCgocykgPT4gcy5pZCA9PT0gJ3RlbXBsZV9odWInKTtcbiAgICBpZiAodGVtcGxlICYmIHRlbXBsZS5sZXZlbCA+PSAyKSB7XG4gICAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb3JhbGUgKyA2KTtcbiAgICB9XG5cbiAgICB0aGlzLmZlc3RpdmFsc0hvc3RlZCsrO1xuICAgIHRoaXMuZmVzdGl2YWxGeFRpbWVyID0gNC41O1xuICAgIHRoaXMuc2NvcmUgKz0gMTMwO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2Zlc3RpdmFsJyk7XG4gICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnZmVzdGl2YWwnKTtcbiAgICB0aGlzLnVwZGF0ZUFsZXJ0QmFubmVyKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQ2FyYXZhbihmcmVlOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgY2FyZ29zOiBBcnJheTwnaG9yc2VzJyB8ICdzcGljZXMnIHwgJ2RpYW1vbmRzJz4gPSBbJ2hvcnNlcycsICdzcGljZXMnLCAnZGlhbW9uZHMnXTtcbiAgICBjb25zdCBjYXJnbyA9IGNhcmdvc1t0aGlzLm5leHRDYXJhdmFuSWQgJSBjYXJnb3MubGVuZ3RoXTtcbiAgICBjb25zdCBndWlsZCA9IHRoaXMuc2l0ZXMuZmluZCgocykgPT4gcy5pZCA9PT0gJ2d1aWxkX21haW4nKTtcbiAgICBjb25zdCBhcnRpc2FuID0gdGhpcy5zaXRlcy5maW5kKChzKSA9PiBzLmlkID09PSAnYXJ0aXNhbl9zb3V0aCcpO1xuICAgIGNvbnN0IGJhc2VWYWwgPSAzMiArICgoZ3VpbGQ/LmxldmVsID8/IDEpIC0gMSkgKiAxNCArIChhcnRpc2FuPy5sZXZlbCA/PyAwKSAqIDEwO1xuICAgIHRoaXMuY2FyYXZhbnMucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0Q2FyYXZhbklkKyssXG4gICAgICByb3V0ZUlkOiB0aGlzLmFjdGl2ZVJvdXRlLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBzcGVlZDogZnJlZSA/IDAuMDU1IDogMC4wNjgsXG4gICAgICBjYXJnbyxcbiAgICAgIGdvbGRWYWx1ZTogYmFzZVZhbCxcbiAgICAgIHN0YWxsZWQ6IGZhbHNlLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKE1hdGgubWF4KGR0U2Vjb25kcywgMCksIDAuMjUpO1xuICAgIGlmIChkdCA8PSAwKSByZXR1cm47XG5cbiAgICAvLyBPbiB0aXRsZSBzY3JlZW4sIGdlbnRseSBhbmltYXRlIHRoZSBzY2VuaWMgY2FyYXZhbiB3aXRob3V0IGNoYW5naW5nIGdhbWUgc3RhdHNcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNhcmF2YW5zKSB7XG4gICAgICAgIGMucHJvZ3Jlc3MgKz0gYy5zcGVlZCAqIGR0ICogMC43O1xuICAgICAgICBpZiAoYy5wcm9ncmVzcyA+PSAxKSBjLnByb2dyZXNzID0gMDtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCB8fCB0aGlzLmFjdGl2ZUNvbmNlcHQgIT09IG51bGwgfHwgdGhpcy50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmZlc3RpdmFsRnhUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuZmVzdGl2YWxGeFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5mZXN0aXZhbEZ4VGltZXIgLSBkdCk7XG4gICAgfVxuICAgIGlmICh0aGlzLnByb2Nlc3Npb25Cb29zdFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5wcm9jZXNzaW9uQm9vc3RUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMucHJvY2Vzc2lvbkJvb3N0VGltZXIgLSBkdCk7XG4gICAgfVxuXG4gICAgLy8gMS4gU2Vhc29uICYgWWVhciBwcm9ncmVzc2lvblxuICAgIGNvbnN0IGN1cnJlbnRTZWFzb24gPSBTRUFTT05fT1JERVJbdGhpcy5zZWFzb25JbmRleF0udHlwZTtcbiAgICB0aGlzLnNlYXNvblRpbWVyICs9IGR0O1xuICAgIGlmICh0aGlzLnNlYXNvblRpbWVyID49IFNFQVNPTl9EVVJBVElPTl9TRUMpIHtcbiAgICAgIHRoaXMuc2Vhc29uVGltZXIgLT0gU0VBU09OX0RVUkFUSU9OX1NFQztcbiAgICAgIHRoaXMuc2Vhc29uSW5kZXggPSAodGhpcy5zZWFzb25JbmRleCArIDEpICUgU0VBU09OX09SREVSLmxlbmd0aDtcbiAgICAgIGlmICh0aGlzLnNlYXNvbkluZGV4ID09PSAwKSB7XG4gICAgICAgIHRoaXMueWVhcisrO1xuICAgICAgICBpZiAoIXRoaXMuZW5kbGVzc01vZGUgJiYgdGhpcy55ZWFyID4gTUFYX1lFQVJTKSB7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoXG4gICAgICAgICAgICAnRml2ZSB5ZWFycyBoYXZlIHBhc3NlZCBiZWZvcmUgSGFtcGkgcmVhY2hlZCAxMDAlIFJveWFsIENoYXJ0ZXIgUHJvc3Blcml0eS4gVHJ5IHVwZ3JhZGluZyBTdGVwd2VsbHMsIHRoZSBEaWFtb25kIEd1aWxkLCBhbmQgdGhlIFVwbGFuZCBGb3J0cmVzcyBlYXJsaWVyISdcbiAgICAgICAgICApO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgY29uc3QgbmV4dFNlYXNvbiA9IFNFQVNPTl9PUkRFUlt0aGlzLnNlYXNvbkluZGV4XS50eXBlO1xuICAgICAgaWYgKG5leHRTZWFzb24gPT09ICdtb25zb29uJykge1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdtb25zb29uJyk7XG4gICAgICB9IGVsc2UgaWYgKG5leHRTZWFzb24gPT09ICdmZXN0aXZhbCcpIHtcbiAgICAgICAgdGhpcy5lbWl0RmxvYXQoTEFORE1BUktTLnRlbXBsZS54LCBMQU5ETUFSS1MudGVtcGxlLnkgLSAzMCwgJ0Zlc3RpdmFsIFNlYXNvbiEgVHJhZGUgJiBNb3JhbGUgQm9udXMnLCAnI2ZiYmYyNCcpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIEFxdWVkdWN0IHdhdGVyIGZsb3csIHNpbHQgYnVpbGR1cCwgb3ZlcmZsb3cgJiBiYXNpbiBtb2lzdHVyZVxuICAgIGNvbnN0IGlzTW9uc29vbiA9IGN1cnJlbnRTZWFzb24gPT09ICdtb25zb29uJztcbiAgICBjb25zdCBpc0RyeSA9IGN1cnJlbnRTZWFzb24gPT09ICdkcnknO1xuXG4gICAgZm9yIChjb25zdCBhcSBvZiB0aGlzLmFxdWVkdWN0cykge1xuICAgICAgY29uc3Qgc3RlcHdlbGwgPSB0aGlzLnNpdGVzLmZpbmQoKHMpID0+IHMuaWQgPT09IGFxLmxpbmtlZFN0ZXB3ZWxsSWQpO1xuICAgICAgY29uc3Qgc3RlcHdlbGxMdiA9IHN0ZXB3ZWxsPy5sZXZlbCA/PyAwO1xuXG4gICAgICAvLyBTaWx0IGJ1aWxkdXAgcmF0ZVxuICAgICAgbGV0IHNpbHRSYXRlID0gdGhpcy5zbHVpY2VMZXZlbCA9PT0gJ2hpZ2gnID8gMy4yIDogdGhpcy5zbHVpY2VMZXZlbCA9PT0gJ2JhbGFuY2VkJyA/IDEuODUgOiAwLjg7XG4gICAgICBpZiAoaXNNb25zb29uKSBzaWx0UmF0ZSArPSAxLjM7XG4gICAgICBpZiAoc3RlcHdlbGxMdiA+IDApIHNpbHRSYXRlICo9IDAuODI7XG4gICAgICBhcS5zaWx0ID0gTWF0aC5taW4oMTAwLCBhcS5zaWx0ICsgc2lsdFJhdGUgKiBkdCk7XG5cbiAgICAgIGlmIChhcS5zaWx0ID49IDcwICYmICFhcS5ibG9ja2VkKSB7XG4gICAgICAgIGFxLmJsb2NrZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdzaWx0Jyk7XG4gICAgICB9XG5cbiAgICAgIC8vIE1vbnNvb24gb3ZlcmZsb3cgcmlza1xuICAgICAgY29uc3Qgc2hvdWxkT3ZlcmZsb3cgPVxuICAgICAgICBpc01vbnNvb24gJiZcbiAgICAgICAgKCh0aGlzLnNsdWljZUxldmVsID09PSAnaGlnaCcgJiYgYXEuc2lsdCA+PSAyNSkgfHxcbiAgICAgICAgICAodGhpcy5zbHVpY2VMZXZlbCA9PT0gJ2JhbGFuY2VkJyAmJiBhcS5zaWx0ID49IDU1KSk7XG4gICAgICBpZiAoc2hvdWxkT3ZlcmZsb3cgJiYgIWFxLm92ZXJmbG93aW5nKSB7XG4gICAgICAgIGFxLm92ZXJmbG93aW5nID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnbW9uc29vbicpO1xuICAgICAgfSBlbHNlIGlmICghaXNNb25zb29uICYmIGFxLm92ZXJmbG93aW5nKSB7XG4gICAgICAgIGFxLm92ZXJmbG93aW5nID0gZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIC8vIEJhc2luIG1vaXN0dXJlIGNhbGN1bGF0aW9uXG4gICAgICBsZXQgbW9pc3R1cmVEZWx0YSA9IDA7XG4gICAgICBpZiAoYXEuYmxvY2tlZCkge1xuICAgICAgICBtb2lzdHVyZURlbHRhID0gc3RlcHdlbGxMdiA+PSAyID8gLTEuNCA6IHN0ZXB3ZWxsTHYgPT09IDEgPyAtMi44IDogLTYuMjtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zbHVpY2VMZXZlbCA9PT0gJ2xvdycpIHtcbiAgICAgICAgbW9pc3R1cmVEZWx0YSA9IGlzTW9uc29vbiA/IDMuMCA6IHN0ZXB3ZWxsTHYgPiAwID8gLTAuNiA6IC0yLjY7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuc2x1aWNlTGV2ZWwgPT09ICdiYWxhbmNlZCcpIHtcbiAgICAgICAgbW9pc3R1cmVEZWx0YSA9IGlzRHJ5ID8gKHN0ZXB3ZWxsTHYgPiAwID8gMS44IDogMC42KSA6IDIuNjtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG1vaXN0dXJlRGVsdGEgPSA0LjY7XG4gICAgICB9XG4gICAgICBpZiAoYXEub3ZlcmZsb3dpbmcpIHtcbiAgICAgICAgLy8gT3ZlcmZsb3cgZGFtYWdlcyBtb3JhbGUgJiB3YXN0ZXMgd2F0ZXIgY29udHJvbFxuICAgICAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWF4KDAsIHRoaXMubW9yYWxlIC0gMS4zICogZHQpO1xuICAgICAgfVxuXG4gICAgICBhcS5iYXNpbk1vaXN0dXJlID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBhcS5iYXNpbk1vaXN0dXJlICsgbW9pc3R1cmVEZWx0YSAqIGR0KSk7XG5cbiAgICAgIC8vIExpbmtlZCBjcm9wIHRlcnJhY2Ugc3RhdGVcbiAgICAgIGNvbnN0IHRlciA9IHRoaXMudGVycmFjZXMuZmluZCgodCkgPT4gdC5pZCA9PT0gYXEubGlua2VkVGVycmFjZUlkKTtcbiAgICAgIGlmICh0ZXIpIHtcbiAgICAgICAgaWYgKGFxLmJhc2luTW9pc3R1cmUgPCAyNSkge1xuICAgICAgICAgIHRlci5oZWFsdGggPSBNYXRoLm1heCgwLCB0ZXIuaGVhbHRoIC0gNy41ICogZHQpO1xuICAgICAgICAgIGlmICh0ZXIuaGVhbHRoIDw9IDMwICYmICF0ZXIud2l0aGVyZWQpIHtcbiAgICAgICAgICAgIHRlci53aXRoZXJlZCA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnd2l0aGVyZWQnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoYXEuYmFzaW5Nb2lzdHVyZSA+IDU1KSB7XG4gICAgICAgICAgdGVyLmhlYWx0aCA9IE1hdGgubWluKDEwMCwgdGVyLmhlYWx0aCArIDQuNSAqIGR0KTtcbiAgICAgICAgICBpZiAodGVyLndpdGhlcmVkICYmIHRlci5oZWFsdGggPj0gNzIpIHtcbiAgICAgICAgICAgIHRlci53aXRoZXJlZCA9IGZhbHNlO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFBlcmlvZGljIEhhcnZlc3QgJiBDaXZpYyBVcGtlZXAgKGV2ZXJ5IDMgc2Vjb25kcylcbiAgICB0aGlzLmhhcnZlc3RUaWNrVGltZXIgKz0gZHQ7XG4gICAgaWYgKHRoaXMuaGFydmVzdFRpY2tUaW1lciA+PSAzLjApIHtcbiAgICAgIHRoaXMuaGFydmVzdFRpY2tUaW1lciAtPSAzLjA7XG4gICAgICBjb25zdCBoZWFsdGh5Q291bnQgPSB0aGlzLnRlcnJhY2VzLmZpbHRlcigodCkgPT4gIXQud2l0aGVyZWQpLmxlbmd0aDtcbiAgICAgIGNvbnN0IHdpdGhlcmVkQ291bnQgPSB0aGlzLnRlcnJhY2VzLmxlbmd0aCAtIGhlYWx0aHlDb3VudDtcbiAgICAgIGNvbnN0IGZvcnRyZXNzID0gdGhpcy5zaXRlcy5maW5kKChzKSA9PiBzLmlkID09PSAnZm9ydHJlc3NfZ3JhbmFyeScpO1xuICAgICAgY29uc3QgdGVtcGxlID0gdGhpcy5zaXRlcy5maW5kKChzKSA9PiBzLmlkID09PSAndGVtcGxlX2h1YicpO1xuXG4gICAgICBjb25zdCBncmFpblByb2R1Y2VkID0gaGVhbHRoeUNvdW50ICogKGlzRHJ5ID8gMy4yIDogNC4yKSArIChmb3J0cmVzcyA/IGZvcnRyZXNzLmxldmVsICogMS4yIDogMCk7XG4gICAgICBjb25zdCBjaXR5Q29uc3VtcHRpb24gPSA0LjU7XG4gICAgICB0aGlzLmdyYWluID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMzAwLCB0aGlzLmdyYWluICsgZ3JhaW5Qcm9kdWNlZCAtIGNpdHlDb25zdW1wdGlvbikpO1xuXG4gICAgICAvLyBNb3JhbGUgZHJpZnRcbiAgICAgIGxldCBtb3JhbGVEZWx0YSA9IDA7XG4gICAgICBpZiAod2l0aGVyZWRDb3VudCA+IDApIG1vcmFsZURlbHRhIC09IHdpdGhlcmVkQ291bnQgKiAyLjI7XG4gICAgICBlbHNlIG1vcmFsZURlbHRhICs9IDAuNjtcbiAgICAgIGlmICh0aGlzLmdyYWluIDwgMjApIG1vcmFsZURlbHRhIC09IDMuMjtcbiAgICAgIGlmICh0ZW1wbGUgJiYgdGVtcGxlLmxldmVsID49IDIpIG1vcmFsZURlbHRhICs9IDAuODtcbiAgICAgIGlmIChjdXJyZW50U2Vhc29uID09PSAnZmVzdGl2YWwnKSBtb3JhbGVEZWx0YSArPSAxLjA7XG5cbiAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIG1vcmFsZURlbHRhKSk7XG5cbiAgICAgIC8vIEdlbnRsZSBwYXNzaXZlIHByb3NwZXJpdHkgaWYgY2l0eSBpcyBoZWFsdGh5ICYgaGlnaCBtb3JhbGVcbiAgICAgIGlmICh3aXRoZXJlZENvdW50ID09PSAwICYmIHRoaXMubW9yYWxlID49IDc1KSB7XG4gICAgICAgIHRoaXMuYWRkUHJvc3Blcml0eSgwLjYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIFRlbXBsZSBSb2FkIERpc3J1cHRpb25zIChzdXBwbHkgY2hhaW4gY2hhbGxlbmdlKVxuICAgIHRoaXMucm9hZEV2ZW50Q29vbGRvd24gLT0gZHQ7XG4gICAgaWYgKHRoaXMucm9hZEV2ZW50Q29vbGRvd24gPD0gMCkge1xuICAgICAgdGhpcy5yb2FkRXZlbnRDb29sZG93biA9IGlzTW9uc29vbiA/IDI0IDogMzQ7XG4gICAgICBjb25zdCB0YXJnZXRSb2FkID0gdGhpcy5yb2Fkc1t0aGlzLmFjdGl2ZVJvdXRlXTtcbiAgICAgIGlmICghdGFyZ2V0Um9hZC5kaXNydXB0ZWQgJiYgIXRhcmdldFJvYWQucGF2ZWQpIHtcbiAgICAgICAgdGFyZ2V0Um9hZC5kaXNydXB0ZWQgPSB0cnVlO1xuICAgICAgICB0YXJnZXRSb2FkLmRpc3J1cHRUaW1lciA9IDE4O1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdyZXJvdXRlJyk7XG4gICAgICB9IGVsc2UgaWYgKCF0YXJnZXRSb2FkLmRpc3J1cHRlZCAmJiB0YXJnZXRSb2FkLnBhdmVkICYmIGlzTW9uc29vbikge1xuICAgICAgICAvLyBQYXZlZCByb2FkcyByZXNpc3Qgbm9ybWFsIGRpc3J1cHRpb25zLCBvbmx5IGJyaWVmIG1vbnNvb24gd2FzaG91dFxuICAgICAgICB0YXJnZXRSb2FkLmRpc3J1cHRlZCA9IHRydWU7XG4gICAgICAgIHRhcmdldFJvYWQuZGlzcnVwdFRpbWVyID0gMTA7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ3Jlcm91dGUnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHJJZCBvZiBbJ25vcnRoJywgJ3NvdXRoJ10gYXMgUm91dGVJZFtdKSB7XG4gICAgICBjb25zdCByb2FkID0gdGhpcy5yb2Fkc1tySWRdO1xuICAgICAgaWYgKHJvYWQuZGlzcnVwdGVkKSB7XG4gICAgICAgIHJvYWQuZGlzcnVwdFRpbWVyIC09IGR0O1xuICAgICAgICBpZiAocm9hZC5kaXNydXB0VGltZXIgPD0gMCkge1xuICAgICAgICAgIHJvYWQuZGlzcnVwdGVkID0gZmFsc2U7XG4gICAgICAgICAgcm9hZC5kaXNydXB0VGltZXIgPSAwO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gQXV0by1DYXJhdmFuIERpc3BhdGNoICYgTW92ZW1lbnRcbiAgICB0aGlzLmF1dG9DYXJhdmFuVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuYXV0b0NhcmF2YW5UaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmF1dG9DYXJhdmFuVGltZXIgPSBjdXJyZW50U2Vhc29uID09PSAndHJhZGUnID8gMTEgOiAxNTtcbiAgICAgIGlmICh0aGlzLmNhcmF2YW5zLmxlbmd0aCA8IDMpIHtcbiAgICAgICAgdGhpcy5zcGF3bkNhcmF2YW4odHJ1ZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuY2FyYXZhbnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmNhcmF2YW5zW2ldO1xuICAgICAgY29uc3Qgcm9hZCA9IHRoaXMucm9hZHNbYy5yb3V0ZUlkXTtcbiAgICAgIGlmIChyb2FkLmRpc3J1cHRlZCkge1xuICAgICAgICBjLnN0YWxsZWQgPSB0cnVlO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGMuc3RhbGxlZCA9IGZhbHNlO1xuICAgICAgY29uc3Qgc3BlZWRNdWx0ID1cbiAgICAgICAgKHJvYWQucGF2ZWQgPyAxLjQgOiAxLjApICogKHRoaXMucHJvY2Vzc2lvbkJvb3N0VGltZXIgPiAwID8gMS4zIDogMS4wKTtcbiAgICAgIGMucHJvZ3Jlc3MgKz0gYy5zcGVlZCAqIHNwZWVkTXVsdCAqIGR0O1xuXG4gICAgICBpZiAoYy5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIC8vIERlbGl2ZXJlZCB0byBVcGxhbmQgRm9ydHJlc3MgR3JhbmFyeSFcbiAgICAgICAgY29uc3QgYm9vc3QgPSB0aGlzLnByb2Nlc3Npb25Cb29zdFRpbWVyID4gMCA/IDEuMyA6IDEuMDtcbiAgICAgICAgY29uc3QgZWFybmVkR29sZCA9IE1hdGgucm91bmQoYy5nb2xkVmFsdWUgKiBib29zdCk7XG4gICAgICAgIHRoaXMuZ29sZCArPSBlYXJuZWRHb2xkO1xuICAgICAgICB0aGlzLmhvcnNlcyArPSAxO1xuICAgICAgICB0aGlzLmdyYWluID0gTWF0aC5taW4oMzAwLCB0aGlzLmdyYWluICsgOCk7XG4gICAgICAgIHRoaXMuY2FyYXZhbnNEZWxpdmVyZWQrKztcbiAgICAgICAgdGhpcy5hZGRQcm9zcGVyaXR5KDMuMik7XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gNjUgKyBlYXJuZWRHb2xkO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYXJhdmFuJyk7XG4gICAgICAgIHRoaXMuZW1pdEZsb2F0KFxuICAgICAgICAgIExBTkRNQVJLUy5mb3J0cmVzcy54LFxuICAgICAgICAgIExBTkRNQVJLUy5mb3J0cmVzcy55IC0gNDUsXG4gICAgICAgICAgYCske2Vhcm5lZEdvbGR9ZyAgKzEgSG9yc2VgLFxuICAgICAgICAgICcjZmJiZjI0J1xuICAgICAgICApO1xuICAgICAgICB0aGlzLmNhcmF2YW5zLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA2LiBDaGVjayBMb3NzIENvbmRpdGlvbnNcbiAgICBpZiAodGhpcy5tb3JhbGUgPD0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoXG4gICAgICAgICdDaXZpYyBNb3JhbGUgZmVsbCB0byAwJS4gS2VlcCBhcXVlZHVjdHMgZmxvd2luZywgYnVpbGQgU3RlcHdlbGxzLCBhbmQgaG9zdCBIYXJ2ZXN0IEp1YmlsZWVzIHdoZW5ldmVyIHRlcnJhY2VzIGRyeSBvdXQhJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuZ3JhaW4gPD0gMCAmJiB0aGlzLmdvbGQgPCAxNSkge1xuICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoXG4gICAgICAgICdUaGUgVXBsYW5kIEZvcnRyZXNzIEdyYW5hcnkgcmFuIG91dCBvZiBHcmFpbiB3aXRoIG5vIEdvbGQgbGVmdCB0byBjbGVhciBjaGFubmVscy4gQmFsYW5jZSB3YXRlciBmbG93IGFuZCBrZWVwIGNhcmF2YW5zIGRlbGl2ZXJpbmchJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZUFsZXJ0QmFubmVyKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIGFkZFByb3NwZXJpdHkoYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnByb3NwZXJpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMucHJvc3Blcml0eSArIGFtb3VudCk7XG4gICAgaWYgKCF0aGlzLmVuZGxlc3NNb2RlICYmIHRoaXMucHJvc3Blcml0eSA+PSAxMDAgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICB0aGlzLnNjb3JlICs9IDUwMCArIE1hdGgucm91bmQodGhpcy5tb3JhbGUgKiA1KTtcbiAgICAgIHRoaXMuZW5kUmVhc29uID1cbiAgICAgICAgJ0hhbXBpIGhhcyBibG9zc29tZWQgaW50byB0aGUgamV3ZWwgb2YgdGhlIERlY2NhbiEgWW91ciByaXZlciBhcXVlZHVjdHMsIGdyYW5pdGUgc3RlcHdlbGxzLCBhbmQgcmVyb3V0ZWQgQXJhYmlhbiBob3JzZSBjYXJhdmFucyBmdWxmaWxsZWQgdGhlIFJveWFsIENoYXJ0ZXIuJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3ZpY3RvcnknKTtcbiAgICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckdhbWVPdmVyKHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMuZW5kUmVhc29uID0gcmVhc29uO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJDb25jZXB0KGlkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWVuQ29uY2VwdHMuaGFzKGlkKSB8fCB0aGlzLnR1dG9yaWFsQWN0aXZlKSByZXR1cm47XG4gICAgdGhpcy5zZWVuQ29uY2VwdHMuYWRkKGlkKTtcbiAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBpZDtcbiAgICB0aGlzLmVtaXQoJ2NvbmNlcHQnLCBpZCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUFsZXJ0QmFubmVyKCk6IHZvaWQge1xuICAgIGNvbnN0IGJsb2NrZWRBcSA9IHRoaXMuYXF1ZWR1Y3RzLmZpbmQoKGEpID0+IGEuYmxvY2tlZCk7XG4gICAgY29uc3Qgb3ZlcmZsb3dBcSA9IHRoaXMuYXF1ZWR1Y3RzLmZpbmQoKGEpID0+IGEub3ZlcmZsb3dpbmcpO1xuICAgIGNvbnN0IGRpc3J1cHRlZFJvYWQgPSB0aGlzLnJvYWRzW3RoaXMuYWN0aXZlUm91dGVdLmRpc3J1cHRlZCA/IHRoaXMucm9hZHNbdGhpcy5hY3RpdmVSb3V0ZV0gOiBudWxsO1xuICAgIGNvbnN0IHdpdGhlcmVkID0gdGhpcy50ZXJyYWNlcy5maW5kKCh0KSA9PiB0LndpdGhlcmVkKTtcblxuICAgIGlmIChvdmVyZmxvd0FxKSB7XG4gICAgICB0aGlzLmFjdGl2ZUFsZXJ0ID0ge1xuICAgICAgICB0ZXh0OiBgXHVEODNDXHVERjBBIE1vbnNvb24gT3ZlcmZsb3cgaW4gJHtvdmVyZmxvd0FxLm5hbWV9ISBMb3dlciBTbHVpY2UgRmxvdyB0byBMT1cgdG8gc3RvcCBmbG9vZCBkYW1hZ2UuYCxcbiAgICAgICAgc2V2ZXJpdHk6ICd3YXJuJyxcbiAgICAgIH07XG4gICAgfSBlbHNlIGlmIChibG9ja2VkQXEpIHtcbiAgICAgIHRoaXMuYWN0aXZlQWxlcnQgPSB7XG4gICAgICAgIHRleHQ6IGBcdUQ4M0RcdURDQTcgU2lsdCBCbG9ja2VkICR7YmxvY2tlZEFxLm5hbWV9ISBUYXAgdGhlIHB1bHNpbmcgYmx1ZSBjaGFubmVsIHRvIENsZWFyIFNpbHQgKDE1IEdvbGQpLmAsXG4gICAgICAgIHNldmVyaXR5OiAnd2FybicsXG4gICAgICB9O1xuICAgIH0gZWxzZSBpZiAoZGlzcnVwdGVkUm9hZCkge1xuICAgICAgY29uc3QgYWx0ID0gdGhpcy5hY3RpdmVSb3V0ZSA9PT0gJ25vcnRoJyA/ICdTb3V0aCBSb2FkJyA6ICdOb3J0aCBSb2FkJztcbiAgICAgIHRoaXMuYWN0aXZlQWxlcnQgPSB7XG4gICAgICAgIHRleHQ6IGBcdUQ4M0RcdURFRTQgJHtkaXNydXB0ZWRSb2FkLm5hbWV9IGlzIGRpc3J1cHRlZCEgU3dpdGNoIFRyYWRlIFJvdXRlIHRvICR7YWx0fSB0byBrZWVwIGNhcmF2YW5zIG1vdmluZy5gLFxuICAgICAgICBzZXZlcml0eTogJ3dhcm4nLFxuICAgICAgfTtcbiAgICB9IGVsc2UgaWYgKHdpdGhlcmVkKSB7XG4gICAgICB0aGlzLmFjdGl2ZUFsZXJ0ID0ge1xuICAgICAgICB0ZXh0OiBgXHVEODNDXHVERjNFICR7d2l0aGVyZWQubmFtZX0gd2l0aGVyZWQgZnJvbSBhIGRyeSBiYXNpbiEgUmVzdG9yZSB3YXRlciBvciBob3N0IGEgSGFydmVzdCBKdWJpbGVlLmAsXG4gICAgICAgIHNldmVyaXR5OiAnd2FybicsXG4gICAgICB9O1xuICAgIH0gZWxzZSBpZiAoU0VBU09OX09SREVSW3RoaXMuc2Vhc29uSW5kZXhdLnR5cGUgPT09ICdtb25zb29uJykge1xuICAgICAgdGhpcy5hY3RpdmVBbGVydCA9IHtcbiAgICAgICAgdGV4dDogYFx1RDgzQ1x1REYyNyBNb25zb29uIFN1cmdlIGFjdGl2ZSBcdTIwMTQga2VlcCBTbHVpY2UgRmxvdyBvbiBMT1cgdG8gcHJldmVudCBhcXVlZHVjdCBvdmVyZmxvdy5gLFxuICAgICAgICBzZXZlcml0eTogJ2luZm8nLFxuICAgICAgfTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hY3RpdmVBbGVydCA9IG51bGw7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBlbWl0RmxvYXQoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnZmxvYXRUZXh0JywgeyB4LCB5LCB0ZXh0LCBjb2xvciB9IGFzIEZsb2F0VGV4dEV2ZW50KTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdENoYW5nZSgpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhbXBsZVBvbHlsaW5lKHBvaW50czogUG9pbnQyRFtdLCB0OiBudW1iZXIpOiBQb2ludDJEIHtcbiAgaWYgKHBvaW50cy5sZW5ndGggPT09IDApIHJldHVybiB7IHg6IDAsIHk6IDAgfTtcbiAgaWYgKHBvaW50cy5sZW5ndGggPT09IDEpIHJldHVybiBwb2ludHNbMF07XG4gIGNvbnN0IGNsYW1wZWQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB0KSk7XG4gIGNvbnN0IHNlZ0xlbmd0aHM6IG51bWJlcltdID0gW107XG4gIGxldCB0b3RhbCA9IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgIGNvbnN0IGR4ID0gcG9pbnRzW2kgKyAxXS54IC0gcG9pbnRzW2ldLng7XG4gICAgY29uc3QgZHkgPSBwb2ludHNbaSArIDFdLnkgLSBwb2ludHNbaV0ueTtcbiAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgc2VnTGVuZ3Rocy5wdXNoKGxlbik7XG4gICAgdG90YWwgKz0gbGVuO1xuICB9XG4gIGxldCB0YXJnZXQgPSBjbGFtcGVkICogdG90YWw7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgc2VnTGVuZ3Rocy5sZW5ndGg7IGkrKykge1xuICAgIGlmICh0YXJnZXQgPD0gc2VnTGVuZ3Roc1tpXSB8fCBpID09PSBzZWdMZW5ndGhzLmxlbmd0aCAtIDEpIHtcbiAgICAgIGNvbnN0IGxvY2FsVCA9IHNlZ0xlbmd0aHNbaV0gPiAwID8gdGFyZ2V0IC8gc2VnTGVuZ3Roc1tpXSA6IDA7XG4gICAgICByZXR1cm4ge1xuICAgICAgICB4OiBwb2ludHNbaV0ueCArIChwb2ludHNbaSArIDFdLnggLSBwb2ludHNbaV0ueCkgKiBsb2NhbFQsXG4gICAgICAgIHk6IHBvaW50c1tpXS55ICsgKHBvaW50c1tpICsgMV0ueSAtIHBvaW50c1tpXS55KSAqIGxvY2FsVCxcbiAgICAgIH07XG4gICAgfVxuICAgIHRhcmdldCAtPSBzZWdMZW5ndGhzW2ldO1xuICB9XG4gIHJldHVybiBwb2ludHNbcG9pbnRzLmxlbmd0aCAtIDFdO1xufVxuIiwgImltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgQ09OQ0VQVF9XSVpBUkRTLCBHTE9TU0FSWV9FTlRSSUVTLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4vZWR1Y2F0aW9uJztcbmltcG9ydCB7IE1hcFNlbGVjdGlvbiB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IEhhbXBpU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltJztcbmltcG9ydCB7IENvbmNlcHRJZCwgU2ltU25hcHNob3QgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gJChpZDogc3RyaW5nKTogSFRNTEVsZW1lbnQge1xuICBjb25zdCBlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKTtcbiAgaWYgKCFlbCkgdGhyb3cgbmV3IEVycm9yKGBNaXNzaW5nIERPTSBlbGVtZW50ICMke2lkfWApO1xuICByZXR1cm4gZWw7XG59XG5cbmV4cG9ydCBjbGFzcyBVSUNvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogSGFtcGlTaW11bGF0aW9uO1xuICBwcml2YXRlIGF1ZGlvOiBHYW1lQXVkaW87XG4gIHByaXZhdGUgc2VsZWN0aW9uOiBNYXBTZWxlY3Rpb24gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpc0NvYXJzZVBvaW50ZXIgPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMgPz8gZmFsc2U7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBIYW1waVNpbXVsYXRpb24sIGF1ZGlvOiBHYW1lQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG5cbiAgICB0aGlzLnBvcHVsYXRlR2xvc3NhcnkoKTtcbiAgICB0aGlzLmJpbmRTdGF0aWNCdXR0b25zKCk7XG5cbiAgICB0aGlzLnNpbS5vbignY2hhbmdlJywgKHNuYXA6IFNpbVNuYXBzaG90KSA9PiB0aGlzLnJlbmRlcihzbmFwKSk7XG4gICAgdGhpcy5zaW0ub24oJ2NvbmNlcHQnLCAoaWQ6IENvbmNlcHRJZCkgPT4gdGhpcy5zaG93Q29uY2VwdE1vZGFsKGlkKSk7XG5cbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RNYXBPYmplY3Qoc2VsOiBNYXBTZWxlY3Rpb24pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgdGhpcy5zZWxlY3Rpb24gPSBzZWw7XG4gICAgdGhpcy5yZW5kZXJJbnNwZWN0b3IodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgY2xlYXJTZWxlY3Rpb24oKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3Rpb24gPSBudWxsO1xuICAgICQoJ2luc3BlY3Rvci1jYXJkJykuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHBvcHVsYXRlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgY29uc3QgbGlzdCA9ICQoJ2dsb3NzYXJ5LWxpc3QnKTtcbiAgICBsaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgZW50cnkgb2YgR0xPU1NBUllfRU5UUklFUykge1xuICAgICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkaXYuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWl0ZW0nO1xuICAgICAgZGl2LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInRlcm1cIj4ke2VudHJ5LnRlcm19PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkZWZcIj4ke2VudHJ5LmRlZmluaXRpb259PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZWFsXCI+JHtlbnRyeS5yZWFsV29ybGR9PC9kaXY+XG4gICAgICBgO1xuICAgICAgbGlzdC5hcHBlbmRDaGlsZChkaXYpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZFN0YXRpY0J1dHRvbnMoKTogdm9pZCB7XG4gICAgLy8gVGl0bGUgU3RhcnQgQ1RBXG4gICAgJCgnYnRuLXN0YXJ0LWdhbWUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnYnVpbGQnKTtcbiAgICAgIHRoaXMuY2xlYXJTZWxlY3Rpb24oKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZSh0cnVlKTtcbiAgICB9KTtcblxuICAgIC8vIFRvcCBIVUQgY29udHJvbHNcbiAgICAkKCdidG4tZ2xvc3NhcnknKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICAgICQoJ2dsb3NzYXJ5LW1vZGFsJykuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICAkKCdidG4tZ2xvc3NhcnktY2xvc2UnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgICQoJ2dsb3NzYXJ5LW1vZGFsJykuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgJCgnYnRuLXBhdXNlJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgIH0pO1xuXG4gICAgJCgnYnRuLW11dGUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAkKCdidG4tbXV0ZScpLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIH0pO1xuXG4gICAgLy8gSW5zcGVjdG9yIENsb3NlXG4gICAgJCgnYnRuLWluc3AtY2xvc2UnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xlYXJTZWxlY3Rpb24oKTtcbiAgICB9KTtcblxuICAgIC8vIFNsdWljZSBGbG93IEJ1dHRvbnNcbiAgICAkKCdidG4tZmxvdy1sb3cnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNldFNsdWljZUxldmVsKCdsb3cnKSk7XG4gICAgJCgnYnRuLWZsb3ctYmFsYW5jZWQnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNldFNsdWljZUxldmVsKCdiYWxhbmNlZCcpKTtcbiAgICAkKCdidG4tZmxvdy1oaWdoJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRTbHVpY2VMZXZlbCgnaGlnaCcpKTtcblxuICAgIC8vIFJvdXRlICYgQ2FyYXZhbiBCdXR0b25zXG4gICAgJCgnYnRuLXJvdXRlLW5vcnRoJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRBY3RpdmVSb3V0ZSgnbm9ydGgnKSk7XG4gICAgJCgnYnRuLXJvdXRlLXNvdXRoJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRBY3RpdmVSb3V0ZSgnc291dGgnKSk7XG4gICAgJCgnYnRuLWRpc3BhdGNoJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5kaXNwYXRjaENhcmF2YW4oKSk7XG5cbiAgICAvLyBGZXN0aXZhbCBCdXR0b25zXG4gICAgJCgnYnRuLWp1YmlsZWUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLmhvc3RGZXN0aXZhbCgnanViaWxlZScpKTtcbiAgICAkKCdidG4tcHJvY2Vzc2lvbicpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uaG9zdEZlc3RpdmFsKCdwcm9jZXNzaW9uJykpO1xuXG4gICAgLy8gVHV0b3JpYWwgQnV0dG9uc1xuICAgICQoJ2J0bi10dXQtbmV4dCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uYWR2YW5jZVR1dG9yaWFsKCkpO1xuICAgICQoJ2J0bi10dXQtc2tpcCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2tpcFR1dG9yaWFsKCkpO1xuXG4gICAgLy8gQ29uY2VwdCBNb2RhbCBPS1xuICAgICQoJ2J0bi1jb25jZXB0LW9rJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAkKCdjb25jZXB0LW1vZGFsJykuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5kaXNtaXNzQ29uY2VwdCgpO1xuICAgIH0pO1xuXG4gICAgLy8gVmljdG9yeSAvIExvc3MgQnV0dG9uc1xuICAgICQoJ2J0bi1jb250aW51ZS1lbmRsZXNzJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAkKCdlbmQtbW9kYWwnKS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLmNvbnRpbnVlRW5kbGVzcygpO1xuICAgIH0pO1xuICAgICQoJ2J0bi1yZXN0YXJ0LWdhbWUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICQoJ2VuZC1tb2RhbCcpLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5jbGVhclNlbGVjdGlvbigpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKGZhbHNlKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0NvbmNlcHRNb2RhbChpZDogQ29uY2VwdElkKTogdm9pZCB7XG4gICAgY29uc3QgY29udGVudCA9IENPTkNFUFRfV0laQVJEU1tpZF07XG4gICAgaWYgKCFjb250ZW50KSByZXR1cm47XG4gICAgJCgnY29uY2VwdC10YWcnKS50ZXh0Q29udGVudCA9IGNvbnRlbnQudGFnO1xuICAgICQoJ2NvbmNlcHQtdGl0bGUnKS50ZXh0Q29udGVudCA9IGNvbnRlbnQudGl0bGU7XG4gICAgJCgnY29uY2VwdC1wbGFpbicpLmlubmVySFRNTCA9IGNvbnRlbnQucGxhaW5FbmdsaXNoO1xuICAgICQoJ2NvbmNlcHQtYWN0aW9uJykuaW5uZXJIVE1MID0gY29udGVudC53aGF0VG9EbztcbiAgICAkKCdjb25jZXB0LXJlYWx3b3JsZCcpLmlubmVySFRNTCA9IGNvbnRlbnQucmVhbFdvcmxkO1xuICAgICQoJ2NvbmNlcHQtbW9kYWwnKS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gU2NyZWVuIHZpc2liaWxpdHlcbiAgICBjb25zdCBpc1RpdGxlID0gc25hcC5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBjb25zdCBpc0VuZGVkID0gc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JyB8fCBzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgICQoJ3RpdGxlLW1vZGFsJykuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgICQoJ3RvcC1odWQnKS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICAkKCdib3R0b20taHVkJykuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG5cbiAgICBpZiAoaXNFbmRlZCkge1xuICAgICAgdGhpcy5yZW5kZXJFbmRNb2RhbChzbmFwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgJCgnZW5kLW1vZGFsJykuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gUmVzb3VyY2VzXG4gICAgJCgndmFsLWdvbGQnKS50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmdvbGQpO1xuICAgICQoJ3ZhbC1ncmFpbicpLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuZ3JhaW4pO1xuICAgICQoJ3ZhbC1ob3JzZXMnKS50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmhvcnNlcyk7XG4gICAgJCgndmFsLW1vcmFsZScpLnRleHRDb250ZW50ID0gYCR7c25hcC5tb3JhbGV9JWA7XG5cbiAgICAkKCdwaWxsLWdyYWluJykuY2xhc3NMaXN0LnRvZ2dsZSgnd2FybicsIHNuYXAuZ3JhaW4gPCAyNSk7XG4gICAgJCgncGlsbC1tb3JhbGUnKS5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuJywgc25hcC5tb3JhbGUgPCA0NSk7XG5cbiAgICAvLyBTZWFzb24gJiBQcm9zcGVyaXR5XG4gICAgJCgndmFsLXllYXInKS50ZXh0Q29udGVudCA9IHNuYXAuZW5kbGVzc01vZGUgPyBgWWVhciAke3NuYXAueWVhcn1gIDogYFllYXIgJHtzbmFwLnllYXJ9LzVgO1xuICAgIGNvbnN0IHNlYXNvbkNoaXAgPSAkKCd2YWwtc2Vhc29uJyk7XG4gICAgc2Vhc29uQ2hpcC50ZXh0Q29udGVudCA9IHNuYXAuc2Vhc29uTmFtZTtcbiAgICBzZWFzb25DaGlwLmNsYXNzTGlzdC50b2dnbGUoJ21vbnNvb24nLCBzbmFwLnNlYXNvbiA9PT0gJ21vbnNvb24nKTtcblxuICAgICQoJ2Jhci1wcm9zcGVyaXR5Jykuc3R5bGUud2lkdGggPSBgJHtzbmFwLnByb3NwZXJpdHl9JWA7XG4gICAgJCgndmFsLXByb3NwZXJpdHknKS50ZXh0Q29udGVudCA9IGAke3NuYXAucHJvc3Blcml0eX0lYDtcblxuICAgIC8vIFBhdXNlIC8gTXV0ZSBzdGF0ZXNcbiAgICAkKCdidG4tcGF1c2UnKS50ZXh0Q29udGVudCA9IHNuYXAucGF1c2VkID8gJ1x1MjVCNicgOiAnXHUyM0Y4JztcbiAgICAkKCdidG4tbXV0ZScpLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuXG4gICAgLy8gU2x1aWNlIHRvZ2dsZSBoaWdobGlnaHRzXG4gICAgJCgnYnRuLWZsb3ctbG93JykuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlLXRvZ2dsZScsIHNuYXAuc2x1aWNlTGV2ZWwgPT09ICdsb3cnKTtcbiAgICAkKCdidG4tZmxvdy1iYWxhbmNlZCcpLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZS10b2dnbGUnLCBzbmFwLnNsdWljZUxldmVsID09PSAnYmFsYW5jZWQnKTtcbiAgICAkKCdidG4tZmxvdy1oaWdoJykuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlLXRvZ2dsZScsIHNuYXAuc2x1aWNlTGV2ZWwgPT09ICdoaWdoJyk7XG5cbiAgICAvLyBSb3V0ZSB0b2dnbGUgaGlnaGxpZ2h0cyAmIGRpc3J1cHRlZCB3YXJuaW5nc1xuICAgIGNvbnN0IGJ0bk5vcnRoID0gJCgnYnRuLXJvdXRlLW5vcnRoJyk7XG4gICAgY29uc3QgYnRuU291dGggPSAkKCdidG4tcm91dGUtc291dGgnKTtcbiAgICBidG5Ob3J0aC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUtdG9nZ2xlJywgc25hcC5hY3RpdmVSb3V0ZSA9PT0gJ25vcnRoJyk7XG4gICAgYnRuU291dGguY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlLXRvZ2dsZScsIHNuYXAuYWN0aXZlUm91dGUgPT09ICdzb3V0aCcpO1xuICAgIGJ0bk5vcnRoLnRleHRDb250ZW50ID0gc25hcC5yb2Fkcy5ub3J0aC5kaXNydXB0ZWQgPyAnXHUyNkEwIE5vcnRoIFJvYWQnIDogJ1x1RDgzRFx1REVFNCBOb3J0aCBSb2FkJztcbiAgICBidG5Tb3V0aC50ZXh0Q29udGVudCA9IHNuYXAucm9hZHMuc291dGguZGlzcnVwdGVkID8gJ1x1MjZBMCBTb3V0aCBSb2FkJyA6ICdcdUQ4M0RcdURFRTQgU291dGggUm9hZCc7XG5cbiAgICAvLyBBbGVydCBCYW5uZXJcbiAgICBjb25zdCBhbGVydEVsID0gJCgnYWxlcnQtc3RyaXAnKTtcbiAgICBpZiAoaXNQbGF5aW5nICYmIHNuYXAuYWN0aXZlQWxlcnQgJiYgIXNuYXAudHV0b3JpYWxBY3RpdmUpIHtcbiAgICAgIGFsZXJ0RWwudGV4dENvbnRlbnQgPSBzbmFwLmFjdGl2ZUFsZXJ0LnRleHQ7XG4gICAgICBhbGVydEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgYWxlcnRFbC5jbGFzc0xpc3QudG9nZ2xlKCdpbmZvJywgc25hcC5hY3RpdmVBbGVydC5zZXZlcml0eSA9PT0gJ2luZm8nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYWxlcnRFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBUdXRvcmlhbCBCb3hcbiAgICBjb25zdCB0dXRCb3ggPSAkKCd0dXRvcmlhbC1ib3gnKTtcbiAgICBpZiAoaXNQbGF5aW5nICYmIHNuYXAudHV0b3JpYWxBY3RpdmUpIHtcbiAgICAgIGNvbnN0IHN0ZXAgPSBUVVRPUklBTF9TVEVQU1tzbmFwLnR1dG9yaWFsU3RlcEluZGV4XTtcbiAgICAgIGNvbnN0IHZlcmIgPSB0aGlzLmlzQ29hcnNlUG9pbnRlciA/ICdUYXAnIDogJ0NsaWNrJztcbiAgICAgICQoJ3R1dC1zdGVwLXRhZycpLnRleHRDb250ZW50ID0gYFN0ZXdhcmQgVG91ciBcdTIwMjIgU3RlcCAke3NuYXAudHV0b3JpYWxTdGVwSW5kZXggKyAxfSBvZiAke1RVVE9SSUFMX1NURVBTLmxlbmd0aH1gO1xuICAgICAgJCgndHV0LXRpdGxlJykudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgICAgJCgndHV0LWRlc2MnKS50ZXh0Q29udGVudCA9IHN0ZXAuZGVzY3JpcHRpb24ucmVwbGFjZSgvXFxiVGFwXFxiL2csIHZlcmIpO1xuICAgICAgJCgndHV0LWdvYWwnKS50ZXh0Q29udGVudCA9IHN0ZXAuZ29hbFRleHQucmVwbGFjZSgvXFxiVGFwXFxiL2csIHZlcmIpO1xuICAgICAgJCgnYnRuLXR1dC1uZXh0JykudGV4dENvbnRlbnQgPVxuICAgICAgICBzbmFwLnR1dG9yaWFsU3RlcEluZGV4ID09PSBUVVRPUklBTF9TVEVQUy5sZW5ndGggLSAxID8gJ1N0YXJ0IFBsYXlpbmcgXHUyNUI2JyA6ICdOZXh0IFx1MjE5Mic7XG4gICAgICB0dXRCb3guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHR1dEJveC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBSZWZyZXNoIGNvbnRleHR1YWwgaW5zcGVjdG9yIGlmIG9wZW5cbiAgICBpZiAodGhpcy5zZWxlY3Rpb24gJiYgaXNQbGF5aW5nKSB7XG4gICAgICB0aGlzLnJlbmRlckluc3BlY3RvcihzbmFwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckluc3BlY3RvcihzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGNhcmQgPSAkKCdpbnNwZWN0b3ItY2FyZCcpO1xuICAgIGlmICghdGhpcy5zZWxlY3Rpb24pIHtcbiAgICAgIGNhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgdGl0bGVFbCA9ICQoJ2luc3AtdGl0bGUnKTtcbiAgICBjb25zdCBib2R5RWwgPSAkKCdpbnNwLWJvZHknKTtcbiAgICBjb25zdCBmYWN0RWwgPSAkKCdpbnNwLWZhY3QnKTtcbiAgICBjb25zdCBhY3Rpb25zRWwgPSAkKCdpbnNwLWFjdGlvbnMnKTtcbiAgICBhY3Rpb25zRWwuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBpZiAodGhpcy5zZWxlY3Rpb24ua2luZCA9PT0gJ3NpdGUnKSB7XG4gICAgICBjb25zdCBzaXRlID0gc25hcC5zaXRlcy5maW5kKChzKSA9PiBzLmlkID09PSB0aGlzLnNlbGVjdGlvbiEua2luZCAmJiBmYWxzZSk7XG4gICAgICB2b2lkIHNpdGU7XG4gICAgICBjb25zdCBmb3VuZCA9IHNuYXAuc2l0ZXMuZmluZCgocykgPT4gcy5pZCA9PT0gKHRoaXMuc2VsZWN0aW9uIGFzIHsga2luZDogJ3NpdGUnOyBpZDogc3RyaW5nIH0pLmlkKTtcbiAgICAgIGlmICghZm91bmQpIHtcbiAgICAgICAgY2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGl0bGVFbC50ZXh0Q29udGVudCA9IGAke2ZvdW5kLm5hbWV9ICR7Zm91bmQubGV2ZWwgPiAwID8gYChMdi4ke2ZvdW5kLmxldmVsfSlgIDogJyhPcGVuIFBsb3QpJ31gO1xuICAgICAgYm9keUVsLnRleHRDb250ZW50ID0gZm91bmQuZGVzY3JpcHRpb247XG4gICAgICBmYWN0RWwudGV4dENvbnRlbnQgPSBgXHVEODNEXHVEQ0ExIFJlYWwtV29ybGQgTGluazogJHtmb3VuZC5yZWFsV29ybGROb3RlfWA7XG5cbiAgICAgIGlmIChmb3VuZC5sZXZlbCA8IGZvdW5kLm1heExldmVsKSB7XG4gICAgICAgIGNvbnN0IGNvc3QgPSB0aGlzLnNpbS5nZXRTaXRlVXBncmFkZUNvc3QoZm91bmQpO1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICdidG4gYnRuLXByaW1hcnknO1xuICAgICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgICBidG4udGV4dENvbnRlbnQgPSBmb3VuZC5sZXZlbCA9PT0gMCA/IGBCdWlsZCAoJHtjb3N0fSBHb2xkKWAgOiBgVXBncmFkZSBMdi4ke2ZvdW5kLmxldmVsICsgMX0gKCR7Y29zdH0gR29sZClgO1xuICAgICAgICBidG4uZGlzYWJsZWQgPSBzbmFwLmdvbGQgPCBjb3N0O1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5idWlsZE9yVXBncmFkZVNpdGUoZm91bmQuaWQpKTtcbiAgICAgICAgYWN0aW9uc0VsLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBkb25lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBkb25lLnN0eWxlLmNvbG9yID0gJyM2ZWU3YjcnO1xuICAgICAgICBkb25lLnN0eWxlLmZvbnRTaXplID0gJzEzcHgnO1xuICAgICAgICBkb25lLnRleHRDb250ZW50ID0gJ1x1MjYwNSBGdWxseSBVcGdyYWRlZCEnO1xuICAgICAgICBhY3Rpb25zRWwuYXBwZW5kQ2hpbGQoZG9uZSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLnNlbGVjdGlvbi5raW5kID09PSAnYXF1ZWR1Y3QnKSB7XG4gICAgICBjb25zdCBhcSA9IHNuYXAuYXF1ZWR1Y3RzLmZpbmQoKGEpID0+IGEuaWQgPT09ICh0aGlzLnNlbGVjdGlvbiBhcyB7IGtpbmQ6ICdhcXVlZHVjdCc7IGlkOiBzdHJpbmcgfSkuaWQpO1xuICAgICAgaWYgKCFhcSkgcmV0dXJuO1xuICAgICAgY29uc3QgdGVyID0gc25hcC50ZXJyYWNlcy5maW5kKCh0KSA9PiB0LmlkID09PSBhcS5saW5rZWRUZXJyYWNlSWQpO1xuICAgICAgdGl0bGVFbC50ZXh0Q29udGVudCA9IGFxLm5hbWU7XG4gICAgICBjb25zdCBzdGF0dXMgPSBhcS5vdmVyZmxvd2luZ1xuICAgICAgICA/ICdcdUQ4M0NcdURGMEEgT1ZFUkZMT1dJTkcgXHUyMDE0IExvd2VyIFNsdWljZSB0byBMT1chJ1xuICAgICAgICA6IGFxLmJsb2NrZWRcbiAgICAgICAgICA/ICdcdTI2QTAgQkxPQ0tFRCBCWSBTSUxUIFx1MjAxNCBDbGVhciBpbW1lZGlhdGVseSEnXG4gICAgICAgICAgOiAnXHUyNzEzIEZsb3dpbmcgY2xlYW5seSc7XG4gICAgICBib2R5RWwuaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3Ryb25nPlN0YXR1czo8L3N0cm9uZz4gJHtzdGF0dXN9PGJyLz5cbiAgICAgICAgPHN0cm9uZz5TaWx0IEJ1aWxkdXA6PC9zdHJvbmc+ICR7TWF0aC5yb3VuZChhcS5zaWx0KX0lICZuYnNwO3wmbmJzcDtcbiAgICAgICAgPHN0cm9uZz5CYXNpbiBXYXRlcjo8L3N0cm9uZz4gJHtNYXRoLnJvdW5kKGFxLmJhc2luTW9pc3R1cmUpfSU8YnIvPlxuICAgICAgICA8c3Ryb25nPkxpbmtlZCBDcm9wczo8L3N0cm9uZz4gJHt0ZXI/LndpdGhlcmVkID8gJ1dpdGhlcmVkIChEcnkhKScgOiAnSGVhbHRoeSBHcmVlbid9XG4gICAgICBgO1xuICAgICAgZmFjdEVsLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1x1RDgzRFx1RENBMSBSZWFsLVdvcmxkIExpbms6IENsZWFyaW5nIHNlZGltZW50IChkcmVkZ2luZykga2VlcHMgY2FuYWxzIGZsb3dpbmcgc28gZG93bnN0cmVhbSBmYXJtcyBuZXZlciBydW4gZHJ5Lic7XG5cbiAgICAgIGNvbnN0IGNsZWFyQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBjbGVhckJ0bi5jbGFzc05hbWUgPSAnYnRuIGJ0bi1hcXVhJztcbiAgICAgIGNsZWFyQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGNsZWFyQnRuLnRleHRDb250ZW50ID0gJ1x1RDgzRVx1RERGOSBDbGVhciBTaWx0ICgxNSBHb2xkKSc7XG4gICAgICBjbGVhckJ0bi5kaXNhYmxlZCA9IHNuYXAuZ29sZCA8IDE1IHx8IChhcS5zaWx0IDwgMTUgJiYgIWFxLmJsb2NrZWQpO1xuICAgICAgY2xlYXJCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5jbGVhclNpbHQoYXEuaWQpKTtcbiAgICAgIGFjdGlvbnNFbC5hcHBlbmRDaGlsZChjbGVhckJ0bik7XG5cbiAgICAgIGlmIChhcS5vdmVyZmxvd2luZykge1xuICAgICAgICBjb25zdCBsb3dCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgbG93QnRuLmNsYXNzTmFtZSA9ICdidG4gYnRuLXByaW1hcnknO1xuICAgICAgICBsb3dCdG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgICBsb3dCdG4udGV4dENvbnRlbnQgPSAnXHVEODNEXHVEQ0E3IFNldCBTbHVpY2UgTG93JztcbiAgICAgICAgbG93QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2V0U2x1aWNlTGV2ZWwoJ2xvdycpKTtcbiAgICAgICAgYWN0aW9uc0VsLmFwcGVuZENoaWxkKGxvd0J0bik7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLnNlbGVjdGlvbi5raW5kID09PSAncm9hZCcpIHtcbiAgICAgIGNvbnN0IHJJZCA9IHRoaXMuc2VsZWN0aW9uLmlkO1xuICAgICAgY29uc3Qgcm9hZCA9IHNuYXAucm9hZHNbcklkXTtcbiAgICAgIHRpdGxlRWwudGV4dENvbnRlbnQgPSByb2FkLm5hbWU7XG4gICAgICBib2R5RWwuaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3Ryb25nPkNvbmRpdGlvbjo8L3N0cm9uZz4gJHtyb2FkLmRpc3J1cHRlZCA/ICdcdTI2QTAgVGVtcG9yYXJpbHkgRGlzcnVwdGVkIScgOiByb2FkLnBhdmVkID8gJ1x1MjYwNSBQYXZlZCBHcmFuaXRlIFJvYWQgKCs0MCUgU3BlZWQpJyA6ICdTdGFuZGFyZCBEaXJ0IFRyYWlsJ308YnIvPlxuICAgICAgICA8c3Ryb25nPkFjdGl2ZSBSb3V0ZTo8L3N0cm9uZz4gJHtzbmFwLmFjdGl2ZVJvdXRlID09PSBySWQgPyAnWWVzIChDYXJhdmFucyB1c2luZyB0aGlzIHJvYWQpJyA6ICdTdGFuZGJ5IEJhY2t1cCBSb3V0ZSd9XG4gICAgICBgO1xuICAgICAgZmFjdEVsLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1x1RDgzRFx1RENBMSBSZWFsLVdvcmxkIExpbms6IFBhdmVkIGhpZ2h3YXlzIGFuZCBiYWNrdXAgcm91dGVzIG1ha2Ugc3VwcGx5IGNoYWlucyBmYXN0ZXIgYW5kIHJlc2lsaWVudCB0byBzdG9ybXMuJztcblxuICAgICAgY29uc3QgYWx0SWQgPSBySWQgPT09ICdub3J0aCcgPyAnc291dGgnIDogJ25vcnRoJztcbiAgICAgIGlmIChyb2FkLmRpc3J1cHRlZCAmJiBzbmFwLmFjdGl2ZVJvdXRlID09PSBySWQpIHtcbiAgICAgICAgY29uc3QgcmVyb3V0ZUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICByZXJvdXRlQnRuLmNsYXNzTmFtZSA9ICdidG4gYnRuLXByaW1hcnknO1xuICAgICAgICByZXJvdXRlQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgcmVyb3V0ZUJ0bi50ZXh0Q29udGVudCA9IGBcdTIxQUEgUmVyb3V0ZSB0byAke2FsdElkID09PSAnbm9ydGgnID8gJ05vcnRoJyA6ICdTb3V0aCd9IFJvYWRgO1xuICAgICAgICByZXJvdXRlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2V0QWN0aXZlUm91dGUoYWx0SWQpKTtcbiAgICAgICAgYWN0aW9uc0VsLmFwcGVuZENoaWxkKHJlcm91dGVCdG4pO1xuICAgICAgfVxuICAgICAgaWYgKCFyb2FkLnBhdmVkKSB7XG4gICAgICAgIGNvbnN0IHBhdmVCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgcGF2ZUJ0bi5jbGFzc05hbWUgPSAnYnRuIGJ0bi1lbWVyYWxkJztcbiAgICAgICAgcGF2ZUJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICAgIHBhdmVCdG4udGV4dENvbnRlbnQgPSAnXHVEODNFXHVEREYxIFBhdmUgVGVtcGxlIFJvYWQgKDQwIEdvbGQpJztcbiAgICAgICAgcGF2ZUJ0bi5kaXNhYmxlZCA9IHNuYXAuZ29sZCA8IDQwO1xuICAgICAgICBwYXZlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0ucGF2ZVJvYWQocklkKSk7XG4gICAgICAgIGFjdGlvbnNFbC5hcHBlbmRDaGlsZChwYXZlQnRuKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuc2VsZWN0aW9uLmtpbmQgPT09ICdzbHVpY2UnKSB7XG4gICAgICB0aXRsZUVsLnRleHRDb250ZW50ID0gJ1R1bmdhYmhhZHJhIFJpdmVyIFNsdWljZSBHYXRlJztcbiAgICAgIGJvZHlFbC5pbm5lckhUTUwgPSBgXG4gICAgICAgIENvbnRyb2xzIHdhdGVyIGZsb3dpbmcgaW50byBhbGwgMyBhcXVlZHVjdHMuPGJyLz5cbiAgICAgICAgPHN0cm9uZz5Mb3c6PC9zdHJvbmc+IFNhZmUgaW4gTW9uc29vbnMgJmFtcDsgbG93IHNpbHQuPGJyLz5cbiAgICAgICAgPHN0cm9uZz5CYWxhbmNlZDo8L3N0cm9uZz4gU3RlYWR5IGlycmlnYXRpb24uPGJyLz5cbiAgICAgICAgPHN0cm9uZz5IaWdoOjwvc3Ryb25nPiBGYXN0IGJhc2luIHJlZmlsbCwgZmFzdGVyIHNpbHQuXG4gICAgICBgO1xuICAgICAgZmFjdEVsLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1x1RDgzRFx1RENBMSBSZWFsLVdvcmxkIExpbms6IENpdmlsIGVuZ2luZWVycyByZWd1bGF0ZSBkYW0gZmxvb2RnYXRlcyB0byBiYWxhbmNlIGlycmlnYXRpb24gbmVlZHMgYWdhaW5zdCBmbG9vZCByaXNrcy4nO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zZWxlY3Rpb24ua2luZCA9PT0gJ3BvcnQnKSB7XG4gICAgICB0aXRsZUVsLnRleHRDb250ZW50ID0gJ0NvYXN0YWwgVHJhZGUgUG9ydCBQYXNzJztcbiAgICAgIGJvZHlFbC50ZXh0Q29udGVudCA9XG4gICAgICAgICdHYXRld2F5IGxpbmtpbmcgRGVjY2FuIHNlYXBvcnRzIHRvIEhhbXBpLiBDYXJhdmFucyBicmluZyBBcmFiaWFuIGhvcnNlcywgc3BpY2VzLCBhbmQgZ2VtcyBhbG9uZyB0aGUgVGVtcGxlIFJvYWRzLic7XG4gICAgICBmYWN0RWwudGV4dENvbnRlbnQgPVxuICAgICAgICAnXHVEODNEXHVEQ0ExIFJlYWwtV29ybGQgTGluazogUG9ydHMgY29ubmVjdCBtYXJpdGltZSBnbG9iYWwgdHJhZGUgdG8gaW5sYW5kIGNpdGllcyB2aWEgcm9hZCBhbmQgcmFpbCBjb3JyaWRvcnMuJztcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdidG4gYnRuLXByaW1hcnknO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9ICdcdUQ4M0RcdURDMEUgRGlzcGF0Y2ggQ2FyYXZhbiAoMjAgR29sZCknO1xuICAgICAgYnRuLmRpc2FibGVkID0gc25hcC5nb2xkIDwgMjA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5kaXNwYXRjaENhcmF2YW4oKSk7XG4gICAgICBhY3Rpb25zRWwuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG5cbiAgICBjYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFbmRNb2RhbChzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlzVmljdG9yeSA9IHNuYXAuc2NyZWVuID09PSAndmljdG9yeSc7XG4gICAgJCgnZW5kLWNyZXN0JykudGV4dENvbnRlbnQgPSBpc1ZpY3RvcnkgPyAnUm95YWwgQ2hhcnRlciBGdWxmaWxsZWQhJyA6ICdTdGV3YXJkXHUyMDE5cyBEZWJyaWVmJztcbiAgICAkKCdlbmQtdGl0bGUnKS50ZXh0Q29udGVudCA9IGlzVmljdG9yeSA/ICdHcmFuZCBDYXBpdGFsIG9mIFZpamF5YW5hZ2FyYSEnIDogJ0hhbXBpIE5lZWRzIFlvdXIgTGVhZGVyc2hpcCc7XG4gICAgJCgnZW5kLWRlc2MnKS50ZXh0Q29udGVudCA9IHNuYXAuZW5kUmVhc29uO1xuXG4gICAgJCgnZW5kLXN0YXRzJykuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PGRpdiBjbGFzcz1cInMtdmFsXCI+JHtzbmFwLnByb3NwZXJpdHl9JTwvZGl2PjxkaXYgY2xhc3M9XCJzLWxibFwiPkNoYXJ0ZXIgUHJvc3Blcml0eTwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PGRpdiBjbGFzcz1cInMtdmFsXCI+JHtzbmFwLmNhcmF2YW5zRGVsaXZlcmVkfTwvZGl2PjxkaXYgY2xhc3M9XCJzLWxibFwiPkNhcmF2YW5zIERlbGl2ZXJlZDwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PGRpdiBjbGFzcz1cInMtdmFsXCI+JHtzbmFwLnNpbHRDbGVhcmVkQ291bnR9PC9kaXY+PGRpdiBjbGFzcz1cInMtbGJsXCI+Q2hhbm5lbHMgRHJlZGdlZDwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PGRpdiBjbGFzcz1cInMtdmFsXCI+JHtzbmFwLmZlc3RpdmFsc0hvc3RlZH08L2Rpdj48ZGl2IGNsYXNzPVwicy1sYmxcIj5GZXN0aXZhbHMgSG9zdGVkPC9kaXY+PC9kaXY+XG4gICAgYDtcblxuICAgICQoJ2VuZC10YWtlYXdheScpLmlubmVySFRNTCA9IGlzVmljdG9yeVxuICAgICAgPyAnPHN0cm9uZz5XaGF0IFlvdSBNYXN0ZXJlZDo8L3N0cm9uZz4gSnVzdCBsaWtlIHJlYWwgdXJiYW4gcGxhbm5lcnMgYW5kIGNpdmlsIGVuZ2luZWVycywgeW91IGJhbGFuY2VkIHdhdGVyIGluZnJhc3RydWN0dXJlIChhcXVlZHVjdHMgJmFtcDsgc3RlcHdlbGxzKSwgcmVzaWxpZW50IHN1cHBseSBjaGFpbnMgKGNhcmF2YW4gcmVyb3V0aW5nKSwgYW5kIGNvbW11bml0eSBtb3JhbGUhJ1xuICAgICAgOiAnPHN0cm9uZz5TdGV3YXJkXHUyMDE5cyBUaXA6PC9zdHJvbmc+IEJ1aWxkIGEgU3RlcHdlbGwgZWFybHkgdG8gYnVmZmVyIHlvdXIgY3JvcCB0ZXJyYWNlcywgbG93ZXIgdGhlIFNsdWljZSBHYXRlIHRvIDxlbT5Mb3c8L2VtPiBkdXJpbmcgTW9uc29vbiBTdXJnZXMsIGFuZCBrZWVwIGEgc21hbGwgR29sZCByZXNlcnZlIHRvIGNsZWFyIHNpbHQgcXVpY2tseS4nO1xuXG4gICAgJCgnYnRuLWNvbnRpbnVlLWVuZGxlc3MnKS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNWaWN0b3J5KTtcbiAgICAkKCdlbmQtbW9kYWwnKS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9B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UUFDSCxHQUFHO0FBQUEsUUFDSCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsUUFDVixnQkFBZ0I7QUFBQSxRQUNoQixhQUFhO0FBQUEsUUFDYixlQUFlO0FBQUEsTUFDakI7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsUUFDVixnQkFBZ0I7QUFBQSxRQUNoQixhQUFhO0FBQUEsUUFDYixlQUFlO0FBQUEsTUFDakI7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsUUFDVixnQkFBZ0I7QUFBQSxRQUNoQixhQUFhO0FBQUEsUUFDYixlQUFlO0FBQUEsTUFDakI7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsUUFDVixhQUFhO0FBQUEsUUFDYixlQUFlO0FBQUEsTUFDakI7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsUUFDVixhQUFhO0FBQUEsUUFDYixlQUFlO0FBQUEsTUFDakI7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixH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QUFBQSxVQUNoQjtBQUFBLFVBQ0EsTUFBTSxFQUFFO0FBQUEsVUFDUixRQUFRLEVBQUU7QUFBQSxVQUNWLGFBQWEsRUFBRTtBQUFBLFVBQ2YsYUFBYSxFQUFFO0FBQUEsUUFDakI7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxHQUFHLENBQUM7QUFDbEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxFQUFFO0FBQUEsUUFDYjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVUsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxVQUFVLEtBQUs7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksYUFBYSxLQUFLO0FBQUEsTUFDeEI7QUFBQSxNQUNBLFVBQVU7QUFDUixZQUFJLGFBQWEsS0FBSztBQUFBLE1BQ3hCO0FBQUEsSUFDRjtBQUVBLFdBQU8sT0FBTztBQUFBLEVBQ2hCO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
