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

  // ../tmp/pf-build-phaser-shim-WZlyBm/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-WZlyBm/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/education.ts
  var MONTH_NAMES = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  var GLOSSARY_TERMS = [
    {
      term: "Maritime Factor",
      definition: "A trusted merchant manager who coordinates ships, warehouses, and trade payments across distant ports."
    },
    {
      term: "Monsoon",
      definition: "A seasonal wind that reverses direction twice a year. Sailors timed Indian Ocean and Red Sea voyages to ride these winds like a natural highway."
    },
    {
      term: "Dhow",
      definition: "A fast wooden sailing ship with a triangular lateen sail, ideal for catching Red Sea and Indian Ocean monsoon winds."
    },
    {
      term: "Caravan",
      definition: "A group of traders and pack camels traveling together across the desert for safety, carrying spices from Red Sea ports to the Nile."
    },
    {
      term: "Riverboat (Felucca)",
      definition: "A sleek wooden Nile cargo boat that carries spices and silk north along the river current toward Cairo and Alexandria."
    },
    {
      term: "Customhouse",
      definition: "An official harbor building where clerks weigh incoming goods, inspect quality, and collect trade taxes before cargo enters the market."
    },
    {
      term: "Tariff / Duty",
      definition: "A government tax collected on imported or exported goods at a customhouse. Fatimid Cairo funded schools, fleets, and roads with these duties."
    },
    {
      term: "Jettison",
      definition: "Deliberately tossing lower-value cargo overboard during a storm so a ship floats higher, moves faster, and saves its most precious goods."
    },
    {
      term: "Annual Ledger",
      definition: "A yearly accounting record that subtracts all business expenses (charters, wages, duties, losses) from sales revenue to reveal net profit."
    },
    {
      term: "Cargo Manifest",
      definition: "An official packing list detailing every spice crate and textile bale on board so warehouses and customhouses can process shipments faster."
    }
  ];
  var CONCEPT_EXPLANATIONS = {
    monsoon_dial: {
      id: "monsoon_dial",
      kicker: "Navigation & Geography",
      title: "How the Monsoon Wind Dial Works",
      body: "Seasonal monsoon winds reverse across the year. From April to September, Southwest Monsoon tailwinds push dhows swiftly north into Aydhab (+35% to +50% speed). From November to February, Northeast headwinds slow dhows down and raise storm risk.",
      vocab: "Vocabulary \u2014 Monsoon: A reliable seasonal wind that shifts direction each half-year, guiding ancient maritime schedules."
    },
    port_storage: {
      id: "port_storage",
      kicker: "Warehouse Logistics",
      title: "Port Storage & Spice Spoilage",
      body: "Your port warehouse is filling up! When spices sit stacked in hot coastal sheds above 80% capacity, dampness and heat cause spoilage. Keep cargo flowing along all three legs\u2014Aydhab \u2192 Qus \u2192 Alexandria\u2014to avoid bottlenecks.",
      vocab: "Vocabulary \u2014 Bottleneck: A slow spot in a supply chain where goods pile up faster than they can be moved forward."
    },
    storm_jettison: {
      id: "storm_jettison",
      kicker: "Risk Management",
      title: "Sudden Weather Shifts & Jettisoning Cargo",
      body: 'Red Sea squalls can strike without warning. Historical captains practiced "jettison"\u2014tossing heavier, lower-value pepper sacks overboard so the ship rode higher in the waves and saved rare cloves and silk from sinking or spoiling.',
      vocab: "Vocabulary \u2014 Jettison: Throwing less valuable cargo overboard in an emergency to lighten a vessel and outrun danger."
    },
    customs_duties: {
      id: "customs_duties",
      kicker: "Alexandria Customhouse",
      title: "Clearing Cargo & Paying Customs Duties",
      body: "Your first riverboat reached Alexandria! Clerks at the Fatimid Customhouse inspect the spices, collect a small percentage tariff (customs duty) for the treasury, and release the rest to Mediterranean buyers for gold ducats.",
      vocab: "Vocabulary \u2014 Tariff (Duty): A percentage tax collected at a port customhouse when trade goods arrive."
    },
    annual_ledger: {
      id: "annual_ledger",
      kicker: "Real-World Accounting",
      title: "Balancing the Annual Ledger",
      body: "At the end of every 12-month season, a Maritime Factor prepares an Annual Ledger. Gross sales sound big, but true success is Net Profit\u2014what remains after subtracting dhow charters, caravan wages, Nile tolls, duties, and storm losses.",
      vocab: "Vocabulary \u2014 Net Profit: Total money earned from sales minus every business expense and tax."
    }
  };
  var TUTORIAL_STEPS = [
    {
      step: 0,
      title: "Step 1: Read the Monsoon Wind Dial",
      body: "Tap the brass Monsoon Dial on the right to check wind direction and learn when dhows sail fastest.",
      target: "wind"
    },
    {
      step: 1,
      title: "Step 2: Schedule a Monsoon Dhow",
      body: 'Tap "Schedule Dhow" (or Aydhab port) to bring Indian Ocean spices & textiles up the Red Sea.',
      target: "dhow"
    },
    {
      step: 2,
      title: "Step 3: Dispatch a Camel Caravan",
      body: 'Once spices land at Aydhab, tap "Send Caravan" to carry them across the Eastern Desert to Qus.',
      target: "caravan"
    },
    {
      step: 3,
      title: "Step 4: Launch a Nile Riverboat",
      body: 'When your caravan reaches Qus, tap "Launch Riverboat" to sail down the Nile to Alexandria.',
      target: "riverboat"
    },
    {
      step: 4,
      title: "Step 5: Clear Customs & Earn Ducats!",
      body: "Watch your riverboat dock at Alexandria Customhouse to collect gold ducats. Keep all 3 legs flowing until December!",
      target: "deliver"
    }
  ];
  var LOGISTICS_TOOLS = {
    manifest: {
      id: "manifest",
      name: "Standardized Cargo Manifest",
      shortBenefit: "+15% Caravan Capacity",
      description: "Real-world merchants logged every crate on a written manifest, speeding up desert loading and raising caravan capacity from 40 to 46 units."
    },
    customs_seal: {
      id: "customs_seal",
      name: "Customs Pre-Clearance Seal",
      shortBenefit: "Tariff 15% \u2192 10%",
      description: "Pre-sealed customs paperwork lets Alexandria clerks verify your riverboats faster, lowering customs duties from 15% to 10%."
    },
    almanac: {
      id: "almanac",
      name: "Red Sea Monsoon Almanac",
      shortBenefit: "1-Month Wind Forecast",
      description: "Recorded wind charts from veteran captains add a next-month wind and storm risk forecast directly beneath your Monsoon Dial."
    }
  };

  // src/sim/TradeSim.ts
  var PORT_CAPACITY = 120;
  var SECONDS_PER_MONTH = 5.5;
  var COSTS = {
    dhow: 45,
    caravan: 30,
    riverboat: 25
  };
  var CARGO_VALUE = {
    high: 4.4,
    // Cloves, Cinnamon, Silk Textiles (ducats per unit)
    low: 2.3
    // Black Pepper, Raw Cotton (ducats per unit)
  };
  function getMonsoonForMonth(monthIndex) {
    const m = (monthIndex % 12 + 12) % 12;
    const nextM = (m + 1) % 12;
    const nextLabel = nextM >= 3 && nextM <= 8 ? "SW Tailwinds (+40%)" : nextM === 2 || nextM === 9 ? "Shifting Breeze (1.0\xD7)" : "NE Headwinds (0.7\xD7)";
    if (m >= 3 && m <= 8) {
      const peak = m === 5 || m === 6;
      return {
        phase: "SW_MONSOON",
        label: peak ? "Peak SW Monsoon" : "SW Monsoon",
        directionDeg: 25,
        // blowing NNE (favorable tailwind)
        speedMultiplier: peak ? 1.5 : 1.35,
        stormChance: peak ? 0.35 : 0.22,
        nextMonthForecast: `Next (${MONTH_NAMES[nextM]}): ${nextLabel}`
      };
    }
    if (m === 2 || m === 9) {
      return {
        phase: "TRANSITION",
        label: "Shifting Winds",
        directionDeg: m === 2 ? 95 : 265,
        speedMultiplier: 1,
        stormChance: 0.3,
        nextMonthForecast: `Next (${MONTH_NAMES[nextM]}): ${nextLabel}`
      };
    }
    return {
      phase: "NE_MONSOON",
      label: "NE Monsoon",
      directionDeg: 205,
      // blowing SSW (headwind)
      speedMultiplier: 0.72,
      stormChance: 0.45,
      nextMonthForecast: `Next (${MONTH_NAMES[nextM]}): ${nextLabel}`
    };
  }
  function totalUnits(lot) {
    return Math.round(lot.highValueUnits + lot.lowValueUnits);
  }
  var TradeSim = class extends eventemitter3_default {
    screen = "title";
    treasury = 320;
    season = 1;
    monthIndex = 0;
    // 0..11
    monthElapsed = 0;
    speed = 1;
    modalPauseDepth = 0;
    stock = {
      aydhab: { highValueUnits: 0, lowValueUnits: 0 },
      qus: { highValueUnits: 0, lowValueUnits: 0 },
      alexandriaClearedSeason: 0,
      alexandriaClearedTotal: 0
    };
    vessels = [];
    nextVesselId = 1;
    unlocks = {
      manifest: false,
      customs_seal: false,
      almanac: false
    };
    seenConcepts = /* @__PURE__ */ new Set();
    tutorialStep = 0;
    tutorialDone = false;
    activeStorm = null;
    stormsThisSeason = 0;
    lastLedger = null;
    // Running season accounting
    seasonGross = 0;
    seasonDhowFees = 0;
    seasonCaravanWages = 0;
    seasonRiverboatTolls = 0;
    seasonCustomsDuties = 0;
    seasonLosses = 0;
    spoilageAccum = 0;
    // Lifetime records
    bestTreasury = 320;
    bestEfficiency = 0;
    seasonsCompleted = 0;
    get monsoon() {
      return getMonsoonForMonth(this.monthIndex);
    }
    get monthName() {
      return MONTH_NAMES[this.monthIndex];
    }
    get tariffRate() {
      return this.unlocks.customs_seal ? 0.1 : 0.15;
    }
    get caravanCapacity() {
      return this.unlocks.manifest ? 46 : 40;
    }
    get riverboatCapacity() {
      return 50;
    }
    get dhowCapacity() {
      return 44;
    }
    get efficiency() {
      if (this.seasonGross <= 0) {
        return this.stock.aydhab.highValueUnits + this.stock.aydhab.lowValueUnits > PORT_CAPACITY * 0.85 ? 85 : 100;
      }
      const net = this.seasonGross - (this.seasonDhowFees + this.seasonCaravanWages + this.seasonRiverboatTolls + this.seasonCustomsDuties + this.seasonLosses);
      const ratio = net / Math.max(1, this.seasonGross) * 100;
      return Math.max(10, Math.min(100, Math.round(45 + ratio * 1.1)));
    }
    hydrateFromSave(save) {
      if (!save) return;
      this.bestTreasury = Number.isFinite(save.bestTreasury) ? save.bestTreasury : 320;
      this.bestEfficiency = Number.isFinite(save.bestEfficiency) ? save.bestEfficiency : 0;
      this.seasonsCompleted = Number.isFinite(save.seasonsCompleted) ? save.seasonsCompleted : 0;
    }
    hasSavedRun(save) {
      return Boolean(save?.activeRun && Number.isFinite(save.activeRun.season));
    }
    startNewCharter(skipTutorial = false) {
      this.screen = "playing";
      this.treasury = 320;
      this.season = 1;
      this.monthIndex = 0;
      this.monthElapsed = 0;
      this.speed = 1;
      this.modalPauseDepth = 0;
      this.vessels = [];
      this.activeStorm = null;
      this.stormsThisSeason = 0;
      this.lastLedger = null;
      this.stock = {
        aydhab: { highValueUnits: 0, lowValueUnits: 0 },
        qus: { highValueUnits: 0, lowValueUnits: 0 },
        alexandriaClearedSeason: 0,
        alexandriaClearedTotal: 0
      };
      this.unlocks = { manifest: false, customs_seal: false, almanac: false };
      this.seenConcepts.clear();
      this.tutorialStep = skipTutorial ? 5 : 0;
      this.tutorialDone = skipTutorial;
      this.resetSeasonCounters();
      this.emit("stateChanged");
      this.emit("charterStarted");
    }
    continueSavedCharter(save) {
      if (!save.activeRun) {
        this.startNewCharter(false);
        return;
      }
      const run = save.activeRun;
      this.screen = "playing";
      this.season = Math.max(1, Math.floor(run.season));
      this.monthIndex = Math.max(0, Math.min(11, Math.floor(run.month)));
      this.monthElapsed = 0;
      this.treasury = Math.max(120, Math.round(run.treasury));
      this.speed = 1;
      this.modalPauseDepth = 0;
      this.vessels = [];
      this.activeStorm = null;
      this.stormsThisSeason = 0;
      this.lastLedger = null;
      this.stock = {
        aydhab: { highValueUnits: 12, lowValueUnits: 12 },
        qus: { highValueUnits: 8, lowValueUnits: 8 },
        alexandriaClearedSeason: 0,
        alexandriaClearedTotal: 0
      };
      this.unlocks = {
        manifest: Boolean(run.unlocks?.manifest),
        customs_seal: Boolean(run.unlocks?.customs_seal),
        almanac: Boolean(run.unlocks?.almanac)
      };
      this.seenConcepts = new Set(Array.isArray(run.seenConcepts) ? run.seenConcepts : []);
      this.tutorialDone = Boolean(run.tutorialDone);
      this.tutorialStep = this.tutorialDone ? 5 : 0;
      this.resetSeasonCounters();
      this.emit("stateChanged");
      this.emit("charterStarted");
    }
    buildSaveData() {
      return {
        schemaVersion: 1,
        bestTreasury: Math.max(this.bestTreasury, Math.round(this.treasury)),
        bestEfficiency: Math.max(this.bestEfficiency, this.efficiency),
        seasonsCompleted: this.seasonsCompleted,
        activeRun: this.screen === "playing" || this.screen === "ledger" ? {
          season: this.season,
          month: this.monthIndex,
          treasury: Math.round(this.treasury),
          unlocks: { ...this.unlocks },
          seenConcepts: Array.from(this.seenConcepts),
          tutorialDone: this.tutorialDone
        } : null
      };
    }
    resetSeasonCounters() {
      this.seasonGross = 0;
      this.seasonDhowFees = 0;
      this.seasonCaravanWages = 0;
      this.seasonRiverboatTolls = 0;
      this.seasonCustomsDuties = 0;
      this.seasonLosses = 0;
      this.spoilageAccum = 0;
      this.stock.alexandriaClearedSeason = 0;
    }
    setSpeed(newSpeed) {
      this.speed = newSpeed;
      this.emit("stateChanged");
    }
    pushModalPause() {
      this.modalPauseDepth++;
    }
    popModalPause() {
      this.modalPauseDepth = Math.max(0, this.modalPauseDepth - 1);
    }
    inspectWindDial() {
      if (!this.tutorialDone && this.tutorialStep === 0) {
        this.tutorialStep = 1;
      }
      this.triggerConcept("monsoon_dial", true);
      this.emit("stateChanged");
    }
    skipTutorial() {
      this.tutorialDone = true;
      this.tutorialStep = 5;
      this.emit("stateChanged");
    }
    triggerConcept(id, force = false) {
      if (!force && this.seenConcepts.has(id)) return;
      this.seenConcepts.add(id);
      this.emit("conceptExplain", id);
    }
    canDispatchDhow() {
      return this.screen === "playing" && this.treasury >= COSTS.dhow && !this.activeStorm;
    }
    canDispatchCaravan() {
      return this.screen === "playing" && this.treasury >= COSTS.caravan && totalUnits(this.stock.aydhab) >= 1 && !this.activeStorm;
    }
    canDispatchRiverboat() {
      return this.screen === "playing" && this.treasury >= COSTS.riverboat && totalUnits(this.stock.qus) >= 1 && !this.activeStorm;
    }
    dispatchDhow() {
      if (!this.canDispatchDhow()) {
        this.emit("toast", "Need 45 Ducats to charter a Monsoon Dhow.");
        return false;
      }
      this.treasury -= COSTS.dhow;
      this.seasonDhowFees += COSTS.dhow;
      const high = 22;
      const low = 22;
      const vessel = {
        id: this.nextVesselId++,
        kind: "dhow",
        progress: 0,
        baseDurationSec: 4.8,
        elapsedSec: 0,
        cargo: { highValueUnits: high, lowValueUnits: low },
        delayedByStorm: false,
        jettisoned: false,
        stormChecked: false
      };
      this.vessels.push(vessel);
      if (!this.tutorialDone && this.tutorialStep <= 1) {
        this.tutorialStep = 2;
      }
      this.emit("vesselDispatched", vessel);
      this.emit("stateChanged");
      return true;
    }
    dispatchCaravan() {
      if (!this.canDispatchCaravan()) {
        this.emit("toast", totalUnits(this.stock.aydhab) < 1 ? "Wait for a Dhow to unload spices at Aydhab!" : "Need 30 Ducats for Caravan wages.");
        return false;
      }
      this.treasury -= COSTS.caravan;
      this.seasonCaravanWages += COSTS.caravan;
      const cargo = this.pullCargo(this.stock.aydhab, this.caravanCapacity);
      const vessel = {
        id: this.nextVesselId++,
        kind: "caravan",
        progress: 0,
        baseDurationSec: 4.5,
        elapsedSec: 0,
        cargo,
        delayedByStorm: false,
        jettisoned: false,
        stormChecked: true
      };
      this.vessels.push(vessel);
      if (!this.tutorialDone && this.tutorialStep <= 2) {
        this.tutorialStep = 3;
      }
      this.emit("vesselDispatched", vessel);
      this.emit("stateChanged");
      return true;
    }
    dispatchRiverboat() {
      if (!this.canDispatchRiverboat()) {
        this.emit("toast", totalUnits(this.stock.qus) < 1 ? "Send a Camel Caravan to Qus first!" : "Need 25 Ducats for Riverboat toll.");
        return false;
      }
      this.treasury -= COSTS.riverboat;
      this.seasonRiverboatTolls += COSTS.riverboat;
      const cargo = this.pullCargo(this.stock.qus, this.riverboatCapacity);
      const vessel = {
        id: this.nextVesselId++,
        kind: "riverboat",
        progress: 0,
        baseDurationSec: 5.2,
        elapsedSec: 0,
        cargo,
        delayedByStorm: false,
        jettisoned: false,
        stormChecked: true
      };
      this.vessels.push(vessel);
      if (!this.tutorialDone && this.tutorialStep <= 3) {
        this.tutorialStep = 4;
      }
      this.emit("vesselDispatched", vessel);
      this.emit("stateChanged");
      return true;
    }
    pullCargo(source, maxUnits) {
      const availHigh = source.highValueUnits;
      const availLow = source.lowValueUnits;
      const availTotal = availHigh + availLow;
      if (availTotal <= 0) return { highValueUnits: 0, lowValueUnits: 0 };
      const take = Math.min(maxUnits, availTotal);
      const takeHigh = Math.min(availHigh, Math.ceil(take * (availHigh / availTotal)));
      const takeLow = Math.min(availLow, take - takeHigh);
      source.highValueUnits = Math.max(0, source.highValueUnits - takeHigh);
      source.lowValueUnits = Math.max(0, source.lowValueUnits - takeLow);
      return { highValueUnits: takeHigh, lowValueUnits: takeLow };
    }
    resolveStorm(choice) {
      if (!this.activeStorm) return;
      const storm = this.activeStorm;
      const vessel = this.vessels.find((v) => v.id === storm.vesselId);
      this.activeStorm = null;
      if (vessel) {
        if (choice === "jettison") {
          const drop = Math.min(vessel.cargo.lowValueUnits, storm.jettisonLossUnits);
          vessel.cargo.lowValueUnits = Math.max(0, vessel.cargo.lowValueUnits - drop);
          vessel.jettisoned = true;
          const lossVal = Math.round(drop * CARGO_VALUE.low);
          this.seasonLosses += lossVal;
          this.emit("toast", `Jettisoned ${drop} bulk pepper units \u2014 Dhow outruns the squall!`);
        } else {
          vessel.delayedByStorm = true;
          vessel.baseDurationSec *= 1.45;
          const fee = Math.min(this.treasury, storm.weatherRepairFee);
          this.treasury -= fee;
          const spoilHigh = Math.min(vessel.cargo.highValueUnits, 3);
          const spoilLow = Math.min(vessel.cargo.lowValueUnits, 5);
          vessel.cargo.highValueUnits -= spoilHigh;
          vessel.cargo.lowValueUnits -= spoilLow;
          this.seasonLosses += fee + Math.round(spoilHigh * CARGO_VALUE.high + spoilLow * CARGO_VALUE.low);
          this.emit("toast", `Weathered the storm: delayed arrival & ${fee}d hull repair.`);
        }
      }
      this.emit("stormResolved", choice);
      this.emit("stateChanged");
    }
    step(dtSeconds) {
      if (this.screen !== "playing") return;
      if (this.speed === 0 || this.modalPauseDepth > 0 || this.activeStorm) return;
      const dt = dtSeconds * this.speed;
      if (dt <= 0) return;
      if (this.tutorialDone || this.tutorialStep >= 2) {
        this.monthElapsed += dt;
        if (this.monthElapsed >= SECONDS_PER_MONTH) {
          this.monthElapsed -= SECONDS_PER_MONTH;
          if (this.monthIndex < 11) {
            this.monthIndex++;
            this.emit("monthChanged", this.monthIndex);
          } else {
            this.concludeSeason();
            return;
          }
        }
      }
      this.updatePortSpoilage(dt);
      const arrived = [];
      const windMult = this.monsoon.speedMultiplier;
      for (const v of this.vessels) {
        const effectiveSpeed = v.kind === "dhow" ? windMult : 1;
        v.elapsedSec += dt * effectiveSpeed;
        v.progress = Math.min(1, v.elapsedSec / v.baseDurationSec);
        if (v.kind === "dhow" && !v.stormChecked && v.progress >= 0.45 && (this.tutorialDone || this.monthIndex >= 3) && this.stormsThisSeason < 2) {
          v.stormChecked = true;
          const mustGuarantee = this.stormsThisSeason === 0 && this.monthIndex >= 4;
          if (mustGuarantee || Math.random() < this.monsoon.stormChance) {
            this.triggerStormOnVessel(v);
            return;
          }
        }
        if (v.progress >= 1) {
          arrived.push(v);
        }
      }
      if (arrived.length > 0) {
        this.vessels = this.vessels.filter((v) => v.progress < 1);
        for (const v of arrived) {
          this.handleArrival(v);
        }
      }
      const anyCargo = totalUnits(this.stock.aydhab) > 0 || totalUnits(this.stock.qus) > 0 || this.vessels.length > 0;
      if (this.treasury < COSTS.dhow && !anyCargo) {
        this.treasury += 65;
        this.emit("toast", "Fatimid Diwan granted 65d emergency charter credit!");
      }
      this.emit("tick");
    }
    updatePortSpoilage(dt) {
      const aydhabTot = totalUnits(this.stock.aydhab);
      const qusTot = totalUnits(this.stock.qus);
      const overcrowded = aydhabTot > PORT_CAPACITY * 0.8 || qusTot > PORT_CAPACITY * 0.8;
      if (overcrowded) {
        this.triggerConcept("port_storage");
        this.spoilageAccum += dt;
        if (this.spoilageAccum >= 3) {
          this.spoilageAccum -= 3;
          if (aydhabTot > PORT_CAPACITY * 0.8 && this.stock.aydhab.lowValueUnits > 0) {
            this.stock.aydhab.lowValueUnits = Math.max(0, this.stock.aydhab.lowValueUnits - 2);
            this.seasonLosses += Math.round(2 * CARGO_VALUE.low);
          }
          if (qusTot > PORT_CAPACITY * 0.8 && this.stock.qus.lowValueUnits > 0) {
            this.stock.qus.lowValueUnits = Math.max(0, this.stock.qus.lowValueUnits - 2);
            this.seasonLosses += Math.round(2 * CARGO_VALUE.low);
          }
        }
      }
    }
    triggerStormOnVessel(v) {
      this.stormsThisSeason++;
      const jettisonLossUnits = Math.max(4, Math.round(v.cargo.lowValueUnits * 0.6));
      this.activeStorm = {
        vesselId: v.id,
        highValueUnits: Math.round(v.cargo.highValueUnits),
        lowValueUnits: Math.round(v.cargo.lowValueUnits),
        jettisonLossUnits,
        weatherRepairFee: 20
      };
      this.seenConcepts.add("storm_jettison");
      this.emit("stormTriggered", this.activeStorm);
      this.emit("stateChanged");
    }
    handleArrival(v) {
      if (v.kind === "dhow") {
        this.addCargoToPort(this.stock.aydhab, v.cargo);
        this.emit("vesselArrived", { vessel: v, port: "aydhab", netDucats: 0 });
      } else if (v.kind === "caravan") {
        this.addCargoToPort(this.stock.qus, v.cargo);
        this.emit("vesselArrived", { vessel: v, port: "qus", netDucats: 0 });
      } else if (v.kind === "riverboat") {
        const units = totalUnits(v.cargo);
        const gross = Math.round(
          v.cargo.highValueUnits * CARGO_VALUE.high + v.cargo.lowValueUnits * CARGO_VALUE.low
        );
        const duty = Math.round(gross * this.tariffRate);
        const net = Math.max(0, gross - duty);
        this.treasury += net;
        this.bestTreasury = Math.max(this.bestTreasury, Math.round(this.treasury));
        this.seasonGross += gross;
        this.seasonCustomsDuties += duty;
        this.stock.alexandriaClearedSeason += units;
        this.stock.alexandriaClearedTotal += units;
        if (!this.tutorialDone && this.tutorialStep <= 4) {
          this.tutorialStep = 5;
          this.tutorialDone = true;
        }
        this.emit("vesselArrived", { vessel: v, port: "alexandria", netDucats: net, gross, duty });
        this.triggerConcept("customs_duties");
      }
      this.emit("stateChanged");
    }
    addCargoToPort(portLot, incoming) {
      const current = totalUnits(portLot);
      const space = Math.max(0, PORT_CAPACITY - current);
      const incTotal = totalUnits(incoming);
      if (incTotal <= space) {
        portLot.highValueUnits += incoming.highValueUnits;
        portLot.lowValueUnits += incoming.lowValueUnits;
      } else if (space > 0) {
        const ratio = space / incTotal;
        portLot.highValueUnits += Math.round(incoming.highValueUnits * ratio);
        portLot.lowValueUnits += Math.round(incoming.lowValueUnits * ratio);
        const lost = incTotal - space;
        this.seasonLosses += Math.round(lost * CARGO_VALUE.low);
        this.triggerConcept("port_storage");
      }
    }
    concludeSeason() {
      this.screen = "ledger";
      this.activeStorm = null;
      const totalExpenses = this.seasonDhowFees + this.seasonCaravanWages + this.seasonRiverboatTolls + this.seasonCustomsDuties + this.seasonLosses;
      const netProfit = this.seasonGross - totalExpenses;
      const eff = this.efficiency;
      const grade = eff >= 88 && netProfit >= 160 ? "S" : eff >= 75 && netProfit >= 60 ? "A" : eff >= 58 && netProfit >= 0 ? "B" : "C";
      let unlockedToolId = null;
      if (!this.unlocks.manifest) {
        this.unlocks.manifest = true;
        unlockedToolId = "manifest";
      } else if (!this.unlocks.customs_seal) {
        this.unlocks.customs_seal = true;
        unlockedToolId = "customs_seal";
      } else if (!this.unlocks.almanac) {
        this.unlocks.almanac = true;
        unlockedToolId = "almanac";
      }
      this.seasonsCompleted++;
      this.bestEfficiency = Math.max(this.bestEfficiency, eff);
      this.bestTreasury = Math.max(this.bestTreasury, Math.round(this.treasury));
      this.lastLedger = {
        season: this.season,
        grossRevenue: this.seasonGross,
        dhowCharters: this.seasonDhowFees,
        caravanWages: this.seasonCaravanWages,
        riverboatTolls: this.seasonRiverboatTolls,
        customsDuties: this.seasonCustomsDuties,
        stormAndSpoilageLosses: this.seasonLosses,
        netProfit,
        unitsCleared: this.stock.alexandriaClearedSeason,
        efficiencyScore: eff,
        grade,
        unlockedToolId
      };
      this.seenConcepts.add("annual_ledger");
      this.emit("seasonConcluded", this.lastLedger);
      this.emit("stateChanged");
    }
    beginNextSeason() {
      this.season++;
      this.monthIndex = 0;
      this.monthElapsed = 0;
      this.stormsThisSeason = 0;
      this.vessels = [];
      this.activeStorm = null;
      this.screen = "playing";
      this.resetSeasonCounters();
      if (this.treasury < 120) {
        this.treasury = 150;
      }
      this.emit("seasonStarted", this.season);
      this.emit("stateChanged");
    }
  };

  // src/scenes/MapScene.ts
  var CHART_W = 2048;
  var CHART_H = 1024;
  var ROUTES = {
    dhow: [
      { x: 0.545 * CHART_W, y: 0.88 * CHART_H },
      { x: 0.495 * CHART_W, y: 0.78 * CHART_H },
      { x: 0.432 * CHART_W, y: 0.695 * CHART_H }
    ],
    caravan: [
      { x: 0.432 * CHART_W, y: 0.695 * CHART_H },
      { x: 0.365 * CHART_W, y: 0.655 * CHART_H },
      { x: 0.285 * CHART_W, y: 0.615 * CHART_H }
    ],
    riverboat: [
      { x: 0.285 * CHART_W, y: 0.615 * CHART_H },
      { x: 0.236 * CHART_W, y: 0.545 * CHART_H },
      { x: 0.214 * CHART_W, y: 0.46 * CHART_H },
      { x: 0.218 * CHART_W, y: 0.365 * CHART_H },
      { x: 0.232 * CHART_W, y: 0.285 * CHART_H },
      { x: 0.214 * CHART_W, y: 0.22 * CHART_H },
      { x: 0.178 * CHART_W, y: 0.198 * CHART_H }
    ]
  };
  var PORT_POS = {
    aydhab: { x: 0.432 * CHART_W, y: 0.695 * CHART_H },
    qus: { x: 0.285 * CHART_W, y: 0.615 * CHART_H },
    alexandria: { x: 0.178 * CHART_W, y: 0.198 * CHART_H }
  };
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onPortClick;
    routeGraphics;
    windGraphics;
    pulseGraphics;
    portSprites = /* @__PURE__ */ new Map();
    portBadges = /* @__PURE__ */ new Map();
    vesselSprites = /* @__PURE__ */ new Map();
    stormSprite;
    windStreaks = [];
    animTime = 0;
    // Demo ambient vessels on Title screen
    demoSprites = [];
    constructor(sim, onPortClick) {
      super({ key: "MapScene" });
      this.sim = sim;
      this.onPortClick = onPortClick;
    }
    init() {
      this.portSprites.clear();
      this.portBadges.clear();
      this.vesselSprites.clear();
      this.demoSprites = [];
      this.animTime = 0;
    }
    preload() {
      this.load.image("chart_bg", "assets/backgrounds/red_sea_chart.png");
      this.load.image("dhow", "assets/sprites/dhow.png");
      this.load.image("caravan", "assets/sprites/caravan.png");
      this.load.image("riverboat", "assets/sprites/riverboat.png");
      this.load.image("port_aydhab", "assets/sprites/port_aydhab.png");
      this.load.image("port_qus", "assets/sprites/port_qus.png");
      this.load.image("port_alexandria", "assets/sprites/port_alexandria.png");
      this.load.image("storm_cloud", "assets/sprites/storm_cloud.png");
    }
    create() {
      this.add.image(CHART_W / 2, CHART_H / 2, "chart_bg").setDepth(0);
      this.routeGraphics = this.add.graphics().setDepth(2);
      this.windGraphics = this.add.graphics().setDepth(3);
      this.pulseGraphics = this.add.graphics().setDepth(4);
      this.drawRoutes();
      this.windStreaks = [];
      for (let i = 0; i < 26; i++) {
        this.windStreaks.push({
          x: (0.38 + Math.random() * 0.24) * CHART_W,
          y: (0.55 + Math.random() * 0.43) * CHART_H,
          len: 28 + Math.random() * 34,
          speed: 45 + Math.random() * 40,
          alpha: 0.28 + Math.random() * 0.35
        });
      }
      this.createPortNode("aydhab", "port_aydhab", "AYDHAB", "Red Sea Port");
      this.createPortNode("qus", "port_qus", "QUS", "Nile Hub");
      this.createPortNode("alexandria", "port_alexandria", "ALEXANDRIA", "Customhouse");
      const stormPt = this.samplePolyline(ROUTES.dhow, 0.52);
      this.stormSprite = this.add.image(stormPt.x, stormPt.y, "storm_cloud").setScale(0.72).setAlpha(0).setDepth(15);
      const demoDhow = this.add.image(0, 0, "dhow").setScale(0.32).setDepth(10);
      const demoCaravan = this.add.image(0, 0, "caravan").setScale(0.32).setDepth(10);
      const demoBoat = this.add.image(0, 0, "riverboat").setScale(0.32).setDepth(10);
      this.demoSprites = [demoDhow, demoCaravan, demoBoat];
      const onArrived = (payload) => {
        const pos = PORT_POS[payload.port];
        if (payload.port === "alexandria" && payload.netDucats > 0) {
          this.spawnFloatingText(pos.x, pos.y - 54, `+${payload.netDucats} Ducats`, "#ffea94");
        } else if (payload.port === "aydhab") {
          this.spawnFloatingText(pos.x, pos.y - 54, "+Spices Unloaded", "#d9f2ff");
        } else if (payload.port === "qus") {
          this.spawnFloatingText(pos.x, pos.y - 54, "+Caravan Arrived", "#ffe2b8");
        }
      };
      this.sim.on("vesselArrived", onArrived);
      const handleResize = () => this.updateCameraFraming();
      this.updateCameraFraming();
      this.scale.on("resize", handleResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", handleResize);
        this.sim.off("vesselArrived", onArrived);
      });
    }
    createPortNode(id, textureKey, title, subtitle) {
      const pos = PORT_POS[id];
      const sprite = this.add.image(pos.x, pos.y, textureKey).setScale(0.46).setDepth(7).setInteractive({ useHandCursor: true });
      sprite.on("pointerdown", () => {
        this.tweens.add({
          targets: sprite,
          scale: 0.52,
          duration: 90,
          yoyo: true,
          ease: "Quad.easeOut"
        });
        this.onPortClick(id);
      });
      sprite.on("pointerover", () => sprite.setScale(0.49));
      sprite.on("pointerout", () => sprite.setScale(0.46));
      this.portSprites.set(id, sprite);
      const labelOffsetX = id === "aydhab" ? 74 : id === "qus" ? -84 : 88;
      const labelOffsetY = id === "alexandria" ? -10 : 8;
      const bg = this.add.graphics().setDepth(8);
      const pillW = 148;
      const pillH = 44;
      const bx = pos.x + labelOffsetX - pillW / 2;
      const by = pos.y + labelOffsetY - pillH / 2;
      bg.fillStyle(994390, 0.9);
      bg.fillRoundedRect(bx, by, pillW, pillH, 9);
      bg.lineStyle(2, 14264398, 1);
      bg.strokeRoundedRect(bx, by, pillW, pillH, 9);
      this.add.text(pos.x + labelOffsetX, pos.y + labelOffsetY - 8, title, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#fff6dc"
      }).setOrigin(0.5).setDepth(9);
      const stockText = this.add.text(pos.x + labelOffsetX, pos.y + labelOffsetY + 10, subtitle, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        color: "#f0c96e"
      }).setOrigin(0.5).setDepth(9);
      this.portBadges.set(id, stockText);
    }
    drawRoutes() {
      const g = this.routeGraphics;
      g.clear();
      this.drawDashedPolyline(g, ROUTES.dhow, 15912830, 4.5, 18, 12, 0.85);
      this.drawDashedPolyline(g, ROUTES.caravan, 8142354, 4.5, 12, 10, 0.85);
      this.drawDashedPolyline(g, ROUTES.riverboat, 7987920, 4.5, 16, 11, 0.88);
    }
    drawDashedPolyline(g, pts, color, width, dashLen, gapLen, alpha) {
      g.lineStyle(width, color, alpha);
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const step = dashLen + gapLen;
        for (let d = 0; d < dist; d += step) {
          const t0 = d / dist;
          const t1 = Math.min(1, (d + dashLen) / dist);
          g.beginPath();
          g.moveTo(a.x + dx * t0, a.y + dy * t0);
          g.lineTo(a.x + dx * t1, a.y + dy * t1);
          g.strokePath();
        }
      }
    }
    updateCameraFraming() {
      const cam = this.cameras.main;
      const vw = this.scale.width;
      const vh = this.scale.height;
      if (!cam || vw <= 0 || vh <= 0) return;
      const isPortrait = vh > vw;
      if (isPortrait) {
        const focusW = CHART_W * 0.54;
        const focusH = CHART_H * 0.94;
        const zoom = Math.min(vw / focusW, vh * 0.72 / focusH);
        cam.setZoom(Math.max(0.42, Math.min(1.15, zoom)));
        cam.centerOn(CHART_W * 0.36, CHART_H * 0.56);
      } else {
        const focusW = CHART_W * 0.76;
        const focusH = CHART_H * 0.96;
        const zoom = Math.max(vw / CHART_W, Math.min(vw / focusW, vh / focusH));
        cam.setZoom(Math.max(0.55, Math.min(1.4, zoom)));
        cam.centerOn(CHART_W * 0.43, CHART_H * 0.53);
      }
    }
    samplePolyline(pts, t) {
      const clamped = Math.max(0, Math.min(1, t));
      let totalLen = 0;
      const segLens = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
        segLens.push(len);
        totalLen += len;
      }
      let target = clamped * totalLen;
      for (let i = 0; i < segLens.length; i++) {
        if (target <= segLens[i] || i === segLens.length - 1) {
          const localT = segLens[i] > 0 ? target / segLens[i] : 0;
          const a = pts[i];
          const b = pts[i + 1];
          return {
            x: a.x + (b.x - a.x) * localT,
            y: a.y + (b.y - a.y) * localT,
            dx: b.x - a.x,
            dy: b.y - a.y
          };
        }
        target -= segLens[i];
      }
      const last = pts[pts.length - 1];
      return { x: last.x, y: last.y, dx: 0, dy: -1 };
    }
    spawnFloatingText(x, y, label, color) {
      const txt = this.add.text(x, y, label, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "18px",
        fontStyle: "bold",
        color,
        stroke: "#0f2c56",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(20);
      this.tweens.add({
        targets: txt,
        y: y - 48,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.animTime += dt;
      this.sim.step(dt);
      this.updateWindStreaks(dt);
      this.updatePortVisuals();
      if (this.sim.screen === "title") {
        this.updateDemoVessels();
      } else {
        for (const ds of this.demoSprites) ds.setVisible(false);
        this.syncVessels();
      }
      if (this.sim.activeStorm) {
        this.stormSprite.setAlpha(0.92);
        this.stormSprite.rotation += dt * 1.4;
        const s = 0.72 + Math.sin(this.animTime * 4) * 0.05;
        this.stormSprite.setScale(s);
      } else {
        this.stormSprite.setAlpha(0);
      }
    }
    updateWindStreaks(dt) {
      const g = this.windGraphics;
      g.clear();
      const rad = import_phaser.default.Math.DegToRad(this.sim.monsoon.directionDeg - 90);
      const vx = Math.cos(rad);
      const vy = Math.sin(rad);
      const speedFactor = this.sim.monsoon.speedMultiplier;
      const color = this.sim.monsoon.phase === "SW_MONSOON" ? 10219745 : 16043906;
      for (const st of this.windStreaks) {
        st.x += vx * st.speed * speedFactor * dt;
        st.y += vy * st.speed * speedFactor * dt;
        if (st.x < CHART_W * 0.36) st.x = CHART_W * 0.62;
        if (st.x > CHART_W * 0.62) st.x = CHART_W * 0.36;
        if (st.y < CHART_H * 0.52) st.y = CHART_H * 0.97;
        if (st.y > CHART_H * 0.97) st.y = CHART_H * 0.52;
        g.lineStyle(2.5, color, st.alpha);
        g.beginPath();
        g.moveTo(st.x, st.y);
        g.lineTo(st.x - vx * st.len, st.y - vy * st.len);
        g.strokePath();
      }
    }
    updatePortVisuals() {
      const aydhabTot = totalUnits(this.sim.stock.aydhab);
      const qusTot = totalUnits(this.sim.stock.qus);
      this.portBadges.get("aydhab")?.setText(`${aydhabTot}/${PORT_CAPACITY} crates`);
      this.portBadges.get("qus")?.setText(`${qusTot}/${PORT_CAPACITY} crates`);
      this.portBadges.get("alexandria")?.setText(`${this.sim.stock.alexandriaClearedSeason} cleared`);
      const pg = this.pulseGraphics;
      pg.clear();
      if (this.sim.screen === "playing" && !this.sim.tutorialDone) {
        let targetPort = null;
        if (this.sim.tutorialStep === 1) targetPort = "aydhab";
        else if (this.sim.tutorialStep === 2) targetPort = "aydhab";
        else if (this.sim.tutorialStep === 3) targetPort = "qus";
        else if (this.sim.tutorialStep === 4) targetPort = "alexandria";
        if (targetPort) {
          const pos = PORT_POS[targetPort];
          const r = 64 + Math.sin(this.animTime * 5) * 9;
          pg.lineStyle(4, 16768883, 0.9);
          pg.strokeCircle(pos.x, pos.y, r);
        }
      }
    }
    updateDemoVessels() {
      const [dhow, caravan, boat] = this.demoSprites;
      if (!dhow || !caravan || !boat) return;
      dhow.setVisible(true);
      caravan.setVisible(true);
      boat.setVisible(true);
      const p1 = this.samplePolyline(ROUTES.dhow, this.animTime * 0.12 % 1);
      dhow.setPosition(p1.x, p1.y);
      dhow.setRotation(Math.atan2(p1.dy, p1.dx) + Math.PI / 2);
      const p2 = this.samplePolyline(ROUTES.caravan, (this.animTime * 0.14 + 0.3) % 1);
      caravan.setPosition(p2.x, p2.y + Math.sin(this.animTime * 7) * 2.5);
      const p3 = this.samplePolyline(ROUTES.riverboat, (this.animTime * 0.1 + 0.6) % 1);
      boat.setPosition(p3.x, p3.y);
      boat.setRotation(Math.atan2(p3.dy, p3.dx) + Math.PI / 2);
    }
    syncVessels() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const v of this.sim.vessels) {
        activeIds.add(v.id);
        let sprite = this.vesselSprites.get(v.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, v.kind).setScale(0.32).setDepth(12);
          this.vesselSprites.set(v.id, sprite);
        }
        const pt = this.samplePolyline(ROUTES[v.kind], v.progress);
        if (v.kind === "caravan") {
          sprite.setPosition(pt.x, pt.y + Math.sin(this.animTime * 9 + v.id) * 2.8);
          sprite.setRotation(Math.atan2(pt.dy, pt.dx) - Math.PI);
        } else {
          sprite.setPosition(pt.x, pt.y);
          sprite.setRotation(Math.atan2(pt.dy, pt.dx) + Math.PI / 2);
        }
      }
      for (const [id, sprite] of this.vesselSprites.entries()) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.vesselSprites.delete(id);
        }
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    audio;
    onSaveNeeded;
    toastTimer = null;
    activeModalCount = 0;
    // DOM elements
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    windDialCard = document.getElementById("wind-dial-card");
    toolsStrip = document.getElementById("tools-strip");
    tutorialBanner = document.getElementById("tutorial-banner");
    titleOverlay = document.getElementById("title-overlay");
    explainModal = document.getElementById("explain-modal");
    stormModal = document.getElementById("storm-modal");
    ledgerModal = document.getElementById("ledger-modal");
    glossaryModal = document.getElementById("glossary-modal");
    toastBox = document.getElementById("toast-box");
    valTreasury = document.getElementById("val-treasury");
    valSeason = document.getElementById("val-season");
    valMonth = document.getElementById("val-month");
    monthFill = document.getElementById("month-fill");
    valEfficiency = document.getElementById("val-efficiency");
    windNeedle = document.getElementById("wind-needle");
    windPhase = document.getElementById("wind-phase");
    windEffect = document.getElementById("wind-effect");
    windForecast = document.getElementById("wind-forecast");
    stockAydhab = document.getElementById("stock-aydhab");
    stockQus = document.getElementById("stock-qus");
    stockAlexandria = document.getElementById("stock-alexandria");
    cardAydhab = document.getElementById("card-aydhab");
    cardQus = document.getElementById("card-qus");
    cardAlexandria = document.getElementById("card-alexandria");
    btnStartGame = document.getElementById("btn-start-game");
    btnContinueGame = document.getElementById("btn-continue-game");
    titleBestRecord = document.getElementById("title-best-record");
    btnPause = document.getElementById("btn-pause");
    btnSpeed1 = document.getElementById("btn-speed-1");
    btnSpeed2 = document.getElementById("btn-speed-2");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    btnDhow = document.getElementById("btn-dispatch-dhow");
    btnCaravan = document.getElementById("btn-dispatch-caravan");
    btnRiverboat = document.getElementById("btn-dispatch-riverboat");
    savedSnapshot = null;
    constructor(sim, audio, onSaveNeeded) {
      this.sim = sim;
      this.audio = audio;
      this.onSaveNeeded = onSaveNeeded;
      this.populateGlossary();
      this.bindControls();
      this.bindSimEvents();
      this.renderAll();
    }
    setSavedSnapshot(save) {
      this.savedSnapshot = save;
      if (this.sim.hasSavedRun(save)) {
        this.btnContinueGame.classList.remove("hidden");
      } else {
        this.btnContinueGame.classList.add("hidden");
      }
      if (save && save.seasonsCompleted > 0) {
        this.titleBestRecord.textContent = `Best Treasury: ${save.bestTreasury}d \xB7 Best Efficiency: ${save.bestEfficiency}% \xB7 Seasons: ${save.seasonsCompleted}`;
        this.titleBestRecord.classList.remove("hidden");
      }
    }
    populateGlossary() {
      const list = document.getElementById("glossary-list");
      list.innerHTML = "";
      for (const entry of GLOSSARY_TERMS) {
        const dl = document.createElement("dl");
        dl.className = "glossary-item";
        const dt = document.createElement("dt");
        dt.textContent = entry.term;
        const dd = document.createElement("dd");
        dd.textContent = entry.definition;
        dl.append(dt, dd);
        list.append(dl);
      }
    }
    bindControls() {
      this.btnStartGame.addEventListener("click", () => {
        this.audio.unlock();
        this.audio.playClick();
        this.sim.startNewCharter(false);
      });
      this.btnContinueGame.addEventListener("click", () => {
        this.audio.unlock();
        this.audio.playClick();
        if (this.savedSnapshot) {
          this.sim.continueSavedCharter(this.savedSnapshot);
        } else {
          this.sim.startNewCharter(false);
        }
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlock();
        this.audio.playClick();
        this.sim.setSpeed(this.sim.speed === 0 ? 1 : 0);
      });
      this.btnSpeed1.addEventListener("click", () => {
        this.audio.unlock();
        this.audio.playClick();
        this.sim.setSpeed(1);
      });
      this.btnSpeed2.addEventListener("click", () => {
        this.audio.unlock();
        this.audio.playClick();
        this.sim.setSpeed(2);
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlock();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.btnGlossary.addEventListener("click", () => {
        this.audio.unlock();
        this.audio.playClick();
        this.openModal(this.glossaryModal);
      });
      document.getElementById("btn-glossary-close").addEventListener("click", () => {
        this.audio.playClick();
        this.closeModal(this.glossaryModal);
      });
      const onWindClick = () => {
        this.audio.unlock();
        this.audio.playClick();
        this.sim.inspectWindDial();
      };
      this.windDialCard.addEventListener("click", onWindClick);
      this.windDialCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onWindClick();
        }
      });
      document.getElementById("btn-skip-tutorial").addEventListener("click", () => {
        this.audio.playClick();
        this.sim.skipTutorial();
      });
      this.btnDhow.addEventListener("click", () => {
        this.audio.unlock();
        if (this.sim.dispatchDhow()) this.audio.playDhow();
      });
      this.btnCaravan.addEventListener("click", () => {
        this.audio.unlock();
        if (this.sim.dispatchCaravan()) this.audio.playCaravan();
      });
      this.btnRiverboat.addEventListener("click", () => {
        this.audio.unlock();
        if (this.sim.dispatchRiverboat()) this.audio.playRiverboat();
      });
      document.getElementById("btn-explain-ok").addEventListener("click", () => {
        this.audio.playClick();
        this.closeModal(this.explainModal);
      });
      document.getElementById("btn-storm-jettison").addEventListener("click", () => {
        this.audio.playDhow();
        this.closeModal(this.stormModal);
        this.sim.resolveStorm("jettison");
      });
      document.getElementById("btn-storm-weather").addEventListener("click", () => {
        this.audio.playStorm();
        this.closeModal(this.stormModal);
        this.sim.resolveStorm("weather");
      });
      document.getElementById("btn-next-season").addEventListener("click", () => {
        this.audio.playStamp();
        this.closeModal(this.ledgerModal);
        this.sim.beginNextSeason();
        this.onSaveNeeded();
      });
      document.getElementById("btn-restart-charter").addEventListener("click", () => {
        this.audio.playClick();
        this.closeModal(this.ledgerModal);
        this.sim.startNewCharter(true);
        this.onSaveNeeded();
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", () => this.renderAll());
      this.sim.on("tick", () => this.renderDynamicCounters());
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("conceptExplain", (id) => {
        this.showConceptModal(id);
      });
      this.sim.on("stormTriggered", (storm) => {
        this.audio.playStorm();
        this.showStormModal(storm);
      });
      this.sim.on("vesselArrived", (payload) => {
        if (payload.port === "alexandria" && payload.netDucats > 0) {
          this.audio.playCoins();
        }
      });
      this.sim.on("seasonConcluded", (ledger) => {
        this.audio.playStamp();
        this.showLedgerModal(ledger);
        this.onSaveNeeded();
      });
    }
    openModal(el) {
      if (!el.classList.contains("hidden")) return;
      el.classList.remove("hidden");
      this.activeModalCount++;
      this.sim.pushModalPause();
    }
    closeModal(el) {
      if (el.classList.contains("hidden")) return;
      el.classList.add("hidden");
      this.activeModalCount = Math.max(0, this.activeModalCount - 1);
      this.sim.popModalPause();
    }
    showConceptModal(id) {
      const info = CONCEPT_EXPLANATIONS[id];
      if (!info) return;
      document.getElementById("explain-kicker").textContent = info.kicker;
      document.getElementById("explain-title").textContent = info.title;
      document.getElementById("explain-body").textContent = info.body;
      const vocabEl = document.getElementById("explain-vocab");
      vocabEl.textContent = info.vocab;
      vocabEl.classList.remove("hidden");
      this.openModal(this.explainModal);
    }
    showStormModal(storm) {
      const summary = document.getElementById("storm-cargo-summary");
      summary.innerHTML = `<strong>Cargo Aboard Dhow:</strong> ${storm.highValueUnits} units Cloves &amp; Silk (high value) \xB7 ${storm.lowValueUnits} units Black Pepper &amp; Cotton (bulk).`;
      this.openModal(this.stormModal);
    }
    showLedgerModal(ledger) {
      document.getElementById("ledger-title").textContent = `Season ${ledger.season} Annual Ledger`;
      document.getElementById("ledger-grade").textContent = ledger.grade;
      const rows = document.getElementById("ledger-rows");
      const fmt = (n, sign = "") => `${sign}${Math.round(n)} Ducats`;
      rows.innerHTML = `
      <tr><td>Gross Spice &amp; Textile Sales (${ledger.unitsCleared} crates cleared)</td><td class="num pos">${fmt(ledger.grossRevenue, "+")}</td></tr>
      <tr><td>Monsoon Dhow Charter Fees</td><td class="num neg">${fmt(ledger.dhowCharters, "-")}</td></tr>
      <tr><td>Eastern Desert Caravan Wages</td><td class="num neg">${fmt(ledger.caravanWages, "-")}</td></tr>
      <tr><td>Nile Riverboat Barge Tolls</td><td class="num neg">${fmt(ledger.riverboatTolls, "-")}</td></tr>
      <tr><td>Alexandria Customhouse Duties (${Math.round(this.sim.tariffRate * 100)}%)</td><td class="num neg">${fmt(ledger.customsDuties, "-")}</td></tr>
      <tr><td>Storm Jettison &amp; Spoilage Losses</td><td class="num neg">${fmt(ledger.stormAndSpoilageLosses, "-")}</td></tr>
      <tr class="total-row"><td>Net Annual Profit (Efficiency ${ledger.efficiencyScore}%)</td><td class="num ${ledger.netProfit >= 0 ? "pos" : "neg"}">${ledger.netProfit >= 0 ? "+" : ""}${ledger.netProfit} Ducats</td></tr>
    `;
      const unlockBox = document.getElementById("ledger-unlock-box");
      if (ledger.unlockedToolId) {
        const tool = LOGISTICS_TOOLS[ledger.unlockedToolId];
        document.getElementById("ledger-unlock-title").textContent = tool.name;
        document.getElementById("ledger-unlock-desc").textContent = tool.description;
        unlockBox.classList.remove("hidden");
      } else {
        document.getElementById("ledger-unlock-title").textContent = "Master Factor Charter";
        document.getElementById("ledger-unlock-desc").textContent = "All logistics tools unlocked! Continue optimizing monsoon timing to beat your personal efficiency record.";
        unlockBox.classList.remove("hidden");
      }
      this.openModal(this.ledgerModal);
    }
    showToast(message) {
      this.toastBox.textContent = message;
      this.toastBox.classList.remove("hidden");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastBox.classList.add("hidden");
        this.toastTimer = null;
      }, 3200);
    }
    renderAll() {
      const isTitle = this.sim.screen === "title";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudTop.classList.toggle("hidden", isTitle);
      this.hudBottom.classList.toggle("hidden", isTitle);
      this.windDialCard.classList.toggle("hidden", isTitle);
      if (isTitle) {
        this.tutorialBanner.classList.add("hidden");
        this.toolsStrip.classList.add("hidden");
        return;
      }
      this.renderDynamicCounters();
      this.renderSpeedButtons();
      this.renderToolsStrip();
      this.renderTutorial();
    }
    renderDynamicCounters() {
      this.valTreasury.textContent = String(Math.round(this.sim.treasury));
      this.valSeason.textContent = `Season ${this.sim.season}`;
      this.valMonth.textContent = this.sim.monthName;
      const pct = (this.sim.monthIndex + this.sim.monthElapsed / 5.5) / 12 * 100;
      this.monthFill.style.width = `${Math.min(100, Math.max(4, pct))}%`;
      this.valEfficiency.textContent = `${this.sim.efficiency}%`;
      const m = this.sim.monsoon;
      this.windNeedle.setAttribute("transform", `rotate(${m.directionDeg} 70 70)`);
      this.windPhase.textContent = m.label;
      this.windEffect.textContent = `Dhow ${m.speedMultiplier.toFixed(2)}\xD7`;
      this.windEffect.classList.toggle("headwind", m.speedMultiplier < 1);
      if (this.sim.unlocks.almanac) {
        this.windForecast.textContent = m.nextMonthForecast;
        this.windForecast.classList.remove("hidden");
      } else {
        this.windForecast.classList.add("hidden");
      }
      const aydhabTot = totalUnits(this.sim.stock.aydhab);
      const qusTot = totalUnits(this.sim.stock.qus);
      this.stockAydhab.textContent = `${aydhabTot} / ${PORT_CAPACITY}`;
      this.stockAydhab.classList.toggle("warn", aydhabTot > PORT_CAPACITY * 0.8);
      this.stockQus.textContent = `${qusTot} / ${PORT_CAPACITY}`;
      this.stockQus.classList.toggle("warn", qusTot > PORT_CAPACITY * 0.8);
      this.stockAlexandria.textContent = `${this.sim.stock.alexandriaClearedSeason} cleared`;
      this.btnDhow.disabled = !this.sim.canDispatchDhow();
      this.btnCaravan.disabled = !this.sim.canDispatchCaravan();
      this.btnRiverboat.disabled = !this.sim.canDispatchRiverboat();
      document.getElementById("cost-dhow").textContent = `${COSTS.dhow}d`;
      document.getElementById("cost-caravan").textContent = `${COSTS.caravan}d`;
      document.getElementById("cost-riverboat").textContent = `${COSTS.riverboat}d`;
    }
    renderSpeedButtons() {
      this.btnPause.classList.toggle("active", this.sim.speed === 0);
      this.btnSpeed1.classList.toggle("active", this.sim.speed === 1);
      this.btnSpeed2.classList.toggle("active", this.sim.speed === 2);
    }
    renderToolsStrip() {
      const unlocked = [];
      if (this.sim.unlocks.manifest) unlocked.push("manifest");
      if (this.sim.unlocks.customs_seal) unlocked.push("customs_seal");
      if (this.sim.unlocks.almanac) unlocked.push("almanac");
      if (unlocked.length === 0) {
        this.toolsStrip.classList.add("hidden");
        return;
      }
      this.toolsStrip.classList.remove("hidden");
      this.toolsStrip.innerHTML = unlocked.map((id) => {
        const info = LOGISTICS_TOOLS[id];
        return `<div class="tool-chip"><strong>${info.name}</strong><span>${info.shortBenefit}</span></div>`;
      }).join("");
    }
    renderTutorial() {
      this.windDialCard.classList.remove("tutorial-pulse");
      this.cardAydhab.classList.remove("tutorial-pulse");
      this.cardQus.classList.remove("tutorial-pulse");
      this.cardAlexandria.classList.remove("tutorial-pulse");
      if (this.sim.tutorialDone || this.sim.screen !== "playing") {
        this.tutorialBanner.classList.add("hidden");
        return;
      }
      const stepInfo = TUTORIAL_STEPS[Math.min(this.sim.tutorialStep, TUTORIAL_STEPS.length - 1)];
      if (!stepInfo) {
        this.tutorialBanner.classList.add("hidden");
        return;
      }
      this.tutorialBanner.classList.remove("hidden");
      document.getElementById("tut-step-badge").textContent = `Tutorial \xB7 Step ${stepInfo.step + 1} of ${TUTORIAL_STEPS.length}`;
      document.getElementById("tut-title").textContent = stepInfo.title;
      document.getElementById("tut-body").textContent = stepInfo.body;
      if (stepInfo.target === "wind") this.windDialCard.classList.add("tutorial-pulse");
      else if (stepInfo.target === "dhow") this.cardAydhab.classList.add("tutorial-pulse");
      else if (stepInfo.target === "caravan") this.cardQus.classList.add("tutorial-pulse");
      else if (stepInfo.target === "riverboat") this.cardAlexandria.classList.add("tutorial-pulse");
    }
  };

  // src/main.ts
  var SAVE_KEY = "red_sea_spice_winds_v1";
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    bestTreasury: 320,
    bestEfficiency: 0,
    seasonsCompleted: 0,
    activeRun: null
  };
  async function bootstrap() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new TradeSim();
    const audioMgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: "red_sea_spice_winds_muted"
    });
    let bgmStarted = false;
    let audioLoaded = false;
    const ensureAudioLoaded = async () => {
      if (audioLoaded) return;
      audioLoaded = true;
      await audioMgr.load({
        bgm: "assets/audio/bgm_spice_winds.mp3",
        click: "assets/audio/sfx_click.wav",
        dhow: "assets/audio/sfx_dhow_sail.wav",
        caravan: "assets/audio/sfx_caravan_bells.wav",
        riverboat: "assets/audio/sfx_riverboat.wav",
        coins: "assets/audio/sfx_coins.wav",
        storm: "assets/audio/sfx_storm.wav",
        stamp: "assets/audio/sfx_stamp.wav"
      });
      if (!bgmStarted && !audioMgr.isMuted()) {
        bgmStarted = true;
        audioMgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    };
    const audioBridge = {
      unlock: () => {
        audioMgr.unlock();
        void ensureAudioLoaded();
        if (!bgmStarted && audioLoaded && !audioMgr.isMuted()) {
          bgmStarted = true;
          audioMgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
        }
      },
      playClick: () => audioMgr.playSfx("click", { volume: 0.45 }),
      playDhow: () => audioMgr.playSfx("dhow", { volume: 0.55 }),
      playCaravan: () => audioMgr.playSfx("caravan", { volume: 0.55 }),
      playRiverboat: () => audioMgr.playSfx("riverboat", { volume: 0.55 }),
      playCoins: () => audioMgr.playSfx("coins", { volume: 0.6 }),
      playStorm: () => audioMgr.playSfx("storm", { volume: 0.65 }),
      playStamp: () => audioMgr.playSfx("stamp", { volume: 0.65 }),
      toggleMute: () => {
        const muted = audioMgr.toggleMute();
        if (!muted && !bgmStarted && audioLoaded) {
          bgmStarted = true;
          audioMgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
        }
        return muted;
      },
      isMuted: () => audioMgr.isMuted()
    };
    const persistNow = () => {
      void saveState(SAVE_KEY, sim.buildSaveData());
    };
    const hud = new HudController(sim, audioBridge, persistNow);
    const saved = await loadState(SAVE_KEY, DEFAULT_SAVE);
    sim.hydrateFromSave(saved);
    hud.setSavedSnapshot(saved);
    registerAutoSave(() => sim.buildSaveData(), {
      intervalMs: 12e3,
      key: SAVE_KEY
    });
    const onPortClick = (port) => {
      if (sim.screen !== "playing") return;
      audioBridge.unlock();
      if (port === "aydhab") {
        if (!sim.tutorialDone && sim.tutorialStep === 2 && sim.canDispatchCaravan()) {
          if (sim.dispatchCaravan()) audioBridge.playCaravan();
        } else if (sim.dispatchDhow()) {
          audioBridge.playDhow();
        }
      } else if (port === "qus") {
        if (totalUnits(sim.stock.qus) > 0 && sim.canDispatchRiverboat()) {
          if (sim.dispatchRiverboat()) audioBridge.playRiverboat();
        } else if (sim.canDispatchCaravan()) {
          if (sim.dispatchCaravan()) audioBridge.playCaravan();
        } else {
          sim.emit("toast", "Qus Hub: send a Caravan from Aydhab to fill this Nile dock!");
        }
      } else if (port === "alexandria") {
        if (sim.canDispatchRiverboat()) {
          if (sim.dispatchRiverboat()) audioBridge.playRiverboat();
        } else {
          sim.triggerConcept("customs_duties", true);
        }
      }
    };
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#0f2c56",
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [new MapScene(sim, onPortClick)]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        return {
          screen: sim.screen,
          score: Math.round(sim.treasury),
          lives: 3,
          treasury: Math.round(sim.treasury),
          season: sim.season,
          month: sim.monthIndex + 1,
          monthName: sim.monthName,
          speed: sim.speed,
          efficiency: sim.efficiency,
          monsoon: sim.monsoon,
          aydhabStock: totalUnits(sim.stock.aydhab),
          qusStock: totalUnits(sim.stock.qus),
          alexandriaCleared: sim.stock.alexandriaClearedSeason,
          activeVessels: sim.vessels.length,
          tutorialStep: sim.tutorialStep,
          tutorialDone: sim.tutorialDone,
          activeStorm: Boolean(sim.activeStorm),
          player: { x: 0.458, y: 0.805 }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        hud.renderAll();
      },
      pause() {
        sim.setSpeed(0);
      },
      resume() {
        sim.setSpeed(1);
      },
      startGame() {
        sim.startNewCharter(false);
      },
      dispatchDhow() {
        return sim.dispatchDhow();
      },
      dispatchCaravan() {
        return sim.dispatchCaravan();
      },
      dispatchRiverboat() {
        return sim.dispatchRiverboat();
      },
      resolveStorm(choice) {
        sim.resolveStorm(choice);
      },
      advanceToLedger() {
        sim.concludeSeason();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVdabHlCbS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2VkdWNhdGlvbi50cyIsICIuLi9zcmMvc2ltL1RyYWRlU2ltLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBjcmVhdGVBdWRpbyB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCByZWdpc3RlckF1dG9TYXZlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgdG90YWxVbml0cywgVHJhZGVTaW0gfSBmcm9tICcuL3NpbS9UcmFkZVNpbSc7XG5pbXBvcnQgdHlwZSB7IFBvcnRJZCwgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIsIHR5cGUgQXVkaW9CcmlkZ2UgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdyZWRfc2VhX3NwaWNlX3dpbmRzX3YxJztcblxuY29uc3QgREVGQVVMVF9TQVZFOiBTYXZlRGF0YSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgYmVzdFRyZWFzdXJ5OiAzMjAsXG4gIGJlc3RFZmZpY2llbmN5OiAwLFxuICBzZWFzb25zQ29tcGxldGVkOiAwLFxuICBhY3RpdmVSdW46IG51bGwsXG59O1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIG9mZmxpbmUgT0ZMIGZvbnRzIGJlZm9yZSByZW5kZXJpbmcgY2FudmFzIHRleHRcbiAgaWYgKGRvY3VtZW50LmZvbnRzPy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZSBmb250IGxvYWRpbmcgdGltZW91dFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBUcmFkZVNpbSgpO1xuXG4gIC8vIEF1ZGlvIHNldHVwIHZpYSBAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvXG4gIGNvbnN0IGF1ZGlvTWdyID0gY3JlYXRlQXVkaW8oe1xuICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgbXV0ZVN0b3JhZ2VLZXk6ICdyZWRfc2VhX3NwaWNlX3dpbmRzX211dGVkJyxcbiAgfSk7XG5cbiAgbGV0IGJnbVN0YXJ0ZWQgPSBmYWxzZTtcbiAgbGV0IGF1ZGlvTG9hZGVkID0gZmFsc2U7XG5cbiAgY29uc3QgZW5zdXJlQXVkaW9Mb2FkZWQgPSBhc3luYyAoKSA9PiB7XG4gICAgaWYgKGF1ZGlvTG9hZGVkKSByZXR1cm47XG4gICAgYXVkaW9Mb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IGF1ZGlvTWdyLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9zcGljZV93aW5kcy5tcDMnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICBkaG93OiAnYXNzZXRzL2F1ZGlvL3NmeF9kaG93X3NhaWwud2F2JyxcbiAgICAgIGNhcmF2YW46ICdhc3NldHMvYXVkaW8vc2Z4X2NhcmF2YW5fYmVsbHMud2F2JyxcbiAgICAgIHJpdmVyYm9hdDogJ2Fzc2V0cy9hdWRpby9zZnhfcml2ZXJib2F0LndhdicsXG4gICAgICBjb2luczogJ2Fzc2V0cy9hdWRpby9zZnhfY29pbnMud2F2JyxcbiAgICAgIHN0b3JtOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdG9ybS53YXYnLFxuICAgICAgc3RhbXA6ICdhc3NldHMvYXVkaW8vc2Z4X3N0YW1wLndhdicsXG4gICAgfSk7XG4gICAgaWYgKCFiZ21TdGFydGVkICYmICFhdWRpb01nci5pc011dGVkKCkpIHtcbiAgICAgIGJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgYXVkaW9NZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhdWRpb0JyaWRnZTogQXVkaW9CcmlkZ2UgPSB7XG4gICAgdW5sb2NrOiAoKSA9PiB7XG4gICAgICBhdWRpb01nci51bmxvY2soKTtcbiAgICAgIHZvaWQgZW5zdXJlQXVkaW9Mb2FkZWQoKTtcbiAgICAgIGlmICghYmdtU3RhcnRlZCAmJiBhdWRpb0xvYWRlZCAmJiAhYXVkaW9NZ3IuaXNNdXRlZCgpKSB7XG4gICAgICAgIGJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICBhdWRpb01nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwbGF5Q2xpY2s6ICgpID0+IGF1ZGlvTWdyLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNDUgfSksXG4gICAgcGxheURob3c6ICgpID0+IGF1ZGlvTWdyLnBsYXlTZngoJ2Rob3cnLCB7IHZvbHVtZTogMC41NSB9KSxcbiAgICBwbGF5Q2FyYXZhbjogKCkgPT4gYXVkaW9NZ3IucGxheVNmeCgnY2FyYXZhbicsIHsgdm9sdW1lOiAwLjU1IH0pLFxuICAgIHBsYXlSaXZlcmJvYXQ6ICgpID0+IGF1ZGlvTWdyLnBsYXlTZngoJ3JpdmVyYm9hdCcsIHsgdm9sdW1lOiAwLjU1IH0pLFxuICAgIHBsYXlDb2luczogKCkgPT4gYXVkaW9NZ3IucGxheVNmeCgnY29pbnMnLCB7IHZvbHVtZTogMC42IH0pLFxuICAgIHBsYXlTdG9ybTogKCkgPT4gYXVkaW9NZ3IucGxheVNmeCgnc3Rvcm0nLCB7IHZvbHVtZTogMC42NSB9KSxcbiAgICBwbGF5U3RhbXA6ICgpID0+IGF1ZGlvTWdyLnBsYXlTZngoJ3N0YW1wJywgeyB2b2x1bWU6IDAuNjUgfSksXG4gICAgdG9nZ2xlTXV0ZTogKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSBhdWRpb01nci50b2dnbGVNdXRlKCk7XG4gICAgICBpZiAoIW11dGVkICYmICFiZ21TdGFydGVkICYmIGF1ZGlvTG9hZGVkKSB7XG4gICAgICAgIGJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICBhdWRpb01nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA0MDAgfSk7XG4gICAgICB9XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBhdWRpb01nci5pc011dGVkKCksXG4gIH07XG5cbiAgLy8gUGVyc2lzdCBzYXZlIGhlbHBlclxuICBjb25zdCBwZXJzaXN0Tm93ID0gKCkgPT4ge1xuICAgIHZvaWQgc2F2ZVN0YXRlKFNBVkVfS0VZLCBzaW0uYnVpbGRTYXZlRGF0YSgpKTtcbiAgfTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihzaW0sIGF1ZGlvQnJpZGdlLCBwZXJzaXN0Tm93KTtcblxuICAvLyBIeWRyYXRlIHBlcnNpc3RlbnQgcmVjb3Jkc1xuICBjb25zdCBzYXZlZCA9IGF3YWl0IGxvYWRTdGF0ZTxTYXZlRGF0YT4oU0FWRV9LRVksIERFRkFVTFRfU0FWRSk7XG4gIHNpbS5oeWRyYXRlRnJvbVNhdmUoc2F2ZWQpO1xuICBodWQuc2V0U2F2ZWRTbmFwc2hvdChzYXZlZCk7XG5cbiAgcmVnaXN0ZXJBdXRvU2F2ZSgoKSA9PiBzaW0uYnVpbGRTYXZlRGF0YSgpLCB7XG4gICAgaW50ZXJ2YWxNczogMTIwMDAsXG4gICAga2V5OiBTQVZFX0tFWSxcbiAgfSk7XG5cbiAgLy8gRGlyZWN0IHBvcnQtdGFwIGludGVyYWN0aW9uIG9uIHRoZSBQaGFzZXIgbWFwXG4gIGNvbnN0IG9uUG9ydENsaWNrID0gKHBvcnQ6IFBvcnRJZCkgPT4ge1xuICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBhdWRpb0JyaWRnZS51bmxvY2soKTtcbiAgICBpZiAocG9ydCA9PT0gJ2F5ZGhhYicpIHtcbiAgICAgIC8vIElmIEF5ZGhhYiBhbHJlYWR5IGhhcyBzdG9jayBhbmQgdHV0b3JpYWwgaXMgYXQgY2FyYXZhbiBzdGVwLCBzZW5kIGNhcmF2YW47IG90aGVyd2lzZSBzY2hlZHVsZSBkaG93XG4gICAgICBpZiAoIXNpbS50dXRvcmlhbERvbmUgJiYgc2ltLnR1dG9yaWFsU3RlcCA9PT0gMiAmJiBzaW0uY2FuRGlzcGF0Y2hDYXJhdmFuKCkpIHtcbiAgICAgICAgaWYgKHNpbS5kaXNwYXRjaENhcmF2YW4oKSkgYXVkaW9CcmlkZ2UucGxheUNhcmF2YW4oKTtcbiAgICAgIH0gZWxzZSBpZiAoc2ltLmRpc3BhdGNoRGhvdygpKSB7XG4gICAgICAgIGF1ZGlvQnJpZGdlLnBsYXlEaG93KCk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChwb3J0ID09PSAncXVzJykge1xuICAgICAgaWYgKHRvdGFsVW5pdHMoc2ltLnN0b2NrLnF1cykgPiAwICYmIHNpbS5jYW5EaXNwYXRjaFJpdmVyYm9hdCgpKSB7XG4gICAgICAgIGlmIChzaW0uZGlzcGF0Y2hSaXZlcmJvYXQoKSkgYXVkaW9CcmlkZ2UucGxheVJpdmVyYm9hdCgpO1xuICAgICAgfSBlbHNlIGlmIChzaW0uY2FuRGlzcGF0Y2hDYXJhdmFuKCkpIHtcbiAgICAgICAgaWYgKHNpbS5kaXNwYXRjaENhcmF2YW4oKSkgYXVkaW9CcmlkZ2UucGxheUNhcmF2YW4oKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNpbS5lbWl0KCd0b2FzdCcsICdRdXMgSHViOiBzZW5kIGEgQ2FyYXZhbiBmcm9tIEF5ZGhhYiB0byBmaWxsIHRoaXMgTmlsZSBkb2NrIScpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAocG9ydCA9PT0gJ2FsZXhhbmRyaWEnKSB7XG4gICAgICBpZiAoc2ltLmNhbkRpc3BhdGNoUml2ZXJib2F0KCkpIHtcbiAgICAgICAgaWYgKHNpbS5kaXNwYXRjaFJpdmVyYm9hdCgpKSBhdWRpb0JyaWRnZS5wbGF5Uml2ZXJib2F0KCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzaW0udHJpZ2dlckNvbmNlcHQoJ2N1c3RvbXNfZHV0aWVzJywgdHJ1ZSk7XG4gICAgICB9XG4gICAgfVxuICB9O1xuXG4gIC8vIEJvb3QgUGhhc2VyIDQgd2l0aCByZXNwb25zaXZlIFJFU0laRSBzY2FsZSBhbmQgdHJpbGluZWFyIG1pcG1hcHBpbmdcbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1yb290JyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzBmMmM1NicsXG4gICAgcmVuZGVyOiB7XG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgfSxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICBzY2VuZTogW25ldyBNYXBTY2VuZShzaW0sIG9uUG9ydENsaWNrKV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nIGFuZCBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc2ltLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IE1hdGgucm91bmQoc2ltLnRyZWFzdXJ5KSxcbiAgICAgICAgbGl2ZXM6IDMsXG4gICAgICAgIHRyZWFzdXJ5OiBNYXRoLnJvdW5kKHNpbS50cmVhc3VyeSksXG4gICAgICAgIHNlYXNvbjogc2ltLnNlYXNvbixcbiAgICAgICAgbW9udGg6IHNpbS5tb250aEluZGV4ICsgMSxcbiAgICAgICAgbW9udGhOYW1lOiBzaW0ubW9udGhOYW1lLFxuICAgICAgICBzcGVlZDogc2ltLnNwZWVkLFxuICAgICAgICBlZmZpY2llbmN5OiBzaW0uZWZmaWNpZW5jeSxcbiAgICAgICAgbW9uc29vbjogc2ltLm1vbnNvb24sXG4gICAgICAgIGF5ZGhhYlN0b2NrOiB0b3RhbFVuaXRzKHNpbS5zdG9jay5heWRoYWIpLFxuICAgICAgICBxdXNTdG9jazogdG90YWxVbml0cyhzaW0uc3RvY2sucXVzKSxcbiAgICAgICAgYWxleGFuZHJpYUNsZWFyZWQ6IHNpbS5zdG9jay5hbGV4YW5kcmlhQ2xlYXJlZFNlYXNvbixcbiAgICAgICAgYWN0aXZlVmVzc2Vsczogc2ltLnZlc3NlbHMubGVuZ3RoLFxuICAgICAgICB0dXRvcmlhbFN0ZXA6IHNpbS50dXRvcmlhbFN0ZXAsXG4gICAgICAgIHR1dG9yaWFsRG9uZTogc2ltLnR1dG9yaWFsRG9uZSxcbiAgICAgICAgYWN0aXZlU3Rvcm06IEJvb2xlYW4oc2ltLmFjdGl2ZVN0b3JtKSxcbiAgICAgICAgcGxheWVyOiB7IHg6IDAuNDU4LCB5OiAwLjgwNSB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjEpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIGh1ZC5yZW5kZXJBbGwoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFNwZWVkKDApO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFNwZWVkKDEpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0TmV3Q2hhcnRlcihmYWxzZSk7XG4gICAgfSxcbiAgICBkaXNwYXRjaERob3coKSB7XG4gICAgICByZXR1cm4gc2ltLmRpc3BhdGNoRGhvdygpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2hDYXJhdmFuKCkge1xuICAgICAgcmV0dXJuIHNpbS5kaXNwYXRjaENhcmF2YW4oKTtcbiAgICB9LFxuICAgIGRpc3BhdGNoUml2ZXJib2F0KCkge1xuICAgICAgcmV0dXJuIHNpbS5kaXNwYXRjaFJpdmVyYm9hdCgpO1xuICAgIH0sXG4gICAgcmVzb2x2ZVN0b3JtKGNob2ljZTogJ2pldHRpc29uJyB8ICd3ZWF0aGVyJykge1xuICAgICAgc2ltLnJlc29sdmVTdG9ybShjaG9pY2UpO1xuICAgIH0sXG4gICAgYWR2YW5jZVRvTGVkZ2VyKCkge1xuICAgICAgc2ltLmNvbmNsdWRlU2Vhc29uKCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgUE9SVF9DQVBBQ0lUWSwgdG90YWxVbml0cywgdHlwZSBUcmFkZVNpbSB9IGZyb20gJy4uL3NpbS9UcmFkZVNpbSc7XG5pbXBvcnQgdHlwZSB7IFBvcnRJZCwgVmVzc2VsIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBDSEFSVF9XID0gMjA0ODtcbmNvbnN0IENIQVJUX0ggPSAxMDI0O1xuXG5pbnRlcmZhY2UgUG9pbnQge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbn1cblxuLy8gR2VvZ3JhcGhpY2FsbHkgYWxpZ25lZCBub3JtYWxpemVkIHdheXBvaW50cyBvbiByZWRfc2VhX2NoYXJ0LnBuZyAoMjA0OHgxMDI0KVxuY29uc3QgUk9VVEVTOiBSZWNvcmQ8J2Rob3cnIHwgJ2NhcmF2YW4nIHwgJ3JpdmVyYm9hdCcsIFBvaW50W10+ID0ge1xuICBkaG93OiBbXG4gICAgeyB4OiAwLjU0NSAqIENIQVJUX1csIHk6IDAuODggKiBDSEFSVF9IIH0sXG4gICAgeyB4OiAwLjQ5NSAqIENIQVJUX1csIHk6IDAuNzggKiBDSEFSVF9IIH0sXG4gICAgeyB4OiAwLjQzMiAqIENIQVJUX1csIHk6IDAuNjk1ICogQ0hBUlRfSCB9LFxuICBdLFxuICBjYXJhdmFuOiBbXG4gICAgeyB4OiAwLjQzMiAqIENIQVJUX1csIHk6IDAuNjk1ICogQ0hBUlRfSCB9LFxuICAgIHsgeDogMC4zNjUgKiBDSEFSVF9XLCB5OiAwLjY1NSAqIENIQVJUX0ggfSxcbiAgICB7IHg6IDAuMjg1ICogQ0hBUlRfVywgeTogMC42MTUgKiBDSEFSVF9IIH0sXG4gIF0sXG4gIHJpdmVyYm9hdDogW1xuICAgIHsgeDogMC4yODUgKiBDSEFSVF9XLCB5OiAwLjYxNSAqIENIQVJUX0ggfSxcbiAgICB7IHg6IDAuMjM2ICogQ0hBUlRfVywgeTogMC41NDUgKiBDSEFSVF9IIH0sXG4gICAgeyB4OiAwLjIxNCAqIENIQVJUX1csIHk6IDAuNDYwICogQ0hBUlRfSCB9LFxuICAgIHsgeDogMC4yMTggKiBDSEFSVF9XLCB5OiAwLjM2NSAqIENIQVJUX0ggfSxcbiAgICB7IHg6IDAuMjMyICogQ0hBUlRfVywgeTogMC4yODUgKiBDSEFSVF9IIH0sXG4gICAgeyB4OiAwLjIxNCAqIENIQVJUX1csIHk6IDAuMjIwICogQ0hBUlRfSCB9LFxuICAgIHsgeDogMC4xNzggKiBDSEFSVF9XLCB5OiAwLjE5OCAqIENIQVJUX0ggfSxcbiAgXSxcbn07XG5cbmNvbnN0IFBPUlRfUE9TOiBSZWNvcmQ8UG9ydElkLCBQb2ludD4gPSB7XG4gIGF5ZGhhYjogeyB4OiAwLjQzMiAqIENIQVJUX1csIHk6IDAuNjk1ICogQ0hBUlRfSCB9LFxuICBxdXM6IHsgeDogMC4yODUgKiBDSEFSVF9XLCB5OiAwLjYxNSAqIENIQVJUX0ggfSxcbiAgYWxleGFuZHJpYTogeyB4OiAwLjE3OCAqIENIQVJUX1csIHk6IDAuMTk4ICogQ0hBUlRfSCB9LFxufTtcblxuaW50ZXJmYWNlIFdpbmRTdHJlYWsge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgbGVuOiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogVHJhZGVTaW07XG4gIHByaXZhdGUgb25Qb3J0Q2xpY2shOiAocG9ydDogUG9ydElkKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgcm91dGVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3aW5kR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcHVsc2VHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIHBvcnRTcHJpdGVzID0gbmV3IE1hcDxQb3J0SWQsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBwb3J0QmFkZ2VzID0gbmV3IE1hcDxQb3J0SWQsIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0PigpO1xuICBwcml2YXRlIHZlc3NlbFNwcml0ZXMgPSBuZXcgTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPigpO1xuICBwcml2YXRlIHN0b3JtU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuXG4gIHByaXZhdGUgd2luZFN0cmVha3M6IFdpbmRTdHJlYWtbXSA9IFtdO1xuICBwcml2YXRlIGFuaW1UaW1lID0gMDtcblxuICAvLyBEZW1vIGFtYmllbnQgdmVzc2VscyBvbiBUaXRsZSBzY3JlZW5cbiAgcHJpdmF0ZSBkZW1vU3ByaXRlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcihzaW06IFRyYWRlU2ltLCBvblBvcnRDbGljazogKHBvcnQ6IFBvcnRJZCkgPT4gdm9pZCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25Qb3J0Q2xpY2sgPSBvblBvcnRDbGljaztcbiAgfVxuXG4gIGluaXQoKTogdm9pZCB7XG4gICAgdGhpcy5wb3J0U3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMucG9ydEJhZGdlcy5jbGVhcigpO1xuICAgIHRoaXMudmVzc2VsU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuZGVtb1Nwcml0ZXMgPSBbXTtcbiAgICB0aGlzLmFuaW1UaW1lID0gMDtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjaGFydF9iZycsICdhc3NldHMvYmFja2dyb3VuZHMvcmVkX3NlYV9jaGFydC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Rob3cnLCAnYXNzZXRzL3Nwcml0ZXMvZGhvdy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhcmF2YW4nLCAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3JpdmVyYm9hdCcsICdhc3NldHMvc3ByaXRlcy9yaXZlcmJvYXQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwb3J0X2F5ZGhhYicsICdhc3NldHMvc3ByaXRlcy9wb3J0X2F5ZGhhYi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BvcnRfcXVzJywgJ2Fzc2V0cy9zcHJpdGVzL3BvcnRfcXVzLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG9ydF9hbGV4YW5kcmlhJywgJ2Fzc2V0cy9zcHJpdGVzL3BvcnRfYWxleGFuZHJpYS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N0b3JtX2Nsb3VkJywgJ2Fzc2V0cy9zcHJpdGVzL3N0b3JtX2Nsb3VkLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIDEuIEJhY2tncm91bmQgbWFyaXRpbWUgY2hhcnRcbiAgICB0aGlzLmFkZC5pbWFnZShDSEFSVF9XIC8gMiwgQ0hBUlRfSCAvIDIsICdjaGFydF9iZycpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gVHJhZGUgcm91dGUgbGluZXMgKyBhbmltYXRlZCB3aW5kIHN0cmVhbXNcbiAgICB0aGlzLnJvdXRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMud2luZEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcbiAgICB0aGlzLnB1bHNlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuICAgIHRoaXMuZHJhd1JvdXRlcygpO1xuXG4gICAgLy8gSW5pdGlhbGl6ZSBhbWJpZW50IFJlZCBTZWEgd2luZCBzdHJlYWtzXG4gICAgdGhpcy53aW5kU3RyZWFrcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjY7IGkrKykge1xuICAgICAgdGhpcy53aW5kU3RyZWFrcy5wdXNoKHtcbiAgICAgICAgeDogKDAuMzggKyBNYXRoLnJhbmRvbSgpICogMC4yNCkgKiBDSEFSVF9XLFxuICAgICAgICB5OiAoMC41NSArIE1hdGgucmFuZG9tKCkgKiAwLjQzKSAqIENIQVJUX0gsXG4gICAgICAgIGxlbjogMjggKyBNYXRoLnJhbmRvbSgpICogMzQsXG4gICAgICAgIHNwZWVkOiA0NSArIE1hdGgucmFuZG9tKCkgKiA0MCxcbiAgICAgICAgYWxwaGE6IDAuMjggKyBNYXRoLnJhbmRvbSgpICogMC4zNSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDMuIEludGVyYWN0aXZlIFBvcnRzXG4gICAgdGhpcy5jcmVhdGVQb3J0Tm9kZSgnYXlkaGFiJywgJ3BvcnRfYXlkaGFiJywgJ0FZREhBQicsICdSZWQgU2VhIFBvcnQnKTtcbiAgICB0aGlzLmNyZWF0ZVBvcnROb2RlKCdxdXMnLCAncG9ydF9xdXMnLCAnUVVTJywgJ05pbGUgSHViJyk7XG4gICAgdGhpcy5jcmVhdGVQb3J0Tm9kZSgnYWxleGFuZHJpYScsICdwb3J0X2FsZXhhbmRyaWEnLCAnQUxFWEFORFJJQScsICdDdXN0b21ob3VzZScpO1xuXG4gICAgLy8gNC4gU3Rvcm0gdm9ydGV4IHNwcml0ZSAoaGlkZGVuIHVudGlsIGEgc3Rvcm0gaGl0cylcbiAgICBjb25zdCBzdG9ybVB0ID0gdGhpcy5zYW1wbGVQb2x5bGluZShST1VURVMuZGhvdywgMC41Mik7XG4gICAgdGhpcy5zdG9ybVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2Uoc3Rvcm1QdC54LCBzdG9ybVB0LnksICdzdG9ybV9jbG91ZCcpXG4gICAgICAuc2V0U2NhbGUoMC43MilcbiAgICAgIC5zZXRBbHBoYSgwKVxuICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgIC8vIDUuIERlbW8gYW1iaWVudCB2ZXNzZWxzIGZvciBsaXZpbmcgdGl0bGUgYmFja2Ryb3BcbiAgICBjb25zdCBkZW1vRGhvdyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdkaG93Jykuc2V0U2NhbGUoMC4zMikuc2V0RGVwdGgoMTApO1xuICAgIGNvbnN0IGRlbW9DYXJhdmFuID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NhcmF2YW4nKS5zZXRTY2FsZSgwLjMyKS5zZXREZXB0aCgxMCk7XG4gICAgY29uc3QgZGVtb0JvYXQgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncml2ZXJib2F0Jykuc2V0U2NhbGUoMC4zMikuc2V0RGVwdGgoMTApO1xuICAgIHRoaXMuZGVtb1Nwcml0ZXMgPSBbZGVtb0Rob3csIGRlbW9DYXJhdmFuLCBkZW1vQm9hdF07XG5cbiAgICAvLyA2LiBTaW0gZXZlbnQgaG9va3NcbiAgICBjb25zdCBvbkFycml2ZWQgPSAocGF5bG9hZDogeyB2ZXNzZWw6IFZlc3NlbDsgcG9ydDogUG9ydElkOyBuZXREdWNhdHM6IG51bWJlciB9KSA9PiB7XG4gICAgICBjb25zdCBwb3MgPSBQT1JUX1BPU1twYXlsb2FkLnBvcnRdO1xuICAgICAgaWYgKHBheWxvYWQucG9ydCA9PT0gJ2FsZXhhbmRyaWEnICYmIHBheWxvYWQubmV0RHVjYXRzID4gMCkge1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHBvcy54LCBwb3MueSAtIDU0LCBgKyR7cGF5bG9hZC5uZXREdWNhdHN9IER1Y2F0c2AsICcjZmZlYTk0Jyk7XG4gICAgICB9IGVsc2UgaWYgKHBheWxvYWQucG9ydCA9PT0gJ2F5ZGhhYicpIHtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChwb3MueCwgcG9zLnkgLSA1NCwgJytTcGljZXMgVW5sb2FkZWQnLCAnI2Q5ZjJmZicpO1xuICAgICAgfSBlbHNlIGlmIChwYXlsb2FkLnBvcnQgPT09ICdxdXMnKSB7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQocG9zLngsIHBvcy55IC0gNTQsICcrQ2FyYXZhbiBBcnJpdmVkJywgJyNmZmUyYjgnKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgdGhpcy5zaW0ub24oJ3Zlc3NlbEFycml2ZWQnLCBvbkFycml2ZWQpO1xuXG4gICAgLy8gNy4gUmVzcG9uc2l2ZSBjYW1lcmEgZnJhbWluZ1xuICAgIGNvbnN0IGhhbmRsZVJlc2l6ZSA9ICgpID0+IHRoaXMudXBkYXRlQ2FtZXJhRnJhbWluZygpO1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhRnJhbWluZygpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIGhhbmRsZVJlc2l6ZSk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBoYW5kbGVSZXNpemUpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCd2ZXNzZWxBcnJpdmVkJywgb25BcnJpdmVkKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUG9ydE5vZGUoaWQ6IFBvcnRJZCwgdGV4dHVyZUtleTogc3RyaW5nLCB0aXRsZTogc3RyaW5nLCBzdWJ0aXRsZTogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgcG9zID0gUE9SVF9QT1NbaWRdO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UocG9zLngsIHBvcy55LCB0ZXh0dXJlS2V5KVxuICAgICAgLnNldFNjYWxlKDAuNDYpXG4gICAgICAuc2V0RGVwdGgoNylcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBzcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICBzY2FsZTogMC41MixcbiAgICAgICAgZHVyYXRpb246IDkwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5vblBvcnRDbGljayhpZCk7XG4gICAgfSk7XG5cbiAgICBzcHJpdGUub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4gc3ByaXRlLnNldFNjYWxlKDAuNDkpKTtcbiAgICBzcHJpdGUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiBzcHJpdGUuc2V0U2NhbGUoMC40NikpO1xuXG4gICAgdGhpcy5wb3J0U3ByaXRlcy5zZXQoaWQsIHNwcml0ZSk7XG5cbiAgICAvLyBEaWVnZXRpYyBicmFzcyBuYW1lcGxhdGUgYmVsb3cvYmVzaWRlIHBvcnRcbiAgICBjb25zdCBsYWJlbE9mZnNldFggPSBpZCA9PT0gJ2F5ZGhhYicgPyA3NCA6IGlkID09PSAncXVzJyA/IC04NCA6IDg4O1xuICAgIGNvbnN0IGxhYmVsT2Zmc2V0WSA9IGlkID09PSAnYWxleGFuZHJpYScgPyAtMTAgOiA4O1xuXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDgpO1xuICAgIGNvbnN0IHBpbGxXID0gMTQ4O1xuICAgIGNvbnN0IHBpbGxIID0gNDQ7XG4gICAgY29uc3QgYnggPSBwb3MueCArIGxhYmVsT2Zmc2V0WCAtIHBpbGxXIC8gMjtcbiAgICBjb25zdCBieSA9IHBvcy55ICsgbGFiZWxPZmZzZXRZIC0gcGlsbEggLyAyO1xuXG4gICAgYmcuZmlsbFN0eWxlKDB4MGYyYzU2LCAwLjkpO1xuICAgIGJnLmZpbGxSb3VuZGVkUmVjdChieCwgYnksIHBpbGxXLCBwaWxsSCwgOSk7XG4gICAgYmcubGluZVN0eWxlKDIsIDB4ZDlhODRlLCAxKTtcbiAgICBiZy5zdHJva2VSb3VuZGVkUmVjdChieCwgYnksIHBpbGxXLCBwaWxsSCwgOSk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQocG9zLnggKyBsYWJlbE9mZnNldFgsIHBvcy55ICsgbGFiZWxPZmZzZXRZIC0gOCwgdGl0bGUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY2ZGMnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDkpO1xuXG4gICAgY29uc3Qgc3RvY2tUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHBvcy54ICsgbGFiZWxPZmZzZXRYLCBwb3MueSArIGxhYmVsT2Zmc2V0WSArIDEwLCBzdWJ0aXRsZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBjb2xvcjogJyNmMGM5NmUnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDkpO1xuXG4gICAgdGhpcy5wb3J0QmFkZ2VzLnNldChpZCwgc3RvY2tUZXh0KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JvdXRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5yb3V0ZUdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIExlZyAxOiBSZWQgU2VhIE1vbnNvb24gRGhvdyBsYW5lIChjb2JhbHQtZ29sZCBkYXNoZWQpXG4gICAgdGhpcy5kcmF3RGFzaGVkUG9seWxpbmUoZywgUk9VVEVTLmRob3csIDB4ZjJjZjdlLCA0LjUsIDE4LCAxMiwgMC44NSk7XG4gICAgLy8gTGVnIDI6IEVhc3Rlcm4gRGVzZXJ0IENhbWVsIENhcmF2YW4gdHJhY2sgKG9jaHJlLWluayBkYXNoZWQpXG4gICAgdGhpcy5kcmF3RGFzaGVkUG9seWxpbmUoZywgUk9VVEVTLmNhcmF2YW4sIDB4N2MzZTEyLCA0LjUsIDEyLCAxMCwgMC44NSk7XG4gICAgLy8gTGVnIDM6IE5pbGUgUml2ZXJib2F0IGNoYW5uZWwgKGJyaWdodCB0dXJxdW9pc2UtZ29sZCBkYXNoZWQpXG4gICAgdGhpcy5kcmF3RGFzaGVkUG9seWxpbmUoZywgUk9VVEVTLnJpdmVyYm9hdCwgMHg3OWUyZDAsIDQuNSwgMTYsIDExLCAwLjg4KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Rhc2hlZFBvbHlsaW5lKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICBwdHM6IFBvaW50W10sXG4gICAgY29sb3I6IG51bWJlcixcbiAgICB3aWR0aDogbnVtYmVyLFxuICAgIGRhc2hMZW46IG51bWJlcixcbiAgICBnYXBMZW46IG51bWJlcixcbiAgICBhbHBoYTogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGcubGluZVN0eWxlKHdpZHRoLCBjb2xvciwgYWxwaGEpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgY29uc3QgYSA9IHB0c1tpXTtcbiAgICAgIGNvbnN0IGIgPSBwdHNbaSArIDFdO1xuICAgICAgY29uc3QgZHggPSBiLnggLSBhLng7XG4gICAgICBjb25zdCBkeSA9IGIueSAtIGEueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBjb25zdCBzdGVwID0gZGFzaExlbiArIGdhcExlbjtcbiAgICAgIGZvciAobGV0IGQgPSAwOyBkIDwgZGlzdDsgZCArPSBzdGVwKSB7XG4gICAgICAgIGNvbnN0IHQwID0gZCAvIGRpc3Q7XG4gICAgICAgIGNvbnN0IHQxID0gTWF0aC5taW4oMSwgKGQgKyBkYXNoTGVuKSAvIGRpc3QpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhhLnggKyBkeCAqIHQwLCBhLnkgKyBkeSAqIHQwKTtcbiAgICAgICAgZy5saW5lVG8oYS54ICsgZHggKiB0MSwgYS55ICsgZHkgKiB0MSk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FtZXJhRnJhbWluZygpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBpZiAoIWNhbSB8fCB2dyA8PSAwIHx8IHZoIDw9IDApIHJldHVybjtcblxuICAgIGNvbnN0IGlzUG9ydHJhaXQgPSB2aCA+IHZ3O1xuXG4gICAgLy8gRm9jdXMgYm91bmRpbmcgYm94IGFyb3VuZCB0aGUgdGhyZWUtcG9ydCB0cmFkZSBjb3JyaWRvclxuICAgIC8vIEFsZXhhbmRyaWEgKDAuMTc4LCAwLjE5OCkgLT4gUXVzICgwLjI5NiwgMC42ODIpIC0+IEF5ZGhhYiAoMC40NTgsIDAuODA1KSAtPiBJbmRpYW4gT2NlYW4gZW50cnkgKDAuNTY1LCAwLjk2KVxuICAgIGlmIChpc1BvcnRyYWl0KSB7XG4gICAgICAvLyBGcmFtZSB0aGUgY29ycmlkb3Igc251Z2x5IG9uIHBvcnRyYWl0IHBob25lcywgbGVhdmluZyB0b3AvYm90dG9tIHJvb20gZm9yIEhVRFxuICAgICAgY29uc3QgZm9jdXNXID0gQ0hBUlRfVyAqIDAuNTQ7XG4gICAgICBjb25zdCBmb2N1c0ggPSBDSEFSVF9IICogMC45NDtcbiAgICAgIGNvbnN0IHpvb20gPSBNYXRoLm1pbih2dyAvIGZvY3VzVywgKHZoICogMC43MikgLyBmb2N1c0gpO1xuICAgICAgY2FtLnNldFpvb20oTWF0aC5tYXgoMC40MiwgTWF0aC5taW4oMS4xNSwgem9vbSkpKTtcbiAgICAgIGNhbS5jZW50ZXJPbihDSEFSVF9XICogMC4zNiwgQ0hBUlRfSCAqIDAuNTYpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBEZXNrdG9wICYgbGFuZHNjYXBlIHBob25lOiBzaG93IGdlbmVyb3VzIHN1bmxpdCBjaGFydCB3aXRoIGNvcnJpZG9yIGNlbnRlcmVkIHNsaWdodGx5IGxlZnQgb2Ygd2luZCBkaWFsXG4gICAgICBjb25zdCBmb2N1c1cgPSBDSEFSVF9XICogMC43NjtcbiAgICAgIGNvbnN0IGZvY3VzSCA9IENIQVJUX0ggKiAwLjk2O1xuICAgICAgY29uc3Qgem9vbSA9IE1hdGgubWF4KHZ3IC8gQ0hBUlRfVywgTWF0aC5taW4odncgLyBmb2N1c1csIHZoIC8gZm9jdXNIKSk7XG4gICAgICBjYW0uc2V0Wm9vbShNYXRoLm1heCgwLjU1LCBNYXRoLm1pbigxLjQsIHpvb20pKSk7XG4gICAgICBjYW0uY2VudGVyT24oQ0hBUlRfVyAqIDAuNDMsIENIQVJUX0ggKiAwLjUzKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNhbXBsZVBvbHlsaW5lKHB0czogUG9pbnRbXSwgdDogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgZHg6IG51bWJlcjsgZHk6IG51bWJlciB9IHtcbiAgICBjb25zdCBjbGFtcGVkID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdCkpO1xuICAgIGxldCB0b3RhbExlbiA9IDA7XG4gICAgY29uc3Qgc2VnTGVuczogbnVtYmVyW10gPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHB0cy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguaHlwb3QocHRzW2kgKyAxXS54IC0gcHRzW2ldLngsIHB0c1tpICsgMV0ueSAtIHB0c1tpXS55KTtcbiAgICAgIHNlZ0xlbnMucHVzaChsZW4pO1xuICAgICAgdG90YWxMZW4gKz0gbGVuO1xuICAgIH1cbiAgICBsZXQgdGFyZ2V0ID0gY2xhbXBlZCAqIHRvdGFsTGVuO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2VnTGVucy5sZW5ndGg7IGkrKykge1xuICAgICAgaWYgKHRhcmdldCA8PSBzZWdMZW5zW2ldIHx8IGkgPT09IHNlZ0xlbnMubGVuZ3RoIC0gMSkge1xuICAgICAgICBjb25zdCBsb2NhbFQgPSBzZWdMZW5zW2ldID4gMCA/IHRhcmdldCAvIHNlZ0xlbnNbaV0gOiAwO1xuICAgICAgICBjb25zdCBhID0gcHRzW2ldO1xuICAgICAgICBjb25zdCBiID0gcHRzW2kgKyAxXTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICB4OiBhLnggKyAoYi54IC0gYS54KSAqIGxvY2FsVCxcbiAgICAgICAgICB5OiBhLnkgKyAoYi55IC0gYS55KSAqIGxvY2FsVCxcbiAgICAgICAgICBkeDogYi54IC0gYS54LFxuICAgICAgICAgIGR5OiBiLnkgLSBhLnksXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgICB0YXJnZXQgLT0gc2VnTGVuc1tpXTtcbiAgICB9XG4gICAgY29uc3QgbGFzdCA9IHB0c1twdHMubGVuZ3RoIC0gMV07XG4gICAgcmV0dXJuIHsgeDogbGFzdC54LCB5OiBsYXN0LnksIGR4OiAwLCBkeTogLTEgfTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoeDogbnVtYmVyLCB5OiBudW1iZXIsIGxhYmVsOiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgbGFiZWwsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMGYyYzU2JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDIwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gNDgsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxNDUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBTdGVwIHNpbXVsYXRpb25cbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIC8vIEFuaW1hdGUgd2luZCBjdXJyZW50cyBvdmVyIHRoZSBSZWQgU2VhXG4gICAgdGhpcy51cGRhdGVXaW5kU3RyZWFrcyhkdCk7XG5cbiAgICAvLyBVcGRhdGUgcG9ydCBzdG9jayBsYWJlbHMgJiB0dXRvcmlhbCBoaWdobGlnaHQgcmluZ1xuICAgIHRoaXMudXBkYXRlUG9ydFZpc3VhbHMoKTtcblxuICAgIC8vIFVwZGF0ZSB2ZXNzZWxzIChvciBkZW1vIHZlc3NlbHMgb24gVGl0bGUgc2NyZWVuKVxuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMudXBkYXRlRGVtb1Zlc3NlbHMoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgZm9yIChjb25zdCBkcyBvZiB0aGlzLmRlbW9TcHJpdGVzKSBkcy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHRoaXMuc3luY1Zlc3NlbHMoKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgc3Rvcm0gdm9ydGV4XG4gICAgaWYgKHRoaXMuc2ltLmFjdGl2ZVN0b3JtKSB7XG4gICAgICB0aGlzLnN0b3JtU3ByaXRlLnNldEFscGhhKDAuOTIpO1xuICAgICAgdGhpcy5zdG9ybVNwcml0ZS5yb3RhdGlvbiArPSBkdCAqIDEuNDtcbiAgICAgIGNvbnN0IHMgPSAwLjcyICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDQpICogMC4wNTtcbiAgICAgIHRoaXMuc3Rvcm1TcHJpdGUuc2V0U2NhbGUocyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3Rvcm1TcHJpdGUuc2V0QWxwaGEoMCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXaW5kU3RyZWFrcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMud2luZEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcbiAgICBjb25zdCByYWQgPSBQaGFzZXIuTWF0aC5EZWdUb1JhZCh0aGlzLnNpbS5tb25zb29uLmRpcmVjdGlvbkRlZyAtIDkwKTtcbiAgICBjb25zdCB2eCA9IE1hdGguY29zKHJhZCk7XG4gICAgY29uc3QgdnkgPSBNYXRoLnNpbihyYWQpO1xuICAgIGNvbnN0IHNwZWVkRmFjdG9yID0gdGhpcy5zaW0ubW9uc29vbi5zcGVlZE11bHRpcGxpZXI7XG4gICAgY29uc3QgY29sb3IgPSB0aGlzLnNpbS5tb25zb29uLnBoYXNlID09PSAnU1dfTU9OU09PTicgPyAweDliZjBlMSA6IDB4ZjRjZjgyO1xuXG4gICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLndpbmRTdHJlYWtzKSB7XG4gICAgICBzdC54ICs9IHZ4ICogc3Quc3BlZWQgKiBzcGVlZEZhY3RvciAqIGR0O1xuICAgICAgc3QueSArPSB2eSAqIHN0LnNwZWVkICogc3BlZWRGYWN0b3IgKiBkdDtcblxuICAgICAgLy8gV3JhcCBpbnNpZGUgUmVkIFNlYSBjb3JyaWRvciBib3hcbiAgICAgIGlmIChzdC54IDwgQ0hBUlRfVyAqIDAuMzYpIHN0LnggPSBDSEFSVF9XICogMC42MjtcbiAgICAgIGlmIChzdC54ID4gQ0hBUlRfVyAqIDAuNjIpIHN0LnggPSBDSEFSVF9XICogMC4zNjtcbiAgICAgIGlmIChzdC55IDwgQ0hBUlRfSCAqIDAuNTIpIHN0LnkgPSBDSEFSVF9IICogMC45NztcbiAgICAgIGlmIChzdC55ID4gQ0hBUlRfSCAqIDAuOTcpIHN0LnkgPSBDSEFSVF9IICogMC41MjtcblxuICAgICAgZy5saW5lU3R5bGUoMi41LCBjb2xvciwgc3QuYWxwaGEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKHN0LngsIHN0LnkpO1xuICAgICAgZy5saW5lVG8oc3QueCAtIHZ4ICogc3QubGVuLCBzdC55IC0gdnkgKiBzdC5sZW4pO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQb3J0VmlzdWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBheWRoYWJUb3QgPSB0b3RhbFVuaXRzKHRoaXMuc2ltLnN0b2NrLmF5ZGhhYik7XG4gICAgY29uc3QgcXVzVG90ID0gdG90YWxVbml0cyh0aGlzLnNpbS5zdG9jay5xdXMpO1xuXG4gICAgdGhpcy5wb3J0QmFkZ2VzLmdldCgnYXlkaGFiJyk/LnNldFRleHQoYCR7YXlkaGFiVG90fS8ke1BPUlRfQ0FQQUNJVFl9IGNyYXRlc2ApO1xuICAgIHRoaXMucG9ydEJhZGdlcy5nZXQoJ3F1cycpPy5zZXRUZXh0KGAke3F1c1RvdH0vJHtQT1JUX0NBUEFDSVRZfSBjcmF0ZXNgKTtcbiAgICB0aGlzLnBvcnRCYWRnZXMuZ2V0KCdhbGV4YW5kcmlhJyk/LnNldFRleHQoYCR7dGhpcy5zaW0uc3RvY2suYWxleGFuZHJpYUNsZWFyZWRTZWFzb259IGNsZWFyZWRgKTtcblxuICAgIC8vIERyYXcgdHV0b3JpYWwgdGFyZ2V0IHB1bHNlIG9uIG1hcCBwb3J0XG4gICAgY29uc3QgcGcgPSB0aGlzLnB1bHNlR3JhcGhpY3M7XG4gICAgcGcuY2xlYXIoKTtcbiAgICBpZiAodGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuc2ltLnR1dG9yaWFsRG9uZSkge1xuICAgICAgbGV0IHRhcmdldFBvcnQ6IFBvcnRJZCB8IG51bGwgPSBudWxsO1xuICAgICAgaWYgKHRoaXMuc2ltLnR1dG9yaWFsU3RlcCA9PT0gMSkgdGFyZ2V0UG9ydCA9ICdheWRoYWInO1xuICAgICAgZWxzZSBpZiAodGhpcy5zaW0udHV0b3JpYWxTdGVwID09PSAyKSB0YXJnZXRQb3J0ID0gJ2F5ZGhhYic7XG4gICAgICBlbHNlIGlmICh0aGlzLnNpbS50dXRvcmlhbFN0ZXAgPT09IDMpIHRhcmdldFBvcnQgPSAncXVzJztcbiAgICAgIGVsc2UgaWYgKHRoaXMuc2ltLnR1dG9yaWFsU3RlcCA9PT0gNCkgdGFyZ2V0UG9ydCA9ICdhbGV4YW5kcmlhJztcblxuICAgICAgaWYgKHRhcmdldFBvcnQpIHtcbiAgICAgICAgY29uc3QgcG9zID0gUE9SVF9QT1NbdGFyZ2V0UG9ydF07XG4gICAgICAgIGNvbnN0IHIgPSA2NCArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA1KSAqIDk7XG4gICAgICAgIHBnLmxpbmVTdHlsZSg0LCAweGZmZGY3MywgMC45KTtcbiAgICAgICAgcGcuc3Ryb2tlQ2lyY2xlKHBvcy54LCBwb3MueSwgcik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVEZW1vVmVzc2VscygpOiB2b2lkIHtcbiAgICBjb25zdCBbZGhvdywgY2FyYXZhbiwgYm9hdF0gPSB0aGlzLmRlbW9TcHJpdGVzO1xuICAgIGlmICghZGhvdyB8fCAhY2FyYXZhbiB8fCAhYm9hdCkgcmV0dXJuO1xuICAgIGRob3cuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICBjYXJhdmFuLnNldFZpc2libGUodHJ1ZSk7XG4gICAgYm9hdC5zZXRWaXNpYmxlKHRydWUpO1xuXG4gICAgY29uc3QgcDEgPSB0aGlzLnNhbXBsZVBvbHlsaW5lKFJPVVRFUy5kaG93LCAodGhpcy5hbmltVGltZSAqIDAuMTIpICUgMSk7XG4gICAgZGhvdy5zZXRQb3NpdGlvbihwMS54LCBwMS55KTtcbiAgICBkaG93LnNldFJvdGF0aW9uKE1hdGguYXRhbjIocDEuZHksIHAxLmR4KSArIE1hdGguUEkgLyAyKTtcblxuICAgIGNvbnN0IHAyID0gdGhpcy5zYW1wbGVQb2x5bGluZShST1VURVMuY2FyYXZhbiwgKHRoaXMuYW5pbVRpbWUgKiAwLjE0ICsgMC4zKSAlIDEpO1xuICAgIGNhcmF2YW4uc2V0UG9zaXRpb24ocDIueCwgcDIueSArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA3KSAqIDIuNSk7XG5cbiAgICBjb25zdCBwMyA9IHRoaXMuc2FtcGxlUG9seWxpbmUoUk9VVEVTLnJpdmVyYm9hdCwgKHRoaXMuYW5pbVRpbWUgKiAwLjEgKyAwLjYpICUgMSk7XG4gICAgYm9hdC5zZXRQb3NpdGlvbihwMy54LCBwMy55KTtcbiAgICBib2F0LnNldFJvdGF0aW9uKE1hdGguYXRhbjIocDMuZHksIHAzLmR4KSArIE1hdGguUEkgLyAyKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1Zlc3NlbHMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG5cbiAgICBmb3IgKGNvbnN0IHYgb2YgdGhpcy5zaW0udmVzc2Vscykge1xuICAgICAgYWN0aXZlSWRzLmFkZCh2LmlkKTtcbiAgICAgIGxldCBzcHJpdGUgPSB0aGlzLnZlc3NlbFNwcml0ZXMuZ2V0KHYuaWQpO1xuICAgICAgaWYgKCFzcHJpdGUpIHtcbiAgICAgICAgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgdi5raW5kKS5zZXRTY2FsZSgwLjMyKS5zZXREZXB0aCgxMik7XG4gICAgICAgIHRoaXMudmVzc2VsU3ByaXRlcy5zZXQodi5pZCwgc3ByaXRlKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgcHQgPSB0aGlzLnNhbXBsZVBvbHlsaW5lKFJPVVRFU1t2LmtpbmRdLCB2LnByb2dyZXNzKTtcbiAgICAgIGlmICh2LmtpbmQgPT09ICdjYXJhdmFuJykge1xuICAgICAgICBzcHJpdGUuc2V0UG9zaXRpb24ocHQueCwgcHQueSArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA5ICsgdi5pZCkgKiAyLjgpO1xuICAgICAgICBzcHJpdGUuc2V0Um90YXRpb24oTWF0aC5hdGFuMihwdC5keSwgcHQuZHgpIC0gTWF0aC5QSSk7IC8vIGNhcmF2YW4gZmFjZXMgbGVmdCBuYXRpdmVseVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc3ByaXRlLnNldFBvc2l0aW9uKHB0LngsIHB0LnkpO1xuICAgICAgICBzcHJpdGUuc2V0Um90YXRpb24oTWF0aC5hdGFuMihwdC5keSwgcHQuZHgpICsgTWF0aC5QSSAvIDIpOyAvLyBkaG93ICYgcml2ZXJib2F0IGZhY2UgdXAgbmF0aXZlbHlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByaXRlXSBvZiB0aGlzLnZlc3NlbFNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMudmVzc2VsU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB0eXBlIHsgQ29uY2VwdElkLCBUb29sSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2xvc3NhcnlFbnRyeSB7XG4gIHRlcm06IHN0cmluZztcbiAgZGVmaW5pdGlvbjogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIENvbmNlcHRFeHBsYW5hdGlvbiB7XG4gIGlkOiBDb25jZXB0SWQ7XG4gIGtpY2tlcjogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIHZvY2FiOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgVHV0b3JpYWxTdGVwSW5mbyB7XG4gIHN0ZXA6IG51bWJlcjtcbiAgdGl0bGU6IHN0cmluZztcbiAgYm9keTogc3RyaW5nO1xuICB0YXJnZXQ6ICd3aW5kJyB8ICdkaG93JyB8ICdjYXJhdmFuJyB8ICdyaXZlcmJvYXQnIHwgJ2RlbGl2ZXInO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIExvZ2lzdGljc1Rvb2xJbmZvIHtcbiAgaWQ6IFRvb2xJZDtcbiAgbmFtZTogc3RyaW5nO1xuICBzaG9ydEJlbmVmaXQ6IHN0cmluZztcbiAgZGVzY3JpcHRpb246IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IE1PTlRIX05BTUVTID0gW1xuICAnSmFuJywgJ0ZlYicsICdNYXInLCAnQXByJywgJ01heScsICdKdW4nLFxuICAnSnVsJywgJ0F1ZycsICdTZXAnLCAnT2N0JywgJ05vdicsICdEZWMnLFxuXSBhcyBjb25zdDtcblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZX1RFUk1TOiBHbG9zc2FyeUVudHJ5W10gPSBbXG4gIHtcbiAgICB0ZXJtOiAnTWFyaXRpbWUgRmFjdG9yJyxcbiAgICBkZWZpbml0aW9uOiAnQSB0cnVzdGVkIG1lcmNoYW50IG1hbmFnZXIgd2hvIGNvb3JkaW5hdGVzIHNoaXBzLCB3YXJlaG91c2VzLCBhbmQgdHJhZGUgcGF5bWVudHMgYWNyb3NzIGRpc3RhbnQgcG9ydHMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdNb25zb29uJyxcbiAgICBkZWZpbml0aW9uOiAnQSBzZWFzb25hbCB3aW5kIHRoYXQgcmV2ZXJzZXMgZGlyZWN0aW9uIHR3aWNlIGEgeWVhci4gU2FpbG9ycyB0aW1lZCBJbmRpYW4gT2NlYW4gYW5kIFJlZCBTZWEgdm95YWdlcyB0byByaWRlIHRoZXNlIHdpbmRzIGxpa2UgYSBuYXR1cmFsIGhpZ2h3YXkuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdEaG93JyxcbiAgICBkZWZpbml0aW9uOiAnQSBmYXN0IHdvb2RlbiBzYWlsaW5nIHNoaXAgd2l0aCBhIHRyaWFuZ3VsYXIgbGF0ZWVuIHNhaWwsIGlkZWFsIGZvciBjYXRjaGluZyBSZWQgU2VhIGFuZCBJbmRpYW4gT2NlYW4gbW9uc29vbiB3aW5kcy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0NhcmF2YW4nLFxuICAgIGRlZmluaXRpb246ICdBIGdyb3VwIG9mIHRyYWRlcnMgYW5kIHBhY2sgY2FtZWxzIHRyYXZlbGluZyB0b2dldGhlciBhY3Jvc3MgdGhlIGRlc2VydCBmb3Igc2FmZXR5LCBjYXJyeWluZyBzcGljZXMgZnJvbSBSZWQgU2VhIHBvcnRzIHRvIHRoZSBOaWxlLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnUml2ZXJib2F0IChGZWx1Y2NhKScsXG4gICAgZGVmaW5pdGlvbjogJ0Egc2xlZWsgd29vZGVuIE5pbGUgY2FyZ28gYm9hdCB0aGF0IGNhcnJpZXMgc3BpY2VzIGFuZCBzaWxrIG5vcnRoIGFsb25nIHRoZSByaXZlciBjdXJyZW50IHRvd2FyZCBDYWlybyBhbmQgQWxleGFuZHJpYS4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0N1c3RvbWhvdXNlJyxcbiAgICBkZWZpbml0aW9uOiAnQW4gb2ZmaWNpYWwgaGFyYm9yIGJ1aWxkaW5nIHdoZXJlIGNsZXJrcyB3ZWlnaCBpbmNvbWluZyBnb29kcywgaW5zcGVjdCBxdWFsaXR5LCBhbmQgY29sbGVjdCB0cmFkZSB0YXhlcyBiZWZvcmUgY2FyZ28gZW50ZXJzIHRoZSBtYXJrZXQuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdUYXJpZmYgLyBEdXR5JyxcbiAgICBkZWZpbml0aW9uOiAnQSBnb3Zlcm5tZW50IHRheCBjb2xsZWN0ZWQgb24gaW1wb3J0ZWQgb3IgZXhwb3J0ZWQgZ29vZHMgYXQgYSBjdXN0b21ob3VzZS4gRmF0aW1pZCBDYWlybyBmdW5kZWQgc2Nob29scywgZmxlZXRzLCBhbmQgcm9hZHMgd2l0aCB0aGVzZSBkdXRpZXMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdKZXR0aXNvbicsXG4gICAgZGVmaW5pdGlvbjogJ0RlbGliZXJhdGVseSB0b3NzaW5nIGxvd2VyLXZhbHVlIGNhcmdvIG92ZXJib2FyZCBkdXJpbmcgYSBzdG9ybSBzbyBhIHNoaXAgZmxvYXRzIGhpZ2hlciwgbW92ZXMgZmFzdGVyLCBhbmQgc2F2ZXMgaXRzIG1vc3QgcHJlY2lvdXMgZ29vZHMuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdBbm51YWwgTGVkZ2VyJyxcbiAgICBkZWZpbml0aW9uOiAnQSB5ZWFybHkgYWNjb3VudGluZyByZWNvcmQgdGhhdCBzdWJ0cmFjdHMgYWxsIGJ1c2luZXNzIGV4cGVuc2VzIChjaGFydGVycywgd2FnZXMsIGR1dGllcywgbG9zc2VzKSBmcm9tIHNhbGVzIHJldmVudWUgdG8gcmV2ZWFsIG5ldCBwcm9maXQuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdDYXJnbyBNYW5pZmVzdCcsXG4gICAgZGVmaW5pdGlvbjogJ0FuIG9mZmljaWFsIHBhY2tpbmcgbGlzdCBkZXRhaWxpbmcgZXZlcnkgc3BpY2UgY3JhdGUgYW5kIHRleHRpbGUgYmFsZSBvbiBib2FyZCBzbyB3YXJlaG91c2VzIGFuZCBjdXN0b21ob3VzZXMgY2FuIHByb2Nlc3Mgc2hpcG1lbnRzIGZhc3Rlci4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfRVhQTEFOQVRJT05TOiBSZWNvcmQ8Q29uY2VwdElkLCBDb25jZXB0RXhwbGFuYXRpb24+ID0ge1xuICBtb25zb29uX2RpYWw6IHtcbiAgICBpZDogJ21vbnNvb25fZGlhbCcsXG4gICAga2lja2VyOiAnTmF2aWdhdGlvbiAmIEdlb2dyYXBoeScsXG4gICAgdGl0bGU6ICdIb3cgdGhlIE1vbnNvb24gV2luZCBEaWFsIFdvcmtzJyxcbiAgICBib2R5OiAnU2Vhc29uYWwgbW9uc29vbiB3aW5kcyByZXZlcnNlIGFjcm9zcyB0aGUgeWVhci4gRnJvbSBBcHJpbCB0byBTZXB0ZW1iZXIsIFNvdXRod2VzdCBNb25zb29uIHRhaWx3aW5kcyBwdXNoIGRob3dzIHN3aWZ0bHkgbm9ydGggaW50byBBeWRoYWIgKCszNSUgdG8gKzUwJSBzcGVlZCkuIEZyb20gTm92ZW1iZXIgdG8gRmVicnVhcnksIE5vcnRoZWFzdCBoZWFkd2luZHMgc2xvdyBkaG93cyBkb3duIGFuZCByYWlzZSBzdG9ybSByaXNrLicsXG4gICAgdm9jYWI6ICdWb2NhYnVsYXJ5IFx1MjAxNCBNb25zb29uOiBBIHJlbGlhYmxlIHNlYXNvbmFsIHdpbmQgdGhhdCBzaGlmdHMgZGlyZWN0aW9uIGVhY2ggaGFsZi15ZWFyLCBndWlkaW5nIGFuY2llbnQgbWFyaXRpbWUgc2NoZWR1bGVzLicsXG4gIH0sXG4gIHBvcnRfc3RvcmFnZToge1xuICAgIGlkOiAncG9ydF9zdG9yYWdlJyxcbiAgICBraWNrZXI6ICdXYXJlaG91c2UgTG9naXN0aWNzJyxcbiAgICB0aXRsZTogJ1BvcnQgU3RvcmFnZSAmIFNwaWNlIFNwb2lsYWdlJyxcbiAgICBib2R5OiAnWW91ciBwb3J0IHdhcmVob3VzZSBpcyBmaWxsaW5nIHVwISBXaGVuIHNwaWNlcyBzaXQgc3RhY2tlZCBpbiBob3QgY29hc3RhbCBzaGVkcyBhYm92ZSA4MCUgY2FwYWNpdHksIGRhbXBuZXNzIGFuZCBoZWF0IGNhdXNlIHNwb2lsYWdlLiBLZWVwIGNhcmdvIGZsb3dpbmcgYWxvbmcgYWxsIHRocmVlIGxlZ3NcdTIwMTRBeWRoYWIgXHUyMTkyIFF1cyBcdTIxOTIgQWxleGFuZHJpYVx1MjAxNHRvIGF2b2lkIGJvdHRsZW5lY2tzLicsXG4gICAgdm9jYWI6ICdWb2NhYnVsYXJ5IFx1MjAxNCBCb3R0bGVuZWNrOiBBIHNsb3cgc3BvdCBpbiBhIHN1cHBseSBjaGFpbiB3aGVyZSBnb29kcyBwaWxlIHVwIGZhc3RlciB0aGFuIHRoZXkgY2FuIGJlIG1vdmVkIGZvcndhcmQuJyxcbiAgfSxcbiAgc3Rvcm1famV0dGlzb246IHtcbiAgICBpZDogJ3N0b3JtX2pldHRpc29uJyxcbiAgICBraWNrZXI6ICdSaXNrIE1hbmFnZW1lbnQnLFxuICAgIHRpdGxlOiAnU3VkZGVuIFdlYXRoZXIgU2hpZnRzICYgSmV0dGlzb25pbmcgQ2FyZ28nLFxuICAgIGJvZHk6ICdSZWQgU2VhIHNxdWFsbHMgY2FuIHN0cmlrZSB3aXRob3V0IHdhcm5pbmcuIEhpc3RvcmljYWwgY2FwdGFpbnMgcHJhY3RpY2VkIFwiamV0dGlzb25cIlx1MjAxNHRvc3NpbmcgaGVhdmllciwgbG93ZXItdmFsdWUgcGVwcGVyIHNhY2tzIG92ZXJib2FyZCBzbyB0aGUgc2hpcCByb2RlIGhpZ2hlciBpbiB0aGUgd2F2ZXMgYW5kIHNhdmVkIHJhcmUgY2xvdmVzIGFuZCBzaWxrIGZyb20gc2lua2luZyBvciBzcG9pbGluZy4nLFxuICAgIHZvY2FiOiAnVm9jYWJ1bGFyeSBcdTIwMTQgSmV0dGlzb246IFRocm93aW5nIGxlc3MgdmFsdWFibGUgY2FyZ28gb3ZlcmJvYXJkIGluIGFuIGVtZXJnZW5jeSB0byBsaWdodGVuIGEgdmVzc2VsIGFuZCBvdXRydW4gZGFuZ2VyLicsXG4gIH0sXG4gIGN1c3RvbXNfZHV0aWVzOiB7XG4gICAgaWQ6ICdjdXN0b21zX2R1dGllcycsXG4gICAga2lja2VyOiAnQWxleGFuZHJpYSBDdXN0b21ob3VzZScsXG4gICAgdGl0bGU6ICdDbGVhcmluZyBDYXJnbyAmIFBheWluZyBDdXN0b21zIER1dGllcycsXG4gICAgYm9keTogJ1lvdXIgZmlyc3Qgcml2ZXJib2F0IHJlYWNoZWQgQWxleGFuZHJpYSEgQ2xlcmtzIGF0IHRoZSBGYXRpbWlkIEN1c3RvbWhvdXNlIGluc3BlY3QgdGhlIHNwaWNlcywgY29sbGVjdCBhIHNtYWxsIHBlcmNlbnRhZ2UgdGFyaWZmIChjdXN0b21zIGR1dHkpIGZvciB0aGUgdHJlYXN1cnksIGFuZCByZWxlYXNlIHRoZSByZXN0IHRvIE1lZGl0ZXJyYW5lYW4gYnV5ZXJzIGZvciBnb2xkIGR1Y2F0cy4nLFxuICAgIHZvY2FiOiAnVm9jYWJ1bGFyeSBcdTIwMTQgVGFyaWZmIChEdXR5KTogQSBwZXJjZW50YWdlIHRheCBjb2xsZWN0ZWQgYXQgYSBwb3J0IGN1c3RvbWhvdXNlIHdoZW4gdHJhZGUgZ29vZHMgYXJyaXZlLicsXG4gIH0sXG4gIGFubnVhbF9sZWRnZXI6IHtcbiAgICBpZDogJ2FubnVhbF9sZWRnZXInLFxuICAgIGtpY2tlcjogJ1JlYWwtV29ybGQgQWNjb3VudGluZycsXG4gICAgdGl0bGU6ICdCYWxhbmNpbmcgdGhlIEFubnVhbCBMZWRnZXInLFxuICAgIGJvZHk6ICdBdCB0aGUgZW5kIG9mIGV2ZXJ5IDEyLW1vbnRoIHNlYXNvbiwgYSBNYXJpdGltZSBGYWN0b3IgcHJlcGFyZXMgYW4gQW5udWFsIExlZGdlci4gR3Jvc3Mgc2FsZXMgc291bmQgYmlnLCBidXQgdHJ1ZSBzdWNjZXNzIGlzIE5ldCBQcm9maXRcdTIwMTR3aGF0IHJlbWFpbnMgYWZ0ZXIgc3VidHJhY3RpbmcgZGhvdyBjaGFydGVycywgY2FyYXZhbiB3YWdlcywgTmlsZSB0b2xscywgZHV0aWVzLCBhbmQgc3Rvcm0gbG9zc2VzLicsXG4gICAgdm9jYWI6ICdWb2NhYnVsYXJ5IFx1MjAxNCBOZXQgUHJvZml0OiBUb3RhbCBtb25leSBlYXJuZWQgZnJvbSBzYWxlcyBtaW51cyBldmVyeSBidXNpbmVzcyBleHBlbnNlIGFuZCB0YXguJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TVEVQUzogVHV0b3JpYWxTdGVwSW5mb1tdID0gW1xuICB7XG4gICAgc3RlcDogMCxcbiAgICB0aXRsZTogJ1N0ZXAgMTogUmVhZCB0aGUgTW9uc29vbiBXaW5kIERpYWwnLFxuICAgIGJvZHk6ICdUYXAgdGhlIGJyYXNzIE1vbnNvb24gRGlhbCBvbiB0aGUgcmlnaHQgdG8gY2hlY2sgd2luZCBkaXJlY3Rpb24gYW5kIGxlYXJuIHdoZW4gZGhvd3Mgc2FpbCBmYXN0ZXN0LicsXG4gICAgdGFyZ2V0OiAnd2luZCcsXG4gIH0sXG4gIHtcbiAgICBzdGVwOiAxLFxuICAgIHRpdGxlOiAnU3RlcCAyOiBTY2hlZHVsZSBhIE1vbnNvb24gRGhvdycsXG4gICAgYm9keTogJ1RhcCBcIlNjaGVkdWxlIERob3dcIiAob3IgQXlkaGFiIHBvcnQpIHRvIGJyaW5nIEluZGlhbiBPY2VhbiBzcGljZXMgJiB0ZXh0aWxlcyB1cCB0aGUgUmVkIFNlYS4nLFxuICAgIHRhcmdldDogJ2Rob3cnLFxuICB9LFxuICB7XG4gICAgc3RlcDogMixcbiAgICB0aXRsZTogJ1N0ZXAgMzogRGlzcGF0Y2ggYSBDYW1lbCBDYXJhdmFuJyxcbiAgICBib2R5OiAnT25jZSBzcGljZXMgbGFuZCBhdCBBeWRoYWIsIHRhcCBcIlNlbmQgQ2FyYXZhblwiIHRvIGNhcnJ5IHRoZW0gYWNyb3NzIHRoZSBFYXN0ZXJuIERlc2VydCB0byBRdXMuJyxcbiAgICB0YXJnZXQ6ICdjYXJhdmFuJyxcbiAgfSxcbiAge1xuICAgIHN0ZXA6IDMsXG4gICAgdGl0bGU6ICdTdGVwIDQ6IExhdW5jaCBhIE5pbGUgUml2ZXJib2F0JyxcbiAgICBib2R5OiAnV2hlbiB5b3VyIGNhcmF2YW4gcmVhY2hlcyBRdXMsIHRhcCBcIkxhdW5jaCBSaXZlcmJvYXRcIiB0byBzYWlsIGRvd24gdGhlIE5pbGUgdG8gQWxleGFuZHJpYS4nLFxuICAgIHRhcmdldDogJ3JpdmVyYm9hdCcsXG4gIH0sXG4gIHtcbiAgICBzdGVwOiA0LFxuICAgIHRpdGxlOiAnU3RlcCA1OiBDbGVhciBDdXN0b21zICYgRWFybiBEdWNhdHMhJyxcbiAgICBib2R5OiAnV2F0Y2ggeW91ciByaXZlcmJvYXQgZG9jayBhdCBBbGV4YW5kcmlhIEN1c3RvbWhvdXNlIHRvIGNvbGxlY3QgZ29sZCBkdWNhdHMuIEtlZXAgYWxsIDMgbGVncyBmbG93aW5nIHVudGlsIERlY2VtYmVyIScsXG4gICAgdGFyZ2V0OiAnZGVsaXZlcicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgTE9HSVNUSUNTX1RPT0xTOiBSZWNvcmQ8VG9vbElkLCBMb2dpc3RpY3NUb29sSW5mbz4gPSB7XG4gIG1hbmlmZXN0OiB7XG4gICAgaWQ6ICdtYW5pZmVzdCcsXG4gICAgbmFtZTogJ1N0YW5kYXJkaXplZCBDYXJnbyBNYW5pZmVzdCcsXG4gICAgc2hvcnRCZW5lZml0OiAnKzE1JSBDYXJhdmFuIENhcGFjaXR5JyxcbiAgICBkZXNjcmlwdGlvbjogJ1JlYWwtd29ybGQgbWVyY2hhbnRzIGxvZ2dlZCBldmVyeSBjcmF0ZSBvbiBhIHdyaXR0ZW4gbWFuaWZlc3QsIHNwZWVkaW5nIHVwIGRlc2VydCBsb2FkaW5nIGFuZCByYWlzaW5nIGNhcmF2YW4gY2FwYWNpdHkgZnJvbSA0MCB0byA0NiB1bml0cy4nLFxuICB9LFxuICBjdXN0b21zX3NlYWw6IHtcbiAgICBpZDogJ2N1c3RvbXNfc2VhbCcsXG4gICAgbmFtZTogJ0N1c3RvbXMgUHJlLUNsZWFyYW5jZSBTZWFsJyxcbiAgICBzaG9ydEJlbmVmaXQ6ICdUYXJpZmYgMTUlIFx1MjE5MiAxMCUnLFxuICAgIGRlc2NyaXB0aW9uOiAnUHJlLXNlYWxlZCBjdXN0b21zIHBhcGVyd29yayBsZXRzIEFsZXhhbmRyaWEgY2xlcmtzIHZlcmlmeSB5b3VyIHJpdmVyYm9hdHMgZmFzdGVyLCBsb3dlcmluZyBjdXN0b21zIGR1dGllcyBmcm9tIDE1JSB0byAxMCUuJyxcbiAgfSxcbiAgYWxtYW5hYzoge1xuICAgIGlkOiAnYWxtYW5hYycsXG4gICAgbmFtZTogJ1JlZCBTZWEgTW9uc29vbiBBbG1hbmFjJyxcbiAgICBzaG9ydEJlbmVmaXQ6ICcxLU1vbnRoIFdpbmQgRm9yZWNhc3QnLFxuICAgIGRlc2NyaXB0aW9uOiAnUmVjb3JkZWQgd2luZCBjaGFydHMgZnJvbSB2ZXRlcmFuIGNhcHRhaW5zIGFkZCBhIG5leHQtbW9udGggd2luZCBhbmQgc3Rvcm0gcmlzayBmb3JlY2FzdCBkaXJlY3RseSBiZW5lYXRoIHlvdXIgTW9uc29vbiBEaWFsLicsXG4gIH0sXG59O1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBNT05USF9OQU1FUyB9IGZyb20gJy4uL2RhdGEvZWR1Y2F0aW9uJztcbmltcG9ydCB0eXBlIHtcbiAgQ2FyZ29Mb3QsXG4gIENvbmNlcHRJZCxcbiAgTW9uc29vblN0YXRlLFxuICBQb3J0U3RvY2ssXG4gIFNhdmVEYXRhLFxuICBTY3JlZW5Nb2RlLFxuICBTZWFzb25MZWRnZXIsXG4gIFN0b3JtRXZlbnQsXG4gIFRvb2xJZCxcbiAgVG9vbFVubG9ja3MsXG4gIFZlc3NlbCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgUE9SVF9DQVBBQ0lUWSA9IDEyMDtcbmV4cG9ydCBjb25zdCBTRUNPTkRTX1BFUl9NT05USCA9IDUuNTtcblxuZXhwb3J0IGNvbnN0IENPU1RTID0ge1xuICBkaG93OiA0NSxcbiAgY2FyYXZhbjogMzAsXG4gIHJpdmVyYm9hdDogMjUsXG59IGFzIGNvbnN0O1xuXG5leHBvcnQgY29uc3QgQ0FSR09fVkFMVUUgPSB7XG4gIGhpZ2g6IDQuNCwgLy8gQ2xvdmVzLCBDaW5uYW1vbiwgU2lsayBUZXh0aWxlcyAoZHVjYXRzIHBlciB1bml0KVxuICBsb3c6IDIuMywgIC8vIEJsYWNrIFBlcHBlciwgUmF3IENvdHRvbiAoZHVjYXRzIHBlciB1bml0KVxufSBhcyBjb25zdDtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldE1vbnNvb25Gb3JNb250aChtb250aEluZGV4OiBudW1iZXIpOiBNb25zb29uU3RhdGUge1xuICAvLyBtb250aEluZGV4OiAwID0gSmFuIC4uLiAxMSA9IERlY1xuICBjb25zdCBtID0gKChtb250aEluZGV4ICUgMTIpICsgMTIpICUgMTI7XG4gIGNvbnN0IG5leHRNID0gKG0gKyAxKSAlIDEyO1xuICBjb25zdCBuZXh0TGFiZWwgPVxuICAgIG5leHRNID49IDMgJiYgbmV4dE0gPD0gOFxuICAgICAgPyAnU1cgVGFpbHdpbmRzICgrNDAlKSdcbiAgICAgIDogbmV4dE0gPT09IDIgfHwgbmV4dE0gPT09IDlcbiAgICAgICAgPyAnU2hpZnRpbmcgQnJlZXplICgxLjBcdTAwRDcpJ1xuICAgICAgICA6ICdORSBIZWFkd2luZHMgKDAuN1x1MDBENyknO1xuXG4gIGlmIChtID49IDMgJiYgbSA8PSA4KSB7XG4gICAgLy8gQXByIC0gU2VwOiBTb3V0aHdlc3QgTW9uc29vbiBwdXNoZXMgZGhvd3Mgbm9ydGggaW50byB0aGUgUmVkIFNlYSFcbiAgICBjb25zdCBwZWFrID0gbSA9PT0gNSB8fCBtID09PSA2O1xuICAgIHJldHVybiB7XG4gICAgICBwaGFzZTogJ1NXX01PTlNPT04nLFxuICAgICAgbGFiZWw6IHBlYWsgPyAnUGVhayBTVyBNb25zb29uJyA6ICdTVyBNb25zb29uJyxcbiAgICAgIGRpcmVjdGlvbkRlZzogMjUsIC8vIGJsb3dpbmcgTk5FIChmYXZvcmFibGUgdGFpbHdpbmQpXG4gICAgICBzcGVlZE11bHRpcGxpZXI6IHBlYWsgPyAxLjUgOiAxLjM1LFxuICAgICAgc3Rvcm1DaGFuY2U6IHBlYWsgPyAwLjM1IDogMC4yMixcbiAgICAgIG5leHRNb250aEZvcmVjYXN0OiBgTmV4dCAoJHtNT05USF9OQU1FU1tuZXh0TV19KTogJHtuZXh0TGFiZWx9YCxcbiAgICB9O1xuICB9XG4gIGlmIChtID09PSAyIHx8IG0gPT09IDkpIHtcbiAgICAvLyBNYXIgJiBPY3Q6IFRyYW5zaXRpb25hbCB3aW5kc1xuICAgIHJldHVybiB7XG4gICAgICBwaGFzZTogJ1RSQU5TSVRJT04nLFxuICAgICAgbGFiZWw6ICdTaGlmdGluZyBXaW5kcycsXG4gICAgICBkaXJlY3Rpb25EZWc6IG0gPT09IDIgPyA5NSA6IDI2NSxcbiAgICAgIHNwZWVkTXVsdGlwbGllcjogMS4wLFxuICAgICAgc3Rvcm1DaGFuY2U6IDAuMyxcbiAgICAgIG5leHRNb250aEZvcmVjYXN0OiBgTmV4dCAoJHtNT05USF9OQU1FU1tuZXh0TV19KTogJHtuZXh0TGFiZWx9YCxcbiAgICB9O1xuICB9XG4gIC8vIE5vdiAtIEZlYjogTm9ydGhlYXN0IE1vbnNvb24gaGVhZHdpbmRzXG4gIHJldHVybiB7XG4gICAgcGhhc2U6ICdORV9NT05TT09OJyxcbiAgICBsYWJlbDogJ05FIE1vbnNvb24nLFxuICAgIGRpcmVjdGlvbkRlZzogMjA1LCAvLyBibG93aW5nIFNTVyAoaGVhZHdpbmQpXG4gICAgc3BlZWRNdWx0aXBsaWVyOiAwLjcyLFxuICAgIHN0b3JtQ2hhbmNlOiAwLjQ1LFxuICAgIG5leHRNb250aEZvcmVjYXN0OiBgTmV4dCAoJHtNT05USF9OQU1FU1tuZXh0TV19KTogJHtuZXh0TGFiZWx9YCxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRvdGFsVW5pdHMobG90OiBDYXJnb0xvdCk6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLnJvdW5kKGxvdC5oaWdoVmFsdWVVbml0cyArIGxvdC5sb3dWYWx1ZVVuaXRzKTtcbn1cblxuZXhwb3J0IGNsYXNzIFRyYWRlU2ltIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgc2NyZWVuOiBTY3JlZW5Nb2RlID0gJ3RpdGxlJztcbiAgdHJlYXN1cnkgPSAzMjA7XG4gIHNlYXNvbiA9IDE7XG4gIG1vbnRoSW5kZXggPSAwOyAvLyAwLi4xMVxuICBtb250aEVsYXBzZWQgPSAwO1xuICBzcGVlZDogMCB8IDEgfCAyID0gMTtcbiAgbW9kYWxQYXVzZURlcHRoID0gMDtcblxuICBzdG9jazogUG9ydFN0b2NrID0ge1xuICAgIGF5ZGhhYjogeyBoaWdoVmFsdWVVbml0czogMCwgbG93VmFsdWVVbml0czogMCB9LFxuICAgIHF1czogeyBoaWdoVmFsdWVVbml0czogMCwgbG93VmFsdWVVbml0czogMCB9LFxuICAgIGFsZXhhbmRyaWFDbGVhcmVkU2Vhc29uOiAwLFxuICAgIGFsZXhhbmRyaWFDbGVhcmVkVG90YWw6IDAsXG4gIH07XG5cbiAgdmVzc2VsczogVmVzc2VsW10gPSBbXTtcbiAgbmV4dFZlc3NlbElkID0gMTtcblxuICB1bmxvY2tzOiBUb29sVW5sb2NrcyA9IHtcbiAgICBtYW5pZmVzdDogZmFsc2UsXG4gICAgY3VzdG9tc19zZWFsOiBmYWxzZSxcbiAgICBhbG1hbmFjOiBmYWxzZSxcbiAgfTtcblxuICBzZWVuQ29uY2VwdHMgPSBuZXcgU2V0PENvbmNlcHRJZD4oKTtcbiAgdHV0b3JpYWxTdGVwID0gMDtcbiAgdHV0b3JpYWxEb25lID0gZmFsc2U7XG5cbiAgYWN0aXZlU3Rvcm06IFN0b3JtRXZlbnQgfCBudWxsID0gbnVsbDtcbiAgc3Rvcm1zVGhpc1NlYXNvbiA9IDA7XG4gIGxhc3RMZWRnZXI6IFNlYXNvbkxlZGdlciB8IG51bGwgPSBudWxsO1xuXG4gIC8vIFJ1bm5pbmcgc2Vhc29uIGFjY291bnRpbmdcbiAgcHJpdmF0ZSBzZWFzb25Hcm9zcyA9IDA7XG4gIHByaXZhdGUgc2Vhc29uRGhvd0ZlZXMgPSAwO1xuICBwcml2YXRlIHNlYXNvbkNhcmF2YW5XYWdlcyA9IDA7XG4gIHByaXZhdGUgc2Vhc29uUml2ZXJib2F0VG9sbHMgPSAwO1xuICBwcml2YXRlIHNlYXNvbkN1c3RvbXNEdXRpZXMgPSAwO1xuICBwcml2YXRlIHNlYXNvbkxvc3NlcyA9IDA7XG4gIHByaXZhdGUgc3BvaWxhZ2VBY2N1bSA9IDA7XG5cbiAgLy8gTGlmZXRpbWUgcmVjb3Jkc1xuICBiZXN0VHJlYXN1cnkgPSAzMjA7XG4gIGJlc3RFZmZpY2llbmN5ID0gMDtcbiAgc2Vhc29uc0NvbXBsZXRlZCA9IDA7XG5cbiAgZ2V0IG1vbnNvb24oKTogTW9uc29vblN0YXRlIHtcbiAgICByZXR1cm4gZ2V0TW9uc29vbkZvck1vbnRoKHRoaXMubW9udGhJbmRleCk7XG4gIH1cblxuICBnZXQgbW9udGhOYW1lKCk6IHN0cmluZyB7XG4gICAgcmV0dXJuIE1PTlRIX05BTUVTW3RoaXMubW9udGhJbmRleF07XG4gIH1cblxuICBnZXQgdGFyaWZmUmF0ZSgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLnVubG9ja3MuY3VzdG9tc19zZWFsID8gMC4xIDogMC4xNTtcbiAgfVxuXG4gIGdldCBjYXJhdmFuQ2FwYWNpdHkoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy51bmxvY2tzLm1hbmlmZXN0ID8gNDYgOiA0MDtcbiAgfVxuXG4gIGdldCByaXZlcmJvYXRDYXBhY2l0eSgpOiBudW1iZXIge1xuICAgIHJldHVybiA1MDtcbiAgfVxuXG4gIGdldCBkaG93Q2FwYWNpdHkoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gNDQ7XG4gIH1cblxuICBnZXQgZWZmaWNpZW5jeSgpOiBudW1iZXIge1xuICAgIGlmICh0aGlzLnNlYXNvbkdyb3NzIDw9IDApIHtcbiAgICAgIHJldHVybiB0aGlzLnN0b2NrLmF5ZGhhYi5oaWdoVmFsdWVVbml0cyArIHRoaXMuc3RvY2suYXlkaGFiLmxvd1ZhbHVlVW5pdHMgPiBQT1JUX0NBUEFDSVRZICogMC44NSA/IDg1IDogMTAwO1xuICAgIH1cbiAgICBjb25zdCBuZXQgPVxuICAgICAgdGhpcy5zZWFzb25Hcm9zcyAtXG4gICAgICAodGhpcy5zZWFzb25EaG93RmVlcyArXG4gICAgICAgIHRoaXMuc2Vhc29uQ2FyYXZhbldhZ2VzICtcbiAgICAgICAgdGhpcy5zZWFzb25SaXZlcmJvYXRUb2xscyArXG4gICAgICAgIHRoaXMuc2Vhc29uQ3VzdG9tc0R1dGllcyArXG4gICAgICAgIHRoaXMuc2Vhc29uTG9zc2VzKTtcbiAgICBjb25zdCByYXRpbyA9IChuZXQgLyBNYXRoLm1heCgxLCB0aGlzLnNlYXNvbkdyb3NzKSkgKiAxMDA7XG4gICAgcmV0dXJuIE1hdGgubWF4KDEwLCBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoNDUgKyByYXRpbyAqIDEuMSkpKTtcbiAgfVxuXG4gIGh5ZHJhdGVGcm9tU2F2ZShzYXZlOiBTYXZlRGF0YSB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoIXNhdmUpIHJldHVybjtcbiAgICB0aGlzLmJlc3RUcmVhc3VyeSA9IE51bWJlci5pc0Zpbml0ZShzYXZlLmJlc3RUcmVhc3VyeSkgPyBzYXZlLmJlc3RUcmVhc3VyeSA6IDMyMDtcbiAgICB0aGlzLmJlc3RFZmZpY2llbmN5ID0gTnVtYmVyLmlzRmluaXRlKHNhdmUuYmVzdEVmZmljaWVuY3kpID8gc2F2ZS5iZXN0RWZmaWNpZW5jeSA6IDA7XG4gICAgdGhpcy5zZWFzb25zQ29tcGxldGVkID0gTnVtYmVyLmlzRmluaXRlKHNhdmUuc2Vhc29uc0NvbXBsZXRlZCkgPyBzYXZlLnNlYXNvbnNDb21wbGV0ZWQgOiAwO1xuICB9XG5cbiAgaGFzU2F2ZWRSdW4oc2F2ZTogU2F2ZURhdGEgfCBudWxsKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIEJvb2xlYW4oc2F2ZT8uYWN0aXZlUnVuICYmIE51bWJlci5pc0Zpbml0ZShzYXZlLmFjdGl2ZVJ1bi5zZWFzb24pKTtcbiAgfVxuXG4gIHN0YXJ0TmV3Q2hhcnRlcihza2lwVHV0b3JpYWwgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudHJlYXN1cnkgPSAzMjA7XG4gICAgdGhpcy5zZWFzb24gPSAxO1xuICAgIHRoaXMubW9udGhJbmRleCA9IDA7XG4gICAgdGhpcy5tb250aEVsYXBzZWQgPSAwO1xuICAgIHRoaXMuc3BlZWQgPSAxO1xuICAgIHRoaXMubW9kYWxQYXVzZURlcHRoID0gMDtcbiAgICB0aGlzLnZlc3NlbHMgPSBbXTtcbiAgICB0aGlzLmFjdGl2ZVN0b3JtID0gbnVsbDtcbiAgICB0aGlzLnN0b3Jtc1RoaXNTZWFzb24gPSAwO1xuICAgIHRoaXMubGFzdExlZGdlciA9IG51bGw7XG4gICAgdGhpcy5zdG9jayA9IHtcbiAgICAgIGF5ZGhhYjogeyBoaWdoVmFsdWVVbml0czogMCwgbG93VmFsdWVVbml0czogMCB9LFxuICAgICAgcXVzOiB7IGhpZ2hWYWx1ZVVuaXRzOiAwLCBsb3dWYWx1ZVVuaXRzOiAwIH0sXG4gICAgICBhbGV4YW5kcmlhQ2xlYXJlZFNlYXNvbjogMCxcbiAgICAgIGFsZXhhbmRyaWFDbGVhcmVkVG90YWw6IDAsXG4gICAgfTtcbiAgICB0aGlzLnVubG9ja3MgPSB7IG1hbmlmZXN0OiBmYWxzZSwgY3VzdG9tc19zZWFsOiBmYWxzZSwgYWxtYW5hYzogZmFsc2UgfTtcbiAgICB0aGlzLnNlZW5Db25jZXB0cy5jbGVhcigpO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gc2tpcFR1dG9yaWFsID8gNSA6IDA7XG4gICAgdGhpcy50dXRvcmlhbERvbmUgPSBza2lwVHV0b3JpYWw7XG4gICAgdGhpcy5yZXNldFNlYXNvbkNvdW50ZXJzKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYXJ0ZXJTdGFydGVkJyk7XG4gIH1cblxuICBjb250aW51ZVNhdmVkQ2hhcnRlcihzYXZlOiBTYXZlRGF0YSk6IHZvaWQge1xuICAgIGlmICghc2F2ZS5hY3RpdmVSdW4pIHtcbiAgICAgIHRoaXMuc3RhcnROZXdDaGFydGVyKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcnVuID0gc2F2ZS5hY3RpdmVSdW47XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5zZWFzb24gPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHJ1bi5zZWFzb24pKTtcbiAgICB0aGlzLm1vbnRoSW5kZXggPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMSwgTWF0aC5mbG9vcihydW4ubW9udGgpKSk7XG4gICAgdGhpcy5tb250aEVsYXBzZWQgPSAwO1xuICAgIHRoaXMudHJlYXN1cnkgPSBNYXRoLm1heCgxMjAsIE1hdGgucm91bmQocnVuLnRyZWFzdXJ5KSk7XG4gICAgdGhpcy5zcGVlZCA9IDE7XG4gICAgdGhpcy5tb2RhbFBhdXNlRGVwdGggPSAwO1xuICAgIHRoaXMudmVzc2VscyA9IFtdO1xuICAgIHRoaXMuYWN0aXZlU3Rvcm0gPSBudWxsO1xuICAgIHRoaXMuc3Rvcm1zVGhpc1NlYXNvbiA9IDA7XG4gICAgdGhpcy5sYXN0TGVkZ2VyID0gbnVsbDtcbiAgICB0aGlzLnN0b2NrID0ge1xuICAgICAgYXlkaGFiOiB7IGhpZ2hWYWx1ZVVuaXRzOiAxMiwgbG93VmFsdWVVbml0czogMTIgfSxcbiAgICAgIHF1czogeyBoaWdoVmFsdWVVbml0czogOCwgbG93VmFsdWVVbml0czogOCB9LFxuICAgICAgYWxleGFuZHJpYUNsZWFyZWRTZWFzb246IDAsXG4gICAgICBhbGV4YW5kcmlhQ2xlYXJlZFRvdGFsOiAwLFxuICAgIH07XG4gICAgdGhpcy51bmxvY2tzID0ge1xuICAgICAgbWFuaWZlc3Q6IEJvb2xlYW4ocnVuLnVubG9ja3M/Lm1hbmlmZXN0KSxcbiAgICAgIGN1c3RvbXNfc2VhbDogQm9vbGVhbihydW4udW5sb2Nrcz8uY3VzdG9tc19zZWFsKSxcbiAgICAgIGFsbWFuYWM6IEJvb2xlYW4ocnVuLnVubG9ja3M/LmFsbWFuYWMpLFxuICAgIH07XG4gICAgdGhpcy5zZWVuQ29uY2VwdHMgPSBuZXcgU2V0KEFycmF5LmlzQXJyYXkocnVuLnNlZW5Db25jZXB0cykgPyBydW4uc2VlbkNvbmNlcHRzIDogW10pO1xuICAgIHRoaXMudHV0b3JpYWxEb25lID0gQm9vbGVhbihydW4udHV0b3JpYWxEb25lKTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IHRoaXMudHV0b3JpYWxEb25lID8gNSA6IDA7XG4gICAgdGhpcy5yZXNldFNlYXNvbkNvdW50ZXJzKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYXJ0ZXJTdGFydGVkJyk7XG4gIH1cblxuICBidWlsZFNhdmVEYXRhKCk6IFNhdmVEYXRhIHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgIGJlc3RUcmVhc3VyeTogTWF0aC5tYXgodGhpcy5iZXN0VHJlYXN1cnksIE1hdGgucm91bmQodGhpcy50cmVhc3VyeSkpLFxuICAgICAgYmVzdEVmZmljaWVuY3k6IE1hdGgubWF4KHRoaXMuYmVzdEVmZmljaWVuY3ksIHRoaXMuZWZmaWNpZW5jeSksXG4gICAgICBzZWFzb25zQ29tcGxldGVkOiB0aGlzLnNlYXNvbnNDb21wbGV0ZWQsXG4gICAgICBhY3RpdmVSdW46XG4gICAgICAgIHRoaXMuc2NyZWVuID09PSAncGxheWluZycgfHwgdGhpcy5zY3JlZW4gPT09ICdsZWRnZXInXG4gICAgICAgICAgPyB7XG4gICAgICAgICAgICAgIHNlYXNvbjogdGhpcy5zZWFzb24sXG4gICAgICAgICAgICAgIG1vbnRoOiB0aGlzLm1vbnRoSW5kZXgsXG4gICAgICAgICAgICAgIHRyZWFzdXJ5OiBNYXRoLnJvdW5kKHRoaXMudHJlYXN1cnkpLFxuICAgICAgICAgICAgICB1bmxvY2tzOiB7IC4uLnRoaXMudW5sb2NrcyB9LFxuICAgICAgICAgICAgICBzZWVuQ29uY2VwdHM6IEFycmF5LmZyb20odGhpcy5zZWVuQ29uY2VwdHMpLFxuICAgICAgICAgICAgICB0dXRvcmlhbERvbmU6IHRoaXMudHV0b3JpYWxEb25lLFxuICAgICAgICAgICAgfVxuICAgICAgICAgIDogbnVsbCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSByZXNldFNlYXNvbkNvdW50ZXJzKCk6IHZvaWQge1xuICAgIHRoaXMuc2Vhc29uR3Jvc3MgPSAwO1xuICAgIHRoaXMuc2Vhc29uRGhvd0ZlZXMgPSAwO1xuICAgIHRoaXMuc2Vhc29uQ2FyYXZhbldhZ2VzID0gMDtcbiAgICB0aGlzLnNlYXNvblJpdmVyYm9hdFRvbGxzID0gMDtcbiAgICB0aGlzLnNlYXNvbkN1c3RvbXNEdXRpZXMgPSAwO1xuICAgIHRoaXMuc2Vhc29uTG9zc2VzID0gMDtcbiAgICB0aGlzLnNwb2lsYWdlQWNjdW0gPSAwO1xuICAgIHRoaXMuc3RvY2suYWxleGFuZHJpYUNsZWFyZWRTZWFzb24gPSAwO1xuICB9XG5cbiAgc2V0U3BlZWQobmV3U3BlZWQ6IDAgfCAxIHwgMik6IHZvaWQge1xuICAgIHRoaXMuc3BlZWQgPSBuZXdTcGVlZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVzaE1vZGFsUGF1c2UoKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbFBhdXNlRGVwdGgrKztcbiAgfVxuXG4gIHBvcE1vZGFsUGF1c2UoKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbFBhdXNlRGVwdGggPSBNYXRoLm1heCgwLCB0aGlzLm1vZGFsUGF1c2VEZXB0aCAtIDEpO1xuICB9XG5cbiAgaW5zcGVjdFdpbmREaWFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50dXRvcmlhbERvbmUgJiYgdGhpcy50dXRvcmlhbFN0ZXAgPT09IDApIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMTtcbiAgICB9XG4gICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgnbW9uc29vbl9kaWFsJywgdHJ1ZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHNraXBUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsRG9uZSA9IHRydWU7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSA1O1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICB0cmlnZ2VyQ29uY2VwdChpZDogQ29uY2VwdElkLCBmb3JjZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgaWYgKCFmb3JjZSAmJiB0aGlzLnNlZW5Db25jZXB0cy5oYXMoaWQpKSByZXR1cm47XG4gICAgdGhpcy5zZWVuQ29uY2VwdHMuYWRkKGlkKTtcbiAgICB0aGlzLmVtaXQoJ2NvbmNlcHRFeHBsYWluJywgaWQpO1xuICB9XG5cbiAgY2FuRGlzcGF0Y2hEaG93KCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMudHJlYXN1cnkgPj0gQ09TVFMuZGhvdyAmJiAhdGhpcy5hY3RpdmVTdG9ybTtcbiAgfVxuXG4gIGNhbkRpc3BhdGNoQ2FyYXZhbigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gKFxuICAgICAgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgdGhpcy50cmVhc3VyeSA+PSBDT1NUUy5jYXJhdmFuICYmXG4gICAgICB0b3RhbFVuaXRzKHRoaXMuc3RvY2suYXlkaGFiKSA+PSAxICYmXG4gICAgICAhdGhpcy5hY3RpdmVTdG9ybVxuICAgICk7XG4gIH1cblxuICBjYW5EaXNwYXRjaFJpdmVyYm9hdCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gKFxuICAgICAgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgdGhpcy50cmVhc3VyeSA+PSBDT1NUUy5yaXZlcmJvYXQgJiZcbiAgICAgIHRvdGFsVW5pdHModGhpcy5zdG9jay5xdXMpID49IDEgJiZcbiAgICAgICF0aGlzLmFjdGl2ZVN0b3JtXG4gICAgKTtcbiAgfVxuXG4gIGRpc3BhdGNoRGhvdygpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuY2FuRGlzcGF0Y2hEaG93KCkpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTmVlZCA0NSBEdWNhdHMgdG8gY2hhcnRlciBhIE1vbnNvb24gRGhvdy4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy50cmVhc3VyeSAtPSBDT1NUUy5kaG93O1xuICAgIHRoaXMuc2Vhc29uRGhvd0ZlZXMgKz0gQ09TVFMuZGhvdztcblxuICAgIGNvbnN0IGhpZ2ggPSAyMjsgLy8gQ2xvdmVzLCBDaW5uYW1vbiwgRmluZSBUZXh0aWxlc1xuICAgIGNvbnN0IGxvdyA9IDIyOyAgLy8gQmxhY2sgUGVwcGVyLCBSYXcgQ290dG9uXG5cbiAgICBjb25zdCB2ZXNzZWw6IFZlc3NlbCA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRWZXNzZWxJZCsrLFxuICAgICAga2luZDogJ2Rob3cnLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBiYXNlRHVyYXRpb25TZWM6IDQuOCxcbiAgICAgIGVsYXBzZWRTZWM6IDAsXG4gICAgICBjYXJnbzogeyBoaWdoVmFsdWVVbml0czogaGlnaCwgbG93VmFsdWVVbml0czogbG93IH0sXG4gICAgICBkZWxheWVkQnlTdG9ybTogZmFsc2UsXG4gICAgICBqZXR0aXNvbmVkOiBmYWxzZSxcbiAgICAgIHN0b3JtQ2hlY2tlZDogZmFsc2UsXG4gICAgfTtcbiAgICB0aGlzLnZlc3NlbHMucHVzaCh2ZXNzZWwpO1xuXG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsRG9uZSAmJiB0aGlzLnR1dG9yaWFsU3RlcCA8PSAxKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDI7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCd2ZXNzZWxEaXNwYXRjaGVkJywgdmVzc2VsKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgZGlzcGF0Y2hDYXJhdmFuKCk6IGJvb2xlYW4ge1xuICAgIGlmICghdGhpcy5jYW5EaXNwYXRjaENhcmF2YW4oKSkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHRvdGFsVW5pdHModGhpcy5zdG9jay5heWRoYWIpIDwgMSA/ICdXYWl0IGZvciBhIERob3cgdG8gdW5sb2FkIHNwaWNlcyBhdCBBeWRoYWIhJyA6ICdOZWVkIDMwIER1Y2F0cyBmb3IgQ2FyYXZhbiB3YWdlcy4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy50cmVhc3VyeSAtPSBDT1NUUy5jYXJhdmFuO1xuICAgIHRoaXMuc2Vhc29uQ2FyYXZhbldhZ2VzICs9IENPU1RTLmNhcmF2YW47XG5cbiAgICBjb25zdCBjYXJnbyA9IHRoaXMucHVsbENhcmdvKHRoaXMuc3RvY2suYXlkaGFiLCB0aGlzLmNhcmF2YW5DYXBhY2l0eSk7XG4gICAgY29uc3QgdmVzc2VsOiBWZXNzZWwgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0VmVzc2VsSWQrKyxcbiAgICAgIGtpbmQ6ICdjYXJhdmFuJyxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgYmFzZUR1cmF0aW9uU2VjOiA0LjUsXG4gICAgICBlbGFwc2VkU2VjOiAwLFxuICAgICAgY2FyZ28sXG4gICAgICBkZWxheWVkQnlTdG9ybTogZmFsc2UsXG4gICAgICBqZXR0aXNvbmVkOiBmYWxzZSxcbiAgICAgIHN0b3JtQ2hlY2tlZDogdHJ1ZSxcbiAgICB9O1xuICAgIHRoaXMudmVzc2Vscy5wdXNoKHZlc3NlbCk7XG5cbiAgICBpZiAoIXRoaXMudHV0b3JpYWxEb25lICYmIHRoaXMudHV0b3JpYWxTdGVwIDw9IDIpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMztcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3Zlc3NlbERpc3BhdGNoZWQnLCB2ZXNzZWwpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBkaXNwYXRjaFJpdmVyYm9hdCgpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuY2FuRGlzcGF0Y2hSaXZlcmJvYXQoKSkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHRvdGFsVW5pdHModGhpcy5zdG9jay5xdXMpIDwgMSA/ICdTZW5kIGEgQ2FtZWwgQ2FyYXZhbiB0byBRdXMgZmlyc3QhJyA6ICdOZWVkIDI1IER1Y2F0cyBmb3IgUml2ZXJib2F0IHRvbGwuJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMudHJlYXN1cnkgLT0gQ09TVFMucml2ZXJib2F0O1xuICAgIHRoaXMuc2Vhc29uUml2ZXJib2F0VG9sbHMgKz0gQ09TVFMucml2ZXJib2F0O1xuXG4gICAgY29uc3QgY2FyZ28gPSB0aGlzLnB1bGxDYXJnbyh0aGlzLnN0b2NrLnF1cywgdGhpcy5yaXZlcmJvYXRDYXBhY2l0eSk7XG4gICAgY29uc3QgdmVzc2VsOiBWZXNzZWwgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0VmVzc2VsSWQrKyxcbiAgICAgIGtpbmQ6ICdyaXZlcmJvYXQnLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBiYXNlRHVyYXRpb25TZWM6IDUuMixcbiAgICAgIGVsYXBzZWRTZWM6IDAsXG4gICAgICBjYXJnbyxcbiAgICAgIGRlbGF5ZWRCeVN0b3JtOiBmYWxzZSxcbiAgICAgIGpldHRpc29uZWQ6IGZhbHNlLFxuICAgICAgc3Rvcm1DaGVja2VkOiB0cnVlLFxuICAgIH07XG4gICAgdGhpcy52ZXNzZWxzLnB1c2godmVzc2VsKTtcblxuICAgIGlmICghdGhpcy50dXRvcmlhbERvbmUgJiYgdGhpcy50dXRvcmlhbFN0ZXAgPD0gMykge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSA0O1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgndmVzc2VsRGlzcGF0Y2hlZCcsIHZlc3NlbCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgcHVsbENhcmdvKHNvdXJjZTogQ2FyZ29Mb3QsIG1heFVuaXRzOiBudW1iZXIpOiBDYXJnb0xvdCB7XG4gICAgY29uc3QgYXZhaWxIaWdoID0gc291cmNlLmhpZ2hWYWx1ZVVuaXRzO1xuICAgIGNvbnN0IGF2YWlsTG93ID0gc291cmNlLmxvd1ZhbHVlVW5pdHM7XG4gICAgY29uc3QgYXZhaWxUb3RhbCA9IGF2YWlsSGlnaCArIGF2YWlsTG93O1xuICAgIGlmIChhdmFpbFRvdGFsIDw9IDApIHJldHVybiB7IGhpZ2hWYWx1ZVVuaXRzOiAwLCBsb3dWYWx1ZVVuaXRzOiAwIH07XG5cbiAgICBjb25zdCB0YWtlID0gTWF0aC5taW4obWF4VW5pdHMsIGF2YWlsVG90YWwpO1xuICAgIC8vIFByaW9yaXRpemUgaGlnaC12YWx1ZSBzcGljZXMgc2xpZ2h0bHkgd2hpbGUgcHJlc2VydmluZyBtaXhcbiAgICBjb25zdCB0YWtlSGlnaCA9IE1hdGgubWluKGF2YWlsSGlnaCwgTWF0aC5jZWlsKHRha2UgKiAoYXZhaWxIaWdoIC8gYXZhaWxUb3RhbCkpKTtcbiAgICBjb25zdCB0YWtlTG93ID0gTWF0aC5taW4oYXZhaWxMb3csIHRha2UgLSB0YWtlSGlnaCk7XG5cbiAgICBzb3VyY2UuaGlnaFZhbHVlVW5pdHMgPSBNYXRoLm1heCgwLCBzb3VyY2UuaGlnaFZhbHVlVW5pdHMgLSB0YWtlSGlnaCk7XG4gICAgc291cmNlLmxvd1ZhbHVlVW5pdHMgPSBNYXRoLm1heCgwLCBzb3VyY2UubG93VmFsdWVVbml0cyAtIHRha2VMb3cpO1xuXG4gICAgcmV0dXJuIHsgaGlnaFZhbHVlVW5pdHM6IHRha2VIaWdoLCBsb3dWYWx1ZVVuaXRzOiB0YWtlTG93IH07XG4gIH1cblxuICByZXNvbHZlU3Rvcm0oY2hvaWNlOiAnamV0dGlzb24nIHwgJ3dlYXRoZXInKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZVN0b3JtKSByZXR1cm47XG4gICAgY29uc3Qgc3Rvcm0gPSB0aGlzLmFjdGl2ZVN0b3JtO1xuICAgIGNvbnN0IHZlc3NlbCA9IHRoaXMudmVzc2Vscy5maW5kKCh2KSA9PiB2LmlkID09PSBzdG9ybS52ZXNzZWxJZCk7XG4gICAgdGhpcy5hY3RpdmVTdG9ybSA9IG51bGw7XG5cbiAgICBpZiAodmVzc2VsKSB7XG4gICAgICBpZiAoY2hvaWNlID09PSAnamV0dGlzb24nKSB7XG4gICAgICAgIGNvbnN0IGRyb3AgPSBNYXRoLm1pbih2ZXNzZWwuY2FyZ28ubG93VmFsdWVVbml0cywgc3Rvcm0uamV0dGlzb25Mb3NzVW5pdHMpO1xuICAgICAgICB2ZXNzZWwuY2FyZ28ubG93VmFsdWVVbml0cyA9IE1hdGgubWF4KDAsIHZlc3NlbC5jYXJnby5sb3dWYWx1ZVVuaXRzIC0gZHJvcCk7XG4gICAgICAgIHZlc3NlbC5qZXR0aXNvbmVkID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgbG9zc1ZhbCA9IE1hdGgucm91bmQoZHJvcCAqIENBUkdPX1ZBTFVFLmxvdyk7XG4gICAgICAgIHRoaXMuc2Vhc29uTG9zc2VzICs9IGxvc3NWYWw7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgSmV0dGlzb25lZCAke2Ryb3B9IGJ1bGsgcGVwcGVyIHVuaXRzIFx1MjAxNCBEaG93IG91dHJ1bnMgdGhlIHNxdWFsbCFgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZlc3NlbC5kZWxheWVkQnlTdG9ybSA9IHRydWU7XG4gICAgICAgIHZlc3NlbC5iYXNlRHVyYXRpb25TZWMgKj0gMS40NTtcbiAgICAgICAgY29uc3QgZmVlID0gTWF0aC5taW4odGhpcy50cmVhc3VyeSwgc3Rvcm0ud2VhdGhlclJlcGFpckZlZSk7XG4gICAgICAgIHRoaXMudHJlYXN1cnkgLT0gZmVlO1xuICAgICAgICBjb25zdCBzcG9pbEhpZ2ggPSBNYXRoLm1pbih2ZXNzZWwuY2FyZ28uaGlnaFZhbHVlVW5pdHMsIDMpO1xuICAgICAgICBjb25zdCBzcG9pbExvdyA9IE1hdGgubWluKHZlc3NlbC5jYXJnby5sb3dWYWx1ZVVuaXRzLCA1KTtcbiAgICAgICAgdmVzc2VsLmNhcmdvLmhpZ2hWYWx1ZVVuaXRzIC09IHNwb2lsSGlnaDtcbiAgICAgICAgdmVzc2VsLmNhcmdvLmxvd1ZhbHVlVW5pdHMgLT0gc3BvaWxMb3c7XG4gICAgICAgIHRoaXMuc2Vhc29uTG9zc2VzICs9IGZlZSArIE1hdGgucm91bmQoc3BvaWxIaWdoICogQ0FSR09fVkFMVUUuaGlnaCArIHNwb2lsTG93ICogQ0FSR09fVkFMVUUubG93KTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBXZWF0aGVyZWQgdGhlIHN0b3JtOiBkZWxheWVkIGFycml2YWwgJiAke2ZlZX1kIGh1bGwgcmVwYWlyLmApO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3Rvcm1SZXNvbHZlZCcsIGNob2ljZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHN0ZXAoZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnNwZWVkID09PSAwIHx8IHRoaXMubW9kYWxQYXVzZURlcHRoID4gMCB8fCB0aGlzLmFjdGl2ZVN0b3JtKSByZXR1cm47XG5cbiAgICBjb25zdCBkdCA9IGR0U2Vjb25kcyAqIHRoaXMuc3BlZWQ7XG4gICAgaWYgKGR0IDw9IDApIHJldHVybjtcblxuICAgIC8vIEFkdmFuY2UgY2FsZW5kYXIgKHBhdXNlIGNhbGVuZGFyIGR1cmluZyB0dXRvcmlhbCBzdGVwIDAtMSBzbyBwbGF5ZXIgaXNuJ3QgcnVzaGVkKVxuICAgIGlmICh0aGlzLnR1dG9yaWFsRG9uZSB8fCB0aGlzLnR1dG9yaWFsU3RlcCA+PSAyKSB7XG4gICAgICB0aGlzLm1vbnRoRWxhcHNlZCArPSBkdDtcbiAgICAgIGlmICh0aGlzLm1vbnRoRWxhcHNlZCA+PSBTRUNPTkRTX1BFUl9NT05USCkge1xuICAgICAgICB0aGlzLm1vbnRoRWxhcHNlZCAtPSBTRUNPTkRTX1BFUl9NT05USDtcbiAgICAgICAgaWYgKHRoaXMubW9udGhJbmRleCA8IDExKSB7XG4gICAgICAgICAgdGhpcy5tb250aEluZGV4Kys7XG4gICAgICAgICAgdGhpcy5lbWl0KCdtb250aENoYW5nZWQnLCB0aGlzLm1vbnRoSW5kZXgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuY29uY2x1ZGVTZWFzb24oKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGVjayB3YXJlaG91c2Ugc3BvaWxhZ2UgaWYgb3ZlciA4MCUgZnVsbFxuICAgIHRoaXMudXBkYXRlUG9ydFNwb2lsYWdlKGR0KTtcblxuICAgIC8vIE1vdmUgdmVzc2Vsc1xuICAgIGNvbnN0IGFycml2ZWQ6IFZlc3NlbFtdID0gW107XG4gICAgY29uc3Qgd2luZE11bHQgPSB0aGlzLm1vbnNvb24uc3BlZWRNdWx0aXBsaWVyO1xuXG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMudmVzc2Vscykge1xuICAgICAgY29uc3QgZWZmZWN0aXZlU3BlZWQgPSB2LmtpbmQgPT09ICdkaG93JyA/IHdpbmRNdWx0IDogMS4wO1xuICAgICAgdi5lbGFwc2VkU2VjICs9IGR0ICogZWZmZWN0aXZlU3BlZWQ7XG4gICAgICB2LnByb2dyZXNzID0gTWF0aC5taW4oMSwgdi5lbGFwc2VkU2VjIC8gdi5iYXNlRHVyYXRpb25TZWMpO1xuXG4gICAgICAvLyBNaWQtdm95YWdlIFJlZCBTZWEgc3Rvcm0gdHJpZ2dlciBmb3IgZGhvd3MgKGFmdGVyIHR1dG9yaWFsIG9yIE1vbnRoID49IDMpXG4gICAgICBpZiAoXG4gICAgICAgIHYua2luZCA9PT0gJ2Rob3cnICYmXG4gICAgICAgICF2LnN0b3JtQ2hlY2tlZCAmJlxuICAgICAgICB2LnByb2dyZXNzID49IDAuNDUgJiZcbiAgICAgICAgKHRoaXMudHV0b3JpYWxEb25lIHx8IHRoaXMubW9udGhJbmRleCA+PSAzKSAmJlxuICAgICAgICB0aGlzLnN0b3Jtc1RoaXNTZWFzb24gPCAyXG4gICAgICApIHtcbiAgICAgICAgdi5zdG9ybUNoZWNrZWQgPSB0cnVlO1xuICAgICAgICBjb25zdCBtdXN0R3VhcmFudGVlID0gdGhpcy5zdG9ybXNUaGlzU2Vhc29uID09PSAwICYmIHRoaXMubW9udGhJbmRleCA+PSA0O1xuICAgICAgICBpZiAobXVzdEd1YXJhbnRlZSB8fCBNYXRoLnJhbmRvbSgpIDwgdGhpcy5tb25zb29uLnN0b3JtQ2hhbmNlKSB7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyU3Rvcm1PblZlc3NlbCh2KTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHYucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICBhcnJpdmVkLnB1c2godik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGFycml2ZWQubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy52ZXNzZWxzID0gdGhpcy52ZXNzZWxzLmZpbHRlcigodikgPT4gdi5wcm9ncmVzcyA8IDEpO1xuICAgICAgZm9yIChjb25zdCB2IG9mIGFycml2ZWQpIHtcbiAgICAgICAgdGhpcy5oYW5kbGVBcnJpdmFsKHYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEVtZXJnZW5jeSBEaXdhbiBDcmVkaXQgYW50aS1zb2Z0bG9ja1xuICAgIGNvbnN0IGFueUNhcmdvID1cbiAgICAgIHRvdGFsVW5pdHModGhpcy5zdG9jay5heWRoYWIpID4gMCB8fFxuICAgICAgdG90YWxVbml0cyh0aGlzLnN0b2NrLnF1cykgPiAwIHx8XG4gICAgICB0aGlzLnZlc3NlbHMubGVuZ3RoID4gMDtcbiAgICBpZiAodGhpcy50cmVhc3VyeSA8IENPU1RTLmRob3cgJiYgIWFueUNhcmdvKSB7XG4gICAgICB0aGlzLnRyZWFzdXJ5ICs9IDY1O1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdGYXRpbWlkIERpd2FuIGdyYW50ZWQgNjVkIGVtZXJnZW5jeSBjaGFydGVyIGNyZWRpdCEnKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3RpY2snKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUG9ydFNwb2lsYWdlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBheWRoYWJUb3QgPSB0b3RhbFVuaXRzKHRoaXMuc3RvY2suYXlkaGFiKTtcbiAgICBjb25zdCBxdXNUb3QgPSB0b3RhbFVuaXRzKHRoaXMuc3RvY2sucXVzKTtcbiAgICBjb25zdCBvdmVyY3Jvd2RlZCA9IGF5ZGhhYlRvdCA+IFBPUlRfQ0FQQUNJVFkgKiAwLjggfHwgcXVzVG90ID4gUE9SVF9DQVBBQ0lUWSAqIDAuODtcblxuICAgIGlmIChvdmVyY3Jvd2RlZCkge1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCgncG9ydF9zdG9yYWdlJyk7XG4gICAgICB0aGlzLnNwb2lsYWdlQWNjdW0gKz0gZHQ7XG4gICAgICBpZiAodGhpcy5zcG9pbGFnZUFjY3VtID49IDMuMCkge1xuICAgICAgICB0aGlzLnNwb2lsYWdlQWNjdW0gLT0gMy4wO1xuICAgICAgICBpZiAoYXlkaGFiVG90ID4gUE9SVF9DQVBBQ0lUWSAqIDAuOCAmJiB0aGlzLnN0b2NrLmF5ZGhhYi5sb3dWYWx1ZVVuaXRzID4gMCkge1xuICAgICAgICAgIHRoaXMuc3RvY2suYXlkaGFiLmxvd1ZhbHVlVW5pdHMgPSBNYXRoLm1heCgwLCB0aGlzLnN0b2NrLmF5ZGhhYi5sb3dWYWx1ZVVuaXRzIC0gMik7XG4gICAgICAgICAgdGhpcy5zZWFzb25Mb3NzZXMgKz0gTWF0aC5yb3VuZCgyICogQ0FSR09fVkFMVUUubG93KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAocXVzVG90ID4gUE9SVF9DQVBBQ0lUWSAqIDAuOCAmJiB0aGlzLnN0b2NrLnF1cy5sb3dWYWx1ZVVuaXRzID4gMCkge1xuICAgICAgICAgIHRoaXMuc3RvY2sucXVzLmxvd1ZhbHVlVW5pdHMgPSBNYXRoLm1heCgwLCB0aGlzLnN0b2NrLnF1cy5sb3dWYWx1ZVVuaXRzIC0gMik7XG4gICAgICAgICAgdGhpcy5zZWFzb25Mb3NzZXMgKz0gTWF0aC5yb3VuZCgyICogQ0FSR09fVkFMVUUubG93KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclN0b3JtT25WZXNzZWwodjogVmVzc2VsKTogdm9pZCB7XG4gICAgdGhpcy5zdG9ybXNUaGlzU2Vhc29uKys7XG4gICAgY29uc3QgamV0dGlzb25Mb3NzVW5pdHMgPSBNYXRoLm1heCg0LCBNYXRoLnJvdW5kKHYuY2FyZ28ubG93VmFsdWVVbml0cyAqIDAuNikpO1xuICAgIHRoaXMuYWN0aXZlU3Rvcm0gPSB7XG4gICAgICB2ZXNzZWxJZDogdi5pZCxcbiAgICAgIGhpZ2hWYWx1ZVVuaXRzOiBNYXRoLnJvdW5kKHYuY2FyZ28uaGlnaFZhbHVlVW5pdHMpLFxuICAgICAgbG93VmFsdWVVbml0czogTWF0aC5yb3VuZCh2LmNhcmdvLmxvd1ZhbHVlVW5pdHMpLFxuICAgICAgamV0dGlzb25Mb3NzVW5pdHMsXG4gICAgICB3ZWF0aGVyUmVwYWlyRmVlOiAyMCxcbiAgICB9O1xuICAgIHRoaXMuc2VlbkNvbmNlcHRzLmFkZCgnc3Rvcm1famV0dGlzb24nKTtcbiAgICB0aGlzLmVtaXQoJ3N0b3JtVHJpZ2dlcmVkJywgdGhpcy5hY3RpdmVTdG9ybSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlQXJyaXZhbCh2OiBWZXNzZWwpOiB2b2lkIHtcbiAgICBpZiAodi5raW5kID09PSAnZGhvdycpIHtcbiAgICAgIHRoaXMuYWRkQ2FyZ29Ub1BvcnQodGhpcy5zdG9jay5heWRoYWIsIHYuY2FyZ28pO1xuICAgICAgdGhpcy5lbWl0KCd2ZXNzZWxBcnJpdmVkJywgeyB2ZXNzZWw6IHYsIHBvcnQ6ICdheWRoYWInLCBuZXREdWNhdHM6IDAgfSk7XG4gICAgfSBlbHNlIGlmICh2LmtpbmQgPT09ICdjYXJhdmFuJykge1xuICAgICAgdGhpcy5hZGRDYXJnb1RvUG9ydCh0aGlzLnN0b2NrLnF1cywgdi5jYXJnbyk7XG4gICAgICB0aGlzLmVtaXQoJ3Zlc3NlbEFycml2ZWQnLCB7IHZlc3NlbDogdiwgcG9ydDogJ3F1cycsIG5ldER1Y2F0czogMCB9KTtcbiAgICB9IGVsc2UgaWYgKHYua2luZCA9PT0gJ3JpdmVyYm9hdCcpIHtcbiAgICAgIGNvbnN0IHVuaXRzID0gdG90YWxVbml0cyh2LmNhcmdvKTtcbiAgICAgIGNvbnN0IGdyb3NzID0gTWF0aC5yb3VuZChcbiAgICAgICAgdi5jYXJnby5oaWdoVmFsdWVVbml0cyAqIENBUkdPX1ZBTFVFLmhpZ2ggKyB2LmNhcmdvLmxvd1ZhbHVlVW5pdHMgKiBDQVJHT19WQUxVRS5sb3dcbiAgICAgICk7XG4gICAgICBjb25zdCBkdXR5ID0gTWF0aC5yb3VuZChncm9zcyAqIHRoaXMudGFyaWZmUmF0ZSk7XG4gICAgICBjb25zdCBuZXQgPSBNYXRoLm1heCgwLCBncm9zcyAtIGR1dHkpO1xuXG4gICAgICB0aGlzLnRyZWFzdXJ5ICs9IG5ldDtcbiAgICAgIHRoaXMuYmVzdFRyZWFzdXJ5ID0gTWF0aC5tYXgodGhpcy5iZXN0VHJlYXN1cnksIE1hdGgucm91bmQodGhpcy50cmVhc3VyeSkpO1xuICAgICAgdGhpcy5zZWFzb25Hcm9zcyArPSBncm9zcztcbiAgICAgIHRoaXMuc2Vhc29uQ3VzdG9tc0R1dGllcyArPSBkdXR5O1xuICAgICAgdGhpcy5zdG9jay5hbGV4YW5kcmlhQ2xlYXJlZFNlYXNvbiArPSB1bml0cztcbiAgICAgIHRoaXMuc3RvY2suYWxleGFuZHJpYUNsZWFyZWRUb3RhbCArPSB1bml0cztcblxuICAgICAgaWYgKCF0aGlzLnR1dG9yaWFsRG9uZSAmJiB0aGlzLnR1dG9yaWFsU3RlcCA8PSA0KSB7XG4gICAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gNTtcbiAgICAgICAgdGhpcy50dXRvcmlhbERvbmUgPSB0cnVlO1xuICAgICAgfVxuXG4gICAgICB0aGlzLmVtaXQoJ3Zlc3NlbEFycml2ZWQnLCB7IHZlc3NlbDogdiwgcG9ydDogJ2FsZXhhbmRyaWEnLCBuZXREdWNhdHM6IG5ldCwgZ3Jvc3MsIGR1dHkgfSk7XG4gICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdjdXN0b21zX2R1dGllcycpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRDYXJnb1RvUG9ydChwb3J0TG90OiBDYXJnb0xvdCwgaW5jb21pbmc6IENhcmdvTG90KTogdm9pZCB7XG4gICAgY29uc3QgY3VycmVudCA9IHRvdGFsVW5pdHMocG9ydExvdCk7XG4gICAgY29uc3Qgc3BhY2UgPSBNYXRoLm1heCgwLCBQT1JUX0NBUEFDSVRZIC0gY3VycmVudCk7XG4gICAgY29uc3QgaW5jVG90YWwgPSB0b3RhbFVuaXRzKGluY29taW5nKTtcbiAgICBpZiAoaW5jVG90YWwgPD0gc3BhY2UpIHtcbiAgICAgIHBvcnRMb3QuaGlnaFZhbHVlVW5pdHMgKz0gaW5jb21pbmcuaGlnaFZhbHVlVW5pdHM7XG4gICAgICBwb3J0TG90Lmxvd1ZhbHVlVW5pdHMgKz0gaW5jb21pbmcubG93VmFsdWVVbml0cztcbiAgICB9IGVsc2UgaWYgKHNwYWNlID4gMCkge1xuICAgICAgY29uc3QgcmF0aW8gPSBzcGFjZSAvIGluY1RvdGFsO1xuICAgICAgcG9ydExvdC5oaWdoVmFsdWVVbml0cyArPSBNYXRoLnJvdW5kKGluY29taW5nLmhpZ2hWYWx1ZVVuaXRzICogcmF0aW8pO1xuICAgICAgcG9ydExvdC5sb3dWYWx1ZVVuaXRzICs9IE1hdGgucm91bmQoaW5jb21pbmcubG93VmFsdWVVbml0cyAqIHJhdGlvKTtcbiAgICAgIGNvbnN0IGxvc3QgPSBpbmNUb3RhbCAtIHNwYWNlO1xuICAgICAgdGhpcy5zZWFzb25Mb3NzZXMgKz0gTWF0aC5yb3VuZChsb3N0ICogQ0FSR09fVkFMVUUubG93KTtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ3BvcnRfc3RvcmFnZScpO1xuICAgIH1cbiAgfVxuXG4gIGNvbmNsdWRlU2Vhc29uKCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ2xlZGdlcic7XG4gICAgdGhpcy5hY3RpdmVTdG9ybSA9IG51bGw7XG5cbiAgICBjb25zdCB0b3RhbEV4cGVuc2VzID1cbiAgICAgIHRoaXMuc2Vhc29uRGhvd0ZlZXMgK1xuICAgICAgdGhpcy5zZWFzb25DYXJhdmFuV2FnZXMgK1xuICAgICAgdGhpcy5zZWFzb25SaXZlcmJvYXRUb2xscyArXG4gICAgICB0aGlzLnNlYXNvbkN1c3RvbXNEdXRpZXMgK1xuICAgICAgdGhpcy5zZWFzb25Mb3NzZXM7XG4gICAgY29uc3QgbmV0UHJvZml0ID0gdGhpcy5zZWFzb25Hcm9zcyAtIHRvdGFsRXhwZW5zZXM7XG4gICAgY29uc3QgZWZmID0gdGhpcy5lZmZpY2llbmN5O1xuXG4gICAgY29uc3QgZ3JhZGU6ICdTJyB8ICdBJyB8ICdCJyB8ICdDJyA9XG4gICAgICBlZmYgPj0gODggJiYgbmV0UHJvZml0ID49IDE2MFxuICAgICAgICA/ICdTJ1xuICAgICAgICA6IGVmZiA+PSA3NSAmJiBuZXRQcm9maXQgPj0gNjBcbiAgICAgICAgICA/ICdBJ1xuICAgICAgICAgIDogZWZmID49IDU4ICYmIG5ldFByb2ZpdCA+PSAwXG4gICAgICAgICAgICA/ICdCJ1xuICAgICAgICAgICAgOiAnQyc7XG5cbiAgICBsZXQgdW5sb2NrZWRUb29sSWQ6IFRvb2xJZCB8IG51bGwgPSBudWxsO1xuICAgIGlmICghdGhpcy51bmxvY2tzLm1hbmlmZXN0KSB7XG4gICAgICB0aGlzLnVubG9ja3MubWFuaWZlc3QgPSB0cnVlO1xuICAgICAgdW5sb2NrZWRUb29sSWQgPSAnbWFuaWZlc3QnO1xuICAgIH0gZWxzZSBpZiAoIXRoaXMudW5sb2Nrcy5jdXN0b21zX3NlYWwpIHtcbiAgICAgIHRoaXMudW5sb2Nrcy5jdXN0b21zX3NlYWwgPSB0cnVlO1xuICAgICAgdW5sb2NrZWRUb29sSWQgPSAnY3VzdG9tc19zZWFsJztcbiAgICB9IGVsc2UgaWYgKCF0aGlzLnVubG9ja3MuYWxtYW5hYykge1xuICAgICAgdGhpcy51bmxvY2tzLmFsbWFuYWMgPSB0cnVlO1xuICAgICAgdW5sb2NrZWRUb29sSWQgPSAnYWxtYW5hYyc7XG4gICAgfVxuXG4gICAgdGhpcy5zZWFzb25zQ29tcGxldGVkKys7XG4gICAgdGhpcy5iZXN0RWZmaWNpZW5jeSA9IE1hdGgubWF4KHRoaXMuYmVzdEVmZmljaWVuY3ksIGVmZik7XG4gICAgdGhpcy5iZXN0VHJlYXN1cnkgPSBNYXRoLm1heCh0aGlzLmJlc3RUcmVhc3VyeSwgTWF0aC5yb3VuZCh0aGlzLnRyZWFzdXJ5KSk7XG5cbiAgICB0aGlzLmxhc3RMZWRnZXIgPSB7XG4gICAgICBzZWFzb246IHRoaXMuc2Vhc29uLFxuICAgICAgZ3Jvc3NSZXZlbnVlOiB0aGlzLnNlYXNvbkdyb3NzLFxuICAgICAgZGhvd0NoYXJ0ZXJzOiB0aGlzLnNlYXNvbkRob3dGZWVzLFxuICAgICAgY2FyYXZhbldhZ2VzOiB0aGlzLnNlYXNvbkNhcmF2YW5XYWdlcyxcbiAgICAgIHJpdmVyYm9hdFRvbGxzOiB0aGlzLnNlYXNvblJpdmVyYm9hdFRvbGxzLFxuICAgICAgY3VzdG9tc0R1dGllczogdGhpcy5zZWFzb25DdXN0b21zRHV0aWVzLFxuICAgICAgc3Rvcm1BbmRTcG9pbGFnZUxvc3NlczogdGhpcy5zZWFzb25Mb3NzZXMsXG4gICAgICBuZXRQcm9maXQsXG4gICAgICB1bml0c0NsZWFyZWQ6IHRoaXMuc3RvY2suYWxleGFuZHJpYUNsZWFyZWRTZWFzb24sXG4gICAgICBlZmZpY2llbmN5U2NvcmU6IGVmZixcbiAgICAgIGdyYWRlLFxuICAgICAgdW5sb2NrZWRUb29sSWQsXG4gICAgfTtcblxuICAgIHRoaXMuc2VlbkNvbmNlcHRzLmFkZCgnYW5udWFsX2xlZGdlcicpO1xuICAgIHRoaXMuZW1pdCgnc2Vhc29uQ29uY2x1ZGVkJywgdGhpcy5sYXN0TGVkZ2VyKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgYmVnaW5OZXh0U2Vhc29uKCk6IHZvaWQge1xuICAgIHRoaXMuc2Vhc29uKys7XG4gICAgdGhpcy5tb250aEluZGV4ID0gMDtcbiAgICB0aGlzLm1vbnRoRWxhcHNlZCA9IDA7XG4gICAgdGhpcy5zdG9ybXNUaGlzU2Vhc29uID0gMDtcbiAgICB0aGlzLnZlc3NlbHMgPSBbXTtcbiAgICB0aGlzLmFjdGl2ZVN0b3JtID0gbnVsbDtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnJlc2V0U2Vhc29uQ291bnRlcnMoKTtcblxuICAgIC8vIEVuc3VyZSBlbm91Z2ggc3RhcnRpbmcgd29ya2luZyBjYXBpdGFsIGZvciB0aGUgbmV3IHNlYXNvblxuICAgIGlmICh0aGlzLnRyZWFzdXJ5IDwgMTIwKSB7XG4gICAgICB0aGlzLnRyZWFzdXJ5ID0gMTUwO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc2Vhc29uU3RhcnRlZCcsIHRoaXMuc2Vhc29uKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgQ09OQ0VQVF9FWFBMQU5BVElPTlMsXG4gIEdMT1NTQVJZX1RFUk1TLFxuICBMT0dJU1RJQ1NfVE9PTFMsXG4gIFRVVE9SSUFMX1NURVBTLFxufSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBDT1NUUywgUE9SVF9DQVBBQ0lUWSwgdG90YWxVbml0cywgdHlwZSBUcmFkZVNpbSB9IGZyb20gJy4uL3NpbS9UcmFkZVNpbSc7XG5pbXBvcnQgdHlwZSB7IENvbmNlcHRJZCwgU2F2ZURhdGEsIFNlYXNvbkxlZGdlciwgU3Rvcm1FdmVudCwgVG9vbElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvQnJpZGdlIHtcbiAgdW5sb2NrKCk6IHZvaWQ7XG4gIHBsYXlDbGljaygpOiB2b2lkO1xuICBwbGF5RGhvdygpOiB2b2lkO1xuICBwbGF5Q2FyYXZhbigpOiB2b2lkO1xuICBwbGF5Uml2ZXJib2F0KCk6IHZvaWQ7XG4gIHBsYXlDb2lucygpOiB2b2lkO1xuICBwbGF5U3Rvcm0oKTogdm9pZDtcbiAgcGxheVN0YW1wKCk6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBUcmFkZVNpbTtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9CcmlkZ2U7XG4gIHByaXZhdGUgb25TYXZlTmVlZGVkOiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFjdGl2ZU1vZGFsQ291bnQgPSAwO1xuXG4gIC8vIERPTSBlbGVtZW50c1xuICBwcml2YXRlIGh1ZFRvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJykhO1xuICBwcml2YXRlIGh1ZEJvdHRvbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm90dG9tJykhO1xuICBwcml2YXRlIHdpbmREaWFsQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aW5kLWRpYWwtY2FyZCcpITtcbiAgcHJpdmF0ZSB0b29sc1N0cmlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rvb2xzLXN0cmlwJykhO1xuICBwcml2YXRlIHR1dG9yaWFsQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBleHBsYWluTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXhwbGFpbi1tb2RhbCcpITtcbiAgcHJpdmF0ZSBzdG9ybU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0b3JtLW1vZGFsJykhO1xuICBwcml2YXRlIGxlZGdlck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1tb2RhbCcpITtcbiAgcHJpdmF0ZSBnbG9zc2FyeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW1vZGFsJykhO1xuICBwcml2YXRlIHRvYXN0Qm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LWJveCcpITtcblxuICBwcml2YXRlIHZhbFRyZWFzdXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC10cmVhc3VyeScpITtcbiAgcHJpdmF0ZSB2YWxTZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXNlYXNvbicpITtcbiAgcHJpdmF0ZSB2YWxNb250aCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtbW9udGgnKSE7XG4gIHByaXZhdGUgbW9udGhGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vbnRoLWZpbGwnKSE7XG4gIHByaXZhdGUgdmFsRWZmaWNpZW5jeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtZWZmaWNpZW5jeScpITtcblxuICBwcml2YXRlIHdpbmROZWVkbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2luZC1uZWVkbGUnKSE7XG4gIHByaXZhdGUgd2luZFBoYXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dpbmQtcGhhc2UnKSE7XG4gIHByaXZhdGUgd2luZEVmZmVjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aW5kLWVmZmVjdCcpITtcbiAgcHJpdmF0ZSB3aW5kRm9yZWNhc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2luZC1mb3JlY2FzdCcpITtcblxuICBwcml2YXRlIHN0b2NrQXlkaGFiID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0b2NrLWF5ZGhhYicpITtcbiAgcHJpdmF0ZSBzdG9ja1F1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdG9jay1xdXMnKSE7XG4gIHByaXZhdGUgc3RvY2tBbGV4YW5kcmlhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0b2NrLWFsZXhhbmRyaWEnKSE7XG4gIHByaXZhdGUgY2FyZEF5ZGhhYiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYXJkLWF5ZGhhYicpITtcbiAgcHJpdmF0ZSBjYXJkUXVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhcmQtcXVzJykhO1xuICBwcml2YXRlIGNhcmRBbGV4YW5kcmlhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhcmQtYWxleGFuZHJpYScpITtcblxuICBwcml2YXRlIGJ0blN0YXJ0R2FtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNvbnRpbnVlR2FtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29udGludWUtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRpdGxlQmVzdFJlY29yZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1iZXN0LXJlY29yZCcpITtcblxuICBwcml2YXRlIGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blNwZWVkMSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blNwZWVkMiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGJ0bkRob3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRpc3BhdGNoLWRob3cnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5DYXJhdmFuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kaXNwYXRjaC1jYXJhdmFuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUml2ZXJib2F0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kaXNwYXRjaC1yaXZlcmJvYXQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHNhdmVkU25hcHNob3Q6IFNhdmVEYXRhIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBUcmFkZVNpbSwgYXVkaW86IEF1ZGlvQnJpZGdlLCBvblNhdmVOZWVkZWQ6ICgpID0+IHZvaWQpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5vblNhdmVOZWVkZWQgPSBvblNhdmVOZWVkZWQ7XG4gICAgdGhpcy5wb3B1bGF0ZUdsb3NzYXJ5KCk7XG4gICAgdGhpcy5iaW5kQ29udHJvbHMoKTtcbiAgICB0aGlzLmJpbmRTaW1FdmVudHMoKTtcbiAgICB0aGlzLnJlbmRlckFsbCgpO1xuICB9XG5cbiAgc2V0U2F2ZWRTbmFwc2hvdChzYXZlOiBTYXZlRGF0YSB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNhdmVkU25hcHNob3QgPSBzYXZlO1xuICAgIGlmICh0aGlzLnNpbS5oYXNTYXZlZFJ1bihzYXZlKSkge1xuICAgICAgdGhpcy5idG5Db250aW51ZUdhbWUuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnRuQ29udGludWVHYW1lLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgICBpZiAoc2F2ZSAmJiBzYXZlLnNlYXNvbnNDb21wbGV0ZWQgPiAwKSB7XG4gICAgICB0aGlzLnRpdGxlQmVzdFJlY29yZC50ZXh0Q29udGVudCA9IGBCZXN0IFRyZWFzdXJ5OiAke3NhdmUuYmVzdFRyZWFzdXJ5fWQgXHUwMEI3IEJlc3QgRWZmaWNpZW5jeTogJHtzYXZlLmJlc3RFZmZpY2llbmN5fSUgXHUwMEI3IFNlYXNvbnM6ICR7c2F2ZS5zZWFzb25zQ29tcGxldGVkfWA7XG4gICAgICB0aGlzLnRpdGxlQmVzdFJlY29yZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBvcHVsYXRlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgY29uc3QgbGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1saXN0JykhO1xuICAgIGxpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBlbnRyeSBvZiBHTE9TU0FSWV9URVJNUykge1xuICAgICAgY29uc3QgZGwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkbCcpO1xuICAgICAgZGwuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWl0ZW0nO1xuICAgICAgY29uc3QgZHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkdCcpO1xuICAgICAgZHQudGV4dENvbnRlbnQgPSBlbnRyeS50ZXJtO1xuICAgICAgY29uc3QgZGQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkZCcpO1xuICAgICAgZGQudGV4dENvbnRlbnQgPSBlbnRyeS5kZWZpbml0aW9uO1xuICAgICAgZGwuYXBwZW5kKGR0LCBkZCk7XG4gICAgICBsaXN0LmFwcGVuZChkbCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBiaW5kQ29udHJvbHMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydEdhbWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3Q2hhcnRlcihmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbnRpbnVlR2FtZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgaWYgKHRoaXMuc2F2ZWRTbmFwc2hvdCkge1xuICAgICAgICB0aGlzLnNpbS5jb250aW51ZVNhdmVkQ2hhcnRlcih0aGlzLnNhdmVkU25hcHNob3QpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnROZXdDaGFydGVyKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKHRoaXMuc2ltLnNwZWVkID09PSAwID8gMSA6IDApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZDEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDEpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZDIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDIpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5HbG9zc2FyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5vcGVuTW9kYWwodGhpcy5nbG9zc2FyeU1vZGFsKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnktY2xvc2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5jbG9zZU1vZGFsKHRoaXMuZ2xvc3NhcnlNb2RhbCk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBvbldpbmRDbGljayA9ICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zaW0uaW5zcGVjdFdpbmREaWFsKCk7XG4gICAgfTtcbiAgICB0aGlzLndpbmREaWFsQ2FyZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIG9uV2luZENsaWNrKTtcbiAgICB0aGlzLndpbmREaWFsQ2FyZC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgb25XaW5kQ2xpY2soKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2tpcC10dXRvcmlhbCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnNpbS5za2lwVHV0b3JpYWwoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRGhvdy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICBpZiAodGhpcy5zaW0uZGlzcGF0Y2hEaG93KCkpIHRoaXMuYXVkaW8ucGxheURob3coKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ2FyYXZhbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICBpZiAodGhpcy5zaW0uZGlzcGF0Y2hDYXJhdmFuKCkpIHRoaXMuYXVkaW8ucGxheUNhcmF2YW4oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUml2ZXJib2F0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIGlmICh0aGlzLnNpbS5kaXNwYXRjaFJpdmVyYm9hdCgpKSB0aGlzLmF1ZGlvLnBsYXlSaXZlcmJvYXQoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZXhwbGFpbi1vaycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlTW9kYWwodGhpcy5leHBsYWluTW9kYWwpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdG9ybS1qZXR0aXNvbicpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheURob3coKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCh0aGlzLnN0b3JtTW9kYWwpO1xuICAgICAgdGhpcy5zaW0ucmVzb2x2ZVN0b3JtKCdqZXR0aXNvbicpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdG9ybS13ZWF0aGVyJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U3Rvcm0oKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCh0aGlzLnN0b3JtTW9kYWwpO1xuICAgICAgdGhpcy5zaW0ucmVzb2x2ZVN0b3JtKCd3ZWF0aGVyJyk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW5leHQtc2Vhc29uJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U3RhbXAoKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCh0aGlzLmxlZGdlck1vZGFsKTtcbiAgICAgIHRoaXMuc2ltLmJlZ2luTmV4dFNlYXNvbigpO1xuICAgICAgdGhpcy5vblNhdmVOZWVkZWQoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydC1jaGFydGVyJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCh0aGlzLmxlZGdlck1vZGFsKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3Q2hhcnRlcih0cnVlKTtcbiAgICAgIHRoaXMub25TYXZlTmVlZGVkKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTaW1FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyQWxsKCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0aWNrJywgKCkgPT4gdGhpcy5yZW5kZXJEeW5hbWljQ291bnRlcnMoKSk7XG5cbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCAobXNnOiBzdHJpbmcpID0+IHRoaXMuc2hvd1RvYXN0KG1zZykpO1xuXG4gICAgdGhpcy5zaW0ub24oJ2NvbmNlcHRFeHBsYWluJywgKGlkOiBDb25jZXB0SWQpID0+IHtcbiAgICAgIHRoaXMuc2hvd0NvbmNlcHRNb2RhbChpZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignc3Rvcm1UcmlnZ2VyZWQnLCAoc3Rvcm06IFN0b3JtRXZlbnQpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVN0b3JtKCk7XG4gICAgICB0aGlzLnNob3dTdG9ybU1vZGFsKHN0b3JtKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCd2ZXNzZWxBcnJpdmVkJywgKHBheWxvYWQ6IHsgcG9ydDogc3RyaW5nOyBuZXREdWNhdHM6IG51bWJlciB9KSA9PiB7XG4gICAgICBpZiAocGF5bG9hZC5wb3J0ID09PSAnYWxleGFuZHJpYScgJiYgcGF5bG9hZC5uZXREdWNhdHMgPiAwKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUNvaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignc2Vhc29uQ29uY2x1ZGVkJywgKGxlZGdlcjogU2Vhc29uTGVkZ2VyKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTdGFtcCgpO1xuICAgICAgdGhpcy5zaG93TGVkZ2VyTW9kYWwobGVkZ2VyKTtcbiAgICAgIHRoaXMub25TYXZlTmVlZGVkKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5Nb2RhbChlbDogSFRNTEVsZW1lbnQpOiB2b2lkIHtcbiAgICBpZiAoIWVsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHJldHVybjtcbiAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsQ291bnQrKztcbiAgICB0aGlzLnNpbS5wdXNoTW9kYWxQYXVzZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZU1vZGFsKGVsOiBIVE1MRWxlbWVudCk6IHZvaWQge1xuICAgIGlmIChlbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSByZXR1cm47XG4gICAgZWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5hY3RpdmVNb2RhbENvdW50ID0gTWF0aC5tYXgoMCwgdGhpcy5hY3RpdmVNb2RhbENvdW50IC0gMSk7XG4gICAgdGhpcy5zaW0ucG9wTW9kYWxQYXVzZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93Q29uY2VwdE1vZGFsKGlkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBjb25zdCBpbmZvID0gQ09OQ0VQVF9FWFBMQU5BVElPTlNbaWRdO1xuICAgIGlmICghaW5mbykgcmV0dXJuO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdleHBsYWluLWtpY2tlcicpIS50ZXh0Q29udGVudCA9IGluZm8ua2lja2VyO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdleHBsYWluLXRpdGxlJykhLnRleHRDb250ZW50ID0gaW5mby50aXRsZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXhwbGFpbi1ib2R5JykhLnRleHRDb250ZW50ID0gaW5mby5ib2R5O1xuICAgIGNvbnN0IHZvY2FiRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXhwbGFpbi12b2NhYicpITtcbiAgICB2b2NhYkVsLnRleHRDb250ZW50ID0gaW5mby52b2NhYjtcbiAgICB2b2NhYkVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMub3Blbk1vZGFsKHRoaXMuZXhwbGFpbk1vZGFsKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1N0b3JtTW9kYWwoc3Rvcm06IFN0b3JtRXZlbnQpOiB2b2lkIHtcbiAgICBjb25zdCBzdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0b3JtLWNhcmdvLXN1bW1hcnknKSE7XG4gICAgc3VtbWFyeS5pbm5lckhUTUwgPSBgPHN0cm9uZz5DYXJnbyBBYm9hcmQgRGhvdzo8L3N0cm9uZz4gJHtzdG9ybS5oaWdoVmFsdWVVbml0c30gdW5pdHMgQ2xvdmVzICZhbXA7IFNpbGsgKGhpZ2ggdmFsdWUpIFx1MDBCNyAke3N0b3JtLmxvd1ZhbHVlVW5pdHN9IHVuaXRzIEJsYWNrIFBlcHBlciAmYW1wOyBDb3R0b24gKGJ1bGspLmA7XG4gICAgdGhpcy5vcGVuTW9kYWwodGhpcy5zdG9ybU1vZGFsKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0xlZGdlck1vZGFsKGxlZGdlcjogU2Vhc29uTGVkZ2VyKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci10aXRsZScpIS50ZXh0Q29udGVudCA9IGBTZWFzb24gJHtsZWRnZXIuc2Vhc29ufSBBbm51YWwgTGVkZ2VyYDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVkZ2VyLWdyYWRlJykhLnRleHRDb250ZW50ID0gbGVkZ2VyLmdyYWRlO1xuXG4gICAgY29uc3Qgcm93cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWRnZXItcm93cycpITtcbiAgICBjb25zdCBmbXQgPSAobjogbnVtYmVyLCBzaWduID0gJycpID0+IGAke3NpZ259JHtNYXRoLnJvdW5kKG4pfSBEdWNhdHNgO1xuICAgIHJvd3MuaW5uZXJIVE1MID0gYFxuICAgICAgPHRyPjx0ZD5Hcm9zcyBTcGljZSAmYW1wOyBUZXh0aWxlIFNhbGVzICgke2xlZGdlci51bml0c0NsZWFyZWR9IGNyYXRlcyBjbGVhcmVkKTwvdGQ+PHRkIGNsYXNzPVwibnVtIHBvc1wiPiR7Zm10KGxlZGdlci5ncm9zc1JldmVudWUsICcrJyl9PC90ZD48L3RyPlxuICAgICAgPHRyPjx0ZD5Nb25zb29uIERob3cgQ2hhcnRlciBGZWVzPC90ZD48dGQgY2xhc3M9XCJudW0gbmVnXCI+JHtmbXQobGVkZ2VyLmRob3dDaGFydGVycywgJy0nKX08L3RkPjwvdHI+XG4gICAgICA8dHI+PHRkPkVhc3Rlcm4gRGVzZXJ0IENhcmF2YW4gV2FnZXM8L3RkPjx0ZCBjbGFzcz1cIm51bSBuZWdcIj4ke2ZtdChsZWRnZXIuY2FyYXZhbldhZ2VzLCAnLScpfTwvdGQ+PC90cj5cbiAgICAgIDx0cj48dGQ+TmlsZSBSaXZlcmJvYXQgQmFyZ2UgVG9sbHM8L3RkPjx0ZCBjbGFzcz1cIm51bSBuZWdcIj4ke2ZtdChsZWRnZXIucml2ZXJib2F0VG9sbHMsICctJyl9PC90ZD48L3RyPlxuICAgICAgPHRyPjx0ZD5BbGV4YW5kcmlhIEN1c3RvbWhvdXNlIER1dGllcyAoJHtNYXRoLnJvdW5kKHRoaXMuc2ltLnRhcmlmZlJhdGUgKiAxMDApfSUpPC90ZD48dGQgY2xhc3M9XCJudW0gbmVnXCI+JHtmbXQobGVkZ2VyLmN1c3RvbXNEdXRpZXMsICctJyl9PC90ZD48L3RyPlxuICAgICAgPHRyPjx0ZD5TdG9ybSBKZXR0aXNvbiAmYW1wOyBTcG9pbGFnZSBMb3NzZXM8L3RkPjx0ZCBjbGFzcz1cIm51bSBuZWdcIj4ke2ZtdChsZWRnZXIuc3Rvcm1BbmRTcG9pbGFnZUxvc3NlcywgJy0nKX08L3RkPjwvdHI+XG4gICAgICA8dHIgY2xhc3M9XCJ0b3RhbC1yb3dcIj48dGQ+TmV0IEFubnVhbCBQcm9maXQgKEVmZmljaWVuY3kgJHtsZWRnZXIuZWZmaWNpZW5jeVNjb3JlfSUpPC90ZD48dGQgY2xhc3M9XCJudW0gJHtsZWRnZXIubmV0UHJvZml0ID49IDAgPyAncG9zJyA6ICduZWcnfVwiPiR7bGVkZ2VyLm5ldFByb2ZpdCA+PSAwID8gJysnIDogJyd9JHtsZWRnZXIubmV0UHJvZml0fSBEdWNhdHM8L3RkPjwvdHI+XG4gICAgYDtcblxuICAgIGNvbnN0IHVubG9ja0JveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWRnZXItdW5sb2NrLWJveCcpITtcbiAgICBpZiAobGVkZ2VyLnVubG9ja2VkVG9vbElkKSB7XG4gICAgICBjb25zdCB0b29sID0gTE9HSVNUSUNTX1RPT0xTW2xlZGdlci51bmxvY2tlZFRvb2xJZF07XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVkZ2VyLXVubG9jay10aXRsZScpIS50ZXh0Q29udGVudCA9IHRvb2wubmFtZTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWRnZXItdW5sb2NrLWRlc2MnKSEudGV4dENvbnRlbnQgPSB0b29sLmRlc2NyaXB0aW9uO1xuICAgICAgdW5sb2NrQm94LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVkZ2VyLXVubG9jay10aXRsZScpIS50ZXh0Q29udGVudCA9ICdNYXN0ZXIgRmFjdG9yIENoYXJ0ZXInO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci11bmxvY2stZGVzYycpIS50ZXh0Q29udGVudCA9XG4gICAgICAgICdBbGwgbG9naXN0aWNzIHRvb2xzIHVubG9ja2VkISBDb250aW51ZSBvcHRpbWl6aW5nIG1vbnNvb24gdGltaW5nIHRvIGJlYXQgeW91ciBwZXJzb25hbCBlZmZpY2llbmN5IHJlY29yZC4nO1xuICAgICAgdW5sb2NrQm94LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIHRoaXMub3Blbk1vZGFsKHRoaXMubGVkZ2VyTW9kYWwpO1xuICB9XG5cbiAgc2hvd1RvYXN0KG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RCb3gudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMudG9hc3RCb3guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RCb3guY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnRvYXN0VGltZXIgPSBudWxsO1xuICAgIH0sIDMyMDApO1xuICB9XG5cbiAgcmVuZGVyQWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IGlzVGl0bGUgPSB0aGlzLnNpbS5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuICAgIHRoaXMud2luZERpYWxDYXJkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuXG4gICAgaWYgKGlzVGl0bGUpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnRvb2xzU3RyaXAuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5yZW5kZXJEeW5hbWljQ291bnRlcnMoKTtcbiAgICB0aGlzLnJlbmRlclNwZWVkQnV0dG9ucygpO1xuICAgIHRoaXMucmVuZGVyVG9vbHNTdHJpcCgpO1xuICAgIHRoaXMucmVuZGVyVHV0b3JpYWwoKTtcbiAgfVxuXG4gIHJlbmRlckR5bmFtaWNDb3VudGVycygpOiB2b2lkIHtcbiAgICB0aGlzLnZhbFRyZWFzdXJ5LnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGgucm91bmQodGhpcy5zaW0udHJlYXN1cnkpKTtcbiAgICB0aGlzLnZhbFNlYXNvbi50ZXh0Q29udGVudCA9IGBTZWFzb24gJHt0aGlzLnNpbS5zZWFzb259YDtcbiAgICB0aGlzLnZhbE1vbnRoLnRleHRDb250ZW50ID0gdGhpcy5zaW0ubW9udGhOYW1lO1xuICAgIGNvbnN0IHBjdCA9ICgodGhpcy5zaW0ubW9udGhJbmRleCArIHRoaXMuc2ltLm1vbnRoRWxhcHNlZCAvIDUuNSkgLyAxMikgKiAxMDA7XG4gICAgdGhpcy5tb250aEZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1pbigxMDAsIE1hdGgubWF4KDQsIHBjdCkpfSVgO1xuICAgIHRoaXMudmFsRWZmaWNpZW5jeS50ZXh0Q29udGVudCA9IGAke3RoaXMuc2ltLmVmZmljaWVuY3l9JWA7XG5cbiAgICAvLyBXaW5kIGRpYWxcbiAgICBjb25zdCBtID0gdGhpcy5zaW0ubW9uc29vbjtcbiAgICB0aGlzLndpbmROZWVkbGUuc2V0QXR0cmlidXRlKCd0cmFuc2Zvcm0nLCBgcm90YXRlKCR7bS5kaXJlY3Rpb25EZWd9IDcwIDcwKWApO1xuICAgIHRoaXMud2luZFBoYXNlLnRleHRDb250ZW50ID0gbS5sYWJlbDtcbiAgICB0aGlzLndpbmRFZmZlY3QudGV4dENvbnRlbnQgPSBgRGhvdyAke20uc3BlZWRNdWx0aXBsaWVyLnRvRml4ZWQoMil9XHUwMEQ3YDtcbiAgICB0aGlzLndpbmRFZmZlY3QuY2xhc3NMaXN0LnRvZ2dsZSgnaGVhZHdpbmQnLCBtLnNwZWVkTXVsdGlwbGllciA8IDEuMCk7XG5cbiAgICBpZiAodGhpcy5zaW0udW5sb2Nrcy5hbG1hbmFjKSB7XG4gICAgICB0aGlzLndpbmRGb3JlY2FzdC50ZXh0Q29udGVudCA9IG0ubmV4dE1vbnRoRm9yZWNhc3Q7XG4gICAgICB0aGlzLndpbmRGb3JlY2FzdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy53aW5kRm9yZWNhc3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gUG9ydCBzdG9ja3NcbiAgICBjb25zdCBheWRoYWJUb3QgPSB0b3RhbFVuaXRzKHRoaXMuc2ltLnN0b2NrLmF5ZGhhYik7XG4gICAgY29uc3QgcXVzVG90ID0gdG90YWxVbml0cyh0aGlzLnNpbS5zdG9jay5xdXMpO1xuICAgIHRoaXMuc3RvY2tBeWRoYWIudGV4dENvbnRlbnQgPSBgJHtheWRoYWJUb3R9IC8gJHtQT1JUX0NBUEFDSVRZfWA7XG4gICAgdGhpcy5zdG9ja0F5ZGhhYi5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuJywgYXlkaGFiVG90ID4gUE9SVF9DQVBBQ0lUWSAqIDAuOCk7XG5cbiAgICB0aGlzLnN0b2NrUXVzLnRleHRDb250ZW50ID0gYCR7cXVzVG90fSAvICR7UE9SVF9DQVBBQ0lUWX1gO1xuICAgIHRoaXMuc3RvY2tRdXMuY2xhc3NMaXN0LnRvZ2dsZSgnd2FybicsIHF1c1RvdCA+IFBPUlRfQ0FQQUNJVFkgKiAwLjgpO1xuXG4gICAgdGhpcy5zdG9ja0FsZXhhbmRyaWEudGV4dENvbnRlbnQgPSBgJHt0aGlzLnNpbS5zdG9jay5hbGV4YW5kcmlhQ2xlYXJlZFNlYXNvbn0gY2xlYXJlZGA7XG5cbiAgICAvLyBEaXNwYXRjaCBidXR0b25zXG4gICAgdGhpcy5idG5EaG93LmRpc2FibGVkID0gIXRoaXMuc2ltLmNhbkRpc3BhdGNoRGhvdygpO1xuICAgIHRoaXMuYnRuQ2FyYXZhbi5kaXNhYmxlZCA9ICF0aGlzLnNpbS5jYW5EaXNwYXRjaENhcmF2YW4oKTtcbiAgICB0aGlzLmJ0blJpdmVyYm9hdC5kaXNhYmxlZCA9ICF0aGlzLnNpbS5jYW5EaXNwYXRjaFJpdmVyYm9hdCgpO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nvc3QtZGhvdycpIS50ZXh0Q29udGVudCA9IGAke0NPU1RTLmRob3d9ZGA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nvc3QtY2FyYXZhbicpIS50ZXh0Q29udGVudCA9IGAke0NPU1RTLmNhcmF2YW59ZGA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nvc3Qtcml2ZXJib2F0JykhLnRleHRDb250ZW50ID0gYCR7Q09TVFMucml2ZXJib2F0fWRgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTcGVlZEJ1dHRvbnMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLnNpbS5zcGVlZCA9PT0gMCk7XG4gICAgdGhpcy5idG5TcGVlZDEuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgdGhpcy5zaW0uc3BlZWQgPT09IDEpO1xuICAgIHRoaXMuYnRuU3BlZWQyLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuc2ltLnNwZWVkID09PSAyKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVG9vbHNTdHJpcCgpOiB2b2lkIHtcbiAgICBjb25zdCB1bmxvY2tlZDogVG9vbElkW10gPSBbXTtcbiAgICBpZiAodGhpcy5zaW0udW5sb2Nrcy5tYW5pZmVzdCkgdW5sb2NrZWQucHVzaCgnbWFuaWZlc3QnKTtcbiAgICBpZiAodGhpcy5zaW0udW5sb2Nrcy5jdXN0b21zX3NlYWwpIHVubG9ja2VkLnB1c2goJ2N1c3RvbXNfc2VhbCcpO1xuICAgIGlmICh0aGlzLnNpbS51bmxvY2tzLmFsbWFuYWMpIHVubG9ja2VkLnB1c2goJ2FsbWFuYWMnKTtcblxuICAgIGlmICh1bmxvY2tlZC5sZW5ndGggPT09IDApIHtcbiAgICAgIHRoaXMudG9vbHNTdHJpcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnRvb2xzU3RyaXAuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy50b29sc1N0cmlwLmlubmVySFRNTCA9IHVubG9ja2VkXG4gICAgICAubWFwKChpZCkgPT4ge1xuICAgICAgICBjb25zdCBpbmZvID0gTE9HSVNUSUNTX1RPT0xTW2lkXTtcbiAgICAgICAgcmV0dXJuIGA8ZGl2IGNsYXNzPVwidG9vbC1jaGlwXCI+PHN0cm9uZz4ke2luZm8ubmFtZX08L3N0cm9uZz48c3Bhbj4ke2luZm8uc2hvcnRCZW5lZml0fTwvc3Bhbj48L2Rpdj5gO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgdGhpcy53aW5kRGlhbENhcmQuY2xhc3NMaXN0LnJlbW92ZSgndHV0b3JpYWwtcHVsc2UnKTtcbiAgICB0aGlzLmNhcmRBeWRoYWIuY2xhc3NMaXN0LnJlbW92ZSgndHV0b3JpYWwtcHVsc2UnKTtcbiAgICB0aGlzLmNhcmRRdXMuY2xhc3NMaXN0LnJlbW92ZSgndHV0b3JpYWwtcHVsc2UnKTtcbiAgICB0aGlzLmNhcmRBbGV4YW5kcmlhLmNsYXNzTGlzdC5yZW1vdmUoJ3R1dG9yaWFsLXB1bHNlJyk7XG5cbiAgICBpZiAodGhpcy5zaW0udHV0b3JpYWxEb25lIHx8IHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHN0ZXBJbmZvID0gVFVUT1JJQUxfU1RFUFNbTWF0aC5taW4odGhpcy5zaW0udHV0b3JpYWxTdGVwLCBUVVRPUklBTF9TVEVQUy5sZW5ndGggLSAxKV07XG4gICAgaWYgKCFzdGVwSW5mbykge1xuICAgICAgdGhpcy50dXRvcmlhbEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnR1dG9yaWFsQmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtc3RlcC1iYWRnZScpIS50ZXh0Q29udGVudCA9IGBUdXRvcmlhbCBcdTAwQjcgU3RlcCAke3N0ZXBJbmZvLnN0ZXAgKyAxfSBvZiAke1RVVE9SSUFMX1NURVBTLmxlbmd0aH1gO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtdGl0bGUnKSEudGV4dENvbnRlbnQgPSBzdGVwSW5mby50aXRsZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWJvZHknKSEudGV4dENvbnRlbnQgPSBzdGVwSW5mby5ib2R5O1xuXG4gICAgaWYgKHN0ZXBJbmZvLnRhcmdldCA9PT0gJ3dpbmQnKSB0aGlzLndpbmREaWFsQ2FyZC5jbGFzc0xpc3QuYWRkKCd0dXRvcmlhbC1wdWxzZScpO1xuICAgIGVsc2UgaWYgKHN0ZXBJbmZvLnRhcmdldCA9PT0gJ2Rob3cnKSB0aGlzLmNhcmRBeWRoYWIuY2xhc3NMaXN0LmFkZCgndHV0b3JpYWwtcHVsc2UnKTtcbiAgICBlbHNlIGlmIChzdGVwSW5mby50YXJnZXQgPT09ICdjYXJhdmFuJykgdGhpcy5jYXJkUXVzLmNsYXNzTGlzdC5hZGQoJ3R1dG9yaWFsLXB1bHNlJyk7XG4gICAgZWxzZSBpZiAoc3RlcEluZm8udGFyZ2V0ID09PSAncml2ZXJib2F0JykgdGhpcy5jYXJkQWxleGFuZHJpYS5jbGFzc0xpc3QuYWRkKCd0dXRvcmlhbC1wdWxzZScpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxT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QUFJO0FBQUEsVUFDbEIsYUFBYSxRQUFRLElBQUksV0FBVztBQUFBLFVBQ3BDLFFBQVEsRUFBRSxHQUFHLE9BQU8sR0FBRyxNQUFNO0FBQUEsUUFDL0I7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxHQUFHLENBQUM7QUFDbEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxFQUFFO0FBQUEsUUFDYjtBQUNBLFlBQUksVUFBVTtBQUFBLE1BQ2hCO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxTQUFTLENBQUM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksU0FBUyxDQUFDO0FBQUEsTUFDaEI7QUFBQSxNQUNBLFlBQVk7QUFDVixZQUFJLGdCQUFnQixLQUFLO0FBQUEsTUFDM0I7QUFBQSxNQUNBLGVBQWU7QUFDYixlQUFPLElBQUksYUFBYTtBQUFBLE1BQzFCO0FBQUEsTUFDQSxrQkFBa0I7QUFDaEIsZUFBTyxJQUFJLGdCQUFnQjtBQUFBLE1BQzdCO0FBQUEsTUFDQSxvQkFBb0I7QUFDbEIsZUFBTyxJQUFJLGtCQUFrQjtBQUFBLE1BQy9CO0FBQUEsTUFDQSxhQUFhLFFBQWdDO0FBQzNDLFlBQUksYUFBYSxNQUFNO0FBQUEsTUFDekI7QUFBQSxNQUNBLGtCQUFrQjtBQUNoQixZQUFJLGVBQWU7QUFBQSxNQUNyQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
