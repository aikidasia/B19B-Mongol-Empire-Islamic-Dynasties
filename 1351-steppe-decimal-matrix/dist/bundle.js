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

  // ../tmp/pf-build-phaser-shim-gN2YQl/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-gN2YQl/phaser-global-shim.cjs"(exports, module) {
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
  var SFX_PATHS = {
    gate: "assets/audio/sfx_gate.wav",
    clack: "assets/audio/sfx_clack.wav",
    arban: "assets/audio/sfx_arban.wav",
    tribute: "assets/audio/sfx_tribute.wav",
    promote: "assets/audio/sfx_promote.wav",
    tension: "assets/audio/sfx_tension.wav",
    ui: "assets/audio/sfx_ui.wav"
  };
  var BGM_KEY = "steppe_bgm";
  var BGM_PATH = "assets/audio/steppe_bgm.mp3";
  var GameAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "steppe_decimal_matrix_muted",
        defaultSfxMinGapMs: 40
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        void this.audio.load({
          [BGM_KEY]: BGM_PATH,
          ...SFX_PATHS
        }).then(() => {
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.audio.playBgm(BGM_KEY, { loop: true, fadeMs: 600 });
          }
        });
      } else if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm(BGM_KEY, { loop: true, fadeMs: 400 });
      }
    }
    playSfx(key, opts) {
      this.audio.playSfx(key, {
        jitter: opts?.jitter ?? 0.05,
        rate: opts?.rate ?? 1,
        volume: opts?.volume ?? 1
      });
    }
    toggleMute() {
      const next = this.audio.toggleMute();
      return next;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/scenes/MatrixScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/education.ts
  var CLANS = {
    falcon: {
      id: "falcon",
      name: "Falcon Clan",
      shortName: "Falcon",
      colorHex: "#B84A39",
      colorNum: 12077625,
      lightHex: "#F3D6CF"
    },
    wolf: {
      id: "wolf",
      name: "Wolf Clan",
      shortName: "Wolf",
      colorHex: "#2F5D7C",
      colorNum: 3104124,
      lightHex: "#D0E0EC"
    },
    stag: {
      id: "stag",
      name: "Stag Clan",
      shortName: "Stag",
      colorHex: "#3E6B48",
      colorNum: 4090696,
      lightHex: "#D5E6D8"
    },
    sun: {
      id: "sun",
      name: "Sun Clan",
      shortName: "Sun",
      colorHex: "#B68228",
      colorNum: 11960872,
      lightHex: "#F4E5C4"
    }
  };
  var CLAN_IDS = ["falcon", "wolf", "stag", "sun"];
  var ROLES = {
    rider: { id: "rider", label: "Rider", plural: "Riders" },
    archer: { id: "archer", label: "Archer", plural: "Archers" },
    supply: { id: "supply", label: "Supply", plural: "Supply" }
  };
  var ROLE_IDS = ["rider", "archer", "supply"];
  var GLOSSARY = [
    {
      key: "arban",
      term: "Arban",
      tag: "10 People",
      definition: "The smallest decimal squad of 10 people from mixed clans who lived, trained, and supported one another as a single team.",
      realWorld: "Similar to a modern classroom project group, firehouse crew, or small work squad."
    },
    {
      key: "jagun",
      term: "Jagun",
      tag: "100 People (10 Arbans)",
      definition: "A company of 100 people formed by grouping 10 Arbans together. In this fast-paced shift, every 3 Arbans you organize promotes to a Jagun!",
      realWorld: "Like a school grade level or a neighborhood logistics branch coordinating multiple small teams."
    },
    {
      key: "mingghan",
      term: "Mingghan",
      tag: "1,000 People (10 Jaguns)",
      definition: "A large regiment of 1,000 people overseen by an appointed commander chosen for merit and skill rather than family birth.",
      realWorld: "Comparable to a regional hospital network or a 1,000-person city transit department."
    },
    {
      key: "tumen",
      term: "Tumen",
      tag: "10,000 People (10 Mingghans)",
      definition: "The grand division of 10,000 people\u2014showing how multiplying by 10 makes huge organizations easy to count, feed, and coordinate.",
      realWorld: "Like a national disaster-relief corps organized cleanly in powers of 10."
    },
    {
      key: "yassa",
      term: "Yassa",
      tag: "Imperial Code of Law",
      definition: "A shared set of written rules and merit-based standards that applied fairly across all clans so everyone followed the same playbook.",
      realWorld: "Works like a community charter, school code of conduct, or standard operating handbook."
    },
    {
      key: "factionalism",
      term: "Tribal Factionalism",
      tag: "Rival Cliques",
      definition: "When too many members from one rival group cluster together and put their own clique ahead of the whole community.",
      realWorld: 'Mixing diverse backgrounds on a team builds trust and prevents "us vs. them" conflict.'
    },
    {
      key: "horse_relay",
      term: "Horse-Relay (Yam)",
      tag: "Express Supply Network",
      definition: "A network of relay stations stocked with fresh horses, riders, and supplies so messages and aid could travel hundreds of miles rapidly.",
      realWorld: "An early ancestor of express postal services, relay shipping hubs, and supply-chain logistics."
    }
  ];
  var TUTORIAL_STEPS = [
    {
      stepTag: "Step 1 of 4",
      title: "Welcome, Yassa Organizer",
      body: "Your mission is to blend four rival steppe clans (Falcon, Wolf, Stag, Sun) into balanced 10-person teams called Arbans. Wooden recruit tiles slide along the ink track toward your sorting gates.",
      prompt: "Ready? Click Continue to open your first sorting gate.",
      vocabKeys: ["arban", "yassa"],
      manualNext: true
    },
    {
      stepTag: "Step 2 of 4",
      title: "Toggle a Sorting Gate",
      body: "Each recruit tile shows its Clan color, Role (Rider, Archer, or Supply), and an optional golden Horse-Relay seal. You can route recruits by clicking any Gate lever or Bin directly\u2014or pressing keys 1, 2, or 3.",
      prompt: "Action: Switch your route to Arban Beta (click Bin 2 or press key 2).",
      vocabKeys: ["arban"]
    },
    {
      stepTag: "Step 3 of 4",
      title: "Mix Clans to Prevent Factionalism",
      body: "Never pack too many recruits from the same clan into one Arban! If one clan makes up too much of a squad, Tribal Factionalism sparks a dark ink flash and costs Cohesion. Spread rival clans across Arban Alpha (1) and Arban Beta (2).",
      prompt: "Action: Route 3 recruits into your Arbans to see clan diversity in action.",
      vocabKeys: ["factionalism"]
    },
    {
      stepTag: "Step 4 of 4",
      title: "Horse-Relay Reserve (Bin 3)",
      body: "Bin 3 is your Horse-Relay & Logistics Reserve. Use it both to fulfill Urgent Tribute Orders (timed requests for Riders, Archers, Supply, or Relay Horses) and as a safety lane when a clan would unbalance your Arbans.",
      prompt: "Action: Route 1 recruit into Reserve (Bin 3 or press key 3) to begin the full shift!",
      vocabKeys: ["horse_relay"]
    }
  ];
  var CONCEPT_POPUPS = {
    factionalism: {
      kicker: "Warning: Clan Imbalance",
      title: "Tribal Factionalism Tension",
      body: "One clan is starting to dominate this Arban! Putting 4 or more members of the same rival clan in one squad creates tension\u2014and adding a 5th triggers a Factionalism Penalty that costs a Cohesion Seal. Divert repeat clans to your other Arban or Reserve!",
      realWorld: "Real-World Connection: Schools, sports leagues, and modern companies intentionally mix teams across departments so people collaborate across boundaries instead of forming competing cliques.",
      vocabKeys: ["factionalism", "yassa"]
    },
    tribute: {
      kicker: "New System: Timed Logistics",
      title: "Urgent Horse-Relay Tribute",
      body: "An imperial courier post needs specific roles or Relay Horses! Watch the golden banner at the top and route matching recruits into Bin 3 (Reserve). Once Bin 3 holds the requested combination, the tribute dispatches automatically for bonus Imperial Favor!",
      realWorld: "Real-World Connection: The steppe Horse-Relay (Yam) worked like a modern express shipping hub\u2014matching the right resources to urgent orders on a deadline without overflowing the warehouse.",
      vocabKeys: ["horse_relay"]
    },
    jagun: {
      kicker: "Decimal Promotion!",
      title: "Jagun Formed (100-Scale Tier)",
      body: "You organized 3 balanced Arbans\u2014promoting your command to a Jagun! Historically, 10 Arbans of 10 warriors formed a Jagun of 100 (scaled to 3 Arbans here for a brisk shift). Every decimal tier makes larger groups easier to coordinate.",
      realWorld: "Real-World Connection: Base-10 (decimal) grouping is the same system behind our place-value math (10s, 100s, 1,000s) and large event logistics.",
      vocabKeys: ["arban", "jagun"]
    },
    mingghan: {
      kicker: "Shift Goal Reached!",
      title: "Mingghan Formed (1,000-Scale Tier)",
      body: "Outstanding work, Organizer! With 2 Jaguns united (6 balanced Arbans), you have assembled a Mingghan\u2014historically 1,000 people organized by merit and teamwork instead of rival clan loyalties.",
      realWorld: "Real-World Connection: Scaling from 10 to 100 to 1,000 with consistent rules lets emergency responders and civic planners coordinate huge operations calmly.",
      vocabKeys: ["mingghan", "tumen"]
    },
    tumen: {
      kicker: "Grand Decimal Mastery!",
      title: "Tumen Formed (10,000-Scale Tier)",
      body: "You reached the legendary Tumen tier\u2014historically 10,000 people united under one decimal matrix! Your sorting gates kept rival clans harmonious and relay stations well supplied.",
      realWorld: "Real-World Connection: Mastering nested tiers (10 \u2192 100 \u2192 1,000 \u2192 10,000) is a foundational skill in systems thinking, accounting, and project management.",
      vocabKeys: ["tumen", "yassa"]
    }
  };

  // src/scenes/MatrixScene.ts
  var MatrixScene = class extends import_phaser.default.Scene {
    sim;
    onGateClick;
    onBinClick;
    bgTile;
    trackGfx;
    binGfx;
    pivotGfx;
    tileLayer;
    fxLayer;
    gate1Lever;
    gate2Lever;
    gate1Hit;
    gate2Hit;
    binHits = [];
    binLabels = [];
    tileVisuals = /* @__PURE__ */ new Map();
    floaters = [];
    layout;
    inkPulse = 0;
    binFlash = [0, 0, 0];
    gate1Angle = 0;
    gate2Angle = 0;
    resizeHandler;
    constructor() {
      super("MatrixScene");
    }
    bindExternal(sim, callbacks) {
      this.sim = sim;
      this.onGateClick = callbacks.onGateClick;
      this.onBinClick = callbacks.onBinClick;
    }
    preload() {
      this.load.image("felt_board", "assets/backgrounds/felt_board.png");
      this.load.image("wood_tile", "assets/sprites/wood_tile.png");
      this.load.image("gate_lever", "assets/sprites/gate_lever.png");
      this.load.image("decimal_seal", "assets/sprites/decimal_seal.png");
    }
    create() {
      const w = this.scale.width;
      const h = this.scale.height;
      this.bgTile = this.add.tileSprite(0, 0, w, h, "felt_board").setOrigin(0, 0);
      this.bgTile.setTileScale(0.55, 0.55);
      this.trackGfx = this.add.graphics().setDepth(2);
      this.binGfx = this.add.graphics().setDepth(4);
      this.tileLayer = this.add.layer().setDepth(10);
      this.pivotGfx = this.add.graphics().setDepth(16);
      this.fxLayer = this.add.layer().setDepth(30);
      this.gate1Lever = this.add.image(0, 0, "gate_lever").setOrigin(0.14, 0.5).setDepth(15);
      this.gate2Lever = this.add.image(0, 0, "gate_lever").setOrigin(0.14, 0.5).setDepth(15);
      this.gate1Hit = this.add.zone(0, 0, 96, 96).setInteractive({ useHandCursor: true }).setDepth(18);
      this.gate2Hit = this.add.zone(0, 0, 96, 96).setInteractive({ useHandCursor: true }).setDepth(18);
      this.gate1Hit.on("pointerdown", () => this.onGateClick?.(1));
      this.gate2Hit.on("pointerdown", () => this.onGateClick?.(2));
      this.binHits = [];
      this.binLabels = [];
      for (let i = 0; i < 3; i++) {
        const idx = i;
        const zone = this.add.zone(0, 0, 120, 120).setInteractive({ useHandCursor: true }).setDepth(13);
        zone.on("pointerdown", () => this.onBinClick?.(idx));
        this.binHits.push(zone);
        const title = this.add.text(0, 0, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "16px",
          fontStyle: "bold",
          color: "#2B2118"
        }).setDepth(11);
        const count = this.add.text(0, 0, "0/10", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#5A4A3A"
        }).setOrigin(1, 0).setDepth(11);
        const status = this.add.text(0, 0, "Balanced", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#366444"
        }).setDepth(11);
        const keyBadge = this.add.text(0, 0, `[${i + 1}]`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#FFF8EC",
          backgroundColor: "#2B2118",
          padding: { x: 5, y: 2 }
        }).setDepth(11);
        this.binLabels.push({ title, count, status, keyBadge });
      }
      this.applyLayout(w, h);
      this.bindSimVisualEvents();
      this.resizeHandler = (gameSize) => {
        this.applyLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        this.clearVisuals();
      });
    }
    bindSimVisualEvents() {
      this.sim.on("tile_routed", ({ binIndex }) => {
        this.binFlash[binIndex] = 0.35;
      });
      this.sim.on("arban_complete", ({ binIndex, harmonious, favorAwarded }) => {
        const rect = this.layout.binRects[binIndex];
        const cx = rect.centerX;
        const cy = rect.centerY;
        this.spawnFloater(
          cx,
          cy - 12,
          harmonious ? `Arban Harmonized! +${favorAwarded}` : `Arban Complete +${favorAwarded}`,
          harmonious ? "#2C6A3E" : "#6E4724",
          20
        );
        this.spawnSealBurst(cx, cy);
      });
      this.sim.on("promotion", ({ tier, favorAwarded }) => {
        const label = tier === "jagun" ? `JAGUN FORMED! +${favorAwarded}` : tier === "mingghan" ? `MINGGHAN FORMED! +${favorAwarded}` : `TUMEN FORMED! +${favorAwarded}`;
        this.spawnFloater(this.layout.width * 0.5, this.layout.height * 0.34, label, "#9A3426", 26);
        this.spawnSealBurst(this.layout.width * 0.5, this.layout.height * 0.42);
      });
      this.sim.on("tribute_complete", ({ favorAwarded }) => {
        const rect = this.layout.binRects[2];
        this.spawnFloater(rect.centerX, rect.centerY - 12, `Tribute Fulfilled! +${favorAwarded}`, "#8A5616", 19);
        this.spawnSealBurst(rect.centerX, rect.centerY);
      });
      this.sim.on("tension_warning", ({ binIndex, reason }) => {
        const rect = this.layout.binRects[binIndex];
        this.inkPulse = 0.7;
        this.spawnFloater(
          rect.centerX,
          rect.top + 14,
          reason === "factionalism" ? "Factionalism Warning!" : "Reserve Almost Full!",
          "#A83E32",
          16
        );
      });
      this.sim.on("factionalism_penalty", ({ binIndex }) => {
        const rect = this.layout.binRects[binIndex];
        this.inkPulse = 1;
        this.cameras.main.shake(180, 8e-3);
        this.spawnFloater(rect.centerX, rect.centerY, "Factionalism! -1 Cohesion", "#8B1E16", 19);
      });
      this.sim.on("overflow_penalty", ({ binIndex }) => {
        const rect = this.layout.binRects[binIndex];
        this.inkPulse = 1;
        this.cameras.main.shake(160, 7e-3);
        this.spawnFloater(rect.centerX, rect.centerY, "Reserve Overflow! -1 Cohesion", "#8B1E16", 18);
      });
    }
    clearVisuals() {
      for (const v of this.tileVisuals.values()) {
        v.container.destroy();
      }
      this.tileVisuals.clear();
      for (const f of this.floaters) {
        f.text.destroy();
      }
      this.floaters = [];
    }
    applyLayout(w, h) {
      this.bgTile.setSize(w, h);
      const portrait = h > w * 1.08;
      if (!portrait) {
        const topSafe = Math.max(88, h * 0.16);
        const bottomSafe = Math.max(48, h * 0.09);
        const usableH = Math.max(220, h - topSafe - bottomSafe);
        const leftPad = Math.max(24, w * 0.035);
        const rightPad = Math.max(20, w * 0.03);
        const binW = Math.min(340, Math.max(195, w * 0.3));
        const binGap = Math.max(12, usableH * 0.04);
        const binH = Math.min(155, (usableH - binGap * 2) / 3);
        const totalBinsH = binH * 3 + binGap * 2;
        const binsStartY = topSafe + (usableH - totalBinsH) * 0.5;
        const binX = w - rightPad - binW;
        const binRects = [
          new import_phaser.default.Geom.Rectangle(binX, binsStartY, binW, binH),
          new import_phaser.default.Geom.Rectangle(binX, binsStartY + binH + binGap, binW, binH),
          new import_phaser.default.Geom.Rectangle(binX, binsStartY + (binH + binGap) * 2, binW, binH)
        ];
        const binEntries = [
          { x: binX, y: binRects[0].centerY },
          { x: binX, y: binRects[1].centerY },
          { x: binX, y: binRects[2].centerY }
        ];
        const trackSpan = binX - leftPad;
        const entryY = topSafe + usableH * 0.3;
        const entry = { x: leftPad, y: entryY };
        const gate1 = { x: leftPad + trackSpan * 0.37, y: entryY };
        const gate2 = { x: leftPad + trackSpan * 0.69, y: binRects[1].centerY + (binRects[2].centerY - binRects[1].centerY) * 0.35 };
        const tileSize = Math.round(import_phaser.default.Math.Clamp(Math.min(binH * 0.58, w * 0.056), 44, 68));
        const leverScale = import_phaser.default.Math.Clamp(tileSize / 160, 0.28, 0.44);
        this.layout = {
          portrait: false,
          width: w,
          height: h,
          entry,
          gate1,
          gate2,
          binEntries,
          binRects,
          tileSize,
          leverScale
        };
      } else {
        const topSafe = Math.max(200, h * 0.24);
        const bottomSafe = Math.max(58, h * 0.075);
        const sidePad = 12;
        const binGap = 8;
        const binW = (w - sidePad * 2 - binGap * 2) / 3;
        const binH = Math.min(220, Math.max(152, h * 0.24));
        const binY = h - bottomSafe - binH;
        const binRects = [
          new import_phaser.default.Geom.Rectangle(sidePad, binY, binW, binH),
          new import_phaser.default.Geom.Rectangle(sidePad + binW + binGap, binY, binW, binH),
          new import_phaser.default.Geom.Rectangle(sidePad + (binW + binGap) * 2, binY, binW, binH)
        ];
        const binEntries = [
          { x: binRects[0].centerX, y: binY },
          { x: binRects[1].centerX, y: binY },
          { x: binRects[2].centerX, y: binY }
        ];
        const trackH = binY - topSafe;
        const entry = { x: w * 0.5, y: topSafe };
        const gate1 = { x: w * 0.5, y: topSafe + trackH * 0.35 };
        const gate2 = { x: w * 0.5 + (binRects[2].centerX - w * 0.5) * 0.35, y: topSafe + trackH * 0.67 };
        const tileSize = Math.round(import_phaser.default.Math.Clamp(w * 0.135, 44, 56));
        const leverScale = import_phaser.default.Math.Clamp(tileSize / 165, 0.25, 0.36);
        this.layout = {
          portrait: true,
          width: w,
          height: h,
          entry,
          gate1,
          gate2,
          binEntries,
          binRects,
          tileSize,
          leverScale
        };
      }
      this.gate1Lever.setPosition(this.layout.gate1.x, this.layout.gate1.y).setScale(this.layout.leverScale);
      this.gate2Lever.setPosition(this.layout.gate2.x, this.layout.gate2.y).setScale(this.layout.leverScale);
      this.gate1Hit.setPosition(this.layout.gate1.x, this.layout.gate1.y).setSize(92, 92);
      this.gate2Hit.setPosition(this.layout.gate2.x, this.layout.gate2.y).setSize(92, 92);
      for (let i = 0; i < 3; i++) {
        const r = this.layout.binRects[i];
        const lbl = this.binLabels[i];
        this.binHits[i].setPosition(r.centerX, r.centerY).setSize(r.width, r.height);
        const compact = this.layout.portrait || r.width < 220;
        lbl.keyBadge.setPosition(r.left + 8, r.top + 7).setFontSize(compact ? "11px" : "13px");
        lbl.title.setPosition(r.left + (compact ? 32 : 38), r.top + 8).setFontSize(compact ? "12px" : "16px");
        lbl.count.setPosition(r.right - 8, r.top + 8).setFontSize(compact ? "12px" : "15px");
        lbl.status.setPosition(r.left + 10, r.bottom - (compact ? 18 : 22)).setFontSize(compact ? "11px" : "12px");
      }
      for (const v of this.tileVisuals.values()) {
        v.container.setScale(this.layout.tileSize / 64);
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.sim.step(dt);
      const targetG1 = this.computeLeverAngle(
        this.layout.gate1,
        this.sim.gate1ToBin0 ? this.layout.binEntries[0] : this.layout.gate2
      );
      const targetG2 = this.computeLeverAngle(
        this.layout.gate2,
        this.sim.gate2ToBin1 ? this.layout.binEntries[1] : this.layout.binEntries[2]
      );
      this.gate1Angle = import_phaser.default.Math.Angle.RotateTo(this.gate1Angle, targetG1, dt * 10);
      this.gate2Angle = import_phaser.default.Math.Angle.RotateTo(this.gate2Angle, targetG2, dt * 10);
      this.gate1Lever.setRotation(this.gate1Angle);
      this.gate2Lever.setRotation(this.gate2Angle);
      this.inkPulse = Math.max(0, this.inkPulse - dt * 1.4);
      for (let i = 0; i < 3; i++) {
        this.binFlash[i] = Math.max(0, this.binFlash[i] - dt * 1.8);
      }
      this.drawTrack();
      this.drawBins();
      this.syncTiles();
      this.updateFloaters(dt);
    }
    computeLeverAngle(from, to) {
      return Math.atan2(to.y - from.y, to.x - from.x);
    }
    getTilePosition(tile) {
      const { entry, gate1, gate2, binEntries } = this.layout;
      const p = tile.progress;
      if (p <= 0.36) {
        const t2 = p / 0.36;
        return this.lerpVec(entry, gate1, t2);
      }
      const binIdx = tile.decidedGate1 ? tile.targetBin : this.sim.activeBin;
      if (binIdx === 0) {
        const t2 = (p - 0.36) / 0.64;
        return this.lerpVec(gate1, binEntries[0], t2);
      }
      if (p <= 0.66) {
        const t2 = (p - 0.36) / 0.3;
        return this.lerpVec(gate1, gate2, t2);
      }
      const t = (p - 0.66) / 0.34;
      return this.lerpVec(gate2, binEntries[binIdx], t);
    }
    lerpVec(a, b, t) {
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t
      };
    }
    drawTrack() {
      const g = this.trackGfx;
      g.clear();
      const { entry, gate1, gate2, binEntries } = this.layout;
      const activeBin = this.sim.activeBin;
      const drawBelt = (a, b, active) => {
        g.lineStyle(22, 13285523, 0.72);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
        g.lineStyle(active ? 4 : 2.5, active ? 2826520 : 7298635, active ? 0.92 : 0.55);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
        if (active) {
          g.lineStyle(2, 13014331, 0.9);
          g.beginPath();
          g.moveTo(a.x, a.y);
          g.lineTo(b.x, b.y);
          g.strokePath();
        }
      };
      drawBelt(entry, gate1, true);
      drawBelt(gate1, binEntries[0], activeBin === 0);
      drawBelt(gate1, gate2, activeBin !== 0);
      drawBelt(gate2, binEntries[1], activeBin === 1);
      drawBelt(gate2, binEntries[2], activeBin === 2);
      this.pivotGfx.clear();
      for (const pt of [gate1, gate2]) {
        g.fillStyle(15261640, 0.95);
        g.fillCircle(pt.x, pt.y, 17);
        g.lineStyle(2.5, 2826520, 0.9);
        g.strokeCircle(pt.x, pt.y, 17);
        this.pivotGfx.fillStyle(10187314, 1);
        this.pivotGfx.fillCircle(pt.x, pt.y, 11);
        this.pivotGfx.fillStyle(14265682, 1);
        this.pivotGfx.fillCircle(pt.x - 1, pt.y - 1, 7);
        this.pivotGfx.lineStyle(2, 2826520, 0.95);
        this.pivotGfx.strokeCircle(pt.x, pt.y, 11);
        this.pivotGfx.fillStyle(2826520, 0.85);
        this.pivotGfx.fillCircle(pt.x, pt.y, 2.5);
      }
      g.fillStyle(2826520, 0.85);
      g.fillCircle(entry.x, entry.y, 8);
    }
    drawBins() {
      const g = this.binGfx;
      g.clear();
      const activeBin = this.sim.activeBin;
      for (let i = 0; i < 3; i++) {
        const bin = this.sim.bins[i];
        const r = this.layout.binRects[i];
        const lbl = this.binLabels[i];
        const isSelected = activeBin === i;
        const compact = this.layout.portrait || r.width < 220;
        g.fillStyle(2826520, 0.16);
        g.fillRoundedRect(r.x + 3, r.y + 4, r.width, r.height, 10);
        const baseFill = bin.kind === "reserve" ? 15457984 : 15919573;
        g.fillStyle(baseFill, 0.95);
        g.fillRoundedRect(r.x, r.y, r.width, r.height, 10);
        if (bin.warningActive || bin.tension > 0.6) {
          const pulseAlpha = 0.12 + 0.12 * Math.sin(this.time.now * 0.012);
          g.fillStyle(2823696, pulseAlpha + this.inkPulse * 0.12);
          g.fillRoundedRect(r.x, r.y, r.width, r.height, 10);
        }
        if (this.binFlash[i] > 0) {
          g.fillStyle(13014331, this.binFlash[i] * 0.35);
          g.fillRoundedRect(r.x, r.y, r.width, r.height, 10);
        }
        const borderColor = bin.warningActive ? 11025970 : isSelected ? 2826520 : 7298635;
        g.lineStyle(isSelected ? 3.5 : 2, borderColor, 1);
        g.strokeRoundedRect(r.x, r.y, r.width, r.height, 10);
        if (isSelected) {
          g.lineStyle(2, 13014331, 0.85);
          g.strokeRoundedRect(r.x + 3, r.y + 3, r.width - 6, r.height - 6, 8);
        }
        lbl.title.setText(compact ? bin.shortLabel : bin.name);
        lbl.count.setText(`${bin.recruits.length}/${bin.capacity}`);
        const cols = bin.kind === "arban" ? compact ? 5 : 10 : compact ? 3 : 6;
        const rows = Math.ceil(bin.capacity / cols);
        const slotPadX = 10;
        const topOffset = compact ? 30 : 34;
        const bottomOffset = compact ? 24 : 30;
        const availW = r.width - slotPadX * 2;
        const availH = Math.max(24, r.height - topOffset - bottomOffset);
        const gap = compact ? 4 : 6;
        const slotW = Math.min(28, (availW - gap * (cols - 1)) / cols);
        const slotH = Math.min(28, (availH - gap * (rows - 1)) / rows);
        const startX = r.x + (r.width - (slotW * cols + gap * (cols - 1))) * 0.5;
        const startY = r.y + topOffset + (availH - (slotH * rows + gap * (rows - 1))) * 0.5;
        for (let s = 0; s < bin.capacity; s++) {
          const col = s % cols;
          const row = Math.floor(s / cols);
          const sx = startX + col * (slotW + gap);
          const sy = startY + row * (slotH + gap);
          const rec = bin.recruits[s];
          if (rec) {
            g.fillStyle(CLANS[rec.clan].colorNum, 0.94);
            g.fillRoundedRect(sx, sy, slotW, slotH, 4);
            g.lineStyle(1.5, 2826520, 0.85);
            g.strokeRoundedRect(sx, sy, slotW, slotH, 4);
            if (rec.hasHorse) {
              g.fillStyle(16308604, 1);
              g.fillCircle(sx + slotW - 5, sy + 5, 3.2);
            }
          } else {
            g.fillStyle(14273712, 0.6);
            g.fillRoundedRect(sx, sy, slotW, slotH, 4);
            g.lineStyle(1, 9141094, 0.55);
            g.strokeRoundedRect(sx, sy, slotW, slotH, 4);
          }
        }
        if (bin.kind === "arban") {
          const distinct = CLAN_IDS.filter((c) => bin.clanCounts[c] > 0).length;
          const maxClan = Math.max(...CLAN_IDS.map((c) => bin.clanCounts[c]));
          if (maxClan >= 4) {
            lbl.status.setText("Factionalism Risk!").setColor("#A83E32");
          } else if (distinct >= 3) {
            lbl.status.setText(`Harmony: ${distinct} Clans`).setColor("#2E643D");
          } else {
            lbl.status.setText(`Mix Clans (${distinct} active)`).setColor("#5A4A3A");
          }
        } else {
          const horses = bin.recruits.filter((rec) => rec.hasHorse).length;
          if (bin.recruits.length >= bin.capacity - 1) {
            lbl.status.setText("Near Overflow!").setColor("#A83E32");
          } else {
            lbl.status.setText(`Horses Ready: ${horses}`).setColor("#7D4A18");
          }
        }
      }
    }
    syncTiles() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const tile of this.sim.tiles) {
        activeIds.add(tile.id);
        let visual = this.tileVisuals.get(tile.id);
        if (!visual) {
          visual = this.createTileVisual(tile);
          this.tileVisuals.set(tile.id, visual);
        }
        const pos = this.getTilePosition(tile);
        visual.container.setPosition(pos.x, pos.y);
      }
      for (const [id, visual] of this.tileVisuals.entries()) {
        if (!activeIds.has(id)) {
          visual.container.destroy();
          this.tileVisuals.delete(id);
        }
      }
    }
    createTileVisual(tile) {
      const container = this.add.container(0, 0);
      container.setScale(this.layout.tileSize / 64);
      const wood = this.add.image(0, 0, "wood_tile").setScale(0.25);
      container.add(wood);
      const g = this.add.graphics();
      const clanInfo = CLANS[tile.clan];
      g.fillStyle(clanInfo.colorNum, 0.95);
      g.fillRoundedRect(-24, -24, 48, 16, { tl: 4, tr: 4, bl: 0, br: 0 });
      g.lineStyle(1.5, 2826520, 0.9);
      g.strokeRoundedRect(-24, -24, 48, 48, 4);
      this.drawClanEmblem(g, tile.clan, 0, -16);
      this.drawRoleIcon(g, tile.role, 0, 7);
      if (tile.hasHorse) {
        g.fillStyle(14262578, 1);
        g.fillCircle(20, -20, 9);
        g.lineStyle(1.5, 2826520, 1);
        g.strokeCircle(20, -20, 9);
        g.lineStyle(2, 2826520, 1);
        g.beginPath();
        g.arc(20, -20, 4.5, Math.PI * 0.85, Math.PI * 2.15, false);
        g.strokePath();
      }
      container.add(g);
      const roleLbl = this.add.text(0, 21, ROLES[tile.role].label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "9px",
        fontStyle: "bold",
        color: "#2B2118"
      }).setOrigin(0.5, 0.5);
      container.add(roleLbl);
      this.tileLayer.add(container);
      return { container, id: tile.id };
    }
    drawClanEmblem(g, clan, cx, cy) {
      g.fillStyle(16775404, 0.95);
      if (clan === "falcon") {
        g.fillTriangle(cx - 10, cy + 3, cx, cy - 5, cx + 10, cy + 3);
        g.fillStyle(CLANS.falcon.colorNum, 1);
        g.fillTriangle(cx - 5, cy + 3, cx, cy - 1, cx + 5, cy + 3);
      } else if (clan === "wolf") {
        g.fillPoints(
          [
            new import_phaser.default.Math.Vector2(cx - 7, cy + 4),
            new import_phaser.default.Math.Vector2(cx - 5, cy - 5),
            new import_phaser.default.Math.Vector2(cx, cy - 1),
            new import_phaser.default.Math.Vector2(cx + 5, cy - 5),
            new import_phaser.default.Math.Vector2(cx + 7, cy + 4)
          ],
          true
        );
      } else if (clan === "stag") {
        g.lineStyle(2, 16775404, 0.95);
        g.beginPath();
        g.moveTo(cx, cy + 5);
        g.lineTo(cx, cy - 4);
        g.moveTo(cx, cy + 1);
        g.lineTo(cx - 7, cy - 4);
        g.moveTo(cx, cy + 1);
        g.lineTo(cx + 7, cy - 4);
        g.strokePath();
      } else {
        g.fillCircle(cx, cy, 4.5);
        g.lineStyle(1.5, 16775404, 0.95);
        for (let a = 0; a < 8; a++) {
          const ang = a * Math.PI / 4;
          g.beginPath();
          g.moveTo(cx + Math.cos(ang) * 5.5, cy + Math.sin(ang) * 5.5);
          g.lineTo(cx + Math.cos(ang) * 8, cy + Math.sin(ang) * 8);
          g.strokePath();
        }
      }
    }
    drawRoleIcon(g, role, cx, cy) {
      g.lineStyle(2, 2826520, 0.92);
      g.fillStyle(2826520, 0.92);
      if (role === "rider") {
        g.beginPath();
        g.moveTo(cx - 10, cy + 5);
        g.lineTo(cx + 9, cy - 6);
        g.strokePath();
        g.fillTriangle(cx + 11, cy - 7, cx + 4, cy - 7, cx + 8, cy - 1);
        g.strokeCircle(cx - 5, cy + 3, 4);
      } else if (role === "archer") {
        g.beginPath();
        g.arc(cx - 2, cy, 8, -Math.PI * 0.45, Math.PI * 0.45, false);
        g.strokePath();
        g.beginPath();
        g.moveTo(cx - 9, cy);
        g.lineTo(cx + 10, cy);
        g.strokePath();
        g.fillTriangle(cx + 11, cy, cx + 6, cy - 3, cx + 6, cy + 3);
      } else {
        g.strokeCircle(cx, cy, 7.5);
        g.beginPath();
        g.moveTo(cx - 7, cy);
        g.lineTo(cx + 7, cy);
        g.moveTo(cx, cy - 7);
        g.lineTo(cx, cy + 7);
        g.strokePath();
      }
    }
    spawnFloater(x, y, message, color, size) {
      const text = this.add.text(x, y, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: `${size}px`,
        fontStyle: "bold",
        color,
        stroke: "#F6EEDB",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(30);
      this.fxLayer.add(text);
      this.floaters.push({ text, vy: -34, life: 1.45, maxLife: 1.45 });
    }
    spawnSealBurst(x, y) {
      const seal = this.add.image(x, y, "decimal_seal").setScale(0.12).setDepth(28).setAlpha(0.95);
      this.tweens.add({
        targets: seal,
        scale: 0.34,
        alpha: 0,
        duration: 650,
        ease: "Cubic.Out",
        onComplete: () => seal.destroy()
      });
    }
    updateFloaters(dt) {
      for (let i = this.floaters.length - 1; i >= 0; i--) {
        const f = this.floaters[i];
        f.life -= dt;
        f.text.y += f.vy * dt;
        f.text.setAlpha(Math.max(0, f.life / f.maxLife));
        if (f.life <= 0) {
          f.text.destroy();
          this.floaters.splice(i, 1);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/matrixSim.ts
  function createEmptyBin(index, name, shortLabel, kind, capacity) {
    return {
      index,
      name,
      shortLabel,
      kind,
      capacity,
      recruits: [],
      clanCounts: { falcon: 0, wolf: 0, stag: 0, sun: 0 },
      tension: 0,
      warningActive: false
    };
  }
  function createInitialStats() {
    return {
      arbansCompleted: 0,
      harmoniousArbans: 0,
      jagunsFormed: 0,
      mingghansFormed: 0,
      tumensFormed: 0,
      tributesCompleted: 0,
      tributesMissed: 0,
      factionalismPenalties: 0,
      overflowPenalties: 0,
      recruitsSorted: 0
    };
  }
  var MatrixSim = class extends eventemitter3_default {
    screen = "title";
    score = 0;
    lives = 4;
    maxLives = 4;
    targetArbans = 6;
    endlessMode = false;
    victory = false;
    paused = false;
    gate1ToBin0 = true;
    gate2ToBin1 = true;
    tiles = [];
    bins;
    activeTribute = null;
    tutorial = {
      active: false,
      stepIndex: 0,
      completed: false,
      waitingForAction: false
    };
    stats = createInitialStats();
    nextTileId = 1;
    nextTributeId = 1;
    spawnTimer = 0.8;
    tributeCooldown = 8;
    tutorialArbanCount = 0;
    seenConcepts = /* @__PURE__ */ new Set();
    rngState = 1351;
    lastSpawnClan = null;
    previewSpawnTimer = 0.5;
    constructor() {
      super();
      this.bins = [
        createEmptyBin(0, "Arban Alpha", "Arban 1", "arban", 10),
        createEmptyBin(1, "Arban Beta", "Arban 2", "arban", 10),
        createEmptyBin(2, "Horse-Relay Reserve", "Reserve 3", "reserve", 6)
      ];
      this.seedTitlePreview();
    }
    rand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967296;
    }
    get activeBin() {
      if (this.gate1ToBin0) return 0;
      return this.gate2ToBin1 ? 1 : 2;
    }
    seedTitlePreview() {
      this.tiles = [];
      for (let i = 0; i < 3; i++) {
        this.tiles.push({
          id: this.nextTileId++,
          clan: CLAN_IDS[i % CLAN_IDS.length],
          role: ROLE_IDS[i % ROLE_IDS.length],
          hasHorse: i === 1,
          progress: 0.14 + i * 0.28,
          decidedGate1: i > 0,
          decidedGate2: i > 1,
          targetBin: i % 3,
          speed: 0.13
        });
      }
    }
    startShift(showTutorial) {
      this.screen = "playing";
      this.score = 0;
      this.lives = this.maxLives;
      this.targetArbans = 6;
      this.endlessMode = false;
      this.victory = false;
      this.paused = false;
      this.gate1ToBin0 = true;
      this.gate2ToBin1 = true;
      this.tiles = [];
      this.bins = [
        createEmptyBin(0, "Arban Alpha", "Arban 1", "arban", 10),
        createEmptyBin(1, "Arban Beta", "Arban 2", "arban", 10),
        createEmptyBin(2, "Horse-Relay Reserve", "Reserve 3", "reserve", 6)
      ];
      this.activeTribute = null;
      this.stats = createInitialStats();
      this.spawnTimer = 0.7;
      this.tributeCooldown = 7.5;
      this.tutorialArbanCount = 0;
      this.seenConcepts.clear();
      if (showTutorial) {
        this.tutorial = {
          active: true,
          stepIndex: 0,
          completed: false,
          waitingForAction: true
        };
        this.paused = true;
      } else {
        this.tutorial = {
          active: false,
          stepIndex: 4,
          completed: true,
          waitingForAction: false
        };
        this.spawnRecruit();
      }
      this.emit("tutorial_update", { ...this.tutorial });
      this.emit("gate_changed", {
        activeBin: this.activeBin,
        gate1ToBin0: this.gate1ToBin0,
        gate2ToBin1: this.gate2ToBin1
      });
      this.emitSnapshot();
    }
    continueEndless() {
      if (this.screen !== "gameover" || !this.victory) return;
      this.screen = "playing";
      this.endlessMode = true;
      this.targetArbans = 12;
      this.victory = false;
      this.paused = false;
      this.emitSnapshot();
    }
    advanceTutorialManual() {
      if (!this.tutorial.active) return;
      if (this.tutorial.stepIndex === 0) {
        this.tutorial.stepIndex = 1;
        this.paused = false;
        this.spawnRecruit();
        this.spawnTimer = 2.6;
        this.emit("tutorial_update", { ...this.tutorial });
        this.emitSnapshot();
      }
    }
    skipTutorial() {
      if (!this.tutorial.active) return;
      this.tutorial.active = false;
      this.tutorial.completed = true;
      this.tutorial.waitingForAction = false;
      this.paused = false;
      if (this.tiles.length === 0) {
        this.spawnRecruit();
      }
      this.emit("tutorial_update", { ...this.tutorial });
      this.emitSnapshot();
    }
    setPaused(val) {
      if (this.screen !== "playing") return;
      this.paused = val;
      this.emitSnapshot();
    }
    selectBin(binIndex) {
      if (binIndex === 0) {
        this.gate1ToBin0 = true;
      } else if (binIndex === 1) {
        this.gate1ToBin0 = false;
        this.gate2ToBin1 = true;
      } else {
        this.gate1ToBin0 = false;
        this.gate2ToBin1 = false;
      }
      this.emit("gate_changed", {
        activeBin: this.activeBin,
        gate1ToBin0: this.gate1ToBin0,
        gate2ToBin1: this.gate2ToBin1
      });
      if (this.tutorial.active && this.tutorial.stepIndex === 1 && binIndex === 1) {
        this.tutorial.stepIndex = 2;
        this.tutorialArbanCount = 0;
        this.emit("tutorial_update", { ...this.tutorial });
      }
      this.emitSnapshot();
    }
    toggleGate(gateIndex) {
      if (gateIndex === 1) {
        this.gate1ToBin0 = !this.gate1ToBin0;
      } else {
        if (this.gate1ToBin0) {
          this.gate1ToBin0 = false;
        }
        this.gate2ToBin1 = !this.gate2ToBin1;
      }
      this.selectBin(this.activeBin);
    }
    clearReserve() {
      const reserve = this.bins[2];
      if (this.screen !== "playing" || reserve.recruits.length === 0) return false;
      const count = reserve.recruits.length;
      reserve.recruits = [];
      reserve.clanCounts = { falcon: 0, wolf: 0, stag: 0, sun: 0 };
      reserve.tension = 0;
      reserve.warningActive = false;
      this.score = Math.max(0, this.score - 15);
      this.emit("reserve_cleared", count);
      this.emitSnapshot();
      return true;
    }
    step(dt) {
      if (dt <= 0) return;
      if (this.screen === "title") {
        this.stepTitlePreview(dt);
        return;
      }
      if (this.screen !== "playing" || this.paused) {
        return;
      }
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnRecruit();
        const baseInterval = this.tutorial.active ? 3 : Math.max(1.42, 2.35 - this.stats.arbansCompleted * 0.11);
        this.spawnTimer = baseInterval;
      }
      if (!this.tutorial.active) {
        if (this.activeTribute) {
          this.activeTribute.timeRemaining -= dt;
          if (this.activeTribute.timeRemaining <= 0) {
            const missed = this.activeTribute;
            this.activeTribute = null;
            this.stats.tributesMissed++;
            this.score = Math.max(0, this.score - 25);
            this.tributeCooldown = 9;
            this.emit("tribute_missed", missed);
            this.emitSnapshot();
          }
        } else {
          this.tributeCooldown -= dt;
          if (this.tributeCooldown <= 0) {
            this.spawnTributeOrder();
          }
        }
      }
      const arrived = [];
      for (const tile of this.tiles) {
        const speedMult = this.tutorial.active ? 0.78 : 1;
        tile.progress += tile.speed * speedMult * dt;
        if (!tile.decidedGate1 && tile.progress >= 0.36) {
          tile.decidedGate1 = true;
          if (this.gate1ToBin0) {
            tile.targetBin = 0;
            tile.decidedGate2 = true;
          }
        }
        if (!tile.decidedGate2 && tile.progress >= 0.66) {
          tile.decidedGate2 = true;
          tile.targetBin = this.gate2ToBin1 ? 1 : 2;
        }
        if (tile.progress >= 1) {
          arrived.push(tile);
        }
      }
      if (arrived.length > 0) {
        const arrivedIds = new Set(arrived.map((t) => t.id));
        this.tiles = this.tiles.filter((t) => !arrivedIds.has(t.id));
        for (const tile of arrived) {
          this.deliverTileToBin(tile);
        }
        this.emitSnapshot();
      }
    }
    stepTitlePreview(dt) {
      this.previewSpawnTimer -= dt;
      if (this.previewSpawnTimer <= 0 && this.tiles.length < 4) {
        this.previewSpawnTimer = 2.1;
        const clan = CLAN_IDS[Math.floor(this.rand() * CLAN_IDS.length)];
        const role = ROLE_IDS[Math.floor(this.rand() * ROLE_IDS.length)];
        this.tiles.push({
          id: this.nextTileId++,
          clan,
          role,
          hasHorse: this.rand() < 0.35,
          progress: 0,
          decidedGate1: false,
          decidedGate2: false,
          targetBin: 0,
          speed: 0.14
        });
      }
      for (const tile of this.tiles) {
        tile.progress += tile.speed * dt;
        if (!tile.decidedGate1 && tile.progress >= 0.36) {
          tile.decidedGate1 = true;
          const goBin0 = this.rand() < 0.34;
          this.gate1ToBin0 = goBin0;
          if (goBin0) {
            tile.targetBin = 0;
            tile.decidedGate2 = true;
          }
        }
        if (!tile.decidedGate2 && tile.progress >= 0.66) {
          tile.decidedGate2 = true;
          const goBin1 = this.rand() < 0.55;
          this.gate2ToBin1 = goBin1;
          tile.targetBin = goBin1 ? 1 : 2;
        }
      }
      this.tiles = this.tiles.filter((t) => t.progress < 1);
    }
    spawnRecruit() {
      let clan;
      if (this.lastSpawnClan && this.rand() < 0.34) {
        clan = this.lastSpawnClan;
      } else {
        clan = CLAN_IDS[Math.floor(this.rand() * CLAN_IDS.length)];
      }
      this.lastSpawnClan = clan;
      let role = ROLE_IDS[Math.floor(this.rand() * ROLE_IDS.length)];
      let hasHorse = this.rand() < 0.36;
      if (this.activeTribute && this.rand() < 0.42) {
        if (this.activeTribute.requiredRole) {
          role = this.activeTribute.requiredRole;
        }
        if (this.activeTribute.requiredHorses > 0 && this.rand() < 0.65) {
          hasHorse = true;
        }
      }
      const baseSpeed = Math.min(0.215, 0.155 + this.stats.arbansCompleted * 8e-3);
      const tile = {
        id: this.nextTileId++,
        clan,
        role,
        hasHorse,
        progress: 0,
        decidedGate1: false,
        decidedGate2: false,
        targetBin: this.activeBin,
        speed: baseSpeed
      };
      this.tiles.push(tile);
      this.emit("tile_spawned", tile);
    }
    deliverTileToBin(tile) {
      const bin = this.bins[tile.targetBin];
      this.stats.recruitsSorted++;
      this.emit("tile_routed", { tile, binIndex: tile.targetBin });
      if (bin.kind === "reserve") {
        this.deliverToReserve(bin, tile);
      } else {
        this.deliverToArban(bin, tile);
      }
      if (this.tutorial.active) {
        if (this.tutorial.stepIndex === 2 && bin.kind === "arban") {
          this.tutorialArbanCount++;
          if (this.tutorialArbanCount >= 3) {
            this.tutorial.stepIndex = 3;
            this.emit("tutorial_update", { ...this.tutorial });
          }
        } else if (this.tutorial.stepIndex === 3 && bin.kind === "reserve") {
          this.tutorial.active = false;
          this.tutorial.completed = true;
          this.tutorial.waitingForAction = false;
          this.tributeCooldown = 2;
          this.emit("tutorial_update", { ...this.tutorial });
        }
      }
    }
    deliverToArban(bin, tile) {
      bin.recruits.push({ clan: tile.clan, role: tile.role, hasHorse: tile.hasHorse });
      bin.clanCounts[tile.clan]++;
      this.score += 10;
      let maxClan = tile.clan;
      let maxCount = 0;
      for (const c of CLAN_IDS) {
        if (bin.clanCounts[c] > maxCount) {
          maxCount = bin.clanCounts[c];
          maxClan = c;
        }
      }
      bin.tension = Math.min(1, Math.max(0, (maxCount - 2) / 3));
      if (maxCount >= 5) {
        this.stats.factionalismPenalties++;
        this.score = Math.max(0, this.score - 40);
        this.lives = Math.max(0, this.lives - 1);
        let removed = 0;
        bin.recruits = bin.recruits.filter((r) => {
          if (r.clan === maxClan && removed < 2) {
            removed++;
            return false;
          }
          return true;
        });
        bin.clanCounts[maxClan] = Math.max(0, bin.clanCounts[maxClan] - removed);
        bin.tension = 0.5;
        bin.warningActive = true;
        this.emit("factionalism_penalty", { binIndex: bin.index, clan: maxClan });
        this.triggerConceptOnce("factionalism");
        if (this.lives <= 0) {
          this.endShift(false);
          return;
        }
      } else if (maxCount === 4) {
        bin.warningActive = true;
        this.emit("tension_warning", { binIndex: bin.index, reason: "factionalism" });
        this.triggerConceptOnce("factionalism");
      } else {
        bin.warningActive = false;
      }
      if (bin.recruits.length >= bin.capacity) {
        const distinctClans = CLAN_IDS.filter((c) => bin.clanCounts[c] > 0).length;
        const harmonious = distinctClans >= 3 && maxCount <= 4;
        const favorAwarded = harmonious ? 150 : 75;
        this.score += favorAwarded;
        this.stats.arbansCompleted++;
        if (harmonious) {
          this.stats.harmoniousArbans++;
        }
        bin.recruits = [];
        bin.clanCounts = { falcon: 0, wolf: 0, stag: 0, sun: 0 };
        bin.tension = 0;
        bin.warningActive = false;
        this.emit("arban_complete", {
          binIndex: bin.index,
          harmonious,
          favorAwarded,
          totalArbans: this.stats.arbansCompleted
        });
        if (this.stats.arbansCompleted % 3 === 0) {
          this.stats.jagunsFormed++;
          this.score += 250;
          this.emit("promotion", {
            tier: "jagun",
            count: this.stats.jagunsFormed,
            favorAwarded: 250
          });
          if (this.stats.jagunsFormed === 1) {
            this.triggerConceptOnce("jagun");
          }
        }
        if (this.stats.arbansCompleted === 6) {
          this.stats.mingghansFormed++;
          this.score += 500;
          this.emit("promotion", {
            tier: "mingghan",
            count: this.stats.mingghansFormed,
            favorAwarded: 500
          });
          if (!this.endlessMode) {
            this.endShift(true);
            return;
          }
        } else if (this.endlessMode && this.stats.arbansCompleted === 12) {
          this.stats.tumensFormed++;
          this.score += 1e3;
          this.emit("promotion", {
            tier: "tumen",
            count: this.stats.tumensFormed,
            favorAwarded: 1e3
          });
          this.triggerConceptOnce("tumen");
          this.endShift(true);
          return;
        }
      }
    }
    deliverToReserve(bin, tile) {
      if (bin.recruits.length >= bin.capacity) {
        const dropped = bin.recruits.shift();
        if (dropped) {
          bin.clanCounts[dropped.clan] = Math.max(0, bin.clanCounts[dropped.clan] - 1);
        }
        bin.recruits.push({ clan: tile.clan, role: tile.role, hasHorse: tile.hasHorse });
        bin.clanCounts[tile.clan]++;
        this.stats.overflowPenalties++;
        this.score = Math.max(0, this.score - 30);
        this.lives = Math.max(0, this.lives - 1);
        bin.tension = 1;
        bin.warningActive = true;
        this.emit("overflow_penalty", { binIndex: 2 });
        if (this.lives <= 0) {
          this.endShift(false);
          return;
        }
      } else {
        bin.recruits.push({ clan: tile.clan, role: tile.role, hasHorse: tile.hasHorse });
        bin.clanCounts[tile.clan]++;
        this.score += 5;
        bin.tension = Math.max(0, (bin.recruits.length - 3) / 3);
        if (bin.recruits.length === bin.capacity - 1) {
          bin.warningActive = true;
          this.emit("tension_warning", { binIndex: 2, reason: "overflow" });
        } else {
          bin.warningActive = false;
        }
      }
      this.checkTributeFulfillment();
    }
    spawnTributeOrder() {
      const templates = [
        { title: "Express Horse-Relay", role: "rider", roleCount: 2, horses: 1, duration: 28, reward: 160 },
        { title: "Steppe Post Supply", role: "supply", roleCount: 2, horses: 1, duration: 28, reward: 165 },
        { title: "Frontier Scout Quota", role: "archer", roleCount: 2, horses: 0, duration: 25, reward: 140 },
        { title: "Urgent Remount Tribute", role: null, roleCount: 0, horses: 2, duration: 26, reward: 175 }
      ];
      const tpl = templates[Math.floor(this.rand() * templates.length)];
      this.activeTribute = {
        id: this.nextTributeId++,
        title: tpl.title,
        requiredRole: tpl.role,
        requiredRoleCount: tpl.roleCount,
        requiredHorses: tpl.horses,
        timeRemaining: tpl.duration,
        duration: tpl.duration,
        rewardFavor: tpl.reward,
        fulfilled: false
      };
      this.emit("tribute_new", { ...this.activeTribute });
      this.triggerConceptOnce("tribute");
      this.checkTributeFulfillment();
      this.emitSnapshot();
    }
    checkTributeFulfillment() {
      const order = this.activeTribute;
      if (!order || order.fulfilled) return;
      const reserve = this.bins[2];
      const roleCount = order.requiredRole ? reserve.recruits.filter((r) => r.role === order.requiredRole).length : 0;
      const horseCount = reserve.recruits.filter((r) => r.hasHorse).length;
      if (roleCount >= order.requiredRoleCount && horseCount >= order.requiredHorses) {
        order.fulfilled = true;
        let rolesLeft = order.requiredRoleCount;
        let horsesLeft = order.requiredHorses;
        const kept = [];
        for (const r of reserve.recruits) {
          const matchesRole = order.requiredRole && r.role === order.requiredRole && rolesLeft > 0;
          const matchesHorse = r.hasHorse && horsesLeft > 0;
          if (matchesRole || matchesHorse) {
            if (matchesRole) rolesLeft--;
            if (matchesHorse) horsesLeft--;
          } else {
            kept.push(r);
          }
        }
        reserve.recruits = kept;
        reserve.clanCounts = { falcon: 0, wolf: 0, stag: 0, sun: 0 };
        for (const r of kept) {
          reserve.clanCounts[r.clan]++;
        }
        reserve.tension = Math.max(0, (reserve.recruits.length - 3) / 3);
        reserve.warningActive = reserve.recruits.length >= reserve.capacity - 1;
        const speedBonus = Math.round(order.timeRemaining / order.duration * 40);
        const totalFavor = order.rewardFavor + speedBonus;
        this.score += totalFavor;
        this.stats.tributesCompleted++;
        this.activeTribute = null;
        this.tributeCooldown = 11;
        this.emit("tribute_complete", { order, favorAwarded: totalFavor });
        this.emitSnapshot();
      }
    }
    triggerConceptOnce(key) {
      if (this.seenConcepts.has(key)) return;
      this.seenConcepts.add(key);
      this.paused = true;
      this.emit("concept_trigger", key);
    }
    endShift(victory) {
      this.screen = "gameover";
      this.victory = victory;
      this.paused = true;
      this.emit("shift_end", { victory, stats: { ...this.stats }, score: this.score });
      this.emitSnapshot();
    }
    getSnapshot() {
      return {
        screen: this.screen,
        score: this.score,
        lives: this.lives,
        maxLives: this.maxLives,
        targetArbans: this.targetArbans,
        endlessMode: this.endlessMode,
        victory: this.victory,
        paused: this.paused,
        activeBin: this.activeBin,
        gate1ToBin0: this.gate1ToBin0,
        gate2ToBin1: this.gate2ToBin1,
        recruitsOnTrack: this.tiles.length,
        bins: this.bins.map((b) => ({
          count: b.recruits.length,
          capacity: b.capacity,
          tension: Math.round(b.tension * 100) / 100
        })),
        activeTribute: this.activeTribute ? { ...this.activeTribute } : null,
        tutorialStep: this.tutorial.stepIndex,
        tutorialActive: this.tutorial.active,
        stats: { ...this.stats },
        player: {
          x: this.activeBin * 100,
          y: 0,
          activeBin: this.activeBin
        }
      };
    }
    emitSnapshot() {
      this.emit("state_change", this.getSnapshot());
    }
  };

  // src/ui/overlay.ts
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    highScore: 0,
    tutorialSeen: false,
    bestArbans: 0
  };
  var SAVE_KEY = "steppe_decimal_matrix_save_v1";
  var UIOverlay = class {
    sim;
    audio;
    saveData = { ...DEFAULT_SAVE };
    // DOM refs
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    hudScore = document.getElementById("hud-score");
    hudSeals = document.getElementById("hud-seals");
    hudArbans = document.getElementById("hud-arbans");
    hudJaguns = document.getElementById("hud-jaguns");
    hudMingghans = document.getElementById("hud-mingghans");
    rankJagun = document.getElementById("rank-jagun");
    rankMingghan = document.getElementById("rank-mingghan");
    controlHint = document.getElementById("control-hint");
    tributeBar = document.getElementById("tribute-bar");
    tributeTitle = document.getElementById("tribute-title");
    tributeReq = document.getElementById("tribute-req");
    tributeFill = document.getElementById("tribute-timer-fill");
    tensionVignette = document.getElementById("tension-vignette");
    titleOverlay = document.getElementById("title-overlay");
    titleBest = document.getElementById("title-best");
    tutorialCard = document.getElementById("tutorial-card");
    tutStepTag = document.getElementById("tut-step-tag");
    tutTitle = document.getElementById("tut-title");
    tutBody = document.getElementById("tut-body");
    tutPrompt = document.getElementById("tut-prompt");
    tutVocabRow = document.getElementById("tut-vocab-row");
    tutNextBtn = document.getElementById("tut-next-btn");
    tutSkipBtn = document.getElementById("tut-skip-btn");
    conceptModal = document.getElementById("concept-modal");
    conceptKicker = document.getElementById("concept-kicker");
    conceptTitle = document.getElementById("concept-title");
    conceptBody = document.getElementById("concept-body");
    conceptRealWorld = document.getElementById("concept-realworld");
    conceptVocab = document.getElementById("concept-vocab");
    conceptOkBtn = document.getElementById("concept-ok-btn");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryList = document.getElementById("glossary-list");
    glossaryCloseBtn = document.getElementById("glossary-close-btn");
    summaryModal = document.getElementById("summary-modal");
    summaryKicker = document.getElementById("summary-kicker");
    summaryTitle = document.getElementById("summary-title");
    summaryBody = document.getElementById("summary-body");
    sumScore = document.getElementById("sum-score");
    sumArbans = document.getElementById("sum-arbans");
    sumTributes = document.getElementById("sum-tributes");
    sumHarmony = document.getElementById("sum-harmony");
    summaryTakeaway = document.getElementById("summary-takeaway");
    btnReplay = document.getElementById("btn-replay");
    btnEndless = document.getElementById("btn-endless");
    btnStart = document.getElementById("btn-start");
    btnTitleGlossary = document.getElementById("btn-title-glossary");
    btnGlossary = document.getElementById("btn-glossary");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    dispatchBtn = document.getElementById("dispatch-btn");
    wasPausedBeforeGlossary = false;
    tensionTimer = null;
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.updateDeviceHints();
      this.populateGlossary();
      this.bindControls();
      this.bindSimEvents();
      void this.hydrateSave();
    }
    async hydrateSave() {
      const loaded = await loadState(SAVE_KEY, DEFAULT_SAVE);
      this.saveData = {
        ...DEFAULT_SAVE,
        ...loaded,
        highScore: Number.isFinite(loaded?.highScore) ? loaded.highScore : 0,
        bestArbans: Number.isFinite(loaded?.bestArbans) ? loaded.bestArbans : 0,
        tutorialSeen: Boolean(loaded?.tutorialSeen)
      };
      this.refreshTitleBest();
    }
    persistSave() {
      void saveState(SAVE_KEY, this.saveData);
    }
    refreshTitleBest() {
      if (this.saveData.highScore > 0) {
        this.titleBest.textContent = `Best Imperial Favor: ${this.saveData.highScore}`;
        this.titleBest.classList.remove("hidden");
      } else {
        this.titleBest.classList.add("hidden");
      }
    }
    updateDeviceHints() {
      const coarse = window.matchMedia?.("(pointer: coarse)").matches;
      this.controlHint.textContent = coarse ? "Tap any Gate lever or Unit Bin to route recruits" : "Click a Gate or Bin (or press 1 / 2 / 3) to route recruits";
      this.btnMute.textContent = this.audio.isMuted() ? "Sound: Off" : "Sound: On";
    }
    bindControls() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("ui");
        this.titleOverlay.classList.add("hidden");
        this.summaryModal.classList.add("hidden");
        this.sim.startShift(!this.saveData.tutorialSeen);
      });
      this.btnTitleGlossary.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("ui");
        this.openGlossary();
      });
      this.btnGlossary.addEventListener("click", () => {
        this.audio.playSfx("ui");
        this.openGlossary();
      });
      this.glossaryCloseBtn.addEventListener("click", () => {
        this.audio.playSfx("ui");
        this.closeGlossary();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.playSfx("ui");
        this.sim.setPaused(!this.sim.paused);
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
        if (!muted) this.audio.playSfx("ui");
      });
      this.dispatchBtn.addEventListener("click", () => {
        if (this.sim.clearReserve()) {
          this.audio.playSfx("gate");
        }
      });
      this.tutNextBtn.addEventListener("click", () => {
        this.audio.playSfx("ui");
        this.sim.advanceTutorialManual();
      });
      this.tutSkipBtn.addEventListener("click", () => {
        this.audio.playSfx("ui");
        this.saveData.tutorialSeen = true;
        this.persistSave();
        this.sim.skipTutorial();
      });
      this.conceptOkBtn.addEventListener("click", () => {
        this.audio.playSfx("ui");
        this.conceptModal.classList.add("hidden");
        if (this.sim.screen === "playing") {
          this.sim.setPaused(false);
        }
      });
      this.btnReplay.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("ui");
        this.summaryModal.classList.add("hidden");
        this.sim.startShift(false);
      });
      this.btnEndless.addEventListener("click", () => {
        this.audio.playSfx("promote");
        this.summaryModal.classList.add("hidden");
        this.sim.continueEndless();
      });
    }
    bindSimEvents() {
      this.sim.on("state_change", (snap) => this.renderHud(snap));
      this.sim.on("tile_routed", () => {
        this.audio.playSfx("clack");
      });
      this.sim.on("arban_complete", () => {
        this.audio.playSfx("arban");
      });
      this.sim.on("promotion", () => {
        this.audio.playSfx("promote");
      });
      this.sim.on("tribute_complete", () => {
        this.audio.playSfx("tribute");
      });
      this.sim.on("tension_warning", () => {
        this.audio.playSfx("tension", { volume: 0.7 });
        this.flashTension();
      });
      this.sim.on("factionalism_penalty", () => {
        this.audio.playSfx("tension", { volume: 1 });
        this.flashTension();
      });
      this.sim.on("overflow_penalty", () => {
        this.audio.playSfx("tension", { volume: 1 });
        this.flashTension();
      });
      this.sim.on("concept_trigger", (key) => {
        this.openConceptPopup(key);
      });
      this.sim.on("tutorial_update", (tut) => {
        if (tut.active) {
          this.hudBottom.classList.add("hidden");
          this.renderTutorial(tut.stepIndex);
        } else {
          this.tutorialCard.classList.add("hidden");
          if (this.sim.screen === "playing") {
            this.hudBottom.classList.remove("hidden");
          }
          if (tut.completed && !this.saveData.tutorialSeen) {
            this.saveData.tutorialSeen = true;
            this.persistSave();
          }
        }
      });
      this.sim.on("shift_end", ({ victory, stats, score }) => {
        if (score > this.saveData.highScore) {
          this.saveData.highScore = score;
        }
        if (stats.arbansCompleted > this.saveData.bestArbans) {
          this.saveData.bestArbans = stats.arbansCompleted;
        }
        this.persistSave();
        this.refreshTitleBest();
        this.renderSummary(victory, score, stats);
      });
    }
    renderHud(snap) {
      const playing = snap.screen === "playing";
      this.hudTop.classList.toggle("hidden", !playing);
      this.hudBottom.classList.toggle("hidden", !playing || snap.tutorialActive);
      if (!playing) {
        this.tributeBar.classList.add("hidden");
        this.tutorialCard.classList.add("hidden");
        return;
      }
      this.hudScore.textContent = String(snap.score);
      this.hudArbans.textContent = `${snap.stats.arbansCompleted}/${snap.targetArbans}`;
      this.hudJaguns.textContent = String(snap.stats.jagunsFormed);
      this.hudMingghans.textContent = String(snap.stats.mingghansFormed);
      this.rankJagun.classList.toggle("active", snap.stats.jagunsFormed > 0);
      this.rankMingghan.classList.toggle("active", snap.stats.mingghansFormed > 0);
      const dots = this.hudSeals.querySelectorAll(".seal-dot");
      dots.forEach((dot, idx) => {
        dot.classList.toggle("lost", idx >= snap.lives);
      });
      this.btnPause.textContent = snap.paused ? "Resume" : "Pause";
      const reserveCount = snap.bins[2]?.count ?? 0;
      this.dispatchBtn.textContent = reserveCount > 0 ? `Clear Reserve (${reserveCount})` : "Clear Reserve";
      this.dispatchBtn.disabled = reserveCount === 0;
      if (snap.activeTribute) {
        this.renderTributeBar(snap.activeTribute);
      } else {
        this.tributeBar.classList.add("hidden");
      }
    }
    updateTick() {
      if (this.sim.screen === "playing" && this.sim.activeTribute) {
        const pct = Math.max(
          0,
          Math.min(100, this.sim.activeTribute.timeRemaining / this.sim.activeTribute.duration * 100)
        );
        this.tributeFill.style.width = `${pct}%`;
        this.tributeBar.classList.toggle("urgent", pct < 32);
      }
    }
    renderTributeBar(order) {
      this.tributeBar.classList.remove("hidden");
      this.tributeTitle.textContent = `Urgent: ${order.title} (+${order.rewardFavor} Favor)`;
      const parts = [];
      if (order.requiredRole && order.requiredRoleCount > 0) {
        parts.push(`${order.requiredRoleCount} ${ROLES[order.requiredRole].plural}`);
      }
      if (order.requiredHorses > 0) {
        parts.push(`${order.requiredHorses} Relay ${order.requiredHorses === 1 ? "Horse" : "Horses"}`);
      }
      this.tributeReq.textContent = `Route to Reserve (3): ${parts.join(" + ")}`;
      const pct = Math.max(0, Math.min(100, order.timeRemaining / order.duration * 100));
      this.tributeFill.style.width = `${pct}%`;
      this.tributeBar.classList.toggle("urgent", pct < 32);
    }
    renderTutorial(stepIndex) {
      const def = TUTORIAL_STEPS[stepIndex];
      if (!def) {
        this.tutorialCard.classList.add("hidden");
        return;
      }
      this.tutorialCard.classList.remove("hidden");
      this.tutStepTag.textContent = def.stepTag;
      this.tutTitle.textContent = def.title;
      this.tutBody.textContent = def.body;
      this.tutPrompt.textContent = def.prompt;
      this.tutNextBtn.classList.toggle("hidden", !def.manualNext);
      this.tutVocabRow.innerHTML = "";
      for (const key of def.vocabKeys) {
        const entry = GLOSSARY.find((g) => g.key === key);
        if (!entry) continue;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "vocab-chip";
        chip.textContent = `? ${entry.term}`;
        chip.addEventListener("click", () => {
          this.audio.playSfx("ui");
          this.openGlossary(key);
        });
        this.tutVocabRow.appendChild(chip);
      }
    }
    openConceptPopup(key) {
      const def = CONCEPT_POPUPS[key];
      this.conceptKicker.textContent = def.kicker;
      this.conceptTitle.textContent = def.title;
      this.conceptBody.textContent = def.body;
      this.conceptRealWorld.innerHTML = `<strong>Real-World Integration:</strong> ${def.realWorld.replace(/^Real-World Connection:\s*/i, "")}`;
      this.conceptVocab.innerHTML = "";
      for (const vKey of def.vocabKeys) {
        const entry = GLOSSARY.find((g) => g.key === vKey);
        if (!entry) continue;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "vocab-chip";
        chip.textContent = `Define: ${entry.term}`;
        chip.addEventListener("click", () => {
          this.audio.playSfx("ui");
          this.openGlossary(vKey);
        });
        this.conceptVocab.appendChild(chip);
      }
      this.conceptModal.classList.remove("hidden");
    }
    populateGlossary() {
      this.glossaryList.innerHTML = "";
      for (const entry of GLOSSARY) {
        const div = document.createElement("div");
        div.className = "glossary-item";
        div.dataset.key = entry.key;
        div.innerHTML = `
        <div class="glossary-term">
          <span>${entry.term}</span>
          <span class="glossary-tag">${entry.tag}</span>
        </div>
        <p class="glossary-def">${entry.definition}</p>
        <p class="glossary-def" style="margin-top:4px; color:#366444;"><strong>Everyday Parallel:</strong> ${entry.realWorld}</p>
      `;
        this.glossaryList.appendChild(div);
      }
    }
    openGlossary(highlightKey) {
      this.wasPausedBeforeGlossary = this.sim.paused;
      if (this.sim.screen === "playing") {
        this.sim.setPaused(true);
      }
      const items = this.glossaryList.querySelectorAll(".glossary-item");
      items.forEach((el) => {
        const match = Boolean(highlightKey && el.dataset.key === highlightKey);
        el.classList.toggle("highlight", match);
        if (match) {
          setTimeout(() => el.scrollIntoView({ block: "nearest", behavior: "smooth" }), 30);
        }
      });
      this.glossaryModal.classList.remove("hidden");
    }
    closeGlossary() {
      this.glossaryModal.classList.add("hidden");
      if (this.sim.screen === "playing" && !this.wasPausedBeforeGlossary && this.conceptModal.classList.contains("hidden")) {
        this.sim.setPaused(false);
      }
    }
    renderSummary(victory, score, stats) {
      const harmonyPct = stats.arbansCompleted > 0 ? Math.round(stats.harmoniousArbans / stats.arbansCompleted * 100) : 100;
      this.summaryKicker.textContent = victory ? "Imperial Decree: Shift Complete" : "Shift Ended Early";
      if (victory && stats.tumensFormed > 0) {
        this.summaryTitle.textContent = "Tumen Matrix Mastered!";
        this.summaryBody.textContent = "You organized 12 decimal Arbans across Jagun, Mingghan, and Tumen tiers while keeping rival steppe clans unified.";
      } else if (victory) {
        this.summaryTitle.textContent = "Mingghan Unified!";
        this.summaryBody.textContent = "Your sorting gates blended four rival clans into 6 balanced Arbans (2 Jaguns \u2192 1 Mingghan), proving merit and teamwork outperform factionalism.";
      } else {
        this.summaryTitle.textContent = "Cohesion Seals Depleted";
        this.summaryBody.textContent = "Tribal factionalism or reserve overflow strained unit unity this shift. Try spreading matching clans across Arban Alpha, Arban Beta, and Reserve!";
      }
      this.sumScore.textContent = String(score);
      this.sumArbans.textContent = String(stats.arbansCompleted);
      this.sumTributes.textContent = String(stats.tributesCompleted);
      this.sumHarmony.textContent = `${harmonyPct}%`;
      this.summaryTakeaway.innerHTML = "<strong>Decimal Organization Takeaway:</strong> Grouping people by powers of 10 (10 \u2192 100 \u2192 1,000 \u2192 10,000) and mixing rival groups into shared teams makes large organizations fairer, faster, and more resilient.";
      this.btnEndless.classList.toggle("hidden", !(victory && !this.sim.endlessMode));
      this.summaryModal.classList.remove("hidden");
    }
    flashTension() {
      this.tensionVignette.classList.add("active");
      if (this.tensionTimer !== null) {
        window.clearTimeout(this.tensionTimer);
      }
      this.tensionTimer = window.setTimeout(() => {
        this.tensionVignette.classList.remove("active");
        this.tensionTimer = null;
      }, 340);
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
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new GameAudio();
    const sim = new MatrixSim();
    const ui = new UIOverlay(sim, audio);
    const scene = new MatrixScene();
    const selectBin = (bin) => {
      if (sim.screen !== "playing") return;
      audio.unlockAndStartBgm();
      audio.playSfx("gate");
      sim.selectBin(bin);
    };
    const toggleGate = (gate) => {
      if (sim.screen !== "playing") return;
      audio.unlockAndStartBgm();
      audio.playSfx("gate");
      sim.toggleGate(gate);
    };
    scene.bindExternal(sim, {
      onGateClick: toggleGate,
      onBinClick: selectBin
    });
    window.addEventListener("keydown", (ev) => {
      if (sim.screen !== "playing") return;
      if (ev.key === "1") {
        selectBin(0);
      } else if (ev.key === "2") {
        selectBin(1);
      } else if (ev.key === "3") {
        selectBin(2);
      } else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") {
        ev.preventDefault();
        const next = (sim.activeBin + 2) % 3;
        selectBin(next);
      } else if (ev.key === "ArrowDown" || ev.key === "ArrowRight" || ev.key === " ") {
        ev.preventDefault();
        const next = (sim.activeBin + 1) % 3;
        selectBin(next);
      } else if (ev.key.toLowerCase() === "p" || ev.key === "Escape") {
        sim.setPaused(!sim.paused);
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#DFD2B5",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: (g) => {
          enableTileSpriteHardwareRepeat(g);
          g.canvas?.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            sim.setPaused(true);
          });
        }
      },
      scene: [scene]
    });
    game.events.on("poststep", () => {
      ui.updateTick();
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        ui.updateTick();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      selectBin(binIndex) {
        selectBin(binIndex);
      },
      toggleGate(gateIndex) {
        toggleGate(gateIndex);
      },
      startShift(skipTutorial = false) {
        document.getElementById("title-overlay")?.classList.add("hidden");
        document.getElementById("summary-modal")?.classList.add("hidden");
        sim.startShift(!skipTutorial);
      },
      skipTutorial() {
        sim.skipTutorial();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWdOMllRbC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWF0cml4U2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvZWR1Y2F0aW9uLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbS9tYXRyaXhTaW0udHMiLCAiLi4vc3JjL3VpL292ZXJsYXkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgTWF0cml4U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXRyaXhTY2VuZSc7XG5pbXBvcnQgeyBNYXRyaXhTaW0gfSBmcm9tICcuL3NpbS9tYXRyaXhTaW0nO1xuaW1wb3J0IHsgVUlPdmVybGF5IH0gZnJvbSAnLi91aS9vdmVybGF5JztcblxuLyoqXG4gKiBFbmFibGUgY29udGludW91cyBoYXJkd2FyZS1yZXBlYXRlZCBVVnMgb24gVGlsZVNwcml0ZXMgc28gV2ViR0wxIHRyaWxpbmVhclxuICogbWlwbWFwcGluZyBkb2VzIG5vdCBmbGFzaCAxLTJweCBzZWFtcyBhdCB0aWxlIGJvcmRlcnMuXG4gKi9cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIHVua25vd24gYXMgeyByZW5kZXJOb2Rlcz86IHsgZ2V0Tm9kZT86IChrOiBzdHJpbmcpID0+IHVua25vd24gfSB9KT8ucmVuZGVyTm9kZXM7XG4gIGNvbnN0IHN1Ym1pdHRlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1N1Ym1pdHRlclRpbGVTcHJpdGUnKSBhc1xuICAgIHwgeyBfcmVuZGVyT3B0aW9uczogeyB3cmFwRnJhbWU6IGJvb2xlYW4gfSB9XG4gICAgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJykgYXNcbiAgICB8IHtcbiAgICAgICAgX2h3UmVwZWF0UGF0Y2hlZD86IGJvb2xlYW47XG4gICAgICAgIHJ1bjogKGN0eDogdW5rbm93biwgZ286IHsgaXNDcm9wcGVkOiBib29sZWFuIH0sIGVsOiB1bmtub3duKSA9PiB2b2lkO1xuICAgICAgICBmcmFtZT86IHtcbiAgICAgICAgICBzb3VyY2U/OiB7IGdsVGV4dHVyZT86IHsgd3JhcFM6IG51bWJlcjsgd3JhcFQ6IG51bWJlciB9IH07XG4gICAgICAgICAgdTA6IG51bWJlcjtcbiAgICAgICAgICB2MDogbnVtYmVyO1xuICAgICAgICAgIHUxOiBudW1iZXI7XG4gICAgICAgICAgdjE6IG51bWJlcjtcbiAgICAgICAgfTtcbiAgICAgICAgdXZNYXRyaXg6IHsgcXVhZDogbnVtYmVyW10gfTtcbiAgICAgIH1cbiAgICB8IHVuZGVmaW5lZDtcbiAgaWYgKCFzdWJtaXR0ZXIgfHwgIXRleHR1cmVyIHx8IHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQpIHJldHVybjtcbiAgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCA9IHRydWU7XG4gIGNvbnN0IG9yaWdSdW4gPSB0ZXh0dXJlci5ydW47XG4gIHRleHR1cmVyLnJ1biA9IGZ1bmN0aW9uIChjdHgsIGdvLCBlbCkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIEVuc3VyZSBvZmZsaW5lIFNwZWN0cmFsIGZvbnRzIGFyZSByZWFkeSBiZWZvcmUgUGhhc2VyIHJlbmRlcnMgY2FudmFzIHRleHRcbiAgdHJ5IHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gUHJvY2VlZCBjbGVhbmx5IGlmIEZvbnQgTG9hZGluZyBBUEkgaXMgdW5hdmFpbGFibGVcbiAgfVxuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICBjb25zdCBzaW0gPSBuZXcgTWF0cml4U2ltKCk7XG4gIGNvbnN0IHVpID0gbmV3IFVJT3ZlcmxheShzaW0sIGF1ZGlvKTtcbiAgY29uc3Qgc2NlbmUgPSBuZXcgTWF0cml4U2NlbmUoKTtcblxuICBjb25zdCBzZWxlY3RCaW4gPSAoYmluOiAwIHwgMSB8IDIpID0+IHtcbiAgICBpZiAoc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBhdWRpby5wbGF5U2Z4KCdnYXRlJyk7XG4gICAgc2ltLnNlbGVjdEJpbihiaW4pO1xuICB9O1xuXG4gIGNvbnN0IHRvZ2dsZUdhdGUgPSAoZ2F0ZTogMSB8IDIpID0+IHtcbiAgICBpZiAoc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBhdWRpby5wbGF5U2Z4KCdnYXRlJyk7XG4gICAgc2ltLnRvZ2dsZUdhdGUoZ2F0ZSk7XG4gIH07XG5cbiAgc2NlbmUuYmluZEV4dGVybmFsKHNpbSwge1xuICAgIG9uR2F0ZUNsaWNrOiB0b2dnbGVHYXRlLFxuICAgIG9uQmluQ2xpY2s6IHNlbGVjdEJpbixcbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzICgxLCAyLCAzLCBBcnJvdyBrZXlzLCBTcGFjZSwgUClcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZXYpID0+IHtcbiAgICBpZiAoc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKGV2LmtleSA9PT0gJzEnKSB7XG4gICAgICBzZWxlY3RCaW4oMCk7XG4gICAgfSBlbHNlIGlmIChldi5rZXkgPT09ICcyJykge1xuICAgICAgc2VsZWN0QmluKDEpO1xuICAgIH0gZWxzZSBpZiAoZXYua2V5ID09PSAnMycpIHtcbiAgICAgIHNlbGVjdEJpbigyKTtcbiAgICB9IGVsc2UgaWYgKGV2LmtleSA9PT0gJ0Fycm93VXAnIHx8IGV2LmtleSA9PT0gJ0Fycm93TGVmdCcpIHtcbiAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBjb25zdCBuZXh0ID0gKChzaW0uYWN0aXZlQmluICsgMikgJSAzKSBhcyAwIHwgMSB8IDI7XG4gICAgICBzZWxlY3RCaW4obmV4dCk7XG4gICAgfSBlbHNlIGlmIChldi5rZXkgPT09ICdBcnJvd0Rvd24nIHx8IGV2LmtleSA9PT0gJ0Fycm93UmlnaHQnIHx8IGV2LmtleSA9PT0gJyAnKSB7XG4gICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgY29uc3QgbmV4dCA9ICgoc2ltLmFjdGl2ZUJpbiArIDEpICUgMykgYXMgMCB8IDEgfCAyO1xuICAgICAgc2VsZWN0QmluKG5leHQpO1xuICAgIH0gZWxzZSBpZiAoZXYua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdwJyB8fCBldi5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKCFzaW0ucGF1c2VkKTtcbiAgICB9XG4gIH0pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI0RGRDJCNScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBjYWxsYmFja3M6IHtcbiAgICAgIHBvc3RCb290OiAoZykgPT4ge1xuICAgICAgICBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZyk7XG4gICAgICAgIGcuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICAgICAgfSk7XG4gICAgICB9LFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH0pO1xuXG4gIC8vIFNtb290aCBIVUQgdGltZXIgc3luYyBvbiBlYWNoIFBoYXNlciBwb3N0LXN0ZXBcbiAgZ2FtZS5ldmVudHMub24oJ3Bvc3RzdGVwJywgKCkgPT4ge1xuICAgIHVpLnVwZGF0ZVRpY2soKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgZGVidWcvcGxheXRlc3QgaGFuZGxlXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIHVpLnVwZGF0ZVRpY2soKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc2VsZWN0QmluKGJpbkluZGV4OiAwIHwgMSB8IDIpIHtcbiAgICAgIHNlbGVjdEJpbihiaW5JbmRleCk7XG4gICAgfSxcbiAgICB0b2dnbGVHYXRlKGdhdGVJbmRleDogMSB8IDIpIHtcbiAgICAgIHRvZ2dsZUdhdGUoZ2F0ZUluZGV4KTtcbiAgICB9LFxuICAgIHN0YXJ0U2hpZnQoc2tpcFR1dG9yaWFsID0gZmFsc2UpIHtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5Jyk/LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktbW9kYWwnKT8uY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICBzaW0uc3RhcnRTaGlmdCghc2tpcFR1dG9yaWFsKTtcbiAgICB9LFxuICAgIHNraXBUdXRvcmlhbCgpIHtcbiAgICAgIHNpbS5za2lwVHV0b3JpYWwoKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ2dhdGUnXG4gIHwgJ2NsYWNrJ1xuICB8ICdhcmJhbidcbiAgfCAndHJpYnV0ZSdcbiAgfCAncHJvbW90ZSdcbiAgfCAndGVuc2lvbidcbiAgfCAndWknO1xuXG5jb25zdCBTRlhfUEFUSFM6IFJlY29yZDxTZnhLZXksIHN0cmluZz4gPSB7XG4gIGdhdGU6ICdhc3NldHMvYXVkaW8vc2Z4X2dhdGUud2F2JyxcbiAgY2xhY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsYWNrLndhdicsXG4gIGFyYmFuOiAnYXNzZXRzL2F1ZGlvL3NmeF9hcmJhbi53YXYnLFxuICB0cmlidXRlOiAnYXNzZXRzL2F1ZGlvL3NmeF90cmlidXRlLndhdicsXG4gIHByb21vdGU6ICdhc3NldHMvYXVkaW8vc2Z4X3Byb21vdGUud2F2JyxcbiAgdGVuc2lvbjogJ2Fzc2V0cy9hdWRpby9zZnhfdGVuc2lvbi53YXYnLFxuICB1aTogJ2Fzc2V0cy9hdWRpby9zZnhfdWkud2F2Jyxcbn07XG5cbmNvbnN0IEJHTV9LRVkgPSAnc3RlcHBlX2JnbSc7XG5jb25zdCBCR01fUEFUSCA9ICdhc3NldHMvYXVkaW8vc3RlcHBlX2JnbS5tcDMnO1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzdGVwcGVfZGVjaW1hbF9tYXRyaXhfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIHZvaWQgdGhpcy5hdWRpb1xuICAgICAgICAubG9hZCh7XG4gICAgICAgICAgW0JHTV9LRVldOiBCR01fUEFUSCxcbiAgICAgICAgICAuLi5TRlhfUEFUSFMsXG4gICAgICAgIH0pXG4gICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUJnbShCR01fS0VZLCB7IGxvb3A6IHRydWUsIGZhZGVNczogNjAwIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfSBlbHNlIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKEJHTV9LRVksIHsgbG9vcDogdHJ1ZSwgZmFkZU1zOiA0MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHJhdGU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlcjsgdm9sdW1lPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7XG4gICAgICBqaXR0ZXI6IG9wdHM/LmppdHRlciA/PyAwLjA1LFxuICAgICAgcmF0ZTogb3B0cz8ucmF0ZSA/PyAxLFxuICAgICAgdm9sdW1lOiBvcHRzPy52b2x1bWUgPz8gMSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5leHQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gbmV4dDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENMQU5fSURTLCBDTEFOUywgUk9MRVMgfSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQgdHlwZSB7IE1hdHJpeFNpbSB9IGZyb20gJy4uL3NpbS9tYXRyaXhTaW0nO1xuaW1wb3J0IHR5cGUgeyBDbGFuSWQsIFJlY3J1aXRUaWxlLCBSb2xlSWQsIFVuaXRCaW5TdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFZlYzIge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEJvYXJkTGF5b3V0IHtcbiAgcG9ydHJhaXQ6IGJvb2xlYW47XG4gIHdpZHRoOiBudW1iZXI7XG4gIGhlaWdodDogbnVtYmVyO1xuICBlbnRyeTogVmVjMjtcbiAgZ2F0ZTE6IFZlYzI7XG4gIGdhdGUyOiBWZWMyO1xuICBiaW5FbnRyaWVzOiBbVmVjMiwgVmVjMiwgVmVjMl07XG4gIGJpblJlY3RzOiBbUGhhc2VyLkdlb20uUmVjdGFuZ2xlLCBQaGFzZXIuR2VvbS5SZWN0YW5nbGUsIFBoYXNlci5HZW9tLlJlY3RhbmdsZV07XG4gIHRpbGVTaXplOiBudW1iZXI7XG4gIGxldmVyU2NhbGU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFRpbGVWaXN1YWwge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGlkOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBGbG9hdGluZ1RleHQge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXRyaXhTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogTWF0cml4U2ltO1xuICBwcml2YXRlIG9uR2F0ZUNsaWNrPzogKGdhdGU6IDEgfCAyKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQmluQ2xpY2s/OiAoYmluOiAwIHwgMSB8IDIpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBiZ1RpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSB0cmFja0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBiaW5HZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcGl2b3RHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdGlsZUxheWVyITogUGhhc2VyLkdhbWVPYmplY3RzLkxheWVyO1xuICBwcml2YXRlIGZ4TGF5ZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuTGF5ZXI7XG5cbiAgcHJpdmF0ZSBnYXRlMUxldmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGdhdGUyTGV2ZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZ2F0ZTFIaXQhOiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcbiAgcHJpdmF0ZSBnYXRlMkhpdCE6IFBoYXNlci5HYW1lT2JqZWN0cy5ab25lO1xuICBwcml2YXRlIGJpbkhpdHM6IFBoYXNlci5HYW1lT2JqZWN0cy5ab25lW10gPSBbXTtcbiAgcHJpdmF0ZSBiaW5MYWJlbHM6IEFycmF5PHtcbiAgICB0aXRsZTogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gICAgY291bnQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICAgIHN0YXR1czogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gICAga2V5QmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICB9PiA9IFtdO1xuXG4gIHByaXZhdGUgdGlsZVZpc3VhbHMgPSBuZXcgTWFwPG51bWJlciwgVGlsZVZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBmbG9hdGVyczogRmxvYXRpbmdUZXh0W10gPSBbXTtcbiAgcHJpdmF0ZSBsYXlvdXQhOiBCb2FyZExheW91dDtcbiAgcHJpdmF0ZSBpbmtQdWxzZSA9IDA7XG4gIHByaXZhdGUgYmluRmxhc2ggPSBbMCwgMCwgMF07XG4gIHByaXZhdGUgZ2F0ZTFBbmdsZSA9IDA7XG4gIHByaXZhdGUgZ2F0ZTJBbmdsZSA9IDA7XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKHNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ01hdHJpeFNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgYmluZEV4dGVybmFsKFxuICAgIHNpbTogTWF0cml4U2ltLFxuICAgIGNhbGxiYWNrczoge1xuICAgICAgb25HYXRlQ2xpY2s6IChnYXRlOiAxIHwgMikgPT4gdm9pZDtcbiAgICAgIG9uQmluQ2xpY2s6IChiaW46IDAgfCAxIHwgMikgPT4gdm9pZDtcbiAgICB9LFxuICApOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uR2F0ZUNsaWNrID0gY2FsbGJhY2tzLm9uR2F0ZUNsaWNrO1xuICAgIHRoaXMub25CaW5DbGljayA9IGNhbGxiYWNrcy5vbkJpbkNsaWNrO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdmZWx0X2JvYXJkJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9mZWx0X2JvYXJkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd29vZF90aWxlJywgJ2Fzc2V0cy9zcHJpdGVzL3dvb2RfdGlsZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dhdGVfbGV2ZXInLCAnYXNzZXRzL3Nwcml0ZXMvZ2F0ZV9sZXZlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2RlY2ltYWxfc2VhbCcsICdhc3NldHMvc3ByaXRlcy9kZWNpbWFsX3NlYWwucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIHRoaXMuYmdUaWxlID0gdGhpcy5hZGQudGlsZVNwcml0ZSgwLCAwLCB3LCBoLCAnZmVsdF9ib2FyZCcpLnNldE9yaWdpbigwLCAwKTtcbiAgICB0aGlzLmJnVGlsZS5zZXRUaWxlU2NhbGUoMC41NSwgMC41NSk7XG5cbiAgICB0aGlzLnRyYWNrR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLmJpbkdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy50aWxlTGF5ZXIgPSB0aGlzLmFkZC5sYXllcigpLnNldERlcHRoKDEwKTtcbiAgICB0aGlzLnBpdm90R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNik7XG4gICAgdGhpcy5meExheWVyID0gdGhpcy5hZGQubGF5ZXIoKS5zZXREZXB0aCgzMCk7XG5cbiAgICAvLyBHYXRlIGxldmVycyAoaHViIHNpdHMgYXQgfjE0JSBmcm9tIGxlZnQgb2YgMjU2eDEyOCBzcHJpdGUpXG4gICAgdGhpcy5nYXRlMUxldmVyID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2dhdGVfbGV2ZXInKS5zZXRPcmlnaW4oMC4xNCwgMC41KS5zZXREZXB0aCgxNSk7XG4gICAgdGhpcy5nYXRlMkxldmVyID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2dhdGVfbGV2ZXInKS5zZXRPcmlnaW4oMC4xNCwgMC41KS5zZXREZXB0aCgxNSk7XG5cbiAgICB0aGlzLmdhdGUxSGl0ID0gdGhpcy5hZGQuem9uZSgwLCAwLCA5NiwgOTYpLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KS5zZXREZXB0aCgxOCk7XG4gICAgdGhpcy5nYXRlMkhpdCA9IHRoaXMuYWRkLnpvbmUoMCwgMCwgOTYsIDk2KS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSkuc2V0RGVwdGgoMTgpO1xuICAgIHRoaXMuZ2F0ZTFIaXQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5vbkdhdGVDbGljaz8uKDEpKTtcbiAgICB0aGlzLmdhdGUySGl0Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMub25HYXRlQ2xpY2s/LigyKSk7XG5cbiAgICAvLyBCaW4gbGFiZWxzICYgaGl0IHpvbmVzXG4gICAgdGhpcy5iaW5IaXRzID0gW107XG4gICAgdGhpcy5iaW5MYWJlbHMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgY29uc3QgaWR4ID0gaSBhcyAwIHwgMSB8IDI7XG4gICAgICBjb25zdCB6b25lID0gdGhpcy5hZGQuem9uZSgwLCAwLCAxMjAsIDEyMCkuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pLnNldERlcHRoKDEzKTtcbiAgICAgIHpvbmUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5vbkJpbkNsaWNrPy4oaWR4KSk7XG4gICAgICB0aGlzLmJpbkhpdHMucHVzaCh6b25lKTtcblxuICAgICAgY29uc3QgdGl0bGUgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMkIyMTE4JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldERlcHRoKDExKTtcblxuICAgICAgY29uc3QgY291bnQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnMC8xMCcsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzVBNEEzQScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMSwgMClcbiAgICAgICAgLnNldERlcHRoKDExKTtcblxuICAgICAgY29uc3Qgc3RhdHVzID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJ0JhbGFuY2VkJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMzY2NDQ0JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldERlcHRoKDExKTtcblxuICAgICAgY29uc3Qga2V5QmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBgWyR7aSArIDF9XWAsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI0ZGRjhFQycsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzJCMjExOCcsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXREZXB0aCgxMSk7XG5cbiAgICAgIHRoaXMuYmluTGFiZWxzLnB1c2goeyB0aXRsZSwgY291bnQsIHN0YXR1cywga2V5QmFkZ2UgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5hcHBseUxheW91dCh3LCBoKTtcbiAgICB0aGlzLmJpbmRTaW1WaXN1YWxFdmVudHMoKTtcblxuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5hcHBseUxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgICB0aGlzLmNsZWFyVmlzdWFscygpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU2ltVmlzdWFsRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLm9uKCd0aWxlX3JvdXRlZCcsICh7IGJpbkluZGV4IH0pID0+IHtcbiAgICAgIHRoaXMuYmluRmxhc2hbYmluSW5kZXhdID0gMC4zNTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdhcmJhbl9jb21wbGV0ZScsICh7IGJpbkluZGV4LCBoYXJtb25pb3VzLCBmYXZvckF3YXJkZWQgfSkgPT4ge1xuICAgICAgY29uc3QgcmVjdCA9IHRoaXMubGF5b3V0LmJpblJlY3RzW2JpbkluZGV4XTtcbiAgICAgIGNvbnN0IGN4ID0gcmVjdC5jZW50ZXJYO1xuICAgICAgY29uc3QgY3kgPSByZWN0LmNlbnRlclk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRlcihcbiAgICAgICAgY3gsXG4gICAgICAgIGN5IC0gMTIsXG4gICAgICAgIGhhcm1vbmlvdXMgPyBgQXJiYW4gSGFybW9uaXplZCEgKyR7ZmF2b3JBd2FyZGVkfWAgOiBgQXJiYW4gQ29tcGxldGUgKyR7ZmF2b3JBd2FyZGVkfWAsXG4gICAgICAgIGhhcm1vbmlvdXMgPyAnIzJDNkEzRScgOiAnIzZFNDcyNCcsXG4gICAgICAgIDIwLFxuICAgICAgKTtcbiAgICAgIHRoaXMuc3Bhd25TZWFsQnVyc3QoY3gsIGN5KTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdwcm9tb3Rpb24nLCAoeyB0aWVyLCBmYXZvckF3YXJkZWQgfSkgPT4ge1xuICAgICAgY29uc3QgbGFiZWwgPVxuICAgICAgICB0aWVyID09PSAnamFndW4nXG4gICAgICAgICAgPyBgSkFHVU4gRk9STUVEISArJHtmYXZvckF3YXJkZWR9YFxuICAgICAgICAgIDogdGllciA9PT0gJ21pbmdnaGFuJ1xuICAgICAgICAgICAgPyBgTUlOR0dIQU4gRk9STUVEISArJHtmYXZvckF3YXJkZWR9YFxuICAgICAgICAgICAgOiBgVFVNRU4gRk9STUVEISArJHtmYXZvckF3YXJkZWR9YDtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGVyKHRoaXMubGF5b3V0LndpZHRoICogMC41LCB0aGlzLmxheW91dC5oZWlnaHQgKiAwLjM0LCBsYWJlbCwgJyM5QTM0MjYnLCAyNik7XG4gICAgICB0aGlzLnNwYXduU2VhbEJ1cnN0KHRoaXMubGF5b3V0LndpZHRoICogMC41LCB0aGlzLmxheW91dC5oZWlnaHQgKiAwLjQyKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCd0cmlidXRlX2NvbXBsZXRlJywgKHsgZmF2b3JBd2FyZGVkIH0pID0+IHtcbiAgICAgIGNvbnN0IHJlY3QgPSB0aGlzLmxheW91dC5iaW5SZWN0c1syXTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGVyKHJlY3QuY2VudGVyWCwgcmVjdC5jZW50ZXJZIC0gMTIsIGBUcmlidXRlIEZ1bGZpbGxlZCEgKyR7ZmF2b3JBd2FyZGVkfWAsICcjOEE1NjE2JywgMTkpO1xuICAgICAgdGhpcy5zcGF3blNlYWxCdXJzdChyZWN0LmNlbnRlclgsIHJlY3QuY2VudGVyWSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbigndGVuc2lvbl93YXJuaW5nJywgKHsgYmluSW5kZXgsIHJlYXNvbiB9KSA9PiB7XG4gICAgICBjb25zdCByZWN0ID0gdGhpcy5sYXlvdXQuYmluUmVjdHNbYmluSW5kZXhdO1xuICAgICAgdGhpcy5pbmtQdWxzZSA9IDAuNztcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGVyKFxuICAgICAgICByZWN0LmNlbnRlclgsXG4gICAgICAgIHJlY3QudG9wICsgMTQsXG4gICAgICAgIHJlYXNvbiA9PT0gJ2ZhY3Rpb25hbGlzbScgPyAnRmFjdGlvbmFsaXNtIFdhcm5pbmchJyA6ICdSZXNlcnZlIEFsbW9zdCBGdWxsIScsXG4gICAgICAgICcjQTgzRTMyJyxcbiAgICAgICAgMTYsXG4gICAgICApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2ZhY3Rpb25hbGlzbV9wZW5hbHR5JywgKHsgYmluSW5kZXggfSkgPT4ge1xuICAgICAgY29uc3QgcmVjdCA9IHRoaXMubGF5b3V0LmJpblJlY3RzW2JpbkluZGV4XTtcbiAgICAgIHRoaXMuaW5rUHVsc2UgPSAxLjA7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxODAsIDAuMDA4KTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGVyKHJlY3QuY2VudGVyWCwgcmVjdC5jZW50ZXJZLCAnRmFjdGlvbmFsaXNtISAtMSBDb2hlc2lvbicsICcjOEIxRTE2JywgMTkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ292ZXJmbG93X3BlbmFsdHknLCAoeyBiaW5JbmRleCB9KSA9PiB7XG4gICAgICBjb25zdCByZWN0ID0gdGhpcy5sYXlvdXQuYmluUmVjdHNbYmluSW5kZXhdO1xuICAgICAgdGhpcy5pbmtQdWxzZSA9IDEuMDtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDE2MCwgMC4wMDcpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0ZXIocmVjdC5jZW50ZXJYLCByZWN0LmNlbnRlclksICdSZXNlcnZlIE92ZXJmbG93ISAtMSBDb2hlc2lvbicsICcjOEIxRTE2JywgMTgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhclZpc3VhbHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMudGlsZVZpc3VhbHMudmFsdWVzKCkpIHtcbiAgICAgIHYuY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy50aWxlVmlzdWFscy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgZiBvZiB0aGlzLmZsb2F0ZXJzKSB7XG4gICAgICBmLnRleHQuZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLmZsb2F0ZXJzID0gW107XG4gIH1cblxuICBwcml2YXRlIGFwcGx5TGF5b3V0KHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5iZ1RpbGUuc2V0U2l6ZSh3LCBoKTtcbiAgICBjb25zdCBwb3J0cmFpdCA9IGggPiB3ICogMS4wODtcblxuICAgIGlmICghcG9ydHJhaXQpIHtcbiAgICAgIC8vIExhbmRzY2FwZSAvIERlc2t0b3AgbGF5b3V0OiBsZWZ0LXRvLXJpZ2h0IGNvbnZleW9yIGludG8gMyBzdGFja2VkIGJpbnMgb24gdGhlIHJpZ2h0XG4gICAgICBjb25zdCB0b3BTYWZlID0gTWF0aC5tYXgoODgsIGggKiAwLjE2KTtcbiAgICAgIGNvbnN0IGJvdHRvbVNhZmUgPSBNYXRoLm1heCg0OCwgaCAqIDAuMDkpO1xuICAgICAgY29uc3QgdXNhYmxlSCA9IE1hdGgubWF4KDIyMCwgaCAtIHRvcFNhZmUgLSBib3R0b21TYWZlKTtcbiAgICAgIGNvbnN0IGxlZnRQYWQgPSBNYXRoLm1heCgyNCwgdyAqIDAuMDM1KTtcbiAgICAgIGNvbnN0IHJpZ2h0UGFkID0gTWF0aC5tYXgoMjAsIHcgKiAwLjAzKTtcblxuICAgICAgY29uc3QgYmluVyA9IE1hdGgubWluKDM0MCwgTWF0aC5tYXgoMTk1LCB3ICogMC4zMCkpO1xuICAgICAgY29uc3QgYmluR2FwID0gTWF0aC5tYXgoMTIsIHVzYWJsZUggKiAwLjA0KTtcbiAgICAgIGNvbnN0IGJpbkggPSBNYXRoLm1pbigxNTUsICh1c2FibGVIIC0gYmluR2FwICogMikgLyAzKTtcbiAgICAgIGNvbnN0IHRvdGFsQmluc0ggPSBiaW5IICogMyArIGJpbkdhcCAqIDI7XG4gICAgICBjb25zdCBiaW5zU3RhcnRZID0gdG9wU2FmZSArICh1c2FibGVIIC0gdG90YWxCaW5zSCkgKiAwLjU7XG4gICAgICBjb25zdCBiaW5YID0gdyAtIHJpZ2h0UGFkIC0gYmluVztcblxuICAgICAgY29uc3QgYmluUmVjdHM6IFtQaGFzZXIuR2VvbS5SZWN0YW5nbGUsIFBoYXNlci5HZW9tLlJlY3RhbmdsZSwgUGhhc2VyLkdlb20uUmVjdGFuZ2xlXSA9IFtcbiAgICAgICAgbmV3IFBoYXNlci5HZW9tLlJlY3RhbmdsZShiaW5YLCBiaW5zU3RhcnRZLCBiaW5XLCBiaW5IKSxcbiAgICAgICAgbmV3IFBoYXNlci5HZW9tLlJlY3RhbmdsZShiaW5YLCBiaW5zU3RhcnRZICsgYmluSCArIGJpbkdhcCwgYmluVywgYmluSCksXG4gICAgICAgIG5ldyBQaGFzZXIuR2VvbS5SZWN0YW5nbGUoYmluWCwgYmluc1N0YXJ0WSArIChiaW5IICsgYmluR2FwKSAqIDIsIGJpblcsIGJpbkgpLFxuICAgICAgXTtcblxuICAgICAgY29uc3QgYmluRW50cmllczogW1ZlYzIsIFZlYzIsIFZlYzJdID0gW1xuICAgICAgICB7IHg6IGJpblgsIHk6IGJpblJlY3RzWzBdLmNlbnRlclkgfSxcbiAgICAgICAgeyB4OiBiaW5YLCB5OiBiaW5SZWN0c1sxXS5jZW50ZXJZIH0sXG4gICAgICAgIHsgeDogYmluWCwgeTogYmluUmVjdHNbMl0uY2VudGVyWSB9LFxuICAgICAgXTtcblxuICAgICAgY29uc3QgdHJhY2tTcGFuID0gYmluWCAtIGxlZnRQYWQ7XG4gICAgICBjb25zdCBlbnRyeVkgPSB0b3BTYWZlICsgdXNhYmxlSCAqIDAuMzA7XG4gICAgICBjb25zdCBlbnRyeTogVmVjMiA9IHsgeDogbGVmdFBhZCwgeTogZW50cnlZIH07XG4gICAgICBjb25zdCBnYXRlMTogVmVjMiA9IHsgeDogbGVmdFBhZCArIHRyYWNrU3BhbiAqIDAuMzcsIHk6IGVudHJ5WSB9O1xuICAgICAgY29uc3QgZ2F0ZTI6IFZlYzIgPSB7IHg6IGxlZnRQYWQgKyB0cmFja1NwYW4gKiAwLjY5LCB5OiBiaW5SZWN0c1sxXS5jZW50ZXJZICsgKGJpblJlY3RzWzJdLmNlbnRlclkgLSBiaW5SZWN0c1sxXS5jZW50ZXJZKSAqIDAuMzUgfTtcblxuICAgICAgY29uc3QgdGlsZVNpemUgPSBNYXRoLnJvdW5kKFBoYXNlci5NYXRoLkNsYW1wKE1hdGgubWluKGJpbkggKiAwLjU4LCB3ICogMC4wNTYpLCA0NCwgNjgpKTtcbiAgICAgIGNvbnN0IGxldmVyU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aWxlU2l6ZSAvIDE2MCwgMC4yOCwgMC40NCk7XG5cbiAgICAgIHRoaXMubGF5b3V0ID0ge1xuICAgICAgICBwb3J0cmFpdDogZmFsc2UsXG4gICAgICAgIHdpZHRoOiB3LFxuICAgICAgICBoZWlnaHQ6IGgsXG4gICAgICAgIGVudHJ5LFxuICAgICAgICBnYXRlMSxcbiAgICAgICAgZ2F0ZTIsXG4gICAgICAgIGJpbkVudHJpZXMsXG4gICAgICAgIGJpblJlY3RzLFxuICAgICAgICB0aWxlU2l6ZSxcbiAgICAgICAgbGV2ZXJTY2FsZSxcbiAgICAgIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFBvcnRyYWl0IHBob25lIGxheW91dDogdG9wLXRvLWJvdHRvbSBjb252ZXlvciBpbnRvIDMgc2lkZS1ieS1zaWRlIGJpbnMgYXQgdGhlIGJvdHRvbVxuICAgICAgY29uc3QgdG9wU2FmZSA9IE1hdGgubWF4KDIwMCwgaCAqIDAuMjQpO1xuICAgICAgY29uc3QgYm90dG9tU2FmZSA9IE1hdGgubWF4KDU4LCBoICogMC4wNzUpO1xuICAgICAgY29uc3Qgc2lkZVBhZCA9IDEyO1xuICAgICAgY29uc3QgYmluR2FwID0gODtcbiAgICAgIGNvbnN0IGJpblcgPSAodyAtIHNpZGVQYWQgKiAyIC0gYmluR2FwICogMikgLyAzO1xuICAgICAgY29uc3QgYmluSCA9IE1hdGgubWluKDIyMCwgTWF0aC5tYXgoMTUyLCBoICogMC4yNCkpO1xuICAgICAgY29uc3QgYmluWSA9IGggLSBib3R0b21TYWZlIC0gYmluSDtcblxuICAgICAgY29uc3QgYmluUmVjdHM6IFtQaGFzZXIuR2VvbS5SZWN0YW5nbGUsIFBoYXNlci5HZW9tLlJlY3RhbmdsZSwgUGhhc2VyLkdlb20uUmVjdGFuZ2xlXSA9IFtcbiAgICAgICAgbmV3IFBoYXNlci5HZW9tLlJlY3RhbmdsZShzaWRlUGFkLCBiaW5ZLCBiaW5XLCBiaW5IKSxcbiAgICAgICAgbmV3IFBoYXNlci5HZW9tLlJlY3RhbmdsZShzaWRlUGFkICsgYmluVyArIGJpbkdhcCwgYmluWSwgYmluVywgYmluSCksXG4gICAgICAgIG5ldyBQaGFzZXIuR2VvbS5SZWN0YW5nbGUoc2lkZVBhZCArIChiaW5XICsgYmluR2FwKSAqIDIsIGJpblksIGJpblcsIGJpbkgpLFxuICAgICAgXTtcblxuICAgICAgY29uc3QgYmluRW50cmllczogW1ZlYzIsIFZlYzIsIFZlYzJdID0gW1xuICAgICAgICB7IHg6IGJpblJlY3RzWzBdLmNlbnRlclgsIHk6IGJpblkgfSxcbiAgICAgICAgeyB4OiBiaW5SZWN0c1sxXS5jZW50ZXJYLCB5OiBiaW5ZIH0sXG4gICAgICAgIHsgeDogYmluUmVjdHNbMl0uY2VudGVyWCwgeTogYmluWSB9LFxuICAgICAgXTtcblxuICAgICAgY29uc3QgdHJhY2tIID0gYmluWSAtIHRvcFNhZmU7XG4gICAgICBjb25zdCBlbnRyeTogVmVjMiA9IHsgeDogdyAqIDAuNSwgeTogdG9wU2FmZSB9O1xuICAgICAgY29uc3QgZ2F0ZTE6IFZlYzIgPSB7IHg6IHcgKiAwLjUsIHk6IHRvcFNhZmUgKyB0cmFja0ggKiAwLjM1IH07XG4gICAgICBjb25zdCBnYXRlMjogVmVjMiA9IHsgeDogdyAqIDAuNSArIChiaW5SZWN0c1syXS5jZW50ZXJYIC0gdyAqIDAuNSkgKiAwLjM1LCB5OiB0b3BTYWZlICsgdHJhY2tIICogMC42NyB9O1xuXG4gICAgICBjb25zdCB0aWxlU2l6ZSA9IE1hdGgucm91bmQoUGhhc2VyLk1hdGguQ2xhbXAodyAqIDAuMTM1LCA0NCwgNTYpKTtcbiAgICAgIGNvbnN0IGxldmVyU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aWxlU2l6ZSAvIDE2NSwgMC4yNSwgMC4zNik7XG5cbiAgICAgIHRoaXMubGF5b3V0ID0ge1xuICAgICAgICBwb3J0cmFpdDogdHJ1ZSxcbiAgICAgICAgd2lkdGg6IHcsXG4gICAgICAgIGhlaWdodDogaCxcbiAgICAgICAgZW50cnksXG4gICAgICAgIGdhdGUxLFxuICAgICAgICBnYXRlMixcbiAgICAgICAgYmluRW50cmllcyxcbiAgICAgICAgYmluUmVjdHMsXG4gICAgICAgIHRpbGVTaXplLFxuICAgICAgICBsZXZlclNjYWxlLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBQb3NpdGlvbiBnYXRlIGxldmVycyAmIGhpdCB6b25lc1xuICAgIHRoaXMuZ2F0ZTFMZXZlci5zZXRQb3NpdGlvbih0aGlzLmxheW91dC5nYXRlMS54LCB0aGlzLmxheW91dC5nYXRlMS55KS5zZXRTY2FsZSh0aGlzLmxheW91dC5sZXZlclNjYWxlKTtcbiAgICB0aGlzLmdhdGUyTGV2ZXIuc2V0UG9zaXRpb24odGhpcy5sYXlvdXQuZ2F0ZTIueCwgdGhpcy5sYXlvdXQuZ2F0ZTIueSkuc2V0U2NhbGUodGhpcy5sYXlvdXQubGV2ZXJTY2FsZSk7XG4gICAgdGhpcy5nYXRlMUhpdC5zZXRQb3NpdGlvbih0aGlzLmxheW91dC5nYXRlMS54LCB0aGlzLmxheW91dC5nYXRlMS55KS5zZXRTaXplKDkyLCA5Mik7XG4gICAgdGhpcy5nYXRlMkhpdC5zZXRQb3NpdGlvbih0aGlzLmxheW91dC5nYXRlMi54LCB0aGlzLmxheW91dC5nYXRlMi55KS5zZXRTaXplKDkyLCA5Mik7XG5cbiAgICAvLyBQb3NpdGlvbiBiaW4gaGl0IHpvbmVzICYgbGFiZWxzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLmxheW91dC5iaW5SZWN0c1tpXTtcbiAgICAgIGNvbnN0IGxibCA9IHRoaXMuYmluTGFiZWxzW2ldO1xuICAgICAgdGhpcy5iaW5IaXRzW2ldLnNldFBvc2l0aW9uKHIuY2VudGVyWCwgci5jZW50ZXJZKS5zZXRTaXplKHIud2lkdGgsIHIuaGVpZ2h0KTtcblxuICAgICAgY29uc3QgY29tcGFjdCA9IHRoaXMubGF5b3V0LnBvcnRyYWl0IHx8IHIud2lkdGggPCAyMjA7XG4gICAgICBsYmwua2V5QmFkZ2Uuc2V0UG9zaXRpb24oci5sZWZ0ICsgOCwgci50b3AgKyA3KS5zZXRGb250U2l6ZShjb21wYWN0ID8gJzExcHgnIDogJzEzcHgnKTtcbiAgICAgIGxibC50aXRsZVxuICAgICAgICAuc2V0UG9zaXRpb24oci5sZWZ0ICsgKGNvbXBhY3QgPyAzMiA6IDM4KSwgci50b3AgKyA4KVxuICAgICAgICAuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxMnB4JyA6ICcxNnB4Jyk7XG4gICAgICBsYmwuY291bnRcbiAgICAgICAgLnNldFBvc2l0aW9uKHIucmlnaHQgLSA4LCByLnRvcCArIDgpXG4gICAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzEycHgnIDogJzE1cHgnKTtcbiAgICAgIGxibC5zdGF0dXNcbiAgICAgICAgLnNldFBvc2l0aW9uKHIubGVmdCArIDEwLCByLmJvdHRvbSAtIChjb21wYWN0ID8gMTggOiAyMikpXG4gICAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzExcHgnIDogJzEycHgnKTtcbiAgICB9XG5cbiAgICAvLyBSZXNjYWxlIGV4aXN0aW5nIHRpbGUgdmlzdWFsc1xuICAgIGZvciAoY29uc3QgdiBvZiB0aGlzLnRpbGVWaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICB2LmNvbnRhaW5lci5zZXRTY2FsZSh0aGlzLmxheW91dC50aWxlU2l6ZSAvIDY0KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG5cbiAgICAvLyBTbW9vdGggbGV2ZXIgcm90YXRpb24gdG93YXJkIGFjdGl2ZSBicmFuY2hlc1xuICAgIGNvbnN0IHRhcmdldEcxID0gdGhpcy5jb21wdXRlTGV2ZXJBbmdsZShcbiAgICAgIHRoaXMubGF5b3V0LmdhdGUxLFxuICAgICAgdGhpcy5zaW0uZ2F0ZTFUb0JpbjAgPyB0aGlzLmxheW91dC5iaW5FbnRyaWVzWzBdIDogdGhpcy5sYXlvdXQuZ2F0ZTIsXG4gICAgKTtcbiAgICBjb25zdCB0YXJnZXRHMiA9IHRoaXMuY29tcHV0ZUxldmVyQW5nbGUoXG4gICAgICB0aGlzLmxheW91dC5nYXRlMixcbiAgICAgIHRoaXMuc2ltLmdhdGUyVG9CaW4xID8gdGhpcy5sYXlvdXQuYmluRW50cmllc1sxXSA6IHRoaXMubGF5b3V0LmJpbkVudHJpZXNbMl0sXG4gICAgKTtcbiAgICB0aGlzLmdhdGUxQW5nbGUgPSBQaGFzZXIuTWF0aC5BbmdsZS5Sb3RhdGVUbyh0aGlzLmdhdGUxQW5nbGUsIHRhcmdldEcxLCBkdCAqIDEwKTtcbiAgICB0aGlzLmdhdGUyQW5nbGUgPSBQaGFzZXIuTWF0aC5BbmdsZS5Sb3RhdGVUbyh0aGlzLmdhdGUyQW5nbGUsIHRhcmdldEcyLCBkdCAqIDEwKTtcbiAgICB0aGlzLmdhdGUxTGV2ZXIuc2V0Um90YXRpb24odGhpcy5nYXRlMUFuZ2xlKTtcbiAgICB0aGlzLmdhdGUyTGV2ZXIuc2V0Um90YXRpb24odGhpcy5nYXRlMkFuZ2xlKTtcblxuICAgIC8vIERlY2F5IGZsYXNoZXNcbiAgICB0aGlzLmlua1B1bHNlID0gTWF0aC5tYXgoMCwgdGhpcy5pbmtQdWxzZSAtIGR0ICogMS40KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgdGhpcy5iaW5GbGFzaFtpXSA9IE1hdGgubWF4KDAsIHRoaXMuYmluRmxhc2hbaV0gLSBkdCAqIDEuOCk7XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3VHJhY2soKTtcbiAgICB0aGlzLmRyYXdCaW5zKCk7XG4gICAgdGhpcy5zeW5jVGlsZXMoKTtcbiAgICB0aGlzLnVwZGF0ZUZsb2F0ZXJzKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZUxldmVyQW5nbGUoZnJvbTogVmVjMiwgdG86IFZlYzIpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLmF0YW4yKHRvLnkgLSBmcm9tLnksIHRvLnggLSBmcm9tLngpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRUaWxlUG9zaXRpb24odGlsZTogUmVjcnVpdFRpbGUpOiBWZWMyIHtcbiAgICBjb25zdCB7IGVudHJ5LCBnYXRlMSwgZ2F0ZTIsIGJpbkVudHJpZXMgfSA9IHRoaXMubGF5b3V0O1xuICAgIGNvbnN0IHAgPSB0aWxlLnByb2dyZXNzO1xuXG4gICAgaWYgKHAgPD0gMC4zNikge1xuICAgICAgY29uc3QgdCA9IHAgLyAwLjM2O1xuICAgICAgcmV0dXJuIHRoaXMubGVycFZlYyhlbnRyeSwgZ2F0ZTEsIHQpO1xuICAgIH1cblxuICAgIGNvbnN0IGJpbklkeCA9IHRpbGUuZGVjaWRlZEdhdGUxID8gdGlsZS50YXJnZXRCaW4gOiB0aGlzLnNpbS5hY3RpdmVCaW47XG4gICAgaWYgKGJpbklkeCA9PT0gMCkge1xuICAgICAgY29uc3QgdCA9IChwIC0gMC4zNikgLyAwLjY0O1xuICAgICAgcmV0dXJuIHRoaXMubGVycFZlYyhnYXRlMSwgYmluRW50cmllc1swXSwgdCk7XG4gICAgfVxuXG4gICAgaWYgKHAgPD0gMC42Nikge1xuICAgICAgY29uc3QgdCA9IChwIC0gMC4zNikgLyAwLjMwO1xuICAgICAgcmV0dXJuIHRoaXMubGVycFZlYyhnYXRlMSwgZ2F0ZTIsIHQpO1xuICAgIH1cblxuICAgIGNvbnN0IHQgPSAocCAtIDAuNjYpIC8gMC4zNDtcbiAgICByZXR1cm4gdGhpcy5sZXJwVmVjKGdhdGUyLCBiaW5FbnRyaWVzW2JpbklkeF0sIHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBsZXJwVmVjKGE6IFZlYzIsIGI6IFZlYzIsIHQ6IG51bWJlcik6IFZlYzIge1xuICAgIHJldHVybiB7XG4gICAgICB4OiBhLnggKyAoYi54IC0gYS54KSAqIHQsXG4gICAgICB5OiBhLnkgKyAoYi55IC0gYS55KSAqIHQsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1RyYWNrKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnRyYWNrR2Z4O1xuICAgIGcuY2xlYXIoKTtcblxuICAgIGNvbnN0IHsgZW50cnksIGdhdGUxLCBnYXRlMiwgYmluRW50cmllcyB9ID0gdGhpcy5sYXlvdXQ7XG4gICAgY29uc3QgYWN0aXZlQmluID0gdGhpcy5zaW0uYWN0aXZlQmluO1xuXG4gICAgY29uc3QgZHJhd0JlbHQgPSAoYTogVmVjMiwgYjogVmVjMiwgYWN0aXZlOiBib29sZWFuKSA9PiB7XG4gICAgICAvLyBTb2Z0IGZlbHQgcmVjZXNzZWQgY2hhbm5lbFxuICAgICAgZy5saW5lU3R5bGUoMjIsIDB4Y2FiODkzLCAwLjcyKTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICBnLmxpbmVUbyhiLngsIGIueSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gSW5rIG91dGVyIHJhaWxzXG4gICAgICBnLmxpbmVTdHlsZShhY3RpdmUgPyA0IDogMi41LCBhY3RpdmUgPyAweDJiMjExOCA6IDB4NmY1ZTRiLCBhY3RpdmUgPyAwLjkyIDogMC41NSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgZy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIEFjdGl2ZSBoaWdobGlnaHQgYnJhc3MgY2VudGVyIGluayBsaW5lXG4gICAgICBpZiAoYWN0aXZlKSB7XG4gICAgICAgIGcubGluZVN0eWxlKDIsIDB4YzY5NTNiLCAwLjkpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICAgIGcubGluZVRvKGIueCwgYi55KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIC8vIE1haW4gaW5jb21pbmcgdHJ1bmtcbiAgICBkcmF3QmVsdChlbnRyeSwgZ2F0ZTEsIHRydWUpO1xuICAgIC8vIEJyYW5jaCB0byBCaW4gMFxuICAgIGRyYXdCZWx0KGdhdGUxLCBiaW5FbnRyaWVzWzBdLCBhY3RpdmVCaW4gPT09IDApO1xuICAgIC8vIFRydW5rIHRvIEdhdGUgMlxuICAgIGRyYXdCZWx0KGdhdGUxLCBnYXRlMiwgYWN0aXZlQmluICE9PSAwKTtcbiAgICAvLyBCcmFuY2ggdG8gQmluIDFcbiAgICBkcmF3QmVsdChnYXRlMiwgYmluRW50cmllc1sxXSwgYWN0aXZlQmluID09PSAxKTtcbiAgICAvLyBCcmFuY2ggdG8gQmluIDJcbiAgICBkcmF3QmVsdChnYXRlMiwgYmluRW50cmllc1syXSwgYWN0aXZlQmluID09PSAyKTtcblxuICAgIC8vIERyYXcgZ2F0ZSBodWIgcGFkcyAmIGNyaXNwIGJyYXNzIHBpdm90IGNhcHMgYWJvdmUgbGV2ZXJzXG4gICAgdGhpcy5waXZvdEdmeC5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgcHQgb2YgW2dhdGUxLCBnYXRlMl0pIHtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZThkZmM4LCAwLjk1KTtcbiAgICAgIGcuZmlsbENpcmNsZShwdC54LCBwdC55LCAxNyk7XG4gICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4MmIyMTE4LCAwLjkpO1xuICAgICAgZy5zdHJva2VDaXJjbGUocHQueCwgcHQueSwgMTcpO1xuXG4gICAgICB0aGlzLnBpdm90R2Z4LmZpbGxTdHlsZSgweDliNzIzMiwgMSk7XG4gICAgICB0aGlzLnBpdm90R2Z4LmZpbGxDaXJjbGUocHQueCwgcHQueSwgMTEpO1xuICAgICAgdGhpcy5waXZvdEdmeC5maWxsU3R5bGUoMHhkOWFkNTIsIDEpO1xuICAgICAgdGhpcy5waXZvdEdmeC5maWxsQ2lyY2xlKHB0LnggLSAxLCBwdC55IC0gMSwgNyk7XG4gICAgICB0aGlzLnBpdm90R2Z4LmxpbmVTdHlsZSgyLCAweDJiMjExOCwgMC45NSk7XG4gICAgICB0aGlzLnBpdm90R2Z4LnN0cm9rZUNpcmNsZShwdC54LCBwdC55LCAxMSk7XG4gICAgICB0aGlzLnBpdm90R2Z4LmZpbGxTdHlsZSgweDJiMjExOCwgMC44NSk7XG4gICAgICB0aGlzLnBpdm90R2Z4LmZpbGxDaXJjbGUocHQueCwgcHQueSwgMi41KTtcbiAgICB9XG5cbiAgICAvLyBFbnRyeSBiYW5uZXIgcmluZ1xuICAgIGcuZmlsbFN0eWxlKDB4MmIyMTE4LCAwLjg1KTtcbiAgICBnLmZpbGxDaXJjbGUoZW50cnkueCwgZW50cnkueSwgOCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdCaW5zKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmJpbkdmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCBhY3RpdmVCaW4gPSB0aGlzLnNpbS5hY3RpdmVCaW47XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgY29uc3QgYmluOiBVbml0QmluU3RhdGUgPSB0aGlzLnNpbS5iaW5zW2ldO1xuICAgICAgY29uc3QgciA9IHRoaXMubGF5b3V0LmJpblJlY3RzW2ldO1xuICAgICAgY29uc3QgbGJsID0gdGhpcy5iaW5MYWJlbHNbaV07XG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gYWN0aXZlQmluID09PSBpO1xuICAgICAgY29uc3QgY29tcGFjdCA9IHRoaXMubGF5b3V0LnBvcnRyYWl0IHx8IHIud2lkdGggPCAyMjA7XG5cbiAgICAgIC8vIFNoYWRvd1xuICAgICAgZy5maWxsU3R5bGUoMHgyYjIxMTgsIDAuMTYpO1xuICAgICAgZy5maWxsUm91bmRlZFJlY3Qoci54ICsgMywgci55ICsgNCwgci53aWR0aCwgci5oZWlnaHQsIDEwKTtcblxuICAgICAgLy8gUGFyY2htZW50IC8gd29vZGVuIHRyYXkgYmFja2dyb3VuZFxuICAgICAgY29uc3QgYmFzZUZpbGwgPSBiaW4ua2luZCA9PT0gJ3Jlc2VydmUnID8gMHhlYmRlYzAgOiAweGYyZTlkNTtcbiAgICAgIGcuZmlsbFN0eWxlKGJhc2VGaWxsLCAwLjk1KTtcbiAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KHIueCwgci55LCByLndpZHRoLCByLmhlaWdodCwgMTApO1xuXG4gICAgICAvLyBUZW5zaW9uIGRhcmsgaW5rIHB1bHNlIHdhc2hcbiAgICAgIGlmIChiaW4ud2FybmluZ0FjdGl2ZSB8fCBiaW4udGVuc2lvbiA+IDAuNikge1xuICAgICAgICBjb25zdCBwdWxzZUFscGhhID0gMC4xMiArIDAuMTIgKiBNYXRoLnNpbih0aGlzLnRpbWUubm93ICogMC4wMTIpO1xuICAgICAgICBnLmZpbGxTdHlsZSgweDJiMTYxMCwgcHVsc2VBbHBoYSArIHRoaXMuaW5rUHVsc2UgKiAwLjEyKTtcbiAgICAgICAgZy5maWxsUm91bmRlZFJlY3Qoci54LCByLnksIHIud2lkdGgsIHIuaGVpZ2h0LCAxMCk7XG4gICAgICB9XG5cbiAgICAgIC8vIEFycml2YWwgZmxhc2hcbiAgICAgIGlmICh0aGlzLmJpbkZsYXNoW2ldID4gMCkge1xuICAgICAgICBnLmZpbGxTdHlsZSgweGM2OTUzYiwgdGhpcy5iaW5GbGFzaFtpXSAqIDAuMzUpO1xuICAgICAgICBnLmZpbGxSb3VuZGVkUmVjdChyLngsIHIueSwgci53aWR0aCwgci5oZWlnaHQsIDEwKTtcbiAgICAgIH1cblxuICAgICAgLy8gT3V0ZXIgaW5rIGJvcmRlciAodGhpY2tlciAmIGhpZ2hsaWdodGVkIHdoZW4gYWN0aXZlIHJvdXRlKVxuICAgICAgY29uc3QgYm9yZGVyQ29sb3IgPSBiaW4ud2FybmluZ0FjdGl2ZSA/IDB4YTgzZTMyIDogaXNTZWxlY3RlZCA/IDB4MmIyMTE4IDogMHg2ZjVlNGI7XG4gICAgICBnLmxpbmVTdHlsZShpc1NlbGVjdGVkID8gMy41IDogMiwgYm9yZGVyQ29sb3IsIDEpO1xuICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdChyLngsIHIueSwgci53aWR0aCwgci5oZWlnaHQsIDEwKTtcblxuICAgICAgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgICAgZy5saW5lU3R5bGUoMiwgMHhjNjk1M2IsIDAuODUpO1xuICAgICAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHIueCArIDMsIHIueSArIDMsIHIud2lkdGggLSA2LCByLmhlaWdodCAtIDYsIDgpO1xuICAgICAgfVxuXG4gICAgICAvLyBVcGRhdGUgbGFiZWxzXG4gICAgICBsYmwudGl0bGUuc2V0VGV4dChjb21wYWN0ID8gYmluLnNob3J0TGFiZWwgOiBiaW4ubmFtZSk7XG4gICAgICBsYmwuY291bnQuc2V0VGV4dChgJHtiaW4ucmVjcnVpdHMubGVuZ3RofS8ke2Jpbi5jYXBhY2l0eX1gKTtcblxuICAgICAgLy8gRHJhdyByZWNydWl0IHNsb3RzIGluc2lkZSBiaW5cbiAgICAgIGNvbnN0IGNvbHMgPSBiaW4ua2luZCA9PT0gJ2FyYmFuJyA/IChjb21wYWN0ID8gNSA6IDEwKSA6IChjb21wYWN0ID8gMyA6IDYpO1xuICAgICAgY29uc3Qgcm93cyA9IE1hdGguY2VpbChiaW4uY2FwYWNpdHkgLyBjb2xzKTtcbiAgICAgIGNvbnN0IHNsb3RQYWRYID0gMTA7XG4gICAgICBjb25zdCB0b3BPZmZzZXQgPSBjb21wYWN0ID8gMzAgOiAzNDtcbiAgICAgIGNvbnN0IGJvdHRvbU9mZnNldCA9IGNvbXBhY3QgPyAyNCA6IDMwO1xuICAgICAgY29uc3QgYXZhaWxXID0gci53aWR0aCAtIHNsb3RQYWRYICogMjtcbiAgICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDI0LCByLmhlaWdodCAtIHRvcE9mZnNldCAtIGJvdHRvbU9mZnNldCk7XG4gICAgICBjb25zdCBnYXAgPSBjb21wYWN0ID8gNCA6IDY7XG4gICAgICBjb25zdCBzbG90VyA9IE1hdGgubWluKDI4LCAoYXZhaWxXIC0gZ2FwICogKGNvbHMgLSAxKSkgLyBjb2xzKTtcbiAgICAgIGNvbnN0IHNsb3RIID0gTWF0aC5taW4oMjgsIChhdmFpbEggLSBnYXAgKiAocm93cyAtIDEpKSAvIHJvd3MpO1xuICAgICAgY29uc3Qgc3RhcnRYID0gci54ICsgKHIud2lkdGggLSAoc2xvdFcgKiBjb2xzICsgZ2FwICogKGNvbHMgLSAxKSkpICogMC41O1xuICAgICAgY29uc3Qgc3RhcnRZID0gci55ICsgdG9wT2Zmc2V0ICsgKGF2YWlsSCAtIChzbG90SCAqIHJvd3MgKyBnYXAgKiAocm93cyAtIDEpKSkgKiAwLjU7XG5cbiAgICAgIGZvciAobGV0IHMgPSAwOyBzIDwgYmluLmNhcGFjaXR5OyBzKyspIHtcbiAgICAgICAgY29uc3QgY29sID0gcyAlIGNvbHM7XG4gICAgICAgIGNvbnN0IHJvdyA9IE1hdGguZmxvb3IocyAvIGNvbHMpO1xuICAgICAgICBjb25zdCBzeCA9IHN0YXJ0WCArIGNvbCAqIChzbG90VyArIGdhcCk7XG4gICAgICAgIGNvbnN0IHN5ID0gc3RhcnRZICsgcm93ICogKHNsb3RIICsgZ2FwKTtcblxuICAgICAgICBjb25zdCByZWMgPSBiaW4ucmVjcnVpdHNbc107XG4gICAgICAgIGlmIChyZWMpIHtcbiAgICAgICAgICBnLmZpbGxTdHlsZShDTEFOU1tyZWMuY2xhbl0uY29sb3JOdW0sIDAuOTQpO1xuICAgICAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KHN4LCBzeSwgc2xvdFcsIHNsb3RILCA0KTtcbiAgICAgICAgICBnLmxpbmVTdHlsZSgxLjUsIDB4MmIyMTE4LCAwLjg1KTtcbiAgICAgICAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHN4LCBzeSwgc2xvdFcsIHNsb3RILCA0KTtcbiAgICAgICAgICBpZiAocmVjLmhhc0hvcnNlKSB7XG4gICAgICAgICAgICAvLyBHb2xkZW4gaG9yc2UgZG90IGluIGNvcm5lclxuICAgICAgICAgICAgZy5maWxsU3R5bGUoMHhmOGQ5N2MsIDEpO1xuICAgICAgICAgICAgZy5maWxsQ2lyY2xlKHN4ICsgc2xvdFcgLSA1LCBzeSArIDUsIDMuMik7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4ZDljY2IwLCAwLjYpO1xuICAgICAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KHN4LCBzeSwgc2xvdFcsIHNsb3RILCA0KTtcbiAgICAgICAgICBnLmxpbmVTdHlsZSgxLCAweDhiN2I2NiwgMC41NSk7XG4gICAgICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdChzeCwgc3ksIHNsb3RXLCBzbG90SCwgNCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gU3RhdHVzIC8gZGl2ZXJzaXR5IHN1bW1hcnkgbGluZVxuICAgICAgaWYgKGJpbi5raW5kID09PSAnYXJiYW4nKSB7XG4gICAgICAgIGNvbnN0IGRpc3RpbmN0ID0gQ0xBTl9JRFMuZmlsdGVyKChjKSA9PiBiaW4uY2xhbkNvdW50c1tjXSA+IDApLmxlbmd0aDtcbiAgICAgICAgY29uc3QgbWF4Q2xhbiA9IE1hdGgubWF4KC4uLkNMQU5fSURTLm1hcCgoYykgPT4gYmluLmNsYW5Db3VudHNbY10pKTtcbiAgICAgICAgaWYgKG1heENsYW4gPj0gNCkge1xuICAgICAgICAgIGxibC5zdGF0dXMuc2V0VGV4dCgnRmFjdGlvbmFsaXNtIFJpc2shJykuc2V0Q29sb3IoJyNBODNFMzInKTtcbiAgICAgICAgfSBlbHNlIGlmIChkaXN0aW5jdCA+PSAzKSB7XG4gICAgICAgICAgbGJsLnN0YXR1cy5zZXRUZXh0KGBIYXJtb255OiAke2Rpc3RpbmN0fSBDbGFuc2ApLnNldENvbG9yKCcjMkU2NDNEJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgbGJsLnN0YXR1cy5zZXRUZXh0KGBNaXggQ2xhbnMgKCR7ZGlzdGluY3R9IGFjdGl2ZSlgKS5zZXRDb2xvcignIzVBNEEzQScpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBob3JzZXMgPSBiaW4ucmVjcnVpdHMuZmlsdGVyKChyZWMpID0+IHJlYy5oYXNIb3JzZSkubGVuZ3RoO1xuICAgICAgICBpZiAoYmluLnJlY3J1aXRzLmxlbmd0aCA+PSBiaW4uY2FwYWNpdHkgLSAxKSB7XG4gICAgICAgICAgbGJsLnN0YXR1cy5zZXRUZXh0KCdOZWFyIE92ZXJmbG93IScpLnNldENvbG9yKCcjQTgzRTMyJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgbGJsLnN0YXR1cy5zZXRUZXh0KGBIb3JzZXMgUmVhZHk6ICR7aG9yc2VzfWApLnNldENvbG9yKCcjN0Q0QTE4Jyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNUaWxlcygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcblxuICAgIGZvciAoY29uc3QgdGlsZSBvZiB0aGlzLnNpbS50aWxlcykge1xuICAgICAgYWN0aXZlSWRzLmFkZCh0aWxlLmlkKTtcbiAgICAgIGxldCB2aXN1YWwgPSB0aGlzLnRpbGVWaXN1YWxzLmdldCh0aWxlLmlkKTtcbiAgICAgIGlmICghdmlzdWFsKSB7XG4gICAgICAgIHZpc3VhbCA9IHRoaXMuY3JlYXRlVGlsZVZpc3VhbCh0aWxlKTtcbiAgICAgICAgdGhpcy50aWxlVmlzdWFscy5zZXQodGlsZS5pZCwgdmlzdWFsKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMuZ2V0VGlsZVBvc2l0aW9uKHRpbGUpO1xuICAgICAgdmlzdWFsLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCB2aXN1YWxdIG9mIHRoaXMudGlsZVZpc3VhbHMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHZpc3VhbC5jb250YWluZXIuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnRpbGVWaXN1YWxzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVUaWxlVmlzdWFsKHRpbGU6IFJlY3J1aXRUaWxlKTogVGlsZVZpc3VhbCB7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIGNvbnRhaW5lci5zZXRTY2FsZSh0aGlzLmxheW91dC50aWxlU2l6ZSAvIDY0KTtcblxuICAgIC8vIEJhc2UgY2FydmVkIHdvb2RlbiB0aWxlICgyNTZ4MjU2IC0+IDY0eDY0IGxvY2FsKVxuICAgIGNvbnN0IHdvb2QgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnd29vZF90aWxlJykuc2V0U2NhbGUoMC4yNSk7XG4gICAgY29udGFpbmVyLmFkZCh3b29kKTtcblxuICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGNvbnN0IGNsYW5JbmZvID0gQ0xBTlNbdGlsZS5jbGFuXTtcblxuICAgIC8vIENsYW4gbWluZXJhbC1waWdtZW50IGJhbm5lciBoZWFkZXIgYmFyXG4gICAgZy5maWxsU3R5bGUoY2xhbkluZm8uY29sb3JOdW0sIDAuOTUpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KC0yNCwgLTI0LCA0OCwgMTYsIHsgdGw6IDQsIHRyOiA0LCBibDogMCwgYnI6IDAgfSk7XG4gICAgZy5saW5lU3R5bGUoMS41LCAweDJiMjExOCwgMC45KTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KC0yNCwgLTI0LCA0OCwgNDgsIDQpO1xuXG4gICAgLy8gRHJhdyBjcmlzcCBnZW9tZXRyaWMgY2xhbiBlbWJsZW0gaW4gY2VudGVyLXRvcFxuICAgIHRoaXMuZHJhd0NsYW5FbWJsZW0oZywgdGlsZS5jbGFuLCAwLCAtMTYpO1xuXG4gICAgLy8gRHJhdyByb2xlIGljb24gaW4gY2VudGVyLWJvdHRvbVxuICAgIHRoaXMuZHJhd1JvbGVJY29uKGcsIHRpbGUucm9sZSwgMCwgNyk7XG5cbiAgICAvLyBIb3JzZS1yZWxheSBnb2xkZW4gd2F4IHNlYWwgYmFkZ2UgaW4gdG9wLXJpZ2h0IGNvcm5lclxuICAgIGlmICh0aWxlLmhhc0hvcnNlKSB7XG4gICAgICBnLmZpbGxTdHlsZSgweGQ5YTEzMiwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMjAsIC0yMCwgOSk7XG4gICAgICBnLmxpbmVTdHlsZSgxLjUsIDB4MmIyMTE4LCAxKTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKDIwLCAtMjAsIDkpO1xuICAgICAgLy8gU2ltcGxlIGdvbGRlbiBob3JzZXNob2UgYXJjIGluc2lkZVxuICAgICAgZy5saW5lU3R5bGUoMiwgMHgyYjIxMTgsIDEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcuYXJjKDIwLCAtMjAsIDQuNSwgTWF0aC5QSSAqIDAuODUsIE1hdGguUEkgKiAyLjE1LCBmYWxzZSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICBjb250YWluZXIuYWRkKGcpO1xuXG4gICAgY29uc3Qgcm9sZUxibCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAyMSwgUk9MRVNbdGlsZS5yb2xlXS5sYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICc5cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjMkIyMTE4JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICBjb250YWluZXIuYWRkKHJvbGVMYmwpO1xuXG4gICAgdGhpcy50aWxlTGF5ZXIuYWRkKGNvbnRhaW5lcik7XG4gICAgcmV0dXJuIHsgY29udGFpbmVyLCBpZDogdGlsZS5pZCB9O1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q2xhbkVtYmxlbShnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsIGNsYW46IENsYW5JZCwgY3g6IG51bWJlciwgY3k6IG51bWJlcik6IHZvaWQge1xuICAgIGcuZmlsbFN0eWxlKDB4ZmZmOGVjLCAwLjk1KTtcbiAgICBpZiAoY2xhbiA9PT0gJ2ZhbGNvbicpIHtcbiAgICAgIC8vIFdpbmdlZCBjaGV2cm9uXG4gICAgICBnLmZpbGxUcmlhbmdsZShjeCAtIDEwLCBjeSArIDMsIGN4LCBjeSAtIDUsIGN4ICsgMTAsIGN5ICsgMyk7XG4gICAgICBnLmZpbGxTdHlsZShDTEFOUy5mYWxjb24uY29sb3JOdW0sIDEpO1xuICAgICAgZy5maWxsVHJpYW5nbGUoY3ggLSA1LCBjeSArIDMsIGN4LCBjeSAtIDEsIGN4ICsgNSwgY3kgKyAzKTtcbiAgICB9IGVsc2UgaWYgKGNsYW4gPT09ICd3b2xmJykge1xuICAgICAgLy8gVHdpbi1lYXIgZGlhbW9uZCBjcmVzdFxuICAgICAgZy5maWxsUG9pbnRzKFxuICAgICAgICBbXG4gICAgICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoY3ggLSA3LCBjeSArIDQpLFxuICAgICAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKGN4IC0gNSwgY3kgLSA1KSxcbiAgICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihjeCwgY3kgLSAxKSxcbiAgICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihjeCArIDUsIGN5IC0gNSksXG4gICAgICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoY3ggKyA3LCBjeSArIDQpLFxuICAgICAgICBdLFxuICAgICAgICB0cnVlLFxuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKGNsYW4gPT09ICdzdGFnJykge1xuICAgICAgLy8gQW50bGVyIGZvcmsgbGluZXNcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4ZmZmOGVjLCAwLjk1KTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhjeCwgY3kgKyA1KTtcbiAgICAgIGcubGluZVRvKGN4LCBjeSAtIDQpO1xuICAgICAgZy5tb3ZlVG8oY3gsIGN5ICsgMSk7XG4gICAgICBnLmxpbmVUbyhjeCAtIDcsIGN5IC0gNCk7XG4gICAgICBnLm1vdmVUbyhjeCwgY3kgKyAxKTtcbiAgICAgIGcubGluZVRvKGN4ICsgNywgY3kgLSA0KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBTdW4gY2lyY2xlICsgcmF5c1xuICAgICAgZy5maWxsQ2lyY2xlKGN4LCBjeSwgNC41KTtcbiAgICAgIGcubGluZVN0eWxlKDEuNSwgMHhmZmY4ZWMsIDAuOTUpO1xuICAgICAgZm9yIChsZXQgYSA9IDA7IGEgPCA4OyBhKyspIHtcbiAgICAgICAgY29uc3QgYW5nID0gKGEgKiBNYXRoLlBJKSAvIDQ7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKGN4ICsgTWF0aC5jb3MoYW5nKSAqIDUuNSwgY3kgKyBNYXRoLnNpbihhbmcpICogNS41KTtcbiAgICAgICAgZy5saW5lVG8oY3ggKyBNYXRoLmNvcyhhbmcpICogOCwgY3kgKyBNYXRoLnNpbihhbmcpICogOCk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JvbGVJY29uKGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgcm9sZTogUm9sZUlkLCBjeDogbnVtYmVyLCBjeTogbnVtYmVyKTogdm9pZCB7XG4gICAgZy5saW5lU3R5bGUoMiwgMHgyYjIxMTgsIDAuOTIpO1xuICAgIGcuZmlsbFN0eWxlKDB4MmIyMTE4LCAwLjkyKTtcbiAgICBpZiAocm9sZSA9PT0gJ3JpZGVyJykge1xuICAgICAgLy8gU3RpcnJ1cCAvIHNwZWFyaGVhZCByaWRlciBlbWJsZW1cbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhjeCAtIDEwLCBjeSArIDUpO1xuICAgICAgZy5saW5lVG8oY3ggKyA5LCBjeSAtIDYpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICBnLmZpbGxUcmlhbmdsZShjeCArIDExLCBjeSAtIDcsIGN4ICsgNCwgY3kgLSA3LCBjeCArIDgsIGN5IC0gMSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZShjeCAtIDUsIGN5ICsgMywgNCk7XG4gICAgfSBlbHNlIGlmIChyb2xlID09PSAnYXJjaGVyJykge1xuICAgICAgLy8gUmVjdXJ2ZSBib3cgJiBhcnJvd1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcuYXJjKGN4IC0gMiwgY3ksIDgsIC1NYXRoLlBJICogMC40NSwgTWF0aC5QSSAqIDAuNDUsIGZhbHNlKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKGN4IC0gOSwgY3kpO1xuICAgICAgZy5saW5lVG8oY3ggKyAxMCwgY3kpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICBnLmZpbGxUcmlhbmdsZShjeCArIDExLCBjeSwgY3ggKyA2LCBjeSAtIDMsIGN4ICsgNiwgY3kgKyAzKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gU3VwcGx5IHdhZ29uIHdoZWVsXG4gICAgICBnLnN0cm9rZUNpcmNsZShjeCwgY3ksIDcuNSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oY3ggLSA3LCBjeSk7XG4gICAgICBnLmxpbmVUbyhjeCArIDcsIGN5KTtcbiAgICAgIGcubW92ZVRvKGN4LCBjeSAtIDcpO1xuICAgICAgZy5saW5lVG8oY3gsIGN5ICsgNyk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRlcih4OiBudW1iZXIsIHk6IG51bWJlciwgbWVzc2FnZTogc3RyaW5nLCBjb2xvcjogc3RyaW5nLCBzaXplOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB0ZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBgJHtzaXplfXB4YCxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjRjZFRURCJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMzApO1xuICAgIHRoaXMuZnhMYXllci5hZGQodGV4dCk7XG4gICAgdGhpcy5mbG9hdGVycy5wdXNoKHsgdGV4dCwgdnk6IC0zNCwgbGlmZTogMS40NSwgbWF4TGlmZTogMS40NSB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TZWFsQnVyc3QoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzZWFsID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSwgJ2RlY2ltYWxfc2VhbCcpLnNldFNjYWxlKDAuMTIpLnNldERlcHRoKDI4KS5zZXRBbHBoYSgwLjk1KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogc2VhbCxcbiAgICAgIHNjYWxlOiAwLjM0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogNjUwLFxuICAgICAgZWFzZTogJ0N1YmljLk91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBzZWFsLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRmxvYXRlcnMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmZsb2F0ZXJzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBmID0gdGhpcy5mbG9hdGVyc1tpXTtcbiAgICAgIGYubGlmZSAtPSBkdDtcbiAgICAgIGYudGV4dC55ICs9IGYudnkgKiBkdDtcbiAgICAgIGYudGV4dC5zZXRBbHBoYShNYXRoLm1heCgwLCBmLmxpZmUgLyBmLm1heExpZmUpKTtcbiAgICAgIGlmIChmLmxpZmUgPD0gMCkge1xuICAgICAgICBmLnRleHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmZsb2F0ZXJzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IENsYW5JZCwgQ29uY2VwdEtleSwgUm9sZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIENsYW5JbmZvIHtcbiAgaWQ6IENsYW5JZDtcbiAgbmFtZTogc3RyaW5nO1xuICBzaG9ydE5hbWU6IHN0cmluZztcbiAgY29sb3JIZXg6IHN0cmluZztcbiAgY29sb3JOdW06IG51bWJlcjtcbiAgbGlnaHRIZXg6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IENMQU5TOiBSZWNvcmQ8Q2xhbklkLCBDbGFuSW5mbz4gPSB7XG4gIGZhbGNvbjoge1xuICAgIGlkOiAnZmFsY29uJyxcbiAgICBuYW1lOiAnRmFsY29uIENsYW4nLFxuICAgIHNob3J0TmFtZTogJ0ZhbGNvbicsXG4gICAgY29sb3JIZXg6ICcjQjg0QTM5JyxcbiAgICBjb2xvck51bTogMHhiODRhMzksXG4gICAgbGlnaHRIZXg6ICcjRjNENkNGJyxcbiAgfSxcbiAgd29sZjoge1xuICAgIGlkOiAnd29sZicsXG4gICAgbmFtZTogJ1dvbGYgQ2xhbicsXG4gICAgc2hvcnROYW1lOiAnV29sZicsXG4gICAgY29sb3JIZXg6ICcjMkY1RDdDJyxcbiAgICBjb2xvck51bTogMHgyZjVkN2MsXG4gICAgbGlnaHRIZXg6ICcjRDBFMEVDJyxcbiAgfSxcbiAgc3RhZzoge1xuICAgIGlkOiAnc3RhZycsXG4gICAgbmFtZTogJ1N0YWcgQ2xhbicsXG4gICAgc2hvcnROYW1lOiAnU3RhZycsXG4gICAgY29sb3JIZXg6ICcjM0U2QjQ4JyxcbiAgICBjb2xvck51bTogMHgzZTZiNDgsXG4gICAgbGlnaHRIZXg6ICcjRDVFNkQ4JyxcbiAgfSxcbiAgc3VuOiB7XG4gICAgaWQ6ICdzdW4nLFxuICAgIG5hbWU6ICdTdW4gQ2xhbicsXG4gICAgc2hvcnROYW1lOiAnU3VuJyxcbiAgICBjb2xvckhleDogJyNCNjgyMjgnLFxuICAgIGNvbG9yTnVtOiAweGI2ODIyOCxcbiAgICBsaWdodEhleDogJyNGNEU1QzQnLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IENMQU5fSURTOiBDbGFuSWRbXSA9IFsnZmFsY29uJywgJ3dvbGYnLCAnc3RhZycsICdzdW4nXTtcblxuZXhwb3J0IGludGVyZmFjZSBSb2xlSW5mbyB7XG4gIGlkOiBSb2xlSWQ7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIHBsdXJhbDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgUk9MRVM6IFJlY29yZDxSb2xlSWQsIFJvbGVJbmZvPiA9IHtcbiAgcmlkZXI6IHsgaWQ6ICdyaWRlcicsIGxhYmVsOiAnUmlkZXInLCBwbHVyYWw6ICdSaWRlcnMnIH0sXG4gIGFyY2hlcjogeyBpZDogJ2FyY2hlcicsIGxhYmVsOiAnQXJjaGVyJywgcGx1cmFsOiAnQXJjaGVycycgfSxcbiAgc3VwcGx5OiB7IGlkOiAnc3VwcGx5JywgbGFiZWw6ICdTdXBwbHknLCBwbHVyYWw6ICdTdXBwbHknIH0sXG59O1xuXG5leHBvcnQgY29uc3QgUk9MRV9JRFM6IFJvbGVJZFtdID0gWydyaWRlcicsICdhcmNoZXInLCAnc3VwcGx5J107XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2xvc3NhcnlFbnRyeSB7XG4gIGtleTogc3RyaW5nO1xuICB0ZXJtOiBzdHJpbmc7XG4gIHRhZzogc3RyaW5nO1xuICBkZWZpbml0aW9uOiBzdHJpbmc7XG4gIHJlYWxXb3JsZDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgR0xPU1NBUlk6IEdsb3NzYXJ5RW50cnlbXSA9IFtcbiAge1xuICAgIGtleTogJ2FyYmFuJyxcbiAgICB0ZXJtOiAnQXJiYW4nLFxuICAgIHRhZzogJzEwIFBlb3BsZScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgc21hbGxlc3QgZGVjaW1hbCBzcXVhZCBvZiAxMCBwZW9wbGUgZnJvbSBtaXhlZCBjbGFucyB3aG8gbGl2ZWQsIHRyYWluZWQsIGFuZCBzdXBwb3J0ZWQgb25lIGFub3RoZXIgYXMgYSBzaW5nbGUgdGVhbS4nLFxuICAgIHJlYWxXb3JsZDogJ1NpbWlsYXIgdG8gYSBtb2Rlcm4gY2xhc3Nyb29tIHByb2plY3QgZ3JvdXAsIGZpcmVob3VzZSBjcmV3LCBvciBzbWFsbCB3b3JrIHNxdWFkLicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICdqYWd1bicsXG4gICAgdGVybTogJ0phZ3VuJyxcbiAgICB0YWc6ICcxMDAgUGVvcGxlICgxMCBBcmJhbnMpJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgY29tcGFueSBvZiAxMDAgcGVvcGxlIGZvcm1lZCBieSBncm91cGluZyAxMCBBcmJhbnMgdG9nZXRoZXIuIEluIHRoaXMgZmFzdC1wYWNlZCBzaGlmdCwgZXZlcnkgMyBBcmJhbnMgeW91IG9yZ2FuaXplIHByb21vdGVzIHRvIGEgSmFndW4hJyxcbiAgICByZWFsV29ybGQ6ICdMaWtlIGEgc2Nob29sIGdyYWRlIGxldmVsIG9yIGEgbmVpZ2hib3Job29kIGxvZ2lzdGljcyBicmFuY2ggY29vcmRpbmF0aW5nIG11bHRpcGxlIHNtYWxsIHRlYW1zLicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICdtaW5nZ2hhbicsXG4gICAgdGVybTogJ01pbmdnaGFuJyxcbiAgICB0YWc6ICcxLDAwMCBQZW9wbGUgKDEwIEphZ3VucyknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBsYXJnZSByZWdpbWVudCBvZiAxLDAwMCBwZW9wbGUgb3ZlcnNlZW4gYnkgYW4gYXBwb2ludGVkIGNvbW1hbmRlciBjaG9zZW4gZm9yIG1lcml0IGFuZCBza2lsbCByYXRoZXIgdGhhbiBmYW1pbHkgYmlydGguJyxcbiAgICByZWFsV29ybGQ6ICdDb21wYXJhYmxlIHRvIGEgcmVnaW9uYWwgaG9zcGl0YWwgbmV0d29yayBvciBhIDEsMDAwLXBlcnNvbiBjaXR5IHRyYW5zaXQgZGVwYXJ0bWVudC4nLFxuICB9LFxuICB7XG4gICAga2V5OiAndHVtZW4nLFxuICAgIHRlcm06ICdUdW1lbicsXG4gICAgdGFnOiAnMTAsMDAwIFBlb3BsZSAoMTAgTWluZ2doYW5zKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgZ3JhbmQgZGl2aXNpb24gb2YgMTAsMDAwIHBlb3BsZVx1MjAxNHNob3dpbmcgaG93IG11bHRpcGx5aW5nIGJ5IDEwIG1ha2VzIGh1Z2Ugb3JnYW5pemF0aW9ucyBlYXN5IHRvIGNvdW50LCBmZWVkLCBhbmQgY29vcmRpbmF0ZS4nLFxuICAgIHJlYWxXb3JsZDogJ0xpa2UgYSBuYXRpb25hbCBkaXNhc3Rlci1yZWxpZWYgY29ycHMgb3JnYW5pemVkIGNsZWFubHkgaW4gcG93ZXJzIG9mIDEwLicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICd5YXNzYScsXG4gICAgdGVybTogJ1lhc3NhJyxcbiAgICB0YWc6ICdJbXBlcmlhbCBDb2RlIG9mIExhdycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBIHNoYXJlZCBzZXQgb2Ygd3JpdHRlbiBydWxlcyBhbmQgbWVyaXQtYmFzZWQgc3RhbmRhcmRzIHRoYXQgYXBwbGllZCBmYWlybHkgYWNyb3NzIGFsbCBjbGFucyBzbyBldmVyeW9uZSBmb2xsb3dlZCB0aGUgc2FtZSBwbGF5Ym9vay4nLFxuICAgIHJlYWxXb3JsZDogJ1dvcmtzIGxpa2UgYSBjb21tdW5pdHkgY2hhcnRlciwgc2Nob29sIGNvZGUgb2YgY29uZHVjdCwgb3Igc3RhbmRhcmQgb3BlcmF0aW5nIGhhbmRib29rLicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICdmYWN0aW9uYWxpc20nLFxuICAgIHRlcm06ICdUcmliYWwgRmFjdGlvbmFsaXNtJyxcbiAgICB0YWc6ICdSaXZhbCBDbGlxdWVzJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1doZW4gdG9vIG1hbnkgbWVtYmVycyBmcm9tIG9uZSByaXZhbCBncm91cCBjbHVzdGVyIHRvZ2V0aGVyIGFuZCBwdXQgdGhlaXIgb3duIGNsaXF1ZSBhaGVhZCBvZiB0aGUgd2hvbGUgY29tbXVuaXR5LicsXG4gICAgcmVhbFdvcmxkOiAnTWl4aW5nIGRpdmVyc2UgYmFja2dyb3VuZHMgb24gYSB0ZWFtIGJ1aWxkcyB0cnVzdCBhbmQgcHJldmVudHMgXCJ1cyB2cy4gdGhlbVwiIGNvbmZsaWN0LicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICdob3JzZV9yZWxheScsXG4gICAgdGVybTogJ0hvcnNlLVJlbGF5IChZYW0pJyxcbiAgICB0YWc6ICdFeHByZXNzIFN1cHBseSBOZXR3b3JrJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgbmV0d29yayBvZiByZWxheSBzdGF0aW9ucyBzdG9ja2VkIHdpdGggZnJlc2ggaG9yc2VzLCByaWRlcnMsIGFuZCBzdXBwbGllcyBzbyBtZXNzYWdlcyBhbmQgYWlkIGNvdWxkIHRyYXZlbCBodW5kcmVkcyBvZiBtaWxlcyByYXBpZGx5LicsXG4gICAgcmVhbFdvcmxkOiAnQW4gZWFybHkgYW5jZXN0b3Igb2YgZXhwcmVzcyBwb3N0YWwgc2VydmljZXMsIHJlbGF5IHNoaXBwaW5nIGh1YnMsIGFuZCBzdXBwbHktY2hhaW4gbG9naXN0aWNzLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIFR1dG9yaWFsU3RlcERlZiB7XG4gIHN0ZXBUYWc6IHN0cmluZztcbiAgdGl0bGU6IHN0cmluZztcbiAgYm9keTogc3RyaW5nO1xuICBwcm9tcHQ6IHN0cmluZztcbiAgdm9jYWJLZXlzOiBzdHJpbmdbXTtcbiAgLyoqIElmIHRydWUsIHBsYXllciBjbGlja3MgQ29udGludWUgaW5zdGVhZCBvZiB3YWl0aW5nIGZvciBhIGdhbWVwbGF5IGFjdGlvbiAqL1xuICBtYW51YWxOZXh0PzogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNvbnN0IFRVVE9SSUFMX1NURVBTOiBUdXRvcmlhbFN0ZXBEZWZbXSA9IFtcbiAge1xuICAgIHN0ZXBUYWc6ICdTdGVwIDEgb2YgNCcsXG4gICAgdGl0bGU6ICdXZWxjb21lLCBZYXNzYSBPcmdhbml6ZXInLFxuICAgIGJvZHk6ICdZb3VyIG1pc3Npb24gaXMgdG8gYmxlbmQgZm91ciByaXZhbCBzdGVwcGUgY2xhbnMgKEZhbGNvbiwgV29sZiwgU3RhZywgU3VuKSBpbnRvIGJhbGFuY2VkIDEwLXBlcnNvbiB0ZWFtcyBjYWxsZWQgQXJiYW5zLiBXb29kZW4gcmVjcnVpdCB0aWxlcyBzbGlkZSBhbG9uZyB0aGUgaW5rIHRyYWNrIHRvd2FyZCB5b3VyIHNvcnRpbmcgZ2F0ZXMuJyxcbiAgICBwcm9tcHQ6ICdSZWFkeT8gQ2xpY2sgQ29udGludWUgdG8gb3BlbiB5b3VyIGZpcnN0IHNvcnRpbmcgZ2F0ZS4nLFxuICAgIHZvY2FiS2V5czogWydhcmJhbicsICd5YXNzYSddLFxuICAgIG1hbnVhbE5leHQ6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBzdGVwVGFnOiAnU3RlcCAyIG9mIDQnLFxuICAgIHRpdGxlOiAnVG9nZ2xlIGEgU29ydGluZyBHYXRlJyxcbiAgICBib2R5OiAnRWFjaCByZWNydWl0IHRpbGUgc2hvd3MgaXRzIENsYW4gY29sb3IsIFJvbGUgKFJpZGVyLCBBcmNoZXIsIG9yIFN1cHBseSksIGFuZCBhbiBvcHRpb25hbCBnb2xkZW4gSG9yc2UtUmVsYXkgc2VhbC4gWW91IGNhbiByb3V0ZSByZWNydWl0cyBieSBjbGlja2luZyBhbnkgR2F0ZSBsZXZlciBvciBCaW4gZGlyZWN0bHlcdTIwMTRvciBwcmVzc2luZyBrZXlzIDEsIDIsIG9yIDMuJyxcbiAgICBwcm9tcHQ6ICdBY3Rpb246IFN3aXRjaCB5b3VyIHJvdXRlIHRvIEFyYmFuIEJldGEgKGNsaWNrIEJpbiAyIG9yIHByZXNzIGtleSAyKS4nLFxuICAgIHZvY2FiS2V5czogWydhcmJhbiddLFxuICB9LFxuICB7XG4gICAgc3RlcFRhZzogJ1N0ZXAgMyBvZiA0JyxcbiAgICB0aXRsZTogJ01peCBDbGFucyB0byBQcmV2ZW50IEZhY3Rpb25hbGlzbScsXG4gICAgYm9keTogJ05ldmVyIHBhY2sgdG9vIG1hbnkgcmVjcnVpdHMgZnJvbSB0aGUgc2FtZSBjbGFuIGludG8gb25lIEFyYmFuISBJZiBvbmUgY2xhbiBtYWtlcyB1cCB0b28gbXVjaCBvZiBhIHNxdWFkLCBUcmliYWwgRmFjdGlvbmFsaXNtIHNwYXJrcyBhIGRhcmsgaW5rIGZsYXNoIGFuZCBjb3N0cyBDb2hlc2lvbi4gU3ByZWFkIHJpdmFsIGNsYW5zIGFjcm9zcyBBcmJhbiBBbHBoYSAoMSkgYW5kIEFyYmFuIEJldGEgKDIpLicsXG4gICAgcHJvbXB0OiAnQWN0aW9uOiBSb3V0ZSAzIHJlY3J1aXRzIGludG8geW91ciBBcmJhbnMgdG8gc2VlIGNsYW4gZGl2ZXJzaXR5IGluIGFjdGlvbi4nLFxuICAgIHZvY2FiS2V5czogWydmYWN0aW9uYWxpc20nXSxcbiAgfSxcbiAge1xuICAgIHN0ZXBUYWc6ICdTdGVwIDQgb2YgNCcsXG4gICAgdGl0bGU6ICdIb3JzZS1SZWxheSBSZXNlcnZlIChCaW4gMyknLFxuICAgIGJvZHk6ICdCaW4gMyBpcyB5b3VyIEhvcnNlLVJlbGF5ICYgTG9naXN0aWNzIFJlc2VydmUuIFVzZSBpdCBib3RoIHRvIGZ1bGZpbGwgVXJnZW50IFRyaWJ1dGUgT3JkZXJzICh0aW1lZCByZXF1ZXN0cyBmb3IgUmlkZXJzLCBBcmNoZXJzLCBTdXBwbHksIG9yIFJlbGF5IEhvcnNlcykgYW5kIGFzIGEgc2FmZXR5IGxhbmUgd2hlbiBhIGNsYW4gd291bGQgdW5iYWxhbmNlIHlvdXIgQXJiYW5zLicsXG4gICAgcHJvbXB0OiAnQWN0aW9uOiBSb3V0ZSAxIHJlY3J1aXQgaW50byBSZXNlcnZlIChCaW4gMyBvciBwcmVzcyBrZXkgMykgdG8gYmVnaW4gdGhlIGZ1bGwgc2hpZnQhJyxcbiAgICB2b2NhYktleXM6IFsnaG9yc2VfcmVsYXknXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ29uY2VwdFBvcHVwRGVmIHtcbiAga2lja2VyOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGJvZHk6IHN0cmluZztcbiAgcmVhbFdvcmxkOiBzdHJpbmc7XG4gIHZvY2FiS2V5czogc3RyaW5nW107XG59XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUX1BPUFVQUzogUmVjb3JkPENvbmNlcHRLZXksIENvbmNlcHRQb3B1cERlZj4gPSB7XG4gIGZhY3Rpb25hbGlzbToge1xuICAgIGtpY2tlcjogJ1dhcm5pbmc6IENsYW4gSW1iYWxhbmNlJyxcbiAgICB0aXRsZTogJ1RyaWJhbCBGYWN0aW9uYWxpc20gVGVuc2lvbicsXG4gICAgYm9keTogJ09uZSBjbGFuIGlzIHN0YXJ0aW5nIHRvIGRvbWluYXRlIHRoaXMgQXJiYW4hIFB1dHRpbmcgNCBvciBtb3JlIG1lbWJlcnMgb2YgdGhlIHNhbWUgcml2YWwgY2xhbiBpbiBvbmUgc3F1YWQgY3JlYXRlcyB0ZW5zaW9uXHUyMDE0YW5kIGFkZGluZyBhIDV0aCB0cmlnZ2VycyBhIEZhY3Rpb25hbGlzbSBQZW5hbHR5IHRoYXQgY29zdHMgYSBDb2hlc2lvbiBTZWFsLiBEaXZlcnQgcmVwZWF0IGNsYW5zIHRvIHlvdXIgb3RoZXIgQXJiYW4gb3IgUmVzZXJ2ZSEnLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IFNjaG9vbHMsIHNwb3J0cyBsZWFndWVzLCBhbmQgbW9kZXJuIGNvbXBhbmllcyBpbnRlbnRpb25hbGx5IG1peCB0ZWFtcyBhY3Jvc3MgZGVwYXJ0bWVudHMgc28gcGVvcGxlIGNvbGxhYm9yYXRlIGFjcm9zcyBib3VuZGFyaWVzIGluc3RlYWQgb2YgZm9ybWluZyBjb21wZXRpbmcgY2xpcXVlcy4nLFxuICAgIHZvY2FiS2V5czogWydmYWN0aW9uYWxpc20nLCAneWFzc2EnXSxcbiAgfSxcbiAgdHJpYnV0ZToge1xuICAgIGtpY2tlcjogJ05ldyBTeXN0ZW06IFRpbWVkIExvZ2lzdGljcycsXG4gICAgdGl0bGU6ICdVcmdlbnQgSG9yc2UtUmVsYXkgVHJpYnV0ZScsXG4gICAgYm9keTogJ0FuIGltcGVyaWFsIGNvdXJpZXIgcG9zdCBuZWVkcyBzcGVjaWZpYyByb2xlcyBvciBSZWxheSBIb3JzZXMhIFdhdGNoIHRoZSBnb2xkZW4gYmFubmVyIGF0IHRoZSB0b3AgYW5kIHJvdXRlIG1hdGNoaW5nIHJlY3J1aXRzIGludG8gQmluIDMgKFJlc2VydmUpLiBPbmNlIEJpbiAzIGhvbGRzIHRoZSByZXF1ZXN0ZWQgY29tYmluYXRpb24sIHRoZSB0cmlidXRlIGRpc3BhdGNoZXMgYXV0b21hdGljYWxseSBmb3IgYm9udXMgSW1wZXJpYWwgRmF2b3IhJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBUaGUgc3RlcHBlIEhvcnNlLVJlbGF5IChZYW0pIHdvcmtlZCBsaWtlIGEgbW9kZXJuIGV4cHJlc3Mgc2hpcHBpbmcgaHViXHUyMDE0bWF0Y2hpbmcgdGhlIHJpZ2h0IHJlc291cmNlcyB0byB1cmdlbnQgb3JkZXJzIG9uIGEgZGVhZGxpbmUgd2l0aG91dCBvdmVyZmxvd2luZyB0aGUgd2FyZWhvdXNlLicsXG4gICAgdm9jYWJLZXlzOiBbJ2hvcnNlX3JlbGF5J10sXG4gIH0sXG4gIGphZ3VuOiB7XG4gICAga2lja2VyOiAnRGVjaW1hbCBQcm9tb3Rpb24hJyxcbiAgICB0aXRsZTogJ0phZ3VuIEZvcm1lZCAoMTAwLVNjYWxlIFRpZXIpJyxcbiAgICBib2R5OiAnWW91IG9yZ2FuaXplZCAzIGJhbGFuY2VkIEFyYmFuc1x1MjAxNHByb21vdGluZyB5b3VyIGNvbW1hbmQgdG8gYSBKYWd1biEgSGlzdG9yaWNhbGx5LCAxMCBBcmJhbnMgb2YgMTAgd2FycmlvcnMgZm9ybWVkIGEgSmFndW4gb2YgMTAwIChzY2FsZWQgdG8gMyBBcmJhbnMgaGVyZSBmb3IgYSBicmlzayBzaGlmdCkuIEV2ZXJ5IGRlY2ltYWwgdGllciBtYWtlcyBsYXJnZXIgZ3JvdXBzIGVhc2llciB0byBjb29yZGluYXRlLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogQmFzZS0xMCAoZGVjaW1hbCkgZ3JvdXBpbmcgaXMgdGhlIHNhbWUgc3lzdGVtIGJlaGluZCBvdXIgcGxhY2UtdmFsdWUgbWF0aCAoMTBzLCAxMDBzLCAxLDAwMHMpIGFuZCBsYXJnZSBldmVudCBsb2dpc3RpY3MuJyxcbiAgICB2b2NhYktleXM6IFsnYXJiYW4nLCAnamFndW4nXSxcbiAgfSxcbiAgbWluZ2doYW46IHtcbiAgICBraWNrZXI6ICdTaGlmdCBHb2FsIFJlYWNoZWQhJyxcbiAgICB0aXRsZTogJ01pbmdnaGFuIEZvcm1lZCAoMSwwMDAtU2NhbGUgVGllciknLFxuICAgIGJvZHk6ICdPdXRzdGFuZGluZyB3b3JrLCBPcmdhbml6ZXIhIFdpdGggMiBKYWd1bnMgdW5pdGVkICg2IGJhbGFuY2VkIEFyYmFucyksIHlvdSBoYXZlIGFzc2VtYmxlZCBhIE1pbmdnaGFuXHUyMDE0aGlzdG9yaWNhbGx5IDEsMDAwIHBlb3BsZSBvcmdhbml6ZWQgYnkgbWVyaXQgYW5kIHRlYW13b3JrIGluc3RlYWQgb2Ygcml2YWwgY2xhbiBsb3lhbHRpZXMuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBTY2FsaW5nIGZyb20gMTAgdG8gMTAwIHRvIDEsMDAwIHdpdGggY29uc2lzdGVudCBydWxlcyBsZXRzIGVtZXJnZW5jeSByZXNwb25kZXJzIGFuZCBjaXZpYyBwbGFubmVycyBjb29yZGluYXRlIGh1Z2Ugb3BlcmF0aW9ucyBjYWxtbHkuJyxcbiAgICB2b2NhYktleXM6IFsnbWluZ2doYW4nLCAndHVtZW4nXSxcbiAgfSxcbiAgdHVtZW46IHtcbiAgICBraWNrZXI6ICdHcmFuZCBEZWNpbWFsIE1hc3RlcnkhJyxcbiAgICB0aXRsZTogJ1R1bWVuIEZvcm1lZCAoMTAsMDAwLVNjYWxlIFRpZXIpJyxcbiAgICBib2R5OiAnWW91IHJlYWNoZWQgdGhlIGxlZ2VuZGFyeSBUdW1lbiB0aWVyXHUyMDE0aGlzdG9yaWNhbGx5IDEwLDAwMCBwZW9wbGUgdW5pdGVkIHVuZGVyIG9uZSBkZWNpbWFsIG1hdHJpeCEgWW91ciBzb3J0aW5nIGdhdGVzIGtlcHQgcml2YWwgY2xhbnMgaGFybW9uaW91cyBhbmQgcmVsYXkgc3RhdGlvbnMgd2VsbCBzdXBwbGllZC4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IE1hc3RlcmluZyBuZXN0ZWQgdGllcnMgKDEwIFx1MjE5MiAxMDAgXHUyMTkyIDEsMDAwIFx1MjE5MiAxMCwwMDApIGlzIGEgZm91bmRhdGlvbmFsIHNraWxsIGluIHN5c3RlbXMgdGhpbmtpbmcsIGFjY291bnRpbmcsIGFuZCBwcm9qZWN0IG1hbmFnZW1lbnQuJyxcbiAgICB2b2NhYktleXM6IFsndHVtZW4nLCAneWFzc2EnXSxcbiAgfSxcbn07XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IENMQU5fSURTLCBST0xFX0lEUyB9IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uJztcbmltcG9ydCB0eXBlIHtcbiAgQ2xhbklkLFxuICBDb25jZXB0S2V5LFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgR2FtZVN0YXRzLFxuICBSZWNydWl0VGlsZSxcbiAgUm9sZUlkLFxuICBTY3JlZW5Nb2RlLFxuICBUcmlidXRlT3JkZXIsXG4gIFR1dG9yaWFsU3RhdGUsXG4gIFVuaXRCaW5TdGF0ZSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIGdhdGVfY2hhbmdlZDogKHBheWxvYWQ6IHsgYWN0aXZlQmluOiAwIHwgMSB8IDI7IGdhdGUxVG9CaW4wOiBib29sZWFuOyBnYXRlMlRvQmluMTogYm9vbGVhbiB9KSA9PiB2b2lkO1xuICB0aWxlX3NwYXduZWQ6ICh0aWxlOiBSZWNydWl0VGlsZSkgPT4gdm9pZDtcbiAgdGlsZV9yb3V0ZWQ6IChwYXlsb2FkOiB7IHRpbGU6IFJlY3J1aXRUaWxlOyBiaW5JbmRleDogMCB8IDEgfCAyIH0pID0+IHZvaWQ7XG4gIHRlbnNpb25fd2FybmluZzogKHBheWxvYWQ6IHsgYmluSW5kZXg6IDAgfCAxIHwgMjsgcmVhc29uOiAnZmFjdGlvbmFsaXNtJyB8ICdvdmVyZmxvdycgfSkgPT4gdm9pZDtcbiAgZmFjdGlvbmFsaXNtX3BlbmFsdHk6IChwYXlsb2FkOiB7IGJpbkluZGV4OiAwIHwgMSB8IDI7IGNsYW46IENsYW5JZCB9KSA9PiB2b2lkO1xuICBvdmVyZmxvd19wZW5hbHR5OiAocGF5bG9hZDogeyBiaW5JbmRleDogMCB8IDEgfCAyIH0pID0+IHZvaWQ7XG4gIGFyYmFuX2NvbXBsZXRlOiAocGF5bG9hZDogeyBiaW5JbmRleDogMCB8IDE7IGhhcm1vbmlvdXM6IGJvb2xlYW47IGZhdm9yQXdhcmRlZDogbnVtYmVyOyB0b3RhbEFyYmFuczogbnVtYmVyIH0pID0+IHZvaWQ7XG4gIHByb21vdGlvbjogKHBheWxvYWQ6IHsgdGllcjogJ2phZ3VuJyB8ICdtaW5nZ2hhbicgfCAndHVtZW4nOyBjb3VudDogbnVtYmVyOyBmYXZvckF3YXJkZWQ6IG51bWJlciB9KSA9PiB2b2lkO1xuICB0cmlidXRlX25ldzogKG9yZGVyOiBUcmlidXRlT3JkZXIpID0+IHZvaWQ7XG4gIHRyaWJ1dGVfY29tcGxldGU6IChwYXlsb2FkOiB7IG9yZGVyOiBUcmlidXRlT3JkZXI7IGZhdm9yQXdhcmRlZDogbnVtYmVyIH0pID0+IHZvaWQ7XG4gIHRyaWJ1dGVfbWlzc2VkOiAob3JkZXI6IFRyaWJ1dGVPcmRlcikgPT4gdm9pZDtcbiAgY29uY2VwdF90cmlnZ2VyOiAoa2V5OiBDb25jZXB0S2V5KSA9PiB2b2lkO1xuICB0dXRvcmlhbF91cGRhdGU6ICh0dXRvcmlhbDogVHV0b3JpYWxTdGF0ZSkgPT4gdm9pZDtcbiAgc2hpZnRfZW5kOiAocGF5bG9hZDogeyB2aWN0b3J5OiBib29sZWFuOyBzdGF0czogR2FtZVN0YXRzOyBzY29yZTogbnVtYmVyIH0pID0+IHZvaWQ7XG4gIHN0YXRlX2NoYW5nZTogKHNuYXBzaG90OiBHYW1lU3RhdGVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgcmVzZXJ2ZV9jbGVhcmVkOiAoY291bnQ6IG51bWJlcikgPT4gdm9pZDtcbn1cblxuZnVuY3Rpb24gY3JlYXRlRW1wdHlCaW4oXG4gIGluZGV4OiAwIHwgMSB8IDIsXG4gIG5hbWU6IHN0cmluZyxcbiAgc2hvcnRMYWJlbDogc3RyaW5nLFxuICBraW5kOiAnYXJiYW4nIHwgJ3Jlc2VydmUnLFxuICBjYXBhY2l0eTogbnVtYmVyLFxuKTogVW5pdEJpblN0YXRlIHtcbiAgcmV0dXJuIHtcbiAgICBpbmRleCxcbiAgICBuYW1lLFxuICAgIHNob3J0TGFiZWwsXG4gICAga2luZCxcbiAgICBjYXBhY2l0eSxcbiAgICByZWNydWl0czogW10sXG4gICAgY2xhbkNvdW50czogeyBmYWxjb246IDAsIHdvbGY6IDAsIHN0YWc6IDAsIHN1bjogMCB9LFxuICAgIHRlbnNpb246IDAsXG4gICAgd2FybmluZ0FjdGl2ZTogZmFsc2UsXG4gIH07XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxTdGF0cygpOiBHYW1lU3RhdHMge1xuICByZXR1cm4ge1xuICAgIGFyYmFuc0NvbXBsZXRlZDogMCxcbiAgICBoYXJtb25pb3VzQXJiYW5zOiAwLFxuICAgIGphZ3Vuc0Zvcm1lZDogMCxcbiAgICBtaW5nZ2hhbnNGb3JtZWQ6IDAsXG4gICAgdHVtZW5zRm9ybWVkOiAwLFxuICAgIHRyaWJ1dGVzQ29tcGxldGVkOiAwLFxuICAgIHRyaWJ1dGVzTWlzc2VkOiAwLFxuICAgIGZhY3Rpb25hbGlzbVBlbmFsdGllczogMCxcbiAgICBvdmVyZmxvd1BlbmFsdGllczogMCxcbiAgICByZWNydWl0c1NvcnRlZDogMCxcbiAgfTtcbn1cblxuZXhwb3J0IGNsYXNzIE1hdHJpeFNpbSBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudHM+IHtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyBzY29yZSA9IDA7XG4gIHB1YmxpYyBsaXZlcyA9IDQ7XG4gIHB1YmxpYyByZWFkb25seSBtYXhMaXZlcyA9IDQ7XG4gIHB1YmxpYyB0YXJnZXRBcmJhbnMgPSA2O1xuICBwdWJsaWMgZW5kbGVzc01vZGUgPSBmYWxzZTtcbiAgcHVibGljIHZpY3RvcnkgPSBmYWxzZTtcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuXG4gIHB1YmxpYyBnYXRlMVRvQmluMCA9IHRydWU7XG4gIHB1YmxpYyBnYXRlMlRvQmluMSA9IHRydWU7XG5cbiAgcHVibGljIHRpbGVzOiBSZWNydWl0VGlsZVtdID0gW107XG4gIHB1YmxpYyBiaW5zOiBbVW5pdEJpblN0YXRlLCBVbml0QmluU3RhdGUsIFVuaXRCaW5TdGF0ZV07XG4gIHB1YmxpYyBhY3RpdmVUcmlidXRlOiBUcmlidXRlT3JkZXIgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHR1dG9yaWFsOiBUdXRvcmlhbFN0YXRlID0ge1xuICAgIGFjdGl2ZTogZmFsc2UsXG4gICAgc3RlcEluZGV4OiAwLFxuICAgIGNvbXBsZXRlZDogZmFsc2UsXG4gICAgd2FpdGluZ0ZvckFjdGlvbjogZmFsc2UsXG4gIH07XG4gIHB1YmxpYyBzdGF0czogR2FtZVN0YXRzID0gY3JlYXRlSW5pdGlhbFN0YXRzKCk7XG5cbiAgcHJpdmF0ZSBuZXh0VGlsZUlkID0gMTtcbiAgcHJpdmF0ZSBuZXh0VHJpYnV0ZUlkID0gMTtcbiAgcHJpdmF0ZSBzcGF3blRpbWVyID0gMC44O1xuICBwcml2YXRlIHRyaWJ1dGVDb29sZG93biA9IDguMDtcbiAgcHJpdmF0ZSB0dXRvcmlhbEFyYmFuQ291bnQgPSAwO1xuICBwcml2YXRlIHNlZW5Db25jZXB0cyA9IG5ldyBTZXQ8Q29uY2VwdEtleT4oKTtcbiAgcHJpdmF0ZSBybmdTdGF0ZSA9IDEzNTE7XG4gIHByaXZhdGUgbGFzdFNwYXduQ2xhbjogQ2xhbklkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcHJldmlld1NwYXduVGltZXIgPSAwLjU7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLmJpbnMgPSBbXG4gICAgICBjcmVhdGVFbXB0eUJpbigwLCAnQXJiYW4gQWxwaGEnLCAnQXJiYW4gMScsICdhcmJhbicsIDEwKSxcbiAgICAgIGNyZWF0ZUVtcHR5QmluKDEsICdBcmJhbiBCZXRhJywgJ0FyYmFuIDInLCAnYXJiYW4nLCAxMCksXG4gICAgICBjcmVhdGVFbXB0eUJpbigyLCAnSG9yc2UtUmVsYXkgUmVzZXJ2ZScsICdSZXNlcnZlIDMnLCAncmVzZXJ2ZScsIDYpLFxuICAgIF07XG4gICAgdGhpcy5zZWVkVGl0bGVQcmV2aWV3KCk7XG4gIH1cblxuICBwcml2YXRlIHJhbmQoKTogbnVtYmVyIHtcbiAgICAvLyBEZXRlcm1pbmlzdGljIExDRyBmb3IgcHJlZGljdGFibGUgc2ltKHNlY29uZHMpXG4gICAgdGhpcy5ybmdTdGF0ZSA9ICh0aGlzLnJuZ1N0YXRlICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1N0YXRlIC8gNDI5NDk2NzI5NjtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgYWN0aXZlQmluKCk6IDAgfCAxIHwgMiB7XG4gICAgaWYgKHRoaXMuZ2F0ZTFUb0JpbjApIHJldHVybiAwO1xuICAgIHJldHVybiB0aGlzLmdhdGUyVG9CaW4xID8gMSA6IDI7XG4gIH1cblxuICBwcml2YXRlIHNlZWRUaXRsZVByZXZpZXcoKTogdm9pZCB7XG4gICAgdGhpcy50aWxlcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICB0aGlzLnRpbGVzLnB1c2goe1xuICAgICAgICBpZDogdGhpcy5uZXh0VGlsZUlkKyssXG4gICAgICAgIGNsYW46IENMQU5fSURTW2kgJSBDTEFOX0lEUy5sZW5ndGhdLFxuICAgICAgICByb2xlOiBST0xFX0lEU1tpICUgUk9MRV9JRFMubGVuZ3RoXSxcbiAgICAgICAgaGFzSG9yc2U6IGkgPT09IDEsXG4gICAgICAgIHByb2dyZXNzOiAwLjE0ICsgaSAqIDAuMjgsXG4gICAgICAgIGRlY2lkZWRHYXRlMTogaSA+IDAsXG4gICAgICAgIGRlY2lkZWRHYXRlMjogaSA+IDEsXG4gICAgICAgIHRhcmdldEJpbjogKGkgJSAzKSBhcyAwIHwgMSB8IDIsXG4gICAgICAgIHNwZWVkOiAwLjEzLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0YXJ0U2hpZnQoc2hvd1R1dG9yaWFsOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5saXZlcyA9IHRoaXMubWF4TGl2ZXM7XG4gICAgdGhpcy50YXJnZXRBcmJhbnMgPSA2O1xuICAgIHRoaXMuZW5kbGVzc01vZGUgPSBmYWxzZTtcbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZ2F0ZTFUb0JpbjAgPSB0cnVlO1xuICAgIHRoaXMuZ2F0ZTJUb0JpbjEgPSB0cnVlO1xuICAgIHRoaXMudGlsZXMgPSBbXTtcbiAgICB0aGlzLmJpbnMgPSBbXG4gICAgICBjcmVhdGVFbXB0eUJpbigwLCAnQXJiYW4gQWxwaGEnLCAnQXJiYW4gMScsICdhcmJhbicsIDEwKSxcbiAgICAgIGNyZWF0ZUVtcHR5QmluKDEsICdBcmJhbiBCZXRhJywgJ0FyYmFuIDInLCAnYXJiYW4nLCAxMCksXG4gICAgICBjcmVhdGVFbXB0eUJpbigyLCAnSG9yc2UtUmVsYXkgUmVzZXJ2ZScsICdSZXNlcnZlIDMnLCAncmVzZXJ2ZScsIDYpLFxuICAgIF07XG4gICAgdGhpcy5hY3RpdmVUcmlidXRlID0gbnVsbDtcbiAgICB0aGlzLnN0YXRzID0gY3JlYXRlSW5pdGlhbFN0YXRzKCk7XG4gICAgdGhpcy5zcGF3blRpbWVyID0gMC43O1xuICAgIHRoaXMudHJpYnV0ZUNvb2xkb3duID0gNy41O1xuICAgIHRoaXMudHV0b3JpYWxBcmJhbkNvdW50ID0gMDtcbiAgICB0aGlzLnNlZW5Db25jZXB0cy5jbGVhcigpO1xuXG4gICAgaWYgKHNob3dUdXRvcmlhbCkge1xuICAgICAgdGhpcy50dXRvcmlhbCA9IHtcbiAgICAgICAgYWN0aXZlOiB0cnVlLFxuICAgICAgICBzdGVwSW5kZXg6IDAsXG4gICAgICAgIGNvbXBsZXRlZDogZmFsc2UsXG4gICAgICAgIHdhaXRpbmdGb3JBY3Rpb246IHRydWUsXG4gICAgICB9O1xuICAgICAgdGhpcy5wYXVzZWQgPSB0cnVlOyAvLyBQYXVzZSBnZW50bHkgb24gV2VsY29tZSBzdGVwXG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWwgPSB7XG4gICAgICAgIGFjdGl2ZTogZmFsc2UsXG4gICAgICAgIHN0ZXBJbmRleDogNCxcbiAgICAgICAgY29tcGxldGVkOiB0cnVlLFxuICAgICAgICB3YWl0aW5nRm9yQWN0aW9uOiBmYWxzZSxcbiAgICAgIH07XG4gICAgICB0aGlzLnNwYXduUmVjcnVpdCgpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgndHV0b3JpYWxfdXBkYXRlJywgeyAuLi50aGlzLnR1dG9yaWFsIH0pO1xuICAgIHRoaXMuZW1pdCgnZ2F0ZV9jaGFuZ2VkJywge1xuICAgICAgYWN0aXZlQmluOiB0aGlzLmFjdGl2ZUJpbixcbiAgICAgIGdhdGUxVG9CaW4wOiB0aGlzLmdhdGUxVG9CaW4wLFxuICAgICAgZ2F0ZTJUb0JpbjE6IHRoaXMuZ2F0ZTJUb0JpbjEsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgfVxuXG4gIHB1YmxpYyBjb250aW51ZUVuZGxlc3MoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAnZ2FtZW92ZXInIHx8ICF0aGlzLnZpY3RvcnkpIHJldHVybjtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmVuZGxlc3NNb2RlID0gdHJ1ZTtcbiAgICB0aGlzLnRhcmdldEFyYmFucyA9IDEyOyAvLyAyIE1pbmdnaGFucyA9IDEgVHVtZW5cbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVR1dG9yaWFsTWFudWFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50dXRvcmlhbC5hY3RpdmUpIHJldHVybjtcbiAgICBpZiAodGhpcy50dXRvcmlhbC5zdGVwSW5kZXggPT09IDApIHtcbiAgICAgIHRoaXMudHV0b3JpYWwuc3RlcEluZGV4ID0gMTtcbiAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICB0aGlzLnNwYXduUmVjcnVpdCgpO1xuICAgICAgdGhpcy5zcGF3blRpbWVyID0gMi42O1xuICAgICAgdGhpcy5lbWl0KCd0dXRvcmlhbF91cGRhdGUnLCB7IC4uLnRoaXMudHV0b3JpYWwgfSk7XG4gICAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBza2lwVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsLmFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMudHV0b3JpYWwuYWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50dXRvcmlhbC5jb21wbGV0ZWQgPSB0cnVlO1xuICAgIHRoaXMudHV0b3JpYWwud2FpdGluZ0ZvckFjdGlvbiA9IGZhbHNlO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgaWYgKHRoaXMudGlsZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLnNwYXduUmVjcnVpdCgpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3R1dG9yaWFsX3VwZGF0ZScsIHsgLi4udGhpcy50dXRvcmlhbCB9KTtcbiAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZCh2YWw6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMucGF1c2VkID0gdmFsO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0QmluKGJpbkluZGV4OiAwIHwgMSB8IDIpOiB2b2lkIHtcbiAgICBpZiAoYmluSW5kZXggPT09IDApIHtcbiAgICAgIHRoaXMuZ2F0ZTFUb0JpbjAgPSB0cnVlO1xuICAgIH0gZWxzZSBpZiAoYmluSW5kZXggPT09IDEpIHtcbiAgICAgIHRoaXMuZ2F0ZTFUb0JpbjAgPSBmYWxzZTtcbiAgICAgIHRoaXMuZ2F0ZTJUb0JpbjEgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmdhdGUxVG9CaW4wID0gZmFsc2U7XG4gICAgICB0aGlzLmdhdGUyVG9CaW4xID0gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdnYXRlX2NoYW5nZWQnLCB7XG4gICAgICBhY3RpdmVCaW46IHRoaXMuYWN0aXZlQmluLFxuICAgICAgZ2F0ZTFUb0JpbjA6IHRoaXMuZ2F0ZTFUb0JpbjAsXG4gICAgICBnYXRlMlRvQmluMTogdGhpcy5nYXRlMlRvQmluMSxcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLnR1dG9yaWFsLmFjdGl2ZSAmJiB0aGlzLnR1dG9yaWFsLnN0ZXBJbmRleCA9PT0gMSAmJiBiaW5JbmRleCA9PT0gMSkge1xuICAgICAgdGhpcy50dXRvcmlhbC5zdGVwSW5kZXggPSAyO1xuICAgICAgdGhpcy50dXRvcmlhbEFyYmFuQ291bnQgPSAwO1xuICAgICAgdGhpcy5lbWl0KCd0dXRvcmlhbF91cGRhdGUnLCB7IC4uLnRoaXMudHV0b3JpYWwgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVHYXRlKGdhdGVJbmRleDogMSB8IDIpOiB2b2lkIHtcbiAgICBpZiAoZ2F0ZUluZGV4ID09PSAxKSB7XG4gICAgICB0aGlzLmdhdGUxVG9CaW4wID0gIXRoaXMuZ2F0ZTFUb0JpbjA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLmdhdGUxVG9CaW4wKSB7XG4gICAgICAgIHRoaXMuZ2F0ZTFUb0JpbjAgPSBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZ2F0ZTJUb0JpbjEgPSAhdGhpcy5nYXRlMlRvQmluMTtcbiAgICB9XG4gICAgdGhpcy5zZWxlY3RCaW4odGhpcy5hY3RpdmVCaW4pO1xuICB9XG5cbiAgcHVibGljIGNsZWFyUmVzZXJ2ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCByZXNlcnZlID0gdGhpcy5iaW5zWzJdO1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHJlc2VydmUucmVjcnVpdHMubGVuZ3RoID09PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY291bnQgPSByZXNlcnZlLnJlY3J1aXRzLmxlbmd0aDtcbiAgICByZXNlcnZlLnJlY3J1aXRzID0gW107XG4gICAgcmVzZXJ2ZS5jbGFuQ291bnRzID0geyBmYWxjb246IDAsIHdvbGY6IDAsIHN0YWc6IDAsIHN1bjogMCB9O1xuICAgIHJlc2VydmUudGVuc2lvbiA9IDA7XG4gICAgcmVzZXJ2ZS53YXJuaW5nQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5zY29yZSA9IE1hdGgubWF4KDAsIHRoaXMuc2NvcmUgLSAxNSk7XG4gICAgdGhpcy5lbWl0KCdyZXNlcnZlX2NsZWFyZWQnLCBjb3VudCk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoZHQgPD0gMCkgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnN0ZXBUaXRsZVByZXZpZXcoZHQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gU3Bhd24gdGltZXJcbiAgICB0aGlzLnNwYXduVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuc3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnNwYXduUmVjcnVpdCgpO1xuICAgICAgY29uc3QgYmFzZUludGVydmFsID0gdGhpcy50dXRvcmlhbC5hY3RpdmVcbiAgICAgICAgPyAzLjBcbiAgICAgICAgOiBNYXRoLm1heCgxLjQyLCAyLjM1IC0gdGhpcy5zdGF0cy5hcmJhbnNDb21wbGV0ZWQgKiAwLjExKTtcbiAgICAgIHRoaXMuc3Bhd25UaW1lciA9IGJhc2VJbnRlcnZhbDtcbiAgICB9XG5cbiAgICAvLyBUcmlidXRlIHRpbWVyIChhY3RpdmUgYWZ0ZXIgdHV0b3JpYWwpXG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsLmFjdGl2ZSkge1xuICAgICAgaWYgKHRoaXMuYWN0aXZlVHJpYnV0ZSkge1xuICAgICAgICB0aGlzLmFjdGl2ZVRyaWJ1dGUudGltZVJlbWFpbmluZyAtPSBkdDtcbiAgICAgICAgaWYgKHRoaXMuYWN0aXZlVHJpYnV0ZS50aW1lUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgICBjb25zdCBtaXNzZWQgPSB0aGlzLmFjdGl2ZVRyaWJ1dGU7XG4gICAgICAgICAgdGhpcy5hY3RpdmVUcmlidXRlID0gbnVsbDtcbiAgICAgICAgICB0aGlzLnN0YXRzLnRyaWJ1dGVzTWlzc2VkKys7XG4gICAgICAgICAgdGhpcy5zY29yZSA9IE1hdGgubWF4KDAsIHRoaXMuc2NvcmUgLSAyNSk7XG4gICAgICAgICAgdGhpcy50cmlidXRlQ29vbGRvd24gPSA5LjA7XG4gICAgICAgICAgdGhpcy5lbWl0KCd0cmlidXRlX21pc3NlZCcsIG1pc3NlZCk7XG4gICAgICAgICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy50cmlidXRlQ29vbGRvd24gLT0gZHQ7XG4gICAgICAgIGlmICh0aGlzLnRyaWJ1dGVDb29sZG93biA8PSAwKSB7XG4gICAgICAgICAgdGhpcy5zcGF3blRyaWJ1dGVPcmRlcigpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTW92ZSB0aWxlcyBhbG9uZyB0cmFja1xuICAgIGNvbnN0IGFycml2ZWQ6IFJlY3J1aXRUaWxlW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHRpbGUgb2YgdGhpcy50aWxlcykge1xuICAgICAgY29uc3Qgc3BlZWRNdWx0ID0gdGhpcy50dXRvcmlhbC5hY3RpdmUgPyAwLjc4IDogMS4wO1xuICAgICAgdGlsZS5wcm9ncmVzcyArPSB0aWxlLnNwZWVkICogc3BlZWRNdWx0ICogZHQ7XG5cbiAgICAgIGlmICghdGlsZS5kZWNpZGVkR2F0ZTEgJiYgdGlsZS5wcm9ncmVzcyA+PSAwLjM2KSB7XG4gICAgICAgIHRpbGUuZGVjaWRlZEdhdGUxID0gdHJ1ZTtcbiAgICAgICAgaWYgKHRoaXMuZ2F0ZTFUb0JpbjApIHtcbiAgICAgICAgICB0aWxlLnRhcmdldEJpbiA9IDA7XG4gICAgICAgICAgdGlsZS5kZWNpZGVkR2F0ZTIgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICghdGlsZS5kZWNpZGVkR2F0ZTIgJiYgdGlsZS5wcm9ncmVzcyA+PSAwLjY2KSB7XG4gICAgICAgIHRpbGUuZGVjaWRlZEdhdGUyID0gdHJ1ZTtcbiAgICAgICAgdGlsZS50YXJnZXRCaW4gPSB0aGlzLmdhdGUyVG9CaW4xID8gMSA6IDI7XG4gICAgICB9XG5cbiAgICAgIGlmICh0aWxlLnByb2dyZXNzID49IDEuMCkge1xuICAgICAgICBhcnJpdmVkLnB1c2godGlsZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGFycml2ZWQubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgYXJyaXZlZElkcyA9IG5ldyBTZXQoYXJyaXZlZC5tYXAoKHQpID0+IHQuaWQpKTtcbiAgICAgIHRoaXMudGlsZXMgPSB0aGlzLnRpbGVzLmZpbHRlcigodCkgPT4gIWFycml2ZWRJZHMuaGFzKHQuaWQpKTtcbiAgICAgIGZvciAoY29uc3QgdGlsZSBvZiBhcnJpdmVkKSB7XG4gICAgICAgIHRoaXMuZGVsaXZlclRpbGVUb0Jpbih0aWxlKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGVwVGl0bGVQcmV2aWV3KGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnByZXZpZXdTcGF3blRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLnByZXZpZXdTcGF3blRpbWVyIDw9IDAgJiYgdGhpcy50aWxlcy5sZW5ndGggPCA0KSB7XG4gICAgICB0aGlzLnByZXZpZXdTcGF3blRpbWVyID0gMi4xO1xuICAgICAgY29uc3QgY2xhbiA9IENMQU5fSURTW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBDTEFOX0lEUy5sZW5ndGgpXTtcbiAgICAgIGNvbnN0IHJvbGUgPSBST0xFX0lEU1tNYXRoLmZsb29yKHRoaXMucmFuZCgpICogUk9MRV9JRFMubGVuZ3RoKV07XG4gICAgICB0aGlzLnRpbGVzLnB1c2goe1xuICAgICAgICBpZDogdGhpcy5uZXh0VGlsZUlkKyssXG4gICAgICAgIGNsYW4sXG4gICAgICAgIHJvbGUsXG4gICAgICAgIGhhc0hvcnNlOiB0aGlzLnJhbmQoKSA8IDAuMzUsXG4gICAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgICBkZWNpZGVkR2F0ZTE6IGZhbHNlLFxuICAgICAgICBkZWNpZGVkR2F0ZTI6IGZhbHNlLFxuICAgICAgICB0YXJnZXRCaW46IDAsXG4gICAgICAgIHNwZWVkOiAwLjE0LFxuICAgICAgfSk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgdGlsZSBvZiB0aGlzLnRpbGVzKSB7XG4gICAgICB0aWxlLnByb2dyZXNzICs9IHRpbGUuc3BlZWQgKiBkdDtcbiAgICAgIGlmICghdGlsZS5kZWNpZGVkR2F0ZTEgJiYgdGlsZS5wcm9ncmVzcyA+PSAwLjM2KSB7XG4gICAgICAgIHRpbGUuZGVjaWRlZEdhdGUxID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgZ29CaW4wID0gdGhpcy5yYW5kKCkgPCAwLjM0O1xuICAgICAgICB0aGlzLmdhdGUxVG9CaW4wID0gZ29CaW4wO1xuICAgICAgICBpZiAoZ29CaW4wKSB7XG4gICAgICAgICAgdGlsZS50YXJnZXRCaW4gPSAwO1xuICAgICAgICAgIHRpbGUuZGVjaWRlZEdhdGUyID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKCF0aWxlLmRlY2lkZWRHYXRlMiAmJiB0aWxlLnByb2dyZXNzID49IDAuNjYpIHtcbiAgICAgICAgdGlsZS5kZWNpZGVkR2F0ZTIgPSB0cnVlO1xuICAgICAgICBjb25zdCBnb0JpbjEgPSB0aGlzLnJhbmQoKSA8IDAuNTU7XG4gICAgICAgIHRoaXMuZ2F0ZTJUb0JpbjEgPSBnb0JpbjE7XG4gICAgICAgIHRpbGUudGFyZ2V0QmluID0gZ29CaW4xID8gMSA6IDI7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMudGlsZXMgPSB0aGlzLnRpbGVzLmZpbHRlcigodCkgPT4gdC5wcm9ncmVzcyA8IDEuMCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduUmVjcnVpdCgpOiB2b2lkIHtcbiAgICAvLyBTbGlnaHQgY2x1c3RlcmluZyBjaGFuY2Ugc28gcGxheWVycyBhY3RpdmVseSBuZWVkIHRvIHRvZ2dsZSBnYXRlcyBmb3IgZGl2ZXJzaXR5XG4gICAgbGV0IGNsYW46IENsYW5JZDtcbiAgICBpZiAodGhpcy5sYXN0U3Bhd25DbGFuICYmIHRoaXMucmFuZCgpIDwgMC4zNCkge1xuICAgICAgY2xhbiA9IHRoaXMubGFzdFNwYXduQ2xhbjtcbiAgICB9IGVsc2Uge1xuICAgICAgY2xhbiA9IENMQU5fSURTW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBDTEFOX0lEUy5sZW5ndGgpXTtcbiAgICB9XG4gICAgdGhpcy5sYXN0U3Bhd25DbGFuID0gY2xhbjtcblxuICAgIC8vIFNsaWdodGx5IGJpYXMgcm9sZS9ob3JzZSB0b3dhcmQgYWN0aXZlIHRyaWJ1dGUgc28gb3JkZXJzIGZlZWwgZmFpciBhbmQgY29tcGxldGFibGVcbiAgICBsZXQgcm9sZTogUm9sZUlkID0gUk9MRV9JRFNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIFJPTEVfSURTLmxlbmd0aCldO1xuICAgIGxldCBoYXNIb3JzZSA9IHRoaXMucmFuZCgpIDwgMC4zNjtcbiAgICBpZiAodGhpcy5hY3RpdmVUcmlidXRlICYmIHRoaXMucmFuZCgpIDwgMC40Mikge1xuICAgICAgaWYgKHRoaXMuYWN0aXZlVHJpYnV0ZS5yZXF1aXJlZFJvbGUpIHtcbiAgICAgICAgcm9sZSA9IHRoaXMuYWN0aXZlVHJpYnV0ZS5yZXF1aXJlZFJvbGU7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5hY3RpdmVUcmlidXRlLnJlcXVpcmVkSG9yc2VzID4gMCAmJiB0aGlzLnJhbmQoKSA8IDAuNjUpIHtcbiAgICAgICAgaGFzSG9yc2UgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGJhc2VTcGVlZCA9IE1hdGgubWluKDAuMjE1LCAwLjE1NSArIHRoaXMuc3RhdHMuYXJiYW5zQ29tcGxldGVkICogMC4wMDgpO1xuICAgIGNvbnN0IHRpbGU6IFJlY3J1aXRUaWxlID0ge1xuICAgICAgaWQ6IHRoaXMubmV4dFRpbGVJZCsrLFxuICAgICAgY2xhbixcbiAgICAgIHJvbGUsXG4gICAgICBoYXNIb3JzZSxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgZGVjaWRlZEdhdGUxOiBmYWxzZSxcbiAgICAgIGRlY2lkZWRHYXRlMjogZmFsc2UsXG4gICAgICB0YXJnZXRCaW46IHRoaXMuYWN0aXZlQmluLFxuICAgICAgc3BlZWQ6IGJhc2VTcGVlZCxcbiAgICB9O1xuICAgIHRoaXMudGlsZXMucHVzaCh0aWxlKTtcbiAgICB0aGlzLmVtaXQoJ3RpbGVfc3Bhd25lZCcsIHRpbGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBkZWxpdmVyVGlsZVRvQmluKHRpbGU6IFJlY3J1aXRUaWxlKTogdm9pZCB7XG4gICAgY29uc3QgYmluID0gdGhpcy5iaW5zW3RpbGUudGFyZ2V0QmluXTtcbiAgICB0aGlzLnN0YXRzLnJlY3J1aXRzU29ydGVkKys7XG4gICAgdGhpcy5lbWl0KCd0aWxlX3JvdXRlZCcsIHsgdGlsZSwgYmluSW5kZXg6IHRpbGUudGFyZ2V0QmluIH0pO1xuXG4gICAgaWYgKGJpbi5raW5kID09PSAncmVzZXJ2ZScpIHtcbiAgICAgIHRoaXMuZGVsaXZlclRvUmVzZXJ2ZShiaW4sIHRpbGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRlbGl2ZXJUb0FyYmFuKGJpbiwgdGlsZSk7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgdHV0b3JpYWwgdHJpZ2dlcnNcbiAgICBpZiAodGhpcy50dXRvcmlhbC5hY3RpdmUpIHtcbiAgICAgIGlmICh0aGlzLnR1dG9yaWFsLnN0ZXBJbmRleCA9PT0gMiAmJiBiaW4ua2luZCA9PT0gJ2FyYmFuJykge1xuICAgICAgICB0aGlzLnR1dG9yaWFsQXJiYW5Db3VudCsrO1xuICAgICAgICBpZiAodGhpcy50dXRvcmlhbEFyYmFuQ291bnQgPj0gMykge1xuICAgICAgICAgIHRoaXMudHV0b3JpYWwuc3RlcEluZGV4ID0gMztcbiAgICAgICAgICB0aGlzLmVtaXQoJ3R1dG9yaWFsX3VwZGF0ZScsIHsgLi4udGhpcy50dXRvcmlhbCB9KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0aGlzLnR1dG9yaWFsLnN0ZXBJbmRleCA9PT0gMyAmJiBiaW4ua2luZCA9PT0gJ3Jlc2VydmUnKSB7XG4gICAgICAgIHRoaXMudHV0b3JpYWwuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMudHV0b3JpYWwuY29tcGxldGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy50dXRvcmlhbC53YWl0aW5nRm9yQWN0aW9uID0gZmFsc2U7XG4gICAgICAgIHRoaXMudHJpYnV0ZUNvb2xkb3duID0gMi4wO1xuICAgICAgICB0aGlzLmVtaXQoJ3R1dG9yaWFsX3VwZGF0ZScsIHsgLi4udGhpcy50dXRvcmlhbCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRlbGl2ZXJUb0FyYmFuKGJpbjogVW5pdEJpblN0YXRlLCB0aWxlOiBSZWNydWl0VGlsZSk6IHZvaWQge1xuICAgIGJpbi5yZWNydWl0cy5wdXNoKHsgY2xhbjogdGlsZS5jbGFuLCByb2xlOiB0aWxlLnJvbGUsIGhhc0hvcnNlOiB0aWxlLmhhc0hvcnNlIH0pO1xuICAgIGJpbi5jbGFuQ291bnRzW3RpbGUuY2xhbl0rKztcbiAgICB0aGlzLnNjb3JlICs9IDEwO1xuXG4gICAgLy8gRXZhbHVhdGUgY2xhbiBkaXZlcnNpdHkgJiBmYWN0aW9uYWxpc21cbiAgICBsZXQgbWF4Q2xhbjogQ2xhbklkID0gdGlsZS5jbGFuO1xuICAgIGxldCBtYXhDb3VudCA9IDA7XG4gICAgZm9yIChjb25zdCBjIG9mIENMQU5fSURTKSB7XG4gICAgICBpZiAoYmluLmNsYW5Db3VudHNbY10gPiBtYXhDb3VudCkge1xuICAgICAgICBtYXhDb3VudCA9IGJpbi5jbGFuQ291bnRzW2NdO1xuICAgICAgICBtYXhDbGFuID0gYztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBiaW4udGVuc2lvbiA9IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIChtYXhDb3VudCAtIDIpIC8gMykpO1xuXG4gICAgaWYgKG1heENvdW50ID49IDUpIHtcbiAgICAgIC8vIEZhY3Rpb25hbGlzbSBQZW5hbHR5IVxuICAgICAgdGhpcy5zdGF0cy5mYWN0aW9uYWxpc21QZW5hbHRpZXMrKztcbiAgICAgIHRoaXMuc2NvcmUgPSBNYXRoLm1heCgwLCB0aGlzLnNjb3JlIC0gNDApO1xuICAgICAgdGhpcy5saXZlcyA9IE1hdGgubWF4KDAsIHRoaXMubGl2ZXMgLSAxKTtcbiAgICAgIC8vIFJlbW92ZSAyIG9mIHRoZSBkb21pbmFudCBjbGFuIHRvIHJlbGlldmUgdGhlIGNsaXF1ZVxuICAgICAgbGV0IHJlbW92ZWQgPSAwO1xuICAgICAgYmluLnJlY3J1aXRzID0gYmluLnJlY3J1aXRzLmZpbHRlcigocikgPT4ge1xuICAgICAgICBpZiAoci5jbGFuID09PSBtYXhDbGFuICYmIHJlbW92ZWQgPCAyKSB7XG4gICAgICAgICAgcmVtb3ZlZCsrO1xuICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH0pO1xuICAgICAgYmluLmNsYW5Db3VudHNbbWF4Q2xhbl0gPSBNYXRoLm1heCgwLCBiaW4uY2xhbkNvdW50c1ttYXhDbGFuXSAtIHJlbW92ZWQpO1xuICAgICAgYmluLnRlbnNpb24gPSAwLjU7XG4gICAgICBiaW4ud2FybmluZ0FjdGl2ZSA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ2ZhY3Rpb25hbGlzbV9wZW5hbHR5JywgeyBiaW5JbmRleDogYmluLmluZGV4LCBjbGFuOiBtYXhDbGFuIH0pO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdE9uY2UoJ2ZhY3Rpb25hbGlzbScpO1xuICAgICAgaWYgKHRoaXMubGl2ZXMgPD0gMCkge1xuICAgICAgICB0aGlzLmVuZFNoaWZ0KGZhbHNlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobWF4Q291bnQgPT09IDQpIHtcbiAgICAgIGJpbi53YXJuaW5nQWN0aXZlID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdCgndGVuc2lvbl93YXJuaW5nJywgeyBiaW5JbmRleDogYmluLmluZGV4LCByZWFzb246ICdmYWN0aW9uYWxpc20nIH0pO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdE9uY2UoJ2ZhY3Rpb25hbGlzbScpO1xuICAgIH0gZWxzZSB7XG4gICAgICBiaW4ud2FybmluZ0FjdGl2ZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIC8vIENoZWNrIEFyYmFuIGNvbXBsZXRpb24gKDEwIHJlY3J1aXRzKVxuICAgIGlmIChiaW4ucmVjcnVpdHMubGVuZ3RoID49IGJpbi5jYXBhY2l0eSkge1xuICAgICAgY29uc3QgZGlzdGluY3RDbGFucyA9IENMQU5fSURTLmZpbHRlcigoYykgPT4gYmluLmNsYW5Db3VudHNbY10gPiAwKS5sZW5ndGg7XG4gICAgICBjb25zdCBoYXJtb25pb3VzID0gZGlzdGluY3RDbGFucyA+PSAzICYmIG1heENvdW50IDw9IDQ7XG4gICAgICBjb25zdCBmYXZvckF3YXJkZWQgPSBoYXJtb25pb3VzID8gMTUwIDogNzU7XG4gICAgICB0aGlzLnNjb3JlICs9IGZhdm9yQXdhcmRlZDtcbiAgICAgIHRoaXMuc3RhdHMuYXJiYW5zQ29tcGxldGVkKys7XG4gICAgICBpZiAoaGFybW9uaW91cykge1xuICAgICAgICB0aGlzLnN0YXRzLmhhcm1vbmlvdXNBcmJhbnMrKztcbiAgICAgIH1cblxuICAgICAgLy8gUmVzZXQgYmluXG4gICAgICBiaW4ucmVjcnVpdHMgPSBbXTtcbiAgICAgIGJpbi5jbGFuQ291bnRzID0geyBmYWxjb246IDAsIHdvbGY6IDAsIHN0YWc6IDAsIHN1bjogMCB9O1xuICAgICAgYmluLnRlbnNpb24gPSAwO1xuICAgICAgYmluLndhcm5pbmdBY3RpdmUgPSBmYWxzZTtcblxuICAgICAgdGhpcy5lbWl0KCdhcmJhbl9jb21wbGV0ZScsIHtcbiAgICAgICAgYmluSW5kZXg6IGJpbi5pbmRleCBhcyAwIHwgMSxcbiAgICAgICAgaGFybW9uaW91cyxcbiAgICAgICAgZmF2b3JBd2FyZGVkLFxuICAgICAgICB0b3RhbEFyYmFuczogdGhpcy5zdGF0cy5hcmJhbnNDb21wbGV0ZWQsXG4gICAgICB9KTtcblxuICAgICAgLy8gQ2hlY2sgZGVjaW1hbCBwcm9tb3Rpb25zOiBldmVyeSAzIEFyYmFucyA9IDEgSmFndW47IDIgSmFndW5zID0gMSBNaW5nZ2hhbjsgNCBKYWd1bnMgPSAxIFR1bWVuXG4gICAgICBpZiAodGhpcy5zdGF0cy5hcmJhbnNDb21wbGV0ZWQgJSAzID09PSAwKSB7XG4gICAgICAgIHRoaXMuc3RhdHMuamFndW5zRm9ybWVkKys7XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gMjUwO1xuICAgICAgICB0aGlzLmVtaXQoJ3Byb21vdGlvbicsIHtcbiAgICAgICAgICB0aWVyOiAnamFndW4nLFxuICAgICAgICAgIGNvdW50OiB0aGlzLnN0YXRzLmphZ3Vuc0Zvcm1lZCxcbiAgICAgICAgICBmYXZvckF3YXJkZWQ6IDI1MCxcbiAgICAgICAgfSk7XG4gICAgICAgIGlmICh0aGlzLnN0YXRzLmphZ3Vuc0Zvcm1lZCA9PT0gMSkge1xuICAgICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHRPbmNlKCdqYWd1bicpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnN0YXRzLmFyYmFuc0NvbXBsZXRlZCA9PT0gNikge1xuICAgICAgICB0aGlzLnN0YXRzLm1pbmdnaGFuc0Zvcm1lZCsrO1xuICAgICAgICB0aGlzLnNjb3JlICs9IDUwMDtcbiAgICAgICAgdGhpcy5lbWl0KCdwcm9tb3Rpb24nLCB7XG4gICAgICAgICAgdGllcjogJ21pbmdnaGFuJyxcbiAgICAgICAgICBjb3VudDogdGhpcy5zdGF0cy5taW5nZ2hhbnNGb3JtZWQsXG4gICAgICAgICAgZmF2b3JBd2FyZGVkOiA1MDAsXG4gICAgICAgIH0pO1xuICAgICAgICBpZiAoIXRoaXMuZW5kbGVzc01vZGUpIHtcbiAgICAgICAgICB0aGlzLmVuZFNoaWZ0KHRydWUpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0aGlzLmVuZGxlc3NNb2RlICYmIHRoaXMuc3RhdHMuYXJiYW5zQ29tcGxldGVkID09PSAxMikge1xuICAgICAgICB0aGlzLnN0YXRzLnR1bWVuc0Zvcm1lZCsrO1xuICAgICAgICB0aGlzLnNjb3JlICs9IDEwMDA7XG4gICAgICAgIHRoaXMuZW1pdCgncHJvbW90aW9uJywge1xuICAgICAgICAgIHRpZXI6ICd0dW1lbicsXG4gICAgICAgICAgY291bnQ6IHRoaXMuc3RhdHMudHVtZW5zRm9ybWVkLFxuICAgICAgICAgIGZhdm9yQXdhcmRlZDogMTAwMCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHRPbmNlKCd0dW1lbicpO1xuICAgICAgICB0aGlzLmVuZFNoaWZ0KHRydWUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkZWxpdmVyVG9SZXNlcnZlKGJpbjogVW5pdEJpblN0YXRlLCB0aWxlOiBSZWNydWl0VGlsZSk6IHZvaWQge1xuICAgIGlmIChiaW4ucmVjcnVpdHMubGVuZ3RoID49IGJpbi5jYXBhY2l0eSkge1xuICAgICAgLy8gT3ZlcmZsb3cgcGVuYWx0eSFcbiAgICAgIGNvbnN0IGRyb3BwZWQgPSBiaW4ucmVjcnVpdHMuc2hpZnQoKTtcbiAgICAgIGlmIChkcm9wcGVkKSB7XG4gICAgICAgIGJpbi5jbGFuQ291bnRzW2Ryb3BwZWQuY2xhbl0gPSBNYXRoLm1heCgwLCBiaW4uY2xhbkNvdW50c1tkcm9wcGVkLmNsYW5dIC0gMSk7XG4gICAgICB9XG4gICAgICBiaW4ucmVjcnVpdHMucHVzaCh7IGNsYW46IHRpbGUuY2xhbiwgcm9sZTogdGlsZS5yb2xlLCBoYXNIb3JzZTogdGlsZS5oYXNIb3JzZSB9KTtcbiAgICAgIGJpbi5jbGFuQ291bnRzW3RpbGUuY2xhbl0rKztcbiAgICAgIHRoaXMuc3RhdHMub3ZlcmZsb3dQZW5hbHRpZXMrKztcbiAgICAgIHRoaXMuc2NvcmUgPSBNYXRoLm1heCgwLCB0aGlzLnNjb3JlIC0gMzApO1xuICAgICAgdGhpcy5saXZlcyA9IE1hdGgubWF4KDAsIHRoaXMubGl2ZXMgLSAxKTtcbiAgICAgIGJpbi50ZW5zaW9uID0gMTtcbiAgICAgIGJpbi53YXJuaW5nQWN0aXZlID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdCgnb3ZlcmZsb3dfcGVuYWx0eScsIHsgYmluSW5kZXg6IDIgfSk7XG4gICAgICBpZiAodGhpcy5saXZlcyA8PSAwKSB7XG4gICAgICAgIHRoaXMuZW5kU2hpZnQoZmFsc2UpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGJpbi5yZWNydWl0cy5wdXNoKHsgY2xhbjogdGlsZS5jbGFuLCByb2xlOiB0aWxlLnJvbGUsIGhhc0hvcnNlOiB0aWxlLmhhc0hvcnNlIH0pO1xuICAgICAgYmluLmNsYW5Db3VudHNbdGlsZS5jbGFuXSsrO1xuICAgICAgdGhpcy5zY29yZSArPSA1O1xuICAgICAgYmluLnRlbnNpb24gPSBNYXRoLm1heCgwLCAoYmluLnJlY3J1aXRzLmxlbmd0aCAtIDMpIC8gMyk7XG4gICAgICBpZiAoYmluLnJlY3J1aXRzLmxlbmd0aCA9PT0gYmluLmNhcGFjaXR5IC0gMSkge1xuICAgICAgICBiaW4ud2FybmluZ0FjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMuZW1pdCgndGVuc2lvbl93YXJuaW5nJywgeyBiaW5JbmRleDogMiwgcmVhc29uOiAnb3ZlcmZsb3cnIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYmluLndhcm5pbmdBY3RpdmUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmNoZWNrVHJpYnV0ZUZ1bGZpbGxtZW50KCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduVHJpYnV0ZU9yZGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHRlbXBsYXRlczogQXJyYXk8e1xuICAgICAgdGl0bGU6IHN0cmluZztcbiAgICAgIHJvbGU6IFJvbGVJZCB8IG51bGw7XG4gICAgICByb2xlQ291bnQ6IG51bWJlcjtcbiAgICAgIGhvcnNlczogbnVtYmVyO1xuICAgICAgZHVyYXRpb246IG51bWJlcjtcbiAgICAgIHJld2FyZDogbnVtYmVyO1xuICAgIH0+ID0gW1xuICAgICAgeyB0aXRsZTogJ0V4cHJlc3MgSG9yc2UtUmVsYXknLCByb2xlOiAncmlkZXInLCByb2xlQ291bnQ6IDIsIGhvcnNlczogMSwgZHVyYXRpb246IDI4LCByZXdhcmQ6IDE2MCB9LFxuICAgICAgeyB0aXRsZTogJ1N0ZXBwZSBQb3N0IFN1cHBseScsIHJvbGU6ICdzdXBwbHknLCByb2xlQ291bnQ6IDIsIGhvcnNlczogMSwgZHVyYXRpb246IDI4LCByZXdhcmQ6IDE2NSB9LFxuICAgICAgeyB0aXRsZTogJ0Zyb250aWVyIFNjb3V0IFF1b3RhJywgcm9sZTogJ2FyY2hlcicsIHJvbGVDb3VudDogMiwgaG9yc2VzOiAwLCBkdXJhdGlvbjogMjUsIHJld2FyZDogMTQwIH0sXG4gICAgICB7IHRpdGxlOiAnVXJnZW50IFJlbW91bnQgVHJpYnV0ZScsIHJvbGU6IG51bGwsIHJvbGVDb3VudDogMCwgaG9yc2VzOiAyLCBkdXJhdGlvbjogMjYsIHJld2FyZDogMTc1IH0sXG4gICAgXTtcbiAgICBjb25zdCB0cGwgPSB0ZW1wbGF0ZXNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIHRlbXBsYXRlcy5sZW5ndGgpXTtcbiAgICB0aGlzLmFjdGl2ZVRyaWJ1dGUgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0VHJpYnV0ZUlkKyssXG4gICAgICB0aXRsZTogdHBsLnRpdGxlLFxuICAgICAgcmVxdWlyZWRSb2xlOiB0cGwucm9sZSxcbiAgICAgIHJlcXVpcmVkUm9sZUNvdW50OiB0cGwucm9sZUNvdW50LFxuICAgICAgcmVxdWlyZWRIb3JzZXM6IHRwbC5ob3JzZXMsXG4gICAgICB0aW1lUmVtYWluaW5nOiB0cGwuZHVyYXRpb24sXG4gICAgICBkdXJhdGlvbjogdHBsLmR1cmF0aW9uLFxuICAgICAgcmV3YXJkRmF2b3I6IHRwbC5yZXdhcmQsXG4gICAgICBmdWxmaWxsZWQ6IGZhbHNlLFxuICAgIH07XG4gICAgdGhpcy5lbWl0KCd0cmlidXRlX25ldycsIHsgLi4udGhpcy5hY3RpdmVUcmlidXRlIH0pO1xuICAgIHRoaXMudHJpZ2dlckNvbmNlcHRPbmNlKCd0cmlidXRlJyk7XG4gICAgdGhpcy5jaGVja1RyaWJ1dGVGdWxmaWxsbWVudCgpO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrVHJpYnV0ZUZ1bGZpbGxtZW50KCk6IHZvaWQge1xuICAgIGNvbnN0IG9yZGVyID0gdGhpcy5hY3RpdmVUcmlidXRlO1xuICAgIGlmICghb3JkZXIgfHwgb3JkZXIuZnVsZmlsbGVkKSByZXR1cm47XG4gICAgY29uc3QgcmVzZXJ2ZSA9IHRoaXMuYmluc1syXTtcblxuICAgIGNvbnN0IHJvbGVDb3VudCA9IG9yZGVyLnJlcXVpcmVkUm9sZVxuICAgICAgPyByZXNlcnZlLnJlY3J1aXRzLmZpbHRlcigocikgPT4gci5yb2xlID09PSBvcmRlci5yZXF1aXJlZFJvbGUpLmxlbmd0aFxuICAgICAgOiAwO1xuICAgIGNvbnN0IGhvcnNlQ291bnQgPSByZXNlcnZlLnJlY3J1aXRzLmZpbHRlcigocikgPT4gci5oYXNIb3JzZSkubGVuZ3RoO1xuXG4gICAgaWYgKHJvbGVDb3VudCA+PSBvcmRlci5yZXF1aXJlZFJvbGVDb3VudCAmJiBob3JzZUNvdW50ID49IG9yZGVyLnJlcXVpcmVkSG9yc2VzKSB7XG4gICAgICBvcmRlci5mdWxmaWxsZWQgPSB0cnVlO1xuICAgICAgLy8gQ29uc3VtZSBtYXRjaGluZyB0aWxlcyBmcm9tIHJlc2VydmVcbiAgICAgIGxldCByb2xlc0xlZnQgPSBvcmRlci5yZXF1aXJlZFJvbGVDb3VudDtcbiAgICAgIGxldCBob3JzZXNMZWZ0ID0gb3JkZXIucmVxdWlyZWRIb3JzZXM7XG4gICAgICBjb25zdCBrZXB0OiB0eXBlb2YgcmVzZXJ2ZS5yZWNydWl0cyA9IFtdO1xuXG4gICAgICBmb3IgKGNvbnN0IHIgb2YgcmVzZXJ2ZS5yZWNydWl0cykge1xuICAgICAgICBjb25zdCBtYXRjaGVzUm9sZSA9IG9yZGVyLnJlcXVpcmVkUm9sZSAmJiByLnJvbGUgPT09IG9yZGVyLnJlcXVpcmVkUm9sZSAmJiByb2xlc0xlZnQgPiAwO1xuICAgICAgICBjb25zdCBtYXRjaGVzSG9yc2UgPSByLmhhc0hvcnNlICYmIGhvcnNlc0xlZnQgPiAwO1xuICAgICAgICBpZiAobWF0Y2hlc1JvbGUgfHwgbWF0Y2hlc0hvcnNlKSB7XG4gICAgICAgICAgaWYgKG1hdGNoZXNSb2xlKSByb2xlc0xlZnQtLTtcbiAgICAgICAgICBpZiAobWF0Y2hlc0hvcnNlKSBob3JzZXNMZWZ0LS07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAga2VwdC5wdXNoKHIpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJlc2VydmUucmVjcnVpdHMgPSBrZXB0O1xuICAgICAgcmVzZXJ2ZS5jbGFuQ291bnRzID0geyBmYWxjb246IDAsIHdvbGY6IDAsIHN0YWc6IDAsIHN1bjogMCB9O1xuICAgICAgZm9yIChjb25zdCByIG9mIGtlcHQpIHtcbiAgICAgICAgcmVzZXJ2ZS5jbGFuQ291bnRzW3IuY2xhbl0rKztcbiAgICAgIH1cbiAgICAgIHJlc2VydmUudGVuc2lvbiA9IE1hdGgubWF4KDAsIChyZXNlcnZlLnJlY3J1aXRzLmxlbmd0aCAtIDMpIC8gMyk7XG4gICAgICByZXNlcnZlLndhcm5pbmdBY3RpdmUgPSByZXNlcnZlLnJlY3J1aXRzLmxlbmd0aCA+PSByZXNlcnZlLmNhcGFjaXR5IC0gMTtcblxuICAgICAgY29uc3Qgc3BlZWRCb251cyA9IE1hdGgucm91bmQoKG9yZGVyLnRpbWVSZW1haW5pbmcgLyBvcmRlci5kdXJhdGlvbikgKiA0MCk7XG4gICAgICBjb25zdCB0b3RhbEZhdm9yID0gb3JkZXIucmV3YXJkRmF2b3IgKyBzcGVlZEJvbnVzO1xuICAgICAgdGhpcy5zY29yZSArPSB0b3RhbEZhdm9yO1xuICAgICAgdGhpcy5zdGF0cy50cmlidXRlc0NvbXBsZXRlZCsrO1xuICAgICAgdGhpcy5hY3RpdmVUcmlidXRlID0gbnVsbDtcbiAgICAgIHRoaXMudHJpYnV0ZUNvb2xkb3duID0gMTEuMDtcblxuICAgICAgdGhpcy5lbWl0KCd0cmlidXRlX2NvbXBsZXRlJywgeyBvcmRlciwgZmF2b3JBd2FyZGVkOiB0b3RhbEZhdm9yIH0pO1xuICAgICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJDb25jZXB0T25jZShrZXk6IENvbmNlcHRLZXkpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWVuQ29uY2VwdHMuaGFzKGtleSkpIHJldHVybjtcbiAgICB0aGlzLnNlZW5Db25jZXB0cy5hZGQoa2V5KTtcbiAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdjb25jZXB0X3RyaWdnZXInLCBrZXkpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbmRTaGlmdCh2aWN0b3J5OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMudmljdG9yeSA9IHZpY3Rvcnk7XG4gICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMuZW1pdCgnc2hpZnRfZW5kJywgeyB2aWN0b3J5LCBzdGF0czogeyAuLi50aGlzLnN0YXRzIH0sIHNjb3JlOiB0aGlzLnNjb3JlIH0pO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBsaXZlczogdGhpcy5saXZlcyxcbiAgICAgIG1heExpdmVzOiB0aGlzLm1heExpdmVzLFxuICAgICAgdGFyZ2V0QXJiYW5zOiB0aGlzLnRhcmdldEFyYmFucyxcbiAgICAgIGVuZGxlc3NNb2RlOiB0aGlzLmVuZGxlc3NNb2RlLFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCxcbiAgICAgIGFjdGl2ZUJpbjogdGhpcy5hY3RpdmVCaW4sXG4gICAgICBnYXRlMVRvQmluMDogdGhpcy5nYXRlMVRvQmluMCxcbiAgICAgIGdhdGUyVG9CaW4xOiB0aGlzLmdhdGUyVG9CaW4xLFxuICAgICAgcmVjcnVpdHNPblRyYWNrOiB0aGlzLnRpbGVzLmxlbmd0aCxcbiAgICAgIGJpbnM6IHRoaXMuYmlucy5tYXAoKGIpID0+ICh7XG4gICAgICAgIGNvdW50OiBiLnJlY3J1aXRzLmxlbmd0aCxcbiAgICAgICAgY2FwYWNpdHk6IGIuY2FwYWNpdHksXG4gICAgICAgIHRlbnNpb246IE1hdGgucm91bmQoYi50ZW5zaW9uICogMTAwKSAvIDEwMCxcbiAgICAgIH0pKSxcbiAgICAgIGFjdGl2ZVRyaWJ1dGU6IHRoaXMuYWN0aXZlVHJpYnV0ZSA/IHsgLi4udGhpcy5hY3RpdmVUcmlidXRlIH0gOiBudWxsLFxuICAgICAgdHV0b3JpYWxTdGVwOiB0aGlzLnR1dG9yaWFsLnN0ZXBJbmRleCxcbiAgICAgIHR1dG9yaWFsQWN0aXZlOiB0aGlzLnR1dG9yaWFsLmFjdGl2ZSxcbiAgICAgIHN0YXRzOiB7IC4uLnRoaXMuc3RhdHMgfSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiB0aGlzLmFjdGl2ZUJpbiAqIDEwMCxcbiAgICAgICAgeTogMCxcbiAgICAgICAgYWN0aXZlQmluOiB0aGlzLmFjdGl2ZUJpbixcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdFNuYXBzaG90KCk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnc3RhdGVfY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgdHlwZSB7IEdhbWVBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IENPTkNFUFRfUE9QVVBTLCBHTE9TU0FSWSwgUk9MRVMsIFRVVE9SSUFMX1NURVBTIH0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBNYXRyaXhTaW0gfSBmcm9tICcuLi9zaW0vbWF0cml4U2ltJztcbmltcG9ydCB0eXBlIHsgQ29uY2VwdEtleSwgR2FtZVN0YXRlU25hcHNob3QsIFNhdmVEYXRhLCBUcmlidXRlT3JkZXIgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIGhpZ2hTY29yZTogMCxcbiAgdHV0b3JpYWxTZWVuOiBmYWxzZSxcbiAgYmVzdEFyYmFuczogMCxcbn07XG5cbmNvbnN0IFNBVkVfS0VZID0gJ3N0ZXBwZV9kZWNpbWFsX21hdHJpeF9zYXZlX3YxJztcblxuZXhwb3J0IGNsYXNzIFVJT3ZlcmxheSB7XG4gIHByaXZhdGUgc2ltOiBNYXRyaXhTaW07XG4gIHByaXZhdGUgYXVkaW86IEdhbWVBdWRpbztcbiAgcHJpdmF0ZSBzYXZlRGF0YTogU2F2ZURhdGEgPSB7IC4uLkRFRkFVTFRfU0FWRSB9O1xuXG4gIC8vIERPTSByZWZzXG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gIHByaXZhdGUgaHVkQm90dG9tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib3R0b20nKSE7XG4gIHByaXZhdGUgaHVkU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuICBwcml2YXRlIGh1ZFNlYWxzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZWFscycpITtcbiAgcHJpdmF0ZSBodWRBcmJhbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWFyYmFucycpITtcbiAgcHJpdmF0ZSBodWRKYWd1bnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWphZ3VucycpITtcbiAgcHJpdmF0ZSBodWRNaW5nZ2hhbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW1pbmdnaGFucycpITtcbiAgcHJpdmF0ZSByYW5rSmFndW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuay1qYWd1bicpITtcbiAgcHJpdmF0ZSByYW5rTWluZ2doYW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuay1taW5nZ2hhbicpITtcbiAgcHJpdmF0ZSBjb250cm9sSGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb250cm9sLWhpbnQnKSE7XG5cbiAgcHJpdmF0ZSB0cmlidXRlQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RyaWJ1dGUtYmFyJykhO1xuICBwcml2YXRlIHRyaWJ1dGVUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0cmlidXRlLXRpdGxlJykhO1xuICBwcml2YXRlIHRyaWJ1dGVSZXEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHJpYnV0ZS1yZXEnKSE7XG4gIHByaXZhdGUgdHJpYnV0ZUZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHJpYnV0ZS10aW1lci1maWxsJykhO1xuICBwcml2YXRlIHRlbnNpb25WaWduZXR0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZW5zaW9uLXZpZ25ldHRlJykhO1xuXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgdGl0bGVCZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWJlc3QnKSE7XG5cbiAgcHJpdmF0ZSB0dXRvcmlhbENhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtY2FyZCcpITtcbiAgcHJpdmF0ZSB0dXRTdGVwVGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1zdGVwLXRhZycpITtcbiAgcHJpdmF0ZSB0dXRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdGl0bGUnKSE7XG4gIHByaXZhdGUgdHV0Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtYm9keScpITtcbiAgcHJpdmF0ZSB0dXRQcm9tcHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXByb21wdCcpITtcbiAgcHJpdmF0ZSB0dXRWb2NhYlJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdm9jYWItcm93JykhO1xuICBwcml2YXRlIHR1dE5leHRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LW5leHQtYnRuJykhO1xuICBwcml2YXRlIHR1dFNraXBCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXNraXAtYnRuJykhO1xuXG4gIHByaXZhdGUgY29uY2VwdE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtbW9kYWwnKSE7XG4gIHByaXZhdGUgY29uY2VwdEtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWtpY2tlcicpITtcbiAgcHJpdmF0ZSBjb25jZXB0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC10aXRsZScpITtcbiAgcHJpdmF0ZSBjb25jZXB0Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWJvZHknKSE7XG4gIHByaXZhdGUgY29uY2VwdFJlYWxXb3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXJlYWx3b3JsZCcpITtcbiAgcHJpdmF0ZSBjb25jZXB0Vm9jYWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC12b2NhYicpITtcbiAgcHJpdmF0ZSBjb25jZXB0T2tCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1vay1idG4nKSE7XG5cbiAgcHJpdmF0ZSBnbG9zc2FyeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW1vZGFsJykhO1xuICBwcml2YXRlIGdsb3NzYXJ5TGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1saXN0JykhO1xuICBwcml2YXRlIGdsb3NzYXJ5Q2xvc2VCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktY2xvc2UtYnRuJykhO1xuXG4gIHByaXZhdGUgc3VtbWFyeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktbW9kYWwnKSE7XG4gIHByaXZhdGUgc3VtbWFyeUtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LWtpY2tlcicpITtcbiAgcHJpdmF0ZSBzdW1tYXJ5VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS10aXRsZScpITtcbiAgcHJpdmF0ZSBzdW1tYXJ5Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LWJvZHknKSE7XG4gIHByaXZhdGUgc3VtU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLXNjb3JlJykhO1xuICBwcml2YXRlIHN1bUFyYmFucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tYXJiYW5zJykhO1xuICBwcml2YXRlIHN1bVRyaWJ1dGVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS10cmlidXRlcycpITtcbiAgcHJpdmF0ZSBzdW1IYXJtb255ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1oYXJtb255JykhO1xuICBwcml2YXRlIHN1bW1hcnlUYWtlYXdheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LXRha2Vhd2F5JykhO1xuICBwcml2YXRlIGJ0blJlcGxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVwbGF5JykhO1xuICBwcml2YXRlIGJ0bkVuZGxlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVuZGxlc3MnKSE7XG5cbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSE7XG4gIHByaXZhdGUgYnRuVGl0bGVHbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGl0bGUtZ2xvc3NhcnknKSE7XG4gIHByaXZhdGUgYnRuR2xvc3NhcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5JykhO1xuICBwcml2YXRlIGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpITtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhO1xuICBwcml2YXRlIGRpc3BhdGNoQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLWJ0bicpITtcblxuICBwcml2YXRlIHdhc1BhdXNlZEJlZm9yZUdsb3NzYXJ5ID0gZmFsc2U7XG4gIHByaXZhdGUgdGVuc2lvblRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcihzaW06IE1hdHJpeFNpbSwgYXVkaW86IEdhbWVBdWRpbykge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcblxuICAgIHRoaXMudXBkYXRlRGV2aWNlSGludHMoKTtcbiAgICB0aGlzLnBvcHVsYXRlR2xvc3NhcnkoKTtcbiAgICB0aGlzLmJpbmRDb250cm9scygpO1xuICAgIHRoaXMuYmluZFNpbUV2ZW50cygpO1xuICAgIHZvaWQgdGhpcy5oeWRyYXRlU2F2ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBoeWRyYXRlU2F2ZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCBsb2FkZWQgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZURhdGE+KFNBVkVfS0VZLCBERUZBVUxUX1NBVkUpO1xuICAgIHRoaXMuc2F2ZURhdGEgPSB7XG4gICAgICAuLi5ERUZBVUxUX1NBVkUsXG4gICAgICAuLi5sb2FkZWQsXG4gICAgICBoaWdoU2NvcmU6IE51bWJlci5pc0Zpbml0ZShsb2FkZWQ/LmhpZ2hTY29yZSkgPyBsb2FkZWQuaGlnaFNjb3JlIDogMCxcbiAgICAgIGJlc3RBcmJhbnM6IE51bWJlci5pc0Zpbml0ZShsb2FkZWQ/LmJlc3RBcmJhbnMpID8gbG9hZGVkLmJlc3RBcmJhbnMgOiAwLFxuICAgICAgdHV0b3JpYWxTZWVuOiBCb29sZWFuKGxvYWRlZD8udHV0b3JpYWxTZWVuKSxcbiAgICB9O1xuICAgIHRoaXMucmVmcmVzaFRpdGxlQmVzdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwZXJzaXN0U2F2ZSgpOiB2b2lkIHtcbiAgICB2b2lkIHNhdmVTdGF0ZShTQVZFX0tFWSwgdGhpcy5zYXZlRGF0YSk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hUaXRsZUJlc3QoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2F2ZURhdGEuaGlnaFNjb3JlID4gMCkge1xuICAgICAgdGhpcy50aXRsZUJlc3QudGV4dENvbnRlbnQgPSBgQmVzdCBJbXBlcmlhbCBGYXZvcjogJHt0aGlzLnNhdmVEYXRhLmhpZ2hTY29yZX1gO1xuICAgICAgdGhpcy50aXRsZUJlc3QuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVCZXN0LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRGV2aWNlSGludHMoKTogdm9pZCB7XG4gICAgY29uc3QgY29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgIHRoaXMuY29udHJvbEhpbnQudGV4dENvbnRlbnQgPSBjb2Fyc2VcbiAgICAgID8gJ1RhcCBhbnkgR2F0ZSBsZXZlciBvciBVbml0IEJpbiB0byByb3V0ZSByZWNydWl0cydcbiAgICAgIDogJ0NsaWNrIGEgR2F0ZSBvciBCaW4gKG9yIHByZXNzIDEgLyAyIC8gMykgdG8gcm91dGUgcmVjcnVpdHMnO1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gIH1cblxuICBwcml2YXRlIGJpbmRDb250cm9scygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aScpO1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnN1bW1hcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0U2hpZnQoIXRoaXMuc2F2ZURhdGEudHV0b3JpYWxTZWVuKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVGl0bGVHbG9zc2FyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMub3Blbkdsb3NzYXJ5KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aScpO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZ2xvc3NhcnlDbG9zZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuY2xvc2VHbG9zc2FyeSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCghdGhpcy5zaW0ucGF1c2VkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgICAgaWYgKCFtdXRlZCkgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aScpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5kaXNwYXRjaEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5jbGVhclJlc2VydmUoKSkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2dhdGUnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMudHV0TmV4dEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuc2ltLmFkdmFuY2VUdXRvcmlhbE1hbnVhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy50dXRTa2lwQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aScpO1xuICAgICAgdGhpcy5zYXZlRGF0YS50dXRvcmlhbFNlZW4gPSB0cnVlO1xuICAgICAgdGhpcy5wZXJzaXN0U2F2ZSgpO1xuICAgICAgdGhpcy5zaW0uc2tpcFR1dG9yaWFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNvbmNlcHRPa0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMuc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlcGxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuc3VtbWFyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uc3RhcnRTaGlmdChmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkVuZGxlc3MuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3Byb21vdGUnKTtcbiAgICAgIHRoaXMuc3VtbWFyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uY29udGludWVFbmRsZXNzKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTaW1FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlX2NoYW5nZScsIChzbmFwKSA9PiB0aGlzLnJlbmRlckh1ZChzbmFwKSk7XG5cbiAgICB0aGlzLnNpbS5vbigndGlsZV9yb3V0ZWQnLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsYWNrJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignYXJiYW5fY29tcGxldGUnLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2FyYmFuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbigncHJvbW90aW9uJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwcm9tb3RlJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbigndHJpYnV0ZV9jb21wbGV0ZScsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndHJpYnV0ZScpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ3RlbnNpb25fd2FybmluZycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndGVuc2lvbicsIHsgdm9sdW1lOiAwLjcgfSk7XG4gICAgICB0aGlzLmZsYXNoVGVuc2lvbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2ZhY3Rpb25hbGlzbV9wZW5hbHR5JywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd0ZW5zaW9uJywgeyB2b2x1bWU6IDEuMCB9KTtcbiAgICAgIHRoaXMuZmxhc2hUZW5zaW9uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignb3ZlcmZsb3dfcGVuYWx0eScsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndGVuc2lvbicsIHsgdm9sdW1lOiAxLjAgfSk7XG4gICAgICB0aGlzLmZsYXNoVGVuc2lvbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2NvbmNlcHRfdHJpZ2dlcicsIChrZXkpID0+IHtcbiAgICAgIHRoaXMub3BlbkNvbmNlcHRQb3B1cChrZXkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ3R1dG9yaWFsX3VwZGF0ZScsICh0dXQpID0+IHtcbiAgICAgIGlmICh0dXQuYWN0aXZlKSB7XG4gICAgICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICB0aGlzLnJlbmRlclR1dG9yaWFsKHR1dC5zdGVwSW5kZXgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbENhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0dXQuY29tcGxldGVkICYmICF0aGlzLnNhdmVEYXRhLnR1dG9yaWFsU2Vlbikge1xuICAgICAgICAgIHRoaXMuc2F2ZURhdGEudHV0b3JpYWxTZWVuID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLnBlcnNpc3RTYXZlKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzaGlmdF9lbmQnLCAoeyB2aWN0b3J5LCBzdGF0cywgc2NvcmUgfSkgPT4ge1xuICAgICAgaWYgKHNjb3JlID4gdGhpcy5zYXZlRGF0YS5oaWdoU2NvcmUpIHtcbiAgICAgICAgdGhpcy5zYXZlRGF0YS5oaWdoU2NvcmUgPSBzY29yZTtcbiAgICAgIH1cbiAgICAgIGlmIChzdGF0cy5hcmJhbnNDb21wbGV0ZWQgPiB0aGlzLnNhdmVEYXRhLmJlc3RBcmJhbnMpIHtcbiAgICAgICAgdGhpcy5zYXZlRGF0YS5iZXN0QXJiYW5zID0gc3RhdHMuYXJiYW5zQ29tcGxldGVkO1xuICAgICAgfVxuICAgICAgdGhpcy5wZXJzaXN0U2F2ZSgpO1xuICAgICAgdGhpcy5yZWZyZXNoVGl0bGVCZXN0KCk7XG4gICAgICB0aGlzLnJlbmRlclN1bW1hcnkodmljdG9yeSwgc2NvcmUsIHN0YXRzKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySHVkKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgcGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXBsYXlpbmcpO1xuICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFwbGF5aW5nIHx8IHNuYXAudHV0b3JpYWxBY3RpdmUpO1xuXG4gICAgaWYgKCFwbGF5aW5nKSB7XG4gICAgICB0aGlzLnRyaWJ1dGVCYXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmh1ZFNjb3JlLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuc2NvcmUpO1xuICAgIHRoaXMuaHVkQXJiYW5zLnRleHRDb250ZW50ID0gYCR7c25hcC5zdGF0cy5hcmJhbnNDb21wbGV0ZWR9LyR7c25hcC50YXJnZXRBcmJhbnN9YDtcbiAgICB0aGlzLmh1ZEphZ3Vucy50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnN0YXRzLmphZ3Vuc0Zvcm1lZCk7XG4gICAgdGhpcy5odWRNaW5nZ2hhbnMudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5zdGF0cy5taW5nZ2hhbnNGb3JtZWQpO1xuXG4gICAgdGhpcy5yYW5rSmFndW4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5zdGF0cy5qYWd1bnNGb3JtZWQgPiAwKTtcbiAgICB0aGlzLnJhbmtNaW5nZ2hhbi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnN0YXRzLm1pbmdnaGFuc0Zvcm1lZCA+IDApO1xuXG4gICAgLy8gQ29oZXNpb24gc2VhbHNcbiAgICBjb25zdCBkb3RzID0gdGhpcy5odWRTZWFscy5xdWVyeVNlbGVjdG9yQWxsKCcuc2VhbC1kb3QnKTtcbiAgICBkb3RzLmZvckVhY2goKGRvdCwgaWR4KSA9PiB7XG4gICAgICBkb3QuY2xhc3NMaXN0LnRvZ2dsZSgnbG9zdCcsIGlkeCA+PSBzbmFwLmxpdmVzKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzbmFwLnBhdXNlZCA/ICdSZXN1bWUnIDogJ1BhdXNlJztcblxuICAgIC8vIFJlc2VydmUgY2xlYXIgYnV0dG9uIGF2YWlsYWJpbGl0eVxuICAgIGNvbnN0IHJlc2VydmVDb3VudCA9IHNuYXAuYmluc1syXT8uY291bnQgPz8gMDtcbiAgICB0aGlzLmRpc3BhdGNoQnRuLnRleHRDb250ZW50ID0gcmVzZXJ2ZUNvdW50ID4gMCA/IGBDbGVhciBSZXNlcnZlICgke3Jlc2VydmVDb3VudH0pYCA6ICdDbGVhciBSZXNlcnZlJztcbiAgICAodGhpcy5kaXNwYXRjaEJ0biBhcyBIVE1MQnV0dG9uRWxlbWVudCkuZGlzYWJsZWQgPSByZXNlcnZlQ291bnQgPT09IDA7XG5cbiAgICAvLyBUcmlidXRlIGJhclxuICAgIGlmIChzbmFwLmFjdGl2ZVRyaWJ1dGUpIHtcbiAgICAgIHRoaXMucmVuZGVyVHJpYnV0ZUJhcihzbmFwLmFjdGl2ZVRyaWJ1dGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRyaWJ1dGVCYXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZVRpY2soKTogdm9pZCB7XG4gICAgLy8gS2VlcCB0cmlidXRlIHRpbWVyIGJhciBzaWxreSBzbW9vdGggZXZlcnkgYW5pbWF0aW9uIGZyYW1lXG4gICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMuc2ltLmFjdGl2ZVRyaWJ1dGUpIHtcbiAgICAgIGNvbnN0IHBjdCA9IE1hdGgubWF4KFxuICAgICAgICAwLFxuICAgICAgICBNYXRoLm1pbigxMDAsICh0aGlzLnNpbS5hY3RpdmVUcmlidXRlLnRpbWVSZW1haW5pbmcgLyB0aGlzLnNpbS5hY3RpdmVUcmlidXRlLmR1cmF0aW9uKSAqIDEwMCksXG4gICAgICApO1xuICAgICAgdGhpcy50cmlidXRlRmlsbC5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcbiAgICAgIHRoaXMudHJpYnV0ZUJhci5jbGFzc0xpc3QudG9nZ2xlKCd1cmdlbnQnLCBwY3QgPCAzMik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUcmlidXRlQmFyKG9yZGVyOiBUcmlidXRlT3JkZXIpOiB2b2lkIHtcbiAgICB0aGlzLnRyaWJ1dGVCYXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy50cmlidXRlVGl0bGUudGV4dENvbnRlbnQgPSBgVXJnZW50OiAke29yZGVyLnRpdGxlfSAoKyR7b3JkZXIucmV3YXJkRmF2b3J9IEZhdm9yKWA7XG4gICAgY29uc3QgcGFydHM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKG9yZGVyLnJlcXVpcmVkUm9sZSAmJiBvcmRlci5yZXF1aXJlZFJvbGVDb3VudCA+IDApIHtcbiAgICAgIHBhcnRzLnB1c2goYCR7b3JkZXIucmVxdWlyZWRSb2xlQ291bnR9ICR7Uk9MRVNbb3JkZXIucmVxdWlyZWRSb2xlXS5wbHVyYWx9YCk7XG4gICAgfVxuICAgIGlmIChvcmRlci5yZXF1aXJlZEhvcnNlcyA+IDApIHtcbiAgICAgIHBhcnRzLnB1c2goYCR7b3JkZXIucmVxdWlyZWRIb3JzZXN9IFJlbGF5ICR7b3JkZXIucmVxdWlyZWRIb3JzZXMgPT09IDEgPyAnSG9yc2UnIDogJ0hvcnNlcyd9YCk7XG4gICAgfVxuICAgIHRoaXMudHJpYnV0ZVJlcS50ZXh0Q29udGVudCA9IGBSb3V0ZSB0byBSZXNlcnZlICgzKTogJHtwYXJ0cy5qb2luKCcgKyAnKX1gO1xuICAgIGNvbnN0IHBjdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgKG9yZGVyLnRpbWVSZW1haW5pbmcgLyBvcmRlci5kdXJhdGlvbikgKiAxMDApKTtcbiAgICB0aGlzLnRyaWJ1dGVGaWxsLnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuICAgIHRoaXMudHJpYnV0ZUJhci5jbGFzc0xpc3QudG9nZ2xlKCd1cmdlbnQnLCBwY3QgPCAzMik7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclR1dG9yaWFsKHN0ZXBJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZGVmID0gVFVUT1JJQUxfU1RFUFNbc3RlcEluZGV4XTtcbiAgICBpZiAoIWRlZikge1xuICAgICAgdGhpcy50dXRvcmlhbENhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMudHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMudHV0U3RlcFRhZy50ZXh0Q29udGVudCA9IGRlZi5zdGVwVGFnO1xuICAgIHRoaXMudHV0VGl0bGUudGV4dENvbnRlbnQgPSBkZWYudGl0bGU7XG4gICAgdGhpcy50dXRCb2R5LnRleHRDb250ZW50ID0gZGVmLmJvZHk7XG4gICAgdGhpcy50dXRQcm9tcHQudGV4dENvbnRlbnQgPSBkZWYucHJvbXB0O1xuICAgIHRoaXMudHV0TmV4dEJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhZGVmLm1hbnVhbE5leHQpO1xuXG4gICAgdGhpcy50dXRWb2NhYlJvdy5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBkZWYudm9jYWJLZXlzKSB7XG4gICAgICBjb25zdCBlbnRyeSA9IEdMT1NTQVJZLmZpbmQoKGcpID0+IGcua2V5ID09PSBrZXkpO1xuICAgICAgaWYgKCFlbnRyeSkgY29udGludWU7XG4gICAgICBjb25zdCBjaGlwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBjaGlwLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGNoaXAuY2xhc3NOYW1lID0gJ3ZvY2FiLWNoaXAnO1xuICAgICAgY2hpcC50ZXh0Q29udGVudCA9IGA/ICR7ZW50cnkudGVybX1gO1xuICAgICAgY2hpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aScpO1xuICAgICAgICB0aGlzLm9wZW5HbG9zc2FyeShrZXkpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnR1dFZvY2FiUm93LmFwcGVuZENoaWxkKGNoaXApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb3BlbkNvbmNlcHRQb3B1cChrZXk6IENvbmNlcHRLZXkpOiB2b2lkIHtcbiAgICBjb25zdCBkZWYgPSBDT05DRVBUX1BPUFVQU1trZXldO1xuICAgIHRoaXMuY29uY2VwdEtpY2tlci50ZXh0Q29udGVudCA9IGRlZi5raWNrZXI7XG4gICAgdGhpcy5jb25jZXB0VGl0bGUudGV4dENvbnRlbnQgPSBkZWYudGl0bGU7XG4gICAgdGhpcy5jb25jZXB0Qm9keS50ZXh0Q29udGVudCA9IGRlZi5ib2R5O1xuICAgIHRoaXMuY29uY2VwdFJlYWxXb3JsZC5pbm5lckhUTUwgPSBgPHN0cm9uZz5SZWFsLVdvcmxkIEludGVncmF0aW9uOjwvc3Ryb25nPiAke2RlZi5yZWFsV29ybGQucmVwbGFjZSgvXlJlYWwtV29ybGQgQ29ubmVjdGlvbjpcXHMqL2ksICcnKX1gO1xuXG4gICAgdGhpcy5jb25jZXB0Vm9jYWIuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCB2S2V5IG9mIGRlZi52b2NhYktleXMpIHtcbiAgICAgIGNvbnN0IGVudHJ5ID0gR0xPU1NBUlkuZmluZCgoZykgPT4gZy5rZXkgPT09IHZLZXkpO1xuICAgICAgaWYgKCFlbnRyeSkgY29udGludWU7XG4gICAgICBjb25zdCBjaGlwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBjaGlwLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGNoaXAuY2xhc3NOYW1lID0gJ3ZvY2FiLWNoaXAnO1xuICAgICAgY2hpcC50ZXh0Q29udGVudCA9IGBEZWZpbmU6ICR7ZW50cnkudGVybX1gO1xuICAgICAgY2hpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aScpO1xuICAgICAgICB0aGlzLm9wZW5HbG9zc2FyeSh2S2V5KTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5jb25jZXB0Vm9jYWIuYXBwZW5kQ2hpbGQoY2hpcCk7XG4gICAgfVxuXG4gICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHBvcHVsYXRlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy5nbG9zc2FyeUxpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBlbnRyeSBvZiBHTE9TU0FSWSkge1xuICAgICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkaXYuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWl0ZW0nO1xuICAgICAgZGl2LmRhdGFzZXQua2V5ID0gZW50cnkua2V5O1xuICAgICAgZGl2LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LXRlcm1cIj5cbiAgICAgICAgICA8c3Bhbj4ke2VudHJ5LnRlcm19PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ2xvc3NhcnktdGFnXCI+JHtlbnRyeS50YWd9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHAgY2xhc3M9XCJnbG9zc2FyeS1kZWZcIj4ke2VudHJ5LmRlZmluaXRpb259PC9wPlxuICAgICAgICA8cCBjbGFzcz1cImdsb3NzYXJ5LWRlZlwiIHN0eWxlPVwibWFyZ2luLXRvcDo0cHg7IGNvbG9yOiMzNjY0NDQ7XCI+PHN0cm9uZz5FdmVyeWRheSBQYXJhbGxlbDo8L3N0cm9uZz4gJHtlbnRyeS5yZWFsV29ybGR9PC9wPlxuICAgICAgYDtcbiAgICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmFwcGVuZENoaWxkKGRpdik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvcGVuR2xvc3NhcnkoaGlnaGxpZ2h0S2V5Pzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy53YXNQYXVzZWRCZWZvcmVHbG9zc2FyeSA9IHRoaXMuc2ltLnBhdXNlZDtcbiAgICBpZiAodGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9XG4gICAgY29uc3QgaXRlbXMgPSB0aGlzLmdsb3NzYXJ5TGlzdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignLmdsb3NzYXJ5LWl0ZW0nKTtcbiAgICBpdGVtcy5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgY29uc3QgbWF0Y2ggPSBCb29sZWFuKGhpZ2hsaWdodEtleSAmJiBlbC5kYXRhc2V0LmtleSA9PT0gaGlnaGxpZ2h0S2V5KTtcbiAgICAgIGVsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZ2hsaWdodCcsIG1hdGNoKTtcbiAgICAgIGlmIChtYXRjaCkge1xuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IGVsLnNjcm9sbEludG9WaWV3KHsgYmxvY2s6ICduZWFyZXN0JywgYmVoYXZpb3I6ICdzbW9vdGgnIH0pLCAzMCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICBpZiAoXG4gICAgICB0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgIXRoaXMud2FzUGF1c2VkQmVmb3JlR2xvc3NhcnkgJiZcbiAgICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJylcbiAgICApIHtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTdW1tYXJ5KFxuICAgIHZpY3Rvcnk6IGJvb2xlYW4sXG4gICAgc2NvcmU6IG51bWJlcixcbiAgICBzdGF0czogR2FtZVN0YXRlU25hcHNob3RbJ3N0YXRzJ10sXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGhhcm1vbnlQY3QgPVxuICAgICAgc3RhdHMuYXJiYW5zQ29tcGxldGVkID4gMFxuICAgICAgICA/IE1hdGgucm91bmQoKHN0YXRzLmhhcm1vbmlvdXNBcmJhbnMgLyBzdGF0cy5hcmJhbnNDb21wbGV0ZWQpICogMTAwKVxuICAgICAgICA6IDEwMDtcblxuICAgIHRoaXMuc3VtbWFyeUtpY2tlci50ZXh0Q29udGVudCA9IHZpY3RvcnkgPyAnSW1wZXJpYWwgRGVjcmVlOiBTaGlmdCBDb21wbGV0ZScgOiAnU2hpZnQgRW5kZWQgRWFybHknO1xuICAgIGlmICh2aWN0b3J5ICYmIHN0YXRzLnR1bWVuc0Zvcm1lZCA+IDApIHtcbiAgICAgIHRoaXMuc3VtbWFyeVRpdGxlLnRleHRDb250ZW50ID0gJ1R1bWVuIE1hdHJpeCBNYXN0ZXJlZCEnO1xuICAgICAgdGhpcy5zdW1tYXJ5Qm9keS50ZXh0Q29udGVudCA9XG4gICAgICAgICdZb3Ugb3JnYW5pemVkIDEyIGRlY2ltYWwgQXJiYW5zIGFjcm9zcyBKYWd1biwgTWluZ2doYW4sIGFuZCBUdW1lbiB0aWVycyB3aGlsZSBrZWVwaW5nIHJpdmFsIHN0ZXBwZSBjbGFucyB1bmlmaWVkLic7XG4gICAgfSBlbHNlIGlmICh2aWN0b3J5KSB7XG4gICAgICB0aGlzLnN1bW1hcnlUaXRsZS50ZXh0Q29udGVudCA9ICdNaW5nZ2hhbiBVbmlmaWVkISc7XG4gICAgICB0aGlzLnN1bW1hcnlCb2R5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ1lvdXIgc29ydGluZyBnYXRlcyBibGVuZGVkIGZvdXIgcml2YWwgY2xhbnMgaW50byA2IGJhbGFuY2VkIEFyYmFucyAoMiBKYWd1bnMgXHUyMTkyIDEgTWluZ2doYW4pLCBwcm92aW5nIG1lcml0IGFuZCB0ZWFtd29yayBvdXRwZXJmb3JtIGZhY3Rpb25hbGlzbS4nO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN1bW1hcnlUaXRsZS50ZXh0Q29udGVudCA9ICdDb2hlc2lvbiBTZWFscyBEZXBsZXRlZCc7XG4gICAgICB0aGlzLnN1bW1hcnlCb2R5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ1RyaWJhbCBmYWN0aW9uYWxpc20gb3IgcmVzZXJ2ZSBvdmVyZmxvdyBzdHJhaW5lZCB1bml0IHVuaXR5IHRoaXMgc2hpZnQuIFRyeSBzcHJlYWRpbmcgbWF0Y2hpbmcgY2xhbnMgYWNyb3NzIEFyYmFuIEFscGhhLCBBcmJhbiBCZXRhLCBhbmQgUmVzZXJ2ZSEnO1xuICAgIH1cblxuICAgIHRoaXMuc3VtU2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcoc2NvcmUpO1xuICAgIHRoaXMuc3VtQXJiYW5zLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRzLmFyYmFuc0NvbXBsZXRlZCk7XG4gICAgdGhpcy5zdW1UcmlidXRlcy50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0cy50cmlidXRlc0NvbXBsZXRlZCk7XG4gICAgdGhpcy5zdW1IYXJtb255LnRleHRDb250ZW50ID0gYCR7aGFybW9ueVBjdH0lYDtcblxuICAgIHRoaXMuc3VtbWFyeVRha2Vhd2F5LmlubmVySFRNTCA9XG4gICAgICAnPHN0cm9uZz5EZWNpbWFsIE9yZ2FuaXphdGlvbiBUYWtlYXdheTo8L3N0cm9uZz4gR3JvdXBpbmcgcGVvcGxlIGJ5IHBvd2VycyBvZiAxMCAoMTAgXHUyMTkyIDEwMCBcdTIxOTIgMSwwMDAgXHUyMTkyIDEwLDAwMCkgYW5kIG1peGluZyByaXZhbCBncm91cHMgaW50byBzaGFyZWQgdGVhbXMgbWFrZXMgbGFyZ2Ugb3JnYW5pemF0aW9ucyBmYWlyZXIsIGZhc3RlciwgYW5kIG1vcmUgcmVzaWxpZW50Lic7XG5cbiAgICB0aGlzLmJ0bkVuZGxlc3MuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgISh2aWN0b3J5ICYmICF0aGlzLnNpbS5lbmRsZXNzTW9kZSkpO1xuICAgIHRoaXMuc3VtbWFyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBmbGFzaFRlbnNpb24oKTogdm9pZCB7XG4gICAgdGhpcy50ZW5zaW9uVmlnbmV0dGUuY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgaWYgKHRoaXMudGVuc2lvblRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudGVuc2lvblRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy50ZW5zaW9uVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRlbnNpb25WaWduZXR0ZS5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICAgIHRoaXMudGVuc2lvblRpbWVyID0gbnVsbDtcbiAgICB9LCAzNDApO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFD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QU07QUFDL0IsU0FBRyxXQUFXO0FBQUEsSUFDaEIsQ0FBQztBQUdELFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxJQUFJLFlBQVk7QUFBQSxNQUN6QjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixjQUFJLEtBQUssRUFBRTtBQUFBLFFBQ2I7QUFDQSxXQUFHLFdBQVc7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksVUFBVSxJQUFJO0FBQUEsTUFDcEI7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFVBQVUsS0FBSztBQUFBLE1BQ3JCO0FBQUEsTUFDQSxVQUFVLFVBQXFCO0FBQzdCLGtCQUFVLFFBQVE7QUFBQSxNQUNwQjtBQUFBLE1BQ0EsV0FBVyxXQUFrQjtBQUMzQixtQkFBVyxTQUFTO0FBQUEsTUFDdEI7QUFBQSxNQUNBLFdBQVcsZUFBZSxPQUFPO0FBQy9CLGlCQUFTLGVBQWUsZUFBZSxHQUFHLFVBQVUsSUFBSSxRQUFRO0FBQ2hFLGlCQUFTLGVBQWUsZUFBZSxHQUFHLFVBQVUsSUFBSSxRQUFRO0FBQ2hFLFlBQUksV0FBVyxDQUFDLFlBQVk7QUFBQSxNQUM5QjtBQUFBLE1BQ0EsZUFBZTtBQUNiLFlBQUksYUFBYTtBQUFBLE1BQ25CO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJ0IiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
