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

  // ../tmp/pf-build-phaser-shim-s8YyF4/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-s8YyF4/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/ArsenalScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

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
  var ShipyardAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "arsenal_galley_line_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.mgr.load({
          bgm: "assets/audio/venetian_theme.mp3",
          timber: "assets/audio/sfx_timber.wav",
          sail: "assets/audio/sfx_sail.wav",
          rations: "assets/audio/sfx_rations.wav",
          bell: "assets/audio/sfx_bell.wav",
          approve: "assets/audio/sfx_approve.wav",
          miss: "assets/audio/sfx_miss.wav",
          click: "assets/audio/sfx_click.wav",
          splash: "assets/audio/sfx_splash.wav"
        });
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.32, fadeMs: 600 });
      }
    }
    playSfx(key, opts) {
      this.mgr.unlock();
      this.mgr.playSfx(key, opts);
    }
    toggleMute() {
      this.mgr.unlock();
      this.mgr.toggleMute();
      return this.mgr.isMuted();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };
  var shipyardAudio = new ShipyardAudio();

  // src/content.ts
  var SHIFTS = [
    {
      id: 1,
      name: "Shift 1: Modular Hull Line",
      subtitle: "Standardized Keels \xB7 3 Timed Canal Gates",
      quota: 4,
      baseSpeed: 96,
      spawnInterval: 5.4,
      allowRefitOrders: false,
      hasPreStageCart: false,
      hasQualityGate: false,
      summaryLesson: "Real-World Link: By moving ships past specialized stations instead of building one ship in one spot, the 1395 Venetian Arsenal could outfit a galley in a single day!"
    },
    {
      id: 2,
      name: "Shift 2: Rush & Refit Orders",
      subtitle: "Faster Current \xB7 Mixed Refit Hulls \xB7 Pre-Staged Carts",
      quota: 6,
      baseSpeed: 122,
      spawnInterval: 4.5,
      allowRefitOrders: true,
      hasPreStageCart: true,
      hasQualityGate: false,
      introTip: "prestage_cart",
      summaryLesson: "Real-World Link: Pre-staging supply carts right beside the canal is an early form of Just-in-Time (JIT) logistics used in modern factories and warehouses."
    },
    {
      id: 3,
      name: "Shift 3: Full Fleet Mobilization",
      subtitle: "High-Speed Line \xB7 Inspect & Approve Quality Gate",
      quota: 8,
      baseSpeed: 138,
      spawnInterval: 4.1,
      allowRefitOrders: true,
      hasPreStageCart: true,
      hasQualityGate: true,
      introTip: "quality_gate",
      summaryLesson: "Real-World Link: Adding a final Quality Control Gate ensures every vessel meets safety standards before launch \u2014 just like quality assurance inspections in modern aerospace and car manufacturing!"
    }
  ];
  var TUTORIAL_STEPS = [
    {
      eyebrow: "Step 1 of 4 \xB7 Superintendent Briefing",
      title: "Welcome, Patron dell'Arsenale!",
      body: "You are the Superintendent of the 1395 Venetian Arsenal \u2014 Europe's very first standardized factory! Your mission is to assemble Venetian galleys in record time as their hulls float down the central canal.",
      callout: "<strong>Goal:</strong> Complete each shift\u2019s vessel quota without letting incomplete hulls drift into the lagoon (you have 3 Arsenal Reputation Seals)."
    },
    {
      eyebrow: "Step 2 of 4 \xB7 The Modular Canal Line",
      title: "Three Specialized Assembly Gates",
      body: "Every bare oak keel floats from left to right through three numbered blueprint gates: <strong>1. Timber Ribs</strong>, <strong>2. Rigging &amp; Sail</strong>, and <strong>3. Oars &amp; Rations</strong>.",
      callout: "<strong>Standardization:</strong> Because every Venetian galley uses identical part measurements, any standardized rib, sail, or oar fits cleanly on the first try!"
    },
    {
      eyebrow: "Step 3 of 4 \xB7 Timing Your Dispatch",
      title: "Match the Hull to Its Gate",
      body: "Wait until a galley floats inside a station\u2019s glowing blueprint gate, then dispatch the matching part! Hitting the golden center sweet spot earns a <strong>Perfect Fit (+150)</strong> bonus and builds your streak.",
      callout: "<strong>Controls:</strong> Press <strong>1 / 2 / 3</strong> (or <strong>A / S / D</strong>), press <strong>Space</strong> for the active gate, or click any gate or bottom button.",
      calloutTouch: "<strong>Touch Controls:</strong> Tap directly on a glowing canal gate or tap the numbered station buttons at the bottom of the screen."
    },
    {
      eyebrow: "Step 4 of 4 \xB7 Read the Work Orders",
      title: "Watch the Icons & Use the Glossary",
      body: "Small blueprint icons above each hull show which parts it still needs. In later shifts, some Refit hulls arrive already planked \u2014 skip Station 1 for them! You can open the <strong>Shipyard Glossary</strong> anytime.",
      callout: "<strong>Tip:</strong> Want a bigger challenge? Toggle <strong>1.5\xD7 Flow</strong> in the top bar to speed up the canal current for a faster record time!"
    }
  ];
  var EDU_TIPS = {
    standardization: {
      id: "standardization",
      eyebrow: "Shipyard Discovery \xB7 Station 1",
      title: "Standardization & Hull Ribs",
      body: "In 1395, Venetian shipwrights used wooden templates called <strong>molds</strong> so every oak hull rib had the exact same curve. Workers could stack spare ribs ready for any ship.",
      realWorld: "<strong>Real-World Connection:</strong> Standardized interchangeable parts are why a replacement bolt, bike tire, or phone charger fits without being custom-made!"
    },
    lateen_sail: {
      id: "lateen_sail",
      eyebrow: "Shipyard Discovery \xB7 Station 2",
      title: "Lateen Sail & Hemp Rigging",
      body: "A <strong>lateen sail</strong> is a large triangular sail angled along a wooden yard. Unlike flat square sails, it lets a galley tack (zig-zag) even when the wind blows from the side.",
      realWorld: "<strong>Real-World Connection:</strong> Modern sailboats and even airplane wings use the same curved-airflow lift principle that made medieval lateen sails so agile!"
    },
    sea_biscuit: {
      id: "sea_biscuit",
      eyebrow: "Shipyard Discovery \xB7 Station 3",
      title: "Oars & Sea Biscuit (Hardtack)",
      body: "Before launching, each galley loaded standardized oars and crates of <strong>sea biscuit</strong> (called <em>biscotto</em> in Venice) \u2014 twice-baked flour cakes so dry they stayed edible for months at sea.",
      realWorld: "<strong>Real-World Connection:</strong> Planning food, tools, and crew supplies right on the assembly line is called <em>provisioning logistics</em>, still vital for cargo ships and space missions."
    },
    prestage_cart: {
      id: "prestage_cart",
      eyebrow: "Workflow Upgrade \xB7 Shift 2",
      title: "Pre-Staged Supply Carts & Refit Hulls",
      body: "Shift 2 brings a faster current and <strong>Refit Hulls</strong> (marked with a green check on Station 1 \u2014 they only need Stations 2 &amp; 3!). You also unlock the <strong>Pre-Stage Cart</strong> (press <strong>Q</strong> or tap the green button) to pre-load the next busy station for an automatic Perfect Fit.",
      realWorld: "<strong>Real-World Connection:</strong> Pre-staging parts next to workers before the product arrives is the heart of modern <em>Just-in-Time (JIT)</em> manufacturing."
    },
    quality_gate: {
      id: "quality_gate",
      eyebrow: "Workflow Upgrade \xB7 Shift 3",
      title: "Inspect & Approve Quality Gate",
      body: "The Venetian Senate demands fleet-ready ships! Station 4 is now an <strong>Inspect &amp; Approve Quality Gate</strong>. When a completed galley reaches Gate 4, press <strong>4 / F / Space</strong> (or tap Gate 4) to stamp the Venetian Seal for a <strong>+200 Fleet Bonus</strong>!",
      realWorld: "<strong>Real-World Connection:</strong> Final inspection checkpoints \u2014 called <em>Quality Assurance (QA)</em> \u2014 catch mistakes before products ever leave a real factory."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Patron dell'Arsenale (Arsenal Superintendent)",
      definition: "The chief manager elected by Venice to oversee the shipyard, organize work shifts, track timber supplies, and keep galley production running on schedule.",
      realWorld: "Modern equivalent: Operations Manager or Plant Superintendent."
    },
    {
      term: "Standardization (Interchangeable Parts)",
      definition: "Building parts to the exact same size and shape using shared patterns so any part fits any vessel without extra carving.",
      realWorld: "Modern equivalent: Standardized screws, LEGO bricks, and modular computer parts."
    },
    {
      term: "Assembly Line (Flow Production)",
      definition: "Moving a ship step-by-step past specialized work stations so each crew focuses on one fast, repeatable job.",
      realWorld: "Modern equivalent: Automotive and electronics conveyor assembly lines."
    },
    {
      term: "Keel & Hull Ribs",
      definition: "The keel is the strong central backbone along the bottom of a ship; curved oak ribs attach to it like a skeleton to shape the hull.",
      realWorld: "Modern equivalent: A vehicle chassis or aircraft fuselage frame."
    },
    {
      term: "Lateen Sail & Hemp Rigging",
      definition: "A triangular sail hung from a slanted spar and controlled by braided hemp ropes (rigging), letting galleys steer smoothly across shifting Mediterranean winds.",
      realWorld: "Modern equivalent: Aerodynamic sails and cable rigging systems."
    },
    {
      term: "Sea Biscuit (Hardtack / Biscotto)",
      definition: "Simple flour-and-water bread baked twice until completely dry so it would not spoil during long voyages across the Adriatic Sea.",
      realWorld: "Modern equivalent: Shelf-stable rations and emergency food kits."
    },
    {
      term: "Pre-Staged Supply Cart",
      definition: "Loading standardized parts onto wheeled dock carts ahead of time so crews can install them the instant a hull floats into position.",
      realWorld: "Modern equivalent: Just-in-Time (JIT) kitting and staging in factories."
    },
    {
      term: "Quality Control Gate",
      definition: "A final inspection checkpoint where the Superintendent verifies that ribs, sails, oars, and rations are all properly installed before granting the launch seal.",
      realWorld: "Modern equivalent: Quality Assurance (QA) inspection before shipping."
    }
  ];

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/events.ts
  var gameEvents = new eventemitter3_default();

  // src/scenes/ArsenalScene.ts
  var WORLD_W = 1280;
  var WORLD_H = 720;
  var CANAL_Y = 368;
  var CANAL_HALF_H = 104;
  var ENTRY_X = -110;
  var EXIT_X = WORLD_W + 120;
  var GATE_HALF_WIDTH = 96;
  var SWEET_SPOT_HALF = 40;
  var MAX_LIVES = 3;
  var CART_COOLDOWN_SEC = 10;
  var ArsenalScene = class extends import_phaser.default.Scene {
    // Visual layers
    bgImage;
    waterTile;
    blueprintGfx;
    gateGfx;
    wakeGfx;
    stations = [];
    galleys = [];
    demoGalleys = [];
    callouts = [];
    rings = [];
    // Simulation state
    screen = "title";
    shiftIndex = 0;
    score = 0;
    completed = 0;
    lives = MAX_LIVES;
    streak = 0;
    bestStreak = 0;
    elapsedSeconds = 0;
    speedFast = false;
    totalAttempts = 0;
    goodAttempts = 0;
    nextGalleyId = 1;
    spawnTimer = 0;
    cartCooldown = 0;
    stationStaged = [false, false, false];
    stationFlash = [0, 0, 0, 0];
    seenTips = /* @__PURE__ */ new Set();
    externalPauseLock = false;
    statusText = "Watch the canal \u2014 dispatch parts as each galley enters its matching gate!";
    statusTimer = 0;
    hudEmitAccum = 0;
    prevGamepadButtons = [];
    resizeHandler;
    constructor() {
      super({ key: "ArsenalScene" });
    }
    preload() {
      this.load.image("arsenal_bg", "assets/backgrounds/arsenal_blueprint_bg.png");
      this.load.image("canal_water", "assets/backgrounds/canal_water_tile.png");
      this.load.image("station_gantry", "assets/sprites/station_gantry.png");
      this.load.spritesheet("galley_stages", "assets/sprites/galley_stages_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("supply_parts", "assets/sprites/supply_parts_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.stations = [];
      this.galleys = [];
      this.demoGalleys = [];
      this.callouts = [];
      this.rings = [];
      this.screen = "title";
      this.externalPauseLock = false;
      this.bgImage = this.add.image(WORLD_W / 2, WORLD_H / 2, "arsenal_bg");
      this.bgImage.setDisplaySize(WORLD_W, WORLD_H);
      this.bgImage.setDepth(0);
      this.waterTile = this.add.tileSprite(WORLD_W / 2, CANAL_Y, 2200, CANAL_HALF_H * 2, "canal_water");
      this.waterTile.setTileScale(0.35, 0.35);
      this.waterTile.setAlpha(0.42);
      this.waterTile.setDepth(1);
      this.blueprintGfx = this.add.graphics().setDepth(2);
      this.wakeGfx = this.add.graphics().setDepth(3);
      this.gateGfx = this.add.graphics().setDepth(8);
      this.createStations();
      this.layoutStationsForShift(SHIFTS[0]);
      this.drawBlueprintMarkings(SHIFTS[0]);
      this.spawnDemoGalleys();
      this.bindKeyboard();
      this.updateCameraLayout();
      this.resizeHandler = () => this.updateCameraLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      void shipyardAudio.preload();
      this.emitHudSnapshot();
      gameEvents.emit("sceneReady");
    }
    createStations() {
      const defs = [
        { index: 0, label: "I. TIMBER RIBS", keyHint: "1", partFrame: 0 },
        { index: 1, label: "II. RIGGING & SAIL", keyHint: "2", partFrame: 1 },
        { index: 2, label: "III. OARS & RATIONS", keyHint: "3", partFrame: 2 },
        { index: 3, label: "IV. QUALITY SEAL", keyHint: "4", partFrame: null }
      ];
      for (const def of defs) {
        const gantry = this.add.image(0, CANAL_Y - CANAL_HALF_H - 58, "station_gantry").setScale(0.56).setDepth(5);
        let supplyIcon = null;
        if (def.partFrame !== null) {
          supplyIcon = this.add.sprite(0, CANAL_Y - CANAL_HALF_H - 52, "supply_parts", def.partFrame).setScale(0.28).setDepth(6);
        }
        const labelBg = this.add.rectangle(0, CANAL_Y + CANAL_HALF_H + 26, 174, 28, 16183003, 0.94).setStrokeStyle(2, 1985390, 1).setDepth(9);
        const labelText = this.add.text(0, CANAL_Y + CANAL_HALF_H + 26, def.label, {
          fontFamily: '"Spectral", serif',
          fontSize: "14px",
          fontStyle: "bold",
          color: "#1e4b6e"
        }).setOrigin(0.5).setDepth(10);
        const stagedBg = this.add.rectangle(0, 0, 96, 22, 2914898, 0.95).setStrokeStyle(1.5, 15188330, 1);
        const stagedTxt = this.add.text(0, 0, "CART STAGED", {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: "11px",
          color: "#ffffff"
        }).setOrigin(0.5);
        const stagedBadge = this.add.container(0, CANAL_Y - CANAL_HALF_H - 6, [stagedBg, stagedTxt]).setDepth(11).setVisible(false);
        const hitZone = this.add.zone(0, CANAL_Y, GATE_HALF_WIDTH * 2, CANAL_HALF_H * 2 + 70).setInteractive({ useHandCursor: true }).setDepth(12);
        hitZone.on("pointerdown", () => {
          if (this.screen === "playing" && !this.externalPauseLock) {
            this.dispatchStation(def.index);
          }
        });
        this.stations.push({
          index: def.index,
          x: 0,
          label: def.label,
          keyHint: def.keyHint,
          gantry,
          supplyIcon,
          hitZone,
          labelBg,
          labelText,
          stagedBadge,
          active: def.index < 3
        });
      }
    }
    layoutStationsForShift(shift) {
      const xs = shift.hasQualityGate ? [245, 515, 785, 1055] : [300, 640, 980, 1080];
      this.stations.forEach((st, i) => {
        st.active = i < 3 || shift.hasQualityGate;
        st.x = xs[i];
        st.gantry.setPosition(st.x, CANAL_Y - CANAL_HALF_H - 58).setVisible(st.active);
        if (st.supplyIcon) {
          st.supplyIcon.setPosition(st.x + 36, CANAL_Y - CANAL_HALF_H - 50).setVisible(st.active);
        }
        st.labelBg.setPosition(st.x, CANAL_Y + CANAL_HALF_H + 26).setVisible(st.active);
        st.labelText.setPosition(st.x, CANAL_Y + CANAL_HALF_H + 26).setVisible(st.active);
        st.stagedBadge.setPosition(st.x, CANAL_Y - CANAL_HALF_H - 8);
        st.hitZone.setPosition(st.x, CANAL_Y);
        if (st.active) {
          st.hitZone.setInteractive({ useHandCursor: true });
        } else {
          st.hitZone.disableInteractive();
        }
      });
    }
    drawBlueprintMarkings(shift) {
      const g = this.blueprintGfx;
      g.clear();
      g.lineStyle(2, 16183003, 0.55);
      g.lineBetween(0, CANAL_Y - CANAL_HALF_H, WORLD_W, CANAL_Y - CANAL_HALF_H);
      g.lineBetween(0, CANAL_Y + CANAL_HALF_H, WORLD_W, CANAL_Y + CANAL_HALF_H);
      g.lineStyle(1.5, 14216952, 0.35);
      for (let x = 20; x < WORLD_W - 20; x += 36) {
        g.lineBetween(x, CANAL_Y, x + 18, CANAL_Y);
      }
      g.lineStyle(2, 15188330, 0.45);
      const chevronXs = shift.hasQualityGate ? [115, 380, 650, 920, 1185] : [130, 470, 810, 1150];
      for (const cx of chevronXs) {
        g.beginPath();
        g.moveTo(cx - 10, CANAL_Y - 12);
        g.lineTo(cx + 4, CANAL_Y);
        g.lineTo(cx - 10, CANAL_Y + 12);
        g.strokePath();
      }
    }
    spawnDemoGalleys() {
      this.clearDemoGalleys();
      const configs = [
        { x: 220, stage: 0 },
        { x: 600, stage: 1 },
        { x: 960, stage: 2 },
        { x: 1240, stage: 3 }
      ];
      for (const cfg of configs) {
        const sp = this.add.sprite(cfg.x, CANAL_Y, "galley_stages", cfg.stage).setScale(0.42).setDepth(6);
        this.demoGalleys.push({
          sprite: sp,
          x: cfg.x,
          speed: 48,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    clearDemoGalleys() {
      for (const d of this.demoGalleys) {
        d.sprite.destroy();
      }
      this.demoGalleys = [];
    }
    bindKeyboard() {
      const kb = this.input.keyboard;
      if (!kb) return;
      kb.on("keydown-ONE", () => this.handleKeyDispatch(0));
      kb.on("keydown-A", () => this.handleKeyDispatch(0));
      kb.on("keydown-TWO", () => this.handleKeyDispatch(1));
      kb.on("keydown-S", () => this.handleKeyDispatch(1));
      kb.on("keydown-THREE", () => this.handleKeyDispatch(2));
      kb.on("keydown-D", () => this.handleKeyDispatch(2));
      kb.on("keydown-FOUR", () => this.handleKeyDispatch(3));
      kb.on("keydown-F", () => this.handleKeyDispatch(3));
      kb.on("keydown-Q", () => {
        if (this.screen === "playing" && !this.externalPauseLock) {
          this.triggerPreStageCart();
        }
      });
      kb.on("keydown-SPACE", () => {
        if (this.screen === "playing" && !this.externalPauseLock) {
          this.smartDispatch();
        }
      });
    }
    handleKeyDispatch(idx) {
      if (this.screen === "playing" && !this.externalPauseLock) {
        this.dispatchStation(idx);
      }
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      if (vw <= 0 || vh <= 0) return;
      const zoomX = vw / WORLD_W;
      const zoomY = vh / WORLD_H;
      const isPortrait = vh > vw;
      const zoom = isPortrait ? zoomX : Math.min(zoomX, zoomY);
      cam.setZoom(Math.max(0.26, zoom));
      cam.centerOn(WORLD_W / 2, WORLD_H / 2);
    }
    // --- Public Control API ---
    startShift(shiftIdx = 0) {
      this.clearDemoGalleys();
      this.clearActiveGalleys();
      this.clearVfx();
      this.shiftIndex = import_phaser.default.Math.Clamp(shiftIdx, 0, SHIFTS.length - 1);
      const shift = this.getCurrentShift();
      this.screen = "playing";
      this.completed = 0;
      this.lives = MAX_LIVES;
      this.streak = 0;
      this.bestStreak = 0;
      this.elapsedSeconds = 0;
      this.totalAttempts = 0;
      this.goodAttempts = 0;
      if (this.shiftIndex === 0) {
        this.score = 0;
      }
      this.cartCooldown = 0;
      this.stationStaged = [false, false, false];
      this.stationFlash = [0, 0, 0, 0];
      this.spawnTimer = 0.6;
      this.layoutStationsForShift(shift);
      this.drawBlueprintMarkings(shift);
      this.updateStagedBadges();
      this.setStatus(`${shift.name} \u2014 Assemble ${shift.quota} Venetian galleys!`);
      shipyardAudio.unlockAndStartBgm();
      this.spawnGalley();
      this.spawnTimer = shift.spawnInterval;
      if (shift.introTip && !this.seenTips.has(shift.introTip)) {
        this.seenTips.add(shift.introTip);
        gameEvents.emit("showEduTip", shift.introTip);
      }
      this.emitHudSnapshot();
    }
    returnToTitle() {
      this.clearActiveGalleys();
      this.clearVfx();
      this.screen = "title";
      this.externalPauseLock = false;
      this.layoutStationsForShift(SHIFTS[0]);
      this.drawBlueprintMarkings(SHIFTS[0]);
      this.spawnDemoGalleys();
      this.emitHudSnapshot();
    }
    setExternalPause(paused) {
      this.externalPauseLock = paused;
    }
    pauseGame() {
      if (this.screen === "playing") {
        this.screen = "paused";
        this.emitHudSnapshot();
      }
    }
    resumeGame() {
      if (this.screen === "paused") {
        this.screen = "playing";
        this.emitHudSnapshot();
      }
    }
    toggleSpeed() {
      this.speedFast = !this.speedFast;
      shipyardAudio.playSfx("click");
      this.setStatus(this.speedFast ? "Canal current boosted to 1.5\xD7 Flow!" : "Canal current returned to 1\xD7 Normal Flow.");
      this.emitHudSnapshot();
    }
    getCurrentShift() {
      return SHIFTS[this.shiftIndex] ?? SHIFTS[0];
    }
    getActiveGalleyCount() {
      return this.galleys.length;
    }
    getLeadGalleyPosition() {
      if (this.galleys.length > 0) {
        return { x: Math.round(this.galleys[0].x), y: Math.round(this.galleys[0].y) };
      }
      return { x: WORLD_W / 2, y: CANAL_Y };
    }
    // --- Core Gameplay Actions ---
    smartDispatch() {
      let bestIdx = null;
      let bestDist = Infinity;
      for (const st of this.stations) {
        if (!st.active) continue;
        const candidate = this.findMatchingGalleyInGate(st.index);
        if (candidate) {
          const d = Math.abs(candidate.x - st.x);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = st.index;
          }
        }
      }
      if (bestIdx !== null) {
        return this.dispatchStation(bestIdx);
      }
      for (const st of this.stations) {
        if (!st.active) continue;
        const anyHull = this.galleys.find((g) => Math.abs(g.x - st.x) <= GATE_HALF_WIDTH);
        if (anyHull) {
          return this.dispatchStation(st.index);
        }
      }
      this.setStatus("Wait for a galley hull to enter a glowing blueprint gate!");
      shipyardAudio.playSfx("miss", { volume: 0.45 });
      return false;
    }
    dispatchStation(stationIdx, fromAutoCart = false) {
      if (this.screen !== "playing" || this.externalPauseLock && !fromAutoCart) return false;
      const st = this.stations[stationIdx];
      if (!st || !st.active) return false;
      this.stationFlash[stationIdx] = 0.28;
      this.totalAttempts++;
      const inGate = this.galleys.filter((g) => Math.abs(g.x - st.x) <= GATE_HALF_WIDTH).sort((a, b) => Math.abs(a.x - st.x) - Math.abs(b.x - st.x));
      if (inGate.length === 0) {
        this.streak = 0;
        shipyardAudio.playSfx("miss");
        this.spawnCallout(st.x, CANAL_Y - 56, "EMPTY GATE!", "#b5322a");
        this.setStatus("No hull in that gate yet \u2014 wait until a galley floats between the brackets.");
        this.emitHudSnapshot();
        return false;
      }
      const hull = inGate[0];
      if (stationIdx === 3) {
        const isComplete = hull.stage >= 3;
        if (isComplete && !hull.qualityApproved) {
          hull.qualityApproved = true;
          this.goodAttempts++;
          this.streak++;
          this.bestStreak = Math.max(this.bestStreak, this.streak);
          const bonus = 200 + Math.min(this.streak * 15, 120);
          this.score += bonus;
          hull.sealBadge.setVisible(true);
          shipyardAudio.playSfx("approve");
          this.spawnRing(hull.x, hull.y, 15188330);
          this.spawnCallout(hull.x, hull.y - 68, `SEAL APPROVED! +${bonus}`, "#2c7a52");
          this.setStatus("Quality Gate passed! Venetians trust the Arsenal Seal.");
          this.animateHullPop(hull);
          this.emitHudSnapshot();
          return true;
        } else if (!isComplete) {
          this.streak = 0;
          shipyardAudio.playSfx("miss");
          this.spawnCallout(hull.x, hull.y - 68, "INCOMPLETE HULL!", "#b5322a");
          this.setStatus("Cannot stamp an incomplete hull \u2014 it is missing earlier parts!");
          this.emitHudSnapshot();
          return false;
        } else {
          this.spawnCallout(hull.x, hull.y - 68, "ALREADY SEALED", "#1e4b6e");
          return false;
        }
      }
      if (hull.fittedStages[stationIdx]) {
        this.streak = 0;
        shipyardAudio.playSfx("miss");
        this.spawnCallout(hull.x, hull.y - 64, "ALREADY FITTED!", "#b5322a");
        this.setStatus(
          hull.isRefit && stationIdx === 0 ? "Refit Hull already has oak ribs! Skip Station 1 and fit Rigging at Station 2." : "That component is already installed on this hull!"
        );
        this.emitHudSnapshot();
        return false;
      }
      if (stationIdx === 1 && !hull.fittedStages[0]) {
        this.streak = 0;
        shipyardAudio.playSfx("miss");
        this.spawnCallout(hull.x, hull.y - 64, "NEEDS RIBS FIRST!", "#b5322a");
        this.setStatus("Sequence rule: Install Timber Ribs (Station 1) before Rigging & Sail!");
        this.emitHudSnapshot();
        return false;
      }
      if (stationIdx === 2 && (!hull.fittedStages[0] || !hull.fittedStages[1])) {
        this.streak = 0;
        shipyardAudio.playSfx("miss");
        this.spawnCallout(hull.x, hull.y - 64, "NEEDS SAIL FIRST!", "#b5322a");
        this.setStatus("Sequence rule: Fit Rigging & Sail (Station 2) before loading Oars & Rations!");
        this.emitHudSnapshot();
        return false;
      }
      const dist = Math.abs(hull.x - st.x);
      const isPerfect = fromAutoCart || dist <= SWEET_SPOT_HALF;
      hull.fittedStages[stationIdx] = true;
      hull.stage = Math.max(hull.stage, stationIdx + 1);
      hull.sprite.setFrame(hull.stage);
      this.updateGalleyOrderBadge(hull);
      this.goodAttempts++;
      this.streak++;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const basePts = isPerfect ? 150 : 100;
      const streakBonus = Math.min((this.streak - 1) * 15, 105);
      const totalPts = basePts + streakBonus;
      this.score += totalPts;
      const sfx = stationIdx === 0 ? "timber" : stationIdx === 1 ? "sail" : "rations";
      shipyardAudio.playSfx(sfx, { jitter: 0.06 });
      this.animatePartDrop(st.x, CANAL_Y - CANAL_HALF_H - 42, hull, stationIdx);
      this.animateHullPop(hull);
      this.spawnRing(hull.x, hull.y, isPerfect ? 15188330 : 3045544);
      const msg = fromAutoCart ? `STAGED FIT! +${totalPts}` : isPerfect ? `PERFECT FIT! +${totalPts}` : `FITTED! +${totalPts}`;
      this.spawnCallout(hull.x, hull.y - 64, msg, isPerfect ? "#b84a32" : "#1e4b6e");
      if (hull.stage === 3) {
        this.setStatus("Galley fully outfitted \u2014 floating toward the Adriatic Lagoon!");
      } else {
        const nextName = hull.stage === 1 ? "Station 2 (Rigging & Sail)" : "Station 3 (Oars & Rations)";
        this.setStatus(`Great fit! Next up for this hull: ${nextName}.`);
      }
      const tipMap = {
        0: "standardization",
        1: "lateen_sail",
        2: "sea_biscuit"
      };
      const tipId = tipMap[stationIdx];
      if (tipId && !this.seenTips.has(tipId)) {
        this.seenTips.add(tipId);
        gameEvents.emit("showEduTip", tipId);
      }
      this.emitHudSnapshot();
      return true;
    }
    triggerPreStageCart() {
      const shift = this.getCurrentShift();
      if (this.screen !== "playing" || !shift.hasPreStageCart || this.cartCooldown > 0) {
        return false;
      }
      let targetIdx = null;
      for (let i = 0; i < 3; i = i + 1) {
        if (this.stationStaged[i]) continue;
        const stX = this.stations[i].x;
        const approaching = this.galleys.some(
          (g) => !g.fittedStages[i] && g.x < stX + 20 && g.x > stX - 300
        );
        if (approaching) {
          targetIdx = i;
          break;
        }
      }
      if (targetIdx === null) {
        for (let i = 0; i < 3; i = i + 1) {
          if (!this.stationStaged[i]) {
            targetIdx = i;
            break;
          }
        }
      }
      if (targetIdx === null) return false;
      this.stationStaged[targetIdx] = true;
      this.cartCooldown = CART_COOLDOWN_SEC;
      this.updateStagedBadges();
      shipyardAudio.playSfx("click", { rate: 1.15 });
      this.spawnCallout(this.stations[targetIdx].x, CANAL_Y - CANAL_HALF_H - 22, "CART STAGED!", "#2c7a52");
      this.setStatus(`Pre-staged supply cart at Station ${targetIdx + 1} \u2014 next matching hull auto-fits!`);
      this.emitHudSnapshot();
      return true;
    }
    updateStagedBadges() {
      for (let i = 0; i < 3; i++) {
        this.stations[i]?.stagedBadge.setVisible(this.stationStaged[i]);
      }
    }
    // --- Simulation Loop & Deterministic sim(seconds) ---
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.pollHardwareGamepad();
      this.stepSimulation(dt);
    }
    sim(seconds) {
      const step = 1 / 60;
      let remaining = Math.max(0, seconds);
      while (remaining > 1e-4) {
        const dt = Math.min(step, remaining);
        this.stepSimulation(dt);
        remaining -= dt;
      }
      this.emitHudSnapshot();
    }
    stepSimulation(dt) {
      const flowMul = this.screen === "playing" && !this.externalPauseLock ? this.speedFast ? 1.5 : 1 : 0.45;
      this.waterTile.tilePositionX -= 42 * flowMul * dt;
      if (this.screen === "title") {
        this.updateDemoGalleys(dt);
        this.drawGateOverlays();
        return;
      }
      if (this.screen !== "playing" || this.externalPauseLock) {
        this.drawGateOverlays();
        return;
      }
      const shift = this.getCurrentShift();
      const speedFactor = this.speedFast ? 1.5 : 1;
      this.elapsedSeconds += dt;
      if (this.cartCooldown > 0) {
        this.cartCooldown = Math.max(0, this.cartCooldown - dt);
      }
      for (let i = 0; i < 4; i++) {
        if (this.stationFlash[i] > 0) {
          this.stationFlash[i] = Math.max(0, this.stationFlash[i] - dt);
        }
      }
      this.spawnTimer -= dt * speedFactor;
      const neededRemaining = shift.quota - this.completed;
      const maxConcurrent = Math.max(1, Math.min(3, neededRemaining + 1));
      if (this.spawnTimer <= 0 && this.galleys.length < maxConcurrent) {
        const leftmost = this.galleys.reduce((min, g) => Math.min(min, g.x), Infinity);
        if (leftmost > 175) {
          this.spawnGalley();
          this.spawnTimer = shift.spawnInterval;
        }
      }
      const toRemove = [];
      for (const hull of this.galleys) {
        hull.x += shift.baseSpeed * hull.speedMultiplier * speedFactor * dt;
        hull.bobPhase += dt * 3.1;
        hull.y = CANAL_Y + Math.sin(hull.bobPhase) * 3.5;
        hull.sprite.setPosition(hull.x, hull.y);
        hull.badgeContainer.setPosition(hull.x, hull.y - 54);
        for (let s = 0; s < 3; s = s + 1) {
          if (!this.stationStaged[s]) continue;
          const stX = this.stations[s].x;
          const canFit = !hull.fittedStages[s] && (s === 0 || s === 1 && hull.fittedStages[0] || s === 2 && hull.fittedStages[0] && hull.fittedStages[1]);
          if (canFit && Math.abs(hull.x - stX) <= 18) {
            this.stationStaged[s] = false;
            this.updateStagedBadges();
            this.dispatchStation(s, true);
          }
        }
        for (let s = 0; s < 3; s++) {
          if (!hull.fittedStages[s] && !hull.missedFlags[s] && hull.x > this.stations[s].x + GATE_HALF_WIDTH + 10) {
            hull.missedFlags[s] = true;
            this.updateGalleyOrderBadge(hull);
            this.spawnCallout(this.stations[s].x, CANAL_Y - 40, "MISSED GATE!", "#b5322a");
            shipyardAudio.playSfx("miss", { volume: 0.6 });
            this.streak = 0;
          }
        }
        if (hull.x >= EXIT_X) {
          toRemove.push(hull);
        }
      }
      for (const hull of toRemove) {
        this.handleGalleyExit(hull);
      }
      this.updateWakes();
      this.updateCalloutsAndRings(dt);
      this.drawGateOverlays();
      if (this.statusTimer > 0) {
        this.statusTimer -= dt;
      }
      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.1) {
        this.hudEmitAccum = 0;
        this.emitHudSnapshot();
      }
    }
    updateDemoGalleys(dt) {
      this.wakeGfx.clear();
      for (const d of this.demoGalleys) {
        d.x += d.speed * dt;
        d.phase += dt * 2.5;
        if (d.x > WORLD_W + 130) {
          d.x = -130;
        }
        const y = CANAL_Y + Math.sin(d.phase) * 3;
        d.sprite.setPosition(d.x, y);
        this.drawWakeAt(d.x - 56, y);
      }
    }
    spawnGalley() {
      const shift = this.getCurrentShift();
      const id = this.nextGalleyId++;
      const isRefit = shift.allowRefitOrders && id % 3 === 0;
      const isExpress = shift.id >= 2 && id % 4 === 0 && !isRefit;
      const startStage = isRefit ? 1 : 0;
      const sprite = this.add.sprite(ENTRY_X, CANAL_Y, "galley_stages", startStage).setScale(0.42).setDepth(6);
      const slotW = 24;
      const slotGap = 5;
      const totalW = slotW * 3 + slotGap * 2 + 12;
      const panelBg = this.add.rectangle(0, 0, totalW, 28, 16183003, 0.94).setStrokeStyle(1.5, 1985390, 1);
      const badgeSlots = [];
      const badgeSlotTexts = [];
      for (let i = 0; i < 3; i++) {
        const sx = -29 + i * (slotW + slotGap);
        const rect = this.add.rectangle(sx, 0, slotW, 20, 16777215, 1).setStrokeStyle(1.5, 1985390, 1);
        const txt = this.add.text(sx, 0, String(i + 1), {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: "12px",
          color: "#1e4b6e"
        }).setOrigin(0.5);
        badgeSlots.push(rect);
        badgeSlotTexts.push(txt);
      }
      const tagLabel = isRefit ? "REFIT" : isExpress ? "EXPRESS" : "";
      const tagText = this.add.text(0, -21, tagLabel, {
        fontFamily: '"Varela Round", sans-serif',
        fontSize: "11px",
        color: "#ffffff",
        backgroundColor: isRefit ? "#2c7a52" : "#b84a32",
        padding: { left: 5, right: 5, top: 1, bottom: 1 }
      }).setOrigin(0.5).setVisible(tagLabel.length > 0);
      const sealBadge = this.add.text(56, 0, "\u2605", {
        fontFamily: '"Spectral", serif',
        fontSize: "18px",
        color: "#c49234",
        stroke: "#2a2118",
        strokeThickness: 3
      }).setOrigin(0.5).setVisible(false);
      const badgeContainer = this.add.container(ENTRY_X, CANAL_Y - 54, [panelBg, ...badgeSlots, ...badgeSlotTexts, tagText, sealBadge]).setDepth(10);
      const actor = {
        id,
        x: ENTRY_X,
        y: CANAL_Y,
        bobPhase: Math.random() * Math.PI * 2,
        stage: startStage,
        requiredStages: [!isRefit, true, true],
        fittedStages: [isRefit, false, false],
        missedFlags: [false, false, false],
        isRefit,
        isExpress,
        speedMultiplier: isExpress ? 1.18 : 1,
        qualityApproved: false,
        sprite,
        badgeContainer,
        badgeSlots,
        badgeSlotTexts,
        tagText,
        sealBadge
      };
      this.updateGalleyOrderBadge(actor);
      this.galleys.push(actor);
    }
    updateGalleyOrderBadge(hull) {
      for (let i = 0; i < 3; i++) {
        const rect = hull.badgeSlots[i];
        const txt = hull.badgeSlotTexts[i];
        if (hull.fittedStages[i]) {
          rect.setFillStyle(2914898, 1).setStrokeStyle(1.5, 1856567, 1);
          txt.setText("\u2713").setColor("#ffffff");
        } else if (hull.missedFlags[i]) {
          rect.setFillStyle(11874858, 1).setStrokeStyle(1.5, 7544088, 1);
          txt.setText("\xD7").setColor("#ffffff");
        } else {
          rect.setFillStyle(16775920, 1).setStrokeStyle(1.5, 1985390, 1);
          txt.setText(String(i + 1)).setColor("#1e4b6e");
        }
      }
    }
    handleGalleyExit(hull) {
      const idx = this.galleys.indexOf(hull);
      if (idx !== -1) this.galleys.splice(idx, 1);
      const isComplete = hull.stage >= 3;
      hull.sprite.destroy();
      hull.badgeContainer.destroy();
      const shift = this.getCurrentShift();
      if (isComplete) {
        this.completed++;
        const launchBonus = hull.qualityApproved ? 150 : 100;
        this.score += launchBonus;
        shipyardAudio.playSfx("bell");
        shipyardAudio.playSfx("splash", { volume: 0.45 });
        this.spawnCallout(WORLD_W - 140, CANAL_Y - 56, `GALLEY LAUNCHED! +${launchBonus}`, "#2c7a52");
        this.setStatus(`Galley #${this.completed} launched into the Adriatic Lagoon!`);
        if (this.completed >= shift.quota) {
          this.screen = "shift_complete";
          this.clearActiveGalleys();
          this.emitHudSnapshot();
          gameEvents.emit("shiftComplete", {
            shiftIndex: this.shiftIndex,
            completed: this.completed,
            quota: shift.quota,
            elapsedSeconds: this.elapsedSeconds,
            score: this.score,
            accuracy: this.computeAccuracy(),
            isFinalVictory: this.shiftIndex >= SHIFTS.length - 1
          });
          return;
        }
      } else {
        this.lives = Math.max(0, this.lives - 1);
        this.streak = 0;
        shipyardAudio.playSfx("miss");
        this.spawnCallout(WORLD_W - 160, CANAL_Y - 56, "SENT TO REWORK! -1 SEAL", "#b5322a");
        this.setStatus("Incomplete hull diverted to Rework Dock! Watch all 3 gates.");
        if (this.lives <= 0) {
          this.screen = "gameover";
          this.clearActiveGalleys();
          this.emitHudSnapshot();
          gameEvents.emit("gameOver", {
            shiftIndex: this.shiftIndex,
            completed: this.completed,
            quota: shift.quota,
            elapsedSeconds: this.elapsedSeconds,
            score: this.score,
            accuracy: this.computeAccuracy()
          });
          return;
        }
      }
      this.emitHudSnapshot();
    }
    findMatchingGalleyInGate(stationIdx) {
      const st = this.stations[stationIdx];
      if (!st || !st.active) return null;
      for (const hull of this.galleys) {
        if (Math.abs(hull.x - st.x) > GATE_HALF_WIDTH) continue;
        if (stationIdx === 3) {
          if (hull.stage >= 3 && !hull.qualityApproved) return hull;
        } else if (stationIdx === 0) {
          if (!hull.fittedStages[0]) return hull;
        } else if (stationIdx === 1) {
          if (hull.fittedStages[0] && !hull.fittedStages[1]) return hull;
        } else if (stationIdx === 2) {
          if (hull.fittedStages[0] && hull.fittedStages[1] && !hull.fittedStages[2]) return hull;
        }
      }
      return null;
    }
    drawGateOverlays() {
      const g = this.gateGfx;
      g.clear();
      for (const st of this.stations) {
        if (!st.active) continue;
        const match = this.screen === "playing" ? this.findMatchingGalleyInGate(st.index) : null;
        const inSweet = match ? Math.abs(match.x - st.x) <= SWEET_SPOT_HALF : false;
        const flash = this.stationFlash[st.index] > 0;
        const left = st.x - GATE_HALF_WIDTH;
        const right = st.x + GATE_HALF_WIDTH;
        const top = CANAL_Y - CANAL_HALF_H + 8;
        const bottom = CANAL_Y + CANAL_HALF_H - 8;
        const fillColor = flash ? 15188330 : inSweet ? 15188330 : match ? 16183003 : st.index === 3 ? 12882484 : 1985390;
        const fillAlpha = flash ? 0.28 : inSweet ? 0.22 : match ? 0.14 : 0.08;
        g.fillStyle(fillColor, fillAlpha);
        g.fillRect(left, top, GATE_HALF_WIDTH * 2, bottom - top);
        const strokeColor = inSweet ? 15188330 : match ? 16183003 : st.index === 3 ? 15188330 : 11195884;
        const strokeAlpha = match || flash ? 0.95 : 0.65;
        const strokeW = inSweet ? 3.5 : match ? 3 : 2;
        g.lineStyle(strokeW, strokeColor, strokeAlpha);
        const arm = 20;
        g.lineBetween(left, top + arm, left, top);
        g.lineBetween(left, top, left + arm, top);
        g.lineBetween(right - arm, top, right, top);
        g.lineBetween(right, top, right, top + arm);
        g.lineBetween(left, bottom - arm, left, bottom);
        g.lineBetween(left, bottom, left + arm, bottom);
        g.lineBetween(right - arm, bottom, right, bottom);
        g.lineBetween(right, bottom, right, bottom - arm);
        g.lineStyle(inSweet ? 2.5 : 1.5, inSweet ? 16768373 : 16183003, inSweet ? 0.95 : 0.4);
        g.lineBetween(st.x, top + 6, st.x, top + 24);
        g.lineBetween(st.x, bottom - 24, st.x, bottom - 6);
      }
      for (const r of this.rings) {
        const progress = 1 - r.life / r.maxLife;
        const rad = import_phaser.default.Math.Linear(r.radius, r.maxRadius, progress);
        const alpha = Math.max(0, 1 - progress);
        g.lineStyle(3, r.color, alpha);
        g.strokeCircle(r.x, r.y, rad);
      }
    }
    updateWakes() {
      this.wakeGfx.clear();
      for (const hull of this.galleys) {
        this.drawWakeAt(hull.x - 58, hull.y);
      }
    }
    drawWakeAt(x, y) {
      const g = this.wakeGfx;
      g.lineStyle(2, 14677247, 0.36);
      g.beginPath();
      g.moveTo(x, y - 6);
      g.lineTo(x - 36, y - 20);
      g.moveTo(x, y + 6);
      g.lineTo(x - 36, y + 20);
      g.strokePath();
    }
    animatePartDrop(fromX, fromY, hull, partFrame) {
      const flying = this.add.sprite(fromX, fromY, "supply_parts", partFrame).setScale(0.32).setDepth(14);
      this.tweens.add({
        targets: flying,
        x: hull.x,
        y: hull.y,
        scale: 0.16,
        alpha: 0.2,
        duration: 210,
        ease: "Cubic.easeIn",
        onComplete: () => flying.destroy()
      });
    }
    animateHullPop(hull) {
      this.tweens.add({
        targets: hull.sprite,
        scaleX: 0.47,
        scaleY: 0.47,
        duration: 95,
        yoyo: true,
        ease: "Quad.easeOut"
      });
    }
    spawnRing(x, y, color) {
      this.rings.push({ x, y, radius: 18, maxRadius: 72, color, life: 0.35, maxLife: 0.35 });
    }
    spawnCallout(x, y, label, colorHex) {
      const txt = this.add.text(x, y, label, {
        fontFamily: '"Spectral", serif',
        fontSize: "18px",
        fontStyle: "bold",
        color: "#fffaf0",
        stroke: colorHex,
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(20);
      this.callouts.push({ text: txt, vy: -42, life: 0.95, maxLife: 0.95 });
    }
    updateCalloutsAndRings(dt) {
      for (let i = this.callouts.length - 1; i >= 0; i--) {
        const c = this.callouts[i];
        c.life -= dt;
        c.text.y += c.vy * dt;
        c.text.setAlpha(Math.max(0, c.life / c.maxLife));
        if (c.life <= 0) {
          c.text.destroy();
          this.callouts.splice(i, 1);
        }
      }
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const r = this.rings[i];
        r.life -= dt;
        if (r.life <= 0) {
          this.rings.splice(i, 1);
        }
      }
    }
    clearActiveGalleys() {
      for (const hull of this.galleys) {
        hull.sprite.destroy();
        hull.badgeContainer.destroy();
      }
      this.galleys = [];
    }
    clearVfx() {
      for (const c of this.callouts) c.text.destroy();
      this.callouts = [];
      this.rings = [];
    }
    setStatus(msg) {
      this.statusText = msg;
      this.statusTimer = 4;
    }
    computeAccuracy() {
      if (this.totalAttempts === 0) return 100;
      return Math.round(this.goodAttempts / this.totalAttempts * 100);
    }
    pollHardwareGamepad() {
      if (this.screen !== "playing" || this.externalPauseLock) return;
      if (typeof navigator === "undefined" || !navigator.getGamepads) return;
      const pads = navigator.getGamepads();
      const pad = pads?.[0];
      if (!pad) return;
      const mapping = [
        { btn: 2, action: () => this.dispatchStation(0) },
        // X -> Station 1
        { btn: 0, action: () => this.dispatchStation(1) },
        // A -> Station 2
        { btn: 1, action: () => this.dispatchStation(2) },
        // B -> Station 3
        { btn: 3, action: () => this.dispatchStation(3) },
        // Y -> Station 4
        { btn: 5, action: () => this.triggerPreStageCart() }
        // RB -> Pre-Stage
      ];
      for (const m of mapping) {
        const pressed = Boolean(pad.buttons[m.btn]?.pressed);
        const wasPressed = Boolean(this.prevGamepadButtons[m.btn]);
        if (pressed && !wasPressed) {
          m.action();
        }
        this.prevGamepadButtons[m.btn] = pressed;
      }
    }
    emitHudSnapshot() {
      const shift = this.getCurrentShift();
      const stationReady = [
        Boolean(this.findMatchingGalleyInGate(0)),
        Boolean(this.findMatchingGalleyInGate(1)),
        Boolean(this.findMatchingGalleyInGate(2)),
        Boolean(this.findMatchingGalleyInGate(3))
      ];
      const snapshot = {
        screen: this.screen,
        shiftIndex: this.shiftIndex,
        shiftName: `SHIFT ${shift.id}`,
        completed: this.completed,
        quota: shift.quota,
        elapsedSeconds: this.elapsedSeconds,
        score: this.score,
        streak: this.streak,
        bestStreak: this.bestStreak,
        lives: this.lives,
        maxLives: MAX_LIVES,
        accuracy: this.computeAccuracy(),
        speedFast: this.speedFast,
        hasPreStageCart: shift.hasPreStageCart,
        cartCooldown: this.cartCooldown,
        hasQualityGate: shift.hasQualityGate,
        stationReady,
        stationStaged: [...this.stationStaged],
        statusText: this.statusText
      };
      gameEvents.emit("hudUpdate", snapshot);
    }
  };

  // src/ui.ts
  var STORAGE_KEY = "arsenal_galley_line_records_v1";
  var DEFAULT_RECORDS = {
    bestScore: 0,
    fastestShift1: null,
    highestShiftCleared: 0,
    tutorialSeen: false,
    autoTips: true
  };
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r.toString().padStart(2, "0")}`;
  }
  var UIController = class {
    scene;
    records = { ...DEFAULT_RECORDS };
    tutorialStep = 0;
    isCoarsePointer = false;
    tipQueue = [];
    activeModal = "none";
    glossaryReturnTo = "title";
    nextShiftAction = () => {
    };
    // Cached DOM references
    hudLayer = document.getElementById("hud-layer");
    titleOverlay = document.getElementById("title-overlay");
    tutorialOverlay = document.getElementById("tutorial-overlay");
    eduOverlay = document.getElementById("edu-overlay");
    glossaryOverlay = document.getElementById("glossary-overlay");
    pauseOverlay = document.getElementById("pause-overlay");
    summaryOverlay = document.getElementById("summary-overlay");
    hudShiftLabel = document.getElementById("hud-shift-label");
    hudQuota = document.getElementById("hud-quota");
    hudTimer = document.getElementById("hud-timer");
    hudScore = document.getElementById("hud-score");
    hudStreak = document.getElementById("hud-streak");
    hudSeals = document.getElementById("hud-seals");
    statusBanner = document.getElementById("status-banner");
    titleRecordStrip = document.getElementById("title-record-strip");
    btnSpeed = document.getElementById("btn-speed");
    btnMute = document.getElementById("btn-mute");
    btnCart = document.getElementById("btn-stage-cart");
    cartSub = document.getElementById("cart-sub");
    stationBtns = [
      document.getElementById("btn-station-0"),
      document.getElementById("btn-station-1"),
      document.getElementById("btn-station-2"),
      document.getElementById("btn-station-3")
    ];
    constructor(scene) {
      this.scene = scene;
      this.isCoarsePointer = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
      this.populateGlossary();
      this.bindDomEvents();
      this.bindGameEvents();
      void this.hydrateRecords();
    }
    async hydrateRecords() {
      try {
        const saved = await loadState(STORAGE_KEY, DEFAULT_RECORDS);
        if (saved && typeof saved === "object") {
          this.records = { ...DEFAULT_RECORDS, ...saved };
        }
      } catch {
        this.records = { ...DEFAULT_RECORDS };
      }
      const chk = document.getElementById("chk-auto-tips");
      if (chk) chk.checked = this.records.autoTips;
      this.updateTitleRecordStrip();
    }
    persistRecords() {
      this.updateTitleRecordStrip();
      void saveState(STORAGE_KEY, this.records);
    }
    updateTitleRecordStrip() {
      const fastest = this.records.fastestShift1 !== null ? formatTime(this.records.fastestShift1) : "\u2014";
      this.titleRecordStrip.textContent = `Best Fleet Score: ${this.records.bestScore.toLocaleString()} \xB7 Fastest Shift 1: ${fastest}`;
    }
    populateGlossary() {
      const list = document.getElementById("glossary-list");
      list.innerHTML = "";
      for (const entry of GLOSSARY_ENTRIES) {
        const div = document.createElement("div");
        div.className = "glossary-item";
        div.innerHTML = `
        <h3 class="glossary-term">${entry.term}</h3>
        <p class="glossary-def">${entry.definition}</p>
        <p class="glossary-real"><strong>Real-World Link:</strong> ${entry.realWorld}</p>
      `;
        list.appendChild(div);
      }
    }
    bindDomEvents() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        shipyardAudio.unlockAndStartBgm();
        shipyardAudio.playSfx("click");
        this.startNewGame();
      });
      document.getElementById("btn-title-glossary").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.openGlossary("title");
      });
      this.btnSpeed.addEventListener("click", () => {
        this.scene.toggleSpeed();
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.openGlossary("playing");
      });
      document.getElementById("btn-pause").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.openPause();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = shipyardAudio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Audio";
        this.btnMute.classList.toggle("active", muted);
      });
      this.stationBtns.forEach((btn, idx) => {
        btn.addEventListener("click", () => {
          this.scene.dispatchStation(idx);
        });
      });
      this.btnCart.addEventListener("click", () => {
        this.scene.triggerPreStageCart();
      });
      document.getElementById("btn-tutorial-next").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.advanceTutorial();
      });
      document.getElementById("btn-tutorial-skip").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.finishTutorial();
      });
      const chkTips = document.getElementById("chk-auto-tips");
      chkTips.addEventListener("change", () => {
        this.records.autoTips = chkTips.checked;
        this.persistRecords();
      });
      document.getElementById("btn-edu-ok").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.dismissEduTip();
      });
      document.getElementById("btn-glossary-close").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.closeGlossary();
      });
      document.getElementById("btn-resume").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.closePause();
      });
      document.getElementById("btn-pause-glossary").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.openGlossary("pause");
      });
      document.getElementById("btn-restart-shift").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.closeAllModals();
        this.scene.setExternalPause(false);
        this.scene.startShift(this.scene.shiftIndex);
      });
      document.getElementById("btn-summary-primary").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.closeAllModals();
        this.nextShiftAction();
      });
      document.getElementById("btn-summary-secondary").addEventListener("click", () => {
        shipyardAudio.playSfx("click");
        this.closeAllModals();
        this.showTitle();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "m" || e.key === "M") {
          const muted = shipyardAudio.toggleMute();
          this.btnMute.textContent = muted ? "Muted" : "Audio";
          this.btnMute.classList.toggle("active", muted);
          return;
        }
        if (this.activeModal === "edu" && (e.key === "Enter" || e.key === " " || e.key === "Escape")) {
          e.preventDefault();
          this.dismissEduTip();
          return;
        }
        if (this.activeModal === "tutorial" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.advanceTutorial();
          return;
        }
        if (this.activeModal === "glossary" && (e.key === "Escape" || e.key === "g" || e.key === "G")) {
          e.preventDefault();
          this.closeGlossary();
          return;
        }
        if (this.activeModal === "pause" && (e.key === "Escape" || e.key === "p" || e.key === "P")) {
          e.preventDefault();
          this.closePause();
          return;
        }
        if (this.activeModal === "none" && this.scene.screen === "playing") {
          if (e.key === "p" || e.key === "P" || e.key === "Escape") {
            this.openPause();
          } else if (e.key === "g" || e.key === "G") {
            this.openGlossary("playing");
          }
        }
      });
    }
    bindGameEvents() {
      const startBtn = document.getElementById("btn-start-game");
      if (startBtn) {
        startBtn.disabled = true;
        startBtn.textContent = "Preparing Canal...";
      }
      gameEvents.on("sceneReady", () => {
        if (startBtn) {
          startBtn.disabled = false;
          startBtn.textContent = "Start Canal Line";
        }
      });
      gameEvents.on("hudUpdate", (snap) => this.renderHud(snap));
      gameEvents.on("showEduTip", (tipId) => {
        if (!this.records.autoTips) return;
        this.tipQueue.push(tipId);
        if (this.activeModal === "none") {
          this.showNextQueuedTip();
        }
      });
      gameEvents.on("shiftComplete", (summary) => {
        this.records.bestScore = Math.max(this.records.bestScore, summary.score);
        this.records.highestShiftCleared = Math.max(
          this.records.highestShiftCleared,
          summary.shiftIndex + 1
        );
        if (summary.shiftIndex === 0 && (this.records.fastestShift1 === null || summary.elapsedSeconds < this.records.fastestShift1)) {
          this.records.fastestShift1 = summary.elapsedSeconds;
        }
        this.persistRecords();
        this.showShiftSummary(summary, false);
      });
      gameEvents.on("gameOver", (summary) => {
        this.records.bestScore = Math.max(this.records.bestScore, summary.score);
        this.persistRecords();
        this.showShiftSummary({ ...summary, isFinalVictory: false }, true);
      });
    }
    startNewGame() {
      this.titleOverlay.classList.add("hidden");
      this.hudLayer.classList.remove("hidden");
      this.scene.startShift(0);
      if (!this.records.tutorialSeen) {
        this.openTutorial();
      }
    }
    showTitle() {
      this.closeAllModals();
      this.hudLayer.classList.add("hidden");
      this.titleOverlay.classList.remove("hidden");
      this.scene.returnToTitle();
    }
    // --- Tutorial Wizard ---
    openTutorial() {
      this.activeModal = "tutorial";
      this.tutorialStep = 0;
      this.scene.setExternalPause(true);
      this.renderTutorialStep();
      this.tutorialOverlay.classList.remove("hidden");
    }
    renderTutorialStep() {
      const step = TUTORIAL_STEPS[this.tutorialStep];
      document.getElementById("tutorial-eyebrow").textContent = step.eyebrow;
      document.getElementById("tutorial-title").textContent = step.title;
      document.getElementById("tutorial-body").innerHTML = step.body;
      document.getElementById("tutorial-callout").innerHTML = this.isCoarsePointer && step.calloutTouch ? step.calloutTouch : step.callout;
      const pills = document.querySelectorAll("#tutorial-steps .step-pill");
      pills.forEach((pill, i) => {
        pill.classList.toggle("done", i <= this.tutorialStep);
      });
      const nextBtn = document.getElementById("btn-tutorial-next");
      nextBtn.textContent = this.tutorialStep >= TUTORIAL_STEPS.length - 1 ? "Start Assembling!" : "Next Step";
    }
    advanceTutorial() {
      if (this.tutorialStep < TUTORIAL_STEPS.length - 1) {
        this.tutorialStep++;
        this.renderTutorialStep();
      } else {
        this.finishTutorial();
      }
    }
    finishTutorial() {
      this.records.tutorialSeen = true;
      this.persistRecords();
      this.tutorialOverlay.classList.add("hidden");
      this.activeModal = "none";
      this.scene.setExternalPause(false);
      if (this.tipQueue.length > 0) {
        this.showNextQueuedTip();
      }
    }
    // --- Contextual Educational Tips ---
    showNextQueuedTip() {
      const nextId = this.tipQueue.shift();
      if (!nextId) return;
      const tip = EDU_TIPS[nextId];
      if (!tip) return;
      this.activeModal = "edu";
      this.scene.setExternalPause(true);
      document.getElementById("edu-eyebrow").textContent = tip.eyebrow;
      document.getElementById("edu-title").textContent = tip.title;
      document.getElementById("edu-body").innerHTML = tip.body;
      document.getElementById("edu-realworld").innerHTML = tip.realWorld;
      this.eduOverlay.classList.remove("hidden");
    }
    dismissEduTip() {
      this.eduOverlay.classList.add("hidden");
      this.activeModal = "none";
      if (this.tipQueue.length > 0 && this.records.autoTips) {
        this.showNextQueuedTip();
      } else {
        this.scene.setExternalPause(false);
      }
    }
    // --- Glossary & Pause ---
    openGlossary(returnTo) {
      this.glossaryReturnTo = returnTo;
      this.activeModal = "glossary";
      if (returnTo === "playing") {
        this.scene.setExternalPause(true);
      }
      this.glossaryOverlay.classList.remove("hidden");
    }
    closeGlossary() {
      this.glossaryOverlay.classList.add("hidden");
      if (this.glossaryReturnTo === "pause") {
        this.activeModal = "pause";
        return;
      }
      this.activeModal = "none";
      if (this.glossaryReturnTo === "playing") {
        this.scene.setExternalPause(false);
      }
    }
    openPause() {
      if (this.scene.screen !== "playing") return;
      this.activeModal = "pause";
      this.scene.pauseGame();
      this.pauseOverlay.classList.remove("hidden");
    }
    closePause() {
      this.pauseOverlay.classList.add("hidden");
      this.activeModal = "none";
      this.scene.resumeGame();
    }
    // --- Shift Summary / Game Over ---
    showShiftSummary(summary, isGameOver) {
      this.closeAllModals();
      this.activeModal = "summary";
      const shift = SHIFTS[summary.shiftIndex] ?? SHIFTS[0];
      const eyebrow = document.getElementById("summary-eyebrow");
      const title = document.getElementById("summary-title");
      const body = document.getElementById("summary-body");
      const primaryBtn = document.getElementById("btn-summary-primary");
      document.getElementById("sum-completed").textContent = `${summary.completed} / ${summary.quota}`;
      document.getElementById("sum-time").textContent = formatTime(summary.elapsedSeconds);
      document.getElementById("sum-score").textContent = summary.score.toLocaleString();
      document.getElementById("sum-accuracy").textContent = `${summary.accuracy}%`;
      document.getElementById("summary-lesson").textContent = shift.summaryLesson;
      if (isGameOver) {
        eyebrow.textContent = `${shift.name} \xB7 Rework Dock Full`;
        title.textContent = "Canal Line Halted";
        body.textContent = "Too many incomplete hulls drifted into the lagoon. Review the station sequence (1 \u2192 2 \u2192 3) and try this shift again!";
        primaryBtn.textContent = `Retry Shift ${shift.id}`;
        this.nextShiftAction = () => this.scene.startShift(summary.shiftIndex);
      } else if (summary.isFinalVictory) {
        eyebrow.textContent = "1395 Venetian Fleet Ready!";
        title.textContent = "Master Patron dell'Arsenale!";
        body.textContent = "Magnificent work! You mastered modular hull ribs, lateen rigging, provisioning logistics, pre-staged supply carts, and quality control gates in record time.";
        primaryBtn.textContent = "Play Again (Shift 1)";
        this.nextShiftAction = () => this.scene.startShift(0);
      } else {
        const nextShift = SHIFTS[summary.shiftIndex + 1];
        eyebrow.textContent = `${shift.name} Complete`;
        title.textContent = "Fleet Quota Met!";
        body.textContent = `Splendid standardization! Up next: ${nextShift.name} (${nextShift.subtitle}).`;
        primaryBtn.textContent = `Start Shift ${nextShift.id}`;
        this.nextShiftAction = () => this.scene.startShift(summary.shiftIndex + 1);
      }
      this.summaryOverlay.classList.remove("hidden");
    }
    closeAllModals() {
      this.tutorialOverlay.classList.add("hidden");
      this.eduOverlay.classList.add("hidden");
      this.glossaryOverlay.classList.add("hidden");
      this.pauseOverlay.classList.add("hidden");
      this.summaryOverlay.classList.add("hidden");
      this.activeModal = "none";
    }
    // --- HUD Synchronization ---
    renderHud(snap) {
      this.hudShiftLabel.textContent = snap.shiftName;
      this.hudQuota.textContent = `${snap.completed} / ${snap.quota}`;
      this.hudTimer.textContent = formatTime(snap.elapsedSeconds);
      this.hudScore.textContent = snap.score.toLocaleString();
      this.hudStreak.textContent = `${snap.streak}\xD7`;
      this.statusBanner.textContent = snap.statusText;
      const dots = this.hudSeals.querySelectorAll(".seal-dot");
      dots.forEach((dot, i) => {
        dot.classList.toggle("lost", i >= snap.lives);
      });
      this.btnSpeed.textContent = snap.speedFast ? "1.5\xD7 Flow" : "1\xD7 Flow";
      this.btnSpeed.classList.toggle("active", snap.speedFast);
      this.stationBtns.forEach((btn, i) => {
        if (i === 3) {
          btn.classList.toggle("hidden", !snap.hasQualityGate);
        }
        btn.classList.toggle("ready", snap.stationReady[i]);
        if (i < 3) {
          btn.classList.toggle("staged", snap.stationStaged[i]);
        }
      });
      this.btnCart.classList.toggle("hidden", !snap.hasPreStageCart);
      if (snap.hasPreStageCart) {
        const cooling = snap.cartCooldown > 0;
        this.btnCart.disabled = cooling;
        this.cartSub.textContent = cooling ? `Ready in ${Math.ceil(snap.cartCooldown)}s` : "Auto-fit next gate";
      }
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const arsenalScene = new ArsenalScene();
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#e5d8bf",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [arsenalScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
      arsenalScene.pauseGame();
    });
    new UIController(arsenalScene);
    window.game = {
      get state() {
        const shift = arsenalScene.getCurrentShift();
        return {
          screen: arsenalScene.screen,
          score: arsenalScene.score,
          lives: arsenalScene.lives,
          shift: shift.id,
          completed: arsenalScene.completed,
          quota: shift.quota,
          streak: arsenalScene.streak,
          activeGalleys: arsenalScene.getActiveGalleyCount(),
          player: arsenalScene.getLeadGalleyPosition()
        };
      },
      sim(seconds) {
        arsenalScene.sim(seconds);
      },
      pause() {
        arsenalScene.pauseGame();
      },
      resume() {
        arsenalScene.resumeGame();
      },
      startShift(shiftIndex = 0) {
        arsenalScene.startShift(shiftIndex);
      },
      dispatchStation(stationIdx) {
        return arsenalScene.dispatchStation(stationIdx);
      },
      triggerPreStageCart() {
        return arsenalScene.triggerPreStageCart();
      },
      toggleSpeed() {
        arsenalScene.toggleSpeed();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXM4WXlGNC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL0Fyc2VuYWxTY2VuZS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9jb250ZW50LnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL2V2ZW50cy50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEFyc2VuYWxTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0Fyc2VuYWxTY2VuZSc7XG5pbXBvcnQgeyBTdGF0aW9uSW5kZXggfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuXG4vKipcbiAqIFBoYXNlciA0IFRpbGVTcHJpdGUgaGFyZHdhcmUtcmVwZWF0IHBhdGNoIHRvIHByZXZlbnQgMS0ycHggVVYgc2VhbXMgd2hlblxuICogTElORUFSX01JUE1BUF9MSU5FQVIgdHJpbGluZWFyIG1pcG1hcHBpbmcgaXMgYWN0aXZlLlxuICovXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyB1bmtub3duIGFzIHsgcmVuZGVyTm9kZXM/OiB7IGdldE5vZGU/OiAoazogc3RyaW5nKSA9PiBhbnkgfSB9KVxuICAgID8ucmVuZGVyTm9kZXM7XG4gIGNvbnN0IHN1Ym1pdHRlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1N1Ym1pdHRlclRpbGVTcHJpdGUnKTtcbiAgY29uc3QgdGV4dHVyZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdUZXh0dXJlclRpbGVTcHJpdGUnKTtcbiAgaWYgKCFzdWJtaXR0ZXIgfHwgIXRleHR1cmVyIHx8IHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQpIHJldHVybjtcbiAgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCA9IHRydWU7XG4gIGNvbnN0IG9yaWdSdW4gPSB0ZXh0dXJlci5ydW47XG4gIHRleHR1cmVyLnJ1biA9IGZ1bmN0aW9uICh0aGlzOiBhbnksIGN0eDogYW55LCBnbzogYW55LCBlbDogYW55KSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmLnUwID09PSAwICYmXG4gICAgICBmLnYwID09PSAxICYmXG4gICAgICBmLnUxID09PSAxICYmXG4gICAgICBmLnYxID09PSAwO1xuICAgIHN1Ym1pdHRlci5fcmVuZGVyT3B0aW9ucy53cmFwRnJhbWUgPSAhaHdSZXBlYXQ7XG4gICAgaWYgKGh3UmVwZWF0KSB7XG4gICAgICBjb25zdCBxID0gdGhpcy51dk1hdHJpeC5xdWFkO1xuICAgICAgcVsxXSA9IDEgLSBxWzFdO1xuICAgICAgcVszXSA9IDEgLSBxWzNdO1xuICAgICAgcVs1XSA9IDEgLSBxWzVdO1xuICAgICAgcVs3XSA9IDEgLSBxWzddO1xuICAgIH1cbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGZvbnQgbG9hZCBlcnJvcnMgYW5kIGNvbnRpbnVlIGJvb3RpbmdcbiAgICB9XG4gIH1cblxuICBjb25zdCBhcnNlbmFsU2NlbmUgPSBuZXcgQXJzZW5hbFNjZW5lKCk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1yb290JyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2U1ZDhiZicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJ1xuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0XG4gICAgfSxcbiAgICBzY2VuZTogW2Fyc2VuYWxTY2VuZV1cbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGV2KSA9PiB7XG4gICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICBhcnNlbmFsU2NlbmUucGF1c2VHYW1lKCk7XG4gIH0pO1xuXG4gIG5ldyBVSUNvbnRyb2xsZXIoYXJzZW5hbFNjZW5lKTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyBkZWJ1ZyAmIHBsYXl0ZXN0IGhhbmRsZVxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzaGlmdCA9IGFyc2VuYWxTY2VuZS5nZXRDdXJyZW50U2hpZnQoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogYXJzZW5hbFNjZW5lLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IGFyc2VuYWxTY2VuZS5zY29yZSxcbiAgICAgICAgbGl2ZXM6IGFyc2VuYWxTY2VuZS5saXZlcyxcbiAgICAgICAgc2hpZnQ6IHNoaWZ0LmlkLFxuICAgICAgICBjb21wbGV0ZWQ6IGFyc2VuYWxTY2VuZS5jb21wbGV0ZWQsXG4gICAgICAgIHF1b3RhOiBzaGlmdC5xdW90YSxcbiAgICAgICAgc3RyZWFrOiBhcnNlbmFsU2NlbmUuc3RyZWFrLFxuICAgICAgICBhY3RpdmVHYWxsZXlzOiBhcnNlbmFsU2NlbmUuZ2V0QWN0aXZlR2FsbGV5Q291bnQoKSxcbiAgICAgICAgcGxheWVyOiBhcnNlbmFsU2NlbmUuZ2V0TGVhZEdhbGxleVBvc2l0aW9uKClcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBhcnNlbmFsU2NlbmUuc2ltKHNlY29uZHMpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBhcnNlbmFsU2NlbmUucGF1c2VHYW1lKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBhcnNlbmFsU2NlbmUucmVzdW1lR2FtZSgpO1xuICAgIH0sXG4gICAgc3RhcnRTaGlmdChzaGlmdEluZGV4ID0gMCkge1xuICAgICAgYXJzZW5hbFNjZW5lLnN0YXJ0U2hpZnQoc2hpZnRJbmRleCk7XG4gICAgfSxcbiAgICBkaXNwYXRjaFN0YXRpb24oc3RhdGlvbklkeDogU3RhdGlvbkluZGV4KSB7XG4gICAgICByZXR1cm4gYXJzZW5hbFNjZW5lLmRpc3BhdGNoU3RhdGlvbihzdGF0aW9uSWR4KTtcbiAgICB9LFxuICAgIHRyaWdnZXJQcmVTdGFnZUNhcnQoKSB7XG4gICAgICByZXR1cm4gYXJzZW5hbFNjZW5lLnRyaWdnZXJQcmVTdGFnZUNhcnQoKTtcbiAgICB9LFxuICAgIHRvZ2dsZVNwZWVkKCkge1xuICAgICAgYXJzZW5hbFNjZW5lLnRvZ2dsZVNwZWVkKCk7XG4gICAgfVxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBzaGlweWFyZEF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgU0hJRlRTIH0gZnJvbSAnLi4vY29udGVudCc7XG5pbXBvcnQgeyBnYW1lRXZlbnRzIH0gZnJvbSAnLi4vZXZlbnRzJztcbmltcG9ydCB7IEVkdVRpcElkLCBHYW1lU2NyZWVuLCBIdWRTbmFwc2hvdCwgU2hpZnRDb25maWcsIFN0YXRpb25JbmRleCB9IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgV09STERfVyA9IDEyODA7XG5jb25zdCBXT1JMRF9IID0gNzIwO1xuY29uc3QgQ0FOQUxfWSA9IDM2ODtcbmNvbnN0IENBTkFMX0hBTEZfSCA9IDEwNDtcbmNvbnN0IEVOVFJZX1ggPSAtMTEwO1xuY29uc3QgRVhJVF9YID0gV09STERfVyArIDEyMDtcbmNvbnN0IEdBVEVfSEFMRl9XSURUSCA9IDk2O1xuY29uc3QgU1dFRVRfU1BPVF9IQUxGID0gNDA7XG5jb25zdCBNQVhfTElWRVMgPSAzO1xuY29uc3QgQ0FSVF9DT09MRE9XTl9TRUMgPSAxMDtcblxuaW50ZXJmYWNlIFN0YXRpb25WaXN1YWwge1xuICBpbmRleDogU3RhdGlvbkluZGV4O1xuICB4OiBudW1iZXI7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIGtleUhpbnQ6IHN0cmluZztcbiAgZ2FudHJ5OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHN1cHBseUljb246IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGUgfCBudWxsO1xuICBoaXRab25lOiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcbiAgbGFiZWxCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbGFiZWxUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3RhZ2VkQmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGFjdGl2ZTogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIEdhbGxleUFjdG9yIHtcbiAgaWQ6IG51bWJlcjtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGJvYlBoYXNlOiBudW1iZXI7XG4gIHN0YWdlOiBudW1iZXI7IC8vIDAuLjNcbiAgcmVxdWlyZWRTdGFnZXM6IFtib29sZWFuLCBib29sZWFuLCBib29sZWFuXTtcbiAgZml0dGVkU3RhZ2VzOiBbYm9vbGVhbiwgYm9vbGVhbiwgYm9vbGVhbl07XG4gIG1pc3NlZEZsYWdzOiBbYm9vbGVhbiwgYm9vbGVhbiwgYm9vbGVhbl07XG4gIGlzUmVmaXQ6IGJvb2xlYW47XG4gIGlzRXhwcmVzczogYm9vbGVhbjtcbiAgc3BlZWRNdWx0aXBsaWVyOiBudW1iZXI7XG4gIHF1YWxpdHlBcHByb3ZlZDogYm9vbGVhbjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBiYWRnZUNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYmFkZ2VTbG90czogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZVtdO1xuICBiYWRnZVNsb3RUZXh0czogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXTtcbiAgdGFnVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHNlYWxCYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmludGVyZmFjZSBGbG9hdGluZ0NhbGxvdXQge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBSaW5nQnVyc3Qge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgcmFkaXVzOiBudW1iZXI7XG4gIG1heFJhZGl1czogbnVtYmVyO1xuICBjb2xvcjogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEFyc2VuYWxTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIC8vIFZpc3VhbCBsYXllcnNcbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHdhdGVyVGlsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIGJsdWVwcmludEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBnYXRlR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdha2VHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc3RhdGlvbnM6IFN0YXRpb25WaXN1YWxbXSA9IFtdO1xuICBwcml2YXRlIGdhbGxleXM6IEdhbGxleUFjdG9yW10gPSBbXTtcbiAgcHJpdmF0ZSBkZW1vR2FsbGV5czogQXJyYXk8eyBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7IHg6IG51bWJlcjsgc3BlZWQ6IG51bWJlcjsgcGhhc2U6IG51bWJlciB9PiA9IFtdO1xuICBwcml2YXRlIGNhbGxvdXRzOiBGbG9hdGluZ0NhbGxvdXRbXSA9IFtdO1xuICBwcml2YXRlIHJpbmdzOiBSaW5nQnVyc3RbXSA9IFtdO1xuXG4gIC8vIFNpbXVsYXRpb24gc3RhdGVcbiAgcHVibGljIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHB1YmxpYyBzaGlmdEluZGV4ID0gMDtcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIGNvbXBsZXRlZCA9IDA7XG4gIHB1YmxpYyBsaXZlcyA9IE1BWF9MSVZFUztcbiAgcHVibGljIHN0cmVhayA9IDA7XG4gIHB1YmxpYyBiZXN0U3RyZWFrID0gMDtcbiAgcHVibGljIGVsYXBzZWRTZWNvbmRzID0gMDtcbiAgcHVibGljIHNwZWVkRmFzdCA9IGZhbHNlO1xuXG4gIHByaXZhdGUgdG90YWxBdHRlbXB0cyA9IDA7XG4gIHByaXZhdGUgZ29vZEF0dGVtcHRzID0gMDtcbiAgcHJpdmF0ZSBuZXh0R2FsbGV5SWQgPSAxO1xuICBwcml2YXRlIHNwYXduVGltZXIgPSAwO1xuICBwcml2YXRlIGNhcnRDb29sZG93biA9IDA7XG4gIHByaXZhdGUgc3RhdGlvblN0YWdlZDogW2Jvb2xlYW4sIGJvb2xlYW4sIGJvb2xlYW5dID0gW2ZhbHNlLCBmYWxzZSwgZmFsc2VdO1xuICBwcml2YXRlIHN0YXRpb25GbGFzaDogW251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlcl0gPSBbMCwgMCwgMCwgMF07XG4gIHByaXZhdGUgc2VlblRpcHMgPSBuZXcgU2V0PEVkdVRpcElkPigpO1xuICBwcml2YXRlIGV4dGVybmFsUGF1c2VMb2NrID0gZmFsc2U7XG4gIHByaXZhdGUgc3RhdHVzVGV4dCA9ICdXYXRjaCB0aGUgY2FuYWwgXHUyMDE0IGRpc3BhdGNoIHBhcnRzIGFzIGVhY2ggZ2FsbGV5IGVudGVycyBpdHMgbWF0Y2hpbmcgZ2F0ZSEnO1xuICBwcml2YXRlIHN0YXR1c1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBodWRFbWl0QWNjdW0gPSAwO1xuICBwcml2YXRlIHByZXZHYW1lcGFkQnV0dG9uczogYm9vbGVhbltdID0gW107XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0Fyc2VuYWxTY2VuZScgfSk7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXJzZW5hbF9iZycsICdhc3NldHMvYmFja2dyb3VuZHMvYXJzZW5hbF9ibHVlcHJpbnRfYmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYW5hbF93YXRlcicsICdhc3NldHMvYmFja2dyb3VuZHMvY2FuYWxfd2F0ZXJfdGlsZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N0YXRpb25fZ2FudHJ5JywgJ2Fzc2V0cy9zcHJpdGVzL3N0YXRpb25fZ2FudHJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnZ2FsbGV5X3N0YWdlcycsICdhc3NldHMvc3ByaXRlcy9nYWxsZXlfc3RhZ2VzXzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdzdXBwbHlfcGFydHMnLCAnYXNzZXRzL3Nwcml0ZXMvc3VwcGx5X3BhcnRzXzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICBmcmFtZUhlaWdodDogMjU2XG4gICAgfSk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gUmVzZXQgcGVyLXJ1biBjb2xsZWN0aW9ucyBvbiBzY2VuZSByZXN0YXJ0XG4gICAgdGhpcy5zdGF0aW9ucyA9IFtdO1xuICAgIHRoaXMuZ2FsbGV5cyA9IFtdO1xuICAgIHRoaXMuZGVtb0dhbGxleXMgPSBbXTtcbiAgICB0aGlzLmNhbGxvdXRzID0gW107XG4gICAgdGhpcy5yaW5ncyA9IFtdO1xuICAgIHRoaXMuc2NyZWVuID0gJ3RpdGxlJztcbiAgICB0aGlzLmV4dGVybmFsUGF1c2VMb2NrID0gZmFsc2U7XG5cbiAgICAvLyAxLiBCYWNrZ3JvdW5kIGJsdWVwcmludCBwbGF0ZVxuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkLmltYWdlKFdPUkxEX1cgLyAyLCBXT1JMRF9IIC8gMiwgJ2Fyc2VuYWxfYmcnKTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0RGlzcGxheVNpemUoV09STERfVywgV09STERfSCk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gU2Nyb2xsaW5nIGFuaW1hdGVkIEFkcmlhdGljIHdhdGVyIGluc2lkZSBjYW5hbCBjaGFubmVsXG4gICAgdGhpcy53YXRlclRpbGUgPSB0aGlzLmFkZC50aWxlU3ByaXRlKFdPUkxEX1cgLyAyLCBDQU5BTF9ZLCAyMjAwLCBDQU5BTF9IQUxGX0ggKiAyLCAnY2FuYWxfd2F0ZXInKTtcbiAgICB0aGlzLndhdGVyVGlsZS5zZXRUaWxlU2NhbGUoMC4zNSwgMC4zNSk7XG4gICAgdGhpcy53YXRlclRpbGUuc2V0QWxwaGEoMC40Mik7XG4gICAgdGhpcy53YXRlclRpbGUuc2V0RGVwdGgoMSk7XG5cbiAgICAvLyAzLiBHcmFwaGljcyBsYXllcnMgKGJsdWVwcmludCBtYXJraW5ncywgd2FrZXMsIGdhdGUgYnJhY2tldHMvcmluZ3MpXG4gICAgdGhpcy5ibHVlcHJpbnRHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMud2FrZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG4gICAgdGhpcy5nYXRlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg4KTtcblxuICAgIC8vIDQuIENyZWF0ZSB0aGUgNCBzdGF0aW9ucyAoU3RhdGlvbiA0IGFjdGl2YXRlcyBpbiBTaGlmdCAzKVxuICAgIHRoaXMuY3JlYXRlU3RhdGlvbnMoKTtcbiAgICB0aGlzLmxheW91dFN0YXRpb25zRm9yU2hpZnQoU0hJRlRTWzBdKTtcbiAgICB0aGlzLmRyYXdCbHVlcHJpbnRNYXJraW5ncyhTSElGVFNbMF0pO1xuXG4gICAgLy8gNS4gVGl0bGUtc2NyZWVuIGJhY2tncm91bmQgZGVtbyBnYWxsZXlzXG4gICAgdGhpcy5zcGF3bkRlbW9HYWxsZXlzKCk7XG5cbiAgICAvLyA2LiBLZXlib2FyZCBjb250cm9sc1xuICAgIHRoaXMuYmluZEtleWJvYXJkKCk7XG5cbiAgICAvLyA3LiBSZXNwb25zaXZlIGNhbWVyYSBsYXlvdXRcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dCgpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9ICgpID0+IHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyA4LiBQcmVsb2FkIGF1ZGlvIGFzc2V0cyBpbiBiYWNrZ3JvdW5kXG4gICAgdm9pZCBzaGlweWFyZEF1ZGlvLnByZWxvYWQoKTtcblxuICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gICAgZ2FtZUV2ZW50cy5lbWl0KCdzY2VuZVJlYWR5Jyk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVN0YXRpb25zKCk6IHZvaWQge1xuICAgIGNvbnN0IGRlZnM6IEFycmF5PHsgaW5kZXg6IFN0YXRpb25JbmRleDsgbGFiZWw6IHN0cmluZzsga2V5SGludDogc3RyaW5nOyBwYXJ0RnJhbWU6IG51bWJlciB8IG51bGwgfT4gPSBbXG4gICAgICB7IGluZGV4OiAwLCBsYWJlbDogJ0kuIFRJTUJFUiBSSUJTJywga2V5SGludDogJzEnLCBwYXJ0RnJhbWU6IDAgfSxcbiAgICAgIHsgaW5kZXg6IDEsIGxhYmVsOiAnSUkuIFJJR0dJTkcgJiBTQUlMJywga2V5SGludDogJzInLCBwYXJ0RnJhbWU6IDEgfSxcbiAgICAgIHsgaW5kZXg6IDIsIGxhYmVsOiAnSUlJLiBPQVJTICYgUkFUSU9OUycsIGtleUhpbnQ6ICczJywgcGFydEZyYW1lOiAyIH0sXG4gICAgICB7IGluZGV4OiAzLCBsYWJlbDogJ0lWLiBRVUFMSVRZIFNFQUwnLCBrZXlIaW50OiAnNCcsIHBhcnRGcmFtZTogbnVsbCB9XG4gICAgXTtcblxuICAgIGZvciAoY29uc3QgZGVmIG9mIGRlZnMpIHtcbiAgICAgIGNvbnN0IGdhbnRyeSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCBDQU5BTF9ZIC0gQ0FOQUxfSEFMRl9IIC0gNTgsICdzdGF0aW9uX2dhbnRyeScpXG4gICAgICAgIC5zZXRTY2FsZSgwLjU2KVxuICAgICAgICAuc2V0RGVwdGgoNSk7XG5cbiAgICAgIGxldCBzdXBwbHlJY29uOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlIHwgbnVsbCA9IG51bGw7XG4gICAgICBpZiAoZGVmLnBhcnRGcmFtZSAhPT0gbnVsbCkge1xuICAgICAgICBzdXBwbHlJY29uID0gdGhpcy5hZGRcbiAgICAgICAgICAuc3ByaXRlKDAsIENBTkFMX1kgLSBDQU5BTF9IQUxGX0ggLSA1MiwgJ3N1cHBseV9wYXJ0cycsIGRlZi5wYXJ0RnJhbWUpXG4gICAgICAgICAgLnNldFNjYWxlKDAuMjgpXG4gICAgICAgICAgLnNldERlcHRoKDYpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCBDQU5BTF9ZICsgQ0FOQUxfSEFMRl9IICsgMjYsIDE3NCwgMjgsIDB4ZjZlZWRiLCAwLjk0KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHgxZTRiNmUsIDEpXG4gICAgICAgIC5zZXREZXB0aCg5KTtcblxuICAgICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgQ0FOQUxfWSArIENBTkFMX0hBTEZfSCArIDI2LCBkZWYubGFiZWwsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGVjdHJhbFwiLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMxZTRiNmUnXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgoMTApO1xuXG4gICAgICAvLyBTdGFnZWQgc3VwcGx5IGNhcnQgYmFkZ2VcbiAgICAgIGNvbnN0IHN0YWdlZEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCAwLCA5NiwgMjIsIDB4MmM3YTUyLCAwLjk1KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMS41LCAweGU3YzE2YSwgMSk7XG4gICAgICBjb25zdCBzdGFnZWRUeHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnQ0FSVCBTVEFHRUQnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiVmFyZWxhIFJvdW5kXCIsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZmZmZmJ1xuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgICBjb25zdCBzdGFnZWRCYWRnZSA9IHRoaXMuYWRkXG4gICAgICAgIC5jb250YWluZXIoMCwgQ0FOQUxfWSAtIENBTkFMX0hBTEZfSCAtIDYsIFtzdGFnZWRCZywgc3RhZ2VkVHh0XSlcbiAgICAgICAgLnNldERlcHRoKDExKVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIC8vIERpcmVjdC10YXAgaW50ZXJhY3RpdmUgaGl0IHpvbmUgb3ZlciB0aGUgY2FuYWwgZ2F0ZVxuICAgICAgY29uc3QgaGl0Wm9uZSA9IHRoaXMuYWRkXG4gICAgICAgIC56b25lKDAsIENBTkFMX1ksIEdBVEVfSEFMRl9XSURUSCAqIDIsIENBTkFMX0hBTEZfSCAqIDIgKyA3MClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KVxuICAgICAgICAuc2V0RGVwdGgoMTIpO1xuXG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuZXh0ZXJuYWxQYXVzZUxvY2spIHtcbiAgICAgICAgICB0aGlzLmRpc3BhdGNoU3RhdGlvbihkZWYuaW5kZXgpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5zdGF0aW9ucy5wdXNoKHtcbiAgICAgICAgaW5kZXg6IGRlZi5pbmRleCxcbiAgICAgICAgeDogMCxcbiAgICAgICAgbGFiZWw6IGRlZi5sYWJlbCxcbiAgICAgICAga2V5SGludDogZGVmLmtleUhpbnQsXG4gICAgICAgIGdhbnRyeSxcbiAgICAgICAgc3VwcGx5SWNvbixcbiAgICAgICAgaGl0Wm9uZSxcbiAgICAgICAgbGFiZWxCZyxcbiAgICAgICAgbGFiZWxUZXh0LFxuICAgICAgICBzdGFnZWRCYWRnZSxcbiAgICAgICAgYWN0aXZlOiBkZWYuaW5kZXggPCAzXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGxheW91dFN0YXRpb25zRm9yU2hpZnQoc2hpZnQ6IFNoaWZ0Q29uZmlnKTogdm9pZCB7XG4gICAgY29uc3QgeHMgPSBzaGlmdC5oYXNRdWFsaXR5R2F0ZSA/IFsyNDUsIDUxNSwgNzg1LCAxMDU1XSA6IFszMDAsIDY0MCwgOTgwLCAxMDgwXTtcbiAgICB0aGlzLnN0YXRpb25zLmZvckVhY2goKHN0LCBpKSA9PiB7XG4gICAgICBzdC5hY3RpdmUgPSBpIDwgMyB8fCBzaGlmdC5oYXNRdWFsaXR5R2F0ZTtcbiAgICAgIHN0LnggPSB4c1tpXTtcbiAgICAgIHN0LmdhbnRyeS5zZXRQb3NpdGlvbihzdC54LCBDQU5BTF9ZIC0gQ0FOQUxfSEFMRl9IIC0gNTgpLnNldFZpc2libGUoc3QuYWN0aXZlKTtcbiAgICAgIGlmIChzdC5zdXBwbHlJY29uKSB7XG4gICAgICAgIHN0LnN1cHBseUljb24uc2V0UG9zaXRpb24oc3QueCArIDM2LCBDQU5BTF9ZIC0gQ0FOQUxfSEFMRl9IIC0gNTApLnNldFZpc2libGUoc3QuYWN0aXZlKTtcbiAgICAgIH1cbiAgICAgIHN0LmxhYmVsQmcuc2V0UG9zaXRpb24oc3QueCwgQ0FOQUxfWSArIENBTkFMX0hBTEZfSCArIDI2KS5zZXRWaXNpYmxlKHN0LmFjdGl2ZSk7XG4gICAgICBzdC5sYWJlbFRleHQuc2V0UG9zaXRpb24oc3QueCwgQ0FOQUxfWSArIENBTkFMX0hBTEZfSCArIDI2KS5zZXRWaXNpYmxlKHN0LmFjdGl2ZSk7XG4gICAgICBzdC5zdGFnZWRCYWRnZS5zZXRQb3NpdGlvbihzdC54LCBDQU5BTF9ZIC0gQ0FOQUxfSEFMRl9IIC0gOCk7XG4gICAgICBzdC5oaXRab25lLnNldFBvc2l0aW9uKHN0LngsIENBTkFMX1kpO1xuICAgICAgaWYgKHN0LmFjdGl2ZSkge1xuICAgICAgICBzdC5oaXRab25lLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHN0LmhpdFpvbmUuZGlzYWJsZUludGVyYWN0aXZlKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdCbHVlcHJpbnRNYXJraW5ncyhzaGlmdDogU2hpZnRDb25maWcpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5ibHVlcHJpbnRHZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgLy8gU3VidGxlIGNhbmFsIGVkZ2UgYmx1ZXByaW50IGJvcmRlcnNcbiAgICBnLmxpbmVTdHlsZSgyLCAweGY2ZWVkYiwgMC41NSk7XG4gICAgZy5saW5lQmV0d2VlbigwLCBDQU5BTF9ZIC0gQ0FOQUxfSEFMRl9ILCBXT1JMRF9XLCBDQU5BTF9ZIC0gQ0FOQUxfSEFMRl9IKTtcbiAgICBnLmxpbmVCZXR3ZWVuKDAsIENBTkFMX1kgKyBDQU5BTF9IQUxGX0gsIFdPUkxEX1csIENBTkFMX1kgKyBDQU5BTF9IQUxGX0gpO1xuXG4gICAgLy8gQ2VudGVyIGZsb3cgZ3VpZGUgbGluZSAoZGFzaGVkKVxuICAgIGcubGluZVN0eWxlKDEuNSwgMHhkOGVlZjgsIDAuMzUpO1xuICAgIGZvciAobGV0IHggPSAyMDsgeCA8IFdPUkxEX1cgLSAyMDsgeCArPSAzNikge1xuICAgICAgZy5saW5lQmV0d2Vlbih4LCBDQU5BTF9ZLCB4ICsgMTgsIENBTkFMX1kpO1xuICAgIH1cblxuICAgIC8vIEZsb3cgZGlyZWN0aW9uYWwgY2hldnJvbnNcbiAgICBnLmxpbmVTdHlsZSgyLCAweGU3YzE2YSwgMC40NSk7XG4gICAgY29uc3QgY2hldnJvblhzID0gc2hpZnQuaGFzUXVhbGl0eUdhdGUgPyBbMTE1LCAzODAsIDY1MCwgOTIwLCAxMTg1XSA6IFsxMzAsIDQ3MCwgODEwLCAxMTUwXTtcbiAgICBmb3IgKGNvbnN0IGN4IG9mIGNoZXZyb25Ycykge1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKGN4IC0gMTAsIENBTkFMX1kgLSAxMik7XG4gICAgICBnLmxpbmVUbyhjeCArIDQsIENBTkFMX1kpO1xuICAgICAgZy5saW5lVG8oY3ggLSAxMCwgQ0FOQUxfWSArIDEyKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25EZW1vR2FsbGV5cygpOiB2b2lkIHtcbiAgICB0aGlzLmNsZWFyRGVtb0dhbGxleXMoKTtcbiAgICBjb25zdCBjb25maWdzID0gW1xuICAgICAgeyB4OiAyMjAsIHN0YWdlOiAwIH0sXG4gICAgICB7IHg6IDYwMCwgc3RhZ2U6IDEgfSxcbiAgICAgIHsgeDogOTYwLCBzdGFnZTogMiB9LFxuICAgICAgeyB4OiAxMjQwLCBzdGFnZTogMyB9XG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBjb25maWdzKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5zcHJpdGUoY2ZnLngsIENBTkFMX1ksICdnYWxsZXlfc3RhZ2VzJywgY2ZnLnN0YWdlKVxuICAgICAgICAuc2V0U2NhbGUoMC40MilcbiAgICAgICAgLnNldERlcHRoKDYpO1xuICAgICAgdGhpcy5kZW1vR2FsbGV5cy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBzcCxcbiAgICAgICAgeDogY2ZnLngsXG4gICAgICAgIHNwZWVkOiA0OCxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMlxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckRlbW9HYWxsZXlzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLmRlbW9HYWxsZXlzKSB7XG4gICAgICBkLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuZGVtb0dhbGxleXMgPSBbXTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEtleWJvYXJkKCk6IHZvaWQge1xuICAgIGNvbnN0IGtiID0gdGhpcy5pbnB1dC5rZXlib2FyZDtcbiAgICBpZiAoIWtiKSByZXR1cm47XG5cbiAgICBrYi5vbigna2V5ZG93bi1PTkUnLCAoKSA9PiB0aGlzLmhhbmRsZUtleURpc3BhdGNoKDApKTtcbiAgICBrYi5vbigna2V5ZG93bi1BJywgKCkgPT4gdGhpcy5oYW5kbGVLZXlEaXNwYXRjaCgwKSk7XG4gICAga2Iub24oJ2tleWRvd24tVFdPJywgKCkgPT4gdGhpcy5oYW5kbGVLZXlEaXNwYXRjaCgxKSk7XG4gICAga2Iub24oJ2tleWRvd24tUycsICgpID0+IHRoaXMuaGFuZGxlS2V5RGlzcGF0Y2goMSkpO1xuICAgIGtiLm9uKCdrZXlkb3duLVRIUkVFJywgKCkgPT4gdGhpcy5oYW5kbGVLZXlEaXNwYXRjaCgyKSk7XG4gICAga2Iub24oJ2tleWRvd24tRCcsICgpID0+IHRoaXMuaGFuZGxlS2V5RGlzcGF0Y2goMikpO1xuICAgIGtiLm9uKCdrZXlkb3duLUZPVVInLCAoKSA9PiB0aGlzLmhhbmRsZUtleURpc3BhdGNoKDMpKTtcbiAgICBrYi5vbigna2V5ZG93bi1GJywgKCkgPT4gdGhpcy5oYW5kbGVLZXlEaXNwYXRjaCgzKSk7XG4gICAga2Iub24oJ2tleWRvd24tUScsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLmV4dGVybmFsUGF1c2VMb2NrKSB7XG4gICAgICAgIHRoaXMudHJpZ2dlclByZVN0YWdlQ2FydCgpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIGtiLm9uKCdrZXlkb3duLVNQQUNFJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuZXh0ZXJuYWxQYXVzZUxvY2spIHtcbiAgICAgICAgdGhpcy5zbWFydERpc3BhdGNoKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUtleURpc3BhdGNoKGlkeDogU3RhdGlvbkluZGV4KTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuZXh0ZXJuYWxQYXVzZUxvY2spIHtcbiAgICAgIHRoaXMuZGlzcGF0Y2hTdGF0aW9uKGlkeCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmFMYXlvdXQoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBpZiAodncgPD0gMCB8fCB2aCA8PSAwKSByZXR1cm47XG5cbiAgICAvLyBGaXQgZnVsbCAxMjgweDcyMCB3b3JsZCB3aWR0aCBjbGVhbmx5IHdoaWxlIHJlc3BlY3RpbmcgdGFsbCBwb3J0cmFpdCBvciB3aWRlIGxhbmRzY2FwZVxuICAgIGNvbnN0IHpvb21YID0gdncgLyBXT1JMRF9XO1xuICAgIGNvbnN0IHpvb21ZID0gdmggLyBXT1JMRF9IO1xuICAgIC8vIEZpdCBmdWxsIDEyODBweCBjYW5hbCB3aWR0aCBvbiBwb3J0cmFpdCBwaG9uZXM7IGZpdCBmdWxsIDEyODB4NzIwIHdvcmxkIG9uIGxhbmRzY2FwZVxuICAgIGNvbnN0IGlzUG9ydHJhaXQgPSB2aCA+IHZ3O1xuICAgIGNvbnN0IHpvb20gPSBpc1BvcnRyYWl0ID8gem9vbVggOiBNYXRoLm1pbih6b29tWCwgem9vbVkpO1xuICAgIGNhbS5zZXRab29tKE1hdGgubWF4KDAuMjYsIHpvb20pKTtcbiAgICBjYW0uY2VudGVyT24oV09STERfVyAvIDIsIFdPUkxEX0ggLyAyKTtcbiAgfVxuXG4gIC8vIC0tLSBQdWJsaWMgQ29udHJvbCBBUEkgLS0tXG5cbiAgcHVibGljIHN0YXJ0U2hpZnQoc2hpZnRJZHggPSAwKTogdm9pZCB7XG4gICAgdGhpcy5jbGVhckRlbW9HYWxsZXlzKCk7XG4gICAgdGhpcy5jbGVhckFjdGl2ZUdhbGxleXMoKTtcbiAgICB0aGlzLmNsZWFyVmZ4KCk7XG5cbiAgICB0aGlzLnNoaWZ0SW5kZXggPSBQaGFzZXIuTWF0aC5DbGFtcChzaGlmdElkeCwgMCwgU0hJRlRTLmxlbmd0aCAtIDEpO1xuICAgIGNvbnN0IHNoaWZ0ID0gdGhpcy5nZXRDdXJyZW50U2hpZnQoKTtcblxuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuY29tcGxldGVkID0gMDtcbiAgICB0aGlzLmxpdmVzID0gTUFYX0xJVkVTO1xuICAgIHRoaXMuc3RyZWFrID0gMDtcbiAgICB0aGlzLmJlc3RTdHJlYWsgPSAwO1xuICAgIHRoaXMuZWxhcHNlZFNlY29uZHMgPSAwO1xuICAgIHRoaXMudG90YWxBdHRlbXB0cyA9IDA7XG4gICAgdGhpcy5nb29kQXR0ZW1wdHMgPSAwO1xuICAgIGlmICh0aGlzLnNoaWZ0SW5kZXggPT09IDApIHtcbiAgICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIH1cbiAgICB0aGlzLmNhcnRDb29sZG93biA9IDA7XG4gICAgdGhpcy5zdGF0aW9uU3RhZ2VkID0gW2ZhbHNlLCBmYWxzZSwgZmFsc2VdO1xuICAgIHRoaXMuc3RhdGlvbkZsYXNoID0gWzAsIDAsIDAsIDBdO1xuICAgIHRoaXMuc3Bhd25UaW1lciA9IDAuNjsgLy8gRmlyc3QgaHVsbCBhcnJpdmVzIHJpZ2h0IGF3YXkhXG5cbiAgICB0aGlzLmxheW91dFN0YXRpb25zRm9yU2hpZnQoc2hpZnQpO1xuICAgIHRoaXMuZHJhd0JsdWVwcmludE1hcmtpbmdzKHNoaWZ0KTtcbiAgICB0aGlzLnVwZGF0ZVN0YWdlZEJhZGdlcygpO1xuXG4gICAgdGhpcy5zZXRTdGF0dXMoYCR7c2hpZnQubmFtZX0gXHUyMDE0IEFzc2VtYmxlICR7c2hpZnQucXVvdGF9IFZlbmV0aWFuIGdhbGxleXMhYCk7XG4gICAgc2hpcHlhcmRBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgLy8gU3Bhd24gZmlyc3QgZ2FsbGV5IHF1aWNrbHkgc28gdGhlIHBsYXllciBoYXMgaW1tZWRpYXRlIGFjdGlvblxuICAgIHRoaXMuc3Bhd25HYWxsZXkoKTtcbiAgICB0aGlzLnNwYXduVGltZXIgPSBzaGlmdC5zcGF3bkludGVydmFsO1xuXG4gICAgaWYgKHNoaWZ0LmludHJvVGlwICYmICF0aGlzLnNlZW5UaXBzLmhhcyhzaGlmdC5pbnRyb1RpcCkpIHtcbiAgICAgIHRoaXMuc2VlblRpcHMuYWRkKHNoaWZ0LmludHJvVGlwKTtcbiAgICAgIGdhbWVFdmVudHMuZW1pdCgnc2hvd0VkdVRpcCcsIHNoaWZ0LmludHJvVGlwKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHVibGljIHJldHVyblRvVGl0bGUoKTogdm9pZCB7XG4gICAgdGhpcy5jbGVhckFjdGl2ZUdhbGxleXMoKTtcbiAgICB0aGlzLmNsZWFyVmZ4KCk7XG4gICAgdGhpcy5zY3JlZW4gPSAndGl0bGUnO1xuICAgIHRoaXMuZXh0ZXJuYWxQYXVzZUxvY2sgPSBmYWxzZTtcbiAgICB0aGlzLmxheW91dFN0YXRpb25zRm9yU2hpZnQoU0hJRlRTWzBdKTtcbiAgICB0aGlzLmRyYXdCbHVlcHJpbnRNYXJraW5ncyhTSElGVFNbMF0pO1xuICAgIHRoaXMuc3Bhd25EZW1vR2FsbGV5cygpO1xuICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gIH1cblxuICBwdWJsaWMgc2V0RXh0ZXJuYWxQYXVzZShwYXVzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmV4dGVybmFsUGF1c2VMb2NrID0gcGF1c2VkO1xuICB9XG5cbiAgcHVibGljIHBhdXNlR2FtZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zY3JlZW4gPSAncGF1c2VkJztcbiAgICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlc3VtZUdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGF1c2VkJykge1xuICAgICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVTcGVlZCgpOiB2b2lkIHtcbiAgICB0aGlzLnNwZWVkRmFzdCA9ICF0aGlzLnNwZWVkRmFzdDtcbiAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5zZXRTdGF0dXModGhpcy5zcGVlZEZhc3QgPyAnQ2FuYWwgY3VycmVudCBib29zdGVkIHRvIDEuNVx1MDBENyBGbG93IScgOiAnQ2FuYWwgY3VycmVudCByZXR1cm5lZCB0byAxXHUwMEQ3IE5vcm1hbCBGbG93LicpO1xuICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q3VycmVudFNoaWZ0KCk6IFNoaWZ0Q29uZmlnIHtcbiAgICByZXR1cm4gU0hJRlRTW3RoaXMuc2hpZnRJbmRleF0gPz8gU0hJRlRTWzBdO1xuICB9XG5cbiAgcHVibGljIGdldEFjdGl2ZUdhbGxleUNvdW50KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuZ2FsbGV5cy5sZW5ndGg7XG4gIH1cblxuICBwdWJsaWMgZ2V0TGVhZEdhbGxleVBvc2l0aW9uKCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgaWYgKHRoaXMuZ2FsbGV5cy5sZW5ndGggPiAwKSB7XG4gICAgICByZXR1cm4geyB4OiBNYXRoLnJvdW5kKHRoaXMuZ2FsbGV5c1swXS54KSwgeTogTWF0aC5yb3VuZCh0aGlzLmdhbGxleXNbMF0ueSkgfTtcbiAgICB9XG4gICAgcmV0dXJuIHsgeDogV09STERfVyAvIDIsIHk6IENBTkFMX1kgfTtcbiAgfVxuXG4gIC8vIC0tLSBDb3JlIEdhbWVwbGF5IEFjdGlvbnMgLS0tXG5cbiAgcHVibGljIHNtYXJ0RGlzcGF0Y2goKTogYm9vbGVhbiB7XG4gICAgLy8gUGljayB0aGUgYWN0aXZlIHN0YXRpb24gdGhhdCBjdXJyZW50bHkgaGFzIGEgbWF0Y2hpbmcgZ2FsbGV5IGNsb3Nlc3QgdG8gaXRzIGNlbnRlclxuICAgIGxldCBiZXN0SWR4OiBTdGF0aW9uSW5kZXggfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSBJbmZpbml0eTtcblxuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0aW9ucykge1xuICAgICAgaWYgKCFzdC5hY3RpdmUpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgY2FuZGlkYXRlID0gdGhpcy5maW5kTWF0Y2hpbmdHYWxsZXlJbkdhdGUoc3QuaW5kZXgpO1xuICAgICAgaWYgKGNhbmRpZGF0ZSkge1xuICAgICAgICBjb25zdCBkID0gTWF0aC5hYnMoY2FuZGlkYXRlLnggLSBzdC54KTtcbiAgICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgICBiZXN0SWR4ID0gc3QuaW5kZXg7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoYmVzdElkeCAhPT0gbnVsbCkge1xuICAgICAgcmV0dXJuIHRoaXMuZGlzcGF0Y2hTdGF0aW9uKGJlc3RJZHgpO1xuICAgIH1cblxuICAgIC8vIEZhbGxiYWNrOiBpZiBhbnkgZ2FsbGV5IGlzIGluIGFueSBnYXRlLCBnaXZlIGhlbHBmdWwgZmVlZGJhY2tcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGlvbnMpIHtcbiAgICAgIGlmICghc3QuYWN0aXZlKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGFueUh1bGwgPSB0aGlzLmdhbGxleXMuZmluZCgoZykgPT4gTWF0aC5hYnMoZy54IC0gc3QueCkgPD0gR0FURV9IQUxGX1dJRFRIKTtcbiAgICAgIGlmIChhbnlIdWxsKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmRpc3BhdGNoU3RhdGlvbihzdC5pbmRleCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zZXRTdGF0dXMoJ1dhaXQgZm9yIGEgZ2FsbGV5IGh1bGwgdG8gZW50ZXIgYSBnbG93aW5nIGJsdWVwcmludCBnYXRlIScpO1xuICAgIHNoaXB5YXJkQXVkaW8ucGxheVNmeCgnbWlzcycsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaFN0YXRpb24oc3RhdGlvbklkeDogU3RhdGlvbkluZGV4LCBmcm9tQXV0b0NhcnQgPSBmYWxzZSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8ICh0aGlzLmV4dGVybmFsUGF1c2VMb2NrICYmICFmcm9tQXV0b0NhcnQpKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnN0YXRpb25zW3N0YXRpb25JZHhdO1xuICAgIGlmICghc3QgfHwgIXN0LmFjdGl2ZSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0aW9uRmxhc2hbc3RhdGlvbklkeF0gPSAwLjI4O1xuICAgIHRoaXMudG90YWxBdHRlbXB0cysrO1xuXG4gICAgLy8gRmluZCBnYWxsZXlzIGluc2lkZSB0aGlzIGdhdGVcbiAgICBjb25zdCBpbkdhdGUgPSB0aGlzLmdhbGxleXNcbiAgICAgIC5maWx0ZXIoKGcpID0+IE1hdGguYWJzKGcueCAtIHN0LngpIDw9IEdBVEVfSEFMRl9XSURUSClcbiAgICAgIC5zb3J0KChhLCBiKSA9PiBNYXRoLmFicyhhLnggLSBzdC54KSAtIE1hdGguYWJzKGIueCAtIHN0LngpKTtcblxuICAgIGlmIChpbkdhdGUubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLnN0cmVhayA9IDA7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ21pc3MnKTtcbiAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KHN0LngsIENBTkFMX1kgLSA1NiwgJ0VNUFRZIEdBVEUhJywgJyNiNTMyMmEnKTtcbiAgICAgIHRoaXMuc2V0U3RhdHVzKCdObyBodWxsIGluIHRoYXQgZ2F0ZSB5ZXQgXHUyMDE0IHdhaXQgdW50aWwgYSBnYWxsZXkgZmxvYXRzIGJldHdlZW4gdGhlIGJyYWNrZXRzLicpO1xuICAgICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBjb25zdCBodWxsID0gaW5HYXRlWzBdO1xuXG4gICAgLy8gU3RhdGlvbiAzIChpbmRleCAzKSBpcyB0aGUgU2hpZnQgMyBRdWFsaXR5IENvbnRyb2wgR2F0ZSFcbiAgICBpZiAoc3RhdGlvbklkeCA9PT0gMykge1xuICAgICAgY29uc3QgaXNDb21wbGV0ZSA9IGh1bGwuc3RhZ2UgPj0gMztcbiAgICAgIGlmIChpc0NvbXBsZXRlICYmICFodWxsLnF1YWxpdHlBcHByb3ZlZCkge1xuICAgICAgICBodWxsLnF1YWxpdHlBcHByb3ZlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuZ29vZEF0dGVtcHRzKys7XG4gICAgICAgIHRoaXMuc3RyZWFrKys7XG4gICAgICAgIHRoaXMuYmVzdFN0cmVhayA9IE1hdGgubWF4KHRoaXMuYmVzdFN0cmVhaywgdGhpcy5zdHJlYWspO1xuICAgICAgICBjb25zdCBib251cyA9IDIwMCArIE1hdGgubWluKHRoaXMuc3RyZWFrICogMTUsIDEyMCk7XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gYm9udXM7XG4gICAgICAgIGh1bGwuc2VhbEJhZGdlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIHNoaXB5YXJkQXVkaW8ucGxheVNmeCgnYXBwcm92ZScpO1xuICAgICAgICB0aGlzLnNwYXduUmluZyhodWxsLngsIGh1bGwueSwgMHhlN2MxNmEpO1xuICAgICAgICB0aGlzLnNwYXduQ2FsbG91dChodWxsLngsIGh1bGwueSAtIDY4LCBgU0VBTCBBUFBST1ZFRCEgKyR7Ym9udXN9YCwgJyMyYzdhNTInKTtcbiAgICAgICAgdGhpcy5zZXRTdGF0dXMoJ1F1YWxpdHkgR2F0ZSBwYXNzZWQhIFZlbmV0aWFucyB0cnVzdCB0aGUgQXJzZW5hbCBTZWFsLicpO1xuICAgICAgICB0aGlzLmFuaW1hdGVIdWxsUG9wKGh1bGwpO1xuICAgICAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH0gZWxzZSBpZiAoIWlzQ29tcGxldGUpIHtcbiAgICAgICAgdGhpcy5zdHJlYWsgPSAwO1xuICAgICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ21pc3MnKTtcbiAgICAgICAgdGhpcy5zcGF3bkNhbGxvdXQoaHVsbC54LCBodWxsLnkgLSA2OCwgJ0lOQ09NUExFVEUgSFVMTCEnLCAnI2I1MzIyYScpO1xuICAgICAgICB0aGlzLnNldFN0YXR1cygnQ2Fubm90IHN0YW1wIGFuIGluY29tcGxldGUgaHVsbCBcdTIwMTQgaXQgaXMgbWlzc2luZyBlYXJsaWVyIHBhcnRzIScpO1xuICAgICAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNwYXduQ2FsbG91dChodWxsLngsIGh1bGwueSAtIDY4LCAnQUxSRUFEWSBTRUFMRUQnLCAnIzFlNGI2ZScpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQXNzZW1ibHkgU3RhdGlvbnMgMCwgMSwgMlxuICAgIC8vIENoZWNrIGlmIHRoaXMgc3RhZ2UgaXMgYWxyZWFkeSBmaXR0ZWRcbiAgICBpZiAoaHVsbC5maXR0ZWRTdGFnZXNbc3RhdGlvbklkeF0pIHtcbiAgICAgIHRoaXMuc3RyZWFrID0gMDtcbiAgICAgIHNoaXB5YXJkQXVkaW8ucGxheVNmeCgnbWlzcycpO1xuICAgICAgdGhpcy5zcGF3bkNhbGxvdXQoaHVsbC54LCBodWxsLnkgLSA2NCwgJ0FMUkVBRFkgRklUVEVEIScsICcjYjUzMjJhJyk7XG4gICAgICB0aGlzLnNldFN0YXR1cyhcbiAgICAgICAgaHVsbC5pc1JlZml0ICYmIHN0YXRpb25JZHggPT09IDBcbiAgICAgICAgICA/ICdSZWZpdCBIdWxsIGFscmVhZHkgaGFzIG9hayByaWJzISBTa2lwIFN0YXRpb24gMSBhbmQgZml0IFJpZ2dpbmcgYXQgU3RhdGlvbiAyLidcbiAgICAgICAgICA6ICdUaGF0IGNvbXBvbmVudCBpcyBhbHJlYWR5IGluc3RhbGxlZCBvbiB0aGlzIGh1bGwhJ1xuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgc2VxdWVudGlhbCBvcmRlcjogcHJldmlvdXMgcmVxdWlyZWQgc3RhZ2VzIG11c3QgYmUgZml0dGVkIGZpcnN0XG4gICAgaWYgKHN0YXRpb25JZHggPT09IDEgJiYgIWh1bGwuZml0dGVkU3RhZ2VzWzBdKSB7XG4gICAgICB0aGlzLnN0cmVhayA9IDA7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ21pc3MnKTtcbiAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KGh1bGwueCwgaHVsbC55IC0gNjQsICdORUVEUyBSSUJTIEZJUlNUIScsICcjYjUzMjJhJyk7XG4gICAgICB0aGlzLnNldFN0YXR1cygnU2VxdWVuY2UgcnVsZTogSW5zdGFsbCBUaW1iZXIgUmlicyAoU3RhdGlvbiAxKSBiZWZvcmUgUmlnZ2luZyAmIFNhaWwhJyk7XG4gICAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBpZiAoc3RhdGlvbklkeCA9PT0gMiAmJiAoIWh1bGwuZml0dGVkU3RhZ2VzWzBdIHx8ICFodWxsLmZpdHRlZFN0YWdlc1sxXSkpIHtcbiAgICAgIHRoaXMuc3RyZWFrID0gMDtcbiAgICAgIHNoaXB5YXJkQXVkaW8ucGxheVNmeCgnbWlzcycpO1xuICAgICAgdGhpcy5zcGF3bkNhbGxvdXQoaHVsbC54LCBodWxsLnkgLSA2NCwgJ05FRURTIFNBSUwgRklSU1QhJywgJyNiNTMyMmEnKTtcbiAgICAgIHRoaXMuc2V0U3RhdHVzKCdTZXF1ZW5jZSBydWxlOiBGaXQgUmlnZ2luZyAmIFNhaWwgKFN0YXRpb24gMikgYmVmb3JlIGxvYWRpbmcgT2FycyAmIFJhdGlvbnMhJyk7XG4gICAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIC8vIFZhbGlkIGluc3RhbGxhdGlvbiFcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5hYnMoaHVsbC54IC0gc3QueCk7XG4gICAgY29uc3QgaXNQZXJmZWN0ID0gZnJvbUF1dG9DYXJ0IHx8IGRpc3QgPD0gU1dFRVRfU1BPVF9IQUxGO1xuICAgIGh1bGwuZml0dGVkU3RhZ2VzW3N0YXRpb25JZHhdID0gdHJ1ZTtcbiAgICBodWxsLnN0YWdlID0gTWF0aC5tYXgoaHVsbC5zdGFnZSwgc3RhdGlvbklkeCArIDEpO1xuICAgIGh1bGwuc3ByaXRlLnNldEZyYW1lKGh1bGwuc3RhZ2UpO1xuICAgIHRoaXMudXBkYXRlR2FsbGV5T3JkZXJCYWRnZShodWxsKTtcblxuICAgIHRoaXMuZ29vZEF0dGVtcHRzKys7XG4gICAgdGhpcy5zdHJlYWsrKztcbiAgICB0aGlzLmJlc3RTdHJlYWsgPSBNYXRoLm1heCh0aGlzLmJlc3RTdHJlYWssIHRoaXMuc3RyZWFrKTtcblxuICAgIGNvbnN0IGJhc2VQdHMgPSBpc1BlcmZlY3QgPyAxNTAgOiAxMDA7XG4gICAgY29uc3Qgc3RyZWFrQm9udXMgPSBNYXRoLm1pbigodGhpcy5zdHJlYWsgLSAxKSAqIDE1LCAxMDUpO1xuICAgIGNvbnN0IHRvdGFsUHRzID0gYmFzZVB0cyArIHN0cmVha0JvbnVzO1xuICAgIHRoaXMuc2NvcmUgKz0gdG90YWxQdHM7XG5cbiAgICAvLyBQbGF5IG1hdGNoZWQgc3RhdGlvbiBzb3VuZFxuICAgIGNvbnN0IHNmeCA9IHN0YXRpb25JZHggPT09IDAgPyAndGltYmVyJyA6IHN0YXRpb25JZHggPT09IDEgPyAnc2FpbCcgOiAncmF0aW9ucyc7XG4gICAgc2hpcHlhcmRBdWRpby5wbGF5U2Z4KHNmeCwgeyBqaXR0ZXI6IDAuMDYgfSk7XG5cbiAgICAvLyBWaXN1YWwgcGFydCBkcm9wIGZyb20gb3ZlcmhlYWQgZ2FudHJ5IG9udG8gaHVsbFxuICAgIHRoaXMuYW5pbWF0ZVBhcnREcm9wKHN0LngsIENBTkFMX1kgLSBDQU5BTF9IQUxGX0ggLSA0MiwgaHVsbCwgc3RhdGlvbklkeCk7XG4gICAgdGhpcy5hbmltYXRlSHVsbFBvcChodWxsKTtcbiAgICB0aGlzLnNwYXduUmluZyhodWxsLngsIGh1bGwueSwgaXNQZXJmZWN0ID8gMHhlN2MxNmEgOiAweDJlNzhhOCk7XG5cbiAgICBjb25zdCBtc2cgPSBmcm9tQXV0b0NhcnRcbiAgICAgID8gYFNUQUdFRCBGSVQhICske3RvdGFsUHRzfWBcbiAgICAgIDogaXNQZXJmZWN0XG4gICAgICAgID8gYFBFUkZFQ1QgRklUISArJHt0b3RhbFB0c31gXG4gICAgICAgIDogYEZJVFRFRCEgKyR7dG90YWxQdHN9YDtcbiAgICB0aGlzLnNwYXduQ2FsbG91dChodWxsLngsIGh1bGwueSAtIDY0LCBtc2csIGlzUGVyZmVjdCA/ICcjYjg0YTMyJyA6ICcjMWU0YjZlJyk7XG5cbiAgICBpZiAoaHVsbC5zdGFnZSA9PT0gMykge1xuICAgICAgdGhpcy5zZXRTdGF0dXMoJ0dhbGxleSBmdWxseSBvdXRmaXR0ZWQgXHUyMDE0IGZsb2F0aW5nIHRvd2FyZCB0aGUgQWRyaWF0aWMgTGFnb29uIScpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBuZXh0TmFtZSA9IGh1bGwuc3RhZ2UgPT09IDEgPyAnU3RhdGlvbiAyIChSaWdnaW5nICYgU2FpbCknIDogJ1N0YXRpb24gMyAoT2FycyAmIFJhdGlvbnMpJztcbiAgICAgIHRoaXMuc2V0U3RhdHVzKGBHcmVhdCBmaXQhIE5leHQgdXAgZm9yIHRoaXMgaHVsbDogJHtuZXh0TmFtZX0uYCk7XG4gICAgfVxuXG4gICAgLy8gVHJpZ2dlciBjb250ZXh0dWFsIGVkdWNhdGlvbmFsIHBvcC11cCBvbiBmaXJzdCB0aW1lIGZpdHRpbmcgZWFjaCBzdGF0aW9uXG4gICAgY29uc3QgdGlwTWFwOiBSZWNvcmQ8bnVtYmVyLCBFZHVUaXBJZD4gPSB7XG4gICAgICAwOiAnc3RhbmRhcmRpemF0aW9uJyxcbiAgICAgIDE6ICdsYXRlZW5fc2FpbCcsXG4gICAgICAyOiAnc2VhX2Jpc2N1aXQnXG4gICAgfTtcbiAgICBjb25zdCB0aXBJZCA9IHRpcE1hcFtzdGF0aW9uSWR4XTtcbiAgICBpZiAodGlwSWQgJiYgIXRoaXMuc2VlblRpcHMuaGFzKHRpcElkKSkge1xuICAgICAgdGhpcy5zZWVuVGlwcy5hZGQodGlwSWQpO1xuICAgICAgZ2FtZUV2ZW50cy5lbWl0KCdzaG93RWR1VGlwJywgdGlwSWQpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclByZVN0YWdlQ2FydCgpOiBib29sZWFuIHtcbiAgICBjb25zdCBzaGlmdCA9IHRoaXMuZ2V0Q3VycmVudFNoaWZ0KCk7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgIXNoaWZ0Lmhhc1ByZVN0YWdlQ2FydCB8fCB0aGlzLmNhcnRDb29sZG93biA+IDApIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBDaG9vc2UgdGhlIGJlc3Qgc3RhdGlvbiB0byBzdGFnZTogcHJlZmVyIG9uZSB3aXRoIGFuIGFwcHJvYWNoaW5nIGh1bGwgdGhhdCBuZWVkcyBpdCwgZWxzZSBmaXJzdCB1bnN0YWdlZFxuICAgIGxldCB0YXJnZXRJZHg6IDAgfCAxIHwgMiB8IG51bGwgPSBudWxsO1xuICAgIGZvciAobGV0IGkgPSAwIGFzIDAgfCAxIHwgMjsgaSA8IDM7IGkgPSAoaSArIDEpIGFzIDAgfCAxIHwgMikge1xuICAgICAgaWYgKHRoaXMuc3RhdGlvblN0YWdlZFtpXSkgY29udGludWU7XG4gICAgICBjb25zdCBzdFggPSB0aGlzLnN0YXRpb25zW2ldLng7XG4gICAgICBjb25zdCBhcHByb2FjaGluZyA9IHRoaXMuZ2FsbGV5cy5zb21lKFxuICAgICAgICAoZykgPT4gIWcuZml0dGVkU3RhZ2VzW2ldICYmIGcueCA8IHN0WCArIDIwICYmIGcueCA+IHN0WCAtIDMwMFxuICAgICAgKTtcbiAgICAgIGlmIChhcHByb2FjaGluZykge1xuICAgICAgICB0YXJnZXRJZHggPSBpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRhcmdldElkeCA9PT0gbnVsbCkge1xuICAgICAgZm9yIChsZXQgaSA9IDAgYXMgMCB8IDEgfCAyOyBpIDwgMzsgaSA9IChpICsgMSkgYXMgMCB8IDEgfCAyKSB7XG4gICAgICAgIGlmICghdGhpcy5zdGF0aW9uU3RhZ2VkW2ldKSB7XG4gICAgICAgICAgdGFyZ2V0SWR4ID0gaTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0YXJnZXRJZHggPT09IG51bGwpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuc3RhdGlvblN0YWdlZFt0YXJnZXRJZHhdID0gdHJ1ZTtcbiAgICB0aGlzLmNhcnRDb29sZG93biA9IENBUlRfQ09PTERPV05fU0VDO1xuICAgIHRoaXMudXBkYXRlU3RhZ2VkQmFkZ2VzKCk7XG4gICAgc2hpcHlhcmRBdWRpby5wbGF5U2Z4KCdjbGljaycsIHsgcmF0ZTogMS4xNSB9KTtcbiAgICB0aGlzLnNwYXduQ2FsbG91dCh0aGlzLnN0YXRpb25zW3RhcmdldElkeF0ueCwgQ0FOQUxfWSAtIENBTkFMX0hBTEZfSCAtIDIyLCAnQ0FSVCBTVEFHRUQhJywgJyMyYzdhNTInKTtcbiAgICB0aGlzLnNldFN0YXR1cyhgUHJlLXN0YWdlZCBzdXBwbHkgY2FydCBhdCBTdGF0aW9uICR7dGFyZ2V0SWR4ICsgMX0gXHUyMDE0IG5leHQgbWF0Y2hpbmcgaHVsbCBhdXRvLWZpdHMhYCk7XG4gICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU3RhZ2VkQmFkZ2VzKCk6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICB0aGlzLnN0YXRpb25zW2ldPy5zdGFnZWRCYWRnZS5zZXRWaXNpYmxlKHRoaXMuc3RhdGlvblN0YWdlZFtpXSk7XG4gICAgfVxuICB9XG5cbiAgLy8gLS0tIFNpbXVsYXRpb24gTG9vcCAmIERldGVybWluaXN0aWMgc2ltKHNlY29uZHMpIC0tLVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMDUpO1xuICAgIHRoaXMucG9sbEhhcmR3YXJlR2FtZXBhZCgpO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHVibGljIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwID0gMSAvIDYwO1xuICAgIGxldCByZW1haW5pbmcgPSBNYXRoLm1heCgwLCBzZWNvbmRzKTtcbiAgICB3aGlsZSAocmVtYWluaW5nID4gMC4wMDAxKSB7XG4gICAgICBjb25zdCBkdCA9IE1hdGgubWluKHN0ZXAsIHJlbWFpbmluZyk7XG4gICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgIHJlbWFpbmluZyAtPSBkdDtcbiAgICB9XG4gICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIEFuaW1hdGUgd2F0ZXIgZ2VudGx5IGV2ZW4gb24gdGl0bGUgc2NyZWVuXG4gICAgY29uc3QgZmxvd011bCA9IHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuZXh0ZXJuYWxQYXVzZUxvY2sgPyAodGhpcy5zcGVlZEZhc3QgPyAxLjUgOiAxLjApIDogMC40NTtcbiAgICB0aGlzLndhdGVyVGlsZS50aWxlUG9zaXRpb25YIC09IDQyICogZmxvd011bCAqIGR0O1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnVwZGF0ZURlbW9HYWxsZXlzKGR0KTtcbiAgICAgIHRoaXMuZHJhd0dhdGVPdmVybGF5cygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuZXh0ZXJuYWxQYXVzZUxvY2spIHtcbiAgICAgIHRoaXMuZHJhd0dhdGVPdmVybGF5cygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHNoaWZ0ID0gdGhpcy5nZXRDdXJyZW50U2hpZnQoKTtcbiAgICBjb25zdCBzcGVlZEZhY3RvciA9IHRoaXMuc3BlZWRGYXN0ID8gMS41IDogMS4wO1xuXG4gICAgdGhpcy5lbGFwc2VkU2Vjb25kcyArPSBkdDtcblxuICAgIGlmICh0aGlzLmNhcnRDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMuY2FydENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5jYXJ0Q29vbGRvd24gLSBkdCk7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIGlmICh0aGlzLnN0YXRpb25GbGFzaFtpXSA+IDApIHtcbiAgICAgICAgdGhpcy5zdGF0aW9uRmxhc2hbaV0gPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRpb25GbGFzaFtpXSAtIGR0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTcGF3biB0aW1lclxuICAgIHRoaXMuc3Bhd25UaW1lciAtPSBkdCAqIHNwZWVkRmFjdG9yO1xuICAgIGNvbnN0IG5lZWRlZFJlbWFpbmluZyA9IHNoaWZ0LnF1b3RhIC0gdGhpcy5jb21wbGV0ZWQ7XG4gICAgY29uc3QgbWF4Q29uY3VycmVudCA9IE1hdGgubWF4KDEsIE1hdGgubWluKDMsIG5lZWRlZFJlbWFpbmluZyArIDEpKTtcbiAgICBpZiAodGhpcy5zcGF3blRpbWVyIDw9IDAgJiYgdGhpcy5nYWxsZXlzLmxlbmd0aCA8IG1heENvbmN1cnJlbnQpIHtcbiAgICAgIC8vIEVuc3VyZSBzcGFjaW5nIGZyb20gbW9zdCByZWNlbnRseSBzcGF3bmVkIGh1bGxcbiAgICAgIGNvbnN0IGxlZnRtb3N0ID0gdGhpcy5nYWxsZXlzLnJlZHVjZSgobWluLCBnKSA9PiBNYXRoLm1pbihtaW4sIGcueCksIEluZmluaXR5KTtcbiAgICAgIGlmIChsZWZ0bW9zdCA+IDE3NSkge1xuICAgICAgICB0aGlzLnNwYXduR2FsbGV5KCk7XG4gICAgICAgIHRoaXMuc3Bhd25UaW1lciA9IHNoaWZ0LnNwYXduSW50ZXJ2YWw7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTW92ZSBnYWxsZXlzICYgaGFuZGxlIGF1dG8tc3RhZ2VkIGNhcnRzICsgbWlzc2VkIHN0YXRpb24gbWFya2VycyArIGV4aXRcbiAgICBjb25zdCB0b1JlbW92ZTogR2FsbGV5QWN0b3JbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgaHVsbCBvZiB0aGlzLmdhbGxleXMpIHtcbiAgICAgIGh1bGwueCArPSBzaGlmdC5iYXNlU3BlZWQgKiBodWxsLnNwZWVkTXVsdGlwbGllciAqIHNwZWVkRmFjdG9yICogZHQ7XG4gICAgICBodWxsLmJvYlBoYXNlICs9IGR0ICogMy4xO1xuICAgICAgaHVsbC55ID0gQ0FOQUxfWSArIE1hdGguc2luKGh1bGwuYm9iUGhhc2UpICogMy41O1xuXG4gICAgICBodWxsLnNwcml0ZS5zZXRQb3NpdGlvbihodWxsLngsIGh1bGwueSk7XG4gICAgICBodWxsLmJhZGdlQ29udGFpbmVyLnNldFBvc2l0aW9uKGh1bGwueCwgaHVsbC55IC0gNTQpO1xuXG4gICAgICAvLyBDaGVjayBQcmUtU3RhZ2VkIENhcnQgYXV0by1maXQgYXQgc3dlZXQgc3BvdFxuICAgICAgZm9yIChsZXQgcyA9IDAgYXMgMCB8IDEgfCAyOyBzIDwgMzsgcyA9IChzICsgMSkgYXMgMCB8IDEgfCAyKSB7XG4gICAgICAgIGlmICghdGhpcy5zdGF0aW9uU3RhZ2VkW3NdKSBjb250aW51ZTtcbiAgICAgICAgY29uc3Qgc3RYID0gdGhpcy5zdGF0aW9uc1tzXS54O1xuICAgICAgICBjb25zdCBjYW5GaXQgPVxuICAgICAgICAgICFodWxsLmZpdHRlZFN0YWdlc1tzXSAmJlxuICAgICAgICAgIChzID09PSAwIHx8IChzID09PSAxICYmIGh1bGwuZml0dGVkU3RhZ2VzWzBdKSB8fCAocyA9PT0gMiAmJiBodWxsLmZpdHRlZFN0YWdlc1swXSAmJiBodWxsLmZpdHRlZFN0YWdlc1sxXSkpO1xuICAgICAgICBpZiAoY2FuRml0ICYmIE1hdGguYWJzKGh1bGwueCAtIHN0WCkgPD0gMTgpIHtcbiAgICAgICAgICB0aGlzLnN0YXRpb25TdGFnZWRbc10gPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLnVwZGF0ZVN0YWdlZEJhZGdlcygpO1xuICAgICAgICAgIHRoaXMuZGlzcGF0Y2hTdGF0aW9uKHMsIHRydWUpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIE1hcmsgbWlzc2VkIHN0YXRpb25zIHZpc3VhbGx5IG9uY2UgaHVsbCBkcmlmdHMgcGFzdCBnYXRlXG4gICAgICBmb3IgKGxldCBzID0gMDsgcyA8IDM7IHMrKykge1xuICAgICAgICBpZiAoIWh1bGwuZml0dGVkU3RhZ2VzW3NdICYmICFodWxsLm1pc3NlZEZsYWdzW3NdICYmIGh1bGwueCA+IHRoaXMuc3RhdGlvbnNbc10ueCArIEdBVEVfSEFMRl9XSURUSCArIDEwKSB7XG4gICAgICAgICAgaHVsbC5taXNzZWRGbGFnc1tzXSA9IHRydWU7XG4gICAgICAgICAgdGhpcy51cGRhdGVHYWxsZXlPcmRlckJhZGdlKGh1bGwpO1xuICAgICAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KHRoaXMuc3RhdGlvbnNbc10ueCwgQ0FOQUxfWSAtIDQwLCAnTUlTU0VEIEdBVEUhJywgJyNiNTMyMmEnKTtcbiAgICAgICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ21pc3MnLCB7IHZvbHVtZTogMC42IH0pO1xuICAgICAgICAgIHRoaXMuc3RyZWFrID0gMDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoaHVsbC54ID49IEVYSVRfWCkge1xuICAgICAgICB0b1JlbW92ZS5wdXNoKGh1bGwpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgaHVsbCBvZiB0b1JlbW92ZSkge1xuICAgICAgdGhpcy5oYW5kbGVHYWxsZXlFeGl0KGh1bGwpO1xuICAgIH1cblxuICAgIHRoaXMudXBkYXRlV2FrZXMoKTtcbiAgICB0aGlzLnVwZGF0ZUNhbGxvdXRzQW5kUmluZ3MoZHQpO1xuICAgIHRoaXMuZHJhd0dhdGVPdmVybGF5cygpO1xuXG4gICAgaWYgKHRoaXMuc3RhdHVzVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnN0YXR1c1RpbWVyIC09IGR0O1xuICAgIH1cblxuICAgIHRoaXMuaHVkRW1pdEFjY3VtICs9IGR0O1xuICAgIGlmICh0aGlzLmh1ZEVtaXRBY2N1bSA+PSAwLjEpIHtcbiAgICAgIHRoaXMuaHVkRW1pdEFjY3VtID0gMDtcbiAgICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVEZW1vR2FsbGV5cyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy53YWtlR2Z4LmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBkIG9mIHRoaXMuZGVtb0dhbGxleXMpIHtcbiAgICAgIGQueCArPSBkLnNwZWVkICogZHQ7XG4gICAgICBkLnBoYXNlICs9IGR0ICogMi41O1xuICAgICAgaWYgKGQueCA+IFdPUkxEX1cgKyAxMzApIHtcbiAgICAgICAgZC54ID0gLTEzMDtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHkgPSBDQU5BTF9ZICsgTWF0aC5zaW4oZC5waGFzZSkgKiAzO1xuICAgICAgZC5zcHJpdGUuc2V0UG9zaXRpb24oZC54LCB5KTtcbiAgICAgIHRoaXMuZHJhd1dha2VBdChkLnggLSA1NiwgeSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkdhbGxleSgpOiB2b2lkIHtcbiAgICBjb25zdCBzaGlmdCA9IHRoaXMuZ2V0Q3VycmVudFNoaWZ0KCk7XG4gICAgY29uc3QgaWQgPSB0aGlzLm5leHRHYWxsZXlJZCsrO1xuICAgIGNvbnN0IGlzUmVmaXQgPSBzaGlmdC5hbGxvd1JlZml0T3JkZXJzICYmIGlkICUgMyA9PT0gMDtcbiAgICBjb25zdCBpc0V4cHJlc3MgPSBzaGlmdC5pZCA+PSAyICYmIGlkICUgNCA9PT0gMCAmJiAhaXNSZWZpdDtcblxuICAgIGNvbnN0IHN0YXJ0U3RhZ2UgPSBpc1JlZml0ID8gMSA6IDA7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUoRU5UUllfWCwgQ0FOQUxfWSwgJ2dhbGxleV9zdGFnZXMnLCBzdGFydFN0YWdlKVxuICAgICAgLnNldFNjYWxlKDAuNDIpXG4gICAgICAuc2V0RGVwdGgoNik7XG5cbiAgICAvLyBPcmRlciBUYWcgYWJvdmUgaHVsbCBzaG93aW5nIFsxXSBbMl0gWzNdXG4gICAgY29uc3Qgc2xvdFcgPSAyNDtcbiAgICBjb25zdCBzbG90R2FwID0gNTtcbiAgICBjb25zdCB0b3RhbFcgPSBzbG90VyAqIDMgKyBzbG90R2FwICogMiArIDEyO1xuICAgIGNvbnN0IHBhbmVsQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCB0b3RhbFcsIDI4LCAweGY2ZWVkYiwgMC45NClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIDB4MWU0YjZlLCAxKTtcblxuICAgIGNvbnN0IGJhZGdlU2xvdHM6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGVbXSA9IFtdO1xuICAgIGNvbnN0IGJhZGdlU2xvdFRleHRzOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dFtdID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIGNvbnN0IHN4ID0gLTI5ICsgaSAqIChzbG90VyArIHNsb3RHYXApO1xuICAgICAgY29uc3QgcmVjdCA9IHRoaXMuYWRkLnJlY3RhbmdsZShzeCwgMCwgc2xvdFcsIDIwLCAweGZmZmZmZiwgMSkuc2V0U3Ryb2tlU3R5bGUoMS41LCAweDFlNGI2ZSwgMSk7XG4gICAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChzeCwgMCwgU3RyaW5nKGkgKyAxKSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlZhcmVsYSBSb3VuZFwiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzFlNGI2ZSdcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgYmFkZ2VTbG90cy5wdXNoKHJlY3QpO1xuICAgICAgYmFkZ2VTbG90VGV4dHMucHVzaCh0eHQpO1xuICAgIH1cblxuICAgIGNvbnN0IHRhZ0xhYmVsID0gaXNSZWZpdCA/ICdSRUZJVCcgOiBpc0V4cHJlc3MgPyAnRVhQUkVTUycgOiAnJztcbiAgICBjb25zdCB0YWdUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0yMSwgdGFnTGFiZWwsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiVmFyZWxhIFJvdW5kXCIsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IGlzUmVmaXQgPyAnIzJjN2E1MicgOiAnI2I4NGEzMicsXG4gICAgICAgIHBhZGRpbmc6IHsgbGVmdDogNSwgcmlnaHQ6IDUsIHRvcDogMSwgYm90dG9tOiAxIH1cbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRWaXNpYmxlKHRhZ0xhYmVsLmxlbmd0aCA+IDApO1xuXG4gICAgY29uc3Qgc2VhbEJhZGdlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDU2LCAwLCAnXHUyNjA1Jywge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGVjdHJhbFwiLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGNvbG9yOiAnI2M0OTIzNCcsXG4gICAgICAgIHN0cm9rZTogJyMyYTIxMTgnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDNcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIGNvbnN0IGJhZGdlQ29udGFpbmVyID0gdGhpcy5hZGRcbiAgICAgIC5jb250YWluZXIoRU5UUllfWCwgQ0FOQUxfWSAtIDU0LCBbcGFuZWxCZywgLi4uYmFkZ2VTbG90cywgLi4uYmFkZ2VTbG90VGV4dHMsIHRhZ1RleHQsIHNlYWxCYWRnZV0pXG4gICAgICAuc2V0RGVwdGgoMTApO1xuXG4gICAgY29uc3QgYWN0b3I6IEdhbGxleUFjdG9yID0ge1xuICAgICAgaWQsXG4gICAgICB4OiBFTlRSWV9YLFxuICAgICAgeTogQ0FOQUxfWSxcbiAgICAgIGJvYlBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICBzdGFnZTogc3RhcnRTdGFnZSxcbiAgICAgIHJlcXVpcmVkU3RhZ2VzOiBbIWlzUmVmaXQsIHRydWUsIHRydWVdLFxuICAgICAgZml0dGVkU3RhZ2VzOiBbaXNSZWZpdCwgZmFsc2UsIGZhbHNlXSxcbiAgICAgIG1pc3NlZEZsYWdzOiBbZmFsc2UsIGZhbHNlLCBmYWxzZV0sXG4gICAgICBpc1JlZml0LFxuICAgICAgaXNFeHByZXNzLFxuICAgICAgc3BlZWRNdWx0aXBsaWVyOiBpc0V4cHJlc3MgPyAxLjE4IDogMS4wLFxuICAgICAgcXVhbGl0eUFwcHJvdmVkOiBmYWxzZSxcbiAgICAgIHNwcml0ZSxcbiAgICAgIGJhZGdlQ29udGFpbmVyLFxuICAgICAgYmFkZ2VTbG90cyxcbiAgICAgIGJhZGdlU2xvdFRleHRzLFxuICAgICAgdGFnVGV4dCxcbiAgICAgIHNlYWxCYWRnZVxuICAgIH07XG5cbiAgICB0aGlzLnVwZGF0ZUdhbGxleU9yZGVyQmFkZ2UoYWN0b3IpO1xuICAgIHRoaXMuZ2FsbGV5cy5wdXNoKGFjdG9yKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlR2FsbGV5T3JkZXJCYWRnZShodWxsOiBHYWxsZXlBY3Rvcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCByZWN0ID0gaHVsbC5iYWRnZVNsb3RzW2ldO1xuICAgICAgY29uc3QgdHh0ID0gaHVsbC5iYWRnZVNsb3RUZXh0c1tpXTtcbiAgICAgIGlmIChodWxsLmZpdHRlZFN0YWdlc1tpXSkge1xuICAgICAgICByZWN0LnNldEZpbGxTdHlsZSgweDJjN2E1MiwgMSkuc2V0U3Ryb2tlU3R5bGUoMS41LCAweDFjNTQzNywgMSk7XG4gICAgICAgIHR4dC5zZXRUZXh0KCdcdTI3MTMnKS5zZXRDb2xvcignI2ZmZmZmZicpO1xuICAgICAgfSBlbHNlIGlmIChodWxsLm1pc3NlZEZsYWdzW2ldKSB7XG4gICAgICAgIHJlY3Quc2V0RmlsbFN0eWxlKDB4YjUzMjJhLCAxKS5zZXRTdHJva2VTdHlsZSgxLjUsIDB4NzMxZDE4LCAxKTtcbiAgICAgICAgdHh0LnNldFRleHQoJ1x1MDBENycpLnNldENvbG9yKCcjZmZmZmZmJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZWN0LnNldEZpbGxTdHlsZSgweGZmZmFmMCwgMSkuc2V0U3Ryb2tlU3R5bGUoMS41LCAweDFlNGI2ZSwgMSk7XG4gICAgICAgIHR4dC5zZXRUZXh0KFN0cmluZyhpICsgMSkpLnNldENvbG9yKCcjMWU0YjZlJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVHYWxsZXlFeGl0KGh1bGw6IEdhbGxleUFjdG9yKTogdm9pZCB7XG4gICAgY29uc3QgaWR4ID0gdGhpcy5nYWxsZXlzLmluZGV4T2YoaHVsbCk7XG4gICAgaWYgKGlkeCAhPT0gLTEpIHRoaXMuZ2FsbGV5cy5zcGxpY2UoaWR4LCAxKTtcblxuICAgIGNvbnN0IGlzQ29tcGxldGUgPSBodWxsLnN0YWdlID49IDM7XG4gICAgaHVsbC5zcHJpdGUuZGVzdHJveSgpO1xuICAgIGh1bGwuYmFkZ2VDb250YWluZXIuZGVzdHJveSgpO1xuXG4gICAgY29uc3Qgc2hpZnQgPSB0aGlzLmdldEN1cnJlbnRTaGlmdCgpO1xuXG4gICAgaWYgKGlzQ29tcGxldGUpIHtcbiAgICAgIHRoaXMuY29tcGxldGVkKys7XG4gICAgICBjb25zdCBsYXVuY2hCb251cyA9IGh1bGwucXVhbGl0eUFwcHJvdmVkID8gMTUwIDogMTAwO1xuICAgICAgdGhpcy5zY29yZSArPSBsYXVuY2hCb251cztcbiAgICAgIHNoaXB5YXJkQXVkaW8ucGxheVNmeCgnYmVsbCcpO1xuICAgICAgc2hpcHlhcmRBdWRpby5wbGF5U2Z4KCdzcGxhc2gnLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KFdPUkxEX1cgLSAxNDAsIENBTkFMX1kgLSA1NiwgYEdBTExFWSBMQVVOQ0hFRCEgKyR7bGF1bmNoQm9udXN9YCwgJyMyYzdhNTInKTtcbiAgICAgIHRoaXMuc2V0U3RhdHVzKGBHYWxsZXkgIyR7dGhpcy5jb21wbGV0ZWR9IGxhdW5jaGVkIGludG8gdGhlIEFkcmlhdGljIExhZ29vbiFgKTtcblxuICAgICAgaWYgKHRoaXMuY29tcGxldGVkID49IHNoaWZ0LnF1b3RhKSB7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ3NoaWZ0X2NvbXBsZXRlJztcbiAgICAgICAgdGhpcy5jbGVhckFjdGl2ZUdhbGxleXMoKTtcbiAgICAgICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgICAgICAgZ2FtZUV2ZW50cy5lbWl0KCdzaGlmdENvbXBsZXRlJywge1xuICAgICAgICAgIHNoaWZ0SW5kZXg6IHRoaXMuc2hpZnRJbmRleCxcbiAgICAgICAgICBjb21wbGV0ZWQ6IHRoaXMuY29tcGxldGVkLFxuICAgICAgICAgIHF1b3RhOiBzaGlmdC5xdW90YSxcbiAgICAgICAgICBlbGFwc2VkU2Vjb25kczogdGhpcy5lbGFwc2VkU2Vjb25kcyxcbiAgICAgICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgICAgICBhY2N1cmFjeTogdGhpcy5jb21wdXRlQWNjdXJhY3koKSxcbiAgICAgICAgICBpc0ZpbmFsVmljdG9yeTogdGhpcy5zaGlmdEluZGV4ID49IFNISUZUUy5sZW5ndGggLSAxXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubGl2ZXMgPSBNYXRoLm1heCgwLCB0aGlzLmxpdmVzIC0gMSk7XG4gICAgICB0aGlzLnN0cmVhayA9IDA7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ21pc3MnKTtcbiAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KFdPUkxEX1cgLSAxNjAsIENBTkFMX1kgLSA1NiwgJ1NFTlQgVE8gUkVXT1JLISAtMSBTRUFMJywgJyNiNTMyMmEnKTtcbiAgICAgIHRoaXMuc2V0U3RhdHVzKCdJbmNvbXBsZXRlIGh1bGwgZGl2ZXJ0ZWQgdG8gUmV3b3JrIERvY2shIFdhdGNoIGFsbCAzIGdhdGVzLicpO1xuXG4gICAgICBpZiAodGhpcy5saXZlcyA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdGhpcy5jbGVhckFjdGl2ZUdhbGxleXMoKTtcbiAgICAgICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgICAgICAgZ2FtZUV2ZW50cy5lbWl0KCdnYW1lT3ZlcicsIHtcbiAgICAgICAgICBzaGlmdEluZGV4OiB0aGlzLnNoaWZ0SW5kZXgsXG4gICAgICAgICAgY29tcGxldGVkOiB0aGlzLmNvbXBsZXRlZCxcbiAgICAgICAgICBxdW90YTogc2hpZnQucXVvdGEsXG4gICAgICAgICAgZWxhcHNlZFNlY29uZHM6IHRoaXMuZWxhcHNlZFNlY29uZHMsXG4gICAgICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICAgICAgYWNjdXJhY3k6IHRoaXMuY29tcHV0ZUFjY3VyYWN5KClcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTWF0Y2hpbmdHYWxsZXlJbkdhdGUoc3RhdGlvbklkeDogU3RhdGlvbkluZGV4KTogR2FsbGV5QWN0b3IgfCBudWxsIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGlvbnNbc3RhdGlvbklkeF07XG4gICAgaWYgKCFzdCB8fCAhc3QuYWN0aXZlKSByZXR1cm4gbnVsbDtcblxuICAgIGZvciAoY29uc3QgaHVsbCBvZiB0aGlzLmdhbGxleXMpIHtcbiAgICAgIGlmIChNYXRoLmFicyhodWxsLnggLSBzdC54KSA+IEdBVEVfSEFMRl9XSURUSCkgY29udGludWU7XG4gICAgICBpZiAoc3RhdGlvbklkeCA9PT0gMykge1xuICAgICAgICBpZiAoaHVsbC5zdGFnZSA+PSAzICYmICFodWxsLnF1YWxpdHlBcHByb3ZlZCkgcmV0dXJuIGh1bGw7XG4gICAgICB9IGVsc2UgaWYgKHN0YXRpb25JZHggPT09IDApIHtcbiAgICAgICAgaWYgKCFodWxsLmZpdHRlZFN0YWdlc1swXSkgcmV0dXJuIGh1bGw7XG4gICAgICB9IGVsc2UgaWYgKHN0YXRpb25JZHggPT09IDEpIHtcbiAgICAgICAgaWYgKGh1bGwuZml0dGVkU3RhZ2VzWzBdICYmICFodWxsLmZpdHRlZFN0YWdlc1sxXSkgcmV0dXJuIGh1bGw7XG4gICAgICB9IGVsc2UgaWYgKHN0YXRpb25JZHggPT09IDIpIHtcbiAgICAgICAgaWYgKGh1bGwuZml0dGVkU3RhZ2VzWzBdICYmIGh1bGwuZml0dGVkU3RhZ2VzWzFdICYmICFodWxsLmZpdHRlZFN0YWdlc1syXSkgcmV0dXJuIGh1bGw7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3R2F0ZU92ZXJsYXlzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmdhdGVHZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnN0YXRpb25zKSB7XG4gICAgICBpZiAoIXN0LmFjdGl2ZSkgY29udGludWU7XG4gICAgICBjb25zdCBtYXRjaCA9IHRoaXMuc2NyZWVuID09PSAncGxheWluZycgPyB0aGlzLmZpbmRNYXRjaGluZ0dhbGxleUluR2F0ZShzdC5pbmRleCkgOiBudWxsO1xuICAgICAgY29uc3QgaW5Td2VldCA9IG1hdGNoID8gTWF0aC5hYnMobWF0Y2gueCAtIHN0LngpIDw9IFNXRUVUX1NQT1RfSEFMRiA6IGZhbHNlO1xuICAgICAgY29uc3QgZmxhc2ggPSB0aGlzLnN0YXRpb25GbGFzaFtzdC5pbmRleF0gPiAwO1xuXG4gICAgICBjb25zdCBsZWZ0ID0gc3QueCAtIEdBVEVfSEFMRl9XSURUSDtcbiAgICAgIGNvbnN0IHJpZ2h0ID0gc3QueCArIEdBVEVfSEFMRl9XSURUSDtcbiAgICAgIGNvbnN0IHRvcCA9IENBTkFMX1kgLSBDQU5BTF9IQUxGX0ggKyA4O1xuICAgICAgY29uc3QgYm90dG9tID0gQ0FOQUxfWSArIENBTkFMX0hBTEZfSCAtIDg7XG5cbiAgICAgIC8vIFN1YnRsZSBzaGFkZWQgZ2F0ZSB6b25lIGZpbGxcbiAgICAgIGNvbnN0IGZpbGxDb2xvciA9IGZsYXNoXG4gICAgICAgID8gMHhlN2MxNmFcbiAgICAgICAgOiBpblN3ZWV0XG4gICAgICAgICAgPyAweGU3YzE2YVxuICAgICAgICAgIDogbWF0Y2hcbiAgICAgICAgICAgID8gMHhmNmVlZGJcbiAgICAgICAgICAgIDogc3QuaW5kZXggPT09IDNcbiAgICAgICAgICAgICAgPyAweGM0OTIzNFxuICAgICAgICAgICAgICA6IDB4MWU0YjZlO1xuICAgICAgY29uc3QgZmlsbEFscGhhID0gZmxhc2ggPyAwLjI4IDogaW5Td2VldCA/IDAuMjIgOiBtYXRjaCA/IDAuMTQgOiAwLjA4O1xuICAgICAgZy5maWxsU3R5bGUoZmlsbENvbG9yLCBmaWxsQWxwaGEpO1xuICAgICAgZy5maWxsUmVjdChsZWZ0LCB0b3AsIEdBVEVfSEFMRl9XSURUSCAqIDIsIGJvdHRvbSAtIHRvcCk7XG5cbiAgICAgIC8vIENvcm5lciBibHVlcHJpbnQgYnJhY2tldHNcbiAgICAgIGNvbnN0IHN0cm9rZUNvbG9yID0gaW5Td2VldCA/IDB4ZTdjMTZhIDogbWF0Y2ggPyAweGY2ZWVkYiA6IHN0LmluZGV4ID09PSAzID8gMHhlN2MxNmEgOiAweGFhZDVlYztcbiAgICAgIGNvbnN0IHN0cm9rZUFscGhhID0gbWF0Y2ggfHwgZmxhc2ggPyAwLjk1IDogMC42NTtcbiAgICAgIGNvbnN0IHN0cm9rZVcgPSBpblN3ZWV0ID8gMy41IDogbWF0Y2ggPyAzIDogMjtcbiAgICAgIGcubGluZVN0eWxlKHN0cm9rZVcsIHN0cm9rZUNvbG9yLCBzdHJva2VBbHBoYSk7XG5cbiAgICAgIGNvbnN0IGFybSA9IDIwO1xuICAgICAgLy8gVG9wLWxlZnRcbiAgICAgIGcubGluZUJldHdlZW4obGVmdCwgdG9wICsgYXJtLCBsZWZ0LCB0b3ApO1xuICAgICAgZy5saW5lQmV0d2VlbihsZWZ0LCB0b3AsIGxlZnQgKyBhcm0sIHRvcCk7XG4gICAgICAvLyBUb3AtcmlnaHRcbiAgICAgIGcubGluZUJldHdlZW4ocmlnaHQgLSBhcm0sIHRvcCwgcmlnaHQsIHRvcCk7XG4gICAgICBnLmxpbmVCZXR3ZWVuKHJpZ2h0LCB0b3AsIHJpZ2h0LCB0b3AgKyBhcm0pO1xuICAgICAgLy8gQm90dG9tLWxlZnRcbiAgICAgIGcubGluZUJldHdlZW4obGVmdCwgYm90dG9tIC0gYXJtLCBsZWZ0LCBib3R0b20pO1xuICAgICAgZy5saW5lQmV0d2VlbihsZWZ0LCBib3R0b20sIGxlZnQgKyBhcm0sIGJvdHRvbSk7XG4gICAgICAvLyBCb3R0b20tcmlnaHRcbiAgICAgIGcubGluZUJldHdlZW4ocmlnaHQgLSBhcm0sIGJvdHRvbSwgcmlnaHQsIGJvdHRvbSk7XG4gICAgICBnLmxpbmVCZXR3ZWVuKHJpZ2h0LCBib3R0b20sIHJpZ2h0LCBib3R0b20gLSBhcm0pO1xuXG4gICAgICAvLyBDZW50ZXIgU3dlZXQtU3BvdCBzaWdodGxpbmVcbiAgICAgIGcubGluZVN0eWxlKGluU3dlZXQgPyAyLjUgOiAxLjUsIGluU3dlZXQgPyAweGZmZGQ3NSA6IDB4ZjZlZWRiLCBpblN3ZWV0ID8gMC45NSA6IDAuNCk7XG4gICAgICBnLmxpbmVCZXR3ZWVuKHN0LngsIHRvcCArIDYsIHN0LngsIHRvcCArIDI0KTtcbiAgICAgIGcubGluZUJldHdlZW4oc3QueCwgYm90dG9tIC0gMjQsIHN0LngsIGJvdHRvbSAtIDYpO1xuICAgIH1cblxuICAgIC8vIERyYXcgZXhwYW5kaW5nIGNvbXBhc3MgcmluZyBidXJzdHNcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yaW5ncykge1xuICAgICAgY29uc3QgcHJvZ3Jlc3MgPSAxIC0gci5saWZlIC8gci5tYXhMaWZlO1xuICAgICAgY29uc3QgcmFkID0gUGhhc2VyLk1hdGguTGluZWFyKHIucmFkaXVzLCByLm1heFJhZGl1cywgcHJvZ3Jlc3MpO1xuICAgICAgY29uc3QgYWxwaGEgPSBNYXRoLm1heCgwLCAxIC0gcHJvZ3Jlc3MpO1xuICAgICAgZy5saW5lU3R5bGUoMywgci5jb2xvciwgYWxwaGEpO1xuICAgICAgZy5zdHJva2VDaXJjbGUoci54LCByLnksIHJhZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXYWtlcygpOiB2b2lkIHtcbiAgICB0aGlzLndha2VHZnguY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGh1bGwgb2YgdGhpcy5nYWxsZXlzKSB7XG4gICAgICB0aGlzLmRyYXdXYWtlQXQoaHVsbC54IC0gNTgsIGh1bGwueSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3V2FrZUF0KHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMud2FrZUdmeDtcbiAgICBnLmxpbmVTdHlsZSgyLCAweGRmZjRmZiwgMC4zNik7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyh4LCB5IC0gNik7XG4gICAgZy5saW5lVG8oeCAtIDM2LCB5IC0gMjApO1xuICAgIGcubW92ZVRvKHgsIHkgKyA2KTtcbiAgICBnLmxpbmVUbyh4IC0gMzYsIHkgKyAyMCk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVQYXJ0RHJvcChmcm9tWDogbnVtYmVyLCBmcm9tWTogbnVtYmVyLCBodWxsOiBHYWxsZXlBY3RvciwgcGFydEZyYW1lOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBmbHlpbmcgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZShmcm9tWCwgZnJvbVksICdzdXBwbHlfcGFydHMnLCBwYXJ0RnJhbWUpXG4gICAgICAuc2V0U2NhbGUoMC4zMilcbiAgICAgIC5zZXREZXB0aCgxNCk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGZseWluZyxcbiAgICAgIHg6IGh1bGwueCxcbiAgICAgIHk6IGh1bGwueSxcbiAgICAgIHNjYWxlOiAwLjE2LFxuICAgICAgYWxwaGE6IDAuMixcbiAgICAgIGR1cmF0aW9uOiAyMTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZUluJyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGZseWluZy5kZXN0cm95KClcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYW5pbWF0ZUh1bGxQb3AoaHVsbDogR2FsbGV5QWN0b3IpOiB2b2lkIHtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogaHVsbC5zcHJpdGUsXG4gICAgICBzY2FsZVg6IDAuNDcsXG4gICAgICBzY2FsZVk6IDAuNDcsXG4gICAgICBkdXJhdGlvbjogOTUsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCdcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25SaW5nKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb2xvcjogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5yaW5ncy5wdXNoKHsgeCwgeSwgcmFkaXVzOiAxOCwgbWF4UmFkaXVzOiA3MiwgY29sb3IsIGxpZmU6IDAuMzUsIG1heExpZmU6IDAuMzUgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQ2FsbG91dCh4OiBudW1iZXIsIHk6IG51bWJlciwgbGFiZWw6IHN0cmluZywgY29sb3JIZXg6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGVjdHJhbFwiLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmZhZjAnLFxuICAgICAgICBzdHJva2U6IGNvbG9ySGV4LFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDVcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgyMCk7XG5cbiAgICB0aGlzLmNhbGxvdXRzLnB1c2goeyB0ZXh0OiB0eHQsIHZ5OiAtNDIsIGxpZmU6IDAuOTUsIG1heExpZmU6IDAuOTUgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbGxvdXRzQW5kUmluZ3MoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmNhbGxvdXRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5jYWxsb3V0c1tpXTtcbiAgICAgIGMubGlmZSAtPSBkdDtcbiAgICAgIGMudGV4dC55ICs9IGMudnkgKiBkdDtcbiAgICAgIGMudGV4dC5zZXRBbHBoYShNYXRoLm1heCgwLCBjLmxpZmUgLyBjLm1heExpZmUpKTtcbiAgICAgIGlmIChjLmxpZmUgPD0gMCkge1xuICAgICAgICBjLnRleHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNhbGxvdXRzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5yaW5ncy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgciA9IHRoaXMucmluZ3NbaV07XG4gICAgICByLmxpZmUgLT0gZHQ7XG4gICAgICBpZiAoci5saWZlIDw9IDApIHtcbiAgICAgICAgdGhpcy5yaW5ncy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckFjdGl2ZUdhbGxleXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBodWxsIG9mIHRoaXMuZ2FsbGV5cykge1xuICAgICAgaHVsbC5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgaHVsbC5iYWRnZUNvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuZ2FsbGV5cyA9IFtdO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhclZmeCgpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jYWxsb3V0cykgYy50ZXh0LmRlc3Ryb3koKTtcbiAgICB0aGlzLmNhbGxvdXRzID0gW107XG4gICAgdGhpcy5yaW5ncyA9IFtdO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRTdGF0dXMobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXR1c1RleHQgPSBtc2c7XG4gICAgdGhpcy5zdGF0dXNUaW1lciA9IDQuMDtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZUFjY3VyYWN5KCk6IG51bWJlciB7XG4gICAgaWYgKHRoaXMudG90YWxBdHRlbXB0cyA9PT0gMCkgcmV0dXJuIDEwMDtcbiAgICByZXR1cm4gTWF0aC5yb3VuZCgodGhpcy5nb29kQXR0ZW1wdHMgLyB0aGlzLnRvdGFsQXR0ZW1wdHMpICogMTAwKTtcbiAgfVxuXG4gIHByaXZhdGUgcG9sbEhhcmR3YXJlR2FtZXBhZCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmV4dGVybmFsUGF1c2VMb2NrKSByZXR1cm47XG4gICAgaWYgKHR5cGVvZiBuYXZpZ2F0b3IgPT09ICd1bmRlZmluZWQnIHx8ICFuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMpIHJldHVybjtcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCk7XG4gICAgY29uc3QgcGFkID0gcGFkcz8uWzBdO1xuICAgIGlmICghcGFkKSByZXR1cm47XG5cbiAgICAvLyBNYXAgQS9CL1gvWSAoYnV0dG9ucyAwLCAxLCAyLCAzKSB0byBTdGF0aW9ucyAxLzIvMy80IGFuZCBSQiAoNSkgdG8gUHJlLVN0YWdlIENhcnRcbiAgICBjb25zdCBtYXBwaW5nOiBBcnJheTx7IGJ0bjogbnVtYmVyOyBhY3Rpb246ICgpID0+IHZvaWQgfT4gPSBbXG4gICAgICB7IGJ0bjogMiwgYWN0aW9uOiAoKSA9PiB0aGlzLmRpc3BhdGNoU3RhdGlvbigwKSB9LCAvLyBYIC0+IFN0YXRpb24gMVxuICAgICAgeyBidG46IDAsIGFjdGlvbjogKCkgPT4gdGhpcy5kaXNwYXRjaFN0YXRpb24oMSkgfSwgLy8gQSAtPiBTdGF0aW9uIDJcbiAgICAgIHsgYnRuOiAxLCBhY3Rpb246ICgpID0+IHRoaXMuZGlzcGF0Y2hTdGF0aW9uKDIpIH0sIC8vIEIgLT4gU3RhdGlvbiAzXG4gICAgICB7IGJ0bjogMywgYWN0aW9uOiAoKSA9PiB0aGlzLmRpc3BhdGNoU3RhdGlvbigzKSB9LCAvLyBZIC0+IFN0YXRpb24gNFxuICAgICAgeyBidG46IDUsIGFjdGlvbjogKCkgPT4gdGhpcy50cmlnZ2VyUHJlU3RhZ2VDYXJ0KCkgfSAvLyBSQiAtPiBQcmUtU3RhZ2VcbiAgICBdO1xuXG4gICAgZm9yIChjb25zdCBtIG9mIG1hcHBpbmcpIHtcbiAgICAgIGNvbnN0IHByZXNzZWQgPSBCb29sZWFuKHBhZC5idXR0b25zW20uYnRuXT8ucHJlc3NlZCk7XG4gICAgICBjb25zdCB3YXNQcmVzc2VkID0gQm9vbGVhbih0aGlzLnByZXZHYW1lcGFkQnV0dG9uc1ttLmJ0bl0pO1xuICAgICAgaWYgKHByZXNzZWQgJiYgIXdhc1ByZXNzZWQpIHtcbiAgICAgICAgbS5hY3Rpb24oKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucHJldkdhbWVwYWRCdXR0b25zW20uYnRuXSA9IHByZXNzZWQ7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGVtaXRIdWRTbmFwc2hvdCgpOiB2b2lkIHtcbiAgICBjb25zdCBzaGlmdCA9IHRoaXMuZ2V0Q3VycmVudFNoaWZ0KCk7XG4gICAgY29uc3Qgc3RhdGlvblJlYWR5OiBbYm9vbGVhbiwgYm9vbGVhbiwgYm9vbGVhbiwgYm9vbGVhbl0gPSBbXG4gICAgICBCb29sZWFuKHRoaXMuZmluZE1hdGNoaW5nR2FsbGV5SW5HYXRlKDApKSxcbiAgICAgIEJvb2xlYW4odGhpcy5maW5kTWF0Y2hpbmdHYWxsZXlJbkdhdGUoMSkpLFxuICAgICAgQm9vbGVhbih0aGlzLmZpbmRNYXRjaGluZ0dhbGxleUluR2F0ZSgyKSksXG4gICAgICBCb29sZWFuKHRoaXMuZmluZE1hdGNoaW5nR2FsbGV5SW5HYXRlKDMpKVxuICAgIF07XG5cbiAgICBjb25zdCBzbmFwc2hvdDogSHVkU25hcHNob3QgPSB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2hpZnRJbmRleDogdGhpcy5zaGlmdEluZGV4LFxuICAgICAgc2hpZnROYW1lOiBgU0hJRlQgJHtzaGlmdC5pZH1gLFxuICAgICAgY29tcGxldGVkOiB0aGlzLmNvbXBsZXRlZCxcbiAgICAgIHF1b3RhOiBzaGlmdC5xdW90YSxcbiAgICAgIGVsYXBzZWRTZWNvbmRzOiB0aGlzLmVsYXBzZWRTZWNvbmRzLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBzdHJlYWs6IHRoaXMuc3RyZWFrLFxuICAgICAgYmVzdFN0cmVhazogdGhpcy5iZXN0U3RyZWFrLFxuICAgICAgbGl2ZXM6IHRoaXMubGl2ZXMsXG4gICAgICBtYXhMaXZlczogTUFYX0xJVkVTLFxuICAgICAgYWNjdXJhY3k6IHRoaXMuY29tcHV0ZUFjY3VyYWN5KCksXG4gICAgICBzcGVlZEZhc3Q6IHRoaXMuc3BlZWRGYXN0LFxuICAgICAgaGFzUHJlU3RhZ2VDYXJ0OiBzaGlmdC5oYXNQcmVTdGFnZUNhcnQsXG4gICAgICBjYXJ0Q29vbGRvd246IHRoaXMuY2FydENvb2xkb3duLFxuICAgICAgaGFzUXVhbGl0eUdhdGU6IHNoaWZ0Lmhhc1F1YWxpdHlHYXRlLFxuICAgICAgc3RhdGlvblJlYWR5LFxuICAgICAgc3RhdGlvblN0YWdlZDogWy4uLnRoaXMuc3RhdGlvblN0YWdlZF0gYXMgW2Jvb2xlYW4sIGJvb2xlYW4sIGJvb2xlYW5dLFxuICAgICAgc3RhdHVzVGV4dDogdGhpcy5zdGF0dXNUZXh0XG4gICAgfTtcblxuICAgIGdhbWVFdmVudHMuZW1pdCgnaHVkVXBkYXRlJywgc25hcHNob3QpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICd0aW1iZXInXG4gIHwgJ3NhaWwnXG4gIHwgJ3JhdGlvbnMnXG4gIHwgJ2JlbGwnXG4gIHwgJ2FwcHJvdmUnXG4gIHwgJ21pc3MnXG4gIHwgJ2NsaWNrJ1xuICB8ICdzcGxhc2gnO1xuXG5jbGFzcyBTaGlweWFyZEF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2Fyc2VuYWxfZ2FsbGV5X2xpbmVfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NVxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMubWdyLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vdmVuZXRpYW5fdGhlbWUubXAzJyxcbiAgICAgICAgdGltYmVyOiAnYXNzZXRzL2F1ZGlvL3NmeF90aW1iZXIud2F2JyxcbiAgICAgICAgc2FpbDogJ2Fzc2V0cy9hdWRpby9zZnhfc2FpbC53YXYnLFxuICAgICAgICByYXRpb25zOiAnYXNzZXRzL2F1ZGlvL3NmeF9yYXRpb25zLndhdicsXG4gICAgICAgIGJlbGw6ICdhc3NldHMvYXVkaW8vc2Z4X2JlbGwud2F2JyxcbiAgICAgICAgYXBwcm92ZTogJ2Fzc2V0cy9hdWRpby9zZnhfYXBwcm92ZS53YXYnLFxuICAgICAgICBtaXNzOiAnYXNzZXRzL2F1ZGlvL3NmeF9taXNzLndhdicsXG4gICAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICAgICAgICBzcGxhc2g6ICdhc3NldHMvYXVkaW8vc2Z4X3NwbGFzaC53YXYnXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5vbi1mYXRhbCBpbiBoZWFkbGVzcy9vZmZsaW5lIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzIsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlTZngoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgcmF0ZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KGtleSwgb3B0cyk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5tZ3IuaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tZ3IuaXNNdXRlZCgpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBzaGlweWFyZEF1ZGlvID0gbmV3IFNoaXB5YXJkQXVkaW8oKTtcbiIsICJpbXBvcnQgeyBFZHVUaXAsIEVkdVRpcElkLCBHbG9zc2FyeUVudHJ5LCBTaGlmdENvbmZpZywgVHV0b3JpYWxTdGVwIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTSElGVFM6IFNoaWZ0Q29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogMSxcbiAgICBuYW1lOiAnU2hpZnQgMTogTW9kdWxhciBIdWxsIExpbmUnLFxuICAgIHN1YnRpdGxlOiAnU3RhbmRhcmRpemVkIEtlZWxzIFx1MDBCNyAzIFRpbWVkIENhbmFsIEdhdGVzJyxcbiAgICBxdW90YTogNCxcbiAgICBiYXNlU3BlZWQ6IDk2LFxuICAgIHNwYXduSW50ZXJ2YWw6IDUuNCxcbiAgICBhbGxvd1JlZml0T3JkZXJzOiBmYWxzZSxcbiAgICBoYXNQcmVTdGFnZUNhcnQ6IGZhbHNlLFxuICAgIGhhc1F1YWxpdHlHYXRlOiBmYWxzZSxcbiAgICBzdW1tYXJ5TGVzc29uOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogQnkgbW92aW5nIHNoaXBzIHBhc3Qgc3BlY2lhbGl6ZWQgc3RhdGlvbnMgaW5zdGVhZCBvZiBidWlsZGluZyBvbmUgc2hpcCBpbiBvbmUgc3BvdCwgdGhlIDEzOTUgVmVuZXRpYW4gQXJzZW5hbCBjb3VsZCBvdXRmaXQgYSBnYWxsZXkgaW4gYSBzaW5nbGUgZGF5ISdcbiAgfSxcbiAge1xuICAgIGlkOiAyLFxuICAgIG5hbWU6ICdTaGlmdCAyOiBSdXNoICYgUmVmaXQgT3JkZXJzJyxcbiAgICBzdWJ0aXRsZTogJ0Zhc3RlciBDdXJyZW50IFx1MDBCNyBNaXhlZCBSZWZpdCBIdWxscyBcdTAwQjcgUHJlLVN0YWdlZCBDYXJ0cycsXG4gICAgcXVvdGE6IDYsXG4gICAgYmFzZVNwZWVkOiAxMjIsXG4gICAgc3Bhd25JbnRlcnZhbDogNC41LFxuICAgIGFsbG93UmVmaXRPcmRlcnM6IHRydWUsXG4gICAgaGFzUHJlU3RhZ2VDYXJ0OiB0cnVlLFxuICAgIGhhc1F1YWxpdHlHYXRlOiBmYWxzZSxcbiAgICBpbnRyb1RpcDogJ3ByZXN0YWdlX2NhcnQnLFxuICAgIHN1bW1hcnlMZXNzb246XG4gICAgICAnUmVhbC1Xb3JsZCBMaW5rOiBQcmUtc3RhZ2luZyBzdXBwbHkgY2FydHMgcmlnaHQgYmVzaWRlIHRoZSBjYW5hbCBpcyBhbiBlYXJseSBmb3JtIG9mIEp1c3QtaW4tVGltZSAoSklUKSBsb2dpc3RpY3MgdXNlZCBpbiBtb2Rlcm4gZmFjdG9yaWVzIGFuZCB3YXJlaG91c2VzLidcbiAgfSxcbiAge1xuICAgIGlkOiAzLFxuICAgIG5hbWU6ICdTaGlmdCAzOiBGdWxsIEZsZWV0IE1vYmlsaXphdGlvbicsXG4gICAgc3VidGl0bGU6ICdIaWdoLVNwZWVkIExpbmUgXHUwMEI3IEluc3BlY3QgJiBBcHByb3ZlIFF1YWxpdHkgR2F0ZScsXG4gICAgcXVvdGE6IDgsXG4gICAgYmFzZVNwZWVkOiAxMzgsXG4gICAgc3Bhd25JbnRlcnZhbDogNC4xLFxuICAgIGFsbG93UmVmaXRPcmRlcnM6IHRydWUsXG4gICAgaGFzUHJlU3RhZ2VDYXJ0OiB0cnVlLFxuICAgIGhhc1F1YWxpdHlHYXRlOiB0cnVlLFxuICAgIGludHJvVGlwOiAncXVhbGl0eV9nYXRlJyxcbiAgICBzdW1tYXJ5TGVzc29uOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogQWRkaW5nIGEgZmluYWwgUXVhbGl0eSBDb250cm9sIEdhdGUgZW5zdXJlcyBldmVyeSB2ZXNzZWwgbWVldHMgc2FmZXR5IHN0YW5kYXJkcyBiZWZvcmUgbGF1bmNoIFx1MjAxNCBqdXN0IGxpa2UgcXVhbGl0eSBhc3N1cmFuY2UgaW5zcGVjdGlvbnMgaW4gbW9kZXJuIGFlcm9zcGFjZSBhbmQgY2FyIG1hbnVmYWN0dXJpbmchJ1xuICB9XG5dO1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgZXllYnJvdzogJ1N0ZXAgMSBvZiA0IFx1MDBCNyBTdXBlcmludGVuZGVudCBCcmllZmluZycsXG4gICAgdGl0bGU6IFwiV2VsY29tZSwgUGF0cm9uIGRlbGwnQXJzZW5hbGUhXCIsXG4gICAgYm9keTpcbiAgICAgIFwiWW91IGFyZSB0aGUgU3VwZXJpbnRlbmRlbnQgb2YgdGhlIDEzOTUgVmVuZXRpYW4gQXJzZW5hbCBcdTIwMTQgRXVyb3BlJ3MgdmVyeSBmaXJzdCBzdGFuZGFyZGl6ZWQgZmFjdG9yeSEgWW91ciBtaXNzaW9uIGlzIHRvIGFzc2VtYmxlIFZlbmV0aWFuIGdhbGxleXMgaW4gcmVjb3JkIHRpbWUgYXMgdGhlaXIgaHVsbHMgZmxvYXQgZG93biB0aGUgY2VudHJhbCBjYW5hbC5cIixcbiAgICBjYWxsb3V0OlxuICAgICAgJzxzdHJvbmc+R29hbDo8L3N0cm9uZz4gQ29tcGxldGUgZWFjaCBzaGlmdFx1MjAxOXMgdmVzc2VsIHF1b3RhIHdpdGhvdXQgbGV0dGluZyBpbmNvbXBsZXRlIGh1bGxzIGRyaWZ0IGludG8gdGhlIGxhZ29vbiAoeW91IGhhdmUgMyBBcnNlbmFsIFJlcHV0YXRpb24gU2VhbHMpLidcbiAgfSxcbiAge1xuICAgIGV5ZWJyb3c6ICdTdGVwIDIgb2YgNCBcdTAwQjcgVGhlIE1vZHVsYXIgQ2FuYWwgTGluZScsXG4gICAgdGl0bGU6ICdUaHJlZSBTcGVjaWFsaXplZCBBc3NlbWJseSBHYXRlcycsXG4gICAgYm9keTpcbiAgICAgICdFdmVyeSBiYXJlIG9hayBrZWVsIGZsb2F0cyBmcm9tIGxlZnQgdG8gcmlnaHQgdGhyb3VnaCB0aHJlZSBudW1iZXJlZCBibHVlcHJpbnQgZ2F0ZXM6IDxzdHJvbmc+MS4gVGltYmVyIFJpYnM8L3N0cm9uZz4sIDxzdHJvbmc+Mi4gUmlnZ2luZyAmYW1wOyBTYWlsPC9zdHJvbmc+LCBhbmQgPHN0cm9uZz4zLiBPYXJzICZhbXA7IFJhdGlvbnM8L3N0cm9uZz4uJyxcbiAgICBjYWxsb3V0OlxuICAgICAgJzxzdHJvbmc+U3RhbmRhcmRpemF0aW9uOjwvc3Ryb25nPiBCZWNhdXNlIGV2ZXJ5IFZlbmV0aWFuIGdhbGxleSB1c2VzIGlkZW50aWNhbCBwYXJ0IG1lYXN1cmVtZW50cywgYW55IHN0YW5kYXJkaXplZCByaWIsIHNhaWwsIG9yIG9hciBmaXRzIGNsZWFubHkgb24gdGhlIGZpcnN0IHRyeSEnXG4gIH0sXG4gIHtcbiAgICBleWVicm93OiAnU3RlcCAzIG9mIDQgXHUwMEI3IFRpbWluZyBZb3VyIERpc3BhdGNoJyxcbiAgICB0aXRsZTogJ01hdGNoIHRoZSBIdWxsIHRvIEl0cyBHYXRlJyxcbiAgICBib2R5OlxuICAgICAgJ1dhaXQgdW50aWwgYSBnYWxsZXkgZmxvYXRzIGluc2lkZSBhIHN0YXRpb25cdTIwMTlzIGdsb3dpbmcgYmx1ZXByaW50IGdhdGUsIHRoZW4gZGlzcGF0Y2ggdGhlIG1hdGNoaW5nIHBhcnQhIEhpdHRpbmcgdGhlIGdvbGRlbiBjZW50ZXIgc3dlZXQgc3BvdCBlYXJucyBhIDxzdHJvbmc+UGVyZmVjdCBGaXQgKCsxNTApPC9zdHJvbmc+IGJvbnVzIGFuZCBidWlsZHMgeW91ciBzdHJlYWsuJyxcbiAgICBjYWxsb3V0OlxuICAgICAgJzxzdHJvbmc+Q29udHJvbHM6PC9zdHJvbmc+IFByZXNzIDxzdHJvbmc+MSAvIDIgLyAzPC9zdHJvbmc+IChvciA8c3Ryb25nPkEgLyBTIC8gRDwvc3Ryb25nPiksIHByZXNzIDxzdHJvbmc+U3BhY2U8L3N0cm9uZz4gZm9yIHRoZSBhY3RpdmUgZ2F0ZSwgb3IgY2xpY2sgYW55IGdhdGUgb3IgYm90dG9tIGJ1dHRvbi4nLFxuICAgIGNhbGxvdXRUb3VjaDpcbiAgICAgICc8c3Ryb25nPlRvdWNoIENvbnRyb2xzOjwvc3Ryb25nPiBUYXAgZGlyZWN0bHkgb24gYSBnbG93aW5nIGNhbmFsIGdhdGUgb3IgdGFwIHRoZSBudW1iZXJlZCBzdGF0aW9uIGJ1dHRvbnMgYXQgdGhlIGJvdHRvbSBvZiB0aGUgc2NyZWVuLidcbiAgfSxcbiAge1xuICAgIGV5ZWJyb3c6ICdTdGVwIDQgb2YgNCBcdTAwQjcgUmVhZCB0aGUgV29yayBPcmRlcnMnLFxuICAgIHRpdGxlOiAnV2F0Y2ggdGhlIEljb25zICYgVXNlIHRoZSBHbG9zc2FyeScsXG4gICAgYm9keTpcbiAgICAgICdTbWFsbCBibHVlcHJpbnQgaWNvbnMgYWJvdmUgZWFjaCBodWxsIHNob3cgd2hpY2ggcGFydHMgaXQgc3RpbGwgbmVlZHMuIEluIGxhdGVyIHNoaWZ0cywgc29tZSBSZWZpdCBodWxscyBhcnJpdmUgYWxyZWFkeSBwbGFua2VkIFx1MjAxNCBza2lwIFN0YXRpb24gMSBmb3IgdGhlbSEgWW91IGNhbiBvcGVuIHRoZSA8c3Ryb25nPlNoaXB5YXJkIEdsb3NzYXJ5PC9zdHJvbmc+IGFueXRpbWUuJyxcbiAgICBjYWxsb3V0OlxuICAgICAgJzxzdHJvbmc+VGlwOjwvc3Ryb25nPiBXYW50IGEgYmlnZ2VyIGNoYWxsZW5nZT8gVG9nZ2xlIDxzdHJvbmc+MS41XHUwMEQ3IEZsb3c8L3N0cm9uZz4gaW4gdGhlIHRvcCBiYXIgdG8gc3BlZWQgdXAgdGhlIGNhbmFsIGN1cnJlbnQgZm9yIGEgZmFzdGVyIHJlY29yZCB0aW1lISdcbiAgfVxuXTtcblxuZXhwb3J0IGNvbnN0IEVEVV9USVBTOiBSZWNvcmQ8RWR1VGlwSWQsIEVkdVRpcD4gPSB7XG4gIHN0YW5kYXJkaXphdGlvbjoge1xuICAgIGlkOiAnc3RhbmRhcmRpemF0aW9uJyxcbiAgICBleWVicm93OiAnU2hpcHlhcmQgRGlzY292ZXJ5IFx1MDBCNyBTdGF0aW9uIDEnLFxuICAgIHRpdGxlOiAnU3RhbmRhcmRpemF0aW9uICYgSHVsbCBSaWJzJyxcbiAgICBib2R5OlxuICAgICAgJ0luIDEzOTUsIFZlbmV0aWFuIHNoaXB3cmlnaHRzIHVzZWQgd29vZGVuIHRlbXBsYXRlcyBjYWxsZWQgPHN0cm9uZz5tb2xkczwvc3Ryb25nPiBzbyBldmVyeSBvYWsgaHVsbCByaWIgaGFkIHRoZSBleGFjdCBzYW1lIGN1cnZlLiBXb3JrZXJzIGNvdWxkIHN0YWNrIHNwYXJlIHJpYnMgcmVhZHkgZm9yIGFueSBzaGlwLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJzxzdHJvbmc+UmVhbC1Xb3JsZCBDb25uZWN0aW9uOjwvc3Ryb25nPiBTdGFuZGFyZGl6ZWQgaW50ZXJjaGFuZ2VhYmxlIHBhcnRzIGFyZSB3aHkgYSByZXBsYWNlbWVudCBib2x0LCBiaWtlIHRpcmUsIG9yIHBob25lIGNoYXJnZXIgZml0cyB3aXRob3V0IGJlaW5nIGN1c3RvbS1tYWRlISdcbiAgfSxcbiAgbGF0ZWVuX3NhaWw6IHtcbiAgICBpZDogJ2xhdGVlbl9zYWlsJyxcbiAgICBleWVicm93OiAnU2hpcHlhcmQgRGlzY292ZXJ5IFx1MDBCNyBTdGF0aW9uIDInLFxuICAgIHRpdGxlOiAnTGF0ZWVuIFNhaWwgJiBIZW1wIFJpZ2dpbmcnLFxuICAgIGJvZHk6XG4gICAgICAnQSA8c3Ryb25nPmxhdGVlbiBzYWlsPC9zdHJvbmc+IGlzIGEgbGFyZ2UgdHJpYW5ndWxhciBzYWlsIGFuZ2xlZCBhbG9uZyBhIHdvb2RlbiB5YXJkLiBVbmxpa2UgZmxhdCBzcXVhcmUgc2FpbHMsIGl0IGxldHMgYSBnYWxsZXkgdGFjayAoemlnLXphZykgZXZlbiB3aGVuIHRoZSB3aW5kIGJsb3dzIGZyb20gdGhlIHNpZGUuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnPHN0cm9uZz5SZWFsLVdvcmxkIENvbm5lY3Rpb246PC9zdHJvbmc+IE1vZGVybiBzYWlsYm9hdHMgYW5kIGV2ZW4gYWlycGxhbmUgd2luZ3MgdXNlIHRoZSBzYW1lIGN1cnZlZC1haXJmbG93IGxpZnQgcHJpbmNpcGxlIHRoYXQgbWFkZSBtZWRpZXZhbCBsYXRlZW4gc2FpbHMgc28gYWdpbGUhJ1xuICB9LFxuICBzZWFfYmlzY3VpdDoge1xuICAgIGlkOiAnc2VhX2Jpc2N1aXQnLFxuICAgIGV5ZWJyb3c6ICdTaGlweWFyZCBEaXNjb3ZlcnkgXHUwMEI3IFN0YXRpb24gMycsXG4gICAgdGl0bGU6ICdPYXJzICYgU2VhIEJpc2N1aXQgKEhhcmR0YWNrKScsXG4gICAgYm9keTpcbiAgICAgICdCZWZvcmUgbGF1bmNoaW5nLCBlYWNoIGdhbGxleSBsb2FkZWQgc3RhbmRhcmRpemVkIG9hcnMgYW5kIGNyYXRlcyBvZiA8c3Ryb25nPnNlYSBiaXNjdWl0PC9zdHJvbmc+IChjYWxsZWQgPGVtPmJpc2NvdHRvPC9lbT4gaW4gVmVuaWNlKSBcdTIwMTQgdHdpY2UtYmFrZWQgZmxvdXIgY2FrZXMgc28gZHJ5IHRoZXkgc3RheWVkIGVkaWJsZSBmb3IgbW9udGhzIGF0IHNlYS4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICc8c3Ryb25nPlJlYWwtV29ybGQgQ29ubmVjdGlvbjo8L3N0cm9uZz4gUGxhbm5pbmcgZm9vZCwgdG9vbHMsIGFuZCBjcmV3IHN1cHBsaWVzIHJpZ2h0IG9uIHRoZSBhc3NlbWJseSBsaW5lIGlzIGNhbGxlZCA8ZW0+cHJvdmlzaW9uaW5nIGxvZ2lzdGljczwvZW0+LCBzdGlsbCB2aXRhbCBmb3IgY2FyZ28gc2hpcHMgYW5kIHNwYWNlIG1pc3Npb25zLidcbiAgfSxcbiAgcHJlc3RhZ2VfY2FydDoge1xuICAgIGlkOiAncHJlc3RhZ2VfY2FydCcsXG4gICAgZXllYnJvdzogJ1dvcmtmbG93IFVwZ3JhZGUgXHUwMEI3IFNoaWZ0IDInLFxuICAgIHRpdGxlOiAnUHJlLVN0YWdlZCBTdXBwbHkgQ2FydHMgJiBSZWZpdCBIdWxscycsXG4gICAgYm9keTpcbiAgICAgICdTaGlmdCAyIGJyaW5ncyBhIGZhc3RlciBjdXJyZW50IGFuZCA8c3Ryb25nPlJlZml0IEh1bGxzPC9zdHJvbmc+IChtYXJrZWQgd2l0aCBhIGdyZWVuIGNoZWNrIG9uIFN0YXRpb24gMSBcdTIwMTQgdGhleSBvbmx5IG5lZWQgU3RhdGlvbnMgMiAmYW1wOyAzISkuIFlvdSBhbHNvIHVubG9jayB0aGUgPHN0cm9uZz5QcmUtU3RhZ2UgQ2FydDwvc3Ryb25nPiAocHJlc3MgPHN0cm9uZz5RPC9zdHJvbmc+IG9yIHRhcCB0aGUgZ3JlZW4gYnV0dG9uKSB0byBwcmUtbG9hZCB0aGUgbmV4dCBidXN5IHN0YXRpb24gZm9yIGFuIGF1dG9tYXRpYyBQZXJmZWN0IEZpdC4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICc8c3Ryb25nPlJlYWwtV29ybGQgQ29ubmVjdGlvbjo8L3N0cm9uZz4gUHJlLXN0YWdpbmcgcGFydHMgbmV4dCB0byB3b3JrZXJzIGJlZm9yZSB0aGUgcHJvZHVjdCBhcnJpdmVzIGlzIHRoZSBoZWFydCBvZiBtb2Rlcm4gPGVtPkp1c3QtaW4tVGltZSAoSklUKTwvZW0+IG1hbnVmYWN0dXJpbmcuJ1xuICB9LFxuICBxdWFsaXR5X2dhdGU6IHtcbiAgICBpZDogJ3F1YWxpdHlfZ2F0ZScsXG4gICAgZXllYnJvdzogJ1dvcmtmbG93IFVwZ3JhZGUgXHUwMEI3IFNoaWZ0IDMnLFxuICAgIHRpdGxlOiAnSW5zcGVjdCAmIEFwcHJvdmUgUXVhbGl0eSBHYXRlJyxcbiAgICBib2R5OlxuICAgICAgJ1RoZSBWZW5ldGlhbiBTZW5hdGUgZGVtYW5kcyBmbGVldC1yZWFkeSBzaGlwcyEgU3RhdGlvbiA0IGlzIG5vdyBhbiA8c3Ryb25nPkluc3BlY3QgJmFtcDsgQXBwcm92ZSBRdWFsaXR5IEdhdGU8L3N0cm9uZz4uIFdoZW4gYSBjb21wbGV0ZWQgZ2FsbGV5IHJlYWNoZXMgR2F0ZSA0LCBwcmVzcyA8c3Ryb25nPjQgLyBGIC8gU3BhY2U8L3N0cm9uZz4gKG9yIHRhcCBHYXRlIDQpIHRvIHN0YW1wIHRoZSBWZW5ldGlhbiBTZWFsIGZvciBhIDxzdHJvbmc+KzIwMCBGbGVldCBCb251czwvc3Ryb25nPiEnLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICc8c3Ryb25nPlJlYWwtV29ybGQgQ29ubmVjdGlvbjo8L3N0cm9uZz4gRmluYWwgaW5zcGVjdGlvbiBjaGVja3BvaW50cyBcdTIwMTQgY2FsbGVkIDxlbT5RdWFsaXR5IEFzc3VyYW5jZSAoUUEpPC9lbT4gXHUyMDE0IGNhdGNoIG1pc3Rha2VzIGJlZm9yZSBwcm9kdWN0cyBldmVyIGxlYXZlIGEgcmVhbCBmYWN0b3J5LidcbiAgfVxufTtcblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZX0VOVFJJRVM6IEdsb3NzYXJ5RW50cnlbXSA9IFtcbiAge1xuICAgIHRlcm06IFwiUGF0cm9uIGRlbGwnQXJzZW5hbGUgKEFyc2VuYWwgU3VwZXJpbnRlbmRlbnQpXCIsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgY2hpZWYgbWFuYWdlciBlbGVjdGVkIGJ5IFZlbmljZSB0byBvdmVyc2VlIHRoZSBzaGlweWFyZCwgb3JnYW5pemUgd29yayBzaGlmdHMsIHRyYWNrIHRpbWJlciBzdXBwbGllcywgYW5kIGtlZXAgZ2FsbGV5IHByb2R1Y3Rpb24gcnVubmluZyBvbiBzY2hlZHVsZS4nLFxuICAgIHJlYWxXb3JsZDogJ01vZGVybiBlcXVpdmFsZW50OiBPcGVyYXRpb25zIE1hbmFnZXIgb3IgUGxhbnQgU3VwZXJpbnRlbmRlbnQuJ1xuICB9LFxuICB7XG4gICAgdGVybTogJ1N0YW5kYXJkaXphdGlvbiAoSW50ZXJjaGFuZ2VhYmxlIFBhcnRzKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdCdWlsZGluZyBwYXJ0cyB0byB0aGUgZXhhY3Qgc2FtZSBzaXplIGFuZCBzaGFwZSB1c2luZyBzaGFyZWQgcGF0dGVybnMgc28gYW55IHBhcnQgZml0cyBhbnkgdmVzc2VsIHdpdGhvdXQgZXh0cmEgY2FydmluZy4nLFxuICAgIHJlYWxXb3JsZDogJ01vZGVybiBlcXVpdmFsZW50OiBTdGFuZGFyZGl6ZWQgc2NyZXdzLCBMRUdPIGJyaWNrcywgYW5kIG1vZHVsYXIgY29tcHV0ZXIgcGFydHMuJ1xuICB9LFxuICB7XG4gICAgdGVybTogJ0Fzc2VtYmx5IExpbmUgKEZsb3cgUHJvZHVjdGlvbiknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnTW92aW5nIGEgc2hpcCBzdGVwLWJ5LXN0ZXAgcGFzdCBzcGVjaWFsaXplZCB3b3JrIHN0YXRpb25zIHNvIGVhY2ggY3JldyBmb2N1c2VzIG9uIG9uZSBmYXN0LCByZXBlYXRhYmxlIGpvYi4nLFxuICAgIHJlYWxXb3JsZDogJ01vZGVybiBlcXVpdmFsZW50OiBBdXRvbW90aXZlIGFuZCBlbGVjdHJvbmljcyBjb252ZXlvciBhc3NlbWJseSBsaW5lcy4nXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnS2VlbCAmIEh1bGwgUmlicycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUga2VlbCBpcyB0aGUgc3Ryb25nIGNlbnRyYWwgYmFja2JvbmUgYWxvbmcgdGhlIGJvdHRvbSBvZiBhIHNoaXA7IGN1cnZlZCBvYWsgcmlicyBhdHRhY2ggdG8gaXQgbGlrZSBhIHNrZWxldG9uIHRvIHNoYXBlIHRoZSBodWxsLicsXG4gICAgcmVhbFdvcmxkOiAnTW9kZXJuIGVxdWl2YWxlbnQ6IEEgdmVoaWNsZSBjaGFzc2lzIG9yIGFpcmNyYWZ0IGZ1c2VsYWdlIGZyYW1lLidcbiAgfSxcbiAge1xuICAgIHRlcm06ICdMYXRlZW4gU2FpbCAmIEhlbXAgUmlnZ2luZycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBIHRyaWFuZ3VsYXIgc2FpbCBodW5nIGZyb20gYSBzbGFudGVkIHNwYXIgYW5kIGNvbnRyb2xsZWQgYnkgYnJhaWRlZCBoZW1wIHJvcGVzIChyaWdnaW5nKSwgbGV0dGluZyBnYWxsZXlzIHN0ZWVyIHNtb290aGx5IGFjcm9zcyBzaGlmdGluZyBNZWRpdGVycmFuZWFuIHdpbmRzLicsXG4gICAgcmVhbFdvcmxkOiAnTW9kZXJuIGVxdWl2YWxlbnQ6IEFlcm9keW5hbWljIHNhaWxzIGFuZCBjYWJsZSByaWdnaW5nIHN5c3RlbXMuJ1xuICB9LFxuICB7XG4gICAgdGVybTogJ1NlYSBCaXNjdWl0IChIYXJkdGFjayAvIEJpc2NvdHRvKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdTaW1wbGUgZmxvdXItYW5kLXdhdGVyIGJyZWFkIGJha2VkIHR3aWNlIHVudGlsIGNvbXBsZXRlbHkgZHJ5IHNvIGl0IHdvdWxkIG5vdCBzcG9pbCBkdXJpbmcgbG9uZyB2b3lhZ2VzIGFjcm9zcyB0aGUgQWRyaWF0aWMgU2VhLicsXG4gICAgcmVhbFdvcmxkOiAnTW9kZXJuIGVxdWl2YWxlbnQ6IFNoZWxmLXN0YWJsZSByYXRpb25zIGFuZCBlbWVyZ2VuY3kgZm9vZCBraXRzLidcbiAgfSxcbiAge1xuICAgIHRlcm06ICdQcmUtU3RhZ2VkIFN1cHBseSBDYXJ0JyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0xvYWRpbmcgc3RhbmRhcmRpemVkIHBhcnRzIG9udG8gd2hlZWxlZCBkb2NrIGNhcnRzIGFoZWFkIG9mIHRpbWUgc28gY3Jld3MgY2FuIGluc3RhbGwgdGhlbSB0aGUgaW5zdGFudCBhIGh1bGwgZmxvYXRzIGludG8gcG9zaXRpb24uJyxcbiAgICByZWFsV29ybGQ6ICdNb2Rlcm4gZXF1aXZhbGVudDogSnVzdC1pbi1UaW1lIChKSVQpIGtpdHRpbmcgYW5kIHN0YWdpbmcgaW4gZmFjdG9yaWVzLidcbiAgfSxcbiAge1xuICAgIHRlcm06ICdRdWFsaXR5IENvbnRyb2wgR2F0ZScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBIGZpbmFsIGluc3BlY3Rpb24gY2hlY2twb2ludCB3aGVyZSB0aGUgU3VwZXJpbnRlbmRlbnQgdmVyaWZpZXMgdGhhdCByaWJzLCBzYWlscywgb2FycywgYW5kIHJhdGlvbnMgYXJlIGFsbCBwcm9wZXJseSBpbnN0YWxsZWQgYmVmb3JlIGdyYW50aW5nIHRoZSBsYXVuY2ggc2VhbC4nLFxuICAgIHJlYWxXb3JsZDogJ01vZGVybiBlcXVpdmFsZW50OiBRdWFsaXR5IEFzc3VyYW5jZSAoUUEpIGluc3BlY3Rpb24gYmVmb3JlIHNoaXBwaW5nLidcbiAgfVxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgRWR1VGlwSWQsIEh1ZFNuYXBzaG90IH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZUV2ZW50cyB7XG4gIHNjZW5lUmVhZHk6ICgpID0+IHZvaWQ7XG4gIGh1ZFVwZGF0ZTogKHNuYXBzaG90OiBIdWRTbmFwc2hvdCkgPT4gdm9pZDtcbiAgc2hvd0VkdVRpcDogKHRpcElkOiBFZHVUaXBJZCkgPT4gdm9pZDtcbiAgc2hpZnRDb21wbGV0ZTogKHN1bW1hcnk6IHtcbiAgICBzaGlmdEluZGV4OiBudW1iZXI7XG4gICAgY29tcGxldGVkOiBudW1iZXI7XG4gICAgcXVvdGE6IG51bWJlcjtcbiAgICBlbGFwc2VkU2Vjb25kczogbnVtYmVyO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgYWNjdXJhY3k6IG51bWJlcjtcbiAgICBpc0ZpbmFsVmljdG9yeTogYm9vbGVhbjtcbiAgfSkgPT4gdm9pZDtcbiAgZ2FtZU92ZXI6IChzdW1tYXJ5OiB7XG4gICAgc2hpZnRJbmRleDogbnVtYmVyO1xuICAgIGNvbXBsZXRlZDogbnVtYmVyO1xuICAgIHF1b3RhOiBudW1iZXI7XG4gICAgZWxhcHNlZFNlY29uZHM6IG51bWJlcjtcbiAgICBzY29yZTogbnVtYmVyO1xuICAgIGFjY3VyYWN5OiBudW1iZXI7XG4gIH0pID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lRXZlbnRzID0gbmV3IEV2ZW50RW1pdHRlcjxHYW1lRXZlbnRzPigpO1xuIiwgImltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBzaGlweWFyZEF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBFRFVfVElQUywgR0xPU1NBUllfRU5UUklFUywgU0hJRlRTLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4vY29udGVudCc7XG5pbXBvcnQgeyBnYW1lRXZlbnRzIH0gZnJvbSAnLi9ldmVudHMnO1xuaW1wb3J0IHsgQXJzZW5hbFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQXJzZW5hbFNjZW5lJztcbmltcG9ydCB7IEVkdVRpcElkLCBIdWRTbmFwc2hvdCwgUGVyc2lzdGVudFJlY29yZHMsIFN0YXRpb25JbmRleCB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTVE9SQUdFX0tFWSA9ICdhcnNlbmFsX2dhbGxleV9saW5lX3JlY29yZHNfdjEnO1xuXG5jb25zdCBERUZBVUxUX1JFQ09SRFM6IFBlcnNpc3RlbnRSZWNvcmRzID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIGZhc3Rlc3RTaGlmdDE6IG51bGwsXG4gIGhpZ2hlc3RTaGlmdENsZWFyZWQ6IDAsXG4gIHR1dG9yaWFsU2VlbjogZmFsc2UsXG4gIGF1dG9UaXBzOiB0cnVlXG59O1xuXG5mdW5jdGlvbiBmb3JtYXRUaW1lKHNlYzogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgcyA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3Ioc2VjKSk7XG4gIGNvbnN0IG0gPSBNYXRoLmZsb29yKHMgLyA2MCk7XG4gIGNvbnN0IHIgPSBzICUgNjA7XG4gIHJldHVybiBgJHttfToke3IudG9TdHJpbmcoKS5wYWRTdGFydCgyLCAnMCcpfWA7XG59XG5cbmV4cG9ydCBjbGFzcyBVSUNvbnRyb2xsZXIge1xuICBwcml2YXRlIHNjZW5lOiBBcnNlbmFsU2NlbmU7XG4gIHByaXZhdGUgcmVjb3JkczogUGVyc2lzdGVudFJlY29yZHMgPSB7IC4uLkRFRkFVTFRfUkVDT1JEUyB9O1xuICBwcml2YXRlIHR1dG9yaWFsU3RlcCA9IDA7XG4gIHByaXZhdGUgaXNDb2Fyc2VQb2ludGVyID0gZmFsc2U7XG4gIHByaXZhdGUgdGlwUXVldWU6IEVkdVRpcElkW10gPSBbXTtcbiAgcHJpdmF0ZSBhY3RpdmVNb2RhbDogJ25vbmUnIHwgJ3R1dG9yaWFsJyB8ICdlZHUnIHwgJ2dsb3NzYXJ5JyB8ICdwYXVzZScgfCAnc3VtbWFyeScgPSAnbm9uZSc7XG4gIHByaXZhdGUgZ2xvc3NhcnlSZXR1cm5UbzogJ3RpdGxlJyB8ICdwbGF5aW5nJyB8ICdwYXVzZScgPSAndGl0bGUnO1xuICBwcml2YXRlIG5leHRTaGlmdEFjdGlvbjogKCkgPT4gdm9pZCA9ICgpID0+IHt9O1xuXG4gIC8vIENhY2hlZCBET00gcmVmZXJlbmNlc1xuICBwcml2YXRlIGh1ZExheWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1sYXllcicpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSB0dXRvcmlhbE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlZHVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1vdmVybGF5JykhO1xuICBwcml2YXRlIGdsb3NzYXJ5T3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1vdmVybGF5JykhO1xuICBwcml2YXRlIHBhdXNlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwYXVzZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHN1bW1hcnlPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktb3ZlcmxheScpITtcblxuICBwcml2YXRlIGh1ZFNoaWZ0TGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNoaWZ0LWxhYmVsJykhO1xuICBwcml2YXRlIGh1ZFF1b3RhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1xdW90YScpITtcbiAgcHJpdmF0ZSBodWRUaW1lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGltZXInKSE7XG4gIHByaXZhdGUgaHVkU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuICBwcml2YXRlIGh1ZFN0cmVhayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RyZWFrJykhO1xuICBwcml2YXRlIGh1ZFNlYWxzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZWFscycpITtcbiAgcHJpdmF0ZSBzdGF0dXNCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdHVzLWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0aXRsZVJlY29yZFN0cmlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXJlY29yZC1zdHJpcCcpITtcblxuICBwcml2YXRlIGJ0blNwZWVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5DYXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFnZS1jYXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgY2FydFN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYXJ0LXN1YicpITtcbiAgcHJpdmF0ZSBzdGF0aW9uQnRuczogSFRNTEJ1dHRvbkVsZW1lbnRbXSA9IFtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXRpb24tMCcpIGFzIEhUTUxCdXR0b25FbGVtZW50LFxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhdGlvbi0xJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQsXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGF0aW9uLTInKSBhcyBIVE1MQnV0dG9uRWxlbWVudCxcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXRpb24tMycpIGFzIEhUTUxCdXR0b25FbGVtZW50XG4gIF07XG5cbiAgY29uc3RydWN0b3Ioc2NlbmU6IEFyc2VuYWxTY2VuZSkge1xuICAgIHRoaXMuc2NlbmUgPSBzY2VuZTtcbiAgICB0aGlzLmlzQ29hcnNlUG9pbnRlciA9XG4gICAgICB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJlxuICAgICAgdHlwZW9mIHdpbmRvdy5tYXRjaE1lZGlhID09PSAnZnVuY3Rpb24nICYmXG4gICAgICB3aW5kb3cubWF0Y2hNZWRpYSgnKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuXG4gICAgdGhpcy5wb3B1bGF0ZUdsb3NzYXJ5KCk7XG4gICAgdGhpcy5iaW5kRG9tRXZlbnRzKCk7XG4gICAgdGhpcy5iaW5kR2FtZUV2ZW50cygpO1xuICAgIHZvaWQgdGhpcy5oeWRyYXRlUmVjb3JkcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBoeWRyYXRlUmVjb3JkcygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8UGVyc2lzdGVudFJlY29yZHM+KFNUT1JBR0VfS0VZLCBERUZBVUxUX1JFQ09SRFMpO1xuICAgICAgaWYgKHNhdmVkICYmIHR5cGVvZiBzYXZlZCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgdGhpcy5yZWNvcmRzID0geyAuLi5ERUZBVUxUX1JFQ09SRFMsIC4uLnNhdmVkIH07XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aGlzLnJlY29yZHMgPSB7IC4uLkRFRkFVTFRfUkVDT1JEUyB9O1xuICAgIH1cbiAgICBjb25zdCBjaGsgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hrLWF1dG8tdGlwcycpIGFzIEhUTUxJbnB1dEVsZW1lbnQgfCBudWxsO1xuICAgIGlmIChjaGspIGNoay5jaGVja2VkID0gdGhpcy5yZWNvcmRzLmF1dG9UaXBzO1xuICAgIHRoaXMudXBkYXRlVGl0bGVSZWNvcmRTdHJpcCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwZXJzaXN0UmVjb3JkcygpOiB2b2lkIHtcbiAgICB0aGlzLnVwZGF0ZVRpdGxlUmVjb3JkU3RyaXAoKTtcbiAgICB2b2lkIHNhdmVTdGF0ZShTVE9SQUdFX0tFWSwgdGhpcy5yZWNvcmRzKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlVGl0bGVSZWNvcmRTdHJpcCgpOiB2b2lkIHtcbiAgICBjb25zdCBmYXN0ZXN0ID1cbiAgICAgIHRoaXMucmVjb3Jkcy5mYXN0ZXN0U2hpZnQxICE9PSBudWxsID8gZm9ybWF0VGltZSh0aGlzLnJlY29yZHMuZmFzdGVzdFNoaWZ0MSkgOiAnXHUyMDE0JztcbiAgICB0aGlzLnRpdGxlUmVjb3JkU3RyaXAudGV4dENvbnRlbnQgPSBgQmVzdCBGbGVldCBTY29yZTogJHt0aGlzLnJlY29yZHMuYmVzdFNjb3JlLnRvTG9jYWxlU3RyaW5nKCl9IFx1MDBCNyBGYXN0ZXN0IFNoaWZ0IDE6ICR7ZmFzdGVzdH1gO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3B1bGF0ZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIGNvbnN0IGxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbGlzdCcpITtcbiAgICBsaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgZW50cnkgb2YgR0xPU1NBUllfRU5UUklFUykge1xuICAgICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkaXYuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWl0ZW0nO1xuICAgICAgZGl2LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGgzIGNsYXNzPVwiZ2xvc3NhcnktdGVybVwiPiR7ZW50cnkudGVybX08L2gzPlxuICAgICAgICA8cCBjbGFzcz1cImdsb3NzYXJ5LWRlZlwiPiR7ZW50cnkuZGVmaW5pdGlvbn08L3A+XG4gICAgICAgIDxwIGNsYXNzPVwiZ2xvc3NhcnktcmVhbFwiPjxzdHJvbmc+UmVhbC1Xb3JsZCBMaW5rOjwvc3Ryb25nPiAke2VudHJ5LnJlYWxXb3JsZH08L3A+XG4gICAgICBgO1xuICAgICAgbGlzdC5hcHBlbmRDaGlsZChkaXYpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZERvbUV2ZW50cygpOiB2b2lkIHtcbiAgICAvLyBUaXRsZSBzY3JlZW5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaGlweWFyZEF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGl0bGUtZ2xvc3NhcnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeSgndGl0bGUnKTtcbiAgICB9KTtcblxuICAgIC8vIFRvcCBIVUQgY29udHJvbHNcbiAgICB0aGlzLmJ0blNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS50b2dnbGVTcGVlZCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeSgncGxheWluZycpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5QYXVzZSgpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gc2hpcHlhcmRBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNdXRlZCcgOiAnQXVkaW8nO1xuICAgICAgdGhpcy5idG5NdXRlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIG11dGVkKTtcbiAgICB9KTtcblxuICAgIC8vIEJvdHRvbSBTdGF0aW9uIERpc3BhdGNoIGJ1dHRvbnNcbiAgICB0aGlzLnN0YXRpb25CdG5zLmZvckVhY2goKGJ0biwgaWR4KSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2NlbmUuZGlzcGF0Y2hTdGF0aW9uKGlkeCBhcyBTdGF0aW9uSW5kZXgpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLnRyaWdnZXJQcmVTdGFnZUNhcnQoKTtcbiAgICB9KTtcblxuICAgIC8vIFR1dG9yaWFsIFdpemFyZCBidXR0b25zXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXRvcmlhbC1uZXh0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc2hpcHlhcmRBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5hZHZhbmNlVHV0b3JpYWwoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXR1dG9yaWFsLXNraXAnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmZpbmlzaFR1dG9yaWFsKCk7XG4gICAgfSk7XG5cbiAgICAvLyBDb250ZXh0dWFsIEVkdSBUaXAgbW9kYWxcbiAgICBjb25zdCBjaGtUaXBzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Noay1hdXRvLXRpcHMnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICAgIGNoa1RpcHMuYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgdGhpcy5yZWNvcmRzLmF1dG9UaXBzID0gY2hrVGlwcy5jaGVja2VkO1xuICAgICAgdGhpcy5wZXJzaXN0UmVjb3JkcygpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZWR1LW9rJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc2hpcHlhcmRBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5kaXNtaXNzRWR1VGlwKCk7XG4gICAgfSk7XG5cbiAgICAvLyBHbG9zc2FyeSBjbG9zZVxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnktY2xvc2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlR2xvc3NhcnkoKTtcbiAgICB9KTtcblxuICAgIC8vIFBhdXNlIG1vZGFsXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN1bWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlUGF1c2UoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlLWdsb3NzYXJ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc2hpcHlhcmRBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoJ3BhdXNlJyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0LXNoaWZ0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc2hpcHlhcmRBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZUFsbE1vZGFscygpO1xuICAgICAgdGhpcy5zY2VuZS5zZXRFeHRlcm5hbFBhdXNlKGZhbHNlKTtcbiAgICAgIHRoaXMuc2NlbmUuc3RhcnRTaGlmdCh0aGlzLnNjZW5lLnNoaWZ0SW5kZXgpO1xuICAgIH0pO1xuXG4gICAgLy8gU3VtbWFyeSBtb2RhbFxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3VtbWFyeS1wcmltYXJ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc2hpcHlhcmRBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZUFsbE1vZGFscygpO1xuICAgICAgdGhpcy5uZXh0U2hpZnRBY3Rpb24oKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN1bW1hcnktc2Vjb25kYXJ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc2hpcHlhcmRBdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZUFsbE1vZGFscygpO1xuICAgICAgdGhpcy5zaG93VGl0bGUoKTtcbiAgICB9KTtcblxuICAgIC8vIEdsb2JhbCBrZXlib2FyZCBzaG9ydGN1dHMgZm9yIFBhdXNlIChQL0VzYyksIEdsb3NzYXJ5IChHKSwgTXV0ZSAoTSksIGFuZCBtb2RhbCBkaXNtaXNzYWwgKEVudGVyL1NwYWNlKVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSBzaGlweWFyZEF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ0F1ZGlvJztcbiAgICAgICAgdGhpcy5idG5NdXRlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIG11dGVkKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5hY3RpdmVNb2RhbCA9PT0gJ2VkdScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcgfHwgZS5rZXkgPT09ICdFc2NhcGUnKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuZGlzbWlzc0VkdVRpcCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLmFjdGl2ZU1vZGFsID09PSAndHV0b3JpYWwnICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuYWR2YW5jZVR1dG9yaWFsKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwgPT09ICdnbG9zc2FyeScgJiYgKGUua2V5ID09PSAnRXNjYXBlJyB8fCBlLmtleSA9PT0gJ2cnIHx8IGUua2V5ID09PSAnRycpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5jbG9zZUdsb3NzYXJ5KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwgPT09ICdwYXVzZScgJiYgKGUua2V5ID09PSAnRXNjYXBlJyB8fCBlLmtleSA9PT0gJ3AnIHx8IGUua2V5ID09PSAnUCcpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5jbG9zZVBhdXNlKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwgPT09ICdub25lJyAmJiB0aGlzLnNjZW5lLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGlmIChlLmtleSA9PT0gJ3AnIHx8IGUua2V5ID09PSAnUCcgfHwgZS5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgICAgdGhpcy5vcGVuUGF1c2UoKTtcbiAgICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ2cnIHx8IGUua2V5ID09PSAnRycpIHtcbiAgICAgICAgICB0aGlzLm9wZW5HbG9zc2FyeSgncGxheWluZycpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRHYW1lRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsO1xuICAgIGlmIChzdGFydEJ0bikge1xuICAgICAgc3RhcnRCdG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgc3RhcnRCdG4udGV4dENvbnRlbnQgPSAnUHJlcGFyaW5nIENhbmFsLi4uJztcbiAgICB9XG4gICAgZ2FtZUV2ZW50cy5vbignc2NlbmVSZWFkeScsICgpID0+IHtcbiAgICAgIGlmIChzdGFydEJ0bikge1xuICAgICAgICBzdGFydEJ0bi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgICBzdGFydEJ0bi50ZXh0Q29udGVudCA9ICdTdGFydCBDYW5hbCBMaW5lJztcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGdhbWVFdmVudHMub24oJ2h1ZFVwZGF0ZScsIChzbmFwKSA9PiB0aGlzLnJlbmRlckh1ZChzbmFwKSk7XG5cbiAgICBnYW1lRXZlbnRzLm9uKCdzaG93RWR1VGlwJywgKHRpcElkKSA9PiB7XG4gICAgICBpZiAoIXRoaXMucmVjb3Jkcy5hdXRvVGlwcykgcmV0dXJuO1xuICAgICAgdGhpcy50aXBRdWV1ZS5wdXNoKHRpcElkKTtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZU1vZGFsID09PSAnbm9uZScpIHtcbiAgICAgICAgdGhpcy5zaG93TmV4dFF1ZXVlZFRpcCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZ2FtZUV2ZW50cy5vbignc2hpZnRDb21wbGV0ZScsIChzdW1tYXJ5KSA9PiB7XG4gICAgICB0aGlzLnJlY29yZHMuYmVzdFNjb3JlID0gTWF0aC5tYXgodGhpcy5yZWNvcmRzLmJlc3RTY29yZSwgc3VtbWFyeS5zY29yZSk7XG4gICAgICB0aGlzLnJlY29yZHMuaGlnaGVzdFNoaWZ0Q2xlYXJlZCA9IE1hdGgubWF4KFxuICAgICAgICB0aGlzLnJlY29yZHMuaGlnaGVzdFNoaWZ0Q2xlYXJlZCxcbiAgICAgICAgc3VtbWFyeS5zaGlmdEluZGV4ICsgMVxuICAgICAgKTtcbiAgICAgIGlmIChcbiAgICAgICAgc3VtbWFyeS5zaGlmdEluZGV4ID09PSAwICYmXG4gICAgICAgICh0aGlzLnJlY29yZHMuZmFzdGVzdFNoaWZ0MSA9PT0gbnVsbCB8fCBzdW1tYXJ5LmVsYXBzZWRTZWNvbmRzIDwgdGhpcy5yZWNvcmRzLmZhc3Rlc3RTaGlmdDEpXG4gICAgICApIHtcbiAgICAgICAgdGhpcy5yZWNvcmRzLmZhc3Rlc3RTaGlmdDEgPSBzdW1tYXJ5LmVsYXBzZWRTZWNvbmRzO1xuICAgICAgfVxuICAgICAgdGhpcy5wZXJzaXN0UmVjb3JkcygpO1xuICAgICAgdGhpcy5zaG93U2hpZnRTdW1tYXJ5KHN1bW1hcnksIGZhbHNlKTtcbiAgICB9KTtcblxuICAgIGdhbWVFdmVudHMub24oJ2dhbWVPdmVyJywgKHN1bW1hcnkpID0+IHtcbiAgICAgIHRoaXMucmVjb3Jkcy5iZXN0U2NvcmUgPSBNYXRoLm1heCh0aGlzLnJlY29yZHMuYmVzdFNjb3JlLCBzdW1tYXJ5LnNjb3JlKTtcbiAgICAgIHRoaXMucGVyc2lzdFJlY29yZHMoKTtcbiAgICAgIHRoaXMuc2hvd1NoaWZ0U3VtbWFyeSh7IC4uLnN1bW1hcnksIGlzRmluYWxWaWN0b3J5OiBmYWxzZSB9LCB0cnVlKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkTGF5ZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5zY2VuZS5zdGFydFNoaWZ0KDApO1xuXG4gICAgLy8gU2hvdyBpbnRlcmFjdGl2ZSBpbnRyb2R1Y3RvcnkgdHV0b3JpYWwgb24gZmlyc3QgcnVuXG4gICAgaWYgKCF0aGlzLnJlY29yZHMudHV0b3JpYWxTZWVuKSB7XG4gICAgICB0aGlzLm9wZW5UdXRvcmlhbCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RpdGxlKCk6IHZvaWQge1xuICAgIHRoaXMuY2xvc2VBbGxNb2RhbHMoKTtcbiAgICB0aGlzLmh1ZExheWVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2NlbmUucmV0dXJuVG9UaXRsZSgpO1xuICB9XG5cbiAgLy8gLS0tIFR1dG9yaWFsIFdpemFyZCAtLS1cblxuICBwcml2YXRlIG9wZW5UdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gJ3R1dG9yaWFsJztcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDA7XG4gICAgdGhpcy5zY2VuZS5zZXRFeHRlcm5hbFBhdXNlKHRydWUpO1xuICAgIHRoaXMucmVuZGVyVHV0b3JpYWxTdGVwKCk7XG4gICAgdGhpcy50dXRvcmlhbE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclR1dG9yaWFsU3RlcCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbdGhpcy50dXRvcmlhbFN0ZXBdO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1leWVicm93JykhLnRleHRDb250ZW50ID0gc3RlcC5leWVicm93O1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC10aXRsZScpIS50ZXh0Q29udGVudCA9IHN0ZXAudGl0bGU7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLWJvZHknKSEuaW5uZXJIVE1MID0gc3RlcC5ib2R5O1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1jYWxsb3V0JykhLmlubmVySFRNTCA9XG4gICAgICB0aGlzLmlzQ29hcnNlUG9pbnRlciAmJiBzdGVwLmNhbGxvdXRUb3VjaCA/IHN0ZXAuY2FsbG91dFRvdWNoIDogc3RlcC5jYWxsb3V0O1xuXG4gICAgY29uc3QgcGlsbHMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcjdHV0b3JpYWwtc3RlcHMgLnN0ZXAtcGlsbCcpO1xuICAgIHBpbGxzLmZvckVhY2goKHBpbGwsIGkpID0+IHtcbiAgICAgIHBpbGwuY2xhc3NMaXN0LnRvZ2dsZSgnZG9uZScsIGkgPD0gdGhpcy50dXRvcmlhbFN0ZXApO1xuICAgIH0pO1xuXG4gICAgY29uc3QgbmV4dEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0b3JpYWwtbmV4dCcpITtcbiAgICBuZXh0QnRuLnRleHRDb250ZW50ID1cbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID49IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEgPyAnU3RhcnQgQXNzZW1ibGluZyEnIDogJ05leHQgU3RlcCc7XG4gIH1cblxuICBwcml2YXRlIGFkdmFuY2VUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPCBUVVRPUklBTF9TVEVQUy5sZW5ndGggLSAxKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCsrO1xuICAgICAgdGhpcy5yZW5kZXJUdXRvcmlhbFN0ZXAoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5maW5pc2hUdXRvcmlhbCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy5yZWNvcmRzLnR1dG9yaWFsU2VlbiA9IHRydWU7XG4gICAgdGhpcy5wZXJzaXN0UmVjb3JkcygpO1xuICAgIHRoaXMudHV0b3JpYWxPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuYWN0aXZlTW9kYWwgPSAnbm9uZSc7XG4gICAgdGhpcy5zY2VuZS5zZXRFeHRlcm5hbFBhdXNlKGZhbHNlKTtcbiAgICBpZiAodGhpcy50aXBRdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICB0aGlzLnNob3dOZXh0UXVldWVkVGlwKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gLS0tIENvbnRleHR1YWwgRWR1Y2F0aW9uYWwgVGlwcyAtLS1cblxuICBwcml2YXRlIHNob3dOZXh0UXVldWVkVGlwKCk6IHZvaWQge1xuICAgIGNvbnN0IG5leHRJZCA9IHRoaXMudGlwUXVldWUuc2hpZnQoKTtcbiAgICBpZiAoIW5leHRJZCkgcmV0dXJuO1xuICAgIGNvbnN0IHRpcCA9IEVEVV9USVBTW25leHRJZF07XG4gICAgaWYgKCF0aXApIHJldHVybjtcblxuICAgIHRoaXMuYWN0aXZlTW9kYWwgPSAnZWR1JztcbiAgICB0aGlzLnNjZW5lLnNldEV4dGVybmFsUGF1c2UodHJ1ZSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LWV5ZWJyb3cnKSEudGV4dENvbnRlbnQgPSB0aXAuZXllYnJvdztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXRpdGxlJykhLnRleHRDb250ZW50ID0gdGlwLnRpdGxlO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtYm9keScpIS5pbm5lckhUTUwgPSB0aXAuYm9keTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXJlYWx3b3JsZCcpIS5pbm5lckhUTUwgPSB0aXAucmVhbFdvcmxkO1xuICAgIHRoaXMuZWR1T3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgZGlzbWlzc0VkdVRpcCgpOiB2b2lkIHtcbiAgICB0aGlzLmVkdU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9ICdub25lJztcbiAgICBpZiAodGhpcy50aXBRdWV1ZS5sZW5ndGggPiAwICYmIHRoaXMucmVjb3Jkcy5hdXRvVGlwcykge1xuICAgICAgdGhpcy5zaG93TmV4dFF1ZXVlZFRpcCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNjZW5lLnNldEV4dGVybmFsUGF1c2UoZmFsc2UpO1xuICAgIH1cbiAgfVxuXG4gIC8vIC0tLSBHbG9zc2FyeSAmIFBhdXNlIC0tLVxuXG4gIHByaXZhdGUgb3Blbkdsb3NzYXJ5KHJldHVyblRvOiAndGl0bGUnIHwgJ3BsYXlpbmcnIHwgJ3BhdXNlJyk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlSZXR1cm5UbyA9IHJldHVyblRvO1xuICAgIHRoaXMuYWN0aXZlTW9kYWwgPSAnZ2xvc3NhcnknO1xuICAgIGlmIChyZXR1cm5UbyA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnNjZW5lLnNldEV4dGVybmFsUGF1c2UodHJ1ZSk7XG4gICAgfVxuICAgIHRoaXMuZ2xvc3NhcnlPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLmdsb3NzYXJ5UmV0dXJuVG8gPT09ICdwYXVzZScpIHtcbiAgICAgIHRoaXMuYWN0aXZlTW9kYWwgPSAncGF1c2UnO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gJ25vbmUnO1xuICAgIGlmICh0aGlzLmdsb3NzYXJ5UmV0dXJuVG8gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zY2VuZS5zZXRFeHRlcm5hbFBhdXNlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9wZW5QYXVzZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY2VuZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuYWN0aXZlTW9kYWwgPSAncGF1c2UnO1xuICAgIHRoaXMuc2NlbmUucGF1c2VHYW1lKCk7XG4gICAgdGhpcy5wYXVzZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlUGF1c2UoKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9ICdub25lJztcbiAgICB0aGlzLnNjZW5lLnJlc3VtZUdhbWUoKTtcbiAgfVxuXG4gIC8vIC0tLSBTaGlmdCBTdW1tYXJ5IC8gR2FtZSBPdmVyIC0tLVxuXG4gIHByaXZhdGUgc2hvd1NoaWZ0U3VtbWFyeShcbiAgICBzdW1tYXJ5OiB7XG4gICAgICBzaGlmdEluZGV4OiBudW1iZXI7XG4gICAgICBjb21wbGV0ZWQ6IG51bWJlcjtcbiAgICAgIHF1b3RhOiBudW1iZXI7XG4gICAgICBlbGFwc2VkU2Vjb25kczogbnVtYmVyO1xuICAgICAgc2NvcmU6IG51bWJlcjtcbiAgICAgIGFjY3VyYWN5OiBudW1iZXI7XG4gICAgICBpc0ZpbmFsVmljdG9yeTogYm9vbGVhbjtcbiAgICB9LFxuICAgIGlzR2FtZU92ZXI6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgdGhpcy5jbG9zZUFsbE1vZGFscygpO1xuICAgIHRoaXMuYWN0aXZlTW9kYWwgPSAnc3VtbWFyeSc7XG5cbiAgICBjb25zdCBzaGlmdCA9IFNISUZUU1tzdW1tYXJ5LnNoaWZ0SW5kZXhdID8/IFNISUZUU1swXTtcbiAgICBjb25zdCBleWVicm93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktZXllYnJvdycpITtcbiAgICBjb25zdCB0aXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LXRpdGxlJykhO1xuICAgIGNvbnN0IGJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS1ib2R5JykhO1xuICAgIGNvbnN0IHByaW1hcnlCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN1bW1hcnktcHJpbWFyeScpITtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tY29tcGxldGVkJykhLnRleHRDb250ZW50ID0gYCR7c3VtbWFyeS5jb21wbGV0ZWR9IC8gJHtzdW1tYXJ5LnF1b3RhfWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS10aW1lJykhLnRleHRDb250ZW50ID0gZm9ybWF0VGltZShzdW1tYXJ5LmVsYXBzZWRTZWNvbmRzKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLXNjb3JlJykhLnRleHRDb250ZW50ID0gc3VtbWFyeS5zY29yZS50b0xvY2FsZVN0cmluZygpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tYWNjdXJhY3knKSEudGV4dENvbnRlbnQgPSBgJHtzdW1tYXJ5LmFjY3VyYWN5fSVgO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LWxlc3NvbicpIS50ZXh0Q29udGVudCA9IHNoaWZ0LnN1bW1hcnlMZXNzb247XG5cbiAgICBpZiAoaXNHYW1lT3Zlcikge1xuICAgICAgZXllYnJvdy50ZXh0Q29udGVudCA9IGAke3NoaWZ0Lm5hbWV9IFx1MDBCNyBSZXdvcmsgRG9jayBGdWxsYDtcbiAgICAgIHRpdGxlLnRleHRDb250ZW50ID0gJ0NhbmFsIExpbmUgSGFsdGVkJztcbiAgICAgIGJvZHkudGV4dENvbnRlbnQgPVxuICAgICAgICAnVG9vIG1hbnkgaW5jb21wbGV0ZSBodWxscyBkcmlmdGVkIGludG8gdGhlIGxhZ29vbi4gUmV2aWV3IHRoZSBzdGF0aW9uIHNlcXVlbmNlICgxIFx1MjE5MiAyIFx1MjE5MiAzKSBhbmQgdHJ5IHRoaXMgc2hpZnQgYWdhaW4hJztcbiAgICAgIHByaW1hcnlCdG4udGV4dENvbnRlbnQgPSBgUmV0cnkgU2hpZnQgJHtzaGlmdC5pZH1gO1xuICAgICAgdGhpcy5uZXh0U2hpZnRBY3Rpb24gPSAoKSA9PiB0aGlzLnNjZW5lLnN0YXJ0U2hpZnQoc3VtbWFyeS5zaGlmdEluZGV4KTtcbiAgICB9IGVsc2UgaWYgKHN1bW1hcnkuaXNGaW5hbFZpY3RvcnkpIHtcbiAgICAgIGV5ZWJyb3cudGV4dENvbnRlbnQgPSAnMTM5NSBWZW5ldGlhbiBGbGVldCBSZWFkeSEnO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSBcIk1hc3RlciBQYXRyb24gZGVsbCdBcnNlbmFsZSFcIjtcbiAgICAgIGJvZHkudGV4dENvbnRlbnQgPVxuICAgICAgICAnTWFnbmlmaWNlbnQgd29yayEgWW91IG1hc3RlcmVkIG1vZHVsYXIgaHVsbCByaWJzLCBsYXRlZW4gcmlnZ2luZywgcHJvdmlzaW9uaW5nIGxvZ2lzdGljcywgcHJlLXN0YWdlZCBzdXBwbHkgY2FydHMsIGFuZCBxdWFsaXR5IGNvbnRyb2wgZ2F0ZXMgaW4gcmVjb3JkIHRpbWUuJztcbiAgICAgIHByaW1hcnlCdG4udGV4dENvbnRlbnQgPSAnUGxheSBBZ2FpbiAoU2hpZnQgMSknO1xuICAgICAgdGhpcy5uZXh0U2hpZnRBY3Rpb24gPSAoKSA9PiB0aGlzLnNjZW5lLnN0YXJ0U2hpZnQoMCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IG5leHRTaGlmdCA9IFNISUZUU1tzdW1tYXJ5LnNoaWZ0SW5kZXggKyAxXTtcbiAgICAgIGV5ZWJyb3cudGV4dENvbnRlbnQgPSBgJHtzaGlmdC5uYW1lfSBDb21wbGV0ZWA7XG4gICAgICB0aXRsZS50ZXh0Q29udGVudCA9ICdGbGVldCBRdW90YSBNZXQhJztcbiAgICAgIGJvZHkudGV4dENvbnRlbnQgPSBgU3BsZW5kaWQgc3RhbmRhcmRpemF0aW9uISBVcCBuZXh0OiAke25leHRTaGlmdC5uYW1lfSAoJHtuZXh0U2hpZnQuc3VidGl0bGV9KS5gO1xuICAgICAgcHJpbWFyeUJ0bi50ZXh0Q29udGVudCA9IGBTdGFydCBTaGlmdCAke25leHRTaGlmdC5pZH1gO1xuICAgICAgdGhpcy5uZXh0U2hpZnRBY3Rpb24gPSAoKSA9PiB0aGlzLnNjZW5lLnN0YXJ0U2hpZnQoc3VtbWFyeS5zaGlmdEluZGV4ICsgMSk7XG4gICAgfVxuXG4gICAgdGhpcy5zdW1tYXJ5T3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xvc2VBbGxNb2RhbHMoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5lZHVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZ2xvc3NhcnlPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMucGF1c2VPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuc3VtbWFyeU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9ICdub25lJztcbiAgfVxuXG4gIC8vIC0tLSBIVUQgU3luY2hyb25pemF0aW9uIC0tLVxuXG4gIHByaXZhdGUgcmVuZGVySHVkKHNuYXA6IEh1ZFNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5odWRTaGlmdExhYmVsLnRleHRDb250ZW50ID0gc25hcC5zaGlmdE5hbWU7XG4gICAgdGhpcy5odWRRdW90YS50ZXh0Q29udGVudCA9IGAke3NuYXAuY29tcGxldGVkfSAvICR7c25hcC5xdW90YX1gO1xuICAgIHRoaXMuaHVkVGltZXIudGV4dENvbnRlbnQgPSBmb3JtYXRUaW1lKHNuYXAuZWxhcHNlZFNlY29uZHMpO1xuICAgIHRoaXMuaHVkU2NvcmUudGV4dENvbnRlbnQgPSBzbmFwLnNjb3JlLnRvTG9jYWxlU3RyaW5nKCk7XG4gICAgdGhpcy5odWRTdHJlYWsudGV4dENvbnRlbnQgPSBgJHtzbmFwLnN0cmVha31cdTAwRDdgO1xuICAgIHRoaXMuc3RhdHVzQmFubmVyLnRleHRDb250ZW50ID0gc25hcC5zdGF0dXNUZXh0O1xuXG4gICAgLy8gUmVwdXRhdGlvbiBTZWFsc1xuICAgIGNvbnN0IGRvdHMgPSB0aGlzLmh1ZFNlYWxzLnF1ZXJ5U2VsZWN0b3JBbGwoJy5zZWFsLWRvdCcpO1xuICAgIGRvdHMuZm9yRWFjaCgoZG90LCBpKSA9PiB7XG4gICAgICBkb3QuY2xhc3NMaXN0LnRvZ2dsZSgnbG9zdCcsIGkgPj0gc25hcC5saXZlcyk7XG4gICAgfSk7XG5cbiAgICAvLyBDYW5hbCBTcGVlZCBidXR0b25cbiAgICB0aGlzLmJ0blNwZWVkLnRleHRDb250ZW50ID0gc25hcC5zcGVlZEZhc3QgPyAnMS41XHUwMEQ3IEZsb3cnIDogJzFcdTAwRDcgRmxvdyc7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNwZWVkRmFzdCk7XG5cbiAgICAvLyBTdGF0aW9uIGJ1dHRvbnMgdmlzaWJpbGl0eSAmIGxpdmUgcmVhZGluZXNzIGdsb3dcbiAgICB0aGlzLnN0YXRpb25CdG5zLmZvckVhY2goKGJ0biwgaSkgPT4ge1xuICAgICAgaWYgKGkgPT09IDMpIHtcbiAgICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzbmFwLmhhc1F1YWxpdHlHYXRlKTtcbiAgICAgIH1cbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdyZWFkeScsIHNuYXAuc3RhdGlvblJlYWR5W2ldKTtcbiAgICAgIGlmIChpIDwgMykge1xuICAgICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnc3RhZ2VkJywgc25hcC5zdGF0aW9uU3RhZ2VkW2ldKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFByZS1TdGFnZSBDYXJ0IGJ1dHRvbiAoU2hpZnQgMispXG4gICAgdGhpcy5idG5DYXJ0LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzbmFwLmhhc1ByZVN0YWdlQ2FydCk7XG4gICAgaWYgKHNuYXAuaGFzUHJlU3RhZ2VDYXJ0KSB7XG4gICAgICBjb25zdCBjb29saW5nID0gc25hcC5jYXJ0Q29vbGRvd24gPiAwO1xuICAgICAgdGhpcy5idG5DYXJ0LmRpc2FibGVkID0gY29vbGluZztcbiAgICAgIHRoaXMuY2FydFN1Yi50ZXh0Q29udGVudCA9IGNvb2xpbmdcbiAgICAgICAgPyBgUmVhZHkgaW4gJHtNYXRoLmNlaWwoc25hcC5jYXJ0Q29vbGRvd24pfXNgXG4gICAgICAgIDogJ0F1dG8tZml0IG5leHQgZ2F0ZSc7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFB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QUFlLGFBQWEscUJBQXFCO0FBQUEsVUFDakQsUUFBUSxhQUFhLHNCQUFzQjtBQUFBLFFBQzdDO0FBQUEsTUFDRjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixxQkFBYSxJQUFJLE9BQU87QUFBQSxNQUMxQjtBQUFBLE1BQ0EsUUFBUTtBQUNOLHFCQUFhLFVBQVU7QUFBQSxNQUN6QjtBQUFBLE1BQ0EsU0FBUztBQUNQLHFCQUFhLFdBQVc7QUFBQSxNQUMxQjtBQUFBLE1BQ0EsV0FBVyxhQUFhLEdBQUc7QUFDekIscUJBQWEsV0FBVyxVQUFVO0FBQUEsTUFDcEM7QUFBQSxNQUNBLGdCQUFnQixZQUEwQjtBQUN4QyxlQUFPLGFBQWEsZ0JBQWdCLFVBQVU7QUFBQSxNQUNoRDtBQUFBLE1BQ0Esc0JBQXNCO0FBQ3BCLGVBQU8sYUFBYSxvQkFBb0I7QUFBQSxNQUMxQztBQUFBLE1BQ0EsY0FBYztBQUNaLHFCQUFhLFlBQVk7QUFBQSxNQUMzQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
