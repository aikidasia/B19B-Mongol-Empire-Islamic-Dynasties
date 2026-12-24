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

  // ../tmp/pf-build-phaser-shim-DYRMat/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-DYRMat/phaser-global-shim.cjs"(exports, module) {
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
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.65,
        muteStorageKey: "andean_qullqa_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/andean_bgm.mp3",
        click: "assets/audio/click.wav",
        knot: "assets/audio/knot_chime.wav",
        transfer: "assets/audio/transfer.wav",
        scale: "assets/audio/scale_settle.wav",
        season: "assets/audio/season_turn.wav",
        alert: "assets/audio/alert.wav",
        victory: "assets/audio/victory.wav",
        famine: "assets/audio/famine.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playClick() {
      this.audio.playSfx("click", { volume: 0.55, jitter: 0.08 });
    }
    playKnotChime() {
      this.audio.playSfx("knot", { volume: 0.6, jitter: 0.1 });
    }
    playTransfer() {
      this.audio.playSfx("transfer", { volume: 0.55, jitter: 0.09 });
    }
    playScaleSettle() {
      this.audio.playSfx("scale", { volume: 0.5, jitter: 0.06, minGapMs: 140 });
    }
    playSeasonTurn() {
      this.audio.playSfx("season", { volume: 0.68, minGapMs: 250 });
    }
    playAlert() {
      this.audio.playSfx("alert", { volume: 0.72, minGapMs: 300 });
    }
    playVictory() {
      this.audio.playSfx("victory", { volume: 0.75 });
    }
    playFamine() {
      this.audio.playSfx("famine", { volume: 0.75 });
    }
    toggleMute() {
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/AndeanScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var AndeanScene = class extends import_phaser.default.Scene {
    sim;
    bg;
    weatherOverlay;
    // Balance Scale Fulcrum visual assembly
    scaleRoot;
    fulcrumSprite;
    beamContainer;
    beamSprite;
    leftPanContainer;
    rightPanContainer;
    leftPanValueText;
    rightPanValueText;
    needleGfx;
    // Swaying decorative Khipu cords (left & right frame accents)
    khipuGfx;
    // Ambient clouds and weather motes
    clouds = [];
    weatherMotes = [];
    // Smooth spring state for balance beam tilt
    currentTilt = 0;
    targetTilt = 0;
    tiltVelocity = 0;
    simClock = 0;
    currentWeather = "clear";
    lastSnapshot = null;
    boundOnState;
    boundOnTransfer;
    boundOnResize;
    constructor() {
      super("AndeanScene");
    }
    init(data) {
      this.sim = data.sim;
      this.currentTilt = 0;
      this.targetTilt = 0;
      this.tiltVelocity = 0;
      this.simClock = 0;
      this.clouds = [];
      this.weatherMotes = [];
    }
    preload() {
      this.load.image("bg_terraces", "assets/backgrounds/andean_terraces.png");
      this.load.image("scale_fulcrum", "assets/sprites/scale_fulcrum.png");
      this.load.image("scale_beam", "assets/sprites/scale_beam.png");
      this.load.image("maize_icon", "assets/sprites/maize_icon.png");
      this.load.image("chuno_icon", "assets/sprites/chuno_icon.png");
      this.load.image("wool_icon", "assets/sprites/wool_icon.png");
      this.load.image("qullqa_depot", "assets/sprites/qullqa_depot.png");
    }
    create() {
      const { width, height } = this.scale;
      this.bg = this.add.image(width / 2, height / 2, "bg_terraces").setDepth(0);
      for (let i = 0; i < 5; i++) {
        const cx = width / 5 * i + 60;
        const cy = height * (0.09 + i % 3 * 0.055);
        const ell = this.add.ellipse(cx, cy, 130 + i % 2 * 55, 28 + i % 3 * 8, 16774108, 0.22).setDepth(1);
        this.clouds.push({ gfx: ell, speed: 6 + i * 2.2, baseY: cy });
      }
      this.weatherOverlay = this.add.rectangle(width / 2, height / 2, width, height, 0, 0).setDepth(2);
      for (let i = 0; i < 28; i++) {
        const mote = this.add.circle(
          import_phaser.default.Math.Between(0, width),
          import_phaser.default.Math.Between(0, height),
          import_phaser.default.Math.Between(2, 4),
          16777215,
          0
        ).setDepth(3);
        this.weatherMotes.push({
          gfx: mote,
          vx: import_phaser.default.Math.FloatBetween(-18, 18),
          vy: import_phaser.default.Math.FloatBetween(18, 48),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.khipuGfx = this.add.graphics().setDepth(4);
      this.scaleRoot = this.add.container(width / 2, height * 0.34).setDepth(6);
      this.fulcrumSprite = this.add.image(0, 56, "scale_fulcrum").setOrigin(0.5, 0.5).setScale(0.32);
      this.scaleRoot.add(this.fulcrumSprite);
      this.needleGfx = this.add.graphics();
      this.scaleRoot.add(this.needleGfx);
      this.beamContainer = this.add.container(0, -2);
      this.beamSprite = this.add.image(0, 0, "scale_beam").setOrigin(0.5, 0.5).setScale(0.58);
      this.beamContainer.add(this.beamSprite);
      this.scaleRoot.add(this.beamContainer);
      this.leftPanContainer = this.createScalePan(-134, 48, "SUPPLY", 5025651);
      this.leftPanValueText = this.leftPanContainer.getData("valueText");
      this.scaleRoot.add(this.leftPanContainer);
      this.rightPanContainer = this.createScalePan(134, 48, "DEMAND", 14245177);
      this.rightPanValueText = this.rightPanContainer.getData("valueText");
      this.scaleRoot.add(this.rightPanContainer);
      this.boundOnState = (snap) => this.applyState(snap);
      this.boundOnTransfer = (payload) => this.spawnTransferArc(payload);
      this.sim.on("stateChanged", this.boundOnState);
      this.sim.on("transfer", this.boundOnTransfer);
      this.boundOnResize = (gameSize) => this.layoutScene(gameSize.width, gameSize.height);
      this.scale.on("resize", this.boundOnResize);
      this.events.once("shutdown", () => {
        this.sim.off("stateChanged", this.boundOnState);
        this.sim.off("transfer", this.boundOnTransfer);
        this.scale.off("resize", this.boundOnResize);
      });
      this.layoutScene(width, height);
      this.applyState(this.sim.getSnapshot());
    }
    createScalePan(x, y, label, accentHex) {
      const c = this.add.container(x, y);
      const cords = this.add.graphics();
      cords.lineStyle(2.2, 15254650, 0.92);
      cords.beginPath();
      cords.moveTo(0, -48);
      cords.lineTo(-34, -4);
      cords.moveTo(0, -48);
      cords.lineTo(34, -4);
      cords.strokePath();
      c.add(cords);
      const bowl = this.add.graphics();
      bowl.fillStyle(2956562, 0.92);
      bowl.lineStyle(2.5, accentHex, 0.95);
      bowl.fillRoundedRect(-44, -6, 88, 42, 10);
      bowl.strokeRoundedRect(-44, -6, 88, 42, 10);
      c.add(bowl);
      const lbl = this.add.text(0, 4, label, {
        fontFamily: "VarelaBody, sans-serif",
        fontSize: "10px",
        color: "#e5d4ba",
        fontStyle: "bold"
      }).setOrigin(0.5, 0.5);
      c.add(lbl);
      const val = this.add.text(0, 21, "0", {
        fontFamily: "SpectralDisplay, Georgia, serif",
        fontSize: "18px",
        color: "#ffe08a",
        fontStyle: "bold"
      }).setOrigin(0.5, 0.5);
      c.add(val);
      c.setData("valueText", val);
      return c;
    }
    layoutScene(width, height) {
      if (!this.bg || !this.scaleRoot) return;
      const bgScale = Math.max(width / this.bg.width, height / this.bg.height);
      this.bg.setPosition(width / 2, height / 2).setScale(bgScale);
      this.weatherOverlay.setPosition(width / 2, height / 2).setSize(width, height);
      const isPortrait = height > width;
      const isShortLandscape = height < 460 && width > height;
      let scaleY = height * 0.375;
      let scaleFactor = Math.min(1, Math.max(0.66, Math.min(width / 1080, height / 640)));
      if (isPortrait) {
        scaleY = height * 0.25;
        scaleFactor = Math.min(0.82, width / 440);
      } else if (isShortLandscape) {
        scaleY = height * 0.32;
        scaleFactor = Math.min(0.62, height / 490);
      }
      this.scaleRoot.setPosition(width / 2, scaleY).setScale(scaleFactor);
    }
    applyState(snap) {
      this.lastSnapshot = snap;
      this.currentWeather = snap.weather;
      this.targetTilt = import_phaser.default.Math.Clamp(-snap.projection.tiltNormalized * 0.28, -0.26, 0.32);
      if (this.leftPanValueText && this.rightPanValueText) {
        this.leftPanValueText.setText(`${snap.projection.totalSupply}`);
        this.rightPanValueText.setText(`${snap.projection.totalDemand}`);
      }
      if (this.weatherOverlay) {
        if (snap.weather === "drought") {
          this.weatherOverlay.setFillStyle(14248743, 0.16);
        } else if (snap.weather === "frost") {
          this.weatherOverlay.setFillStyle(8173800, 0.18);
        } else if (snap.weather === "severe_elnino") {
          this.weatherOverlay.setFillStyle(12076842, 0.2);
        } else {
          this.weatherOverlay.setFillStyle(0, 0);
        }
      }
    }
    spawnTransferArc(payload) {
      const { width, height } = this.scale;
      const isPortrait = height > width;
      const getTierPos = (id) => {
        if (isPortrait) {
          const yMap = {
            puna: height * 0.48,
            suni: height * 0.62,
            quechua: height * 0.76
          };
          return { x: width * 0.5, y: yMap[id] };
        }
        const xMap = {
          puna: width * 0.18,
          suni: width * 0.5,
          quechua: width * 0.82
        };
        return { x: xMap[id], y: height * 0.7 };
      };
      const keyMap = {
        maize: "maize_icon",
        chuno: "chuno_icon",
        wool: "wool_icon"
      };
      const fromPt = getTierPos(payload.from);
      const toPt = getTierPos(payload.to);
      const token = this.add.image(fromPt.x, fromPt.y, keyMap[payload.resource]).setScale(0.18).setDepth(15);
      const midX = (fromPt.x + toPt.x) / 2;
      const midY = Math.min(fromPt.y, toPt.y) - 75;
      this.tweens.addCounter({
        from: 0,
        to: 1,
        duration: 420,
        ease: "Cubic.easeInOut",
        onUpdate: (tw) => {
          const t = tw.getValue() ?? 0;
          const inv = 1 - t;
          token.x = inv * inv * fromPt.x + 2 * inv * t * midX + t * t * toPt.x;
          token.y = inv * inv * fromPt.y + 2 * inv * t * midY + t * t * toPt.y;
          token.setScale(0.18 + Math.sin(t * Math.PI) * 0.08);
        },
        onComplete: () => {
          token.destroy();
        }
      });
    }
    stepSimulation(dtSeconds) {
      const dt = Math.min(0.05, Math.max(1e-3, dtSeconds));
      this.simClock += dt;
      const stiffness = 26;
      const damping = 5.5;
      const subtleBreath = Math.sin(this.simClock * 1.6) * 0.012;
      const force = (this.targetTilt + subtleBreath - this.currentTilt) * stiffness;
      this.tiltVelocity = (this.tiltVelocity + force * dt) * Math.exp(-damping * dt);
      this.currentTilt += this.tiltVelocity * dt;
      if (this.beamContainer) {
        this.beamContainer.rotation = this.currentTilt;
        const armLen = 136;
        const cos = Math.cos(this.currentTilt);
        const sin = Math.sin(this.currentTilt);
        this.leftPanContainer.setPosition(-armLen * cos, -2 - armLen * sin + 48);
        this.rightPanContainer.setPosition(armLen * cos, -2 + armLen * sin + 48);
      }
      this.drawFulcrumNeedle();
      const { width, height } = this.scale;
      for (const c of this.clouds) {
        c.gfx.x += c.speed * dt;
        if (c.gfx.x > width + 120) {
          c.gfx.x = -120;
        }
      }
      const showSnow = this.currentWeather === "frost" || this.currentWeather === "severe_elnino";
      const showDust = this.currentWeather === "drought";
      for (const m of this.weatherMotes) {
        if (!showSnow && !showDust) {
          m.gfx.setAlpha(0);
          continue;
        }
        m.gfx.setFillStyle(showSnow ? 15398655 : 15906155, showSnow ? 0.65 : 0.4);
        m.gfx.x += (m.vx + Math.sin(this.simClock * 2 + m.phase) * 14) * dt;
        m.gfx.y += (showSnow ? m.vy : -m.vy * 0.35) * dt;
        if (m.gfx.y > height + 10) m.gfx.y = -10;
        if (m.gfx.y < -10) m.gfx.y = height + 10;
        if (m.gfx.x > width + 10) m.gfx.x = -10;
        if (m.gfx.x < -10) m.gfx.x = width + 10;
      }
      this.drawKhipuCords(width, height);
    }
    drawFulcrumNeedle() {
      if (!this.needleGfx) return;
      this.needleGfx.clear();
      this.needleGfx.lineStyle(5, 2496527, 0.7);
      this.needleGfx.beginPath();
      this.needleGfx.arc(0, -14, 54, import_phaser.default.Math.DegToRad(205), import_phaser.default.Math.DegToRad(335), false);
      this.needleGfx.strokePath();
      this.needleGfx.lineStyle(4, 5025651, 0.9);
      this.needleGfx.beginPath();
      this.needleGfx.arc(0, -14, 54, import_phaser.default.Math.DegToRad(235), import_phaser.default.Math.DegToRad(295), false);
      this.needleGfx.strokePath();
      this.needleGfx.lineStyle(4, 15224902, 0.9);
      this.needleGfx.beginPath();
      this.needleGfx.arc(0, -14, 54, import_phaser.default.Math.DegToRad(298), import_phaser.default.Math.DegToRad(335), false);
      this.needleGfx.strokePath();
      const needleAngle = -Math.PI / 2 + this.currentTilt * 1.85;
      const nx = Math.cos(needleAngle) * 48;
      const ny = -14 + Math.sin(needleAngle) * 48;
      this.needleGfx.lineStyle(3.5, 16769162, 1);
      this.needleGfx.beginPath();
      this.needleGfx.moveTo(0, -14);
      this.needleGfx.lineTo(nx, ny);
      this.needleGfx.strokePath();
      this.needleGfx.fillStyle(16769162, 1);
      this.needleGfx.fillCircle(0, -14, 5);
    }
    drawKhipuCords(width, height) {
      if (!this.khipuGfx || !this.lastSnapshot) return;
      this.khipuGfx.clear();
      if (width < 760 || height < 440) return;
      const snap = this.lastSnapshot;
      const totalMaize = snap.tiers.puna.stock.maize + snap.tiers.suni.stock.maize + snap.tiers.quechua.stock.maize;
      const totalChuno = snap.tiers.puna.stock.chuno + snap.tiers.suni.stock.chuno + snap.tiers.quechua.stock.chuno;
      const totalWool = snap.tiers.puna.stock.wool + snap.tiers.suni.stock.wool + snap.tiers.quechua.stock.wool;
      const cords = [
        { x: 34, color: 15777882, knots: Math.min(12, totalMaize) },
        { x: 52, color: 15129800, knots: Math.min(12, totalChuno) },
        { x: 70, color: 14245177, knots: Math.min(12, totalWool) }
      ];
      const topY = 74;
      this.khipuGfx.lineStyle(3.5, 13081426, 0.85);
      this.khipuGfx.beginPath();
      this.khipuGfx.moveTo(22, topY);
      this.khipuGfx.lineTo(82, topY);
      this.khipuGfx.strokePath();
      cords.forEach((cord, idx) => {
        const sway = Math.sin(this.simClock * 1.4 + idx * 0.9) * 5;
        const len = 95 + cord.knots * 6;
        this.khipuGfx.lineStyle(2.2, cord.color, 0.85);
        this.khipuGfx.beginPath();
        this.khipuGfx.moveTo(cord.x, topY);
        this.khipuGfx.lineTo(cord.x + sway, topY + len);
        this.khipuGfx.strokePath();
        this.khipuGfx.fillStyle(cord.color, 0.95);
        for (let k = 0; k < cord.knots; k++) {
          const frac = (k + 1) / (cord.knots + 1);
          const kx = cord.x + sway * frac;
          const ky = topY + len * frac;
          this.khipuGfx.fillCircle(kx, ky, 3.6);
        }
      });
    }
    update(_time, delta) {
      this.stepSimulation(delta / 1e3);
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/education.ts
  var TUTORIAL_STEPS = [
    {
      id: "step_scale",
      stepNumber: 1,
      totalSteps: 4,
      title: "Welcome, Imperial Khipukamayuq!",
      body: "You are the Inca State Accountant. Watch the central Balance Scale: it compares your provinces' supplies against seasonal food & warmth needs. Keep every tier out of famine for 10 seasons!",
      focusTarget: "scale"
    },
    {
      id: "step_mita",
      stepNumber: 2,
      totalSteps: 4,
      title: "Assign Mit'a Rotational Labor",
      body: "Use the + and \u2212 buttons on each altitude tier to assign Mit'a workers. Lower Valley grows Maize, Highland Puna freeze-dries Chu\xF1o & weaves Wool, and Mid-Highland Suni runs the storehouse hub.",
      focusTarget: "mita"
    },
    {
      id: "step_depots",
      stepNumber: 3,
      totalSteps: 4,
      title: "Redistribute Qullqa Depot Bins",
      body: "No single altitude grows everything! Tap the \u2191 and \u2193 buttons inside each Qullqa depot bin to send Maize up the mountain and send Chu\xF1o & Llama Wool down to the valleys.",
      focusTarget: "depots"
    },
    {
      id: "step_advance",
      stepNumber: 4,
      totalSteps: 4,
      title: "Balance & Advance the Season",
      body: 'Check that no tier shows a red shortage, then click "Advance Season" to harvest, feed your provinces, and tie a new knot on your Imperial Khipu!',
      focusTarget: "advance"
    }
  ];
  var CONCEPT_POPUPS = {
    buffer_stock: {
      id: "buffer_stock",
      kicker: "New Logistics Tool Unlocked \xB7 Season 2",
      title: "Qullqa Storehouses & Buffer Ratio",
      body: "Each tier card now displays a Buffer Ratio (like 1.6\xD7). A Buffer Ratio shows how many seasons of reserves a qullqa storehouse holds compared to what its people need.",
      realWorldNote: 'Real-World Connection: Modern hospitals, food banks, and supply chains use "buffer stock" (safety inventory) so a sudden shortage does not become an emergency. Aim for 1.5\xD7 or higher!'
    },
    spoilage_chuno: {
      id: "spoilage_chuno",
      kicker: "New Rule Active \xB7 Season 3",
      title: "Spoilage vs. Freeze-Dried Chu\xF1o",
      body: "Warm valley rains are here! Leftover Maize now loses 25% to spoilage at season's end (assigning Mit'a workers to the Mid-Highland Suni Qullqa hub reduces spoilage). Freeze-dried Chu\xF1o potatoes never spoil!",
      realWorldNote: "Real-World Connection: Inca farmers froze potatoes in the chilly Puna night air and dried them in the mountain sun to make chu\xF1o\u2014an ancient form of food preservation that lasted for years."
    },
    el_nino_forecast: {
      id: "el_nino_forecast",
      kicker: "New Forecasting Tool Unlocked \xB7 Season 4",
      title: "Seasonal Risk Forecast & El Ni\xF1o",
      body: "Your sky-watchers have unlocked the Seasonal Risk Forecast bar at the top of the dashboard! Next season brings an El Ni\xF1o Drought that will cut Lower Valley Maize harvests in half.",
      realWorldNote: "Real-World Connection: El Ni\xF1o is a real Pacific Ocean climate pattern that causes droughts and extreme weather in the Andes. Early-warning forecasts let planners stock durable chu\xF1o before disaster strikes."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Khipukamayuq",
      pronunciation: "kee-poo-kah-mah-yook",
      definition: "An Imperial Inca accountant and record-keeper who tracked harvests, storehouses, and labor tribute using knotted cords."
    },
    {
      term: "Khipu",
      pronunciation: "kee-poo",
      definition: "A system of colored cotton or camelid-hair cords with tied knots used by the Inca to record numbers, inventories, and seasons."
    },
    {
      term: "Qullqa",
      pronunciation: "kohl-kah",
      definition: "Ventilated stone storehouses built along Andean hillsides to keep grain, freeze-dried potatoes, and textiles cool and dry for emergencies."
    },
    {
      term: "Mit'a",
      pronunciation: "mee-tah",
      definition: "Rotational public labor tribute where communities took turns farming imperial terraces, tending storehouses, and maintaining mountain roads."
    },
    {
      term: "Chu\xF1o",
      pronunciation: "choo-nyoh",
      definition: "Freeze-dried potatoes made in the cold Highland Puna. Unlike fresh maize, chu\xF1o weighs very little and lasts for years without spoiling."
    },
    {
      term: "Vertical Archipelago",
      pronunciation: "ecological tiers",
      definition: "The Andean strategy of linking different mountain elevations\u2014warm Quechua valleys, Suni midlands, and cold Puna highlands\u2014so each zone shares what it grows best."
    },
    {
      term: "Buffer Ratio",
      pronunciation: "supply-chain metric",
      definition: "Reserves divided by seasonal need (e.g., 1.5\xD7 means 1.5 seasons of supplies on hand). Keeping a healthy buffer protects provinces from sudden shocks."
    },
    {
      term: "El Ni\xF1o",
      pronunciation: "el nee-nyoh",
      definition: "A Pacific climate cycle that disrupts Andean weather, bringing severe droughts to maize valleys or sudden cold snaps to the highlands."
    }
  ];

  // src/data/seasons.ts
  var MAX_SEASONS = 10;
  var BASE_DEMAND = {
    puna: { food: 4, warmth: 4 },
    suni: { food: 4, warmth: 2 },
    quechua: { food: 5, warmth: 1 }
  };
  var TIER_ORDER = ["puna", "suni", "quechua"];
  var SEASONS = [
    {
      season: 1,
      name: "Golden Harvest",
      yearLabel: "Year 1 \xB7 Dry Harvest",
      weather: "clear",
      weatherLabel: "Clear Andean Skies",
      forecastText: "Next Season: Mild mountain winds (Normal yields).",
      forecastDanger: false,
      totalMita: 6,
      maizeHarvestMultiplier: 1,
      chunoHarvestBonus: 0,
      extraWarmthDemand: { puna: 0, suni: 0, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 0 }
    },
    {
      season: 2,
      name: "Mountain Winds",
      yearLabel: "Year 1 \xB7 Frost-Drying",
      weather: "mild",
      weatherLabel: "Crisp Drying Winds",
      forecastText: "Next Season: Warm rains \u2014 stored Maize will begin to spoil if overstocked.",
      forecastDanger: false,
      totalMita: 6,
      maizeHarvestMultiplier: 1,
      chunoHarvestBonus: 1,
      extraWarmthDemand: { puna: 0, suni: 0, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 0 },
      unlockConceptId: "buffer_stock"
    },
    {
      season: 3,
      name: "Warm Planting Rains",
      yearLabel: "Year 1 \xB7 Rainy Season",
      weather: "clear",
      weatherLabel: "Humid Valley Rains",
      forecastText: "Next Season: Warming Pacific currents detected \u2014 prepare reserves!",
      forecastDanger: false,
      totalMita: 6,
      maizeHarvestMultiplier: 1,
      chunoHarvestBonus: 0,
      extraWarmthDemand: { puna: 0, suni: 0, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 0 },
      unlockConceptId: "spoilage_chuno"
    },
    {
      season: 4,
      name: "Warming Currents",
      yearLabel: "Year 1 \xB7 Late Rain",
      weather: "mild",
      weatherLabel: "Unusually Warm Air",
      forecastText: "ALERT \u2014 Season 5: El Ni\xF1o Drought incoming! Lower Valley Maize yield will drop by 50%.",
      forecastDanger: true,
      totalMita: 6,
      maizeHarvestMultiplier: 1,
      chunoHarvestBonus: 0,
      extraWarmthDemand: { puna: 0, suni: 0, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 0 },
      unlockConceptId: "el_nino_forecast"
    },
    {
      season: 5,
      name: "El Ni\xF1o Drought",
      yearLabel: "Year 2 \xB7 Drought Crisis",
      weather: "drought",
      weatherLabel: "El Ni\xF1o Drought (-50% Maize)",
      forecastText: "Next Season: Skies clearing \u2014 rebuild Valley stocks before highland winter.",
      forecastDanger: false,
      totalMita: 7,
      maizeHarvestMultiplier: 0.5,
      chunoHarvestBonus: 0,
      extraWarmthDemand: { puna: 0, suni: 0, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 1 }
    },
    {
      season: 6,
      name: "Valley Recovery",
      yearLabel: "Year 2 \xB7 Cool Breeze",
      weather: "clear",
      weatherLabel: "Clear Recovery Skies",
      forecastText: "ALERT \u2014 Season 7: Deep Highland Frost! Puna needs +3 Wool & Suni needs +1 Wool.",
      forecastDanger: true,
      totalMita: 7,
      maizeHarvestMultiplier: 1,
      chunoHarvestBonus: 0,
      extraWarmthDemand: { puna: 0, suni: 0, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 0 }
    },
    {
      season: 7,
      name: "Highland Puna Frost",
      yearLabel: "Year 2 \xB7 Deep Freeze",
      weather: "frost",
      weatherLabel: "Severe Frost (+3 Puna Wool)",
      forecastText: "Next Season: Golden Harvest \u2014 great chance to stockpile Chu\xF1o & Wool.",
      forecastDanger: false,
      totalMita: 7,
      maizeHarvestMultiplier: 1,
      chunoHarvestBonus: 1,
      extraWarmthDemand: { puna: 3, suni: 1, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 0 }
    },
    {
      season: 8,
      name: "Bountiful Terraces",
      yearLabel: "Year 2 \xB7 Harvest",
      weather: "clear",
      weatherLabel: "Sunny Terraces",
      forecastText: "ALERT \u2014 Season 9: Twin El Ni\xF1o Shock! Valley Drought (-50% Maize) & Puna Cold (+2 Wool).",
      forecastDanger: true,
      totalMita: 7,
      maizeHarvestMultiplier: 1,
      chunoHarvestBonus: 0,
      extraWarmthDemand: { puna: 0, suni: 0, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 0 }
    },
    {
      season: 9,
      name: "Twin El Ni\xF1o Shock",
      yearLabel: "Year 3 \xB7 Peak Crisis",
      weather: "severe_elnino",
      weatherLabel: "Drought + Highland Cold",
      forecastText: "Next Season: Final Imperial Audit \u2014 keep every province fed and warm!",
      forecastDanger: false,
      totalMita: 7,
      maizeHarvestMultiplier: 0.5,
      chunoHarvestBonus: 0,
      extraWarmthDemand: { puna: 2, suni: 1, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 1 }
    },
    {
      season: 10,
      name: "Imperial Khipu Audit",
      yearLabel: "Year 3 \xB7 Final Season",
      weather: "clear",
      weatherLabel: "Festival of the Sun",
      forecastText: "Final Season: Maintain provincial balance to complete your stewardship!",
      forecastDanger: false,
      totalMita: 7,
      maizeHarvestMultiplier: 1,
      chunoHarvestBonus: 0,
      extraWarmthDemand: { puna: 0, suni: 0, quechua: 0 },
      extraFoodDemand: { puna: 0, suni: 0, quechua: 0 }
    }
  ];

  // src/sim/simulation.ts
  var AndeanSimulation = class extends eventemitter3_default {
    screen = "title";
    seasonIndex = 0;
    // 0..9
    score = 0;
    zeroShortfallSeasons = 0;
    tiers;
    activeConcept = null;
    seenConcepts = /* @__PURE__ */ new Set();
    tutorialStepIndex = -1;
    glossaryOpen = false;
    famineReason = null;
    lastSummary = null;
    constructor() {
      super();
      this.tiers = this.createInitialTiers();
    }
    createInitialTiers() {
      return {
        puna: {
          id: "puna",
          name: "Highland Puna",
          quechuaName: "4,200m \xB7 Cold Plateau",
          altitudeLabel: "Highland",
          specialtyLabel: "Chu\xF1o & Wool",
          stock: { maize: 1, chuno: 4, wool: 5 },
          mitaAssigned: 1,
          stability: 85,
          lastFoodShortfall: 0,
          lastWarmthShortfall: 0,
          lastSpoiledMaize: 0
        },
        suni: {
          id: "suni",
          name: "Mid-Highland Suni",
          quechuaName: "3,300m \xB7 Qullqa Hub",
          altitudeLabel: "Midland",
          specialtyLabel: "Qullqa Care",
          stock: { maize: 3, chuno: 3, wool: 3 },
          mitaAssigned: 2,
          stability: 85,
          lastFoodShortfall: 0,
          lastWarmthShortfall: 0,
          lastSpoiledMaize: 0
        },
        quechua: {
          id: "quechua",
          name: "Lower Valley Quechua",
          quechuaName: "2,400m \xB7 Maize Terraces",
          altitudeLabel: "Valley",
          specialtyLabel: "Maize Harvest",
          stock: { maize: 6, chuno: 1, wool: 2 },
          mitaAssigned: 2,
          stability: 85,
          lastFoodShortfall: 0,
          lastWarmthShortfall: 0,
          lastSpoiledMaize: 0
        }
      };
    }
    getCurrentSeasonConfig() {
      return SEASONS[Math.min(this.seasonIndex, SEASONS.length - 1)];
    }
    startNewGame(withTutorial = true) {
      this.screen = "playing";
      this.seasonIndex = 0;
      this.score = 0;
      this.zeroShortfallSeasons = 0;
      this.tiers = this.createInitialTiers();
      this.activeConcept = null;
      this.seenConcepts.clear();
      this.tutorialStepIndex = withTutorial ? 0 : -1;
      this.glossaryOpen = false;
      this.famineReason = null;
      this.lastSummary = null;
      this.emitChange();
    }
    setGlossaryOpen(open) {
      this.glossaryOpen = open;
      this.emitChange();
    }
    nextTutorialStep() {
      if (this.tutorialStepIndex < 0) return;
      if (this.tutorialStepIndex + 1 >= TUTORIAL_STEPS.length) {
        this.tutorialStepIndex = -1;
      } else {
        this.tutorialStepIndex += 1;
      }
      this.emitChange();
    }
    skipTutorial() {
      this.tutorialStepIndex = -1;
      this.emitChange();
    }
    dismissConcept() {
      this.activeConcept = null;
      this.emitChange();
    }
    getUnassignedMita() {
      const cfg = this.getCurrentSeasonConfig();
      const assigned = TIER_ORDER.reduce((sum, id) => sum + this.tiers[id].mitaAssigned, 0);
      return Math.max(0, cfg.totalMita - assigned);
    }
    adjustMita(tierId, delta) {
      if (this.screen !== "playing") return false;
      const tier = this.tiers[tierId];
      if (delta > 0) {
        if (this.getUnassignedMita() <= 0) return false;
        tier.mitaAssigned += 1;
      } else if (delta < 0) {
        if (tier.mitaAssigned <= 0) return false;
        tier.mitaAssigned -= 1;
      } else {
        return false;
      }
      if (this.tutorialStepIndex === 1) {
        this.tutorialStepIndex = 2;
      }
      this.emitChange();
      return true;
    }
    canTransfer(from, to, resource) {
      if (this.screen !== "playing" || from === to) return false;
      return this.tiers[from].stock[resource] > 0;
    }
    transferResource(from, to, resource, amount = 1) {
      if (this.screen !== "playing" || from === to) return false;
      const src = this.tiers[from];
      const dst = this.tiers[to];
      const actual = Math.min(amount, src.stock[resource]);
      if (actual <= 0) return false;
      src.stock[resource] -= actual;
      dst.stock[resource] += actual;
      if (this.tutorialStepIndex === 2) {
        this.tutorialStepIndex = 3;
      }
      this.emit("transfer", { from, to, resource });
      this.emitChange();
      return true;
    }
    computeTierProduction(tierId, cfg) {
      const m = this.tiers[tierId].mitaAssigned;
      if (tierId === "quechua") {
        const rawMaize = m * 5;
        const maize = Math.floor(rawMaize * cfg.maizeHarvestMultiplier);
        return { maize, chuno: 0, wool: 0 };
      }
      if (tierId === "suni") {
        return {
          maize: m * 1,
          chuno: m * 2,
          wool: m * 1
        };
      }
      const chunoPerWorker = 3 + cfg.chunoHarvestBonus;
      return {
        maize: 0,
        chuno: m * chunoPerWorker,
        wool: m * 3
      };
    }
    getMaizeSpoilageRate(cfg) {
      if (cfg.season < 3) return 0;
      const suniMita = this.tiers.suni.mitaAssigned;
      if (suniMita >= 2) return 0.05;
      if (suniMita === 1) return 0.12;
      return 0.25;
    }
    computeProjection() {
      const cfg = this.getCurrentSeasonConfig();
      const spoilageRate = this.getMaizeSpoilageRate(cfg);
      const tierProjections = {};
      let totalSupply = 0;
      let totalDemand = 0;
      const deficitNotes = [];
      for (const id of TIER_ORDER) {
        const tier = this.tiers[id];
        const produced = this.computeTierProduction(id, cfg);
        const foodDemand = BASE_DEMAND[id].food + cfg.extraFoodDemand[id];
        const warmthDemand = BASE_DEMAND[id].warmth + cfg.extraWarmthDemand[id];
        const availMaize = tier.stock.maize + produced.maize;
        const availChuno = tier.stock.chuno + produced.chuno;
        const availFood = availMaize + availChuno;
        const availWool = tier.stock.wool + produced.wool;
        const foodDeficit = Math.max(0, foodDemand - availFood);
        const warmthDeficit = Math.max(0, warmthDemand - availWool);
        const maizeEaten = Math.min(availMaize, foodDemand);
        const remainingFoodNeed = foodDemand - maizeEaten;
        const chunoEaten = Math.min(availChuno, remainingFoodNeed);
        const woolUsed = Math.min(availWool, warmthDemand);
        const maizeAfterEat = availMaize - maizeEaten;
        const projectedSpoilage = Math.floor(maizeAfterEat * spoilageRate);
        const finalMaize = maizeAfterEat - projectedSpoilage;
        const finalChuno = availChuno - chunoEaten;
        const finalWool = availWool - woolUsed;
        const totalTierNeed = foodDemand + warmthDemand;
        const remainingTotal = finalMaize + finalChuno + finalWool;
        const bufferRatio = totalTierNeed > 0 ? Number((remainingTotal / totalTierNeed).toFixed(1)) : 2;
        const isDeficit = foodDeficit > 0 || warmthDeficit > 0;
        if (foodDeficit > 0) deficitNotes.push(`${tier.name.split(" ").pop()} needs +${foodDeficit} Food`);
        if (warmthDeficit > 0) deficitNotes.push(`${tier.name.split(" ").pop()} needs +${warmthDeficit} Wool`);
        totalSupply += availFood + availWool;
        totalDemand += foodDemand + warmthDemand;
        tierProjections[id] = {
          id,
          produced,
          foodDemand,
          warmthDemand,
          projectedFoodAvailable: availFood,
          projectedWoolAvailable: availWool,
          foodDeficit,
          warmthDeficit,
          netMaize: finalMaize - tier.stock.maize,
          netChuno: finalChuno - tier.stock.chuno,
          netWool: finalWool - tier.stock.wool,
          projectedSpoilage,
          bufferRatio,
          isDeficit
        };
      }
      const totalDeficit = TIER_ORDER.reduce(
        (sum, id) => sum + tierProjections[id].foodDeficit + tierProjections[id].warmthDeficit,
        0
      );
      let tiltNormalized;
      let status;
      let headline;
      if (totalDeficit > 0) {
        tiltNormalized = -Math.min(1, 0.35 + totalDeficit * 0.14);
        status = totalDeficit >= 4 ? "crit" : "warn";
        headline = `Imbalance Warning: ${deficitNotes.slice(0, 2).join(" \xB7 ")}`;
      } else {
        const surplusRatio = (totalSupply - totalDemand) / Math.max(1, totalDemand);
        tiltNormalized = Math.min(0.65, Math.max(-0.15, surplusRatio * 0.45));
        status = "ok";
        const unassigned = this.getUnassignedMita();
        headline = unassigned > 0 ? `Balanced \u2014 Assign ${unassigned} remaining Mit'a worker${unassigned > 1 ? "s" : ""} before advancing!` : "Imperial Balance Stable \u2014 All provinces meet food & warmth needs!";
      }
      return {
        totalSupply,
        totalDemand,
        tiltNormalized,
        status,
        headline,
        tiers: tierProjections
      };
    }
    advanceSeason() {
      if (this.screen !== "playing") return;
      if (this.activeConcept || this.glossaryOpen) return;
      if (this.tutorialStepIndex >= 0) {
        this.tutorialStepIndex = -1;
      }
      const cfg = this.getCurrentSeasonConfig();
      const proj = this.computeProjection();
      const details = [];
      let anyShortfall = false;
      let totalSpoiled = 0;
      for (const id of TIER_ORDER) {
        const tier = this.tiers[id];
        const tp = proj.tiers[id];
        const availMaize = tier.stock.maize + tp.produced.maize;
        const availChuno = tier.stock.chuno + tp.produced.chuno;
        const availWool = tier.stock.wool + tp.produced.wool;
        const maizeEaten = Math.min(availMaize, tp.foodDemand);
        const chunoEaten = Math.min(availChuno, tp.foodDemand - maizeEaten);
        const woolUsed = Math.min(availWool, tp.warmthDemand);
        const remainingMaize = availMaize - maizeEaten;
        const spoiled = tp.projectedSpoilage;
        totalSpoiled += spoiled;
        tier.stock.maize = Math.max(0, remainingMaize - spoiled);
        tier.stock.chuno = Math.max(0, availChuno - chunoEaten);
        tier.stock.wool = Math.max(0, availWool - woolUsed);
        tier.lastFoodShortfall = tp.foodDeficit;
        tier.lastWarmthShortfall = tp.warmthDeficit;
        tier.lastSpoiledMaize = spoiled;
        if (tp.foodDeficit > 0 || tp.warmthDeficit > 0) {
          anyShortfall = true;
          const totalMiss = tp.foodDeficit + tp.warmthDeficit;
          const penalty = tp.projectedFoodAvailable === 0 && tp.foodDemand > 0 || tp.projectedWoolAvailable === 0 && tp.warmthDemand > 0 ? 100 : totalMiss * 26;
          tier.stability = Math.max(0, tier.stability - penalty);
          details.push(
            `${tier.name}: Short by ${tp.foodDeficit > 0 ? `${tp.foodDeficit} Food` : ""}${tp.foodDeficit > 0 && tp.warmthDeficit > 0 ? " & " : ""}${tp.warmthDeficit > 0 ? `${tp.warmthDeficit} Wool` : ""} (Stability ${tier.stability}%).`
          );
        } else {
          const bufferBonus = tp.bufferRatio >= 1.5 ? 5 : 0;
          tier.stability = Math.min(100, tier.stability + 8 + bufferBonus);
        }
      }
      if (totalSpoiled > 0) {
        details.push(`${totalSpoiled} Maize spoiled in storage (Chu\xF1o had 0 spoilage!).`);
      }
      const collapsedTier = TIER_ORDER.map((id) => this.tiers[id]).find((t) => t.stability <= 0);
      if (collapsedTier) {
        this.screen = "gameover";
        const cause = collapsedTier.lastFoodShortfall > 0 ? "ran out of food reserves (Maize & Chu\xF1o)" : "ran out of Llama Wool during cold mountain weather";
        this.famineReason = `${collapsedTier.name} fell into crisis in Season ${cfg.season} (${cfg.name}) because it ${cause}. Tip: Stockpile freeze-dried Chu\xF1o in Suni and move Wool uphill before frosts!`;
        this.lastSummary = {
          season: cfg.season,
          headline: `Famine in ${collapsedTier.name}`,
          details,
          hadShortfall: true
        };
        this.emit("gameover", this.getSnapshot());
        this.emitChange();
        return;
      }
      const avgStability = Math.round(
        TIER_ORDER.reduce((sum, id) => sum + this.tiers[id].stability, 0) / TIER_ORDER.length
      );
      const totalReserves = TIER_ORDER.reduce(
        (sum, id) => sum + this.tiers[id].stock.maize + this.tiers[id].stock.chuno + this.tiers[id].stock.wool,
        0
      );
      if (!anyShortfall) {
        this.zeroShortfallSeasons += 1;
        this.score += 120 + Math.round(avgStability * 0.5) + Math.min(40, totalReserves);
      } else {
        this.score += 45;
      }
      const summary = {
        season: cfg.season,
        headline: anyShortfall ? `Season ${cfg.season} Endured (With Shortfalls)` : `Season ${cfg.season} Balanced! (+${120 + Math.round(avgStability * 0.5)} pts)`,
        details: details.length > 0 ? details : ["All three ecological tiers met food and warmth demands smoothly!"],
        hadShortfall: anyShortfall
      };
      this.lastSummary = summary;
      this.emit("seasonResolved", summary);
      if (this.seasonIndex + 1 >= MAX_SEASONS) {
        this.screen = "victory";
        this.score += avgStability * 5 + this.zeroShortfallSeasons * 50;
        this.emit("victory", this.getSnapshot());
        this.emitChange();
        return;
      }
      this.seasonIndex += 1;
      const nextCfg = this.getCurrentSeasonConfig();
      if (nextCfg.unlockConceptId && !this.seenConcepts.has(nextCfg.unlockConceptId)) {
        const popup = CONCEPT_POPUPS[nextCfg.unlockConceptId];
        if (popup) {
          this.seenConcepts.add(nextCfg.unlockConceptId);
          this.activeConcept = popup;
        }
      }
      if (nextCfg.weather === "drought" || nextCfg.weather === "frost" || nextCfg.weather === "severe_elnino") {
        this.emit("alert", `${nextCfg.name}: ${nextCfg.weatherLabel}`);
      }
      this.emitChange();
    }
    getRank() {
      const avgStability = TIER_ORDER.reduce((sum, id) => sum + this.tiers[id].stability, 0) / TIER_ORDER.length;
      if (this.zeroShortfallSeasons >= 9 && avgStability >= 90) return "S \xB7 Grand Khipukamayuq";
      if (this.zeroShortfallSeasons >= 7 && avgStability >= 75) return "A \xB7 Royal Steward";
      if (this.zeroShortfallSeasons >= 5) return "B \xB7 Terrace Keeper";
      return "C \xB7 Apprentice Counter";
    }
    getSnapshot() {
      const cfg = this.getCurrentSeasonConfig();
      const projection = this.computeProjection();
      const imperialStability = Math.round(
        TIER_ORDER.reduce((sum, id) => sum + this.tiers[id].stability, 0) / TIER_ORDER.length
      );
      const aliveTiers = TIER_ORDER.filter((id) => this.tiers[id].stability > 0).length;
      return {
        screen: this.screen,
        season: cfg.season,
        maxSeasons: MAX_SEASONS,
        score: this.score,
        lives: aliveTiers,
        totalMita: cfg.totalMita,
        unassignedMita: this.getUnassignedMita(),
        weather: cfg.weather,
        weatherLabel: cfg.weatherLabel,
        forecastUnlocked: cfg.season >= 4,
        bufferUnlocked: cfg.season >= 2,
        spoilageActive: cfg.season >= 3,
        imperialStability,
        zeroShortfallSeasons: this.zeroShortfallSeasons,
        tiers: {
          puna: { ...this.tiers.puna, stock: { ...this.tiers.puna.stock } },
          suni: { ...this.tiers.suni, stock: { ...this.tiers.suni.stock } },
          quechua: { ...this.tiers.quechua, stock: { ...this.tiers.quechua.stock } }
        },
        projection,
        activeConcept: this.activeConcept,
        tutorialStepIndex: this.tutorialStepIndex,
        glossaryOpen: this.glossaryOpen,
        famineReason: this.famineReason,
        lastSummary: this.lastSummary,
        player: {
          role: "Imperial Khipukamayuq",
          rank: this.getRank(),
          seasonsSurvived: this.screen === "victory" ? MAX_SEASONS : Math.max(0, cfg.season - 1)
        }
      };
    }
    emitChange() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

  // src/ui/DashboardUI.ts
  var RESOURCE_META = {
    maize: { label: "Maize", icon: "assets/sprites/maize_icon.png" },
    chuno: { label: "Chu\xF1o", icon: "assets/sprites/chuno_icon.png" },
    wool: { label: "Wool", icon: "assets/sprites/wool_icon.png" }
  };
  var DashboardUI = class {
    root;
    sim;
    sound;
    toastEl;
    toastTimer = null;
    hudWrap;
    overlayWrap;
    tutorialEl;
    constructor(root, sim, sound) {
      this.root = root;
      this.sim = sim;
      this.sound = sound;
      this.root.innerHTML = "";
      this.hudWrap = document.createElement("div");
      this.hudWrap.style.display = "flex";
      this.hudWrap.style.flexDirection = "column";
      this.hudWrap.style.flex = "1";
      this.hudWrap.style.minHeight = "0";
      this.root.appendChild(this.hudWrap);
      this.tutorialEl = document.createElement("div");
      this.tutorialEl.className = "tutorial-coach hidden";
      this.root.appendChild(this.tutorialEl);
      this.toastEl = document.createElement("div");
      this.toastEl.className = "season-toast";
      this.root.appendChild(this.toastEl);
      this.overlayWrap = document.createElement("div");
      this.overlayWrap.className = "overlay-backdrop hidden";
      this.root.appendChild(this.overlayWrap);
      this.bindEvents();
      this.sim.on("stateChanged", (snap) => this.render(snap));
      this.sim.on("seasonResolved", (summary) => this.showToast(summary));
      this.sim.on("alert", () => this.sound.playAlert());
      this.sim.on("victory", () => this.sound.playVictory());
      this.sim.on("gameover", () => this.sound.playFamine());
      this.render(this.sim.getSnapshot());
    }
    bindEvents() {
      this.root.addEventListener("click", (ev) => {
        const target = ev.target?.closest("[data-action]");
        if (!target) return;
        this.sound.unlockAndStartBgm();
        const action = target.dataset.action;
        if (action === "start-tutorial") {
          this.sound.playKnotChime();
          this.sim.startNewGame(true);
        } else if (action === "start-direct") {
          this.sound.playKnotChime();
          this.sim.startNewGame(false);
        } else if (action === "mita") {
          const tier = target.dataset.tier;
          const delta = Number(target.dataset.delta);
          if (this.sim.adjustMita(tier, delta)) {
            this.sound.playKnotChime();
            this.sound.playScaleSettle();
          }
        } else if (action === "transfer") {
          const from = target.dataset.from;
          const to = target.dataset.to;
          const resource = target.dataset.resource;
          if (this.sim.transferResource(from, to, resource, 1)) {
            this.sound.playTransfer();
            this.sound.playScaleSettle();
          }
        } else if (action === "advance-season") {
          this.sound.playSeasonTurn();
          this.sim.advanceSeason();
        } else if (action === "toggle-mute") {
          this.sound.toggleMute();
          this.sound.playClick();
          this.render(this.sim.getSnapshot());
        } else if (action === "open-glossary") {
          this.sound.playClick();
          this.sim.setGlossaryOpen(true);
        } else if (action === "close-glossary") {
          this.sound.playClick();
          this.sim.setGlossaryOpen(false);
        } else if (action === "dismiss-concept") {
          this.sound.playKnotChime();
          this.sim.dismissConcept();
        } else if (action === "tutorial-next") {
          this.sound.playClick();
          this.sim.nextTutorialStep();
        } else if (action === "tutorial-skip") {
          this.sound.playClick();
          this.sim.skipTutorial();
        } else if (action === "play-again") {
          this.sound.playKnotChime();
          this.sim.startNewGame(false);
        }
      });
    }
    showToast(summary) {
      const color = summary.hadShortfall ? "#ffb8b3" : "#9ff0ba";
      this.toastEl.innerHTML = `
      <div style="font-family: var(--font-display); font-size: 15px; color: ${color}; margin-bottom: 3px;">
        ${summary.headline}
      </div>
      <div>${summary.details.join("<br/>")}</div>
    `;
      this.toastEl.classList.add("visible");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastEl.classList.remove("visible");
      }, 3600);
    }
    render(snap) {
      this.renderHud(snap);
      this.renderTutorial(snap);
      this.renderOverlays(snap);
    }
    renderHud(snap) {
      if (snap.screen === "title") {
        this.hudWrap.innerHTML = "";
        return;
      }
      const cfg = this.sim.getCurrentSeasonConfig();
      const isMuted = this.sound.isMuted();
      const weatherCls = snap.weather === "drought" || snap.weather === "severe_elnino" ? "drought" : snap.weather === "frost" ? "frost" : "";
      const mitaKnotsHtml = Array.from({ length: snap.totalMita }, (_, idx) => {
        const filled = idx < snap.unassignedMita;
        return `<span class="khipu-knot ${filled ? "" : "empty"}" title="${filled ? "Available Mit'a Worker" : "Assigned"}"></span>`;
      }).join("");
      const tutStep = snap.tutorialStepIndex >= 0 ? TUTORIAL_STEPS[snap.tutorialStepIndex] : null;
      const focusMita = tutStep?.focusTarget === "mita";
      const focusDepots = tutStep?.focusTarget === "depots";
      const focusAdvance = tutStep?.focusTarget === "advance";
      const forecastHtml = snap.forecastUnlocked ? `<div class="forecast-strip interactive ${cfg.forecastDanger ? "danger" : ""}">
          <span><strong>Forecast:</strong> ${cfg.forecastText}</span>
        </div>` : "";
      const tierCardsHtml = TIER_ORDER.map((id) => {
        const tier = snap.tiers[id];
        const tp = snap.projection.tiers[id];
        const stabColor = tier.stability >= 70 ? "#4caf73" : tier.stability >= 40 ? "#e8a43a" : "#e85046";
        const prodLabel = id === "quechua" ? `+${Math.floor(5 * cfg.maizeHarvestMultiplier)} Maize / worker` : id === "suni" ? "+2 Chu\xF1o, +1 Maize, +1 Wool / worker" : `+${3 + cfg.chunoHarvestBonus} Chu\xF1o, +3 Wool / worker`;
        const binsHtml = ["maize", "chuno", "wool"].map((res) => {
          const meta = RESOURCE_META[res];
          const count = tier.stock[res];
          const net = res === "maize" ? tp.netMaize : res === "chuno" ? tp.netChuno : tp.netWool;
          const deltaCls = net > 0 ? "pos" : net < 0 ? "neg" : "neu";
          const deltaTxt = net > 0 ? `+${net}` : `${net}`;
          const isShort = res === "wool" && tp.warmthDeficit > 0 || (res === "maize" || res === "chuno") && tp.foodDeficit > 0;
          const upTarget = id === "quechua" ? "suni" : id === "suni" ? "puna" : null;
          const downTarget = id === "puna" ? "suni" : id === "suni" ? "quechua" : null;
          const xferButtons = [
            upTarget ? `<button class="xfer-btn" data-action="transfer" data-from="${id}" data-to="${upTarget}" data-resource="${res}" ${count <= 0 ? "disabled" : ""} title="Send 1 ${meta.label} up to ${upTarget.toUpperCase()}">\u2191</button>` : "",
            downTarget ? `<button class="xfer-btn" data-action="transfer" data-from="${id}" data-to="${downTarget}" data-resource="${res}" ${count <= 0 ? "disabled" : ""} title="Send 1 ${meta.label} down to ${downTarget.toUpperCase()}">\u2193</button>` : ""
          ].join("");
          return `
            <div class="depot-bin ${isShort ? "shortage" : ""}">
              <div class="bin-top">
                <img class="bin-icon" src="${meta.icon}" alt="${meta.label}" />
                <span class="bin-count">${count}</span>
              </div>
              <div class="bin-name">${meta.label}</div>
              <div class="bin-delta ${deltaCls}">Net ${deltaTxt}</div>
              <div class="bin-transfers">${xferButtons}</div>
            </div>
          `;
        }).join("");
        const bufferCls = tp.bufferRatio >= 1.5 ? "" : tp.bufferRatio >= 1 ? "low" : "crit";
        const bufferBadge = snap.bufferUnlocked ? `<span class="buffer-tag ${bufferCls}">Buffer ${tp.bufferRatio.toFixed(1)}\xD7</span>` : "";
        const spoilNote = snap.spoilageActive && tp.projectedSpoilage > 0 ? `<span style="color:#ffba8c;">\u2212${tp.projectedSpoilage} spoil</span>` : "";
        return `
        <section class="tier-card tier-${id} interactive ${tp.isDeficit ? "deficit" : ""} ${focusMita || focusDepots ? "tutorial-focus" : ""}">
          <div class="tier-header">
            <div class="tier-title-wrap">
              <div class="tier-name">${tier.name}</div>
              <div class="tier-sub">${tier.quechuaName}</div>
            </div>
            <div class="stability-pill">
              <span class="stability-text" style="color:${stabColor};">Stability ${tier.stability}%</span>
              <div class="stability-bar">
                <div class="stability-fill" style="width:${tier.stability}%; background:${stabColor};"></div>
              </div>
            </div>
          </div>

          <div class="mita-row">
            <div class="mita-label">
              <strong>Mit'a Labor:</strong> ${prodLabel}
            </div>
            <div class="stepper">
              <button class="step-btn" data-action="mita" data-tier="${id}" data-delta="-1" ${tier.mitaAssigned <= 0 ? "disabled" : ""} aria-label="Remove Mit'a from ${tier.name}">\u2212</button>
              <span class="step-val">${tier.mitaAssigned}</span>
              <button class="step-btn" data-action="mita" data-tier="${id}" data-delta="1" ${snap.unassignedMita <= 0 ? "disabled" : ""} aria-label="Add Mit'a to ${tier.name}">+</button>
            </div>
          </div>

          <div class="bins-grid">${binsHtml}</div>

          <div class="tier-footer">
            <span>Need: <strong>${tp.foodDemand} Food</strong> \xB7 <strong>${tp.warmthDemand} Wool</strong></span>
            <span>${spoilNote} ${bufferBadge}</span>
          </div>
        </section>
      `;
      }).join("");
      const hintText = snap.projection.status !== "ok" ? `<strong>Action Needed:</strong> Move supplies with \u2191/\u2193 or shift Mit'a workers to fix red shortages.` : snap.unassignedMita > 0 ? `<strong>Tip:</strong> You still have ${snap.unassignedMita} unassigned Mit'a worker${snap.unassignedMita > 1 ? "s" : ""}!` : `<strong>Ready:</strong> All provinces balanced. Advance to tie Season ${snap.season}'s knot on your Khipu.`;
      this.hudWrap.innerHTML = `
      <header class="hud-top interactive">
        <div class="hud-brand">
          <span class="hud-season-badge">Season ${snap.season}/${snap.maxSeasons} \xB7 ${cfg.name}</span>
          <span class="hud-weather-pill ${weatherCls}">${snap.weatherLabel}</span>
        </div>

        <div class="hud-khipu-group">
          <div class="khipu-stat" title="Unassigned Mit'a rotational labor knots">
            <span>Mit'a Free: <strong>${snap.unassignedMita}/${snap.totalMita}</strong></span>
            <span class="khipu-knots">${mitaKnotsHtml}</span>
          </div>
          <div class="khipu-stat">
            <span>Khipu Score: <strong style="color:var(--gold-bright);">${snap.score}</strong></span>
          </div>
        </div>

        <div class="hud-actions">
          <button class="icon-btn" data-action="open-glossary" title="Glossary & Rules (H)">? Glossary</button>
          <button class="icon-btn" data-action="toggle-mute" title="Toggle Sound (M)">${isMuted ? "Muted" : "Sound"}</button>
        </div>
      </header>

      ${forecastHtml}

      <div class="play-layout">
        <div class="scale-readout-row">
          <div class="scale-pill ${snap.projection.status}">
            ${snap.projection.headline}
          </div>
        </div>

        <div class="tiers-deck">
          ${tierCardsHtml}
        </div>

        <footer class="action-bar interactive">
          <div class="action-hint">${hintText}</div>
          <button class="primary-btn ${focusAdvance ? "tutorial-focus" : ""}" data-action="advance-season">
            Advance Season \u2192
          </button>
        </footer>
      </div>
    `;
    }
    renderTutorial(snap) {
      if (snap.screen !== "playing" || snap.tutorialStepIndex < 0 || snap.activeConcept !== null || snap.glossaryOpen) {
        this.tutorialEl.classList.add("hidden");
        return;
      }
      const step = TUTORIAL_STEPS[snap.tutorialStepIndex];
      if (!step) {
        this.tutorialEl.classList.add("hidden");
        return;
      }
      this.tutorialEl.classList.remove("hidden");
      this.tutorialEl.innerHTML = `
      <img src="assets/sprites/khipukamayuq.png" alt="Khipukamayuq Guide" />
      <div class="tutorial-copy">
        <div class="tutorial-step-tag">Interactive Tutorial \xB7 Step ${step.stepNumber} of ${step.totalSteps}</div>
        <div style="font-family: var(--font-display); font-size: 16px; color: var(--gold-bright);">${step.title}</div>
        <div class="tutorial-text">${step.body}</div>
      </div>
      <div class="tutorial-btns">
        <button class="icon-btn" data-action="tutorial-next">${step.stepNumber === step.totalSteps ? "Got It" : "Next \u2192"}</button>
        <button class="secondary-btn" style="min-height: 30px; padding: 3px 8px; font-size: 12px;" data-action="tutorial-skip">Skip</button>
      </div>
    `;
    }
    renderOverlays(snap) {
      if (snap.screen === "title") {
        this.overlayWrap.className = "overlay-backdrop title-mode";
        this.overlayWrap.innerHTML = `
        <div class="title-card">
          <div class="title-emblem">
            <img src="assets/sprites/khipukamayuq.png" alt="Khipukamayuq" />
            <img src="assets/sprites/qullqa_depot.png" alt="Qullqa Storehouse" />
          </div>
          <h1 class="title-heading">Andean Qullqa Balance</h1>
          <p class="title-sub">
            Step into the sandals of an <strong>Imperial Khipukamayuq</strong> (State Accountant).
            Balance <em>mit'a</em> labor, freeze-dried <em>chu\xF1o</em>, and regional <em>qullqa</em> storehouses across three mountain altitudes to protect the empire from El Ni\xF1o droughts and frosts.
          </p>
          <div class="title-pillars">
            <div class="pillar-chip">
              <img src="assets/sprites/maize_icon.png" alt="Maize" />
              <strong>Lower Valley</strong>
              <span>Maize Terraces</span>
            </div>
            <div class="pillar-chip">
              <img src="assets/sprites/chuno_icon.png" alt="Chuno" />
              <strong>Mid-Highland</strong>
              <span>Qullqa Hub</span>
            </div>
            <div class="pillar-chip">
              <img src="assets/sprites/wool_icon.png" alt="Llama Wool" />
              <strong>Highland Puna</strong>
              <span>Chu\xF1o & Wool</span>
            </div>
          </div>
          <div class="title-btn-row">
            <button class="primary-btn" data-action="start-tutorial">Begin Stewardship</button>
            <button class="secondary-btn" data-action="start-direct">Skip Tutorial</button>
          </div>
        </div>
      `;
        return;
      }
      if (snap.glossaryOpen) {
        const itemsHtml = GLOSSARY_ENTRIES.map(
          (g) => `
        <div class="glossary-item">
          <div class="glossary-term">${g.term} <span style="font-family:var(--font-body); font-size:12px; color:var(--muted); font-weight:400;">(${g.pronunciation})</span></div>
          <div class="glossary-def">${g.definition}</div>
        </div>
      `
        ).join("");
        this.overlayWrap.className = "overlay-backdrop";
        this.overlayWrap.innerHTML = `
        <div class="edu-modal">
          <div class="edu-header">
            <img class="edu-portrait" src="assets/sprites/khipukamayuq.png" alt="Khipukamayuq" />
            <div>
              <div class="edu-kicker">Khipukamayuq Handbook</div>
              <h2 class="edu-title">Andean Logistics Glossary</h2>
            </div>
          </div>
          <div class="glossary-list">${itemsHtml}</div>
          <div class="edu-actions">
            <button class="primary-btn" data-action="close-glossary">Back to Terraces</button>
          </div>
        </div>
      `;
        return;
      }
      if (snap.activeConcept) {
        const c = snap.activeConcept;
        this.overlayWrap.className = "overlay-backdrop";
        this.overlayWrap.innerHTML = `
        <div class="edu-modal">
          <div class="edu-header">
            <img class="edu-portrait" src="assets/sprites/khipukamayuq.png" alt="Khipukamayuq" />
            <div>
              <div class="edu-kicker">${c.kicker}</div>
              <h2 class="edu-title">${c.title}</h2>
            </div>
          </div>
          <p class="edu-body">${c.body}</p>
          <div class="edu-callout">${c.realWorldNote}</div>
          <div class="edu-actions">
            <button class="primary-btn" data-action="dismiss-concept">Continue Stewardship</button>
          </div>
        </div>
      `;
        return;
      }
      if (snap.screen === "victory" || snap.screen === "gameover") {
        const isWin = snap.screen === "victory";
        this.overlayWrap.className = "overlay-backdrop";
        this.overlayWrap.innerHTML = `
        <div class="edu-modal" style="text-align:center; align-items:center;">
          <img class="edu-portrait" src="assets/sprites/${isWin ? "khipukamayuq" : "qullqa_depot"}.png" alt="Audit Result" style="width:80px; height:80px;" />
          <div class="edu-kicker">${isWin ? "Imperial Stewardship Complete!" : "Provincial Famine Alert"}</div>
          <h2 class="edu-title">${isWin ? snap.player.rank : "The Balance Scale Tipped"}</h2>
          <p class="edu-body">
            ${isWin ? "Your knotted khipu records and well-stocked qullqa granaries carried all three Andean ecological tiers safely through El Ni\xF1o droughts and highland frosts!" : snap.famineReason ?? "A province fell into famine."}
          </p>
          <div class="audit-grid">
            <div class="audit-stat">
              <div class="audit-val">${snap.score}</div>
              <div class="audit-lbl">Khipu Score</div>
            </div>
            <div class="audit-stat">
              <div class="audit-val">${snap.player.seasonsSurvived}/${snap.maxSeasons}</div>
              <div class="audit-lbl">Seasons Balanced</div>
            </div>
            <div class="audit-stat">
              <div class="audit-val">${snap.imperialStability}%</div>
              <div class="audit-lbl">Avg Stability</div>
            </div>
          </div>
          <div class="edu-actions" style="justify-content:center; width:100%;">
            <button class="primary-btn" data-action="play-again">Play Again</button>
          </div>
        </div>
      `;
        return;
      }
      this.overlayWrap.className = "overlay-backdrop hidden";
      this.overlayWrap.innerHTML = "";
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new AndeanSimulation();
    const sound = new SoundManager();
    void sound.preload();
    const gameContainer = document.getElementById("game-container");
    const uiRoot = document.getElementById("ui-root");
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: gameContainer,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1d140e",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [AndeanScene]
    });
    phaserGame.scene.start("AndeanScene", { sim });
    phaserGame.events.once("ready", () => {
      const canvas = phaserGame.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    new DashboardUI(uiRoot, sim, sound);
    window.addEventListener("keydown", (ev) => {
      const snap = sim.getSnapshot();
      if (ev.key === "m" || ev.key === "M") {
        sound.unlockAndStartBgm();
        sound.toggleMute();
        sound.playClick();
      } else if (ev.key === "h" || ev.key === "H") {
        if (snap.screen === "playing") {
          sound.unlockAndStartBgm();
          sound.playClick();
          sim.setGlossaryOpen(!snap.glossaryOpen);
        }
      } else if (ev.key === "Escape") {
        if (snap.glossaryOpen) sim.setGlossaryOpen(false);
        else if (snap.activeConcept) sim.dismissConcept();
      } else if (ev.key === "Enter" || ev.key === " ") {
        if (snap.screen === "title") {
          ev.preventDefault();
          sound.unlockAndStartBgm();
          sound.playKnotChime();
          sim.startNewGame(true);
        } else if (snap.screen === "playing" && snap.activeConcept) {
          ev.preventDefault();
          sound.playKnotChime();
          sim.dismissConcept();
        } else if (snap.screen === "playing" && !snap.glossaryOpen) {
          ev.preventDefault();
          sound.playSeasonTurn();
          sim.advanceSeason();
        }
      }
    });
    const handle = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const scene = phaserGame.scene.getScene("AndeanScene");
        if (scene && scene.scene.isActive()) {
          const steps = Math.max(1, Math.round(seconds * 60));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            scene.stepSimulation(dt);
          }
        }
      },
      pause() {
        phaserGame.scene.pause("AndeanScene");
      },
      resume() {
        phaserGame.scene.resume("AndeanScene");
      },
      startGame(withTutorial = true) {
        sim.startNewGame(withTutorial);
      },
      advanceSeason() {
        sim.advanceSeason();
      },
      adjustMita(tier, delta) {
        return sim.adjustMita(tier, delta);
      },
      transferResource(from, to, resource) {
        return sim.transferResource(from, to, resource, 1);
      },
      dismissModal() {
        const snap = sim.getSnapshot();
        if (snap.glossaryOpen) sim.setGlossaryOpen(false);
        if (snap.activeConcept) sim.dismissConcept();
        if (snap.tutorialStepIndex >= 0) sim.skipTutorial();
      },
      toggleMute() {
        return sound.toggleMute();
      }
    };
    window.game = handle;
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLURZUk1hdC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NvdW5kTWFuYWdlci50cyIsICIuLi9zcmMvc2NlbmVzL0FuZGVhblNjZW5lLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL2RhdGEvZWR1Y2F0aW9uLnRzIiwgIi4uL3NyYy9kYXRhL3NlYXNvbnMudHMiLCAiLi4vc3JjL3NpbS9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9EYXNoYm9hcmRVSS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi9hdWRpby9zb3VuZE1hbmFnZXInO1xuaW1wb3J0IHsgQW5kZWFuU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9BbmRlYW5TY2VuZSc7XG5pbXBvcnQgeyBBbmRlYW5TaW11bGF0aW9uIH0gZnJvbSAnLi9zaW0vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBEYXNoYm9hcmRVSSB9IGZyb20gJy4vdWkvRGFzaGJvYXJkVUknO1xuaW1wb3J0IHsgUmVzb3VyY2VUeXBlLCBUaWVySWQgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGlmIGZvbnRzIGZhaWwgdG8gcmVwb3J0IHJlYWR5XG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IEFuZGVhblNpbXVsYXRpb24oKTtcbiAgY29uc3Qgc291bmQgPSBuZXcgU291bmRNYW5hZ2VyKCk7XG4gIHZvaWQgc291bmQucHJlbG9hZCgpO1xuXG4gIGNvbnN0IGdhbWVDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1jb250YWluZXInKSE7XG4gIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290JykhO1xuXG4gIGNvbnN0IHBoYXNlckdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogZ2FtZUNvbnRhaW5lcixcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFkMTQwZScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW0FuZGVhblNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gU3RhcnQgQW5kZWFuU2NlbmUgd2l0aCBvdXIgc2ltdWxhdGlvbiBpbnN0YW5jZVxuICBwaGFzZXJHYW1lLnNjZW5lLnN0YXJ0KCdBbmRlYW5TY2VuZScsIHsgc2ltIH0pO1xuXG4gIC8vIFdlYkdMIGNvbnRleHQgbG9zcyBzYWZlZ3VhcmRcbiAgcGhhc2VyR2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gcGhhc2VyR2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIG5ldyBEYXNoYm9hcmRVSSh1aVJvb3QsIHNpbSwgc291bmQpO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBhY2Nlc3NpYmlsaXR5XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGV2KSA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGlmIChldi5rZXkgPT09ICdtJyB8fCBldi5rZXkgPT09ICdNJykge1xuICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHNvdW5kLnBsYXlDbGljaygpO1xuICAgIH0gZWxzZSBpZiAoZXYua2V5ID09PSAnaCcgfHwgZXYua2V5ID09PSAnSCcpIHtcbiAgICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgICBzaW0uc2V0R2xvc3NhcnlPcGVuKCFzbmFwLmdsb3NzYXJ5T3Blbik7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChldi5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICBpZiAoc25hcC5nbG9zc2FyeU9wZW4pIHNpbS5zZXRHbG9zc2FyeU9wZW4oZmFsc2UpO1xuICAgICAgZWxzZSBpZiAoc25hcC5hY3RpdmVDb25jZXB0KSBzaW0uZGlzbWlzc0NvbmNlcHQoKTtcbiAgICB9IGVsc2UgaWYgKGV2LmtleSA9PT0gJ0VudGVyJyB8fCBldi5rZXkgPT09ICcgJykge1xuICAgICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHNvdW5kLnBsYXlLbm90Q2hpbWUoKTtcbiAgICAgICAgc2ltLnN0YXJ0TmV3R2FtZSh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAoc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiBzbmFwLmFjdGl2ZUNvbmNlcHQpIHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgc291bmQucGxheUtub3RDaGltZSgpO1xuICAgICAgICBzaW0uZGlzbWlzc0NvbmNlcHQoKTtcbiAgICAgIH0gZWxzZSBpZiAoc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhc25hcC5nbG9zc2FyeU9wZW4pIHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgc291bmQucGxheVNlYXNvblR1cm4oKTtcbiAgICAgICAgc2ltLmFkdmFuY2VTZWFzb24oKTtcbiAgICAgIH1cbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSB0eXBlZCB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGRldGVybWluaXN0aWMgaW5zcGVjdGlvbiAmIHBsYXl0ZXN0aW5nXG4gIGNvbnN0IGhhbmRsZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzY2VuZSA9IHBoYXNlckdhbWUuc2NlbmUuZ2V0U2NlbmUoJ0FuZGVhblNjZW5lJykgYXMgQW5kZWFuU2NlbmUgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoc2NlbmUgJiYgc2NlbmUuc2NlbmUuaXNBY3RpdmUoKSkge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBzY2VuZS5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5wYXVzZSgnQW5kZWFuU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHBoYXNlckdhbWUuc2NlbmUucmVzdW1lKCdBbmRlYW5TY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKHdpdGhUdXRvcmlhbCA9IHRydWUpIHtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUod2l0aFR1dG9yaWFsKTtcbiAgICB9LFxuICAgIGFkdmFuY2VTZWFzb24oKSB7XG4gICAgICBzaW0uYWR2YW5jZVNlYXNvbigpO1xuICAgIH0sXG4gICAgYWRqdXN0TWl0YSh0aWVyOiBUaWVySWQsIGRlbHRhOiBudW1iZXIpIHtcbiAgICAgIHJldHVybiBzaW0uYWRqdXN0TWl0YSh0aWVyLCBkZWx0YSk7XG4gICAgfSxcbiAgICB0cmFuc2ZlclJlc291cmNlKGZyb206IFRpZXJJZCwgdG86IFRpZXJJZCwgcmVzb3VyY2U6IFJlc291cmNlVHlwZSkge1xuICAgICAgcmV0dXJuIHNpbS50cmFuc2ZlclJlc291cmNlKGZyb20sIHRvLCByZXNvdXJjZSwgMSk7XG4gICAgfSxcbiAgICBkaXNtaXNzTW9kYWwoKSB7XG4gICAgICBjb25zdCBzbmFwID0gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgICBpZiAoc25hcC5nbG9zc2FyeU9wZW4pIHNpbS5zZXRHbG9zc2FyeU9wZW4oZmFsc2UpO1xuICAgICAgaWYgKHNuYXAuYWN0aXZlQ29uY2VwdCkgc2ltLmRpc21pc3NDb25jZXB0KCk7XG4gICAgICBpZiAoc25hcC50dXRvcmlhbFN0ZXBJbmRleCA+PSAwKSBzaW0uc2tpcFR1dG9yaWFsKCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgcmV0dXJuIHNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICB9LFxuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kTWFuYWdlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zMixcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYW5kZWFuX3F1bGxxYV9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYW5kZWFuX2JnbS5tcDMnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vY2xpY2sud2F2JyxcbiAgICAgIGtub3Q6ICdhc3NldHMvYXVkaW8va25vdF9jaGltZS53YXYnLFxuICAgICAgdHJhbnNmZXI6ICdhc3NldHMvYXVkaW8vdHJhbnNmZXIud2F2JyxcbiAgICAgIHNjYWxlOiAnYXNzZXRzL2F1ZGlvL3NjYWxlX3NldHRsZS53YXYnLFxuICAgICAgc2Vhc29uOiAnYXNzZXRzL2F1ZGlvL3NlYXNvbl90dXJuLndhdicsXG4gICAgICBhbGVydDogJ2Fzc2V0cy9hdWRpby9hbGVydC53YXYnLFxuICAgICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby92aWN0b3J5LndhdicsXG4gICAgICBmYW1pbmU6ICdhc3NldHMvYXVkaW8vZmFtaW5lLndhdicsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q2xpY2soKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIHsgdm9sdW1lOiAwLjU1LCBqaXR0ZXI6IDAuMDggfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUtub3RDaGltZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2tub3QnLCB7IHZvbHVtZTogMC42LCBqaXR0ZXI6IDAuMSB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VHJhbnNmZXIoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd0cmFuc2ZlcicsIHsgdm9sdW1lOiAwLjU1LCBqaXR0ZXI6IDAuMDkgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNjYWxlU2V0dGxlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2NhbGUnLCB7IHZvbHVtZTogMC41LCBqaXR0ZXI6IDAuMDYsIG1pbkdhcE1zOiAxNDAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNlYXNvblR1cm4oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZWFzb24nLCB7IHZvbHVtZTogMC42OCwgbWluR2FwTXM6IDI1MCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5QWxlcnQoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdhbGVydCcsIHsgdm9sdW1lOiAwLjcyLCBtaW5HYXBNczogMzAwIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlWaWN0b3J5KCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndmljdG9yeScsIHsgdm9sdW1lOiAwLjc1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlGYW1pbmUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdmYW1pbmUnLCB7IHZvbHVtZTogMC43NSB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQW5kZWFuU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IEdhbWVTdGF0ZVNuYXBzaG90LCBSZXNvdXJjZVR5cGUsIFRpZXJJZCwgVHJhbnNmZXJFdmVudFBheWxvYWQsIFdlYXRoZXJUeXBlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgQ2xvdWRJdGVtIHtcbiAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgYmFzZVk6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFdlYXRoZXJNb3RlIHtcbiAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQW5kZWFuU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IEFuZGVhblNpbXVsYXRpb247XG4gIHByaXZhdGUgYmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgd2VhdGhlck92ZXJsYXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuXG4gIC8vIEJhbGFuY2UgU2NhbGUgRnVsY3J1bSB2aXN1YWwgYXNzZW1ibHlcbiAgcHJpdmF0ZSBzY2FsZVJvb3QhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGZ1bGNydW1TcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgYmVhbUNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYmVhbVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBsZWZ0UGFuQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSByaWdodFBhbkNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgbGVmdFBhblZhbHVlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHJpZ2h0UGFuVmFsdWVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgbmVlZGxlR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIC8vIFN3YXlpbmcgZGVjb3JhdGl2ZSBLaGlwdSBjb3JkcyAobGVmdCAmIHJpZ2h0IGZyYW1lIGFjY2VudHMpXG4gIHByaXZhdGUga2hpcHVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgLy8gQW1iaWVudCBjbG91ZHMgYW5kIHdlYXRoZXIgbW90ZXNcbiAgcHJpdmF0ZSBjbG91ZHM6IENsb3VkSXRlbVtdID0gW107XG4gIHByaXZhdGUgd2VhdGhlck1vdGVzOiBXZWF0aGVyTW90ZVtdID0gW107XG5cbiAgLy8gU21vb3RoIHNwcmluZyBzdGF0ZSBmb3IgYmFsYW5jZSBiZWFtIHRpbHRcbiAgcHJpdmF0ZSBjdXJyZW50VGlsdCA9IDA7XG4gIHByaXZhdGUgdGFyZ2V0VGlsdCA9IDA7XG4gIHByaXZhdGUgdGlsdFZlbG9jaXR5ID0gMDtcbiAgcHJpdmF0ZSBzaW1DbG9jayA9IDA7XG4gIHByaXZhdGUgY3VycmVudFdlYXRoZXI6IFdlYXRoZXJUeXBlID0gJ2NsZWFyJztcbiAgcHJpdmF0ZSBsYXN0U25hcHNob3Q6IEdhbWVTdGF0ZVNuYXBzaG90IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYm91bmRPblN0YXRlITogKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KSA9PiB2b2lkO1xuICBwcml2YXRlIGJvdW5kT25UcmFuc2ZlciE6IChwYXlsb2FkOiBUcmFuc2ZlckV2ZW50UGF5bG9hZCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZE9uUmVzaXplITogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdBbmRlYW5TY2VuZScpO1xuICB9XG5cbiAgcHVibGljIGluaXQoZGF0YTogeyBzaW06IEFuZGVhblNpbXVsYXRpb24gfSk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gZGF0YS5zaW07XG4gICAgdGhpcy5jdXJyZW50VGlsdCA9IDA7XG4gICAgdGhpcy50YXJnZXRUaWx0ID0gMDtcbiAgICB0aGlzLnRpbHRWZWxvY2l0eSA9IDA7XG4gICAgdGhpcy5zaW1DbG9jayA9IDA7XG4gICAgdGhpcy5jbG91ZHMgPSBbXTtcbiAgICB0aGlzLndlYXRoZXJNb3RlcyA9IFtdO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ190ZXJyYWNlcycsICdhc3NldHMvYmFja2dyb3VuZHMvYW5kZWFuX3RlcnJhY2VzLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2NhbGVfZnVsY3J1bScsICdhc3NldHMvc3ByaXRlcy9zY2FsZV9mdWxjcnVtLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2NhbGVfYmVhbScsICdhc3NldHMvc3ByaXRlcy9zY2FsZV9iZWFtLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbWFpemVfaWNvbicsICdhc3NldHMvc3ByaXRlcy9tYWl6ZV9pY29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2h1bm9faWNvbicsICdhc3NldHMvc3ByaXRlcy9jaHVub19pY29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd29vbF9pY29uJywgJ2Fzc2V0cy9zcHJpdGVzL3dvb2xfaWNvbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3F1bGxxYV9kZXBvdCcsICdhc3NldHMvc3ByaXRlcy9xdWxscWFfZGVwb3QucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcblxuICAgIC8vIDEuIEFuZGVhbiB0ZXJyYWNlZCBtb3VudGFpbiBiYWNrZHJvcFxuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSh3aWR0aCAvIDIsIGhlaWdodCAvIDIsICdiZ190ZXJyYWNlcycpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gU29mdCBkcmlmdGluZyBtb3VudGFpbiBjbG91ZHNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDU7IGkrKykge1xuICAgICAgY29uc3QgY3ggPSAod2lkdGggLyA1KSAqIGkgKyA2MDtcbiAgICAgIGNvbnN0IGN5ID0gaGVpZ2h0ICogKDAuMDkgKyAoaSAlIDMpICogMC4wNTUpO1xuICAgICAgY29uc3QgZWxsID0gdGhpcy5hZGRcbiAgICAgICAgLmVsbGlwc2UoY3gsIGN5LCAxMzAgKyAoaSAlIDIpICogNTUsIDI4ICsgKGkgJSAzKSAqIDgsIDB4ZmZmM2RjLCAwLjIyKVxuICAgICAgICAuc2V0RGVwdGgoMSk7XG4gICAgICB0aGlzLmNsb3Vkcy5wdXNoKHsgZ2Z4OiBlbGwsIHNwZWVkOiA2ICsgaSAqIDIuMiwgYmFzZVk6IGN5IH0pO1xuICAgIH1cblxuICAgIC8vIDMuIFN1YnRsZSB3ZWF0aGVyIGF0bW9zcGhlcmljIHRpbnQgbGF5ZXJcbiAgICB0aGlzLndlYXRoZXJPdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUod2lkdGggLyAyLCBoZWlnaHQgLyAyLCB3aWR0aCwgaGVpZ2h0LCAweDAwMDAwMCwgMClcbiAgICAgIC5zZXREZXB0aCgyKTtcblxuICAgIC8vIDQuIFdlYXRoZXIgcGFydGljbGVzIChzbm93Zmxha2VzIG9uIGZyb3N0LCB3YXJtIGR1c3Qgb24gRWwgTmlubyBkcm91Z2h0KVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjg7IGkrKykge1xuICAgICAgY29uc3QgbW90ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCB3aWR0aCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCBoZWlnaHQpLFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMiwgNCksXG4gICAgICAgICAgMHhmZmZmZmYsXG4gICAgICAgICAgMCxcbiAgICAgICAgKVxuICAgICAgICAuc2V0RGVwdGgoMyk7XG4gICAgICB0aGlzLndlYXRoZXJNb3Rlcy5wdXNoKHtcbiAgICAgICAgZ2Z4OiBtb3RlLFxuICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0xOCwgMTgpLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDE4LCA0OCksXG4gICAgICAgIHBoYXNlOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMCwgTWF0aC5QSSAqIDIpLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gNS4gU3dheWluZyBLaGlwdSBrbm90dGVkLWNvcmQgZ3JhcGhpYyBsYXllclxuICAgIHRoaXMua2hpcHVHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuXG4gICAgLy8gNi4gQ2VudHJhbCBCYWxhbmNlIFNjYWxlIEZ1bGNydW0gQXNzZW1ibHlcbiAgICB0aGlzLnNjYWxlUm9vdCA9IHRoaXMuYWRkLmNvbnRhaW5lcih3aWR0aCAvIDIsIGhlaWdodCAqIDAuMzQpLnNldERlcHRoKDYpO1xuXG4gICAgLy8gQ2FydmVkIEluY2Egc3RvbmUgcGVkZXN0YWwgZnVsY3J1bVxuICAgIHRoaXMuZnVsY3J1bVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgNTYsICdzY2FsZV9mdWxjcnVtJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0U2NhbGUoMC4zMik7XG4gICAgdGhpcy5zY2FsZVJvb3QuYWRkKHRoaXMuZnVsY3J1bVNwcml0ZSk7XG5cbiAgICAvLyBFcXVpbGlicml1bSBuZWVkbGUgJiBhcmMgYWJvdmUgcGl2b3RcbiAgICB0aGlzLm5lZWRsZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5zY2FsZVJvb3QuYWRkKHRoaXMubmVlZGxlR2Z4KTtcblxuICAgIC8vIFRpbHRpbmcgYmVhbSBjb250YWluZXIgcGl2b3RlZCBhdCB0aGUgZnVsY3J1bSBjcmFkbGUgbm90Y2hcbiAgICB0aGlzLmJlYW1Db250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgLTIpO1xuICAgIHRoaXMuYmVhbVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ3NjYWxlX2JlYW0nKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXRTY2FsZSgwLjU4KTtcbiAgICB0aGlzLmJlYW1Db250YWluZXIuYWRkKHRoaXMuYmVhbVNwcml0ZSk7XG4gICAgdGhpcy5zY2FsZVJvb3QuYWRkKHRoaXMuYmVhbUNvbnRhaW5lcik7XG5cbiAgICAvLyBMZWZ0IFBhbjogSW1wZXJpYWwgU3VwcGx5ICYgUmVzZXJ2ZXNcbiAgICB0aGlzLmxlZnRQYW5Db250YWluZXIgPSB0aGlzLmNyZWF0ZVNjYWxlUGFuKC0xMzQsIDQ4LCAnU1VQUExZJywgMHg0Y2FmNzMpO1xuICAgIHRoaXMubGVmdFBhblZhbHVlVGV4dCA9IHRoaXMubGVmdFBhbkNvbnRhaW5lci5nZXREYXRhKCd2YWx1ZVRleHQnKSBhcyBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgICB0aGlzLnNjYWxlUm9vdC5hZGQodGhpcy5sZWZ0UGFuQ29udGFpbmVyKTtcblxuICAgIC8vIFJpZ2h0IFBhbjogUHJvdmluY2lhbCBEZW1hbmRcbiAgICB0aGlzLnJpZ2h0UGFuQ29udGFpbmVyID0gdGhpcy5jcmVhdGVTY2FsZVBhbigxMzQsIDQ4LCAnREVNQU5EJywgMHhkOTVkMzkpO1xuICAgIHRoaXMucmlnaHRQYW5WYWx1ZVRleHQgPSB0aGlzLnJpZ2h0UGFuQ29udGFpbmVyLmdldERhdGEoJ3ZhbHVlVGV4dCcpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICAgIHRoaXMuc2NhbGVSb290LmFkZCh0aGlzLnJpZ2h0UGFuQ29udGFpbmVyKTtcblxuICAgIC8vIEJpbmQgc2ltdWxhdGlvbiBsaXN0ZW5lcnNcbiAgICB0aGlzLmJvdW5kT25TdGF0ZSA9IChzbmFwKSA9PiB0aGlzLmFwcGx5U3RhdGUoc25hcCk7XG4gICAgdGhpcy5ib3VuZE9uVHJhbnNmZXIgPSAocGF5bG9hZCkgPT4gdGhpcy5zcGF3blRyYW5zZmVyQXJjKHBheWxvYWQpO1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmJvdW5kT25TdGF0ZSk7XG4gICAgdGhpcy5zaW0ub24oJ3RyYW5zZmVyJywgdGhpcy5ib3VuZE9uVHJhbnNmZXIpO1xuXG4gICAgdGhpcy5ib3VuZE9uUmVzaXplID0gKGdhbWVTaXplKSA9PiB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuYm91bmRPblJlc2l6ZSk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLm9mZignc3RhdGVDaGFuZ2VkJywgdGhpcy5ib3VuZE9uU3RhdGUpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCd0cmFuc2ZlcicsIHRoaXMuYm91bmRPblRyYW5zZmVyKTtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmJvdW5kT25SZXNpemUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5sYXlvdXRTY2VuZSh3aWR0aCwgaGVpZ2h0KTtcbiAgICB0aGlzLmFwcGx5U3RhdGUodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVNjYWxlUGFuKFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgbGFiZWw6IHN0cmluZyxcbiAgICBhY2NlbnRIZXg6IG51bWJlcixcbiAgKTogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lciB7XG4gICAgY29uc3QgYyA9IHRoaXMuYWRkLmNvbnRhaW5lcih4LCB5KTtcblxuICAgIC8vIFdvdmVuIGNvcmQgbGluZXMgY29ubmVjdGluZyB0byBiZWFtIGVuZFxuICAgIGNvbnN0IGNvcmRzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb3Jkcy5saW5lU3R5bGUoMi4yLCAweGU4YzQ3YSwgMC45Mik7XG4gICAgY29yZHMuYmVnaW5QYXRoKCk7XG4gICAgY29yZHMubW92ZVRvKDAsIC00OCk7XG4gICAgY29yZHMubGluZVRvKC0zNCwgLTQpO1xuICAgIGNvcmRzLm1vdmVUbygwLCAtNDgpO1xuICAgIGNvcmRzLmxpbmVUbygzNCwgLTQpO1xuICAgIGNvcmRzLnN0cm9rZVBhdGgoKTtcbiAgICBjLmFkZChjb3Jkcyk7XG5cbiAgICAvLyBHb2xkZW4tc3RvbmUgcGFuIGJvd2xcbiAgICBjb25zdCBib3dsID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBib3dsLmZpbGxTdHlsZSgweDJkMWQxMiwgMC45Mik7XG4gICAgYm93bC5saW5lU3R5bGUoMi41LCBhY2NlbnRIZXgsIDAuOTUpO1xuICAgIGJvd2wuZmlsbFJvdW5kZWRSZWN0KC00NCwgLTYsIDg4LCA0MiwgMTApO1xuICAgIGJvd2wuc3Ryb2tlUm91bmRlZFJlY3QoLTQ0LCAtNiwgODgsIDQyLCAxMCk7XG4gICAgYy5hZGQoYm93bCk7XG5cbiAgICBjb25zdCBsYmwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgNCwgbGFiZWwsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYUJvZHksIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICBjb2xvcjogJyNlNWQ0YmEnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICBjLmFkZChsYmwpO1xuXG4gICAgY29uc3QgdmFsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDIxLCAnMCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsRGlzcGxheSwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmUwOGEnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICBjLmFkZCh2YWwpO1xuXG4gICAgYy5zZXREYXRhKCd2YWx1ZVRleHQnLCB2YWwpO1xuICAgIHJldHVybiBjO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5iZyB8fCAhdGhpcy5zY2FsZVJvb3QpIHJldHVybjtcblxuICAgIC8vIENvdmVyLWZpdCBiYWNrZ3JvdW5kIHByZXNlcnZpbmcgYXNwZWN0IHJhdGlvXG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHdpZHRoIC8gdGhpcy5iZy53aWR0aCwgaGVpZ2h0IC8gdGhpcy5iZy5oZWlnaHQpO1xuICAgIHRoaXMuYmcuc2V0UG9zaXRpb24od2lkdGggLyAyLCBoZWlnaHQgLyAyKS5zZXRTY2FsZShiZ1NjYWxlKTtcblxuICAgIHRoaXMud2VhdGhlck92ZXJsYXkuc2V0UG9zaXRpb24od2lkdGggLyAyLCBoZWlnaHQgLyAyKS5zZXRTaXplKHdpZHRoLCBoZWlnaHQpO1xuXG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IGhlaWdodCA+IHdpZHRoO1xuICAgIGNvbnN0IGlzU2hvcnRMYW5kc2NhcGUgPSBoZWlnaHQgPCA0NjAgJiYgd2lkdGggPiBoZWlnaHQ7XG5cbiAgICAvLyBQb3NpdGlvbiB0aGUgY2VudHJhbCBCYWxhbmNlIFNjYWxlIEZ1bGNydW0gY2xlYW5seSBpbiB0aGUgb3BlbiBtb3VudGFpbiB2aXN0YVxuICAgIGxldCBzY2FsZVkgPSBoZWlnaHQgKiAwLjM3NTtcbiAgICBsZXQgc2NhbGVGYWN0b3IgPSBNYXRoLm1pbigxLjAsIE1hdGgubWF4KDAuNjYsIE1hdGgubWluKHdpZHRoIC8gMTA4MCwgaGVpZ2h0IC8gNjQwKSkpO1xuXG4gICAgaWYgKGlzUG9ydHJhaXQpIHtcbiAgICAgIHNjYWxlWSA9IGhlaWdodCAqIDAuMjU7XG4gICAgICBzY2FsZUZhY3RvciA9IE1hdGgubWluKDAuODIsIHdpZHRoIC8gNDQwKTtcbiAgICB9IGVsc2UgaWYgKGlzU2hvcnRMYW5kc2NhcGUpIHtcbiAgICAgIHNjYWxlWSA9IGhlaWdodCAqIDAuMzI7XG4gICAgICBzY2FsZUZhY3RvciA9IE1hdGgubWluKDAuNjIsIGhlaWdodCAvIDQ5MCk7XG4gICAgfVxuXG4gICAgdGhpcy5zY2FsZVJvb3Quc2V0UG9zaXRpb24od2lkdGggLyAyLCBzY2FsZVkpLnNldFNjYWxlKHNjYWxlRmFjdG9yKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlTdGF0ZShzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMubGFzdFNuYXBzaG90ID0gc25hcDtcbiAgICB0aGlzLmN1cnJlbnRXZWF0aGVyID0gc25hcC53ZWF0aGVyO1xuXG4gICAgLy8gUG9zaXRpdmUgdGlsdE5vcm1hbGl6ZWQgPSBoZWFsdGh5IHN1cnBsdXMgKGxlZnQgc3VwcGx5IHBhbiBzbGlnaHRseSBoZWF2aWVyL2xvd2VyIG9yIGJhbGFuY2VkKVxuICAgIC8vIE5lZ2F0aXZlIHRpbHROb3JtYWxpemVkID0gZGVmaWNpdCAocmlnaHQgZGVtYW5kIHBhbiBzaW5rcyBkb3duIGludG8gd2FybmluZyEpXG4gICAgLy8gQmVhbSBhbmdsZSBpbiByYWRpYW5zOiBuZWdhdGl2ZSBhbmdsZSBsb3dlcnMgbGVmdCBwYW4sIHBvc2l0aXZlIGFuZ2xlIGxvd2VycyByaWdodCBwYW4uXG4gICAgdGhpcy50YXJnZXRUaWx0ID0gUGhhc2VyLk1hdGguQ2xhbXAoLXNuYXAucHJvamVjdGlvbi50aWx0Tm9ybWFsaXplZCAqIDAuMjgsIC0wLjI2LCAwLjMyKTtcblxuICAgIGlmICh0aGlzLmxlZnRQYW5WYWx1ZVRleHQgJiYgdGhpcy5yaWdodFBhblZhbHVlVGV4dCkge1xuICAgICAgdGhpcy5sZWZ0UGFuVmFsdWVUZXh0LnNldFRleHQoYCR7c25hcC5wcm9qZWN0aW9uLnRvdGFsU3VwcGx5fWApO1xuICAgICAgdGhpcy5yaWdodFBhblZhbHVlVGV4dC5zZXRUZXh0KGAke3NuYXAucHJvamVjdGlvbi50b3RhbERlbWFuZH1gKTtcbiAgICB9XG5cbiAgICAvLyBXZWF0aGVyIHRpbnRcbiAgICBpZiAodGhpcy53ZWF0aGVyT3ZlcmxheSkge1xuICAgICAgaWYgKHNuYXAud2VhdGhlciA9PT0gJ2Ryb3VnaHQnKSB7XG4gICAgICAgIHRoaXMud2VhdGhlck92ZXJsYXkuc2V0RmlsbFN0eWxlKDB4ZDk2YjI3LCAwLjE2KTtcbiAgICAgIH0gZWxzZSBpZiAoc25hcC53ZWF0aGVyID09PSAnZnJvc3QnKSB7XG4gICAgICAgIHRoaXMud2VhdGhlck92ZXJsYXkuc2V0RmlsbFN0eWxlKDB4N2NiOGU4LCAwLjE4KTtcbiAgICAgIH0gZWxzZSBpZiAoc25hcC53ZWF0aGVyID09PSAnc2V2ZXJlX2VsbmlubycpIHtcbiAgICAgICAgdGhpcy53ZWF0aGVyT3ZlcmxheS5zZXRGaWxsU3R5bGUoMHhiODQ3MmEsIDAuMik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLndlYXRoZXJPdmVybGF5LnNldEZpbGxTdHlsZSgweDAwMDAwMCwgMCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blRyYW5zZmVyQXJjKHBheWxvYWQ6IFRyYW5zZmVyRXZlbnRQYXlsb2FkKTogdm9pZCB7XG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuICAgIGNvbnN0IGlzUG9ydHJhaXQgPSBoZWlnaHQgPiB3aWR0aDtcblxuICAgIGNvbnN0IGdldFRpZXJQb3MgPSAoaWQ6IFRpZXJJZCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSA9PiB7XG4gICAgICBpZiAoaXNQb3J0cmFpdCkge1xuICAgICAgICBjb25zdCB5TWFwOiBSZWNvcmQ8VGllcklkLCBudW1iZXI+ID0ge1xuICAgICAgICAgIHB1bmE6IGhlaWdodCAqIDAuNDgsXG4gICAgICAgICAgc3VuaTogaGVpZ2h0ICogMC42MixcbiAgICAgICAgICBxdWVjaHVhOiBoZWlnaHQgKiAwLjc2LFxuICAgICAgICB9O1xuICAgICAgICByZXR1cm4geyB4OiB3aWR0aCAqIDAuNSwgeTogeU1hcFtpZF0gfTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHhNYXA6IFJlY29yZDxUaWVySWQsIG51bWJlcj4gPSB7XG4gICAgICAgIHB1bmE6IHdpZHRoICogMC4xOCxcbiAgICAgICAgc3VuaTogd2lkdGggKiAwLjUsXG4gICAgICAgIHF1ZWNodWE6IHdpZHRoICogMC44MixcbiAgICAgIH07XG4gICAgICByZXR1cm4geyB4OiB4TWFwW2lkXSwgeTogaGVpZ2h0ICogMC43IH07XG4gICAgfTtcblxuICAgIGNvbnN0IGtleU1hcDogUmVjb3JkPFJlc291cmNlVHlwZSwgc3RyaW5nPiA9IHtcbiAgICAgIG1haXplOiAnbWFpemVfaWNvbicsXG4gICAgICBjaHVubzogJ2NodW5vX2ljb24nLFxuICAgICAgd29vbDogJ3dvb2xfaWNvbicsXG4gICAgfTtcblxuICAgIGNvbnN0IGZyb21QdCA9IGdldFRpZXJQb3MocGF5bG9hZC5mcm9tKTtcbiAgICBjb25zdCB0b1B0ID0gZ2V0VGllclBvcyhwYXlsb2FkLnRvKTtcblxuICAgIGNvbnN0IHRva2VuID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShmcm9tUHQueCwgZnJvbVB0LnksIGtleU1hcFtwYXlsb2FkLnJlc291cmNlXSlcbiAgICAgIC5zZXRTY2FsZSgwLjE4KVxuICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgIGNvbnN0IG1pZFggPSAoZnJvbVB0LnggKyB0b1B0LngpIC8gMjtcbiAgICBjb25zdCBtaWRZID0gTWF0aC5taW4oZnJvbVB0LnksIHRvUHQueSkgLSA3NTtcblxuICAgIHRoaXMudHdlZW5zLmFkZENvdW50ZXIoe1xuICAgICAgZnJvbTogMCxcbiAgICAgIHRvOiAxLFxuICAgICAgZHVyYXRpb246IDQyMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlSW5PdXQnLFxuICAgICAgb25VcGRhdGU6ICh0dykgPT4ge1xuICAgICAgICBjb25zdCB0ID0gdHcuZ2V0VmFsdWUoKSA/PyAwO1xuICAgICAgICBjb25zdCBpbnYgPSAxIC0gdDtcbiAgICAgICAgdG9rZW4ueCA9IGludiAqIGludiAqIGZyb21QdC54ICsgMiAqIGludiAqIHQgKiBtaWRYICsgdCAqIHQgKiB0b1B0Lng7XG4gICAgICAgIHRva2VuLnkgPSBpbnYgKiBpbnYgKiBmcm9tUHQueSArIDIgKiBpbnYgKiB0ICogbWlkWSArIHQgKiB0ICogdG9QdC55O1xuICAgICAgICB0b2tlbi5zZXRTY2FsZSgwLjE4ICsgTWF0aC5zaW4odCAqIE1hdGguUEkpICogMC4wOCk7XG4gICAgICB9LFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0b2tlbi5kZXN0cm95KCk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBNYXRoLm1heCgwLjAwMSwgZHRTZWNvbmRzKSk7XG4gICAgdGhpcy5zaW1DbG9jayArPSBkdDtcblxuICAgIC8vIDEuIFNwcmluZy1kYW1wZWQgYmFsYW5jZSBiZWFtIHBoeXNpY3NcbiAgICBjb25zdCBzdGlmZm5lc3MgPSAyNjtcbiAgICBjb25zdCBkYW1waW5nID0gNS41O1xuICAgIGNvbnN0IHN1YnRsZUJyZWF0aCA9IE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAxLjYpICogMC4wMTI7XG4gICAgY29uc3QgZm9yY2UgPSAodGhpcy50YXJnZXRUaWx0ICsgc3VidGxlQnJlYXRoIC0gdGhpcy5jdXJyZW50VGlsdCkgKiBzdGlmZm5lc3M7XG4gICAgdGhpcy50aWx0VmVsb2NpdHkgPSAodGhpcy50aWx0VmVsb2NpdHkgKyBmb3JjZSAqIGR0KSAqIE1hdGguZXhwKC1kYW1waW5nICogZHQpO1xuICAgIHRoaXMuY3VycmVudFRpbHQgKz0gdGhpcy50aWx0VmVsb2NpdHkgKiBkdDtcblxuICAgIGlmICh0aGlzLmJlYW1Db250YWluZXIpIHtcbiAgICAgIHRoaXMuYmVhbUNvbnRhaW5lci5yb3RhdGlvbiA9IHRoaXMuY3VycmVudFRpbHQ7XG5cbiAgICAgIC8vIEtlZXAgaGFuZ2luZyBwYW5zIHZlcnRpY2FsIGF0IHRoZSBiZWFtIGVuZHNcbiAgICAgIGNvbnN0IGFybUxlbiA9IDEzNjtcbiAgICAgIGNvbnN0IGNvcyA9IE1hdGguY29zKHRoaXMuY3VycmVudFRpbHQpO1xuICAgICAgY29uc3Qgc2luID0gTWF0aC5zaW4odGhpcy5jdXJyZW50VGlsdCk7XG4gICAgICB0aGlzLmxlZnRQYW5Db250YWluZXIuc2V0UG9zaXRpb24oLWFybUxlbiAqIGNvcywgLTIgLSBhcm1MZW4gKiBzaW4gKyA0OCk7XG4gICAgICB0aGlzLnJpZ2h0UGFuQ29udGFpbmVyLnNldFBvc2l0aW9uKGFybUxlbiAqIGNvcywgLTIgKyBhcm1MZW4gKiBzaW4gKyA0OCk7XG4gICAgfVxuXG4gICAgLy8gMi4gUmVkcmF3IGVxdWlsaWJyaXVtIGFyYyAmIG5lZWRsZVxuICAgIHRoaXMuZHJhd0Z1bGNydW1OZWVkbGUoKTtcblxuICAgIC8vIDMuIEFuaW1hdGUgY2xvdWRzXG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNsb3Vkcykge1xuICAgICAgYy5nZngueCArPSBjLnNwZWVkICogZHQ7XG4gICAgICBpZiAoYy5nZngueCA+IHdpZHRoICsgMTIwKSB7XG4gICAgICAgIGMuZ2Z4LnggPSAtMTIwO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIEFuaW1hdGUgd2VhdGhlciBwYXJ0aWNsZXNcbiAgICBjb25zdCBzaG93U25vdyA9IHRoaXMuY3VycmVudFdlYXRoZXIgPT09ICdmcm9zdCcgfHwgdGhpcy5jdXJyZW50V2VhdGhlciA9PT0gJ3NldmVyZV9lbG5pbm8nO1xuICAgIGNvbnN0IHNob3dEdXN0ID0gdGhpcy5jdXJyZW50V2VhdGhlciA9PT0gJ2Ryb3VnaHQnO1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLndlYXRoZXJNb3Rlcykge1xuICAgICAgaWYgKCFzaG93U25vdyAmJiAhc2hvd0R1c3QpIHtcbiAgICAgICAgbS5nZnguc2V0QWxwaGEoMCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgbS5nZnguc2V0RmlsbFN0eWxlKHNob3dTbm93ID8gMHhlYWY2ZmYgOiAweGYyYjU2Yiwgc2hvd1Nub3cgPyAwLjY1IDogMC40KTtcbiAgICAgIG0uZ2Z4LnggKz0gKG0udnggKyBNYXRoLnNpbih0aGlzLnNpbUNsb2NrICogMiArIG0ucGhhc2UpICogMTQpICogZHQ7XG4gICAgICBtLmdmeC55ICs9IChzaG93U25vdyA/IG0udnkgOiAtbS52eSAqIDAuMzUpICogZHQ7XG4gICAgICBpZiAobS5nZngueSA+IGhlaWdodCArIDEwKSBtLmdmeC55ID0gLTEwO1xuICAgICAgaWYgKG0uZ2Z4LnkgPCAtMTApIG0uZ2Z4LnkgPSBoZWlnaHQgKyAxMDtcbiAgICAgIGlmIChtLmdmeC54ID4gd2lkdGggKyAxMCkgbS5nZngueCA9IC0xMDtcbiAgICAgIGlmIChtLmdmeC54IDwgLTEwKSBtLmdmeC54ID0gd2lkdGggKyAxMDtcbiAgICB9XG5cbiAgICAvLyA1LiBEcmF3IHN3YXlpbmcgZGVjb3JhdGl2ZSBLaGlwdSBrbm90dGVkIGNvcmRzIG9uIGxlZnQgJiByaWdodCBlZGdlc1xuICAgIHRoaXMuZHJhd0toaXB1Q29yZHMod2lkdGgsIGhlaWdodCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdGdWxjcnVtTmVlZGxlKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5uZWVkbGVHZngpIHJldHVybjtcbiAgICB0aGlzLm5lZWRsZUdmeC5jbGVhcigpO1xuXG4gICAgLy8gU2VtaWNpcmN1bGFyIHN0YWJpbGl0eSBnYXVnZSBiZWhpbmQgcGl2b3RcbiAgICB0aGlzLm5lZWRsZUdmeC5saW5lU3R5bGUoNSwgMHgyNjE4MGYsIDAuNyk7XG4gICAgdGhpcy5uZWVkbGVHZnguYmVnaW5QYXRoKCk7XG4gICAgdGhpcy5uZWVkbGVHZnguYXJjKDAsIC0xNCwgNTQsIFBoYXNlci5NYXRoLkRlZ1RvUmFkKDIwNSksIFBoYXNlci5NYXRoLkRlZ1RvUmFkKDMzNSksIGZhbHNlKTtcbiAgICB0aGlzLm5lZWRsZUdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBHcmVlbiBzYWZlIHpvbmUgaW4gY2VudGVyLCBhbWJlci9yZWQgb24gcmlnaHQgKGRlZmljaXQgc2lkZSlcbiAgICB0aGlzLm5lZWRsZUdmeC5saW5lU3R5bGUoNCwgMHg0Y2FmNzMsIDAuOSk7XG4gICAgdGhpcy5uZWVkbGVHZnguYmVnaW5QYXRoKCk7XG4gICAgdGhpcy5uZWVkbGVHZnguYXJjKDAsIC0xNCwgNTQsIFBoYXNlci5NYXRoLkRlZ1RvUmFkKDIzNSksIFBoYXNlci5NYXRoLkRlZ1RvUmFkKDI5NSksIGZhbHNlKTtcbiAgICB0aGlzLm5lZWRsZUdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICB0aGlzLm5lZWRsZUdmeC5saW5lU3R5bGUoNCwgMHhlODUwNDYsIDAuOSk7XG4gICAgdGhpcy5uZWVkbGVHZnguYmVnaW5QYXRoKCk7XG4gICAgdGhpcy5uZWVkbGVHZnguYXJjKDAsIC0xNCwgNTQsIFBoYXNlci5NYXRoLkRlZ1RvUmFkKDI5OCksIFBoYXNlci5NYXRoLkRlZ1RvUmFkKDMzNSksIGZhbHNlKTtcbiAgICB0aGlzLm5lZWRsZUdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBQb2ludGVyIG5lZWRsZSBhbGlnbmVkIHdpdGggYmVhbSB0aWx0XG4gICAgY29uc3QgbmVlZGxlQW5nbGUgPSAtTWF0aC5QSSAvIDIgKyB0aGlzLmN1cnJlbnRUaWx0ICogMS44NTtcbiAgICBjb25zdCBueCA9IE1hdGguY29zKG5lZWRsZUFuZ2xlKSAqIDQ4O1xuICAgIGNvbnN0IG55ID0gLTE0ICsgTWF0aC5zaW4obmVlZGxlQW5nbGUpICogNDg7XG5cbiAgICB0aGlzLm5lZWRsZUdmeC5saW5lU3R5bGUoMy41LCAweGZmZTA4YSwgMSk7XG4gICAgdGhpcy5uZWVkbGVHZnguYmVnaW5QYXRoKCk7XG4gICAgdGhpcy5uZWVkbGVHZngubW92ZVRvKDAsIC0xNCk7XG4gICAgdGhpcy5uZWVkbGVHZngubGluZVRvKG54LCBueSk7XG4gICAgdGhpcy5uZWVkbGVHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgdGhpcy5uZWVkbGVHZnguZmlsbFN0eWxlKDB4ZmZlMDhhLCAxKTtcbiAgICB0aGlzLm5lZWRsZUdmeC5maWxsQ2lyY2xlKDAsIC0xNCwgNSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdLaGlwdUNvcmRzKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmtoaXB1R2Z4IHx8ICF0aGlzLmxhc3RTbmFwc2hvdCkgcmV0dXJuO1xuICAgIHRoaXMua2hpcHVHZnguY2xlYXIoKTtcbiAgICBpZiAod2lkdGggPCA3NjAgfHwgaGVpZ2h0IDwgNDQwKSByZXR1cm47IC8vIEtlZXAgbmFycm93L3Bob25lIHZpZXdwb3J0cyB1bmNsdXR0ZXJlZFxuXG4gICAgY29uc3Qgc25hcCA9IHRoaXMubGFzdFNuYXBzaG90O1xuICAgIGNvbnN0IHRvdGFsTWFpemUgPVxuICAgICAgc25hcC50aWVycy5wdW5hLnN0b2NrLm1haXplICsgc25hcC50aWVycy5zdW5pLnN0b2NrLm1haXplICsgc25hcC50aWVycy5xdWVjaHVhLnN0b2NrLm1haXplO1xuICAgIGNvbnN0IHRvdGFsQ2h1bm8gPVxuICAgICAgc25hcC50aWVycy5wdW5hLnN0b2NrLmNodW5vICsgc25hcC50aWVycy5zdW5pLnN0b2NrLmNodW5vICsgc25hcC50aWVycy5xdWVjaHVhLnN0b2NrLmNodW5vO1xuICAgIGNvbnN0IHRvdGFsV29vbCA9XG4gICAgICBzbmFwLnRpZXJzLnB1bmEuc3RvY2sud29vbCArIHNuYXAudGllcnMuc3VuaS5zdG9jay53b29sICsgc25hcC50aWVycy5xdWVjaHVhLnN0b2NrLndvb2w7XG5cbiAgICBjb25zdCBjb3JkcyA9IFtcbiAgICAgIHsgeDogMzQsIGNvbG9yOiAweGYwYzA1YSwga25vdHM6IE1hdGgubWluKDEyLCB0b3RhbE1haXplKSB9LFxuICAgICAgeyB4OiA1MiwgY29sb3I6IDB4ZTZkY2M4LCBrbm90czogTWF0aC5taW4oMTIsIHRvdGFsQ2h1bm8pIH0sXG4gICAgICB7IHg6IDcwLCBjb2xvcjogMHhkOTVkMzksIGtub3RzOiBNYXRoLm1pbigxMiwgdG90YWxXb29sKSB9LFxuICAgIF07XG5cbiAgICBjb25zdCB0b3BZID0gNzQ7XG4gICAgLy8gTWFpbiBob3Jpem9udGFsIGtoaXB1IGNvcmQgYmFyXG4gICAgdGhpcy5raGlwdUdmeC5saW5lU3R5bGUoMy41LCAweGM3OWI1MiwgMC44NSk7XG4gICAgdGhpcy5raGlwdUdmeC5iZWdpblBhdGgoKTtcbiAgICB0aGlzLmtoaXB1R2Z4Lm1vdmVUbygyMiwgdG9wWSk7XG4gICAgdGhpcy5raGlwdUdmeC5saW5lVG8oODIsIHRvcFkpO1xuICAgIHRoaXMua2hpcHVHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgY29yZHMuZm9yRWFjaCgoY29yZCwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBzd2F5ID0gTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDEuNCArIGlkeCAqIDAuOSkgKiA1O1xuICAgICAgY29uc3QgbGVuID0gOTUgKyBjb3JkLmtub3RzICogNjtcbiAgICAgIHRoaXMua2hpcHVHZngubGluZVN0eWxlKDIuMiwgY29yZC5jb2xvciwgMC44NSk7XG4gICAgICB0aGlzLmtoaXB1R2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5raGlwdUdmeC5tb3ZlVG8oY29yZC54LCB0b3BZKTtcbiAgICAgIHRoaXMua2hpcHVHZngubGluZVRvKGNvcmQueCArIHN3YXksIHRvcFkgKyBsZW4pO1xuICAgICAgdGhpcy5raGlwdUdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIERyYXcgaW5kaXZpZHVhbCBrbm90cyByZXByZXNlbnRpbmcgc3RvcmVkIHVuaXRzXG4gICAgICB0aGlzLmtoaXB1R2Z4LmZpbGxTdHlsZShjb3JkLmNvbG9yLCAwLjk1KTtcbiAgICAgIGZvciAobGV0IGsgPSAwOyBrIDwgY29yZC5rbm90czsgaysrKSB7XG4gICAgICAgIGNvbnN0IGZyYWMgPSAoayArIDEpIC8gKGNvcmQua25vdHMgKyAxKTtcbiAgICAgICAgY29uc3Qga3ggPSBjb3JkLnggKyBzd2F5ICogZnJhYztcbiAgICAgICAgY29uc3Qga3kgPSB0b3BZICsgbGVuICogZnJhYztcbiAgICAgICAgdGhpcy5raGlwdUdmeC5maWxsQ2lyY2xlKGt4LCBreSwgMy42KTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZGVsdGEgLyAxMDAwKTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IENvbmNlcHRQb3B1cCwgR2xvc3NhcnlFbnRyeSwgVHV0b3JpYWxTdGVwIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgaWQ6ICdzdGVwX3NjYWxlJyxcbiAgICBzdGVwTnVtYmVyOiAxLFxuICAgIHRvdGFsU3RlcHM6IDQsXG4gICAgdGl0bGU6ICdXZWxjb21lLCBJbXBlcmlhbCBLaGlwdWthbWF5dXEhJyxcbiAgICBib2R5OiAnWW91IGFyZSB0aGUgSW5jYSBTdGF0ZSBBY2NvdW50YW50LiBXYXRjaCB0aGUgY2VudHJhbCBCYWxhbmNlIFNjYWxlOiBpdCBjb21wYXJlcyB5b3VyIHByb3ZpbmNlc1xcJyBzdXBwbGllcyBhZ2FpbnN0IHNlYXNvbmFsIGZvb2QgJiB3YXJtdGggbmVlZHMuIEtlZXAgZXZlcnkgdGllciBvdXQgb2YgZmFtaW5lIGZvciAxMCBzZWFzb25zIScsXG4gICAgZm9jdXNUYXJnZXQ6ICdzY2FsZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N0ZXBfbWl0YScsXG4gICAgc3RlcE51bWJlcjogMixcbiAgICB0b3RhbFN0ZXBzOiA0LFxuICAgIHRpdGxlOiAnQXNzaWduIE1pdFxcJ2EgUm90YXRpb25hbCBMYWJvcicsXG4gICAgYm9keTogJ1VzZSB0aGUgKyBhbmQgXHUyMjEyIGJ1dHRvbnMgb24gZWFjaCBhbHRpdHVkZSB0aWVyIHRvIGFzc2lnbiBNaXRcXCdhIHdvcmtlcnMuIExvd2VyIFZhbGxleSBncm93cyBNYWl6ZSwgSGlnaGxhbmQgUHVuYSBmcmVlemUtZHJpZXMgQ2h1XHUwMEYxbyAmIHdlYXZlcyBXb29sLCBhbmQgTWlkLUhpZ2hsYW5kIFN1bmkgcnVucyB0aGUgc3RvcmVob3VzZSBodWIuJyxcbiAgICBmb2N1c1RhcmdldDogJ21pdGEnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzdGVwX2RlcG90cycsXG4gICAgc3RlcE51bWJlcjogMyxcbiAgICB0b3RhbFN0ZXBzOiA0LFxuICAgIHRpdGxlOiAnUmVkaXN0cmlidXRlIFF1bGxxYSBEZXBvdCBCaW5zJyxcbiAgICBib2R5OiAnTm8gc2luZ2xlIGFsdGl0dWRlIGdyb3dzIGV2ZXJ5dGhpbmchIFRhcCB0aGUgXHUyMTkxIGFuZCBcdTIxOTMgYnV0dG9ucyBpbnNpZGUgZWFjaCBRdWxscWEgZGVwb3QgYmluIHRvIHNlbmQgTWFpemUgdXAgdGhlIG1vdW50YWluIGFuZCBzZW5kIENodVx1MDBGMW8gJiBMbGFtYSBXb29sIGRvd24gdG8gdGhlIHZhbGxleXMuJyxcbiAgICBmb2N1c1RhcmdldDogJ2RlcG90cycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N0ZXBfYWR2YW5jZScsXG4gICAgc3RlcE51bWJlcjogNCxcbiAgICB0b3RhbFN0ZXBzOiA0LFxuICAgIHRpdGxlOiAnQmFsYW5jZSAmIEFkdmFuY2UgdGhlIFNlYXNvbicsXG4gICAgYm9keTogJ0NoZWNrIHRoYXQgbm8gdGllciBzaG93cyBhIHJlZCBzaG9ydGFnZSwgdGhlbiBjbGljayBcIkFkdmFuY2UgU2Vhc29uXCIgdG8gaGFydmVzdCwgZmVlZCB5b3VyIHByb3ZpbmNlcywgYW5kIHRpZSBhIG5ldyBrbm90IG9uIHlvdXIgSW1wZXJpYWwgS2hpcHUhJyxcbiAgICBmb2N1c1RhcmdldDogJ2FkdmFuY2UnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfUE9QVVBTOiBSZWNvcmQ8c3RyaW5nLCBDb25jZXB0UG9wdXA+ID0ge1xuICBidWZmZXJfc3RvY2s6IHtcbiAgICBpZDogJ2J1ZmZlcl9zdG9jaycsXG4gICAga2lja2VyOiAnTmV3IExvZ2lzdGljcyBUb29sIFVubG9ja2VkIFx1MDBCNyBTZWFzb24gMicsXG4gICAgdGl0bGU6ICdRdWxscWEgU3RvcmVob3VzZXMgJiBCdWZmZXIgUmF0aW8nLFxuICAgIGJvZHk6ICdFYWNoIHRpZXIgY2FyZCBub3cgZGlzcGxheXMgYSBCdWZmZXIgUmF0aW8gKGxpa2UgMS42XHUwMEQ3KS4gQSBCdWZmZXIgUmF0aW8gc2hvd3MgaG93IG1hbnkgc2Vhc29ucyBvZiByZXNlcnZlcyBhIHF1bGxxYSBzdG9yZWhvdXNlIGhvbGRzIGNvbXBhcmVkIHRvIHdoYXQgaXRzIHBlb3BsZSBuZWVkLicsXG4gICAgcmVhbFdvcmxkTm90ZTogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogTW9kZXJuIGhvc3BpdGFscywgZm9vZCBiYW5rcywgYW5kIHN1cHBseSBjaGFpbnMgdXNlIFwiYnVmZmVyIHN0b2NrXCIgKHNhZmV0eSBpbnZlbnRvcnkpIHNvIGEgc3VkZGVuIHNob3J0YWdlIGRvZXMgbm90IGJlY29tZSBhbiBlbWVyZ2VuY3kuIEFpbSBmb3IgMS41XHUwMEQ3IG9yIGhpZ2hlciEnLFxuICB9LFxuICBzcG9pbGFnZV9jaHVubzoge1xuICAgIGlkOiAnc3BvaWxhZ2VfY2h1bm8nLFxuICAgIGtpY2tlcjogJ05ldyBSdWxlIEFjdGl2ZSBcdTAwQjcgU2Vhc29uIDMnLFxuICAgIHRpdGxlOiAnU3BvaWxhZ2UgdnMuIEZyZWV6ZS1EcmllZCBDaHVcdTAwRjFvJyxcbiAgICBib2R5OiAnV2FybSB2YWxsZXkgcmFpbnMgYXJlIGhlcmUhIExlZnRvdmVyIE1haXplIG5vdyBsb3NlcyAyNSUgdG8gc3BvaWxhZ2UgYXQgc2Vhc29uXFwncyBlbmQgKGFzc2lnbmluZyBNaXRcXCdhIHdvcmtlcnMgdG8gdGhlIE1pZC1IaWdobGFuZCBTdW5pIFF1bGxxYSBodWIgcmVkdWNlcyBzcG9pbGFnZSkuIEZyZWV6ZS1kcmllZCBDaHVcdTAwRjFvIHBvdGF0b2VzIG5ldmVyIHNwb2lsIScsXG4gICAgcmVhbFdvcmxkTm90ZTogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogSW5jYSBmYXJtZXJzIGZyb3plIHBvdGF0b2VzIGluIHRoZSBjaGlsbHkgUHVuYSBuaWdodCBhaXIgYW5kIGRyaWVkIHRoZW0gaW4gdGhlIG1vdW50YWluIHN1biB0byBtYWtlIGNodVx1MDBGMW9cdTIwMTRhbiBhbmNpZW50IGZvcm0gb2YgZm9vZCBwcmVzZXJ2YXRpb24gdGhhdCBsYXN0ZWQgZm9yIHllYXJzLicsXG4gIH0sXG4gIGVsX25pbm9fZm9yZWNhc3Q6IHtcbiAgICBpZDogJ2VsX25pbm9fZm9yZWNhc3QnLFxuICAgIGtpY2tlcjogJ05ldyBGb3JlY2FzdGluZyBUb29sIFVubG9ja2VkIFx1MDBCNyBTZWFzb24gNCcsXG4gICAgdGl0bGU6ICdTZWFzb25hbCBSaXNrIEZvcmVjYXN0ICYgRWwgTmlcdTAwRjFvJyxcbiAgICBib2R5OiAnWW91ciBza3ktd2F0Y2hlcnMgaGF2ZSB1bmxvY2tlZCB0aGUgU2Vhc29uYWwgUmlzayBGb3JlY2FzdCBiYXIgYXQgdGhlIHRvcCBvZiB0aGUgZGFzaGJvYXJkISBOZXh0IHNlYXNvbiBicmluZ3MgYW4gRWwgTmlcdTAwRjFvIERyb3VnaHQgdGhhdCB3aWxsIGN1dCBMb3dlciBWYWxsZXkgTWFpemUgaGFydmVzdHMgaW4gaGFsZi4nLFxuICAgIHJlYWxXb3JsZE5vdGU6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IEVsIE5pXHUwMEYxbyBpcyBhIHJlYWwgUGFjaWZpYyBPY2VhbiBjbGltYXRlIHBhdHRlcm4gdGhhdCBjYXVzZXMgZHJvdWdodHMgYW5kIGV4dHJlbWUgd2VhdGhlciBpbiB0aGUgQW5kZXMuIEVhcmx5LXdhcm5pbmcgZm9yZWNhc3RzIGxldCBwbGFubmVycyBzdG9jayBkdXJhYmxlIGNodVx1MDBGMW8gYmVmb3JlIGRpc2FzdGVyIHN0cmlrZXMuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9FTlRSSUVTOiBHbG9zc2FyeUVudHJ5W10gPSBbXG4gIHtcbiAgICB0ZXJtOiAnS2hpcHVrYW1heXVxJyxcbiAgICBwcm9udW5jaWF0aW9uOiAna2VlLXBvby1rYWgtbWFoLXlvb2snLFxuICAgIGRlZmluaXRpb246ICdBbiBJbXBlcmlhbCBJbmNhIGFjY291bnRhbnQgYW5kIHJlY29yZC1rZWVwZXIgd2hvIHRyYWNrZWQgaGFydmVzdHMsIHN0b3JlaG91c2VzLCBhbmQgbGFib3IgdHJpYnV0ZSB1c2luZyBrbm90dGVkIGNvcmRzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnS2hpcHUnLFxuICAgIHByb251bmNpYXRpb246ICdrZWUtcG9vJyxcbiAgICBkZWZpbml0aW9uOiAnQSBzeXN0ZW0gb2YgY29sb3JlZCBjb3R0b24gb3IgY2FtZWxpZC1oYWlyIGNvcmRzIHdpdGggdGllZCBrbm90cyB1c2VkIGJ5IHRoZSBJbmNhIHRvIHJlY29yZCBudW1iZXJzLCBpbnZlbnRvcmllcywgYW5kIHNlYXNvbnMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdRdWxscWEnLFxuICAgIHByb251bmNpYXRpb246ICdrb2hsLWthaCcsXG4gICAgZGVmaW5pdGlvbjogJ1ZlbnRpbGF0ZWQgc3RvbmUgc3RvcmVob3VzZXMgYnVpbHQgYWxvbmcgQW5kZWFuIGhpbGxzaWRlcyB0byBrZWVwIGdyYWluLCBmcmVlemUtZHJpZWQgcG90YXRvZXMsIGFuZCB0ZXh0aWxlcyBjb29sIGFuZCBkcnkgZm9yIGVtZXJnZW5jaWVzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnTWl0XFwnYScsXG4gICAgcHJvbnVuY2lhdGlvbjogJ21lZS10YWgnLFxuICAgIGRlZmluaXRpb246ICdSb3RhdGlvbmFsIHB1YmxpYyBsYWJvciB0cmlidXRlIHdoZXJlIGNvbW11bml0aWVzIHRvb2sgdHVybnMgZmFybWluZyBpbXBlcmlhbCB0ZXJyYWNlcywgdGVuZGluZyBzdG9yZWhvdXNlcywgYW5kIG1haW50YWluaW5nIG1vdW50YWluIHJvYWRzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnQ2h1XHUwMEYxbycsXG4gICAgcHJvbnVuY2lhdGlvbjogJ2Nob28tbnlvaCcsXG4gICAgZGVmaW5pdGlvbjogJ0ZyZWV6ZS1kcmllZCBwb3RhdG9lcyBtYWRlIGluIHRoZSBjb2xkIEhpZ2hsYW5kIFB1bmEuIFVubGlrZSBmcmVzaCBtYWl6ZSwgY2h1XHUwMEYxbyB3ZWlnaHMgdmVyeSBsaXR0bGUgYW5kIGxhc3RzIGZvciB5ZWFycyB3aXRob3V0IHNwb2lsaW5nLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnVmVydGljYWwgQXJjaGlwZWxhZ28nLFxuICAgIHByb251bmNpYXRpb246ICdlY29sb2dpY2FsIHRpZXJzJyxcbiAgICBkZWZpbml0aW9uOiAnVGhlIEFuZGVhbiBzdHJhdGVneSBvZiBsaW5raW5nIGRpZmZlcmVudCBtb3VudGFpbiBlbGV2YXRpb25zXHUyMDE0d2FybSBRdWVjaHVhIHZhbGxleXMsIFN1bmkgbWlkbGFuZHMsIGFuZCBjb2xkIFB1bmEgaGlnaGxhbmRzXHUyMDE0c28gZWFjaCB6b25lIHNoYXJlcyB3aGF0IGl0IGdyb3dzIGJlc3QuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdCdWZmZXIgUmF0aW8nLFxuICAgIHByb251bmNpYXRpb246ICdzdXBwbHktY2hhaW4gbWV0cmljJyxcbiAgICBkZWZpbml0aW9uOiAnUmVzZXJ2ZXMgZGl2aWRlZCBieSBzZWFzb25hbCBuZWVkIChlLmcuLCAxLjVcdTAwRDcgbWVhbnMgMS41IHNlYXNvbnMgb2Ygc3VwcGxpZXMgb24gaGFuZCkuIEtlZXBpbmcgYSBoZWFsdGh5IGJ1ZmZlciBwcm90ZWN0cyBwcm92aW5jZXMgZnJvbSBzdWRkZW4gc2hvY2tzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnRWwgTmlcdTAwRjFvJyxcbiAgICBwcm9udW5jaWF0aW9uOiAnZWwgbmVlLW55b2gnLFxuICAgIGRlZmluaXRpb246ICdBIFBhY2lmaWMgY2xpbWF0ZSBjeWNsZSB0aGF0IGRpc3J1cHRzIEFuZGVhbiB3ZWF0aGVyLCBicmluZ2luZyBzZXZlcmUgZHJvdWdodHMgdG8gbWFpemUgdmFsbGV5cyBvciBzdWRkZW4gY29sZCBzbmFwcyB0byB0aGUgaGlnaGxhbmRzLicsXG4gIH0sXG5dO1xuIiwgImltcG9ydCB7IFNlYXNvbkNvbmZpZywgVGllcklkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFYX1NFQVNPTlMgPSAxMDtcblxuZXhwb3J0IGNvbnN0IEJBU0VfREVNQU5EOiBSZWNvcmQ8VGllcklkLCB7IGZvb2Q6IG51bWJlcjsgd2FybXRoOiBudW1iZXIgfT4gPSB7XG4gIHB1bmE6IHsgZm9vZDogNCwgd2FybXRoOiA0IH0sXG4gIHN1bmk6IHsgZm9vZDogNCwgd2FybXRoOiAyIH0sXG4gIHF1ZWNodWE6IHsgZm9vZDogNSwgd2FybXRoOiAxIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVElFUl9PUkRFUjogVGllcklkW10gPSBbJ3B1bmEnLCAnc3VuaScsICdxdWVjaHVhJ107XG5cbmV4cG9ydCBjb25zdCBTRUFTT05TOiBTZWFzb25Db25maWdbXSA9IFtcbiAge1xuICAgIHNlYXNvbjogMSxcbiAgICBuYW1lOiAnR29sZGVuIEhhcnZlc3QnLFxuICAgIHllYXJMYWJlbDogJ1llYXIgMSBcdTAwQjcgRHJ5IEhhcnZlc3QnLFxuICAgIHdlYXRoZXI6ICdjbGVhcicsXG4gICAgd2VhdGhlckxhYmVsOiAnQ2xlYXIgQW5kZWFuIFNraWVzJyxcbiAgICBmb3JlY2FzdFRleHQ6ICdOZXh0IFNlYXNvbjogTWlsZCBtb3VudGFpbiB3aW5kcyAoTm9ybWFsIHlpZWxkcykuJyxcbiAgICBmb3JlY2FzdERhbmdlcjogZmFsc2UsXG4gICAgdG90YWxNaXRhOiA2LFxuICAgIG1haXplSGFydmVzdE11bHRpcGxpZXI6IDEsXG4gICAgY2h1bm9IYXJ2ZXN0Qm9udXM6IDAsXG4gICAgZXh0cmFXYXJtdGhEZW1hbmQ6IHsgcHVuYTogMCwgc3VuaTogMCwgcXVlY2h1YTogMCB9LFxuICAgIGV4dHJhRm9vZERlbWFuZDogeyBwdW5hOiAwLCBzdW5pOiAwLCBxdWVjaHVhOiAwIH0sXG4gIH0sXG4gIHtcbiAgICBzZWFzb246IDIsXG4gICAgbmFtZTogJ01vdW50YWluIFdpbmRzJyxcbiAgICB5ZWFyTGFiZWw6ICdZZWFyIDEgXHUwMEI3IEZyb3N0LURyeWluZycsXG4gICAgd2VhdGhlcjogJ21pbGQnLFxuICAgIHdlYXRoZXJMYWJlbDogJ0NyaXNwIERyeWluZyBXaW5kcycsXG4gICAgZm9yZWNhc3RUZXh0OiAnTmV4dCBTZWFzb246IFdhcm0gcmFpbnMgXHUyMDE0IHN0b3JlZCBNYWl6ZSB3aWxsIGJlZ2luIHRvIHNwb2lsIGlmIG92ZXJzdG9ja2VkLicsXG4gICAgZm9yZWNhc3REYW5nZXI6IGZhbHNlLFxuICAgIHRvdGFsTWl0YTogNixcbiAgICBtYWl6ZUhhcnZlc3RNdWx0aXBsaWVyOiAxLFxuICAgIGNodW5vSGFydmVzdEJvbnVzOiAxLFxuICAgIGV4dHJhV2FybXRoRGVtYW5kOiB7IHB1bmE6IDAsIHN1bmk6IDAsIHF1ZWNodWE6IDAgfSxcbiAgICBleHRyYUZvb2REZW1hbmQ6IHsgcHVuYTogMCwgc3VuaTogMCwgcXVlY2h1YTogMCB9LFxuICAgIHVubG9ja0NvbmNlcHRJZDogJ2J1ZmZlcl9zdG9jaycsXG4gIH0sXG4gIHtcbiAgICBzZWFzb246IDMsXG4gICAgbmFtZTogJ1dhcm0gUGxhbnRpbmcgUmFpbnMnLFxuICAgIHllYXJMYWJlbDogJ1llYXIgMSBcdTAwQjcgUmFpbnkgU2Vhc29uJyxcbiAgICB3ZWF0aGVyOiAnY2xlYXInLFxuICAgIHdlYXRoZXJMYWJlbDogJ0h1bWlkIFZhbGxleSBSYWlucycsXG4gICAgZm9yZWNhc3RUZXh0OiAnTmV4dCBTZWFzb246IFdhcm1pbmcgUGFjaWZpYyBjdXJyZW50cyBkZXRlY3RlZCBcdTIwMTQgcHJlcGFyZSByZXNlcnZlcyEnLFxuICAgIGZvcmVjYXN0RGFuZ2VyOiBmYWxzZSxcbiAgICB0b3RhbE1pdGE6IDYsXG4gICAgbWFpemVIYXJ2ZXN0TXVsdGlwbGllcjogMSxcbiAgICBjaHVub0hhcnZlc3RCb251czogMCxcbiAgICBleHRyYVdhcm10aERlbWFuZDogeyBwdW5hOiAwLCBzdW5pOiAwLCBxdWVjaHVhOiAwIH0sXG4gICAgZXh0cmFGb29kRGVtYW5kOiB7IHB1bmE6IDAsIHN1bmk6IDAsIHF1ZWNodWE6IDAgfSxcbiAgICB1bmxvY2tDb25jZXB0SWQ6ICdzcG9pbGFnZV9jaHVubycsXG4gIH0sXG4gIHtcbiAgICBzZWFzb246IDQsXG4gICAgbmFtZTogJ1dhcm1pbmcgQ3VycmVudHMnLFxuICAgIHllYXJMYWJlbDogJ1llYXIgMSBcdTAwQjcgTGF0ZSBSYWluJyxcbiAgICB3ZWF0aGVyOiAnbWlsZCcsXG4gICAgd2VhdGhlckxhYmVsOiAnVW51c3VhbGx5IFdhcm0gQWlyJyxcbiAgICBmb3JlY2FzdFRleHQ6ICdBTEVSVCBcdTIwMTQgU2Vhc29uIDU6IEVsIE5pXHUwMEYxbyBEcm91Z2h0IGluY29taW5nISBMb3dlciBWYWxsZXkgTWFpemUgeWllbGQgd2lsbCBkcm9wIGJ5IDUwJS4nLFxuICAgIGZvcmVjYXN0RGFuZ2VyOiB0cnVlLFxuICAgIHRvdGFsTWl0YTogNixcbiAgICBtYWl6ZUhhcnZlc3RNdWx0aXBsaWVyOiAxLFxuICAgIGNodW5vSGFydmVzdEJvbnVzOiAwLFxuICAgIGV4dHJhV2FybXRoRGVtYW5kOiB7IHB1bmE6IDAsIHN1bmk6IDAsIHF1ZWNodWE6IDAgfSxcbiAgICBleHRyYUZvb2REZW1hbmQ6IHsgcHVuYTogMCwgc3VuaTogMCwgcXVlY2h1YTogMCB9LFxuICAgIHVubG9ja0NvbmNlcHRJZDogJ2VsX25pbm9fZm9yZWNhc3QnLFxuICB9LFxuICB7XG4gICAgc2Vhc29uOiA1LFxuICAgIG5hbWU6ICdFbCBOaVx1MDBGMW8gRHJvdWdodCcsXG4gICAgeWVhckxhYmVsOiAnWWVhciAyIFx1MDBCNyBEcm91Z2h0IENyaXNpcycsXG4gICAgd2VhdGhlcjogJ2Ryb3VnaHQnLFxuICAgIHdlYXRoZXJMYWJlbDogJ0VsIE5pXHUwMEYxbyBEcm91Z2h0ICgtNTAlIE1haXplKScsXG4gICAgZm9yZWNhc3RUZXh0OiAnTmV4dCBTZWFzb246IFNraWVzIGNsZWFyaW5nIFx1MjAxNCByZWJ1aWxkIFZhbGxleSBzdG9ja3MgYmVmb3JlIGhpZ2hsYW5kIHdpbnRlci4nLFxuICAgIGZvcmVjYXN0RGFuZ2VyOiBmYWxzZSxcbiAgICB0b3RhbE1pdGE6IDcsXG4gICAgbWFpemVIYXJ2ZXN0TXVsdGlwbGllcjogMC41LFxuICAgIGNodW5vSGFydmVzdEJvbnVzOiAwLFxuICAgIGV4dHJhV2FybXRoRGVtYW5kOiB7IHB1bmE6IDAsIHN1bmk6IDAsIHF1ZWNodWE6IDAgfSxcbiAgICBleHRyYUZvb2REZW1hbmQ6IHsgcHVuYTogMCwgc3VuaTogMCwgcXVlY2h1YTogMSB9LFxuICB9LFxuICB7XG4gICAgc2Vhc29uOiA2LFxuICAgIG5hbWU6ICdWYWxsZXkgUmVjb3ZlcnknLFxuICAgIHllYXJMYWJlbDogJ1llYXIgMiBcdTAwQjcgQ29vbCBCcmVlemUnLFxuICAgIHdlYXRoZXI6ICdjbGVhcicsXG4gICAgd2VhdGhlckxhYmVsOiAnQ2xlYXIgUmVjb3ZlcnkgU2tpZXMnLFxuICAgIGZvcmVjYXN0VGV4dDogJ0FMRVJUIFx1MjAxNCBTZWFzb24gNzogRGVlcCBIaWdobGFuZCBGcm9zdCEgUHVuYSBuZWVkcyArMyBXb29sICYgU3VuaSBuZWVkcyArMSBXb29sLicsXG4gICAgZm9yZWNhc3REYW5nZXI6IHRydWUsXG4gICAgdG90YWxNaXRhOiA3LFxuICAgIG1haXplSGFydmVzdE11bHRpcGxpZXI6IDEsXG4gICAgY2h1bm9IYXJ2ZXN0Qm9udXM6IDAsXG4gICAgZXh0cmFXYXJtdGhEZW1hbmQ6IHsgcHVuYTogMCwgc3VuaTogMCwgcXVlY2h1YTogMCB9LFxuICAgIGV4dHJhRm9vZERlbWFuZDogeyBwdW5hOiAwLCBzdW5pOiAwLCBxdWVjaHVhOiAwIH0sXG4gIH0sXG4gIHtcbiAgICBzZWFzb246IDcsXG4gICAgbmFtZTogJ0hpZ2hsYW5kIFB1bmEgRnJvc3QnLFxuICAgIHllYXJMYWJlbDogJ1llYXIgMiBcdTAwQjcgRGVlcCBGcmVlemUnLFxuICAgIHdlYXRoZXI6ICdmcm9zdCcsXG4gICAgd2VhdGhlckxhYmVsOiAnU2V2ZXJlIEZyb3N0ICgrMyBQdW5hIFdvb2wpJyxcbiAgICBmb3JlY2FzdFRleHQ6ICdOZXh0IFNlYXNvbjogR29sZGVuIEhhcnZlc3QgXHUyMDE0IGdyZWF0IGNoYW5jZSB0byBzdG9ja3BpbGUgQ2h1XHUwMEYxbyAmIFdvb2wuJyxcbiAgICBmb3JlY2FzdERhbmdlcjogZmFsc2UsXG4gICAgdG90YWxNaXRhOiA3LFxuICAgIG1haXplSGFydmVzdE11bHRpcGxpZXI6IDEsXG4gICAgY2h1bm9IYXJ2ZXN0Qm9udXM6IDEsXG4gICAgZXh0cmFXYXJtdGhEZW1hbmQ6IHsgcHVuYTogMywgc3VuaTogMSwgcXVlY2h1YTogMCB9LFxuICAgIGV4dHJhRm9vZERlbWFuZDogeyBwdW5hOiAwLCBzdW5pOiAwLCBxdWVjaHVhOiAwIH0sXG4gIH0sXG4gIHtcbiAgICBzZWFzb246IDgsXG4gICAgbmFtZTogJ0JvdW50aWZ1bCBUZXJyYWNlcycsXG4gICAgeWVhckxhYmVsOiAnWWVhciAyIFx1MDBCNyBIYXJ2ZXN0JyxcbiAgICB3ZWF0aGVyOiAnY2xlYXInLFxuICAgIHdlYXRoZXJMYWJlbDogJ1N1bm55IFRlcnJhY2VzJyxcbiAgICBmb3JlY2FzdFRleHQ6ICdBTEVSVCBcdTIwMTQgU2Vhc29uIDk6IFR3aW4gRWwgTmlcdTAwRjFvIFNob2NrISBWYWxsZXkgRHJvdWdodCAoLTUwJSBNYWl6ZSkgJiBQdW5hIENvbGQgKCsyIFdvb2wpLicsXG4gICAgZm9yZWNhc3REYW5nZXI6IHRydWUsXG4gICAgdG90YWxNaXRhOiA3LFxuICAgIG1haXplSGFydmVzdE11bHRpcGxpZXI6IDEsXG4gICAgY2h1bm9IYXJ2ZXN0Qm9udXM6IDAsXG4gICAgZXh0cmFXYXJtdGhEZW1hbmQ6IHsgcHVuYTogMCwgc3VuaTogMCwgcXVlY2h1YTogMCB9LFxuICAgIGV4dHJhRm9vZERlbWFuZDogeyBwdW5hOiAwLCBzdW5pOiAwLCBxdWVjaHVhOiAwIH0sXG4gIH0sXG4gIHtcbiAgICBzZWFzb246IDksXG4gICAgbmFtZTogJ1R3aW4gRWwgTmlcdTAwRjFvIFNob2NrJyxcbiAgICB5ZWFyTGFiZWw6ICdZZWFyIDMgXHUwMEI3IFBlYWsgQ3Jpc2lzJyxcbiAgICB3ZWF0aGVyOiAnc2V2ZXJlX2VsbmlubycsXG4gICAgd2VhdGhlckxhYmVsOiAnRHJvdWdodCArIEhpZ2hsYW5kIENvbGQnLFxuICAgIGZvcmVjYXN0VGV4dDogJ05leHQgU2Vhc29uOiBGaW5hbCBJbXBlcmlhbCBBdWRpdCBcdTIwMTQga2VlcCBldmVyeSBwcm92aW5jZSBmZWQgYW5kIHdhcm0hJyxcbiAgICBmb3JlY2FzdERhbmdlcjogZmFsc2UsXG4gICAgdG90YWxNaXRhOiA3LFxuICAgIG1haXplSGFydmVzdE11bHRpcGxpZXI6IDAuNSxcbiAgICBjaHVub0hhcnZlc3RCb251czogMCxcbiAgICBleHRyYVdhcm10aERlbWFuZDogeyBwdW5hOiAyLCBzdW5pOiAxLCBxdWVjaHVhOiAwIH0sXG4gICAgZXh0cmFGb29kRGVtYW5kOiB7IHB1bmE6IDAsIHN1bmk6IDAsIHF1ZWNodWE6IDEgfSxcbiAgfSxcbiAge1xuICAgIHNlYXNvbjogMTAsXG4gICAgbmFtZTogJ0ltcGVyaWFsIEtoaXB1IEF1ZGl0JyxcbiAgICB5ZWFyTGFiZWw6ICdZZWFyIDMgXHUwMEI3IEZpbmFsIFNlYXNvbicsXG4gICAgd2VhdGhlcjogJ2NsZWFyJyxcbiAgICB3ZWF0aGVyTGFiZWw6ICdGZXN0aXZhbCBvZiB0aGUgU3VuJyxcbiAgICBmb3JlY2FzdFRleHQ6ICdGaW5hbCBTZWFzb246IE1haW50YWluIHByb3ZpbmNpYWwgYmFsYW5jZSB0byBjb21wbGV0ZSB5b3VyIHN0ZXdhcmRzaGlwIScsXG4gICAgZm9yZWNhc3REYW5nZXI6IGZhbHNlLFxuICAgIHRvdGFsTWl0YTogNyxcbiAgICBtYWl6ZUhhcnZlc3RNdWx0aXBsaWVyOiAxLFxuICAgIGNodW5vSGFydmVzdEJvbnVzOiAwLFxuICAgIGV4dHJhV2FybXRoRGVtYW5kOiB7IHB1bmE6IDAsIHN1bmk6IDAsIHF1ZWNodWE6IDAgfSxcbiAgICBleHRyYUZvb2REZW1hbmQ6IHsgcHVuYTogMCwgc3VuaTogMCwgcXVlY2h1YTogMCB9LFxuICB9LFxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgQ09OQ0VQVF9QT1BVUFMsIFRVVE9SSUFMX1NURVBTIH0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHsgQkFTRV9ERU1BTkQsIE1BWF9TRUFTT05TLCBTRUFTT05TLCBUSUVSX09SREVSIH0gZnJvbSAnLi4vZGF0YS9zZWFzb25zJztcbmltcG9ydCB7XG4gIEJhbGFuY2VQcm9qZWN0aW9uLFxuICBDb25jZXB0UG9wdXAsXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBSZXNvdXJjZVN0b2NrLFxuICBSZXNvdXJjZVR5cGUsXG4gIFNjcmVlbk1vZGUsXG4gIFNlYXNvbkNvbmZpZyxcbiAgU2Vhc29uU3VtbWFyeSxcbiAgVGllcklkLFxuICBUaWVyUHJvamVjdGlvbixcbiAgVGllclN0YXRlLFxuICBUcmFuc2ZlckV2ZW50UGF5bG9hZCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlZDogW0dhbWVTdGF0ZVNuYXBzaG90XTtcbiAgdHJhbnNmZXI6IFtUcmFuc2ZlckV2ZW50UGF5bG9hZF07XG4gIHNlYXNvblJlc29sdmVkOiBbU2Vhc29uU3VtbWFyeV07XG4gIGFsZXJ0OiBbc3RyaW5nXTtcbiAgdmljdG9yeTogW0dhbWVTdGF0ZVNuYXBzaG90XTtcbiAgZ2FtZW92ZXI6IFtHYW1lU3RhdGVTbmFwc2hvdF07XG59XG5cbmV4cG9ydCBjbGFzcyBBbmRlYW5TaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgc2Vhc29uSW5kZXggPSAwOyAvLyAwLi45XG4gIHByaXZhdGUgc2NvcmUgPSAwO1xuICBwcml2YXRlIHplcm9TaG9ydGZhbGxTZWFzb25zID0gMDtcbiAgcHJpdmF0ZSB0aWVyczogUmVjb3JkPFRpZXJJZCwgVGllclN0YXRlPjtcbiAgcHJpdmF0ZSBhY3RpdmVDb25jZXB0OiBDb25jZXB0UG9wdXAgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzZWVuQ29uY2VwdHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSB0dXRvcmlhbFN0ZXBJbmRleCA9IC0xO1xuICBwcml2YXRlIGdsb3NzYXJ5T3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIGZhbWluZVJlYXNvbjogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdFN1bW1hcnk6IFNlYXNvblN1bW1hcnkgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMudGllcnMgPSB0aGlzLmNyZWF0ZUluaXRpYWxUaWVycygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsVGllcnMoKTogUmVjb3JkPFRpZXJJZCwgVGllclN0YXRlPiB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHB1bmE6IHtcbiAgICAgICAgaWQ6ICdwdW5hJyxcbiAgICAgICAgbmFtZTogJ0hpZ2hsYW5kIFB1bmEnLFxuICAgICAgICBxdWVjaHVhTmFtZTogJzQsMjAwbSBcdTAwQjcgQ29sZCBQbGF0ZWF1JyxcbiAgICAgICAgYWx0aXR1ZGVMYWJlbDogJ0hpZ2hsYW5kJyxcbiAgICAgICAgc3BlY2lhbHR5TGFiZWw6ICdDaHVcdTAwRjFvICYgV29vbCcsXG4gICAgICAgIHN0b2NrOiB7IG1haXplOiAxLCBjaHVubzogNCwgd29vbDogNSB9LFxuICAgICAgICBtaXRhQXNzaWduZWQ6IDEsXG4gICAgICAgIHN0YWJpbGl0eTogODUsXG4gICAgICAgIGxhc3RGb29kU2hvcnRmYWxsOiAwLFxuICAgICAgICBsYXN0V2FybXRoU2hvcnRmYWxsOiAwLFxuICAgICAgICBsYXN0U3BvaWxlZE1haXplOiAwLFxuICAgICAgfSxcbiAgICAgIHN1bmk6IHtcbiAgICAgICAgaWQ6ICdzdW5pJyxcbiAgICAgICAgbmFtZTogJ01pZC1IaWdobGFuZCBTdW5pJyxcbiAgICAgICAgcXVlY2h1YU5hbWU6ICczLDMwMG0gXHUwMEI3IFF1bGxxYSBIdWInLFxuICAgICAgICBhbHRpdHVkZUxhYmVsOiAnTWlkbGFuZCcsXG4gICAgICAgIHNwZWNpYWx0eUxhYmVsOiAnUXVsbHFhIENhcmUnLFxuICAgICAgICBzdG9jazogeyBtYWl6ZTogMywgY2h1bm86IDMsIHdvb2w6IDMgfSxcbiAgICAgICAgbWl0YUFzc2lnbmVkOiAyLFxuICAgICAgICBzdGFiaWxpdHk6IDg1LFxuICAgICAgICBsYXN0Rm9vZFNob3J0ZmFsbDogMCxcbiAgICAgICAgbGFzdFdhcm10aFNob3J0ZmFsbDogMCxcbiAgICAgICAgbGFzdFNwb2lsZWRNYWl6ZTogMCxcbiAgICAgIH0sXG4gICAgICBxdWVjaHVhOiB7XG4gICAgICAgIGlkOiAncXVlY2h1YScsXG4gICAgICAgIG5hbWU6ICdMb3dlciBWYWxsZXkgUXVlY2h1YScsXG4gICAgICAgIHF1ZWNodWFOYW1lOiAnMiw0MDBtIFx1MDBCNyBNYWl6ZSBUZXJyYWNlcycsXG4gICAgICAgIGFsdGl0dWRlTGFiZWw6ICdWYWxsZXknLFxuICAgICAgICBzcGVjaWFsdHlMYWJlbDogJ01haXplIEhhcnZlc3QnLFxuICAgICAgICBzdG9jazogeyBtYWl6ZTogNiwgY2h1bm86IDEsIHdvb2w6IDIgfSxcbiAgICAgICAgbWl0YUFzc2lnbmVkOiAyLFxuICAgICAgICBzdGFiaWxpdHk6IDg1LFxuICAgICAgICBsYXN0Rm9vZFNob3J0ZmFsbDogMCxcbiAgICAgICAgbGFzdFdhcm10aFNob3J0ZmFsbDogMCxcbiAgICAgICAgbGFzdFNwb2lsZWRNYWl6ZTogMCxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDdXJyZW50U2Vhc29uQ29uZmlnKCk6IFNlYXNvbkNvbmZpZyB7XG4gICAgcmV0dXJuIFNFQVNPTlNbTWF0aC5taW4odGhpcy5zZWFzb25JbmRleCwgU0VBU09OUy5sZW5ndGggLSAxKV07XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKHdpdGhUdXRvcmlhbCA9IHRydWUpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnNlYXNvbkluZGV4ID0gMDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLnplcm9TaG9ydGZhbGxTZWFzb25zID0gMDtcbiAgICB0aGlzLnRpZXJzID0gdGhpcy5jcmVhdGVJbml0aWFsVGllcnMoKTtcbiAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBudWxsO1xuICAgIHRoaXMuc2VlbkNvbmNlcHRzLmNsZWFyKCk7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9IHdpdGhUdXRvcmlhbCA/IDAgOiAtMTtcbiAgICB0aGlzLmdsb3NzYXJ5T3BlbiA9IGZhbHNlO1xuICAgIHRoaXMuZmFtaW5lUmVhc29uID0gbnVsbDtcbiAgICB0aGlzLmxhc3RTdW1tYXJ5ID0gbnVsbDtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRHbG9zc2FyeU9wZW4ob3BlbjogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlPcGVuID0gb3BlbjtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBuZXh0VHV0b3JpYWxTdGVwKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcEluZGV4IDwgMCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcEluZGV4ICsgMSA+PSBUVVRPUklBTF9TVEVQUy5sZW5ndGgpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwSW5kZXggPSAtMTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCArPSAxO1xuICAgIH1cbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBza2lwVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9IC0xO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIGRpc21pc3NDb25jZXB0KCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0VW5hc3NpZ25lZE1pdGEoKTogbnVtYmVyIHtcbiAgICBjb25zdCBjZmcgPSB0aGlzLmdldEN1cnJlbnRTZWFzb25Db25maWcoKTtcbiAgICBjb25zdCBhc3NpZ25lZCA9IFRJRVJfT1JERVIucmVkdWNlKChzdW0sIGlkKSA9PiBzdW0gKyB0aGlzLnRpZXJzW2lkXS5taXRhQXNzaWduZWQsIDApO1xuICAgIHJldHVybiBNYXRoLm1heCgwLCBjZmcudG90YWxNaXRhIC0gYXNzaWduZWQpO1xuICB9XG5cbiAgcHVibGljIGFkanVzdE1pdGEodGllcklkOiBUaWVySWQsIGRlbHRhOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHRpZXIgPSB0aGlzLnRpZXJzW3RpZXJJZF07XG4gICAgaWYgKGRlbHRhID4gMCkge1xuICAgICAgaWYgKHRoaXMuZ2V0VW5hc3NpZ25lZE1pdGEoKSA8PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aWVyLm1pdGFBc3NpZ25lZCArPSAxO1xuICAgIH0gZWxzZSBpZiAoZGVsdGEgPCAwKSB7XG4gICAgICBpZiAodGllci5taXRhQXNzaWduZWQgPD0gMCkgcmV0dXJuIGZhbHNlO1xuICAgICAgdGllci5taXRhQXNzaWduZWQgLT0gMTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICAvLyBBdXRvLWFkdmFuY2UgdHV0b3JpYWwgc3RlcCAyIC0+IDMgb25jZSBwbGF5ZXIgdHJpZXMgTWl0J2FcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9PT0gMSkge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXBJbmRleCA9IDI7XG4gICAgfVxuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGNhblRyYW5zZmVyKGZyb206IFRpZXJJZCwgdG86IFRpZXJJZCwgcmVzb3VyY2U6IFJlc291cmNlVHlwZSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IGZyb20gPT09IHRvKSByZXR1cm4gZmFsc2U7XG4gICAgcmV0dXJuIHRoaXMudGllcnNbZnJvbV0uc3RvY2tbcmVzb3VyY2VdID4gMDtcbiAgfVxuXG4gIHB1YmxpYyB0cmFuc2ZlclJlc291cmNlKGZyb206IFRpZXJJZCwgdG86IFRpZXJJZCwgcmVzb3VyY2U6IFJlc291cmNlVHlwZSwgYW1vdW50ID0gMSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IGZyb20gPT09IHRvKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgc3JjID0gdGhpcy50aWVyc1tmcm9tXTtcbiAgICBjb25zdCBkc3QgPSB0aGlzLnRpZXJzW3RvXTtcbiAgICBjb25zdCBhY3R1YWwgPSBNYXRoLm1pbihhbW91bnQsIHNyYy5zdG9ja1tyZXNvdXJjZV0pO1xuICAgIGlmIChhY3R1YWwgPD0gMCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgc3JjLnN0b2NrW3Jlc291cmNlXSAtPSBhY3R1YWw7XG4gICAgZHN0LnN0b2NrW3Jlc291cmNlXSArPSBhY3R1YWw7XG5cbiAgICAvLyBBdXRvLWFkdmFuY2UgdHV0b3JpYWwgc3RlcCAzIC0+IDQgb25jZSBwbGF5ZXIgcmVkaXN0cmlidXRlcyBhIGRlcG90IGJpblxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID09PSAyKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID0gMztcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3RyYW5zZmVyJywgeyBmcm9tLCB0bywgcmVzb3VyY2UgfSk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVUaWVyUHJvZHVjdGlvbih0aWVySWQ6IFRpZXJJZCwgY2ZnOiBTZWFzb25Db25maWcpOiBSZXNvdXJjZVN0b2NrIHtcbiAgICBjb25zdCBtID0gdGhpcy50aWVyc1t0aWVySWRdLm1pdGFBc3NpZ25lZDtcbiAgICBpZiAodGllcklkID09PSAncXVlY2h1YScpIHtcbiAgICAgIGNvbnN0IHJhd01haXplID0gbSAqIDU7XG4gICAgICBjb25zdCBtYWl6ZSA9IE1hdGguZmxvb3IocmF3TWFpemUgKiBjZmcubWFpemVIYXJ2ZXN0TXVsdGlwbGllcik7XG4gICAgICByZXR1cm4geyBtYWl6ZSwgY2h1bm86IDAsIHdvb2w6IDAgfTtcbiAgICB9XG4gICAgaWYgKHRpZXJJZCA9PT0gJ3N1bmknKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBtYWl6ZTogbSAqIDEsXG4gICAgICAgIGNodW5vOiBtICogMixcbiAgICAgICAgd29vbDogbSAqIDEsXG4gICAgICB9O1xuICAgIH1cbiAgICAvLyBIaWdobGFuZCBQdW5hOiBmcmVlemUtZHJ5aW5nIGNodW5vICYgd2VhdmluZyBsbGFtYSB3b29sXG4gICAgY29uc3QgY2h1bm9QZXJXb3JrZXIgPSAzICsgY2ZnLmNodW5vSGFydmVzdEJvbnVzO1xuICAgIHJldHVybiB7XG4gICAgICBtYWl6ZTogMCxcbiAgICAgIGNodW5vOiBtICogY2h1bm9QZXJXb3JrZXIsXG4gICAgICB3b29sOiBtICogMyxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRNYWl6ZVNwb2lsYWdlUmF0ZShjZmc6IFNlYXNvbkNvbmZpZyk6IG51bWJlciB7XG4gICAgaWYgKGNmZy5zZWFzb24gPCAzKSByZXR1cm4gMDsgLy8gU3BvaWxhZ2UgcnVsZSBhY3RpdmF0ZXMgU2Vhc29uIDNcbiAgICBjb25zdCBzdW5pTWl0YSA9IHRoaXMudGllcnMuc3VuaS5taXRhQXNzaWduZWQ7XG4gICAgaWYgKHN1bmlNaXRhID49IDIpIHJldHVybiAwLjA1O1xuICAgIGlmIChzdW5pTWl0YSA9PT0gMSkgcmV0dXJuIDAuMTI7XG4gICAgcmV0dXJuIDAuMjU7XG4gIH1cblxuICBwdWJsaWMgY29tcHV0ZVByb2plY3Rpb24oKTogQmFsYW5jZVByb2plY3Rpb24ge1xuICAgIGNvbnN0IGNmZyA9IHRoaXMuZ2V0Q3VycmVudFNlYXNvbkNvbmZpZygpO1xuICAgIGNvbnN0IHNwb2lsYWdlUmF0ZSA9IHRoaXMuZ2V0TWFpemVTcG9pbGFnZVJhdGUoY2ZnKTtcbiAgICBjb25zdCB0aWVyUHJvamVjdGlvbnMgPSB7fSBhcyBSZWNvcmQ8VGllcklkLCBUaWVyUHJvamVjdGlvbj47XG5cbiAgICBsZXQgdG90YWxTdXBwbHkgPSAwO1xuICAgIGxldCB0b3RhbERlbWFuZCA9IDA7XG4gICAgY29uc3QgZGVmaWNpdE5vdGVzOiBzdHJpbmdbXSA9IFtdO1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiBUSUVSX09SREVSKSB7XG4gICAgICBjb25zdCB0aWVyID0gdGhpcy50aWVyc1tpZF07XG4gICAgICBjb25zdCBwcm9kdWNlZCA9IHRoaXMuY29tcHV0ZVRpZXJQcm9kdWN0aW9uKGlkLCBjZmcpO1xuICAgICAgY29uc3QgZm9vZERlbWFuZCA9IEJBU0VfREVNQU5EW2lkXS5mb29kICsgY2ZnLmV4dHJhRm9vZERlbWFuZFtpZF07XG4gICAgICBjb25zdCB3YXJtdGhEZW1hbmQgPSBCQVNFX0RFTUFORFtpZF0ud2FybXRoICsgY2ZnLmV4dHJhV2FybXRoRGVtYW5kW2lkXTtcblxuICAgICAgY29uc3QgYXZhaWxNYWl6ZSA9IHRpZXIuc3RvY2subWFpemUgKyBwcm9kdWNlZC5tYWl6ZTtcbiAgICAgIGNvbnN0IGF2YWlsQ2h1bm8gPSB0aWVyLnN0b2NrLmNodW5vICsgcHJvZHVjZWQuY2h1bm87XG4gICAgICBjb25zdCBhdmFpbEZvb2QgPSBhdmFpbE1haXplICsgYXZhaWxDaHVubztcbiAgICAgIGNvbnN0IGF2YWlsV29vbCA9IHRpZXIuc3RvY2sud29vbCArIHByb2R1Y2VkLndvb2w7XG5cbiAgICAgIGNvbnN0IGZvb2REZWZpY2l0ID0gTWF0aC5tYXgoMCwgZm9vZERlbWFuZCAtIGF2YWlsRm9vZCk7XG4gICAgICBjb25zdCB3YXJtdGhEZWZpY2l0ID0gTWF0aC5tYXgoMCwgd2FybXRoRGVtYW5kIC0gYXZhaWxXb29sKTtcblxuICAgICAgLy8gTWFpemUgY29uc3VtZWQgYmVmb3JlIENodVx1MDBGMW9cbiAgICAgIGNvbnN0IG1haXplRWF0ZW4gPSBNYXRoLm1pbihhdmFpbE1haXplLCBmb29kRGVtYW5kKTtcbiAgICAgIGNvbnN0IHJlbWFpbmluZ0Zvb2ROZWVkID0gZm9vZERlbWFuZCAtIG1haXplRWF0ZW47XG4gICAgICBjb25zdCBjaHVub0VhdGVuID0gTWF0aC5taW4oYXZhaWxDaHVubywgcmVtYWluaW5nRm9vZE5lZWQpO1xuICAgICAgY29uc3Qgd29vbFVzZWQgPSBNYXRoLm1pbihhdmFpbFdvb2wsIHdhcm10aERlbWFuZCk7XG5cbiAgICAgIGNvbnN0IG1haXplQWZ0ZXJFYXQgPSBhdmFpbE1haXplIC0gbWFpemVFYXRlbjtcbiAgICAgIGNvbnN0IHByb2plY3RlZFNwb2lsYWdlID0gTWF0aC5mbG9vcihtYWl6ZUFmdGVyRWF0ICogc3BvaWxhZ2VSYXRlKTtcbiAgICAgIGNvbnN0IGZpbmFsTWFpemUgPSBtYWl6ZUFmdGVyRWF0IC0gcHJvamVjdGVkU3BvaWxhZ2U7XG4gICAgICBjb25zdCBmaW5hbENodW5vID0gYXZhaWxDaHVubyAtIGNodW5vRWF0ZW47XG4gICAgICBjb25zdCBmaW5hbFdvb2wgPSBhdmFpbFdvb2wgLSB3b29sVXNlZDtcblxuICAgICAgY29uc3QgdG90YWxUaWVyTmVlZCA9IGZvb2REZW1hbmQgKyB3YXJtdGhEZW1hbmQ7XG4gICAgICBjb25zdCByZW1haW5pbmdUb3RhbCA9IGZpbmFsTWFpemUgKyBmaW5hbENodW5vICsgZmluYWxXb29sO1xuICAgICAgY29uc3QgYnVmZmVyUmF0aW8gPSB0b3RhbFRpZXJOZWVkID4gMCA/IE51bWJlcigocmVtYWluaW5nVG90YWwgLyB0b3RhbFRpZXJOZWVkKS50b0ZpeGVkKDEpKSA6IDIuMDtcblxuICAgICAgY29uc3QgaXNEZWZpY2l0ID0gZm9vZERlZmljaXQgPiAwIHx8IHdhcm10aERlZmljaXQgPiAwO1xuICAgICAgaWYgKGZvb2REZWZpY2l0ID4gMCkgZGVmaWNpdE5vdGVzLnB1c2goYCR7dGllci5uYW1lLnNwbGl0KCcgJykucG9wKCl9IG5lZWRzICske2Zvb2REZWZpY2l0fSBGb29kYCk7XG4gICAgICBpZiAod2FybXRoRGVmaWNpdCA+IDApIGRlZmljaXROb3Rlcy5wdXNoKGAke3RpZXIubmFtZS5zcGxpdCgnICcpLnBvcCgpfSBuZWVkcyArJHt3YXJtdGhEZWZpY2l0fSBXb29sYCk7XG5cbiAgICAgIHRvdGFsU3VwcGx5ICs9IGF2YWlsRm9vZCArIGF2YWlsV29vbDtcbiAgICAgIHRvdGFsRGVtYW5kICs9IGZvb2REZW1hbmQgKyB3YXJtdGhEZW1hbmQ7XG5cbiAgICAgIHRpZXJQcm9qZWN0aW9uc1tpZF0gPSB7XG4gICAgICAgIGlkLFxuICAgICAgICBwcm9kdWNlZCxcbiAgICAgICAgZm9vZERlbWFuZCxcbiAgICAgICAgd2FybXRoRGVtYW5kLFxuICAgICAgICBwcm9qZWN0ZWRGb29kQXZhaWxhYmxlOiBhdmFpbEZvb2QsXG4gICAgICAgIHByb2plY3RlZFdvb2xBdmFpbGFibGU6IGF2YWlsV29vbCxcbiAgICAgICAgZm9vZERlZmljaXQsXG4gICAgICAgIHdhcm10aERlZmljaXQsXG4gICAgICAgIG5ldE1haXplOiBmaW5hbE1haXplIC0gdGllci5zdG9jay5tYWl6ZSxcbiAgICAgICAgbmV0Q2h1bm86IGZpbmFsQ2h1bm8gLSB0aWVyLnN0b2NrLmNodW5vLFxuICAgICAgICBuZXRXb29sOiBmaW5hbFdvb2wgLSB0aWVyLnN0b2NrLndvb2wsXG4gICAgICAgIHByb2plY3RlZFNwb2lsYWdlLFxuICAgICAgICBidWZmZXJSYXRpbyxcbiAgICAgICAgaXNEZWZpY2l0LFxuICAgICAgfTtcbiAgICB9XG5cbiAgICBjb25zdCB0b3RhbERlZmljaXQgPSBUSUVSX09SREVSLnJlZHVjZShcbiAgICAgIChzdW0sIGlkKSA9PiBzdW0gKyB0aWVyUHJvamVjdGlvbnNbaWRdLmZvb2REZWZpY2l0ICsgdGllclByb2plY3Rpb25zW2lkXS53YXJtdGhEZWZpY2l0LFxuICAgICAgMCxcbiAgICApO1xuXG4gICAgLy8gVGlsdCBzY2FsZTogbmVnYXRpdmUgdGlsdHMgdG93YXJkIERlZmljaXQvRGFuZ2VyLCAwIGlzIGJhbGFuY2VkLCBwb3NpdGl2ZSBpcyBoZWFsdGh5IHN1cnBsdXNcbiAgICBsZXQgdGlsdE5vcm1hbGl6ZWQ6IG51bWJlcjtcbiAgICBsZXQgc3RhdHVzOiAnb2snIHwgJ3dhcm4nIHwgJ2NyaXQnO1xuICAgIGxldCBoZWFkbGluZTogc3RyaW5nO1xuXG4gICAgaWYgKHRvdGFsRGVmaWNpdCA+IDApIHtcbiAgICAgIHRpbHROb3JtYWxpemVkID0gLU1hdGgubWluKDEsIDAuMzUgKyB0b3RhbERlZmljaXQgKiAwLjE0KTtcbiAgICAgIHN0YXR1cyA9IHRvdGFsRGVmaWNpdCA+PSA0ID8gJ2NyaXQnIDogJ3dhcm4nO1xuICAgICAgaGVhZGxpbmUgPSBgSW1iYWxhbmNlIFdhcm5pbmc6ICR7ZGVmaWNpdE5vdGVzLnNsaWNlKDAsIDIpLmpvaW4oJyBcdTAwQjcgJyl9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3Qgc3VycGx1c1JhdGlvID0gKHRvdGFsU3VwcGx5IC0gdG90YWxEZW1hbmQpIC8gTWF0aC5tYXgoMSwgdG90YWxEZW1hbmQpO1xuICAgICAgdGlsdE5vcm1hbGl6ZWQgPSBNYXRoLm1pbigwLjY1LCBNYXRoLm1heCgtMC4xNSwgc3VycGx1c1JhdGlvICogMC40NSkpO1xuICAgICAgc3RhdHVzID0gJ29rJztcbiAgICAgIGNvbnN0IHVuYXNzaWduZWQgPSB0aGlzLmdldFVuYXNzaWduZWRNaXRhKCk7XG4gICAgICBoZWFkbGluZSA9XG4gICAgICAgIHVuYXNzaWduZWQgPiAwXG4gICAgICAgICAgPyBgQmFsYW5jZWQgXHUyMDE0IEFzc2lnbiAke3VuYXNzaWduZWR9IHJlbWFpbmluZyBNaXQnYSB3b3JrZXIke3VuYXNzaWduZWQgPiAxID8gJ3MnIDogJyd9IGJlZm9yZSBhZHZhbmNpbmchYFxuICAgICAgICAgIDogJ0ltcGVyaWFsIEJhbGFuY2UgU3RhYmxlIFx1MjAxNCBBbGwgcHJvdmluY2VzIG1lZXQgZm9vZCAmIHdhcm10aCBuZWVkcyEnO1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICB0b3RhbFN1cHBseSxcbiAgICAgIHRvdGFsRGVtYW5kLFxuICAgICAgdGlsdE5vcm1hbGl6ZWQsXG4gICAgICBzdGF0dXMsXG4gICAgICBoZWFkbGluZSxcbiAgICAgIHRpZXJzOiB0aWVyUHJvamVjdGlvbnMsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlU2Vhc29uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHRoaXMuYWN0aXZlQ29uY2VwdCB8fCB0aGlzLmdsb3NzYXJ5T3BlbikgcmV0dXJuO1xuXG4gICAgLy8gQ2xvc2UgdHV0b3JpYWwgb25jZSB0aGUgcGxheWVyIGFkdmFuY2VzIHRoZWlyIGZpcnN0IHNlYXNvblxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcEluZGV4ID49IDApIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwSW5kZXggPSAtMTtcbiAgICB9XG5cbiAgICBjb25zdCBjZmcgPSB0aGlzLmdldEN1cnJlbnRTZWFzb25Db25maWcoKTtcbiAgICBjb25zdCBwcm9qID0gdGhpcy5jb21wdXRlUHJvamVjdGlvbigpO1xuICAgIGNvbnN0IGRldGFpbHM6IHN0cmluZ1tdID0gW107XG4gICAgbGV0IGFueVNob3J0ZmFsbCA9IGZhbHNlO1xuICAgIGxldCB0b3RhbFNwb2lsZWQgPSAwO1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiBUSUVSX09SREVSKSB7XG4gICAgICBjb25zdCB0aWVyID0gdGhpcy50aWVyc1tpZF07XG4gICAgICBjb25zdCB0cCA9IHByb2oudGllcnNbaWRdO1xuXG4gICAgICAvLyBBcHBseSBwcm9kdWN0aW9uICYgY29uc3VtcHRpb25cbiAgICAgIGNvbnN0IGF2YWlsTWFpemUgPSB0aWVyLnN0b2NrLm1haXplICsgdHAucHJvZHVjZWQubWFpemU7XG4gICAgICBjb25zdCBhdmFpbENodW5vID0gdGllci5zdG9jay5jaHVubyArIHRwLnByb2R1Y2VkLmNodW5vO1xuICAgICAgY29uc3QgYXZhaWxXb29sID0gdGllci5zdG9jay53b29sICsgdHAucHJvZHVjZWQud29vbDtcblxuICAgICAgY29uc3QgbWFpemVFYXRlbiA9IE1hdGgubWluKGF2YWlsTWFpemUsIHRwLmZvb2REZW1hbmQpO1xuICAgICAgY29uc3QgY2h1bm9FYXRlbiA9IE1hdGgubWluKGF2YWlsQ2h1bm8sIHRwLmZvb2REZW1hbmQgLSBtYWl6ZUVhdGVuKTtcbiAgICAgIGNvbnN0IHdvb2xVc2VkID0gTWF0aC5taW4oYXZhaWxXb29sLCB0cC53YXJtdGhEZW1hbmQpO1xuXG4gICAgICBjb25zdCByZW1haW5pbmdNYWl6ZSA9IGF2YWlsTWFpemUgLSBtYWl6ZUVhdGVuO1xuICAgICAgY29uc3Qgc3BvaWxlZCA9IHRwLnByb2plY3RlZFNwb2lsYWdlO1xuICAgICAgdG90YWxTcG9pbGVkICs9IHNwb2lsZWQ7XG5cbiAgICAgIHRpZXIuc3RvY2subWFpemUgPSBNYXRoLm1heCgwLCByZW1haW5pbmdNYWl6ZSAtIHNwb2lsZWQpO1xuICAgICAgdGllci5zdG9jay5jaHVubyA9IE1hdGgubWF4KDAsIGF2YWlsQ2h1bm8gLSBjaHVub0VhdGVuKTtcbiAgICAgIHRpZXIuc3RvY2sud29vbCA9IE1hdGgubWF4KDAsIGF2YWlsV29vbCAtIHdvb2xVc2VkKTtcbiAgICAgIHRpZXIubGFzdEZvb2RTaG9ydGZhbGwgPSB0cC5mb29kRGVmaWNpdDtcbiAgICAgIHRpZXIubGFzdFdhcm10aFNob3J0ZmFsbCA9IHRwLndhcm10aERlZmljaXQ7XG4gICAgICB0aWVyLmxhc3RTcG9pbGVkTWFpemUgPSBzcG9pbGVkO1xuXG4gICAgICBpZiAodHAuZm9vZERlZmljaXQgPiAwIHx8IHRwLndhcm10aERlZmljaXQgPiAwKSB7XG4gICAgICAgIGFueVNob3J0ZmFsbCA9IHRydWU7XG4gICAgICAgIGNvbnN0IHRvdGFsTWlzcyA9IHRwLmZvb2REZWZpY2l0ICsgdHAud2FybXRoRGVmaWNpdDtcbiAgICAgICAgY29uc3QgcGVuYWx0eSA9XG4gICAgICAgICAgKHRwLnByb2plY3RlZEZvb2RBdmFpbGFibGUgPT09IDAgJiYgdHAuZm9vZERlbWFuZCA+IDApIHx8XG4gICAgICAgICAgKHRwLnByb2plY3RlZFdvb2xBdmFpbGFibGUgPT09IDAgJiYgdHAud2FybXRoRGVtYW5kID4gMClcbiAgICAgICAgICAgID8gMTAwXG4gICAgICAgICAgICA6IHRvdGFsTWlzcyAqIDI2O1xuICAgICAgICB0aWVyLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIHRpZXIuc3RhYmlsaXR5IC0gcGVuYWx0eSk7XG4gICAgICAgIGRldGFpbHMucHVzaChcbiAgICAgICAgICBgJHt0aWVyLm5hbWV9OiBTaG9ydCBieSAke3RwLmZvb2REZWZpY2l0ID4gMCA/IGAke3RwLmZvb2REZWZpY2l0fSBGb29kYCA6ICcnfSR7dHAuZm9vZERlZmljaXQgPiAwICYmIHRwLndhcm10aERlZmljaXQgPiAwID8gJyAmICcgOiAnJ30ke3RwLndhcm10aERlZmljaXQgPiAwID8gYCR7dHAud2FybXRoRGVmaWNpdH0gV29vbGAgOiAnJ30gKFN0YWJpbGl0eSAke3RpZXIuc3RhYmlsaXR5fSUpLmAsXG4gICAgICAgICk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBidWZmZXJCb251cyA9IHRwLmJ1ZmZlclJhdGlvID49IDEuNSA/IDUgOiAwO1xuICAgICAgICB0aWVyLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgdGllci5zdGFiaWxpdHkgKyA4ICsgYnVmZmVyQm9udXMpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0b3RhbFNwb2lsZWQgPiAwKSB7XG4gICAgICBkZXRhaWxzLnB1c2goYCR7dG90YWxTcG9pbGVkfSBNYWl6ZSBzcG9pbGVkIGluIHN0b3JhZ2UgKENodVx1MDBGMW8gaGFkIDAgc3BvaWxhZ2UhKS5gKTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBmYW1pbmUgLyBjb2xsYXBzZVxuICAgIGNvbnN0IGNvbGxhcHNlZFRpZXIgPSBUSUVSX09SREVSLm1hcCgoaWQpID0+IHRoaXMudGllcnNbaWRdKS5maW5kKCh0KSA9PiB0LnN0YWJpbGl0eSA8PSAwKTtcbiAgICBpZiAoY29sbGFwc2VkVGllcikge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgY29uc3QgY2F1c2UgPVxuICAgICAgICBjb2xsYXBzZWRUaWVyLmxhc3RGb29kU2hvcnRmYWxsID4gMFxuICAgICAgICAgID8gJ3JhbiBvdXQgb2YgZm9vZCByZXNlcnZlcyAoTWFpemUgJiBDaHVcdTAwRjFvKSdcbiAgICAgICAgICA6ICdyYW4gb3V0IG9mIExsYW1hIFdvb2wgZHVyaW5nIGNvbGQgbW91bnRhaW4gd2VhdGhlcic7XG4gICAgICB0aGlzLmZhbWluZVJlYXNvbiA9IGAke2NvbGxhcHNlZFRpZXIubmFtZX0gZmVsbCBpbnRvIGNyaXNpcyBpbiBTZWFzb24gJHtjZmcuc2Vhc29ufSAoJHtjZmcubmFtZX0pIGJlY2F1c2UgaXQgJHtjYXVzZX0uIFRpcDogU3RvY2twaWxlIGZyZWV6ZS1kcmllZCBDaHVcdTAwRjFvIGluIFN1bmkgYW5kIG1vdmUgV29vbCB1cGhpbGwgYmVmb3JlIGZyb3N0cyFgO1xuICAgICAgdGhpcy5sYXN0U3VtbWFyeSA9IHtcbiAgICAgICAgc2Vhc29uOiBjZmcuc2Vhc29uLFxuICAgICAgICBoZWFkbGluZTogYEZhbWluZSBpbiAke2NvbGxhcHNlZFRpZXIubmFtZX1gLFxuICAgICAgICBkZXRhaWxzLFxuICAgICAgICBoYWRTaG9ydGZhbGw6IHRydWUsXG4gICAgICB9O1xuICAgICAgdGhpcy5lbWl0KCdnYW1lb3ZlcicsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBTY29yZSBhd2FyZCBmb3Igc3Vydml2aW5nIHRoZSBzZWFzb25cbiAgICBjb25zdCBhdmdTdGFiaWxpdHkgPSBNYXRoLnJvdW5kKFxuICAgICAgVElFUl9PUkRFUi5yZWR1Y2UoKHN1bSwgaWQpID0+IHN1bSArIHRoaXMudGllcnNbaWRdLnN0YWJpbGl0eSwgMCkgLyBUSUVSX09SREVSLmxlbmd0aCxcbiAgICApO1xuICAgIGNvbnN0IHRvdGFsUmVzZXJ2ZXMgPSBUSUVSX09SREVSLnJlZHVjZShcbiAgICAgIChzdW0sIGlkKSA9PiBzdW0gKyB0aGlzLnRpZXJzW2lkXS5zdG9jay5tYWl6ZSArIHRoaXMudGllcnNbaWRdLnN0b2NrLmNodW5vICsgdGhpcy50aWVyc1tpZF0uc3RvY2sud29vbCxcbiAgICAgIDAsXG4gICAgKTtcbiAgICBpZiAoIWFueVNob3J0ZmFsbCkge1xuICAgICAgdGhpcy56ZXJvU2hvcnRmYWxsU2Vhc29ucyArPSAxO1xuICAgICAgdGhpcy5zY29yZSArPSAxMjAgKyBNYXRoLnJvdW5kKGF2Z1N0YWJpbGl0eSAqIDAuNSkgKyBNYXRoLm1pbig0MCwgdG90YWxSZXNlcnZlcyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2NvcmUgKz0gNDU7XG4gICAgfVxuXG4gICAgY29uc3Qgc3VtbWFyeTogU2Vhc29uU3VtbWFyeSA9IHtcbiAgICAgIHNlYXNvbjogY2ZnLnNlYXNvbixcbiAgICAgIGhlYWRsaW5lOiBhbnlTaG9ydGZhbGxcbiAgICAgICAgPyBgU2Vhc29uICR7Y2ZnLnNlYXNvbn0gRW5kdXJlZCAoV2l0aCBTaG9ydGZhbGxzKWBcbiAgICAgICAgOiBgU2Vhc29uICR7Y2ZnLnNlYXNvbn0gQmFsYW5jZWQhICgrJHsxMjAgKyBNYXRoLnJvdW5kKGF2Z1N0YWJpbGl0eSAqIDAuNSl9IHB0cylgLFxuICAgICAgZGV0YWlsczogZGV0YWlscy5sZW5ndGggPiAwID8gZGV0YWlscyA6IFsnQWxsIHRocmVlIGVjb2xvZ2ljYWwgdGllcnMgbWV0IGZvb2QgYW5kIHdhcm10aCBkZW1hbmRzIHNtb290aGx5ISddLFxuICAgICAgaGFkU2hvcnRmYWxsOiBhbnlTaG9ydGZhbGwsXG4gICAgfTtcbiAgICB0aGlzLmxhc3RTdW1tYXJ5ID0gc3VtbWFyeTtcbiAgICB0aGlzLmVtaXQoJ3NlYXNvblJlc29sdmVkJywgc3VtbWFyeSk7XG5cbiAgICAvLyBDaGVjayB2aWN0b3J5IChjb21wbGV0ZWQgU2Vhc29uIDEwKVxuICAgIGlmICh0aGlzLnNlYXNvbkluZGV4ICsgMSA+PSBNQVhfU0VBU09OUykge1xuICAgICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICB0aGlzLnNjb3JlICs9IGF2Z1N0YWJpbGl0eSAqIDUgKyB0aGlzLnplcm9TaG9ydGZhbGxTZWFzb25zICogNTA7XG4gICAgICB0aGlzLmVtaXQoJ3ZpY3RvcnknLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSB0byBuZXh0IHNlYXNvblxuICAgIHRoaXMuc2Vhc29uSW5kZXggKz0gMTtcbiAgICBjb25zdCBuZXh0Q2ZnID0gdGhpcy5nZXRDdXJyZW50U2Vhc29uQ29uZmlnKCk7XG5cbiAgICAvLyBUcmlnZ2VyIGVkdWNhdGlvbmFsIGNvbmNlcHQgcG9wdXAgaWYgbmV3IHN5c3RlbSB1bmxvY2tlZFxuICAgIGlmIChuZXh0Q2ZnLnVubG9ja0NvbmNlcHRJZCAmJiAhdGhpcy5zZWVuQ29uY2VwdHMuaGFzKG5leHRDZmcudW5sb2NrQ29uY2VwdElkKSkge1xuICAgICAgY29uc3QgcG9wdXAgPSBDT05DRVBUX1BPUFVQU1tuZXh0Q2ZnLnVubG9ja0NvbmNlcHRJZF07XG4gICAgICBpZiAocG9wdXApIHtcbiAgICAgICAgdGhpcy5zZWVuQ29uY2VwdHMuYWRkKG5leHRDZmcudW5sb2NrQ29uY2VwdElkKTtcbiAgICAgICAgdGhpcy5hY3RpdmVDb25jZXB0ID0gcG9wdXA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRW1pdCB3ZWF0aGVyIGFsZXJ0IG9uIGNyaXNpcyBzZWFzb25zXG4gICAgaWYgKG5leHRDZmcud2VhdGhlciA9PT0gJ2Ryb3VnaHQnIHx8IG5leHRDZmcud2VhdGhlciA9PT0gJ2Zyb3N0JyB8fCBuZXh0Q2ZnLndlYXRoZXIgPT09ICdzZXZlcmVfZWxuaW5vJykge1xuICAgICAgdGhpcy5lbWl0KCdhbGVydCcsIGAke25leHRDZmcubmFtZX06ICR7bmV4dENmZy53ZWF0aGVyTGFiZWx9YCk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UmFuaygpOiBzdHJpbmcge1xuICAgIGNvbnN0IGF2Z1N0YWJpbGl0eSA9XG4gICAgICBUSUVSX09SREVSLnJlZHVjZSgoc3VtLCBpZCkgPT4gc3VtICsgdGhpcy50aWVyc1tpZF0uc3RhYmlsaXR5LCAwKSAvIFRJRVJfT1JERVIubGVuZ3RoO1xuICAgIGlmICh0aGlzLnplcm9TaG9ydGZhbGxTZWFzb25zID49IDkgJiYgYXZnU3RhYmlsaXR5ID49IDkwKSByZXR1cm4gJ1MgXHUwMEI3IEdyYW5kIEtoaXB1a2FtYXl1cSc7XG4gICAgaWYgKHRoaXMuemVyb1Nob3J0ZmFsbFNlYXNvbnMgPj0gNyAmJiBhdmdTdGFiaWxpdHkgPj0gNzUpIHJldHVybiAnQSBcdTAwQjcgUm95YWwgU3Rld2FyZCc7XG4gICAgaWYgKHRoaXMuemVyb1Nob3J0ZmFsbFNlYXNvbnMgPj0gNSkgcmV0dXJuICdCIFx1MDBCNyBUZXJyYWNlIEtlZXBlcic7XG4gICAgcmV0dXJuICdDIFx1MDBCNyBBcHByZW50aWNlIENvdW50ZXInO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBjZmcgPSB0aGlzLmdldEN1cnJlbnRTZWFzb25Db25maWcoKTtcbiAgICBjb25zdCBwcm9qZWN0aW9uID0gdGhpcy5jb21wdXRlUHJvamVjdGlvbigpO1xuICAgIGNvbnN0IGltcGVyaWFsU3RhYmlsaXR5ID0gTWF0aC5yb3VuZChcbiAgICAgIFRJRVJfT1JERVIucmVkdWNlKChzdW0sIGlkKSA9PiBzdW0gKyB0aGlzLnRpZXJzW2lkXS5zdGFiaWxpdHksIDApIC8gVElFUl9PUkRFUi5sZW5ndGgsXG4gICAgKTtcbiAgICBjb25zdCBhbGl2ZVRpZXJzID0gVElFUl9PUkRFUi5maWx0ZXIoKGlkKSA9PiB0aGlzLnRpZXJzW2lkXS5zdGFiaWxpdHkgPiAwKS5sZW5ndGg7XG5cbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNlYXNvbjogY2ZnLnNlYXNvbixcbiAgICAgIG1heFNlYXNvbnM6IE1BWF9TRUFTT05TLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBsaXZlczogYWxpdmVUaWVycyxcbiAgICAgIHRvdGFsTWl0YTogY2ZnLnRvdGFsTWl0YSxcbiAgICAgIHVuYXNzaWduZWRNaXRhOiB0aGlzLmdldFVuYXNzaWduZWRNaXRhKCksXG4gICAgICB3ZWF0aGVyOiBjZmcud2VhdGhlcixcbiAgICAgIHdlYXRoZXJMYWJlbDogY2ZnLndlYXRoZXJMYWJlbCxcbiAgICAgIGZvcmVjYXN0VW5sb2NrZWQ6IGNmZy5zZWFzb24gPj0gNCxcbiAgICAgIGJ1ZmZlclVubG9ja2VkOiBjZmcuc2Vhc29uID49IDIsXG4gICAgICBzcG9pbGFnZUFjdGl2ZTogY2ZnLnNlYXNvbiA+PSAzLFxuICAgICAgaW1wZXJpYWxTdGFiaWxpdHksXG4gICAgICB6ZXJvU2hvcnRmYWxsU2Vhc29uczogdGhpcy56ZXJvU2hvcnRmYWxsU2Vhc29ucyxcbiAgICAgIHRpZXJzOiB7XG4gICAgICAgIHB1bmE6IHsgLi4udGhpcy50aWVycy5wdW5hLCBzdG9jazogeyAuLi50aGlzLnRpZXJzLnB1bmEuc3RvY2sgfSB9LFxuICAgICAgICBzdW5pOiB7IC4uLnRoaXMudGllcnMuc3VuaSwgc3RvY2s6IHsgLi4udGhpcy50aWVycy5zdW5pLnN0b2NrIH0gfSxcbiAgICAgICAgcXVlY2h1YTogeyAuLi50aGlzLnRpZXJzLnF1ZWNodWEsIHN0b2NrOiB7IC4uLnRoaXMudGllcnMucXVlY2h1YS5zdG9jayB9IH0sXG4gICAgICB9LFxuICAgICAgcHJvamVjdGlvbixcbiAgICAgIGFjdGl2ZUNvbmNlcHQ6IHRoaXMuYWN0aXZlQ29uY2VwdCxcbiAgICAgIHR1dG9yaWFsU3RlcEluZGV4OiB0aGlzLnR1dG9yaWFsU3RlcEluZGV4LFxuICAgICAgZ2xvc3NhcnlPcGVuOiB0aGlzLmdsb3NzYXJ5T3BlbixcbiAgICAgIGZhbWluZVJlYXNvbjogdGhpcy5mYW1pbmVSZWFzb24sXG4gICAgICBsYXN0U3VtbWFyeTogdGhpcy5sYXN0U3VtbWFyeSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICByb2xlOiAnSW1wZXJpYWwgS2hpcHVrYW1heXVxJyxcbiAgICAgICAgcmFuazogdGhpcy5nZXRSYW5rKCksXG4gICAgICAgIHNlYXNvbnNTdXJ2aXZlZDogdGhpcy5zY3JlZW4gPT09ICd2aWN0b3J5JyA/IE1BWF9TRUFTT05TIDogTWF0aC5tYXgoMCwgY2ZnLnNlYXNvbiAtIDEpLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0Q2hhbmdlKCk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4uL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgeyBHTE9TU0FSWV9FTlRSSUVTLCBUVVRPUklBTF9TVEVQUyB9IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uJztcbmltcG9ydCB7IFRJRVJfT1JERVIgfSBmcm9tICcuLi9kYXRhL3NlYXNvbnMnO1xuaW1wb3J0IHsgQW5kZWFuU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IEdhbWVTdGF0ZVNuYXBzaG90LCBSZXNvdXJjZVR5cGUsIFNlYXNvblN1bW1hcnksIFRpZXJJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgUkVTT1VSQ0VfTUVUQTogUmVjb3JkPFJlc291cmNlVHlwZSwgeyBsYWJlbDogc3RyaW5nOyBpY29uOiBzdHJpbmcgfT4gPSB7XG4gIG1haXplOiB7IGxhYmVsOiAnTWFpemUnLCBpY29uOiAnYXNzZXRzL3Nwcml0ZXMvbWFpemVfaWNvbi5wbmcnIH0sXG4gIGNodW5vOiB7IGxhYmVsOiAnQ2h1XHUwMEYxbycsIGljb246ICdhc3NldHMvc3ByaXRlcy9jaHVub19pY29uLnBuZycgfSxcbiAgd29vbDogeyBsYWJlbDogJ1dvb2wnLCBpY29uOiAnYXNzZXRzL3Nwcml0ZXMvd29vbF9pY29uLnBuZycgfSxcbn07XG5cbmV4cG9ydCBjbGFzcyBEYXNoYm9hcmRVSSB7XG4gIHByaXZhdGUgcm9vdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc2ltOiBBbmRlYW5TaW11bGF0aW9uO1xuICBwcml2YXRlIHNvdW5kOiBTb3VuZE1hbmFnZXI7XG4gIHByaXZhdGUgdG9hc3RFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdG9hc3RUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaHVkV3JhcDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgb3ZlcmxheVdyYXA6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHR1dG9yaWFsRWw6IEhUTUxFbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKHJvb3Q6IEhUTUxFbGVtZW50LCBzaW06IEFuZGVhblNpbXVsYXRpb24sIHNvdW5kOiBTb3VuZE1hbmFnZXIpIHtcbiAgICB0aGlzLnJvb3QgPSByb290O1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSAnJztcblxuICAgIHRoaXMuaHVkV3JhcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHRoaXMuaHVkV3JhcC5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICAgIHRoaXMuaHVkV3JhcC5zdHlsZS5mbGV4RGlyZWN0aW9uID0gJ2NvbHVtbic7XG4gICAgdGhpcy5odWRXcmFwLnN0eWxlLmZsZXggPSAnMSc7XG4gICAgdGhpcy5odWRXcmFwLnN0eWxlLm1pbkhlaWdodCA9ICcwJztcbiAgICB0aGlzLnJvb3QuYXBwZW5kQ2hpbGQodGhpcy5odWRXcmFwKTtcblxuICAgIHRoaXMudHV0b3JpYWxFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHRoaXMudHV0b3JpYWxFbC5jbGFzc05hbWUgPSAndHV0b3JpYWwtY29hY2ggaGlkZGVuJztcbiAgICB0aGlzLnJvb3QuYXBwZW5kQ2hpbGQodGhpcy50dXRvcmlhbEVsKTtcblxuICAgIHRoaXMudG9hc3RFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHRoaXMudG9hc3RFbC5jbGFzc05hbWUgPSAnc2Vhc29uLXRvYXN0JztcbiAgICB0aGlzLnJvb3QuYXBwZW5kQ2hpbGQodGhpcy50b2FzdEVsKTtcblxuICAgIHRoaXMub3ZlcmxheVdyYXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0aGlzLm92ZXJsYXlXcmFwLmNsYXNzTmFtZSA9ICdvdmVybGF5LWJhY2tkcm9wIGhpZGRlbic7XG4gICAgdGhpcy5yb290LmFwcGVuZENoaWxkKHRoaXMub3ZlcmxheVdyYXApO1xuXG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG5cbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKHNuYXApID0+IHRoaXMucmVuZGVyKHNuYXApKTtcbiAgICB0aGlzLnNpbS5vbignc2Vhc29uUmVzb2x2ZWQnLCAoc3VtbWFyeSkgPT4gdGhpcy5zaG93VG9hc3Qoc3VtbWFyeSkpO1xuICAgIHRoaXMuc2ltLm9uKCdhbGVydCcsICgpID0+IHRoaXMuc291bmQucGxheUFsZXJ0KCkpO1xuICAgIHRoaXMuc2ltLm9uKCd2aWN0b3J5JywgKCkgPT4gdGhpcy5zb3VuZC5wbGF5VmljdG9yeSgpKTtcbiAgICB0aGlzLnNpbS5vbignZ2FtZW92ZXInLCAoKSA9PiB0aGlzLnNvdW5kLnBsYXlGYW1pbmUoKSk7XG5cbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnJvb3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXYpID0+IHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IChldi50YXJnZXQgYXMgSFRNTEVsZW1lbnQgfCBudWxsKT8uY2xvc2VzdCgnW2RhdGEtYWN0aW9uXScpIGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmICghdGFyZ2V0KSByZXR1cm47XG5cbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcblxuICAgICAgY29uc3QgYWN0aW9uID0gdGFyZ2V0LmRhdGFzZXQuYWN0aW9uO1xuICAgICAgaWYgKGFjdGlvbiA9PT0gJ3N0YXJ0LXR1dG9yaWFsJykge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlLbm90Q2hpbWUoKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKHRydWUpO1xuICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdzdGFydC1kaXJlY3QnKSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheUtub3RDaGltZSgpO1xuICAgICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdtaXRhJykge1xuICAgICAgICBjb25zdCB0aWVyID0gdGFyZ2V0LmRhdGFzZXQudGllciBhcyBUaWVySWQ7XG4gICAgICAgIGNvbnN0IGRlbHRhID0gTnVtYmVyKHRhcmdldC5kYXRhc2V0LmRlbHRhKTtcbiAgICAgICAgaWYgKHRoaXMuc2ltLmFkanVzdE1pdGEodGllciwgZGVsdGEpKSB7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5S25vdENoaW1lKCk7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5U2NhbGVTZXR0bGUoKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICd0cmFuc2ZlcicpIHtcbiAgICAgICAgY29uc3QgZnJvbSA9IHRhcmdldC5kYXRhc2V0LmZyb20gYXMgVGllcklkO1xuICAgICAgICBjb25zdCB0byA9IHRhcmdldC5kYXRhc2V0LnRvIGFzIFRpZXJJZDtcbiAgICAgICAgY29uc3QgcmVzb3VyY2UgPSB0YXJnZXQuZGF0YXNldC5yZXNvdXJjZSBhcyBSZXNvdXJjZVR5cGU7XG4gICAgICAgIGlmICh0aGlzLnNpbS50cmFuc2ZlclJlc291cmNlKGZyb20sIHRvLCByZXNvdXJjZSwgMSkpIHtcbiAgICAgICAgICB0aGlzLnNvdW5kLnBsYXlUcmFuc2ZlcigpO1xuICAgICAgICAgIHRoaXMuc291bmQucGxheVNjYWxlU2V0dGxlKCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAnYWR2YW5jZS1zZWFzb24nKSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheVNlYXNvblR1cm4oKTtcbiAgICAgICAgdGhpcy5zaW0uYWR2YW5jZVNlYXNvbigpO1xuICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICd0b2dnbGUtbXV0ZScpIHtcbiAgICAgICAgdGhpcy5zb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMuc291bmQucGxheUNsaWNrKCk7XG4gICAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdvcGVuLWdsb3NzYXJ5Jykge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgICB0aGlzLnNpbS5zZXRHbG9zc2FyeU9wZW4odHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ2Nsb3NlLWdsb3NzYXJ5Jykge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgICB0aGlzLnNpbS5zZXRHbG9zc2FyeU9wZW4oZmFsc2UpO1xuICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdkaXNtaXNzLWNvbmNlcHQnKSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheUtub3RDaGltZSgpO1xuICAgICAgICB0aGlzLnNpbS5kaXNtaXNzQ29uY2VwdCgpO1xuICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICd0dXRvcmlhbC1uZXh0Jykge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgICB0aGlzLnNpbS5uZXh0VHV0b3JpYWxTdGVwKCk7XG4gICAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ3R1dG9yaWFsLXNraXAnKSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheUNsaWNrKCk7XG4gICAgICAgIHRoaXMuc2ltLnNraXBUdXRvcmlhbCgpO1xuICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdwbGF5LWFnYWluJykge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlLbm90Q2hpbWUoKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KHN1bW1hcnk6IFNlYXNvblN1bW1hcnkpOiB2b2lkIHtcbiAgICBjb25zdCBjb2xvciA9IHN1bW1hcnkuaGFkU2hvcnRmYWxsID8gJyNmZmI4YjMnIDogJyM5ZmYwYmEnO1xuICAgIHRoaXMudG9hc3RFbC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IHN0eWxlPVwiZm9udC1mYW1pbHk6IHZhcigtLWZvbnQtZGlzcGxheSk7IGZvbnQtc2l6ZTogMTVweDsgY29sb3I6ICR7Y29sb3J9OyBtYXJnaW4tYm90dG9tOiAzcHg7XCI+XG4gICAgICAgICR7c3VtbWFyeS5oZWFkbGluZX1cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdj4ke3N1bW1hcnkuZGV0YWlscy5qb2luKCc8YnIvPicpfTwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfSwgMzYwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMucmVuZGVySHVkKHNuYXApO1xuICAgIHRoaXMucmVuZGVyVHV0b3JpYWwoc25hcCk7XG4gICAgdGhpcy5yZW5kZXJPdmVybGF5cyhzbmFwKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySHVkKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLmh1ZFdyYXAuaW5uZXJIVE1MID0gJyc7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgY2ZnID0gdGhpcy5zaW0uZ2V0Q3VycmVudFNlYXNvbkNvbmZpZygpO1xuICAgIGNvbnN0IGlzTXV0ZWQgPSB0aGlzLnNvdW5kLmlzTXV0ZWQoKTtcbiAgICBjb25zdCB3ZWF0aGVyQ2xzID1cbiAgICAgIHNuYXAud2VhdGhlciA9PT0gJ2Ryb3VnaHQnIHx8IHNuYXAud2VhdGhlciA9PT0gJ3NldmVyZV9lbG5pbm8nXG4gICAgICAgID8gJ2Ryb3VnaHQnXG4gICAgICAgIDogc25hcC53ZWF0aGVyID09PSAnZnJvc3QnXG4gICAgICAgICAgPyAnZnJvc3QnXG4gICAgICAgICAgOiAnJztcblxuICAgIGNvbnN0IG1pdGFLbm90c0h0bWwgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiBzbmFwLnRvdGFsTWl0YSB9LCAoXywgaWR4KSA9PiB7XG4gICAgICBjb25zdCBmaWxsZWQgPSBpZHggPCBzbmFwLnVuYXNzaWduZWRNaXRhO1xuICAgICAgcmV0dXJuIGA8c3BhbiBjbGFzcz1cImtoaXB1LWtub3QgJHtmaWxsZWQgPyAnJyA6ICdlbXB0eSd9XCIgdGl0bGU9XCIke2ZpbGxlZCA/ICdBdmFpbGFibGUgTWl0XFwnYSBXb3JrZXInIDogJ0Fzc2lnbmVkJ31cIj48L3NwYW4+YDtcbiAgICB9KS5qb2luKCcnKTtcblxuICAgIGNvbnN0IHR1dFN0ZXAgPSBzbmFwLnR1dG9yaWFsU3RlcEluZGV4ID49IDAgPyBUVVRPUklBTF9TVEVQU1tzbmFwLnR1dG9yaWFsU3RlcEluZGV4XSA6IG51bGw7XG4gICAgY29uc3QgZm9jdXNNaXRhID0gdHV0U3RlcD8uZm9jdXNUYXJnZXQgPT09ICdtaXRhJztcbiAgICBjb25zdCBmb2N1c0RlcG90cyA9IHR1dFN0ZXA/LmZvY3VzVGFyZ2V0ID09PSAnZGVwb3RzJztcbiAgICBjb25zdCBmb2N1c0FkdmFuY2UgPSB0dXRTdGVwPy5mb2N1c1RhcmdldCA9PT0gJ2FkdmFuY2UnO1xuXG4gICAgY29uc3QgZm9yZWNhc3RIdG1sID0gc25hcC5mb3JlY2FzdFVubG9ja2VkXG4gICAgICA/IGA8ZGl2IGNsYXNzPVwiZm9yZWNhc3Qtc3RyaXAgaW50ZXJhY3RpdmUgJHtjZmcuZm9yZWNhc3REYW5nZXIgPyAnZGFuZ2VyJyA6ICcnfVwiPlxuICAgICAgICAgIDxzcGFuPjxzdHJvbmc+Rm9yZWNhc3Q6PC9zdHJvbmc+ICR7Y2ZnLmZvcmVjYXN0VGV4dH08L3NwYW4+XG4gICAgICAgIDwvZGl2PmBcbiAgICAgIDogJyc7XG5cbiAgICBjb25zdCB0aWVyQ2FyZHNIdG1sID0gVElFUl9PUkRFUi5tYXAoKGlkKSA9PiB7XG4gICAgICBjb25zdCB0aWVyID0gc25hcC50aWVyc1tpZF07XG4gICAgICBjb25zdCB0cCA9IHNuYXAucHJvamVjdGlvbi50aWVyc1tpZF07XG4gICAgICBjb25zdCBzdGFiQ29sb3IgPVxuICAgICAgICB0aWVyLnN0YWJpbGl0eSA+PSA3MCA/ICcjNGNhZjczJyA6IHRpZXIuc3RhYmlsaXR5ID49IDQwID8gJyNlOGE0M2EnIDogJyNlODUwNDYnO1xuXG4gICAgICBjb25zdCBwcm9kTGFiZWwgPVxuICAgICAgICBpZCA9PT0gJ3F1ZWNodWEnXG4gICAgICAgICAgPyBgKyR7TWF0aC5mbG9vcig1ICogY2ZnLm1haXplSGFydmVzdE11bHRpcGxpZXIpfSBNYWl6ZSAvIHdvcmtlcmBcbiAgICAgICAgICA6IGlkID09PSAnc3VuaSdcbiAgICAgICAgICAgID8gJysyIENodVx1MDBGMW8sICsxIE1haXplLCArMSBXb29sIC8gd29ya2VyJ1xuICAgICAgICAgICAgOiBgKyR7MyArIGNmZy5jaHVub0hhcnZlc3RCb251c30gQ2h1XHUwMEYxbywgKzMgV29vbCAvIHdvcmtlcmA7XG5cbiAgICAgIGNvbnN0IGJpbnNIdG1sID0gKFsnbWFpemUnLCAnY2h1bm8nLCAnd29vbCddIGFzIFJlc291cmNlVHlwZVtdKVxuICAgICAgICAubWFwKChyZXMpID0+IHtcbiAgICAgICAgICBjb25zdCBtZXRhID0gUkVTT1VSQ0VfTUVUQVtyZXNdO1xuICAgICAgICAgIGNvbnN0IGNvdW50ID0gdGllci5zdG9ja1tyZXNdO1xuICAgICAgICAgIGNvbnN0IG5ldCA9IHJlcyA9PT0gJ21haXplJyA/IHRwLm5ldE1haXplIDogcmVzID09PSAnY2h1bm8nID8gdHAubmV0Q2h1bm8gOiB0cC5uZXRXb29sO1xuICAgICAgICAgIGNvbnN0IGRlbHRhQ2xzID0gbmV0ID4gMCA/ICdwb3MnIDogbmV0IDwgMCA/ICduZWcnIDogJ25ldSc7XG4gICAgICAgICAgY29uc3QgZGVsdGFUeHQgPSBuZXQgPiAwID8gYCske25ldH1gIDogYCR7bmV0fWA7XG5cbiAgICAgICAgICBjb25zdCBpc1Nob3J0ID1cbiAgICAgICAgICAgIChyZXMgPT09ICd3b29sJyAmJiB0cC53YXJtdGhEZWZpY2l0ID4gMCkgfHxcbiAgICAgICAgICAgICgocmVzID09PSAnbWFpemUnIHx8IHJlcyA9PT0gJ2NodW5vJykgJiYgdHAuZm9vZERlZmljaXQgPiAwKTtcblxuICAgICAgICAgIGNvbnN0IHVwVGFyZ2V0OiBUaWVySWQgfCBudWxsID0gaWQgPT09ICdxdWVjaHVhJyA/ICdzdW5pJyA6IGlkID09PSAnc3VuaScgPyAncHVuYScgOiBudWxsO1xuICAgICAgICAgIGNvbnN0IGRvd25UYXJnZXQ6IFRpZXJJZCB8IG51bGwgPSBpZCA9PT0gJ3B1bmEnID8gJ3N1bmknIDogaWQgPT09ICdzdW5pJyA/ICdxdWVjaHVhJyA6IG51bGw7XG5cbiAgICAgICAgICBjb25zdCB4ZmVyQnV0dG9ucyA9IFtcbiAgICAgICAgICAgIHVwVGFyZ2V0XG4gICAgICAgICAgICAgID8gYDxidXR0b24gY2xhc3M9XCJ4ZmVyLWJ0blwiIGRhdGEtYWN0aW9uPVwidHJhbnNmZXJcIiBkYXRhLWZyb209XCIke2lkfVwiIGRhdGEtdG89XCIke3VwVGFyZ2V0fVwiIGRhdGEtcmVzb3VyY2U9XCIke3Jlc31cIiAke2NvdW50IDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9IHRpdGxlPVwiU2VuZCAxICR7bWV0YS5sYWJlbH0gdXAgdG8gJHt1cFRhcmdldC50b1VwcGVyQ2FzZSgpfVwiPlx1MjE5MTwvYnV0dG9uPmBcbiAgICAgICAgICAgICAgOiAnJyxcbiAgICAgICAgICAgIGRvd25UYXJnZXRcbiAgICAgICAgICAgICAgPyBgPGJ1dHRvbiBjbGFzcz1cInhmZXItYnRuXCIgZGF0YS1hY3Rpb249XCJ0cmFuc2ZlclwiIGRhdGEtZnJvbT1cIiR7aWR9XCIgZGF0YS10bz1cIiR7ZG93blRhcmdldH1cIiBkYXRhLXJlc291cmNlPVwiJHtyZXN9XCIgJHtjb3VudCA8PSAwID8gJ2Rpc2FibGVkJyA6ICcnfSB0aXRsZT1cIlNlbmQgMSAke21ldGEubGFiZWx9IGRvd24gdG8gJHtkb3duVGFyZ2V0LnRvVXBwZXJDYXNlKCl9XCI+XHUyMTkzPC9idXR0b24+YFxuICAgICAgICAgICAgICA6ICcnLFxuICAgICAgICAgIF0uam9pbignJyk7XG5cbiAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRlcG90LWJpbiAke2lzU2hvcnQgPyAnc2hvcnRhZ2UnIDogJyd9XCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJiaW4tdG9wXCI+XG4gICAgICAgICAgICAgICAgPGltZyBjbGFzcz1cImJpbi1pY29uXCIgc3JjPVwiJHttZXRhLmljb259XCIgYWx0PVwiJHttZXRhLmxhYmVsfVwiIC8+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJiaW4tY291bnRcIj4ke2NvdW50fTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJiaW4tbmFtZVwiPiR7bWV0YS5sYWJlbH08L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJpbi1kZWx0YSAke2RlbHRhQ2xzfVwiPk5ldCAke2RlbHRhVHh0fTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYmluLXRyYW5zZmVyc1wiPiR7eGZlckJ1dHRvbnN9PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICBgO1xuICAgICAgICB9KVxuICAgICAgICAuam9pbignJyk7XG5cbiAgICAgIGNvbnN0IGJ1ZmZlckNscyA9IHRwLmJ1ZmZlclJhdGlvID49IDEuNSA/ICcnIDogdHAuYnVmZmVyUmF0aW8gPj0gMS4wID8gJ2xvdycgOiAnY3JpdCc7XG4gICAgICBjb25zdCBidWZmZXJCYWRnZSA9IHNuYXAuYnVmZmVyVW5sb2NrZWRcbiAgICAgICAgPyBgPHNwYW4gY2xhc3M9XCJidWZmZXItdGFnICR7YnVmZmVyQ2xzfVwiPkJ1ZmZlciAke3RwLmJ1ZmZlclJhdGlvLnRvRml4ZWQoMSl9XHUwMEQ3PC9zcGFuPmBcbiAgICAgICAgOiAnJztcblxuICAgICAgY29uc3Qgc3BvaWxOb3RlID1cbiAgICAgICAgc25hcC5zcG9pbGFnZUFjdGl2ZSAmJiB0cC5wcm9qZWN0ZWRTcG9pbGFnZSA+IDBcbiAgICAgICAgICA/IGA8c3BhbiBzdHlsZT1cImNvbG9yOiNmZmJhOGM7XCI+XHUyMjEyJHt0cC5wcm9qZWN0ZWRTcG9pbGFnZX0gc3BvaWw8L3NwYW4+YFxuICAgICAgICAgIDogJyc7XG5cbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwidGllci1jYXJkIHRpZXItJHtpZH0gaW50ZXJhY3RpdmUgJHt0cC5pc0RlZmljaXQgPyAnZGVmaWNpdCcgOiAnJ30gJHtmb2N1c01pdGEgfHwgZm9jdXNEZXBvdHMgPyAndHV0b3JpYWwtZm9jdXMnIDogJyd9XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpZXItaGVhZGVyXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGllci10aXRsZS13cmFwXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aWVyLW5hbWVcIj4ke3RpZXIubmFtZX08L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRpZXItc3ViXCI+JHt0aWVyLnF1ZWNodWFOYW1lfTwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhYmlsaXR5LXBpbGxcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGFiaWxpdHktdGV4dFwiIHN0eWxlPVwiY29sb3I6JHtzdGFiQ29sb3J9O1wiPlN0YWJpbGl0eSAke3RpZXIuc3RhYmlsaXR5fSU8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGFiaWxpdHktYmFyXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN0YWJpbGl0eS1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3RpZXIuc3RhYmlsaXR5fSU7IGJhY2tncm91bmQ6JHtzdGFiQ29sb3J9O1wiPjwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1pdGEtcm93XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWl0YS1sYWJlbFwiPlxuICAgICAgICAgICAgICA8c3Ryb25nPk1pdCdhIExhYm9yOjwvc3Ryb25nPiAke3Byb2RMYWJlbH1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN0ZXBwZXJcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInN0ZXAtYnRuXCIgZGF0YS1hY3Rpb249XCJtaXRhXCIgZGF0YS10aWVyPVwiJHtpZH1cIiBkYXRhLWRlbHRhPVwiLTFcIiAke3RpZXIubWl0YUFzc2lnbmVkIDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9IGFyaWEtbGFiZWw9XCJSZW1vdmUgTWl0J2EgZnJvbSAke3RpZXIubmFtZX1cIj5cdTIyMTI8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGVwLXZhbFwiPiR7dGllci5taXRhQXNzaWduZWR9PC9zcGFuPlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic3RlcC1idG5cIiBkYXRhLWFjdGlvbj1cIm1pdGFcIiBkYXRhLXRpZXI9XCIke2lkfVwiIGRhdGEtZGVsdGE9XCIxXCIgJHtzbmFwLnVuYXNzaWduZWRNaXRhIDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9IGFyaWEtbGFiZWw9XCJBZGQgTWl0J2EgdG8gJHt0aWVyLm5hbWV9XCI+KzwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYmlucy1ncmlkXCI+JHtiaW5zSHRtbH08L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aWVyLWZvb3RlclwiPlxuICAgICAgICAgICAgPHNwYW4+TmVlZDogPHN0cm9uZz4ke3RwLmZvb2REZW1hbmR9IEZvb2Q8L3N0cm9uZz4gXHUwMEI3IDxzdHJvbmc+JHt0cC53YXJtdGhEZW1hbmR9IFdvb2w8L3N0cm9uZz48L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj4ke3Nwb2lsTm90ZX0gJHtidWZmZXJCYWRnZX08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIGA7XG4gICAgfSkuam9pbignJyk7XG5cbiAgICBjb25zdCBoaW50VGV4dCA9XG4gICAgICBzbmFwLnByb2plY3Rpb24uc3RhdHVzICE9PSAnb2snXG4gICAgICAgID8gYDxzdHJvbmc+QWN0aW9uIE5lZWRlZDo8L3N0cm9uZz4gTW92ZSBzdXBwbGllcyB3aXRoIFx1MjE5MS9cdTIxOTMgb3Igc2hpZnQgTWl0J2Egd29ya2VycyB0byBmaXggcmVkIHNob3J0YWdlcy5gXG4gICAgICAgIDogc25hcC51bmFzc2lnbmVkTWl0YSA+IDBcbiAgICAgICAgICA/IGA8c3Ryb25nPlRpcDo8L3N0cm9uZz4gWW91IHN0aWxsIGhhdmUgJHtzbmFwLnVuYXNzaWduZWRNaXRhfSB1bmFzc2lnbmVkIE1pdCdhIHdvcmtlciR7c25hcC51bmFzc2lnbmVkTWl0YSA+IDEgPyAncycgOiAnJ30hYFxuICAgICAgICAgIDogYDxzdHJvbmc+UmVhZHk6PC9zdHJvbmc+IEFsbCBwcm92aW5jZXMgYmFsYW5jZWQuIEFkdmFuY2UgdG8gdGllIFNlYXNvbiAke3NuYXAuc2Vhc29ufSdzIGtub3Qgb24geW91ciBLaGlwdS5gO1xuXG4gICAgdGhpcy5odWRXcmFwLmlubmVySFRNTCA9IGBcbiAgICAgIDxoZWFkZXIgY2xhc3M9XCJodWQtdG9wIGludGVyYWN0aXZlXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJodWQtYnJhbmRcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC1zZWFzb24tYmFkZ2VcIj5TZWFzb24gJHtzbmFwLnNlYXNvbn0vJHtzbmFwLm1heFNlYXNvbnN9IFx1MDBCNyAke2NmZy5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC13ZWF0aGVyLXBpbGwgJHt3ZWF0aGVyQ2xzfVwiPiR7c25hcC53ZWF0aGVyTGFiZWx9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWtoaXB1LWdyb3VwXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImtoaXB1LXN0YXRcIiB0aXRsZT1cIlVuYXNzaWduZWQgTWl0J2Egcm90YXRpb25hbCBsYWJvciBrbm90c1wiPlxuICAgICAgICAgICAgPHNwYW4+TWl0J2EgRnJlZTogPHN0cm9uZz4ke3NuYXAudW5hc3NpZ25lZE1pdGF9LyR7c25hcC50b3RhbE1pdGF9PC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJraGlwdS1rbm90c1wiPiR7bWl0YUtub3RzSHRtbH08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImtoaXB1LXN0YXRcIj5cbiAgICAgICAgICAgIDxzcGFuPktoaXB1IFNjb3JlOiA8c3Ryb25nIHN0eWxlPVwiY29sb3I6dmFyKC0tZ29sZC1icmlnaHQpO1wiPiR7c25hcC5zY29yZX08L3N0cm9uZz48L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJodWQtYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJpY29uLWJ0blwiIGRhdGEtYWN0aW9uPVwib3Blbi1nbG9zc2FyeVwiIHRpdGxlPVwiR2xvc3NhcnkgJiBSdWxlcyAoSClcIj4/IEdsb3NzYXJ5PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImljb24tYnRuXCIgZGF0YS1hY3Rpb249XCJ0b2dnbGUtbXV0ZVwiIHRpdGxlPVwiVG9nZ2xlIFNvdW5kIChNKVwiPiR7aXNNdXRlZCA/ICdNdXRlZCcgOiAnU291bmQnfTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvaGVhZGVyPlxuXG4gICAgICAke2ZvcmVjYXN0SHRtbH1cblxuICAgICAgPGRpdiBjbGFzcz1cInBsYXktbGF5b3V0XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzY2FsZS1yZWFkb3V0LXJvd1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzY2FsZS1waWxsICR7c25hcC5wcm9qZWN0aW9uLnN0YXR1c31cIj5cbiAgICAgICAgICAgICR7c25hcC5wcm9qZWN0aW9uLmhlYWRsaW5lfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwidGllcnMtZGVja1wiPlxuICAgICAgICAgICR7dGllckNhcmRzSHRtbH1cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGZvb3RlciBjbGFzcz1cImFjdGlvbi1iYXIgaW50ZXJhY3RpdmVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWhpbnRcIj4ke2hpbnRUZXh0fTwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJwcmltYXJ5LWJ0biAke2ZvY3VzQWR2YW5jZSA/ICd0dXRvcmlhbC1mb2N1cycgOiAnJ31cIiBkYXRhLWFjdGlvbj1cImFkdmFuY2Utc2Vhc29uXCI+XG4gICAgICAgICAgICBBZHZhbmNlIFNlYXNvbiBcdTIxOTJcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9mb290ZXI+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUdXRvcmlhbChzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmIChcbiAgICAgIHNuYXAuc2NyZWVuICE9PSAncGxheWluZycgfHxcbiAgICAgIHNuYXAudHV0b3JpYWxTdGVwSW5kZXggPCAwIHx8XG4gICAgICBzbmFwLmFjdGl2ZUNvbmNlcHQgIT09IG51bGwgfHxcbiAgICAgIHNuYXAuZ2xvc3NhcnlPcGVuXG4gICAgKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsRWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3NuYXAudHV0b3JpYWxTdGVwSW5kZXhdO1xuICAgIGlmICghc3RlcCkge1xuICAgICAgdGhpcy50dXRvcmlhbEVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMudHV0b3JpYWxFbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnR1dG9yaWFsRWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy9raGlwdWthbWF5dXEucG5nXCIgYWx0PVwiS2hpcHVrYW1heXVxIEd1aWRlXCIgLz5cbiAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC1jb3B5XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC1zdGVwLXRhZ1wiPkludGVyYWN0aXZlIFR1dG9yaWFsIFx1MDBCNyBTdGVwICR7c3RlcC5zdGVwTnVtYmVyfSBvZiAke3N0ZXAudG90YWxTdGVwc308L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtZmFtaWx5OiB2YXIoLS1mb250LWRpc3BsYXkpOyBmb250LXNpemU6IDE2cHg7IGNvbG9yOiB2YXIoLS1nb2xkLWJyaWdodCk7XCI+JHtzdGVwLnRpdGxlfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidHV0b3JpYWwtdGV4dFwiPiR7c3RlcC5ib2R5fTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwidHV0b3JpYWwtYnRuc1wiPlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaWNvbi1idG5cIiBkYXRhLWFjdGlvbj1cInR1dG9yaWFsLW5leHRcIj4ke3N0ZXAuc3RlcE51bWJlciA9PT0gc3RlcC50b3RhbFN0ZXBzID8gJ0dvdCBJdCcgOiAnTmV4dCBcdTIxOTInfTwvYnV0dG9uPlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2Vjb25kYXJ5LWJ0blwiIHN0eWxlPVwibWluLWhlaWdodDogMzBweDsgcGFkZGluZzogM3B4IDhweDsgZm9udC1zaXplOiAxMnB4O1wiIGRhdGEtYWN0aW9uPVwidHV0b3JpYWwtc2tpcFwiPlNraXA8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck92ZXJsYXlzKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLm92ZXJsYXlXcmFwLmNsYXNzTmFtZSA9ICdvdmVybGF5LWJhY2tkcm9wIHRpdGxlLW1vZGUnO1xuICAgICAgdGhpcy5vdmVybGF5V3JhcC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWVtYmxlbVwiPlxuICAgICAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy9raGlwdWthbWF5dXEucG5nXCIgYWx0PVwiS2hpcHVrYW1heXVxXCIgLz5cbiAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvcXVsbHFhX2RlcG90LnBuZ1wiIGFsdD1cIlF1bGxxYSBTdG9yZWhvdXNlXCIgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8aDEgY2xhc3M9XCJ0aXRsZS1oZWFkaW5nXCI+QW5kZWFuIFF1bGxxYSBCYWxhbmNlPC9oMT5cbiAgICAgICAgICA8cCBjbGFzcz1cInRpdGxlLXN1YlwiPlxuICAgICAgICAgICAgU3RlcCBpbnRvIHRoZSBzYW5kYWxzIG9mIGFuIDxzdHJvbmc+SW1wZXJpYWwgS2hpcHVrYW1heXVxPC9zdHJvbmc+IChTdGF0ZSBBY2NvdW50YW50KS5cbiAgICAgICAgICAgIEJhbGFuY2UgPGVtPm1pdCdhPC9lbT4gbGFib3IsIGZyZWV6ZS1kcmllZCA8ZW0+Y2h1XHUwMEYxbzwvZW0+LCBhbmQgcmVnaW9uYWwgPGVtPnF1bGxxYTwvZW0+IHN0b3JlaG91c2VzIGFjcm9zcyB0aHJlZSBtb3VudGFpbiBhbHRpdHVkZXMgdG8gcHJvdGVjdCB0aGUgZW1waXJlIGZyb20gRWwgTmlcdTAwRjFvIGRyb3VnaHRzIGFuZCBmcm9zdHMuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1waWxsYXJzXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLWNoaXBcIj5cbiAgICAgICAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy9tYWl6ZV9pY29uLnBuZ1wiIGFsdD1cIk1haXplXCIgLz5cbiAgICAgICAgICAgICAgPHN0cm9uZz5Mb3dlciBWYWxsZXk8L3N0cm9uZz5cbiAgICAgICAgICAgICAgPHNwYW4+TWFpemUgVGVycmFjZXM8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXItY2hpcFwiPlxuICAgICAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2NodW5vX2ljb24ucG5nXCIgYWx0PVwiQ2h1bm9cIiAvPlxuICAgICAgICAgICAgICA8c3Ryb25nPk1pZC1IaWdobGFuZDwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3Bhbj5RdWxscWEgSHViPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLWNoaXBcIj5cbiAgICAgICAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy93b29sX2ljb24ucG5nXCIgYWx0PVwiTGxhbWEgV29vbFwiIC8+XG4gICAgICAgICAgICAgIDxzdHJvbmc+SGlnaGxhbmQgUHVuYTwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3Bhbj5DaHVcdTAwRjFvICYgV29vbDwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1idG4tcm93XCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwicHJpbWFyeS1idG5cIiBkYXRhLWFjdGlvbj1cInN0YXJ0LXR1dG9yaWFsXCI+QmVnaW4gU3Rld2FyZHNoaXA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWNvbmRhcnktYnRuXCIgZGF0YS1hY3Rpb249XCJzdGFydC1kaXJlY3RcIj5Ta2lwIFR1dG9yaWFsPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc25hcC5nbG9zc2FyeU9wZW4pIHtcbiAgICAgIGNvbnN0IGl0ZW1zSHRtbCA9IEdMT1NTQVJZX0VOVFJJRVMubWFwKFxuICAgICAgICAoZykgPT4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS10ZXJtXCI+JHtnLnRlcm19IDxzcGFuIHN0eWxlPVwiZm9udC1mYW1pbHk6dmFyKC0tZm9udC1ib2R5KTsgZm9udC1zaXplOjEycHg7IGNvbG9yOnZhcigtLW11dGVkKTsgZm9udC13ZWlnaHQ6NDAwO1wiPigke2cucHJvbnVuY2lhdGlvbn0pPC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1kZWZcIj4ke2cuZGVmaW5pdGlvbn08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgLFxuICAgICAgKS5qb2luKCcnKTtcblxuICAgICAgdGhpcy5vdmVybGF5V3JhcC5jbGFzc05hbWUgPSAnb3ZlcmxheS1iYWNrZHJvcCc7XG4gICAgICB0aGlzLm92ZXJsYXlXcmFwLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImVkdS1tb2RhbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlZHUtaGVhZGVyXCI+XG4gICAgICAgICAgICA8aW1nIGNsYXNzPVwiZWR1LXBvcnRyYWl0XCIgc3JjPVwiYXNzZXRzL3Nwcml0ZXMva2hpcHVrYW1heXVxLnBuZ1wiIGFsdD1cIktoaXB1a2FtYXl1cVwiIC8+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZWR1LWtpY2tlclwiPktoaXB1a2FtYXl1cSBIYW5kYm9vazwvZGl2PlxuICAgICAgICAgICAgICA8aDIgY2xhc3M9XCJlZHUtdGl0bGVcIj5BbmRlYW4gTG9naXN0aWNzIEdsb3NzYXJ5PC9oMj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1saXN0XCI+JHtpdGVtc0h0bWx9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVkdS1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwicHJpbWFyeS1idG5cIiBkYXRhLWFjdGlvbj1cImNsb3NlLWdsb3NzYXJ5XCI+QmFjayB0byBUZXJyYWNlczwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHNuYXAuYWN0aXZlQ29uY2VwdCkge1xuICAgICAgY29uc3QgYyA9IHNuYXAuYWN0aXZlQ29uY2VwdDtcbiAgICAgIHRoaXMub3ZlcmxheVdyYXAuY2xhc3NOYW1lID0gJ292ZXJsYXktYmFja2Ryb3AnO1xuICAgICAgdGhpcy5vdmVybGF5V3JhcC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJlZHUtbW9kYWxcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZWR1LWhlYWRlclwiPlxuICAgICAgICAgICAgPGltZyBjbGFzcz1cImVkdS1wb3J0cmFpdFwiIHNyYz1cImFzc2V0cy9zcHJpdGVzL2toaXB1a2FtYXl1cS5wbmdcIiBhbHQ9XCJLaGlwdWthbWF5dXFcIiAvPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImVkdS1raWNrZXJcIj4ke2Mua2lja2VyfTwvZGl2PlxuICAgICAgICAgICAgICA8aDIgY2xhc3M9XCJlZHUtdGl0bGVcIj4ke2MudGl0bGV9PC9oMj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwiZWR1LWJvZHlcIj4ke2MuYm9keX08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVkdS1jYWxsb3V0XCI+JHtjLnJlYWxXb3JsZE5vdGV9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVkdS1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwicHJpbWFyeS1idG5cIiBkYXRhLWFjdGlvbj1cImRpc21pc3MtY29uY2VwdFwiPkNvbnRpbnVlIFN0ZXdhcmRzaGlwPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JyB8fCBzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgY29uc3QgaXNXaW4gPSBzbmFwLnNjcmVlbiA9PT0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5vdmVybGF5V3JhcC5jbGFzc05hbWUgPSAnb3ZlcmxheS1iYWNrZHJvcCc7XG4gICAgICB0aGlzLm92ZXJsYXlXcmFwLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImVkdS1tb2RhbFwiIHN0eWxlPVwidGV4dC1hbGlnbjpjZW50ZXI7IGFsaWduLWl0ZW1zOmNlbnRlcjtcIj5cbiAgICAgICAgICA8aW1nIGNsYXNzPVwiZWR1LXBvcnRyYWl0XCIgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvJHtpc1dpbiA/ICdraGlwdWthbWF5dXEnIDogJ3F1bGxxYV9kZXBvdCd9LnBuZ1wiIGFsdD1cIkF1ZGl0IFJlc3VsdFwiIHN0eWxlPVwid2lkdGg6ODBweDsgaGVpZ2h0OjgwcHg7XCIgLz5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZWR1LWtpY2tlclwiPiR7aXNXaW4gPyAnSW1wZXJpYWwgU3Rld2FyZHNoaXAgQ29tcGxldGUhJyA6ICdQcm92aW5jaWFsIEZhbWluZSBBbGVydCd9PC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwiZWR1LXRpdGxlXCI+JHtpc1dpbiA/IHNuYXAucGxheWVyLnJhbmsgOiAnVGhlIEJhbGFuY2UgU2NhbGUgVGlwcGVkJ308L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwiZWR1LWJvZHlcIj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIGlzV2luXG4gICAgICAgICAgICAgICAgPyAnWW91ciBrbm90dGVkIGtoaXB1IHJlY29yZHMgYW5kIHdlbGwtc3RvY2tlZCBxdWxscWEgZ3JhbmFyaWVzIGNhcnJpZWQgYWxsIHRocmVlIEFuZGVhbiBlY29sb2dpY2FsIHRpZXJzIHNhZmVseSB0aHJvdWdoIEVsIE5pXHUwMEYxbyBkcm91Z2h0cyBhbmQgaGlnaGxhbmQgZnJvc3RzISdcbiAgICAgICAgICAgICAgICA6IHNuYXAuZmFtaW5lUmVhc29uID8/ICdBIHByb3ZpbmNlIGZlbGwgaW50byBmYW1pbmUuJ1xuICAgICAgICAgICAgfVxuICAgICAgICAgIDwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYXVkaXQtZ3JpZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImF1ZGl0LXN0YXRcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImF1ZGl0LXZhbFwiPiR7c25hcC5zY29yZX08L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImF1ZGl0LWxibFwiPktoaXB1IFNjb3JlPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhdWRpdC1zdGF0XCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhdWRpdC12YWxcIj4ke3NuYXAucGxheWVyLnNlYXNvbnNTdXJ2aXZlZH0vJHtzbmFwLm1heFNlYXNvbnN9PC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhdWRpdC1sYmxcIj5TZWFzb25zIEJhbGFuY2VkPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhdWRpdC1zdGF0XCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhdWRpdC12YWxcIj4ke3NuYXAuaW1wZXJpYWxTdGFiaWxpdHl9JTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYXVkaXQtbGJsXCI+QXZnIFN0YWJpbGl0eTwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVkdS1hY3Rpb25zXCIgc3R5bGU9XCJqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyOyB3aWR0aDoxMDAlO1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInByaW1hcnktYnRuXCIgZGF0YS1hY3Rpb249XCJwbGF5LWFnYWluXCI+UGxheSBBZ2FpbjwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5vdmVybGF5V3JhcC5jbGFzc05hbWUgPSAnb3ZlcmxheS1iYWNrZHJvcCBoaWRkZW4nO1xuICAgIHRoaXMub3ZlcmxheVdyYXAuaW5uZXJIVE1MID0gJyc7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFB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O0FBQUEsTUFDQSxRQUFRO0FBQ04sbUJBQVcsTUFBTSxNQUFNLGFBQWE7QUFBQSxNQUN0QztBQUFBLE1BQ0EsU0FBUztBQUNQLG1CQUFXLE1BQU0sT0FBTyxhQUFhO0FBQUEsTUFDdkM7QUFBQSxNQUNBLFVBQVUsZUFBZSxNQUFNO0FBQzdCLFlBQUksYUFBYSxZQUFZO0FBQUEsTUFDL0I7QUFBQSxNQUNBLGdCQUFnQjtBQUNkLFlBQUksY0FBYztBQUFBLE1BQ3BCO0FBQUEsTUFDQSxXQUFXLE1BQWMsT0FBZTtBQUN0QyxlQUFPLElBQUksV0FBVyxNQUFNLEtBQUs7QUFBQSxNQUNuQztBQUFBLE1BQ0EsaUJBQWlCLE1BQWMsSUFBWSxVQUF3QjtBQUNqRSxlQUFPLElBQUksaUJBQWlCLE1BQU0sSUFBSSxVQUFVLENBQUM7QUFBQSxNQUNuRDtBQUFBLE1BQ0EsZUFBZTtBQUNiLGNBQU0sT0FBTyxJQUFJLFlBQVk7QUFDN0IsWUFBSSxLQUFLLGFBQWMsS0FBSSxnQkFBZ0IsS0FBSztBQUNoRCxZQUFJLEtBQUssY0FBZSxLQUFJLGVBQWU7QUFDM0MsWUFBSSxLQUFLLHFCQUFxQixFQUFHLEtBQUksYUFBYTtBQUFBLE1BQ3BEO0FBQUEsTUFDQSxhQUFhO0FBQ1gsZUFBTyxNQUFNLFdBQVc7QUFBQSxNQUMxQjtBQUFBLElBQ0Y7QUFFQSxXQUFPLE9BQU87QUFBQSxFQUNoQjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
