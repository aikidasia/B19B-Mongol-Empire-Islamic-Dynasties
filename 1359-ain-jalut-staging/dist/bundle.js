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

  // ../tmp/pf-build-phaser-shim-mOyHyt/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-mOyHyt/phaser-global-shim.cjs"(exports, module) {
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/campaignData.ts
  var ROUTE_NODES = [
    {
      id: "cairo",
      index: 0,
      name: "Cairo (Salihiyya Camp)",
      shortName: "Cairo",
      regionLabel: "Nile Delta Muster",
      u: 0.165,
      v: 0.72,
      pastureCapacity: 95,
      pastureLabel: "Rich Nile Pastures",
      hasTreatyCheckpoint: false,
      historicalNote: "Sultan Qutuz and commander Baibars muster Mamluk heavy cavalry and supply trains along the Nile Delta edge.",
      realWorldConcept: "Pre-staging: Gather supplies and verify team readiness before entering a resource-scarce stretch."
    },
    {
      id: "sinai",
      index: 1,
      name: "Sinai Crossing",
      shortName: "Sinai",
      regionLabel: "Arid Desert Corridor",
      u: 0.405,
      v: 0.615,
      pastureCapacity: 35,
      pastureLabel: "Scarce Desert Wells",
      hasTreatyCheckpoint: false,
      historicalNote: "Sparse wells and thin scrub grass make Sinai a severe bottleneck for thousands of warhorses. Do not linger!",
      realWorldConcept: "Supply-Chain Bottleneck: Moving quickly through low-capacity zones prevents costly resource drain."
    },
    {
      id: "gaza",
      index: 2,
      name: "Gaza Outpost",
      shortName: "Gaza",
      regionLabel: "Levantine Gateway",
      u: 0.615,
      v: 0.515,
      pastureCapacity: 68,
      pastureLabel: "Coastal Scrub & Wells",
      hasTreatyCheckpoint: true,
      crusaderEnclaveName: "Southern Coastal Watch",
      historicalNote: "Baibars drives off Mongol forward scouts at Gaza. Nearby Crusader coastal garrisons watch nervously.",
      realWorldConcept: "Early Stakeholder Alignment: Communicate early with neutral neighbors to prevent misunderstandings."
    },
    {
      id: "coast",
      index: 3,
      name: "Coastal Corridor (Acre)",
      shortName: "Acre Coast",
      regionLabel: "Crusader Enclave Border",
      u: 0.648,
      v: 0.365,
      pastureCapacity: 82,
      pastureLabel: "Fertile Coastal Plains",
      hasTreatyCheckpoint: true,
      crusaderEnclaveName: "Kingdom of Acre",
      historicalNote: "Crusader leaders in Acre grant safe passage and sell provisions\u2014if Mamluk treaties and reserve guards keep trust high.",
      realWorldConcept: "Risk Mitigation & Trade-Offs: Combine diplomatic agreements with backup safeguards to keep routes open."
    },
    {
      id: "ain_jalut",
      index: 4,
      name: "Ain Jalut Valley",
      shortName: "Ain Jalut",
      regionLabel: "Spring of Goliath Ambush",
      u: 0.742,
      v: 0.255,
      pastureCapacity: 92,
      pastureLabel: "Lush Spring Meadows",
      hasTreatyCheckpoint: false,
      historicalNote: "Well-watered hills surround a narrow valley\u2014perfect for Baibars\u2019 feigned retreat and Qutuz\u2019s hidden counter-ambush.",
      realWorldConcept: "Project Timing & Execution: Strong preparation creates a wider margin for success at the decisive moment."
    }
  ];
  var MONGOL_APPROACH_POINTS = [
    { u: 0.885, v: 0.225, label: "Damascus Base" },
    { u: 0.855, v: 0.232, label: "Golan Plateau" },
    { u: 0.822, v: 0.238, label: "Jordan Crossing" },
    { u: 0.792, v: 0.246, label: "Beisan Valley" },
    { u: 0.768, v: 0.252, label: "Ain Jalut Rim" }
  ];
  var CRUSADER_ENCLAVE_POS = { u: 0.595, v: 0.275 };
  var TIMELINE_PHASES = [
    {
      phase: 1,
      dateLabel: "Late Jul",
      title: "Cairo Muster",
      summary: "Qutuz and Baibars inspect horse herds and water skins before crossing Sinai."
    },
    {
      phase: 2,
      dateLabel: "Early Aug",
      title: "Sinai Push",
      summary: "Cross the arid Sinai wells swiftly before horse pasture reserves run dry."
    },
    {
      phase: 3,
      dateLabel: "Mid Aug",
      title: "Gaza Scouts",
      summary: "Baibars\u2019 vanguard clashes with Mongol scouts near Gaza; coastal diplomacy begins."
    },
    {
      phase: 4,
      dateLabel: "Late Aug",
      title: "Acre Envoys",
      summary: "Negotiate safe passage and trade concessions with Crusader leaders at Acre."
    },
    {
      phase: 5,
      dateLabel: "Aug 28",
      title: "Coastal Flank",
      summary: "Station reserve garrisons to deter sudden coastal raids while moving north."
    },
    {
      phase: 6,
      dateLabel: "Sep 1",
      title: "Galilee Staging",
      summary: "Reach Ain Jalut meadows early to rest horses and hide Qutuz\u2019s main army in the hills."
    },
    {
      phase: 7,
      dateLabel: "Sep 3",
      title: "Ain Jalut Dawn",
      summary: "Kitbuqa\u2019s Mongol vanguard approaches the valley. Spring Baibars\u2019 feigned retreat!"
    },
    {
      phase: 8,
      dateLabel: "Sep 4",
      title: "Final Window",
      summary: "Last chance to engage at Ain Jalut before Mongol forces control the high ground."
    }
  ];
  var VOCAB_GLOSSARY = {
    logistics: {
      id: "logistics",
      term: "Logistics",
      plainDefinition: "The careful planning of how people, animals, food, and supplies move from one place to another on time.",
      realWorldLink: "Real-World Link: Delivery networks, school field trips, and emergency relief all rely on logistics to avoid running out of essentials."
    },
    forage: {
      id: "forage",
      term: "Forage / Pasture",
      plainDefinition: "Grass, grain, and water that horses eat along a journey. Thousands of cavalry horses quickly eat all the grass in a dry desert area.",
      realWorldLink: "Real-World Link: Like charging stations on a road trip or battery limits\u2014if you stop too long where resources are low, you fall behind."
    },
    readiness: {
      id: "readiness",
      term: "Cavalry Readiness",
      plainDefinition: "How rested, fed, and organized the mounted soldiers and their horses are for battle or marching.",
      realWorldLink: "Real-World Link: Just like pacing yourself before a big game or exam\u2014rushing without rest lowers performance when it counts."
    },
    neutrality: {
      id: "neutrality",
      term: "Neutrality Treaty",
      plainDefinition: "A formal agreement where a neighboring group promises not to attack you\u2014and may even let you pass peacefully\u2014as long as both sides respect the rules.",
      realWorldLink: "Real-World Link: Stakeholder agreements in business or community projects keep neighbors cooperative instead of blocking your path."
    },
    vanguard: {
      id: "vanguard",
      term: "Vanguard",
      plainDefinition: "The fast, leading scout group riding ahead of the main army to spot danger, clear paths, and test the enemy.",
      realWorldLink: "Real-World Link: An advance team that checks weather, traffic, or venue setup before the main group arrives."
    },
    garrison: {
      id: "garrison",
      term: "Reserve Garrison",
      plainDefinition: "A small, disciplined backup guard unit left at a checkpoint to keep peace, protect supply roads, and deter surprise attacks.",
      realWorldLink: "Real-World Link: Risk mitigation\u2014keeping backup staff or safety buffers at key checkpoints prevents one surprise from ruining the whole plan."
    },
    concession: {
      id: "concession",
      term: "Trade Concession",
      plainDefinition: "A mutually helpful deal where both sides trade goods or access\u2014here, Mamluk envoys buy grain and horse feed from Acre\u2019s coastal markets.",
      realWorldLink: "Real-World Link: Win-win negotiation\u2014finding a deal where both partners benefit instead of fighting."
    },
    feigned_retreat: {
      id: "feigned_retreat",
      term: "Feigned Retreat",
      plainDefinition: "A clever tactic where the vanguard pretends to pull back so the chasing opponent rides straight into a planned valley ambush.",
      realWorldLink: "Real-World Link: Strategic timing\u2014knowing when to hold back and when to commit your main effort."
    },
    staging: {
      id: "staging",
      term: "Staging",
      plainDefinition: "Organizing supplies, units, and rest stops in planned steps along a route before reaching the final destination.",
      realWorldLink: "Real-World Link: Breaking a big project into milestones so each phase prepares you for the next."
    }
  };
  var TUTORIAL_STEPS = [
    {
      eyebrow: "Tutorial 1 of 4 \u2022 Mission Briefing",
      title: "Coordinate the 1260 Ain Jalut Campaign",
      body: "You are the Mamluk Campaign Planner guiding Sultan Qutuz and vanguard commander Baibars from Cairo to Ain Jalut Valley. Reach the valley before the Mongol vanguard claims the high ground\u2014with rested horses and safe coastal flanks.",
      realWorldTitle: "Real-World Skill: Project Staging",
      realWorldBody: "Big real-life goals work the same way: instead of rushing blindly, you plan checkpoints, pace your energy, and prepare for bottlenecks."
    },
    {
      eyebrow: "Tutorial 2 of 4 \u2022 Horse Pasture & Forage",
      title: "Watch Pasture Limits Across Sinai",
      body: 'Every phase, your cavalry consumes Forage. Lush nodes (Cairo, Acre Coast, Ain Jalut) have high Pasture Capacity, while arid Sinai drains Forage fast. Use "Force Rapid March" to cross deserts quickly\u2014but watch Cavalry Readiness!',
      realWorldTitle: "Real-World Skill: Supply-Chain Bottlenecks",
      realWorldBody: "Narrow or scarce stretches in any supply chain require planning ahead so you do not run out of resources mid-journey."
    },
    {
      eyebrow: "Tutorial 3 of 4 \u2022 Crusader Coastal Treaties",
      title: "Secure Neutrality & Reserve Garrisons",
      body: 'Along Gaza and the Coastal Corridor, Crusader coastal fortresses guard your flank. Use "Negotiate Treaty" to build trust, "Trade Concessions" to buy extra Forage, and "Station Garrison" to deter sudden flank attacks.',
      realWorldTitle: "Real-World Skill: Stakeholder Negotiation",
      realWorldBody: "Clear communication, fair trade-offs, and backup safeguards keep neighbors cooperative during high-stakes operations."
    },
    {
      eyebrow: "Tutorial 4 of 4 \u2022 Timeline & Valley Ambush",
      title: "Time the Ain Jalut Ambush",
      body: "Use the bottom Timeline to track all 8 campaign phases and Mongol proximity. Tap any dotted green vocabulary word anytime for a plain-language definition. Once at Ain Jalut, launch Baibars\u2019 Feigned Retreat to win!",
      realWorldTitle: "Ready to Plan!",
      realWorldBody: 'Tap "Start Planning" to take command at Cairo. You can inspect any map node or past timeline phase at any time.'
    }
  ];
  var CONCEPT_WIZARDS = {
    sinai_pasture: {
      id: "sinai_pasture",
      eyebrow: "New System \u2022 Horse Pasture Limits",
      title: "Crossing the Sinai Bottleneck",
      body: "Sinai has only 35% Pasture Capacity. If your army rests or lingers here, your thousands of horses will quickly eat through your Forage reserves. Marching onward\u2014or using a Force Rapid March\u2014gets your cavalry to greener pastures faster.",
      realWorldTitle: "Real-World Connection: Bottleneck Management",
      realWorldBody: "In real logistics (like shipping or disaster response), planners move through low-supply zones quickly and restock at high-capacity hubs."
    },
    coastal_treaty: {
      id: "coastal_treaty",
      eyebrow: "New System \u2022 Crusader Neutrality Treaty",
      title: "Diplomacy Along the Coastal Corridor",
      body: "You have reached a Crusader Treaty Checkpoint! If Neutrality falls below 35 without a Reserve Garrison stationed here, coastal raiders may ambush your flank. Negotiate Safe Passage, strike Trade Concessions for Forage, or Station a Reserve Garrison.",
      realWorldTitle: "Real-World Connection: Risk Mitigation & Diplomacy",
      realWorldBody: "Real planners combine friendly agreements (diplomacy) with safety backups (garrisons) so a single surprise cannot derail a mission."
    },
    ain_jalut_ambush: {
      id: "ain_jalut_ambush",
      eyebrow: "Final Phase \u2022 Ambush-Valley Timing",
      title: "Preparing the Spring of Goliath",
      body: 'You have reached Ain Jalut Valley! Qutuz hides the main army in the green hills while Baibars\u2019 vanguard rides forward to lure the Mongol scouts into a Feigned Retreat. Rest if you have time, then tap "Launch Ambush!" when ready.',
      realWorldTitle: "Real-World Connection: Preparation Pays Off",
      realWorldBody: "Higher Cavalry Readiness and secure flanks widen your timing window in the final ambush\u2014showing how good logistics create a bigger margin for success."
    }
  };

  // src/game/CampaignState.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  var CampaignEngine = class extends eventemitter3_default {
    screen = "title";
    phase = 1;
    maxPhases = 8;
    currentNodeIndex = 0;
    selectedNodeIndex = 0;
    inspectedPhase = 1;
    forage = 84;
    readiness = 86;
    neutrality = 48;
    mongolPhasesAway = 7;
    garrisonsRemaining = 2;
    garrisonedNodes = [];
    actionsTakenThisPhase = 0;
    maxActionsPerPhase = 1;
    score = 0;
    outcome = "none";
    outcomeTitle = "";
    outcomeReason = "";
    outcomeGrade = "";
    ambushBonus = 0;
    lastEventBanner = "";
    phaseLogs = [];
    tutorialActive = false;
    tutorialStep = 0;
    activeWizardId = null;
    seenWizards = /* @__PURE__ */ new Set();
    ambushModalOpen = false;
    hasCompletedTutorialOnce = false;
    getSnapshot() {
      return {
        screen: this.screen,
        phase: this.phase,
        maxPhases: this.maxPhases,
        currentNodeIndex: this.currentNodeIndex,
        selectedNodeIndex: this.selectedNodeIndex,
        inspectedPhase: this.inspectedPhase,
        forage: this.forage,
        readiness: this.readiness,
        neutrality: this.neutrality,
        mongolPhasesAway: this.mongolPhasesAway,
        garrisonsRemaining: this.garrisonsRemaining,
        garrisonedNodes: [...this.garrisonedNodes],
        actionsTakenThisPhase: this.actionsTakenThisPhase,
        maxActionsPerPhase: this.maxActionsPerPhase,
        score: this.score,
        outcome: this.outcome,
        outcomeTitle: this.outcomeTitle,
        outcomeReason: this.outcomeReason,
        outcomeGrade: this.outcomeGrade,
        ambushBonus: this.ambushBonus,
        lastEventBanner: this.lastEventBanner,
        phaseLogs: [...this.phaseLogs],
        tutorialActive: this.tutorialActive,
        tutorialStep: this.tutorialStep,
        activeWizardId: this.activeWizardId,
        ambushModalOpen: this.ambushModalOpen
      };
    }
    startNewCampaign(showTutorial) {
      this.screen = "playing";
      this.phase = 1;
      this.currentNodeIndex = 0;
      this.selectedNodeIndex = 0;
      this.inspectedPhase = 1;
      this.forage = 84;
      this.readiness = 86;
      this.neutrality = 48;
      this.mongolPhasesAway = 7;
      this.garrisonsRemaining = 2;
      this.garrisonedNodes = [];
      this.actionsTakenThisPhase = 0;
      this.score = 100;
      this.outcome = "none";
      this.outcomeTitle = "";
      this.outcomeReason = "";
      this.outcomeGrade = "";
      this.ambushBonus = 0;
      this.lastEventBanner = "Phase 1: Army mustered at Cairo. Plan your crossing across Sinai!";
      this.phaseLogs = [
        {
          phase: 1,
          nodeId: "cairo",
          actionSummary: "Qutuz & Baibars muster Mamluk cavalry at Cairo."
        }
      ];
      this.seenWizards.clear();
      this.activeWizardId = null;
      this.ambushModalOpen = false;
      const shouldShowTutorial = showTutorial !== void 0 ? showTutorial : !this.hasCompletedTutorialOnce;
      this.tutorialActive = shouldShowTutorial;
      this.tutorialStep = 0;
      this.emit("sfx", "click");
      this.emitState();
    }
    advanceTutorial() {
      if (!this.tutorialActive) return;
      this.emit("sfx", "click");
      if (this.tutorialStep < TUTORIAL_STEPS.length - 1) {
        this.tutorialStep += 1;
      } else {
        this.tutorialActive = false;
        this.hasCompletedTutorialOnce = true;
      }
      this.emitState();
    }
    skipTutorial() {
      if (!this.tutorialActive) return;
      this.emit("sfx", "click");
      this.tutorialActive = false;
      this.hasCompletedTutorialOnce = true;
      this.emitState();
    }
    dismissWizard() {
      if (!this.activeWizardId) return;
      this.emit("sfx", "click");
      this.activeWizardId = null;
      this.emitState();
    }
    selectNode(index) {
      if (index < 0 || index >= ROUTE_NODES.length) return;
      this.selectedNodeIndex = index;
      this.emit("sfx", "click");
      this.emitState();
    }
    inspectPhase(phaseNum) {
      if (phaseNum < 1 || phaseNum > this.maxPhases) return;
      this.inspectedPhase = phaseNum;
      this.emit("sfx", "click");
      this.emitState();
    }
    canPerformAction(action) {
      if (this.screen !== "playing" || this.outcome !== "none") {
        return { allowed: false, reason: "Campaign ended" };
      }
      const node = ROUTE_NODES[this.currentNodeIndex];
      const atFinalNode = this.currentNodeIndex === ROUTE_NODES.length - 1;
      switch (action) {
        case "march":
          if (atFinalNode) return { allowed: false, reason: "Already at Ain Jalut" };
          return { allowed: true };
        case "rapid_march":
          if (atFinalNode) return { allowed: false, reason: "Already at Ain Jalut" };
          if (this.forage < 15) return { allowed: false, reason: "Not enough Forage" };
          if (this.readiness < 18) return { allowed: false, reason: "Horses too tired" };
          return { allowed: true };
        case "negotiate":
          if (this.currentNodeIndex < 2) {
            return { allowed: false, reason: "Reach Gaza or Coast first" };
          }
          return { allowed: true };
        case "trade":
          if (this.currentNodeIndex < 2) {
            return { allowed: false, reason: "Reach Gaza or Coast first" };
          }
          if (this.neutrality < 30) {
            return { allowed: false, reason: "Neutrality too low (need 30+)" };
          }
          return { allowed: true };
        case "garrison":
          if (!node.hasTreatyCheckpoint) {
            return { allowed: false, reason: "Only at Gaza or Coast" };
          }
          if (this.garrisonsRemaining <= 0) {
            return { allowed: false, reason: "No Reserve Garrisons left" };
          }
          if (this.garrisonedNodes.includes(node.id)) {
            return { allowed: false, reason: "Checkpoint already guarded" };
          }
          return { allowed: true };
        case "rest":
          return { allowed: true };
        case "ambush":
          if (!atFinalNode) return { allowed: false, reason: "Reach Ain Jalut first" };
          return { allowed: true };
      }
    }
    performAction(action) {
      const check = this.canPerformAction(action);
      if (!check.allowed) return false;
      this.tutorialActive = false;
      this.activeWizardId = null;
      const prevNodeIndex = this.currentNodeIndex;
      const node = ROUTE_NODES[this.currentNodeIndex];
      if (action === "ambush") {
        this.ambushModalOpen = true;
        this.emit("sfx", "alert");
        this.emitState();
        return true;
      }
      let actionSummary = "";
      let advanceTimeline = true;
      switch (action) {
        case "march": {
          const nextIndex = Math.min(ROUTE_NODES.length - 1, this.currentNodeIndex + 1);
          const nextNode = ROUTE_NODES[nextIndex];
          this.currentNodeIndex = nextIndex;
          this.selectedNodeIndex = nextIndex;
          const forageCost = nextNode.pastureCapacity < 50 ? 18 : 11;
          this.forage = clamp(this.forage - forageCost, 0, 100);
          this.readiness = clamp(this.readiness - 6, 0, 100);
          this.score += 65;
          actionSummary = `Marched to ${nextNode.shortName} (-${forageCost} Forage, -6 Readiness).`;
          this.emit("sfx", "march");
          this.emit("armyMoved", prevNodeIndex, nextIndex, false);
          this.emit("feedback", nextNode.id, `-${forageCost} Forage`, "#b46918");
          break;
        }
        case "rapid_march": {
          const nextIndex = Math.min(ROUTE_NODES.length - 1, this.currentNodeIndex + 1);
          const nextNode = ROUTE_NODES[nextIndex];
          this.currentNodeIndex = nextIndex;
          this.selectedNodeIndex = nextIndex;
          this.forage = clamp(this.forage - 22, 0, 100);
          this.readiness = clamp(this.readiness - 15, 0, 100);
          this.mongolPhasesAway = clamp(this.mongolPhasesAway + 1, 0, 8);
          this.score += 80;
          actionSummary = `Forced Rapid March to ${nextNode.shortName}! Gained +1 phase lead (-22 Forage, -15 Readiness).`;
          this.emit("sfx", "rapid");
          this.emit("armyMoved", prevNodeIndex, nextIndex, true);
          this.emit("feedback", nextNode.id, "+1 Tempo! -22 Forage", "#c6922c");
          break;
        }
        case "negotiate": {
          this.neutrality = clamp(this.neutrality + 24, 0, 100);
          this.forage = clamp(this.forage - 6, 0, 100);
          this.score += 75;
          actionSummary = `Negotiated Safe Passage with ${node.crusaderEnclaveName ?? "Crusader envoys"} (+24 Neutrality).`;
          this.emit("sfx", "treaty");
          this.emit("feedback", node.id, "+24 Neutrality", "#146348");
          break;
        }
        case "trade": {
          this.forage = clamp(this.forage + 24, 0, 100);
          this.readiness = clamp(this.readiness + 10, 0, 100);
          this.neutrality = clamp(this.neutrality + 8, 0, 100);
          this.score += 85;
          actionSummary = `Secured Trade Concessions at ${node.shortName} (+24 Forage, +10 Readiness, +8 Neutrality).`;
          this.emit("sfx", "treaty");
          this.emit("feedback", node.id, "+24 Forage +10 Ready", "#146348");
          break;
        }
        case "garrison": {
          this.garrisonsRemaining -= 1;
          this.garrisonedNodes.push(node.id);
          this.neutrality = clamp(this.neutrality + 16, 0, 100);
          this.readiness = clamp(this.readiness - 4, 0, 100);
          this.score += 95;
          advanceTimeline = false;
          actionSummary = `Stationed Reserve Garrison at ${node.shortName} (Flank secured, +16 Neutrality).`;
          this.emit("sfx", "garrison");
          this.emit("garrisonPlaced", node.id);
          this.emit("feedback", node.id, "Flank Secured!", "#146348");
          break;
        }
        case "rest": {
          if (node.pastureCapacity >= 65) {
            const forageGain = node.pastureCapacity >= 85 ? 18 : 10;
            const readyGain = 18;
            this.forage = clamp(this.forage + forageGain, 0, 100);
            this.readiness = clamp(this.readiness + readyGain, 0, 100);
            this.score += 50;
            actionSummary = `Grazed cavalry at ${node.shortName} (+${forageGain} Forage, +${readyGain} Readiness).`;
            this.emit("sfx", "click");
            this.emit("feedback", node.id, `+${forageGain} Forage +${readyGain} Ready`, "#146348");
          } else {
            this.forage = clamp(this.forage - 20, 0, 100);
            this.readiness = clamp(this.readiness + 6, 0, 100);
            actionSummary = `Over-staged in arid ${node.shortName}! Scarce pasture drained -20 Forage.`;
            this.emit("sfx", "alert");
            this.emit("feedback", node.id, "Pasture Depleted! -20 Forage", "#9e2a2b");
          }
          break;
        }
      }
      this.lastEventBanner = actionSummary;
      if (advanceTimeline) {
        this.advancePhaseTick(actionSummary);
      } else {
        this.phaseLogs.push({
          phase: this.phase,
          nodeId: ROUTE_NODES[this.currentNodeIndex].id,
          actionSummary
        });
      }
      this.checkFirstEncounterWizards();
      this.checkEndConditions();
      this.emitState();
      return true;
    }
    advancePhaseTick(actionSummary) {
      this.phase += 1;
      this.inspectedPhase = Math.min(this.phase, this.maxPhases);
      this.mongolPhasesAway = Math.max(0, this.mongolPhasesAway - 1);
      const currentNode = ROUTE_NODES[this.currentNodeIndex];
      if (currentNode.id === "sinai" && this.forage > 0) {
        this.forage = clamp(this.forage - 5, 0, 100);
      }
      if (currentNode.hasTreatyCheckpoint) {
        const guarded = this.garrisonedNodes.includes(currentNode.id);
        if (!guarded) {
          this.neutrality = clamp(this.neutrality - 9, 0, 100);
        }
        if (this.neutrality < 35 && !guarded) {
          this.forage = clamp(this.forage - 16, 0, 100);
          this.readiness = clamp(this.readiness - 20, 0, 100);
          const raidMsg = `Coastal flank raid near ${currentNode.shortName}! Unsecured treaty checkpoint cost -16 Forage & -20 Readiness.`;
          this.lastEventBanner = raidMsg;
          actionSummary += " " + raidMsg;
          this.emit("sfx", "alert");
          this.emit("feedback", currentNode.id, "Flank Raid! -20 Ready", "#9e2a2b");
        }
      }
      this.phaseLogs.push({
        phase: Math.min(this.phase, this.maxPhases),
        nodeId: currentNode.id,
        actionSummary
      });
    }
    checkFirstEncounterWizards() {
      if (this.outcome !== "none") return;
      const node = ROUTE_NODES[this.currentNodeIndex];
      if (node.id === "sinai" && !this.seenWizards.has("sinai_pasture")) {
        this.seenWizards.add("sinai_pasture");
        this.activeWizardId = "sinai_pasture";
      } else if ((node.id === "gaza" || node.id === "coast") && !this.seenWizards.has("coastal_treaty")) {
        this.seenWizards.add("coastal_treaty");
        this.activeWizardId = "coastal_treaty";
      } else if (node.id === "ain_jalut" && !this.seenWizards.has("ain_jalut_ambush")) {
        this.seenWizards.add("ain_jalut_ambush");
        this.activeWizardId = "ain_jalut_ambush";
      }
    }
    checkEndConditions() {
      if (this.outcome !== "none") return;
      if (this.forage <= 0) {
        this.finishCampaign(
          "defeat",
          "Forage Reserves Exhausted",
          "Your warhorses ran out of pasture and water before reaching Ain Jalut. Cross arid Sinai quickly and use Trade Concessions along the coast to keep Forage full!"
        );
        return;
      }
      if (this.readiness <= 0) {
        this.finishCampaign(
          "defeat",
          "Cavalry Cohesion Collapsed",
          "Exhaustion and coastal flank raids broke your cavalry readiness. Balance Rapid Marches with grazing stops and station Reserve Garrisons at treaty checkpoints."
        );
        return;
      }
      if (this.neutrality <= 10 && this.currentNodeIndex >= 2) {
        this.finishCampaign(
          "defeat",
          "Coastal Treaty Collapsed",
          "Crusader coastal enclaves closed the corridor and struck your unprotected flank. Negotiate Safe Passage early and post a Reserve Garrison near Acre."
        );
        return;
      }
      if ((this.mongolPhasesAway <= 0 || this.phase > this.maxPhases) && this.currentNodeIndex < ROUTE_NODES.length - 1) {
        this.finishCampaign(
          "defeat",
          "Arrived Too Late for the Valley",
          "Kitbuqa\u2019s Mongol vanguard claimed the Ain Jalut hills before Qutuz and Baibars arrived. Use a Force Rapid March across Sinai to win the race to Galilee!"
        );
        return;
      }
      if (this.currentNodeIndex === ROUTE_NODES.length - 1 && (this.mongolPhasesAway <= 0 || this.phase >= this.maxPhases)) {
        this.ambushModalOpen = true;
        this.activeWizardId = null;
        this.lastEventBanner = "The Mongol vanguard enters Ain Jalut Valley! Time the ambush now!";
        this.emit("sfx", "alert");
      }
    }
    /**
     * Resolves the Ain Jalut Ambush Timing Challenge.
     * accuracy: 0.0 (miss) to 1.0 (perfect center of Qutuz's counter-charge window).
     */
    resolveAmbush(accuracy) {
      if (this.screen !== "playing") return;
      this.ambushModalOpen = false;
      const clampedAcc = Math.max(0, Math.min(1, accuracy));
      const flankSecure = this.neutrality >= 45 || this.garrisonedNodes.length >= 1;
      const logisticsPower = this.readiness * 0.45 + this.forage * 0.2 + this.neutrality * 0.2 + (flankSecure ? 15 : 0);
      const timingPower = clampedAcc * 50;
      const totalBattlePower = logisticsPower + timingPower;
      this.ambushBonus = Math.round(timingPower * 4);
      if (totalBattlePower >= 68 && clampedAcc >= 0.35) {
        this.score += 250 + this.ambushBonus + this.forage * 2 + this.readiness * 2 + this.garrisonedNodes.length * 60;
        const grade = this.score >= 900 ? "S" : this.score >= 760 ? "A" : this.score >= 620 ? "B" : "C";
        const timingText = clampedAcc >= 0.8 ? "Textbook Feigned Retreat! Baibars lured Kitbuqa deep into the valley, and Qutuz sealed the trap." : "Solid Valley Ambush! Well-rested horses and steady coastal diplomacy carried the day at Ain Jalut.";
        this.finishCampaign("victory", "Victory at Ain Jalut!", timingText, grade);
      } else {
        this.finishCampaign(
          "defeat",
          "Ambush Sprung Too Early or Weak",
          this.readiness < 40 ? "Your cavalry arrived too exhausted to hold the valley trap. Rest at high-pasture nodes or trade at Acre before launching the ambush." : "The ambush timing missed the narrow valley window, letting the Mongol vanguard regroup on open ground. Aim inside the emerald-gold zone!"
        );
      }
      this.emitState();
    }
    finishCampaign(outcome, title, reason, grade = "D") {
      this.outcome = outcome;
      this.outcomeTitle = title;
      this.outcomeReason = reason;
      this.outcomeGrade = grade;
      this.screen = "gameover";
      this.activeWizardId = null;
      this.ambushModalOpen = false;
      this.lastEventBanner = title;
      this.emit("sfx", outcome === "victory" ? "victory" : "defeat");
    }
    emitState() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    engine;
    onSceneReady;
    mapImage;
    routeGraphics;
    dustGraphics;
    nodeVisuals = [];
    mamlukMain;
    mamlukVanguard;
    mongolVanguard;
    crusaderEnclave;
    crusaderBadge;
    mongolBadge;
    garrisonSprites = /* @__PURE__ */ new Map();
    dustParticles = [];
    mapRect = { x: 0, y: 0, width: 1280, height: 720, scale: 1 };
    simClock = 0;
    latestSnapshot;
    resizeHandler;
    stateListener;
    moveListener;
    garrisonListener;
    feedbackListener;
    constructor() {
      super({ key: "MapScene" });
    }
    bindEngine(engine, onReady) {
      this.engine = engine;
      this.onSceneReady = onReady;
    }
    preload() {
      this.load.image("levant_map", "assets/backgrounds/levant_map.png");
      this.load.image("mamluk_main", "assets/sprites/mamluk_main.png");
      this.load.image("mamluk_vanguard", "assets/sprites/mamluk_vanguard.png");
      this.load.image("mamluk_garrison", "assets/sprites/mamluk_garrison.png");
      this.load.image("mongol_vanguard", "assets/sprites/mongol_vanguard.png");
      this.load.image("crusader_envoy", "assets/sprites/crusader_envoy.png");
      this.load.image("pasture_oasis", "assets/sprites/pasture_oasis.png");
    }
    create() {
      this.nodeVisuals = [];
      this.garrisonSprites.clear();
      this.simClock = 0;
      this.mapImage = this.add.image(0, 0, "levant_map").setOrigin(0.5, 0.5).setDepth(0);
      this.routeGraphics = this.add.graphics().setDepth(2);
      this.dustGraphics = this.add.graphics().setDepth(4);
      this.dustParticles = Array.from({ length: 26 }, () => ({
        x: import_phaser.default.Math.FloatBetween(0, 1),
        y: import_phaser.default.Math.FloatBetween(0, 1),
        vx: import_phaser.default.Math.FloatBetween(8e-3, 0.02),
        vy: import_phaser.default.Math.FloatBetween(-4e-3, 4e-3),
        r: import_phaser.default.Math.FloatBetween(1.4, 3.2),
        alpha: import_phaser.default.Math.FloatBetween(0.14, 0.34)
      }));
      this.crusaderEnclave = this.add.image(0, 0, "crusader_envoy").setOrigin(0.5, 0.65).setDepth(6);
      this.crusaderBadge = this.add.text(0, 0, "Acre Enclave", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#2a1c12",
        backgroundColor: "rgba(250, 240, 214, 0.92)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5, 0).setDepth(12);
      for (const node of ROUTE_NODES) {
        const container = this.add.container(0, 0).setDepth(7);
        const glow = this.add.circle(0, 0, 28, 1999455, 0.22);
        const ring = this.add.circle(0, 0, 18, 16182486, 0.95).setStrokeStyle(3, 10252065, 1);
        const oasis = this.add.image(20, -14, "pasture_oasis").setOrigin(0.5, 0.5).setScale(0.16);
        const labelBg = this.add.rectangle(0, 26, 98, 22, 2759698, 0.86).setStrokeStyle(1.5, 14922316, 0.9);
        const label = this.add.text(0, 26, node.shortName, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#fdf5e4"
        }).setOrigin(0.5, 0.5);
        const pastureTag = this.add.text(0, 44, `${node.pastureCapacity}% Pasture`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: node.pastureCapacity < 50 ? "#ffd29d" : "#b9f0d8",
          backgroundColor: "rgba(32, 22, 14, 0.78)",
          padding: { x: 5, y: 1 }
        }).setOrigin(0.5, 0.5);
        container.add([glow, ring, oasis, labelBg, label, pastureTag]);
        ring.setInteractive({ useHandCursor: true, hitArea: new import_phaser.default.Geom.Circle(0, 0, 32), hitAreaCallback: import_phaser.default.Geom.Circle.Contains });
        ring.on("pointerdown", () => {
          if (this.engine) {
            this.engine.selectNode(node.index);
          }
        });
        this.nodeVisuals.push({
          id: node.id,
          index: node.index,
          container,
          ring,
          glow,
          oasis,
          labelBg,
          label,
          pastureTag
        });
      }
      this.mamlukMain = this.add.image(0, 0, "mamluk_main").setOrigin(0.5, 0.7).setDepth(14);
      this.mamlukVanguard = this.add.image(0, 0, "mamluk_vanguard").setOrigin(0.5, 0.65).setDepth(15);
      this.mongolVanguard = this.add.image(0, 0, "mongol_vanguard").setOrigin(0.5, 0.7).setDepth(14);
      this.mongolBadge = this.add.text(0, 0, "Mongol Vanguard", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#ffe5e5",
        backgroundColor: "rgba(130, 28, 30, 0.9)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5, 0).setDepth(16);
      if (this.engine) {
        this.latestSnapshot = this.engine.getSnapshot();
        this.stateListener = (snap) => {
          this.latestSnapshot = snap;
          this.syncVisuals(snap, false);
        };
        this.moveListener = (_from, _to, rapid) => {
          this.animateArmyMarch(rapid);
        };
        this.garrisonListener = (nodeId) => {
          this.spawnGarrisonAt(nodeId);
        };
        this.feedbackListener = (nodeId, text, color) => {
          this.showFloatingFeedback(nodeId, text, color);
        };
        this.engine.on("stateChanged", this.stateListener);
        this.engine.on("armyMoved", this.moveListener);
        this.engine.on("garrisonPlaced", this.garrisonListener);
        this.engine.on("feedback", this.feedbackListener);
      }
      this.resizeHandler = (gameSize) => {
        this.layoutMap(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.layoutMap(this.scale.width, this.scale.height);
      if (this.latestSnapshot) {
        this.syncVisuals(this.latestSnapshot, true);
      }
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        if (this.engine) {
          if (this.stateListener) this.engine.off("stateChanged", this.stateListener);
          if (this.moveListener) this.engine.off("armyMoved", this.moveListener);
          if (this.garrisonListener) this.engine.off("garrisonPlaced", this.garrisonListener);
          if (this.feedbackListener) this.engine.off("feedback", this.feedbackListener);
        }
      });
      this.onSceneReady?.();
    }
    getArmyWorldPosition() {
      return {
        x: Math.round(this.mamlukMain?.x ?? 0),
        y: Math.round(this.mamlukMain?.y ?? 0)
      };
    }
    stepSimulation(dtSeconds) {
      this.simClock += dtSeconds;
      const pulse = 1 + Math.sin(this.simClock * 3.2) * 0.1;
      const activeIdx = this.latestSnapshot?.currentNodeIndex ?? 0;
      const selectedIdx = this.latestSnapshot?.selectedNodeIndex ?? 0;
      for (const nv of this.nodeVisuals) {
        if (nv.index === activeIdx) {
          nv.glow.setScale(pulse * 1.18);
          nv.glow.setAlpha(0.36);
        } else if (nv.index === selectedIdx) {
          nv.glow.setScale(pulse);
          nv.glow.setAlpha(0.26);
        } else {
          nv.glow.setScale(0.85);
          nv.glow.setAlpha(0.12);
        }
      }
      this.dustGraphics.clear();
      const { x, y, width, height } = this.mapRect;
      for (const p of this.dustParticles) {
        p.x += p.vx * dtSeconds;
        p.y += p.vy * dtSeconds;
        if (p.x > 1.02) p.x = -0.02;
        if (p.y < -0.02) p.y = 1.02;
        if (p.y > 1.02) p.y = -0.02;
        const px = x - width / 2 + p.x * width;
        const py = y - height / 2 + p.y * height;
        this.dustGraphics.fillStyle(16377276, p.alpha);
        this.dustGraphics.fillCircle(px, py, p.r);
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    uvToScreen(u, v) {
      return {
        x: this.mapRect.x - this.mapRect.width / 2 + u * this.mapRect.width,
        y: this.mapRect.y - this.mapRect.height / 2 + v * this.mapRect.height
      };
    }
    layoutMap(viewW, viewH) {
      const texW = 2048;
      const texH = 1024;
      const mapAspect = texW / texH;
      const viewAspect = viewW / Math.max(1, viewH);
      let drawW;
      let drawH;
      let centerX = viewW / 2;
      let centerY = viewH / 2;
      if (viewAspect >= 1.15) {
        const scale = Math.max(viewW / texW, viewH / texH) * 1.03;
        drawW = texW * scale;
        drawH = texH * scale;
        centerY = viewH * 0.5;
      } else {
        const scale = Math.max(viewW * 1.45 / texW, viewH * 1.04 / texH);
        drawW = texW * scale;
        drawH = texH * scale;
        centerX = viewW * 0.44;
        centerY = viewH * 0.5;
      }
      this.mapRect = {
        x: centerX,
        y: centerY,
        width: drawW,
        height: drawH,
        scale: drawW / texW
      };
      this.mapImage.setPosition(centerX, centerY).setDisplaySize(drawW, drawH);
      const tokenScale = import_phaser.default.Math.Clamp(Math.min(viewW, viewH) / 2200, 0.18, 0.34);
      const crPos = this.uvToScreen(CRUSADER_ENCLAVE_POS.u, CRUSADER_ENCLAVE_POS.v);
      this.crusaderEnclave.setPosition(crPos.x, crPos.y).setScale(tokenScale * 0.88);
      this.crusaderBadge.setPosition(crPos.x, crPos.y + 22);
      for (const nv of this.nodeVisuals) {
        const node = ROUTE_NODES[nv.index];
        const pos = this.uvToScreen(node.u, node.v);
        nv.container.setPosition(pos.x, pos.y);
        nv.oasis.setScale(tokenScale * 0.56);
      }
      this.mamlukMain.setScale(tokenScale * 1.05);
      this.mamlukVanguard.setScale(tokenScale * 0.82);
      this.mongolVanguard.setScale(tokenScale * 0.96);
      for (const [nodeId, sprite] of this.garrisonSprites.entries()) {
        const node = ROUTE_NODES.find((n) => n.id === nodeId);
        if (node) {
          const pos = this.uvToScreen(node.u, node.v);
          sprite.setPosition(pos.x - 36, pos.y - 10).setScale(tokenScale * 0.75);
        }
      }
      this.redrawRouteLines();
      if (this.latestSnapshot) {
        this.syncVisuals(this.latestSnapshot, true);
      }
    }
    redrawRouteLines() {
      this.routeGraphics.clear();
      const currentIdx = this.latestSnapshot?.currentNodeIndex ?? 0;
      for (let i = 0; i < ROUTE_NODES.length - 1; i++) {
        const a = this.uvToScreen(ROUTE_NODES[i].u, ROUTE_NODES[i].v);
        const b = this.uvToScreen(ROUTE_NODES[i + 1].u, ROUTE_NODES[i + 1].v);
        const completed = i < currentIdx;
        this.routeGraphics.lineStyle(completed ? 7 : 5, 2759698, 0.55);
        this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);
        this.routeGraphics.lineStyle(completed ? 4 : 3, completed ? 1999455 : 14922316, completed ? 0.95 : 0.8);
        this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);
      }
      for (let i = 0; i < MONGOL_APPROACH_POINTS.length - 1; i++) {
        const a = this.uvToScreen(MONGOL_APPROACH_POINTS[i].u, MONGOL_APPROACH_POINTS[i].v);
        const b = this.uvToScreen(MONGOL_APPROACH_POINTS[i + 1].u, MONGOL_APPROACH_POINTS[i + 1].v);
        this.routeGraphics.lineStyle(3, 10365483, 0.65);
        this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);
      }
    }
    syncVisuals(snap, instant) {
      for (const nv of this.nodeVisuals) {
        const isCurrent = nv.index === snap.currentNodeIndex;
        const isVisited = nv.index < snap.currentNodeIndex;
        const isSelected = nv.index === snap.selectedNodeIndex;
        if (isCurrent) {
          nv.ring.setFillStyle(1336136, 1).setStrokeStyle(3.5, 14922316, 1);
        } else if (isVisited) {
          nv.ring.setFillStyle(14151653, 1).setStrokeStyle(3, 1336136, 1);
        } else if (isSelected) {
          nv.ring.setFillStyle(16774620, 1).setStrokeStyle(3.5, 13013548, 1);
        } else {
          nv.ring.setFillStyle(16182486, 0.92).setStrokeStyle(2.5, 10252065, 0.9);
        }
      }
      for (const [nodeId, sprite] of this.garrisonSprites.entries()) {
        if (!snap.garrisonedNodes.includes(nodeId)) {
          sprite.destroy();
          this.garrisonSprites.delete(nodeId);
        }
      }
      for (const nodeId of snap.garrisonedNodes) {
        if (!this.garrisonSprites.has(nodeId)) {
          this.spawnGarrisonAt(nodeId);
        }
      }
      const node = ROUTE_NODES[snap.currentNodeIndex];
      const mainTarget = this.uvToScreen(node.u, node.v);
      const nextNode = ROUTE_NODES[Math.min(ROUTE_NODES.length - 1, snap.currentNodeIndex + 1)];
      const vanguardU = snap.currentNodeIndex < ROUTE_NODES.length - 1 ? import_phaser.default.Math.Linear(node.u, nextNode.u, 0.32) : node.u + 0.025;
      const vanguardV = snap.currentNodeIndex < ROUTE_NODES.length - 1 ? import_phaser.default.Math.Linear(node.v, nextNode.v, 0.32) : node.v - 0.015;
      const vanguardTarget = this.uvToScreen(vanguardU, vanguardV);
      if (instant) {
        this.mamlukMain.setPosition(mainTarget.x, mainTarget.y - 10);
        this.mamlukVanguard.setPosition(vanguardTarget.x, vanguardTarget.y - 8);
      } else {
        this.tweens.add({
          targets: this.mamlukMain,
          x: mainTarget.x,
          y: mainTarget.y - 10,
          duration: 420,
          ease: "Cubic.easeOut"
        });
        this.tweens.add({
          targets: this.mamlukVanguard,
          x: vanguardTarget.x,
          y: vanguardTarget.y - 8,
          duration: 360,
          ease: "Cubic.easeOut"
        });
      }
      const progress = import_phaser.default.Math.Clamp(1 - snap.mongolPhasesAway / 7, 0, 1);
      const idxFloat = progress * (MONGOL_APPROACH_POINTS.length - 1);
      const i0 = Math.floor(idxFloat);
      const i1 = Math.min(MONGOL_APPROACH_POINTS.length - 1, i0 + 1);
      const t = idxFloat - i0;
      const mu = import_phaser.default.Math.Linear(MONGOL_APPROACH_POINTS[i0].u, MONGOL_APPROACH_POINTS[i1].u, t);
      const mv = import_phaser.default.Math.Linear(MONGOL_APPROACH_POINTS[i0].v, MONGOL_APPROACH_POINTS[i1].v, t);
      const mPos = this.uvToScreen(mu, mv);
      if (instant) {
        this.mongolVanguard.setPosition(mPos.x, mPos.y - 8);
        this.mongolBadge.setPosition(mPos.x, mPos.y + 18);
      } else {
        this.tweens.add({
          targets: this.mongolVanguard,
          x: mPos.x,
          y: mPos.y - 8,
          duration: 460,
          ease: "Sine.easeInOut"
        });
        this.tweens.add({
          targets: this.mongolBadge,
          x: mPos.x,
          y: mPos.y + 18,
          duration: 460,
          ease: "Sine.easeInOut"
        });
      }
      this.redrawRouteLines();
    }
    animateArmyMarch(rapid) {
      this.tweens.add({
        targets: [this.mamlukMain, this.mamlukVanguard],
        scaleX: this.mamlukMain.scaleX * (rapid ? 1.18 : 1.1),
        scaleY: this.mamlukMain.scaleY * (rapid ? 1.18 : 1.1),
        duration: 160,
        yoyo: true,
        ease: "Quad.easeOut"
      });
    }
    spawnGarrisonAt(nodeId) {
      if (this.garrisonSprites.has(nodeId)) return;
      const node = ROUTE_NODES.find((n) => n.id === nodeId);
      if (!node) return;
      const pos = this.uvToScreen(node.u, node.v);
      const tokenScale = import_phaser.default.Math.Clamp(
        Math.min(this.scale.width, this.scale.height) / 2200,
        0.18,
        0.34
      );
      const sprite = this.add.image(pos.x - 36, pos.y - 10, "mamluk_garrison").setOrigin(0.5, 0.7).setDepth(13).setScale(0.05);
      this.garrisonSprites.set(nodeId, sprite);
      this.tweens.add({
        targets: sprite,
        scale: tokenScale * 0.75,
        duration: 320,
        ease: "Back.easeOut"
      });
    }
    showFloatingFeedback(nodeId, text, color) {
      const node = ROUTE_NODES.find((n) => n.id === nodeId);
      if (!node) return;
      const pos = this.uvToScreen(node.u, node.v);
      const floater = this.add.text(pos.x, pos.y - 46, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#fffaf0",
        backgroundColor: color,
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5, 0.5).setDepth(20);
      this.tweens.add({
        targets: floater,
        y: pos.y - 90,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.easeOut",
        onComplete: () => floater.destroy()
      });
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    engine;
    audio;
    topHud = document.getElementById("top-hud");
    bottomHud = document.getElementById("bottom-hud");
    resourceStrip = document.getElementById("resource-strip");
    timelinePanel = document.getElementById("timeline-panel");
    commandPanel = document.getElementById("command-panel");
    eventBanner = document.getElementById("event-banner");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start-game");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    btnRestartTop = document.getElementById("btn-restart-top");
    wizardModal = document.getElementById("wizard-modal");
    wizardCard = document.getElementById("wizard-card");
    ambushModal = document.getElementById("ambush-modal");
    ambushCard = document.getElementById("ambush-card");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryCard = document.getElementById("glossary-card");
    debriefModal = document.getElementById("debrief-modal");
    debriefCard = document.getElementById("debrief-card");
    vocabPopover = document.getElementById("vocab-popover");
    // Ambush timing animation state
    ambushRafId = null;
    ambushPos = 0.1;
    ambushDir = 1;
    ambushZoneStart = 0.35;
    ambushZoneEnd = 0.65;
    ambushLastTime = 0;
    bannerTimer = null;
    lastBannerText = "";
    constructor(engine, audio) {
      this.engine = engine;
      this.audio = audio;
      this.bindStaticEvents();
      this.engine.on("stateChanged", (snap) => this.render(snap));
      this.render(this.engine.getSnapshot());
    }
    setMapReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin Campaign";
    }
    bindStaticEvents() {
      const startAction = async () => {
        await this.audio.unlock();
        this.audio.playBgm("bgm", { loop: true, volume: 0.38, fadeMs: 600 });
        this.engine.startNewCampaign();
      };
      this.btnStart.addEventListener("click", () => {
        if (!this.btnStart.disabled) void startAction();
      });
      this.titleOverlay.addEventListener("click", (e) => {
        if (e.target === this.titleOverlay && !this.btnStart.disabled) {
          void startAction();
        }
      });
      this.btnGlossary.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.openGlossary();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.btnRestartTop.addEventListener("click", () => {
        this.hideVocabPopover();
        this.engine.startNewCampaign(false);
      });
      document.addEventListener("click", (e) => {
        const target = e.target;
        const vocabEl = target?.closest("[data-vocab]");
        if (vocabEl) {
          e.stopPropagation();
          const key = vocabEl.dataset.vocab;
          this.showVocabPopover(key, vocabEl);
          return;
        }
        if (!this.vocabPopover.classList.contains("hidden") && !this.vocabPopover.contains(target)) {
          this.hideVocabPopover();
        }
      });
      window.addEventListener("keydown", (e) => {
        const snap = this.engine.getSnapshot();
        if (snap.screen !== "playing") return;
        if (snap.ambushModalOpen && (e.code === "Space" || e.code === "Enter")) {
          e.preventDefault();
          this.triggerAmbushStrike();
          return;
        }
        if (snap.tutorialActive) {
          if (e.code === "Space" || e.code === "Enter") {
            e.preventDefault();
            this.engine.advanceTutorial();
          } else if (e.code === "Escape") {
            e.preventDefault();
            this.engine.skipTutorial();
          }
          return;
        }
        if (snap.activeWizardId && (e.code === "Space" || e.code === "Enter" || e.code === "Escape")) {
          e.preventDefault();
          this.engine.dismissWizard();
          return;
        }
        if (!this.glossaryModal.classList.contains("hidden") && e.code === "Escape") {
          e.preventDefault();
          this.closeGlossary();
          return;
        }
        if (e.code === "ArrowRight" || e.code === "KeyD") {
          e.preventDefault();
          if (this.engine.canPerformAction("march").allowed) {
            this.engine.performAction("march");
          } else if (this.engine.canPerformAction("ambush").allowed) {
            this.engine.performAction("ambush");
          }
        } else if (e.code === "ArrowLeft" || e.code === "KeyA") {
          e.preventDefault();
          this.engine.selectNode(Math.max(0, snap.selectedNodeIndex - 1));
        }
      });
    }
    syncHudVisibility(snap) {
      const glossaryOpen = !this.glossaryModal.classList.contains("hidden");
      const modalBlocking = snap.screen !== "playing" || snap.tutorialActive || Boolean(snap.activeWizardId) || snap.ambushModalOpen || glossaryOpen;
      this.topHud.classList.toggle("hidden", modalBlocking);
      this.bottomHud.classList.toggle("hidden", modalBlocking);
      if (modalBlocking) {
        this.eventBanner.classList.add("hidden");
      }
    }
    render(snap) {
      const isTitle = snap.screen === "title";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      if (isTitle) {
        this.syncHudVisibility(snap);
        this.wizardModal.classList.add("hidden");
        this.ambushModal.classList.add("hidden");
        this.debriefModal.classList.add("hidden");
        this.stopAmbushLoop();
        return;
      }
      this.renderResourceStrip(snap);
      this.renderTimeline(snap);
      this.renderCommandPanel(snap);
      this.renderEventBanner(snap);
      this.renderModals(snap);
      this.syncHudVisibility(snap);
    }
    renderResourceStrip(snap) {
      const neutralityStatus = snap.neutrality >= 70 ? "Allied Trade" : snap.neutrality >= 45 ? "Neutral" : snap.neutrality >= 30 ? "Tense" : "Hostile!";
      const forageClass = snap.forage <= 25 ? "danger" : snap.forage <= 45 ? "warn" : "";
      const readyClass = snap.readiness <= 25 ? "danger" : snap.readiness <= 45 ? "warn" : "";
      const neutClass = snap.neutrality < 35 ? "danger" : snap.neutrality < 50 ? "warn" : "";
      const mongolClass = snap.mongolPhasesAway <= 2 ? "danger" : snap.mongolPhasesAway <= 4 ? "warn" : "";
      this.resourceStrip.innerHTML = `
      <div class="stat-pill ${forageClass}" data-vocab="forage" tabindex="0">
        <div class="stat-label"><span class="vocab-term" data-vocab="forage">Forage / Pasture</span><span>?</span></div>
        <div class="stat-value-row">
          <span class="stat-value">${snap.forage}</span>
          <span class="stat-sub">/ 100</span>
        </div>
        <div class="stat-bar"><div class="stat-bar-fill fill-forage" style="width:${snap.forage}%"></div></div>
      </div>

      <div class="stat-pill ${readyClass}" data-vocab="readiness" tabindex="0">
        <div class="stat-label"><span class="vocab-term" data-vocab="readiness">Cavalry Ready</span><span>?</span></div>
        <div class="stat-value-row">
          <span class="stat-value">${snap.readiness}</span>
          <span class="stat-sub">/ 100</span>
        </div>
        <div class="stat-bar"><div class="stat-bar-fill fill-readiness" style="width:${snap.readiness}%"></div></div>
      </div>

      <div class="stat-pill ${neutClass}" data-vocab="neutrality" tabindex="0">
        <div class="stat-label"><span class="vocab-term" data-vocab="neutrality">Neutrality</span><span>?</span></div>
        <div class="stat-value-row">
          <span class="stat-value">${snap.neutrality}</span>
          <span class="stat-sub">${neutralityStatus}</span>
        </div>
        <div class="stat-bar"><div class="stat-bar-fill fill-neutrality" style="width:${snap.neutrality}%"></div></div>
      </div>

      <div class="stat-pill ${mongolClass}" data-vocab="vanguard" tabindex="0">
        <div class="stat-label"><span class="vocab-term" data-vocab="vanguard">Mongol ETA</span><span>?</span></div>
        <div class="stat-value-row">
          <span class="stat-value">${snap.mongolPhasesAway} ph</span>
          <span class="stat-sub">${snap.garrisonsRemaining} Garrisons</span>
        </div>
        <div class="stat-bar"><div class="stat-bar-fill fill-mongol" style="width:${Math.round((7 - snap.mongolPhasesAway) / 7 * 100)}%"></div></div>
      </div>
    `;
    }
    renderTimeline(snap) {
      const inspected = TIMELINE_PHASES[Math.min(snap.inspectedPhase, TIMELINE_PHASES.length) - 1];
      const logForPhase = snap.phaseLogs.filter((l) => l.phase === snap.inspectedPhase).map((l) => l.actionSummary).pop();
      const pipsHtml = TIMELINE_PHASES.map((p) => {
        const cls = [
          "phase-pip",
          p.phase < snap.phase ? "past" : "",
          p.phase === snap.phase ? "current" : "",
          p.phase === snap.inspectedPhase ? "selected" : "",
          p.phase === 7 ? "mongol-mark" : ""
        ].filter(Boolean).join(" ");
        return `
        <button class="${cls}" type="button" data-phase="${p.phase}" aria-label="Phase ${p.phase}: ${p.title}">
          <span>P${p.phase}</span>
          <span style="font-size:10px;opacity:0.85;">${p.dateLabel}</span>
        </button>
      `;
      }).join("");
      this.timelinePanel.innerHTML = `
      <div class="panel-header">
        <h2 class="panel-title">Campaign Timeline (1260)</h2>
        <span class="phase-badge">Phase ${Math.min(snap.phase, snap.maxPhases)} / ${snap.maxPhases}</span>
      </div>
      <div class="timeline-track">${pipsHtml}</div>
      <p class="timeline-note">
        <strong>${inspected.dateLabel} \u2014 ${inspected.title}:</strong>
        ${logForPhase ? logForPhase : inspected.summary}
      </p>
    `;
      this.timelinePanel.querySelectorAll("[data-phase]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.engine.inspectPhase(Number(btn.dataset.phase));
        });
      });
    }
    renderCommandPanel(snap) {
      const activeNode = ROUTE_NODES[snap.currentNodeIndex];
      const selectedNode = ROUTE_NODES[snap.selectedNodeIndex];
      const isViewingOtherNode = snap.selectedNodeIndex !== snap.currentNodeIndex;
      const atFinalNode = snap.currentNodeIndex === ROUTE_NODES.length - 1;
      const pastureTone = selectedNode.pastureCapacity >= 70 ? "good" : selectedNode.pastureCapacity >= 50 ? "warn" : "danger";
      const garrisoned = snap.garrisonedNodes.includes(selectedNode.id);
      const treatyChip = selectedNode.hasTreatyCheckpoint ? `<span class="meta-chip ${garrisoned ? "good" : "warn"}">${garrisoned ? "Garrison Guarded" : "Treaty Checkpoint"}</span>` : "";
      const actions = atFinalNode ? [
        {
          id: "ambush",
          title: "Launch Ain Jalut Ambush!",
          sub: "Spring Baibars\u2019 Feigned Retreat & Qutuz\u2019s main charge",
          cls: "ambush-btn"
        },
        {
          id: "rest",
          title: "Graze & Stage",
          sub: "+18 Forage, +18 Ready (if time allows)"
        },
        {
          id: "negotiate",
          title: "Coastal Envoys",
          sub: "+24 Neutrality, -6 Forage"
        }
      ] : [
        {
          id: "march",
          title: `Advance to ${ROUTE_NODES[snap.currentNodeIndex + 1].shortName}`,
          sub: "Steady pace (-Forage, -6 Ready)",
          cls: "primary"
        },
        {
          id: "rapid_march",
          title: "Force Rapid March",
          sub: "+1 Phase Lead (-22 Forage, -15 Ready)"
        },
        {
          id: "negotiate",
          title: "Negotiate Treaty",
          sub: "+24 Neutrality, -6 Forage"
        },
        {
          id: "trade",
          title: "Trade Concessions",
          sub: "+24 Forage, +10 Ready, +8 Neut"
        },
        {
          id: "garrison",
          title: "Station Garrison",
          sub: `Free action \u2022 Flank shield (${snap.garrisonsRemaining} left)`
        },
        {
          id: "rest",
          title: "Graze & Rest",
          sub: activeNode.pastureCapacity >= 65 ? "+Forage & +18 Ready" : "Warning: Arid desert drains Forage!"
        }
      ];
      const buttonsHtml = actions.map((act) => {
        const check = this.engine.canPerformAction(act.id);
        return `
          <button
            class="action-btn ${act.cls ?? ""}"
            type="button"
            data-action="${act.id}"
            ${check.allowed ? "" : "disabled"}
            title="${check.reason ?? act.sub}"
          >
            <span class="action-title">${act.title}</span>
            <span class="action-sub">${check.allowed ? act.sub : check.reason}</span>
          </button>
        `;
      }).join("");
      this.commandPanel.innerHTML = `
      <div class="panel-header">
        <h2 class="panel-title">${selectedNode.name}</h2>
        ${isViewingOtherNode ? `<button class="phase-badge" id="btn-focus-army" type="button" style="border:none;cursor:pointer;">Army at ${activeNode.shortName}</button>` : `<span class="phase-badge">Army Staging Here</span>`}
      </div>
      <div class="node-meta">
        <span class="meta-chip ${pastureTone}" data-vocab="forage">${selectedNode.pastureCapacity}% ${selectedNode.pastureLabel}</span>
        ${treatyChip}
        <span class="vocab-term" data-vocab="logistics">Logistics Tip</span>
      </div>
      <div class="action-grid">${buttonsHtml}</div>
    `;
      this.commandPanel.querySelectorAll("[data-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.hideVocabPopover();
          this.engine.performAction(btn.dataset.action);
        });
      });
      const focusBtn = this.commandPanel.querySelector("#btn-focus-army");
      focusBtn?.addEventListener("click", () => {
        this.engine.selectNode(snap.currentNodeIndex);
      });
    }
    renderEventBanner(snap) {
      if (!snap.lastEventBanner || snap.lastEventBanner === this.lastBannerText) return;
      this.lastBannerText = snap.lastEventBanner;
      this.eventBanner.textContent = snap.lastEventBanner;
      this.eventBanner.classList.remove("hidden");
      if (this.bannerTimer !== null) {
        window.clearTimeout(this.bannerTimer);
      }
      this.bannerTimer = window.setTimeout(() => {
        this.eventBanner.classList.add("hidden");
      }, 4500);
    }
    renderModals(snap) {
      if (snap.tutorialActive) {
        const step = TUTORIAL_STEPS[snap.tutorialStep];
        const isLast = snap.tutorialStep === TUTORIAL_STEPS.length - 1;
        this.wizardCard.innerHTML = `
        <p class="modal-eyebrow">${step.eyebrow}</p>
        <h2 class="modal-title">${step.title}</h2>
        <p class="modal-body">${step.body}</p>
        <div class="real-world-box">
          <strong>${step.realWorldTitle}</strong>
          ${step.realWorldBody}
        </div>
        <div class="btn-row">
          <button class="secondary-btn" id="btn-tut-skip" type="button">Skip Tutorial</button>
          <button class="cta-btn" id="btn-tut-next" type="button">${isLast ? "Start Planning" : "Next Step"}</button>
        </div>
      `;
        this.wizardModal.classList.remove("hidden");
        this.wizardCard.querySelector("#btn-tut-skip")?.addEventListener("click", () => {
          this.engine.skipTutorial();
        });
        this.wizardCard.querySelector("#btn-tut-next")?.addEventListener("click", () => {
          this.engine.advanceTutorial();
        });
      } else if (snap.activeWizardId && CONCEPT_WIZARDS[snap.activeWizardId]) {
        const wiz = CONCEPT_WIZARDS[snap.activeWizardId];
        this.wizardCard.innerHTML = `
        <p class="modal-eyebrow">${wiz.eyebrow}</p>
        <h2 class="modal-title">${wiz.title}</h2>
        <p class="modal-body">${wiz.body}</p>
        <div class="real-world-box">
          <strong>${wiz.realWorldTitle}</strong>
          ${wiz.realWorldBody}
        </div>
        <div class="btn-row">
          <button class="cta-btn" id="btn-wiz-ok" type="button">Got It</button>
        </div>
      `;
        this.wizardModal.classList.remove("hidden");
        this.wizardCard.querySelector("#btn-wiz-ok")?.addEventListener("click", () => {
          this.engine.dismissWizard();
        });
      } else {
        this.wizardModal.classList.add("hidden");
      }
      if (snap.ambushModalOpen && snap.outcome === "none") {
        if (this.ambushModal.classList.contains("hidden")) {
          this.openAmbushChallenge(snap);
        }
      } else {
        this.ambushModal.classList.add("hidden");
        this.stopAmbushLoop();
      }
      if (snap.screen === "gameover" && snap.outcome !== "none") {
        const isWin = snap.outcome === "victory";
        const rwTakeaway = isWin ? "You balanced supply bottlenecks, stakeholder diplomacy, and backup risk mitigation\u2014giving your team a strong margin at the decisive moment." : "Real-world projects face the exact same pressures: scarce bottlenecks, unaddressed stakeholder risks, and tight deadlines. Adjust your staging plan and try again!";
        this.debriefCard.innerHTML = `
        <p class="modal-eyebrow">${isWin ? "Campaign Accomplished \u2022 Sept 3, 1260" : "Campaign Halted \u2022 1260"}</p>
        <h2 class="modal-title">${snap.outcomeTitle}</h2>
        <p class="modal-body">${snap.outcomeReason}</p>
        <div class="debrief-grid">
          <div class="debrief-stat">
            <span>Campaign Score</span>
            <strong>${snap.score}</strong>
          </div>
          <div class="debrief-stat">
            <span>Logistics Grade</span>
            <strong>${snap.outcomeGrade}</strong>
          </div>
          <div class="debrief-stat">
            <span>Readiness / Forage</span>
            <strong>${snap.readiness} / ${snap.forage}</strong>
          </div>
        </div>
        <div class="real-world-box">
          <strong>Real-World Planning Takeaway</strong>
          ${rwTakeaway}
        </div>
        <div class="btn-row" style="justify-content:center;">
          <button class="cta-btn" id="btn-play-again" type="button">Play Again</button>
        </div>
      `;
        this.debriefModal.classList.remove("hidden");
        this.debriefCard.querySelector("#btn-play-again")?.addEventListener("click", () => {
          this.engine.startNewCampaign(false);
        });
      } else {
        this.debriefModal.classList.add("hidden");
      }
    }
    openAmbushChallenge(snap) {
      const readinessFactor = snap.readiness / 100;
      const flankBonus = snap.neutrality >= 45 || snap.garrisonedNodes.length >= 1 ? 0.08 : 0;
      const zoneWidth = Math.max(0.22, Math.min(0.54, 0.22 + readinessFactor * 0.24 + flankBonus));
      this.ambushZoneStart = 0.5 - zoneWidth / 2;
      this.ambushZoneEnd = 0.5 + zoneWidth / 2;
      this.ambushPos = 0.08;
      this.ambushDir = 1;
      this.ambushCard.innerHTML = `
      <p class="modal-eyebrow">Ain Jalut Valley \u2022 Final Tactical Timing</p>
      <h2 class="modal-title">Spring Baibars\u2019 Feigned Retreat!</h2>
      <p class="modal-body">
        Baibars\u2019 <span class="vocab-term" data-vocab="vanguard">vanguard</span> is drawing the Mongol horsemen into the narrow valley.
        Tap <strong>Spring Ambush!</strong> (or press Space) when the marker enters the emerald-gold valley zone!
      </p>
      <div class="ambush-meter-wrap">
        <div class="ambush-track">
          <div class="ambush-zone" style="left:${(this.ambushZoneStart * 100).toFixed(1)}%;width:${(zoneWidth * 100).toFixed(1)}%;"></div>
          <div class="ambush-sweet" style="left:45%;width:10%;"></div>
          <div class="ambush-cursor" id="ambush-cursor" style="left:8%;"></div>
        </div>
        <div class="ambush-legend">
          <span>Too Early</span>
          <span>Qutuz\u2019s Ambush Window (${Math.round(zoneWidth * 100)}% width)</span>
          <span>Too Late</span>
        </div>
      </div>
      <div class="real-world-box">
        <strong>Why Your Staging Matters</strong>
        Your Cavalry Readiness (${snap.readiness}) and Coastal Security (${snap.neutrality}) widened your ambush window to ${Math.round(zoneWidth * 100)}%!
      </div>
      <div class="btn-row" style="justify-content:center;">
        <button class="cta-btn" id="btn-spring-ambush" type="button">Spring Ambush!</button>
      </div>
    `;
      this.ambushModal.classList.remove("hidden");
      this.ambushCard.querySelector("#btn-spring-ambush")?.addEventListener("click", () => {
        this.triggerAmbushStrike();
      });
      this.ambushLastTime = performance.now();
      const tick = (now) => {
        const dt = Math.min((now - this.ambushLastTime) / 1e3, 0.05);
        this.ambushLastTime = now;
        this.ambushPos += this.ambushDir * dt * 0.72;
        if (this.ambushPos >= 0.96) {
          this.ambushPos = 0.96;
          this.ambushDir = -1;
        } else if (this.ambushPos <= 0.04) {
          this.ambushPos = 0.04;
          this.ambushDir = 1;
        }
        const cursor = document.getElementById("ambush-cursor");
        if (cursor) {
          cursor.style.left = `${(this.ambushPos * 100).toFixed(1)}%`;
        }
        this.ambushRafId = requestAnimationFrame(tick);
      };
      this.ambushRafId = requestAnimationFrame(tick);
    }
    triggerAmbushStrike() {
      this.stopAmbushLoop();
      const halfWidth = (this.ambushZoneEnd - this.ambushZoneStart) / 2;
      const dist = Math.abs(this.ambushPos - 0.5);
      let accuracy;
      if (dist <= halfWidth) {
        accuracy = 1 - dist / Math.max(0.01, halfWidth) * 0.5;
      } else {
        accuracy = Math.max(0, 0.25 - (dist - halfWidth));
      }
      this.engine.resolveAmbush(accuracy);
    }
    stopAmbushLoop() {
      if (this.ambushRafId !== null) {
        cancelAnimationFrame(this.ambushRafId);
        this.ambushRafId = null;
      }
    }
    openGlossary() {
      const itemsHtml = Object.values(VOCAB_GLOSSARY).map(
        (entry) => `
        <div class="glossary-item">
          <h4>${entry.term}</h4>
          <p>${entry.plainDefinition}</p>
          <p class="rw">${entry.realWorldLink}</p>
        </div>
      `
      ).join("");
      this.glossaryCard.innerHTML = `
      <p class="modal-eyebrow">K\u201312 Campaign Vocabulary</p>
      <h2 class="modal-title">Historical &amp; Strategy Glossary</h2>
      <p class="modal-body">Plain-language definitions connecting the 1260 Mamluk campaign to everyday planning skills.</p>
      <div class="glossary-list">${itemsHtml}</div>
      <div class="btn-row">
        <button class="cta-btn" id="btn-close-glossary" type="button">Close Glossary</button>
      </div>
    `;
      this.glossaryModal.classList.remove("hidden");
      this.syncHudVisibility(this.engine.getSnapshot());
      this.glossaryCard.querySelector("#btn-close-glossary")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.closeGlossary();
      });
    }
    closeGlossary() {
      this.glossaryModal.classList.add("hidden");
      this.syncHudVisibility(this.engine.getSnapshot());
    }
    showVocabPopover(vocabId, anchor) {
      const entry = VOCAB_GLOSSARY[vocabId];
      if (!entry) return;
      this.audio.playSfx("click");
      this.vocabPopover.innerHTML = `
      <div class="vocab-pop-title">
        <span>${entry.term}</span>
        <button class="vocab-pop-close" type="button" aria-label="Close definition">&times;</button>
      </div>
      <p class="vocab-pop-def">${entry.plainDefinition}</p>
      <p class="vocab-pop-rw">${entry.realWorldLink}</p>
    `;
      this.vocabPopover.classList.remove("hidden");
      this.vocabPopover.querySelector(".vocab-pop-close")?.addEventListener("click", () => this.hideVocabPopover());
      const rect = anchor.getBoundingClientRect();
      const popW = Math.min(320, window.innerWidth * 0.88);
      const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
      const top = rect.bottom + 150 < window.innerHeight ? rect.bottom + 8 : Math.max(12, rect.top - 160);
      this.vocabPopover.style.left = `${Math.round(left)}px`;
      this.vocabPopover.style.top = `${Math.round(top)}px`;
    }
    hideVocabPopover() {
      this.vocabPopover.classList.add("hidden");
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
    const audio = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.72,
      muteStorageKey: "ain_jalut_muted"
    });
    void audio.load({
      bgm: "assets/audio/levant_campaign_bgm.mp3",
      click: "assets/audio/sfx_click.wav",
      march: "assets/audio/sfx_march.wav",
      rapid: "assets/audio/sfx_rapid.wav",
      treaty: "assets/audio/sfx_treaty.wav",
      garrison: "assets/audio/sfx_garrison.wav",
      alert: "assets/audio/sfx_alert.wav",
      victory: "assets/audio/sfx_victory.wav",
      defeat: "assets/audio/sfx_defeat.wav"
    });
    const engine = new CampaignEngine();
    engine.on("sfx", (key) => {
      audio.playSfx(key, { volume: 0.85 });
    });
    const hud = new HudController(engine, audio);
    const mapScene = new MapScene();
    mapScene.bindEngine(engine, () => {
      hud.setMapReady();
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#2a1f16",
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
    const syncWindowGame = () => {
      const snap = engine.getSnapshot();
      const pos = mapScene.getArmyWorldPosition();
      if (!window.game) return;
      window.game.state.screen = snap.screen;
      window.game.state.score = snap.score;
      window.game.state.lives = snap.garrisonsRemaining;
      window.game.state.phase = snap.phase;
      window.game.state.node = ROUTE_NODES[snap.currentNodeIndex].id;
      window.game.state.forage = snap.forage;
      window.game.state.readiness = snap.readiness;
      window.game.state.neutrality = snap.neutrality;
      window.game.state.mongolPhasesAway = snap.mongolPhasesAway;
      window.game.state.player = {
        x: pos.x,
        y: pos.y,
        nodeIndex: snap.currentNodeIndex
      };
    };
    window.game = {
      state: {
        screen: "title",
        score: 0,
        lives: 2,
        phase: 1,
        node: "cairo",
        forage: 84,
        readiness: 86,
        neutrality: 48,
        mongolPhasesAway: 7,
        player: { x: 0, y: 0, nodeIndex: 0 }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          mapScene.stepSimulation(dt);
        }
        syncWindowGame();
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      startCampaign() {
        engine.startNewCampaign(false);
      },
      restartCampaign() {
        engine.startNewCampaign(false);
      },
      performAction(action) {
        return engine.performAction(action);
      },
      resolveAmbush(accuracy) {
        engine.resolveAmbush(accuracy);
      }
    };
    engine.on("stateChanged", syncWindowGame);
    syncWindowGame();
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLW1PeUh5dC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZGF0YS9jYW1wYWlnbkRhdGEudHMiLCAiLi4vc3JjL2dhbWUvQ2FtcGFpZ25TdGF0ZS50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBjcmVhdGVBdWRpbyB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuaW1wb3J0IHsgQ2FtcGFpZ25FbmdpbmUgfSBmcm9tICcuL2dhbWUvQ2FtcGFpZ25TdGF0ZSc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgUk9VVEVfTk9ERVMgfSBmcm9tICcuL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7IEFjdGlvbklkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgYnVuZGxlZCBTcGVjdHJhbCBvZmZsaW5lIGZvbnRzIGJlZm9yZSBjYW52YXMgbGFiZWxzIGRyYXdcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCBncmFjZWZ1bGx5IGlmIGZvbnQgbG9hZGluZyBwcm9taXNlIHJlamVjdHNcbiAgICB9XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICBiZ21Wb2x1bWU6IDAuNDIsXG4gICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgIG11dGVTdG9yYWdlS2V5OiAnYWluX2phbHV0X211dGVkJyxcbiAgfSk7XG5cbiAgLy8gUHJlbG9hZCBCR00gKyBsYXllcmVkIFdBViBTRlggYXN5bmNocm9ub3VzbHlcbiAgdm9pZCBhdWRpby5sb2FkKHtcbiAgICBiZ206ICdhc3NldHMvYXVkaW8vbGV2YW50X2NhbXBhaWduX2JnbS5tcDMnLFxuICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICAgIG1hcmNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9tYXJjaC53YXYnLFxuICAgIHJhcGlkOiAnYXNzZXRzL2F1ZGlvL3NmeF9yYXBpZC53YXYnLFxuICAgIHRyZWF0eTogJ2Fzc2V0cy9hdWRpby9zZnhfdHJlYXR5LndhdicsXG4gICAgZ2Fycmlzb246ICdhc3NldHMvYXVkaW8vc2Z4X2dhcnJpc29uLndhdicsXG4gICAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2FsZXJ0LndhdicsXG4gICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxuICAgIGRlZmVhdDogJ2Fzc2V0cy9hdWRpby9zZnhfZGVmZWF0LndhdicsXG4gIH0pO1xuXG4gIGNvbnN0IGVuZ2luZSA9IG5ldyBDYW1wYWlnbkVuZ2luZSgpO1xuICBlbmdpbmUub24oJ3NmeCcsIChrZXkpID0+IHtcbiAgICBhdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWU6IDAuODUgfSk7XG4gIH0pO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKGVuZ2luZSwgYXVkaW8pO1xuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLmJpbmRFbmdpbmUoZW5naW5lLCAoKSA9PiB7XG4gICAgaHVkLnNldE1hcFJlYWR5KCk7XG4gIH0pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMmExZjE2JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW21hcFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gV2ViR0wgY29udGV4dCBsb3NzIHJlc2lsaWVuY2VcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGRlYnVnZ2luZ1xuICBjb25zdCBzeW5jV2luZG93R2FtZSA9ICgpID0+IHtcbiAgICBjb25zdCBzbmFwID0gZW5naW5lLmdldFNuYXBzaG90KCk7XG4gICAgY29uc3QgcG9zID0gbWFwU2NlbmUuZ2V0QXJteVdvcmxkUG9zaXRpb24oKTtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NyZWVuID0gc25hcC5zY3JlZW47XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NvcmUgPSBzbmFwLnNjb3JlO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmxpdmVzID0gc25hcC5nYXJyaXNvbnNSZW1haW5pbmc7XG4gICAgd2luZG93LmdhbWUuc3RhdGUucGhhc2UgPSBzbmFwLnBoYXNlO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLm5vZGUgPSBST1VURV9OT0RFU1tzbmFwLmN1cnJlbnROb2RlSW5kZXhdLmlkO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmZvcmFnZSA9IHNuYXAuZm9yYWdlO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnJlYWRpbmVzcyA9IHNuYXAucmVhZGluZXNzO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLm5ldXRyYWxpdHkgPSBzbmFwLm5ldXRyYWxpdHk7XG4gICAgd2luZG93LmdhbWUuc3RhdGUubW9uZ29sUGhhc2VzQXdheSA9IHNuYXAubW9uZ29sUGhhc2VzQXdheTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5wbGF5ZXIgPSB7XG4gICAgICB4OiBwb3MueCxcbiAgICAgIHk6IHBvcy55LFxuICAgICAgbm9kZUluZGV4OiBzbmFwLmN1cnJlbnROb2RlSW5kZXgsXG4gICAgfTtcbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBzdGF0ZToge1xuICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBsaXZlczogMixcbiAgICAgIHBoYXNlOiAxLFxuICAgICAgbm9kZTogJ2NhaXJvJyxcbiAgICAgIGZvcmFnZTogODQsXG4gICAgICByZWFkaW5lc3M6IDg2LFxuICAgICAgbmV1dHJhbGl0eTogNDgsXG4gICAgICBtb25nb2xQaGFzZXNBd2F5OiA3LFxuICAgICAgcGxheWVyOiB7IHg6IDAsIHk6IDAsIG5vZGVJbmRleDogMCB9LFxuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgbWFwU2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgICAgc3luY1dpbmRvd0dhbWUoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgZ2FtZS5zY2VuZS5wYXVzZSgnTWFwU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIGdhbWUuc2NlbmUucmVzdW1lKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRDYW1wYWlnbigpIHtcbiAgICAgIGVuZ2luZS5zdGFydE5ld0NhbXBhaWduKGZhbHNlKTtcbiAgICB9LFxuICAgIHJlc3RhcnRDYW1wYWlnbigpIHtcbiAgICAgIGVuZ2luZS5zdGFydE5ld0NhbXBhaWduKGZhbHNlKTtcbiAgICB9LFxuICAgIHBlcmZvcm1BY3Rpb24oYWN0aW9uOiBBY3Rpb25JZCkge1xuICAgICAgcmV0dXJuIGVuZ2luZS5wZXJmb3JtQWN0aW9uKGFjdGlvbik7XG4gICAgfSxcbiAgICByZXNvbHZlQW1idXNoKGFjY3VyYWN5OiBudW1iZXIpIHtcbiAgICAgIGVuZ2luZS5yZXNvbHZlQW1idXNoKGFjY3VyYWN5KTtcbiAgICB9LFxuICB9O1xuXG4gIGVuZ2luZS5vbignc3RhdGVDaGFuZ2VkJywgc3luY1dpbmRvd0dhbWUpO1xuICBzeW5jV2luZG93R2FtZSgpO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQge1xuICBDb25jZXB0V2l6YXJkLFxuICBSb3V0ZU5vZGUsXG4gIFRpbWVsaW5lUGhhc2VJbmZvLFxuICBUdXRvcmlhbFN0ZXAsXG4gIFZvY2FiRW50cnksXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFJPVVRFX05PREVTOiBSb3V0ZU5vZGVbXSA9IFtcbiAge1xuICAgIGlkOiAnY2Fpcm8nLFxuICAgIGluZGV4OiAwLFxuICAgIG5hbWU6ICdDYWlybyAoU2FsaWhpeXlhIENhbXApJyxcbiAgICBzaG9ydE5hbWU6ICdDYWlybycsXG4gICAgcmVnaW9uTGFiZWw6ICdOaWxlIERlbHRhIE11c3RlcicsXG4gICAgdTogMC4xNjUsXG4gICAgdjogMC43MixcbiAgICBwYXN0dXJlQ2FwYWNpdHk6IDk1LFxuICAgIHBhc3R1cmVMYWJlbDogJ1JpY2ggTmlsZSBQYXN0dXJlcycsXG4gICAgaGFzVHJlYXR5Q2hlY2twb2ludDogZmFsc2UsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnU3VsdGFuIFF1dHV6IGFuZCBjb21tYW5kZXIgQmFpYmFycyBtdXN0ZXIgTWFtbHVrIGhlYXZ5IGNhdmFscnkgYW5kIHN1cHBseSB0cmFpbnMgYWxvbmcgdGhlIE5pbGUgRGVsdGEgZWRnZS4nLFxuICAgIHJlYWxXb3JsZENvbmNlcHQ6XG4gICAgICAnUHJlLXN0YWdpbmc6IEdhdGhlciBzdXBwbGllcyBhbmQgdmVyaWZ5IHRlYW0gcmVhZGluZXNzIGJlZm9yZSBlbnRlcmluZyBhIHJlc291cmNlLXNjYXJjZSBzdHJldGNoLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NpbmFpJyxcbiAgICBpbmRleDogMSxcbiAgICBuYW1lOiAnU2luYWkgQ3Jvc3NpbmcnLFxuICAgIHNob3J0TmFtZTogJ1NpbmFpJyxcbiAgICByZWdpb25MYWJlbDogJ0FyaWQgRGVzZXJ0IENvcnJpZG9yJyxcbiAgICB1OiAwLjQwNSxcbiAgICB2OiAwLjYxNSxcbiAgICBwYXN0dXJlQ2FwYWNpdHk6IDM1LFxuICAgIHBhc3R1cmVMYWJlbDogJ1NjYXJjZSBEZXNlcnQgV2VsbHMnLFxuICAgIGhhc1RyZWF0eUNoZWNrcG9pbnQ6IGZhbHNlLFxuICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgJ1NwYXJzZSB3ZWxscyBhbmQgdGhpbiBzY3J1YiBncmFzcyBtYWtlIFNpbmFpIGEgc2V2ZXJlIGJvdHRsZW5lY2sgZm9yIHRob3VzYW5kcyBvZiB3YXJob3JzZXMuIERvIG5vdCBsaW5nZXIhJyxcbiAgICByZWFsV29ybGRDb25jZXB0OlxuICAgICAgJ1N1cHBseS1DaGFpbiBCb3R0bGVuZWNrOiBNb3ZpbmcgcXVpY2tseSB0aHJvdWdoIGxvdy1jYXBhY2l0eSB6b25lcyBwcmV2ZW50cyBjb3N0bHkgcmVzb3VyY2UgZHJhaW4uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ2F6YScsXG4gICAgaW5kZXg6IDIsXG4gICAgbmFtZTogJ0dhemEgT3V0cG9zdCcsXG4gICAgc2hvcnROYW1lOiAnR2F6YScsXG4gICAgcmVnaW9uTGFiZWw6ICdMZXZhbnRpbmUgR2F0ZXdheScsXG4gICAgdTogMC42MTUsXG4gICAgdjogMC41MTUsXG4gICAgcGFzdHVyZUNhcGFjaXR5OiA2OCxcbiAgICBwYXN0dXJlTGFiZWw6ICdDb2FzdGFsIFNjcnViICYgV2VsbHMnLFxuICAgIGhhc1RyZWF0eUNoZWNrcG9pbnQ6IHRydWUsXG4gICAgY3J1c2FkZXJFbmNsYXZlTmFtZTogJ1NvdXRoZXJuIENvYXN0YWwgV2F0Y2gnLFxuICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgJ0JhaWJhcnMgZHJpdmVzIG9mZiBNb25nb2wgZm9yd2FyZCBzY291dHMgYXQgR2F6YS4gTmVhcmJ5IENydXNhZGVyIGNvYXN0YWwgZ2Fycmlzb25zIHdhdGNoIG5lcnZvdXNseS4nLFxuICAgIHJlYWxXb3JsZENvbmNlcHQ6XG4gICAgICAnRWFybHkgU3Rha2Vob2xkZXIgQWxpZ25tZW50OiBDb21tdW5pY2F0ZSBlYXJseSB3aXRoIG5ldXRyYWwgbmVpZ2hib3JzIHRvIHByZXZlbnQgbWlzdW5kZXJzdGFuZGluZ3MuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29hc3QnLFxuICAgIGluZGV4OiAzLFxuICAgIG5hbWU6ICdDb2FzdGFsIENvcnJpZG9yIChBY3JlKScsXG4gICAgc2hvcnROYW1lOiAnQWNyZSBDb2FzdCcsXG4gICAgcmVnaW9uTGFiZWw6ICdDcnVzYWRlciBFbmNsYXZlIEJvcmRlcicsXG4gICAgdTogMC42NDgsXG4gICAgdjogMC4zNjUsXG4gICAgcGFzdHVyZUNhcGFjaXR5OiA4MixcbiAgICBwYXN0dXJlTGFiZWw6ICdGZXJ0aWxlIENvYXN0YWwgUGxhaW5zJyxcbiAgICBoYXNUcmVhdHlDaGVja3BvaW50OiB0cnVlLFxuICAgIGNydXNhZGVyRW5jbGF2ZU5hbWU6ICdLaW5nZG9tIG9mIEFjcmUnLFxuICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgJ0NydXNhZGVyIGxlYWRlcnMgaW4gQWNyZSBncmFudCBzYWZlIHBhc3NhZ2UgYW5kIHNlbGwgcHJvdmlzaW9uc1x1MjAxNGlmIE1hbWx1ayB0cmVhdGllcyBhbmQgcmVzZXJ2ZSBndWFyZHMga2VlcCB0cnVzdCBoaWdoLicsXG4gICAgcmVhbFdvcmxkQ29uY2VwdDpcbiAgICAgICdSaXNrIE1pdGlnYXRpb24gJiBUcmFkZS1PZmZzOiBDb21iaW5lIGRpcGxvbWF0aWMgYWdyZWVtZW50cyB3aXRoIGJhY2t1cCBzYWZlZ3VhcmRzIHRvIGtlZXAgcm91dGVzIG9wZW4uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYWluX2phbHV0JyxcbiAgICBpbmRleDogNCxcbiAgICBuYW1lOiAnQWluIEphbHV0IFZhbGxleScsXG4gICAgc2hvcnROYW1lOiAnQWluIEphbHV0JyxcbiAgICByZWdpb25MYWJlbDogJ1NwcmluZyBvZiBHb2xpYXRoIEFtYnVzaCcsXG4gICAgdTogMC43NDIsXG4gICAgdjogMC4yNTUsXG4gICAgcGFzdHVyZUNhcGFjaXR5OiA5MixcbiAgICBwYXN0dXJlTGFiZWw6ICdMdXNoIFNwcmluZyBNZWFkb3dzJyxcbiAgICBoYXNUcmVhdHlDaGVja3BvaW50OiBmYWxzZSxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdXZWxsLXdhdGVyZWQgaGlsbHMgc3Vycm91bmQgYSBuYXJyb3cgdmFsbGV5XHUyMDE0cGVyZmVjdCBmb3IgQmFpYmFyc1x1MjAxOSBmZWlnbmVkIHJldHJlYXQgYW5kIFF1dHV6XHUyMDE5cyBoaWRkZW4gY291bnRlci1hbWJ1c2guJyxcbiAgICByZWFsV29ybGRDb25jZXB0OlxuICAgICAgJ1Byb2plY3QgVGltaW5nICYgRXhlY3V0aW9uOiBTdHJvbmcgcHJlcGFyYXRpb24gY3JlYXRlcyBhIHdpZGVyIG1hcmdpbiBmb3Igc3VjY2VzcyBhdCB0aGUgZGVjaXNpdmUgbW9tZW50LicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgTU9OR09MX0FQUFJPQUNIX1BPSU5UUyA9IFtcbiAgeyB1OiAwLjg4NSwgdjogMC4yMjUsIGxhYmVsOiAnRGFtYXNjdXMgQmFzZScgfSxcbiAgeyB1OiAwLjg1NSwgdjogMC4yMzIsIGxhYmVsOiAnR29sYW4gUGxhdGVhdScgfSxcbiAgeyB1OiAwLjgyMiwgdjogMC4yMzgsIGxhYmVsOiAnSm9yZGFuIENyb3NzaW5nJyB9LFxuICB7IHU6IDAuNzkyLCB2OiAwLjI0NiwgbGFiZWw6ICdCZWlzYW4gVmFsbGV5JyB9LFxuICB7IHU6IDAuNzY4LCB2OiAwLjI1MiwgbGFiZWw6ICdBaW4gSmFsdXQgUmltJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENSVVNBREVSX0VOQ0xBVkVfUE9TID0geyB1OiAwLjU5NSwgdjogMC4yNzUgfTtcblxuZXhwb3J0IGNvbnN0IFRJTUVMSU5FX1BIQVNFUzogVGltZWxpbmVQaGFzZUluZm9bXSA9IFtcbiAge1xuICAgIHBoYXNlOiAxLFxuICAgIGRhdGVMYWJlbDogJ0xhdGUgSnVsJyxcbiAgICB0aXRsZTogJ0NhaXJvIE11c3RlcicsXG4gICAgc3VtbWFyeTogJ1F1dHV6IGFuZCBCYWliYXJzIGluc3BlY3QgaG9yc2UgaGVyZHMgYW5kIHdhdGVyIHNraW5zIGJlZm9yZSBjcm9zc2luZyBTaW5haS4nLFxuICB9LFxuICB7XG4gICAgcGhhc2U6IDIsXG4gICAgZGF0ZUxhYmVsOiAnRWFybHkgQXVnJyxcbiAgICB0aXRsZTogJ1NpbmFpIFB1c2gnLFxuICAgIHN1bW1hcnk6ICdDcm9zcyB0aGUgYXJpZCBTaW5haSB3ZWxscyBzd2lmdGx5IGJlZm9yZSBob3JzZSBwYXN0dXJlIHJlc2VydmVzIHJ1biBkcnkuJyxcbiAgfSxcbiAge1xuICAgIHBoYXNlOiAzLFxuICAgIGRhdGVMYWJlbDogJ01pZCBBdWcnLFxuICAgIHRpdGxlOiAnR2F6YSBTY291dHMnLFxuICAgIHN1bW1hcnk6ICdCYWliYXJzXHUyMDE5IHZhbmd1YXJkIGNsYXNoZXMgd2l0aCBNb25nb2wgc2NvdXRzIG5lYXIgR2F6YTsgY29hc3RhbCBkaXBsb21hY3kgYmVnaW5zLicsXG4gIH0sXG4gIHtcbiAgICBwaGFzZTogNCxcbiAgICBkYXRlTGFiZWw6ICdMYXRlIEF1ZycsXG4gICAgdGl0bGU6ICdBY3JlIEVudm95cycsXG4gICAgc3VtbWFyeTogJ05lZ290aWF0ZSBzYWZlIHBhc3NhZ2UgYW5kIHRyYWRlIGNvbmNlc3Npb25zIHdpdGggQ3J1c2FkZXIgbGVhZGVycyBhdCBBY3JlLicsXG4gIH0sXG4gIHtcbiAgICBwaGFzZTogNSxcbiAgICBkYXRlTGFiZWw6ICdBdWcgMjgnLFxuICAgIHRpdGxlOiAnQ29hc3RhbCBGbGFuaycsXG4gICAgc3VtbWFyeTogJ1N0YXRpb24gcmVzZXJ2ZSBnYXJyaXNvbnMgdG8gZGV0ZXIgc3VkZGVuIGNvYXN0YWwgcmFpZHMgd2hpbGUgbW92aW5nIG5vcnRoLicsXG4gIH0sXG4gIHtcbiAgICBwaGFzZTogNixcbiAgICBkYXRlTGFiZWw6ICdTZXAgMScsXG4gICAgdGl0bGU6ICdHYWxpbGVlIFN0YWdpbmcnLFxuICAgIHN1bW1hcnk6ICdSZWFjaCBBaW4gSmFsdXQgbWVhZG93cyBlYXJseSB0byByZXN0IGhvcnNlcyBhbmQgaGlkZSBRdXR1elx1MjAxOXMgbWFpbiBhcm15IGluIHRoZSBoaWxscy4nLFxuICB9LFxuICB7XG4gICAgcGhhc2U6IDcsXG4gICAgZGF0ZUxhYmVsOiAnU2VwIDMnLFxuICAgIHRpdGxlOiAnQWluIEphbHV0IERhd24nLFxuICAgIHN1bW1hcnk6ICdLaXRidXFhXHUyMDE5cyBNb25nb2wgdmFuZ3VhcmQgYXBwcm9hY2hlcyB0aGUgdmFsbGV5LiBTcHJpbmcgQmFpYmFyc1x1MjAxOSBmZWlnbmVkIHJldHJlYXQhJyxcbiAgfSxcbiAge1xuICAgIHBoYXNlOiA4LFxuICAgIGRhdGVMYWJlbDogJ1NlcCA0JyxcbiAgICB0aXRsZTogJ0ZpbmFsIFdpbmRvdycsXG4gICAgc3VtbWFyeTogJ0xhc3QgY2hhbmNlIHRvIGVuZ2FnZSBhdCBBaW4gSmFsdXQgYmVmb3JlIE1vbmdvbCBmb3JjZXMgY29udHJvbCB0aGUgaGlnaCBncm91bmQuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBWT0NBQl9HTE9TU0FSWTogUmVjb3JkPHN0cmluZywgVm9jYWJFbnRyeT4gPSB7XG4gIGxvZ2lzdGljczoge1xuICAgIGlkOiAnbG9naXN0aWNzJyxcbiAgICB0ZXJtOiAnTG9naXN0aWNzJyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnVGhlIGNhcmVmdWwgcGxhbm5pbmcgb2YgaG93IHBlb3BsZSwgYW5pbWFscywgZm9vZCwgYW5kIHN1cHBsaWVzIG1vdmUgZnJvbSBvbmUgcGxhY2UgdG8gYW5vdGhlciBvbiB0aW1lLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdSZWFsLVdvcmxkIExpbms6IERlbGl2ZXJ5IG5ldHdvcmtzLCBzY2hvb2wgZmllbGQgdHJpcHMsIGFuZCBlbWVyZ2VuY3kgcmVsaWVmIGFsbCByZWx5IG9uIGxvZ2lzdGljcyB0byBhdm9pZCBydW5uaW5nIG91dCBvZiBlc3NlbnRpYWxzLicsXG4gIH0sXG4gIGZvcmFnZToge1xuICAgIGlkOiAnZm9yYWdlJyxcbiAgICB0ZXJtOiAnRm9yYWdlIC8gUGFzdHVyZScsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0dyYXNzLCBncmFpbiwgYW5kIHdhdGVyIHRoYXQgaG9yc2VzIGVhdCBhbG9uZyBhIGpvdXJuZXkuIFRob3VzYW5kcyBvZiBjYXZhbHJ5IGhvcnNlcyBxdWlja2x5IGVhdCBhbGwgdGhlIGdyYXNzIGluIGEgZHJ5IGRlc2VydCBhcmVhLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdSZWFsLVdvcmxkIExpbms6IExpa2UgY2hhcmdpbmcgc3RhdGlvbnMgb24gYSByb2FkIHRyaXAgb3IgYmF0dGVyeSBsaW1pdHNcdTIwMTRpZiB5b3Ugc3RvcCB0b28gbG9uZyB3aGVyZSByZXNvdXJjZXMgYXJlIGxvdywgeW91IGZhbGwgYmVoaW5kLicsXG4gIH0sXG4gIHJlYWRpbmVzczoge1xuICAgIGlkOiAncmVhZGluZXNzJyxcbiAgICB0ZXJtOiAnQ2F2YWxyeSBSZWFkaW5lc3MnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdIb3cgcmVzdGVkLCBmZWQsIGFuZCBvcmdhbml6ZWQgdGhlIG1vdW50ZWQgc29sZGllcnMgYW5kIHRoZWlyIGhvcnNlcyBhcmUgZm9yIGJhdHRsZSBvciBtYXJjaGluZy4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnUmVhbC1Xb3JsZCBMaW5rOiBKdXN0IGxpa2UgcGFjaW5nIHlvdXJzZWxmIGJlZm9yZSBhIGJpZyBnYW1lIG9yIGV4YW1cdTIwMTRydXNoaW5nIHdpdGhvdXQgcmVzdCBsb3dlcnMgcGVyZm9ybWFuY2Ugd2hlbiBpdCBjb3VudHMuJyxcbiAgfSxcbiAgbmV1dHJhbGl0eToge1xuICAgIGlkOiAnbmV1dHJhbGl0eScsXG4gICAgdGVybTogJ05ldXRyYWxpdHkgVHJlYXR5JyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBmb3JtYWwgYWdyZWVtZW50IHdoZXJlIGEgbmVpZ2hib3JpbmcgZ3JvdXAgcHJvbWlzZXMgbm90IHRvIGF0dGFjayB5b3VcdTIwMTRhbmQgbWF5IGV2ZW4gbGV0IHlvdSBwYXNzIHBlYWNlZnVsbHlcdTIwMTRhcyBsb25nIGFzIGJvdGggc2lkZXMgcmVzcGVjdCB0aGUgcnVsZXMuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogU3Rha2Vob2xkZXIgYWdyZWVtZW50cyBpbiBidXNpbmVzcyBvciBjb21tdW5pdHkgcHJvamVjdHMga2VlcCBuZWlnaGJvcnMgY29vcGVyYXRpdmUgaW5zdGVhZCBvZiBibG9ja2luZyB5b3VyIHBhdGguJyxcbiAgfSxcbiAgdmFuZ3VhcmQ6IHtcbiAgICBpZDogJ3Zhbmd1YXJkJyxcbiAgICB0ZXJtOiAnVmFuZ3VhcmQnLFxuICAgIHBsYWluRGVmaW5pdGlvbjpcbiAgICAgICdUaGUgZmFzdCwgbGVhZGluZyBzY291dCBncm91cCByaWRpbmcgYWhlYWQgb2YgdGhlIG1haW4gYXJteSB0byBzcG90IGRhbmdlciwgY2xlYXIgcGF0aHMsIGFuZCB0ZXN0IHRoZSBlbmVteS4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnUmVhbC1Xb3JsZCBMaW5rOiBBbiBhZHZhbmNlIHRlYW0gdGhhdCBjaGVja3Mgd2VhdGhlciwgdHJhZmZpYywgb3IgdmVudWUgc2V0dXAgYmVmb3JlIHRoZSBtYWluIGdyb3VwIGFycml2ZXMuJyxcbiAgfSxcbiAgZ2Fycmlzb246IHtcbiAgICBpZDogJ2dhcnJpc29uJyxcbiAgICB0ZXJtOiAnUmVzZXJ2ZSBHYXJyaXNvbicsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0Egc21hbGwsIGRpc2NpcGxpbmVkIGJhY2t1cCBndWFyZCB1bml0IGxlZnQgYXQgYSBjaGVja3BvaW50IHRvIGtlZXAgcGVhY2UsIHByb3RlY3Qgc3VwcGx5IHJvYWRzLCBhbmQgZGV0ZXIgc3VycHJpc2UgYXR0YWNrcy4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnUmVhbC1Xb3JsZCBMaW5rOiBSaXNrIG1pdGlnYXRpb25cdTIwMTRrZWVwaW5nIGJhY2t1cCBzdGFmZiBvciBzYWZldHkgYnVmZmVycyBhdCBrZXkgY2hlY2twb2ludHMgcHJldmVudHMgb25lIHN1cnByaXNlIGZyb20gcnVpbmluZyB0aGUgd2hvbGUgcGxhbi4nLFxuICB9LFxuICBjb25jZXNzaW9uOiB7XG4gICAgaWQ6ICdjb25jZXNzaW9uJyxcbiAgICB0ZXJtOiAnVHJhZGUgQ29uY2Vzc2lvbicsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ0EgbXV0dWFsbHkgaGVscGZ1bCBkZWFsIHdoZXJlIGJvdGggc2lkZXMgdHJhZGUgZ29vZHMgb3IgYWNjZXNzXHUyMDE0aGVyZSwgTWFtbHVrIGVudm95cyBidXkgZ3JhaW4gYW5kIGhvcnNlIGZlZWQgZnJvbSBBY3JlXHUyMDE5cyBjb2FzdGFsIG1hcmtldHMuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogV2luLXdpbiBuZWdvdGlhdGlvblx1MjAxNGZpbmRpbmcgYSBkZWFsIHdoZXJlIGJvdGggcGFydG5lcnMgYmVuZWZpdCBpbnN0ZWFkIG9mIGZpZ2h0aW5nLicsXG4gIH0sXG4gIGZlaWduZWRfcmV0cmVhdDoge1xuICAgIGlkOiAnZmVpZ25lZF9yZXRyZWF0JyxcbiAgICB0ZXJtOiAnRmVpZ25lZCBSZXRyZWF0JyxcbiAgICBwbGFpbkRlZmluaXRpb246XG4gICAgICAnQSBjbGV2ZXIgdGFjdGljIHdoZXJlIHRoZSB2YW5ndWFyZCBwcmV0ZW5kcyB0byBwdWxsIGJhY2sgc28gdGhlIGNoYXNpbmcgb3Bwb25lbnQgcmlkZXMgc3RyYWlnaHQgaW50byBhIHBsYW5uZWQgdmFsbGV5IGFtYnVzaC4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnUmVhbC1Xb3JsZCBMaW5rOiBTdHJhdGVnaWMgdGltaW5nXHUyMDE0a25vd2luZyB3aGVuIHRvIGhvbGQgYmFjayBhbmQgd2hlbiB0byBjb21taXQgeW91ciBtYWluIGVmZm9ydC4nLFxuICB9LFxuICBzdGFnaW5nOiB7XG4gICAgaWQ6ICdzdGFnaW5nJyxcbiAgICB0ZXJtOiAnU3RhZ2luZycsXG4gICAgcGxhaW5EZWZpbml0aW9uOlxuICAgICAgJ09yZ2FuaXppbmcgc3VwcGxpZXMsIHVuaXRzLCBhbmQgcmVzdCBzdG9wcyBpbiBwbGFubmVkIHN0ZXBzIGFsb25nIGEgcm91dGUgYmVmb3JlIHJlYWNoaW5nIHRoZSBmaW5hbCBkZXN0aW5hdGlvbi4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnUmVhbC1Xb3JsZCBMaW5rOiBCcmVha2luZyBhIGJpZyBwcm9qZWN0IGludG8gbWlsZXN0b25lcyBzbyBlYWNoIHBoYXNlIHByZXBhcmVzIHlvdSBmb3IgdGhlIG5leHQuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TVEVQUzogVHV0b3JpYWxTdGVwW10gPSBbXG4gIHtcbiAgICBleWVicm93OiAnVHV0b3JpYWwgMSBvZiA0IFx1MjAyMiBNaXNzaW9uIEJyaWVmaW5nJyxcbiAgICB0aXRsZTogJ0Nvb3JkaW5hdGUgdGhlIDEyNjAgQWluIEphbHV0IENhbXBhaWduJyxcbiAgICBib2R5OiAnWW91IGFyZSB0aGUgTWFtbHVrIENhbXBhaWduIFBsYW5uZXIgZ3VpZGluZyBTdWx0YW4gUXV0dXogYW5kIHZhbmd1YXJkIGNvbW1hbmRlciBCYWliYXJzIGZyb20gQ2Fpcm8gdG8gQWluIEphbHV0IFZhbGxleS4gUmVhY2ggdGhlIHZhbGxleSBiZWZvcmUgdGhlIE1vbmdvbCB2YW5ndWFyZCBjbGFpbXMgdGhlIGhpZ2ggZ3JvdW5kXHUyMDE0d2l0aCByZXN0ZWQgaG9yc2VzIGFuZCBzYWZlIGNvYXN0YWwgZmxhbmtzLicsXG4gICAgcmVhbFdvcmxkVGl0bGU6ICdSZWFsLVdvcmxkIFNraWxsOiBQcm9qZWN0IFN0YWdpbmcnLFxuICAgIHJlYWxXb3JsZEJvZHk6XG4gICAgICAnQmlnIHJlYWwtbGlmZSBnb2FscyB3b3JrIHRoZSBzYW1lIHdheTogaW5zdGVhZCBvZiBydXNoaW5nIGJsaW5kbHksIHlvdSBwbGFuIGNoZWNrcG9pbnRzLCBwYWNlIHlvdXIgZW5lcmd5LCBhbmQgcHJlcGFyZSBmb3IgYm90dGxlbmVja3MuJyxcbiAgfSxcbiAge1xuICAgIGV5ZWJyb3c6ICdUdXRvcmlhbCAyIG9mIDQgXHUyMDIyIEhvcnNlIFBhc3R1cmUgJiBGb3JhZ2UnLFxuICAgIHRpdGxlOiAnV2F0Y2ggUGFzdHVyZSBMaW1pdHMgQWNyb3NzIFNpbmFpJyxcbiAgICBib2R5OiAnRXZlcnkgcGhhc2UsIHlvdXIgY2F2YWxyeSBjb25zdW1lcyBGb3JhZ2UuIEx1c2ggbm9kZXMgKENhaXJvLCBBY3JlIENvYXN0LCBBaW4gSmFsdXQpIGhhdmUgaGlnaCBQYXN0dXJlIENhcGFjaXR5LCB3aGlsZSBhcmlkIFNpbmFpIGRyYWlucyBGb3JhZ2UgZmFzdC4gVXNlIFwiRm9yY2UgUmFwaWQgTWFyY2hcIiB0byBjcm9zcyBkZXNlcnRzIHF1aWNrbHlcdTIwMTRidXQgd2F0Y2ggQ2F2YWxyeSBSZWFkaW5lc3MhJyxcbiAgICByZWFsV29ybGRUaXRsZTogJ1JlYWwtV29ybGQgU2tpbGw6IFN1cHBseS1DaGFpbiBCb3R0bGVuZWNrcycsXG4gICAgcmVhbFdvcmxkQm9keTpcbiAgICAgICdOYXJyb3cgb3Igc2NhcmNlIHN0cmV0Y2hlcyBpbiBhbnkgc3VwcGx5IGNoYWluIHJlcXVpcmUgcGxhbm5pbmcgYWhlYWQgc28geW91IGRvIG5vdCBydW4gb3V0IG9mIHJlc291cmNlcyBtaWQtam91cm5leS4nLFxuICB9LFxuICB7XG4gICAgZXllYnJvdzogJ1R1dG9yaWFsIDMgb2YgNCBcdTIwMjIgQ3J1c2FkZXIgQ29hc3RhbCBUcmVhdGllcycsXG4gICAgdGl0bGU6ICdTZWN1cmUgTmV1dHJhbGl0eSAmIFJlc2VydmUgR2Fycmlzb25zJyxcbiAgICBib2R5OiAnQWxvbmcgR2F6YSBhbmQgdGhlIENvYXN0YWwgQ29ycmlkb3IsIENydXNhZGVyIGNvYXN0YWwgZm9ydHJlc3NlcyBndWFyZCB5b3VyIGZsYW5rLiBVc2UgXCJOZWdvdGlhdGUgVHJlYXR5XCIgdG8gYnVpbGQgdHJ1c3QsIFwiVHJhZGUgQ29uY2Vzc2lvbnNcIiB0byBidXkgZXh0cmEgRm9yYWdlLCBhbmQgXCJTdGF0aW9uIEdhcnJpc29uXCIgdG8gZGV0ZXIgc3VkZGVuIGZsYW5rIGF0dGFja3MuJyxcbiAgICByZWFsV29ybGRUaXRsZTogJ1JlYWwtV29ybGQgU2tpbGw6IFN0YWtlaG9sZGVyIE5lZ290aWF0aW9uJyxcbiAgICByZWFsV29ybGRCb2R5OlxuICAgICAgJ0NsZWFyIGNvbW11bmljYXRpb24sIGZhaXIgdHJhZGUtb2ZmcywgYW5kIGJhY2t1cCBzYWZlZ3VhcmRzIGtlZXAgbmVpZ2hib3JzIGNvb3BlcmF0aXZlIGR1cmluZyBoaWdoLXN0YWtlcyBvcGVyYXRpb25zLicsXG4gIH0sXG4gIHtcbiAgICBleWVicm93OiAnVHV0b3JpYWwgNCBvZiA0IFx1MjAyMiBUaW1lbGluZSAmIFZhbGxleSBBbWJ1c2gnLFxuICAgIHRpdGxlOiAnVGltZSB0aGUgQWluIEphbHV0IEFtYnVzaCcsXG4gICAgYm9keTogJ1VzZSB0aGUgYm90dG9tIFRpbWVsaW5lIHRvIHRyYWNrIGFsbCA4IGNhbXBhaWduIHBoYXNlcyBhbmQgTW9uZ29sIHByb3hpbWl0eS4gVGFwIGFueSBkb3R0ZWQgZ3JlZW4gdm9jYWJ1bGFyeSB3b3JkIGFueXRpbWUgZm9yIGEgcGxhaW4tbGFuZ3VhZ2UgZGVmaW5pdGlvbi4gT25jZSBhdCBBaW4gSmFsdXQsIGxhdW5jaCBCYWliYXJzXHUyMDE5IEZlaWduZWQgUmV0cmVhdCB0byB3aW4hJyxcbiAgICByZWFsV29ybGRUaXRsZTogJ1JlYWR5IHRvIFBsYW4hJyxcbiAgICByZWFsV29ybGRCb2R5OlxuICAgICAgJ1RhcCBcIlN0YXJ0IFBsYW5uaW5nXCIgdG8gdGFrZSBjb21tYW5kIGF0IENhaXJvLiBZb3UgY2FuIGluc3BlY3QgYW55IG1hcCBub2RlIG9yIHBhc3QgdGltZWxpbmUgcGhhc2UgYXQgYW55IHRpbWUuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUX1dJWkFSRFM6IFJlY29yZDxzdHJpbmcsIENvbmNlcHRXaXphcmQ+ID0ge1xuICBzaW5haV9wYXN0dXJlOiB7XG4gICAgaWQ6ICdzaW5haV9wYXN0dXJlJyxcbiAgICBleWVicm93OiAnTmV3IFN5c3RlbSBcdTIwMjIgSG9yc2UgUGFzdHVyZSBMaW1pdHMnLFxuICAgIHRpdGxlOiAnQ3Jvc3NpbmcgdGhlIFNpbmFpIEJvdHRsZW5lY2snLFxuICAgIGJvZHk6ICdTaW5haSBoYXMgb25seSAzNSUgUGFzdHVyZSBDYXBhY2l0eS4gSWYgeW91ciBhcm15IHJlc3RzIG9yIGxpbmdlcnMgaGVyZSwgeW91ciB0aG91c2FuZHMgb2YgaG9yc2VzIHdpbGwgcXVpY2tseSBlYXQgdGhyb3VnaCB5b3VyIEZvcmFnZSByZXNlcnZlcy4gTWFyY2hpbmcgb253YXJkXHUyMDE0b3IgdXNpbmcgYSBGb3JjZSBSYXBpZCBNYXJjaFx1MjAxNGdldHMgeW91ciBjYXZhbHJ5IHRvIGdyZWVuZXIgcGFzdHVyZXMgZmFzdGVyLicsXG4gICAgcmVhbFdvcmxkVGl0bGU6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IEJvdHRsZW5lY2sgTWFuYWdlbWVudCcsXG4gICAgcmVhbFdvcmxkQm9keTpcbiAgICAgICdJbiByZWFsIGxvZ2lzdGljcyAobGlrZSBzaGlwcGluZyBvciBkaXNhc3RlciByZXNwb25zZSksIHBsYW5uZXJzIG1vdmUgdGhyb3VnaCBsb3ctc3VwcGx5IHpvbmVzIHF1aWNrbHkgYW5kIHJlc3RvY2sgYXQgaGlnaC1jYXBhY2l0eSBodWJzLicsXG4gIH0sXG4gIGNvYXN0YWxfdHJlYXR5OiB7XG4gICAgaWQ6ICdjb2FzdGFsX3RyZWF0eScsXG4gICAgZXllYnJvdzogJ05ldyBTeXN0ZW0gXHUyMDIyIENydXNhZGVyIE5ldXRyYWxpdHkgVHJlYXR5JyxcbiAgICB0aXRsZTogJ0RpcGxvbWFjeSBBbG9uZyB0aGUgQ29hc3RhbCBDb3JyaWRvcicsXG4gICAgYm9keTogJ1lvdSBoYXZlIHJlYWNoZWQgYSBDcnVzYWRlciBUcmVhdHkgQ2hlY2twb2ludCEgSWYgTmV1dHJhbGl0eSBmYWxscyBiZWxvdyAzNSB3aXRob3V0IGEgUmVzZXJ2ZSBHYXJyaXNvbiBzdGF0aW9uZWQgaGVyZSwgY29hc3RhbCByYWlkZXJzIG1heSBhbWJ1c2ggeW91ciBmbGFuay4gTmVnb3RpYXRlIFNhZmUgUGFzc2FnZSwgc3RyaWtlIFRyYWRlIENvbmNlc3Npb25zIGZvciBGb3JhZ2UsIG9yIFN0YXRpb24gYSBSZXNlcnZlIEdhcnJpc29uLicsXG4gICAgcmVhbFdvcmxkVGl0bGU6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IFJpc2sgTWl0aWdhdGlvbiAmIERpcGxvbWFjeScsXG4gICAgcmVhbFdvcmxkQm9keTpcbiAgICAgICdSZWFsIHBsYW5uZXJzIGNvbWJpbmUgZnJpZW5kbHkgYWdyZWVtZW50cyAoZGlwbG9tYWN5KSB3aXRoIHNhZmV0eSBiYWNrdXBzIChnYXJyaXNvbnMpIHNvIGEgc2luZ2xlIHN1cnByaXNlIGNhbm5vdCBkZXJhaWwgYSBtaXNzaW9uLicsXG4gIH0sXG4gIGFpbl9qYWx1dF9hbWJ1c2g6IHtcbiAgICBpZDogJ2Fpbl9qYWx1dF9hbWJ1c2gnLFxuICAgIGV5ZWJyb3c6ICdGaW5hbCBQaGFzZSBcdTIwMjIgQW1idXNoLVZhbGxleSBUaW1pbmcnLFxuICAgIHRpdGxlOiAnUHJlcGFyaW5nIHRoZSBTcHJpbmcgb2YgR29saWF0aCcsXG4gICAgYm9keTogJ1lvdSBoYXZlIHJlYWNoZWQgQWluIEphbHV0IFZhbGxleSEgUXV0dXogaGlkZXMgdGhlIG1haW4gYXJteSBpbiB0aGUgZ3JlZW4gaGlsbHMgd2hpbGUgQmFpYmFyc1x1MjAxOSB2YW5ndWFyZCByaWRlcyBmb3J3YXJkIHRvIGx1cmUgdGhlIE1vbmdvbCBzY291dHMgaW50byBhIEZlaWduZWQgUmV0cmVhdC4gUmVzdCBpZiB5b3UgaGF2ZSB0aW1lLCB0aGVuIHRhcCBcIkxhdW5jaCBBbWJ1c2ghXCIgd2hlbiByZWFkeS4nLFxuICAgIHJlYWxXb3JsZFRpdGxlOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBQcmVwYXJhdGlvbiBQYXlzIE9mZicsXG4gICAgcmVhbFdvcmxkQm9keTpcbiAgICAgICdIaWdoZXIgQ2F2YWxyeSBSZWFkaW5lc3MgYW5kIHNlY3VyZSBmbGFua3Mgd2lkZW4geW91ciB0aW1pbmcgd2luZG93IGluIHRoZSBmaW5hbCBhbWJ1c2hcdTIwMTRzaG93aW5nIGhvdyBnb29kIGxvZ2lzdGljcyBjcmVhdGUgYSBiaWdnZXIgbWFyZ2luIGZvciBzdWNjZXNzLicsXG4gIH0sXG59O1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBBY3Rpb25JZCxcbiAgQ2FtcGFpZ25TbmFwc2hvdCxcbiAgTm9kZUlkLFxuICBQaGFzZUxvZ0VudHJ5LFxuICBTY3JlZW5TdGF0ZSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgUk9VVEVfTk9ERVMsIFRVVE9SSUFMX1NURVBTIH0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuXG5leHBvcnQgaW50ZXJmYWNlIENhbXBhaWduRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc25hcHNob3Q6IENhbXBhaWduU25hcHNob3QpID0+IHZvaWQ7XG4gIGFybXlNb3ZlZDogKGZyb21JbmRleDogbnVtYmVyLCB0b0luZGV4OiBudW1iZXIsIHJhcGlkOiBib29sZWFuKSA9PiB2b2lkO1xuICBnYXJyaXNvblBsYWNlZDogKG5vZGVJZDogTm9kZUlkKSA9PiB2b2lkO1xuICBmZWVkYmFjazogKG5vZGVJZDogTm9kZUlkLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpID0+IHZvaWQ7XG4gIHNmeDogKGtleTogc3RyaW5nKSA9PiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgTWF0aC5yb3VuZCh2KSkpO1xufVxuXG5leHBvcnQgY2xhc3MgQ2FtcGFpZ25FbmdpbmUgZXh0ZW5kcyBFdmVudEVtaXR0ZXI8Q2FtcGFpZ25FdmVudHM+IHtcbiAgcHJpdmF0ZSBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBwaGFzZSA9IDE7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWF4UGhhc2VzID0gODtcbiAgcHJpdmF0ZSBjdXJyZW50Tm9kZUluZGV4ID0gMDtcbiAgcHJpdmF0ZSBzZWxlY3RlZE5vZGVJbmRleCA9IDA7XG4gIHByaXZhdGUgaW5zcGVjdGVkUGhhc2UgPSAxO1xuXG4gIHByaXZhdGUgZm9yYWdlID0gODQ7XG4gIHByaXZhdGUgcmVhZGluZXNzID0gODY7XG4gIHByaXZhdGUgbmV1dHJhbGl0eSA9IDQ4O1xuICBwcml2YXRlIG1vbmdvbFBoYXNlc0F3YXkgPSA3O1xuICBwcml2YXRlIGdhcnJpc29uc1JlbWFpbmluZyA9IDI7XG4gIHByaXZhdGUgZ2Fycmlzb25lZE5vZGVzOiBOb2RlSWRbXSA9IFtdO1xuXG4gIHByaXZhdGUgYWN0aW9uc1Rha2VuVGhpc1BoYXNlID0gMDtcbiAgcHJpdmF0ZSByZWFkb25seSBtYXhBY3Rpb25zUGVyUGhhc2UgPSAxO1xuXG4gIHByaXZhdGUgc2NvcmUgPSAwO1xuICBwcml2YXRlIG91dGNvbWU6ICdub25lJyB8ICd2aWN0b3J5JyB8ICdkZWZlYXQnID0gJ25vbmUnO1xuICBwcml2YXRlIG91dGNvbWVUaXRsZSA9ICcnO1xuICBwcml2YXRlIG91dGNvbWVSZWFzb24gPSAnJztcbiAgcHJpdmF0ZSBvdXRjb21lR3JhZGUgPSAnJztcbiAgcHJpdmF0ZSBhbWJ1c2hCb251cyA9IDA7XG4gIHByaXZhdGUgbGFzdEV2ZW50QmFubmVyID0gJyc7XG4gIHByaXZhdGUgcGhhc2VMb2dzOiBQaGFzZUxvZ0VudHJ5W10gPSBbXTtcblxuICBwcml2YXRlIHR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gIHByaXZhdGUgdHV0b3JpYWxTdGVwID0gMDtcbiAgcHJpdmF0ZSBhY3RpdmVXaXphcmRJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2VlbldpemFyZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSBhbWJ1c2hNb2RhbE9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSBoYXNDb21wbGV0ZWRUdXRvcmlhbE9uY2UgPSBmYWxzZTtcblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogQ2FtcGFpZ25TbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBwaGFzZTogdGhpcy5waGFzZSxcbiAgICAgIG1heFBoYXNlczogdGhpcy5tYXhQaGFzZXMsXG4gICAgICBjdXJyZW50Tm9kZUluZGV4OiB0aGlzLmN1cnJlbnROb2RlSW5kZXgsXG4gICAgICBzZWxlY3RlZE5vZGVJbmRleDogdGhpcy5zZWxlY3RlZE5vZGVJbmRleCxcbiAgICAgIGluc3BlY3RlZFBoYXNlOiB0aGlzLmluc3BlY3RlZFBoYXNlLFxuICAgICAgZm9yYWdlOiB0aGlzLmZvcmFnZSxcbiAgICAgIHJlYWRpbmVzczogdGhpcy5yZWFkaW5lc3MsXG4gICAgICBuZXV0cmFsaXR5OiB0aGlzLm5ldXRyYWxpdHksXG4gICAgICBtb25nb2xQaGFzZXNBd2F5OiB0aGlzLm1vbmdvbFBoYXNlc0F3YXksXG4gICAgICBnYXJyaXNvbnNSZW1haW5pbmc6IHRoaXMuZ2Fycmlzb25zUmVtYWluaW5nLFxuICAgICAgZ2Fycmlzb25lZE5vZGVzOiBbLi4udGhpcy5nYXJyaXNvbmVkTm9kZXNdLFxuICAgICAgYWN0aW9uc1Rha2VuVGhpc1BoYXNlOiB0aGlzLmFjdGlvbnNUYWtlblRoaXNQaGFzZSxcbiAgICAgIG1heEFjdGlvbnNQZXJQaGFzZTogdGhpcy5tYXhBY3Rpb25zUGVyUGhhc2UsXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIG91dGNvbWU6IHRoaXMub3V0Y29tZSxcbiAgICAgIG91dGNvbWVUaXRsZTogdGhpcy5vdXRjb21lVGl0bGUsXG4gICAgICBvdXRjb21lUmVhc29uOiB0aGlzLm91dGNvbWVSZWFzb24sXG4gICAgICBvdXRjb21lR3JhZGU6IHRoaXMub3V0Y29tZUdyYWRlLFxuICAgICAgYW1idXNoQm9udXM6IHRoaXMuYW1idXNoQm9udXMsXG4gICAgICBsYXN0RXZlbnRCYW5uZXI6IHRoaXMubGFzdEV2ZW50QmFubmVyLFxuICAgICAgcGhhc2VMb2dzOiBbLi4udGhpcy5waGFzZUxvZ3NdLFxuICAgICAgdHV0b3JpYWxBY3RpdmU6IHRoaXMudHV0b3JpYWxBY3RpdmUsXG4gICAgICB0dXRvcmlhbFN0ZXA6IHRoaXMudHV0b3JpYWxTdGVwLFxuICAgICAgYWN0aXZlV2l6YXJkSWQ6IHRoaXMuYWN0aXZlV2l6YXJkSWQsXG4gICAgICBhbWJ1c2hNb2RhbE9wZW46IHRoaXMuYW1idXNoTW9kYWxPcGVuLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdDYW1wYWlnbihzaG93VHV0b3JpYWw/OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5waGFzZSA9IDE7XG4gICAgdGhpcy5jdXJyZW50Tm9kZUluZGV4ID0gMDtcbiAgICB0aGlzLnNlbGVjdGVkTm9kZUluZGV4ID0gMDtcbiAgICB0aGlzLmluc3BlY3RlZFBoYXNlID0gMTtcblxuICAgIHRoaXMuZm9yYWdlID0gODQ7XG4gICAgdGhpcy5yZWFkaW5lc3MgPSA4NjtcbiAgICB0aGlzLm5ldXRyYWxpdHkgPSA0ODtcbiAgICB0aGlzLm1vbmdvbFBoYXNlc0F3YXkgPSA3O1xuICAgIHRoaXMuZ2Fycmlzb25zUmVtYWluaW5nID0gMjtcbiAgICB0aGlzLmdhcnJpc29uZWROb2RlcyA9IFtdO1xuICAgIHRoaXMuYWN0aW9uc1Rha2VuVGhpc1BoYXNlID0gMDtcblxuICAgIHRoaXMuc2NvcmUgPSAxMDA7XG4gICAgdGhpcy5vdXRjb21lID0gJ25vbmUnO1xuICAgIHRoaXMub3V0Y29tZVRpdGxlID0gJyc7XG4gICAgdGhpcy5vdXRjb21lUmVhc29uID0gJyc7XG4gICAgdGhpcy5vdXRjb21lR3JhZGUgPSAnJztcbiAgICB0aGlzLmFtYnVzaEJvbnVzID0gMDtcbiAgICB0aGlzLmxhc3RFdmVudEJhbm5lciA9ICdQaGFzZSAxOiBBcm15IG11c3RlcmVkIGF0IENhaXJvLiBQbGFuIHlvdXIgY3Jvc3NpbmcgYWNyb3NzIFNpbmFpISc7XG4gICAgdGhpcy5waGFzZUxvZ3MgPSBbXG4gICAgICB7XG4gICAgICAgIHBoYXNlOiAxLFxuICAgICAgICBub2RlSWQ6ICdjYWlybycsXG4gICAgICAgIGFjdGlvblN1bW1hcnk6ICdRdXR1eiAmIEJhaWJhcnMgbXVzdGVyIE1hbWx1ayBjYXZhbHJ5IGF0IENhaXJvLicsXG4gICAgICB9LFxuICAgIF07XG5cbiAgICB0aGlzLnNlZW5XaXphcmRzLmNsZWFyKCk7XG4gICAgdGhpcy5hY3RpdmVXaXphcmRJZCA9IG51bGw7XG4gICAgdGhpcy5hbWJ1c2hNb2RhbE9wZW4gPSBmYWxzZTtcblxuICAgIGNvbnN0IHNob3VsZFNob3dUdXRvcmlhbCA9XG4gICAgICBzaG93VHV0b3JpYWwgIT09IHVuZGVmaW5lZCA/IHNob3dUdXRvcmlhbCA6ICF0aGlzLmhhc0NvbXBsZXRlZFR1dG9yaWFsT25jZTtcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gc2hvdWxkU2hvd1R1dG9yaWFsO1xuICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMDtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsQWN0aXZlKSByZXR1cm47XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPCBUVVRPUklBTF9TVEVQUy5sZW5ndGggLSAxKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCArPSAxO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLmhhc0NvbXBsZXRlZFR1dG9yaWFsT25jZSA9IHRydWU7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50dXRvcmlhbEFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuaGFzQ29tcGxldGVkVHV0b3JpYWxPbmNlID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGRpc21pc3NXaXphcmQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZVdpemFyZElkKSByZXR1cm47XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmFjdGl2ZVdpemFyZElkID0gbnVsbDtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdE5vZGUoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChpbmRleCA8IDAgfHwgaW5kZXggPj0gUk9VVEVfTk9ERVMubGVuZ3RoKSByZXR1cm47XG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJbmRleCA9IGluZGV4O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBpbnNwZWN0UGhhc2UocGhhc2VOdW06IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChwaGFzZU51bSA8IDEgfHwgcGhhc2VOdW0gPiB0aGlzLm1heFBoYXNlcykgcmV0dXJuO1xuICAgIHRoaXMuaW5zcGVjdGVkUGhhc2UgPSBwaGFzZU51bTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgY2FuUGVyZm9ybUFjdGlvbihhY3Rpb246IEFjdGlvbklkKTogeyBhbGxvd2VkOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5vdXRjb21lICE9PSAnbm9uZScpIHtcbiAgICAgIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCByZWFzb246ICdDYW1wYWlnbiBlbmRlZCcgfTtcbiAgICB9XG4gICAgY29uc3Qgbm9kZSA9IFJPVVRFX05PREVTW3RoaXMuY3VycmVudE5vZGVJbmRleF07XG4gICAgY29uc3QgYXRGaW5hbE5vZGUgPSB0aGlzLmN1cnJlbnROb2RlSW5kZXggPT09IFJPVVRFX05PREVTLmxlbmd0aCAtIDE7XG5cbiAgICBzd2l0Y2ggKGFjdGlvbikge1xuICAgICAgY2FzZSAnbWFyY2gnOlxuICAgICAgICBpZiAoYXRGaW5hbE5vZGUpIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCByZWFzb246ICdBbHJlYWR5IGF0IEFpbiBKYWx1dCcgfTtcbiAgICAgICAgcmV0dXJuIHsgYWxsb3dlZDogdHJ1ZSB9O1xuICAgICAgY2FzZSAncmFwaWRfbWFyY2gnOlxuICAgICAgICBpZiAoYXRGaW5hbE5vZGUpIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCByZWFzb246ICdBbHJlYWR5IGF0IEFpbiBKYWx1dCcgfTtcbiAgICAgICAgaWYgKHRoaXMuZm9yYWdlIDwgMTUpIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCByZWFzb246ICdOb3QgZW5vdWdoIEZvcmFnZScgfTtcbiAgICAgICAgaWYgKHRoaXMucmVhZGluZXNzIDwgMTgpIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCByZWFzb246ICdIb3JzZXMgdG9vIHRpcmVkJyB9O1xuICAgICAgICByZXR1cm4geyBhbGxvd2VkOiB0cnVlIH07XG4gICAgICBjYXNlICduZWdvdGlhdGUnOlxuICAgICAgICBpZiAodGhpcy5jdXJyZW50Tm9kZUluZGV4IDwgMikge1xuICAgICAgICAgIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCByZWFzb246ICdSZWFjaCBHYXphIG9yIENvYXN0IGZpcnN0JyB9O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7IGFsbG93ZWQ6IHRydWUgfTtcbiAgICAgIGNhc2UgJ3RyYWRlJzpcbiAgICAgICAgaWYgKHRoaXMuY3VycmVudE5vZGVJbmRleCA8IDIpIHtcbiAgICAgICAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgcmVhc29uOiAnUmVhY2ggR2F6YSBvciBDb2FzdCBmaXJzdCcgfTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5uZXV0cmFsaXR5IDwgMzApIHtcbiAgICAgICAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgcmVhc29uOiAnTmV1dHJhbGl0eSB0b28gbG93IChuZWVkIDMwKyknIH07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgYWxsb3dlZDogdHJ1ZSB9O1xuICAgICAgY2FzZSAnZ2Fycmlzb24nOlxuICAgICAgICBpZiAoIW5vZGUuaGFzVHJlYXR5Q2hlY2twb2ludCkge1xuICAgICAgICAgIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCByZWFzb246ICdPbmx5IGF0IEdhemEgb3IgQ29hc3QnIH07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuZ2Fycmlzb25zUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgcmVhc29uOiAnTm8gUmVzZXJ2ZSBHYXJyaXNvbnMgbGVmdCcgfTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5nYXJyaXNvbmVkTm9kZXMuaW5jbHVkZXMobm9kZS5pZCkpIHtcbiAgICAgICAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgcmVhc29uOiAnQ2hlY2twb2ludCBhbHJlYWR5IGd1YXJkZWQnIH07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgYWxsb3dlZDogdHJ1ZSB9O1xuICAgICAgY2FzZSAncmVzdCc6XG4gICAgICAgIHJldHVybiB7IGFsbG93ZWQ6IHRydWUgfTtcbiAgICAgIGNhc2UgJ2FtYnVzaCc6XG4gICAgICAgIGlmICghYXRGaW5hbE5vZGUpIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCByZWFzb246ICdSZWFjaCBBaW4gSmFsdXQgZmlyc3QnIH07XG4gICAgICAgIHJldHVybiB7IGFsbG93ZWQ6IHRydWUgfTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGVyZm9ybUFjdGlvbihhY3Rpb246IEFjdGlvbklkKTogYm9vbGVhbiB7XG4gICAgY29uc3QgY2hlY2sgPSB0aGlzLmNhblBlcmZvcm1BY3Rpb24oYWN0aW9uKTtcbiAgICBpZiAoIWNoZWNrLmFsbG93ZWQpIHJldHVybiBmYWxzZTtcblxuICAgIC8vIENsb3NlIHR1dG9yaWFsL3dpemFyZCBpZiBwbGF5ZXIgZGlyZWN0bHkgYWN0cyB2aWEgQVBJXG4gICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuYWN0aXZlV2l6YXJkSWQgPSBudWxsO1xuXG4gICAgY29uc3QgcHJldk5vZGVJbmRleCA9IHRoaXMuY3VycmVudE5vZGVJbmRleDtcbiAgICBjb25zdCBub2RlID0gUk9VVEVfTk9ERVNbdGhpcy5jdXJyZW50Tm9kZUluZGV4XTtcblxuICAgIGlmIChhY3Rpb24gPT09ICdhbWJ1c2gnKSB7XG4gICAgICB0aGlzLmFtYnVzaE1vZGFsT3BlbiA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGxldCBhY3Rpb25TdW1tYXJ5ID0gJyc7XG4gICAgbGV0IGFkdmFuY2VUaW1lbGluZSA9IHRydWU7XG5cbiAgICBzd2l0Y2ggKGFjdGlvbikge1xuICAgICAgY2FzZSAnbWFyY2gnOiB7XG4gICAgICAgIGNvbnN0IG5leHRJbmRleCA9IE1hdGgubWluKFJPVVRFX05PREVTLmxlbmd0aCAtIDEsIHRoaXMuY3VycmVudE5vZGVJbmRleCArIDEpO1xuICAgICAgICBjb25zdCBuZXh0Tm9kZSA9IFJPVVRFX05PREVTW25leHRJbmRleF07XG4gICAgICAgIHRoaXMuY3VycmVudE5vZGVJbmRleCA9IG5leHRJbmRleDtcbiAgICAgICAgdGhpcy5zZWxlY3RlZE5vZGVJbmRleCA9IG5leHRJbmRleDtcblxuICAgICAgICBjb25zdCBmb3JhZ2VDb3N0ID0gbmV4dE5vZGUucGFzdHVyZUNhcGFjaXR5IDwgNTAgPyAxOCA6IDExO1xuICAgICAgICB0aGlzLmZvcmFnZSA9IGNsYW1wKHRoaXMuZm9yYWdlIC0gZm9yYWdlQ29zdCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5yZWFkaW5lc3MgPSBjbGFtcCh0aGlzLnJlYWRpbmVzcyAtIDYsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gNjU7XG5cbiAgICAgICAgYWN0aW9uU3VtbWFyeSA9IGBNYXJjaGVkIHRvICR7bmV4dE5vZGUuc2hvcnROYW1lfSAoLSR7Zm9yYWdlQ29zdH0gRm9yYWdlLCAtNiBSZWFkaW5lc3MpLmA7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ21hcmNoJyk7XG4gICAgICAgIHRoaXMuZW1pdCgnYXJteU1vdmVkJywgcHJldk5vZGVJbmRleCwgbmV4dEluZGV4LCBmYWxzZSk7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCBuZXh0Tm9kZS5pZCwgYC0ke2ZvcmFnZUNvc3R9IEZvcmFnZWAsICcjYjQ2OTE4Jyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuXG4gICAgICBjYXNlICdyYXBpZF9tYXJjaCc6IHtcbiAgICAgICAgY29uc3QgbmV4dEluZGV4ID0gTWF0aC5taW4oUk9VVEVfTk9ERVMubGVuZ3RoIC0gMSwgdGhpcy5jdXJyZW50Tm9kZUluZGV4ICsgMSk7XG4gICAgICAgIGNvbnN0IG5leHROb2RlID0gUk9VVEVfTk9ERVNbbmV4dEluZGV4XTtcbiAgICAgICAgdGhpcy5jdXJyZW50Tm9kZUluZGV4ID0gbmV4dEluZGV4O1xuICAgICAgICB0aGlzLnNlbGVjdGVkTm9kZUluZGV4ID0gbmV4dEluZGV4O1xuXG4gICAgICAgIC8vIFJhcGlkIG1hcmNoIGNvc3RzIGV4dHJhIGZvcmFnZSAmIHJlYWRpbmVzcywgYnV0IGdhaW5zIDEgZXh0cmEgcGhhc2Ugb2YgTW9uZ29sIGxlYWQhXG4gICAgICAgIHRoaXMuZm9yYWdlID0gY2xhbXAodGhpcy5mb3JhZ2UgLSAyMiwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5yZWFkaW5lc3MgPSBjbGFtcCh0aGlzLnJlYWRpbmVzcyAtIDE1LCAwLCAxMDApO1xuICAgICAgICB0aGlzLm1vbmdvbFBoYXNlc0F3YXkgPSBjbGFtcCh0aGlzLm1vbmdvbFBoYXNlc0F3YXkgKyAxLCAwLCA4KTtcbiAgICAgICAgdGhpcy5zY29yZSArPSA4MDtcblxuICAgICAgICBhY3Rpb25TdW1tYXJ5ID0gYEZvcmNlZCBSYXBpZCBNYXJjaCB0byAke25leHROb2RlLnNob3J0TmFtZX0hIEdhaW5lZCArMSBwaGFzZSBsZWFkICgtMjIgRm9yYWdlLCAtMTUgUmVhZGluZXNzKS5gO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdyYXBpZCcpO1xuICAgICAgICB0aGlzLmVtaXQoJ2FybXlNb3ZlZCcsIHByZXZOb2RlSW5kZXgsIG5leHRJbmRleCwgdHJ1ZSk7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCBuZXh0Tm9kZS5pZCwgJysxIFRlbXBvISAtMjIgRm9yYWdlJywgJyNjNjkyMmMnKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG5cbiAgICAgIGNhc2UgJ25lZ290aWF0ZSc6IHtcbiAgICAgICAgdGhpcy5uZXV0cmFsaXR5ID0gY2xhbXAodGhpcy5uZXV0cmFsaXR5ICsgMjQsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuZm9yYWdlID0gY2xhbXAodGhpcy5mb3JhZ2UgLSA2LCAwLCAxMDApO1xuICAgICAgICB0aGlzLnNjb3JlICs9IDc1O1xuICAgICAgICBhY3Rpb25TdW1tYXJ5ID0gYE5lZ290aWF0ZWQgU2FmZSBQYXNzYWdlIHdpdGggJHtub2RlLmNydXNhZGVyRW5jbGF2ZU5hbWUgPz8gJ0NydXNhZGVyIGVudm95cyd9ICgrMjQgTmV1dHJhbGl0eSkuYDtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndHJlYXR5Jyk7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCBub2RlLmlkLCAnKzI0IE5ldXRyYWxpdHknLCAnIzE0NjM0OCcpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cblxuICAgICAgY2FzZSAndHJhZGUnOiB7XG4gICAgICAgIHRoaXMuZm9yYWdlID0gY2xhbXAodGhpcy5mb3JhZ2UgKyAyNCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5yZWFkaW5lc3MgPSBjbGFtcCh0aGlzLnJlYWRpbmVzcyArIDEwLCAwLCAxMDApO1xuICAgICAgICB0aGlzLm5ldXRyYWxpdHkgPSBjbGFtcCh0aGlzLm5ldXRyYWxpdHkgKyA4LCAwLCAxMDApO1xuICAgICAgICB0aGlzLnNjb3JlICs9IDg1O1xuICAgICAgICBhY3Rpb25TdW1tYXJ5ID0gYFNlY3VyZWQgVHJhZGUgQ29uY2Vzc2lvbnMgYXQgJHtub2RlLnNob3J0TmFtZX0gKCsyNCBGb3JhZ2UsICsxMCBSZWFkaW5lc3MsICs4IE5ldXRyYWxpdHkpLmA7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3RyZWF0eScpO1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgbm9kZS5pZCwgJysyNCBGb3JhZ2UgKzEwIFJlYWR5JywgJyMxNDYzNDgnKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG5cbiAgICAgIGNhc2UgJ2dhcnJpc29uJzoge1xuICAgICAgICB0aGlzLmdhcnJpc29uc1JlbWFpbmluZyAtPSAxO1xuICAgICAgICB0aGlzLmdhcnJpc29uZWROb2Rlcy5wdXNoKG5vZGUuaWQpO1xuICAgICAgICB0aGlzLm5ldXRyYWxpdHkgPSBjbGFtcCh0aGlzLm5ldXRyYWxpdHkgKyAxNiwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5yZWFkaW5lc3MgPSBjbGFtcCh0aGlzLnJlYWRpbmVzcyAtIDQsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gOTU7XG4gICAgICAgIC8vIFN0YXRpb25pbmcgYSByZXNlcnZlIGdhcnJpc29uIGlzIGEgZmFzdCBzdGFnaW5nIGFjdGlvbiB0aGF0IGRvZXMgTk9UIGNvbnN1bWUgYSBmdWxsIGNhbXBhaWduIHBoYXNlIVxuICAgICAgICBhZHZhbmNlVGltZWxpbmUgPSBmYWxzZTtcbiAgICAgICAgYWN0aW9uU3VtbWFyeSA9IGBTdGF0aW9uZWQgUmVzZXJ2ZSBHYXJyaXNvbiBhdCAke25vZGUuc2hvcnROYW1lfSAoRmxhbmsgc2VjdXJlZCwgKzE2IE5ldXRyYWxpdHkpLmA7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2dhcnJpc29uJyk7XG4gICAgICAgIHRoaXMuZW1pdCgnZ2Fycmlzb25QbGFjZWQnLCBub2RlLmlkKTtcbiAgICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIG5vZGUuaWQsICdGbGFuayBTZWN1cmVkIScsICcjMTQ2MzQ4Jyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuXG4gICAgICBjYXNlICdyZXN0Jzoge1xuICAgICAgICBpZiAobm9kZS5wYXN0dXJlQ2FwYWNpdHkgPj0gNjUpIHtcbiAgICAgICAgICBjb25zdCBmb3JhZ2VHYWluID0gbm9kZS5wYXN0dXJlQ2FwYWNpdHkgPj0gODUgPyAxOCA6IDEwO1xuICAgICAgICAgIGNvbnN0IHJlYWR5R2FpbiA9IDE4O1xuICAgICAgICAgIHRoaXMuZm9yYWdlID0gY2xhbXAodGhpcy5mb3JhZ2UgKyBmb3JhZ2VHYWluLCAwLCAxMDApO1xuICAgICAgICAgIHRoaXMucmVhZGluZXNzID0gY2xhbXAodGhpcy5yZWFkaW5lc3MgKyByZWFkeUdhaW4sIDAsIDEwMCk7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSA1MDtcbiAgICAgICAgICBhY3Rpb25TdW1tYXJ5ID0gYEdyYXplZCBjYXZhbHJ5IGF0ICR7bm9kZS5zaG9ydE5hbWV9ICgrJHtmb3JhZ2VHYWlufSBGb3JhZ2UsICske3JlYWR5R2Fpbn0gUmVhZGluZXNzKS5gO1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIG5vZGUuaWQsIGArJHtmb3JhZ2VHYWlufSBGb3JhZ2UgKyR7cmVhZHlHYWlufSBSZWFkeWAsICcjMTQ2MzQ4Jyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gUmVzdGluZyBpbiBsb3ctcGFzdHVyZSBTaW5haSBkcmFpbnMgZm9yYWdlIVxuICAgICAgICAgIHRoaXMuZm9yYWdlID0gY2xhbXAodGhpcy5mb3JhZ2UgLSAyMCwgMCwgMTAwKTtcbiAgICAgICAgICB0aGlzLnJlYWRpbmVzcyA9IGNsYW1wKHRoaXMucmVhZGluZXNzICsgNiwgMCwgMTAwKTtcbiAgICAgICAgICBhY3Rpb25TdW1tYXJ5ID0gYE92ZXItc3RhZ2VkIGluIGFyaWQgJHtub2RlLnNob3J0TmFtZX0hIFNjYXJjZSBwYXN0dXJlIGRyYWluZWQgLTIwIEZvcmFnZS5gO1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIG5vZGUuaWQsICdQYXN0dXJlIERlcGxldGVkISAtMjAgRm9yYWdlJywgJyM5ZTJhMmInKTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmxhc3RFdmVudEJhbm5lciA9IGFjdGlvblN1bW1hcnk7XG5cbiAgICBpZiAoYWR2YW5jZVRpbWVsaW5lKSB7XG4gICAgICB0aGlzLmFkdmFuY2VQaGFzZVRpY2soYWN0aW9uU3VtbWFyeSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGhhc2VMb2dzLnB1c2goe1xuICAgICAgICBwaGFzZTogdGhpcy5waGFzZSxcbiAgICAgICAgbm9kZUlkOiBST1VURV9OT0RFU1t0aGlzLmN1cnJlbnROb2RlSW5kZXhdLmlkLFxuICAgICAgICBhY3Rpb25TdW1tYXJ5LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5jaGVja0ZpcnN0RW5jb3VudGVyV2l6YXJkcygpO1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZVBoYXNlVGljayhhY3Rpb25TdW1tYXJ5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnBoYXNlICs9IDE7XG4gICAgdGhpcy5pbnNwZWN0ZWRQaGFzZSA9IE1hdGgubWluKHRoaXMucGhhc2UsIHRoaXMubWF4UGhhc2VzKTtcbiAgICB0aGlzLm1vbmdvbFBoYXNlc0F3YXkgPSBNYXRoLm1heCgwLCB0aGlzLm1vbmdvbFBoYXNlc0F3YXkgLSAxKTtcblxuICAgIGNvbnN0IGN1cnJlbnROb2RlID0gUk9VVEVfTk9ERVNbdGhpcy5jdXJyZW50Tm9kZUluZGV4XTtcblxuICAgIC8vIFBhc3NpdmUgcGFzdHVyZSBkcmFpbiBpZiBsaW5nZXJpbmcgaW4gU2luYWlcbiAgICBpZiAoY3VycmVudE5vZGUuaWQgPT09ICdzaW5haScgJiYgdGhpcy5mb3JhZ2UgPiAwKSB7XG4gICAgICB0aGlzLmZvcmFnZSA9IGNsYW1wKHRoaXMuZm9yYWdlIC0gNSwgMCwgMTAwKTtcbiAgICB9XG5cbiAgICAvLyBDcnVzYWRlciBjb2FzdGFsIG5ldXRyYWxpdHkgZHJpZnQgJiBmbGFuay1yYWlkIGNoZWNrIHdoZW4gaW4gR2F6YSBvciBDb2FzdFxuICAgIGlmIChjdXJyZW50Tm9kZS5oYXNUcmVhdHlDaGVja3BvaW50KSB7XG4gICAgICBjb25zdCBndWFyZGVkID0gdGhpcy5nYXJyaXNvbmVkTm9kZXMuaW5jbHVkZXMoY3VycmVudE5vZGUuaWQpO1xuICAgICAgaWYgKCFndWFyZGVkKSB7XG4gICAgICAgIHRoaXMubmV1dHJhbGl0eSA9IGNsYW1wKHRoaXMubmV1dHJhbGl0eSAtIDksIDAsIDEwMCk7XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLm5ldXRyYWxpdHkgPCAzNSAmJiAhZ3VhcmRlZCkge1xuICAgICAgICAvLyBTdWRkZW4gY29hc3RhbCBmbGFuayByYWlkIVxuICAgICAgICB0aGlzLmZvcmFnZSA9IGNsYW1wKHRoaXMuZm9yYWdlIC0gMTYsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMucmVhZGluZXNzID0gY2xhbXAodGhpcy5yZWFkaW5lc3MgLSAyMCwgMCwgMTAwKTtcbiAgICAgICAgY29uc3QgcmFpZE1zZyA9IGBDb2FzdGFsIGZsYW5rIHJhaWQgbmVhciAke2N1cnJlbnROb2RlLnNob3J0TmFtZX0hIFVuc2VjdXJlZCB0cmVhdHkgY2hlY2twb2ludCBjb3N0IC0xNiBGb3JhZ2UgJiAtMjAgUmVhZGluZXNzLmA7XG4gICAgICAgIHRoaXMubGFzdEV2ZW50QmFubmVyID0gcmFpZE1zZztcbiAgICAgICAgYWN0aW9uU3VtbWFyeSArPSAnICcgKyByYWlkTXNnO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgY3VycmVudE5vZGUuaWQsICdGbGFuayBSYWlkISAtMjAgUmVhZHknLCAnIzllMmEyYicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucGhhc2VMb2dzLnB1c2goe1xuICAgICAgcGhhc2U6IE1hdGgubWluKHRoaXMucGhhc2UsIHRoaXMubWF4UGhhc2VzKSxcbiAgICAgIG5vZGVJZDogY3VycmVudE5vZGUuaWQsXG4gICAgICBhY3Rpb25TdW1tYXJ5LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0ZpcnN0RW5jb3VudGVyV2l6YXJkcygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5vdXRjb21lICE9PSAnbm9uZScpIHJldHVybjtcbiAgICBjb25zdCBub2RlID0gUk9VVEVfTk9ERVNbdGhpcy5jdXJyZW50Tm9kZUluZGV4XTtcbiAgICBpZiAobm9kZS5pZCA9PT0gJ3NpbmFpJyAmJiAhdGhpcy5zZWVuV2l6YXJkcy5oYXMoJ3NpbmFpX3Bhc3R1cmUnKSkge1xuICAgICAgdGhpcy5zZWVuV2l6YXJkcy5hZGQoJ3NpbmFpX3Bhc3R1cmUnKTtcbiAgICAgIHRoaXMuYWN0aXZlV2l6YXJkSWQgPSAnc2luYWlfcGFzdHVyZSc7XG4gICAgfSBlbHNlIGlmIChcbiAgICAgIChub2RlLmlkID09PSAnZ2F6YScgfHwgbm9kZS5pZCA9PT0gJ2NvYXN0JykgJiZcbiAgICAgICF0aGlzLnNlZW5XaXphcmRzLmhhcygnY29hc3RhbF90cmVhdHknKVxuICAgICkge1xuICAgICAgdGhpcy5zZWVuV2l6YXJkcy5hZGQoJ2NvYXN0YWxfdHJlYXR5Jyk7XG4gICAgICB0aGlzLmFjdGl2ZVdpemFyZElkID0gJ2NvYXN0YWxfdHJlYXR5JztcbiAgICB9IGVsc2UgaWYgKG5vZGUuaWQgPT09ICdhaW5famFsdXQnICYmICF0aGlzLnNlZW5XaXphcmRzLmhhcygnYWluX2phbHV0X2FtYnVzaCcpKSB7XG4gICAgICB0aGlzLnNlZW5XaXphcmRzLmFkZCgnYWluX2phbHV0X2FtYnVzaCcpO1xuICAgICAgdGhpcy5hY3RpdmVXaXphcmRJZCA9ICdhaW5famFsdXRfYW1idXNoJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNoZWNrRW5kQ29uZGl0aW9ucygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5vdXRjb21lICE9PSAnbm9uZScpIHJldHVybjtcblxuICAgIGlmICh0aGlzLmZvcmFnZSA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaENhbXBhaWduKFxuICAgICAgICAnZGVmZWF0JyxcbiAgICAgICAgJ0ZvcmFnZSBSZXNlcnZlcyBFeGhhdXN0ZWQnLFxuICAgICAgICAnWW91ciB3YXJob3JzZXMgcmFuIG91dCBvZiBwYXN0dXJlIGFuZCB3YXRlciBiZWZvcmUgcmVhY2hpbmcgQWluIEphbHV0LiBDcm9zcyBhcmlkIFNpbmFpIHF1aWNrbHkgYW5kIHVzZSBUcmFkZSBDb25jZXNzaW9ucyBhbG9uZyB0aGUgY29hc3QgdG8ga2VlcCBGb3JhZ2UgZnVsbCEnXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnJlYWRpbmVzcyA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaENhbXBhaWduKFxuICAgICAgICAnZGVmZWF0JyxcbiAgICAgICAgJ0NhdmFscnkgQ29oZXNpb24gQ29sbGFwc2VkJyxcbiAgICAgICAgJ0V4aGF1c3Rpb24gYW5kIGNvYXN0YWwgZmxhbmsgcmFpZHMgYnJva2UgeW91ciBjYXZhbHJ5IHJlYWRpbmVzcy4gQmFsYW5jZSBSYXBpZCBNYXJjaGVzIHdpdGggZ3JhemluZyBzdG9wcyBhbmQgc3RhdGlvbiBSZXNlcnZlIEdhcnJpc29ucyBhdCB0cmVhdHkgY2hlY2twb2ludHMuJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5uZXV0cmFsaXR5IDw9IDEwICYmIHRoaXMuY3VycmVudE5vZGVJbmRleCA+PSAyKSB7XG4gICAgICB0aGlzLmZpbmlzaENhbXBhaWduKFxuICAgICAgICAnZGVmZWF0JyxcbiAgICAgICAgJ0NvYXN0YWwgVHJlYXR5IENvbGxhcHNlZCcsXG4gICAgICAgICdDcnVzYWRlciBjb2FzdGFsIGVuY2xhdmVzIGNsb3NlZCB0aGUgY29ycmlkb3IgYW5kIHN0cnVjayB5b3VyIHVucHJvdGVjdGVkIGZsYW5rLiBOZWdvdGlhdGUgU2FmZSBQYXNzYWdlIGVhcmx5IGFuZCBwb3N0IGEgUmVzZXJ2ZSBHYXJyaXNvbiBuZWFyIEFjcmUuJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBJZiBNb25nb2wgdmFuZ3VhcmQgYXJyaXZlcyB3aGlsZSB3ZSBoYXZlbid0IHJlYWNoZWQgQWluIEphbHV0XG4gICAgaWYgKFxuICAgICAgKHRoaXMubW9uZ29sUGhhc2VzQXdheSA8PSAwIHx8IHRoaXMucGhhc2UgPiB0aGlzLm1heFBoYXNlcykgJiZcbiAgICAgIHRoaXMuY3VycmVudE5vZGVJbmRleCA8IFJPVVRFX05PREVTLmxlbmd0aCAtIDFcbiAgICApIHtcbiAgICAgIHRoaXMuZmluaXNoQ2FtcGFpZ24oXG4gICAgICAgICdkZWZlYXQnLFxuICAgICAgICAnQXJyaXZlZCBUb28gTGF0ZSBmb3IgdGhlIFZhbGxleScsXG4gICAgICAgICdLaXRidXFhXHUyMDE5cyBNb25nb2wgdmFuZ3VhcmQgY2xhaW1lZCB0aGUgQWluIEphbHV0IGhpbGxzIGJlZm9yZSBRdXR1eiBhbmQgQmFpYmFycyBhcnJpdmVkLiBVc2UgYSBGb3JjZSBSYXBpZCBNYXJjaCBhY3Jvc3MgU2luYWkgdG8gd2luIHRoZSByYWNlIHRvIEdhbGlsZWUhJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBJZiBhdCBBaW4gSmFsdXQgYW5kIHRpbWUgcnVucyBvdXQsIGF1dG8tb3BlbiB0aGUgZmluYWwgYW1idXNoIVxuICAgIGlmIChcbiAgICAgIHRoaXMuY3VycmVudE5vZGVJbmRleCA9PT0gUk9VVEVfTk9ERVMubGVuZ3RoIC0gMSAmJlxuICAgICAgKHRoaXMubW9uZ29sUGhhc2VzQXdheSA8PSAwIHx8IHRoaXMucGhhc2UgPj0gdGhpcy5tYXhQaGFzZXMpXG4gICAgKSB7XG4gICAgICB0aGlzLmFtYnVzaE1vZGFsT3BlbiA9IHRydWU7XG4gICAgICB0aGlzLmFjdGl2ZVdpemFyZElkID0gbnVsbDtcbiAgICAgIHRoaXMubGFzdEV2ZW50QmFubmVyID0gJ1RoZSBNb25nb2wgdmFuZ3VhcmQgZW50ZXJzIEFpbiBKYWx1dCBWYWxsZXkhIFRpbWUgdGhlIGFtYnVzaCBub3chJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIFJlc29sdmVzIHRoZSBBaW4gSmFsdXQgQW1idXNoIFRpbWluZyBDaGFsbGVuZ2UuXG4gICAqIGFjY3VyYWN5OiAwLjAgKG1pc3MpIHRvIDEuMCAocGVyZmVjdCBjZW50ZXIgb2YgUXV0dXoncyBjb3VudGVyLWNoYXJnZSB3aW5kb3cpLlxuICAgKi9cbiAgcHVibGljIHJlc29sdmVBbWJ1c2goYWNjdXJhY3k6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5hbWJ1c2hNb2RhbE9wZW4gPSBmYWxzZTtcblxuICAgIGNvbnN0IGNsYW1wZWRBY2MgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBhY2N1cmFjeSkpO1xuICAgIGNvbnN0IGZsYW5rU2VjdXJlID1cbiAgICAgIHRoaXMubmV1dHJhbGl0eSA+PSA0NSB8fCB0aGlzLmdhcnJpc29uZWROb2Rlcy5sZW5ndGggPj0gMTtcblxuICAgIC8vIENvbWJpbmVkIGJhdHRsZSByZWFkaW5lc3Mgc2NvcmVcbiAgICBjb25zdCBsb2dpc3RpY3NQb3dlciA9XG4gICAgICB0aGlzLnJlYWRpbmVzcyAqIDAuNDUgK1xuICAgICAgdGhpcy5mb3JhZ2UgKiAwLjIgK1xuICAgICAgdGhpcy5uZXV0cmFsaXR5ICogMC4yICtcbiAgICAgIChmbGFua1NlY3VyZSA/IDE1IDogMCk7XG5cbiAgICBjb25zdCB0aW1pbmdQb3dlciA9IGNsYW1wZWRBY2MgKiA1MDtcbiAgICBjb25zdCB0b3RhbEJhdHRsZVBvd2VyID0gbG9naXN0aWNzUG93ZXIgKyB0aW1pbmdQb3dlcjtcbiAgICB0aGlzLmFtYnVzaEJvbnVzID0gTWF0aC5yb3VuZCh0aW1pbmdQb3dlciAqIDQpO1xuXG4gICAgaWYgKHRvdGFsQmF0dGxlUG93ZXIgPj0gNjggJiYgY2xhbXBlZEFjYyA+PSAwLjM1KSB7XG4gICAgICB0aGlzLnNjb3JlICs9XG4gICAgICAgIDI1MCArXG4gICAgICAgIHRoaXMuYW1idXNoQm9udXMgK1xuICAgICAgICB0aGlzLmZvcmFnZSAqIDIgK1xuICAgICAgICB0aGlzLnJlYWRpbmVzcyAqIDIgK1xuICAgICAgICB0aGlzLmdhcnJpc29uZWROb2Rlcy5sZW5ndGggKiA2MDtcblxuICAgICAgY29uc3QgZ3JhZGUgPVxuICAgICAgICB0aGlzLnNjb3JlID49IDkwMCA/ICdTJyA6IHRoaXMuc2NvcmUgPj0gNzYwID8gJ0EnIDogdGhpcy5zY29yZSA+PSA2MjAgPyAnQicgOiAnQyc7XG5cbiAgICAgIGNvbnN0IHRpbWluZ1RleHQgPVxuICAgICAgICBjbGFtcGVkQWNjID49IDAuOFxuICAgICAgICAgID8gJ1RleHRib29rIEZlaWduZWQgUmV0cmVhdCEgQmFpYmFycyBsdXJlZCBLaXRidXFhIGRlZXAgaW50byB0aGUgdmFsbGV5LCBhbmQgUXV0dXogc2VhbGVkIHRoZSB0cmFwLidcbiAgICAgICAgICA6ICdTb2xpZCBWYWxsZXkgQW1idXNoISBXZWxsLXJlc3RlZCBob3JzZXMgYW5kIHN0ZWFkeSBjb2FzdGFsIGRpcGxvbWFjeSBjYXJyaWVkIHRoZSBkYXkgYXQgQWluIEphbHV0Lic7XG5cbiAgICAgIHRoaXMuZmluaXNoQ2FtcGFpZ24oJ3ZpY3RvcnknLCAnVmljdG9yeSBhdCBBaW4gSmFsdXQhJywgdGltaW5nVGV4dCwgZ3JhZGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmZpbmlzaENhbXBhaWduKFxuICAgICAgICAnZGVmZWF0JyxcbiAgICAgICAgJ0FtYnVzaCBTcHJ1bmcgVG9vIEVhcmx5IG9yIFdlYWsnLFxuICAgICAgICB0aGlzLnJlYWRpbmVzcyA8IDQwXG4gICAgICAgICAgPyAnWW91ciBjYXZhbHJ5IGFycml2ZWQgdG9vIGV4aGF1c3RlZCB0byBob2xkIHRoZSB2YWxsZXkgdHJhcC4gUmVzdCBhdCBoaWdoLXBhc3R1cmUgbm9kZXMgb3IgdHJhZGUgYXQgQWNyZSBiZWZvcmUgbGF1bmNoaW5nIHRoZSBhbWJ1c2guJ1xuICAgICAgICAgIDogJ1RoZSBhbWJ1c2ggdGltaW5nIG1pc3NlZCB0aGUgbmFycm93IHZhbGxleSB3aW5kb3csIGxldHRpbmcgdGhlIE1vbmdvbCB2YW5ndWFyZCByZWdyb3VwIG9uIG9wZW4gZ3JvdW5kLiBBaW0gaW5zaWRlIHRoZSBlbWVyYWxkLWdvbGQgem9uZSEnXG4gICAgICApO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaENhbXBhaWduKFxuICAgIG91dGNvbWU6ICd2aWN0b3J5JyB8ICdkZWZlYXQnLFxuICAgIHRpdGxlOiBzdHJpbmcsXG4gICAgcmVhc29uOiBzdHJpbmcsXG4gICAgZ3JhZGUgPSAnRCdcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5vdXRjb21lID0gb3V0Y29tZTtcbiAgICB0aGlzLm91dGNvbWVUaXRsZSA9IHRpdGxlO1xuICAgIHRoaXMub3V0Y29tZVJlYXNvbiA9IHJlYXNvbjtcbiAgICB0aGlzLm91dGNvbWVHcmFkZSA9IGdyYWRlO1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLmFjdGl2ZVdpemFyZElkID0gbnVsbDtcbiAgICB0aGlzLmFtYnVzaE1vZGFsT3BlbiA9IGZhbHNlO1xuICAgIHRoaXMubGFzdEV2ZW50QmFubmVyID0gdGl0bGU7XG4gICAgdGhpcy5lbWl0KCdzZngnLCBvdXRjb21lID09PSAndmljdG9yeScgPyAndmljdG9yeScgOiAnZGVmZWF0Jyk7XG4gIH1cblxuICBwcml2YXRlIGVtaXRTdGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQge1xuICBDUlVTQURFUl9FTkNMQVZFX1BPUyxcbiAgTU9OR09MX0FQUFJPQUNIX1BPSU5UUyxcbiAgUk9VVEVfTk9ERVMsXG59IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7IENhbXBhaWduU25hcHNob3QsIE5vZGVJZCB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IENhbXBhaWduRW5naW5lIH0gZnJvbSAnLi4vZ2FtZS9DYW1wYWlnblN0YXRlJztcblxuaW50ZXJmYWNlIE5vZGVWaXN1YWwge1xuICBpZDogTm9kZUlkO1xuICBpbmRleDogbnVtYmVyO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIG9hc2lzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGxhYmVsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcGFzdHVyZVRhZzogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgZW5naW5lITogQ2FtcGFpZ25FbmdpbmU7XG4gIHByaXZhdGUgb25TY2VuZVJlYWR5PzogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIG1hcEltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHJvdXRlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZHVzdEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgbm9kZVZpc3VhbHM6IE5vZGVWaXN1YWxbXSA9IFtdO1xuICBwcml2YXRlIG1hbWx1a01haW4hOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgbWFtbHVrVmFuZ3VhcmQhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgbW9uZ29sVmFuZ3VhcmQhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY3J1c2FkZXJFbmNsYXZlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNydXNhZGVyQmFkZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBtb25nb2xCYWRnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgZ2Fycmlzb25TcHJpdGVzID0gbmV3IE1hcDxOb2RlSWQsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcblxuICBwcml2YXRlIGR1c3RQYXJ0aWNsZXM6IEFycmF5PHtcbiAgICB4OiBudW1iZXI7XG4gICAgeTogbnVtYmVyO1xuICAgIHZ4OiBudW1iZXI7XG4gICAgdnk6IG51bWJlcjtcbiAgICByOiBudW1iZXI7XG4gICAgYWxwaGE6IG51bWJlcjtcbiAgfT4gPSBbXTtcblxuICBwcml2YXRlIG1hcFJlY3QgPSB7IHg6IDAsIHk6IDAsIHdpZHRoOiAxMjgwLCBoZWlnaHQ6IDcyMCwgc2NhbGU6IDEgfTtcbiAgcHJpdmF0ZSBzaW1DbG9jayA9IDA7XG4gIHByaXZhdGUgbGF0ZXN0U25hcHNob3QhOiBDYW1wYWlnblNuYXBzaG90O1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG4gIHByaXZhdGUgc3RhdGVMaXN0ZW5lcj86IChzbmFwOiBDYW1wYWlnblNuYXBzaG90KSA9PiB2b2lkO1xuICBwcml2YXRlIG1vdmVMaXN0ZW5lcj86IChmcm9tSWR4OiBudW1iZXIsIHRvSWR4OiBudW1iZXIsIHJhcGlkOiBib29sZWFuKSA9PiB2b2lkO1xuICBwcml2YXRlIGdhcnJpc29uTGlzdGVuZXI/OiAobm9kZUlkOiBOb2RlSWQpID0+IHZvaWQ7XG4gIHByaXZhdGUgZmVlZGJhY2tMaXN0ZW5lcj86IChub2RlSWQ6IE5vZGVJZCwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRFbmdpbmUoZW5naW5lOiBDYW1wYWlnbkVuZ2luZSwgb25SZWFkeT86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLmVuZ2luZSA9IGVuZ2luZTtcbiAgICB0aGlzLm9uU2NlbmVSZWFkeSA9IG9uUmVhZHk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2xldmFudF9tYXAnLCAnYXNzZXRzL2JhY2tncm91bmRzL2xldmFudF9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYW1sdWtfbWFpbicsICdhc3NldHMvc3ByaXRlcy9tYW1sdWtfbWFpbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21hbWx1a192YW5ndWFyZCcsICdhc3NldHMvc3ByaXRlcy9tYW1sdWtfdmFuZ3VhcmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYW1sdWtfZ2Fycmlzb24nLCAnYXNzZXRzL3Nwcml0ZXMvbWFtbHVrX2dhcnJpc29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbW9uZ29sX3Zhbmd1YXJkJywgJ2Fzc2V0cy9zcHJpdGVzL21vbmdvbF92YW5ndWFyZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NydXNhZGVyX2Vudm95JywgJ2Fzc2V0cy9zcHJpdGVzL2NydXNhZGVyX2Vudm95LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGFzdHVyZV9vYXNpcycsICdhc3NldHMvc3ByaXRlcy9wYXN0dXJlX29hc2lzLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLm5vZGVWaXN1YWxzID0gW107XG4gICAgdGhpcy5nYXJyaXNvblNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLnNpbUNsb2NrID0gMDtcblxuICAgIC8vIDEuIEZ1bGwtYmxlZWQgTGV2YW50aW5lIGNhbXBhaWduIG1hcFxuICAgIHRoaXMubWFwSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbGV2YW50X21hcCcpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBSb3V0ZSBsaW5lcyAmIHN1YnRsZSB0ZXJyYWluIGhpZ2hsaWdodHNcbiAgICB0aGlzLnJvdXRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuXG4gICAgLy8gMy4gRHJpZnRpbmcgd2FybSBkZXNlcnQgZHVzdCBwYXJ0aWNsZXMgKGxpZ2h0d2VpZ2h0LCBtb2JpbGUtc2FmZSlcbiAgICB0aGlzLmR1c3RHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5kdXN0UGFydGljbGVzID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogMjYgfSwgKCkgPT4gKHtcbiAgICAgIHg6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCAxKSxcbiAgICAgIHk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCAxKSxcbiAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4wMDgsIDAuMDIpLFxuICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMC4wMDQsIDAuMDA0KSxcbiAgICAgIHI6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxLjQsIDMuMiksXG4gICAgICBhbHBoYTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMTQsIDAuMzQpLFxuICAgIH0pKTtcblxuICAgIC8vIDQuIENydXNhZGVyIENvYXN0YWwgRW5jbGF2ZSAoQWNyZSlcbiAgICB0aGlzLmNydXNhZGVyRW5jbGF2ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ2NydXNhZGVyX2Vudm95JylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjY1KVxuICAgICAgLnNldERlcHRoKDYpO1xuXG4gICAgdGhpcy5jcnVzYWRlckJhZGdlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdBY3JlIEVuY2xhdmUnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjMmExYzEyJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNTAsIDI0MCwgMjE0LCAwLjkyKScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKVxuICAgICAgLnNldERlcHRoKDEyKTtcblxuICAgIC8vIDUuIEludGVyYWN0aXZlIENhbXBhaWduIFJvdXRlIE5vZGVzXG4gICAgZm9yIChjb25zdCBub2RlIG9mIFJPVVRFX05PREVTKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoNyk7XG5cbiAgICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMjgsIDB4MWU4MjVmLCAwLjIyKTtcbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIDE4LCAweGY2ZWNkNiwgMC45NSlcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4OWM2ZjIxLCAxKTtcblxuICAgICAgY29uc3Qgb2FzaXMgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoMjAsIC0xNCwgJ3Bhc3R1cmVfb2FzaXMnKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAuc2V0U2NhbGUoMC4xNik7XG5cbiAgICAgIGNvbnN0IGxhYmVsQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIDI2LCA5OCwgMjIsIDB4MmExYzEyLCAwLjg2KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMS41LCAweGUzYjI0YywgMC45KTtcblxuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAyNiwgbm9kZS5zaG9ydE5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZkZjVlNCcsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb25zdCBwYXN0dXJlVGFnID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgNDQsIGAke25vZGUucGFzdHVyZUNhcGFjaXR5fSUgUGFzdHVyZWAsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBub2RlLnBhc3R1cmVDYXBhY2l0eSA8IDUwID8gJyNmZmQyOWQnIDogJyNiOWYwZDgnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMzIsIDIyLCAxNCwgMC43OCknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbZ2xvdywgcmluZywgb2FzaXMsIGxhYmVsQmcsIGxhYmVsLCBwYXN0dXJlVGFnXSk7XG5cbiAgICAgIC8vIE1ha2Ugbm9kZSB0YXBwYWJsZS9jbGlja2FibGUgd2l0aCBnZW5lcm91cyA0NHB4KyBoaXQgYXJlYVxuICAgICAgcmluZy5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUsIGhpdEFyZWE6IG5ldyBQaGFzZXIuR2VvbS5DaXJjbGUoMCwgMCwgMzIpLCBoaXRBcmVhQ2FsbGJhY2s6IFBoYXNlci5HZW9tLkNpcmNsZS5Db250YWlucyB9KTtcbiAgICAgIHJpbmcub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5lbmdpbmUpIHtcbiAgICAgICAgICB0aGlzLmVuZ2luZS5zZWxlY3ROb2RlKG5vZGUuaW5kZXgpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5ub2RlVmlzdWFscy5wdXNoKHtcbiAgICAgICAgaWQ6IG5vZGUuaWQsXG4gICAgICAgIGluZGV4OiBub2RlLmluZGV4LFxuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIHJpbmcsXG4gICAgICAgIGdsb3csXG4gICAgICAgIG9hc2lzLFxuICAgICAgICBsYWJlbEJnLFxuICAgICAgICBsYWJlbCxcbiAgICAgICAgcGFzdHVyZVRhZyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDYuIEVtZXJhbGQtYW5kLUdvbGQgTWFtbHVrIFVuaXQgQmxvY2tzIChNYWluIEZvcmNlICYgVmFuZ3VhcmQpXG4gICAgdGhpcy5tYW1sdWtNYWluID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnbWFtbHVrX21haW4nKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNylcbiAgICAgIC5zZXREZXB0aCgxNCk7XG5cbiAgICB0aGlzLm1hbWx1a1Zhbmd1YXJkID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnbWFtbHVrX3Zhbmd1YXJkJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjY1KVxuICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgIC8vIDcuIE1vbmdvbCBWYW5ndWFyZCBNYXJrZXJcbiAgICB0aGlzLm1vbmdvbFZhbmd1YXJkID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnbW9uZ29sX3Zhbmd1YXJkJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjcpXG4gICAgICAuc2V0RGVwdGgoMTQpO1xuXG4gICAgdGhpcy5tb25nb2xCYWRnZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnTW9uZ29sIFZhbmd1YXJkJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTVlNScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTMwLCAyOCwgMzAsIDAuOSknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgIC5zZXREZXB0aCgxNik7XG5cbiAgICAvLyBCaW5kIGVuZ2luZSBsaXN0ZW5lcnNcbiAgICBpZiAodGhpcy5lbmdpbmUpIHtcbiAgICAgIHRoaXMubGF0ZXN0U25hcHNob3QgPSB0aGlzLmVuZ2luZS5nZXRTbmFwc2hvdCgpO1xuXG4gICAgICB0aGlzLnN0YXRlTGlzdGVuZXIgPSAoc25hcCkgPT4ge1xuICAgICAgICB0aGlzLmxhdGVzdFNuYXBzaG90ID0gc25hcDtcbiAgICAgICAgdGhpcy5zeW5jVmlzdWFscyhzbmFwLCBmYWxzZSk7XG4gICAgICB9O1xuICAgICAgdGhpcy5tb3ZlTGlzdGVuZXIgPSAoX2Zyb20sIF90bywgcmFwaWQpID0+IHtcbiAgICAgICAgdGhpcy5hbmltYXRlQXJteU1hcmNoKHJhcGlkKTtcbiAgICAgIH07XG4gICAgICB0aGlzLmdhcnJpc29uTGlzdGVuZXIgPSAobm9kZUlkKSA9PiB7XG4gICAgICAgIHRoaXMuc3Bhd25HYXJyaXNvbkF0KG5vZGVJZCk7XG4gICAgICB9O1xuICAgICAgdGhpcy5mZWVkYmFja0xpc3RlbmVyID0gKG5vZGVJZCwgdGV4dCwgY29sb3IpID0+IHtcbiAgICAgICAgdGhpcy5zaG93RmxvYXRpbmdGZWVkYmFjayhub2RlSWQsIHRleHQsIGNvbG9yKTtcbiAgICAgIH07XG5cbiAgICAgIHRoaXMuZW5naW5lLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlTGlzdGVuZXIpO1xuICAgICAgdGhpcy5lbmdpbmUub24oJ2FybXlNb3ZlZCcsIHRoaXMubW92ZUxpc3RlbmVyKTtcbiAgICAgIHRoaXMuZW5naW5lLm9uKCdnYXJyaXNvblBsYWNlZCcsIHRoaXMuZ2Fycmlzb25MaXN0ZW5lcik7XG4gICAgICB0aGlzLmVuZ2luZS5vbignZmVlZGJhY2snLCB0aGlzLmZlZWRiYWNrTGlzdGVuZXIpO1xuICAgIH1cblxuICAgIC8vIFJlc3BvbnNpdmUgbGF5b3V0XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dE1hcChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgdGhpcy5sYXlvdXRNYXAodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgaWYgKHRoaXMubGF0ZXN0U25hcHNob3QpIHtcbiAgICAgIHRoaXMuc3luY1Zpc3VhbHModGhpcy5sYXRlc3RTbmFwc2hvdCwgdHJ1ZSk7XG4gICAgfVxuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuZW5naW5lKSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXRlTGlzdGVuZXIpIHRoaXMuZW5naW5lLm9mZignc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZUxpc3RlbmVyKTtcbiAgICAgICAgaWYgKHRoaXMubW92ZUxpc3RlbmVyKSB0aGlzLmVuZ2luZS5vZmYoJ2FybXlNb3ZlZCcsIHRoaXMubW92ZUxpc3RlbmVyKTtcbiAgICAgICAgaWYgKHRoaXMuZ2Fycmlzb25MaXN0ZW5lcikgdGhpcy5lbmdpbmUub2ZmKCdnYXJyaXNvblBsYWNlZCcsIHRoaXMuZ2Fycmlzb25MaXN0ZW5lcik7XG4gICAgICAgIGlmICh0aGlzLmZlZWRiYWNrTGlzdGVuZXIpIHRoaXMuZW5naW5lLm9mZignZmVlZGJhY2snLCB0aGlzLmZlZWRiYWNrTGlzdGVuZXIpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5vblNjZW5lUmVhZHk/LigpO1xuICB9XG5cbiAgcHVibGljIGdldEFybXlXb3JsZFBvc2l0aW9uKCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IE1hdGgucm91bmQodGhpcy5tYW1sdWtNYWluPy54ID8/IDApLFxuICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLm1hbWx1a01haW4/LnkgPz8gMCksXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltQ2xvY2sgKz0gZHRTZWNvbmRzO1xuXG4gICAgLy8gR2VudGxlIHB1bHNlIG9uIGFjdGl2ZSBub2RlIGdsb3cgJiB1bml0IGJyZWF0aGluZ1xuICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAzLjIpICogMC4xO1xuICAgIGNvbnN0IGFjdGl2ZUlkeCA9IHRoaXMubGF0ZXN0U25hcHNob3Q/LmN1cnJlbnROb2RlSW5kZXggPz8gMDtcbiAgICBjb25zdCBzZWxlY3RlZElkeCA9IHRoaXMubGF0ZXN0U25hcHNob3Q/LnNlbGVjdGVkTm9kZUluZGV4ID8/IDA7XG5cbiAgICBmb3IgKGNvbnN0IG52IG9mIHRoaXMubm9kZVZpc3VhbHMpIHtcbiAgICAgIGlmIChudi5pbmRleCA9PT0gYWN0aXZlSWR4KSB7XG4gICAgICAgIG52Lmdsb3cuc2V0U2NhbGUocHVsc2UgKiAxLjE4KTtcbiAgICAgICAgbnYuZ2xvdy5zZXRBbHBoYSgwLjM2KTtcbiAgICAgIH0gZWxzZSBpZiAobnYuaW5kZXggPT09IHNlbGVjdGVkSWR4KSB7XG4gICAgICAgIG52Lmdsb3cuc2V0U2NhbGUocHVsc2UpO1xuICAgICAgICBudi5nbG93LnNldEFscGhhKDAuMjYpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbnYuZ2xvdy5zZXRTY2FsZSgwLjg1KTtcbiAgICAgICAgbnYuZ2xvdy5zZXRBbHBoYSgwLjEyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgZmxvYXRpbmcgbW90aW9uIG9uIGR1c3QgbW90ZXNcbiAgICB0aGlzLmR1c3RHcmFwaGljcy5jbGVhcigpO1xuICAgIGNvbnN0IHsgeCwgeSwgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5tYXBSZWN0O1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLmR1c3RQYXJ0aWNsZXMpIHtcbiAgICAgIHAueCArPSBwLnZ4ICogZHRTZWNvbmRzO1xuICAgICAgcC55ICs9IHAudnkgKiBkdFNlY29uZHM7XG4gICAgICBpZiAocC54ID4gMS4wMikgcC54ID0gLTAuMDI7XG4gICAgICBpZiAocC55IDwgLTAuMDIpIHAueSA9IDEuMDI7XG4gICAgICBpZiAocC55ID4gMS4wMikgcC55ID0gLTAuMDI7XG5cbiAgICAgIGNvbnN0IHB4ID0geCAtIHdpZHRoIC8gMiArIHAueCAqIHdpZHRoO1xuICAgICAgY29uc3QgcHkgPSB5IC0gaGVpZ2h0IC8gMiArIHAueSAqIGhlaWdodDtcbiAgICAgIHRoaXMuZHVzdEdyYXBoaWNzLmZpbGxTdHlsZSgweGY5ZTViYywgcC5hbHBoYSk7XG4gICAgICB0aGlzLmR1c3RHcmFwaGljcy5maWxsQ2lyY2xlKHB4LCBweSwgcC5yKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gIH1cblxuICBwcml2YXRlIHV2VG9TY3JlZW4odTogbnVtYmVyLCB2OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcFJlY3QueCAtIHRoaXMubWFwUmVjdC53aWR0aCAvIDIgKyB1ICogdGhpcy5tYXBSZWN0LndpZHRoLFxuICAgICAgeTogdGhpcy5tYXBSZWN0LnkgLSB0aGlzLm1hcFJlY3QuaGVpZ2h0IC8gMiArIHYgKiB0aGlzLm1hcFJlY3QuaGVpZ2h0LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGxheW91dE1hcCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdGV4VyA9IDIwNDg7XG4gICAgY29uc3QgdGV4SCA9IDEwMjQ7XG4gICAgY29uc3QgbWFwQXNwZWN0ID0gdGV4VyAvIHRleEg7XG4gICAgY29uc3Qgdmlld0FzcGVjdCA9IHZpZXdXIC8gTWF0aC5tYXgoMSwgdmlld0gpO1xuXG4gICAgLy8gQ292ZXIgdmlld3BvcnQgY2xlYW5seSBvbiBkZXNrdG9wL2xhbmRzY2FwZTsgb24gbmFycm93IHBvcnRyYWl0IHNob3cgYmFsYW5jZWQgZnJhbWluZyBjZW50ZXJlZCBvbiB0aGUgTGV2YW50aW5lIGNvcnJpZG9yXG4gICAgbGV0IGRyYXdXOiBudW1iZXI7XG4gICAgbGV0IGRyYXdIOiBudW1iZXI7XG4gICAgbGV0IGNlbnRlclggPSB2aWV3VyAvIDI7XG4gICAgbGV0IGNlbnRlclkgPSB2aWV3SCAvIDI7XG5cbiAgICBpZiAodmlld0FzcGVjdCA+PSAxLjE1KSB7XG4gICAgICAvLyBMYW5kc2NhcGUgLyBEZXNrdG9wOiBmdWxsLWJsZWVkIGNvdmVyIHNjYWxlXG4gICAgICBjb25zdCBzY2FsZSA9IE1hdGgubWF4KHZpZXdXIC8gdGV4Vywgdmlld0ggLyB0ZXhIKSAqIDEuMDM7XG4gICAgICBkcmF3VyA9IHRleFcgKiBzY2FsZTtcbiAgICAgIGRyYXdIID0gdGV4SCAqIHNjYWxlO1xuICAgICAgY2VudGVyWSA9IHZpZXdIICogMC41O1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBQb3J0cmFpdCBwaG9uZTogZnVsbC1ibGVlZCBjb3ZlciBjZW50ZXJlZCBzbGlnaHRseSB0b3dhcmQgdGhlIFNpbmFpLUxldmFudCBjb3JyaWRvclxuICAgICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1heCgodmlld1cgKiAxLjQ1KSAvIHRleFcsICh2aWV3SCAqIDEuMDQpIC8gdGV4SCk7XG4gICAgICBkcmF3VyA9IHRleFcgKiBzY2FsZTtcbiAgICAgIGRyYXdIID0gdGV4SCAqIHNjYWxlO1xuICAgICAgY2VudGVyWCA9IHZpZXdXICogMC40NDtcbiAgICAgIGNlbnRlclkgPSB2aWV3SCAqIDAuNTtcbiAgICB9XG5cbiAgICB0aGlzLm1hcFJlY3QgPSB7XG4gICAgICB4OiBjZW50ZXJYLFxuICAgICAgeTogY2VudGVyWSxcbiAgICAgIHdpZHRoOiBkcmF3VyxcbiAgICAgIGhlaWdodDogZHJhd0gsXG4gICAgICBzY2FsZTogZHJhd1cgLyB0ZXhXLFxuICAgIH07XG5cbiAgICB0aGlzLm1hcEltYWdlLnNldFBvc2l0aW9uKGNlbnRlclgsIGNlbnRlclkpLnNldERpc3BsYXlTaXplKGRyYXdXLCBkcmF3SCk7XG5cbiAgICBjb25zdCB0b2tlblNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4odmlld1csIHZpZXdIKSAvIDIyMDAsIDAuMTgsIDAuMzQpO1xuXG4gICAgLy8gUG9zaXRpb24gQ3J1c2FkZXIgZW5jbGF2ZVxuICAgIGNvbnN0IGNyUG9zID0gdGhpcy51dlRvU2NyZWVuKENSVVNBREVSX0VOQ0xBVkVfUE9TLnUsIENSVVNBREVSX0VOQ0xBVkVfUE9TLnYpO1xuICAgIHRoaXMuY3J1c2FkZXJFbmNsYXZlLnNldFBvc2l0aW9uKGNyUG9zLngsIGNyUG9zLnkpLnNldFNjYWxlKHRva2VuU2NhbGUgKiAwLjg4KTtcbiAgICB0aGlzLmNydXNhZGVyQmFkZ2Uuc2V0UG9zaXRpb24oY3JQb3MueCwgY3JQb3MueSArIDIyKTtcblxuICAgIC8vIFBvc2l0aW9uIFJvdXRlIE5vZGVzXG4gICAgZm9yIChjb25zdCBudiBvZiB0aGlzLm5vZGVWaXN1YWxzKSB7XG4gICAgICBjb25zdCBub2RlID0gUk9VVEVfTk9ERVNbbnYuaW5kZXhdO1xuICAgICAgY29uc3QgcG9zID0gdGhpcy51dlRvU2NyZWVuKG5vZGUudSwgbm9kZS52KTtcbiAgICAgIG52LmNvbnRhaW5lci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgICAgbnYub2FzaXMuc2V0U2NhbGUodG9rZW5TY2FsZSAqIDAuNTYpO1xuICAgIH1cblxuICAgIC8vIFNjYWxlIGFybXkgJiBNb25nb2wgdG9rZW5zXG4gICAgdGhpcy5tYW1sdWtNYWluLnNldFNjYWxlKHRva2VuU2NhbGUgKiAxLjA1KTtcbiAgICB0aGlzLm1hbWx1a1Zhbmd1YXJkLnNldFNjYWxlKHRva2VuU2NhbGUgKiAwLjgyKTtcbiAgICB0aGlzLm1vbmdvbFZhbmd1YXJkLnNldFNjYWxlKHRva2VuU2NhbGUgKiAwLjk2KTtcblxuICAgIC8vIFJlcG9zaXRpb24gc3RhdGlvbmVkIGdhcnJpc29uc1xuICAgIGZvciAoY29uc3QgW25vZGVJZCwgc3ByaXRlXSBvZiB0aGlzLmdhcnJpc29uU3ByaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IG5vZGUgPSBST1VURV9OT0RFUy5maW5kKChuKSA9PiBuLmlkID09PSBub2RlSWQpO1xuICAgICAgaWYgKG5vZGUpIHtcbiAgICAgICAgY29uc3QgcG9zID0gdGhpcy51dlRvU2NyZWVuKG5vZGUudSwgbm9kZS52KTtcbiAgICAgICAgc3ByaXRlLnNldFBvc2l0aW9uKHBvcy54IC0gMzYsIHBvcy55IC0gMTApLnNldFNjYWxlKHRva2VuU2NhbGUgKiAwLjc1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnJlZHJhd1JvdXRlTGluZXMoKTtcbiAgICBpZiAodGhpcy5sYXRlc3RTbmFwc2hvdCkge1xuICAgICAgdGhpcy5zeW5jVmlzdWFscyh0aGlzLmxhdGVzdFNuYXBzaG90LCB0cnVlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd1JvdXRlTGluZXMoKTogdm9pZCB7XG4gICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmNsZWFyKCk7XG4gICAgY29uc3QgY3VycmVudElkeCA9IHRoaXMubGF0ZXN0U25hcHNob3Q/LmN1cnJlbnROb2RlSW5kZXggPz8gMDtcblxuICAgIC8vIERyYXcgTWFtbHVrIGNhbXBhaWduIHJvdXRlIHNlZ21lbnRzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBST1VURV9OT0RFUy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnV2VG9TY3JlZW4oUk9VVEVfTk9ERVNbaV0udSwgUk9VVEVfTk9ERVNbaV0udik7XG4gICAgICBjb25zdCBiID0gdGhpcy51dlRvU2NyZWVuKFJPVVRFX05PREVTW2kgKyAxXS51LCBST1VURV9OT0RFU1tpICsgMV0udik7XG4gICAgICBjb25zdCBjb21wbGV0ZWQgPSBpIDwgY3VycmVudElkeDtcblxuICAgICAgLy8gRGFyayBvdXRsaW5lIGZvciBoaWdoIG1hcCBsZWdpYmlsaXR5XG4gICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZVN0eWxlKGNvbXBsZXRlZCA/IDcgOiA1LCAweDJhMWMxMiwgMC41NSk7XG4gICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZUJldHdlZW4oYS54LCBhLnksIGIueCwgYi55KTtcblxuICAgICAgLy8gRW1lcmFsZC1nb2xkIGNvbXBsZXRlZCBwYXRoIHZzIHdhcm0gc2FuZHN0b25lIGRhc2hlZC1mZWVsIHVwY29taW5nIHBhdGhcbiAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lU3R5bGUoY29tcGxldGVkID8gNCA6IDMsIGNvbXBsZXRlZCA/IDB4MWU4MjVmIDogMHhlM2IyNGMsIGNvbXBsZXRlZCA/IDAuOTUgOiAwLjgpO1xuICAgICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmxpbmVCZXR3ZWVuKGEueCwgYS55LCBiLngsIGIueSk7XG4gICAgfVxuXG4gICAgLy8gRHJhdyBNb25nb2wgYXBwcm9hY2ggZGFzaGVkIGxpbmUgZnJvbSBEYW1hc2N1cyB0byBBaW4gSmFsdXRcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IE1PTkdPTF9BUFBST0FDSF9QT0lOVFMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy51dlRvU2NyZWVuKE1PTkdPTF9BUFBST0FDSF9QT0lOVFNbaV0udSwgTU9OR09MX0FQUFJPQUNIX1BPSU5UU1tpXS52KTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLnV2VG9TY3JlZW4oTU9OR09MX0FQUFJPQUNIX1BPSU5UU1tpICsgMV0udSwgTU9OR09MX0FQUFJPQUNIX1BPSU5UU1tpICsgMV0udik7XG4gICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZVN0eWxlKDMsIDB4OWUyYTJiLCAwLjY1KTtcbiAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lQmV0d2VlbihhLngsIGEueSwgYi54LCBiLnkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY1Zpc3VhbHMoc25hcDogQ2FtcGFpZ25TbmFwc2hvdCwgaW5zdGFudDogYm9vbGVhbik6IHZvaWQge1xuICAgIC8vIFVwZGF0ZSBub2RlIHJpbmcgY29sb3JzXG4gICAgZm9yIChjb25zdCBudiBvZiB0aGlzLm5vZGVWaXN1YWxzKSB7XG4gICAgICBjb25zdCBpc0N1cnJlbnQgPSBudi5pbmRleCA9PT0gc25hcC5jdXJyZW50Tm9kZUluZGV4O1xuICAgICAgY29uc3QgaXNWaXNpdGVkID0gbnYuaW5kZXggPCBzbmFwLmN1cnJlbnROb2RlSW5kZXg7XG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gbnYuaW5kZXggPT09IHNuYXAuc2VsZWN0ZWROb2RlSW5kZXg7XG5cbiAgICAgIGlmIChpc0N1cnJlbnQpIHtcbiAgICAgICAgbnYucmluZy5zZXRGaWxsU3R5bGUoMHgxNDYzNDgsIDEpLnNldFN0cm9rZVN0eWxlKDMuNSwgMHhlM2IyNGMsIDEpO1xuICAgICAgfSBlbHNlIGlmIChpc1Zpc2l0ZWQpIHtcbiAgICAgICAgbnYucmluZy5zZXRGaWxsU3R5bGUoMHhkN2VmZTUsIDEpLnNldFN0cm9rZVN0eWxlKDMsIDB4MTQ2MzQ4LCAxKTtcbiAgICAgIH0gZWxzZSBpZiAoaXNTZWxlY3RlZCkge1xuICAgICAgICBudi5yaW5nLnNldEZpbGxTdHlsZSgweGZmZjVkYywgMSkuc2V0U3Ryb2tlU3R5bGUoMy41LCAweGM2OTIyYywgMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBudi5yaW5nLnNldEZpbGxTdHlsZSgweGY2ZWNkNiwgMC45Mikuc2V0U3Ryb2tlU3R5bGUoMi41LCAweDljNmYyMSwgMC45KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDbGVhciBzdGFsZSBnYXJyaXNvbiBzcHJpdGVzIG9uIHJlc3RhcnRcbiAgICBmb3IgKGNvbnN0IFtub2RlSWQsIHNwcml0ZV0gb2YgdGhpcy5nYXJyaXNvblNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIXNuYXAuZ2Fycmlzb25lZE5vZGVzLmluY2x1ZGVzKG5vZGVJZCkpIHtcbiAgICAgICAgc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5nYXJyaXNvblNwcml0ZXMuZGVsZXRlKG5vZGVJZCk7XG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3Qgbm9kZUlkIG9mIHNuYXAuZ2Fycmlzb25lZE5vZGVzKSB7XG4gICAgICBpZiAoIXRoaXMuZ2Fycmlzb25TcHJpdGVzLmhhcyhub2RlSWQpKSB7XG4gICAgICAgIHRoaXMuc3Bhd25HYXJyaXNvbkF0KG5vZGVJZCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUG9zaXRpb24gTWFtbHVrIE1haW4gRm9yY2UgJiBWYW5ndWFyZFxuICAgIGNvbnN0IG5vZGUgPSBST1VURV9OT0RFU1tzbmFwLmN1cnJlbnROb2RlSW5kZXhdO1xuICAgIGNvbnN0IG1haW5UYXJnZXQgPSB0aGlzLnV2VG9TY3JlZW4obm9kZS51LCBub2RlLnYpO1xuICAgIGNvbnN0IG5leHROb2RlID0gUk9VVEVfTk9ERVNbTWF0aC5taW4oUk9VVEVfTk9ERVMubGVuZ3RoIC0gMSwgc25hcC5jdXJyZW50Tm9kZUluZGV4ICsgMSldO1xuICAgIGNvbnN0IHZhbmd1YXJkVSA9XG4gICAgICBzbmFwLmN1cnJlbnROb2RlSW5kZXggPCBST1VURV9OT0RFUy5sZW5ndGggLSAxXG4gICAgICAgID8gUGhhc2VyLk1hdGguTGluZWFyKG5vZGUudSwgbmV4dE5vZGUudSwgMC4zMilcbiAgICAgICAgOiBub2RlLnUgKyAwLjAyNTtcbiAgICBjb25zdCB2YW5ndWFyZFYgPVxuICAgICAgc25hcC5jdXJyZW50Tm9kZUluZGV4IDwgUk9VVEVfTk9ERVMubGVuZ3RoIC0gMVxuICAgICAgICA/IFBoYXNlci5NYXRoLkxpbmVhcihub2RlLnYsIG5leHROb2RlLnYsIDAuMzIpXG4gICAgICAgIDogbm9kZS52IC0gMC4wMTU7XG4gICAgY29uc3QgdmFuZ3VhcmRUYXJnZXQgPSB0aGlzLnV2VG9TY3JlZW4odmFuZ3VhcmRVLCB2YW5ndWFyZFYpO1xuXG4gICAgaWYgKGluc3RhbnQpIHtcbiAgICAgIHRoaXMubWFtbHVrTWFpbi5zZXRQb3NpdGlvbihtYWluVGFyZ2V0LngsIG1haW5UYXJnZXQueSAtIDEwKTtcbiAgICAgIHRoaXMubWFtbHVrVmFuZ3VhcmQuc2V0UG9zaXRpb24odmFuZ3VhcmRUYXJnZXQueCwgdmFuZ3VhcmRUYXJnZXQueSAtIDgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB0aGlzLm1hbWx1a01haW4sXG4gICAgICAgIHg6IG1haW5UYXJnZXQueCxcbiAgICAgICAgeTogbWFpblRhcmdldC55IC0gMTAsXG4gICAgICAgIGR1cmF0aW9uOiA0MjAsXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogdGhpcy5tYW1sdWtWYW5ndWFyZCxcbiAgICAgICAgeDogdmFuZ3VhcmRUYXJnZXQueCxcbiAgICAgICAgeTogdmFuZ3VhcmRUYXJnZXQueSAtIDgsXG4gICAgICAgIGR1cmF0aW9uOiAzNjAsXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFBvc2l0aW9uIE1vbmdvbCBWYW5ndWFyZCBhbG9uZyBhcHByb2FjaCBwYXRoIGJhc2VkIG9uIG1vbmdvbFBoYXNlc0F3YXlcbiAgICBjb25zdCBwcm9ncmVzcyA9IFBoYXNlci5NYXRoLkNsYW1wKDEgLSBzbmFwLm1vbmdvbFBoYXNlc0F3YXkgLyA3LCAwLCAxKTtcbiAgICBjb25zdCBpZHhGbG9hdCA9IHByb2dyZXNzICogKE1PTkdPTF9BUFBST0FDSF9QT0lOVFMubGVuZ3RoIC0gMSk7XG4gICAgY29uc3QgaTAgPSBNYXRoLmZsb29yKGlkeEZsb2F0KTtcbiAgICBjb25zdCBpMSA9IE1hdGgubWluKE1PTkdPTF9BUFBST0FDSF9QT0lOVFMubGVuZ3RoIC0gMSwgaTAgKyAxKTtcbiAgICBjb25zdCB0ID0gaWR4RmxvYXQgLSBpMDtcbiAgICBjb25zdCBtdSA9IFBoYXNlci5NYXRoLkxpbmVhcihNT05HT0xfQVBQUk9BQ0hfUE9JTlRTW2kwXS51LCBNT05HT0xfQVBQUk9BQ0hfUE9JTlRTW2kxXS51LCB0KTtcbiAgICBjb25zdCBtdiA9IFBoYXNlci5NYXRoLkxpbmVhcihNT05HT0xfQVBQUk9BQ0hfUE9JTlRTW2kwXS52LCBNT05HT0xfQVBQUk9BQ0hfUE9JTlRTW2kxXS52LCB0KTtcbiAgICBjb25zdCBtUG9zID0gdGhpcy51dlRvU2NyZWVuKG11LCBtdik7XG5cbiAgICBpZiAoaW5zdGFudCkge1xuICAgICAgdGhpcy5tb25nb2xWYW5ndWFyZC5zZXRQb3NpdGlvbihtUG9zLngsIG1Qb3MueSAtIDgpO1xuICAgICAgdGhpcy5tb25nb2xCYWRnZS5zZXRQb3NpdGlvbihtUG9zLngsIG1Qb3MueSArIDE4KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogdGhpcy5tb25nb2xWYW5ndWFyZCxcbiAgICAgICAgeDogbVBvcy54LFxuICAgICAgICB5OiBtUG9zLnkgLSA4LFxuICAgICAgICBkdXJhdGlvbjogNDYwLFxuICAgICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB0aGlzLm1vbmdvbEJhZGdlLFxuICAgICAgICB4OiBtUG9zLngsXG4gICAgICAgIHk6IG1Qb3MueSArIDE4LFxuICAgICAgICBkdXJhdGlvbjogNDYwLFxuICAgICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWRyYXdSb3V0ZUxpbmVzKCk7XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVBcm15TWFyY2gocmFwaWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogW3RoaXMubWFtbHVrTWFpbiwgdGhpcy5tYW1sdWtWYW5ndWFyZF0sXG4gICAgICBzY2FsZVg6IHRoaXMubWFtbHVrTWFpbi5zY2FsZVggKiAocmFwaWQgPyAxLjE4IDogMS4xKSxcbiAgICAgIHNjYWxlWTogdGhpcy5tYW1sdWtNYWluLnNjYWxlWSAqIChyYXBpZCA/IDEuMTggOiAxLjEpLFxuICAgICAgZHVyYXRpb246IDE2MCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25HYXJyaXNvbkF0KG5vZGVJZDogTm9kZUlkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZ2Fycmlzb25TcHJpdGVzLmhhcyhub2RlSWQpKSByZXR1cm47XG4gICAgY29uc3Qgbm9kZSA9IFJPVVRFX05PREVTLmZpbmQoKG4pID0+IG4uaWQgPT09IG5vZGVJZCk7XG4gICAgaWYgKCFub2RlKSByZXR1cm47XG4gICAgY29uc3QgcG9zID0gdGhpcy51dlRvU2NyZWVuKG5vZGUudSwgbm9kZS52KTtcbiAgICBjb25zdCB0b2tlblNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoXG4gICAgICBNYXRoLm1pbih0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCkgLyAyMjAwLFxuICAgICAgMC4xOCxcbiAgICAgIDAuMzRcbiAgICApO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UocG9zLnggLSAzNiwgcG9zLnkgLSAxMCwgJ21hbWx1a19nYXJyaXNvbicpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC43KVxuICAgICAgLnNldERlcHRoKDEzKVxuICAgICAgLnNldFNjYWxlKDAuMDUpO1xuXG4gICAgdGhpcy5nYXJyaXNvblNwcml0ZXMuc2V0KG5vZGVJZCwgc3ByaXRlKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgc2NhbGU6IHRva2VuU2NhbGUgKiAwLjc1LFxuICAgICAgZHVyYXRpb246IDMyMCxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93RmxvYXRpbmdGZWVkYmFjayhub2RlSWQ6IE5vZGVJZCwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3Qgbm9kZSA9IFJPVVRFX05PREVTLmZpbmQoKG4pID0+IG4uaWQgPT09IG5vZGVJZCk7XG4gICAgaWYgKCFub2RlKSByZXR1cm47XG4gICAgY29uc3QgcG9zID0gdGhpcy51dlRvU2NyZWVuKG5vZGUudSwgbm9kZS52KTtcbiAgICBjb25zdCBmbG9hdGVyID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHBvcy54LCBwb3MueSAtIDQ2LCB0ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmYWYwJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBjb2xvcixcbiAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiAzIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgyMCk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZmxvYXRlcixcbiAgICAgIHk6IHBvcy55IC0gOTAsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxMzUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gZmxvYXRlci5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBDT05DRVBUX1dJWkFSRFMsXG4gIFJPVVRFX05PREVTLFxuICBUSU1FTElORV9QSEFTRVMsXG4gIFRVVE9SSUFMX1NURVBTLFxuICBWT0NBQl9HTE9TU0FSWSxcbn0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuaW1wb3J0IHsgQWN0aW9uSWQsIENhbXBhaWduU25hcHNob3QgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBDYW1wYWlnbkVuZ2luZSB9IGZyb20gJy4uL2dhbWUvQ2FtcGFpZ25TdGF0ZSc7XG5cbmludGVyZmFjZSBBdWRpb0NvbnRyb2xsZXIge1xuICB1bmxvY2s6ICgpID0+IFByb21pc2U8dm9pZD4gfCB2b2lkO1xuICB0b2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xuICBpc011dGVkOiAoKSA9PiBib29sZWFuO1xuICBwbGF5QmdtOiAoa2V5OiBzdHJpbmcsIG9wdHM/OiB7IGxvb3A/OiBib29sZWFuOyB2b2x1bWU/OiBudW1iZXI7IGZhZGVNcz86IG51bWJlciB9KSA9PiB2b2lkO1xuICBwbGF5U2Z4OiAoa2V5OiBzdHJpbmcsIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlciB9KSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgZW5naW5lOiBDYW1wYWlnbkVuZ2luZTtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9Db250cm9sbGVyO1xuXG4gIHByaXZhdGUgdG9wSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1odWQnKSE7XG4gIHByaXZhdGUgYm90dG9tSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1odWQnKSE7XG4gIHByaXZhdGUgcmVzb3VyY2VTdHJpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXNvdXJjZS1zdHJpcCcpITtcbiAgcHJpdmF0ZSB0aW1lbGluZVBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpbWVsaW5lLXBhbmVsJykhO1xuICBwcml2YXRlIGNvbW1hbmRQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb21tYW5kLXBhbmVsJykhO1xuICBwcml2YXRlIGV2ZW50QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lcicpITtcblxuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuR2xvc3NhcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQtdG9wJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB3aXphcmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aXphcmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgd2l6YXJkQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aXphcmQtY2FyZCcpITtcblxuICBwcml2YXRlIGFtYnVzaE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FtYnVzaC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBhbWJ1c2hDYXJkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FtYnVzaC1jYXJkJykhO1xuXG4gIHByaXZhdGUgZ2xvc3NhcnlNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBnbG9zc2FyeUNhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktY2FyZCcpITtcblxuICBwcml2YXRlIGRlYnJpZWZNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLW1vZGFsJykhO1xuICBwcml2YXRlIGRlYnJpZWZDYXJkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlYnJpZWYtY2FyZCcpITtcblxuICBwcml2YXRlIHZvY2FiUG9wb3ZlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2b2NhYi1wb3BvdmVyJykhO1xuXG4gIC8vIEFtYnVzaCB0aW1pbmcgYW5pbWF0aW9uIHN0YXRlXG4gIHByaXZhdGUgYW1idXNoUmFmSWQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFtYnVzaFBvcyA9IDAuMTtcbiAgcHJpdmF0ZSBhbWJ1c2hEaXIgPSAxO1xuICBwcml2YXRlIGFtYnVzaFpvbmVTdGFydCA9IDAuMzU7XG4gIHByaXZhdGUgYW1idXNoWm9uZUVuZCA9IDAuNjU7XG4gIHByaXZhdGUgYW1idXNoTGFzdFRpbWUgPSAwO1xuXG4gIHByaXZhdGUgYmFubmVyVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RCYW5uZXJUZXh0ID0gJyc7XG5cbiAgY29uc3RydWN0b3IoZW5naW5lOiBDYW1wYWlnbkVuZ2luZSwgYXVkaW86IEF1ZGlvQ29udHJvbGxlcikge1xuICAgIHRoaXMuZW5naW5lID0gZW5naW5lO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcblxuICAgIHRoaXMuYmluZFN0YXRpY0V2ZW50cygpO1xuICAgIHRoaXMuZW5naW5lLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuZW5naW5lLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHNldE1hcFJlYWR5KCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJ0blN0YXJ0LnRleHRDb250ZW50ID0gJ0JlZ2luIENhbXBhaWduJztcbiAgfVxuXG4gIHByaXZhdGUgYmluZFN0YXRpY0V2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEFjdGlvbiA9IGFzeW5jICgpID0+IHtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM4LCBmYWRlTXM6IDYwMCB9KTtcbiAgICAgIHRoaXMuZW5naW5lLnN0YXJ0TmV3Q2FtcGFpZ24oKTtcbiAgICB9O1xuXG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy5idG5TdGFydC5kaXNhYmxlZCkgdm9pZCBzdGFydEFjdGlvbigpO1xuICAgIH0pO1xuXG4gICAgLy8gQWxzbyBhbGxvdyB0YXBwaW5nIGFueXdoZXJlIG9uIHRoZSB0aXRsZSBiYWNrZHJvcCBvbmNlIHJlYWR5XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLnRpdGxlT3ZlcmxheSAmJiAhdGhpcy5idG5TdGFydC5kaXNhYmxlZCkge1xuICAgICAgICB2b2lkIHN0YXJ0QWN0aW9uKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0VG9wLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5oaWRlVm9jYWJQb3BvdmVyKCk7XG4gICAgICB0aGlzLmVuZ2luZS5zdGFydE5ld0NhbXBhaWduKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIC8vIEdsb2JhbCBkZWxlZ2F0aW9uIGZvciBkb3R0ZWQgdm9jYWJ1bGFyeSB0ZXJtc1xuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IGUudGFyZ2V0IGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICAgIGNvbnN0IHZvY2FiRWwgPSB0YXJnZXQ/LmNsb3Nlc3Q8SFRNTEVsZW1lbnQ+KCdbZGF0YS12b2NhYl0nKTtcbiAgICAgIGlmICh2b2NhYkVsKSB7XG4gICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgIGNvbnN0IGtleSA9IHZvY2FiRWwuZGF0YXNldC52b2NhYiE7XG4gICAgICAgIHRoaXMuc2hvd1ZvY2FiUG9wb3ZlcihrZXksIHZvY2FiRWwpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoXG4gICAgICAgICF0aGlzLnZvY2FiUG9wb3Zlci5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpICYmXG4gICAgICAgICF0aGlzLnZvY2FiUG9wb3Zlci5jb250YWlucyh0YXJnZXQpXG4gICAgICApIHtcbiAgICAgICAgdGhpcy5oaWRlVm9jYWJQb3BvdmVyKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIHR1dG9yaWFsLCBjb25jZXB0IHdpemFyZHMsIGFtYnVzaCB0aW1pbmcsIGFuZCBtYXAgc3RhZ2luZ1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGNvbnN0IHNuYXAgPSB0aGlzLmVuZ2luZS5nZXRTbmFwc2hvdCgpO1xuICAgICAgaWYgKHNuYXAuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgICAgaWYgKHNuYXAuYW1idXNoTW9kYWxPcGVuICYmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMudHJpZ2dlckFtYnVzaFN0cmlrZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoc25hcC50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnIHx8IGUuY29kZSA9PT0gJ0VudGVyJykge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLmVuZ2luZS5hZHZhbmNlVHV0b3JpYWwoKTtcbiAgICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHRoaXMuZW5naW5lLnNraXBUdXRvcmlhbCgpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChzbmFwLmFjdGl2ZVdpemFyZElkICYmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInIHx8IGUuY29kZSA9PT0gJ0VzY2FwZScpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5lbmdpbmUuZGlzbWlzc1dpemFyZCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoIXRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpICYmIGUuY29kZSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmNsb3NlR2xvc3NhcnkoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGUuY29kZSA9PT0gJ0Fycm93UmlnaHQnIHx8IGUuY29kZSA9PT0gJ0tleUQnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgaWYgKHRoaXMuZW5naW5lLmNhblBlcmZvcm1BY3Rpb24oJ21hcmNoJykuYWxsb3dlZCkge1xuICAgICAgICAgIHRoaXMuZW5naW5lLnBlcmZvcm1BY3Rpb24oJ21hcmNoJyk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5lbmdpbmUuY2FuUGVyZm9ybUFjdGlvbignYW1idXNoJykuYWxsb3dlZCkge1xuICAgICAgICAgIHRoaXMuZW5naW5lLnBlcmZvcm1BY3Rpb24oJ2FtYnVzaCcpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0Fycm93TGVmdCcgfHwgZS5jb2RlID09PSAnS2V5QScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmVuZ2luZS5zZWxlY3ROb2RlKE1hdGgubWF4KDAsIHNuYXAuc2VsZWN0ZWROb2RlSW5kZXggLSAxKSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNIdWRWaXNpYmlsaXR5KHNuYXA6IENhbXBhaWduU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBnbG9zc2FyeU9wZW4gPSAhdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJyk7XG4gICAgY29uc3QgbW9kYWxCbG9ja2luZyA9XG4gICAgICBzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8XG4gICAgICBzbmFwLnR1dG9yaWFsQWN0aXZlIHx8XG4gICAgICBCb29sZWFuKHNuYXAuYWN0aXZlV2l6YXJkSWQpIHx8XG4gICAgICBzbmFwLmFtYnVzaE1vZGFsT3BlbiB8fFxuICAgICAgZ2xvc3NhcnlPcGVuO1xuXG4gICAgdGhpcy50b3BIdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgbW9kYWxCbG9ja2luZyk7XG4gICAgdGhpcy5ib3R0b21IdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgbW9kYWxCbG9ja2luZyk7XG4gICAgaWYgKG1vZGFsQmxvY2tpbmcpIHtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlbmRlcihzbmFwOiBDYW1wYWlnblNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgaXNUaXRsZSA9IHNuYXAuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcblxuICAgIGlmIChpc1RpdGxlKSB7XG4gICAgICB0aGlzLnN5bmNIdWRWaXNpYmlsaXR5KHNuYXApO1xuICAgICAgdGhpcy53aXphcmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYW1idXNoTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmRlYnJpZWZNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc3RvcEFtYnVzaExvb3AoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlclJlc291cmNlU3RyaXAoc25hcCk7XG4gICAgdGhpcy5yZW5kZXJUaW1lbGluZShzbmFwKTtcbiAgICB0aGlzLnJlbmRlckNvbW1hbmRQYW5lbChzbmFwKTtcbiAgICB0aGlzLnJlbmRlckV2ZW50QmFubmVyKHNuYXApO1xuICAgIHRoaXMucmVuZGVyTW9kYWxzKHNuYXApO1xuICAgIHRoaXMuc3luY0h1ZFZpc2liaWxpdHkoc25hcCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclJlc291cmNlU3RyaXAoc25hcDogQ2FtcGFpZ25TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IG5ldXRyYWxpdHlTdGF0dXMgPVxuICAgICAgc25hcC5uZXV0cmFsaXR5ID49IDcwXG4gICAgICAgID8gJ0FsbGllZCBUcmFkZSdcbiAgICAgICAgOiBzbmFwLm5ldXRyYWxpdHkgPj0gNDVcbiAgICAgICAgICA/ICdOZXV0cmFsJ1xuICAgICAgICAgIDogc25hcC5uZXV0cmFsaXR5ID49IDMwXG4gICAgICAgICAgICA/ICdUZW5zZSdcbiAgICAgICAgICAgIDogJ0hvc3RpbGUhJztcblxuICAgIGNvbnN0IGZvcmFnZUNsYXNzID0gc25hcC5mb3JhZ2UgPD0gMjUgPyAnZGFuZ2VyJyA6IHNuYXAuZm9yYWdlIDw9IDQ1ID8gJ3dhcm4nIDogJyc7XG4gICAgY29uc3QgcmVhZHlDbGFzcyA9IHNuYXAucmVhZGluZXNzIDw9IDI1ID8gJ2RhbmdlcicgOiBzbmFwLnJlYWRpbmVzcyA8PSA0NSA/ICd3YXJuJyA6ICcnO1xuICAgIGNvbnN0IG5ldXRDbGFzcyA9IHNuYXAubmV1dHJhbGl0eSA8IDM1ID8gJ2RhbmdlcicgOiBzbmFwLm5ldXRyYWxpdHkgPCA1MCA/ICd3YXJuJyA6ICcnO1xuICAgIGNvbnN0IG1vbmdvbENsYXNzID0gc25hcC5tb25nb2xQaGFzZXNBd2F5IDw9IDIgPyAnZGFuZ2VyJyA6IHNuYXAubW9uZ29sUGhhc2VzQXdheSA8PSA0ID8gJ3dhcm4nIDogJyc7XG5cbiAgICB0aGlzLnJlc291cmNlU3RyaXAuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtcGlsbCAke2ZvcmFnZUNsYXNzfVwiIGRhdGEtdm9jYWI9XCJmb3JhZ2VcIiB0YWJpbmRleD1cIjBcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtbGFiZWxcIj48c3BhbiBjbGFzcz1cInZvY2FiLXRlcm1cIiBkYXRhLXZvY2FiPVwiZm9yYWdlXCI+Rm9yYWdlIC8gUGFzdHVyZTwvc3Bhbj48c3Bhbj4/PC9zcGFuPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC12YWx1ZS1yb3dcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtdmFsdWVcIj4ke3NuYXAuZm9yYWdlfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtc3ViXCI+LyAxMDA8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1iYXJcIj48ZGl2IGNsYXNzPVwic3RhdC1iYXItZmlsbCBmaWxsLWZvcmFnZVwiIHN0eWxlPVwid2lkdGg6JHtzbmFwLmZvcmFnZX0lXCI+PC9kaXY+PC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtcGlsbCAke3JlYWR5Q2xhc3N9XCIgZGF0YS12b2NhYj1cInJlYWRpbmVzc1wiIHRhYmluZGV4PVwiMFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1sYWJlbFwiPjxzcGFuIGNsYXNzPVwidm9jYWItdGVybVwiIGRhdGEtdm9jYWI9XCJyZWFkaW5lc3NcIj5DYXZhbHJ5IFJlYWR5PC9zcGFuPjxzcGFuPj88L3NwYW4+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlLXJvd1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC12YWx1ZVwiPiR7c25hcC5yZWFkaW5lc3N9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1zdWJcIj4vIDEwMDwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJhclwiPjxkaXYgY2xhc3M9XCJzdGF0LWJhci1maWxsIGZpbGwtcmVhZGluZXNzXCIgc3R5bGU9XCJ3aWR0aDoke3NuYXAucmVhZGluZXNzfSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1waWxsICR7bmV1dENsYXNzfVwiIGRhdGEtdm9jYWI9XCJuZXV0cmFsaXR5XCIgdGFiaW5kZXg9XCIwXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWxhYmVsXCI+PHNwYW4gY2xhc3M9XCJ2b2NhYi10ZXJtXCIgZGF0YS12b2NhYj1cIm5ldXRyYWxpdHlcIj5OZXV0cmFsaXR5PC9zcGFuPjxzcGFuPj88L3NwYW4+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlLXJvd1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC12YWx1ZVwiPiR7c25hcC5uZXV0cmFsaXR5fTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtc3ViXCI+JHtuZXV0cmFsaXR5U3RhdHVzfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJhclwiPjxkaXYgY2xhc3M9XCJzdGF0LWJhci1maWxsIGZpbGwtbmV1dHJhbGl0eVwiIHN0eWxlPVwid2lkdGg6JHtzbmFwLm5ldXRyYWxpdHl9JVwiPjwvZGl2PjwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXBpbGwgJHttb25nb2xDbGFzc31cIiBkYXRhLXZvY2FiPVwidmFuZ3VhcmRcIiB0YWJpbmRleD1cIjBcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtbGFiZWxcIj48c3BhbiBjbGFzcz1cInZvY2FiLXRlcm1cIiBkYXRhLXZvY2FiPVwidmFuZ3VhcmRcIj5Nb25nb2wgRVRBPC9zcGFuPjxzcGFuPj88L3NwYW4+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlLXJvd1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC12YWx1ZVwiPiR7c25hcC5tb25nb2xQaGFzZXNBd2F5fSBwaDwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtc3ViXCI+JHtzbmFwLmdhcnJpc29uc1JlbWFpbmluZ30gR2Fycmlzb25zPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYmFyXCI+PGRpdiBjbGFzcz1cInN0YXQtYmFyLWZpbGwgZmlsbC1tb25nb2xcIiBzdHlsZT1cIndpZHRoOiR7TWF0aC5yb3VuZCgoKDcgLSBzbmFwLm1vbmdvbFBoYXNlc0F3YXkpIC8gNykgKiAxMDApfSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRpbWVsaW5lKHNuYXA6IENhbXBhaWduU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpbnNwZWN0ZWQgPSBUSU1FTElORV9QSEFTRVNbTWF0aC5taW4oc25hcC5pbnNwZWN0ZWRQaGFzZSwgVElNRUxJTkVfUEhBU0VTLmxlbmd0aCkgLSAxXTtcbiAgICBjb25zdCBsb2dGb3JQaGFzZSA9IHNuYXAucGhhc2VMb2dzXG4gICAgICAuZmlsdGVyKChsKSA9PiBsLnBoYXNlID09PSBzbmFwLmluc3BlY3RlZFBoYXNlKVxuICAgICAgLm1hcCgobCkgPT4gbC5hY3Rpb25TdW1tYXJ5KVxuICAgICAgLnBvcCgpO1xuXG4gICAgY29uc3QgcGlwc0h0bWwgPSBUSU1FTElORV9QSEFTRVMubWFwKChwKSA9PiB7XG4gICAgICBjb25zdCBjbHMgPSBbXG4gICAgICAgICdwaGFzZS1waXAnLFxuICAgICAgICBwLnBoYXNlIDwgc25hcC5waGFzZSA/ICdwYXN0JyA6ICcnLFxuICAgICAgICBwLnBoYXNlID09PSBzbmFwLnBoYXNlID8gJ2N1cnJlbnQnIDogJycsXG4gICAgICAgIHAucGhhc2UgPT09IHNuYXAuaW5zcGVjdGVkUGhhc2UgPyAnc2VsZWN0ZWQnIDogJycsXG4gICAgICAgIHAucGhhc2UgPT09IDcgPyAnbW9uZ29sLW1hcmsnIDogJycsXG4gICAgICBdXG4gICAgICAgIC5maWx0ZXIoQm9vbGVhbilcbiAgICAgICAgLmpvaW4oJyAnKTtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxidXR0b24gY2xhc3M9XCIke2Nsc31cIiB0eXBlPVwiYnV0dG9uXCIgZGF0YS1waGFzZT1cIiR7cC5waGFzZX1cIiBhcmlhLWxhYmVsPVwiUGhhc2UgJHtwLnBoYXNlfTogJHtwLnRpdGxlfVwiPlxuICAgICAgICAgIDxzcGFuPlAke3AucGhhc2V9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEwcHg7b3BhY2l0eTowLjg1O1wiPiR7cC5kYXRlTGFiZWx9PC9zcGFuPlxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgIGA7XG4gICAgfSkuam9pbignJyk7XG5cbiAgICB0aGlzLnRpbWVsaW5lUGFuZWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLWhlYWRlclwiPlxuICAgICAgICA8aDIgY2xhc3M9XCJwYW5lbC10aXRsZVwiPkNhbXBhaWduIFRpbWVsaW5lICgxMjYwKTwvaDI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwicGhhc2UtYmFkZ2VcIj5QaGFzZSAke01hdGgubWluKHNuYXAucGhhc2UsIHNuYXAubWF4UGhhc2VzKX0gLyAke3NuYXAubWF4UGhhc2VzfTwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInRpbWVsaW5lLXRyYWNrXCI+JHtwaXBzSHRtbH08L2Rpdj5cbiAgICAgIDxwIGNsYXNzPVwidGltZWxpbmUtbm90ZVwiPlxuICAgICAgICA8c3Ryb25nPiR7aW5zcGVjdGVkLmRhdGVMYWJlbH0gXHUyMDE0ICR7aW5zcGVjdGVkLnRpdGxlfTo8L3N0cm9uZz5cbiAgICAgICAgJHtsb2dGb3JQaGFzZSA/IGxvZ0ZvclBoYXNlIDogaW5zcGVjdGVkLnN1bW1hcnl9XG4gICAgICA8L3A+XG4gICAgYDtcblxuICAgIHRoaXMudGltZWxpbmVQYW5lbC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtcGhhc2VdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZW5naW5lLmluc3BlY3RQaGFzZShOdW1iZXIoYnRuLmRhdGFzZXQucGhhc2UpKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDb21tYW5kUGFuZWwoc25hcDogQ2FtcGFpZ25TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZU5vZGUgPSBST1VURV9OT0RFU1tzbmFwLmN1cnJlbnROb2RlSW5kZXhdO1xuICAgIGNvbnN0IHNlbGVjdGVkTm9kZSA9IFJPVVRFX05PREVTW3NuYXAuc2VsZWN0ZWROb2RlSW5kZXhdO1xuICAgIGNvbnN0IGlzVmlld2luZ090aGVyTm9kZSA9IHNuYXAuc2VsZWN0ZWROb2RlSW5kZXggIT09IHNuYXAuY3VycmVudE5vZGVJbmRleDtcbiAgICBjb25zdCBhdEZpbmFsTm9kZSA9IHNuYXAuY3VycmVudE5vZGVJbmRleCA9PT0gUk9VVEVfTk9ERVMubGVuZ3RoIC0gMTtcblxuICAgIGNvbnN0IHBhc3R1cmVUb25lID1cbiAgICAgIHNlbGVjdGVkTm9kZS5wYXN0dXJlQ2FwYWNpdHkgPj0gNzBcbiAgICAgICAgPyAnZ29vZCdcbiAgICAgICAgOiBzZWxlY3RlZE5vZGUucGFzdHVyZUNhcGFjaXR5ID49IDUwXG4gICAgICAgICAgPyAnd2FybidcbiAgICAgICAgICA6ICdkYW5nZXInO1xuXG4gICAgY29uc3QgZ2Fycmlzb25lZCA9IHNuYXAuZ2Fycmlzb25lZE5vZGVzLmluY2x1ZGVzKHNlbGVjdGVkTm9kZS5pZCk7XG4gICAgY29uc3QgdHJlYXR5Q2hpcCA9IHNlbGVjdGVkTm9kZS5oYXNUcmVhdHlDaGVja3BvaW50XG4gICAgICA/IGA8c3BhbiBjbGFzcz1cIm1ldGEtY2hpcCAke2dhcnJpc29uZWQgPyAnZ29vZCcgOiAnd2Fybid9XCI+JHtcbiAgICAgICAgICBnYXJyaXNvbmVkID8gJ0dhcnJpc29uIEd1YXJkZWQnIDogJ1RyZWF0eSBDaGVja3BvaW50J1xuICAgICAgICB9PC9zcGFuPmBcbiAgICAgIDogJyc7XG5cbiAgICBjb25zdCBhY3Rpb25zOiBBcnJheTx7XG4gICAgICBpZDogQWN0aW9uSWQ7XG4gICAgICB0aXRsZTogc3RyaW5nO1xuICAgICAgc3ViOiBzdHJpbmc7XG4gICAgICBjbHM/OiBzdHJpbmc7XG4gICAgfT4gPSBhdEZpbmFsTm9kZVxuICAgICAgPyBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdhbWJ1c2gnLFxuICAgICAgICAgICAgdGl0bGU6ICdMYXVuY2ggQWluIEphbHV0IEFtYnVzaCEnLFxuICAgICAgICAgICAgc3ViOiAnU3ByaW5nIEJhaWJhcnNcdTIwMTkgRmVpZ25lZCBSZXRyZWF0ICYgUXV0dXpcdTIwMTlzIG1haW4gY2hhcmdlJyxcbiAgICAgICAgICAgIGNsczogJ2FtYnVzaC1idG4nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdyZXN0JyxcbiAgICAgICAgICAgIHRpdGxlOiAnR3JhemUgJiBTdGFnZScsXG4gICAgICAgICAgICBzdWI6ICcrMTggRm9yYWdlLCArMTggUmVhZHkgKGlmIHRpbWUgYWxsb3dzKScsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ25lZ290aWF0ZScsXG4gICAgICAgICAgICB0aXRsZTogJ0NvYXN0YWwgRW52b3lzJyxcbiAgICAgICAgICAgIHN1YjogJysyNCBOZXV0cmFsaXR5LCAtNiBGb3JhZ2UnLFxuICAgICAgICAgIH0sXG4gICAgICAgIF1cbiAgICAgIDogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnbWFyY2gnLFxuICAgICAgICAgICAgdGl0bGU6IGBBZHZhbmNlIHRvICR7Uk9VVEVfTk9ERVNbc25hcC5jdXJyZW50Tm9kZUluZGV4ICsgMV0uc2hvcnROYW1lfWAsXG4gICAgICAgICAgICBzdWI6ICdTdGVhZHkgcGFjZSAoLUZvcmFnZSwgLTYgUmVhZHkpJyxcbiAgICAgICAgICAgIGNsczogJ3ByaW1hcnknLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdyYXBpZF9tYXJjaCcsXG4gICAgICAgICAgICB0aXRsZTogJ0ZvcmNlIFJhcGlkIE1hcmNoJyxcbiAgICAgICAgICAgIHN1YjogJysxIFBoYXNlIExlYWQgKC0yMiBGb3JhZ2UsIC0xNSBSZWFkeSknLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICduZWdvdGlhdGUnLFxuICAgICAgICAgICAgdGl0bGU6ICdOZWdvdGlhdGUgVHJlYXR5JyxcbiAgICAgICAgICAgIHN1YjogJysyNCBOZXV0cmFsaXR5LCAtNiBGb3JhZ2UnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICd0cmFkZScsXG4gICAgICAgICAgICB0aXRsZTogJ1RyYWRlIENvbmNlc3Npb25zJyxcbiAgICAgICAgICAgIHN1YjogJysyNCBGb3JhZ2UsICsxMCBSZWFkeSwgKzggTmV1dCcsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2dhcnJpc29uJyxcbiAgICAgICAgICAgIHRpdGxlOiAnU3RhdGlvbiBHYXJyaXNvbicsXG4gICAgICAgICAgICBzdWI6IGBGcmVlIGFjdGlvbiBcdTIwMjIgRmxhbmsgc2hpZWxkICgke3NuYXAuZ2Fycmlzb25zUmVtYWluaW5nfSBsZWZ0KWAsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3Jlc3QnLFxuICAgICAgICAgICAgdGl0bGU6ICdHcmF6ZSAmIFJlc3QnLFxuICAgICAgICAgICAgc3ViOlxuICAgICAgICAgICAgICBhY3RpdmVOb2RlLnBhc3R1cmVDYXBhY2l0eSA+PSA2NVxuICAgICAgICAgICAgICAgID8gJytGb3JhZ2UgJiArMTggUmVhZHknXG4gICAgICAgICAgICAgICAgOiAnV2FybmluZzogQXJpZCBkZXNlcnQgZHJhaW5zIEZvcmFnZSEnLFxuICAgICAgICAgIH0sXG4gICAgICAgIF07XG5cbiAgICBjb25zdCBidXR0b25zSHRtbCA9IGFjdGlvbnNcbiAgICAgIC5tYXAoKGFjdCkgPT4ge1xuICAgICAgICBjb25zdCBjaGVjayA9IHRoaXMuZW5naW5lLmNhblBlcmZvcm1BY3Rpb24oYWN0LmlkKTtcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICBjbGFzcz1cImFjdGlvbi1idG4gJHthY3QuY2xzID8/ICcnfVwiXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIGRhdGEtYWN0aW9uPVwiJHthY3QuaWR9XCJcbiAgICAgICAgICAgICR7Y2hlY2suYWxsb3dlZCA/ICcnIDogJ2Rpc2FibGVkJ31cbiAgICAgICAgICAgIHRpdGxlPVwiJHtjaGVjay5yZWFzb24gPz8gYWN0LnN1Yn1cIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYWN0aW9uLXRpdGxlXCI+JHthY3QudGl0bGV9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3Rpb24tc3ViXCI+JHtjaGVjay5hbGxvd2VkID8gYWN0LnN1YiA6IGNoZWNrLnJlYXNvbn08L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgdGhpcy5jb21tYW5kUGFuZWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLWhlYWRlclwiPlxuICAgICAgICA8aDIgY2xhc3M9XCJwYW5lbC10aXRsZVwiPiR7c2VsZWN0ZWROb2RlLm5hbWV9PC9oMj5cbiAgICAgICAgJHtcbiAgICAgICAgICBpc1ZpZXdpbmdPdGhlck5vZGVcbiAgICAgICAgICAgID8gYDxidXR0b24gY2xhc3M9XCJwaGFzZS1iYWRnZVwiIGlkPVwiYnRuLWZvY3VzLWFybXlcIiB0eXBlPVwiYnV0dG9uXCIgc3R5bGU9XCJib3JkZXI6bm9uZTtjdXJzb3I6cG9pbnRlcjtcIj5Bcm15IGF0ICR7YWN0aXZlTm9kZS5zaG9ydE5hbWV9PC9idXR0b24+YFxuICAgICAgICAgICAgOiBgPHNwYW4gY2xhc3M9XCJwaGFzZS1iYWRnZVwiPkFybXkgU3RhZ2luZyBIZXJlPC9zcGFuPmBcbiAgICAgICAgfVxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwibm9kZS1tZXRhXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwibWV0YS1jaGlwICR7cGFzdHVyZVRvbmV9XCIgZGF0YS12b2NhYj1cImZvcmFnZVwiPiR7c2VsZWN0ZWROb2RlLnBhc3R1cmVDYXBhY2l0eX0lICR7c2VsZWN0ZWROb2RlLnBhc3R1cmVMYWJlbH08L3NwYW4+XG4gICAgICAgICR7dHJlYXR5Q2hpcH1cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ2b2NhYi10ZXJtXCIgZGF0YS12b2NhYj1cImxvZ2lzdGljc1wiPkxvZ2lzdGljcyBUaXA8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tZ3JpZFwiPiR7YnV0dG9uc0h0bWx9PC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuY29tbWFuZFBhbmVsLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1hY3Rpb25dJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaGlkZVZvY2FiUG9wb3ZlcigpO1xuICAgICAgICB0aGlzLmVuZ2luZS5wZXJmb3JtQWN0aW9uKGJ0bi5kYXRhc2V0LmFjdGlvbiBhcyBBY3Rpb25JZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGZvY3VzQnRuID0gdGhpcy5jb21tYW5kUGFuZWwucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oJyNidG4tZm9jdXMtYXJteScpO1xuICAgIGZvY3VzQnRuPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5naW5lLnNlbGVjdE5vZGUoc25hcC5jdXJyZW50Tm9kZUluZGV4KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRXZlbnRCYW5uZXIoc25hcDogQ2FtcGFpZ25TbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmICghc25hcC5sYXN0RXZlbnRCYW5uZXIgfHwgc25hcC5sYXN0RXZlbnRCYW5uZXIgPT09IHRoaXMubGFzdEJhbm5lclRleHQpIHJldHVybjtcbiAgICB0aGlzLmxhc3RCYW5uZXJUZXh0ID0gc25hcC5sYXN0RXZlbnRCYW5uZXI7XG4gICAgdGhpcy5ldmVudEJhbm5lci50ZXh0Q29udGVudCA9IHNuYXAubGFzdEV2ZW50QmFubmVyO1xuICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICBpZiAodGhpcy5iYW5uZXJUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmJhbm5lclRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy5iYW5uZXJUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSwgNDUwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck1vZGFscyhzbmFwOiBDYW1wYWlnblNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gMS4gVHV0b3JpYWwgb3IgQ29uY2VwdCBXaXphcmRcbiAgICBpZiAoc25hcC50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3NuYXAudHV0b3JpYWxTdGVwXTtcbiAgICAgIGNvbnN0IGlzTGFzdCA9IHNuYXAudHV0b3JpYWxTdGVwID09PSBUVVRPUklBTF9TVEVQUy5sZW5ndGggLSAxO1xuICAgICAgdGhpcy53aXphcmRDYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1leWVicm93XCI+JHtzdGVwLmV5ZWJyb3d9PC9wPlxuICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7c3RlcC50aXRsZX08L2gyPlxuICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj4ke3N0ZXAuYm9keX08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZWFsLXdvcmxkLWJveFwiPlxuICAgICAgICAgIDxzdHJvbmc+JHtzdGVwLnJlYWxXb3JsZFRpdGxlfTwvc3Ryb25nPlxuICAgICAgICAgICR7c3RlcC5yZWFsV29ybGRCb2R5fVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1yb3dcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2Vjb25kYXJ5LWJ0blwiIGlkPVwiYnRuLXR1dC1za2lwXCIgdHlwZT1cImJ1dHRvblwiPlNraXAgVHV0b3JpYWw8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY3RhLWJ0blwiIGlkPVwiYnRuLXR1dC1uZXh0XCIgdHlwZT1cImJ1dHRvblwiPiR7aXNMYXN0ID8gJ1N0YXJ0IFBsYW5uaW5nJyA6ICdOZXh0IFN0ZXAnfTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICB0aGlzLndpemFyZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy53aXphcmRDYXJkLnF1ZXJ5U2VsZWN0b3IoJyNidG4tdHV0LXNraXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZW5naW5lLnNraXBUdXRvcmlhbCgpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLndpemFyZENhcmQucXVlcnlTZWxlY3RvcignI2J0bi10dXQtbmV4dCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5lbmdpbmUuYWR2YW5jZVR1dG9yaWFsKCk7XG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHNuYXAuYWN0aXZlV2l6YXJkSWQgJiYgQ09OQ0VQVF9XSVpBUkRTW3NuYXAuYWN0aXZlV2l6YXJkSWRdKSB7XG4gICAgICBjb25zdCB3aXogPSBDT05DRVBUX1dJWkFSRFNbc25hcC5hY3RpdmVXaXphcmRJZF07XG4gICAgICB0aGlzLndpemFyZENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWV5ZWJyb3dcIj4ke3dpei5leWVicm93fTwvcD5cbiAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke3dpei50aXRsZX08L2gyPlxuICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj4ke3dpei5ib2R5fTwvcD5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJlYWwtd29ybGQtYm94XCI+XG4gICAgICAgICAgPHN0cm9uZz4ke3dpei5yZWFsV29ybGRUaXRsZX08L3N0cm9uZz5cbiAgICAgICAgICAke3dpei5yZWFsV29ybGRCb2R5fVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1yb3dcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY3RhLWJ0blwiIGlkPVwiYnRuLXdpei1va1wiIHR5cGU9XCJidXR0b25cIj5Hb3QgSXQ8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy53aXphcmRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMud2l6YXJkQ2FyZC5xdWVyeVNlbGVjdG9yKCcjYnRuLXdpei1vaycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5lbmdpbmUuZGlzbWlzc1dpemFyZCgpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMud2l6YXJkTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gMi4gQWluIEphbHV0IEFtYnVzaCBUaW1pbmcgQ2hhbGxlbmdlXG4gICAgaWYgKHNuYXAuYW1idXNoTW9kYWxPcGVuICYmIHNuYXAub3V0Y29tZSA9PT0gJ25vbmUnKSB7XG4gICAgICBpZiAodGhpcy5hbWJ1c2hNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICAgIHRoaXMub3BlbkFtYnVzaENoYWxsZW5nZShzbmFwKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hbWJ1c2hNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc3RvcEFtYnVzaExvb3AoKTtcbiAgICB9XG5cbiAgICAvLyAzLiBFbmRnYW1lIERlYnJpZWZpbmdcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicgJiYgc25hcC5vdXRjb21lICE9PSAnbm9uZScpIHtcbiAgICAgIGNvbnN0IGlzV2luID0gc25hcC5vdXRjb21lID09PSAndmljdG9yeSc7XG4gICAgICBjb25zdCByd1Rha2Vhd2F5ID0gaXNXaW5cbiAgICAgICAgPyAnWW91IGJhbGFuY2VkIHN1cHBseSBib3R0bGVuZWNrcywgc3Rha2Vob2xkZXIgZGlwbG9tYWN5LCBhbmQgYmFja3VwIHJpc2sgbWl0aWdhdGlvblx1MjAxNGdpdmluZyB5b3VyIHRlYW0gYSBzdHJvbmcgbWFyZ2luIGF0IHRoZSBkZWNpc2l2ZSBtb21lbnQuJ1xuICAgICAgICA6ICdSZWFsLXdvcmxkIHByb2plY3RzIGZhY2UgdGhlIGV4YWN0IHNhbWUgcHJlc3N1cmVzOiBzY2FyY2UgYm90dGxlbmVja3MsIHVuYWRkcmVzc2VkIHN0YWtlaG9sZGVyIHJpc2tzLCBhbmQgdGlnaHQgZGVhZGxpbmVzLiBBZGp1c3QgeW91ciBzdGFnaW5nIHBsYW4gYW5kIHRyeSBhZ2FpbiEnO1xuXG4gICAgICB0aGlzLmRlYnJpZWZDYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1leWVicm93XCI+JHtpc1dpbiA/ICdDYW1wYWlnbiBBY2NvbXBsaXNoZWQgXHUyMDIyIFNlcHQgMywgMTI2MCcgOiAnQ2FtcGFpZ24gSGFsdGVkIFx1MjAyMiAxMjYwJ308L3A+XG4gICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtzbmFwLm91dGNvbWVUaXRsZX08L2gyPlxuICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj4ke3NuYXAub3V0Y29tZVJlYXNvbn08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLWdyaWRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0XCI+XG4gICAgICAgICAgICA8c3Bhbj5DYW1wYWlnbiBTY29yZTwvc3Bhbj5cbiAgICAgICAgICAgIDxzdHJvbmc+JHtzbmFwLnNjb3JlfTwvc3Ryb25nPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXRcIj5cbiAgICAgICAgICAgIDxzcGFuPkxvZ2lzdGljcyBHcmFkZTwvc3Bhbj5cbiAgICAgICAgICAgIDxzdHJvbmc+JHtzbmFwLm91dGNvbWVHcmFkZX08L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0XCI+XG4gICAgICAgICAgICA8c3Bhbj5SZWFkaW5lc3MgLyBGb3JhZ2U8L3NwYW4+XG4gICAgICAgICAgICA8c3Ryb25nPiR7c25hcC5yZWFkaW5lc3N9IC8gJHtzbmFwLmZvcmFnZX08L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZWFsLXdvcmxkLWJveFwiPlxuICAgICAgICAgIDxzdHJvbmc+UmVhbC1Xb3JsZCBQbGFubmluZyBUYWtlYXdheTwvc3Ryb25nPlxuICAgICAgICAgICR7cndUYWtlYXdheX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJidG4tcm93XCIgc3R5bGU9XCJqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO1wiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjdGEtYnRuXCIgaWQ9XCJidG4tcGxheS1hZ2FpblwiIHR5cGU9XCJidXR0b25cIj5QbGF5IEFnYWluPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuZGVicmllZk1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5kZWJyaWVmQ2FyZC5xdWVyeVNlbGVjdG9yKCcjYnRuLXBsYXktYWdhaW4nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZW5naW5lLnN0YXJ0TmV3Q2FtcGFpZ24oZmFsc2UpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZGVicmllZk1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb3BlbkFtYnVzaENoYWxsZW5nZShzbmFwOiBDYW1wYWlnblNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gV2lkZXIgZW1lcmFsZC1nb2xkIGFtYnVzaCB3aW5kb3cgd2hlbiBDYXZhbHJ5IFJlYWRpbmVzcyAmIE5ldXRyYWxpdHkgYXJlIHN0cm9uZyFcbiAgICBjb25zdCByZWFkaW5lc3NGYWN0b3IgPSBzbmFwLnJlYWRpbmVzcyAvIDEwMDtcbiAgICBjb25zdCBmbGFua0JvbnVzID0gc25hcC5uZXV0cmFsaXR5ID49IDQ1IHx8IHNuYXAuZ2Fycmlzb25lZE5vZGVzLmxlbmd0aCA+PSAxID8gMC4wOCA6IDA7XG4gICAgY29uc3Qgem9uZVdpZHRoID0gTWF0aC5tYXgoMC4yMiwgTWF0aC5taW4oMC41NCwgMC4yMiArIHJlYWRpbmVzc0ZhY3RvciAqIDAuMjQgKyBmbGFua0JvbnVzKSk7XG4gICAgdGhpcy5hbWJ1c2hab25lU3RhcnQgPSAwLjUgLSB6b25lV2lkdGggLyAyO1xuICAgIHRoaXMuYW1idXNoWm9uZUVuZCA9IDAuNSArIHpvbmVXaWR0aCAvIDI7XG4gICAgdGhpcy5hbWJ1c2hQb3MgPSAwLjA4O1xuICAgIHRoaXMuYW1idXNoRGlyID0gMTtcblxuICAgIHRoaXMuYW1idXNoQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8cCBjbGFzcz1cIm1vZGFsLWV5ZWJyb3dcIj5BaW4gSmFsdXQgVmFsbGV5IFx1MjAyMiBGaW5hbCBUYWN0aWNhbCBUaW1pbmc8L3A+XG4gICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPlNwcmluZyBCYWliYXJzXHUyMDE5IEZlaWduZWQgUmV0cmVhdCE8L2gyPlxuICAgICAgPHAgY2xhc3M9XCJtb2RhbC1ib2R5XCI+XG4gICAgICAgIEJhaWJhcnNcdTIwMTkgPHNwYW4gY2xhc3M9XCJ2b2NhYi10ZXJtXCIgZGF0YS12b2NhYj1cInZhbmd1YXJkXCI+dmFuZ3VhcmQ8L3NwYW4+IGlzIGRyYXdpbmcgdGhlIE1vbmdvbCBob3JzZW1lbiBpbnRvIHRoZSBuYXJyb3cgdmFsbGV5LlxuICAgICAgICBUYXAgPHN0cm9uZz5TcHJpbmcgQW1idXNoITwvc3Ryb25nPiAob3IgcHJlc3MgU3BhY2UpIHdoZW4gdGhlIG1hcmtlciBlbnRlcnMgdGhlIGVtZXJhbGQtZ29sZCB2YWxsZXkgem9uZSFcbiAgICAgIDwvcD5cbiAgICAgIDxkaXYgY2xhc3M9XCJhbWJ1c2gtbWV0ZXItd3JhcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYW1idXNoLXRyYWNrXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFtYnVzaC16b25lXCIgc3R5bGU9XCJsZWZ0OiR7KHRoaXMuYW1idXNoWm9uZVN0YXJ0ICogMTAwKS50b0ZpeGVkKDEpfSU7d2lkdGg6JHsoem9uZVdpZHRoICogMTAwKS50b0ZpeGVkKDEpfSU7XCI+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFtYnVzaC1zd2VldFwiIHN0eWxlPVwibGVmdDo0NSU7d2lkdGg6MTAlO1wiPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhbWJ1c2gtY3Vyc29yXCIgaWQ9XCJhbWJ1c2gtY3Vyc29yXCIgc3R5bGU9XCJsZWZ0OjglO1wiPjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImFtYnVzaC1sZWdlbmRcIj5cbiAgICAgICAgICA8c3Bhbj5Ub28gRWFybHk8L3NwYW4+XG4gICAgICAgICAgPHNwYW4+UXV0dXpcdTIwMTlzIEFtYnVzaCBXaW5kb3cgKCR7TWF0aC5yb3VuZCh6b25lV2lkdGggKiAxMDApfSUgd2lkdGgpPC9zcGFuPlxuICAgICAgICAgIDxzcGFuPlRvbyBMYXRlPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInJlYWwtd29ybGQtYm94XCI+XG4gICAgICAgIDxzdHJvbmc+V2h5IFlvdXIgU3RhZ2luZyBNYXR0ZXJzPC9zdHJvbmc+XG4gICAgICAgIFlvdXIgQ2F2YWxyeSBSZWFkaW5lc3MgKCR7c25hcC5yZWFkaW5lc3N9KSBhbmQgQ29hc3RhbCBTZWN1cml0eSAoJHtzbmFwLm5ldXRyYWxpdHl9KSB3aWRlbmVkIHlvdXIgYW1idXNoIHdpbmRvdyB0byAke01hdGgucm91bmQoem9uZVdpZHRoICogMTAwKX0lIVxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiYnRuLXJvd1wiIHN0eWxlPVwianVzdGlmeS1jb250ZW50OmNlbnRlcjtcIj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImN0YS1idG5cIiBpZD1cImJ0bi1zcHJpbmctYW1idXNoXCIgdHlwZT1cImJ1dHRvblwiPlNwcmluZyBBbWJ1c2ghPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5hbWJ1c2hNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFtYnVzaENhcmQucXVlcnlTZWxlY3RvcignI2J0bi1zcHJpbmctYW1idXNoJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy50cmlnZ2VyQW1idXNoU3RyaWtlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmFtYnVzaExhc3RUaW1lID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgY29uc3QgdGljayA9IChub3c6IG51bWJlcikgPT4ge1xuICAgICAgY29uc3QgZHQgPSBNYXRoLm1pbigobm93IC0gdGhpcy5hbWJ1c2hMYXN0VGltZSkgLyAxMDAwLCAwLjA1KTtcbiAgICAgIHRoaXMuYW1idXNoTGFzdFRpbWUgPSBub3c7XG4gICAgICB0aGlzLmFtYnVzaFBvcyArPSB0aGlzLmFtYnVzaERpciAqIGR0ICogMC43MjtcbiAgICAgIGlmICh0aGlzLmFtYnVzaFBvcyA+PSAwLjk2KSB7XG4gICAgICAgIHRoaXMuYW1idXNoUG9zID0gMC45NjtcbiAgICAgICAgdGhpcy5hbWJ1c2hEaXIgPSAtMTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5hbWJ1c2hQb3MgPD0gMC4wNCkge1xuICAgICAgICB0aGlzLmFtYnVzaFBvcyA9IDAuMDQ7XG4gICAgICAgIHRoaXMuYW1idXNoRGlyID0gMTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGN1cnNvciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbWJ1c2gtY3Vyc29yJyk7XG4gICAgICBpZiAoY3Vyc29yKSB7XG4gICAgICAgIGN1cnNvci5zdHlsZS5sZWZ0ID0gYCR7KHRoaXMuYW1idXNoUG9zICogMTAwKS50b0ZpeGVkKDEpfSVgO1xuICAgICAgfVxuICAgICAgdGhpcy5hbWJ1c2hSYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcbiAgICB9O1xuICAgIHRoaXMuYW1idXNoUmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJBbWJ1c2hTdHJpa2UoKTogdm9pZCB7XG4gICAgdGhpcy5zdG9wQW1idXNoTG9vcCgpO1xuICAgIC8vIENhbGN1bGF0ZSBhY2N1cmFjeTogMS4wIGF0IGV4YWN0IGNlbnRlciAoMC41KSwgPj0gMC40NSBhbnl3aGVyZSBpbnNpZGUgZW1lcmFsZCB6b25lLCA8IDAuMyBvdXRzaWRlXG4gICAgY29uc3QgaGFsZldpZHRoID0gKHRoaXMuYW1idXNoWm9uZUVuZCAtIHRoaXMuYW1idXNoWm9uZVN0YXJ0KSAvIDI7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguYWJzKHRoaXMuYW1idXNoUG9zIC0gMC41KTtcbiAgICBsZXQgYWNjdXJhY3k6IG51bWJlcjtcbiAgICBpZiAoZGlzdCA8PSBoYWxmV2lkdGgpIHtcbiAgICAgIGFjY3VyYWN5ID0gMSAtIChkaXN0IC8gTWF0aC5tYXgoMC4wMSwgaGFsZldpZHRoKSkgKiAwLjU7XG4gICAgfSBlbHNlIHtcbiAgICAgIGFjY3VyYWN5ID0gTWF0aC5tYXgoMCwgMC4yNSAtIChkaXN0IC0gaGFsZldpZHRoKSk7XG4gICAgfVxuICAgIHRoaXMuZW5naW5lLnJlc29sdmVBbWJ1c2goYWNjdXJhY3kpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdG9wQW1idXNoTG9vcCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hbWJ1c2hSYWZJZCAhPT0gbnVsbCkge1xuICAgICAgY2FuY2VsQW5pbWF0aW9uRnJhbWUodGhpcy5hbWJ1c2hSYWZJZCk7XG4gICAgICB0aGlzLmFtYnVzaFJhZklkID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9wZW5HbG9zc2FyeSgpOiB2b2lkIHtcbiAgICBjb25zdCBpdGVtc0h0bWwgPSBPYmplY3QudmFsdWVzKFZPQ0FCX0dMT1NTQVJZKVxuICAgICAgLm1hcChcbiAgICAgICAgKGVudHJ5KSA9PiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1pdGVtXCI+XG4gICAgICAgICAgPGg0PiR7ZW50cnkudGVybX08L2g0PlxuICAgICAgICAgIDxwPiR7ZW50cnkucGxhaW5EZWZpbml0aW9ufTwvcD5cbiAgICAgICAgICA8cCBjbGFzcz1cInJ3XCI+JHtlbnRyeS5yZWFsV29ybGRMaW5rfTwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgXG4gICAgICApXG4gICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLmdsb3NzYXJ5Q2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8cCBjbGFzcz1cIm1vZGFsLWV5ZWJyb3dcIj5LXHUyMDEzMTIgQ2FtcGFpZ24gVm9jYWJ1bGFyeTwvcD5cbiAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+SGlzdG9yaWNhbCAmYW1wOyBTdHJhdGVneSBHbG9zc2FyeTwvaDI+XG4gICAgICA8cCBjbGFzcz1cIm1vZGFsLWJvZHlcIj5QbGFpbi1sYW5ndWFnZSBkZWZpbml0aW9ucyBjb25uZWN0aW5nIHRoZSAxMjYwIE1hbWx1ayBjYW1wYWlnbiB0byBldmVyeWRheSBwbGFubmluZyBza2lsbHMuPC9wPlxuICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWxpc3RcIj4ke2l0ZW1zSHRtbH08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJidG4tcm93XCI+XG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJjdGEtYnRuXCIgaWQ9XCJidG4tY2xvc2UtZ2xvc3NhcnlcIiB0eXBlPVwiYnV0dG9uXCI+Q2xvc2UgR2xvc3Nhcnk8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuc3luY0h1ZFZpc2liaWxpdHkodGhpcy5lbmdpbmUuZ2V0U25hcHNob3QoKSk7XG4gICAgdGhpcy5nbG9zc2FyeUNhcmQucXVlcnlTZWxlY3RvcignI2J0bi1jbG9zZS1nbG9zc2FyeScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VHbG9zc2FyeSgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN5bmNIdWRWaXNpYmlsaXR5KHRoaXMuZW5naW5lLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93Vm9jYWJQb3BvdmVyKHZvY2FiSWQ6IHN0cmluZywgYW5jaG9yOiBIVE1MRWxlbWVudCk6IHZvaWQge1xuICAgIGNvbnN0IGVudHJ5ID0gVk9DQUJfR0xPU1NBUllbdm9jYWJJZF07XG4gICAgaWYgKCFlbnRyeSkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcblxuICAgIHRoaXMudm9jYWJQb3BvdmVyLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ2b2NhYi1wb3AtdGl0bGVcIj5cbiAgICAgICAgPHNwYW4+JHtlbnRyeS50ZXJtfTwvc3Bhbj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInZvY2FiLXBvcC1jbG9zZVwiIHR5cGU9XCJidXR0b25cIiBhcmlhLWxhYmVsPVwiQ2xvc2UgZGVmaW5pdGlvblwiPiZ0aW1lczs8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPHAgY2xhc3M9XCJ2b2NhYi1wb3AtZGVmXCI+JHtlbnRyeS5wbGFpbkRlZmluaXRpb259PC9wPlxuICAgICAgPHAgY2xhc3M9XCJ2b2NhYi1wb3AtcndcIj4ke2VudHJ5LnJlYWxXb3JsZExpbmt9PC9wPlxuICAgIGA7XG4gICAgdGhpcy52b2NhYlBvcG92ZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICB0aGlzLnZvY2FiUG9wb3ZlclxuICAgICAgLnF1ZXJ5U2VsZWN0b3IoJy52b2NhYi1wb3AtY2xvc2UnKVxuICAgICAgPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuaGlkZVZvY2FiUG9wb3ZlcigpKTtcblxuICAgIGNvbnN0IHJlY3QgPSBhbmNob3IuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgY29uc3QgcG9wVyA9IE1hdGgubWluKDMyMCwgd2luZG93LmlubmVyV2lkdGggKiAwLjg4KTtcbiAgICBjb25zdCBsZWZ0ID0gTWF0aC5tYXgoMTIsIE1hdGgubWluKHdpbmRvdy5pbm5lcldpZHRoIC0gcG9wVyAtIDEyLCByZWN0LmxlZnQpKTtcbiAgICBjb25zdCB0b3AgPVxuICAgICAgcmVjdC5ib3R0b20gKyAxNTAgPCB3aW5kb3cuaW5uZXJIZWlnaHRcbiAgICAgICAgPyByZWN0LmJvdHRvbSArIDhcbiAgICAgICAgOiBNYXRoLm1heCgxMiwgcmVjdC50b3AgLSAxNjApO1xuXG4gICAgdGhpcy52b2NhYlBvcG92ZXIuc3R5bGUubGVmdCA9IGAke01hdGgucm91bmQobGVmdCl9cHhgO1xuICAgIHRoaXMudm9jYWJQb3BvdmVyLnN0eWxlLnRvcCA9IGAke01hdGgucm91bmQodG9wKX1weGA7XG4gIH1cblxuICBwcml2YXRlIGhpZGVWb2NhYlBvcG92ZXIoKTogdm9pZCB7XG4gICAgdGhpcy52b2NhYlBvcG92ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsaUJBQzNELENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRSxHQUFJLFNBQVEsUUFBUSxHQUFHLEVBQUUsS0FBSyxRQUFRO0FBQUEsWUFDaEUsU0FBUSxRQUFRLEdBQUcsSUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEdBQUcsUUFBUTtBQUUzRCxlQUFPO0FBQUEsTUFDVDtBQVNBLGVBQVMsV0FBVyxTQUFTLEtBQUs7QUFDaEMsWUFBSSxFQUFFLFFBQVEsaUJBQWlCLEVBQUcsU0FBUSxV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LGFBQU8sS0FBSyxNQUFNLFNBQVMsS0FBSztBQUNoQyxhQUFPLEtBQUssTUFBTSxZQUFZLEtBQUs7QUFDbkMsYUFBTyxLQUFLLE1BQU0sYUFBYSxLQUFLO0FBQ3BDLGFBQU8sS0FBSyxNQUFNLG1CQUFtQixLQUFLO0FBQzFDLGFBQU8sS0FBSyxNQUFNLFNBQVM7QUFBQSxRQUN6QixHQUFHLElBQUk7QUFBQSxRQUNQLEdBQUcsSUFBSTtBQUFBLFFBQ1AsV0FBVyxLQUFLO0FBQUEsTUFDbEI7QUFBQSxJQUNGO0FBRUEsV0FBTyxPQUFPO0FBQUEsTUFDWixPQUFPO0FBQUEsUUFDTCxRQUFRO0FBQUEsUUFDUixPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxNQUFNO0FBQUEsUUFDTixRQUFRO0FBQUEsUUFDUixXQUFXO0FBQUEsUUFDWCxZQUFZO0FBQUEsUUFDWixrQkFBa0I7QUFBQSxRQUNsQixRQUFRLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxXQUFXLEVBQUU7QUFBQSxNQUNyQztBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixtQkFBUyxlQUFlLEVBQUU7QUFBQSxRQUM1QjtBQUNBLHVCQUFlO0FBQUEsTUFDakI7QUFBQSxNQUNBLFFBQVE7QUFDTixhQUFLLE1BQU0sTUFBTSxVQUFVO0FBQUEsTUFDN0I7QUFBQSxNQUNBLFNBQVM7QUFDUCxhQUFLLE1BQU0sT0FBTyxVQUFVO0FBQUEsTUFDOUI7QUFBQSxNQUNBLGdCQUFnQjtBQUNkLGVBQU8saUJBQWlCLEtBQUs7QUFBQSxNQUMvQjtBQUFBLE1BQ0Esa0JBQWtCO0FBQ2hCLGVBQU8saUJBQWlCLEtBQUs7QUFBQSxNQUMvQjtBQUFBLE1BQ0EsY0FBYyxRQUFrQjtBQUM5QixlQUFPLE9BQU8sY0FBYyxNQUFNO0FBQUEsTUFDcEM7QUFBQSxNQUNBLGNBQWMsVUFBa0I7QUFDOUIsZUFBTyxjQUFjLFFBQVE7QUFBQSxNQUMvQjtBQUFBLElBQ0Y7QUFFQSxXQUFPLEdBQUcsZ0JBQWdCLGNBQWM7QUFDeEMsbUJBQWU7QUFBQSxFQUNqQjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
