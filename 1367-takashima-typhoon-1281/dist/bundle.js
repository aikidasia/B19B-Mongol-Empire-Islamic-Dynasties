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

  // ../tmp/pf-build-phaser-shim-YCA1J4/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-YCA1J4/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/soundManager.ts
  var SoundManager = class {
    audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: "takashima_1281_muted",
      defaultSfxMinGapMs: 80
    });
    loaded = false;
    bgmStarted = false;
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/typhoon_ambient.mp3",
        ui_click: "assets/audio/ui_click.wav",
        warning_bell: "assets/audio/warning_bell.wav",
        calibrate: "assets/audio/calibrate.wav",
        wind_gust: "assets/audio/wind_gust.wav",
        shoal_crunch: "assets/audio/shoal_crunch.wav",
        capsize_splash: "assets/audio/capsize_splash.wav",
        popup_chime: "assets/audio/popup_chime.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key) {
      this.audio.playSfx(key);
    }
    toggleMute() {
      this.audio.unlock();
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/concepts.ts
  var WORLD_WIDTH = 1200;
  var WORLD_HEIGHT = 760;
  var TOTAL_STORM_DURATION = 120;
  var STORM_PHASES = [
    {
      index: 0,
      name: "Approaching Squall",
      startTime: 0,
      endTime: 40,
      centralPressureHpa: 992,
      maxWindKnots: 38,
      currentStrength: 0.15,
      cloudObscuration: 0.08,
      description: "Outer rainbands reach Takashima anchorage. Barometric pressure begins to fall."
    },
    {
      index: 1,
      name: "Eyewall Surge",
      startTime: 40,
      endTime: 80,
      centralPressureHpa: 968,
      maxWindKnots: 68,
      currentStrength: 0.72,
      cloudObscuration: 0.35,
      description: "Tight isobar rings bring fierce gusts and surging coastal currents around the shoals."
    },
    {
      index: 2,
      name: "Peak Typhoon",
      startTime: 80,
      endTime: 120,
      centralPressureHpa: 944,
      maxWindKnots: 98,
      currentStrength: 1,
      cloudObscuration: 0.78,
      description: "The 1281 Kyushu typhoon strikes full force. Dense storm clouds obscure landmarks and scramble compass bearings."
    }
  ];
  var CONCEPTS = {
    isobars: {
      id: "isobars",
      eyebrow: "Meteorology Concept 1 \u2022 Air Pressure",
      title: "Barometric Pressure & Isobars",
      body: "Isobars are the glowing rings on a weather map connecting places with the same air pressure, measured in hectopascals (hPa). When a typhoon approaches, pressure drops sharply at the center and the rings squeeze closer together \u2014 just like steep lines on a hiking map, tighter isobars mean much stronger winds!",
      tip: 'Watch the Barometer readout at the top. Rapid pressure drops can throw the gauge off calibration \u2014 click "Calibrate Barometer" whenever it flashes to keep your forecast accurate.'
    },
    wind_shelter: {
      id: "wind_shelter",
      eyebrow: "Meteorology Concept 2 \u2022 Coastal Geography",
      title: "Wind Vectors & Leeward Shelter",
      body: 'The moving arrows on the map are wind vectors: they show both wind direction and speed. Takashima Island has tall rocky cliffs on its southwest side. The calm water tucked behind the island is called the "leeward side" \u2014 cliffs block the wind, creating a natural shelter cove.',
      tip: 'Flat-bottomed river craft have tall sides that catch the wind like sails. Order them to "Seek Leeward Shelter" behind Takashima Island before gusts peak!'
    },
    draft_shoals: {
      id: "draft_shoals",
      eyebrow: "Naval Architecture \u2022 Hull Stability",
      title: "Ship Draft vs. Coastal Shoals",
      body: `A ship's "draft" is how deep its hull sits underwater. In 1281, flat-bottomed river craft had a shallow draft (1.8m) so they could float in shallow coves, but lacked a deep keel and capsized easily in open typhoon waves. Deep-draft seagoing ships (5.2m) had heavy keels that stayed upright in fierce wind \u2014 but ran aground if they entered shallow coastal shoals!`,
      tip: 'Send flat-bottomed River Craft into the shallow Leeward Shelter cove, and order Deep-Draft Seagoing Ships to "Hold Deep Channel" (dark indigo water > 10m).'
    },
    ocean_currents: {
      id: "ocean_currents",
      eyebrow: "Phase 2 Hazard \u2022 Oceanography",
      title: "Unpredictable Ocean Currents",
      body: "Storm winds push huge volumes of water against the Kyushu coastline, creating swirling coastal currents underneath the waves. Even if a ship points into the wind, hidden currents can push it sideways toward rocky shoals!",
      tip: `Toggle "Currents: ON" in the Meteorology Instruments panel to reveal glowing teal current streamlines and check each ship's combined drift arrow.`
    },
    magnetic_compass: {
      id: "magnetic_compass",
      eyebrow: "Phase 3 Hazard \u2022 Navigation",
      title: "Storm Clouds & Compass Drift",
      body: "During the Peak Typhoon, thick rain clouds hide coastal landmarks so navigators must rely on magnetic compasses. Electrical squalls and iron-rich volcanic coasts can skew compass bearings, making your predicted drift arrows point in the wrong direction!",
      tip: 'When "Align Compass" flashes amber, click it to recalibrate magnetic north and restore true drift vectors for the fleet.'
    }
  };
  var TUTORIAL_STEPS = [
    {
      title: "Read the Isobars & Wind",
      body: "Welcome, Maritime Historical Meteorologist! The glowing rings to the southwest are isobars around the approaching 1281 Kyushu typhoon. Tighter rings mean faster wind arrows sweeping across Takashima anchorage.",
      hint: "Observe the cyan wind arrows bending around Takashima Island.",
      actionLabel: "Next: Ship Hulls"
    },
    {
      title: "Compare Two Hull Designs",
      body: "Your fleet has 6 wide Flat-Bottomed River Craft (amber badges, shallow 1.8m draft, unstable in heavy wind) and 4 sleek Deep-Draft Seagoing Ships (cyan badges, deep 5.2m keel, stable in wind but grounded by shallow shoals).",
      hint: "Tap or click any ship on the chart to inspect its draft and depth.",
      actionLabel: "Next: Shelter Strategy"
    },
    {
      title: "Issue Storm Warnings",
      body: 'Use the bottom Fleet Command panel to issue orders to one ship, all ships of the same hull type, or the whole fleet. Send River Craft to "Seek Leeward Shelter" behind Takashima Island, and keep Seagoing Ships in "Hold Deep Channel"!',
      hint: 'Try selecting "Same Hull Type" and issuing an order now, or continue.',
      actionLabel: "Next: Instruments"
    },
    {
      title: "Keep Instruments Calibrated",
      body: "As the storm intensifies across 3 phases, watch the Meteorology Instruments panel on the bottom right. Recalibrate the Barometer when pressure plunges, toggle Ocean Currents in Phase 2, and Align the Compass in Phase 3.",
      hint: "Simulation time starts when you click Begin Watch!",
      actionLabel: "Begin Watch"
    }
  ];

  // src/simulation/mapModel.ts
  var ISLAND_CENTER = { x: 465, y: 390 };
  var ISLAND_DISPLAY_SIZE = 310;
  var LEEWARD_COVE_SPOTS = [
    { x: 545, y: 315 },
    { x: 585, y: 295 },
    { x: 560, y: 355 },
    { x: 605, y: 335 },
    { x: 525, y: 280 },
    { x: 625, y: 300 },
    { x: 575, y: 260 },
    { x: 635, y: 355 },
    { x: 530, y: 245 },
    { x: 605, y: 255 }
  ];
  var DEEP_CHANNEL_SPOTS = [
    { x: 760, y: 175 },
    { x: 845, y: 225 },
    { x: 690, y: 145 },
    { x: 810, y: 310 },
    { x: 740, y: 250 },
    { x: 890, y: 185 },
    { x: 640, y: 150 },
    { x: 870, y: 285 },
    { x: 790, y: 135 },
    { x: 710, y: 205 }
  ];
  var SHOAL_ZONES = [
    { x: 255, y: 545, rx: 115, ry: 72, minDepth: 2.1, label: "SW Reef Shoal (2.5m)" },
    { x: 965, y: 470, rx: 110, ry: 155, minDepth: 2, label: "Kyushu Coastal Shoal (2.4m)" },
    { x: 795, y: 625, rx: 145, ry: 80, minDepth: 2.2, label: "Imari Sandbar (2.6m)" },
    { x: 355, y: 215, rx: 85, ry: 55, minDepth: 3.6, label: "North Ridge Shoal (3.8m)" }
  ];
  function isOnTakashimaLand(x, y) {
    const dx = x - ISLAND_CENTER.x;
    const dy = y - ISLAND_CENTER.y;
    const outerDist = Math.hypot(dx, dy);
    const coveDx = x - (ISLAND_CENTER.x + 72);
    const coveDy = y - (ISLAND_CENTER.y - 60);
    const coveDist = Math.hypot(coveDx, coveDy);
    return outerDist < 104 && coveDist > 64;
  }
  function isOnKyushuLand(x, y) {
    const coastX = 1095 - Math.max(0, (y - 240) * 0.28);
    return x > coastX;
  }
  function getWaterDepth(x, y) {
    if (isOnTakashimaLand(x, y) || isOnKyushuLand(x, y)) {
      return 0;
    }
    let depth = 15.5 + (1 - y / WORLD_HEIGHT) * 6.5 - x / WORLD_WIDTH * 2;
    const dx = x - ISLAND_CENTER.x;
    const dy = y - ISLAND_CENTER.y;
    const distIsland = Math.hypot(dx, dy);
    const coveDist = Math.hypot(x - (ISLAND_CENTER.x + 75), y - (ISLAND_CENTER.y - 62));
    if (distIsland < 165) {
      if (coveDist < 95) {
        const coveDepth = 4.6 + coveDist / 95 * 2.2;
        depth = Math.min(depth, coveDepth);
      } else {
        const t = Math.max(0, (distIsland - 102) / 63);
        const shelfDepth = 1.6 + t * 11.5;
        depth = Math.min(depth, shelfDepth);
      }
    }
    const coastX = 1095 - Math.max(0, (y - 240) * 0.28);
    const distCoast = coastX - x;
    if (distCoast < 160) {
      const t = Math.max(0, distCoast / 160);
      depth = Math.min(depth, 1.4 + t * 10);
    }
    for (const s of SHOAL_ZONES) {
      const nx = (x - s.x) / s.rx;
      const ny = (y - s.y) / s.ry;
      const d2 = nx * nx + ny * ny;
      if (d2 < 1.35) {
        const t = Math.min(1, Math.sqrt(d2) / 1.16);
        const shoalD = s.minDepth + t * t * 9.5;
        depth = Math.min(depth, shoalD);
      }
    }
    return Math.max(0.5, Math.min(22, depth));
  }
  function getShelterFactor(x, y, windAngleRad) {
    const relX = x - ISLAND_CENTER.x;
    const relY = y - ISLAND_CENTER.y;
    const dirX = Math.cos(windAngleRad);
    const dirY = Math.sin(windAngleRad);
    const along = relX * dirX + relY * dirY;
    const perp = Math.abs(-relX * dirY + relY * dirX);
    if (along < 25 || along > 260) return 0;
    const maxHalfWidth = 105 - along / 260 * 28;
    if (perp > maxHalfWidth) return 0;
    const alongFactor = along < 165 ? 1 : 1 - (along - 165) / 95;
    const perpFactor = 1 - Math.pow(perp / maxHalfWidth, 2);
    return Math.max(0, Math.min(0.84, alongFactor * perpFactor * 0.84));
  }
  function getTyphoonEyePosition(progress01) {
    const clamped = Math.max(0, Math.min(1, progress01));
    return {
      x: -110 + clamped * 440,
      y: 830 - clamped * 330
    };
  }
  function getWindVector(x, y, eyeX, eyeY, maxWindKnots) {
    const dx = x - eyeX;
    const dy = y - eyeY;
    const dist = Math.max(40, Math.hypot(dx, dy));
    const tangX = dy / dist;
    const tangY = -dx / dist;
    const inX = -dx / dist;
    const inY = -dy / dist;
    const rawX = tangX * 0.62 + inX * 0.16 + 0.56;
    const rawY = tangY * 0.62 + inY * 0.16 - 0.56;
    const mag = Math.hypot(rawX, rawY) || 1;
    const dirX = rawX / mag;
    const dirY = rawY / mag;
    const angle = Math.atan2(dirY, dirX);
    const radialFactor = Math.max(0.45, Math.min(1.1, 1.15 - Math.abs(dist - 360) / 880));
    const shelter = getShelterFactor(x, y, angle);
    const speedKnots = maxWindKnots * radialFactor * (1 - shelter);
    return {
      vx: dirX * speedKnots,
      vy: dirY * speedKnots,
      speedKnots,
      angle,
      shelter
    };
  }
  function getCurrentVector(x, y, simTime, currentStrength) {
    if (currentStrength <= 0.01) {
      return { vx: 0, vy: 0, speed: 0 };
    }
    const wave1 = Math.sin(simTime * 0.18 + x * 65e-4) * Math.cos(y * 6e-3);
    const wave2 = Math.cos(simTime * 0.14 + y * 75e-4 - x * 4e-3);
    const vx = (0.55 + wave1 * 0.75) * currentStrength * 14;
    const vy = (0.35 + wave2 * 0.85) * currentStrength * 14;
    return {
      vx,
      vy,
      speed: Math.hypot(vx, vy)
    };
  }

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    weatherGraphics;
    vectorGraphics;
    cloudGraphics;
    compassSprite;
    isobarLabels = [];
    shipVisuals = /* @__PURE__ */ new Map();
    visualTime = 0;
    resizeHandler;
    onReadyCallback;
    constructor() {
      super({ key: "MapScene" });
    }
    bindSimulation(sim, onReady) {
      this.sim = sim;
      this.onReadyCallback = onReady;
    }
    preload() {
      this.load.image("river_craft", "assets/sprites/river_craft.png");
      this.load.image("seagoing_ship", "assets/sprites/seagoing_ship.png");
      this.load.image("takashima_island", "assets/sprites/takashima_island.png");
      this.load.image("compass_rose", "assets/sprites/compass_rose.png");
    }
    create() {
      this.visualTime = 0;
      this.shipVisuals.clear();
      this.isobarLabels = [];
      this.ensureChartTexture();
      this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "chart_bg").setDepth(0);
      this.weatherGraphics = this.add.graphics().setDepth(2);
      this.add.image(ISLAND_CENTER.x, ISLAND_CENTER.y, "takashima_island").setDisplaySize(ISLAND_DISPLAY_SIZE, ISLAND_DISPLAY_SIZE).setDepth(4);
      this.add.text(ISLAND_CENTER.x - 16, ISLAND_CENTER.y + 18, "TAKASHIMA\nISLAND", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#edf6f9",
        align: "center",
        stroke: "#071022",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(5);
      this.add.text(588, 308, "LEEWARD\nSHELTER COVE\n(5-7m)", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#6fffe9",
        align: "center",
        stroke: "#071022",
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(5);
      this.add.text(790, 165, "DEEP CHANNEL\n(14-20m)", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#8ecae6",
        align: "center",
        stroke: "#071022",
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(5);
      this.add.text(1130, 520, "KYUSHU\nCOAST", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#d8e2dc",
        align: "center",
        stroke: "#071022",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(5);
      for (const s of SHOAL_ZONES) {
        this.add.text(s.x, s.y, s.label, {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          color: "#f4a261",
          stroke: "#071022",
          strokeThickness: 3
        }).setOrigin(0.5).setDepth(5);
      }
      this.vectorGraphics = this.add.graphics().setDepth(6);
      this.createShipVisuals();
      this.cloudGraphics = this.add.graphics().setDepth(12);
      for (let i = 0; i < 6; i++) {
        const txt = this.add.text(0, 0, "", {
          fontFamily: "SpaceMono, monospace",
          fontSize: "11px",
          color: "#7ef2ef",
          backgroundColor: "rgba(11, 19, 43, 0.72)",
          padding: { x: 4, y: 2 }
        }).setOrigin(0.5).setDepth(13);
        this.isobarLabels.push(txt);
      }
      this.compassSprite = this.add.image(WORLD_WIDTH - 86, 118, "compass_rose").setDisplaySize(96, 96).setAlpha(0.9).setDepth(14);
      this.layoutCamera(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layoutCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.onReadyCallback?.();
    }
    ensureChartTexture() {
      if (this.textures.exists("chart_bg")) return;
      const canvasTex = this.textures.createCanvas("chart_bg", WORLD_WIDTH, WORLD_HEIGHT);
      if (!canvasTex) return;
      const ctx = canvasTex.getContext();
      const bgGrad = ctx.createLinearGradient(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      bgGrad.addColorStop(0, "#091126");
      bgGrad.addColorStop(0.5, "#0f1c3a");
      bgGrad.addColorStop(1, "#162849");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      const step = 4;
      for (let y = 0; y < WORLD_HEIGHT; y += step) {
        for (let x = 0; x < WORLD_WIDTH; x += step) {
          const d = getWaterDepth(x + step * 0.5, y + step * 0.5);
          if (d <= 0.1) continue;
          if (d < 4.5) {
            ctx.fillStyle = "rgba(244, 162, 97, 0.18)";
            ctx.fillRect(x, y, step, step);
          } else if (d < 7.5) {
            ctx.fillStyle = "rgba(91, 192, 190, 0.15)";
            ctx.fillRect(x, y, step, step);
          } else if (d < 11.5) {
            ctx.fillStyle = "rgba(58, 80, 107, 0.14)";
            ctx.fillRect(x, y, step, step);
          }
        }
      }
      for (const s of SHOAL_ZONES) {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.rx, s.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(244, 162, 97, 0.58)";
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 5]);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.rx * 0.62, s.ry * 0.62, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(231, 111, 81, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(1110, 0);
      ctx.lineTo(WORLD_WIDTH, 0);
      ctx.lineTo(WORLD_WIDTH, WORLD_HEIGHT);
      ctx.lineTo(940, WORLD_HEIGHT);
      ctx.quadraticCurveTo(1010, 580, 1045, 420);
      ctx.quadraticCurveTo(1080, 260, 1098, 120);
      ctx.closePath();
      ctx.fillStyle = "#1b2d42";
      ctx.fill();
      ctx.strokeStyle = "#5bc0be";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = "rgba(126, 242, 239, 0.08)";
      ctx.lineWidth = 1;
      for (let x = 100; x < WORLD_WIDTH; x += 100) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, WORLD_HEIGHT);
        ctx.stroke();
      }
      for (let y = 100; y < WORLD_HEIGHT; y += 100) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(WORLD_WIDTH, y);
        ctx.stroke();
      }
      ctx.restore();
      canvasTex.refresh();
    }
    createShipVisuals() {
      for (const ship of this.sim.ships) {
        const container = this.add.container(ship.x, ship.y).setDepth(9);
        const ring = this.add.circle(0, 0, 26, 7340009, 0.08).setStrokeStyle(2, 7340009, 0.9);
        ring.setVisible(false);
        const texKey = ship.hullType === "river_craft" ? "river_craft" : "seagoing_ship";
        const sprite = this.add.image(0, 0, texKey);
        if (ship.hullType === "river_craft") {
          sprite.setDisplaySize(44, 44);
        } else {
          sprite.setDisplaySize(50, 26);
        }
        const barBg = this.add.rectangle(0, -24, 34, 5, 462882, 0.85);
        const barFill = this.add.rectangle(-16, -24, 32, 3, 7340009, 1).setOrigin(0, 0.5);
        const shortTag = ship.hullType === "river_craft" ? `R${ship.id.slice(-1)}` : `S${ship.id.slice(-1)}`;
        const label = this.add.text(0, 22, shortTag, {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          color: ship.hullType === "river_craft" ? "#f4a261" : "#7ef2ef",
          stroke: "#071022",
          strokeThickness: 3
        }).setOrigin(0.5);
        const warnLabel = this.add.text(0, -35, "", {
          fontFamily: "ChakraPetch, sans-serif",
          fontSize: "10px",
          fontStyle: "bold",
          color: "#ffd6cc",
          backgroundColor: "rgba(231, 111, 81, 0.88)",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5).setVisible(false);
        container.add([ring, sprite, barBg, barFill, label, warnLabel]);
        container.setSize(48, 48);
        container.setInteractive({ useHandCursor: true });
        container.on("pointerdown", () => {
          this.sim.selectShip(ship.id);
        });
        this.shipVisuals.set(ship.id, {
          container,
          sprite,
          ring,
          barBg,
          barFill,
          label,
          warnLabel
        });
      }
    }
    layoutCamera(viewW, viewH) {
      const cam = this.cameras?.main;
      if (!cam || viewW <= 0 || viewH <= 0) return;
      const isPortrait = viewH > viewW;
      const usableH = Math.max(220, viewH - (isPortrait ? 250 : 170));
      const usableW = Math.max(260, viewW - 16);
      const zoomX = usableW / WORLD_WIDTH;
      const zoomY = usableH / WORLD_HEIGHT;
      const zoom = Math.max(0.32, Math.min(zoomX, zoomY, 1.35));
      cam.setZoom(zoom);
      const verticalOffset = isPortrait ? 65 : 34;
      cam.centerOn(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5 + verticalOffset);
    }
    update(_time, deltaMs) {
      const dt = Math.min(0.05, deltaMs / 1e3);
      this.visualTime += dt;
      this.sim.step(dt);
      this.drawWeatherLayers();
      this.updateShipVisuals();
    }
    drawWeatherLayers() {
      const g = this.weatherGraphics;
      const vg = this.vectorGraphics;
      const cg = this.cloudGraphics;
      g.clear();
      vg.clear();
      cg.clear();
      const progress01 = this.sim.time / this.sim.duration;
      const eye = getTyphoonEyePosition(progress01);
      const centralP = this.sim.getInterpolatedPressure();
      const windKnots = this.sim.getInterpolatedWindKnots();
      const currentStrength = this.sim.getInterpolatedCurrentStrength();
      const sampleWind = getWindVector(ISLAND_CENTER.x, ISLAND_CENTER.y, eye.x, eye.y, windKnots);
      const leeAngle = sampleWind.angle;
      g.fillStyle(7340009, 0.11);
      g.beginPath();
      g.moveTo(ISLAND_CENTER.x + Math.cos(leeAngle - 0.9) * 75, ISLAND_CENTER.y + Math.sin(leeAngle - 0.9) * 75);
      g.lineTo(ISLAND_CENTER.x + Math.cos(leeAngle - 0.34) * 240, ISLAND_CENTER.y + Math.sin(leeAngle - 0.34) * 240);
      g.lineTo(ISLAND_CENTER.x + Math.cos(leeAngle + 0.34) * 240, ISLAND_CENTER.y + Math.sin(leeAngle + 0.34) * 240);
      g.lineTo(ISLAND_CENTER.x + Math.cos(leeAngle + 0.9) * 75, ISLAND_CENTER.y + Math.sin(leeAngle + 0.9) * 75);
      g.closePath();
      g.fillPath();
      const ringCount = 6;
      const spacing = Math.max(92, 165 - progress01 * 55);
      for (let i = 0; i < ringCount; i++) {
        const r = 85 + i * spacing + Math.sin(this.visualTime * 1.4 - i) * 4;
        const ringPressure = Math.round(centralP + i * 7 + this.sim.barometerDriftHpa);
        const isTight = i <= 2 && progress01 > 0.35;
        const color = isTight ? 16032353 : 6013118;
        const alpha = isTight ? 0.58 : 0.36;
        g.lineStyle(isTight ? 2.2 : 1.5, color, alpha);
        g.strokeCircle(eye.x, eye.y, r);
        const lbl = this.isobarLabels[i];
        if (lbl) {
          const lx = eye.x + Math.cos(-0.72) * r;
          const ly = eye.y + Math.sin(-0.72) * r;
          const visible = lx > 55 && lx < WORLD_WIDTH - 90 && ly > 45 && ly < WORLD_HEIGHT - 45;
          lbl.setVisible(visible);
          if (visible) {
            lbl.setPosition(lx, ly);
            lbl.setText(`${ringPressure} hPa`);
            lbl.setColor(isTight ? "#f4a261" : "#7ef2ef");
          }
        }
      }
      const compassRad = this.sim.compassErrorDeg * Math.PI / 180;
      const animPhase = this.visualTime * 1.8 % 1;
      for (let gx = 90; gx <= WORLD_WIDTH - 130; gx += 110) {
        for (let gy = 85; gy <= WORLD_HEIGHT - 75; gy += 95) {
          const w = getWindVector(gx, gy, eye.x, eye.y, windKnots);
          const displayAngle = w.angle + compassRad * 0.65;
          const len = Math.max(10, Math.min(38, w.speedKnots * 0.38));
          const color = w.speedKnots > 68 ? 15167313 : w.speedKnots > 42 ? 16032353 : 6013118;
          const alpha = w.shelter > 0.35 ? 0.3 : 0.72;
          const shift = (animPhase - 0.5) * 14;
          const sx = gx + Math.cos(displayAngle) * shift;
          const sy = gy + Math.sin(displayAngle) * shift;
          const ex = sx + Math.cos(displayAngle) * len;
          const ey = sy + Math.sin(displayAngle) * len;
          vg.lineStyle(1.8, color, alpha);
          vg.beginPath();
          vg.moveTo(sx, sy);
          vg.lineTo(ex, ey);
          vg.strokePath();
          const headLen = 6;
          vg.beginPath();
          vg.moveTo(ex, ey);
          vg.lineTo(
            ex - Math.cos(displayAngle - 0.55) * headLen,
            ey - Math.sin(displayAngle - 0.55) * headLen
          );
          vg.moveTo(ex, ey);
          vg.lineTo(
            ex - Math.cos(displayAngle + 0.55) * headLen,
            ey - Math.sin(displayAngle + 0.55) * headLen
          );
          vg.strokePath();
        }
      }
      if (this.sim.currentsOverlayOn) {
        const flowShift = this.visualTime * 28 % 36;
        for (let cx = 130; cx <= WORLD_WIDTH - 160; cx += 130) {
          for (let cy = 120; cy <= WORLD_HEIGHT - 100; cy += 120) {
            const cur = getCurrentVector(cx, cy, this.sim.time, Math.max(0.35, currentStrength));
            const cAngle = Math.atan2(cur.vy, cur.vx);
            const cLen = Math.min(44, 16 + cur.speed * 1.9);
            const x0 = cx + Math.cos(cAngle) * (flowShift - 18);
            const y0 = cy + Math.sin(cAngle) * (flowShift - 18);
            const x1 = x0 + Math.cos(cAngle) * cLen;
            const y1 = y0 + Math.sin(cAngle) * cLen;
            vg.lineStyle(2.4, 7340009, 0.58);
            vg.beginPath();
            vg.moveTo(x0, y0);
            vg.lineTo(x1, y1);
            vg.strokePath();
            vg.fillStyle(7340009, 0.75);
            vg.fillCircle(x1, y1, 2.5);
          }
        }
      }
      for (const ship of this.sim.ships) {
        if (ship.status !== "afloat") continue;
        if (ship.id === this.sim.selectedShipId && ship.order !== "anchor") {
          vg.lineStyle(1.5, 7340009, 0.45);
          vg.beginPath();
          vg.moveTo(ship.x, ship.y);
          vg.lineTo(ship.targetX, ship.targetY);
          vg.strokePath();
          vg.strokeCircle(ship.targetX, ship.targetY, 7);
        }
        const driftMag = Math.hypot(ship.driftVx, ship.driftVy);
        if (driftMag > 1.5) {
          const trueAngle = Math.atan2(ship.driftVy, ship.driftVx);
          const shownAngle = trueAngle + compassRad;
          const vecLen = Math.min(48, driftMag * 1.4);
          const ex = ship.x + Math.cos(shownAngle) * vecLen;
          const ey = ship.y + Math.sin(shownAngle) * vecLen;
          const vecColor = this.sim.compassNeedsAlignment ? 16032353 : 8319727;
          vg.lineStyle(2.2, vecColor, 0.85);
          vg.beginPath();
          vg.moveTo(ship.x, ship.y);
          vg.lineTo(ex, ey);
          vg.strokePath();
          vg.fillStyle(vecColor, 0.9);
          vg.fillCircle(ex, ey, 3);
        }
      }
      const phase = this.sim.getCurrentPhase();
      if (phase.cloudObscuration > 0.2) {
        const alpha = (phase.cloudObscuration - 0.15) * 0.28;
        for (let i = 0; i < 9; i++) {
          const cx = (i * 190 + this.visualTime * 38) % (WORLD_WIDTH + 240) - 120;
          const cy = 90 + i % 4 * 185 + Math.sin(this.visualTime * 0.6 + i) * 24;
          cg.fillStyle(1451074, alpha);
          cg.fillEllipse(cx, cy, 310, 125);
        }
        cg.lineStyle(1.1, 11066076, alpha * 0.95);
        for (let r = 0; r < 42; r++) {
          const rx = (r * 79 + this.visualTime * 290) % WORLD_WIDTH;
          const ry = ((r * 131 - this.visualTime * 210) % WORLD_HEIGHT + WORLD_HEIGHT) % WORLD_HEIGHT;
          cg.beginPath();
          cg.moveTo(rx, ry);
          cg.lineTo(rx + 18, ry - 14);
          cg.strokePath();
        }
      }
      if (this.compassSprite) {
        this.compassSprite.setRotation(this.sim.compassErrorDeg * Math.PI / 180);
        if (this.sim.compassNeedsAlignment) {
          this.compassSprite.setTint(16032353);
        } else {
          this.compassSprite.clearTint();
        }
      }
    }
    updateShipVisuals() {
      for (const ship of this.sim.ships) {
        const vis = this.shipVisuals.get(ship.id);
        if (!vis) continue;
        vis.container.setPosition(ship.x, ship.y);
        vis.sprite.setRotation(ship.heading);
        const isSelected = ship.id === this.sim.selectedShipId;
        vis.ring.setVisible(isSelected && ship.status === "afloat");
        if (isSelected) {
          const pulse = 1 + Math.sin(this.visualTime * 6) * 0.08;
          vis.ring.setScale(pulse);
        }
        const pct = Math.max(0, Math.min(1, ship.stability / 100));
        vis.barFill.setDisplaySize(32 * pct, 3);
        const barColor = pct > 0.6 ? 7340009 : pct > 0.3 ? 16032353 : 15167313;
        vis.barFill.setFillStyle(barColor, 1);
        if (ship.status === "afloat") {
          vis.sprite.setAlpha(1);
          vis.sprite.clearTint();
          vis.barBg.setVisible(true);
          vis.barFill.setVisible(true);
        } else {
          vis.sprite.setAlpha(0.42);
          vis.sprite.setTint(15167313);
          vis.barBg.setVisible(false);
          vis.barFill.setVisible(false);
        }
        if (ship.warningText) {
          vis.warnLabel.setText(ship.warningText);
          vis.warnLabel.setVisible(true);
        } else {
          vis.warnLabel.setVisible(false);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation/fleetSim.ts
  var FleetSimulation = class extends eventemitter3_default {
    screen = "title";
    time = 0;
    duration = TOTAL_STORM_DURATION;
    speedMultiplier = 1;
    paused = true;
    ships = [];
    selectedShipId = "river-1";
    orderScope = "selected";
    // Instrument states
    barometerDriftHpa = 0;
    barometerNeedsCalibration = false;
    nextBarometerDriftTime = 16;
    currentsUnlocked = false;
    currentsOverlayOn = false;
    compassUnlocked = false;
    compassErrorDeg = 0;
    compassNeedsAlignment = false;
    nextCompassDriftTime = 84;
    // Educational progression
    tutorialActive = false;
    tutorialStep = 0;
    activeConcept = null;
    seenConcepts = /* @__PURE__ */ new Set();
    resumeAfterModal = false;
    // Metrics
    shoalGroundings = 0;
    capsizes = 0;
    forecastAccuracy = 100;
    accuracyPenaltyAccum = 0;
    calibrationBonus = 0;
    currentPhaseIndex = 0;
    lastWindGustSfxTime = -10;
    constructor() {
      super();
      this.resetFleet();
    }
    resetFleet() {
      this.time = 0;
      this.speedMultiplier = 1;
      this.currentPhaseIndex = 0;
      this.barometerDriftHpa = 0;
      this.barometerNeedsCalibration = false;
      this.nextBarometerDriftTime = 16;
      this.currentsUnlocked = false;
      this.currentsOverlayOn = false;
      this.compassUnlocked = false;
      this.compassErrorDeg = 0;
      this.compassNeedsAlignment = false;
      this.nextCompassDriftTime = 84;
      this.shoalGroundings = 0;
      this.capsizes = 0;
      this.forecastAccuracy = 100;
      this.accuracyPenaltyAccum = 0;
      this.calibrationBonus = 0;
      this.activeConcept = null;
      this.seenConcepts.clear();
      this.orderScope = "selected";
      this.lastWindGustSfxTime = -10;
      const initialSpecs = [
        { id: "river-1", name: "River Barge #1", hullType: "river_craft", x: 350, y: 495 },
        { id: "river-2", name: "River Barge #2", hullType: "river_craft", x: 420, y: 555 },
        { id: "river-3", name: "River Barge #3", hullType: "river_craft", x: 545, y: 515 },
        { id: "river-4", name: "River Barge #4", hullType: "river_craft", x: 640, y: 475 },
        { id: "river-5", name: "River Barge #5", hullType: "river_craft", x: 310, y: 380 },
        { id: "river-6", name: "River Barge #6", hullType: "river_craft", x: 590, y: 425 },
        { id: "sea-1", name: "Seagoing Junk #1", hullType: "seagoing", x: 665, y: 325 },
        { id: "sea-2", name: "Seagoing Junk #2", hullType: "seagoing", x: 750, y: 385 },
        { id: "sea-3", name: "Seagoing Junk #3", hullType: "seagoing", x: 705, y: 265 },
        { id: "sea-4", name: "Seagoing Junk #4", hullType: "seagoing", x: 830, y: 345 }
      ];
      this.ships = initialSpecs.map((spec) => {
        const isRiver = spec.hullType === "river_craft";
        return {
          id: spec.id,
          name: spec.name,
          hullType: spec.hullType,
          x: spec.x,
          y: spec.y,
          vx: 0,
          vy: 0,
          heading: -0.65,
          targetX: spec.x,
          targetY: spec.y,
          order: "anchor",
          status: "afloat",
          draftMeters: isRiver ? 1.8 : 5.2,
          windage: isRiver ? 1.85 : 0.92,
          keelStability: isRiver ? 0.44 : 0.92,
          stability: 100,
          waterDepth: getWaterDepth(spec.x, spec.y),
          shelterFactor: 0,
          driftVx: 0,
          driftVy: 0,
          warningText: ""
        };
      });
      this.selectedShipId = "river-1";
    }
    startRun(skipTutorial = false) {
      this.resetFleet();
      this.screen = "playing";
      if (skipTutorial) {
        this.tutorialActive = false;
        this.tutorialStep = TUTORIAL_STEPS.length;
        this.paused = false;
      } else {
        this.tutorialActive = true;
        this.tutorialStep = 0;
        this.paused = true;
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    advanceTutorial() {
      if (!this.tutorialActive) return;
      this.emit("sfx", "ui_click");
      this.tutorialStep += 1;
      if (this.tutorialStep >= TUTORIAL_STEPS.length) {
        this.tutorialActive = false;
        this.paused = false;
        this.triggerConcept("isobars");
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    skipTutorial() {
      this.emit("sfx", "ui_click");
      this.tutorialActive = false;
      this.tutorialStep = TUTORIAL_STEPS.length;
      this.paused = false;
      this.emit("stateChanged", this.getSnapshot());
    }
    triggerConcept(conceptId) {
      if (this.seenConcepts.has(conceptId) || this.screen !== "playing") return;
      if (!CONCEPTS[conceptId]) return;
      this.seenConcepts.add(conceptId);
      this.activeConcept = conceptId;
      this.resumeAfterModal = !this.paused;
      this.paused = true;
      this.emit("sfx", "popup_chime");
      this.emit("conceptTriggered", conceptId);
      this.emit("stateChanged", this.getSnapshot());
    }
    dismissConcept() {
      if (!this.activeConcept) return;
      this.emit("sfx", "ui_click");
      this.activeConcept = null;
      if (this.resumeAfterModal && !this.tutorialActive) {
        this.paused = false;
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    setSpeed(multiplier) {
      this.emit("sfx", "ui_click");
      if (multiplier <= 0) {
        this.paused = true;
      } else {
        this.speedMultiplier = multiplier;
        if (!this.tutorialActive && !this.activeConcept) {
          this.paused = false;
        }
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    setOrderScope(scope) {
      this.orderScope = scope;
      this.emit("sfx", "ui_click");
      this.emit("stateChanged", this.getSnapshot());
    }
    selectShip(shipId) {
      const found = this.ships.find((s) => s.id === shipId);
      if (!found) return;
      this.selectedShipId = found.id;
      this.emit("sfx", "ui_click");
      this.emit("stateChanged", this.getSnapshot());
    }
    issueOrder(order, explicitScope) {
      const scope = explicitScope ?? this.orderScope;
      const selected = this.ships.find((s) => s.id === this.selectedShipId) ?? this.ships[0];
      if (!selected) return;
      const targets = this.ships.filter((s) => {
        if (s.status !== "afloat") return false;
        if (scope === "all") return true;
        if (scope === "class") return s.hullType === selected.hullType;
        return s.id === selected.id;
      });
      if (targets.length === 0) return;
      targets.forEach((ship, idx) => {
        ship.order = order;
        const shipIdx = this.ships.indexOf(ship);
        if (order === "shelter") {
          const spot = LEEWARD_COVE_SPOTS[(shipIdx + idx) % LEEWARD_COVE_SPOTS.length];
          ship.targetX = spot.x;
          ship.targetY = spot.y;
        } else if (order === "channel") {
          const spot = DEEP_CHANNEL_SPOTS[(shipIdx + idx) % DEEP_CHANNEL_SPOTS.length];
          ship.targetX = spot.x;
          ship.targetY = spot.y;
        } else {
          ship.targetX = ship.x;
          ship.targetY = ship.y;
        }
      });
      this.emit("sfx", "warning_bell");
      const orderLabel = order === "shelter" ? "Seek Leeward Shelter" : order === "channel" ? "Hold Deep Channel" : "Drop Heavy Anchor";
      const scopeLabel = scope === "all" ? "entire fleet" : scope === "class" ? selected.hullType === "river_craft" ? "all River Craft" : "all Seagoing Ships" : selected.name;
      this.emit("alert", `Storm Warning issued to ${scopeLabel}: ${orderLabel}`, "info");
      this.emit("stateChanged", this.getSnapshot());
    }
    calibrateBarometer() {
      if (!this.barometerNeedsCalibration) {
        this.emit("sfx", "ui_click");
        return;
      }
      this.barometerDriftHpa = 0;
      this.barometerNeedsCalibration = false;
      this.calibrationBonus += 3;
      this.nextBarometerDriftTime = this.time + 26 + (this.currentPhaseIndex === 2 ? -5 : 0);
      this.emit("sfx", "calibrate");
      this.emit("alert", "Barometer recalibrated! Isobar pressure forecast restored.", "info");
      this.emit("stateChanged", this.getSnapshot());
    }
    toggleCurrentsOverlay() {
      this.currentsOverlayOn = !this.currentsOverlayOn;
      this.emit("sfx", "ui_click");
      this.emit("stateChanged", this.getSnapshot());
    }
    alignCompass() {
      if (!this.compassNeedsAlignment) {
        this.emit("sfx", "ui_click");
        return;
      }
      this.compassErrorDeg = 0;
      this.compassNeedsAlignment = false;
      this.calibrationBonus += 4;
      this.nextCompassDriftTime = this.time + 18;
      this.emit("sfx", "calibrate");
      this.emit("alert", "Magnetic compass aligned to True North! Drift vectors restored.", "info");
      this.emit("stateChanged", this.getSnapshot());
    }
    getCurrentPhase() {
      for (let i = STORM_PHASES.length - 1; i >= 0; i--) {
        if (this.time >= STORM_PHASES[i].startTime) {
          return STORM_PHASES[i];
        }
      }
      return STORM_PHASES[0];
    }
    step(dtSeconds, forceStep = false) {
      if (this.screen !== "playing") return;
      if (this.paused && !forceStep) return;
      const dt = Math.min(0.1, Math.max(0, dtSeconds)) * (forceStep ? 1 : this.speedMultiplier);
      if (dt <= 0) return;
      this.time = Math.min(this.duration, this.time + dt);
      const phase = this.getCurrentPhase();
      if (phase.index !== this.currentPhaseIndex) {
        this.currentPhaseIndex = phase.index;
        this.emit("phaseChanged", phase.index, phase.name);
        this.emit("sfx", "wind_gust");
        if (phase.index === 1) {
          this.currentsUnlocked = true;
          this.currentsOverlayOn = true;
          this.triggerConcept("ocean_currents");
        } else if (phase.index === 2) {
          this.compassUnlocked = true;
          this.compassNeedsAlignment = true;
          this.compassErrorDeg = 26;
          this.triggerConcept("magnetic_compass");
        }
      }
      if (this.time >= 6 && !this.seenConcepts.has("wind_shelter")) {
        this.triggerConcept("wind_shelter");
      } else if (this.time >= 14 && !this.seenConcepts.has("draft_shoals")) {
        this.triggerConcept("draft_shoals");
      }
      if (!this.barometerNeedsCalibration && this.time >= this.nextBarometerDriftTime) {
        this.barometerNeedsCalibration = true;
        this.barometerDriftHpa = 11 + this.currentPhaseIndex * 4;
        this.emit("alert", 'Rapid pressure drop! Click "Calibrate Barometer" to fix gauge drift.', "warn");
      }
      if (this.compassUnlocked && !this.compassNeedsAlignment && this.time >= this.nextCompassDriftTime) {
        this.compassNeedsAlignment = true;
        this.compassErrorDeg = (Math.sin(this.time) >= 0 ? 1 : -1) * 28;
        this.emit("alert", 'Storm squall scrambled magnetic bearings! Click "Align Compass".', "warn");
      }
      if (this.barometerNeedsCalibration) {
        this.accuracyPenaltyAccum += dt * 0.55;
      }
      if (this.compassNeedsAlignment) {
        this.accuracyPenaltyAccum += dt * 0.75;
      }
      this.forecastAccuracy = Math.max(
        35,
        Math.min(100, Math.round(100 - this.accuracyPenaltyAccum + this.calibrationBonus))
      );
      if (phase.index >= 1 && this.time - this.lastWindGustSfxTime > 17) {
        this.lastWindGustSfxTime = this.time;
        this.emit("sfx", "wind_gust");
      }
      const progress01 = this.time / this.duration;
      const eye = getTyphoonEyePosition(progress01);
      const windKnotsNow = this.getInterpolatedWindKnots();
      const currentStrengthNow = this.getInterpolatedCurrentStrength();
      for (const ship of this.ships) {
        if (ship.status !== "afloat") {
          ship.vx = 0;
          ship.vy = 0;
          ship.driftVx = 0;
          ship.driftVy = 0;
          continue;
        }
        const wind = getWindVector(ship.x, ship.y, eye.x, eye.y, windKnotsNow);
        const current = getCurrentVector(ship.x, ship.y, this.time, currentStrengthNow);
        ship.shelterFactor = wind.shelter;
        const anchorFactor = ship.order === "anchor" ? 0.34 : 0.75;
        const windPushX = wind.vx * 0.36 * ship.windage * anchorFactor;
        const windPushY = wind.vy * 0.36 * ship.windage * anchorFactor;
        const currPushX = current.vx * 0.72 * (ship.order === "anchor" ? 0.45 : 0.9);
        const currPushY = current.vy * 0.72 * (ship.order === "anchor" ? 0.45 : 0.9);
        let steerX = 0;
        let steerY = 0;
        if (ship.order === "shelter" || ship.order === "channel") {
          const dx = ship.targetX - ship.x;
          const dy = ship.targetY - ship.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 14) {
            const baseSpeed = ship.hullType === "seagoing" ? 42 : 34;
            const errRad = this.compassErrorDeg * Math.PI / 180;
            const rawAngle = Math.atan2(dy, dx) + errRad * 0.45;
            steerX = Math.cos(rawAngle) * baseSpeed;
            steerY = Math.sin(rawAngle) * baseSpeed;
          }
        }
        const relIx = ship.x - ISLAND_CENTER.x;
        const relIy = ship.y - ISLAND_CENTER.y;
        const distI = Math.hypot(relIx, relIy);
        if (distI < 125 && distI > 1 && ship.order !== "anchor") {
          const coveDist = Math.hypot(ship.x - (ISLAND_CENTER.x + 72), ship.y - (ISLAND_CENTER.y - 60));
          if (coveDist > 68) {
            const push = (125 - distI) / 125 * 34;
            steerX += relIx / distI * push;
            steerY += relIy / distI * push;
          }
        }
        ship.driftVx = windPushX + currPushX;
        ship.driftVy = windPushY + currPushY;
        const totalVx = ship.driftVx + steerX;
        const totalVy = ship.driftVy + steerY;
        ship.vx = ship.vx * 0.8 + totalVx * 0.2;
        ship.vy = ship.vy * 0.8 + totalVy * 0.2;
        const nextX = Math.max(48, Math.min(WORLD_WIDTH - 48, ship.x + ship.vx * dt));
        const nextY = Math.max(64, Math.min(WORLD_HEIGHT - 54, ship.y + ship.vy * dt));
        if (!isOnTakashimaLand(nextX, nextY) && !isOnKyushuLand(nextX, nextY)) {
          ship.x = nextX;
          ship.y = nextY;
        }
        const speed = Math.hypot(ship.vx, ship.vy);
        if (speed > 4) {
          const targetAngle = Math.atan2(ship.vy, ship.vx);
          let diff = targetAngle - ship.heading;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          ship.heading += diff * Math.min(1, dt * 3.5);
        }
        ship.waterDepth = getWaterDepth(ship.x, ship.y);
        ship.warningText = "";
        if (ship.waterDepth < ship.draftMeters + 0.15) {
          ship.status = "grounded";
          ship.stability = 0;
          ship.warningText = "GROUNDED";
          this.shoalGroundings += 1;
          this.emit("sfx", "shoal_crunch");
          this.emit(
            "alert",
            `${ship.name} (${ship.draftMeters.toFixed(1)}m draft) ran aground on a ${ship.waterDepth.toFixed(1)}m shoal!`,
            "danger"
          );
          continue;
        } else if (ship.waterDepth < ship.draftMeters + 1.6) {
          ship.warningText = "SHOAL!";
        }
        const effectiveWind = wind.speedKnots;
        const safeThreshold = ship.hullType === "river_craft" ? 30 : 72;
        if (effectiveWind > safeThreshold) {
          const excess = effectiveWind - safeThreshold;
          const drainRate = excess * 0.145 * ship.windage / ship.keelStability;
          const anchorMitigation = ship.order === "anchor" ? 0.72 : 1;
          ship.stability = Math.max(0, ship.stability - drainRate * anchorMitigation * dt);
          if (ship.stability < 45 && !ship.warningText) {
            ship.warningText = "CAPSIZE RISK";
          }
        } else {
          ship.stability = Math.min(100, ship.stability + dt * 4.5);
        }
        if (ship.stability <= 0) {
          ship.status = "capsized";
          ship.warningText = "CAPSIZED";
          this.capsizes += 1;
          this.emit("sfx", "capsize_splash");
          this.emit(
            "alert",
            `${ship.name} capsized in ${Math.round(effectiveWind)} kt typhoon gusts!`,
            "danger"
          );
        }
      }
      const aliveCount = this.ships.filter((s) => s.status === "afloat").length;
      if (this.time >= this.duration || aliveCount === 0) {
        this.screen = "gameover";
        this.paused = true;
        const snap = this.getSnapshot();
        this.emit("gameOver", snap);
        this.emit("stateChanged", snap);
        return;
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    getInterpolatedPressure() {
      const p = this.time / this.duration;
      return Math.round((1006 - p * 62) * 10) / 10;
    }
    getInterpolatedWindKnots() {
      const p = this.time / this.duration;
      return 24 + p * 76;
    }
    getInterpolatedCurrentStrength() {
      if (this.time < 38) return 0.1;
      const t = Math.min(1, (this.time - 38) / 52);
      return 0.1 + t * 0.95;
    }
    getSnapshot() {
      const phase = this.getCurrentPhase();
      const progress01 = this.time / this.duration;
      const eye = getTyphoonEyePosition(progress01);
      const centralPressure = this.getInterpolatedPressure();
      const displayedPressure = Math.round((centralPressure + this.barometerDriftHpa) * 10) / 10;
      const shipsTotal = this.ships.length;
      const shipsAfloat = this.ships.filter((s) => s.status === "afloat").length;
      const riverShips = this.ships.filter((s) => s.hullType === "river_craft");
      const seaShips = this.ships.filter((s) => s.hullType === "seagoing");
      const riverAfloat = riverShips.filter((s) => s.status === "afloat").length;
      const seagoingAfloat = seaShips.filter((s) => s.status === "afloat").length;
      const fleetSurvivalPct = Math.round(shipsAfloat / Math.max(1, shipsTotal) * 100);
      const score = Math.round(fleetSurvivalPct * 10 + this.forecastAccuracy * 5);
      return {
        screen: this.screen,
        time: this.time,
        duration: this.duration,
        phaseIndex: phase.index,
        phaseName: phase.name,
        speedMultiplier: this.speedMultiplier,
        paused: this.paused,
        centralPressureHpa: centralPressure,
        displayedPressureHpa: displayedPressure,
        barometerDriftHpa: this.barometerDriftHpa,
        barometerNeedsCalibration: this.barometerNeedsCalibration,
        currentsUnlocked: this.currentsUnlocked,
        currentsOverlayOn: this.currentsOverlayOn,
        compassUnlocked: this.compassUnlocked,
        compassErrorDeg: this.compassErrorDeg,
        compassNeedsAlignment: this.compassNeedsAlignment,
        cloudObscuration: phase.cloudObscuration,
        eyeX: eye.x,
        eyeY: eye.y,
        windKnots: Math.round(this.getInterpolatedWindKnots()),
        fleetSurvivalPct,
        shipsAfloat,
        shipsTotal,
        riverAfloat,
        riverTotal: riverShips.length,
        seagoingAfloat,
        seagoingTotal: seaShips.length,
        shoalGroundings: this.shoalGroundings,
        capsizes: this.capsizes,
        forecastAccuracy: this.forecastAccuracy,
        selectedShipId: this.selectedShipId,
        orderScope: this.orderScope,
        tutorialActive: this.tutorialActive,
        tutorialStep: this.tutorialStep,
        activeConcept: this.activeConcept,
        score
      };
    }
  };

  // src/ui/hudController.ts
  var RECORD_KEY = "takashima_1281_record";
  var DEFAULT_RECORD = {
    bestSurvivalPct: 0,
    bestAccuracy: 0,
    bestScore: 0,
    runsCompleted: 0
  };
  var HudController = class {
    sim;
    sound;
    record = { ...DEFAULT_RECORD };
    alertTimer = null;
    pausedBeforeGlossary = false;
    // DOM refs
    titleOverlay = document.getElementById("title-overlay");
    titleBestRecord = document.getElementById("title-best-record");
    uiRoot = document.getElementById("ui-root");
    hudPhaseLabel = document.getElementById("hud-phase-label");
    hudPhaseName = document.getElementById("hud-phase-name");
    hudPhaseBar = document.getElementById("hud-phase-bar");
    hudPressure = document.getElementById("hud-pressure");
    hudSurvival = document.getElementById("hud-survival");
    hudAccuracy = document.getElementById("hud-accuracy");
    alertBanner = document.getElementById("alert-banner");
    btnSpeedPause = document.getElementById("btn-speed-pause");
    btnSpeed1x = document.getElementById("btn-speed-1x");
    btnSpeed2x = document.getElementById("btn-speed-2x");
    btnMute = document.getElementById("btn-mute");
    shipName = document.getElementById("ship-name");
    shipTypeTag = document.getElementById("ship-type-tag");
    shipDraftDepth = document.getElementById("ship-draft-depth");
    shipStability = document.getElementById("ship-stability");
    shipOrderReadout = document.getElementById("ship-order-readout");
    scopeSelected = document.getElementById("scope-selected");
    scopeClass = document.getElementById("scope-class");
    scopeAll = document.getElementById("scope-all");
    orderShelter = document.getElementById("order-shelter");
    orderAnchor = document.getElementById("order-anchor");
    orderChannel = document.getElementById("order-channel");
    btnCalibrateBaro = document.getElementById("btn-calibrate-baro");
    btnToggleCurrents = document.getElementById("btn-toggle-currents");
    btnAlignCompass = document.getElementById("btn-align-compass");
    tutorialBox = document.getElementById("tutorial-box");
    tutStepBadge = document.getElementById("tut-step-badge");
    tutTitle = document.getElementById("tut-title");
    tutBody = document.getElementById("tut-body");
    tutHint = document.getElementById("tut-hint");
    btnTutNext = document.getElementById("btn-tut-next");
    conceptModal = document.getElementById("concept-modal");
    conceptEyebrow = document.getElementById("concept-eyebrow");
    conceptTitle = document.getElementById("concept-title");
    conceptBody = document.getElementById("concept-body");
    conceptTip = document.getElementById("concept-tip");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryList = document.getElementById("glossary-list");
    debriefModal = document.getElementById("debrief-modal");
    debriefRank = document.getElementById("debrief-rank");
    debriefTitle = document.getElementById("debrief-title");
    debriefSurvival = document.getElementById("debrief-survival");
    debriefAccuracy = document.getElementById("debrief-accuracy");
    debriefRiver = document.getElementById("debrief-river");
    debriefSeagoing = document.getElementById("debrief-seagoing");
    debriefSummary = document.getElementById("debrief-summary");
    debriefLesson = document.getElementById("debrief-lesson");
    debriefStatsDetail = document.getElementById("debrief-stats-detail");
    constructor(sim, sound) {
      this.sim = sim;
      this.sound = sound;
      this.populateGlossary();
      this.bindEvents();
      this.loadSavedRecord();
      this.render(this.sim.getSnapshot());
    }
    async loadSavedRecord() {
      try {
        const saved = await loadState(RECORD_KEY, DEFAULT_RECORD);
        if (saved && typeof saved === "object") {
          this.record = {
            bestSurvivalPct: Number.isFinite(saved.bestSurvivalPct) ? saved.bestSurvivalPct : 0,
            bestAccuracy: Number.isFinite(saved.bestAccuracy) ? saved.bestAccuracy : 0,
            bestScore: Number.isFinite(saved.bestScore) ? saved.bestScore : 0,
            runsCompleted: Number.isFinite(saved.runsCompleted) ? saved.runsCompleted : 0
          };
          if (this.record.runsCompleted > 0) {
            this.titleBestRecord.textContent = `Best Record: ${this.record.bestSurvivalPct}% Survival \u2022 ${this.record.bestAccuracy}% Forecast Accuracy`;
            this.titleBestRecord.classList.remove("hidden");
          }
        }
      } catch {
      }
    }
    populateGlossary() {
      const entries = Object.values(CONCEPTS);
      this.glossaryList.innerHTML = entries.map(
        (c) => `
        <div class="glossary-item">
          <h4>${c.title}</h4>
          <p>${c.body}</p>
        </div>`
      ).join("");
    }
    bindEvents() {
      document.getElementById("btn-start-game")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("ui_click");
        this.sim.startRun(false);
      });
      document.getElementById("btn-start-skip-tut")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("ui_click");
        this.sim.startRun(true);
      });
      this.btnSpeedPause.addEventListener("click", () => this.sim.setSpeed(0));
      this.btnSpeed1x.addEventListener("click", () => this.sim.setSpeed(1));
      this.btnSpeed2x.addEventListener("click", () => this.sim.setSpeed(2));
      this.btnMute.addEventListener("click", () => {
        const muted = this.sound.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Sound";
        this.btnMute.classList.toggle("active", !muted);
      });
      document.getElementById("btn-glossary")?.addEventListener("click", () => {
        this.sound.playSfx("ui_click");
        this.pausedBeforeGlossary = this.sim.paused;
        this.sim.paused = true;
        this.glossaryModal.classList.remove("hidden");
      });
      document.getElementById("btn-glossary-close")?.addEventListener("click", () => {
        this.sound.playSfx("ui_click");
        this.glossaryModal.classList.add("hidden");
        if (!this.pausedBeforeGlossary && !this.sim.tutorialActive && !this.sim.activeConcept) {
          this.sim.paused = false;
        }
        this.render(this.sim.getSnapshot());
      });
      this.scopeSelected.addEventListener("click", () => this.sim.setOrderScope("selected"));
      this.scopeClass.addEventListener("click", () => this.sim.setOrderScope("class"));
      this.scopeAll.addEventListener("click", () => this.sim.setOrderScope("all"));
      this.orderShelter.addEventListener("click", () => this.sim.issueOrder("shelter"));
      this.orderAnchor.addEventListener("click", () => this.sim.issueOrder("anchor"));
      this.orderChannel.addEventListener("click", () => this.sim.issueOrder("channel"));
      this.btnCalibrateBaro.addEventListener("click", () => this.sim.calibrateBarometer());
      this.btnToggleCurrents.addEventListener("click", () => this.sim.toggleCurrentsOverlay());
      this.btnAlignCompass.addEventListener("click", () => this.sim.alignCompass());
      this.btnTutNext.addEventListener("click", () => this.sim.advanceTutorial());
      document.getElementById("btn-tut-skip")?.addEventListener("click", () => this.sim.skipTutorial());
      document.getElementById("btn-concept-close")?.addEventListener("click", () => this.sim.dismissConcept());
      document.getElementById("btn-restart-game")?.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("ui_click");
        this.debriefModal.classList.add("hidden");
        this.sim.startRun(true);
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.code === "Space") {
          e.preventDefault();
          if (this.sim.activeConcept) {
            this.sim.dismissConcept();
          } else {
            this.sim.setSpeed(this.sim.paused ? this.sim.speedMultiplier : 0);
          }
        } else if (e.key === "1") {
          this.sim.issueOrder("shelter");
        } else if (e.key === "2") {
          this.sim.issueOrder("anchor");
        } else if (e.key === "3") {
          this.sim.issueOrder("channel");
        } else if (e.key.toLowerCase() === "b") {
          this.sim.calibrateBarometer();
        } else if (e.key.toLowerCase() === "c") {
          this.sim.alignCompass();
        } else if (e.key.toLowerCase() === "o") {
          this.sim.toggleCurrentsOverlay();
        } else if (e.key.toLowerCase() === "m") {
          const muted = this.sound.toggleMute();
          this.btnMute.textContent = muted ? "Muted" : "Sound";
        }
      });
      this.sim.on("stateChanged", (snap) => this.render(snap));
      this.sim.on("sfx", (key) => this.sound.playSfx(key));
      this.sim.on("alert", (msg, sev) => this.showAlert(msg, sev));
      this.sim.on("conceptTriggered", (cid) => this.showConceptModal(cid));
      this.sim.on("gameOver", (snap) => this.showDebrief(snap));
    }
    showAlert(message, severity) {
      this.alertBanner.textContent = message;
      this.alertBanner.classList.remove("hidden");
      if (severity === "danger") {
        this.alertBanner.style.background = "rgba(231, 111, 81, 0.94)";
      } else if (severity === "warn") {
        this.alertBanner.style.background = "rgba(214, 130, 56, 0.94)";
      } else {
        this.alertBanner.style.background = "rgba(34, 87, 122, 0.94)";
      }
      if (this.alertTimer !== null) {
        window.clearTimeout(this.alertTimer);
      }
      this.alertTimer = window.setTimeout(() => {
        this.alertBanner.classList.add("hidden");
      }, 4200);
    }
    showConceptModal(conceptId) {
      const card = CONCEPTS[conceptId];
      if (!card) return;
      this.conceptEyebrow.textContent = card.eyebrow;
      this.conceptTitle.textContent = card.title;
      this.conceptBody.textContent = card.body;
      this.conceptTip.textContent = `Field Tip: ${card.tip}`;
      this.conceptModal.classList.remove("hidden");
    }
    async showDebrief(snap) {
      this.debriefModal.classList.remove("hidden");
      this.debriefSurvival.textContent = `${snap.fleetSurvivalPct}%`;
      this.debriefAccuracy.textContent = `${snap.forecastAccuracy}%`;
      this.debriefRiver.textContent = `${snap.riverAfloat} / ${snap.riverTotal}`;
      this.debriefSeagoing.textContent = `${snap.seagoingAfloat} / ${snap.seagoingTotal}`;
      this.debriefStatsDetail.textContent = `Groundings: ${snap.shoalGroundings} \u2022 Capsizes: ${snap.capsizes}`;
      let rank = "Apprentice Weather Observer";
      if (snap.fleetSurvivalPct >= 80 && snap.forecastAccuracy >= 85) {
        rank = "Chief Historical Meteorologist";
      } else if (snap.fleetSurvivalPct >= 60) {
        rank = "Takashima Harbor Navigator";
      }
      this.debriefRank.textContent = `Rank Earned: ${rank}`;
      this.debriefTitle.textContent = snap.fleetSurvivalPct >= 70 ? "Fleet Weathered the 1281 Typhoon!" : "1281 Typhoon Debriefing";
      this.debriefSummary.textContent = `Out of 10 vessels anchored near Takashima Island, ${snap.shipsAfloat} survived the peak 944 hPa typhoon (${snap.riverAfloat}/${snap.riverTotal} flat-bottomed river craft and ${snap.seagoingAfloat}/${snap.seagoingTotal} deep-draft seagoing ships).`;
      this.debriefLesson.textContent = "Historical Takeaway (1281 Kyushu Typhoon): Flat-bottomed river barges built for calm rivers had shallow draft (1.8m) and high windage, so they drifted fast and capsized unless tucked inside Takashima's leeward shelter cove. Deep-draft seagoing vessels (5.2m) had heavy keels that resisted typhoon winds, but ran aground if pushed onto shallow coastal shoals.";
      this.record = {
        bestSurvivalPct: Math.max(this.record.bestSurvivalPct, snap.fleetSurvivalPct),
        bestAccuracy: Math.max(this.record.bestAccuracy, snap.forecastAccuracy),
        bestScore: Math.max(this.record.bestScore, snap.score),
        runsCompleted: this.record.runsCompleted + 1
      };
      try {
        await saveState(RECORD_KEY, this.record);
      } catch {
      }
    }
    render(snap) {
      const isTitle = snap.screen === "title";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.uiRoot.classList.toggle("hidden", isTitle || snap.tutorialActive);
      if (isTitle) {
        this.tutorialBox.classList.add("hidden");
        return;
      }
      this.hudPhaseLabel.textContent = `Phase ${snap.phaseIndex + 1} of 3 \u2022 ${snap.windKnots} kt`;
      this.hudPhaseName.textContent = snap.phaseName;
      this.hudPhaseBar.style.width = `${Math.round(snap.time / snap.duration * 100)}%`;
      this.hudPressure.textContent = `${snap.displayedPressureHpa.toFixed(0)} hPa`;
      this.hudPressure.className = "stat-value";
      if (snap.barometerNeedsCalibration) {
        this.hudPressure.classList.add("danger");
        this.hudPressure.textContent += " (DRIFT!)";
      } else if (snap.centralPressureHpa < 970) {
        this.hudPressure.classList.add("warn");
      }
      this.hudSurvival.textContent = `${snap.fleetSurvivalPct}% (${snap.shipsAfloat}/${snap.shipsTotal})`;
      this.hudSurvival.className = snap.fleetSurvivalPct >= 70 ? "stat-value" : snap.fleetSurvivalPct >= 40 ? "stat-value warn" : "stat-value danger";
      this.hudAccuracy.textContent = `${snap.forecastAccuracy}%`;
      this.btnSpeedPause.classList.toggle("active", snap.paused);
      this.btnSpeed1x.classList.toggle("active", !snap.paused && snap.speedMultiplier === 1);
      this.btnSpeed2x.classList.toggle("active", !snap.paused && snap.speedMultiplier === 2);
      this.btnMute.textContent = this.sound.isMuted() ? "Muted" : "Sound";
      const ship = this.sim.ships.find((s) => s.id === snap.selectedShipId) ?? this.sim.ships[0];
      if (ship) {
        this.shipName.textContent = ship.name + (ship.status !== "afloat" ? ` (${ship.status.toUpperCase()})` : "");
        const isRiver = ship.hullType === "river_craft";
        this.shipTypeTag.textContent = isRiver ? "Flat-Bottom River Craft" : "Deep-Draft Seagoing Ship";
        this.shipTypeTag.className = `ship-type-tag ${isRiver ? "river" : "seagoing"}`;
        this.shipDraftDepth.textContent = `${ship.draftMeters.toFixed(1)}m / ${ship.waterDepth.toFixed(1)}m`;
        this.shipDraftDepth.style.color = ship.waterDepth < ship.draftMeters + 1.6 ? "#e76f51" : "#6fffe9";
        const shelterPct = Math.round(ship.shelterFactor * 100);
        this.shipStability.textContent = `${Math.round(ship.stability)}% (Shlt ${shelterPct}%)`;
        this.shipStability.style.color = ship.stability < 45 ? "#e76f51" : "#ffffff";
        const orderText = {
          shelter: "Leeward Shelter",
          anchor: "Heavy Anchor",
          channel: "Deep Channel"
        };
        this.shipOrderReadout.textContent = orderText[ship.order];
        this.orderShelter.classList.toggle("active", ship.order === "shelter");
        this.orderAnchor.classList.toggle("active", ship.order === "anchor");
        this.orderChannel.classList.toggle("active", ship.order === "channel");
      }
      this.scopeSelected.classList.toggle("active", snap.orderScope === "selected");
      this.scopeClass.classList.toggle("active", snap.orderScope === "class");
      this.scopeAll.classList.toggle("active", snap.orderScope === "all");
      this.btnCalibrateBaro.textContent = snap.barometerNeedsCalibration ? "Calibrate Barometer!" : "Barometer: Synced";
      this.btnCalibrateBaro.classList.toggle("needs-action", snap.barometerNeedsCalibration);
      this.btnCalibrateBaro.classList.toggle("active", !snap.barometerNeedsCalibration);
      this.btnToggleCurrents.textContent = snap.currentsOverlayOn ? "Currents: ON" : "Currents: OFF";
      this.btnToggleCurrents.classList.toggle("active", snap.currentsOverlayOn);
      this.btnAlignCompass.textContent = snap.compassNeedsAlignment ? `Align Compass (${snap.compassErrorDeg > 0 ? "+" : ""}${snap.compassErrorDeg}\xB0)` : "Compass: True N";
      this.btnAlignCompass.classList.toggle("needs-action", snap.compassNeedsAlignment);
      this.btnAlignCompass.classList.toggle("active", !snap.compassNeedsAlignment);
      if (snap.tutorialActive && snap.tutorialStep < TUTORIAL_STEPS.length) {
        const step = TUTORIAL_STEPS[snap.tutorialStep];
        this.tutStepBadge.textContent = `Step ${snap.tutorialStep + 1} of ${TUTORIAL_STEPS.length}`;
        this.tutTitle.textContent = step.title;
        this.tutBody.textContent = step.body;
        this.tutHint.textContent = step.hint;
        this.btnTutNext.textContent = step.actionLabel;
        this.tutorialBox.classList.remove("hidden");
      } else {
        this.tutorialBox.classList.add("hidden");
      }
      if (!snap.activeConcept) {
        this.conceptModal.classList.add("hidden");
      }
    }
  };

  // src/main.ts
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const sim = new FleetSimulation();
    const sound = new SoundManager();
    sound.preload().catch(() => {
    });
    const mapScene = new MapScene();
    mapScene.bindSimulation(sim);
    const hud = new HudController(sim, sound);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#0b132b",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const buildState = () => {
      const snap = sim.getSnapshot();
      const sel = sim.ships.find((s) => s.id === snap.selectedShipId) ?? sim.ships[0];
      return {
        screen: snap.screen,
        score: snap.score,
        lives: snap.shipsAfloat,
        phase: snap.phaseIndex + 1,
        shipsAfloat: snap.shipsAfloat,
        forecastAccuracy: snap.forecastAccuracy,
        paused: snap.paused,
        player: {
          x: sel ? Math.round(sel.x) : 0,
          y: sel ? Math.round(sel.y) : 0,
          selectedShipId: snap.selectedShipId
        }
      };
    };
    window.game = {
      get state() {
        return buildState();
      },
      sim(seconds) {
        if (sim.screen === "title") {
          sim.startRun(true);
        } else if (sim.tutorialActive) {
          sim.skipTutorial();
        }
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          if (sim.activeConcept) {
            sim.dismissConcept();
          }
          sim.step(dt, true);
        }
        hud.render(sim.getSnapshot());
      },
      pause() {
        sim.setSpeed(0);
      },
      resume() {
        sim.setSpeed(sim.speedMultiplier || 1);
      },
      start(skipTutorial = false) {
        sound.unlockAndStartBgm();
        sim.startRun(skipTutorial);
      },
      restart() {
        sim.startRun(true);
      },
      issueOrder(order, scope) {
        sim.issueOrder(order, scope);
      },
      calibrateBarometer() {
        sim.calibrateBarometer();
      },
      alignCompass() {
        sim.alignCompass();
      },
      toggleCurrents() {
        sim.toggleCurrentsOverlay();
      }
    };
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVlDQTFKNC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NvdW5kTWFuYWdlci50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL2NvbmNlcHRzLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uL21hcE1vZGVsLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbXVsYXRpb24vZmxlZXRTaW0udHMiLCAiLi4vc3JjL3VpL2h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8vc291bmRNYW5hZ2VyJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgRmxlZXRTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uL2ZsZWV0U2ltJztcbmltcG9ydCB7IE9yZGVyU2NvcGUsIFNoaXBPcmRlciB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvaHVkQ29udHJvbGxlcic7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gRW5zdXJlIG9mZmxpbmUgQGZvbnQtZmFjZSB0eXBvZ3JhcGh5IGlzIGxvYWRlZCBiZWZvcmUgY2FudmFzIHRleHQgcmVuZGVyc1xuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBwcm9jZWVkXG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgRmxlZXRTaW11bGF0aW9uKCk7XG4gIGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kTWFuYWdlcigpO1xuICBzb3VuZC5wcmVsb2FkKCkuY2F0Y2goKCkgPT4ge30pO1xuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLmJpbmRTaW11bGF0aW9uKHNpbSk7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBzb3VuZCk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwYjEzMmInLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHRcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInXG4gICAgfSxcbiAgICBzY2VuZTogW21hcFNjZW5lXVxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGRlYnVnZ2luZ1xuICBjb25zdCBidWlsZFN0YXRlID0gKCkgPT4ge1xuICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBzZWwgPSBzaW0uc2hpcHMuZmluZCgocykgPT4gcy5pZCA9PT0gc25hcC5zZWxlY3RlZFNoaXBJZCkgPz8gc2ltLnNoaXBzWzBdO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHNuYXAuc2NyZWVuLFxuICAgICAgc2NvcmU6IHNuYXAuc2NvcmUsXG4gICAgICBsaXZlczogc25hcC5zaGlwc0FmbG9hdCxcbiAgICAgIHBoYXNlOiBzbmFwLnBoYXNlSW5kZXggKyAxLFxuICAgICAgc2hpcHNBZmxvYXQ6IHNuYXAuc2hpcHNBZmxvYXQsXG4gICAgICBmb3JlY2FzdEFjY3VyYWN5OiBzbmFwLmZvcmVjYXN0QWNjdXJhY3ksXG4gICAgICBwYXVzZWQ6IHNuYXAucGF1c2VkLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IHNlbCA/IE1hdGgucm91bmQoc2VsLngpIDogMCxcbiAgICAgICAgeTogc2VsID8gTWF0aC5yb3VuZChzZWwueSkgOiAwLFxuICAgICAgICBzZWxlY3RlZFNoaXBJZDogc25hcC5zZWxlY3RlZFNoaXBJZFxuICAgICAgfVxuICAgIH07XG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIGJ1aWxkU3RhdGUoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGlmIChzaW0uc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIHNpbS5zdGFydFJ1bih0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAoc2ltLnR1dG9yaWFsQWN0aXZlKSB7XG4gICAgICAgIHNpbS5za2lwVHV0b3JpYWwoKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBpZiAoc2ltLmFjdGl2ZUNvbmNlcHQpIHtcbiAgICAgICAgICBzaW0uZGlzbWlzc0NvbmNlcHQoKTtcbiAgICAgICAgfVxuICAgICAgICBzaW0uc3RlcChkdCwgdHJ1ZSk7XG4gICAgICB9XG4gICAgICBodWQucmVuZGVyKHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFNwZWVkKDApO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFNwZWVkKHNpbS5zcGVlZE11bHRpcGxpZXIgfHwgMSk7XG4gICAgfSxcbiAgICBzdGFydChza2lwVHV0b3JpYWwgPSBmYWxzZSkge1xuICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5zdGFydFJ1bihza2lwVHV0b3JpYWwpO1xuICAgIH0sXG4gICAgcmVzdGFydCgpIHtcbiAgICAgIHNpbS5zdGFydFJ1bih0cnVlKTtcbiAgICB9LFxuICAgIGlzc3VlT3JkZXIob3JkZXI6IFNoaXBPcmRlciwgc2NvcGU/OiBPcmRlclNjb3BlKSB7XG4gICAgICBzaW0uaXNzdWVPcmRlcihvcmRlciwgc2NvcGUpO1xuICAgIH0sXG4gICAgY2FsaWJyYXRlQmFyb21ldGVyKCkge1xuICAgICAgc2ltLmNhbGlicmF0ZUJhcm9tZXRlcigpO1xuICAgIH0sXG4gICAgYWxpZ25Db21wYXNzKCkge1xuICAgICAgc2ltLmFsaWduQ29tcGFzcygpO1xuICAgIH0sXG4gICAgdG9nZ2xlQ3VycmVudHMoKSB7XG4gICAgICBzaW0udG9nZ2xlQ3VycmVudHNPdmVybGF5KCk7XG4gICAgfVxuICB9O1xufVxuXG5ib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8gfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kTWFuYWdlciB7XG4gIHByaXZhdGUgYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICBtdXRlU3RvcmFnZUtleTogJ3Rha2FzaGltYV8xMjgxX211dGVkJyxcbiAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDgwXG4gIH0pO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby90eXBob29uX2FtYmllbnQubXAzJyxcbiAgICAgIHVpX2NsaWNrOiAnYXNzZXRzL2F1ZGlvL3VpX2NsaWNrLndhdicsXG4gICAgICB3YXJuaW5nX2JlbGw6ICdhc3NldHMvYXVkaW8vd2FybmluZ19iZWxsLndhdicsXG4gICAgICBjYWxpYnJhdGU6ICdhc3NldHMvYXVkaW8vY2FsaWJyYXRlLndhdicsXG4gICAgICB3aW5kX2d1c3Q6ICdhc3NldHMvYXVkaW8vd2luZF9ndXN0LndhdicsXG4gICAgICBzaG9hbF9jcnVuY2g6ICdhc3NldHMvYXVkaW8vc2hvYWxfY3J1bmNoLndhdicsXG4gICAgICBjYXBzaXplX3NwbGFzaDogJ2Fzc2V0cy9hdWRpby9jYXBzaXplX3NwbGFzaC53YXYnLFxuICAgICAgcG9wdXBfY2hpbWU6ICdhc3NldHMvYXVkaW8vcG9wdXBfY2hpbWUud2F2J1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVNmeChrZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXkpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBXT1JMRF9IRUlHSFQsIFdPUkxEX1dJRFRIIH0gZnJvbSAnLi4vZGF0YS9jb25jZXB0cyc7XG5pbXBvcnQgeyBGbGVldFNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uL2ZsZWV0U2ltJztcbmltcG9ydCB7XG4gIGdldEN1cnJlbnRWZWN0b3IsXG4gIGdldFR5cGhvb25FeWVQb3NpdGlvbixcbiAgZ2V0V2F0ZXJEZXB0aCxcbiAgZ2V0V2luZFZlY3RvcixcbiAgSVNMQU5EX0NFTlRFUixcbiAgSVNMQU5EX0RJU1BMQVlfU0laRSxcbiAgU0hPQUxfWk9ORVNcbn0gZnJvbSAnLi4vc2ltdWxhdGlvbi9tYXBNb2RlbCc7XG5pbXBvcnQgeyBTaGlwRW50aXR5IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgU2hpcFZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJhckJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBiYXJGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHdhcm5MYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogRmxlZXRTaW11bGF0aW9uO1xuICBwcml2YXRlIHdlYXRoZXJHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB2ZWN0b3JHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjbG91ZEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGNvbXBhc3NTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgaXNvYmFyTGFiZWxzOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dFtdID0gW107XG4gIHByaXZhdGUgc2hpcFZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgU2hpcFZpc3VhbD4oKTtcbiAgcHJpdmF0ZSB2aXN1YWxUaW1lID0gMDtcbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uUmVhZHlDYWxsYmFjaz86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZFNpbXVsYXRpb24oc2ltOiBGbGVldFNpbXVsYXRpb24sIG9uUmVhZHk/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5vblJlYWR5Q2FsbGJhY2sgPSBvblJlYWR5O1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyaXZlcl9jcmFmdCcsICdhc3NldHMvc3ByaXRlcy9yaXZlcl9jcmFmdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NlYWdvaW5nX3NoaXAnLCAnYXNzZXRzL3Nwcml0ZXMvc2VhZ29pbmdfc2hpcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Rha2FzaGltYV9pc2xhbmQnLCAnYXNzZXRzL3Nwcml0ZXMvdGFrYXNoaW1hX2lzbGFuZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvbXBhc3Nfcm9zZScsICdhc3NldHMvc3ByaXRlcy9jb21wYXNzX3Jvc2UucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMudmlzdWFsVGltZSA9IDA7XG4gICAgdGhpcy5zaGlwVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuaXNvYmFyTGFiZWxzID0gW107XG5cbiAgICAvLyAxLiBCdWlsZCBjYWNoZWQgYmF0aHltZXRyeSAmIGNvYXN0YWwgc2hvYWwgY2hhcnQgdGV4dHVyZSBvbmNlXG4gICAgdGhpcy5lbnN1cmVDaGFydFRleHR1cmUoKTtcbiAgICB0aGlzLmFkZC5pbWFnZShXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCAvIDIsICdjaGFydF9iZycpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gRHluYW1pYyB3ZWF0aGVyICYgc2hlbHRlciBvdmVybGF5c1xuICAgIHRoaXMud2VhdGhlckdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIC8vIDMuIFRha2FzaGltYSBJc2xhbmQgc3ByaXRlIHBvc2l0aW9uZWQgb3ZlciBpdHMgYmF0aHltZXRyeSBzaGVsZlxuICAgIHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoSVNMQU5EX0NFTlRFUi54LCBJU0xBTkRfQ0VOVEVSLnksICd0YWthc2hpbWFfaXNsYW5kJylcbiAgICAgIC5zZXREaXNwbGF5U2l6ZShJU0xBTkRfRElTUExBWV9TSVpFLCBJU0xBTkRfRElTUExBWV9TSVpFKVxuICAgICAgLnNldERlcHRoKDQpO1xuXG4gICAgLy8gTWFwIGxhbmRtYXJrIGxhYmVsc1xuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dChJU0xBTkRfQ0VOVEVSLnggLSAxNiwgSVNMQU5EX0NFTlRFUi55ICsgMTgsICdUQUtBU0hJTUFcXG5JU0xBTkQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZWRmNmY5JyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICBzdHJva2U6ICcjMDcxMDIyJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0XG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNSk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoNTg4LCAzMDgsICdMRUVXQVJEXFxuU0hFTFRFUiBDT1ZFXFxuKDUtN20pJywge1xuICAgICAgICBmb250RmFtaWx5OiAnQ2hha3JhUGV0Y2gsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjNmZmZmU5JyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICBzdHJva2U6ICcjMDcxMDIyJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNSk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoNzkwLCAxNjUsICdERUVQIENIQU5ORUxcXG4oMTQtMjBtKScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0NoYWtyYVBldGNoLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzhlY2FlNicsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgc3Ryb2tlOiAnIzA3MTAyMicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogM1xuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDUpO1xuXG4gICAgdGhpcy5hZGRcbiAgICAgIC50ZXh0KDExMzAsIDUyMCwgJ0tZVVNIVVxcbkNPQVNUJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2Q4ZTJkYycsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgc3Ryb2tlOiAnIzA3MTAyMicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDUpO1xuXG4gICAgZm9yIChjb25zdCBzIG9mIFNIT0FMX1pPTkVTKSB7XG4gICAgICB0aGlzLmFkZFxuICAgICAgICAudGV4dChzLngsIHMueSwgcy5sYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgICBjb2xvcjogJyNmNGEyNjEnLFxuICAgICAgICAgIHN0cm9rZTogJyMwNzEwMjInLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogM1xuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDUpO1xuICAgIH1cblxuICAgIC8vIDQuIFdpbmQgdmVjdG9ycywgY3VycmVudCBzdHJlYW1saW5lcywgYW5kIHNoaXAgZHJpZnQgdmVjdG9yc1xuICAgIHRoaXMudmVjdG9yR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDYpO1xuXG4gICAgLy8gNS4gU2hpcCBzcHJpdGVzXG4gICAgdGhpcy5jcmVhdGVTaGlwVmlzdWFscygpO1xuXG4gICAgLy8gNi4gU3Rvcm0gY2xvdWQgb2JzY3VyYXRpb24gbGF5ZXIgKFBoYXNlIDMpXG4gICAgdGhpcy5jbG91ZEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxMik7XG5cbiAgICAvLyA3LiBJc29iYXIgaFBhIGxhYmVscyBwb29sXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzdlZjJlZicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxMSwgMTksIDQzLCAwLjcyKScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAyIH1cbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMyk7XG4gICAgICB0aGlzLmlzb2JhckxhYmVscy5wdXNoKHR4dCk7XG4gICAgfVxuXG4gICAgLy8gOC4gTmF1dGljYWwgQ29tcGFzcyBSb3NlIGluIHRvcC1yaWdodCBjaGFydCBjb3JuZXIgKHJvdGF0ZXMgd2hlbiBtYWduZXRpYyBkcmlmdCBvY2N1cnMpXG4gICAgdGhpcy5jb21wYXNzU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShXT1JMRF9XSURUSCAtIDg2LCAxMTgsICdjb21wYXNzX3Jvc2UnKVxuICAgICAgLnNldERpc3BsYXlTaXplKDk2LCA5NilcbiAgICAgIC5zZXRBbHBoYSgwLjkpXG4gICAgICAuc2V0RGVwdGgoMTQpO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgbGF5b3V0XG4gICAgdGhpcy5sYXlvdXRDYW1lcmEodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRDYW1lcmEoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMub25SZWFkeUNhbGxiYWNrPy4oKTtcbiAgfVxuXG4gIHByaXZhdGUgZW5zdXJlQ2hhcnRUZXh0dXJlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnRleHR1cmVzLmV4aXN0cygnY2hhcnRfYmcnKSkgcmV0dXJuO1xuXG4gICAgY29uc3QgY2FudmFzVGV4ID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ2NoYXJ0X2JnJywgV09STERfV0lEVEgsIFdPUkxEX0hFSUdIVCk7XG4gICAgaWYgKCFjYW52YXNUZXgpIHJldHVybjtcbiAgICBjb25zdCBjdHggPSBjYW52YXNUZXguZ2V0Q29udGV4dCgpO1xuXG4gICAgLy8gRGVlcCBpbmRpZ28gb2NlYW4gZ3JhZGllbnRcbiAgICBjb25zdCBiZ0dyYWQgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQoMCwgMCwgV09STERfV0lEVEgsIFdPUkxEX0hFSUdIVCk7XG4gICAgYmdHcmFkLmFkZENvbG9yU3RvcCgwLCAnIzA5MTEyNicpO1xuICAgIGJnR3JhZC5hZGRDb2xvclN0b3AoMC41LCAnIzBmMWMzYScpO1xuICAgIGJnR3JhZC5hZGRDb2xvclN0b3AoMSwgJyMxNjI4NDknKTtcbiAgICBjdHguZmlsbFN0eWxlID0gYmdHcmFkO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCBXT1JMRF9XSURUSCwgV09STERfSEVJR0hUKTtcblxuICAgIC8vIEJhdGh5bWV0cnkgZGVwdGggY29udG91cnMgKHNtb290aCA0cHggc2FtcGxpbmcgZm9yIGNyaXNwIG5hdXRpY2FsIGNoYXJ0IGFlc3RoZXRpYylcbiAgICBjb25zdCBzdGVwID0gNDtcbiAgICBmb3IgKGxldCB5ID0gMDsgeSA8IFdPUkxEX0hFSUdIVDsgeSArPSBzdGVwKSB7XG4gICAgICBmb3IgKGxldCB4ID0gMDsgeCA8IFdPUkxEX1dJRFRIOyB4ICs9IHN0ZXApIHtcbiAgICAgICAgY29uc3QgZCA9IGdldFdhdGVyRGVwdGgoeCArIHN0ZXAgKiAwLjUsIHkgKyBzdGVwICogMC41KTtcbiAgICAgICAgaWYgKGQgPD0gMC4xKSBjb250aW51ZTtcbiAgICAgICAgaWYgKGQgPCA0LjUpIHtcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjQ0LCAxNjIsIDk3LCAwLjE4KSc7XG4gICAgICAgICAgY3R4LmZpbGxSZWN0KHgsIHksIHN0ZXAsIHN0ZXApO1xuICAgICAgICB9IGVsc2UgaWYgKGQgPCA3LjUpIHtcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoOTEsIDE5MiwgMTkwLCAwLjE1KSc7XG4gICAgICAgICAgY3R4LmZpbGxSZWN0KHgsIHksIHN0ZXAsIHN0ZXApO1xuICAgICAgICB9IGVsc2UgaWYgKGQgPCAxMS41KSB7XG4gICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDU4LCA4MCwgMTA3LCAwLjE0KSc7XG4gICAgICAgICAgY3R4LmZpbGxSZWN0KHgsIHksIHN0ZXAsIHN0ZXApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRHJhdyBjcmlzcCBkYXNoZWQgc2hvYWwgY29udG91ciByaW5ncyBhcm91bmQgbmFtZWQgc2hvYWxzXG4gICAgZm9yIChjb25zdCBzIG9mIFNIT0FMX1pPTkVTKSB7XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmVsbGlwc2Uocy54LCBzLnksIHMucngsIHMucnksIDAsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDI0NCwgMTYyLCA5NywgMC41OCknO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuNjtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNiwgNV0pO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguZWxsaXBzZShzLngsIHMueSwgcy5yeCAqIDAuNjIsIHMucnkgKiAwLjYyLCAwLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgyMzEsIDExMSwgODEsIDAuNTUpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAxLjI7XG4gICAgICBjdHguc2V0TGluZURhc2goWzMsIDRdKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgLy8gS3l1c2h1IG1haW5sYW5kIGNvYXN0bGluZSBwb2x5Z29uIG9uIGZhciBlYXN0L3NvdXRoZWFzdFxuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oMTExMCwgMCk7XG4gICAgY3R4LmxpbmVUbyhXT1JMRF9XSURUSCwgMCk7XG4gICAgY3R4LmxpbmVUbyhXT1JMRF9XSURUSCwgV09STERfSEVJR0hUKTtcbiAgICBjdHgubGluZVRvKDk0MCwgV09STERfSEVJR0hUKTtcbiAgICBjdHgucXVhZHJhdGljQ3VydmVUbygxMDEwLCA1ODAsIDEwNDUsIDQyMCk7XG4gICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oMTA4MCwgMjYwLCAxMDk4LCAxMjApO1xuICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyMxYjJkNDInO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyM1YmMwYmUnO1xuICAgIGN0eC5saW5lV2lkdGggPSAyLjU7XG4gICAgY3R4LnN0cm9rZSgpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAvLyBOYXV0aWNhbCBjaGFydCBsYXRpdHVkZS9sb25naXR1ZGUgZ3JhdGljdWxlIGxpbmVzXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxMjYsIDI0MiwgMjM5LCAwLjA4KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgZm9yIChsZXQgeCA9IDEwMDsgeCA8IFdPUkxEX1dJRFRIOyB4ICs9IDEwMCkge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyh4LCAwKTtcbiAgICAgIGN0eC5saW5lVG8oeCwgV09STERfSEVJR0hUKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG4gICAgZm9yIChsZXQgeSA9IDEwMDsgeSA8IFdPUkxEX0hFSUdIVDsgeSArPSAxMDApIHtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oMCwgeSk7XG4gICAgICBjdHgubGluZVRvKFdPUkxEX1dJRFRILCB5KTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcblxuICAgIGNhbnZhc1RleC5yZWZyZXNoKCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVNoaXBWaXN1YWxzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3Qgc2hpcCBvZiB0aGlzLnNpbS5zaGlwcykge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHNoaXAueCwgc2hpcC55KS5zZXREZXB0aCg5KTtcblxuICAgICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyNiwgMHg2ZmZmZTksIDAuMDgpLnNldFN0cm9rZVN0eWxlKDIsIDB4NmZmZmU5LCAwLjkpO1xuICAgICAgcmluZy5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgICAgY29uc3QgdGV4S2V5ID0gc2hpcC5odWxsVHlwZSA9PT0gJ3JpdmVyX2NyYWZ0JyA/ICdyaXZlcl9jcmFmdCcgOiAnc2VhZ29pbmdfc2hpcCc7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCB0ZXhLZXkpO1xuICAgICAgLy8gRGlzdGluY3Qgc2lsaG91ZXR0ZSBwcm9wb3J0aW9uczogcml2ZXIgY3JhZnQgd2lkZXIsIHNlYWdvaW5nIHNoaXAgc2xlZWtlclxuICAgICAgaWYgKHNoaXAuaHVsbFR5cGUgPT09ICdyaXZlcl9jcmFmdCcpIHtcbiAgICAgICAgc3ByaXRlLnNldERpc3BsYXlTaXplKDQ0LCA0NCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzcHJpdGUuc2V0RGlzcGxheVNpemUoNTAsIDI2KTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYmFyQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgLTI0LCAzNCwgNSwgMHgwNzEwMjIsIDAuODUpO1xuICAgICAgY29uc3QgYmFyRmlsbCA9IHRoaXMuYWRkLnJlY3RhbmdsZSgtMTYsIC0yNCwgMzIsIDMsIDB4NmZmZmU5LCAxKS5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgICAgY29uc3Qgc2hvcnRUYWcgPSBzaGlwLmh1bGxUeXBlID09PSAncml2ZXJfY3JhZnQnID8gYFIke3NoaXAuaWQuc2xpY2UoLTEpfWAgOiBgUyR7c2hpcC5pZC5zbGljZSgtMSl9YDtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMjIsIHNob3J0VGFnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICAgIGNvbG9yOiBzaGlwLmh1bGxUeXBlID09PSAncml2ZXJfY3JhZnQnID8gJyNmNGEyNjEnIDogJyM3ZWYyZWYnLFxuICAgICAgICAgIHN0cm9rZTogJyMwNzEwMjInLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogM1xuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IHdhcm5MYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIC0zNSwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnQ2hha3JhUGV0Y2gsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZkNmNjJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDIzMSwgMTExLCA4MSwgMC44OCknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9XG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW3JpbmcsIHNwcml0ZSwgYmFyQmcsIGJhckZpbGwsIGxhYmVsLCB3YXJuTGFiZWxdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTaXplKDQ4LCA0OCk7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0U2hpcChzaGlwLmlkKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLnNoaXBWaXN1YWxzLnNldChzaGlwLmlkLCB7XG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICByaW5nLFxuICAgICAgICBiYXJCZyxcbiAgICAgICAgYmFyRmlsbCxcbiAgICAgICAgbGFiZWwsXG4gICAgICAgIHdhcm5MYWJlbFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGxheW91dENhbWVyYSh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzPy5tYWluO1xuICAgIGlmICghY2FtIHx8IHZpZXdXIDw9IDAgfHwgdmlld0ggPD0gMCkgcmV0dXJuO1xuXG4gICAgLy8gUmVzZXJ2ZSBicmVhdGhpbmcgcm9vbSBmb3IgdG9wIHRlbGVtZXRyeSBiYXIgYW5kIGJvdHRvbSBjb21tYW5kIGRvY2tcbiAgICBjb25zdCBpc1BvcnRyYWl0ID0gdmlld0ggPiB2aWV3VztcbiAgICBjb25zdCB1c2FibGVIID0gTWF0aC5tYXgoMjIwLCB2aWV3SCAtIChpc1BvcnRyYWl0ID8gMjUwIDogMTcwKSk7XG4gICAgY29uc3QgdXNhYmxlVyA9IE1hdGgubWF4KDI2MCwgdmlld1cgLSAxNik7XG5cbiAgICBjb25zdCB6b29tWCA9IHVzYWJsZVcgLyBXT1JMRF9XSURUSDtcbiAgICBjb25zdCB6b29tWSA9IHVzYWJsZUggLyBXT1JMRF9IRUlHSFQ7XG4gICAgY29uc3Qgem9vbSA9IE1hdGgubWF4KDAuMzIsIE1hdGgubWluKHpvb21YLCB6b29tWSwgMS4zNSkpO1xuXG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgLy8gU2hpZnQgY2FtZXJhIGNlbnRlciBzbGlnaHRseSBkb3dud2FyZCBpbiB3b3JsZCBjb29yZHMgc28gdGhlIG1hcCBzaXRzIG5pY2VseSBhYm92ZSB0aGUgYm90dG9tIEhVRFxuICAgIGNvbnN0IHZlcnRpY2FsT2Zmc2V0ID0gaXNQb3J0cmFpdCA/IDY1IDogMzQ7XG4gICAgY2FtLmNlbnRlck9uKFdPUkxEX1dJRFRIICogMC41LCBXT1JMRF9IRUlHSFQgKiAwLjUgKyB2ZXJ0aWNhbE9mZnNldCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhTXM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgZGVsdGFNcyAvIDEwMDApO1xuICAgIHRoaXMudmlzdWFsVGltZSArPSBkdDtcblxuICAgIC8vIFN0ZXAgc2ltdWxhdGlvbiAod2hlbiBwbGF5aW5nIGFuZCB1bnBhdXNlZClcbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIC8vIFJlbmRlciBsaXZlIG1ldGVvcm9sb2dpY2FsIGxheWVycyAmIHNoaXAgc3RhdGVcbiAgICB0aGlzLmRyYXdXZWF0aGVyTGF5ZXJzKCk7XG4gICAgdGhpcy51cGRhdGVTaGlwVmlzdWFscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3V2VhdGhlckxheWVycygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy53ZWF0aGVyR3JhcGhpY3M7XG4gICAgY29uc3QgdmcgPSB0aGlzLnZlY3RvckdyYXBoaWNzO1xuICAgIGNvbnN0IGNnID0gdGhpcy5jbG91ZEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcbiAgICB2Zy5jbGVhcigpO1xuICAgIGNnLmNsZWFyKCk7XG5cbiAgICBjb25zdCBwcm9ncmVzczAxID0gdGhpcy5zaW0udGltZSAvIHRoaXMuc2ltLmR1cmF0aW9uO1xuICAgIGNvbnN0IGV5ZSA9IGdldFR5cGhvb25FeWVQb3NpdGlvbihwcm9ncmVzczAxKTtcbiAgICBjb25zdCBjZW50cmFsUCA9IHRoaXMuc2ltLmdldEludGVycG9sYXRlZFByZXNzdXJlKCk7XG4gICAgY29uc3Qgd2luZEtub3RzID0gdGhpcy5zaW0uZ2V0SW50ZXJwb2xhdGVkV2luZEtub3RzKCk7XG4gICAgY29uc3QgY3VycmVudFN0cmVuZ3RoID0gdGhpcy5zaW0uZ2V0SW50ZXJwb2xhdGVkQ3VycmVudFN0cmVuZ3RoKCk7XG5cbiAgICAvLyAxLiBMZWV3YXJkIFNoZWx0ZXIgQ29uZSBiZWhpbmQgVGFrYXNoaW1hIElzbGFuZFxuICAgIGNvbnN0IHNhbXBsZVdpbmQgPSBnZXRXaW5kVmVjdG9yKElTTEFORF9DRU5URVIueCwgSVNMQU5EX0NFTlRFUi55LCBleWUueCwgZXllLnksIHdpbmRLbm90cyk7XG4gICAgY29uc3QgbGVlQW5nbGUgPSBzYW1wbGVXaW5kLmFuZ2xlO1xuICAgIGcuZmlsbFN0eWxlKDB4NmZmZmU5LCAwLjExKTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKElTTEFORF9DRU5URVIueCArIE1hdGguY29zKGxlZUFuZ2xlIC0gMC45KSAqIDc1LCBJU0xBTkRfQ0VOVEVSLnkgKyBNYXRoLnNpbihsZWVBbmdsZSAtIDAuOSkgKiA3NSk7XG4gICAgZy5saW5lVG8oSVNMQU5EX0NFTlRFUi54ICsgTWF0aC5jb3MobGVlQW5nbGUgLSAwLjM0KSAqIDI0MCwgSVNMQU5EX0NFTlRFUi55ICsgTWF0aC5zaW4obGVlQW5nbGUgLSAwLjM0KSAqIDI0MCk7XG4gICAgZy5saW5lVG8oSVNMQU5EX0NFTlRFUi54ICsgTWF0aC5jb3MobGVlQW5nbGUgKyAwLjM0KSAqIDI0MCwgSVNMQU5EX0NFTlRFUi55ICsgTWF0aC5zaW4obGVlQW5nbGUgKyAwLjM0KSAqIDI0MCk7XG4gICAgZy5saW5lVG8oSVNMQU5EX0NFTlRFUi54ICsgTWF0aC5jb3MobGVlQW5nbGUgKyAwLjkpICogNzUsIElTTEFORF9DRU5URVIueSArIE1hdGguc2luKGxlZUFuZ2xlICsgMC45KSAqIDc1KTtcbiAgICBnLmNsb3NlUGF0aCgpO1xuICAgIGcuZmlsbFBhdGgoKTtcblxuICAgIC8vIDIuIEdsb3dpbmcgSXNvYmFyIFJpbmdzIGFyb3VuZCB0aGUgYXBwcm9hY2hpbmcgdHlwaG9vbiBleWVcbiAgICBjb25zdCByaW5nQ291bnQgPSA2O1xuICAgIGNvbnN0IHNwYWNpbmcgPSBNYXRoLm1heCg5MiwgMTY1IC0gcHJvZ3Jlc3MwMSAqIDU1KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJpbmdDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCByID0gODUgKyBpICogc3BhY2luZyArIE1hdGguc2luKHRoaXMudmlzdWFsVGltZSAqIDEuNCAtIGkpICogNDtcbiAgICAgIGNvbnN0IHJpbmdQcmVzc3VyZSA9IE1hdGgucm91bmQoY2VudHJhbFAgKyBpICogNyArIHRoaXMuc2ltLmJhcm9tZXRlckRyaWZ0SHBhKTtcbiAgICAgIGNvbnN0IGlzVGlnaHQgPSBpIDw9IDIgJiYgcHJvZ3Jlc3MwMSA+IDAuMzU7XG4gICAgICBjb25zdCBjb2xvciA9IGlzVGlnaHQgPyAweGY0YTI2MSA6IDB4NWJjMGJlO1xuICAgICAgY29uc3QgYWxwaGEgPSBpc1RpZ2h0ID8gMC41OCA6IDAuMzY7XG5cbiAgICAgIGcubGluZVN0eWxlKGlzVGlnaHQgPyAyLjIgOiAxLjUsIGNvbG9yLCBhbHBoYSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZShleWUueCwgZXllLnksIHIpO1xuXG4gICAgICAvLyBQb3NpdGlvbiBoUGEgbGFiZWwgYWxvbmcgdGhlIG5vcnRoZWFzdCBhcmMgb2YgZWFjaCBpc29iYXJcbiAgICAgIGNvbnN0IGxibCA9IHRoaXMuaXNvYmFyTGFiZWxzW2ldO1xuICAgICAgaWYgKGxibCkge1xuICAgICAgICBjb25zdCBseCA9IGV5ZS54ICsgTWF0aC5jb3MoLTAuNzIpICogcjtcbiAgICAgICAgY29uc3QgbHkgPSBleWUueSArIE1hdGguc2luKC0wLjcyKSAqIHI7XG4gICAgICAgIGNvbnN0IHZpc2libGUgPSBseCA+IDU1ICYmIGx4IDwgV09STERfV0lEVEggLSA5MCAmJiBseSA+IDQ1ICYmIGx5IDwgV09STERfSEVJR0hUIC0gNDU7XG4gICAgICAgIGxibC5zZXRWaXNpYmxlKHZpc2libGUpO1xuICAgICAgICBpZiAodmlzaWJsZSkge1xuICAgICAgICAgIGxibC5zZXRQb3NpdGlvbihseCwgbHkpO1xuICAgICAgICAgIGxibC5zZXRUZXh0KGAke3JpbmdQcmVzc3VyZX0gaFBhYCk7XG4gICAgICAgICAgbGJsLnNldENvbG9yKGlzVGlnaHQgPyAnI2Y0YTI2MScgOiAnIzdlZjJlZicpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gQW5pbWF0ZWQgV2luZC1TcGVlZCBWZWN0b3IgQXJyb3dzIGFjcm9zcyBjaGFydCBncmlkXG4gICAgY29uc3QgY29tcGFzc1JhZCA9ICh0aGlzLnNpbS5jb21wYXNzRXJyb3JEZWcgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICBjb25zdCBhbmltUGhhc2UgPSAodGhpcy52aXN1YWxUaW1lICogMS44KSAlIDE7XG4gICAgZm9yIChsZXQgZ3ggPSA5MDsgZ3ggPD0gV09STERfV0lEVEggLSAxMzA7IGd4ICs9IDExMCkge1xuICAgICAgZm9yIChsZXQgZ3kgPSA4NTsgZ3kgPD0gV09STERfSEVJR0hUIC0gNzU7IGd5ICs9IDk1KSB7XG4gICAgICAgIGNvbnN0IHcgPSBnZXRXaW5kVmVjdG9yKGd4LCBneSwgZXllLngsIGV5ZS55LCB3aW5kS25vdHMpO1xuICAgICAgICBjb25zdCBkaXNwbGF5QW5nbGUgPSB3LmFuZ2xlICsgY29tcGFzc1JhZCAqIDAuNjU7XG4gICAgICAgIGNvbnN0IGxlbiA9IE1hdGgubWF4KDEwLCBNYXRoLm1pbigzOCwgdy5zcGVlZEtub3RzICogMC4zOCkpO1xuXG4gICAgICAgIGNvbnN0IGNvbG9yID1cbiAgICAgICAgICB3LnNwZWVkS25vdHMgPiA2OCA/IDB4ZTc2ZjUxIDogdy5zcGVlZEtub3RzID4gNDIgPyAweGY0YTI2MSA6IDB4NWJjMGJlO1xuICAgICAgICBjb25zdCBhbHBoYSA9IHcuc2hlbHRlciA+IDAuMzUgPyAwLjMgOiAwLjcyO1xuXG4gICAgICAgIGNvbnN0IHNoaWZ0ID0gKGFuaW1QaGFzZSAtIDAuNSkgKiAxNDtcbiAgICAgICAgY29uc3Qgc3ggPSBneCArIE1hdGguY29zKGRpc3BsYXlBbmdsZSkgKiBzaGlmdDtcbiAgICAgICAgY29uc3Qgc3kgPSBneSArIE1hdGguc2luKGRpc3BsYXlBbmdsZSkgKiBzaGlmdDtcbiAgICAgICAgY29uc3QgZXggPSBzeCArIE1hdGguY29zKGRpc3BsYXlBbmdsZSkgKiBsZW47XG4gICAgICAgIGNvbnN0IGV5ID0gc3kgKyBNYXRoLnNpbihkaXNwbGF5QW5nbGUpICogbGVuO1xuXG4gICAgICAgIHZnLmxpbmVTdHlsZSgxLjgsIGNvbG9yLCBhbHBoYSk7XG4gICAgICAgIHZnLmJlZ2luUGF0aCgpO1xuICAgICAgICB2Zy5tb3ZlVG8oc3gsIHN5KTtcbiAgICAgICAgdmcubGluZVRvKGV4LCBleSk7XG4gICAgICAgIHZnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgICAvLyBBcnJvd2hlYWRcbiAgICAgICAgY29uc3QgaGVhZExlbiA9IDY7XG4gICAgICAgIHZnLmJlZ2luUGF0aCgpO1xuICAgICAgICB2Zy5tb3ZlVG8oZXgsIGV5KTtcbiAgICAgICAgdmcubGluZVRvKFxuICAgICAgICAgIGV4IC0gTWF0aC5jb3MoZGlzcGxheUFuZ2xlIC0gMC41NSkgKiBoZWFkTGVuLFxuICAgICAgICAgIGV5IC0gTWF0aC5zaW4oZGlzcGxheUFuZ2xlIC0gMC41NSkgKiBoZWFkTGVuXG4gICAgICAgICk7XG4gICAgICAgIHZnLm1vdmVUbyhleCwgZXkpO1xuICAgICAgICB2Zy5saW5lVG8oXG4gICAgICAgICAgZXggLSBNYXRoLmNvcyhkaXNwbGF5QW5nbGUgKyAwLjU1KSAqIGhlYWRMZW4sXG4gICAgICAgICAgZXkgLSBNYXRoLnNpbihkaXNwbGF5QW5nbGUgKyAwLjU1KSAqIGhlYWRMZW5cbiAgICAgICAgKTtcbiAgICAgICAgdmcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIE9jZWFuIEN1cnJlbnQgU3RyZWFtbGluZXMgKHZpc2libGUgd2hlbiB0b2dnbGVkIE9OKVxuICAgIGlmICh0aGlzLnNpbS5jdXJyZW50c092ZXJsYXlPbikge1xuICAgICAgY29uc3QgZmxvd1NoaWZ0ID0gKHRoaXMudmlzdWFsVGltZSAqIDI4KSAlIDM2O1xuICAgICAgZm9yIChsZXQgY3ggPSAxMzA7IGN4IDw9IFdPUkxEX1dJRFRIIC0gMTYwOyBjeCArPSAxMzApIHtcbiAgICAgICAgZm9yIChsZXQgY3kgPSAxMjA7IGN5IDw9IFdPUkxEX0hFSUdIVCAtIDEwMDsgY3kgKz0gMTIwKSB7XG4gICAgICAgICAgY29uc3QgY3VyID0gZ2V0Q3VycmVudFZlY3RvcihjeCwgY3ksIHRoaXMuc2ltLnRpbWUsIE1hdGgubWF4KDAuMzUsIGN1cnJlbnRTdHJlbmd0aCkpO1xuICAgICAgICAgIGNvbnN0IGNBbmdsZSA9IE1hdGguYXRhbjIoY3VyLnZ5LCBjdXIudngpO1xuICAgICAgICAgIGNvbnN0IGNMZW4gPSBNYXRoLm1pbig0NCwgMTYgKyBjdXIuc3BlZWQgKiAxLjkpO1xuICAgICAgICAgIGNvbnN0IHgwID0gY3ggKyBNYXRoLmNvcyhjQW5nbGUpICogKGZsb3dTaGlmdCAtIDE4KTtcbiAgICAgICAgICBjb25zdCB5MCA9IGN5ICsgTWF0aC5zaW4oY0FuZ2xlKSAqIChmbG93U2hpZnQgLSAxOCk7XG4gICAgICAgICAgY29uc3QgeDEgPSB4MCArIE1hdGguY29zKGNBbmdsZSkgKiBjTGVuO1xuICAgICAgICAgIGNvbnN0IHkxID0geTAgKyBNYXRoLnNpbihjQW5nbGUpICogY0xlbjtcblxuICAgICAgICAgIHZnLmxpbmVTdHlsZSgyLjQsIDB4NmZmZmU5LCAwLjU4KTtcbiAgICAgICAgICB2Zy5iZWdpblBhdGgoKTtcbiAgICAgICAgICB2Zy5tb3ZlVG8oeDAsIHkwKTtcbiAgICAgICAgICB2Zy5saW5lVG8oeDEsIHkxKTtcbiAgICAgICAgICB2Zy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgICB2Zy5maWxsU3R5bGUoMHg2ZmZmZTksIDAuNzUpO1xuICAgICAgICAgIHZnLmZpbGxDaXJjbGUoeDEsIHkxLCAyLjUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gU2hpcCBEcmlmdCBWZWN0b3JzICYgT3JkZXIgVGFyZ2V0IExpbmVzXG4gICAgZm9yIChjb25zdCBzaGlwIG9mIHRoaXMuc2ltLnNoaXBzKSB7XG4gICAgICBpZiAoc2hpcC5zdGF0dXMgIT09ICdhZmxvYXQnKSBjb250aW51ZTtcblxuICAgICAgLy8gRGFzaGVkIG9yZGVyIHBhdGggZm9yIHNlbGVjdGVkIHNoaXBcbiAgICAgIGlmIChzaGlwLmlkID09PSB0aGlzLnNpbS5zZWxlY3RlZFNoaXBJZCAmJiBzaGlwLm9yZGVyICE9PSAnYW5jaG9yJykge1xuICAgICAgICB2Zy5saW5lU3R5bGUoMS41LCAweDZmZmZlOSwgMC40NSk7XG4gICAgICAgIHZnLmJlZ2luUGF0aCgpO1xuICAgICAgICB2Zy5tb3ZlVG8oc2hpcC54LCBzaGlwLnkpO1xuICAgICAgICB2Zy5saW5lVG8oc2hpcC50YXJnZXRYLCBzaGlwLnRhcmdldFkpO1xuICAgICAgICB2Zy5zdHJva2VQYXRoKCk7XG4gICAgICAgIHZnLnN0cm9rZUNpcmNsZShzaGlwLnRhcmdldFgsIHNoaXAudGFyZ2V0WSwgNyk7XG4gICAgICB9XG5cbiAgICAgIC8vIExpdmUgZHJpZnQgdmVjdG9yIGFycm93IG9uIGV2ZXJ5IGFmbG9hdCBzaGlwXG4gICAgICBjb25zdCBkcmlmdE1hZyA9IE1hdGguaHlwb3Qoc2hpcC5kcmlmdFZ4LCBzaGlwLmRyaWZ0VnkpO1xuICAgICAgaWYgKGRyaWZ0TWFnID4gMS41KSB7XG4gICAgICAgIGNvbnN0IHRydWVBbmdsZSA9IE1hdGguYXRhbjIoc2hpcC5kcmlmdFZ5LCBzaGlwLmRyaWZ0VngpO1xuICAgICAgICBjb25zdCBzaG93bkFuZ2xlID0gdHJ1ZUFuZ2xlICsgY29tcGFzc1JhZDtcbiAgICAgICAgY29uc3QgdmVjTGVuID0gTWF0aC5taW4oNDgsIGRyaWZ0TWFnICogMS40KTtcbiAgICAgICAgY29uc3QgZXggPSBzaGlwLnggKyBNYXRoLmNvcyhzaG93bkFuZ2xlKSAqIHZlY0xlbjtcbiAgICAgICAgY29uc3QgZXkgPSBzaGlwLnkgKyBNYXRoLnNpbihzaG93bkFuZ2xlKSAqIHZlY0xlbjtcbiAgICAgICAgY29uc3QgdmVjQ29sb3IgPSB0aGlzLnNpbS5jb21wYXNzTmVlZHNBbGlnbm1lbnQgPyAweGY0YTI2MSA6IDB4N2VmMmVmO1xuXG4gICAgICAgIHZnLmxpbmVTdHlsZSgyLjIsIHZlY0NvbG9yLCAwLjg1KTtcbiAgICAgICAgdmcuYmVnaW5QYXRoKCk7XG4gICAgICAgIHZnLm1vdmVUbyhzaGlwLngsIHNoaXAueSk7XG4gICAgICAgIHZnLmxpbmVUbyhleCwgZXkpO1xuICAgICAgICB2Zy5zdHJva2VQYXRoKCk7XG4gICAgICAgIHZnLmZpbGxTdHlsZSh2ZWNDb2xvciwgMC45KTtcbiAgICAgICAgdmcuZmlsbENpcmNsZShleCwgZXksIDMpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDYuIFBoYXNlIDMgU3Rvcm0gQ2xvdWQgT2JzY3VyYXRpb24gJiBSYWluIFN0cmVha3NcbiAgICBjb25zdCBwaGFzZSA9IHRoaXMuc2ltLmdldEN1cnJlbnRQaGFzZSgpO1xuICAgIGlmIChwaGFzZS5jbG91ZE9ic2N1cmF0aW9uID4gMC4yKSB7XG4gICAgICBjb25zdCBhbHBoYSA9IChwaGFzZS5jbG91ZE9ic2N1cmF0aW9uIC0gMC4xNSkgKiAwLjI4O1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA5OyBpKyspIHtcbiAgICAgICAgY29uc3QgY3ggPSAoKGkgKiAxOTAgKyB0aGlzLnZpc3VhbFRpbWUgKiAzOCkgJSAoV09STERfV0lEVEggKyAyNDApKSAtIDEyMDtcbiAgICAgICAgY29uc3QgY3kgPSA5MCArIChpICUgNCkgKiAxODUgKyBNYXRoLnNpbih0aGlzLnZpc3VhbFRpbWUgKiAwLjYgKyBpKSAqIDI0O1xuICAgICAgICBjZy5maWxsU3R5bGUoMHgxNjI0NDIsIGFscGhhKTtcbiAgICAgICAgY2cuZmlsbEVsbGlwc2UoY3gsIGN5LCAzMTAsIDEyNSk7XG4gICAgICB9XG4gICAgICAvLyBEaWFnb25hbCBkcml2aW5nIHJhaW4gc3RyZWFrc1xuICAgICAgY2cubGluZVN0eWxlKDEuMSwgMHhhOGRhZGMsIGFscGhhICogMC45NSk7XG4gICAgICBmb3IgKGxldCByID0gMDsgciA8IDQyOyByKyspIHtcbiAgICAgICAgY29uc3QgcnggPSAoKHIgKiA3OSArIHRoaXMudmlzdWFsVGltZSAqIDI5MCkgJSBXT1JMRF9XSURUSCk7XG4gICAgICAgIGNvbnN0IHJ5ID0gKChyICogMTMxIC0gdGhpcy52aXN1YWxUaW1lICogMjEwKSAlIFdPUkxEX0hFSUdIVCArIFdPUkxEX0hFSUdIVCkgJSBXT1JMRF9IRUlHSFQ7XG4gICAgICAgIGNnLmJlZ2luUGF0aCgpO1xuICAgICAgICBjZy5tb3ZlVG8ocngsIHJ5KTtcbiAgICAgICAgY2cubGluZVRvKHJ4ICsgMTgsIHJ5IC0gMTQpO1xuICAgICAgICBjZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNy4gQ29tcGFzcyByb3NlIHZpc3VhbCBkcmlmdCBpbmRpY2F0b3JcbiAgICBpZiAodGhpcy5jb21wYXNzU3ByaXRlKSB7XG4gICAgICB0aGlzLmNvbXBhc3NTcHJpdGUuc2V0Um90YXRpb24oKHRoaXMuc2ltLmNvbXBhc3NFcnJvckRlZyAqIE1hdGguUEkpIC8gMTgwKTtcbiAgICAgIGlmICh0aGlzLnNpbS5jb21wYXNzTmVlZHNBbGlnbm1lbnQpIHtcbiAgICAgICAgdGhpcy5jb21wYXNzU3ByaXRlLnNldFRpbnQoMHhmNGEyNjEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jb21wYXNzU3ByaXRlLmNsZWFyVGludCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2hpcFZpc3VhbHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzaGlwIG9mIHRoaXMuc2ltLnNoaXBzKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnNoaXBWaXN1YWxzLmdldChzaGlwLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcblxuICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihzaGlwLngsIHNoaXAueSk7XG4gICAgICB2aXMuc3ByaXRlLnNldFJvdGF0aW9uKHNoaXAuaGVhZGluZyk7XG5cbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBzaGlwLmlkID09PSB0aGlzLnNpbS5zZWxlY3RlZFNoaXBJZDtcbiAgICAgIHZpcy5yaW5nLnNldFZpc2libGUoaXNTZWxlY3RlZCAmJiBzaGlwLnN0YXR1cyA9PT0gJ2FmbG9hdCcpO1xuICAgICAgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy52aXN1YWxUaW1lICogNikgKiAwLjA4O1xuICAgICAgICB2aXMucmluZy5zZXRTY2FsZShwdWxzZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFN0YWJpbGl0eSBiYXJcbiAgICAgIGNvbnN0IHBjdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHNoaXAuc3RhYmlsaXR5IC8gMTAwKSk7XG4gICAgICB2aXMuYmFyRmlsbC5zZXREaXNwbGF5U2l6ZSgzMiAqIHBjdCwgMyk7XG4gICAgICBjb25zdCBiYXJDb2xvciA9IHBjdCA+IDAuNiA/IDB4NmZmZmU5IDogcGN0ID4gMC4zID8gMHhmNGEyNjEgOiAweGU3NmY1MTtcbiAgICAgIHZpcy5iYXJGaWxsLnNldEZpbGxTdHlsZShiYXJDb2xvciwgMSk7XG5cbiAgICAgIGlmIChzaGlwLnN0YXR1cyA9PT0gJ2FmbG9hdCcpIHtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRBbHBoYSgxKTtcbiAgICAgICAgdmlzLnNwcml0ZS5jbGVhclRpbnQoKTtcbiAgICAgICAgdmlzLmJhckJnLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIHZpcy5iYXJGaWxsLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuc3ByaXRlLnNldEFscGhhKDAuNDIpO1xuICAgICAgICB2aXMuc3ByaXRlLnNldFRpbnQoMHhlNzZmNTEpO1xuICAgICAgICB2aXMuYmFyQmcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIHZpcy5iYXJGaWxsLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuXG4gICAgICBpZiAoc2hpcC53YXJuaW5nVGV4dCkge1xuICAgICAgICB2aXMud2FybkxhYmVsLnNldFRleHQoc2hpcC53YXJuaW5nVGV4dCk7XG4gICAgICAgIHZpcy53YXJuTGFiZWwuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy53YXJuTGFiZWwuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgQ29uY2VwdENhcmQsIENvbmNlcHRJZCwgU3Rvcm1QaGFzZUNvbmZpZywgVHV0b3JpYWxTdGVwIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgV09STERfV0lEVEggPSAxMjAwO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0hFSUdIVCA9IDc2MDtcbmV4cG9ydCBjb25zdCBUT1RBTF9TVE9STV9EVVJBVElPTiA9IDEyMDsgLy8gMyBwaGFzZXMgeCA0MCBzZWNvbmRzXG5cbmV4cG9ydCBjb25zdCBTVE9STV9QSEFTRVM6IFN0b3JtUGhhc2VDb25maWdbXSA9IFtcbiAge1xuICAgIGluZGV4OiAwLFxuICAgIG5hbWU6ICdBcHByb2FjaGluZyBTcXVhbGwnLFxuICAgIHN0YXJ0VGltZTogMCxcbiAgICBlbmRUaW1lOiA0MCxcbiAgICBjZW50cmFsUHJlc3N1cmVIcGE6IDk5MixcbiAgICBtYXhXaW5kS25vdHM6IDM4LFxuICAgIGN1cnJlbnRTdHJlbmd0aDogMC4xNSxcbiAgICBjbG91ZE9ic2N1cmF0aW9uOiAwLjA4LFxuICAgIGRlc2NyaXB0aW9uOiAnT3V0ZXIgcmFpbmJhbmRzIHJlYWNoIFRha2FzaGltYSBhbmNob3JhZ2UuIEJhcm9tZXRyaWMgcHJlc3N1cmUgYmVnaW5zIHRvIGZhbGwuJ1xuICB9LFxuICB7XG4gICAgaW5kZXg6IDEsXG4gICAgbmFtZTogJ0V5ZXdhbGwgU3VyZ2UnLFxuICAgIHN0YXJ0VGltZTogNDAsXG4gICAgZW5kVGltZTogODAsXG4gICAgY2VudHJhbFByZXNzdXJlSHBhOiA5NjgsXG4gICAgbWF4V2luZEtub3RzOiA2OCxcbiAgICBjdXJyZW50U3RyZW5ndGg6IDAuNzIsXG4gICAgY2xvdWRPYnNjdXJhdGlvbjogMC4zNSxcbiAgICBkZXNjcmlwdGlvbjogJ1RpZ2h0IGlzb2JhciByaW5ncyBicmluZyBmaWVyY2UgZ3VzdHMgYW5kIHN1cmdpbmcgY29hc3RhbCBjdXJyZW50cyBhcm91bmQgdGhlIHNob2Fscy4nXG4gIH0sXG4gIHtcbiAgICBpbmRleDogMixcbiAgICBuYW1lOiAnUGVhayBUeXBob29uJyxcbiAgICBzdGFydFRpbWU6IDgwLFxuICAgIGVuZFRpbWU6IDEyMCxcbiAgICBjZW50cmFsUHJlc3N1cmVIcGE6IDk0NCxcbiAgICBtYXhXaW5kS25vdHM6IDk4LFxuICAgIGN1cnJlbnRTdHJlbmd0aDogMS4wLFxuICAgIGNsb3VkT2JzY3VyYXRpb246IDAuNzgsXG4gICAgZGVzY3JpcHRpb246ICdUaGUgMTI4MSBLeXVzaHUgdHlwaG9vbiBzdHJpa2VzIGZ1bGwgZm9yY2UuIERlbnNlIHN0b3JtIGNsb3VkcyBvYnNjdXJlIGxhbmRtYXJrcyBhbmQgc2NyYW1ibGUgY29tcGFzcyBiZWFyaW5ncy4nXG4gIH1cbl07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUUzogUmVjb3JkPENvbmNlcHRJZCwgQ29uY2VwdENhcmQ+ID0ge1xuICBpc29iYXJzOiB7XG4gICAgaWQ6ICdpc29iYXJzJyxcbiAgICBleWVicm93OiAnTWV0ZW9yb2xvZ3kgQ29uY2VwdCAxIFx1MjAyMiBBaXIgUHJlc3N1cmUnLFxuICAgIHRpdGxlOiAnQmFyb21ldHJpYyBQcmVzc3VyZSAmIElzb2JhcnMnLFxuICAgIGJvZHk6XG4gICAgICAnSXNvYmFycyBhcmUgdGhlIGdsb3dpbmcgcmluZ3Mgb24gYSB3ZWF0aGVyIG1hcCBjb25uZWN0aW5nIHBsYWNlcyB3aXRoIHRoZSBzYW1lIGFpciBwcmVzc3VyZSwgbWVhc3VyZWQgaW4gaGVjdG9wYXNjYWxzIChoUGEpLiBXaGVuIGEgdHlwaG9vbiBhcHByb2FjaGVzLCBwcmVzc3VyZSBkcm9wcyBzaGFycGx5IGF0IHRoZSBjZW50ZXIgYW5kIHRoZSByaW5ncyBzcXVlZXplIGNsb3NlciB0b2dldGhlciBcdTIwMTQganVzdCBsaWtlIHN0ZWVwIGxpbmVzIG9uIGEgaGlraW5nIG1hcCwgdGlnaHRlciBpc29iYXJzIG1lYW4gbXVjaCBzdHJvbmdlciB3aW5kcyEnLFxuICAgIHRpcDpcbiAgICAgICdXYXRjaCB0aGUgQmFyb21ldGVyIHJlYWRvdXQgYXQgdGhlIHRvcC4gUmFwaWQgcHJlc3N1cmUgZHJvcHMgY2FuIHRocm93IHRoZSBnYXVnZSBvZmYgY2FsaWJyYXRpb24gXHUyMDE0IGNsaWNrIFwiQ2FsaWJyYXRlIEJhcm9tZXRlclwiIHdoZW5ldmVyIGl0IGZsYXNoZXMgdG8ga2VlcCB5b3VyIGZvcmVjYXN0IGFjY3VyYXRlLidcbiAgfSxcbiAgd2luZF9zaGVsdGVyOiB7XG4gICAgaWQ6ICd3aW5kX3NoZWx0ZXInLFxuICAgIGV5ZWJyb3c6ICdNZXRlb3JvbG9neSBDb25jZXB0IDIgXHUyMDIyIENvYXN0YWwgR2VvZ3JhcGh5JyxcbiAgICB0aXRsZTogJ1dpbmQgVmVjdG9ycyAmIExlZXdhcmQgU2hlbHRlcicsXG4gICAgYm9keTpcbiAgICAgICdUaGUgbW92aW5nIGFycm93cyBvbiB0aGUgbWFwIGFyZSB3aW5kIHZlY3RvcnM6IHRoZXkgc2hvdyBib3RoIHdpbmQgZGlyZWN0aW9uIGFuZCBzcGVlZC4gVGFrYXNoaW1hIElzbGFuZCBoYXMgdGFsbCByb2NreSBjbGlmZnMgb24gaXRzIHNvdXRod2VzdCBzaWRlLiBUaGUgY2FsbSB3YXRlciB0dWNrZWQgYmVoaW5kIHRoZSBpc2xhbmQgaXMgY2FsbGVkIHRoZSBcImxlZXdhcmQgc2lkZVwiIFx1MjAxNCBjbGlmZnMgYmxvY2sgdGhlIHdpbmQsIGNyZWF0aW5nIGEgbmF0dXJhbCBzaGVsdGVyIGNvdmUuJyxcbiAgICB0aXA6XG4gICAgICAnRmxhdC1ib3R0b21lZCByaXZlciBjcmFmdCBoYXZlIHRhbGwgc2lkZXMgdGhhdCBjYXRjaCB0aGUgd2luZCBsaWtlIHNhaWxzLiBPcmRlciB0aGVtIHRvIFwiU2VlayBMZWV3YXJkIFNoZWx0ZXJcIiBiZWhpbmQgVGFrYXNoaW1hIElzbGFuZCBiZWZvcmUgZ3VzdHMgcGVhayEnXG4gIH0sXG4gIGRyYWZ0X3Nob2Fsczoge1xuICAgIGlkOiAnZHJhZnRfc2hvYWxzJyxcbiAgICBleWVicm93OiAnTmF2YWwgQXJjaGl0ZWN0dXJlIFx1MjAyMiBIdWxsIFN0YWJpbGl0eScsXG4gICAgdGl0bGU6ICdTaGlwIERyYWZ0IHZzLiBDb2FzdGFsIFNob2FscycsXG4gICAgYm9keTpcbiAgICAgICdBIHNoaXBcXCdzIFwiZHJhZnRcIiBpcyBob3cgZGVlcCBpdHMgaHVsbCBzaXRzIHVuZGVyd2F0ZXIuIEluIDEyODEsIGZsYXQtYm90dG9tZWQgcml2ZXIgY3JhZnQgaGFkIGEgc2hhbGxvdyBkcmFmdCAoMS44bSkgc28gdGhleSBjb3VsZCBmbG9hdCBpbiBzaGFsbG93IGNvdmVzLCBidXQgbGFja2VkIGEgZGVlcCBrZWVsIGFuZCBjYXBzaXplZCBlYXNpbHkgaW4gb3BlbiB0eXBob29uIHdhdmVzLiBEZWVwLWRyYWZ0IHNlYWdvaW5nIHNoaXBzICg1LjJtKSBoYWQgaGVhdnkga2VlbHMgdGhhdCBzdGF5ZWQgdXByaWdodCBpbiBmaWVyY2Ugd2luZCBcdTIwMTQgYnV0IHJhbiBhZ3JvdW5kIGlmIHRoZXkgZW50ZXJlZCBzaGFsbG93IGNvYXN0YWwgc2hvYWxzIScsXG4gICAgdGlwOlxuICAgICAgJ1NlbmQgZmxhdC1ib3R0b21lZCBSaXZlciBDcmFmdCBpbnRvIHRoZSBzaGFsbG93IExlZXdhcmQgU2hlbHRlciBjb3ZlLCBhbmQgb3JkZXIgRGVlcC1EcmFmdCBTZWFnb2luZyBTaGlwcyB0byBcIkhvbGQgRGVlcCBDaGFubmVsXCIgKGRhcmsgaW5kaWdvIHdhdGVyID4gMTBtKS4nXG4gIH0sXG4gIG9jZWFuX2N1cnJlbnRzOiB7XG4gICAgaWQ6ICdvY2Vhbl9jdXJyZW50cycsXG4gICAgZXllYnJvdzogJ1BoYXNlIDIgSGF6YXJkIFx1MjAyMiBPY2Vhbm9ncmFwaHknLFxuICAgIHRpdGxlOiAnVW5wcmVkaWN0YWJsZSBPY2VhbiBDdXJyZW50cycsXG4gICAgYm9keTpcbiAgICAgICdTdG9ybSB3aW5kcyBwdXNoIGh1Z2Ugdm9sdW1lcyBvZiB3YXRlciBhZ2FpbnN0IHRoZSBLeXVzaHUgY29hc3RsaW5lLCBjcmVhdGluZyBzd2lybGluZyBjb2FzdGFsIGN1cnJlbnRzIHVuZGVybmVhdGggdGhlIHdhdmVzLiBFdmVuIGlmIGEgc2hpcCBwb2ludHMgaW50byB0aGUgd2luZCwgaGlkZGVuIGN1cnJlbnRzIGNhbiBwdXNoIGl0IHNpZGV3YXlzIHRvd2FyZCByb2NreSBzaG9hbHMhJyxcbiAgICB0aXA6XG4gICAgICAnVG9nZ2xlIFwiQ3VycmVudHM6IE9OXCIgaW4gdGhlIE1ldGVvcm9sb2d5IEluc3RydW1lbnRzIHBhbmVsIHRvIHJldmVhbCBnbG93aW5nIHRlYWwgY3VycmVudCBzdHJlYW1saW5lcyBhbmQgY2hlY2sgZWFjaCBzaGlwXFwncyBjb21iaW5lZCBkcmlmdCBhcnJvdy4nXG4gIH0sXG4gIG1hZ25ldGljX2NvbXBhc3M6IHtcbiAgICBpZDogJ21hZ25ldGljX2NvbXBhc3MnLFxuICAgIGV5ZWJyb3c6ICdQaGFzZSAzIEhhemFyZCBcdTIwMjIgTmF2aWdhdGlvbicsXG4gICAgdGl0bGU6ICdTdG9ybSBDbG91ZHMgJiBDb21wYXNzIERyaWZ0JyxcbiAgICBib2R5OlxuICAgICAgJ0R1cmluZyB0aGUgUGVhayBUeXBob29uLCB0aGljayByYWluIGNsb3VkcyBoaWRlIGNvYXN0YWwgbGFuZG1hcmtzIHNvIG5hdmlnYXRvcnMgbXVzdCByZWx5IG9uIG1hZ25ldGljIGNvbXBhc3Nlcy4gRWxlY3RyaWNhbCBzcXVhbGxzIGFuZCBpcm9uLXJpY2ggdm9sY2FuaWMgY29hc3RzIGNhbiBza2V3IGNvbXBhc3MgYmVhcmluZ3MsIG1ha2luZyB5b3VyIHByZWRpY3RlZCBkcmlmdCBhcnJvd3MgcG9pbnQgaW4gdGhlIHdyb25nIGRpcmVjdGlvbiEnLFxuICAgIHRpcDpcbiAgICAgICdXaGVuIFwiQWxpZ24gQ29tcGFzc1wiIGZsYXNoZXMgYW1iZXIsIGNsaWNrIGl0IHRvIHJlY2FsaWJyYXRlIG1hZ25ldGljIG5vcnRoIGFuZCByZXN0b3JlIHRydWUgZHJpZnQgdmVjdG9ycyBmb3IgdGhlIGZsZWV0LidcbiAgfVxufTtcblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBbXSA9IFtcbiAge1xuICAgIHRpdGxlOiAnUmVhZCB0aGUgSXNvYmFycyAmIFdpbmQnLFxuICAgIGJvZHk6XG4gICAgICAnV2VsY29tZSwgTWFyaXRpbWUgSGlzdG9yaWNhbCBNZXRlb3JvbG9naXN0ISBUaGUgZ2xvd2luZyByaW5ncyB0byB0aGUgc291dGh3ZXN0IGFyZSBpc29iYXJzIGFyb3VuZCB0aGUgYXBwcm9hY2hpbmcgMTI4MSBLeXVzaHUgdHlwaG9vbi4gVGlnaHRlciByaW5ncyBtZWFuIGZhc3RlciB3aW5kIGFycm93cyBzd2VlcGluZyBhY3Jvc3MgVGFrYXNoaW1hIGFuY2hvcmFnZS4nLFxuICAgIGhpbnQ6ICdPYnNlcnZlIHRoZSBjeWFuIHdpbmQgYXJyb3dzIGJlbmRpbmcgYXJvdW5kIFRha2FzaGltYSBJc2xhbmQuJyxcbiAgICBhY3Rpb25MYWJlbDogJ05leHQ6IFNoaXAgSHVsbHMnXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ0NvbXBhcmUgVHdvIEh1bGwgRGVzaWducycsXG4gICAgYm9keTpcbiAgICAgICdZb3VyIGZsZWV0IGhhcyA2IHdpZGUgRmxhdC1Cb3R0b21lZCBSaXZlciBDcmFmdCAoYW1iZXIgYmFkZ2VzLCBzaGFsbG93IDEuOG0gZHJhZnQsIHVuc3RhYmxlIGluIGhlYXZ5IHdpbmQpIGFuZCA0IHNsZWVrIERlZXAtRHJhZnQgU2VhZ29pbmcgU2hpcHMgKGN5YW4gYmFkZ2VzLCBkZWVwIDUuMm0ga2VlbCwgc3RhYmxlIGluIHdpbmQgYnV0IGdyb3VuZGVkIGJ5IHNoYWxsb3cgc2hvYWxzKS4nLFxuICAgIGhpbnQ6ICdUYXAgb3IgY2xpY2sgYW55IHNoaXAgb24gdGhlIGNoYXJ0IHRvIGluc3BlY3QgaXRzIGRyYWZ0IGFuZCBkZXB0aC4nLFxuICAgIGFjdGlvbkxhYmVsOiAnTmV4dDogU2hlbHRlciBTdHJhdGVneSdcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnSXNzdWUgU3Rvcm0gV2FybmluZ3MnLFxuICAgIGJvZHk6XG4gICAgICAnVXNlIHRoZSBib3R0b20gRmxlZXQgQ29tbWFuZCBwYW5lbCB0byBpc3N1ZSBvcmRlcnMgdG8gb25lIHNoaXAsIGFsbCBzaGlwcyBvZiB0aGUgc2FtZSBodWxsIHR5cGUsIG9yIHRoZSB3aG9sZSBmbGVldC4gU2VuZCBSaXZlciBDcmFmdCB0byBcIlNlZWsgTGVld2FyZCBTaGVsdGVyXCIgYmVoaW5kIFRha2FzaGltYSBJc2xhbmQsIGFuZCBrZWVwIFNlYWdvaW5nIFNoaXBzIGluIFwiSG9sZCBEZWVwIENoYW5uZWxcIiEnLFxuICAgIGhpbnQ6ICdUcnkgc2VsZWN0aW5nIFwiU2FtZSBIdWxsIFR5cGVcIiBhbmQgaXNzdWluZyBhbiBvcmRlciBub3csIG9yIGNvbnRpbnVlLicsXG4gICAgYWN0aW9uTGFiZWw6ICdOZXh0OiBJbnN0cnVtZW50cydcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnS2VlcCBJbnN0cnVtZW50cyBDYWxpYnJhdGVkJyxcbiAgICBib2R5OlxuICAgICAgJ0FzIHRoZSBzdG9ybSBpbnRlbnNpZmllcyBhY3Jvc3MgMyBwaGFzZXMsIHdhdGNoIHRoZSBNZXRlb3JvbG9neSBJbnN0cnVtZW50cyBwYW5lbCBvbiB0aGUgYm90dG9tIHJpZ2h0LiBSZWNhbGlicmF0ZSB0aGUgQmFyb21ldGVyIHdoZW4gcHJlc3N1cmUgcGx1bmdlcywgdG9nZ2xlIE9jZWFuIEN1cnJlbnRzIGluIFBoYXNlIDIsIGFuZCBBbGlnbiB0aGUgQ29tcGFzcyBpbiBQaGFzZSAzLicsXG4gICAgaGludDogJ1NpbXVsYXRpb24gdGltZSBzdGFydHMgd2hlbiB5b3UgY2xpY2sgQmVnaW4gV2F0Y2ghJyxcbiAgICBhY3Rpb25MYWJlbDogJ0JlZ2luIFdhdGNoJ1xuICB9XG5dO1xuIiwgImltcG9ydCB7IFdPUkxEX0hFSUdIVCwgV09STERfV0lEVEggfSBmcm9tICcuLi9kYXRhL2NvbmNlcHRzJztcblxuLyoqXG4gKiBHZW9ncmFwaGljIG1vZGVsIG9mIFRha2FzaGltYSBJc2xhbmQgJiBLeXVzaHUgY29hc3RhbCBzaG9hbHMgKEltYXJpIEJheSwgMTI4MSkuXG4gKiBDb29yZGluYXRlIHNwYWNlOiAxMjAwIHggNzYwIG5hdXRpY2FsIGNoYXJ0LlxuICpcbiAqIExheW91dDpcbiAqIC0gVGFrYXNoaW1hIElzbGFuZCBzaXRzIGFyb3VuZCAoNDcwLCAzODUpLCBjcmVzY2VudCBvcGVuIHRvd2FyZCB0aGUgbm9ydGhlYXN0LlxuICogLSBMZWV3YXJkIFNoZWx0ZXIgQ292ZSBpcyB0dWNrZWQgbm9ydGhlYXN0IG9mIHRoZSBpc2xhbmQgYXJvdW5kICg1NjUsIDMxNSksIHdhdGVyIGRlcHRoIDQuMm0gLSA2LjhtXG4gKiAgIChzYWZlIGZvciAxLjhtIGZsYXQtYm90dG9tZWQgcml2ZXIgY3JhZnQsIHJpc2t5IG5lYXIgdGhlIGlubmVyIDMuNm0gbGlwIGZvciA1LjJtIGRlZXAtZHJhZnQgc2hpcHMpLlxuICogLSBEZWVwIENoYW5uZWwgcnVucyB0aHJvdWdoIHRoZSBub3J0aC13ZXN0IGFuZCBub3J0aC1lYXN0IHN0cmFpdCAoMTJtIC0gMjJtIGRlcHRoKS5cbiAqIC0gS3l1c2h1IE1haW5sYW5kIENvYXN0bGluZSBjdXJ2ZXMgYWxvbmcgdGhlIGVhc3Qvc291dGhlYXN0IGVkZ2UgKHggPiA5OTAgb3IgYm90dG9tLXJpZ2h0KS5cbiAqIC0gQ29hc3RhbCBTaG9hbHMgKDEuNW0gLSA0LjRtKSBib3JkZXIgVGFrYXNoaW1hJ3MgcmltLCB0aGUgc291dGgtd2VzdCByZWVmLCBhbmQgS3l1c2h1IHNob3JlLlxuICovXG5cbmV4cG9ydCBjb25zdCBJU0xBTkRfQ0VOVEVSID0geyB4OiA0NjUsIHk6IDM5MCB9O1xuZXhwb3J0IGNvbnN0IElTTEFORF9ESVNQTEFZX1NJWkUgPSAzMTA7XG5cbmV4cG9ydCBjb25zdCBMRUVXQVJEX0NPVkVfU1BPVFMgPSBbXG4gIHsgeDogNTQ1LCB5OiAzMTUgfSxcbiAgeyB4OiA1ODUsIHk6IDI5NSB9LFxuICB7IHg6IDU2MCwgeTogMzU1IH0sXG4gIHsgeDogNjA1LCB5OiAzMzUgfSxcbiAgeyB4OiA1MjUsIHk6IDI4MCB9LFxuICB7IHg6IDYyNSwgeTogMzAwIH0sXG4gIHsgeDogNTc1LCB5OiAyNjAgfSxcbiAgeyB4OiA2MzUsIHk6IDM1NSB9LFxuICB7IHg6IDUzMCwgeTogMjQ1IH0sXG4gIHsgeDogNjA1LCB5OiAyNTUgfVxuXTtcblxuZXhwb3J0IGNvbnN0IERFRVBfQ0hBTk5FTF9TUE9UUyA9IFtcbiAgeyB4OiA3NjAsIHk6IDE3NSB9LFxuICB7IHg6IDg0NSwgeTogMjI1IH0sXG4gIHsgeDogNjkwLCB5OiAxNDUgfSxcbiAgeyB4OiA4MTAsIHk6IDMxMCB9LFxuICB7IHg6IDc0MCwgeTogMjUwIH0sXG4gIHsgeDogODkwLCB5OiAxODUgfSxcbiAgeyB4OiA2NDAsIHk6IDE1MCB9LFxuICB7IHg6IDg3MCwgeTogMjg1IH0sXG4gIHsgeDogNzkwLCB5OiAxMzUgfSxcbiAgeyB4OiA3MTAsIHk6IDIwNSB9XG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNob2FsWm9uZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICByeDogbnVtYmVyO1xuICByeTogbnVtYmVyO1xuICBtaW5EZXB0aDogbnVtYmVyO1xuICBsYWJlbDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgU0hPQUxfWk9ORVM6IFNob2FsWm9uZVtdID0gW1xuICB7IHg6IDI1NSwgeTogNTQ1LCByeDogMTE1LCByeTogNzIsIG1pbkRlcHRoOiAyLjEsIGxhYmVsOiAnU1cgUmVlZiBTaG9hbCAoMi41bSknIH0sXG4gIHsgeDogOTY1LCB5OiA0NzAsIHJ4OiAxMTAsIHJ5OiAxNTUsIG1pbkRlcHRoOiAyLjAsIGxhYmVsOiAnS3l1c2h1IENvYXN0YWwgU2hvYWwgKDIuNG0pJyB9LFxuICB7IHg6IDc5NSwgeTogNjI1LCByeDogMTQ1LCByeTogODAsIG1pbkRlcHRoOiAyLjIsIGxhYmVsOiAnSW1hcmkgU2FuZGJhciAoMi42bSknIH0sXG4gIHsgeDogMzU1LCB5OiAyMTUsIHJ4OiA4NSwgcnk6IDU1LCBtaW5EZXB0aDogMy42LCBsYWJlbDogJ05vcnRoIFJpZGdlIFNob2FsICgzLjhtKScgfVxuXTtcblxuLyoqXG4gKiBTaWduZWQgZGlzdGFuY2UtbGlrZSBjaGVjayBmb3IgVGFrYXNoaW1hIElzbGFuZCBzb2xpZCBsYW5kIChjcmVzY2VudCBzaGFwZSkuXG4gKiBSZXR1cm5zIHRydWUgaWYgdGhlIHBvaW50IGlzIG9uIGRyeSBsYW5kLlxuICovXG5leHBvcnQgZnVuY3Rpb24gaXNPblRha2FzaGltYUxhbmQoeDogbnVtYmVyLCB5OiBudW1iZXIpOiBib29sZWFuIHtcbiAgY29uc3QgZHggPSB4IC0gSVNMQU5EX0NFTlRFUi54O1xuICBjb25zdCBkeSA9IHkgLSBJU0xBTkRfQ0VOVEVSLnk7XG4gIGNvbnN0IG91dGVyRGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgLy8gQ3Jlc2NlbnQgY3V0b3V0IG9uIHRoZSBub3J0aGVhc3Qgc2lkZSAoZm9ybXMgdGhlIGxlZXdhcmQgY292ZSlcbiAgY29uc3QgY292ZUR4ID0geCAtIChJU0xBTkRfQ0VOVEVSLnggKyA3Mik7XG4gIGNvbnN0IGNvdmVEeSA9IHkgLSAoSVNMQU5EX0NFTlRFUi55IC0gNjApO1xuICBjb25zdCBjb3ZlRGlzdCA9IE1hdGguaHlwb3QoY292ZUR4LCBjb3ZlRHkpO1xuICByZXR1cm4gb3V0ZXJEaXN0IDwgMTA0ICYmIGNvdmVEaXN0ID4gNjQ7XG59XG5cbi8qKlxuICogQ2hlY2sgaWYgcG9pbnQgaXMgb24gS3l1c2h1IG1haW5sYW5kIG9uIHRoZSBmYXIgc291dGhlYXN0IGVkZ2UuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc09uS3l1c2h1TGFuZCh4OiBudW1iZXIsIHk6IG51bWJlcik6IGJvb2xlYW4ge1xuICBjb25zdCBjb2FzdFggPSAxMDk1IC0gTWF0aC5tYXgoMCwgKHkgLSAyNDApICogMC4yOCk7XG4gIHJldHVybiB4ID4gY29hc3RYO1xufVxuXG4vKipcbiAqIFJldHVybnMgd2F0ZXIgZGVwdGggaW4gbWV0ZXJzIGF0IGNoYXJ0IGNvb3JkaW5hdGVzICh4LCB5KS5cbiAqIDAgPSBkcnkgbGFuZCwgMS41Li40LjggPSBjb2FzdGFsIHNob2FscywgNC41Li43LjUgPSBzaGVsdGVyZWQgY292ZSwgMTAuLjIyID0gZGVlcCBjaGFubmVsLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0V2F0ZXJEZXB0aCh4OiBudW1iZXIsIHk6IG51bWJlcik6IG51bWJlciB7XG4gIGlmIChpc09uVGFrYXNoaW1hTGFuZCh4LCB5KSB8fCBpc09uS3l1c2h1TGFuZCh4LCB5KSkge1xuICAgIHJldHVybiAwO1xuICB9XG5cbiAgLy8gQmFzZSBvcGVuLWJheSBkZXB0aDogZGVlcGVyIHRvd2FyZCBub3J0aCAmIG5vcnRod2VzdCBjaGFubmVsXG4gIGxldCBkZXB0aCA9IDE1LjUgKyAoMSAtIHkgLyBXT1JMRF9IRUlHSFQpICogNi41IC0gKHggLyBXT1JMRF9XSURUSCkgKiAyLjA7XG5cbiAgLy8gVGFrYXNoaW1hIGlzbGFuZCBzaGVsZiAoY3Jlc2NlbnQgYm9keSArIHNoYWxsb3cgcmltKVxuICBjb25zdCBkeCA9IHggLSBJU0xBTkRfQ0VOVEVSLng7XG4gIGNvbnN0IGR5ID0geSAtIElTTEFORF9DRU5URVIueTtcbiAgY29uc3QgZGlzdElzbGFuZCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgY29uc3QgY292ZURpc3QgPSBNYXRoLmh5cG90KHggLSAoSVNMQU5EX0NFTlRFUi54ICsgNzUpLCB5IC0gKElTTEFORF9DRU5URVIueSAtIDYyKSk7XG5cbiAgaWYgKGRpc3RJc2xhbmQgPCAxNjUpIHtcbiAgICAvLyBJbnNpZGUgdGhlIGNyZXNjZW50IGNvdmU6IDQuNW0gdG8gNi4ybSAoZ3JlYXQgZm9yIDEuOG0gcml2ZXIgY3JhZnQsIHRyaWNreSBmb3IgNS4ybSBkZWVwLWRyYWZ0KVxuICAgIGlmIChjb3ZlRGlzdCA8IDk1KSB7XG4gICAgICBjb25zdCBjb3ZlRGVwdGggPSA0LjYgKyAoY292ZURpc3QgLyA5NSkgKiAyLjI7XG4gICAgICBkZXB0aCA9IE1hdGgubWluKGRlcHRoLCBjb3ZlRGVwdGgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCB0ID0gTWF0aC5tYXgoMCwgKGRpc3RJc2xhbmQgLSAxMDIpIC8gNjMpO1xuICAgICAgY29uc3Qgc2hlbGZEZXB0aCA9IDEuNiArIHQgKiAxMS41O1xuICAgICAgZGVwdGggPSBNYXRoLm1pbihkZXB0aCwgc2hlbGZEZXB0aCk7XG4gICAgfVxuICB9XG5cbiAgLy8gS3l1c2h1IG1haW5sYW5kIGNvYXN0YWwgc2hlbGYgb24gZWFzdC9zb3V0aGVhc3RcbiAgY29uc3QgY29hc3RYID0gMTA5NSAtIE1hdGgubWF4KDAsICh5IC0gMjQwKSAqIDAuMjgpO1xuICBjb25zdCBkaXN0Q29hc3QgPSBjb2FzdFggLSB4O1xuICBpZiAoZGlzdENvYXN0IDwgMTYwKSB7XG4gICAgY29uc3QgdCA9IE1hdGgubWF4KDAsIGRpc3RDb2FzdCAvIDE2MCk7XG4gICAgZGVwdGggPSBNYXRoLm1pbihkZXB0aCwgMS40ICsgdCAqIDEwLjApO1xuICB9XG5cbiAgLy8gTmFtZWQgc2hvYWwgc2FuZGJhcnMgJiByZWVmc1xuICBmb3IgKGNvbnN0IHMgb2YgU0hPQUxfWk9ORVMpIHtcbiAgICBjb25zdCBueCA9ICh4IC0gcy54KSAvIHMucng7XG4gICAgY29uc3QgbnkgPSAoeSAtIHMueSkgLyBzLnJ5O1xuICAgIGNvbnN0IGQyID0gbnggKiBueCArIG55ICogbnk7XG4gICAgaWYgKGQyIDwgMS4zNSkge1xuICAgICAgY29uc3QgdCA9IE1hdGgubWluKDEsIE1hdGguc3FydChkMikgLyAxLjE2KTtcbiAgICAgIGNvbnN0IHNob2FsRCA9IHMubWluRGVwdGggKyB0ICogdCAqIDkuNTtcbiAgICAgIGRlcHRoID0gTWF0aC5taW4oZGVwdGgsIHNob2FsRCk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIE1hdGgubWF4KDAuNSwgTWF0aC5taW4oMjIsIGRlcHRoKSk7XG59XG5cbi8qKlxuICogUmV0dXJucyAwLi4xIHdpbmQgc2hlbHRlciBmYWN0b3IgcHJvdmlkZWQgYnkgVGFrYXNoaW1hIElzbGFuZCdzIGNsaWZmc1xuICogZG93bndpbmQgb2YgdGhlIGlzbGFuZCBhbG9uZyB0aGUgY3VycmVudCB3aW5kIGRpcmVjdGlvbi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldFNoZWx0ZXJGYWN0b3IoeDogbnVtYmVyLCB5OiBudW1iZXIsIHdpbmRBbmdsZVJhZDogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgcmVsWCA9IHggLSBJU0xBTkRfQ0VOVEVSLng7XG4gIGNvbnN0IHJlbFkgPSB5IC0gSVNMQU5EX0NFTlRFUi55O1xuXG4gIGNvbnN0IGRpclggPSBNYXRoLmNvcyh3aW5kQW5nbGVSYWQpO1xuICBjb25zdCBkaXJZID0gTWF0aC5zaW4od2luZEFuZ2xlUmFkKTtcblxuICAvLyBQcm9qZWN0aW9uIGFsb25nIHdpbmQgZGlyZWN0aW9uIChwb3NpdGl2ZSA9IGRvd253aW5kIC8gbGVld2FyZClcbiAgY29uc3QgYWxvbmcgPSByZWxYICogZGlyWCArIHJlbFkgKiBkaXJZO1xuICAvLyBQZXJwZW5kaWN1bGFyIGRpc3RhbmNlIGZyb20gd2luZCBzaGFkb3cgY2VudGVybGluZVxuICBjb25zdCBwZXJwID0gTWF0aC5hYnMoLXJlbFggKiBkaXJZICsgcmVsWSAqIGRpclgpO1xuXG4gIGlmIChhbG9uZyA8IDI1IHx8IGFsb25nID4gMjYwKSByZXR1cm4gMDtcblxuICBjb25zdCBtYXhIYWxmV2lkdGggPSAxMDUgLSAoYWxvbmcgLyAyNjApICogMjg7XG4gIGlmIChwZXJwID4gbWF4SGFsZldpZHRoKSByZXR1cm4gMDtcblxuICBjb25zdCBhbG9uZ0ZhY3RvciA9IGFsb25nIDwgMTY1ID8gMSA6IDEgLSAoYWxvbmcgLSAxNjUpIC8gOTU7XG4gIGNvbnN0IHBlcnBGYWN0b3IgPSAxIC0gTWF0aC5wb3cocGVycCAvIG1heEhhbGZXaWR0aCwgMik7XG5cbiAgcmV0dXJuIE1hdGgubWF4KDAsIE1hdGgubWluKDAuODQsIGFsb25nRmFjdG9yICogcGVycEZhY3RvciAqIDAuODQpKTtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIHR5cGhvb24gZXllIHBvc2l0aW9uIGluIHdvcmxkIGNvb3JkaW5hdGVzIGFzIGEgZnVuY3Rpb24gb2Ygbm9ybWFsaXplZCBzdG9ybSBwcm9ncmVzcyAoMC4uMSkuXG4gKiBBcHByb2FjaGVzIGZyb20gZmFyIHNvdXRod2VzdCB0b3dhcmQgdGhlIGFuY2hvcmFnZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldFR5cGhvb25FeWVQb3NpdGlvbihwcm9ncmVzczAxOiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICBjb25zdCBjbGFtcGVkID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgcHJvZ3Jlc3MwMSkpO1xuICByZXR1cm4ge1xuICAgIHg6IC0xMTAgKyBjbGFtcGVkICogNDQwLFxuICAgIHk6IDgzMCAtIGNsYW1wZWQgKiAzMzBcbiAgfTtcbn1cblxuLyoqXG4gKiBDb21wdXRlcyBiYXJvbWV0cmljIHByZXNzdXJlIChoUGEpIGF0IGEgcG9pbnQgZ2l2ZW4gZXllIGxvY2F0aW9uIGFuZCBjZW50cmFsIHByZXNzdXJlLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0UHJlc3N1cmVBdChcbiAgeDogbnVtYmVyLFxuICB5OiBudW1iZXIsXG4gIGV5ZVg6IG51bWJlcixcbiAgZXllWTogbnVtYmVyLFxuICBjZW50cmFsUHJlc3N1cmVIcGE6IG51bWJlclxuKTogbnVtYmVyIHtcbiAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoeCAtIGV5ZVgsIHkgLSBleWVZKTtcbiAgY29uc3QgYW1iaWVudCA9IDEwMTI7XG4gIGNvbnN0IHJhZGl1c1NjYWxlID0gMzYwO1xuICBjb25zdCBkcm9wID0gKGFtYmllbnQgLSBjZW50cmFsUHJlc3N1cmVIcGEpICogTWF0aC5leHAoLShkaXN0ICogZGlzdCkgLyAoMiAqIHJhZGl1c1NjYWxlICogcmFkaXVzU2NhbGUpKTtcbiAgcmV0dXJuIGFtYmllbnQgLSBkcm9wO1xufVxuXG4vKipcbiAqIENvbXB1dGVzIHdpbmQgdmVsb2NpdHkgdmVjdG9yIChpbiBrbm90cykgYXQgKHgsIHkpIGFyb3VuZCB0aGUgdHlwaG9vbiBleWUuXG4gKiBOb3J0aGVybiBIZW1pc3BoZXJlIHR5cGhvb24gcm90YXRlcyBjb3VudGVyLWNsb2Nrd2lzZSB3aXRoIHNsaWdodCBpbndhcmQgc3BpcmFsLFxuICogcHJvZHVjaW5nIHN0cm9uZyBTVyAtPiBORSAvIFMgLT4gTiB3aW5kcyBhY3Jvc3MgVGFrYXNoaW1hIGFuY2hvcmFnZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldFdpbmRWZWN0b3IoXG4gIHg6IG51bWJlcixcbiAgeTogbnVtYmVyLFxuICBleWVYOiBudW1iZXIsXG4gIGV5ZVk6IG51bWJlcixcbiAgbWF4V2luZEtub3RzOiBudW1iZXJcbik6IHsgdng6IG51bWJlcjsgdnk6IG51bWJlcjsgc3BlZWRLbm90czogbnVtYmVyOyBhbmdsZTogbnVtYmVyOyBzaGVsdGVyOiBudW1iZXIgfSB7XG4gIGNvbnN0IGR4ID0geCAtIGV5ZVg7XG4gIGNvbnN0IGR5ID0geSAtIGV5ZVk7XG4gIGNvbnN0IGRpc3QgPSBNYXRoLm1heCg0MCwgTWF0aC5oeXBvdChkeCwgZHkpKTtcblxuICAvLyBDb3VudGVyLWNsb2Nrd2lzZSB0YW5nZW50IGluIHNjcmVlbiBjb29yZGluYXRlcyAoeSBwb2ludHMgZG93biAtPiBDQ1cgb24gbWFwIGlzIChkeSwgLWR4KSlcbiAgY29uc3QgdGFuZ1ggPSBkeSAvIGRpc3Q7XG4gIGNvbnN0IHRhbmdZID0gLWR4IC8gZGlzdDtcbiAgLy8gU2xpZ2h0IGlud2FyZCBjcm9zcy1pc29iYXIgZmxvdyAoMTggZGVncmVlcylcbiAgY29uc3QgaW5YID0gLWR4IC8gZGlzdDtcbiAgY29uc3QgaW5ZID0gLWR5IC8gZGlzdDtcblxuICAvLyBCbGVuZCBjeWNsb25pYyBmbG93IHdpdGggZG9taW5hbnQgc291dGh3ZXN0IHR5cGhvb24gZ2FsZSBzbyBUYWthc2hpbWEgbGVld2FyZCBzaGVsdGVyIHN0YXlzIGludHVpdGl2ZVxuICBjb25zdCByYXdYID0gdGFuZ1ggKiAwLjYyICsgaW5YICogMC4xNiArIDAuNTY7XG4gIGNvbnN0IHJhd1kgPSB0YW5nWSAqIDAuNjIgKyBpblkgKiAwLjE2IC0gMC41NjtcbiAgY29uc3QgbWFnID0gTWF0aC5oeXBvdChyYXdYLCByYXdZKSB8fCAxO1xuICBjb25zdCBkaXJYID0gcmF3WCAvIG1hZztcbiAgY29uc3QgZGlyWSA9IHJhd1kgLyBtYWc7XG4gIGNvbnN0IGFuZ2xlID0gTWF0aC5hdGFuMihkaXJZLCBkaXJYKTtcblxuICAvLyBXaW5kIHNwZWVkIHBlYWtzIGFyb3VuZCBleWV3YWxsIGRpc3RhbmNlICh+MjYwLTQ4MHB4KVxuICBjb25zdCByYWRpYWxGYWN0b3IgPSBNYXRoLm1heCgwLjQ1LCBNYXRoLm1pbigxLjEsIDEuMTUgLSBNYXRoLmFicyhkaXN0IC0gMzYwKSAvIDg4MCkpO1xuICBjb25zdCBzaGVsdGVyID0gZ2V0U2hlbHRlckZhY3Rvcih4LCB5LCBhbmdsZSk7XG4gIGNvbnN0IHNwZWVkS25vdHMgPSBtYXhXaW5kS25vdHMgKiByYWRpYWxGYWN0b3IgKiAoMSAtIHNoZWx0ZXIpO1xuXG4gIHJldHVybiB7XG4gICAgdng6IGRpclggKiBzcGVlZEtub3RzLFxuICAgIHZ5OiBkaXJZICogc3BlZWRLbm90cyxcbiAgICBzcGVlZEtub3RzLFxuICAgIGFuZ2xlLFxuICAgIHNoZWx0ZXJcbiAgfTtcbn1cblxuLyoqXG4gKiBDb21wdXRlcyB1bnByZWRpY3RhYmxlIGNvYXN0YWwgb2NlYW4gY3VycmVudCB2ZWN0b3IgKGluIGtub3RzIGVxdWl2YWxlbnQpIGZvciBQaGFzZSAyKy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEN1cnJlbnRWZWN0b3IoXG4gIHg6IG51bWJlcixcbiAgeTogbnVtYmVyLFxuICBzaW1UaW1lOiBudW1iZXIsXG4gIGN1cnJlbnRTdHJlbmd0aDogbnVtYmVyXG4pOiB7IHZ4OiBudW1iZXI7IHZ5OiBudW1iZXI7IHNwZWVkOiBudW1iZXIgfSB7XG4gIGlmIChjdXJyZW50U3RyZW5ndGggPD0gMC4wMSkge1xuICAgIHJldHVybiB7IHZ4OiAwLCB2eTogMCwgc3BlZWQ6IDAgfTtcbiAgfVxuICAvLyBTd2lybGluZyBjb2FzdGFsIGVkZHkgKyBzdXJnZSBwdXNoaW5nIHNvdXRoZWFzdCB0b3dhcmQgSW1hcmkgc2hvYWxzXG4gIGNvbnN0IHdhdmUxID0gTWF0aC5zaW4oc2ltVGltZSAqIDAuMTggKyB4ICogMC4wMDY1KSAqIE1hdGguY29zKHkgKiAwLjAwNik7XG4gIGNvbnN0IHdhdmUyID0gTWF0aC5jb3Moc2ltVGltZSAqIDAuMTQgKyB5ICogMC4wMDc1IC0geCAqIDAuMDA0KTtcblxuICBjb25zdCB2eCA9ICgwLjU1ICsgd2F2ZTEgKiAwLjc1KSAqIGN1cnJlbnRTdHJlbmd0aCAqIDE0O1xuICBjb25zdCB2eSA9ICgwLjM1ICsgd2F2ZTIgKiAwLjg1KSAqIGN1cnJlbnRTdHJlbmd0aCAqIDE0O1xuICByZXR1cm4ge1xuICAgIHZ4LFxuICAgIHZ5LFxuICAgIHNwZWVkOiBNYXRoLmh5cG90KHZ4LCB2eSlcbiAgfTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQ09OQ0VQVFMsXG4gIFNUT1JNX1BIQVNFUyxcbiAgVE9UQUxfU1RPUk1fRFVSQVRJT04sXG4gIFRVVE9SSUFMX1NURVBTLFxuICBXT1JMRF9IRUlHSFQsXG4gIFdPUkxEX1dJRFRIXG59IGZyb20gJy4uL2RhdGEvY29uY2VwdHMnO1xuaW1wb3J0IHtcbiAgQ29uY2VwdElkLFxuICBPcmRlclNjb3BlLFxuICBTY3JlZW5TdGF0ZSxcbiAgU2hpcEVudGl0eSxcbiAgU2hpcE9yZGVyLFxuICBTaW1TbmFwc2hvdFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBERUVQX0NIQU5ORUxfU1BPVFMsXG4gIGdldEN1cnJlbnRWZWN0b3IsXG4gIGdldFR5cGhvb25FeWVQb3NpdGlvbixcbiAgZ2V0V2F0ZXJEZXB0aCxcbiAgZ2V0V2luZFZlY3RvcixcbiAgSVNMQU5EX0NFTlRFUixcbiAgaXNPbkt5dXNodUxhbmQsXG4gIGlzT25UYWthc2hpbWFMYW5kLFxuICBMRUVXQVJEX0NPVkVfU1BPVFNcbn0gZnJvbSAnLi9tYXBNb2RlbCc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc25hcDogU2ltU25hcHNob3QpID0+IHZvaWQ7XG4gIGNvbmNlcHRUcmlnZ2VyZWQ6IChjb25jZXB0SWQ6IENvbmNlcHRJZCkgPT4gdm9pZDtcbiAgYWxlcnQ6IChtZXNzYWdlOiBzdHJpbmcsIHNldmVyaXR5OiAnaW5mbycgfCAnd2FybicgfCAnZGFuZ2VyJykgPT4gdm9pZDtcbiAgc2Z4OiAoa2V5OiBzdHJpbmcpID0+IHZvaWQ7XG4gIHBoYXNlQ2hhbmdlZDogKHBoYXNlSW5kZXg6IG51bWJlciwgcGhhc2VOYW1lOiBzdHJpbmcpID0+IHZvaWQ7XG4gIGdhbWVPdmVyOiAoc25hcDogU2ltU25hcHNob3QpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBGbGVldFNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIHRpbWUgPSAwO1xuICBwdWJsaWMgZHVyYXRpb24gPSBUT1RBTF9TVE9STV9EVVJBVElPTjtcbiAgcHVibGljIHNwZWVkTXVsdGlwbGllciA9IDE7XG4gIHB1YmxpYyBwYXVzZWQgPSB0cnVlO1xuXG4gIHB1YmxpYyBzaGlwczogU2hpcEVudGl0eVtdID0gW107XG4gIHB1YmxpYyBzZWxlY3RlZFNoaXBJZCA9ICdyaXZlci0xJztcbiAgcHVibGljIG9yZGVyU2NvcGU6IE9yZGVyU2NvcGUgPSAnc2VsZWN0ZWQnO1xuXG4gIC8vIEluc3RydW1lbnQgc3RhdGVzXG4gIHB1YmxpYyBiYXJvbWV0ZXJEcmlmdEhwYSA9IDA7XG4gIHB1YmxpYyBiYXJvbWV0ZXJOZWVkc0NhbGlicmF0aW9uID0gZmFsc2U7XG4gIHByaXZhdGUgbmV4dEJhcm9tZXRlckRyaWZ0VGltZSA9IDE2O1xuXG4gIHB1YmxpYyBjdXJyZW50c1VubG9ja2VkID0gZmFsc2U7XG4gIHB1YmxpYyBjdXJyZW50c092ZXJsYXlPbiA9IGZhbHNlO1xuXG4gIHB1YmxpYyBjb21wYXNzVW5sb2NrZWQgPSBmYWxzZTtcbiAgcHVibGljIGNvbXBhc3NFcnJvckRlZyA9IDA7XG4gIHB1YmxpYyBjb21wYXNzTmVlZHNBbGlnbm1lbnQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBuZXh0Q29tcGFzc0RyaWZ0VGltZSA9IDg0O1xuXG4gIC8vIEVkdWNhdGlvbmFsIHByb2dyZXNzaW9uXG4gIHB1YmxpYyB0dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICBwdWJsaWMgdHV0b3JpYWxTdGVwID0gMDtcbiAgcHVibGljIGFjdGl2ZUNvbmNlcHQ6IENvbmNlcHRJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNlZW5Db25jZXB0cyA9IG5ldyBTZXQ8Q29uY2VwdElkPigpO1xuICBwcml2YXRlIHJlc3VtZUFmdGVyTW9kYWwgPSBmYWxzZTtcblxuICAvLyBNZXRyaWNzXG4gIHB1YmxpYyBzaG9hbEdyb3VuZGluZ3MgPSAwO1xuICBwdWJsaWMgY2Fwc2l6ZXMgPSAwO1xuICBwdWJsaWMgZm9yZWNhc3RBY2N1cmFjeSA9IDEwMDtcbiAgcHJpdmF0ZSBhY2N1cmFjeVBlbmFsdHlBY2N1bSA9IDA7XG4gIHByaXZhdGUgY2FsaWJyYXRpb25Cb251cyA9IDA7XG4gIHByaXZhdGUgY3VycmVudFBoYXNlSW5kZXggPSAwO1xuICBwcml2YXRlIGxhc3RXaW5kR3VzdFNmeFRpbWUgPSAtMTA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnJlc2V0RmxlZXQoKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldEZsZWV0KCk6IHZvaWQge1xuICAgIHRoaXMudGltZSA9IDA7XG4gICAgdGhpcy5zcGVlZE11bHRpcGxpZXIgPSAxO1xuICAgIHRoaXMuY3VycmVudFBoYXNlSW5kZXggPSAwO1xuICAgIHRoaXMuYmFyb21ldGVyRHJpZnRIcGEgPSAwO1xuICAgIHRoaXMuYmFyb21ldGVyTmVlZHNDYWxpYnJhdGlvbiA9IGZhbHNlO1xuICAgIHRoaXMubmV4dEJhcm9tZXRlckRyaWZ0VGltZSA9IDE2O1xuICAgIHRoaXMuY3VycmVudHNVbmxvY2tlZCA9IGZhbHNlO1xuICAgIHRoaXMuY3VycmVudHNPdmVybGF5T24gPSBmYWxzZTtcbiAgICB0aGlzLmNvbXBhc3NVbmxvY2tlZCA9IGZhbHNlO1xuICAgIHRoaXMuY29tcGFzc0Vycm9yRGVnID0gMDtcbiAgICB0aGlzLmNvbXBhc3NOZWVkc0FsaWdubWVudCA9IGZhbHNlO1xuICAgIHRoaXMubmV4dENvbXBhc3NEcmlmdFRpbWUgPSA4NDtcbiAgICB0aGlzLnNob2FsR3JvdW5kaW5ncyA9IDA7XG4gICAgdGhpcy5jYXBzaXplcyA9IDA7XG4gICAgdGhpcy5mb3JlY2FzdEFjY3VyYWN5ID0gMTAwO1xuICAgIHRoaXMuYWNjdXJhY3lQZW5hbHR5QWNjdW0gPSAwO1xuICAgIHRoaXMuY2FsaWJyYXRpb25Cb251cyA9IDA7XG4gICAgdGhpcy5hY3RpdmVDb25jZXB0ID0gbnVsbDtcbiAgICB0aGlzLnNlZW5Db25jZXB0cy5jbGVhcigpO1xuICAgIHRoaXMub3JkZXJTY29wZSA9ICdzZWxlY3RlZCc7XG4gICAgdGhpcy5sYXN0V2luZEd1c3RTZnhUaW1lID0gLTEwO1xuXG4gICAgLy8gNiBGbGF0LUJvdHRvbWVkIFJpdmVyIENyYWZ0ICsgNCBEZWVwLURyYWZ0IFNlYWdvaW5nIFNoaXBzXG4gICAgY29uc3QgaW5pdGlhbFNwZWNzOiBBcnJheTx7XG4gICAgICBpZDogc3RyaW5nO1xuICAgICAgbmFtZTogc3RyaW5nO1xuICAgICAgaHVsbFR5cGU6ICdyaXZlcl9jcmFmdCcgfCAnc2VhZ29pbmcnO1xuICAgICAgeDogbnVtYmVyO1xuICAgICAgeTogbnVtYmVyO1xuICAgIH0+ID0gW1xuICAgICAgeyBpZDogJ3JpdmVyLTEnLCBuYW1lOiAnUml2ZXIgQmFyZ2UgIzEnLCBodWxsVHlwZTogJ3JpdmVyX2NyYWZ0JywgeDogMzUwLCB5OiA0OTUgfSxcbiAgICAgIHsgaWQ6ICdyaXZlci0yJywgbmFtZTogJ1JpdmVyIEJhcmdlICMyJywgaHVsbFR5cGU6ICdyaXZlcl9jcmFmdCcsIHg6IDQyMCwgeTogNTU1IH0sXG4gICAgICB7IGlkOiAncml2ZXItMycsIG5hbWU6ICdSaXZlciBCYXJnZSAjMycsIGh1bGxUeXBlOiAncml2ZXJfY3JhZnQnLCB4OiA1NDUsIHk6IDUxNSB9LFxuICAgICAgeyBpZDogJ3JpdmVyLTQnLCBuYW1lOiAnUml2ZXIgQmFyZ2UgIzQnLCBodWxsVHlwZTogJ3JpdmVyX2NyYWZ0JywgeDogNjQwLCB5OiA0NzUgfSxcbiAgICAgIHsgaWQ6ICdyaXZlci01JywgbmFtZTogJ1JpdmVyIEJhcmdlICM1JywgaHVsbFR5cGU6ICdyaXZlcl9jcmFmdCcsIHg6IDMxMCwgeTogMzgwIH0sXG4gICAgICB7IGlkOiAncml2ZXItNicsIG5hbWU6ICdSaXZlciBCYXJnZSAjNicsIGh1bGxUeXBlOiAncml2ZXJfY3JhZnQnLCB4OiA1OTAsIHk6IDQyNSB9LFxuICAgICAgeyBpZDogJ3NlYS0xJywgbmFtZTogJ1NlYWdvaW5nIEp1bmsgIzEnLCBodWxsVHlwZTogJ3NlYWdvaW5nJywgeDogNjY1LCB5OiAzMjUgfSxcbiAgICAgIHsgaWQ6ICdzZWEtMicsIG5hbWU6ICdTZWFnb2luZyBKdW5rICMyJywgaHVsbFR5cGU6ICdzZWFnb2luZycsIHg6IDc1MCwgeTogMzg1IH0sXG4gICAgICB7IGlkOiAnc2VhLTMnLCBuYW1lOiAnU2VhZ29pbmcgSnVuayAjMycsIGh1bGxUeXBlOiAnc2VhZ29pbmcnLCB4OiA3MDUsIHk6IDI2NSB9LFxuICAgICAgeyBpZDogJ3NlYS00JywgbmFtZTogJ1NlYWdvaW5nIEp1bmsgIzQnLCBodWxsVHlwZTogJ3NlYWdvaW5nJywgeDogODMwLCB5OiAzNDUgfVxuICAgIF07XG5cbiAgICB0aGlzLnNoaXBzID0gaW5pdGlhbFNwZWNzLm1hcCgoc3BlYykgPT4ge1xuICAgICAgY29uc3QgaXNSaXZlciA9IHNwZWMuaHVsbFR5cGUgPT09ICdyaXZlcl9jcmFmdCc7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpZDogc3BlYy5pZCxcbiAgICAgICAgbmFtZTogc3BlYy5uYW1lLFxuICAgICAgICBodWxsVHlwZTogc3BlYy5odWxsVHlwZSxcbiAgICAgICAgeDogc3BlYy54LFxuICAgICAgICB5OiBzcGVjLnksXG4gICAgICAgIHZ4OiAwLFxuICAgICAgICB2eTogMCxcbiAgICAgICAgaGVhZGluZzogLTAuNjUsXG4gICAgICAgIHRhcmdldFg6IHNwZWMueCxcbiAgICAgICAgdGFyZ2V0WTogc3BlYy55LFxuICAgICAgICBvcmRlcjogJ2FuY2hvcicsXG4gICAgICAgIHN0YXR1czogJ2FmbG9hdCcsXG4gICAgICAgIGRyYWZ0TWV0ZXJzOiBpc1JpdmVyID8gMS44IDogNS4yLFxuICAgICAgICB3aW5kYWdlOiBpc1JpdmVyID8gMS44NSA6IDAuOTIsXG4gICAgICAgIGtlZWxTdGFiaWxpdHk6IGlzUml2ZXIgPyAwLjQ0IDogMC45MixcbiAgICAgICAgc3RhYmlsaXR5OiAxMDAsXG4gICAgICAgIHdhdGVyRGVwdGg6IGdldFdhdGVyRGVwdGgoc3BlYy54LCBzcGVjLnkpLFxuICAgICAgICBzaGVsdGVyRmFjdG9yOiAwLFxuICAgICAgICBkcmlmdFZ4OiAwLFxuICAgICAgICBkcmlmdFZ5OiAwLFxuICAgICAgICB3YXJuaW5nVGV4dDogJydcbiAgICAgIH07XG4gICAgfSk7XG5cbiAgICB0aGlzLnNlbGVjdGVkU2hpcElkID0gJ3JpdmVyLTEnO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0UnVuKHNraXBUdXRvcmlhbCA9IGZhbHNlKTogdm9pZCB7XG4gICAgdGhpcy5yZXNldEZsZWV0KCk7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG5cbiAgICBpZiAoc2tpcFR1dG9yaWFsKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IFRVVE9SSUFMX1NURVBTLmxlbmd0aDtcbiAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSB0cnVlO1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAwO1xuICAgICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsQWN0aXZlKSByZXR1cm47XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndWlfY2xpY2snKTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCArPSAxO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA+PSBUVVRPUklBTF9TVEVQUy5sZW5ndGgpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdpc29iYXJzJyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBza2lwVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndWlfY2xpY2snKTtcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSBUVVRPUklBTF9TVEVQUy5sZW5ndGg7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckNvbmNlcHQoY29uY2VwdElkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWVuQ29uY2VwdHMuaGFzKGNvbmNlcHRJZCkgfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICghQ09OQ0VQVFNbY29uY2VwdElkXSkgcmV0dXJuO1xuICAgIHRoaXMuc2VlbkNvbmNlcHRzLmFkZChjb25jZXB0SWQpO1xuICAgIHRoaXMuYWN0aXZlQ29uY2VwdCA9IGNvbmNlcHRJZDtcbiAgICB0aGlzLnJlc3VtZUFmdGVyTW9kYWwgPSAhdGhpcy5wYXVzZWQ7XG4gICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BvcHVwX2NoaW1lJyk7XG4gICAgdGhpcy5lbWl0KCdjb25jZXB0VHJpZ2dlcmVkJywgY29uY2VwdElkKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgZGlzbWlzc0NvbmNlcHQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZUNvbmNlcHQpIHJldHVybjtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd1aV9jbGljaycpO1xuICAgIHRoaXMuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgaWYgKHRoaXMucmVzdW1lQWZ0ZXJNb2RhbCAmJiAhdGhpcy50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHNldFNwZWVkKG11bHRpcGxpZXI6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VpX2NsaWNrJyk7XG4gICAgaWYgKG11bHRpcGxpZXIgPD0gMCkge1xuICAgICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IG11bHRpcGxpZXI7XG4gICAgICBpZiAoIXRoaXMudHV0b3JpYWxBY3RpdmUgJiYgIXRoaXMuYWN0aXZlQ29uY2VwdCkge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgc2V0T3JkZXJTY29wZShzY29wZTogT3JkZXJTY29wZSk6IHZvaWQge1xuICAgIHRoaXMub3JkZXJTY29wZSA9IHNjb3BlO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VpX2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFNoaXAoc2hpcElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBmb3VuZCA9IHRoaXMuc2hpcHMuZmluZCgocykgPT4gcy5pZCA9PT0gc2hpcElkKTtcbiAgICBpZiAoIWZvdW5kKSByZXR1cm47XG4gICAgdGhpcy5zZWxlY3RlZFNoaXBJZCA9IGZvdW5kLmlkO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VpX2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGlzc3VlT3JkZXIob3JkZXI6IFNoaXBPcmRlciwgZXhwbGljaXRTY29wZT86IE9yZGVyU2NvcGUpOiB2b2lkIHtcbiAgICBjb25zdCBzY29wZSA9IGV4cGxpY2l0U2NvcGUgPz8gdGhpcy5vcmRlclNjb3BlO1xuICAgIGNvbnN0IHNlbGVjdGVkID0gdGhpcy5zaGlwcy5maW5kKChzKSA9PiBzLmlkID09PSB0aGlzLnNlbGVjdGVkU2hpcElkKSA/PyB0aGlzLnNoaXBzWzBdO1xuICAgIGlmICghc2VsZWN0ZWQpIHJldHVybjtcblxuICAgIGNvbnN0IHRhcmdldHMgPSB0aGlzLnNoaXBzLmZpbHRlcigocykgPT4ge1xuICAgICAgaWYgKHMuc3RhdHVzICE9PSAnYWZsb2F0JykgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKHNjb3BlID09PSAnYWxsJykgcmV0dXJuIHRydWU7XG4gICAgICBpZiAoc2NvcGUgPT09ICdjbGFzcycpIHJldHVybiBzLmh1bGxUeXBlID09PSBzZWxlY3RlZC5odWxsVHlwZTtcbiAgICAgIHJldHVybiBzLmlkID09PSBzZWxlY3RlZC5pZDtcbiAgICB9KTtcblxuICAgIGlmICh0YXJnZXRzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgdGFyZ2V0cy5mb3JFYWNoKChzaGlwLCBpZHgpID0+IHtcbiAgICAgIHNoaXAub3JkZXIgPSBvcmRlcjtcbiAgICAgIGNvbnN0IHNoaXBJZHggPSB0aGlzLnNoaXBzLmluZGV4T2Yoc2hpcCk7XG4gICAgICBpZiAob3JkZXIgPT09ICdzaGVsdGVyJykge1xuICAgICAgICBjb25zdCBzcG90ID0gTEVFV0FSRF9DT1ZFX1NQT1RTWyhzaGlwSWR4ICsgaWR4KSAlIExFRVdBUkRfQ09WRV9TUE9UUy5sZW5ndGhdO1xuICAgICAgICBzaGlwLnRhcmdldFggPSBzcG90Lng7XG4gICAgICAgIHNoaXAudGFyZ2V0WSA9IHNwb3QueTtcbiAgICAgIH0gZWxzZSBpZiAob3JkZXIgPT09ICdjaGFubmVsJykge1xuICAgICAgICBjb25zdCBzcG90ID0gREVFUF9DSEFOTkVMX1NQT1RTWyhzaGlwSWR4ICsgaWR4KSAlIERFRVBfQ0hBTk5FTF9TUE9UUy5sZW5ndGhdO1xuICAgICAgICBzaGlwLnRhcmdldFggPSBzcG90Lng7XG4gICAgICAgIHNoaXAudGFyZ2V0WSA9IHNwb3QueTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNoaXAudGFyZ2V0WCA9IHNoaXAueDtcbiAgICAgICAgc2hpcC50YXJnZXRZID0gc2hpcC55O1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnd2FybmluZ19iZWxsJyk7XG4gICAgY29uc3Qgb3JkZXJMYWJlbCA9XG4gICAgICBvcmRlciA9PT0gJ3NoZWx0ZXInXG4gICAgICAgID8gJ1NlZWsgTGVld2FyZCBTaGVsdGVyJ1xuICAgICAgICA6IG9yZGVyID09PSAnY2hhbm5lbCdcbiAgICAgICAgICA/ICdIb2xkIERlZXAgQ2hhbm5lbCdcbiAgICAgICAgICA6ICdEcm9wIEhlYXZ5IEFuY2hvcic7XG4gICAgY29uc3Qgc2NvcGVMYWJlbCA9XG4gICAgICBzY29wZSA9PT0gJ2FsbCdcbiAgICAgICAgPyAnZW50aXJlIGZsZWV0J1xuICAgICAgICA6IHNjb3BlID09PSAnY2xhc3MnXG4gICAgICAgICAgPyBzZWxlY3RlZC5odWxsVHlwZSA9PT0gJ3JpdmVyX2NyYWZ0J1xuICAgICAgICAgICAgPyAnYWxsIFJpdmVyIENyYWZ0J1xuICAgICAgICAgICAgOiAnYWxsIFNlYWdvaW5nIFNoaXBzJ1xuICAgICAgICAgIDogc2VsZWN0ZWQubmFtZTtcbiAgICB0aGlzLmVtaXQoJ2FsZXJ0JywgYFN0b3JtIFdhcm5pbmcgaXNzdWVkIHRvICR7c2NvcGVMYWJlbH06ICR7b3JkZXJMYWJlbH1gLCAnaW5mbycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBjYWxpYnJhdGVCYXJvbWV0ZXIoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmJhcm9tZXRlck5lZWRzQ2FsaWJyYXRpb24pIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VpX2NsaWNrJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuYmFyb21ldGVyRHJpZnRIcGEgPSAwO1xuICAgIHRoaXMuYmFyb21ldGVyTmVlZHNDYWxpYnJhdGlvbiA9IGZhbHNlO1xuICAgIHRoaXMuY2FsaWJyYXRpb25Cb251cyArPSAzO1xuICAgIHRoaXMubmV4dEJhcm9tZXRlckRyaWZ0VGltZSA9IHRoaXMudGltZSArIDI2ICsgKHRoaXMuY3VycmVudFBoYXNlSW5kZXggPT09IDIgPyAtNSA6IDApO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NhbGlicmF0ZScpO1xuICAgIHRoaXMuZW1pdCgnYWxlcnQnLCAnQmFyb21ldGVyIHJlY2FsaWJyYXRlZCEgSXNvYmFyIHByZXNzdXJlIGZvcmVjYXN0IHJlc3RvcmVkLicsICdpbmZvJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZUN1cnJlbnRzT3ZlcmxheSgpOiB2b2lkIHtcbiAgICB0aGlzLmN1cnJlbnRzT3ZlcmxheU9uID0gIXRoaXMuY3VycmVudHNPdmVybGF5T247XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndWlfY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgYWxpZ25Db21wYXNzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jb21wYXNzTmVlZHNBbGlnbm1lbnQpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VpX2NsaWNrJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuY29tcGFzc0Vycm9yRGVnID0gMDtcbiAgICB0aGlzLmNvbXBhc3NOZWVkc0FsaWdubWVudCA9IGZhbHNlO1xuICAgIHRoaXMuY2FsaWJyYXRpb25Cb251cyArPSA0O1xuICAgIHRoaXMubmV4dENvbXBhc3NEcmlmdFRpbWUgPSB0aGlzLnRpbWUgKyAxODtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYWxpYnJhdGUnKTtcbiAgICB0aGlzLmVtaXQoJ2FsZXJ0JywgJ01hZ25ldGljIGNvbXBhc3MgYWxpZ25lZCB0byBUcnVlIE5vcnRoISBEcmlmdCB2ZWN0b3JzIHJlc3RvcmVkLicsICdpbmZvJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRQaGFzZSgpIHtcbiAgICBmb3IgKGxldCBpID0gU1RPUk1fUEhBU0VTLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBpZiAodGhpcy50aW1lID49IFNUT1JNX1BIQVNFU1tpXS5zdGFydFRpbWUpIHtcbiAgICAgICAgcmV0dXJuIFNUT1JNX1BIQVNFU1tpXTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIFNUT1JNX1BIQVNFU1swXTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0U2Vjb25kczogbnVtYmVyLCBmb3JjZVN0ZXAgPSBmYWxzZSk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHRoaXMucGF1c2VkICYmICFmb3JjZVN0ZXApIHJldHVybjtcblxuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4xLCBNYXRoLm1heCgwLCBkdFNlY29uZHMpKSAqIChmb3JjZVN0ZXAgPyAxIDogdGhpcy5zcGVlZE11bHRpcGxpZXIpO1xuICAgIGlmIChkdCA8PSAwKSByZXR1cm47XG5cbiAgICB0aGlzLnRpbWUgPSBNYXRoLm1pbih0aGlzLmR1cmF0aW9uLCB0aGlzLnRpbWUgKyBkdCk7XG4gICAgY29uc3QgcGhhc2UgPSB0aGlzLmdldEN1cnJlbnRQaGFzZSgpO1xuXG4gICAgLy8gQ2hlY2sgcGhhc2UgdHJhbnNpdGlvbnNcbiAgICBpZiAocGhhc2UuaW5kZXggIT09IHRoaXMuY3VycmVudFBoYXNlSW5kZXgpIHtcbiAgICAgIHRoaXMuY3VycmVudFBoYXNlSW5kZXggPSBwaGFzZS5pbmRleDtcbiAgICAgIHRoaXMuZW1pdCgncGhhc2VDaGFuZ2VkJywgcGhhc2UuaW5kZXgsIHBoYXNlLm5hbWUpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2luZF9ndXN0Jyk7XG4gICAgICBpZiAocGhhc2UuaW5kZXggPT09IDEpIHtcbiAgICAgICAgdGhpcy5jdXJyZW50c1VubG9ja2VkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5jdXJyZW50c092ZXJsYXlPbiA9IHRydWU7XG4gICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ29jZWFuX2N1cnJlbnRzJyk7XG4gICAgICB9IGVsc2UgaWYgKHBoYXNlLmluZGV4ID09PSAyKSB7XG4gICAgICAgIHRoaXMuY29tcGFzc1VubG9ja2VkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5jb21wYXNzTmVlZHNBbGlnbm1lbnQgPSB0cnVlO1xuICAgICAgICB0aGlzLmNvbXBhc3NFcnJvckRlZyA9IDI2O1xuICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdtYWduZXRpY19jb21wYXNzJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVHJpZ2dlciBQaGFzZSAxIGNvbmNlcHRzIG9yZ2FuaWNhbGx5XG4gICAgaWYgKHRoaXMudGltZSA+PSA2ICYmICF0aGlzLnNlZW5Db25jZXB0cy5oYXMoJ3dpbmRfc2hlbHRlcicpKSB7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCd3aW5kX3NoZWx0ZXInKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMudGltZSA+PSAxNCAmJiAhdGhpcy5zZWVuQ29uY2VwdHMuaGFzKCdkcmFmdF9zaG9hbHMnKSkge1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnZHJhZnRfc2hvYWxzJyk7XG4gICAgfVxuXG4gICAgLy8gQmFyb21ldGVyIGNhbGlicmF0aW9uIGRyaWZ0XG4gICAgaWYgKCF0aGlzLmJhcm9tZXRlck5lZWRzQ2FsaWJyYXRpb24gJiYgdGhpcy50aW1lID49IHRoaXMubmV4dEJhcm9tZXRlckRyaWZ0VGltZSkge1xuICAgICAgdGhpcy5iYXJvbWV0ZXJOZWVkc0NhbGlicmF0aW9uID0gdHJ1ZTtcbiAgICAgIHRoaXMuYmFyb21ldGVyRHJpZnRIcGEgPSAxMSArIHRoaXMuY3VycmVudFBoYXNlSW5kZXggKiA0O1xuICAgICAgdGhpcy5lbWl0KCdhbGVydCcsICdSYXBpZCBwcmVzc3VyZSBkcm9wISBDbGljayBcIkNhbGlicmF0ZSBCYXJvbWV0ZXJcIiB0byBmaXggZ2F1Z2UgZHJpZnQuJywgJ3dhcm4nKTtcbiAgICB9XG5cbiAgICAvLyBDb21wYXNzIG1hZ25ldGljIGRyaWZ0IGluIFBoYXNlIDNcbiAgICBpZiAoXG4gICAgICB0aGlzLmNvbXBhc3NVbmxvY2tlZCAmJlxuICAgICAgIXRoaXMuY29tcGFzc05lZWRzQWxpZ25tZW50ICYmXG4gICAgICB0aGlzLnRpbWUgPj0gdGhpcy5uZXh0Q29tcGFzc0RyaWZ0VGltZVxuICAgICkge1xuICAgICAgdGhpcy5jb21wYXNzTmVlZHNBbGlnbm1lbnQgPSB0cnVlO1xuICAgICAgdGhpcy5jb21wYXNzRXJyb3JEZWcgPSAoTWF0aC5zaW4odGhpcy50aW1lKSA+PSAwID8gMSA6IC0xKSAqIDI4O1xuICAgICAgdGhpcy5lbWl0KCdhbGVydCcsICdTdG9ybSBzcXVhbGwgc2NyYW1ibGVkIG1hZ25ldGljIGJlYXJpbmdzISBDbGljayBcIkFsaWduIENvbXBhc3NcIi4nLCAnd2FybicpO1xuICAgIH1cblxuICAgIC8vIEFjY3VyYWN5IGRlZ3JhZGF0aW9uIGlmIGluc3RydW1lbnRzIHN0YXkgdW5jYWxpYnJhdGVkXG4gICAgaWYgKHRoaXMuYmFyb21ldGVyTmVlZHNDYWxpYnJhdGlvbikge1xuICAgICAgdGhpcy5hY2N1cmFjeVBlbmFsdHlBY2N1bSArPSBkdCAqIDAuNTU7XG4gICAgfVxuICAgIGlmICh0aGlzLmNvbXBhc3NOZWVkc0FsaWdubWVudCkge1xuICAgICAgdGhpcy5hY2N1cmFjeVBlbmFsdHlBY2N1bSArPSBkdCAqIDAuNzU7XG4gICAgfVxuICAgIHRoaXMuZm9yZWNhc3RBY2N1cmFjeSA9IE1hdGgubWF4KFxuICAgICAgMzUsXG4gICAgICBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoMTAwIC0gdGhpcy5hY2N1cmFjeVBlbmFsdHlBY2N1bSArIHRoaXMuY2FsaWJyYXRpb25Cb251cykpXG4gICAgKTtcblxuICAgIC8vIEFtYmllbnQgd2luZCBndXN0IHNvdW5kIG9jY2FzaW9uYWxseSBkdXJpbmcgc3Ryb25nIHBoYXNlc1xuICAgIGlmIChwaGFzZS5pbmRleCA+PSAxICYmIHRoaXMudGltZSAtIHRoaXMubGFzdFdpbmRHdXN0U2Z4VGltZSA+IDE3KSB7XG4gICAgICB0aGlzLmxhc3RXaW5kR3VzdFNmeFRpbWUgPSB0aGlzLnRpbWU7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd3aW5kX2d1c3QnKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgc2hpcHNcbiAgICBjb25zdCBwcm9ncmVzczAxID0gdGhpcy50aW1lIC8gdGhpcy5kdXJhdGlvbjtcbiAgICBjb25zdCBleWUgPSBnZXRUeXBob29uRXllUG9zaXRpb24ocHJvZ3Jlc3MwMSk7XG4gICAgY29uc3Qgd2luZEtub3RzTm93ID0gdGhpcy5nZXRJbnRlcnBvbGF0ZWRXaW5kS25vdHMoKTtcbiAgICBjb25zdCBjdXJyZW50U3RyZW5ndGhOb3cgPSB0aGlzLmdldEludGVycG9sYXRlZEN1cnJlbnRTdHJlbmd0aCgpO1xuXG4gICAgZm9yIChjb25zdCBzaGlwIG9mIHRoaXMuc2hpcHMpIHtcbiAgICAgIGlmIChzaGlwLnN0YXR1cyAhPT0gJ2FmbG9hdCcpIHtcbiAgICAgICAgc2hpcC52eCA9IDA7XG4gICAgICAgIHNoaXAudnkgPSAwO1xuICAgICAgICBzaGlwLmRyaWZ0VnggPSAwO1xuICAgICAgICBzaGlwLmRyaWZ0VnkgPSAwO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgd2luZCA9IGdldFdpbmRWZWN0b3Ioc2hpcC54LCBzaGlwLnksIGV5ZS54LCBleWUueSwgd2luZEtub3RzTm93KTtcbiAgICAgIGNvbnN0IGN1cnJlbnQgPSBnZXRDdXJyZW50VmVjdG9yKHNoaXAueCwgc2hpcC55LCB0aGlzLnRpbWUsIGN1cnJlbnRTdHJlbmd0aE5vdyk7XG4gICAgICBzaGlwLnNoZWx0ZXJGYWN0b3IgPSB3aW5kLnNoZWx0ZXI7XG5cbiAgICAgIC8vIEFuY2hvciByZXNpc3RhbmNlXG4gICAgICBjb25zdCBhbmNob3JGYWN0b3IgPSBzaGlwLm9yZGVyID09PSAnYW5jaG9yJyA/IDAuMzQgOiAwLjc1O1xuXG4gICAgICAvLyBXaW5kIHB1c2ggc2NhbGVkIGJ5IGh1bGwgd2luZGFnZSAoZmxhdC1ib3R0b21lZCByaXZlciBjcmFmdCBkcmlmdCBtdWNoIGhhcmRlciEpXG4gICAgICBjb25zdCB3aW5kUHVzaFggPSB3aW5kLnZ4ICogMC4zNiAqIHNoaXAud2luZGFnZSAqIGFuY2hvckZhY3RvcjtcbiAgICAgIGNvbnN0IHdpbmRQdXNoWSA9IHdpbmQudnkgKiAwLjM2ICogc2hpcC53aW5kYWdlICogYW5jaG9yRmFjdG9yO1xuXG4gICAgICAvLyBPY2VhbiBjdXJyZW50IHB1c2hcbiAgICAgIGNvbnN0IGN1cnJQdXNoWCA9IGN1cnJlbnQudnggKiAwLjcyICogKHNoaXAub3JkZXIgPT09ICdhbmNob3InID8gMC40NSA6IDAuOSk7XG4gICAgICBjb25zdCBjdXJyUHVzaFkgPSBjdXJyZW50LnZ5ICogMC43MiAqIChzaGlwLm9yZGVyID09PSAnYW5jaG9yJyA/IDAuNDUgOiAwLjkpO1xuXG4gICAgICAvLyBTdGVlcmluZyBwcm9wdWxzaW9uIHRvd2FyZCB0YXJnZXQgem9uZSB3aGVuIG9yZGVyZWQgdG8gc2hlbHRlciBvciBkZWVwIGNoYW5uZWxcbiAgICAgIGxldCBzdGVlclggPSAwO1xuICAgICAgbGV0IHN0ZWVyWSA9IDA7XG4gICAgICBpZiAoc2hpcC5vcmRlciA9PT0gJ3NoZWx0ZXInIHx8IHNoaXAub3JkZXIgPT09ICdjaGFubmVsJykge1xuICAgICAgICBjb25zdCBkeCA9IHNoaXAudGFyZ2V0WCAtIHNoaXAueDtcbiAgICAgICAgY29uc3QgZHkgPSBzaGlwLnRhcmdldFkgLSBzaGlwLnk7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICAgIGlmIChkaXN0ID4gMTQpIHtcbiAgICAgICAgICBjb25zdCBiYXNlU3BlZWQgPSBzaGlwLmh1bGxUeXBlID09PSAnc2VhZ29pbmcnID8gNDIgOiAzNDtcbiAgICAgICAgICAvLyBDb21wYXNzIGVycm9yIHNsaWdodGx5IGRlZmxlY3RzIG5hdmlnYXRpb24gaW4gUGhhc2UgM1xuICAgICAgICAgIGNvbnN0IGVyclJhZCA9ICh0aGlzLmNvbXBhc3NFcnJvckRlZyAqIE1hdGguUEkpIC8gMTgwO1xuICAgICAgICAgIGNvbnN0IHJhd0FuZ2xlID0gTWF0aC5hdGFuMihkeSwgZHgpICsgZXJyUmFkICogMC40NTtcbiAgICAgICAgICBzdGVlclggPSBNYXRoLmNvcyhyYXdBbmdsZSkgKiBiYXNlU3BlZWQ7XG4gICAgICAgICAgc3RlZXJZID0gTWF0aC5zaW4ocmF3QW5nbGUpICogYmFzZVNwZWVkO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIEdlbnRsZSBpc2xhbmQgbGFuZCBhdm9pZGFuY2UgcmVwdWxzaW9uIHNvIHN0ZWVyaW5nIHNoaXBzIGN1cnZlIGNsZWFubHkgYXJvdW5kIGNsaWZmc1xuICAgICAgY29uc3QgcmVsSXggPSBzaGlwLnggLSBJU0xBTkRfQ0VOVEVSLng7XG4gICAgICBjb25zdCByZWxJeSA9IHNoaXAueSAtIElTTEFORF9DRU5URVIueTtcbiAgICAgIGNvbnN0IGRpc3RJID0gTWF0aC5oeXBvdChyZWxJeCwgcmVsSXkpO1xuICAgICAgaWYgKGRpc3RJIDwgMTI1ICYmIGRpc3RJID4gMSAmJiBzaGlwLm9yZGVyICE9PSAnYW5jaG9yJykge1xuICAgICAgICBjb25zdCBjb3ZlRGlzdCA9IE1hdGguaHlwb3Qoc2hpcC54IC0gKElTTEFORF9DRU5URVIueCArIDcyKSwgc2hpcC55IC0gKElTTEFORF9DRU5URVIueSAtIDYwKSk7XG4gICAgICAgIGlmIChjb3ZlRGlzdCA+IDY4KSB7XG4gICAgICAgICAgY29uc3QgcHVzaCA9ICgoMTI1IC0gZGlzdEkpIC8gMTI1KSAqIDM0O1xuICAgICAgICAgIHN0ZWVyWCArPSAocmVsSXggLyBkaXN0SSkgKiBwdXNoO1xuICAgICAgICAgIHN0ZWVyWSArPSAocmVsSXkgLyBkaXN0SSkgKiBwdXNoO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHNoaXAuZHJpZnRWeCA9IHdpbmRQdXNoWCArIGN1cnJQdXNoWDtcbiAgICAgIHNoaXAuZHJpZnRWeSA9IHdpbmRQdXNoWSArIGN1cnJQdXNoWTtcblxuICAgICAgY29uc3QgdG90YWxWeCA9IHNoaXAuZHJpZnRWeCArIHN0ZWVyWDtcbiAgICAgIGNvbnN0IHRvdGFsVnkgPSBzaGlwLmRyaWZ0VnkgKyBzdGVlclk7XG5cbiAgICAgIHNoaXAudnggPSBzaGlwLnZ4ICogMC44ICsgdG90YWxWeCAqIDAuMjtcbiAgICAgIHNoaXAudnkgPSBzaGlwLnZ5ICogMC44ICsgdG90YWxWeSAqIDAuMjtcblxuICAgICAgY29uc3QgbmV4dFggPSBNYXRoLm1heCg0OCwgTWF0aC5taW4oV09STERfV0lEVEggLSA0OCwgc2hpcC54ICsgc2hpcC52eCAqIGR0KSk7XG4gICAgICBjb25zdCBuZXh0WSA9IE1hdGgubWF4KDY0LCBNYXRoLm1pbihXT1JMRF9IRUlHSFQgLSA1NCwgc2hpcC55ICsgc2hpcC52eSAqIGR0KSk7XG5cbiAgICAgIC8vIEtlZXAgb2ZmIHNvbGlkIGlzbGFuZC9tYWlubGFuZCBjbGlmZnMgKHRyZWF0IGNsaWZmIGhpdCBhcyBzaG9hbCBncm91bmRpbmcgaWYgcHVzaGVkIGhhcmQpXG4gICAgICBpZiAoIWlzT25UYWthc2hpbWFMYW5kKG5leHRYLCBuZXh0WSkgJiYgIWlzT25LeXVzaHVMYW5kKG5leHRYLCBuZXh0WSkpIHtcbiAgICAgICAgc2hpcC54ID0gbmV4dFg7XG4gICAgICAgIHNoaXAueSA9IG5leHRZO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBzcGVlZCA9IE1hdGguaHlwb3Qoc2hpcC52eCwgc2hpcC52eSk7XG4gICAgICBpZiAoc3BlZWQgPiA0KSB7XG4gICAgICAgIGNvbnN0IHRhcmdldEFuZ2xlID0gTWF0aC5hdGFuMihzaGlwLnZ5LCBzaGlwLnZ4KTtcbiAgICAgICAgbGV0IGRpZmYgPSB0YXJnZXRBbmdsZSAtIHNoaXAuaGVhZGluZztcbiAgICAgICAgd2hpbGUgKGRpZmYgPiBNYXRoLlBJKSBkaWZmIC09IE1hdGguUEkgKiAyO1xuICAgICAgICB3aGlsZSAoZGlmZiA8IC1NYXRoLlBJKSBkaWZmICs9IE1hdGguUEkgKiAyO1xuICAgICAgICBzaGlwLmhlYWRpbmcgKz0gZGlmZiAqIE1hdGgubWluKDEsIGR0ICogMy41KTtcbiAgICAgIH1cblxuICAgICAgLy8gV2F0ZXIgZGVwdGggJiBzaG9hbCBncm91bmRpbmcgY2hlY2tcbiAgICAgIHNoaXAud2F0ZXJEZXB0aCA9IGdldFdhdGVyRGVwdGgoc2hpcC54LCBzaGlwLnkpO1xuICAgICAgc2hpcC53YXJuaW5nVGV4dCA9ICcnO1xuXG4gICAgICBpZiAoc2hpcC53YXRlckRlcHRoIDwgc2hpcC5kcmFmdE1ldGVycyArIDAuMTUpIHtcbiAgICAgICAgc2hpcC5zdGF0dXMgPSAnZ3JvdW5kZWQnO1xuICAgICAgICBzaGlwLnN0YWJpbGl0eSA9IDA7XG4gICAgICAgIHNoaXAud2FybmluZ1RleHQgPSAnR1JPVU5ERUQnO1xuICAgICAgICB0aGlzLnNob2FsR3JvdW5kaW5ncyArPSAxO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzaG9hbF9jcnVuY2gnKTtcbiAgICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAgICdhbGVydCcsXG4gICAgICAgICAgYCR7c2hpcC5uYW1lfSAoJHtzaGlwLmRyYWZ0TWV0ZXJzLnRvRml4ZWQoMSl9bSBkcmFmdCkgcmFuIGFncm91bmQgb24gYSAke3NoaXAud2F0ZXJEZXB0aC50b0ZpeGVkKDEpfW0gc2hvYWwhYCxcbiAgICAgICAgICAnZGFuZ2VyJ1xuICAgICAgICApO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH0gZWxzZSBpZiAoc2hpcC53YXRlckRlcHRoIDwgc2hpcC5kcmFmdE1ldGVycyArIDEuNikge1xuICAgICAgICBzaGlwLndhcm5pbmdUZXh0ID0gJ1NIT0FMISc7XG4gICAgICB9XG5cbiAgICAgIC8vIEh1bGwgc3RhYmlsaXR5IC8gY2Fwc2l6ZSBwaHlzaWNzXG4gICAgICAvLyBFeHBvc2VkIGhpZ2ggd2luZCBzdHJlc3NlcyBmbGF0LWJvdHRvbWVkIHJpdmVyIGNyYWZ0IHNldmVyZWx5OyBsZWV3YXJkIHNoZWx0ZXIgcmVjb3ZlcnMgc3RhYmlsaXR5IVxuICAgICAgY29uc3QgZWZmZWN0aXZlV2luZCA9IHdpbmQuc3BlZWRLbm90cztcbiAgICAgIGNvbnN0IHNhZmVUaHJlc2hvbGQgPSBzaGlwLmh1bGxUeXBlID09PSAncml2ZXJfY3JhZnQnID8gMzAgOiA3MjtcbiAgICAgIGlmIChlZmZlY3RpdmVXaW5kID4gc2FmZVRocmVzaG9sZCkge1xuICAgICAgICBjb25zdCBleGNlc3MgPSBlZmZlY3RpdmVXaW5kIC0gc2FmZVRocmVzaG9sZDtcbiAgICAgICAgY29uc3QgZHJhaW5SYXRlID0gKGV4Y2VzcyAqIDAuMTQ1ICogc2hpcC53aW5kYWdlKSAvIHNoaXAua2VlbFN0YWJpbGl0eTtcbiAgICAgICAgY29uc3QgYW5jaG9yTWl0aWdhdGlvbiA9IHNoaXAub3JkZXIgPT09ICdhbmNob3InID8gMC43MiA6IDEuMDtcbiAgICAgICAgc2hpcC5zdGFiaWxpdHkgPSBNYXRoLm1heCgwLCBzaGlwLnN0YWJpbGl0eSAtIGRyYWluUmF0ZSAqIGFuY2hvck1pdGlnYXRpb24gKiBkdCk7XG4gICAgICAgIGlmIChzaGlwLnN0YWJpbGl0eSA8IDQ1ICYmICFzaGlwLndhcm5pbmdUZXh0KSB7XG4gICAgICAgICAgc2hpcC53YXJuaW5nVGV4dCA9ICdDQVBTSVpFIFJJU0snO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBSZWNvdmVyIHN0YWJpbGl0eSBzbG93bHkgaW4gY2FsbS9zaGVsdGVyZWQgd2F0ZXJzXG4gICAgICAgIHNoaXAuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCBzaGlwLnN0YWJpbGl0eSArIGR0ICogNC41KTtcbiAgICAgIH1cblxuICAgICAgaWYgKHNoaXAuc3RhYmlsaXR5IDw9IDApIHtcbiAgICAgICAgc2hpcC5zdGF0dXMgPSAnY2Fwc2l6ZWQnO1xuICAgICAgICBzaGlwLndhcm5pbmdUZXh0ID0gJ0NBUFNJWkVEJztcbiAgICAgICAgdGhpcy5jYXBzaXplcyArPSAxO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYXBzaXplX3NwbGFzaCcpO1xuICAgICAgICB0aGlzLmVtaXQoXG4gICAgICAgICAgJ2FsZXJ0JyxcbiAgICAgICAgICBgJHtzaGlwLm5hbWV9IGNhcHNpemVkIGluICR7TWF0aC5yb3VuZChlZmZlY3RpdmVXaW5kKX0ga3QgdHlwaG9vbiBndXN0cyFgLFxuICAgICAgICAgICdkYW5nZXInXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgZW5kLW9mLXN0b3JtIG9yIGFsbC1zaGlwcy1sb3N0XG4gICAgY29uc3QgYWxpdmVDb3VudCA9IHRoaXMuc2hpcHMuZmlsdGVyKChzKSA9PiBzLnN0YXR1cyA9PT0gJ2FmbG9hdCcpLmxlbmd0aDtcbiAgICBpZiAodGhpcy50aW1lID49IHRoaXMuZHVyYXRpb24gfHwgYWxpdmVDb3VudCA9PT0gMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICAgIHRoaXMuZW1pdCgnZ2FtZU92ZXInLCBzbmFwKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgc25hcCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGdldEludGVycG9sYXRlZFByZXNzdXJlKCk6IG51bWJlciB7XG4gICAgY29uc3QgcCA9IHRoaXMudGltZSAvIHRoaXMuZHVyYXRpb247XG4gICAgLy8gU21vb3RoIGRyb3AgZnJvbSAxMDA2IGhQYSBkb3duIHRvIDk0NCBoUGFcbiAgICByZXR1cm4gTWF0aC5yb3VuZCgoMTAwNiAtIHAgKiA2MikgKiAxMCkgLyAxMDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRJbnRlcnBvbGF0ZWRXaW5kS25vdHMoKTogbnVtYmVyIHtcbiAgICBjb25zdCBwID0gdGhpcy50aW1lIC8gdGhpcy5kdXJhdGlvbjtcbiAgICByZXR1cm4gMjQgKyBwICogNzY7XG4gIH1cblxuICBwdWJsaWMgZ2V0SW50ZXJwb2xhdGVkQ3VycmVudFN0cmVuZ3RoKCk6IG51bWJlciB7XG4gICAgaWYgKHRoaXMudGltZSA8IDM4KSByZXR1cm4gMC4xO1xuICAgIGNvbnN0IHQgPSBNYXRoLm1pbigxLCAodGhpcy50aW1lIC0gMzgpIC8gNTIpO1xuICAgIHJldHVybiAwLjEgKyB0ICogMC45NTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBTaW1TbmFwc2hvdCB7XG4gICAgY29uc3QgcGhhc2UgPSB0aGlzLmdldEN1cnJlbnRQaGFzZSgpO1xuICAgIGNvbnN0IHByb2dyZXNzMDEgPSB0aGlzLnRpbWUgLyB0aGlzLmR1cmF0aW9uO1xuICAgIGNvbnN0IGV5ZSA9IGdldFR5cGhvb25FeWVQb3NpdGlvbihwcm9ncmVzczAxKTtcbiAgICBjb25zdCBjZW50cmFsUHJlc3N1cmUgPSB0aGlzLmdldEludGVycG9sYXRlZFByZXNzdXJlKCk7XG4gICAgY29uc3QgZGlzcGxheWVkUHJlc3N1cmUgPSBNYXRoLnJvdW5kKChjZW50cmFsUHJlc3N1cmUgKyB0aGlzLmJhcm9tZXRlckRyaWZ0SHBhKSAqIDEwKSAvIDEwO1xuXG4gICAgY29uc3Qgc2hpcHNUb3RhbCA9IHRoaXMuc2hpcHMubGVuZ3RoO1xuICAgIGNvbnN0IHNoaXBzQWZsb2F0ID0gdGhpcy5zaGlwcy5maWx0ZXIoKHMpID0+IHMuc3RhdHVzID09PSAnYWZsb2F0JykubGVuZ3RoO1xuICAgIGNvbnN0IHJpdmVyU2hpcHMgPSB0aGlzLnNoaXBzLmZpbHRlcigocykgPT4gcy5odWxsVHlwZSA9PT0gJ3JpdmVyX2NyYWZ0Jyk7XG4gICAgY29uc3Qgc2VhU2hpcHMgPSB0aGlzLnNoaXBzLmZpbHRlcigocykgPT4gcy5odWxsVHlwZSA9PT0gJ3NlYWdvaW5nJyk7XG4gICAgY29uc3Qgcml2ZXJBZmxvYXQgPSByaXZlclNoaXBzLmZpbHRlcigocykgPT4gcy5zdGF0dXMgPT09ICdhZmxvYXQnKS5sZW5ndGg7XG4gICAgY29uc3Qgc2VhZ29pbmdBZmxvYXQgPSBzZWFTaGlwcy5maWx0ZXIoKHMpID0+IHMuc3RhdHVzID09PSAnYWZsb2F0JykubGVuZ3RoO1xuICAgIGNvbnN0IGZsZWV0U3Vydml2YWxQY3QgPSBNYXRoLnJvdW5kKChzaGlwc0FmbG9hdCAvIE1hdGgubWF4KDEsIHNoaXBzVG90YWwpKSAqIDEwMCk7XG4gICAgY29uc3Qgc2NvcmUgPSBNYXRoLnJvdW5kKGZsZWV0U3Vydml2YWxQY3QgKiAxMCArIHRoaXMuZm9yZWNhc3RBY2N1cmFjeSAqIDUpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICB0aW1lOiB0aGlzLnRpbWUsXG4gICAgICBkdXJhdGlvbjogdGhpcy5kdXJhdGlvbixcbiAgICAgIHBoYXNlSW5kZXg6IHBoYXNlLmluZGV4LFxuICAgICAgcGhhc2VOYW1lOiBwaGFzZS5uYW1lLFxuICAgICAgc3BlZWRNdWx0aXBsaWVyOiB0aGlzLnNwZWVkTXVsdGlwbGllcixcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBjZW50cmFsUHJlc3N1cmVIcGE6IGNlbnRyYWxQcmVzc3VyZSxcbiAgICAgIGRpc3BsYXllZFByZXNzdXJlSHBhOiBkaXNwbGF5ZWRQcmVzc3VyZSxcbiAgICAgIGJhcm9tZXRlckRyaWZ0SHBhOiB0aGlzLmJhcm9tZXRlckRyaWZ0SHBhLFxuICAgICAgYmFyb21ldGVyTmVlZHNDYWxpYnJhdGlvbjogdGhpcy5iYXJvbWV0ZXJOZWVkc0NhbGlicmF0aW9uLFxuICAgICAgY3VycmVudHNVbmxvY2tlZDogdGhpcy5jdXJyZW50c1VubG9ja2VkLFxuICAgICAgY3VycmVudHNPdmVybGF5T246IHRoaXMuY3VycmVudHNPdmVybGF5T24sXG4gICAgICBjb21wYXNzVW5sb2NrZWQ6IHRoaXMuY29tcGFzc1VubG9ja2VkLFxuICAgICAgY29tcGFzc0Vycm9yRGVnOiB0aGlzLmNvbXBhc3NFcnJvckRlZyxcbiAgICAgIGNvbXBhc3NOZWVkc0FsaWdubWVudDogdGhpcy5jb21wYXNzTmVlZHNBbGlnbm1lbnQsXG4gICAgICBjbG91ZE9ic2N1cmF0aW9uOiBwaGFzZS5jbG91ZE9ic2N1cmF0aW9uLFxuICAgICAgZXllWDogZXllLngsXG4gICAgICBleWVZOiBleWUueSxcbiAgICAgIHdpbmRLbm90czogTWF0aC5yb3VuZCh0aGlzLmdldEludGVycG9sYXRlZFdpbmRLbm90cygpKSxcbiAgICAgIGZsZWV0U3Vydml2YWxQY3QsXG4gICAgICBzaGlwc0FmbG9hdCxcbiAgICAgIHNoaXBzVG90YWwsXG4gICAgICByaXZlckFmbG9hdCxcbiAgICAgIHJpdmVyVG90YWw6IHJpdmVyU2hpcHMubGVuZ3RoLFxuICAgICAgc2VhZ29pbmdBZmxvYXQsXG4gICAgICBzZWFnb2luZ1RvdGFsOiBzZWFTaGlwcy5sZW5ndGgsXG4gICAgICBzaG9hbEdyb3VuZGluZ3M6IHRoaXMuc2hvYWxHcm91bmRpbmdzLFxuICAgICAgY2Fwc2l6ZXM6IHRoaXMuY2Fwc2l6ZXMsXG4gICAgICBmb3JlY2FzdEFjY3VyYWN5OiB0aGlzLmZvcmVjYXN0QWNjdXJhY3ksXG4gICAgICBzZWxlY3RlZFNoaXBJZDogdGhpcy5zZWxlY3RlZFNoaXBJZCxcbiAgICAgIG9yZGVyU2NvcGU6IHRoaXMub3JkZXJTY29wZSxcbiAgICAgIHR1dG9yaWFsQWN0aXZlOiB0aGlzLnR1dG9yaWFsQWN0aXZlLFxuICAgICAgdHV0b3JpYWxTdGVwOiB0aGlzLnR1dG9yaWFsU3RlcCxcbiAgICAgIGFjdGl2ZUNvbmNlcHQ6IHRoaXMuYWN0aXZlQ29uY2VwdCxcbiAgICAgIHNjb3JlXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBDT05DRVBUUywgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuLi9kYXRhL2NvbmNlcHRzJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4uL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgeyBGbGVldFNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uL2ZsZWV0U2ltJztcbmltcG9ydCB7IENvbmNlcHRJZCwgU2F2ZWRSZWNvcmQsIFNoaXBPcmRlciwgU2ltU25hcHNob3QgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IFJFQ09SRF9LRVkgPSAndGFrYXNoaW1hXzEyODFfcmVjb3JkJztcbmNvbnN0IERFRkFVTFRfUkVDT1JEOiBTYXZlZFJlY29yZCA9IHtcbiAgYmVzdFN1cnZpdmFsUGN0OiAwLFxuICBiZXN0QWNjdXJhY3k6IDAsXG4gIGJlc3RTY29yZTogMCxcbiAgcnVuc0NvbXBsZXRlZDogMFxufTtcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogRmxlZXRTaW11bGF0aW9uO1xuICBwcml2YXRlIHNvdW5kOiBTb3VuZE1hbmFnZXI7XG4gIHByaXZhdGUgcmVjb3JkOiBTYXZlZFJlY29yZCA9IHsgLi4uREVGQVVMVF9SRUNPUkQgfTtcbiAgcHJpdmF0ZSBhbGVydFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwYXVzZWRCZWZvcmVHbG9zc2FyeSA9IGZhbHNlO1xuXG4gIC8vIERPTSByZWZzXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgdGl0bGVCZXN0UmVjb3JkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWJlc3QtcmVjb3JkJykhO1xuICBwcml2YXRlIHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290JykhO1xuICBwcml2YXRlIGh1ZFBoYXNlTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXBoYXNlLWxhYmVsJykhO1xuICBwcml2YXRlIGh1ZFBoYXNlTmFtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcGhhc2UtbmFtZScpITtcbiAgcHJpdmF0ZSBodWRQaGFzZUJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcGhhc2UtYmFyJykhO1xuICBwcml2YXRlIGh1ZFByZXNzdXJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1wcmVzc3VyZScpITtcbiAgcHJpdmF0ZSBodWRTdXJ2aXZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3Vydml2YWwnKSE7XG4gIHByaXZhdGUgaHVkQWNjdXJhY3kgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWFjY3VyYWN5JykhO1xuICBwcml2YXRlIGFsZXJ0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsZXJ0LWJhbm5lcicpITtcblxuICBwcml2YXRlIGJ0blNwZWVkUGF1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLXBhdXNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3BlZWQxeCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMXgnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZDJ4ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZC0yeCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHNoaXBOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NoaXAtbmFtZScpITtcbiAgcHJpdmF0ZSBzaGlwVHlwZVRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaGlwLXR5cGUtdGFnJykhO1xuICBwcml2YXRlIHNoaXBEcmFmdERlcHRoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NoaXAtZHJhZnQtZGVwdGgnKSE7XG4gIHByaXZhdGUgc2hpcFN0YWJpbGl0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaGlwLXN0YWJpbGl0eScpITtcbiAgcHJpdmF0ZSBzaGlwT3JkZXJSZWFkb3V0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NoaXAtb3JkZXItcmVhZG91dCcpITtcblxuICBwcml2YXRlIHNjb3BlU2VsZWN0ZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NvcGUtc2VsZWN0ZWQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzY29wZUNsYXNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Njb3BlLWNsYXNzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgc2NvcGVBbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NvcGUtYWxsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBvcmRlclNoZWx0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3JkZXItc2hlbHRlcicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG9yZGVyQW5jaG9yID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29yZGVyLWFuY2hvcicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG9yZGVyQ2hhbm5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvcmRlci1jaGFubmVsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5DYWxpYnJhdGVCYXJvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jYWxpYnJhdGUtYmFybycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blRvZ2dsZUN1cnJlbnRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10b2dnbGUtY3VycmVudHMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5BbGlnbkNvbXBhc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFsaWduLWNvbXBhc3MnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHR1dG9yaWFsQm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLWJveCcpITtcbiAgcHJpdmF0ZSB0dXRTdGVwQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXN0ZXAtYmFkZ2UnKSE7XG4gIHByaXZhdGUgdHV0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXRpdGxlJykhO1xuICBwcml2YXRlIHR1dEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWJvZHknKSE7XG4gIHByaXZhdGUgdHV0SGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtaGludCcpITtcbiAgcHJpdmF0ZSBidG5UdXROZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtbmV4dCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgY29uY2VwdE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtbW9kYWwnKSE7XG4gIHByaXZhdGUgY29uY2VwdEV5ZWJyb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1leWVicm93JykhO1xuICBwcml2YXRlIGNvbmNlcHRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXRpdGxlJykhO1xuICBwcml2YXRlIGNvbmNlcHRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtYm9keScpITtcbiAgcHJpdmF0ZSBjb25jZXB0VGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtdGlwJykhO1xuXG4gIHByaXZhdGUgZ2xvc3NhcnlNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBnbG9zc2FyeUxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbGlzdCcpITtcblxuICBwcml2YXRlIGRlYnJpZWZNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLW1vZGFsJykhO1xuICBwcml2YXRlIGRlYnJpZWZSYW5rID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlYnJpZWYtcmFuaycpITtcbiAgcHJpdmF0ZSBkZWJyaWVmVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi10aXRsZScpITtcbiAgcHJpdmF0ZSBkZWJyaWVmU3Vydml2YWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1zdXJ2aXZhbCcpITtcbiAgcHJpdmF0ZSBkZWJyaWVmQWNjdXJhY3kgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1hY2N1cmFjeScpITtcbiAgcHJpdmF0ZSBkZWJyaWVmUml2ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1yaXZlcicpITtcbiAgcHJpdmF0ZSBkZWJyaWVmU2VhZ29pbmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1zZWFnb2luZycpITtcbiAgcHJpdmF0ZSBkZWJyaWVmU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLXN1bW1hcnknKSE7XG4gIHByaXZhdGUgZGVicmllZkxlc3NvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLWxlc3NvbicpITtcbiAgcHJpdmF0ZSBkZWJyaWVmU3RhdHNEZXRhaWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1zdGF0cy1kZXRhaWwnKSE7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBGbGVldFNpbXVsYXRpb24sIHNvdW5kOiBTb3VuZE1hbmFnZXIpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLnNvdW5kID0gc291bmQ7XG4gICAgdGhpcy5wb3B1bGF0ZUdsb3NzYXJ5KCk7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5sb2FkU2F2ZWRSZWNvcmQoKTtcbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgbG9hZFNhdmVkUmVjb3JkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGxvYWRTdGF0ZTxTYXZlZFJlY29yZD4oUkVDT1JEX0tFWSwgREVGQVVMVF9SRUNPUkQpO1xuICAgICAgaWYgKHNhdmVkICYmIHR5cGVvZiBzYXZlZCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgdGhpcy5yZWNvcmQgPSB7XG4gICAgICAgICAgYmVzdFN1cnZpdmFsUGN0OiBOdW1iZXIuaXNGaW5pdGUoc2F2ZWQuYmVzdFN1cnZpdmFsUGN0KSA/IHNhdmVkLmJlc3RTdXJ2aXZhbFBjdCA6IDAsXG4gICAgICAgICAgYmVzdEFjY3VyYWN5OiBOdW1iZXIuaXNGaW5pdGUoc2F2ZWQuYmVzdEFjY3VyYWN5KSA/IHNhdmVkLmJlc3RBY2N1cmFjeSA6IDAsXG4gICAgICAgICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUoc2F2ZWQuYmVzdFNjb3JlKSA/IHNhdmVkLmJlc3RTY29yZSA6IDAsXG4gICAgICAgICAgcnVuc0NvbXBsZXRlZDogTnVtYmVyLmlzRmluaXRlKHNhdmVkLnJ1bnNDb21wbGV0ZWQpID8gc2F2ZWQucnVuc0NvbXBsZXRlZCA6IDBcbiAgICAgICAgfTtcbiAgICAgICAgaWYgKHRoaXMucmVjb3JkLnJ1bnNDb21wbGV0ZWQgPiAwKSB7XG4gICAgICAgICAgdGhpcy50aXRsZUJlc3RSZWNvcmQudGV4dENvbnRlbnQgPSBgQmVzdCBSZWNvcmQ6ICR7dGhpcy5yZWNvcmQuYmVzdFN1cnZpdmFsUGN0fSUgU3Vydml2YWwgXHUyMDIyICR7dGhpcy5yZWNvcmQuYmVzdEFjY3VyYWN5fSUgRm9yZWNhc3QgQWNjdXJhY3lgO1xuICAgICAgICAgIHRoaXMudGl0bGVCZXN0UmVjb3JkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgc3RvcmFnZSBlcnJvcnMgaW4gcmVzdHJpY3RlZCBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBvcHVsYXRlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgY29uc3QgZW50cmllcyA9IE9iamVjdC52YWx1ZXMoQ09OQ0VQVFMpO1xuICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmlubmVySFRNTCA9IGVudHJpZXNcbiAgICAgIC5tYXAoXG4gICAgICAgIChjKSA9PiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1pdGVtXCI+XG4gICAgICAgICAgPGg0PiR7Yy50aXRsZX08L2g0PlxuICAgICAgICAgIDxwPiR7Yy5ib2R5fTwvcD5cbiAgICAgICAgPC9kaXY+YFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0UnVuKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtc2tpcC10dXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydFJ1bih0cnVlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3BlZWRQYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNldFNwZWVkKDApKTtcbiAgICB0aGlzLmJ0blNwZWVkMXguYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRTcGVlZCgxKSk7XG4gICAgdGhpcy5idG5TcGVlZDJ4LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2V0U3BlZWQoMikpO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTb3VuZCc7XG4gICAgICB0aGlzLmJ0bk11dGUuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgIW11dGVkKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLnBhdXNlZEJlZm9yZUdsb3NzYXJ5ID0gdGhpcy5zaW0ucGF1c2VkO1xuICAgICAgdGhpcy5zaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnktY2xvc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICBpZiAoIXRoaXMucGF1c2VkQmVmb3JlR2xvc3NhcnkgJiYgIXRoaXMuc2ltLnR1dG9yaWFsQWN0aXZlICYmICF0aGlzLnNpbS5hY3RpdmVDb25jZXB0KSB7XG4gICAgICAgIHRoaXMuc2ltLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNjb3BlU2VsZWN0ZWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRPcmRlclNjb3BlKCdzZWxlY3RlZCcpKTtcbiAgICB0aGlzLnNjb3BlQ2xhc3MuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRPcmRlclNjb3BlKCdjbGFzcycpKTtcbiAgICB0aGlzLnNjb3BlQWxsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2V0T3JkZXJTY29wZSgnYWxsJykpO1xuXG4gICAgdGhpcy5vcmRlclNoZWx0ZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5pc3N1ZU9yZGVyKCdzaGVsdGVyJykpO1xuICAgIHRoaXMub3JkZXJBbmNob3IuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5pc3N1ZU9yZGVyKCdhbmNob3InKSk7XG4gICAgdGhpcy5vcmRlckNoYW5uZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5pc3N1ZU9yZGVyKCdjaGFubmVsJykpO1xuXG4gICAgdGhpcy5idG5DYWxpYnJhdGVCYXJvLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uY2FsaWJyYXRlQmFyb21ldGVyKCkpO1xuICAgIHRoaXMuYnRuVG9nZ2xlQ3VycmVudHMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS50b2dnbGVDdXJyZW50c092ZXJsYXkoKSk7XG4gICAgdGhpcy5idG5BbGlnbkNvbXBhc3MuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5hbGlnbkNvbXBhc3MoKSk7XG5cbiAgICB0aGlzLmJ0blR1dE5leHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5hZHZhbmNlVHV0b3JpYWwoKSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtc2tpcCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNraXBUdXRvcmlhbCgpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbmNlcHQtY2xvc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5kaXNtaXNzQ29uY2VwdCgpKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydC1nYW1lJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5kZWJyaWVmTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydFJ1bih0cnVlKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGlmICh0aGlzLnNpbS5hY3RpdmVDb25jZXB0KSB7XG4gICAgICAgICAgdGhpcy5zaW0uZGlzbWlzc0NvbmNlcHQoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnNpbS5zZXRTcGVlZCh0aGlzLnNpbS5wYXVzZWQgPyB0aGlzLnNpbS5zcGVlZE11bHRpcGxpZXIgOiAwKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzEnKSB7XG4gICAgICAgIHRoaXMuc2ltLmlzc3VlT3JkZXIoJ3NoZWx0ZXInKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcyJykge1xuICAgICAgICB0aGlzLnNpbS5pc3N1ZU9yZGVyKCdhbmNob3InKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICczJykge1xuICAgICAgICB0aGlzLnNpbS5pc3N1ZU9yZGVyKCdjaGFubmVsJyk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdiJykge1xuICAgICAgICB0aGlzLnNpbS5jYWxpYnJhdGVCYXJvbWV0ZXIoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ2MnKSB7XG4gICAgICAgIHRoaXMuc2ltLmFsaWduQ29tcGFzcygpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnbycpIHtcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlQ3VycmVudHNPdmVybGF5KCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdtJykge1xuICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNdXRlZCcgOiAnU291bmQnO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gU2ltdWxhdGlvbiBldmVudCBsaXN0ZW5lcnNcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKHNuYXApID0+IHRoaXMucmVuZGVyKHNuYXApKTtcbiAgICB0aGlzLnNpbS5vbignc2Z4JywgKGtleSkgPT4gdGhpcy5zb3VuZC5wbGF5U2Z4KGtleSkpO1xuICAgIHRoaXMuc2ltLm9uKCdhbGVydCcsIChtc2csIHNldikgPT4gdGhpcy5zaG93QWxlcnQobXNnLCBzZXYpKTtcbiAgICB0aGlzLnNpbS5vbignY29uY2VwdFRyaWdnZXJlZCcsIChjaWQpID0+IHRoaXMuc2hvd0NvbmNlcHRNb2RhbChjaWQpKTtcbiAgICB0aGlzLnNpbS5vbignZ2FtZU92ZXInLCAoc25hcCkgPT4gdGhpcy5zaG93RGVicmllZihzbmFwKSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dBbGVydChtZXNzYWdlOiBzdHJpbmcsIHNldmVyaXR5OiAnaW5mbycgfCAnd2FybicgfCAnZGFuZ2VyJyk6IHZvaWQge1xuICAgIHRoaXMuYWxlcnRCYW5uZXIudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMuYWxlcnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgaWYgKHNldmVyaXR5ID09PSAnZGFuZ2VyJykge1xuICAgICAgdGhpcy5hbGVydEJhbm5lci5zdHlsZS5iYWNrZ3JvdW5kID0gJ3JnYmEoMjMxLCAxMTEsIDgxLCAwLjk0KSc7XG4gICAgfSBlbHNlIGlmIChzZXZlcml0eSA9PT0gJ3dhcm4nKSB7XG4gICAgICB0aGlzLmFsZXJ0QmFubmVyLnN0eWxlLmJhY2tncm91bmQgPSAncmdiYSgyMTQsIDEzMCwgNTYsIDAuOTQpJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hbGVydEJhbm5lci5zdHlsZS5iYWNrZ3JvdW5kID0gJ3JnYmEoMzQsIDg3LCAxMjIsIDAuOTQpJztcbiAgICB9XG4gICAgaWYgKHRoaXMuYWxlcnRUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmFsZXJ0VGltZXIpO1xuICAgIH1cbiAgICB0aGlzLmFsZXJ0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmFsZXJ0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0sIDQyMDApO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93Q29uY2VwdE1vZGFsKGNvbmNlcHRJZDogQ29uY2VwdElkKTogdm9pZCB7XG4gICAgY29uc3QgY2FyZCA9IENPTkNFUFRTW2NvbmNlcHRJZF07XG4gICAgaWYgKCFjYXJkKSByZXR1cm47XG4gICAgdGhpcy5jb25jZXB0RXllYnJvdy50ZXh0Q29udGVudCA9IGNhcmQuZXllYnJvdztcbiAgICB0aGlzLmNvbmNlcHRUaXRsZS50ZXh0Q29udGVudCA9IGNhcmQudGl0bGU7XG4gICAgdGhpcy5jb25jZXB0Qm9keS50ZXh0Q29udGVudCA9IGNhcmQuYm9keTtcbiAgICB0aGlzLmNvbmNlcHRUaXAudGV4dENvbnRlbnQgPSBgRmllbGQgVGlwOiAke2NhcmQudGlwfWA7XG4gICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIHNob3dEZWJyaWVmKHNuYXA6IFNpbVNuYXBzaG90KTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5kZWJyaWVmTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5kZWJyaWVmU3Vydml2YWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLmZsZWV0U3Vydml2YWxQY3R9JWA7XG4gICAgdGhpcy5kZWJyaWVmQWNjdXJhY3kudGV4dENvbnRlbnQgPSBgJHtzbmFwLmZvcmVjYXN0QWNjdXJhY3l9JWA7XG4gICAgdGhpcy5kZWJyaWVmUml2ZXIudGV4dENvbnRlbnQgPSBgJHtzbmFwLnJpdmVyQWZsb2F0fSAvICR7c25hcC5yaXZlclRvdGFsfWA7XG4gICAgdGhpcy5kZWJyaWVmU2VhZ29pbmcudGV4dENvbnRlbnQgPSBgJHtzbmFwLnNlYWdvaW5nQWZsb2F0fSAvICR7c25hcC5zZWFnb2luZ1RvdGFsfWA7XG4gICAgdGhpcy5kZWJyaWVmU3RhdHNEZXRhaWwudGV4dENvbnRlbnQgPSBgR3JvdW5kaW5nczogJHtzbmFwLnNob2FsR3JvdW5kaW5nc30gXHUyMDIyIENhcHNpemVzOiAke3NuYXAuY2Fwc2l6ZXN9YDtcblxuICAgIGxldCByYW5rID0gJ0FwcHJlbnRpY2UgV2VhdGhlciBPYnNlcnZlcic7XG4gICAgaWYgKHNuYXAuZmxlZXRTdXJ2aXZhbFBjdCA+PSA4MCAmJiBzbmFwLmZvcmVjYXN0QWNjdXJhY3kgPj0gODUpIHtcbiAgICAgIHJhbmsgPSAnQ2hpZWYgSGlzdG9yaWNhbCBNZXRlb3JvbG9naXN0JztcbiAgICB9IGVsc2UgaWYgKHNuYXAuZmxlZXRTdXJ2aXZhbFBjdCA+PSA2MCkge1xuICAgICAgcmFuayA9ICdUYWthc2hpbWEgSGFyYm9yIE5hdmlnYXRvcic7XG4gICAgfVxuICAgIHRoaXMuZGVicmllZlJhbmsudGV4dENvbnRlbnQgPSBgUmFuayBFYXJuZWQ6ICR7cmFua31gO1xuICAgIHRoaXMuZGVicmllZlRpdGxlLnRleHRDb250ZW50ID1cbiAgICAgIHNuYXAuZmxlZXRTdXJ2aXZhbFBjdCA+PSA3MCA/ICdGbGVldCBXZWF0aGVyZWQgdGhlIDEyODEgVHlwaG9vbiEnIDogJzEyODEgVHlwaG9vbiBEZWJyaWVmaW5nJztcblxuICAgIHRoaXMuZGVicmllZlN1bW1hcnkudGV4dENvbnRlbnQgPVxuICAgICAgYE91dCBvZiAxMCB2ZXNzZWxzIGFuY2hvcmVkIG5lYXIgVGFrYXNoaW1hIElzbGFuZCwgJHtzbmFwLnNoaXBzQWZsb2F0fSBzdXJ2aXZlZCB0aGUgcGVhayA5NDQgaFBhIHR5cGhvb24gKCR7c25hcC5yaXZlckFmbG9hdH0vJHtzbmFwLnJpdmVyVG90YWx9IGZsYXQtYm90dG9tZWQgcml2ZXIgY3JhZnQgYW5kICR7c25hcC5zZWFnb2luZ0FmbG9hdH0vJHtzbmFwLnNlYWdvaW5nVG90YWx9IGRlZXAtZHJhZnQgc2VhZ29pbmcgc2hpcHMpLmA7XG5cbiAgICB0aGlzLmRlYnJpZWZMZXNzb24udGV4dENvbnRlbnQgPVxuICAgICAgJ0hpc3RvcmljYWwgVGFrZWF3YXkgKDEyODEgS3l1c2h1IFR5cGhvb24pOiBGbGF0LWJvdHRvbWVkIHJpdmVyIGJhcmdlcyBidWlsdCBmb3IgY2FsbSByaXZlcnMgaGFkIHNoYWxsb3cgZHJhZnQgKDEuOG0pIGFuZCBoaWdoIHdpbmRhZ2UsIHNvIHRoZXkgZHJpZnRlZCBmYXN0IGFuZCBjYXBzaXplZCB1bmxlc3MgdHVja2VkIGluc2lkZSBUYWthc2hpbWFcXCdzIGxlZXdhcmQgc2hlbHRlciBjb3ZlLiBEZWVwLWRyYWZ0IHNlYWdvaW5nIHZlc3NlbHMgKDUuMm0pIGhhZCBoZWF2eSBrZWVscyB0aGF0IHJlc2lzdGVkIHR5cGhvb24gd2luZHMsIGJ1dCByYW4gYWdyb3VuZCBpZiBwdXNoZWQgb250byBzaGFsbG93IGNvYXN0YWwgc2hvYWxzLic7XG5cbiAgICAvLyBQZXJzaXN0IGxpZmV0aW1lIHJlY29yZFxuICAgIHRoaXMucmVjb3JkID0ge1xuICAgICAgYmVzdFN1cnZpdmFsUGN0OiBNYXRoLm1heCh0aGlzLnJlY29yZC5iZXN0U3Vydml2YWxQY3QsIHNuYXAuZmxlZXRTdXJ2aXZhbFBjdCksXG4gICAgICBiZXN0QWNjdXJhY3k6IE1hdGgubWF4KHRoaXMucmVjb3JkLmJlc3RBY2N1cmFjeSwgc25hcC5mb3JlY2FzdEFjY3VyYWN5KSxcbiAgICAgIGJlc3RTY29yZTogTWF0aC5tYXgodGhpcy5yZWNvcmQuYmVzdFNjb3JlLCBzbmFwLnNjb3JlKSxcbiAgICAgIHJ1bnNDb21wbGV0ZWQ6IHRoaXMucmVjb3JkLnJ1bnNDb21wbGV0ZWQgKyAxXG4gICAgfTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgc2F2ZVN0YXRlKFJFQ09SRF9LRVksIHRoaXMucmVjb3JkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1RpdGxlID0gc25hcC5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMudWlSb290LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUgfHwgc25hcC50dXRvcmlhbEFjdGl2ZSk7XG5cbiAgICBpZiAoaXNUaXRsZSkge1xuICAgICAgdGhpcy50dXRvcmlhbEJveC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBUb3AgSFVEXG4gICAgdGhpcy5odWRQaGFzZUxhYmVsLnRleHRDb250ZW50ID0gYFBoYXNlICR7c25hcC5waGFzZUluZGV4ICsgMX0gb2YgMyBcdTIwMjIgJHtzbmFwLndpbmRLbm90c30ga3RgO1xuICAgIHRoaXMuaHVkUGhhc2VOYW1lLnRleHRDb250ZW50ID0gc25hcC5waGFzZU5hbWU7XG4gICAgdGhpcy5odWRQaGFzZUJhci5zdHlsZS53aWR0aCA9IGAke01hdGgucm91bmQoKHNuYXAudGltZSAvIHNuYXAuZHVyYXRpb24pICogMTAwKX0lYDtcblxuICAgIHRoaXMuaHVkUHJlc3N1cmUudGV4dENvbnRlbnQgPSBgJHtzbmFwLmRpc3BsYXllZFByZXNzdXJlSHBhLnRvRml4ZWQoMCl9IGhQYWA7XG4gICAgdGhpcy5odWRQcmVzc3VyZS5jbGFzc05hbWUgPSAnc3RhdC12YWx1ZSc7XG4gICAgaWYgKHNuYXAuYmFyb21ldGVyTmVlZHNDYWxpYnJhdGlvbikge1xuICAgICAgdGhpcy5odWRQcmVzc3VyZS5jbGFzc0xpc3QuYWRkKCdkYW5nZXInKTtcbiAgICAgIHRoaXMuaHVkUHJlc3N1cmUudGV4dENvbnRlbnQgKz0gJyAoRFJJRlQhKSc7XG4gICAgfSBlbHNlIGlmIChzbmFwLmNlbnRyYWxQcmVzc3VyZUhwYSA8IDk3MCkge1xuICAgICAgdGhpcy5odWRQcmVzc3VyZS5jbGFzc0xpc3QuYWRkKCd3YXJuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5odWRTdXJ2aXZhbC50ZXh0Q29udGVudCA9IGAke3NuYXAuZmxlZXRTdXJ2aXZhbFBjdH0lICgke3NuYXAuc2hpcHNBZmxvYXR9LyR7c25hcC5zaGlwc1RvdGFsfSlgO1xuICAgIHRoaXMuaHVkU3Vydml2YWwuY2xhc3NOYW1lID1cbiAgICAgIHNuYXAuZmxlZXRTdXJ2aXZhbFBjdCA+PSA3MFxuICAgICAgICA/ICdzdGF0LXZhbHVlJ1xuICAgICAgICA6IHNuYXAuZmxlZXRTdXJ2aXZhbFBjdCA+PSA0MFxuICAgICAgICAgID8gJ3N0YXQtdmFsdWUgd2FybidcbiAgICAgICAgICA6ICdzdGF0LXZhbHVlIGRhbmdlcic7XG5cbiAgICB0aGlzLmh1ZEFjY3VyYWN5LnRleHRDb250ZW50ID0gYCR7c25hcC5mb3JlY2FzdEFjY3VyYWN5fSVgO1xuXG4gICAgLy8gU3BlZWQgYnV0dG9uc1xuICAgIHRoaXMuYnRuU3BlZWRQYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnBhdXNlZCk7XG4gICAgdGhpcy5idG5TcGVlZDF4LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICFzbmFwLnBhdXNlZCAmJiBzbmFwLnNwZWVkTXVsdGlwbGllciA9PT0gMSk7XG4gICAgdGhpcy5idG5TcGVlZDJ4LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICFzbmFwLnBhdXNlZCAmJiBzbmFwLnNwZWVkTXVsdGlwbGllciA9PT0gMik7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5zb3VuZC5pc011dGVkKCkgPyAnTXV0ZWQnIDogJ1NvdW5kJztcblxuICAgIC8vIFNlbGVjdGVkIFNoaXAgSW5zcGVjdG9yXG4gICAgY29uc3Qgc2hpcCA9IHRoaXMuc2ltLnNoaXBzLmZpbmQoKHMpID0+IHMuaWQgPT09IHNuYXAuc2VsZWN0ZWRTaGlwSWQpID8/IHRoaXMuc2ltLnNoaXBzWzBdO1xuICAgIGlmIChzaGlwKSB7XG4gICAgICB0aGlzLnNoaXBOYW1lLnRleHRDb250ZW50ID0gc2hpcC5uYW1lICsgKHNoaXAuc3RhdHVzICE9PSAnYWZsb2F0JyA/IGAgKCR7c2hpcC5zdGF0dXMudG9VcHBlckNhc2UoKX0pYCA6ICcnKTtcbiAgICAgIGNvbnN0IGlzUml2ZXIgPSBzaGlwLmh1bGxUeXBlID09PSAncml2ZXJfY3JhZnQnO1xuICAgICAgdGhpcy5zaGlwVHlwZVRhZy50ZXh0Q29udGVudCA9IGlzUml2ZXIgPyAnRmxhdC1Cb3R0b20gUml2ZXIgQ3JhZnQnIDogJ0RlZXAtRHJhZnQgU2VhZ29pbmcgU2hpcCc7XG4gICAgICB0aGlzLnNoaXBUeXBlVGFnLmNsYXNzTmFtZSA9IGBzaGlwLXR5cGUtdGFnICR7aXNSaXZlciA/ICdyaXZlcicgOiAnc2VhZ29pbmcnfWA7XG5cbiAgICAgIHRoaXMuc2hpcERyYWZ0RGVwdGgudGV4dENvbnRlbnQgPSBgJHtzaGlwLmRyYWZ0TWV0ZXJzLnRvRml4ZWQoMSl9bSAvICR7c2hpcC53YXRlckRlcHRoLnRvRml4ZWQoMSl9bWA7XG4gICAgICB0aGlzLnNoaXBEcmFmdERlcHRoLnN0eWxlLmNvbG9yID1cbiAgICAgICAgc2hpcC53YXRlckRlcHRoIDwgc2hpcC5kcmFmdE1ldGVycyArIDEuNiA/ICcjZTc2ZjUxJyA6ICcjNmZmZmU5JztcblxuICAgICAgY29uc3Qgc2hlbHRlclBjdCA9IE1hdGgucm91bmQoc2hpcC5zaGVsdGVyRmFjdG9yICogMTAwKTtcbiAgICAgIHRoaXMuc2hpcFN0YWJpbGl0eS50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQoc2hpcC5zdGFiaWxpdHkpfSUgKFNobHQgJHtzaGVsdGVyUGN0fSUpYDtcbiAgICAgIHRoaXMuc2hpcFN0YWJpbGl0eS5zdHlsZS5jb2xvciA9IHNoaXAuc3RhYmlsaXR5IDwgNDUgPyAnI2U3NmY1MScgOiAnI2ZmZmZmZic7XG5cbiAgICAgIGNvbnN0IG9yZGVyVGV4dDogUmVjb3JkPFNoaXBPcmRlciwgc3RyaW5nPiA9IHtcbiAgICAgICAgc2hlbHRlcjogJ0xlZXdhcmQgU2hlbHRlcicsXG4gICAgICAgIGFuY2hvcjogJ0hlYXZ5IEFuY2hvcicsXG4gICAgICAgIGNoYW5uZWw6ICdEZWVwIENoYW5uZWwnXG4gICAgICB9O1xuICAgICAgdGhpcy5zaGlwT3JkZXJSZWFkb3V0LnRleHRDb250ZW50ID0gb3JkZXJUZXh0W3NoaXAub3JkZXJdO1xuXG4gICAgICB0aGlzLm9yZGVyU2hlbHRlci5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzaGlwLm9yZGVyID09PSAnc2hlbHRlcicpO1xuICAgICAgdGhpcy5vcmRlckFuY2hvci5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzaGlwLm9yZGVyID09PSAnYW5jaG9yJyk7XG4gICAgICB0aGlzLm9yZGVyQ2hhbm5lbC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzaGlwLm9yZGVyID09PSAnY2hhbm5lbCcpO1xuICAgIH1cblxuICAgIC8vIFNjb3BlIGJ1dHRvbnNcbiAgICB0aGlzLnNjb3BlU2VsZWN0ZWQuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5vcmRlclNjb3BlID09PSAnc2VsZWN0ZWQnKTtcbiAgICB0aGlzLnNjb3BlQ2xhc3MuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5vcmRlclNjb3BlID09PSAnY2xhc3MnKTtcbiAgICB0aGlzLnNjb3BlQWxsLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAub3JkZXJTY29wZSA9PT0gJ2FsbCcpO1xuXG4gICAgLy8gSW5zdHJ1bWVudHNcbiAgICB0aGlzLmJ0bkNhbGlicmF0ZUJhcm8udGV4dENvbnRlbnQgPSBzbmFwLmJhcm9tZXRlck5lZWRzQ2FsaWJyYXRpb25cbiAgICAgID8gJ0NhbGlicmF0ZSBCYXJvbWV0ZXIhJ1xuICAgICAgOiAnQmFyb21ldGVyOiBTeW5jZWQnO1xuICAgIHRoaXMuYnRuQ2FsaWJyYXRlQmFyby5jbGFzc0xpc3QudG9nZ2xlKCduZWVkcy1hY3Rpb24nLCBzbmFwLmJhcm9tZXRlck5lZWRzQ2FsaWJyYXRpb24pO1xuICAgIHRoaXMuYnRuQ2FsaWJyYXRlQmFyby5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCAhc25hcC5iYXJvbWV0ZXJOZWVkc0NhbGlicmF0aW9uKTtcblxuICAgIHRoaXMuYnRuVG9nZ2xlQ3VycmVudHMudGV4dENvbnRlbnQgPSBzbmFwLmN1cnJlbnRzT3ZlcmxheU9uXG4gICAgICA/ICdDdXJyZW50czogT04nXG4gICAgICA6ICdDdXJyZW50czogT0ZGJztcbiAgICB0aGlzLmJ0blRvZ2dsZUN1cnJlbnRzLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAuY3VycmVudHNPdmVybGF5T24pO1xuXG4gICAgdGhpcy5idG5BbGlnbkNvbXBhc3MudGV4dENvbnRlbnQgPSBzbmFwLmNvbXBhc3NOZWVkc0FsaWdubWVudFxuICAgICAgPyBgQWxpZ24gQ29tcGFzcyAoJHtzbmFwLmNvbXBhc3NFcnJvckRlZyA+IDAgPyAnKycgOiAnJ30ke3NuYXAuY29tcGFzc0Vycm9yRGVnfVx1MDBCMClgXG4gICAgICA6ICdDb21wYXNzOiBUcnVlIE4nO1xuICAgIHRoaXMuYnRuQWxpZ25Db21wYXNzLmNsYXNzTGlzdC50b2dnbGUoJ25lZWRzLWFjdGlvbicsIHNuYXAuY29tcGFzc05lZWRzQWxpZ25tZW50KTtcbiAgICB0aGlzLmJ0bkFsaWduQ29tcGFzcy5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCAhc25hcC5jb21wYXNzTmVlZHNBbGlnbm1lbnQpO1xuXG4gICAgLy8gVHV0b3JpYWwgdmlzaWJpbGl0eVxuICAgIGlmIChzbmFwLnR1dG9yaWFsQWN0aXZlICYmIHNuYXAudHV0b3JpYWxTdGVwIDwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoKSB7XG4gICAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbc25hcC50dXRvcmlhbFN0ZXBdO1xuICAgICAgdGhpcy50dXRTdGVwQmFkZ2UudGV4dENvbnRlbnQgPSBgU3RlcCAke3NuYXAudHV0b3JpYWxTdGVwICsgMX0gb2YgJHtUVVRPUklBTF9TVEVQUy5sZW5ndGh9YDtcbiAgICAgIHRoaXMudHV0VGl0bGUudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgICAgdGhpcy50dXRCb2R5LnRleHRDb250ZW50ID0gc3RlcC5ib2R5O1xuICAgICAgdGhpcy50dXRIaW50LnRleHRDb250ZW50ID0gc3RlcC5oaW50O1xuICAgICAgdGhpcy5idG5UdXROZXh0LnRleHRDb250ZW50ID0gc3RlcC5hY3Rpb25MYWJlbDtcbiAgICAgIHRoaXMudHV0b3JpYWxCb3guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWxCb3guY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gQ29uY2VwdCBtb2RhbCBzeW5jXG4gICAgaWYgKCFzbmFwLmFjdGl2ZUNvbmNlcHQpIHtcbiAgICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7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
