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

  // ../tmp/pf-build-phaser-shim-HS7QDl/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-HS7QDl/phaser-global-shim.cjs"(exports, module) {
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
  var AngkorAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "angkor_sluice_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/angkor_bgm.mp3",
        sluice_open: "assets/audio/sluice_open.wav",
        sluice_close: "assets/audio/sluice_close.wav",
        warning_splash: "assets/audio/warning_splash.wav",
        breach_splash: "assets/audio/breach_splash.wav",
        harvest_chime: "assets/audio/harvest_chime.wav",
        festival_fanfare: "assets/audio/festival_fanfare.wav",
        ui_click: "assets/audio/ui_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    playSluice(open) {
      this.manager.playSfx(open ? "sluice_open" : "sluice_close", {
        volume: 0.72,
        jitter: 0.06
      });
    }
    playWarningSplash(intensity) {
      const vol = Math.min(0.85, 0.32 + intensity * 0.5);
      const rate = 0.92 + intensity * 0.25;
      this.manager.playSfx("warning_splash", { volume: vol, rate, minGapMs: 450 });
    }
    playBreach() {
      this.manager.playSfx("breach_splash", { volume: 0.9, minGapMs: 300 });
    }
    playHarvest() {
      this.manager.playSfx("harvest_chime", { volume: 0.8 });
    }
    playFestival() {
      this.manager.playSfx("festival_fanfare", { volume: 0.85 });
    }
    playClick() {
      this.manager.playSfx("ui_click", { volume: 0.5, jitter: 0.05 });
    }
    toggleMute() {
      const muted = this.manager.toggleMute();
      return muted;
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/education.ts
  var GLOSSARY_TERMS = [
    {
      term: "Baray (Reservoir)",
      plainDefinition: "A massive man-made rectangular lake enclosed by earthen walls, built by Khmer engineers to store monsoon rainwater for the dry months.",
      realWorldNote: "Angkor\u2019s West Baray is 8 km long and still holds water nearly 1,000 years later!"
    },
    {
      term: "Sluice (Water Gate)",
      plainDefinition: "A sliding masonry-and-timber gate placed across a canal. Opening it lets water flow; closing it holds water back.",
      realWorldNote: "Modern hydroelectric dams and city flood-control canals still use sluice gates to control flow."
    },
    {
      term: "Spillway",
      plainDefinition: "An emergency overflow channel that safely carries extra floodwater away so reservoirs do not burst their banks.",
      realWorldNote: "Every large dam has a spillway to protect nearby towns during extreme storms."
    },
    {
      term: "Levee",
      plainDefinition: "A raised stone or earthen embankment built along a reservoir or canal to keep water inside its basin.",
      realWorldNote: "If water tops a levee for too long, erosion can cause a breach\u2014a sudden wall failure."
    },
    {
      term: "Monsoon & Dry Season",
      plainDefinition: "Southeast Asia\u2019s yearly climate cycle: months of heavy summer rains followed by months of sunny, dry weather.",
      realWorldNote: "Storing wet-season runoff lets farmers grow 3 rice harvests a year instead of just 1."
    },
    {
      term: "Water Budget (Inflow vs. Outflow)",
      plainDefinition: "Comparing how much water enters a system (inflow) against how much leaves (outflow + evaporation).",
      realWorldNote: "Civil engineers track water budgets daily to prevent both floods and droughts."
    }
  ];
  var TUTORIAL_STEPS = [
    {
      step: 0,
      title: "Welcome, Royal Hydraulic Engineer!",
      text: "River water flows in from the northern mountains. Your mission is to store monsoon rain in the West & East Barays (reservoirs) and deliver 3 rice harvests this year.",
      nextLabel: "Show Me Sluices"
    },
    {
      step: 1,
      title: "Open Intake Sluice S1",
      text: "Tap or click Sluice S1 (highlighted in gold) to raise the timber gate and let mountain water fill the West Baray.",
      highlightSluice: "S1",
      waitForSluiceOpen: "S1",
      nextLabel: "Waiting for S1..."
    },
    {
      step: 2,
      title: "Irrigate the West Rice Paddies",
      text: "Great! Water is filling the West Baray. Now tap Sluice S4 to send stored water down into the emerald rice paddies.",
      highlightSluice: "S4",
      waitForSluiceOpen: "S4",
      nextLabel: "Waiting for S4..."
    },
    {
      step: 3,
      title: "Watch the Spillway & Seasons",
      text: "If a Baray passes 85%, water splashes over the levee\u2014open Emergency Spillway S3 to vent floodwater! During Dry Season, close S3 and ration your stored water.",
      highlightSluice: "S3",
      nextLabel: "Begin the Year!"
    }
  ];
  var EDUCATIONAL_POPUPS = {
    cloudburst: {
      id: "cloudburst",
      kicker: "Monsoon Weather Alert",
      title: "Torrential Monsoon Cloudburst!",
      body: "Heavy mountain rain is surging down the northern river! Your Barays will fill rapidly. If either reservoir climbs past 85%, open Emergency Spillway S3 (or close intake gates S1/S2) before water tops the stone levees.",
      realWorld: "Real-World Engineering: Hydrologists open dam spillways before a storm peaks to create extra flood-storage space."
    },
    levee_warning: {
      id: "levee_warning",
      kicker: "Hydraulic Safety Warning",
      title: "Levee Overtopping Risk!",
      body: "Hear the rising splashes? A Baray is nearly full and water is lapping over its stone levee walls. Open Emergency Spillway S3, close its intake sluice, or route water to paddies right away!",
      realWorld: "Real-World Engineering: When water spills over an earthen levee, it erodes the outside slope and can trigger a sudden breach."
    },
    breach_recovery: {
      id: "breach_recovery",
      kicker: "Levee Breach Incident",
      title: "A Stone Levee Breached!",
      body: "Too much water pressure broke through the embankment, draining stored water and reducing levee integrity. Masons have patched the wall\u2014keep Baray levels below 90% during heavy rain!",
      realWorld: "Real-World Engineering: Angkor\u2019s engineers built stepped laterite overflow weirs to relieve pressure safely during extreme monsoons."
    },
    dry_season: {
      id: "dry_season",
      kicker: "Seasonal Shift",
      title: "Dry Season Rationing Begins",
      body: "The monsoon rains have stopped and river inflow has dropped sharply. Close Emergency Spillway S3 immediately so no water is wasted, and open S4, S5, and S6 only as needed to keep rice paddies moist!",
      realWorld: "Real-World Engineering: Water rationing stretches stored reservoir reserves across dry months so crops survive until the next rainy season."
    },
    harvest_1: {
      id: "harvest_1",
      kicker: "Agricultural Milestone",
      title: "First Rice Harvest Complete!",
      body: "Golden grain fills the royal granaries! By keeping paddy moisture in the healthy emerald zone, your farmers have finished Harvest 1 of 3. Keep balancing water to earn all three annual harvests!",
      realWorld: "Real-World History: Angkor\u2019s gravity-fed baray canals supported multiple rice harvests each year, feeding one of the largest pre-industrial cities on Earth."
    },
    water_festival: {
      id: "water_festival",
      kicker: "Bon Om Touk \u2022 Royal Celebration",
      title: "The Water Festival Regatta!",
      body: "Three bountiful harvests achieved and the Barays gleam with stored water! Royal dragon-boats now race across your reservoirs to celebrate a year of wise hydraulic stewardship.",
      realWorld: "Real-World Tradition: Cambodia\u2019s annual Bon Om Touk (Water Festival) celebrates the monsoon\u2019s gift of fertile fields and abundant river waters."
    }
  };
  function getSeasonForDay(day, festivalActive) {
    if (festivalActive) {
      return {
        id: "water_festival",
        name: "Water Festival",
        forecast: "Royal Regatta!",
        inflowBase: 22,
        evapMultiplier: 0.7,
        rainIntensity: 0
      };
    }
    if (day < 22) {
      return {
        id: "early_monsoon",
        name: "Early Monsoon",
        forecast: "Next: Heavy Rain",
        inflowBase: 34,
        evapMultiplier: 0.75,
        rainIntensity: 0.25
      };
    }
    if (day < 34) {
      return {
        id: "peak_monsoon",
        name: "Peak Monsoon",
        forecast: "Alert: Cloudburst!",
        inflowBase: 46,
        evapMultiplier: 0.6,
        rainIntensity: 0.55
      };
    }
    if (day < 48) {
      return {
        id: "cloudburst",
        name: "Monsoon Cloudburst",
        forecast: "Next: Dry Season",
        inflowBase: 66,
        evapMultiplier: 0.45,
        rainIntensity: 1
      };
    }
    if (day < 74) {
      return {
        id: "early_dry",
        name: "Early Dry Season",
        forecast: "Next: Deep Drought",
        inflowBase: 11,
        evapMultiplier: 1.25,
        rainIntensity: 0
      };
    }
    return {
      id: "deep_dry",
      name: "Deep Dry Season",
      forecast: "Goal: Day 100 Festival",
      inflowBase: 5,
      evapMultiplier: 1.6,
      rainIntensity: 0
    };
  }

  // src/hud.ts
  var HudController = class {
    sim;
    audio;
    toastTimeout = null;
    wasPausedBeforeGlossary = false;
    // DOM elements
    hudTop = document.getElementById("hud-top");
    alertBanner = document.getElementById("alert-banner");
    tutorialDock = document.getElementById("tutorial-dock");
    modalTitle = document.getElementById("modal-title");
    modalPopup = document.getElementById("modal-popup");
    modalGlossary = document.getElementById("modal-glossary");
    modalSummary = document.getElementById("modal-summary");
    hudSeasonDot = document.getElementById("hud-season-dot");
    hudDayLabel = document.getElementById("hud-day-label");
    hudSeasonName = document.getElementById("hud-season-name");
    hudForecast = document.getElementById("hud-forecast");
    hudInflow = document.getElementById("hud-inflow");
    hudOutflow = document.getElementById("hud-outflow");
    hudNet = document.getElementById("hud-net");
    hudHarvests = document.getElementById("hud-harvests");
    hudLevee = document.getElementById("hud-levee");
    hudScore = document.getElementById("hud-score");
    btnPause = document.getElementById("btn-pause");
    btnSpeed = document.getElementById("btn-speed");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    tutStepTag = document.getElementById("tut-step-tag");
    tutTitle = document.getElementById("tut-title");
    tutText = document.getElementById("tut-text");
    btnTutNext = document.getElementById("btn-tut-next");
    btnTutSkip = document.getElementById("btn-tut-skip");
    popupKicker = document.getElementById("popup-kicker");
    popupTitle = document.getElementById("popup-title");
    popupBody = document.getElementById("popup-body");
    popupRealworld = document.getElementById("popup-realworld");
    btnPopupOk = document.getElementById("btn-popup-ok");
    glossaryList = document.getElementById("glossary-list");
    btnGlossaryClose = document.getElementById("btn-glossary-close");
    btnStart = document.getElementById("btn-start");
    btnTitleGlossary = document.getElementById("btn-title-glossary");
    titleBestScore = document.getElementById("title-best-score");
    summaryKicker = document.getElementById("summary-kicker");
    summaryTitle = document.getElementById("summary-title");
    summaryBody = document.getElementById("summary-body");
    sumHarvests = document.getElementById("sum-harvests");
    sumScore = document.getElementById("sum-score");
    sumBest = document.getElementById("sum-best");
    summaryLesson = document.getElementById("summary-lesson");
    btnRestart = document.getElementById("btn-restart");
    constructor(sim, audio, onSaveBest) {
      this.sim = sim;
      this.audio = audio;
      this.populateGlossary();
      this.bindEvents(onSaveBest);
      this.syncMuteLabel();
      this.render(sim.getSnapshot());
    }
    populateGlossary() {
      this.glossaryList.innerHTML = GLOSSARY_TERMS.map(
        (entry) => `
      <div class="glossary-item">
        <div class="glossary-term">${entry.term}</div>
        <div class="glossary-def">${entry.plainDefinition}</div>
        <div class="glossary-def" style="color:#79f2db;margin-top:3px;font-size:12.5px;">${entry.realWorldNote}</div>
      </div>
    `
      ).join("");
    }
    bindEvents(onSaveBest) {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.sim.startNewGame(false);
      });
      this.btnTitleGlossary.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.openGlossary();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.modalSummary.classList.add("hidden");
        this.sim.startNewGame(true);
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.sim.setPaused(!this.sim.paused);
      });
      this.btnSpeed.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.sim.toggleSpeed();
      });
      this.btnGlossary.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.openGlossary();
      });
      this.btnGlossaryClose.addEventListener("click", () => {
        this.audio.playClick();
        this.closeGlossary();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.toggleMute();
        this.syncMuteLabel();
      });
      this.btnTutNext.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.sim.advanceTutorial();
      });
      this.btnTutSkip.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.sim.skipTutorial();
      });
      this.btnPopupOk.addEventListener("click", () => {
        this.audio.playClick();
        this.modalPopup.classList.add("hidden");
        this.sim.setPaused(false);
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.code === "Space") {
          e.preventDefault();
          if (!this.modalPopup.classList.contains("hidden")) {
            this.modalPopup.classList.add("hidden");
            this.sim.setPaused(false);
          } else if (!this.modalGlossary.classList.contains("hidden")) {
            this.closeGlossary();
          } else {
            this.sim.setPaused(!this.sim.paused);
          }
        } else if (e.key >= "1" && e.key <= "6") {
          if (this.modalPopup.classList.contains("hidden") && this.modalGlossary.classList.contains("hidden")) {
            this.audio.unlockAndStartBgm();
            this.sim.toggleSluice(`S${e.key}`);
          }
        } else if (e.key.toLowerCase() === "g") {
          if (this.modalGlossary.classList.contains("hidden")) {
            this.openGlossary();
          } else {
            this.closeGlossary();
          }
        }
      });
      this.sim.on("stateChanged", (snap) => {
        this.render(snap);
        if (snap.screen === "gameover") {
          onSaveBest(snap.bestScore);
        }
      });
      this.sim.on("popupTriggered", (id) => {
        this.showPopup(id);
      });
      this.sim.on("toast", (msg, kind) => {
        this.showToast(msg, kind);
      });
    }
    openGlossary() {
      this.wasPausedBeforeGlossary = this.sim.paused;
      if (this.sim.screen === "playing") {
        this.sim.setPaused(true);
      }
      this.modalGlossary.classList.remove("hidden");
    }
    closeGlossary() {
      this.modalGlossary.classList.add("hidden");
      if (this.sim.screen === "playing" && !this.wasPausedBeforeGlossary && this.modalPopup.classList.contains("hidden")) {
        this.sim.setPaused(false);
      }
    }
    showPopup(id) {
      const def = EDUCATIONAL_POPUPS[id];
      if (!def) return;
      this.popupKicker.textContent = def.kicker;
      this.popupTitle.textContent = def.title;
      this.popupBody.textContent = def.body;
      this.popupRealworld.innerHTML = `<strong>${def.realWorld.split(":")[0]}:</strong>${def.realWorld.slice(def.realWorld.indexOf(":") + 1)}`;
      this.modalPopup.classList.remove("hidden");
    }
    showToast(message, kind) {
      this.alertBanner.textContent = message;
      this.alertBanner.classList.remove("hidden", "good");
      if (kind === "good") {
        this.alertBanner.classList.add("good");
      }
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.alertBanner.classList.add("hidden");
      }, 3600);
    }
    syncMuteLabel() {
      const muted = this.audio.isMuted();
      this.btnMute.textContent = muted ? "Muted" : "Sound";
      this.btnMute.classList.toggle("active", !muted);
    }
    render(snap) {
      this.modalTitle.classList.toggle("hidden", snap.screen !== "title");
      this.hudTop.classList.toggle("hidden", snap.screen === "title");
      if (snap.bestScore > 0) {
        this.titleBestScore.textContent = `Royal Chronicle Best Score: ${snap.bestScore}`;
      } else {
        this.titleBestScore.textContent = "";
      }
      this.hudDayLabel.textContent = `DAY ${snap.day} / ${snap.maxDays}`;
      this.hudSeasonName.textContent = snap.season.name;
      this.hudForecast.textContent = snap.season.forecast;
      this.hudSeasonDot.className = "season-dot";
      if (snap.season.id === "cloudburst") this.hudSeasonDot.classList.add("cloudburst");
      else if (snap.season.id === "early_dry" || snap.season.id === "deep_dry") this.hudSeasonDot.classList.add("dry");
      else if (snap.season.id === "water_festival") this.hudSeasonDot.classList.add("festival");
      this.hudInflow.textContent = `+${snap.inflowRate}`;
      this.hudOutflow.textContent = `-${snap.outflowRate}`;
      const netSign = snap.netFlowRate >= 0 ? "+" : "";
      const netState = snap.netFlowRate > 2 ? "Filling" : snap.netFlowRate < -2 ? "Draining" : "Balanced";
      this.hudNet.textContent = `Net: ${netSign}${snap.netFlowRate} L/s (${netState})`;
      this.hudNet.className = `hud-sub ${snap.netFlowRate >= 0 ? "budget-net-pos" : "budget-net-neg"}`;
      const sheaves = this.hudHarvests.querySelectorAll(".sheaf");
      sheaves.forEach((el, idx) => {
        el.classList.toggle("earned", idx < snap.harvests);
      });
      const stones = this.hudLevee.querySelectorAll(".stone-pip");
      stones.forEach((el, idx) => {
        el.classList.toggle("broken", idx >= snap.leveeIntegrity);
      });
      this.hudScore.textContent = String(snap.score);
      this.btnPause.textContent = snap.paused ? "Play" : "Pause";
      this.btnPause.classList.toggle("active", snap.paused);
      this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
      this.btnSpeed.classList.toggle("active", snap.speedMultiplier === 2);
      if (snap.screen === "playing" && snap.tutorialActive) {
        const def = TUTORIAL_STEPS[snap.tutorialStep] ?? TUTORIAL_STEPS[0];
        this.tutorialDock.classList.remove("hidden");
        this.tutStepTag.textContent = `ROYAL ENGINEER TRAINING \u2022 STEP ${snap.tutorialStep + 1} OF ${TUTORIAL_STEPS.length}`;
        this.tutTitle.textContent = def.title;
        this.tutText.textContent = def.text;
        this.btnTutNext.textContent = def.nextLabel;
        const waiting = Boolean(def.waitForSluiceOpen && !snap.sluices[def.waitForSluiceOpen].open);
        this.btnTutNext.disabled = waiting;
        this.btnTutNext.style.opacity = waiting ? "0.55" : "1";
      } else {
        this.tutorialDock.classList.add("hidden");
      }
      if (snap.screen === "gameover") {
        this.modalPopup.classList.add("hidden");
        this.modalSummary.classList.remove("hidden");
        this.summaryKicker.textContent = snap.victory ? "Bon Om Touk \u2022 Royal Triumph" : "Annual Engineering Review";
        this.summaryTitle.textContent = snap.victory && snap.harvests >= 3 ? "Water Festival Regatta!" : snap.victory ? "Angkor Sustained!" : "Hydraulic Challenge Unfinished";
        this.summaryBody.textContent = snap.endReason;
        this.sumHarvests.textContent = `${snap.harvests} / ${snap.targetHarvests}`;
        this.sumScore.textContent = String(snap.score);
        this.sumBest.textContent = String(snap.bestScore);
        this.summaryLesson.innerHTML = "<strong>Hydraulic Takeaway:</strong> Ancient Khmer engineers mastered seasonal water budgeting\u2014capturing peak monsoon inflow in Barays, venting storm surges down spillways, and rationing stored water across dry months.";
      } else {
        this.modalSummary.classList.add("hidden");
      }
    }
  };

  // src/scenes/AngkorScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var WORLD_W = 1200;
  var WORLD_H = 720;
  var AngkorScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    worldContainer;
    bgImage;
    canalGfx;
    barayGfx;
    fxGfx;
    tutorialRingGfx;
    weatherGfx;
    sluiceVisuals = {};
    barayVisuals = {};
    paddyVisuals = {};
    regattaBoats = [];
    canalSegments = [];
    flowParticles = [];
    rainDrops = [];
    elapsed = 0;
    onResizeBound;
    unsubSimListeners = [];
    constructor() {
      super({ key: "AngkorScene" });
    }
    bindDependencies(sim, audio) {
      this.sim = sim;
      this.audio = audio;
    }
    preload() {
      if (!this.textures.exists("angkor_terrain")) {
        this.load.image("angkor_terrain", "assets/backgrounds/angkor_terrain.png");
      }
      if (!this.textures.exists("temple_landmark")) {
        this.load.image("temple_landmark", "assets/sprites/temple_landmark.png");
      }
      if (!this.textures.exists("regatta_boat")) {
        this.load.image("regatta_boat", "assets/sprites/regatta_boat.png");
      }
      if (!this.textures.exists("sluice_gate")) {
        this.load.spritesheet("sluice_gate", "assets/sprites/sluice_gate_sheet_2x1.png", {
          frameWidth: 256,
          frameHeight: 256
        });
      }
      if (!this.textures.exists("rice_paddy")) {
        this.load.spritesheet("rice_paddy", "assets/sprites/rice_paddy_sheet_4x1.png", {
          frameWidth: 256,
          frameHeight: 256
        });
      }
    }
    create() {
      this.elapsed = 0;
      this.sluiceVisuals = {};
      this.barayVisuals = {};
      this.paddyVisuals = {};
      this.regattaBoats = [];
      this.unsubSimListeners = [];
      this.bgImage = this.add.image(0, 0, "angkor_terrain").setOrigin(0.5, 0.5).setDepth(0);
      this.worldContainer = this.add.container(0, 0).setDepth(5);
      this.defineCanalSegments();
      this.canalGfx = this.add.graphics();
      this.barayGfx = this.add.graphics();
      this.fxGfx = this.add.graphics();
      this.tutorialRingGfx = this.add.graphics();
      this.weatherGfx = this.add.graphics().setDepth(30);
      this.worldContainer.add([this.canalGfx, this.barayGfx]);
      const temple = this.add.image(560, 290, "temple_landmark");
      temple.setDisplaySize(134, 134);
      this.worldContainer.add(temple);
      const inflowLabel = this.add.text(560, 36, "KULEN MOUNTAIN INFLOW", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#e8fff9",
        backgroundColor: "#1b3d38cc",
        padding: { x: 10, y: 4 }
      }).setOrigin(0.5, 0.5);
      const spillwayLabel = this.add.text(1095, 650, "SPILLWAY\nOUTFALL", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "12px",
        color: "#f7e6c4",
        align: "center",
        backgroundColor: "#2d2217cc",
        padding: { x: 6, y: 4 }
      }).setOrigin(0.5, 0.5);
      this.worldContainer.add([inflowLabel, spillwayLabel]);
      this.createBarayVisual("west", 290, 315, 330, 206, "WEST BARAY");
      this.createBarayVisual("east", 830, 315, 330, 206, "EAST BARAY");
      this.createPaddyVisual("west", 290, 595, "WEST TERRACES");
      this.createPaddyVisual("center", 560, 595, "ROYAL PADDIES");
      this.createPaddyVisual("east", 830, 595, "EAST TERRACES");
      this.createSluiceVisual("S1", 425, 122, false);
      this.createSluiceVisual("S2", 695, 122, false);
      this.createSluiceVisual("S3", 1095, 295, true);
      this.createSluiceVisual("S4", 290, 468, true);
      this.createSluiceVisual("S5", 560, 468, true);
      this.createSluiceVisual("S6", 830, 468, true);
      this.createRegattaBoats();
      this.worldContainer.add([this.fxGfx, this.tutorialRingGfx]);
      this.flowParticles = [];
      for (let i = 0; i < this.canalSegments.length; i++) {
        const count = 6;
        for (let j = 0; j < count; j++) {
          this.flowParticles.push({
            pathIndex: i,
            t: j / count,
            speed: 0.35 + j % 3 * 0.06,
            offset: (j % 3 - 1) * 7
          });
        }
      }
      this.rainDrops = [];
      for (let i = 0; i < 65; i++) {
        this.rainDrops.push({
          x: Math.random() * 1400,
          y: Math.random() * 900,
          len: 14 + Math.random() * 14,
          speed: 480 + Math.random() * 240
        });
      }
      const onBreach = () => {
        this.cameras.main.shake(320, 8e-3);
        this.audio.playBreach();
      };
      const onHarvest = () => {
        this.audio.playHarvest();
      };
      const onFestival = () => {
        this.audio.playFestival();
      };
      const onWarnSplash = (intensity) => {
        this.audio.playWarningSplash(intensity);
      };
      const onSluice = (_id, open) => {
        this.audio.playSluice(open);
      };
      this.sim.on("leveeBreach", onBreach);
      this.sim.on("harvestCompleted", onHarvest);
      this.sim.on("festivalStarted", onFestival);
      this.sim.on("warningSplash", onWarnSplash);
      this.sim.on("sluiceToggled", onSluice);
      this.unsubSimListeners.push(
        () => this.sim.off("leveeBreach", onBreach),
        () => this.sim.off("harvestCompleted", onHarvest),
        () => this.sim.off("festivalStarted", onFestival),
        () => this.sim.off("warningSplash", onWarnSplash),
        () => this.sim.off("sluiceToggled", onSluice)
      );
      this.applyResponsiveLayout(this.scale.width, this.scale.height);
      this.onResizeBound = (gameSize) => {
        this.applyResponsiveLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
        for (const unsub of this.unsubSimListeners) {
          unsub();
        }
        this.unsubSimListeners = [];
      });
    }
    defineCanalSegments() {
      this.canalSegments = [
        // 0: Northern river inflow trunk
        { x1: 560, y1: 18, x2: 560, y2: 122, width: 38, getFlow: (s) => s.inflowRate },
        // 1: West distribution canal (Junction -> West Baray corner)
        { x1: 560, y1: 122, x2: 290, y2: 122, width: 32, getFlow: (s) => s.sluices.S1.flowRate },
        // 2: West intake drop into West Baray
        { x1: 290, y1: 122, x2: 290, y2: 215, width: 32, getFlow: (s) => s.sluices.S1.flowRate },
        // 3: East distribution canal (Junction -> East Baray corner)
        { x1: 560, y1: 122, x2: 830, y2: 122, width: 32, getFlow: (s) => s.sluices.S2.flowRate + s.sluices.S3.flowRate * 0.5 },
        // 4: East intake drop into East Baray
        { x1: 830, y1: 122, x2: 830, y2: 215, width: 32, getFlow: (s) => s.sluices.S2.flowRate },
        // 5: Emergency Spillway horizontal feed
        { x1: 830, y1: 122, x2: 1095, y2: 122, width: 30, getFlow: (s) => s.sluices.S3.flowRate },
        // 6: Emergency Spillway vertical chute (through S3 to outfall)
        { x1: 1095, y1: 122, x2: 1095, y2: 695, width: 32, getFlow: (s) => s.sluices.S3.flowRate },
        // 7: West Baray -> West Rice Paddies (through S4)
        { x1: 290, y1: 416, x2: 290, y2: 545, width: 30, getFlow: (s) => s.sluices.S4.flowRate },
        // 8: West Baray -> Center Cross-Canal
        { x1: 454, y1: 392, x2: 560, y2: 392, width: 26, getFlow: (s) => s.sluices.S5.flowRate * 0.7 },
        // 9: East Baray -> Center Cross-Canal
        { x1: 666, y1: 392, x2: 560, y2: 392, width: 26, getFlow: (s) => s.sluices.S5.flowRate * 0.7 },
        // 10: Center Cross-Canal -> Central Royal Paddies (through S5)
        { x1: 560, y1: 392, x2: 560, y2: 545, width: 30, getFlow: (s) => s.sluices.S5.flowRate },
        // 11: East Baray -> East Rice Paddies (through S6)
        { x1: 830, y1: 416, x2: 830, y2: 545, width: 30, getFlow: (s) => s.sluices.S6.flowRate }
      ];
    }
    createBarayVisual(id, cx, cy, w, h, label) {
      const titleText = this.add.text(cx, cy - h / 2 + 22, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#fff4d4",
        stroke: "#1d160e",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5);
      const gaugeText = this.add.text(cx, cy + h / 2 - 26, "40% \u2022 1.8m", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "16px",
        color: "#ffffff",
        backgroundColor: "#1b2b27cc",
        padding: { x: 10, y: 4 }
      }).setOrigin(0.5, 0.5);
      const warnText = this.add.text(cx, cy, "LEVEE OVERFLOW!", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "17px",
        fontStyle: "bold",
        color: "#fff3d1",
        backgroundColor: "#b8321ae6",
        padding: { x: 10, y: 5 }
      }).setOrigin(0.5, 0.5).setVisible(false);
      this.worldContainer.add([titleText, gaugeText, warnText]);
      this.barayVisuals[id] = { id, cx, cy, w, h, titleText, gaugeText, warnText };
    }
    createPaddyVisual(id, cx, cy, label) {
      const pLeft = this.add.sprite(cx - 56, cy, "rice_paddy", 1).setDisplaySize(108, 108);
      const pRight = this.add.sprite(cx + 56, cy, "rice_paddy", 1).setDisplaySize(108, 108);
      const titleText = this.add.text(cx, cy - 64, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#fff4d4",
        backgroundColor: "#251d13d9",
        padding: { x: 8, y: 2 }
      }).setOrigin(0.5, 0.5);
      const statText = this.add.text(cx, cy + 68, "Moisture 50% \u2022 Crop 10%", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "13px",
        color: "#e6f7ea",
        backgroundColor: "#1d2b1fd9",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5, 0.5);
      this.worldContainer.add([pLeft, pRight, titleText, statText]);
      this.paddyVisuals[id] = { id, cx, cy, plots: [pLeft, pRight], titleText, statText };
    }
    createSluiceVisual(id, x, y, vertical) {
      const sprite = this.add.sprite(x, y, "sluice_gate", 0);
      sprite.setDisplaySize(78, 78);
      if (!vertical) {
        sprite.setRotation(Math.PI / 2);
      }
      const badgeBg = this.add.graphics();
      const badgeY = vertical ? y : y - 48;
      const badgeX = vertical ? x + 56 : x;
      const badgeText = this.add.text(badgeX, badgeY - 7, id, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#fff7e0"
      }).setOrigin(0.5, 0.5);
      const statusText = this.add.text(badgeX, badgeY + 9, "SHUT", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "11px",
        color: "#ffd99e"
      }).setOrigin(0.5, 0.5);
      const hitZone = this.add.zone(x, y, 108, 98).setInteractive({ useHandCursor: true });
      hitZone.on("pointerdown", () => {
        this.audio.unlockAndStartBgm();
        this.sim.toggleSluice(id);
        this.tweens.add({
          targets: sprite,
          scaleX: sprite.scaleX * 1.12,
          scaleY: sprite.scaleY * 1.12,
          duration: 85,
          yoyo: true,
          ease: "Quad.easeOut"
        });
      });
      this.worldContainer.add([sprite, badgeBg, badgeText, statusText, hitZone]);
      this.sluiceVisuals[id] = { id, x, y, vertical, sprite, badgeBg, badgeText, statusText, hitZone };
    }
    createRegattaBoats() {
      const configs = [
        { barayId: "west", y: 285, minX: 185, maxX: 395, dir: 1, speed: 62 },
        { barayId: "west", y: 342, minX: 185, maxX: 395, dir: -1, speed: 54 },
        { barayId: "east", y: 285, minX: 725, maxX: 935, dir: 1, speed: 58 },
        { barayId: "east", y: 342, minX: 725, maxX: 935, dir: -1, speed: 65 }
      ];
      for (const c of configs) {
        const startX = c.dir === 1 ? c.minX + 20 : c.maxX - 20;
        const sprite = this.add.sprite(startX, c.y, "regatta_boat").setDisplaySize(108, 28).setVisible(false);
        sprite.setFlipX(c.dir === -1);
        this.worldContainer.add(sprite);
        this.regattaBoats.push({
          sprite,
          barayId: c.barayId,
          y: c.y,
          minX: c.minX,
          maxX: c.maxX,
          dir: c.dir,
          speed: c.speed
        });
      }
    }
    applyResponsiveLayout(viewW, viewH) {
      if (!this.bgImage || !this.worldContainer) return;
      const bgScale = Math.max(viewW / 2048, viewH / 1024);
      this.bgImage.setPosition(viewW / 2, viewH / 2).setScale(bgScale);
      const isPortrait = viewH > viewW;
      const topSafe = isPortrait ? 132 : viewW < 920 ? 96 : 74;
      const bottomSafe = isPortrait ? 90 : 18;
      const sideSafe = 12;
      const availW = Math.max(200, viewW - sideSafe * 2);
      const availH = Math.max(200, viewH - topSafe - bottomSafe);
      const scale = Math.min(availW / WORLD_W, availH / WORLD_H);
      const worldPxW = WORLD_W * scale;
      const worldPxH = WORLD_H * scale;
      this.worldContainer.setScale(scale);
      this.worldContainer.setPosition(
        (viewW - worldPxW) / 2,
        topSafe + (availH - worldPxH) / 2
      );
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.1);
      this.elapsed += dt;
      this.sim.step(dt);
      const snap = this.sim.getSnapshot();
      this.drawCanalsAndParticles(snap, dt);
      this.drawBarays(snap);
      this.updatePaddies(snap);
      this.updateSluices(snap);
      this.updateRegattaBoats(snap, dt);
      this.drawTutorialHighlight(snap);
      this.drawWeather(snap, dt);
    }
    drawCanalsAndParticles(snap, dt) {
      this.canalGfx.clear();
      this.fxGfx.clear();
      for (const seg of this.canalSegments) {
        this.canalGfx.lineStyle(seg.width + 14, 6047537, 0.95);
        this.canalGfx.lineBetween(seg.x1, seg.y1, seg.x2, seg.y2);
        this.canalGfx.lineStyle(seg.width + 6, 10387798, 0.95);
        this.canalGfx.lineBetween(seg.x1, seg.y1, seg.x2, seg.y2);
        const flow = seg.getFlow(snap);
        const hasFlow = flow > 0.5;
        const waterColor = hasFlow ? 1805183 : 2770239;
        const waterAlpha = hasFlow ? Math.min(1, 0.72 + flow / 70) : 0.78;
        this.canalGfx.lineStyle(seg.width - 2, waterColor, waterAlpha);
        this.canalGfx.lineBetween(seg.x1, seg.y1, seg.x2, seg.y2);
        if (hasFlow) {
          this.canalGfx.lineStyle(Math.max(6, seg.width - 14), 3854781, 0.45);
          this.canalGfx.lineBetween(seg.x1, seg.y1, seg.x2, seg.y2);
        }
      }
      const junctions = [
        { x: 560, y: 122, r: 24 },
        { x: 290, y: 122, r: 20 },
        { x: 830, y: 122, r: 20 },
        { x: 1095, y: 122, r: 20 },
        { x: 560, y: 392, r: 19 }
      ];
      for (const j of junctions) {
        this.canalGfx.fillStyle(9335370, 1);
        this.canalGfx.fillCircle(j.x, j.y, j.r + 5);
        this.canalGfx.fillStyle(2070922, 1);
        this.canalGfx.fillCircle(j.x, j.y, j.r);
      }
      for (const p of this.flowParticles) {
        const seg = this.canalSegments[p.pathIndex];
        const flow = seg.getFlow(snap);
        if (flow <= 0.5) continue;
        const speedScale = Math.min(2.6, 0.5 + flow / 22);
        p.t = (p.t + dt * p.speed * speedScale) % 1;
        const dx = seg.x2 - seg.x1;
        const dy = seg.y2 - seg.y1;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const px = seg.x1 + dx * p.t + nx * p.offset;
        const py = seg.y1 + dy * p.t + ny * p.offset;
        this.fxGfx.fillStyle(13172726, 0.82);
        this.fxGfx.fillCircle(px, py, 3.2);
      }
    }
    drawBarays(snap) {
      this.barayGfx.clear();
      for (const id of ["west", "east"]) {
        const vis = this.barayVisuals[id];
        const b = snap.barays[id];
        if (!vis) continue;
        const left = vis.cx - vis.w / 2;
        const top = vis.cy - vis.h / 2;
        const leveeColor = b.overflowing ? 14043179 : b.warning ? 14261048 : 10190419;
        this.barayGfx.fillStyle(4864294, 0.96);
        this.barayGfx.fillRoundedRect(left - 12, top - 12, vis.w + 24, vis.h + 24, 14);
        this.barayGfx.fillStyle(leveeColor, 0.96);
        this.barayGfx.fillRoundedRect(left - 6, top - 6, vis.w + 12, vis.h + 12, 10);
        this.barayGfx.fillStyle(2635056, 1);
        this.barayGfx.fillRoundedRect(left + 4, top + 4, vis.w - 8, vis.h - 8, 6);
        const innerW = vis.w - 14;
        const innerH = vis.h - 14;
        const fillRatio = Math.max(0.04, Math.min(1, b.percent / 100));
        const waterH = innerH * fillRatio;
        const waterTop = top + 7 + (innerH - waterH);
        const deepColor = b.warning ? 1472640 : 1539186;
        const shimmerColor = b.warning ? 5105390 : 3525046;
        this.barayGfx.fillStyle(deepColor, 0.95);
        this.barayGfx.fillRoundedRect(left + 7, waterTop, innerW, waterH, 5);
        this.barayGfx.lineStyle(2, shimmerColor, 0.45);
        const rippleRows = Math.max(1, Math.floor(waterH / 34));
        for (let r = 0; r < rippleRows; r++) {
          const ry = waterTop + 14 + r * 32;
          if (ry > top + vis.h - 14) break;
          const waveShift = Math.sin(this.elapsed * 2.2 + r * 1.4 + (id === "west" ? 0 : 2)) * 16;
          this.barayGfx.lineBetween(left + 32 + waveShift, ry, left + 108 + waveShift, ry);
          this.barayGfx.lineBetween(left + 170 - waveShift, ry + 8, left + 260 - waveShift, ry + 8);
        }
        const gaugeX = id === "west" ? left + 14 : left + vis.w - 22;
        const gaugeTop = top + 38;
        const gaugeH = vis.h - 76;
        this.barayGfx.fillStyle(1446413, 0.78);
        this.barayGfx.fillRoundedRect(gaugeX, gaugeTop, 8, gaugeH, 4);
        const barH = gaugeH * (b.percent / 100);
        const barCol = b.percent >= 85 ? 16739661 : b.percent <= 20 ? 15906116 : 4581583;
        this.barayGfx.fillStyle(barCol, 1);
        this.barayGfx.fillRoundedRect(gaugeX + 1, gaugeTop + (gaugeH - barH), 6, barH, 3);
        if (b.warning) {
          const pulse = (Math.sin(this.elapsed * 8) + 1) * 0.5;
          this.fxGfx.lineStyle(3, 14221311, 0.5 + pulse * 0.45);
          this.fxGfx.strokeRoundedRect(
            left - 10 - pulse * 6,
            top - 10 - pulse * 6,
            vis.w + 20 + pulse * 12,
            vis.h + 20 + pulse * 12,
            14
          );
          for (let k = 0; k < 6; k++) {
            const ang = this.elapsed * 2.5 + k * 1.05;
            const sx = vis.cx + Math.cos(ang) * (vis.w * 0.48);
            const sy = vis.cy + Math.sin(ang * 1.3) * (vis.h * 0.49);
            this.fxGfx.fillStyle(14876671, 0.85);
            this.fxGfx.fillCircle(sx, sy, 3.5 + pulse * 2);
          }
        }
        vis.gaugeText.setText(`${b.percent}% \u2022 ${b.depthMeters.toFixed(1)}m`);
        if (b.overflowing) {
          vis.warnText.setVisible(true);
          vis.warnText.setText(`BREACH RISK ${Math.round(b.breachStress)}%`);
        } else if (b.warning) {
          vis.warnText.setVisible(true);
          vis.warnText.setText("HIGH WATER \u2014 OPEN S3");
        } else {
          vis.warnText.setVisible(false);
        }
      }
    }
    updatePaddies(snap) {
      for (const pid of ["west", "center", "east"]) {
        const vis = this.paddyVisuals[pid];
        const p = snap.paddies[pid];
        if (!vis) continue;
        let frame = 1;
        if (p.moisture < 22) {
          frame = 0;
        } else if (p.growth >= 72) {
          frame = 2;
        }
        for (const plot of vis.plots) {
          if (plot.frame.name !== String(frame)) {
            plot.setFrame(frame);
          }
        }
        const statusTag = p.status === "parched" ? "PARCHED!" : p.status === "ripe" ? "RIPE" : p.status === "flooded" ? "FLOODED" : "LUSH";
        vis.statText.setText(`Water ${Math.round(p.moisture)}% \u2022 Crop ${Math.round(p.growth)}% (${statusTag})`);
        vis.statText.setBackgroundColor(
          p.status === "parched" ? "#8c2d19e0" : p.status === "ripe" ? "#8a6516e0" : "#1b3d28d9"
        );
      }
    }
    updateSluices(snap) {
      for (const id of ["S1", "S2", "S3", "S4", "S5", "S6"]) {
        const vis = this.sluiceVisuals[id];
        const st = snap.sluices[id];
        if (!vis) continue;
        vis.sprite.setFrame(st.open ? 1 : 0);
        const badgeY = vis.vertical ? vis.y : vis.y - 48;
        const badgeX = vis.vertical ? vis.x + 56 : vis.x;
        vis.badgeBg.clear();
        const fillCol = st.open ? 1733988 : 4535587;
        const borderCol = st.open ? 7271128 : 13215339;
        vis.badgeBg.fillStyle(fillCol, 0.94);
        vis.badgeBg.fillRoundedRect(badgeX - 28, badgeY - 20, 56, 40, 8);
        vis.badgeBg.lineStyle(2, borderCol, 1);
        vis.badgeBg.strokeRoundedRect(badgeX - 28, badgeY - 20, 56, 40, 8);
        vis.statusText.setText(st.open ? "OPEN" : "SHUT");
        vis.statusText.setColor(st.open ? "#9affeb" : "#f2cda0");
      }
    }
    updateRegattaBoats(snap, dt) {
      const show = snap.festivalActive;
      for (const boat of this.regattaBoats) {
        boat.sprite.setVisible(show);
        if (!show) continue;
        boat.sprite.x += boat.dir * boat.speed * dt;
        boat.sprite.y = boat.y + Math.sin(this.elapsed * 3.5 + boat.minX) * 3;
        if (boat.sprite.x >= boat.maxX) {
          boat.dir = -1;
          boat.sprite.setFlipX(true);
        } else if (boat.sprite.x <= boat.minX) {
          boat.dir = 1;
          boat.sprite.setFlipX(false);
        }
        const wakeX = boat.sprite.x - boat.dir * 46;
        this.fxGfx.lineStyle(2, 16771486, 0.75);
        this.fxGfx.lineBetween(wakeX, boat.sprite.y - 4, wakeX - boat.dir * 18, boat.sprite.y - 9);
        this.fxGfx.lineBetween(wakeX, boat.sprite.y + 4, wakeX - boat.dir * 18, boat.sprite.y + 9);
      }
    }
    drawTutorialHighlight(snap) {
      this.tutorialRingGfx.clear();
      if (snap.screen !== "playing" || !snap.tutorialActive) return;
      const stepDef = TUTORIAL_STEPS[snap.tutorialStep];
      if (!stepDef?.highlightSluice) return;
      const vis = this.sluiceVisuals[stepDef.highlightSluice];
      if (!vis) return;
      const pulse = (Math.sin(this.elapsed * 6) + 1) * 0.5;
      const radius = 48 + pulse * 10;
      this.tutorialRingGfx.lineStyle(4, 16767334, 0.65 + pulse * 0.35);
      this.tutorialRingGfx.strokeCircle(vis.x, vis.y, radius);
      this.tutorialRingGfx.lineStyle(2, 16777215, 0.8);
      this.tutorialRingGfx.strokeCircle(vis.x, vis.y, radius - 6);
    }
    drawWeather(snap, dt) {
      this.weatherGfx.clear();
      const rain = snap.season.rainIntensity;
      if (rain <= 0.05) return;
      const w = this.scale.width;
      const h = this.scale.height;
      const activeCount = Math.floor(this.rainDrops.length * rain);
      this.weatherGfx.lineStyle(1.5, 13235199, 0.25 + rain * 0.35);
      for (let i = 0; i < activeCount; i++) {
        const d = this.rainDrops[i];
        d.x -= d.speed * 0.22 * dt;
        d.y += d.speed * dt;
        if (d.y > h + 20) {
          d.y = -20;
          d.x = Math.random() * (w + 180);
        }
        if (d.x < -40) {
          d.x = w + 40;
        }
        this.weatherGfx.lineBetween(d.x, d.y, d.x - d.len * 0.22, d.y + d.len);
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var HydraulicSimulation = class extends eventemitter3_default {
    screen = "title";
    day = 0;
    maxDays = 100;
    harvests = 0;
    targetHarvests = 3;
    leveeIntegrity = 3;
    maxLeveeIntegrity = 3;
    score = 0;
    bestScore = 0;
    paused = false;
    speedMultiplier = 1;
    tutorialActive = false;
    tutorialStep = 0;
    festivalActive = false;
    victory = false;
    endReason = "";
    inflowRate = 26;
    outflowRate = 14;
    netFlowRate = 12;
    sluices;
    barays;
    paddies;
    seenPopups = /* @__PURE__ */ new Set();
    tutorialCompletedOnce = false;
    warningAudioTimer = 0;
    festivalTimer = 0;
    festivalEndScheduled = false;
    titlePreviewTime = 0;
    constructor() {
      super();
      this.sluices = this.createInitialSluices(true);
      this.barays = this.createInitialBarays();
      this.paddies = this.createInitialPaddies();
    }
    createInitialSluices(forTitlePreview) {
      return {
        S1: { id: "S1", name: "West Intake Sluice", shortLabel: "West In", open: forTitlePreview, flowRate: 0 },
        S2: { id: "S2", name: "East Intake Sluice", shortLabel: "East In", open: true, flowRate: 0 },
        S3: { id: "S3", name: "Emergency Spillway", shortLabel: "Spillway", open: false, flowRate: 0 },
        S4: { id: "S4", name: "West Irrigation Sluice", shortLabel: "West Pad", open: forTitlePreview, flowRate: 0 },
        S5: { id: "S5", name: "Center Cross-Canal", shortLabel: "Center", open: forTitlePreview, flowRate: 0 },
        S6: { id: "S6", name: "East Irrigation Sluice", shortLabel: "East Pad", open: true, flowRate: 0 }
      };
    }
    createInitialBarays() {
      return {
        west: {
          id: "west",
          name: "West Baray",
          volume: 380,
          capacity: 1e3,
          percent: 38,
          depthMeters: 1.7,
          overflowing: false,
          warning: false,
          breachStress: 0,
          breachCooldown: 0
        },
        east: {
          id: "east",
          name: "East Baray",
          volume: 460,
          capacity: 1e3,
          percent: 46,
          depthMeters: 2.1,
          overflowing: false,
          warning: false,
          breachStress: 0,
          breachCooldown: 0
        }
      };
    }
    createInitialPaddies() {
      return {
        west: { id: "west", name: "West Terraces", moisture: 42, growth: 8, status: "healthy" },
        center: { id: "center", name: "Royal Paddies", moisture: 48, growth: 10, status: "healthy" },
        east: { id: "east", name: "East Terraces", moisture: 54, growth: 12, status: "healthy" }
      };
    }
    setBestScore(best) {
      if (Number.isFinite(best) && best > this.bestScore) {
        this.bestScore = Math.floor(best);
      }
    }
    startNewGame(skipTutorial = false) {
      this.screen = "playing";
      this.day = 1;
      this.harvests = 0;
      this.leveeIntegrity = this.maxLeveeIntegrity;
      this.score = 0;
      this.paused = false;
      this.speedMultiplier = 1;
      this.festivalActive = false;
      this.festivalTimer = 0;
      this.festivalEndScheduled = false;
      this.victory = false;
      this.endReason = "";
      this.warningAudioTimer = 0;
      this.seenPopups.clear();
      const runTutorial = !skipTutorial && !this.tutorialCompletedOnce;
      this.tutorialActive = runTutorial;
      this.tutorialStep = 0;
      this.sluices = this.createInitialSluices(!runTutorial);
      this.barays = this.createInitialBarays();
      this.paddies = this.createInitialPaddies();
      this.emit("stateChanged", this.getSnapshot());
    }
    advanceTutorial() {
      if (!this.tutorialActive) return;
      const current = TUTORIAL_STEPS[this.tutorialStep];
      if (current?.waitForSluiceOpen && !this.sluices[current.waitForSluiceOpen].open) {
        return;
      }
      this.tutorialStep++;
      if (this.tutorialStep >= TUTORIAL_STEPS.length) {
        this.finishTutorial();
      } else {
        this.emit("stateChanged", this.getSnapshot());
      }
    }
    skipTutorial() {
      if (!this.tutorialActive) return;
      this.sluices.S1.open = true;
      this.sluices.S2.open = true;
      this.sluices.S4.open = true;
      this.sluices.S5.open = true;
      this.sluices.S6.open = true;
      this.finishTutorial();
    }
    finishTutorial() {
      this.tutorialActive = false;
      this.tutorialCompletedOnce = true;
      this.emit("toast", "Royal Year Begins \u2014 Balance Monsoon & Dry Seasons!", "good");
      this.emit("stateChanged", this.getSnapshot());
    }
    toggleSluice(id) {
      if (this.screen !== "playing") return false;
      const sluice = this.sluices[id];
      if (!sluice) return false;
      sluice.open = !sluice.open;
      this.emit("sluiceToggled", id, sluice.open);
      if (this.tutorialActive) {
        const stepDef = TUTORIAL_STEPS[this.tutorialStep];
        if (stepDef?.waitForSluiceOpen === id && sluice.open) {
          this.tutorialStep++;
          if (this.tutorialStep >= TUTORIAL_STEPS.length) {
            this.finishTutorial();
          }
        }
      }
      this.emit("stateChanged", this.getSnapshot());
      return sluice.open;
    }
    setPaused(p) {
      this.paused = p;
      this.emit("stateChanged", this.getSnapshot());
    }
    toggleSpeed() {
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.emit("stateChanged", this.getSnapshot());
    }
    triggerPopupOnce(id) {
      if (this.seenPopups.has(id)) return;
      this.seenPopups.add(id);
      this.paused = true;
      this.emit("popupTriggered", id);
      this.emit("stateChanged", this.getSnapshot());
    }
    step(rawDt) {
      const dt = Math.min(Math.max(rawDt, 0), 0.1);
      if (this.screen === "title") {
        this.titlePreviewTime += dt;
        this.barays.west.volume = 620 + Math.sin(this.titlePreviewTime * 0.5) * 35;
        this.barays.east.volume = 680 + Math.cos(this.titlePreviewTime * 0.45) * 35;
        this.updateBarayDerived(this.barays.west);
        this.updateBarayDerived(this.barays.east);
        this.sluices.S1.flowRate = 14;
        this.sluices.S2.flowRate = 14;
        this.sluices.S3.flowRate = 0;
        this.sluices.S4.flowRate = 11;
        this.sluices.S5.flowRate = 9;
        this.sluices.S6.flowRate = 11;
        return;
      }
      if (this.screen !== "playing" || this.paused) {
        return;
      }
      if (this.tutorialActive) {
        this.stepHydraulics(dt * 0.7, true);
        this.emit("stateChanged", this.getSnapshot());
        return;
      }
      const simDt = dt * this.speedMultiplier;
      if (this.festivalActive) {
        this.stepHydraulics(simDt * 0.5, true);
        this.festivalTimer += dt;
        if (this.festivalTimer >= 5.5 && !this.festivalEndScheduled) {
          this.festivalEndScheduled = true;
          this.finishYear(true, "Three harvests delivered and the Water Festival Regatta shone across Angkor!");
        }
        this.emit("stateChanged", this.getSnapshot());
        return;
      }
      const prevSeason = getSeasonForDay(this.day, false).id;
      this.day = Math.min(this.maxDays, this.day + simDt * 1.25);
      const currentSeason = getSeasonForDay(this.day, false);
      if (prevSeason !== currentSeason.id) {
        if (currentSeason.id === "cloudburst") {
          this.triggerPopupOnce("cloudburst");
        } else if (currentSeason.id === "early_dry") {
          this.triggerPopupOnce("dry_season");
        }
      }
      this.stepHydraulics(simDt, false);
      if (this.day >= this.maxDays && !this.festivalActive) {
        const barayHealthy = this.barays.west.percent >= 20 || this.barays.east.percent >= 20;
        if (this.harvests >= this.targetHarvests) {
          this.startWaterFestival();
        } else if (this.harvests >= 2 && barayHealthy) {
          this.finishYear(
            true,
            `You completed ${this.harvests} of 3 harvests and kept Angkor fed through the dry season! Aim for 3 harvests next year to unlock the Water Festival Regatta.`
          );
        } else {
          this.finishYear(
            false,
            `The year ended with ${this.harvests} of 3 harvests. Store more monsoon rain in the Barays and ration water carefully during the dry season!`
          );
        }
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    stepHydraulics(dt, safeMode) {
      const season = getSeasonForDay(this.day, this.festivalActive);
      const totalInflow = season.inflowBase;
      this.inflowRate = totalInflow;
      const s1Open = this.sluices.S1.open;
      const s2Open = this.sluices.S2.open;
      const s3Open = this.sluices.S3.open;
      let flowS1 = 0;
      let flowS2 = 0;
      let flowS3 = 0;
      if (s3Open) {
        const intakeShare = (s1Open ? 1 : 0) + (s2Open ? 1 : 0);
        if (intakeShare === 0) {
          flowS3 = totalInflow;
        } else {
          flowS3 = Math.min(46, totalInflow * 0.58);
        }
      }
      const remainingInflow = Math.max(0, totalInflow - flowS3);
      if (s1Open && s2Open) {
        const diff = (this.barays.east.volume - this.barays.west.volume) / 1e3;
        const westShare = Math.min(0.65, Math.max(0.35, 0.5 + diff * 0.25));
        flowS1 = remainingInflow * westShare;
        flowS2 = remainingInflow * (1 - westShare);
      } else if (s1Open) {
        flowS1 = remainingInflow;
      } else if (s2Open) {
        flowS2 = remainingInflow;
      } else if (!s3Open) {
        flowS1 = totalInflow * 0.35;
        flowS2 = totalInflow * 0.35;
      }
      let spillwayBarayDrainWest = 0;
      let spillwayBarayDrainEast = 0;
      if (s3Open) {
        if (this.barays.west.volume > 550) spillwayBarayDrainWest = 14;
        if (this.barays.east.volume > 550) spillwayBarayDrainEast = 14;
        flowS3 += spillwayBarayDrainWest + spillwayBarayDrainEast;
      }
      this.sluices.S1.flowRate = flowS1;
      this.sluices.S2.flowRate = flowS2;
      this.sluices.S3.flowRate = flowS3;
      const westHasWater = this.barays.west.volume > 15;
      const eastHasWater = this.barays.east.volume > 15;
      const flowS4 = this.sluices.S4.open && westHasWater ? 15 : 0;
      const flowS6 = this.sluices.S6.open && eastHasWater ? 15 : 0;
      let flowS5FromWest = 0;
      let flowS5FromEast = 0;
      let flowS5Total = 0;
      if (this.sluices.S5.open) {
        if (westHasWater && eastHasWater) {
          flowS5FromWest = 8;
          flowS5FromEast = 8;
          flowS5Total = 16;
          const equalize = (this.barays.west.volume - this.barays.east.volume) * 0.08 * dt;
          this.barays.west.volume -= equalize;
          this.barays.east.volume += equalize;
        } else if (westHasWater) {
          flowS5FromWest = 14;
          flowS5Total = 14;
        } else if (eastHasWater) {
          flowS5FromEast = 14;
          flowS5Total = 14;
        }
      }
      this.sluices.S4.flowRate = flowS4;
      this.sluices.S5.flowRate = flowS5Total;
      this.sluices.S6.flowRate = flowS6;
      const evapPerBaray = 2.6 * season.evapMultiplier;
      const westDelta = (flowS1 - flowS4 - flowS5FromWest - spillwayBarayDrainWest - evapPerBaray) * dt * 1.45;
      const eastDelta = (flowS2 - flowS6 - flowS5FromEast - spillwayBarayDrainEast - evapPerBaray) * dt * 1.45;
      this.barays.west.volume = Math.max(0, Math.min(this.barays.west.capacity + 20, this.barays.west.volume + westDelta));
      this.barays.east.volume = Math.max(0, Math.min(this.barays.east.capacity + 20, this.barays.east.volume + eastDelta));
      this.outflowRate = flowS3 + flowS4 + flowS5Total + flowS6 + evapPerBaray * 2;
      this.netFlowRate = this.inflowRate - this.outflowRate;
      let maxWarningLevel = 0;
      for (const id of ["west", "east"]) {
        const b = this.barays[id];
        if (b.breachCooldown > 0) {
          b.breachCooldown = Math.max(0, b.breachCooldown - dt);
        }
        this.updateBarayDerived(b);
        if (!safeMode && b.percent >= 85) {
          maxWarningLevel = Math.max(maxWarningLevel, (b.percent - 85) / 15);
          this.triggerPopupOnce("levee_warning");
        }
        if (!safeMode && b.overflowing && b.breachCooldown <= 0) {
          b.breachStress = Math.min(100, b.breachStress + dt * 20);
          if (b.breachStress >= 100) {
            this.handleLeveeBreach(b);
          }
        } else {
          b.breachStress = Math.max(0, b.breachStress - dt * 24);
        }
      }
      if (maxWarningLevel > 0 && !safeMode) {
        this.warningAudioTimer -= dt;
        if (this.warningAudioTimer <= 0) {
          this.warningAudioTimer = Math.max(0.8, 1.8 - maxWarningLevel * 0.9);
          this.emit("warningSplash", maxWarningLevel);
        }
      } else {
        this.warningAudioTimer = 0.2;
      }
      const paddyFlows = {
        west: flowS4,
        center: flowS5Total,
        east: flowS6
      };
      const moistureDrain = 4.2 * season.evapMultiplier;
      let growthSum = 0;
      for (const pid of ["west", "center", "east"]) {
        const p = this.paddies[pid];
        const inflow = paddyFlows[pid] * 0.62;
        p.moisture = Math.max(0, Math.min(100, p.moisture + (inflow - moistureDrain) * dt));
        if (!safeMode) {
          if (p.moisture >= 30 && p.moisture <= 92) {
            p.growth = Math.min(100, p.growth + dt * 4.9);
            p.status = p.growth >= 78 ? "ripe" : "healthy";
            this.score += dt * 2.2;
          } else if (p.moisture > 92) {
            p.growth = Math.min(100, p.growth + dt * 2.4);
            p.status = "flooded";
          } else if (p.moisture >= 18) {
            p.growth = Math.min(100, p.growth + dt * 1.4);
            p.status = "healthy";
          } else {
            p.status = "parched";
          }
        } else {
          p.status = p.moisture < 22 ? "parched" : p.growth >= 78 ? "ripe" : "healthy";
        }
        growthSum += p.growth;
      }
      const avgGrowth = growthSum / 3;
      if (!safeMode && avgGrowth >= 100 && this.harvests < this.targetHarvests) {
        this.completeHarvest();
      }
    }
    updateBarayDerived(b) {
      b.percent = Math.min(100, Math.round(b.volume / b.capacity * 100));
      b.depthMeters = Math.round(b.percent / 100 * 4.5 * 10) / 10;
      b.warning = b.percent >= 85;
      b.overflowing = b.volume >= b.capacity * 0.985;
    }
    handleLeveeBreach(b) {
      b.breachStress = 0;
      b.breachCooldown = 5;
      b.volume = Math.max(250, b.volume - 280);
      this.updateBarayDerived(b);
      this.leveeIntegrity = Math.max(0, this.leveeIntegrity - 1);
      const targetPaddy = b.id === "west" ? this.paddies.west : this.paddies.east;
      targetPaddy.growth = Math.max(0, targetPaddy.growth - 18);
      this.emit("leveeBreach", b.id);
      this.emit("toast", `${b.name} Levee Breached! Open Spillway S3 to relieve pressure!`, "warn");
      if (this.leveeIntegrity <= 0) {
        this.finishYear(
          false,
          "Three levee breaches overwhelmed Angkor\u2019s stone embankments. Next time, open Emergency Spillway S3 whenever a Baray rises above 85%!"
        );
      } else {
        this.triggerPopupOnce("breach_recovery");
      }
    }
    completeHarvest() {
      this.harvests++;
      const bonus = 500 + this.leveeIntegrity * 100;
      this.score += bonus;
      for (const pid of ["west", "center", "east"]) {
        this.paddies[pid].growth = 0;
        this.paddies[pid].status = this.paddies[pid].moisture < 22 ? "parched" : "healthy";
      }
      this.emit("harvestCompleted", this.harvests, bonus);
      this.emit("toast", `Rice Harvest ${this.harvests} of 3 Complete! (+${bonus} Royal Score)`, "good");
      if (this.harvests === 1) {
        this.triggerPopupOnce("harvest_1");
      } else if (this.harvests >= this.targetHarvests) {
        this.startWaterFestival();
      }
    }
    startWaterFestival() {
      if (this.festivalActive) return;
      this.festivalActive = true;
      this.festivalTimer = 0;
      this.barays.west.volume = Math.max(this.barays.west.volume, 680);
      this.barays.east.volume = Math.max(this.barays.east.volume, 680);
      this.updateBarayDerived(this.barays.west);
      this.updateBarayDerived(this.barays.east);
      this.score += 1e3;
      if (this.score > this.bestScore) {
        this.bestScore = Math.floor(this.score);
      }
      this.emit("festivalStarted");
      this.triggerPopupOnce("water_festival");
    }
    finishYear(victory, reason) {
      this.screen = "gameover";
      this.victory = victory;
      this.endReason = reason;
      this.paused = false;
      if (this.score > this.bestScore) {
        this.bestScore = Math.floor(this.score);
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    getSnapshot() {
      const avgGrowth = Math.round(
        (this.paddies.west.growth + this.paddies.center.growth + this.paddies.east.growth) / 3
      );
      return {
        screen: this.screen,
        day: Math.floor(this.day),
        maxDays: this.maxDays,
        season: getSeasonForDay(this.day, this.festivalActive),
        inflowRate: Math.round(this.inflowRate),
        outflowRate: Math.round(this.outflowRate),
        netFlowRate: Math.round(this.netFlowRate),
        harvests: this.harvests,
        targetHarvests: this.targetHarvests,
        harvestProgress: avgGrowth,
        leveeIntegrity: this.leveeIntegrity,
        maxLeveeIntegrity: this.maxLeveeIntegrity,
        score: Math.floor(this.score),
        bestScore: Math.floor(this.bestScore),
        paused: this.paused,
        speedMultiplier: this.speedMultiplier,
        tutorialActive: this.tutorialActive,
        tutorialStep: this.tutorialStep,
        festivalActive: this.festivalActive,
        victory: this.victory,
        endReason: this.endReason,
        sluices: {
          S1: { ...this.sluices.S1 },
          S2: { ...this.sluices.S2 },
          S3: { ...this.sluices.S3 },
          S4: { ...this.sluices.S4 },
          S5: { ...this.sluices.S5 },
          S6: { ...this.sluices.S6 }
        },
        barays: {
          west: { ...this.barays.west },
          east: { ...this.barays.east }
        },
        paddies: {
          west: { ...this.paddies.west },
          center: { ...this.paddies.center },
          east: { ...this.paddies.east }
        }
      };
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 1200))
        ]);
      } catch {
      }
    }
    const sim = new HydraulicSimulation();
    const audio = new AngkorAudio();
    void audio.preload();
    const savedBest = await loadState("angkor_best_score", 0);
    sim.setBestScore(savedBest);
    const onSaveBest = (score) => {
      if (score > 0) {
        void saveState("angkor_best_score", score);
      }
    };
    new HudController(sim, audio, onSaveBest);
    const scene = new AngkorScene();
    scene.bindDependencies(sim, audio);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1b2418",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const buildStateView = () => {
      const snap = sim.getSnapshot();
      const openSluices = ["S1", "S2", "S3", "S4", "S5", "S6"].filter(
        (id) => snap.sluices[id].open
      );
      return {
        screen: snap.screen,
        score: snap.score,
        lives: snap.leveeIntegrity,
        day: snap.day,
        harvests: snap.harvests,
        season: snap.season.id,
        tutorialStep: snap.tutorialStep,
        tutorialActive: snap.tutorialActive,
        festivalActive: snap.festivalActive,
        barays: {
          west: snap.barays.west.percent,
          east: snap.barays.east.percent
        },
        player: {
          role: "Royal Khmer Hydraulic Engineer",
          openSluices
        }
      };
    };
    window.game = {
      get state() {
        return buildStateView();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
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
      toggleSluice(id) {
        sim.toggleSluice(id);
      },
      startGame() {
        sim.startNewGame(false);
      },
      restartGame() {
        sim.startNewGame(true);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUhTN1FEbC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9lZHVjYXRpb24udHMiLCAiLi4vc3JjL2h1ZC50cyIsICIuLi9zcmMvc2NlbmVzL0FuZ2tvclNjZW5lLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBBbmdrb3JBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vaHVkJztcbmltcG9ydCB7IEFuZ2tvclNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQW5na29yU2NlbmUnO1xuaW1wb3J0IHsgSHlkcmF1bGljU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBTbHVpY2VJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBsb2NhbCBvZmZsaW5lIE9GTCBmb250cyBiZWZvcmUgcmVuZGVyaW5nIGNhbnZhcyB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgICBkb2N1bWVudC5mb250cy5yZWFkeSxcbiAgICAgICAgbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHdpbmRvdy5zZXRUaW1lb3V0KHJlc29sdmUsIDEyMDApKSxcbiAgICAgIF0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCBncmFjZWZ1bGx5IHdpdGggZmFsbGJhY2sgZm9udHMgaWYgbmVlZGVkXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IEh5ZHJhdWxpY1NpbXVsYXRpb24oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgQW5na29yQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgLy8gSHlkcmF0ZSBwZXJzaXN0ZW50IGxpZmV0aW1lIGJlc3Qgc2NvcmVcbiAgY29uc3Qgc2F2ZWRCZXN0ID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oJ2FuZ2tvcl9iZXN0X3Njb3JlJywgMCk7XG4gIHNpbS5zZXRCZXN0U2NvcmUoc2F2ZWRCZXN0KTtcblxuICBjb25zdCBvblNhdmVCZXN0ID0gKHNjb3JlOiBudW1iZXIpID0+IHtcbiAgICBpZiAoc2NvcmUgPiAwKSB7XG4gICAgICB2b2lkIHNhdmVTdGF0ZSgnYW5na29yX2Jlc3Rfc2NvcmUnLCBzY29yZSk7XG4gICAgfVxuICB9O1xuXG4gIG5ldyBIdWRDb250cm9sbGVyKHNpbSwgYXVkaW8sIG9uU2F2ZUJlc3QpO1xuXG4gIGNvbnN0IHNjZW5lID0gbmV3IEFuZ2tvclNjZW5lKCk7XG4gIHNjZW5lLmJpbmREZXBlbmRlbmNpZXMoc2ltLCBhdWRpbyk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMWIyNDE4JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gUmVnaXN0ZXIgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGF1dG9tYXRlZCBpbnNwZWN0aW9uICYgcGxheXRlc3RpbmdcbiAgY29uc3QgYnVpbGRTdGF0ZVZpZXcgPSAoKSA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IG9wZW5TbHVpY2VzID0gKFsnUzEnLCAnUzInLCAnUzMnLCAnUzQnLCAnUzUnLCAnUzYnXSBhcyBTbHVpY2VJZFtdKS5maWx0ZXIoXG4gICAgICAoaWQpID0+IHNuYXAuc2x1aWNlc1tpZF0ub3BlbixcbiAgICApO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHNuYXAuc2NyZWVuLFxuICAgICAgc2NvcmU6IHNuYXAuc2NvcmUsXG4gICAgICBsaXZlczogc25hcC5sZXZlZUludGVncml0eSxcbiAgICAgIGRheTogc25hcC5kYXksXG4gICAgICBoYXJ2ZXN0czogc25hcC5oYXJ2ZXN0cyxcbiAgICAgIHNlYXNvbjogc25hcC5zZWFzb24uaWQsXG4gICAgICB0dXRvcmlhbFN0ZXA6IHNuYXAudHV0b3JpYWxTdGVwLFxuICAgICAgdHV0b3JpYWxBY3RpdmU6IHNuYXAudHV0b3JpYWxBY3RpdmUsXG4gICAgICBmZXN0aXZhbEFjdGl2ZTogc25hcC5mZXN0aXZhbEFjdGl2ZSxcbiAgICAgIGJhcmF5czoge1xuICAgICAgICB3ZXN0OiBzbmFwLmJhcmF5cy53ZXN0LnBlcmNlbnQsXG4gICAgICAgIGVhc3Q6IHNuYXAuYmFyYXlzLmVhc3QucGVyY2VudCxcbiAgICAgIH0sXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgcm9sZTogJ1JveWFsIEtobWVyIEh5ZHJhdWxpYyBFbmdpbmVlcicsXG4gICAgICAgIG9wZW5TbHVpY2VzLFxuICAgICAgfSxcbiAgICB9O1xuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBidWlsZFN0YXRlVmlldygpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICB0b2dnbGVTbHVpY2UoaWQ6IFNsdWljZUlkKSB7XG4gICAgICBzaW0udG9nZ2xlU2x1aWNlKGlkKTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgIH0sXG4gICAgcmVzdGFydEdhbWUoKSB7XG4gICAgICBzaW0uc3RhcnROZXdHYW1lKHRydWUpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIEFuZ2tvckF1ZGlvIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNixcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYW5na29yX3NsdWljZV9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDcwLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMubWFuYWdlci5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9hbmdrb3JfYmdtLm1wMycsXG4gICAgICBzbHVpY2Vfb3BlbjogJ2Fzc2V0cy9hdWRpby9zbHVpY2Vfb3Blbi53YXYnLFxuICAgICAgc2x1aWNlX2Nsb3NlOiAnYXNzZXRzL2F1ZGlvL3NsdWljZV9jbG9zZS53YXYnLFxuICAgICAgd2FybmluZ19zcGxhc2g6ICdhc3NldHMvYXVkaW8vd2FybmluZ19zcGxhc2gud2F2JyxcbiAgICAgIGJyZWFjaF9zcGxhc2g6ICdhc3NldHMvYXVkaW8vYnJlYWNoX3NwbGFzaC53YXYnLFxuICAgICAgaGFydmVzdF9jaGltZTogJ2Fzc2V0cy9hdWRpby9oYXJ2ZXN0X2NoaW1lLndhdicsXG4gICAgICBmZXN0aXZhbF9mYW5mYXJlOiAnYXNzZXRzL2F1ZGlvL2Zlc3RpdmFsX2ZhbmZhcmUud2F2JyxcbiAgICAgIHVpX2NsaWNrOiAnYXNzZXRzL2F1ZGlvL3VpX2NsaWNrLndhdicsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM2LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVNsdWljZShvcGVuOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngob3BlbiA/ICdzbHVpY2Vfb3BlbicgOiAnc2x1aWNlX2Nsb3NlJywge1xuICAgICAgdm9sdW1lOiAwLjcyLFxuICAgICAgaml0dGVyOiAwLjA2LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlXYXJuaW5nU3BsYXNoKGludGVuc2l0eTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgdm9sID0gTWF0aC5taW4oMC44NSwgMC4zMiArIGludGVuc2l0eSAqIDAuNSk7XG4gICAgY29uc3QgcmF0ZSA9IDAuOTIgKyBpbnRlbnNpdHkgKiAwLjI1O1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCd3YXJuaW5nX3NwbGFzaCcsIHsgdm9sdW1lOiB2b2wsIHJhdGUsIG1pbkdhcE1zOiA0NTAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUJyZWFjaCgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnYnJlYWNoX3NwbGFzaCcsIHsgdm9sdW1lOiAwLjksIG1pbkdhcE1zOiAzMDAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUhhcnZlc3QoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ2hhcnZlc3RfY2hpbWUnLCB7IHZvbHVtZTogMC44IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlGZXN0aXZhbCgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnZmVzdGl2YWxfZmFuZmFyZScsIHsgdm9sdW1lOiAwLjg1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgndWlfY2xpY2snLCB7IHZvbHVtZTogMC41LCBqaXR0ZXI6IDAuMDUgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBQb3B1cEV2ZW50SWQsIFNlYXNvbkluZm8sIFNsdWljZUlkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2xvc3NhcnlFbnRyeSB7XG4gIHRlcm06IHN0cmluZztcbiAgcGxhaW5EZWZpbml0aW9uOiBzdHJpbmc7XG4gIHJlYWxXb3JsZE5vdGU6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZX1RFUk1TOiBHbG9zc2FyeUVudHJ5W10gPSBbXG4gIHtcbiAgICB0ZXJtOiAnQmFyYXkgKFJlc2Vydm9pciknLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdBIG1hc3NpdmUgbWFuLW1hZGUgcmVjdGFuZ3VsYXIgbGFrZSBlbmNsb3NlZCBieSBlYXJ0aGVuIHdhbGxzLCBidWlsdCBieSBLaG1lciBlbmdpbmVlcnMgdG8gc3RvcmUgbW9uc29vbiByYWlud2F0ZXIgZm9yIHRoZSBkcnkgbW9udGhzLicsXG4gICAgcmVhbFdvcmxkTm90ZTpcbiAgICAgICdBbmdrb3JcdTIwMTlzIFdlc3QgQmFyYXkgaXMgOCBrbSBsb25nIGFuZCBzdGlsbCBob2xkcyB3YXRlciBuZWFybHkgMSwwMDAgeWVhcnMgbGF0ZXIhJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdTbHVpY2UgKFdhdGVyIEdhdGUpJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBzbGlkaW5nIG1hc29ucnktYW5kLXRpbWJlciBnYXRlIHBsYWNlZCBhY3Jvc3MgYSBjYW5hbC4gT3BlbmluZyBpdCBsZXRzIHdhdGVyIGZsb3c7IGNsb3NpbmcgaXQgaG9sZHMgd2F0ZXIgYmFjay4nLFxuICAgIHJlYWxXb3JsZE5vdGU6XG4gICAgICAnTW9kZXJuIGh5ZHJvZWxlY3RyaWMgZGFtcyBhbmQgY2l0eSBmbG9vZC1jb250cm9sIGNhbmFscyBzdGlsbCB1c2Ugc2x1aWNlIGdhdGVzIHRvIGNvbnRyb2wgZmxvdy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ1NwaWxsd2F5JyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQW4gZW1lcmdlbmN5IG92ZXJmbG93IGNoYW5uZWwgdGhhdCBzYWZlbHkgY2FycmllcyBleHRyYSBmbG9vZHdhdGVyIGF3YXkgc28gcmVzZXJ2b2lycyBkbyBub3QgYnVyc3QgdGhlaXIgYmFua3MuJyxcbiAgICByZWFsV29ybGROb3RlOlxuICAgICAgJ0V2ZXJ5IGxhcmdlIGRhbSBoYXMgYSBzcGlsbHdheSB0byBwcm90ZWN0IG5lYXJieSB0b3ducyBkdXJpbmcgZXh0cmVtZSBzdG9ybXMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdMZXZlZScsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0EgcmFpc2VkIHN0b25lIG9yIGVhcnRoZW4gZW1iYW5rbWVudCBidWlsdCBhbG9uZyBhIHJlc2Vydm9pciBvciBjYW5hbCB0byBrZWVwIHdhdGVyIGluc2lkZSBpdHMgYmFzaW4uJyxcbiAgICByZWFsV29ybGROb3RlOlxuICAgICAgJ0lmIHdhdGVyIHRvcHMgYSBsZXZlZSBmb3IgdG9vIGxvbmcsIGVyb3Npb24gY2FuIGNhdXNlIGEgYnJlYWNoXHUyMDE0YSBzdWRkZW4gd2FsbCBmYWlsdXJlLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnTW9uc29vbiAmIERyeSBTZWFzb24nLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdTb3V0aGVhc3QgQXNpYVx1MjAxOXMgeWVhcmx5IGNsaW1hdGUgY3ljbGU6IG1vbnRocyBvZiBoZWF2eSBzdW1tZXIgcmFpbnMgZm9sbG93ZWQgYnkgbW9udGhzIG9mIHN1bm55LCBkcnkgd2VhdGhlci4nLFxuICAgIHJlYWxXb3JsZE5vdGU6XG4gICAgICAnU3RvcmluZyB3ZXQtc2Vhc29uIHJ1bm9mZiBsZXRzIGZhcm1lcnMgZ3JvdyAzIHJpY2UgaGFydmVzdHMgYSB5ZWFyIGluc3RlYWQgb2YganVzdCAxLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnV2F0ZXIgQnVkZ2V0IChJbmZsb3cgdnMuIE91dGZsb3cpJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQ29tcGFyaW5nIGhvdyBtdWNoIHdhdGVyIGVudGVycyBhIHN5c3RlbSAoaW5mbG93KSBhZ2FpbnN0IGhvdyBtdWNoIGxlYXZlcyAob3V0ZmxvdyArIGV2YXBvcmF0aW9uKS4nLFxuICAgIHJlYWxXb3JsZE5vdGU6XG4gICAgICAnQ2l2aWwgZW5naW5lZXJzIHRyYWNrIHdhdGVyIGJ1ZGdldHMgZGFpbHkgdG8gcHJldmVudCBib3RoIGZsb29kcyBhbmQgZHJvdWdodHMuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgVHV0b3JpYWxTdGVwRGVmIHtcbiAgc3RlcDogbnVtYmVyO1xuICB0aXRsZTogc3RyaW5nO1xuICB0ZXh0OiBzdHJpbmc7XG4gIGhpZ2hsaWdodFNsdWljZT86IFNsdWljZUlkO1xuICB3YWl0Rm9yU2x1aWNlT3Blbj86IFNsdWljZUlkO1xuICBuZXh0TGFiZWw6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBEZWZbXSA9IFtcbiAge1xuICAgIHN0ZXA6IDAsXG4gICAgdGl0bGU6ICdXZWxjb21lLCBSb3lhbCBIeWRyYXVsaWMgRW5naW5lZXIhJyxcbiAgICB0ZXh0OiAnUml2ZXIgd2F0ZXIgZmxvd3MgaW4gZnJvbSB0aGUgbm9ydGhlcm4gbW91bnRhaW5zLiBZb3VyIG1pc3Npb24gaXMgdG8gc3RvcmUgbW9uc29vbiByYWluIGluIHRoZSBXZXN0ICYgRWFzdCBCYXJheXMgKHJlc2Vydm9pcnMpIGFuZCBkZWxpdmVyIDMgcmljZSBoYXJ2ZXN0cyB0aGlzIHllYXIuJyxcbiAgICBuZXh0TGFiZWw6ICdTaG93IE1lIFNsdWljZXMnLFxuICB9LFxuICB7XG4gICAgc3RlcDogMSxcbiAgICB0aXRsZTogJ09wZW4gSW50YWtlIFNsdWljZSBTMScsXG4gICAgdGV4dDogJ1RhcCBvciBjbGljayBTbHVpY2UgUzEgKGhpZ2hsaWdodGVkIGluIGdvbGQpIHRvIHJhaXNlIHRoZSB0aW1iZXIgZ2F0ZSBhbmQgbGV0IG1vdW50YWluIHdhdGVyIGZpbGwgdGhlIFdlc3QgQmFyYXkuJyxcbiAgICBoaWdobGlnaHRTbHVpY2U6ICdTMScsXG4gICAgd2FpdEZvclNsdWljZU9wZW46ICdTMScsXG4gICAgbmV4dExhYmVsOiAnV2FpdGluZyBmb3IgUzEuLi4nLFxuICB9LFxuICB7XG4gICAgc3RlcDogMixcbiAgICB0aXRsZTogJ0lycmlnYXRlIHRoZSBXZXN0IFJpY2UgUGFkZGllcycsXG4gICAgdGV4dDogJ0dyZWF0ISBXYXRlciBpcyBmaWxsaW5nIHRoZSBXZXN0IEJhcmF5LiBOb3cgdGFwIFNsdWljZSBTNCB0byBzZW5kIHN0b3JlZCB3YXRlciBkb3duIGludG8gdGhlIGVtZXJhbGQgcmljZSBwYWRkaWVzLicsXG4gICAgaGlnaGxpZ2h0U2x1aWNlOiAnUzQnLFxuICAgIHdhaXRGb3JTbHVpY2VPcGVuOiAnUzQnLFxuICAgIG5leHRMYWJlbDogJ1dhaXRpbmcgZm9yIFM0Li4uJyxcbiAgfSxcbiAge1xuICAgIHN0ZXA6IDMsXG4gICAgdGl0bGU6ICdXYXRjaCB0aGUgU3BpbGx3YXkgJiBTZWFzb25zJyxcbiAgICB0ZXh0OiAnSWYgYSBCYXJheSBwYXNzZXMgODUlLCB3YXRlciBzcGxhc2hlcyBvdmVyIHRoZSBsZXZlZVx1MjAxNG9wZW4gRW1lcmdlbmN5IFNwaWxsd2F5IFMzIHRvIHZlbnQgZmxvb2R3YXRlciEgRHVyaW5nIERyeSBTZWFzb24sIGNsb3NlIFMzIGFuZCByYXRpb24geW91ciBzdG9yZWQgd2F0ZXIuJyxcbiAgICBoaWdobGlnaHRTbHVpY2U6ICdTMycsXG4gICAgbmV4dExhYmVsOiAnQmVnaW4gdGhlIFllYXIhJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgRWR1Y2F0aW9uYWxQb3B1cERlZiB7XG4gIGlkOiBQb3B1cEV2ZW50SWQ7XG4gIGtpY2tlcjogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIHJlYWxXb3JsZDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgRURVQ0FUSU9OQUxfUE9QVVBTOiBSZWNvcmQ8UG9wdXBFdmVudElkLCBFZHVjYXRpb25hbFBvcHVwRGVmPiA9IHtcbiAgY2xvdWRidXJzdDoge1xuICAgIGlkOiAnY2xvdWRidXJzdCcsXG4gICAga2lja2VyOiAnTW9uc29vbiBXZWF0aGVyIEFsZXJ0JyxcbiAgICB0aXRsZTogJ1RvcnJlbnRpYWwgTW9uc29vbiBDbG91ZGJ1cnN0IScsXG4gICAgYm9keTogJ0hlYXZ5IG1vdW50YWluIHJhaW4gaXMgc3VyZ2luZyBkb3duIHRoZSBub3J0aGVybiByaXZlciEgWW91ciBCYXJheXMgd2lsbCBmaWxsIHJhcGlkbHkuIElmIGVpdGhlciByZXNlcnZvaXIgY2xpbWJzIHBhc3QgODUlLCBvcGVuIEVtZXJnZW5jeSBTcGlsbHdheSBTMyAob3IgY2xvc2UgaW50YWtlIGdhdGVzIFMxL1MyKSBiZWZvcmUgd2F0ZXIgdG9wcyB0aGUgc3RvbmUgbGV2ZWVzLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ1JlYWwtV29ybGQgRW5naW5lZXJpbmc6IEh5ZHJvbG9naXN0cyBvcGVuIGRhbSBzcGlsbHdheXMgYmVmb3JlIGEgc3Rvcm0gcGVha3MgdG8gY3JlYXRlIGV4dHJhIGZsb29kLXN0b3JhZ2Ugc3BhY2UuJyxcbiAgfSxcbiAgbGV2ZWVfd2FybmluZzoge1xuICAgIGlkOiAnbGV2ZWVfd2FybmluZycsXG4gICAga2lja2VyOiAnSHlkcmF1bGljIFNhZmV0eSBXYXJuaW5nJyxcbiAgICB0aXRsZTogJ0xldmVlIE92ZXJ0b3BwaW5nIFJpc2shJyxcbiAgICBib2R5OiAnSGVhciB0aGUgcmlzaW5nIHNwbGFzaGVzPyBBIEJhcmF5IGlzIG5lYXJseSBmdWxsIGFuZCB3YXRlciBpcyBsYXBwaW5nIG92ZXIgaXRzIHN0b25lIGxldmVlIHdhbGxzLiBPcGVuIEVtZXJnZW5jeSBTcGlsbHdheSBTMywgY2xvc2UgaXRzIGludGFrZSBzbHVpY2UsIG9yIHJvdXRlIHdhdGVyIHRvIHBhZGRpZXMgcmlnaHQgYXdheSEnLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdSZWFsLVdvcmxkIEVuZ2luZWVyaW5nOiBXaGVuIHdhdGVyIHNwaWxscyBvdmVyIGFuIGVhcnRoZW4gbGV2ZWUsIGl0IGVyb2RlcyB0aGUgb3V0c2lkZSBzbG9wZSBhbmQgY2FuIHRyaWdnZXIgYSBzdWRkZW4gYnJlYWNoLicsXG4gIH0sXG4gIGJyZWFjaF9yZWNvdmVyeToge1xuICAgIGlkOiAnYnJlYWNoX3JlY292ZXJ5JyxcbiAgICBraWNrZXI6ICdMZXZlZSBCcmVhY2ggSW5jaWRlbnQnLFxuICAgIHRpdGxlOiAnQSBTdG9uZSBMZXZlZSBCcmVhY2hlZCEnLFxuICAgIGJvZHk6ICdUb28gbXVjaCB3YXRlciBwcmVzc3VyZSBicm9rZSB0aHJvdWdoIHRoZSBlbWJhbmttZW50LCBkcmFpbmluZyBzdG9yZWQgd2F0ZXIgYW5kIHJlZHVjaW5nIGxldmVlIGludGVncml0eS4gTWFzb25zIGhhdmUgcGF0Y2hlZCB0aGUgd2FsbFx1MjAxNGtlZXAgQmFyYXkgbGV2ZWxzIGJlbG93IDkwJSBkdXJpbmcgaGVhdnkgcmFpbiEnLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdSZWFsLVdvcmxkIEVuZ2luZWVyaW5nOiBBbmdrb3JcdTIwMTlzIGVuZ2luZWVycyBidWlsdCBzdGVwcGVkIGxhdGVyaXRlIG92ZXJmbG93IHdlaXJzIHRvIHJlbGlldmUgcHJlc3N1cmUgc2FmZWx5IGR1cmluZyBleHRyZW1lIG1vbnNvb25zLicsXG4gIH0sXG4gIGRyeV9zZWFzb246IHtcbiAgICBpZDogJ2RyeV9zZWFzb24nLFxuICAgIGtpY2tlcjogJ1NlYXNvbmFsIFNoaWZ0JyxcbiAgICB0aXRsZTogJ0RyeSBTZWFzb24gUmF0aW9uaW5nIEJlZ2lucycsXG4gICAgYm9keTogJ1RoZSBtb25zb29uIHJhaW5zIGhhdmUgc3RvcHBlZCBhbmQgcml2ZXIgaW5mbG93IGhhcyBkcm9wcGVkIHNoYXJwbHkuIENsb3NlIEVtZXJnZW5jeSBTcGlsbHdheSBTMyBpbW1lZGlhdGVseSBzbyBubyB3YXRlciBpcyB3YXN0ZWQsIGFuZCBvcGVuIFM0LCBTNSwgYW5kIFM2IG9ubHkgYXMgbmVlZGVkIHRvIGtlZXAgcmljZSBwYWRkaWVzIG1vaXN0IScsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ1JlYWwtV29ybGQgRW5naW5lZXJpbmc6IFdhdGVyIHJhdGlvbmluZyBzdHJldGNoZXMgc3RvcmVkIHJlc2Vydm9pciByZXNlcnZlcyBhY3Jvc3MgZHJ5IG1vbnRocyBzbyBjcm9wcyBzdXJ2aXZlIHVudGlsIHRoZSBuZXh0IHJhaW55IHNlYXNvbi4nLFxuICB9LFxuICBoYXJ2ZXN0XzE6IHtcbiAgICBpZDogJ2hhcnZlc3RfMScsXG4gICAga2lja2VyOiAnQWdyaWN1bHR1cmFsIE1pbGVzdG9uZScsXG4gICAgdGl0bGU6ICdGaXJzdCBSaWNlIEhhcnZlc3QgQ29tcGxldGUhJyxcbiAgICBib2R5OiAnR29sZGVuIGdyYWluIGZpbGxzIHRoZSByb3lhbCBncmFuYXJpZXMhIEJ5IGtlZXBpbmcgcGFkZHkgbW9pc3R1cmUgaW4gdGhlIGhlYWx0aHkgZW1lcmFsZCB6b25lLCB5b3VyIGZhcm1lcnMgaGF2ZSBmaW5pc2hlZCBIYXJ2ZXN0IDEgb2YgMy4gS2VlcCBiYWxhbmNpbmcgd2F0ZXIgdG8gZWFybiBhbGwgdGhyZWUgYW5udWFsIGhhcnZlc3RzIScsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ1JlYWwtV29ybGQgSGlzdG9yeTogQW5na29yXHUyMDE5cyBncmF2aXR5LWZlZCBiYXJheSBjYW5hbHMgc3VwcG9ydGVkIG11bHRpcGxlIHJpY2UgaGFydmVzdHMgZWFjaCB5ZWFyLCBmZWVkaW5nIG9uZSBvZiB0aGUgbGFyZ2VzdCBwcmUtaW5kdXN0cmlhbCBjaXRpZXMgb24gRWFydGguJyxcbiAgfSxcbiAgd2F0ZXJfZmVzdGl2YWw6IHtcbiAgICBpZDogJ3dhdGVyX2Zlc3RpdmFsJyxcbiAgICBraWNrZXI6ICdCb24gT20gVG91ayBcdTIwMjIgUm95YWwgQ2VsZWJyYXRpb24nLFxuICAgIHRpdGxlOiAnVGhlIFdhdGVyIEZlc3RpdmFsIFJlZ2F0dGEhJyxcbiAgICBib2R5OiAnVGhyZWUgYm91bnRpZnVsIGhhcnZlc3RzIGFjaGlldmVkIGFuZCB0aGUgQmFyYXlzIGdsZWFtIHdpdGggc3RvcmVkIHdhdGVyISBSb3lhbCBkcmFnb24tYm9hdHMgbm93IHJhY2UgYWNyb3NzIHlvdXIgcmVzZXJ2b2lycyB0byBjZWxlYnJhdGUgYSB5ZWFyIG9mIHdpc2UgaHlkcmF1bGljIHN0ZXdhcmRzaGlwLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ1JlYWwtV29ybGQgVHJhZGl0aW9uOiBDYW1ib2RpYVx1MjAxOXMgYW5udWFsIEJvbiBPbSBUb3VrIChXYXRlciBGZXN0aXZhbCkgY2VsZWJyYXRlcyB0aGUgbW9uc29vblx1MjAxOXMgZ2lmdCBvZiBmZXJ0aWxlIGZpZWxkcyBhbmQgYWJ1bmRhbnQgcml2ZXIgd2F0ZXJzLicsXG4gIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U2Vhc29uRm9yRGF5KGRheTogbnVtYmVyLCBmZXN0aXZhbEFjdGl2ZTogYm9vbGVhbik6IFNlYXNvbkluZm8ge1xuICBpZiAoZmVzdGl2YWxBY3RpdmUpIHtcbiAgICByZXR1cm4ge1xuICAgICAgaWQ6ICd3YXRlcl9mZXN0aXZhbCcsXG4gICAgICBuYW1lOiAnV2F0ZXIgRmVzdGl2YWwnLFxuICAgICAgZm9yZWNhc3Q6ICdSb3lhbCBSZWdhdHRhIScsXG4gICAgICBpbmZsb3dCYXNlOiAyMixcbiAgICAgIGV2YXBNdWx0aXBsaWVyOiAwLjcsXG4gICAgICByYWluSW50ZW5zaXR5OiAwLFxuICAgIH07XG4gIH1cbiAgaWYgKGRheSA8IDIyKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiAnZWFybHlfbW9uc29vbicsXG4gICAgICBuYW1lOiAnRWFybHkgTW9uc29vbicsXG4gICAgICBmb3JlY2FzdDogJ05leHQ6IEhlYXZ5IFJhaW4nLFxuICAgICAgaW5mbG93QmFzZTogMzQsXG4gICAgICBldmFwTXVsdGlwbGllcjogMC43NSxcbiAgICAgIHJhaW5JbnRlbnNpdHk6IDAuMjUsXG4gICAgfTtcbiAgfVxuICBpZiAoZGF5IDwgMzQpIHtcbiAgICByZXR1cm4ge1xuICAgICAgaWQ6ICdwZWFrX21vbnNvb24nLFxuICAgICAgbmFtZTogJ1BlYWsgTW9uc29vbicsXG4gICAgICBmb3JlY2FzdDogJ0FsZXJ0OiBDbG91ZGJ1cnN0IScsXG4gICAgICBpbmZsb3dCYXNlOiA0NixcbiAgICAgIGV2YXBNdWx0aXBsaWVyOiAwLjYsXG4gICAgICByYWluSW50ZW5zaXR5OiAwLjU1LFxuICAgIH07XG4gIH1cbiAgaWYgKGRheSA8IDQ4KSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiAnY2xvdWRidXJzdCcsXG4gICAgICBuYW1lOiAnTW9uc29vbiBDbG91ZGJ1cnN0JyxcbiAgICAgIGZvcmVjYXN0OiAnTmV4dDogRHJ5IFNlYXNvbicsXG4gICAgICBpbmZsb3dCYXNlOiA2NixcbiAgICAgIGV2YXBNdWx0aXBsaWVyOiAwLjQ1LFxuICAgICAgcmFpbkludGVuc2l0eTogMS4wLFxuICAgIH07XG4gIH1cbiAgaWYgKGRheSA8IDc0KSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiAnZWFybHlfZHJ5JyxcbiAgICAgIG5hbWU6ICdFYXJseSBEcnkgU2Vhc29uJyxcbiAgICAgIGZvcmVjYXN0OiAnTmV4dDogRGVlcCBEcm91Z2h0JyxcbiAgICAgIGluZmxvd0Jhc2U6IDExLFxuICAgICAgZXZhcE11bHRpcGxpZXI6IDEuMjUsXG4gICAgICByYWluSW50ZW5zaXR5OiAwLFxuICAgIH07XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBpZDogJ2RlZXBfZHJ5JyxcbiAgICBuYW1lOiAnRGVlcCBEcnkgU2Vhc29uJyxcbiAgICBmb3JlY2FzdDogJ0dvYWw6IERheSAxMDAgRmVzdGl2YWwnLFxuICAgIGluZmxvd0Jhc2U6IDUsXG4gICAgZXZhcE11bHRpcGxpZXI6IDEuNixcbiAgICByYWluSW50ZW5zaXR5OiAwLFxuICB9O1xufVxuIiwgImltcG9ydCB7IEFuZ2tvckF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBFRFVDQVRJT05BTF9QT1BVUFMsIEdMT1NTQVJZX1RFUk1TLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4vZWR1Y2F0aW9uJztcbmltcG9ydCB7IEh5ZHJhdWxpY1NpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgUG9wdXBFdmVudElkLCBTaW11bGF0aW9uU25hcHNob3QgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogSHlkcmF1bGljU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBhdWRpbzogQW5na29yQXVkaW87XG4gIHByaXZhdGUgdG9hc3RUaW1lb3V0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB3YXNQYXVzZWRCZWZvcmVHbG9zc2FyeSA9IGZhbHNlO1xuXG4gIC8vIERPTSBlbGVtZW50c1xuICBwcml2YXRlIGh1ZFRvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJykhO1xuICBwcml2YXRlIGFsZXJ0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsZXJ0LWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0dXRvcmlhbERvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtZG9jaycpITtcbiAgcHJpdmF0ZSBtb2RhbFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXRpdGxlJykhO1xuICBwcml2YXRlIG1vZGFsUG9wdXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtcG9wdXAnKSE7XG4gIHByaXZhdGUgbW9kYWxHbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1nbG9zc2FyeScpITtcbiAgcHJpdmF0ZSBtb2RhbFN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtc3VtbWFyeScpITtcblxuICBwcml2YXRlIGh1ZFNlYXNvbkRvdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2Vhc29uLWRvdCcpITtcbiAgcHJpdmF0ZSBodWREYXlMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF5LWxhYmVsJykhO1xuICBwcml2YXRlIGh1ZFNlYXNvbk5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbi1uYW1lJykhO1xuICBwcml2YXRlIGh1ZEZvcmVjYXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1mb3JlY2FzdCcpITtcbiAgcHJpdmF0ZSBodWRJbmZsb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWluZmxvdycpITtcbiAgcHJpdmF0ZSBodWRPdXRmbG93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1vdXRmbG93JykhO1xuICBwcml2YXRlIGh1ZE5ldCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbmV0JykhO1xuICBwcml2YXRlIGh1ZEhhcnZlc3RzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1oYXJ2ZXN0cycpITtcbiAgcHJpdmF0ZSBodWRMZXZlZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbGV2ZWUnKSE7XG4gIHByaXZhdGUgaHVkU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuXG4gIHByaXZhdGUgYnRuUGF1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3BlZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuR2xvc3NhcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdHV0U3RlcFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcC10YWcnKSE7XG4gIHByaXZhdGUgdHV0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXRpdGxlJykhO1xuICBwcml2YXRlIHR1dFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXRleHQnKSE7XG4gIHByaXZhdGUgYnRuVHV0TmV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LW5leHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5UdXRTa2lwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtc2tpcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgcG9wdXBLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9wdXAta2lja2VyJykhO1xuICBwcml2YXRlIHBvcHVwVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9wdXAtdGl0bGUnKSE7XG4gIHByaXZhdGUgcG9wdXBCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BvcHVwLWJvZHknKSE7XG4gIHByaXZhdGUgcG9wdXBSZWFsd29ybGQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9wdXAtcmVhbHdvcmxkJykhO1xuICBwcml2YXRlIGJ0blBvcHVwT2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBvcHVwLW9rJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBnbG9zc2FyeUxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbGlzdCcpITtcbiAgcHJpdmF0ZSBidG5HbG9zc2FyeUNsb3NlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeS1jbG9zZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVGl0bGVHbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGl0bGUtZ2xvc3NhcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSB0aXRsZUJlc3RTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1iZXN0LXNjb3JlJykhO1xuXG4gIHByaXZhdGUgc3VtbWFyeUtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LWtpY2tlcicpITtcbiAgcHJpdmF0ZSBzdW1tYXJ5VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS10aXRsZScpITtcbiAgcHJpdmF0ZSBzdW1tYXJ5Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LWJvZHknKSE7XG4gIHByaXZhdGUgc3VtSGFydmVzdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLWhhcnZlc3RzJykhO1xuICBwcml2YXRlIHN1bVNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1zY29yZScpITtcbiAgcHJpdmF0ZSBzdW1CZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1iZXN0JykhO1xuICBwcml2YXRlIHN1bW1hcnlMZXNzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS1sZXNzb24nKSE7XG4gIHByaXZhdGUgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogSHlkcmF1bGljU2ltdWxhdGlvbiwgYXVkaW86IEFuZ2tvckF1ZGlvLCBvblNhdmVCZXN0OiAoc2NvcmU6IG51bWJlcikgPT4gdm9pZCkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcblxuICAgIHRoaXMucG9wdWxhdGVHbG9zc2FyeSgpO1xuICAgIHRoaXMuYmluZEV2ZW50cyhvblNhdmVCZXN0KTtcbiAgICB0aGlzLnN5bmNNdXRlTGFiZWwoKTtcbiAgICB0aGlzLnJlbmRlcihzaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIHBvcHVsYXRlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy5nbG9zc2FyeUxpc3QuaW5uZXJIVE1MID0gR0xPU1NBUllfVEVSTVMubWFwKFxuICAgICAgKGVudHJ5KSA9PiBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktdGVybVwiPiR7ZW50cnkudGVybX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWRlZlwiPiR7ZW50cnkucGxhaW5EZWZpbml0aW9ufTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktZGVmXCIgc3R5bGU9XCJjb2xvcjojNzlmMmRiO21hcmdpbi10b3A6M3B4O2ZvbnQtc2l6ZToxMi41cHg7XCI+JHtlbnRyeS5yZWFsV29ybGROb3RlfTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYCxcbiAgICApLmpvaW4oJycpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKG9uU2F2ZUJlc3Q6IChzY29yZTogbnVtYmVyKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5UaXRsZUdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMub3Blbkdsb3NzYXJ5KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5tb2RhbFN1bW1hcnkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCghdGhpcy5zaW0ucGF1c2VkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3BlZWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zaW0udG9nZ2xlU3BlZWQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuR2xvc3NhcnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuR2xvc3NhcnlDbG9zZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlR2xvc3NhcnkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5zeW5jTXV0ZUxhYmVsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blR1dE5leHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zaW0uYWR2YW5jZVR1dG9yaWFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blR1dFNraXAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zaW0uc2tpcFR1dG9yaWFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBvcHVwT2suYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5tb2RhbFBvcHVwLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0czogU3BhY2UgcGF1c2UsIDEtNiBzbHVpY2UgdG9nZ2xlLCBHIGdsb3NzYXJ5XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgaWYgKCF0aGlzLm1vZGFsUG9wdXAuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICAgIHRoaXMubW9kYWxQb3B1cC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgICB0aGlzLnNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgICAgICB9IGVsc2UgaWYgKCF0aGlzLm1vZGFsR2xvc3NhcnkuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICAgIHRoaXMuY2xvc2VHbG9zc2FyeSgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCghdGhpcy5zaW0ucGF1c2VkKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlLmtleSA+PSAnMScgJiYgZS5rZXkgPD0gJzYnKSB7XG4gICAgICAgIGlmICh0aGlzLm1vZGFsUG9wdXAuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSAmJiB0aGlzLm1vZGFsR2xvc3NhcnkuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgICB0aGlzLnNpbS50b2dnbGVTbHVpY2UoYFMke2Uua2V5fWAgYXMgJ1MxJyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ2cnKSB7XG4gICAgICAgIGlmICh0aGlzLm1vZGFsR2xvc3NhcnkuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICAgIHRoaXMub3Blbkdsb3NzYXJ5KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5jbG9zZUdsb3NzYXJ5KCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc25hcCkgPT4ge1xuICAgICAgdGhpcy5yZW5kZXIoc25hcCk7XG4gICAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgICAgb25TYXZlQmVzdChzbmFwLmJlc3RTY29yZSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbigncG9wdXBUcmlnZ2VyZWQnLCAoaWQpID0+IHtcbiAgICAgIHRoaXMuc2hvd1BvcHVwKGlkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2csIGtpbmQpID0+IHtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KG1zZywga2luZCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5HbG9zc2FyeSgpOiB2b2lkIHtcbiAgICB0aGlzLndhc1BhdXNlZEJlZm9yZUdsb3NzYXJ5ID0gdGhpcy5zaW0ucGF1c2VkO1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgIH1cbiAgICB0aGlzLm1vZGFsR2xvc3NhcnkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbEdsb3NzYXJ5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy53YXNQYXVzZWRCZWZvcmVHbG9zc2FyeSAmJiB0aGlzLm1vZGFsUG9wdXAuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dQb3B1cChpZDogUG9wdXBFdmVudElkKTogdm9pZCB7XG4gICAgY29uc3QgZGVmID0gRURVQ0FUSU9OQUxfUE9QVVBTW2lkXTtcbiAgICBpZiAoIWRlZikgcmV0dXJuO1xuICAgIHRoaXMucG9wdXBLaWNrZXIudGV4dENvbnRlbnQgPSBkZWYua2lja2VyO1xuICAgIHRoaXMucG9wdXBUaXRsZS50ZXh0Q29udGVudCA9IGRlZi50aXRsZTtcbiAgICB0aGlzLnBvcHVwQm9keS50ZXh0Q29udGVudCA9IGRlZi5ib2R5O1xuICAgIHRoaXMucG9wdXBSZWFsd29ybGQuaW5uZXJIVE1MID0gYDxzdHJvbmc+JHtkZWYucmVhbFdvcmxkLnNwbGl0KCc6JylbMF19Ojwvc3Ryb25nPiR7ZGVmLnJlYWxXb3JsZC5zbGljZShkZWYucmVhbFdvcmxkLmluZGV4T2YoJzonKSArIDEpfWA7XG4gICAgdGhpcy5tb2RhbFBvcHVwLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobWVzc2FnZTogc3RyaW5nLCBraW5kOiAnd2FybicgfCAnZ29vZCcpOiB2b2lkIHtcbiAgICB0aGlzLmFsZXJ0QmFubmVyLnRleHRDb250ZW50ID0gbWVzc2FnZTtcbiAgICB0aGlzLmFsZXJ0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicsICdnb29kJyk7XG4gICAgaWYgKGtpbmQgPT09ICdnb29kJykge1xuICAgICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QuYWRkKCdnb29kJyk7XG4gICAgfVxuICAgIGlmICh0aGlzLnRvYXN0VGltZW91dCAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZW91dCk7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9LCAzNjAwKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY011dGVMYWJlbCgpOiB2b2lkIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTb3VuZCc7XG4gICAgdGhpcy5idG5NdXRlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICFtdXRlZCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHNuYXA6IFNpbXVsYXRpb25TbmFwc2hvdCk6IHZvaWQge1xuICAgIC8vIFRpdGxlIHNjcmVlbiB2aXNpYmlsaXR5XG4gICAgdGhpcy5tb2RhbFRpdGxlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG5cbiAgICBpZiAoc25hcC5iZXN0U2NvcmUgPiAwKSB7XG4gICAgICB0aGlzLnRpdGxlQmVzdFNjb3JlLnRleHRDb250ZW50ID0gYFJveWFsIENocm9uaWNsZSBCZXN0IFNjb3JlOiAke3NuYXAuYmVzdFNjb3JlfWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVCZXN0U2NvcmUudGV4dENvbnRlbnQgPSAnJztcbiAgICB9XG5cbiAgICAvLyBTZWFzb24gJiBGb3JlY2FzdFxuICAgIHRoaXMuaHVkRGF5TGFiZWwudGV4dENvbnRlbnQgPSBgREFZICR7c25hcC5kYXl9IC8gJHtzbmFwLm1heERheXN9YDtcbiAgICB0aGlzLmh1ZFNlYXNvbk5hbWUudGV4dENvbnRlbnQgPSBzbmFwLnNlYXNvbi5uYW1lO1xuICAgIHRoaXMuaHVkRm9yZWNhc3QudGV4dENvbnRlbnQgPSBzbmFwLnNlYXNvbi5mb3JlY2FzdDtcblxuICAgIHRoaXMuaHVkU2Vhc29uRG90LmNsYXNzTmFtZSA9ICdzZWFzb24tZG90JztcbiAgICBpZiAoc25hcC5zZWFzb24uaWQgPT09ICdjbG91ZGJ1cnN0JykgdGhpcy5odWRTZWFzb25Eb3QuY2xhc3NMaXN0LmFkZCgnY2xvdWRidXJzdCcpO1xuICAgIGVsc2UgaWYgKHNuYXAuc2Vhc29uLmlkID09PSAnZWFybHlfZHJ5JyB8fCBzbmFwLnNlYXNvbi5pZCA9PT0gJ2RlZXBfZHJ5JykgdGhpcy5odWRTZWFzb25Eb3QuY2xhc3NMaXN0LmFkZCgnZHJ5Jyk7XG4gICAgZWxzZSBpZiAoc25hcC5zZWFzb24uaWQgPT09ICd3YXRlcl9mZXN0aXZhbCcpIHRoaXMuaHVkU2Vhc29uRG90LmNsYXNzTGlzdC5hZGQoJ2Zlc3RpdmFsJyk7XG5cbiAgICAvLyBXYXRlciBCdWRnZXRcbiAgICB0aGlzLmh1ZEluZmxvdy50ZXh0Q29udGVudCA9IGArJHtzbmFwLmluZmxvd1JhdGV9YDtcbiAgICB0aGlzLmh1ZE91dGZsb3cudGV4dENvbnRlbnQgPSBgLSR7c25hcC5vdXRmbG93UmF0ZX1gO1xuICAgIGNvbnN0IG5ldFNpZ24gPSBzbmFwLm5ldEZsb3dSYXRlID49IDAgPyAnKycgOiAnJztcbiAgICBjb25zdCBuZXRTdGF0ZSA9IHNuYXAubmV0Rmxvd1JhdGUgPiAyID8gJ0ZpbGxpbmcnIDogc25hcC5uZXRGbG93UmF0ZSA8IC0yID8gJ0RyYWluaW5nJyA6ICdCYWxhbmNlZCc7XG4gICAgdGhpcy5odWROZXQudGV4dENvbnRlbnQgPSBgTmV0OiAke25ldFNpZ259JHtzbmFwLm5ldEZsb3dSYXRlfSBML3MgKCR7bmV0U3RhdGV9KWA7XG4gICAgdGhpcy5odWROZXQuY2xhc3NOYW1lID0gYGh1ZC1zdWIgJHtzbmFwLm5ldEZsb3dSYXRlID49IDAgPyAnYnVkZ2V0LW5ldC1wb3MnIDogJ2J1ZGdldC1uZXQtbmVnJ31gO1xuXG4gICAgLy8gSGFydmVzdHMgJiBMZXZlZSBJbnRlZ3JpdHlcbiAgICBjb25zdCBzaGVhdmVzID0gdGhpcy5odWRIYXJ2ZXN0cy5xdWVyeVNlbGVjdG9yQWxsKCcuc2hlYWYnKTtcbiAgICBzaGVhdmVzLmZvckVhY2goKGVsLCBpZHgpID0+IHtcbiAgICAgIGVsLmNsYXNzTGlzdC50b2dnbGUoJ2Vhcm5lZCcsIGlkeCA8IHNuYXAuaGFydmVzdHMpO1xuICAgIH0pO1xuICAgIGNvbnN0IHN0b25lcyA9IHRoaXMuaHVkTGV2ZWUucXVlcnlTZWxlY3RvckFsbCgnLnN0b25lLXBpcCcpO1xuICAgIHN0b25lcy5mb3JFYWNoKChlbCwgaWR4KSA9PiB7XG4gICAgICBlbC5jbGFzc0xpc3QudG9nZ2xlKCdicm9rZW4nLCBpZHggPj0gc25hcC5sZXZlZUludGVncml0eSk7XG4gICAgfSk7XG4gICAgdGhpcy5odWRTY29yZS50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnNjb3JlKTtcblxuICAgIC8vIENvbnRyb2xzXG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHNuYXAucGF1c2VkID8gJ1BsYXknIDogJ1BhdXNlJztcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAucGF1c2VkKTtcbiAgICB0aGlzLmJ0blNwZWVkLnRleHRDb250ZW50ID0gYCR7c25hcC5zcGVlZE11bHRpcGxpZXJ9eGA7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNwZWVkTXVsdGlwbGllciA9PT0gMik7XG5cbiAgICAvLyBUdXRvcmlhbCBEb2NrXG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAncGxheWluZycgJiYgc25hcC50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgY29uc3QgZGVmID0gVFVUT1JJQUxfU1RFUFNbc25hcC50dXRvcmlhbFN0ZXBdID8/IFRVVE9SSUFMX1NURVBTWzBdO1xuICAgICAgdGhpcy50dXRvcmlhbERvY2suY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnR1dFN0ZXBUYWcudGV4dENvbnRlbnQgPSBgUk9ZQUwgRU5HSU5FRVIgVFJBSU5JTkcgXHUyMDIyIFNURVAgJHtzbmFwLnR1dG9yaWFsU3RlcCArIDF9IE9GICR7VFVUT1JJQUxfU1RFUFMubGVuZ3RofWA7XG4gICAgICB0aGlzLnR1dFRpdGxlLnRleHRDb250ZW50ID0gZGVmLnRpdGxlO1xuICAgICAgdGhpcy50dXRUZXh0LnRleHRDb250ZW50ID0gZGVmLnRleHQ7XG4gICAgICB0aGlzLmJ0blR1dE5leHQudGV4dENvbnRlbnQgPSBkZWYubmV4dExhYmVsO1xuICAgICAgY29uc3Qgd2FpdGluZyA9IEJvb2xlYW4oZGVmLndhaXRGb3JTbHVpY2VPcGVuICYmICFzbmFwLnNsdWljZXNbZGVmLndhaXRGb3JTbHVpY2VPcGVuXS5vcGVuKTtcbiAgICAgIHRoaXMuYnRuVHV0TmV4dC5kaXNhYmxlZCA9IHdhaXRpbmc7XG4gICAgICB0aGlzLmJ0blR1dE5leHQuc3R5bGUub3BhY2l0eSA9IHdhaXRpbmcgPyAnMC41NScgOiAnMSc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWxEb2NrLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIFN1bW1hcnkgTW9kYWxcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMubW9kYWxQb3B1cC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMubW9kYWxTdW1tYXJ5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zdW1tYXJ5S2lja2VyLnRleHRDb250ZW50ID0gc25hcC52aWN0b3J5ID8gJ0JvbiBPbSBUb3VrIFx1MjAyMiBSb3lhbCBUcml1bXBoJyA6ICdBbm51YWwgRW5naW5lZXJpbmcgUmV2aWV3JztcbiAgICAgIHRoaXMuc3VtbWFyeVRpdGxlLnRleHRDb250ZW50ID1cbiAgICAgICAgc25hcC52aWN0b3J5ICYmIHNuYXAuaGFydmVzdHMgPj0gM1xuICAgICAgICAgID8gJ1dhdGVyIEZlc3RpdmFsIFJlZ2F0dGEhJ1xuICAgICAgICAgIDogc25hcC52aWN0b3J5XG4gICAgICAgICAgICA/ICdBbmdrb3IgU3VzdGFpbmVkISdcbiAgICAgICAgICAgIDogJ0h5ZHJhdWxpYyBDaGFsbGVuZ2UgVW5maW5pc2hlZCc7XG4gICAgICB0aGlzLnN1bW1hcnlCb2R5LnRleHRDb250ZW50ID0gc25hcC5lbmRSZWFzb247XG4gICAgICB0aGlzLnN1bUhhcnZlc3RzLnRleHRDb250ZW50ID0gYCR7c25hcC5oYXJ2ZXN0c30gLyAke3NuYXAudGFyZ2V0SGFydmVzdHN9YDtcbiAgICAgIHRoaXMuc3VtU2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5zY29yZSk7XG4gICAgICB0aGlzLnN1bUJlc3QudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5iZXN0U2NvcmUpO1xuICAgICAgdGhpcy5zdW1tYXJ5TGVzc29uLmlubmVySFRNTCA9XG4gICAgICAgICc8c3Ryb25nPkh5ZHJhdWxpYyBUYWtlYXdheTo8L3N0cm9uZz4gQW5jaWVudCBLaG1lciBlbmdpbmVlcnMgbWFzdGVyZWQgc2Vhc29uYWwgd2F0ZXIgYnVkZ2V0aW5nXHUyMDE0Y2FwdHVyaW5nIHBlYWsgbW9uc29vbiBpbmZsb3cgaW4gQmFyYXlzLCB2ZW50aW5nIHN0b3JtIHN1cmdlcyBkb3duIHNwaWxsd2F5cywgYW5kIHJhdGlvbmluZyBzdG9yZWQgd2F0ZXIgYWNyb3NzIGRyeSBtb250aHMuJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5tb2RhbFN1bW1hcnkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQW5na29yQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4uL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBIeWRyYXVsaWNTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBCYXJheUlkLCBQYWRkeUlkLCBTaW11bGF0aW9uU25hcHNob3QsIFNsdWljZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBXT1JMRF9XID0gMTIwMDtcbmNvbnN0IFdPUkxEX0ggPSA3MjA7XG5cbmludGVyZmFjZSBTbHVpY2VWaXN1YWwge1xuICBpZDogU2x1aWNlSWQ7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2ZXJ0aWNhbDogYm9vbGVhbjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBiYWRnZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGJhZGdlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHN0YXR1c1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBoaXRab25lOiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcbn1cblxuaW50ZXJmYWNlIEJhcmF5VmlzdWFsIHtcbiAgaWQ6IEJhcmF5SWQ7XG4gIGN4OiBudW1iZXI7XG4gIGN5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xuICB0aXRsZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBnYXVnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICB3YXJuVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmludGVyZmFjZSBQYWRkeVZpc3VhbCB7XG4gIGlkOiBQYWRkeUlkO1xuICBjeDogbnVtYmVyO1xuICBjeTogbnVtYmVyO1xuICBwbG90czogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZVtdO1xuICB0aXRsZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGF0VGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmludGVyZmFjZSBGbG93UGFydGljbGUge1xuICB0OiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIHBhdGhJbmRleDogbnVtYmVyO1xuICBvZmZzZXQ6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFJhaW5Ecm9wIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGxlbjogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUmVnYXR0YUJvYXQge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIGJhcmF5SWQ6IEJhcmF5SWQ7XG4gIHk6IG51bWJlcjtcbiAgbWluWDogbnVtYmVyO1xuICBtYXhYOiBudW1iZXI7XG4gIGRpcjogMSB8IC0xO1xuICBzcGVlZDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQ2FuYWxTZWdtZW50IHtcbiAgeDE6IG51bWJlcjtcbiAgeTE6IG51bWJlcjtcbiAgeDI6IG51bWJlcjtcbiAgeTI6IG51bWJlcjtcbiAgd2lkdGg6IG51bWJlcjtcbiAgZ2V0RmxvdzogKHNuYXA6IFNpbXVsYXRpb25TbmFwc2hvdCkgPT4gbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQW5na29yU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IEh5ZHJhdWxpY1NpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW8hOiBBbmdrb3JBdWRpbztcblxuICBwcml2YXRlIHdvcmxkQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNhbmFsR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGJhcmF5R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHR1dG9yaWFsUmluZ0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3ZWF0aGVyR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgc2x1aWNlVmlzdWFsczogUGFydGlhbDxSZWNvcmQ8U2x1aWNlSWQsIFNsdWljZVZpc3VhbD4+ID0ge307XG4gIHByaXZhdGUgYmFyYXlWaXN1YWxzOiBQYXJ0aWFsPFJlY29yZDxCYXJheUlkLCBCYXJheVZpc3VhbD4+ID0ge307XG4gIHByaXZhdGUgcGFkZHlWaXN1YWxzOiBQYXJ0aWFsPFJlY29yZDxQYWRkeUlkLCBQYWRkeVZpc3VhbD4+ID0ge307XG4gIHByaXZhdGUgcmVnYXR0YUJvYXRzOiBSZWdhdHRhQm9hdFtdID0gW107XG5cbiAgcHJpdmF0ZSBjYW5hbFNlZ21lbnRzOiBDYW5hbFNlZ21lbnRbXSA9IFtdO1xuICBwcml2YXRlIGZsb3dQYXJ0aWNsZXM6IEZsb3dQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgcmFpbkRyb3BzOiBSYWluRHJvcFtdID0gW107XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG5cbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuICBwcml2YXRlIHVuc3ViU2ltTGlzdGVuZXJzOiBBcnJheTwoKSA9PiB2b2lkPiA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnQW5na29yU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmREZXBlbmRlbmNpZXMoc2ltOiBIeWRyYXVsaWNTaW11bGF0aW9uLCBhdWRpbzogQW5na29yQXVkaW8pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdhbmdrb3JfdGVycmFpbicpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2FuZ2tvcl90ZXJyYWluJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9hbmdrb3JfdGVycmFpbi5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndGVtcGxlX2xhbmRtYXJrJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgndGVtcGxlX2xhbmRtYXJrJywgJ2Fzc2V0cy9zcHJpdGVzL3RlbXBsZV9sYW5kbWFyay5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygncmVnYXR0YV9ib2F0JykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgncmVnYXR0YV9ib2F0JywgJ2Fzc2V0cy9zcHJpdGVzL3JlZ2F0dGFfYm9hdC5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnc2x1aWNlX2dhdGUnKSkge1xuICAgICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdzbHVpY2VfZ2F0ZScsICdhc3NldHMvc3ByaXRlcy9zbHVpY2VfZ2F0ZV9zaGVldF8yeDEucG5nJywge1xuICAgICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygncmljZV9wYWRkeScpKSB7XG4gICAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ3JpY2VfcGFkZHknLCAnYXNzZXRzL3Nwcml0ZXMvcmljZV9wYWRkeV9zaGVldF80eDEucG5nJywge1xuICAgICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG4gICAgdGhpcy5zbHVpY2VWaXN1YWxzID0ge307XG4gICAgdGhpcy5iYXJheVZpc3VhbHMgPSB7fTtcbiAgICB0aGlzLnBhZGR5VmlzdWFscyA9IHt9O1xuICAgIHRoaXMucmVnYXR0YUJvYXRzID0gW107XG4gICAgdGhpcy51bnN1YlNpbUxpc3RlbmVycyA9IFtdO1xuXG4gICAgLy8gRnVsbC12aWV3cG9ydCB0ZXJyYWluIGJhY2tkcm9wXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2FuZ2tvcl90ZXJyYWluJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIExvZ2ljYWwgMTIwMHg3MjAgQW5na29yIGh5ZHJhdWxpYyB3b3JsZCBjb250YWluZXJcbiAgICB0aGlzLndvcmxkQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDUpO1xuXG4gICAgdGhpcy5kZWZpbmVDYW5hbFNlZ21lbnRzKCk7XG5cbiAgICAvLyBHcmFwaGljcyBsYXllcnMgaW5zaWRlIHdvcmxkQ29udGFpbmVyXG4gICAgdGhpcy5jYW5hbEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5iYXJheUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5meEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy50dXRvcmlhbFJpbmdHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMud2VhdGhlckdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMzApO1xuXG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoW3RoaXMuY2FuYWxHZngsIHRoaXMuYmFyYXlHZnhdKTtcblxuICAgIC8vIENlbnRyYWwgQW5na29yIFNhbmN0dWFyeSBMYW5kbWFya1xuICAgIGNvbnN0IHRlbXBsZSA9IHRoaXMuYWRkLmltYWdlKDU2MCwgMjkwLCAndGVtcGxlX2xhbmRtYXJrJyk7XG4gICAgdGVtcGxlLnNldERpc3BsYXlTaXplKDEzNCwgMTM0KTtcbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZCh0ZW1wbGUpO1xuXG4gICAgLy8gSW5mbG93ICYgU3BpbGx3YXkgTWFwIExhYmVsc1xuICAgIGNvbnN0IGluZmxvd0xhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDU2MCwgMzYsICdLVUxFTiBNT1VOVEFJTiBJTkZMT1cnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZThmZmY5JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzFiM2QzOGNjJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxMCwgeTogNCB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIGNvbnN0IHNwaWxsd2F5TGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMTA5NSwgNjUwLCAnU1BJTExXQVlcXG5PVVRGQUxMJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICBjb2xvcjogJyNmN2U2YzQnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMyZDIyMTdjYycsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogNCB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKFtpbmZsb3dMYWJlbCwgc3BpbGx3YXlMYWJlbF0pO1xuXG4gICAgLy8gQ3JlYXRlIEJhcmF5IHRleHQgb3ZlcmxheXNcbiAgICB0aGlzLmNyZWF0ZUJhcmF5VmlzdWFsKCd3ZXN0JywgMjkwLCAzMTUsIDMzMCwgMjA2LCAnV0VTVCBCQVJBWScpO1xuICAgIHRoaXMuY3JlYXRlQmFyYXlWaXN1YWwoJ2Vhc3QnLCA4MzAsIDMxNSwgMzMwLCAyMDYsICdFQVNUIEJBUkFZJyk7XG5cbiAgICAvLyBDcmVhdGUgUmljZSBQYWRkeSBab25lcyAoYm90dG9tIHJvdylcbiAgICB0aGlzLmNyZWF0ZVBhZGR5VmlzdWFsKCd3ZXN0JywgMjkwLCA1OTUsICdXRVNUIFRFUlJBQ0VTJyk7XG4gICAgdGhpcy5jcmVhdGVQYWRkeVZpc3VhbCgnY2VudGVyJywgNTYwLCA1OTUsICdST1lBTCBQQURESUVTJyk7XG4gICAgdGhpcy5jcmVhdGVQYWRkeVZpc3VhbCgnZWFzdCcsIDgzMCwgNTk1LCAnRUFTVCBURVJSQUNFUycpO1xuXG4gICAgLy8gQ3JlYXRlIDYgaW50ZXJhY3RpdmUgU2x1aWNlIEdhdGVzXG4gICAgdGhpcy5jcmVhdGVTbHVpY2VWaXN1YWwoJ1MxJywgNDI1LCAxMjIsIGZhbHNlKTtcbiAgICB0aGlzLmNyZWF0ZVNsdWljZVZpc3VhbCgnUzInLCA2OTUsIDEyMiwgZmFsc2UpO1xuICAgIHRoaXMuY3JlYXRlU2x1aWNlVmlzdWFsKCdTMycsIDEwOTUsIDI5NSwgdHJ1ZSk7XG4gICAgdGhpcy5jcmVhdGVTbHVpY2VWaXN1YWwoJ1M0JywgMjkwLCA0NjgsIHRydWUpO1xuICAgIHRoaXMuY3JlYXRlU2x1aWNlVmlzdWFsKCdTNScsIDU2MCwgNDY4LCB0cnVlKTtcbiAgICB0aGlzLmNyZWF0ZVNsdWljZVZpc3VhbCgnUzYnLCA4MzAsIDQ2OCwgdHJ1ZSk7XG5cbiAgICAvLyBXYXRlciBGZXN0aXZhbCBSZWdhdHRhIEJvYXRzIChoaWRkZW4gdW50aWwgZmVzdGl2YWxBY3RpdmUpXG4gICAgdGhpcy5jcmVhdGVSZWdhdHRhQm9hdHMoKTtcblxuICAgIC8vIFRvcCBGWCArIFR1dG9yaWFsIFJpbmcgbGF5ZXJzXG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoW3RoaXMuZnhHZngsIHRoaXMudHV0b3JpYWxSaW5nR2Z4XSk7XG5cbiAgICAvLyBTZWVkIGFuaW1hdGVkIHdhdGVyIGZsb3cgcGFydGljbGVzXG4gICAgdGhpcy5mbG93UGFydGljbGVzID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmNhbmFsU2VnbWVudHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGNvdW50ID0gNjtcbiAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgY291bnQ7IGorKykge1xuICAgICAgICB0aGlzLmZsb3dQYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgICAgcGF0aEluZGV4OiBpLFxuICAgICAgICAgIHQ6IGogLyBjb3VudCxcbiAgICAgICAgICBzcGVlZDogMC4zNSArIChqICUgMykgKiAwLjA2LFxuICAgICAgICAgIG9mZnNldDogKChqICUgMykgLSAxKSAqIDcsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNlZWQgbW9uc29vbiByYWluZHJvcHNcbiAgICB0aGlzLnJhaW5Ecm9wcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjU7IGkrKykge1xuICAgICAgdGhpcy5yYWluRHJvcHMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiAxNDAwLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogOTAwLFxuICAgICAgICBsZW46IDE0ICsgTWF0aC5yYW5kb20oKSAqIDE0LFxuICAgICAgICBzcGVlZDogNDgwICsgTWF0aC5yYW5kb20oKSAqIDI0MCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIExpc3RlbiBmb3IgYnJlYWNoICYgaGFydmVzdCBGWFxuICAgIGNvbnN0IG9uQnJlYWNoID0gKCkgPT4ge1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMzIwLCAwLjAwOCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCcmVhY2goKTtcbiAgICB9O1xuICAgIGNvbnN0IG9uSGFydmVzdCA9ICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUhhcnZlc3QoKTtcbiAgICB9O1xuICAgIGNvbnN0IG9uRmVzdGl2YWwgPSAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlGZXN0aXZhbCgpO1xuICAgIH07XG4gICAgY29uc3Qgb25XYXJuU3BsYXNoID0gKGludGVuc2l0eTogbnVtYmVyKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlXYXJuaW5nU3BsYXNoKGludGVuc2l0eSk7XG4gICAgfTtcbiAgICBjb25zdCBvblNsdWljZSA9IChfaWQ6IFNsdWljZUlkLCBvcGVuOiBib29sZWFuKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTbHVpY2Uob3Blbik7XG4gICAgfTtcblxuICAgIHRoaXMuc2ltLm9uKCdsZXZlZUJyZWFjaCcsIG9uQnJlYWNoKTtcbiAgICB0aGlzLnNpbS5vbignaGFydmVzdENvbXBsZXRlZCcsIG9uSGFydmVzdCk7XG4gICAgdGhpcy5zaW0ub24oJ2Zlc3RpdmFsU3RhcnRlZCcsIG9uRmVzdGl2YWwpO1xuICAgIHRoaXMuc2ltLm9uKCd3YXJuaW5nU3BsYXNoJywgb25XYXJuU3BsYXNoKTtcbiAgICB0aGlzLnNpbS5vbignc2x1aWNlVG9nZ2xlZCcsIG9uU2x1aWNlKTtcblxuICAgIHRoaXMudW5zdWJTaW1MaXN0ZW5lcnMucHVzaChcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignbGV2ZWVCcmVhY2gnLCBvbkJyZWFjaCksXG4gICAgICAoKSA9PiB0aGlzLnNpbS5vZmYoJ2hhcnZlc3RDb21wbGV0ZWQnLCBvbkhhcnZlc3QpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdmZXN0aXZhbFN0YXJ0ZWQnLCBvbkZlc3RpdmFsKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignd2FybmluZ1NwbGFzaCcsIG9uV2FyblNwbGFzaCksXG4gICAgICAoKSA9PiB0aGlzLnNpbS5vZmYoJ3NsdWljZVRvZ2dsZWQnLCBvblNsdWljZSksXG4gICAgKTtcblxuICAgIC8vIFJlc3BvbnNpdmUgbGF5b3V0XG4gICAgdGhpcy5hcHBseVJlc3BvbnNpdmVMYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMub25SZXNpemVCb3VuZCA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5hcHBseVJlc3BvbnNpdmVMYXlvdXQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5vblJlc2l6ZUJvdW5kKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgICAgfVxuICAgICAgZm9yIChjb25zdCB1bnN1YiBvZiB0aGlzLnVuc3ViU2ltTGlzdGVuZXJzKSB7XG4gICAgICAgIHVuc3ViKCk7XG4gICAgICB9XG4gICAgICB0aGlzLnVuc3ViU2ltTGlzdGVuZXJzID0gW107XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRlZmluZUNhbmFsU2VnbWVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5jYW5hbFNlZ21lbnRzID0gW1xuICAgICAgLy8gMDogTm9ydGhlcm4gcml2ZXIgaW5mbG93IHRydW5rXG4gICAgICB7IHgxOiA1NjAsIHkxOiAxOCwgeDI6IDU2MCwgeTI6IDEyMiwgd2lkdGg6IDM4LCBnZXRGbG93OiAocykgPT4gcy5pbmZsb3dSYXRlIH0sXG4gICAgICAvLyAxOiBXZXN0IGRpc3RyaWJ1dGlvbiBjYW5hbCAoSnVuY3Rpb24gLT4gV2VzdCBCYXJheSBjb3JuZXIpXG4gICAgICB7IHgxOiA1NjAsIHkxOiAxMjIsIHgyOiAyOTAsIHkyOiAxMjIsIHdpZHRoOiAzMiwgZ2V0RmxvdzogKHMpID0+IHMuc2x1aWNlcy5TMS5mbG93UmF0ZSB9LFxuICAgICAgLy8gMjogV2VzdCBpbnRha2UgZHJvcCBpbnRvIFdlc3QgQmFyYXlcbiAgICAgIHsgeDE6IDI5MCwgeTE6IDEyMiwgeDI6IDI5MCwgeTI6IDIxNSwgd2lkdGg6IDMyLCBnZXRGbG93OiAocykgPT4gcy5zbHVpY2VzLlMxLmZsb3dSYXRlIH0sXG4gICAgICAvLyAzOiBFYXN0IGRpc3RyaWJ1dGlvbiBjYW5hbCAoSnVuY3Rpb24gLT4gRWFzdCBCYXJheSBjb3JuZXIpXG4gICAgICB7IHgxOiA1NjAsIHkxOiAxMjIsIHgyOiA4MzAsIHkyOiAxMjIsIHdpZHRoOiAzMiwgZ2V0RmxvdzogKHMpID0+IHMuc2x1aWNlcy5TMi5mbG93UmF0ZSArIHMuc2x1aWNlcy5TMy5mbG93UmF0ZSAqIDAuNSB9LFxuICAgICAgLy8gNDogRWFzdCBpbnRha2UgZHJvcCBpbnRvIEVhc3QgQmFyYXlcbiAgICAgIHsgeDE6IDgzMCwgeTE6IDEyMiwgeDI6IDgzMCwgeTI6IDIxNSwgd2lkdGg6IDMyLCBnZXRGbG93OiAocykgPT4gcy5zbHVpY2VzLlMyLmZsb3dSYXRlIH0sXG4gICAgICAvLyA1OiBFbWVyZ2VuY3kgU3BpbGx3YXkgaG9yaXpvbnRhbCBmZWVkXG4gICAgICB7IHgxOiA4MzAsIHkxOiAxMjIsIHgyOiAxMDk1LCB5MjogMTIyLCB3aWR0aDogMzAsIGdldEZsb3c6IChzKSA9PiBzLnNsdWljZXMuUzMuZmxvd1JhdGUgfSxcbiAgICAgIC8vIDY6IEVtZXJnZW5jeSBTcGlsbHdheSB2ZXJ0aWNhbCBjaHV0ZSAodGhyb3VnaCBTMyB0byBvdXRmYWxsKVxuICAgICAgeyB4MTogMTA5NSwgeTE6IDEyMiwgeDI6IDEwOTUsIHkyOiA2OTUsIHdpZHRoOiAzMiwgZ2V0RmxvdzogKHMpID0+IHMuc2x1aWNlcy5TMy5mbG93UmF0ZSB9LFxuICAgICAgLy8gNzogV2VzdCBCYXJheSAtPiBXZXN0IFJpY2UgUGFkZGllcyAodGhyb3VnaCBTNClcbiAgICAgIHsgeDE6IDI5MCwgeTE6IDQxNiwgeDI6IDI5MCwgeTI6IDU0NSwgd2lkdGg6IDMwLCBnZXRGbG93OiAocykgPT4gcy5zbHVpY2VzLlM0LmZsb3dSYXRlIH0sXG4gICAgICAvLyA4OiBXZXN0IEJhcmF5IC0+IENlbnRlciBDcm9zcy1DYW5hbFxuICAgICAgeyB4MTogNDU0LCB5MTogMzkyLCB4MjogNTYwLCB5MjogMzkyLCB3aWR0aDogMjYsIGdldEZsb3c6IChzKSA9PiBzLnNsdWljZXMuUzUuZmxvd1JhdGUgKiAwLjcgfSxcbiAgICAgIC8vIDk6IEVhc3QgQmFyYXkgLT4gQ2VudGVyIENyb3NzLUNhbmFsXG4gICAgICB7IHgxOiA2NjYsIHkxOiAzOTIsIHgyOiA1NjAsIHkyOiAzOTIsIHdpZHRoOiAyNiwgZ2V0RmxvdzogKHMpID0+IHMuc2x1aWNlcy5TNS5mbG93UmF0ZSAqIDAuNyB9LFxuICAgICAgLy8gMTA6IENlbnRlciBDcm9zcy1DYW5hbCAtPiBDZW50cmFsIFJveWFsIFBhZGRpZXMgKHRocm91Z2ggUzUpXG4gICAgICB7IHgxOiA1NjAsIHkxOiAzOTIsIHgyOiA1NjAsIHkyOiA1NDUsIHdpZHRoOiAzMCwgZ2V0RmxvdzogKHMpID0+IHMuc2x1aWNlcy5TNS5mbG93UmF0ZSB9LFxuICAgICAgLy8gMTE6IEVhc3QgQmFyYXkgLT4gRWFzdCBSaWNlIFBhZGRpZXMgKHRocm91Z2ggUzYpXG4gICAgICB7IHgxOiA4MzAsIHkxOiA0MTYsIHgyOiA4MzAsIHkyOiA1NDUsIHdpZHRoOiAzMCwgZ2V0RmxvdzogKHMpID0+IHMuc2x1aWNlcy5TNi5mbG93UmF0ZSB9LFxuICAgIF07XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUJhcmF5VmlzdWFsKGlkOiBCYXJheUlkLCBjeDogbnVtYmVyLCBjeTogbnVtYmVyLCB3OiBudW1iZXIsIGg6IG51bWJlciwgbGFiZWw6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHRpdGxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgY3kgLSBoIC8gMiArIDIyLCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjRkNCcsXG4gICAgICAgIHN0cm9rZTogJyMxZDE2MGUnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICBjb25zdCBnYXVnZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIGN5ICsgaCAvIDIgLSAyNiwgJzQwJSBcdTIwMjIgMS44bScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzFiMmIyN2NjJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxMCwgeTogNCB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3Qgd2FyblRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIGN5LCAnTEVWRUUgT1ZFUkZMT1chJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxN3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjNkMScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNiODMyMWFlNicsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTAsIHk6IDUgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoW3RpdGxlVGV4dCwgZ2F1Z2VUZXh0LCB3YXJuVGV4dF0pO1xuICAgIHRoaXMuYmFyYXlWaXN1YWxzW2lkXSA9IHsgaWQsIGN4LCBjeSwgdywgaCwgdGl0bGVUZXh0LCBnYXVnZVRleHQsIHdhcm5UZXh0IH07XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBhZGR5VmlzdWFsKGlkOiBQYWRkeUlkLCBjeDogbnVtYmVyLCBjeTogbnVtYmVyLCBsYWJlbDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgcExlZnQgPSB0aGlzLmFkZC5zcHJpdGUoY3ggLSA1NiwgY3ksICdyaWNlX3BhZGR5JywgMSkuc2V0RGlzcGxheVNpemUoMTA4LCAxMDgpO1xuICAgIGNvbnN0IHBSaWdodCA9IHRoaXMuYWRkLnNwcml0ZShjeCArIDU2LCBjeSwgJ3JpY2VfcGFkZHknLCAxKS5zZXREaXNwbGF5U2l6ZSgxMDgsIDEwOCk7XG5cbiAgICBjb25zdCB0aXRsZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIGN5IC0gNjQsIGxhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmNGQ0JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzI1MWQxM2Q5JyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICBjb25zdCBzdGF0VGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgY3kgKyA2OCwgJ01vaXN0dXJlIDUwJSBcdTIwMjIgQ3JvcCAxMCUnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnI2U2ZjdlYScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMxZDJiMWZkOScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoW3BMZWZ0LCBwUmlnaHQsIHRpdGxlVGV4dCwgc3RhdFRleHRdKTtcbiAgICB0aGlzLnBhZGR5VmlzdWFsc1tpZF0gPSB7IGlkLCBjeCwgY3ksIHBsb3RzOiBbcExlZnQsIHBSaWdodF0sIHRpdGxlVGV4dCwgc3RhdFRleHQgfTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlU2x1aWNlVmlzdWFsKGlkOiBTbHVpY2VJZCwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHZlcnRpY2FsOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuc3ByaXRlKHgsIHksICdzbHVpY2VfZ2F0ZScsIDApO1xuICAgIHNwcml0ZS5zZXREaXNwbGF5U2l6ZSg3OCwgNzgpO1xuICAgIGlmICghdmVydGljYWwpIHtcbiAgICAgIHNwcml0ZS5zZXRSb3RhdGlvbihNYXRoLlBJIC8gMik7XG4gICAgfVxuXG4gICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29uc3QgYmFkZ2VZID0gdmVydGljYWwgPyB5IDogeSAtIDQ4O1xuICAgIGNvbnN0IGJhZGdlWCA9IHZlcnRpY2FsID8geCArIDU2IDogeDtcblxuICAgIGNvbnN0IGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChiYWRnZVgsIGJhZGdlWSAtIDcsIGlkLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmN2UwJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIGNvbnN0IHN0YXR1c1RleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoYmFkZ2VYLCBiYWRnZVkgKyA5LCAnU0hVVCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZkOTllJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIC8vIEdlbmVyb3VzIGNsaWNrYWJsZS90YXBwYWJsZSBoaXQgem9uZSAoY292ZXJzIGdhdGUgKyBiYWRnZSlcbiAgICBjb25zdCBoaXRab25lID0gdGhpcy5hZGQuem9uZSh4LCB5LCAxMDgsIDk4KS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVTbHVpY2UoaWQpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICBzY2FsZVg6IHNwcml0ZS5zY2FsZVggKiAxLjEyLFxuICAgICAgICBzY2FsZVk6IHNwcml0ZS5zY2FsZVkgKiAxLjEyLFxuICAgICAgICBkdXJhdGlvbjogODUsXG4gICAgICAgIHlveW86IHRydWUsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZChbc3ByaXRlLCBiYWRnZUJnLCBiYWRnZVRleHQsIHN0YXR1c1RleHQsIGhpdFpvbmVdKTtcbiAgICB0aGlzLnNsdWljZVZpc3VhbHNbaWRdID0geyBpZCwgeCwgeSwgdmVydGljYWwsIHNwcml0ZSwgYmFkZ2VCZywgYmFkZ2VUZXh0LCBzdGF0dXNUZXh0LCBoaXRab25lIH07XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVJlZ2F0dGFCb2F0cygpOiB2b2lkIHtcbiAgICBjb25zdCBjb25maWdzOiBBcnJheTx7IGJhcmF5SWQ6IEJhcmF5SWQ7IHk6IG51bWJlcjsgbWluWDogbnVtYmVyOyBtYXhYOiBudW1iZXI7IGRpcjogMSB8IC0xOyBzcGVlZDogbnVtYmVyIH0+ID0gW1xuICAgICAgeyBiYXJheUlkOiAnd2VzdCcsIHk6IDI4NSwgbWluWDogMTg1LCBtYXhYOiAzOTUsIGRpcjogMSwgc3BlZWQ6IDYyIH0sXG4gICAgICB7IGJhcmF5SWQ6ICd3ZXN0JywgeTogMzQyLCBtaW5YOiAxODUsIG1heFg6IDM5NSwgZGlyOiAtMSwgc3BlZWQ6IDU0IH0sXG4gICAgICB7IGJhcmF5SWQ6ICdlYXN0JywgeTogMjg1LCBtaW5YOiA3MjUsIG1heFg6IDkzNSwgZGlyOiAxLCBzcGVlZDogNTggfSxcbiAgICAgIHsgYmFyYXlJZDogJ2Vhc3QnLCB5OiAzNDIsIG1pblg6IDcyNSwgbWF4WDogOTM1LCBkaXI6IC0xLCBzcGVlZDogNjUgfSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgYyBvZiBjb25maWdzKSB7XG4gICAgICBjb25zdCBzdGFydFggPSBjLmRpciA9PT0gMSA/IGMubWluWCArIDIwIDogYy5tYXhYIC0gMjA7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUoc3RhcnRYLCBjLnksICdyZWdhdHRhX2JvYXQnKS5zZXREaXNwbGF5U2l6ZSgxMDgsIDI4KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHNwcml0ZS5zZXRGbGlwWChjLmRpciA9PT0gLTEpO1xuICAgICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoc3ByaXRlKTtcbiAgICAgIHRoaXMucmVnYXR0YUJvYXRzLnB1c2goe1xuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGJhcmF5SWQ6IGMuYmFyYXlJZCxcbiAgICAgICAgeTogYy55LFxuICAgICAgICBtaW5YOiBjLm1pblgsXG4gICAgICAgIG1heFg6IGMubWF4WCxcbiAgICAgICAgZGlyOiBjLmRpcixcbiAgICAgICAgc3BlZWQ6IGMuc3BlZWQsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFwcGx5UmVzcG9uc2l2ZUxheW91dCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmJnSW1hZ2UgfHwgIXRoaXMud29ybGRDb250YWluZXIpIHJldHVybjtcblxuICAgIC8vIENvdmVyIHZpZXdwb3J0IHdpdGggYmFja2dyb3VuZCBpbWFnZVxuICAgIGNvbnN0IGJnU2NhbGUgPSBNYXRoLm1heCh2aWV3VyAvIDIwNDgsIHZpZXdIIC8gMTAyNCk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHZpZXdXIC8gMiwgdmlld0ggLyAyKS5zZXRTY2FsZShiZ1NjYWxlKTtcblxuICAgIC8vIFJlc2VydmUgc2FmZSB0b3AgaW5zZXQgZm9yIEhVRCBiYXIgYW5kIG1vZGVzdCBib3R0b20gcGFkZGluZ1xuICAgIGNvbnN0IGlzUG9ydHJhaXQgPSB2aWV3SCA+IHZpZXdXO1xuICAgIGNvbnN0IHRvcFNhZmUgPSBpc1BvcnRyYWl0ID8gMTMyIDogdmlld1cgPCA5MjAgPyA5NiA6IDc0O1xuICAgIGNvbnN0IGJvdHRvbVNhZmUgPSBpc1BvcnRyYWl0ID8gOTAgOiAxODtcbiAgICBjb25zdCBzaWRlU2FmZSA9IDEyO1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjAwLCB2aWV3VyAtIHNpZGVTYWZlICogMik7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMjAwLCB2aWV3SCAtIHRvcFNhZmUgLSBib3R0b21TYWZlKTtcblxuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5taW4oYXZhaWxXIC8gV09STERfVywgYXZhaWxIIC8gV09STERfSCk7XG4gICAgY29uc3Qgd29ybGRQeFcgPSBXT1JMRF9XICogc2NhbGU7XG4gICAgY29uc3Qgd29ybGRQeEggPSBXT1JMRF9IICogc2NhbGU7XG5cbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLnNldFNjYWxlKHNjYWxlKTtcbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLnNldFBvc2l0aW9uKFxuICAgICAgKHZpZXdXIC0gd29ybGRQeFcpIC8gMixcbiAgICAgIHRvcFNhZmUgKyAoYXZhaWxIIC0gd29ybGRQeEgpIC8gMixcbiAgICApO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhTXMgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdDtcblxuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuXG4gICAgdGhpcy5kcmF3Q2FuYWxzQW5kUGFydGljbGVzKHNuYXAsIGR0KTtcbiAgICB0aGlzLmRyYXdCYXJheXMoc25hcCk7XG4gICAgdGhpcy51cGRhdGVQYWRkaWVzKHNuYXApO1xuICAgIHRoaXMudXBkYXRlU2x1aWNlcyhzbmFwKTtcbiAgICB0aGlzLnVwZGF0ZVJlZ2F0dGFCb2F0cyhzbmFwLCBkdCk7XG4gICAgdGhpcy5kcmF3VHV0b3JpYWxIaWdobGlnaHQoc25hcCk7XG4gICAgdGhpcy5kcmF3V2VhdGhlcihzbmFwLCBkdCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdDYW5hbHNBbmRQYXJ0aWNsZXMoc25hcDogU2ltdWxhdGlvblNuYXBzaG90LCBkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5jYW5hbEdmeC5jbGVhcigpO1xuICAgIHRoaXMuZnhHZnguY2xlYXIoKTtcblxuICAgIC8vIERyYXcgY2FydmVkIHNhbmRzdG9uZSBjYW5hbCBlbWJhbmttZW50cyBmaXJzdFxuICAgIGZvciAoY29uc3Qgc2VnIG9mIHRoaXMuY2FuYWxTZWdtZW50cykge1xuICAgICAgdGhpcy5jYW5hbEdmeC5saW5lU3R5bGUoc2VnLndpZHRoICsgMTQsIDB4NWM0NzMxLCAwLjk1KTtcbiAgICAgIHRoaXMuY2FuYWxHZngubGluZUJldHdlZW4oc2VnLngxLCBzZWcueTEsIHNlZy54Miwgc2VnLnkyKTtcblxuICAgICAgdGhpcy5jYW5hbEdmeC5saW5lU3R5bGUoc2VnLndpZHRoICsgNiwgMHg5ZTgxNTYsIDAuOTUpO1xuICAgICAgdGhpcy5jYW5hbEdmeC5saW5lQmV0d2VlbihzZWcueDEsIHNlZy55MSwgc2VnLngyLCBzZWcueTIpO1xuXG4gICAgICAvLyBDYW5hbCBiZWQgLyB3YXRlciBmaWxsXG4gICAgICBjb25zdCBmbG93ID0gc2VnLmdldEZsb3coc25hcCk7XG4gICAgICBjb25zdCBoYXNGbG93ID0gZmxvdyA+IDAuNTtcbiAgICAgIGNvbnN0IHdhdGVyQ29sb3IgPSBoYXNGbG93ID8gMHgxYjhiN2YgOiAweDJhNDUzZjtcbiAgICAgIGNvbnN0IHdhdGVyQWxwaGEgPSBoYXNGbG93ID8gTWF0aC5taW4oMSwgMC43MiArIGZsb3cgLyA3MCkgOiAwLjc4O1xuICAgICAgdGhpcy5jYW5hbEdmeC5saW5lU3R5bGUoc2VnLndpZHRoIC0gMiwgd2F0ZXJDb2xvciwgd2F0ZXJBbHBoYSk7XG4gICAgICB0aGlzLmNhbmFsR2Z4LmxpbmVCZXR3ZWVuKHNlZy54MSwgc2VnLnkxLCBzZWcueDIsIHNlZy55Mik7XG5cbiAgICAgIGlmIChoYXNGbG93KSB7XG4gICAgICAgIHRoaXMuY2FuYWxHZngubGluZVN0eWxlKE1hdGgubWF4KDYsIHNlZy53aWR0aCAtIDE0KSwgMHgzYWQxYmQsIDAuNDUpO1xuICAgICAgICB0aGlzLmNhbmFsR2Z4LmxpbmVCZXR3ZWVuKHNlZy54MSwgc2VnLnkxLCBzZWcueDIsIHNlZy55Mik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSnVuY3Rpb24gYmFzaW5zXG4gICAgY29uc3QganVuY3Rpb25zID0gW1xuICAgICAgeyB4OiA1NjAsIHk6IDEyMiwgcjogMjQgfSxcbiAgICAgIHsgeDogMjkwLCB5OiAxMjIsIHI6IDIwIH0sXG4gICAgICB7IHg6IDgzMCwgeTogMTIyLCByOiAyMCB9LFxuICAgICAgeyB4OiAxMDk1LCB5OiAxMjIsIHI6IDIwIH0sXG4gICAgICB7IHg6IDU2MCwgeTogMzkyLCByOiAxOSB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBqIG9mIGp1bmN0aW9ucykge1xuICAgICAgdGhpcy5jYW5hbEdmeC5maWxsU3R5bGUoMHg4ZTcyNGEsIDEpO1xuICAgICAgdGhpcy5jYW5hbEdmeC5maWxsQ2lyY2xlKGoueCwgai55LCBqLnIgKyA1KTtcbiAgICAgIHRoaXMuY2FuYWxHZnguZmlsbFN0eWxlKDB4MWY5OThhLCAxKTtcbiAgICAgIHRoaXMuY2FuYWxHZnguZmlsbENpcmNsZShqLngsIGoueSwgai5yKTtcbiAgICB9XG5cbiAgICAvLyBBbmltYXRlIHdhdGVyIGZsb3cgcGFydGljbGVzIGFsb25nIGFjdGl2ZSBjYW5hbHNcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5mbG93UGFydGljbGVzKSB7XG4gICAgICBjb25zdCBzZWcgPSB0aGlzLmNhbmFsU2VnbWVudHNbcC5wYXRoSW5kZXhdO1xuICAgICAgY29uc3QgZmxvdyA9IHNlZy5nZXRGbG93KHNuYXApO1xuICAgICAgaWYgKGZsb3cgPD0gMC41KSBjb250aW51ZTtcblxuICAgICAgY29uc3Qgc3BlZWRTY2FsZSA9IE1hdGgubWluKDIuNiwgMC41ICsgZmxvdyAvIDIyKTtcbiAgICAgIHAudCA9IChwLnQgKyBkdCAqIHAuc3BlZWQgKiBzcGVlZFNjYWxlKSAlIDE7XG5cbiAgICAgIGNvbnN0IGR4ID0gc2VnLngyIC0gc2VnLngxO1xuICAgICAgY29uc3QgZHkgPSBzZWcueTIgLSBzZWcueTE7XG4gICAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGR4LCBkeSkgfHwgMTtcbiAgICAgIGNvbnN0IG54ID0gLWR5IC8gbGVuO1xuICAgICAgY29uc3QgbnkgPSBkeCAvIGxlbjtcblxuICAgICAgY29uc3QgcHggPSBzZWcueDEgKyBkeCAqIHAudCArIG54ICogcC5vZmZzZXQ7XG4gICAgICBjb25zdCBweSA9IHNlZy55MSArIGR5ICogcC50ICsgbnkgKiBwLm9mZnNldDtcblxuICAgICAgdGhpcy5meEdmeC5maWxsU3R5bGUoMHhjOGZmZjYsIDAuODIpO1xuICAgICAgdGhpcy5meEdmeC5maWxsQ2lyY2xlKHB4LCBweSwgMy4yKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdCYXJheXMoc25hcDogU2ltdWxhdGlvblNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5iYXJheUdmeC5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiBbJ3dlc3QnLCAnZWFzdCddIGFzIEJhcmF5SWRbXSkge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5iYXJheVZpc3VhbHNbaWRdO1xuICAgICAgY29uc3QgYiA9IHNuYXAuYmFyYXlzW2lkXTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgbGVmdCA9IHZpcy5jeCAtIHZpcy53IC8gMjtcbiAgICAgIGNvbnN0IHRvcCA9IHZpcy5jeSAtIHZpcy5oIC8gMjtcblxuICAgICAgLy8gT3V0ZXIgc2FuZHN0b25lIGVtYmFua21lbnQgKGxldmVlKVxuICAgICAgY29uc3QgbGV2ZWVDb2xvciA9IGIub3ZlcmZsb3dpbmdcbiAgICAgICAgPyAweGQ2NDgyYlxuICAgICAgICA6IGIud2FybmluZ1xuICAgICAgICAgID8gMHhkOTliMzhcbiAgICAgICAgICA6IDB4OWI3ZTUzO1xuICAgICAgdGhpcy5iYXJheUdmeC5maWxsU3R5bGUoMHg0YTM5MjYsIDAuOTYpO1xuICAgICAgdGhpcy5iYXJheUdmeC5maWxsUm91bmRlZFJlY3QobGVmdCAtIDEyLCB0b3AgLSAxMiwgdmlzLncgKyAyNCwgdmlzLmggKyAyNCwgMTQpO1xuICAgICAgdGhpcy5iYXJheUdmeC5maWxsU3R5bGUobGV2ZWVDb2xvciwgMC45Nik7XG4gICAgICB0aGlzLmJhcmF5R2Z4LmZpbGxSb3VuZGVkUmVjdChsZWZ0IC0gNiwgdG9wIC0gNiwgdmlzLncgKyAxMiwgdmlzLmggKyAxMiwgMTApO1xuXG4gICAgICAvLyBSZWNlc3NlZCBzdG9uZSBiYXNpbiBiZWRcbiAgICAgIHRoaXMuYmFyYXlHZnguZmlsbFN0eWxlKDB4MjgzNTMwLCAxKTtcbiAgICAgIHRoaXMuYmFyYXlHZnguZmlsbFJvdW5kZWRSZWN0KGxlZnQgKyA0LCB0b3AgKyA0LCB2aXMudyAtIDgsIHZpcy5oIC0gOCwgNik7XG5cbiAgICAgIC8vIER5bmFtaWMgdHVycXVvaXNlIHdhdGVyIGZpbGwgKGZpbGxzIGJvdHRvbS10by10b3AgaW5zaWRlIGJhc2luKVxuICAgICAgY29uc3QgaW5uZXJXID0gdmlzLncgLSAxNDtcbiAgICAgIGNvbnN0IGlubmVySCA9IHZpcy5oIC0gMTQ7XG4gICAgICBjb25zdCBmaWxsUmF0aW8gPSBNYXRoLm1heCgwLjA0LCBNYXRoLm1pbigxLCBiLnBlcmNlbnQgLyAxMDApKTtcbiAgICAgIGNvbnN0IHdhdGVySCA9IGlubmVySCAqIGZpbGxSYXRpbztcbiAgICAgIGNvbnN0IHdhdGVyVG9wID0gdG9wICsgNyArIChpbm5lckggLSB3YXRlckgpO1xuXG4gICAgICBjb25zdCBkZWVwQ29sb3IgPSBiLndhcm5pbmcgPyAweDE2Nzg4MCA6IDB4MTc3YzcyO1xuICAgICAgY29uc3Qgc2hpbW1lckNvbG9yID0gYi53YXJuaW5nID8gMHg0ZGU2ZWUgOiAweDM1YzliNjtcbiAgICAgIHRoaXMuYmFyYXlHZnguZmlsbFN0eWxlKGRlZXBDb2xvciwgMC45NSk7XG4gICAgICB0aGlzLmJhcmF5R2Z4LmZpbGxSb3VuZGVkUmVjdChsZWZ0ICsgNywgd2F0ZXJUb3AsIGlubmVyVywgd2F0ZXJILCA1KTtcblxuICAgICAgLy8gU3VidGxlIGFuaW1hdGVkIHdhdGVyIHJpcHBsZXNcbiAgICAgIHRoaXMuYmFyYXlHZngubGluZVN0eWxlKDIsIHNoaW1tZXJDb2xvciwgMC40NSk7XG4gICAgICBjb25zdCByaXBwbGVSb3dzID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcih3YXRlckggLyAzNCkpO1xuICAgICAgZm9yIChsZXQgciA9IDA7IHIgPCByaXBwbGVSb3dzOyByKyspIHtcbiAgICAgICAgY29uc3QgcnkgPSB3YXRlclRvcCArIDE0ICsgciAqIDMyO1xuICAgICAgICBpZiAocnkgPiB0b3AgKyB2aXMuaCAtIDE0KSBicmVhaztcbiAgICAgICAgY29uc3Qgd2F2ZVNoaWZ0ID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMi4yICsgciAqIDEuNCArIChpZCA9PT0gJ3dlc3QnID8gMCA6IDIpKSAqIDE2O1xuICAgICAgICB0aGlzLmJhcmF5R2Z4LmxpbmVCZXR3ZWVuKGxlZnQgKyAzMiArIHdhdmVTaGlmdCwgcnksIGxlZnQgKyAxMDggKyB3YXZlU2hpZnQsIHJ5KTtcbiAgICAgICAgdGhpcy5iYXJheUdmeC5saW5lQmV0d2VlbihsZWZ0ICsgMTcwIC0gd2F2ZVNoaWZ0LCByeSArIDgsIGxlZnQgKyAyNjAgLSB3YXZlU2hpZnQsIHJ5ICsgOCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFZlcnRpY2FsIHdhdGVyLWxldmVsIGdhdWdlIGJhciBvbiBvdXRlciBpbm5lciBlZGdlXG4gICAgICBjb25zdCBnYXVnZVggPSBpZCA9PT0gJ3dlc3QnID8gbGVmdCArIDE0IDogbGVmdCArIHZpcy53IC0gMjI7XG4gICAgICBjb25zdCBnYXVnZVRvcCA9IHRvcCArIDM4O1xuICAgICAgY29uc3QgZ2F1Z2VIID0gdmlzLmggLSA3NjtcbiAgICAgIHRoaXMuYmFyYXlHZnguZmlsbFN0eWxlKDB4MTYxMjBkLCAwLjc4KTtcbiAgICAgIHRoaXMuYmFyYXlHZnguZmlsbFJvdW5kZWRSZWN0KGdhdWdlWCwgZ2F1Z2VUb3AsIDgsIGdhdWdlSCwgNCk7XG4gICAgICBjb25zdCBiYXJIID0gZ2F1Z2VIICogKGIucGVyY2VudCAvIDEwMCk7XG4gICAgICBjb25zdCBiYXJDb2wgPSBiLnBlcmNlbnQgPj0gODUgPyAweGZmNmQ0ZCA6IGIucGVyY2VudCA8PSAyMCA/IDB4ZjJiNTQ0IDogMHg0NWU4Y2Y7XG4gICAgICB0aGlzLmJhcmF5R2Z4LmZpbGxTdHlsZShiYXJDb2wsIDEpO1xuICAgICAgdGhpcy5iYXJheUdmeC5maWxsUm91bmRlZFJlY3QoZ2F1Z2VYICsgMSwgZ2F1Z2VUb3AgKyAoZ2F1Z2VIIC0gYmFySCksIDYsIGJhckgsIDMpO1xuXG4gICAgICAvLyBMZXZlZSBvdmVydG9wcGluZyBzcGxhc2ggcmlwcGxlcyB3aGVuID4gODUlXG4gICAgICBpZiAoYi53YXJuaW5nKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gKE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDgpICsgMSkgKiAwLjU7XG4gICAgICAgIHRoaXMuZnhHZngubGluZVN0eWxlKDMsIDB4ZDhmZmZmLCAwLjUgKyBwdWxzZSAqIDAuNDUpO1xuICAgICAgICB0aGlzLmZ4R2Z4LnN0cm9rZVJvdW5kZWRSZWN0KFxuICAgICAgICAgIGxlZnQgLSAxMCAtIHB1bHNlICogNixcbiAgICAgICAgICB0b3AgLSAxMCAtIHB1bHNlICogNixcbiAgICAgICAgICB2aXMudyArIDIwICsgcHVsc2UgKiAxMixcbiAgICAgICAgICB2aXMuaCArIDIwICsgcHVsc2UgKiAxMixcbiAgICAgICAgICAxNCxcbiAgICAgICAgKTtcbiAgICAgICAgLy8gU3BsYXNoaW5nIGRyb3BsZXRzIG92ZXIgc3RvbmUgZWRnZXNcbiAgICAgICAgZm9yIChsZXQgayA9IDA7IGsgPCA2OyBrKyspIHtcbiAgICAgICAgICBjb25zdCBhbmcgPSB0aGlzLmVsYXBzZWQgKiAyLjUgKyBrICogMS4wNTtcbiAgICAgICAgICBjb25zdCBzeCA9IHZpcy5jeCArIE1hdGguY29zKGFuZykgKiAodmlzLncgKiAwLjQ4KTtcbiAgICAgICAgICBjb25zdCBzeSA9IHZpcy5jeSArIE1hdGguc2luKGFuZyAqIDEuMykgKiAodmlzLmggKiAwLjQ5KTtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxTdHlsZSgweGUyZmZmZiwgMC44NSk7XG4gICAgICAgICAgdGhpcy5meEdmeC5maWxsQ2lyY2xlKHN4LCBzeSwgMy41ICsgcHVsc2UgKiAyKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBVcGRhdGUgdGV4dCByZWFkb3V0c1xuICAgICAgdmlzLmdhdWdlVGV4dC5zZXRUZXh0KGAke2IucGVyY2VudH0lIFx1MjAyMiAke2IuZGVwdGhNZXRlcnMudG9GaXhlZCgxKX1tYCk7XG4gICAgICBpZiAoYi5vdmVyZmxvd2luZykge1xuICAgICAgICB2aXMud2FyblRleHQuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgdmlzLndhcm5UZXh0LnNldFRleHQoYEJSRUFDSCBSSVNLICR7TWF0aC5yb3VuZChiLmJyZWFjaFN0cmVzcyl9JWApO1xuICAgICAgfSBlbHNlIGlmIChiLndhcm5pbmcpIHtcbiAgICAgICAgdmlzLndhcm5UZXh0LnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIHZpcy53YXJuVGV4dC5zZXRUZXh0KCdISUdIIFdBVEVSIFx1MjAxNCBPUEVOIFMzJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMud2FyblRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQYWRkaWVzKHNuYXA6IFNpbXVsYXRpb25TbmFwc2hvdCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgcGlkIG9mIFsnd2VzdCcsICdjZW50ZXInLCAnZWFzdCddIGFzIFBhZGR5SWRbXSkge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5wYWRkeVZpc3VhbHNbcGlkXTtcbiAgICAgIGNvbnN0IHAgPSBzbmFwLnBhZGRpZXNbcGlkXTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcblxuICAgICAgLy8gRnJhbWUgMDogRHJ5IHBhcmNoZWQsIEZyYW1lIDE6IEx1c2ggZW1lcmFsZCBpcnJpZ2F0ZWQsIEZyYW1lIDI6IFJpcGUgZ29sZGVuIGhhcnZlc3QtcmVhZHlcbiAgICAgIGxldCBmcmFtZSA9IDE7XG4gICAgICBpZiAocC5tb2lzdHVyZSA8IDIyKSB7XG4gICAgICAgIGZyYW1lID0gMDtcbiAgICAgIH0gZWxzZSBpZiAocC5ncm93dGggPj0gNzIpIHtcbiAgICAgICAgZnJhbWUgPSAyO1xuICAgICAgfVxuICAgICAgZm9yIChjb25zdCBwbG90IG9mIHZpcy5wbG90cykge1xuICAgICAgICBpZiAocGxvdC5mcmFtZS5uYW1lICE9PSBTdHJpbmcoZnJhbWUpKSB7XG4gICAgICAgICAgcGxvdC5zZXRGcmFtZShmcmFtZSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3Qgc3RhdHVzVGFnID1cbiAgICAgICAgcC5zdGF0dXMgPT09ICdwYXJjaGVkJ1xuICAgICAgICAgID8gJ1BBUkNIRUQhJ1xuICAgICAgICAgIDogcC5zdGF0dXMgPT09ICdyaXBlJ1xuICAgICAgICAgICAgPyAnUklQRSdcbiAgICAgICAgICAgIDogcC5zdGF0dXMgPT09ICdmbG9vZGVkJ1xuICAgICAgICAgICAgICA/ICdGTE9PREVEJ1xuICAgICAgICAgICAgICA6ICdMVVNIJztcbiAgICAgIHZpcy5zdGF0VGV4dC5zZXRUZXh0KGBXYXRlciAke01hdGgucm91bmQocC5tb2lzdHVyZSl9JSBcdTIwMjIgQ3JvcCAke01hdGgucm91bmQocC5ncm93dGgpfSUgKCR7c3RhdHVzVGFnfSlgKTtcbiAgICAgIHZpcy5zdGF0VGV4dC5zZXRCYWNrZ3JvdW5kQ29sb3IoXG4gICAgICAgIHAuc3RhdHVzID09PSAncGFyY2hlZCcgPyAnIzhjMmQxOWUwJyA6IHAuc3RhdHVzID09PSAncmlwZScgPyAnIzhhNjUxNmUwJyA6ICcjMWIzZDI4ZDknLFxuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVNsdWljZXMoc25hcDogU2ltdWxhdGlvblNuYXBzaG90KTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBpZCBvZiBbJ1MxJywgJ1MyJywgJ1MzJywgJ1M0JywgJ1M1JywgJ1M2J10gYXMgU2x1aWNlSWRbXSkge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5zbHVpY2VWaXN1YWxzW2lkXTtcbiAgICAgIGNvbnN0IHN0ID0gc25hcC5zbHVpY2VzW2lkXTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcblxuICAgICAgdmlzLnNwcml0ZS5zZXRGcmFtZShzdC5vcGVuID8gMSA6IDApO1xuXG4gICAgICBjb25zdCBiYWRnZVkgPSB2aXMudmVydGljYWwgPyB2aXMueSA6IHZpcy55IC0gNDg7XG4gICAgICBjb25zdCBiYWRnZVggPSB2aXMudmVydGljYWwgPyB2aXMueCArIDU2IDogdmlzLng7XG5cbiAgICAgIHZpcy5iYWRnZUJnLmNsZWFyKCk7XG4gICAgICBjb25zdCBmaWxsQ29sID0gc3Qub3BlbiA/IDB4MWE3NTY0IDogMHg0NTM1MjM7XG4gICAgICBjb25zdCBib3JkZXJDb2wgPSBzdC5vcGVuID8gMHg2ZWYyZDggOiAweGM5YTY2YjtcbiAgICAgIHZpcy5iYWRnZUJnLmZpbGxTdHlsZShmaWxsQ29sLCAwLjk0KTtcbiAgICAgIHZpcy5iYWRnZUJnLmZpbGxSb3VuZGVkUmVjdChiYWRnZVggLSAyOCwgYmFkZ2VZIC0gMjAsIDU2LCA0MCwgOCk7XG4gICAgICB2aXMuYmFkZ2VCZy5saW5lU3R5bGUoMiwgYm9yZGVyQ29sLCAxKTtcbiAgICAgIHZpcy5iYWRnZUJnLnN0cm9rZVJvdW5kZWRSZWN0KGJhZGdlWCAtIDI4LCBiYWRnZVkgLSAyMCwgNTYsIDQwLCA4KTtcblxuICAgICAgdmlzLnN0YXR1c1RleHQuc2V0VGV4dChzdC5vcGVuID8gJ09QRU4nIDogJ1NIVVQnKTtcbiAgICAgIHZpcy5zdGF0dXNUZXh0LnNldENvbG9yKHN0Lm9wZW4gPyAnIzlhZmZlYicgOiAnI2YyY2RhMCcpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUmVnYXR0YUJvYXRzKHNuYXA6IFNpbXVsYXRpb25TbmFwc2hvdCwgZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNob3cgPSBzbmFwLmZlc3RpdmFsQWN0aXZlO1xuICAgIGZvciAoY29uc3QgYm9hdCBvZiB0aGlzLnJlZ2F0dGFCb2F0cykge1xuICAgICAgYm9hdC5zcHJpdGUuc2V0VmlzaWJsZShzaG93KTtcbiAgICAgIGlmICghc2hvdykgY29udGludWU7XG5cbiAgICAgIGJvYXQuc3ByaXRlLnggKz0gYm9hdC5kaXIgKiBib2F0LnNwZWVkICogZHQ7XG4gICAgICBib2F0LnNwcml0ZS55ID0gYm9hdC55ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMy41ICsgYm9hdC5taW5YKSAqIDM7XG5cbiAgICAgIGlmIChib2F0LnNwcml0ZS54ID49IGJvYXQubWF4WCkge1xuICAgICAgICBib2F0LmRpciA9IC0xO1xuICAgICAgICBib2F0LnNwcml0ZS5zZXRGbGlwWCh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAoYm9hdC5zcHJpdGUueCA8PSBib2F0Lm1pblgpIHtcbiAgICAgICAgYm9hdC5kaXIgPSAxO1xuICAgICAgICBib2F0LnNwcml0ZS5zZXRGbGlwWChmYWxzZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIEdvbGRlbiBmZXN0aXZlIHdha2UgcmlwcGxlIGJlaGluZCBib2F0XG4gICAgICBjb25zdCB3YWtlWCA9IGJvYXQuc3ByaXRlLnggLSBib2F0LmRpciAqIDQ2O1xuICAgICAgdGhpcy5meEdmeC5saW5lU3R5bGUoMiwgMHhmZmU5OWUsIDAuNzUpO1xuICAgICAgdGhpcy5meEdmeC5saW5lQmV0d2Vlbih3YWtlWCwgYm9hdC5zcHJpdGUueSAtIDQsIHdha2VYIC0gYm9hdC5kaXIgKiAxOCwgYm9hdC5zcHJpdGUueSAtIDkpO1xuICAgICAgdGhpcy5meEdmeC5saW5lQmV0d2Vlbih3YWtlWCwgYm9hdC5zcHJpdGUueSArIDQsIHdha2VYIC0gYm9hdC5kaXIgKiAxOCwgYm9hdC5zcHJpdGUueSArIDkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1R1dG9yaWFsSGlnaGxpZ2h0KHNuYXA6IFNpbXVsYXRpb25TbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMudHV0b3JpYWxSaW5nR2Z4LmNsZWFyKCk7XG4gICAgaWYgKHNuYXAuc2NyZWVuICE9PSAncGxheWluZycgfHwgIXNuYXAudHV0b3JpYWxBY3RpdmUpIHJldHVybjtcblxuICAgIGNvbnN0IHN0ZXBEZWYgPSBUVVRPUklBTF9TVEVQU1tzbmFwLnR1dG9yaWFsU3RlcF07XG4gICAgaWYgKCFzdGVwRGVmPy5oaWdobGlnaHRTbHVpY2UpIHJldHVybjtcblxuICAgIGNvbnN0IHZpcyA9IHRoaXMuc2x1aWNlVmlzdWFsc1tzdGVwRGVmLmhpZ2hsaWdodFNsdWljZV07XG4gICAgaWYgKCF2aXMpIHJldHVybjtcblxuICAgIGNvbnN0IHB1bHNlID0gKE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDYpICsgMSkgKiAwLjU7XG4gICAgY29uc3QgcmFkaXVzID0gNDggKyBwdWxzZSAqIDEwO1xuICAgIHRoaXMudHV0b3JpYWxSaW5nR2Z4LmxpbmVTdHlsZSg0LCAweGZmZDk2NiwgMC42NSArIHB1bHNlICogMC4zNSk7XG4gICAgdGhpcy50dXRvcmlhbFJpbmdHZnguc3Ryb2tlQ2lyY2xlKHZpcy54LCB2aXMueSwgcmFkaXVzKTtcbiAgICB0aGlzLnR1dG9yaWFsUmluZ0dmeC5saW5lU3R5bGUoMiwgMHhmZmZmZmYsIDAuOCk7XG4gICAgdGhpcy50dXRvcmlhbFJpbmdHZnguc3Ryb2tlQ2lyY2xlKHZpcy54LCB2aXMueSwgcmFkaXVzIC0gNik7XG4gIH1cblxuICBwcml2YXRlIGRyYXdXZWF0aGVyKHNuYXA6IFNpbXVsYXRpb25TbmFwc2hvdCwgZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMud2VhdGhlckdmeC5jbGVhcigpO1xuICAgIGNvbnN0IHJhaW4gPSBzbmFwLnNlYXNvbi5yYWluSW50ZW5zaXR5O1xuICAgIGlmIChyYWluIDw9IDAuMDUpIHJldHVybjtcblxuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBjb25zdCBhY3RpdmVDb3VudCA9IE1hdGguZmxvb3IodGhpcy5yYWluRHJvcHMubGVuZ3RoICogcmFpbik7XG4gICAgdGhpcy53ZWF0aGVyR2Z4LmxpbmVTdHlsZSgxLjUsIDB4YzlmM2ZmLCAwLjI1ICsgcmFpbiAqIDAuMzUpO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhY3RpdmVDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBkID0gdGhpcy5yYWluRHJvcHNbaV07XG4gICAgICBkLnggLT0gZC5zcGVlZCAqIDAuMjIgKiBkdDtcbiAgICAgIGQueSArPSBkLnNwZWVkICogZHQ7XG4gICAgICBpZiAoZC55ID4gaCArIDIwKSB7XG4gICAgICAgIGQueSA9IC0yMDtcbiAgICAgICAgZC54ID0gTWF0aC5yYW5kb20oKSAqICh3ICsgMTgwKTtcbiAgICAgIH1cbiAgICAgIGlmIChkLnggPCAtNDApIHtcbiAgICAgICAgZC54ID0gdyArIDQwO1xuICAgICAgfVxuICAgICAgdGhpcy53ZWF0aGVyR2Z4LmxpbmVCZXR3ZWVuKGQueCwgZC55LCBkLnggLSBkLmxlbiAqIDAuMjIsIGQueSArIGQubGVuKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgZ2V0U2Vhc29uRm9yRGF5LCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4vZWR1Y2F0aW9uJztcbmltcG9ydCB7XG4gIEJhcmF5SWQsXG4gIEJhcmF5U3RhdGUsXG4gIFBhZGR5SWQsXG4gIFBhZGR5U3RhdGUsXG4gIFBvcHVwRXZlbnRJZCxcbiAgU2NyZWVuU3RhdGUsXG4gIFNpbXVsYXRpb25TbmFwc2hvdCxcbiAgU2x1aWNlSWQsXG4gIFNsdWljZVN0YXRlLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICBzdGF0ZUNoYW5nZWQ6IChzbmFwOiBTaW11bGF0aW9uU25hcHNob3QpID0+IHZvaWQ7XG4gIHNsdWljZVRvZ2dsZWQ6IChpZDogU2x1aWNlSWQsIG9wZW46IGJvb2xlYW4pID0+IHZvaWQ7XG4gIHBvcHVwVHJpZ2dlcmVkOiAoaWQ6IFBvcHVwRXZlbnRJZCkgPT4gdm9pZDtcbiAgaGFydmVzdENvbXBsZXRlZDogKGhhcnZlc3ROdW1iZXI6IG51bWJlciwgYm9udXM6IG51bWJlcikgPT4gdm9pZDtcbiAgbGV2ZWVCcmVhY2g6IChiYXJheUlkOiBCYXJheUlkKSA9PiB2b2lkO1xuICB3YXJuaW5nU3BsYXNoOiAoaW50ZW5zaXR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIGZlc3RpdmFsU3RhcnRlZDogKCkgPT4gdm9pZDtcbiAgdG9hc3Q6IChtZXNzYWdlOiBzdHJpbmcsIGtpbmQ6ICd3YXJuJyB8ICdnb29kJykgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIEh5ZHJhdWxpY1NpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIGRheSA9IDA7XG4gIHB1YmxpYyByZWFkb25seSBtYXhEYXlzID0gMTAwO1xuICBwdWJsaWMgaGFydmVzdHMgPSAwO1xuICBwdWJsaWMgcmVhZG9ubHkgdGFyZ2V0SGFydmVzdHMgPSAzO1xuICBwdWJsaWMgbGV2ZWVJbnRlZ3JpdHkgPSAzO1xuICBwdWJsaWMgcmVhZG9ubHkgbWF4TGV2ZWVJbnRlZ3JpdHkgPSAzO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgYmVzdFNjb3JlID0gMDtcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuICBwdWJsaWMgc3BlZWRNdWx0aXBsaWVyOiAxIHwgMiA9IDE7XG4gIHB1YmxpYyB0dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICBwdWJsaWMgdHV0b3JpYWxTdGVwID0gMDtcbiAgcHVibGljIGZlc3RpdmFsQWN0aXZlID0gZmFsc2U7XG4gIHB1YmxpYyB2aWN0b3J5ID0gZmFsc2U7XG4gIHB1YmxpYyBlbmRSZWFzb24gPSAnJztcblxuICBwdWJsaWMgaW5mbG93UmF0ZSA9IDI2O1xuICBwdWJsaWMgb3V0Zmxvd1JhdGUgPSAxNDtcbiAgcHVibGljIG5ldEZsb3dSYXRlID0gMTI7XG5cbiAgcHVibGljIHNsdWljZXM6IFJlY29yZDxTbHVpY2VJZCwgU2x1aWNlU3RhdGU+O1xuICBwdWJsaWMgYmFyYXlzOiBSZWNvcmQ8QmFyYXlJZCwgQmFyYXlTdGF0ZT47XG4gIHB1YmxpYyBwYWRkaWVzOiBSZWNvcmQ8UGFkZHlJZCwgUGFkZHlTdGF0ZT47XG5cbiAgcHJpdmF0ZSBzZWVuUG9wdXBzID0gbmV3IFNldDxQb3B1cEV2ZW50SWQ+KCk7XG4gIHByaXZhdGUgdHV0b3JpYWxDb21wbGV0ZWRPbmNlID0gZmFsc2U7XG4gIHByaXZhdGUgd2FybmluZ0F1ZGlvVGltZXIgPSAwO1xuICBwcml2YXRlIGZlc3RpdmFsVGltZXIgPSAwO1xuICBwcml2YXRlIGZlc3RpdmFsRW5kU2NoZWR1bGVkID0gZmFsc2U7XG4gIHByaXZhdGUgdGl0bGVQcmV2aWV3VGltZSA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnNsdWljZXMgPSB0aGlzLmNyZWF0ZUluaXRpYWxTbHVpY2VzKHRydWUpO1xuICAgIHRoaXMuYmFyYXlzID0gdGhpcy5jcmVhdGVJbml0aWFsQmFyYXlzKCk7XG4gICAgdGhpcy5wYWRkaWVzID0gdGhpcy5jcmVhdGVJbml0aWFsUGFkZGllcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU2x1aWNlcyhmb3JUaXRsZVByZXZpZXc6IGJvb2xlYW4pOiBSZWNvcmQ8U2x1aWNlSWQsIFNsdWljZVN0YXRlPiB7XG4gICAgcmV0dXJuIHtcbiAgICAgIFMxOiB7IGlkOiAnUzEnLCBuYW1lOiAnV2VzdCBJbnRha2UgU2x1aWNlJywgc2hvcnRMYWJlbDogJ1dlc3QgSW4nLCBvcGVuOiBmb3JUaXRsZVByZXZpZXcsIGZsb3dSYXRlOiAwIH0sXG4gICAgICBTMjogeyBpZDogJ1MyJywgbmFtZTogJ0Vhc3QgSW50YWtlIFNsdWljZScsIHNob3J0TGFiZWw6ICdFYXN0IEluJywgb3BlbjogdHJ1ZSwgZmxvd1JhdGU6IDAgfSxcbiAgICAgIFMzOiB7IGlkOiAnUzMnLCBuYW1lOiAnRW1lcmdlbmN5IFNwaWxsd2F5Jywgc2hvcnRMYWJlbDogJ1NwaWxsd2F5Jywgb3BlbjogZmFsc2UsIGZsb3dSYXRlOiAwIH0sXG4gICAgICBTNDogeyBpZDogJ1M0JywgbmFtZTogJ1dlc3QgSXJyaWdhdGlvbiBTbHVpY2UnLCBzaG9ydExhYmVsOiAnV2VzdCBQYWQnLCBvcGVuOiBmb3JUaXRsZVByZXZpZXcsIGZsb3dSYXRlOiAwIH0sXG4gICAgICBTNTogeyBpZDogJ1M1JywgbmFtZTogJ0NlbnRlciBDcm9zcy1DYW5hbCcsIHNob3J0TGFiZWw6ICdDZW50ZXInLCBvcGVuOiBmb3JUaXRsZVByZXZpZXcsIGZsb3dSYXRlOiAwIH0sXG4gICAgICBTNjogeyBpZDogJ1M2JywgbmFtZTogJ0Vhc3QgSXJyaWdhdGlvbiBTbHVpY2UnLCBzaG9ydExhYmVsOiAnRWFzdCBQYWQnLCBvcGVuOiB0cnVlLCBmbG93UmF0ZTogMCB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUluaXRpYWxCYXJheXMoKTogUmVjb3JkPEJhcmF5SWQsIEJhcmF5U3RhdGU+IHtcbiAgICByZXR1cm4ge1xuICAgICAgd2VzdDoge1xuICAgICAgICBpZDogJ3dlc3QnLFxuICAgICAgICBuYW1lOiAnV2VzdCBCYXJheScsXG4gICAgICAgIHZvbHVtZTogMzgwLFxuICAgICAgICBjYXBhY2l0eTogMTAwMCxcbiAgICAgICAgcGVyY2VudDogMzgsXG4gICAgICAgIGRlcHRoTWV0ZXJzOiAxLjcsXG4gICAgICAgIG92ZXJmbG93aW5nOiBmYWxzZSxcbiAgICAgICAgd2FybmluZzogZmFsc2UsXG4gICAgICAgIGJyZWFjaFN0cmVzczogMCxcbiAgICAgICAgYnJlYWNoQ29vbGRvd246IDAsXG4gICAgICB9LFxuICAgICAgZWFzdDoge1xuICAgICAgICBpZDogJ2Vhc3QnLFxuICAgICAgICBuYW1lOiAnRWFzdCBCYXJheScsXG4gICAgICAgIHZvbHVtZTogNDYwLFxuICAgICAgICBjYXBhY2l0eTogMTAwMCxcbiAgICAgICAgcGVyY2VudDogNDYsXG4gICAgICAgIGRlcHRoTWV0ZXJzOiAyLjEsXG4gICAgICAgIG92ZXJmbG93aW5nOiBmYWxzZSxcbiAgICAgICAgd2FybmluZzogZmFsc2UsXG4gICAgICAgIGJyZWFjaFN0cmVzczogMCxcbiAgICAgICAgYnJlYWNoQ29vbGRvd246IDAsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUluaXRpYWxQYWRkaWVzKCk6IFJlY29yZDxQYWRkeUlkLCBQYWRkeVN0YXRlPiB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHdlc3Q6IHsgaWQ6ICd3ZXN0JywgbmFtZTogJ1dlc3QgVGVycmFjZXMnLCBtb2lzdHVyZTogNDIsIGdyb3d0aDogOCwgc3RhdHVzOiAnaGVhbHRoeScgfSxcbiAgICAgIGNlbnRlcjogeyBpZDogJ2NlbnRlcicsIG5hbWU6ICdSb3lhbCBQYWRkaWVzJywgbW9pc3R1cmU6IDQ4LCBncm93dGg6IDEwLCBzdGF0dXM6ICdoZWFsdGh5JyB9LFxuICAgICAgZWFzdDogeyBpZDogJ2Vhc3QnLCBuYW1lOiAnRWFzdCBUZXJyYWNlcycsIG1vaXN0dXJlOiA1NCwgZ3Jvd3RoOiAxMiwgc3RhdHVzOiAnaGVhbHRoeScgfSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHNldEJlc3RTY29yZShiZXN0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoTnVtYmVyLmlzRmluaXRlKGJlc3QpICYmIGJlc3QgPiB0aGlzLmJlc3RTY29yZSkge1xuICAgICAgdGhpcy5iZXN0U2NvcmUgPSBNYXRoLmZsb29yKGJlc3QpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUoc2tpcFR1dG9yaWFsID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmRheSA9IDE7XG4gICAgdGhpcy5oYXJ2ZXN0cyA9IDA7XG4gICAgdGhpcy5sZXZlZUludGVncml0eSA9IHRoaXMubWF4TGV2ZWVJbnRlZ3JpdHk7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IDE7XG4gICAgdGhpcy5mZXN0aXZhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuZmVzdGl2YWxUaW1lciA9IDA7XG4gICAgdGhpcy5mZXN0aXZhbEVuZFNjaGVkdWxlZCA9IGZhbHNlO1xuICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgIHRoaXMuZW5kUmVhc29uID0gJyc7XG4gICAgdGhpcy53YXJuaW5nQXVkaW9UaW1lciA9IDA7XG4gICAgdGhpcy5zZWVuUG9wdXBzLmNsZWFyKCk7XG5cbiAgICBjb25zdCBydW5UdXRvcmlhbCA9ICFza2lwVHV0b3JpYWwgJiYgIXRoaXMudHV0b3JpYWxDb21wbGV0ZWRPbmNlO1xuICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBydW5UdXRvcmlhbDtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDA7XG5cbiAgICB0aGlzLnNsdWljZXMgPSB0aGlzLmNyZWF0ZUluaXRpYWxTbHVpY2VzKCFydW5UdXRvcmlhbCk7XG4gICAgdGhpcy5iYXJheXMgPSB0aGlzLmNyZWF0ZUluaXRpYWxCYXJheXMoKTtcbiAgICB0aGlzLnBhZGRpZXMgPSB0aGlzLmNyZWF0ZUluaXRpYWxQYWRkaWVzKCk7XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50dXRvcmlhbEFjdGl2ZSkgcmV0dXJuO1xuICAgIGNvbnN0IGN1cnJlbnQgPSBUVVRPUklBTF9TVEVQU1t0aGlzLnR1dG9yaWFsU3RlcF07XG4gICAgaWYgKGN1cnJlbnQ/LndhaXRGb3JTbHVpY2VPcGVuICYmICF0aGlzLnNsdWljZXNbY3VycmVudC53YWl0Rm9yU2x1aWNlT3Blbl0ub3Blbikge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnR1dG9yaWFsU3RlcCsrO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA+PSBUVVRPUklBTF9TVEVQUy5sZW5ndGgpIHtcbiAgICAgIHRoaXMuZmluaXNoVHV0b3JpYWwoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBza2lwVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsQWN0aXZlKSByZXR1cm47XG4gICAgLy8gT3BlbiBzZW5zaWJsZSBzdGFydGVyIGdhdGVzIHNvIHBsYXllciBiZWdpbnMgc21vb3RobHlcbiAgICB0aGlzLnNsdWljZXMuUzEub3BlbiA9IHRydWU7XG4gICAgdGhpcy5zbHVpY2VzLlMyLm9wZW4gPSB0cnVlO1xuICAgIHRoaXMuc2x1aWNlcy5TNC5vcGVuID0gdHJ1ZTtcbiAgICB0aGlzLnNsdWljZXMuUzUub3BlbiA9IHRydWU7XG4gICAgdGhpcy5zbHVpY2VzLlM2Lm9wZW4gPSB0cnVlO1xuICAgIHRoaXMuZmluaXNoVHV0b3JpYWwoKTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMudHV0b3JpYWxDb21wbGV0ZWRPbmNlID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1JveWFsIFllYXIgQmVnaW5zIFx1MjAxNCBCYWxhbmNlIE1vbnNvb24gJiBEcnkgU2Vhc29ucyEnLCAnZ29vZCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVTbHVpY2UoaWQ6IFNsdWljZUlkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBzbHVpY2UgPSB0aGlzLnNsdWljZXNbaWRdO1xuICAgIGlmICghc2x1aWNlKSByZXR1cm4gZmFsc2U7XG5cbiAgICBzbHVpY2Uub3BlbiA9ICFzbHVpY2Uub3BlbjtcbiAgICB0aGlzLmVtaXQoJ3NsdWljZVRvZ2dsZWQnLCBpZCwgc2x1aWNlLm9wZW4pO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxBY3RpdmUpIHtcbiAgICAgIGNvbnN0IHN0ZXBEZWYgPSBUVVRPUklBTF9TVEVQU1t0aGlzLnR1dG9yaWFsU3RlcF07XG4gICAgICBpZiAoc3RlcERlZj8ud2FpdEZvclNsdWljZU9wZW4gPT09IGlkICYmIHNsdWljZS5vcGVuKSB7XG4gICAgICAgIHRoaXMudHV0b3JpYWxTdGVwKys7XG4gICAgICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA+PSBUVVRPUklBTF9TVEVQUy5sZW5ndGgpIHtcbiAgICAgICAgICB0aGlzLmZpbmlzaFR1dG9yaWFsKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHNsdWljZS5vcGVuO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVTcGVlZCgpOiB2b2lkIHtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IHRoaXMuc3BlZWRNdWx0aXBsaWVyID09PSAxID8gMiA6IDE7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyUG9wdXBPbmNlKGlkOiBQb3B1cEV2ZW50SWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWVuUG9wdXBzLmhhcyhpZCkpIHJldHVybjtcbiAgICB0aGlzLnNlZW5Qb3B1cHMuYWRkKGlkKTtcbiAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdwb3B1cFRyaWdnZXJlZCcsIGlkKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgc3RlcChyYXdEdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihNYXRoLm1heChyYXdEdCwgMCksIDAuMSk7XG5cbiAgICAvLyBTZXJlbmUgbGl2ZSBiYWNrZHJvcCBhbmltYXRpb24gd2hpbGUgb24gVGl0bGUgc2NyZWVuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnRpdGxlUHJldmlld1RpbWUgKz0gZHQ7XG4gICAgICB0aGlzLmJhcmF5cy53ZXN0LnZvbHVtZSA9IDYyMCArIE1hdGguc2luKHRoaXMudGl0bGVQcmV2aWV3VGltZSAqIDAuNSkgKiAzNTtcbiAgICAgIHRoaXMuYmFyYXlzLmVhc3Qudm9sdW1lID0gNjgwICsgTWF0aC5jb3ModGhpcy50aXRsZVByZXZpZXdUaW1lICogMC40NSkgKiAzNTtcbiAgICAgIHRoaXMudXBkYXRlQmFyYXlEZXJpdmVkKHRoaXMuYmFyYXlzLndlc3QpO1xuICAgICAgdGhpcy51cGRhdGVCYXJheURlcml2ZWQodGhpcy5iYXJheXMuZWFzdCk7XG4gICAgICB0aGlzLnNsdWljZXMuUzEuZmxvd1JhdGUgPSAxNDtcbiAgICAgIHRoaXMuc2x1aWNlcy5TMi5mbG93UmF0ZSA9IDE0O1xuICAgICAgdGhpcy5zbHVpY2VzLlMzLmZsb3dSYXRlID0gMDtcbiAgICAgIHRoaXMuc2x1aWNlcy5TNC5mbG93UmF0ZSA9IDExO1xuICAgICAgdGhpcy5zbHVpY2VzLlM1LmZsb3dSYXRlID0gOTtcbiAgICAgIHRoaXMuc2x1aWNlcy5TNi5mbG93UmF0ZSA9IDExO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gRHVyaW5nIGludGVyYWN0aXZlIHR1dG9yaWFsLCBrZWVwIHdhdGVyIGZsb3dpbmcgZ2VudGx5IHdoZW4gZ2F0ZXMgYXJlIG9wZW5lZFxuICAgIC8vIHdpdGhvdXQgYWR2YW5jaW5nIHRoZSBkYXkgY2xvY2sgb3IgY2F1c2luZyBicmVhY2hlcy5cbiAgICBpZiAodGhpcy50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgdGhpcy5zdGVwSHlkcmF1bGljcyhkdCAqIDAuNywgdHJ1ZSk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc2ltRHQgPSBkdCAqIHRoaXMuc3BlZWRNdWx0aXBsaWVyO1xuXG4gICAgLy8gQ2VsZWJyYXRvcnkgV2F0ZXIgRmVzdGl2YWwgZmluYWxlXG4gICAgaWYgKHRoaXMuZmVzdGl2YWxBY3RpdmUpIHtcbiAgICAgIHRoaXMuc3RlcEh5ZHJhdWxpY3Moc2ltRHQgKiAwLjUsIHRydWUpO1xuICAgICAgdGhpcy5mZXN0aXZhbFRpbWVyICs9IGR0O1xuICAgICAgaWYgKHRoaXMuZmVzdGl2YWxUaW1lciA+PSA1LjUgJiYgIXRoaXMuZmVzdGl2YWxFbmRTY2hlZHVsZWQpIHtcbiAgICAgICAgdGhpcy5mZXN0aXZhbEVuZFNjaGVkdWxlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuZmluaXNoWWVhcih0cnVlLCAnVGhyZWUgaGFydmVzdHMgZGVsaXZlcmVkIGFuZCB0aGUgV2F0ZXIgRmVzdGl2YWwgUmVnYXR0YSBzaG9uZSBhY3Jvc3MgQW5na29yIScpO1xuICAgICAgfVxuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEFkdmFuY2UgQW5na29yIGFncmljdWx0dXJhbCBjYWxlbmRhciAoMTAwIGRheXMgfiA4MHMgYXQgMXgpXG4gICAgY29uc3QgcHJldlNlYXNvbiA9IGdldFNlYXNvbkZvckRheSh0aGlzLmRheSwgZmFsc2UpLmlkO1xuICAgIHRoaXMuZGF5ID0gTWF0aC5taW4odGhpcy5tYXhEYXlzLCB0aGlzLmRheSArIHNpbUR0ICogMS4yNSk7XG4gICAgY29uc3QgY3VycmVudFNlYXNvbiA9IGdldFNlYXNvbkZvckRheSh0aGlzLmRheSwgZmFsc2UpO1xuXG4gICAgaWYgKHByZXZTZWFzb24gIT09IGN1cnJlbnRTZWFzb24uaWQpIHtcbiAgICAgIGlmIChjdXJyZW50U2Vhc29uLmlkID09PSAnY2xvdWRidXJzdCcpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyUG9wdXBPbmNlKCdjbG91ZGJ1cnN0Jyk7XG4gICAgICB9IGVsc2UgaWYgKGN1cnJlbnRTZWFzb24uaWQgPT09ICdlYXJseV9kcnknKSB7XG4gICAgICAgIHRoaXMudHJpZ2dlclBvcHVwT25jZSgnZHJ5X3NlYXNvbicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3RlcEh5ZHJhdWxpY3Moc2ltRHQsIGZhbHNlKTtcblxuICAgIC8vIENoZWNrIHllYXIgY29tcGxldGlvblxuICAgIGlmICh0aGlzLmRheSA+PSB0aGlzLm1heERheXMgJiYgIXRoaXMuZmVzdGl2YWxBY3RpdmUpIHtcbiAgICAgIGNvbnN0IGJhcmF5SGVhbHRoeSA9IHRoaXMuYmFyYXlzLndlc3QucGVyY2VudCA+PSAyMCB8fCB0aGlzLmJhcmF5cy5lYXN0LnBlcmNlbnQgPj0gMjA7XG4gICAgICBpZiAodGhpcy5oYXJ2ZXN0cyA+PSB0aGlzLnRhcmdldEhhcnZlc3RzKSB7XG4gICAgICAgIHRoaXMuc3RhcnRXYXRlckZlc3RpdmFsKCk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuaGFydmVzdHMgPj0gMiAmJiBiYXJheUhlYWx0aHkpIHtcbiAgICAgICAgdGhpcy5maW5pc2hZZWFyKFxuICAgICAgICAgIHRydWUsXG4gICAgICAgICAgYFlvdSBjb21wbGV0ZWQgJHt0aGlzLmhhcnZlc3RzfSBvZiAzIGhhcnZlc3RzIGFuZCBrZXB0IEFuZ2tvciBmZWQgdGhyb3VnaCB0aGUgZHJ5IHNlYXNvbiEgQWltIGZvciAzIGhhcnZlc3RzIG5leHQgeWVhciB0byB1bmxvY2sgdGhlIFdhdGVyIEZlc3RpdmFsIFJlZ2F0dGEuYCxcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZmluaXNoWWVhcihcbiAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICBgVGhlIHllYXIgZW5kZWQgd2l0aCAke3RoaXMuaGFydmVzdHN9IG9mIDMgaGFydmVzdHMuIFN0b3JlIG1vcmUgbW9uc29vbiByYWluIGluIHRoZSBCYXJheXMgYW5kIHJhdGlvbiB3YXRlciBjYXJlZnVsbHkgZHVyaW5nIHRoZSBkcnkgc2Vhc29uIWAsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwSHlkcmF1bGljcyhkdDogbnVtYmVyLCBzYWZlTW9kZTogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHNlYXNvbiA9IGdldFNlYXNvbkZvckRheSh0aGlzLmRheSwgdGhpcy5mZXN0aXZhbEFjdGl2ZSk7XG4gICAgY29uc3QgdG90YWxJbmZsb3cgPSBzZWFzb24uaW5mbG93QmFzZTsgLy8gTC9zXG4gICAgdGhpcy5pbmZsb3dSYXRlID0gdG90YWxJbmZsb3c7XG5cbiAgICAvLyAxLiBEaXN0cmlidXRlIG5vcnRoZXJuIHJpdmVyIGluZmxvdyBhY3Jvc3Mgb3BlbiBpbnRha2Uvc3BpbGx3YXkgc2x1aWNlcyAoUzEsIFMyLCBTMylcbiAgICBjb25zdCBzMU9wZW4gPSB0aGlzLnNsdWljZXMuUzEub3BlbjtcbiAgICBjb25zdCBzMk9wZW4gPSB0aGlzLnNsdWljZXMuUzIub3BlbjtcbiAgICBjb25zdCBzM09wZW4gPSB0aGlzLnNsdWljZXMuUzMub3BlbjtcblxuICAgIGxldCBmbG93UzEgPSAwO1xuICAgIGxldCBmbG93UzIgPSAwO1xuICAgIGxldCBmbG93UzMgPSAwO1xuXG4gICAgLy8gU3BpbGx3YXkgUzMgaGFzIHN0cm9uZyBncmF2aXR5IHJlbGllZiBjYXBhY2l0eSAodXAgdG8gNDYgTC9zKVxuICAgIGlmIChzM09wZW4pIHtcbiAgICAgIGNvbnN0IGludGFrZVNoYXJlID0gKHMxT3BlbiA/IDEgOiAwKSArIChzMk9wZW4gPyAxIDogMCk7XG4gICAgICBpZiAoaW50YWtlU2hhcmUgPT09IDApIHtcbiAgICAgICAgZmxvd1MzID0gdG90YWxJbmZsb3c7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBEaXZlcnRzIH41NSUgb2YgaW5jb21pbmcgc3VyZ2UgcGx1cyByZWxpZXZlcyBleGNlc3MgcHJlc3N1cmVcbiAgICAgICAgZmxvd1MzID0gTWF0aC5taW4oNDYsIHRvdGFsSW5mbG93ICogMC41OCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgcmVtYWluaW5nSW5mbG93ID0gTWF0aC5tYXgoMCwgdG90YWxJbmZsb3cgLSBmbG93UzMpO1xuICAgIGlmIChzMU9wZW4gJiYgczJPcGVuKSB7XG4gICAgICAvLyBTbGlnaHRseSBmYXZvcnMgd2hpY2hldmVyIGJhcmF5IGhhcyBsb3dlciB3YXRlciBsZXZlbCAoZ3Jhdml0eSBoZWFkKVxuICAgICAgY29uc3QgZGlmZiA9ICh0aGlzLmJhcmF5cy5lYXN0LnZvbHVtZSAtIHRoaXMuYmFyYXlzLndlc3Qudm9sdW1lKSAvIDEwMDA7XG4gICAgICBjb25zdCB3ZXN0U2hhcmUgPSBNYXRoLm1pbigwLjY1LCBNYXRoLm1heCgwLjM1LCAwLjUgKyBkaWZmICogMC4yNSkpO1xuICAgICAgZmxvd1MxID0gcmVtYWluaW5nSW5mbG93ICogd2VzdFNoYXJlO1xuICAgICAgZmxvd1MyID0gcmVtYWluaW5nSW5mbG93ICogKDEgLSB3ZXN0U2hhcmUpO1xuICAgIH0gZWxzZSBpZiAoczFPcGVuKSB7XG4gICAgICBmbG93UzEgPSByZW1haW5pbmdJbmZsb3c7XG4gICAgfSBlbHNlIGlmIChzMk9wZW4pIHtcbiAgICAgIGZsb3dTMiA9IHJlbWFpbmluZ0luZmxvdztcbiAgICB9IGVsc2UgaWYgKCFzM09wZW4pIHtcbiAgICAgIC8vIEFsbCBub3J0aGVybiBnYXRlcyBjbG9zZWQ6IGJhY2stcHJlc3N1cmUgc3BpbGxzIGV2ZW5seSBvdmVyIGludGFrZSB3ZWlycyBhdCByZWR1Y2VkIHJhdGVcbiAgICAgIGZsb3dTMSA9IHRvdGFsSW5mbG93ICogMC4zNTtcbiAgICAgIGZsb3dTMiA9IHRvdGFsSW5mbG93ICogMC4zNTtcbiAgICB9XG5cbiAgICAvLyBTcGlsbHdheSBTMyBhbHNvIGRyYWlucyBvdmVyZnVsbCBiYXJheXMgc2xpZ2h0bHkgd2hlbiBvcGVuXG4gICAgbGV0IHNwaWxsd2F5QmFyYXlEcmFpbldlc3QgPSAwO1xuICAgIGxldCBzcGlsbHdheUJhcmF5RHJhaW5FYXN0ID0gMDtcbiAgICBpZiAoczNPcGVuKSB7XG4gICAgICBpZiAodGhpcy5iYXJheXMud2VzdC52b2x1bWUgPiA1NTApIHNwaWxsd2F5QmFyYXlEcmFpbldlc3QgPSAxNDtcbiAgICAgIGlmICh0aGlzLmJhcmF5cy5lYXN0LnZvbHVtZSA+IDU1MCkgc3BpbGx3YXlCYXJheURyYWluRWFzdCA9IDE0O1xuICAgICAgZmxvd1MzICs9IHNwaWxsd2F5QmFyYXlEcmFpbldlc3QgKyBzcGlsbHdheUJhcmF5RHJhaW5FYXN0O1xuICAgIH1cblxuICAgIHRoaXMuc2x1aWNlcy5TMS5mbG93UmF0ZSA9IGZsb3dTMTtcbiAgICB0aGlzLnNsdWljZXMuUzIuZmxvd1JhdGUgPSBmbG93UzI7XG4gICAgdGhpcy5zbHVpY2VzLlMzLmZsb3dSYXRlID0gZmxvd1MzO1xuXG4gICAgLy8gMi4gQmFyYXkgb3V0Zmxvd3MgdG8gUmljZSBQYWRkaWVzIChTNCwgUzUsIFM2KVxuICAgIGNvbnN0IHdlc3RIYXNXYXRlciA9IHRoaXMuYmFyYXlzLndlc3Qudm9sdW1lID4gMTU7XG4gICAgY29uc3QgZWFzdEhhc1dhdGVyID0gdGhpcy5iYXJheXMuZWFzdC52b2x1bWUgPiAxNTtcblxuICAgIGNvbnN0IGZsb3dTNCA9IHRoaXMuc2x1aWNlcy5TNC5vcGVuICYmIHdlc3RIYXNXYXRlciA/IDE1IDogMDtcbiAgICBjb25zdCBmbG93UzYgPSB0aGlzLnNsdWljZXMuUzYub3BlbiAmJiBlYXN0SGFzV2F0ZXIgPyAxNSA6IDA7XG5cbiAgICAvLyBTNSBkcmF3cyBmcm9tIHdoaWNoZXZlciBiYXJheShzKSBoYXZlIHdhdGVyIGFuZCBhbHNvIGVxdWFsaXplcyBiZXR3ZWVuIHRoZW1cbiAgICBsZXQgZmxvd1M1RnJvbVdlc3QgPSAwO1xuICAgIGxldCBmbG93UzVGcm9tRWFzdCA9IDA7XG4gICAgbGV0IGZsb3dTNVRvdGFsID0gMDtcbiAgICBpZiAodGhpcy5zbHVpY2VzLlM1Lm9wZW4pIHtcbiAgICAgIGlmICh3ZXN0SGFzV2F0ZXIgJiYgZWFzdEhhc1dhdGVyKSB7XG4gICAgICAgIGZsb3dTNUZyb21XZXN0ID0gODtcbiAgICAgICAgZmxvd1M1RnJvbUVhc3QgPSA4O1xuICAgICAgICBmbG93UzVUb3RhbCA9IDE2O1xuICAgICAgICAvLyBFcXVhbGl6ZSB0cmFuc2ZlciBiZXR3ZWVuIFdlc3QgJiBFYXN0IGJhcmF5c1xuICAgICAgICBjb25zdCBlcXVhbGl6ZSA9ICh0aGlzLmJhcmF5cy53ZXN0LnZvbHVtZSAtIHRoaXMuYmFyYXlzLmVhc3Qudm9sdW1lKSAqIDAuMDggKiBkdDtcbiAgICAgICAgdGhpcy5iYXJheXMud2VzdC52b2x1bWUgLT0gZXF1YWxpemU7XG4gICAgICAgIHRoaXMuYmFyYXlzLmVhc3Qudm9sdW1lICs9IGVxdWFsaXplO1xuICAgICAgfSBlbHNlIGlmICh3ZXN0SGFzV2F0ZXIpIHtcbiAgICAgICAgZmxvd1M1RnJvbVdlc3QgPSAxNDtcbiAgICAgICAgZmxvd1M1VG90YWwgPSAxNDtcbiAgICAgIH0gZWxzZSBpZiAoZWFzdEhhc1dhdGVyKSB7XG4gICAgICAgIGZsb3dTNUZyb21FYXN0ID0gMTQ7XG4gICAgICAgIGZsb3dTNVRvdGFsID0gMTQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zbHVpY2VzLlM0LmZsb3dSYXRlID0gZmxvd1M0O1xuICAgIHRoaXMuc2x1aWNlcy5TNS5mbG93UmF0ZSA9IGZsb3dTNVRvdGFsO1xuICAgIHRoaXMuc2x1aWNlcy5TNi5mbG93UmF0ZSA9IGZsb3dTNjtcblxuICAgIC8vIDMuIEV2YXBvcmF0aW9uICYgQmFyYXkgdm9sdW1lIGludGVncmF0aW9uXG4gICAgY29uc3QgZXZhcFBlckJhcmF5ID0gMi42ICogc2Vhc29uLmV2YXBNdWx0aXBsaWVyO1xuICAgIGNvbnN0IHdlc3REZWx0YSA9IChmbG93UzEgLSBmbG93UzQgLSBmbG93UzVGcm9tV2VzdCAtIHNwaWxsd2F5QmFyYXlEcmFpbldlc3QgLSBldmFwUGVyQmFyYXkpICogZHQgKiAxLjQ1O1xuICAgIGNvbnN0IGVhc3REZWx0YSA9IChmbG93UzIgLSBmbG93UzYgLSBmbG93UzVGcm9tRWFzdCAtIHNwaWxsd2F5QmFyYXlEcmFpbkVhc3QgLSBldmFwUGVyQmFyYXkpICogZHQgKiAxLjQ1O1xuXG4gICAgdGhpcy5iYXJheXMud2VzdC52b2x1bWUgPSBNYXRoLm1heCgwLCBNYXRoLm1pbih0aGlzLmJhcmF5cy53ZXN0LmNhcGFjaXR5ICsgMjAsIHRoaXMuYmFyYXlzLndlc3Qudm9sdW1lICsgd2VzdERlbHRhKSk7XG4gICAgdGhpcy5iYXJheXMuZWFzdC52b2x1bWUgPSBNYXRoLm1heCgwLCBNYXRoLm1pbih0aGlzLmJhcmF5cy5lYXN0LmNhcGFjaXR5ICsgMjAsIHRoaXMuYmFyYXlzLmVhc3Qudm9sdW1lICsgZWFzdERlbHRhKSk7XG5cbiAgICB0aGlzLm91dGZsb3dSYXRlID0gZmxvd1MzICsgZmxvd1M0ICsgZmxvd1M1VG90YWwgKyBmbG93UzYgKyBldmFwUGVyQmFyYXkgKiAyO1xuICAgIHRoaXMubmV0Rmxvd1JhdGUgPSB0aGlzLmluZmxvd1JhdGUgLSB0aGlzLm91dGZsb3dSYXRlO1xuXG4gICAgLy8gNC4gQ2hlY2sgTGV2ZWUgT3ZlcmZpbGwgJiBCcmVhY2ggU3RyZXNzXG4gICAgbGV0IG1heFdhcm5pbmdMZXZlbCA9IDA7XG4gICAgZm9yIChjb25zdCBpZCBvZiBbJ3dlc3QnLCAnZWFzdCddIGFzIEJhcmF5SWRbXSkge1xuICAgICAgY29uc3QgYiA9IHRoaXMuYmFyYXlzW2lkXTtcbiAgICAgIGlmIChiLmJyZWFjaENvb2xkb3duID4gMCkge1xuICAgICAgICBiLmJyZWFjaENvb2xkb3duID0gTWF0aC5tYXgoMCwgYi5icmVhY2hDb29sZG93biAtIGR0KTtcbiAgICAgIH1cbiAgICAgIHRoaXMudXBkYXRlQmFyYXlEZXJpdmVkKGIpO1xuXG4gICAgICBpZiAoIXNhZmVNb2RlICYmIGIucGVyY2VudCA+PSA4NSkge1xuICAgICAgICBtYXhXYXJuaW5nTGV2ZWwgPSBNYXRoLm1heChtYXhXYXJuaW5nTGV2ZWwsIChiLnBlcmNlbnQgLSA4NSkgLyAxNSk7XG4gICAgICAgIHRoaXMudHJpZ2dlclBvcHVwT25jZSgnbGV2ZWVfd2FybmluZycpO1xuICAgICAgfVxuXG4gICAgICBpZiAoIXNhZmVNb2RlICYmIGIub3ZlcmZsb3dpbmcgJiYgYi5icmVhY2hDb29sZG93biA8PSAwKSB7XG4gICAgICAgIGIuYnJlYWNoU3RyZXNzID0gTWF0aC5taW4oMTAwLCBiLmJyZWFjaFN0cmVzcyArIGR0ICogMjApO1xuICAgICAgICBpZiAoYi5icmVhY2hTdHJlc3MgPj0gMTAwKSB7XG4gICAgICAgICAgdGhpcy5oYW5kbGVMZXZlZUJyZWFjaChiKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYi5icmVhY2hTdHJlc3MgPSBNYXRoLm1heCgwLCBiLmJyZWFjaFN0cmVzcyAtIGR0ICogMjQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBlcmlvZGljIHJpc2luZyBzcGxhc2ggc291bmQgd2hlbiBhbnkgYmFyYXkgaXMgaW4gd2FybmluZyB6b25lXG4gICAgaWYgKG1heFdhcm5pbmdMZXZlbCA+IDAgJiYgIXNhZmVNb2RlKSB7XG4gICAgICB0aGlzLndhcm5pbmdBdWRpb1RpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMud2FybmluZ0F1ZGlvVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLndhcm5pbmdBdWRpb1RpbWVyID0gTWF0aC5tYXgoMC44LCAxLjggLSBtYXhXYXJuaW5nTGV2ZWwgKiAwLjkpO1xuICAgICAgICB0aGlzLmVtaXQoJ3dhcm5pbmdTcGxhc2gnLCBtYXhXYXJuaW5nTGV2ZWwpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLndhcm5pbmdBdWRpb1RpbWVyID0gMC4yO1xuICAgIH1cblxuICAgIC8vIDUuIFVwZGF0ZSBSaWNlIFBhZGR5IE1vaXN0dXJlICYgQ3JvcCBHcm93dGhcbiAgICBjb25zdCBwYWRkeUZsb3dzOiBSZWNvcmQ8UGFkZHlJZCwgbnVtYmVyPiA9IHtcbiAgICAgIHdlc3Q6IGZsb3dTNCxcbiAgICAgIGNlbnRlcjogZmxvd1M1VG90YWwsXG4gICAgICBlYXN0OiBmbG93UzYsXG4gICAgfTtcblxuICAgIGNvbnN0IG1vaXN0dXJlRHJhaW4gPSA0LjIgKiBzZWFzb24uZXZhcE11bHRpcGxpZXI7XG4gICAgbGV0IGdyb3d0aFN1bSA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHBpZCBvZiBbJ3dlc3QnLCAnY2VudGVyJywgJ2Vhc3QnXSBhcyBQYWRkeUlkW10pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBhZGRpZXNbcGlkXTtcbiAgICAgIGNvbnN0IGluZmxvdyA9IHBhZGR5Rmxvd3NbcGlkXSAqIDAuNjI7XG4gICAgICBwLm1vaXN0dXJlID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBwLm1vaXN0dXJlICsgKGluZmxvdyAtIG1vaXN0dXJlRHJhaW4pICogZHQpKTtcblxuICAgICAgaWYgKCFzYWZlTW9kZSkge1xuICAgICAgICBpZiAocC5tb2lzdHVyZSA+PSAzMCAmJiBwLm1vaXN0dXJlIDw9IDkyKSB7XG4gICAgICAgICAgLy8gTHVzaCBvcHRpbWFsIGVtZXJhbGQgem9uZSFcbiAgICAgICAgICBwLmdyb3d0aCA9IE1hdGgubWluKDEwMCwgcC5ncm93dGggKyBkdCAqIDQuOSk7XG4gICAgICAgICAgcC5zdGF0dXMgPSBwLmdyb3d0aCA+PSA3OCA/ICdyaXBlJyA6ICdoZWFsdGh5JztcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IGR0ICogMi4yO1xuICAgICAgICB9IGVsc2UgaWYgKHAubW9pc3R1cmUgPiA5Mikge1xuICAgICAgICAgIC8vIFNsaWdodGx5IHdhdGVybG9nZ2VkXG4gICAgICAgICAgcC5ncm93dGggPSBNYXRoLm1pbigxMDAsIHAuZ3Jvd3RoICsgZHQgKiAyLjQpO1xuICAgICAgICAgIHAuc3RhdHVzID0gJ2Zsb29kZWQnO1xuICAgICAgICB9IGVsc2UgaWYgKHAubW9pc3R1cmUgPj0gMTgpIHtcbiAgICAgICAgICAvLyBHZXR0aW5nIGRyeVxuICAgICAgICAgIHAuZ3Jvd3RoID0gTWF0aC5taW4oMTAwLCBwLmdyb3d0aCArIGR0ICogMS40KTtcbiAgICAgICAgICBwLnN0YXR1cyA9ICdoZWFsdGh5JztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBQYXJjaGVkXG4gICAgICAgICAgcC5zdGF0dXMgPSAncGFyY2hlZCc7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHAuc3RhdHVzID0gcC5tb2lzdHVyZSA8IDIyID8gJ3BhcmNoZWQnIDogcC5ncm93dGggPj0gNzggPyAncmlwZScgOiAnaGVhbHRoeSc7XG4gICAgICB9XG5cbiAgICAgIGdyb3d0aFN1bSArPSBwLmdyb3d0aDtcbiAgICB9XG5cbiAgICBjb25zdCBhdmdHcm93dGggPSBncm93dGhTdW0gLyAzO1xuICAgIGlmICghc2FmZU1vZGUgJiYgYXZnR3Jvd3RoID49IDEwMCAmJiB0aGlzLmhhcnZlc3RzIDwgdGhpcy50YXJnZXRIYXJ2ZXN0cykge1xuICAgICAgdGhpcy5jb21wbGV0ZUhhcnZlc3QoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUJhcmF5RGVyaXZlZChiOiBCYXJheVN0YXRlKTogdm9pZCB7XG4gICAgYi5wZXJjZW50ID0gTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKChiLnZvbHVtZSAvIGIuY2FwYWNpdHkpICogMTAwKSk7XG4gICAgYi5kZXB0aE1ldGVycyA9IE1hdGgucm91bmQoKGIucGVyY2VudCAvIDEwMCkgKiA0LjUgKiAxMCkgLyAxMDtcbiAgICBiLndhcm5pbmcgPSBiLnBlcmNlbnQgPj0gODU7XG4gICAgYi5vdmVyZmxvd2luZyA9IGIudm9sdW1lID49IGIuY2FwYWNpdHkgKiAwLjk4NTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlTGV2ZWVCcmVhY2goYjogQmFyYXlTdGF0ZSk6IHZvaWQge1xuICAgIGIuYnJlYWNoU3RyZXNzID0gMDtcbiAgICBiLmJyZWFjaENvb2xkb3duID0gNS4wO1xuICAgIGIudm9sdW1lID0gTWF0aC5tYXgoMjUwLCBiLnZvbHVtZSAtIDI4MCk7XG4gICAgdGhpcy51cGRhdGVCYXJheURlcml2ZWQoYik7XG4gICAgdGhpcy5sZXZlZUludGVncml0eSA9IE1hdGgubWF4KDAsIHRoaXMubGV2ZWVJbnRlZ3JpdHkgLSAxKTtcblxuICAgIC8vIE5lYXJieSBwYWRkeSBzdWZmZXJzIGZsb29kIHNldGJhY2tcbiAgICBjb25zdCB0YXJnZXRQYWRkeSA9IGIuaWQgPT09ICd3ZXN0JyA/IHRoaXMucGFkZGllcy53ZXN0IDogdGhpcy5wYWRkaWVzLmVhc3Q7XG4gICAgdGFyZ2V0UGFkZHkuZ3Jvd3RoID0gTWF0aC5tYXgoMCwgdGFyZ2V0UGFkZHkuZ3Jvd3RoIC0gMTgpO1xuXG4gICAgdGhpcy5lbWl0KCdsZXZlZUJyZWFjaCcsIGIuaWQpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtiLm5hbWV9IExldmVlIEJyZWFjaGVkISBPcGVuIFNwaWxsd2F5IFMzIHRvIHJlbGlldmUgcHJlc3N1cmUhYCwgJ3dhcm4nKTtcblxuICAgIGlmICh0aGlzLmxldmVlSW50ZWdyaXR5IDw9IDApIHtcbiAgICAgIHRoaXMuZmluaXNoWWVhcihcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdUaHJlZSBsZXZlZSBicmVhY2hlcyBvdmVyd2hlbG1lZCBBbmdrb3JcdTIwMTlzIHN0b25lIGVtYmFua21lbnRzLiBOZXh0IHRpbWUsIG9wZW4gRW1lcmdlbmN5IFNwaWxsd2F5IFMzIHdoZW5ldmVyIGEgQmFyYXkgcmlzZXMgYWJvdmUgODUlIScsXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRyaWdnZXJQb3B1cE9uY2UoJ2JyZWFjaF9yZWNvdmVyeScpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY29tcGxldGVIYXJ2ZXN0KCk6IHZvaWQge1xuICAgIHRoaXMuaGFydmVzdHMrKztcbiAgICBjb25zdCBib251cyA9IDUwMCArIHRoaXMubGV2ZWVJbnRlZ3JpdHkgKiAxMDA7XG4gICAgdGhpcy5zY29yZSArPSBib251cztcblxuICAgIC8vIFJlc2V0IGNyb3AgZ3Jvd3RoIGZvciBuZXh0IHBsYW50aW5nIGN5Y2xlXG4gICAgZm9yIChjb25zdCBwaWQgb2YgWyd3ZXN0JywgJ2NlbnRlcicsICdlYXN0J10gYXMgUGFkZHlJZFtdKSB7XG4gICAgICB0aGlzLnBhZGRpZXNbcGlkXS5ncm93dGggPSAwO1xuICAgICAgdGhpcy5wYWRkaWVzW3BpZF0uc3RhdHVzID0gdGhpcy5wYWRkaWVzW3BpZF0ubW9pc3R1cmUgPCAyMiA/ICdwYXJjaGVkJyA6ICdoZWFsdGh5JztcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ2hhcnZlc3RDb21wbGV0ZWQnLCB0aGlzLmhhcnZlc3RzLCBib251cyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBSaWNlIEhhcnZlc3QgJHt0aGlzLmhhcnZlc3RzfSBvZiAzIENvbXBsZXRlISAoKyR7Ym9udXN9IFJveWFsIFNjb3JlKWAsICdnb29kJyk7XG5cbiAgICBpZiAodGhpcy5oYXJ2ZXN0cyA9PT0gMSkge1xuICAgICAgdGhpcy50cmlnZ2VyUG9wdXBPbmNlKCdoYXJ2ZXN0XzEnKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuaGFydmVzdHMgPj0gdGhpcy50YXJnZXRIYXJ2ZXN0cykge1xuICAgICAgdGhpcy5zdGFydFdhdGVyRmVzdGl2YWwoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0V2F0ZXJGZXN0aXZhbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5mZXN0aXZhbEFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMuZmVzdGl2YWxBY3RpdmUgPSB0cnVlO1xuICAgIHRoaXMuZmVzdGl2YWxUaW1lciA9IDA7XG4gICAgLy8gRW5zdXJlIGJhcmF5cyBsb29rIGdsZWFtaW5nICYgZmVzdGl2ZSBmb3IgdGhlIHJlZ2F0dGFcbiAgICB0aGlzLmJhcmF5cy53ZXN0LnZvbHVtZSA9IE1hdGgubWF4KHRoaXMuYmFyYXlzLndlc3Qudm9sdW1lLCA2ODApO1xuICAgIHRoaXMuYmFyYXlzLmVhc3Qudm9sdW1lID0gTWF0aC5tYXgodGhpcy5iYXJheXMuZWFzdC52b2x1bWUsIDY4MCk7XG4gICAgdGhpcy51cGRhdGVCYXJheURlcml2ZWQodGhpcy5iYXJheXMud2VzdCk7XG4gICAgdGhpcy51cGRhdGVCYXJheURlcml2ZWQodGhpcy5iYXJheXMuZWFzdCk7XG4gICAgdGhpcy5zY29yZSArPSAxMDAwO1xuICAgIGlmICh0aGlzLnNjb3JlID4gdGhpcy5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuYmVzdFNjb3JlID0gTWF0aC5mbG9vcih0aGlzLnNjb3JlKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdmZXN0aXZhbFN0YXJ0ZWQnKTtcbiAgICB0aGlzLnRyaWdnZXJQb3B1cE9uY2UoJ3dhdGVyX2Zlc3RpdmFsJyk7XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaFllYXIodmljdG9yeTogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy52aWN0b3J5ID0gdmljdG9yeTtcbiAgICB0aGlzLmVuZFJlYXNvbiA9IHJlYXNvbjtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIGlmICh0aGlzLnNjb3JlID4gdGhpcy5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuYmVzdFNjb3JlID0gTWF0aC5mbG9vcih0aGlzLnNjb3JlKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IFNpbXVsYXRpb25TbmFwc2hvdCB7XG4gICAgY29uc3QgYXZnR3Jvd3RoID0gTWF0aC5yb3VuZChcbiAgICAgICh0aGlzLnBhZGRpZXMud2VzdC5ncm93dGggKyB0aGlzLnBhZGRpZXMuY2VudGVyLmdyb3d0aCArIHRoaXMucGFkZGllcy5lYXN0Lmdyb3d0aCkgLyAzLFxuICAgICk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBkYXk6IE1hdGguZmxvb3IodGhpcy5kYXkpLFxuICAgICAgbWF4RGF5czogdGhpcy5tYXhEYXlzLFxuICAgICAgc2Vhc29uOiBnZXRTZWFzb25Gb3JEYXkodGhpcy5kYXksIHRoaXMuZmVzdGl2YWxBY3RpdmUpLFxuICAgICAgaW5mbG93UmF0ZTogTWF0aC5yb3VuZCh0aGlzLmluZmxvd1JhdGUpLFxuICAgICAgb3V0Zmxvd1JhdGU6IE1hdGgucm91bmQodGhpcy5vdXRmbG93UmF0ZSksXG4gICAgICBuZXRGbG93UmF0ZTogTWF0aC5yb3VuZCh0aGlzLm5ldEZsb3dSYXRlKSxcbiAgICAgIGhhcnZlc3RzOiB0aGlzLmhhcnZlc3RzLFxuICAgICAgdGFyZ2V0SGFydmVzdHM6IHRoaXMudGFyZ2V0SGFydmVzdHMsXG4gICAgICBoYXJ2ZXN0UHJvZ3Jlc3M6IGF2Z0dyb3d0aCxcbiAgICAgIGxldmVlSW50ZWdyaXR5OiB0aGlzLmxldmVlSW50ZWdyaXR5LFxuICAgICAgbWF4TGV2ZWVJbnRlZ3JpdHk6IHRoaXMubWF4TGV2ZWVJbnRlZ3JpdHksXG4gICAgICBzY29yZTogTWF0aC5mbG9vcih0aGlzLnNjb3JlKSxcbiAgICAgIGJlc3RTY29yZTogTWF0aC5mbG9vcih0aGlzLmJlc3RTY29yZSksXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgc3BlZWRNdWx0aXBsaWVyOiB0aGlzLnNwZWVkTXVsdGlwbGllcixcbiAgICAgIHR1dG9yaWFsQWN0aXZlOiB0aGlzLnR1dG9yaWFsQWN0aXZlLFxuICAgICAgdHV0b3JpYWxTdGVwOiB0aGlzLnR1dG9yaWFsU3RlcCxcbiAgICAgIGZlc3RpdmFsQWN0aXZlOiB0aGlzLmZlc3RpdmFsQWN0aXZlLFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgZW5kUmVhc29uOiB0aGlzLmVuZFJlYXNvbixcbiAgICAgIHNsdWljZXM6IHtcbiAgICAgICAgUzE6IHsgLi4udGhpcy5zbHVpY2VzLlMxIH0sXG4gICAgICAgIFMyOiB7IC4uLnRoaXMuc2x1aWNlcy5TMiB9LFxuICAgICAgICBTMzogeyAuLi50aGlzLnNsdWljZXMuUzMgfSxcbiAgICAgICAgUzQ6IHsgLi4udGhpcy5zbHVpY2VzLlM0IH0sXG4gICAgICAgIFM1OiB7IC4uLnRoaXMuc2x1aWNlcy5TNSB9LFxuICAgICAgICBTNjogeyAuLi50aGlzLnNsdWljZXMuUzYgfSxcbiAgICAgIH0sXG4gICAgICBiYXJheXM6IHtcbiAgICAgICAgd2VzdDogeyAuLi50aGlzLmJhcmF5cy53ZXN0IH0sXG4gICAgICAgIGVhc3Q6IHsgLi4udGhpcy5iYXJheXMuZWFzdCB9LFxuICAgICAgfSxcbiAgICAgIHBhZGRpZXM6IHtcbiAgICAgICAgd2VzdDogeyAuLi50aGlzLnBhZGRpZXMud2VzdCB9LFxuICAgICAgICBjZW50ZXI6IHsgLi4udGhpcy5wYWRkaWVzLmNlbnRlciB9LFxuICAgICAgICBlYXN0OiB7IC4uLnRoaXMucGFkZGllcy5lYXN0IH0sXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsaUJBQzNELENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRSxHQUFJLFNBQVEsUUFBUSxHQUFHLEVBQUUsS0FBSyxRQUFRO0FBQUEsWUFDaEUsU0FBUSxRQUFRLEdBQUcsSUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEdBQUcsUUFBUTtBQUUzRCxlQUFPO0FBQUEsTUFDVDtBQVNBLGVBQVMsV0FBVyxTQUFTLEtBQUs7QUFDaEMsWUFBSSxFQUFFLFFBQVEsaUJBQWlCLEVBQUcsU0FBUSxVQUFVLElBQUksT0FBTztBQUFBLFlBQzFELFFBQU8sUUFBUSxRQUFRLEdBQUc7QUFBQSxNQUNqQztBQVNBLGVBQVNBLGdCQUFlO0FBQ3RCLGFBQUssVUFBVSxJQUFJLE9BQU87QUFDMUIsYUFBSyxlQUFlO0FBQUEsTUFDdEI7QUFTQSxNQUFBQSxjQUFhLFVBQVUsYUFBYSxTQUFTLGFBQWE7QUFDeEQsWUFBSSxRQUFRLENBQUMsR0FDVCxRQUNBO0FBRUosWUFBSSxLQUFLLGlCQUFpQixFQUFHLFFBQU87QUFFcEMsYUFBSyxRQUFTLFNBQVMsS0FBSyxTQUFVO0FBQ3BDLGNBQUksSUFBSSxLQUFLLFFBQVEsSUFBSSxFQUFHLE9BQU0sS0FBSyxTQUFTLEtBQUssTUFBTSxDQUFDLElBQUksSUFBSTtBQUFBLFFBQ3RFO0FBRUEsWUFBSSxPQUFPLHVCQUF1QjtBQUNoQyxpQkFBTyxNQUFNLE9BQU8sT0FBTyxzQkFBc0IsTUFBTSxDQUFDO0FBQUEsUUFDMUQ7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVNBLE1BQUFBLGNBQWEsVUFBVSxZQUFZLFNBQVMsVUFBVSxPQUFPO0FBQzNELFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUSxPQUNoQyxXQUFXLEtBQUssUUFBUSxHQUFHO0FBRS9CLFlBQUksQ0FBQyxTQUFVLFFBQU8sQ0FBQztBQUN2QixZQUFJLFNBQVMsR0FBSSxRQUFPLENBQUMsU0FBUyxFQUFFO0FBRXBDLGlCQUFTLElBQUksR0FBRyxJQUFJLFNBQVMsUUFBUSxLQUFLLElBQUksTUFBTSxDQUFDLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDbEUsYUFBRyxDQUFDLElBQUksU0FBUyxDQUFDLEVBQUU7QUFBQSxRQUN0QjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLGdCQUFnQixTQUFTLGNBQWMsT0FBTztBQUNuRSxZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVEsT0FDaEMsWUFBWSxLQUFLLFFBQVEsR0FBRztBQUVoQyxZQUFJLENBQUMsVUFBVyxRQUFPO0FBQ3ZCLFlBQUksVUFBVSxHQUFJLFFBQU87QUFDekIsZUFBTyxVQUFVO0FBQUEsTUFDbkI7QUFTQSxNQUFBQSxjQUFhLFVBQVUsT0FBTyxTQUFTLEtBQUssT0FBTyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7QUFDckUsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxLQUFLLFFBQVEsR0FBRyxFQUFHLFFBQU87QUFFL0IsWUFBSSxZQUFZLEtBQUssUUFBUSxHQUFHLEdBQzVCLE1BQU0sVUFBVSxRQUNoQixNQUNBO0FBRUosWUFBSSxVQUFVLElBQUk7QUFDaEIsY0FBSSxVQUFVLEtBQU0sTUFBSyxlQUFlLE9BQU8sVUFBVSxJQUFJLFFBQVcsSUFBSTtBQUU1RSxrQkFBUSxLQUFLO0FBQUEsWUFDWCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxPQUFPLEdBQUc7QUFBQSxZQUNyRCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLEVBQUUsR0FBRztBQUFBLFlBQ3pELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxFQUFFLEdBQUc7QUFBQSxZQUM3RCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxZQUNqRSxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQ3JFLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxVQUMzRTtBQUVBLGVBQUssSUFBSSxHQUFHLE9BQU8sSUFBSSxNQUFNLE1BQUssQ0FBQyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQ2xELGlCQUFLLElBQUksQ0FBQyxJQUFJLFVBQVUsQ0FBQztBQUFBLFVBQzNCO0FBRUEsb0JBQVUsR0FBRyxNQUFNLFVBQVUsU0FBUyxJQUFJO0FBQUEsUUFDNUMsT0FBTztBQUNMLGNBQUksU0FBUyxVQUFVLFFBQ25CO0FBRUosZUFBSyxJQUFJLEdBQUcsSUFBSSxRQUFRLEtBQUs7QUFDM0IsZ0JBQUksVUFBVSxDQUFDLEVBQUUsS0FBTSxNQUFLLGVBQWUsT0FBTyxVQUFVLENBQUMsRUFBRSxJQUFJLFFBQVcsSUFBSTtBQUVsRixvQkFBUSxLQUFLO0FBQUEsY0FDWCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxPQUFPO0FBQUc7QUFBQSxjQUNwRCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxTQUFTLEVBQUU7QUFBRztBQUFBLGNBQ3hELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSSxFQUFFO0FBQUc7QUFBQSxjQUM1RCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxTQUFTLElBQUksSUFBSSxFQUFFO0FBQUc7QUFBQSxjQUNoRTtBQUNFLG9CQUFJLENBQUMsS0FBTSxNQUFLLElBQUksR0FBRyxPQUFPLElBQUksTUFBTSxNQUFLLENBQUMsR0FBRyxJQUFJLEtBQUssS0FBSztBQUM3RCx1QkFBSyxJQUFJLENBQUMsSUFBSSxVQUFVLENBQUM7QUFBQSxnQkFDM0I7QUFFQSwwQkFBVSxDQUFDLEVBQUUsR0FBRyxNQUFNLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSTtBQUFBLFlBQ3BEO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVdBLE1BQUFBLGNBQWEsVUFBVSxLQUFLLFNBQVMsR0FBRyxPQUFPLElBQUksU0FBUztBQUMxRCxlQUFPLFlBQVksTUFBTSxPQUFPLElBQUksU0FBUyxLQUFLO0FBQUEsTUFDcEQ7QUFXQSxNQUFBQSxjQUFhLFVBQVUsT0FBTyxTQUFTLEtBQUssT0FBTyxJQUFJLFNBQVM7QUFDOUQsZUFBTyxZQUFZLE1BQU0sT0FBTyxJQUFJLFNBQVMsSUFBSTtBQUFBLE1BQ25EO0FBWUEsTUFBQUEsY0FBYSxVQUFVLGlCQUFpQixTQUFTLGVBQWUsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN4RixZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLEtBQUssUUFBUSxHQUFHLEVBQUcsUUFBTztBQUMvQixZQUFJLENBQUMsSUFBSTtBQUNQLHFCQUFXLE1BQU0sR0FBRztBQUNwQixpQkFBTztBQUFBLFFBQ1Q7QUFFQSxZQUFJLFlBQVksS0FBSyxRQUFRLEdBQUc7QUFFaEMsWUFBSSxVQUFVLElBQUk7QUFDaEIsY0FDRSxVQUFVLE9BQU8sT0FDaEIsQ0FBQyxRQUFRLFVBQVUsVUFDbkIsQ0FBQyxXQUFXLFVBQVUsWUFBWSxVQUNuQztBQUNBLHVCQUFXLE1BQU0sR0FBRztBQUFBLFVBQ3RCO0FBQUEsUUFDRixPQUFPO0FBQ0wsbUJBQVMsSUFBSSxHQUFHLFNBQVMsQ0FBQyxHQUFHLFNBQVMsVUFBVSxRQUFRLElBQUksUUFBUSxLQUFLO0FBQ3ZFLGdCQUNFLFVBQVUsQ0FBQyxFQUFFLE9BQU8sTUFDbkIsUUFBUSxDQUFDLFVBQVUsQ0FBQyxFQUFFLFFBQ3RCLFdBQVcsVUFBVSxDQUFDLEVBQUUsWUFBWSxTQUNyQztBQUNBLHFCQUFPLEtBQUssVUFBVSxDQUFDLENBQUM7QUFBQSxZQUMxQjtBQUFBLFVBQ0Y7QUFLQSxjQUFJLE9BQU8sT0FBUSxNQUFLLFFBQVEsR0FBRyxJQUFJLE9BQU8sV0FBVyxJQUFJLE9BQU8sQ0FBQyxJQUFJO0FBQUEsY0FDcEUsWUFBVyxNQUFNLEdBQUc7QUFBQSxRQUMzQjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLHFCQUFxQixTQUFTLG1CQUFtQixPQUFPO0FBQzdFLFlBQUk7QUFFSixZQUFJLE9BQU87QUFDVCxnQkFBTSxTQUFTLFNBQVMsUUFBUTtBQUNoQyxjQUFJLEtBQUssUUFBUSxHQUFHLEVBQUcsWUFBVyxNQUFNLEdBQUc7QUFBQSxRQUM3QyxPQUFPO0FBQ0wsZUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixlQUFLLGVBQWU7QUFBQSxRQUN0QjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBS0EsTUFBQUEsY0FBYSxVQUFVLE1BQU1BLGNBQWEsVUFBVTtBQUNwRCxNQUFBQSxjQUFhLFVBQVUsY0FBY0EsY0FBYSxVQUFVO0FBSzVELE1BQUFBLGNBQWEsV0FBVztBQUt4QixNQUFBQSxjQUFhLGVBQWVBO0FBSzVCLFVBQUksZ0JBQWdCLE9BQU8sUUFBUTtBQUNqQyxlQUFPLFVBQVVBO0FBQUEsTUFDbkI7QUFBQTtBQUFBOzs7QUMvVUEsTUFBQUMsaUJBQW1COzs7QUM0RG5CLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUksT0FBTztBQUM1QixnQkFBUTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsZUFBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxNQUM1QyxHQUFHLHVCQUF1QjtBQUUxQixjQUFRLFFBQVEsRUFDYixLQUFLLEVBQUUsRUFDUDtBQUFBLFFBQ0MsQ0FBQyxVQUFVO0FBQ1QsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1Ysb0JBQVEsS0FBSztBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsUUFDQSxDQUFDLFFBQVE7QUFDUCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixtQkFBTyxHQUFHO0FBQUEsVUFDWjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDSixDQUFDO0FBQUEsRUFDSDtBQUVBLFdBQVMsaUJBQW9CLEtBQWEsY0FBb0I7QUFDNUQsUUFBSTtBQUNGLFlBQU0sTUFBTSxXQUFXLGNBQWMsUUFBUSxHQUFHO0FBQ2hELFVBQUksUUFBUSxRQUFRLFFBQVEsT0FBVyxRQUFPO0FBQzlDLGFBQU8sS0FBSyxNQUFNLEdBQUc7QUFBQSxJQUN2QixRQUFRO0FBQ04sYUFBTztBQUFBLElBQ1Q7QUFBQSxFQUNGO0FBRUEsV0FBUyxrQkFBa0IsS0FBYSxPQUFzQjtBQUM1RCxRQUFJO0FBQ0YsVUFBSSxVQUFVLFFBQVc7QUFDdkIsbUJBQVcsY0FBYyxXQUFXLEdBQUc7QUFDdkM7QUFBQSxNQUNGO0FBQ0EsWUFBTSxhQUFhLEtBQUssVUFBVSxLQUFLO0FBQ3ZDLFVBQUksZUFBZSxRQUFXO0FBQzVCLG1CQUFXLGNBQWMsUUFBUSxLQUFLLFVBQVU7QUFBQSxNQUNsRDtBQUFBLElBQ0YsUUFBUTtBQUFBLElBRVI7QUFBQSxFQUNGO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxjQUE2QjtBQUMzRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixjQUFNLFFBQVEsTUFBTTtBQUFBLFVBQWdCO0FBQUEsVUFBUyxNQUMzQyxRQUFRLElBQU8sS0FBSyxZQUFZO0FBQUEsUUFDbEM7QUFDQSxlQUFPLFVBQVUsUUFBUSxVQUFVLFNBQVksZUFBZTtBQUFBLE1BQ2hFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLFdBQU8saUJBQWlCLEtBQUssWUFBWTtBQUFBLEVBQzNDO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxPQUFzQjtBQUNwRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixlQUFPLE1BQU0sZ0JBQWdCLFNBQVMsTUFBTSxRQUFRLElBQUksS0FBSyxLQUFLLENBQUM7QUFBQSxNQUNyRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxzQkFBa0IsS0FBSyxLQUFLO0FBQzVCLFdBQU87QUFBQSxFQUNUOzs7QUN4RkEsV0FBUyxRQUFRLEdBQW1CO0FBQ2xDLFdBQU8sT0FBTyxTQUFTLENBQUMsSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxDQUFDLENBQUMsSUFBSTtBQUFBLEVBQzVEO0FBRUEsaUJBQWUsY0FBYyxLQUFzQztBQUNqRSxVQUFNLE1BQU0sTUFBTSxVQUEwQixLQUFLLElBQUk7QUFDckQsV0FBTyxPQUFPLFFBQVEsWUFBWSxNQUFNO0FBQUEsRUFDMUM7QUFFQSxXQUFTLGVBQWUsS0FBYSxPQUFzQjtBQUN6RCxTQUFLLFVBQVUsS0FBSyxLQUFLO0FBQUEsRUFDM0I7QUFHTyxXQUFTLFlBQVksVUFBd0IsQ0FBQyxHQUFpQjtBQUNwRSxRQUFJLFlBQVksUUFBUSxRQUFRLGFBQWEsR0FBRztBQUNoRCxRQUFJLFlBQVksUUFBUSxRQUFRLGFBQWEsR0FBRztBQUNoRCxRQUFJLFFBQVEsUUFBUSxRQUFRLFNBQVMsS0FBSztBQUMxQyxVQUFNLGlCQUFpQixRQUFRO0FBQy9CLFVBQU0scUJBQXFCLEtBQUssSUFBSSxHQUFHLFFBQVEsc0JBQXNCLEVBQUU7QUFDdkUsVUFBTSxNQUFNLFFBQVEsUUFBUSxNQUFNLFlBQVksSUFBSTtBQUVsRCxRQUFJLE1BQTJCO0FBQy9CLFFBQUksYUFBOEI7QUFDbEMsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFVBQTJCO0FBQy9CLFFBQUksV0FBVztBQUNmLFFBQUksb0JBQW9CO0FBRXhCLFVBQU0sV0FBVyxvQkFBSSxJQUF5QjtBQUM5QyxVQUFNLFVBQVUsb0JBQUksSUFBeUI7QUFDN0MsVUFBTSxlQUFlLG9CQUFJLElBQTJCO0FBQ3BELFVBQU0saUJBQWlCLG9CQUFJLElBQVk7QUFDdkMsVUFBTSxpQkFBaUIsb0JBQUksSUFBeUM7QUFDcEUsVUFBTSxZQUFZLG9CQUFJLElBQW9CO0FBRTFDLFFBQUksYUFJTztBQUNYLFFBQUksYUFBeUQ7QUFDN0QsUUFBSSxnQkFBK0I7QUFDbkMsUUFBSSxnQkFBZ0I7QUFFcEIsUUFBSSxnQkFBZ0I7QUFDbEIsV0FBSyxjQUFjLGNBQWMsRUFBRSxLQUFLLENBQUMsVUFBVTtBQUNqRCxZQUFJLENBQUMsWUFBWSxDQUFDLHFCQUFxQixVQUFVLE1BQU07QUFDckQsa0JBQVE7QUFDUixvQkFBVTtBQUFBLFFBQ1o7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBRUEsYUFBUyxZQUFrQjtBQUN6QixVQUFJLFdBQVksWUFBVyxLQUFLLFFBQVEsUUFBUSxJQUFJO0FBQ3BELFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUNsQyxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFBQSxJQUNwQztBQUVBLGFBQVMsZ0JBQXFDO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBQ3JCLFVBQUksSUFBSyxRQUFPO0FBQ2hCLFlBQU0sT0FDSixRQUFRLGtCQUNQLE1BQU07QUFDTCxjQUFNLFdBQ0osV0FBVyxnQkFDVixXQUNFO0FBQ0wsWUFBSSxDQUFDLFNBQVUsT0FBTSxJQUFJLE1BQU0sMEJBQTBCO0FBQ3pELGVBQU8sSUFBSSxTQUFTO0FBQUEsTUFDdEI7QUFDRixVQUFJO0FBQ0YsY0FBTSxLQUFLO0FBQ1gscUJBQWEsSUFBSSxXQUFXO0FBQzVCLGtCQUFVLElBQUksV0FBVztBQUN6QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixtQkFBVyxRQUFRLElBQUksV0FBVztBQUNsQyxrQkFBVTtBQUNWLGVBQU87QUFBQSxNQUNULFFBQVE7QUFDTixjQUFNO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsV0FBVyxLQUFnRDtBQUN4RSxVQUFJO0FBRUYsY0FBTSxNQUFNLE1BQU0sTUFBTSxPQUFPLEdBQUcsQ0FBQztBQUNuQyxZQUFJLENBQUMsSUFBSSxHQUFJLFFBQU87QUFDcEIsZUFBTyxNQUFNLElBQUksWUFBWTtBQUFBLE1BQy9CLFFBQVE7QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxjQUFjLFVBQStDO0FBQzFFLFVBQUksU0FBVSxRQUFPO0FBQ3JCLFlBQU0sU0FBUyxRQUFRLElBQUksUUFBUTtBQUNuQyxVQUFJLE9BQVEsUUFBTztBQUNuQixZQUFNLFdBQVcsZUFBZSxJQUFJLFFBQVE7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFFckIsWUFBTSxRQUFRLFlBQVk7QUFDeEIsWUFBSTtBQUNGLGdCQUFNLGNBQWMsYUFBYSxJQUFJLFFBQVE7QUFDN0MsY0FBSSxhQUFhO0FBQ2Ysa0JBQU07QUFDTixnQkFBSSxTQUFVLFFBQU87QUFDckIsa0JBQU0sWUFBWSxRQUFRLElBQUksUUFBUTtBQUN0QyxnQkFBSSxVQUFXLFFBQU87QUFBQSxVQUN4QjtBQUNBLGdCQUFNLFdBQVcsY0FBYztBQUMvQixjQUFJLENBQUMsU0FBVSxRQUFPO0FBQ3RCLGNBQUksUUFBUSxTQUFTLElBQUksUUFBUTtBQUNqQyxjQUFJLENBQUMsT0FBTztBQUNWLGdCQUFJLGVBQWUsSUFBSSxRQUFRLEVBQUcsUUFBTztBQUN6QyxrQkFBTSxVQUFVLE1BQU0sV0FBVyxRQUFRO0FBQ3pDLGdCQUFJLENBQUMsV0FBVyxTQUFVLFFBQU87QUFDakMsb0JBQVE7QUFBQSxVQUNWO0FBRUEsZ0JBQU0sTUFBTSxNQUFNLFNBQVMsZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDekQsY0FBSSxTQUFVLFFBQU87QUFDckIsbUJBQVMsT0FBTyxRQUFRO0FBQ3hCLGtCQUFRLElBQUksVUFBVSxHQUFHO0FBQ3pCLGlCQUFPO0FBQUEsUUFDVCxRQUFRO0FBQ04sbUJBQVMsT0FBTyxRQUFRO0FBQ3hCLGlCQUFPO0FBQUEsUUFDVCxVQUFFO0FBQ0EseUJBQWUsT0FBTyxRQUFRO0FBQUEsUUFDaEM7QUFBQSxNQUNGLEdBQUc7QUFDSCxxQkFBZSxJQUFJLFVBQVUsSUFBSTtBQUNqQyxhQUFPO0FBQUEsSUFDVDtBQUVBLGFBQVMsUUFBUSxTQUFTLEdBQVM7QUFDakM7QUFDQSxtQkFBYTtBQUNiLHNCQUFnQjtBQUNoQixVQUFJLENBQUMsV0FBWTtBQUNqQixZQUFNLFNBQVM7QUFDZixtQkFBYTtBQUNiLFVBQUk7QUFDRixZQUFJLFNBQVMsS0FBSyxPQUFPLE9BQU8sS0FBSyxLQUFLLHlCQUF5QjtBQUNqRSxnQkFBTSxJQUFJLElBQUk7QUFDZCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLENBQUM7QUFDMUMsaUJBQU8sS0FBSyxLQUFLLGlCQUFpQixPQUFPLEtBQUssS0FBSyxPQUFPLENBQUM7QUFDM0QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixHQUFHLElBQUksU0FBUyxHQUFJO0FBQzdELGlCQUFPLE9BQU8sS0FBSyxJQUFJLFNBQVMsR0FBSTtBQUFBLFFBQ3RDLE9BQU87QUFDTCxpQkFBTyxPQUFPLEtBQUs7QUFBQSxRQUNyQjtBQUFBLE1BQ0YsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBRUEsYUFBUyxZQUFZLEtBQWEsTUFBc0IsS0FBbUI7QUFDekUsc0JBQWdCO0FBQ2hCLFdBQUssY0FBYyxHQUFHLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDdkMsWUFBSSxRQUFRLGlCQUFpQixrQkFBa0IsS0FBSztBQUNsRCwwQkFBZ0I7QUFBQSxRQUNsQjtBQUNBLFlBQUksWUFBWSxRQUFRLGlCQUFpQixDQUFDLFVBQVUsQ0FBQyxPQUFPLENBQUMsU0FBUztBQUNwRTtBQUFBLFFBQ0Y7QUFDQSxZQUFJLElBQUksVUFBVSxhQUFhO0FBQzdCLHVCQUFhLEVBQUMsS0FBSyxLQUFJO0FBQ3ZCO0FBQUEsUUFDRjtBQUNBLGNBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxjQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLGNBQU0sWUFBWSxRQUFRLEtBQUssVUFBVSxDQUFDO0FBQzFDLGVBQU8sU0FBUztBQUNoQixlQUFPLE9BQU8sS0FBSyxRQUFRO0FBQzNCLGVBQU8sUUFBUSxJQUFJO0FBQ25CLGFBQUssUUFBUSxPQUFPO0FBQ3BCLGNBQU0sU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLFVBQVUsQ0FBQztBQUMzQyxZQUFJLFNBQVMsS0FBSyxLQUFLLEtBQUsseUJBQXlCO0FBQ25ELGdCQUFNLElBQUksSUFBSTtBQUNkLGVBQUssS0FBSyxpQkFBaUIsR0FBRyxDQUFDO0FBQy9CLGVBQUssS0FBSyx3QkFBd0IsV0FBVyxJQUFJLFNBQVMsR0FBSTtBQUFBLFFBQ2hFLE9BQU87QUFDTCxlQUFLLEtBQUssUUFBUTtBQUFBLFFBQ3BCO0FBQ0EsZUFBTyxVQUFVLE1BQU07QUFDckIsY0FBSSxZQUFZLFdBQVcsUUFBUTtBQUNqQyx5QkFBYTtBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQ0EsZUFBTyxNQUFNO0FBQ2IscUJBQWEsRUFBQyxLQUFLLFFBQVEsS0FBSTtBQUFBLE1BQ2pDLENBQUM7QUFBQSxJQUNIO0FBRUEsYUFBUyxRQUFRLFVBQWtCLE9BQXVCLENBQUMsR0FBUztBQUNsRSxVQUFJLFNBQVU7QUFDZCxVQUFJLFlBQVksUUFBUSxZQUFZLGtCQUFrQixTQUFVO0FBQ2hFLGNBQVEsS0FBSyxVQUFVLENBQUM7QUFDeEIsWUFBTSxNQUFNLEVBQUU7QUFDZCxZQUFNLFdBQVcsY0FBYztBQUMvQixVQUFJLENBQUMsWUFBWSxTQUFTLFVBQVUsYUFBYTtBQUMvQyxxQkFBYSxFQUFDLEtBQUssVUFBVSxLQUFJO0FBQ2pDO0FBQUEsTUFDRjtBQUNBLGtCQUFZLFVBQVUsTUFBTSxHQUFHO0FBQUEsSUFDakM7QUFFQSxtQkFBZSxTQUF3QjtBQUNyQyxVQUFJLFNBQVU7QUFDZCxZQUFNLFdBQVcsY0FBYztBQUMvQixVQUFJLENBQUMsU0FBVTtBQUNmLFVBQUksU0FBUyxVQUFVLGFBQWE7QUFDbEMsWUFBSTtBQUNGLGdCQUFNLFNBQVMsT0FBTztBQUFBLFFBQ3hCLFFBQVE7QUFDTjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQ0EsVUFBSSxTQUFTLFVBQVUsV0FBVztBQUNoQyxjQUFNLE1BQU07QUFDWixZQUFJLGNBQWMsQ0FBQyxVQUFVO0FBQzNCLGdCQUFNLEVBQUMsS0FBSyxLQUFJLElBQUk7QUFDcEIsdUJBQWE7QUFDYixzQkFBWSxLQUFLLE1BQU0sYUFBYTtBQUFBLFFBQ3RDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxVQUFNLFFBQVEsSUFBSSxnQkFBZ0I7QUFDbEMsVUFBTSxNQUFPLFdBQWlDO0FBQzlDLFFBQUksS0FBSyxrQkFBa0I7QUFDekIsWUFBTSxZQUFZLE1BQU07QUFDdEIsYUFBSyxPQUFPO0FBQUEsTUFDZDtBQUNBLFVBQUksaUJBQWlCLGVBQWUsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFDckUsVUFBSSxpQkFBaUIsV0FBVyxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUFBLElBQ25FO0FBRUEsV0FBTztBQUFBLE1BQ0wsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0E7QUFBQSxNQUNBLE1BQU0sS0FBSyxRQUFRO0FBQ2pCLFlBQUksU0FBVSxRQUFPLEVBQUMsUUFBUSxDQUFDLEdBQUcsUUFBUSxPQUFPLEtBQUssTUFBTSxFQUFDO0FBQzdELGNBQU0sU0FBbUIsQ0FBQztBQUMxQixjQUFNLFNBQW1CLENBQUM7QUFDMUIsY0FBTSxRQUFRO0FBQUEsVUFDWixPQUFPLFFBQVEsTUFBTSxFQUFFLElBQUksQ0FBQyxDQUFDLEtBQUssR0FBRyxNQUFNO0FBQ3pDLDJCQUFlLElBQUksR0FBRztBQUN0QixrQkFBTSxRQUFRLFlBQVk7QUFDeEIsb0JBQU0sUUFBUSxNQUFNLFdBQVcsR0FBRztBQUNsQyxrQkFBSSxDQUFDLFNBQVMsVUFBVTtBQUN0Qix1QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGNBQ0Y7QUFDQSxrQkFBSSxLQUFLO0FBQ1Asb0JBQUk7QUFDRix3QkFBTSxNQUFNLE1BQU0sSUFBSSxnQkFBZ0IsTUFBTSxNQUFNLENBQUMsQ0FBQztBQUNwRCxzQkFBSSxVQUFVO0FBQ1osMkJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxrQkFDRjtBQUNBLDBCQUFRLElBQUksS0FBSyxHQUFHO0FBQ3BCLHlCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsZ0JBQ0YsUUFBUTtBQUNOLHlCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsZ0JBQ0Y7QUFBQSxjQUNGO0FBQ0EsdUJBQVMsSUFBSSxLQUFLLEtBQUs7QUFDdkIscUJBQU8sS0FBSyxHQUFHO0FBQUEsWUFDakIsR0FBRztBQUNILGtCQUFNLFVBQVUsS0FBSyxRQUFRLE1BQU07QUFDakMsa0JBQUksYUFBYSxJQUFJLEdBQUcsTUFBTSxTQUFTO0FBQ3JDLDZCQUFhLE9BQU8sR0FBRztBQUFBLGNBQ3pCO0FBQUEsWUFDRixDQUFDO0FBQ0QseUJBQWEsSUFBSSxLQUFLLE9BQU87QUFDN0IsbUJBQU87QUFBQSxVQUNULENBQUM7QUFBQSxRQUNIO0FBQ0EsZUFBTyxFQUFDLFFBQVEsT0FBTTtBQUFBLE1BQ3hCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBLFFBQVEsVUFBVSxPQUFPLENBQUMsR0FBRztBQUMzQixZQUFJLFlBQVksTUFBTztBQUN2QixjQUFNLFdBQVcsY0FBYztBQUMvQixZQUFJLENBQUMsWUFBWSxTQUFTLFVBQVUsZUFBZSxDQUFDLFFBQVM7QUFDN0QsY0FBTSxTQUFTLEtBQUssWUFBWTtBQUNoQyxjQUFNLElBQUksSUFBSTtBQUNkLGNBQU0sT0FBTyxVQUFVLElBQUksUUFBUTtBQUNuQyxZQUFJLFNBQVMsS0FBSyxTQUFTLFVBQWEsSUFBSSxPQUFPLE9BQVE7QUFDM0Qsa0JBQVUsSUFBSSxVQUFVLENBQUM7QUFFekIsYUFBSyxjQUFjLFFBQVEsRUFBRSxLQUFLLENBQUMsV0FBVztBQUM1QyxjQUFJLFlBQVksU0FBUyxDQUFDLFVBQVUsQ0FBQyxPQUFPLENBQUMsUUFBUztBQUN0RCxnQkFBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGdCQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLGlCQUFPLFNBQVM7QUFDaEIsZ0JBQU0sV0FBVyxLQUFLLFFBQVE7QUFDOUIsZ0JBQU0sU0FBUyxLQUFLLFVBQVU7QUFDOUIsY0FBSSxPQUFPLGNBQWM7QUFDdkIsbUJBQU8sYUFBYSxRQUNsQixTQUFTLElBQ0wsS0FBSyxJQUFJLE1BQU0sWUFBWSxLQUFLLE9BQU8sSUFBSSxJQUFJLEtBQUssTUFBTSxJQUMxRDtBQUFBLFVBQ1I7QUFDQSxlQUFLLEtBQUssUUFBUSxRQUFRLEtBQUssVUFBVSxDQUFDO0FBQzFDLGlCQUFPLFFBQVEsSUFBSTtBQUNuQixlQUFLLFFBQVEsT0FBTztBQUNwQixpQkFBTyxNQUFNO0FBQUEsUUFDZixDQUFDO0FBQUEsTUFDSDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQ2IsNEJBQW9CO0FBQ3BCLGdCQUFRLFFBQVEsSUFBSTtBQUNwQixrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFBQSxNQUMxRDtBQUFBLE1BQ0EsYUFBYTtBQUNYLDRCQUFvQjtBQUNwQixnQkFBUSxDQUFDO0FBQ1Qsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQ3hELGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFBQSxNQUNmLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsVUFBVTtBQUNSLG1CQUFXO0FBQ1gsZ0JBQVE7QUFDUixjQUFNLE1BQU07QUFDWixjQUFNLFVBQVU7QUFDaEIsY0FBTTtBQUNOLHFCQUFhO0FBQ2Isa0JBQVU7QUFDVixrQkFBVTtBQUNWLGFBQUssU0FBUyxRQUFRLEVBQUUsTUFBTSxNQUFNO0FBQUEsUUFBQyxDQUFDO0FBQUEsTUFDeEM7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDMWJPLE1BQU0sY0FBTixNQUFrQjtBQUFBLElBQ2Y7QUFBQSxJQUNBLFNBQVM7QUFBQSxJQUNULGFBQWE7QUFBQSxJQUVyQixjQUFjO0FBQ1osV0FBSyxVQUFVLFlBQVk7QUFBQSxRQUN6QixXQUFXO0FBQUEsUUFDWCxXQUFXO0FBQUEsUUFDWCxnQkFBZ0I7QUFBQSxRQUNoQixvQkFBb0I7QUFBQSxNQUN0QixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRUEsTUFBYSxVQUF5QjtBQUNwQyxVQUFJLEtBQUssT0FBUTtBQUNqQixXQUFLLFNBQVM7QUFDZCxZQUFNLEtBQUssUUFBUSxLQUFLO0FBQUEsUUFDdEIsS0FBSztBQUFBLFFBQ0wsYUFBYTtBQUFBLFFBQ2IsY0FBYztBQUFBLFFBQ2QsZ0JBQWdCO0FBQUEsUUFDaEIsZUFBZTtBQUFBLFFBQ2YsZUFBZTtBQUFBLFFBQ2Ysa0JBQWtCO0FBQUEsUUFDbEIsVUFBVTtBQUFBLE1BQ1osQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVPLG9CQUEwQjtBQUMvQixXQUFLLFFBQVEsT0FBTztBQUNwQixVQUFJLENBQUMsS0FBSyxZQUFZO0FBQ3BCLGFBQUssYUFBYTtBQUNsQixhQUFLLFFBQVEsUUFBUSxPQUFPLEVBQUUsTUFBTSxNQUFNLFFBQVEsTUFBTSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQ3ZFO0FBQUEsSUFDRjtBQUFBLElBRU8sV0FBVyxNQUFxQjtBQUNyQyxXQUFLLFFBQVEsUUFBUSxPQUFPLGdCQUFnQixnQkFBZ0I7QUFBQSxRQUMxRCxRQUFRO0FBQUEsUUFDUixRQUFRO0FBQUEsTUFDVixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRU8sa0JBQWtCLFdBQXlCO0FBQ2hELFlBQU0sTUFBTSxLQUFLLElBQUksTUFBTSxPQUFPLFlBQVksR0FBRztBQUNqRCxZQUFNLE9BQU8sT0FBTyxZQUFZO0FBQ2hDLFdBQUssUUFBUSxRQUFRLGtCQUFrQixFQUFFLFFBQVEsS0FBSyxNQUFNLFVBQVUsSUFBSSxDQUFDO0FBQUEsSUFDN0U7QUFBQSxJQUVPLGFBQW1CO0FBQ3hCLFdBQUssUUFBUSxRQUFRLGlCQUFpQixFQUFFLFFBQVEsS0FBSyxVQUFVLElBQUksQ0FBQztBQUFBLElBQ3RFO0FBQUEsSUFFTyxjQUFvQjtBQUN6QixXQUFLLFFBQVEsUUFBUSxpQkFBaUIsRUFBRSxRQUFRLElBQUksQ0FBQztBQUFBLElBQ3ZEO0FBQUEsSUFFTyxlQUFxQjtBQUMxQixXQUFLLFFBQVEsUUFBUSxvQkFBb0IsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUFBLElBQzNEO0FBQUEsSUFFTyxZQUFrQjtBQUN2QixXQUFLLFFBQVEsUUFBUSxZQUFZLEVBQUUsUUFBUSxLQUFLLFFBQVEsS0FBSyxDQUFDO0FBQUEsSUFDaEU7QUFBQSxJQUVPLGFBQXNCO0FBQzNCLFlBQU0sUUFBUSxLQUFLLFFBQVEsV0FBVztBQUN0QyxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8sVUFBbUI7QUFDeEIsYUFBTyxLQUFLLFFBQVEsUUFBUTtBQUFBLElBQzlCO0FBQUEsRUFDRjs7O0FDcEVPLE1BQU0saUJBQWtDO0FBQUEsSUFDN0M7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLGlCQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLGlCQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLGlCQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLGlCQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLGlCQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLGlCQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLEVBQ0Y7QUFXTyxNQUFNLGlCQUFvQztBQUFBLElBQy9DO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsSUFDYjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLGlCQUFpQjtBQUFBLE1BQ2pCLG1CQUFtQjtBQUFBLE1BQ25CLFdBQVc7QUFBQSxJQUNiO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04saUJBQWlCO0FBQUEsTUFDakIsbUJBQW1CO0FBQUEsTUFDbkIsV0FBVztBQUFBLElBQ2I7QUFBQSxJQUNBO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixpQkFBaUI7QUFBQSxNQUNqQixXQUFXO0FBQUEsSUFDYjtBQUFBLEVBQ0Y7QUFVTyxNQUFNLHFCQUFnRTtBQUFBLElBQzNFLFlBQVk7QUFBQSxNQUNWLElBQUk7QUFBQSxNQUNKLFFBQVE7QUFBQSxNQUNSLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFdBQ0U7QUFBQSxJQUNKO0FBQUEsSUFDQSxlQUFlO0FBQUEsTUFDYixJQUFJO0FBQUEsTUFDSixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixXQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0EsaUJBQWlCO0FBQUEsTUFDZixJQUFJO0FBQUEsTUFDSixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixXQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0EsWUFBWTtBQUFBLE1BQ1YsSUFBSTtBQUFBLE1BQ0osUUFBUTtBQUFBLE1BQ1IsT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sV0FDRTtBQUFBLElBQ0o7QUFBQSxJQUNBLFdBQVc7QUFBQSxNQUNULElBQUk7QUFBQSxNQUNKLFFBQVE7QUFBQSxNQUNSLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFdBQ0U7QUFBQSxJQUNKO0FBQUEsSUFDQSxnQkFBZ0I7QUFBQSxNQUNkLElBQUk7QUFBQSxNQUNKLFFBQVE7QUFBQSxNQUNSLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFdBQ0U7QUFBQSxJQUNKO0FBQUEsRUFDRjtBQUVPLFdBQVMsZ0JBQWdCLEtBQWEsZ0JBQXFDO0FBQ2hGLFFBQUksZ0JBQWdCO0FBQ2xCLGFBQU87QUFBQSxRQUNMLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFVBQVU7QUFBQSxRQUNWLFlBQVk7QUFBQSxRQUNaLGdCQUFnQjtBQUFBLFFBQ2hCLGVBQWU7QUFBQSxNQUNqQjtBQUFBLElBQ0Y7QUFDQSxRQUFJLE1BQU0sSUFBSTtBQUNaLGFBQU87QUFBQSxRQUNMLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFVBQVU7QUFBQSxRQUNWLFlBQVk7QUFBQSxRQUNaLGdCQUFnQjtBQUFBLFFBQ2hCLGVBQWU7QUFBQSxNQUNqQjtBQUFBLElBQ0Y7QUFDQSxRQUFJLE1BQU0sSUFBSTtBQUNaLGFBQU87QUFBQSxRQUNMLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFVBQVU7QUFBQSxRQUNWLFlBQVk7QUFBQSxRQUNaLGdCQUFnQjtBQUFBLFFBQ2hCLGVBQWU7QUFBQSxNQUNqQjtBQUFBLElBQ0Y7QUFDQSxRQUFJLE1BQU0sSUFBSTtBQUNaLGFBQU87QUFBQSxRQUNMLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFVBQVU7QUFBQSxRQUNWLFlBQVk7QUFBQSxRQUNaLGdCQUFnQjtBQUFBLFFBQ2hCLGVBQWU7QUFBQSxNQUNqQjtBQUFBLElBQ0Y7QUFDQSxRQUFJLE1BQU0sSUFBSTtBQUNaLGFBQU87QUFBQSxRQUNMLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFVBQVU7QUFBQSxRQUNWLFlBQVk7QUFBQSxRQUNaLGdCQUFnQjtBQUFBLFFBQ2hCLGVBQWU7QUFBQSxNQUNqQjtBQUFBLElBQ0Y7QUFDQSxXQUFPO0FBQUEsTUFDTCxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixnQkFBZ0I7QUFBQSxNQUNoQixlQUFlO0FBQUEsSUFDakI7QUFBQSxFQUNGOzs7QUMvTU8sTUFBTSxnQkFBTixNQUFvQjtBQUFBLElBQ2pCO0FBQUEsSUFDQTtBQUFBLElBQ0EsZUFBOEI7QUFBQSxJQUM5QiwwQkFBMEI7QUFBQTtBQUFBLElBRzFCLFNBQVMsU0FBUyxlQUFlLFNBQVM7QUFBQSxJQUMxQyxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsZ0JBQWdCLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN4RCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFFdEQsZUFBZSxTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDdkQsY0FBYyxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3JELGdCQUFnQixTQUFTLGVBQWUsaUJBQWlCO0FBQUEsSUFDekQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsU0FBUyxTQUFTLGVBQWUsU0FBUztBQUFBLElBQzFDLGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBRTlDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUU1QyxhQUFhLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDbkQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxhQUFhLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDbkQsYUFBYSxTQUFTLGVBQWUsY0FBYztBQUFBLElBRW5ELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELGlCQUFpQixTQUFTLGVBQWUsaUJBQWlCO0FBQUEsSUFDMUQsYUFBYSxTQUFTLGVBQWUsY0FBYztBQUFBLElBRW5ELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxtQkFBbUIsU0FBUyxlQUFlLG9CQUFvQjtBQUFBLElBRS9ELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxtQkFBbUIsU0FBUyxlQUFlLG9CQUFvQjtBQUFBLElBQy9ELGlCQUFpQixTQUFTLGVBQWUsa0JBQWtCO0FBQUEsSUFFM0QsZ0JBQWdCLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN4RCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBRTFELFlBQVksS0FBMEIsT0FBb0IsWUFBcUM7QUFDN0YsV0FBSyxNQUFNO0FBQ1gsV0FBSyxRQUFRO0FBRWIsV0FBSyxpQkFBaUI7QUFDdEIsV0FBSyxXQUFXLFVBQVU7QUFDMUIsV0FBSyxjQUFjO0FBQ25CLFdBQUssT0FBTyxJQUFJLFlBQVksQ0FBQztBQUFBLElBQy9CO0FBQUEsSUFFUSxtQkFBeUI7QUFDL0IsV0FBSyxhQUFhLFlBQVksZUFBZTtBQUFBLFFBQzNDLENBQUMsVUFBVTtBQUFBO0FBQUEscUNBRW9CLE1BQU0sSUFBSTtBQUFBLG9DQUNYLE1BQU0sZUFBZTtBQUFBLDJGQUNrQyxNQUFNLGFBQWE7QUFBQTtBQUFBO0FBQUEsTUFHMUcsRUFBRSxLQUFLLEVBQUU7QUFBQSxJQUNYO0FBQUEsSUFFUSxXQUFXLFlBQTJDO0FBQzVELFdBQUssU0FBUyxpQkFBaUIsU0FBUyxNQUFNO0FBQzVDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxNQUFNLFVBQVU7QUFDckIsYUFBSyxJQUFJLGFBQWEsS0FBSztBQUFBLE1BQzdCLENBQUM7QUFFRCxXQUFLLGlCQUFpQixpQkFBaUIsU0FBUyxNQUFNO0FBQ3BELGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxNQUFNLFVBQVU7QUFDckIsYUFBSyxhQUFhO0FBQUEsTUFDcEIsQ0FBQztBQUVELFdBQUssV0FBVyxpQkFBaUIsU0FBUyxNQUFNO0FBQzlDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxNQUFNLFVBQVU7QUFDckIsYUFBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ3hDLGFBQUssSUFBSSxhQUFhLElBQUk7QUFBQSxNQUM1QixDQUFDO0FBRUQsV0FBSyxTQUFTLGlCQUFpQixTQUFTLE1BQU07QUFDNUMsYUFBSyxNQUFNLGtCQUFrQjtBQUM3QixhQUFLLE1BQU0sVUFBVTtBQUNyQixhQUFLLElBQUksVUFBVSxDQUFDLEtBQUssSUFBSSxNQUFNO0FBQUEsTUFDckMsQ0FBQztBQUVELFdBQUssU0FBUyxpQkFBaUIsU0FBUyxNQUFNO0FBQzVDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxNQUFNLFVBQVU7QUFDckIsYUFBSyxJQUFJLFlBQVk7QUFBQSxNQUN2QixDQUFDO0FBRUQsV0FBSyxZQUFZLGlCQUFpQixTQUFTLE1BQU07QUFDL0MsYUFBSyxNQUFNLGtCQUFrQjtBQUM3QixhQUFLLE1BQU0sVUFBVTtBQUNyQixhQUFLLGFBQWE7QUFBQSxNQUNwQixDQUFDO0FBRUQsV0FBSyxpQkFBaUIsaUJBQWlCLFNBQVMsTUFBTTtBQUNwRCxhQUFLLE1BQU0sVUFBVTtBQUNyQixhQUFLLGNBQWM7QUFBQSxNQUNyQixDQUFDO0FBRUQsV0FBSyxRQUFRLGlCQUFpQixTQUFTLE1BQU07QUFDM0MsYUFBSyxNQUFNLGtCQUFrQjtBQUM3QixhQUFLLE1BQU0sV0FBVztBQUN0QixhQUFLLGNBQWM7QUFBQSxNQUNyQixDQUFDO0FBRUQsV0FBSyxXQUFXLGlCQUFpQixTQUFTLE1BQU07QUFDOUMsYUFBSyxNQUFNLGtCQUFrQjtBQUM3QixhQUFLLE1BQU0sVUFBVTtBQUNyQixhQUFLLElBQUksZ0JBQWdCO0FBQUEsTUFDM0IsQ0FBQztBQUVELFdBQUssV0FBVyxpQkFBaUIsU0FBUyxNQUFNO0FBQzlDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxNQUFNLFVBQVU7QUFDckIsYUFBSyxJQUFJLGFBQWE7QUFBQSxNQUN4QixDQUFDO0FBRUQsV0FBSyxXQUFXLGlCQUFpQixTQUFTLE1BQU07QUFDOUMsYUFBSyxNQUFNLFVBQVU7QUFDckIsYUFBSyxXQUFXLFVBQVUsSUFBSSxRQUFRO0FBQ3RDLGFBQUssSUFBSSxVQUFVLEtBQUs7QUFBQSxNQUMxQixDQUFDO0FBR0QsYUFBTyxpQkFBaUIsV0FBVyxDQUFDLE1BQU07QUFDeEMsWUFBSSxLQUFLLElBQUksV0FBVyxVQUFXO0FBQ25DLFlBQUksRUFBRSxTQUFTLFNBQVM7QUFDdEIsWUFBRSxlQUFlO0FBQ2pCLGNBQUksQ0FBQyxLQUFLLFdBQVcsVUFBVSxTQUFTLFFBQVEsR0FBRztBQUNqRCxpQkFBSyxXQUFXLFVBQVUsSUFBSSxRQUFRO0FBQ3RDLGlCQUFLLElBQUksVUFBVSxLQUFLO0FBQUEsVUFDMUIsV0FBVyxDQUFDLEtBQUssY0FBYyxVQUFVLFNBQVMsUUFBUSxHQUFHO0FBQzNELGlCQUFLLGNBQWM7QUFBQSxVQUNyQixPQUFPO0FBQ0wsaUJBQUssSUFBSSxVQUFVLENBQUMsS0FBSyxJQUFJLE1BQU07QUFBQSxVQUNyQztBQUFBLFFBQ0YsV0FBVyxFQUFFLE9BQU8sT0FBTyxFQUFFLE9BQU8sS0FBSztBQUN2QyxjQUFJLEtBQUssV0FBVyxVQUFVLFNBQVMsUUFBUSxLQUFLLEtBQUssY0FBYyxVQUFVLFNBQVMsUUFBUSxHQUFHO0FBQ25HLGlCQUFLLE1BQU0sa0JBQWtCO0FBQzdCLGlCQUFLLElBQUksYUFBYSxJQUFJLEVBQUUsR0FBRyxFQUFVO0FBQUEsVUFDM0M7QUFBQSxRQUNGLFdBQVcsRUFBRSxJQUFJLFlBQVksTUFBTSxLQUFLO0FBQ3RDLGNBQUksS0FBSyxjQUFjLFVBQVUsU0FBUyxRQUFRLEdBQUc7QUFDbkQsaUJBQUssYUFBYTtBQUFBLFVBQ3BCLE9BQU87QUFDTCxpQkFBSyxjQUFjO0FBQUEsVUFDckI7QUFBQSxRQUNGO0FBQUEsTUFDRixDQUFDO0FBRUQsV0FBSyxJQUFJLEdBQUcsZ0JBQWdCLENBQUMsU0FBUztBQUNwQyxhQUFLLE9BQU8sSUFBSTtBQUNoQixZQUFJLEtBQUssV0FBVyxZQUFZO0FBQzlCLHFCQUFXLEtBQUssU0FBUztBQUFBLFFBQzNCO0FBQUEsTUFDRixDQUFDO0FBRUQsV0FBSyxJQUFJLEdBQUcsa0JBQWtCLENBQUMsT0FBTztBQUNwQyxhQUFLLFVBQVUsRUFBRTtBQUFBLE1BQ25CLENBQUM7QUFFRCxXQUFLLElBQUksR0FBRyxTQUFTLENBQUMsS0FBSyxTQUFTO0FBQ2xDLGFBQUssVUFBVSxLQUFLLElBQUk7QUFBQSxNQUMxQixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsZUFBcUI7QUFDM0IsV0FBSywwQkFBMEIsS0FBSyxJQUFJO0FBQ3hDLFVBQUksS0FBSyxJQUFJLFdBQVcsV0FBVztBQUNqQyxhQUFLLElBQUksVUFBVSxJQUFJO0FBQUEsTUFDekI7QUFDQSxXQUFLLGNBQWMsVUFBVSxPQUFPLFFBQVE7QUFBQSxJQUM5QztBQUFBLElBRVEsZ0JBQXNCO0FBQzVCLFdBQUssY0FBYyxVQUFVLElBQUksUUFBUTtBQUN6QyxVQUFJLEtBQUssSUFBSSxXQUFXLGFBQWEsQ0FBQyxLQUFLLDJCQUEyQixLQUFLLFdBQVcsVUFBVSxTQUFTLFFBQVEsR0FBRztBQUNsSCxhQUFLLElBQUksVUFBVSxLQUFLO0FBQUEsTUFDMUI7QUFBQSxJQUNGO0FBQUEsSUFFUSxVQUFVLElBQXdCO0FBQ3hDLFlBQU0sTUFBTSxtQkFBbUIsRUFBRTtBQUNqQyxVQUFJLENBQUMsSUFBSztBQUNWLFdBQUssWUFBWSxjQUFjLElBQUk7QUFDbkMsV0FBSyxXQUFXLGNBQWMsSUFBSTtBQUNsQyxXQUFLLFVBQVUsY0FBYyxJQUFJO0FBQ2pDLFdBQUssZUFBZSxZQUFZLFdBQVcsSUFBSSxVQUFVLE1BQU0sR0FBRyxFQUFFLENBQUMsQ0FBQyxhQUFhLElBQUksVUFBVSxNQUFNLElBQUksVUFBVSxRQUFRLEdBQUcsSUFBSSxDQUFDLENBQUM7QUFDdEksV0FBSyxXQUFXLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDM0M7QUFBQSxJQUVRLFVBQVUsU0FBaUIsTUFBNkI7QUFDOUQsV0FBSyxZQUFZLGNBQWM7QUFDL0IsV0FBSyxZQUFZLFVBQVUsT0FBTyxVQUFVLE1BQU07QUFDbEQsVUFBSSxTQUFTLFFBQVE7QUFDbkIsYUFBSyxZQUFZLFVBQVUsSUFBSSxNQUFNO0FBQUEsTUFDdkM7QUFDQSxVQUFJLEtBQUssaUJBQWlCLE1BQU07QUFDOUIsZUFBTyxhQUFhLEtBQUssWUFBWTtBQUFBLE1BQ3ZDO0FBQ0EsV0FBSyxlQUFlLE9BQU8sV0FBVyxNQUFNO0FBQzFDLGFBQUssWUFBWSxVQUFVLElBQUksUUFBUTtBQUFBLE1BQ3pDLEdBQUcsSUFBSTtBQUFBLElBQ1Q7QUFBQSxJQUVRLGdCQUFzQjtBQUM1QixZQUFNLFFBQVEsS0FBSyxNQUFNLFFBQVE7QUFDakMsV0FBSyxRQUFRLGNBQWMsUUFBUSxVQUFVO0FBQzdDLFdBQUssUUFBUSxVQUFVLE9BQU8sVUFBVSxDQUFDLEtBQUs7QUFBQSxJQUNoRDtBQUFBLElBRU8sT0FBTyxNQUFnQztBQUU1QyxXQUFLLFdBQVcsVUFBVSxPQUFPLFVBQVUsS0FBSyxXQUFXLE9BQU87QUFDbEUsV0FBSyxPQUFPLFVBQVUsT0FBTyxVQUFVLEtBQUssV0FBVyxPQUFPO0FBRTlELFVBQUksS0FBSyxZQUFZLEdBQUc7QUFDdEIsYUFBSyxlQUFlLGNBQWMsK0JBQStCLEtBQUssU0FBUztBQUFBLE1BQ2pGLE9BQU87QUFDTCxhQUFLLGVBQWUsY0FBYztBQUFBLE1BQ3BDO0FBR0EsV0FBSyxZQUFZLGNBQWMsT0FBTyxLQUFLLEdBQUcsTUFBTSxLQUFLLE9BQU87QUFDaEUsV0FBSyxjQUFjLGNBQWMsS0FBSyxPQUFPO0FBQzdDLFdBQUssWUFBWSxjQUFjLEtBQUssT0FBTztBQUUzQyxXQUFLLGFBQWEsWUFBWTtBQUM5QixVQUFJLEtBQUssT0FBTyxPQUFPLGFBQWMsTUFBSyxhQUFhLFVBQVUsSUFBSSxZQUFZO0FBQUEsZUFDeEUsS0FBSyxPQUFPLE9BQU8sZUFBZSxLQUFLLE9BQU8sT0FBTyxXQUFZLE1BQUssYUFBYSxVQUFVLElBQUksS0FBSztBQUFBLGVBQ3RHLEtBQUssT0FBTyxPQUFPLGlCQUFrQixNQUFLLGFBQWEsVUFBVSxJQUFJLFVBQVU7QUFHeEYsV0FBSyxVQUFVLGNBQWMsSUFBSSxLQUFLLFVBQVU7QUFDaEQsV0FBSyxXQUFXLGNBQWMsSUFBSSxLQUFLLFdBQVc7QUFDbEQsWUFBTSxVQUFVLEtBQUssZUFBZSxJQUFJLE1BQU07QUFDOUMsWUFBTSxXQUFXLEtBQUssY0FBYyxJQUFJLFlBQVksS0FBSyxjQUFjLEtBQUssYUFBYTtBQUN6RixXQUFLLE9BQU8sY0FBYyxRQUFRLE9BQU8sR0FBRyxLQUFLLFdBQVcsU0FBUyxRQUFRO0FBQzdFLFdBQUssT0FBTyxZQUFZLFdBQVcsS0FBSyxlQUFlLElBQUksbUJBQW1CLGdCQUFnQjtBQUc5RixZQUFNLFVBQVUsS0FBSyxZQUFZLGlCQUFpQixRQUFRO0FBQzFELGNBQVEsUUFBUSxDQUFDLElBQUksUUFBUTtBQUMzQixXQUFHLFVBQVUsT0FBTyxVQUFVLE1BQU0sS0FBSyxRQUFRO0FBQUEsTUFDbkQsQ0FBQztBQUNELFlBQU0sU0FBUyxLQUFLLFNBQVMsaUJBQWlCLFlBQVk7QUFDMUQsYUFBTyxRQUFRLENBQUMsSUFBSSxRQUFRO0FBQzFCLFdBQUcsVUFBVSxPQUFPLFVBQVUsT0FBTyxLQUFLLGNBQWM7QUFBQSxNQUMxRCxDQUFDO0FBQ0QsV0FBSyxTQUFTLGNBQWMsT0FBTyxLQUFLLEtBQUs7QUFHN0MsV0FBSyxTQUFTLGNBQWMsS0FBSyxTQUFTLFNBQVM7QUFDbkQsV0FBSyxTQUFTLFVBQVUsT0FBTyxVQUFVLEtBQUssTUFBTTtBQUNwRCxXQUFLLFNBQVMsY0FBYyxHQUFHLEtBQUssZUFBZTtBQUNuRCxXQUFLLFNBQVMsVUFBVSxPQUFPLFVBQVUsS0FBSyxvQkFBb0IsQ0FBQztBQUduRSxVQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssZ0JBQWdCO0FBQ3BELGNBQU0sTUFBTSxlQUFlLEtBQUssWUFBWSxLQUFLLGVBQWUsQ0FBQztBQUNqRSxhQUFLLGFBQWEsVUFBVSxPQUFPLFFBQVE7QUFDM0MsYUFBSyxXQUFXLGNBQWMsdUNBQWtDLEtBQUssZUFBZSxDQUFDLE9BQU8sZUFBZSxNQUFNO0FBQ2pILGFBQUssU0FBUyxjQUFjLElBQUk7QUFDaEMsYUFBSyxRQUFRLGNBQWMsSUFBSTtBQUMvQixhQUFLLFdBQVcsY0FBYyxJQUFJO0FBQ2xDLGNBQU0sVUFBVSxRQUFRLElBQUkscUJBQXFCLENBQUMsS0FBSyxRQUFRLElBQUksaUJBQWlCLEVBQUUsSUFBSTtBQUMxRixhQUFLLFdBQVcsV0FBVztBQUMzQixhQUFLLFdBQVcsTUFBTSxVQUFVLFVBQVUsU0FBUztBQUFBLE1BQ3JELE9BQU87QUFDTCxhQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFBQSxNQUMxQztBQUdBLFVBQUksS0FBSyxXQUFXLFlBQVk7QUFDOUIsYUFBSyxXQUFXLFVBQVUsSUFBSSxRQUFRO0FBQ3RDLGFBQUssYUFBYSxVQUFVLE9BQU8sUUFBUTtBQUMzQyxhQUFLLGNBQWMsY0FBYyxLQUFLLFVBQVUscUNBQWdDO0FBQ2hGLGFBQUssYUFBYSxjQUNoQixLQUFLLFdBQVcsS0FBSyxZQUFZLElBQzdCLDRCQUNBLEtBQUssVUFDSCxzQkFDQTtBQUNSLGFBQUssWUFBWSxjQUFjLEtBQUs7QUFDcEMsYUFBSyxZQUFZLGNBQWMsR0FBRyxLQUFLLFFBQVEsTUFBTSxLQUFLLGNBQWM7QUFDeEUsYUFBSyxTQUFTLGNBQWMsT0FBTyxLQUFLLEtBQUs7QUFDN0MsYUFBSyxRQUFRLGNBQWMsT0FBTyxLQUFLLFNBQVM7QUFDaEQsYUFBSyxjQUFjLFlBQ2pCO0FBQUEsTUFDSixPQUFPO0FBQ0wsYUFBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQUEsTUFDMUM7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDblVBLHNCQUFtQjtBQU1uQixNQUFNLFVBQVU7QUFDaEIsTUFBTSxVQUFVO0FBbUVULE1BQU0sY0FBTixjQUEwQixjQUFBQyxRQUFPLE1BQU07QUFBQSxJQUNwQztBQUFBLElBQ0E7QUFBQSxJQUVBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFFQSxnQkFBeUQsQ0FBQztBQUFBLElBQzFELGVBQXNELENBQUM7QUFBQSxJQUN2RCxlQUFzRCxDQUFDO0FBQUEsSUFDdkQsZUFBOEIsQ0FBQztBQUFBLElBRS9CLGdCQUFnQyxDQUFDO0FBQUEsSUFDakMsZ0JBQWdDLENBQUM7QUFBQSxJQUNqQyxZQUF3QixDQUFDO0FBQUEsSUFDekIsVUFBVTtBQUFBLElBRVY7QUFBQSxJQUNBLG9CQUF1QyxDQUFDO0FBQUEsSUFFaEQsY0FBYztBQUNaLFlBQU0sRUFBRSxLQUFLLGNBQWMsQ0FBQztBQUFBLElBQzlCO0FBQUEsSUFFTyxpQkFBaUIsS0FBMEIsT0FBMEI7QUFDMUUsV0FBSyxNQUFNO0FBQ1gsV0FBSyxRQUFRO0FBQUEsSUFDZjtBQUFBLElBRU8sVUFBZ0I7QUFDckIsVUFBSSxDQUFDLEtBQUssU0FBUyxPQUFPLGdCQUFnQixHQUFHO0FBQzNDLGFBQUssS0FBSyxNQUFNLGtCQUFrQix1Q0FBdUM7QUFBQSxNQUMzRTtBQUNBLFVBQUksQ0FBQyxLQUFLLFNBQVMsT0FBTyxpQkFBaUIsR0FBRztBQUM1QyxhQUFLLEtBQUssTUFBTSxtQkFBbUIsb0NBQW9DO0FBQUEsTUFDekU7QUFDQSxVQUFJLENBQUMsS0FBSyxTQUFTLE9BQU8sY0FBYyxHQUFHO0FBQ3pDLGFBQUssS0FBSyxNQUFNLGdCQUFnQixpQ0FBaUM7QUFBQSxNQUNuRTtBQUNBLFVBQUksQ0FBQyxLQUFLLFNBQVMsT0FBTyxhQUFhLEdBQUc7QUFDeEMsYUFBSyxLQUFLLFlBQVksZUFBZSw0Q0FBNEM7QUFBQSxVQUMvRSxZQUFZO0FBQUEsVUFDWixhQUFhO0FBQUEsUUFDZixDQUFDO0FBQUEsTUFDSDtBQUNBLFVBQUksQ0FBQyxLQUFLLFNBQVMsT0FBTyxZQUFZLEdBQUc7QUFDdkMsYUFBSyxLQUFLLFlBQVksY0FBYywyQ0FBMkM7QUFBQSxVQUM3RSxZQUFZO0FBQUEsVUFDWixhQUFhO0FBQUEsUUFDZixDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxJQUVPLFNBQWU7QUFDcEIsV0FBSyxVQUFVO0FBQ2YsV0FBSyxnQkFBZ0IsQ0FBQztBQUN0QixXQUFLLGVBQWUsQ0FBQztBQUNyQixXQUFLLGVBQWUsQ0FBQztBQUNyQixXQUFLLGVBQWUsQ0FBQztBQUNyQixXQUFLLG9CQUFvQixDQUFDO0FBRzFCLFdBQUssVUFBVSxLQUFLLElBQUksTUFBTSxHQUFHLEdBQUcsZ0JBQWdCLEVBQUUsVUFBVSxLQUFLLEdBQUcsRUFBRSxTQUFTLENBQUM7QUFHcEYsV0FBSyxpQkFBaUIsS0FBSyxJQUFJLFVBQVUsR0FBRyxDQUFDLEVBQUUsU0FBUyxDQUFDO0FBRXpELFdBQUssb0JBQW9CO0FBR3pCLFdBQUssV0FBVyxLQUFLLElBQUksU0FBUztBQUNsQyxXQUFLLFdBQVcsS0FBSyxJQUFJLFNBQVM7QUFDbEMsV0FBSyxRQUFRLEtBQUssSUFBSSxTQUFTO0FBQy9CLFdBQUssa0JBQWtCLEtBQUssSUFBSSxTQUFTO0FBQ3pDLFdBQUssYUFBYSxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsRUFBRTtBQUVqRCxXQUFLLGVBQWUsSUFBSSxDQUFDLEtBQUssVUFBVSxLQUFLLFFBQVEsQ0FBQztBQUd0RCxZQUFNLFNBQVMsS0FBSyxJQUFJLE1BQU0sS0FBSyxLQUFLLGlCQUFpQjtBQUN6RCxhQUFPLGVBQWUsS0FBSyxHQUFHO0FBQzlCLFdBQUssZUFBZSxJQUFJLE1BQU07QUFHOUIsWUFBTSxjQUFjLEtBQUssSUFDdEIsS0FBSyxLQUFLLElBQUkseUJBQXlCO0FBQUEsUUFDdEMsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsT0FBTztBQUFBLFFBQ1AsaUJBQWlCO0FBQUEsUUFDakIsU0FBUyxFQUFFLEdBQUcsSUFBSSxHQUFHLEVBQUU7QUFBQSxNQUN6QixDQUFDLEVBQ0EsVUFBVSxLQUFLLEdBQUc7QUFDckIsWUFBTSxnQkFBZ0IsS0FBSyxJQUN4QixLQUFLLE1BQU0sS0FBSyxxQkFBcUI7QUFBQSxRQUNwQyxZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxpQkFBaUI7QUFBQSxRQUNqQixTQUFTLEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRTtBQUFBLE1BQ3hCLENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRztBQUNyQixXQUFLLGVBQWUsSUFBSSxDQUFDLGFBQWEsYUFBYSxDQUFDO0FBR3BELFdBQUssa0JBQWtCLFFBQVEsS0FBSyxLQUFLLEtBQUssS0FBSyxZQUFZO0FBQy9ELFdBQUssa0JBQWtCLFFBQVEsS0FBSyxLQUFLLEtBQUssS0FBSyxZQUFZO0FBRy9ELFdBQUssa0JBQWtCLFFBQVEsS0FBSyxLQUFLLGVBQWU7QUFDeEQsV0FBSyxrQkFBa0IsVUFBVSxLQUFLLEtBQUssZUFBZTtBQUMxRCxXQUFLLGtCQUFrQixRQUFRLEtBQUssS0FBSyxlQUFlO0FBR3hELFdBQUssbUJBQW1CLE1BQU0sS0FBSyxLQUFLLEtBQUs7QUFDN0MsV0FBSyxtQkFBbUIsTUFBTSxLQUFLLEtBQUssS0FBSztBQUM3QyxXQUFLLG1CQUFtQixNQUFNLE1BQU0sS0FBSyxJQUFJO0FBQzdDLFdBQUssbUJBQW1CLE1BQU0sS0FBSyxLQUFLLElBQUk7QUFDNUMsV0FBSyxtQkFBbUIsTUFBTSxLQUFLLEtBQUssSUFBSTtBQUM1QyxXQUFLLG1CQUFtQixNQUFNLEtBQUssS0FBSyxJQUFJO0FBRzVDLFdBQUssbUJBQW1CO0FBR3hCLFdBQUssZUFBZSxJQUFJLENBQUMsS0FBSyxPQUFPLEtBQUssZUFBZSxDQUFDO0FBRzFELFdBQUssZ0JBQWdCLENBQUM7QUFDdEIsZUFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLGNBQWMsUUFBUSxLQUFLO0FBQ2xELGNBQU0sUUFBUTtBQUNkLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixlQUFLLGNBQWMsS0FBSztBQUFBLFlBQ3RCLFdBQVc7QUFBQSxZQUNYLEdBQUcsSUFBSTtBQUFBLFlBQ1AsT0FBTyxPQUFRLElBQUksSUFBSztBQUFBLFlBQ3hCLFNBQVUsSUFBSSxJQUFLLEtBQUs7QUFBQSxVQUMxQixDQUFDO0FBQUEsUUFDSDtBQUFBLE1BQ0Y7QUFHQSxXQUFLLFlBQVksQ0FBQztBQUNsQixlQUFTLElBQUksR0FBRyxJQUFJLElBQUksS0FBSztBQUMzQixhQUFLLFVBQVUsS0FBSztBQUFBLFVBQ2xCLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxVQUNuQixHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsVUFDbkIsS0FBSyxLQUFLLEtBQUssT0FBTyxJQUFJO0FBQUEsVUFDMUIsT0FBTyxNQUFNLEtBQUssT0FBTyxJQUFJO0FBQUEsUUFDL0IsQ0FBQztBQUFBLE1BQ0g7QUFHQSxZQUFNLFdBQVcsTUFBTTtBQUNyQixhQUFLLFFBQVEsS0FBSyxNQUFNLEtBQUssSUFBSztBQUNsQyxhQUFLLE1BQU0sV0FBVztBQUFBLE1BQ3hCO0FBQ0EsWUFBTSxZQUFZLE1BQU07QUFDdEIsYUFBSyxNQUFNLFlBQVk7QUFBQSxNQUN6QjtBQUNBLFlBQU0sYUFBYSxNQUFNO0FBQ3ZCLGFBQUssTUFBTSxhQUFhO0FBQUEsTUFDMUI7QUFDQSxZQUFNLGVBQWUsQ0FBQyxjQUFzQjtBQUMxQyxhQUFLLE1BQU0sa0JBQWtCLFNBQVM7QUFBQSxNQUN4QztBQUNBLFlBQU0sV0FBVyxDQUFDLEtBQWUsU0FBa0I7QUFDakQsYUFBSyxNQUFNLFdBQVcsSUFBSTtBQUFBLE1BQzVCO0FBRUEsV0FBSyxJQUFJLEdBQUcsZUFBZSxRQUFRO0FBQ25DLFdBQUssSUFBSSxHQUFHLG9CQUFvQixTQUFTO0FBQ3pDLFdBQUssSUFBSSxHQUFHLG1CQUFtQixVQUFVO0FBQ3pDLFdBQUssSUFBSSxHQUFHLGlCQUFpQixZQUFZO0FBQ3pDLFdBQUssSUFBSSxHQUFHLGlCQUFpQixRQUFRO0FBRXJDLFdBQUssa0JBQWtCO0FBQUEsUUFDckIsTUFBTSxLQUFLLElBQUksSUFBSSxlQUFlLFFBQVE7QUFBQSxRQUMxQyxNQUFNLEtBQUssSUFBSSxJQUFJLG9CQUFvQixTQUFTO0FBQUEsUUFDaEQsTUFBTSxLQUFLLElBQUksSUFBSSxtQkFBbUIsVUFBVTtBQUFBLFFBQ2hELE1BQU0sS0FBSyxJQUFJLElBQUksaUJBQWlCLFlBQVk7QUFBQSxRQUNoRCxNQUFNLEtBQUssSUFBSSxJQUFJLGlCQUFpQixRQUFRO0FBQUEsTUFDOUM7QUFHQSxXQUFLLHNCQUFzQixLQUFLLE1BQU0sT0FBTyxLQUFLLE1BQU0sTUFBTTtBQUM5RCxXQUFLLGdCQUFnQixDQUFDLGFBQWtDO0FBQ3RELGFBQUssc0JBQXNCLFNBQVMsT0FBTyxTQUFTLE1BQU07QUFBQSxNQUM1RDtBQUNBLFdBQUssTUFBTSxHQUFHLFVBQVUsS0FBSyxhQUFhO0FBRTFDLFdBQUssT0FBTyxLQUFLLFlBQVksTUFBTTtBQUNqQyxZQUFJLEtBQUssZUFBZTtBQUN0QixlQUFLLE1BQU0sSUFBSSxVQUFVLEtBQUssYUFBYTtBQUFBLFFBQzdDO0FBQ0EsbUJBQVcsU0FBUyxLQUFLLG1CQUFtQjtBQUMxQyxnQkFBTTtBQUFBLFFBQ1I7QUFDQSxhQUFLLG9CQUFvQixDQUFDO0FBQUEsTUFDNUIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLHNCQUE0QjtBQUNsQyxXQUFLLGdCQUFnQjtBQUFBO0FBQUEsUUFFbkIsRUFBRSxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksS0FBSyxJQUFJLEtBQUssT0FBTyxJQUFJLFNBQVMsQ0FBQyxNQUFNLEVBQUUsV0FBVztBQUFBO0FBQUEsUUFFN0UsRUFBRSxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxJQUFJLEtBQUssT0FBTyxJQUFJLFNBQVMsQ0FBQyxNQUFNLEVBQUUsUUFBUSxHQUFHLFNBQVM7QUFBQTtBQUFBLFFBRXZGLEVBQUUsSUFBSSxLQUFLLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLE9BQU8sSUFBSSxTQUFTLENBQUMsTUFBTSxFQUFFLFFBQVEsR0FBRyxTQUFTO0FBQUE7QUFBQSxRQUV2RixFQUFFLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxPQUFPLElBQUksU0FBUyxDQUFDLE1BQU0sRUFBRSxRQUFRLEdBQUcsV0FBVyxFQUFFLFFBQVEsR0FBRyxXQUFXLElBQUk7QUFBQTtBQUFBLFFBRXJILEVBQUUsSUFBSSxLQUFLLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLE9BQU8sSUFBSSxTQUFTLENBQUMsTUFBTSxFQUFFLFFBQVEsR0FBRyxTQUFTO0FBQUE7QUFBQSxRQUV2RixFQUFFLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxNQUFNLElBQUksS0FBSyxPQUFPLElBQUksU0FBUyxDQUFDLE1BQU0sRUFBRSxRQUFRLEdBQUcsU0FBUztBQUFBO0FBQUEsUUFFeEYsRUFBRSxJQUFJLE1BQU0sSUFBSSxLQUFLLElBQUksTUFBTSxJQUFJLEtBQUssT0FBTyxJQUFJLFNBQVMsQ0FBQyxNQUFNLEVBQUUsUUFBUSxHQUFHLFNBQVM7QUFBQTtBQUFBLFFBRXpGLEVBQUUsSUFBSSxLQUFLLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLE9BQU8sSUFBSSxTQUFTLENBQUMsTUFBTSxFQUFFLFFBQVEsR0FBRyxTQUFTO0FBQUE7QUFBQSxRQUV2RixFQUFFLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxPQUFPLElBQUksU0FBUyxDQUFDLE1BQU0sRUFBRSxRQUFRLEdBQUcsV0FBVyxJQUFJO0FBQUE7QUFBQSxRQUU3RixFQUFFLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxPQUFPLElBQUksU0FBUyxDQUFDLE1BQU0sRUFBRSxRQUFRLEdBQUcsV0FBVyxJQUFJO0FBQUE7QUFBQSxRQUU3RixFQUFFLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxPQUFPLElBQUksU0FBUyxDQUFDLE1BQU0sRUFBRSxRQUFRLEdBQUcsU0FBUztBQUFBO0FBQUEsUUFFdkYsRUFBRSxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxJQUFJLEtBQUssT0FBTyxJQUFJLFNBQVMsQ0FBQyxNQUFNLEVBQUUsUUFBUSxHQUFHLFNBQVM7QUFBQSxNQUN6RjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUFrQixJQUFhLElBQVksSUFBWSxHQUFXLEdBQVcsT0FBcUI7QUFDeEcsWUFBTSxZQUFZLEtBQUssSUFDcEIsS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksT0FBTztBQUFBLFFBQ2hDLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLFdBQVc7QUFBQSxRQUNYLE9BQU87QUFBQSxRQUNQLFFBQVE7QUFBQSxRQUNSLGlCQUFpQjtBQUFBLE1BQ25CLENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRztBQUVyQixZQUFNLFlBQVksS0FBSyxJQUNwQixLQUFLLElBQUksS0FBSyxJQUFJLElBQUksSUFBSSxtQkFBYztBQUFBLFFBQ3ZDLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLE9BQU87QUFBQSxRQUNQLGlCQUFpQjtBQUFBLFFBQ2pCLFNBQVMsRUFBRSxHQUFHLElBQUksR0FBRyxFQUFFO0FBQUEsTUFDekIsQ0FBQyxFQUNBLFVBQVUsS0FBSyxHQUFHO0FBRXJCLFlBQU0sV0FBVyxLQUFLLElBQ25CLEtBQUssSUFBSSxJQUFJLG1CQUFtQjtBQUFBLFFBQy9CLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLFdBQVc7QUFBQSxRQUNYLE9BQU87QUFBQSxRQUNQLGlCQUFpQjtBQUFBLFFBQ2pCLFNBQVMsRUFBRSxHQUFHLElBQUksR0FBRyxFQUFFO0FBQUEsTUFDekIsQ0FBQyxFQUNBLFVBQVUsS0FBSyxHQUFHLEVBQ2xCLFdBQVcsS0FBSztBQUVuQixXQUFLLGVBQWUsSUFBSSxDQUFDLFdBQVcsV0FBVyxRQUFRLENBQUM7QUFDeEQsV0FBSyxhQUFhLEVBQUUsSUFBSSxFQUFFLElBQUksSUFBSSxJQUFJLEdBQUcsR0FBRyxXQUFXLFdBQVcsU0FBUztBQUFBLElBQzdFO0FBQUEsSUFFUSxrQkFBa0IsSUFBYSxJQUFZLElBQVksT0FBcUI7QUFDbEYsWUFBTSxRQUFRLEtBQUssSUFBSSxPQUFPLEtBQUssSUFBSSxJQUFJLGNBQWMsQ0FBQyxFQUFFLGVBQWUsS0FBSyxHQUFHO0FBQ25GLFlBQU0sU0FBUyxLQUFLLElBQUksT0FBTyxLQUFLLElBQUksSUFBSSxjQUFjLENBQUMsRUFBRSxlQUFlLEtBQUssR0FBRztBQUVwRixZQUFNLFlBQVksS0FBSyxJQUNwQixLQUFLLElBQUksS0FBSyxJQUFJLE9BQU87QUFBQSxRQUN4QixZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWCxPQUFPO0FBQUEsUUFDUCxpQkFBaUI7QUFBQSxRQUNqQixTQUFTLEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRTtBQUFBLE1BQ3hCLENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRztBQUVyQixZQUFNLFdBQVcsS0FBSyxJQUNuQixLQUFLLElBQUksS0FBSyxJQUFJLGdDQUEyQjtBQUFBLFFBQzVDLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLE9BQU87QUFBQSxRQUNQLGlCQUFpQjtBQUFBLFFBQ2pCLFNBQVMsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsTUFDeEIsQ0FBQyxFQUNBLFVBQVUsS0FBSyxHQUFHO0FBRXJCLFdBQUssZUFBZSxJQUFJLENBQUMsT0FBTyxRQUFRLFdBQVcsUUFBUSxDQUFDO0FBQzVELFdBQUssYUFBYSxFQUFFLElBQUksRUFBRSxJQUFJLElBQUksSUFBSSxPQUFPLENBQUMsT0FBTyxNQUFNLEdBQUcsV0FBVyxTQUFTO0FBQUEsSUFDcEY7QUFBQSxJQUVRLG1CQUFtQixJQUFjLEdBQVcsR0FBVyxVQUF5QjtBQUN0RixZQUFNLFNBQVMsS0FBSyxJQUFJLE9BQU8sR0FBRyxHQUFHLGVBQWUsQ0FBQztBQUNyRCxhQUFPLGVBQWUsSUFBSSxFQUFFO0FBQzVCLFVBQUksQ0FBQyxVQUFVO0FBQ2IsZUFBTyxZQUFZLEtBQUssS0FBSyxDQUFDO0FBQUEsTUFDaEM7QUFFQSxZQUFNLFVBQVUsS0FBSyxJQUFJLFNBQVM7QUFDbEMsWUFBTSxTQUFTLFdBQVcsSUFBSSxJQUFJO0FBQ2xDLFlBQU0sU0FBUyxXQUFXLElBQUksS0FBSztBQUVuQyxZQUFNLFlBQVksS0FBSyxJQUNwQixLQUFLLFFBQVEsU0FBUyxHQUFHLElBQUk7QUFBQSxRQUM1QixZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWCxPQUFPO0FBQUEsTUFDVCxDQUFDLEVBQ0EsVUFBVSxLQUFLLEdBQUc7QUFFckIsWUFBTSxhQUFhLEtBQUssSUFDckIsS0FBSyxRQUFRLFNBQVMsR0FBRyxRQUFRO0FBQUEsUUFDaEMsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsT0FBTztBQUFBLE1BQ1QsQ0FBQyxFQUNBLFVBQVUsS0FBSyxHQUFHO0FBR3JCLFlBQU0sVUFBVSxLQUFLLElBQUksS0FBSyxHQUFHLEdBQUcsS0FBSyxFQUFFLEVBQUUsZUFBZSxFQUFFLGVBQWUsS0FBSyxDQUFDO0FBQ25GLGNBQVEsR0FBRyxlQUFlLE1BQU07QUFDOUIsYUFBSyxNQUFNLGtCQUFrQjtBQUM3QixhQUFLLElBQUksYUFBYSxFQUFFO0FBQ3hCLGFBQUssT0FBTyxJQUFJO0FBQUEsVUFDZCxTQUFTO0FBQUEsVUFDVCxRQUFRLE9BQU8sU0FBUztBQUFBLFVBQ3hCLFFBQVEsT0FBTyxTQUFTO0FBQUEsVUFDeEIsVUFBVTtBQUFBLFVBQ1YsTUFBTTtBQUFBLFVBQ04sTUFBTTtBQUFBLFFBQ1IsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUVELFdBQUssZUFBZSxJQUFJLENBQUMsUUFBUSxTQUFTLFdBQVcsWUFBWSxPQUFPLENBQUM7QUFDekUsV0FBSyxjQUFjLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRyxHQUFHLFVBQVUsUUFBUSxTQUFTLFdBQVcsWUFBWSxRQUFRO0FBQUEsSUFDakc7QUFBQSxJQUVRLHFCQUEyQjtBQUNqQyxZQUFNLFVBQTBHO0FBQUEsUUFDOUcsRUFBRSxTQUFTLFFBQVEsR0FBRyxLQUFLLE1BQU0sS0FBSyxNQUFNLEtBQUssS0FBSyxHQUFHLE9BQU8sR0FBRztBQUFBLFFBQ25FLEVBQUUsU0FBUyxRQUFRLEdBQUcsS0FBSyxNQUFNLEtBQUssTUFBTSxLQUFLLEtBQUssSUFBSSxPQUFPLEdBQUc7QUFBQSxRQUNwRSxFQUFFLFNBQVMsUUFBUSxHQUFHLEtBQUssTUFBTSxLQUFLLE1BQU0sS0FBSyxLQUFLLEdBQUcsT0FBTyxHQUFHO0FBQUEsUUFDbkUsRUFBRSxTQUFTLFFBQVEsR0FBRyxLQUFLLE1BQU0sS0FBSyxNQUFNLEtBQUssS0FBSyxJQUFJLE9BQU8sR0FBRztBQUFBLE1BQ3RFO0FBQ0EsaUJBQVcsS0FBSyxTQUFTO0FBQ3ZCLGNBQU0sU0FBUyxFQUFFLFFBQVEsSUFBSSxFQUFFLE9BQU8sS0FBSyxFQUFFLE9BQU87QUFDcEQsY0FBTSxTQUFTLEtBQUssSUFBSSxPQUFPLFFBQVEsRUFBRSxHQUFHLGNBQWMsRUFBRSxlQUFlLEtBQUssRUFBRSxFQUFFLFdBQVcsS0FBSztBQUNwRyxlQUFPLFNBQVMsRUFBRSxRQUFRLEVBQUU7QUFDNUIsYUFBSyxlQUFlLElBQUksTUFBTTtBQUM5QixhQUFLLGFBQWEsS0FBSztBQUFBLFVBQ3JCO0FBQUEsVUFDQSxTQUFTLEVBQUU7QUFBQSxVQUNYLEdBQUcsRUFBRTtBQUFBLFVBQ0wsTUFBTSxFQUFFO0FBQUEsVUFDUixNQUFNLEVBQUU7QUFBQSxVQUNSLEtBQUssRUFBRTtBQUFBLFVBQ1AsT0FBTyxFQUFFO0FBQUEsUUFDWCxDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxJQUVRLHNCQUFzQixPQUFlLE9BQXFCO0FBQ2hFLFVBQUksQ0FBQyxLQUFLLFdBQVcsQ0FBQyxLQUFLLGVBQWdCO0FBRzNDLFlBQU0sVUFBVSxLQUFLLElBQUksUUFBUSxNQUFNLFFBQVEsSUFBSTtBQUNuRCxXQUFLLFFBQVEsWUFBWSxRQUFRLEdBQUcsUUFBUSxDQUFDLEVBQUUsU0FBUyxPQUFPO0FBRy9ELFlBQU0sYUFBYSxRQUFRO0FBQzNCLFlBQU0sVUFBVSxhQUFhLE1BQU0sUUFBUSxNQUFNLEtBQUs7QUFDdEQsWUFBTSxhQUFhLGFBQWEsS0FBSztBQUNyQyxZQUFNLFdBQVc7QUFFakIsWUFBTSxTQUFTLEtBQUssSUFBSSxLQUFLLFFBQVEsV0FBVyxDQUFDO0FBQ2pELFlBQU0sU0FBUyxLQUFLLElBQUksS0FBSyxRQUFRLFVBQVUsVUFBVTtBQUV6RCxZQUFNLFFBQVEsS0FBSyxJQUFJLFNBQVMsU0FBUyxTQUFTLE9BQU87QUFDekQsWUFBTSxXQUFXLFVBQVU7QUFDM0IsWUFBTSxXQUFXLFVBQVU7QUFFM0IsV0FBSyxlQUFlLFNBQVMsS0FBSztBQUNsQyxXQUFLLGVBQWU7QUFBQSxTQUNqQixRQUFRLFlBQVk7QUFBQSxRQUNyQixXQUFXLFNBQVMsWUFBWTtBQUFBLE1BQ2xDO0FBQUEsSUFDRjtBQUFBLElBRU8sT0FBTyxPQUFlLFNBQXVCO0FBQ2xELFlBQU0sS0FBSyxLQUFLLElBQUksVUFBVSxLQUFNLEdBQUc7QUFDdkMsV0FBSyxXQUFXO0FBRWhCLFdBQUssSUFBSSxLQUFLLEVBQUU7QUFDaEIsWUFBTSxPQUFPLEtBQUssSUFBSSxZQUFZO0FBRWxDLFdBQUssdUJBQXVCLE1BQU0sRUFBRTtBQUNwQyxXQUFLLFdBQVcsSUFBSTtBQUNwQixXQUFLLGNBQWMsSUFBSTtBQUN2QixXQUFLLGNBQWMsSUFBSTtBQUN2QixXQUFLLG1CQUFtQixNQUFNLEVBQUU7QUFDaEMsV0FBSyxzQkFBc0IsSUFBSTtBQUMvQixXQUFLLFlBQVksTUFBTSxFQUFFO0FBQUEsSUFDM0I7QUFBQSxJQUVRLHVCQUF1QixNQUEwQixJQUFrQjtBQUN6RSxXQUFLLFNBQVMsTUFBTTtBQUNwQixXQUFLLE1BQU0sTUFBTTtBQUdqQixpQkFBVyxPQUFPLEtBQUssZUFBZTtBQUNwQyxhQUFLLFNBQVMsVUFBVSxJQUFJLFFBQVEsSUFBSSxTQUFVLElBQUk7QUFDdEQsYUFBSyxTQUFTLFlBQVksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFO0FBRXhELGFBQUssU0FBUyxVQUFVLElBQUksUUFBUSxHQUFHLFVBQVUsSUFBSTtBQUNyRCxhQUFLLFNBQVMsWUFBWSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLEVBQUU7QUFHeEQsY0FBTSxPQUFPLElBQUksUUFBUSxJQUFJO0FBQzdCLGNBQU0sVUFBVSxPQUFPO0FBQ3ZCLGNBQU0sYUFBYSxVQUFVLFVBQVc7QUFDeEMsY0FBTSxhQUFhLFVBQVUsS0FBSyxJQUFJLEdBQUcsT0FBTyxPQUFPLEVBQUUsSUFBSTtBQUM3RCxhQUFLLFNBQVMsVUFBVSxJQUFJLFFBQVEsR0FBRyxZQUFZLFVBQVU7QUFDN0QsYUFBSyxTQUFTLFlBQVksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFO0FBRXhELFlBQUksU0FBUztBQUNYLGVBQUssU0FBUyxVQUFVLEtBQUssSUFBSSxHQUFHLElBQUksUUFBUSxFQUFFLEdBQUcsU0FBVSxJQUFJO0FBQ25FLGVBQUssU0FBUyxZQUFZLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksRUFBRTtBQUFBLFFBQzFEO0FBQUEsTUFDRjtBQUdBLFlBQU0sWUFBWTtBQUFBLFFBQ2hCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLEdBQUc7QUFBQSxRQUN4QixFQUFFLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxHQUFHO0FBQUEsUUFDeEIsRUFBRSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRztBQUFBLFFBQ3hCLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLEdBQUc7QUFBQSxRQUN6QixFQUFFLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxHQUFHO0FBQUEsTUFDMUI7QUFDQSxpQkFBVyxLQUFLLFdBQVc7QUFDekIsYUFBSyxTQUFTLFVBQVUsU0FBVSxDQUFDO0FBQ25DLGFBQUssU0FBUyxXQUFXLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxJQUFJLENBQUM7QUFDMUMsYUFBSyxTQUFTLFVBQVUsU0FBVSxDQUFDO0FBQ25DLGFBQUssU0FBUyxXQUFXLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQUEsTUFDeEM7QUFHQSxpQkFBVyxLQUFLLEtBQUssZUFBZTtBQUNsQyxjQUFNLE1BQU0sS0FBSyxjQUFjLEVBQUUsU0FBUztBQUMxQyxjQUFNLE9BQU8sSUFBSSxRQUFRLElBQUk7QUFDN0IsWUFBSSxRQUFRLElBQUs7QUFFakIsY0FBTSxhQUFhLEtBQUssSUFBSSxLQUFLLE1BQU0sT0FBTyxFQUFFO0FBQ2hELFVBQUUsS0FBSyxFQUFFLElBQUksS0FBSyxFQUFFLFFBQVEsY0FBYztBQUUxQyxjQUFNLEtBQUssSUFBSSxLQUFLLElBQUk7QUFDeEIsY0FBTSxLQUFLLElBQUksS0FBSyxJQUFJO0FBQ3hCLGNBQU0sTUFBTSxLQUFLLE1BQU0sSUFBSSxFQUFFLEtBQUs7QUFDbEMsY0FBTSxLQUFLLENBQUMsS0FBSztBQUNqQixjQUFNLEtBQUssS0FBSztBQUVoQixjQUFNLEtBQUssSUFBSSxLQUFLLEtBQUssRUFBRSxJQUFJLEtBQUssRUFBRTtBQUN0QyxjQUFNLEtBQUssSUFBSSxLQUFLLEtBQUssRUFBRSxJQUFJLEtBQUssRUFBRTtBQUV0QyxhQUFLLE1BQU0sVUFBVSxVQUFVLElBQUk7QUFDbkMsYUFBSyxNQUFNLFdBQVcsSUFBSSxJQUFJLEdBQUc7QUFBQSxNQUNuQztBQUFBLElBQ0Y7QUFBQSxJQUVRLFdBQVcsTUFBZ0M7QUFDakQsV0FBSyxTQUFTLE1BQU07QUFFcEIsaUJBQVcsTUFBTSxDQUFDLFFBQVEsTUFBTSxHQUFnQjtBQUM5QyxjQUFNLE1BQU0sS0FBSyxhQUFhLEVBQUU7QUFDaEMsY0FBTSxJQUFJLEtBQUssT0FBTyxFQUFFO0FBQ3hCLFlBQUksQ0FBQyxJQUFLO0FBRVYsY0FBTSxPQUFPLElBQUksS0FBSyxJQUFJLElBQUk7QUFDOUIsY0FBTSxNQUFNLElBQUksS0FBSyxJQUFJLElBQUk7QUFHN0IsY0FBTSxhQUFhLEVBQUUsY0FDakIsV0FDQSxFQUFFLFVBQ0EsV0FDQTtBQUNOLGFBQUssU0FBUyxVQUFVLFNBQVUsSUFBSTtBQUN0QyxhQUFLLFNBQVMsZ0JBQWdCLE9BQU8sSUFBSSxNQUFNLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksRUFBRTtBQUM3RSxhQUFLLFNBQVMsVUFBVSxZQUFZLElBQUk7QUFDeEMsYUFBSyxTQUFTLGdCQUFnQixPQUFPLEdBQUcsTUFBTSxHQUFHLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLEVBQUU7QUFHM0UsYUFBSyxTQUFTLFVBQVUsU0FBVSxDQUFDO0FBQ25DLGFBQUssU0FBUyxnQkFBZ0IsT0FBTyxHQUFHLE1BQU0sR0FBRyxJQUFJLElBQUksR0FBRyxJQUFJLElBQUksR0FBRyxDQUFDO0FBR3hFLGNBQU0sU0FBUyxJQUFJLElBQUk7QUFDdkIsY0FBTSxTQUFTLElBQUksSUFBSTtBQUN2QixjQUFNLFlBQVksS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJLEdBQUcsRUFBRSxVQUFVLEdBQUcsQ0FBQztBQUM3RCxjQUFNLFNBQVMsU0FBUztBQUN4QixjQUFNLFdBQVcsTUFBTSxLQUFLLFNBQVM7QUFFckMsY0FBTSxZQUFZLEVBQUUsVUFBVSxVQUFXO0FBQ3pDLGNBQU0sZUFBZSxFQUFFLFVBQVUsVUFBVztBQUM1QyxhQUFLLFNBQVMsVUFBVSxXQUFXLElBQUk7QUFDdkMsYUFBSyxTQUFTLGdCQUFnQixPQUFPLEdBQUcsVUFBVSxRQUFRLFFBQVEsQ0FBQztBQUduRSxhQUFLLFNBQVMsVUFBVSxHQUFHLGNBQWMsSUFBSTtBQUM3QyxjQUFNLGFBQWEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFNBQVMsRUFBRSxDQUFDO0FBQ3RELGlCQUFTLElBQUksR0FBRyxJQUFJLFlBQVksS0FBSztBQUNuQyxnQkFBTSxLQUFLLFdBQVcsS0FBSyxJQUFJO0FBQy9CLGNBQUksS0FBSyxNQUFNLElBQUksSUFBSSxHQUFJO0FBQzNCLGdCQUFNLFlBQVksS0FBSyxJQUFJLEtBQUssVUFBVSxNQUFNLElBQUksT0FBTyxPQUFPLFNBQVMsSUFBSSxFQUFFLElBQUk7QUFDckYsZUFBSyxTQUFTLFlBQVksT0FBTyxLQUFLLFdBQVcsSUFBSSxPQUFPLE1BQU0sV0FBVyxFQUFFO0FBQy9FLGVBQUssU0FBUyxZQUFZLE9BQU8sTUFBTSxXQUFXLEtBQUssR0FBRyxPQUFPLE1BQU0sV0FBVyxLQUFLLENBQUM7QUFBQSxRQUMxRjtBQUdBLGNBQU0sU0FBUyxPQUFPLFNBQVMsT0FBTyxLQUFLLE9BQU8sSUFBSSxJQUFJO0FBQzFELGNBQU0sV0FBVyxNQUFNO0FBQ3ZCLGNBQU0sU0FBUyxJQUFJLElBQUk7QUFDdkIsYUFBSyxTQUFTLFVBQVUsU0FBVSxJQUFJO0FBQ3RDLGFBQUssU0FBUyxnQkFBZ0IsUUFBUSxVQUFVLEdBQUcsUUFBUSxDQUFDO0FBQzVELGNBQU0sT0FBTyxVQUFVLEVBQUUsVUFBVTtBQUNuQyxjQUFNLFNBQVMsRUFBRSxXQUFXLEtBQUssV0FBVyxFQUFFLFdBQVcsS0FBSyxXQUFXO0FBQ3pFLGFBQUssU0FBUyxVQUFVLFFBQVEsQ0FBQztBQUNqQyxhQUFLLFNBQVMsZ0JBQWdCLFNBQVMsR0FBRyxZQUFZLFNBQVMsT0FBTyxHQUFHLE1BQU0sQ0FBQztBQUdoRixZQUFJLEVBQUUsU0FBUztBQUNiLGdCQUFNLFNBQVMsS0FBSyxJQUFJLEtBQUssVUFBVSxDQUFDLElBQUksS0FBSztBQUNqRCxlQUFLLE1BQU0sVUFBVSxHQUFHLFVBQVUsTUFBTSxRQUFRLElBQUk7QUFDcEQsZUFBSyxNQUFNO0FBQUEsWUFDVCxPQUFPLEtBQUssUUFBUTtBQUFBLFlBQ3BCLE1BQU0sS0FBSyxRQUFRO0FBQUEsWUFDbkIsSUFBSSxJQUFJLEtBQUssUUFBUTtBQUFBLFlBQ3JCLElBQUksSUFBSSxLQUFLLFFBQVE7QUFBQSxZQUNyQjtBQUFBLFVBQ0Y7QUFFQSxtQkFBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDMUIsa0JBQU0sTUFBTSxLQUFLLFVBQVUsTUFBTSxJQUFJO0FBQ3JDLGtCQUFNLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxJQUFJO0FBQzdDLGtCQUFNLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSSxNQUFNLEdBQUcsS0FBSyxJQUFJLElBQUk7QUFDbkQsaUJBQUssTUFBTSxVQUFVLFVBQVUsSUFBSTtBQUNuQyxpQkFBSyxNQUFNLFdBQVcsSUFBSSxJQUFJLE1BQU0sUUFBUSxDQUFDO0FBQUEsVUFDL0M7QUFBQSxRQUNGO0FBR0EsWUFBSSxVQUFVLFFBQVEsR0FBRyxFQUFFLE9BQU8sWUFBTyxFQUFFLFlBQVksUUFBUSxDQUFDLENBQUMsR0FBRztBQUNwRSxZQUFJLEVBQUUsYUFBYTtBQUNqQixjQUFJLFNBQVMsV0FBVyxJQUFJO0FBQzVCLGNBQUksU0FBUyxRQUFRLGVBQWUsS0FBSyxNQUFNLEVBQUUsWUFBWSxDQUFDLEdBQUc7QUFBQSxRQUNuRSxXQUFXLEVBQUUsU0FBUztBQUNwQixjQUFJLFNBQVMsV0FBVyxJQUFJO0FBQzVCLGNBQUksU0FBUyxRQUFRLDJCQUFzQjtBQUFBLFFBQzdDLE9BQU87QUFDTCxjQUFJLFNBQVMsV0FBVyxLQUFLO0FBQUEsUUFDL0I7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsY0FBYyxNQUFnQztBQUNwRCxpQkFBVyxPQUFPLENBQUMsUUFBUSxVQUFVLE1BQU0sR0FBZ0I7QUFDekQsY0FBTSxNQUFNLEtBQUssYUFBYSxHQUFHO0FBQ2pDLGNBQU0sSUFBSSxLQUFLLFFBQVEsR0FBRztBQUMxQixZQUFJLENBQUMsSUFBSztBQUdWLFlBQUksUUFBUTtBQUNaLFlBQUksRUFBRSxXQUFXLElBQUk7QUFDbkIsa0JBQVE7QUFBQSxRQUNWLFdBQVcsRUFBRSxVQUFVLElBQUk7QUFDekIsa0JBQVE7QUFBQSxRQUNWO0FBQ0EsbUJBQVcsUUFBUSxJQUFJLE9BQU87QUFDNUIsY0FBSSxLQUFLLE1BQU0sU0FBUyxPQUFPLEtBQUssR0FBRztBQUNyQyxpQkFBSyxTQUFTLEtBQUs7QUFBQSxVQUNyQjtBQUFBLFFBQ0Y7QUFFQSxjQUFNLFlBQ0osRUFBRSxXQUFXLFlBQ1QsYUFDQSxFQUFFLFdBQVcsU0FDWCxTQUNBLEVBQUUsV0FBVyxZQUNYLFlBQ0E7QUFDVixZQUFJLFNBQVMsUUFBUSxTQUFTLEtBQUssTUFBTSxFQUFFLFFBQVEsQ0FBQyxpQkFBWSxLQUFLLE1BQU0sRUFBRSxNQUFNLENBQUMsTUFBTSxTQUFTLEdBQUc7QUFDdEcsWUFBSSxTQUFTO0FBQUEsVUFDWCxFQUFFLFdBQVcsWUFBWSxjQUFjLEVBQUUsV0FBVyxTQUFTLGNBQWM7QUFBQSxRQUM3RTtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxjQUFjLE1BQWdDO0FBQ3BELGlCQUFXLE1BQU0sQ0FBQyxNQUFNLE1BQU0sTUFBTSxNQUFNLE1BQU0sSUFBSSxHQUFpQjtBQUNuRSxjQUFNLE1BQU0sS0FBSyxjQUFjLEVBQUU7QUFDakMsY0FBTSxLQUFLLEtBQUssUUFBUSxFQUFFO0FBQzFCLFlBQUksQ0FBQyxJQUFLO0FBRVYsWUFBSSxPQUFPLFNBQVMsR0FBRyxPQUFPLElBQUksQ0FBQztBQUVuQyxjQUFNLFNBQVMsSUFBSSxXQUFXLElBQUksSUFBSSxJQUFJLElBQUk7QUFDOUMsY0FBTSxTQUFTLElBQUksV0FBVyxJQUFJLElBQUksS0FBSyxJQUFJO0FBRS9DLFlBQUksUUFBUSxNQUFNO0FBQ2xCLGNBQU0sVUFBVSxHQUFHLE9BQU8sVUFBVztBQUNyQyxjQUFNLFlBQVksR0FBRyxPQUFPLFVBQVc7QUFDdkMsWUFBSSxRQUFRLFVBQVUsU0FBUyxJQUFJO0FBQ25DLFlBQUksUUFBUSxnQkFBZ0IsU0FBUyxJQUFJLFNBQVMsSUFBSSxJQUFJLElBQUksQ0FBQztBQUMvRCxZQUFJLFFBQVEsVUFBVSxHQUFHLFdBQVcsQ0FBQztBQUNyQyxZQUFJLFFBQVEsa0JBQWtCLFNBQVMsSUFBSSxTQUFTLElBQUksSUFBSSxJQUFJLENBQUM7QUFFakUsWUFBSSxXQUFXLFFBQVEsR0FBRyxPQUFPLFNBQVMsTUFBTTtBQUNoRCxZQUFJLFdBQVcsU0FBUyxHQUFHLE9BQU8sWUFBWSxTQUFTO0FBQUEsTUFDekQ7QUFBQSxJQUNGO0FBQUEsSUFFUSxtQkFBbUIsTUFBMEIsSUFBa0I7QUFDckUsWUFBTSxPQUFPLEtBQUs7QUFDbEIsaUJBQVcsUUFBUSxLQUFLLGNBQWM7QUFDcEMsYUFBSyxPQUFPLFdBQVcsSUFBSTtBQUMzQixZQUFJLENBQUMsS0FBTTtBQUVYLGFBQUssT0FBTyxLQUFLLEtBQUssTUFBTSxLQUFLLFFBQVE7QUFDekMsYUFBSyxPQUFPLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLFVBQVUsTUFBTSxLQUFLLElBQUksSUFBSTtBQUVwRSxZQUFJLEtBQUssT0FBTyxLQUFLLEtBQUssTUFBTTtBQUM5QixlQUFLLE1BQU07QUFDWCxlQUFLLE9BQU8sU0FBUyxJQUFJO0FBQUEsUUFDM0IsV0FBVyxLQUFLLE9BQU8sS0FBSyxLQUFLLE1BQU07QUFDckMsZUFBSyxNQUFNO0FBQ1gsZUFBSyxPQUFPLFNBQVMsS0FBSztBQUFBLFFBQzVCO0FBR0EsY0FBTSxRQUFRLEtBQUssT0FBTyxJQUFJLEtBQUssTUFBTTtBQUN6QyxhQUFLLE1BQU0sVUFBVSxHQUFHLFVBQVUsSUFBSTtBQUN0QyxhQUFLLE1BQU0sWUFBWSxPQUFPLEtBQUssT0FBTyxJQUFJLEdBQUcsUUFBUSxLQUFLLE1BQU0sSUFBSSxLQUFLLE9BQU8sSUFBSSxDQUFDO0FBQ3pGLGFBQUssTUFBTSxZQUFZLE9BQU8sS0FBSyxPQUFPLElBQUksR0FBRyxRQUFRLEtBQUssTUFBTSxJQUFJLEtBQUssT0FBTyxJQUFJLENBQUM7QUFBQSxNQUMzRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLHNCQUFzQixNQUFnQztBQUM1RCxXQUFLLGdCQUFnQixNQUFNO0FBQzNCLFVBQUksS0FBSyxXQUFXLGFBQWEsQ0FBQyxLQUFLLGVBQWdCO0FBRXZELFlBQU0sVUFBVSxlQUFlLEtBQUssWUFBWTtBQUNoRCxVQUFJLENBQUMsU0FBUyxnQkFBaUI7QUFFL0IsWUFBTSxNQUFNLEtBQUssY0FBYyxRQUFRLGVBQWU7QUFDdEQsVUFBSSxDQUFDLElBQUs7QUFFVixZQUFNLFNBQVMsS0FBSyxJQUFJLEtBQUssVUFBVSxDQUFDLElBQUksS0FBSztBQUNqRCxZQUFNLFNBQVMsS0FBSyxRQUFRO0FBQzVCLFdBQUssZ0JBQWdCLFVBQVUsR0FBRyxVQUFVLE9BQU8sUUFBUSxJQUFJO0FBQy9ELFdBQUssZ0JBQWdCLGFBQWEsSUFBSSxHQUFHLElBQUksR0FBRyxNQUFNO0FBQ3RELFdBQUssZ0JBQWdCLFVBQVUsR0FBRyxVQUFVLEdBQUc7QUFDL0MsV0FBSyxnQkFBZ0IsYUFBYSxJQUFJLEdBQUcsSUFBSSxHQUFHLFNBQVMsQ0FBQztBQUFBLElBQzVEO0FBQUEsSUFFUSxZQUFZLE1BQTBCLElBQWtCO0FBQzlELFdBQUssV0FBVyxNQUFNO0FBQ3RCLFlBQU0sT0FBTyxLQUFLLE9BQU87QUFDekIsVUFBSSxRQUFRLEtBQU07QUFFbEIsWUFBTSxJQUFJLEtBQUssTUFBTTtBQUNyQixZQUFNLElBQUksS0FBSyxNQUFNO0FBQ3JCLFlBQU0sY0FBYyxLQUFLLE1BQU0sS0FBSyxVQUFVLFNBQVMsSUFBSTtBQUMzRCxXQUFLLFdBQVcsVUFBVSxLQUFLLFVBQVUsT0FBTyxPQUFPLElBQUk7QUFFM0QsZUFBUyxJQUFJLEdBQUcsSUFBSSxhQUFhLEtBQUs7QUFDcEMsY0FBTSxJQUFJLEtBQUssVUFBVSxDQUFDO0FBQzFCLFVBQUUsS0FBSyxFQUFFLFFBQVEsT0FBTztBQUN4QixVQUFFLEtBQUssRUFBRSxRQUFRO0FBQ2pCLFlBQUksRUFBRSxJQUFJLElBQUksSUFBSTtBQUNoQixZQUFFLElBQUk7QUFDTixZQUFFLElBQUksS0FBSyxPQUFPLEtBQUssSUFBSTtBQUFBLFFBQzdCO0FBQ0EsWUFBSSxFQUFFLElBQUksS0FBSztBQUNiLFlBQUUsSUFBSSxJQUFJO0FBQUEsUUFDWjtBQUNBLGFBQUssV0FBVyxZQUFZLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsTUFBTSxNQUFNLEVBQUUsSUFBSSxFQUFFLEdBQUc7QUFBQSxNQUN2RTtBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUN6d0JBLHFCQUF5QjtBQUd6QixNQUFPLHdCQUFRLGFBQUFDOzs7QUNzQlIsTUFBTSxzQkFBTixjQUFrQyxzQkFBd0I7QUFBQSxJQUN4RCxTQUFzQjtBQUFBLElBQ3RCLE1BQU07QUFBQSxJQUNHLFVBQVU7QUFBQSxJQUNuQixXQUFXO0FBQUEsSUFDRixpQkFBaUI7QUFBQSxJQUMxQixpQkFBaUI7QUFBQSxJQUNSLG9CQUFvQjtBQUFBLElBQzdCLFFBQVE7QUFBQSxJQUNSLFlBQVk7QUFBQSxJQUNaLFNBQVM7QUFBQSxJQUNULGtCQUF5QjtBQUFBLElBQ3pCLGlCQUFpQjtBQUFBLElBQ2pCLGVBQWU7QUFBQSxJQUNmLGlCQUFpQjtBQUFBLElBQ2pCLFVBQVU7QUFBQSxJQUNWLFlBQVk7QUFBQSxJQUVaLGFBQWE7QUFBQSxJQUNiLGNBQWM7QUFBQSxJQUNkLGNBQWM7QUFBQSxJQUVkO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUVDLGFBQWEsb0JBQUksSUFBa0I7QUFBQSxJQUNuQyx3QkFBd0I7QUFBQSxJQUN4QixvQkFBb0I7QUFBQSxJQUNwQixnQkFBZ0I7QUFBQSxJQUNoQix1QkFBdUI7QUFBQSxJQUN2QixtQkFBbUI7QUFBQSxJQUUzQixjQUFjO0FBQ1osWUFBTTtBQUNOLFdBQUssVUFBVSxLQUFLLHFCQUFxQixJQUFJO0FBQzdDLFdBQUssU0FBUyxLQUFLLG9CQUFvQjtBQUN2QyxXQUFLLFVBQVUsS0FBSyxxQkFBcUI7QUFBQSxJQUMzQztBQUFBLElBRVEscUJBQXFCLGlCQUF5RDtBQUNwRixhQUFPO0FBQUEsUUFDTCxJQUFJLEVBQUUsSUFBSSxNQUFNLE1BQU0sc0JBQXNCLFlBQVksV0FBVyxNQUFNLGlCQUFpQixVQUFVLEVBQUU7QUFBQSxRQUN0RyxJQUFJLEVBQUUsSUFBSSxNQUFNLE1BQU0sc0JBQXNCLFlBQVksV0FBVyxNQUFNLE1BQU0sVUFBVSxFQUFFO0FBQUEsUUFDM0YsSUFBSSxFQUFFLElBQUksTUFBTSxNQUFNLHNCQUFzQixZQUFZLFlBQVksTUFBTSxPQUFPLFVBQVUsRUFBRTtBQUFBLFFBQzdGLElBQUksRUFBRSxJQUFJLE1BQU0sTUFBTSwwQkFBMEIsWUFBWSxZQUFZLE1BQU0saUJBQWlCLFVBQVUsRUFBRTtBQUFBLFFBQzNHLElBQUksRUFBRSxJQUFJLE1BQU0sTUFBTSxzQkFBc0IsWUFBWSxVQUFVLE1BQU0saUJBQWlCLFVBQVUsRUFBRTtBQUFBLFFBQ3JHLElBQUksRUFBRSxJQUFJLE1BQU0sTUFBTSwwQkFBMEIsWUFBWSxZQUFZLE1BQU0sTUFBTSxVQUFVLEVBQUU7QUFBQSxNQUNsRztBQUFBLElBQ0Y7QUFBQSxJQUVRLHNCQUFtRDtBQUN6RCxhQUFPO0FBQUEsUUFDTCxNQUFNO0FBQUEsVUFDSixJQUFJO0FBQUEsVUFDSixNQUFNO0FBQUEsVUFDTixRQUFRO0FBQUEsVUFDUixVQUFVO0FBQUEsVUFDVixTQUFTO0FBQUEsVUFDVCxhQUFhO0FBQUEsVUFDYixhQUFhO0FBQUEsVUFDYixTQUFTO0FBQUEsVUFDVCxjQUFjO0FBQUEsVUFDZCxnQkFBZ0I7QUFBQSxRQUNsQjtBQUFBLFFBQ0EsTUFBTTtBQUFBLFVBQ0osSUFBSTtBQUFBLFVBQ0osTUFBTTtBQUFBLFVBQ04sUUFBUTtBQUFBLFVBQ1IsVUFBVTtBQUFBLFVBQ1YsU0FBUztBQUFBLFVBQ1QsYUFBYTtBQUFBLFVBQ2IsYUFBYTtBQUFBLFVBQ2IsU0FBUztBQUFBLFVBQ1QsY0FBYztBQUFBLFVBQ2QsZ0JBQWdCO0FBQUEsUUFDbEI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsdUJBQW9EO0FBQzFELGFBQU87QUFBQSxRQUNMLE1BQU0sRUFBRSxJQUFJLFFBQVEsTUFBTSxpQkFBaUIsVUFBVSxJQUFJLFFBQVEsR0FBRyxRQUFRLFVBQVU7QUFBQSxRQUN0RixRQUFRLEVBQUUsSUFBSSxVQUFVLE1BQU0saUJBQWlCLFVBQVUsSUFBSSxRQUFRLElBQUksUUFBUSxVQUFVO0FBQUEsUUFDM0YsTUFBTSxFQUFFLElBQUksUUFBUSxNQUFNLGlCQUFpQixVQUFVLElBQUksUUFBUSxJQUFJLFFBQVEsVUFBVTtBQUFBLE1BQ3pGO0FBQUEsSUFDRjtBQUFBLElBRU8sYUFBYSxNQUFvQjtBQUN0QyxVQUFJLE9BQU8sU0FBUyxJQUFJLEtBQUssT0FBTyxLQUFLLFdBQVc7QUFDbEQsYUFBSyxZQUFZLEtBQUssTUFBTSxJQUFJO0FBQUEsTUFDbEM7QUFBQSxJQUNGO0FBQUEsSUFFTyxhQUFhLGVBQWUsT0FBYTtBQUM5QyxXQUFLLFNBQVM7QUFDZCxXQUFLLE1BQU07QUFDWCxXQUFLLFdBQVc7QUFDaEIsV0FBSyxpQkFBaUIsS0FBSztBQUMzQixXQUFLLFFBQVE7QUFDYixXQUFLLFNBQVM7QUFDZCxXQUFLLGtCQUFrQjtBQUN2QixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLHVCQUF1QjtBQUM1QixXQUFLLFVBQVU7QUFDZixXQUFLLFlBQVk7QUFDakIsV0FBSyxvQkFBb0I7QUFDekIsV0FBSyxXQUFXLE1BQU07QUFFdEIsWUFBTSxjQUFjLENBQUMsZ0JBQWdCLENBQUMsS0FBSztBQUMzQyxXQUFLLGlCQUFpQjtBQUN0QixXQUFLLGVBQWU7QUFFcEIsV0FBSyxVQUFVLEtBQUsscUJBQXFCLENBQUMsV0FBVztBQUNyRCxXQUFLLFNBQVMsS0FBSyxvQkFBb0I7QUFDdkMsV0FBSyxVQUFVLEtBQUsscUJBQXFCO0FBRXpDLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFBQSxJQUM5QztBQUFBLElBRU8sa0JBQXdCO0FBQzdCLFVBQUksQ0FBQyxLQUFLLGVBQWdCO0FBQzFCLFlBQU0sVUFBVSxlQUFlLEtBQUssWUFBWTtBQUNoRCxVQUFJLFNBQVMscUJBQXFCLENBQUMsS0FBSyxRQUFRLFFBQVEsaUJBQWlCLEVBQUUsTUFBTTtBQUMvRTtBQUFBLE1BQ0Y7QUFDQSxXQUFLO0FBQ0wsVUFBSSxLQUFLLGdCQUFnQixlQUFlLFFBQVE7QUFDOUMsYUFBSyxlQUFlO0FBQUEsTUFDdEIsT0FBTztBQUNMLGFBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFBQSxNQUM5QztBQUFBLElBQ0Y7QUFBQSxJQUVPLGVBQXFCO0FBQzFCLFVBQUksQ0FBQyxLQUFLLGVBQWdCO0FBRTFCLFdBQUssUUFBUSxHQUFHLE9BQU87QUFDdkIsV0FBSyxRQUFRLEdBQUcsT0FBTztBQUN2QixXQUFLLFFBQVEsR0FBRyxPQUFPO0FBQ3ZCLFdBQUssUUFBUSxHQUFHLE9BQU87QUFDdkIsV0FBSyxRQUFRLEdBQUcsT0FBTztBQUN2QixXQUFLLGVBQWU7QUFBQSxJQUN0QjtBQUFBLElBRVEsaUJBQXVCO0FBQzdCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssd0JBQXdCO0FBQzdCLFdBQUssS0FBSyxTQUFTLDJEQUFzRCxNQUFNO0FBQy9FLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFBQSxJQUM5QztBQUFBLElBRU8sYUFBYSxJQUF1QjtBQUN6QyxVQUFJLEtBQUssV0FBVyxVQUFXLFFBQU87QUFDdEMsWUFBTSxTQUFTLEtBQUssUUFBUSxFQUFFO0FBQzlCLFVBQUksQ0FBQyxPQUFRLFFBQU87QUFFcEIsYUFBTyxPQUFPLENBQUMsT0FBTztBQUN0QixXQUFLLEtBQUssaUJBQWlCLElBQUksT0FBTyxJQUFJO0FBRTFDLFVBQUksS0FBSyxnQkFBZ0I7QUFDdkIsY0FBTSxVQUFVLGVBQWUsS0FBSyxZQUFZO0FBQ2hELFlBQUksU0FBUyxzQkFBc0IsTUFBTSxPQUFPLE1BQU07QUFDcEQsZUFBSztBQUNMLGNBQUksS0FBSyxnQkFBZ0IsZUFBZSxRQUFRO0FBQzlDLGlCQUFLLGVBQWU7QUFBQSxVQUN0QjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBRUEsV0FBSyxLQUFLLGdCQUFnQixLQUFLLFlBQVksQ0FBQztBQUM1QyxhQUFPLE9BQU87QUFBQSxJQUNoQjtBQUFBLElBRU8sVUFBVSxHQUFrQjtBQUNqQyxXQUFLLFNBQVM7QUFDZCxXQUFLLEtBQUssZ0JBQWdCLEtBQUssWUFBWSxDQUFDO0FBQUEsSUFDOUM7QUFBQSxJQUVPLGNBQW9CO0FBQ3pCLFdBQUssa0JBQWtCLEtBQUssb0JBQW9CLElBQUksSUFBSTtBQUN4RCxXQUFLLEtBQUssZ0JBQWdCLEtBQUssWUFBWSxDQUFDO0FBQUEsSUFDOUM7QUFBQSxJQUVRLGlCQUFpQixJQUF3QjtBQUMvQyxVQUFJLEtBQUssV0FBVyxJQUFJLEVBQUUsRUFBRztBQUM3QixXQUFLLFdBQVcsSUFBSSxFQUFFO0FBQ3RCLFdBQUssU0FBUztBQUNkLFdBQUssS0FBSyxrQkFBa0IsRUFBRTtBQUM5QixXQUFLLEtBQUssZ0JBQWdCLEtBQUssWUFBWSxDQUFDO0FBQUEsSUFDOUM7QUFBQSxJQUVPLEtBQUssT0FBcUI7QUFDL0IsWUFBTSxLQUFLLEtBQUssSUFBSSxLQUFLLElBQUksT0FBTyxDQUFDLEdBQUcsR0FBRztBQUczQyxVQUFJLEtBQUssV0FBVyxTQUFTO0FBQzNCLGFBQUssb0JBQW9CO0FBQ3pCLGFBQUssT0FBTyxLQUFLLFNBQVMsTUFBTSxLQUFLLElBQUksS0FBSyxtQkFBbUIsR0FBRyxJQUFJO0FBQ3hFLGFBQUssT0FBTyxLQUFLLFNBQVMsTUFBTSxLQUFLLElBQUksS0FBSyxtQkFBbUIsSUFBSSxJQUFJO0FBQ3pFLGFBQUssbUJBQW1CLEtBQUssT0FBTyxJQUFJO0FBQ3hDLGFBQUssbUJBQW1CLEtBQUssT0FBTyxJQUFJO0FBQ3hDLGFBQUssUUFBUSxHQUFHLFdBQVc7QUFDM0IsYUFBSyxRQUFRLEdBQUcsV0FBVztBQUMzQixhQUFLLFFBQVEsR0FBRyxXQUFXO0FBQzNCLGFBQUssUUFBUSxHQUFHLFdBQVc7QUFDM0IsYUFBSyxRQUFRLEdBQUcsV0FBVztBQUMzQixhQUFLLFFBQVEsR0FBRyxXQUFXO0FBQzNCO0FBQUEsTUFDRjtBQUVBLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxRQUFRO0FBQzVDO0FBQUEsTUFDRjtBQUlBLFVBQUksS0FBSyxnQkFBZ0I7QUFDdkIsYUFBSyxlQUFlLEtBQUssS0FBSyxJQUFJO0FBQ2xDLGFBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFDNUM7QUFBQSxNQUNGO0FBRUEsWUFBTSxRQUFRLEtBQUssS0FBSztBQUd4QixVQUFJLEtBQUssZ0JBQWdCO0FBQ3ZCLGFBQUssZUFBZSxRQUFRLEtBQUssSUFBSTtBQUNyQyxhQUFLLGlCQUFpQjtBQUN0QixZQUFJLEtBQUssaUJBQWlCLE9BQU8sQ0FBQyxLQUFLLHNCQUFzQjtBQUMzRCxlQUFLLHVCQUF1QjtBQUM1QixlQUFLLFdBQVcsTUFBTSw4RUFBOEU7QUFBQSxRQUN0RztBQUNBLGFBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFDNUM7QUFBQSxNQUNGO0FBR0EsWUFBTSxhQUFhLGdCQUFnQixLQUFLLEtBQUssS0FBSyxFQUFFO0FBQ3BELFdBQUssTUFBTSxLQUFLLElBQUksS0FBSyxTQUFTLEtBQUssTUFBTSxRQUFRLElBQUk7QUFDekQsWUFBTSxnQkFBZ0IsZ0JBQWdCLEtBQUssS0FBSyxLQUFLO0FBRXJELFVBQUksZUFBZSxjQUFjLElBQUk7QUFDbkMsWUFBSSxjQUFjLE9BQU8sY0FBYztBQUNyQyxlQUFLLGlCQUFpQixZQUFZO0FBQUEsUUFDcEMsV0FBVyxjQUFjLE9BQU8sYUFBYTtBQUMzQyxlQUFLLGlCQUFpQixZQUFZO0FBQUEsUUFDcEM7QUFBQSxNQUNGO0FBRUEsV0FBSyxlQUFlLE9BQU8sS0FBSztBQUdoQyxVQUFJLEtBQUssT0FBTyxLQUFLLFdBQVcsQ0FBQyxLQUFLLGdCQUFnQjtBQUNwRCxjQUFNLGVBQWUsS0FBSyxPQUFPLEtBQUssV0FBVyxNQUFNLEtBQUssT0FBTyxLQUFLLFdBQVc7QUFDbkYsWUFBSSxLQUFLLFlBQVksS0FBSyxnQkFBZ0I7QUFDeEMsZUFBSyxtQkFBbUI7QUFBQSxRQUMxQixXQUFXLEtBQUssWUFBWSxLQUFLLGNBQWM7QUFDN0MsZUFBSztBQUFBLFlBQ0g7QUFBQSxZQUNBLGlCQUFpQixLQUFLLFFBQVE7QUFBQSxVQUNoQztBQUFBLFFBQ0YsT0FBTztBQUNMLGVBQUs7QUFBQSxZQUNIO0FBQUEsWUFDQSx1QkFBdUIsS0FBSyxRQUFRO0FBQUEsVUFDdEM7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUVBLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFBQSxJQUM5QztBQUFBLElBRVEsZUFBZSxJQUFZLFVBQXlCO0FBQzFELFlBQU0sU0FBUyxnQkFBZ0IsS0FBSyxLQUFLLEtBQUssY0FBYztBQUM1RCxZQUFNLGNBQWMsT0FBTztBQUMzQixXQUFLLGFBQWE7QUFHbEIsWUFBTSxTQUFTLEtBQUssUUFBUSxHQUFHO0FBQy9CLFlBQU0sU0FBUyxLQUFLLFFBQVEsR0FBRztBQUMvQixZQUFNLFNBQVMsS0FBSyxRQUFRLEdBQUc7QUFFL0IsVUFBSSxTQUFTO0FBQ2IsVUFBSSxTQUFTO0FBQ2IsVUFBSSxTQUFTO0FBR2IsVUFBSSxRQUFRO0FBQ1YsY0FBTSxlQUFlLFNBQVMsSUFBSSxNQUFNLFNBQVMsSUFBSTtBQUNyRCxZQUFJLGdCQUFnQixHQUFHO0FBQ3JCLG1CQUFTO0FBQUEsUUFDWCxPQUFPO0FBRUwsbUJBQVMsS0FBSyxJQUFJLElBQUksY0FBYyxJQUFJO0FBQUEsUUFDMUM7QUFBQSxNQUNGO0FBRUEsWUFBTSxrQkFBa0IsS0FBSyxJQUFJLEdBQUcsY0FBYyxNQUFNO0FBQ3hELFVBQUksVUFBVSxRQUFRO0FBRXBCLGNBQU0sUUFBUSxLQUFLLE9BQU8sS0FBSyxTQUFTLEtBQUssT0FBTyxLQUFLLFVBQVU7QUFDbkUsY0FBTSxZQUFZLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxNQUFNLE1BQU0sT0FBTyxJQUFJLENBQUM7QUFDbEUsaUJBQVMsa0JBQWtCO0FBQzNCLGlCQUFTLG1CQUFtQixJQUFJO0FBQUEsTUFDbEMsV0FBVyxRQUFRO0FBQ2pCLGlCQUFTO0FBQUEsTUFDWCxXQUFXLFFBQVE7QUFDakIsaUJBQVM7QUFBQSxNQUNYLFdBQVcsQ0FBQyxRQUFRO0FBRWxCLGlCQUFTLGNBQWM7QUFDdkIsaUJBQVMsY0FBYztBQUFBLE1BQ3pCO0FBR0EsVUFBSSx5QkFBeUI7QUFDN0IsVUFBSSx5QkFBeUI7QUFDN0IsVUFBSSxRQUFRO0FBQ1YsWUFBSSxLQUFLLE9BQU8sS0FBSyxTQUFTLElBQUssMEJBQXlCO0FBQzVELFlBQUksS0FBSyxPQUFPLEtBQUssU0FBUyxJQUFLLDBCQUF5QjtBQUM1RCxrQkFBVSx5QkFBeUI7QUFBQSxNQUNyQztBQUVBLFdBQUssUUFBUSxHQUFHLFdBQVc7QUFDM0IsV0FBSyxRQUFRLEdBQUcsV0FBVztBQUMzQixXQUFLLFFBQVEsR0FBRyxXQUFXO0FBRzNCLFlBQU0sZUFBZSxLQUFLLE9BQU8sS0FBSyxTQUFTO0FBQy9DLFlBQU0sZUFBZSxLQUFLLE9BQU8sS0FBSyxTQUFTO0FBRS9DLFlBQU0sU0FBUyxLQUFLLFFBQVEsR0FBRyxRQUFRLGVBQWUsS0FBSztBQUMzRCxZQUFNLFNBQVMsS0FBSyxRQUFRLEdBQUcsUUFBUSxlQUFlLEtBQUs7QUFHM0QsVUFBSSxpQkFBaUI7QUFDckIsVUFBSSxpQkFBaUI7QUFDckIsVUFBSSxjQUFjO0FBQ2xCLFVBQUksS0FBSyxRQUFRLEdBQUcsTUFBTTtBQUN4QixZQUFJLGdCQUFnQixjQUFjO0FBQ2hDLDJCQUFpQjtBQUNqQiwyQkFBaUI7QUFDakIsd0JBQWM7QUFFZCxnQkFBTSxZQUFZLEtBQUssT0FBTyxLQUFLLFNBQVMsS0FBSyxPQUFPLEtBQUssVUFBVSxPQUFPO0FBQzlFLGVBQUssT0FBTyxLQUFLLFVBQVU7QUFDM0IsZUFBSyxPQUFPLEtBQUssVUFBVTtBQUFBLFFBQzdCLFdBQVcsY0FBYztBQUN2QiwyQkFBaUI7QUFDakIsd0JBQWM7QUFBQSxRQUNoQixXQUFXLGNBQWM7QUFDdkIsMkJBQWlCO0FBQ2pCLHdCQUFjO0FBQUEsUUFDaEI7QUFBQSxNQUNGO0FBRUEsV0FBSyxRQUFRLEdBQUcsV0FBVztBQUMzQixXQUFLLFFBQVEsR0FBRyxXQUFXO0FBQzNCLFdBQUssUUFBUSxHQUFHLFdBQVc7QUFHM0IsWUFBTSxlQUFlLE1BQU0sT0FBTztBQUNsQyxZQUFNLGFBQWEsU0FBUyxTQUFTLGlCQUFpQix5QkFBeUIsZ0JBQWdCLEtBQUs7QUFDcEcsWUFBTSxhQUFhLFNBQVMsU0FBUyxpQkFBaUIseUJBQXlCLGdCQUFnQixLQUFLO0FBRXBHLFdBQUssT0FBTyxLQUFLLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEtBQUssT0FBTyxLQUFLLFdBQVcsSUFBSSxLQUFLLE9BQU8sS0FBSyxTQUFTLFNBQVMsQ0FBQztBQUNuSCxXQUFLLE9BQU8sS0FBSyxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxLQUFLLE9BQU8sS0FBSyxXQUFXLElBQUksS0FBSyxPQUFPLEtBQUssU0FBUyxTQUFTLENBQUM7QUFFbkgsV0FBSyxjQUFjLFNBQVMsU0FBUyxjQUFjLFNBQVMsZUFBZTtBQUMzRSxXQUFLLGNBQWMsS0FBSyxhQUFhLEtBQUs7QUFHMUMsVUFBSSxrQkFBa0I7QUFDdEIsaUJBQVcsTUFBTSxDQUFDLFFBQVEsTUFBTSxHQUFnQjtBQUM5QyxjQUFNLElBQUksS0FBSyxPQUFPLEVBQUU7QUFDeEIsWUFBSSxFQUFFLGlCQUFpQixHQUFHO0FBQ3hCLFlBQUUsaUJBQWlCLEtBQUssSUFBSSxHQUFHLEVBQUUsaUJBQWlCLEVBQUU7QUFBQSxRQUN0RDtBQUNBLGFBQUssbUJBQW1CLENBQUM7QUFFekIsWUFBSSxDQUFDLFlBQVksRUFBRSxXQUFXLElBQUk7QUFDaEMsNEJBQWtCLEtBQUssSUFBSSxrQkFBa0IsRUFBRSxVQUFVLE1BQU0sRUFBRTtBQUNqRSxlQUFLLGlCQUFpQixlQUFlO0FBQUEsUUFDdkM7QUFFQSxZQUFJLENBQUMsWUFBWSxFQUFFLGVBQWUsRUFBRSxrQkFBa0IsR0FBRztBQUN2RCxZQUFFLGVBQWUsS0FBSyxJQUFJLEtBQUssRUFBRSxlQUFlLEtBQUssRUFBRTtBQUN2RCxjQUFJLEVBQUUsZ0JBQWdCLEtBQUs7QUFDekIsaUJBQUssa0JBQWtCLENBQUM7QUFBQSxVQUMxQjtBQUFBLFFBQ0YsT0FBTztBQUNMLFlBQUUsZUFBZSxLQUFLLElBQUksR0FBRyxFQUFFLGVBQWUsS0FBSyxFQUFFO0FBQUEsUUFDdkQ7QUFBQSxNQUNGO0FBR0EsVUFBSSxrQkFBa0IsS0FBSyxDQUFDLFVBQVU7QUFDcEMsYUFBSyxxQkFBcUI7QUFDMUIsWUFBSSxLQUFLLHFCQUFxQixHQUFHO0FBQy9CLGVBQUssb0JBQW9CLEtBQUssSUFBSSxLQUFLLE1BQU0sa0JBQWtCLEdBQUc7QUFDbEUsZUFBSyxLQUFLLGlCQUFpQixlQUFlO0FBQUEsUUFDNUM7QUFBQSxNQUNGLE9BQU87QUFDTCxhQUFLLG9CQUFvQjtBQUFBLE1BQzNCO0FBR0EsWUFBTSxhQUFzQztBQUFBLFFBQzFDLE1BQU07QUFBQSxRQUNOLFFBQVE7QUFBQSxRQUNSLE1BQU07QUFBQSxNQUNSO0FBRUEsWUFBTSxnQkFBZ0IsTUFBTSxPQUFPO0FBQ25DLFVBQUksWUFBWTtBQUVoQixpQkFBVyxPQUFPLENBQUMsUUFBUSxVQUFVLE1BQU0sR0FBZ0I7QUFDekQsY0FBTSxJQUFJLEtBQUssUUFBUSxHQUFHO0FBQzFCLGNBQU0sU0FBUyxXQUFXLEdBQUcsSUFBSTtBQUNqQyxVQUFFLFdBQVcsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEtBQUssRUFBRSxZQUFZLFNBQVMsaUJBQWlCLEVBQUUsQ0FBQztBQUVsRixZQUFJLENBQUMsVUFBVTtBQUNiLGNBQUksRUFBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLElBQUk7QUFFeEMsY0FBRSxTQUFTLEtBQUssSUFBSSxLQUFLLEVBQUUsU0FBUyxLQUFLLEdBQUc7QUFDNUMsY0FBRSxTQUFTLEVBQUUsVUFBVSxLQUFLLFNBQVM7QUFDckMsaUJBQUssU0FBUyxLQUFLO0FBQUEsVUFDckIsV0FBVyxFQUFFLFdBQVcsSUFBSTtBQUUxQixjQUFFLFNBQVMsS0FBSyxJQUFJLEtBQUssRUFBRSxTQUFTLEtBQUssR0FBRztBQUM1QyxjQUFFLFNBQVM7QUFBQSxVQUNiLFdBQVcsRUFBRSxZQUFZLElBQUk7QUFFM0IsY0FBRSxTQUFTLEtBQUssSUFBSSxLQUFLLEVBQUUsU0FBUyxLQUFLLEdBQUc7QUFDNUMsY0FBRSxTQUFTO0FBQUEsVUFDYixPQUFPO0FBRUwsY0FBRSxTQUFTO0FBQUEsVUFDYjtBQUFBLFFBQ0YsT0FBTztBQUNMLFlBQUUsU0FBUyxFQUFFLFdBQVcsS0FBSyxZQUFZLEVBQUUsVUFBVSxLQUFLLFNBQVM7QUFBQSxRQUNyRTtBQUVBLHFCQUFhLEVBQUU7QUFBQSxNQUNqQjtBQUVBLFlBQU0sWUFBWSxZQUFZO0FBQzlCLFVBQUksQ0FBQyxZQUFZLGFBQWEsT0FBTyxLQUFLLFdBQVcsS0FBSyxnQkFBZ0I7QUFDeEUsYUFBSyxnQkFBZ0I7QUFBQSxNQUN2QjtBQUFBLElBQ0Y7QUFBQSxJQUVRLG1CQUFtQixHQUFxQjtBQUM5QyxRQUFFLFVBQVUsS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFPLEVBQUUsU0FBUyxFQUFFLFdBQVksR0FBRyxDQUFDO0FBQ25FLFFBQUUsY0FBYyxLQUFLLE1BQU8sRUFBRSxVQUFVLE1BQU8sTUFBTSxFQUFFLElBQUk7QUFDM0QsUUFBRSxVQUFVLEVBQUUsV0FBVztBQUN6QixRQUFFLGNBQWMsRUFBRSxVQUFVLEVBQUUsV0FBVztBQUFBLElBQzNDO0FBQUEsSUFFUSxrQkFBa0IsR0FBcUI7QUFDN0MsUUFBRSxlQUFlO0FBQ2pCLFFBQUUsaUJBQWlCO0FBQ25CLFFBQUUsU0FBUyxLQUFLLElBQUksS0FBSyxFQUFFLFNBQVMsR0FBRztBQUN2QyxXQUFLLG1CQUFtQixDQUFDO0FBQ3pCLFdBQUssaUJBQWlCLEtBQUssSUFBSSxHQUFHLEtBQUssaUJBQWlCLENBQUM7QUFHekQsWUFBTSxjQUFjLEVBQUUsT0FBTyxTQUFTLEtBQUssUUFBUSxPQUFPLEtBQUssUUFBUTtBQUN2RSxrQkFBWSxTQUFTLEtBQUssSUFBSSxHQUFHLFlBQVksU0FBUyxFQUFFO0FBRXhELFdBQUssS0FBSyxlQUFlLEVBQUUsRUFBRTtBQUM3QixXQUFLLEtBQUssU0FBUyxHQUFHLEVBQUUsSUFBSSwwREFBMEQsTUFBTTtBQUU1RixVQUFJLEtBQUssa0JBQWtCLEdBQUc7QUFDNUIsYUFBSztBQUFBLFVBQ0g7QUFBQSxVQUNBO0FBQUEsUUFDRjtBQUFBLE1BQ0YsT0FBTztBQUNMLGFBQUssaUJBQWlCLGlCQUFpQjtBQUFBLE1BQ3pDO0FBQUEsSUFDRjtBQUFBLElBRVEsa0JBQXdCO0FBQzlCLFdBQUs7QUFDTCxZQUFNLFFBQVEsTUFBTSxLQUFLLGlCQUFpQjtBQUMxQyxXQUFLLFNBQVM7QUFHZCxpQkFBVyxPQUFPLENBQUMsUUFBUSxVQUFVLE1BQU0sR0FBZ0I7QUFDekQsYUFBSyxRQUFRLEdBQUcsRUFBRSxTQUFTO0FBQzNCLGFBQUssUUFBUSxHQUFHLEVBQUUsU0FBUyxLQUFLLFFBQVEsR0FBRyxFQUFFLFdBQVcsS0FBSyxZQUFZO0FBQUEsTUFDM0U7QUFFQSxXQUFLLEtBQUssb0JBQW9CLEtBQUssVUFBVSxLQUFLO0FBQ2xELFdBQUssS0FBSyxTQUFTLGdCQUFnQixLQUFLLFFBQVEscUJBQXFCLEtBQUssaUJBQWlCLE1BQU07QUFFakcsVUFBSSxLQUFLLGFBQWEsR0FBRztBQUN2QixhQUFLLGlCQUFpQixXQUFXO0FBQUEsTUFDbkMsV0FBVyxLQUFLLFlBQVksS0FBSyxnQkFBZ0I7QUFDL0MsYUFBSyxtQkFBbUI7QUFBQSxNQUMxQjtBQUFBLElBQ0Y7QUFBQSxJQUVRLHFCQUEyQjtBQUNqQyxVQUFJLEtBQUssZUFBZ0I7QUFDekIsV0FBSyxpQkFBaUI7QUFDdEIsV0FBSyxnQkFBZ0I7QUFFckIsV0FBSyxPQUFPLEtBQUssU0FBUyxLQUFLLElBQUksS0FBSyxPQUFPLEtBQUssUUFBUSxHQUFHO0FBQy9ELFdBQUssT0FBTyxLQUFLLFNBQVMsS0FBSyxJQUFJLEtBQUssT0FBTyxLQUFLLFFBQVEsR0FBRztBQUMvRCxXQUFLLG1CQUFtQixLQUFLLE9BQU8sSUFBSTtBQUN4QyxXQUFLLG1CQUFtQixLQUFLLE9BQU8sSUFBSTtBQUN4QyxXQUFLLFNBQVM7QUFDZCxVQUFJLEtBQUssUUFBUSxLQUFLLFdBQVc7QUFDL0IsYUFBSyxZQUFZLEtBQUssTUFBTSxLQUFLLEtBQUs7QUFBQSxNQUN4QztBQUNBLFdBQUssS0FBSyxpQkFBaUI7QUFDM0IsV0FBSyxpQkFBaUIsZ0JBQWdCO0FBQUEsSUFDeEM7QUFBQSxJQUVRLFdBQVcsU0FBa0IsUUFBc0I7QUFDekQsV0FBSyxTQUFTO0FBQ2QsV0FBSyxVQUFVO0FBQ2YsV0FBSyxZQUFZO0FBQ2pCLFdBQUssU0FBUztBQUNkLFVBQUksS0FBSyxRQUFRLEtBQUssV0FBVztBQUMvQixhQUFLLFlBQVksS0FBSyxNQUFNLEtBQUssS0FBSztBQUFBLE1BQ3hDO0FBQ0EsV0FBSyxLQUFLLGdCQUFnQixLQUFLLFlBQVksQ0FBQztBQUFBLElBQzlDO0FBQUEsSUFFTyxjQUFrQztBQUN2QyxZQUFNLFlBQVksS0FBSztBQUFBLFNBQ3BCLEtBQUssUUFBUSxLQUFLLFNBQVMsS0FBSyxRQUFRLE9BQU8sU0FBUyxLQUFLLFFBQVEsS0FBSyxVQUFVO0FBQUEsTUFDdkY7QUFDQSxhQUFPO0FBQUEsUUFDTCxRQUFRLEtBQUs7QUFBQSxRQUNiLEtBQUssS0FBSyxNQUFNLEtBQUssR0FBRztBQUFBLFFBQ3hCLFNBQVMsS0FBSztBQUFBLFFBQ2QsUUFBUSxnQkFBZ0IsS0FBSyxLQUFLLEtBQUssY0FBYztBQUFBLFFBQ3JELFlBQVksS0FBSyxNQUFNLEtBQUssVUFBVTtBQUFBLFFBQ3RDLGFBQWEsS0FBSyxNQUFNLEtBQUssV0FBVztBQUFBLFFBQ3hDLGFBQWEsS0FBSyxNQUFNLEtBQUssV0FBVztBQUFBLFFBQ3hDLFVBQVUsS0FBSztBQUFBLFFBQ2YsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixpQkFBaUI7QUFBQSxRQUNqQixnQkFBZ0IsS0FBSztBQUFBLFFBQ3JCLG1CQUFtQixLQUFLO0FBQUEsUUFDeEIsT0FBTyxLQUFLLE1BQU0sS0FBSyxLQUFLO0FBQUEsUUFDNUIsV0FBVyxLQUFLLE1BQU0sS0FBSyxTQUFTO0FBQUEsUUFDcEMsUUFBUSxLQUFLO0FBQUEsUUFDYixpQkFBaUIsS0FBSztBQUFBLFFBQ3RCLGdCQUFnQixLQUFLO0FBQUEsUUFDckIsY0FBYyxLQUFLO0FBQUEsUUFDbkIsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixTQUFTLEtBQUs7QUFBQSxRQUNkLFdBQVcsS0FBSztBQUFBLFFBQ2hCLFNBQVM7QUFBQSxVQUNQLElBQUksRUFBRSxHQUFHLEtBQUssUUFBUSxHQUFHO0FBQUEsVUFDekIsSUFBSSxFQUFFLEdBQUcsS0FBSyxRQUFRLEdBQUc7QUFBQSxVQUN6QixJQUFJLEVBQUUsR0FBRyxLQUFLLFFBQVEsR0FBRztBQUFBLFVBQ3pCLElBQUksRUFBRSxHQUFHLEtBQUssUUFBUSxHQUFHO0FBQUEsVUFDekIsSUFBSSxFQUFFLEdBQUcsS0FBSyxRQUFRLEdBQUc7QUFBQSxVQUN6QixJQUFJLEVBQUUsR0FBRyxLQUFLLFFBQVEsR0FBRztBQUFBLFFBQzNCO0FBQUEsUUFDQSxRQUFRO0FBQUEsVUFDTixNQUFNLEVBQUUsR0FBRyxLQUFLLE9BQU8sS0FBSztBQUFBLFVBQzVCLE1BQU0sRUFBRSxHQUFHLEtBQUssT0FBTyxLQUFLO0FBQUEsUUFDOUI7QUFBQSxRQUNBLFNBQVM7QUFBQSxVQUNQLE1BQU0sRUFBRSxHQUFHLEtBQUssUUFBUSxLQUFLO0FBQUEsVUFDN0IsUUFBUSxFQUFFLEdBQUcsS0FBSyxRQUFRLE9BQU87QUFBQSxVQUNqQyxNQUFNLEVBQUUsR0FBRyxLQUFLLFFBQVEsS0FBSztBQUFBLFFBQy9CO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QVJwbEJBLGlCQUFlLE9BQXNCO0FBRW5DLFFBQUksU0FBUyxTQUFTLFNBQVMsTUFBTSxPQUFPO0FBQzFDLFVBQUk7QUFDRixjQUFNLFFBQVEsS0FBSztBQUFBLFVBQ2pCLFNBQVMsTUFBTTtBQUFBLFVBQ2YsSUFBSSxRQUFRLENBQUMsWUFBWSxPQUFPLFdBQVcsU0FBUyxJQUFJLENBQUM7QUFBQSxRQUMzRCxDQUFDO0FBQUEsTUFDSCxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxVQUFNLE1BQU0sSUFBSSxvQkFBb0I7QUFDcEMsVUFBTSxRQUFRLElBQUksWUFBWTtBQUM5QixTQUFLLE1BQU0sUUFBUTtBQUduQixVQUFNLFlBQVksTUFBTSxVQUFrQixxQkFBcUIsQ0FBQztBQUNoRSxRQUFJLGFBQWEsU0FBUztBQUUxQixVQUFNLGFBQWEsQ0FBQyxVQUFrQjtBQUNwQyxVQUFJLFFBQVEsR0FBRztBQUNiLGFBQUssVUFBVSxxQkFBcUIsS0FBSztBQUFBLE1BQzNDO0FBQUEsSUFDRjtBQUVBLFFBQUksY0FBYyxLQUFLLE9BQU8sVUFBVTtBQUV4QyxVQUFNLFFBQVEsSUFBSSxZQUFZO0FBQzlCLFVBQU0saUJBQWlCLEtBQUssS0FBSztBQUVqQyxVQUFNLE9BQU8sSUFBSSxlQUFBQyxRQUFPLEtBQUs7QUFBQSxNQUMzQixNQUFNLGVBQUFBLFFBQU87QUFBQSxNQUNiLFFBQVE7QUFBQSxNQUNSLE9BQU8sT0FBTztBQUFBLE1BQ2QsUUFBUSxPQUFPO0FBQUEsTUFDZixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLFlBQVksZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDM0I7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsT0FBTyxDQUFDLEtBQUs7QUFBQSxJQUNmLENBQUM7QUFHRCxTQUFLLFFBQVEsaUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDdkQsUUFBRSxlQUFlO0FBQUEsSUFDbkIsQ0FBQztBQUdELFVBQU0saUJBQWlCLE1BQU07QUFDM0IsWUFBTSxPQUFPLElBQUksWUFBWTtBQUM3QixZQUFNLGNBQWUsQ0FBQyxNQUFNLE1BQU0sTUFBTSxNQUFNLE1BQU0sSUFBSSxFQUFpQjtBQUFBLFFBQ3ZFLENBQUMsT0FBTyxLQUFLLFFBQVEsRUFBRSxFQUFFO0FBQUEsTUFDM0I7QUFDQSxhQUFPO0FBQUEsUUFDTCxRQUFRLEtBQUs7QUFBQSxRQUNiLE9BQU8sS0FBSztBQUFBLFFBQ1osT0FBTyxLQUFLO0FBQUEsUUFDWixLQUFLLEtBQUs7QUFBQSxRQUNWLFVBQVUsS0FBSztBQUFBLFFBQ2YsUUFBUSxLQUFLLE9BQU87QUFBQSxRQUNwQixjQUFjLEtBQUs7QUFBQSxRQUNuQixnQkFBZ0IsS0FBSztBQUFBLFFBQ3JCLGdCQUFnQixLQUFLO0FBQUEsUUFDckIsUUFBUTtBQUFBLFVBQ04sTUFBTSxLQUFLLE9BQU8sS0FBSztBQUFBLFVBQ3ZCLE1BQU0sS0FBSyxPQUFPLEtBQUs7QUFBQSxRQUN6QjtBQUFBLFFBQ0EsUUFBUTtBQUFBLFVBQ04sTUFBTTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sZUFBZTtBQUFBLE1BQ3hCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxFQUFFO0FBQUEsUUFDYjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVUsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxVQUFVLEtBQUs7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsYUFBYSxJQUFjO0FBQ3pCLFlBQUksYUFBYSxFQUFFO0FBQUEsTUFDckI7QUFBQSxNQUNBLFlBQVk7QUFDVixZQUFJLGFBQWEsS0FBSztBQUFBLE1BQ3hCO0FBQUEsTUFDQSxjQUFjO0FBQ1osWUFBSSxhQUFhLElBQUk7QUFBQSxNQUN2QjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
