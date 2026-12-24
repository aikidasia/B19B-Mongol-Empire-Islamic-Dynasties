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

  // ../tmp/pf-build-phaser-shim-jwBTD0/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-jwBTD0/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/education.ts
  var NODE_METADATA = {
    dock: {
      id: "dock",
      name: "Grain Ferry Dock",
      shortName: "Ferry Dock",
      nx: 0.555,
      ny: 0.545,
      spriteKey: "node_dock",
      description: "Dispatches wooden grain ferries across the Yeomha Strait to bring rice from the mainland depot."
    },
    saltpan: {
      id: "saltpan",
      name: "Coastal Salt Pans",
      shortName: "Salt Pans",
      nx: 0.375,
      ny: 0.74,
      spriteKey: "node_saltpan",
      description: "Evaporates seawater into valuable salt crystals, generating Silver revenue to fund the island court."
    },
    workshop: {
      id: "workshop",
      name: "Scholarly Archive Workshop",
      shortName: "Workshop",
      nx: 0.455,
      ny: 0.375,
      spriteKey: "node_workshop",
      description: "Carves Tripitaka Koreana woodblocks and casts movable metal type. Halts if ink and paper supplies run dry."
    },
    granary: {
      id: "granary",
      name: "Royal Granary",
      shortName: "Granary",
      nx: 0.255,
      ny: 0.56,
      spriteKey: "node_granary",
      description: "Stores Ganghwa Island food reserves. Distribute Emergency Relief here to calm public unrest."
    },
    court: {
      id: "court",
      name: "Island Court Hall",
      shortName: "Court Hall",
      nx: 0.355,
      ny: 0.255,
      spriteKey: "node_court",
      description: "Seat of the relocated Goryeo administration. Send Mainland Court Appeals for emergency grain aid."
    },
    mainland: {
      id: "mainland",
      name: "Mainland Grain Depot",
      shortName: "Mainland Depot",
      nx: 0.82,
      ny: 0.535,
      spriteKey: "mainland_port",
      description: "Peninsula supply port across the strait. Ferries load grain here despite mainland pressure and coastal weather."
    }
  };
  var TUTORIAL_STEPS = [
    {
      index: 0,
      title: "Welcome, Goryeo Coastal Administrator",
      body: "In 1232, the Goryeo court relocated to Ganghwa Island to protect its people and cultural heritage. Your goal is to reach 100% Cultural Archive Preservation while keeping Food Reserves steady and Public Unrest below 100%.",
      hint: 'Click "Next" to begin your first task.',
      focusNode: "court"
    },
    {
      index: 1,
      title: "Step 1: Dispatch a Grain Ferry",
      body: "Island Food Reserves drop steadily as people eat. Click the Grain Ferry Dock on the east coast and launch a ferry across the strait to bring back mainland rice.",
      hint: "Click the glowing Ferry Dock, then dispatch a ferry!",
      focusNode: "dock",
      requiresAction: "dispatch_ferry"
    },
    {
      index: 2,
      title: "Step 2: Harvest Salt-Pan Revenue",
      body: "Ferries and scholars cost Silver. Ganghwa Island\u2019s tidal Salt Pans evaporate seawater into salt to earn Silver. Click the Salt Pans on the south shore to collect ready salt revenue.",
      hint: 'Click the Salt Pans, then press "Harvest Salt".',
      focusNode: "saltpan",
      requiresAction: "harvest_salt"
    },
    {
      index: 3,
      title: "Step 3: Supply the Scholarly Workshop",
      body: "Your Workshop carves the Tripitaka Koreana woodblocks and advances Archive Preservation. It needs ink, paper, and wood to keep running. Click the Workshop and restock supplies to complete onboarding!",
      hint: 'Click the Workshop, then press "Restock Supplies".',
      focusNode: "workshop",
      requiresAction: "restock_workshop"
    }
  ];
  var CONCEPTS = {
    fog: {
      id: "fog",
      badge: "Weather Hazard \xB7 Coastal Fog",
      title: "Coastal Fog Rolls Across the Strait",
      body: "Thick sea fog reduces visibility along the Yeomha Strait. Grain ferries move 40% slower and face a small chance of losing their way and arriving late.",
      realWorld: "Real-World Logistics: Even today, harbor pilots and cargo ferries rely on schedules and weather forecasts to avoid bottlenecks when visibility drops."
    },
    monsoon: {
      id: "monsoon",
      badge: "Weather Hazard \xB7 Sudden Monsoon",
      title: "Sudden Monsoon Storm Approaches!",
      body: "Heavy summer rain and crosswinds sweep the peninsula. Ferries caught in open water move much slower and risk capsizing (35% fail chance on the Southern Tide Lane, lower on the Northern Strait Lane).",
      realWorld: "Practical Skill \u2014 Risk Management: Stocking extra Food Reserves before storm season lets you pause risky voyages instead of losing ships and raising Public Unrest."
    },
    ice: {
      id: "ice",
      badge: "Weather Hazard \xB7 Winter Ice Floes",
      title: "Winter Ice Floes Drift Into the Channel",
      body: "Freezing currents carry jagged ice floes into the strait. Ferries crawl at under half speed and risk hull damage. Use the shorter Northern Strait Lane or wait for clearer water.",
      realWorld: "Historical Fact: Ganghwa\u2019s swift, narrow strait protected Goryeo from mainland armies, but winter tides and ice made supplying the island a constant engineering challenge."
    },
    unrest: {
      id: "unrest",
      badge: "Civic Stability \xB7 Public Unrest",
      title: "Public Unrest Is Rising",
      body: "When Food Reserves fall below 30% or a grain ferry fails, citizens worry about shortages and Public Unrest climbs. Visit the Royal Granary for Emergency Relief or the Court Hall for a Mainland Court Appeal.",
      realWorld: "Civic Governance: Leaders balance long-term projects (like preserving archives) with immediate public needs (food security and crisis relief)."
    },
    supply_halt: {
      id: "supply_halt",
      badge: "Supply Chain \xB7 Workshop Halted",
      title: "Scholarly Workshop Out of Supplies!",
      body: "Archive preservation has paused because the workshop ran out of pine-soot ink, mulberry paper (hanji), and carved birch blocks. Open the Workshop and spend Silver to restock.",
      realWorld: "Supply Chain Thinking: Complex craft projects depend on steady inputs\u2014if one material runs out, the entire production line stops."
    },
    metal_type: {
      id: "metal_type",
      badge: "Innovation \xB7 Movable Metal Type",
      title: "Movable Metal Type Cast on Ganghwa!",
      body: "Your artisans have cast reusable bronze printing characters! Unlike single-use woodblocks, metal letters can be rearranged to print new books quickly\u2014doubling Archive Preservation speed and cutting supply use.",
      realWorld: "Historical Milestone: Goryeo scholars printed books with movable metal type on Ganghwa Island in the 1230s\u2014more than 200 years before Gutenberg\u2019s press in Europe!"
    },
    spoilage_raid: {
      id: "spoilage_raid",
      badge: "Resource Pressure \xB7 Granary Loss",
      title: "Grain Spoilage & Coastal Raid Pressure",
      body: "Damp coastal air and mainland raiders have damaged part of your stored grain. You can reinforce the Royal Granary with stone drying floors and guards to cut future losses in half.",
      realWorld: "Real-World Preservation: Proper storage infrastructure (dry ventilation and security) prevents waste and stretches limited supplies."
    }
  };
  var GLOSSARY_ENTRIES = [
    {
      term: "Ganghwa Island (1232\u20131270)",
      definition: "An island off Korea\u2019s west coast where the Goryeo court relocated its capital for nearly 40 years, using the narrow Yeomha Strait as a natural defense."
    },
    {
      term: "Tripitaka Koreana",
      definition: "A monumental collection of over 81,000 hand-carved wooden printing blocks created during the Goryeo dynasty to preserve Buddhist scriptures and cultural knowledge."
    },
    {
      term: "Movable Metal Type",
      definition: "Individual bronze characters cast in molds so printers could arrange, ink, print, and reuse letters for different pages\u2014pioneered in Goryeo Korea in the 13th century."
    },
    {
      term: "Grain Ferry (Sea-Lane Supply)",
      definition: "Wooden cargo boats transporting rice and barley across coastal straits from mainland farms to island granaries. Vulnerable to fog, monsoons, and winter ice."
    },
    {
      term: "Salt-Pan Revenue",
      definition: "Income earned by evaporating seawater in shallow coastal pools to harvest salt\u2014an essential food preservative and tax resource in medieval Korea."
    },
    {
      term: "Public Unrest",
      definition: "A measure of community worry and instability. It rises during food shortages or failed shipments and falls when leaders deliver Emergency Relief or aid."
    },
    {
      term: "Emergency Relief Distribution",
      definition: "Opening royal granaries and treasury funds to distribute food directly to families during a shortage, quickly restoring public trust."
    },
    {
      term: "Mainland Court Appeal",
      definition: "An official diplomatic request sent across the strait asking loyal mainland provinces for an emergency grain convoy and public reassurance."
    },
    {
      term: "Hanji (Mulberry Paper) & Ink",
      definition: "Durable handmade paper from mulberry bark and pine-soot ink used by Goryeo workshops to print crisp, long-lasting archive pages."
    }
  ];

  // src/scenes/MapScene.ts
  var MAP_W = 2048;
  var MAP_H = 1024;
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    nodeVisuals = /* @__PURE__ */ new Map();
    ferrySprites = /* @__PURE__ */ new Map();
    routeGraphics;
    weatherGraphics;
    fogOverlay;
    rainStreaks = [];
    iceFloes = [];
    pulseTime = 0;
    northCurve;
    southCurve;
    onFeedbackBound;
    onResizeBound;
    constructor(sim) {
      super({ key: "MapScene" });
      this.sim = sim;
    }
    init(data) {
      if (data?.sim) {
        this.sim = data.sim;
      }
      this.nodeVisuals.clear();
      this.ferrySprites.clear();
      this.rainStreaks = [];
      this.iceFloes = [];
      this.pulseTime = 0;
    }
    preload() {
      this.load.image("ganghwa_map", "assets/backgrounds/ganghwa_map.png");
      this.load.image("ferry_ship", "assets/sprites/ferry_ship.png");
      this.load.image("node_dock", "assets/sprites/node_dock.png");
      this.load.image("node_saltpan", "assets/sprites/node_saltpan.png");
      this.load.image("node_workshop", "assets/sprites/node_workshop.png");
      this.load.image("node_granary", "assets/sprites/node_granary.png");
      this.load.image("node_court", "assets/sprites/node_court.png");
      this.load.image("mainland_port", "assets/sprites/mainland_port.png");
    }
    create() {
      const bg = this.add.image(MAP_W / 2, MAP_H / 2, "ganghwa_map").setOrigin(0.5, 0.5).setDepth(0);
      bg.setInteractive();
      bg.on("pointerdown", () => {
        if (this.sim.screen === "playing" && !this.sim.activeConcept) {
          this.sim.selectNode(null);
        }
      });
      const dockMeta = NODE_METADATA.dock;
      const mainlandMeta = NODE_METADATA.mainland;
      const p0 = new import_phaser.default.Math.Vector2(dockMeta.nx * MAP_W + 46, dockMeta.ny * MAP_H);
      const p2 = new import_phaser.default.Math.Vector2(mainlandMeta.nx * MAP_W - 60, mainlandMeta.ny * MAP_H);
      this.northCurve = new import_phaser.default.Curves.QuadraticBezier(
        p0,
        new import_phaser.default.Math.Vector2(0.68 * MAP_W, 0.37 * MAP_H),
        p2
      );
      this.southCurve = new import_phaser.default.Curves.QuadraticBezier(
        p0,
        new import_phaser.default.Math.Vector2(0.68 * MAP_W, 0.72 * MAP_H),
        p2
      );
      this.routeGraphics = this.add.graphics().setDepth(5);
      const nodeIds = ["court", "workshop", "granary", "saltpan", "dock", "mainland"];
      for (const id of nodeIds) {
        this.createNodeVisual(id);
      }
      this.weatherGraphics = this.add.graphics().setDepth(40);
      this.fogOverlay = this.add.rectangle(MAP_W / 2, MAP_H / 2, MAP_W, MAP_H, 14280415, 0).setDepth(35);
      for (let i = 0; i < 90; i++) {
        this.rainStreaks.push({
          x: Math.random() * MAP_W,
          y: Math.random() * MAP_H,
          len: 26 + Math.random() * 26,
          speed: 680 + Math.random() * 280
        });
      }
      for (let i = 0; i < 24; i++) {
        this.iceFloes.push({
          x: 0.56 * MAP_W + Math.random() * 0.25 * MAP_W,
          y: Math.random() * MAP_H,
          r: 9 + Math.random() * 14,
          vy: 14 + Math.random() * 16,
          vx: -4 + Math.random() * 8
        });
      }
      this.onFeedbackBound = (ev) => this.spawnFloatingFeedback(ev);
      this.sim.on("feedback", this.onFeedbackBound);
      this.layoutCamera(this.scale.width, this.scale.height);
      this.onResizeBound = (gameSize) => {
        this.layoutCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        this.sim.off("feedback", this.onFeedbackBound);
        this.scale.off("resize", this.onResizeBound);
      });
    }
    createNodeVisual(id) {
      const meta = NODE_METADATA[id];
      const worldX = meta.nx * MAP_W;
      const worldY = meta.ny * MAP_H;
      const container = this.add.container(worldX, worldY).setDepth(15);
      const shadow = this.add.ellipse(0, 42, 136, 46, 1711645, 0.26);
      container.add(shadow);
      const halo = this.add.circle(0, 8, 78, 10731949, 0).setStrokeStyle(5, 3041886, 0);
      container.add(halo);
      const sprite = this.add.image(0, 0, meta.spriteKey).setScale(0.62).setOrigin(0.5, 0.55);
      container.add(sprite);
      const labelBg = this.add.rectangle(0, 68, 152, 28, 16052198, 0.94).setStrokeStyle(2, 1711645, 0.92);
      const labelText = this.add.text(0, 68, meta.shortName, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#1A1E1D"
      }).setOrigin(0.5, 0.5);
      container.add([labelBg, labelText]);
      const badgeBg = this.add.rectangle(0, -68, 136, 26, 3041886, 0.95).setStrokeStyle(2, 16052198, 0.9).setVisible(false);
      const badgeText = this.add.text(0, -68, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#F4EFE6"
      }).setOrigin(0.5, 0.5).setVisible(false);
      container.add([badgeBg, badgeText]);
      const hitZone = this.add.zone(0, 4, 168, 168).setInteractive({ useHandCursor: true });
      container.add(hitZone);
      hitZone.on("pointerover", () => {
        if (this.sim.screen !== "playing") return;
        sprite.setScale(0.67);
      });
      hitZone.on("pointerout", () => {
        sprite.setScale(0.62);
      });
      hitZone.on("pointerdown", (_pointer, _lx, _ly, event) => {
        event.stopPropagation();
        if (this.sim.screen === "playing" && !this.sim.activeConcept) {
          this.sim.selectNode(id);
        }
      });
      this.nodeVisuals.set(id, {
        id,
        container,
        sprite,
        halo,
        badgeBg,
        badgeText,
        worldX,
        worldY
      });
    }
    layoutCamera(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam || viewW <= 0 || viewH <= 0) return;
      const coverH = viewH / MAP_H;
      const fitPlayableW = viewW / (viewW < viewH ? 1320 : 1780);
      const zoom = Math.max(coverH, Math.min(viewW / MAP_W, fitPlayableW));
      cam.setZoom(Math.max(0.32, zoom));
      cam.centerOn(MAP_W * 0.515, MAP_H * 0.5);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.pulseTime += dt;
      this.sim.step(dt);
      const snap = this.sim.getSnapshot();
      this.renderSeaLanes(snap);
      this.renderNodes(snap);
      this.renderFerries(snap);
      this.renderWeather(snap, dt);
    }
    renderSeaLanes(snap) {
      const g = this.routeGraphics;
      g.clear();
      const drawDashedCurve = (curve, color, alpha, route) => {
        const steps = 28;
        g.lineStyle(4, color, alpha);
        for (let i = 0; i < steps; i += 2) {
          const t1 = (i + this.pulseTime * 0.7 % 2) / steps;
          const t2 = Math.min(1, t1 + 0.045);
          if (t1 >= 1) continue;
          const p1 = curve.getPoint(Math.min(1, t1));
          const p2 = curve.getPoint(t2);
          g.beginPath();
          g.moveTo(p1.x, p1.y);
          g.lineTo(p2.x, p2.y);
          g.strokePath();
        }
        const mid = curve.getPoint(0.5);
        const isRisky = (snap.weather === "monsoon" || snap.weather === "ice") && route === "south";
        g.fillStyle(isRisky ? 11881013 : 16052198, 0.92);
        g.lineStyle(2.5, 1711645, 0.9);
        g.fillCircle(mid.x, mid.y, 7);
        g.strokeCircle(mid.x, mid.y, 7);
      };
      const northColor = snap.weather === "clear" ? 1711645 : 6048292;
      const southColor = snap.weather === "monsoon" || snap.weather === "ice" ? 11881013 : 2896689;
      drawDashedCurve(this.northCurve, northColor, 0.65, "north");
      drawDashedCurve(this.southCurve, southColor, 0.65, "south");
    }
    renderNodes(snap) {
      const tutFocus = snap.tutorialActive && TUTORIAL_STEPS[snap.tutorialStep] ? TUTORIAL_STEPS[snap.tutorialStep].focusNode : null;
      const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 5.2);
      for (const [id, vis] of this.nodeVisuals.entries()) {
        const isSelected = snap.selectedNode === id;
        const isTut = tutFocus === id;
        if (isTut) {
          vis.halo.setFillStyle(14919498, 0.16 + pulse * 0.18);
          vis.halo.setStrokeStyle(6, 13928236, 0.7 + pulse * 0.3);
          vis.halo.setScale(0.95 + pulse * 0.12);
        } else if (isSelected) {
          vis.halo.setFillStyle(10731949, 0.25);
          vis.halo.setStrokeStyle(5, 3041886, 0.95);
          vis.halo.setScale(1);
        } else {
          vis.halo.setFillStyle(10731949, 0);
          vis.halo.setStrokeStyle(0, 3041886, 0);
        }
        let badgeLabel = "";
        let badgeColor = 3041886;
        if (id === "saltpan" && snap.saltCharge >= 80) {
          badgeLabel = "Salt Ready!";
          badgeColor = 3041886;
        } else if (id === "workshop" && snap.supplies <= 0) {
          badgeLabel = "Halted! Restock";
          badgeColor = 11881013;
        } else if (id === "workshop" && snap.supplies < 20) {
          badgeLabel = "Low Supplies";
          badgeColor = 12092981;
        } else if (id === "workshop" && !snap.metalTypeUnlocked && snap.archive >= 25 && snap.silver >= 45) {
          badgeLabel = "Metal Type Ready!";
          badgeColor = 3041886;
        } else if (id === "granary" && snap.food < 30) {
          badgeLabel = "Low Food!";
          badgeColor = 11881013;
        } else if (id === "court" && snap.unrest >= 55) {
          badgeLabel = "High Unrest!";
          badgeColor = 11881013;
        } else if (id === "dock" && snap.ferries.length > 0) {
          badgeLabel = `${snap.ferries.length} Sailing`;
          badgeColor = 3889229;
        }
        if (badgeLabel) {
          vis.badgeBg.setVisible(true).setFillStyle(badgeColor, 0.95);
          vis.badgeText.setVisible(true).setText(badgeLabel);
          vis.badgeBg.setSize(Math.max(118, vis.badgeText.width + 20), 26);
        } else {
          vis.badgeBg.setVisible(false);
          vis.badgeText.setVisible(false);
        }
      }
    }
    renderFerries(snap) {
      const activeIds = /* @__PURE__ */ new Set();
      for (const ferry of snap.ferries) {
        activeIds.add(ferry.id);
        let container = this.ferrySprites.get(ferry.id);
        if (!container) {
          container = this.add.container(0, 0).setDepth(25);
          const ship2 = this.add.image(0, 0, "ferry_ship").setScale(0.42);
          const tag2 = this.add.text(0, -34, "Grain", {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "14px",
            fontStyle: "bold",
            color: "#F4EFE6",
            backgroundColor: "#1A1E1D",
            padding: { x: 5, y: 2 }
          }).setOrigin(0.5, 0.5);
          container.add([ship2, tag2]);
          container.setData("ship", ship2);
          container.setData("tag", tag2);
          this.ferrySprites.set(ferry.id, container);
        }
        const curve = ferry.route === "north" ? this.northCurve : this.southCurve;
        const t = ferry.phase === "outbound" ? ferry.progress : 1 - ferry.progress;
        const clampedT = import_phaser.default.Math.Clamp(t, 0, 1);
        const pos = curve.getPoint(clampedT);
        const tangent = curve.getTangent(clampedT);
        let angle = Math.atan2(tangent.y, tangent.x);
        if (ferry.phase === "inbound") {
          angle += Math.PI;
        }
        container.setPosition(pos.x, pos.y + Math.sin(this.pulseTime * 4 + ferry.id) * 3);
        const ship = container.getData("ship");
        const tag = container.getData("tag");
        ship.setRotation(angle);
        tag.setText(ferry.phase === "outbound" ? "To Port" : `+${ferry.grainLoad} Food`);
      }
      for (const [id, container] of this.ferrySprites.entries()) {
        if (!activeIds.has(id)) {
          container.destroy();
          this.ferrySprites.delete(id);
        }
      }
    }
    renderWeather(snap, dt) {
      const g = this.weatherGraphics;
      g.clear();
      const targetFog = snap.weather === "fog" ? 0.34 : snap.weather === "monsoon" ? 0.14 : 0;
      this.fogOverlay.fillAlpha = import_phaser.default.Math.Linear(this.fogOverlay.fillAlpha, targetFog, Math.min(1, dt * 3));
      if (snap.weather === "monsoon") {
        g.lineStyle(2.5, 14215394, 0.6);
        for (const r of this.rainStreaks) {
          r.x -= r.speed * 0.28 * dt;
          r.y += r.speed * dt;
          if (r.y > MAP_H + 40) {
            r.y = -30;
            r.x = Math.random() * (MAP_W + 240);
          }
          g.beginPath();
          g.moveTo(r.x, r.y);
          g.lineTo(r.x - r.len * 0.28, r.y + r.len);
          g.strokePath();
        }
      } else if (snap.weather === "ice") {
        for (const floe of this.iceFloes) {
          floe.y += floe.vy * dt;
          floe.x += floe.vx * dt;
          if (floe.y > MAP_H + 30) {
            floe.y = -25;
            floe.x = 0.56 * MAP_W + Math.random() * 0.24 * MAP_W;
          }
          g.fillStyle(15266801, 0.85);
          g.lineStyle(2, 6061948, 0.75);
          g.fillEllipse(floe.x, floe.y, floe.r * 2.1, floe.r * 1.25);
          g.strokeEllipse(floe.x, floe.y, floe.r * 2.1, floe.r * 1.25);
        }
      }
    }
    spawnFloatingFeedback(ev) {
      const vis = this.nodeVisuals.get(ev.nodeId);
      if (!vis) return;
      const txt = this.add.text(vis.worldX, vis.worldY - 76, ev.text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "21px",
        fontStyle: "bold",
        color: ev.color,
        backgroundColor: "#F4EFE6",
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5, 0.5).setDepth(60);
      this.tweens.add({
        targets: txt,
        y: vis.worldY - 140,
        alpha: 0,
        duration: 1850,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/GameSim.ts
  var SEASONS = ["Spring", "Monsoon Summer", "Autumn", "Ice Winter"];
  var GameSim = class extends eventemitter3_default {
    screen = "title";
    paused = false;
    elapsedSeconds = 0;
    day = 1;
    season = "Spring";
    weather = "clear";
    upcomingWeather = null;
    weatherWarningTimer = 0;
    weatherDurationLeft = 0;
    nextWeatherCooldown = 16;
    food = 72;
    silver = 58;
    supplies = 65;
    archive = 0;
    unrest = 10;
    saltCharge = 100;
    // Ready immediately for onboarding step 2
    saltLevel = 1;
    granaryReinforced = false;
    metalTypeUnlocked = false;
    decreeTimer = 0;
    appealCooldown = 0;
    reliefCooldown = 0;
    starvationTimer = 0;
    ferries = [];
    ferriesCompleted = 0;
    ferriesLost = 0;
    nextFerryId = 1;
    selectedNode = null;
    tutorialActive = true;
    tutorialStep = 0;
    activeConcept = null;
    seenConcepts = /* @__PURE__ */ new Set();
    seenMilestones = /* @__PURE__ */ new Set();
    spoilageTimer = 26;
    printSfxTimer = 0;
    endReason = "";
    rngState = 12321270;
    rand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967296;
    }
    startNewGame(skipTutorial = false) {
      this.screen = "playing";
      this.paused = false;
      this.elapsedSeconds = 0;
      this.day = 1;
      this.season = "Spring";
      this.weather = "clear";
      this.upcomingWeather = null;
      this.weatherWarningTimer = 0;
      this.weatherDurationLeft = 0;
      this.nextWeatherCooldown = 15;
      this.food = 72;
      this.silver = 58;
      this.supplies = 65;
      this.archive = 0;
      this.unrest = 10;
      this.saltCharge = 100;
      this.saltLevel = 1;
      this.granaryReinforced = false;
      this.metalTypeUnlocked = false;
      this.decreeTimer = 0;
      this.appealCooldown = 0;
      this.reliefCooldown = 0;
      this.starvationTimer = 0;
      this.ferries = [];
      this.ferriesCompleted = 0;
      this.ferriesLost = 0;
      this.nextFerryId = 1;
      this.selectedNode = null;
      this.tutorialActive = !skipTutorial;
      this.tutorialStep = 0;
      this.activeConcept = null;
      this.seenConcepts.clear();
      this.seenMilestones.clear();
      this.spoilageTimer = 26;
      this.printSfxTimer = 0;
      this.endReason = "";
      this.rngState = 12321270;
      this.emit("stateChanged", this.getSnapshot());
      this.emit("toast", {
        text: "Welcome to Ganghwa Island! Reach 100% Cultural Archive Preservation.",
        danger: false
      });
    }
    togglePause() {
      if (this.screen !== "playing" || this.activeConcept) return;
      this.paused = !this.paused;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.getSnapshot());
    }
    setPaused(p) {
      this.paused = p;
      this.emit("stateChanged", this.getSnapshot());
    }
    selectNode(nodeId) {
      this.selectedNode = nodeId;
      if (nodeId) this.emit("sfx", "click");
      this.emit("stateChanged", this.getSnapshot());
    }
    advanceTutorial() {
      if (!this.tutorialActive) return;
      this.emit("sfx", "click");
      if (this.tutorialStep < TUTORIAL_STEPS.length - 1) {
        this.tutorialStep++;
        const step = TUTORIAL_STEPS[this.tutorialStep];
        if (step.focusNode) {
          this.selectedNode = step.focusNode;
        }
      } else {
        this.tutorialActive = false;
        this.emit("toast", {
          text: "Onboarding complete! Balance ferries, salt revenue, and archive preservation.",
          danger: false
        });
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    skipTutorial() {
      if (!this.tutorialActive) return;
      this.tutorialActive = false;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.getSnapshot());
    }
    checkTutorialAction(action) {
      if (!this.tutorialActive) return;
      const step = TUTORIAL_STEPS[this.tutorialStep];
      if (step && step.requiresAction === action) {
        this.advanceTutorial();
      }
    }
    triggerConcept(id) {
      if (this.seenConcepts.has(id) || this.screen !== "playing") return;
      this.seenConcepts.add(id);
      this.activeConcept = id;
      this.emit("stateChanged", this.getSnapshot());
    }
    dismissConcept() {
      if (!this.activeConcept) return;
      this.activeConcept = null;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.getSnapshot());
    }
    dispatchFerry(route = "north", freeAppeal = false) {
      if (this.screen !== "playing") return false;
      if (!freeAppeal && this.ferries.length >= 3) {
        this.emit("toast", { text: "Sea lanes busy! Wait for a ferry to return (max 3).", danger: false });
        return false;
      }
      const cost = freeAppeal ? 0 : route === "north" ? 12 : 18;
      const grainLoad = freeAppeal ? 20 : route === "north" ? 22 : 34;
      if (this.silver < cost) {
        this.emit("toast", { text: `Need ${cost} Silver to dispatch this ferry.`, danger: true });
        return false;
      }
      this.silver -= cost;
      this.ferries.push({
        id: this.nextFerryId++,
        route,
        phase: freeAppeal ? "inbound" : "outbound",
        progress: 0,
        grainLoad,
        riskChecked: false,
        delayed: false
      });
      this.emit("sfx", "ferry");
      this.emit("feedback", {
        nodeId: freeAppeal ? "mainland" : "dock",
        text: freeAppeal ? "Royal Grain Convoy Sailing!" : `Ferry Dispatched (-${cost} Silver)`,
        color: "#1A1E1D"
      });
      if (!freeAppeal) {
        this.checkTutorialAction("dispatch_ferry");
      }
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    harvestSalt() {
      if (this.screen !== "playing") return false;
      if (this.saltCharge < 40) {
        this.emit("toast", { text: "Salt brine is still evaporating. Wait for 40%+ readiness.", danger: false });
        return false;
      }
      const ratio = this.saltCharge / 100;
      const baseGain = this.saltLevel === 1 ? 20 : 30;
      const gain = Math.round(baseGain * ratio);
      this.silver += gain;
      this.saltCharge = 0;
      this.emit("sfx", "salt");
      this.emit("feedback", {
        nodeId: "saltpan",
        text: `+${gain} Silver (Salt Harvest)`,
        color: "#2E6A5E"
      });
      this.checkTutorialAction("harvest_salt");
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    upgradeSaltPans() {
      if (this.screen !== "playing" || this.saltLevel >= 2) return false;
      const cost = 35;
      if (this.silver < cost) return false;
      this.silver -= cost;
      this.saltLevel = 2;
      this.emit("sfx", "victory");
      this.emit("feedback", {
        nodeId: "saltpan",
        text: "Salt Pans Expanded! (+65% Revenue)",
        color: "#2E6A5E"
      });
      this.emit("toast", { text: "Expanded coastal salt pans boost Silver revenue!", danger: false });
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    restockWorkshop() {
      if (this.screen !== "playing") return false;
      const cost = 18;
      if (this.silver < cost || this.supplies >= 98) return false;
      this.silver -= cost;
      this.supplies = Math.min(100, this.supplies + 48);
      this.emit("sfx", "print");
      this.emit("feedback", {
        nodeId: "workshop",
        text: "+48 Ink & Paper Supplies",
        color: "#2E6A5E"
      });
      this.checkTutorialAction("restock_workshop");
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    upgradeMetalType() {
      if (this.screen !== "playing" || this.metalTypeUnlocked) return false;
      const cost = 45;
      if (this.silver < cost || this.archive < 25) return false;
      this.silver -= cost;
      this.metalTypeUnlocked = true;
      this.emit("sfx", "victory");
      this.emit("feedback", {
        nodeId: "workshop",
        text: "Movable Metal Type Unlocked! (2\xD7 Speed)",
        color: "#2E6A5E"
      });
      this.triggerConcept("metal_type");
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    distributeRelief() {
      if (this.screen !== "playing" || this.reliefCooldown > 0) return false;
      const silverCost = 16;
      const foodCost = 6;
      if (this.silver < silverCost || this.food < foodCost + 4) return false;
      this.silver -= silverCost;
      this.food = Math.max(0, this.food - foodCost);
      this.unrest = Math.max(0, this.unrest - 24);
      this.reliefCooldown = 12;
      this.emit("sfx", "relief");
      this.emit("feedback", {
        nodeId: "granary",
        text: "-24% Unrest (Emergency Relief)",
        color: "#2E6A5E"
      });
      this.emit("toast", { text: "Emergency Relief distributed! Citizens are reassured.", danger: false });
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    reinforceGranary() {
      if (this.screen !== "playing" || this.granaryReinforced) return false;
      const cost = 30;
      if (this.silver < cost) return false;
      this.silver -= cost;
      this.granaryReinforced = true;
      this.emit("sfx", "relief");
      this.emit("feedback", {
        nodeId: "granary",
        text: "Granary Reinforced! (-50% Spoilage)",
        color: "#2E6A5E"
      });
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    sendCourtAppeal() {
      if (this.screen !== "playing" || this.appealCooldown > 0) return false;
      const cost = 22;
      if (this.silver < cost) return false;
      this.silver -= cost;
      this.unrest = Math.max(0, this.unrest - 18);
      this.appealCooldown = 22;
      this.dispatchFerry("north", true);
      this.emit("sfx", "relief");
      this.emit("feedback", {
        nodeId: "court",
        text: "Court Appeal Sent (-18% Unrest + Convoy)",
        color: "#2E6A5E"
      });
      this.emit("toast", { text: "Mainland Court Appeal answered! Royal grain convoy inbound.", danger: false });
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    issueDecree() {
      if (this.screen !== "playing" || this.decreeTimer > 0) return false;
      const cost = 16;
      if (this.silver < cost) return false;
      this.silver -= cost;
      this.decreeTimer = 16;
      this.emit("sfx", "print");
      this.emit("feedback", {
        nodeId: "court",
        text: "Scholarly Decree! (+45% Archive Speed)",
        color: "#2E6A5E"
      });
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    step(dt) {
      if (this.screen !== "playing" || this.paused || this.activeConcept) return;
      const clampedDt = Math.min(dt, 0.25);
      this.elapsedSeconds += clampedDt;
      const newDay = Math.floor(this.elapsedSeconds / 15) + 1;
      if (newDay !== this.day) {
        this.day = newDay;
        this.season = SEASONS[Math.floor((this.day - 1) / 3) % SEASONS.length];
      }
      if (this.decreeTimer > 0) this.decreeTimer = Math.max(0, this.decreeTimer - clampedDt);
      if (this.appealCooldown > 0) this.appealCooldown = Math.max(0, this.appealCooldown - clampedDt);
      if (this.reliefCooldown > 0) this.reliefCooldown = Math.max(0, this.reliefCooldown - clampedDt);
      const passiveSilverRate = this.saltLevel === 1 ? 1.35 : 2.25;
      this.silver += passiveSilverRate * clampedDt;
      const saltChargeRate = this.saltLevel === 1 ? 7.2 : 9.5;
      this.saltCharge = Math.min(100, this.saltCharge + saltChargeRate * clampedDt);
      const tutorialFactor = this.tutorialActive ? 0.35 : 1;
      const foodDrain = 1.25 * tutorialFactor * clampedDt;
      this.food = Math.max(0, this.food - foodDrain);
      if (!this.tutorialActive) {
        this.spoilageTimer -= clampedDt;
        if (this.spoilageTimer <= 0) {
          this.spoilageTimer = 26 + this.rand() * 10;
          const loss = this.granaryReinforced ? 2.5 : 5.5;
          this.food = Math.max(0, this.food - loss);
          this.emit("feedback", {
            nodeId: "granary",
            text: `-${loss.toFixed(0)}% Food (Spoilage/Raids)`,
            color: "#B54A35"
          });
          if (!this.seenConcepts.has("spoilage_raid") && this.elapsedSeconds > 28) {
            this.triggerConcept("spoilage_raid");
          }
        }
      }
      if (this.supplies > 0) {
        const baseArchiveRate = this.metalTypeUnlocked ? 1.18 : 0.62;
        const decreeMult = this.decreeTimer > 0 ? 1.45 : 1;
        const supplyBurn = this.metalTypeUnlocked ? 0.85 : 1.45;
        this.archive = Math.min(100, this.archive + baseArchiveRate * decreeMult * clampedDt);
        this.supplies = Math.max(0, this.supplies - supplyBurn * tutorialFactor * clampedDt);
        this.printSfxTimer -= clampedDt;
        if (this.printSfxTimer <= 0) {
          this.printSfxTimer = 6.5;
        }
        for (const m of [25, 50, 75]) {
          if (this.archive >= m && !this.seenMilestones.has(m)) {
            this.seenMilestones.add(m);
            this.emit("sfx", "deliver");
            const msg = m === 25 ? "25% Archive Milestone: First Tripitaka Folio Carved! Movable Metal Type now available at Workshop." : m === 50 ? "50% Archive Milestone: Half of the Tripitaka Koreana woodblocks preserved!" : "75% Archive Milestone: Royal Scriptorium Seal earned \u2014 final quarter ahead!";
            this.emit("toast", { text: msg, danger: false });
          }
        }
        if (this.supplies <= 0) {
          this.emit("sfx", "fail");
          this.emit("toast", {
            text: "Workshop Halted! Restock ink & paper supplies at the Workshop.",
            danger: true
          });
          if (!this.tutorialActive) {
            this.triggerConcept("supply_halt");
          }
        }
      }
      if (!this.tutorialActive) {
        this.updateWeather(clampedDt);
      }
      this.updateFerries(clampedDt);
      if (this.food <= 0.1) {
        this.starvationTimer += clampedDt;
        this.unrest = Math.min(100, this.unrest + 3.8 * clampedDt);
      } else {
        this.starvationTimer = Math.max(0, this.starvationTimer - clampedDt * 2);
        if (this.food < 30) {
          this.unrest = Math.min(100, this.unrest + 1.75 * clampedDt);
        } else if (this.food >= 42 && this.unrest > 0) {
          this.unrest = Math.max(0, this.unrest - 0.35 * clampedDt);
        }
      }
      if (this.unrest >= 40 && !this.tutorialActive && !this.seenConcepts.has("unrest")) {
        this.triggerConcept("unrest");
      }
      if (this.archive >= 100) {
        this.screen = "victory";
        this.endReason = "You preserved 100% of the Ganghwa Island Archives \u2014 safeguarding the Tripitaka Koreana and Goryeo movable metal type for future generations!";
        this.emit("sfx", "victory");
        this.emit("stateChanged", this.getSnapshot());
        return;
      }
      if (this.unrest >= 100) {
        this.screen = "gameover";
        this.endReason = "Public Unrest reached 100%. Without steady grain ferries and emergency relief, the island court could no longer maintain order.";
        this.emit("sfx", "fail");
        this.emit("stateChanged", this.getSnapshot());
        return;
      }
      if (this.starvationTimer >= 16) {
        this.screen = "gameover";
        this.endReason = "Ganghwa Island Food Reserves remained empty for too long. Prioritize grain ferries and granary reinforcement to survive mainland pressure.";
        this.emit("sfx", "fail");
        this.emit("stateChanged", this.getSnapshot());
        return;
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    updateWeather(dt) {
      if (this.weatherWarningTimer > 0) {
        this.weatherWarningTimer -= dt;
        if (this.weatherWarningTimer <= 0 && this.upcomingWeather) {
          this.weather = this.upcomingWeather;
          this.upcomingWeather = null;
          this.weatherDurationLeft = 17 + this.rand() * 5;
          this.emit("sfx", "weather");
          this.emit("toast", {
            text: this.getWeatherActiveMessage(this.weather),
            danger: this.weather !== "fog"
          });
          this.triggerConcept(this.weather);
        }
        return;
      }
      if (this.weather !== "clear") {
        this.weatherDurationLeft -= dt;
        if (this.weatherDurationLeft <= 0) {
          this.weather = "clear";
          this.nextWeatherCooldown = 16 + this.rand() * 8;
          this.emit("toast", { text: "The strait clears! Sea lanes return to normal speed.", danger: false });
        }
        return;
      }
      this.nextWeatherCooldown -= dt;
      if (this.nextWeatherCooldown <= 0) {
        let next = "fog";
        if (this.season === "Monsoon Summer") next = "monsoon";
        else if (this.season === "Ice Winter") next = "ice";
        else {
          const roll = this.rand();
          next = roll < 0.45 ? "fog" : roll < 0.78 ? "monsoon" : "ice";
        }
        this.upcomingWeather = next;
        this.weatherWarningTimer = 8;
        this.emit("sfx", "weather");
        this.emit("toast", {
          text: `Weather Warning: ${this.getWeatherLabel(next)} arriving in 8s!`,
          danger: true
        });
      }
    }
    updateFerries(dt) {
      const speedMult = this.weather === "clear" ? 1 : this.weather === "fog" ? 0.62 : this.weather === "monsoon" ? 0.54 : 0.48;
      const surviving = [];
      for (const ferry of this.ferries) {
        const legDuration = ferry.route === "north" ? 4.6 : 6.2;
        ferry.progress += dt * speedMult / legDuration;
        if (ferry.phase === "inbound" && !ferry.riskChecked && ferry.progress >= 0.5) {
          ferry.riskChecked = true;
          const failChance = this.getFerryFailChance(ferry.route, this.weather);
          if (failChance > 0 && this.rand() < failChance) {
            this.ferriesLost++;
            this.unrest = Math.min(100, this.unrest + 14);
            this.emit("sfx", "fail");
            this.emit("feedback", {
              nodeId: "dock",
              text: `Ferry Lost in ${this.getWeatherLabel(this.weather)}! (+14% Unrest)`,
              color: "#B54A35"
            });
            this.emit("toast", {
              text: `A grain ferry was forced back by ${this.getWeatherLabel(this.weather)}! Unrest +14%.`,
              danger: true
            });
            continue;
          }
        }
        if (ferry.progress >= 1) {
          if (ferry.phase === "outbound") {
            ferry.phase = "inbound";
            ferry.progress = 0;
            surviving.push(ferry);
          } else {
            this.ferriesCompleted++;
            this.food = Math.min(100, this.food + ferry.grainLoad);
            this.emit("sfx", "deliver");
            this.emit("feedback", {
              nodeId: "dock",
              text: `+${ferry.grainLoad}% Food Delivered`,
              color: "#2E6A5E"
            });
          }
        } else {
          surviving.push(ferry);
        }
      }
      this.ferries = surviving;
    }
    getFerryFailChance(route, weather) {
      if (weather === "clear") return 0;
      if (weather === "fog") return route === "north" ? 0.05 : 0.12;
      if (weather === "monsoon") return route === "north" ? 0.14 : 0.35;
      if (weather === "ice") return route === "north" ? 0.12 : 0.3;
      return 0;
    }
    getWeatherLabel(w) {
      switch (w) {
        case "clear":
          return "Clear Seas";
        case "fog":
          return "Coastal Fog";
        case "monsoon":
          return "Sudden Monsoon";
        case "ice":
          return "Winter Ice Floes";
      }
    }
    getWeatherActiveMessage(w) {
      switch (w) {
        case "fog":
          return "Coastal Fog blankets the strait! Ferries move slower.";
        case "monsoon":
          return "Sudden Monsoon strikes! Open-water Southern Lane is hazardous.";
        case "ice":
          return "Winter Ice Floes fill the channel! Ferries crawl through the ice.";
        default:
          return "Clear Seas.";
      }
    }
    getScore() {
      return Math.round(
        this.archive * 10 + this.ferriesCompleted * 25 + (this.metalTypeUnlocked ? 150 : 0) + Math.max(0, 100 - this.unrest)
      );
    }
    getSnapshot() {
      return {
        screen: this.screen,
        paused: this.paused,
        elapsedSeconds: this.elapsedSeconds,
        day: this.day,
        season: this.season,
        weather: this.weather,
        upcomingWeather: this.upcomingWeather,
        weatherWarningTimer: this.weatherWarningTimer,
        weatherDurationLeft: this.weatherDurationLeft,
        food: this.food,
        silver: this.silver,
        supplies: this.supplies,
        archive: this.archive,
        unrest: this.unrest,
        saltCharge: this.saltCharge,
        saltLevel: this.saltLevel,
        granaryReinforced: this.granaryReinforced,
        metalTypeUnlocked: this.metalTypeUnlocked,
        decreeTimer: this.decreeTimer,
        appealCooldown: this.appealCooldown,
        reliefCooldown: this.reliefCooldown,
        starvationTimer: this.starvationTimer,
        ferries: this.ferries.map((f) => ({ ...f })),
        ferriesCompleted: this.ferriesCompleted,
        ferriesLost: this.ferriesLost,
        selectedNode: this.selectedNode,
        tutorialActive: this.tutorialActive,
        tutorialStep: this.tutorialStep,
        activeConcept: this.activeConcept,
        endReason: this.endReason,
        score: this.getScore()
      };
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    callbacks;
    toastTimeout = null;
    lastActionSignature = "";
    lastSelectedNode = null;
    glossaryOpen = false;
    pausedBeforeGlossary = false;
    // DOM elements
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    titleModal = document.getElementById("title-modal");
    conceptModal = document.getElementById("concept-modal");
    glossaryModal = document.getElementById("glossary-modal");
    endModal = document.getElementById("end-modal");
    alertBanner = document.getElementById("alert-banner");
    statFood = document.getElementById("stat-food");
    statUnrest = document.getElementById("stat-unrest");
    valFood = document.getElementById("val-food");
    barFood = document.getElementById("bar-food");
    valSilver = document.getElementById("val-silver");
    valUnrest = document.getElementById("val-unrest");
    barUnrest = document.getElementById("bar-unrest");
    valArchive = document.getElementById("val-archive");
    barArchive = document.getElementById("bar-archive");
    weatherPill = document.getElementById("weather-pill");
    valSeason = document.getElementById("val-season");
    valWeather = document.getElementById("val-weather");
    btnPause = document.getElementById("btn-pause");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    tutorialCard = document.getElementById("tutorial-card");
    tutStepLabel = document.getElementById("tut-step-label");
    tutTitle = document.getElementById("tut-title");
    tutBody = document.getElementById("tut-body");
    tutHint = document.getElementById("tut-hint");
    btnTutNext = document.getElementById("btn-tut-next");
    btnTutSkip = document.getElementById("btn-tut-skip");
    nodePanel = document.getElementById("node-panel");
    nodeTitle = document.getElementById("node-title");
    nodeDesc = document.getElementById("node-desc");
    nodeStatus = document.getElementById("node-status");
    nodeActions = document.getElementById("node-actions");
    btnNodeClose = document.getElementById("btn-node-close");
    conceptBadge = document.getElementById("concept-badge");
    conceptTitle = document.getElementById("concept-title");
    conceptBody = document.getElementById("concept-body");
    conceptRealworld = document.getElementById("concept-realworld");
    btnConceptOk = document.getElementById("btn-concept-ok");
    glossaryList = document.getElementById("glossary-list");
    btnGlossaryClose = document.getElementById("btn-glossary-close");
    btnGlossaryDone = document.getElementById("btn-glossary-done");
    endBadge = document.getElementById("end-badge");
    endTitle = document.getElementById("end-title");
    endBody = document.getElementById("end-body");
    endStats = document.getElementById("end-stats");
    btnPlayAgain = document.getElementById("btn-play-again");
    btnStartGame = document.getElementById("btn-start-game");
    constructor(sim, callbacks) {
      this.sim = sim;
      this.callbacks = callbacks;
      this.populateGlossary();
      this.bindEvents();
      this.sim.on("stateChanged", (snap) => this.render(snap));
      this.sim.on("toast", (ev) => this.showToast(ev.text, !!ev.danger));
      this.render(this.sim.getSnapshot());
    }
    populateGlossary() {
      this.glossaryList.innerHTML = "";
      for (const item of GLOSSARY_ENTRIES) {
        const div = document.createElement("div");
        div.className = "glossary-item";
        div.innerHTML = `<div class="glossary-term">${item.term}</div><div class="glossary-def">${item.definition}</div>`;
        this.glossaryList.appendChild(div);
      }
    }
    bindEvents() {
      this.btnStartGame.addEventListener("click", () => this.callbacks.onStartGame());
      this.btnPlayAgain.addEventListener("click", () => this.callbacks.onStartGame());
      this.btnPause.addEventListener("click", () => this.sim.togglePause());
      this.btnMute.addEventListener("click", () => {
        const muted = this.callbacks.onToggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.btnGlossary.addEventListener("click", () => this.openGlossary());
      this.btnGlossaryClose.addEventListener("click", () => this.closeGlossary());
      this.btnGlossaryDone.addEventListener("click", () => this.closeGlossary());
      this.btnTutNext.addEventListener("click", () => this.sim.advanceTutorial());
      this.btnTutSkip.addEventListener("click", () => this.sim.skipTutorial());
      this.btnNodeClose.addEventListener("click", () => this.sim.selectNode(null));
      this.btnConceptOk.addEventListener("click", () => this.sim.dismissConcept());
    }
    openGlossary() {
      if (this.glossaryOpen) return;
      this.glossaryOpen = true;
      this.pausedBeforeGlossary = this.sim.paused;
      this.sim.setPaused(true);
      this.glossaryModal.classList.remove("hidden");
    }
    closeGlossary() {
      if (!this.glossaryOpen) return;
      this.glossaryOpen = false;
      this.glossaryModal.classList.add("hidden");
      if (!this.pausedBeforeGlossary) {
        this.sim.setPaused(false);
      }
    }
    showToast(text, danger) {
      this.alertBanner.textContent = text;
      this.alertBanner.classList.toggle("danger", danger);
      this.alertBanner.classList.remove("hidden");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.alertBanner.classList.add("hidden");
      }, 4400);
    }
    render(snap) {
      const isPlaying = snap.screen === "playing";
      const isTitle = snap.screen === "title";
      const isEnd = snap.screen === "victory" || snap.screen === "gameover";
      this.titleModal.classList.toggle("hidden", !isTitle);
      this.hudTop.classList.toggle("hidden", isTitle);
      this.hudBottom.classList.toggle("hidden", !isPlaying);
      this.endModal.classList.toggle("hidden", !isEnd);
      const foodPct = Math.round(snap.food);
      const unrestPct = Math.round(snap.unrest);
      const archivePct = Math.floor(snap.archive);
      const silverAmt = Math.floor(snap.silver);
      this.valFood.textContent = `${foodPct}%`;
      this.barFood.style.width = `${foodPct}%`;
      this.barFood.style.backgroundColor = foodPct < 30 ? "#B54A35" : foodPct < 55 ? "#B88635" : "#4A6B57";
      this.statFood.classList.toggle("danger", foodPct < 30);
      this.valSilver.textContent = `${silverAmt}`;
      this.valUnrest.textContent = `${unrestPct}%`;
      this.barUnrest.style.width = `${unrestPct}%`;
      this.barUnrest.style.backgroundColor = unrestPct >= 65 ? "#B54A35" : unrestPct >= 35 ? "#B88635" : "#7A9E87";
      this.statUnrest.classList.toggle("danger", unrestPct >= 65);
      this.valArchive.textContent = `${archivePct}%`;
      this.barArchive.style.width = `${archivePct}%`;
      this.valSeason.textContent = `Day ${snap.day} \xB7 ${snap.season}`;
      if (snap.weatherWarningTimer > 0 && snap.upcomingWeather) {
        this.valWeather.textContent = `\u26A0 ${this.sim.getWeatherLabel(snap.upcomingWeather)} (${Math.ceil(snap.weatherWarningTimer)}s)`;
        this.weatherPill.className = "weather-pill warning";
      } else if (snap.weather !== "clear") {
        this.valWeather.textContent = `${this.sim.getWeatherLabel(snap.weather)} (${Math.ceil(snap.weatherDurationLeft)}s)`;
        this.weatherPill.className = "weather-pill hazard";
      } else {
        this.valWeather.textContent = "Clear Seas";
        this.weatherPill.className = "weather-pill";
      }
      this.btnPause.textContent = snap.paused ? "Resume" : "Pause";
      this.btnPause.classList.toggle("active", snap.paused);
      if (isPlaying && snap.tutorialActive && !snap.activeConcept) {
        const step = TUTORIAL_STEPS[snap.tutorialStep];
        this.tutorialCard.classList.remove("hidden");
        this.tutStepLabel.textContent = `Step ${snap.tutorialStep + 1} of ${TUTORIAL_STEPS.length} \xB7 Interactive Onboarding`;
        this.tutTitle.textContent = step.title;
        this.tutBody.textContent = step.body;
        this.tutHint.textContent = step.hint;
        this.btnTutNext.textContent = snap.tutorialStep === TUTORIAL_STEPS.length - 1 ? "Finish" : "Next";
      } else {
        this.tutorialCard.classList.add("hidden");
      }
      if (isPlaying && snap.activeConcept) {
        const entry = CONCEPTS[snap.activeConcept];
        this.conceptBadge.textContent = entry.badge;
        this.conceptTitle.textContent = entry.title;
        this.conceptBody.textContent = entry.body;
        this.conceptRealworld.textContent = entry.realWorld;
        this.conceptModal.classList.remove("hidden");
      } else {
        this.conceptModal.classList.add("hidden");
      }
      if (isPlaying && snap.selectedNode && !snap.activeConcept) {
        this.renderNodePanel(snap, snap.selectedNode);
        this.nodePanel.classList.remove("hidden");
      } else {
        this.nodePanel.classList.add("hidden");
        this.lastSelectedNode = null;
        this.lastActionSignature = "";
      }
      if (isEnd) {
        const won = snap.screen === "victory";
        this.endBadge.textContent = won ? "Archive Preserved \xB7 Victory" : "Administration Collapsed";
        this.endTitle.textContent = won ? "Tripitaka Koreana Safeguarded!" : "Ganghwa Court Overwhelmed";
        this.endBody.textContent = snap.endReason;
        this.endStats.innerHTML = `
        <div class="summary-stat"><span>Archive Preserved</span><strong>${Math.floor(snap.archive)}%</strong></div>
        <div class="summary-stat"><span>Days Governed</span><strong>Day ${snap.day}</strong></div>
        <div class="summary-stat"><span>Ferries Completed</span><strong>${snap.ferriesCompleted}</strong></div>
        <div class="summary-stat"><span>Printing Tech</span><strong>${snap.metalTypeUnlocked ? "Metal Type" : "Woodblocks"}</strong></div>
      `;
      }
    }
    renderNodePanel(snap, nodeId) {
      const meta = NODE_METADATA[nodeId];
      this.nodeTitle.textContent = meta.name;
      this.nodeDesc.textContent = meta.description;
      const actions = [];
      let status = "";
      if (nodeId === "dock") {
        const northRisk = Math.round(this.sim.getFerryFailChance("north", snap.weather) * 100);
        const southRisk = Math.round(this.sim.getFerryFailChance("south", snap.weather) * 100);
        status = `${snap.ferries.length}/3 Ferries Sailing`;
        actions.push({
          title: "Dispatch Northern Strait Ferry",
          sub: `12 Silver \u2192 +22% Food \xB7 Fast (${northRisk}% weather risk)`,
          variant: "primary",
          disabled: snap.silver < 12 || snap.ferries.length >= 3,
          onClick: () => this.sim.dispatchFerry("north")
        });
        actions.push({
          title: "Dispatch Southern Tide Ferry",
          sub: `18 Silver \u2192 +34% Food \xB7 Larger haul (${southRisk}% weather risk)`,
          disabled: snap.silver < 18 || snap.ferries.length >= 3,
          onClick: () => this.sim.dispatchFerry("south")
        });
      } else if (nodeId === "saltpan") {
        const readyPct = Math.floor(snap.saltCharge);
        const gain = Math.round((snap.saltLevel === 1 ? 20 : 30) * (snap.saltCharge / 100));
        status = `Salt Crust: ${readyPct}%`;
        actions.push({
          title: `Harvest Salt (+${gain} Silver)`,
          sub: readyPct >= 40 ? "Collect evaporated coastal salt now" : "Wait for brine to reach 40%",
          variant: "primary",
          disabled: readyPct < 40,
          onClick: () => this.sim.harvestSalt()
        });
        if (snap.saltLevel < 2) {
          actions.push({
            title: "Expand Salt Pans",
            sub: "35 Silver \u2192 Permanently boost passive & harvest Silver",
            disabled: snap.silver < 35,
            onClick: () => this.sim.upgradeSaltPans()
          });
        }
      } else if (nodeId === "workshop") {
        const supPct = Math.round(snap.supplies);
        status = supPct <= 0 ? "HALTED \xB7 0% Supplies" : `Supplies: ${supPct}% \xB7 ${snap.metalTypeUnlocked ? "Metal Type" : "Woodblocks"}`;
        actions.push({
          title: "Restock Ink & Paper Supplies",
          sub: "18 Silver \u2192 +48% Supplies (keeps archive carving active)",
          variant: "primary",
          disabled: snap.silver < 18 || supPct >= 98,
          onClick: () => this.sim.restockWorkshop()
        });
        if (!snap.metalTypeUnlocked) {
          const unlockedReq = snap.archive >= 25;
          actions.push({
            title: "Cast Movable Metal Type",
            sub: unlockedReq ? "45 Silver \u2192 2\xD7 Archive Speed & lower supply burn!" : "Requires 25% Archive Preservation & 45 Silver",
            variant: "warn",
            disabled: !unlockedReq || snap.silver < 45,
            onClick: () => this.sim.upgradeMetalType()
          });
        }
      } else if (nodeId === "granary") {
        status = `Food: ${Math.round(snap.food)}% \xB7 ${snap.granaryReinforced ? "Reinforced" : "Standard"}`;
        actions.push({
          title: "Distribute Emergency Relief",
          sub: snap.reliefCooldown > 0 ? `Cooldown: ${Math.ceil(snap.reliefCooldown)}s` : "16 Silver, 6% Food \u2192 -24% Public Unrest",
          variant: "primary",
          disabled: snap.reliefCooldown > 0 || snap.silver < 16 || snap.food < 10,
          onClick: () => this.sim.distributeRelief()
        });
        if (!snap.granaryReinforced) {
          actions.push({
            title: "Reinforce Royal Granary",
            sub: "30 Silver \u2192 Cuts spoilage & raid food loss in half",
            disabled: snap.silver < 30,
            onClick: () => this.sim.reinforceGranary()
          });
        }
      } else if (nodeId === "court") {
        status = `Unrest: ${Math.round(snap.unrest)}%`;
        actions.push({
          title: "Send Mainland Court Appeal",
          sub: snap.appealCooldown > 0 ? `Cooldown: ${Math.ceil(snap.appealCooldown)}s` : "22 Silver \u2192 -18% Unrest + Emergency Royal Grain Convoy",
          variant: "primary",
          disabled: snap.appealCooldown > 0 || snap.silver < 22,
          onClick: () => this.sim.sendCourtAppeal()
        });
        actions.push({
          title: "Issue Scholarly Decree",
          sub: snap.decreeTimer > 0 ? `Active: ${Math.ceil(snap.decreeTimer)}s remaining` : "16 Silver \u2192 +45% Archive Speed for 16s",
          disabled: snap.decreeTimer > 0 || snap.silver < 16,
          onClick: () => this.sim.issueDecree()
        });
      } else if (nodeId === "mainland") {
        status = `Strait: ${this.sim.getWeatherLabel(snap.weather)}`;
        actions.push({
          title: "Open Ferry Dock Dispatch",
          sub: "Jump to Ganghwa Ferry Dock to launch a grain ferry",
          variant: "primary",
          disabled: false,
          onClick: () => this.sim.selectNode("dock")
        });
      }
      this.nodeStatus.textContent = status;
      const sig = nodeId + "|" + actions.map((a) => `${a.title}:${a.sub}:${a.disabled}`).join("|");
      if (sig !== this.lastActionSignature || this.lastSelectedNode !== nodeId) {
        this.lastActionSignature = sig;
        this.lastSelectedNode = nodeId;
        this.nodeActions.innerHTML = "";
        for (const act of actions) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `action-btn ${act.variant ?? ""}`.trim();
          btn.disabled = act.disabled;
          btn.innerHTML = `<span class="action-btn-title">${act.title}</span><span class="action-btn-sub">${act.sub}</span>`;
          btn.addEventListener("click", act.onClick);
          this.nodeActions.appendChild(btn);
        }
      }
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
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: "ganghwa_archives_muted"
    });
    const audioManifest = {
      bgm: "assets/audio/bgm_celadon.mp3",
      click: "assets/audio/sfx_click.wav",
      ferry: "assets/audio/sfx_ferry.wav",
      deliver: "assets/audio/sfx_deliver.wav",
      salt: "assets/audio/sfx_salt.wav",
      print: "assets/audio/sfx_print.wav",
      weather: "assets/audio/sfx_weather.wav",
      relief: "assets/audio/sfx_relief.wav",
      fail: "assets/audio/sfx_fail.wav",
      victory: "assets/audio/sfx_victory.wav"
    };
    let audioLoaded = false;
    let bgmStarted = false;
    const unlockAndStartAudio = async () => {
      audio.unlock();
      if (!audioLoaded) {
        audioLoaded = true;
        await audio.load(audioManifest);
      }
      if (!bgmStarted) {
        bgmStarted = true;
        audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    };
    const sim = new GameSim();
    sim.on("sfx", (key) => {
      if (audioLoaded) {
        audio.playSfx(key, { jitter: 0.05 });
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#7A9E87",
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [new MapScene(sim)]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    new HudController(sim, {
      onStartGame: () => {
        void unlockAndStartAudio();
        sim.startNewGame(false);
      },
      onToggleMute: () => {
        void unlockAndStartAudio();
        audio.toggleMute();
        return audio.isMuted();
      }
    });
    window.addEventListener("keydown", (ev) => {
      if (sim.screen !== "playing") return;
      if (ev.code === "Space") {
        ev.preventDefault();
        sim.togglePause();
      } else if (ev.code === "Escape") {
        if (sim.activeConcept) sim.dismissConcept();
        else sim.selectNode(null);
      }
    });
    window.game = {
      get state() {
        const s = sim.getSnapshot();
        return {
          screen: s.screen === "victory" ? "gameover" : s.screen,
          score: s.score,
          lives: s.unrest >= 100 ? 0 : 1,
          food: Math.round(s.food),
          silver: Math.floor(s.silver),
          unrest: Math.round(s.unrest),
          archive: Math.floor(s.archive),
          supplies: Math.round(s.supplies),
          day: s.day,
          weather: s.weather,
          ferries: s.ferries.length,
          tutorialStep: s.tutorialActive ? s.tutorialStep : -1,
          player: { x: 0.5, y: 0.5 }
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
      startGame() {
        sim.startNewGame(false);
      },
      selectNode(node) {
        sim.selectNode(node);
      },
      dispatchFerry(route = "north") {
        return sim.dispatchFerry(route);
      },
      skipTutorial() {
        sim.skipTutorial();
      },
      dismissConcept() {
        sim.dismissConcept();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWp3QlREMC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi9zcmMvZGF0YS9lZHVjYXRpb24udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltL0dhbWVTaW0udHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGNyZWF0ZUF1ZGlvIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IEdhbWVTaW0gfSBmcm9tICcuL3NpbS9HYW1lU2ltJztcbmltcG9ydCB7IEZlcnJ5Um91dGVJZCwgTm9kZUlkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGlmIGZvbnQgcmVhZGluZXNzIGNoZWNrIGZhaWxzXG4gICAgfVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICBtdXRlU3RvcmFnZUtleTogJ2dhbmdod2FfYXJjaGl2ZXNfbXV0ZWQnXG4gIH0pO1xuXG4gIGNvbnN0IGF1ZGlvTWFuaWZlc3Q6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9jZWxhZG9uLm1wMycsXG4gICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgZmVycnk6ICdhc3NldHMvYXVkaW8vc2Z4X2ZlcnJ5LndhdicsXG4gICAgZGVsaXZlcjogJ2Fzc2V0cy9hdWRpby9zZnhfZGVsaXZlci53YXYnLFxuICAgIHNhbHQ6ICdhc3NldHMvYXVkaW8vc2Z4X3NhbHQud2F2JyxcbiAgICBwcmludDogJ2Fzc2V0cy9hdWRpby9zZnhfcHJpbnQud2F2JyxcbiAgICB3ZWF0aGVyOiAnYXNzZXRzL2F1ZGlvL3NmeF93ZWF0aGVyLndhdicsXG4gICAgcmVsaWVmOiAnYXNzZXRzL2F1ZGlvL3NmeF9yZWxpZWYud2F2JyxcbiAgICBmYWlsOiAnYXNzZXRzL2F1ZGlvL3NmeF9mYWlsLndhdicsXG4gICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnXG4gIH07XG5cbiAgbGV0IGF1ZGlvTG9hZGVkID0gZmFsc2U7XG4gIGxldCBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3QgdW5sb2NrQW5kU3RhcnRBdWRpbyA9IGFzeW5jICgpID0+IHtcbiAgICBhdWRpby51bmxvY2soKTtcbiAgICBpZiAoIWF1ZGlvTG9hZGVkKSB7XG4gICAgICBhdWRpb0xvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCBhdWRpby5sb2FkKGF1ZGlvTWFuaWZlc3QpO1xuICAgIH1cbiAgICBpZiAoIWJnbVN0YXJ0ZWQpIHtcbiAgICAgIGJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBzaW0gPSBuZXcgR2FtZVNpbSgpO1xuICBzaW0ub24oJ3NmeCcsIChrZXk6IHN0cmluZykgPT4ge1xuICAgIGlmIChhdWRpb0xvYWRlZCkge1xuICAgICAgYXVkaW8ucGxheVNmeChrZXksIHsgaml0dGVyOiAwLjA1IH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gQm9vdCBQaGFzZXIgNCBNYXBTY2VuZVxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyM3QTlFODcnLFxuICAgIHJlbmRlcjoge1xuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgICAgYW50aWFsaWFzOiB0cnVlXG4gICAgfSxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVJcbiAgICB9LFxuICAgIHNjZW5lOiBbbmV3IE1hcFNjZW5lKHNpbSldXG4gIH0pO1xuXG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBXaXJlIEhVRCBDb250cm9sbGVyXG4gIG5ldyBIdWRDb250cm9sbGVyKHNpbSwge1xuICAgIG9uU3RhcnRHYW1lOiAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9ja0FuZFN0YXJ0QXVkaW8oKTtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgIH0sXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9ja0FuZFN0YXJ0QXVkaW8oKTtcbiAgICAgIGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHJldHVybiBhdWRpby5pc011dGVkKCk7XG4gICAgfVxuICB9KTtcblxuICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIGNvbnZlbmllbmNlIChTcGFjZSA9IFBhdXNlLCBFc2MgPSBjbG9zZSBub2RlIHBhbmVsKVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChldikgPT4ge1xuICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAoZXYuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHNpbS50b2dnbGVQYXVzZSgpO1xuICAgIH0gZWxzZSBpZiAoZXYuY29kZSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgIGlmIChzaW0uYWN0aXZlQ29uY2VwdCkgc2ltLmRpc21pc3NDb25jZXB0KCk7XG4gICAgICBlbHNlIHNpbS5zZWxlY3ROb2RlKG51bGwpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3QgcyA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NyZWVuOiBzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknID8gJ2dhbWVvdmVyJyA6IHMuc2NyZWVuLFxuICAgICAgICBzY29yZTogcy5zY29yZSxcbiAgICAgICAgbGl2ZXM6IHMudW5yZXN0ID49IDEwMCA/IDAgOiAxLFxuICAgICAgICBmb29kOiBNYXRoLnJvdW5kKHMuZm9vZCksXG4gICAgICAgIHNpbHZlcjogTWF0aC5mbG9vcihzLnNpbHZlciksXG4gICAgICAgIHVucmVzdDogTWF0aC5yb3VuZChzLnVucmVzdCksXG4gICAgICAgIGFyY2hpdmU6IE1hdGguZmxvb3Iocy5hcmNoaXZlKSxcbiAgICAgICAgc3VwcGxpZXM6IE1hdGgucm91bmQocy5zdXBwbGllcyksXG4gICAgICAgIGRheTogcy5kYXksXG4gICAgICAgIHdlYXRoZXI6IHMud2VhdGhlcixcbiAgICAgICAgZmVycmllczogcy5mZXJyaWVzLmxlbmd0aCxcbiAgICAgICAgdHV0b3JpYWxTdGVwOiBzLnR1dG9yaWFsQWN0aXZlID8gcy50dXRvcmlhbFN0ZXAgOiAtMSxcbiAgICAgICAgcGxheWVyOiB7IHg6IDAuNSwgeTogMC41IH1cbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4xKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoZmFsc2UpO1xuICAgIH0sXG4gICAgc2VsZWN0Tm9kZShub2RlOiBOb2RlSWQgfCBudWxsKSB7XG4gICAgICBzaW0uc2VsZWN0Tm9kZShub2RlKTtcbiAgICB9LFxuICAgIGRpc3BhdGNoRmVycnkocm91dGU6IEZlcnJ5Um91dGVJZCA9ICdub3J0aCcpIHtcbiAgICAgIHJldHVybiBzaW0uZGlzcGF0Y2hGZXJyeShyb3V0ZSk7XG4gICAgfSxcbiAgICBza2lwVHV0b3JpYWwoKSB7XG4gICAgICBzaW0uc2tpcFR1dG9yaWFsKCk7XG4gICAgfSxcbiAgICBkaXNtaXNzQ29uY2VwdCgpIHtcbiAgICAgIHNpbS5kaXNtaXNzQ29uY2VwdCgpO1xuICAgIH1cbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgTk9ERV9NRVRBREFUQSwgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBGZWVkYmFja0V2ZW50LCBHYW1lU2ltIH0gZnJvbSAnLi4vc2ltL0dhbWVTaW0nO1xuaW1wb3J0IHsgRmVycnlSb3V0ZUlkLCBOb2RlSWQsIFNpbVNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBNQVBfVyA9IDIwNDg7XG5jb25zdCBNQVBfSCA9IDEwMjQ7XG5cbmludGVyZmFjZSBOb2RlVmlzdWFsIHtcbiAgaWQ6IE5vZGVJZDtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaGFsbzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgYmFkZ2VUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgd29ybGRYOiBudW1iZXI7XG4gIHdvcmxkWTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUmFpblN0cmVhayB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBsZW46IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEljZUZsb2Uge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgcjogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IEdhbWVTaW07XG4gIHByaXZhdGUgbm9kZVZpc3VhbHMgPSBuZXcgTWFwPE5vZGVJZCwgTm9kZVZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBmZXJyeVNwcml0ZXMgPSBuZXcgTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcj4oKTtcbiAgcHJpdmF0ZSByb3V0ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdlYXRoZXJHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmb2dPdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcblxuICBwcml2YXRlIHJhaW5TdHJlYWtzOiBSYWluU3RyZWFrW10gPSBbXTtcbiAgcHJpdmF0ZSBpY2VGbG9lczogSWNlRmxvZVtdID0gW107XG4gIHByaXZhdGUgcHVsc2VUaW1lID0gMDtcblxuICBwcml2YXRlIG5vcnRoQ3VydmUhOiBQaGFzZXIuQ3VydmVzLlF1YWRyYXRpY0JlemllcjtcbiAgcHJpdmF0ZSBzb3V0aEN1cnZlITogUGhhc2VyLkN1cnZlcy5RdWFkcmF0aWNCZXppZXI7XG5cbiAgcHJpdmF0ZSBvbkZlZWRiYWNrQm91bmQhOiAoZXY6IEZlZWRiYWNrRXZlbnQpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25SZXNpemVCb3VuZCE6IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcihzaW06IEdhbWVTaW0pIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0KGRhdGE/OiB7IHNpbT86IEdhbWVTaW0gfSk6IHZvaWQge1xuICAgIGlmIChkYXRhPy5zaW0pIHtcbiAgICAgIHRoaXMuc2ltID0gZGF0YS5zaW07XG4gICAgfVxuICAgIHRoaXMubm9kZVZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmZlcnJ5U3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMucmFpblN0cmVha3MgPSBbXTtcbiAgICB0aGlzLmljZUZsb2VzID0gW107XG4gICAgdGhpcy5wdWxzZVRpbWUgPSAwO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdnYW5naHdhX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvZ2FuZ2h3YV9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdmZXJyeV9zaGlwJywgJ2Fzc2V0cy9zcHJpdGVzL2ZlcnJ5X3NoaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdub2RlX2RvY2snLCAnYXNzZXRzL3Nwcml0ZXMvbm9kZV9kb2NrLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbm9kZV9zYWx0cGFuJywgJ2Fzc2V0cy9zcHJpdGVzL25vZGVfc2FsdHBhbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25vZGVfd29ya3Nob3AnLCAnYXNzZXRzL3Nwcml0ZXMvbm9kZV93b3Jrc2hvcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25vZGVfZ3JhbmFyeScsICdhc3NldHMvc3ByaXRlcy9ub2RlX2dyYW5hcnkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdub2RlX2NvdXJ0JywgJ2Fzc2V0cy9zcHJpdGVzL25vZGVfY291cnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYWlubGFuZF9wb3J0JywgJ2Fzc2V0cy9zcHJpdGVzL21haW5sYW5kX3BvcnQucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIEJhc2UgbWFwIGltYWdlXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5pbWFnZShNQVBfVyAvIDIsIE1BUF9IIC8gMiwgJ2dhbmdod2FfbWFwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcbiAgICBiZy5zZXRJbnRlcmFjdGl2ZSgpO1xuICAgIGJnLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5zaW0uYWN0aXZlQ29uY2VwdCkge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3ROb2RlKG51bGwpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gTWFyaXRpbWUgZmVycnkgc2VhLWxhbmUgY3VydmVzIGJldHdlZW4gR2FuZ2h3YSBGZXJyeSBEb2NrIGFuZCBNYWlubGFuZCBHcmFpbiBEZXBvdFxuICAgIGNvbnN0IGRvY2tNZXRhID0gTk9ERV9NRVRBREFUQS5kb2NrO1xuICAgIGNvbnN0IG1haW5sYW5kTWV0YSA9IE5PREVfTUVUQURBVEEubWFpbmxhbmQ7XG4gICAgY29uc3QgcDAgPSBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihkb2NrTWV0YS5ueCAqIE1BUF9XICsgNDYsIGRvY2tNZXRhLm55ICogTUFQX0gpO1xuICAgIGNvbnN0IHAyID0gbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIobWFpbmxhbmRNZXRhLm54ICogTUFQX1cgLSA2MCwgbWFpbmxhbmRNZXRhLm55ICogTUFQX0gpO1xuXG4gICAgdGhpcy5ub3J0aEN1cnZlID0gbmV3IFBoYXNlci5DdXJ2ZXMuUXVhZHJhdGljQmV6aWVyKFxuICAgICAgcDAsXG4gICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMigwLjY4ICogTUFQX1csIDAuMzcgKiBNQVBfSCksXG4gICAgICBwMlxuICAgICk7XG4gICAgdGhpcy5zb3V0aEN1cnZlID0gbmV3IFBoYXNlci5DdXJ2ZXMuUXVhZHJhdGljQmV6aWVyKFxuICAgICAgcDAsXG4gICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMigwLjY4ICogTUFQX1csIDAuNzIgKiBNQVBfSCksXG4gICAgICBwMlxuICAgICk7XG5cbiAgICB0aGlzLnJvdXRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuXG4gICAgLy8gQ3JlYXRlIGludGVyYWN0aXZlIG1hcCBub2Rlc1xuICAgIGNvbnN0IG5vZGVJZHM6IE5vZGVJZFtdID0gWydjb3VydCcsICd3b3Jrc2hvcCcsICdncmFuYXJ5JywgJ3NhbHRwYW4nLCAnZG9jaycsICdtYWlubGFuZCddO1xuICAgIGZvciAoY29uc3QgaWQgb2Ygbm9kZUlkcykge1xuICAgICAgdGhpcy5jcmVhdGVOb2RlVmlzdWFsKGlkKTtcbiAgICB9XG5cbiAgICAvLyBXZWF0aGVyIGxheWVyc1xuICAgIHRoaXMud2VhdGhlckdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0MCk7XG4gICAgdGhpcy5mb2dPdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoTUFQX1cgLyAyLCBNQVBfSCAvIDIsIE1BUF9XLCBNQVBfSCwgMHhkOWU2ZGYsIDApXG4gICAgICAuc2V0RGVwdGgoMzUpO1xuXG4gICAgLy8gU2VlZCByYWluIHN0cmVha3MgYW5kIGljZSBmbG9lc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgOTA7IGkrKykge1xuICAgICAgdGhpcy5yYWluU3RyZWFrcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIE1BUF9XLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogTUFQX0gsXG4gICAgICAgIGxlbjogMjYgKyBNYXRoLnJhbmRvbSgpICogMjYsXG4gICAgICAgIHNwZWVkOiA2ODAgKyBNYXRoLnJhbmRvbSgpICogMjgwXG4gICAgICB9KTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyNDsgaSsrKSB7XG4gICAgICB0aGlzLmljZUZsb2VzLnB1c2goe1xuICAgICAgICB4OiAwLjU2ICogTUFQX1cgKyBNYXRoLnJhbmRvbSgpICogMC4yNSAqIE1BUF9XLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogTUFQX0gsXG4gICAgICAgIHI6IDkgKyBNYXRoLnJhbmRvbSgpICogMTQsXG4gICAgICAgIHZ5OiAxNCArIE1hdGgucmFuZG9tKCkgKiAxNixcbiAgICAgICAgdng6IC00ICsgTWF0aC5yYW5kb20oKSAqIDhcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIEZlZWRiYWNrIGxpc3RlbmVyXG4gICAgdGhpcy5vbkZlZWRiYWNrQm91bmQgPSAoZXY6IEZlZWRiYWNrRXZlbnQpID0+IHRoaXMuc3Bhd25GbG9hdGluZ0ZlZWRiYWNrKGV2KTtcbiAgICB0aGlzLnNpbS5vbignZmVlZGJhY2snLCB0aGlzLm9uRmVlZGJhY2tCb3VuZCk7XG5cbiAgICAvLyBSZXNwb25zaXZlIGNhbWVyYSBsYXlvdXRcbiAgICB0aGlzLmxheW91dENhbWVyYSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dENhbWVyYShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLm9mZignZmVlZGJhY2snLCB0aGlzLm9uRmVlZGJhY2tCb3VuZCk7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTm9kZVZpc3VhbChpZDogTm9kZUlkKTogdm9pZCB7XG4gICAgY29uc3QgbWV0YSA9IE5PREVfTUVUQURBVEFbaWRdO1xuICAgIGNvbnN0IHdvcmxkWCA9IG1ldGEubnggKiBNQVBfVztcbiAgICBjb25zdCB3b3JsZFkgPSBtZXRhLm55ICogTUFQX0g7XG5cbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIod29ybGRYLCB3b3JsZFkpLnNldERlcHRoKDE1KTtcblxuICAgIC8vIFN1YnRsZSBpbmstZ3JvdW5kIHNoYWRvdyBlbGxpcHNlXG4gICAgY29uc3Qgc2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSgwLCA0MiwgMTM2LCA0NiwgMHgxYTFlMWQsIDAuMjYpO1xuICAgIGNvbnRhaW5lci5hZGQoc2hhZG93KTtcblxuICAgIC8vIFNlbGVjdGlvbiAvIHR1dG9yaWFsIGhpZ2hsaWdodCBoYWxvXG4gICAgY29uc3QgaGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCA4LCA3OCwgMHhhM2MxYWQsIDAuMCkuc2V0U3Ryb2tlU3R5bGUoNSwgMHgyZTZhNWUsIDApO1xuICAgIGNvbnRhaW5lci5hZGQoaGFsbyk7XG5cbiAgICAvLyBCdWlsZGluZyBzcHJpdGUgKDI1NngyNTYgc291cmNlLCBzY2FsZWQgY2xlYW5seSB3aXRoIG1pcG1hcHMpXG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgbWV0YS5zcHJpdGVLZXkpLnNldFNjYWxlKDAuNjIpLnNldE9yaWdpbigwLjUsIDAuNTUpO1xuICAgIGNvbnRhaW5lci5hZGQoc3ByaXRlKTtcblxuICAgIC8vIEluay1wYXJjaG1lbnQgbmFtZXBsYXRlIGJlbG93IGJ1aWxkaW5nXG4gICAgY29uc3QgbGFiZWxCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDY4LCAxNTIsIDI4LCAweGY0ZWZlNiwgMC45NClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweDFhMWUxZCwgMC45Mik7XG4gICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDY4LCBtZXRhLnNob3J0TmFtZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzFBMUUxRCdcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICBjb250YWluZXIuYWRkKFtsYWJlbEJnLCBsYWJlbFRleHRdKTtcblxuICAgIC8vIER5bmFtaWMgc3RhdHVzIGJhZGdlIGFib3ZlIGJ1aWxkaW5nIChTYWx0IFJlYWR5ISwgSGFsdGVkISwgZXRjLilcbiAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgLTY4LCAxMzYsIDI2LCAweDJlNmE1ZSwgMC45NSlcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweGY0ZWZlNiwgMC45KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgIGNvbnN0IGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtNjgsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjRjRFRkU2J1xuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgY29udGFpbmVyLmFkZChbYmFkZ2VCZywgYmFkZ2VUZXh0XSk7XG5cbiAgICAvLyBJbnRlcmFjdGl2ZSBoaXQgYXJlYVxuICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZC56b25lKDAsIDQsIDE2OCwgMTY4KS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgY29udGFpbmVyLmFkZChoaXRab25lKTtcblxuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBzcHJpdGUuc2V0U2NhbGUoMC42Nyk7XG4gICAgfSk7XG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHNwcml0ZS5zZXRTY2FsZSgwLjYyKTtcbiAgICB9KTtcbiAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsIChfcG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsIF9seDogbnVtYmVyLCBfbHk6IG51bWJlciwgZXZlbnQ6IFBoYXNlci5UeXBlcy5JbnB1dC5FdmVudERhdGEpID0+IHtcbiAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLnNpbS5hY3RpdmVDb25jZXB0KSB7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdE5vZGUoaWQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5ub2RlVmlzdWFscy5zZXQoaWQsIHtcbiAgICAgIGlkLFxuICAgICAgY29udGFpbmVyLFxuICAgICAgc3ByaXRlLFxuICAgICAgaGFsbyxcbiAgICAgIGJhZGdlQmcsXG4gICAgICBiYWRnZVRleHQsXG4gICAgICB3b3JsZFgsXG4gICAgICB3b3JsZFlcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0Q2FtZXJhKHZpZXdXOiBudW1iZXIsIHZpZXdIOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSB8fCB2aWV3VyA8PSAwIHx8IHZpZXdIIDw9IDApIHJldHVybjtcblxuICAgIC8vIENvdmVyIGZ1bGwgaGVpZ2h0IHNvIHRoZXJlIGFyZSBuZXZlciBsZXR0ZXJib3ggZ2Fwcywgd2hpbGUga2VlcGluZyBpc2xhbmQgKyBzdHJhaXQgKyBtYWlubGFuZCBmcmFtZWRcbiAgICBjb25zdCBjb3ZlckggPSB2aWV3SCAvIE1BUF9IO1xuICAgIGNvbnN0IGZpdFBsYXlhYmxlVyA9IHZpZXdXIC8gKHZpZXdXIDwgdmlld0ggPyAxMzIwIDogMTc4MCk7XG4gICAgY29uc3Qgem9vbSA9IE1hdGgubWF4KGNvdmVySCwgTWF0aC5taW4odmlld1cgLyBNQVBfVywgZml0UGxheWFibGVXKSk7XG5cbiAgICBjYW0uc2V0Wm9vbShNYXRoLm1heCgwLjMyLCB6b29tKSk7XG4gICAgY2FtLmNlbnRlck9uKE1BUF9XICogMC41MTUsIE1BUF9IICogMC41MCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLnB1bHNlVGltZSArPSBkdDtcblxuICAgIC8vIEFkdmFuY2Ugc2ltdWxhdGlvbiBkdXJpbmcgbGl2ZSBwbGF5XG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG5cbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICB0aGlzLnJlbmRlclNlYUxhbmVzKHNuYXApO1xuICAgIHRoaXMucmVuZGVyTm9kZXMoc25hcCk7XG4gICAgdGhpcy5yZW5kZXJGZXJyaWVzKHNuYXApO1xuICAgIHRoaXMucmVuZGVyV2VhdGhlcihzbmFwLCBkdCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNlYUxhbmVzKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucm91dGVHcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCBkcmF3RGFzaGVkQ3VydmUgPSAoXG4gICAgICBjdXJ2ZTogUGhhc2VyLkN1cnZlcy5RdWFkcmF0aWNCZXppZXIsXG4gICAgICBjb2xvcjogbnVtYmVyLFxuICAgICAgYWxwaGE6IG51bWJlcixcbiAgICAgIHJvdXRlOiBGZXJyeVJvdXRlSWRcbiAgICApID0+IHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gMjg7XG4gICAgICBnLmxpbmVTdHlsZSg0LCBjb2xvciwgYWxwaGEpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSArPSAyKSB7XG4gICAgICAgIGNvbnN0IHQxID0gKGkgKyAodGhpcy5wdWxzZVRpbWUgKiAwLjcpICUgMikgLyBzdGVwcztcbiAgICAgICAgY29uc3QgdDIgPSBNYXRoLm1pbigxLCB0MSArIDAuMDQ1KTtcbiAgICAgICAgaWYgKHQxID49IDEpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBwMSA9IGN1cnZlLmdldFBvaW50KE1hdGgubWluKDEsIHQxKSk7XG4gICAgICAgIGNvbnN0IHAyID0gY3VydmUuZ2V0UG9pbnQodDIpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhwMS54LCBwMS55KTtcbiAgICAgICAgZy5saW5lVG8ocDIueCwgcDIueSk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuXG4gICAgICAvLyBNaWRwb2ludCBidW95IG1hcmtlclxuICAgICAgY29uc3QgbWlkID0gY3VydmUuZ2V0UG9pbnQoMC41KTtcbiAgICAgIGNvbnN0IGlzUmlza3kgPVxuICAgICAgICAoc25hcC53ZWF0aGVyID09PSAnbW9uc29vbicgfHwgc25hcC53ZWF0aGVyID09PSAnaWNlJykgJiYgcm91dGUgPT09ICdzb3V0aCc7XG4gICAgICBnLmZpbGxTdHlsZShpc1Jpc2t5ID8gMHhiNTRhMzUgOiAweGY0ZWZlNiwgMC45Mik7XG4gICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4MWExZTFkLCAwLjkpO1xuICAgICAgZy5maWxsQ2lyY2xlKG1pZC54LCBtaWQueSwgNyk7XG4gICAgICBnLnN0cm9rZUNpcmNsZShtaWQueCwgbWlkLnksIDcpO1xuICAgIH07XG5cbiAgICBjb25zdCBub3J0aENvbG9yID0gc25hcC53ZWF0aGVyID09PSAnY2xlYXInID8gMHgxYTFlMWQgOiAweDVjNGEyNDtcbiAgICBjb25zdCBzb3V0aENvbG9yID1cbiAgICAgIHNuYXAud2VhdGhlciA9PT0gJ21vbnNvb24nIHx8IHNuYXAud2VhdGhlciA9PT0gJ2ljZScgPyAweGI1NGEzNSA6IDB4MmMzMzMxO1xuXG4gICAgZHJhd0Rhc2hlZEN1cnZlKHRoaXMubm9ydGhDdXJ2ZSwgbm9ydGhDb2xvciwgMC42NSwgJ25vcnRoJyk7XG4gICAgZHJhd0Rhc2hlZEN1cnZlKHRoaXMuc291dGhDdXJ2ZSwgc291dGhDb2xvciwgMC42NSwgJ3NvdXRoJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck5vZGVzKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgdHV0Rm9jdXMgPVxuICAgICAgc25hcC50dXRvcmlhbEFjdGl2ZSAmJiBUVVRPUklBTF9TVEVQU1tzbmFwLnR1dG9yaWFsU3RlcF1cbiAgICAgICAgPyBUVVRPUklBTF9TVEVQU1tzbmFwLnR1dG9yaWFsU3RlcF0uZm9jdXNOb2RlXG4gICAgICAgIDogbnVsbDtcblxuICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiA1LjIpO1xuXG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy5ub2RlVmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBzbmFwLnNlbGVjdGVkTm9kZSA9PT0gaWQ7XG4gICAgICBjb25zdCBpc1R1dCA9IHR1dEZvY3VzID09PSBpZDtcblxuICAgICAgaWYgKGlzVHV0KSB7XG4gICAgICAgIHZpcy5oYWxvLnNldEZpbGxTdHlsZSgweGUzYTc0YSwgMC4xNiArIHB1bHNlICogMC4xOCk7XG4gICAgICAgIHZpcy5oYWxvLnNldFN0cm9rZVN0eWxlKDYsIDB4ZDQ4NzJjLCAwLjcgKyBwdWxzZSAqIDAuMyk7XG4gICAgICAgIHZpcy5oYWxvLnNldFNjYWxlKDAuOTUgKyBwdWxzZSAqIDAuMTIpO1xuICAgICAgfSBlbHNlIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICAgIHZpcy5oYWxvLnNldEZpbGxTdHlsZSgweGEzYzFhZCwgMC4yNSk7XG4gICAgICAgIHZpcy5oYWxvLnNldFN0cm9rZVN0eWxlKDUsIDB4MmU2YTVlLCAwLjk1KTtcbiAgICAgICAgdmlzLmhhbG8uc2V0U2NhbGUoMS4wKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5oYWxvLnNldEZpbGxTdHlsZSgweGEzYzFhZCwgMCk7XG4gICAgICAgIHZpcy5oYWxvLnNldFN0cm9rZVN0eWxlKDAsIDB4MmU2YTVlLCAwKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ29udGV4dHVhbCBzdGF0dXMgYmFkZ2VzIGFib3ZlIG5vZGVzXG4gICAgICBsZXQgYmFkZ2VMYWJlbCA9ICcnO1xuICAgICAgbGV0IGJhZGdlQ29sb3IgPSAweDJlNmE1ZTtcblxuICAgICAgaWYgKGlkID09PSAnc2FsdHBhbicgJiYgc25hcC5zYWx0Q2hhcmdlID49IDgwKSB7XG4gICAgICAgIGJhZGdlTGFiZWwgPSAnU2FsdCBSZWFkeSEnO1xuICAgICAgICBiYWRnZUNvbG9yID0gMHgyZTZhNWU7XG4gICAgICB9IGVsc2UgaWYgKGlkID09PSAnd29ya3Nob3AnICYmIHNuYXAuc3VwcGxpZXMgPD0gMCkge1xuICAgICAgICBiYWRnZUxhYmVsID0gJ0hhbHRlZCEgUmVzdG9jayc7XG4gICAgICAgIGJhZGdlQ29sb3IgPSAweGI1NGEzNTtcbiAgICAgIH0gZWxzZSBpZiAoaWQgPT09ICd3b3Jrc2hvcCcgJiYgc25hcC5zdXBwbGllcyA8IDIwKSB7XG4gICAgICAgIGJhZGdlTGFiZWwgPSAnTG93IFN1cHBsaWVzJztcbiAgICAgICAgYmFkZ2VDb2xvciA9IDB4Yjg4NjM1O1xuICAgICAgfSBlbHNlIGlmIChpZCA9PT0gJ3dvcmtzaG9wJyAmJiAhc25hcC5tZXRhbFR5cGVVbmxvY2tlZCAmJiBzbmFwLmFyY2hpdmUgPj0gMjUgJiYgc25hcC5zaWx2ZXIgPj0gNDUpIHtcbiAgICAgICAgYmFkZ2VMYWJlbCA9ICdNZXRhbCBUeXBlIFJlYWR5ISc7XG4gICAgICAgIGJhZGdlQ29sb3IgPSAweDJlNmE1ZTtcbiAgICAgIH0gZWxzZSBpZiAoaWQgPT09ICdncmFuYXJ5JyAmJiBzbmFwLmZvb2QgPCAzMCkge1xuICAgICAgICBiYWRnZUxhYmVsID0gJ0xvdyBGb29kISc7XG4gICAgICAgIGJhZGdlQ29sb3IgPSAweGI1NGEzNTtcbiAgICAgIH0gZWxzZSBpZiAoaWQgPT09ICdjb3VydCcgJiYgc25hcC51bnJlc3QgPj0gNTUpIHtcbiAgICAgICAgYmFkZ2VMYWJlbCA9ICdIaWdoIFVucmVzdCEnO1xuICAgICAgICBiYWRnZUNvbG9yID0gMHhiNTRhMzU7XG4gICAgICB9IGVsc2UgaWYgKGlkID09PSAnZG9jaycgJiYgc25hcC5mZXJyaWVzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgYmFkZ2VMYWJlbCA9IGAke3NuYXAuZmVycmllcy5sZW5ndGh9IFNhaWxpbmdgO1xuICAgICAgICBiYWRnZUNvbG9yID0gMHgzYjU4NGQ7XG4gICAgICB9XG5cbiAgICAgIGlmIChiYWRnZUxhYmVsKSB7XG4gICAgICAgIHZpcy5iYWRnZUJnLnNldFZpc2libGUodHJ1ZSkuc2V0RmlsbFN0eWxlKGJhZGdlQ29sb3IsIDAuOTUpO1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFZpc2libGUodHJ1ZSkuc2V0VGV4dChiYWRnZUxhYmVsKTtcbiAgICAgICAgdmlzLmJhZGdlQmcuc2V0U2l6ZShNYXRoLm1heCgxMTgsIHZpcy5iYWRnZVRleHQud2lkdGggKyAyMCksIDI2KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5iYWRnZUJnLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRmVycmllcyhzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuXG4gICAgZm9yIChjb25zdCBmZXJyeSBvZiBzbmFwLmZlcnJpZXMpIHtcbiAgICAgIGFjdGl2ZUlkcy5hZGQoZmVycnkuaWQpO1xuICAgICAgbGV0IGNvbnRhaW5lciA9IHRoaXMuZmVycnlTcHJpdGVzLmdldChmZXJyeS5pZCk7XG4gICAgICBpZiAoIWNvbnRhaW5lcikge1xuICAgICAgICBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMjUpO1xuICAgICAgICBjb25zdCBzaGlwID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2ZlcnJ5X3NoaXAnKS5zZXRTY2FsZSgwLjQyKTtcbiAgICAgICAgY29uc3QgdGFnID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dCgwLCAtMzQsICdHcmFpbicsIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgICAgY29sb3I6ICcjRjRFRkU2JyxcbiAgICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMxQTFFMUQnLFxuICAgICAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH1cbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgICBjb250YWluZXIuYWRkKFtzaGlwLCB0YWddKTtcbiAgICAgICAgY29udGFpbmVyLnNldERhdGEoJ3NoaXAnLCBzaGlwKTtcbiAgICAgICAgY29udGFpbmVyLnNldERhdGEoJ3RhZycsIHRhZyk7XG4gICAgICAgIHRoaXMuZmVycnlTcHJpdGVzLnNldChmZXJyeS5pZCwgY29udGFpbmVyKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgY3VydmUgPSBmZXJyeS5yb3V0ZSA9PT0gJ25vcnRoJyA/IHRoaXMubm9ydGhDdXJ2ZSA6IHRoaXMuc291dGhDdXJ2ZTtcbiAgICAgIGNvbnN0IHQgPSBmZXJyeS5waGFzZSA9PT0gJ291dGJvdW5kJyA/IGZlcnJ5LnByb2dyZXNzIDogMSAtIGZlcnJ5LnByb2dyZXNzO1xuICAgICAgY29uc3QgY2xhbXBlZFQgPSBQaGFzZXIuTWF0aC5DbGFtcCh0LCAwLCAxKTtcbiAgICAgIGNvbnN0IHBvcyA9IGN1cnZlLmdldFBvaW50KGNsYW1wZWRUKTtcbiAgICAgIGNvbnN0IHRhbmdlbnQgPSBjdXJ2ZS5nZXRUYW5nZW50KGNsYW1wZWRUKTtcbiAgICAgIGxldCBhbmdsZSA9IE1hdGguYXRhbjIodGFuZ2VudC55LCB0YW5nZW50LngpO1xuICAgICAgaWYgKGZlcnJ5LnBoYXNlID09PSAnaW5ib3VuZCcpIHtcbiAgICAgICAgYW5nbGUgKz0gTWF0aC5QSTtcbiAgICAgIH1cblxuICAgICAgY29udGFpbmVyLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSArIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogNCArIGZlcnJ5LmlkKSAqIDMpO1xuICAgICAgY29uc3Qgc2hpcCA9IGNvbnRhaW5lci5nZXREYXRhKCdzaGlwJykgYXMgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICAgICAgY29uc3QgdGFnID0gY29udGFpbmVyLmdldERhdGEoJ3RhZycpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICAgICAgc2hpcC5zZXRSb3RhdGlvbihhbmdsZSk7XG4gICAgICB0YWcuc2V0VGV4dChmZXJyeS5waGFzZSA9PT0gJ291dGJvdW5kJyA/ICdUbyBQb3J0JyA6IGArJHtmZXJyeS5ncmFpbkxvYWR9IEZvb2RgKTtcbiAgICB9XG5cbiAgICAvLyBSZW1vdmUgY29tcGxldGVkIG9yIGZhaWxlZCBmZXJyaWVzXG4gICAgZm9yIChjb25zdCBbaWQsIGNvbnRhaW5lcl0gb2YgdGhpcy5mZXJyeVNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIGNvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZmVycnlTcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJXZWF0aGVyKHNuYXA6IFNpbVNuYXBzaG90LCBkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMud2VhdGhlckdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIFNtb290aCBjb2FzdGFsIGZvZyBhbHBoYVxuICAgIGNvbnN0IHRhcmdldEZvZyA9IHNuYXAud2VhdGhlciA9PT0gJ2ZvZycgPyAwLjM0IDogc25hcC53ZWF0aGVyID09PSAnbW9uc29vbicgPyAwLjE0IDogMDtcbiAgICB0aGlzLmZvZ092ZXJsYXkuZmlsbEFscGhhID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuZm9nT3ZlcmxheS5maWxsQWxwaGEsIHRhcmdldEZvZywgTWF0aC5taW4oMSwgZHQgKiAzKSk7XG5cbiAgICBpZiAoc25hcC53ZWF0aGVyID09PSAnbW9uc29vbicpIHtcbiAgICAgIGcubGluZVN0eWxlKDIuNSwgMHhkOGU4ZTIsIDAuNik7XG4gICAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yYWluU3RyZWFrcykge1xuICAgICAgICByLnggLT0gci5zcGVlZCAqIDAuMjggKiBkdDtcbiAgICAgICAgci55ICs9IHIuc3BlZWQgKiBkdDtcbiAgICAgICAgaWYgKHIueSA+IE1BUF9IICsgNDApIHtcbiAgICAgICAgICByLnkgPSAtMzA7XG4gICAgICAgICAgci54ID0gTWF0aC5yYW5kb20oKSAqIChNQVBfVyArIDI0MCk7XG4gICAgICAgIH1cbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8oci54LCByLnkpO1xuICAgICAgICBnLmxpbmVUbyhyLnggLSByLmxlbiAqIDAuMjgsIHIueSArIHIubGVuKTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChzbmFwLndlYXRoZXIgPT09ICdpY2UnKSB7XG4gICAgICBmb3IgKGNvbnN0IGZsb2Ugb2YgdGhpcy5pY2VGbG9lcykge1xuICAgICAgICBmbG9lLnkgKz0gZmxvZS52eSAqIGR0O1xuICAgICAgICBmbG9lLnggKz0gZmxvZS52eCAqIGR0O1xuICAgICAgICBpZiAoZmxvZS55ID4gTUFQX0ggKyAzMCkge1xuICAgICAgICAgIGZsb2UueSA9IC0yNTtcbiAgICAgICAgICBmbG9lLnggPSAwLjU2ICogTUFQX1cgKyBNYXRoLnJhbmRvbSgpICogMC4yNCAqIE1BUF9XO1xuICAgICAgICB9XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4ZThmM2YxLCAwLjg1KTtcbiAgICAgICAgZy5saW5lU3R5bGUoMiwgMHg1YzdmN2MsIDAuNzUpO1xuICAgICAgICBnLmZpbGxFbGxpcHNlKGZsb2UueCwgZmxvZS55LCBmbG9lLnIgKiAyLjEsIGZsb2UuciAqIDEuMjUpO1xuICAgICAgICBnLnN0cm9rZUVsbGlwc2UoZmxvZS54LCBmbG9lLnksIGZsb2UuciAqIDIuMSwgZmxvZS5yICogMS4yNSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nRmVlZGJhY2soZXY6IEZlZWRiYWNrRXZlbnQpOiB2b2lkIHtcbiAgICBjb25zdCB2aXMgPSB0aGlzLm5vZGVWaXN1YWxzLmdldChldi5ub2RlSWQpO1xuICAgIGlmICghdmlzKSByZXR1cm47XG5cbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQodmlzLndvcmxkWCwgdmlzLndvcmxkWSAtIDc2LCBldi50ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIxcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IGV2LmNvbG9yLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjRjRFRkU2JyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiA0IH1cbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDYwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB2aXMud29ybGRZIC0gMTQwLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTg1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KClcbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENvbmNlcHRFbnRyeSwgQ29uY2VwdElkLCBHbG9zc2FyeUVudHJ5LCBOb2RlTWV0YWRhdGEsIFR1dG9yaWFsU3RlcCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IE5PREVfTUVUQURBVEE6IFJlY29yZDxOb2RlTWV0YWRhdGFbJ2lkJ10sIE5vZGVNZXRhZGF0YT4gPSB7XG4gIGRvY2s6IHtcbiAgICBpZDogJ2RvY2snLFxuICAgIG5hbWU6ICdHcmFpbiBGZXJyeSBEb2NrJyxcbiAgICBzaG9ydE5hbWU6ICdGZXJyeSBEb2NrJyxcbiAgICBueDogMC41NTUsXG4gICAgbnk6IDAuNTQ1LFxuICAgIHNwcml0ZUtleTogJ25vZGVfZG9jaycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRGlzcGF0Y2hlcyB3b29kZW4gZ3JhaW4gZmVycmllcyBhY3Jvc3MgdGhlIFllb21oYSBTdHJhaXQgdG8gYnJpbmcgcmljZSBmcm9tIHRoZSBtYWlubGFuZCBkZXBvdC4nXG4gIH0sXG4gIHNhbHRwYW46IHtcbiAgICBpZDogJ3NhbHRwYW4nLFxuICAgIG5hbWU6ICdDb2FzdGFsIFNhbHQgUGFucycsXG4gICAgc2hvcnROYW1lOiAnU2FsdCBQYW5zJyxcbiAgICBueDogMC4zNzUsXG4gICAgbnk6IDAuNzQsXG4gICAgc3ByaXRlS2V5OiAnbm9kZV9zYWx0cGFuJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdFdmFwb3JhdGVzIHNlYXdhdGVyIGludG8gdmFsdWFibGUgc2FsdCBjcnlzdGFscywgZ2VuZXJhdGluZyBTaWx2ZXIgcmV2ZW51ZSB0byBmdW5kIHRoZSBpc2xhbmQgY291cnQuJ1xuICB9LFxuICB3b3Jrc2hvcDoge1xuICAgIGlkOiAnd29ya3Nob3AnLFxuICAgIG5hbWU6ICdTY2hvbGFybHkgQXJjaGl2ZSBXb3Jrc2hvcCcsXG4gICAgc2hvcnROYW1lOiAnV29ya3Nob3AnLFxuICAgIG54OiAwLjQ1NSxcbiAgICBueTogMC4zNzUsXG4gICAgc3ByaXRlS2V5OiAnbm9kZV93b3Jrc2hvcCcsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnQ2FydmVzIFRyaXBpdGFrYSBLb3JlYW5hIHdvb2RibG9ja3MgYW5kIGNhc3RzIG1vdmFibGUgbWV0YWwgdHlwZS4gSGFsdHMgaWYgaW5rIGFuZCBwYXBlciBzdXBwbGllcyBydW4gZHJ5LidcbiAgfSxcbiAgZ3JhbmFyeToge1xuICAgIGlkOiAnZ3JhbmFyeScsXG4gICAgbmFtZTogJ1JveWFsIEdyYW5hcnknLFxuICAgIHNob3J0TmFtZTogJ0dyYW5hcnknLFxuICAgIG54OiAwLjI1NSxcbiAgICBueTogMC41NixcbiAgICBzcHJpdGVLZXk6ICdub2RlX2dyYW5hcnknLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1N0b3JlcyBHYW5naHdhIElzbGFuZCBmb29kIHJlc2VydmVzLiBEaXN0cmlidXRlIEVtZXJnZW5jeSBSZWxpZWYgaGVyZSB0byBjYWxtIHB1YmxpYyB1bnJlc3QuJ1xuICB9LFxuICBjb3VydDoge1xuICAgIGlkOiAnY291cnQnLFxuICAgIG5hbWU6ICdJc2xhbmQgQ291cnQgSGFsbCcsXG4gICAgc2hvcnROYW1lOiAnQ291cnQgSGFsbCcsXG4gICAgbng6IDAuMzU1LFxuICAgIG55OiAwLjI1NSxcbiAgICBzcHJpdGVLZXk6ICdub2RlX2NvdXJ0JyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdTZWF0IG9mIHRoZSByZWxvY2F0ZWQgR29yeWVvIGFkbWluaXN0cmF0aW9uLiBTZW5kIE1haW5sYW5kIENvdXJ0IEFwcGVhbHMgZm9yIGVtZXJnZW5jeSBncmFpbiBhaWQuJ1xuICB9LFxuICBtYWlubGFuZDoge1xuICAgIGlkOiAnbWFpbmxhbmQnLFxuICAgIG5hbWU6ICdNYWlubGFuZCBHcmFpbiBEZXBvdCcsXG4gICAgc2hvcnROYW1lOiAnTWFpbmxhbmQgRGVwb3QnLFxuICAgIG54OiAwLjgyLFxuICAgIG55OiAwLjUzNSxcbiAgICBzcHJpdGVLZXk6ICdtYWlubGFuZF9wb3J0JyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdQZW5pbnN1bGEgc3VwcGx5IHBvcnQgYWNyb3NzIHRoZSBzdHJhaXQuIEZlcnJpZXMgbG9hZCBncmFpbiBoZXJlIGRlc3BpdGUgbWFpbmxhbmQgcHJlc3N1cmUgYW5kIGNvYXN0YWwgd2VhdGhlci4nXG4gIH1cbn07XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TVEVQUzogVHV0b3JpYWxTdGVwW10gPSBbXG4gIHtcbiAgICBpbmRleDogMCxcbiAgICB0aXRsZTogJ1dlbGNvbWUsIEdvcnllbyBDb2FzdGFsIEFkbWluaXN0cmF0b3InLFxuICAgIGJvZHk6ICdJbiAxMjMyLCB0aGUgR29yeWVvIGNvdXJ0IHJlbG9jYXRlZCB0byBHYW5naHdhIElzbGFuZCB0byBwcm90ZWN0IGl0cyBwZW9wbGUgYW5kIGN1bHR1cmFsIGhlcml0YWdlLiBZb3VyIGdvYWwgaXMgdG8gcmVhY2ggMTAwJSBDdWx0dXJhbCBBcmNoaXZlIFByZXNlcnZhdGlvbiB3aGlsZSBrZWVwaW5nIEZvb2QgUmVzZXJ2ZXMgc3RlYWR5IGFuZCBQdWJsaWMgVW5yZXN0IGJlbG93IDEwMCUuJyxcbiAgICBoaW50OiAnQ2xpY2sgXCJOZXh0XCIgdG8gYmVnaW4geW91ciBmaXJzdCB0YXNrLicsXG4gICAgZm9jdXNOb2RlOiAnY291cnQnXG4gIH0sXG4gIHtcbiAgICBpbmRleDogMSxcbiAgICB0aXRsZTogJ1N0ZXAgMTogRGlzcGF0Y2ggYSBHcmFpbiBGZXJyeScsXG4gICAgYm9keTogJ0lzbGFuZCBGb29kIFJlc2VydmVzIGRyb3Agc3RlYWRpbHkgYXMgcGVvcGxlIGVhdC4gQ2xpY2sgdGhlIEdyYWluIEZlcnJ5IERvY2sgb24gdGhlIGVhc3QgY29hc3QgYW5kIGxhdW5jaCBhIGZlcnJ5IGFjcm9zcyB0aGUgc3RyYWl0IHRvIGJyaW5nIGJhY2sgbWFpbmxhbmQgcmljZS4nLFxuICAgIGhpbnQ6ICdDbGljayB0aGUgZ2xvd2luZyBGZXJyeSBEb2NrLCB0aGVuIGRpc3BhdGNoIGEgZmVycnkhJyxcbiAgICBmb2N1c05vZGU6ICdkb2NrJyxcbiAgICByZXF1aXJlc0FjdGlvbjogJ2Rpc3BhdGNoX2ZlcnJ5J1xuICB9LFxuICB7XG4gICAgaW5kZXg6IDIsXG4gICAgdGl0bGU6ICdTdGVwIDI6IEhhcnZlc3QgU2FsdC1QYW4gUmV2ZW51ZScsXG4gICAgYm9keTogJ0ZlcnJpZXMgYW5kIHNjaG9sYXJzIGNvc3QgU2lsdmVyLiBHYW5naHdhIElzbGFuZFx1MjAxOXMgdGlkYWwgU2FsdCBQYW5zIGV2YXBvcmF0ZSBzZWF3YXRlciBpbnRvIHNhbHQgdG8gZWFybiBTaWx2ZXIuIENsaWNrIHRoZSBTYWx0IFBhbnMgb24gdGhlIHNvdXRoIHNob3JlIHRvIGNvbGxlY3QgcmVhZHkgc2FsdCByZXZlbnVlLicsXG4gICAgaGludDogJ0NsaWNrIHRoZSBTYWx0IFBhbnMsIHRoZW4gcHJlc3MgXCJIYXJ2ZXN0IFNhbHRcIi4nLFxuICAgIGZvY3VzTm9kZTogJ3NhbHRwYW4nLFxuICAgIHJlcXVpcmVzQWN0aW9uOiAnaGFydmVzdF9zYWx0J1xuICB9LFxuICB7XG4gICAgaW5kZXg6IDMsXG4gICAgdGl0bGU6ICdTdGVwIDM6IFN1cHBseSB0aGUgU2Nob2xhcmx5IFdvcmtzaG9wJyxcbiAgICBib2R5OiAnWW91ciBXb3Jrc2hvcCBjYXJ2ZXMgdGhlIFRyaXBpdGFrYSBLb3JlYW5hIHdvb2RibG9ja3MgYW5kIGFkdmFuY2VzIEFyY2hpdmUgUHJlc2VydmF0aW9uLiBJdCBuZWVkcyBpbmssIHBhcGVyLCBhbmQgd29vZCB0byBrZWVwIHJ1bm5pbmcuIENsaWNrIHRoZSBXb3Jrc2hvcCBhbmQgcmVzdG9jayBzdXBwbGllcyB0byBjb21wbGV0ZSBvbmJvYXJkaW5nIScsXG4gICAgaGludDogJ0NsaWNrIHRoZSBXb3Jrc2hvcCwgdGhlbiBwcmVzcyBcIlJlc3RvY2sgU3VwcGxpZXNcIi4nLFxuICAgIGZvY3VzTm9kZTogJ3dvcmtzaG9wJyxcbiAgICByZXF1aXJlc0FjdGlvbjogJ3Jlc3RvY2tfd29ya3Nob3AnXG4gIH1cbl07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUUzogUmVjb3JkPENvbmNlcHRJZCwgQ29uY2VwdEVudHJ5PiA9IHtcbiAgZm9nOiB7XG4gICAgaWQ6ICdmb2cnLFxuICAgIGJhZGdlOiAnV2VhdGhlciBIYXphcmQgXHUwMEI3IENvYXN0YWwgRm9nJyxcbiAgICB0aXRsZTogJ0NvYXN0YWwgRm9nIFJvbGxzIEFjcm9zcyB0aGUgU3RyYWl0JyxcbiAgICBib2R5OiAnVGhpY2sgc2VhIGZvZyByZWR1Y2VzIHZpc2liaWxpdHkgYWxvbmcgdGhlIFllb21oYSBTdHJhaXQuIEdyYWluIGZlcnJpZXMgbW92ZSA0MCUgc2xvd2VyIGFuZCBmYWNlIGEgc21hbGwgY2hhbmNlIG9mIGxvc2luZyB0aGVpciB3YXkgYW5kIGFycml2aW5nIGxhdGUuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnUmVhbC1Xb3JsZCBMb2dpc3RpY3M6IEV2ZW4gdG9kYXksIGhhcmJvciBwaWxvdHMgYW5kIGNhcmdvIGZlcnJpZXMgcmVseSBvbiBzY2hlZHVsZXMgYW5kIHdlYXRoZXIgZm9yZWNhc3RzIHRvIGF2b2lkIGJvdHRsZW5lY2tzIHdoZW4gdmlzaWJpbGl0eSBkcm9wcy4nXG4gIH0sXG4gIG1vbnNvb246IHtcbiAgICBpZDogJ21vbnNvb24nLFxuICAgIGJhZGdlOiAnV2VhdGhlciBIYXphcmQgXHUwMEI3IFN1ZGRlbiBNb25zb29uJyxcbiAgICB0aXRsZTogJ1N1ZGRlbiBNb25zb29uIFN0b3JtIEFwcHJvYWNoZXMhJyxcbiAgICBib2R5OiAnSGVhdnkgc3VtbWVyIHJhaW4gYW5kIGNyb3Nzd2luZHMgc3dlZXAgdGhlIHBlbmluc3VsYS4gRmVycmllcyBjYXVnaHQgaW4gb3BlbiB3YXRlciBtb3ZlIG11Y2ggc2xvd2VyIGFuZCByaXNrIGNhcHNpemluZyAoMzUlIGZhaWwgY2hhbmNlIG9uIHRoZSBTb3V0aGVybiBUaWRlIExhbmUsIGxvd2VyIG9uIHRoZSBOb3J0aGVybiBTdHJhaXQgTGFuZSkuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnUHJhY3RpY2FsIFNraWxsIFx1MjAxNCBSaXNrIE1hbmFnZW1lbnQ6IFN0b2NraW5nIGV4dHJhIEZvb2QgUmVzZXJ2ZXMgYmVmb3JlIHN0b3JtIHNlYXNvbiBsZXRzIHlvdSBwYXVzZSByaXNreSB2b3lhZ2VzIGluc3RlYWQgb2YgbG9zaW5nIHNoaXBzIGFuZCByYWlzaW5nIFB1YmxpYyBVbnJlc3QuJ1xuICB9LFxuICBpY2U6IHtcbiAgICBpZDogJ2ljZScsXG4gICAgYmFkZ2U6ICdXZWF0aGVyIEhhemFyZCBcdTAwQjcgV2ludGVyIEljZSBGbG9lcycsXG4gICAgdGl0bGU6ICdXaW50ZXIgSWNlIEZsb2VzIERyaWZ0IEludG8gdGhlIENoYW5uZWwnLFxuICAgIGJvZHk6ICdGcmVlemluZyBjdXJyZW50cyBjYXJyeSBqYWdnZWQgaWNlIGZsb2VzIGludG8gdGhlIHN0cmFpdC4gRmVycmllcyBjcmF3bCBhdCB1bmRlciBoYWxmIHNwZWVkIGFuZCByaXNrIGh1bGwgZGFtYWdlLiBVc2UgdGhlIHNob3J0ZXIgTm9ydGhlcm4gU3RyYWl0IExhbmUgb3Igd2FpdCBmb3IgY2xlYXJlciB3YXRlci4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdIaXN0b3JpY2FsIEZhY3Q6IEdhbmdod2FcdTIwMTlzIHN3aWZ0LCBuYXJyb3cgc3RyYWl0IHByb3RlY3RlZCBHb3J5ZW8gZnJvbSBtYWlubGFuZCBhcm1pZXMsIGJ1dCB3aW50ZXIgdGlkZXMgYW5kIGljZSBtYWRlIHN1cHBseWluZyB0aGUgaXNsYW5kIGEgY29uc3RhbnQgZW5naW5lZXJpbmcgY2hhbGxlbmdlLidcbiAgfSxcbiAgdW5yZXN0OiB7XG4gICAgaWQ6ICd1bnJlc3QnLFxuICAgIGJhZGdlOiAnQ2l2aWMgU3RhYmlsaXR5IFx1MDBCNyBQdWJsaWMgVW5yZXN0JyxcbiAgICB0aXRsZTogJ1B1YmxpYyBVbnJlc3QgSXMgUmlzaW5nJyxcbiAgICBib2R5OiAnV2hlbiBGb29kIFJlc2VydmVzIGZhbGwgYmVsb3cgMzAlIG9yIGEgZ3JhaW4gZmVycnkgZmFpbHMsIGNpdGl6ZW5zIHdvcnJ5IGFib3V0IHNob3J0YWdlcyBhbmQgUHVibGljIFVucmVzdCBjbGltYnMuIFZpc2l0IHRoZSBSb3lhbCBHcmFuYXJ5IGZvciBFbWVyZ2VuY3kgUmVsaWVmIG9yIHRoZSBDb3VydCBIYWxsIGZvciBhIE1haW5sYW5kIENvdXJ0IEFwcGVhbC4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdDaXZpYyBHb3Zlcm5hbmNlOiBMZWFkZXJzIGJhbGFuY2UgbG9uZy10ZXJtIHByb2plY3RzIChsaWtlIHByZXNlcnZpbmcgYXJjaGl2ZXMpIHdpdGggaW1tZWRpYXRlIHB1YmxpYyBuZWVkcyAoZm9vZCBzZWN1cml0eSBhbmQgY3Jpc2lzIHJlbGllZikuJ1xuICB9LFxuICBzdXBwbHlfaGFsdDoge1xuICAgIGlkOiAnc3VwcGx5X2hhbHQnLFxuICAgIGJhZGdlOiAnU3VwcGx5IENoYWluIFx1MDBCNyBXb3Jrc2hvcCBIYWx0ZWQnLFxuICAgIHRpdGxlOiAnU2Nob2xhcmx5IFdvcmtzaG9wIE91dCBvZiBTdXBwbGllcyEnLFxuICAgIGJvZHk6ICdBcmNoaXZlIHByZXNlcnZhdGlvbiBoYXMgcGF1c2VkIGJlY2F1c2UgdGhlIHdvcmtzaG9wIHJhbiBvdXQgb2YgcGluZS1zb290IGluaywgbXVsYmVycnkgcGFwZXIgKGhhbmppKSwgYW5kIGNhcnZlZCBiaXJjaCBibG9ja3MuIE9wZW4gdGhlIFdvcmtzaG9wIGFuZCBzcGVuZCBTaWx2ZXIgdG8gcmVzdG9jay4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdTdXBwbHkgQ2hhaW4gVGhpbmtpbmc6IENvbXBsZXggY3JhZnQgcHJvamVjdHMgZGVwZW5kIG9uIHN0ZWFkeSBpbnB1dHNcdTIwMTRpZiBvbmUgbWF0ZXJpYWwgcnVucyBvdXQsIHRoZSBlbnRpcmUgcHJvZHVjdGlvbiBsaW5lIHN0b3BzLidcbiAgfSxcbiAgbWV0YWxfdHlwZToge1xuICAgIGlkOiAnbWV0YWxfdHlwZScsXG4gICAgYmFkZ2U6ICdJbm5vdmF0aW9uIFx1MDBCNyBNb3ZhYmxlIE1ldGFsIFR5cGUnLFxuICAgIHRpdGxlOiAnTW92YWJsZSBNZXRhbCBUeXBlIENhc3Qgb24gR2FuZ2h3YSEnLFxuICAgIGJvZHk6ICdZb3VyIGFydGlzYW5zIGhhdmUgY2FzdCByZXVzYWJsZSBicm9uemUgcHJpbnRpbmcgY2hhcmFjdGVycyEgVW5saWtlIHNpbmdsZS11c2Ugd29vZGJsb2NrcywgbWV0YWwgbGV0dGVycyBjYW4gYmUgcmVhcnJhbmdlZCB0byBwcmludCBuZXcgYm9va3MgcXVpY2tseVx1MjAxNGRvdWJsaW5nIEFyY2hpdmUgUHJlc2VydmF0aW9uIHNwZWVkIGFuZCBjdXR0aW5nIHN1cHBseSB1c2UuJyxcbiAgICByZWFsV29ybGQ6XG4gICAgICAnSGlzdG9yaWNhbCBNaWxlc3RvbmU6IEdvcnllbyBzY2hvbGFycyBwcmludGVkIGJvb2tzIHdpdGggbW92YWJsZSBtZXRhbCB0eXBlIG9uIEdhbmdod2EgSXNsYW5kIGluIHRoZSAxMjMwc1x1MjAxNG1vcmUgdGhhbiAyMDAgeWVhcnMgYmVmb3JlIEd1dGVuYmVyZ1x1MjAxOXMgcHJlc3MgaW4gRXVyb3BlISdcbiAgfSxcbiAgc3BvaWxhZ2VfcmFpZDoge1xuICAgIGlkOiAnc3BvaWxhZ2VfcmFpZCcsXG4gICAgYmFkZ2U6ICdSZXNvdXJjZSBQcmVzc3VyZSBcdTAwQjcgR3JhbmFyeSBMb3NzJyxcbiAgICB0aXRsZTogJ0dyYWluIFNwb2lsYWdlICYgQ29hc3RhbCBSYWlkIFByZXNzdXJlJyxcbiAgICBib2R5OiAnRGFtcCBjb2FzdGFsIGFpciBhbmQgbWFpbmxhbmQgcmFpZGVycyBoYXZlIGRhbWFnZWQgcGFydCBvZiB5b3VyIHN0b3JlZCBncmFpbi4gWW91IGNhbiByZWluZm9yY2UgdGhlIFJveWFsIEdyYW5hcnkgd2l0aCBzdG9uZSBkcnlpbmcgZmxvb3JzIGFuZCBndWFyZHMgdG8gY3V0IGZ1dHVyZSBsb3NzZXMgaW4gaGFsZi4nLFxuICAgIHJlYWxXb3JsZDpcbiAgICAgICdSZWFsLVdvcmxkIFByZXNlcnZhdGlvbjogUHJvcGVyIHN0b3JhZ2UgaW5mcmFzdHJ1Y3R1cmUgKGRyeSB2ZW50aWxhdGlvbiBhbmQgc2VjdXJpdHkpIHByZXZlbnRzIHdhc3RlIGFuZCBzdHJldGNoZXMgbGltaXRlZCBzdXBwbGllcy4nXG4gIH1cbn07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9FTlRSSUVTOiBHbG9zc2FyeUVudHJ5W10gPSBbXG4gIHtcbiAgICB0ZXJtOiAnR2FuZ2h3YSBJc2xhbmQgKDEyMzJcdTIwMTMxMjcwKScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBbiBpc2xhbmQgb2ZmIEtvcmVhXHUyMDE5cyB3ZXN0IGNvYXN0IHdoZXJlIHRoZSBHb3J5ZW8gY291cnQgcmVsb2NhdGVkIGl0cyBjYXBpdGFsIGZvciBuZWFybHkgNDAgeWVhcnMsIHVzaW5nIHRoZSBuYXJyb3cgWWVvbWhhIFN0cmFpdCBhcyBhIG5hdHVyYWwgZGVmZW5zZS4nXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnVHJpcGl0YWthIEtvcmVhbmEnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBtb251bWVudGFsIGNvbGxlY3Rpb24gb2Ygb3ZlciA4MSwwMDAgaGFuZC1jYXJ2ZWQgd29vZGVuIHByaW50aW5nIGJsb2NrcyBjcmVhdGVkIGR1cmluZyB0aGUgR29yeWVvIGR5bmFzdHkgdG8gcHJlc2VydmUgQnVkZGhpc3Qgc2NyaXB0dXJlcyBhbmQgY3VsdHVyYWwga25vd2xlZGdlLidcbiAgfSxcbiAge1xuICAgIHRlcm06ICdNb3ZhYmxlIE1ldGFsIFR5cGUnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnSW5kaXZpZHVhbCBicm9uemUgY2hhcmFjdGVycyBjYXN0IGluIG1vbGRzIHNvIHByaW50ZXJzIGNvdWxkIGFycmFuZ2UsIGluaywgcHJpbnQsIGFuZCByZXVzZSBsZXR0ZXJzIGZvciBkaWZmZXJlbnQgcGFnZXNcdTIwMTRwaW9uZWVyZWQgaW4gR29yeWVvIEtvcmVhIGluIHRoZSAxM3RoIGNlbnR1cnkuJ1xuICB9LFxuICB7XG4gICAgdGVybTogJ0dyYWluIEZlcnJ5IChTZWEtTGFuZSBTdXBwbHkpJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1dvb2RlbiBjYXJnbyBib2F0cyB0cmFuc3BvcnRpbmcgcmljZSBhbmQgYmFybGV5IGFjcm9zcyBjb2FzdGFsIHN0cmFpdHMgZnJvbSBtYWlubGFuZCBmYXJtcyB0byBpc2xhbmQgZ3JhbmFyaWVzLiBWdWxuZXJhYmxlIHRvIGZvZywgbW9uc29vbnMsIGFuZCB3aW50ZXIgaWNlLidcbiAgfSxcbiAge1xuICAgIHRlcm06ICdTYWx0LVBhbiBSZXZlbnVlJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0luY29tZSBlYXJuZWQgYnkgZXZhcG9yYXRpbmcgc2Vhd2F0ZXIgaW4gc2hhbGxvdyBjb2FzdGFsIHBvb2xzIHRvIGhhcnZlc3Qgc2FsdFx1MjAxNGFuIGVzc2VudGlhbCBmb29kIHByZXNlcnZhdGl2ZSBhbmQgdGF4IHJlc291cmNlIGluIG1lZGlldmFsIEtvcmVhLidcbiAgfSxcbiAge1xuICAgIHRlcm06ICdQdWJsaWMgVW5yZXN0JyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgbWVhc3VyZSBvZiBjb21tdW5pdHkgd29ycnkgYW5kIGluc3RhYmlsaXR5LiBJdCByaXNlcyBkdXJpbmcgZm9vZCBzaG9ydGFnZXMgb3IgZmFpbGVkIHNoaXBtZW50cyBhbmQgZmFsbHMgd2hlbiBsZWFkZXJzIGRlbGl2ZXIgRW1lcmdlbmN5IFJlbGllZiBvciBhaWQuJ1xuICB9LFxuICB7XG4gICAgdGVybTogJ0VtZXJnZW5jeSBSZWxpZWYgRGlzdHJpYnV0aW9uJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ09wZW5pbmcgcm95YWwgZ3JhbmFyaWVzIGFuZCB0cmVhc3VyeSBmdW5kcyB0byBkaXN0cmlidXRlIGZvb2QgZGlyZWN0bHkgdG8gZmFtaWxpZXMgZHVyaW5nIGEgc2hvcnRhZ2UsIHF1aWNrbHkgcmVzdG9yaW5nIHB1YmxpYyB0cnVzdC4nXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnTWFpbmxhbmQgQ291cnQgQXBwZWFsJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0FuIG9mZmljaWFsIGRpcGxvbWF0aWMgcmVxdWVzdCBzZW50IGFjcm9zcyB0aGUgc3RyYWl0IGFza2luZyBsb3lhbCBtYWlubGFuZCBwcm92aW5jZXMgZm9yIGFuIGVtZXJnZW5jeSBncmFpbiBjb252b3kgYW5kIHB1YmxpYyByZWFzc3VyYW5jZS4nXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnSGFuamkgKE11bGJlcnJ5IFBhcGVyKSAmIEluaycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdEdXJhYmxlIGhhbmRtYWRlIHBhcGVyIGZyb20gbXVsYmVycnkgYmFyayBhbmQgcGluZS1zb290IGluayB1c2VkIGJ5IEdvcnllbyB3b3Jrc2hvcHMgdG8gcHJpbnQgY3Jpc3AsIGxvbmctbGFzdGluZyBhcmNoaXZlIHBhZ2VzLidcbiAgfVxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQge1xuICBDb25jZXB0SWQsXG4gIEZlcnJ5Um91dGVJZCxcbiAgRmVycnlTaGlwLFxuICBOb2RlSWQsXG4gIFNjcmVlblN0YXRlLFxuICBTZWFzb25OYW1lLFxuICBTaW1TbmFwc2hvdCxcbiAgV2VhdGhlclR5cGVcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEZlZWRiYWNrRXZlbnQge1xuICBub2RlSWQ6IE5vZGVJZDtcbiAgdGV4dDogc3RyaW5nO1xuICBjb2xvcjogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFRvYXN0RXZlbnQge1xuICB0ZXh0OiBzdHJpbmc7XG4gIGRhbmdlcj86IGJvb2xlYW47XG59XG5cbmNvbnN0IFNFQVNPTlM6IFNlYXNvbk5hbWVbXSA9IFsnU3ByaW5nJywgJ01vbnNvb24gU3VtbWVyJywgJ0F1dHVtbicsICdJY2UgV2ludGVyJ107XG5cbmV4cG9ydCBjbGFzcyBHYW1lU2ltIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG4gIHB1YmxpYyBlbGFwc2VkU2Vjb25kcyA9IDA7XG4gIHB1YmxpYyBkYXkgPSAxO1xuICBwdWJsaWMgc2Vhc29uOiBTZWFzb25OYW1lID0gJ1NwcmluZyc7XG5cbiAgcHVibGljIHdlYXRoZXI6IFdlYXRoZXJUeXBlID0gJ2NsZWFyJztcbiAgcHVibGljIHVwY29taW5nV2VhdGhlcjogV2VhdGhlclR5cGUgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHdlYXRoZXJXYXJuaW5nVGltZXIgPSAwO1xuICBwdWJsaWMgd2VhdGhlckR1cmF0aW9uTGVmdCA9IDA7XG4gIHByaXZhdGUgbmV4dFdlYXRoZXJDb29sZG93biA9IDE2O1xuXG4gIHB1YmxpYyBmb29kID0gNzI7XG4gIHB1YmxpYyBzaWx2ZXIgPSA1ODtcbiAgcHVibGljIHN1cHBsaWVzID0gNjU7XG4gIHB1YmxpYyBhcmNoaXZlID0gMDtcbiAgcHVibGljIHVucmVzdCA9IDEwO1xuXG4gIHB1YmxpYyBzYWx0Q2hhcmdlID0gMTAwOyAvLyBSZWFkeSBpbW1lZGlhdGVseSBmb3Igb25ib2FyZGluZyBzdGVwIDJcbiAgcHVibGljIHNhbHRMZXZlbCA9IDE7XG4gIHB1YmxpYyBncmFuYXJ5UmVpbmZvcmNlZCA9IGZhbHNlO1xuICBwdWJsaWMgbWV0YWxUeXBlVW5sb2NrZWQgPSBmYWxzZTtcbiAgcHVibGljIGRlY3JlZVRpbWVyID0gMDtcbiAgcHVibGljIGFwcGVhbENvb2xkb3duID0gMDtcbiAgcHVibGljIHJlbGllZkNvb2xkb3duID0gMDtcbiAgcHVibGljIHN0YXJ2YXRpb25UaW1lciA9IDA7XG5cbiAgcHVibGljIGZlcnJpZXM6IEZlcnJ5U2hpcFtdID0gW107XG4gIHB1YmxpYyBmZXJyaWVzQ29tcGxldGVkID0gMDtcbiAgcHVibGljIGZlcnJpZXNMb3N0ID0gMDtcbiAgcHJpdmF0ZSBuZXh0RmVycnlJZCA9IDE7XG5cbiAgcHVibGljIHNlbGVjdGVkTm9kZTogTm9kZUlkIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyB0dXRvcmlhbEFjdGl2ZSA9IHRydWU7XG4gIHB1YmxpYyB0dXRvcmlhbFN0ZXAgPSAwO1xuICBwdWJsaWMgYWN0aXZlQ29uY2VwdDogQ29uY2VwdElkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2VlbkNvbmNlcHRzID0gbmV3IFNldDxDb25jZXB0SWQ+KCk7XG4gIHByaXZhdGUgc2Vlbk1pbGVzdG9uZXMgPSBuZXcgU2V0PG51bWJlcj4oKTtcblxuICBwcml2YXRlIHNwb2lsYWdlVGltZXIgPSAyNjtcbiAgcHJpdmF0ZSBwcmludFNmeFRpbWVyID0gMDtcbiAgcHVibGljIGVuZFJlYXNvbiA9ICcnO1xuICBwcml2YXRlIHJuZ1N0YXRlID0gMTIzMjEyNzA7XG5cbiAgcHJpdmF0ZSByYW5kKCk6IG51bWJlciB7XG4gICAgLy8gRGV0ZXJtaW5pc3RpYyBMQ0cgZm9yIHJlcHJvZHVjaWJsZSBzaW11bGF0aW9uIHN0ZXBzXG4gICAgdGhpcy5ybmdTdGF0ZSA9ICh0aGlzLnJuZ1N0YXRlICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1N0YXRlIC8gNDI5NDk2NzI5NjtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUoc2tpcFR1dG9yaWFsID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZWxhcHNlZFNlY29uZHMgPSAwO1xuICAgIHRoaXMuZGF5ID0gMTtcbiAgICB0aGlzLnNlYXNvbiA9ICdTcHJpbmcnO1xuXG4gICAgdGhpcy53ZWF0aGVyID0gJ2NsZWFyJztcbiAgICB0aGlzLnVwY29taW5nV2VhdGhlciA9IG51bGw7XG4gICAgdGhpcy53ZWF0aGVyV2FybmluZ1RpbWVyID0gMDtcbiAgICB0aGlzLndlYXRoZXJEdXJhdGlvbkxlZnQgPSAwO1xuICAgIHRoaXMubmV4dFdlYXRoZXJDb29sZG93biA9IDE1O1xuXG4gICAgdGhpcy5mb29kID0gNzI7XG4gICAgdGhpcy5zaWx2ZXIgPSA1ODtcbiAgICB0aGlzLnN1cHBsaWVzID0gNjU7XG4gICAgdGhpcy5hcmNoaXZlID0gMDtcbiAgICB0aGlzLnVucmVzdCA9IDEwO1xuXG4gICAgdGhpcy5zYWx0Q2hhcmdlID0gMTAwO1xuICAgIHRoaXMuc2FsdExldmVsID0gMTtcbiAgICB0aGlzLmdyYW5hcnlSZWluZm9yY2VkID0gZmFsc2U7XG4gICAgdGhpcy5tZXRhbFR5cGVVbmxvY2tlZCA9IGZhbHNlO1xuICAgIHRoaXMuZGVjcmVlVGltZXIgPSAwO1xuICAgIHRoaXMuYXBwZWFsQ29vbGRvd24gPSAwO1xuICAgIHRoaXMucmVsaWVmQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuc3RhcnZhdGlvblRpbWVyID0gMDtcblxuICAgIHRoaXMuZmVycmllcyA9IFtdO1xuICAgIHRoaXMuZmVycmllc0NvbXBsZXRlZCA9IDA7XG4gICAgdGhpcy5mZXJyaWVzTG9zdCA9IDA7XG4gICAgdGhpcy5uZXh0RmVycnlJZCA9IDE7XG5cbiAgICB0aGlzLnNlbGVjdGVkTm9kZSA9IG51bGw7XG4gICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9ICFza2lwVHV0b3JpYWw7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAwO1xuICAgIHRoaXMuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgdGhpcy5zZWVuQ29uY2VwdHMuY2xlYXIoKTtcbiAgICB0aGlzLnNlZW5NaWxlc3RvbmVzLmNsZWFyKCk7XG4gICAgdGhpcy5zcG9pbGFnZVRpbWVyID0gMjY7XG4gICAgdGhpcy5wcmludFNmeFRpbWVyID0gMDtcbiAgICB0aGlzLmVuZFJlYXNvbiA9ICcnO1xuICAgIHRoaXMucm5nU3RhdGUgPSAxMjMyMTI3MDtcblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgdGV4dDogJ1dlbGNvbWUgdG8gR2FuZ2h3YSBJc2xhbmQhIFJlYWNoIDEwMCUgQ3VsdHVyYWwgQXJjaGl2ZSBQcmVzZXJ2YXRpb24uJyxcbiAgICAgIGRhbmdlcjogZmFsc2VcbiAgICB9IGFzIFRvYXN0RXZlbnQpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVBhdXNlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aXZlQ29uY2VwdCkgcmV0dXJuO1xuICAgIHRoaXMucGF1c2VkID0gIXRoaXMucGF1c2VkO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3ROb2RlKG5vZGVJZDogTm9kZUlkIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlID0gbm9kZUlkO1xuICAgIGlmIChub2RlSWQpIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VUdXRvcmlhbCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudHV0b3JpYWxBY3RpdmUpIHJldHVybjtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA8IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwKys7XG4gICAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbdGhpcy50dXRvcmlhbFN0ZXBdO1xuICAgICAgaWYgKHN0ZXAuZm9jdXNOb2RlKSB7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWROb2RlID0gc3RlcC5mb2N1c05vZGU7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7XG4gICAgICAgIHRleHQ6ICdPbmJvYXJkaW5nIGNvbXBsZXRlISBCYWxhbmNlIGZlcnJpZXMsIHNhbHQgcmV2ZW51ZSwgYW5kIGFyY2hpdmUgcHJlc2VydmF0aW9uLicsXG4gICAgICAgIGRhbmdlcjogZmFsc2VcbiAgICAgIH0gYXMgVG9hc3RFdmVudCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBza2lwVHV0b3JpYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsQWN0aXZlKSByZXR1cm47XG4gICAgdGhpcy50dXRvcmlhbEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja1R1dG9yaWFsQWN0aW9uKGFjdGlvbjogJ2Rpc3BhdGNoX2ZlcnJ5JyB8ICdoYXJ2ZXN0X3NhbHQnIHwgJ3Jlc3RvY2tfd29ya3Nob3AnKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsQWN0aXZlKSByZXR1cm47XG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxTdGVwXTtcbiAgICBpZiAoc3RlcCAmJiBzdGVwLnJlcXVpcmVzQWN0aW9uID09PSBhY3Rpb24pIHtcbiAgICAgIHRoaXMuYWR2YW5jZVR1dG9yaWFsKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRyaWdnZXJDb25jZXB0KGlkOiBDb25jZXB0SWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWVuQ29uY2VwdHMuaGFzKGlkKSB8fCB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zZWVuQ29uY2VwdHMuYWRkKGlkKTtcbiAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBpZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgZGlzbWlzc0NvbmNlcHQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZUNvbmNlcHQpIHJldHVybjtcbiAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBudWxsO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGRpc3BhdGNoRmVycnkocm91dGU6IEZlcnJ5Um91dGVJZCA9ICdub3J0aCcsIGZyZWVBcHBlYWwgPSBmYWxzZSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKCFmcmVlQXBwZWFsICYmIHRoaXMuZmVycmllcy5sZW5ndGggPj0gMykge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHsgdGV4dDogJ1NlYSBsYW5lcyBidXN5ISBXYWl0IGZvciBhIGZlcnJ5IHRvIHJldHVybiAobWF4IDMpLicsIGRhbmdlcjogZmFsc2UgfSBhcyBUb2FzdEV2ZW50KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgY29zdCA9IGZyZWVBcHBlYWwgPyAwIDogcm91dGUgPT09ICdub3J0aCcgPyAxMiA6IDE4O1xuICAgIGNvbnN0IGdyYWluTG9hZCA9IGZyZWVBcHBlYWwgPyAyMCA6IHJvdXRlID09PSAnbm9ydGgnID8gMjIgOiAzNDtcblxuICAgIGlmICh0aGlzLnNpbHZlciA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7IHRleHQ6IGBOZWVkICR7Y29zdH0gU2lsdmVyIHRvIGRpc3BhdGNoIHRoaXMgZmVycnkuYCwgZGFuZ2VyOiB0cnVlIH0gYXMgVG9hc3RFdmVudCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5zaWx2ZXIgLT0gY29zdDtcbiAgICB0aGlzLmZlcnJpZXMucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0RmVycnlJZCsrLFxuICAgICAgcm91dGUsXG4gICAgICBwaGFzZTogZnJlZUFwcGVhbCA/ICdpbmJvdW5kJyA6ICdvdXRib3VuZCcsXG4gICAgICBwcm9ncmVzczogMCxcbiAgICAgIGdyYWluTG9hZCxcbiAgICAgIHJpc2tDaGVja2VkOiBmYWxzZSxcbiAgICAgIGRlbGF5ZWQ6IGZhbHNlXG4gICAgfSk7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdmZXJyeScpO1xuICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICBub2RlSWQ6IGZyZWVBcHBlYWwgPyAnbWFpbmxhbmQnIDogJ2RvY2snLFxuICAgICAgdGV4dDogZnJlZUFwcGVhbCA/ICdSb3lhbCBHcmFpbiBDb252b3kgU2FpbGluZyEnIDogYEZlcnJ5IERpc3BhdGNoZWQgKC0ke2Nvc3R9IFNpbHZlcilgLFxuICAgICAgY29sb3I6ICcjMUExRTFEJ1xuICAgIH0gYXMgRmVlZGJhY2tFdmVudCk7XG5cbiAgICBpZiAoIWZyZWVBcHBlYWwpIHtcbiAgICAgIHRoaXMuY2hlY2tUdXRvcmlhbEFjdGlvbignZGlzcGF0Y2hfZmVycnknKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGhhcnZlc3RTYWx0KCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc2FsdENoYXJnZSA8IDQwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyB0ZXh0OiAnU2FsdCBicmluZSBpcyBzdGlsbCBldmFwb3JhdGluZy4gV2FpdCBmb3IgNDAlKyByZWFkaW5lc3MuJywgZGFuZ2VyOiBmYWxzZSB9IGFzIFRvYXN0RXZlbnQpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCByYXRpbyA9IHRoaXMuc2FsdENoYXJnZSAvIDEwMDtcbiAgICBjb25zdCBiYXNlR2FpbiA9IHRoaXMuc2FsdExldmVsID09PSAxID8gMjAgOiAzMDtcbiAgICBjb25zdCBnYWluID0gTWF0aC5yb3VuZChiYXNlR2FpbiAqIHJhdGlvKTtcbiAgICB0aGlzLnNpbHZlciArPSBnYWluO1xuICAgIHRoaXMuc2FsdENoYXJnZSA9IDA7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzYWx0Jyk7XG4gICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgIG5vZGVJZDogJ3NhbHRwYW4nLFxuICAgICAgdGV4dDogYCske2dhaW59IFNpbHZlciAoU2FsdCBIYXJ2ZXN0KWAsXG4gICAgICBjb2xvcjogJyMyRTZBNUUnXG4gICAgfSBhcyBGZWVkYmFja0V2ZW50KTtcbiAgICB0aGlzLmNoZWNrVHV0b3JpYWxBY3Rpb24oJ2hhcnZlc3Rfc2FsdCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB1cGdyYWRlU2FsdFBhbnMoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zYWx0TGV2ZWwgPj0gMikgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNvc3QgPSAzNTtcbiAgICBpZiAodGhpcy5zaWx2ZXIgPCBjb3N0KSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5zaWx2ZXIgLT0gY29zdDtcbiAgICB0aGlzLnNhbHRMZXZlbCA9IDI7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndmljdG9yeScpO1xuICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICBub2RlSWQ6ICdzYWx0cGFuJyxcbiAgICAgIHRleHQ6ICdTYWx0IFBhbnMgRXhwYW5kZWQhICgrNjUlIFJldmVudWUpJyxcbiAgICAgIGNvbG9yOiAnIzJFNkE1RSdcbiAgICB9IGFzIEZlZWRiYWNrRXZlbnQpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7IHRleHQ6ICdFeHBhbmRlZCBjb2FzdGFsIHNhbHQgcGFucyBib29zdCBTaWx2ZXIgcmV2ZW51ZSEnLCBkYW5nZXI6IGZhbHNlIH0gYXMgVG9hc3RFdmVudCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJlc3RvY2tXb3Jrc2hvcCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNvc3QgPSAxODtcbiAgICBpZiAodGhpcy5zaWx2ZXIgPCBjb3N0IHx8IHRoaXMuc3VwcGxpZXMgPj0gOTgpIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLnNpbHZlciAtPSBjb3N0O1xuICAgIHRoaXMuc3VwcGxpZXMgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3VwcGxpZXMgKyA0OCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncHJpbnQnKTtcbiAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgbm9kZUlkOiAnd29ya3Nob3AnLFxuICAgICAgdGV4dDogJys0OCBJbmsgJiBQYXBlciBTdXBwbGllcycsXG4gICAgICBjb2xvcjogJyMyRTZBNUUnXG4gICAgfSBhcyBGZWVkYmFja0V2ZW50KTtcbiAgICB0aGlzLmNoZWNrVHV0b3JpYWxBY3Rpb24oJ3Jlc3RvY2tfd29ya3Nob3AnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgdXBncmFkZU1ldGFsVHlwZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLm1ldGFsVHlwZVVubG9ja2VkKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IDQ1O1xuICAgIGlmICh0aGlzLnNpbHZlciA8IGNvc3QgfHwgdGhpcy5hcmNoaXZlIDwgMjUpIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLnNpbHZlciAtPSBjb3N0O1xuICAgIHRoaXMubWV0YWxUeXBlVW5sb2NrZWQgPSB0cnVlO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3ZpY3RvcnknKTtcbiAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgbm9kZUlkOiAnd29ya3Nob3AnLFxuICAgICAgdGV4dDogJ01vdmFibGUgTWV0YWwgVHlwZSBVbmxvY2tlZCEgKDJcdTAwRDcgU3BlZWQpJyxcbiAgICAgIGNvbG9yOiAnIzJFNkE1RSdcbiAgICB9IGFzIEZlZWRiYWNrRXZlbnQpO1xuICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ21ldGFsX3R5cGUnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZGlzdHJpYnV0ZVJlbGllZigpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnJlbGllZkNvb2xkb3duID4gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHNpbHZlckNvc3QgPSAxNjtcbiAgICBjb25zdCBmb29kQ29zdCA9IDY7XG4gICAgaWYgKHRoaXMuc2lsdmVyIDwgc2lsdmVyQ29zdCB8fCB0aGlzLmZvb2QgPCBmb29kQ29zdCArIDQpIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLnNpbHZlciAtPSBzaWx2ZXJDb3N0O1xuICAgIHRoaXMuZm9vZCA9IE1hdGgubWF4KDAsIHRoaXMuZm9vZCAtIGZvb2RDb3N0KTtcbiAgICB0aGlzLnVucmVzdCA9IE1hdGgubWF4KDAsIHRoaXMudW5yZXN0IC0gMjQpO1xuICAgIHRoaXMucmVsaWVmQ29vbGRvd24gPSAxMjtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3JlbGllZicpO1xuICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICBub2RlSWQ6ICdncmFuYXJ5JyxcbiAgICAgIHRleHQ6ICctMjQlIFVucmVzdCAoRW1lcmdlbmN5IFJlbGllZiknLFxuICAgICAgY29sb3I6ICcjMkU2QTVFJ1xuICAgIH0gYXMgRmVlZGJhY2tFdmVudCk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIHsgdGV4dDogJ0VtZXJnZW5jeSBSZWxpZWYgZGlzdHJpYnV0ZWQhIENpdGl6ZW5zIGFyZSByZWFzc3VyZWQuJywgZGFuZ2VyOiBmYWxzZSB9IGFzIFRvYXN0RXZlbnQpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZWluZm9yY2VHcmFuYXJ5KCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuZ3JhbmFyeVJlaW5mb3JjZWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gMzA7XG4gICAgaWYgKHRoaXMuc2lsdmVyIDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuc2lsdmVyIC09IGNvc3Q7XG4gICAgdGhpcy5ncmFuYXJ5UmVpbmZvcmNlZCA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncmVsaWVmJyk7XG4gICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgIG5vZGVJZDogJ2dyYW5hcnknLFxuICAgICAgdGV4dDogJ0dyYW5hcnkgUmVpbmZvcmNlZCEgKC01MCUgU3BvaWxhZ2UpJyxcbiAgICAgIGNvbG9yOiAnIzJFNkE1RSdcbiAgICB9IGFzIEZlZWRiYWNrRXZlbnQpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzZW5kQ291cnRBcHBlYWwoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hcHBlYWxDb29sZG93biA+IDApIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gMjI7XG4gICAgaWYgKHRoaXMuc2lsdmVyIDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuc2lsdmVyIC09IGNvc3Q7XG4gICAgdGhpcy51bnJlc3QgPSBNYXRoLm1heCgwLCB0aGlzLnVucmVzdCAtIDE4KTtcbiAgICB0aGlzLmFwcGVhbENvb2xkb3duID0gMjI7XG4gICAgdGhpcy5kaXNwYXRjaEZlcnJ5KCdub3J0aCcsIHRydWUpO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAncmVsaWVmJyk7XG4gICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgIG5vZGVJZDogJ2NvdXJ0JyxcbiAgICAgIHRleHQ6ICdDb3VydCBBcHBlYWwgU2VudCAoLTE4JSBVbnJlc3QgKyBDb252b3kpJyxcbiAgICAgIGNvbG9yOiAnIzJFNkE1RSdcbiAgICB9IGFzIEZlZWRiYWNrRXZlbnQpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7IHRleHQ6ICdNYWlubGFuZCBDb3VydCBBcHBlYWwgYW5zd2VyZWQhIFJveWFsIGdyYWluIGNvbnZveSBpbmJvdW5kLicsIGRhbmdlcjogZmFsc2UgfSBhcyBUb2FzdEV2ZW50KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgaXNzdWVEZWNyZWUoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5kZWNyZWVUaW1lciA+IDApIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gMTY7XG4gICAgaWYgKHRoaXMuc2lsdmVyIDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuc2lsdmVyIC09IGNvc3Q7XG4gICAgdGhpcy5kZWNyZWVUaW1lciA9IDE2O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3ByaW50Jyk7XG4gICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgIG5vZGVJZDogJ2NvdXJ0JyxcbiAgICAgIHRleHQ6ICdTY2hvbGFybHkgRGVjcmVlISAoKzQ1JSBBcmNoaXZlIFNwZWVkKScsXG4gICAgICBjb2xvcjogJyMyRTZBNUUnXG4gICAgfSBhcyBGZWVkYmFja0V2ZW50KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc3RlcChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5hY3RpdmVDb25jZXB0KSByZXR1cm47XG4gICAgY29uc3QgY2xhbXBlZER0ID0gTWF0aC5taW4oZHQsIDAuMjUpO1xuXG4gICAgdGhpcy5lbGFwc2VkU2Vjb25kcyArPSBjbGFtcGVkRHQ7XG4gICAgY29uc3QgbmV3RGF5ID0gTWF0aC5mbG9vcih0aGlzLmVsYXBzZWRTZWNvbmRzIC8gMTUpICsgMTtcbiAgICBpZiAobmV3RGF5ICE9PSB0aGlzLmRheSkge1xuICAgICAgdGhpcy5kYXkgPSBuZXdEYXk7XG4gICAgICB0aGlzLnNlYXNvbiA9IFNFQVNPTlNbTWF0aC5mbG9vcigodGhpcy5kYXkgLSAxKSAvIDMpICUgU0VBU09OUy5sZW5ndGhdO1xuICAgIH1cblxuICAgIC8vIENvb2xkb3duc1xuICAgIGlmICh0aGlzLmRlY3JlZVRpbWVyID4gMCkgdGhpcy5kZWNyZWVUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuZGVjcmVlVGltZXIgLSBjbGFtcGVkRHQpO1xuICAgIGlmICh0aGlzLmFwcGVhbENvb2xkb3duID4gMCkgdGhpcy5hcHBlYWxDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuYXBwZWFsQ29vbGRvd24gLSBjbGFtcGVkRHQpO1xuICAgIGlmICh0aGlzLnJlbGllZkNvb2xkb3duID4gMCkgdGhpcy5yZWxpZWZDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMucmVsaWVmQ29vbGRvd24gLSBjbGFtcGVkRHQpO1xuXG4gICAgLy8gMS4gUGFzc2l2ZSBTYWx0LVBhbiBSZXZlbnVlICYgU2FsdCBDcnVzdCBDaGFyZ2luZ1xuICAgIGNvbnN0IHBhc3NpdmVTaWx2ZXJSYXRlID0gdGhpcy5zYWx0TGV2ZWwgPT09IDEgPyAxLjM1IDogMi4yNTtcbiAgICB0aGlzLnNpbHZlciArPSBwYXNzaXZlU2lsdmVyUmF0ZSAqIGNsYW1wZWREdDtcbiAgICBjb25zdCBzYWx0Q2hhcmdlUmF0ZSA9IHRoaXMuc2FsdExldmVsID09PSAxID8gNy4yIDogOS41O1xuICAgIHRoaXMuc2FsdENoYXJnZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zYWx0Q2hhcmdlICsgc2FsdENoYXJnZVJhdGUgKiBjbGFtcGVkRHQpO1xuXG4gICAgLy8gMi4gRm9vZCBDb25zdW1wdGlvbiAoZ2VudGxlIGR1cmluZyBhY3RpdmUgdHV0b3JpYWwgc28gc3R1ZGVudHMgYXJlbid0IHB1bmlzaGVkIHdoaWxlIHJlYWRpbmcpXG4gICAgY29uc3QgdHV0b3JpYWxGYWN0b3IgPSB0aGlzLnR1dG9yaWFsQWN0aXZlID8gMC4zNSA6IDEuMDtcbiAgICBjb25zdCBmb29kRHJhaW4gPSAxLjI1ICogdHV0b3JpYWxGYWN0b3IgKiBjbGFtcGVkRHQ7XG4gICAgdGhpcy5mb29kID0gTWF0aC5tYXgoMCwgdGhpcy5mb29kIC0gZm9vZERyYWluKTtcblxuICAgIC8vIFBlcmlvZGljIHNwb2lsYWdlIC8gY29hc3RhbCByYWlkIHByZXNzdXJlXG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsQWN0aXZlKSB7XG4gICAgICB0aGlzLnNwb2lsYWdlVGltZXIgLT0gY2xhbXBlZER0O1xuICAgICAgaWYgKHRoaXMuc3BvaWxhZ2VUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3BvaWxhZ2VUaW1lciA9IDI2ICsgdGhpcy5yYW5kKCkgKiAxMDtcbiAgICAgICAgY29uc3QgbG9zcyA9IHRoaXMuZ3JhbmFyeVJlaW5mb3JjZWQgPyAyLjUgOiA1LjU7XG4gICAgICAgIHRoaXMuZm9vZCA9IE1hdGgubWF4KDAsIHRoaXMuZm9vZCAtIGxvc3MpO1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgICAgIG5vZGVJZDogJ2dyYW5hcnknLFxuICAgICAgICAgIHRleHQ6IGAtJHtsb3NzLnRvRml4ZWQoMCl9JSBGb29kIChTcG9pbGFnZS9SYWlkcylgLFxuICAgICAgICAgIGNvbG9yOiAnI0I1NEEzNSdcbiAgICAgICAgfSBhcyBGZWVkYmFja0V2ZW50KTtcbiAgICAgICAgaWYgKCF0aGlzLnNlZW5Db25jZXB0cy5oYXMoJ3Nwb2lsYWdlX3JhaWQnKSAmJiB0aGlzLmVsYXBzZWRTZWNvbmRzID4gMjgpIHtcbiAgICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdzcG9pbGFnZV9yYWlkJyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBTY2hvbGFybHkgV29ya3Nob3AgQXJjaGl2ZSBQcmVzZXJ2YXRpb25cbiAgICBpZiAodGhpcy5zdXBwbGllcyA+IDApIHtcbiAgICAgIGNvbnN0IGJhc2VBcmNoaXZlUmF0ZSA9IHRoaXMubWV0YWxUeXBlVW5sb2NrZWQgPyAxLjE4IDogMC42MjtcbiAgICAgIGNvbnN0IGRlY3JlZU11bHQgPSB0aGlzLmRlY3JlZVRpbWVyID4gMCA/IDEuNDUgOiAxLjA7XG4gICAgICBjb25zdCBzdXBwbHlCdXJuID0gdGhpcy5tZXRhbFR5cGVVbmxvY2tlZCA/IDAuODUgOiAxLjQ1O1xuXG4gICAgICB0aGlzLmFyY2hpdmUgPSBNYXRoLm1pbigxMDAsIHRoaXMuYXJjaGl2ZSArIGJhc2VBcmNoaXZlUmF0ZSAqIGRlY3JlZU11bHQgKiBjbGFtcGVkRHQpO1xuICAgICAgdGhpcy5zdXBwbGllcyA9IE1hdGgubWF4KDAsIHRoaXMuc3VwcGxpZXMgLSBzdXBwbHlCdXJuICogdHV0b3JpYWxGYWN0b3IgKiBjbGFtcGVkRHQpO1xuXG4gICAgICB0aGlzLnByaW50U2Z4VGltZXIgLT0gY2xhbXBlZER0O1xuICAgICAgaWYgKHRoaXMucHJpbnRTZnhUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMucHJpbnRTZnhUaW1lciA9IDYuNTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2hlY2sgbWlsZXN0b25lc1xuICAgICAgZm9yIChjb25zdCBtIG9mIFsyNSwgNTAsIDc1XSkge1xuICAgICAgICBpZiAodGhpcy5hcmNoaXZlID49IG0gJiYgIXRoaXMuc2Vlbk1pbGVzdG9uZXMuaGFzKG0pKSB7XG4gICAgICAgICAgdGhpcy5zZWVuTWlsZXN0b25lcy5hZGQobSk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGVsaXZlcicpO1xuICAgICAgICAgIGNvbnN0IG1zZyA9XG4gICAgICAgICAgICBtID09PSAyNVxuICAgICAgICAgICAgICA/ICcyNSUgQXJjaGl2ZSBNaWxlc3RvbmU6IEZpcnN0IFRyaXBpdGFrYSBGb2xpbyBDYXJ2ZWQhIE1vdmFibGUgTWV0YWwgVHlwZSBub3cgYXZhaWxhYmxlIGF0IFdvcmtzaG9wLidcbiAgICAgICAgICAgICAgOiBtID09PSA1MFxuICAgICAgICAgICAgICAgID8gJzUwJSBBcmNoaXZlIE1pbGVzdG9uZTogSGFsZiBvZiB0aGUgVHJpcGl0YWthIEtvcmVhbmEgd29vZGJsb2NrcyBwcmVzZXJ2ZWQhJ1xuICAgICAgICAgICAgICAgIDogJzc1JSBBcmNoaXZlIE1pbGVzdG9uZTogUm95YWwgU2NyaXB0b3JpdW0gU2VhbCBlYXJuZWQgXHUyMDE0IGZpbmFsIHF1YXJ0ZXIgYWhlYWQhJztcbiAgICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyB0ZXh0OiBtc2csIGRhbmdlcjogZmFsc2UgfSBhcyBUb2FzdEV2ZW50KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5zdXBwbGllcyA8PSAwKSB7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2ZhaWwnKTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgICB0ZXh0OiAnV29ya3Nob3AgSGFsdGVkISBSZXN0b2NrIGluayAmIHBhcGVyIHN1cHBsaWVzIGF0IHRoZSBXb3Jrc2hvcC4nLFxuICAgICAgICAgIGRhbmdlcjogdHJ1ZVxuICAgICAgICB9IGFzIFRvYXN0RXZlbnQpO1xuICAgICAgICBpZiAoIXRoaXMudHV0b3JpYWxBY3RpdmUpIHtcbiAgICAgICAgICB0aGlzLnRyaWdnZXJDb25jZXB0KCdzdXBwbHlfaGFsdCcpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gV2VhdGhlciBIYXphcmQgVGVsZWdyYXBoaW5nICYgQ3ljbGluZ1xuICAgIGlmICghdGhpcy50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgdGhpcy51cGRhdGVXZWF0aGVyKGNsYW1wZWREdCk7XG4gICAgfVxuXG4gICAgLy8gNS4gU2VhLUxhbmUgR3JhaW4gRmVycmllc1xuICAgIHRoaXMudXBkYXRlRmVycmllcyhjbGFtcGVkRHQpO1xuXG4gICAgLy8gNi4gUHVibGljIFVucmVzdCAmIFN0YXJ2YXRpb25cbiAgICBpZiAodGhpcy5mb29kIDw9IDAuMSkge1xuICAgICAgdGhpcy5zdGFydmF0aW9uVGltZXIgKz0gY2xhbXBlZER0O1xuICAgICAgdGhpcy51bnJlc3QgPSBNYXRoLm1pbigxMDAsIHRoaXMudW5yZXN0ICsgMy44ICogY2xhbXBlZER0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGFydmF0aW9uVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXJ2YXRpb25UaW1lciAtIGNsYW1wZWREdCAqIDIpO1xuICAgICAgaWYgKHRoaXMuZm9vZCA8IDMwKSB7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5taW4oMTAwLCB0aGlzLnVucmVzdCArIDEuNzUgKiBjbGFtcGVkRHQpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmZvb2QgPj0gNDIgJiYgdGhpcy51bnJlc3QgPiAwKSB7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3QgLSAwLjM1ICogY2xhbXBlZER0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy51bnJlc3QgPj0gNDAgJiYgIXRoaXMudHV0b3JpYWxBY3RpdmUgJiYgIXRoaXMuc2VlbkNvbmNlcHRzLmhhcygndW5yZXN0JykpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNvbmNlcHQoJ3VucmVzdCcpO1xuICAgIH1cblxuICAgIC8vIDcuIFdpbiAvIExvc3MgQ2hlY2tzXG4gICAgaWYgKHRoaXMuYXJjaGl2ZSA+PSAxMDApIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5lbmRSZWFzb24gPVxuICAgICAgICAnWW91IHByZXNlcnZlZCAxMDAlIG9mIHRoZSBHYW5naHdhIElzbGFuZCBBcmNoaXZlcyBcdTIwMTQgc2FmZWd1YXJkaW5nIHRoZSBUcmlwaXRha2EgS29yZWFuYSBhbmQgR29yeWVvIG1vdmFibGUgbWV0YWwgdHlwZSBmb3IgZnV0dXJlIGdlbmVyYXRpb25zISc7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd2aWN0b3J5Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudW5yZXN0ID49IDEwMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5lbmRSZWFzb24gPVxuICAgICAgICAnUHVibGljIFVucmVzdCByZWFjaGVkIDEwMCUuIFdpdGhvdXQgc3RlYWR5IGdyYWluIGZlcnJpZXMgYW5kIGVtZXJnZW5jeSByZWxpZWYsIHRoZSBpc2xhbmQgY291cnQgY291bGQgbm8gbG9uZ2VyIG1haW50YWluIG9yZGVyLic7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdmYWlsJyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhcnZhdGlvblRpbWVyID49IDE2KSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9XG4gICAgICAgICdHYW5naHdhIElzbGFuZCBGb29kIFJlc2VydmVzIHJlbWFpbmVkIGVtcHR5IGZvciB0b28gbG9uZy4gUHJpb3JpdGl6ZSBncmFpbiBmZXJyaWVzIGFuZCBncmFuYXJ5IHJlaW5mb3JjZW1lbnQgdG8gc3Vydml2ZSBtYWlubGFuZCBwcmVzc3VyZS4nO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZmFpbCcpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlV2VhdGhlcihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMud2VhdGhlcldhcm5pbmdUaW1lciA+IDApIHtcbiAgICAgIHRoaXMud2VhdGhlcldhcm5pbmdUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLndlYXRoZXJXYXJuaW5nVGltZXIgPD0gMCAmJiB0aGlzLnVwY29taW5nV2VhdGhlcikge1xuICAgICAgICB0aGlzLndlYXRoZXIgPSB0aGlzLnVwY29taW5nV2VhdGhlcjtcbiAgICAgICAgdGhpcy51cGNvbWluZ1dlYXRoZXIgPSBudWxsO1xuICAgICAgICB0aGlzLndlYXRoZXJEdXJhdGlvbkxlZnQgPSAxNyArIHRoaXMucmFuZCgpICogNTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2VhdGhlcicpO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICAgIHRleHQ6IHRoaXMuZ2V0V2VhdGhlckFjdGl2ZU1lc3NhZ2UodGhpcy53ZWF0aGVyKSxcbiAgICAgICAgICBkYW5nZXI6IHRoaXMud2VhdGhlciAhPT0gJ2ZvZydcbiAgICAgICAgfSBhcyBUb2FzdEV2ZW50KTtcbiAgICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdCh0aGlzLndlYXRoZXIgYXMgQ29uY2VwdElkKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy53ZWF0aGVyICE9PSAnY2xlYXInKSB7XG4gICAgICB0aGlzLndlYXRoZXJEdXJhdGlvbkxlZnQgLT0gZHQ7XG4gICAgICBpZiAodGhpcy53ZWF0aGVyRHVyYXRpb25MZWZ0IDw9IDApIHtcbiAgICAgICAgdGhpcy53ZWF0aGVyID0gJ2NsZWFyJztcbiAgICAgICAgdGhpcy5uZXh0V2VhdGhlckNvb2xkb3duID0gMTYgKyB0aGlzLnJhbmQoKSAqIDg7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7IHRleHQ6ICdUaGUgc3RyYWl0IGNsZWFycyEgU2VhIGxhbmVzIHJldHVybiB0byBub3JtYWwgc3BlZWQuJywgZGFuZ2VyOiBmYWxzZSB9IGFzIFRvYXN0RXZlbnQpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMubmV4dFdlYXRoZXJDb29sZG93biAtPSBkdDtcbiAgICBpZiAodGhpcy5uZXh0V2VhdGhlckNvb2xkb3duIDw9IDApIHtcbiAgICAgIC8vIFBpY2sgc2Vhc29uYWwgd2VhdGhlciBoYXphcmRcbiAgICAgIGxldCBuZXh0OiBXZWF0aGVyVHlwZSA9ICdmb2cnO1xuICAgICAgaWYgKHRoaXMuc2Vhc29uID09PSAnTW9uc29vbiBTdW1tZXInKSBuZXh0ID0gJ21vbnNvb24nO1xuICAgICAgZWxzZSBpZiAodGhpcy5zZWFzb24gPT09ICdJY2UgV2ludGVyJykgbmV4dCA9ICdpY2UnO1xuICAgICAgZWxzZSB7XG4gICAgICAgIGNvbnN0IHJvbGwgPSB0aGlzLnJhbmQoKTtcbiAgICAgICAgbmV4dCA9IHJvbGwgPCAwLjQ1ID8gJ2ZvZycgOiByb2xsIDwgMC43OCA/ICdtb25zb29uJyA6ICdpY2UnO1xuICAgICAgfVxuICAgICAgdGhpcy51cGNvbWluZ1dlYXRoZXIgPSBuZXh0O1xuICAgICAgdGhpcy53ZWF0aGVyV2FybmluZ1RpbWVyID0gODtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3dlYXRoZXInKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7XG4gICAgICAgIHRleHQ6IGBXZWF0aGVyIFdhcm5pbmc6ICR7dGhpcy5nZXRXZWF0aGVyTGFiZWwobmV4dCl9IGFycml2aW5nIGluIDhzIWAsXG4gICAgICAgIGRhbmdlcjogdHJ1ZVxuICAgICAgfSBhcyBUb2FzdEV2ZW50KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUZlcnJpZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNwZWVkTXVsdCA9XG4gICAgICB0aGlzLndlYXRoZXIgPT09ICdjbGVhcidcbiAgICAgICAgPyAxLjBcbiAgICAgICAgOiB0aGlzLndlYXRoZXIgPT09ICdmb2cnXG4gICAgICAgICAgPyAwLjYyXG4gICAgICAgICAgOiB0aGlzLndlYXRoZXIgPT09ICdtb25zb29uJ1xuICAgICAgICAgICAgPyAwLjU0XG4gICAgICAgICAgICA6IDAuNDg7IC8vIGljZVxuXG4gICAgY29uc3Qgc3Vydml2aW5nOiBGZXJyeVNoaXBbXSA9IFtdO1xuXG4gICAgZm9yIChjb25zdCBmZXJyeSBvZiB0aGlzLmZlcnJpZXMpIHtcbiAgICAgIGNvbnN0IGxlZ0R1cmF0aW9uID0gZmVycnkucm91dGUgPT09ICdub3J0aCcgPyA0LjYgOiA2LjI7XG4gICAgICBmZXJyeS5wcm9ncmVzcyArPSAoZHQgKiBzcGVlZE11bHQpIC8gbGVnRHVyYXRpb247XG5cbiAgICAgIC8vIE1pZC1zdHJhaXQgaGF6YXJkIGNoZWNrIG9uIGluYm91bmQgZ3JhaW4gbGVnXG4gICAgICBpZiAoZmVycnkucGhhc2UgPT09ICdpbmJvdW5kJyAmJiAhZmVycnkucmlza0NoZWNrZWQgJiYgZmVycnkucHJvZ3Jlc3MgPj0gMC41KSB7XG4gICAgICAgIGZlcnJ5LnJpc2tDaGVja2VkID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgZmFpbENoYW5jZSA9IHRoaXMuZ2V0RmVycnlGYWlsQ2hhbmNlKGZlcnJ5LnJvdXRlLCB0aGlzLndlYXRoZXIpO1xuICAgICAgICBpZiAoZmFpbENoYW5jZSA+IDAgJiYgdGhpcy5yYW5kKCkgPCBmYWlsQ2hhbmNlKSB7XG4gICAgICAgICAgdGhpcy5mZXJyaWVzTG9zdCsrO1xuICAgICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5taW4oMTAwLCB0aGlzLnVucmVzdCArIDE0KTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdmYWlsJyk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgICAgICAgIG5vZGVJZDogJ2RvY2snLFxuICAgICAgICAgICAgdGV4dDogYEZlcnJ5IExvc3QgaW4gJHt0aGlzLmdldFdlYXRoZXJMYWJlbCh0aGlzLndlYXRoZXIpfSEgKCsxNCUgVW5yZXN0KWAsXG4gICAgICAgICAgICBjb2xvcjogJyNCNTRBMzUnXG4gICAgICAgICAgfSBhcyBGZWVkYmFja0V2ZW50KTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICAgICAgdGV4dDogYEEgZ3JhaW4gZmVycnkgd2FzIGZvcmNlZCBiYWNrIGJ5ICR7dGhpcy5nZXRXZWF0aGVyTGFiZWwodGhpcy53ZWF0aGVyKX0hIFVucmVzdCArMTQlLmAsXG4gICAgICAgICAgICBkYW5nZXI6IHRydWVcbiAgICAgICAgICB9IGFzIFRvYXN0RXZlbnQpO1xuICAgICAgICAgIGNvbnRpbnVlOyAvLyByZW1vdmUgZmFpbGVkIGZlcnJ5XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGZlcnJ5LnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgaWYgKGZlcnJ5LnBoYXNlID09PSAnb3V0Ym91bmQnKSB7XG4gICAgICAgICAgZmVycnkucGhhc2UgPSAnaW5ib3VuZCc7XG4gICAgICAgICAgZmVycnkucHJvZ3Jlc3MgPSAwO1xuICAgICAgICAgIHN1cnZpdmluZy5wdXNoKGZlcnJ5KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBEZWxpdmVyZWQgZ3JhaW4gdG8gR2FuZ2h3YSBJc2xhbmQhXG4gICAgICAgICAgdGhpcy5mZXJyaWVzQ29tcGxldGVkKys7XG4gICAgICAgICAgdGhpcy5mb29kID0gTWF0aC5taW4oMTAwLCB0aGlzLmZvb2QgKyBmZXJyeS5ncmFpbkxvYWQpO1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2RlbGl2ZXInKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgICAgICAgbm9kZUlkOiAnZG9jaycsXG4gICAgICAgICAgICB0ZXh0OiBgKyR7ZmVycnkuZ3JhaW5Mb2FkfSUgRm9vZCBEZWxpdmVyZWRgLFxuICAgICAgICAgICAgY29sb3I6ICcjMkU2QTVFJ1xuICAgICAgICAgIH0gYXMgRmVlZGJhY2tFdmVudCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHN1cnZpdmluZy5wdXNoKGZlcnJ5KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmZlcnJpZXMgPSBzdXJ2aXZpbmc7XG4gIH1cblxuICBwdWJsaWMgZ2V0RmVycnlGYWlsQ2hhbmNlKHJvdXRlOiBGZXJyeVJvdXRlSWQsIHdlYXRoZXI6IFdlYXRoZXJUeXBlKTogbnVtYmVyIHtcbiAgICBpZiAod2VhdGhlciA9PT0gJ2NsZWFyJykgcmV0dXJuIDA7XG4gICAgaWYgKHdlYXRoZXIgPT09ICdmb2cnKSByZXR1cm4gcm91dGUgPT09ICdub3J0aCcgPyAwLjA1IDogMC4xMjtcbiAgICBpZiAod2VhdGhlciA9PT0gJ21vbnNvb24nKSByZXR1cm4gcm91dGUgPT09ICdub3J0aCcgPyAwLjE0IDogMC4zNTtcbiAgICBpZiAod2VhdGhlciA9PT0gJ2ljZScpIHJldHVybiByb3V0ZSA9PT0gJ25vcnRoJyA/IDAuMTIgOiAwLjM7XG4gICAgcmV0dXJuIDA7XG4gIH1cblxuICBwdWJsaWMgZ2V0V2VhdGhlckxhYmVsKHc6IFdlYXRoZXJUeXBlKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKHcpIHtcbiAgICAgIGNhc2UgJ2NsZWFyJzpcbiAgICAgICAgcmV0dXJuICdDbGVhciBTZWFzJztcbiAgICAgIGNhc2UgJ2ZvZyc6XG4gICAgICAgIHJldHVybiAnQ29hc3RhbCBGb2cnO1xuICAgICAgY2FzZSAnbW9uc29vbic6XG4gICAgICAgIHJldHVybiAnU3VkZGVuIE1vbnNvb24nO1xuICAgICAgY2FzZSAnaWNlJzpcbiAgICAgICAgcmV0dXJuICdXaW50ZXIgSWNlIEZsb2VzJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGdldFdlYXRoZXJBY3RpdmVNZXNzYWdlKHc6IFdlYXRoZXJUeXBlKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKHcpIHtcbiAgICAgIGNhc2UgJ2ZvZyc6XG4gICAgICAgIHJldHVybiAnQ29hc3RhbCBGb2cgYmxhbmtldHMgdGhlIHN0cmFpdCEgRmVycmllcyBtb3ZlIHNsb3dlci4nO1xuICAgICAgY2FzZSAnbW9uc29vbic6XG4gICAgICAgIHJldHVybiAnU3VkZGVuIE1vbnNvb24gc3RyaWtlcyEgT3Blbi13YXRlciBTb3V0aGVybiBMYW5lIGlzIGhhemFyZG91cy4nO1xuICAgICAgY2FzZSAnaWNlJzpcbiAgICAgICAgcmV0dXJuICdXaW50ZXIgSWNlIEZsb2VzIGZpbGwgdGhlIGNoYW5uZWwhIEZlcnJpZXMgY3Jhd2wgdGhyb3VnaCB0aGUgaWNlLic7XG4gICAgICBkZWZhdWx0OlxuICAgICAgICByZXR1cm4gJ0NsZWFyIFNlYXMuJztcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0U2NvcmUoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gTWF0aC5yb3VuZChcbiAgICAgIHRoaXMuYXJjaGl2ZSAqIDEwICtcbiAgICAgICAgdGhpcy5mZXJyaWVzQ29tcGxldGVkICogMjUgK1xuICAgICAgICAodGhpcy5tZXRhbFR5cGVVbmxvY2tlZCA/IDE1MCA6IDApICtcbiAgICAgICAgTWF0aC5tYXgoMCwgMTAwIC0gdGhpcy51bnJlc3QpXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBTaW1TbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgZWxhcHNlZFNlY29uZHM6IHRoaXMuZWxhcHNlZFNlY29uZHMsXG4gICAgICBkYXk6IHRoaXMuZGF5LFxuICAgICAgc2Vhc29uOiB0aGlzLnNlYXNvbixcbiAgICAgIHdlYXRoZXI6IHRoaXMud2VhdGhlcixcbiAgICAgIHVwY29taW5nV2VhdGhlcjogdGhpcy51cGNvbWluZ1dlYXRoZXIsXG4gICAgICB3ZWF0aGVyV2FybmluZ1RpbWVyOiB0aGlzLndlYXRoZXJXYXJuaW5nVGltZXIsXG4gICAgICB3ZWF0aGVyRHVyYXRpb25MZWZ0OiB0aGlzLndlYXRoZXJEdXJhdGlvbkxlZnQsXG4gICAgICBmb29kOiB0aGlzLmZvb2QsXG4gICAgICBzaWx2ZXI6IHRoaXMuc2lsdmVyLFxuICAgICAgc3VwcGxpZXM6IHRoaXMuc3VwcGxpZXMsXG4gICAgICBhcmNoaXZlOiB0aGlzLmFyY2hpdmUsXG4gICAgICB1bnJlc3Q6IHRoaXMudW5yZXN0LFxuICAgICAgc2FsdENoYXJnZTogdGhpcy5zYWx0Q2hhcmdlLFxuICAgICAgc2FsdExldmVsOiB0aGlzLnNhbHRMZXZlbCxcbiAgICAgIGdyYW5hcnlSZWluZm9yY2VkOiB0aGlzLmdyYW5hcnlSZWluZm9yY2VkLFxuICAgICAgbWV0YWxUeXBlVW5sb2NrZWQ6IHRoaXMubWV0YWxUeXBlVW5sb2NrZWQsXG4gICAgICBkZWNyZWVUaW1lcjogdGhpcy5kZWNyZWVUaW1lcixcbiAgICAgIGFwcGVhbENvb2xkb3duOiB0aGlzLmFwcGVhbENvb2xkb3duLFxuICAgICAgcmVsaWVmQ29vbGRvd246IHRoaXMucmVsaWVmQ29vbGRvd24sXG4gICAgICBzdGFydmF0aW9uVGltZXI6IHRoaXMuc3RhcnZhdGlvblRpbWVyLFxuICAgICAgZmVycmllczogdGhpcy5mZXJyaWVzLm1hcCgoZikgPT4gKHsgLi4uZiB9KSksXG4gICAgICBmZXJyaWVzQ29tcGxldGVkOiB0aGlzLmZlcnJpZXNDb21wbGV0ZWQsXG4gICAgICBmZXJyaWVzTG9zdDogdGhpcy5mZXJyaWVzTG9zdCxcbiAgICAgIHNlbGVjdGVkTm9kZTogdGhpcy5zZWxlY3RlZE5vZGUsXG4gICAgICB0dXRvcmlhbEFjdGl2ZTogdGhpcy50dXRvcmlhbEFjdGl2ZSxcbiAgICAgIHR1dG9yaWFsU3RlcDogdGhpcy50dXRvcmlhbFN0ZXAsXG4gICAgICBhY3RpdmVDb25jZXB0OiB0aGlzLmFjdGl2ZUNvbmNlcHQsXG4gICAgICBlbmRSZWFzb246IHRoaXMuZW5kUmVhc29uLFxuICAgICAgc2NvcmU6IHRoaXMuZ2V0U2NvcmUoKVxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDT05DRVBUUywgR0xPU1NBUllfRU5UUklFUywgTk9ERV9NRVRBREFUQSwgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuLi9kYXRhL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBHYW1lU2ltLCBUb2FzdEV2ZW50IH0gZnJvbSAnLi4vc2ltL0dhbWVTaW0nO1xuaW1wb3J0IHsgTm9kZUlkLCBTaW1TbmFwc2hvdCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblN0YXJ0R2FtZTogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgQWN0aW9uRGVmIHtcbiAgdGl0bGU6IHN0cmluZztcbiAgc3ViOiBzdHJpbmc7XG4gIHZhcmlhbnQ/OiAncHJpbWFyeScgfCAnd2Fybic7XG4gIGRpc2FibGVkOiBib29sZWFuO1xuICBvbkNsaWNrOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBHYW1lU2ltO1xuICBwcml2YXRlIGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzO1xuICBwcml2YXRlIHRvYXN0VGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdEFjdGlvblNpZ25hdHVyZSA9ICcnO1xuICBwcml2YXRlIGxhc3RTZWxlY3RlZE5vZGU6IE5vZGVJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGdsb3NzYXJ5T3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIHBhdXNlZEJlZm9yZUdsb3NzYXJ5ID0gZmFsc2U7XG5cbiAgLy8gRE9NIGVsZW1lbnRzXG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gIHByaXZhdGUgaHVkQm90dG9tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib3R0b20nKSE7XG4gIHByaXZhdGUgdGl0bGVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBjb25jZXB0TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBnbG9zc2FyeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW1vZGFsJykhO1xuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBhbGVydEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGVydC1iYW5uZXInKSE7XG5cbiAgcHJpdmF0ZSBzdGF0Rm9vZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWZvb2QnKSE7XG4gIHByaXZhdGUgc3RhdFVucmVzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXVucmVzdCcpITtcbiAgcHJpdmF0ZSB2YWxGb29kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1mb29kJykhO1xuICBwcml2YXRlIGJhckZvb2QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWZvb2QnKSE7XG4gIHByaXZhdGUgdmFsU2lsdmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zaWx2ZXInKSE7XG4gIHByaXZhdGUgdmFsVW5yZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC11bnJlc3QnKSE7XG4gIHByaXZhdGUgYmFyVW5yZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci11bnJlc3QnKSE7XG4gIHByaXZhdGUgdmFsQXJjaGl2ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtYXJjaGl2ZScpITtcbiAgcHJpdmF0ZSBiYXJBcmNoaXZlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1hcmNoaXZlJykhO1xuXG4gIHByaXZhdGUgd2VhdGhlclBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2VhdGhlci1waWxsJykhO1xuICBwcml2YXRlIHZhbFNlYXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtc2Vhc29uJykhO1xuICBwcml2YXRlIHZhbFdlYXRoZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXdlYXRoZXInKSE7XG5cbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5HbG9zc2FyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0dXRvcmlhbENhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtY2FyZCcpITtcbiAgcHJpdmF0ZSB0dXRTdGVwTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXN0ZXAtbGFiZWwnKSE7XG4gIHByaXZhdGUgdHV0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXRpdGxlJykhO1xuICBwcml2YXRlIHR1dEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWJvZHknKSE7XG4gIHByaXZhdGUgdHV0SGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXQtaGludCcpITtcbiAgcHJpdmF0ZSBidG5UdXROZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtbmV4dCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blR1dFNraXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXR1dC1za2lwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBub2RlUGFuZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbm9kZS1wYW5lbCcpITtcbiAgcHJpdmF0ZSBub2RlVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbm9kZS10aXRsZScpITtcbiAgcHJpdmF0ZSBub2RlRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdub2RlLWRlc2MnKSE7XG4gIHByaXZhdGUgbm9kZVN0YXR1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdub2RlLXN0YXR1cycpITtcbiAgcHJpdmF0ZSBub2RlQWN0aW9ucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdub2RlLWFjdGlvbnMnKSE7XG4gIHByaXZhdGUgYnRuTm9kZUNsb3NlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1ub2RlLWNsb3NlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBjb25jZXB0QmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1iYWRnZScpITtcbiAgcHJpdmF0ZSBjb25jZXB0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC10aXRsZScpITtcbiAgcHJpdmF0ZSBjb25jZXB0Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LWJvZHknKSE7XG4gIHByaXZhdGUgY29uY2VwdFJlYWx3b3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXJlYWx3b3JsZCcpITtcbiAgcHJpdmF0ZSBidG5Db25jZXB0T2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbmNlcHQtb2snKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGdsb3NzYXJ5TGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1saXN0JykhO1xuICBwcml2YXRlIGJ0bkdsb3NzYXJ5Q2xvc2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdsb3NzYXJ5LWNsb3NlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuR2xvc3NhcnlEb25lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeS1kb25lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBlbmRCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtYmFkZ2UnKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWJvZHknKSE7XG4gIHByaXZhdGUgZW5kU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXRzJykhO1xuICBwcml2YXRlIGJ0blBsYXlBZ2FpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGxheS1hZ2FpbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blN0YXJ0R2FtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogR2FtZVNpbSwgY2FsbGJhY2tzOiBIdWRDYWxsYmFja3MpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcblxuICAgIHRoaXMucG9wdWxhdGVHbG9zc2FyeSgpO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuXG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIChzbmFwOiBTaW1TbmFwc2hvdCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChldjogVG9hc3RFdmVudCkgPT4gdGhpcy5zaG93VG9hc3QoZXYudGV4dCwgISFldi5kYW5nZXIpKTtcblxuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3B1bGF0ZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgaXRlbSBvZiBHTE9TU0FSWV9FTlRSSUVTKSB7XG4gICAgICBjb25zdCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGRpdi5jbGFzc05hbWUgPSAnZ2xvc3NhcnktaXRlbSc7XG4gICAgICBkaXYuaW5uZXJIVE1MID0gYDxkaXYgY2xhc3M9XCJnbG9zc2FyeS10ZXJtXCI+JHtpdGVtLnRlcm19PC9kaXY+PGRpdiBjbGFzcz1cImdsb3NzYXJ5LWRlZlwiPiR7aXRlbS5kZWZpbml0aW9ufTwvZGl2PmA7XG4gICAgICB0aGlzLmdsb3NzYXJ5TGlzdC5hcHBlbmRDaGlsZChkaXYpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0R2FtZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uU3RhcnRHYW1lKCkpO1xuICAgIHRoaXMuYnRuUGxheUFnYWluLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25TdGFydEdhbWUoKSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0udG9nZ2xlUGF1c2UoKSk7XG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdsb3NzYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5vcGVuR2xvc3NhcnkoKSk7XG4gICAgdGhpcy5idG5HbG9zc2FyeUNsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZUdsb3NzYXJ5KCkpO1xuICAgIHRoaXMuYnRuR2xvc3NhcnlEb25lLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZUdsb3NzYXJ5KCkpO1xuXG4gICAgdGhpcy5idG5UdXROZXh0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uYWR2YW5jZVR1dG9yaWFsKCkpO1xuICAgIHRoaXMuYnRuVHV0U2tpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNraXBUdXRvcmlhbCgpKTtcbiAgICB0aGlzLmJ0bk5vZGVDbG9zZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNlbGVjdE5vZGUobnVsbCkpO1xuICAgIHRoaXMuYnRuQ29uY2VwdE9rLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uZGlzbWlzc0NvbmNlcHQoKSk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5HbG9zc2FyeSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5nbG9zc2FyeU9wZW4pIHJldHVybjtcbiAgICB0aGlzLmdsb3NzYXJ5T3BlbiA9IHRydWU7XG4gICAgdGhpcy5wYXVzZWRCZWZvcmVHbG9zc2FyeSA9IHRoaXMuc2ltLnBhdXNlZDtcbiAgICB0aGlzLnNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5nbG9zc2FyeU9wZW4pIHJldHVybjtcbiAgICB0aGlzLmdsb3NzYXJ5T3BlbiA9IGZhbHNlO1xuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICBpZiAoIXRoaXMucGF1c2VkQmVmb3JlR2xvc3NhcnkpIHtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QodGV4dDogc3RyaW5nLCBkYW5nZXI6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmFsZXJ0QmFubmVyLnRleHRDb250ZW50ID0gdGV4dDtcbiAgICB0aGlzLmFsZXJ0QmFubmVyLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIGRhbmdlcik7XG4gICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVvdXQpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZW91dCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuYWxlcnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSwgNDQwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgaXNUaXRsZSA9IHNuYXAuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIGNvbnN0IGlzRW5kID0gc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JyB8fCBzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgIHRoaXMudGl0bGVNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNFbmQpO1xuXG4gICAgLy8gVG9wIEhVRCBzdGF0c1xuICAgIGNvbnN0IGZvb2RQY3QgPSBNYXRoLnJvdW5kKHNuYXAuZm9vZCk7XG4gICAgY29uc3QgdW5yZXN0UGN0ID0gTWF0aC5yb3VuZChzbmFwLnVucmVzdCk7XG4gICAgY29uc3QgYXJjaGl2ZVBjdCA9IE1hdGguZmxvb3Ioc25hcC5hcmNoaXZlKTtcbiAgICBjb25zdCBzaWx2ZXJBbXQgPSBNYXRoLmZsb29yKHNuYXAuc2lsdmVyKTtcblxuICAgIHRoaXMudmFsRm9vZC50ZXh0Q29udGVudCA9IGAke2Zvb2RQY3R9JWA7XG4gICAgdGhpcy5iYXJGb29kLnN0eWxlLndpZHRoID0gYCR7Zm9vZFBjdH0lYDtcbiAgICB0aGlzLmJhckZvb2Quc3R5bGUuYmFja2dyb3VuZENvbG9yID0gZm9vZFBjdCA8IDMwID8gJyNCNTRBMzUnIDogZm9vZFBjdCA8IDU1ID8gJyNCODg2MzUnIDogJyM0QTZCNTcnO1xuICAgIHRoaXMuc3RhdEZvb2QuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgZm9vZFBjdCA8IDMwKTtcblxuICAgIHRoaXMudmFsU2lsdmVyLnRleHRDb250ZW50ID0gYCR7c2lsdmVyQW10fWA7XG5cbiAgICB0aGlzLnZhbFVucmVzdC50ZXh0Q29udGVudCA9IGAke3VucmVzdFBjdH0lYDtcbiAgICB0aGlzLmJhclVucmVzdC5zdHlsZS53aWR0aCA9IGAke3VucmVzdFBjdH0lYDtcbiAgICB0aGlzLmJhclVucmVzdC5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPSB1bnJlc3RQY3QgPj0gNjUgPyAnI0I1NEEzNScgOiB1bnJlc3RQY3QgPj0gMzUgPyAnI0I4ODYzNScgOiAnIzdBOUU4Nyc7XG4gICAgdGhpcy5zdGF0VW5yZXN0LmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIHVucmVzdFBjdCA+PSA2NSk7XG5cbiAgICB0aGlzLnZhbEFyY2hpdmUudGV4dENvbnRlbnQgPSBgJHthcmNoaXZlUGN0fSVgO1xuICAgIHRoaXMuYmFyQXJjaGl2ZS5zdHlsZS53aWR0aCA9IGAke2FyY2hpdmVQY3R9JWA7XG5cbiAgICAvLyBXZWF0aGVyICYgU2Vhc29uIHBpbGxcbiAgICB0aGlzLnZhbFNlYXNvbi50ZXh0Q29udGVudCA9IGBEYXkgJHtzbmFwLmRheX0gXHUwMEI3ICR7c25hcC5zZWFzb259YDtcbiAgICBpZiAoc25hcC53ZWF0aGVyV2FybmluZ1RpbWVyID4gMCAmJiBzbmFwLnVwY29taW5nV2VhdGhlcikge1xuICAgICAgdGhpcy52YWxXZWF0aGVyLnRleHRDb250ZW50ID0gYFx1MjZBMCAke3RoaXMuc2ltLmdldFdlYXRoZXJMYWJlbChzbmFwLnVwY29taW5nV2VhdGhlcil9ICgke01hdGguY2VpbChzbmFwLndlYXRoZXJXYXJuaW5nVGltZXIpfXMpYDtcbiAgICAgIHRoaXMud2VhdGhlclBpbGwuY2xhc3NOYW1lID0gJ3dlYXRoZXItcGlsbCB3YXJuaW5nJztcbiAgICB9IGVsc2UgaWYgKHNuYXAud2VhdGhlciAhPT0gJ2NsZWFyJykge1xuICAgICAgdGhpcy52YWxXZWF0aGVyLnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0uZ2V0V2VhdGhlckxhYmVsKHNuYXAud2VhdGhlcil9ICgke01hdGguY2VpbChzbmFwLndlYXRoZXJEdXJhdGlvbkxlZnQpfXMpYDtcbiAgICAgIHRoaXMud2VhdGhlclBpbGwuY2xhc3NOYW1lID0gJ3dlYXRoZXItcGlsbCBoYXphcmQnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnZhbFdlYXRoZXIudGV4dENvbnRlbnQgPSAnQ2xlYXIgU2Vhcyc7XG4gICAgICB0aGlzLndlYXRoZXJQaWxsLmNsYXNzTmFtZSA9ICd3ZWF0aGVyLXBpbGwnO1xuICAgIH1cblxuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzbmFwLnBhdXNlZCA/ICdSZXN1bWUnIDogJ1BhdXNlJztcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAucGF1c2VkKTtcblxuICAgIC8vIFR1dG9yaWFsIENhcmRcbiAgICBpZiAoaXNQbGF5aW5nICYmIHNuYXAudHV0b3JpYWxBY3RpdmUgJiYgIXNuYXAuYWN0aXZlQ29uY2VwdCkge1xuICAgICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3NuYXAudHV0b3JpYWxTdGVwXTtcbiAgICAgIHRoaXMudHV0b3JpYWxDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy50dXRTdGVwTGFiZWwudGV4dENvbnRlbnQgPSBgU3RlcCAke3NuYXAudHV0b3JpYWxTdGVwICsgMX0gb2YgJHtUVVRPUklBTF9TVEVQUy5sZW5ndGh9IFx1MDBCNyBJbnRlcmFjdGl2ZSBPbmJvYXJkaW5nYDtcbiAgICAgIHRoaXMudHV0VGl0bGUudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgICAgdGhpcy50dXRCb2R5LnRleHRDb250ZW50ID0gc3RlcC5ib2R5O1xuICAgICAgdGhpcy50dXRIaW50LnRleHRDb250ZW50ID0gc3RlcC5oaW50O1xuICAgICAgdGhpcy5idG5UdXROZXh0LnRleHRDb250ZW50ID0gc25hcC50dXRvcmlhbFN0ZXAgPT09IFRVVE9SSUFMX1NURVBTLmxlbmd0aCAtIDEgPyAnRmluaXNoJyA6ICdOZXh0JztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbENhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gQ29uY2VwdCBFeHBsYW5hdGlvbiBNb2RhbFxuICAgIGlmIChpc1BsYXlpbmcgJiYgc25hcC5hY3RpdmVDb25jZXB0KSB7XG4gICAgICBjb25zdCBlbnRyeSA9IENPTkNFUFRTW3NuYXAuYWN0aXZlQ29uY2VwdF07XG4gICAgICB0aGlzLmNvbmNlcHRCYWRnZS50ZXh0Q29udGVudCA9IGVudHJ5LmJhZGdlO1xuICAgICAgdGhpcy5jb25jZXB0VGl0bGUudGV4dENvbnRlbnQgPSBlbnRyeS50aXRsZTtcbiAgICAgIHRoaXMuY29uY2VwdEJvZHkudGV4dENvbnRlbnQgPSBlbnRyeS5ib2R5O1xuICAgICAgdGhpcy5jb25jZXB0UmVhbHdvcmxkLnRleHRDb250ZW50ID0gZW50cnkucmVhbFdvcmxkO1xuICAgICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIE5vZGUgQWN0aW9uIERyYXdlclxuICAgIGlmIChpc1BsYXlpbmcgJiYgc25hcC5zZWxlY3RlZE5vZGUgJiYgIXNuYXAuYWN0aXZlQ29uY2VwdCkge1xuICAgICAgdGhpcy5yZW5kZXJOb2RlUGFuZWwoc25hcCwgc25hcC5zZWxlY3RlZE5vZGUpO1xuICAgICAgdGhpcy5ub2RlUGFuZWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubm9kZVBhbmVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5sYXN0U2VsZWN0ZWROb2RlID0gbnVsbDtcbiAgICAgIHRoaXMubGFzdEFjdGlvblNpZ25hdHVyZSA9ICcnO1xuICAgIH1cblxuICAgIC8vIFZpY3RvcnkgLyBHYW1lIE92ZXIgTW9kYWxcbiAgICBpZiAoaXNFbmQpIHtcbiAgICAgIGNvbnN0IHdvbiA9IHNuYXAuc2NyZWVuID09PSAndmljdG9yeSc7XG4gICAgICB0aGlzLmVuZEJhZGdlLnRleHRDb250ZW50ID0gd29uID8gJ0FyY2hpdmUgUHJlc2VydmVkIFx1MDBCNyBWaWN0b3J5JyA6ICdBZG1pbmlzdHJhdGlvbiBDb2xsYXBzZWQnO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9IHdvbiA/ICdUcmlwaXRha2EgS29yZWFuYSBTYWZlZ3VhcmRlZCEnIDogJ0dhbmdod2EgQ291cnQgT3ZlcndoZWxtZWQnO1xuICAgICAgdGhpcy5lbmRCb2R5LnRleHRDb250ZW50ID0gc25hcC5lbmRSZWFzb247XG4gICAgICB0aGlzLmVuZFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPkFyY2hpdmUgUHJlc2VydmVkPC9zcGFuPjxzdHJvbmc+JHtNYXRoLmZsb29yKHNuYXAuYXJjaGl2ZSl9JTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PHNwYW4+RGF5cyBHb3Zlcm5lZDwvc3Bhbj48c3Ryb25nPkRheSAke3NuYXAuZGF5fTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PHNwYW4+RmVycmllcyBDb21wbGV0ZWQ8L3NwYW4+PHN0cm9uZz4ke3NuYXAuZmVycmllc0NvbXBsZXRlZH08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPlByaW50aW5nIFRlY2g8L3NwYW4+PHN0cm9uZz4ke3NuYXAubWV0YWxUeXBlVW5sb2NrZWQgPyAnTWV0YWwgVHlwZScgOiAnV29vZGJsb2Nrcyd9PC9zdHJvbmc+PC9kaXY+XG4gICAgICBgO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTm9kZVBhbmVsKHNuYXA6IFNpbVNuYXBzaG90LCBub2RlSWQ6IE5vZGVJZCk6IHZvaWQge1xuICAgIGNvbnN0IG1ldGEgPSBOT0RFX01FVEFEQVRBW25vZGVJZF07XG4gICAgdGhpcy5ub2RlVGl0bGUudGV4dENvbnRlbnQgPSBtZXRhLm5hbWU7XG4gICAgdGhpcy5ub2RlRGVzYy50ZXh0Q29udGVudCA9IG1ldGEuZGVzY3JpcHRpb247XG5cbiAgICBjb25zdCBhY3Rpb25zOiBBY3Rpb25EZWZbXSA9IFtdO1xuICAgIGxldCBzdGF0dXMgPSAnJztcblxuICAgIGlmIChub2RlSWQgPT09ICdkb2NrJykge1xuICAgICAgY29uc3Qgbm9ydGhSaXNrID0gTWF0aC5yb3VuZCh0aGlzLnNpbS5nZXRGZXJyeUZhaWxDaGFuY2UoJ25vcnRoJywgc25hcC53ZWF0aGVyKSAqIDEwMCk7XG4gICAgICBjb25zdCBzb3V0aFJpc2sgPSBNYXRoLnJvdW5kKHRoaXMuc2ltLmdldEZlcnJ5RmFpbENoYW5jZSgnc291dGgnLCBzbmFwLndlYXRoZXIpICogMTAwKTtcbiAgICAgIHN0YXR1cyA9IGAke3NuYXAuZmVycmllcy5sZW5ndGh9LzMgRmVycmllcyBTYWlsaW5nYDtcbiAgICAgIGFjdGlvbnMucHVzaCh7XG4gICAgICAgIHRpdGxlOiAnRGlzcGF0Y2ggTm9ydGhlcm4gU3RyYWl0IEZlcnJ5JyxcbiAgICAgICAgc3ViOiBgMTIgU2lsdmVyIFx1MjE5MiArMjIlIEZvb2QgXHUwMEI3IEZhc3QgKCR7bm9ydGhSaXNrfSUgd2VhdGhlciByaXNrKWAsXG4gICAgICAgIHZhcmlhbnQ6ICdwcmltYXJ5JyxcbiAgICAgICAgZGlzYWJsZWQ6IHNuYXAuc2lsdmVyIDwgMTIgfHwgc25hcC5mZXJyaWVzLmxlbmd0aCA+PSAzLFxuICAgICAgICBvbkNsaWNrOiAoKSA9PiB0aGlzLnNpbS5kaXNwYXRjaEZlcnJ5KCdub3J0aCcpXG4gICAgICB9KTtcbiAgICAgIGFjdGlvbnMucHVzaCh7XG4gICAgICAgIHRpdGxlOiAnRGlzcGF0Y2ggU291dGhlcm4gVGlkZSBGZXJyeScsXG4gICAgICAgIHN1YjogYDE4IFNpbHZlciBcdTIxOTIgKzM0JSBGb29kIFx1MDBCNyBMYXJnZXIgaGF1bCAoJHtzb3V0aFJpc2t9JSB3ZWF0aGVyIHJpc2spYCxcbiAgICAgICAgZGlzYWJsZWQ6IHNuYXAuc2lsdmVyIDwgMTggfHwgc25hcC5mZXJyaWVzLmxlbmd0aCA+PSAzLFxuICAgICAgICBvbkNsaWNrOiAoKSA9PiB0aGlzLnNpbS5kaXNwYXRjaEZlcnJ5KCdzb3V0aCcpXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKG5vZGVJZCA9PT0gJ3NhbHRwYW4nKSB7XG4gICAgICBjb25zdCByZWFkeVBjdCA9IE1hdGguZmxvb3Ioc25hcC5zYWx0Q2hhcmdlKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBNYXRoLnJvdW5kKChzbmFwLnNhbHRMZXZlbCA9PT0gMSA/IDIwIDogMzApICogKHNuYXAuc2FsdENoYXJnZSAvIDEwMCkpO1xuICAgICAgc3RhdHVzID0gYFNhbHQgQ3J1c3Q6ICR7cmVhZHlQY3R9JWA7XG4gICAgICBhY3Rpb25zLnB1c2goe1xuICAgICAgICB0aXRsZTogYEhhcnZlc3QgU2FsdCAoKyR7Z2Fpbn0gU2lsdmVyKWAsXG4gICAgICAgIHN1YjogcmVhZHlQY3QgPj0gNDAgPyAnQ29sbGVjdCBldmFwb3JhdGVkIGNvYXN0YWwgc2FsdCBub3cnIDogJ1dhaXQgZm9yIGJyaW5lIHRvIHJlYWNoIDQwJScsXG4gICAgICAgIHZhcmlhbnQ6ICdwcmltYXJ5JyxcbiAgICAgICAgZGlzYWJsZWQ6IHJlYWR5UGN0IDwgNDAsXG4gICAgICAgIG9uQ2xpY2s6ICgpID0+IHRoaXMuc2ltLmhhcnZlc3RTYWx0KClcbiAgICAgIH0pO1xuICAgICAgaWYgKHNuYXAuc2FsdExldmVsIDwgMikge1xuICAgICAgICBhY3Rpb25zLnB1c2goe1xuICAgICAgICAgIHRpdGxlOiAnRXhwYW5kIFNhbHQgUGFucycsXG4gICAgICAgICAgc3ViOiAnMzUgU2lsdmVyIFx1MjE5MiBQZXJtYW5lbnRseSBib29zdCBwYXNzaXZlICYgaGFydmVzdCBTaWx2ZXInLFxuICAgICAgICAgIGRpc2FibGVkOiBzbmFwLnNpbHZlciA8IDM1LFxuICAgICAgICAgIG9uQ2xpY2s6ICgpID0+IHRoaXMuc2ltLnVwZ3JhZGVTYWx0UGFucygpXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobm9kZUlkID09PSAnd29ya3Nob3AnKSB7XG4gICAgICBjb25zdCBzdXBQY3QgPSBNYXRoLnJvdW5kKHNuYXAuc3VwcGxpZXMpO1xuICAgICAgc3RhdHVzID0gc3VwUGN0IDw9IDAgPyAnSEFMVEVEIFx1MDBCNyAwJSBTdXBwbGllcycgOiBgU3VwcGxpZXM6ICR7c3VwUGN0fSUgXHUwMEI3ICR7c25hcC5tZXRhbFR5cGVVbmxvY2tlZCA/ICdNZXRhbCBUeXBlJyA6ICdXb29kYmxvY2tzJ31gO1xuICAgICAgYWN0aW9ucy5wdXNoKHtcbiAgICAgICAgdGl0bGU6ICdSZXN0b2NrIEluayAmIFBhcGVyIFN1cHBsaWVzJyxcbiAgICAgICAgc3ViOiAnMTggU2lsdmVyIFx1MjE5MiArNDglIFN1cHBsaWVzIChrZWVwcyBhcmNoaXZlIGNhcnZpbmcgYWN0aXZlKScsXG4gICAgICAgIHZhcmlhbnQ6ICdwcmltYXJ5JyxcbiAgICAgICAgZGlzYWJsZWQ6IHNuYXAuc2lsdmVyIDwgMTggfHwgc3VwUGN0ID49IDk4LFxuICAgICAgICBvbkNsaWNrOiAoKSA9PiB0aGlzLnNpbS5yZXN0b2NrV29ya3Nob3AoKVxuICAgICAgfSk7XG4gICAgICBpZiAoIXNuYXAubWV0YWxUeXBlVW5sb2NrZWQpIHtcbiAgICAgICAgY29uc3QgdW5sb2NrZWRSZXEgPSBzbmFwLmFyY2hpdmUgPj0gMjU7XG4gICAgICAgIGFjdGlvbnMucHVzaCh7XG4gICAgICAgICAgdGl0bGU6ICdDYXN0IE1vdmFibGUgTWV0YWwgVHlwZScsXG4gICAgICAgICAgc3ViOiB1bmxvY2tlZFJlcVxuICAgICAgICAgICAgPyAnNDUgU2lsdmVyIFx1MjE5MiAyXHUwMEQ3IEFyY2hpdmUgU3BlZWQgJiBsb3dlciBzdXBwbHkgYnVybiEnXG4gICAgICAgICAgICA6ICdSZXF1aXJlcyAyNSUgQXJjaGl2ZSBQcmVzZXJ2YXRpb24gJiA0NSBTaWx2ZXInLFxuICAgICAgICAgIHZhcmlhbnQ6ICd3YXJuJyxcbiAgICAgICAgICBkaXNhYmxlZDogIXVubG9ja2VkUmVxIHx8IHNuYXAuc2lsdmVyIDwgNDUsXG4gICAgICAgICAgb25DbGljazogKCkgPT4gdGhpcy5zaW0udXBncmFkZU1ldGFsVHlwZSgpXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobm9kZUlkID09PSAnZ3JhbmFyeScpIHtcbiAgICAgIHN0YXR1cyA9IGBGb29kOiAke01hdGgucm91bmQoc25hcC5mb29kKX0lIFx1MDBCNyAke3NuYXAuZ3JhbmFyeVJlaW5mb3JjZWQgPyAnUmVpbmZvcmNlZCcgOiAnU3RhbmRhcmQnfWA7XG4gICAgICBhY3Rpb25zLnB1c2goe1xuICAgICAgICB0aXRsZTogJ0Rpc3RyaWJ1dGUgRW1lcmdlbmN5IFJlbGllZicsXG4gICAgICAgIHN1YjpcbiAgICAgICAgICBzbmFwLnJlbGllZkNvb2xkb3duID4gMFxuICAgICAgICAgICAgPyBgQ29vbGRvd246ICR7TWF0aC5jZWlsKHNuYXAucmVsaWVmQ29vbGRvd24pfXNgXG4gICAgICAgICAgICA6ICcxNiBTaWx2ZXIsIDYlIEZvb2QgXHUyMTkyIC0yNCUgUHVibGljIFVucmVzdCcsXG4gICAgICAgIHZhcmlhbnQ6ICdwcmltYXJ5JyxcbiAgICAgICAgZGlzYWJsZWQ6IHNuYXAucmVsaWVmQ29vbGRvd24gPiAwIHx8IHNuYXAuc2lsdmVyIDwgMTYgfHwgc25hcC5mb29kIDwgMTAsXG4gICAgICAgIG9uQ2xpY2s6ICgpID0+IHRoaXMuc2ltLmRpc3RyaWJ1dGVSZWxpZWYoKVxuICAgICAgfSk7XG4gICAgICBpZiAoIXNuYXAuZ3JhbmFyeVJlaW5mb3JjZWQpIHtcbiAgICAgICAgYWN0aW9ucy5wdXNoKHtcbiAgICAgICAgICB0aXRsZTogJ1JlaW5mb3JjZSBSb3lhbCBHcmFuYXJ5JyxcbiAgICAgICAgICBzdWI6ICczMCBTaWx2ZXIgXHUyMTkyIEN1dHMgc3BvaWxhZ2UgJiByYWlkIGZvb2QgbG9zcyBpbiBoYWxmJyxcbiAgICAgICAgICBkaXNhYmxlZDogc25hcC5zaWx2ZXIgPCAzMCxcbiAgICAgICAgICBvbkNsaWNrOiAoKSA9PiB0aGlzLnNpbS5yZWluZm9yY2VHcmFuYXJ5KClcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChub2RlSWQgPT09ICdjb3VydCcpIHtcbiAgICAgIHN0YXR1cyA9IGBVbnJlc3Q6ICR7TWF0aC5yb3VuZChzbmFwLnVucmVzdCl9JWA7XG4gICAgICBhY3Rpb25zLnB1c2goe1xuICAgICAgICB0aXRsZTogJ1NlbmQgTWFpbmxhbmQgQ291cnQgQXBwZWFsJyxcbiAgICAgICAgc3ViOlxuICAgICAgICAgIHNuYXAuYXBwZWFsQ29vbGRvd24gPiAwXG4gICAgICAgICAgICA/IGBDb29sZG93bjogJHtNYXRoLmNlaWwoc25hcC5hcHBlYWxDb29sZG93bil9c2BcbiAgICAgICAgICAgIDogJzIyIFNpbHZlciBcdTIxOTIgLTE4JSBVbnJlc3QgKyBFbWVyZ2VuY3kgUm95YWwgR3JhaW4gQ29udm95JyxcbiAgICAgICAgdmFyaWFudDogJ3ByaW1hcnknLFxuICAgICAgICBkaXNhYmxlZDogc25hcC5hcHBlYWxDb29sZG93biA+IDAgfHwgc25hcC5zaWx2ZXIgPCAyMixcbiAgICAgICAgb25DbGljazogKCkgPT4gdGhpcy5zaW0uc2VuZENvdXJ0QXBwZWFsKClcbiAgICAgIH0pO1xuICAgICAgYWN0aW9ucy5wdXNoKHtcbiAgICAgICAgdGl0bGU6ICdJc3N1ZSBTY2hvbGFybHkgRGVjcmVlJyxcbiAgICAgICAgc3ViOlxuICAgICAgICAgIHNuYXAuZGVjcmVlVGltZXIgPiAwXG4gICAgICAgICAgICA/IGBBY3RpdmU6ICR7TWF0aC5jZWlsKHNuYXAuZGVjcmVlVGltZXIpfXMgcmVtYWluaW5nYFxuICAgICAgICAgICAgOiAnMTYgU2lsdmVyIFx1MjE5MiArNDUlIEFyY2hpdmUgU3BlZWQgZm9yIDE2cycsXG4gICAgICAgIGRpc2FibGVkOiBzbmFwLmRlY3JlZVRpbWVyID4gMCB8fCBzbmFwLnNpbHZlciA8IDE2LFxuICAgICAgICBvbkNsaWNrOiAoKSA9PiB0aGlzLnNpbS5pc3N1ZURlY3JlZSgpXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKG5vZGVJZCA9PT0gJ21haW5sYW5kJykge1xuICAgICAgc3RhdHVzID0gYFN0cmFpdDogJHt0aGlzLnNpbS5nZXRXZWF0aGVyTGFiZWwoc25hcC53ZWF0aGVyKX1gO1xuICAgICAgYWN0aW9ucy5wdXNoKHtcbiAgICAgICAgdGl0bGU6ICdPcGVuIEZlcnJ5IERvY2sgRGlzcGF0Y2gnLFxuICAgICAgICBzdWI6ICdKdW1wIHRvIEdhbmdod2EgRmVycnkgRG9jayB0byBsYXVuY2ggYSBncmFpbiBmZXJyeScsXG4gICAgICAgIHZhcmlhbnQ6ICdwcmltYXJ5JyxcbiAgICAgICAgZGlzYWJsZWQ6IGZhbHNlLFxuICAgICAgICBvbkNsaWNrOiAoKSA9PiB0aGlzLnNpbS5zZWxlY3ROb2RlKCdkb2NrJylcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMubm9kZVN0YXR1cy50ZXh0Q29udGVudCA9IHN0YXR1cztcblxuICAgIC8vIEF2b2lkIHJlYnVpbGRpbmcgRE9NIGJ1dHRvbnMgZXZlcnkgZnJhbWUgdW5sZXNzIG5vZGUgb3IgYnV0dG9uIHN0YXRlcyBjaGFuZ2VkXG4gICAgY29uc3Qgc2lnID1cbiAgICAgIG5vZGVJZCArXG4gICAgICAnfCcgK1xuICAgICAgYWN0aW9ucy5tYXAoKGEpID0+IGAke2EudGl0bGV9OiR7YS5zdWJ9OiR7YS5kaXNhYmxlZH1gKS5qb2luKCd8Jyk7XG4gICAgaWYgKHNpZyAhPT0gdGhpcy5sYXN0QWN0aW9uU2lnbmF0dXJlIHx8IHRoaXMubGFzdFNlbGVjdGVkTm9kZSAhPT0gbm9kZUlkKSB7XG4gICAgICB0aGlzLmxhc3RBY3Rpb25TaWduYXR1cmUgPSBzaWc7XG4gICAgICB0aGlzLmxhc3RTZWxlY3RlZE5vZGUgPSBub2RlSWQ7XG4gICAgICB0aGlzLm5vZGVBY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuICAgICAgZm9yIChjb25zdCBhY3Qgb2YgYWN0aW9ucykge1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9IGBhY3Rpb24tYnRuICR7YWN0LnZhcmlhbnQgPz8gJyd9YC50cmltKCk7XG4gICAgICAgIGJ0bi5kaXNhYmxlZCA9IGFjdC5kaXNhYmxlZDtcbiAgICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImFjdGlvbi1idG4tdGl0bGVcIj4ke2FjdC50aXRsZX08L3NwYW4+PHNwYW4gY2xhc3M9XCJhY3Rpb24tYnRuLXN1YlwiPiR7YWN0LnN1Yn08L3NwYW4+YDtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgYWN0Lm9uQ2xpY2spO1xuICAgICAgICB0aGlzLm5vZGVBY3Rpb25zLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztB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bkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLEdBQUcsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksVUFBVSxJQUFJO0FBQUEsTUFDcEI7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFVBQVUsS0FBSztBQUFBLE1BQ3JCO0FBQUEsTUFDQSxZQUFZO0FBQ1YsWUFBSSxhQUFhLEtBQUs7QUFBQSxNQUN4QjtBQUFBLE1BQ0EsV0FBVyxNQUFxQjtBQUM5QixZQUFJLFdBQVcsSUFBSTtBQUFBLE1BQ3JCO0FBQUEsTUFDQSxjQUFjLFFBQXNCLFNBQVM7QUFDM0MsZUFBTyxJQUFJLGNBQWMsS0FBSztBQUFBLE1BQ2hDO0FBQUEsTUFDQSxlQUFlO0FBQ2IsWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxNQUNBLGlCQUFpQjtBQUNmLFlBQUksZUFBZTtBQUFBLE1BQ3JCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJzaGlwIiwgInRhZyIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
