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

  // ../tmp/pf-build-phaser-shim-m5cExF/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-m5cExF/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/BattlefieldScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/stages.ts
  var STAGES = [
    {
      id: 1,
      name: "Stage I: Timber Palisade Outpost",
      shortName: "Timber Outpost",
      subtitle: "Master barrel elevation, corned gunpowder charge, and parabolic arcs.",
      hasLogistics: false,
      mudDepth: 0.35,
      windAcc: -10,
      tempoSeconds: 120,
      defaultShots: 12,
      defaultPowderKegs: 10,
      defaultGabions: 0,
      unlocksGabions: false,
      unlocksReposition: false,
      unlocksSmoke: false,
      smokeCharges: 0,
      enemyFireInterval: 0,
      segments: [
        {
          id: "outer_palisade",
          label: "Outer Stakes",
          material: "timber",
          x: 1060,
          maxHp: 90,
          scale: 0.44,
          armor: 0
        },
        {
          id: "main_rampart",
          label: "Earth Rampart",
          material: "timber",
          x: 1245,
          maxHp: 125,
          scale: 0.52,
          armor: 0
        },
        {
          id: "inner_redoubt",
          label: "Supply Redoubt",
          material: "timber",
          x: 1425,
          maxHp: 105,
          scale: 0.48,
          armor: 0
        }
      ],
      debrief: "Consistent corned gunpowder lets every shot follow a predictable parabola\u2014turning timber walls into splinters before defenders can repair them."
    },
    {
      id: 2,
      name: "Stage II: Muddy Causeway Bastion",
      shortName: "Muddy Bastion",
      subtitle: "Balance ox-team wagon weight through mud and shield your crew with gabions.",
      hasLogistics: true,
      mudDepth: 0.7,
      windAcc: -26,
      tempoSeconds: 135,
      defaultShots: 11,
      defaultPowderKegs: 9,
      defaultGabions: 2,
      unlocksGabions: true,
      unlocksReposition: true,
      unlocksSmoke: false,
      smokeCharges: 0,
      enemyFireInterval: 18,
      segments: [
        {
          id: "earth_berm",
          label: "Timber Berm",
          material: "timber",
          x: 1030,
          maxHp: 115,
          scale: 0.48,
          armor: 0
        },
        {
          id: "bastion_wall",
          label: "Stone Bastion",
          material: "stone",
          x: 1210,
          maxHp: 155,
          scale: 0.68,
          armor: 1,
          isBattery: true
        },
        {
          id: "rear_palisade",
          label: "Timber Keep",
          material: "timber",
          x: 1395,
          maxHp: 120,
          scale: 0.52,
          armor: 0
        }
      ],
      debrief: "Hauling only what you need keeps ox teams moving through deep mud, while gabion earthworks and repositioning save your battery from counter-fire."
    },
    {
      id: 3,
      name: "Stage III: Royal Stone Curtain Wall",
      shortName: "Stone Curtain",
      subtitle: "Breach heavy masonry under crosswind using smoke screens and full tactics.",
      hasLogistics: true,
      mudDepth: 0.95,
      windAcc: -42,
      tempoSeconds: 150,
      defaultShots: 12,
      defaultPowderKegs: 10,
      defaultGabions: 3,
      unlocksGabions: true,
      unlocksReposition: true,
      unlocksSmoke: true,
      smokeCharges: 2,
      enemyFireInterval: 15,
      segments: [
        {
          id: "outer_earthwork",
          label: "Forward Rampart",
          material: "timber",
          x: 1005,
          maxHp: 110,
          scale: 0.48,
          armor: 0
        },
        {
          id: "curtain_west",
          label: "West Curtain",
          material: "stone",
          x: 1165,
          maxHp: 170,
          scale: 0.72,
          armor: 1
        },
        {
          id: "gatehouse",
          label: "Battery Tower",
          material: "stone",
          x: 1330,
          maxHp: 195,
          scale: 0.82,
          armor: 1,
          isBattery: true
        },
        {
          id: "inner_wall",
          label: "Inner Keep Wall",
          material: "stone",
          x: 1480,
          maxHp: 150,
          scale: 0.68,
          armor: 1
        }
      ],
      debrief: "By 1453, standardized iron bombards, corned powder, and mobile supply trains ended the era when high stone castle walls could withstand a determined siege."
    }
  ];
  function getStageById(id) {
    return STAGES.find((s) => s.id === id) ?? STAGES[0];
  }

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
  var TRACKS = {
    bgm: "assets/audio/siege_workshop_bgm.mp3",
    cannon_boom: "assets/audio/cannon_boom.wav",
    wood_splinter: "assets/audio/wood_splinter.wav",
    stone_crumble: "assets/audio/stone_crumble.wav",
    mud_squelch: "assets/audio/mud_squelch.wav",
    ox_cart_creak: "assets/audio/ox_cart_creak.wav",
    gabion_place: "assets/audio/gabion_place.wav",
    smoke_hiss: "assets/audio/smoke_hiss.wav",
    ui_click: "assets/audio/ui_click.wav",
    victory_fanfare: "assets/audio/victory_fanfare.wav"
  };
  var SiegeAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "siege_artillery_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.manager.load(TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, opts) {
      this.manager.unlock();
      this.manager.playSfx(key, {
        volume: opts?.volume ?? 0.85,
        rate: opts?.rate ?? 1,
        jitter: opts?.jitter ?? 0.05
      });
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var siegeAudio = new SiegeAudio();

  // src/scenes/BattlefieldScene.ts
  var WORLD_W = 1600;
  var WORLD_H = 720;
  var GROUND_Y = 562;
  var GRAVITY = 420;
  var BOMBARD_SLOTS = [165, 240, 320];
  var BattlefieldScene = class extends import_phaser.default.Scene {
    eventsBus = new eventemitter3_default();
    // Game state
    screenState = "title";
    stage = getStageById(1);
    angleDeg = 38;
    powderPct = 68;
    score = 0;
    ammo = 12;
    powderKegs = 10;
    gabionsStock = 0;
    smokeCharges = 0;
    smokeActiveTurns = 0;
    repositionCooldown = 0;
    tempoRemaining = 120;
    tempoMax = 120;
    batteryHp = 100;
    batteryMaxHp = 100;
    shotsFired = 0;
    mudShorts = 0;
    bombardSlotIndex = 1;
    bombardX = BOMBARD_SLOTS[1];
    targetBombardX = BOMBARD_SLOTS[1];
    tutorialStep = 0;
    pausedByModal = false;
    // Enemy counter-battery
    enemyCountdown = 0;
    enemyTargetX = BOMBARD_SLOTS[1];
    // Ox-wagon march state
    marchProgress = 0;
    marchSpeed = 120;
    marchCreakTimer = 0;
    // Display objects
    bgImage;
    groundTile;
    blueprintGfx;
    trailGfx;
    smokeGfx;
    carriageSprite;
    barrelSprite;
    oxWagonSprite;
    mudDecals = [];
    segments = [];
    deployedGabions = [];
    projectiles = [];
    particles = [];
    mudZoneLabel;
    windBannerText;
    // Drag-to-aim state
    isDraggingAim = false;
    barrelRecoil = 0;
    hitStopTimer = 0;
    smokeWaveTime = 0;
    hudEmitAccum = 0;
    resizeHandler;
    constructor() {
      super({ key: "BattlefieldScene" });
    }
    preload() {
      this.load.image("bg_parchment", "assets/backgrounds/parchment_battlefield.png");
      this.load.image("mud_ground_strip", "assets/backgrounds/mud_ground_strip.png");
      this.load.image("bombard_carriage", "assets/sprites/bombard_carriage.png");
      this.load.image("bombard_barrel", "assets/sprites/bombard_barrel.png");
      this.load.image("ox_wagon", "assets/sprites/ox_wagon.png");
      this.load.image("gabion_basket", "assets/sprites/gabion_basket.png");
      this.load.image("cannonball", "assets/sprites/cannonball.png");
      this.load.spritesheet("fort_timber", "assets/sprites/fort_timber_sheet_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("fort_stone", "assets/sprites/fort_stone_sheet_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.segments = [];
      this.deployedGabions = [];
      this.projectiles = [];
      this.particles = [];
      this.mudDecals = [];
      this.isDraggingAim = false;
      this.barrelRecoil = 0;
      this.hitStopTimer = 0;
      this.bgImage = this.add.image(WORLD_W / 2, WORLD_H / 2 - 40, "bg_parchment");
      this.bgImage.setDisplaySize(WORLD_W * 1.35, WORLD_H * 1.75).setDepth(0);
      this.add.rectangle(WORLD_W / 2, GROUND_Y + 460, WORLD_W * 1.6, 720, 9270872, 1).setDepth(5);
      this.blueprintGfx = this.add.graphics().setDepth(12);
      this.trailGfx = this.add.graphics().setDepth(16);
      this.smokeGfx = this.add.graphics().setDepth(22);
      this.groundTile = this.add.tileSprite(WORLD_W / 2, GROUND_Y + 62, WORLD_W * 1.5, 256, "mud_ground_strip").setTileScale(0.5, 0.5).setDepth(6);
      this.mudZoneLabel = this.add.text(685, GROUND_Y + 28, "MUDDY APPROACH  \u2022  UNDER-CHARGED SHOT BOGS DOWN", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "13px",
        color: "#4a3726",
        backgroundColor: "rgba(244,235,216,0.72)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5, 0.5).setDepth(14);
      this.windBannerText = this.add.text(685, 118, "HEADWIND: 10 kt", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "14px",
        color: "#3c2b1e",
        backgroundColor: "rgba(244,235,216,0.75)",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5, 0.5).setDepth(14);
      this.oxWagonSprite = this.add.image(95, GROUND_Y + 4, "ox_wagon").setOrigin(0.5, 0.94).setScale(0.38).setDepth(8);
      this.barrelSprite = this.add.image(this.bombardX + 16, GROUND_Y - 56, "bombard_barrel").setOrigin(0.3, 0.55).setScale(0.34).setDepth(10);
      this.carriageSprite = this.add.image(this.bombardX, GROUND_Y + 6, "bombard_carriage").setOrigin(0.5, 0.94).setScale(0.36).setDepth(11);
      this.loadStageVisuals(getStageById(1));
      this.updateCameraLayout();
      this.resizeHandler = () => this.updateCameraLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.input.on("pointerdown", (pointer) => {
        if (this.screenState !== "playing" || this.pausedByModal) return;
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const distToGun = import_phaser.default.Math.Distance.Between(
          worldPt.x,
          worldPt.y,
          this.bombardX + 20,
          GROUND_Y - 56
        );
        if (distToGun < 360) {
          this.isDraggingAim = true;
          this.applyAimFromWorldPoint(worldPt.x, worldPt.y);
        }
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDraggingAim || !pointer.isDown || this.screenState !== "playing") return;
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        this.applyAimFromWorldPoint(worldPt.x, worldPt.y);
      });
      this.input.on("pointerup", () => {
        this.isDraggingAim = false;
      });
      this.eventsBus.emit("scene-ready");
      this.emitHud();
    }
    applyAimFromWorldPoint(wx, wy) {
      const pivotX = this.bombardX + 16;
      const pivotY = GROUND_Y - 56;
      const dx = Math.max(20, wx - pivotX);
      const dy = Math.max(10, pivotY - wy);
      const rad = Math.atan2(dy, dx);
      const deg = import_phaser.default.Math.Clamp(Math.round(import_phaser.default.Math.RadToDeg(rad)), 10, 70);
      const dist = import_phaser.default.Math.Distance.Between(pivotX, pivotY, wx, wy);
      const power = import_phaser.default.Math.Clamp(Math.round((dist - 60) / 300 * 80 + 20), 20, 100);
      this.setAngle(deg);
      this.setPowder(power);
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const zoomX = vw / WORLD_W;
      const zoomY = vh / WORLD_H;
      const isPortrait = vh > vw;
      if (isPortrait) {
        const zoom = Math.max(zoomX * 1.12, Math.min(zoomY * 0.72, zoomX * 1.35));
        cam.setZoom(zoom);
        cam.centerOn(WORLD_W * 0.5, GROUND_Y - 125);
      } else {
        const zoom = Math.min(zoomX, zoomY);
        cam.setZoom(Math.max(zoom, 0.35));
        cam.centerOn(WORLD_W / 2, WORLD_H / 2);
      }
    }
    setModalPaused(paused) {
      this.pausedByModal = paused;
    }
    startStage(stageId, tutorialEnabled) {
      this.stage = getStageById(stageId);
      this.loadStageVisuals(this.stage);
      this.angleDeg = stageId === 1 && tutorialEnabled ? 26 : 38;
      this.powderPct = stageId === 1 && tutorialEnabled ? 48 : 66;
      this.ammo = this.stage.defaultShots;
      this.powderKegs = this.stage.defaultPowderKegs;
      this.gabionsStock = this.stage.defaultGabions;
      this.smokeCharges = this.stage.smokeCharges;
      this.smokeActiveTurns = 0;
      this.repositionCooldown = 0;
      this.tempoMax = this.stage.tempoSeconds;
      this.tempoRemaining = this.stage.tempoSeconds;
      this.batteryMaxHp = 100;
      this.batteryHp = 100;
      this.shotsFired = 0;
      this.mudShorts = 0;
      this.bombardSlotIndex = 1;
      this.bombardX = BOMBARD_SLOTS[1];
      this.targetBombardX = BOMBARD_SLOTS[1];
      this.enemyCountdown = this.stage.enemyFireInterval;
      this.enemyTargetX = this.bombardX;
      this.tutorialStep = stageId === 1 && tutorialEnabled ? 1 : 0;
      this.clearDynamicBattleObjects();
      if (this.stage.hasLogistics) {
        this.screenState = "logistics";
        this.oxWagonSprite.setPosition(-120, GROUND_Y + 4).setVisible(true);
        this.eventsBus.emit("open-logistics", this.stage);
      } else {
        this.screenState = "playing";
        this.oxWagonSprite.setPosition(88, GROUND_Y + 4).setVisible(true);
        this.eventsBus.emit("stage-playing", { stage: this.stage, tutorialStep: this.tutorialStep });
      }
      this.emitHud();
    }
    beginOxMarch(load) {
      this.ammo = load.shots;
      this.powderKegs = load.powderKegs;
      this.gabionsStock = load.gabions;
      const totalWeight = load.shots * 45 + load.powderKegs * 22 + load.gabions * 60;
      const mudPenalty = Math.max(0, (totalWeight - 520) / 100) * (3.5 * this.stage.mudDepth);
      const marchTimeCost = Math.round(4 + mudPenalty);
      this.tempoRemaining = Math.max(45, this.tempoMax - marchTimeCost);
      this.marchSpeed = import_phaser.default.Math.Clamp(165 - (totalWeight - 450) * 0.14 * this.stage.mudDepth, 58, 165);
      this.marchProgress = 0;
      this.marchCreakTimer = 0;
      this.oxWagonSprite.setPosition(-90, GROUND_Y + 4).setVisible(true);
      this.screenState = "marching";
      siegeAudio.playSfx("ox_cart_creak");
      this.eventsBus.emit(
        "status-toast",
        `Ox-Team hauling ${totalWeight} kg through mud (-${marchTimeCost}s Siege Tempo)`
      );
      this.emitHud();
    }
    returnToTitle() {
      this.screenState = "title";
      this.pausedByModal = false;
      this.clearDynamicBattleObjects();
      this.loadStageVisuals(getStageById(1));
      this.emitHud();
    }
    clearDynamicBattleObjects() {
      for (const p of this.projectiles) p.sprite.destroy();
      this.projectiles = [];
      for (const g of this.deployedGabions) g.sprite.destroy();
      this.deployedGabions = [];
      for (const d of this.mudDecals) d.destroy();
      this.mudDecals = [];
      for (const pt of this.particles) pt.gfx.destroy();
      this.particles = [];
      this.trailGfx.clear();
    }
    loadStageVisuals(stage) {
      for (const seg of this.segments) {
        seg.sprite.destroy();
        seg.hpBg.destroy();
        seg.hpFill.destroy();
        seg.labelText.destroy();
      }
      this.segments = [];
      for (const cfg of stage.segments) {
        const key = cfg.material === "stone" ? "fort_stone" : "fort_timber";
        const displayScale = cfg.material === "timber" ? cfg.scale * 2.05 : cfg.scale * 1.15;
        const sprite = this.add.sprite(cfg.x, GROUND_Y + 6, key, 0).setOrigin(0.5, 0.97).setScale(displayScale).setDepth(9);
        const hitWidth = cfg.material === "timber" ? 165 * cfg.scale * 1.55 : 210 * cfg.scale;
        const hitHeight = cfg.material === "timber" ? 145 * cfg.scale * 1.7 : 155 * cfg.scale * 1.08;
        const barY = GROUND_Y - hitHeight - 16;
        const hpBg = this.add.rectangle(cfg.x, barY, 76, 9, 3877918, 0.8).setDepth(15);
        const hpFill = this.add.rectangle(cfg.x - 36, barY, 72, 5, cfg.material === "stone" ? 7307148 : 11892270, 1).setOrigin(0, 0.5).setDepth(16);
        const labelText = this.add.text(cfg.x, barY - 14, cfg.isBattery ? `${cfg.label} \u2694` : cfg.label, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#2a1e14",
          backgroundColor: "rgba(244,235,216,0.78)",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5, 0.5).setDepth(15);
        this.segments.push({
          cfg,
          hp: cfg.maxHp,
          maxHp: cfg.maxHp,
          breached: false,
          sprite,
          hpBg,
          hpFill,
          labelText,
          hitWidth,
          hitHeight
        });
      }
      const windDir = stage.windAcc < 0 ? "HEADWIND" : stage.windAcc > 0 ? "TAILWIND" : "CALM AIR";
      this.windBannerText.setText(`${windDir}: ${Math.abs(stage.windAcc)} kt`);
    }
    setAngle(deg) {
      this.angleDeg = import_phaser.default.Math.Clamp(Math.round(deg), 10, 70);
      if (this.tutorialStep === 1 && this.angleDeg >= 32 && this.angleDeg <= 48) {
        this.tutorialStep = 2;
        this.eventsBus.emit("tutorial-step", this.tutorialStep);
      }
      this.emitHud();
    }
    setPowder(pct) {
      this.powderPct = import_phaser.default.Math.Clamp(Math.round(pct), 20, 100);
      if (this.tutorialStep === 2 && this.powderPct >= 58 && this.powderPct <= 82) {
        this.tutorialStep = 3;
        this.eventsBus.emit("tutorial-step", this.tutorialStep);
      }
      this.emitHud();
    }
    skipTutorial() {
      this.tutorialStep = 0;
      this.eventsBus.emit("tutorial-step", 0);
      this.emitHud();
    }
    getMuzzlePosition() {
      const rad = import_phaser.default.Math.DegToRad(this.angleDeg);
      const pivotX = this.bombardX + 16;
      const pivotY = GROUND_Y - 56;
      const barrelLen = 104;
      return {
        x: pivotX + Math.cos(rad) * barrelLen,
        y: pivotY - Math.sin(rad) * barrelLen
      };
    }
    getMuzzleSpeed(powderPct) {
      const corningBonus = this.powderKegs > 0 ? 1.03 : 0.96;
      return (240 + powderPct / 100 * 570) * corningBonus;
    }
    fireBombard() {
      if (this.screenState !== "playing" || this.pausedByModal) return;
      if (this.projectiles.some((p) => !p.isEnemy)) return;
      if (this.ammo <= 0) return;
      this.ammo -= 1;
      if (this.powderKegs > 0) this.powderKegs -= 1;
      this.shotsFired += 1;
      const muzzle = this.getMuzzlePosition();
      let launchDeg = this.angleDeg;
      if (this.powderPct > 92) {
        const jitter = (Math.random() - 0.5) * 4.5;
        launchDeg += jitter;
        this.eventsBus.emit("status-toast", "High charge! Barrel heat added slight dispersion.");
      }
      const rad = import_phaser.default.Math.DegToRad(launchDeg);
      const speed = this.getMuzzleSpeed(this.powderPct);
      const vx = Math.cos(rad) * speed;
      const vy = -Math.sin(rad) * speed;
      const ball = this.add.image(muzzle.x, muzzle.y, "cannonball").setScale(0.088).setDepth(18);
      this.projectiles.push({
        sprite: ball,
        x: muzzle.x,
        y: muzzle.y,
        vx,
        vy,
        isEnemy: false,
        powerFactor: this.powderPct / 100,
        trailPts: [{ x: muzzle.x, y: muzzle.y }],
        age: 0
      });
      this.barrelRecoil = 18;
      this.cameras.main.shake(170, 55e-4);
      siegeAudio.playSfx("cannon_boom", { volume: 0.92 });
      this.spawnMuzzleBlast(muzzle.x, muzzle.y, rad);
      if (this.tutorialStep === 3) {
        this.tutorialStep = 4;
        this.eventsBus.emit("tutorial-step", this.tutorialStep);
      }
      this.emitHud();
    }
    deployGabion() {
      if (this.screenState !== "playing" || this.pausedByModal) return;
      if (!this.stage.unlocksGabions || this.gabionsStock <= 0) return;
      if (this.deployedGabions.length >= 2) {
        this.eventsBus.emit("status-toast", "Earthwork line full! Max 2 gabions active.");
        return;
      }
      this.gabionsStock -= 1;
      const gx = this.bombardX + 86 + this.deployedGabions.length * 46;
      const sprite = this.add.image(gx, GROUND_Y + 6, "gabion_basket").setOrigin(0.5, 0.96).setScale(0.27).setDepth(12);
      this.deployedGabions.push({
        sprite,
        hp: 2,
        maxHp: 2,
        x: gx
      });
      siegeAudio.playSfx("gabion_place");
      this.spawnDustBurst(gx, GROUND_Y - 12, 9071947, 10);
      this.eventsBus.emit("status-toast", "Gabion basket packed with earth\u2014ready to absorb enemy fire!");
      this.emitHud();
    }
    repositionBattery() {
      if (this.screenState !== "playing" || this.pausedByModal) return;
      if (!this.stage.unlocksReposition || this.repositionCooldown > 0) return;
      const candidates = [0, 1, 2].filter((idx) => idx !== this.bombardSlotIndex);
      candidates.sort(
        (a, b) => Math.abs(BOMBARD_SLOTS[b] - this.enemyTargetX) - Math.abs(BOMBARD_SLOTS[a] - this.enemyTargetX)
      );
      this.bombardSlotIndex = candidates[0];
      this.targetBombardX = BOMBARD_SLOTS[this.bombardSlotIndex];
      this.repositionCooldown = 8;
      siegeAudio.playSfx("ox_cart_creak");
      this.eventsBus.emit(
        "status-toast",
        "Repositioned bombard carriage along the trench\u2014enemy range disrupted!"
      );
      this.emitHud();
    }
    deploySmokeScreen() {
      if (this.screenState !== "playing" || this.pausedByModal) return;
      if (!this.stage.unlocksSmoke || this.smokeCharges <= 0) return;
      this.smokeCharges -= 1;
      this.smokeActiveTurns = 2;
      siegeAudio.playSfx("smoke_hiss");
      this.eventsBus.emit(
        "status-toast",
        "Smoke screen deployed! Enemy gunners blinded for 2 volleys."
      );
      this.emitHud();
    }
    stepSimulation(dt) {
      const clampedDt = Math.min(dt, 0.05);
      this.smokeWaveTime += clampedDt;
      if (this.hitStopTimer > 0) {
        this.hitStopTimer -= clampedDt;
        return;
      }
      this.bombardX = import_phaser.default.Math.Linear(this.bombardX, this.targetBombardX, Math.min(1, clampedDt * 6));
      this.barrelRecoil = Math.max(0, this.barrelRecoil - clampedDt * 58);
      const rad = import_phaser.default.Math.DegToRad(this.angleDeg);
      const recoilX = -Math.cos(rad) * this.barrelRecoil;
      const recoilY = Math.sin(rad) * this.barrelRecoil;
      this.carriageSprite.setPosition(this.bombardX, GROUND_Y + 6);
      this.barrelSprite.setPosition(this.bombardX + 16 + recoilX, GROUND_Y - 56 + recoilY).setRotation(-rad);
      if (this.screenState === "marching" && !this.pausedByModal) {
        this.marchProgress += this.marchSpeed * clampedDt;
        const targetX = 88;
        const oxX = -90 + this.marchProgress;
        const bob = Math.sin(this.marchProgress * 0.14) * 3;
        this.oxWagonSprite.setPosition(Math.min(targetX, oxX), GROUND_Y + 4 + bob);
        this.marchCreakTimer += clampedDt;
        if (this.marchCreakTimer > 0.65) {
          this.marchCreakTimer = 0;
          this.spawnDustBurst(oxX - 30, GROUND_Y, 7032369, 5);
        }
        if (oxX >= targetX) {
          this.oxWagonSprite.setPosition(targetX, GROUND_Y + 4);
          this.screenState = "playing";
          this.eventsBus.emit("stage-playing", { stage: this.stage, tutorialStep: this.tutorialStep });
          this.emitHud();
        }
      }
      if (this.screenState === "playing" && !this.pausedByModal) {
        this.tempoRemaining = Math.max(0, this.tempoRemaining - clampedDt);
        if (this.repositionCooldown > 0) {
          this.repositionCooldown = Math.max(0, this.repositionCooldown - clampedDt);
        }
        if (this.tempoRemaining <= 0 && this.projectiles.length === 0) {
          this.triggerDefeat("Siege Tempo expired\u2014enemy relief column arrived!");
          return;
        }
        const activeBattery = this.segments.find((s) => s.cfg.isBattery && !s.breached);
        if (activeBattery && this.stage.enemyFireInterval > 0) {
          this.enemyCountdown -= clampedDt;
          if (this.enemyCountdown <= 0) {
            this.enemyCountdown = this.stage.enemyFireInterval;
            this.fireEnemyReturnShot(activeBattery);
          }
        } else {
          this.enemyCountdown = 0;
        }
      }
      this.updateProjectiles(clampedDt);
      this.updateParticles(clampedDt);
      this.drawBlueprintOverlay();
      this.drawProjectileTrails();
      this.drawSmokeScreen();
      this.hudEmitAccum += clampedDt;
      if (this.hudEmitAccum >= 0.12) {
        this.hudEmitAccum = 0;
        this.emitHud();
      }
    }
    update(_time, delta) {
      this.stepSimulation(delta / 1e3);
    }
    fireEnemyReturnShot(battery) {
      const startX = battery.cfg.x - 45;
      const startY = GROUND_Y - battery.hitHeight + 18;
      let aimX = this.enemyTargetX;
      if (this.smokeActiveTurns > 0) {
        this.smokeActiveTurns -= 1;
        aimX = this.bombardX + (Math.random() > 0.5 ? 230 : -160);
        this.eventsBus.emit("status-toast", "Smoke screen fooled enemy gunners\u2014return fire off-target!");
      }
      const flightT = 2.05;
      const vx = (aimX - startX) / flightT;
      const vy = (GROUND_Y - 30 - startY - 0.5 * GRAVITY * flightT * flightT) / flightT;
      const ball = this.add.image(startX, startY, "cannonball").setScale(0.075).setTint(12862774).setDepth(18);
      this.projectiles.push({
        sprite: ball,
        x: startX,
        y: startY,
        vx,
        vy,
        isEnemy: true,
        powerFactor: 0.7,
        trailPts: [{ x: startX, y: startY }],
        age: 0
      });
      this.enemyTargetX = this.bombardX;
      siegeAudio.playSfx("cannon_boom", { volume: 0.55, rate: 1.25 });
      this.spawnMuzzleBlast(startX, startY, Math.PI * 0.78);
      this.emitHud();
    }
    updateProjectiles(dt) {
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        p.age += dt;
        if (!p.isEnemy) {
          p.vx += this.stage.windAcc * dt;
        }
        p.vy += GRAVITY * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.sprite.setPosition(p.x, p.y);
        p.sprite.rotation += (p.isEnemy ? -6 : 6) * dt;
        if (p.trailPts.length === 0 || import_phaser.default.Math.Distance.Between(p.x, p.y, p.trailPts[p.trailPts.length - 1].x, p.trailPts[p.trailPts.length - 1].y) > 16) {
          p.trailPts.push({ x: p.x, y: p.y });
        }
        if (!p.isEnemy) {
          let hitSeg = null;
          for (const seg of this.segments) {
            if (seg.breached) continue;
            const halfW = seg.hitWidth * 0.5;
            const topY = GROUND_Y - seg.hitHeight;
            if (p.x >= seg.cfg.x - halfW && p.x <= seg.cfg.x + halfW && p.y >= topY && p.y <= GROUND_Y + 8) {
              hitSeg = seg;
              break;
            }
          }
          if (hitSeg) {
            this.handleFortImpact(hitSeg, p);
            p.sprite.destroy();
            this.projectiles.splice(i, 1);
            this.checkStageOutcome();
            continue;
          }
        } else {
          let blocked = false;
          for (let gIdx = this.deployedGabions.length - 1; gIdx >= 0; gIdx--) {
            const g = this.deployedGabions[gIdx];
            if (Math.abs(p.x - g.x) < 42 && p.y >= GROUND_Y - 72 && p.y <= GROUND_Y + 10) {
              g.hp -= 1;
              siegeAudio.playSfx("gabion_place");
              this.spawnDustBurst(g.x, GROUND_Y - 35, 9137226, 14);
              this.spawnFloatingText(g.x, GROUND_Y - 82, "GABION ABSORBED!", "#4d623b");
              if (g.hp <= 0) {
                g.sprite.destroy();
                this.deployedGabions.splice(gIdx, 1);
              } else {
                g.sprite.setAlpha(0.8);
              }
              blocked = true;
              break;
            }
          }
          if (blocked) {
            p.sprite.destroy();
            this.projectiles.splice(i, 1);
            this.emitHud();
            continue;
          }
          if (Math.abs(p.x - this.bombardX) < 62 && p.y >= GROUND_Y - 82 && p.y <= GROUND_Y + 12) {
            this.batteryHp = Math.max(0, this.batteryHp - 34);
            this.cameras.main.shake(260, 0.01);
            siegeAudio.playSfx("wood_splinter");
            this.spawnDustBurst(this.bombardX, GROUND_Y - 40, 10038821, 18);
            this.spawnFloatingText(this.bombardX, GROUND_Y - 105, "-34 BATTERY HP!", "#992e25");
            p.sprite.destroy();
            this.projectiles.splice(i, 1);
            this.checkStageOutcome();
            continue;
          }
        }
        if (p.y >= GROUND_Y + 2 || p.x > WORLD_W + 120 || p.x < -120) {
          if (!p.isEnemy && p.y >= GROUND_Y + 2) {
            this.handleGroundImpact(p);
          } else if (p.isEnemy && p.y >= GROUND_Y + 2) {
            siegeAudio.playSfx("mud_squelch", { volume: 0.55 });
            this.spawnDustBurst(p.x, GROUND_Y, 7033401, 10);
          }
          p.sprite.destroy();
          this.projectiles.splice(i, 1);
          this.checkStageOutcome();
        }
      }
    }
    handleFortImpact(seg, p) {
      const speed = Math.hypot(p.vx, p.vy);
      const kineticRatio = import_phaser.default.Math.Clamp(speed / 610, 0.45, 1.45);
      let damage = Math.round(78 * kineticRatio);
      if (seg.cfg.armor > 0 && speed < 490) {
        damage = Math.round(damage * 0.6);
        this.eventsBus.emit(
          "status-toast",
          "Low-energy stone hit! Increase corned powder charge for heavier impact."
        );
      }
      seg.hp = Math.max(0, seg.hp - damage);
      this.score += damage * 3;
      this.hitStopTimer = 0.045;
      this.cameras.main.shake(220, 8e-3);
      seg.sprite.setTint(16773590).setTintMode(import_phaser.default.TintModes.FILL);
      this.time.delayedCall(90, () => {
        if (seg.sprite.active) {
          seg.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
        }
      });
      if (seg.cfg.material === "stone") {
        siegeAudio.playSfx("stone_crumble");
        this.spawnDustBurst(p.x, p.y, 8090987, 18);
      } else {
        siegeAudio.playSfx("wood_splinter");
        this.spawnDustBurst(p.x, p.y, 9396790, 18);
      }
      const hpRatio = seg.hp / seg.maxHp;
      seg.hpFill.width = Math.max(0, 72 * hpRatio);
      if (seg.hp <= 0) {
        seg.breached = true;
        seg.sprite.setFrame(2);
        seg.hpBg.setVisible(false);
        seg.hpFill.setVisible(false);
        seg.labelText.setText(`${seg.cfg.label} (Breached)`).setAlpha(0.65);
        this.score += 250;
        this.spawnFloatingText(seg.cfg.x, GROUND_Y - seg.hitHeight - 28, "BREACHED!", "#992e25");
        this.eventsBus.emit("status-toast", `${seg.cfg.label} breached!`);
      } else if (hpRatio <= 0.55) {
        seg.sprite.setFrame(1);
        this.spawnFloatingText(p.x, p.y - 24, `-${damage}`, "#2a1e14");
      } else {
        this.spawnFloatingText(p.x, p.y - 24, `-${damage}`, "#2a1e14");
      }
      if (this.tutorialStep === 4) {
        this.tutorialStep = 0;
        this.eventsBus.emit("tutorial-completed");
      }
      this.emitHud();
    }
    handleGroundImpact(p) {
      if (p.x < 940) {
        this.mudShorts += 1;
        this.tempoRemaining = Math.max(0, this.tempoRemaining - 7);
        siegeAudio.playSfx("mud_squelch");
        this.spawnDustBurst(p.x, GROUND_Y, 6046504, 16);
        this.spawnFloatingText(p.x, GROUND_Y - 36, "BOGGED IN MUD! (-7s Tempo)", "#6e3f1d");
        this.eventsBus.emit(
          "status-toast",
          "Under-charged ball sank in the mud (-7s Tempo)! Increase powder charge or elevation."
        );
        const stuck = this.add.image(p.x, GROUND_Y + 4, "cannonball").setScale(0.072).setAlpha(0.75).setDepth(7);
        this.mudDecals.push(stuck);
        if (this.mudDecals.length > 8) {
          this.mudDecals.shift()?.destroy();
        }
      } else {
        siegeAudio.playSfx("mud_squelch", { volume: 0.65 });
        this.spawnDustBurst(p.x, GROUND_Y, 8219474, 12);
        this.spawnFloatingText(p.x, GROUND_Y - 32, "OVERSHOT!", "#5a4634");
        this.eventsBus.emit(
          "status-toast",
          "Shot overshot the ramparts! Lower powder charge or raise angle for a steeper drop."
        );
      }
      this.emitHud();
    }
    checkStageOutcome() {
      if (this.screenState !== "playing") return;
      const allBreached = this.segments.every((s) => s.breached);
      if (allBreached) {
        this.screenState = "victory";
        const tempoBonus = Math.round(this.tempoRemaining * 12);
        const ammoBonus = this.ammo * 90;
        this.score += tempoBonus + ammoBonus;
        const tempoRatio = this.tempoRemaining / this.tempoMax;
        const seals = tempoRatio >= 0.48 && this.mudShorts <= 1 ? 3 : tempoRatio >= 0.22 ? 2 : 1;
        siegeAudio.playSfx("victory_fanfare");
        this.eventsBus.emit("stage-victory", {
          stage: this.stage,
          seals,
          score: this.score,
          tempoRemaining: Math.ceil(this.tempoRemaining),
          shotsFired: this.shotsFired
        });
        this.emitHud();
        return;
      }
      if (this.batteryHp <= 0) {
        this.triggerDefeat("Enemy counter-battery shattered the bombard carriage!");
        return;
      }
      if (this.ammo <= 0 && !this.projectiles.some((p) => !p.isEnemy)) {
        this.triggerDefeat("Out of cast-iron shot before breaching all ramparts!");
      }
    }
    triggerDefeat(reason) {
      this.screenState = "gameover";
      this.eventsBus.emit("stage-defeat", {
        stage: this.stage,
        reason,
        score: this.score,
        tempoRemaining: Math.ceil(this.tempoRemaining),
        shotsFired: this.shotsFired
      });
      this.emitHud();
    }
    spawnMuzzleBlast(x, y, rad) {
      for (let i = 0; i < 14; i++) {
        const spread = (Math.random() - 0.5) * 0.7;
        const spd = 80 + Math.random() * 190;
        const isFlash = i < 5;
        const arc = this.add.circle(x, y, isFlash ? 7 + Math.random() * 6 : 10 + Math.random() * 10, isFlash ? 14718520 : 6379082, isFlash ? 0.92 : 0.65).setDepth(20);
        this.particles.push({
          gfx: arc,
          vx: Math.cos(rad + spread) * spd,
          vy: -Math.sin(rad + spread) * spd - 20,
          gravity: isFlash ? 0 : -40,
          life: isFlash ? 0.22 : 0.65 + Math.random() * 0.3,
          maxLife: isFlash ? 0.22 : 0.9,
          rotSpeed: 0
        });
      }
    }
    spawnDustBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const rect = this.add.rectangle(x, y, 5 + Math.random() * 7, 5 + Math.random() * 7, color, 0.9).setDepth(20);
        this.particles.push({
          gfx: rect,
          vx: (Math.random() - 0.5) * 240,
          vy: -90 - Math.random() * 210,
          gravity: 480,
          life: 0.45 + Math.random() * 0.45,
          maxLife: 0.9,
          rotSpeed: (Math.random() - 0.5) * 10
        });
      }
    }
    spawnFloatingText(x, y, msg, color) {
      const txt = this.add.text(x, y, msg, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "15px",
        color,
        backgroundColor: "rgba(244,235,216,0.88)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5, 0.5).setDepth(25);
      this.tweens.add({
        targets: txt,
        y: y - 48,
        alpha: 0,
        duration: 1250,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          pt.gfx.destroy();
          this.particles.splice(i, 1);
          continue;
        }
        pt.vy += pt.gravity * dt;
        pt.gfx.x += pt.vx * dt;
        pt.gfx.y += pt.vy * dt;
        pt.gfx.rotation += pt.rotSpeed * dt;
        pt.gfx.setAlpha(Math.max(0, pt.life / pt.maxLife));
      }
    }
    drawBlueprintOverlay() {
      const g = this.blueprintGfx;
      g.clear();
      g.lineStyle(1.5, 7033659, 0.35);
      for (let rx = 400; rx <= 1450; rx += 150) {
        g.beginPath();
        g.moveTo(rx, GROUND_Y - 4);
        g.lineTo(rx, GROUND_Y + 12);
        g.strokePath();
      }
      g.lineStyle(1, 7557940, 0.22);
      for (let hx = 430; hx < 920; hx += 22) {
        g.beginPath();
        g.moveTo(hx, GROUND_Y + 2);
        g.lineTo(hx + 12, GROUND_Y + 16);
        g.strokePath();
      }
      const windLen = Math.min(80, Math.abs(this.stage.windAcc) * 1.6);
      if (windLen > 4) {
        const dir = Math.sign(this.stage.windAcc);
        const cx = 685;
        const cy = 142;
        g.lineStyle(2.5, 4411998, 0.78);
        g.beginPath();
        g.moveTo(cx - dir * windLen * 0.5, cy);
        g.lineTo(cx + dir * windLen * 0.5, cy);
        g.strokePath();
        const tipX = cx + dir * windLen * 0.5;
        g.beginPath();
        g.moveTo(tipX, cy);
        g.lineTo(tipX - dir * 9, cy - 5);
        g.moveTo(tipX, cy);
        g.lineTo(tipX - dir * 9, cy + 5);
        g.strokePath();
      }
      const pivotX = this.bombardX + 16;
      const pivotY = GROUND_Y - 56;
      g.lineStyle(1.5, 5916212, 0.45);
      g.beginPath();
      g.arc(pivotX, pivotY, 84, -import_phaser.default.Math.DegToRad(75), -import_phaser.default.Math.DegToRad(5), false);
      g.strokePath();
      if (this.screenState === "playing" && this.enemyCountdown > 0 && this.enemyCountdown < 7) {
        const pulse = 0.55 + 0.35 * Math.sin(this.smokeWaveTime * 10);
        g.lineStyle(2.5, 10038821, pulse);
        g.strokeCircle(this.enemyTargetX, GROUND_Y - 12, 34);
        g.beginPath();
        g.moveTo(this.enemyTargetX - 44, GROUND_Y - 12);
        g.lineTo(this.enemyTargetX + 44, GROUND_Y - 12);
        g.strokePath();
      }
      if (this.screenState === "playing" || this.screenState === "title") {
        const muzzle = this.getMuzzlePosition();
        const rad = import_phaser.default.Math.DegToRad(this.angleDeg);
        const speed = this.getMuzzleSpeed(this.powderPct);
        let vx = Math.cos(rad) * speed;
        let vy = -Math.sin(rad) * speed;
        let px = muzzle.x;
        let py = muzzle.y;
        const stepDt = 0.065;
        for (let step = 0; step < 30; step++) {
          vx += this.stage.windAcc * stepDt;
          vy += GRAVITY * stepDt;
          px += vx * stepDt;
          py += vy * stepDt;
          if (py > GROUND_Y || px > WORLD_W) break;
          const alpha = Math.max(0.12, 0.85 - step * 0.025);
          g.fillStyle(step % 2 === 0 ? 2760212 : 10038821, alpha);
          g.fillCircle(px, py, step % 4 === 0 ? 3.8 : 2.5);
        }
      }
    }
    drawProjectileTrails() {
      this.trailGfx.clear();
      for (const p of this.projectiles) {
        this.trailGfx.lineStyle(2, p.isEnemy ? 10038821 : 3877918, 0.45);
        for (let i = 1; i < p.trailPts.length; i++) {
          this.trailGfx.beginPath();
          this.trailGfx.moveTo(p.trailPts[i - 1].x, p.trailPts[i - 1].y);
          this.trailGfx.lineTo(p.trailPts[i].x, p.trailPts[i].y);
          this.trailGfx.strokePath();
        }
      }
    }
    drawSmokeScreen() {
      this.smokeGfx.clear();
      if (this.smokeActiveTurns <= 0) return;
      const baseX = this.bombardX + 125;
      for (let i = 0; i < 9; i++) {
        const ox = Math.sin(this.smokeWaveTime * 1.4 + i * 0.9) * 18;
        const oy = Math.cos(this.smokeWaveTime * 1.1 + i * 0.7) * 10;
        const r = 34 + i % 3 * 14;
        this.smokeGfx.fillStyle(14209992, 0.56);
        this.smokeGfx.fillCircle(baseX + (i - 4) * 24 + ox, GROUND_Y - 38 - i % 3 * 24 + oy, r);
        this.smokeGfx.lineStyle(1.2, 8090987, 0.3);
        this.smokeGfx.strokeCircle(baseX + (i - 4) * 24 + ox, GROUND_Y - 38 - i % 3 * 24 + oy, r);
      }
    }
    getBreachPercent() {
      if (this.segments.length === 0) return 0;
      const totalMax = this.segments.reduce((acc, s) => acc + s.maxHp, 0);
      const totalHp = this.segments.reduce((acc, s) => acc + s.hp, 0);
      return Math.round((totalMax - totalHp) / totalMax * 100);
    }
    getHudSnapshot() {
      return {
        screen: this.screenState,
        stageId: this.stage.id,
        stageName: this.stage.name,
        breachPct: this.getBreachPercent(),
        tempoRemaining: this.tempoRemaining,
        tempoMax: this.tempoMax,
        batteryHp: this.batteryHp,
        batteryMaxHp: this.batteryMaxHp,
        ammo: this.ammo,
        powderKegs: this.powderKegs,
        gabions: this.gabionsStock,
        smokeCharges: this.smokeCharges,
        smokeActiveTurns: this.smokeActiveTurns,
        repositionCooldown: this.repositionCooldown,
        angleDeg: this.angleDeg,
        powderPct: this.powderPct,
        windAcc: this.stage.windAcc,
        isFiring: this.projectiles.some((p) => !p.isEnemy),
        score: this.score,
        shotsFired: this.shotsFired,
        mudShorts: this.mudShorts,
        unlocksGabions: this.stage.unlocksGabions,
        unlocksReposition: this.stage.unlocksReposition,
        unlocksSmoke: this.stage.unlocksSmoke,
        tutorialStep: this.tutorialStep,
        enemyCountdown: this.enemyCountdown
      };
    }
    getBombardWorldPos() {
      return { x: Math.round(this.bombardX), y: GROUND_Y };
    }
    emitHud() {
      this.eventsBus.emit("hud-update", this.getHudSnapshot());
    }
    triggerEduTopic(topic) {
      this.eventsBus.emit("edu-topic", topic);
    }
  };

  // src/data/education.ts
  var EDU_TOPICS = {
    trajectory: {
      id: "trajectory",
      shortLabel: "Trajectory",
      title: "Parabolic Trajectory & Gravity",
      body: "Every iron cannonball follows a curved path called a parabola. Raising the barrel trades forward speed for height, while gravity pulls the ball downward at a steady rate. Headwinds push back against the ball in midair!",
      realWorld: "A 45\xB0 launch angle gives the maximum horizontal range on flat ground in still air. Engineers, athletes, and rocket scientists use the exact same gravity-and-angle math to predict where thrown or launched objects will land."
    },
    corning: {
      id: "corning",
      shortLabel: "Powder Corning",
      title: "Gunpowder Corning (Powder Charge)",
      body: 'Early gunpowder was a dusty meal that clumped in damp weather and burned unevenly. "Corning" pressed damp powder into uniform little grains (corns) so air gaps let fire race through the charge reliably. Too little powder drops your ball short in the mud; over 90% adds barrel heat scatter.',
      realWorld: "Controlling particle size changes how fast a chemical reaction releases energy\u2014a principle still used today in everything from car fuel injectors to dissolving medicine tablets."
    },
    mud_logistics: {
      id: "mud_logistics",
      shortLabel: "Ox-Team & Mud",
      title: "Wagon Weight, Friction & Siege Tempo",
      body: "Heavy siege trains traveled on unpaved dirt roads that turned into thick mud after rain. Packing extra cannonballs and gabions increases total mass, sinking the wooden wheels deeper and tiring the ox team.",
      realWorld: "Modern supply chains face the same physics trade-off: heavier cargo increases rolling resistance and fuel use, so logistics planners calculate the exact payload needed to stay on schedule."
    },
    gabions: {
      id: "gabions",
      shortLabel: "Gabions",
      title: "Gabion Earthworks",
      body: "A gabion is a large woven wicker basket carried empty by wagon and then packed tight with dirt and stones right on the battlefield. Unlike brittle stone, soft packed earth absorbs the shock of incoming cannonballs.",
      realWorld: "Civil engineers still use wire-mesh gabions filled with rocks today to reinforce highway embankments, prevent river flooding, and stabilize hillsides against landslides!"
    },
    reposition: {
      id: "reposition",
      shortLabel: "Reposition",
      title: "Counter-Battery Repositioning",
      body: "Once enemy gunners spot your muzzle smoke, they dial in your exact range. Shifting your wheeled bombard carriage forward or backward along the trench breaks their aim so their return shot lands harmlessly in empty mud.",
      realWorld: "Wheeled gun carriages transformed artillery from immobile siege monsters into agile field units\u2014a major leap in mechanical leverage and mobility."
    },
    smoke: {
      id: "smoke",
      shortLabel: "Smoke Screen",
      title: "Smoke Screens & Concealment",
      body: "Burning damp straw, lime, and pitch creates a thick wall of drifting smoke in front of your battery. Without a clear line of sight to observe where their shots land, enemy gunners cannot correct their aim.",
      realWorld: "Accurate aiming requires visual feedback (observing and correcting errors). Blocking observation breaks that feedback loop\u2014the same reason fog makes navigation difficult without radar."
    }
  };
  var EDU_TOPIC_ORDER = [
    "trajectory",
    "corning",
    "mud_logistics",
    "gabions",
    "reposition",
    "smoke"
  ];

  // src/storage.ts
  var SAVE_KEY = "siege_artillery_save_v1";
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    unlockedStage: 1,
    bestSeals: {},
    bestScore: 0,
    seenTopics: [],
    tutorialCompleted: false
  };
  async function loadCampaignSave() {
    const raw = await loadState(SAVE_KEY, DEFAULT_SAVE);
    if (!raw || typeof raw !== "object") {
      return structuredClone(DEFAULT_SAVE);
    }
    const bestSeals = {};
    if (raw.bestSeals && typeof raw.bestSeals === "object") {
      for (const [k, v] of Object.entries(raw.bestSeals)) {
        const id = Number(k);
        if (Number.isFinite(id) && Number.isFinite(v)) {
          bestSeals[id] = Math.max(0, Math.min(3, Number(v)));
        }
      }
    }
    return {
      schemaVersion: 1,
      unlockedStage: Number.isFinite(raw.unlockedStage) ? Math.max(1, Math.min(3, Number(raw.unlockedStage))) : 1,
      bestSeals,
      bestScore: Number.isFinite(raw.bestScore) ? Math.max(0, Number(raw.bestScore)) : 0,
      seenTopics: Array.isArray(raw.seenTopics) ? raw.seenTopics : [],
      tutorialCompleted: Boolean(raw.tutorialCompleted)
    };
  }
  async function persistCampaignSave(data) {
    await saveState(SAVE_KEY, data);
  }

  // src/ui/HudController.ts
  var TUTORIAL_STEPS = {
    1: {
      tag: "Interactive Tutorial \u2022 Step 1/4",
      text: "Raise the Barrel Elevation Angle to between 32\xB0 and 48\xB0 using the slider, +/- buttons, or dragging on the cannon."
    },
    2: {
      tag: "Interactive Tutorial \u2022 Step 2/4",
      text: "Set Corned Powder Charge to 60%\u201380%. Watch the dotted blueprint arc reach toward the timber palisade!"
    },
    3: {
      tag: "Interactive Tutorial \u2022 Step 3/4",
      text: "Press FIRE (or Spacebar) to launch a cast-iron cannonball. Avoid weak shots that fall short into the mud!"
    },
    4: {
      tag: "Interactive Tutorial \u2022 Step 4/4",
      text: "Observe the impact! Breach all 3 ramparts to 100% before your Siege Tempo or shot supply runs out."
    }
  };
  var HudController = class {
    scene;
    saveData;
    selectedStageId = 1;
    toastTimeout = null;
    eduQueue = [];
    isEduOpen = false;
    isManualMode = false;
    // Ox-Team logistics draft state
    logLoad = { shots: 11, powderKegs: 9, gabions: 2 };
    logStage = STAGES[1];
    // Hardware gamepad polling
    gamepadRafId = null;
    prevGamepadFire = false;
    // DOM elements
    titleOverlay = document.getElementById("title-overlay");
    titleStageList = document.getElementById("title-stage-list");
    btnStartGame = document.getElementById("btn-start-game");
    titleControlHint = document.getElementById("title-control-hint");
    uiLayer = document.getElementById("ui-layer");
    hudStageName = document.getElementById("hud-stage-name");
    meterBreach = document.getElementById("meter-breach");
    valBreach = document.getElementById("val-breach");
    meterTempo = document.getElementById("meter-tempo");
    valTempo = document.getElementById("val-tempo");
    meterHp = document.getElementById("meter-hp");
    valHp = document.getElementById("val-hp");
    valAmmo = document.getElementById("val-ammo");
    valWind = document.getElementById("val-wind");
    tutorialBanner = document.getElementById("tutorial-banner");
    tutStepTag = document.getElementById("tut-step-tag");
    tutStepText = document.getElementById("tut-step-text");
    statusBanner = document.getElementById("status-banner");
    sliderAngle = document.getElementById("slider-angle");
    valAngle = document.getElementById("val-angle");
    sliderPowder = document.getElementById("slider-powder");
    valPowder = document.getElementById("val-powder");
    btnFire = document.getElementById("btn-fire");
    btnGabion = document.getElementById("btn-gabion");
    subGabion = document.getElementById("sub-gabion");
    btnReposition = document.getElementById("btn-reposition");
    subReposition = document.getElementById("sub-reposition");
    btnSmoke = document.getElementById("btn-smoke");
    subSmoke = document.getElementById("sub-smoke");
    btnMute = document.getElementById("btn-mute");
    // Logistics modal
    logisticsModal = document.getElementById("logistics-modal");
    logShotVal = document.getElementById("log-shot-val");
    logPowderVal = document.getElementById("log-powder-val");
    logGabionVal = document.getElementById("log-gabion-val");
    logWeightVal = document.getElementById("log-weight-val");
    logTractionVal = document.getElementById("log-traction-val");
    logTempoVal = document.getElementById("log-tempo-val");
    // Edu / Manual modal
    eduModal = document.getElementById("edu-modal");
    eduKicker = document.getElementById("edu-kicker");
    manualTabs = document.getElementById("manual-tabs");
    eduTitle = document.getElementById("edu-title");
    eduBody = document.getElementById("edu-body");
    eduRealworld = document.getElementById("edu-realworld");
    // Result modal
    resultModal = document.getElementById("result-modal");
    resKicker = document.getElementById("res-kicker");
    resTitle = document.getElementById("res-title");
    resSeals = document.getElementById("res-seals");
    resDesc = document.getElementById("res-desc");
    resTempo = document.getElementById("res-tempo");
    resShots = document.getElementById("res-shots");
    resScore = document.getElementById("res-score");
    resDebrief = document.getElementById("res-debrief");
    btnResNext = document.getElementById("btn-res-next");
    constructor(scene, saveData) {
      this.scene = scene;
      this.saveData = saveData;
      this.selectedStageId = 1;
      this.adaptControlHints();
      this.renderStagePills();
      this.bindDomEvents();
      this.bindSceneEvents();
      this.bindKeyboardAndGamepad();
      this.updateMuteButton();
    }
    onSceneReady() {
      this.btnStartGame.disabled = false;
      this.btnStartGame.textContent = "Begin Siege";
    }
    adaptControlHints() {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (isTouch) {
        this.titleControlHint.textContent = "Tap sliders or drag on the bombard to aim. Tap FIRE to launch.";
      } else {
        this.titleControlHint.textContent = "Use sliders, drag on the bombard, or W/S (angle), A/D (powder), SPACE (fire).";
      }
    }
    renderStagePills() {
      this.titleStageList.innerHTML = "";
      for (const st of STAGES) {
        const btn = document.createElement("button");
        btn.className = `stage-pill${st.id === this.selectedStageId ? " selected" : ""}`;
        const seals = this.saveData.bestSeals[st.id] ?? 0;
        const sealStr = seals > 0 ? "\u2605".repeat(seals) + "\u2606".repeat(3 - seals) : "Unbreached";
        btn.innerHTML = `
        <span class="stage-pill-num">STAGE ${st.id}</span>
        <span class="stage-pill-name">${st.shortName}</span>
        <span class="stage-pill-seals">${sealStr}</span>
      `;
        btn.addEventListener("click", () => {
          siegeAudio.unlockAndStartBgm();
          siegeAudio.playSfx("ui_click");
          this.selectedStageId = st.id;
          this.renderStagePills();
        });
        this.titleStageList.appendChild(btn);
      }
    }
    bindDomEvents() {
      this.btnStartGame.addEventListener("click", () => {
        siegeAudio.unlockAndStartBgm();
        siegeAudio.playSfx("ui_click");
        this.launchStage(this.selectedStageId);
      });
      this.sliderAngle.addEventListener("input", () => {
        this.scene.setAngle(Number(this.sliderAngle.value));
      });
      document.getElementById("btn-angle-minus").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click", { volume: 0.45 });
        this.scene.setAngle(Number(this.sliderAngle.value) - 2);
      });
      document.getElementById("btn-angle-plus").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click", { volume: 0.45 });
        this.scene.setAngle(Number(this.sliderAngle.value) + 2);
      });
      this.sliderPowder.addEventListener("input", () => {
        this.scene.setPowder(Number(this.sliderPowder.value));
      });
      document.getElementById("btn-powder-minus").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click", { volume: 0.45 });
        this.scene.setPowder(Number(this.sliderPowder.value) - 3);
      });
      document.getElementById("btn-powder-plus").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click", { volume: 0.45 });
        this.scene.setPowder(Number(this.sliderPowder.value) + 3);
      });
      this.btnFire.addEventListener("click", () => {
        siegeAudio.unlockAndStartBgm();
        this.scene.fireBombard();
      });
      this.btnGabion.addEventListener("click", () => {
        this.scene.deployGabion();
      });
      this.btnReposition.addEventListener("click", () => {
        this.scene.repositionBattery();
      });
      this.btnSmoke.addEventListener("click", () => {
        this.scene.deploySmokeScreen();
      });
      document.getElementById("btn-manual").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click");
        this.openFieldManual("trajectory");
      });
      this.btnMute.addEventListener("click", () => {
        siegeAudio.toggleMute();
        this.updateMuteButton();
      });
      document.getElementById("btn-menu").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click");
        this.showTitle();
      });
      document.getElementById("btn-skip-tut").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click");
        this.saveData.tutorialCompleted = true;
        void persistCampaignSave(this.saveData);
        this.scene.skipTutorial();
      });
      document.getElementById("log-shot-minus").addEventListener("click", () => this.adjustLog("shots", -1, 6, 15));
      document.getElementById("log-shot-plus").addEventListener("click", () => this.adjustLog("shots", 1, 6, 15));
      document.getElementById("log-powder-minus").addEventListener("click", () => this.adjustLog("powderKegs", -1, 4, 15));
      document.getElementById("log-powder-plus").addEventListener("click", () => this.adjustLog("powderKegs", 1, 4, 15));
      document.getElementById("log-gabion-minus").addEventListener("click", () => this.adjustLog("gabions", -1, 0, 4));
      document.getElementById("log-gabion-plus").addEventListener("click", () => this.adjustLog("gabions", 1, 0, 4));
      document.getElementById("btn-launch-march").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click");
        this.logisticsModal.classList.add("hidden");
        this.uiLayer.classList.remove("hidden");
        this.scene.setModalPaused(false);
        this.scene.beginOxMarch(this.logLoad);
      });
      document.getElementById("btn-edu-close").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click");
        this.closeEduModal();
      });
      document.getElementById("btn-res-retry").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click");
        this.resultModal.classList.add("hidden");
        this.launchStage(this.selectedStageId);
      });
      document.getElementById("btn-res-menu").addEventListener("click", () => {
        siegeAudio.playSfx("ui_click");
        this.resultModal.classList.add("hidden");
        this.showTitle();
      });
      this.btnResNext.addEventListener("click", () => {
        siegeAudio.playSfx("ui_click");
        this.resultModal.classList.add("hidden");
        const nextId = Math.min(3, this.selectedStageId + 1);
        this.selectedStageId = nextId;
        this.launchStage(nextId);
      });
    }
    adjustLog(field, delta, min, max) {
      siegeAudio.playSfx("ui_click", { volume: 0.45 });
      this.logLoad[field] = Math.max(min, Math.min(max, this.logLoad[field] + delta));
      this.renderLogisticsSummary();
    }
    renderLogisticsSummary() {
      this.logShotVal.textContent = String(this.logLoad.shots);
      this.logPowderVal.textContent = String(this.logLoad.powderKegs);
      this.logGabionVal.textContent = String(this.logLoad.gabions);
      const totalWeight = this.logLoad.shots * 45 + this.logLoad.powderKegs * 22 + this.logLoad.gabions * 60;
      const mudPenalty = Math.max(0, (totalWeight - 520) / 100) * (3.5 * this.logStage.mudDepth);
      const marchTimeCost = Math.round(4 + mudPenalty);
      this.logWeightVal.textContent = `${totalWeight} kg`;
      this.logTempoVal.textContent = `-${marchTimeCost}s march`;
      if (totalWeight <= 640) {
        this.logTractionVal.textContent = "Swift";
        this.logTractionVal.style.color = "#4d623b";
      } else if (totalWeight <= 820) {
        this.logTractionVal.textContent = "Balanced";
        this.logTractionVal.style.color = "#b5762e";
      } else {
        this.logTractionVal.textContent = "Bogged Down";
        this.logTractionVal.style.color = "#992e25";
      }
    }
    launchStage(stageId) {
      this.selectedStageId = stageId;
      this.titleOverlay.classList.add("hidden");
      this.resultModal.classList.add("hidden");
      this.uiLayer.classList.remove("hidden");
      this.scene.setModalPaused(false);
      this.scene.startStage(stageId, !this.saveData.tutorialCompleted);
    }
    showTitle() {
      this.logisticsModal.classList.add("hidden");
      this.eduModal.classList.add("hidden");
      this.resultModal.classList.add("hidden");
      this.uiLayer.classList.add("hidden");
      this.titleOverlay.classList.remove("hidden");
      this.scene.returnToTitle();
      this.renderStagePills();
    }
    bindSceneEvents() {
      this.scene.eventsBus.on("scene-ready", () => this.onSceneReady());
      this.scene.eventsBus.on("hud-update", (snap) => this.renderHud(snap));
      this.scene.eventsBus.on("status-toast", (msg) => this.showToast(msg));
      this.scene.eventsBus.on("open-logistics", (stage) => {
        this.logStage = stage;
        this.logLoad = {
          shots: stage.defaultShots,
          powderKegs: stage.defaultPowderKegs,
          gabions: stage.defaultGabions
        };
        this.renderLogisticsSummary();
        this.uiLayer.classList.add("hidden");
        this.logisticsModal.classList.remove("hidden");
        this.scene.setModalPaused(true);
        this.queueEduIfNew("mud_logistics");
      });
      this.scene.eventsBus.on("stage-playing", (payload) => {
        this.uiLayer.classList.remove("hidden");
        this.updateTutorialBanner(payload.tutorialStep);
        if (payload.stage.id === 2) {
          this.queueEduIfNew("gabions");
          this.queueEduIfNew("reposition");
        } else if (payload.stage.id === 3) {
          this.queueEduIfNew("smoke");
        }
      });
      this.scene.eventsBus.on("tutorial-step", (step) => {
        this.updateTutorialBanner(step);
      });
      this.scene.eventsBus.on("tutorial-completed", () => {
        this.saveData.tutorialCompleted = true;
        void persistCampaignSave(this.saveData);
        this.updateTutorialBanner(0);
        this.queueEduIfNew("corning");
        this.showToast("Tutorial complete! Keep firing to breach all fortifications.");
      });
      this.scene.eventsBus.on(
        "stage-victory",
        (data) => {
          const prevSeals = this.saveData.bestSeals[data.stage.id] ?? 0;
          this.saveData.bestSeals[data.stage.id] = Math.max(prevSeals, data.seals);
          this.saveData.unlockedStage = Math.max(this.saveData.unlockedStage, Math.min(3, data.stage.id + 1));
          this.saveData.bestScore = Math.max(this.saveData.bestScore, data.score);
          void persistCampaignSave(this.saveData);
          this.resKicker.textContent = `Victory \u2022 ${data.stage.name}`;
          this.resTitle.textContent = "Fortification Breached!";
          this.resSeals.textContent = "\u2605".repeat(data.seals) + "\u2606".repeat(3 - data.seals);
          this.resDesc.textContent = data.stage.id < 3 ? "Your bombard battery shattered the ramparts while preserving siege tempo. Advance the artillery train!" : "Master of Artillery! You have breached all three fortifications and completed the 1453 siege campaign!";
          this.resTempo.textContent = `${data.tempoRemaining}s`;
          this.resShots.textContent = String(data.shotsFired);
          this.resScore.textContent = String(data.score);
          this.resDebrief.textContent = data.stage.debrief;
          this.btnResNext.classList.toggle("hidden", data.stage.id >= 3);
          this.uiLayer.classList.add("hidden");
          this.resultModal.classList.remove("hidden");
        }
      );
      this.scene.eventsBus.on(
        "stage-defeat",
        (data) => {
          this.resKicker.textContent = `Siege Halted \u2022 ${data.stage.name}`;
          this.resTitle.textContent = "Assault Stalled";
          this.resSeals.textContent = "\u2606\u2606\u2606";
          this.resDesc.textContent = data.reason;
          this.resTempo.textContent = `${data.tempoRemaining}s`;
          this.resShots.textContent = String(data.shotsFired);
          this.resScore.textContent = String(data.score);
          this.resDebrief.textContent = "Tip: Watch the dotted trajectory arc and wind arrow. Keep shots out of the mud, and deploy gabions or reposition before enemy fire lands!";
          this.btnResNext.classList.add("hidden");
          this.uiLayer.classList.add("hidden");
          this.resultModal.classList.remove("hidden");
        }
      );
    }
    queueEduIfNew(id) {
      if (this.saveData.seenTopics.includes(id)) return;
      this.saveData.seenTopics.push(id);
      void persistCampaignSave(this.saveData);
      this.eduQueue.push(id);
      if (!this.isEduOpen && this.logisticsModal.classList.contains("hidden")) {
        this.popNextEdu();
      }
    }
    popNextEdu() {
      const next = this.eduQueue.shift();
      if (!next) return;
      this.isManualMode = false;
      this.isEduOpen = true;
      this.manualTabs.classList.add("hidden");
      this.eduKicker.textContent = "Master's Field Manual \u2022 New Concept";
      this.renderEduTopic(next);
      this.uiLayer.classList.add("hidden");
      this.eduModal.classList.remove("hidden");
      this.scene.setModalPaused(true);
    }
    openFieldManual(initialTopic) {
      this.isManualMode = true;
      this.isEduOpen = true;
      this.eduKicker.textContent = "Master's Field Manual \u2022 Reference Guide";
      this.manualTabs.classList.remove("hidden");
      this.manualTabs.innerHTML = "";
      for (const tid of EDU_TOPIC_ORDER) {
        const t = EDU_TOPICS[tid];
        const tab = document.createElement("button");
        tab.className = `manual-tab${tid === initialTopic ? " active" : ""}`;
        tab.textContent = t.shortLabel;
        tab.addEventListener("click", () => {
          siegeAudio.playSfx("ui_click", { volume: 0.45 });
          this.manualTabs.querySelectorAll(".manual-tab").forEach((el) => el.classList.remove("active"));
          tab.classList.add("active");
          this.renderEduTopic(tid);
        });
        this.manualTabs.appendChild(tab);
      }
      this.renderEduTopic(initialTopic);
      this.uiLayer.classList.add("hidden");
      this.eduModal.classList.remove("hidden");
      this.scene.setModalPaused(true);
    }
    renderEduTopic(id) {
      const t = EDU_TOPICS[id];
      this.eduTitle.textContent = t.title;
      this.eduBody.textContent = t.body;
      this.eduRealworld.textContent = t.realWorld;
    }
    closeEduModal() {
      this.eduModal.classList.add("hidden");
      this.isEduOpen = false;
      if (!this.isManualMode && this.eduQueue.length > 0 && this.logisticsModal.classList.contains("hidden")) {
        this.popNextEdu();
      } else if (this.logisticsModal.classList.contains("hidden")) {
        this.uiLayer.classList.remove("hidden");
        this.scene.setModalPaused(false);
      }
    }
    updateTutorialBanner(step) {
      const info = TUTORIAL_STEPS[step];
      if (!info) {
        this.tutorialBanner.classList.add("hidden");
        return;
      }
      this.tutStepTag.textContent = info.tag;
      this.tutStepText.textContent = info.text;
      this.tutorialBanner.classList.remove("hidden");
    }
    showToast(msg) {
      this.statusBanner.textContent = msg;
      this.statusBanner.classList.remove("hidden");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.statusBanner.classList.add("hidden");
      }, 3400);
    }
    renderHud(s) {
      this.hudStageName.textContent = getStageById(s.stageId).shortName;
      this.meterBreach.style.width = `${s.breachPct}%`;
      this.valBreach.textContent = `${s.breachPct}%`;
      const tempoPct = Math.max(0, Math.min(100, s.tempoRemaining / s.tempoMax * 100));
      this.meterTempo.style.width = `${tempoPct}%`;
      this.valTempo.textContent = `${Math.ceil(s.tempoRemaining)}s`;
      const hpPct = Math.max(0, Math.min(100, s.batteryHp / s.batteryMaxHp * 100));
      this.meterHp.style.width = `${hpPct}%`;
      this.valHp.textContent = `${Math.round(hpPct)}%`;
      this.valAmmo.textContent = String(s.ammo);
      this.valWind.textContent = s.windAcc < 0 ? `\u2190${Math.abs(s.windAcc)}` : `\u2192${s.windAcc}`;
      this.sliderAngle.value = String(s.angleDeg);
      this.valAngle.textContent = `${s.angleDeg}\xB0`;
      this.sliderPowder.value = String(s.powderPct);
      this.valPowder.textContent = `${s.powderPct}%`;
      const canAct = s.screen === "playing" && !this.isEduOpen;
      this.btnFire.disabled = !canAct || s.isFiring || s.ammo <= 0;
      this.btnGabion.disabled = !canAct || !s.unlocksGabions || s.gabions <= 0;
      this.subGabion.textContent = s.unlocksGabions ? `x${s.gabions}` : "Stage 2";
      this.btnReposition.disabled = !canAct || !s.unlocksReposition || s.repositionCooldown > 0;
      this.subReposition.textContent = !s.unlocksReposition ? "Stage 2" : s.repositionCooldown > 0 ? `${Math.ceil(s.repositionCooldown)}s` : "Ready";
      this.btnSmoke.disabled = !canAct || !s.unlocksSmoke || s.smokeCharges <= 0;
      this.subSmoke.textContent = !s.unlocksSmoke ? "Stage 3" : s.smokeActiveTurns > 0 ? `Active (${s.smokeActiveTurns})` : `x${s.smokeCharges}`;
      if (s.screen === "playing" && this.eduQueue.length > 0 && !this.isEduOpen && this.logisticsModal.classList.contains("hidden")) {
        this.popNextEdu();
      }
    }
    updateMuteButton() {
      this.btnMute.textContent = siegeAudio.isMuted() ? "Muted" : "SFX";
    }
    bindKeyboardAndGamepad() {
      window.addEventListener("keydown", (e) => {
        if (this.isEduOpen && (e.key === "Enter" || e.key === "Escape")) {
          this.closeEduModal();
          return;
        }
        const snap = this.scene.getHudSnapshot();
        if (snap.screen !== "playing" || this.isEduOpen) return;
        if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
          e.preventDefault();
          this.scene.setAngle(snap.angleDeg + 1);
        } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
          e.preventDefault();
          this.scene.setAngle(snap.angleDeg - 1);
        } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          e.preventDefault();
          this.scene.setPowder(snap.powderPct + 2);
        } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          e.preventDefault();
          this.scene.setPowder(snap.powderPct - 2);
        } else if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          siegeAudio.unlockAndStartBgm();
          this.scene.fireBombard();
        } else if (e.key === "g" || e.key === "G") {
          this.scene.deployGabion();
        } else if (e.key === "r" || e.key === "R") {
          this.scene.repositionBattery();
        } else if (e.key === "q" || e.key === "Q") {
          this.scene.deploySmokeScreen();
        } else if (e.key === "m" || e.key === "M") {
          siegeAudio.toggleMute();
          this.updateMuteButton();
        }
      });
      const pollGamepad = () => {
        const pads = navigator.getGamepads?.();
        const pad = pads?.[0];
        if (pad) {
          const snap = this.scene.getHudSnapshot();
          if (snap.screen === "playing" && !this.isEduOpen) {
            const ly = pad.axes[1] ?? 0;
            const lx = pad.axes[0] ?? 0;
            if (Math.abs(ly) > 0.35) {
              this.scene.setAngle(snap.angleDeg - Math.sign(ly) * 0.6);
            }
            if (Math.abs(lx) > 0.35) {
              this.scene.setPowder(snap.powderPct + Math.sign(lx) * 0.8);
            }
            const firePressed = Boolean(pad.buttons[0]?.pressed || pad.buttons[7]?.pressed);
            if (firePressed && !this.prevGamepadFire) {
              siegeAudio.unlockAndStartBgm();
              this.scene.fireBombard();
            }
            this.prevGamepadFire = firePressed;
          }
        }
        this.gamepadRafId = window.requestAnimationFrame(pollGamepad);
      };
      this.gamepadRafId = window.requestAnimationFrame(pollGamepad);
    }
    dispose() {
      if (this.gamepadRafId !== null) {
        window.cancelAnimationFrame(this.gamepadRafId);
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
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const [saveData] = await Promise.all([loadCampaignSave(), siegeAudio.preload()]);
    const battlefieldScene = new BattlefieldScene();
    const hud = new HudController(battlefieldScene, saveData);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#e5d5b5",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: "100%",
        height: "100%"
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        roundPixels: false
      },
      callbacks: {
        postBoot: (bootedGame) => {
          enableTileSpriteHardwareRepeat(bootedGame);
          const canvas = bootedGame.canvas;
          if (canvas) {
            canvas.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
            });
          }
        }
      },
      scene: [battlefieldScene]
    });
    window.game = {
      get state() {
        const snap = battlefieldScene.getHudSnapshot();
        return {
          screen: snap.screen,
          score: snap.score,
          lives: Math.ceil(snap.batteryHp / 34),
          stageId: snap.stageId,
          breachPct: snap.breachPct,
          tempoRemaining: Math.round(snap.tempoRemaining),
          ammo: snap.ammo,
          angleDeg: snap.angleDeg,
          powderPct: snap.powderPct,
          player: battlefieldScene.getBombardWorldPos()
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          battlefieldScene.stepSimulation(dt);
        }
      },
      pause() {
        battlefieldScene.setModalPaused(true);
      },
      resume() {
        battlefieldScene.setModalPaused(false);
      },
      startStage(stageId) {
        hud.launchStage(stageId);
      },
      fire() {
        battlefieldScene.fireBombard();
      }
    };
    void game;
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLW01Y0V4Ri9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL0JhdHRsZWZpZWxkU2NlbmUudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZGF0YS9zdGFnZXMudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvZGF0YS9lZHVjYXRpb24udHMiLCAiLi4vc3JjL3N0b3JhZ2UudHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEJhdHRsZWZpZWxkU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9CYXR0bGVmaWVsZFNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgc2llZ2VBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgbG9hZENhbXBhaWduU2F2ZSB9IGZyb20gJy4vc3RvcmFnZSc7XG5cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIHVua25vd24gYXMgeyByZW5kZXJOb2Rlcz86IHsgZ2V0Tm9kZT86IChuYW1lOiBzdHJpbmcpID0+IGFueSB9IH0pXG4gICAgPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKHRoaXM6IGFueSwgY3R4OiBhbnksIGdvOiBhbnksIGVsOiBhbnkpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCBldmVuIGlmIGZvbnQgcmVhZHkgcmVqZWN0c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IFtzYXZlRGF0YV0gPSBhd2FpdCBQcm9taXNlLmFsbChbbG9hZENhbXBhaWduU2F2ZSgpLCBzaWVnZUF1ZGlvLnByZWxvYWQoKV0pO1xuXG4gIGNvbnN0IGJhdHRsZWZpZWxkU2NlbmUgPSBuZXcgQmF0dGxlZmllbGRTY2VuZSgpO1xuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihiYXR0bGVmaWVsZFNjZW5lLCBzYXZlRGF0YSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZTVkNWI1JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiAnMTAwJScsXG4gICAgICBoZWlnaHQ6ICcxMDAlJyxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgICAgcm91bmRQaXhlbHM6IGZhbHNlLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogKGJvb3RlZEdhbWU6IFBoYXNlci5HYW1lKSA9PiB7XG4gICAgICAgIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChib290ZWRHYW1lKTtcbiAgICAgICAgY29uc3QgY2FudmFzID0gYm9vdGVkR2FtZS5jYW52YXM7XG4gICAgICAgIGlmIChjYW52YXMpIHtcbiAgICAgICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgfSxcbiAgICBzY2VuZTogW2JhdHRsZWZpZWxkU2NlbmVdLFxuICB9KTtcblxuICAvLyBFeHBvc2UgdHlwZWQgd2luZG93LmdhbWUgaGFuZGxlIGZvciBkZXRlcm1pbmlzdGljIGluc3BlY3Rpb24gYW5kIHBsYXl0ZXN0aW5nXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHNuYXAgPSBiYXR0bGVmaWVsZFNjZW5lLmdldEh1ZFNuYXBzaG90KCk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IHNuYXAuc2NyZWVuLFxuICAgICAgICBzY29yZTogc25hcC5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGguY2VpbChzbmFwLmJhdHRlcnlIcCAvIDM0KSxcbiAgICAgICAgc3RhZ2VJZDogc25hcC5zdGFnZUlkLFxuICAgICAgICBicmVhY2hQY3Q6IHNuYXAuYnJlYWNoUGN0LFxuICAgICAgICB0ZW1wb1JlbWFpbmluZzogTWF0aC5yb3VuZChzbmFwLnRlbXBvUmVtYWluaW5nKSxcbiAgICAgICAgYW1tbzogc25hcC5hbW1vLFxuICAgICAgICBhbmdsZURlZzogc25hcC5hbmdsZURlZyxcbiAgICAgICAgcG93ZGVyUGN0OiBzbmFwLnBvd2RlclBjdCxcbiAgICAgICAgcGxheWVyOiBiYXR0bGVmaWVsZFNjZW5lLmdldEJvbWJhcmRXb3JsZFBvcygpLFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIGJhdHRsZWZpZWxkU2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBiYXR0bGVmaWVsZFNjZW5lLnNldE1vZGFsUGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgYmF0dGxlZmllbGRTY2VuZS5zZXRNb2RhbFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBzdGFydFN0YWdlKHN0YWdlSWQ6IG51bWJlcikge1xuICAgICAgaHVkLmxhdW5jaFN0YWdlKHN0YWdlSWQpO1xuICAgIH0sXG4gICAgZmlyZSgpIHtcbiAgICAgIGJhdHRsZWZpZWxkU2NlbmUuZmlyZUJvbWJhcmQoKTtcbiAgICB9LFxuICB9O1xuXG4gIHZvaWQgZ2FtZTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIEVkdVRvcGljSWQsXG4gIEZvcnRTZWdtZW50Q29uZmlnLFxuICBIdWRTbmFwc2hvdCxcbiAgTG9naXN0aWNzTG9hZCxcbiAgU2NyZWVuU3RhdGUsXG4gIFN0YWdlQ29uZmlnLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBnZXRTdGFnZUJ5SWQgfSBmcm9tICcuLi9kYXRhL3N0YWdlcyc7XG5pbXBvcnQgeyBzaWVnZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuXG5leHBvcnQgY29uc3QgV09STERfVyA9IDE2MDA7XG5leHBvcnQgY29uc3QgV09STERfSCA9IDcyMDtcbmV4cG9ydCBjb25zdCBHUk9VTkRfWSA9IDU2MjtcbmNvbnN0IEdSQVZJVFkgPSA0MjA7XG5jb25zdCBCT01CQVJEX1NMT1RTID0gWzE2NSwgMjQwLCAzMjBdO1xuXG5pbnRlcmZhY2UgRm9ydFNlZ21lbnRSdW50aW1lIHtcbiAgY2ZnOiBGb3J0U2VnbWVudENvbmZpZztcbiAgaHA6IG51bWJlcjtcbiAgbWF4SHA6IG51bWJlcjtcbiAgYnJlYWNoZWQ6IGJvb2xlYW47XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgaHBCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgaHBGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBsYWJlbFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBoaXRXaWR0aDogbnVtYmVyO1xuICBoaXRIZWlnaHQ6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEFjdGl2ZVByb2plY3RpbGUge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGlzRW5lbXk6IGJvb2xlYW47XG4gIHBvd2VyRmFjdG9yOiBudW1iZXI7XG4gIHRyYWlsUHRzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXTtcbiAgYWdlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBEZXBsb3llZEdhYmlvbiB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBocDogbnVtYmVyO1xuICBtYXhIcDogbnVtYmVyO1xuICB4OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBGbG9hdGluZ1BhcnRpY2xlIHtcbiAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjIHwgUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgZ3Jhdml0eTogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgcm90U3BlZWQ6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEJhdHRsZWZpZWxkU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwdWJsaWMgZXZlbnRzQnVzID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuXG4gIC8vIEdhbWUgc3RhdGVcbiAgcHJpdmF0ZSBzY3JlZW5TdGF0ZTogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwcml2YXRlIHN0YWdlOiBTdGFnZUNvbmZpZyA9IGdldFN0YWdlQnlJZCgxKTtcbiAgcHJpdmF0ZSBhbmdsZURlZyA9IDM4O1xuICBwcml2YXRlIHBvd2RlclBjdCA9IDY4O1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSBhbW1vID0gMTI7XG4gIHByaXZhdGUgcG93ZGVyS2VncyA9IDEwO1xuICBwcml2YXRlIGdhYmlvbnNTdG9jayA9IDA7XG4gIHByaXZhdGUgc21va2VDaGFyZ2VzID0gMDtcbiAgcHJpdmF0ZSBzbW9rZUFjdGl2ZVR1cm5zID0gMDtcbiAgcHJpdmF0ZSByZXBvc2l0aW9uQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIHRlbXBvUmVtYWluaW5nID0gMTIwO1xuICBwcml2YXRlIHRlbXBvTWF4ID0gMTIwO1xuICBwcml2YXRlIGJhdHRlcnlIcCA9IDEwMDtcbiAgcHJpdmF0ZSBiYXR0ZXJ5TWF4SHAgPSAxMDA7XG4gIHByaXZhdGUgc2hvdHNGaXJlZCA9IDA7XG4gIHByaXZhdGUgbXVkU2hvcnRzID0gMDtcbiAgcHJpdmF0ZSBib21iYXJkU2xvdEluZGV4ID0gMTtcbiAgcHJpdmF0ZSBib21iYXJkWCA9IEJPTUJBUkRfU0xPVFNbMV07XG4gIHByaXZhdGUgdGFyZ2V0Qm9tYmFyZFggPSBCT01CQVJEX1NMT1RTWzFdO1xuICBwcml2YXRlIHR1dG9yaWFsU3RlcCA9IDA7XG4gIHByaXZhdGUgcGF1c2VkQnlNb2RhbCA9IGZhbHNlO1xuXG4gIC8vIEVuZW15IGNvdW50ZXItYmF0dGVyeVxuICBwcml2YXRlIGVuZW15Q291bnRkb3duID0gMDtcbiAgcHJpdmF0ZSBlbmVteVRhcmdldFggPSBCT01CQVJEX1NMT1RTWzFdO1xuXG4gIC8vIE94LXdhZ29uIG1hcmNoIHN0YXRlXG4gIHByaXZhdGUgbWFyY2hQcm9ncmVzcyA9IDA7XG4gIHByaXZhdGUgbWFyY2hTcGVlZCA9IDEyMDtcbiAgcHJpdmF0ZSBtYXJjaENyZWFrVGltZXIgPSAwO1xuXG4gIC8vIERpc3BsYXkgb2JqZWN0c1xuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZ3JvdW5kVGlsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIGJsdWVwcmludEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0cmFpbEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzbW9rZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjYXJyaWFnZVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBiYXJyZWxTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgb3hXYWdvblNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBtdWREZWNhbHM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gIHByaXZhdGUgc2VnbWVudHM6IEZvcnRTZWdtZW50UnVudGltZVtdID0gW107XG4gIHByaXZhdGUgZGVwbG95ZWRHYWJpb25zOiBEZXBsb3llZEdhYmlvbltdID0gW107XG4gIHByaXZhdGUgcHJvamVjdGlsZXM6IEFjdGl2ZVByb2plY3RpbGVbXSA9IFtdO1xuICBwcml2YXRlIHBhcnRpY2xlczogRmxvYXRpbmdQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgbXVkWm9uZUxhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgd2luZEJhbm5lclRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICAvLyBEcmFnLXRvLWFpbSBzdGF0ZVxuICBwcml2YXRlIGlzRHJhZ2dpbmdBaW0gPSBmYWxzZTtcbiAgcHJpdmF0ZSBiYXJyZWxSZWNvaWwgPSAwO1xuICBwcml2YXRlIGhpdFN0b3BUaW1lciA9IDA7XG4gIHByaXZhdGUgc21va2VXYXZlVGltZSA9IDA7XG4gIHByaXZhdGUgaHVkRW1pdEFjY3VtID0gMDtcbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0JhdHRsZWZpZWxkU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19wYXJjaG1lbnQnLCAnYXNzZXRzL2JhY2tncm91bmRzL3BhcmNobWVudF9iYXR0bGVmaWVsZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ211ZF9ncm91bmRfc3RyaXAnLCAnYXNzZXRzL2JhY2tncm91bmRzL211ZF9ncm91bmRfc3RyaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdib21iYXJkX2NhcnJpYWdlJywgJ2Fzc2V0cy9zcHJpdGVzL2JvbWJhcmRfY2FycmlhZ2UucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdib21iYXJkX2JhcnJlbCcsICdhc3NldHMvc3ByaXRlcy9ib21iYXJkX2JhcnJlbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ294X3dhZ29uJywgJ2Fzc2V0cy9zcHJpdGVzL294X3dhZ29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ2FiaW9uX2Jhc2tldCcsICdhc3NldHMvc3ByaXRlcy9nYWJpb25fYmFza2V0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2Fubm9uYmFsbCcsICdhc3NldHMvc3ByaXRlcy9jYW5ub25iYWxsLnBuZycpO1xuXG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdmb3J0X3RpbWJlcicsICdhc3NldHMvc3ByaXRlcy9mb3J0X3RpbWJlcl9zaGVldF80eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ2ZvcnRfc3RvbmUnLCAnYXNzZXRzL3Nwcml0ZXMvZm9ydF9zdG9uZV9zaGVldF80eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gUmVzZXQgcGVyLXJ1biBjb2xsZWN0aW9ucyBvbiBzY2VuZSByZXN0YXJ0XG4gICAgdGhpcy5zZWdtZW50cyA9IFtdO1xuICAgIHRoaXMuZGVwbG95ZWRHYWJpb25zID0gW107XG4gICAgdGhpcy5wcm9qZWN0aWxlcyA9IFtdO1xuICAgIHRoaXMucGFydGljbGVzID0gW107XG4gICAgdGhpcy5tdWREZWNhbHMgPSBbXTtcbiAgICB0aGlzLmlzRHJhZ2dpbmdBaW0gPSBmYWxzZTtcbiAgICB0aGlzLmJhcnJlbFJlY29pbCA9IDA7XG4gICAgdGhpcy5oaXRTdG9wVGltZXIgPSAwO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCBwYXJjaG1lbnQgdmlzdGEgKG92ZXJzaXplZCB2ZXJ0aWNhbGx5IHNvIDE2OjkgJiBwb3J0cmFpdCB2aWV3cG9ydHMgbmV2ZXIgc2hvdyBsZXR0ZXJib3ggYmFycylcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZShXT1JMRF9XIC8gMiwgV09STERfSCAvIDIgLSA0MCwgJ2JnX3BhcmNobWVudCcpO1xuICAgIHRoaXMuYmdJbWFnZS5zZXREaXNwbGF5U2l6ZShXT1JMRF9XICogMS4zNSwgV09STERfSCAqIDEuNzUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gU3VidGVycmFuZWFuIHNvaWwgZmlsbCBiZW5lYXRoIHRoZSBtdWRkeSBncm91bmQgc3RyaXAgZm9yIHRhbGwvcG9ydHJhaXQgdmlld3BvcnRzXG4gICAgdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoV09STERfVyAvIDIsIEdST1VORF9ZICsgNDYwLCBXT1JMRF9XICogMS42LCA3MjAsIDB4OGQ3NjU4LCAxKVxuICAgICAgLnNldERlcHRoKDUpO1xuXG4gICAgLy8gMi4gQmx1ZXByaW50IGRyYWZ0aW5nIGdyYXBoaWNzIGxheWVyICh0aWNrcywgbXVkIGhhdGNoaW5nLCBwcm90cmFjdG9yLCB0cmFqZWN0b3J5IHByZXZpZXcpXG4gICAgdGhpcy5ibHVlcHJpbnRHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEyKTtcbiAgICB0aGlzLnRyYWlsR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNik7XG4gICAgdGhpcy5zbW9rZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjIpO1xuXG4gICAgLy8gMy4gU2VhbWxlc3MgbXVkZHkgcm9hZCBncm91bmQgc3RyaXBcbiAgICB0aGlzLmdyb3VuZFRpbGUgPSB0aGlzLmFkZFxuICAgICAgLnRpbGVTcHJpdGUoV09STERfVyAvIDIsIEdST1VORF9ZICsgNjIsIFdPUkxEX1cgKiAxLjUsIDI1NiwgJ211ZF9ncm91bmRfc3RyaXAnKVxuICAgICAgLnNldFRpbGVTY2FsZSgwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCg2KTtcblxuICAgIC8vIDQuIEJsdWVwcmludCB3b3JsZCBhbm5vdGF0aW9uc1xuICAgIHRoaXMubXVkWm9uZUxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDY4NSwgR1JPVU5EX1kgKyAyOCwgJ01VRERZIEFQUFJPQUNIICBcdTIwMjIgIFVOREVSLUNIQVJHRUQgU0hPVCBCT0dTIERPV04nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnIzRhMzcyNicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ0LDIzNSwyMTYsMC43MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDE0KTtcblxuICAgIHRoaXMud2luZEJhbm5lclRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoNjg1LCAxMTgsICdIRUFEV0lORDogMTAga3QnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGNvbG9yOiAnIzNjMmIxZScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ0LDIzNSwyMTYsMC43NSknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDE0KTtcblxuICAgIC8vIDUuIE94LXRlYW0gc3VwcGx5IHdhZ29uXG4gICAgdGhpcy5veFdhZ29uU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSg5NSwgR1JPVU5EX1kgKyA0LCAnb3hfd2Fnb24nKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuOTQpXG4gICAgICAuc2V0U2NhbGUoMC4zOClcbiAgICAgIC5zZXREZXB0aCg4KTtcblxuICAgIC8vIDYuIENhc3QtaXJvbiBib21iYXJkIGNhcnJpYWdlICsgcm90YXRpbmcgYmFycmVsXG4gICAgdGhpcy5iYXJyZWxTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHRoaXMuYm9tYmFyZFggKyAxNiwgR1JPVU5EX1kgLSA1NiwgJ2JvbWJhcmRfYmFycmVsJylcbiAgICAgIC5zZXRPcmlnaW4oMC4zLCAwLjU1KVxuICAgICAgLnNldFNjYWxlKDAuMzQpXG4gICAgICAuc2V0RGVwdGgoMTApO1xuXG4gICAgdGhpcy5jYXJyaWFnZVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UodGhpcy5ib21iYXJkWCwgR1JPVU5EX1kgKyA2LCAnYm9tYmFyZF9jYXJyaWFnZScpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC45NClcbiAgICAgIC5zZXRTY2FsZSgwLjM2KVxuICAgICAgLnNldERlcHRoKDExKTtcblxuICAgIC8vIDcuIEJ1aWxkIGluaXRpYWwgcHJldmlldyBmb3J0aWZpY2F0aW9uIGZvciB0aGUgbGl2ZSB0aXRsZSBzY3JlZW5cbiAgICB0aGlzLmxvYWRTdGFnZVZpc3VhbHMoZ2V0U3RhZ2VCeUlkKDEpKTtcblxuICAgIC8vIDguIFJlc3BvbnNpdmUgY2FtZXJhIGZyYW1pbmdcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dCgpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9ICgpID0+IHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyA5LiBEaXJlY3QgZHJhZy10by1haW0gb24gY2FudmFzXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlblN0YXRlICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWRCeU1vZGFsKSByZXR1cm47XG4gICAgICBjb25zdCB3b3JsZFB0ID0gdGhpcy5jYW1lcmFzLm1haW4uZ2V0V29ybGRQb2ludChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBjb25zdCBkaXN0VG9HdW4gPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKFxuICAgICAgICB3b3JsZFB0LngsXG4gICAgICAgIHdvcmxkUHQueSxcbiAgICAgICAgdGhpcy5ib21iYXJkWCArIDIwLFxuICAgICAgICBHUk9VTkRfWSAtIDU2XG4gICAgICApO1xuICAgICAgaWYgKGRpc3RUb0d1biA8IDM2MCkge1xuICAgICAgICB0aGlzLmlzRHJhZ2dpbmdBaW0gPSB0cnVlO1xuICAgICAgICB0aGlzLmFwcGx5QWltRnJvbVdvcmxkUG9pbnQod29ybGRQdC54LCB3b3JsZFB0LnkpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nQWltIHx8ICFwb2ludGVyLmlzRG93biB8fCB0aGlzLnNjcmVlblN0YXRlICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGNvbnN0IHdvcmxkUHQgPSB0aGlzLmNhbWVyYXMubWFpbi5nZXRXb3JsZFBvaW50KHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgIHRoaXMuYXBwbHlBaW1Gcm9tV29ybGRQb2ludCh3b3JsZFB0LngsIHdvcmxkUHQueSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmdBaW0gPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIC8vIE5vdGlmeSBib290c3RyYXBwZXIgdGhhdCBzY2VuZSBpcyBsaXZlXG4gICAgdGhpcy5ldmVudHNCdXMuZW1pdCgnc2NlbmUtcmVhZHknKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlBaW1Gcm9tV29ybGRQb2ludCh3eDogbnVtYmVyLCB3eTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcGl2b3RYID0gdGhpcy5ib21iYXJkWCArIDE2O1xuICAgIGNvbnN0IHBpdm90WSA9IEdST1VORF9ZIC0gNTY7XG4gICAgY29uc3QgZHggPSBNYXRoLm1heCgyMCwgd3ggLSBwaXZvdFgpO1xuICAgIGNvbnN0IGR5ID0gTWF0aC5tYXgoMTAsIHBpdm90WSAtIHd5KTtcbiAgICBjb25zdCByYWQgPSBNYXRoLmF0YW4yKGR5LCBkeCk7XG4gICAgY29uc3QgZGVnID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5yb3VuZChQaGFzZXIuTWF0aC5SYWRUb0RlZyhyYWQpKSwgMTAsIDcwKTtcbiAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihwaXZvdFgsIHBpdm90WSwgd3gsIHd5KTtcbiAgICBjb25zdCBwb3dlciA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgucm91bmQoKChkaXN0IC0gNjApIC8gMzAwKSAqIDgwICsgMjApLCAyMCwgMTAwKTtcbiAgICB0aGlzLnNldEFuZ2xlKGRlZyk7XG4gICAgdGhpcy5zZXRQb3dkZXIocG93ZXIpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUNhbWVyYUxheW91dCgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gRml0IGZ1bGwgd2lkdGggb2YgYmF0dGxlZmllbGQgKHdpdGggc2xpZ2h0IHZlcnRpY2FsIGJyZWF0aGluZyByb29tIGZvciB0b3AvYm90dG9tIEhVRClcbiAgICBjb25zdCB6b29tWCA9IHZ3IC8gV09STERfVztcbiAgICBjb25zdCB6b29tWSA9IHZoIC8gV09STERfSDtcbiAgICBjb25zdCBpc1BvcnRyYWl0ID0gdmggPiB2dztcblxuICAgIGlmIChpc1BvcnRyYWl0KSB7XG4gICAgICAvLyBPbiBwb3J0cmFpdCBwaG9uZXMsIHpvb20gaW4gc2xpZ2h0bHkgbW9yZSBzbyBib21iYXJkICYgdGFyZ2V0IHN0YXkgY3Jpc3AsXG4gICAgICAvLyBjZW50ZXJpbmcgb24gdGhlIGFjdGl2ZSBhY3Rpb24gem9uZVxuICAgICAgY29uc3Qgem9vbSA9IE1hdGgubWF4KHpvb21YICogMS4xMiwgTWF0aC5taW4oem9vbVkgKiAwLjcyLCB6b29tWCAqIDEuMzUpKTtcbiAgICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgICAgY2FtLmNlbnRlck9uKFdPUkxEX1cgKiAwLjUsIEdST1VORF9ZIC0gMTI1KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3Qgem9vbSA9IE1hdGgubWluKHpvb21YLCB6b29tWSk7XG4gICAgICBjYW0uc2V0Wm9vbShNYXRoLm1heCh6b29tLCAwLjM1KSk7XG4gICAgICBjYW0uY2VudGVyT24oV09STERfVyAvIDIsIFdPUkxEX0ggLyAyKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0TW9kYWxQYXVzZWQocGF1c2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWRCeU1vZGFsID0gcGF1c2VkO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0U3RhZ2Uoc3RhZ2VJZDogbnVtYmVyLCB0dXRvcmlhbEVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnN0YWdlID0gZ2V0U3RhZ2VCeUlkKHN0YWdlSWQpO1xuICAgIHRoaXMubG9hZFN0YWdlVmlzdWFscyh0aGlzLnN0YWdlKTtcblxuICAgIHRoaXMuYW5nbGVEZWcgPSBzdGFnZUlkID09PSAxICYmIHR1dG9yaWFsRW5hYmxlZCA/IDI2IDogMzg7XG4gICAgdGhpcy5wb3dkZXJQY3QgPSBzdGFnZUlkID09PSAxICYmIHR1dG9yaWFsRW5hYmxlZCA/IDQ4IDogNjY7XG4gICAgdGhpcy5hbW1vID0gdGhpcy5zdGFnZS5kZWZhdWx0U2hvdHM7XG4gICAgdGhpcy5wb3dkZXJLZWdzID0gdGhpcy5zdGFnZS5kZWZhdWx0UG93ZGVyS2VncztcbiAgICB0aGlzLmdhYmlvbnNTdG9jayA9IHRoaXMuc3RhZ2UuZGVmYXVsdEdhYmlvbnM7XG4gICAgdGhpcy5zbW9rZUNoYXJnZXMgPSB0aGlzLnN0YWdlLnNtb2tlQ2hhcmdlcztcbiAgICB0aGlzLnNtb2tlQWN0aXZlVHVybnMgPSAwO1xuICAgIHRoaXMucmVwb3NpdGlvbkNvb2xkb3duID0gMDtcbiAgICB0aGlzLnRlbXBvTWF4ID0gdGhpcy5zdGFnZS50ZW1wb1NlY29uZHM7XG4gICAgdGhpcy50ZW1wb1JlbWFpbmluZyA9IHRoaXMuc3RhZ2UudGVtcG9TZWNvbmRzO1xuICAgIHRoaXMuYmF0dGVyeU1heEhwID0gMTAwO1xuICAgIHRoaXMuYmF0dGVyeUhwID0gMTAwO1xuICAgIHRoaXMuc2hvdHNGaXJlZCA9IDA7XG4gICAgdGhpcy5tdWRTaG9ydHMgPSAwO1xuICAgIHRoaXMuYm9tYmFyZFNsb3RJbmRleCA9IDE7XG4gICAgdGhpcy5ib21iYXJkWCA9IEJPTUJBUkRfU0xPVFNbMV07XG4gICAgdGhpcy50YXJnZXRCb21iYXJkWCA9IEJPTUJBUkRfU0xPVFNbMV07XG4gICAgdGhpcy5lbmVteUNvdW50ZG93biA9IHRoaXMuc3RhZ2UuZW5lbXlGaXJlSW50ZXJ2YWw7XG4gICAgdGhpcy5lbmVteVRhcmdldFggPSB0aGlzLmJvbWJhcmRYO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gc3RhZ2VJZCA9PT0gMSAmJiB0dXRvcmlhbEVuYWJsZWQgPyAxIDogMDtcblxuICAgIHRoaXMuY2xlYXJEeW5hbWljQmF0dGxlT2JqZWN0cygpO1xuXG4gICAgaWYgKHRoaXMuc3RhZ2UuaGFzTG9naXN0aWNzKSB7XG4gICAgICB0aGlzLnNjcmVlblN0YXRlID0gJ2xvZ2lzdGljcyc7XG4gICAgICB0aGlzLm94V2Fnb25TcHJpdGUuc2V0UG9zaXRpb24oLTEyMCwgR1JPVU5EX1kgKyA0KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5ldmVudHNCdXMuZW1pdCgnb3Blbi1sb2dpc3RpY3MnLCB0aGlzLnN0YWdlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMub3hXYWdvblNwcml0ZS5zZXRQb3NpdGlvbig4OCwgR1JPVU5EX1kgKyA0KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5ldmVudHNCdXMuZW1pdCgnc3RhZ2UtcGxheWluZycsIHsgc3RhZ2U6IHRoaXMuc3RhZ2UsIHR1dG9yaWFsU3RlcDogdGhpcy50dXRvcmlhbFN0ZXAgfSk7XG4gICAgfVxuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHVibGljIGJlZ2luT3hNYXJjaChsb2FkOiBMb2dpc3RpY3NMb2FkKTogdm9pZCB7XG4gICAgdGhpcy5hbW1vID0gbG9hZC5zaG90cztcbiAgICB0aGlzLnBvd2RlcktlZ3MgPSBsb2FkLnBvd2RlcktlZ3M7XG4gICAgdGhpcy5nYWJpb25zU3RvY2sgPSBsb2FkLmdhYmlvbnM7XG5cbiAgICBjb25zdCB0b3RhbFdlaWdodCA9IGxvYWQuc2hvdHMgKiA0NSArIGxvYWQucG93ZGVyS2VncyAqIDIyICsgbG9hZC5nYWJpb25zICogNjA7XG4gICAgY29uc3QgbXVkUGVuYWx0eSA9IE1hdGgubWF4KDAsICh0b3RhbFdlaWdodCAtIDUyMCkgLyAxMDApICogKDMuNSAqIHRoaXMuc3RhZ2UubXVkRGVwdGgpO1xuICAgIGNvbnN0IG1hcmNoVGltZUNvc3QgPSBNYXRoLnJvdW5kKDQgKyBtdWRQZW5hbHR5KTtcbiAgICB0aGlzLnRlbXBvUmVtYWluaW5nID0gTWF0aC5tYXgoNDUsIHRoaXMudGVtcG9NYXggLSBtYXJjaFRpbWVDb3N0KTtcblxuICAgIC8vIFZpc3VhbCBtYXJjaCBzcGVlZCBzbG93cyBkb3duIG5vdGljZWFibHkgaWYgb3ZlcmxvYWRlZCBpbiBkZWVwIG11ZFxuICAgIHRoaXMubWFyY2hTcGVlZCA9IFBoYXNlci5NYXRoLkNsYW1wKDE2NSAtICh0b3RhbFdlaWdodCAtIDQ1MCkgKiAwLjE0ICogdGhpcy5zdGFnZS5tdWREZXB0aCwgNTgsIDE2NSk7XG4gICAgdGhpcy5tYXJjaFByb2dyZXNzID0gMDtcbiAgICB0aGlzLm1hcmNoQ3JlYWtUaW1lciA9IDA7XG4gICAgdGhpcy5veFdhZ29uU3ByaXRlLnNldFBvc2l0aW9uKC05MCwgR1JPVU5EX1kgKyA0KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAnbWFyY2hpbmcnO1xuICAgIHNpZWdlQXVkaW8ucGxheVNmeCgnb3hfY2FydF9jcmVhaycpO1xuXG4gICAgdGhpcy5ldmVudHNCdXMuZW1pdChcbiAgICAgICdzdGF0dXMtdG9hc3QnLFxuICAgICAgYE94LVRlYW0gaGF1bGluZyAke3RvdGFsV2VpZ2h0fSBrZyB0aHJvdWdoIG11ZCAoLSR7bWFyY2hUaW1lQ29zdH1zIFNpZWdlIFRlbXBvKWBcbiAgICApO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHVibGljIHJldHVyblRvVGl0bGUoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gICAgdGhpcy5wYXVzZWRCeU1vZGFsID0gZmFsc2U7XG4gICAgdGhpcy5jbGVhckR5bmFtaWNCYXR0bGVPYmplY3RzKCk7XG4gICAgdGhpcy5sb2FkU3RhZ2VWaXN1YWxzKGdldFN0YWdlQnlJZCgxKSk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGNsZWFyRHluYW1pY0JhdHRsZU9iamVjdHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucHJvamVjdGlsZXMpIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB0aGlzLnByb2plY3RpbGVzID0gW107XG4gICAgZm9yIChjb25zdCBnIG9mIHRoaXMuZGVwbG95ZWRHYWJpb25zKSBnLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgdGhpcy5kZXBsb3llZEdhYmlvbnMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IGQgb2YgdGhpcy5tdWREZWNhbHMpIGQuZGVzdHJveSgpO1xuICAgIHRoaXMubXVkRGVjYWxzID0gW107XG4gICAgZm9yIChjb25zdCBwdCBvZiB0aGlzLnBhcnRpY2xlcykgcHQuZ2Z4LmRlc3Ryb3koKTtcbiAgICB0aGlzLnBhcnRpY2xlcyA9IFtdO1xuICAgIHRoaXMudHJhaWxHZnguY2xlYXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgbG9hZFN0YWdlVmlzdWFscyhzdGFnZTogU3RhZ2VDb25maWcpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHNlZyBvZiB0aGlzLnNlZ21lbnRzKSB7XG4gICAgICBzZWcuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgIHNlZy5ocEJnLmRlc3Ryb3koKTtcbiAgICAgIHNlZy5ocEZpbGwuZGVzdHJveSgpO1xuICAgICAgc2VnLmxhYmVsVGV4dC5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuc2VnbWVudHMgPSBbXTtcblxuICAgIGZvciAoY29uc3QgY2ZnIG9mIHN0YWdlLnNlZ21lbnRzKSB7XG4gICAgICBjb25zdCBrZXkgPSBjZmcubWF0ZXJpYWwgPT09ICdzdG9uZScgPyAnZm9ydF9zdG9uZScgOiAnZm9ydF90aW1iZXInO1xuICAgICAgLy8gQWRqdXN0IGRpc3BsYXkgc2NhbGUgdXNpbmcgdmVyaWZpZWQgb3BhcXVlIGJvZHkgaGVpZ2h0cyBmcm9tIGdlbmVyYXRlZCBzaGVldHM6XG4gICAgICAvLyBmb3J0X3RpbWJlciBjZWxsIGlzIDUxMng1MTIgKGJvZHkgfjE3N3gxNDYpLCBmb3J0X3N0b25lIGNlbGwgaXMgMjU2eDI1NiAoYm9keSB+MjIyeDE0NylcbiAgICAgIGNvbnN0IGRpc3BsYXlTY2FsZSA9IGNmZy5tYXRlcmlhbCA9PT0gJ3RpbWJlcicgPyBjZmcuc2NhbGUgKiAyLjA1IDogY2ZnLnNjYWxlICogMS4xNTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5zcHJpdGUoY2ZnLngsIEdST1VORF9ZICsgNiwga2V5LCAwKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC45NylcbiAgICAgICAgLnNldFNjYWxlKGRpc3BsYXlTY2FsZSlcbiAgICAgICAgLnNldERlcHRoKDkpO1xuXG4gICAgICBjb25zdCBoaXRXaWR0aCA9IGNmZy5tYXRlcmlhbCA9PT0gJ3RpbWJlcicgPyAxNjUgKiBjZmcuc2NhbGUgKiAxLjU1IDogMjEwICogY2ZnLnNjYWxlO1xuICAgICAgY29uc3QgaGl0SGVpZ2h0ID0gY2ZnLm1hdGVyaWFsID09PSAndGltYmVyJyA/IDE0NSAqIGNmZy5zY2FsZSAqIDEuNyA6IDE1NSAqIGNmZy5zY2FsZSAqIDEuMDg7XG5cbiAgICAgIGNvbnN0IGJhclkgPSBHUk9VTkRfWSAtIGhpdEhlaWdodCAtIDE2O1xuICAgICAgY29uc3QgaHBCZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoY2ZnLngsIGJhclksIDc2LCA5LCAweDNiMmMxZSwgMC44KVxuICAgICAgICAuc2V0RGVwdGgoMTUpO1xuICAgICAgY29uc3QgaHBGaWxsID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZShjZmcueCAtIDM2LCBiYXJZLCA3MiwgNSwgY2ZnLm1hdGVyaWFsID09PSAnc3RvbmUnID8gMHg2ZjdmOGMgOiAweGI1NzYyZSwgMSlcbiAgICAgICAgLnNldE9yaWdpbigwLCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxNik7XG5cbiAgICAgIGNvbnN0IGxhYmVsVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KGNmZy54LCBiYXJZIC0gMTQsIGNmZy5pc0JhdHRlcnkgPyBgJHtjZmcubGFiZWx9IFx1MjY5NGAgOiBjZmcubGFiZWwsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzJhMWUxNCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDQsMjM1LDIxNiwwLjc4KScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAxIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxNSk7XG5cbiAgICAgIHRoaXMuc2VnbWVudHMucHVzaCh7XG4gICAgICAgIGNmZyxcbiAgICAgICAgaHA6IGNmZy5tYXhIcCxcbiAgICAgICAgbWF4SHA6IGNmZy5tYXhIcCxcbiAgICAgICAgYnJlYWNoZWQ6IGZhbHNlLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGhwQmcsXG4gICAgICAgIGhwRmlsbCxcbiAgICAgICAgbGFiZWxUZXh0LFxuICAgICAgICBoaXRXaWR0aCxcbiAgICAgICAgaGl0SGVpZ2h0LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3Qgd2luZERpciA9IHN0YWdlLndpbmRBY2MgPCAwID8gJ0hFQURXSU5EJyA6IHN0YWdlLndpbmRBY2MgPiAwID8gJ1RBSUxXSU5EJyA6ICdDQUxNIEFJUic7XG4gICAgdGhpcy53aW5kQmFubmVyVGV4dC5zZXRUZXh0KGAke3dpbmREaXJ9OiAke01hdGguYWJzKHN0YWdlLndpbmRBY2MpfSBrdGApO1xuICB9XG5cbiAgcHVibGljIHNldEFuZ2xlKGRlZzogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5hbmdsZURlZyA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgucm91bmQoZGVnKSwgMTAsIDcwKTtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDEgJiYgdGhpcy5hbmdsZURlZyA+PSAzMiAmJiB0aGlzLmFuZ2xlRGVnIDw9IDQ4KSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDI7XG4gICAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KCd0dXRvcmlhbC1zdGVwJywgdGhpcy50dXRvcmlhbFN0ZXApO1xuICAgIH1cbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQb3dkZXIocGN0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnBvd2RlclBjdCA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgucm91bmQocGN0KSwgMjAsIDEwMCk7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAyICYmIHRoaXMucG93ZGVyUGN0ID49IDU4ICYmIHRoaXMucG93ZGVyUGN0IDw9IDgyKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDM7XG4gICAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KCd0dXRvcmlhbC1zdGVwJywgdGhpcy50dXRvcmlhbFN0ZXApO1xuICAgIH1cbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBza2lwVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAwO1xuICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ3R1dG9yaWFsLXN0ZXAnLCAwKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0TXV6emxlUG9zaXRpb24oKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICBjb25zdCByYWQgPSBQaGFzZXIuTWF0aC5EZWdUb1JhZCh0aGlzLmFuZ2xlRGVnKTtcbiAgICBjb25zdCBwaXZvdFggPSB0aGlzLmJvbWJhcmRYICsgMTY7XG4gICAgY29uc3QgcGl2b3RZID0gR1JPVU5EX1kgLSA1NjtcbiAgICBjb25zdCBiYXJyZWxMZW4gPSAxMDQ7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHBpdm90WCArIE1hdGguY29zKHJhZCkgKiBiYXJyZWxMZW4sXG4gICAgICB5OiBwaXZvdFkgLSBNYXRoLnNpbihyYWQpICogYmFycmVsTGVuLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGdldE11enpsZVNwZWVkKHBvd2RlclBjdDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICAvLyBFeHRyYSBwb3dkZXIga2VncyBnaXZlIHNsaWdodGx5IG1vcmUgY29uc2lzdGVudCAmIGVuZXJnZXRpYyBjb3JuZWQgYnVyblxuICAgIGNvbnN0IGNvcm5pbmdCb251cyA9IHRoaXMucG93ZGVyS2VncyA+IDAgPyAxLjAzIDogMC45NjtcbiAgICByZXR1cm4gKDI0MCArIChwb3dkZXJQY3QgLyAxMDApICogNTcwKSAqIGNvcm5pbmdCb251cztcbiAgfVxuXG4gIHB1YmxpYyBmaXJlQm9tYmFyZCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkQnlNb2RhbCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnByb2plY3RpbGVzLnNvbWUoKHApID0+ICFwLmlzRW5lbXkpKSByZXR1cm47IC8vIE9uZSBwbGF5ZXIgYmFsbCBpbiBmbGlnaHQgYXQgYSB0aW1lXG4gICAgaWYgKHRoaXMuYW1tbyA8PSAwKSByZXR1cm47XG5cbiAgICB0aGlzLmFtbW8gLT0gMTtcbiAgICBpZiAodGhpcy5wb3dkZXJLZWdzID4gMCkgdGhpcy5wb3dkZXJLZWdzIC09IDE7XG4gICAgdGhpcy5zaG90c0ZpcmVkICs9IDE7XG5cbiAgICBjb25zdCBtdXp6bGUgPSB0aGlzLmdldE11enpsZVBvc2l0aW9uKCk7XG4gICAgbGV0IGxhdW5jaERlZyA9IHRoaXMuYW5nbGVEZWc7XG5cbiAgICAvLyBFZHVjYXRpb25hbCBjb3JuaW5nIHJlYWxpc206IG92ZXJjaGFyZ2luZyBhYm92ZSA5MiUgaW50cm9kdWNlcyBtaW5vciBiYXJyZWwgdmlicmF0aW9uIHNjYXR0ZXJcbiAgICBpZiAodGhpcy5wb3dkZXJQY3QgPiA5Mikge1xuICAgICAgY29uc3Qgaml0dGVyID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNC41O1xuICAgICAgbGF1bmNoRGVnICs9IGppdHRlcjtcbiAgICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ3N0YXR1cy10b2FzdCcsICdIaWdoIGNoYXJnZSEgQmFycmVsIGhlYXQgYWRkZWQgc2xpZ2h0IGRpc3BlcnNpb24uJyk7XG4gICAgfVxuXG4gICAgY29uc3QgcmFkID0gUGhhc2VyLk1hdGguRGVnVG9SYWQobGF1bmNoRGVnKTtcbiAgICBjb25zdCBzcGVlZCA9IHRoaXMuZ2V0TXV6emxlU3BlZWQodGhpcy5wb3dkZXJQY3QpO1xuICAgIGNvbnN0IHZ4ID0gTWF0aC5jb3MocmFkKSAqIHNwZWVkO1xuICAgIGNvbnN0IHZ5ID0gLU1hdGguc2luKHJhZCkgKiBzcGVlZDtcblxuICAgIGNvbnN0IGJhbGwgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKG11enpsZS54LCBtdXp6bGUueSwgJ2Nhbm5vbmJhbGwnKVxuICAgICAgLnNldFNjYWxlKDAuMDg4KVxuICAgICAgLnNldERlcHRoKDE4KTtcblxuICAgIHRoaXMucHJvamVjdGlsZXMucHVzaCh7XG4gICAgICBzcHJpdGU6IGJhbGwsXG4gICAgICB4OiBtdXp6bGUueCxcbiAgICAgIHk6IG11enpsZS55LFxuICAgICAgdngsXG4gICAgICB2eSxcbiAgICAgIGlzRW5lbXk6IGZhbHNlLFxuICAgICAgcG93ZXJGYWN0b3I6IHRoaXMucG93ZGVyUGN0IC8gMTAwLFxuICAgICAgdHJhaWxQdHM6IFt7IHg6IG11enpsZS54LCB5OiBtdXp6bGUueSB9XSxcbiAgICAgIGFnZTogMCxcbiAgICB9KTtcblxuICAgIHRoaXMuYmFycmVsUmVjb2lsID0gMTg7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTcwLCAwLjAwNTUpO1xuICAgIHNpZWdlQXVkaW8ucGxheVNmeCgnY2Fubm9uX2Jvb20nLCB7IHZvbHVtZTogMC45MiB9KTtcbiAgICB0aGlzLnNwYXduTXV6emxlQmxhc3QobXV6emxlLngsIG11enpsZS55LCByYWQpO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAzKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDQ7XG4gICAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KCd0dXRvcmlhbC1zdGVwJywgdGhpcy50dXRvcmlhbFN0ZXApO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHVibGljIGRlcGxveUdhYmlvbigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkQnlNb2RhbCkgcmV0dXJuO1xuICAgIGlmICghdGhpcy5zdGFnZS51bmxvY2tzR2FiaW9ucyB8fCB0aGlzLmdhYmlvbnNTdG9jayA8PSAwKSByZXR1cm47XG4gICAgaWYgKHRoaXMuZGVwbG95ZWRHYWJpb25zLmxlbmd0aCA+PSAyKSB7XG4gICAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KCdzdGF0dXMtdG9hc3QnLCAnRWFydGh3b3JrIGxpbmUgZnVsbCEgTWF4IDIgZ2FiaW9ucyBhY3RpdmUuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5nYWJpb25zU3RvY2sgLT0gMTtcbiAgICBjb25zdCBneCA9IHRoaXMuYm9tYmFyZFggKyA4NiArIHRoaXMuZGVwbG95ZWRHYWJpb25zLmxlbmd0aCAqIDQ2O1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoZ3gsIEdST1VORF9ZICsgNiwgJ2dhYmlvbl9iYXNrZXQnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuOTYpXG4gICAgICAuc2V0U2NhbGUoMC4yNylcbiAgICAgIC5zZXREZXB0aCgxMik7XG5cbiAgICB0aGlzLmRlcGxveWVkR2FiaW9ucy5wdXNoKHtcbiAgICAgIHNwcml0ZSxcbiAgICAgIGhwOiAyLFxuICAgICAgbWF4SHA6IDIsXG4gICAgICB4OiBneCxcbiAgICB9KTtcblxuICAgIHNpZWdlQXVkaW8ucGxheVNmeCgnZ2FiaW9uX3BsYWNlJyk7XG4gICAgdGhpcy5zcGF3bkR1c3RCdXJzdChneCwgR1JPVU5EX1kgLSAxMiwgMHg4YTZkNGIsIDEwKTtcbiAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KCdzdGF0dXMtdG9hc3QnLCAnR2FiaW9uIGJhc2tldCBwYWNrZWQgd2l0aCBlYXJ0aFx1MjAxNHJlYWR5IHRvIGFic29yYiBlbmVteSBmaXJlIScpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHVibGljIHJlcG9zaXRpb25CYXR0ZXJ5KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlblN0YXRlICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWRCeU1vZGFsKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnN0YWdlLnVubG9ja3NSZXBvc2l0aW9uIHx8IHRoaXMucmVwb3NpdGlvbkNvb2xkb3duID4gMCkgcmV0dXJuO1xuXG4gICAgLy8gQ3ljbGUgdG8gYSBkaWZmZXJlbnQgc2xvdCBhd2F5IGZyb20gZW5lbXkgdGFyZ2V0aW5nIHJldGljbGVcbiAgICBjb25zdCBjYW5kaWRhdGVzID0gWzAsIDEsIDJdLmZpbHRlcigoaWR4KSA9PiBpZHggIT09IHRoaXMuYm9tYmFyZFNsb3RJbmRleCk7XG4gICAgY2FuZGlkYXRlcy5zb3J0KFxuICAgICAgKGEsIGIpID0+XG4gICAgICAgIE1hdGguYWJzKEJPTUJBUkRfU0xPVFNbYl0gLSB0aGlzLmVuZW15VGFyZ2V0WCkgLVxuICAgICAgICBNYXRoLmFicyhCT01CQVJEX1NMT1RTW2FdIC0gdGhpcy5lbmVteVRhcmdldFgpXG4gICAgKTtcbiAgICB0aGlzLmJvbWJhcmRTbG90SW5kZXggPSBjYW5kaWRhdGVzWzBdO1xuICAgIHRoaXMudGFyZ2V0Qm9tYmFyZFggPSBCT01CQVJEX1NMT1RTW3RoaXMuYm9tYmFyZFNsb3RJbmRleF07XG4gICAgdGhpcy5yZXBvc2l0aW9uQ29vbGRvd24gPSA4O1xuXG4gICAgc2llZ2VBdWRpby5wbGF5U2Z4KCdveF9jYXJ0X2NyZWFrJyk7XG4gICAgdGhpcy5ldmVudHNCdXMuZW1pdChcbiAgICAgICdzdGF0dXMtdG9hc3QnLFxuICAgICAgJ1JlcG9zaXRpb25lZCBib21iYXJkIGNhcnJpYWdlIGFsb25nIHRoZSB0cmVuY2hcdTIwMTRlbmVteSByYW5nZSBkaXNydXB0ZWQhJ1xuICAgICk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwdWJsaWMgZGVwbG95U21va2VTY3JlZW4oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuU3RhdGUgIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZEJ5TW9kYWwpIHJldHVybjtcbiAgICBpZiAoIXRoaXMuc3RhZ2UudW5sb2Nrc1Ntb2tlIHx8IHRoaXMuc21va2VDaGFyZ2VzIDw9IDApIHJldHVybjtcblxuICAgIHRoaXMuc21va2VDaGFyZ2VzIC09IDE7XG4gICAgdGhpcy5zbW9rZUFjdGl2ZVR1cm5zID0gMjtcbiAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ3Ntb2tlX2hpc3MnKTtcbiAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KFxuICAgICAgJ3N0YXR1cy10b2FzdCcsXG4gICAgICAnU21va2Ugc2NyZWVuIGRlcGxveWVkISBFbmVteSBndW5uZXJzIGJsaW5kZWQgZm9yIDIgdm9sbGV5cy4nXG4gICAgKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2xhbXBlZER0ID0gTWF0aC5taW4oZHQsIDAuMDUpO1xuICAgIHRoaXMuc21va2VXYXZlVGltZSArPSBjbGFtcGVkRHQ7XG5cbiAgICBpZiAodGhpcy5oaXRTdG9wVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmhpdFN0b3BUaW1lciAtPSBjbGFtcGVkRHQ7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gU21vb3RoIGJvbWJhcmQgcmVwb3NpdGlvbmluZyAmIGJhcnJlbCByZWNvaWwgcmVjb3ZlcnlcbiAgICB0aGlzLmJvbWJhcmRYID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuYm9tYmFyZFgsIHRoaXMudGFyZ2V0Qm9tYmFyZFgsIE1hdGgubWluKDEsIGNsYW1wZWREdCAqIDYpKTtcbiAgICB0aGlzLmJhcnJlbFJlY29pbCA9IE1hdGgubWF4KDAsIHRoaXMuYmFycmVsUmVjb2lsIC0gY2xhbXBlZER0ICogNTgpO1xuXG4gICAgY29uc3QgcmFkID0gUGhhc2VyLk1hdGguRGVnVG9SYWQodGhpcy5hbmdsZURlZyk7XG4gICAgY29uc3QgcmVjb2lsWCA9IC1NYXRoLmNvcyhyYWQpICogdGhpcy5iYXJyZWxSZWNvaWw7XG4gICAgY29uc3QgcmVjb2lsWSA9IE1hdGguc2luKHJhZCkgKiB0aGlzLmJhcnJlbFJlY29pbDtcbiAgICB0aGlzLmNhcnJpYWdlU3ByaXRlLnNldFBvc2l0aW9uKHRoaXMuYm9tYmFyZFgsIEdST1VORF9ZICsgNik7XG4gICAgdGhpcy5iYXJyZWxTcHJpdGVcbiAgICAgIC5zZXRQb3NpdGlvbih0aGlzLmJvbWJhcmRYICsgMTYgKyByZWNvaWxYLCBHUk9VTkRfWSAtIDU2ICsgcmVjb2lsWSlcbiAgICAgIC5zZXRSb3RhdGlvbigtcmFkKTtcblxuICAgIC8vIE94LXRlYW0gbWFyY2ggYW5pbWF0aW9uXG4gICAgaWYgKHRoaXMuc2NyZWVuU3RhdGUgPT09ICdtYXJjaGluZycgJiYgIXRoaXMucGF1c2VkQnlNb2RhbCkge1xuICAgICAgdGhpcy5tYXJjaFByb2dyZXNzICs9IHRoaXMubWFyY2hTcGVlZCAqIGNsYW1wZWREdDtcbiAgICAgIGNvbnN0IHRhcmdldFggPSA4ODtcbiAgICAgIGNvbnN0IG94WCA9IC05MCArIHRoaXMubWFyY2hQcm9ncmVzcztcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMubWFyY2hQcm9ncmVzcyAqIDAuMTQpICogMztcbiAgICAgIHRoaXMub3hXYWdvblNwcml0ZS5zZXRQb3NpdGlvbihNYXRoLm1pbih0YXJnZXRYLCBveFgpLCBHUk9VTkRfWSArIDQgKyBib2IpO1xuICAgICAgdGhpcy5tYXJjaENyZWFrVGltZXIgKz0gY2xhbXBlZER0O1xuICAgICAgaWYgKHRoaXMubWFyY2hDcmVha1RpbWVyID4gMC42NSkge1xuICAgICAgICB0aGlzLm1hcmNoQ3JlYWtUaW1lciA9IDA7XG4gICAgICAgIHRoaXMuc3Bhd25EdXN0QnVyc3Qob3hYIC0gMzAsIEdST1VORF9ZLCAweDZiNGUzMSwgNSk7XG4gICAgICB9XG4gICAgICBpZiAob3hYID49IHRhcmdldFgpIHtcbiAgICAgICAgdGhpcy5veFdhZ29uU3ByaXRlLnNldFBvc2l0aW9uKHRhcmdldFgsIEdST1VORF9ZICsgNCk7XG4gICAgICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAncGxheWluZyc7XG4gICAgICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ3N0YWdlLXBsYXlpbmcnLCB7IHN0YWdlOiB0aGlzLnN0YWdlLCB0dXRvcmlhbFN0ZXA6IHRoaXMudHV0b3JpYWxTdGVwIH0pO1xuICAgICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgU2llZ2UgVGltZXJzXG4gICAgaWYgKHRoaXMuc2NyZWVuU3RhdGUgPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWRCeU1vZGFsKSB7XG4gICAgICB0aGlzLnRlbXBvUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgdGhpcy50ZW1wb1JlbWFpbmluZyAtIGNsYW1wZWREdCk7XG4gICAgICBpZiAodGhpcy5yZXBvc2l0aW9uQ29vbGRvd24gPiAwKSB7XG4gICAgICAgIHRoaXMucmVwb3NpdGlvbkNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5yZXBvc2l0aW9uQ29vbGRvd24gLSBjbGFtcGVkRHQpO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy50ZW1wb1JlbWFpbmluZyA8PSAwICYmIHRoaXMucHJvamVjdGlsZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHRoaXMudHJpZ2dlckRlZmVhdCgnU2llZ2UgVGVtcG8gZXhwaXJlZFx1MjAxNGVuZW15IHJlbGllZiBjb2x1bW4gYXJyaXZlZCEnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBFbmVteSBjb3VudGVyLWJhdHRlcnkgY291bnRkb3duXG4gICAgICBjb25zdCBhY3RpdmVCYXR0ZXJ5ID0gdGhpcy5zZWdtZW50cy5maW5kKChzKSA9PiBzLmNmZy5pc0JhdHRlcnkgJiYgIXMuYnJlYWNoZWQpO1xuICAgICAgaWYgKGFjdGl2ZUJhdHRlcnkgJiYgdGhpcy5zdGFnZS5lbmVteUZpcmVJbnRlcnZhbCA+IDApIHtcbiAgICAgICAgdGhpcy5lbmVteUNvdW50ZG93biAtPSBjbGFtcGVkRHQ7XG4gICAgICAgIGlmICh0aGlzLmVuZW15Q291bnRkb3duIDw9IDApIHtcbiAgICAgICAgICB0aGlzLmVuZW15Q291bnRkb3duID0gdGhpcy5zdGFnZS5lbmVteUZpcmVJbnRlcnZhbDtcbiAgICAgICAgICB0aGlzLmZpcmVFbmVteVJldHVyblNob3QoYWN0aXZlQmF0dGVyeSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW5lbXlDb3VudGRvd24gPSAwO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBwcm9qZWN0aWxlc1xuICAgIHRoaXMudXBkYXRlUHJvamVjdGlsZXMoY2xhbXBlZER0KTtcbiAgICB0aGlzLnVwZGF0ZVBhcnRpY2xlcyhjbGFtcGVkRHQpO1xuXG4gICAgLy8gRHJhdyBibHVlcHJpbnQgdHJhamVjdG9yeSBwcmV2aWV3LCB0cmFpbHMsIGFuZCBzbW9rZVxuICAgIHRoaXMuZHJhd0JsdWVwcmludE92ZXJsYXkoKTtcbiAgICB0aGlzLmRyYXdQcm9qZWN0aWxlVHJhaWxzKCk7XG4gICAgdGhpcy5kcmF3U21va2VTY3JlZW4oKTtcblxuICAgIC8vIFBlcmlvZGljIEhVRCBzeW5jXG4gICAgdGhpcy5odWRFbWl0QWNjdW0gKz0gY2xhbXBlZER0O1xuICAgIGlmICh0aGlzLmh1ZEVtaXRBY2N1bSA+PSAwLjEyKSB7XG4gICAgICB0aGlzLmh1ZEVtaXRBY2N1bSA9IDA7XG4gICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGRlbHRhIC8gMTAwMCk7XG4gIH1cblxuICBwcml2YXRlIGZpcmVFbmVteVJldHVyblNob3QoYmF0dGVyeTogRm9ydFNlZ21lbnRSdW50aW1lKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRYID0gYmF0dGVyeS5jZmcueCAtIDQ1O1xuICAgIGNvbnN0IHN0YXJ0WSA9IEdST1VORF9ZIC0gYmF0dGVyeS5oaXRIZWlnaHQgKyAxODtcblxuICAgIC8vIFNtb2tlIHNjcmVlbiBibGluZHMgZW5lbXkgYWltIGRyYW1hdGljYWxseVxuICAgIGxldCBhaW1YID0gdGhpcy5lbmVteVRhcmdldFg7XG4gICAgaWYgKHRoaXMuc21va2VBY3RpdmVUdXJucyA+IDApIHtcbiAgICAgIHRoaXMuc21va2VBY3RpdmVUdXJucyAtPSAxO1xuICAgICAgYWltWCA9IHRoaXMuYm9tYmFyZFggKyAoTWF0aC5yYW5kb20oKSA+IDAuNSA/IDIzMCA6IC0xNjApO1xuICAgICAgdGhpcy5ldmVudHNCdXMuZW1pdCgnc3RhdHVzLXRvYXN0JywgJ1Ntb2tlIHNjcmVlbiBmb29sZWQgZW5lbXkgZ3VubmVyc1x1MjAxNHJldHVybiBmaXJlIG9mZi10YXJnZXQhJyk7XG4gICAgfVxuXG4gICAgLy8gU29sdmUgYmFsbGlzdGljIHZlbG9jaXR5IHRvIHJlYWNoIGFpbVggaW4gfjIuMXNcbiAgICBjb25zdCBmbGlnaHRUID0gMi4wNTtcbiAgICBjb25zdCB2eCA9IChhaW1YIC0gc3RhcnRYKSAvIGZsaWdodFQ7XG4gICAgY29uc3QgdnkgPSAoR1JPVU5EX1kgLSAzMCAtIHN0YXJ0WSAtIDAuNSAqIEdSQVZJVFkgKiBmbGlnaHRUICogZmxpZ2h0VCkgLyBmbGlnaHRUO1xuXG4gICAgY29uc3QgYmFsbCA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2Uoc3RhcnRYLCBzdGFydFksICdjYW5ub25iYWxsJylcbiAgICAgIC5zZXRTY2FsZSgwLjA3NSlcbiAgICAgIC5zZXRUaW50KDB4YzQ0NTM2KVxuICAgICAgLnNldERlcHRoKDE4KTtcblxuICAgIHRoaXMucHJvamVjdGlsZXMucHVzaCh7XG4gICAgICBzcHJpdGU6IGJhbGwsXG4gICAgICB4OiBzdGFydFgsXG4gICAgICB5OiBzdGFydFksXG4gICAgICB2eCxcbiAgICAgIHZ5LFxuICAgICAgaXNFbmVteTogdHJ1ZSxcbiAgICAgIHBvd2VyRmFjdG9yOiAwLjcsXG4gICAgICB0cmFpbFB0czogW3sgeDogc3RhcnRYLCB5OiBzdGFydFkgfV0sXG4gICAgICBhZ2U6IDAsXG4gICAgfSk7XG5cbiAgICAvLyBOZXh0IHZvbGxleSByZS1hY3F1aXJlcyBjdXJyZW50IGJvbWJhcmQgcG9zaXRpb25cbiAgICB0aGlzLmVuZW15VGFyZ2V0WCA9IHRoaXMuYm9tYmFyZFg7XG4gICAgc2llZ2VBdWRpby5wbGF5U2Z4KCdjYW5ub25fYm9vbScsIHsgdm9sdW1lOiAwLjU1LCByYXRlOiAxLjI1IH0pO1xuICAgIHRoaXMuc3Bhd25NdXp6bGVCbGFzdChzdGFydFgsIHN0YXJ0WSwgTWF0aC5QSSAqIDAuNzgpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQcm9qZWN0aWxlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucHJvamVjdGlsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnByb2plY3RpbGVzW2ldO1xuICAgICAgcC5hZ2UgKz0gZHQ7XG4gICAgICBpZiAoIXAuaXNFbmVteSkge1xuICAgICAgICBwLnZ4ICs9IHRoaXMuc3RhZ2Uud2luZEFjYyAqIGR0O1xuICAgICAgfVxuICAgICAgcC52eSArPSBHUkFWSVRZICogZHQ7XG4gICAgICBwLnggKz0gcC52eCAqIGR0O1xuICAgICAgcC55ICs9IHAudnkgKiBkdDtcbiAgICAgIHAuc3ByaXRlLnNldFBvc2l0aW9uKHAueCwgcC55KTtcbiAgICAgIHAuc3ByaXRlLnJvdGF0aW9uICs9IChwLmlzRW5lbXkgPyAtNiA6IDYpICogZHQ7XG5cbiAgICAgIGlmIChwLnRyYWlsUHRzLmxlbmd0aCA9PT0gMCB8fCBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHAueCwgcC55LCBwLnRyYWlsUHRzW3AudHJhaWxQdHMubGVuZ3RoIC0gMV0ueCwgcC50cmFpbFB0c1twLnRyYWlsUHRzLmxlbmd0aCAtIDFdLnkpID4gMTYpIHtcbiAgICAgICAgcC50cmFpbFB0cy5wdXNoKHsgeDogcC54LCB5OiBwLnkgfSk7XG4gICAgICB9XG5cbiAgICAgIC8vIDEuIFBsYXllciBzaG90IGhpdHRpbmcgZW5lbXkgZm9ydGlmaWNhdGlvbnNcbiAgICAgIGlmICghcC5pc0VuZW15KSB7XG4gICAgICAgIGxldCBoaXRTZWc6IEZvcnRTZWdtZW50UnVudGltZSB8IG51bGwgPSBudWxsO1xuICAgICAgICBmb3IgKGNvbnN0IHNlZyBvZiB0aGlzLnNlZ21lbnRzKSB7XG4gICAgICAgICAgaWYgKHNlZy5icmVhY2hlZCkgY29udGludWU7XG4gICAgICAgICAgY29uc3QgaGFsZlcgPSBzZWcuaGl0V2lkdGggKiAwLjU7XG4gICAgICAgICAgY29uc3QgdG9wWSA9IEdST1VORF9ZIC0gc2VnLmhpdEhlaWdodDtcbiAgICAgICAgICBpZiAocC54ID49IHNlZy5jZmcueCAtIGhhbGZXICYmIHAueCA8PSBzZWcuY2ZnLnggKyBoYWxmVyAmJiBwLnkgPj0gdG9wWSAmJiBwLnkgPD0gR1JPVU5EX1kgKyA4KSB7XG4gICAgICAgICAgICBoaXRTZWcgPSBzZWc7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGhpdFNlZykge1xuICAgICAgICAgIHRoaXMuaGFuZGxlRm9ydEltcGFjdChoaXRTZWcsIHApO1xuICAgICAgICAgIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgICB0aGlzLnByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICB0aGlzLmNoZWNrU3RhZ2VPdXRjb21lKCk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIDIuIEVuZW15IHNob3QgaGl0dGluZyBkZXBsb3llZCBnYWJpb24gb3IgYm9tYmFyZCBiYXR0ZXJ5XG4gICAgICAgIGxldCBibG9ja2VkID0gZmFsc2U7XG4gICAgICAgIGZvciAobGV0IGdJZHggPSB0aGlzLmRlcGxveWVkR2FiaW9ucy5sZW5ndGggLSAxOyBnSWR4ID49IDA7IGdJZHgtLSkge1xuICAgICAgICAgIGNvbnN0IGcgPSB0aGlzLmRlcGxveWVkR2FiaW9uc1tnSWR4XTtcbiAgICAgICAgICBpZiAoTWF0aC5hYnMocC54IC0gZy54KSA8IDQyICYmIHAueSA+PSBHUk9VTkRfWSAtIDcyICYmIHAueSA8PSBHUk9VTkRfWSArIDEwKSB7XG4gICAgICAgICAgICBnLmhwIC09IDE7XG4gICAgICAgICAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ2dhYmlvbl9wbGFjZScpO1xuICAgICAgICAgICAgdGhpcy5zcGF3bkR1c3RCdXJzdChnLngsIEdST1VORF9ZIC0gMzUsIDB4OGI2YzRhLCAxNCk7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGcueCwgR1JPVU5EX1kgLSA4MiwgJ0dBQklPTiBBQlNPUkJFRCEnLCAnIzRkNjIzYicpO1xuICAgICAgICAgICAgaWYgKGcuaHAgPD0gMCkge1xuICAgICAgICAgICAgICBnLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgICAgICAgIHRoaXMuZGVwbG95ZWRHYWJpb25zLnNwbGljZShnSWR4LCAxKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGcuc3ByaXRlLnNldEFscGhhKDAuOCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBibG9ja2VkID0gdHJ1ZTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoYmxvY2tlZCkge1xuICAgICAgICAgIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgICB0aGlzLnByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChNYXRoLmFicyhwLnggLSB0aGlzLmJvbWJhcmRYKSA8IDYyICYmIHAueSA+PSBHUk9VTkRfWSAtIDgyICYmIHAueSA8PSBHUk9VTkRfWSArIDEyKSB7XG4gICAgICAgICAgdGhpcy5iYXR0ZXJ5SHAgPSBNYXRoLm1heCgwLCB0aGlzLmJhdHRlcnlIcCAtIDM0KTtcbiAgICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyNjAsIDAuMDEpO1xuICAgICAgICAgIHNpZWdlQXVkaW8ucGxheVNmeCgnd29vZF9zcGxpbnRlcicpO1xuICAgICAgICAgIHRoaXMuc3Bhd25EdXN0QnVyc3QodGhpcy5ib21iYXJkWCwgR1JPVU5EX1kgLSA0MCwgMHg5OTJlMjUsIDE4KTtcbiAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHRoaXMuYm9tYmFyZFgsIEdST1VORF9ZIC0gMTA1LCAnLTM0IEJBVFRFUlkgSFAhJywgJyM5OTJlMjUnKTtcbiAgICAgICAgICBwLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgICAgdGhpcy5wcm9qZWN0aWxlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgdGhpcy5jaGVja1N0YWdlT3V0Y29tZSgpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIDMuIEdyb3VuZCBpbXBhY3Qgb3Igb3V0LW9mLWJvdW5kc1xuICAgICAgaWYgKHAueSA+PSBHUk9VTkRfWSArIDIgfHwgcC54ID4gV09STERfVyArIDEyMCB8fCBwLnggPCAtMTIwKSB7XG4gICAgICAgIGlmICghcC5pc0VuZW15ICYmIHAueSA+PSBHUk9VTkRfWSArIDIpIHtcbiAgICAgICAgICB0aGlzLmhhbmRsZUdyb3VuZEltcGFjdChwKTtcbiAgICAgICAgfSBlbHNlIGlmIChwLmlzRW5lbXkgJiYgcC55ID49IEdST1VORF9ZICsgMikge1xuICAgICAgICAgIHNpZWdlQXVkaW8ucGxheVNmeCgnbXVkX3NxdWVsY2gnLCB7IHZvbHVtZTogMC41NSB9KTtcbiAgICAgICAgICB0aGlzLnNwYXduRHVzdEJ1cnN0KHAueCwgR1JPVU5EX1ksIDB4NmI1MjM5LCAxMCk7XG4gICAgICAgIH1cbiAgICAgICAgcC5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgdGhpcy5jaGVja1N0YWdlT3V0Y29tZSgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlRm9ydEltcGFjdChzZWc6IEZvcnRTZWdtZW50UnVudGltZSwgcDogQWN0aXZlUHJvamVjdGlsZSk6IHZvaWQge1xuICAgIGNvbnN0IHNwZWVkID0gTWF0aC5oeXBvdChwLnZ4LCBwLnZ5KTtcbiAgICBjb25zdCBraW5ldGljUmF0aW8gPSBQaGFzZXIuTWF0aC5DbGFtcChzcGVlZCAvIDYxMCwgMC40NSwgMS40NSk7XG4gICAgbGV0IGRhbWFnZSA9IE1hdGgucm91bmQoNzggKiBraW5ldGljUmF0aW8pO1xuXG4gICAgLy8gU3RvbmUgd2FsbHMgcmVzaXN0IGxvdy1lbmVyZ3kgZ2xhbmNpbmcgc2hvdHNcbiAgICBpZiAoc2VnLmNmZy5hcm1vciA+IDAgJiYgc3BlZWQgPCA0OTApIHtcbiAgICAgIGRhbWFnZSA9IE1hdGgucm91bmQoZGFtYWdlICogMC42KTtcbiAgICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoXG4gICAgICAgICdzdGF0dXMtdG9hc3QnLFxuICAgICAgICAnTG93LWVuZXJneSBzdG9uZSBoaXQhIEluY3JlYXNlIGNvcm5lZCBwb3dkZXIgY2hhcmdlIGZvciBoZWF2aWVyIGltcGFjdC4nXG4gICAgICApO1xuICAgIH1cblxuICAgIHNlZy5ocCA9IE1hdGgubWF4KDAsIHNlZy5ocCAtIGRhbWFnZSk7XG4gICAgdGhpcy5zY29yZSArPSBkYW1hZ2UgKiAzO1xuICAgIHRoaXMuaGl0U3RvcFRpbWVyID0gMC4wNDU7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjIwLCAwLjAwOCk7XG5cbiAgICAvLyBGbGFzaCB0aW50IChQaGFzZXIgNCBzYWZlIFRpbnRNb2Rlcy5GSUxMIC0+IE1VTFRJUExZKVxuICAgIHNlZy5zcHJpdGUuc2V0VGludCgweGZmZjFkNikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcbiAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoOTAsICgpID0+IHtcbiAgICAgIGlmIChzZWcuc3ByaXRlLmFjdGl2ZSkge1xuICAgICAgICBzZWcuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgaWYgKHNlZy5jZmcubWF0ZXJpYWwgPT09ICdzdG9uZScpIHtcbiAgICAgIHNpZWdlQXVkaW8ucGxheVNmeCgnc3RvbmVfY3J1bWJsZScpO1xuICAgICAgdGhpcy5zcGF3bkR1c3RCdXJzdChwLngsIHAueSwgMHg3Yjc1NmIsIDE4KTtcbiAgICB9IGVsc2Uge1xuICAgICAgc2llZ2VBdWRpby5wbGF5U2Z4KCd3b29kX3NwbGludGVyJyk7XG4gICAgICB0aGlzLnNwYXduRHVzdEJ1cnN0KHAueCwgcC55LCAweDhmNjIzNiwgMTgpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSAzLXN0YXRlIGRhbWFnZSBmcmFtZSAoMCA9IGludGFjdCwgMSA9IGNyYWNrZWQsIDIgPSBicmVhY2hlZCBydWJibGUpXG4gICAgY29uc3QgaHBSYXRpbyA9IHNlZy5ocCAvIHNlZy5tYXhIcDtcbiAgICBzZWcuaHBGaWxsLndpZHRoID0gTWF0aC5tYXgoMCwgNzIgKiBocFJhdGlvKTtcblxuICAgIGlmIChzZWcuaHAgPD0gMCkge1xuICAgICAgc2VnLmJyZWFjaGVkID0gdHJ1ZTtcbiAgICAgIHNlZy5zcHJpdGUuc2V0RnJhbWUoMik7XG4gICAgICBzZWcuaHBCZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHNlZy5ocEZpbGwuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICBzZWcubGFiZWxUZXh0LnNldFRleHQoYCR7c2VnLmNmZy5sYWJlbH0gKEJyZWFjaGVkKWApLnNldEFscGhhKDAuNjUpO1xuICAgICAgdGhpcy5zY29yZSArPSAyNTA7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHNlZy5jZmcueCwgR1JPVU5EX1kgLSBzZWcuaGl0SGVpZ2h0IC0gMjgsICdCUkVBQ0hFRCEnLCAnIzk5MmUyNScpO1xuICAgICAgdGhpcy5ldmVudHNCdXMuZW1pdCgnc3RhdHVzLXRvYXN0JywgYCR7c2VnLmNmZy5sYWJlbH0gYnJlYWNoZWQhYCk7XG4gICAgfSBlbHNlIGlmIChocFJhdGlvIDw9IDAuNTUpIHtcbiAgICAgIHNlZy5zcHJpdGUuc2V0RnJhbWUoMSk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHAueCwgcC55IC0gMjQsIGAtJHtkYW1hZ2V9YCwgJyMyYTFlMTQnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChwLngsIHAueSAtIDI0LCBgLSR7ZGFtYWdlfWAsICcjMmExZTE0Jyk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSA0KSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDA7XG4gICAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KCd0dXRvcmlhbC1jb21wbGV0ZWQnKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUdyb3VuZEltcGFjdChwOiBBY3RpdmVQcm9qZWN0aWxlKTogdm9pZCB7XG4gICAgLy8gVW5kZXItY2hhcmdlZCBzaG90IGxhbmRpbmcgc2hvcnQgaW4gdGhlIG11ZFxuICAgIGlmIChwLnggPCA5NDApIHtcbiAgICAgIHRoaXMubXVkU2hvcnRzICs9IDE7XG4gICAgICB0aGlzLnRlbXBvUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgdGhpcy50ZW1wb1JlbWFpbmluZyAtIDcpO1xuICAgICAgc2llZ2VBdWRpby5wbGF5U2Z4KCdtdWRfc3F1ZWxjaCcpO1xuICAgICAgdGhpcy5zcGF3bkR1c3RCdXJzdChwLngsIEdST1VORF9ZLCAweDVjNDMyOCwgMTYpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChwLngsIEdST1VORF9ZIC0gMzYsICdCT0dHRUQgSU4gTVVEISAoLTdzIFRlbXBvKScsICcjNmUzZjFkJyk7XG4gICAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KFxuICAgICAgICAnc3RhdHVzLXRvYXN0JyxcbiAgICAgICAgJ1VuZGVyLWNoYXJnZWQgYmFsbCBzYW5rIGluIHRoZSBtdWQgKC03cyBUZW1wbykhIEluY3JlYXNlIHBvd2RlciBjaGFyZ2Ugb3IgZWxldmF0aW9uLidcbiAgICAgICk7XG5cbiAgICAgIC8vIExlYXZlIHN0dWNrIGNhbm5vbmJhbGwgaGFsZi1idXJpZWQgaW4gbXVkXG4gICAgICBjb25zdCBzdHVjayA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShwLngsIEdST1VORF9ZICsgNCwgJ2Nhbm5vbmJhbGwnKVxuICAgICAgICAuc2V0U2NhbGUoMC4wNzIpXG4gICAgICAgIC5zZXRBbHBoYSgwLjc1KVxuICAgICAgICAuc2V0RGVwdGgoNyk7XG4gICAgICB0aGlzLm11ZERlY2Fscy5wdXNoKHN0dWNrKTtcbiAgICAgIGlmICh0aGlzLm11ZERlY2Fscy5sZW5ndGggPiA4KSB7XG4gICAgICAgIHRoaXMubXVkRGVjYWxzLnNoaWZ0KCk/LmRlc3Ryb3koKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgc2llZ2VBdWRpby5wbGF5U2Z4KCdtdWRfc3F1ZWxjaCcsIHsgdm9sdW1lOiAwLjY1IH0pO1xuICAgICAgdGhpcy5zcGF3bkR1c3RCdXJzdChwLngsIEdST1VORF9ZLCAweDdkNmI1MiwgMTIpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChwLngsIEdST1VORF9ZIC0gMzIsICdPVkVSU0hPVCEnLCAnIzVhNDYzNCcpO1xuICAgICAgdGhpcy5ldmVudHNCdXMuZW1pdChcbiAgICAgICAgJ3N0YXR1cy10b2FzdCcsXG4gICAgICAgICdTaG90IG92ZXJzaG90IHRoZSByYW1wYXJ0cyEgTG93ZXIgcG93ZGVyIGNoYXJnZSBvciByYWlzZSBhbmdsZSBmb3IgYSBzdGVlcGVyIGRyb3AuJ1xuICAgICAgKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrU3RhZ2VPdXRjb21lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlblN0YXRlICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGNvbnN0IGFsbEJyZWFjaGVkID0gdGhpcy5zZWdtZW50cy5ldmVyeSgocykgPT4gcy5icmVhY2hlZCk7XG4gICAgaWYgKGFsbEJyZWFjaGVkKSB7XG4gICAgICB0aGlzLnNjcmVlblN0YXRlID0gJ3ZpY3RvcnknO1xuICAgICAgY29uc3QgdGVtcG9Cb251cyA9IE1hdGgucm91bmQodGhpcy50ZW1wb1JlbWFpbmluZyAqIDEyKTtcbiAgICAgIGNvbnN0IGFtbW9Cb251cyA9IHRoaXMuYW1tbyAqIDkwO1xuICAgICAgdGhpcy5zY29yZSArPSB0ZW1wb0JvbnVzICsgYW1tb0JvbnVzO1xuXG4gICAgICBjb25zdCB0ZW1wb1JhdGlvID0gdGhpcy50ZW1wb1JlbWFpbmluZyAvIHRoaXMudGVtcG9NYXg7XG4gICAgICBjb25zdCBzZWFscyA9IHRlbXBvUmF0aW8gPj0gMC40OCAmJiB0aGlzLm11ZFNob3J0cyA8PSAxID8gMyA6IHRlbXBvUmF0aW8gPj0gMC4yMiA/IDIgOiAxO1xuXG4gICAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ3ZpY3RvcnlfZmFuZmFyZScpO1xuICAgICAgdGhpcy5ldmVudHNCdXMuZW1pdCgnc3RhZ2UtdmljdG9yeScsIHtcbiAgICAgICAgc3RhZ2U6IHRoaXMuc3RhZ2UsXG4gICAgICAgIHNlYWxzLFxuICAgICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgICAgdGVtcG9SZW1haW5pbmc6IE1hdGguY2VpbCh0aGlzLnRlbXBvUmVtYWluaW5nKSxcbiAgICAgICAgc2hvdHNGaXJlZDogdGhpcy5zaG90c0ZpcmVkLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5iYXR0ZXJ5SHAgPD0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyRGVmZWF0KCdFbmVteSBjb3VudGVyLWJhdHRlcnkgc2hhdHRlcmVkIHRoZSBib21iYXJkIGNhcnJpYWdlIScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmFtbW8gPD0gMCAmJiAhdGhpcy5wcm9qZWN0aWxlcy5zb21lKChwKSA9PiAhcC5pc0VuZW15KSkge1xuICAgICAgdGhpcy50cmlnZ2VyRGVmZWF0KCdPdXQgb2YgY2FzdC1pcm9uIHNob3QgYmVmb3JlIGJyZWFjaGluZyBhbGwgcmFtcGFydHMhJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyRGVmZWF0KHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5ldmVudHNCdXMuZW1pdCgnc3RhZ2UtZGVmZWF0Jywge1xuICAgICAgc3RhZ2U6IHRoaXMuc3RhZ2UsXG4gICAgICByZWFzb24sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIHRlbXBvUmVtYWluaW5nOiBNYXRoLmNlaWwodGhpcy50ZW1wb1JlbWFpbmluZyksXG4gICAgICBzaG90c0ZpcmVkOiB0aGlzLnNob3RzRmlyZWQsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduTXV6emxlQmxhc3QoeDogbnVtYmVyLCB5OiBudW1iZXIsIHJhZDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxNDsgaSsrKSB7XG4gICAgICBjb25zdCBzcHJlYWQgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjc7XG4gICAgICBjb25zdCBzcGQgPSA4MCArIE1hdGgucmFuZG9tKCkgKiAxOTA7XG4gICAgICBjb25zdCBpc0ZsYXNoID0gaSA8IDU7XG4gICAgICBjb25zdCBhcmMgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKHgsIHksIGlzRmxhc2ggPyA3ICsgTWF0aC5yYW5kb20oKSAqIDYgOiAxMCArIE1hdGgucmFuZG9tKCkgKiAxMCwgaXNGbGFzaCA/IDB4ZTA5NjM4IDogMHg2MTU2NGEsIGlzRmxhc2ggPyAwLjkyIDogMC42NSlcbiAgICAgICAgLnNldERlcHRoKDIwKTtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICBnZng6IGFyYyxcbiAgICAgICAgdng6IE1hdGguY29zKHJhZCArIHNwcmVhZCkgKiBzcGQsXG4gICAgICAgIHZ5OiAtTWF0aC5zaW4ocmFkICsgc3ByZWFkKSAqIHNwZCAtIDIwLFxuICAgICAgICBncmF2aXR5OiBpc0ZsYXNoID8gMCA6IC00MCxcbiAgICAgICAgbGlmZTogaXNGbGFzaCA/IDAuMjIgOiAwLjY1ICsgTWF0aC5yYW5kb20oKSAqIDAuMyxcbiAgICAgICAgbWF4TGlmZTogaXNGbGFzaCA/IDAuMjIgOiAwLjksXG4gICAgICAgIHJvdFNwZWVkOiAwLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkR1c3RCdXJzdCh4OiBudW1iZXIsIHk6IG51bWJlciwgY29sb3I6IG51bWJlciwgY291bnQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgcmVjdCA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoeCwgeSwgNSArIE1hdGgucmFuZG9tKCkgKiA3LCA1ICsgTWF0aC5yYW5kb20oKSAqIDcsIGNvbG9yLCAwLjkpXG4gICAgICAgIC5zZXREZXB0aCgyMCk7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgZ2Z4OiByZWN0LFxuICAgICAgICB2eDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjQwLFxuICAgICAgICB2eTogLTkwIC0gTWF0aC5yYW5kb20oKSAqIDIxMCxcbiAgICAgICAgZ3Jhdml0eTogNDgwLFxuICAgICAgICBsaWZlOiAwLjQ1ICsgTWF0aC5yYW5kb20oKSAqIDAuNDUsXG4gICAgICAgIG1heExpZmU6IDAuOSxcbiAgICAgICAgcm90U3BlZWQ6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDEwLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgbXNnOiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgbXNnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI0NCwyMzUsMjE2LDAuODgpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgyNSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIDQ4LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTI1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBhcnRpY2xlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGFydGljbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwdCA9IHRoaXMucGFydGljbGVzW2ldO1xuICAgICAgcHQubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwdC5saWZlIDw9IDApIHtcbiAgICAgICAgcHQuZ2Z4LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5wYXJ0aWNsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHB0LnZ5ICs9IHB0LmdyYXZpdHkgKiBkdDtcbiAgICAgIHB0LmdmeC54ICs9IHB0LnZ4ICogZHQ7XG4gICAgICBwdC5nZngueSArPSBwdC52eSAqIGR0O1xuICAgICAgcHQuZ2Z4LnJvdGF0aW9uICs9IHB0LnJvdFNwZWVkICogZHQ7XG4gICAgICBwdC5nZnguc2V0QWxwaGEoTWF0aC5tYXgoMCwgcHQubGlmZSAvIHB0Lm1heExpZmUpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdCbHVlcHJpbnRPdmVybGF5KCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmJsdWVwcmludEdmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICAvLyAxLiBTdWJ0bGUgYXJjaGl0ZWN0dXJhbCByYW5nZSB0aWNrcyBhbG9uZyB0aGUgbXVkZHkgYXBwcm9hY2hcbiAgICBnLmxpbmVTdHlsZSgxLjUsIDB4NmI1MzNiLCAwLjM1KTtcbiAgICBmb3IgKGxldCByeCA9IDQwMDsgcnggPD0gMTQ1MDsgcnggKz0gMTUwKSB7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8ocngsIEdST1VORF9ZIC0gNCk7XG4gICAgICBnLmxpbmVUbyhyeCwgR1JPVU5EX1kgKyAxMik7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyAyLiBNdWRkeSBhcHByb2FjaCBjcm9zcy1oYXRjaGVkIGJsdWVwcmludCB6b25lICg0MzAuLjkyMClcbiAgICBnLmxpbmVTdHlsZSgxLCAweDczNTMzNCwgMC4yMik7XG4gICAgZm9yIChsZXQgaHggPSA0MzA7IGh4IDwgOTIwOyBoeCArPSAyMikge1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKGh4LCBHUk9VTkRfWSArIDIpO1xuICAgICAgZy5saW5lVG8oaHggKyAxMiwgR1JPVU5EX1kgKyAxNik7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyAzLiBXaW5kIGFycm93IHZlY3RvciBiZW5lYXRoIHdpbmQgYmFubmVyXG4gICAgY29uc3Qgd2luZExlbiA9IE1hdGgubWluKDgwLCBNYXRoLmFicyh0aGlzLnN0YWdlLndpbmRBY2MpICogMS42KTtcbiAgICBpZiAod2luZExlbiA+IDQpIHtcbiAgICAgIGNvbnN0IGRpciA9IE1hdGguc2lnbih0aGlzLnN0YWdlLndpbmRBY2MpO1xuICAgICAgY29uc3QgY3ggPSA2ODU7XG4gICAgICBjb25zdCBjeSA9IDE0MjtcbiAgICAgIGcubGluZVN0eWxlKDIuNSwgMHg0MzUyNWUsIDAuNzgpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKGN4IC0gZGlyICogd2luZExlbiAqIDAuNSwgY3kpO1xuICAgICAgZy5saW5lVG8oY3ggKyBkaXIgKiB3aW5kTGVuICogMC41LCBjeSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIGNvbnN0IHRpcFggPSBjeCArIGRpciAqIHdpbmRMZW4gKiAwLjU7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8odGlwWCwgY3kpO1xuICAgICAgZy5saW5lVG8odGlwWCAtIGRpciAqIDksIGN5IC0gNSk7XG4gICAgICBnLm1vdmVUbyh0aXBYLCBjeSk7XG4gICAgICBnLmxpbmVUbyh0aXBYIC0gZGlyICogOSwgY3kgKyA1KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIDQuIFByb3RyYWN0b3IgZWxldmF0aW9uIGFyYyBhcm91bmQgdGhlIGJvbWJhcmQgdHJ1bm5pb25cbiAgICBjb25zdCBwaXZvdFggPSB0aGlzLmJvbWJhcmRYICsgMTY7XG4gICAgY29uc3QgcGl2b3RZID0gR1JPVU5EX1kgLSA1NjtcbiAgICBnLmxpbmVTdHlsZSgxLjUsIDB4NWE0NjM0LCAwLjQ1KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcuYXJjKHBpdm90WCwgcGl2b3RZLCA4NCwgLVBoYXNlci5NYXRoLkRlZ1RvUmFkKDc1KSwgLVBoYXNlci5NYXRoLkRlZ1RvUmFkKDUpLCBmYWxzZSk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyA1LiBFbmVteSBjb3VudGVyLWJhdHRlcnkgdGFyZ2V0aW5nIHJldGljbGUgKHdoZW4gYWN0aXZlKVxuICAgIGlmICh0aGlzLnNjcmVlblN0YXRlID09PSAncGxheWluZycgJiYgdGhpcy5lbmVteUNvdW50ZG93biA+IDAgJiYgdGhpcy5lbmVteUNvdW50ZG93biA8IDcpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC41NSArIDAuMzUgKiBNYXRoLnNpbih0aGlzLnNtb2tlV2F2ZVRpbWUgKiAxMCk7XG4gICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4OTkyZTI1LCBwdWxzZSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZSh0aGlzLmVuZW15VGFyZ2V0WCwgR1JPVU5EX1kgLSAxMiwgMzQpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKHRoaXMuZW5lbXlUYXJnZXRYIC0gNDQsIEdST1VORF9ZIC0gMTIpO1xuICAgICAgZy5saW5lVG8odGhpcy5lbmVteVRhcmdldFggKyA0NCwgR1JPVU5EX1kgLSAxMik7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyA2LiBMaXZlIGhhbmQtZHJhd24gYmx1ZXByaW50IHRyYWplY3RvcnkgcHJldmlldyBhcmMgKHNob3dzIH42NSUgb2YgZmxpZ2h0IHNvIHNraWxsIHN0aWxsIG1hdHRlcnMhKVxuICAgIGlmICh0aGlzLnNjcmVlblN0YXRlID09PSAncGxheWluZycgfHwgdGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ3RpdGxlJykge1xuICAgICAgY29uc3QgbXV6emxlID0gdGhpcy5nZXRNdXp6bGVQb3NpdGlvbigpO1xuICAgICAgY29uc3QgcmFkID0gUGhhc2VyLk1hdGguRGVnVG9SYWQodGhpcy5hbmdsZURlZyk7XG4gICAgICBjb25zdCBzcGVlZCA9IHRoaXMuZ2V0TXV6emxlU3BlZWQodGhpcy5wb3dkZXJQY3QpO1xuICAgICAgbGV0IHZ4ID0gTWF0aC5jb3MocmFkKSAqIHNwZWVkO1xuICAgICAgbGV0IHZ5ID0gLU1hdGguc2luKHJhZCkgKiBzcGVlZDtcbiAgICAgIGxldCBweCA9IG11enpsZS54O1xuICAgICAgbGV0IHB5ID0gbXV6emxlLnk7XG5cbiAgICAgIGNvbnN0IHN0ZXBEdCA9IDAuMDY1O1xuICAgICAgZm9yIChsZXQgc3RlcCA9IDA7IHN0ZXAgPCAzMDsgc3RlcCsrKSB7XG4gICAgICAgIHZ4ICs9IHRoaXMuc3RhZ2Uud2luZEFjYyAqIHN0ZXBEdDtcbiAgICAgICAgdnkgKz0gR1JBVklUWSAqIHN0ZXBEdDtcbiAgICAgICAgcHggKz0gdnggKiBzdGVwRHQ7XG4gICAgICAgIHB5ICs9IHZ5ICogc3RlcER0O1xuICAgICAgICBpZiAocHkgPiBHUk9VTkRfWSB8fCBweCA+IFdPUkxEX1cpIGJyZWFrO1xuICAgICAgICBjb25zdCBhbHBoYSA9IE1hdGgubWF4KDAuMTIsIDAuODUgLSBzdGVwICogMC4wMjUpO1xuICAgICAgICBnLmZpbGxTdHlsZShzdGVwICUgMiA9PT0gMCA/IDB4MmExZTE0IDogMHg5OTJlMjUsIGFscGhhKTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKHB4LCBweSwgc3RlcCAlIDQgPT09IDAgPyAzLjggOiAyLjUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1Byb2plY3RpbGVUcmFpbHMoKTogdm9pZCB7XG4gICAgdGhpcy50cmFpbEdmeC5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnByb2plY3RpbGVzKSB7XG4gICAgICB0aGlzLnRyYWlsR2Z4LmxpbmVTdHlsZSgyLCBwLmlzRW5lbXkgPyAweDk5MmUyNSA6IDB4M2IyYzFlLCAwLjQ1KTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcC50cmFpbFB0cy5sZW5ndGg7IGkrKykge1xuICAgICAgICB0aGlzLnRyYWlsR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLnRyYWlsR2Z4Lm1vdmVUbyhwLnRyYWlsUHRzW2kgLSAxXS54LCBwLnRyYWlsUHRzW2kgLSAxXS55KTtcbiAgICAgICAgdGhpcy50cmFpbEdmeC5saW5lVG8ocC50cmFpbFB0c1tpXS54LCBwLnRyYWlsUHRzW2ldLnkpO1xuICAgICAgICB0aGlzLnRyYWlsR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdTbW9rZVNjcmVlbigpOiB2b2lkIHtcbiAgICB0aGlzLnNtb2tlR2Z4LmNsZWFyKCk7XG4gICAgaWYgKHRoaXMuc21va2VBY3RpdmVUdXJucyA8PSAwKSByZXR1cm47XG5cbiAgICBjb25zdCBiYXNlWCA9IHRoaXMuYm9tYmFyZFggKyAxMjU7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA5OyBpKyspIHtcbiAgICAgIGNvbnN0IG94ID0gTWF0aC5zaW4odGhpcy5zbW9rZVdhdmVUaW1lICogMS40ICsgaSAqIDAuOSkgKiAxODtcbiAgICAgIGNvbnN0IG95ID0gTWF0aC5jb3ModGhpcy5zbW9rZVdhdmVUaW1lICogMS4xICsgaSAqIDAuNykgKiAxMDtcbiAgICAgIGNvbnN0IHIgPSAzNCArIChpICUgMykgKiAxNDtcbiAgICAgIHRoaXMuc21va2VHZnguZmlsbFN0eWxlKDB4ZDhkM2M4LCAwLjU2KTtcbiAgICAgIHRoaXMuc21va2VHZnguZmlsbENpcmNsZShiYXNlWCArIChpIC0gNCkgKiAyNCArIG94LCBHUk9VTkRfWSAtIDM4IC0gKGkgJSAzKSAqIDI0ICsgb3ksIHIpO1xuICAgICAgdGhpcy5zbW9rZUdmeC5saW5lU3R5bGUoMS4yLCAweDdiNzU2YiwgMC4zKTtcbiAgICAgIHRoaXMuc21va2VHZnguc3Ryb2tlQ2lyY2xlKGJhc2VYICsgKGkgLSA0KSAqIDI0ICsgb3gsIEdST1VORF9ZIC0gMzggLSAoaSAlIDMpICogMjQgKyBveSwgcik7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldEJyZWFjaFBlcmNlbnQoKTogbnVtYmVyIHtcbiAgICBpZiAodGhpcy5zZWdtZW50cy5sZW5ndGggPT09IDApIHJldHVybiAwO1xuICAgIGNvbnN0IHRvdGFsTWF4ID0gdGhpcy5zZWdtZW50cy5yZWR1Y2UoKGFjYywgcykgPT4gYWNjICsgcy5tYXhIcCwgMCk7XG4gICAgY29uc3QgdG90YWxIcCA9IHRoaXMuc2VnbWVudHMucmVkdWNlKChhY2MsIHMpID0+IGFjYyArIHMuaHAsIDApO1xuICAgIHJldHVybiBNYXRoLnJvdW5kKCgodG90YWxNYXggLSB0b3RhbEhwKSAvIHRvdGFsTWF4KSAqIDEwMCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0SHVkU25hcHNob3QoKTogSHVkU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuU3RhdGUsXG4gICAgICBzdGFnZUlkOiB0aGlzLnN0YWdlLmlkLFxuICAgICAgc3RhZ2VOYW1lOiB0aGlzLnN0YWdlLm5hbWUsXG4gICAgICBicmVhY2hQY3Q6IHRoaXMuZ2V0QnJlYWNoUGVyY2VudCgpLFxuICAgICAgdGVtcG9SZW1haW5pbmc6IHRoaXMudGVtcG9SZW1haW5pbmcsXG4gICAgICB0ZW1wb01heDogdGhpcy50ZW1wb01heCxcbiAgICAgIGJhdHRlcnlIcDogdGhpcy5iYXR0ZXJ5SHAsXG4gICAgICBiYXR0ZXJ5TWF4SHA6IHRoaXMuYmF0dGVyeU1heEhwLFxuICAgICAgYW1tbzogdGhpcy5hbW1vLFxuICAgICAgcG93ZGVyS2VnczogdGhpcy5wb3dkZXJLZWdzLFxuICAgICAgZ2FiaW9uczogdGhpcy5nYWJpb25zU3RvY2ssXG4gICAgICBzbW9rZUNoYXJnZXM6IHRoaXMuc21va2VDaGFyZ2VzLFxuICAgICAgc21va2VBY3RpdmVUdXJuczogdGhpcy5zbW9rZUFjdGl2ZVR1cm5zLFxuICAgICAgcmVwb3NpdGlvbkNvb2xkb3duOiB0aGlzLnJlcG9zaXRpb25Db29sZG93bixcbiAgICAgIGFuZ2xlRGVnOiB0aGlzLmFuZ2xlRGVnLFxuICAgICAgcG93ZGVyUGN0OiB0aGlzLnBvd2RlclBjdCxcbiAgICAgIHdpbmRBY2M6IHRoaXMuc3RhZ2Uud2luZEFjYyxcbiAgICAgIGlzRmlyaW5nOiB0aGlzLnByb2plY3RpbGVzLnNvbWUoKHApID0+ICFwLmlzRW5lbXkpLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBzaG90c0ZpcmVkOiB0aGlzLnNob3RzRmlyZWQsXG4gICAgICBtdWRTaG9ydHM6IHRoaXMubXVkU2hvcnRzLFxuICAgICAgdW5sb2Nrc0dhYmlvbnM6IHRoaXMuc3RhZ2UudW5sb2Nrc0dhYmlvbnMsXG4gICAgICB1bmxvY2tzUmVwb3NpdGlvbjogdGhpcy5zdGFnZS51bmxvY2tzUmVwb3NpdGlvbixcbiAgICAgIHVubG9ja3NTbW9rZTogdGhpcy5zdGFnZS51bmxvY2tzU21va2UsXG4gICAgICB0dXRvcmlhbFN0ZXA6IHRoaXMudHV0b3JpYWxTdGVwLFxuICAgICAgZW5lbXlDb3VudGRvd246IHRoaXMuZW5lbXlDb3VudGRvd24sXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRCb21iYXJkV29ybGRQb3MoKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4geyB4OiBNYXRoLnJvdW5kKHRoaXMuYm9tYmFyZFgpLCB5OiBHUk9VTkRfWSB9O1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0SHVkKCk6IHZvaWQge1xuICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ2h1ZC11cGRhdGUnLCB0aGlzLmdldEh1ZFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJFZHVUb3BpYyh0b3BpYzogRWR1VG9waWNJZCk6IHZvaWQge1xuICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ2VkdS10b3BpYycsIHRvcGljKTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IFN0YWdlQ29uZmlnIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU1RBR0VTOiBTdGFnZUNvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6IDEsXG4gICAgbmFtZTogJ1N0YWdlIEk6IFRpbWJlciBQYWxpc2FkZSBPdXRwb3N0JyxcbiAgICBzaG9ydE5hbWU6ICdUaW1iZXIgT3V0cG9zdCcsXG4gICAgc3VidGl0bGU6ICdNYXN0ZXIgYmFycmVsIGVsZXZhdGlvbiwgY29ybmVkIGd1bnBvd2RlciBjaGFyZ2UsIGFuZCBwYXJhYm9saWMgYXJjcy4nLFxuICAgIGhhc0xvZ2lzdGljczogZmFsc2UsXG4gICAgbXVkRGVwdGg6IDAuMzUsXG4gICAgd2luZEFjYzogLTEwLFxuICAgIHRlbXBvU2Vjb25kczogMTIwLFxuICAgIGRlZmF1bHRTaG90czogMTIsXG4gICAgZGVmYXVsdFBvd2RlcktlZ3M6IDEwLFxuICAgIGRlZmF1bHRHYWJpb25zOiAwLFxuICAgIHVubG9ja3NHYWJpb25zOiBmYWxzZSxcbiAgICB1bmxvY2tzUmVwb3NpdGlvbjogZmFsc2UsXG4gICAgdW5sb2Nrc1Ntb2tlOiBmYWxzZSxcbiAgICBzbW9rZUNoYXJnZXM6IDAsXG4gICAgZW5lbXlGaXJlSW50ZXJ2YWw6IDAsXG4gICAgc2VnbWVudHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvdXRlcl9wYWxpc2FkZScsXG4gICAgICAgIGxhYmVsOiAnT3V0ZXIgU3Rha2VzJyxcbiAgICAgICAgbWF0ZXJpYWw6ICd0aW1iZXInLFxuICAgICAgICB4OiAxMDYwLFxuICAgICAgICBtYXhIcDogOTAsXG4gICAgICAgIHNjYWxlOiAwLjQ0LFxuICAgICAgICBhcm1vcjogMCxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWFpbl9yYW1wYXJ0JyxcbiAgICAgICAgbGFiZWw6ICdFYXJ0aCBSYW1wYXJ0JyxcbiAgICAgICAgbWF0ZXJpYWw6ICd0aW1iZXInLFxuICAgICAgICB4OiAxMjQ1LFxuICAgICAgICBtYXhIcDogMTI1LFxuICAgICAgICBzY2FsZTogMC41MixcbiAgICAgICAgYXJtb3I6IDAsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2lubmVyX3JlZG91YnQnLFxuICAgICAgICBsYWJlbDogJ1N1cHBseSBSZWRvdWJ0JyxcbiAgICAgICAgbWF0ZXJpYWw6ICd0aW1iZXInLFxuICAgICAgICB4OiAxNDI1LFxuICAgICAgICBtYXhIcDogMTA1LFxuICAgICAgICBzY2FsZTogMC40OCxcbiAgICAgICAgYXJtb3I6IDAsXG4gICAgICB9LFxuICAgIF0sXG4gICAgZGVicmllZjpcbiAgICAgICdDb25zaXN0ZW50IGNvcm5lZCBndW5wb3dkZXIgbGV0cyBldmVyeSBzaG90IGZvbGxvdyBhIHByZWRpY3RhYmxlIHBhcmFib2xhXHUyMDE0dHVybmluZyB0aW1iZXIgd2FsbHMgaW50byBzcGxpbnRlcnMgYmVmb3JlIGRlZmVuZGVycyBjYW4gcmVwYWlyIHRoZW0uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAyLFxuICAgIG5hbWU6ICdTdGFnZSBJSTogTXVkZHkgQ2F1c2V3YXkgQmFzdGlvbicsXG4gICAgc2hvcnROYW1lOiAnTXVkZHkgQmFzdGlvbicsXG4gICAgc3VidGl0bGU6ICdCYWxhbmNlIG94LXRlYW0gd2Fnb24gd2VpZ2h0IHRocm91Z2ggbXVkIGFuZCBzaGllbGQgeW91ciBjcmV3IHdpdGggZ2FiaW9ucy4nLFxuICAgIGhhc0xvZ2lzdGljczogdHJ1ZSxcbiAgICBtdWREZXB0aDogMC43LFxuICAgIHdpbmRBY2M6IC0yNixcbiAgICB0ZW1wb1NlY29uZHM6IDEzNSxcbiAgICBkZWZhdWx0U2hvdHM6IDExLFxuICAgIGRlZmF1bHRQb3dkZXJLZWdzOiA5LFxuICAgIGRlZmF1bHRHYWJpb25zOiAyLFxuICAgIHVubG9ja3NHYWJpb25zOiB0cnVlLFxuICAgIHVubG9ja3NSZXBvc2l0aW9uOiB0cnVlLFxuICAgIHVubG9ja3NTbW9rZTogZmFsc2UsXG4gICAgc21va2VDaGFyZ2VzOiAwLFxuICAgIGVuZW15RmlyZUludGVydmFsOiAxOCxcbiAgICBzZWdtZW50czogW1xuICAgICAge1xuICAgICAgICBpZDogJ2VhcnRoX2Jlcm0nLFxuICAgICAgICBsYWJlbDogJ1RpbWJlciBCZXJtJyxcbiAgICAgICAgbWF0ZXJpYWw6ICd0aW1iZXInLFxuICAgICAgICB4OiAxMDMwLFxuICAgICAgICBtYXhIcDogMTE1LFxuICAgICAgICBzY2FsZTogMC40OCxcbiAgICAgICAgYXJtb3I6IDAsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Jhc3Rpb25fd2FsbCcsXG4gICAgICAgIGxhYmVsOiAnU3RvbmUgQmFzdGlvbicsXG4gICAgICAgIG1hdGVyaWFsOiAnc3RvbmUnLFxuICAgICAgICB4OiAxMjEwLFxuICAgICAgICBtYXhIcDogMTU1LFxuICAgICAgICBzY2FsZTogMC42OCxcbiAgICAgICAgYXJtb3I6IDEsXG4gICAgICAgIGlzQmF0dGVyeTogdHJ1ZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncmVhcl9wYWxpc2FkZScsXG4gICAgICAgIGxhYmVsOiAnVGltYmVyIEtlZXAnLFxuICAgICAgICBtYXRlcmlhbDogJ3RpbWJlcicsXG4gICAgICAgIHg6IDEzOTUsXG4gICAgICAgIG1heEhwOiAxMjAsXG4gICAgICAgIHNjYWxlOiAwLjUyLFxuICAgICAgICBhcm1vcjogMCxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBkZWJyaWVmOlxuICAgICAgJ0hhdWxpbmcgb25seSB3aGF0IHlvdSBuZWVkIGtlZXBzIG94IHRlYW1zIG1vdmluZyB0aHJvdWdoIGRlZXAgbXVkLCB3aGlsZSBnYWJpb24gZWFydGh3b3JrcyBhbmQgcmVwb3NpdGlvbmluZyBzYXZlIHlvdXIgYmF0dGVyeSBmcm9tIGNvdW50ZXItZmlyZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgbmFtZTogJ1N0YWdlIElJSTogUm95YWwgU3RvbmUgQ3VydGFpbiBXYWxsJyxcbiAgICBzaG9ydE5hbWU6ICdTdG9uZSBDdXJ0YWluJyxcbiAgICBzdWJ0aXRsZTogJ0JyZWFjaCBoZWF2eSBtYXNvbnJ5IHVuZGVyIGNyb3Nzd2luZCB1c2luZyBzbW9rZSBzY3JlZW5zIGFuZCBmdWxsIHRhY3RpY3MuJyxcbiAgICBoYXNMb2dpc3RpY3M6IHRydWUsXG4gICAgbXVkRGVwdGg6IDAuOTUsXG4gICAgd2luZEFjYzogLTQyLFxuICAgIHRlbXBvU2Vjb25kczogMTUwLFxuICAgIGRlZmF1bHRTaG90czogMTIsXG4gICAgZGVmYXVsdFBvd2RlcktlZ3M6IDEwLFxuICAgIGRlZmF1bHRHYWJpb25zOiAzLFxuICAgIHVubG9ja3NHYWJpb25zOiB0cnVlLFxuICAgIHVubG9ja3NSZXBvc2l0aW9uOiB0cnVlLFxuICAgIHVubG9ja3NTbW9rZTogdHJ1ZSxcbiAgICBzbW9rZUNoYXJnZXM6IDIsXG4gICAgZW5lbXlGaXJlSW50ZXJ2YWw6IDE1LFxuICAgIHNlZ21lbnRzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnb3V0ZXJfZWFydGh3b3JrJyxcbiAgICAgICAgbGFiZWw6ICdGb3J3YXJkIFJhbXBhcnQnLFxuICAgICAgICBtYXRlcmlhbDogJ3RpbWJlcicsXG4gICAgICAgIHg6IDEwMDUsXG4gICAgICAgIG1heEhwOiAxMTAsXG4gICAgICAgIHNjYWxlOiAwLjQ4LFxuICAgICAgICBhcm1vcjogMCxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY3VydGFpbl93ZXN0JyxcbiAgICAgICAgbGFiZWw6ICdXZXN0IEN1cnRhaW4nLFxuICAgICAgICBtYXRlcmlhbDogJ3N0b25lJyxcbiAgICAgICAgeDogMTE2NSxcbiAgICAgICAgbWF4SHA6IDE3MCxcbiAgICAgICAgc2NhbGU6IDAuNzIsXG4gICAgICAgIGFybW9yOiAxLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdnYXRlaG91c2UnLFxuICAgICAgICBsYWJlbDogJ0JhdHRlcnkgVG93ZXInLFxuICAgICAgICBtYXRlcmlhbDogJ3N0b25lJyxcbiAgICAgICAgeDogMTMzMCxcbiAgICAgICAgbWF4SHA6IDE5NSxcbiAgICAgICAgc2NhbGU6IDAuODIsXG4gICAgICAgIGFybW9yOiAxLFxuICAgICAgICBpc0JhdHRlcnk6IHRydWUsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2lubmVyX3dhbGwnLFxuICAgICAgICBsYWJlbDogJ0lubmVyIEtlZXAgV2FsbCcsXG4gICAgICAgIG1hdGVyaWFsOiAnc3RvbmUnLFxuICAgICAgICB4OiAxNDgwLFxuICAgICAgICBtYXhIcDogMTUwLFxuICAgICAgICBzY2FsZTogMC42OCxcbiAgICAgICAgYXJtb3I6IDEsXG4gICAgICB9LFxuICAgIF0sXG4gICAgZGVicmllZjpcbiAgICAgICdCeSAxNDUzLCBzdGFuZGFyZGl6ZWQgaXJvbiBib21iYXJkcywgY29ybmVkIHBvd2RlciwgYW5kIG1vYmlsZSBzdXBwbHkgdHJhaW5zIGVuZGVkIHRoZSBlcmEgd2hlbiBoaWdoIHN0b25lIGNhc3RsZSB3YWxscyBjb3VsZCB3aXRoc3RhbmQgYSBkZXRlcm1pbmVkIHNpZWdlLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U3RhZ2VCeUlkKGlkOiBudW1iZXIpOiBTdGFnZUNvbmZpZyB7XG4gIHJldHVybiBTVEFHRVMuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpID8/IFNUQUdFU1swXTtcbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjYW5ub25fYm9vbSdcbiAgfCAnd29vZF9zcGxpbnRlcidcbiAgfCAnc3RvbmVfY3J1bWJsZSdcbiAgfCAnbXVkX3NxdWVsY2gnXG4gIHwgJ294X2NhcnRfY3JlYWsnXG4gIHwgJ2dhYmlvbl9wbGFjZSdcbiAgfCAnc21va2VfaGlzcydcbiAgfCAndWlfY2xpY2snXG4gIHwgJ3ZpY3RvcnlfZmFuZmFyZSc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL3NpZWdlX3dvcmtzaG9wX2JnbS5tcDMnLFxuICBjYW5ub25fYm9vbTogJ2Fzc2V0cy9hdWRpby9jYW5ub25fYm9vbS53YXYnLFxuICB3b29kX3NwbGludGVyOiAnYXNzZXRzL2F1ZGlvL3dvb2Rfc3BsaW50ZXIud2F2JyxcbiAgc3RvbmVfY3J1bWJsZTogJ2Fzc2V0cy9hdWRpby9zdG9uZV9jcnVtYmxlLndhdicsXG4gIG11ZF9zcXVlbGNoOiAnYXNzZXRzL2F1ZGlvL211ZF9zcXVlbGNoLndhdicsXG4gIG94X2NhcnRfY3JlYWs6ICdhc3NldHMvYXVkaW8vb3hfY2FydF9jcmVhay53YXYnLFxuICBnYWJpb25fcGxhY2U6ICdhc3NldHMvYXVkaW8vZ2FiaW9uX3BsYWNlLndhdicsXG4gIHNtb2tlX2hpc3M6ICdhc3NldHMvYXVkaW8vc21va2VfaGlzcy53YXYnLFxuICB1aV9jbGljazogJ2Fzc2V0cy9hdWRpby91aV9jbGljay53YXYnLFxuICB2aWN0b3J5X2ZhbmZhcmU6ICdhc3NldHMvYXVkaW8vdmljdG9yeV9mYW5mYXJlLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgU2llZ2VBdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3NpZWdlX2FydGlsbGVyeV9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZChUUkFDS1MpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gTm9uLWZhdGFsIGluIGhlYWRsZXNzIG9yIGF1ZGlvLXJlc3RyaWN0ZWQgY29udGV4dHNcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVNmeChrZXk6IFNmeEtleSwgb3B0cz86IHsgdm9sdW1lPzogbnVtYmVyOyByYXRlPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeChrZXksIHtcbiAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuODUsXG4gICAgICByYXRlOiBvcHRzPy5yYXRlID8/IDEsXG4gICAgICBqaXR0ZXI6IG9wdHM/LmppdHRlciA/PyAwLjA1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3Qgc2llZ2VBdWRpbyA9IG5ldyBTaWVnZUF1ZGlvKCk7XG4iLCAiaW1wb3J0IHsgRWR1VG9waWMsIEVkdVRvcGljSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBFRFVfVE9QSUNTOiBSZWNvcmQ8RWR1VG9waWNJZCwgRWR1VG9waWM+ID0ge1xuICB0cmFqZWN0b3J5OiB7XG4gICAgaWQ6ICd0cmFqZWN0b3J5JyxcbiAgICBzaG9ydExhYmVsOiAnVHJhamVjdG9yeScsXG4gICAgdGl0bGU6ICdQYXJhYm9saWMgVHJhamVjdG9yeSAmIEdyYXZpdHknLFxuICAgIGJvZHk6ICdFdmVyeSBpcm9uIGNhbm5vbmJhbGwgZm9sbG93cyBhIGN1cnZlZCBwYXRoIGNhbGxlZCBhIHBhcmFib2xhLiBSYWlzaW5nIHRoZSBiYXJyZWwgdHJhZGVzIGZvcndhcmQgc3BlZWQgZm9yIGhlaWdodCwgd2hpbGUgZ3Jhdml0eSBwdWxscyB0aGUgYmFsbCBkb3dud2FyZCBhdCBhIHN0ZWFkeSByYXRlLiBIZWFkd2luZHMgcHVzaCBiYWNrIGFnYWluc3QgdGhlIGJhbGwgaW4gbWlkYWlyIScsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ0EgNDVcdTAwQjAgbGF1bmNoIGFuZ2xlIGdpdmVzIHRoZSBtYXhpbXVtIGhvcml6b250YWwgcmFuZ2Ugb24gZmxhdCBncm91bmQgaW4gc3RpbGwgYWlyLiBFbmdpbmVlcnMsIGF0aGxldGVzLCBhbmQgcm9ja2V0IHNjaWVudGlzdHMgdXNlIHRoZSBleGFjdCBzYW1lIGdyYXZpdHktYW5kLWFuZ2xlIG1hdGggdG8gcHJlZGljdCB3aGVyZSB0aHJvd24gb3IgbGF1bmNoZWQgb2JqZWN0cyB3aWxsIGxhbmQuJyxcbiAgfSxcbiAgY29ybmluZzoge1xuICAgIGlkOiAnY29ybmluZycsXG4gICAgc2hvcnRMYWJlbDogJ1Bvd2RlciBDb3JuaW5nJyxcbiAgICB0aXRsZTogJ0d1bnBvd2RlciBDb3JuaW5nIChQb3dkZXIgQ2hhcmdlKScsXG4gICAgYm9keTogJ0Vhcmx5IGd1bnBvd2RlciB3YXMgYSBkdXN0eSBtZWFsIHRoYXQgY2x1bXBlZCBpbiBkYW1wIHdlYXRoZXIgYW5kIGJ1cm5lZCB1bmV2ZW5seS4gXCJDb3JuaW5nXCIgcHJlc3NlZCBkYW1wIHBvd2RlciBpbnRvIHVuaWZvcm0gbGl0dGxlIGdyYWlucyAoY29ybnMpIHNvIGFpciBnYXBzIGxldCBmaXJlIHJhY2UgdGhyb3VnaCB0aGUgY2hhcmdlIHJlbGlhYmx5LiBUb28gbGl0dGxlIHBvd2RlciBkcm9wcyB5b3VyIGJhbGwgc2hvcnQgaW4gdGhlIG11ZDsgb3ZlciA5MCUgYWRkcyBiYXJyZWwgaGVhdCBzY2F0dGVyLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ0NvbnRyb2xsaW5nIHBhcnRpY2xlIHNpemUgY2hhbmdlcyBob3cgZmFzdCBhIGNoZW1pY2FsIHJlYWN0aW9uIHJlbGVhc2VzIGVuZXJneVx1MjAxNGEgcHJpbmNpcGxlIHN0aWxsIHVzZWQgdG9kYXkgaW4gZXZlcnl0aGluZyBmcm9tIGNhciBmdWVsIGluamVjdG9ycyB0byBkaXNzb2x2aW5nIG1lZGljaW5lIHRhYmxldHMuJyxcbiAgfSxcbiAgbXVkX2xvZ2lzdGljczoge1xuICAgIGlkOiAnbXVkX2xvZ2lzdGljcycsXG4gICAgc2hvcnRMYWJlbDogJ094LVRlYW0gJiBNdWQnLFxuICAgIHRpdGxlOiAnV2Fnb24gV2VpZ2h0LCBGcmljdGlvbiAmIFNpZWdlIFRlbXBvJyxcbiAgICBib2R5OiAnSGVhdnkgc2llZ2UgdHJhaW5zIHRyYXZlbGVkIG9uIHVucGF2ZWQgZGlydCByb2FkcyB0aGF0IHR1cm5lZCBpbnRvIHRoaWNrIG11ZCBhZnRlciByYWluLiBQYWNraW5nIGV4dHJhIGNhbm5vbmJhbGxzIGFuZCBnYWJpb25zIGluY3JlYXNlcyB0b3RhbCBtYXNzLCBzaW5raW5nIHRoZSB3b29kZW4gd2hlZWxzIGRlZXBlciBhbmQgdGlyaW5nIHRoZSBveCB0ZWFtLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ01vZGVybiBzdXBwbHkgY2hhaW5zIGZhY2UgdGhlIHNhbWUgcGh5c2ljcyB0cmFkZS1vZmY6IGhlYXZpZXIgY2FyZ28gaW5jcmVhc2VzIHJvbGxpbmcgcmVzaXN0YW5jZSBhbmQgZnVlbCB1c2UsIHNvIGxvZ2lzdGljcyBwbGFubmVycyBjYWxjdWxhdGUgdGhlIGV4YWN0IHBheWxvYWQgbmVlZGVkIHRvIHN0YXkgb24gc2NoZWR1bGUuJyxcbiAgfSxcbiAgZ2FiaW9uczoge1xuICAgIGlkOiAnZ2FiaW9ucycsXG4gICAgc2hvcnRMYWJlbDogJ0dhYmlvbnMnLFxuICAgIHRpdGxlOiAnR2FiaW9uIEVhcnRod29ya3MnLFxuICAgIGJvZHk6ICdBIGdhYmlvbiBpcyBhIGxhcmdlIHdvdmVuIHdpY2tlciBiYXNrZXQgY2FycmllZCBlbXB0eSBieSB3YWdvbiBhbmQgdGhlbiBwYWNrZWQgdGlnaHQgd2l0aCBkaXJ0IGFuZCBzdG9uZXMgcmlnaHQgb24gdGhlIGJhdHRsZWZpZWxkLiBVbmxpa2UgYnJpdHRsZSBzdG9uZSwgc29mdCBwYWNrZWQgZWFydGggYWJzb3JicyB0aGUgc2hvY2sgb2YgaW5jb21pbmcgY2Fubm9uYmFsbHMuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnQ2l2aWwgZW5naW5lZXJzIHN0aWxsIHVzZSB3aXJlLW1lc2ggZ2FiaW9ucyBmaWxsZWQgd2l0aCByb2NrcyB0b2RheSB0byByZWluZm9yY2UgaGlnaHdheSBlbWJhbmttZW50cywgcHJldmVudCByaXZlciBmbG9vZGluZywgYW5kIHN0YWJpbGl6ZSBoaWxsc2lkZXMgYWdhaW5zdCBsYW5kc2xpZGVzIScsXG4gIH0sXG4gIHJlcG9zaXRpb246IHtcbiAgICBpZDogJ3JlcG9zaXRpb24nLFxuICAgIHNob3J0TGFiZWw6ICdSZXBvc2l0aW9uJyxcbiAgICB0aXRsZTogJ0NvdW50ZXItQmF0dGVyeSBSZXBvc2l0aW9uaW5nJyxcbiAgICBib2R5OiAnT25jZSBlbmVteSBndW5uZXJzIHNwb3QgeW91ciBtdXp6bGUgc21va2UsIHRoZXkgZGlhbCBpbiB5b3VyIGV4YWN0IHJhbmdlLiBTaGlmdGluZyB5b3VyIHdoZWVsZWQgYm9tYmFyZCBjYXJyaWFnZSBmb3J3YXJkIG9yIGJhY2t3YXJkIGFsb25nIHRoZSB0cmVuY2ggYnJlYWtzIHRoZWlyIGFpbSBzbyB0aGVpciByZXR1cm4gc2hvdCBsYW5kcyBoYXJtbGVzc2x5IGluIGVtcHR5IG11ZC4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdXaGVlbGVkIGd1biBjYXJyaWFnZXMgdHJhbnNmb3JtZWQgYXJ0aWxsZXJ5IGZyb20gaW1tb2JpbGUgc2llZ2UgbW9uc3RlcnMgaW50byBhZ2lsZSBmaWVsZCB1bml0c1x1MjAxNGEgbWFqb3IgbGVhcCBpbiBtZWNoYW5pY2FsIGxldmVyYWdlIGFuZCBtb2JpbGl0eS4nLFxuICB9LFxuICBzbW9rZToge1xuICAgIGlkOiAnc21va2UnLFxuICAgIHNob3J0TGFiZWw6ICdTbW9rZSBTY3JlZW4nLFxuICAgIHRpdGxlOiAnU21va2UgU2NyZWVucyAmIENvbmNlYWxtZW50JyxcbiAgICBib2R5OiAnQnVybmluZyBkYW1wIHN0cmF3LCBsaW1lLCBhbmQgcGl0Y2ggY3JlYXRlcyBhIHRoaWNrIHdhbGwgb2YgZHJpZnRpbmcgc21va2UgaW4gZnJvbnQgb2YgeW91ciBiYXR0ZXJ5LiBXaXRob3V0IGEgY2xlYXIgbGluZSBvZiBzaWdodCB0byBvYnNlcnZlIHdoZXJlIHRoZWlyIHNob3RzIGxhbmQsIGVuZW15IGd1bm5lcnMgY2Fubm90IGNvcnJlY3QgdGhlaXIgYWltLicsXG4gICAgcmVhbFdvcmxkOlxuICAgICAgJ0FjY3VyYXRlIGFpbWluZyByZXF1aXJlcyB2aXN1YWwgZmVlZGJhY2sgKG9ic2VydmluZyBhbmQgY29ycmVjdGluZyBlcnJvcnMpLiBCbG9ja2luZyBvYnNlcnZhdGlvbiBicmVha3MgdGhhdCBmZWVkYmFjayBsb29wXHUyMDE0dGhlIHNhbWUgcmVhc29uIGZvZyBtYWtlcyBuYXZpZ2F0aW9uIGRpZmZpY3VsdCB3aXRob3V0IHJhZGFyLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgRURVX1RPUElDX09SREVSOiBFZHVUb3BpY0lkW10gPSBbXG4gICd0cmFqZWN0b3J5JyxcbiAgJ2Nvcm5pbmcnLFxuICAnbXVkX2xvZ2lzdGljcycsXG4gICdnYWJpb25zJyxcbiAgJ3JlcG9zaXRpb24nLFxuICAnc21va2UnLFxuXTtcbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgRWR1VG9waWNJZCwgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgU0FWRV9LRVkgPSAnc2llZ2VfYXJ0aWxsZXJ5X3NhdmVfdjEnO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9TQVZFOiBTYXZlRGF0YSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgdW5sb2NrZWRTdGFnZTogMSxcbiAgYmVzdFNlYWxzOiB7fSxcbiAgYmVzdFNjb3JlOiAwLFxuICBzZWVuVG9waWNzOiBbXSxcbiAgdHV0b3JpYWxDb21wbGV0ZWQ6IGZhbHNlLFxufTtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRDYW1wYWlnblNhdmUoKTogUHJvbWlzZTxTYXZlRGF0YT4ge1xuICBjb25zdCByYXcgPSBhd2FpdCBsb2FkU3RhdGU8UGFydGlhbDxTYXZlRGF0YT4+KFNBVkVfS0VZLCBERUZBVUxUX1NBVkUpO1xuICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0Jykge1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUoREVGQVVMVF9TQVZFKTtcbiAgfVxuICBjb25zdCBiZXN0U2VhbHM6IFJlY29yZDxudW1iZXIsIG51bWJlcj4gPSB7fTtcbiAgaWYgKHJhdy5iZXN0U2VhbHMgJiYgdHlwZW9mIHJhdy5iZXN0U2VhbHMgPT09ICdvYmplY3QnKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMocmF3LmJlc3RTZWFscykpIHtcbiAgICAgIGNvbnN0IGlkID0gTnVtYmVyKGspO1xuICAgICAgaWYgKE51bWJlci5pc0Zpbml0ZShpZCkgJiYgTnVtYmVyLmlzRmluaXRlKHYpKSB7XG4gICAgICAgIGJlc3RTZWFsc1tpZF0gPSBNYXRoLm1heCgwLCBNYXRoLm1pbigzLCBOdW1iZXIodikpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgIHVubG9ja2VkU3RhZ2U6IE51bWJlci5pc0Zpbml0ZShyYXcudW5sb2NrZWRTdGFnZSlcbiAgICAgID8gTWF0aC5tYXgoMSwgTWF0aC5taW4oMywgTnVtYmVyKHJhdy51bmxvY2tlZFN0YWdlKSkpXG4gICAgICA6IDEsXG4gICAgYmVzdFNlYWxzLFxuICAgIGJlc3RTY29yZTogTnVtYmVyLmlzRmluaXRlKHJhdy5iZXN0U2NvcmUpID8gTWF0aC5tYXgoMCwgTnVtYmVyKHJhdy5iZXN0U2NvcmUpKSA6IDAsXG4gICAgc2VlblRvcGljczogQXJyYXkuaXNBcnJheShyYXcuc2VlblRvcGljcykgPyAocmF3LnNlZW5Ub3BpY3MgYXMgRWR1VG9waWNJZFtdKSA6IFtdLFxuICAgIHR1dG9yaWFsQ29tcGxldGVkOiBCb29sZWFuKHJhdy50dXRvcmlhbENvbXBsZXRlZCksXG4gIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwZXJzaXN0Q2FtcGFpZ25TYXZlKGRhdGE6IFNhdmVEYXRhKTogUHJvbWlzZTx2b2lkPiB7XG4gIGF3YWl0IHNhdmVTdGF0ZShTQVZFX0tFWSwgZGF0YSk7XG59XG4iLCAiaW1wb3J0IHsgQmF0dGxlZmllbGRTY2VuZSB9IGZyb20gJy4uL3NjZW5lcy9CYXR0bGVmaWVsZFNjZW5lJztcbmltcG9ydCB7IFNUQUdFUywgZ2V0U3RhZ2VCeUlkIH0gZnJvbSAnLi4vZGF0YS9zdGFnZXMnO1xuaW1wb3J0IHsgRURVX1RPUElDUywgRURVX1RPUElDX09SREVSIH0gZnJvbSAnLi4vZGF0YS9lZHVjYXRpb24nO1xuaW1wb3J0IHsgRWR1VG9waWNJZCwgSHVkU25hcHNob3QsIExvZ2lzdGljc0xvYWQsIFNhdmVEYXRhLCBTdGFnZUNvbmZpZyB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IHNpZWdlQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBwZXJzaXN0Q2FtcGFpZ25TYXZlIH0gZnJvbSAnLi4vc3RvcmFnZSc7XG5cbmNvbnN0IFRVVE9SSUFMX1NURVBTOiBSZWNvcmQ8bnVtYmVyLCB7IHRhZzogc3RyaW5nOyB0ZXh0OiBzdHJpbmcgfT4gPSB7XG4gIDE6IHtcbiAgICB0YWc6ICdJbnRlcmFjdGl2ZSBUdXRvcmlhbCBcdTIwMjIgU3RlcCAxLzQnLFxuICAgIHRleHQ6ICdSYWlzZSB0aGUgQmFycmVsIEVsZXZhdGlvbiBBbmdsZSB0byBiZXR3ZWVuIDMyXHUwMEIwIGFuZCA0OFx1MDBCMCB1c2luZyB0aGUgc2xpZGVyLCArLy0gYnV0dG9ucywgb3IgZHJhZ2dpbmcgb24gdGhlIGNhbm5vbi4nLFxuICB9LFxuICAyOiB7XG4gICAgdGFnOiAnSW50ZXJhY3RpdmUgVHV0b3JpYWwgXHUyMDIyIFN0ZXAgMi80JyxcbiAgICB0ZXh0OiAnU2V0IENvcm5lZCBQb3dkZXIgQ2hhcmdlIHRvIDYwJVx1MjAxMzgwJS4gV2F0Y2ggdGhlIGRvdHRlZCBibHVlcHJpbnQgYXJjIHJlYWNoIHRvd2FyZCB0aGUgdGltYmVyIHBhbGlzYWRlIScsXG4gIH0sXG4gIDM6IHtcbiAgICB0YWc6ICdJbnRlcmFjdGl2ZSBUdXRvcmlhbCBcdTIwMjIgU3RlcCAzLzQnLFxuICAgIHRleHQ6ICdQcmVzcyBGSVJFIChvciBTcGFjZWJhcikgdG8gbGF1bmNoIGEgY2FzdC1pcm9uIGNhbm5vbmJhbGwuIEF2b2lkIHdlYWsgc2hvdHMgdGhhdCBmYWxsIHNob3J0IGludG8gdGhlIG11ZCEnLFxuICB9LFxuICA0OiB7XG4gICAgdGFnOiAnSW50ZXJhY3RpdmUgVHV0b3JpYWwgXHUyMDIyIFN0ZXAgNC80JyxcbiAgICB0ZXh0OiAnT2JzZXJ2ZSB0aGUgaW1wYWN0ISBCcmVhY2ggYWxsIDMgcmFtcGFydHMgdG8gMTAwJSBiZWZvcmUgeW91ciBTaWVnZSBUZW1wbyBvciBzaG90IHN1cHBseSBydW5zIG91dC4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNjZW5lOiBCYXR0bGVmaWVsZFNjZW5lO1xuICBwcml2YXRlIHNhdmVEYXRhOiBTYXZlRGF0YTtcbiAgcHJpdmF0ZSBzZWxlY3RlZFN0YWdlSWQgPSAxO1xuICBwcml2YXRlIHRvYXN0VGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZWR1UXVldWU6IEVkdVRvcGljSWRbXSA9IFtdO1xuICBwcml2YXRlIGlzRWR1T3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIGlzTWFudWFsTW9kZSA9IGZhbHNlO1xuXG4gIC8vIE94LVRlYW0gbG9naXN0aWNzIGRyYWZ0IHN0YXRlXG4gIHByaXZhdGUgbG9nTG9hZDogTG9naXN0aWNzTG9hZCA9IHsgc2hvdHM6IDExLCBwb3dkZXJLZWdzOiA5LCBnYWJpb25zOiAyIH07XG4gIHByaXZhdGUgbG9nU3RhZ2U6IFN0YWdlQ29uZmlnID0gU1RBR0VTWzFdO1xuXG4gIC8vIEhhcmR3YXJlIGdhbWVwYWQgcG9sbGluZ1xuICBwcml2YXRlIGdhbWVwYWRSYWZJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcHJldkdhbWVwYWRGaXJlID0gZmFsc2U7XG5cbiAgLy8gRE9NIGVsZW1lbnRzXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgdGl0bGVTdGFnZUxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtc3RhZ2UtbGlzdCcpITtcbiAgcHJpdmF0ZSBidG5TdGFydEdhbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSB0aXRsZUNvbnRyb2xIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWNvbnRyb2wtaGludCcpITtcblxuICBwcml2YXRlIHVpTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktbGF5ZXInKSE7XG4gIHByaXZhdGUgaHVkU3RhZ2VOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdGFnZS1uYW1lJykhO1xuICBwcml2YXRlIG1ldGVyQnJlYWNoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGVyLWJyZWFjaCcpITtcbiAgcHJpdmF0ZSB2YWxCcmVhY2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWJyZWFjaCcpITtcbiAgcHJpdmF0ZSBtZXRlclRlbXBvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGVyLXRlbXBvJykhO1xuICBwcml2YXRlIHZhbFRlbXBvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC10ZW1wbycpITtcbiAgcHJpdmF0ZSBtZXRlckhwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGVyLWhwJykhO1xuICBwcml2YXRlIHZhbEhwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1ocCcpITtcbiAgcHJpdmF0ZSB2YWxBbW1vID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1hbW1vJykhO1xuICBwcml2YXRlIHZhbFdpbmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXdpbmQnKSE7XG5cbiAgcHJpdmF0ZSB0dXRvcmlhbEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1iYW5uZXInKSE7XG4gIHByaXZhdGUgdHV0U3RlcFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcC10YWcnKSE7XG4gIHByaXZhdGUgdHV0U3RlcFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXN0ZXAtdGV4dCcpITtcbiAgcHJpdmF0ZSBzdGF0dXNCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdHVzLWJhbm5lcicpITtcblxuICBwcml2YXRlIHNsaWRlckFuZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NsaWRlci1hbmdsZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgdmFsQW5nbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWFuZ2xlJykhO1xuICBwcml2YXRlIHNsaWRlclBvd2RlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzbGlkZXItcG93ZGVyJykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxQb3dkZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXBvd2RlcicpITtcblxuICBwcml2YXRlIGJ0bkZpcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWZpcmUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5HYWJpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdhYmlvbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHN1YkdhYmlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdWItZ2FiaW9uJykhO1xuICBwcml2YXRlIGJ0blJlcG9zaXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlcG9zaXRpb24nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzdWJSZXBvc2l0aW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1Yi1yZXBvc2l0aW9uJykhO1xuICBwcml2YXRlIGJ0blNtb2tlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zbW9rZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHN1YlNtb2tlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1Yi1zbW9rZScpITtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgLy8gTG9naXN0aWNzIG1vZGFsXG4gIHByaXZhdGUgbG9naXN0aWNzTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9naXN0aWNzLW1vZGFsJykhO1xuICBwcml2YXRlIGxvZ1Nob3RWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9nLXNob3QtdmFsJykhO1xuICBwcml2YXRlIGxvZ1Bvd2RlclZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2ctcG93ZGVyLXZhbCcpITtcbiAgcHJpdmF0ZSBsb2dHYWJpb25WYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9nLWdhYmlvbi12YWwnKSE7XG4gIHByaXZhdGUgbG9nV2VpZ2h0VmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvZy13ZWlnaHQtdmFsJykhO1xuICBwcml2YXRlIGxvZ1RyYWN0aW9uVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvZy10cmFjdGlvbi12YWwnKSE7XG4gIHByaXZhdGUgbG9nVGVtcG9WYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9nLXRlbXBvLXZhbCcpITtcblxuICAvLyBFZHUgLyBNYW51YWwgbW9kYWxcbiAgcHJpdmF0ZSBlZHVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtbW9kYWwnKSE7XG4gIHByaXZhdGUgZWR1S2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VkdS1raWNrZXInKSE7XG4gIHByaXZhdGUgbWFudWFsVGFicyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYW51YWwtdGFicycpITtcbiAgcHJpdmF0ZSBlZHVUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtdGl0bGUnKSE7XG4gIHByaXZhdGUgZWR1Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlZHUtYm9keScpITtcbiAgcHJpdmF0ZSBlZHVSZWFsd29ybGQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWR1LXJlYWx3b3JsZCcpITtcblxuICAvLyBSZXN1bHQgbW9kYWxcbiAgcHJpdmF0ZSByZXN1bHRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN1bHQtbW9kYWwnKSE7XG4gIHByaXZhdGUgcmVzS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1raWNrZXInKSE7XG4gIHByaXZhdGUgcmVzVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXRpdGxlJykhO1xuICBwcml2YXRlIHJlc1NlYWxzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1zZWFscycpITtcbiAgcHJpdmF0ZSByZXNEZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1kZXNjJykhO1xuICBwcml2YXRlIHJlc1RlbXBvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy10ZW1wbycpITtcbiAgcHJpdmF0ZSByZXNTaG90cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtc2hvdHMnKSE7XG4gIHByaXZhdGUgcmVzU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXNjb3JlJykhO1xuICBwcml2YXRlIHJlc0RlYnJpZWYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLWRlYnJpZWYnKSE7XG4gIHByaXZhdGUgYnRuUmVzTmV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzLW5leHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcihzY2VuZTogQmF0dGxlZmllbGRTY2VuZSwgc2F2ZURhdGE6IFNhdmVEYXRhKSB7XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIHRoaXMuc2F2ZURhdGEgPSBzYXZlRGF0YTtcbiAgICB0aGlzLnNlbGVjdGVkU3RhZ2VJZCA9IDE7XG5cbiAgICB0aGlzLmFkYXB0Q29udHJvbEhpbnRzKCk7XG4gICAgdGhpcy5yZW5kZXJTdGFnZVBpbGxzKCk7XG4gICAgdGhpcy5iaW5kRG9tRXZlbnRzKCk7XG4gICAgdGhpcy5iaW5kU2NlbmVFdmVudHMoKTtcbiAgICB0aGlzLmJpbmRLZXlib2FyZEFuZEdhbWVwYWQoKTtcbiAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b24oKTtcbiAgfVxuXG4gIHB1YmxpYyBvblNjZW5lUmVhZHkoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydEdhbWUuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJ0blN0YXJ0R2FtZS50ZXh0Q29udGVudCA9ICdCZWdpbiBTaWVnZSc7XG4gIH1cblxuICBwcml2YXRlIGFkYXB0Q29udHJvbEhpbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGlzVG91Y2ggPSB3aW5kb3cubWF0Y2hNZWRpYSgnKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgIGlmIChpc1RvdWNoKSB7XG4gICAgICB0aGlzLnRpdGxlQ29udHJvbEhpbnQudGV4dENvbnRlbnQgPVxuICAgICAgICAnVGFwIHNsaWRlcnMgb3IgZHJhZyBvbiB0aGUgYm9tYmFyZCB0byBhaW0uIFRhcCBGSVJFIHRvIGxhdW5jaC4nO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpdGxlQ29udHJvbEhpbnQudGV4dENvbnRlbnQgPVxuICAgICAgICAnVXNlIHNsaWRlcnMsIGRyYWcgb24gdGhlIGJvbWJhcmQsIG9yIFcvUyAoYW5nbGUpLCBBL0QgKHBvd2RlciksIFNQQUNFIChmaXJlKS4nO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3RhZ2VQaWxscygpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlU3RhZ2VMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgU1RBR0VTKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBgc3RhZ2UtcGlsbCR7c3QuaWQgPT09IHRoaXMuc2VsZWN0ZWRTdGFnZUlkID8gJyBzZWxlY3RlZCcgOiAnJ31gO1xuICAgICAgLy8gQWxsb3cgYWxsIDMgc3RhZ2VzIHNlbGVjdGFibGUgc28gcGxheWVycyAmIHBhcmVudHMvdGVhY2hlcnMgY2FuIGV4cGxvcmUgb3IgcGxheSBzZXF1ZW50aWFsbHlcbiAgICAgIGNvbnN0IHNlYWxzID0gdGhpcy5zYXZlRGF0YS5iZXN0U2VhbHNbc3QuaWRdID8/IDA7XG4gICAgICBjb25zdCBzZWFsU3RyID0gc2VhbHMgPiAwID8gJ1x1MjYwNScucmVwZWF0KHNlYWxzKSArICdcdTI2MDYnLnJlcGVhdCgzIC0gc2VhbHMpIDogJ1VuYnJlYWNoZWQnO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGFnZS1waWxsLW51bVwiPlNUQUdFICR7c3QuaWR9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInN0YWdlLXBpbGwtbmFtZVwiPiR7c3Quc2hvcnROYW1lfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGFnZS1waWxsLXNlYWxzXCI+JHtzZWFsU3RyfTwvc3Bhbj5cbiAgICAgIGA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHNpZWdlQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgc2llZ2VBdWRpby5wbGF5U2Z4KCd1aV9jbGljaycpO1xuICAgICAgICB0aGlzLnNlbGVjdGVkU3RhZ2VJZCA9IHN0LmlkO1xuICAgICAgICB0aGlzLnJlbmRlclN0YWdlUGlsbHMoKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy50aXRsZVN0YWdlTGlzdC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZERvbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0R2FtZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNpZWdlQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpZWdlQXVkaW8ucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMubGF1bmNoU3RhZ2UodGhpcy5zZWxlY3RlZFN0YWdlSWQpO1xuICAgIH0pO1xuXG4gICAgLy8gQW5nbGUgJiBQb3dkZXIgY29udHJvbHNcbiAgICB0aGlzLnNsaWRlckFuZ2xlLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS5zZXRBbmdsZShOdW1iZXIodGhpcy5zbGlkZXJBbmdsZS52YWx1ZSkpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYW5nbGUtbWludXMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgICB0aGlzLnNjZW5lLnNldEFuZ2xlKE51bWJlcih0aGlzLnNsaWRlckFuZ2xlLnZhbHVlKSAtIDIpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYW5nbGUtcGx1cycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNpZWdlQXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgIHRoaXMuc2NlbmUuc2V0QW5nbGUoTnVtYmVyKHRoaXMuc2xpZGVyQW5nbGUudmFsdWUpICsgMik7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNsaWRlclBvd2Rlci5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsICgpID0+IHtcbiAgICAgIHRoaXMuc2NlbmUuc2V0UG93ZGVyKE51bWJlcih0aGlzLnNsaWRlclBvd2Rlci52YWx1ZSkpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcG93ZGVyLW1pbnVzJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc2llZ2VBdWRpby5wbGF5U2Z4KCd1aV9jbGljaycsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgICAgdGhpcy5zY2VuZS5zZXRQb3dkZXIoTnVtYmVyKHRoaXMuc2xpZGVyUG93ZGVyLnZhbHVlKSAtIDMpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcG93ZGVyLXBsdXMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgICB0aGlzLnNjZW5lLnNldFBvd2RlcihOdW1iZXIodGhpcy5zbGlkZXJQb3dkZXIudmFsdWUpICsgMyk7XG4gICAgfSk7XG5cbiAgICAvLyBGaXJlICYgVGFjdGljYWwgQnV0dG9uc1xuICAgIHRoaXMuYnRuRmlyZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNpZWdlQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2NlbmUuZmlyZUJvbWJhcmQoKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bkdhYmlvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2NlbmUuZGVwbG95R2FiaW9uKCk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5SZXBvc2l0aW9uLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS5yZXBvc2l0aW9uQmF0dGVyeSgpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuU21va2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLmRlcGxveVNtb2tlU2NyZWVuKCk7XG4gICAgfSk7XG5cbiAgICAvLyBUb3AgYmFyIGFjdGlvbnNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1hbnVhbCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNpZWdlQXVkaW8ucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMub3BlbkZpZWxkTWFudWFsKCd0cmFqZWN0b3J5Jyk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc2llZ2VBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b24oKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1lbnUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLnNob3dUaXRsZSgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2tpcC10dXQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLnNhdmVEYXRhLnR1dG9yaWFsQ29tcGxldGVkID0gdHJ1ZTtcbiAgICAgIHZvaWQgcGVyc2lzdENhbXBhaWduU2F2ZSh0aGlzLnNhdmVEYXRhKTtcbiAgICAgIHRoaXMuc2NlbmUuc2tpcFR1dG9yaWFsKCk7XG4gICAgfSk7XG5cbiAgICAvLyBMb2dpc3RpY3MgbW9kYWwgc3RlcHBlcnNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9nLXNob3QtbWludXMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmFkanVzdExvZygnc2hvdHMnLCAtMSwgNiwgMTUpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9nLXNob3QtcGx1cycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWRqdXN0TG9nKCdzaG90cycsIDEsIDYsIDE1KSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvZy1wb3dkZXItbWludXMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmFkanVzdExvZygncG93ZGVyS2VncycsIC0xLCA0LCAxNSkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2ctcG93ZGVyLXBsdXMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmFkanVzdExvZygncG93ZGVyS2VncycsIDEsIDQsIDE1KSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvZy1nYWJpb24tbWludXMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmFkanVzdExvZygnZ2FiaW9ucycsIC0xLCAwLCA0KSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvZy1nYWJpb24tcGx1cycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWRqdXN0TG9nKCdnYWJpb25zJywgMSwgMCwgNCkpO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sYXVuY2gtbWFyY2gnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLmxvZ2lzdGljc01vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zY2VuZS5zZXRNb2RhbFBhdXNlZChmYWxzZSk7XG4gICAgICB0aGlzLnNjZW5lLmJlZ2luT3hNYXJjaCh0aGlzLmxvZ0xvYWQpO1xuICAgIH0pO1xuXG4gICAgLy8gRWR1IG1vZGFsIGNsb3NlXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lZHUtY2xvc2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlRWR1TW9kYWwoKTtcbiAgICB9KTtcblxuICAgIC8vIFJlc3VsdCBtb2RhbCBhY3Rpb25zXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXMtcmV0cnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzaWVnZUF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLnJlc3VsdE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5sYXVuY2hTdGFnZSh0aGlzLnNlbGVjdGVkU3RhZ2VJZCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXMtbWVudScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNpZWdlQXVkaW8ucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMucmVzdWx0TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNob3dUaXRsZSgpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuUmVzTmV4dC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNpZWdlQXVkaW8ucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMucmVzdWx0TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICBjb25zdCBuZXh0SWQgPSBNYXRoLm1pbigzLCB0aGlzLnNlbGVjdGVkU3RhZ2VJZCArIDEpO1xuICAgICAgdGhpcy5zZWxlY3RlZFN0YWdlSWQgPSBuZXh0SWQ7XG4gICAgICB0aGlzLmxhdW5jaFN0YWdlKG5leHRJZCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFkanVzdExvZyhmaWVsZDoga2V5b2YgTG9naXN0aWNzTG9hZCwgZGVsdGE6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogdm9pZCB7XG4gICAgc2llZ2VBdWRpby5wbGF5U2Z4KCd1aV9jbGljaycsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgIHRoaXMubG9nTG9hZFtmaWVsZF0gPSBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgdGhpcy5sb2dMb2FkW2ZpZWxkXSArIGRlbHRhKSk7XG4gICAgdGhpcy5yZW5kZXJMb2dpc3RpY3NTdW1tYXJ5KCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckxvZ2lzdGljc1N1bW1hcnkoKTogdm9pZCB7XG4gICAgdGhpcy5sb2dTaG90VmFsLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMubG9nTG9hZC5zaG90cyk7XG4gICAgdGhpcy5sb2dQb3dkZXJWYWwudGV4dENvbnRlbnQgPSBTdHJpbmcodGhpcy5sb2dMb2FkLnBvd2RlcktlZ3MpO1xuICAgIHRoaXMubG9nR2FiaW9uVmFsLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMubG9nTG9hZC5nYWJpb25zKTtcblxuICAgIGNvbnN0IHRvdGFsV2VpZ2h0ID1cbiAgICAgIHRoaXMubG9nTG9hZC5zaG90cyAqIDQ1ICsgdGhpcy5sb2dMb2FkLnBvd2RlcktlZ3MgKiAyMiArIHRoaXMubG9nTG9hZC5nYWJpb25zICogNjA7XG4gICAgY29uc3QgbXVkUGVuYWx0eSA9IE1hdGgubWF4KDAsICh0b3RhbFdlaWdodCAtIDUyMCkgLyAxMDApICogKDMuNSAqIHRoaXMubG9nU3RhZ2UubXVkRGVwdGgpO1xuICAgIGNvbnN0IG1hcmNoVGltZUNvc3QgPSBNYXRoLnJvdW5kKDQgKyBtdWRQZW5hbHR5KTtcblxuICAgIHRoaXMubG9nV2VpZ2h0VmFsLnRleHRDb250ZW50ID0gYCR7dG90YWxXZWlnaHR9IGtnYDtcbiAgICB0aGlzLmxvZ1RlbXBvVmFsLnRleHRDb250ZW50ID0gYC0ke21hcmNoVGltZUNvc3R9cyBtYXJjaGA7XG5cbiAgICBpZiAodG90YWxXZWlnaHQgPD0gNjQwKSB7XG4gICAgICB0aGlzLmxvZ1RyYWN0aW9uVmFsLnRleHRDb250ZW50ID0gJ1N3aWZ0JztcbiAgICAgIHRoaXMubG9nVHJhY3Rpb25WYWwuc3R5bGUuY29sb3IgPSAnIzRkNjIzYic7XG4gICAgfSBlbHNlIGlmICh0b3RhbFdlaWdodCA8PSA4MjApIHtcbiAgICAgIHRoaXMubG9nVHJhY3Rpb25WYWwudGV4dENvbnRlbnQgPSAnQmFsYW5jZWQnO1xuICAgICAgdGhpcy5sb2dUcmFjdGlvblZhbC5zdHlsZS5jb2xvciA9ICcjYjU3NjJlJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5sb2dUcmFjdGlvblZhbC50ZXh0Q29udGVudCA9ICdCb2dnZWQgRG93bic7XG4gICAgICB0aGlzLmxvZ1RyYWN0aW9uVmFsLnN0eWxlLmNvbG9yID0gJyM5OTJlMjUnO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBsYXVuY2hTdGFnZShzdGFnZUlkOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkU3RhZ2VJZCA9IHN0YWdlSWQ7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5yZXN1bHRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5zY2VuZS5zZXRNb2RhbFBhdXNlZChmYWxzZSk7XG4gICAgdGhpcy5zY2VuZS5zdGFydFN0YWdlKHN0YWdlSWQsICF0aGlzLnNhdmVEYXRhLnR1dG9yaWFsQ29tcGxldGVkKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VGl0bGUoKTogdm9pZCB7XG4gICAgdGhpcy5sb2dpc3RpY3NNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVkdU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMucmVzdWx0TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2NlbmUucmV0dXJuVG9UaXRsZSgpO1xuICAgIHRoaXMucmVuZGVyU3RhZ2VQaWxscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU2NlbmVFdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZS5ldmVudHNCdXMub24oJ3NjZW5lLXJlYWR5JywgKCkgPT4gdGhpcy5vblNjZW5lUmVhZHkoKSk7XG4gICAgdGhpcy5zY2VuZS5ldmVudHNCdXMub24oJ2h1ZC11cGRhdGUnLCAoc25hcDogSHVkU25hcHNob3QpID0+IHRoaXMucmVuZGVySHVkKHNuYXApKTtcbiAgICB0aGlzLnNjZW5lLmV2ZW50c0J1cy5vbignc3RhdHVzLXRvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcblxuICAgIHRoaXMuc2NlbmUuZXZlbnRzQnVzLm9uKCdvcGVuLWxvZ2lzdGljcycsIChzdGFnZTogU3RhZ2VDb25maWcpID0+IHtcbiAgICAgIHRoaXMubG9nU3RhZ2UgPSBzdGFnZTtcbiAgICAgIHRoaXMubG9nTG9hZCA9IHtcbiAgICAgICAgc2hvdHM6IHN0YWdlLmRlZmF1bHRTaG90cyxcbiAgICAgICAgcG93ZGVyS2Vnczogc3RhZ2UuZGVmYXVsdFBvd2RlcktlZ3MsXG4gICAgICAgIGdhYmlvbnM6IHN0YWdlLmRlZmF1bHRHYWJpb25zLFxuICAgICAgfTtcbiAgICAgIHRoaXMucmVuZGVyTG9naXN0aWNzU3VtbWFyeSgpO1xuICAgICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5sb2dpc3RpY3NNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2NlbmUuc2V0TW9kYWxQYXVzZWQodHJ1ZSk7XG4gICAgICB0aGlzLnF1ZXVlRWR1SWZOZXcoJ211ZF9sb2dpc3RpY3MnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2NlbmUuZXZlbnRzQnVzLm9uKCdzdGFnZS1wbGF5aW5nJywgKHBheWxvYWQ6IHsgc3RhZ2U6IFN0YWdlQ29uZmlnOyB0dXRvcmlhbFN0ZXA6IG51bWJlciB9KSA9PiB7XG4gICAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnVwZGF0ZVR1dG9yaWFsQmFubmVyKHBheWxvYWQudHV0b3JpYWxTdGVwKTtcbiAgICAgIGlmIChwYXlsb2FkLnN0YWdlLmlkID09PSAyKSB7XG4gICAgICAgIHRoaXMucXVldWVFZHVJZk5ldygnZ2FiaW9ucycpO1xuICAgICAgICB0aGlzLnF1ZXVlRWR1SWZOZXcoJ3JlcG9zaXRpb24nKTtcbiAgICAgIH0gZWxzZSBpZiAocGF5bG9hZC5zdGFnZS5pZCA9PT0gMykge1xuICAgICAgICB0aGlzLnF1ZXVlRWR1SWZOZXcoJ3Ntb2tlJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnNjZW5lLmV2ZW50c0J1cy5vbigndHV0b3JpYWwtc3RlcCcsIChzdGVwOiBudW1iZXIpID0+IHtcbiAgICAgIHRoaXMudXBkYXRlVHV0b3JpYWxCYW5uZXIoc3RlcCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNjZW5lLmV2ZW50c0J1cy5vbigndHV0b3JpYWwtY29tcGxldGVkJywgKCkgPT4ge1xuICAgICAgdGhpcy5zYXZlRGF0YS50dXRvcmlhbENvbXBsZXRlZCA9IHRydWU7XG4gICAgICB2b2lkIHBlcnNpc3RDYW1wYWlnblNhdmUodGhpcy5zYXZlRGF0YSk7XG4gICAgICB0aGlzLnVwZGF0ZVR1dG9yaWFsQmFubmVyKDApO1xuICAgICAgdGhpcy5xdWV1ZUVkdUlmTmV3KCdjb3JuaW5nJyk7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnVHV0b3JpYWwgY29tcGxldGUhIEtlZXAgZmlyaW5nIHRvIGJyZWFjaCBhbGwgZm9ydGlmaWNhdGlvbnMuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNjZW5lLmV2ZW50c0J1cy5vbihcbiAgICAgICdzdGFnZS12aWN0b3J5JyxcbiAgICAgIChkYXRhOiB7IHN0YWdlOiBTdGFnZUNvbmZpZzsgc2VhbHM6IG51bWJlcjsgc2NvcmU6IG51bWJlcjsgdGVtcG9SZW1haW5pbmc6IG51bWJlcjsgc2hvdHNGaXJlZDogbnVtYmVyIH0pID0+IHtcbiAgICAgICAgY29uc3QgcHJldlNlYWxzID0gdGhpcy5zYXZlRGF0YS5iZXN0U2VhbHNbZGF0YS5zdGFnZS5pZF0gPz8gMDtcbiAgICAgICAgdGhpcy5zYXZlRGF0YS5iZXN0U2VhbHNbZGF0YS5zdGFnZS5pZF0gPSBNYXRoLm1heChwcmV2U2VhbHMsIGRhdGEuc2VhbHMpO1xuICAgICAgICB0aGlzLnNhdmVEYXRhLnVubG9ja2VkU3RhZ2UgPSBNYXRoLm1heCh0aGlzLnNhdmVEYXRhLnVubG9ja2VkU3RhZ2UsIE1hdGgubWluKDMsIGRhdGEuc3RhZ2UuaWQgKyAxKSk7XG4gICAgICAgIHRoaXMuc2F2ZURhdGEuYmVzdFNjb3JlID0gTWF0aC5tYXgodGhpcy5zYXZlRGF0YS5iZXN0U2NvcmUsIGRhdGEuc2NvcmUpO1xuICAgICAgICB2b2lkIHBlcnNpc3RDYW1wYWlnblNhdmUodGhpcy5zYXZlRGF0YSk7XG5cbiAgICAgICAgdGhpcy5yZXNLaWNrZXIudGV4dENvbnRlbnQgPSBgVmljdG9yeSBcdTIwMjIgJHtkYXRhLnN0YWdlLm5hbWV9YDtcbiAgICAgICAgdGhpcy5yZXNUaXRsZS50ZXh0Q29udGVudCA9ICdGb3J0aWZpY2F0aW9uIEJyZWFjaGVkISc7XG4gICAgICAgIHRoaXMucmVzU2VhbHMudGV4dENvbnRlbnQgPSAnXHUyNjA1Jy5yZXBlYXQoZGF0YS5zZWFscykgKyAnXHUyNjA2Jy5yZXBlYXQoMyAtIGRhdGEuc2VhbHMpO1xuICAgICAgICB0aGlzLnJlc0Rlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAgIGRhdGEuc3RhZ2UuaWQgPCAzXG4gICAgICAgICAgICA/ICdZb3VyIGJvbWJhcmQgYmF0dGVyeSBzaGF0dGVyZWQgdGhlIHJhbXBhcnRzIHdoaWxlIHByZXNlcnZpbmcgc2llZ2UgdGVtcG8uIEFkdmFuY2UgdGhlIGFydGlsbGVyeSB0cmFpbiEnXG4gICAgICAgICAgICA6ICdNYXN0ZXIgb2YgQXJ0aWxsZXJ5ISBZb3UgaGF2ZSBicmVhY2hlZCBhbGwgdGhyZWUgZm9ydGlmaWNhdGlvbnMgYW5kIGNvbXBsZXRlZCB0aGUgMTQ1MyBzaWVnZSBjYW1wYWlnbiEnO1xuICAgICAgICB0aGlzLnJlc1RlbXBvLnRleHRDb250ZW50ID0gYCR7ZGF0YS50ZW1wb1JlbWFpbmluZ31zYDtcbiAgICAgICAgdGhpcy5yZXNTaG90cy50ZXh0Q29udGVudCA9IFN0cmluZyhkYXRhLnNob3RzRmlyZWQpO1xuICAgICAgICB0aGlzLnJlc1Njb3JlLnRleHRDb250ZW50ID0gU3RyaW5nKGRhdGEuc2NvcmUpO1xuICAgICAgICB0aGlzLnJlc0RlYnJpZWYudGV4dENvbnRlbnQgPSBkYXRhLnN0YWdlLmRlYnJpZWY7XG4gICAgICAgIHRoaXMuYnRuUmVzTmV4dC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBkYXRhLnN0YWdlLmlkID49IDMpO1xuICAgICAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIHRoaXMucmVzdWx0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB9XG4gICAgKTtcblxuICAgIHRoaXMuc2NlbmUuZXZlbnRzQnVzLm9uKFxuICAgICAgJ3N0YWdlLWRlZmVhdCcsXG4gICAgICAoZGF0YTogeyBzdGFnZTogU3RhZ2VDb25maWc7IHJlYXNvbjogc3RyaW5nOyBzY29yZTogbnVtYmVyOyB0ZW1wb1JlbWFpbmluZzogbnVtYmVyOyBzaG90c0ZpcmVkOiBudW1iZXIgfSkgPT4ge1xuICAgICAgICB0aGlzLnJlc0tpY2tlci50ZXh0Q29udGVudCA9IGBTaWVnZSBIYWx0ZWQgXHUyMDIyICR7ZGF0YS5zdGFnZS5uYW1lfWA7XG4gICAgICAgIHRoaXMucmVzVGl0bGUudGV4dENvbnRlbnQgPSAnQXNzYXVsdCBTdGFsbGVkJztcbiAgICAgICAgdGhpcy5yZXNTZWFscy50ZXh0Q29udGVudCA9ICdcdTI2MDZcdTI2MDZcdTI2MDYnO1xuICAgICAgICB0aGlzLnJlc0Rlc2MudGV4dENvbnRlbnQgPSBkYXRhLnJlYXNvbjtcbiAgICAgICAgdGhpcy5yZXNUZW1wby50ZXh0Q29udGVudCA9IGAke2RhdGEudGVtcG9SZW1haW5pbmd9c2A7XG4gICAgICAgIHRoaXMucmVzU2hvdHMudGV4dENvbnRlbnQgPSBTdHJpbmcoZGF0YS5zaG90c0ZpcmVkKTtcbiAgICAgICAgdGhpcy5yZXNTY29yZS50ZXh0Q29udGVudCA9IFN0cmluZyhkYXRhLnNjb3JlKTtcbiAgICAgICAgdGhpcy5yZXNEZWJyaWVmLnRleHRDb250ZW50ID1cbiAgICAgICAgICAnVGlwOiBXYXRjaCB0aGUgZG90dGVkIHRyYWplY3RvcnkgYXJjIGFuZCB3aW5kIGFycm93LiBLZWVwIHNob3RzIG91dCBvZiB0aGUgbXVkLCBhbmQgZGVwbG95IGdhYmlvbnMgb3IgcmVwb3NpdGlvbiBiZWZvcmUgZW5lbXkgZmlyZSBsYW5kcyEnO1xuICAgICAgICB0aGlzLmJ0blJlc05leHQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIHRoaXMudWlMYXllci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgdGhpcy5yZXN1bHRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIH1cbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBxdWV1ZUVkdUlmTmV3KGlkOiBFZHVUb3BpY0lkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2F2ZURhdGEuc2VlblRvcGljcy5pbmNsdWRlcyhpZCkpIHJldHVybjtcbiAgICB0aGlzLnNhdmVEYXRhLnNlZW5Ub3BpY3MucHVzaChpZCk7XG4gICAgdm9pZCBwZXJzaXN0Q2FtcGFpZ25TYXZlKHRoaXMuc2F2ZURhdGEpO1xuICAgIHRoaXMuZWR1UXVldWUucHVzaChpZCk7XG4gICAgaWYgKCF0aGlzLmlzRWR1T3BlbiAmJiB0aGlzLmxvZ2lzdGljc01vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgIHRoaXMucG9wTmV4dEVkdSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcG9wTmV4dEVkdSgpOiB2b2lkIHtcbiAgICBjb25zdCBuZXh0ID0gdGhpcy5lZHVRdWV1ZS5zaGlmdCgpO1xuICAgIGlmICghbmV4dCkgcmV0dXJuO1xuICAgIHRoaXMuaXNNYW51YWxNb2RlID0gZmFsc2U7XG4gICAgdGhpcy5pc0VkdU9wZW4gPSB0cnVlO1xuICAgIHRoaXMubWFudWFsVGFicy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVkdUtpY2tlci50ZXh0Q29udGVudCA9IFwiTWFzdGVyJ3MgRmllbGQgTWFudWFsIFx1MjAyMiBOZXcgQ29uY2VwdFwiO1xuICAgIHRoaXMucmVuZGVyRWR1VG9waWMobmV4dCk7XG4gICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWR1TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5zY2VuZS5zZXRNb2RhbFBhdXNlZCh0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgb3BlbkZpZWxkTWFudWFsKGluaXRpYWxUb3BpYzogRWR1VG9waWNJZCk6IHZvaWQge1xuICAgIHRoaXMuaXNNYW51YWxNb2RlID0gdHJ1ZTtcbiAgICB0aGlzLmlzRWR1T3BlbiA9IHRydWU7XG4gICAgdGhpcy5lZHVLaWNrZXIudGV4dENvbnRlbnQgPSBcIk1hc3RlcidzIEZpZWxkIE1hbnVhbCBcdTIwMjIgUmVmZXJlbmNlIEd1aWRlXCI7XG4gICAgdGhpcy5tYW51YWxUYWJzLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMubWFudWFsVGFicy5pbm5lckhUTUwgPSAnJztcblxuICAgIGZvciAoY29uc3QgdGlkIG9mIEVEVV9UT1BJQ19PUkRFUikge1xuICAgICAgY29uc3QgdCA9IEVEVV9UT1BJQ1NbdGlkXTtcbiAgICAgIGNvbnN0IHRhYiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgdGFiLmNsYXNzTmFtZSA9IGBtYW51YWwtdGFiJHt0aWQgPT09IGluaXRpYWxUb3BpYyA/ICcgYWN0aXZlJyA6ICcnfWA7XG4gICAgICB0YWIudGV4dENvbnRlbnQgPSB0LnNob3J0TGFiZWw7XG4gICAgICB0YWIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHNpZWdlQXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgICAgdGhpcy5tYW51YWxUYWJzLnF1ZXJ5U2VsZWN0b3JBbGwoJy5tYW51YWwtdGFiJykuZm9yRWFjaCgoZWwpID0+IGVsLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpKTtcbiAgICAgICAgdGFiLmNsYXNzTGlzdC5hZGQoJ2FjdGl2ZScpO1xuICAgICAgICB0aGlzLnJlbmRlckVkdVRvcGljKHRpZCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMubWFudWFsVGFicy5hcHBlbmRDaGlsZCh0YWIpO1xuICAgIH1cblxuICAgIHRoaXMucmVuZGVyRWR1VG9waWMoaW5pdGlhbFRvcGljKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5lZHVNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnNjZW5lLnNldE1vZGFsUGF1c2VkKHRydWUpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFZHVUb3BpYyhpZDogRWR1VG9waWNJZCk6IHZvaWQge1xuICAgIGNvbnN0IHQgPSBFRFVfVE9QSUNTW2lkXTtcbiAgICB0aGlzLmVkdVRpdGxlLnRleHRDb250ZW50ID0gdC50aXRsZTtcbiAgICB0aGlzLmVkdUJvZHkudGV4dENvbnRlbnQgPSB0LmJvZHk7XG4gICAgdGhpcy5lZHVSZWFsd29ybGQudGV4dENvbnRlbnQgPSB0LnJlYWxXb3JsZDtcbiAgfVxuXG4gIHByaXZhdGUgY2xvc2VFZHVNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmVkdU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaXNFZHVPcGVuID0gZmFsc2U7XG4gICAgaWYgKCF0aGlzLmlzTWFudWFsTW9kZSAmJiB0aGlzLmVkdVF1ZXVlLmxlbmd0aCA+IDAgJiYgdGhpcy5sb2dpc3RpY3NNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICB0aGlzLnBvcE5leHRFZHUoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubG9naXN0aWNzTW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zY2VuZS5zZXRNb2RhbFBhdXNlZChmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVUdXRvcmlhbEJhbm5lcihzdGVwOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBpbmZvID0gVFVUT1JJQUxfU1RFUFNbc3RlcF07XG4gICAgaWYgKCFpbmZvKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnR1dFN0ZXBUYWcudGV4dENvbnRlbnQgPSBpbmZvLnRhZztcbiAgICB0aGlzLnR1dFN0ZXBUZXh0LnRleHRDb250ZW50ID0gaW5mby50ZXh0O1xuICAgIHRoaXMudHV0b3JpYWxCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3RhdHVzQmFubmVyLnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMuc3RhdHVzQmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZW91dCAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZW91dCk7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5zdGF0dXNCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSwgMzQwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckh1ZChzOiBIdWRTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMuaHVkU3RhZ2VOYW1lLnRleHRDb250ZW50ID0gZ2V0U3RhZ2VCeUlkKHMuc3RhZ2VJZCkuc2hvcnROYW1lO1xuICAgIHRoaXMubWV0ZXJCcmVhY2guc3R5bGUud2lkdGggPSBgJHtzLmJyZWFjaFBjdH0lYDtcbiAgICB0aGlzLnZhbEJyZWFjaC50ZXh0Q29udGVudCA9IGAke3MuYnJlYWNoUGN0fSVgO1xuXG4gICAgY29uc3QgdGVtcG9QY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIChzLnRlbXBvUmVtYWluaW5nIC8gcy50ZW1wb01heCkgKiAxMDApKTtcbiAgICB0aGlzLm1ldGVyVGVtcG8uc3R5bGUud2lkdGggPSBgJHt0ZW1wb1BjdH0lYDtcbiAgICB0aGlzLnZhbFRlbXBvLnRleHRDb250ZW50ID0gYCR7TWF0aC5jZWlsKHMudGVtcG9SZW1haW5pbmcpfXNgO1xuXG4gICAgY29uc3QgaHBQY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIChzLmJhdHRlcnlIcCAvIHMuYmF0dGVyeU1heEhwKSAqIDEwMCkpO1xuICAgIHRoaXMubWV0ZXJIcC5zdHlsZS53aWR0aCA9IGAke2hwUGN0fSVgO1xuICAgIHRoaXMudmFsSHAudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKGhwUGN0KX0lYDtcblxuICAgIHRoaXMudmFsQW1tby50ZXh0Q29udGVudCA9IFN0cmluZyhzLmFtbW8pO1xuICAgIHRoaXMudmFsV2luZC50ZXh0Q29udGVudCA9IHMud2luZEFjYyA8IDAgPyBgXHUyMTkwJHtNYXRoLmFicyhzLndpbmRBY2MpfWAgOiBgXHUyMTkyJHtzLndpbmRBY2N9YDtcblxuICAgIHRoaXMuc2xpZGVyQW5nbGUudmFsdWUgPSBTdHJpbmcocy5hbmdsZURlZyk7XG4gICAgdGhpcy52YWxBbmdsZS50ZXh0Q29udGVudCA9IGAke3MuYW5nbGVEZWd9XHUwMEIwYDtcbiAgICB0aGlzLnNsaWRlclBvd2Rlci52YWx1ZSA9IFN0cmluZyhzLnBvd2RlclBjdCk7XG4gICAgdGhpcy52YWxQb3dkZXIudGV4dENvbnRlbnQgPSBgJHtzLnBvd2RlclBjdH0lYDtcblxuICAgIGNvbnN0IGNhbkFjdCA9IHMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuaXNFZHVPcGVuO1xuICAgIHRoaXMuYnRuRmlyZS5kaXNhYmxlZCA9ICFjYW5BY3QgfHwgcy5pc0ZpcmluZyB8fCBzLmFtbW8gPD0gMDtcblxuICAgIHRoaXMuYnRuR2FiaW9uLmRpc2FibGVkID0gIWNhbkFjdCB8fCAhcy51bmxvY2tzR2FiaW9ucyB8fCBzLmdhYmlvbnMgPD0gMDtcbiAgICB0aGlzLnN1YkdhYmlvbi50ZXh0Q29udGVudCA9IHMudW5sb2Nrc0dhYmlvbnMgPyBgeCR7cy5nYWJpb25zfWAgOiAnU3RhZ2UgMic7XG5cbiAgICB0aGlzLmJ0blJlcG9zaXRpb24uZGlzYWJsZWQgPSAhY2FuQWN0IHx8ICFzLnVubG9ja3NSZXBvc2l0aW9uIHx8IHMucmVwb3NpdGlvbkNvb2xkb3duID4gMDtcbiAgICB0aGlzLnN1YlJlcG9zaXRpb24udGV4dENvbnRlbnQgPSAhcy51bmxvY2tzUmVwb3NpdGlvblxuICAgICAgPyAnU3RhZ2UgMidcbiAgICAgIDogcy5yZXBvc2l0aW9uQ29vbGRvd24gPiAwXG4gICAgICA/IGAke01hdGguY2VpbChzLnJlcG9zaXRpb25Db29sZG93bil9c2BcbiAgICAgIDogJ1JlYWR5JztcblxuICAgIHRoaXMuYnRuU21va2UuZGlzYWJsZWQgPSAhY2FuQWN0IHx8ICFzLnVubG9ja3NTbW9rZSB8fCBzLnNtb2tlQ2hhcmdlcyA8PSAwO1xuICAgIHRoaXMuc3ViU21va2UudGV4dENvbnRlbnQgPSAhcy51bmxvY2tzU21va2VcbiAgICAgID8gJ1N0YWdlIDMnXG4gICAgICA6IHMuc21va2VBY3RpdmVUdXJucyA+IDBcbiAgICAgID8gYEFjdGl2ZSAoJHtzLnNtb2tlQWN0aXZlVHVybnN9KWBcbiAgICAgIDogYHgke3Muc21va2VDaGFyZ2VzfWA7XG5cbiAgICBpZiAocy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLmVkdVF1ZXVlLmxlbmd0aCA+IDAgJiYgIXRoaXMuaXNFZHVPcGVuICYmIHRoaXMubG9naXN0aWNzTW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgdGhpcy5wb3BOZXh0RWR1KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVNdXRlQnV0dG9uKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHNpZWdlQXVkaW8uaXNNdXRlZCgpID8gJ011dGVkJyA6ICdTRlgnO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kS2V5Ym9hcmRBbmRHYW1lcGFkKCk6IHZvaWQge1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLmlzRWR1T3BlbiAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICdFc2NhcGUnKSkge1xuICAgICAgICB0aGlzLmNsb3NlRWR1TW9kYWwoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc25hcCA9IHRoaXMuc2NlbmUuZ2V0SHVkU25hcHNob3QoKTtcbiAgICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuaXNFZHVPcGVuKSByZXR1cm47XG5cbiAgICAgIGlmIChlLmtleSA9PT0gJ0Fycm93VXAnIHx8IGUua2V5ID09PSAndycgfHwgZS5rZXkgPT09ICdXJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc2NlbmUuc2V0QW5nbGUoc25hcC5hbmdsZURlZyArIDEpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93RG93bicgfHwgZS5rZXkgPT09ICdzJyB8fCBlLmtleSA9PT0gJ1MnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zY2VuZS5zZXRBbmdsZShzbmFwLmFuZ2xlRGVnIC0gMSk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnQXJyb3dSaWdodCcgfHwgZS5rZXkgPT09ICdkJyB8fCBlLmtleSA9PT0gJ0QnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zY2VuZS5zZXRQb3dkZXIoc25hcC5wb3dkZXJQY3QgKyAyKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdBcnJvd0xlZnQnIHx8IGUua2V5ID09PSAnYScgfHwgZS5rZXkgPT09ICdBJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc2NlbmUuc2V0UG93ZGVyKHNuYXAucG93ZGVyUGN0IC0gMik7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnICcgfHwgZS5rZXkgPT09ICdFbnRlcicpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzaWVnZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2NlbmUuZmlyZUJvbWJhcmQoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdnJyB8fCBlLmtleSA9PT0gJ0cnKSB7XG4gICAgICAgIHRoaXMuc2NlbmUuZGVwbG95R2FiaW9uKCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAncicgfHwgZS5rZXkgPT09ICdSJykge1xuICAgICAgICB0aGlzLnNjZW5lLnJlcG9zaXRpb25CYXR0ZXJ5KCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAncScgfHwgZS5rZXkgPT09ICdRJykge1xuICAgICAgICB0aGlzLnNjZW5lLmRlcGxveVNtb2tlU2NyZWVuKCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnbScgfHwgZS5rZXkgPT09ICdNJykge1xuICAgICAgICBzaWVnZUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBIYXJkd2FyZSBnYW1lcGFkIHN1cHBvcnQgdmlhIG5hdmlnYXRvci5nZXRHYW1lcGFkcygpXG4gICAgY29uc3QgcG9sbEdhbWVwYWQgPSAoKSA9PiB7XG4gICAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzPy4oKTtcbiAgICAgIGNvbnN0IHBhZCA9IHBhZHM/LlswXTtcbiAgICAgIGlmIChwYWQpIHtcbiAgICAgICAgY29uc3Qgc25hcCA9IHRoaXMuc2NlbmUuZ2V0SHVkU25hcHNob3QoKTtcbiAgICAgICAgaWYgKHNuYXAuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuaXNFZHVPcGVuKSB7XG4gICAgICAgICAgY29uc3QgbHkgPSBwYWQuYXhlc1sxXSA/PyAwO1xuICAgICAgICAgIGNvbnN0IGx4ID0gcGFkLmF4ZXNbMF0gPz8gMDtcbiAgICAgICAgICBpZiAoTWF0aC5hYnMobHkpID4gMC4zNSkge1xuICAgICAgICAgICAgdGhpcy5zY2VuZS5zZXRBbmdsZShzbmFwLmFuZ2xlRGVnIC0gTWF0aC5zaWduKGx5KSAqIDAuNik7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChNYXRoLmFicyhseCkgPiAwLjM1KSB7XG4gICAgICAgICAgICB0aGlzLnNjZW5lLnNldFBvd2RlcihzbmFwLnBvd2RlclBjdCArIE1hdGguc2lnbihseCkgKiAwLjgpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBmaXJlUHJlc3NlZCA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMF0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbN10/LnByZXNzZWQpO1xuICAgICAgICAgIGlmIChmaXJlUHJlc3NlZCAmJiAhdGhpcy5wcmV2R2FtZXBhZEZpcmUpIHtcbiAgICAgICAgICAgIHNpZWdlQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgICAgIHRoaXMuc2NlbmUuZmlyZUJvbWJhcmQoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5wcmV2R2FtZXBhZEZpcmUgPSBmaXJlUHJlc3NlZDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5nYW1lcGFkUmFmSWQgPSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKHBvbGxHYW1lcGFkKTtcbiAgICB9O1xuICAgIHRoaXMuZ2FtZXBhZFJhZklkID0gd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZShwb2xsR2FtZXBhZCk7XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5nYW1lcGFkUmFmSWQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jYW5jZWxBbmltYXRpb25GcmFtZSh0aGlzLmdhbWVwYWRSYWZJZCk7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxHQUFHLFFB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QUFBLFVBQ0wsUUFBUSxLQUFLO0FBQUEsVUFDYixPQUFPLEtBQUs7QUFBQSxVQUNaLE9BQU8sS0FBSyxLQUFLLEtBQUssWUFBWSxFQUFFO0FBQUEsVUFDcEMsU0FBUyxLQUFLO0FBQUEsVUFDZCxXQUFXLEtBQUs7QUFBQSxVQUNoQixnQkFBZ0IsS0FBSyxNQUFNLEtBQUssY0FBYztBQUFBLFVBQzlDLE1BQU0sS0FBSztBQUFBLFVBQ1gsVUFBVSxLQUFLO0FBQUEsVUFDZixXQUFXLEtBQUs7QUFBQSxVQUNoQixRQUFRLGlCQUFpQixtQkFBbUI7QUFBQSxRQUM5QztBQUFBLE1BQ0Y7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsMkJBQWlCLGVBQWUsRUFBRTtBQUFBLFFBQ3BDO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLHlCQUFpQixlQUFlLElBQUk7QUFBQSxNQUN0QztBQUFBLE1BQ0EsU0FBUztBQUNQLHlCQUFpQixlQUFlLEtBQUs7QUFBQSxNQUN2QztBQUFBLE1BQ0EsV0FBVyxTQUFpQjtBQUMxQixZQUFJLFlBQVksT0FBTztBQUFBLE1BQ3pCO0FBQUEsTUFDQSxPQUFPO0FBQ0wseUJBQWlCLFlBQVk7QUFBQSxNQUMvQjtBQUFBLElBQ0Y7QUFFQSxTQUFLO0FBQUEsRUFDUDtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
