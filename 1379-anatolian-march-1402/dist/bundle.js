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

  // ../tmp/pf-build-phaser-shim-0slV5C/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-0slV5C/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/SoundController.ts
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "anatolia1402_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/anatolian_theme.mp3",
        click: "assets/audio/click.wav",
        march: "assets/audio/march.wav",
        capture: "assets/audio/capture.wav",
        dust_storm: "assets/audio/dust_storm.wav",
        advisor: "assets/audio/advisor.wav",
        warning: "assets/audio/warning.wav",
        victory: "assets/audio/victory.wav",
        defeat: "assets/audio/defeat.wav"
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
      if (!this.audio.isMuted()) {
        this.audio.playSfx(key, { jitter: 0.04 });
      }
    }
    toggleMute() {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      if (!muted && !this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
      }
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/campaignData.ts
  var MAX_CAMPAIGN_DAYS = 42;
  var MAP_NODES = [
    {
      id: "sivas",
      name: "Sivas Staging Camp",
      shortName: "Sivas",
      kind: "start",
      nx: 0.86,
      ny: 0.44,
      spriteKey: "camp_outpost",
      description: "Eastern staging camp on the Anatolian plateau. Your expedition departs west toward Ankara.",
      corridor: "start",
      waterBonus: 0,
      enduranceBonus: 0,
      moraleBonus: 0,
      rivalDenial: 0
    },
    {
      id: "bozok_pass",
      name: "Bozok Dry Pass",
      shortName: "Bozok Pass",
      kind: "arid",
      nx: 0.65,
      ny: 0.3,
      spriteKey: "camp_outpost",
      description: "Fast northern steppe corridor. Shortens the road to Ankara, but offers no reliable springs.",
      corridor: "direct",
      waterBonus: 0,
      enduranceBonus: 0,
      moraleBonus: 0,
      rivalDenial: 0
    },
    {
      id: "kayseri_spring",
      name: "Kayseri Oasis Well",
      shortName: "Kayseri Well",
      kind: "spring",
      nx: 0.69,
      ny: 0.67,
      spriteKey: "spring_oasis",
      description: "Lush southern flanking spring. Longer march, but replenishes water skins and lifts morale.",
      corridor: "flank",
      waterBonus: 36,
      enduranceBonus: 18,
      moraleBonus: 12,
      rivalDenial: 10
    },
    {
      id: "river_ford",
      name: "K\u0131z\u0131l\u0131rmak Dry Ford",
      shortName: "River Ford",
      kind: "ford",
      nx: 0.5,
      ny: 0.47,
      spriteKey: "camp_outpost",
      description: "Central crossing over the sun-baked riverbed. Connects northern direct routes and southern supply bases.",
      corridor: "central",
      waterBonus: 10,
      enduranceBonus: 6,
      moraleBonus: 4,
      rivalDenial: 0
    },
    {
      id: "sun_flats",
      name: "Sun-Baked Flats",
      shortName: "Sun Flats",
      kind: "arid",
      nx: 0.36,
      ny: 0.29,
      spriteKey: "camp_outpost",
      description: "Exposed rocky steppe with harsh midday glare. Direct forced marches here drain water rapidly.",
      corridor: "direct",
      waterBonus: 0,
      enduranceBonus: 0,
      moraleBonus: 0,
      rivalDenial: 0
    },
    {
      id: "kirsehir_depot",
      name: "K\u0131r\u015Fehir Supply Base",
      shortName: "K\u0131r\u015Fehir Base",
      kind: "depot",
      nx: 0.45,
      ny: 0.7,
      spriteKey: "supply_depot",
      description: "Fortified caravan supply base with cisterns and grain. Capturing it restores your column and denies supplies.",
      corridor: "flank",
      waterBonus: 44,
      enduranceBonus: 24,
      moraleBonus: 15,
      rivalDenial: 18
    },
    {
      id: "cubuk_wells",
      name: "\xC7ubuk Valley Springs",
      shortName: "\xC7ubuk Springs",
      kind: "spring",
      nx: 0.26,
      ny: 0.63,
      spriteKey: "spring_oasis",
      description: "Crucial final water source outside Ankara. Securing these wells denies Bayezid fresh water before battle.",
      corridor: "flank",
      waterBonus: 42,
      enduranceBonus: 22,
      moraleBonus: 16,
      rivalDenial: 24
    },
    {
      id: "ankara",
      name: "Ankara Citadel",
      shortName: "Ankara",
      kind: "objective",
      nx: 0.15,
      ny: 0.41,
      spriteKey: "ankara_citadel",
      description: "Decisive plateau fortress and campaign objective. Arrive before Day 42 with endurance and water intact!",
      corridor: "objective",
      waterBonus: 0,
      enduranceBonus: 0,
      moraleBonus: 20,
      rivalDenial: 0
    }
  ];
  var MAP_EDGES = [
    // From Sivas
    { from: "sivas", to: "bozok_pass", corridor: "direct", days: 5, forcedDays: 3, waterCost: 22, enduranceCost: 18 },
    { from: "sivas", to: "kayseri_spring", corridor: "flank", days: 6, forcedDays: 4, waterCost: 16, enduranceCost: 14 },
    // From Bozok Pass (Direct North)
    { from: "bozok_pass", to: "sun_flats", corridor: "direct", days: 5, forcedDays: 3, waterCost: 26, enduranceCost: 22 },
    { from: "bozok_pass", to: "river_ford", corridor: "cross", days: 4, forcedDays: 3, waterCost: 18, enduranceCost: 15 },
    // From Kayseri Spring (Flanking South)
    { from: "kayseri_spring", to: "kirsehir_depot", corridor: "flank", days: 6, forcedDays: 4, waterCost: 15, enduranceCost: 14 },
    { from: "kayseri_spring", to: "river_ford", corridor: "cross", days: 5, forcedDays: 3, waterCost: 16, enduranceCost: 14 },
    // From River Ford (Central Hub)
    { from: "river_ford", to: "sun_flats", corridor: "direct", days: 4, forcedDays: 3, waterCost: 22, enduranceCost: 18 },
    { from: "river_ford", to: "kirsehir_depot", corridor: "flank", days: 5, forcedDays: 4, waterCost: 14, enduranceCost: 13 },
    { from: "river_ford", to: "ankara", corridor: "direct", days: 7, forcedDays: 4, waterCost: 30, enduranceCost: 26 },
    // From Sun-Baked Flats
    { from: "sun_flats", to: "ankara", corridor: "direct", days: 5, forcedDays: 3, waterCost: 25, enduranceCost: 22 },
    { from: "sun_flats", to: "cubuk_wells", corridor: "cross", days: 5, forcedDays: 4, waterCost: 18, enduranceCost: 16 },
    // From Kırşehir Supply Base
    { from: "kirsehir_depot", to: "cubuk_wells", corridor: "flank", days: 5, forcedDays: 4, waterCost: 15, enduranceCost: 14 },
    { from: "kirsehir_depot", to: "river_ford", corridor: "cross", days: 4, forcedDays: 3, waterCost: 14, enduranceCost: 12 },
    // From Çubuk Valley Springs
    { from: "cubuk_wells", to: "ankara", corridor: "flank", days: 4, forcedDays: 3, waterCost: 14, enduranceCost: 12 }
  ];
  var RIVAL_WAYPOINTS = [
    { nx: 0.25, ny: 0.19, label: "Northern Highlands" },
    { nx: 0.42, ny: 0.2, label: "Searching Eastern Pass" },
    { nx: 0.3, ny: 0.24, label: "Forced Counter-March" },
    { nx: 0.2, ny: 0.31, label: "Approaching Ankara" },
    { nx: 0.16, ny: 0.37, label: "Outside Ankara Citadel" }
  ];
  var GLOSSARY_TERMS = [
    {
      id: "operational_geography",
      term: "Operational Geography",
      definition: "Studying how landforms, weather, rivers, and water wells shape where people can travel and succeed.",
      realWorld: "Modern emergency planners use operational geography to place water stations and rescue hubs during heatwaves or wildfires."
    },
    {
      id: "logistics",
      term: "Logistics",
      definition: "The careful planning of moving food, water, gear, and people to the right place at the right time.",
      realWorld: "Everything from grocery store deliveries to school field trips and mountain hikes depends on good logistics."
    },
    {
      id: "forced_march",
      term: "Forced March",
      definition: "Pushing a group to travel much faster and farther than normal without enough rest or water stops.",
      realWorld: "Just like sprinting at the start of a long hike without drinking water, moving too fast causes early exhaustion."
    },
    {
      id: "flanking_maneuver",
      term: "Flanking Maneuver",
      definition: "Taking a clever indirect side route around an obstacle or rival instead of charging straight ahead.",
      realWorld: "In navigation and sports, taking a slightly longer clear path can beat a crowded or exhausting direct path."
    },
    {
      id: "water_well_denial",
      term: "Water-Well Denial",
      definition: "Securing or diverting key springs and wells first so a rival force arrives thirsty and worn down.",
      realWorld: "In 1402, Timur controlled the \xC7ubuk valley water sources near Ankara, leaving Bayezid\u2019s army exhausted before battle began."
    },
    {
      id: "attrition",
      term: "Attrition",
      definition: "Gradually losing strength, stamina, or supplies over time due to heat, thirst, distance, and rough terrain.",
      realWorld: "Long-distance athletes manage pacing and hydration to prevent attrition over a multi-day race."
    },
    {
      id: "supply_line",
      term: "Supply Line",
      definition: "The chain of camps, depots, and wells that keeps a traveling group fed, watered, and ready.",
      realWorld: "Disaster relief convoys build supply lines from safe warehouses to communities cut off by storms."
    },
    {
      id: "dust_storm",
      term: "Plateau Dust Storm",
      definition: "Sudden high winds across dry highlands that lift blinding clouds of sand and halt travel safely.",
      realWorld: "Weather forecasting helps pilots, truck drivers, and hikers shelter early instead of getting trapped in low visibility."
    }
  ];
  var ONBOARDING_STEPS = [
    {
      id: "onboard_1",
      tag: "Step 1 of 3 \u2022 Campaign Briefing",
      title: "Welcome, Operational Geography Analyst!",
      paragraphs: [
        "It is summer 1402 on the sun-baked Anatolian plateau. Your mission is to guide your column from Sivas Staging Camp westward to Ankara Citadel within 42 days (6 weeks).",
        "History shows this campaign was decided by geography and water\u2014not just speed. Tap any glowing map landmark to plan your route."
      ],
      vocabIds: ["operational_geography", "logistics"],
      realWorld: "Real-World Skill: Reading terrain and resource maps helps planners solve real-life travel and emergency supply challenges.",
      stepIndex: 1,
      totalSteps: 3,
      isOnboarding: true
    },
    {
      id: "onboard_2",
      tag: "Step 2 of 3 \u2022 Reading Your Gauges",
      title: "Watch Water, Endurance & Morale",
      paragraphs: [
        "Every march across the dry plateau consumes Water Supply and March Endurance. If your Water drops to 30% or below, exhaustion slowdowns strike\u2014adding extra travel days and draining stamina faster!",
        "At the top, your Multi-Week Timeline tracks your 42-day window and current Plateau Weather."
      ],
      vocabIds: ["attrition", "supply_line"],
      realWorld: "Real-World Skill: Tracking remaining water and energy early prevents dangerous dehydration on hot outdoor trips.",
      stepIndex: 2,
      totalSteps: 3,
      isOnboarding: true
    },
    {
      id: "onboard_3",
      tag: "Step 3 of 3 \u2022 Your First Decision",
      title: "Direct March vs. Flanking Supply Capture",
      paragraphs: [
        "Northward lies Bozok Dry Pass\u2014a fast Direct Forced March, but completely dry. Southward lies Kayseri Oasis Well\u2014a longer Flanking Supply-Base Capture that refills water and weakens Bayezid\u2019s rival column.",
        'Try toggling "Compare Routes" at the top, then tap a glowing destination on the map to execute your first move!'
      ],
      vocabIds: ["forced_march", "flanking_maneuver", "water_well_denial"],
      stepIndex: 3,
      totalSteps: 3,
      isOnboarding: true
    }
  ];
  var CONTEXT_POPUPS = {
    first_forced_march: {
      id: "first_forced_march",
      tag: "New Concept \u2022 Forced March",
      title: "Speed Comes at a Logistics Cost",
      paragraphs: [
        "You just ordered a Direct Forced March! Pushing troops quickly across arid steppe saves precious days on the campaign timeline.",
        "However, marching fast under the Anatolian sun accelerates attrition\u2014draining Water Supply and Endurance sharply. Keep an eye on your gauges before pushing again!"
      ],
      vocabIds: ["forced_march", "attrition"],
      realWorld: "Real-World Connection: Rushing a project or hike without breaks can save time at first, but often causes burnout if you do not plan recovery stops."
    },
    first_flank_capture: {
      id: "first_flank_capture",
      tag: "New Concept \u2022 Flanking Supply Capture",
      title: "Water Secured & Rival Denied!",
      paragraphs: [
        "Excellent maneuver! By taking a Flanking Supply-Base route, you refilled your Water Supply, restored March Endurance, and lifted Morale.",
        "Even better, you triggered Water-Well Denial: Bayezid\u2019s rival column can no longer rely on this spring, forcing them into a longer, thirstier counter-march!"
      ],
      vocabIds: ["flanking_maneuver", "water_well_denial", "logistics"],
      realWorld: "Real-World Connection: Smart route planners often choose a slightly longer path with reliable refueling and water stations to arrive stronger and safer."
    },
    first_low_water: {
      id: "first_low_water",
      tag: "Warning \u2022 Low Water Supply",
      title: "Exhaustion Slowdown Triggered!",
      paragraphs: [
        "Your Water Supply has dropped to 30% or below! Without enough hydration in the plateau heat, your column suffers an Exhaustion Slowdown.",
        "Marches now take +2 extra days and drain extra Endurance and Morale. Head for a turquoise Spring Oasis or Supply Depot right away!"
      ],
      vocabIds: ["attrition", "supply_line"],
      realWorld: "Real-World Connection: Even mild dehydration reduces physical endurance and slows decision-making in hot weather."
    },
    first_dust_storm: {
      id: "first_dust_storm",
      tag: "Weather Hazard \u2022 Dust Storm",
      title: "Sudden Anatolian Dust Storm!",
      paragraphs: [
        "High plateau winds have kicked up a blinding wall of sand and grit! Visibility has plummeted and marching is halted for this phase.",
        'Select "Shelter & Ration" to ride out the storm safely. Columns sheltered at a Spring or Supply Base lose far less water during storms. Use "Rest & Scout" on clear days to forecast storms ahead!'
      ],
      vocabIds: ["dust_storm", "operational_geography"],
      realWorld: "Real-World Connection: Checking weather forecasts before traveling lets teams adjust schedules and shelter safely before hazardous storms hit."
    }
  };
  function getNodeById(id) {
    return MAP_NODES.find((n) => n.id === id);
  }
  function getGlossaryById(id) {
    return GLOSSARY_TERMS.find((g) => g.id === id);
  }
  function getOutgoingEdges(nodeId) {
    return MAP_EDGES.filter((e) => e.from === nodeId);
  }

  // src/engine/Simulation.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  var Simulation = class extends eventemitter3_default {
    state;
    stormPhases = /* @__PURE__ */ new Set([3, 6]);
    paused = false;
    constructor() {
      super();
      this.state = this.createInitialState("title");
    }
    createInitialState(screen) {
      const startNode = getNodeById("sivas");
      const initialHistory = [
        {
          phase: 1,
          day: 1,
          week: 1,
          nodeId: startNode.id,
          nodeName: startNode.name,
          actionLabel: "Campaign Staging",
          summary: "Expedition assembled at Sivas Staging Camp. 42 days to reach Ankara Citadel.",
          weather: "clear",
          water: 85,
          endurance: 90,
          morale: 80
        }
      ];
      return {
        screen,
        phase: 1,
        day: 1,
        maxDays: MAX_CAMPAIGN_DAYS,
        week: 1,
        currentNodeId: "sivas",
        selectedNodeId: null,
        visitedNodeIds: ["sivas"],
        capturedSupplyIds: [],
        water: 85,
        endurance: 90,
        morale: 80,
        weather: "clear",
        stormForecast: false,
        compareRoutes: false,
        rivalNodeIndex: 0,
        rivalEndurance: 95,
        rivalWaterDenied: 0,
        score: 0,
        outcome: "none",
        grade: "B",
        history: initialHistory,
        seenPopups: [],
        activePopup: screen === "playing" ? ONBOARDING_STEPS[0] : null,
        onboardingStep: screen === "playing" ? 0 : -1,
        inspectingPhase: null
      };
    }
    setPaused(val) {
      this.paused = val;
    }
    isPaused() {
      return this.paused;
    }
    startCampaign(skipOnboarding = false) {
      this.state = this.createInitialState("playing");
      if (skipOnboarding) {
        this.state.activePopup = null;
        this.state.onboardingStep = -1;
      } else {
        this.state.activePopup = ONBOARDING_STEPS[0];
        this.state.onboardingStep = 0;
      }
      this.emit("stateChanged", this.state);
      this.emit("campaignStarted", this.state);
      if (this.state.activePopup) {
        this.emit("sfx", "advisor");
      }
    }
    dismissPopup(skipAllOnboarding = false) {
      if (!this.state.activePopup) return;
      if (this.state.activePopup.isOnboarding && !skipAllOnboarding) {
        const nextIdx = this.state.onboardingStep + 1;
        if (nextIdx < ONBOARDING_STEPS.length) {
          this.state.onboardingStep = nextIdx;
          this.state.activePopup = ONBOARDING_STEPS[nextIdx];
          this.emit("sfx", "click");
          this.emit("stateChanged", this.state);
          return;
        }
      }
      this.state.activePopup = null;
      this.state.onboardingStep = -1;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    toggleCompareRoutes() {
      this.state.compareRoutes = !this.state.compareRoutes;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    inspectTimelinePhase(phase) {
      this.state.inspectingPhase = phase;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    selectNode(nodeId) {
      if (this.state.screen !== "playing") return;
      if (nodeId === null || nodeId === this.state.currentNodeId) {
        this.state.selectedNodeId = null;
        this.emit("stateChanged", this.state);
        return;
      }
      const edges = getOutgoingEdges(this.state.currentNodeId);
      const reachable = edges.some((e) => e.to === nodeId);
      if (!reachable) return;
      this.state.selectedNodeId = nodeId;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    getReachableEdges() {
      return getOutgoingEdges(this.state.currentNodeId);
    }
    isLowWater() {
      return this.state.water <= 30;
    }
    getMoveProjections(targetNodeId) {
      const edge = getOutgoingEdges(this.state.currentNodeId).find((e) => e.to === targetNodeId);
      const targetNode = getNodeById(targetNodeId);
      if (!edge || !targetNode) return [];
      const lowWater = this.isLowWater();
      const extraDays = lowWater ? 2 : 0;
      const extraEndurance = lowWater ? 10 : 0;
      const extraMorale = lowWater ? -8 : 0;
      const isSupplyTarget = targetNode.kind === "spring" || targetNode.kind === "depot";
      const alreadyCaptured = this.state.capturedSupplyIds.includes(targetNode.id);
      const projections = [];
      const forcedWaterCost = -(edge.waterCost + 8);
      const forcedEnduranceCost = -(edge.enduranceCost + 8 + extraEndurance);
      const captureWater = isSupplyTarget && !alreadyCaptured ? targetNode.waterBonus : 0;
      const captureEndurance = isSupplyTarget && !alreadyCaptured ? targetNode.enduranceBonus : 0;
      const captureMorale = isSupplyTarget && !alreadyCaptured ? targetNode.moraleBonus : 0;
      projections.push({
        targetNode,
        edge,
        actionType: "forced_march",
        days: edge.forcedDays + extraDays,
        waterDelta: forcedWaterCost + captureWater,
        enduranceDelta: forcedEnduranceCost + captureEndurance,
        moraleDelta: -6 + extraMorale + captureMorale,
        slowdownApplied: lowWater,
        deniesRival: isSupplyTarget && !alreadyCaptured && targetNode.rivalDenial > 0
      });
      if (isSupplyTarget) {
        projections.push({
          targetNode,
          edge,
          actionType: "flank_capture",
          days: edge.days + extraDays,
          waterDelta: -Math.round(edge.waterCost * 0.72) + captureWater,
          enduranceDelta: -(Math.round(edge.enduranceCost * 0.72) + extraEndurance) + captureEndurance,
          moraleDelta: 4 + extraMorale + captureMorale,
          slowdownApplied: lowWater,
          deniesRival: !alreadyCaptured && targetNode.rivalDenial > 0
        });
      } else {
        projections.push({
          targetNode,
          edge,
          actionType: "standard_march",
          days: edge.days + extraDays,
          waterDelta: -edge.waterCost + (targetNode.kind === "ford" ? targetNode.waterBonus : 0),
          enduranceDelta: -(edge.enduranceCost + extraEndurance) + (targetNode.kind === "ford" ? targetNode.enduranceBonus : 0),
          moraleDelta: extraMorale + (targetNode.kind === "objective" ? targetNode.moraleBonus : 0),
          slowdownApplied: lowWater,
          deniesRival: false
        });
      }
      return projections;
    }
    executeAction(actionType, targetNodeId) {
      if (this.state.screen !== "playing") return false;
      this.state.inspectingPhase = null;
      if (this.state.weather === "dust_storm" && actionType !== "shelter_storm") {
        return false;
      }
      const currentNode = getNodeById(this.state.currentNodeId);
      let actionLabel = "";
      let summary = "";
      let movedToNodeId = this.state.currentNodeId;
      let triggerPopupKey = null;
      let sfxToPlay = "march";
      if (actionType === "shelter_storm") {
        const shelteredAtSupply = currentNode.kind === "spring" || currentNode.kind === "depot" || this.state.capturedSupplyIds.includes(currentNode.id);
        const waterLoss = shelteredAtSupply ? -4 : -10;
        const endLoss = shelteredAtSupply ? -3 : -8;
        this.state.day += 2;
        this.state.water = clamp(this.state.water + waterLoss, 0, 100);
        this.state.endurance = clamp(this.state.endurance + endLoss, 0, 100);
        this.state.morale = clamp(this.state.morale + (shelteredAtSupply ? 2 : -4), 0, 100);
        this.state.weather = "clear";
        this.state.stormForecast = false;
        actionLabel = "Sheltered From Dust Storm";
        summary = shelteredAtSupply ? `Rode out the dust storm safely using supplies at ${currentNode.shortName}.` : `Hunkered down in exposed terrain at ${currentNode.shortName} until visibility cleared.`;
        sfxToPlay = "click";
      } else if (actionType === "rest_scout") {
        const atSupply = currentNode.kind === "spring" || currentNode.kind === "depot";
        this.state.day += 2;
        this.state.water = clamp(this.state.water + (atSupply ? 16 : -6), 0, 100);
        this.state.endurance = clamp(this.state.endurance + 18, 0, 100);
        this.state.morale = clamp(this.state.morale + 8, 0, 100);
        const nextPhase = this.state.phase + 1;
        this.state.stormForecast = this.stormPhases.has(nextPhase);
        actionLabel = "Rest, Ration & Scout";
        summary = this.state.stormForecast ? `Restored endurance at ${currentNode.shortName}. Scouts warn a Dust Storm is brewing next phase!` : `Restored endurance and scouted ahead from ${currentNode.shortName}. Clear skies expected.`;
        sfxToPlay = "advisor";
      } else {
        const destId = targetNodeId ?? this.state.selectedNodeId;
        if (!destId) return false;
        const proj = this.getMoveProjections(destId).find((p) => p.actionType === actionType);
        if (!proj) return false;
        const prevNodeId = this.state.currentNodeId;
        this.state.day += proj.days;
        this.state.water = clamp(this.state.water + proj.waterDelta, 0, 100);
        this.state.endurance = clamp(this.state.endurance + proj.enduranceDelta, 0, 100);
        this.state.morale = clamp(this.state.morale + proj.moraleDelta, 0, 100);
        this.state.currentNodeId = proj.targetNode.id;
        this.state.selectedNodeId = null;
        movedToNodeId = proj.targetNode.id;
        if (!this.state.visitedNodeIds.includes(movedToNodeId)) {
          this.state.visitedNodeIds.push(movedToNodeId);
        }
        if (proj.deniesRival) {
          this.state.capturedSupplyIds.push(movedToNodeId);
          this.state.rivalWaterDenied += proj.targetNode.rivalDenial;
          this.state.rivalEndurance = clamp(
            this.state.rivalEndurance - proj.targetNode.rivalDenial,
            20,
            100
          );
          sfxToPlay = "capture";
        } else {
          sfxToPlay = "march";
        }
        if (actionType === "forced_march") {
          actionLabel = `Forced March \u2192 ${proj.targetNode.shortName}`;
          summary = proj.slowdownApplied ? `Exhaustion slowed the forced march to ${proj.targetNode.shortName} (+${proj.days}d).` : `Pushed hard on a direct forced march to ${proj.targetNode.shortName} (${proj.days}d).`;
          triggerPopupKey = "first_forced_march";
        } else if (actionType === "flank_capture") {
          actionLabel = `Flank Capture \u2192 ${proj.targetNode.shortName}`;
          summary = `Secured ${proj.targetNode.name}, refilling water and denying wells to Bayezid\u2019s column.`;
          triggerPopupKey = "first_flank_capture";
        } else {
          actionLabel = `Paced March \u2192 ${proj.targetNode.shortName}`;
          summary = `Marched steadily to ${proj.targetNode.name} over ${proj.days} days.`;
        }
        this.emit("armyMoved", { from: prevNodeId, to: movedToNodeId, actionType });
      }
      this.state.phase += 1;
      this.state.week = Math.min(6, Math.floor((this.state.day - 1) / 7) + 1);
      const progressRatio = Math.min(1, this.state.day / this.state.maxDays);
      this.state.rivalNodeIndex = Math.min(
        RIVAL_WAYPOINTS.length - 1,
        Math.floor(progressRatio * RIVAL_WAYPOINTS.length)
      );
      if (actionType === "forced_march" || actionType === "standard_march") {
        this.state.rivalEndurance = clamp(this.state.rivalEndurance - 4, 20, 100);
      }
      const ended = this.evaluateOutcome();
      if (!ended && actionType !== "shelter_storm") {
        if (this.stormPhases.has(this.state.phase)) {
          this.state.weather = "dust_storm";
          this.state.stormForecast = false;
          sfxToPlay = "dust_storm";
          if (!this.state.seenPopups.includes("first_dust_storm")) {
            triggerPopupKey = "first_dust_storm";
          }
        } else {
          this.state.weather = "clear";
        }
      }
      if (!ended && this.state.water <= 30 && !this.state.seenPopups.includes("first_low_water")) {
        triggerPopupKey = "first_low_water";
        if (sfxToPlay === "march") sfxToPlay = "warning";
      }
      const nowNode = getNodeById(this.state.currentNodeId);
      this.state.history.push({
        phase: this.state.phase,
        day: this.state.day,
        week: this.state.week,
        nodeId: nowNode.id,
        nodeName: nowNode.name,
        actionLabel,
        summary,
        weather: this.state.weather,
        water: this.state.water,
        endurance: this.state.endurance,
        morale: this.state.morale
      });
      if (!ended && triggerPopupKey && !this.state.seenPopups.includes(triggerPopupKey)) {
        const popup = CONTEXT_POPUPS[triggerPopupKey];
        if (popup) {
          this.state.seenPopups.push(triggerPopupKey);
          this.state.activePopup = popup;
        }
      }
      this.state.score = this.computeScore();
      if (ended) {
        this.emit("sfx", this.state.outcome === "victory" ? "victory" : "defeat");
      } else {
        this.emit("sfx", sfxToPlay);
      }
      this.emit("stateChanged", this.state);
      return true;
    }
    computeScore() {
      const base = this.state.water * 4 + this.state.endurance * 5 + this.state.morale * 3 + this.state.capturedSupplyIds.length * 250 + this.state.rivalWaterDenied * 12;
      const timeBonus = Math.max(0, this.state.maxDays - this.state.day) * 20;
      return this.state.outcome === "victory" ? base + timeBonus + 500 : base;
    }
    evaluateOutcome() {
      if (this.state.water <= 0) {
        this.state.outcome = "defeat_water";
        this.state.screen = "gameover";
        this.state.grade = "D";
        return true;
      }
      if (this.state.endurance <= 0) {
        this.state.outcome = "defeat_endurance";
        this.state.screen = "gameover";
        this.state.grade = "D";
        return true;
      }
      if (this.state.currentNodeId === "ankara") {
        if (this.state.day <= this.state.maxDays) {
          this.state.outcome = "victory";
          this.state.screen = "gameover";
          const score = this.computeScore();
          if (this.state.capturedSupplyIds.length >= 2 && this.state.water >= 40 && this.state.endurance >= 40) {
            this.state.grade = "S";
          } else if (score >= 1600) {
            this.state.grade = "A";
          } else if (score >= 1200) {
            this.state.grade = "B";
          } else {
            this.state.grade = "C";
          }
          return true;
        } else {
          this.state.outcome = "defeat_time";
          this.state.screen = "gameover";
          this.state.grade = "C";
          return true;
        }
      }
      if (this.state.day > this.state.maxDays) {
        this.state.outcome = "defeat_time";
        this.state.screen = "gameover";
        this.state.grade = "D";
        return true;
      }
      return false;
    }
    getActivePopup() {
      return this.state.activePopup;
    }
    getAllNodes() {
      return MAP_NODES;
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    mapBg;
    routeGraphics;
    compareLabelsGroup;
    nodeVisuals = /* @__PURE__ */ new Map();
    playerToken;
    rivalToken;
    rivalLabel;
    dustOverlay;
    dustMotes = [];
    mapOffsetX = 0;
    mapOffsetY = 0;
    mapDrawW = 1280;
    mapDrawH = 720;
    pulseTime = 0;
    isPortrait = false;
    panOffsetX = 0;
    isDragging = false;
    dragStartX = 0;
    dragStartPan = 0;
    boundResize;
    boundStateChanged;
    boundArmyMoved;
    constructor() {
      super({ key: "MapScene" });
    }
    setSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("anatolia_map", "assets/backgrounds/anatolia_map.png");
      this.load.image("ankara_citadel", "assets/sprites/ankara_citadel.png");
      this.load.image("spring_oasis", "assets/sprites/spring_oasis.png");
      this.load.image("supply_depot", "assets/sprites/supply_depot.png");
      this.load.image("camp_outpost", "assets/sprites/camp_outpost.png");
      this.load.image("player_army", "assets/sprites/player_army.png");
      this.load.image("rival_army", "assets/sprites/rival_army.png");
    }
    create() {
      this.nodeVisuals.clear();
      this.dustMotes = [];
      this.pulseTime = 0;
      this.panOffsetX = 0;
      this.mapBg = this.add.image(0, 0, "anatolia_map").setOrigin(0, 0).setDepth(0);
      this.routeGraphics = this.add.graphics().setDepth(5);
      this.compareLabelsGroup = this.add.container(0, 0).setDepth(15);
      for (const node of MAP_NODES) {
        const container = this.add.container(0, 0).setDepth(10);
        const halo = this.add.circle(0, 4, 38, node.kind === "spring" || node.kind === "depot" ? 3127218 : 15050811, 0.25).setStrokeStyle(2.5, node.kind === "objective" ? 16765286 : 16777215, 0.7);
        const sprite = this.add.image(0, 0, node.spriteKey).setOrigin(0.5, 0.56);
        const labelText = this.add.text(0, 34, node.shortName, {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#fff6e0",
          stroke: "#241509",
          strokeThickness: 3
        }).setOrigin(0.5, 0.5);
        const labelBg = this.add.rectangle(0, 34, labelText.width + 14, 21, 2430733, 0.84).setStrokeStyle(1, 11961922, 0.85);
        const badgeText = this.add.text(0, -34, this.getNodeBadge(node), {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: node.kind === "spring" || node.kind === "depot" ? "#8bf4ee" : "#ffd98a",
          backgroundColor: "rgba(28, 18, 11, 0.86)",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5, 0.5);
        container.add([halo, sprite, labelBg, labelText, badgeText]);
        const hitZone = new import_phaser.default.Geom.Circle(0, 0, 46);
        container.setInteractive(hitZone, import_phaser.default.Geom.Circle.Contains);
        if (container.input) {
          container.input.cursor = "pointer";
        }
        container.on("pointerdown", () => {
          if (this.sim.state.screen === "playing" && !this.sim.state.activePopup) {
            this.sim.selectNode(node.id);
          }
        });
        this.nodeVisuals.set(node.id, {
          node,
          container,
          halo,
          sprite,
          labelBg,
          labelText,
          badgeText
        });
      }
      this.rivalToken = this.add.image(0, 0, "rival_army").setOrigin(0.5, 0.78).setDepth(20);
      this.rivalLabel = this.add.text(0, 0, "Bayezid", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#ffd6cc",
        backgroundColor: "rgba(115, 29, 18, 0.88)",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5, 0).setDepth(21);
      this.playerToken = this.add.image(0, 0, "player_army").setOrigin(0.5, 0.78).setDepth(25);
      this.dustOverlay = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 13076806, 0).setOrigin(0, 0).setDepth(30);
      for (let i = 0; i < 42; i++) {
        const r = import_phaser.default.Math.FloatBetween(1.5, 4.2);
        const mote = this.add.circle(
          import_phaser.default.Math.Between(0, this.scale.width),
          import_phaser.default.Math.Between(0, this.scale.height),
          r,
          i % 3 === 0 ? 16111267 : 14394210,
          0.35
        ).setDepth(31);
        this.dustMotes.push({
          sprite: mote,
          vx: import_phaser.default.Math.FloatBetween(24, 65),
          vy: import_phaser.default.Math.FloatBetween(-8, 12),
          baseAlpha: import_phaser.default.Math.FloatBetween(0.15, 0.35)
        });
      }
      this.input.on("pointerdown", (pointer) => {
        if (!this.isPortrait) return;
        this.isDragging = true;
        this.dragStartX = pointer.x;
        this.dragStartPan = this.panOffsetX;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !this.isPortrait) return;
        const dx = pointer.x - this.dragStartX;
        const maxPan = Math.max(0, (this.mapDrawW - this.scale.width) * 0.5);
        this.panOffsetX = import_phaser.default.Math.Clamp(this.dragStartPan + dx, -maxPan, maxPan);
        this.applyPositions(false);
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      this.boundResize = (gameSize) => {
        this.layoutMap(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.boundResize);
      this.boundStateChanged = () => {
        this.centerPanOnPlayer();
        this.refreshVisuals();
      };
      this.sim.on("stateChanged", this.boundStateChanged);
      this.boundArmyMoved = (evt) => {
        this.animateArmyMove(evt.from, evt.to);
      };
      this.sim.on("armyMoved", this.boundArmyMoved);
      this.events.once(import_phaser.default.Scenes.Events.SHUTDOWN, () => {
        if (this.boundResize) this.scale.off("resize", this.boundResize);
        if (this.boundStateChanged) this.sim.off("stateChanged", this.boundStateChanged);
        if (this.boundArmyMoved) this.sim.off("armyMoved", this.boundArmyMoved);
      });
      this.layoutMap(this.scale.width, this.scale.height);
      this.refreshVisuals();
    }
    getNodeBadge(node) {
      if (node.kind === "objective") return "OBJECTIVE";
      if (node.kind === "spring") return "+WATER SPRING";
      if (node.kind === "depot") return "+SUPPLY BASE";
      if (node.kind === "ford") return "RIVER FORD";
      if (node.kind === "start") return "START";
      return "ARID STEPPE";
    }
    layoutMap(viewW, viewH) {
      this.isPortrait = viewW < viewH * 1.1;
      const mapAspect = 2048 / 1024;
      if (this.isPortrait) {
        this.mapDrawH = viewH;
        this.mapDrawW = Math.max(viewW * 1.65, viewH * mapAspect * 0.68);
        this.mapOffsetY = 0;
      } else {
        const scaleCover = Math.max(viewW / 2048, viewH / 1024);
        this.mapDrawW = 2048 * scaleCover;
        this.mapDrawH = 1024 * scaleCover;
        this.mapOffsetY = (viewH - this.mapDrawH) * 0.5;
        this.panOffsetX = 0;
      }
      this.dustOverlay.setSize(viewW, viewH);
      this.centerPanOnPlayer();
      this.applyPositions(false);
      this.drawRoutes();
    }
    centerPanOnPlayer() {
      if (!this.isPortrait) return;
      const viewW = this.scale.width;
      const curNode = getNodeById(this.sim.state.currentNodeId);
      if (!curNode) return;
      const targetScreenX = viewW * 0.55;
      const nodeLocalX = curNode.nx * this.mapDrawW;
      const desiredOffset = targetScreenX - nodeLocalX;
      const baseOffset = (viewW - this.mapDrawW) * 0.5;
      const maxPan = Math.max(0, (this.mapDrawW - viewW) * 0.5);
      this.panOffsetX = import_phaser.default.Math.Clamp(desiredOffset - baseOffset, -maxPan, maxPan);
    }
    nodeToScreen(nx, ny) {
      const viewW = this.scale.width;
      const viewH = this.scale.height;
      this.mapOffsetX = (viewW - this.mapDrawW) * 0.5 + this.panOffsetX;
      const safeTop = this.isPortrait ? 138 : 100;
      const safeBottom = this.isPortrait ? 148 : 124;
      const usableH = Math.max(190, viewH - safeTop - safeBottom);
      const normY = import_phaser.default.Math.Clamp((ny - 0.24) / 0.52, 0, 1);
      return {
        x: this.mapOffsetX + nx * this.mapDrawW,
        y: safeTop + normY * usableH
      };
    }
    applyPositions(skipPlayerTween = false) {
      const viewW = this.scale.width;
      this.mapOffsetX = (viewW - this.mapDrawW) * 0.5 + this.panOffsetX;
      this.mapBg.setPosition(this.mapOffsetX, this.mapOffsetY);
      this.mapBg.setDisplaySize(this.mapDrawW, this.mapDrawH);
      const spriteScale = import_phaser.default.Math.Clamp(Math.min(this.scale.width, this.scale.height) / 2600, 0.22, 0.34);
      for (const vis of this.nodeVisuals.values()) {
        const pos = this.nodeToScreen(vis.node.nx, vis.node.ny);
        vis.container.setPosition(pos.x, pos.y);
        const boost = vis.node.kind === "objective" ? 1.18 : 1;
        vis.sprite.setScale(spriteScale * boost);
      }
      const curNode = getNodeById(this.sim.state.currentNodeId);
      if (curNode && !skipPlayerTween) {
        const pPos = this.nodeToScreen(curNode.nx, curNode.ny);
        this.playerToken.setPosition(pPos.x - 30, pPos.y + 6);
        this.playerToken.setScale(spriteScale * 1.16);
      }
      const rWp = RIVAL_WAYPOINTS[this.sim.state.rivalNodeIndex] ?? RIVAL_WAYPOINTS[0];
      const rPos = this.nodeToScreen(rWp.nx, rWp.ny);
      this.rivalToken.setPosition(rPos.x, rPos.y);
      this.rivalToken.setScale(spriteScale * 1.08);
      this.rivalLabel.setPosition(rPos.x, rPos.y + 8);
    }
    animateArmyMove(fromId, toId) {
      const fromNode = getNodeById(fromId);
      const toNode = getNodeById(toId);
      if (!fromNode || !toNode) return;
      this.centerPanOnPlayer();
      const start = this.nodeToScreen(fromNode.nx, fromNode.ny);
      const end = this.nodeToScreen(toNode.nx, toNode.ny);
      this.playerToken.setPosition(start.x - 30, start.y + 6);
      this.tweens.killTweensOf(this.playerToken);
      this.tweens.add({
        targets: this.playerToken,
        x: end.x - 30,
        y: end.y + 6,
        duration: 520,
        ease: "Cubic.easeInOut"
      });
    }
    refreshVisuals() {
      this.applyPositions(false);
      this.drawRoutes();
      const reachableIds = new Set(this.sim.getReachableEdges().map((e) => e.to));
      const isStorm = this.sim.state.weather === "dust_storm";
      for (const [id, vis] of this.nodeVisuals.entries()) {
        const isCurrent = id === this.sim.state.currentNodeId;
        const isSelected = id === this.sim.state.selectedNodeId;
        const isReachable = reachableIds.has(id) && !isStorm;
        const isCaptured = this.sim.state.capturedSupplyIds.includes(id);
        if (isSelected) {
          vis.halo.setFillStyle(4972760, 0.45);
          vis.halo.setStrokeStyle(3.5, 16777215, 1);
          vis.halo.setVisible(true);
        } else if (isReachable) {
          const col = vis.node.kind === "spring" || vis.node.kind === "depot" ? 3127218 : 15773006;
          vis.halo.setFillStyle(col, 0.3);
          vis.halo.setStrokeStyle(2.5, 16773577, 0.9);
          vis.halo.setVisible(true);
        } else if (isCurrent) {
          vis.halo.setFillStyle(4972760, 0.22);
          vis.halo.setStrokeStyle(2, 8315870, 0.8);
          vis.halo.setVisible(true);
        } else {
          vis.halo.setVisible(false);
        }
        if (isCaptured) {
          vis.badgeText.setText("SECURED \u2713");
          vis.badgeText.setColor("#a5ffcb");
        } else {
          vis.badgeText.setText(this.getNodeBadge(vis.node));
        }
      }
      const targetAlpha = isStorm ? 0.42 : 0;
      this.tweens.killTweensOf(this.dustOverlay);
      this.tweens.add({
        targets: this.dustOverlay,
        fillAlpha: targetAlpha,
        duration: 500,
        ease: "Sine.easeOut"
      });
    }
    drawRoutes() {
      this.routeGraphics.clear();
      this.compareLabelsGroup.removeAll(true);
      const compareOn = this.sim.state.compareRoutes;
      const reachable = this.sim.getReachableEdges();
      const reachableSet = new Set(reachable.map((e) => `${e.from}->${e.to}`));
      for (const edge of MAP_EDGES) {
        const fromNode = getNodeById(edge.from);
        const toNode = getNodeById(edge.to);
        if (!fromNode || !toNode) continue;
        const p1 = this.nodeToScreen(fromNode.nx, fromNode.ny);
        const p2 = this.nodeToScreen(toNode.nx, toNode.ny);
        const isReachable = reachableSet.has(`${edge.from}->${edge.to}`);
        const isSelected = edge.from === this.sim.state.currentNodeId && edge.to === this.sim.state.selectedNodeId;
        let color = 6045222;
        let alpha = 0.55;
        let width = 3;
        if (compareOn) {
          if (edge.corridor === "direct") {
            color = 14240555;
            alpha = isReachable ? 0.95 : 0.7;
            width = isReachable ? 5 : 3.5;
          } else if (edge.corridor === "flank") {
            color = 2274734;
            alpha = isReachable ? 0.95 : 0.72;
            width = isReachable ? 5 : 3.5;
          } else {
            color = 13933629;
            alpha = 0.65;
            width = 3;
          }
        } else if (isSelected) {
          color = 5696484;
          alpha = 1;
          width = 5.5;
        } else if (isReachable) {
          color = edge.corridor === "flank" ? 3127218 : 15246394;
          alpha = 0.92;
          width = 4.5;
        }
        this.drawDashedLine(p1.x, p1.y, p2.x, p2.y, color, width, alpha, edge.corridor === "direct" ? 10 : 14);
        if (compareOn && isReachable) {
          const mx = (p1.x + p2.x) * 0.5;
          const my = (p1.y + p2.y) * 0.5;
          const label = edge.corridor === "flank" ? `Flank: ${edge.days}d \u2022 +Water` : `Direct: ${edge.forcedDays}d \u2022 -${edge.waterCost + 8}W`;
          const tag = this.add.text(mx, my, label, {
            fontFamily: "VarelaRound, sans-serif",
            fontSize: "11px",
            fontStyle: "bold",
            color: edge.corridor === "flank" ? "#d8fffc" : "#ffe2d6",
            backgroundColor: edge.corridor === "flank" ? "rgba(18, 92, 90, 0.92)" : "rgba(138, 42, 22, 0.92)",
            padding: { x: 6, y: 3 }
          }).setOrigin(0.5, 0.5);
          this.compareLabelsGroup.add(tag);
        }
      }
    }
    drawDashedLine(x1, y1, x2, y2, color, width, alpha, dashLen) {
      const dist = import_phaser.default.Math.Distance.Between(x1, y1, x2, y2);
      const steps = Math.max(1, Math.floor(dist / (dashLen * 1.65)));
      this.routeGraphics.lineStyle(width, color, alpha);
      for (let i = 0; i < steps; i++) {
        const t0 = i / steps;
        const t1 = Math.min(1, t0 + 0.58 / steps);
        this.routeGraphics.beginPath();
        this.routeGraphics.moveTo(import_phaser.default.Math.Linear(x1, x2, t0), import_phaser.default.Math.Linear(y1, y2, t0));
        this.routeGraphics.lineTo(import_phaser.default.Math.Linear(x1, x2, t1), import_phaser.default.Math.Linear(y1, y2, t1));
        this.routeGraphics.strokePath();
      }
    }
    getPlayerScreenPos() {
      return { x: Math.round(this.playerToken?.x ?? 0), y: Math.round(this.playerToken?.y ?? 0) };
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.pulseTime += dt;
      const pulse = 1 + Math.sin(this.pulseTime * 3.4) * 0.08;
      for (const vis of this.nodeVisuals.values()) {
        if (vis.halo.visible) {
          vis.halo.setScale(pulse);
        }
      }
      const isStorm = this.sim.state.weather === "dust_storm";
      const speedMult = isStorm ? 6.5 : 1;
      const viewW = this.scale.width;
      const viewH = this.scale.height;
      for (const m of this.dustMotes) {
        m.sprite.x += m.vx * speedMult * dt;
        m.sprite.y += (m.vy + (isStorm ? 18 : 0)) * speedMult * dt;
        m.sprite.alpha = isStorm ? Math.min(0.85, m.baseAlpha * 2.4) : m.baseAlpha;
        if (m.sprite.x > viewW + 10) m.sprite.x = -10;
        if (m.sprite.y > viewH + 10) m.sprite.y = -10;
        if (m.sprite.y < -10) m.sprite.y = viewH + 10;
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    sound;
    // Overlays & Containers
    titleOverlay = document.getElementById("title-overlay");
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    advisorModal = document.getElementById("advisor-modal");
    glossaryModal = document.getElementById("glossary-modal");
    debriefModal = document.getElementById("debrief-modal");
    // Gauges
    gaugeWater = document.getElementById("gauge-water");
    gaugeEndurance = document.getElementById("gauge-endurance");
    gaugeMorale = document.getElementById("gauge-morale");
    valWater = document.getElementById("val-water");
    valEndurance = document.getElementById("val-endurance");
    valMorale = document.getElementById("val-morale");
    barWater = document.getElementById("bar-water");
    barEndurance = document.getElementById("bar-endurance");
    barMorale = document.getElementById("bar-morale");
    // Timeline & Weather
    valDay = document.getElementById("val-day");
    valWeek = document.getElementById("val-week");
    timelineSteps = document.getElementById("timeline-steps");
    weatherBadge = document.getElementById("weather-badge");
    timelineLogBanner = document.getElementById("timeline-log-banner");
    timelineLogText = document.getElementById("timeline-log-text");
    // Tools
    btnCompare = document.getElementById("btn-compare");
    btnMute = document.getElementById("btn-mute");
    // Bottom Dock
    dockTitle = document.getElementById("dock-title");
    dockDesc = document.getElementById("dock-desc");
    dockChips = document.getElementById("dock-chips");
    dockActions = document.getElementById("dock-actions");
    rivalStatus = document.getElementById("rival-status");
    // Advisor Modal Elements
    advisorTag = document.getElementById("advisor-tag");
    advisorTitle = document.getElementById("advisor-title");
    advisorBody = document.getElementById("advisor-body");
    inlineDefBox = document.getElementById("inline-def-box");
    advisorRealworld = document.getElementById("advisor-realworld");
    advisorStepDots = document.getElementById("advisor-step-dots");
    btnAdvisorSkip = document.getElementById("btn-advisor-skip");
    btnAdvisorNext = document.getElementById("btn-advisor-next");
    // Debrief Modal Elements
    debriefTag = document.getElementById("debrief-tag");
    debriefTitle = document.getElementById("debrief-title");
    debriefSummary = document.getElementById("debrief-summary");
    debriefStats = document.getElementById("debrief-stats");
    debriefHistory = document.getElementById("debrief-history");
    constructor(sim, sound) {
      this.sim = sim;
      this.sound = sound;
      this.populateGlossary();
      this.bindEvents();
      this.render(this.sim.state);
    }
    bindEvents() {
      const startBtn = document.getElementById("btn-start-game");
      startBtn.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("click");
        this.sim.startCampaign(false);
      });
      document.getElementById("btn-title-glossary").addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("click");
        this.openGlossary();
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        this.sound.playSfx("click");
        this.openGlossary();
      });
      document.getElementById("btn-debrief-glossary").addEventListener("click", () => {
        this.sound.playSfx("click");
        this.openGlossary();
      });
      document.getElementById("btn-glossary-close").addEventListener("click", () => {
        this.sound.playSfx("click");
        this.glossaryModal.classList.add("hidden");
        this.syncHudVisibility(this.sim.state);
      });
      this.btnCompare.addEventListener("click", () => {
        this.sim.toggleCompareRoutes();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.sound.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      document.getElementById("btn-close-log").addEventListener("click", () => {
        this.sim.inspectTimelinePhase(null);
      });
      this.btnAdvisorNext.addEventListener("click", () => {
        this.sim.dismissPopup(false);
      });
      this.btnAdvisorSkip.addEventListener("click", () => {
        this.sim.dismissPopup(true);
      });
      document.getElementById("btn-replay").addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.playSfx("click");
        this.debriefModal.classList.add("hidden");
        this.sim.startCampaign(true);
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (this.sim.state.screen === "title" && this.glossaryModal.classList.contains("hidden")) {
            e.preventDefault();
            this.sound.unlockAndStartBgm();
            this.sim.startCampaign(false);
          } else if (this.sim.state.activePopup && this.glossaryModal.classList.contains("hidden")) {
            e.preventDefault();
            this.sim.dismissPopup(false);
          }
        } else if (e.key === "Escape" && !this.glossaryModal.classList.contains("hidden")) {
          this.glossaryModal.classList.add("hidden");
          this.syncHudVisibility(this.sim.state);
        }
      });
      this.sim.on("stateChanged", (state) => this.render(state));
    }
    populateGlossary() {
      const list = document.getElementById("glossary-list");
      list.innerHTML = "";
      for (const item of GLOSSARY_TERMS) {
        const div = document.createElement("div");
        div.className = "glossary-item";
        div.innerHTML = `
        <h4>${item.term}</h4>
        <p>${item.definition}</p>
        <div class="rw-line">Real-World Link: ${item.realWorld}</div>
      `;
        list.appendChild(div);
      }
    }
    openGlossary() {
      this.glossaryModal.classList.remove("hidden");
      this.syncHudVisibility(this.sim.state);
    }
    syncHudVisibility(state) {
      const anyModalOpen = !this.glossaryModal.classList.contains("hidden") || state.screen === "playing" && state.activePopup !== null || state.screen === "gameover";
      if (state.screen === "title" || anyModalOpen) {
        this.hudTop.classList.add("hidden");
        this.hudBottom.classList.add("hidden");
      } else {
        this.hudTop.classList.remove("hidden");
        this.hudBottom.classList.remove("hidden");
      }
    }
    render(state) {
      if (state.screen === "title") {
        this.titleOverlay.classList.remove("hidden");
        this.hudTop.classList.add("hidden");
        this.hudBottom.classList.add("hidden");
        this.advisorModal.classList.add("hidden");
        this.debriefModal.classList.add("hidden");
        return;
      }
      this.titleOverlay.classList.add("hidden");
      this.syncHudVisibility(state);
      this.valWater.textContent = `${state.water}%`;
      this.barWater.style.width = `${state.water}%`;
      this.gaugeWater.classList.toggle("low-alert", state.water <= 30);
      this.valEndurance.textContent = `${state.endurance}%`;
      this.barEndurance.style.width = `${state.endurance}%`;
      this.gaugeEndurance.classList.toggle("low-alert", state.endurance <= 30);
      this.valMorale.textContent = `${state.morale}%`;
      this.barMorale.style.width = `${state.morale}%`;
      this.gaugeMorale.classList.toggle("low-alert", state.morale <= 30);
      this.valDay.textContent = `Day ${state.day} / ${state.maxDays}`;
      this.valWeek.textContent = `Week ${state.week} \u2022 Phase ${state.phase}`;
      this.btnCompare.classList.toggle("active", state.compareRoutes);
      this.btnCompare.textContent = state.compareRoutes ? "Comparing Routes" : "Compare Routes";
      this.btnMute.textContent = this.sound.isMuted() ? "Sound: Off" : "Sound: On";
      if (state.weather === "dust_storm") {
        this.weatherBadge.textContent = "Dust Storm! (Halted)";
        this.weatherBadge.className = "weather-badge storm";
      } else if (state.stormForecast) {
        this.weatherBadge.textContent = "Storm Brewing Next";
        this.weatherBadge.className = "weather-badge forecast";
      } else {
        this.weatherBadge.textContent = "Clear Skies";
        this.weatherBadge.className = "weather-badge";
      }
      this.timelineSteps.innerHTML = "";
      const maxPills = Math.max(6, state.history.length);
      for (let i = 0; i < maxPills; i++) {
        const entry = state.history[i];
        const pill = document.createElement("button");
        pill.className = "step-pill";
        if (entry) {
          pill.textContent = `D${entry.day}`;
          pill.title = `${entry.actionLabel} (${entry.nodeName})`;
          if (entry.phase === state.phase) {
            pill.classList.add("current");
          } else {
            pill.classList.add("past");
          }
          if (state.inspectingPhase === entry.phase) {
            pill.classList.add("selected-log");
          }
          pill.addEventListener("click", () => {
            this.sim.inspectTimelinePhase(entry.phase);
          });
        } else {
          pill.textContent = `W${Math.min(6, i + 1)}`;
          pill.disabled = true;
        }
        this.timelineSteps.appendChild(pill);
      }
      if (state.inspectingPhase !== null) {
        const logEntry = state.history.find((h) => h.phase === state.inspectingPhase);
        if (logEntry) {
          this.timelineLogText.textContent = `Day ${logEntry.day} (Week ${logEntry.week}) \u2014 ${logEntry.actionLabel}: ${logEntry.summary} [Water ${logEntry.water}%, Endurance ${logEntry.endurance}%]`;
          this.timelineLogBanner.classList.remove("hidden");
        } else {
          this.timelineLogBanner.classList.add("hidden");
        }
      } else {
        this.timelineLogBanner.classList.add("hidden");
      }
      const rWp = RIVAL_WAYPOINTS[state.rivalNodeIndex] ?? RIVAL_WAYPOINTS[0];
      this.rivalStatus.textContent = `${rWp.label} \u2022 Endurance ${state.rivalEndurance}%`;
      this.renderDock(state);
      this.renderAdvisor(state);
      if (state.screen === "gameover") {
        this.renderDebrief(state);
      } else {
        this.debriefModal.classList.add("hidden");
      }
    }
    renderDock(state) {
      const curNode = getNodeById(state.currentNodeId);
      this.dockChips.innerHTML = "";
      this.dockActions.innerHTML = "";
      if (state.weather === "dust_storm") {
        this.dockTitle.textContent = `Dust Storm at ${curNode.name}`;
        this.dockDesc.textContent = "Blinding sand halts all marching across the plateau! Shelter your column and ration supplies until skies clear.";
        const sheltered = curNode.kind === "spring" || curNode.kind === "depot" || state.capturedSupplyIds.includes(curNode.id);
        this.addChip(`+2 Days`, "warn");
        this.addChip(sheltered ? "Water -4% (Sheltered)" : "Water -10% (Exposed)", sheltered ? "good" : "warn");
        this.addChip(sheltered ? "Endurance -3%" : "Endurance -8%", "warn");
        const shelterBtn = document.createElement("button");
        shelterBtn.className = "btn btn-primary";
        shelterBtn.textContent = "Shelter & Ration";
        shelterBtn.addEventListener("click", () => this.sim.executeAction("shelter_storm"));
        this.dockActions.appendChild(shelterBtn);
        return;
      }
      if (state.selectedNodeId) {
        const target = getNodeById(state.selectedNodeId);
        const projections = this.sim.getMoveProjections(target.id);
        this.dockTitle.textContent = `Route to ${target.name}`;
        this.dockDesc.textContent = target.description;
        const forced = projections.find((p) => p.actionType === "forced_march");
        const alt = projections.find((p) => p.actionType === "flank_capture" || p.actionType === "standard_march");
        if (forced?.slowdownApplied) {
          this.addChip("Low Water Slowdown (+2d)", "warn");
        }
        if (alt?.deniesRival) {
          this.addChip("Water-Well Denial!", "good");
        }
        if (forced) {
          const b = document.createElement("button");
          b.className = "btn btn-primary";
          const wStr = forced.waterDelta >= 0 ? `+${forced.waterDelta}%W` : `${forced.waterDelta}%W`;
          b.textContent = `Forced March (${forced.days}d, ${wStr})`;
          b.addEventListener("click", () => this.sim.executeAction("forced_march", target.id));
          this.dockActions.appendChild(b);
        }
        if (alt) {
          const b = document.createElement("button");
          b.className = alt.actionType === "flank_capture" ? "btn btn-flank" : "btn btn-secondary";
          const wStr = alt.waterDelta >= 0 ? `+${alt.waterDelta}%W` : `${alt.waterDelta}%W`;
          b.textContent = alt.actionType === "flank_capture" ? `Flank Capture (${alt.days}d, ${wStr})` : `Paced March (${alt.days}d, ${wStr})`;
          b.addEventListener("click", () => this.sim.executeAction(alt.actionType, target.id));
          this.dockActions.appendChild(b);
        }
        return;
      }
      this.dockTitle.textContent = `Current Camp: ${curNode.name}`;
      this.dockDesc.textContent = 'Tap a glowing destination on the map to march, or toggle "Compare Routes" to weigh Direct vs. Flanking paths.';
      if (state.water <= 30) {
        this.addChip("Warning: Low Water Slowdown Active!", "warn");
      } else {
        this.addChip("Tap glowing map landmarks", "good");
      }
      const restBtn = document.createElement("button");
      restBtn.className = "btn btn-secondary";
      restBtn.textContent = "Rest & Scout (+2d, +18% End)";
      restBtn.addEventListener("click", () => this.sim.executeAction("rest_scout"));
      this.dockActions.appendChild(restBtn);
    }
    addChip(text, variant = "") {
      const span = document.createElement("span");
      span.className = `chip ${variant}`.trim();
      span.textContent = text;
      this.dockChips.appendChild(span);
    }
    renderAdvisor(state) {
      const popup = state.activePopup;
      if (!popup || state.screen !== "playing") {
        this.advisorModal.classList.add("hidden");
        return;
      }
      this.advisorModal.classList.remove("hidden");
      this.advisorTag.textContent = popup.tag;
      this.advisorTitle.textContent = popup.title;
      this.inlineDefBox.classList.add("hidden");
      this.inlineDefBox.textContent = "";
      this.advisorBody.innerHTML = "";
      for (const pText of popup.paragraphs) {
        const p = document.createElement("p");
        p.textContent = pText;
        this.advisorBody.appendChild(p);
      }
      if (popup.vocabIds.length > 0) {
        const wrap = document.createElement("div");
        wrap.style.display = "flex";
        wrap.style.flexWrap = "wrap";
        wrap.style.gap = "6px";
        wrap.style.alignItems = "center";
        wrap.style.marginTop = "6px";
        const lbl = document.createElement("span");
        lbl.style.fontSize = "12px";
        lbl.style.fontWeight = "700";
        lbl.style.color = "#5a4231";
        lbl.textContent = "Tap to define:";
        wrap.appendChild(lbl);
        for (const vid of popup.vocabIds) {
          const term = getGlossaryById(vid);
          if (!term) continue;
          const btn = document.createElement("button");
          btn.className = "vocab-term-btn";
          btn.textContent = term.term;
          btn.addEventListener("click", () => {
            this.sound.playSfx("click");
            this.inlineDefBox.innerHTML = `<strong>${term.term}:</strong> ${term.definition}`;
            this.inlineDefBox.classList.remove("hidden");
          });
          wrap.appendChild(btn);
        }
        this.advisorBody.appendChild(wrap);
      }
      if (popup.realWorld) {
        this.advisorRealworld.textContent = popup.realWorld;
        this.advisorRealworld.classList.remove("hidden");
      } else {
        this.advisorRealworld.classList.add("hidden");
      }
      if (popup.isOnboarding && popup.stepIndex && popup.totalSteps) {
        this.advisorStepDots.textContent = `Briefing ${popup.stepIndex} / ${popup.totalSteps}`;
        this.btnAdvisorSkip.classList.remove("hidden");
        this.btnAdvisorNext.textContent = popup.stepIndex === popup.totalSteps ? "Start Planning" : "Next Step";
      } else {
        this.advisorStepDots.textContent = "Advisor Field Note";
        this.btnAdvisorSkip.classList.add("hidden");
        this.btnAdvisorNext.textContent = "Got It";
      }
    }
    renderDebrief(state) {
      this.debriefModal.classList.remove("hidden");
      const won = state.outcome === "victory";
      this.debriefTag.textContent = won ? `Strategic Victory \u2022 Logistics Grade ${state.grade}` : "Campaign Stalled \u2022 Operational Debrief";
      this.debriefTitle.textContent = won ? "Ankara Citadel Reached!" : state.outcome === "defeat_water" ? "Water Supplies Exhausted" : state.outcome === "defeat_endurance" ? "Column Collapsed From Fatigue" : "Campaign Window Missed (Day 42)";
      this.debriefSummary.innerHTML = won ? `<p>You guided your column across the Anatolian plateau in <strong>${state.day} days</strong>, securing <strong>${state.capturedSupplyIds.length} water/supply bases</strong> and arriving with <strong>${state.water}% Water</strong> and <strong>${state.endurance}% Endurance</strong>.</p>` : `<p>Your campaign stalled on <strong>Day ${state.day}</strong> before securing Ankara with a ready force. On an arid plateau, pushing too fast without securing springs triggers rapid attrition and exhaustion slowdowns.</p>`;
      this.debriefStats.innerHTML = `
      <div class="stat-card"><span class="stat-label">Days Used</span><span class="stat-val">${state.day} / ${state.maxDays}</span></div>
      <div class="stat-card"><span class="stat-label">Springs / Bases Secured</span><span class="stat-val">${state.capturedSupplyIds.length} / 3</span></div>
      <div class="stat-card"><span class="stat-label">Final Water / Endurance</span><span class="stat-val">${state.water}% / ${state.endurance}%</span></div>
      <div class="stat-card"><span class="stat-label">Bayezid Rival Endurance</span><span class="stat-val">${state.rivalEndurance}%</span></div>
    `;
      this.debriefHistory.innerHTML = `
      <strong>1402 Historical Comparison:</strong> In July 1402, Timur avoided a direct frontal charge and instead swung south through Kayseri and K\u0131r\u015Fehir to secure water and supplies. By controlling the \xC7ubuk valley springs near Ankara, Timur forced Bayezid's army into an exhausting counter-march\u2014proving that <em>operational geography and water logistics</em> can decide a campaign before battle even begins.
    `;
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const sim = new Simulation();
    const sound = new SoundController();
    void sound.preload();
    sim.on("sfx", (key) => sound.playSfx(key));
    const mapScene = new MapScene();
    mapScene.setSimulation(sim);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#23180f",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.events.once(import_phaser2.default.Core.Events.READY, () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    const unlockOnce = () => {
      sound.unlockAndStartBgm();
      window.removeEventListener("pointerdown", unlockOnce);
    };
    window.addEventListener("pointerdown", unlockOnce, { passive: true });
    new HudController(sim, sound);
    window.game = {
      get state() {
        const s = sim.state;
        const pos = mapScene.getPlayerScreenPos();
        return {
          screen: s.screen,
          score: s.score,
          lives: s.endurance > 0 && s.water > 0 ? 1 : 0,
          day: s.day,
          week: s.week,
          phase: s.phase,
          water: s.water,
          endurance: s.endurance,
          morale: s.morale,
          weather: s.weather,
          currentNodeId: s.currentNodeId,
          outcome: s.outcome,
          player: { x: pos.x, y: pos.y, nodeId: s.currentNodeId }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapScene.update(i * 16.67, 16.67);
        }
      },
      pause() {
        sim.setPaused(true);
        game.scene.pause("MapScene");
      },
      resume() {
        sim.setPaused(false);
        game.scene.resume("MapScene");
      },
      startCampaign() {
        sound.unlockAndStartBgm();
        sim.startCampaign(false);
      },
      selectNode(nodeId) {
        sim.selectNode(nodeId);
      },
      executeAction(actionType, targetNodeId) {
        return sim.executeAction(actionType, targetNodeId);
      },
      toggleCompareRoutes() {
        sim.toggleCompareRoutes();
      },
      dismissPopup() {
        sim.dismissPopup(true);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTBzbFY1Qy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL1NvdW5kQ29udHJvbGxlci50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2NhbXBhaWduRGF0YS50cyIsICIuLi9zcmMvZW5naW5lL1NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi9hdWRpby9Tb3VuZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgU2ltdWxhdGlvbiB9IGZyb20gJy4vZW5naW5lL1NpbXVsYXRpb24nO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcbmltcG9ydCB0eXBlIHsgQWN0aW9uVHlwZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFNpbXVsYXRpb24oKTtcbiAgY29uc3Qgc291bmQgPSBuZXcgU291bmRDb250cm9sbGVyKCk7XG4gIHZvaWQgc291bmQucHJlbG9hZCgpO1xuXG4gIHNpbS5vbignc2Z4JywgKGtleTogc3RyaW5nKSA9PiBzb3VuZC5wbGF5U2Z4KGtleSkpO1xuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLnNldFNpbXVsYXRpb24oc2ltKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyMzE4MGYnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmV2ZW50cy5vbmNlKFBoYXNlci5Db3JlLkV2ZW50cy5SRUFEWSwgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBVbmxvY2sgYXVkaW8gb24gZmlyc3QgdXNlciBwb2ludGVyIGdlc3R1cmUgYW55d2hlcmVcbiAgY29uc3QgdW5sb2NrT25jZSA9ICgpID0+IHtcbiAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIHVubG9ja09uY2UpO1xuICB9O1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCB1bmxvY2tPbmNlLCB7IHBhc3NpdmU6IHRydWUgfSk7XG5cbiAgLy8gTW91bnQgSFRNTC9DU1MgZGllZ2V0aWMgSFVEIGNvbnRyb2xsZXJcbiAgbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBzb3VuZCk7XG5cbiAgLy8gUmVnaXN0ZXIgdHlwZWQgd2luZG93LmdhbWUgaGFuZGxlIGZvciBkZXRlcm1pbmlzdGljIGluc3BlY3Rpb24gYW5kIHBsYXl0ZXN0aW5nXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHMgPSBzaW0uc3RhdGU7XG4gICAgICBjb25zdCBwb3MgPSBtYXBTY2VuZS5nZXRQbGF5ZXJTY3JlZW5Qb3MoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzLnNjb3JlLFxuICAgICAgICBsaXZlczogcy5lbmR1cmFuY2UgPiAwICYmIHMud2F0ZXIgPiAwID8gMSA6IDAsXG4gICAgICAgIGRheTogcy5kYXksXG4gICAgICAgIHdlZWs6IHMud2VlayxcbiAgICAgICAgcGhhc2U6IHMucGhhc2UsXG4gICAgICAgIHdhdGVyOiBzLndhdGVyLFxuICAgICAgICBlbmR1cmFuY2U6IHMuZW5kdXJhbmNlLFxuICAgICAgICBtb3JhbGU6IHMubW9yYWxlLFxuICAgICAgICB3ZWF0aGVyOiBzLndlYXRoZXIsXG4gICAgICAgIGN1cnJlbnROb2RlSWQ6IHMuY3VycmVudE5vZGVJZCxcbiAgICAgICAgb3V0Y29tZTogcy5vdXRjb21lLFxuICAgICAgICBwbGF5ZXI6IHsgeDogcG9zLngsIHk6IHBvcy55LCBub2RlSWQ6IHMuY3VycmVudE5vZGVJZCB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBtYXBTY2VuZS51cGRhdGUoaSAqIDE2LjY3LCAxNi42Nyk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICBnYW1lLnNjZW5lLnJlc3VtZSgnTWFwU2NlbmUnKTtcbiAgICB9LFxuICAgIHN0YXJ0Q2FtcGFpZ24oKSB7XG4gICAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLnN0YXJ0Q2FtcGFpZ24oZmFsc2UpO1xuICAgIH0sXG4gICAgc2VsZWN0Tm9kZShub2RlSWQ6IHN0cmluZykge1xuICAgICAgc2ltLnNlbGVjdE5vZGUobm9kZUlkKTtcbiAgICB9LFxuICAgIGV4ZWN1dGVBY3Rpb24oYWN0aW9uVHlwZTogQWN0aW9uVHlwZSwgdGFyZ2V0Tm9kZUlkPzogc3RyaW5nKSB7XG4gICAgICByZXR1cm4gc2ltLmV4ZWN1dGVBY3Rpb24oYWN0aW9uVHlwZSwgdGFyZ2V0Tm9kZUlkKTtcbiAgICB9LFxuICAgIHRvZ2dsZUNvbXBhcmVSb3V0ZXMoKSB7XG4gICAgICBzaW0udG9nZ2xlQ29tcGFyZVJvdXRlcygpO1xuICAgIH0sXG4gICAgZGlzbWlzc1BvcHVwKCkge1xuICAgICAgc2ltLmRpc21pc3NQb3B1cCh0cnVlKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYW5hdG9saWExNDAyX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNjAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9hbmF0b2xpYW5fdGhlbWUubXAzJyxcbiAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL2NsaWNrLndhdicsXG4gICAgICBtYXJjaDogJ2Fzc2V0cy9hdWRpby9tYXJjaC53YXYnLFxuICAgICAgY2FwdHVyZTogJ2Fzc2V0cy9hdWRpby9jYXB0dXJlLndhdicsXG4gICAgICBkdXN0X3N0b3JtOiAnYXNzZXRzL2F1ZGlvL2R1c3Rfc3Rvcm0ud2F2JyxcbiAgICAgIGFkdmlzb3I6ICdhc3NldHMvYXVkaW8vYWR2aXNvci53YXYnLFxuICAgICAgd2FybmluZzogJ2Fzc2V0cy9hdWRpby93YXJuaW5nLndhdicsXG4gICAgICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3ZpY3Rvcnkud2F2JyxcbiAgICAgIGRlZmVhdDogJ2Fzc2V0cy9hdWRpby9kZWZlYXQud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYXVkaW8uaXNNdXRlZCgpKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7IGppdHRlcjogMC4wNCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgaWYgKCFtdXRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA0MDAgfSk7XG4gICAgfVxuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB0eXBlIHsgQWR2aXNvclBvcHVwLCBHbG9zc2FyeVRlcm0sIE1hcEVkZ2UsIE1hcE5vZGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBNQVhfQ0FNUEFJR05fREFZUyA9IDQyOyAvLyA2IHdlZWtzXG5cbmV4cG9ydCBjb25zdCBNQVBfTk9ERVM6IE1hcE5vZGVbXSA9IFtcbiAge1xuICAgIGlkOiAnc2l2YXMnLFxuICAgIG5hbWU6ICdTaXZhcyBTdGFnaW5nIENhbXAnLFxuICAgIHNob3J0TmFtZTogJ1NpdmFzJyxcbiAgICBraW5kOiAnc3RhcnQnLFxuICAgIG54OiAwLjg2LFxuICAgIG55OiAwLjQ0LFxuICAgIHNwcml0ZUtleTogJ2NhbXBfb3V0cG9zdCcsXG4gICAgZGVzY3JpcHRpb246ICdFYXN0ZXJuIHN0YWdpbmcgY2FtcCBvbiB0aGUgQW5hdG9saWFuIHBsYXRlYXUuIFlvdXIgZXhwZWRpdGlvbiBkZXBhcnRzIHdlc3QgdG93YXJkIEFua2FyYS4nLFxuICAgIGNvcnJpZG9yOiAnc3RhcnQnLFxuICAgIHdhdGVyQm9udXM6IDAsXG4gICAgZW5kdXJhbmNlQm9udXM6IDAsXG4gICAgbW9yYWxlQm9udXM6IDAsXG4gICAgcml2YWxEZW5pYWw6IDAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvem9rX3Bhc3MnLFxuICAgIG5hbWU6ICdCb3pvayBEcnkgUGFzcycsXG4gICAgc2hvcnROYW1lOiAnQm96b2sgUGFzcycsXG4gICAga2luZDogJ2FyaWQnLFxuICAgIG54OiAwLjY1LFxuICAgIG55OiAwLjMwLFxuICAgIHNwcml0ZUtleTogJ2NhbXBfb3V0cG9zdCcsXG4gICAgZGVzY3JpcHRpb246ICdGYXN0IG5vcnRoZXJuIHN0ZXBwZSBjb3JyaWRvci4gU2hvcnRlbnMgdGhlIHJvYWQgdG8gQW5rYXJhLCBidXQgb2ZmZXJzIG5vIHJlbGlhYmxlIHNwcmluZ3MuJyxcbiAgICBjb3JyaWRvcjogJ2RpcmVjdCcsXG4gICAgd2F0ZXJCb251czogMCxcbiAgICBlbmR1cmFuY2VCb251czogMCxcbiAgICBtb3JhbGVCb251czogMCxcbiAgICByaXZhbERlbmlhbDogMCxcbiAgfSxcbiAge1xuICAgIGlkOiAna2F5c2VyaV9zcHJpbmcnLFxuICAgIG5hbWU6ICdLYXlzZXJpIE9hc2lzIFdlbGwnLFxuICAgIHNob3J0TmFtZTogJ0theXNlcmkgV2VsbCcsXG4gICAga2luZDogJ3NwcmluZycsXG4gICAgbng6IDAuNjksXG4gICAgbnk6IDAuNjcsXG4gICAgc3ByaXRlS2V5OiAnc3ByaW5nX29hc2lzJyxcbiAgICBkZXNjcmlwdGlvbjogJ0x1c2ggc291dGhlcm4gZmxhbmtpbmcgc3ByaW5nLiBMb25nZXIgbWFyY2gsIGJ1dCByZXBsZW5pc2hlcyB3YXRlciBza2lucyBhbmQgbGlmdHMgbW9yYWxlLicsXG4gICAgY29ycmlkb3I6ICdmbGFuaycsXG4gICAgd2F0ZXJCb251czogMzYsXG4gICAgZW5kdXJhbmNlQm9udXM6IDE4LFxuICAgIG1vcmFsZUJvbnVzOiAxMixcbiAgICByaXZhbERlbmlhbDogMTAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JpdmVyX2ZvcmQnLFxuICAgIG5hbWU6ICdLXHUwMTMxelx1MDEzMWxcdTAxMzFybWFrIERyeSBGb3JkJyxcbiAgICBzaG9ydE5hbWU6ICdSaXZlciBGb3JkJyxcbiAgICBraW5kOiAnZm9yZCcsXG4gICAgbng6IDAuNTAsXG4gICAgbnk6IDAuNDcsXG4gICAgc3ByaXRlS2V5OiAnY2FtcF9vdXRwb3N0JyxcbiAgICBkZXNjcmlwdGlvbjogJ0NlbnRyYWwgY3Jvc3Npbmcgb3ZlciB0aGUgc3VuLWJha2VkIHJpdmVyYmVkLiBDb25uZWN0cyBub3J0aGVybiBkaXJlY3Qgcm91dGVzIGFuZCBzb3V0aGVybiBzdXBwbHkgYmFzZXMuJyxcbiAgICBjb3JyaWRvcjogJ2NlbnRyYWwnLFxuICAgIHdhdGVyQm9udXM6IDEwLFxuICAgIGVuZHVyYW5jZUJvbnVzOiA2LFxuICAgIG1vcmFsZUJvbnVzOiA0LFxuICAgIHJpdmFsRGVuaWFsOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzdW5fZmxhdHMnLFxuICAgIG5hbWU6ICdTdW4tQmFrZWQgRmxhdHMnLFxuICAgIHNob3J0TmFtZTogJ1N1biBGbGF0cycsXG4gICAga2luZDogJ2FyaWQnLFxuICAgIG54OiAwLjM2LFxuICAgIG55OiAwLjI5LFxuICAgIHNwcml0ZUtleTogJ2NhbXBfb3V0cG9zdCcsXG4gICAgZGVzY3JpcHRpb246ICdFeHBvc2VkIHJvY2t5IHN0ZXBwZSB3aXRoIGhhcnNoIG1pZGRheSBnbGFyZS4gRGlyZWN0IGZvcmNlZCBtYXJjaGVzIGhlcmUgZHJhaW4gd2F0ZXIgcmFwaWRseS4nLFxuICAgIGNvcnJpZG9yOiAnZGlyZWN0JyxcbiAgICB3YXRlckJvbnVzOiAwLFxuICAgIGVuZHVyYW5jZUJvbnVzOiAwLFxuICAgIG1vcmFsZUJvbnVzOiAwLFxuICAgIHJpdmFsRGVuaWFsOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdraXJzZWhpcl9kZXBvdCcsXG4gICAgbmFtZTogJ0tcdTAxMzFyXHUwMTVGZWhpciBTdXBwbHkgQmFzZScsXG4gICAgc2hvcnROYW1lOiAnS1x1MDEzMXJcdTAxNUZlaGlyIEJhc2UnLFxuICAgIGtpbmQ6ICdkZXBvdCcsXG4gICAgbng6IDAuNDUsXG4gICAgbnk6IDAuNzAsXG4gICAgc3ByaXRlS2V5OiAnc3VwcGx5X2RlcG90JyxcbiAgICBkZXNjcmlwdGlvbjogJ0ZvcnRpZmllZCBjYXJhdmFuIHN1cHBseSBiYXNlIHdpdGggY2lzdGVybnMgYW5kIGdyYWluLiBDYXB0dXJpbmcgaXQgcmVzdG9yZXMgeW91ciBjb2x1bW4gYW5kIGRlbmllcyBzdXBwbGllcy4nLFxuICAgIGNvcnJpZG9yOiAnZmxhbmsnLFxuICAgIHdhdGVyQm9udXM6IDQ0LFxuICAgIGVuZHVyYW5jZUJvbnVzOiAyNCxcbiAgICBtb3JhbGVCb251czogMTUsXG4gICAgcml2YWxEZW5pYWw6IDE4LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjdWJ1a193ZWxscycsXG4gICAgbmFtZTogJ1x1MDBDN3VidWsgVmFsbGV5IFNwcmluZ3MnLFxuICAgIHNob3J0TmFtZTogJ1x1MDBDN3VidWsgU3ByaW5ncycsXG4gICAga2luZDogJ3NwcmluZycsXG4gICAgbng6IDAuMjYsXG4gICAgbnk6IDAuNjMsXG4gICAgc3ByaXRlS2V5OiAnc3ByaW5nX29hc2lzJyxcbiAgICBkZXNjcmlwdGlvbjogJ0NydWNpYWwgZmluYWwgd2F0ZXIgc291cmNlIG91dHNpZGUgQW5rYXJhLiBTZWN1cmluZyB0aGVzZSB3ZWxscyBkZW5pZXMgQmF5ZXppZCBmcmVzaCB3YXRlciBiZWZvcmUgYmF0dGxlLicsXG4gICAgY29ycmlkb3I6ICdmbGFuaycsXG4gICAgd2F0ZXJCb251czogNDIsXG4gICAgZW5kdXJhbmNlQm9udXM6IDIyLFxuICAgIG1vcmFsZUJvbnVzOiAxNixcbiAgICByaXZhbERlbmlhbDogMjQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Fua2FyYScsXG4gICAgbmFtZTogJ0Fua2FyYSBDaXRhZGVsJyxcbiAgICBzaG9ydE5hbWU6ICdBbmthcmEnLFxuICAgIGtpbmQ6ICdvYmplY3RpdmUnLFxuICAgIG54OiAwLjE1LFxuICAgIG55OiAwLjQxLFxuICAgIHNwcml0ZUtleTogJ2Fua2FyYV9jaXRhZGVsJyxcbiAgICBkZXNjcmlwdGlvbjogJ0RlY2lzaXZlIHBsYXRlYXUgZm9ydHJlc3MgYW5kIGNhbXBhaWduIG9iamVjdGl2ZS4gQXJyaXZlIGJlZm9yZSBEYXkgNDIgd2l0aCBlbmR1cmFuY2UgYW5kIHdhdGVyIGludGFjdCEnLFxuICAgIGNvcnJpZG9yOiAnb2JqZWN0aXZlJyxcbiAgICB3YXRlckJvbnVzOiAwLFxuICAgIGVuZHVyYW5jZUJvbnVzOiAwLFxuICAgIG1vcmFsZUJvbnVzOiAyMCxcbiAgICByaXZhbERlbmlhbDogMCxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBNQVBfRURHRVM6IE1hcEVkZ2VbXSA9IFtcbiAgLy8gRnJvbSBTaXZhc1xuICB7IGZyb206ICdzaXZhcycsIHRvOiAnYm96b2tfcGFzcycsIGNvcnJpZG9yOiAnZGlyZWN0JywgZGF5czogNSwgZm9yY2VkRGF5czogMywgd2F0ZXJDb3N0OiAyMiwgZW5kdXJhbmNlQ29zdDogMTggfSxcbiAgeyBmcm9tOiAnc2l2YXMnLCB0bzogJ2theXNlcmlfc3ByaW5nJywgY29ycmlkb3I6ICdmbGFuaycsIGRheXM6IDYsIGZvcmNlZERheXM6IDQsIHdhdGVyQ29zdDogMTYsIGVuZHVyYW5jZUNvc3Q6IDE0IH0sXG5cbiAgLy8gRnJvbSBCb3pvayBQYXNzIChEaXJlY3QgTm9ydGgpXG4gIHsgZnJvbTogJ2Jvem9rX3Bhc3MnLCB0bzogJ3N1bl9mbGF0cycsIGNvcnJpZG9yOiAnZGlyZWN0JywgZGF5czogNSwgZm9yY2VkRGF5czogMywgd2F0ZXJDb3N0OiAyNiwgZW5kdXJhbmNlQ29zdDogMjIgfSxcbiAgeyBmcm9tOiAnYm96b2tfcGFzcycsIHRvOiAncml2ZXJfZm9yZCcsIGNvcnJpZG9yOiAnY3Jvc3MnLCBkYXlzOiA0LCBmb3JjZWREYXlzOiAzLCB3YXRlckNvc3Q6IDE4LCBlbmR1cmFuY2VDb3N0OiAxNSB9LFxuXG4gIC8vIEZyb20gS2F5c2VyaSBTcHJpbmcgKEZsYW5raW5nIFNvdXRoKVxuICB7IGZyb206ICdrYXlzZXJpX3NwcmluZycsIHRvOiAna2lyc2VoaXJfZGVwb3QnLCBjb3JyaWRvcjogJ2ZsYW5rJywgZGF5czogNiwgZm9yY2VkRGF5czogNCwgd2F0ZXJDb3N0OiAxNSwgZW5kdXJhbmNlQ29zdDogMTQgfSxcbiAgeyBmcm9tOiAna2F5c2VyaV9zcHJpbmcnLCB0bzogJ3JpdmVyX2ZvcmQnLCBjb3JyaWRvcjogJ2Nyb3NzJywgZGF5czogNSwgZm9yY2VkRGF5czogMywgd2F0ZXJDb3N0OiAxNiwgZW5kdXJhbmNlQ29zdDogMTQgfSxcblxuICAvLyBGcm9tIFJpdmVyIEZvcmQgKENlbnRyYWwgSHViKVxuICB7IGZyb206ICdyaXZlcl9mb3JkJywgdG86ICdzdW5fZmxhdHMnLCBjb3JyaWRvcjogJ2RpcmVjdCcsIGRheXM6IDQsIGZvcmNlZERheXM6IDMsIHdhdGVyQ29zdDogMjIsIGVuZHVyYW5jZUNvc3Q6IDE4IH0sXG4gIHsgZnJvbTogJ3JpdmVyX2ZvcmQnLCB0bzogJ2tpcnNlaGlyX2RlcG90JywgY29ycmlkb3I6ICdmbGFuaycsIGRheXM6IDUsIGZvcmNlZERheXM6IDQsIHdhdGVyQ29zdDogMTQsIGVuZHVyYW5jZUNvc3Q6IDEzIH0sXG4gIHsgZnJvbTogJ3JpdmVyX2ZvcmQnLCB0bzogJ2Fua2FyYScsIGNvcnJpZG9yOiAnZGlyZWN0JywgZGF5czogNywgZm9yY2VkRGF5czogNCwgd2F0ZXJDb3N0OiAzMCwgZW5kdXJhbmNlQ29zdDogMjYgfSxcblxuICAvLyBGcm9tIFN1bi1CYWtlZCBGbGF0c1xuICB7IGZyb206ICdzdW5fZmxhdHMnLCB0bzogJ2Fua2FyYScsIGNvcnJpZG9yOiAnZGlyZWN0JywgZGF5czogNSwgZm9yY2VkRGF5czogMywgd2F0ZXJDb3N0OiAyNSwgZW5kdXJhbmNlQ29zdDogMjIgfSxcbiAgeyBmcm9tOiAnc3VuX2ZsYXRzJywgdG86ICdjdWJ1a193ZWxscycsIGNvcnJpZG9yOiAnY3Jvc3MnLCBkYXlzOiA1LCBmb3JjZWREYXlzOiA0LCB3YXRlckNvc3Q6IDE4LCBlbmR1cmFuY2VDb3N0OiAxNiB9LFxuXG4gIC8vIEZyb20gS1x1MDEzMXJcdTAxNUZlaGlyIFN1cHBseSBCYXNlXG4gIHsgZnJvbTogJ2tpcnNlaGlyX2RlcG90JywgdG86ICdjdWJ1a193ZWxscycsIGNvcnJpZG9yOiAnZmxhbmsnLCBkYXlzOiA1LCBmb3JjZWREYXlzOiA0LCB3YXRlckNvc3Q6IDE1LCBlbmR1cmFuY2VDb3N0OiAxNCB9LFxuICB7IGZyb206ICdraXJzZWhpcl9kZXBvdCcsIHRvOiAncml2ZXJfZm9yZCcsIGNvcnJpZG9yOiAnY3Jvc3MnLCBkYXlzOiA0LCBmb3JjZWREYXlzOiAzLCB3YXRlckNvc3Q6IDE0LCBlbmR1cmFuY2VDb3N0OiAxMiB9LFxuXG4gIC8vIEZyb20gXHUwMEM3dWJ1ayBWYWxsZXkgU3ByaW5nc1xuICB7IGZyb206ICdjdWJ1a193ZWxscycsIHRvOiAnYW5rYXJhJywgY29ycmlkb3I6ICdmbGFuaycsIGRheXM6IDQsIGZvcmNlZERheXM6IDMsIHdhdGVyQ29zdDogMTQsIGVuZHVyYW5jZUNvc3Q6IDEyIH0sXG5dO1xuXG4vKiogUml2YWwgY29sdW1uIHZpc3VhbCB3YXlwb2ludHMgbW92aW5nIGZyb20gd2VzdC9ub3J0aCB0b3dhcmQgQW5rYXJhICovXG5leHBvcnQgY29uc3QgUklWQUxfV0FZUE9JTlRTOiBBcnJheTx7IG54OiBudW1iZXI7IG55OiBudW1iZXI7IGxhYmVsOiBzdHJpbmcgfT4gPSBbXG4gIHsgbng6IDAuMjUsIG55OiAwLjE5LCBsYWJlbDogJ05vcnRoZXJuIEhpZ2hsYW5kcycgfSxcbiAgeyBueDogMC40Miwgbnk6IDAuMjAsIGxhYmVsOiAnU2VhcmNoaW5nIEVhc3Rlcm4gUGFzcycgfSxcbiAgeyBueDogMC4zMCwgbnk6IDAuMjQsIGxhYmVsOiAnRm9yY2VkIENvdW50ZXItTWFyY2gnIH0sXG4gIHsgbng6IDAuMjAsIG55OiAwLjMxLCBsYWJlbDogJ0FwcHJvYWNoaW5nIEFua2FyYScgfSxcbiAgeyBueDogMC4xNiwgbnk6IDAuMzcsIGxhYmVsOiAnT3V0c2lkZSBBbmthcmEgQ2l0YWRlbCcgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9URVJNUzogR2xvc3NhcnlUZXJtW10gPSBbXG4gIHtcbiAgICBpZDogJ29wZXJhdGlvbmFsX2dlb2dyYXBoeScsXG4gICAgdGVybTogJ09wZXJhdGlvbmFsIEdlb2dyYXBoeScsXG4gICAgZGVmaW5pdGlvbjogJ1N0dWR5aW5nIGhvdyBsYW5kZm9ybXMsIHdlYXRoZXIsIHJpdmVycywgYW5kIHdhdGVyIHdlbGxzIHNoYXBlIHdoZXJlIHBlb3BsZSBjYW4gdHJhdmVsIGFuZCBzdWNjZWVkLicsXG4gICAgcmVhbFdvcmxkOiAnTW9kZXJuIGVtZXJnZW5jeSBwbGFubmVycyB1c2Ugb3BlcmF0aW9uYWwgZ2VvZ3JhcGh5IHRvIHBsYWNlIHdhdGVyIHN0YXRpb25zIGFuZCByZXNjdWUgaHVicyBkdXJpbmcgaGVhdHdhdmVzIG9yIHdpbGRmaXJlcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsb2dpc3RpY3MnLFxuICAgIHRlcm06ICdMb2dpc3RpY3MnLFxuICAgIGRlZmluaXRpb246ICdUaGUgY2FyZWZ1bCBwbGFubmluZyBvZiBtb3ZpbmcgZm9vZCwgd2F0ZXIsIGdlYXIsIGFuZCBwZW9wbGUgdG8gdGhlIHJpZ2h0IHBsYWNlIGF0IHRoZSByaWdodCB0aW1lLicsXG4gICAgcmVhbFdvcmxkOiAnRXZlcnl0aGluZyBmcm9tIGdyb2Nlcnkgc3RvcmUgZGVsaXZlcmllcyB0byBzY2hvb2wgZmllbGQgdHJpcHMgYW5kIG1vdW50YWluIGhpa2VzIGRlcGVuZHMgb24gZ29vZCBsb2dpc3RpY3MuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9yY2VkX21hcmNoJyxcbiAgICB0ZXJtOiAnRm9yY2VkIE1hcmNoJyxcbiAgICBkZWZpbml0aW9uOiAnUHVzaGluZyBhIGdyb3VwIHRvIHRyYXZlbCBtdWNoIGZhc3RlciBhbmQgZmFydGhlciB0aGFuIG5vcm1hbCB3aXRob3V0IGVub3VnaCByZXN0IG9yIHdhdGVyIHN0b3BzLicsXG4gICAgcmVhbFdvcmxkOiAnSnVzdCBsaWtlIHNwcmludGluZyBhdCB0aGUgc3RhcnQgb2YgYSBsb25nIGhpa2Ugd2l0aG91dCBkcmlua2luZyB3YXRlciwgbW92aW5nIHRvbyBmYXN0IGNhdXNlcyBlYXJseSBleGhhdXN0aW9uLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZsYW5raW5nX21hbmV1dmVyJyxcbiAgICB0ZXJtOiAnRmxhbmtpbmcgTWFuZXV2ZXInLFxuICAgIGRlZmluaXRpb246ICdUYWtpbmcgYSBjbGV2ZXIgaW5kaXJlY3Qgc2lkZSByb3V0ZSBhcm91bmQgYW4gb2JzdGFjbGUgb3Igcml2YWwgaW5zdGVhZCBvZiBjaGFyZ2luZyBzdHJhaWdodCBhaGVhZC4nLFxuICAgIHJlYWxXb3JsZDogJ0luIG5hdmlnYXRpb24gYW5kIHNwb3J0cywgdGFraW5nIGEgc2xpZ2h0bHkgbG9uZ2VyIGNsZWFyIHBhdGggY2FuIGJlYXQgYSBjcm93ZGVkIG9yIGV4aGF1c3RpbmcgZGlyZWN0IHBhdGguJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2F0ZXJfd2VsbF9kZW5pYWwnLFxuICAgIHRlcm06ICdXYXRlci1XZWxsIERlbmlhbCcsXG4gICAgZGVmaW5pdGlvbjogJ1NlY3VyaW5nIG9yIGRpdmVydGluZyBrZXkgc3ByaW5ncyBhbmQgd2VsbHMgZmlyc3Qgc28gYSByaXZhbCBmb3JjZSBhcnJpdmVzIHRoaXJzdHkgYW5kIHdvcm4gZG93bi4nLFxuICAgIHJlYWxXb3JsZDogJ0luIDE0MDIsIFRpbXVyIGNvbnRyb2xsZWQgdGhlIFx1MDBDN3VidWsgdmFsbGV5IHdhdGVyIHNvdXJjZXMgbmVhciBBbmthcmEsIGxlYXZpbmcgQmF5ZXppZFx1MjAxOXMgYXJteSBleGhhdXN0ZWQgYmVmb3JlIGJhdHRsZSBiZWdhbi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhdHRyaXRpb24nLFxuICAgIHRlcm06ICdBdHRyaXRpb24nLFxuICAgIGRlZmluaXRpb246ICdHcmFkdWFsbHkgbG9zaW5nIHN0cmVuZ3RoLCBzdGFtaW5hLCBvciBzdXBwbGllcyBvdmVyIHRpbWUgZHVlIHRvIGhlYXQsIHRoaXJzdCwgZGlzdGFuY2UsIGFuZCByb3VnaCB0ZXJyYWluLicsXG4gICAgcmVhbFdvcmxkOiAnTG9uZy1kaXN0YW5jZSBhdGhsZXRlcyBtYW5hZ2UgcGFjaW5nIGFuZCBoeWRyYXRpb24gdG8gcHJldmVudCBhdHRyaXRpb24gb3ZlciBhIG11bHRpLWRheSByYWNlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N1cHBseV9saW5lJyxcbiAgICB0ZXJtOiAnU3VwcGx5IExpbmUnLFxuICAgIGRlZmluaXRpb246ICdUaGUgY2hhaW4gb2YgY2FtcHMsIGRlcG90cywgYW5kIHdlbGxzIHRoYXQga2VlcHMgYSB0cmF2ZWxpbmcgZ3JvdXAgZmVkLCB3YXRlcmVkLCBhbmQgcmVhZHkuJyxcbiAgICByZWFsV29ybGQ6ICdEaXNhc3RlciByZWxpZWYgY29udm95cyBidWlsZCBzdXBwbHkgbGluZXMgZnJvbSBzYWZlIHdhcmVob3VzZXMgdG8gY29tbXVuaXRpZXMgY3V0IG9mZiBieSBzdG9ybXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHVzdF9zdG9ybScsXG4gICAgdGVybTogJ1BsYXRlYXUgRHVzdCBTdG9ybScsXG4gICAgZGVmaW5pdGlvbjogJ1N1ZGRlbiBoaWdoIHdpbmRzIGFjcm9zcyBkcnkgaGlnaGxhbmRzIHRoYXQgbGlmdCBibGluZGluZyBjbG91ZHMgb2Ygc2FuZCBhbmQgaGFsdCB0cmF2ZWwgc2FmZWx5LicsXG4gICAgcmVhbFdvcmxkOiAnV2VhdGhlciBmb3JlY2FzdGluZyBoZWxwcyBwaWxvdHMsIHRydWNrIGRyaXZlcnMsIGFuZCBoaWtlcnMgc2hlbHRlciBlYXJseSBpbnN0ZWFkIG9mIGdldHRpbmcgdHJhcHBlZCBpbiBsb3cgdmlzaWJpbGl0eS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IE9OQk9BUkRJTkdfU1RFUFM6IEFkdmlzb3JQb3B1cFtdID0gW1xuICB7XG4gICAgaWQ6ICdvbmJvYXJkXzEnLFxuICAgIHRhZzogJ1N0ZXAgMSBvZiAzIFx1MjAyMiBDYW1wYWlnbiBCcmllZmluZycsXG4gICAgdGl0bGU6ICdXZWxjb21lLCBPcGVyYXRpb25hbCBHZW9ncmFwaHkgQW5hbHlzdCEnLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdJdCBpcyBzdW1tZXIgMTQwMiBvbiB0aGUgc3VuLWJha2VkIEFuYXRvbGlhbiBwbGF0ZWF1LiBZb3VyIG1pc3Npb24gaXMgdG8gZ3VpZGUgeW91ciBjb2x1bW4gZnJvbSBTaXZhcyBTdGFnaW5nIENhbXAgd2VzdHdhcmQgdG8gQW5rYXJhIENpdGFkZWwgd2l0aGluIDQyIGRheXMgKDYgd2Vla3MpLicsXG4gICAgICAnSGlzdG9yeSBzaG93cyB0aGlzIGNhbXBhaWduIHdhcyBkZWNpZGVkIGJ5IGdlb2dyYXBoeSBhbmQgd2F0ZXJcdTIwMTRub3QganVzdCBzcGVlZC4gVGFwIGFueSBnbG93aW5nIG1hcCBsYW5kbWFyayB0byBwbGFuIHlvdXIgcm91dGUuJyxcbiAgICBdLFxuICAgIHZvY2FiSWRzOiBbJ29wZXJhdGlvbmFsX2dlb2dyYXBoeScsICdsb2dpc3RpY3MnXSxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIFNraWxsOiBSZWFkaW5nIHRlcnJhaW4gYW5kIHJlc291cmNlIG1hcHMgaGVscHMgcGxhbm5lcnMgc29sdmUgcmVhbC1saWZlIHRyYXZlbCBhbmQgZW1lcmdlbmN5IHN1cHBseSBjaGFsbGVuZ2VzLicsXG4gICAgc3RlcEluZGV4OiAxLFxuICAgIHRvdGFsU3RlcHM6IDMsXG4gICAgaXNPbmJvYXJkaW5nOiB0cnVlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvbmJvYXJkXzInLFxuICAgIHRhZzogJ1N0ZXAgMiBvZiAzIFx1MjAyMiBSZWFkaW5nIFlvdXIgR2F1Z2VzJyxcbiAgICB0aXRsZTogJ1dhdGNoIFdhdGVyLCBFbmR1cmFuY2UgJiBNb3JhbGUnLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdFdmVyeSBtYXJjaCBhY3Jvc3MgdGhlIGRyeSBwbGF0ZWF1IGNvbnN1bWVzIFdhdGVyIFN1cHBseSBhbmQgTWFyY2ggRW5kdXJhbmNlLiBJZiB5b3VyIFdhdGVyIGRyb3BzIHRvIDMwJSBvciBiZWxvdywgZXhoYXVzdGlvbiBzbG93ZG93bnMgc3RyaWtlXHUyMDE0YWRkaW5nIGV4dHJhIHRyYXZlbCBkYXlzIGFuZCBkcmFpbmluZyBzdGFtaW5hIGZhc3RlciEnLFxuICAgICAgJ0F0IHRoZSB0b3AsIHlvdXIgTXVsdGktV2VlayBUaW1lbGluZSB0cmFja3MgeW91ciA0Mi1kYXkgd2luZG93IGFuZCBjdXJyZW50IFBsYXRlYXUgV2VhdGhlci4nLFxuICAgIF0sXG4gICAgdm9jYWJJZHM6IFsnYXR0cml0aW9uJywgJ3N1cHBseV9saW5lJ10sXG4gICAgcmVhbFdvcmxkOiAnUmVhbC1Xb3JsZCBTa2lsbDogVHJhY2tpbmcgcmVtYWluaW5nIHdhdGVyIGFuZCBlbmVyZ3kgZWFybHkgcHJldmVudHMgZGFuZ2Vyb3VzIGRlaHlkcmF0aW9uIG9uIGhvdCBvdXRkb29yIHRyaXBzLicsXG4gICAgc3RlcEluZGV4OiAyLFxuICAgIHRvdGFsU3RlcHM6IDMsXG4gICAgaXNPbmJvYXJkaW5nOiB0cnVlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvbmJvYXJkXzMnLFxuICAgIHRhZzogJ1N0ZXAgMyBvZiAzIFx1MjAyMiBZb3VyIEZpcnN0IERlY2lzaW9uJyxcbiAgICB0aXRsZTogJ0RpcmVjdCBNYXJjaCB2cy4gRmxhbmtpbmcgU3VwcGx5IENhcHR1cmUnLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdOb3J0aHdhcmQgbGllcyBCb3pvayBEcnkgUGFzc1x1MjAxNGEgZmFzdCBEaXJlY3QgRm9yY2VkIE1hcmNoLCBidXQgY29tcGxldGVseSBkcnkuIFNvdXRod2FyZCBsaWVzIEtheXNlcmkgT2FzaXMgV2VsbFx1MjAxNGEgbG9uZ2VyIEZsYW5raW5nIFN1cHBseS1CYXNlIENhcHR1cmUgdGhhdCByZWZpbGxzIHdhdGVyIGFuZCB3ZWFrZW5zIEJheWV6aWRcdTIwMTlzIHJpdmFsIGNvbHVtbi4nLFxuICAgICAgJ1RyeSB0b2dnbGluZyBcIkNvbXBhcmUgUm91dGVzXCIgYXQgdGhlIHRvcCwgdGhlbiB0YXAgYSBnbG93aW5nIGRlc3RpbmF0aW9uIG9uIHRoZSBtYXAgdG8gZXhlY3V0ZSB5b3VyIGZpcnN0IG1vdmUhJyxcbiAgICBdLFxuICAgIHZvY2FiSWRzOiBbJ2ZvcmNlZF9tYXJjaCcsICdmbGFua2luZ19tYW5ldXZlcicsICd3YXRlcl93ZWxsX2RlbmlhbCddLFxuICAgIHN0ZXBJbmRleDogMyxcbiAgICB0b3RhbFN0ZXBzOiAzLFxuICAgIGlzT25ib2FyZGluZzogdHJ1ZSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDT05URVhUX1BPUFVQUzogUmVjb3JkPHN0cmluZywgQWR2aXNvclBvcHVwPiA9IHtcbiAgZmlyc3RfZm9yY2VkX21hcmNoOiB7XG4gICAgaWQ6ICdmaXJzdF9mb3JjZWRfbWFyY2gnLFxuICAgIHRhZzogJ05ldyBDb25jZXB0IFx1MjAyMiBGb3JjZWQgTWFyY2gnLFxuICAgIHRpdGxlOiAnU3BlZWQgQ29tZXMgYXQgYSBMb2dpc3RpY3MgQ29zdCcsXG4gICAgcGFyYWdyYXBoczogW1xuICAgICAgJ1lvdSBqdXN0IG9yZGVyZWQgYSBEaXJlY3QgRm9yY2VkIE1hcmNoISBQdXNoaW5nIHRyb29wcyBxdWlja2x5IGFjcm9zcyBhcmlkIHN0ZXBwZSBzYXZlcyBwcmVjaW91cyBkYXlzIG9uIHRoZSBjYW1wYWlnbiB0aW1lbGluZS4nLFxuICAgICAgJ0hvd2V2ZXIsIG1hcmNoaW5nIGZhc3QgdW5kZXIgdGhlIEFuYXRvbGlhbiBzdW4gYWNjZWxlcmF0ZXMgYXR0cml0aW9uXHUyMDE0ZHJhaW5pbmcgV2F0ZXIgU3VwcGx5IGFuZCBFbmR1cmFuY2Ugc2hhcnBseS4gS2VlcCBhbiBleWUgb24geW91ciBnYXVnZXMgYmVmb3JlIHB1c2hpbmcgYWdhaW4hJyxcbiAgICBdLFxuICAgIHZvY2FiSWRzOiBbJ2ZvcmNlZF9tYXJjaCcsICdhdHRyaXRpb24nXSxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IFJ1c2hpbmcgYSBwcm9qZWN0IG9yIGhpa2Ugd2l0aG91dCBicmVha3MgY2FuIHNhdmUgdGltZSBhdCBmaXJzdCwgYnV0IG9mdGVuIGNhdXNlcyBidXJub3V0IGlmIHlvdSBkbyBub3QgcGxhbiByZWNvdmVyeSBzdG9wcy4nLFxuICB9LFxuICBmaXJzdF9mbGFua19jYXB0dXJlOiB7XG4gICAgaWQ6ICdmaXJzdF9mbGFua19jYXB0dXJlJyxcbiAgICB0YWc6ICdOZXcgQ29uY2VwdCBcdTIwMjIgRmxhbmtpbmcgU3VwcGx5IENhcHR1cmUnLFxuICAgIHRpdGxlOiAnV2F0ZXIgU2VjdXJlZCAmIFJpdmFsIERlbmllZCEnLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdFeGNlbGxlbnQgbWFuZXV2ZXIhIEJ5IHRha2luZyBhIEZsYW5raW5nIFN1cHBseS1CYXNlIHJvdXRlLCB5b3UgcmVmaWxsZWQgeW91ciBXYXRlciBTdXBwbHksIHJlc3RvcmVkIE1hcmNoIEVuZHVyYW5jZSwgYW5kIGxpZnRlZCBNb3JhbGUuJyxcbiAgICAgICdFdmVuIGJldHRlciwgeW91IHRyaWdnZXJlZCBXYXRlci1XZWxsIERlbmlhbDogQmF5ZXppZFx1MjAxOXMgcml2YWwgY29sdW1uIGNhbiBubyBsb25nZXIgcmVseSBvbiB0aGlzIHNwcmluZywgZm9yY2luZyB0aGVtIGludG8gYSBsb25nZXIsIHRoaXJzdGllciBjb3VudGVyLW1hcmNoIScsXG4gICAgXSxcbiAgICB2b2NhYklkczogWydmbGFua2luZ19tYW5ldXZlcicsICd3YXRlcl93ZWxsX2RlbmlhbCcsICdsb2dpc3RpY3MnXSxcbiAgICByZWFsV29ybGQ6ICdSZWFsLVdvcmxkIENvbm5lY3Rpb246IFNtYXJ0IHJvdXRlIHBsYW5uZXJzIG9mdGVuIGNob29zZSBhIHNsaWdodGx5IGxvbmdlciBwYXRoIHdpdGggcmVsaWFibGUgcmVmdWVsaW5nIGFuZCB3YXRlciBzdGF0aW9ucyB0byBhcnJpdmUgc3Ryb25nZXIgYW5kIHNhZmVyLicsXG4gIH0sXG4gIGZpcnN0X2xvd193YXRlcjoge1xuICAgIGlkOiAnZmlyc3RfbG93X3dhdGVyJyxcbiAgICB0YWc6ICdXYXJuaW5nIFx1MjAyMiBMb3cgV2F0ZXIgU3VwcGx5JyxcbiAgICB0aXRsZTogJ0V4aGF1c3Rpb24gU2xvd2Rvd24gVHJpZ2dlcmVkIScsXG4gICAgcGFyYWdyYXBoczogW1xuICAgICAgJ1lvdXIgV2F0ZXIgU3VwcGx5IGhhcyBkcm9wcGVkIHRvIDMwJSBvciBiZWxvdyEgV2l0aG91dCBlbm91Z2ggaHlkcmF0aW9uIGluIHRoZSBwbGF0ZWF1IGhlYXQsIHlvdXIgY29sdW1uIHN1ZmZlcnMgYW4gRXhoYXVzdGlvbiBTbG93ZG93bi4nLFxuICAgICAgJ01hcmNoZXMgbm93IHRha2UgKzIgZXh0cmEgZGF5cyBhbmQgZHJhaW4gZXh0cmEgRW5kdXJhbmNlIGFuZCBNb3JhbGUuIEhlYWQgZm9yIGEgdHVycXVvaXNlIFNwcmluZyBPYXNpcyBvciBTdXBwbHkgRGVwb3QgcmlnaHQgYXdheSEnLFxuICAgIF0sXG4gICAgdm9jYWJJZHM6IFsnYXR0cml0aW9uJywgJ3N1cHBseV9saW5lJ10sXG4gICAgcmVhbFdvcmxkOiAnUmVhbC1Xb3JsZCBDb25uZWN0aW9uOiBFdmVuIG1pbGQgZGVoeWRyYXRpb24gcmVkdWNlcyBwaHlzaWNhbCBlbmR1cmFuY2UgYW5kIHNsb3dzIGRlY2lzaW9uLW1ha2luZyBpbiBob3Qgd2VhdGhlci4nLFxuICB9LFxuICBmaXJzdF9kdXN0X3N0b3JtOiB7XG4gICAgaWQ6ICdmaXJzdF9kdXN0X3N0b3JtJyxcbiAgICB0YWc6ICdXZWF0aGVyIEhhemFyZCBcdTIwMjIgRHVzdCBTdG9ybScsXG4gICAgdGl0bGU6ICdTdWRkZW4gQW5hdG9saWFuIER1c3QgU3Rvcm0hJyxcbiAgICBwYXJhZ3JhcGhzOiBbXG4gICAgICAnSGlnaCBwbGF0ZWF1IHdpbmRzIGhhdmUga2lja2VkIHVwIGEgYmxpbmRpbmcgd2FsbCBvZiBzYW5kIGFuZCBncml0ISBWaXNpYmlsaXR5IGhhcyBwbHVtbWV0ZWQgYW5kIG1hcmNoaW5nIGlzIGhhbHRlZCBmb3IgdGhpcyBwaGFzZS4nLFxuICAgICAgJ1NlbGVjdCBcIlNoZWx0ZXIgJiBSYXRpb25cIiB0byByaWRlIG91dCB0aGUgc3Rvcm0gc2FmZWx5LiBDb2x1bW5zIHNoZWx0ZXJlZCBhdCBhIFNwcmluZyBvciBTdXBwbHkgQmFzZSBsb3NlIGZhciBsZXNzIHdhdGVyIGR1cmluZyBzdG9ybXMuIFVzZSBcIlJlc3QgJiBTY291dFwiIG9uIGNsZWFyIGRheXMgdG8gZm9yZWNhc3Qgc3Rvcm1zIGFoZWFkIScsXG4gICAgXSxcbiAgICB2b2NhYklkczogWydkdXN0X3N0b3JtJywgJ29wZXJhdGlvbmFsX2dlb2dyYXBoeSddLFxuICAgIHJlYWxXb3JsZDogJ1JlYWwtV29ybGQgQ29ubmVjdGlvbjogQ2hlY2tpbmcgd2VhdGhlciBmb3JlY2FzdHMgYmVmb3JlIHRyYXZlbGluZyBsZXRzIHRlYW1zIGFkanVzdCBzY2hlZHVsZXMgYW5kIHNoZWx0ZXIgc2FmZWx5IGJlZm9yZSBoYXphcmRvdXMgc3Rvcm1zIGhpdC4nLFxuICB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldE5vZGVCeUlkKGlkOiBzdHJpbmcpOiBNYXBOb2RlIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIE1BUF9OT0RFUy5maW5kKChuKSA9PiBuLmlkID09PSBpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRHbG9zc2FyeUJ5SWQoaWQ6IHN0cmluZyk6IEdsb3NzYXJ5VGVybSB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBHTE9TU0FSWV9URVJNUy5maW5kKChnKSA9PiBnLmlkID09PSBpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRPdXRnb2luZ0VkZ2VzKG5vZGVJZDogc3RyaW5nKTogTWFwRWRnZVtdIHtcbiAgcmV0dXJuIE1BUF9FREdFUy5maWx0ZXIoKGUpID0+IGUuZnJvbSA9PT0gbm9kZUlkKTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQ09OVEVYVF9QT1BVUFMsXG4gIE1BUF9OT0RFUyxcbiAgTUFYX0NBTVBBSUdOX0RBWVMsXG4gIE9OQk9BUkRJTkdfU1RFUFMsXG4gIFJJVkFMX1dBWVBPSU5UUyxcbiAgZ2V0Tm9kZUJ5SWQsXG4gIGdldE91dGdvaW5nRWRnZXMsXG59IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB0eXBlIHtcbiAgQWN0aW9uVHlwZSxcbiAgQWR2aXNvclBvcHVwLFxuICBDYW1wYWlnblN0YXRlLFxuICBNYXBFZGdlLFxuICBNb3ZlUHJvamVjdGlvbixcbiAgVGltZWxpbmVFbnRyeSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgTWF0aC5yb3VuZCh2KSkpO1xufVxuXG5leHBvcnQgY2xhc3MgU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlciB7XG4gIHB1YmxpYyBzdGF0ZTogQ2FtcGFpZ25TdGF0ZTtcbiAgcHJpdmF0ZSBzdG9ybVBoYXNlcyA9IG5ldyBTZXQ8bnVtYmVyPihbMywgNl0pO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCd0aXRsZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdGUoc2NyZWVuOiAndGl0bGUnIHwgJ3BsYXlpbmcnKTogQ2FtcGFpZ25TdGF0ZSB7XG4gICAgY29uc3Qgc3RhcnROb2RlID0gZ2V0Tm9kZUJ5SWQoJ3NpdmFzJykhO1xuICAgIGNvbnN0IGluaXRpYWxIaXN0b3J5OiBUaW1lbGluZUVudHJ5W10gPSBbXG4gICAgICB7XG4gICAgICAgIHBoYXNlOiAxLFxuICAgICAgICBkYXk6IDEsXG4gICAgICAgIHdlZWs6IDEsXG4gICAgICAgIG5vZGVJZDogc3RhcnROb2RlLmlkLFxuICAgICAgICBub2RlTmFtZTogc3RhcnROb2RlLm5hbWUsXG4gICAgICAgIGFjdGlvbkxhYmVsOiAnQ2FtcGFpZ24gU3RhZ2luZycsXG4gICAgICAgIHN1bW1hcnk6ICdFeHBlZGl0aW9uIGFzc2VtYmxlZCBhdCBTaXZhcyBTdGFnaW5nIENhbXAuIDQyIGRheXMgdG8gcmVhY2ggQW5rYXJhIENpdGFkZWwuJyxcbiAgICAgICAgd2VhdGhlcjogJ2NsZWFyJyxcbiAgICAgICAgd2F0ZXI6IDg1LFxuICAgICAgICBlbmR1cmFuY2U6IDkwLFxuICAgICAgICBtb3JhbGU6IDgwLFxuICAgICAgfSxcbiAgICBdO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHBoYXNlOiAxLFxuICAgICAgZGF5OiAxLFxuICAgICAgbWF4RGF5czogTUFYX0NBTVBBSUdOX0RBWVMsXG4gICAgICB3ZWVrOiAxLFxuICAgICAgY3VycmVudE5vZGVJZDogJ3NpdmFzJyxcbiAgICAgIHNlbGVjdGVkTm9kZUlkOiBudWxsLFxuICAgICAgdmlzaXRlZE5vZGVJZHM6IFsnc2l2YXMnXSxcbiAgICAgIGNhcHR1cmVkU3VwcGx5SWRzOiBbXSxcbiAgICAgIHdhdGVyOiA4NSxcbiAgICAgIGVuZHVyYW5jZTogOTAsXG4gICAgICBtb3JhbGU6IDgwLFxuICAgICAgd2VhdGhlcjogJ2NsZWFyJyxcbiAgICAgIHN0b3JtRm9yZWNhc3Q6IGZhbHNlLFxuICAgICAgY29tcGFyZVJvdXRlczogZmFsc2UsXG4gICAgICByaXZhbE5vZGVJbmRleDogMCxcbiAgICAgIHJpdmFsRW5kdXJhbmNlOiA5NSxcbiAgICAgIHJpdmFsV2F0ZXJEZW5pZWQ6IDAsXG4gICAgICBzY29yZTogMCxcbiAgICAgIG91dGNvbWU6ICdub25lJyxcbiAgICAgIGdyYWRlOiAnQicsXG4gICAgICBoaXN0b3J5OiBpbml0aWFsSGlzdG9yeSxcbiAgICAgIHNlZW5Qb3B1cHM6IFtdLFxuICAgICAgYWN0aXZlUG9wdXA6IHNjcmVlbiA9PT0gJ3BsYXlpbmcnID8gT05CT0FSRElOR19TVEVQU1swXSA6IG51bGwsXG4gICAgICBvbmJvYXJkaW5nU3RlcDogc2NyZWVuID09PSAncGxheWluZycgPyAwIDogLTEsXG4gICAgICBpbnNwZWN0aW5nUGhhc2U6IG51bGwsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQodmFsOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSB2YWw7XG4gIH1cblxuICBwdWJsaWMgaXNQYXVzZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMucGF1c2VkO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0Q2FtcGFpZ24oc2tpcE9uYm9hcmRpbmcgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgncGxheWluZycpO1xuICAgIGlmIChza2lwT25ib2FyZGluZykge1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVQb3B1cCA9IG51bGw7XG4gICAgICB0aGlzLnN0YXRlLm9uYm9hcmRpbmdTdGVwID0gLTE7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlUG9wdXAgPSBPTkJPQVJESU5HX1NURVBTWzBdO1xuICAgICAgdGhpcy5zdGF0ZS5vbmJvYXJkaW5nU3RlcCA9IDA7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5lbWl0KCdjYW1wYWlnblN0YXJ0ZWQnLCB0aGlzLnN0YXRlKTtcbiAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVQb3B1cCkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWR2aXNvcicpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBkaXNtaXNzUG9wdXAoc2tpcEFsbE9uYm9hcmRpbmcgPSBmYWxzZSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zdGF0ZS5hY3RpdmVQb3B1cCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZVBvcHVwLmlzT25ib2FyZGluZyAmJiAhc2tpcEFsbE9uYm9hcmRpbmcpIHtcbiAgICAgIGNvbnN0IG5leHRJZHggPSB0aGlzLnN0YXRlLm9uYm9hcmRpbmdTdGVwICsgMTtcbiAgICAgIGlmIChuZXh0SWR4IDwgT05CT0FSRElOR19TVEVQUy5sZW5ndGgpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5vbmJvYXJkaW5nU3RlcCA9IG5leHRJZHg7XG4gICAgICAgIHRoaXMuc3RhdGUuYWN0aXZlUG9wdXAgPSBPTkJPQVJESU5HX1NURVBTW25leHRJZHhdO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuYWN0aXZlUG9wdXAgPSBudWxsO1xuICAgIHRoaXMuc3RhdGUub25ib2FyZGluZ1N0ZXAgPSAtMTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlQ29tcGFyZVJvdXRlcygpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmNvbXBhcmVSb3V0ZXMgPSAhdGhpcy5zdGF0ZS5jb21wYXJlUm91dGVzO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBpbnNwZWN0VGltZWxpbmVQaGFzZShwaGFzZTogbnVtYmVyIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuaW5zcGVjdGluZ1BoYXNlID0gcGhhc2U7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdE5vZGUobm9kZUlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAobm9kZUlkID09PSBudWxsIHx8IG5vZGVJZCA9PT0gdGhpcy5zdGF0ZS5jdXJyZW50Tm9kZUlkKSB7XG4gICAgICB0aGlzLnN0YXRlLnNlbGVjdGVkTm9kZUlkID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGVkZ2VzID0gZ2V0T3V0Z29pbmdFZGdlcyh0aGlzLnN0YXRlLmN1cnJlbnROb2RlSWQpO1xuICAgIGNvbnN0IHJlYWNoYWJsZSA9IGVkZ2VzLnNvbWUoKGUpID0+IGUudG8gPT09IG5vZGVJZCk7XG4gICAgaWYgKCFyZWFjaGFibGUpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkTm9kZUlkID0gbm9kZUlkO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSZWFjaGFibGVFZGdlcygpOiBNYXBFZGdlW10ge1xuICAgIHJldHVybiBnZXRPdXRnb2luZ0VkZ2VzKHRoaXMuc3RhdGUuY3VycmVudE5vZGVJZCk7XG4gIH1cblxuICBwdWJsaWMgaXNMb3dXYXRlcigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZS53YXRlciA8PSAzMDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRNb3ZlUHJvamVjdGlvbnModGFyZ2V0Tm9kZUlkOiBzdHJpbmcpOiBNb3ZlUHJvamVjdGlvbltdIHtcbiAgICBjb25zdCBlZGdlID0gZ2V0T3V0Z29pbmdFZGdlcyh0aGlzLnN0YXRlLmN1cnJlbnROb2RlSWQpLmZpbmQoKGUpID0+IGUudG8gPT09IHRhcmdldE5vZGVJZCk7XG4gICAgY29uc3QgdGFyZ2V0Tm9kZSA9IGdldE5vZGVCeUlkKHRhcmdldE5vZGVJZCk7XG4gICAgaWYgKCFlZGdlIHx8ICF0YXJnZXROb2RlKSByZXR1cm4gW107XG5cbiAgICBjb25zdCBsb3dXYXRlciA9IHRoaXMuaXNMb3dXYXRlcigpO1xuICAgIGNvbnN0IGV4dHJhRGF5cyA9IGxvd1dhdGVyID8gMiA6IDA7XG4gICAgY29uc3QgZXh0cmFFbmR1cmFuY2UgPSBsb3dXYXRlciA/IDEwIDogMDtcbiAgICBjb25zdCBleHRyYU1vcmFsZSA9IGxvd1dhdGVyID8gLTggOiAwO1xuICAgIGNvbnN0IGlzU3VwcGx5VGFyZ2V0ID0gdGFyZ2V0Tm9kZS5raW5kID09PSAnc3ByaW5nJyB8fCB0YXJnZXROb2RlLmtpbmQgPT09ICdkZXBvdCc7XG4gICAgY29uc3QgYWxyZWFkeUNhcHR1cmVkID0gdGhpcy5zdGF0ZS5jYXB0dXJlZFN1cHBseUlkcy5pbmNsdWRlcyh0YXJnZXROb2RlLmlkKTtcblxuICAgIGNvbnN0IHByb2plY3Rpb25zOiBNb3ZlUHJvamVjdGlvbltdID0gW107XG5cbiAgICAvLyAxLiBEaXJlY3QgRm9yY2VkIE1hcmNoIChhbHdheXMgYXZhaWxhYmxlIGFzIHRoZSBmYXN0LCBoaWdoLWF0dHJpdGlvbiBvcHRpb24pXG4gICAgY29uc3QgZm9yY2VkV2F0ZXJDb3N0ID0gLShlZGdlLndhdGVyQ29zdCArIDgpO1xuICAgIGNvbnN0IGZvcmNlZEVuZHVyYW5jZUNvc3QgPSAtKGVkZ2UuZW5kdXJhbmNlQ29zdCArIDggKyBleHRyYUVuZHVyYW5jZSk7XG4gICAgY29uc3QgY2FwdHVyZVdhdGVyID0gaXNTdXBwbHlUYXJnZXQgJiYgIWFscmVhZHlDYXB0dXJlZCA/IHRhcmdldE5vZGUud2F0ZXJCb251cyA6IDA7XG4gICAgY29uc3QgY2FwdHVyZUVuZHVyYW5jZSA9IGlzU3VwcGx5VGFyZ2V0ICYmICFhbHJlYWR5Q2FwdHVyZWQgPyB0YXJnZXROb2RlLmVuZHVyYW5jZUJvbnVzIDogMDtcbiAgICBjb25zdCBjYXB0dXJlTW9yYWxlID0gaXNTdXBwbHlUYXJnZXQgJiYgIWFscmVhZHlDYXB0dXJlZCA/IHRhcmdldE5vZGUubW9yYWxlQm9udXMgOiAwO1xuXG4gICAgcHJvamVjdGlvbnMucHVzaCh7XG4gICAgICB0YXJnZXROb2RlLFxuICAgICAgZWRnZSxcbiAgICAgIGFjdGlvblR5cGU6ICdmb3JjZWRfbWFyY2gnLFxuICAgICAgZGF5czogZWRnZS5mb3JjZWREYXlzICsgZXh0cmFEYXlzLFxuICAgICAgd2F0ZXJEZWx0YTogZm9yY2VkV2F0ZXJDb3N0ICsgY2FwdHVyZVdhdGVyLFxuICAgICAgZW5kdXJhbmNlRGVsdGE6IGZvcmNlZEVuZHVyYW5jZUNvc3QgKyBjYXB0dXJlRW5kdXJhbmNlLFxuICAgICAgbW9yYWxlRGVsdGE6IC02ICsgZXh0cmFNb3JhbGUgKyBjYXB0dXJlTW9yYWxlLFxuICAgICAgc2xvd2Rvd25BcHBsaWVkOiBsb3dXYXRlcixcbiAgICAgIGRlbmllc1JpdmFsOiBpc1N1cHBseVRhcmdldCAmJiAhYWxyZWFkeUNhcHR1cmVkICYmIHRhcmdldE5vZGUucml2YWxEZW5pYWwgPiAwLFxuICAgIH0pO1xuXG4gICAgLy8gMi4gRmxhbmtpbmcgU3VwcGx5LUJhc2UgQ2FwdHVyZSAoZm9yIHNwcmluZ3MvZGVwb3RzKSBPUiBTdGFuZGFyZCBQYWNlZCBNYXJjaCAoZm9yIGFyaWQvZm9yZC9hbmthcmEpXG4gICAgaWYgKGlzU3VwcGx5VGFyZ2V0KSB7XG4gICAgICBwcm9qZWN0aW9ucy5wdXNoKHtcbiAgICAgICAgdGFyZ2V0Tm9kZSxcbiAgICAgICAgZWRnZSxcbiAgICAgICAgYWN0aW9uVHlwZTogJ2ZsYW5rX2NhcHR1cmUnLFxuICAgICAgICBkYXlzOiBlZGdlLmRheXMgKyBleHRyYURheXMsXG4gICAgICAgIHdhdGVyRGVsdGE6IC1NYXRoLnJvdW5kKGVkZ2Uud2F0ZXJDb3N0ICogMC43MikgKyBjYXB0dXJlV2F0ZXIsXG4gICAgICAgIGVuZHVyYW5jZURlbHRhOiAtKE1hdGgucm91bmQoZWRnZS5lbmR1cmFuY2VDb3N0ICogMC43MikgKyBleHRyYUVuZHVyYW5jZSkgKyBjYXB0dXJlRW5kdXJhbmNlLFxuICAgICAgICBtb3JhbGVEZWx0YTogNCArIGV4dHJhTW9yYWxlICsgY2FwdHVyZU1vcmFsZSxcbiAgICAgICAgc2xvd2Rvd25BcHBsaWVkOiBsb3dXYXRlcixcbiAgICAgICAgZGVuaWVzUml2YWw6ICFhbHJlYWR5Q2FwdHVyZWQgJiYgdGFyZ2V0Tm9kZS5yaXZhbERlbmlhbCA+IDAsXG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgcHJvamVjdGlvbnMucHVzaCh7XG4gICAgICAgIHRhcmdldE5vZGUsXG4gICAgICAgIGVkZ2UsXG4gICAgICAgIGFjdGlvblR5cGU6ICdzdGFuZGFyZF9tYXJjaCcsXG4gICAgICAgIGRheXM6IGVkZ2UuZGF5cyArIGV4dHJhRGF5cyxcbiAgICAgICAgd2F0ZXJEZWx0YTogLWVkZ2Uud2F0ZXJDb3N0ICsgKHRhcmdldE5vZGUua2luZCA9PT0gJ2ZvcmQnID8gdGFyZ2V0Tm9kZS53YXRlckJvbnVzIDogMCksXG4gICAgICAgIGVuZHVyYW5jZURlbHRhOiAtKGVkZ2UuZW5kdXJhbmNlQ29zdCArIGV4dHJhRW5kdXJhbmNlKSArICh0YXJnZXROb2RlLmtpbmQgPT09ICdmb3JkJyA/IHRhcmdldE5vZGUuZW5kdXJhbmNlQm9udXMgOiAwKSxcbiAgICAgICAgbW9yYWxlRGVsdGE6IGV4dHJhTW9yYWxlICsgKHRhcmdldE5vZGUua2luZCA9PT0gJ29iamVjdGl2ZScgPyB0YXJnZXROb2RlLm1vcmFsZUJvbnVzIDogMCksXG4gICAgICAgIHNsb3dkb3duQXBwbGllZDogbG93V2F0ZXIsXG4gICAgICAgIGRlbmllc1JpdmFsOiBmYWxzZSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHJldHVybiBwcm9qZWN0aW9ucztcbiAgfVxuXG4gIHB1YmxpYyBleGVjdXRlQWN0aW9uKGFjdGlvblR5cGU6IEFjdGlvblR5cGUsIHRhcmdldE5vZGVJZD86IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZS5pbnNwZWN0aW5nUGhhc2UgPSBudWxsO1xuXG4gICAgLy8gRHVyaW5nIGR1c3Qgc3Rvcm0sIG9ubHkgc2hlbHRlcl9zdG9ybSBpcyBwZXJtaXR0ZWRcbiAgICBpZiAodGhpcy5zdGF0ZS53ZWF0aGVyID09PSAnZHVzdF9zdG9ybScgJiYgYWN0aW9uVHlwZSAhPT0gJ3NoZWx0ZXJfc3Rvcm0nKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgY29uc3QgY3VycmVudE5vZGUgPSBnZXROb2RlQnlJZCh0aGlzLnN0YXRlLmN1cnJlbnROb2RlSWQpITtcbiAgICBsZXQgYWN0aW9uTGFiZWwgPSAnJztcbiAgICBsZXQgc3VtbWFyeSA9ICcnO1xuICAgIGxldCBtb3ZlZFRvTm9kZUlkID0gdGhpcy5zdGF0ZS5jdXJyZW50Tm9kZUlkO1xuICAgIGxldCB0cmlnZ2VyUG9wdXBLZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICAgIGxldCBzZnhUb1BsYXk6IHN0cmluZyA9ICdtYXJjaCc7XG5cbiAgICBpZiAoYWN0aW9uVHlwZSA9PT0gJ3NoZWx0ZXJfc3Rvcm0nKSB7XG4gICAgICBjb25zdCBzaGVsdGVyZWRBdFN1cHBseSA9XG4gICAgICAgIGN1cnJlbnROb2RlLmtpbmQgPT09ICdzcHJpbmcnIHx8XG4gICAgICAgIGN1cnJlbnROb2RlLmtpbmQgPT09ICdkZXBvdCcgfHxcbiAgICAgICAgdGhpcy5zdGF0ZS5jYXB0dXJlZFN1cHBseUlkcy5pbmNsdWRlcyhjdXJyZW50Tm9kZS5pZCk7XG4gICAgICBjb25zdCB3YXRlckxvc3MgPSBzaGVsdGVyZWRBdFN1cHBseSA/IC00IDogLTEwO1xuICAgICAgY29uc3QgZW5kTG9zcyA9IHNoZWx0ZXJlZEF0U3VwcGx5ID8gLTMgOiAtODtcbiAgICAgIHRoaXMuc3RhdGUuZGF5ICs9IDI7XG4gICAgICB0aGlzLnN0YXRlLndhdGVyID0gY2xhbXAodGhpcy5zdGF0ZS53YXRlciArIHdhdGVyTG9zcywgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUuZW5kdXJhbmNlID0gY2xhbXAodGhpcy5zdGF0ZS5lbmR1cmFuY2UgKyBlbmRMb3NzLCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBjbGFtcCh0aGlzLnN0YXRlLm1vcmFsZSArIChzaGVsdGVyZWRBdFN1cHBseSA/IDIgOiAtNCksIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLndlYXRoZXIgPSAnY2xlYXInO1xuICAgICAgdGhpcy5zdGF0ZS5zdG9ybUZvcmVjYXN0ID0gZmFsc2U7XG4gICAgICBhY3Rpb25MYWJlbCA9ICdTaGVsdGVyZWQgRnJvbSBEdXN0IFN0b3JtJztcbiAgICAgIHN1bW1hcnkgPSBzaGVsdGVyZWRBdFN1cHBseVxuICAgICAgICA/IGBSb2RlIG91dCB0aGUgZHVzdCBzdG9ybSBzYWZlbHkgdXNpbmcgc3VwcGxpZXMgYXQgJHtjdXJyZW50Tm9kZS5zaG9ydE5hbWV9LmBcbiAgICAgICAgOiBgSHVua2VyZWQgZG93biBpbiBleHBvc2VkIHRlcnJhaW4gYXQgJHtjdXJyZW50Tm9kZS5zaG9ydE5hbWV9IHVudGlsIHZpc2liaWxpdHkgY2xlYXJlZC5gO1xuICAgICAgc2Z4VG9QbGF5ID0gJ2NsaWNrJztcbiAgICB9IGVsc2UgaWYgKGFjdGlvblR5cGUgPT09ICdyZXN0X3Njb3V0Jykge1xuICAgICAgY29uc3QgYXRTdXBwbHkgPSBjdXJyZW50Tm9kZS5raW5kID09PSAnc3ByaW5nJyB8fCBjdXJyZW50Tm9kZS5raW5kID09PSAnZGVwb3QnO1xuICAgICAgdGhpcy5zdGF0ZS5kYXkgKz0gMjtcbiAgICAgIHRoaXMuc3RhdGUud2F0ZXIgPSBjbGFtcCh0aGlzLnN0YXRlLndhdGVyICsgKGF0U3VwcGx5ID8gMTYgOiAtNiksIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLmVuZHVyYW5jZSA9IGNsYW1wKHRoaXMuc3RhdGUuZW5kdXJhbmNlICsgMTgsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IGNsYW1wKHRoaXMuc3RhdGUubW9yYWxlICsgOCwgMCwgMTAwKTtcbiAgICAgIGNvbnN0IG5leHRQaGFzZSA9IHRoaXMuc3RhdGUucGhhc2UgKyAxO1xuICAgICAgdGhpcy5zdGF0ZS5zdG9ybUZvcmVjYXN0ID0gdGhpcy5zdG9ybVBoYXNlcy5oYXMobmV4dFBoYXNlKTtcbiAgICAgIGFjdGlvbkxhYmVsID0gJ1Jlc3QsIFJhdGlvbiAmIFNjb3V0JztcbiAgICAgIHN1bW1hcnkgPSB0aGlzLnN0YXRlLnN0b3JtRm9yZWNhc3RcbiAgICAgICAgPyBgUmVzdG9yZWQgZW5kdXJhbmNlIGF0ICR7Y3VycmVudE5vZGUuc2hvcnROYW1lfS4gU2NvdXRzIHdhcm4gYSBEdXN0IFN0b3JtIGlzIGJyZXdpbmcgbmV4dCBwaGFzZSFgXG4gICAgICAgIDogYFJlc3RvcmVkIGVuZHVyYW5jZSBhbmQgc2NvdXRlZCBhaGVhZCBmcm9tICR7Y3VycmVudE5vZGUuc2hvcnROYW1lfS4gQ2xlYXIgc2tpZXMgZXhwZWN0ZWQuYDtcbiAgICAgIHNmeFRvUGxheSA9ICdhZHZpc29yJztcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgZGVzdElkID0gdGFyZ2V0Tm9kZUlkID8/IHRoaXMuc3RhdGUuc2VsZWN0ZWROb2RlSWQ7XG4gICAgICBpZiAoIWRlc3RJZCkgcmV0dXJuIGZhbHNlO1xuICAgICAgY29uc3QgcHJvaiA9IHRoaXMuZ2V0TW92ZVByb2plY3Rpb25zKGRlc3RJZCkuZmluZCgocCkgPT4gcC5hY3Rpb25UeXBlID09PSBhY3Rpb25UeXBlKTtcbiAgICAgIGlmICghcHJvaikgcmV0dXJuIGZhbHNlO1xuXG4gICAgICBjb25zdCBwcmV2Tm9kZUlkID0gdGhpcy5zdGF0ZS5jdXJyZW50Tm9kZUlkO1xuICAgICAgdGhpcy5zdGF0ZS5kYXkgKz0gcHJvai5kYXlzO1xuICAgICAgdGhpcy5zdGF0ZS53YXRlciA9IGNsYW1wKHRoaXMuc3RhdGUud2F0ZXIgKyBwcm9qLndhdGVyRGVsdGEsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLmVuZHVyYW5jZSA9IGNsYW1wKHRoaXMuc3RhdGUuZW5kdXJhbmNlICsgcHJvai5lbmR1cmFuY2VEZWx0YSwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUubW9yYWxlID0gY2xhbXAodGhpcy5zdGF0ZS5tb3JhbGUgKyBwcm9qLm1vcmFsZURlbHRhLCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5jdXJyZW50Tm9kZUlkID0gcHJvai50YXJnZXROb2RlLmlkO1xuICAgICAgdGhpcy5zdGF0ZS5zZWxlY3RlZE5vZGVJZCA9IG51bGw7XG4gICAgICBtb3ZlZFRvTm9kZUlkID0gcHJvai50YXJnZXROb2RlLmlkO1xuXG4gICAgICBpZiAoIXRoaXMuc3RhdGUudmlzaXRlZE5vZGVJZHMuaW5jbHVkZXMobW92ZWRUb05vZGVJZCkpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS52aXNpdGVkTm9kZUlkcy5wdXNoKG1vdmVkVG9Ob2RlSWQpO1xuICAgICAgfVxuXG4gICAgICBpZiAocHJvai5kZW5pZXNSaXZhbCkge1xuICAgICAgICB0aGlzLnN0YXRlLmNhcHR1cmVkU3VwcGx5SWRzLnB1c2gobW92ZWRUb05vZGVJZCk7XG4gICAgICAgIHRoaXMuc3RhdGUucml2YWxXYXRlckRlbmllZCArPSBwcm9qLnRhcmdldE5vZGUucml2YWxEZW5pYWw7XG4gICAgICAgIHRoaXMuc3RhdGUucml2YWxFbmR1cmFuY2UgPSBjbGFtcChcbiAgICAgICAgICB0aGlzLnN0YXRlLnJpdmFsRW5kdXJhbmNlIC0gcHJvai50YXJnZXROb2RlLnJpdmFsRGVuaWFsLFxuICAgICAgICAgIDIwLFxuICAgICAgICAgIDEwMFxuICAgICAgICApO1xuICAgICAgICBzZnhUb1BsYXkgPSAnY2FwdHVyZSc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzZnhUb1BsYXkgPSAnbWFyY2gnO1xuICAgICAgfVxuXG4gICAgICBpZiAoYWN0aW9uVHlwZSA9PT0gJ2ZvcmNlZF9tYXJjaCcpIHtcbiAgICAgICAgYWN0aW9uTGFiZWwgPSBgRm9yY2VkIE1hcmNoIFx1MjE5MiAke3Byb2oudGFyZ2V0Tm9kZS5zaG9ydE5hbWV9YDtcbiAgICAgICAgc3VtbWFyeSA9IHByb2ouc2xvd2Rvd25BcHBsaWVkXG4gICAgICAgICAgPyBgRXhoYXVzdGlvbiBzbG93ZWQgdGhlIGZvcmNlZCBtYXJjaCB0byAke3Byb2oudGFyZ2V0Tm9kZS5zaG9ydE5hbWV9ICgrJHtwcm9qLmRheXN9ZCkuYFxuICAgICAgICAgIDogYFB1c2hlZCBoYXJkIG9uIGEgZGlyZWN0IGZvcmNlZCBtYXJjaCB0byAke3Byb2oudGFyZ2V0Tm9kZS5zaG9ydE5hbWV9ICgke3Byb2ouZGF5c31kKS5gO1xuICAgICAgICB0cmlnZ2VyUG9wdXBLZXkgPSAnZmlyc3RfZm9yY2VkX21hcmNoJztcbiAgICAgIH0gZWxzZSBpZiAoYWN0aW9uVHlwZSA9PT0gJ2ZsYW5rX2NhcHR1cmUnKSB7XG4gICAgICAgIGFjdGlvbkxhYmVsID0gYEZsYW5rIENhcHR1cmUgXHUyMTkyICR7cHJvai50YXJnZXROb2RlLnNob3J0TmFtZX1gO1xuICAgICAgICBzdW1tYXJ5ID0gYFNlY3VyZWQgJHtwcm9qLnRhcmdldE5vZGUubmFtZX0sIHJlZmlsbGluZyB3YXRlciBhbmQgZGVueWluZyB3ZWxscyB0byBCYXllemlkXHUyMDE5cyBjb2x1bW4uYDtcbiAgICAgICAgdHJpZ2dlclBvcHVwS2V5ID0gJ2ZpcnN0X2ZsYW5rX2NhcHR1cmUnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aW9uTGFiZWwgPSBgUGFjZWQgTWFyY2ggXHUyMTkyICR7cHJvai50YXJnZXROb2RlLnNob3J0TmFtZX1gO1xuICAgICAgICBzdW1tYXJ5ID0gYE1hcmNoZWQgc3RlYWRpbHkgdG8gJHtwcm9qLnRhcmdldE5vZGUubmFtZX0gb3ZlciAke3Byb2ouZGF5c30gZGF5cy5gO1xuICAgICAgfVxuXG4gICAgICB0aGlzLmVtaXQoJ2FybXlNb3ZlZCcsIHsgZnJvbTogcHJldk5vZGVJZCwgdG86IG1vdmVkVG9Ob2RlSWQsIGFjdGlvblR5cGUgfSk7XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSBwaGFzZSAmIHdlZWtcbiAgICB0aGlzLnN0YXRlLnBoYXNlICs9IDE7XG4gICAgdGhpcy5zdGF0ZS53ZWVrID0gTWF0aC5taW4oNiwgTWF0aC5mbG9vcigodGhpcy5zdGF0ZS5kYXkgLSAxKSAvIDcpICsgMSk7XG5cbiAgICAvLyBBZHZhbmNlIHJpdmFsIGNvbHVtbiB0b3dhcmQgQW5rYXJhXG4gICAgY29uc3QgcHJvZ3Jlc3NSYXRpbyA9IE1hdGgubWluKDEsIHRoaXMuc3RhdGUuZGF5IC8gdGhpcy5zdGF0ZS5tYXhEYXlzKTtcbiAgICB0aGlzLnN0YXRlLnJpdmFsTm9kZUluZGV4ID0gTWF0aC5taW4oXG4gICAgICBSSVZBTF9XQVlQT0lOVFMubGVuZ3RoIC0gMSxcbiAgICAgIE1hdGguZmxvb3IocHJvZ3Jlc3NSYXRpbyAqIFJJVkFMX1dBWVBPSU5UUy5sZW5ndGgpXG4gICAgKTtcbiAgICBpZiAoYWN0aW9uVHlwZSA9PT0gJ2ZvcmNlZF9tYXJjaCcgfHwgYWN0aW9uVHlwZSA9PT0gJ3N0YW5kYXJkX21hcmNoJykge1xuICAgICAgdGhpcy5zdGF0ZS5yaXZhbEVuZHVyYW5jZSA9IGNsYW1wKHRoaXMuc3RhdGUucml2YWxFbmR1cmFuY2UgLSA0LCAyMCwgMTAwKTtcbiAgICB9XG5cbiAgICAvLyBFdmFsdWF0ZSBXaW4gLyBMb3NzIGZpcnN0XG4gICAgY29uc3QgZW5kZWQgPSB0aGlzLmV2YWx1YXRlT3V0Y29tZSgpO1xuXG4gICAgLy8gQ2hlY2sgd2VhdGhlciBmb3IgbmV4dCBwaGFzZSBpZiBzdGlsbCBwbGF5aW5nXG4gICAgaWYgKCFlbmRlZCAmJiBhY3Rpb25UeXBlICE9PSAnc2hlbHRlcl9zdG9ybScpIHtcbiAgICAgIGlmICh0aGlzLnN0b3JtUGhhc2VzLmhhcyh0aGlzLnN0YXRlLnBoYXNlKSkge1xuICAgICAgICB0aGlzLnN0YXRlLndlYXRoZXIgPSAnZHVzdF9zdG9ybSc7XG4gICAgICAgIHRoaXMuc3RhdGUuc3Rvcm1Gb3JlY2FzdCA9IGZhbHNlO1xuICAgICAgICBzZnhUb1BsYXkgPSAnZHVzdF9zdG9ybSc7XG4gICAgICAgIGlmICghdGhpcy5zdGF0ZS5zZWVuUG9wdXBzLmluY2x1ZGVzKCdmaXJzdF9kdXN0X3N0b3JtJykpIHtcbiAgICAgICAgICB0cmlnZ2VyUG9wdXBLZXkgPSAnZmlyc3RfZHVzdF9zdG9ybSc7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3RhdGUud2VhdGhlciA9ICdjbGVhcic7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgTG93IFdhdGVyIHdhcm5pbmcgcG9wLXVwXG4gICAgaWYgKCFlbmRlZCAmJiB0aGlzLnN0YXRlLndhdGVyIDw9IDMwICYmICF0aGlzLnN0YXRlLnNlZW5Qb3B1cHMuaW5jbHVkZXMoJ2ZpcnN0X2xvd193YXRlcicpKSB7XG4gICAgICB0cmlnZ2VyUG9wdXBLZXkgPSAnZmlyc3RfbG93X3dhdGVyJztcbiAgICAgIGlmIChzZnhUb1BsYXkgPT09ICdtYXJjaCcpIHNmeFRvUGxheSA9ICd3YXJuaW5nJztcbiAgICB9XG5cbiAgICAvLyBSZWNvcmQgdGltZWxpbmUgZW50cnlcbiAgICBjb25zdCBub3dOb2RlID0gZ2V0Tm9kZUJ5SWQodGhpcy5zdGF0ZS5jdXJyZW50Tm9kZUlkKSE7XG4gICAgdGhpcy5zdGF0ZS5oaXN0b3J5LnB1c2goe1xuICAgICAgcGhhc2U6IHRoaXMuc3RhdGUucGhhc2UsXG4gICAgICBkYXk6IHRoaXMuc3RhdGUuZGF5LFxuICAgICAgd2VlazogdGhpcy5zdGF0ZS53ZWVrLFxuICAgICAgbm9kZUlkOiBub3dOb2RlLmlkLFxuICAgICAgbm9kZU5hbWU6IG5vd05vZGUubmFtZSxcbiAgICAgIGFjdGlvbkxhYmVsLFxuICAgICAgc3VtbWFyeSxcbiAgICAgIHdlYXRoZXI6IHRoaXMuc3RhdGUud2VhdGhlcixcbiAgICAgIHdhdGVyOiB0aGlzLnN0YXRlLndhdGVyLFxuICAgICAgZW5kdXJhbmNlOiB0aGlzLnN0YXRlLmVuZHVyYW5jZSxcbiAgICAgIG1vcmFsZTogdGhpcy5zdGF0ZS5tb3JhbGUsXG4gICAgfSk7XG5cbiAgICAvLyBUcmlnZ2VyIGNvbnRleHR1YWwgcG9wdXAgaWYgdW5zZWVuXG4gICAgaWYgKCFlbmRlZCAmJiB0cmlnZ2VyUG9wdXBLZXkgJiYgIXRoaXMuc3RhdGUuc2VlblBvcHVwcy5pbmNsdWRlcyh0cmlnZ2VyUG9wdXBLZXkpKSB7XG4gICAgICBjb25zdCBwb3B1cCA9IENPTlRFWFRfUE9QVVBTW3RyaWdnZXJQb3B1cEtleV07XG4gICAgICBpZiAocG9wdXApIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5zZWVuUG9wdXBzLnB1c2godHJpZ2dlclBvcHVwS2V5KTtcbiAgICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVQb3B1cCA9IHBvcHVwO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBsaXZlIHNjb3JlXG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9IHRoaXMuY29tcHV0ZVNjb3JlKCk7XG5cbiAgICBpZiAoZW5kZWQpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgdGhpcy5zdGF0ZS5vdXRjb21lID09PSAndmljdG9yeScgPyAndmljdG9yeScgOiAnZGVmZWF0Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4Jywgc2Z4VG9QbGF5KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlU2NvcmUoKTogbnVtYmVyIHtcbiAgICBjb25zdCBiYXNlID1cbiAgICAgIHRoaXMuc3RhdGUud2F0ZXIgKiA0ICtcbiAgICAgIHRoaXMuc3RhdGUuZW5kdXJhbmNlICogNSArXG4gICAgICB0aGlzLnN0YXRlLm1vcmFsZSAqIDMgK1xuICAgICAgdGhpcy5zdGF0ZS5jYXB0dXJlZFN1cHBseUlkcy5sZW5ndGggKiAyNTAgK1xuICAgICAgdGhpcy5zdGF0ZS5yaXZhbFdhdGVyRGVuaWVkICogMTI7XG4gICAgY29uc3QgdGltZUJvbnVzID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5tYXhEYXlzIC0gdGhpcy5zdGF0ZS5kYXkpICogMjA7XG4gICAgcmV0dXJuIHRoaXMuc3RhdGUub3V0Y29tZSA9PT0gJ3ZpY3RvcnknID8gYmFzZSArIHRpbWVCb251cyArIDUwMCA6IGJhc2U7XG4gIH1cblxuICBwcml2YXRlIGV2YWx1YXRlT3V0Y29tZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS53YXRlciA8PSAwKSB7XG4gICAgICB0aGlzLnN0YXRlLm91dGNvbWUgPSAnZGVmZWF0X3dhdGVyJztcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUuZ3JhZGUgPSAnRCc7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuZW5kdXJhbmNlIDw9IDApIHtcbiAgICAgIHRoaXMuc3RhdGUub3V0Y29tZSA9ICdkZWZlYXRfZW5kdXJhbmNlJztcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUuZ3JhZGUgPSAnRCc7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuY3VycmVudE5vZGVJZCA9PT0gJ2Fua2FyYScpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmRheSA8PSB0aGlzLnN0YXRlLm1heERheXMpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5vdXRjb21lID0gJ3ZpY3RvcnknO1xuICAgICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgIGNvbnN0IHNjb3JlID0gdGhpcy5jb21wdXRlU2NvcmUoKTtcbiAgICAgICAgaWYgKHRoaXMuc3RhdGUuY2FwdHVyZWRTdXBwbHlJZHMubGVuZ3RoID49IDIgJiYgdGhpcy5zdGF0ZS53YXRlciA+PSA0MCAmJiB0aGlzLnN0YXRlLmVuZHVyYW5jZSA+PSA0MCkge1xuICAgICAgICAgIHRoaXMuc3RhdGUuZ3JhZGUgPSAnUyc7XG4gICAgICAgIH0gZWxzZSBpZiAoc2NvcmUgPj0gMTYwMCkge1xuICAgICAgICAgIHRoaXMuc3RhdGUuZ3JhZGUgPSAnQSc7XG4gICAgICAgIH0gZWxzZSBpZiAoc2NvcmUgPj0gMTIwMCkge1xuICAgICAgICAgIHRoaXMuc3RhdGUuZ3JhZGUgPSAnQic7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5ncmFkZSA9ICdDJztcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3RhdGUub3V0Y29tZSA9ICdkZWZlYXRfdGltZSc7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdGhpcy5zdGF0ZS5ncmFkZSA9ICdDJztcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLmRheSA+IHRoaXMuc3RhdGUubWF4RGF5cykge1xuICAgICAgdGhpcy5zdGF0ZS5vdXRjb21lID0gJ2RlZmVhdF90aW1lJztcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUuZ3JhZGUgPSAnRCc7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIGdldEFjdGl2ZVBvcHVwKCk6IEFkdmlzb3JQb3B1cCB8IG51bGwge1xuICAgIHJldHVybiB0aGlzLnN0YXRlLmFjdGl2ZVBvcHVwO1xuICB9XG5cbiAgcHVibGljIGdldEFsbE5vZGVzKCkge1xuICAgIHJldHVybiBNQVBfTk9ERVM7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBNQVBfRURHRVMsIE1BUF9OT0RFUywgUklWQUxfV0FZUE9JTlRTLCBnZXROb2RlQnlJZCB9IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB0eXBlIHsgU2ltdWxhdGlvbiB9IGZyb20gJy4uL2VuZ2luZS9TaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgQ2FtcGFpZ25TdGF0ZSwgTWFwTm9kZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIE5vZGVWaXN1YWwge1xuICBub2RlOiBNYXBOb2RlO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGhhbG86IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBsYWJlbEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBsYWJlbFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgRHVzdE1vdGUge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGJhc2VBbHBoYTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFNpbXVsYXRpb247XG4gIHByaXZhdGUgbWFwQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcm91dGVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjb21wYXJlTGFiZWxzR3JvdXAhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIG5vZGVWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIE5vZGVWaXN1YWw+KCk7XG4gIHByaXZhdGUgcGxheWVyVG9rZW4hOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcml2YWxUb2tlbiE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByaXZhbExhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgZHVzdE92ZXJsYXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGR1c3RNb3RlczogRHVzdE1vdGVbXSA9IFtdO1xuXG4gIHByaXZhdGUgbWFwT2Zmc2V0WCA9IDA7XG4gIHByaXZhdGUgbWFwT2Zmc2V0WSA9IDA7XG4gIHByaXZhdGUgbWFwRHJhd1cgPSAxMjgwO1xuICBwcml2YXRlIG1hcERyYXdIID0gNzIwO1xuICBwcml2YXRlIHB1bHNlVGltZSA9IDA7XG4gIHByaXZhdGUgaXNQb3J0cmFpdCA9IGZhbHNlO1xuICBwcml2YXRlIHBhbk9mZnNldFggPSAwO1xuICBwcml2YXRlIGlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRQYW4gPSAwO1xuXG4gIHByaXZhdGUgYm91bmRSZXNpemU/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG4gIHByaXZhdGUgYm91bmRTdGF0ZUNoYW5nZWQ/OiAoc3RhdGU6IENhbXBhaWduU3RhdGUpID0+IHZvaWQ7XG4gIHByaXZhdGUgYm91bmRBcm15TW92ZWQ/OiAoZXZ0OiB7IGZyb206IHN0cmluZzsgdG86IHN0cmluZyB9KSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHNldFNpbXVsYXRpb24oc2ltOiBTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2FuYXRvbGlhX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvYW5hdG9saWFfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYW5rYXJhX2NpdGFkZWwnLCAnYXNzZXRzL3Nwcml0ZXMvYW5rYXJhX2NpdGFkZWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzcHJpbmdfb2FzaXMnLCAnYXNzZXRzL3Nwcml0ZXMvc3ByaW5nX29hc2lzLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3VwcGx5X2RlcG90JywgJ2Fzc2V0cy9zcHJpdGVzL3N1cHBseV9kZXBvdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhbXBfb3V0cG9zdCcsICdhc3NldHMvc3ByaXRlcy9jYW1wX291dHBvc3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwbGF5ZXJfYXJteScsICdhc3NldHMvc3ByaXRlcy9wbGF5ZXJfYXJteS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3JpdmFsX2FybXknLCAnYXNzZXRzL3Nwcml0ZXMvcml2YWxfYXJteS5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5ub2RlVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuZHVzdE1vdGVzID0gW107XG4gICAgdGhpcy5wdWxzZVRpbWUgPSAwO1xuICAgIHRoaXMucGFuT2Zmc2V0WCA9IDA7XG5cbiAgICAvLyAxLiBCYWNrZ3JvdW5kIE1hcFxuICAgIHRoaXMubWFwQmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYW5hdG9saWFfbWFwJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gUm91dGUgR3JhcGhpY3MgTGF5ZXJcbiAgICB0aGlzLnJvdXRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuICAgIHRoaXMuY29tcGFyZUxhYmVsc0dyb3VwID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDE1KTtcblxuICAgIC8vIDMuIExvY2F0aW9uIE5vZGVzXG4gICAgZm9yIChjb25zdCBub2RlIG9mIE1BUF9OT0RFUykge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEwKTtcblxuICAgICAgY29uc3QgaGFsbyA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoMCwgNCwgMzgsIG5vZGUua2luZCA9PT0gJ3NwcmluZycgfHwgbm9kZS5raW5kID09PSAnZGVwb3QnID8gMHgyZmI3YjIgOiAweGU1YTgzYiwgMC4yNSlcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIuNSwgbm9kZS5raW5kID09PSAnb2JqZWN0aXZlJyA/IDB4ZmZkMTY2IDogMHhmZmZmZmYsIDAuNyk7XG5cbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIG5vZGUuc3ByaXRlS2V5KS5zZXRPcmlnaW4oMC41LCAwLjU2KTtcblxuICAgICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMzQsIG5vZGUuc2hvcnROYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjZlMCcsXG4gICAgICAgICAgc3Ryb2tlOiAnIzI0MTUwOScsXG4gICAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29uc3QgbGFiZWxCZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoMCwgMzQsIGxhYmVsVGV4dC53aWR0aCArIDE0LCAyMSwgMHgyNTE3MGQsIDAuODQpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLCAweGI2ODY0MiwgMC44NSk7XG5cbiAgICAgIGNvbnN0IGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIC0zNCwgdGhpcy5nZXROb2RlQmFkZ2Uobm9kZSksIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IG5vZGUua2luZCA9PT0gJ3NwcmluZycgfHwgbm9kZS5raW5kID09PSAnZGVwb3QnID8gJyM4YmY0ZWUnIDogJyNmZmQ5OGEnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjgsIDE4LCAxMSwgMC44NiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbaGFsbywgc3ByaXRlLCBsYWJlbEJnLCBsYWJlbFRleHQsIGJhZGdlVGV4dF0pO1xuXG4gICAgICBjb25zdCBoaXRab25lID0gbmV3IFBoYXNlci5HZW9tLkNpcmNsZSgwLCAwLCA0Nik7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoaGl0Wm9uZSwgUGhhc2VyLkdlb20uQ2lyY2xlLkNvbnRhaW5zKTtcbiAgICAgIGlmIChjb250YWluZXIuaW5wdXQpIHtcbiAgICAgICAgY29udGFpbmVyLmlucHV0LmN1cnNvciA9ICdwb2ludGVyJztcbiAgICAgIH1cbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5zaW0uc3RhdGUuYWN0aXZlUG9wdXApIHtcbiAgICAgICAgICB0aGlzLnNpbS5zZWxlY3ROb2RlKG5vZGUuaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5ub2RlVmlzdWFscy5zZXQobm9kZS5pZCwge1xuICAgICAgICBub2RlLFxuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIGhhbG8sXG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgbGFiZWxCZyxcbiAgICAgICAgbGFiZWxUZXh0LFxuICAgICAgICBiYWRnZVRleHQsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyA0LiBBcm15IFRva2Vuc1xuICAgIHRoaXMucml2YWxUb2tlbiA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdyaXZhbF9hcm15Jykuc2V0T3JpZ2luKDAuNSwgMC43OCkuc2V0RGVwdGgoMjApO1xuICAgIHRoaXMucml2YWxMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnQmF5ZXppZCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDZjYycsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTE1LCAyOSwgMTgsIDAuODgpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDApXG4gICAgICAuc2V0RGVwdGgoMjEpO1xuXG4gICAgdGhpcy5wbGF5ZXJUb2tlbiA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdwbGF5ZXJfYXJteScpLnNldE9yaWdpbigwLjUsIDAuNzgpLnNldERlcHRoKDI1KTtcblxuICAgIC8vIDUuIEF0bW9zcGhlcmljIER1c3QgT3ZlcmxheSAmIFNhbmQgTW90ZXNcbiAgICB0aGlzLmR1c3RPdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgdGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQsIDB4Yzc4OTQ2LCAwKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldERlcHRoKDMwKTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDI7IGkrKykge1xuICAgICAgY29uc3QgciA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxLjUsIDQuMik7XG4gICAgICBjb25zdCBtb3RlID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZShcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIHRoaXMuc2NhbGUud2lkdGgpLFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMCwgdGhpcy5zY2FsZS5oZWlnaHQpLFxuICAgICAgICAgIHIsXG4gICAgICAgICAgaSAlIDMgPT09IDAgPyAweGY1ZDZhMyA6IDB4ZGJhMzYyLFxuICAgICAgICAgIDAuMzVcbiAgICAgICAgKVxuICAgICAgICAuc2V0RGVwdGgoMzEpO1xuICAgICAgdGhpcy5kdXN0TW90ZXMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogbW90ZSxcbiAgICAgICAgdng6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigyNCwgNjUpLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC04LCAxMiksXG4gICAgICAgIGJhc2VBbHBoYTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMTUsIDAuMzUpLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gNi4gRHJhZy10by1wYW4gb24gbmFycm93IHBvcnRyYWl0IHNjcmVlbnNcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmlzUG9ydHJhaXQpIHJldHVybjtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XG4gICAgICB0aGlzLmRyYWdTdGFydFggPSBwb2ludGVyLng7XG4gICAgICB0aGlzLmRyYWdTdGFydFBhbiA9IHRoaXMucGFuT2Zmc2V0WDtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmlzRHJhZ2dpbmcgfHwgIXRoaXMuaXNQb3J0cmFpdCkgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICBjb25zdCBtYXhQYW4gPSBNYXRoLm1heCgwLCAodGhpcy5tYXBEcmF3VyAtIHRoaXMuc2NhbGUud2lkdGgpICogMC41KTtcbiAgICAgIHRoaXMucGFuT2Zmc2V0WCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuZHJhZ1N0YXJ0UGFuICsgZHgsIC1tYXhQYW4sIG1heFBhbik7XG4gICAgICB0aGlzLmFwcGx5UG9zaXRpb25zKGZhbHNlKTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIC8vIDcuIFdpcmUgcmVzaXplIGFuZCBzaW11bGF0aW9uIGxpc3RlbmVycyAoY2xlYW5lZCB1cCBvbiBzaHV0ZG93bilcbiAgICB0aGlzLmJvdW5kUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dE1hcChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemUpO1xuXG4gICAgdGhpcy5ib3VuZFN0YXRlQ2hhbmdlZCA9ICgpID0+IHtcbiAgICAgIHRoaXMuY2VudGVyUGFuT25QbGF5ZXIoKTtcbiAgICAgIHRoaXMucmVmcmVzaFZpc3VhbHMoKTtcbiAgICB9O1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmJvdW5kU3RhdGVDaGFuZ2VkKTtcblxuICAgIHRoaXMuYm91bmRBcm15TW92ZWQgPSAoZXZ0OiB7IGZyb206IHN0cmluZzsgdG86IHN0cmluZyB9KSA9PiB7XG4gICAgICB0aGlzLmFuaW1hdGVBcm15TW92ZShldnQuZnJvbSwgZXZ0LnRvKTtcbiAgICB9O1xuICAgIHRoaXMuc2ltLm9uKCdhcm15TW92ZWQnLCB0aGlzLmJvdW5kQXJteU1vdmVkKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoUGhhc2VyLlNjZW5lcy5FdmVudHMuU0hVVERPV04sICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmJvdW5kUmVzaXplKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5ib3VuZFJlc2l6ZSk7XG4gICAgICBpZiAodGhpcy5ib3VuZFN0YXRlQ2hhbmdlZCkgdGhpcy5zaW0ub2ZmKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmJvdW5kU3RhdGVDaGFuZ2VkKTtcbiAgICAgIGlmICh0aGlzLmJvdW5kQXJteU1vdmVkKSB0aGlzLnNpbS5vZmYoJ2FybXlNb3ZlZCcsIHRoaXMuYm91bmRBcm15TW92ZWQpO1xuICAgIH0pO1xuXG4gICAgLy8gSW5pdGlhbCBsYXlvdXRcbiAgICB0aGlzLmxheW91dE1hcCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5yZWZyZXNoVmlzdWFscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXROb2RlQmFkZ2Uobm9kZTogTWFwTm9kZSk6IHN0cmluZyB7XG4gICAgaWYgKG5vZGUua2luZCA9PT0gJ29iamVjdGl2ZScpIHJldHVybiAnT0JKRUNUSVZFJztcbiAgICBpZiAobm9kZS5raW5kID09PSAnc3ByaW5nJykgcmV0dXJuICcrV0FURVIgU1BSSU5HJztcbiAgICBpZiAobm9kZS5raW5kID09PSAnZGVwb3QnKSByZXR1cm4gJytTVVBQTFkgQkFTRSc7XG4gICAgaWYgKG5vZGUua2luZCA9PT0gJ2ZvcmQnKSByZXR1cm4gJ1JJVkVSIEZPUkQnO1xuICAgIGlmIChub2RlLmtpbmQgPT09ICdzdGFydCcpIHJldHVybiAnU1RBUlQnO1xuICAgIHJldHVybiAnQVJJRCBTVEVQUEUnO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRNYXAodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuaXNQb3J0cmFpdCA9IHZpZXdXIDwgdmlld0ggKiAxLjE7XG4gICAgY29uc3QgbWFwQXNwZWN0ID0gMjA0OCAvIDEwMjQ7IC8vIDI6MVxuXG4gICAgaWYgKHRoaXMuaXNQb3J0cmFpdCkge1xuICAgICAgLy8gRmlsbCBoZWlnaHQgc21vb3RobHkgc28gcG9ydHJhaXQgcGhvbmVzIHNlZSBsdXNoIGNhcnRvZ3JhcGh5IHdpdGggc21vb3RoIGhvcml6b250YWwgcGFuXG4gICAgICB0aGlzLm1hcERyYXdIID0gdmlld0g7XG4gICAgICB0aGlzLm1hcERyYXdXID0gTWF0aC5tYXgodmlld1cgKiAxLjY1LCB2aWV3SCAqIG1hcEFzcGVjdCAqIDAuNjgpO1xuICAgICAgdGhpcy5tYXBPZmZzZXRZID0gMDtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gQ292ZXIgdmlld3BvcnQgb24gbGFuZHNjYXBlL2Rlc2t0b3BcbiAgICAgIGNvbnN0IHNjYWxlQ292ZXIgPSBNYXRoLm1heCh2aWV3VyAvIDIwNDgsIHZpZXdIIC8gMTAyNCk7XG4gICAgICB0aGlzLm1hcERyYXdXID0gMjA0OCAqIHNjYWxlQ292ZXI7XG4gICAgICB0aGlzLm1hcERyYXdIID0gMTAyNCAqIHNjYWxlQ292ZXI7XG4gICAgICB0aGlzLm1hcE9mZnNldFkgPSAodmlld0ggLSB0aGlzLm1hcERyYXdIKSAqIDAuNTtcbiAgICAgIHRoaXMucGFuT2Zmc2V0WCA9IDA7XG4gICAgfVxuXG4gICAgdGhpcy5kdXN0T3ZlcmxheS5zZXRTaXplKHZpZXdXLCB2aWV3SCk7XG4gICAgdGhpcy5jZW50ZXJQYW5PblBsYXllcigpO1xuICAgIHRoaXMuYXBwbHlQb3NpdGlvbnMoZmFsc2UpO1xuICAgIHRoaXMuZHJhd1JvdXRlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjZW50ZXJQYW5PblBsYXllcigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaXNQb3J0cmFpdCkgcmV0dXJuO1xuICAgIGNvbnN0IHZpZXdXID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBjdXJOb2RlID0gZ2V0Tm9kZUJ5SWQodGhpcy5zaW0uc3RhdGUuY3VycmVudE5vZGVJZCk7XG4gICAgaWYgKCFjdXJOb2RlKSByZXR1cm47XG4gICAgY29uc3QgdGFyZ2V0U2NyZWVuWCA9IHZpZXdXICogMC41NTtcbiAgICBjb25zdCBub2RlTG9jYWxYID0gY3VyTm9kZS5ueCAqIHRoaXMubWFwRHJhd1c7XG4gICAgY29uc3QgZGVzaXJlZE9mZnNldCA9IHRhcmdldFNjcmVlblggLSBub2RlTG9jYWxYO1xuICAgIGNvbnN0IGJhc2VPZmZzZXQgPSAodmlld1cgLSB0aGlzLm1hcERyYXdXKSAqIDAuNTtcbiAgICBjb25zdCBtYXhQYW4gPSBNYXRoLm1heCgwLCAodGhpcy5tYXBEcmF3VyAtIHZpZXdXKSAqIDAuNSk7XG4gICAgdGhpcy5wYW5PZmZzZXRYID0gUGhhc2VyLk1hdGguQ2xhbXAoZGVzaXJlZE9mZnNldCAtIGJhc2VPZmZzZXQsIC1tYXhQYW4sIG1heFBhbik7XG4gIH1cblxuICBwcml2YXRlIG5vZGVUb1NjcmVlbihueDogbnVtYmVyLCBueTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICBjb25zdCB2aWV3VyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3Qgdmlld0ggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICB0aGlzLm1hcE9mZnNldFggPSAodmlld1cgLSB0aGlzLm1hcERyYXdXKSAqIDAuNSArIHRoaXMucGFuT2Zmc2V0WDtcblxuICAgIC8vIEtlZXAgbm9kZXMgY2xlYW5seSBpbnNpZGUgdGhlIHNhZmUgcGxheSBiYW5kIGJldHdlZW4gdG9wIEhVRCBhbmQgYm90dG9tIGRvY2tcbiAgICBjb25zdCBzYWZlVG9wID0gdGhpcy5pc1BvcnRyYWl0ID8gMTM4IDogMTAwO1xuICAgIGNvbnN0IHNhZmVCb3R0b20gPSB0aGlzLmlzUG9ydHJhaXQgPyAxNDggOiAxMjQ7XG4gICAgY29uc3QgdXNhYmxlSCA9IE1hdGgubWF4KDE5MCwgdmlld0ggLSBzYWZlVG9wIC0gc2FmZUJvdHRvbSk7XG4gICAgY29uc3Qgbm9ybVkgPSBQaGFzZXIuTWF0aC5DbGFtcCgobnkgLSAwLjI0KSAvIDAuNTIsIDAsIDEpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwT2Zmc2V0WCArIG54ICogdGhpcy5tYXBEcmF3VyxcbiAgICAgIHk6IHNhZmVUb3AgKyBub3JtWSAqIHVzYWJsZUgsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlQb3NpdGlvbnMoc2tpcFBsYXllclR3ZWVuID0gZmFsc2UpOiB2b2lkIHtcbiAgICBjb25zdCB2aWV3VyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgdGhpcy5tYXBPZmZzZXRYID0gKHZpZXdXIC0gdGhpcy5tYXBEcmF3VykgKiAwLjUgKyB0aGlzLnBhbk9mZnNldFg7XG4gICAgdGhpcy5tYXBCZy5zZXRQb3NpdGlvbih0aGlzLm1hcE9mZnNldFgsIHRoaXMubWFwT2Zmc2V0WSk7XG4gICAgdGhpcy5tYXBCZy5zZXREaXNwbGF5U2l6ZSh0aGlzLm1hcERyYXdXLCB0aGlzLm1hcERyYXdIKTtcblxuICAgIGNvbnN0IHNwcml0ZVNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4odGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpIC8gMjYwMCwgMC4yMiwgMC4zNCk7XG5cbiAgICBmb3IgKGNvbnN0IHZpcyBvZiB0aGlzLm5vZGVWaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLm5vZGVUb1NjcmVlbih2aXMubm9kZS5ueCwgdmlzLm5vZGUubnkpO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgICAgY29uc3QgYm9vc3QgPSB2aXMubm9kZS5raW5kID09PSAnb2JqZWN0aXZlJyA/IDEuMTggOiAxLjA7XG4gICAgICB2aXMuc3ByaXRlLnNldFNjYWxlKHNwcml0ZVNjYWxlICogYm9vc3QpO1xuICAgIH1cblxuICAgIGNvbnN0IGN1ck5vZGUgPSBnZXROb2RlQnlJZCh0aGlzLnNpbS5zdGF0ZS5jdXJyZW50Tm9kZUlkKTtcbiAgICBpZiAoY3VyTm9kZSAmJiAhc2tpcFBsYXllclR3ZWVuKSB7XG4gICAgICBjb25zdCBwUG9zID0gdGhpcy5ub2RlVG9TY3JlZW4oY3VyTm9kZS5ueCwgY3VyTm9kZS5ueSk7XG4gICAgICB0aGlzLnBsYXllclRva2VuLnNldFBvc2l0aW9uKHBQb3MueCAtIDMwLCBwUG9zLnkgKyA2KTtcbiAgICAgIHRoaXMucGxheWVyVG9rZW4uc2V0U2NhbGUoc3ByaXRlU2NhbGUgKiAxLjE2KTtcbiAgICB9XG5cbiAgICBjb25zdCByV3AgPSBSSVZBTF9XQVlQT0lOVFNbdGhpcy5zaW0uc3RhdGUucml2YWxOb2RlSW5kZXhdID8/IFJJVkFMX1dBWVBPSU5UU1swXTtcbiAgICBjb25zdCByUG9zID0gdGhpcy5ub2RlVG9TY3JlZW4ocldwLm54LCByV3AubnkpO1xuICAgIHRoaXMucml2YWxUb2tlbi5zZXRQb3NpdGlvbihyUG9zLngsIHJQb3MueSk7XG4gICAgdGhpcy5yaXZhbFRva2VuLnNldFNjYWxlKHNwcml0ZVNjYWxlICogMS4wOCk7XG4gICAgdGhpcy5yaXZhbExhYmVsLnNldFBvc2l0aW9uKHJQb3MueCwgclBvcy55ICsgOCk7XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVBcm15TW92ZShmcm9tSWQ6IHN0cmluZywgdG9JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgZnJvbU5vZGUgPSBnZXROb2RlQnlJZChmcm9tSWQpO1xuICAgIGNvbnN0IHRvTm9kZSA9IGdldE5vZGVCeUlkKHRvSWQpO1xuICAgIGlmICghZnJvbU5vZGUgfHwgIXRvTm9kZSkgcmV0dXJuO1xuXG4gICAgdGhpcy5jZW50ZXJQYW5PblBsYXllcigpO1xuICAgIGNvbnN0IHN0YXJ0ID0gdGhpcy5ub2RlVG9TY3JlZW4oZnJvbU5vZGUubngsIGZyb21Ob2RlLm55KTtcbiAgICBjb25zdCBlbmQgPSB0aGlzLm5vZGVUb1NjcmVlbih0b05vZGUubngsIHRvTm9kZS5ueSk7XG4gICAgdGhpcy5wbGF5ZXJUb2tlbi5zZXRQb3NpdGlvbihzdGFydC54IC0gMzAsIHN0YXJ0LnkgKyA2KTtcblxuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLnBsYXllclRva2VuKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy5wbGF5ZXJUb2tlbixcbiAgICAgIHg6IGVuZC54IC0gMzAsXG4gICAgICB5OiBlbmQueSArIDYsXG4gICAgICBkdXJhdGlvbjogNTIwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbk91dCcsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hWaXN1YWxzKCk6IHZvaWQge1xuICAgIHRoaXMuYXBwbHlQb3NpdGlvbnMoZmFsc2UpO1xuICAgIHRoaXMuZHJhd1JvdXRlcygpO1xuXG4gICAgY29uc3QgcmVhY2hhYmxlSWRzID0gbmV3IFNldCh0aGlzLnNpbS5nZXRSZWFjaGFibGVFZGdlcygpLm1hcCgoZSkgPT4gZS50bykpO1xuICAgIGNvbnN0IGlzU3Rvcm0gPSB0aGlzLnNpbS5zdGF0ZS53ZWF0aGVyID09PSAnZHVzdF9zdG9ybSc7XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgdmlzXSBvZiB0aGlzLm5vZGVWaXN1YWxzLmVudHJpZXMoKSkge1xuICAgICAgY29uc3QgaXNDdXJyZW50ID0gaWQgPT09IHRoaXMuc2ltLnN0YXRlLmN1cnJlbnROb2RlSWQ7XG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gaWQgPT09IHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkTm9kZUlkO1xuICAgICAgY29uc3QgaXNSZWFjaGFibGUgPSByZWFjaGFibGVJZHMuaGFzKGlkKSAmJiAhaXNTdG9ybTtcbiAgICAgIGNvbnN0IGlzQ2FwdHVyZWQgPSB0aGlzLnNpbS5zdGF0ZS5jYXB0dXJlZFN1cHBseUlkcy5pbmNsdWRlcyhpZCk7XG5cbiAgICAgIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICAgIHZpcy5oYWxvLnNldEZpbGxTdHlsZSgweDRiZTBkOCwgMC40NSk7XG4gICAgICAgIHZpcy5oYWxvLnNldFN0cm9rZVN0eWxlKDMuNSwgMHhmZmZmZmYsIDEpO1xuICAgICAgICB2aXMuaGFsby5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfSBlbHNlIGlmIChpc1JlYWNoYWJsZSkge1xuICAgICAgICBjb25zdCBjb2wgPSB2aXMubm9kZS5raW5kID09PSAnc3ByaW5nJyB8fCB2aXMubm9kZS5raW5kID09PSAnZGVwb3QnID8gMHgyZmI3YjIgOiAweGYwYWQ0ZTtcbiAgICAgICAgdmlzLmhhbG8uc2V0RmlsbFN0eWxlKGNvbCwgMC4zMCk7XG4gICAgICAgIHZpcy5oYWxvLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhmZmYxYzksIDAuOSk7XG4gICAgICAgIHZpcy5oYWxvLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKGlzQ3VycmVudCkge1xuICAgICAgICB2aXMuaGFsby5zZXRGaWxsU3R5bGUoMHg0YmUwZDgsIDAuMjIpO1xuICAgICAgICB2aXMuaGFsby5zZXRTdHJva2VTdHlsZSgyLCAweDdlZTNkZSwgMC44KTtcbiAgICAgICAgdmlzLmhhbG8uc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5oYWxvLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuXG4gICAgICBpZiAoaXNDYXB0dXJlZCkge1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ1NFQ1VSRUQgXHUyNzEzJyk7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0Q29sb3IoJyNhNWZmY2InKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dCh0aGlzLmdldE5vZGVCYWRnZSh2aXMubm9kZSkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNtb290aCBkdXN0IHN0b3JtIHZlaWxcbiAgICBjb25zdCB0YXJnZXRBbHBoYSA9IGlzU3Rvcm0gPyAwLjQyIDogMDtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5kdXN0T3ZlcmxheSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuZHVzdE92ZXJsYXksXG4gICAgICBmaWxsQWxwaGE6IHRhcmdldEFscGhhLFxuICAgICAgZHVyYXRpb246IDUwMCxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VPdXQnLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Um91dGVzKCk6IHZvaWQge1xuICAgIHRoaXMucm91dGVHcmFwaGljcy5jbGVhcigpO1xuICAgIHRoaXMuY29tcGFyZUxhYmVsc0dyb3VwLnJlbW92ZUFsbCh0cnVlKTtcblxuICAgIGNvbnN0IGNvbXBhcmVPbiA9IHRoaXMuc2ltLnN0YXRlLmNvbXBhcmVSb3V0ZXM7XG4gICAgY29uc3QgcmVhY2hhYmxlID0gdGhpcy5zaW0uZ2V0UmVhY2hhYmxlRWRnZXMoKTtcbiAgICBjb25zdCByZWFjaGFibGVTZXQgPSBuZXcgU2V0KHJlYWNoYWJsZS5tYXAoKGUpID0+IGAke2UuZnJvbX0tPiR7ZS50b31gKSk7XG5cbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgTUFQX0VER0VTKSB7XG4gICAgICBjb25zdCBmcm9tTm9kZSA9IGdldE5vZGVCeUlkKGVkZ2UuZnJvbSk7XG4gICAgICBjb25zdCB0b05vZGUgPSBnZXROb2RlQnlJZChlZGdlLnRvKTtcbiAgICAgIGlmICghZnJvbU5vZGUgfHwgIXRvTm9kZSkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHAxID0gdGhpcy5ub2RlVG9TY3JlZW4oZnJvbU5vZGUubngsIGZyb21Ob2RlLm55KTtcbiAgICAgIGNvbnN0IHAyID0gdGhpcy5ub2RlVG9TY3JlZW4odG9Ob2RlLm54LCB0b05vZGUubnkpO1xuICAgICAgY29uc3QgaXNSZWFjaGFibGUgPSByZWFjaGFibGVTZXQuaGFzKGAke2VkZ2UuZnJvbX0tPiR7ZWRnZS50b31gKTtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBlZGdlLmZyb20gPT09IHRoaXMuc2ltLnN0YXRlLmN1cnJlbnROb2RlSWQgJiYgZWRnZS50byA9PT0gdGhpcy5zaW0uc3RhdGUuc2VsZWN0ZWROb2RlSWQ7XG5cbiAgICAgIGxldCBjb2xvciA9IDB4NWMzZTI2O1xuICAgICAgbGV0IGFscGhhID0gMC41NTtcbiAgICAgIGxldCB3aWR0aCA9IDM7XG5cbiAgICAgIGlmIChjb21wYXJlT24pIHtcbiAgICAgICAgaWYgKGVkZ2UuY29ycmlkb3IgPT09ICdkaXJlY3QnKSB7XG4gICAgICAgICAgY29sb3IgPSAweGQ5NGIyYjtcbiAgICAgICAgICBhbHBoYSA9IGlzUmVhY2hhYmxlID8gMC45NSA6IDAuNztcbiAgICAgICAgICB3aWR0aCA9IGlzUmVhY2hhYmxlID8gNSA6IDMuNTtcbiAgICAgICAgfSBlbHNlIGlmIChlZGdlLmNvcnJpZG9yID09PSAnZmxhbmsnKSB7XG4gICAgICAgICAgY29sb3IgPSAweDIyYjVhZTtcbiAgICAgICAgICBhbHBoYSA9IGlzUmVhY2hhYmxlID8gMC45NSA6IDAuNzI7XG4gICAgICAgICAgd2lkdGggPSBpc1JlYWNoYWJsZSA/IDUgOiAzLjU7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29sb3IgPSAweGQ0OWMzZDtcbiAgICAgICAgICBhbHBoYSA9IDAuNjU7XG4gICAgICAgICAgd2lkdGggPSAzO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgICAgY29sb3IgPSAweDU2ZWJlNDtcbiAgICAgICAgYWxwaGEgPSAxO1xuICAgICAgICB3aWR0aCA9IDUuNTtcbiAgICAgIH0gZWxzZSBpZiAoaXNSZWFjaGFibGUpIHtcbiAgICAgICAgY29sb3IgPSBlZGdlLmNvcnJpZG9yID09PSAnZmxhbmsnID8gMHgyZmI3YjIgOiAweGU4YTQzYTtcbiAgICAgICAgYWxwaGEgPSAwLjkyO1xuICAgICAgICB3aWR0aCA9IDQuNTtcbiAgICAgIH1cblxuICAgICAgLy8gRHJhdyBkYXNoZWQgY2FydG9ncmFwaGljIHBhdGhcbiAgICAgIHRoaXMuZHJhd0Rhc2hlZExpbmUocDEueCwgcDEueSwgcDIueCwgcDIueSwgY29sb3IsIHdpZHRoLCBhbHBoYSwgZWRnZS5jb3JyaWRvciA9PT0gJ2RpcmVjdCcgPyAxMCA6IDE0KTtcblxuICAgICAgLy8gU2hvdyByb3V0ZSBjb21wYXJpc29uIGNvc3QgYmFkZ2Ugd2hlbiBDb21wYXJlIFJvdXRlcyBpcyBPTiBhbmQgZWRnZSBpcyByZWFjaGFibGVcbiAgICAgIGlmIChjb21wYXJlT24gJiYgaXNSZWFjaGFibGUpIHtcbiAgICAgICAgY29uc3QgbXggPSAocDEueCArIHAyLngpICogMC41O1xuICAgICAgICBjb25zdCBteSA9IChwMS55ICsgcDIueSkgKiAwLjU7XG4gICAgICAgIGNvbnN0IGxhYmVsID1cbiAgICAgICAgICBlZGdlLmNvcnJpZG9yID09PSAnZmxhbmsnXG4gICAgICAgICAgICA/IGBGbGFuazogJHtlZGdlLmRheXN9ZCBcdTIwMjIgK1dhdGVyYFxuICAgICAgICAgICAgOiBgRGlyZWN0OiAke2VkZ2UuZm9yY2VkRGF5c31kIFx1MjAyMiAtJHtlZGdlLndhdGVyQ29zdCArIDh9V2A7XG4gICAgICAgIGNvbnN0IHRhZyA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQobXgsIG15LCBsYWJlbCwge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiBlZGdlLmNvcnJpZG9yID09PSAnZmxhbmsnID8gJyNkOGZmZmMnIDogJyNmZmUyZDYnLFxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBlZGdlLmNvcnJpZG9yID09PSAnZmxhbmsnID8gJ3JnYmEoMTgsIDkyLCA5MCwgMC45MiknIDogJ3JnYmEoMTM4LCA0MiwgMjIsIDAuOTIpJyxcbiAgICAgICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMyB9LFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICAgIHRoaXMuY29tcGFyZUxhYmVsc0dyb3VwLmFkZCh0YWcpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Rhc2hlZExpbmUoXG4gICAgeDE6IG51bWJlcixcbiAgICB5MTogbnVtYmVyLFxuICAgIHgyOiBudW1iZXIsXG4gICAgeTI6IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIHdpZHRoOiBudW1iZXIsXG4gICAgYWxwaGE6IG51bWJlcixcbiAgICBkYXNoTGVuOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oeDEsIHkxLCB4MiwgeTIpO1xuICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihkaXN0IC8gKGRhc2hMZW4gKiAxLjY1KSkpO1xuICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICBjb25zdCB0MCA9IGkgLyBzdGVwcztcbiAgICAgIGNvbnN0IHQxID0gTWF0aC5taW4oMSwgdDAgKyAwLjU4IC8gc3RlcHMpO1xuICAgICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5yb3V0ZUdyYXBoaWNzLm1vdmVUbyhQaGFzZXIuTWF0aC5MaW5lYXIoeDEsIHgyLCB0MCksIFBoYXNlci5NYXRoLkxpbmVhcih5MSwgeTIsIHQwKSk7XG4gICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZVRvKFBoYXNlci5NYXRoLkxpbmVhcih4MSwgeDIsIHQxKSwgUGhhc2VyLk1hdGguTGluZWFyKHkxLCB5MiwgdDEpKTtcbiAgICAgIHRoaXMucm91dGVHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldFBsYXllclNjcmVlblBvcygpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7IHg6IE1hdGgucm91bmQodGhpcy5wbGF5ZXJUb2tlbj8ueCA/PyAwKSwgeTogTWF0aC5yb3VuZCh0aGlzLnBsYXllclRva2VuPy55ID8/IDApIH07XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhLCA1MCkgLyAxMDAwO1xuICAgIHRoaXMucHVsc2VUaW1lICs9IGR0O1xuXG4gICAgLy8gR2VudGxlIHB1bHNlIG9uIHJlYWNoYWJsZSBoYWxvc1xuICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogMy40KSAqIDAuMDg7XG4gICAgZm9yIChjb25zdCB2aXMgb2YgdGhpcy5ub2RlVmlzdWFscy52YWx1ZXMoKSkge1xuICAgICAgaWYgKHZpcy5oYWxvLnZpc2libGUpIHtcbiAgICAgICAgdmlzLmhhbG8uc2V0U2NhbGUocHVsc2UpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIERyaWZ0IHNhbmQvZHVzdCBtb3RlcyAoYWNjZWxlcmF0ZSBkcmFtYXRpY2FsbHkgZHVyaW5nIER1c3QgU3Rvcm0pXG4gICAgY29uc3QgaXNTdG9ybSA9IHRoaXMuc2ltLnN0YXRlLndlYXRoZXIgPT09ICdkdXN0X3N0b3JtJztcbiAgICBjb25zdCBzcGVlZE11bHQgPSBpc1N0b3JtID8gNi41IDogMS4wO1xuICAgIGNvbnN0IHZpZXdXID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aWV3SCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdE1vdGVzKSB7XG4gICAgICBtLnNwcml0ZS54ICs9IG0udnggKiBzcGVlZE11bHQgKiBkdDtcbiAgICAgIG0uc3ByaXRlLnkgKz0gKG0udnkgKyAoaXNTdG9ybSA/IDE4IDogMCkpICogc3BlZWRNdWx0ICogZHQ7XG4gICAgICBtLnNwcml0ZS5hbHBoYSA9IGlzU3Rvcm0gPyBNYXRoLm1pbigwLjg1LCBtLmJhc2VBbHBoYSAqIDIuNCkgOiBtLmJhc2VBbHBoYTtcbiAgICAgIGlmIChtLnNwcml0ZS54ID4gdmlld1cgKyAxMCkgbS5zcHJpdGUueCA9IC0xMDtcbiAgICAgIGlmIChtLnNwcml0ZS55ID4gdmlld0ggKyAxMCkgbS5zcHJpdGUueSA9IC0xMDtcbiAgICAgIGlmIChtLnNwcml0ZS55IDwgLTEwKSBtLnNwcml0ZS55ID0gdmlld0ggKyAxMDtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBHTE9TU0FSWV9URVJNUywgUklWQUxfV0FZUE9JTlRTLCBnZXRHbG9zc2FyeUJ5SWQsIGdldE5vZGVCeUlkIH0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuaW1wb3J0IHR5cGUgeyBTb3VuZENvbnRyb2xsZXIgfSBmcm9tICcuLi9hdWRpby9Tb3VuZENvbnRyb2xsZXInO1xuaW1wb3J0IHR5cGUgeyBTaW11bGF0aW9uIH0gZnJvbSAnLi4vZW5naW5lL1NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBDYW1wYWlnblN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBTaW11bGF0aW9uO1xuICBwcml2YXRlIHNvdW5kOiBTb3VuZENvbnRyb2xsZXI7XG5cbiAgLy8gT3ZlcmxheXMgJiBDb250YWluZXJzXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gIHByaXZhdGUgaHVkQm90dG9tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib3R0b20nKSE7XG4gIHByaXZhdGUgYWR2aXNvck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Fkdmlzb3ItbW9kYWwnKSE7XG4gIHByaXZhdGUgZ2xvc3NhcnlNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBkZWJyaWVmTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1tb2RhbCcpITtcblxuICAvLyBHYXVnZXNcbiAgcHJpdmF0ZSBnYXVnZVdhdGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhdWdlLXdhdGVyJykhO1xuICBwcml2YXRlIGdhdWdlRW5kdXJhbmNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhdWdlLWVuZHVyYW5jZScpITtcbiAgcHJpdmF0ZSBnYXVnZU1vcmFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYXVnZS1tb3JhbGUnKSE7XG4gIHByaXZhdGUgdmFsV2F0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXdhdGVyJykhO1xuICBwcml2YXRlIHZhbEVuZHVyYW5jZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtZW5kdXJhbmNlJykhO1xuICBwcml2YXRlIHZhbE1vcmFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtbW9yYWxlJykhO1xuICBwcml2YXRlIGJhcldhdGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci13YXRlcicpITtcbiAgcHJpdmF0ZSBiYXJFbmR1cmFuY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWVuZHVyYW5jZScpITtcbiAgcHJpdmF0ZSBiYXJNb3JhbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLW1vcmFsZScpITtcblxuICAvLyBUaW1lbGluZSAmIFdlYXRoZXJcbiAgcHJpdmF0ZSB2YWxEYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWRheScpITtcbiAgcHJpdmF0ZSB2YWxXZWVrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC13ZWVrJykhO1xuICBwcml2YXRlIHRpbWVsaW5lU3RlcHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGltZWxpbmUtc3RlcHMnKSE7XG4gIHByaXZhdGUgd2VhdGhlckJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dlYXRoZXItYmFkZ2UnKSE7XG4gIHByaXZhdGUgdGltZWxpbmVMb2dCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGltZWxpbmUtbG9nLWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0aW1lbGluZUxvZ1RleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGltZWxpbmUtbG9nLXRleHQnKSE7XG5cbiAgLy8gVG9vbHNcbiAgcHJpdmF0ZSBidG5Db21wYXJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb21wYXJlJykhO1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSE7XG5cbiAgLy8gQm90dG9tIERvY2tcbiAgcHJpdmF0ZSBkb2NrVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9jay10aXRsZScpITtcbiAgcHJpdmF0ZSBkb2NrRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb2NrLWRlc2MnKSE7XG4gIHByaXZhdGUgZG9ja0NoaXBzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RvY2stY2hpcHMnKSE7XG4gIHByaXZhdGUgZG9ja0FjdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9jay1hY3Rpb25zJykhO1xuICBwcml2YXRlIHJpdmFsU3RhdHVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JpdmFsLXN0YXR1cycpITtcblxuICAvLyBBZHZpc29yIE1vZGFsIEVsZW1lbnRzXG4gIHByaXZhdGUgYWR2aXNvclRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhZHZpc29yLXRhZycpITtcbiAgcHJpdmF0ZSBhZHZpc29yVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWR2aXNvci10aXRsZScpITtcbiAgcHJpdmF0ZSBhZHZpc29yQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhZHZpc29yLWJvZHknKSE7XG4gIHByaXZhdGUgaW5saW5lRGVmQm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2lubGluZS1kZWYtYm94JykhO1xuICBwcml2YXRlIGFkdmlzb3JSZWFsd29ybGQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWR2aXNvci1yZWFsd29ybGQnKSE7XG4gIHByaXZhdGUgYWR2aXNvclN0ZXBEb3RzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Fkdmlzb3Itc3RlcC1kb3RzJykhO1xuICBwcml2YXRlIGJ0bkFkdmlzb3JTa2lwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hZHZpc29yLXNraXAnKSE7XG4gIHByaXZhdGUgYnRuQWR2aXNvck5leHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFkdmlzb3ItbmV4dCcpITtcblxuICAvLyBEZWJyaWVmIE1vZGFsIEVsZW1lbnRzXG4gIHByaXZhdGUgZGVicmllZlRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLXRhZycpITtcbiAgcHJpdmF0ZSBkZWJyaWVmVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi10aXRsZScpITtcbiAgcHJpdmF0ZSBkZWJyaWVmU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLXN1bW1hcnknKSE7XG4gIHByaXZhdGUgZGVicmllZlN0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlYnJpZWYtc3RhdHMnKSE7XG4gIHByaXZhdGUgZGVicmllZkhpc3RvcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1oaXN0b3J5JykhO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogU2ltdWxhdGlvbiwgc291bmQ6IFNvdW5kQ29udHJvbGxlcikge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcbiAgICB0aGlzLnBvcHVsYXRlR2xvc3NhcnkoKTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSE7XG4gICAgc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydENhbXBhaWduKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGl0bGUtZ2xvc3NhcnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMub3Blbkdsb3NzYXJ5KCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRlYnJpZWYtZ2xvc3NhcnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5HbG9zc2FyeSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeS1jbG9zZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc3luY0h1ZFZpc2liaWxpdHkodGhpcy5zaW0uc3RhdGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Db21wYXJlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0udG9nZ2xlQ29tcGFyZVJvdXRlcygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWxvZycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLmluc3BlY3RUaW1lbGluZVBoYXNlKG51bGwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5BZHZpc29yTmV4dC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLmRpc21pc3NQb3B1cChmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkFkdmlzb3JTa2lwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0uZGlzbWlzc1BvcHVwKHRydWUpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXBsYXknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmRlYnJpZWZNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0Q2FtcGFpZ24odHJ1ZSk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgKEVudGVyL1NwYWNlIHRvIHN0YXJ0IG9yIGNvbnRpbnVlIGFkdmlzb3IpXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgICAgdGhpcy5zaW0uc3RhcnRDYW1wYWlnbihmYWxzZSk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5zaW0uc3RhdGUuYWN0aXZlUG9wdXAgJiYgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5zaW0uZGlzbWlzc1BvcHVwKGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScgJiYgIXRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgdGhpcy5zeW5jSHVkVmlzaWJpbGl0eSh0aGlzLnNpbS5zdGF0ZSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKHN0YXRlOiBDYW1wYWlnblN0YXRlKSA9PiB0aGlzLnJlbmRlcihzdGF0ZSkpO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3B1bGF0ZUdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIGNvbnN0IGxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2xvc3NhcnktbGlzdCcpITtcbiAgICBsaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgaXRlbSBvZiBHTE9TU0FSWV9URVJNUykge1xuICAgICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkaXYuY2xhc3NOYW1lID0gJ2dsb3NzYXJ5LWl0ZW0nO1xuICAgICAgZGl2LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGg0PiR7aXRlbS50ZXJtfTwvaDQ+XG4gICAgICAgIDxwPiR7aXRlbS5kZWZpbml0aW9ufTwvcD5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJ3LWxpbmVcIj5SZWFsLVdvcmxkIExpbms6ICR7aXRlbS5yZWFsV29ybGR9PC9kaXY+XG4gICAgICBgO1xuICAgICAgbGlzdC5hcHBlbmRDaGlsZChkaXYpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb3Blbkdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN5bmNIdWRWaXNpYmlsaXR5KHRoaXMuc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0h1ZFZpc2liaWxpdHkoc3RhdGU6IENhbXBhaWduU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBhbnlNb2RhbE9wZW4gPVxuICAgICAgIXRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpIHx8XG4gICAgICAoc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgc3RhdGUuYWN0aXZlUG9wdXAgIT09IG51bGwpIHx8XG4gICAgICBzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3Zlcic7XG5cbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnIHx8IGFueU1vZGFsT3Blbikge1xuICAgICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBDYW1wYWlnblN0YXRlKTogdm9pZCB7XG4gICAgLy8gMS4gVGl0bGUgdnMgUGxheWluZyB2cyBHYW1lT3ZlciB2aXNpYmlsaXR5XG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5hZHZpc29yTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmRlYnJpZWZNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN5bmNIdWRWaXNpYmlsaXR5KHN0YXRlKTtcblxuICAgIC8vIDIuIEdhdWdlc1xuICAgIHRoaXMudmFsV2F0ZXIudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS53YXRlcn0lYDtcbiAgICB0aGlzLmJhcldhdGVyLnN0eWxlLndpZHRoID0gYCR7c3RhdGUud2F0ZXJ9JWA7XG4gICAgdGhpcy5nYXVnZVdhdGVyLmNsYXNzTGlzdC50b2dnbGUoJ2xvdy1hbGVydCcsIHN0YXRlLndhdGVyIDw9IDMwKTtcblxuICAgIHRoaXMudmFsRW5kdXJhbmNlLnRleHRDb250ZW50ID0gYCR7c3RhdGUuZW5kdXJhbmNlfSVgO1xuICAgIHRoaXMuYmFyRW5kdXJhbmNlLnN0eWxlLndpZHRoID0gYCR7c3RhdGUuZW5kdXJhbmNlfSVgO1xuICAgIHRoaXMuZ2F1Z2VFbmR1cmFuY2UuY2xhc3NMaXN0LnRvZ2dsZSgnbG93LWFsZXJ0Jywgc3RhdGUuZW5kdXJhbmNlIDw9IDMwKTtcblxuICAgIHRoaXMudmFsTW9yYWxlLnRleHRDb250ZW50ID0gYCR7c3RhdGUubW9yYWxlfSVgO1xuICAgIHRoaXMuYmFyTW9yYWxlLnN0eWxlLndpZHRoID0gYCR7c3RhdGUubW9yYWxlfSVgO1xuICAgIHRoaXMuZ2F1Z2VNb3JhbGUuY2xhc3NMaXN0LnRvZ2dsZSgnbG93LWFsZXJ0Jywgc3RhdGUubW9yYWxlIDw9IDMwKTtcblxuICAgIC8vIDMuIFRpbWVsaW5lICYgV2VhdGhlclxuICAgIHRoaXMudmFsRGF5LnRleHRDb250ZW50ID0gYERheSAke3N0YXRlLmRheX0gLyAke3N0YXRlLm1heERheXN9YDtcbiAgICB0aGlzLnZhbFdlZWsudGV4dENvbnRlbnQgPSBgV2VlayAke3N0YXRlLndlZWt9IFx1MjAyMiBQaGFzZSAke3N0YXRlLnBoYXNlfWA7XG4gICAgdGhpcy5idG5Db21wYXJlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHN0YXRlLmNvbXBhcmVSb3V0ZXMpO1xuICAgIHRoaXMuYnRuQ29tcGFyZS50ZXh0Q29udGVudCA9IHN0YXRlLmNvbXBhcmVSb3V0ZXMgPyAnQ29tcGFyaW5nIFJvdXRlcycgOiAnQ29tcGFyZSBSb3V0ZXMnO1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuc291bmQuaXNNdXRlZCgpID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG5cbiAgICBpZiAoc3RhdGUud2VhdGhlciA9PT0gJ2R1c3Rfc3Rvcm0nKSB7XG4gICAgICB0aGlzLndlYXRoZXJCYWRnZS50ZXh0Q29udGVudCA9ICdEdXN0IFN0b3JtISAoSGFsdGVkKSc7XG4gICAgICB0aGlzLndlYXRoZXJCYWRnZS5jbGFzc05hbWUgPSAnd2VhdGhlci1iYWRnZSBzdG9ybSc7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS5zdG9ybUZvcmVjYXN0KSB7XG4gICAgICB0aGlzLndlYXRoZXJCYWRnZS50ZXh0Q29udGVudCA9ICdTdG9ybSBCcmV3aW5nIE5leHQnO1xuICAgICAgdGhpcy53ZWF0aGVyQmFkZ2UuY2xhc3NOYW1lID0gJ3dlYXRoZXItYmFkZ2UgZm9yZWNhc3QnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLndlYXRoZXJCYWRnZS50ZXh0Q29udGVudCA9ICdDbGVhciBTa2llcyc7XG4gICAgICB0aGlzLndlYXRoZXJCYWRnZS5jbGFzc05hbWUgPSAnd2VhdGhlci1iYWRnZSc7XG4gICAgfVxuXG4gICAgLy8gVGltZWxpbmUgUGhhc2UgU3RlcHBlciBQaWxsc1xuICAgIHRoaXMudGltZWxpbmVTdGVwcy5pbm5lckhUTUwgPSAnJztcbiAgICBjb25zdCBtYXhQaWxscyA9IE1hdGgubWF4KDYsIHN0YXRlLmhpc3RvcnkubGVuZ3RoKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG1heFBpbGxzOyBpKyspIHtcbiAgICAgIGNvbnN0IGVudHJ5ID0gc3RhdGUuaGlzdG9yeVtpXTtcbiAgICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHBpbGwuY2xhc3NOYW1lID0gJ3N0ZXAtcGlsbCc7XG4gICAgICBpZiAoZW50cnkpIHtcbiAgICAgICAgcGlsbC50ZXh0Q29udGVudCA9IGBEJHtlbnRyeS5kYXl9YDtcbiAgICAgICAgcGlsbC50aXRsZSA9IGAke2VudHJ5LmFjdGlvbkxhYmVsfSAoJHtlbnRyeS5ub2RlTmFtZX0pYDtcbiAgICAgICAgaWYgKGVudHJ5LnBoYXNlID09PSBzdGF0ZS5waGFzZSkge1xuICAgICAgICAgIHBpbGwuY2xhc3NMaXN0LmFkZCgnY3VycmVudCcpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHBpbGwuY2xhc3NMaXN0LmFkZCgncGFzdCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChzdGF0ZS5pbnNwZWN0aW5nUGhhc2UgPT09IGVudHJ5LnBoYXNlKSB7XG4gICAgICAgICAgcGlsbC5jbGFzc0xpc3QuYWRkKCdzZWxlY3RlZC1sb2cnKTtcbiAgICAgICAgfVxuICAgICAgICBwaWxsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc2ltLmluc3BlY3RUaW1lbGluZVBoYXNlKGVudHJ5LnBoYXNlKTtcbiAgICAgICAgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwaWxsLnRleHRDb250ZW50ID0gYFcke01hdGgubWluKDYsIGkgKyAxKX1gO1xuICAgICAgICBwaWxsLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIHRoaXMudGltZWxpbmVTdGVwcy5hcHBlbmRDaGlsZChwaWxsKTtcbiAgICB9XG5cbiAgICAvLyBUaW1lbGluZSBTY3J1YmJlciBMb2cgQmFubmVyXG4gICAgaWYgKHN0YXRlLmluc3BlY3RpbmdQaGFzZSAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgbG9nRW50cnkgPSBzdGF0ZS5oaXN0b3J5LmZpbmQoKGgpID0+IGgucGhhc2UgPT09IHN0YXRlLmluc3BlY3RpbmdQaGFzZSk7XG4gICAgICBpZiAobG9nRW50cnkpIHtcbiAgICAgICAgdGhpcy50aW1lbGluZUxvZ1RleHQudGV4dENvbnRlbnQgPSBgRGF5ICR7bG9nRW50cnkuZGF5fSAoV2VlayAke2xvZ0VudHJ5LndlZWt9KSBcdTIwMTQgJHtsb2dFbnRyeS5hY3Rpb25MYWJlbH06ICR7bG9nRW50cnkuc3VtbWFyeX0gW1dhdGVyICR7bG9nRW50cnkud2F0ZXJ9JSwgRW5kdXJhbmNlICR7bG9nRW50cnkuZW5kdXJhbmNlfSVdYDtcbiAgICAgICAgdGhpcy50aW1lbGluZUxvZ0Jhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMudGltZWxpbmVMb2dCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGltZWxpbmVMb2dCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gNC4gUml2YWwgUGlsbFxuICAgIGNvbnN0IHJXcCA9IFJJVkFMX1dBWVBPSU5UU1tzdGF0ZS5yaXZhbE5vZGVJbmRleF0gPz8gUklWQUxfV0FZUE9JTlRTWzBdO1xuICAgIHRoaXMucml2YWxTdGF0dXMudGV4dENvbnRlbnQgPSBgJHtyV3AubGFiZWx9IFx1MjAyMiBFbmR1cmFuY2UgJHtzdGF0ZS5yaXZhbEVuZHVyYW5jZX0lYDtcblxuICAgIC8vIDUuIEJvdHRvbSBBY3Rpb24gRG9ja1xuICAgIHRoaXMucmVuZGVyRG9jayhzdGF0ZSk7XG5cbiAgICAvLyA2LiBBZHZpc29yIE1vZGFsXG4gICAgdGhpcy5yZW5kZXJBZHZpc29yKHN0YXRlKTtcblxuICAgIC8vIDcuIERlYnJpZWYgTW9kYWxcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLnJlbmRlckRlYnJpZWYoc3RhdGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRlYnJpZWZNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRvY2soc3RhdGU6IENhbXBhaWduU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBjdXJOb2RlID0gZ2V0Tm9kZUJ5SWQoc3RhdGUuY3VycmVudE5vZGVJZCkhO1xuICAgIHRoaXMuZG9ja0NoaXBzLmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMuZG9ja0FjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG5cbiAgICAvLyBEdXN0IFN0b3JtIGhhbHRzIG1hcmNoaW5nXG4gICAgaWYgKHN0YXRlLndlYXRoZXIgPT09ICdkdXN0X3N0b3JtJykge1xuICAgICAgdGhpcy5kb2NrVGl0bGUudGV4dENvbnRlbnQgPSBgRHVzdCBTdG9ybSBhdCAke2N1ck5vZGUubmFtZX1gO1xuICAgICAgdGhpcy5kb2NrRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICdCbGluZGluZyBzYW5kIGhhbHRzIGFsbCBtYXJjaGluZyBhY3Jvc3MgdGhlIHBsYXRlYXUhIFNoZWx0ZXIgeW91ciBjb2x1bW4gYW5kIHJhdGlvbiBzdXBwbGllcyB1bnRpbCBza2llcyBjbGVhci4nO1xuICAgICAgY29uc3Qgc2hlbHRlcmVkID1cbiAgICAgICAgY3VyTm9kZS5raW5kID09PSAnc3ByaW5nJyB8fFxuICAgICAgICBjdXJOb2RlLmtpbmQgPT09ICdkZXBvdCcgfHxcbiAgICAgICAgc3RhdGUuY2FwdHVyZWRTdXBwbHlJZHMuaW5jbHVkZXMoY3VyTm9kZS5pZCk7XG4gICAgICB0aGlzLmFkZENoaXAoYCsyIERheXNgLCAnd2FybicpO1xuICAgICAgdGhpcy5hZGRDaGlwKHNoZWx0ZXJlZCA/ICdXYXRlciAtNCUgKFNoZWx0ZXJlZCknIDogJ1dhdGVyIC0xMCUgKEV4cG9zZWQpJywgc2hlbHRlcmVkID8gJ2dvb2QnIDogJ3dhcm4nKTtcbiAgICAgIHRoaXMuYWRkQ2hpcChzaGVsdGVyZWQgPyAnRW5kdXJhbmNlIC0zJScgOiAnRW5kdXJhbmNlIC04JScsICd3YXJuJyk7XG5cbiAgICAgIGNvbnN0IHNoZWx0ZXJCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHNoZWx0ZXJCdG4uY2xhc3NOYW1lID0gJ2J0biBidG4tcHJpbWFyeSc7XG4gICAgICBzaGVsdGVyQnRuLnRleHRDb250ZW50ID0gJ1NoZWx0ZXIgJiBSYXRpb24nO1xuICAgICAgc2hlbHRlckJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLmV4ZWN1dGVBY3Rpb24oJ3NoZWx0ZXJfc3Rvcm0nKSk7XG4gICAgICB0aGlzLmRvY2tBY3Rpb25zLmFwcGVuZENoaWxkKHNoZWx0ZXJCdG4pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIElmIGEgZGVzdGluYXRpb24gbm9kZSBpcyBzZWxlY3RlZCBvbiB0aGUgbWFwXG4gICAgaWYgKHN0YXRlLnNlbGVjdGVkTm9kZUlkKSB7XG4gICAgICBjb25zdCB0YXJnZXQgPSBnZXROb2RlQnlJZChzdGF0ZS5zZWxlY3RlZE5vZGVJZCkhO1xuICAgICAgY29uc3QgcHJvamVjdGlvbnMgPSB0aGlzLnNpbS5nZXRNb3ZlUHJvamVjdGlvbnModGFyZ2V0LmlkKTtcbiAgICAgIHRoaXMuZG9ja1RpdGxlLnRleHRDb250ZW50ID0gYFJvdXRlIHRvICR7dGFyZ2V0Lm5hbWV9YDtcbiAgICAgIHRoaXMuZG9ja0Rlc2MudGV4dENvbnRlbnQgPSB0YXJnZXQuZGVzY3JpcHRpb247XG5cbiAgICAgIGNvbnN0IGZvcmNlZCA9IHByb2plY3Rpb25zLmZpbmQoKHApID0+IHAuYWN0aW9uVHlwZSA9PT0gJ2ZvcmNlZF9tYXJjaCcpO1xuICAgICAgY29uc3QgYWx0ID0gcHJvamVjdGlvbnMuZmluZCgocCkgPT4gcC5hY3Rpb25UeXBlID09PSAnZmxhbmtfY2FwdHVyZScgfHwgcC5hY3Rpb25UeXBlID09PSAnc3RhbmRhcmRfbWFyY2gnKTtcblxuICAgICAgaWYgKGZvcmNlZD8uc2xvd2Rvd25BcHBsaWVkKSB7XG4gICAgICAgIHRoaXMuYWRkQ2hpcCgnTG93IFdhdGVyIFNsb3dkb3duICgrMmQpJywgJ3dhcm4nKTtcbiAgICAgIH1cbiAgICAgIGlmIChhbHQ/LmRlbmllc1JpdmFsKSB7XG4gICAgICAgIHRoaXMuYWRkQ2hpcCgnV2F0ZXItV2VsbCBEZW5pYWwhJywgJ2dvb2QnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGZvcmNlZCkge1xuICAgICAgICBjb25zdCBiID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGIuY2xhc3NOYW1lID0gJ2J0biBidG4tcHJpbWFyeSc7XG4gICAgICAgIGNvbnN0IHdTdHIgPSBmb3JjZWQud2F0ZXJEZWx0YSA+PSAwID8gYCske2ZvcmNlZC53YXRlckRlbHRhfSVXYCA6IGAke2ZvcmNlZC53YXRlckRlbHRhfSVXYDtcbiAgICAgICAgYi50ZXh0Q29udGVudCA9IGBGb3JjZWQgTWFyY2ggKCR7Zm9yY2VkLmRheXN9ZCwgJHt3U3RyfSlgO1xuICAgICAgICBiLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uZXhlY3V0ZUFjdGlvbignZm9yY2VkX21hcmNoJywgdGFyZ2V0LmlkKSk7XG4gICAgICAgIHRoaXMuZG9ja0FjdGlvbnMuYXBwZW5kQ2hpbGQoYik7XG4gICAgICB9XG5cbiAgICAgIGlmIChhbHQpIHtcbiAgICAgICAgY29uc3QgYiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBiLmNsYXNzTmFtZSA9IGFsdC5hY3Rpb25UeXBlID09PSAnZmxhbmtfY2FwdHVyZScgPyAnYnRuIGJ0bi1mbGFuaycgOiAnYnRuIGJ0bi1zZWNvbmRhcnknO1xuICAgICAgICBjb25zdCB3U3RyID0gYWx0LndhdGVyRGVsdGEgPj0gMCA/IGArJHthbHQud2F0ZXJEZWx0YX0lV2AgOiBgJHthbHQud2F0ZXJEZWx0YX0lV2A7XG4gICAgICAgIGIudGV4dENvbnRlbnQgPVxuICAgICAgICAgIGFsdC5hY3Rpb25UeXBlID09PSAnZmxhbmtfY2FwdHVyZSdcbiAgICAgICAgICAgID8gYEZsYW5rIENhcHR1cmUgKCR7YWx0LmRheXN9ZCwgJHt3U3RyfSlgXG4gICAgICAgICAgICA6IGBQYWNlZCBNYXJjaCAoJHthbHQuZGF5c31kLCAke3dTdHJ9KWA7XG4gICAgICAgIGIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5leGVjdXRlQWN0aW9uKGFsdC5hY3Rpb25UeXBlLCB0YXJnZXQuaWQpKTtcbiAgICAgICAgdGhpcy5kb2NrQWN0aW9ucy5hcHBlbmRDaGlsZChiKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBEZWZhdWx0OiBhdCBjdXJyZW50IGNhbXAsIHByb21wdGluZyB0byB0YXAgYSBnbG93aW5nIG5vZGUgb3IgUmVzdCAmIFNjb3V0XG4gICAgdGhpcy5kb2NrVGl0bGUudGV4dENvbnRlbnQgPSBgQ3VycmVudCBDYW1wOiAke2N1ck5vZGUubmFtZX1gO1xuICAgIHRoaXMuZG9ja0Rlc2MudGV4dENvbnRlbnQgPVxuICAgICAgJ1RhcCBhIGdsb3dpbmcgZGVzdGluYXRpb24gb24gdGhlIG1hcCB0byBtYXJjaCwgb3IgdG9nZ2xlIFwiQ29tcGFyZSBSb3V0ZXNcIiB0byB3ZWlnaCBEaXJlY3QgdnMuIEZsYW5raW5nIHBhdGhzLic7XG5cbiAgICBpZiAoc3RhdGUud2F0ZXIgPD0gMzApIHtcbiAgICAgIHRoaXMuYWRkQ2hpcCgnV2FybmluZzogTG93IFdhdGVyIFNsb3dkb3duIEFjdGl2ZSEnLCAnd2FybicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmFkZENoaXAoJ1RhcCBnbG93aW5nIG1hcCBsYW5kbWFya3MnLCAnZ29vZCcpO1xuICAgIH1cblxuICAgIGNvbnN0IHJlc3RCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICByZXN0QnRuLmNsYXNzTmFtZSA9ICdidG4gYnRuLXNlY29uZGFyeSc7XG4gICAgcmVzdEJ0bi50ZXh0Q29udGVudCA9ICdSZXN0ICYgU2NvdXQgKCsyZCwgKzE4JSBFbmQpJztcbiAgICByZXN0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uZXhlY3V0ZUFjdGlvbigncmVzdF9zY291dCcpKTtcbiAgICB0aGlzLmRvY2tBY3Rpb25zLmFwcGVuZENoaWxkKHJlc3RCdG4pO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRDaGlwKHRleHQ6IHN0cmluZywgdmFyaWFudDogJycgfCAnZ29vZCcgfCAnd2FybicgPSAnJyk6IHZvaWQge1xuICAgIGNvbnN0IHNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgc3Bhbi5jbGFzc05hbWUgPSBgY2hpcCAke3ZhcmlhbnR9YC50cmltKCk7XG4gICAgc3Bhbi50ZXh0Q29udGVudCA9IHRleHQ7XG4gICAgdGhpcy5kb2NrQ2hpcHMuYXBwZW5kQ2hpbGQoc3Bhbik7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckFkdmlzb3Ioc3RhdGU6IENhbXBhaWduU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBwb3B1cCA9IHN0YXRlLmFjdGl2ZVBvcHVwO1xuICAgIGlmICghcG9wdXAgfHwgc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuYWR2aXNvck1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuYWR2aXNvck1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuYWR2aXNvclRhZy50ZXh0Q29udGVudCA9IHBvcHVwLnRhZztcbiAgICB0aGlzLmFkdmlzb3JUaXRsZS50ZXh0Q29udGVudCA9IHBvcHVwLnRpdGxlO1xuICAgIHRoaXMuaW5saW5lRGVmQm94LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaW5saW5lRGVmQm94LnRleHRDb250ZW50ID0gJyc7XG5cbiAgICB0aGlzLmFkdmlzb3JCb2R5LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgcFRleHQgb2YgcG9wdXAucGFyYWdyYXBocykge1xuICAgICAgY29uc3QgcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3AnKTtcbiAgICAgIHAudGV4dENvbnRlbnQgPSBwVGV4dDtcbiAgICAgIHRoaXMuYWR2aXNvckJvZHkuYXBwZW5kQ2hpbGQocCk7XG4gICAgfVxuXG4gICAgLy8gQWRkIGNsaWNrYWJsZSB2b2NhYnVsYXJ5IGNoaXBzXG4gICAgaWYgKHBvcHVwLnZvY2FiSWRzLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IHdyYXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIHdyYXAuc3R5bGUuZGlzcGxheSA9ICdmbGV4JztcbiAgICAgIHdyYXAuc3R5bGUuZmxleFdyYXAgPSAnd3JhcCc7XG4gICAgICB3cmFwLnN0eWxlLmdhcCA9ICc2cHgnO1xuICAgICAgd3JhcC5zdHlsZS5hbGlnbkl0ZW1zID0gJ2NlbnRlcic7XG4gICAgICB3cmFwLnN0eWxlLm1hcmdpblRvcCA9ICc2cHgnO1xuXG4gICAgICBjb25zdCBsYmwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBsYmwuc3R5bGUuZm9udFNpemUgPSAnMTJweCc7XG4gICAgICBsYmwuc3R5bGUuZm9udFdlaWdodCA9ICc3MDAnO1xuICAgICAgbGJsLnN0eWxlLmNvbG9yID0gJyM1YTQyMzEnO1xuICAgICAgbGJsLnRleHRDb250ZW50ID0gJ1RhcCB0byBkZWZpbmU6JztcbiAgICAgIHdyYXAuYXBwZW5kQ2hpbGQobGJsKTtcblxuICAgICAgZm9yIChjb25zdCB2aWQgb2YgcG9wdXAudm9jYWJJZHMpIHtcbiAgICAgICAgY29uc3QgdGVybSA9IGdldEdsb3NzYXJ5QnlJZCh2aWQpO1xuICAgICAgICBpZiAoIXRlcm0pIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICd2b2NhYi10ZXJtLWJ0bic7XG4gICAgICAgIGJ0bi50ZXh0Q29udGVudCA9IHRlcm0udGVybTtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc291bmQucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLmlubGluZURlZkJveC5pbm5lckhUTUwgPSBgPHN0cm9uZz4ke3Rlcm0udGVybX06PC9zdHJvbmc+ICR7dGVybS5kZWZpbml0aW9ufWA7XG4gICAgICAgICAgdGhpcy5pbmxpbmVEZWZCb3guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICAgIH0pO1xuICAgICAgICB3cmFwLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9XG4gICAgICB0aGlzLmFkdmlzb3JCb2R5LmFwcGVuZENoaWxkKHdyYXApO1xuICAgIH1cblxuICAgIGlmIChwb3B1cC5yZWFsV29ybGQpIHtcbiAgICAgIHRoaXMuYWR2aXNvclJlYWx3b3JsZC50ZXh0Q29udGVudCA9IHBvcHVwLnJlYWxXb3JsZDtcbiAgICAgIHRoaXMuYWR2aXNvclJlYWx3b3JsZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hZHZpc29yUmVhbHdvcmxkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIGlmIChwb3B1cC5pc09uYm9hcmRpbmcgJiYgcG9wdXAuc3RlcEluZGV4ICYmIHBvcHVwLnRvdGFsU3RlcHMpIHtcbiAgICAgIHRoaXMuYWR2aXNvclN0ZXBEb3RzLnRleHRDb250ZW50ID0gYEJyaWVmaW5nICR7cG9wdXAuc3RlcEluZGV4fSAvICR7cG9wdXAudG90YWxTdGVwc31gO1xuICAgICAgdGhpcy5idG5BZHZpc29yU2tpcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYnRuQWR2aXNvck5leHQudGV4dENvbnRlbnQgPSBwb3B1cC5zdGVwSW5kZXggPT09IHBvcHVwLnRvdGFsU3RlcHMgPyAnU3RhcnQgUGxhbm5pbmcnIDogJ05leHQgU3RlcCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYWR2aXNvclN0ZXBEb3RzLnRleHRDb250ZW50ID0gJ0Fkdmlzb3IgRmllbGQgTm90ZSc7XG4gICAgICB0aGlzLmJ0bkFkdmlzb3JTa2lwLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5idG5BZHZpc29yTmV4dC50ZXh0Q29udGVudCA9ICdHb3QgSXQnO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGVicmllZihzdGF0ZTogQ2FtcGFpZ25TdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuZGVicmllZk1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGNvbnN0IHdvbiA9IHN0YXRlLm91dGNvbWUgPT09ICd2aWN0b3J5JztcblxuICAgIHRoaXMuZGVicmllZlRhZy50ZXh0Q29udGVudCA9IHdvblxuICAgICAgPyBgU3RyYXRlZ2ljIFZpY3RvcnkgXHUyMDIyIExvZ2lzdGljcyBHcmFkZSAke3N0YXRlLmdyYWRlfWBcbiAgICAgIDogJ0NhbXBhaWduIFN0YWxsZWQgXHUyMDIyIE9wZXJhdGlvbmFsIERlYnJpZWYnO1xuICAgIHRoaXMuZGVicmllZlRpdGxlLnRleHRDb250ZW50ID0gd29uXG4gICAgICA/ICdBbmthcmEgQ2l0YWRlbCBSZWFjaGVkISdcbiAgICAgIDogc3RhdGUub3V0Y29tZSA9PT0gJ2RlZmVhdF93YXRlcidcbiAgICAgICAgPyAnV2F0ZXIgU3VwcGxpZXMgRXhoYXVzdGVkJ1xuICAgICAgICA6IHN0YXRlLm91dGNvbWUgPT09ICdkZWZlYXRfZW5kdXJhbmNlJ1xuICAgICAgICAgID8gJ0NvbHVtbiBDb2xsYXBzZWQgRnJvbSBGYXRpZ3VlJ1xuICAgICAgICAgIDogJ0NhbXBhaWduIFdpbmRvdyBNaXNzZWQgKERheSA0MiknO1xuXG4gICAgdGhpcy5kZWJyaWVmU3VtbWFyeS5pbm5lckhUTUwgPSB3b25cbiAgICAgID8gYDxwPllvdSBndWlkZWQgeW91ciBjb2x1bW4gYWNyb3NzIHRoZSBBbmF0b2xpYW4gcGxhdGVhdSBpbiA8c3Ryb25nPiR7c3RhdGUuZGF5fSBkYXlzPC9zdHJvbmc+LCBzZWN1cmluZyA8c3Ryb25nPiR7c3RhdGUuY2FwdHVyZWRTdXBwbHlJZHMubGVuZ3RofSB3YXRlci9zdXBwbHkgYmFzZXM8L3N0cm9uZz4gYW5kIGFycml2aW5nIHdpdGggPHN0cm9uZz4ke3N0YXRlLndhdGVyfSUgV2F0ZXI8L3N0cm9uZz4gYW5kIDxzdHJvbmc+JHtzdGF0ZS5lbmR1cmFuY2V9JSBFbmR1cmFuY2U8L3N0cm9uZz4uPC9wPmBcbiAgICAgIDogYDxwPllvdXIgY2FtcGFpZ24gc3RhbGxlZCBvbiA8c3Ryb25nPkRheSAke3N0YXRlLmRheX08L3N0cm9uZz4gYmVmb3JlIHNlY3VyaW5nIEFua2FyYSB3aXRoIGEgcmVhZHkgZm9yY2UuIE9uIGFuIGFyaWQgcGxhdGVhdSwgcHVzaGluZyB0b28gZmFzdCB3aXRob3V0IHNlY3VyaW5nIHNwcmluZ3MgdHJpZ2dlcnMgcmFwaWQgYXR0cml0aW9uIGFuZCBleGhhdXN0aW9uIHNsb3dkb3ducy48L3A+YDtcblxuICAgIHRoaXMuZGVicmllZlN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWNhcmRcIj48c3BhbiBjbGFzcz1cInN0YXQtbGFiZWxcIj5EYXlzIFVzZWQ8L3NwYW4+PHNwYW4gY2xhc3M9XCJzdGF0LXZhbFwiPiR7c3RhdGUuZGF5fSAvICR7c3RhdGUubWF4RGF5c308L3NwYW4+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jYXJkXCI+PHNwYW4gY2xhc3M9XCJzdGF0LWxhYmVsXCI+U3ByaW5ncyAvIEJhc2VzIFNlY3VyZWQ8L3NwYW4+PHNwYW4gY2xhc3M9XCJzdGF0LXZhbFwiPiR7c3RhdGUuY2FwdHVyZWRTdXBwbHlJZHMubGVuZ3RofSAvIDM8L3NwYW4+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jYXJkXCI+PHNwYW4gY2xhc3M9XCJzdGF0LWxhYmVsXCI+RmluYWwgV2F0ZXIgLyBFbmR1cmFuY2U8L3NwYW4+PHNwYW4gY2xhc3M9XCJzdGF0LXZhbFwiPiR7c3RhdGUud2F0ZXJ9JSAvICR7c3RhdGUuZW5kdXJhbmNlfSU8L3NwYW4+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jYXJkXCI+PHNwYW4gY2xhc3M9XCJzdGF0LWxhYmVsXCI+QmF5ZXppZCBSaXZhbCBFbmR1cmFuY2U8L3NwYW4+PHNwYW4gY2xhc3M9XCJzdGF0LXZhbFwiPiR7c3RhdGUucml2YWxFbmR1cmFuY2V9JTwvc3Bhbj48L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5kZWJyaWVmSGlzdG9yeS5pbm5lckhUTUwgPSBgXG4gICAgICA8c3Ryb25nPjE0MDIgSGlzdG9yaWNhbCBDb21wYXJpc29uOjwvc3Ryb25nPiBJbiBKdWx5IDE0MDIsIFRpbXVyIGF2b2lkZWQgYSBkaXJlY3QgZnJvbnRhbCBjaGFyZ2UgYW5kIGluc3RlYWQgc3d1bmcgc291dGggdGhyb3VnaCBLYXlzZXJpIGFuZCBLXHUwMTMxclx1MDE1RmVoaXIgdG8gc2VjdXJlIHdhdGVyIGFuZCBzdXBwbGllcy4gQnkgY29udHJvbGxpbmcgdGhlIFx1MDBDN3VidWsgdmFsbGV5IHNwcmluZ3MgbmVhciBBbmthcmEsIFRpbXVyIGZvcmNlZCBCYXllemlkJ3MgYXJteSBpbnRvIGFuIGV4aGF1c3RpbmcgY291bnRlci1tYXJjaFx1MjAxNHByb3ZpbmcgdGhhdCA8ZW0+b3BlcmF0aW9uYWwgZ2VvZ3JhcGh5IGFuZCB3YXRlciBsb2dpc3RpY3M8L2VtPiBjYW4gZGVjaWRlIGEgY2FtcGFpZ24gYmVmb3JlIGJhdHRsZSBldmVuIGJlZ2lucy5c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Q2IsUUFBUSxFQUFFO0FBQUEsVUFDVixTQUFTLEVBQUU7QUFBQSxVQUNYLGVBQWUsRUFBRTtBQUFBLFVBQ2pCLFNBQVMsRUFBRTtBQUFBLFVBQ1gsUUFBUSxFQUFFLEdBQUcsSUFBSSxHQUFHLEdBQUcsSUFBSSxHQUFHLFFBQVEsRUFBRSxjQUFjO0FBQUEsUUFDeEQ7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLG1CQUFTLE9BQU8sSUFBSSxPQUFPLEtBQUs7QUFBQSxRQUNsQztBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVUsSUFBSTtBQUNsQixhQUFLLE1BQU0sTUFBTSxVQUFVO0FBQUEsTUFDN0I7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFVBQVUsS0FBSztBQUNuQixhQUFLLE1BQU0sT0FBTyxVQUFVO0FBQUEsTUFDOUI7QUFBQSxNQUNBLGdCQUFnQjtBQUNkLGNBQU0sa0JBQWtCO0FBQ3hCLFlBQUksY0FBYyxLQUFLO0FBQUEsTUFDekI7QUFBQSxNQUNBLFdBQVcsUUFBZ0I7QUFDekIsWUFBSSxXQUFXLE1BQU07QUFBQSxNQUN2QjtBQUFBLE1BQ0EsY0FBYyxZQUF3QixjQUF1QjtBQUMzRCxlQUFPLElBQUksY0FBYyxZQUFZLFlBQVk7QUFBQSxNQUNuRDtBQUFBLE1BQ0Esc0JBQXNCO0FBQ3BCLFlBQUksb0JBQW9CO0FBQUEsTUFDMUI7QUFBQSxNQUNBLGVBQWU7QUFDYixZQUFJLGFBQWEsSUFBSTtBQUFBLE1BQ3ZCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
