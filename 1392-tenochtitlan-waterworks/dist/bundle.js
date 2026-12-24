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

  // ../tmp/pf-build-phaser-shim-d3RsZM/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-d3RsZM/phaser-global-shim.cjs"(exports, module) {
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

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
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.65,
        muteStorageKey: "tenochtitlan_waterworks_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_texcoco.mp3",
        place: "assets/audio/sfx_place.wav",
        water: "assets/audio/sfx_water.wav",
        canoe: "assets/audio/sfx_canoe.wav",
        flood: "assets/audio/sfx_flood.wav",
        season: "assets/audio/sfx_season.wav",
        ui: "assets/audio/sfx_ui.wav",
        demolish: "assets/audio/sfx_demolish.wav",
        victory: "assets/audio/sfx_victory.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(name, volume = 0.65) {
      this.audio.unlock();
      this.audio.playSfx(name, { volume, jitter: 0.05 });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      if (!muted && this.bgmStarted) {
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 250 });
      }
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/education.ts
  var TOOL_COSTS = {
    chinampa: 15,
    canal: 8,
    aqueduct: 18,
    dike: 16,
    causeway: 14,
    clear: 0
  };
  var TOOL_LABELS = {
    chinampa: "Chinampa Garden",
    canal: "Canoe Canal",
    aqueduct: "Freshwater Aqueduct",
    dike: "Saltwater Dike",
    causeway: "Removable Causeway",
    clear: "Clear Tile"
  };
  var CONCEPTS = {
    chinampa: {
      id: "chinampa",
      title: "Chinampa (Floating Garden)",
      category: "Sustainable Agriculture",
      plainLanguage: "A chinampa is a man-made garden island built in shallow lake water. Builders weave sturdy reed fences, layer fertile lake mud inside, and plant slender Ahuejote willow trees along the edges so their roots lock the soil firmly in place.",
      realWorldConnection: "Modern engineers compare chinampas to hydroponics and agroforestry: plant roots drink water continuously from below while trees prevent erosion and shelter crops.",
      gameRule: "Build on shallow lake tiles. Base yield is 8 Food, plus +4 Food when beside a connected Canoe Canal and +2 for each extra adjacent canal. Watch out: eastern saltwater drops yield to 0!"
    },
    canal: {
      id: "canal",
      title: "Canoe Canal Network",
      category: "Waterways & Logistics",
      plainLanguage: "Canals are clear turquoise water channels dug between garden islands. They circulate fresh water around crop roots and act like liquid streets for wooden dugout canoes.",
      realWorldConnection: "Today, irrigation canals feed farmland worldwide and urban waterway networks move heavy cargo using far less energy than trucks on highways.",
      gameRule: "Connect Canoe Canals from the Central Island Plaza to your Chinampas. Connected Chinampas get a big harvest bonus and launch trading canoes that deliver food to the city!"
    },
    aqueduct: {
      id: "aqueduct",
      title: "Highland Freshwater Aqueduct",
      category: "Municipal Water Supply",
      plainLanguage: "Because Lake Texcoco was shallow and partly salty, planners built raised limestone water channels from clean mountain springs on the western shore straight into the island city.",
      realWorldConnection: "Modern cities still rely on gravity-fed aqueducts and water mains to bring clean drinking water from distant reservoirs and aquifers into homes.",
      gameRule: "Build a chain of Aqueduct tiles starting from the sparkling western Highland Springs (left edge) to the Central Island Plaza. Boosts Freshwater Supply past 75% and refreshes nearby tiles!"
    },
    dike: {
      id: "dike",
      title: "Great Saltwater Dike",
      category: "Flood & Salinity Control",
      plainLanguage: "Lake Texcoco had freshwater springs in the west and salty brackish water in the east. Planners engineered a massive stone-and-earth barrier with wooden sluice gates across the lake to separate the two waters.",
      realWorldConnection: "This works just like modern levees, storm-surge barriers, and sea walls (such as the Netherlands Delta Works) that protect coastal cities from salty ocean tides and hurricane floods.",
      gameRule: "Place Saltwater Dikes along the golden eastern boundary line (column 10). Sealing this wall blocks saltwater from ruining your crops and shields the city during Rainy Season Flood Surges!"
    },
    causeway: {
      id: "causeway",
      title: "Removable Causeway & Drawbridge",
      category: "Resilient Transportation",
      plainLanguage: "A causeway is a raised stone road across shallow water connecting an island to the mainland. Engineers built removable wooden timber bridges into the road so canoes could glide underneath and floodwaters could escape.",
      realWorldConnection: "Modern civil engineers build bascule drawbridges and elevated flood-resilient causeways so roads do not act like accidental dams during heavy storms.",
      gameRule: "Link the western Mainland Shore (left edge) to the Central Island Plaza. Grants +25 Jade per season from mainland trade, lets canoes pass through, and adds +15% Flood Guard drainage!"
    },
    flood_surge: {
      id: "flood_surge",
      title: "Rainy Season & Flood Surge",
      category: "Hydrology & Basin Flooding",
      plainLanguage: "Lake Texcoco sits inside a closed mountain valley with no outlet to the ocean. During heavy summer rains, runoff pours down the mountains and pushes salty eastern waves toward the island.",
      realWorldConnection: "Hydrologists study closed-basin lakes and urban floodplains today to design stormwater channels, retention basins, and levees that absorb seasonal storm surges.",
      gameRule: "Every 3rd season brings a Rainy Season Flood Surge! Keep Flood Guard at 70%+ using Saltwater Dikes and Removable Causeways so the surge is safely deflected."
    },
    salinization: {
      id: "salinization",
      title: "Soil Salinization",
      category: "Soil Science",
      plainLanguage: "When salty brackish water soaks into garden soil, dissolved salt crystals pull moisture away from plant roots. Even with plenty of water around, crops cannot drink and wither away.",
      realWorldConnection: "Farmers in dry and coastal regions today use freshwater flushing, drainage canals, and salt barriers to prevent soil salinization from ruining farmland.",
      gameRule: "Any Chinampa touched by eastern brackish water shows a SALT warning and produces 0 Food. Seal the eastern boundary with Saltwater Dikes or buffer it with Aqueduct freshwater!"
    }
  };
  var TUTORIAL_STEPS = [
    {
      id: 0,
      title: "Welcome, Chief Hydraulic Planner!",
      body: "Tenochtitlan sits on an island in Lake Texcoco. Your mission: feed 220 citizens, pipe clean spring water from the west, and protect the city from eastern saltwater floods.",
      hint: "Click Continue to begin building your first floating garden.",
      manualContinue: true
    },
    {
      id: 1,
      title: "Step 1: Plant a Chinampa Garden",
      body: 'Chinampas are fertile floating gardens anchored by willow trees. Select "Chinampa" below and tap a glowing shallow lake tile near the starter canal (next to the central plaza).',
      hint: "Place 1 Chinampa on the shallow lake.",
      highlightTool: "chinampa"
    },
    {
      id: 2,
      title: "Step 2: Carve a Canoe Canal",
      body: 'Canals irrigate your crops and let dugout canoes carry maize to the city! Select "Canoe Canal" and tap a shallow tile touching both your Chinampa and the city or starter canal.',
      hint: "Connect your Chinampa to the city with a Canoe Canal.",
      highlightTool: "canal"
    },
    {
      id: 3,
      title: "Step 3: Run Your First Season",
      body: 'Great work! Now press "Next Season" to harvest your Chinampas, earn Jade budget, and watch your population grow. Keep an eye on the eastern salty water before Season 3!',
      hint: "Press the Next Season button on the bottom right.",
      highlightSeasonBtn: true
    }
  ];

  // src/simulation.ts
  var GRID_COLS = 14;
  var GRID_ROWS = 10;
  var DIKE_COL = 10;
  var GOAL_POP = 220;
  var GOAL_FOOD = 55;
  var GOAL_WATER = 75;
  var DIRS = [
    { dc: 1, dr: 0 },
    { dc: -1, dr: 0 },
    { dc: 0, dr: 1 },
    { dc: 0, dr: -1 }
  ];
  var LakeSimulation = class {
    grid = [];
    metrics;
    canoePaths = [];
    unlockedConcepts = /* @__PURE__ */ new Set(["chinampa", "canal"]);
    outcome = "none";
    sandboxAfterWin = false;
    constructor() {
      this.metrics = this.createInitialMetrics();
      this.reset();
    }
    createInitialMetrics() {
      return {
        foodYield: 0,
        freshwaterPct: 40,
        floodProtectionPct: 20,
        population: 100,
        jade: 140,
        jadeIncome: 30,
        seasonNumber: 1,
        seasonType: "dry",
        survivedFloodSurge: false,
        floodDamage: 0,
        causewayConnected: false,
        aqueductConnected: false,
        dikeCoveragePct: 0,
        salinizedCount: 0,
        connectedChinampas: 0,
        totalChinampas: 0,
        score: 100
      };
    }
    reset() {
      this.outcome = "none";
      this.sandboxAfterWin = false;
      this.metrics = this.createInitialMetrics();
      this.unlockedConcepts = /* @__PURE__ */ new Set(["chinampa", "canal"]);
      this.grid = [];
      for (let r = 0; r < GRID_ROWS; r++) {
        const row = [];
        for (let c = 0; c < GRID_COLS; c++) {
          let baseKind = "shallow";
          if (c === 0) {
            baseKind = r === 4 || r === 5 ? "spring" : "shore";
          } else if (c >= 11) {
            baseKind = "saltwater";
          } else if ((c === 5 || c === 6) && (r === 4 || r === 5)) {
            baseKind = "city";
          }
          let kind = baseKind;
          if (c === 4 && (r === 4 || r === 5)) {
            kind = "canal";
          }
          row.push({
            col: c,
            row: r,
            baseKind,
            kind,
            isDikeLine: c === DIKE_COL,
            salinized: false,
            freshwaterReach: baseKind === "spring",
            connectedCanal: kind === "canal",
            foodYield: 0,
            drawbridgeOpen: true
          });
        }
        this.grid.push(row);
      }
      this.recomputeNetwork();
    }
    inBounds(col, row) {
      return col >= 0 && col < GRID_COLS && row >= 0 && row < GRID_ROWS;
    }
    getCell(col, row) {
      if (!this.inBounds(col, row)) return null;
      return this.grid[row][col];
    }
    canPlace(tool, col, row) {
      const cell = this.getCell(col, row);
      if (!cell) return { ok: false, reason: "Out of bounds." };
      if (tool === "clear") {
        if (cell.kind === cell.baseKind) {
          return { ok: false, reason: "Nothing built on this tile." };
        }
        if (cell.baseKind === "city" || cell.baseKind === "shore" || cell.baseKind === "spring") {
          return { ok: false, reason: "Cannot clear natural shore or central plaza." };
        }
        return { ok: true };
      }
      if (cell.baseKind === "city") {
        return { ok: false, reason: "Central Tenochtitlan Plaza cannot be replaced." };
      }
      if (cell.baseKind === "shore" || cell.baseKind === "spring") {
        return { ok: false, reason: "Build on shallow Lake Texcoco tiles adjacent to the shore." };
      }
      if (cell.baseKind === "saltwater") {
        return { ok: false, reason: "Deep eastern brackish saltwater is too deep for building. Build Salt Dikes on the golden line!" };
      }
      if (cell.kind === tool) {
        if (tool === "causeway") {
          return { ok: true };
        }
        return { ok: false, reason: "Already built here." };
      }
      const cost = TOOL_COSTS[tool];
      if (this.metrics.jade < cost) {
        return { ok: false, reason: `Need ${cost} Jade (you have ${this.metrics.jade}). Advance a season to earn more.` };
      }
      return { ok: true };
    }
    applyTool(tool, col, row) {
      const check = this.canPlace(tool, col, row);
      if (!check.ok) {
        return { changed: false, reason: check.reason };
      }
      const cell = this.grid[row][col];
      if (tool === "clear") {
        const prevKind = cell.kind;
        const prevCost = prevKind === "chinampa" || prevKind === "canal" || prevKind === "aqueduct" || prevKind === "dike" || prevKind === "causeway" ? TOOL_COSTS[prevKind] : 0;
        const refund = Math.floor(prevCost * 0.5);
        cell.kind = cell.baseKind;
        this.metrics.jade += refund;
        this.recomputeNetwork();
        return { changed: true, refund };
      }
      if (tool === "causeway" && cell.kind === "causeway") {
        cell.drawbridgeOpen = !cell.drawbridgeOpen;
        this.recomputeNetwork();
        return { changed: true, toggledBridge: true };
      }
      const cost = TOOL_COSTS[tool];
      this.metrics.jade -= cost;
      cell.kind = tool;
      if (tool === "causeway") {
        cell.drawbridgeOpen = true;
      }
      this.recomputeNetwork();
      return { changed: true, cost };
    }
    getSeasonTypeForNumber(seasonNum) {
      if (seasonNum % 6 === 0) return "major_flood";
      if (seasonNum % 3 === 0) return "rainy";
      return "dry";
    }
    recomputeNetwork(surgeDepthOverride) {
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const cell = this.grid[r][c];
          cell.salinized = false;
          cell.freshwaterReach = cell.baseKind === "spring";
          cell.connectedCanal = false;
          cell.foodYield = 0;
        }
      }
      const aqQueue = [];
      const aqVisited = /* @__PURE__ */ new Set();
      for (let r = 0; r < GRID_ROWS; r++) {
        if (this.grid[r][0].baseKind === "spring") {
          aqQueue.push({ c: 0, r });
          aqVisited.add(`0,${r}`);
        }
      }
      let aqueductReachedCity = false;
      while (aqQueue.length > 0) {
        const cur = aqQueue.shift();
        for (const { dc, dr } of DIRS) {
          const nc = cur.c + dc;
          const nr = cur.r + dr;
          const key = `${nc},${nr}`;
          if (!this.inBounds(nc, nr) || aqVisited.has(key)) continue;
          const next = this.grid[nr][nc];
          if (next.kind === "aqueduct") {
            aqVisited.add(key);
            next.freshwaterReach = true;
            aqQueue.push({ c: nc, r: nr });
          } else if (next.kind === "city") {
            aqueductReachedCity = true;
            next.freshwaterReach = true;
          }
        }
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          if (this.grid[r][c].kind === "aqueduct" && this.grid[r][c].freshwaterReach) {
            for (const { dc, dr } of DIRS) {
              const nb = this.getCell(c + dc, r + dr);
              if (nb && nb.baseKind !== "saltwater") {
                nb.freshwaterReach = true;
              }
            }
          }
        }
      }
      const maxSaltSteps = surgeDepthOverride !== void 0 ? surgeDepthOverride : this.metrics.seasonType === "major_flood" ? 4 : this.metrics.seasonType === "rainy" ? 3 : 2;
      const saltDist = Array.from(
        { length: GRID_ROWS },
        () => Array(GRID_COLS).fill(999)
      );
      const saltQueue = [];
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 11; c < GRID_COLS; c++) {
          saltDist[r][c] = 0;
          saltQueue.push({ c, r, d: 0 });
        }
      }
      while (saltQueue.length > 0) {
        const cur = saltQueue.shift();
        if (cur.d >= maxSaltSteps) continue;
        for (const { dc, dr } of DIRS) {
          const nc = cur.c + dc;
          const nr = cur.r + dr;
          if (!this.inBounds(nc, nr)) continue;
          const next = this.grid[nr][nc];
          if (next.kind === "dike" || next.baseKind === "shore" || next.baseKind === "spring") {
            continue;
          }
          const stepCost = next.freshwaterReach ? 2 : 1;
          const nd = cur.d + stepCost;
          if (nd < saltDist[nr][nc] && nd <= maxSaltSteps) {
            saltDist[nr][nc] = nd;
            saltQueue.push({ c: nc, r: nr, d: nd });
          }
        }
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 1; c <= DIKE_COL; c++) {
          const cell = this.grid[r][c];
          if (saltDist[r][c] <= maxSaltSteps && cell.kind !== "dike" && cell.kind !== "city") {
            cell.salinized = true;
          }
        }
      }
      const canalQueue = [];
      const canalParent = /* @__PURE__ */ new Map();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          if (this.grid[r][c].kind === "city") {
            const key = `${c},${r}`;
            canalParent.set(key, null);
            canalQueue.push({ c, r });
          }
        }
      }
      while (canalQueue.length > 0) {
        const cur = canalQueue.shift();
        for (const { dc, dr } of DIRS) {
          const nc = cur.c + dc;
          const nr = cur.r + dr;
          const key = `${nc},${nr}`;
          if (!this.inBounds(nc, nr) || canalParent.has(key)) continue;
          const next = this.grid[nr][nc];
          const passable = next.kind === "canal" || next.kind === "causeway" && next.drawbridgeOpen;
          if (passable) {
            next.connectedCanal = true;
            canalParent.set(key, { c: cur.c, r: cur.r });
            canalQueue.push({ c: nc, r: nr });
          }
        }
      }
      const cwQueue = [];
      const cwVisited = /* @__PURE__ */ new Set();
      for (let r = 0; r < GRID_ROWS; r++) {
        if (this.grid[r][0].baseKind === "shore" || this.grid[r][0].baseKind === "spring") {
          cwQueue.push({ c: 0, r });
          cwVisited.add(`0,${r}`);
        }
      }
      let causewayConnected = false;
      while (cwQueue.length > 0) {
        const cur = cwQueue.shift();
        for (const { dc, dr } of DIRS) {
          const nc = cur.c + dc;
          const nr = cur.r + dr;
          const key = `${nc},${nr}`;
          if (!this.inBounds(nc, nr) || cwVisited.has(key)) continue;
          const next = this.grid[nr][nc];
          if (next.kind === "causeway") {
            cwVisited.add(key);
            cwQueue.push({ c: nc, r: nr });
          } else if (next.kind === "city") {
            causewayConnected = true;
          }
        }
      }
      let totalFood = 0;
      let totalChinampas = 0;
      let connectedChinampas = 0;
      let salinizedCount = 0;
      const newPaths = [];
      let pathId = 1;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const cell = this.grid[r][c];
          if (cell.kind !== "chinampa") continue;
          totalChinampas++;
          if (cell.salinized) {
            cell.foodYield = 0;
            salinizedCount++;
            continue;
          }
          let adjConnectedCanals = 0;
          let adjAnyCanals = 0;
          let launchCanal = null;
          for (const { dc, dr } of DIRS) {
            const nb = this.getCell(c + dc, r + dr);
            if (!nb) continue;
            if (nb.kind === "canal" || nb.kind === "causeway" && nb.drawbridgeOpen) {
              adjAnyCanals++;
              if (nb.connectedCanal) {
                adjConnectedCanals++;
                if (!launchCanal) launchCanal = { c: nb.col, r: nb.row };
              }
            }
          }
          let yieldVal = 8;
          if (adjConnectedCanals > 0) {
            connectedChinampas++;
            yieldVal += 4 + Math.min(2, adjConnectedCanals - 1) * 2;
          } else if (adjAnyCanals > 0) {
            yieldVal += 2;
          }
          if (cell.freshwaterReach) {
            yieldVal += 2;
          }
          cell.foodYield = yieldVal;
          totalFood += yieldVal;
          if (launchCanal && newPaths.length < 10) {
            const waypoints = [];
            let curr = launchCanal;
            let safety = 0;
            while (curr && safety < 40) {
              waypoints.push({ col: curr.c, row: curr.r });
              const parent = canalParent.get(`${curr.c},${curr.r}`) ?? null;
              curr = parent;
              safety++;
            }
            if (waypoints.length >= 2) {
              newPaths.push({ id: pathId++, waypoints });
            }
          }
        }
      }
      let dikeCountOnLine = 0;
      let totalCanalCount = 0;
      let openDrawbridges = 0;
      for (let r = 0; r < GRID_ROWS; r++) {
        if (this.grid[r][DIKE_COL].kind === "dike") {
          dikeCountOnLine++;
        }
        for (let c = 1; c < DIKE_COL; c++) {
          const k = this.grid[r][c].kind;
          if (k === "canal") totalCanalCount++;
          if (k === "causeway" && this.grid[r][c].drawbridgeOpen) openDrawbridges++;
        }
      }
      const dikeCoveragePct = Math.round(dikeCountOnLine / GRID_ROWS * 100);
      const aqueductCount = Array.from(aqVisited).length - 2;
      const freshwaterBase = 40;
      const aqueductBonus = aqueductReachedCity ? 45 : Math.min(28, Math.max(0, aqueductCount) * 7);
      const canalFreshBonus = Math.min(15, totalCanalCount * 2);
      const saltPenalty = Math.min(20, salinizedCount * 5);
      const freshwaterPct = Math.max(
        15,
        Math.min(100, freshwaterBase + aqueductBonus + canalFreshBonus - saltPenalty)
      );
      const dikeFloodScore = Math.round(dikeCoveragePct * 0.65);
      const causewayDrainBonus = causewayConnected ? 15 : Math.min(10, openDrawbridges * 4);
      const canalDrainBonus = Math.min(15, totalCanalCount * 2);
      const floodProtectionPct = Math.max(
        10,
        Math.min(100, 15 + dikeFloodScore + causewayDrainBonus + canalDrainBonus)
      );
      const tradeBonus = causewayConnected ? 25 : 0;
      const jadeIncome = 24 + Math.floor(this.metrics.population / 10) + Math.floor(totalFood / 5) + tradeBonus;
      this.metrics.foodYield = totalFood;
      this.metrics.freshwaterPct = freshwaterPct;
      this.metrics.floodProtectionPct = floodProtectionPct;
      this.metrics.dikeCoveragePct = dikeCoveragePct;
      this.metrics.aqueductConnected = aqueductReachedCity;
      this.metrics.causewayConnected = causewayConnected;
      this.metrics.salinizedCount = salinizedCount;
      this.metrics.connectedChinampas = connectedChinampas;
      this.metrics.totalChinampas = totalChinampas;
      this.metrics.jadeIncome = jadeIncome;
      this.metrics.score = this.metrics.population + totalFood * 3 + freshwaterPct * 2 + floodProtectionPct * 2 + (this.metrics.survivedFloodSurge ? 200 : 0);
      this.canoePaths = newPaths;
    }
    advanceSeason() {
      const currentNum = this.metrics.seasonNumber;
      const currentType = this.getSeasonTypeForNumber(currentNum);
      this.metrics.seasonType = currentType;
      this.recomputeNetwork();
      const foodProduced = this.metrics.foodYield;
      const floodSurged = currentType === "rainy" || currentType === "major_flood";
      const requiredProtection = currentType === "major_flood" ? 70 : 60;
      const floodBlocked = !floodSurged || this.metrics.floodProtectionPct >= requiredProtection;
      let popDelta = 0;
      const foodNeeded = Math.round(this.metrics.population * 0.22);
      if (foodProduced >= foodNeeded && this.metrics.freshwaterPct >= 55) {
        popDelta += Math.min(45, 14 + Math.floor((foodProduced - foodNeeded) * 0.65));
        if (this.metrics.aqueductConnected) popDelta += 12;
        if (this.metrics.causewayConnected) popDelta += 8;
      } else if (foodProduced >= Math.floor(foodNeeded * 0.6)) {
        popDelta += 6;
      } else {
        popDelta -= 12;
      }
      let summary = "";
      if (floodSurged) {
        if (floodBlocked) {
          this.metrics.survivedFloodSurge = true;
          popDelta += 15;
          summary = `Your dikes & canals held back the ${currentType === "major_flood" ? "Major Flood Surge" : "Rainy Season Surge"}! +${foodProduced} Food harvested.`;
        } else {
          const deficit = requiredProtection - this.metrics.floodProtectionPct;
          const dmg = Math.min(45, Math.max(15, Math.round(deficit * 0.8)));
          this.metrics.floodDamage = Math.min(100, this.metrics.floodDamage + dmg);
          popDelta -= Math.round(dmg * 0.6);
          summary = `Brackish floodwaters breached the eastern basin! Build Saltwater Dikes on the golden line to reach ${requiredProtection}%+ Flood Guard.`;
        }
      } else {
        summary = `Canoes delivered ${foodProduced} Food from ${this.metrics.connectedChinampas} connected Chinampas. Earned +${this.metrics.jadeIncome} Jade.`;
      }
      const jadeEarned = this.metrics.jadeIncome;
      this.metrics.jade += jadeEarned;
      this.metrics.population = Math.max(0, this.metrics.population + popDelta);
      this.metrics.seasonNumber = currentNum + 1;
      this.metrics.seasonType = this.getSeasonTypeForNumber(this.metrics.seasonNumber);
      this.recomputeNetwork();
      if (!this.sandboxAfterWin && this.outcome === "none") {
        if (this.metrics.population >= GOAL_POP && this.metrics.foodYield >= GOAL_FOOD && this.metrics.freshwaterPct >= GOAL_WATER && this.metrics.survivedFloodSurge) {
          this.outcome = "victory";
        } else if (this.metrics.population <= 0 || this.metrics.floodDamage >= 100) {
          this.outcome = "defeat";
        }
      }
      const title = currentType === "major_flood" ? floodBlocked ? "Major Flood Surge Defeated!" : "Major Flood Surge Strike!" : currentType === "rainy" ? floodBlocked ? "Rainy Season Weathered!" : "Rainy Season Flood Warning!" : `Season ${currentNum} Harvest Complete`;
      return {
        seasonNumber: currentNum,
        seasonType: currentType,
        title,
        summary,
        foodProduced,
        jadeEarned,
        popDelta,
        floodSurged,
        floodBlocked,
        salinizedNow: this.metrics.salinizedCount
      };
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var GameScene = class extends import_phaser.default.Scene {
    eventsBus = new eventemitter3_default();
    sim;
    waterBg;
    gridGraphics;
    overlayGraphics;
    hoverGraphics;
    worldContainer;
    tileSprites = /* @__PURE__ */ new Map();
    badgeTexts = /* @__PURE__ */ new Map();
    canoes = [];
    selectedTool = "chinampa";
    hoveredCell = null;
    tutorialHighlightCell = null;
    // Isometric projection parameters (computed dynamically by layoutBoard)
    tileW = 64;
    tileH = 32;
    originX = 640;
    originY = 180;
    waterTime = 0;
    floodWaveTimer = 0;
    isPlaying = false;
    constructor() {
      super({ key: "GameScene" });
    }
    init(data) {
      if (data?.sim) this.sim = data.sim;
      if (data?.eventsBus) this.eventsBus = data.eventsBus;
      this.selectedTool = "chinampa";
      this.hoveredCell = null;
      this.tutorialHighlightCell = null;
      this.waterTime = 0;
      this.floodWaveTimer = 0;
      this.tileSprites.clear();
      this.badgeTexts.clear();
      this.canoes = [];
    }
    preload() {
      this.load.image("bg_lake_water", "assets/sprites/bg_lake_water.png");
      this.load.image("tile_city_plaza", "assets/sprites/tile_city_plaza.png");
      this.load.image("tile_chinampa", "assets/sprites/tile_chinampa.png");
      this.load.image("tile_dike", "assets/sprites/tile_dike.png");
      this.load.image("tile_aqueduct", "assets/sprites/tile_aqueduct.png");
      this.load.image("tile_causeway", "assets/sprites/tile_causeway.png");
      this.load.image("sprite_canoe", "assets/sprites/sprite_canoe.png");
    }
    create() {
      const { width, height } = this.scale;
      this.waterBg = this.add.tileSprite(0, 0, width, height, "bg_lake_water").setOrigin(0, 0);
      this.waterBg.setDepth(0);
      this.worldContainer = this.add.container(0, 0);
      this.worldContainer.setDepth(5);
      this.gridGraphics = this.add.graphics();
      this.gridGraphics.setDepth(6);
      this.overlayGraphics = this.add.graphics();
      this.overlayGraphics.setDepth(12);
      this.hoverGraphics = this.add.graphics();
      this.hoverGraphics.setDepth(200);
      this.layoutBoard(width, height);
      this.syncGridVisuals();
      this.input.on("pointermove", (pointer) => {
        if (!this.isPlaying) return;
        const cell = this.screenToGrid(pointer.x, pointer.y);
        this.hoveredCell = cell;
        this.eventsBus.emit("hover-cell", cell ? this.sim.getCell(cell.col, cell.row) : null);
      });
      this.input.on("pointerdown", (pointer) => {
        if (!this.isPlaying) return;
        const target = pointer.event?.target;
        if (target && target.tagName !== "CANVAS") return;
        const cell = this.screenToGrid(pointer.x, pointer.y);
        if (!cell) return;
        this.hoveredCell = cell;
        this.eventsBus.emit("tile-clicked", cell);
      });
      const onResize = (gameSize) => {
        this.layoutBoard(gameSize.width, gameSize.height);
        this.syncGridVisuals();
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
      this.eventsBus.emit("scene-ready", this);
    }
    setPlaying(playing) {
      this.isPlaying = playing;
    }
    setSelectedTool(tool) {
      this.selectedTool = tool;
    }
    setTutorialHighlightCell(cell) {
      this.tutorialHighlightCell = cell;
    }
    triggerFloodWaveFx(blocked) {
      this.floodWaveTimer = 1.6;
      this.cameras.main.shake(blocked ? 180 : 380, blocked ? 3e-3 : 8e-3);
      const center = this.gridToScreen(DIKE_COL, Math.floor(GRID_ROWS / 2));
      this.spawnFloatingText(
        center.x,
        center.y - 24,
        blocked ? "DIKE HELD SURGE!" : "FLOOD BREACH!",
        blocked ? "#6de09f" : "#ff7b61"
      );
    }
    spawnTileFeedback(col, row, text, color = "#f2d06b") {
      const pos = this.gridToScreen(col, row);
      this.spawnFloatingText(pos.x, pos.y - 16, text, color);
      this.spawnSplashBurst(pos.x, pos.y, color === "#5ce6df" ? 4777436 : 13938487);
    }
    spawnFloatingText(x, y, text, color) {
      const txt = this.add.text(x, y, text, {
        fontFamily: "VarelaUI, sans-serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        stroke: "#12161c",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(300);
      this.tweens.add({
        targets: txt,
        y: y - 34,
        alpha: 0,
        duration: 1050,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    spawnSplashBurst(x, y, tint) {
      for (let i = 0; i < 8; i++) {
        const angle = Math.PI * 2 * i / 8 + Math.random() * 0.3;
        const dist = 16 + Math.random() * 18;
        const dot = this.add.circle(x, y, 3.2, tint, 0.9).setDepth(260);
        this.tweens.add({
          targets: dot,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist * 0.6,
          alpha: 0,
          scale: 0.2,
          duration: 420,
          ease: "Quad.easeOut",
          onComplete: () => dot.destroy()
        });
      }
    }
    layoutBoard(width, height) {
      if (this.waterBg) {
        this.waterBg.setSize(width, height);
      }
      const isShortLandscape = height < 460;
      const topPad = isShortLandscape ? 62 : 108;
      const bottomPad = isShortLandscape ? 72 : 112;
      const sidePad = 24;
      const availW = Math.max(260, width - sidePad * 2);
      const availH = Math.max(180, height - topPad - bottomPad);
      const spanTiles = (GRID_COLS + GRID_ROWS) * 0.5;
      const maxW = availW / spanTiles;
      const maxH = availH / spanTiles * 2;
      this.tileW = Math.max(30, Math.min(92, Math.min(maxW, maxH)));
      this.tileH = this.tileW * 0.5;
      const boardPixelH = spanTiles * this.tileH;
      const centerOffset = (GRID_COLS - GRID_ROWS) * this.tileW * 0.25;
      this.originX = width * 0.5 - centerOffset;
      this.originY = topPad + (availH - boardPixelH) * 0.5 + this.tileH * 0.5;
    }
    gridToScreen(col, row) {
      return {
        x: this.originX + (col - row) * (this.tileW * 0.5),
        y: this.originY + (col + row) * (this.tileH * 0.5)
      };
    }
    screenToGrid(sx, sy) {
      const dx = sx - this.originX;
      const dy = sy - this.originY;
      const halfW = this.tileW * 0.5;
      const halfH = this.tileH * 0.5;
      const col = Math.round((dx / halfW + dy / halfH) * 0.5);
      const row = Math.round((dy / halfH - dx / halfW) * 0.5);
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
      return { col, row };
    }
    drawIsoDiamond(g, cx, cy, hw, hh, fillColor, fillAlpha = 1, strokeColor, strokeAlpha = 1, lineWidth = 1.5) {
      const pts = [
        { x: cx, y: cy - hh },
        { x: cx + hw, y: cy },
        { x: cx, y: cy + hh },
        { x: cx - hw, y: cy }
      ];
      if (fillColor !== void 0) {
        g.fillStyle(fillColor, fillAlpha);
        g.beginPath();
        g.moveTo(pts[0].x, pts[0].y);
        g.lineTo(pts[1].x, pts[1].y);
        g.lineTo(pts[2].x, pts[2].y);
        g.lineTo(pts[3].x, pts[3].y);
        g.closePath();
        g.fillPath();
      }
      if (strokeColor !== void 0) {
        g.lineStyle(lineWidth, strokeColor, strokeAlpha);
        g.beginPath();
        g.moveTo(pts[0].x, pts[0].y);
        g.lineTo(pts[1].x, pts[1].y);
        g.lineTo(pts[2].x, pts[2].y);
        g.lineTo(pts[3].x, pts[3].y);
        g.closePath();
        g.strokePath();
      }
    }
    syncGridVisuals() {
      if (!this.sim || !this.gridGraphics) return;
      this.gridGraphics.clear();
      const hw = this.tileW * 0.5;
      const hh = this.tileH * 0.5;
      const activeKeys = /* @__PURE__ */ new Set();
      const activeBadges = /* @__PURE__ */ new Set();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const cell = this.sim.grid[r][c];
          const { x, y } = this.gridToScreen(c, r);
          if (cell.baseKind === "shore") {
            this.drawIsoDiamond(this.gridGraphics, x, y, hw, hh, 4945736, 0.88, 2902829, 0.7, 1.2);
          } else if (cell.baseKind === "spring") {
            this.drawIsoDiamond(this.gridGraphics, x, y, hw, hh, 2281924, 0.92, 13938487, 0.9, 2);
          } else if (cell.baseKind === "saltwater") {
            this.drawIsoDiamond(this.gridGraphics, x, y, hw, hh, 1450550, 0.68, 3889272, 0.4, 1);
          } else {
            const fillCol = cell.salinized ? 2899028 : cell.freshwaterReach ? 2406570 : 2002820;
            const fillAlpha = cell.salinized ? 0.52 : cell.freshwaterReach ? 0.34 : 0.2;
            const strokeCol = cell.isDikeLine ? 13938487 : 8118486;
            const strokeAlpha = cell.isDikeLine ? 0.75 : 0.28;
            this.drawIsoDiamond(
              this.gridGraphics,
              x,
              y,
              hw,
              hh,
              fillCol,
              fillAlpha,
              strokeCol,
              strokeAlpha,
              cell.isDikeLine ? 2 : 1
            );
          }
          if (cell.kind === "canal") {
            const canalCol = cell.connectedCanal ? 3007446 : 1876891;
            this.drawIsoDiamond(
              this.gridGraphics,
              x,
              y,
              hw * 0.94,
              hh * 0.94,
              canalCol,
              0.78,
              12582135,
              0.85,
              1.6
            );
          }
          const spriteKey = this.spriteKeyForKind(cell.kind);
          const key = `${c},${r}`;
          if (spriteKey) {
            activeKeys.add(key);
            let img = this.tileSprites.get(key);
            if (!img) {
              img = this.add.image(x, y, spriteKey);
              this.tileSprites.set(key, img);
            } else if (img.texture.key !== spriteKey) {
              img.setTexture(spriteKey);
            }
            const scale = this.tileW * 1.06 / 256;
            img.setPosition(x, y - this.tileH * 0.12);
            img.setScale(scale);
            img.setDepth(20 + (r + c) * 2);
            if (cell.kind === "chinampa" && cell.salinized) {
              img.setTint(10991561);
            } else if (cell.kind === "causeway" && !cell.drawbridgeOpen) {
              img.setTint(16045453);
            } else {
              img.clearTint();
            }
          }
          if (cell.kind === "chinampa" && cell.salinized) {
            activeBadges.add(key);
            this.upsertBadge(key, x, y - this.tileH * 0.35, "SALT!", "#ff8e72", 180);
          } else if (cell.baseKind === "spring" && r === 4) {
            activeBadges.add(key);
            this.upsertBadge(key, x - 4, y - this.tileH * 0.38, "SPRING", "#7ffaf0", 180);
          }
        }
      }
      for (const [k, sprite] of this.tileSprites.entries()) {
        if (!activeKeys.has(k)) {
          sprite.destroy();
          this.tileSprites.delete(k);
        }
      }
      for (const [k, txt] of this.badgeTexts.entries()) {
        if (!activeBadges.has(k)) {
          txt.destroy();
          this.badgeTexts.delete(k);
        }
      }
      this.syncCanoes();
    }
    upsertBadge(key, x, y, label, color, depth) {
      let txt = this.badgeTexts.get(key);
      if (!txt) {
        txt = this.add.text(x, y, label, {
          fontFamily: "VarelaUI, sans-serif",
          fontSize: "11px",
          fontStyle: "bold",
          color,
          backgroundColor: "rgba(20,24,30,0.82)",
          padding: { x: 4, y: 2 }
        }).setOrigin(0.5);
        this.badgeTexts.set(key, txt);
      }
      txt.setText(label);
      txt.setPosition(x, y);
      txt.setDepth(depth);
    }
    spriteKeyForKind(kind) {
      switch (kind) {
        case "city":
          return "tile_city_plaza";
        case "chinampa":
          return "tile_chinampa";
        case "dike":
          return "tile_dike";
        case "aqueduct":
          return "tile_aqueduct";
        case "causeway":
          return "tile_causeway";
        default:
          return null;
      }
    }
    syncCanoes() {
      const paths = this.sim.canoePaths;
      const desired = Math.min(8, paths.length);
      while (this.canoes.length > desired) {
        const removed = this.canoes.pop();
        removed?.sprite.destroy();
      }
      while (this.canoes.length < desired) {
        const idx = this.canoes.length;
        const startPt = paths[idx].waypoints[0];
        const pos = this.gridToScreen(startPt.col, startPt.row);
        const sprite = this.add.image(pos.x, pos.y, "sprite_canoe");
        sprite.setScale(this.tileW * 0.42 / 256);
        sprite.setDepth(150);
        this.canoes.push({
          sprite,
          pathIndex: idx,
          segmentIndex: 0,
          t: Math.random(),
          dir: 1,
          speed: 0.75 + Math.random() * 0.35
        });
      }
      for (const c of this.canoes) {
        c.sprite.setScale(this.tileW * 0.42 / 256);
      }
    }
    stepSim(dtSeconds) {
      this.waterTime += dtSeconds;
      if (this.waterBg) {
        this.waterBg.tilePositionX = this.waterTime * 9;
        this.waterBg.tilePositionY = Math.sin(this.waterTime * 0.45) * 6;
      }
      const paths = this.sim?.canoePaths ?? [];
      for (const canoe of this.canoes) {
        const path = paths[canoe.pathIndex];
        if (!path || path.waypoints.length < 2) {
          canoe.sprite.setVisible(false);
          continue;
        }
        canoe.sprite.setVisible(true);
        canoe.t += dtSeconds * canoe.speed * canoe.dir;
        if (canoe.t >= 1) {
          canoe.t = 0;
          canoe.segmentIndex++;
          if (canoe.segmentIndex >= path.waypoints.length - 1) {
            canoe.segmentIndex = path.waypoints.length - 2;
            canoe.t = 1;
            canoe.dir = -1;
          }
        } else if (canoe.t <= 0) {
          canoe.t = 1;
          canoe.segmentIndex--;
          if (canoe.segmentIndex < 0) {
            canoe.segmentIndex = 0;
            canoe.t = 0;
            canoe.dir = 1;
          }
        }
        const a = path.waypoints[canoe.segmentIndex];
        const b = path.waypoints[canoe.segmentIndex + 1];
        if (!a || !b) continue;
        const pa = this.gridToScreen(a.col, a.row);
        const pb = this.gridToScreen(b.col, b.row);
        const x = import_phaser.default.Math.Linear(pa.x, pb.x, canoe.t);
        const y = import_phaser.default.Math.Linear(pa.y, pb.y, canoe.t);
        canoe.sprite.setPosition(x, y);
        const angle = Math.atan2(
          (pb.y - pa.y) * canoe.dir,
          (pb.x - pa.x) * canoe.dir
        );
        canoe.sprite.setRotation(angle);
        canoe.sprite.setDepth(145 + Math.floor(y * 0.1));
      }
      this.drawDynamicOverlays(dtSeconds);
    }
    drawDynamicOverlays(dtSeconds) {
      if (!this.overlayGraphics || !this.hoverGraphics) return;
      this.overlayGraphics.clear();
      this.hoverGraphics.clear();
      const hw = this.tileW * 0.5;
      const hh = this.tileH * 0.5;
      if (this.floodWaveTimer > 0) {
        this.floodWaveTimer = Math.max(0, this.floodWaveTimer - dtSeconds);
        const waveAlpha = Math.sin(this.floodWaveTimer / 1.6 * Math.PI) * 0.5;
        for (let r = 0; r < GRID_ROWS; r++) {
          for (let c = DIKE_COL; c < GRID_COLS; c++) {
            const p = this.gridToScreen(c, r);
            this.drawIsoDiamond(this.overlayGraphics, p.x, p.y, hw, hh, 3718648, waveAlpha);
          }
        }
      }
      if (this.tutorialHighlightCell) {
        const p = this.gridToScreen(this.tutorialHighlightCell.col, this.tutorialHighlightCell.row);
        const pulse = 0.55 + 0.45 * Math.sin(this.waterTime * 5.2);
        this.drawIsoDiamond(
          this.hoverGraphics,
          p.x,
          p.y,
          hw * 0.96,
          hh * 0.96,
          15913067,
          0.18 + pulse * 0.2,
          15913067,
          0.95,
          2.8
        );
      }
      if (this.hoveredCell && this.isPlaying) {
        const { col, row } = this.hoveredCell;
        const p = this.gridToScreen(col, row);
        const check = this.sim.canPlace(this.selectedTool, col, row);
        const stroke = check.ok ? 7200927 : 16743265;
        const fill = check.ok ? 7200927 : 16743265;
        this.drawIsoDiamond(
          this.hoverGraphics,
          p.x,
          p.y,
          hw * 0.95,
          hh * 0.95,
          fill,
          0.22,
          stroke,
          0.92,
          2.4
        );
      }
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.stepSim(dt);
    }
  };

  // src/ui.ts
  var UIController = class {
    titleOverlay = document.getElementById("title-overlay");
    uiLayer = document.getElementById("ui-layer");
    btnStart = document.getElementById("btn-start-game");
    valFood = document.getElementById("val-food");
    valWater = document.getElementById("val-water");
    valFlood = document.getElementById("val-flood");
    valPop = document.getElementById("val-pop");
    valJade = document.getElementById("val-jade");
    valSeason = document.getElementById("val-season");
    seasonBadge = document.getElementById("season-badge");
    goalPop = document.getElementById("goal-pop");
    goalFood = document.getElementById("goal-food");
    goalWater = document.getElementById("goal-water");
    goalFlood = document.getElementById("goal-flood");
    btnGlossary = document.getElementById("btn-glossary");
    btnMute = document.getElementById("btn-mute");
    btnNextSeason = document.getElementById("btn-next-season");
    nextSeasonSub = document.getElementById("next-season-sub");
    toolButtons = Array.from(document.querySelectorAll(".tool-btn"));
    tileTooltip = document.getElementById("tile-tooltip");
    tutorialCard = document.getElementById("tutorial-card");
    tutStepTag = document.getElementById("tut-step-tag");
    tutTitle = document.getElementById("tut-title");
    tutBody = document.getElementById("tut-body");
    tutHint = document.getElementById("tut-hint");
    btnTutNext = document.getElementById("btn-tut-next");
    btnTutSkip = document.getElementById("btn-tut-skip");
    conceptModal = document.getElementById("concept-modal");
    conceptTag = document.getElementById("concept-tag");
    conceptTitle = document.getElementById("concept-title");
    conceptPlain = document.getElementById("concept-plain");
    conceptRealworld = document.getElementById("concept-realworld");
    conceptRule = document.getElementById("concept-rule");
    btnConceptClose = document.getElementById("btn-concept-close");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryList = document.getElementById("glossary-list");
    btnGlossaryClose = document.getElementById("btn-glossary-close");
    endgameModal = document.getElementById("endgame-modal");
    endgameTag = document.getElementById("endgame-tag");
    endgameTitle = document.getElementById("endgame-title");
    endgameBody = document.getElementById("endgame-body");
    endgameStats = document.getElementById("endgame-stats");
    btnContinueSandbox = document.getElementById("btn-continue-sandbox");
    btnRestart = document.getElementById("btn-restart-game");
    seasonToast = document.getElementById("season-toast");
    toastTitle = document.getElementById("toast-title");
    toastBody = document.getElementById("toast-body");
    toastTimeout = null;
    callbacks;
    conceptQueue = [];
    activeConcept = null;
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.bindEvents();
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.callbacks.onStartGame();
      });
      for (const btn of this.toolButtons) {
        btn.addEventListener("click", () => {
          const tool = btn.dataset.tool;
          this.callbacks.onSelectTool(tool);
        });
      }
      this.btnNextSeason.addEventListener("click", () => {
        this.callbacks.onAdvanceSeason();
      });
      this.btnMute.addEventListener("click", () => {
        this.callbacks.onToggleMute();
      });
      this.btnTutNext.addEventListener("click", () => {
        this.callbacks.onTutorialContinue();
      });
      this.btnTutSkip.addEventListener("click", () => {
        this.callbacks.onTutorialSkip();
      });
      this.btnConceptClose.addEventListener("click", () => {
        this.callbacks.onModalUiClick();
        this.closeConceptModal();
      });
      this.btnGlossary.addEventListener("click", () => {
        this.callbacks.onModalUiClick();
        this.glossaryModal.classList.remove("hidden");
      });
      this.btnGlossaryClose.addEventListener("click", () => {
        this.callbacks.onModalUiClick();
        this.glossaryModal.classList.add("hidden");
      });
      this.btnRestart.addEventListener("click", () => {
        this.callbacks.onRestart();
      });
      this.btnContinueSandbox.addEventListener("click", () => {
        this.endgameModal.classList.add("hidden");
        this.callbacks.onContinueSandbox();
      });
    }
    showTitle() {
      this.titleOverlay.classList.remove("hidden");
      this.uiLayer.classList.add("hidden");
      this.endgameModal.classList.add("hidden");
      this.conceptModal.classList.add("hidden");
      this.glossaryModal.classList.add("hidden");
    }
    showGameplay() {
      this.titleOverlay.classList.add("hidden");
      this.uiLayer.classList.remove("hidden");
      this.endgameModal.classList.add("hidden");
    }
    setMutedLabel(muted) {
      this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
    }
    setSelectedTool(tool) {
      for (const btn of this.toolButtons) {
        btn.classList.toggle("active", btn.dataset.tool === tool);
      }
    }
    updateMetrics(sim) {
      const m = sim.metrics;
      this.valFood.textContent = String(m.foodYield);
      this.valWater.textContent = `${m.freshwaterPct}%`;
      this.valFlood.textContent = `${m.floodProtectionPct}%`;
      this.valFlood.className = `metric-value ${m.floodProtectionPct >= 70 ? "jade" : m.floodProtectionPct < 45 ? "warn" : ""}`;
      this.valPop.textContent = String(m.population);
      this.valJade.textContent = String(m.jade);
      const seasonLabel = m.seasonType === "major_flood" ? `Season ${m.seasonNumber} \xB7 MAJOR FLOOD` : m.seasonType === "rainy" ? `Season ${m.seasonNumber} \xB7 Rainy Surge` : `Season ${m.seasonNumber} \xB7 Dry`;
      this.valSeason.textContent = seasonLabel;
      this.seasonBadge.classList.toggle("rainy", m.seasonType !== "dry");
      this.nextSeasonSub.textContent = m.seasonType === "dry" ? `+${m.jadeIncome} Jade` : "Test Flood Guard!";
      this.goalPop.textContent = `Pop ${m.population}/${GOAL_POP}`;
      this.goalPop.classList.toggle("done", m.population >= GOAL_POP);
      this.goalFood.textContent = `Food ${m.foodYield}/${GOAL_FOOD}`;
      this.goalFood.classList.toggle("done", m.foodYield >= GOAL_FOOD);
      this.goalWater.textContent = `Freshwater ${m.freshwaterPct}%/${GOAL_WATER}%`;
      this.goalWater.classList.toggle("done", m.freshwaterPct >= GOAL_WATER);
      this.goalFlood.textContent = m.survivedFloodSurge ? "Flood Surge Survived" : "Survive Flood Surge";
      this.goalFlood.classList.toggle("done", m.survivedFloodSurge);
      this.refreshGlossary(sim.unlockedConcepts);
    }
    updateTutorial(active, stepIndex) {
      for (const btn of this.toolButtons) {
        btn.classList.remove("pulse-guide");
      }
      this.btnNextSeason.classList.remove("pulse-guide");
      if (!active || stepIndex >= TUTORIAL_STEPS.length) {
        this.tutorialCard.classList.add("hidden");
        return;
      }
      const step = TUTORIAL_STEPS[stepIndex];
      this.tutorialCard.classList.remove("hidden");
      this.tutStepTag.textContent = `Guide ${stepIndex + 1} of ${TUTORIAL_STEPS.length}`;
      this.tutTitle.textContent = step.title;
      this.tutBody.textContent = step.body;
      this.tutHint.textContent = step.hint;
      this.btnTutNext.classList.toggle("hidden", !step.manualContinue);
      if (step.highlightTool) {
        const target = this.toolButtons.find((b) => b.dataset.tool === step.highlightTool);
        target?.classList.add("pulse-guide");
      }
      if (step.highlightSeasonBtn) {
        this.btnNextSeason.classList.add("pulse-guide");
      }
    }
    updateHoverTooltip(cell, selectedTool) {
      if (!cell) {
        this.tileTooltip.classList.add("hidden");
        return;
      }
      this.tileTooltip.classList.remove("hidden");
      if (cell.kind === "chinampa") {
        this.tileTooltip.textContent = cell.salinized ? "Chinampa (SALINIZED! 0 Food) \u2014 Block eastern saltwater with Salt Dikes on the golden line!" : `Chinampa Garden \xB7 Yield: +${cell.foodYield} Food/season ${cell.freshwaterReach ? "\xB7 Freshwater Boosted" : ""}`;
      } else if (cell.kind === "canal") {
        this.tileTooltip.textContent = cell.connectedCanal ? "Canoe Canal (Connected to City) \u2014 Irrigates nearby Chinampas & carries trading canoes." : "Canoe Canal (Disconnected) \u2014 Connect this canal to the Central Plaza so canoes can reach it.";
      } else if (cell.kind === "aqueduct") {
        this.tileTooltip.textContent = cell.freshwaterReach ? "Freshwater Aqueduct (Flowing) \u2014 Carrying clean spring water from the western highlands." : "Freshwater Aqueduct (Dry) \u2014 Connect to the sparkling western Highland Springs (left edge).";
      } else if (cell.kind === "dike") {
        this.tileTooltip.textContent = "Great Saltwater Dike \u2014 Blocks eastern brackish saltwater & boosts Flood Guard.";
      } else if (cell.kind === "causeway") {
        this.tileTooltip.textContent = `Removable Causeway (Drawbridge ${cell.drawbridgeOpen ? "OPEN for canoes & drainage" : "CLOSED"}) \u2014 Tap again with Causeway tool to toggle.`;
      } else if (cell.kind === "city") {
        this.tileTooltip.textContent = "Tenochtitlan Ceremonial Plaza \u2014 Connect Canals, Aqueducts, and Causeways here!";
      } else if (cell.baseKind === "spring") {
        this.tileTooltip.textContent = "Chapultepec Highland Spring \u2014 Start an Aqueduct chain next to this spring to pipe fresh water.";
      } else if (cell.baseKind === "saltwater") {
        this.tileTooltip.textContent = "Eastern Brackish Saltwater \u2014 Too salty for crops. Seal the golden dike line to keep it out!";
      } else if (cell.isDikeLine) {
        this.tileTooltip.textContent = `Golden Dike Boundary \u2014 Ideal spot for a Saltwater Dike! (Selected: ${TOOL_LABELS[selectedTool]})`;
      } else {
        this.tileTooltip.textContent = `Shallow Lake Texcoco${cell.salinized ? " (Brackish Seepage!)" : ""} \u2014 Tap to build ${TOOL_LABELS[selectedTool]}.`;
      }
    }
    enqueueConceptPopup(conceptId) {
      if (this.activeConcept === conceptId || this.conceptQueue.includes(conceptId)) return;
      this.conceptQueue.push(conceptId);
      if (!this.activeConcept) {
        this.showNextConcept();
      }
    }
    showNextConcept() {
      const next = this.conceptQueue.shift();
      if (!next) {
        this.activeConcept = null;
        this.conceptModal.classList.add("hidden");
        return;
      }
      this.activeConcept = next;
      const entry = CONCEPTS[next];
      this.conceptTag.textContent = entry.category;
      this.conceptTitle.textContent = entry.title;
      this.conceptPlain.textContent = entry.plainLanguage;
      this.conceptRealworld.textContent = entry.realWorldConnection;
      this.conceptRule.textContent = entry.gameRule;
      this.conceptModal.classList.remove("hidden");
    }
    closeConceptModal() {
      this.showNextConcept();
    }
    refreshGlossary(unlocked) {
      const order = [
        "chinampa",
        "canal",
        "aqueduct",
        "dike",
        "causeway",
        "flood_surge",
        "salinization"
      ];
      this.glossaryList.innerHTML = "";
      for (const id of order) {
        const entry = CONCEPTS[id];
        const isUnlocked = unlocked.has(id);
        const div = document.createElement("div");
        div.className = "glossary-entry";
        div.innerHTML = isUnlocked ? `<h3>${entry.title}</h3>
           <p>${entry.plainLanguage}</p>
           <p class="rw-note"><strong>Real-World Engineering:</strong> ${entry.realWorldConnection}</p>` : `<h3>${entry.title} <span style="font-size:12px; color:#c7bca1;">(Locked \u2014 discover in play)</span></h3>
           <p style="opacity:0.75;">Select or encounter this hydraulic system in Lake Texcoco to unlock its full field guide notes.</p>`;
        this.glossaryList.appendChild(div);
      }
    }
    showSeasonToast(report) {
      this.toastTitle.textContent = report.title;
      this.toastBody.textContent = report.summary;
      this.seasonToast.classList.remove("hidden");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.seasonToast.classList.add("hidden");
      }, 3200);
    }
    showEndgame(outcome, sim) {
      const m = sim.metrics;
      if (outcome === "victory") {
        this.endgameTag.textContent = "Chief Hydraulic Planner Victory";
        this.endgameTitle.textContent = "Tenochtitlan Flourishes!";
        this.endgameBody.textContent = "You engineered a resilient island capital in Lake Texcoco \u2014 feeding over 220 citizens with chinampa gardens, piping fresh spring water, and holding back the Rainy Season flood surge!";
        this.btnContinueSandbox.classList.remove("hidden");
      } else {
        this.endgameTag.textContent = "Hydraulic Challenge";
        this.endgameTitle.textContent = "Lake Texcoco Overwhelmed the City";
        this.endgameBody.textContent = "Brackish floodwaters or food shortages halted the capital. Try sealing the golden eastern dike line early and linking chinampas to the plaza with turquoise canoe canals!";
        this.btnContinueSandbox.classList.add("hidden");
      }
      this.endgameStats.innerHTML = `
      <strong>Final Engineering Report</strong>
      Population: ${m.population} \xB7 Food Yield: ${m.foodYield}/season \xB7 Freshwater: ${m.freshwaterPct}% \xB7 Flood Guard: ${m.floodProtectionPct}% \xB7 Score: ${m.score}
    `;
      this.endgameModal.classList.remove("hidden");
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
  var TenochtitlanApp = class {
    sim = new LakeSimulation();
    sound = new SoundController();
    eventsBus = new eventemitter3_default();
    ui;
    scene = null;
    phaserGame;
    screen = "title";
    selectedTool = "chinampa";
    tutorialActive = true;
    tutorialStep = 0;
    shownPopups = /* @__PURE__ */ new Set(["chinampa", "canal"]);
    paused = false;
    constructor() {
      this.ui = new UIController({
        onStartGame: () => this.startGame(),
        onSelectTool: (tool) => this.selectTool(tool),
        onAdvanceSeason: () => this.advanceSeason(),
        onToggleMute: () => {
          const muted = this.sound.toggleMute();
          this.ui.setMutedLabel(muted);
        },
        onTutorialContinue: () => this.advanceTutorialManual(),
        onTutorialSkip: () => this.skipTutorial(),
        onRestart: () => this.resetGame(),
        onContinueSandbox: () => {
          this.sim.sandboxAfterWin = true;
          this.sim.outcome = "none";
          this.screen = "playing";
          this.scene?.setPlaying(true);
          this.syncWindowHandle();
        },
        onModalUiClick: () => this.sound.playSfx("ui", 0.5)
      });
      this.ui.setMutedLabel(this.sound.isMuted());
      void this.sound.preload();
      this.eventsBus.on("scene-ready", (scene) => {
        this.scene = scene;
        this.scene.setPlaying(this.screen === "playing");
        this.scene.setSelectedTool(this.selectedTool);
        this.syncTutorialVisuals();
        this.syncWindowHandle();
      });
      this.eventsBus.on("hover-cell", (cell) => {
        this.ui.updateHoverTooltip(cell, this.selectedTool);
      });
      this.eventsBus.on("tile-clicked", (pos) => {
        this.placeTile(pos.col, pos.row);
      });
      this.initPhaser();
      this.registerWindowHandle();
      this.bindKeyboardShortcuts();
    }
    initPhaser() {
      const parent = document.getElementById("game-root");
      const gameScene = new GameScene();
      this.phaserGame = new import_phaser2.default.Game({
        type: import_phaser2.default.AUTO,
        parent,
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: "#102a2e",
        render: {
          antialias: true,
          mipmapFilter: "LINEAR_MIPMAP_LINEAR"
        },
        scale: {
          mode: import_phaser2.default.Scale.RESIZE,
          autoCenter: import_phaser2.default.Scale.NO_CENTER
        },
        callbacks: {
          postBoot: enableTileSpriteHardwareRepeat
        },
        scene: [gameScene]
      });
      this.phaserGame.scene.start("GameScene", {
        sim: this.sim,
        eventsBus: this.eventsBus
      });
      this.phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
      });
    }
    bindKeyboardShortcuts() {
      window.addEventListener("keydown", (e) => {
        if (this.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.startGame();
          return;
        }
        if (this.screen !== "playing") return;
        if (e.key === "1") this.selectTool("chinampa");
        else if (e.key === "2") this.selectTool("canal");
        else if (e.key === "3") this.selectTool("aqueduct");
        else if (e.key === "4") this.selectTool("dike");
        else if (e.key === "5") this.selectTool("causeway");
        else if (e.key === "6" || e.key === "x" || e.key === "X") this.selectTool("clear");
        else if (e.key === " " || e.key === "Enter") {
          if (this.tutorialActive && this.tutorialStep === 0) {
            this.advanceTutorialManual();
          }
        }
      });
    }
    startGame() {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx("ui", 0.6);
      this.screen = "playing";
      this.ui.showGameplay();
      this.ui.updateMetrics(this.sim);
      this.ui.setSelectedTool(this.selectedTool);
      this.scene?.setPlaying(true);
      this.syncTutorialVisuals();
      this.syncWindowHandle();
    }
    resetGame() {
      this.sound.playSfx("ui", 0.55);
      this.sim.reset();
      this.screen = "playing";
      this.selectedTool = "chinampa";
      this.tutorialActive = false;
      this.tutorialStep = 4;
      this.ui.showGameplay();
      this.ui.setSelectedTool(this.selectedTool);
      this.ui.updateMetrics(this.sim);
      this.ui.updateTutorial(false, 4);
      this.scene?.setPlaying(true);
      this.scene?.setSelectedTool(this.selectedTool);
      this.scene?.setTutorialHighlightCell(null);
      this.scene?.syncGridVisuals();
      this.syncWindowHandle();
    }
    selectTool(tool) {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx("ui", 0.5);
      this.selectedTool = tool;
      this.ui.setSelectedTool(tool);
      this.scene?.setSelectedTool(tool);
      if ((tool === "aqueduct" || tool === "dike" || tool === "causeway") && !this.shownPopups.has(tool)) {
        this.shownPopups.add(tool);
        this.sim.unlockedConcepts.add(tool);
        this.ui.enqueueConceptPopup(tool);
        this.ui.updateMetrics(this.sim);
      }
      this.syncWindowHandle();
    }
    placeTile(col, row) {
      if (this.screen !== "playing") return false;
      this.sound.unlockAndStartBgm();
      const result = this.sim.applyTool(this.selectedTool, col, row);
      if (!result.changed) {
        if (result.reason) {
          this.scene?.spawnTileFeedback(col, row, "Blocked", "#ff8e72");
        }
        return false;
      }
      if (this.selectedTool === "clear") {
        this.sound.playSfx("demolish", 0.6);
        this.scene?.spawnTileFeedback(col, row, `+${result.refund ?? 0} Jade`, "#f2d06b");
      } else if (this.selectedTool === "canal" || this.selectedTool === "aqueduct") {
        this.sound.playSfx("water", 0.65);
        this.scene?.spawnTileFeedback(
          col,
          row,
          this.selectedTool === "canal" ? "Canal!" : "Aqueduct!",
          "#5ce6df"
        );
      } else if (result.toggledBridge) {
        this.sound.playSfx("ui", 0.55);
        const cell = this.sim.getCell(col, row);
        this.scene?.spawnTileFeedback(
          col,
          row,
          cell?.drawbridgeOpen ? "Bridge Open" : "Bridge Closed",
          "#f2d06b"
        );
      } else {
        this.sound.playSfx("place", 0.65);
        const label = this.selectedTool === "chinampa" ? "+Chinampa" : this.selectedTool === "dike" ? "+Salt Dike" : "+Causeway";
        this.scene?.spawnTileFeedback(col, row, label, "#6de09f");
      }
      if (this.sim.metrics.salinizedCount > 0 && !this.shownPopups.has("salinization")) {
        this.shownPopups.add("salinization");
        this.sim.unlockedConcepts.add("salinization");
        this.ui.enqueueConceptPopup("salinization");
      }
      if (this.tutorialActive) {
        if (this.tutorialStep === 1 && this.selectedTool === "chinampa") {
          this.tutorialStep = 2;
          this.selectTool("canal");
        } else if (this.tutorialStep === 2 && this.selectedTool === "canal") {
          this.tutorialStep = 3;
        }
        this.syncTutorialVisuals();
      }
      this.scene?.syncGridVisuals();
      this.ui.updateMetrics(this.sim);
      this.syncWindowHandle();
      return true;
    }
    advanceSeason() {
      if (this.screen !== "playing") return null;
      this.sound.unlockAndStartBgm();
      const report = this.sim.advanceSeason();
      if (report.floodSurged) {
        this.sound.playSfx("flood", 0.72);
        this.scene?.triggerFloodWaveFx(report.floodBlocked);
        if (!this.shownPopups.has("flood_surge")) {
          this.shownPopups.add("flood_surge");
          this.sim.unlockedConcepts.add("flood_surge");
          this.ui.enqueueConceptPopup("flood_surge");
        }
      } else {
        this.sound.playSfx("season", 0.68);
        if (this.sim.metrics.connectedChinampas > 0) {
          window.setTimeout(() => this.sound.playSfx("canoe", 0.5), 240);
        }
      }
      if (this.tutorialActive && this.tutorialStep === 3) {
        this.tutorialActive = false;
        this.tutorialStep = 4;
        this.syncTutorialVisuals();
      }
      this.scene?.syncGridVisuals();
      this.ui.updateMetrics(this.sim);
      this.ui.showSeasonToast(report);
      if (this.sim.outcome === "victory" || this.sim.outcome === "defeat") {
        this.screen = "gameover";
        this.scene?.setPlaying(false);
        if (this.sim.outcome === "victory") {
          this.sound.playSfx("victory", 0.75);
        }
        this.ui.showEndgame(this.sim.outcome, this.sim);
      }
      this.syncWindowHandle();
      return report;
    }
    advanceTutorialManual() {
      this.sound.playSfx("ui", 0.5);
      if (this.tutorialStep === 0) {
        this.tutorialStep = 1;
        this.selectTool("chinampa");
        this.syncTutorialVisuals();
        this.syncWindowHandle();
      }
    }
    skipTutorial() {
      this.sound.playSfx("ui", 0.5);
      this.tutorialActive = false;
      this.tutorialStep = 4;
      this.syncTutorialVisuals();
      this.syncWindowHandle();
    }
    syncTutorialVisuals() {
      this.ui.updateTutorial(this.tutorialActive, this.tutorialStep);
      if (!this.scene) return;
      if (!this.tutorialActive) {
        this.scene.setTutorialHighlightCell(null);
        return;
      }
      if (this.tutorialStep === 1) {
        this.scene.setTutorialHighlightCell({ col: 3, row: 4 });
      } else if (this.tutorialStep === 2) {
        this.scene.setTutorialHighlightCell({ col: 4, row: 3 });
      } else {
        this.scene.setTutorialHighlightCell(null);
      }
    }
    getSnapshot() {
      return {
        screen: this.screen,
        outcome: this.sim.outcome,
        score: this.sim.metrics.score,
        lives: Math.max(0, Math.round((100 - this.sim.metrics.floodDamage) / 25)),
        player: {
          selectedTool: this.selectedTool,
          tutorialStep: this.tutorialStep,
          tutorialActive: this.tutorialActive
        },
        metrics: { ...this.sim.metrics },
        unlockedConcepts: Array.from(this.sim.unlockedConcepts)
      };
    }
    registerWindowHandle() {
      window.game = {
        state: this.getSnapshot(),
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds * 60));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            this.scene?.stepSim(dt);
          }
          this.syncWindowHandle();
        },
        pause: () => {
          this.paused = true;
          this.phaserGame.scene.pause("GameScene");
        },
        resume: () => {
          this.paused = false;
          this.phaserGame.scene.resume("GameScene");
        },
        startGame: () => this.startGame(),
        selectTool: (tool) => this.selectTool(tool),
        placeTile: (col, row) => this.placeTile(col, row),
        advanceSeason: () => this.advanceSeason(),
        skipTutorial: () => this.skipTutorial(),
        resetGame: () => this.resetGame()
      };
    }
    syncWindowHandle() {
      if (window.game) {
        window.game.state = this.getSnapshot();
      }
    }
  };
  document.fonts.ready.finally(() => {
    new TenochtitlanApp();
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWQzUnNaTS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL2VkdWNhdGlvbi50cyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvc2NlbmVzL0dhbWVTY2VuZS50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBTb3VuZENvbnRyb2xsZXIgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IExha2VTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IEdhbWVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0dhbWVTY2VuZSc7XG5pbXBvcnQgeyBVSUNvbnRyb2xsZXIgfSBmcm9tICcuL3VpJztcbmltcG9ydCB7IENvbmNlcHRJZCwgR2FtZVN0YXRlU25hcHNob3QsIFNlYXNvblJlcG9ydCwgVG9vbElkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIHVua25vd24gYXMgeyByZW5kZXJOb2Rlcz86IHsgZ2V0Tm9kZT86IChrOiBzdHJpbmcpID0+IGFueSB9IH0pXG4gICAgPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKHRoaXM6IGFueSwgY3R4OiBhbnksIGdvOiBhbnksIGVsOiBhbnkpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5jbGFzcyBUZW5vY2h0aXRsYW5BcHAge1xuICBwcml2YXRlIHNpbSA9IG5ldyBMYWtlU2ltdWxhdGlvbigpO1xuICBwcml2YXRlIHNvdW5kID0gbmV3IFNvdW5kQ29udHJvbGxlcigpO1xuICBwcml2YXRlIGV2ZW50c0J1cyA9IG5ldyBFdmVudEVtaXR0ZXIoKTtcbiAgcHJpdmF0ZSB1aSE6IFVJQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSBzY2VuZTogR2FtZVNjZW5lIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcGhhc2VyR2FtZSE6IFBoYXNlci5HYW1lO1xuXG4gIHByaXZhdGUgc2NyZWVuOiAndGl0bGUnIHwgJ3BsYXlpbmcnIHwgJ2dhbWVvdmVyJyA9ICd0aXRsZSc7XG4gIHByaXZhdGUgc2VsZWN0ZWRUb29sOiBUb29sSWQgPSAnY2hpbmFtcGEnO1xuICBwcml2YXRlIHR1dG9yaWFsQWN0aXZlID0gdHJ1ZTtcbiAgcHJpdmF0ZSB0dXRvcmlhbFN0ZXAgPSAwO1xuICBwcml2YXRlIHNob3duUG9wdXBzID0gbmV3IFNldDxDb25jZXB0SWQ+KFsnY2hpbmFtcGEnLCAnY2FuYWwnXSk7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy51aSA9IG5ldyBVSUNvbnRyb2xsZXIoe1xuICAgICAgb25TdGFydEdhbWU6ICgpID0+IHRoaXMuc3RhcnRHYW1lKCksXG4gICAgICBvblNlbGVjdFRvb2w6ICh0b29sKSA9PiB0aGlzLnNlbGVjdFRvb2wodG9vbCksXG4gICAgICBvbkFkdmFuY2VTZWFzb246ICgpID0+IHRoaXMuYWR2YW5jZVNlYXNvbigpLFxuICAgICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5zb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMudWkuc2V0TXV0ZWRMYWJlbChtdXRlZCk7XG4gICAgICB9LFxuICAgICAgb25UdXRvcmlhbENvbnRpbnVlOiAoKSA9PiB0aGlzLmFkdmFuY2VUdXRvcmlhbE1hbnVhbCgpLFxuICAgICAgb25UdXRvcmlhbFNraXA6ICgpID0+IHRoaXMuc2tpcFR1dG9yaWFsKCksXG4gICAgICBvblJlc3RhcnQ6ICgpID0+IHRoaXMucmVzZXRHYW1lKCksXG4gICAgICBvbkNvbnRpbnVlU2FuZGJveDogKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5zYW5kYm94QWZ0ZXJXaW4gPSB0cnVlO1xuICAgICAgICB0aGlzLnNpbS5vdXRjb21lID0gJ25vbmUnO1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgICAgdGhpcy5zY2VuZT8uc2V0UGxheWluZyh0cnVlKTtcbiAgICAgICAgdGhpcy5zeW5jV2luZG93SGFuZGxlKCk7XG4gICAgICB9LFxuICAgICAgb25Nb2RhbFVpQ2xpY2s6ICgpID0+IHRoaXMuc291bmQucGxheVNmeCgndWknLCAwLjUpLFxuICAgIH0pO1xuXG4gICAgdGhpcy51aS5zZXRNdXRlZExhYmVsKHRoaXMuc291bmQuaXNNdXRlZCgpKTtcbiAgICB2b2lkIHRoaXMuc291bmQucHJlbG9hZCgpO1xuXG4gICAgdGhpcy5ldmVudHNCdXMub24oJ3NjZW5lLXJlYWR5JywgKHNjZW5lOiBHYW1lU2NlbmUpID0+IHtcbiAgICAgIHRoaXMuc2NlbmUgPSBzY2VuZTtcbiAgICAgIHRoaXMuc2NlbmUuc2V0UGxheWluZyh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKTtcbiAgICAgIHRoaXMuc2NlbmUuc2V0U2VsZWN0ZWRUb29sKHRoaXMuc2VsZWN0ZWRUb29sKTtcbiAgICAgIHRoaXMuc3luY1R1dG9yaWFsVmlzdWFscygpO1xuICAgICAgdGhpcy5zeW5jV2luZG93SGFuZGxlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmV2ZW50c0J1cy5vbignaG92ZXItY2VsbCcsIChjZWxsKSA9PiB7XG4gICAgICB0aGlzLnVpLnVwZGF0ZUhvdmVyVG9vbHRpcChjZWxsLCB0aGlzLnNlbGVjdGVkVG9vbCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmV2ZW50c0J1cy5vbigndGlsZS1jbGlja2VkJywgKHBvczogeyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfSkgPT4ge1xuICAgICAgdGhpcy5wbGFjZVRpbGUocG9zLmNvbCwgcG9zLnJvdyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmluaXRQaGFzZXIoKTtcbiAgICB0aGlzLnJlZ2lzdGVyV2luZG93SGFuZGxlKCk7XG4gICAgdGhpcy5iaW5kS2V5Ym9hcmRTaG9ydGN1dHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdFBoYXNlcigpOiB2b2lkIHtcbiAgICBjb25zdCBwYXJlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1yb290JykhO1xuICAgIGNvbnN0IGdhbWVTY2VuZSA9IG5ldyBHYW1lU2NlbmUoKTtcblxuICAgIHRoaXMucGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICAgIHBhcmVudCxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzEwMmEyZScsXG4gICAgICByZW5kZXI6IHtcbiAgICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICB9LFxuICAgICAgc2NhbGU6IHtcbiAgICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICAgIH0sXG4gICAgICBjYWxsYmFja3M6IHtcbiAgICAgICAgcG9zdEJvb3Q6IGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdCxcbiAgICAgIH0sXG4gICAgICBzY2VuZTogW2dhbWVTY2VuZV0sXG4gICAgfSk7XG5cbiAgICB0aGlzLnBoYXNlckdhbWUuc2NlbmUuc3RhcnQoJ0dhbWVTY2VuZScsIHtcbiAgICAgIHNpbTogdGhpcy5zaW0sXG4gICAgICBldmVudHNCdXM6IHRoaXMuZXZlbnRzQnVzLFxuICAgIH0pO1xuXG4gICAgLy8gR3VhcmQgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgICB0aGlzLnBoYXNlckdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEtleWJvYXJkU2hvcnRjdXRzKCk6IHZvaWQge1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgaWYgKGUua2V5ID09PSAnMScpIHRoaXMuc2VsZWN0VG9vbCgnY2hpbmFtcGEnKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMicpIHRoaXMuc2VsZWN0VG9vbCgnY2FuYWwnKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMycpIHRoaXMuc2VsZWN0VG9vbCgnYXF1ZWR1Y3QnKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnNCcpIHRoaXMuc2VsZWN0VG9vbCgnZGlrZScpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICc1JykgdGhpcy5zZWxlY3RUb29sKCdjYXVzZXdheScpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICc2JyB8fCBlLmtleSA9PT0gJ3gnIHx8IGUua2V5ID09PSAnWCcpIHRoaXMuc2VsZWN0VG9vbCgnY2xlYXInKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnICcgfHwgZS5rZXkgPT09ICdFbnRlcicpIHtcbiAgICAgICAgaWYgKHRoaXMudHV0b3JpYWxBY3RpdmUgJiYgdGhpcy50dXRvcmlhbFN0ZXAgPT09IDApIHtcbiAgICAgICAgICB0aGlzLmFkdmFuY2VUdXRvcmlhbE1hbnVhbCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3VpJywgMC42KTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnVpLnNob3dHYW1lcGxheSgpO1xuICAgIHRoaXMudWkudXBkYXRlTWV0cmljcyh0aGlzLnNpbSk7XG4gICAgdGhpcy51aS5zZXRTZWxlY3RlZFRvb2wodGhpcy5zZWxlY3RlZFRvb2wpO1xuICAgIHRoaXMuc2NlbmU/LnNldFBsYXlpbmcodHJ1ZSk7XG4gICAgdGhpcy5zeW5jVHV0b3JpYWxWaXN1YWxzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93SGFuZGxlKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc291bmQucGxheVNmeCgndWknLCAwLjU1KTtcbiAgICB0aGlzLnNpbS5yZXNldCgpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc2VsZWN0ZWRUb29sID0gJ2NoaW5hbXBhJztcbiAgICB0aGlzLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50dXRvcmlhbFN0ZXAgPSA0O1xuICAgIHRoaXMudWkuc2hvd0dhbWVwbGF5KCk7XG4gICAgdGhpcy51aS5zZXRTZWxlY3RlZFRvb2wodGhpcy5zZWxlY3RlZFRvb2wpO1xuICAgIHRoaXMudWkudXBkYXRlTWV0cmljcyh0aGlzLnNpbSk7XG4gICAgdGhpcy51aS51cGRhdGVUdXRvcmlhbChmYWxzZSwgNCk7XG4gICAgdGhpcy5zY2VuZT8uc2V0UGxheWluZyh0cnVlKTtcbiAgICB0aGlzLnNjZW5lPy5zZXRTZWxlY3RlZFRvb2wodGhpcy5zZWxlY3RlZFRvb2wpO1xuICAgIHRoaXMuc2NlbmU/LnNldFR1dG9yaWFsSGlnaGxpZ2h0Q2VsbChudWxsKTtcbiAgICB0aGlzLnNjZW5lPy5zeW5jR3JpZFZpc3VhbHMoKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RUb29sKHRvb2w6IFRvb2xJZCk6IHZvaWQge1xuICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3VpJywgMC41KTtcbiAgICB0aGlzLnNlbGVjdGVkVG9vbCA9IHRvb2w7XG4gICAgdGhpcy51aS5zZXRTZWxlY3RlZFRvb2wodG9vbCk7XG4gICAgdGhpcy5zY2VuZT8uc2V0U2VsZWN0ZWRUb29sKHRvb2wpO1xuXG4gICAgLy8gVHJpZ2dlciBhdXRvbWF0aWMgSy0xMiBjb25jZXB0IHBvcHVwIHdoZW4gcGxheWVyIGZpcnN0IHNlbGVjdHMgYWR2YW5jZWQgdG9vbHNcbiAgICBpZiAoXG4gICAgICAodG9vbCA9PT0gJ2FxdWVkdWN0JyB8fCB0b29sID09PSAnZGlrZScgfHwgdG9vbCA9PT0gJ2NhdXNld2F5JykgJiZcbiAgICAgICF0aGlzLnNob3duUG9wdXBzLmhhcyh0b29sKVxuICAgICkge1xuICAgICAgdGhpcy5zaG93blBvcHVwcy5hZGQodG9vbCk7XG4gICAgICB0aGlzLnNpbS51bmxvY2tlZENvbmNlcHRzLmFkZCh0b29sKTtcbiAgICAgIHRoaXMudWkuZW5xdWV1ZUNvbmNlcHRQb3B1cCh0b29sKTtcbiAgICAgIHRoaXMudWkudXBkYXRlTWV0cmljcyh0aGlzLnNpbSk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jV2luZG93SGFuZGxlKCk7XG4gIH1cblxuICBwdWJsaWMgcGxhY2VUaWxlKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgY29uc3QgcmVzdWx0ID0gdGhpcy5zaW0uYXBwbHlUb29sKHRoaXMuc2VsZWN0ZWRUb29sLCBjb2wsIHJvdyk7XG4gICAgaWYgKCFyZXN1bHQuY2hhbmdlZCkge1xuICAgICAgaWYgKHJlc3VsdC5yZWFzb24pIHtcbiAgICAgICAgdGhpcy5zY2VuZT8uc3Bhd25UaWxlRmVlZGJhY2soY29sLCByb3csICdCbG9ja2VkJywgJyNmZjhlNzInKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBQbGF5IHRhaWxvcmVkIHNvdW5kIGVmZmVjdCAmIGZsb2F0aW5nIGZlZWRiYWNrXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRUb29sID09PSAnY2xlYXInKSB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2RlbW9saXNoJywgMC42KTtcbiAgICAgIHRoaXMuc2NlbmU/LnNwYXduVGlsZUZlZWRiYWNrKGNvbCwgcm93LCBgKyR7cmVzdWx0LnJlZnVuZCA/PyAwfSBKYWRlYCwgJyNmMmQwNmInKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc2VsZWN0ZWRUb29sID09PSAnY2FuYWwnIHx8IHRoaXMuc2VsZWN0ZWRUb29sID09PSAnYXF1ZWR1Y3QnKSB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3dhdGVyJywgMC42NSk7XG4gICAgICB0aGlzLnNjZW5lPy5zcGF3blRpbGVGZWVkYmFjayhcbiAgICAgICAgY29sLFxuICAgICAgICByb3csXG4gICAgICAgIHRoaXMuc2VsZWN0ZWRUb29sID09PSAnY2FuYWwnID8gJ0NhbmFsIScgOiAnQXF1ZWR1Y3QhJyxcbiAgICAgICAgJyM1Y2U2ZGYnLFxuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKHJlc3VsdC50b2dnbGVkQnJpZGdlKSB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3VpJywgMC41NSk7XG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5zaW0uZ2V0Q2VsbChjb2wsIHJvdyk7XG4gICAgICB0aGlzLnNjZW5lPy5zcGF3blRpbGVGZWVkYmFjayhcbiAgICAgICAgY29sLFxuICAgICAgICByb3csXG4gICAgICAgIGNlbGw/LmRyYXdicmlkZ2VPcGVuID8gJ0JyaWRnZSBPcGVuJyA6ICdCcmlkZ2UgQ2xvc2VkJyxcbiAgICAgICAgJyNmMmQwNmInLFxuICAgICAgKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdwbGFjZScsIDAuNjUpO1xuICAgICAgY29uc3QgbGFiZWwgPVxuICAgICAgICB0aGlzLnNlbGVjdGVkVG9vbCA9PT0gJ2NoaW5hbXBhJ1xuICAgICAgICAgID8gJytDaGluYW1wYSdcbiAgICAgICAgICA6IHRoaXMuc2VsZWN0ZWRUb29sID09PSAnZGlrZSdcbiAgICAgICAgICAgID8gJytTYWx0IERpa2UnXG4gICAgICAgICAgICA6ICcrQ2F1c2V3YXknO1xuICAgICAgdGhpcy5zY2VuZT8uc3Bhd25UaWxlRmVlZGJhY2soY29sLCByb3csIGxhYmVsLCAnIzZkZTA5ZicpO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGlmIGFueSBjaGluYW1wYSBqdXN0IGdvdCBzYWxpbml6ZWQgLT4gdHJpZ2dlciBTYWxpbml6YXRpb24gY29uY2VwdCBwb3B1cFxuICAgIGlmICh0aGlzLnNpbS5tZXRyaWNzLnNhbGluaXplZENvdW50ID4gMCAmJiAhdGhpcy5zaG93blBvcHVwcy5oYXMoJ3NhbGluaXphdGlvbicpKSB7XG4gICAgICB0aGlzLnNob3duUG9wdXBzLmFkZCgnc2FsaW5pemF0aW9uJyk7XG4gICAgICB0aGlzLnNpbS51bmxvY2tlZENvbmNlcHRzLmFkZCgnc2FsaW5pemF0aW9uJyk7XG4gICAgICB0aGlzLnVpLmVucXVldWVDb25jZXB0UG9wdXAoJ3NhbGluaXphdGlvbicpO1xuICAgIH1cblxuICAgIC8vIEFkdmFuY2UgaW50ZXJhY3RpdmUgdHV0b3JpYWwgc3RlcHMgY2xlYW5seVxuICAgIGlmICh0aGlzLnR1dG9yaWFsQWN0aXZlKSB7XG4gICAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDEgJiYgdGhpcy5zZWxlY3RlZFRvb2wgPT09ICdjaGluYW1wYScpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAyO1xuICAgICAgICB0aGlzLnNlbGVjdFRvb2woJ2NhbmFsJyk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAyICYmIHRoaXMuc2VsZWN0ZWRUb29sID09PSAnY2FuYWwnKSB7XG4gICAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMztcbiAgICAgIH1cbiAgICAgIHRoaXMuc3luY1R1dG9yaWFsVmlzdWFscygpO1xuICAgIH1cblxuICAgIHRoaXMuc2NlbmU/LnN5bmNHcmlkVmlzdWFscygpO1xuICAgIHRoaXMudWkudXBkYXRlTWV0cmljcyh0aGlzLnNpbSk7XG4gICAgdGhpcy5zeW5jV2luZG93SGFuZGxlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVNlYXNvbigpOiBTZWFzb25SZXBvcnQgfCBudWxsIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIG51bGw7XG4gICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgY29uc3QgcmVwb3J0ID0gdGhpcy5zaW0uYWR2YW5jZVNlYXNvbigpO1xuXG4gICAgaWYgKHJlcG9ydC5mbG9vZFN1cmdlZCkge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdmbG9vZCcsIDAuNzIpO1xuICAgICAgdGhpcy5zY2VuZT8udHJpZ2dlckZsb29kV2F2ZUZ4KHJlcG9ydC5mbG9vZEJsb2NrZWQpO1xuICAgICAgaWYgKCF0aGlzLnNob3duUG9wdXBzLmhhcygnZmxvb2Rfc3VyZ2UnKSkge1xuICAgICAgICB0aGlzLnNob3duUG9wdXBzLmFkZCgnZmxvb2Rfc3VyZ2UnKTtcbiAgICAgICAgdGhpcy5zaW0udW5sb2NrZWRDb25jZXB0cy5hZGQoJ2Zsb29kX3N1cmdlJyk7XG4gICAgICAgIHRoaXMudWkuZW5xdWV1ZUNvbmNlcHRQb3B1cCgnZmxvb2Rfc3VyZ2UnKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdzZWFzb24nLCAwLjY4KTtcbiAgICAgIGlmICh0aGlzLnNpbS5tZXRyaWNzLmNvbm5lY3RlZENoaW5hbXBhcyA+IDApIHtcbiAgICAgICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4gdGhpcy5zb3VuZC5wbGF5U2Z4KCdjYW5vZScsIDAuNSksIDI0MCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxBY3RpdmUgJiYgdGhpcy50dXRvcmlhbFN0ZXAgPT09IDMpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gNDtcbiAgICAgIHRoaXMuc3luY1R1dG9yaWFsVmlzdWFscygpO1xuICAgIH1cblxuICAgIHRoaXMuc2NlbmU/LnN5bmNHcmlkVmlzdWFscygpO1xuICAgIHRoaXMudWkudXBkYXRlTWV0cmljcyh0aGlzLnNpbSk7XG4gICAgdGhpcy51aS5zaG93U2Vhc29uVG9hc3QocmVwb3J0KTtcblxuICAgIGlmICh0aGlzLnNpbS5vdXRjb21lID09PSAndmljdG9yeScgfHwgdGhpcy5zaW0ub3V0Y29tZSA9PT0gJ2RlZmVhdCcpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc2NlbmU/LnNldFBsYXlpbmcoZmFsc2UpO1xuICAgICAgaWYgKHRoaXMuc2ltLm91dGNvbWUgPT09ICd2aWN0b3J5Jykge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3ZpY3RvcnknLCAwLjc1KTtcbiAgICAgIH1cbiAgICAgIHRoaXMudWkuc2hvd0VuZGdhbWUodGhpcy5zaW0ub3V0Y29tZSwgdGhpcy5zaW0pO1xuICAgIH1cblxuICAgIHRoaXMuc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgIHJldHVybiByZXBvcnQ7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVR1dG9yaWFsTWFudWFsKCk6IHZvaWQge1xuICAgIHRoaXMuc291bmQucGxheVNmeCgndWknLCAwLjUpO1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMCkge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAxO1xuICAgICAgdGhpcy5zZWxlY3RUb29sKCdjaGluYW1wYScpO1xuICAgICAgdGhpcy5zeW5jVHV0b3JpYWxWaXN1YWxzKCk7XG4gICAgICB0aGlzLnN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2tpcFR1dG9yaWFsKCk6IHZvaWQge1xuICAgIHRoaXMuc291bmQucGxheVNmeCgndWknLCAwLjUpO1xuICAgIHRoaXMudHV0b3JpYWxBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDQ7XG4gICAgdGhpcy5zeW5jVHV0b3JpYWxWaXN1YWxzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93SGFuZGxlKCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNUdXRvcmlhbFZpc3VhbHMoKTogdm9pZCB7XG4gICAgdGhpcy51aS51cGRhdGVUdXRvcmlhbCh0aGlzLnR1dG9yaWFsQWN0aXZlLCB0aGlzLnR1dG9yaWFsU3RlcCk7XG4gICAgaWYgKCF0aGlzLnNjZW5lKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnR1dG9yaWFsQWN0aXZlKSB7XG4gICAgICB0aGlzLnNjZW5lLnNldFR1dG9yaWFsSGlnaGxpZ2h0Q2VsbChudWxsKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxKSB7XG4gICAgICB0aGlzLnNjZW5lLnNldFR1dG9yaWFsSGlnaGxpZ2h0Q2VsbCh7IGNvbDogMywgcm93OiA0IH0pO1xuICAgIH0gZWxzZSBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHtcbiAgICAgIHRoaXMuc2NlbmUuc2V0VHV0b3JpYWxIaWdobGlnaHRDZWxsKHsgY29sOiA0LCByb3c6IDMgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2NlbmUuc2V0VHV0b3JpYWxIaWdobGlnaHRDZWxsKG51bGwpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0U25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgb3V0Y29tZTogdGhpcy5zaW0ub3V0Y29tZSxcbiAgICAgIHNjb3JlOiB0aGlzLnNpbS5tZXRyaWNzLnNjb3JlLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGgucm91bmQoKDEwMCAtIHRoaXMuc2ltLm1ldHJpY3MuZmxvb2REYW1hZ2UpIC8gMjUpKSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBzZWxlY3RlZFRvb2w6IHRoaXMuc2VsZWN0ZWRUb29sLFxuICAgICAgICB0dXRvcmlhbFN0ZXA6IHRoaXMudHV0b3JpYWxTdGVwLFxuICAgICAgICB0dXRvcmlhbEFjdGl2ZTogdGhpcy50dXRvcmlhbEFjdGl2ZSxcbiAgICAgIH0sXG4gICAgICBtZXRyaWNzOiB7IC4uLnRoaXMuc2ltLm1ldHJpY3MgfSxcbiAgICAgIHVubG9ja2VkQ29uY2VwdHM6IEFycmF5LmZyb20odGhpcy5zaW0udW5sb2NrZWRDb25jZXB0cyksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZTogdGhpcy5nZXRTbmFwc2hvdCgpLFxuICAgICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuc2NlbmU/LnN0ZXBTaW0oZHQpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgICAgfSxcbiAgICAgIHBhdXNlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5waGFzZXJHYW1lLnNjZW5lLnBhdXNlKCdHYW1lU2NlbmUnKTtcbiAgICAgIH0sXG4gICAgICByZXN1bWU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5waGFzZXJHYW1lLnNjZW5lLnJlc3VtZSgnR2FtZVNjZW5lJyk7XG4gICAgICB9LFxuICAgICAgc3RhcnRHYW1lOiAoKSA9PiB0aGlzLnN0YXJ0R2FtZSgpLFxuICAgICAgc2VsZWN0VG9vbDogKHRvb2w6IFRvb2xJZCkgPT4gdGhpcy5zZWxlY3RUb29sKHRvb2wpLFxuICAgICAgcGxhY2VUaWxlOiAoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKSA9PiB0aGlzLnBsYWNlVGlsZShjb2wsIHJvdyksXG4gICAgICBhZHZhbmNlU2Vhc29uOiAoKSA9PiB0aGlzLmFkdmFuY2VTZWFzb24oKSxcbiAgICAgIHNraXBUdXRvcmlhbDogKCkgPT4gdGhpcy5za2lwVHV0b3JpYWwoKSxcbiAgICAgIHJlc2V0R2FtZTogKCkgPT4gdGhpcy5yZXNldEdhbWUoKSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV2luZG93SGFuZGxlKCk6IHZvaWQge1xuICAgIGlmICh3aW5kb3cuZ2FtZSkge1xuICAgICAgd2luZG93LmdhbWUuc3RhdGUgPSB0aGlzLmdldFNuYXBzaG90KCk7XG4gICAgfVxuICB9XG59XG5cbmRvY3VtZW50LmZvbnRzLnJlYWR5LmZpbmFsbHkoKCkgPT4ge1xuICBuZXcgVGVub2NodGl0bGFuQXBwKCk7XG59KTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBTb3VuZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzIsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3Rlbm9jaHRpdGxhbl93YXRlcndvcmtzX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fdGV4Y29jby5tcDMnLFxuICAgICAgcGxhY2U6ICdhc3NldHMvYXVkaW8vc2Z4X3BsYWNlLndhdicsXG4gICAgICB3YXRlcjogJ2Fzc2V0cy9hdWRpby9zZnhfd2F0ZXIud2F2JyxcbiAgICAgIGNhbm9lOiAnYXNzZXRzL2F1ZGlvL3NmeF9jYW5vZS53YXYnLFxuICAgICAgZmxvb2Q6ICdhc3NldHMvYXVkaW8vc2Z4X2Zsb29kLndhdicsXG4gICAgICBzZWFzb246ICdhc3NldHMvYXVkaW8vc2Z4X3NlYXNvbi53YXYnLFxuICAgICAgdWk6ICdhc3NldHMvYXVkaW8vc2Z4X3VpLndhdicsXG4gICAgICBkZW1vbGlzaDogJ2Fzc2V0cy9hdWRpby9zZnhfZGVtb2xpc2gud2F2JyxcbiAgICAgIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoXG4gICAgbmFtZTogJ3BsYWNlJyB8ICd3YXRlcicgfCAnY2Fub2UnIHwgJ2Zsb29kJyB8ICdzZWFzb24nIHwgJ3VpJyB8ICdkZW1vbGlzaCcgfCAndmljdG9yeScsXG4gICAgdm9sdW1lID0gMC42NSxcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngobmFtZSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNSB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgaWYgKCFtdXRlZCAmJiB0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogMjUwIH0pO1xuICAgIH1cbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENvbmNlcHRJZCwgVG9vbElkLCBUdXRvcmlhbFN0ZXBEZWYgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBDb25jZXB0RW50cnkge1xuICBpZDogQ29uY2VwdElkO1xuICB0aXRsZTogc3RyaW5nO1xuICBjYXRlZ29yeTogc3RyaW5nO1xuICBwbGFpbkxhbmd1YWdlOiBzdHJpbmc7XG4gIHJlYWxXb3JsZENvbm5lY3Rpb246IHN0cmluZztcbiAgZ2FtZVJ1bGU6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRPT0xfQ09TVFM6IFJlY29yZDxUb29sSWQsIG51bWJlcj4gPSB7XG4gIGNoaW5hbXBhOiAxNSxcbiAgY2FuYWw6IDgsXG4gIGFxdWVkdWN0OiAxOCxcbiAgZGlrZTogMTYsXG4gIGNhdXNld2F5OiAxNCxcbiAgY2xlYXI6IDAsXG59O1xuXG5leHBvcnQgY29uc3QgVE9PTF9MQUJFTFM6IFJlY29yZDxUb29sSWQsIHN0cmluZz4gPSB7XG4gIGNoaW5hbXBhOiAnQ2hpbmFtcGEgR2FyZGVuJyxcbiAgY2FuYWw6ICdDYW5vZSBDYW5hbCcsXG4gIGFxdWVkdWN0OiAnRnJlc2h3YXRlciBBcXVlZHVjdCcsXG4gIGRpa2U6ICdTYWx0d2F0ZXIgRGlrZScsXG4gIGNhdXNld2F5OiAnUmVtb3ZhYmxlIENhdXNld2F5JyxcbiAgY2xlYXI6ICdDbGVhciBUaWxlJyxcbn07XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUUzogUmVjb3JkPENvbmNlcHRJZCwgQ29uY2VwdEVudHJ5PiA9IHtcbiAgY2hpbmFtcGE6IHtcbiAgICBpZDogJ2NoaW5hbXBhJyxcbiAgICB0aXRsZTogJ0NoaW5hbXBhIChGbG9hdGluZyBHYXJkZW4pJyxcbiAgICBjYXRlZ29yeTogJ1N1c3RhaW5hYmxlIEFncmljdWx0dXJlJyxcbiAgICBwbGFpbkxhbmd1YWdlOlxuICAgICAgJ0EgY2hpbmFtcGEgaXMgYSBtYW4tbWFkZSBnYXJkZW4gaXNsYW5kIGJ1aWx0IGluIHNoYWxsb3cgbGFrZSB3YXRlci4gQnVpbGRlcnMgd2VhdmUgc3R1cmR5IHJlZWQgZmVuY2VzLCBsYXllciBmZXJ0aWxlIGxha2UgbXVkIGluc2lkZSwgYW5kIHBsYW50IHNsZW5kZXIgQWh1ZWpvdGUgd2lsbG93IHRyZWVzIGFsb25nIHRoZSBlZGdlcyBzbyB0aGVpciByb290cyBsb2NrIHRoZSBzb2lsIGZpcm1seSBpbiBwbGFjZS4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246XG4gICAgICAnTW9kZXJuIGVuZ2luZWVycyBjb21wYXJlIGNoaW5hbXBhcyB0byBoeWRyb3BvbmljcyBhbmQgYWdyb2ZvcmVzdHJ5OiBwbGFudCByb290cyBkcmluayB3YXRlciBjb250aW51b3VzbHkgZnJvbSBiZWxvdyB3aGlsZSB0cmVlcyBwcmV2ZW50IGVyb3Npb24gYW5kIHNoZWx0ZXIgY3JvcHMuJyxcbiAgICBnYW1lUnVsZTpcbiAgICAgICdCdWlsZCBvbiBzaGFsbG93IGxha2UgdGlsZXMuIEJhc2UgeWllbGQgaXMgOCBGb29kLCBwbHVzICs0IEZvb2Qgd2hlbiBiZXNpZGUgYSBjb25uZWN0ZWQgQ2Fub2UgQ2FuYWwgYW5kICsyIGZvciBlYWNoIGV4dHJhIGFkamFjZW50IGNhbmFsLiBXYXRjaCBvdXQ6IGVhc3Rlcm4gc2FsdHdhdGVyIGRyb3BzIHlpZWxkIHRvIDAhJyxcbiAgfSxcbiAgY2FuYWw6IHtcbiAgICBpZDogJ2NhbmFsJyxcbiAgICB0aXRsZTogJ0Nhbm9lIENhbmFsIE5ldHdvcmsnLFxuICAgIGNhdGVnb3J5OiAnV2F0ZXJ3YXlzICYgTG9naXN0aWNzJyxcbiAgICBwbGFpbkxhbmd1YWdlOlxuICAgICAgJ0NhbmFscyBhcmUgY2xlYXIgdHVycXVvaXNlIHdhdGVyIGNoYW5uZWxzIGR1ZyBiZXR3ZWVuIGdhcmRlbiBpc2xhbmRzLiBUaGV5IGNpcmN1bGF0ZSBmcmVzaCB3YXRlciBhcm91bmQgY3JvcCByb290cyBhbmQgYWN0IGxpa2UgbGlxdWlkIHN0cmVldHMgZm9yIHdvb2RlbiBkdWdvdXQgY2Fub2VzLicsXG4gICAgcmVhbFdvcmxkQ29ubmVjdGlvbjpcbiAgICAgICdUb2RheSwgaXJyaWdhdGlvbiBjYW5hbHMgZmVlZCBmYXJtbGFuZCB3b3JsZHdpZGUgYW5kIHVyYmFuIHdhdGVyd2F5IG5ldHdvcmtzIG1vdmUgaGVhdnkgY2FyZ28gdXNpbmcgZmFyIGxlc3MgZW5lcmd5IHRoYW4gdHJ1Y2tzIG9uIGhpZ2h3YXlzLicsXG4gICAgZ2FtZVJ1bGU6XG4gICAgICAnQ29ubmVjdCBDYW5vZSBDYW5hbHMgZnJvbSB0aGUgQ2VudHJhbCBJc2xhbmQgUGxhemEgdG8geW91ciBDaGluYW1wYXMuIENvbm5lY3RlZCBDaGluYW1wYXMgZ2V0IGEgYmlnIGhhcnZlc3QgYm9udXMgYW5kIGxhdW5jaCB0cmFkaW5nIGNhbm9lcyB0aGF0IGRlbGl2ZXIgZm9vZCB0byB0aGUgY2l0eSEnLFxuICB9LFxuICBhcXVlZHVjdDoge1xuICAgIGlkOiAnYXF1ZWR1Y3QnLFxuICAgIHRpdGxlOiAnSGlnaGxhbmQgRnJlc2h3YXRlciBBcXVlZHVjdCcsXG4gICAgY2F0ZWdvcnk6ICdNdW5pY2lwYWwgV2F0ZXIgU3VwcGx5JyxcbiAgICBwbGFpbkxhbmd1YWdlOlxuICAgICAgJ0JlY2F1c2UgTGFrZSBUZXhjb2NvIHdhcyBzaGFsbG93IGFuZCBwYXJ0bHkgc2FsdHksIHBsYW5uZXJzIGJ1aWx0IHJhaXNlZCBsaW1lc3RvbmUgd2F0ZXIgY2hhbm5lbHMgZnJvbSBjbGVhbiBtb3VudGFpbiBzcHJpbmdzIG9uIHRoZSB3ZXN0ZXJuIHNob3JlIHN0cmFpZ2h0IGludG8gdGhlIGlzbGFuZCBjaXR5LicsXG4gICAgcmVhbFdvcmxkQ29ubmVjdGlvbjpcbiAgICAgICdNb2Rlcm4gY2l0aWVzIHN0aWxsIHJlbHkgb24gZ3Jhdml0eS1mZWQgYXF1ZWR1Y3RzIGFuZCB3YXRlciBtYWlucyB0byBicmluZyBjbGVhbiBkcmlua2luZyB3YXRlciBmcm9tIGRpc3RhbnQgcmVzZXJ2b2lycyBhbmQgYXF1aWZlcnMgaW50byBob21lcy4nLFxuICAgIGdhbWVSdWxlOlxuICAgICAgJ0J1aWxkIGEgY2hhaW4gb2YgQXF1ZWR1Y3QgdGlsZXMgc3RhcnRpbmcgZnJvbSB0aGUgc3BhcmtsaW5nIHdlc3Rlcm4gSGlnaGxhbmQgU3ByaW5ncyAobGVmdCBlZGdlKSB0byB0aGUgQ2VudHJhbCBJc2xhbmQgUGxhemEuIEJvb3N0cyBGcmVzaHdhdGVyIFN1cHBseSBwYXN0IDc1JSBhbmQgcmVmcmVzaGVzIG5lYXJieSB0aWxlcyEnLFxuICB9LFxuICBkaWtlOiB7XG4gICAgaWQ6ICdkaWtlJyxcbiAgICB0aXRsZTogJ0dyZWF0IFNhbHR3YXRlciBEaWtlJyxcbiAgICBjYXRlZ29yeTogJ0Zsb29kICYgU2FsaW5pdHkgQ29udHJvbCcsXG4gICAgcGxhaW5MYW5ndWFnZTpcbiAgICAgICdMYWtlIFRleGNvY28gaGFkIGZyZXNod2F0ZXIgc3ByaW5ncyBpbiB0aGUgd2VzdCBhbmQgc2FsdHkgYnJhY2tpc2ggd2F0ZXIgaW4gdGhlIGVhc3QuIFBsYW5uZXJzIGVuZ2luZWVyZWQgYSBtYXNzaXZlIHN0b25lLWFuZC1lYXJ0aCBiYXJyaWVyIHdpdGggd29vZGVuIHNsdWljZSBnYXRlcyBhY3Jvc3MgdGhlIGxha2UgdG8gc2VwYXJhdGUgdGhlIHR3byB3YXRlcnMuJyxcbiAgICByZWFsV29ybGRDb25uZWN0aW9uOlxuICAgICAgJ1RoaXMgd29ya3MganVzdCBsaWtlIG1vZGVybiBsZXZlZXMsIHN0b3JtLXN1cmdlIGJhcnJpZXJzLCBhbmQgc2VhIHdhbGxzIChzdWNoIGFzIHRoZSBOZXRoZXJsYW5kcyBEZWx0YSBXb3JrcykgdGhhdCBwcm90ZWN0IGNvYXN0YWwgY2l0aWVzIGZyb20gc2FsdHkgb2NlYW4gdGlkZXMgYW5kIGh1cnJpY2FuZSBmbG9vZHMuJyxcbiAgICBnYW1lUnVsZTpcbiAgICAgICdQbGFjZSBTYWx0d2F0ZXIgRGlrZXMgYWxvbmcgdGhlIGdvbGRlbiBlYXN0ZXJuIGJvdW5kYXJ5IGxpbmUgKGNvbHVtbiAxMCkuIFNlYWxpbmcgdGhpcyB3YWxsIGJsb2NrcyBzYWx0d2F0ZXIgZnJvbSBydWluaW5nIHlvdXIgY3JvcHMgYW5kIHNoaWVsZHMgdGhlIGNpdHkgZHVyaW5nIFJhaW55IFNlYXNvbiBGbG9vZCBTdXJnZXMhJyxcbiAgfSxcbiAgY2F1c2V3YXk6IHtcbiAgICBpZDogJ2NhdXNld2F5JyxcbiAgICB0aXRsZTogJ1JlbW92YWJsZSBDYXVzZXdheSAmIERyYXdicmlkZ2UnLFxuICAgIGNhdGVnb3J5OiAnUmVzaWxpZW50IFRyYW5zcG9ydGF0aW9uJyxcbiAgICBwbGFpbkxhbmd1YWdlOlxuICAgICAgJ0EgY2F1c2V3YXkgaXMgYSByYWlzZWQgc3RvbmUgcm9hZCBhY3Jvc3Mgc2hhbGxvdyB3YXRlciBjb25uZWN0aW5nIGFuIGlzbGFuZCB0byB0aGUgbWFpbmxhbmQuIEVuZ2luZWVycyBidWlsdCByZW1vdmFibGUgd29vZGVuIHRpbWJlciBicmlkZ2VzIGludG8gdGhlIHJvYWQgc28gY2Fub2VzIGNvdWxkIGdsaWRlIHVuZGVybmVhdGggYW5kIGZsb29kd2F0ZXJzIGNvdWxkIGVzY2FwZS4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246XG4gICAgICAnTW9kZXJuIGNpdmlsIGVuZ2luZWVycyBidWlsZCBiYXNjdWxlIGRyYXdicmlkZ2VzIGFuZCBlbGV2YXRlZCBmbG9vZC1yZXNpbGllbnQgY2F1c2V3YXlzIHNvIHJvYWRzIGRvIG5vdCBhY3QgbGlrZSBhY2NpZGVudGFsIGRhbXMgZHVyaW5nIGhlYXZ5IHN0b3Jtcy4nLFxuICAgIGdhbWVSdWxlOlxuICAgICAgJ0xpbmsgdGhlIHdlc3Rlcm4gTWFpbmxhbmQgU2hvcmUgKGxlZnQgZWRnZSkgdG8gdGhlIENlbnRyYWwgSXNsYW5kIFBsYXphLiBHcmFudHMgKzI1IEphZGUgcGVyIHNlYXNvbiBmcm9tIG1haW5sYW5kIHRyYWRlLCBsZXRzIGNhbm9lcyBwYXNzIHRocm91Z2gsIGFuZCBhZGRzICsxNSUgRmxvb2QgR3VhcmQgZHJhaW5hZ2UhJyxcbiAgfSxcbiAgZmxvb2Rfc3VyZ2U6IHtcbiAgICBpZDogJ2Zsb29kX3N1cmdlJyxcbiAgICB0aXRsZTogJ1JhaW55IFNlYXNvbiAmIEZsb29kIFN1cmdlJyxcbiAgICBjYXRlZ29yeTogJ0h5ZHJvbG9neSAmIEJhc2luIEZsb29kaW5nJyxcbiAgICBwbGFpbkxhbmd1YWdlOlxuICAgICAgJ0xha2UgVGV4Y29jbyBzaXRzIGluc2lkZSBhIGNsb3NlZCBtb3VudGFpbiB2YWxsZXkgd2l0aCBubyBvdXRsZXQgdG8gdGhlIG9jZWFuLiBEdXJpbmcgaGVhdnkgc3VtbWVyIHJhaW5zLCBydW5vZmYgcG91cnMgZG93biB0aGUgbW91bnRhaW5zIGFuZCBwdXNoZXMgc2FsdHkgZWFzdGVybiB3YXZlcyB0b3dhcmQgdGhlIGlzbGFuZC4nLFxuICAgIHJlYWxXb3JsZENvbm5lY3Rpb246XG4gICAgICAnSHlkcm9sb2dpc3RzIHN0dWR5IGNsb3NlZC1iYXNpbiBsYWtlcyBhbmQgdXJiYW4gZmxvb2RwbGFpbnMgdG9kYXkgdG8gZGVzaWduIHN0b3Jtd2F0ZXIgY2hhbm5lbHMsIHJldGVudGlvbiBiYXNpbnMsIGFuZCBsZXZlZXMgdGhhdCBhYnNvcmIgc2Vhc29uYWwgc3Rvcm0gc3VyZ2VzLicsXG4gICAgZ2FtZVJ1bGU6XG4gICAgICAnRXZlcnkgM3JkIHNlYXNvbiBicmluZ3MgYSBSYWlueSBTZWFzb24gRmxvb2QgU3VyZ2UhIEtlZXAgRmxvb2QgR3VhcmQgYXQgNzAlKyB1c2luZyBTYWx0d2F0ZXIgRGlrZXMgYW5kIFJlbW92YWJsZSBDYXVzZXdheXMgc28gdGhlIHN1cmdlIGlzIHNhZmVseSBkZWZsZWN0ZWQuJyxcbiAgfSxcbiAgc2FsaW5pemF0aW9uOiB7XG4gICAgaWQ6ICdzYWxpbml6YXRpb24nLFxuICAgIHRpdGxlOiAnU29pbCBTYWxpbml6YXRpb24nLFxuICAgIGNhdGVnb3J5OiAnU29pbCBTY2llbmNlJyxcbiAgICBwbGFpbkxhbmd1YWdlOlxuICAgICAgJ1doZW4gc2FsdHkgYnJhY2tpc2ggd2F0ZXIgc29ha3MgaW50byBnYXJkZW4gc29pbCwgZGlzc29sdmVkIHNhbHQgY3J5c3RhbHMgcHVsbCBtb2lzdHVyZSBhd2F5IGZyb20gcGxhbnQgcm9vdHMuIEV2ZW4gd2l0aCBwbGVudHkgb2Ygd2F0ZXIgYXJvdW5kLCBjcm9wcyBjYW5ub3QgZHJpbmsgYW5kIHdpdGhlciBhd2F5LicsXG4gICAgcmVhbFdvcmxkQ29ubmVjdGlvbjpcbiAgICAgICdGYXJtZXJzIGluIGRyeSBhbmQgY29hc3RhbCByZWdpb25zIHRvZGF5IHVzZSBmcmVzaHdhdGVyIGZsdXNoaW5nLCBkcmFpbmFnZSBjYW5hbHMsIGFuZCBzYWx0IGJhcnJpZXJzIHRvIHByZXZlbnQgc29pbCBzYWxpbml6YXRpb24gZnJvbSBydWluaW5nIGZhcm1sYW5kLicsXG4gICAgZ2FtZVJ1bGU6XG4gICAgICAnQW55IENoaW5hbXBhIHRvdWNoZWQgYnkgZWFzdGVybiBicmFja2lzaCB3YXRlciBzaG93cyBhIFNBTFQgd2FybmluZyBhbmQgcHJvZHVjZXMgMCBGb29kLiBTZWFsIHRoZSBlYXN0ZXJuIGJvdW5kYXJ5IHdpdGggU2FsdHdhdGVyIERpa2VzIG9yIGJ1ZmZlciBpdCB3aXRoIEFxdWVkdWN0IGZyZXNod2F0ZXIhJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TVEVQUzogVHV0b3JpYWxTdGVwRGVmW10gPSBbXG4gIHtcbiAgICBpZDogMCxcbiAgICB0aXRsZTogJ1dlbGNvbWUsIENoaWVmIEh5ZHJhdWxpYyBQbGFubmVyIScsXG4gICAgYm9keTogJ1Rlbm9jaHRpdGxhbiBzaXRzIG9uIGFuIGlzbGFuZCBpbiBMYWtlIFRleGNvY28uIFlvdXIgbWlzc2lvbjogZmVlZCAyMjAgY2l0aXplbnMsIHBpcGUgY2xlYW4gc3ByaW5nIHdhdGVyIGZyb20gdGhlIHdlc3QsIGFuZCBwcm90ZWN0IHRoZSBjaXR5IGZyb20gZWFzdGVybiBzYWx0d2F0ZXIgZmxvb2RzLicsXG4gICAgaGludDogJ0NsaWNrIENvbnRpbnVlIHRvIGJlZ2luIGJ1aWxkaW5nIHlvdXIgZmlyc3QgZmxvYXRpbmcgZ2FyZGVuLicsXG4gICAgbWFudWFsQ29udGludWU6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBpZDogMSxcbiAgICB0aXRsZTogJ1N0ZXAgMTogUGxhbnQgYSBDaGluYW1wYSBHYXJkZW4nLFxuICAgIGJvZHk6ICdDaGluYW1wYXMgYXJlIGZlcnRpbGUgZmxvYXRpbmcgZ2FyZGVucyBhbmNob3JlZCBieSB3aWxsb3cgdHJlZXMuIFNlbGVjdCBcIkNoaW5hbXBhXCIgYmVsb3cgYW5kIHRhcCBhIGdsb3dpbmcgc2hhbGxvdyBsYWtlIHRpbGUgbmVhciB0aGUgc3RhcnRlciBjYW5hbCAobmV4dCB0byB0aGUgY2VudHJhbCBwbGF6YSkuJyxcbiAgICBoaW50OiAnUGxhY2UgMSBDaGluYW1wYSBvbiB0aGUgc2hhbGxvdyBsYWtlLicsXG4gICAgaGlnaGxpZ2h0VG9vbDogJ2NoaW5hbXBhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAyLFxuICAgIHRpdGxlOiAnU3RlcCAyOiBDYXJ2ZSBhIENhbm9lIENhbmFsJyxcbiAgICBib2R5OiAnQ2FuYWxzIGlycmlnYXRlIHlvdXIgY3JvcHMgYW5kIGxldCBkdWdvdXQgY2Fub2VzIGNhcnJ5IG1haXplIHRvIHRoZSBjaXR5ISBTZWxlY3QgXCJDYW5vZSBDYW5hbFwiIGFuZCB0YXAgYSBzaGFsbG93IHRpbGUgdG91Y2hpbmcgYm90aCB5b3VyIENoaW5hbXBhIGFuZCB0aGUgY2l0eSBvciBzdGFydGVyIGNhbmFsLicsXG4gICAgaGludDogJ0Nvbm5lY3QgeW91ciBDaGluYW1wYSB0byB0aGUgY2l0eSB3aXRoIGEgQ2Fub2UgQ2FuYWwuJyxcbiAgICBoaWdobGlnaHRUb29sOiAnY2FuYWwnLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgdGl0bGU6ICdTdGVwIDM6IFJ1biBZb3VyIEZpcnN0IFNlYXNvbicsXG4gICAgYm9keTogJ0dyZWF0IHdvcmshIE5vdyBwcmVzcyBcIk5leHQgU2Vhc29uXCIgdG8gaGFydmVzdCB5b3VyIENoaW5hbXBhcywgZWFybiBKYWRlIGJ1ZGdldCwgYW5kIHdhdGNoIHlvdXIgcG9wdWxhdGlvbiBncm93LiBLZWVwIGFuIGV5ZSBvbiB0aGUgZWFzdGVybiBzYWx0eSB3YXRlciBiZWZvcmUgU2Vhc29uIDMhJyxcbiAgICBoaW50OiAnUHJlc3MgdGhlIE5leHQgU2Vhc29uIGJ1dHRvbiBvbiB0aGUgYm90dG9tIHJpZ2h0LicsXG4gICAgaGlnaGxpZ2h0U2Vhc29uQnRuOiB0cnVlLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgeyBUT09MX0NPU1RTIH0gZnJvbSAnLi9lZHVjYXRpb24nO1xuaW1wb3J0IHtcbiAgQ2Fub2VQYXRoLFxuICBDb25jZXB0SWQsXG4gIEdhbWVNZXRyaWNzLFxuICBHcmlkQ2VsbCxcbiAgU2Vhc29uUmVwb3J0LFxuICBTZWFzb25UeXBlLFxuICBUaWxlS2luZCxcbiAgVG9vbElkLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEdSSURfQ09MUyA9IDE0O1xuZXhwb3J0IGNvbnN0IEdSSURfUk9XUyA9IDEwO1xuZXhwb3J0IGNvbnN0IERJS0VfQ09MID0gMTA7XG5cbmV4cG9ydCBjb25zdCBHT0FMX1BPUCA9IDIyMDtcbmV4cG9ydCBjb25zdCBHT0FMX0ZPT0QgPSA1NTtcbmV4cG9ydCBjb25zdCBHT0FMX1dBVEVSID0gNzU7XG5cbmNvbnN0IERJUlMgPSBbXG4gIHsgZGM6IDEsIGRyOiAwIH0sXG4gIHsgZGM6IC0xLCBkcjogMCB9LFxuICB7IGRjOiAwLCBkcjogMSB9LFxuICB7IGRjOiAwLCBkcjogLTEgfSxcbl07XG5cbmV4cG9ydCBjbGFzcyBMYWtlU2ltdWxhdGlvbiB7XG4gIHB1YmxpYyBncmlkOiBHcmlkQ2VsbFtdW10gPSBbXTtcbiAgcHVibGljIG1ldHJpY3M6IEdhbWVNZXRyaWNzO1xuICBwdWJsaWMgY2Fub2VQYXRoczogQ2Fub2VQYXRoW10gPSBbXTtcbiAgcHVibGljIHVubG9ja2VkQ29uY2VwdHMgPSBuZXcgU2V0PENvbmNlcHRJZD4oWydjaGluYW1wYScsICdjYW5hbCddKTtcbiAgcHVibGljIG91dGNvbWU6ICdub25lJyB8ICd2aWN0b3J5JyB8ICdkZWZlYXQnID0gJ25vbmUnO1xuICBwdWJsaWMgc2FuZGJveEFmdGVyV2luID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZXRyaWNzID0gdGhpcy5jcmVhdGVJbml0aWFsTWV0cmljcygpO1xuICAgIHRoaXMucmVzZXQoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbE1ldHJpY3MoKTogR2FtZU1ldHJpY3Mge1xuICAgIHJldHVybiB7XG4gICAgICBmb29kWWllbGQ6IDAsXG4gICAgICBmcmVzaHdhdGVyUGN0OiA0MCxcbiAgICAgIGZsb29kUHJvdGVjdGlvblBjdDogMjAsXG4gICAgICBwb3B1bGF0aW9uOiAxMDAsXG4gICAgICBqYWRlOiAxNDAsXG4gICAgICBqYWRlSW5jb21lOiAzMCxcbiAgICAgIHNlYXNvbk51bWJlcjogMSxcbiAgICAgIHNlYXNvblR5cGU6ICdkcnknLFxuICAgICAgc3Vydml2ZWRGbG9vZFN1cmdlOiBmYWxzZSxcbiAgICAgIGZsb29kRGFtYWdlOiAwLFxuICAgICAgY2F1c2V3YXlDb25uZWN0ZWQ6IGZhbHNlLFxuICAgICAgYXF1ZWR1Y3RDb25uZWN0ZWQ6IGZhbHNlLFxuICAgICAgZGlrZUNvdmVyYWdlUGN0OiAwLFxuICAgICAgc2FsaW5pemVkQ291bnQ6IDAsXG4gICAgICBjb25uZWN0ZWRDaGluYW1wYXM6IDAsXG4gICAgICB0b3RhbENoaW5hbXBhczogMCxcbiAgICAgIHNjb3JlOiAxMDAsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldCgpOiB2b2lkIHtcbiAgICB0aGlzLm91dGNvbWUgPSAnbm9uZSc7XG4gICAgdGhpcy5zYW5kYm94QWZ0ZXJXaW4gPSBmYWxzZTtcbiAgICB0aGlzLm1ldHJpY3MgPSB0aGlzLmNyZWF0ZUluaXRpYWxNZXRyaWNzKCk7XG4gICAgdGhpcy51bmxvY2tlZENvbmNlcHRzID0gbmV3IFNldDxDb25jZXB0SWQ+KFsnY2hpbmFtcGEnLCAnY2FuYWwnXSk7XG4gICAgdGhpcy5ncmlkID0gW107XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBjb25zdCByb3c6IEdyaWRDZWxsW10gPSBbXTtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgbGV0IGJhc2VLaW5kOiBHcmlkQ2VsbFsnYmFzZUtpbmQnXSA9ICdzaGFsbG93JztcbiAgICAgICAgaWYgKGMgPT09IDApIHtcbiAgICAgICAgICBiYXNlS2luZCA9IHIgPT09IDQgfHwgciA9PT0gNSA/ICdzcHJpbmcnIDogJ3Nob3JlJztcbiAgICAgICAgfSBlbHNlIGlmIChjID49IDExKSB7XG4gICAgICAgICAgYmFzZUtpbmQgPSAnc2FsdHdhdGVyJztcbiAgICAgICAgfSBlbHNlIGlmICgoYyA9PT0gNSB8fCBjID09PSA2KSAmJiAociA9PT0gNCB8fCByID09PSA1KSkge1xuICAgICAgICAgIGJhc2VLaW5kID0gJ2NpdHknO1xuICAgICAgICB9XG5cbiAgICAgICAgbGV0IGtpbmQ6IFRpbGVLaW5kID0gYmFzZUtpbmQ7XG4gICAgICAgIC8vIFN0YXJ0ZXIgdHVycXVvaXNlIGNhbmFsIGJlc2lkZSB0aGUgd2VzdCBzaWRlIG9mIHRoZSBjZW50cmFsIHBsYXphXG4gICAgICAgIGlmIChjID09PSA0ICYmIChyID09PSA0IHx8IHIgPT09IDUpKSB7XG4gICAgICAgICAga2luZCA9ICdjYW5hbCc7XG4gICAgICAgIH1cblxuICAgICAgICByb3cucHVzaCh7XG4gICAgICAgICAgY29sOiBjLFxuICAgICAgICAgIHJvdzogcixcbiAgICAgICAgICBiYXNlS2luZCxcbiAgICAgICAgICBraW5kLFxuICAgICAgICAgIGlzRGlrZUxpbmU6IGMgPT09IERJS0VfQ09MLFxuICAgICAgICAgIHNhbGluaXplZDogZmFsc2UsXG4gICAgICAgICAgZnJlc2h3YXRlclJlYWNoOiBiYXNlS2luZCA9PT0gJ3NwcmluZycsXG4gICAgICAgICAgY29ubmVjdGVkQ2FuYWw6IGtpbmQgPT09ICdjYW5hbCcsXG4gICAgICAgICAgZm9vZFlpZWxkOiAwLFxuICAgICAgICAgIGRyYXdicmlkZ2VPcGVuOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZ3JpZC5wdXNoKHJvdyk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrKCk7XG4gIH1cblxuICBwdWJsaWMgaW5Cb3VuZHMoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIGNvbCA+PSAwICYmIGNvbCA8IEdSSURfQ09MUyAmJiByb3cgPj0gMCAmJiByb3cgPCBHUklEX1JPV1M7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q2VsbChjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiBHcmlkQ2VsbCB8IG51bGwge1xuICAgIGlmICghdGhpcy5pbkJvdW5kcyhjb2wsIHJvdykpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB0aGlzLmdyaWRbcm93XVtjb2xdO1xuICB9XG5cbiAgcHVibGljIGNhblBsYWNlKHRvb2w6IFRvb2xJZCwgY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogeyBvazogYm9vbGVhbjsgcmVhc29uPzogc3RyaW5nIH0ge1xuICAgIGNvbnN0IGNlbGwgPSB0aGlzLmdldENlbGwoY29sLCByb3cpO1xuICAgIGlmICghY2VsbCkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdPdXQgb2YgYm91bmRzLicgfTtcblxuICAgIGlmICh0b29sID09PSAnY2xlYXInKSB7XG4gICAgICBpZiAoY2VsbC5raW5kID09PSBjZWxsLmJhc2VLaW5kKSB7XG4gICAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTm90aGluZyBidWlsdCBvbiB0aGlzIHRpbGUuJyB9O1xuICAgICAgfVxuICAgICAgaWYgKGNlbGwuYmFzZUtpbmQgPT09ICdjaXR5JyB8fCBjZWxsLmJhc2VLaW5kID09PSAnc2hvcmUnIHx8IGNlbGwuYmFzZUtpbmQgPT09ICdzcHJpbmcnKSB7XG4gICAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnQ2Fubm90IGNsZWFyIG5hdHVyYWwgc2hvcmUgb3IgY2VudHJhbCBwbGF6YS4nIH07XG4gICAgICB9XG4gICAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICAgIH1cblxuICAgIGlmIChjZWxsLmJhc2VLaW5kID09PSAnY2l0eScpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnQ2VudHJhbCBUZW5vY2h0aXRsYW4gUGxhemEgY2Fubm90IGJlIHJlcGxhY2VkLicgfTtcbiAgICB9XG4gICAgaWYgKGNlbGwuYmFzZUtpbmQgPT09ICdzaG9yZScgfHwgY2VsbC5iYXNlS2luZCA9PT0gJ3NwcmluZycpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnQnVpbGQgb24gc2hhbGxvdyBMYWtlIFRleGNvY28gdGlsZXMgYWRqYWNlbnQgdG8gdGhlIHNob3JlLicgfTtcbiAgICB9XG4gICAgaWYgKGNlbGwuYmFzZUtpbmQgPT09ICdzYWx0d2F0ZXInKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0RlZXAgZWFzdGVybiBicmFja2lzaCBzYWx0d2F0ZXIgaXMgdG9vIGRlZXAgZm9yIGJ1aWxkaW5nLiBCdWlsZCBTYWx0IERpa2VzIG9uIHRoZSBnb2xkZW4gbGluZSEnIH07XG4gICAgfVxuICAgIGlmIChjZWxsLmtpbmQgPT09IHRvb2wpIHtcbiAgICAgIGlmICh0b29sID09PSAnY2F1c2V3YXknKSB7XG4gICAgICAgIHJldHVybiB7IG9rOiB0cnVlIH07IC8vIENsaWNraW5nIGV4aXN0aW5nIGNhdXNld2F5IHRvZ2dsZXMgZHJhd2JyaWRnZVxuICAgICAgfVxuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdBbHJlYWR5IGJ1aWx0IGhlcmUuJyB9O1xuICAgIH1cblxuICAgIGNvbnN0IGNvc3QgPSBUT09MX0NPU1RTW3Rvb2xdO1xuICAgIGlmICh0aGlzLm1ldHJpY3MuamFkZSA8IGNvc3QpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBgTmVlZCAke2Nvc3R9IEphZGUgKHlvdSBoYXZlICR7dGhpcy5tZXRyaWNzLmphZGV9KS4gQWR2YW5jZSBhIHNlYXNvbiB0byBlYXJuIG1vcmUuYCB9O1xuICAgIH1cblxuICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gIH1cblxuICBwdWJsaWMgYXBwbHlUb29sKFxuICAgIHRvb2w6IFRvb2xJZCxcbiAgICBjb2w6IG51bWJlcixcbiAgICByb3c6IG51bWJlcixcbiAgKTogeyBjaGFuZ2VkOiBib29sZWFuOyB0b2dnbGVkQnJpZGdlPzogYm9vbGVhbjsgcmVmdW5kPzogbnVtYmVyOyBjb3N0PzogbnVtYmVyOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgY29uc3QgY2hlY2sgPSB0aGlzLmNhblBsYWNlKHRvb2wsIGNvbCwgcm93KTtcbiAgICBpZiAoIWNoZWNrLm9rKSB7XG4gICAgICByZXR1cm4geyBjaGFuZ2VkOiBmYWxzZSwgcmVhc29uOiBjaGVjay5yZWFzb24gfTtcbiAgICB9XG5cbiAgICBjb25zdCBjZWxsID0gdGhpcy5ncmlkW3Jvd11bY29sXTtcblxuICAgIGlmICh0b29sID09PSAnY2xlYXInKSB7XG4gICAgICBjb25zdCBwcmV2S2luZCA9IGNlbGwua2luZDtcbiAgICAgIGNvbnN0IHByZXZDb3N0ID1cbiAgICAgICAgcHJldktpbmQgPT09ICdjaGluYW1wYScgfHxcbiAgICAgICAgcHJldktpbmQgPT09ICdjYW5hbCcgfHxcbiAgICAgICAgcHJldktpbmQgPT09ICdhcXVlZHVjdCcgfHxcbiAgICAgICAgcHJldktpbmQgPT09ICdkaWtlJyB8fFxuICAgICAgICBwcmV2S2luZCA9PT0gJ2NhdXNld2F5J1xuICAgICAgICAgID8gVE9PTF9DT1NUU1twcmV2S2luZF1cbiAgICAgICAgICA6IDA7XG4gICAgICBjb25zdCByZWZ1bmQgPSBNYXRoLmZsb29yKHByZXZDb3N0ICogMC41KTtcbiAgICAgIGNlbGwua2luZCA9IGNlbGwuYmFzZUtpbmQ7XG4gICAgICB0aGlzLm1ldHJpY3MuamFkZSArPSByZWZ1bmQ7XG4gICAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmsoKTtcbiAgICAgIHJldHVybiB7IGNoYW5nZWQ6IHRydWUsIHJlZnVuZCB9O1xuICAgIH1cblxuICAgIGlmICh0b29sID09PSAnY2F1c2V3YXknICYmIGNlbGwua2luZCA9PT0gJ2NhdXNld2F5Jykge1xuICAgICAgY2VsbC5kcmF3YnJpZGdlT3BlbiA9ICFjZWxsLmRyYXdicmlkZ2VPcGVuO1xuICAgICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrKCk7XG4gICAgICByZXR1cm4geyBjaGFuZ2VkOiB0cnVlLCB0b2dnbGVkQnJpZGdlOiB0cnVlIH07XG4gICAgfVxuXG4gICAgY29uc3QgY29zdCA9IFRPT0xfQ09TVFNbdG9vbF07XG4gICAgdGhpcy5tZXRyaWNzLmphZGUgLT0gY29zdDtcbiAgICBjZWxsLmtpbmQgPSB0b29sO1xuICAgIGlmICh0b29sID09PSAnY2F1c2V3YXknKSB7XG4gICAgICBjZWxsLmRyYXdicmlkZ2VPcGVuID0gdHJ1ZTtcbiAgICB9XG5cbiAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmsoKTtcbiAgICByZXR1cm4geyBjaGFuZ2VkOiB0cnVlLCBjb3N0IH07XG4gIH1cblxuICBwdWJsaWMgZ2V0U2Vhc29uVHlwZUZvck51bWJlcihzZWFzb25OdW06IG51bWJlcik6IFNlYXNvblR5cGUge1xuICAgIGlmIChzZWFzb25OdW0gJSA2ID09PSAwKSByZXR1cm4gJ21ham9yX2Zsb29kJztcbiAgICBpZiAoc2Vhc29uTnVtICUgMyA9PT0gMCkgcmV0dXJuICdyYWlueSc7XG4gICAgcmV0dXJuICdkcnknO1xuICB9XG5cbiAgcHVibGljIHJlY29tcHV0ZU5ldHdvcmsoc3VyZ2VEZXB0aE92ZXJyaWRlPzogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gMS4gUmVzZXQgZGVyaXZlZCBjZWxsIGZsYWdzXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCBjZWxsID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBjZWxsLnNhbGluaXplZCA9IGZhbHNlO1xuICAgICAgICBjZWxsLmZyZXNod2F0ZXJSZWFjaCA9IGNlbGwuYmFzZUtpbmQgPT09ICdzcHJpbmcnO1xuICAgICAgICBjZWxsLmNvbm5lY3RlZENhbmFsID0gZmFsc2U7XG4gICAgICAgIGNlbGwuZm9vZFlpZWxkID0gMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBGcmVzaHdhdGVyIEFxdWVkdWN0IEJGUyBmcm9tIHdlc3Rlcm4gSGlnaGxhbmQgU3ByaW5nc1xuICAgIGNvbnN0IGFxUXVldWU6IEFycmF5PHsgYzogbnVtYmVyOyByOiBudW1iZXIgfT4gPSBbXTtcbiAgICBjb25zdCBhcVZpc2l0ZWQgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBpZiAodGhpcy5ncmlkW3JdWzBdLmJhc2VLaW5kID09PSAnc3ByaW5nJykge1xuICAgICAgICBhcVF1ZXVlLnB1c2goeyBjOiAwLCByIH0pO1xuICAgICAgICBhcVZpc2l0ZWQuYWRkKGAwLCR7cn1gKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBsZXQgYXF1ZWR1Y3RSZWFjaGVkQ2l0eSA9IGZhbHNlO1xuICAgIHdoaWxlIChhcVF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGN1ciA9IGFxUXVldWUuc2hpZnQoKSE7XG4gICAgICBmb3IgKGNvbnN0IHsgZGMsIGRyIH0gb2YgRElSUykge1xuICAgICAgICBjb25zdCBuYyA9IGN1ci5jICsgZGM7XG4gICAgICAgIGNvbnN0IG5yID0gY3VyLnIgKyBkcjtcbiAgICAgICAgY29uc3Qga2V5ID0gYCR7bmN9LCR7bnJ9YDtcbiAgICAgICAgaWYgKCF0aGlzLmluQm91bmRzKG5jLCBucikgfHwgYXFWaXNpdGVkLmhhcyhrZXkpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgbmV4dCA9IHRoaXMuZ3JpZFtucl1bbmNdO1xuICAgICAgICBpZiAobmV4dC5raW5kID09PSAnYXF1ZWR1Y3QnKSB7XG4gICAgICAgICAgYXFWaXNpdGVkLmFkZChrZXkpO1xuICAgICAgICAgIG5leHQuZnJlc2h3YXRlclJlYWNoID0gdHJ1ZTtcbiAgICAgICAgICBhcVF1ZXVlLnB1c2goeyBjOiBuYywgcjogbnIgfSk7XG4gICAgICAgIH0gZWxzZSBpZiAobmV4dC5raW5kID09PSAnY2l0eScpIHtcbiAgICAgICAgICBhcXVlZHVjdFJlYWNoZWRDaXR5ID0gdHJ1ZTtcbiAgICAgICAgICBuZXh0LmZyZXNod2F0ZXJSZWFjaCA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBcXVlZHVjdHMgYWxzbyByZWZyZXNoIGltbWVkaWF0ZWx5IGFkamFjZW50IHRpbGVzXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBpZiAodGhpcy5ncmlkW3JdW2NdLmtpbmQgPT09ICdhcXVlZHVjdCcgJiYgdGhpcy5ncmlkW3JdW2NdLmZyZXNod2F0ZXJSZWFjaCkge1xuICAgICAgICAgIGZvciAoY29uc3QgeyBkYywgZHIgfSBvZiBESVJTKSB7XG4gICAgICAgICAgICBjb25zdCBuYiA9IHRoaXMuZ2V0Q2VsbChjICsgZGMsIHIgKyBkcik7XG4gICAgICAgICAgICBpZiAobmIgJiYgbmIuYmFzZUtpbmQgIT09ICdzYWx0d2F0ZXInKSB7XG4gICAgICAgICAgICAgIG5iLmZyZXNod2F0ZXJSZWFjaCA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gU2FsdHdhdGVyIGludHJ1c2lvbiBCRlMgZnJvbSBlYXN0ZXJuIGJyYWNraXNoIGxha2UgKGNvbCAxMS4uMTMpXG4gICAgY29uc3QgbWF4U2FsdFN0ZXBzID1cbiAgICAgIHN1cmdlRGVwdGhPdmVycmlkZSAhPT0gdW5kZWZpbmVkXG4gICAgICAgID8gc3VyZ2VEZXB0aE92ZXJyaWRlXG4gICAgICAgIDogdGhpcy5tZXRyaWNzLnNlYXNvblR5cGUgPT09ICdtYWpvcl9mbG9vZCdcbiAgICAgICAgICA/IDRcbiAgICAgICAgICA6IHRoaXMubWV0cmljcy5zZWFzb25UeXBlID09PSAncmFpbnknXG4gICAgICAgICAgICA/IDNcbiAgICAgICAgICAgIDogMjtcblxuICAgIGNvbnN0IHNhbHREaXN0OiBudW1iZXJbXVtdID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogR1JJRF9ST1dTIH0sICgpID0+XG4gICAgICBBcnJheShHUklEX0NPTFMpLmZpbGwoOTk5KSxcbiAgICApO1xuICAgIGNvbnN0IHNhbHRRdWV1ZTogQXJyYXk8eyBjOiBudW1iZXI7IHI6IG51bWJlcjsgZDogbnVtYmVyIH0+ID0gW107XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMTE7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBzYWx0RGlzdFtyXVtjXSA9IDA7XG4gICAgICAgIHNhbHRRdWV1ZS5wdXNoKHsgYywgciwgZDogMCB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB3aGlsZSAoc2FsdFF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGN1ciA9IHNhbHRRdWV1ZS5zaGlmdCgpITtcbiAgICAgIGlmIChjdXIuZCA+PSBtYXhTYWx0U3RlcHMpIGNvbnRpbnVlO1xuICAgICAgZm9yIChjb25zdCB7IGRjLCBkciB9IG9mIERJUlMpIHtcbiAgICAgICAgY29uc3QgbmMgPSBjdXIuYyArIGRjO1xuICAgICAgICBjb25zdCBuciA9IGN1ci5yICsgZHI7XG4gICAgICAgIGlmICghdGhpcy5pbkJvdW5kcyhuYywgbnIpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgbmV4dCA9IHRoaXMuZ3JpZFtucl1bbmNdO1xuICAgICAgICAvLyBEaWtlcyBhbmQgd2VzdGVybiBzaG9yZSBibG9jayBzYWx0d2F0ZXIgaW50cnVzaW9uXG4gICAgICAgIGlmIChuZXh0LmtpbmQgPT09ICdkaWtlJyB8fCBuZXh0LmJhc2VLaW5kID09PSAnc2hvcmUnIHx8IG5leHQuYmFzZUtpbmQgPT09ICdzcHJpbmcnKSB7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgc3RlcENvc3QgPSBuZXh0LmZyZXNod2F0ZXJSZWFjaCA/IDIgOiAxO1xuICAgICAgICBjb25zdCBuZCA9IGN1ci5kICsgc3RlcENvc3Q7XG4gICAgICAgIGlmIChuZCA8IHNhbHREaXN0W25yXVtuY10gJiYgbmQgPD0gbWF4U2FsdFN0ZXBzKSB7XG4gICAgICAgICAgc2FsdERpc3RbbnJdW25jXSA9IG5kO1xuICAgICAgICAgIHNhbHRRdWV1ZS5wdXNoKHsgYzogbmMsIHI6IG5yLCBkOiBuZCB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAxOyBjIDw9IERJS0VfQ09MOyBjKyspIHtcbiAgICAgICAgY29uc3QgY2VsbCA9IHRoaXMuZ3JpZFtyXVtjXTtcbiAgICAgICAgaWYgKHNhbHREaXN0W3JdW2NdIDw9IG1heFNhbHRTdGVwcyAmJiBjZWxsLmtpbmQgIT09ICdkaWtlJyAmJiBjZWxsLmtpbmQgIT09ICdjaXR5Jykge1xuICAgICAgICAgIGNlbGwuc2FsaW5pemVkID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIENhbm9lIENhbmFsIGNvbm5lY3Rpdml0eSBCRlMgZnJvbSBDZW50cmFsIFBsYXphXG4gICAgY29uc3QgY2FuYWxRdWV1ZTogQXJyYXk8eyBjOiBudW1iZXI7IHI6IG51bWJlciB9PiA9IFtdO1xuICAgIGNvbnN0IGNhbmFsUGFyZW50ID0gbmV3IE1hcDxzdHJpbmcsIHsgYzogbnVtYmVyOyByOiBudW1iZXIgfSB8IG51bGw+KCk7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGlmICh0aGlzLmdyaWRbcl1bY10ua2luZCA9PT0gJ2NpdHknKSB7XG4gICAgICAgICAgY29uc3Qga2V5ID0gYCR7Y30sJHtyfWA7XG4gICAgICAgICAgY2FuYWxQYXJlbnQuc2V0KGtleSwgbnVsbCk7XG4gICAgICAgICAgY2FuYWxRdWV1ZS5wdXNoKHsgYywgciB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHdoaWxlIChjYW5hbFF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGN1ciA9IGNhbmFsUXVldWUuc2hpZnQoKSE7XG4gICAgICBmb3IgKGNvbnN0IHsgZGMsIGRyIH0gb2YgRElSUykge1xuICAgICAgICBjb25zdCBuYyA9IGN1ci5jICsgZGM7XG4gICAgICAgIGNvbnN0IG5yID0gY3VyLnIgKyBkcjtcbiAgICAgICAgY29uc3Qga2V5ID0gYCR7bmN9LCR7bnJ9YDtcbiAgICAgICAgaWYgKCF0aGlzLmluQm91bmRzKG5jLCBucikgfHwgY2FuYWxQYXJlbnQuaGFzKGtleSkpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBuZXh0ID0gdGhpcy5ncmlkW25yXVtuY107XG4gICAgICAgIGNvbnN0IHBhc3NhYmxlID1cbiAgICAgICAgICBuZXh0LmtpbmQgPT09ICdjYW5hbCcgfHwgKG5leHQua2luZCA9PT0gJ2NhdXNld2F5JyAmJiBuZXh0LmRyYXdicmlkZ2VPcGVuKTtcbiAgICAgICAgaWYgKHBhc3NhYmxlKSB7XG4gICAgICAgICAgbmV4dC5jb25uZWN0ZWRDYW5hbCA9IHRydWU7XG4gICAgICAgICAgY2FuYWxQYXJlbnQuc2V0KGtleSwgeyBjOiBjdXIuYywgcjogY3VyLnIgfSk7XG4gICAgICAgICAgY2FuYWxRdWV1ZS5wdXNoKHsgYzogbmMsIHI6IG5yIH0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gQ2F1c2V3YXkgY29ubmVjdGl2aXR5IEJGUyBmcm9tIFdlc3Rlcm4gTWFpbmxhbmQgU2hvcmUgdG8gQ2VudHJhbCBQbGF6YVxuICAgIGNvbnN0IGN3UXVldWU6IEFycmF5PHsgYzogbnVtYmVyOyByOiBudW1iZXIgfT4gPSBbXTtcbiAgICBjb25zdCBjd1Zpc2l0ZWQgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBpZiAodGhpcy5ncmlkW3JdWzBdLmJhc2VLaW5kID09PSAnc2hvcmUnIHx8IHRoaXMuZ3JpZFtyXVswXS5iYXNlS2luZCA9PT0gJ3NwcmluZycpIHtcbiAgICAgICAgY3dRdWV1ZS5wdXNoKHsgYzogMCwgciB9KTtcbiAgICAgICAgY3dWaXNpdGVkLmFkZChgMCwke3J9YCk7XG4gICAgICB9XG4gICAgfVxuICAgIGxldCBjYXVzZXdheUNvbm5lY3RlZCA9IGZhbHNlO1xuICAgIHdoaWxlIChjd1F1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGN1ciA9IGN3UXVldWUuc2hpZnQoKSE7XG4gICAgICBmb3IgKGNvbnN0IHsgZGMsIGRyIH0gb2YgRElSUykge1xuICAgICAgICBjb25zdCBuYyA9IGN1ci5jICsgZGM7XG4gICAgICAgIGNvbnN0IG5yID0gY3VyLnIgKyBkcjtcbiAgICAgICAgY29uc3Qga2V5ID0gYCR7bmN9LCR7bnJ9YDtcbiAgICAgICAgaWYgKCF0aGlzLmluQm91bmRzKG5jLCBucikgfHwgY3dWaXNpdGVkLmhhcyhrZXkpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgbmV4dCA9IHRoaXMuZ3JpZFtucl1bbmNdO1xuICAgICAgICBpZiAobmV4dC5raW5kID09PSAnY2F1c2V3YXknKSB7XG4gICAgICAgICAgY3dWaXNpdGVkLmFkZChrZXkpO1xuICAgICAgICAgIGN3UXVldWUucHVzaCh7IGM6IG5jLCByOiBuciB9KTtcbiAgICAgICAgfSBlbHNlIGlmIChuZXh0LmtpbmQgPT09ICdjaXR5Jykge1xuICAgICAgICAgIGNhdXNld2F5Q29ubmVjdGVkID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDYuIENvbXB1dGUgQ2hpbmFtcGEgRm9vZCBZaWVsZHMgYW5kIENhbm9lIFBhdGhzXG4gICAgbGV0IHRvdGFsRm9vZCA9IDA7XG4gICAgbGV0IHRvdGFsQ2hpbmFtcGFzID0gMDtcbiAgICBsZXQgY29ubmVjdGVkQ2hpbmFtcGFzID0gMDtcbiAgICBsZXQgc2FsaW5pemVkQ291bnQgPSAwO1xuICAgIGNvbnN0IG5ld1BhdGhzOiBDYW5vZVBhdGhbXSA9IFtdO1xuICAgIGxldCBwYXRoSWQgPSAxO1xuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCBjZWxsID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAoY2VsbC5raW5kICE9PSAnY2hpbmFtcGEnKSBjb250aW51ZTtcbiAgICAgICAgdG90YWxDaGluYW1wYXMrKztcblxuICAgICAgICBpZiAoY2VsbC5zYWxpbml6ZWQpIHtcbiAgICAgICAgICBjZWxsLmZvb2RZaWVsZCA9IDA7XG4gICAgICAgICAgc2FsaW5pemVkQ291bnQrKztcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBhZGpDb25uZWN0ZWRDYW5hbHMgPSAwO1xuICAgICAgICBsZXQgYWRqQW55Q2FuYWxzID0gMDtcbiAgICAgICAgbGV0IGxhdW5jaENhbmFsOiB7IGM6IG51bWJlcjsgcjogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcblxuICAgICAgICBmb3IgKGNvbnN0IHsgZGMsIGRyIH0gb2YgRElSUykge1xuICAgICAgICAgIGNvbnN0IG5iID0gdGhpcy5nZXRDZWxsKGMgKyBkYywgciArIGRyKTtcbiAgICAgICAgICBpZiAoIW5iKSBjb250aW51ZTtcbiAgICAgICAgICBpZiAobmIua2luZCA9PT0gJ2NhbmFsJyB8fCAobmIua2luZCA9PT0gJ2NhdXNld2F5JyAmJiBuYi5kcmF3YnJpZGdlT3BlbikpIHtcbiAgICAgICAgICAgIGFkakFueUNhbmFscysrO1xuICAgICAgICAgICAgaWYgKG5iLmNvbm5lY3RlZENhbmFsKSB7XG4gICAgICAgICAgICAgIGFkakNvbm5lY3RlZENhbmFscysrO1xuICAgICAgICAgICAgICBpZiAoIWxhdW5jaENhbmFsKSBsYXVuY2hDYW5hbCA9IHsgYzogbmIuY29sLCByOiBuYi5yb3cgfTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgeWllbGRWYWwgPSA4OyAvLyBCYXNlIG1haXplL3NxdWFzaC9hbWFyYW50aCB5aWVsZCB3aXRoIHdpbGxvdyBhbmNob3JzXG4gICAgICAgIGlmIChhZGpDb25uZWN0ZWRDYW5hbHMgPiAwKSB7XG4gICAgICAgICAgY29ubmVjdGVkQ2hpbmFtcGFzKys7XG4gICAgICAgICAgeWllbGRWYWwgKz0gNCArIE1hdGgubWluKDIsIGFkakNvbm5lY3RlZENhbmFscyAtIDEpICogMjtcbiAgICAgICAgfSBlbHNlIGlmIChhZGpBbnlDYW5hbHMgPiAwKSB7XG4gICAgICAgICAgeWllbGRWYWwgKz0gMjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoY2VsbC5mcmVzaHdhdGVyUmVhY2gpIHtcbiAgICAgICAgICB5aWVsZFZhbCArPSAyO1xuICAgICAgICB9XG5cbiAgICAgICAgY2VsbC5mb29kWWllbGQgPSB5aWVsZFZhbDtcbiAgICAgICAgdG90YWxGb29kICs9IHlpZWxkVmFsO1xuXG4gICAgICAgIC8vIFRyYWNlIGNhbm9lIHBhdGggZnJvbSBsYXVuY2hDYW5hbCBiYWNrIHRvIENlbnRyYWwgUGxhemFcbiAgICAgICAgaWYgKGxhdW5jaENhbmFsICYmIG5ld1BhdGhzLmxlbmd0aCA8IDEwKSB7XG4gICAgICAgICAgY29uc3Qgd2F5cG9pbnRzOiBBcnJheTx7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9PiA9IFtdO1xuICAgICAgICAgIGxldCBjdXJyOiB7IGM6IG51bWJlcjsgcjogbnVtYmVyIH0gfCBudWxsID0gbGF1bmNoQ2FuYWw7XG4gICAgICAgICAgbGV0IHNhZmV0eSA9IDA7XG4gICAgICAgICAgd2hpbGUgKGN1cnIgJiYgc2FmZXR5IDwgNDApIHtcbiAgICAgICAgICAgIHdheXBvaW50cy5wdXNoKHsgY29sOiBjdXJyLmMsIHJvdzogY3Vyci5yIH0pO1xuICAgICAgICAgICAgY29uc3QgcGFyZW50ID0gY2FuYWxQYXJlbnQuZ2V0KGAke2N1cnIuY30sJHtjdXJyLnJ9YCkgPz8gbnVsbDtcbiAgICAgICAgICAgIGN1cnIgPSBwYXJlbnQ7XG4gICAgICAgICAgICBzYWZldHkrKztcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKHdheXBvaW50cy5sZW5ndGggPj0gMikge1xuICAgICAgICAgICAgbmV3UGF0aHMucHVzaCh7IGlkOiBwYXRoSWQrKywgd2F5cG9pbnRzIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDcuIENvbXB1dGUgRGlrZSBDb3ZlcmFnZSwgRnJlc2h3YXRlciBTdXBwbHkgJSwgRmxvb2QgUHJvdGVjdGlvbiAlXG4gICAgbGV0IGRpa2VDb3VudE9uTGluZSA9IDA7XG4gICAgbGV0IHRvdGFsQ2FuYWxDb3VudCA9IDA7XG4gICAgbGV0IG9wZW5EcmF3YnJpZGdlcyA9IDA7XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgaWYgKHRoaXMuZ3JpZFtyXVtESUtFX0NPTF0ua2luZCA9PT0gJ2Rpa2UnKSB7XG4gICAgICAgIGRpa2VDb3VudE9uTGluZSsrO1xuICAgICAgfVxuICAgICAgZm9yIChsZXQgYyA9IDE7IGMgPCBESUtFX0NPTDsgYysrKSB7XG4gICAgICAgIGNvbnN0IGsgPSB0aGlzLmdyaWRbcl1bY10ua2luZDtcbiAgICAgICAgaWYgKGsgPT09ICdjYW5hbCcpIHRvdGFsQ2FuYWxDb3VudCsrO1xuICAgICAgICBpZiAoayA9PT0gJ2NhdXNld2F5JyAmJiB0aGlzLmdyaWRbcl1bY10uZHJhd2JyaWRnZU9wZW4pIG9wZW5EcmF3YnJpZGdlcysrO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGRpa2VDb3ZlcmFnZVBjdCA9IE1hdGgucm91bmQoKGRpa2VDb3VudE9uTGluZSAvIEdSSURfUk9XUykgKiAxMDApO1xuICAgIGNvbnN0IGFxdWVkdWN0Q291bnQgPSBBcnJheS5mcm9tKGFxVmlzaXRlZCkubGVuZ3RoIC0gMjsgLy8gbWludXMgdGhlIDIgc3ByaW5nIHRpbGVzXG4gICAgY29uc3QgZnJlc2h3YXRlckJhc2UgPSA0MDtcbiAgICBjb25zdCBhcXVlZHVjdEJvbnVzID0gYXF1ZWR1Y3RSZWFjaGVkQ2l0eSA/IDQ1IDogTWF0aC5taW4oMjgsIE1hdGgubWF4KDAsIGFxdWVkdWN0Q291bnQpICogNyk7XG4gICAgY29uc3QgY2FuYWxGcmVzaEJvbnVzID0gTWF0aC5taW4oMTUsIHRvdGFsQ2FuYWxDb3VudCAqIDIpO1xuICAgIGNvbnN0IHNhbHRQZW5hbHR5ID0gTWF0aC5taW4oMjAsIHNhbGluaXplZENvdW50ICogNSk7XG4gICAgY29uc3QgZnJlc2h3YXRlclBjdCA9IE1hdGgubWF4KFxuICAgICAgMTUsXG4gICAgICBNYXRoLm1pbigxMDAsIGZyZXNod2F0ZXJCYXNlICsgYXF1ZWR1Y3RCb251cyArIGNhbmFsRnJlc2hCb251cyAtIHNhbHRQZW5hbHR5KSxcbiAgICApO1xuXG4gICAgY29uc3QgZGlrZUZsb29kU2NvcmUgPSBNYXRoLnJvdW5kKGRpa2VDb3ZlcmFnZVBjdCAqIDAuNjUpO1xuICAgIGNvbnN0IGNhdXNld2F5RHJhaW5Cb251cyA9IGNhdXNld2F5Q29ubmVjdGVkID8gMTUgOiBNYXRoLm1pbigxMCwgb3BlbkRyYXdicmlkZ2VzICogNCk7XG4gICAgY29uc3QgY2FuYWxEcmFpbkJvbnVzID0gTWF0aC5taW4oMTUsIHRvdGFsQ2FuYWxDb3VudCAqIDIpO1xuICAgIGNvbnN0IGZsb29kUHJvdGVjdGlvblBjdCA9IE1hdGgubWF4KFxuICAgICAgMTAsXG4gICAgICBNYXRoLm1pbigxMDAsIDE1ICsgZGlrZUZsb29kU2NvcmUgKyBjYXVzZXdheURyYWluQm9udXMgKyBjYW5hbERyYWluQm9udXMpLFxuICAgICk7XG5cbiAgICBjb25zdCB0cmFkZUJvbnVzID0gY2F1c2V3YXlDb25uZWN0ZWQgPyAyNSA6IDA7XG4gICAgY29uc3QgamFkZUluY29tZSA9IDI0ICsgTWF0aC5mbG9vcih0aGlzLm1ldHJpY3MucG9wdWxhdGlvbiAvIDEwKSArIE1hdGguZmxvb3IodG90YWxGb29kIC8gNSkgKyB0cmFkZUJvbnVzO1xuXG4gICAgdGhpcy5tZXRyaWNzLmZvb2RZaWVsZCA9IHRvdGFsRm9vZDtcbiAgICB0aGlzLm1ldHJpY3MuZnJlc2h3YXRlclBjdCA9IGZyZXNod2F0ZXJQY3Q7XG4gICAgdGhpcy5tZXRyaWNzLmZsb29kUHJvdGVjdGlvblBjdCA9IGZsb29kUHJvdGVjdGlvblBjdDtcbiAgICB0aGlzLm1ldHJpY3MuZGlrZUNvdmVyYWdlUGN0ID0gZGlrZUNvdmVyYWdlUGN0O1xuICAgIHRoaXMubWV0cmljcy5hcXVlZHVjdENvbm5lY3RlZCA9IGFxdWVkdWN0UmVhY2hlZENpdHk7XG4gICAgdGhpcy5tZXRyaWNzLmNhdXNld2F5Q29ubmVjdGVkID0gY2F1c2V3YXlDb25uZWN0ZWQ7XG4gICAgdGhpcy5tZXRyaWNzLnNhbGluaXplZENvdW50ID0gc2FsaW5pemVkQ291bnQ7XG4gICAgdGhpcy5tZXRyaWNzLmNvbm5lY3RlZENoaW5hbXBhcyA9IGNvbm5lY3RlZENoaW5hbXBhcztcbiAgICB0aGlzLm1ldHJpY3MudG90YWxDaGluYW1wYXMgPSB0b3RhbENoaW5hbXBhcztcbiAgICB0aGlzLm1ldHJpY3MuamFkZUluY29tZSA9IGphZGVJbmNvbWU7XG4gICAgdGhpcy5tZXRyaWNzLnNjb3JlID1cbiAgICAgIHRoaXMubWV0cmljcy5wb3B1bGF0aW9uICtcbiAgICAgIHRvdGFsRm9vZCAqIDMgK1xuICAgICAgZnJlc2h3YXRlclBjdCAqIDIgK1xuICAgICAgZmxvb2RQcm90ZWN0aW9uUGN0ICogMiArXG4gICAgICAodGhpcy5tZXRyaWNzLnN1cnZpdmVkRmxvb2RTdXJnZSA/IDIwMCA6IDApO1xuICAgIHRoaXMuY2Fub2VQYXRocyA9IG5ld1BhdGhzO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VTZWFzb24oKTogU2Vhc29uUmVwb3J0IHtcbiAgICBjb25zdCBjdXJyZW50TnVtID0gdGhpcy5tZXRyaWNzLnNlYXNvbk51bWJlcjtcbiAgICBjb25zdCBjdXJyZW50VHlwZSA9IHRoaXMuZ2V0U2Vhc29uVHlwZUZvck51bWJlcihjdXJyZW50TnVtKTtcbiAgICB0aGlzLm1ldHJpY3Muc2Vhc29uVHlwZSA9IGN1cnJlbnRUeXBlO1xuXG4gICAgLy8gUmVjb21wdXRlIHVuZGVyIGN1cnJlbnQgc2Vhc29uJ3Mgc3VyZ2UgcHJlc3N1cmVcbiAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmsoKTtcblxuICAgIGNvbnN0IGZvb2RQcm9kdWNlZCA9IHRoaXMubWV0cmljcy5mb29kWWllbGQ7XG4gICAgY29uc3QgZmxvb2RTdXJnZWQgPSBjdXJyZW50VHlwZSA9PT0gJ3JhaW55JyB8fCBjdXJyZW50VHlwZSA9PT0gJ21ham9yX2Zsb29kJztcbiAgICBjb25zdCByZXF1aXJlZFByb3RlY3Rpb24gPSBjdXJyZW50VHlwZSA9PT0gJ21ham9yX2Zsb29kJyA/IDcwIDogNjA7XG4gICAgY29uc3QgZmxvb2RCbG9ja2VkID0gIWZsb29kU3VyZ2VkIHx8IHRoaXMubWV0cmljcy5mbG9vZFByb3RlY3Rpb25QY3QgPj0gcmVxdWlyZWRQcm90ZWN0aW9uO1xuXG4gICAgbGV0IHBvcERlbHRhID0gMDtcbiAgICAvLyBGb29kICsgd2F0ZXIgZHJpdmUgcG9wdWxhdGlvbiBncm93dGhcbiAgICBjb25zdCBmb29kTmVlZGVkID0gTWF0aC5yb3VuZCh0aGlzLm1ldHJpY3MucG9wdWxhdGlvbiAqIDAuMjIpO1xuICAgIGlmIChmb29kUHJvZHVjZWQgPj0gZm9vZE5lZWRlZCAmJiB0aGlzLm1ldHJpY3MuZnJlc2h3YXRlclBjdCA+PSA1NSkge1xuICAgICAgcG9wRGVsdGEgKz0gTWF0aC5taW4oNDUsIDE0ICsgTWF0aC5mbG9vcigoZm9vZFByb2R1Y2VkIC0gZm9vZE5lZWRlZCkgKiAwLjY1KSk7XG4gICAgICBpZiAodGhpcy5tZXRyaWNzLmFxdWVkdWN0Q29ubmVjdGVkKSBwb3BEZWx0YSArPSAxMjtcbiAgICAgIGlmICh0aGlzLm1ldHJpY3MuY2F1c2V3YXlDb25uZWN0ZWQpIHBvcERlbHRhICs9IDg7XG4gICAgfSBlbHNlIGlmIChmb29kUHJvZHVjZWQgPj0gTWF0aC5mbG9vcihmb29kTmVlZGVkICogMC42KSkge1xuICAgICAgcG9wRGVsdGEgKz0gNjtcbiAgICB9IGVsc2Uge1xuICAgICAgcG9wRGVsdGEgLT0gMTI7XG4gICAgfVxuXG4gICAgbGV0IHN1bW1hcnkgPSAnJztcbiAgICBpZiAoZmxvb2RTdXJnZWQpIHtcbiAgICAgIGlmIChmbG9vZEJsb2NrZWQpIHtcbiAgICAgICAgdGhpcy5tZXRyaWNzLnN1cnZpdmVkRmxvb2RTdXJnZSA9IHRydWU7XG4gICAgICAgIHBvcERlbHRhICs9IDE1O1xuICAgICAgICBzdW1tYXJ5ID0gYFlvdXIgZGlrZXMgJiBjYW5hbHMgaGVsZCBiYWNrIHRoZSAke1xuICAgICAgICAgIGN1cnJlbnRUeXBlID09PSAnbWFqb3JfZmxvb2QnID8gJ01ham9yIEZsb29kIFN1cmdlJyA6ICdSYWlueSBTZWFzb24gU3VyZ2UnXG4gICAgICAgIH0hICske2Zvb2RQcm9kdWNlZH0gRm9vZCBoYXJ2ZXN0ZWQuYDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGRlZmljaXQgPSByZXF1aXJlZFByb3RlY3Rpb24gLSB0aGlzLm1ldHJpY3MuZmxvb2RQcm90ZWN0aW9uUGN0O1xuICAgICAgICBjb25zdCBkbWcgPSBNYXRoLm1pbig0NSwgTWF0aC5tYXgoMTUsIE1hdGgucm91bmQoZGVmaWNpdCAqIDAuOCkpKTtcbiAgICAgICAgdGhpcy5tZXRyaWNzLmZsb29kRGFtYWdlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1ldHJpY3MuZmxvb2REYW1hZ2UgKyBkbWcpO1xuICAgICAgICBwb3BEZWx0YSAtPSBNYXRoLnJvdW5kKGRtZyAqIDAuNik7XG4gICAgICAgIHN1bW1hcnkgPSBgQnJhY2tpc2ggZmxvb2R3YXRlcnMgYnJlYWNoZWQgdGhlIGVhc3Rlcm4gYmFzaW4hIEJ1aWxkIFNhbHR3YXRlciBEaWtlcyBvbiB0aGUgZ29sZGVuIGxpbmUgdG8gcmVhY2ggJHtyZXF1aXJlZFByb3RlY3Rpb259JSsgRmxvb2QgR3VhcmQuYDtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgc3VtbWFyeSA9IGBDYW5vZXMgZGVsaXZlcmVkICR7Zm9vZFByb2R1Y2VkfSBGb29kIGZyb20gJHt0aGlzLm1ldHJpY3MuY29ubmVjdGVkQ2hpbmFtcGFzfSBjb25uZWN0ZWQgQ2hpbmFtcGFzLiBFYXJuZWQgKyR7dGhpcy5tZXRyaWNzLmphZGVJbmNvbWV9IEphZGUuYDtcbiAgICB9XG5cbiAgICBjb25zdCBqYWRlRWFybmVkID0gdGhpcy5tZXRyaWNzLmphZGVJbmNvbWU7XG4gICAgdGhpcy5tZXRyaWNzLmphZGUgKz0gamFkZUVhcm5lZDtcbiAgICB0aGlzLm1ldHJpY3MucG9wdWxhdGlvbiA9IE1hdGgubWF4KDAsIHRoaXMubWV0cmljcy5wb3B1bGF0aW9uICsgcG9wRGVsdGEpO1xuXG4gICAgLy8gQWR2YW5jZSB0byBuZXh0IHNlYXNvblxuICAgIHRoaXMubWV0cmljcy5zZWFzb25OdW1iZXIgPSBjdXJyZW50TnVtICsgMTtcbiAgICB0aGlzLm1ldHJpY3Muc2Vhc29uVHlwZSA9IHRoaXMuZ2V0U2Vhc29uVHlwZUZvck51bWJlcih0aGlzLm1ldHJpY3Muc2Vhc29uTnVtYmVyKTtcbiAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmsoKTtcblxuICAgIC8vIENoZWNrIHZpY3RvcnkgLyBkZWZlYXRcbiAgICBpZiAoIXRoaXMuc2FuZGJveEFmdGVyV2luICYmIHRoaXMub3V0Y29tZSA9PT0gJ25vbmUnKSB7XG4gICAgICBpZiAoXG4gICAgICAgIHRoaXMubWV0cmljcy5wb3B1bGF0aW9uID49IEdPQUxfUE9QICYmXG4gICAgICAgIHRoaXMubWV0cmljcy5mb29kWWllbGQgPj0gR09BTF9GT09EICYmXG4gICAgICAgIHRoaXMubWV0cmljcy5mcmVzaHdhdGVyUGN0ID49IEdPQUxfV0FURVIgJiZcbiAgICAgICAgdGhpcy5tZXRyaWNzLnN1cnZpdmVkRmxvb2RTdXJnZVxuICAgICAgKSB7XG4gICAgICAgIHRoaXMub3V0Y29tZSA9ICd2aWN0b3J5JztcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5tZXRyaWNzLnBvcHVsYXRpb24gPD0gMCB8fCB0aGlzLm1ldHJpY3MuZmxvb2REYW1hZ2UgPj0gMTAwKSB7XG4gICAgICAgIHRoaXMub3V0Y29tZSA9ICdkZWZlYXQnO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHRpdGxlID1cbiAgICAgIGN1cnJlbnRUeXBlID09PSAnbWFqb3JfZmxvb2QnXG4gICAgICAgID8gZmxvb2RCbG9ja2VkXG4gICAgICAgICAgPyAnTWFqb3IgRmxvb2QgU3VyZ2UgRGVmZWF0ZWQhJ1xuICAgICAgICAgIDogJ01ham9yIEZsb29kIFN1cmdlIFN0cmlrZSEnXG4gICAgICAgIDogY3VycmVudFR5cGUgPT09ICdyYWlueSdcbiAgICAgICAgICA/IGZsb29kQmxvY2tlZFxuICAgICAgICAgICAgPyAnUmFpbnkgU2Vhc29uIFdlYXRoZXJlZCEnXG4gICAgICAgICAgICA6ICdSYWlueSBTZWFzb24gRmxvb2QgV2FybmluZyEnXG4gICAgICAgICAgOiBgU2Vhc29uICR7Y3VycmVudE51bX0gSGFydmVzdCBDb21wbGV0ZWA7XG5cbiAgICByZXR1cm4ge1xuICAgICAgc2Vhc29uTnVtYmVyOiBjdXJyZW50TnVtLFxuICAgICAgc2Vhc29uVHlwZTogY3VycmVudFR5cGUsXG4gICAgICB0aXRsZSxcbiAgICAgIHN1bW1hcnksXG4gICAgICBmb29kUHJvZHVjZWQsXG4gICAgICBqYWRlRWFybmVkLFxuICAgICAgcG9wRGVsdGEsXG4gICAgICBmbG9vZFN1cmdlZCxcbiAgICAgIGZsb29kQmxvY2tlZCxcbiAgICAgIHNhbGluaXplZE5vdzogdGhpcy5tZXRyaWNzLnNhbGluaXplZENvdW50LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgRElLRV9DT0wsIEdSSURfQ09MUywgR1JJRF9ST1dTLCBMYWtlU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgR3JpZENlbGwsIFRvb2xJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFZpc3VhbENhbm9lIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHBhdGhJbmRleDogbnVtYmVyO1xuICBzZWdtZW50SW5kZXg6IG51bWJlcjtcbiAgdDogbnVtYmVyO1xuICBkaXI6IDEgfCAtMTtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHB1YmxpYyBldmVudHNCdXMgPSBuZXcgRXZlbnRFbWl0dGVyKCk7XG4gIHByaXZhdGUgc2ltITogTGFrZVNpbXVsYXRpb247XG5cbiAgcHJpdmF0ZSB3YXRlckJnITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgZ3JpZEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG92ZXJsYXlHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBob3ZlckdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdvcmxkQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcblxuICBwcml2YXRlIHRpbGVTcHJpdGVzID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBiYWRnZVRleHRzID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0PigpO1xuICBwcml2YXRlIGNhbm9lczogVmlzdWFsQ2Fub2VbXSA9IFtdO1xuXG4gIHByaXZhdGUgc2VsZWN0ZWRUb29sOiBUb29sSWQgPSAnY2hpbmFtcGEnO1xuICBwcml2YXRlIGhvdmVyZWRDZWxsOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdHV0b3JpYWxIaWdobGlnaHRDZWxsOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gSXNvbWV0cmljIHByb2plY3Rpb24gcGFyYW1ldGVycyAoY29tcHV0ZWQgZHluYW1pY2FsbHkgYnkgbGF5b3V0Qm9hcmQpXG4gIHByaXZhdGUgdGlsZVcgPSA2NDtcbiAgcHJpdmF0ZSB0aWxlSCA9IDMyO1xuICBwcml2YXRlIG9yaWdpblggPSA2NDA7XG4gIHByaXZhdGUgb3JpZ2luWSA9IDE4MDtcblxuICBwcml2YXRlIHdhdGVyVGltZSA9IDA7XG4gIHByaXZhdGUgZmxvb2RXYXZlVGltZXIgPSAwO1xuICBwcml2YXRlIGlzUGxheWluZyA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnR2FtZVNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0KGRhdGE/OiB7IHNpbT86IExha2VTaW11bGF0aW9uOyBldmVudHNCdXM/OiBFdmVudEVtaXR0ZXIgfSk6IHZvaWQge1xuICAgIGlmIChkYXRhPy5zaW0pIHRoaXMuc2ltID0gZGF0YS5zaW07XG4gICAgaWYgKGRhdGE/LmV2ZW50c0J1cykgdGhpcy5ldmVudHNCdXMgPSBkYXRhLmV2ZW50c0J1cztcbiAgICB0aGlzLnNlbGVjdGVkVG9vbCA9ICdjaGluYW1wYSc7XG4gICAgdGhpcy5ob3ZlcmVkQ2VsbCA9IG51bGw7XG4gICAgdGhpcy50dXRvcmlhbEhpZ2hsaWdodENlbGwgPSBudWxsO1xuICAgIHRoaXMud2F0ZXJUaW1lID0gMDtcbiAgICB0aGlzLmZsb29kV2F2ZVRpbWVyID0gMDtcbiAgICB0aGlzLnRpbGVTcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5iYWRnZVRleHRzLmNsZWFyKCk7XG4gICAgdGhpcy5jYW5vZXMgPSBbXTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfbGFrZV93YXRlcicsICdhc3NldHMvc3ByaXRlcy9iZ19sYWtlX3dhdGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndGlsZV9jaXR5X3BsYXphJywgJ2Fzc2V0cy9zcHJpdGVzL3RpbGVfY2l0eV9wbGF6YS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RpbGVfY2hpbmFtcGEnLCAnYXNzZXRzL3Nwcml0ZXMvdGlsZV9jaGluYW1wYS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RpbGVfZGlrZScsICdhc3NldHMvc3ByaXRlcy90aWxlX2Rpa2UucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0aWxlX2FxdWVkdWN0JywgJ2Fzc2V0cy9zcHJpdGVzL3RpbGVfYXF1ZWR1Y3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0aWxlX2NhdXNld2F5JywgJ2Fzc2V0cy9zcHJpdGVzL3RpbGVfY2F1c2V3YXkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzcHJpdGVfY2Fub2UnLCAnYXNzZXRzL3Nwcml0ZXMvc3ByaXRlX2Nhbm9lLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG5cbiAgICB0aGlzLndhdGVyQmcgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIHdpZHRoLCBoZWlnaHQsICdiZ19sYWtlX3dhdGVyJykuc2V0T3JpZ2luKDAsIDApO1xuICAgIHRoaXMud2F0ZXJCZy5zZXREZXB0aCgwKTtcblxuICAgIHRoaXMud29ybGRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCk7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5zZXREZXB0aCg1KTtcblxuICAgIHRoaXMuZ3JpZEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmdyaWRHcmFwaGljcy5zZXREZXB0aCg2KTtcblxuICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLm92ZXJsYXlHcmFwaGljcy5zZXREZXB0aCgxMik7XG5cbiAgICB0aGlzLmhvdmVyR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuaG92ZXJHcmFwaGljcy5zZXREZXB0aCgyMDApO1xuXG4gICAgdGhpcy5sYXlvdXRCb2FyZCh3aWR0aCwgaGVpZ2h0KTtcbiAgICB0aGlzLnN5bmNHcmlkVmlzdWFscygpO1xuXG4gICAgLy8gUG9pbnRlciBpbnRlcmFjdGlvblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJtb3ZlJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuaXNQbGF5aW5nKSByZXR1cm47XG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5zY3JlZW5Ub0dyaWQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgdGhpcy5ob3ZlcmVkQ2VsbCA9IGNlbGw7XG4gICAgICB0aGlzLmV2ZW50c0J1cy5lbWl0KCdob3Zlci1jZWxsJywgY2VsbCA/IHRoaXMuc2ltLmdldENlbGwoY2VsbC5jb2wsIGNlbGwucm93KSA6IG51bGwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc1BsYXlpbmcpIHJldHVybjtcbiAgICAgIC8vIElnbm9yZSBjbGlja3MgdGhhdCBsYW5kZWQgb24gRE9NIGJ1dHRvbnNcbiAgICAgIGNvbnN0IHRhcmdldCA9IHBvaW50ZXIuZXZlbnQ/LnRhcmdldCBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG4gICAgICBpZiAodGFyZ2V0ICYmIHRhcmdldC50YWdOYW1lICE9PSAnQ0FOVkFTJykgcmV0dXJuO1xuXG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5zY3JlZW5Ub0dyaWQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgaWYgKCFjZWxsKSByZXR1cm47XG4gICAgICB0aGlzLmhvdmVyZWRDZWxsID0gY2VsbDtcbiAgICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ3RpbGUtY2xpY2tlZCcsIGNlbGwpO1xuICAgIH0pO1xuXG4gICAgY29uc3Qgb25SZXNpemUgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0Qm9hcmQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgICB0aGlzLnN5bmNHcmlkVmlzdWFscygpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZXZlbnRzQnVzLmVtaXQoJ3NjZW5lLXJlYWR5JywgdGhpcyk7XG4gIH1cblxuICBwdWJsaWMgc2V0UGxheWluZyhwbGF5aW5nOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5pc1BsYXlpbmcgPSBwbGF5aW5nO1xuICB9XG5cbiAgcHVibGljIHNldFNlbGVjdGVkVG9vbCh0b29sOiBUb29sSWQpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkVG9vbCA9IHRvb2w7XG4gIH1cblxuICBwdWJsaWMgc2V0VHV0b3JpYWxIaWdobGlnaHRDZWxsKGNlbGw6IHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyIH0gfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbEhpZ2hsaWdodENlbGwgPSBjZWxsO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJGbG9vZFdhdmVGeChibG9ja2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5mbG9vZFdhdmVUaW1lciA9IDEuNjtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZShibG9ja2VkID8gMTgwIDogMzgwLCBibG9ja2VkID8gMC4wMDMgOiAwLjAwOCk7XG4gICAgY29uc3QgY2VudGVyID0gdGhpcy5ncmlkVG9TY3JlZW4oRElLRV9DT0wsIE1hdGguZmxvb3IoR1JJRF9ST1dTIC8gMikpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoXG4gICAgICBjZW50ZXIueCxcbiAgICAgIGNlbnRlci55IC0gMjQsXG4gICAgICBibG9ja2VkID8gJ0RJS0UgSEVMRCBTVVJHRSEnIDogJ0ZMT09EIEJSRUFDSCEnLFxuICAgICAgYmxvY2tlZCA/ICcjNmRlMDlmJyA6ICcjZmY3YjYxJyxcbiAgICApO1xuICB9XG5cbiAgcHVibGljIHNwYXduVGlsZUZlZWRiYWNrKGNvbDogbnVtYmVyLCByb3c6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvciA9ICcjZjJkMDZiJyk6IHZvaWQge1xuICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvU2NyZWVuKGNvbCwgcm93KTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHBvcy54LCBwb3MueSAtIDE2LCB0ZXh0LCBjb2xvcik7XG4gICAgdGhpcy5zcGF3blNwbGFzaEJ1cnN0KHBvcy54LCBwb3MueSwgY29sb3IgPT09ICcjNWNlNmRmJyA/IDB4NDhlNWRjIDogMHhkNGFmMzcpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVVJLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMTIxNjFjJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDMwMCk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIDM0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTA1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduU3BsYXNoQnVyc3QoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRpbnQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgODsgaSsrKSB7XG4gICAgICBjb25zdCBhbmdsZSA9IChNYXRoLlBJICogMiAqIGkpIC8gOCArIE1hdGgucmFuZG9tKCkgKiAwLjM7XG4gICAgICBjb25zdCBkaXN0ID0gMTYgKyBNYXRoLnJhbmRvbSgpICogMTg7XG4gICAgICBjb25zdCBkb3QgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgMy4yLCB0aW50LCAwLjkpLnNldERlcHRoKDI2MCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBkb3QsXG4gICAgICAgIHg6IHggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0LFxuICAgICAgICB5OiB5ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCAqIDAuNixcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIHNjYWxlOiAwLjIsXG4gICAgICAgIGR1cmF0aW9uOiA0MjAsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBkb3QuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRCb2FyZCh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLndhdGVyQmcpIHtcbiAgICAgIHRoaXMud2F0ZXJCZy5zZXRTaXplKHdpZHRoLCBoZWlnaHQpO1xuICAgIH1cblxuICAgIC8vIFJlc2VydmUgc2FmZSB0b3AvYm90dG9tIGJhbmRzIGZvciBIVUQgYW5kIGJ1aWxkIGRvY2tcbiAgICBjb25zdCBpc1Nob3J0TGFuZHNjYXBlID0gaGVpZ2h0IDwgNDYwO1xuICAgIGNvbnN0IHRvcFBhZCA9IGlzU2hvcnRMYW5kc2NhcGUgPyA2MiA6IDEwODtcbiAgICBjb25zdCBib3R0b21QYWQgPSBpc1Nob3J0TGFuZHNjYXBlID8gNzIgOiAxMTI7XG4gICAgY29uc3Qgc2lkZVBhZCA9IDI0O1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjYwLCB3aWR0aCAtIHNpZGVQYWQgKiAyKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgxODAsIGhlaWdodCAtIHRvcFBhZCAtIGJvdHRvbVBhZCk7XG5cbiAgICAvLyBUb3RhbCBkaWFtb25kIHdpZHRoIGluIHRpbGVzID0gKEdSSURfQ09MUyArIEdSSURfUk9XUykgLyAyXG4gICAgY29uc3Qgc3BhblRpbGVzID0gKEdSSURfQ09MUyArIEdSSURfUk9XUykgKiAwLjU7XG4gICAgY29uc3QgbWF4VyA9IGF2YWlsVyAvIHNwYW5UaWxlcztcbiAgICBjb25zdCBtYXhIID0gKGF2YWlsSCAvIHNwYW5UaWxlcykgKiAyOyAvLyBiZWNhdXNlIHRpbGVIID0gdGlsZVcgKiAwLjVcblxuICAgIHRoaXMudGlsZVcgPSBNYXRoLm1heCgzMCwgTWF0aC5taW4oOTIsIE1hdGgubWluKG1heFcsIG1heEgpKSk7XG4gICAgdGhpcy50aWxlSCA9IHRoaXMudGlsZVcgKiAwLjU7XG5cbiAgICAvLyBDZW50ZXIgdGhlIGlzb21ldHJpYyBkaWFtb25kIGluc2lkZSB0aGUgYXZhaWxhYmxlIHBsYXkgYmFuZFxuICAgIGNvbnN0IGJvYXJkUGl4ZWxIID0gc3BhblRpbGVzICogdGhpcy50aWxlSDtcbiAgICBjb25zdCBjZW50ZXJPZmZzZXQgPSAoKEdSSURfQ09MUyAtIEdSSURfUk9XUykgKiB0aGlzLnRpbGVXKSAqIDAuMjU7XG4gICAgdGhpcy5vcmlnaW5YID0gd2lkdGggKiAwLjUgLSBjZW50ZXJPZmZzZXQ7XG4gICAgdGhpcy5vcmlnaW5ZID0gdG9wUGFkICsgKGF2YWlsSCAtIGJvYXJkUGl4ZWxIKSAqIDAuNSArIHRoaXMudGlsZUggKiAwLjU7XG4gIH1cblxuICBwdWJsaWMgZ3JpZFRvU2NyZWVuKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMub3JpZ2luWCArIChjb2wgLSByb3cpICogKHRoaXMudGlsZVcgKiAwLjUpLFxuICAgICAgeTogdGhpcy5vcmlnaW5ZICsgKGNvbCArIHJvdykgKiAodGhpcy50aWxlSCAqIDAuNSksXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzY3JlZW5Ub0dyaWQoc3g6IG51bWJlciwgc3k6IG51bWJlcik6IHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyIH0gfCBudWxsIHtcbiAgICBjb25zdCBkeCA9IHN4IC0gdGhpcy5vcmlnaW5YO1xuICAgIGNvbnN0IGR5ID0gc3kgLSB0aGlzLm9yaWdpblk7XG4gICAgY29uc3QgaGFsZlcgPSB0aGlzLnRpbGVXICogMC41O1xuICAgIGNvbnN0IGhhbGZIID0gdGhpcy50aWxlSCAqIDAuNTtcbiAgICBjb25zdCBjb2wgPSBNYXRoLnJvdW5kKChkeCAvIGhhbGZXICsgZHkgLyBoYWxmSCkgKiAwLjUpO1xuICAgIGNvbnN0IHJvdyA9IE1hdGgucm91bmQoKGR5IC8gaGFsZkggLSBkeCAvIGhhbGZXKSAqIDAuNSk7XG4gICAgaWYgKGNvbCA8IDAgfHwgY29sID49IEdSSURfQ09MUyB8fCByb3cgPCAwIHx8IHJvdyA+PSBHUklEX1JPV1MpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IGNvbCwgcm93IH07XG4gIH1cblxuICBwcml2YXRlIGRyYXdJc29EaWFtb25kKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICBjeDogbnVtYmVyLFxuICAgIGN5OiBudW1iZXIsXG4gICAgaHc6IG51bWJlcixcbiAgICBoaDogbnVtYmVyLFxuICAgIGZpbGxDb2xvcj86IG51bWJlcixcbiAgICBmaWxsQWxwaGEgPSAxLFxuICAgIHN0cm9rZUNvbG9yPzogbnVtYmVyLFxuICAgIHN0cm9rZUFscGhhID0gMSxcbiAgICBsaW5lV2lkdGggPSAxLjUsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHB0cyA9IFtcbiAgICAgIHsgeDogY3gsIHk6IGN5IC0gaGggfSxcbiAgICAgIHsgeDogY3ggKyBodywgeTogY3kgfSxcbiAgICAgIHsgeDogY3gsIHk6IGN5ICsgaGggfSxcbiAgICAgIHsgeDogY3ggLSBodywgeTogY3kgfSxcbiAgICBdO1xuICAgIGlmIChmaWxsQ29sb3IgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZy5maWxsU3R5bGUoZmlsbENvbG9yLCBmaWxsQWxwaGEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKHB0c1swXS54LCBwdHNbMF0ueSk7XG4gICAgICBnLmxpbmVUbyhwdHNbMV0ueCwgcHRzWzFdLnkpO1xuICAgICAgZy5saW5lVG8ocHRzWzJdLngsIHB0c1syXS55KTtcbiAgICAgIGcubGluZVRvKHB0c1szXS54LCBwdHNbM10ueSk7XG4gICAgICBnLmNsb3NlUGF0aCgpO1xuICAgICAgZy5maWxsUGF0aCgpO1xuICAgIH1cbiAgICBpZiAoc3Ryb2tlQ29sb3IgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZy5saW5lU3R5bGUobGluZVdpZHRoLCBzdHJva2VDb2xvciwgc3Ryb2tlQWxwaGEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKHB0c1swXS54LCBwdHNbMF0ueSk7XG4gICAgICBnLmxpbmVUbyhwdHNbMV0ueCwgcHRzWzFdLnkpO1xuICAgICAgZy5saW5lVG8ocHRzWzJdLngsIHB0c1syXS55KTtcbiAgICAgIGcubGluZVRvKHB0c1szXS54LCBwdHNbM10ueSk7XG4gICAgICBnLmNsb3NlUGF0aCgpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN5bmNHcmlkVmlzdWFscygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltIHx8ICF0aGlzLmdyaWRHcmFwaGljcykgcmV0dXJuO1xuXG4gICAgdGhpcy5ncmlkR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBjb25zdCBodyA9IHRoaXMudGlsZVcgKiAwLjU7XG4gICAgY29uc3QgaGggPSB0aGlzLnRpbGVIICogMC41O1xuXG4gICAgLy8gRGVzdHJveSBvbGQgc3ByaXRlcy9iYWRnZXMgdGhhdCBhcmUgbm8gbG9uZ2VyIG5lZWRlZFxuICAgIGNvbnN0IGFjdGl2ZUtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBjb25zdCBhY3RpdmVCYWRnZXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcblxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgY2VsbCA9IHRoaXMuc2ltLmdyaWRbcl1bY107XG4gICAgICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy5ncmlkVG9TY3JlZW4oYywgcik7XG5cbiAgICAgICAgLy8gRHJhdyBiYXNlIHRlcnJhaW4gZGlhbW9uZFxuICAgICAgICBpZiAoY2VsbC5iYXNlS2luZCA9PT0gJ3Nob3JlJykge1xuICAgICAgICAgIHRoaXMuZHJhd0lzb0RpYW1vbmQodGhpcy5ncmlkR3JhcGhpY3MsIHgsIHksIGh3LCBoaCwgMHg0Yjc3NDgsIDAuODgsIDB4MmM0YjJkLCAwLjcsIDEuMik7XG4gICAgICAgIH0gZWxzZSBpZiAoY2VsbC5iYXNlS2luZCA9PT0gJ3NwcmluZycpIHtcbiAgICAgICAgICB0aGlzLmRyYXdJc29EaWFtb25kKHRoaXMuZ3JpZEdyYXBoaWNzLCB4LCB5LCBodywgaGgsIDB4MjJkMWM0LCAwLjkyLCAweGQ0YWYzNywgMC45LCAyKTtcbiAgICAgICAgfSBlbHNlIGlmIChjZWxsLmJhc2VLaW5kID09PSAnc2FsdHdhdGVyJykge1xuICAgICAgICAgIHRoaXMuZHJhd0lzb0RpYW1vbmQodGhpcy5ncmlkR3JhcGhpY3MsIHgsIHksIGh3LCBoaCwgMHgxNjIyMzYsIDAuNjgsIDB4M2I1ODc4LCAwLjQsIDEpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIFNoYWxsb3cgbGFrZSB0aWxlXG4gICAgICAgICAgY29uc3QgZmlsbENvbCA9IGNlbGwuc2FsaW5pemVkID8gMHgyYzNjNTQgOiBjZWxsLmZyZXNod2F0ZXJSZWFjaCA/IDB4MjRiOGFhIDogMHgxZThmODQ7XG4gICAgICAgICAgY29uc3QgZmlsbEFscGhhID0gY2VsbC5zYWxpbml6ZWQgPyAwLjUyIDogY2VsbC5mcmVzaHdhdGVyUmVhY2ggPyAwLjM0IDogMC4yMDtcbiAgICAgICAgICBjb25zdCBzdHJva2VDb2wgPSBjZWxsLmlzRGlrZUxpbmUgPyAweGQ0YWYzNyA6IDB4N2JlMGQ2O1xuICAgICAgICAgIGNvbnN0IHN0cm9rZUFscGhhID0gY2VsbC5pc0Rpa2VMaW5lID8gMC43NSA6IDAuMjg7XG4gICAgICAgICAgdGhpcy5kcmF3SXNvRGlhbW9uZChcbiAgICAgICAgICAgIHRoaXMuZ3JpZEdyYXBoaWNzLFxuICAgICAgICAgICAgeCxcbiAgICAgICAgICAgIHksXG4gICAgICAgICAgICBodyxcbiAgICAgICAgICAgIGhoLFxuICAgICAgICAgICAgZmlsbENvbCxcbiAgICAgICAgICAgIGZpbGxBbHBoYSxcbiAgICAgICAgICAgIHN0cm9rZUNvbCxcbiAgICAgICAgICAgIHN0cm9rZUFscGhhLFxuICAgICAgICAgICAgY2VsbC5pc0Rpa2VMaW5lID8gMiA6IDEsXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENhbmFsIHRpbGUgYnJpZ2h0IHR1cnF1b2lzZSBjaGFubmVsXG4gICAgICAgIGlmIChjZWxsLmtpbmQgPT09ICdjYW5hbCcpIHtcbiAgICAgICAgICBjb25zdCBjYW5hbENvbCA9IGNlbGwuY29ubmVjdGVkQ2FuYWwgPyAweDJkZTNkNiA6IDB4MWNhMzliO1xuICAgICAgICAgIHRoaXMuZHJhd0lzb0RpYW1vbmQoXG4gICAgICAgICAgICB0aGlzLmdyaWRHcmFwaGljcyxcbiAgICAgICAgICAgIHgsXG4gICAgICAgICAgICB5LFxuICAgICAgICAgICAgaHcgKiAwLjk0LFxuICAgICAgICAgICAgaGggKiAwLjk0LFxuICAgICAgICAgICAgY2FuYWxDb2wsXG4gICAgICAgICAgICAwLjc4LFxuICAgICAgICAgICAgMHhiZmZjZjcsXG4gICAgICAgICAgICAwLjg1LFxuICAgICAgICAgICAgMS42LFxuICAgICAgICAgICk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBCdWlsZGluZyBzcHJpdGVzXG4gICAgICAgIGNvbnN0IHNwcml0ZUtleSA9IHRoaXMuc3ByaXRlS2V5Rm9yS2luZChjZWxsLmtpbmQpO1xuICAgICAgICBjb25zdCBrZXkgPSBgJHtjfSwke3J9YDtcbiAgICAgICAgaWYgKHNwcml0ZUtleSkge1xuICAgICAgICAgIGFjdGl2ZUtleXMuYWRkKGtleSk7XG4gICAgICAgICAgbGV0IGltZyA9IHRoaXMudGlsZVNwcml0ZXMuZ2V0KGtleSk7XG4gICAgICAgICAgaWYgKCFpbWcpIHtcbiAgICAgICAgICAgIGltZyA9IHRoaXMuYWRkLmltYWdlKHgsIHksIHNwcml0ZUtleSk7XG4gICAgICAgICAgICB0aGlzLnRpbGVTcHJpdGVzLnNldChrZXksIGltZyk7XG4gICAgICAgICAgfSBlbHNlIGlmIChpbWcudGV4dHVyZS5rZXkgIT09IHNwcml0ZUtleSkge1xuICAgICAgICAgICAgaW1nLnNldFRleHR1cmUoc3ByaXRlS2V5KTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBTY2FsZSBzcHJpdGUgbmVhdGx5IG9udG8gdGhlIGlzb21ldHJpYyBkaWFtb25kXG4gICAgICAgICAgY29uc3Qgc2NhbGUgPSAodGhpcy50aWxlVyAqIDEuMDYpIC8gMjU2O1xuICAgICAgICAgIGltZy5zZXRQb3NpdGlvbih4LCB5IC0gdGhpcy50aWxlSCAqIDAuMTIpO1xuICAgICAgICAgIGltZy5zZXRTY2FsZShzY2FsZSk7XG4gICAgICAgICAgaW1nLnNldERlcHRoKDIwICsgKHIgKyBjKSAqIDIpO1xuXG4gICAgICAgICAgaWYgKGNlbGwua2luZCA9PT0gJ2NoaW5hbXBhJyAmJiBjZWxsLnNhbGluaXplZCkge1xuICAgICAgICAgICAgaW1nLnNldFRpbnQoMHhhN2I3YzkpO1xuICAgICAgICAgIH0gZWxzZSBpZiAoY2VsbC5raW5kID09PSAnY2F1c2V3YXknICYmICFjZWxsLmRyYXdicmlkZ2VPcGVuKSB7XG4gICAgICAgICAgICBpbWcuc2V0VGludCgweGY0ZDU4ZCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGltZy5jbGVhclRpbnQoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTdGF0dXMgYmFkZ2Ugb24gc2FsaW5pemVkIGNoaW5hbXBhcyBvciBoaWdobGFuZCBzcHJpbmdzXG4gICAgICAgIGlmIChjZWxsLmtpbmQgPT09ICdjaGluYW1wYScgJiYgY2VsbC5zYWxpbml6ZWQpIHtcbiAgICAgICAgICBhY3RpdmVCYWRnZXMuYWRkKGtleSk7XG4gICAgICAgICAgdGhpcy51cHNlcnRCYWRnZShrZXksIHgsIHkgLSB0aGlzLnRpbGVIICogMC4zNSwgJ1NBTFQhJywgJyNmZjhlNzInLCAxODApO1xuICAgICAgICB9IGVsc2UgaWYgKGNlbGwuYmFzZUtpbmQgPT09ICdzcHJpbmcnICYmIHIgPT09IDQpIHtcbiAgICAgICAgICBhY3RpdmVCYWRnZXMuYWRkKGtleSk7XG4gICAgICAgICAgdGhpcy51cHNlcnRCYWRnZShrZXksIHggLSA0LCB5IC0gdGhpcy50aWxlSCAqIDAuMzgsICdTUFJJTkcnLCAnIzdmZmFmMCcsIDE4MCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtrLCBzcHJpdGVdIG9mIHRoaXMudGlsZVNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUtleXMuaGFzKGspKSB7XG4gICAgICAgIHNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMudGlsZVNwcml0ZXMuZGVsZXRlKGspO1xuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtrLCB0eHRdIG9mIHRoaXMuYmFkZ2VUZXh0cy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlQmFkZ2VzLmhhcyhrKSkge1xuICAgICAgICB0eHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmJhZGdlVGV4dHMuZGVsZXRlKGspO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3luY0Nhbm9lcygpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cHNlcnRCYWRnZShcbiAgICBrZXk6IHN0cmluZyxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIGxhYmVsOiBzdHJpbmcsXG4gICAgY29sb3I6IHN0cmluZyxcbiAgICBkZXB0aDogbnVtYmVyLFxuICApOiB2b2lkIHtcbiAgICBsZXQgdHh0ID0gdGhpcy5iYWRnZVRleHRzLmdldChrZXkpO1xuICAgIGlmICghdHh0KSB7XG4gICAgICB0eHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCh4LCB5LCBsYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFVSSwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcixcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDIwLDI0LDMwLDAuODIpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgdGhpcy5iYWRnZVRleHRzLnNldChrZXksIHR4dCk7XG4gICAgfVxuICAgIHR4dC5zZXRUZXh0KGxhYmVsKTtcbiAgICB0eHQuc2V0UG9zaXRpb24oeCwgeSk7XG4gICAgdHh0LnNldERlcHRoKGRlcHRoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3ByaXRlS2V5Rm9yS2luZChraW5kOiBHcmlkQ2VsbFsna2luZCddKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgc3dpdGNoIChraW5kKSB7XG4gICAgICBjYXNlICdjaXR5JzpcbiAgICAgICAgcmV0dXJuICd0aWxlX2NpdHlfcGxhemEnO1xuICAgICAgY2FzZSAnY2hpbmFtcGEnOlxuICAgICAgICByZXR1cm4gJ3RpbGVfY2hpbmFtcGEnO1xuICAgICAgY2FzZSAnZGlrZSc6XG4gICAgICAgIHJldHVybiAndGlsZV9kaWtlJztcbiAgICAgIGNhc2UgJ2FxdWVkdWN0JzpcbiAgICAgICAgcmV0dXJuICd0aWxlX2FxdWVkdWN0JztcbiAgICAgIGNhc2UgJ2NhdXNld2F5JzpcbiAgICAgICAgcmV0dXJuICd0aWxlX2NhdXNld2F5JztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0Nhbm9lcygpOiB2b2lkIHtcbiAgICBjb25zdCBwYXRocyA9IHRoaXMuc2ltLmNhbm9lUGF0aHM7XG4gICAgLy8gTWF0Y2ggdmlzdWFsIGNhbm9lIGNvdW50IHRvIGFjdGl2ZSBjYW5vZSBwYXRocyAodXAgdG8gOClcbiAgICBjb25zdCBkZXNpcmVkID0gTWF0aC5taW4oOCwgcGF0aHMubGVuZ3RoKTtcbiAgICB3aGlsZSAodGhpcy5jYW5vZXMubGVuZ3RoID4gZGVzaXJlZCkge1xuICAgICAgY29uc3QgcmVtb3ZlZCA9IHRoaXMuY2Fub2VzLnBvcCgpO1xuICAgICAgcmVtb3ZlZD8uc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgd2hpbGUgKHRoaXMuY2Fub2VzLmxlbmd0aCA8IGRlc2lyZWQpIHtcbiAgICAgIGNvbnN0IGlkeCA9IHRoaXMuY2Fub2VzLmxlbmd0aDtcbiAgICAgIGNvbnN0IHN0YXJ0UHQgPSBwYXRoc1tpZHhdLndheXBvaW50c1swXTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvU2NyZWVuKHN0YXJ0UHQuY29sLCBzdGFydFB0LnJvdyk7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShwb3MueCwgcG9zLnksICdzcHJpdGVfY2Fub2UnKTtcbiAgICAgIHNwcml0ZS5zZXRTY2FsZSgodGhpcy50aWxlVyAqIDAuNDIpIC8gMjU2KTtcbiAgICAgIHNwcml0ZS5zZXREZXB0aCgxNTApO1xuICAgICAgdGhpcy5jYW5vZXMucHVzaCh7XG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgcGF0aEluZGV4OiBpZHgsXG4gICAgICAgIHNlZ21lbnRJbmRleDogMCxcbiAgICAgICAgdDogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgZGlyOiAxLFxuICAgICAgICBzcGVlZDogMC43NSArIE1hdGgucmFuZG9tKCkgKiAwLjM1LFxuICAgICAgfSk7XG4gICAgfVxuICAgIC8vIFVwZGF0ZSBzY2FsZSBvbiByZXNpemVcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jYW5vZXMpIHtcbiAgICAgIGMuc3ByaXRlLnNldFNjYWxlKCh0aGlzLnRpbGVXICogMC40MikgLyAyNTYpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy53YXRlclRpbWUgKz0gZHRTZWNvbmRzO1xuXG4gICAgaWYgKHRoaXMud2F0ZXJCZykge1xuICAgICAgdGhpcy53YXRlckJnLnRpbGVQb3NpdGlvblggPSB0aGlzLndhdGVyVGltZSAqIDk7XG4gICAgICB0aGlzLndhdGVyQmcudGlsZVBvc2l0aW9uWSA9IE1hdGguc2luKHRoaXMud2F0ZXJUaW1lICogMC40NSkgKiA2O1xuICAgIH1cblxuICAgIC8vIEFuaW1hdGUgdHJhZGluZyBjYW5vZXMgYWxvbmcgY29ubmVjdGVkIGNhbmFsIHBhdGhzXG4gICAgY29uc3QgcGF0aHMgPSB0aGlzLnNpbT8uY2Fub2VQYXRocyA/PyBbXTtcbiAgICBmb3IgKGNvbnN0IGNhbm9lIG9mIHRoaXMuY2Fub2VzKSB7XG4gICAgICBjb25zdCBwYXRoID0gcGF0aHNbY2Fub2UucGF0aEluZGV4XTtcbiAgICAgIGlmICghcGF0aCB8fCBwYXRoLndheXBvaW50cy5sZW5ndGggPCAyKSB7XG4gICAgICAgIGNhbm9lLnNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjYW5vZS5zcHJpdGUuc2V0VmlzaWJsZSh0cnVlKTtcblxuICAgICAgY2Fub2UudCArPSBkdFNlY29uZHMgKiBjYW5vZS5zcGVlZCAqIGNhbm9lLmRpcjtcbiAgICAgIGlmIChjYW5vZS50ID49IDEpIHtcbiAgICAgICAgY2Fub2UudCA9IDA7XG4gICAgICAgIGNhbm9lLnNlZ21lbnRJbmRleCsrO1xuICAgICAgICBpZiAoY2Fub2Uuc2VnbWVudEluZGV4ID49IHBhdGgud2F5cG9pbnRzLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgICBjYW5vZS5zZWdtZW50SW5kZXggPSBwYXRoLndheXBvaW50cy5sZW5ndGggLSAyO1xuICAgICAgICAgIGNhbm9lLnQgPSAxO1xuICAgICAgICAgIGNhbm9lLmRpciA9IC0xO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGNhbm9lLnQgPD0gMCkge1xuICAgICAgICBjYW5vZS50ID0gMTtcbiAgICAgICAgY2Fub2Uuc2VnbWVudEluZGV4LS07XG4gICAgICAgIGlmIChjYW5vZS5zZWdtZW50SW5kZXggPCAwKSB7XG4gICAgICAgICAgY2Fub2Uuc2VnbWVudEluZGV4ID0gMDtcbiAgICAgICAgICBjYW5vZS50ID0gMDtcbiAgICAgICAgICBjYW5vZS5kaXIgPSAxO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGEgPSBwYXRoLndheXBvaW50c1tjYW5vZS5zZWdtZW50SW5kZXhdO1xuICAgICAgY29uc3QgYiA9IHBhdGgud2F5cG9pbnRzW2Nhbm9lLnNlZ21lbnRJbmRleCArIDFdO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHBhID0gdGhpcy5ncmlkVG9TY3JlZW4oYS5jb2wsIGEucm93KTtcbiAgICAgIGNvbnN0IHBiID0gdGhpcy5ncmlkVG9TY3JlZW4oYi5jb2wsIGIucm93KTtcbiAgICAgIGNvbnN0IHggPSBQaGFzZXIuTWF0aC5MaW5lYXIocGEueCwgcGIueCwgY2Fub2UudCk7XG4gICAgICBjb25zdCB5ID0gUGhhc2VyLk1hdGguTGluZWFyKHBhLnksIHBiLnksIGNhbm9lLnQpO1xuICAgICAgY2Fub2Uuc3ByaXRlLnNldFBvc2l0aW9uKHgsIHkpO1xuICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKFxuICAgICAgICAocGIueSAtIHBhLnkpICogY2Fub2UuZGlyLFxuICAgICAgICAocGIueCAtIHBhLngpICogY2Fub2UuZGlyLFxuICAgICAgKTtcbiAgICAgIGNhbm9lLnNwcml0ZS5zZXRSb3RhdGlvbihhbmdsZSk7XG4gICAgICBjYW5vZS5zcHJpdGUuc2V0RGVwdGgoMTQ1ICsgTWF0aC5mbG9vcih5ICogMC4xKSk7XG4gICAgfVxuXG4gICAgLy8gRHJhdyBhbmltYXRlZCBvdmVybGF5cyAoZWFzdGVybiBzYWx0d2F0ZXIgd2F2ZXMsIHR1dG9yaWFsIHRhcmdldCBwdWxzZSwgaG92ZXIgZGlhbW9uZClcbiAgICB0aGlzLmRyYXdEeW5hbWljT3ZlcmxheXMoZHRTZWNvbmRzKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0R5bmFtaWNPdmVybGF5cyhkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5vdmVybGF5R3JhcGhpY3MgfHwgIXRoaXMuaG92ZXJHcmFwaGljcykgcmV0dXJuO1xuICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLmNsZWFyKCk7XG4gICAgdGhpcy5ob3ZlckdyYXBoaWNzLmNsZWFyKCk7XG5cbiAgICBjb25zdCBodyA9IHRoaXMudGlsZVcgKiAwLjU7XG4gICAgY29uc3QgaGggPSB0aGlzLnRpbGVIICogMC41O1xuXG4gICAgLy8gRmxvb2Qgc3VyZ2UgdmlzdWFsIHdhdmUgc3dlZXBcbiAgICBpZiAodGhpcy5mbG9vZFdhdmVUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuZmxvb2RXYXZlVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmZsb29kV2F2ZVRpbWVyIC0gZHRTZWNvbmRzKTtcbiAgICAgIGNvbnN0IHdhdmVBbHBoYSA9IE1hdGguc2luKCh0aGlzLmZsb29kV2F2ZVRpbWVyIC8gMS42KSAqIE1hdGguUEkpICogMC41O1xuICAgICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgICBmb3IgKGxldCBjID0gRElLRV9DT0w7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICAgIGNvbnN0IHAgPSB0aGlzLmdyaWRUb1NjcmVlbihjLCByKTtcbiAgICAgICAgICB0aGlzLmRyYXdJc29EaWFtb25kKHRoaXMub3ZlcmxheUdyYXBoaWNzLCBwLngsIHAueSwgaHcsIGhoLCAweDM4YmRmOCwgd2F2ZUFscGhhKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFB1bHNpbmcgdHV0b3JpYWwgdGFyZ2V0IGNlbGxcbiAgICBpZiAodGhpcy50dXRvcmlhbEhpZ2hsaWdodENlbGwpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmdyaWRUb1NjcmVlbih0aGlzLnR1dG9yaWFsSGlnaGxpZ2h0Q2VsbC5jb2wsIHRoaXMudHV0b3JpYWxIaWdobGlnaHRDZWxsLnJvdyk7XG4gICAgICBjb25zdCBwdWxzZSA9IDAuNTUgKyAwLjQ1ICogTWF0aC5zaW4odGhpcy53YXRlclRpbWUgKiA1LjIpO1xuICAgICAgdGhpcy5kcmF3SXNvRGlhbW9uZChcbiAgICAgICAgdGhpcy5ob3ZlckdyYXBoaWNzLFxuICAgICAgICBwLngsXG4gICAgICAgIHAueSxcbiAgICAgICAgaHcgKiAwLjk2LFxuICAgICAgICBoaCAqIDAuOTYsXG4gICAgICAgIDB4ZjJkMDZiLFxuICAgICAgICAwLjE4ICsgcHVsc2UgKiAwLjIsXG4gICAgICAgIDB4ZjJkMDZiLFxuICAgICAgICAwLjk1LFxuICAgICAgICAyLjgsXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIEhvdmVyZWQgdGlsZSBoaWdobGlnaHRcbiAgICBpZiAodGhpcy5ob3ZlcmVkQ2VsbCAmJiB0aGlzLmlzUGxheWluZykge1xuICAgICAgY29uc3QgeyBjb2wsIHJvdyB9ID0gdGhpcy5ob3ZlcmVkQ2VsbDtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmdyaWRUb1NjcmVlbihjb2wsIHJvdyk7XG4gICAgICBjb25zdCBjaGVjayA9IHRoaXMuc2ltLmNhblBsYWNlKHRoaXMuc2VsZWN0ZWRUb29sLCBjb2wsIHJvdyk7XG4gICAgICBjb25zdCBzdHJva2UgPSBjaGVjay5vayA/IDB4NmRlMDlmIDogMHhmZjdiNjE7XG4gICAgICBjb25zdCBmaWxsID0gY2hlY2sub2sgPyAweDZkZTA5ZiA6IDB4ZmY3YjYxO1xuICAgICAgdGhpcy5kcmF3SXNvRGlhbW9uZChcbiAgICAgICAgdGhpcy5ob3ZlckdyYXBoaWNzLFxuICAgICAgICBwLngsXG4gICAgICAgIHAueSxcbiAgICAgICAgaHcgKiAwLjk1LFxuICAgICAgICBoaCAqIDAuOTUsXG4gICAgICAgIGZpbGwsXG4gICAgICAgIDAuMjIsXG4gICAgICAgIHN0cm9rZSxcbiAgICAgICAgMC45MixcbiAgICAgICAgMi40LFxuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIGRlbHRhIC8gMTAwMCk7XG4gICAgdGhpcy5zdGVwU2ltKGR0KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENPTkNFUFRTLCBUT09MX0xBQkVMUywgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBHT0FMX0ZPT0QsIEdPQUxfUE9QLCBHT0FMX1dBVEVSLCBMYWtlU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBDb25jZXB0SWQsIEdyaWRDZWxsLCBTZWFzb25SZXBvcnQsIFRvb2xJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFVJQ2FsbGJhY2tzIHtcbiAgb25TdGFydEdhbWU6ICgpID0+IHZvaWQ7XG4gIG9uU2VsZWN0VG9vbDogKHRvb2w6IFRvb2xJZCkgPT4gdm9pZDtcbiAgb25BZHZhbmNlU2Vhc29uOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZU11dGU6ICgpID0+IHZvaWQ7XG4gIG9uVHV0b3JpYWxDb250aW51ZTogKCkgPT4gdm9pZDtcbiAgb25UdXRvcmlhbFNraXA6ICgpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgb25Db250aW51ZVNhbmRib3g6ICgpID0+IHZvaWQ7XG4gIG9uTW9kYWxVaUNsaWNrOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgVUlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSB1aUxheWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLWxheWVyJykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB2YWxGb29kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1mb29kJykhO1xuICBwcml2YXRlIHZhbFdhdGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC13YXRlcicpITtcbiAgcHJpdmF0ZSB2YWxGbG9vZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtZmxvb2QnKSE7XG4gIHByaXZhdGUgdmFsUG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1wb3AnKSE7XG4gIHByaXZhdGUgdmFsSmFkZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtamFkZScpITtcbiAgcHJpdmF0ZSB2YWxTZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXNlYXNvbicpITtcbiAgcHJpdmF0ZSBzZWFzb25CYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFzb24tYmFkZ2UnKSE7XG5cbiAgcHJpdmF0ZSBnb2FsUG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvYWwtcG9wJykhO1xuICBwcml2YXRlIGdvYWxGb29kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvYWwtZm9vZCcpITtcbiAgcHJpdmF0ZSBnb2FsV2F0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ29hbC13YXRlcicpITtcbiAgcHJpdmF0ZSBnb2FsRmxvb2QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ29hbC1mbG9vZCcpITtcblxuICBwcml2YXRlIGJ0bkdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5OZXh0U2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXh0LXNlYXNvbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG5leHRTZWFzb25TdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmV4dC1zZWFzb24tc3ViJykhO1xuICBwcml2YXRlIHRvb2xCdXR0b25zID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRvb2wtYnRuJykpO1xuICBwcml2YXRlIHRpbGVUb29sdGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpbGUtdG9vbHRpcCcpITtcblxuICBwcml2YXRlIHR1dG9yaWFsQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1jYXJkJykhO1xuICBwcml2YXRlIHR1dFN0ZXBUYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LXN0ZXAtdGFnJykhO1xuICBwcml2YXRlIHR1dFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC10aXRsZScpITtcbiAgcHJpdmF0ZSB0dXRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dC1ib2R5JykhO1xuICBwcml2YXRlIHR1dEhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0LWhpbnQnKSE7XG4gIHByaXZhdGUgYnRuVHV0TmV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0LW5leHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5UdXRTa2lwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10dXQtc2tpcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgY29uY2VwdE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtbW9kYWwnKSE7XG4gIHByaXZhdGUgY29uY2VwdFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb25jZXB0LXRhZycpITtcbiAgcHJpdmF0ZSBjb25jZXB0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC10aXRsZScpITtcbiAgcHJpdmF0ZSBjb25jZXB0UGxhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uY2VwdC1wbGFpbicpITtcbiAgcHJpdmF0ZSBjb25jZXB0UmVhbHdvcmxkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtcmVhbHdvcmxkJykhO1xuICBwcml2YXRlIGNvbmNlcHRSdWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbmNlcHQtcnVsZScpITtcbiAgcHJpdmF0ZSBidG5Db25jZXB0Q2xvc2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbmNlcHQtY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGdsb3NzYXJ5TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbW9kYWwnKSE7XG4gIHByaXZhdGUgZ2xvc3NhcnlMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LWxpc3QnKSE7XG4gIHByaXZhdGUgYnRuR2xvc3NhcnlDbG9zZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3NhcnktY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVuZGdhbWVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmRnYW1lLW1vZGFsJykhO1xuICBwcml2YXRlIGVuZGdhbWVUYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kZ2FtZS10YWcnKSE7XG4gIHByaXZhdGUgZW5kZ2FtZVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZGdhbWUtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kZ2FtZUJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kZ2FtZS1ib2R5JykhO1xuICBwcml2YXRlIGVuZGdhbWVTdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmRnYW1lLXN0YXRzJykhO1xuICBwcml2YXRlIGJ0bkNvbnRpbnVlU2FuZGJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29udGludWUtc2FuZGJveCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgc2Vhc29uVG9hc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLXRvYXN0JykhO1xuICBwcml2YXRlIHRvYXN0VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtdGl0bGUnKSE7XG4gIHByaXZhdGUgdG9hc3RCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LWJvZHknKSE7XG4gIHByaXZhdGUgdG9hc3RUaW1lb3V0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGNhbGxiYWNrczogVUlDYWxsYmFja3M7XG4gIHByaXZhdGUgY29uY2VwdFF1ZXVlOiBDb25jZXB0SWRbXSA9IFtdO1xuICBwcml2YXRlIGFjdGl2ZUNvbmNlcHQ6IENvbmNlcHRJZCB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKGNhbGxiYWNrczogVUlDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIGZvciAoY29uc3QgYnRuIG9mIHRoaXMudG9vbEJ1dHRvbnMpIHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgdG9vbCA9IGJ0bi5kYXRhc2V0LnRvb2wgYXMgVG9vbElkO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdFRvb2wodG9vbCk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmJ0bk5leHRTZWFzb24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkFkdmFuY2VTZWFzb24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlTXV0ZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5UdXROZXh0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25UdXRvcmlhbENvbnRpbnVlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blR1dFNraXAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblR1dG9yaWFsU2tpcCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Db25jZXB0Q2xvc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbk1vZGFsVWlDbGljaygpO1xuICAgICAgdGhpcy5jbG9zZUNvbmNlcHRNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5HbG9zc2FyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uTW9kYWxVaUNsaWNrKCk7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkdsb3NzYXJ5Q2xvc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbk1vZGFsVWlDbGljaygpO1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25SZXN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbnRpbnVlU2FuZGJveC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5kZ2FtZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25Db250aW51ZVNhbmRib3goKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VGl0bGUoKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZW5kZ2FtZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93R2FtZXBsYXkoKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuZW5kZ2FtZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVkTGFiZWwobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICB9XG5cbiAgcHVibGljIHNldFNlbGVjdGVkVG9vbCh0b29sOiBUb29sSWQpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLnRvb2xCdXR0b25zKSB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYnRuLmRhdGFzZXQudG9vbCA9PT0gdG9vbCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZU1ldHJpY3Moc2ltOiBMYWtlU2ltdWxhdGlvbik6IHZvaWQge1xuICAgIGNvbnN0IG0gPSBzaW0ubWV0cmljcztcbiAgICB0aGlzLnZhbEZvb2QudGV4dENvbnRlbnQgPSBTdHJpbmcobS5mb29kWWllbGQpO1xuICAgIHRoaXMudmFsV2F0ZXIudGV4dENvbnRlbnQgPSBgJHttLmZyZXNod2F0ZXJQY3R9JWA7XG4gICAgdGhpcy52YWxGbG9vZC50ZXh0Q29udGVudCA9IGAke20uZmxvb2RQcm90ZWN0aW9uUGN0fSVgO1xuICAgIHRoaXMudmFsRmxvb2QuY2xhc3NOYW1lID0gYG1ldHJpYy12YWx1ZSAke20uZmxvb2RQcm90ZWN0aW9uUGN0ID49IDcwID8gJ2phZGUnIDogbS5mbG9vZFByb3RlY3Rpb25QY3QgPCA0NSA/ICd3YXJuJyA6ICcnfWA7XG4gICAgdGhpcy52YWxQb3AudGV4dENvbnRlbnQgPSBTdHJpbmcobS5wb3B1bGF0aW9uKTtcbiAgICB0aGlzLnZhbEphZGUudGV4dENvbnRlbnQgPSBTdHJpbmcobS5qYWRlKTtcblxuICAgIGNvbnN0IHNlYXNvbkxhYmVsID1cbiAgICAgIG0uc2Vhc29uVHlwZSA9PT0gJ21ham9yX2Zsb29kJ1xuICAgICAgICA/IGBTZWFzb24gJHttLnNlYXNvbk51bWJlcn0gXHUwMEI3IE1BSk9SIEZMT09EYFxuICAgICAgICA6IG0uc2Vhc29uVHlwZSA9PT0gJ3JhaW55J1xuICAgICAgICAgID8gYFNlYXNvbiAke20uc2Vhc29uTnVtYmVyfSBcdTAwQjcgUmFpbnkgU3VyZ2VgXG4gICAgICAgICAgOiBgU2Vhc29uICR7bS5zZWFzb25OdW1iZXJ9IFx1MDBCNyBEcnlgO1xuICAgIHRoaXMudmFsU2Vhc29uLnRleHRDb250ZW50ID0gc2Vhc29uTGFiZWw7XG4gICAgdGhpcy5zZWFzb25CYWRnZS5jbGFzc0xpc3QudG9nZ2xlKCdyYWlueScsIG0uc2Vhc29uVHlwZSAhPT0gJ2RyeScpO1xuICAgIHRoaXMubmV4dFNlYXNvblN1Yi50ZXh0Q29udGVudCA9XG4gICAgICBtLnNlYXNvblR5cGUgPT09ICdkcnknID8gYCske20uamFkZUluY29tZX0gSmFkZWAgOiAnVGVzdCBGbG9vZCBHdWFyZCEnO1xuXG4gICAgLy8gR29hbCBzdHJpcFxuICAgIHRoaXMuZ29hbFBvcC50ZXh0Q29udGVudCA9IGBQb3AgJHttLnBvcHVsYXRpb259LyR7R09BTF9QT1B9YDtcbiAgICB0aGlzLmdvYWxQb3AuY2xhc3NMaXN0LnRvZ2dsZSgnZG9uZScsIG0ucG9wdWxhdGlvbiA+PSBHT0FMX1BPUCk7XG4gICAgdGhpcy5nb2FsRm9vZC50ZXh0Q29udGVudCA9IGBGb29kICR7bS5mb29kWWllbGR9LyR7R09BTF9GT09EfWA7XG4gICAgdGhpcy5nb2FsRm9vZC5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJywgbS5mb29kWWllbGQgPj0gR09BTF9GT09EKTtcbiAgICB0aGlzLmdvYWxXYXRlci50ZXh0Q29udGVudCA9IGBGcmVzaHdhdGVyICR7bS5mcmVzaHdhdGVyUGN0fSUvJHtHT0FMX1dBVEVSfSVgO1xuICAgIHRoaXMuZ29hbFdhdGVyLmNsYXNzTGlzdC50b2dnbGUoJ2RvbmUnLCBtLmZyZXNod2F0ZXJQY3QgPj0gR09BTF9XQVRFUik7XG4gICAgdGhpcy5nb2FsRmxvb2QudGV4dENvbnRlbnQgPSBtLnN1cnZpdmVkRmxvb2RTdXJnZVxuICAgICAgPyAnRmxvb2QgU3VyZ2UgU3Vydml2ZWQnXG4gICAgICA6ICdTdXJ2aXZlIEZsb29kIFN1cmdlJztcbiAgICB0aGlzLmdvYWxGbG9vZC5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJywgbS5zdXJ2aXZlZEZsb29kU3VyZ2UpO1xuXG4gICAgdGhpcy5yZWZyZXNoR2xvc3Nhcnkoc2ltLnVubG9ja2VkQ29uY2VwdHMpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZVR1dG9yaWFsKGFjdGl2ZTogYm9vbGVhbiwgc3RlcEluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLnRvb2xCdXR0b25zKSB7XG4gICAgICBidG4uY2xhc3NMaXN0LnJlbW92ZSgncHVsc2UtZ3VpZGUnKTtcbiAgICB9XG4gICAgdGhpcy5idG5OZXh0U2Vhc29uLmNsYXNzTGlzdC5yZW1vdmUoJ3B1bHNlLWd1aWRlJyk7XG5cbiAgICBpZiAoIWFjdGl2ZSB8fCBzdGVwSW5kZXggPj0gVFVUT1JJQUxfU1RFUFMubGVuZ3RoKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBzdGVwID0gVFVUT1JJQUxfU1RFUFNbc3RlcEluZGV4XTtcbiAgICB0aGlzLnR1dG9yaWFsQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnR1dFN0ZXBUYWcudGV4dENvbnRlbnQgPSBgR3VpZGUgJHtzdGVwSW5kZXggKyAxfSBvZiAke1RVVE9SSUFMX1NURVBTLmxlbmd0aH1gO1xuICAgIHRoaXMudHV0VGl0bGUudGV4dENvbnRlbnQgPSBzdGVwLnRpdGxlO1xuICAgIHRoaXMudHV0Qm9keS50ZXh0Q29udGVudCA9IHN0ZXAuYm9keTtcbiAgICB0aGlzLnR1dEhpbnQudGV4dENvbnRlbnQgPSBzdGVwLmhpbnQ7XG4gICAgdGhpcy5idG5UdXROZXh0LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzdGVwLm1hbnVhbENvbnRpbnVlKTtcblxuICAgIGlmIChzdGVwLmhpZ2hsaWdodFRvb2wpIHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMudG9vbEJ1dHRvbnMuZmluZCgoYikgPT4gYi5kYXRhc2V0LnRvb2wgPT09IHN0ZXAuaGlnaGxpZ2h0VG9vbCk7XG4gICAgICB0YXJnZXQ/LmNsYXNzTGlzdC5hZGQoJ3B1bHNlLWd1aWRlJyk7XG4gICAgfVxuICAgIGlmIChzdGVwLmhpZ2hsaWdodFNlYXNvbkJ0bikge1xuICAgICAgdGhpcy5idG5OZXh0U2Vhc29uLmNsYXNzTGlzdC5hZGQoJ3B1bHNlLWd1aWRlJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZUhvdmVyVG9vbHRpcChjZWxsOiBHcmlkQ2VsbCB8IG51bGwsIHNlbGVjdGVkVG9vbDogVG9vbElkKTogdm9pZCB7XG4gICAgaWYgKCFjZWxsKSB7XG4gICAgICB0aGlzLnRpbGVUb29sdGlwLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnRpbGVUb29sdGlwLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmIChjZWxsLmtpbmQgPT09ICdjaGluYW1wYScpIHtcbiAgICAgIHRoaXMudGlsZVRvb2x0aXAudGV4dENvbnRlbnQgPSBjZWxsLnNhbGluaXplZFxuICAgICAgICA/ICdDaGluYW1wYSAoU0FMSU5JWkVEISAwIEZvb2QpIFx1MjAxNCBCbG9jayBlYXN0ZXJuIHNhbHR3YXRlciB3aXRoIFNhbHQgRGlrZXMgb24gdGhlIGdvbGRlbiBsaW5lISdcbiAgICAgICAgOiBgQ2hpbmFtcGEgR2FyZGVuIFx1MDBCNyBZaWVsZDogKyR7Y2VsbC5mb29kWWllbGR9IEZvb2Qvc2Vhc29uICR7XG4gICAgICAgICAgICBjZWxsLmZyZXNod2F0ZXJSZWFjaCA/ICdcdTAwQjcgRnJlc2h3YXRlciBCb29zdGVkJyA6ICcnXG4gICAgICAgICAgfWA7XG4gICAgfSBlbHNlIGlmIChjZWxsLmtpbmQgPT09ICdjYW5hbCcpIHtcbiAgICAgIHRoaXMudGlsZVRvb2x0aXAudGV4dENvbnRlbnQgPSBjZWxsLmNvbm5lY3RlZENhbmFsXG4gICAgICAgID8gJ0Nhbm9lIENhbmFsIChDb25uZWN0ZWQgdG8gQ2l0eSkgXHUyMDE0IElycmlnYXRlcyBuZWFyYnkgQ2hpbmFtcGFzICYgY2FycmllcyB0cmFkaW5nIGNhbm9lcy4nXG4gICAgICAgIDogJ0Nhbm9lIENhbmFsIChEaXNjb25uZWN0ZWQpIFx1MjAxNCBDb25uZWN0IHRoaXMgY2FuYWwgdG8gdGhlIENlbnRyYWwgUGxhemEgc28gY2Fub2VzIGNhbiByZWFjaCBpdC4nO1xuICAgIH0gZWxzZSBpZiAoY2VsbC5raW5kID09PSAnYXF1ZWR1Y3QnKSB7XG4gICAgICB0aGlzLnRpbGVUb29sdGlwLnRleHRDb250ZW50ID0gY2VsbC5mcmVzaHdhdGVyUmVhY2hcbiAgICAgICAgPyAnRnJlc2h3YXRlciBBcXVlZHVjdCAoRmxvd2luZykgXHUyMDE0IENhcnJ5aW5nIGNsZWFuIHNwcmluZyB3YXRlciBmcm9tIHRoZSB3ZXN0ZXJuIGhpZ2hsYW5kcy4nXG4gICAgICAgIDogJ0ZyZXNod2F0ZXIgQXF1ZWR1Y3QgKERyeSkgXHUyMDE0IENvbm5lY3QgdG8gdGhlIHNwYXJrbGluZyB3ZXN0ZXJuIEhpZ2hsYW5kIFNwcmluZ3MgKGxlZnQgZWRnZSkuJztcbiAgICB9IGVsc2UgaWYgKGNlbGwua2luZCA9PT0gJ2Rpa2UnKSB7XG4gICAgICB0aGlzLnRpbGVUb29sdGlwLnRleHRDb250ZW50ID1cbiAgICAgICAgJ0dyZWF0IFNhbHR3YXRlciBEaWtlIFx1MjAxNCBCbG9ja3MgZWFzdGVybiBicmFja2lzaCBzYWx0d2F0ZXIgJiBib29zdHMgRmxvb2QgR3VhcmQuJztcbiAgICB9IGVsc2UgaWYgKGNlbGwua2luZCA9PT0gJ2NhdXNld2F5Jykge1xuICAgICAgdGhpcy50aWxlVG9vbHRpcC50ZXh0Q29udGVudCA9IGBSZW1vdmFibGUgQ2F1c2V3YXkgKERyYXdicmlkZ2UgJHtcbiAgICAgICAgY2VsbC5kcmF3YnJpZGdlT3BlbiA/ICdPUEVOIGZvciBjYW5vZXMgJiBkcmFpbmFnZScgOiAnQ0xPU0VEJ1xuICAgICAgfSkgXHUyMDE0IFRhcCBhZ2FpbiB3aXRoIENhdXNld2F5IHRvb2wgdG8gdG9nZ2xlLmA7XG4gICAgfSBlbHNlIGlmIChjZWxsLmtpbmQgPT09ICdjaXR5Jykge1xuICAgICAgdGhpcy50aWxlVG9vbHRpcC50ZXh0Q29udGVudCA9XG4gICAgICAgICdUZW5vY2h0aXRsYW4gQ2VyZW1vbmlhbCBQbGF6YSBcdTIwMTQgQ29ubmVjdCBDYW5hbHMsIEFxdWVkdWN0cywgYW5kIENhdXNld2F5cyBoZXJlISc7XG4gICAgfSBlbHNlIGlmIChjZWxsLmJhc2VLaW5kID09PSAnc3ByaW5nJykge1xuICAgICAgdGhpcy50aWxlVG9vbHRpcC50ZXh0Q29udGVudCA9XG4gICAgICAgICdDaGFwdWx0ZXBlYyBIaWdobGFuZCBTcHJpbmcgXHUyMDE0IFN0YXJ0IGFuIEFxdWVkdWN0IGNoYWluIG5leHQgdG8gdGhpcyBzcHJpbmcgdG8gcGlwZSBmcmVzaCB3YXRlci4nO1xuICAgIH0gZWxzZSBpZiAoY2VsbC5iYXNlS2luZCA9PT0gJ3NhbHR3YXRlcicpIHtcbiAgICAgIHRoaXMudGlsZVRvb2x0aXAudGV4dENvbnRlbnQgPVxuICAgICAgICAnRWFzdGVybiBCcmFja2lzaCBTYWx0d2F0ZXIgXHUyMDE0IFRvbyBzYWx0eSBmb3IgY3JvcHMuIFNlYWwgdGhlIGdvbGRlbiBkaWtlIGxpbmUgdG8ga2VlcCBpdCBvdXQhJztcbiAgICB9IGVsc2UgaWYgKGNlbGwuaXNEaWtlTGluZSkge1xuICAgICAgdGhpcy50aWxlVG9vbHRpcC50ZXh0Q29udGVudCA9IGBHb2xkZW4gRGlrZSBCb3VuZGFyeSBcdTIwMTQgSWRlYWwgc3BvdCBmb3IgYSBTYWx0d2F0ZXIgRGlrZSEgKFNlbGVjdGVkOiAke1RPT0xfTEFCRUxTW3NlbGVjdGVkVG9vbF19KWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGlsZVRvb2x0aXAudGV4dENvbnRlbnQgPSBgU2hhbGxvdyBMYWtlIFRleGNvY28ke1xuICAgICAgICBjZWxsLnNhbGluaXplZCA/ICcgKEJyYWNraXNoIFNlZXBhZ2UhKScgOiAnJ1xuICAgICAgfSBcdTIwMTQgVGFwIHRvIGJ1aWxkICR7VE9PTF9MQUJFTFNbc2VsZWN0ZWRUb29sXX0uYDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZW5xdWV1ZUNvbmNlcHRQb3B1cChjb25jZXB0SWQ6IENvbmNlcHRJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmFjdGl2ZUNvbmNlcHQgPT09IGNvbmNlcHRJZCB8fCB0aGlzLmNvbmNlcHRRdWV1ZS5pbmNsdWRlcyhjb25jZXB0SWQpKSByZXR1cm47XG4gICAgdGhpcy5jb25jZXB0UXVldWUucHVzaChjb25jZXB0SWQpO1xuICAgIGlmICghdGhpcy5hY3RpdmVDb25jZXB0KSB7XG4gICAgICB0aGlzLnNob3dOZXh0Q29uY2VwdCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2hvd05leHRDb25jZXB0KCk6IHZvaWQge1xuICAgIGNvbnN0IG5leHQgPSB0aGlzLmNvbmNlcHRRdWV1ZS5zaGlmdCgpO1xuICAgIGlmICghbmV4dCkge1xuICAgICAgdGhpcy5hY3RpdmVDb25jZXB0ID0gbnVsbDtcbiAgICAgIHRoaXMuY29uY2VwdE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmFjdGl2ZUNvbmNlcHQgPSBuZXh0O1xuICAgIGNvbnN0IGVudHJ5ID0gQ09OQ0VQVFNbbmV4dF07XG4gICAgdGhpcy5jb25jZXB0VGFnLnRleHRDb250ZW50ID0gZW50cnkuY2F0ZWdvcnk7XG4gICAgdGhpcy5jb25jZXB0VGl0bGUudGV4dENvbnRlbnQgPSBlbnRyeS50aXRsZTtcbiAgICB0aGlzLmNvbmNlcHRQbGFpbi50ZXh0Q29udGVudCA9IGVudHJ5LnBsYWluTGFuZ3VhZ2U7XG4gICAgdGhpcy5jb25jZXB0UmVhbHdvcmxkLnRleHRDb250ZW50ID0gZW50cnkucmVhbFdvcmxkQ29ubmVjdGlvbjtcbiAgICB0aGlzLmNvbmNlcHRSdWxlLnRleHRDb250ZW50ID0gZW50cnkuZ2FtZVJ1bGU7XG4gICAgdGhpcy5jb25jZXB0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgY2xvc2VDb25jZXB0TW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5zaG93TmV4dENvbmNlcHQoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaEdsb3NzYXJ5KHVubG9ja2VkOiBTZXQ8Q29uY2VwdElkPik6IHZvaWQge1xuICAgIGNvbnN0IG9yZGVyOiBDb25jZXB0SWRbXSA9IFtcbiAgICAgICdjaGluYW1wYScsXG4gICAgICAnY2FuYWwnLFxuICAgICAgJ2FxdWVkdWN0JyxcbiAgICAgICdkaWtlJyxcbiAgICAgICdjYXVzZXdheScsXG4gICAgICAnZmxvb2Rfc3VyZ2UnLFxuICAgICAgJ3NhbGluaXphdGlvbicsXG4gICAgXTtcbiAgICB0aGlzLmdsb3NzYXJ5TGlzdC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGlkIG9mIG9yZGVyKSB7XG4gICAgICBjb25zdCBlbnRyeSA9IENPTkNFUFRTW2lkXTtcbiAgICAgIGNvbnN0IGlzVW5sb2NrZWQgPSB1bmxvY2tlZC5oYXMoaWQpO1xuICAgICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkaXYuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWVudHJ5JztcbiAgICAgIGRpdi5pbm5lckhUTUwgPSBpc1VubG9ja2VkXG4gICAgICAgID8gYDxoMz4ke2VudHJ5LnRpdGxlfTwvaDM+XG4gICAgICAgICAgIDxwPiR7ZW50cnkucGxhaW5MYW5ndWFnZX08L3A+XG4gICAgICAgICAgIDxwIGNsYXNzPVwicnctbm90ZVwiPjxzdHJvbmc+UmVhbC1Xb3JsZCBFbmdpbmVlcmluZzo8L3N0cm9uZz4gJHtlbnRyeS5yZWFsV29ybGRDb25uZWN0aW9ufTwvcD5gXG4gICAgICAgIDogYDxoMz4ke2VudHJ5LnRpdGxlfSA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4OyBjb2xvcjojYzdiY2ExO1wiPihMb2NrZWQgXHUyMDE0IGRpc2NvdmVyIGluIHBsYXkpPC9zcGFuPjwvaDM+XG4gICAgICAgICAgIDxwIHN0eWxlPVwib3BhY2l0eTowLjc1O1wiPlNlbGVjdCBvciBlbmNvdW50ZXIgdGhpcyBoeWRyYXVsaWMgc3lzdGVtIGluIExha2UgVGV4Y29jbyB0byB1bmxvY2sgaXRzIGZ1bGwgZmllbGQgZ3VpZGUgbm90ZXMuPC9wPmA7XG4gICAgICB0aGlzLmdsb3NzYXJ5TGlzdC5hcHBlbmRDaGlsZChkaXYpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzaG93U2Vhc29uVG9hc3QocmVwb3J0OiBTZWFzb25SZXBvcnQpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0VGl0bGUudGV4dENvbnRlbnQgPSByZXBvcnQudGl0bGU7XG4gICAgdGhpcy50b2FzdEJvZHkudGV4dENvbnRlbnQgPSByZXBvcnQuc3VtbWFyeTtcbiAgICB0aGlzLnNlYXNvblRvYXN0LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZW91dCAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZW91dCk7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5zZWFzb25Ub2FzdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9LCAzMjAwKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93RW5kZ2FtZShvdXRjb21lOiAndmljdG9yeScgfCAnZGVmZWF0Jywgc2ltOiBMYWtlU2ltdWxhdGlvbik6IHZvaWQge1xuICAgIGNvbnN0IG0gPSBzaW0ubWV0cmljcztcbiAgICBpZiAob3V0Y29tZSA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICB0aGlzLmVuZGdhbWVUYWcudGV4dENvbnRlbnQgPSAnQ2hpZWYgSHlkcmF1bGljIFBsYW5uZXIgVmljdG9yeSc7XG4gICAgICB0aGlzLmVuZGdhbWVUaXRsZS50ZXh0Q29udGVudCA9ICdUZW5vY2h0aXRsYW4gRmxvdXJpc2hlcyEnO1xuICAgICAgdGhpcy5lbmRnYW1lQm9keS50ZXh0Q29udGVudCA9XG4gICAgICAgICdZb3UgZW5naW5lZXJlZCBhIHJlc2lsaWVudCBpc2xhbmQgY2FwaXRhbCBpbiBMYWtlIFRleGNvY28gXHUyMDE0IGZlZWRpbmcgb3ZlciAyMjAgY2l0aXplbnMgd2l0aCBjaGluYW1wYSBnYXJkZW5zLCBwaXBpbmcgZnJlc2ggc3ByaW5nIHdhdGVyLCBhbmQgaG9sZGluZyBiYWNrIHRoZSBSYWlueSBTZWFzb24gZmxvb2Qgc3VyZ2UhJztcbiAgICAgIHRoaXMuYnRuQ29udGludWVTYW5kYm94LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZGdhbWVUYWcudGV4dENvbnRlbnQgPSAnSHlkcmF1bGljIENoYWxsZW5nZSc7XG4gICAgICB0aGlzLmVuZGdhbWVUaXRsZS50ZXh0Q29udGVudCA9ICdMYWtlIFRleGNvY28gT3ZlcndoZWxtZWQgdGhlIENpdHknO1xuICAgICAgdGhpcy5lbmRnYW1lQm9keS50ZXh0Q29udGVudCA9XG4gICAgICAgICdCcmFja2lzaCBmbG9vZHdhdGVycyBvciBmb29kIHNob3J0YWdlcyBoYWx0ZWQgdGhlIGNhcGl0YWwuIFRyeSBzZWFsaW5nIHRoZSBnb2xkZW4gZWFzdGVybiBkaWtlIGxpbmUgZWFybHkgYW5kIGxpbmtpbmcgY2hpbmFtcGFzIHRvIHRoZSBwbGF6YSB3aXRoIHR1cnF1b2lzZSBjYW5vZSBjYW5hbHMhJztcbiAgICAgIHRoaXMuYnRuQ29udGludWVTYW5kYm94LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgICB0aGlzLmVuZGdhbWVTdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICA8c3Ryb25nPkZpbmFsIEVuZ2luZWVyaW5nIFJlcG9ydDwvc3Ryb25nPlxuICAgICAgUG9wdWxhdGlvbjogJHttLnBvcHVsYXRpb259IFx1MDBCNyBGb29kIFlpZWxkOiAke20uZm9vZFlpZWxkfS9zZWFzb24gXHUwMEI3IEZyZXNod2F0ZXI6ICR7bS5mcmVzaHdhdGVyUGN0fSUgXHUwMEI3IEZsb29kIEd1YXJkOiAke20uZmxvb2RQcm90ZWN0aW9uUGN0fSUgXHUwMEI3IFNjb3JlOiAke20uc2NvcmV9XG4gICAgYDtcbiAgICB0aGlzLmVuZGdhbWVNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFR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QUFLLFlBQVk7QUFBQSxRQUN4QixLQUFLLENBQUMsWUFBb0I7QUFDeEIsZ0JBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsZ0JBQU0sS0FBSyxVQUFVO0FBQ3JCLG1CQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixpQkFBSyxPQUFPLFFBQVEsRUFBRTtBQUFBLFVBQ3hCO0FBQ0EsZUFBSyxpQkFBaUI7QUFBQSxRQUN4QjtBQUFBLFFBQ0EsT0FBTyxNQUFNO0FBQ1gsZUFBSyxTQUFTO0FBQ2QsZUFBSyxXQUFXLE1BQU0sTUFBTSxXQUFXO0FBQUEsUUFDekM7QUFBQSxRQUNBLFFBQVEsTUFBTTtBQUNaLGVBQUssU0FBUztBQUNkLGVBQUssV0FBVyxNQUFNLE9BQU8sV0FBVztBQUFBLFFBQzFDO0FBQUEsUUFDQSxXQUFXLE1BQU0sS0FBSyxVQUFVO0FBQUEsUUFDaEMsWUFBWSxDQUFDLFNBQWlCLEtBQUssV0FBVyxJQUFJO0FBQUEsUUFDbEQsV0FBVyxDQUFDLEtBQWEsUUFBZ0IsS0FBSyxVQUFVLEtBQUssR0FBRztBQUFBLFFBQ2hFLGVBQWUsTUFBTSxLQUFLLGNBQWM7QUFBQSxRQUN4QyxjQUFjLE1BQU0sS0FBSyxhQUFhO0FBQUEsUUFDdEMsV0FBVyxNQUFNLEtBQUssVUFBVTtBQUFBLE1BQ2xDO0FBQUEsSUFDRjtBQUFBLElBRVEsbUJBQXlCO0FBQy9CLFVBQUksT0FBTyxNQUFNO0FBQ2YsZUFBTyxLQUFLLFFBQVEsS0FBSyxZQUFZO0FBQUEsTUFDdkM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFdBQVMsTUFBTSxNQUFNLFFBQVEsTUFBTTtBQUNqQyxRQUFJLGdCQUFnQjtBQUFBLEVBQ3RCLENBQUM7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
