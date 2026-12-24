(() => {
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
  var LedgerAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.55,
        muteStorageKey: "silk_road_ledger_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/silk_road_bgm.mp3",
        tick: "assets/audio/sfx_tick.wav",
        silver: "assets/audio/sfx_silver.wav",
        caravan: "assets/audio/sfx_caravan.wav",
        stamp: "assets/audio/sfx_stamp.wav",
        alert: "assets/audio/sfx_alert.wav",
        fanfare: "assets/audio/sfx_fanfare.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, fadeMs: 600 });
      }
    }
    playSfx(name, jitter = 0.04) {
      this.manager.playSfx(name, { jitter });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/education.ts
  var GLOSSARY_TERMS = [
    {
      id: "pax_mongolica",
      term: "Pax Mongolica (Mongol Peace)",
      shortTag: "History \xB7 1200s\u20131300s",
      definition: "A century of relative peace and unified road policing across Eurasia that made long-distance Silk Road caravans faster, safer, and more profitable.",
      realWorldLink: "Today: International trade agreements, safe shipping lanes, and predictable customs rules help global commerce thrive."
    },
    {
      id: "ortoq",
      term: "Ortoq Merchant Loan",
      shortTag: "Credit & Investment",
      definition: "A Silk Road merchant partnership where the treasury lends silver upfront so traders can buy silk, spices, and porcelain\u2014then repays the treasury with a share of profits when caravans arrive safely.",
      realWorldLink: "Today: Small business loans and trade credit let companies buy inventory now and pay back the bank after selling their goods."
    },
    {
      id: "chao",
      term: "Chao (Paper Money)",
      shortTag: "Currency",
      definition: "Official paper treasury notes printed so merchants did not have to haul heavy bags of silver across deserts. Chao kept its value only when people trusted it could be exchanged back for real silver.",
      realWorldLink: "Today: Paper bills and digital money work because citizens trust their central bank to keep currency supply stable."
    },
    {
      id: "inflation",
      term: "Inflation",
      shortTag: "Price Stability",
      definition: "When too much paper money (chao) circulates without enough silver backing it, each note loses buying power and everyday prices rise rapidly.",
      realWorldLink: "Today: Central banks watch inflation carefully so groceries, housing, and wages stay predictable for families."
    },
    {
      id: "customs_duty",
      term: "Relay Tolls & Customs Duty",
      shortTag: "Taxation",
      definition: "Taxes collected on goods passing through Silk Road relay stations (Yam) and city gates. Moderate tolls fund public roads, but overly high tolls discourage merchants from traveling.",
      realWorldLink: "Today: Import tariffs and highway tolls raise public revenue, but setting them too high can slow down trade and raise prices."
    },
    {
      id: "protection_fee",
      term: "Caravan Protection Fee",
      shortTag: "Public Safety & Risk",
      definition: "A small security fee collected to hire mounted relay guards and desert scouts. Well-funded escorts repel bandits and unlock Safe Arrival Bonuses.",
      realWorldLink: "Today: Shipping insurance, coast guards, and cybersecurity budgets cost money upfront but prevent much larger losses."
    },
    {
      id: "redemption",
      term: "Chao Redemption Window",
      shortTag: "Convertibility",
      definition: "Scheduled months (Months 4, 8, and 12) when merchants bring paper chao notes back to the treasury to swap them for silver ingots.",
      realWorldLink: "Today: Banks must keep enough cash reserves on hand so customers can always withdraw their deposits when needed."
    },
    {
      id: "solvency",
      term: "Silver Solvency",
      shortTag: "Financial Health",
      definition: "Having enough real silver reserves in the vault to pay ongoing expenses, honor paper-note redemptions, and handle unexpected shocks.",
      realWorldLink: "Today: Families build emergency savings funds and governments maintain fiscal reserves to stay solvent during surprises."
    }
  ];
  var TUTORIAL_STEPS = [
    {
      tag: "Step 1 of 4 \xB7 Your Role",
      title: "Welcome, Treasury Superintendent (1356)",
      paragraphs: [
        "You oversee the Silk Road Treasury connecting Khanbaliq, Samarkand, Tabriz, and Caffa. Over 12 months, your goal is to grow Silk, Spice, and Porcelain trade while keeping currency stable.",
        "Watch the live map behind this ledger\u2014caravans carry your goods across Eurasia every month!"
      ],
      callout: "<strong>Goal:</strong> Finish Month 12 with high Trade Volume, low Inflation, healthy Silver Reserves, and strong Merchant Reputation to ace your Annual Audit.",
      primaryLabel: "Next: Policy Sliders",
      secondaryLabel: "Skip Tutorial"
    },
    {
      tag: "Step 2 of 4 \xB7 Policy Sliders",
      title: "Balance Three Treasury Levers",
      paragraphs: [
        "<strong>Protection Fee (0\u201320%):</strong> Pays escort guards to repel bandits. Too low invites raids; too high slows down caravans.",
        "<strong>Relay Tolls (0\u201325%):</strong> Collects customs duties for the treasury. Moderate tolls build reserves; heavy tolls scare merchants away.",
        "<strong>Ortoq Loans (0\u2013120 silver):</strong> Lends silver to merchants so they can haul more cargo\u2014repaid with +18% profit when caravans arrive safely!"
      ],
      callout: "<strong>Pro Tip:</strong> Watch the Forecast box above the Stamp button\u2014it previews your estimated trade volume and silver flow before you lock in the month.",
      primaryLabel: "Next: Silver Scales",
      secondaryLabel: "Skip Tutorial"
    },
    {
      tag: "Step 3 of 4 \xB7 Currency Balance",
      title: "Keep the Silver Scales Balanced",
      paragraphs: [
        "Merchants use paper <strong>chao</strong> notes because they are lighter than silver ingots. The <strong>Silver Scales</strong> panel shows whether your Silver Reserves back the chao in circulation.",
        "If your vault runs low on silver, the treasury prints extra chao\u2014causing <strong>Inflation</strong> to climb and prices to rise."
      ],
      callout: "<strong>Rule of Thumb:</strong> Keep Silver Backing at <strong>90% or higher</strong> to hold inflation calm and earn top Price Stability marks.",
      primaryLabel: "Next: Events & Redemptions",
      secondaryLabel: "Skip Tutorial"
    },
    {
      tag: "Step 4 of 4 \xB7 Plan Ahead",
      title: "Bandit Raids & Redemption Windows",
      paragraphs: [
        "<strong>Bandit Raids:</strong> Highway raiders periodically test your routes. Keep your Protection Fee around 7% or higher so guards repel them and earn Safe Arrival Bonuses.",
        "<strong>Chao Redemption Windows (Months 4, 8, and 12):</strong> Merchants exchange paper chao back for silver. Save silver ahead of those months so you never miss a payout!"
      ],
      callout: "<strong>Ready to Lead:</strong> Tap any <strong>?</strong> badge or click <strong>Glossary</strong> anytime for plain-language explanations.",
      primaryLabel: "Open the 1356 Ledger"
    }
  ];
  var CONCEPT_POPUPS = {
    first_ortoq: {
      tag: "New System \xB7 Ortoq Merchant Loans",
      title: "How Ortoq Credit Multiplies Trade",
      paragraphs: [
        "You just issued an <strong>Ortoq Loan</strong>! Historically, Mongol-era treasuries partnered with merchant associations by advancing silver upfront.",
        "With extra capital, merchants buy larger loads of silk, spices, and porcelain. When caravans reach their destination safely, they repay your loan plus an <strong>18% return</strong>."
      ],
      callout: "<strong>Watch the Risk:</strong> If bandits successfully raid an under-protected route, merchants lose cargo and can only repay part of their loan. Pair Ortoq loans with steady Protection Fees!",
      primaryLabel: "Got It"
    },
    first_raid_repelled: {
      tag: "Dynamic Event \xB7 Bandit Raid Repelled!",
      title: "Escort Guards Protected the Caravan",
      paragraphs: [
        "Steppe raiders attempted to ambush a caravan along the corridor, but your <strong>Caravan Protection Fee</strong> funded well-equipped relay guards who drove them off!",
        "Merchants celebrate safe roads with a <strong>Safe Arrival Bonus</strong> in extra silver and higher Reputation."
      ],
      callout: "<strong>Real-World Connection:</strong> Security and insurance cost a small fee every month, yet they protect far greater economic value when risks strike.",
      primaryLabel: "Excellent"
    },
    first_raid_suffered: {
      tag: "Dynamic Event \xB7 Bandit Raid!",
      isAlert: true,
      title: "Underfunded Escorts Suffered Losses",
      paragraphs: [
        "Raiders struck an under-protected Silk Road segment! Because your Protection Fee was low, guards could not cover every pass.",
        "Merchants lost cargo, Ortoq loan repayments fell short, and Merchant Reputation dipped."
      ],
      callout: "<strong>How to Respond:</strong> Raise your <strong>Protection Fee to at least 7\u20139%</strong> to keep escorts strong without choking off trade volume.",
      primaryLabel: "Adjust Strategy"
    },
    first_redemption_honored: {
      tag: "Monetary Event \xB7 Chao Redemption Window",
      title: "Paper Notes Redeemed for Silver!",
      paragraphs: [
        "Every four months (Months 4, 8, and 12), merchants arrive at the Treasury to redeem paper <strong>chao</strong> notes for solid silver ingots.",
        "Because you maintained strong <strong>Silver Solvency</strong>, every note was honored on the spot! Confidence in paper money surged, cooling inflation and boosting Reputation."
      ],
      callout: "<strong>Real-World Connection:</strong> Just like modern bank reserves, keeping enough liquid reserves on hand keeps financial systems calm and trustworthy.",
      primaryLabel: "Continue"
    },
    first_redemption_missed: {
      tag: "Monetary Alert \xB7 Solvency Crunch!",
      isAlert: true,
      title: "Not Enough Silver for Chao Redemption",
      paragraphs: [
        "Merchants queued at the Treasury to convert their paper <strong>chao</strong> notes into silver, but the vault did not hold enough silver to cover every claim!",
        "When people doubt paper money can be redeemed, they demand higher prices\u2014sparking an <strong>Inflation spike</strong> and a drop in Reputation."
      ],
      callout: "<strong>How to Recover:</strong> Before the next Redemption Window (Month 8 or 12), ease back on large Ortoq loans and collect moderate Relay Tolls so Silver Reserves rebuild.",
      primaryLabel: "Understood"
    },
    first_inflation_warning: {
      tag: "Economic Warning \xB7 Rising Inflation",
      isAlert: true,
      title: "Paper Money Is Outpacing Silver",
      paragraphs: [
        "Your <strong>Inflation Rate</strong> has climbed above 6.5%. That happens when the amount of paper <em>chao</em> in circulation grows faster than the silver backing it in your vault.",
        "High inflation erodes merchant trust and shrinks Silk Road trade volume."
      ],
      callout: "<strong>Fix the Scales:</strong> Raise Relay Tolls slightly or trim Ortoq Loans for a month or two so Silver Reserves catch back up to Chao notes.",
      primaryLabel: "Balance the Scales"
    }
  };

  // src/simulation.ts
  var MONTH_NAMES = [
    "Jan 1356",
    "Feb 1356",
    "Mar 1356",
    "Apr 1356",
    "May 1356",
    "Jun 1356",
    "Jul 1356",
    "Aug 1356",
    "Sep 1356",
    "Oct 1356",
    "Nov 1356",
    "Dec 1356"
  ];
  var REDEMPTION_MONTHS = [4, 8, 12];
  var RAID_MONTHS = [3, 6, 9, 11];
  var CITY_HUBS = [
    {
      id: "khanbaliq",
      name: "Khanbaliq",
      region: "Yuan Imperial Capital",
      nx: 0.755,
      ny: 0.475,
      specialty: "Silk",
      description: "Eastern terminus of the Silk Road and seat of the Great Treasury. Produces fine silk bolts and imperial blue-and-white porcelain."
    },
    {
      id: "samarkand",
      name: "Samarkand",
      region: "Transoxiana Crossroads",
      nx: 0.455,
      ny: 0.455,
      specialty: "Spices",
      description: "Central Asian oasis hub where northern steppe routes meet Indian Ocean spice caravans. Thrives on Ortoq merchant credit."
    },
    {
      id: "tabriz",
      name: "Tabriz",
      region: "Persian Caravan Exchange",
      nx: 0.285,
      ny: 0.515,
      specialty: "Porcelain",
      description: "Bustling western bazaar linking Persian artisans, Levantine buyers, and Eurasian customs houses."
    },
    {
      id: "caffa",
      name: "Caffa",
      region: "Black Sea Port",
      nx: 0.175,
      ny: 0.415,
      specialty: "Silver & Wool",
      description: "Maritime gateway to Mediterranean shipping lanes, bringing European silver bars eastward in exchange for Asian luxury goods."
    }
  ];
  var TRADE_ROUTES = [
    {
      id: "r_silk",
      from: "khanbaliq",
      to: "samarkand",
      good: "Silk",
      color: "#1b6b57",
      curveY: -0.045
    },
    {
      id: "r_spice",
      from: "samarkand",
      to: "tabriz",
      good: "Spices",
      color: "#b8862d",
      curveY: 0.048
    },
    {
      id: "r_porcelain",
      from: "tabriz",
      to: "caffa",
      good: "Porcelain",
      color: "#2c5d88",
      curveY: -0.042
    },
    {
      id: "r_express",
      from: "khanbaliq",
      to: "tabriz",
      good: "Silk",
      color: "#8f5f24",
      curveY: -0.095
    }
  ];
  function createInitialState() {
    return {
      screen: "title",
      month: 1,
      maxMonths: 12,
      silver: 400,
      chao: 360,
      inflation: 2.6,
      reputation: 66,
      score: 0,
      lives: 3,
      totalVolume: 0,
      policy: {
        protectionFee: 6,
        relayToll: 12,
        ortoqLoans: 30
      },
      lastGoods: {
        silk: 48,
        spice: 42,
        porcelain: 36,
        total: 126
      },
      raidsRepelled: 0,
      raidsSuffered: 0,
      redemptionsHonored: 0,
      redemptionsMissed: 0,
      history: [],
      seenConcepts: [],
      paused: false,
      player: { role: "Treasury Superintendent", month: 1 }
    };
  }
  function getNextRedemptionInfo(state) {
    const nextMonth = REDEMPTION_MONTHS.find((m) => m >= state.month) ?? 12;
    const estimatedSilver = Math.round(state.chao * 0.28);
    return {
      month: nextMonth,
      estimatedSilver,
      isThisMonth: nextMonth === state.month
    };
  }
  function computeGoodsVolume(policy, reputation, inflation, effectiveLoan) {
    const repFactor = 0.65 + reputation / 100 * 0.65;
    const inflationDrag = Math.max(0.45, 1 - Math.max(0, inflation - 2.5) * 0.042);
    const tollFactor = Math.max(0.35, 1.14 - policy.relayToll * 0.026);
    const protFactor = policy.protectionFee < 5 ? 0.86 + policy.protectionFee * 0.028 : Math.max(0.68, 1.05 - (policy.protectionFee - 6) * 0.015);
    const loanBoost = 1 + effectiveLoan / 120 * 0.42;
    const multiplier = repFactor * inflationDrag * tollFactor * protFactor * loanBoost;
    const silk = Math.max(10, Math.round(46 * multiplier));
    const spice = Math.max(10, Math.round(40 * multiplier));
    const porcelain = Math.max(8, Math.round(34 * multiplier));
    return {
      silk,
      spice,
      porcelain,
      total: silk + spice + porcelain
    };
  }
  function forecastNextMonth(state) {
    const { policy } = state;
    const effectiveLoan = Math.min(policy.ortoqLoans, Math.max(0, Math.round(state.silver * 0.55)));
    const goods = computeGoodsVolume(policy, state.reputation, state.inflation, effectiveLoan);
    const grossTradeValue = goods.total * 4.2;
    const tollTotal = grossTradeValue * (policy.relayToll / 100);
    const tollSilver = Math.round(tollTotal * 0.64);
    const estOrtoqReturn = Math.round(effectiveLoan * 1.18);
    const upkeepSilver = 32;
    const redemption = getNextRedemptionInfo(state);
    const redemptionHit = redemption.isThisMonth ? redemption.estimatedSilver : 0;
    const estSilverNet = tollSilver + (estOrtoqReturn - effectiveLoan) - upkeepSilver - redemptionHit;
    const escortLevel = policy.protectionFee >= 7 ? "Strong" : policy.protectionFee >= 4 ? "Moderate" : "Vulnerable";
    const tollBalance = policy.relayToll <= 7 ? "Stimulating" : policy.relayToll <= 14 ? "Balanced" : "Heavy";
    return {
      estVolume: goods.total,
      estSilverNet,
      escortLevel,
      tollBalance,
      estOrtoqReturn
    };
  }
  function advanceSimulationMonth(state) {
    const currentMonth = state.month;
    const monthLabel = MONTH_NAMES[currentMonth - 1] ?? `Month ${currentMonth}`;
    const { policy } = state;
    const ortoqIssued = Math.min(policy.ortoqLoans, Math.max(0, Math.floor(state.silver * 0.65)));
    state.silver -= ortoqIssued;
    const volume = computeGoodsVolume(policy, state.reputation, state.inflation, ortoqIssued);
    const raidOccurred = RAID_MONTHS.includes(currentMonth);
    let raidRepelled = false;
    let safeArrivalBonus = 0;
    if (raidOccurred) {
      const raidThreshold = currentMonth >= 9 ? 8 : 7;
      if (policy.protectionFee >= raidThreshold) {
        raidRepelled = true;
        state.raidsRepelled += 1;
        safeArrivalBonus = 24;
        state.reputation = clamp(state.reputation + 5, 0, 100);
      } else {
        raidRepelled = false;
        state.raidsSuffered += 1;
        volume.silk = Math.round(volume.silk * 0.74);
        volume.spice = Math.round(volume.spice * 0.74);
        volume.porcelain = Math.round(volume.porcelain * 0.74);
        volume.total = volume.silk + volume.spice + volume.porcelain;
        state.reputation = clamp(state.reputation - 9, 0, 100);
      }
    } else if (policy.protectionFee >= 6) {
      safeArrivalBonus = 10;
      state.reputation = clamp(state.reputation + 2, 0, 100);
    } else if (policy.protectionFee <= 2) {
      state.reputation = clamp(state.reputation - 2, 0, 100);
    }
    const repaymentRate = raidOccurred && !raidRepelled ? 0.6 : 1.18;
    const ortoqRepaid = Math.round(ortoqIssued * repaymentRate);
    state.silver += ortoqRepaid;
    const grossTradeValue = volume.total * 4.2;
    const totalDuty = grossTradeValue * (policy.relayToll / 100);
    const tollRevenueSilver = Math.round(totalDuty * 0.64) + safeArrivalBonus;
    const tollRevenueChao = Math.round(totalDuty * 0.36);
    state.silver += tollRevenueSilver;
    const relayStipendChao = 34;
    state.chao = Math.max(80, state.chao - Math.round(tollRevenueChao * 0.45) + relayStipendChao);
    const upkeepSilver = 32;
    if (state.silver >= upkeepSilver) {
      state.silver -= upkeepSilver;
    } else {
      const shortfall = upkeepSilver - state.silver;
      state.silver = 0;
      state.chao += Math.round(shortfall * 1.45);
    }
    if (policy.relayToll >= 18) {
      state.reputation = clamp(state.reputation - 3, 0, 100);
    } else if (policy.relayToll <= 10) {
      state.reputation = clamp(state.reputation + 1, 0, 100);
    }
    const redemptionOccurred = REDEMPTION_MONTHS.includes(currentMonth);
    let redemptionHonored = false;
    let redemptionAmount = 0;
    if (redemptionOccurred) {
      redemptionAmount = Math.round(state.chao * 0.28);
      if (state.silver >= redemptionAmount) {
        redemptionHonored = true;
        state.redemptionsHonored += 1;
        state.silver -= redemptionAmount;
        state.chao = Math.max(60, state.chao - redemptionAmount);
        state.inflation = round1(clamp(state.inflation - 1.4, 0.8, 25));
        state.reputation = clamp(state.reputation + 6, 0, 100);
      } else {
        redemptionHonored = false;
        state.redemptionsMissed += 1;
        const paid = Math.max(0, state.silver);
        state.silver = 0;
        state.chao = Math.max(80, state.chao - paid);
        state.inflation = round1(clamp(state.inflation + 4.4, 0.8, 25));
        state.reputation = clamp(state.reputation - 12, 0, 100);
      }
    }
    const backingRatio = state.silver / Math.max(1, state.chao);
    if (backingRatio >= 0.92) {
      state.inflation = round1(clamp(state.inflation - 0.5, 1, 25));
    } else if (backingRatio >= 0.72) {
      state.inflation = round1(clamp(state.inflation + 0.5, 1, 25));
    } else {
      const gap = 0.72 - backingRatio;
      state.inflation = round1(clamp(state.inflation + 1.1 + gap * 4, 1, 25));
    }
    state.silver = Math.round(state.silver);
    state.chao = Math.round(state.chao);
    state.reputation = Math.round(clamp(state.reputation, 0, 100));
    state.lastGoods = volume;
    state.totalVolume += volume.total;
    const summaryParts = [];
    if (redemptionOccurred) {
      summaryParts.push(
        redemptionHonored ? `Chao Redemption honored (${redemptionAmount} silver).` : `Solvency crunch! Missed full Chao redemption (${redemptionAmount} silver).`
      );
    }
    if (raidOccurred) {
      summaryParts.push(
        raidRepelled ? `Escorts repelled bandits (+${safeArrivalBonus} silver bonus)!` : `Bandits raided caravans\u2014cargo and loan returns fell.`
      );
    }
    if (summaryParts.length === 0) {
      summaryParts.push(
        `Moved ${volume.total} cargo units; collected ${tollRevenueSilver} silver in duties & bonuses.`
      );
    }
    const record = {
      month: currentMonth,
      monthLabel,
      volume,
      silverReserves: state.silver,
      chaoCirculation: state.chao,
      inflationRate: state.inflation,
      reputation: state.reputation,
      tollRevenueSilver,
      tollRevenueChao,
      ortoqIssued,
      ortoqRepaid,
      raidOccurred,
      raidRepelled,
      redemptionOccurred,
      redemptionHonored,
      redemptionAmount,
      summary: summaryParts.join(" ")
    };
    state.history.push(record);
    state.score = computeRunningScore(state);
    if (currentMonth >= state.maxMonths) {
      state.screen = "gameover";
    } else {
      state.month = currentMonth + 1;
      state.player.month = state.month;
    }
    return record;
  }
  function computeRunningScore(state) {
    const volumePts = Math.min(350, Math.round(state.totalVolume / 1850 * 350));
    const avgInf = state.history.length > 0 ? state.history.reduce((acc, r) => acc + r.inflationRate, 0) / state.history.length : state.inflation;
    const stabilityPts = Math.max(0, Math.min(250, Math.round(250 - Math.max(0, avgInf - 2) * 32)));
    const solvencyPts = Math.min(
      200,
      Math.round(Math.min(120, state.silver * 0.35) + state.redemptionsHonored * 28 - state.redemptionsMissed * 45)
    );
    const repPts = Math.round(state.reputation / 100 * 200);
    return Math.max(0, Math.min(1e3, volumePts + stabilityPts + Math.max(0, solvencyPts) + repPts));
  }
  function letterFromScore(pct) {
    if (pct >= 90) return "S";
    if (pct >= 78) return "A";
    if (pct >= 64) return "B";
    if (pct >= 48) return "C";
    return "D";
  }
  function buildAnnualAudit(state) {
    const score = computeRunningScore(state);
    const overallGrade = letterFromScore(score / 10);
    const avgInflation = state.history.length > 0 ? round1(state.history.reduce((s, r) => s + r.inflationRate, 0) / state.history.length) : state.inflation;
    const volPct = Math.min(100, Math.round(state.totalVolume / 1750 * 100));
    const stabPct = Math.max(0, Math.min(100, Math.round(100 - Math.max(0, avgInflation - 2) * 13)));
    const solvPct = Math.max(
      0,
      Math.min(100, Math.round((state.silver >= 260 ? 55 : state.silver / 260 * 55) + state.redemptionsHonored * 15 - state.redemptionsMissed * 25))
    );
    const repPct = state.reputation;
    const pillars = [
      {
        name: "Trade Volume",
        grade: letterFromScore(volPct),
        metric: `${state.totalVolume.toLocaleString()} units`,
        detail: "Cumulative Silk, Spice & Porcelain shipped"
      },
      {
        name: "Price Stability",
        grade: letterFromScore(stabPct),
        metric: `${avgInflation.toFixed(1)}% avg inflation`,
        detail: "Keeping paper chao backed by real silver"
      },
      {
        name: "Silver Solvency",
        grade: letterFromScore(solvPct),
        metric: `${state.silver} taels \xB7 ${state.redemptionsHonored}/3 windows`,
        detail: "Vault reserves & honored chao redemptions"
      },
      {
        name: "Merchant Reputation",
        grade: letterFromScore(repPct),
        metric: `${state.reputation}/100 \xB7 ${state.raidsRepelled} raids repelled`,
        detail: "Route safety & Pax Mongolica trust"
      }
    ];
    const lessons = [];
    if (state.redemptionsHonored === 3) {
      lessons.push(
        "Sound Reserves Build Trust: You honored all 3 Chao Redemption Windows, proving how adequate silver reserves keep paper currency stable."
      );
    } else {
      lessons.push(
        "Plan Ahead for Redemptions: Saving silver before scheduled Redemption Windows prevents sudden inflation spikes and loss of public trust."
      );
    }
    if (state.raidsRepelled >= 3) {
      lessons.push(
        "Prevention Pays Off: Steady Caravan Protection Fees funded escorts that repelled bandits and unlocked Safe Arrival Bonuses."
      );
    } else {
      lessons.push(
        "Security Protects Growth: Underfunding caravan escorts invites bandit losses that cost more than the protection fee itself."
      );
    }
    if (state.totalVolume >= 1500) {
      lessons.push(
        "Credit & Fair Tariffs Multiply Trade: Combining Ortoq merchant loans with balanced Relay Tolls kept Silk Road commerce flourishing."
      );
    } else {
      lessons.push(
        "Watch the Tariff Trade-Off: High Relay Tolls raise revenue per caravan, but lowering them slightly and issuing Ortoq loans grows total trade volume."
      );
    }
    return {
      overallGrade,
      score,
      pillars,
      lessons
    };
  }
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }
  function round1(val) {
    return Math.round(val * 10) / 10;
  }

  // src/mapRenderer.ts
  var SilkRoadMapRenderer = class {
    canvas;
    ctx;
    mapImg = new Image();
    caravanImg = new Image();
    mapReady = false;
    caravanReady = false;
    caravans = [];
    popups = [];
    nextId = 1;
    elapsed = 0;
    raidFlashTimer = 0;
    selectedCityId = null;
    width = 1280;
    height = 720;
    transform = { drawX: 0, drawY: 0, drawW: 1280, drawH: 720 };
    constructor(canvas) {
      this.canvas = canvas;
      const context = canvas.getContext("2d");
      if (!context) {
        throw new Error("Could not initialize 2D map canvas context.");
      }
      this.ctx = context;
      this.mapImg.onload = () => {
        this.mapReady = true;
        this.computeTransform();
      };
      this.mapImg.src = "assets/backgrounds/silk_road_map.png";
      this.caravanImg.onload = () => {
        this.caravanReady = true;
      };
      this.caravanImg.src = "assets/sprites/caravan_icon.png";
      this.seedCaravans();
      this.resize();
    }
    seedCaravans() {
      this.caravans = [];
      TRADE_ROUTES.forEach((route, idx) => {
        this.caravans.push({
          id: this.nextId++,
          routeId: route.id,
          good: route.good,
          progress: idx * 0.23 % 1,
          speed: 0.055 + idx * 8e-3,
          direction: 1,
          bobPhase: idx * 1.4,
          raided: false
        });
        this.caravans.push({
          id: this.nextId++,
          routeId: route.id,
          good: route.good,
          progress: (0.52 + idx * 0.19) % 1,
          speed: 0.048 + idx * 7e-3,
          direction: -1,
          bobPhase: idx * 2.1 + 1,
          raided: false
        });
      });
    }
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.max(1, Math.floor(this.width * dpr));
      this.canvas.height = Math.max(1, Math.floor(this.height * dpr));
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.computeTransform();
    }
    computeTransform() {
      const imgW = this.mapImg.naturalWidth || 2048;
      const imgH = this.mapImg.naturalHeight || 1024;
      const scale = Math.max(this.width / imgW, this.height / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const drawX = (this.width - drawW) * 0.5;
      const drawY = (this.height - drawH) * 0.5;
      this.transform = { drawX, drawY, drawW, drawH };
    }
    toScreen(nx, ny) {
      return {
        x: this.transform.drawX + nx * this.transform.drawW,
        y: this.transform.drawY + ny * this.transform.drawH
      };
    }
    setSelectedCity(cityId) {
      this.selectedCityId = cityId;
    }
    pickCity(clientX, clientY) {
      const hitRadius = 32;
      for (const hub of CITY_HUBS) {
        const pt = this.toScreen(hub.nx, hub.ny);
        const dx = clientX - pt.x;
        const dy = clientY - pt.y;
        if (dx * dx + dy * dy <= hitRadius * hitRadius) {
          return hub;
        }
      }
      return null;
    }
    spawnPopup(nx, ny, text, color = "#124c3e") {
      this.popups.push({
        id: this.nextId++,
        nx,
        ny,
        text,
        color,
        life: 0,
        maxLife: 2.3
      });
    }
    triggerMonthFeedback(raidOccurred, raidRepelled, tollSilver, redemptionOccurred, redemptionHonored) {
      if (raidOccurred && !raidRepelled) {
        this.raidFlashTimer = 1.6;
        this.spawnPopup(0.455, 0.41, "Bandit Raid! Cargo Lost", "#b03a28");
      } else if (raidOccurred && raidRepelled) {
        this.spawnPopup(0.455, 0.41, "Bandits Repelled! +Bonus", "#124c3e");
      } else {
        this.spawnPopup(0.62, 0.4, `+${tollSilver} Silver Collected`, "#124c3e");
      }
      if (redemptionOccurred) {
        this.spawnPopup(
          0.785,
          0.37,
          redemptionHonored ? "Chao Redeemed!" : "Silver Shortfall!",
          redemptionHonored ? "#1b6b57" : "#b03a28"
        );
      }
    }
    update(dt, state) {
      this.elapsed += dt;
      if (this.raidFlashTimer > 0) {
        this.raidFlashTimer = Math.max(0, this.raidFlashTimer - dt);
      }
      const volumeScale = 0.72 + Math.min(1.6, state.lastGoods.total / 150) * 0.65;
      for (const c of this.caravans) {
        c.progress += c.speed * volumeScale * dt * c.direction;
        if (c.progress > 1) {
          c.progress = 1;
          c.direction = -1;
        } else if (c.progress < 0) {
          c.progress = 0;
          c.direction = 1;
        }
      }
      for (let i = this.popups.length - 1; i >= 0; i--) {
        this.popups[i].life += dt;
        if (this.popups[i].life >= this.popups[i].maxLife) {
          this.popups.splice(i, 1);
        }
      }
    }
    render(state) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);
      if (this.mapReady) {
        ctx.drawImage(
          this.mapImg,
          this.transform.drawX,
          this.transform.drawY,
          this.transform.drawW,
          this.transform.drawH
        );
      } else {
        ctx.fillStyle = "#efe2c6";
        ctx.fillRect(0, 0, this.width, this.height);
      }
      const vignette = ctx.createRadialGradient(
        this.width * 0.5,
        this.height * 0.48,
        Math.min(this.width, this.height) * 0.25,
        this.width * 0.5,
        this.height * 0.5,
        Math.max(this.width, this.height) * 0.75
      );
      vignette.addColorStop(0, "rgba(244, 234, 213, 0.04)");
      vignette.addColorStop(1, "rgba(34, 24, 15, 0.34)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, this.width, this.height);
      const hubById = new Map(CITY_HUBS.map((h) => [h.id, h]));
      const dashOffset = -(this.elapsed * 22);
      for (const route of TRADE_ROUTES) {
        const a = hubById.get(route.from);
        const b = hubById.get(route.to);
        if (!a || !b) continue;
        const p0 = this.toScreen(a.nx, a.ny);
        const p2 = this.toScreen(b.nx, b.ny);
        const ctrl = this.toScreen((a.nx + b.nx) * 0.5, (a.ny + b.ny) * 0.5 + route.curveY);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(ctrl.x, ctrl.y, p2.x, p2.y);
        ctx.strokeStyle = "rgba(249, 241, 224, 0.72)";
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(ctrl.x, ctrl.y, p2.x, p2.y);
        ctx.strokeStyle = this.raidFlashTimer > 0 ? "#b03a28" : route.color;
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 7]);
        ctx.lineDashOffset = dashOffset;
        ctx.stroke();
        ctx.restore();
      }
      const routeById = new Map(TRADE_ROUTES.map((r) => [r.id, r]));
      for (const c of this.caravans) {
        const route = routeById.get(c.routeId);
        if (!route) continue;
        const a = hubById.get(route.from);
        const b = hubById.get(route.to);
        if (!a || !b) continue;
        const p0 = this.toScreen(a.nx, a.ny);
        const p2 = this.toScreen(b.nx, b.ny);
        const ctrl = this.toScreen((a.nx + b.nx) * 0.5, (a.ny + b.ny) * 0.5 + route.curveY);
        const t = c.progress;
        const mt = 1 - t;
        const x = mt * mt * p0.x + 2 * mt * t * ctrl.x + t * t * p2.x;
        const y = mt * mt * p0.y + 2 * mt * t * ctrl.y + t * t * p2.y;
        const dx = (2 * mt * (ctrl.x - p0.x) + 2 * t * (p2.x - ctrl.x)) * c.direction;
        const bob = Math.sin(this.elapsed * 5.2 + c.bobPhase) * 2.2;
        ctx.save();
        ctx.translate(x, y + bob - 6);
        ctx.fillStyle = "rgba(38, 28, 18, 0.25)";
        ctx.beginPath();
        ctx.ellipse(0, 14 - bob, 14, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        if (this.caravanReady) {
          const size = this.width < 680 ? 30 : 38;
          if (dx < 0) {
            ctx.scale(-1, 1);
          }
          ctx.drawImage(this.caravanImg, -size * 0.5, -size * 0.5, size, size);
        } else {
          ctx.fillStyle = route.color;
          ctx.beginPath();
          ctx.arc(0, 0, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      for (const hub of CITY_HUBS) {
        const pt = this.toScreen(hub.nx, hub.ny);
        const isSelected = this.selectedCityId === hub.id;
        const pulse = isSelected ? Math.sin(this.elapsed * 5) * 2.5 : 0;
        ctx.save();
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 11 + pulse, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? "#d8a94b" : "#f9f1e0";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = isSelected ? "#124c3e" : "#1b6b57";
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = "#b03a28";
        ctx.fill();
        ctx.font = "700 14px Spectral, Georgia, serif";
        const label = hub.name;
        const textW = ctx.measureText(label).width;
        const padX = 8;
        const boxW = textW + padX * 2;
        const boxH = 22;
        const boxX = pt.x - boxW * 0.5;
        const boxY = pt.y + 15;
        ctx.fillStyle = "rgba(249, 241, 224, 0.94)";
        ctx.strokeStyle = "rgba(74, 53, 32, 0.45)";
        ctx.lineWidth = 1.2;
        roundRect(ctx, boxX, boxY, boxW, boxH, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#261c12";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, pt.x, boxY + boxH * 0.5 + 0.5);
        ctx.restore();
      }
      for (const pop of this.popups) {
        const pt = this.toScreen(pop.nx, pop.ny);
        const progress = pop.life / pop.maxLife;
        const alpha = progress < 0.75 ? 1 : Math.max(0, (1 - progress) / 0.25);
        const riseY = progress * 34;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = "700 15px Spectral, Georgia, serif";
        const tw = ctx.measureText(pop.text).width;
        const bw = tw + 18;
        const bh = 28;
        const bx = pt.x - bw * 0.5;
        const by = pt.y - 34 - riseY;
        ctx.fillStyle = "rgba(250, 243, 226, 0.96)";
        ctx.strokeStyle = pop.color;
        ctx.lineWidth = 2;
        roundRect(ctx, bx, by, bw, bh, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pop.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(pop.text, pt.x, by + bh * 0.5);
        ctx.restore();
      }
      if (state.inflation >= 7.5) {
        ctx.save();
        ctx.fillStyle = "rgba(176, 58, 40, 0.08)";
        ctx.fillRect(0, 0, this.width, this.height);
        ctx.restore();
      }
    }
  };
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // src/main.ts
  var DEFAULT_PROFILE = {
    bestScore: 0,
    bestGrade: null,
    yearsCompleted: 0,
    tutorialCompleted: false
  };
  var SilkRoadLedgerApp = class {
    state = createInitialState();
    profile = { ...DEFAULT_PROFILE };
    map;
    audio = new LedgerAudio();
    rafId = 0;
    lastTimestamp = 0;
    // Tutorial & concept queue state
    tutorialIndex = -1;
    conceptQueue = [];
    activeConcept = null;
    // DOM References
    elTitle = mustEl("title-screen");
    elAppRoot = mustEl("app-root");
    elTitleRecord = mustEl("title-best-record");
    elDate = mustEl("hud-date");
    elKpiSilver = mustEl("kpi-silver");
    elKpiChao = mustEl("kpi-chao");
    elKpiInflation = mustEl("kpi-inflation");
    elKpiRep = mustEl("kpi-reputation");
    elValSilver = mustEl("val-silver");
    elValChao = mustEl("val-chao");
    elValInflation = mustEl("val-inflation");
    elValRep = mustEl("val-reputation");
    elRedemptionBanner = mustEl("redemption-banner");
    elEventTicker = mustEl("event-ticker");
    elCityInspector = mustEl("city-inspector");
    elCityName = mustEl("city-name");
    elCityDesc = mustEl("city-desc");
    elBackingPct = mustEl("backing-pct");
    elScalesImg = mustEl("scales-img");
    elScalesStatus = mustEl("scales-status");
    elBackingFill = mustEl("backing-fill");
    elValSilk = mustEl("val-silk");
    elValSpice = mustEl("val-spice");
    elValPorcelain = mustEl("val-porcelain");
    elSparkline = mustEl("sparkline-canvas");
    slProtection = mustEl("slider-protection");
    slToll = mustEl("slider-toll");
    slOrtoq = mustEl("slider-ortoq");
    lblProtection = mustEl("lbl-protection");
    lblToll = mustEl("lbl-toll");
    lblOrtoq = mustEl("lbl-ortoq");
    hintProtection = mustEl("hint-protection");
    hintToll = mustEl("hint-toll");
    hintOrtoq = mustEl("hint-ortoq");
    elForecast = mustEl("forecast-box");
    btnAdvance = mustEl("btn-advance");
    btnMute = mustEl("btn-mute");
    modalConcept = mustEl("modal-concept");
    elConceptTag = mustEl("concept-tag");
    elConceptTitle = mustEl("concept-title");
    elConceptBody = mustEl("concept-body");
    elConceptCallout = mustEl("concept-callout");
    elConceptDots = mustEl("concept-dots");
    btnConceptPrimary = mustEl("btn-concept-primary");
    btnConceptSecondary = mustEl("btn-concept-secondary");
    modalGlossary = mustEl("modal-glossary");
    elGlossaryList = mustEl("glossary-list");
    modalAudit = mustEl("modal-audit");
    elAuditHeadline = mustEl("audit-headline");
    elAuditScoreLine = mustEl("audit-score-line");
    elAuditOverall = mustEl("audit-overall-letter");
    elAuditGrid = mustEl("audit-grid");
    elAuditLessons = mustEl("audit-lessons");
    constructor() {
      const canvas = mustEl("map-canvas");
      this.map = new SilkRoadMapRenderer(canvas);
      this.bindEvents();
      this.renderGlossary(null);
      this.registerWindowHandle();
      void this.initAsync();
      this.startLoop();
    }
    async initAsync() {
      await Promise.all([
        this.audio.preload().catch(() => void 0),
        this.hydrateProfile(),
        document.fonts?.ready.catch(() => void 0)
      ]);
      this.updateMuteLabel();
      this.renderTitleRecord();
    }
    async hydrateProfile() {
      const raw = await loadState("silk_road_profile", DEFAULT_PROFILE);
      if (raw && typeof raw === "object") {
        this.profile = {
          bestScore: Number.isFinite(raw.bestScore) ? raw.bestScore : 0,
          bestGrade: raw.bestGrade ?? null,
          yearsCompleted: Number.isFinite(raw.yearsCompleted) ? raw.yearsCompleted : 0,
          tutorialCompleted: Boolean(raw.tutorialCompleted)
        };
      }
    }
    renderTitleRecord() {
      if (this.profile.bestGrade) {
        this.elTitleRecord.textContent = `Best Annual Audit: Grade ${this.profile.bestGrade} (${this.profile.bestScore}/1000) \xB7 Years Completed: ${this.profile.yearsCompleted}`;
      } else {
        this.elTitleRecord.textContent = "12-Month Interactive K-12 Economics Simulation";
      }
    }
    bindEvents() {
      window.addEventListener("resize", () => {
        this.map.resize();
        this.drawSparkline();
      });
      mustEl("btn-start-game").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("stamp");
        this.startGame(true);
      });
      mustEl("btn-title-glossary").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("tick");
        this.openGlossary(null);
      });
      mustEl("btn-glossary").addEventListener("click", () => {
        this.audio.playSfx("tick");
        this.openGlossary(null);
      });
      mustEl("btn-tutorial").addEventListener("click", () => {
        this.audio.playSfx("tick");
        this.openTutorial();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.toggleMute();
        this.updateMuteLabel();
      });
      const canvas = mustEl("map-canvas");
      canvas.addEventListener("pointerdown", (ev) => {
        if (this.state.screen !== "playing") return;
        const city = this.map.pickCity(ev.clientX, ev.clientY);
        if (city) {
          this.audio.playSfx("tick");
          this.map.setSelectedCity(city.id);
          this.elCityName.textContent = `${city.name} \xB7 ${city.region}`;
          this.elCityDesc.innerHTML = `<strong>Specialty:</strong> ${city.specialty}<br/>${city.description}`;
          this.elCityInspector.classList.remove("hidden");
        } else {
          this.map.setSelectedCity(null);
          this.elCityInspector.classList.add("hidden");
        }
      });
      mustEl("btn-close-city").addEventListener("click", () => {
        this.map.setSelectedCity(null);
        this.elCityInspector.classList.add("hidden");
      });
      const onSliderChange = () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("tick", 0.08);
        this.state.policy.protectionFee = Number(this.slProtection.value);
        this.state.policy.relayToll = Number(this.slToll.value);
        this.state.policy.ortoqLoans = Number(this.slOrtoq.value);
        this.syncHud();
      };
      this.slProtection.addEventListener("input", onSliderChange);
      this.slToll.addEventListener("input", onSliderChange);
      this.slOrtoq.addEventListener("input", onSliderChange);
      this.btnAdvance.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.handleAdvanceMonth();
      });
      this.btnConceptPrimary.addEventListener("click", () => {
        this.audio.playSfx("tick");
        this.advanceConceptOrTutorial();
      });
      this.btnConceptSecondary.addEventListener("click", () => {
        this.audio.playSfx("tick");
        this.skipTutorialOrDismiss();
      });
      mustEl("btn-close-glossary").addEventListener("click", () => {
        this.audio.playSfx("tick");
        this.modalGlossary.classList.add("hidden");
        this.syncModalVisibility();
      });
      document.querySelectorAll("[data-term]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          this.audio.playSfx("tick");
          this.openGlossary(el.dataset.term ?? null);
        });
      });
      mustEl("btn-audit-glossary").addEventListener("click", () => {
        this.audio.playSfx("tick");
        this.openGlossary(null);
      });
      mustEl("btn-restart").addEventListener("click", () => {
        this.audio.playSfx("stamp");
        this.restartGame();
      });
      window.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") {
          if (!this.modalGlossary.classList.contains("hidden")) {
            this.modalGlossary.classList.add("hidden");
            this.syncModalVisibility();
          }
        } else if (ev.key === "Enter" && this.state.screen === "title") {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("stamp");
          this.startGame(true);
        }
      });
    }
    startGame(showTutorialIfNew) {
      this.state = createInitialState();
      this.state.screen = "playing";
      this.elTitle.classList.add("hidden");
      this.modalAudit.classList.add("hidden");
      this.elAppRoot.style.display = "flex";
      this.syncSlidersFromState();
      this.syncHud();
      if (showTutorialIfNew && !this.profile.tutorialCompleted) {
        this.openTutorial();
      }
    }
    restartGame() {
      this.conceptQueue = [];
      this.activeConcept = null;
      this.tutorialIndex = -1;
      this.modalConcept.classList.add("hidden");
      this.startGame(false);
    }
    syncSlidersFromState() {
      this.slProtection.value = String(this.state.policy.protectionFee);
      this.slToll.value = String(this.state.policy.relayToll);
      this.slOrtoq.value = String(this.state.policy.ortoqLoans);
    }
    handleAdvanceMonth() {
      if (this.state.screen !== "playing") return null;
      const record = advanceSimulationMonth(this.state);
      if (record.raidOccurred && !record.raidRepelled) {
        this.audio.playSfx("alert");
      } else if (record.redemptionOccurred && !record.redemptionHonored) {
        this.audio.playSfx("alert");
      } else if (record.redemptionOccurred && record.redemptionHonored) {
        this.audio.playSfx("silver");
      } else {
        this.audio.playSfx("caravan");
      }
      this.map.triggerMonthFeedback(
        record.raidOccurred,
        record.raidRepelled,
        record.tollRevenueSilver,
        record.redemptionOccurred,
        record.redemptionHonored
      );
      this.elEventTicker.innerHTML = `<strong>${record.monthLabel}:</strong> ${record.summary}`;
      if (record.raidOccurred && !record.raidRepelled || record.redemptionOccurred && !record.redemptionHonored) {
        this.elEventTicker.classList.add("urgent");
      } else {
        this.elEventTicker.classList.remove("urgent");
      }
      this.syncHud();
      this.checkEducationalTriggers(record);
      if (record.month >= this.state.maxMonths) {
        this.showAnnualAudit();
      } else {
        this.flushConceptQueue();
      }
      return record;
    }
    checkEducationalTriggers(record) {
      const queueIfUnseen = (key) => {
        if (!this.state.seenConcepts.includes(key) && CONCEPT_POPUPS[key]) {
          this.state.seenConcepts.push(key);
          this.conceptQueue.push(CONCEPT_POPUPS[key]);
        }
      };
      if (record.month === 1 && record.ortoqIssued > 0) {
        queueIfUnseen("first_ortoq");
      }
      if (record.raidOccurred) {
        queueIfUnseen(record.raidRepelled ? "first_raid_repelled" : "first_raid_suffered");
      }
      if (record.redemptionOccurred) {
        queueIfUnseen(record.redemptionHonored ? "first_redemption_honored" : "first_redemption_missed");
      }
      if (record.inflationRate >= 6.5) {
        queueIfUnseen("first_inflation_warning");
      }
    }
    openTutorial() {
      this.tutorialIndex = 0;
      this.renderConceptModal(TUTORIAL_STEPS[0], true);
    }
    flushConceptQueue() {
      if (this.tutorialIndex >= 0 || this.activeConcept) return;
      const next = this.conceptQueue.shift();
      if (!next) return;
      this.activeConcept = next;
      this.renderConceptModal(next, false);
    }
    syncModalVisibility() {
      const anyModalOpen = !this.modalConcept.classList.contains("hidden") || !this.modalGlossary.classList.contains("hidden") || !this.modalAudit.classList.contains("hidden");
      if (this.state.screen === "playing" || this.state.screen === "gameover") {
        this.elAppRoot.style.display = anyModalOpen ? "none" : "flex";
      }
    }
    renderConceptModal(data, isTutorial) {
      this.elConceptTag.textContent = data.tag;
      this.elConceptTag.className = data.isAlert ? "modal-tag alert" : "modal-tag";
      this.elConceptTitle.textContent = data.title;
      this.elConceptBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join("");
      this.elConceptCallout.innerHTML = data.callout;
      this.btnConceptPrimary.textContent = data.primaryLabel;
      if (data.secondaryLabel) {
        this.btnConceptSecondary.style.display = "inline-flex";
        this.btnConceptSecondary.textContent = data.secondaryLabel;
      } else {
        this.btnConceptSecondary.style.display = "none";
      }
      this.elConceptDots.innerHTML = "";
      if (isTutorial) {
        TUTORIAL_STEPS.forEach((_, i) => {
          const dot = document.createElement("span");
          dot.className = i === this.tutorialIndex ? "step-dot active" : "step-dot";
          this.elConceptDots.appendChild(dot);
        });
      }
      this.modalConcept.classList.remove("hidden");
      this.syncModalVisibility();
    }
    advanceConceptOrTutorial() {
      if (this.tutorialIndex >= 0) {
        this.tutorialIndex += 1;
        if (this.tutorialIndex < TUTORIAL_STEPS.length) {
          this.renderConceptModal(TUTORIAL_STEPS[this.tutorialIndex], true);
        } else {
          this.tutorialIndex = -1;
          this.modalConcept.classList.add("hidden");
          this.syncModalVisibility();
          this.profile.tutorialCompleted = true;
          void saveState("silk_road_profile", this.profile);
          this.flushConceptQueue();
        }
        return;
      }
      this.activeConcept = null;
      this.modalConcept.classList.add("hidden");
      this.syncModalVisibility();
      this.flushConceptQueue();
    }
    skipTutorialOrDismiss() {
      this.tutorialIndex = -1;
      this.activeConcept = null;
      this.modalConcept.classList.add("hidden");
      this.syncModalVisibility();
      this.profile.tutorialCompleted = true;
      void saveState("silk_road_profile", this.profile);
      this.flushConceptQueue();
    }
    openGlossary(highlightId) {
      this.renderGlossary(highlightId);
      this.modalGlossary.classList.remove("hidden");
      this.syncModalVisibility();
      if (highlightId) {
        const target = this.elGlossaryList.querySelector(`[data-glossary-id="${highlightId}"]`);
        target?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    renderGlossary(highlightId) {
      this.elGlossaryList.innerHTML = GLOSSARY_TERMS.map(
        (item) => `
      <div class="glossary-item ${item.id === highlightId ? "highlighted" : ""}" data-glossary-id="${item.id}">
        <div class="glossary-term">${item.term} <span style="font-size:12px;font-weight:400;color:var(--ink-muted);">\xB7 ${item.shortTag}</span></div>
        <div class="glossary-def">${item.definition}</div>
        <div class="glossary-real"><strong>Real-World Connection:</strong> ${item.realWorldLink}</div>
      </div>`
      ).join("");
    }
    showAnnualAudit() {
      this.audio.playSfx("fanfare");
      this.modalConcept.classList.add("hidden");
      const report = buildAnnualAudit(this.state);
      this.elAuditHeadline.textContent = report.overallGrade === "S" || report.overallGrade === "A" ? "Master of the Silk Road Treasury" : report.overallGrade === "B" ? "Steady Pax Mongolica Steward" : "Turbulent Year on the Steppe";
      this.elAuditScoreLine.textContent = `Final Treasury Score: ${report.score} / 1000 \xB7 Total Cargo: ${this.state.totalVolume.toLocaleString()} units`;
      this.elAuditOverall.textContent = report.overallGrade;
      this.elAuditGrid.innerHTML = report.pillars.map((p) => {
        const cls = p.grade === "S" || p.grade === "A" ? "" : p.grade === "B" ? "mid" : "low";
        return `
        <div class="audit-pillar">
          <div>
            <div style="font-weight:700;font-size:15px;">${p.name}</div>
            <div style="font-size:13px;color:var(--jade-dark);font-weight:700;">${p.metric}</div>
            <div style="font-size:12px;color:var(--ink-muted);">${p.detail}</div>
          </div>
          <div class="pillar-grade ${cls}">${p.grade}</div>
        </div>`;
      }).join("");
      this.elAuditLessons.innerHTML = report.lessons.map((l) => `<li>${l}</li>`).join("");
      this.modalAudit.classList.remove("hidden");
      this.syncModalVisibility();
      this.profile.yearsCompleted += 1;
      if (report.score > this.profile.bestScore) {
        this.profile.bestScore = report.score;
        this.profile.bestGrade = report.overallGrade;
      }
      this.renderTitleRecord();
      void saveState("silk_road_profile", this.profile);
    }
    syncHud() {
      const s = this.state;
      const monthLabel = MONTH_NAMES[s.month - 1] ?? `Month ${s.month}`;
      this.elDate.textContent = `Month ${s.month} of ${s.maxMonths} \xB7 ${monthLabel}`;
      this.elValSilver.textContent = `${s.silver} taels`;
      this.elValChao.textContent = `${s.chao} notes`;
      this.elValInflation.textContent = `${s.inflation.toFixed(1)}%`;
      this.elValRep.textContent = `${s.reputation} / 100`;
      const backing = Math.round(s.silver / Math.max(1, s.chao) * 100);
      this.elKpiSilver.className = `kpi-chip ${backing >= 90 ? "good" : backing >= 65 ? "warn" : "danger"}`;
      this.elKpiChao.className = "kpi-chip";
      this.elKpiInflation.className = `kpi-chip ${s.inflation <= 3.5 ? "good" : s.inflation <= 6.5 ? "warn" : "danger"}`;
      this.elKpiRep.className = `kpi-chip ${s.reputation >= 65 ? "good" : s.reputation >= 45 ? "warn" : "danger"}`;
      this.elBackingPct.textContent = `${backing}% Backed`;
      const fillW = Math.max(8, Math.min(100, Math.round(backing / 130 * 100)));
      this.elBackingFill.style.width = `${fillW}%`;
      this.elBackingFill.style.background = backing >= 90 ? "var(--jade)" : backing >= 65 ? "var(--gold)" : "var(--vermilion)";
      const tiltDeg = Math.max(-10, Math.min(10, (100 - backing) * 0.16));
      this.elScalesImg.style.transform = `rotate(${tiltDeg.toFixed(1)}deg)`;
      this.elScalesStatus.textContent = backing >= 95 ? "Sound Silver Backing" : backing >= 72 ? "Slight Chao Pressure" : "Inflation Risk!";
      this.elScalesStatus.style.color = backing >= 95 ? "var(--jade-dark)" : backing >= 72 ? "#9c6514" : "var(--vermilion)";
      this.elValSilk.textContent = String(s.lastGoods.silk);
      this.elValSpice.textContent = String(s.lastGoods.spice);
      this.elValPorcelain.textContent = String(s.lastGoods.porcelain);
      const red = getNextRedemptionInfo(s);
      if (red.isThisMonth) {
        this.elRedemptionBanner.classList.add("urgent");
        this.elRedemptionBanner.innerHTML = `<strong>Chao Redemption THIS Month!</strong> Need ~<strong>${red.estimatedSilver}</strong> silver (Vault: ${s.silver})`;
      } else {
        this.elRedemptionBanner.classList.remove("urgent");
        this.elRedemptionBanner.innerHTML = `<strong>Next Chao Redemption:</strong> Month ${red.month} (~${red.estimatedSilver} silver needed)`;
      }
      const fc = forecastNextMonth(s);
      this.lblProtection.textContent = `${s.policy.protectionFee}%`;
      this.lblToll.textContent = `${s.policy.relayToll}%`;
      this.lblOrtoq.textContent = `${s.policy.ortoqLoans} silver`;
      this.hintProtection.innerHTML = `Escort Readiness: <strong>${fc.escortLevel}</strong> \xB7 ${fc.escortLevel === "Strong" ? "Repels bandits" : fc.escortLevel === "Moderate" ? "Partial cover" : "High raid risk"}`;
      this.hintToll.innerHTML = `Tariff Pace: <strong>${fc.tollBalance}</strong> \xB7 Duties collect Silver &amp; Chao`;
      this.hintOrtoq.innerHTML = s.policy.ortoqLoans > 0 ? `Boosts cargo \xB7 Repays ~<strong>${fc.estOrtoqReturn}</strong> silver if safe` : "No merchant credit issued this month";
      const sign = fc.estSilverNet >= 0 ? "+" : "";
      this.elForecast.innerHTML = `Est. Volume: <strong>${fc.estVolume}</strong> \xB7 Net Silver: <strong>${sign}${fc.estSilverNet}</strong>`;
      this.btnAdvance.innerHTML = s.month === s.maxMonths ? "Final Audit (Month 12) &rarr;" : `Stamp Month ${s.month} &rarr;`;
      this.drawSparkline();
    }
    drawSparkline() {
      const canvas = this.elSparkline;
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);
      const hist = this.state.history;
      if (hist.length === 0) {
        ctx.fillStyle = "#7c6850";
        ctx.font = "11px Spectral, Georgia, serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("Trade & Inflation trend appears here", rect.width * 0.5, rect.height * 0.5);
        return;
      }
      const padX = 8;
      const padY = 6;
      const w = rect.width - padX * 2;
      const h = rect.height - padY * 2;
      const drawSeries = (vals, maxVal, color) => {
        ctx.beginPath();
        vals.forEach((v, idx) => {
          const x = padX + (hist.length === 1 ? w * 0.5 : idx / (hist.length - 1) * w);
          const y = padY + h - Math.min(1, v / maxVal) * h;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
      };
      drawSeries(
        hist.map((r) => r.volume.total),
        220,
        "#1b6b57"
      );
      drawSeries(
        hist.map((r) => r.inflationRate),
        15,
        "#b03a28"
      );
    }
    updateMuteLabel() {
      this.btnMute.textContent = this.audio.isMuted() ? "Sound: Off" : "Sound: On";
    }
    startLoop() {
      this.lastTimestamp = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, Math.max(1e-3, (now - this.lastTimestamp) / 1e3));
        this.lastTimestamp = now;
        if (!this.state.paused) {
          this.map.update(dt, this.state);
        }
        this.map.render(this.state);
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }
    registerWindowHandle() {
      const handle = {
        get state() {
          return appStateRef.state;
        },
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds * 60));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            this.map.update(dt, this.state);
          }
          this.map.render(this.state);
        },
        advanceMonth: () => this.handleAdvanceMonth(),
        setPolicy: (partial) => {
          this.state.policy = { ...this.state.policy, ...partial };
          this.syncSlidersFromState();
          this.syncHud();
        },
        start: () => this.startGame(false),
        restart: () => this.restartGame(),
        pause: () => {
          this.state.paused = true;
        },
        resume: () => {
          this.state.paused = false;
        }
      };
      const appStateRef = this;
      window.game = handle;
    }
  };
  function mustEl(id) {
    const el = document.getElementById(id);
    if (!el) {
      throw new Error(`Missing required DOM element #${id}`);
    }
    return el;
  }
  new SilkRoadLedgerApp();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvZWR1Y2F0aW9uLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy9tYXBSZW5kZXJlci50cyIsICIuLi9zcmMvbWFpbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgTGVkZ2VyQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjU1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzaWxrX3JvYWRfbGVkZ2VyX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNTUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL3NpbGtfcm9hZF9iZ20ubXAzJyxcbiAgICAgIHRpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3RpY2sud2F2JyxcbiAgICAgIHNpbHZlcjogJ2Fzc2V0cy9hdWRpby9zZnhfc2lsdmVyLndhdicsXG4gICAgICBjYXJhdmFuOiAnYXNzZXRzL2F1ZGlvL3NmeF9jYXJhdmFuLndhdicsXG4gICAgICBzdGFtcDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhbXAud2F2JyxcbiAgICAgIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGVydC53YXYnLFxuICAgICAgZmFuZmFyZTogJ2Fzc2V0cy9hdWRpby9zZnhfZmFuZmFyZS53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KG5hbWU6ICd0aWNrJyB8ICdzaWx2ZXInIHwgJ2NhcmF2YW4nIHwgJ3N0YW1wJyB8ICdhbGVydCcgfCAnZmFuZmFyZScsIGppdHRlciA9IDAuMDQpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeChuYW1lLCB7IGppdHRlciB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgQ29uY2VwdE1vZGFsRGF0YSwgR2xvc3NhcnlUZXJtIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHTE9TU0FSWV9URVJNUzogR2xvc3NhcnlUZXJtW10gPSBbXG4gIHtcbiAgICBpZDogJ3BheF9tb25nb2xpY2EnLFxuICAgIHRlcm06ICdQYXggTW9uZ29saWNhIChNb25nb2wgUGVhY2UpJyxcbiAgICBzaG9ydFRhZzogJ0hpc3RvcnkgXHUwMEI3IDEyMDBzXHUyMDEzMTMwMHMnLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBjZW50dXJ5IG9mIHJlbGF0aXZlIHBlYWNlIGFuZCB1bmlmaWVkIHJvYWQgcG9saWNpbmcgYWNyb3NzIEV1cmFzaWEgdGhhdCBtYWRlIGxvbmctZGlzdGFuY2UgU2lsayBSb2FkIGNhcmF2YW5zIGZhc3Rlciwgc2FmZXIsIGFuZCBtb3JlIHByb2ZpdGFibGUuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1RvZGF5OiBJbnRlcm5hdGlvbmFsIHRyYWRlIGFncmVlbWVudHMsIHNhZmUgc2hpcHBpbmcgbGFuZXMsIGFuZCBwcmVkaWN0YWJsZSBjdXN0b21zIHJ1bGVzIGhlbHAgZ2xvYmFsIGNvbW1lcmNlIHRocml2ZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvcnRvcScsXG4gICAgdGVybTogJ09ydG9xIE1lcmNoYW50IExvYW4nLFxuICAgIHNob3J0VGFnOiAnQ3JlZGl0ICYgSW52ZXN0bWVudCcsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBIFNpbGsgUm9hZCBtZXJjaGFudCBwYXJ0bmVyc2hpcCB3aGVyZSB0aGUgdHJlYXN1cnkgbGVuZHMgc2lsdmVyIHVwZnJvbnQgc28gdHJhZGVycyBjYW4gYnV5IHNpbGssIHNwaWNlcywgYW5kIHBvcmNlbGFpblx1MjAxNHRoZW4gcmVwYXlzIHRoZSB0cmVhc3VyeSB3aXRoIGEgc2hhcmUgb2YgcHJvZml0cyB3aGVuIGNhcmF2YW5zIGFycml2ZSBzYWZlbHkuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1RvZGF5OiBTbWFsbCBidXNpbmVzcyBsb2FucyBhbmQgdHJhZGUgY3JlZGl0IGxldCBjb21wYW5pZXMgYnV5IGludmVudG9yeSBub3cgYW5kIHBheSBiYWNrIHRoZSBiYW5rIGFmdGVyIHNlbGxpbmcgdGhlaXIgZ29vZHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2hhbycsXG4gICAgdGVybTogJ0NoYW8gKFBhcGVyIE1vbmV5KScsXG4gICAgc2hvcnRUYWc6ICdDdXJyZW5jeScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdPZmZpY2lhbCBwYXBlciB0cmVhc3VyeSBub3RlcyBwcmludGVkIHNvIG1lcmNoYW50cyBkaWQgbm90IGhhdmUgdG8gaGF1bCBoZWF2eSBiYWdzIG9mIHNpbHZlciBhY3Jvc3MgZGVzZXJ0cy4gQ2hhbyBrZXB0IGl0cyB2YWx1ZSBvbmx5IHdoZW4gcGVvcGxlIHRydXN0ZWQgaXQgY291bGQgYmUgZXhjaGFuZ2VkIGJhY2sgZm9yIHJlYWwgc2lsdmVyLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdUb2RheTogUGFwZXIgYmlsbHMgYW5kIGRpZ2l0YWwgbW9uZXkgd29yayBiZWNhdXNlIGNpdGl6ZW5zIHRydXN0IHRoZWlyIGNlbnRyYWwgYmFuayB0byBrZWVwIGN1cnJlbmN5IHN1cHBseSBzdGFibGUuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnaW5mbGF0aW9uJyxcbiAgICB0ZXJtOiAnSW5mbGF0aW9uJyxcbiAgICBzaG9ydFRhZzogJ1ByaWNlIFN0YWJpbGl0eScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdXaGVuIHRvbyBtdWNoIHBhcGVyIG1vbmV5IChjaGFvKSBjaXJjdWxhdGVzIHdpdGhvdXQgZW5vdWdoIHNpbHZlciBiYWNraW5nIGl0LCBlYWNoIG5vdGUgbG9zZXMgYnV5aW5nIHBvd2VyIGFuZCBldmVyeWRheSBwcmljZXMgcmlzZSByYXBpZGx5LicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdUb2RheTogQ2VudHJhbCBiYW5rcyB3YXRjaCBpbmZsYXRpb24gY2FyZWZ1bGx5IHNvIGdyb2NlcmllcywgaG91c2luZywgYW5kIHdhZ2VzIHN0YXkgcHJlZGljdGFibGUgZm9yIGZhbWlsaWVzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2N1c3RvbXNfZHV0eScsXG4gICAgdGVybTogJ1JlbGF5IFRvbGxzICYgQ3VzdG9tcyBEdXR5JyxcbiAgICBzaG9ydFRhZzogJ1RheGF0aW9uJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1RheGVzIGNvbGxlY3RlZCBvbiBnb29kcyBwYXNzaW5nIHRocm91Z2ggU2lsayBSb2FkIHJlbGF5IHN0YXRpb25zIChZYW0pIGFuZCBjaXR5IGdhdGVzLiBNb2RlcmF0ZSB0b2xscyBmdW5kIHB1YmxpYyByb2FkcywgYnV0IG92ZXJseSBoaWdoIHRvbGxzIGRpc2NvdXJhZ2UgbWVyY2hhbnRzIGZyb20gdHJhdmVsaW5nLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdUb2RheTogSW1wb3J0IHRhcmlmZnMgYW5kIGhpZ2h3YXkgdG9sbHMgcmFpc2UgcHVibGljIHJldmVudWUsIGJ1dCBzZXR0aW5nIHRoZW0gdG9vIGhpZ2ggY2FuIHNsb3cgZG93biB0cmFkZSBhbmQgcmFpc2UgcHJpY2VzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Byb3RlY3Rpb25fZmVlJyxcbiAgICB0ZXJtOiAnQ2FyYXZhbiBQcm90ZWN0aW9uIEZlZScsXG4gICAgc2hvcnRUYWc6ICdQdWJsaWMgU2FmZXR5ICYgUmlzaycsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBIHNtYWxsIHNlY3VyaXR5IGZlZSBjb2xsZWN0ZWQgdG8gaGlyZSBtb3VudGVkIHJlbGF5IGd1YXJkcyBhbmQgZGVzZXJ0IHNjb3V0cy4gV2VsbC1mdW5kZWQgZXNjb3J0cyByZXBlbCBiYW5kaXRzIGFuZCB1bmxvY2sgU2FmZSBBcnJpdmFsIEJvbnVzZXMuJyxcbiAgICByZWFsV29ybGRMaW5rOlxuICAgICAgJ1RvZGF5OiBTaGlwcGluZyBpbnN1cmFuY2UsIGNvYXN0IGd1YXJkcywgYW5kIGN5YmVyc2VjdXJpdHkgYnVkZ2V0cyBjb3N0IG1vbmV5IHVwZnJvbnQgYnV0IHByZXZlbnQgbXVjaCBsYXJnZXIgbG9zc2VzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JlZGVtcHRpb24nLFxuICAgIHRlcm06ICdDaGFvIFJlZGVtcHRpb24gV2luZG93JyxcbiAgICBzaG9ydFRhZzogJ0NvbnZlcnRpYmlsaXR5JyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1NjaGVkdWxlZCBtb250aHMgKE1vbnRocyA0LCA4LCBhbmQgMTIpIHdoZW4gbWVyY2hhbnRzIGJyaW5nIHBhcGVyIGNoYW8gbm90ZXMgYmFjayB0byB0aGUgdHJlYXN1cnkgdG8gc3dhcCB0aGVtIGZvciBzaWx2ZXIgaW5nb3RzLicsXG4gICAgcmVhbFdvcmxkTGluazpcbiAgICAgICdUb2RheTogQmFua3MgbXVzdCBrZWVwIGVub3VnaCBjYXNoIHJlc2VydmVzIG9uIGhhbmQgc28gY3VzdG9tZXJzIGNhbiBhbHdheXMgd2l0aGRyYXcgdGhlaXIgZGVwb3NpdHMgd2hlbiBuZWVkZWQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc29sdmVuY3knLFxuICAgIHRlcm06ICdTaWx2ZXIgU29sdmVuY3knLFxuICAgIHNob3J0VGFnOiAnRmluYW5jaWFsIEhlYWx0aCcsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdIYXZpbmcgZW5vdWdoIHJlYWwgc2lsdmVyIHJlc2VydmVzIGluIHRoZSB2YXVsdCB0byBwYXkgb25nb2luZyBleHBlbnNlcywgaG9ub3IgcGFwZXItbm90ZSByZWRlbXB0aW9ucywgYW5kIGhhbmRsZSB1bmV4cGVjdGVkIHNob2Nrcy4nLFxuICAgIHJlYWxXb3JsZExpbms6XG4gICAgICAnVG9kYXk6IEZhbWlsaWVzIGJ1aWxkIGVtZXJnZW5jeSBzYXZpbmdzIGZ1bmRzIGFuZCBnb3Zlcm5tZW50cyBtYWludGFpbiBmaXNjYWwgcmVzZXJ2ZXMgdG8gc3RheSBzb2x2ZW50IGR1cmluZyBzdXJwcmlzZXMuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBUVVRPUklBTF9TVEVQUzogQ29uY2VwdE1vZGFsRGF0YVtdID0gW1xuICB7XG4gICAgdGFnOiAnU3RlcCAxIG9mIDQgXHUwMEI3IFlvdXIgUm9sZScsXG4gICAgdGl0bGU6ICdXZWxjb21lLCBUcmVhc3VyeSBTdXBlcmludGVuZGVudCAoMTM1NiknLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdZb3Ugb3ZlcnNlZSB0aGUgU2lsayBSb2FkIFRyZWFzdXJ5IGNvbm5lY3RpbmcgS2hhbmJhbGlxLCBTYW1hcmthbmQsIFRhYnJpeiwgYW5kIENhZmZhLiBPdmVyIDEyIG1vbnRocywgeW91ciBnb2FsIGlzIHRvIGdyb3cgU2lsaywgU3BpY2UsIGFuZCBQb3JjZWxhaW4gdHJhZGUgd2hpbGUga2VlcGluZyBjdXJyZW5jeSBzdGFibGUuJyxcbiAgICAgICdXYXRjaCB0aGUgbGl2ZSBtYXAgYmVoaW5kIHRoaXMgbGVkZ2VyXHUyMDE0Y2FyYXZhbnMgY2FycnkgeW91ciBnb29kcyBhY3Jvc3MgRXVyYXNpYSBldmVyeSBtb250aCEnLFxuICAgIF0sXG4gICAgY2FsbG91dDpcbiAgICAgICc8c3Ryb25nPkdvYWw6PC9zdHJvbmc+IEZpbmlzaCBNb250aCAxMiB3aXRoIGhpZ2ggVHJhZGUgVm9sdW1lLCBsb3cgSW5mbGF0aW9uLCBoZWFsdGh5IFNpbHZlciBSZXNlcnZlcywgYW5kIHN0cm9uZyBNZXJjaGFudCBSZXB1dGF0aW9uIHRvIGFjZSB5b3VyIEFubnVhbCBBdWRpdC4nLFxuICAgIHByaW1hcnlMYWJlbDogJ05leHQ6IFBvbGljeSBTbGlkZXJzJyxcbiAgICBzZWNvbmRhcnlMYWJlbDogJ1NraXAgVHV0b3JpYWwnLFxuICB9LFxuICB7XG4gICAgdGFnOiAnU3RlcCAyIG9mIDQgXHUwMEI3IFBvbGljeSBTbGlkZXJzJyxcbiAgICB0aXRsZTogJ0JhbGFuY2UgVGhyZWUgVHJlYXN1cnkgTGV2ZXJzJyxcbiAgICBwYXJhZ3JhcGhzOiBbXG4gICAgICAnPHN0cm9uZz5Qcm90ZWN0aW9uIEZlZSAoMFx1MjAxMzIwJSk6PC9zdHJvbmc+IFBheXMgZXNjb3J0IGd1YXJkcyB0byByZXBlbCBiYW5kaXRzLiBUb28gbG93IGludml0ZXMgcmFpZHM7IHRvbyBoaWdoIHNsb3dzIGRvd24gY2FyYXZhbnMuJyxcbiAgICAgICc8c3Ryb25nPlJlbGF5IFRvbGxzICgwXHUyMDEzMjUlKTo8L3N0cm9uZz4gQ29sbGVjdHMgY3VzdG9tcyBkdXRpZXMgZm9yIHRoZSB0cmVhc3VyeS4gTW9kZXJhdGUgdG9sbHMgYnVpbGQgcmVzZXJ2ZXM7IGhlYXZ5IHRvbGxzIHNjYXJlIG1lcmNoYW50cyBhd2F5LicsXG4gICAgICAnPHN0cm9uZz5PcnRvcSBMb2FucyAoMFx1MjAxMzEyMCBzaWx2ZXIpOjwvc3Ryb25nPiBMZW5kcyBzaWx2ZXIgdG8gbWVyY2hhbnRzIHNvIHRoZXkgY2FuIGhhdWwgbW9yZSBjYXJnb1x1MjAxNHJlcGFpZCB3aXRoICsxOCUgcHJvZml0IHdoZW4gY2FyYXZhbnMgYXJyaXZlIHNhZmVseSEnLFxuICAgIF0sXG4gICAgY2FsbG91dDpcbiAgICAgICc8c3Ryb25nPlBybyBUaXA6PC9zdHJvbmc+IFdhdGNoIHRoZSBGb3JlY2FzdCBib3ggYWJvdmUgdGhlIFN0YW1wIGJ1dHRvblx1MjAxNGl0IHByZXZpZXdzIHlvdXIgZXN0aW1hdGVkIHRyYWRlIHZvbHVtZSBhbmQgc2lsdmVyIGZsb3cgYmVmb3JlIHlvdSBsb2NrIGluIHRoZSBtb250aC4nLFxuICAgIHByaW1hcnlMYWJlbDogJ05leHQ6IFNpbHZlciBTY2FsZXMnLFxuICAgIHNlY29uZGFyeUxhYmVsOiAnU2tpcCBUdXRvcmlhbCcsXG4gIH0sXG4gIHtcbiAgICB0YWc6ICdTdGVwIDMgb2YgNCBcdTAwQjcgQ3VycmVuY3kgQmFsYW5jZScsXG4gICAgdGl0bGU6ICdLZWVwIHRoZSBTaWx2ZXIgU2NhbGVzIEJhbGFuY2VkJyxcbiAgICBwYXJhZ3JhcGhzOiBbXG4gICAgICAnTWVyY2hhbnRzIHVzZSBwYXBlciA8c3Ryb25nPmNoYW88L3N0cm9uZz4gbm90ZXMgYmVjYXVzZSB0aGV5IGFyZSBsaWdodGVyIHRoYW4gc2lsdmVyIGluZ290cy4gVGhlIDxzdHJvbmc+U2lsdmVyIFNjYWxlczwvc3Ryb25nPiBwYW5lbCBzaG93cyB3aGV0aGVyIHlvdXIgU2lsdmVyIFJlc2VydmVzIGJhY2sgdGhlIGNoYW8gaW4gY2lyY3VsYXRpb24uJyxcbiAgICAgICdJZiB5b3VyIHZhdWx0IHJ1bnMgbG93IG9uIHNpbHZlciwgdGhlIHRyZWFzdXJ5IHByaW50cyBleHRyYSBjaGFvXHUyMDE0Y2F1c2luZyA8c3Ryb25nPkluZmxhdGlvbjwvc3Ryb25nPiB0byBjbGltYiBhbmQgcHJpY2VzIHRvIHJpc2UuJyxcbiAgICBdLFxuICAgIGNhbGxvdXQ6XG4gICAgICAnPHN0cm9uZz5SdWxlIG9mIFRodW1iOjwvc3Ryb25nPiBLZWVwIFNpbHZlciBCYWNraW5nIGF0IDxzdHJvbmc+OTAlIG9yIGhpZ2hlcjwvc3Ryb25nPiB0byBob2xkIGluZmxhdGlvbiBjYWxtIGFuZCBlYXJuIHRvcCBQcmljZSBTdGFiaWxpdHkgbWFya3MuJyxcbiAgICBwcmltYXJ5TGFiZWw6ICdOZXh0OiBFdmVudHMgJiBSZWRlbXB0aW9ucycsXG4gICAgc2Vjb25kYXJ5TGFiZWw6ICdTa2lwIFR1dG9yaWFsJyxcbiAgfSxcbiAge1xuICAgIHRhZzogJ1N0ZXAgNCBvZiA0IFx1MDBCNyBQbGFuIEFoZWFkJyxcbiAgICB0aXRsZTogJ0JhbmRpdCBSYWlkcyAmIFJlZGVtcHRpb24gV2luZG93cycsXG4gICAgcGFyYWdyYXBoczogW1xuICAgICAgJzxzdHJvbmc+QmFuZGl0IFJhaWRzOjwvc3Ryb25nPiBIaWdod2F5IHJhaWRlcnMgcGVyaW9kaWNhbGx5IHRlc3QgeW91ciByb3V0ZXMuIEtlZXAgeW91ciBQcm90ZWN0aW9uIEZlZSBhcm91bmQgNyUgb3IgaGlnaGVyIHNvIGd1YXJkcyByZXBlbCB0aGVtIGFuZCBlYXJuIFNhZmUgQXJyaXZhbCBCb251c2VzLicsXG4gICAgICAnPHN0cm9uZz5DaGFvIFJlZGVtcHRpb24gV2luZG93cyAoTW9udGhzIDQsIDgsIGFuZCAxMik6PC9zdHJvbmc+IE1lcmNoYW50cyBleGNoYW5nZSBwYXBlciBjaGFvIGJhY2sgZm9yIHNpbHZlci4gU2F2ZSBzaWx2ZXIgYWhlYWQgb2YgdGhvc2UgbW9udGhzIHNvIHlvdSBuZXZlciBtaXNzIGEgcGF5b3V0IScsXG4gICAgXSxcbiAgICBjYWxsb3V0OlxuICAgICAgJzxzdHJvbmc+UmVhZHkgdG8gTGVhZDo8L3N0cm9uZz4gVGFwIGFueSA8c3Ryb25nPj88L3N0cm9uZz4gYmFkZ2Ugb3IgY2xpY2sgPHN0cm9uZz5HbG9zc2FyeTwvc3Ryb25nPiBhbnl0aW1lIGZvciBwbGFpbi1sYW5ndWFnZSBleHBsYW5hdGlvbnMuJyxcbiAgICBwcmltYXJ5TGFiZWw6ICdPcGVuIHRoZSAxMzU2IExlZGdlcicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgQ09OQ0VQVF9QT1BVUFM6IFJlY29yZDxzdHJpbmcsIENvbmNlcHRNb2RhbERhdGE+ID0ge1xuICBmaXJzdF9vcnRvcToge1xuICAgIHRhZzogJ05ldyBTeXN0ZW0gXHUwMEI3IE9ydG9xIE1lcmNoYW50IExvYW5zJyxcbiAgICB0aXRsZTogJ0hvdyBPcnRvcSBDcmVkaXQgTXVsdGlwbGllcyBUcmFkZScsXG4gICAgcGFyYWdyYXBoczogW1xuICAgICAgJ1lvdSBqdXN0IGlzc3VlZCBhbiA8c3Ryb25nPk9ydG9xIExvYW48L3N0cm9uZz4hIEhpc3RvcmljYWxseSwgTW9uZ29sLWVyYSB0cmVhc3VyaWVzIHBhcnRuZXJlZCB3aXRoIG1lcmNoYW50IGFzc29jaWF0aW9ucyBieSBhZHZhbmNpbmcgc2lsdmVyIHVwZnJvbnQuJyxcbiAgICAgICdXaXRoIGV4dHJhIGNhcGl0YWwsIG1lcmNoYW50cyBidXkgbGFyZ2VyIGxvYWRzIG9mIHNpbGssIHNwaWNlcywgYW5kIHBvcmNlbGFpbi4gV2hlbiBjYXJhdmFucyByZWFjaCB0aGVpciBkZXN0aW5hdGlvbiBzYWZlbHksIHRoZXkgcmVwYXkgeW91ciBsb2FuIHBsdXMgYW4gPHN0cm9uZz4xOCUgcmV0dXJuPC9zdHJvbmc+LicsXG4gICAgXSxcbiAgICBjYWxsb3V0OlxuICAgICAgJzxzdHJvbmc+V2F0Y2ggdGhlIFJpc2s6PC9zdHJvbmc+IElmIGJhbmRpdHMgc3VjY2Vzc2Z1bGx5IHJhaWQgYW4gdW5kZXItcHJvdGVjdGVkIHJvdXRlLCBtZXJjaGFudHMgbG9zZSBjYXJnbyBhbmQgY2FuIG9ubHkgcmVwYXkgcGFydCBvZiB0aGVpciBsb2FuLiBQYWlyIE9ydG9xIGxvYW5zIHdpdGggc3RlYWR5IFByb3RlY3Rpb24gRmVlcyEnLFxuICAgIHByaW1hcnlMYWJlbDogJ0dvdCBJdCcsXG4gIH0sXG4gIGZpcnN0X3JhaWRfcmVwZWxsZWQ6IHtcbiAgICB0YWc6ICdEeW5hbWljIEV2ZW50IFx1MDBCNyBCYW5kaXQgUmFpZCBSZXBlbGxlZCEnLFxuICAgIHRpdGxlOiAnRXNjb3J0IEd1YXJkcyBQcm90ZWN0ZWQgdGhlIENhcmF2YW4nLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdTdGVwcGUgcmFpZGVycyBhdHRlbXB0ZWQgdG8gYW1idXNoIGEgY2FyYXZhbiBhbG9uZyB0aGUgY29ycmlkb3IsIGJ1dCB5b3VyIDxzdHJvbmc+Q2FyYXZhbiBQcm90ZWN0aW9uIEZlZTwvc3Ryb25nPiBmdW5kZWQgd2VsbC1lcXVpcHBlZCByZWxheSBndWFyZHMgd2hvIGRyb3ZlIHRoZW0gb2ZmIScsXG4gICAgICAnTWVyY2hhbnRzIGNlbGVicmF0ZSBzYWZlIHJvYWRzIHdpdGggYSA8c3Ryb25nPlNhZmUgQXJyaXZhbCBCb251czwvc3Ryb25nPiBpbiBleHRyYSBzaWx2ZXIgYW5kIGhpZ2hlciBSZXB1dGF0aW9uLicsXG4gICAgXSxcbiAgICBjYWxsb3V0OlxuICAgICAgJzxzdHJvbmc+UmVhbC1Xb3JsZCBDb25uZWN0aW9uOjwvc3Ryb25nPiBTZWN1cml0eSBhbmQgaW5zdXJhbmNlIGNvc3QgYSBzbWFsbCBmZWUgZXZlcnkgbW9udGgsIHlldCB0aGV5IHByb3RlY3QgZmFyIGdyZWF0ZXIgZWNvbm9taWMgdmFsdWUgd2hlbiByaXNrcyBzdHJpa2UuJyxcbiAgICBwcmltYXJ5TGFiZWw6ICdFeGNlbGxlbnQnLFxuICB9LFxuICBmaXJzdF9yYWlkX3N1ZmZlcmVkOiB7XG4gICAgdGFnOiAnRHluYW1pYyBFdmVudCBcdTAwQjcgQmFuZGl0IFJhaWQhJyxcbiAgICBpc0FsZXJ0OiB0cnVlLFxuICAgIHRpdGxlOiAnVW5kZXJmdW5kZWQgRXNjb3J0cyBTdWZmZXJlZCBMb3NzZXMnLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdSYWlkZXJzIHN0cnVjayBhbiB1bmRlci1wcm90ZWN0ZWQgU2lsayBSb2FkIHNlZ21lbnQhIEJlY2F1c2UgeW91ciBQcm90ZWN0aW9uIEZlZSB3YXMgbG93LCBndWFyZHMgY291bGQgbm90IGNvdmVyIGV2ZXJ5IHBhc3MuJyxcbiAgICAgICdNZXJjaGFudHMgbG9zdCBjYXJnbywgT3J0b3EgbG9hbiByZXBheW1lbnRzIGZlbGwgc2hvcnQsIGFuZCBNZXJjaGFudCBSZXB1dGF0aW9uIGRpcHBlZC4nLFxuICAgIF0sXG4gICAgY2FsbG91dDpcbiAgICAgICc8c3Ryb25nPkhvdyB0byBSZXNwb25kOjwvc3Ryb25nPiBSYWlzZSB5b3VyIDxzdHJvbmc+UHJvdGVjdGlvbiBGZWUgdG8gYXQgbGVhc3QgN1x1MjAxMzklPC9zdHJvbmc+IHRvIGtlZXAgZXNjb3J0cyBzdHJvbmcgd2l0aG91dCBjaG9raW5nIG9mZiB0cmFkZSB2b2x1bWUuJyxcbiAgICBwcmltYXJ5TGFiZWw6ICdBZGp1c3QgU3RyYXRlZ3knLFxuICB9LFxuICBmaXJzdF9yZWRlbXB0aW9uX2hvbm9yZWQ6IHtcbiAgICB0YWc6ICdNb25ldGFyeSBFdmVudCBcdTAwQjcgQ2hhbyBSZWRlbXB0aW9uIFdpbmRvdycsXG4gICAgdGl0bGU6ICdQYXBlciBOb3RlcyBSZWRlZW1lZCBmb3IgU2lsdmVyIScsXG4gICAgcGFyYWdyYXBoczogW1xuICAgICAgJ0V2ZXJ5IGZvdXIgbW9udGhzIChNb250aHMgNCwgOCwgYW5kIDEyKSwgbWVyY2hhbnRzIGFycml2ZSBhdCB0aGUgVHJlYXN1cnkgdG8gcmVkZWVtIHBhcGVyIDxzdHJvbmc+Y2hhbzwvc3Ryb25nPiBub3RlcyBmb3Igc29saWQgc2lsdmVyIGluZ290cy4nLFxuICAgICAgJ0JlY2F1c2UgeW91IG1haW50YWluZWQgc3Ryb25nIDxzdHJvbmc+U2lsdmVyIFNvbHZlbmN5PC9zdHJvbmc+LCBldmVyeSBub3RlIHdhcyBob25vcmVkIG9uIHRoZSBzcG90ISBDb25maWRlbmNlIGluIHBhcGVyIG1vbmV5IHN1cmdlZCwgY29vbGluZyBpbmZsYXRpb24gYW5kIGJvb3N0aW5nIFJlcHV0YXRpb24uJyxcbiAgICBdLFxuICAgIGNhbGxvdXQ6XG4gICAgICAnPHN0cm9uZz5SZWFsLVdvcmxkIENvbm5lY3Rpb246PC9zdHJvbmc+IEp1c3QgbGlrZSBtb2Rlcm4gYmFuayByZXNlcnZlcywga2VlcGluZyBlbm91Z2ggbGlxdWlkIHJlc2VydmVzIG9uIGhhbmQga2VlcHMgZmluYW5jaWFsIHN5c3RlbXMgY2FsbSBhbmQgdHJ1c3R3b3J0aHkuJyxcbiAgICBwcmltYXJ5TGFiZWw6ICdDb250aW51ZScsXG4gIH0sXG4gIGZpcnN0X3JlZGVtcHRpb25fbWlzc2VkOiB7XG4gICAgdGFnOiAnTW9uZXRhcnkgQWxlcnQgXHUwMEI3IFNvbHZlbmN5IENydW5jaCEnLFxuICAgIGlzQWxlcnQ6IHRydWUsXG4gICAgdGl0bGU6ICdOb3QgRW5vdWdoIFNpbHZlciBmb3IgQ2hhbyBSZWRlbXB0aW9uJyxcbiAgICBwYXJhZ3JhcGhzOiBbXG4gICAgICAnTWVyY2hhbnRzIHF1ZXVlZCBhdCB0aGUgVHJlYXN1cnkgdG8gY29udmVydCB0aGVpciBwYXBlciA8c3Ryb25nPmNoYW88L3N0cm9uZz4gbm90ZXMgaW50byBzaWx2ZXIsIGJ1dCB0aGUgdmF1bHQgZGlkIG5vdCBob2xkIGVub3VnaCBzaWx2ZXIgdG8gY292ZXIgZXZlcnkgY2xhaW0hJyxcbiAgICAgICdXaGVuIHBlb3BsZSBkb3VidCBwYXBlciBtb25leSBjYW4gYmUgcmVkZWVtZWQsIHRoZXkgZGVtYW5kIGhpZ2hlciBwcmljZXNcdTIwMTRzcGFya2luZyBhbiA8c3Ryb25nPkluZmxhdGlvbiBzcGlrZTwvc3Ryb25nPiBhbmQgYSBkcm9wIGluIFJlcHV0YXRpb24uJyxcbiAgICBdLFxuICAgIGNhbGxvdXQ6XG4gICAgICAnPHN0cm9uZz5Ib3cgdG8gUmVjb3Zlcjo8L3N0cm9uZz4gQmVmb3JlIHRoZSBuZXh0IFJlZGVtcHRpb24gV2luZG93IChNb250aCA4IG9yIDEyKSwgZWFzZSBiYWNrIG9uIGxhcmdlIE9ydG9xIGxvYW5zIGFuZCBjb2xsZWN0IG1vZGVyYXRlIFJlbGF5IFRvbGxzIHNvIFNpbHZlciBSZXNlcnZlcyByZWJ1aWxkLicsXG4gICAgcHJpbWFyeUxhYmVsOiAnVW5kZXJzdG9vZCcsXG4gIH0sXG4gIGZpcnN0X2luZmxhdGlvbl93YXJuaW5nOiB7XG4gICAgdGFnOiAnRWNvbm9taWMgV2FybmluZyBcdTAwQjcgUmlzaW5nIEluZmxhdGlvbicsXG4gICAgaXNBbGVydDogdHJ1ZSxcbiAgICB0aXRsZTogJ1BhcGVyIE1vbmV5IElzIE91dHBhY2luZyBTaWx2ZXInLFxuICAgIHBhcmFncmFwaHM6IFtcbiAgICAgICdZb3VyIDxzdHJvbmc+SW5mbGF0aW9uIFJhdGU8L3N0cm9uZz4gaGFzIGNsaW1iZWQgYWJvdmUgNi41JS4gVGhhdCBoYXBwZW5zIHdoZW4gdGhlIGFtb3VudCBvZiBwYXBlciA8ZW0+Y2hhbzwvZW0+IGluIGNpcmN1bGF0aW9uIGdyb3dzIGZhc3RlciB0aGFuIHRoZSBzaWx2ZXIgYmFja2luZyBpdCBpbiB5b3VyIHZhdWx0LicsXG4gICAgICAnSGlnaCBpbmZsYXRpb24gZXJvZGVzIG1lcmNoYW50IHRydXN0IGFuZCBzaHJpbmtzIFNpbGsgUm9hZCB0cmFkZSB2b2x1bWUuJyxcbiAgICBdLFxuICAgIGNhbGxvdXQ6XG4gICAgICAnPHN0cm9uZz5GaXggdGhlIFNjYWxlczo8L3N0cm9uZz4gUmFpc2UgUmVsYXkgVG9sbHMgc2xpZ2h0bHkgb3IgdHJpbSBPcnRvcSBMb2FucyBmb3IgYSBtb250aCBvciB0d28gc28gU2lsdmVyIFJlc2VydmVzIGNhdGNoIGJhY2sgdXAgdG8gQ2hhbyBub3Rlcy4nLFxuICAgIHByaW1hcnlMYWJlbDogJ0JhbGFuY2UgdGhlIFNjYWxlcycsXG4gIH0sXG59O1xuIiwgImltcG9ydCB0eXBlIHtcbiAgQXVkaXRQaWxsYXIsXG4gIEF1ZGl0UmVwb3J0LFxuICBDaXR5SHViLFxuICBGb3JlY2FzdFN1bW1hcnksXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBHb29kc1ZvbHVtZSxcbiAgR3JhZGVMZXR0ZXIsXG4gIE1vbnRobHlSZWNvcmQsXG4gIFBvbGljeVNldHRpbmdzLFxuICBUcmFkZVJvdXRlLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IE1PTlRIX05BTUVTID0gW1xuICAnSmFuIDEzNTYnLFxuICAnRmViIDEzNTYnLFxuICAnTWFyIDEzNTYnLFxuICAnQXByIDEzNTYnLFxuICAnTWF5IDEzNTYnLFxuICAnSnVuIDEzNTYnLFxuICAnSnVsIDEzNTYnLFxuICAnQXVnIDEzNTYnLFxuICAnU2VwIDEzNTYnLFxuICAnT2N0IDEzNTYnLFxuICAnTm92IDEzNTYnLFxuICAnRGVjIDEzNTYnLFxuXTtcblxuZXhwb3J0IGNvbnN0IFJFREVNUFRJT05fTU9OVEhTID0gWzQsIDgsIDEyXTtcbmV4cG9ydCBjb25zdCBSQUlEX01PTlRIUyA9IFszLCA2LCA5LCAxMV07XG5cbmV4cG9ydCBjb25zdCBDSVRZX0hVQlM6IENpdHlIdWJbXSA9IFtcbiAge1xuICAgIGlkOiAna2hhbmJhbGlxJyxcbiAgICBuYW1lOiAnS2hhbmJhbGlxJyxcbiAgICByZWdpb246ICdZdWFuIEltcGVyaWFsIENhcGl0YWwnLFxuICAgIG54OiAwLjc1NSxcbiAgICBueTogMC40NzUsXG4gICAgc3BlY2lhbHR5OiAnU2lsaycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRWFzdGVybiB0ZXJtaW51cyBvZiB0aGUgU2lsayBSb2FkIGFuZCBzZWF0IG9mIHRoZSBHcmVhdCBUcmVhc3VyeS4gUHJvZHVjZXMgZmluZSBzaWxrIGJvbHRzIGFuZCBpbXBlcmlhbCBibHVlLWFuZC13aGl0ZSBwb3JjZWxhaW4uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FtYXJrYW5kJyxcbiAgICBuYW1lOiAnU2FtYXJrYW5kJyxcbiAgICByZWdpb246ICdUcmFuc294aWFuYSBDcm9zc3JvYWRzJyxcbiAgICBueDogMC40NTUsXG4gICAgbnk6IDAuNDU1LFxuICAgIHNwZWNpYWx0eTogJ1NwaWNlcycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnQ2VudHJhbCBBc2lhbiBvYXNpcyBodWIgd2hlcmUgbm9ydGhlcm4gc3RlcHBlIHJvdXRlcyBtZWV0IEluZGlhbiBPY2VhbiBzcGljZSBjYXJhdmFucy4gVGhyaXZlcyBvbiBPcnRvcSBtZXJjaGFudCBjcmVkaXQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndGFicml6JyxcbiAgICBuYW1lOiAnVGFicml6JyxcbiAgICByZWdpb246ICdQZXJzaWFuIENhcmF2YW4gRXhjaGFuZ2UnLFxuICAgIG54OiAwLjI4NSxcbiAgICBueTogMC41MTUsXG4gICAgc3BlY2lhbHR5OiAnUG9yY2VsYWluJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdCdXN0bGluZyB3ZXN0ZXJuIGJhemFhciBsaW5raW5nIFBlcnNpYW4gYXJ0aXNhbnMsIExldmFudGluZSBidXllcnMsIGFuZCBFdXJhc2lhbiBjdXN0b21zIGhvdXNlcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYWZmYScsXG4gICAgbmFtZTogJ0NhZmZhJyxcbiAgICByZWdpb246ICdCbGFjayBTZWEgUG9ydCcsXG4gICAgbng6IDAuMTc1LFxuICAgIG55OiAwLjQxNSxcbiAgICBzcGVjaWFsdHk6ICdTaWx2ZXIgJiBXb29sJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdNYXJpdGltZSBnYXRld2F5IHRvIE1lZGl0ZXJyYW5lYW4gc2hpcHBpbmcgbGFuZXMsIGJyaW5naW5nIEV1cm9wZWFuIHNpbHZlciBiYXJzIGVhc3R3YXJkIGluIGV4Y2hhbmdlIGZvciBBc2lhbiBsdXh1cnkgZ29vZHMuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBUUkFERV9ST1VURVM6IFRyYWRlUm91dGVbXSA9IFtcbiAge1xuICAgIGlkOiAncl9zaWxrJyxcbiAgICBmcm9tOiAna2hhbmJhbGlxJyxcbiAgICB0bzogJ3NhbWFya2FuZCcsXG4gICAgZ29vZDogJ1NpbGsnLFxuICAgIGNvbG9yOiAnIzFiNmI1NycsXG4gICAgY3VydmVZOiAtMC4wNDUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Jfc3BpY2UnLFxuICAgIGZyb206ICdzYW1hcmthbmQnLFxuICAgIHRvOiAndGFicml6JyxcbiAgICBnb29kOiAnU3BpY2VzJyxcbiAgICBjb2xvcjogJyNiODg2MmQnLFxuICAgIGN1cnZlWTogMC4wNDgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JfcG9yY2VsYWluJyxcbiAgICBmcm9tOiAndGFicml6JyxcbiAgICB0bzogJ2NhZmZhJyxcbiAgICBnb29kOiAnUG9yY2VsYWluJyxcbiAgICBjb2xvcjogJyMyYzVkODgnLFxuICAgIGN1cnZlWTogLTAuMDQyLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyX2V4cHJlc3MnLFxuICAgIGZyb206ICdraGFuYmFsaXEnLFxuICAgIHRvOiAndGFicml6JyxcbiAgICBnb29kOiAnU2lsaycsXG4gICAgY29sb3I6ICcjOGY1ZjI0JyxcbiAgICBjdXJ2ZVk6IC0wLjA5NSxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsU3RhdGUoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICByZXR1cm4ge1xuICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICBtb250aDogMSxcbiAgICBtYXhNb250aHM6IDEyLFxuICAgIHNpbHZlcjogNDAwLFxuICAgIGNoYW86IDM2MCxcbiAgICBpbmZsYXRpb246IDIuNixcbiAgICByZXB1dGF0aW9uOiA2NixcbiAgICBzY29yZTogMCxcbiAgICBsaXZlczogMyxcbiAgICB0b3RhbFZvbHVtZTogMCxcbiAgICBwb2xpY3k6IHtcbiAgICAgIHByb3RlY3Rpb25GZWU6IDYsXG4gICAgICByZWxheVRvbGw6IDEyLFxuICAgICAgb3J0b3FMb2FuczogMzAsXG4gICAgfSxcbiAgICBsYXN0R29vZHM6IHtcbiAgICAgIHNpbGs6IDQ4LFxuICAgICAgc3BpY2U6IDQyLFxuICAgICAgcG9yY2VsYWluOiAzNixcbiAgICAgIHRvdGFsOiAxMjYsXG4gICAgfSxcbiAgICByYWlkc1JlcGVsbGVkOiAwLFxuICAgIHJhaWRzU3VmZmVyZWQ6IDAsXG4gICAgcmVkZW1wdGlvbnNIb25vcmVkOiAwLFxuICAgIHJlZGVtcHRpb25zTWlzc2VkOiAwLFxuICAgIGhpc3Rvcnk6IFtdLFxuICAgIHNlZW5Db25jZXB0czogW10sXG4gICAgcGF1c2VkOiBmYWxzZSxcbiAgICBwbGF5ZXI6IHsgcm9sZTogJ1RyZWFzdXJ5IFN1cGVyaW50ZW5kZW50JywgbW9udGg6IDEgfSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldE5leHRSZWRlbXB0aW9uSW5mbyhzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB7XG4gIG1vbnRoOiBudW1iZXI7XG4gIGVzdGltYXRlZFNpbHZlcjogbnVtYmVyO1xuICBpc1RoaXNNb250aDogYm9vbGVhbjtcbn0ge1xuICBjb25zdCBuZXh0TW9udGggPSBSRURFTVBUSU9OX01PTlRIUy5maW5kKChtKSA9PiBtID49IHN0YXRlLm1vbnRoKSA/PyAxMjtcbiAgY29uc3QgZXN0aW1hdGVkU2lsdmVyID0gTWF0aC5yb3VuZChzdGF0ZS5jaGFvICogMC4yOCk7XG4gIHJldHVybiB7XG4gICAgbW9udGg6IG5leHRNb250aCxcbiAgICBlc3RpbWF0ZWRTaWx2ZXIsXG4gICAgaXNUaGlzTW9udGg6IG5leHRNb250aCA9PT0gc3RhdGUubW9udGgsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlR29vZHNWb2x1bWUoXG4gIHBvbGljeTogUG9saWN5U2V0dGluZ3MsXG4gIHJlcHV0YXRpb246IG51bWJlcixcbiAgaW5mbGF0aW9uOiBudW1iZXIsXG4gIGVmZmVjdGl2ZUxvYW46IG51bWJlclxuKTogR29vZHNWb2x1bWUge1xuICAvLyBCYXNlIHRyYWRlIGNhcGFjaXR5IHNjYWxlcyB3aXRoIG1lcmNoYW50IHJlcHV0YXRpb25cbiAgY29uc3QgcmVwRmFjdG9yID0gMC42NSArIChyZXB1dGF0aW9uIC8gMTAwKSAqIDAuNjU7XG4gIC8vIEluZmxhdGlvbiBhYm92ZSAzJSBkcmFncyBkb3duIG1lcmNoYW50IHdpbGxpbmduZXNzIHRvIGFjY2VwdCBwYXBlciBjaGFvXG4gIGNvbnN0IGluZmxhdGlvbkRyYWcgPSBNYXRoLm1heCgwLjQ1LCAxIC0gTWF0aC5tYXgoMCwgaW5mbGF0aW9uIC0gMi41KSAqIDAuMDQyKTtcbiAgLy8gUmVsYXkgdG9sbHMgYWJvdmUgOCUgc3RlYWRpbHkgcmVkdWNlIGNhcmF2YW4gdHJhZmZpY1xuICBjb25zdCB0b2xsRmFjdG9yID0gTWF0aC5tYXgoMC4zNSwgMS4xNCAtIHBvbGljeS5yZWxheVRvbGwgKiAwLjAyNik7XG4gIC8vIFByb3RlY3Rpb24gZmVlcyBhZGQgc2xpZ2h0IGNvc3QgYWJvdmUgMTAlLCBidXQgbG93IHByb3RlY3Rpb24gKDw1JSkgd29ycmllcyBtZXJjaGFudHNcbiAgY29uc3QgcHJvdEZhY3RvciA9XG4gICAgcG9saWN5LnByb3RlY3Rpb25GZWUgPCA1XG4gICAgICA/IDAuODYgKyBwb2xpY3kucHJvdGVjdGlvbkZlZSAqIDAuMDI4XG4gICAgICA6IE1hdGgubWF4KDAuNjgsIDEuMDUgLSAocG9saWN5LnByb3RlY3Rpb25GZWUgLSA2KSAqIDAuMDE1KTtcbiAgLy8gT3J0b3EgbG9hbnMgZGlyZWN0bHkgZmluYW5jZSBleHRyYSBtZXJjaGFudCBjYXJnb1xuICBjb25zdCBsb2FuQm9vc3QgPSAxICsgKGVmZmVjdGl2ZUxvYW4gLyAxMjApICogMC40MjtcblxuICBjb25zdCBtdWx0aXBsaWVyID0gcmVwRmFjdG9yICogaW5mbGF0aW9uRHJhZyAqIHRvbGxGYWN0b3IgKiBwcm90RmFjdG9yICogbG9hbkJvb3N0O1xuICBjb25zdCBzaWxrID0gTWF0aC5tYXgoMTAsIE1hdGgucm91bmQoNDYgKiBtdWx0aXBsaWVyKSk7XG4gIGNvbnN0IHNwaWNlID0gTWF0aC5tYXgoMTAsIE1hdGgucm91bmQoNDAgKiBtdWx0aXBsaWVyKSk7XG4gIGNvbnN0IHBvcmNlbGFpbiA9IE1hdGgubWF4KDgsIE1hdGgucm91bmQoMzQgKiBtdWx0aXBsaWVyKSk7XG4gIHJldHVybiB7XG4gICAgc2lsayxcbiAgICBzcGljZSxcbiAgICBwb3JjZWxhaW4sXG4gICAgdG90YWw6IHNpbGsgKyBzcGljZSArIHBvcmNlbGFpbixcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZvcmVjYXN0TmV4dE1vbnRoKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IEZvcmVjYXN0U3VtbWFyeSB7XG4gIGNvbnN0IHsgcG9saWN5IH0gPSBzdGF0ZTtcbiAgY29uc3QgZWZmZWN0aXZlTG9hbiA9IE1hdGgubWluKHBvbGljeS5vcnRvcUxvYW5zLCBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKHN0YXRlLnNpbHZlciAqIDAuNTUpKSk7XG4gIGNvbnN0IGdvb2RzID0gY29tcHV0ZUdvb2RzVm9sdW1lKHBvbGljeSwgc3RhdGUucmVwdXRhdGlvbiwgc3RhdGUuaW5mbGF0aW9uLCBlZmZlY3RpdmVMb2FuKTtcbiAgY29uc3QgZ3Jvc3NUcmFkZVZhbHVlID0gZ29vZHMudG90YWwgKiA0LjI7XG4gIGNvbnN0IHRvbGxUb3RhbCA9IGdyb3NzVHJhZGVWYWx1ZSAqIChwb2xpY3kucmVsYXlUb2xsIC8gMTAwKTtcbiAgY29uc3QgdG9sbFNpbHZlciA9IE1hdGgucm91bmQodG9sbFRvdGFsICogMC42NCk7XG4gIGNvbnN0IGVzdE9ydG9xUmV0dXJuID0gTWF0aC5yb3VuZChlZmZlY3RpdmVMb2FuICogMS4xOCk7XG4gIGNvbnN0IHVwa2VlcFNpbHZlciA9IDMyO1xuICBjb25zdCByZWRlbXB0aW9uID0gZ2V0TmV4dFJlZGVtcHRpb25JbmZvKHN0YXRlKTtcbiAgY29uc3QgcmVkZW1wdGlvbkhpdCA9IHJlZGVtcHRpb24uaXNUaGlzTW9udGggPyByZWRlbXB0aW9uLmVzdGltYXRlZFNpbHZlciA6IDA7XG5cbiAgY29uc3QgZXN0U2lsdmVyTmV0ID0gdG9sbFNpbHZlciArIChlc3RPcnRvcVJldHVybiAtIGVmZmVjdGl2ZUxvYW4pIC0gdXBrZWVwU2lsdmVyIC0gcmVkZW1wdGlvbkhpdDtcblxuICBjb25zdCBlc2NvcnRMZXZlbDogRm9yZWNhc3RTdW1tYXJ5Wydlc2NvcnRMZXZlbCddID1cbiAgICBwb2xpY3kucHJvdGVjdGlvbkZlZSA+PSA3ID8gJ1N0cm9uZycgOiBwb2xpY3kucHJvdGVjdGlvbkZlZSA+PSA0ID8gJ01vZGVyYXRlJyA6ICdWdWxuZXJhYmxlJztcblxuICBjb25zdCB0b2xsQmFsYW5jZTogRm9yZWNhc3RTdW1tYXJ5Wyd0b2xsQmFsYW5jZSddID1cbiAgICBwb2xpY3kucmVsYXlUb2xsIDw9IDcgPyAnU3RpbXVsYXRpbmcnIDogcG9saWN5LnJlbGF5VG9sbCA8PSAxNCA/ICdCYWxhbmNlZCcgOiAnSGVhdnknO1xuXG4gIHJldHVybiB7XG4gICAgZXN0Vm9sdW1lOiBnb29kcy50b3RhbCxcbiAgICBlc3RTaWx2ZXJOZXQsXG4gICAgZXNjb3J0TGV2ZWwsXG4gICAgdG9sbEJhbGFuY2UsXG4gICAgZXN0T3J0b3FSZXR1cm4sXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZHZhbmNlU2ltdWxhdGlvbk1vbnRoKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IE1vbnRobHlSZWNvcmQge1xuICBjb25zdCBjdXJyZW50TW9udGggPSBzdGF0ZS5tb250aDtcbiAgY29uc3QgbW9udGhMYWJlbCA9IE1PTlRIX05BTUVTW2N1cnJlbnRNb250aCAtIDFdID8/IGBNb250aCAke2N1cnJlbnRNb250aH1gO1xuICBjb25zdCB7IHBvbGljeSB9ID0gc3RhdGU7XG5cbiAgLy8gMS4gT3J0b3EgbG9hbiBkaXNidXJzZW1lbnQgKGNhcHBlZCB0byA2NSUgb2YgYXZhaWxhYmxlIHNpbHZlciBzbyB0cmVhc3VyeSBjYW5ub3QgZ28gZGVlcGx5IG5lZ2F0aXZlKVxuICBjb25zdCBvcnRvcUlzc3VlZCA9IE1hdGgubWluKHBvbGljeS5vcnRvcUxvYW5zLCBNYXRoLm1heCgwLCBNYXRoLmZsb29yKHN0YXRlLnNpbHZlciAqIDAuNjUpKSk7XG4gIHN0YXRlLnNpbHZlciAtPSBvcnRvcUlzc3VlZDtcblxuICAvLyAyLiBDb21wdXRlIGJhc2UgZ29vZHMgdm9sdW1lIGZvciB0aGUgbW9udGhcbiAgY29uc3Qgdm9sdW1lID0gY29tcHV0ZUdvb2RzVm9sdW1lKHBvbGljeSwgc3RhdGUucmVwdXRhdGlvbiwgc3RhdGUuaW5mbGF0aW9uLCBvcnRvcUlzc3VlZCk7XG5cbiAgLy8gMy4gQmFuZGl0IFJhaWQgY2hlY2tcbiAgY29uc3QgcmFpZE9jY3VycmVkID0gUkFJRF9NT05USFMuaW5jbHVkZXMoY3VycmVudE1vbnRoKTtcbiAgbGV0IHJhaWRSZXBlbGxlZCA9IGZhbHNlO1xuICBsZXQgc2FmZUFycml2YWxCb251cyA9IDA7XG5cbiAgaWYgKHJhaWRPY2N1cnJlZCkge1xuICAgIC8vIEVzY29ydHMgcmVwZWwgcmFpZHMgcmVsaWFibHkgaWYgcHJvdGVjdGlvbkZlZSA+PSA3JSAob3IgPj0gNiUgd2hlbiByZXB1dGF0aW9uID4gNzUpXG4gICAgY29uc3QgcmFpZFRocmVzaG9sZCA9IGN1cnJlbnRNb250aCA+PSA5ID8gOCA6IDc7XG4gICAgaWYgKHBvbGljeS5wcm90ZWN0aW9uRmVlID49IHJhaWRUaHJlc2hvbGQpIHtcbiAgICAgIHJhaWRSZXBlbGxlZCA9IHRydWU7XG4gICAgICBzdGF0ZS5yYWlkc1JlcGVsbGVkICs9IDE7XG4gICAgICBzYWZlQXJyaXZhbEJvbnVzID0gMjQ7XG4gICAgICBzdGF0ZS5yZXB1dGF0aW9uID0gY2xhbXAoc3RhdGUucmVwdXRhdGlvbiArIDUsIDAsIDEwMCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJhaWRSZXBlbGxlZCA9IGZhbHNlO1xuICAgICAgc3RhdGUucmFpZHNTdWZmZXJlZCArPSAxO1xuICAgICAgLy8gQ2FyZ28gbG9zcyBmcm9tIHN1Y2Nlc3NmdWwgcmFpZFxuICAgICAgdm9sdW1lLnNpbGsgPSBNYXRoLnJvdW5kKHZvbHVtZS5zaWxrICogMC43NCk7XG4gICAgICB2b2x1bWUuc3BpY2UgPSBNYXRoLnJvdW5kKHZvbHVtZS5zcGljZSAqIDAuNzQpO1xuICAgICAgdm9sdW1lLnBvcmNlbGFpbiA9IE1hdGgucm91bmQodm9sdW1lLnBvcmNlbGFpbiAqIDAuNzQpO1xuICAgICAgdm9sdW1lLnRvdGFsID0gdm9sdW1lLnNpbGsgKyB2b2x1bWUuc3BpY2UgKyB2b2x1bWUucG9yY2VsYWluO1xuICAgICAgc3RhdGUucmVwdXRhdGlvbiA9IGNsYW1wKHN0YXRlLnJlcHV0YXRpb24gLSA5LCAwLCAxMDApO1xuICAgIH1cbiAgfSBlbHNlIGlmIChwb2xpY3kucHJvdGVjdGlvbkZlZSA+PSA2KSB7XG4gICAgLy8gQ2FsbSBtb250aCBzYWZlIGFycml2YWwgYm9udXNcbiAgICBzYWZlQXJyaXZhbEJvbnVzID0gMTA7XG4gICAgc3RhdGUucmVwdXRhdGlvbiA9IGNsYW1wKHN0YXRlLnJlcHV0YXRpb24gKyAyLCAwLCAxMDApO1xuICB9IGVsc2UgaWYgKHBvbGljeS5wcm90ZWN0aW9uRmVlIDw9IDIpIHtcbiAgICBzdGF0ZS5yZXB1dGF0aW9uID0gY2xhbXAoc3RhdGUucmVwdXRhdGlvbiAtIDIsIDAsIDEwMCk7XG4gIH1cblxuICAvLyA0LiBPcnRvcSBsb2FuIHJlcGF5bWVudFxuICBjb25zdCByZXBheW1lbnRSYXRlID0gcmFpZE9jY3VycmVkICYmICFyYWlkUmVwZWxsZWQgPyAwLjYgOiAxLjE4O1xuICBjb25zdCBvcnRvcVJlcGFpZCA9IE1hdGgucm91bmQob3J0b3FJc3N1ZWQgKiByZXBheW1lbnRSYXRlKTtcbiAgc3RhdGUuc2lsdmVyICs9IG9ydG9xUmVwYWlkO1xuXG4gIC8vIDUuIEN1c3RvbXMgZHV0aWVzIC8gUmVsYXkgVG9sbHMgcmV2ZW51ZVxuICBjb25zdCBncm9zc1RyYWRlVmFsdWUgPSB2b2x1bWUudG90YWwgKiA0LjI7XG4gIGNvbnN0IHRvdGFsRHV0eSA9IGdyb3NzVHJhZGVWYWx1ZSAqIChwb2xpY3kucmVsYXlUb2xsIC8gMTAwKTtcbiAgY29uc3QgdG9sbFJldmVudWVTaWx2ZXIgPSBNYXRoLnJvdW5kKHRvdGFsRHV0eSAqIDAuNjQpICsgc2FmZUFycml2YWxCb251cztcbiAgY29uc3QgdG9sbFJldmVudWVDaGFvID0gTWF0aC5yb3VuZCh0b3RhbER1dHkgKiAwLjM2KTtcblxuICBzdGF0ZS5zaWx2ZXIgKz0gdG9sbFJldmVudWVTaWx2ZXI7XG4gIC8vIENvbGxlY3RpbmcgdG9sbHMgaW4gY2hhbyByZW1vdmVzIHNvbWUgcGFwZXIgbm90ZXMgZnJvbSBjaXJjdWxhdGlvbiwgd2hpbGUgbWludGluZyByZWxheSBzdGlwZW5kcyBhZGRzIHNvbWVcbiAgY29uc3QgcmVsYXlTdGlwZW5kQ2hhbyA9IDM0O1xuICBzdGF0ZS5jaGFvID0gTWF0aC5tYXgoODAsIHN0YXRlLmNoYW8gLSBNYXRoLnJvdW5kKHRvbGxSZXZlbnVlQ2hhbyAqIDAuNDUpICsgcmVsYXlTdGlwZW5kQ2hhbyk7XG5cbiAgLy8gNi4gTW9udGhseSBpbXBlcmlhbCByZWxheSB1cGtlZXAgKDMyIHNpbHZlcilcbiAgY29uc3QgdXBrZWVwU2lsdmVyID0gMzI7XG4gIGlmIChzdGF0ZS5zaWx2ZXIgPj0gdXBrZWVwU2lsdmVyKSB7XG4gICAgc3RhdGUuc2lsdmVyIC09IHVwa2VlcFNpbHZlcjtcbiAgfSBlbHNlIHtcbiAgICAvLyBEZWZpY2l0IHByaW50aW5nIG9mIENoYW8gcGFwZXIgbW9uZXkgdG8gY292ZXIgc2hvcnRmYWxsIVxuICAgIGNvbnN0IHNob3J0ZmFsbCA9IHVwa2VlcFNpbHZlciAtIHN0YXRlLnNpbHZlcjtcbiAgICBzdGF0ZS5zaWx2ZXIgPSAwO1xuICAgIHN0YXRlLmNoYW8gKz0gTWF0aC5yb3VuZChzaG9ydGZhbGwgKiAxLjQ1KTtcbiAgfVxuXG4gIC8vIFJlcHV0YXRpb24gbnVkZ2UgZnJvbSBmYWlyIHZzIGhhcnNoIHRvbGxzXG4gIGlmIChwb2xpY3kucmVsYXlUb2xsID49IDE4KSB7XG4gICAgc3RhdGUucmVwdXRhdGlvbiA9IGNsYW1wKHN0YXRlLnJlcHV0YXRpb24gLSAzLCAwLCAxMDApO1xuICB9IGVsc2UgaWYgKHBvbGljeS5yZWxheVRvbGwgPD0gMTApIHtcbiAgICBzdGF0ZS5yZXB1dGF0aW9uID0gY2xhbXAoc3RhdGUucmVwdXRhdGlvbiArIDEsIDAsIDEwMCk7XG4gIH1cblxuICAvLyA3LiBQZXJpb2RpYyBDaGFvIFJlZGVtcHRpb24gV2luZG93IChNb250aHMgNCwgOCwgMTIpXG4gIGNvbnN0IHJlZGVtcHRpb25PY2N1cnJlZCA9IFJFREVNUFRJT05fTU9OVEhTLmluY2x1ZGVzKGN1cnJlbnRNb250aCk7XG4gIGxldCByZWRlbXB0aW9uSG9ub3JlZCA9IGZhbHNlO1xuICBsZXQgcmVkZW1wdGlvbkFtb3VudCA9IDA7XG5cbiAgaWYgKHJlZGVtcHRpb25PY2N1cnJlZCkge1xuICAgIHJlZGVtcHRpb25BbW91bnQgPSBNYXRoLnJvdW5kKHN0YXRlLmNoYW8gKiAwLjI4KTtcbiAgICBpZiAoc3RhdGUuc2lsdmVyID49IHJlZGVtcHRpb25BbW91bnQpIHtcbiAgICAgIHJlZGVtcHRpb25Ib25vcmVkID0gdHJ1ZTtcbiAgICAgIHN0YXRlLnJlZGVtcHRpb25zSG9ub3JlZCArPSAxO1xuICAgICAgc3RhdGUuc2lsdmVyIC09IHJlZGVtcHRpb25BbW91bnQ7XG4gICAgICBzdGF0ZS5jaGFvID0gTWF0aC5tYXgoNjAsIHN0YXRlLmNoYW8gLSByZWRlbXB0aW9uQW1vdW50KTtcbiAgICAgIHN0YXRlLmluZmxhdGlvbiA9IHJvdW5kMShjbGFtcChzdGF0ZS5pbmZsYXRpb24gLSAxLjQsIDAuOCwgMjUpKTtcbiAgICAgIHN0YXRlLnJlcHV0YXRpb24gPSBjbGFtcChzdGF0ZS5yZXB1dGF0aW9uICsgNiwgMCwgMTAwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVkZW1wdGlvbkhvbm9yZWQgPSBmYWxzZTtcbiAgICAgIHN0YXRlLnJlZGVtcHRpb25zTWlzc2VkICs9IDE7XG4gICAgICBjb25zdCBwYWlkID0gTWF0aC5tYXgoMCwgc3RhdGUuc2lsdmVyKTtcbiAgICAgIHN0YXRlLnNpbHZlciA9IDA7XG4gICAgICBzdGF0ZS5jaGFvID0gTWF0aC5tYXgoODAsIHN0YXRlLmNoYW8gLSBwYWlkKTtcbiAgICAgIHN0YXRlLmluZmxhdGlvbiA9IHJvdW5kMShjbGFtcChzdGF0ZS5pbmZsYXRpb24gKyA0LjQsIDAuOCwgMjUpKTtcbiAgICAgIHN0YXRlLnJlcHV0YXRpb24gPSBjbGFtcChzdGF0ZS5yZXB1dGF0aW9uIC0gMTIsIDAsIDEwMCk7XG4gICAgfVxuICB9XG5cbiAgLy8gOC4gSW5mbGF0aW9uIGRyaWZ0IGJhc2VkIG9uIFNpbHZlciBCYWNraW5nIFJhdGlvXG4gIGNvbnN0IGJhY2tpbmdSYXRpbyA9IHN0YXRlLnNpbHZlciAvIE1hdGgubWF4KDEsIHN0YXRlLmNoYW8pO1xuICBpZiAoYmFja2luZ1JhdGlvID49IDAuOTIpIHtcbiAgICBzdGF0ZS5pbmZsYXRpb24gPSByb3VuZDEoY2xhbXAoc3RhdGUuaW5mbGF0aW9uIC0gMC41LCAxLjAsIDI1KSk7XG4gIH0gZWxzZSBpZiAoYmFja2luZ1JhdGlvID49IDAuNzIpIHtcbiAgICBzdGF0ZS5pbmZsYXRpb24gPSByb3VuZDEoY2xhbXAoc3RhdGUuaW5mbGF0aW9uICsgMC41LCAxLjAsIDI1KSk7XG4gIH0gZWxzZSB7XG4gICAgY29uc3QgZ2FwID0gMC43MiAtIGJhY2tpbmdSYXRpbztcbiAgICBzdGF0ZS5pbmZsYXRpb24gPSByb3VuZDEoY2xhbXAoc3RhdGUuaW5mbGF0aW9uICsgMS4xICsgZ2FwICogNC4wLCAxLjAsIDI1KSk7XG4gIH1cblxuICAvLyBSb3VuZCB0cmVhc3VyeSB2YWx1ZXMgY2xlYW5seVxuICBzdGF0ZS5zaWx2ZXIgPSBNYXRoLnJvdW5kKHN0YXRlLnNpbHZlcik7XG4gIHN0YXRlLmNoYW8gPSBNYXRoLnJvdW5kKHN0YXRlLmNoYW8pO1xuICBzdGF0ZS5yZXB1dGF0aW9uID0gTWF0aC5yb3VuZChjbGFtcChzdGF0ZS5yZXB1dGF0aW9uLCAwLCAxMDApKTtcbiAgc3RhdGUubGFzdEdvb2RzID0gdm9sdW1lO1xuICBzdGF0ZS50b3RhbFZvbHVtZSArPSB2b2x1bWUudG90YWw7XG5cbiAgLy8gQnVpbGQgY29uY2lzZSBtb250aGx5IHN1bW1hcnlcbiAgY29uc3Qgc3VtbWFyeVBhcnRzOiBzdHJpbmdbXSA9IFtdO1xuICBpZiAocmVkZW1wdGlvbk9jY3VycmVkKSB7XG4gICAgc3VtbWFyeVBhcnRzLnB1c2goXG4gICAgICByZWRlbXB0aW9uSG9ub3JlZFxuICAgICAgICA/IGBDaGFvIFJlZGVtcHRpb24gaG9ub3JlZCAoJHtyZWRlbXB0aW9uQW1vdW50fSBzaWx2ZXIpLmBcbiAgICAgICAgOiBgU29sdmVuY3kgY3J1bmNoISBNaXNzZWQgZnVsbCBDaGFvIHJlZGVtcHRpb24gKCR7cmVkZW1wdGlvbkFtb3VudH0gc2lsdmVyKS5gXG4gICAgKTtcbiAgfVxuICBpZiAocmFpZE9jY3VycmVkKSB7XG4gICAgc3VtbWFyeVBhcnRzLnB1c2goXG4gICAgICByYWlkUmVwZWxsZWRcbiAgICAgICAgPyBgRXNjb3J0cyByZXBlbGxlZCBiYW5kaXRzICgrJHtzYWZlQXJyaXZhbEJvbnVzfSBzaWx2ZXIgYm9udXMpIWBcbiAgICAgICAgOiBgQmFuZGl0cyByYWlkZWQgY2FyYXZhbnNcdTIwMTRjYXJnbyBhbmQgbG9hbiByZXR1cm5zIGZlbGwuYFxuICAgICk7XG4gIH1cbiAgaWYgKHN1bW1hcnlQYXJ0cy5sZW5ndGggPT09IDApIHtcbiAgICBzdW1tYXJ5UGFydHMucHVzaChcbiAgICAgIGBNb3ZlZCAke3ZvbHVtZS50b3RhbH0gY2FyZ28gdW5pdHM7IGNvbGxlY3RlZCAke3RvbGxSZXZlbnVlU2lsdmVyfSBzaWx2ZXIgaW4gZHV0aWVzICYgYm9udXNlcy5gXG4gICAgKTtcbiAgfVxuXG4gIGNvbnN0IHJlY29yZDogTW9udGhseVJlY29yZCA9IHtcbiAgICBtb250aDogY3VycmVudE1vbnRoLFxuICAgIG1vbnRoTGFiZWwsXG4gICAgdm9sdW1lLFxuICAgIHNpbHZlclJlc2VydmVzOiBzdGF0ZS5zaWx2ZXIsXG4gICAgY2hhb0NpcmN1bGF0aW9uOiBzdGF0ZS5jaGFvLFxuICAgIGluZmxhdGlvblJhdGU6IHN0YXRlLmluZmxhdGlvbixcbiAgICByZXB1dGF0aW9uOiBzdGF0ZS5yZXB1dGF0aW9uLFxuICAgIHRvbGxSZXZlbnVlU2lsdmVyLFxuICAgIHRvbGxSZXZlbnVlQ2hhbyxcbiAgICBvcnRvcUlzc3VlZCxcbiAgICBvcnRvcVJlcGFpZCxcbiAgICByYWlkT2NjdXJyZWQsXG4gICAgcmFpZFJlcGVsbGVkLFxuICAgIHJlZGVtcHRpb25PY2N1cnJlZCxcbiAgICByZWRlbXB0aW9uSG9ub3JlZCxcbiAgICByZWRlbXB0aW9uQW1vdW50LFxuICAgIHN1bW1hcnk6IHN1bW1hcnlQYXJ0cy5qb2luKCcgJyksXG4gIH07XG5cbiAgc3RhdGUuaGlzdG9yeS5wdXNoKHJlY29yZCk7XG5cbiAgLy8gVXBkYXRlIHJ1bm5pbmcgc2NvcmVcbiAgc3RhdGUuc2NvcmUgPSBjb21wdXRlUnVubmluZ1Njb3JlKHN0YXRlKTtcblxuICAvLyBBZHZhbmNlIGNhbGVuZGFyIG9yIGZpbmlzaCB5ZWFyXG4gIGlmIChjdXJyZW50TW9udGggPj0gc3RhdGUubWF4TW9udGhzKSB7XG4gICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgfSBlbHNlIHtcbiAgICBzdGF0ZS5tb250aCA9IGN1cnJlbnRNb250aCArIDE7XG4gICAgc3RhdGUucGxheWVyLm1vbnRoID0gc3RhdGUubW9udGg7XG4gIH1cblxuICByZXR1cm4gcmVjb3JkO1xufVxuXG5mdW5jdGlvbiBjb21wdXRlUnVubmluZ1Njb3JlKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IG51bWJlciB7XG4gIGNvbnN0IHZvbHVtZVB0cyA9IE1hdGgubWluKDM1MCwgTWF0aC5yb3VuZCgoc3RhdGUudG90YWxWb2x1bWUgLyAxODUwKSAqIDM1MCkpO1xuICBjb25zdCBhdmdJbmYgPVxuICAgIHN0YXRlLmhpc3RvcnkubGVuZ3RoID4gMFxuICAgICAgPyBzdGF0ZS5oaXN0b3J5LnJlZHVjZSgoYWNjLCByKSA9PiBhY2MgKyByLmluZmxhdGlvblJhdGUsIDApIC8gc3RhdGUuaGlzdG9yeS5sZW5ndGhcbiAgICAgIDogc3RhdGUuaW5mbGF0aW9uO1xuICBjb25zdCBzdGFiaWxpdHlQdHMgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigyNTAsIE1hdGgucm91bmQoMjUwIC0gTWF0aC5tYXgoMCwgYXZnSW5mIC0gMi4wKSAqIDMyKSkpO1xuICBjb25zdCBzb2x2ZW5jeVB0cyA9IE1hdGgubWluKFxuICAgIDIwMCxcbiAgICBNYXRoLnJvdW5kKE1hdGgubWluKDEyMCwgc3RhdGUuc2lsdmVyICogMC4zNSkgKyBzdGF0ZS5yZWRlbXB0aW9uc0hvbm9yZWQgKiAyOCAtIHN0YXRlLnJlZGVtcHRpb25zTWlzc2VkICogNDUpXG4gICk7XG4gIGNvbnN0IHJlcFB0cyA9IE1hdGgucm91bmQoKHN0YXRlLnJlcHV0YXRpb24gLyAxMDApICogMjAwKTtcbiAgcmV0dXJuIE1hdGgubWF4KDAsIE1hdGgubWluKDEwMDAsIHZvbHVtZVB0cyArIHN0YWJpbGl0eVB0cyArIE1hdGgubWF4KDAsIHNvbHZlbmN5UHRzKSArIHJlcFB0cykpO1xufVxuXG5mdW5jdGlvbiBsZXR0ZXJGcm9tU2NvcmUocGN0OiBudW1iZXIpOiBHcmFkZUxldHRlciB7XG4gIGlmIChwY3QgPj0gOTApIHJldHVybiAnUyc7XG4gIGlmIChwY3QgPj0gNzgpIHJldHVybiAnQSc7XG4gIGlmIChwY3QgPj0gNjQpIHJldHVybiAnQic7XG4gIGlmIChwY3QgPj0gNDgpIHJldHVybiAnQyc7XG4gIHJldHVybiAnRCc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZEFubnVhbEF1ZGl0KHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IEF1ZGl0UmVwb3J0IHtcbiAgY29uc3Qgc2NvcmUgPSBjb21wdXRlUnVubmluZ1Njb3JlKHN0YXRlKTtcbiAgY29uc3Qgb3ZlcmFsbEdyYWRlID0gbGV0dGVyRnJvbVNjb3JlKHNjb3JlIC8gMTApO1xuXG4gIGNvbnN0IGF2Z0luZmxhdGlvbiA9XG4gICAgc3RhdGUuaGlzdG9yeS5sZW5ndGggPiAwXG4gICAgICA/IHJvdW5kMShzdGF0ZS5oaXN0b3J5LnJlZHVjZSgocywgcikgPT4gcyArIHIuaW5mbGF0aW9uUmF0ZSwgMCkgLyBzdGF0ZS5oaXN0b3J5Lmxlbmd0aClcbiAgICAgIDogc3RhdGUuaW5mbGF0aW9uO1xuXG4gIGNvbnN0IHZvbFBjdCA9IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCgoc3RhdGUudG90YWxWb2x1bWUgLyAxNzUwKSAqIDEwMCkpO1xuICBjb25zdCBzdGFiUGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKDEwMCAtIE1hdGgubWF4KDAsIGF2Z0luZmxhdGlvbiAtIDIuMCkgKiAxMykpKTtcbiAgY29uc3Qgc29sdlBjdCA9IE1hdGgubWF4KFxuICAgIDAsXG4gICAgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKChzdGF0ZS5zaWx2ZXIgPj0gMjYwID8gNTUgOiAoc3RhdGUuc2lsdmVyIC8gMjYwKSAqIDU1KSArIHN0YXRlLnJlZGVtcHRpb25zSG9ub3JlZCAqIDE1IC0gc3RhdGUucmVkZW1wdGlvbnNNaXNzZWQgKiAyNSkpXG4gICk7XG4gIGNvbnN0IHJlcFBjdCA9IHN0YXRlLnJlcHV0YXRpb247XG5cbiAgY29uc3QgcGlsbGFyczogQXVkaXRQaWxsYXJbXSA9IFtcbiAgICB7XG4gICAgICBuYW1lOiAnVHJhZGUgVm9sdW1lJyxcbiAgICAgIGdyYWRlOiBsZXR0ZXJGcm9tU2NvcmUodm9sUGN0KSxcbiAgICAgIG1ldHJpYzogYCR7c3RhdGUudG90YWxWb2x1bWUudG9Mb2NhbGVTdHJpbmcoKX0gdW5pdHNgLFxuICAgICAgZGV0YWlsOiAnQ3VtdWxhdGl2ZSBTaWxrLCBTcGljZSAmIFBvcmNlbGFpbiBzaGlwcGVkJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIG5hbWU6ICdQcmljZSBTdGFiaWxpdHknLFxuICAgICAgZ3JhZGU6IGxldHRlckZyb21TY29yZShzdGFiUGN0KSxcbiAgICAgIG1ldHJpYzogYCR7YXZnSW5mbGF0aW9uLnRvRml4ZWQoMSl9JSBhdmcgaW5mbGF0aW9uYCxcbiAgICAgIGRldGFpbDogJ0tlZXBpbmcgcGFwZXIgY2hhbyBiYWNrZWQgYnkgcmVhbCBzaWx2ZXInLFxuICAgIH0sXG4gICAge1xuICAgICAgbmFtZTogJ1NpbHZlciBTb2x2ZW5jeScsXG4gICAgICBncmFkZTogbGV0dGVyRnJvbVNjb3JlKHNvbHZQY3QpLFxuICAgICAgbWV0cmljOiBgJHtzdGF0ZS5zaWx2ZXJ9IHRhZWxzIFx1MDBCNyAke3N0YXRlLnJlZGVtcHRpb25zSG9ub3JlZH0vMyB3aW5kb3dzYCxcbiAgICAgIGRldGFpbDogJ1ZhdWx0IHJlc2VydmVzICYgaG9ub3JlZCBjaGFvIHJlZGVtcHRpb25zJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIG5hbWU6ICdNZXJjaGFudCBSZXB1dGF0aW9uJyxcbiAgICAgIGdyYWRlOiBsZXR0ZXJGcm9tU2NvcmUocmVwUGN0KSxcbiAgICAgIG1ldHJpYzogYCR7c3RhdGUucmVwdXRhdGlvbn0vMTAwIFx1MDBCNyAke3N0YXRlLnJhaWRzUmVwZWxsZWR9IHJhaWRzIHJlcGVsbGVkYCxcbiAgICAgIGRldGFpbDogJ1JvdXRlIHNhZmV0eSAmIFBheCBNb25nb2xpY2EgdHJ1c3QnLFxuICAgIH0sXG4gIF07XG5cbiAgY29uc3QgbGVzc29uczogc3RyaW5nW10gPSBbXTtcbiAgaWYgKHN0YXRlLnJlZGVtcHRpb25zSG9ub3JlZCA9PT0gMykge1xuICAgIGxlc3NvbnMucHVzaChcbiAgICAgICdTb3VuZCBSZXNlcnZlcyBCdWlsZCBUcnVzdDogWW91IGhvbm9yZWQgYWxsIDMgQ2hhbyBSZWRlbXB0aW9uIFdpbmRvd3MsIHByb3ZpbmcgaG93IGFkZXF1YXRlIHNpbHZlciByZXNlcnZlcyBrZWVwIHBhcGVyIGN1cnJlbmN5IHN0YWJsZS4nXG4gICAgKTtcbiAgfSBlbHNlIHtcbiAgICBsZXNzb25zLnB1c2goXG4gICAgICAnUGxhbiBBaGVhZCBmb3IgUmVkZW1wdGlvbnM6IFNhdmluZyBzaWx2ZXIgYmVmb3JlIHNjaGVkdWxlZCBSZWRlbXB0aW9uIFdpbmRvd3MgcHJldmVudHMgc3VkZGVuIGluZmxhdGlvbiBzcGlrZXMgYW5kIGxvc3Mgb2YgcHVibGljIHRydXN0LidcbiAgICApO1xuICB9XG5cbiAgaWYgKHN0YXRlLnJhaWRzUmVwZWxsZWQgPj0gMykge1xuICAgIGxlc3NvbnMucHVzaChcbiAgICAgICdQcmV2ZW50aW9uIFBheXMgT2ZmOiBTdGVhZHkgQ2FyYXZhbiBQcm90ZWN0aW9uIEZlZXMgZnVuZGVkIGVzY29ydHMgdGhhdCByZXBlbGxlZCBiYW5kaXRzIGFuZCB1bmxvY2tlZCBTYWZlIEFycml2YWwgQm9udXNlcy4nXG4gICAgKTtcbiAgfSBlbHNlIHtcbiAgICBsZXNzb25zLnB1c2goXG4gICAgICAnU2VjdXJpdHkgUHJvdGVjdHMgR3Jvd3RoOiBVbmRlcmZ1bmRpbmcgY2FyYXZhbiBlc2NvcnRzIGludml0ZXMgYmFuZGl0IGxvc3NlcyB0aGF0IGNvc3QgbW9yZSB0aGFuIHRoZSBwcm90ZWN0aW9uIGZlZSBpdHNlbGYuJ1xuICAgICk7XG4gIH1cblxuICBpZiAoc3RhdGUudG90YWxWb2x1bWUgPj0gMTUwMCkge1xuICAgIGxlc3NvbnMucHVzaChcbiAgICAgICdDcmVkaXQgJiBGYWlyIFRhcmlmZnMgTXVsdGlwbHkgVHJhZGU6IENvbWJpbmluZyBPcnRvcSBtZXJjaGFudCBsb2FucyB3aXRoIGJhbGFuY2VkIFJlbGF5IFRvbGxzIGtlcHQgU2lsayBSb2FkIGNvbW1lcmNlIGZsb3VyaXNoaW5nLidcbiAgICApO1xuICB9IGVsc2Uge1xuICAgIGxlc3NvbnMucHVzaChcbiAgICAgICdXYXRjaCB0aGUgVGFyaWZmIFRyYWRlLU9mZjogSGlnaCBSZWxheSBUb2xscyByYWlzZSByZXZlbnVlIHBlciBjYXJhdmFuLCBidXQgbG93ZXJpbmcgdGhlbSBzbGlnaHRseSBhbmQgaXNzdWluZyBPcnRvcSBsb2FucyBncm93cyB0b3RhbCB0cmFkZSB2b2x1bWUuJ1xuICAgICk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIG92ZXJhbGxHcmFkZSxcbiAgICBzY29yZSxcbiAgICBwaWxsYXJzLFxuICAgIGxlc3NvbnMsXG4gIH07XG59XG5cbmZ1bmN0aW9uIGNsYW1wKHZhbDogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIHZhbCkpO1xufVxuXG5mdW5jdGlvbiByb3VuZDEodmFsOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5yb3VuZCh2YWwgKiAxMCkgLyAxMDtcbn1cbiIsICJpbXBvcnQgeyBDSVRZX0hVQlMsIFRSQURFX1JPVVRFUyB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEFjdGl2ZUNhcmF2YW4sIENpdHlIdWIsIEZsb2F0aW5nUG9wdXAsIEdhbWVTdGF0ZVNuYXBzaG90IH0gZnJvbSAnLi90eXBlcyc7XG5cbmludGVyZmFjZSBNYXBUcmFuc2Zvcm0ge1xuICBkcmF3WDogbnVtYmVyO1xuICBkcmF3WTogbnVtYmVyO1xuICBkcmF3VzogbnVtYmVyO1xuICBkcmF3SDogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgU2lsa1JvYWRNYXBSZW5kZXJlciB7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcbiAgcHJpdmF0ZSBtYXBJbWcgPSBuZXcgSW1hZ2UoKTtcbiAgcHJpdmF0ZSBjYXJhdmFuSW1nID0gbmV3IEltYWdlKCk7XG4gIHByaXZhdGUgbWFwUmVhZHkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjYXJhdmFuUmVhZHkgPSBmYWxzZTtcblxuICBwcml2YXRlIGNhcmF2YW5zOiBBY3RpdmVDYXJhdmFuW10gPSBbXTtcbiAgcHJpdmF0ZSBwb3B1cHM6IEZsb2F0aW5nUG9wdXBbXSA9IFtdO1xuICBwcml2YXRlIG5leHRJZCA9IDE7XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgcmFpZEZsYXNoVGltZXIgPSAwO1xuICBwcml2YXRlIHNlbGVjdGVkQ2l0eUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB3aWR0aCA9IDEyODA7XG4gIHByaXZhdGUgaGVpZ2h0ID0gNzIwO1xuICBwcml2YXRlIHRyYW5zZm9ybTogTWFwVHJhbnNmb3JtID0geyBkcmF3WDogMCwgZHJhd1k6IDAsIGRyYXdXOiAxMjgwLCBkcmF3SDogNzIwIH07XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCkge1xuICAgIHRoaXMuY2FudmFzID0gY2FudmFzO1xuICAgIGNvbnN0IGNvbnRleHQgPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICBpZiAoIWNvbnRleHQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignQ291bGQgbm90IGluaXRpYWxpemUgMkQgbWFwIGNhbnZhcyBjb250ZXh0LicpO1xuICAgIH1cbiAgICB0aGlzLmN0eCA9IGNvbnRleHQ7XG5cbiAgICB0aGlzLm1hcEltZy5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICB0aGlzLm1hcFJlYWR5ID0gdHJ1ZTtcbiAgICAgIHRoaXMuY29tcHV0ZVRyYW5zZm9ybSgpO1xuICAgIH07XG4gICAgdGhpcy5tYXBJbWcuc3JjID0gJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9zaWxrX3JvYWRfbWFwLnBuZyc7XG5cbiAgICB0aGlzLmNhcmF2YW5JbWcub25sb2FkID0gKCkgPT4ge1xuICAgICAgdGhpcy5jYXJhdmFuUmVhZHkgPSB0cnVlO1xuICAgIH07XG4gICAgdGhpcy5jYXJhdmFuSW1nLnNyYyA9ICdhc3NldHMvc3ByaXRlcy9jYXJhdmFuX2ljb24ucG5nJztcblxuICAgIHRoaXMuc2VlZENhcmF2YW5zKCk7XG4gICAgdGhpcy5yZXNpemUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2VlZENhcmF2YW5zKCk6IHZvaWQge1xuICAgIHRoaXMuY2FyYXZhbnMgPSBbXTtcbiAgICBUUkFERV9ST1VURVMuZm9yRWFjaCgocm91dGUsIGlkeCkgPT4ge1xuICAgICAgLy8gVHdvIGNhcmF2YW5zIHBlciByb3V0ZSBtb3ZpbmcgaW4gb3Bwb3NpdGUgZGlyZWN0aW9ucyBmb3IgbGl2ZWx5IHRyYWRlIHRyYWZmaWNcbiAgICAgIHRoaXMuY2FyYXZhbnMucHVzaCh7XG4gICAgICAgIGlkOiB0aGlzLm5leHRJZCsrLFxuICAgICAgICByb3V0ZUlkOiByb3V0ZS5pZCxcbiAgICAgICAgZ29vZDogcm91dGUuZ29vZCxcbiAgICAgICAgcHJvZ3Jlc3M6IChpZHggKiAwLjIzKSAlIDEsXG4gICAgICAgIHNwZWVkOiAwLjA1NSArIGlkeCAqIDAuMDA4LFxuICAgICAgICBkaXJlY3Rpb246IDEsXG4gICAgICAgIGJvYlBoYXNlOiBpZHggKiAxLjQsXG4gICAgICAgIHJhaWRlZDogZmFsc2UsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuY2FyYXZhbnMucHVzaCh7XG4gICAgICAgIGlkOiB0aGlzLm5leHRJZCsrLFxuICAgICAgICByb3V0ZUlkOiByb3V0ZS5pZCxcbiAgICAgICAgZ29vZDogcm91dGUuZ29vZCxcbiAgICAgICAgcHJvZ3Jlc3M6ICgwLjUyICsgaWR4ICogMC4xOSkgJSAxLFxuICAgICAgICBzcGVlZDogMC4wNDggKyBpZHggKiAwLjAwNyxcbiAgICAgICAgZGlyZWN0aW9uOiAtMSxcbiAgICAgICAgYm9iUGhhc2U6IGlkeCAqIDIuMSArIDEsXG4gICAgICAgIHJhaWRlZDogZmFsc2UsXG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyByZXNpemUoKTogdm9pZCB7XG4gICAgY29uc3QgZHByID0gTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgMik7XG4gICAgdGhpcy53aWR0aCA9IHdpbmRvdy5pbm5lcldpZHRoO1xuICAgIHRoaXMuaGVpZ2h0ID0gd2luZG93LmlubmVySGVpZ2h0O1xuICAgIHRoaXMuY2FudmFzLndpZHRoID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcih0aGlzLndpZHRoICogZHByKSk7XG4gICAgdGhpcy5jYW52YXMuaGVpZ2h0ID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcih0aGlzLmhlaWdodCAqIGRwcikpO1xuICAgIHRoaXMuY3R4LnNldFRyYW5zZm9ybShkcHIsIDAsIDAsIGRwciwgMCwgMCk7XG4gICAgdGhpcy5jb21wdXRlVHJhbnNmb3JtKCk7XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVUcmFuc2Zvcm0oKTogdm9pZCB7XG4gICAgY29uc3QgaW1nVyA9IHRoaXMubWFwSW1nLm5hdHVyYWxXaWR0aCB8fCAyMDQ4O1xuICAgIGNvbnN0IGltZ0ggPSB0aGlzLm1hcEltZy5uYXR1cmFsSGVpZ2h0IHx8IDEwMjQ7XG4gICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1heCh0aGlzLndpZHRoIC8gaW1nVywgdGhpcy5oZWlnaHQgLyBpbWdIKTtcbiAgICBjb25zdCBkcmF3VyA9IGltZ1cgKiBzY2FsZTtcbiAgICBjb25zdCBkcmF3SCA9IGltZ0ggKiBzY2FsZTtcbiAgICBjb25zdCBkcmF3WCA9ICh0aGlzLndpZHRoIC0gZHJhd1cpICogMC41O1xuICAgIGNvbnN0IGRyYXdZID0gKHRoaXMuaGVpZ2h0IC0gZHJhd0gpICogMC41O1xuICAgIHRoaXMudHJhbnNmb3JtID0geyBkcmF3WCwgZHJhd1ksIGRyYXdXLCBkcmF3SCB9O1xuICB9XG5cbiAgcHJpdmF0ZSB0b1NjcmVlbihueDogbnVtYmVyLCBueTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy50cmFuc2Zvcm0uZHJhd1ggKyBueCAqIHRoaXMudHJhbnNmb3JtLmRyYXdXLFxuICAgICAgeTogdGhpcy50cmFuc2Zvcm0uZHJhd1kgKyBueSAqIHRoaXMudHJhbnNmb3JtLmRyYXdILFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgc2V0U2VsZWN0ZWRDaXR5KGNpdHlJZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRDaXR5SWQgPSBjaXR5SWQ7XG4gIH1cblxuICBwdWJsaWMgcGlja0NpdHkoY2xpZW50WDogbnVtYmVyLCBjbGllbnRZOiBudW1iZXIpOiBDaXR5SHViIHwgbnVsbCB7XG4gICAgY29uc3QgaGl0UmFkaXVzID0gMzI7XG4gICAgZm9yIChjb25zdCBodWIgb2YgQ0lUWV9IVUJTKSB7XG4gICAgICBjb25zdCBwdCA9IHRoaXMudG9TY3JlZW4oaHViLm54LCBodWIubnkpO1xuICAgICAgY29uc3QgZHggPSBjbGllbnRYIC0gcHQueDtcbiAgICAgIGNvbnN0IGR5ID0gY2xpZW50WSAtIHB0Lnk7XG4gICAgICBpZiAoZHggKiBkeCArIGR5ICogZHkgPD0gaGl0UmFkaXVzICogaGl0UmFkaXVzKSB7XG4gICAgICAgIHJldHVybiBodWI7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHVibGljIHNwYXduUG9wdXAobng6IG51bWJlciwgbnk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvciA9ICcjMTI0YzNlJyk6IHZvaWQge1xuICAgIHRoaXMucG9wdXBzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dElkKyssXG4gICAgICBueCxcbiAgICAgIG55LFxuICAgICAgdGV4dCxcbiAgICAgIGNvbG9yLFxuICAgICAgbGlmZTogMCxcbiAgICAgIG1heExpZmU6IDIuMyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyTW9udGhGZWVkYmFjayhcbiAgICByYWlkT2NjdXJyZWQ6IGJvb2xlYW4sXG4gICAgcmFpZFJlcGVsbGVkOiBib29sZWFuLFxuICAgIHRvbGxTaWx2ZXI6IG51bWJlcixcbiAgICByZWRlbXB0aW9uT2NjdXJyZWQ6IGJvb2xlYW4sXG4gICAgcmVkZW1wdGlvbkhvbm9yZWQ6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgaWYgKHJhaWRPY2N1cnJlZCAmJiAhcmFpZFJlcGVsbGVkKSB7XG4gICAgICB0aGlzLnJhaWRGbGFzaFRpbWVyID0gMS42O1xuICAgICAgdGhpcy5zcGF3blBvcHVwKDAuNDU1LCAwLjQxLCAnQmFuZGl0IFJhaWQhIENhcmdvIExvc3QnLCAnI2IwM2EyOCcpO1xuICAgIH0gZWxzZSBpZiAocmFpZE9jY3VycmVkICYmIHJhaWRSZXBlbGxlZCkge1xuICAgICAgdGhpcy5zcGF3blBvcHVwKDAuNDU1LCAwLjQxLCAnQmFuZGl0cyBSZXBlbGxlZCEgK0JvbnVzJywgJyMxMjRjM2UnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zcGF3blBvcHVwKDAuNjIsIDAuNDAsIGArJHt0b2xsU2lsdmVyfSBTaWx2ZXIgQ29sbGVjdGVkYCwgJyMxMjRjM2UnKTtcbiAgICB9XG5cbiAgICBpZiAocmVkZW1wdGlvbk9jY3VycmVkKSB7XG4gICAgICB0aGlzLnNwYXduUG9wdXAoXG4gICAgICAgIDAuNzg1LFxuICAgICAgICAwLjM3LFxuICAgICAgICByZWRlbXB0aW9uSG9ub3JlZCA/ICdDaGFvIFJlZGVlbWVkIScgOiAnU2lsdmVyIFNob3J0ZmFsbCEnLFxuICAgICAgICByZWRlbXB0aW9uSG9ub3JlZCA/ICcjMWI2YjU3JyA6ICcjYjAzYTI4J1xuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKGR0OiBudW1iZXIsIHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdDtcbiAgICBpZiAodGhpcy5yYWlkRmxhc2hUaW1lciA+IDApIHtcbiAgICAgIHRoaXMucmFpZEZsYXNoVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLnJhaWRGbGFzaFRpbWVyIC0gZHQpO1xuICAgIH1cblxuICAgIC8vIFNwZWVkIHNjYWxlcyBnZW50bHkgd2l0aCB0cmFkZSB2b2x1bWUgc28gZmxvdXJpc2hpbmcgdHJhZGUgbG9va3MgbGl2ZWx5IVxuICAgIGNvbnN0IHZvbHVtZVNjYWxlID0gMC43MiArIE1hdGgubWluKDEuNiwgc3RhdGUubGFzdEdvb2RzLnRvdGFsIC8gMTUwKSAqIDAuNjU7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY2FyYXZhbnMpIHtcbiAgICAgIGMucHJvZ3Jlc3MgKz0gYy5zcGVlZCAqIHZvbHVtZVNjYWxlICogZHQgKiBjLmRpcmVjdGlvbjtcbiAgICAgIGlmIChjLnByb2dyZXNzID4gMSkge1xuICAgICAgICBjLnByb2dyZXNzID0gMTtcbiAgICAgICAgYy5kaXJlY3Rpb24gPSAtMTtcbiAgICAgIH0gZWxzZSBpZiAoYy5wcm9ncmVzcyA8IDApIHtcbiAgICAgICAgYy5wcm9ncmVzcyA9IDA7XG4gICAgICAgIGMuZGlyZWN0aW9uID0gMTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5wb3B1cHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIHRoaXMucG9wdXBzW2ldLmxpZmUgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5wb3B1cHNbaV0ubGlmZSA+PSB0aGlzLnBvcHVwc1tpXS5tYXhMaWZlKSB7XG4gICAgICAgIHRoaXMucG9wdXBzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgdGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpO1xuXG4gICAgLy8gMS4gUGFyY2htZW50IE1hcCBCYWNrZHJvcFxuICAgIGlmICh0aGlzLm1hcFJlYWR5KSB7XG4gICAgICBjdHguZHJhd0ltYWdlKFxuICAgICAgICB0aGlzLm1hcEltZyxcbiAgICAgICAgdGhpcy50cmFuc2Zvcm0uZHJhd1gsXG4gICAgICAgIHRoaXMudHJhbnNmb3JtLmRyYXdZLFxuICAgICAgICB0aGlzLnRyYW5zZm9ybS5kcmF3VyxcbiAgICAgICAgdGhpcy50cmFuc2Zvcm0uZHJhd0hcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2VmZTJjNic7XG4gICAgICBjdHguZmlsbFJlY3QoMCwgMCwgdGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpO1xuICAgIH1cblxuICAgIC8vIFNvZnQgd2FybSBwYXJjaG1lbnQgdmlnbmV0dGUgc28gSFVEIHBhbmVscyByZWFkIHdpdGggaGlnaCBjb250cmFzdFxuICAgIGNvbnN0IHZpZ25ldHRlID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KFxuICAgICAgdGhpcy53aWR0aCAqIDAuNSxcbiAgICAgIHRoaXMuaGVpZ2h0ICogMC40OCxcbiAgICAgIE1hdGgubWluKHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KSAqIDAuMjUsXG4gICAgICB0aGlzLndpZHRoICogMC41LFxuICAgICAgdGhpcy5oZWlnaHQgKiAwLjUsXG4gICAgICBNYXRoLm1heCh0aGlzLndpZHRoLCB0aGlzLmhlaWdodCkgKiAwLjc1XG4gICAgKTtcbiAgICB2aWduZXR0ZS5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjQ0LCAyMzQsIDIxMywgMC4wNCknKTtcbiAgICB2aWduZXR0ZS5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMzQsIDI0LCAxNSwgMC4zNCknKTtcbiAgICBjdHguZmlsbFN0eWxlID0gdmlnbmV0dGU7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KTtcblxuICAgIC8vIDIuIFRyYWRlIFJvdXRlIEFyY3NcbiAgICBjb25zdCBodWJCeUlkID0gbmV3IE1hcChDSVRZX0hVQlMubWFwKChoKSA9PiBbaC5pZCwgaF0pKTtcbiAgICBjb25zdCBkYXNoT2Zmc2V0ID0gLSh0aGlzLmVsYXBzZWQgKiAyMik7XG5cbiAgICBmb3IgKGNvbnN0IHJvdXRlIG9mIFRSQURFX1JPVVRFUykge1xuICAgICAgY29uc3QgYSA9IGh1YkJ5SWQuZ2V0KHJvdXRlLmZyb20pO1xuICAgICAgY29uc3QgYiA9IGh1YkJ5SWQuZ2V0KHJvdXRlLnRvKTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHAwID0gdGhpcy50b1NjcmVlbihhLm54LCBhLm55KTtcbiAgICAgIGNvbnN0IHAyID0gdGhpcy50b1NjcmVlbihiLm54LCBiLm55KTtcbiAgICAgIGNvbnN0IGN0cmwgPSB0aGlzLnRvU2NyZWVuKChhLm54ICsgYi5ueCkgKiAwLjUsIChhLm55ICsgYi5ueSkgKiAwLjUgKyByb3V0ZS5jdXJ2ZVkpO1xuXG4gICAgICAvLyBTb2Z0IHBhcmNobWVudCB1bmRlci1nbG93IGZvciBsZWdpYmlsaXR5IG92ZXIgbW91bnRhaW4gc2hhZGluZ1xuICAgICAgY3R4LnNhdmUoKTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8ocDAueCwgcDAueSk7XG4gICAgICBjdHgucXVhZHJhdGljQ3VydmVUbyhjdHJsLngsIGN0cmwueSwgcDIueCwgcDIueSk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgyNDksIDI0MSwgMjI0LCAwLjcyKSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gNjtcbiAgICAgIGN0eC5saW5lQ2FwID0gJ3JvdW5kJztcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgLy8gTWFpbiBhbmltYXRlZCB0cmFkZSBjb3JyaWRvclxuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhwMC54LCBwMC55KTtcbiAgICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKGN0cmwueCwgY3RybC55LCBwMi54LCBwMi55KTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IHRoaXMucmFpZEZsYXNoVGltZXIgPiAwID8gJyNiMDNhMjgnIDogcm91dGUuY29sb3I7XG4gICAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbMTAsIDddKTtcbiAgICAgIGN0eC5saW5lRGFzaE9mZnNldCA9IGRhc2hPZmZzZXQ7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIC8vIDMuIEFuaW1hdGVkIENhcmF2YW5zIGFsb25nIHJvdXRlc1xuICAgIGNvbnN0IHJvdXRlQnlJZCA9IG5ldyBNYXAoVFJBREVfUk9VVEVTLm1hcCgocikgPT4gW3IuaWQsIHJdKSk7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY2FyYXZhbnMpIHtcbiAgICAgIGNvbnN0IHJvdXRlID0gcm91dGVCeUlkLmdldChjLnJvdXRlSWQpO1xuICAgICAgaWYgKCFyb3V0ZSkgY29udGludWU7XG4gICAgICBjb25zdCBhID0gaHViQnlJZC5nZXQocm91dGUuZnJvbSk7XG4gICAgICBjb25zdCBiID0gaHViQnlJZC5nZXQocm91dGUudG8pO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgcDAgPSB0aGlzLnRvU2NyZWVuKGEubngsIGEubnkpO1xuICAgICAgY29uc3QgcDIgPSB0aGlzLnRvU2NyZWVuKGIubngsIGIubnkpO1xuICAgICAgY29uc3QgY3RybCA9IHRoaXMudG9TY3JlZW4oKGEubnggKyBiLm54KSAqIDAuNSwgKGEubnkgKyBiLm55KSAqIDAuNSArIHJvdXRlLmN1cnZlWSk7XG5cbiAgICAgIGNvbnN0IHQgPSBjLnByb2dyZXNzO1xuICAgICAgY29uc3QgbXQgPSAxIC0gdDtcbiAgICAgIGNvbnN0IHggPSBtdCAqIG10ICogcDAueCArIDIgKiBtdCAqIHQgKiBjdHJsLnggKyB0ICogdCAqIHAyLng7XG4gICAgICBjb25zdCB5ID0gbXQgKiBtdCAqIHAwLnkgKyAyICogbXQgKiB0ICogY3RybC55ICsgdCAqIHQgKiBwMi55O1xuXG4gICAgICAvLyBUYW5nZW50IFggZGV0ZXJtaW5lcyBmYWNpbmcgZGlyZWN0aW9uIChjYXJhdmFuX2ljb24gZmFjZXMgcmlnaHQpXG4gICAgICBjb25zdCBkeCA9ICgyICogbXQgKiAoY3RybC54IC0gcDAueCkgKyAyICogdCAqIChwMi54IC0gY3RybC54KSkgKiBjLmRpcmVjdGlvbjtcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDUuMiArIGMuYm9iUGhhc2UpICogMi4yO1xuXG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LnRyYW5zbGF0ZSh4LCB5ICsgYm9iIC0gNik7XG4gICAgICAvLyBTb2Z0IGdyb3VuZCBzaGFkb3dcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgzOCwgMjgsIDE4LCAwLjI1KSc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguZWxsaXBzZSgwLCAxNCAtIGJvYiwgMTQsIDQuNSwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGwoKTtcblxuICAgICAgaWYgKHRoaXMuY2FyYXZhblJlYWR5KSB7XG4gICAgICAgIGNvbnN0IHNpemUgPSB0aGlzLndpZHRoIDwgNjgwID8gMzAgOiAzODtcbiAgICAgICAgaWYgKGR4IDwgMCkge1xuICAgICAgICAgIGN0eC5zY2FsZSgtMSwgMSk7XG4gICAgICAgIH1cbiAgICAgICAgY3R4LmRyYXdJbWFnZSh0aGlzLmNhcmF2YW5JbWcsIC1zaXplICogMC41LCAtc2l6ZSAqIDAuNSwgc2l6ZSwgc2l6ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gcm91dGUuY29sb3I7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LmFyYygwLCAwLCA3LCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICB9XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIC8vIDQuIENpdHkgSHViIE1lZGFsbGlvbnMgJiBDcmlzcCBQYXJjaG1lbnQgTmFtZXBsYXRlc1xuICAgIGZvciAoY29uc3QgaHViIG9mIENJVFlfSFVCUykge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLnRvU2NyZWVuKGh1Yi5ueCwgaHViLm55KTtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSB0aGlzLnNlbGVjdGVkQ2l0eUlkID09PSBodWIuaWQ7XG4gICAgICBjb25zdCBwdWxzZSA9IGlzU2VsZWN0ZWQgPyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA1KSAqIDIuNSA6IDA7XG5cbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAvLyBPdXRlciBqYWRlL2dvbGQgcmluZ1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhwdC54LCBwdC55LCAxMSArIHB1bHNlLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gaXNTZWxlY3RlZCA/ICcjZDhhOTRiJyA6ICcjZjlmMWUwJztcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGlzU2VsZWN0ZWQgPyAnIzEyNGMzZScgOiAnIzFiNmI1Nyc7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIC8vIElubmVyIHNlYWwgZG90XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHB0LngsIHB0LnksIDQuNSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjYjAzYTI4JztcbiAgICAgIGN0eC5maWxsKCk7XG5cbiAgICAgIC8vIE5hbWVwbGF0ZSBwaWxsXG4gICAgICBjdHguZm9udCA9ICc3MDAgMTRweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgICAgY29uc3QgbGFiZWwgPSBodWIubmFtZTtcbiAgICAgIGNvbnN0IHRleHRXID0gY3R4Lm1lYXN1cmVUZXh0KGxhYmVsKS53aWR0aDtcbiAgICAgIGNvbnN0IHBhZFggPSA4O1xuICAgICAgY29uc3QgYm94VyA9IHRleHRXICsgcGFkWCAqIDI7XG4gICAgICBjb25zdCBib3hIID0gMjI7XG4gICAgICBjb25zdCBib3hYID0gcHQueCAtIGJveFcgKiAwLjU7XG4gICAgICBjb25zdCBib3hZID0gcHQueSArIDE1O1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjQ5LCAyNDEsIDIyNCwgMC45NCknO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNzQsIDUzLCAzMiwgMC40NSknO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuMjtcbiAgICAgIHJvdW5kUmVjdChjdHgsIGJveFgsIGJveFksIGJveFcsIGJveEgsIDYpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjMjYxYzEyJztcbiAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICAgIGN0eC5maWxsVGV4dChsYWJlbCwgcHQueCwgYm94WSArIGJveEggKiAwLjUgKyAwLjUpO1xuICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICB9XG5cbiAgICAvLyA1LiBGbG9hdGluZyBFdmVudCBQb3B1cHNcbiAgICBmb3IgKGNvbnN0IHBvcCBvZiB0aGlzLnBvcHVwcykge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLnRvU2NyZWVuKHBvcC5ueCwgcG9wLm55KTtcbiAgICAgIGNvbnN0IHByb2dyZXNzID0gcG9wLmxpZmUgLyBwb3AubWF4TGlmZTtcbiAgICAgIGNvbnN0IGFscGhhID0gcHJvZ3Jlc3MgPCAwLjc1ID8gMSA6IE1hdGgubWF4KDAsICgxIC0gcHJvZ3Jlc3MpIC8gMC4yNSk7XG4gICAgICBjb25zdCByaXNlWSA9IHByb2dyZXNzICogMzQ7XG5cbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHguZ2xvYmFsQWxwaGEgPSBhbHBoYTtcbiAgICAgIGN0eC5mb250ID0gJzcwMCAxNXB4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZic7XG4gICAgICBjb25zdCB0dyA9IGN0eC5tZWFzdXJlVGV4dChwb3AudGV4dCkud2lkdGg7XG4gICAgICBjb25zdCBidyA9IHR3ICsgMTg7XG4gICAgICBjb25zdCBiaCA9IDI4O1xuICAgICAgY29uc3QgYnggPSBwdC54IC0gYncgKiAwLjU7XG4gICAgICBjb25zdCBieSA9IHB0LnkgLSAzNCAtIHJpc2VZO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjUwLCAyNDMsIDIyNiwgMC45NiknO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gcG9wLmNvbG9yO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgICByb3VuZFJlY3QoY3R4LCBieCwgYnksIGJ3LCBiaCwgOCk7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gcG9wLmNvbG9yO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgY3R4LmZpbGxUZXh0KHBvcC50ZXh0LCBwdC54LCBieSArIGJoICogMC41KTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIHByb3RlY3Rpb24gc3RhdHVzIHdhdGVybWFyayB3aGVuIGluZmxhdGlvbiBpcyBoaWdoXG4gICAgaWYgKHN0YXRlLmluZmxhdGlvbiA+PSA3LjUpIHtcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMTc2LCA1OCwgNDAsIDAuMDgpJztcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiByb3VuZFJlY3QoXG4gIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgdzogbnVtYmVyLFxuICBoOiBudW1iZXIsXG4gIHI6IG51bWJlclxuKTogdm9pZCB7XG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4Lm1vdmVUbyh4ICsgciwgeSk7XG4gIGN0eC5saW5lVG8oeCArIHcgLSByLCB5KTtcbiAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oeCArIHcsIHksIHggKyB3LCB5ICsgcik7XG4gIGN0eC5saW5lVG8oeCArIHcsIHkgKyBoIC0gcik7XG4gIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHggKyB3LCB5ICsgaCwgeCArIHcgLSByLCB5ICsgaCk7XG4gIGN0eC5saW5lVG8oeCArIHIsIHkgKyBoKTtcbiAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oeCwgeSArIGgsIHgsIHkgKyBoIC0gcik7XG4gIGN0eC5saW5lVG8oeCwgeSArIHIpO1xuICBjdHgucXVhZHJhdGljQ3VydmVUbyh4LCB5LCB4ICsgciwgeSk7XG4gIGN0eC5jbG9zZVBhdGgoKTtcbn1cbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgTGVkZ2VyQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IENPTkNFUFRfUE9QVVBTLCBHTE9TU0FSWV9URVJNUywgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuL2VkdWNhdGlvbic7XG5pbXBvcnQgeyBTaWxrUm9hZE1hcFJlbmRlcmVyIH0gZnJvbSAnLi9tYXBSZW5kZXJlcic7XG5pbXBvcnQge1xuICBNT05USF9OQU1FUyxcbiAgYWR2YW5jZVNpbXVsYXRpb25Nb250aCxcbiAgYnVpbGRBbm51YWxBdWRpdCxcbiAgY3JlYXRlSW5pdGlhbFN0YXRlLFxuICBmb3JlY2FzdE5leHRNb250aCxcbiAgZ2V0TmV4dFJlZGVtcHRpb25JbmZvLFxufSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUge1xuICBDb25jZXB0TW9kYWxEYXRhLFxuICBHYW1lSGFuZGxlLFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgTW9udGhseVJlY29yZCxcbiAgUG9saWN5U2V0dGluZ3MsXG4gIFNhdmVkUHJvZmlsZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IERFRkFVTFRfUFJPRklMRTogU2F2ZWRQcm9maWxlID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIGJlc3RHcmFkZTogbnVsbCxcbiAgeWVhcnNDb21wbGV0ZWQ6IDAsXG4gIHR1dG9yaWFsQ29tcGxldGVkOiBmYWxzZSxcbn07XG5cbmNsYXNzIFNpbGtSb2FkTGVkZ2VyQXBwIHtcbiAgcHJpdmF0ZSBzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgcHJpdmF0ZSBwcm9maWxlOiBTYXZlZFByb2ZpbGUgPSB7IC4uLkRFRkFVTFRfUFJPRklMRSB9O1xuICBwcml2YXRlIG1hcDogU2lsa1JvYWRNYXBSZW5kZXJlcjtcbiAgcHJpdmF0ZSBhdWRpbyA9IG5ldyBMZWRnZXJBdWRpbygpO1xuXG4gIHByaXZhdGUgcmFmSWQgPSAwO1xuICBwcml2YXRlIGxhc3RUaW1lc3RhbXAgPSAwO1xuXG4gIC8vIFR1dG9yaWFsICYgY29uY2VwdCBxdWV1ZSBzdGF0ZVxuICBwcml2YXRlIHR1dG9yaWFsSW5kZXggPSAtMTtcbiAgcHJpdmF0ZSBjb25jZXB0UXVldWU6IENvbmNlcHRNb2RhbERhdGFbXSA9IFtdO1xuICBwcml2YXRlIGFjdGl2ZUNvbmNlcHQ6IENvbmNlcHRNb2RhbERhdGEgfCBudWxsID0gbnVsbDtcblxuICAvLyBET00gUmVmZXJlbmNlc1xuICBwcml2YXRlIGVsVGl0bGUgPSBtdXN0RWwoJ3RpdGxlLXNjcmVlbicpO1xuICBwcml2YXRlIGVsQXBwUm9vdCA9IG11c3RFbCgnYXBwLXJvb3QnKTtcbiAgcHJpdmF0ZSBlbFRpdGxlUmVjb3JkID0gbXVzdEVsKCd0aXRsZS1iZXN0LXJlY29yZCcpO1xuICBwcml2YXRlIGVsRGF0ZSA9IG11c3RFbCgnaHVkLWRhdGUnKTtcblxuICBwcml2YXRlIGVsS3BpU2lsdmVyID0gbXVzdEVsKCdrcGktc2lsdmVyJyk7XG4gIHByaXZhdGUgZWxLcGlDaGFvID0gbXVzdEVsKCdrcGktY2hhbycpO1xuICBwcml2YXRlIGVsS3BpSW5mbGF0aW9uID0gbXVzdEVsKCdrcGktaW5mbGF0aW9uJyk7XG4gIHByaXZhdGUgZWxLcGlSZXAgPSBtdXN0RWwoJ2twaS1yZXB1dGF0aW9uJyk7XG5cbiAgcHJpdmF0ZSBlbFZhbFNpbHZlciA9IG11c3RFbCgndmFsLXNpbHZlcicpO1xuICBwcml2YXRlIGVsVmFsQ2hhbyA9IG11c3RFbCgndmFsLWNoYW8nKTtcbiAgcHJpdmF0ZSBlbFZhbEluZmxhdGlvbiA9IG11c3RFbCgndmFsLWluZmxhdGlvbicpO1xuICBwcml2YXRlIGVsVmFsUmVwID0gbXVzdEVsKCd2YWwtcmVwdXRhdGlvbicpO1xuXG4gIHByaXZhdGUgZWxSZWRlbXB0aW9uQmFubmVyID0gbXVzdEVsKCdyZWRlbXB0aW9uLWJhbm5lcicpO1xuICBwcml2YXRlIGVsRXZlbnRUaWNrZXIgPSBtdXN0RWwoJ2V2ZW50LXRpY2tlcicpO1xuICBwcml2YXRlIGVsQ2l0eUluc3BlY3RvciA9IG11c3RFbCgnY2l0eS1pbnNwZWN0b3InKTtcbiAgcHJpdmF0ZSBlbENpdHlOYW1lID0gbXVzdEVsKCdjaXR5LW5hbWUnKTtcbiAgcHJpdmF0ZSBlbENpdHlEZXNjID0gbXVzdEVsKCdjaXR5LWRlc2MnKTtcblxuICBwcml2YXRlIGVsQmFja2luZ1BjdCA9IG11c3RFbCgnYmFja2luZy1wY3QnKTtcbiAgcHJpdmF0ZSBlbFNjYWxlc0ltZyA9IG11c3RFbCgnc2NhbGVzLWltZycpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG4gIHByaXZhdGUgZWxTY2FsZXNTdGF0dXMgPSBtdXN0RWwoJ3NjYWxlcy1zdGF0dXMnKTtcbiAgcHJpdmF0ZSBlbEJhY2tpbmdGaWxsID0gbXVzdEVsKCdiYWNraW5nLWZpbGwnKTtcbiAgcHJpdmF0ZSBlbFZhbFNpbGsgPSBtdXN0RWwoJ3ZhbC1zaWxrJyk7XG4gIHByaXZhdGUgZWxWYWxTcGljZSA9IG11c3RFbCgndmFsLXNwaWNlJyk7XG4gIHByaXZhdGUgZWxWYWxQb3JjZWxhaW4gPSBtdXN0RWwoJ3ZhbC1wb3JjZWxhaW4nKTtcbiAgcHJpdmF0ZSBlbFNwYXJrbGluZSA9IG11c3RFbCgnc3BhcmtsaW5lLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuXG4gIHByaXZhdGUgc2xQcm90ZWN0aW9uID0gbXVzdEVsKCdzbGlkZXItcHJvdGVjdGlvbicpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgc2xUb2xsID0gbXVzdEVsKCdzbGlkZXItdG9sbCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgc2xPcnRvcSA9IG11c3RFbCgnc2xpZGVyLW9ydG9xJykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSBsYmxQcm90ZWN0aW9uID0gbXVzdEVsKCdsYmwtcHJvdGVjdGlvbicpO1xuICBwcml2YXRlIGxibFRvbGwgPSBtdXN0RWwoJ2xibC10b2xsJyk7XG4gIHByaXZhdGUgbGJsT3J0b3EgPSBtdXN0RWwoJ2xibC1vcnRvcScpO1xuICBwcml2YXRlIGhpbnRQcm90ZWN0aW9uID0gbXVzdEVsKCdoaW50LXByb3RlY3Rpb24nKTtcbiAgcHJpdmF0ZSBoaW50VG9sbCA9IG11c3RFbCgnaGludC10b2xsJyk7XG4gIHByaXZhdGUgaGludE9ydG9xID0gbXVzdEVsKCdoaW50LW9ydG9xJyk7XG4gIHByaXZhdGUgZWxGb3JlY2FzdCA9IG11c3RFbCgnZm9yZWNhc3QtYm94Jyk7XG4gIHByaXZhdGUgYnRuQWR2YW5jZSA9IG11c3RFbCgnYnRuLWFkdmFuY2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gbXVzdEVsKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgbW9kYWxDb25jZXB0ID0gbXVzdEVsKCdtb2RhbC1jb25jZXB0Jyk7XG4gIHByaXZhdGUgZWxDb25jZXB0VGFnID0gbXVzdEVsKCdjb25jZXB0LXRhZycpO1xuICBwcml2YXRlIGVsQ29uY2VwdFRpdGxlID0gbXVzdEVsKCdjb25jZXB0LXRpdGxlJyk7XG4gIHByaXZhdGUgZWxDb25jZXB0Qm9keSA9IG11c3RFbCgnY29uY2VwdC1ib2R5Jyk7XG4gIHByaXZhdGUgZWxDb25jZXB0Q2FsbG91dCA9IG11c3RFbCgnY29uY2VwdC1jYWxsb3V0Jyk7XG4gIHByaXZhdGUgZWxDb25jZXB0RG90cyA9IG11c3RFbCgnY29uY2VwdC1kb3RzJyk7XG4gIHByaXZhdGUgYnRuQ29uY2VwdFByaW1hcnkgPSBtdXN0RWwoJ2J0bi1jb25jZXB0LXByaW1hcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Db25jZXB0U2Vjb25kYXJ5ID0gbXVzdEVsKCdidG4tY29uY2VwdC1zZWNvbmRhcnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIG1vZGFsR2xvc3NhcnkgPSBtdXN0RWwoJ21vZGFsLWdsb3NzYXJ5Jyk7XG4gIHByaXZhdGUgZWxHbG9zc2FyeUxpc3QgPSBtdXN0RWwoJ2dsb3NzYXJ5LWxpc3QnKTtcblxuICBwcml2YXRlIG1vZGFsQXVkaXQgPSBtdXN0RWwoJ21vZGFsLWF1ZGl0Jyk7XG4gIHByaXZhdGUgZWxBdWRpdEhlYWRsaW5lID0gbXVzdEVsKCdhdWRpdC1oZWFkbGluZScpO1xuICBwcml2YXRlIGVsQXVkaXRTY29yZUxpbmUgPSBtdXN0RWwoJ2F1ZGl0LXNjb3JlLWxpbmUnKTtcbiAgcHJpdmF0ZSBlbEF1ZGl0T3ZlcmFsbCA9IG11c3RFbCgnYXVkaXQtb3ZlcmFsbC1sZXR0ZXInKTtcbiAgcHJpdmF0ZSBlbEF1ZGl0R3JpZCA9IG11c3RFbCgnYXVkaXQtZ3JpZCcpO1xuICBwcml2YXRlIGVsQXVkaXRMZXNzb25zID0gbXVzdEVsKCdhdWRpdC1sZXNzb25zJyk7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgY29uc3QgY2FudmFzID0gbXVzdEVsKCdtYXAtY2FudmFzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQ7XG4gICAgdGhpcy5tYXAgPSBuZXcgU2lsa1JvYWRNYXBSZW5kZXJlcihjYW52YXMpO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMucmVuZGVyR2xvc3NhcnkobnVsbCk7XG4gICAgdGhpcy5yZWdpc3RlcldpbmRvd0hhbmRsZSgpO1xuICAgIHZvaWQgdGhpcy5pbml0QXN5bmMoKTtcbiAgICB0aGlzLnN0YXJ0TG9vcCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBpbml0QXN5bmMoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAgdGhpcy5hdWRpby5wcmVsb2FkKCkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKSxcbiAgICAgIHRoaXMuaHlkcmF0ZVByb2ZpbGUoKSxcbiAgICAgIGRvY3VtZW50LmZvbnRzPy5yZWFkeS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpLFxuICAgIF0pO1xuICAgIHRoaXMudXBkYXRlTXV0ZUxhYmVsKCk7XG4gICAgdGhpcy5yZW5kZXJUaXRsZVJlY29yZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBoeWRyYXRlUHJvZmlsZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCByYXcgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZWRQcm9maWxlPignc2lsa19yb2FkX3Byb2ZpbGUnLCBERUZBVUxUX1BST0ZJTEUpO1xuICAgIGlmIChyYXcgJiYgdHlwZW9mIHJhdyA9PT0gJ29iamVjdCcpIHtcbiAgICAgIHRoaXMucHJvZmlsZSA9IHtcbiAgICAgICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUocmF3LmJlc3RTY29yZSkgPyByYXcuYmVzdFNjb3JlIDogMCxcbiAgICAgICAgYmVzdEdyYWRlOiByYXcuYmVzdEdyYWRlID8/IG51bGwsXG4gICAgICAgIHllYXJzQ29tcGxldGVkOiBOdW1iZXIuaXNGaW5pdGUocmF3LnllYXJzQ29tcGxldGVkKSA/IHJhdy55ZWFyc0NvbXBsZXRlZCA6IDAsXG4gICAgICAgIHR1dG9yaWFsQ29tcGxldGVkOiBCb29sZWFuKHJhdy50dXRvcmlhbENvbXBsZXRlZCksXG4gICAgICB9O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGl0bGVSZWNvcmQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucHJvZmlsZS5iZXN0R3JhZGUpIHtcbiAgICAgIHRoaXMuZWxUaXRsZVJlY29yZC50ZXh0Q29udGVudCA9IGBCZXN0IEFubnVhbCBBdWRpdDogR3JhZGUgJHt0aGlzLnByb2ZpbGUuYmVzdEdyYWRlfSAoJHt0aGlzLnByb2ZpbGUuYmVzdFNjb3JlfS8xMDAwKSBcdTAwQjcgWWVhcnMgQ29tcGxldGVkOiAke3RoaXMucHJvZmlsZS55ZWFyc0NvbXBsZXRlZH1gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVsVGl0bGVSZWNvcmQudGV4dENvbnRlbnQgPSAnMTItTW9udGggSW50ZXJhY3RpdmUgSy0xMiBFY29ub21pY3MgU2ltdWxhdGlvbic7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCAoKSA9PiB7XG4gICAgICB0aGlzLm1hcC5yZXNpemUoKTtcbiAgICAgIHRoaXMuZHJhd1NwYXJrbGluZSgpO1xuICAgIH0pO1xuXG4gICAgLy8gVGl0bGUgYWN0aW9uc1xuICAgIG11c3RFbCgnYnRuLXN0YXJ0LWdhbWUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc3RhbXAnKTtcbiAgICAgIHRoaXMuc3RhcnRHYW1lKHRydWUpO1xuICAgIH0pO1xuICAgIG11c3RFbCgnYnRuLXRpdGxlLWdsb3NzYXJ5JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3RpY2snKTtcbiAgICAgIHRoaXMub3Blbkdsb3NzYXJ5KG51bGwpO1xuICAgIH0pO1xuXG4gICAgLy8gVG9wIGJhciBhY3Rpb25zXG4gICAgbXVzdEVsKCdidG4tZ2xvc3NhcnknKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndGljaycpO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnkobnVsbCk7XG4gICAgfSk7XG4gICAgbXVzdEVsKCdidG4tdHV0b3JpYWwnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndGljaycpO1xuICAgICAgdGhpcy5vcGVuVHV0b3JpYWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMudXBkYXRlTXV0ZUxhYmVsKCk7XG4gICAgfSk7XG5cbiAgICAvLyBNYXAgY2xpY2sgZm9yIGNpdHkgaHViIGluc3BlY3Rpb25cbiAgICBjb25zdCBjYW52YXMgPSBtdXN0RWwoJ21hcC1jYW52YXMnKTtcbiAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCAoZXYpID0+IHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBjb25zdCBjaXR5ID0gdGhpcy5tYXAucGlja0NpdHkoZXYuY2xpZW50WCwgZXYuY2xpZW50WSk7XG4gICAgICBpZiAoY2l0eSkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3RpY2snKTtcbiAgICAgICAgdGhpcy5tYXAuc2V0U2VsZWN0ZWRDaXR5KGNpdHkuaWQpO1xuICAgICAgICB0aGlzLmVsQ2l0eU5hbWUudGV4dENvbnRlbnQgPSBgJHtjaXR5Lm5hbWV9IFx1MDBCNyAke2NpdHkucmVnaW9ufWA7XG4gICAgICAgIHRoaXMuZWxDaXR5RGVzYy5pbm5lckhUTUwgPSBgPHN0cm9uZz5TcGVjaWFsdHk6PC9zdHJvbmc+ICR7Y2l0eS5zcGVjaWFsdHl9PGJyLz4ke2NpdHkuZGVzY3JpcHRpb259YDtcbiAgICAgICAgdGhpcy5lbENpdHlJbnNwZWN0b3IuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLm1hcC5zZXRTZWxlY3RlZENpdHkobnVsbCk7XG4gICAgICAgIHRoaXMuZWxDaXR5SW5zcGVjdG9yLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIG11c3RFbCgnYnRuLWNsb3NlLWNpdHknKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMubWFwLnNldFNlbGVjdGVkQ2l0eShudWxsKTtcbiAgICAgIHRoaXMuZWxDaXR5SW5zcGVjdG9yLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgLy8gUG9saWN5IHNsaWRlcnNcbiAgICBjb25zdCBvblNsaWRlckNoYW5nZSA9ICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndGljaycsIDAuMDgpO1xuICAgICAgdGhpcy5zdGF0ZS5wb2xpY3kucHJvdGVjdGlvbkZlZSA9IE51bWJlcih0aGlzLnNsUHJvdGVjdGlvbi52YWx1ZSk7XG4gICAgICB0aGlzLnN0YXRlLnBvbGljeS5yZWxheVRvbGwgPSBOdW1iZXIodGhpcy5zbFRvbGwudmFsdWUpO1xuICAgICAgdGhpcy5zdGF0ZS5wb2xpY3kub3J0b3FMb2FucyA9IE51bWJlcih0aGlzLnNsT3J0b3EudmFsdWUpO1xuICAgICAgdGhpcy5zeW5jSHVkKCk7XG4gICAgfTtcbiAgICB0aGlzLnNsUHJvdGVjdGlvbi5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsIG9uU2xpZGVyQ2hhbmdlKTtcbiAgICB0aGlzLnNsVG9sbC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsIG9uU2xpZGVyQ2hhbmdlKTtcbiAgICB0aGlzLnNsT3J0b3EuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCBvblNsaWRlckNoYW5nZSk7XG5cbiAgICAvLyBBZHZhbmNlIG1vbnRoIGJ1dHRvblxuICAgIHRoaXMuYnRuQWR2YW5jZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuaGFuZGxlQWR2YW5jZU1vbnRoKCk7XG4gICAgfSk7XG5cbiAgICAvLyBDb25jZXB0IC8gVHV0b3JpYWwgbW9kYWwgYnV0dG9uc1xuICAgIHRoaXMuYnRuQ29uY2VwdFByaW1hcnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3RpY2snKTtcbiAgICAgIHRoaXMuYWR2YW5jZUNvbmNlcHRPclR1dG9yaWFsKCk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5Db25jZXB0U2Vjb25kYXJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd0aWNrJyk7XG4gICAgICB0aGlzLnNraXBUdXRvcmlhbE9yRGlzbWlzcygpO1xuICAgIH0pO1xuXG4gICAgLy8gR2xvc3NhcnkgY2xvc2UgJiB0ZXJtIGRlZXAtbGlua3NcbiAgICBtdXN0RWwoJ2J0bi1jbG9zZS1nbG9zc2FyeScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd0aWNrJyk7XG4gICAgICB0aGlzLm1vZGFsR2xvc3NhcnkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnN5bmNNb2RhbFZpc2liaWxpdHkoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtdGVybV0nKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3RpY2snKTtcbiAgICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoZWwuZGF0YXNldC50ZXJtID8/IG51bGwpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBBdWRpdCBtb2RhbCBidXR0b25zXG4gICAgbXVzdEVsKCdidG4tYXVkaXQtZ2xvc3NhcnknKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndGljaycpO1xuICAgICAgdGhpcy5vcGVuR2xvc3NhcnkobnVsbCk7XG4gICAgfSk7XG4gICAgbXVzdEVsKCdidG4tcmVzdGFydCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzdGFtcCcpO1xuICAgICAgdGhpcy5yZXN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIChFbnRlci9TcGFjZSB0byBhZHZhbmNlIHdoZW4gbm8gbW9kYWwgaXMgb3BlbiwgRXNjYXBlIHRvIGNsb3NlIGdsb3NzYXJ5KVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGV2KSA9PiB7XG4gICAgICBpZiAoZXYua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgICBpZiAoIXRoaXMubW9kYWxHbG9zc2FyeS5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICAgICAgdGhpcy5tb2RhbEdsb3NzYXJ5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICAgIHRoaXMuc3luY01vZGFsVmlzaWJpbGl0eSgpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGV2LmtleSA9PT0gJ0VudGVyJyAmJiB0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc3RhbXAnKTtcbiAgICAgICAgdGhpcy5zdGFydEdhbWUodHJ1ZSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0R2FtZShzaG93VHV0b3JpYWxJZk5ldzogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmVsVGl0bGUuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5tb2RhbEF1ZGl0LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxBcHBSb290LnN0eWxlLmRpc3BsYXkgPSAnZmxleCc7XG4gICAgdGhpcy5zeW5jU2xpZGVyc0Zyb21TdGF0ZSgpO1xuICAgIHRoaXMuc3luY0h1ZCgpO1xuXG4gICAgaWYgKHNob3dUdXRvcmlhbElmTmV3ICYmICF0aGlzLnByb2ZpbGUudHV0b3JpYWxDb21wbGV0ZWQpIHtcbiAgICAgIHRoaXMub3BlblR1dG9yaWFsKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZXN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNvbmNlcHRRdWV1ZSA9IFtdO1xuICAgIHRoaXMuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgdGhpcy50dXRvcmlhbEluZGV4ID0gLTE7XG4gICAgdGhpcy5tb2RhbENvbmNlcHQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5zdGFydEdhbWUoZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jU2xpZGVyc0Zyb21TdGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNsUHJvdGVjdGlvbi52YWx1ZSA9IFN0cmluZyh0aGlzLnN0YXRlLnBvbGljeS5wcm90ZWN0aW9uRmVlKTtcbiAgICB0aGlzLnNsVG9sbC52YWx1ZSA9IFN0cmluZyh0aGlzLnN0YXRlLnBvbGljeS5yZWxheVRvbGwpO1xuICAgIHRoaXMuc2xPcnRvcS52YWx1ZSA9IFN0cmluZyh0aGlzLnN0YXRlLnBvbGljeS5vcnRvcUxvYW5zKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlQWR2YW5jZU1vbnRoKCk6IE1vbnRobHlSZWNvcmQgfCBudWxsIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIG51bGw7XG5cbiAgICBjb25zdCByZWNvcmQgPSBhZHZhbmNlU2ltdWxhdGlvbk1vbnRoKHRoaXMuc3RhdGUpO1xuXG4gICAgLy8gQXVkaW8gJiBtYXAgZmVlZGJhY2tcbiAgICBpZiAocmVjb3JkLnJhaWRPY2N1cnJlZCAmJiAhcmVjb3JkLnJhaWRSZXBlbGxlZCkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdhbGVydCcpO1xuICAgIH0gZWxzZSBpZiAocmVjb3JkLnJlZGVtcHRpb25PY2N1cnJlZCAmJiAhcmVjb3JkLnJlZGVtcHRpb25Ib25vcmVkKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2FsZXJ0Jyk7XG4gICAgfSBlbHNlIGlmIChyZWNvcmQucmVkZW1wdGlvbk9jY3VycmVkICYmIHJlY29yZC5yZWRlbXB0aW9uSG9ub3JlZCkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzaWx2ZXInKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjYXJhdmFuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5tYXAudHJpZ2dlck1vbnRoRmVlZGJhY2soXG4gICAgICByZWNvcmQucmFpZE9jY3VycmVkLFxuICAgICAgcmVjb3JkLnJhaWRSZXBlbGxlZCxcbiAgICAgIHJlY29yZC50b2xsUmV2ZW51ZVNpbHZlcixcbiAgICAgIHJlY29yZC5yZWRlbXB0aW9uT2NjdXJyZWQsXG4gICAgICByZWNvcmQucmVkZW1wdGlvbkhvbm9yZWRcbiAgICApO1xuXG4gICAgLy8gVXBkYXRlIHRpY2tlclxuICAgIHRoaXMuZWxFdmVudFRpY2tlci5pbm5lckhUTUwgPSBgPHN0cm9uZz4ke3JlY29yZC5tb250aExhYmVsfTo8L3N0cm9uZz4gJHtyZWNvcmQuc3VtbWFyeX1gO1xuICAgIGlmICgocmVjb3JkLnJhaWRPY2N1cnJlZCAmJiAhcmVjb3JkLnJhaWRSZXBlbGxlZCkgfHwgKHJlY29yZC5yZWRlbXB0aW9uT2NjdXJyZWQgJiYgIXJlY29yZC5yZWRlbXB0aW9uSG9ub3JlZCkpIHtcbiAgICAgIHRoaXMuZWxFdmVudFRpY2tlci5jbGFzc0xpc3QuYWRkKCd1cmdlbnQnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbEV2ZW50VGlja2VyLmNsYXNzTGlzdC5yZW1vdmUoJ3VyZ2VudCcpO1xuICAgIH1cblxuICAgIHRoaXMuc3luY0h1ZCgpO1xuXG4gICAgLy8gUXVldWUgYXV0b21hdGljIEstMTIgZmlyc3QtZW5jb3VudGVyIGVkdWNhdGlvbmFsIHBvcHVwc1xuICAgIHRoaXMuY2hlY2tFZHVjYXRpb25hbFRyaWdnZXJzKHJlY29yZCk7XG5cbiAgICBpZiAocmVjb3JkLm1vbnRoID49IHRoaXMuc3RhdGUubWF4TW9udGhzKSB7XG4gICAgICB0aGlzLnNob3dBbm51YWxBdWRpdCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmZsdXNoQ29uY2VwdFF1ZXVlKCk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHJlY29yZDtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tFZHVjYXRpb25hbFRyaWdnZXJzKHJlY29yZDogTW9udGhseVJlY29yZCk6IHZvaWQge1xuICAgIGNvbnN0IHF1ZXVlSWZVbnNlZW4gPSAoa2V5OiBzdHJpbmcpID0+IHtcbiAgICAgIGlmICghdGhpcy5zdGF0ZS5zZWVuQ29uY2VwdHMuaW5jbHVkZXMoa2V5KSAmJiBDT05DRVBUX1BPUFVQU1trZXldKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuc2VlbkNvbmNlcHRzLnB1c2goa2V5KTtcbiAgICAgICAgdGhpcy5jb25jZXB0UXVldWUucHVzaChDT05DRVBUX1BPUFVQU1trZXldKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgaWYgKHJlY29yZC5tb250aCA9PT0gMSAmJiByZWNvcmQub3J0b3FJc3N1ZWQgPiAwKSB7XG4gICAgICBxdWV1ZUlmVW5zZWVuKCdmaXJzdF9vcnRvcScpO1xuICAgIH1cbiAgICBpZiAocmVjb3JkLnJhaWRPY2N1cnJlZCkge1xuICAgICAgcXVldWVJZlVuc2VlbihyZWNvcmQucmFpZFJlcGVsbGVkID8gJ2ZpcnN0X3JhaWRfcmVwZWxsZWQnIDogJ2ZpcnN0X3JhaWRfc3VmZmVyZWQnKTtcbiAgICB9XG4gICAgaWYgKHJlY29yZC5yZWRlbXB0aW9uT2NjdXJyZWQpIHtcbiAgICAgIHF1ZXVlSWZVbnNlZW4ocmVjb3JkLnJlZGVtcHRpb25Ib25vcmVkID8gJ2ZpcnN0X3JlZGVtcHRpb25faG9ub3JlZCcgOiAnZmlyc3RfcmVkZW1wdGlvbl9taXNzZWQnKTtcbiAgICB9XG4gICAgaWYgKHJlY29yZC5pbmZsYXRpb25SYXRlID49IDYuNSkge1xuICAgICAgcXVldWVJZlVuc2VlbignZmlyc3RfaW5mbGF0aW9uX3dhcm5pbmcnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9wZW5UdXRvcmlhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsSW5kZXggPSAwO1xuICAgIHRoaXMucmVuZGVyQ29uY2VwdE1vZGFsKFRVVE9SSUFMX1NURVBTWzBdLCB0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgZmx1c2hDb25jZXB0UXVldWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudHV0b3JpYWxJbmRleCA+PSAwIHx8IHRoaXMuYWN0aXZlQ29uY2VwdCkgcmV0dXJuO1xuICAgIGNvbnN0IG5leHQgPSB0aGlzLmNvbmNlcHRRdWV1ZS5zaGlmdCgpO1xuICAgIGlmICghbmV4dCkgcmV0dXJuO1xuICAgIHRoaXMuYWN0aXZlQ29uY2VwdCA9IG5leHQ7XG4gICAgdGhpcy5yZW5kZXJDb25jZXB0TW9kYWwobmV4dCwgZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jTW9kYWxWaXNpYmlsaXR5KCk6IHZvaWQge1xuICAgIGNvbnN0IGFueU1vZGFsT3BlbiA9XG4gICAgICAhdGhpcy5tb2RhbENvbmNlcHQuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSB8fFxuICAgICAgIXRoaXMubW9kYWxHbG9zc2FyeS5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpIHx8XG4gICAgICAhdGhpcy5tb2RhbEF1ZGl0LmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMuZWxBcHBSb290LnN0eWxlLmRpc3BsYXkgPSBhbnlNb2RhbE9wZW4gPyAnbm9uZScgOiAnZmxleCc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDb25jZXB0TW9kYWwoZGF0YTogQ29uY2VwdE1vZGFsRGF0YSwgaXNUdXRvcmlhbDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuZWxDb25jZXB0VGFnLnRleHRDb250ZW50ID0gZGF0YS50YWc7XG4gICAgdGhpcy5lbENvbmNlcHRUYWcuY2xhc3NOYW1lID0gZGF0YS5pc0FsZXJ0ID8gJ21vZGFsLXRhZyBhbGVydCcgOiAnbW9kYWwtdGFnJztcbiAgICB0aGlzLmVsQ29uY2VwdFRpdGxlLnRleHRDb250ZW50ID0gZGF0YS50aXRsZTtcbiAgICB0aGlzLmVsQ29uY2VwdEJvZHkuaW5uZXJIVE1MID0gZGF0YS5wYXJhZ3JhcGhzLm1hcCgocCkgPT4gYDxwPiR7cH08L3A+YCkuam9pbignJyk7XG4gICAgdGhpcy5lbENvbmNlcHRDYWxsb3V0LmlubmVySFRNTCA9IGRhdGEuY2FsbG91dDtcbiAgICB0aGlzLmJ0bkNvbmNlcHRQcmltYXJ5LnRleHRDb250ZW50ID0gZGF0YS5wcmltYXJ5TGFiZWw7XG5cbiAgICBpZiAoZGF0YS5zZWNvbmRhcnlMYWJlbCkge1xuICAgICAgdGhpcy5idG5Db25jZXB0U2Vjb25kYXJ5LnN0eWxlLmRpc3BsYXkgPSAnaW5saW5lLWZsZXgnO1xuICAgICAgdGhpcy5idG5Db25jZXB0U2Vjb25kYXJ5LnRleHRDb250ZW50ID0gZGF0YS5zZWNvbmRhcnlMYWJlbDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5idG5Db25jZXB0U2Vjb25kYXJ5LnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgfVxuXG4gICAgdGhpcy5lbENvbmNlcHREb3RzLmlubmVySFRNTCA9ICcnO1xuICAgIGlmIChpc1R1dG9yaWFsKSB7XG4gICAgICBUVVRPUklBTF9TVEVQUy5mb3JFYWNoKChfLCBpKSA9PiB7XG4gICAgICAgIGNvbnN0IGRvdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgZG90LmNsYXNzTmFtZSA9IGkgPT09IHRoaXMudHV0b3JpYWxJbmRleCA/ICdzdGVwLWRvdCBhY3RpdmUnIDogJ3N0ZXAtZG90JztcbiAgICAgICAgdGhpcy5lbENvbmNlcHREb3RzLmFwcGVuZENoaWxkKGRvdCk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLm1vZGFsQ29uY2VwdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN5bmNNb2RhbFZpc2liaWxpdHkoKTtcbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZUNvbmNlcHRPclR1dG9yaWFsKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnR1dG9yaWFsSW5kZXggPj0gMCkge1xuICAgICAgdGhpcy50dXRvcmlhbEluZGV4ICs9IDE7XG4gICAgICBpZiAodGhpcy50dXRvcmlhbEluZGV4IDwgVFVUT1JJQUxfU1RFUFMubGVuZ3RoKSB7XG4gICAgICAgIHRoaXMucmVuZGVyQ29uY2VwdE1vZGFsKFRVVE9SSUFMX1NURVBTW3RoaXMudHV0b3JpYWxJbmRleF0sIHRydWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbEluZGV4ID0gLTE7XG4gICAgICAgIHRoaXMubW9kYWxDb25jZXB0LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICB0aGlzLnN5bmNNb2RhbFZpc2liaWxpdHkoKTtcbiAgICAgICAgdGhpcy5wcm9maWxlLnR1dG9yaWFsQ29tcGxldGVkID0gdHJ1ZTtcbiAgICAgICAgdm9pZCBzYXZlU3RhdGUoJ3NpbGtfcm9hZF9wcm9maWxlJywgdGhpcy5wcm9maWxlKTtcbiAgICAgICAgdGhpcy5mbHVzaENvbmNlcHRRdWV1ZSgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuYWN0aXZlQ29uY2VwdCA9IG51bGw7XG4gICAgdGhpcy5tb2RhbENvbmNlcHQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5zeW5jTW9kYWxWaXNpYmlsaXR5KCk7XG4gICAgdGhpcy5mbHVzaENvbmNlcHRRdWV1ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBza2lwVHV0b3JpYWxPckRpc21pc3MoKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbEluZGV4ID0gLTE7XG4gICAgdGhpcy5hY3RpdmVDb25jZXB0ID0gbnVsbDtcbiAgICB0aGlzLm1vZGFsQ29uY2VwdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN5bmNNb2RhbFZpc2liaWxpdHkoKTtcbiAgICB0aGlzLnByb2ZpbGUudHV0b3JpYWxDb21wbGV0ZWQgPSB0cnVlO1xuICAgIHZvaWQgc2F2ZVN0YXRlKCdzaWxrX3JvYWRfcHJvZmlsZScsIHRoaXMucHJvZmlsZSk7XG4gICAgdGhpcy5mbHVzaENvbmNlcHRRdWV1ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuR2xvc3NhcnkoaGlnaGxpZ2h0SWQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlckdsb3NzYXJ5KGhpZ2hsaWdodElkKTtcbiAgICB0aGlzLm1vZGFsR2xvc3NhcnkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5zeW5jTW9kYWxWaXNpYmlsaXR5KCk7XG4gICAgaWYgKGhpZ2hsaWdodElkKSB7XG4gICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmVsR2xvc3NhcnlMaXN0LnF1ZXJ5U2VsZWN0b3I8SFRNTEVsZW1lbnQ+KGBbZGF0YS1nbG9zc2FyeS1pZD1cIiR7aGlnaGxpZ2h0SWR9XCJdYCk7XG4gICAgICB0YXJnZXQ/LnNjcm9sbEludG9WaWV3KHsgYmVoYXZpb3I6ICdzbW9vdGgnLCBibG9jazogJ2NlbnRlcicgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHbG9zc2FyeShoaWdobGlnaHRJZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuZWxHbG9zc2FyeUxpc3QuaW5uZXJIVE1MID0gR0xPU1NBUllfVEVSTVMubWFwKFxuICAgICAgKGl0ZW0pID0+IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJnbG9zc2FyeS1pdGVtICR7aXRlbS5pZCA9PT0gaGlnaGxpZ2h0SWQgPyAnaGlnaGxpZ2h0ZWQnIDogJyd9XCIgZGF0YS1nbG9zc2FyeS1pZD1cIiR7aXRlbS5pZH1cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LXRlcm1cIj4ke2l0ZW0udGVybX0gPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTJweDtmb250LXdlaWdodDo0MDA7Y29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj5cdTAwQjcgJHtpdGVtLnNob3J0VGFnfTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWRlZlwiPiR7aXRlbS5kZWZpbml0aW9ufTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktcmVhbFwiPjxzdHJvbmc+UmVhbC1Xb3JsZCBDb25uZWN0aW9uOjwvc3Ryb25nPiAke2l0ZW0ucmVhbFdvcmxkTGlua308L2Rpdj5cbiAgICAgIDwvZGl2PmBcbiAgICApLmpvaW4oJycpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93QW5udWFsQXVkaXQoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdmYW5mYXJlJyk7XG4gICAgdGhpcy5tb2RhbENvbmNlcHQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgY29uc3QgcmVwb3J0ID0gYnVpbGRBbm51YWxBdWRpdCh0aGlzLnN0YXRlKTtcblxuICAgIHRoaXMuZWxBdWRpdEhlYWRsaW5lLnRleHRDb250ZW50ID1cbiAgICAgIHJlcG9ydC5vdmVyYWxsR3JhZGUgPT09ICdTJyB8fCByZXBvcnQub3ZlcmFsbEdyYWRlID09PSAnQSdcbiAgICAgICAgPyAnTWFzdGVyIG9mIHRoZSBTaWxrIFJvYWQgVHJlYXN1cnknXG4gICAgICAgIDogcmVwb3J0Lm92ZXJhbGxHcmFkZSA9PT0gJ0InXG4gICAgICAgICAgPyAnU3RlYWR5IFBheCBNb25nb2xpY2EgU3Rld2FyZCdcbiAgICAgICAgICA6ICdUdXJidWxlbnQgWWVhciBvbiB0aGUgU3RlcHBlJztcbiAgICB0aGlzLmVsQXVkaXRTY29yZUxpbmUudGV4dENvbnRlbnQgPSBgRmluYWwgVHJlYXN1cnkgU2NvcmU6ICR7cmVwb3J0LnNjb3JlfSAvIDEwMDAgXHUwMEI3IFRvdGFsIENhcmdvOiAke3RoaXMuc3RhdGUudG90YWxWb2x1bWUudG9Mb2NhbGVTdHJpbmcoKX0gdW5pdHNgO1xuICAgIHRoaXMuZWxBdWRpdE92ZXJhbGwudGV4dENvbnRlbnQgPSByZXBvcnQub3ZlcmFsbEdyYWRlO1xuXG4gICAgdGhpcy5lbEF1ZGl0R3JpZC5pbm5lckhUTUwgPSByZXBvcnQucGlsbGFyc1xuICAgICAgLm1hcCgocCkgPT4ge1xuICAgICAgICBjb25zdCBjbHMgPSBwLmdyYWRlID09PSAnUycgfHwgcC5ncmFkZSA9PT0gJ0EnID8gJycgOiBwLmdyYWRlID09PSAnQicgPyAnbWlkJyA6ICdsb3cnO1xuICAgICAgICByZXR1cm4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiYXVkaXQtcGlsbGFyXCI+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXdlaWdodDo3MDA7Zm9udC1zaXplOjE1cHg7XCI+JHtwLm5hbWV9PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEzcHg7Y29sb3I6dmFyKC0tamFkZS1kYXJrKTtmb250LXdlaWdodDo3MDA7XCI+JHtwLm1ldHJpY308L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTJweDtjb2xvcjp2YXIoLS1pbmstbXV0ZWQpO1wiPiR7cC5kZXRhaWx9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhci1ncmFkZSAke2Nsc31cIj4ke3AuZ3JhZGV9PC9kaXY+XG4gICAgICAgIDwvZGl2PmA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgdGhpcy5lbEF1ZGl0TGVzc29ucy5pbm5lckhUTUwgPSByZXBvcnQubGVzc29ucy5tYXAoKGwpID0+IGA8bGk+JHtsfTwvbGk+YCkuam9pbignJyk7XG4gICAgdGhpcy5tb2RhbEF1ZGl0LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuc3luY01vZGFsVmlzaWJpbGl0eSgpO1xuXG4gICAgLy8gUGVyc2lzdCBsaWZldGltZSByZWNvcmRcbiAgICB0aGlzLnByb2ZpbGUueWVhcnNDb21wbGV0ZWQgKz0gMTtcbiAgICBpZiAocmVwb3J0LnNjb3JlID4gdGhpcy5wcm9maWxlLmJlc3RTY29yZSkge1xuICAgICAgdGhpcy5wcm9maWxlLmJlc3RTY29yZSA9IHJlcG9ydC5zY29yZTtcbiAgICAgIHRoaXMucHJvZmlsZS5iZXN0R3JhZGUgPSByZXBvcnQub3ZlcmFsbEdyYWRlO1xuICAgIH1cbiAgICB0aGlzLnJlbmRlclRpdGxlUmVjb3JkKCk7XG4gICAgdm9pZCBzYXZlU3RhdGUoJ3NpbGtfcm9hZF9wcm9maWxlJywgdGhpcy5wcm9maWxlKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0h1ZCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBjb25zdCBtb250aExhYmVsID0gTU9OVEhfTkFNRVNbcy5tb250aCAtIDFdID8/IGBNb250aCAke3MubW9udGh9YDtcbiAgICB0aGlzLmVsRGF0ZS50ZXh0Q29udGVudCA9IGBNb250aCAke3MubW9udGh9IG9mICR7cy5tYXhNb250aHN9IFx1MDBCNyAke21vbnRoTGFiZWx9YDtcblxuICAgIHRoaXMuZWxWYWxTaWx2ZXIudGV4dENvbnRlbnQgPSBgJHtzLnNpbHZlcn0gdGFlbHNgO1xuICAgIHRoaXMuZWxWYWxDaGFvLnRleHRDb250ZW50ID0gYCR7cy5jaGFvfSBub3Rlc2A7XG4gICAgdGhpcy5lbFZhbEluZmxhdGlvbi50ZXh0Q29udGVudCA9IGAke3MuaW5mbGF0aW9uLnRvRml4ZWQoMSl9JWA7XG4gICAgdGhpcy5lbFZhbFJlcC50ZXh0Q29udGVudCA9IGAke3MucmVwdXRhdGlvbn0gLyAxMDBgO1xuXG4gICAgLy8gS1BJIHN0YXR1cyBjb2xvcmluZ1xuICAgIGNvbnN0IGJhY2tpbmcgPSBNYXRoLnJvdW5kKChzLnNpbHZlciAvIE1hdGgubWF4KDEsIHMuY2hhbykpICogMTAwKTtcbiAgICB0aGlzLmVsS3BpU2lsdmVyLmNsYXNzTmFtZSA9IGBrcGktY2hpcCAke2JhY2tpbmcgPj0gOTAgPyAnZ29vZCcgOiBiYWNraW5nID49IDY1ID8gJ3dhcm4nIDogJ2Rhbmdlcid9YDtcbiAgICB0aGlzLmVsS3BpQ2hhby5jbGFzc05hbWUgPSAna3BpLWNoaXAnO1xuICAgIHRoaXMuZWxLcGlJbmZsYXRpb24uY2xhc3NOYW1lID0gYGtwaS1jaGlwICR7cy5pbmZsYXRpb24gPD0gMy41ID8gJ2dvb2QnIDogcy5pbmZsYXRpb24gPD0gNi41ID8gJ3dhcm4nIDogJ2Rhbmdlcid9YDtcbiAgICB0aGlzLmVsS3BpUmVwLmNsYXNzTmFtZSA9IGBrcGktY2hpcCAke3MucmVwdXRhdGlvbiA+PSA2NSA/ICdnb29kJyA6IHMucmVwdXRhdGlvbiA+PSA0NSA/ICd3YXJuJyA6ICdkYW5nZXInfWA7XG5cbiAgICAvLyBTaWx2ZXIgU2NhbGVzIHZpc3VhbFxuICAgIHRoaXMuZWxCYWNraW5nUGN0LnRleHRDb250ZW50ID0gYCR7YmFja2luZ30lIEJhY2tlZGA7XG4gICAgY29uc3QgZmlsbFcgPSBNYXRoLm1heCg4LCBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoKGJhY2tpbmcgLyAxMzApICogMTAwKSkpO1xuICAgIHRoaXMuZWxCYWNraW5nRmlsbC5zdHlsZS53aWR0aCA9IGAke2ZpbGxXfSVgO1xuICAgIHRoaXMuZWxCYWNraW5nRmlsbC5zdHlsZS5iYWNrZ3JvdW5kID1cbiAgICAgIGJhY2tpbmcgPj0gOTAgPyAndmFyKC0tamFkZSknIDogYmFja2luZyA+PSA2NSA/ICd2YXIoLS1nb2xkKScgOiAndmFyKC0tdmVybWlsaW9uKSc7XG5cbiAgICAvLyBTdWJ0bGUgcGh5c2ljYWwgc2NhbGUgdGlsdCBiYXNlZCBvbiBTaWx2ZXIgdnMgQ2hhbyBiYWxhbmNlXG4gICAgY29uc3QgdGlsdERlZyA9IE1hdGgubWF4KC0xMCwgTWF0aC5taW4oMTAsICgxMDAgLSBiYWNraW5nKSAqIDAuMTYpKTtcbiAgICB0aGlzLmVsU2NhbGVzSW1nLnN0eWxlLnRyYW5zZm9ybSA9IGByb3RhdGUoJHt0aWx0RGVnLnRvRml4ZWQoMSl9ZGVnKWA7XG4gICAgdGhpcy5lbFNjYWxlc1N0YXR1cy50ZXh0Q29udGVudCA9XG4gICAgICBiYWNraW5nID49IDk1ID8gJ1NvdW5kIFNpbHZlciBCYWNraW5nJyA6IGJhY2tpbmcgPj0gNzIgPyAnU2xpZ2h0IENoYW8gUHJlc3N1cmUnIDogJ0luZmxhdGlvbiBSaXNrISc7XG4gICAgdGhpcy5lbFNjYWxlc1N0YXR1cy5zdHlsZS5jb2xvciA9XG4gICAgICBiYWNraW5nID49IDk1ID8gJ3ZhcigtLWphZGUtZGFyayknIDogYmFja2luZyA+PSA3MiA/ICcjOWM2NTE0JyA6ICd2YXIoLS12ZXJtaWxpb24pJztcblxuICAgIC8vIENhcmdvIGdvb2RzIGRpc3BsYXlcbiAgICB0aGlzLmVsVmFsU2lsay50ZXh0Q29udGVudCA9IFN0cmluZyhzLmxhc3RHb29kcy5zaWxrKTtcbiAgICB0aGlzLmVsVmFsU3BpY2UudGV4dENvbnRlbnQgPSBTdHJpbmcocy5sYXN0R29vZHMuc3BpY2UpO1xuICAgIHRoaXMuZWxWYWxQb3JjZWxhaW4udGV4dENvbnRlbnQgPSBTdHJpbmcocy5sYXN0R29vZHMucG9yY2VsYWluKTtcblxuICAgIC8vIFJlZGVtcHRpb24gY291bnRkb3duIGJhbm5lclxuICAgIGNvbnN0IHJlZCA9IGdldE5leHRSZWRlbXB0aW9uSW5mbyhzKTtcbiAgICBpZiAocmVkLmlzVGhpc01vbnRoKSB7XG4gICAgICB0aGlzLmVsUmVkZW1wdGlvbkJhbm5lci5jbGFzc0xpc3QuYWRkKCd1cmdlbnQnKTtcbiAgICAgIHRoaXMuZWxSZWRlbXB0aW9uQmFubmVyLmlubmVySFRNTCA9IGA8c3Ryb25nPkNoYW8gUmVkZW1wdGlvbiBUSElTIE1vbnRoITwvc3Ryb25nPiBOZWVkIH48c3Ryb25nPiR7cmVkLmVzdGltYXRlZFNpbHZlcn08L3N0cm9uZz4gc2lsdmVyIChWYXVsdDogJHtzLnNpbHZlcn0pYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbFJlZGVtcHRpb25CYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndXJnZW50Jyk7XG4gICAgICB0aGlzLmVsUmVkZW1wdGlvbkJhbm5lci5pbm5lckhUTUwgPSBgPHN0cm9uZz5OZXh0IENoYW8gUmVkZW1wdGlvbjo8L3N0cm9uZz4gTW9udGggJHtyZWQubW9udGh9ICh+JHtyZWQuZXN0aW1hdGVkU2lsdmVyfSBzaWx2ZXIgbmVlZGVkKWA7XG4gICAgfVxuXG4gICAgLy8gUG9saWN5IHNsaWRlcnMgJiBsaXZlIGZvcmVjYXN0XG4gICAgY29uc3QgZmMgPSBmb3JlY2FzdE5leHRNb250aChzKTtcbiAgICB0aGlzLmxibFByb3RlY3Rpb24udGV4dENvbnRlbnQgPSBgJHtzLnBvbGljeS5wcm90ZWN0aW9uRmVlfSVgO1xuICAgIHRoaXMubGJsVG9sbC50ZXh0Q29udGVudCA9IGAke3MucG9saWN5LnJlbGF5VG9sbH0lYDtcbiAgICB0aGlzLmxibE9ydG9xLnRleHRDb250ZW50ID0gYCR7cy5wb2xpY3kub3J0b3FMb2Fuc30gc2lsdmVyYDtcblxuICAgIHRoaXMuaGludFByb3RlY3Rpb24uaW5uZXJIVE1MID0gYEVzY29ydCBSZWFkaW5lc3M6IDxzdHJvbmc+JHtmYy5lc2NvcnRMZXZlbH08L3N0cm9uZz4gXHUwMEI3ICR7XG4gICAgICBmYy5lc2NvcnRMZXZlbCA9PT0gJ1N0cm9uZycgPyAnUmVwZWxzIGJhbmRpdHMnIDogZmMuZXNjb3J0TGV2ZWwgPT09ICdNb2RlcmF0ZScgPyAnUGFydGlhbCBjb3ZlcicgOiAnSGlnaCByYWlkIHJpc2snXG4gICAgfWA7XG4gICAgdGhpcy5oaW50VG9sbC5pbm5lckhUTUwgPSBgVGFyaWZmIFBhY2U6IDxzdHJvbmc+JHtmYy50b2xsQmFsYW5jZX08L3N0cm9uZz4gXHUwMEI3IER1dGllcyBjb2xsZWN0IFNpbHZlciAmYW1wOyBDaGFvYDtcbiAgICB0aGlzLmhpbnRPcnRvcS5pbm5lckhUTUwgPVxuICAgICAgcy5wb2xpY3kub3J0b3FMb2FucyA+IDBcbiAgICAgICAgPyBgQm9vc3RzIGNhcmdvIFx1MDBCNyBSZXBheXMgfjxzdHJvbmc+JHtmYy5lc3RPcnRvcVJldHVybn08L3N0cm9uZz4gc2lsdmVyIGlmIHNhZmVgXG4gICAgICAgIDogJ05vIG1lcmNoYW50IGNyZWRpdCBpc3N1ZWQgdGhpcyBtb250aCc7XG5cbiAgICBjb25zdCBzaWduID0gZmMuZXN0U2lsdmVyTmV0ID49IDAgPyAnKycgOiAnJztcbiAgICB0aGlzLmVsRm9yZWNhc3QuaW5uZXJIVE1MID0gYEVzdC4gVm9sdW1lOiA8c3Ryb25nPiR7ZmMuZXN0Vm9sdW1lfTwvc3Ryb25nPiBcdTAwQjcgTmV0IFNpbHZlcjogPHN0cm9uZz4ke3NpZ259JHtmYy5lc3RTaWx2ZXJOZXR9PC9zdHJvbmc+YDtcbiAgICB0aGlzLmJ0bkFkdmFuY2UuaW5uZXJIVE1MID1cbiAgICAgIHMubW9udGggPT09IHMubWF4TW9udGhzID8gJ0ZpbmFsIEF1ZGl0IChNb250aCAxMikgJnJhcnI7JyA6IGBTdGFtcCBNb250aCAke3MubW9udGh9ICZyYXJyO2A7XG5cbiAgICB0aGlzLmRyYXdTcGFya2xpbmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NwYXJrbGluZSgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW52YXMgPSB0aGlzLmVsU3BhcmtsaW5lO1xuICAgIGNvbnN0IHJlY3QgPSBjYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgaWYgKHJlY3Qud2lkdGggPCAxMCB8fCByZWN0LmhlaWdodCA8IDEwKSByZXR1cm47XG5cbiAgICBjb25zdCBkcHIgPSBNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKTtcbiAgICBjYW52YXMud2lkdGggPSBNYXRoLmZsb29yKHJlY3Qud2lkdGggKiBkcHIpO1xuICAgIGNhbnZhcy5oZWlnaHQgPSBNYXRoLmZsb29yKHJlY3QuaGVpZ2h0ICogZHByKTtcbiAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICBpZiAoIWN0eCkgcmV0dXJuO1xuXG4gICAgY3R4LnNldFRyYW5zZm9ybShkcHIsIDAsIDAsIGRwciwgMCwgMCk7XG4gICAgY3R4LmNsZWFyUmVjdCgwLCAwLCByZWN0LndpZHRoLCByZWN0LmhlaWdodCk7XG5cbiAgICBjb25zdCBoaXN0ID0gdGhpcy5zdGF0ZS5oaXN0b3J5O1xuICAgIGlmIChoaXN0Lmxlbmd0aCA9PT0gMCkge1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjN2M2ODUwJztcbiAgICAgIGN0eC5mb250ID0gJzExcHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICAgIGN0eC5maWxsVGV4dCgnVHJhZGUgJiBJbmZsYXRpb24gdHJlbmQgYXBwZWFycyBoZXJlJywgcmVjdC53aWR0aCAqIDAuNSwgcmVjdC5oZWlnaHQgKiAwLjUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHBhZFggPSA4O1xuICAgIGNvbnN0IHBhZFkgPSA2O1xuICAgIGNvbnN0IHcgPSByZWN0LndpZHRoIC0gcGFkWCAqIDI7XG4gICAgY29uc3QgaCA9IHJlY3QuaGVpZ2h0IC0gcGFkWSAqIDI7XG5cbiAgICBjb25zdCBkcmF3U2VyaWVzID0gKHZhbHM6IG51bWJlcltdLCBtYXhWYWw6IG51bWJlciwgY29sb3I6IHN0cmluZykgPT4ge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgdmFscy5mb3JFYWNoKCh2LCBpZHgpID0+IHtcbiAgICAgICAgY29uc3QgeCA9IHBhZFggKyAoaGlzdC5sZW5ndGggPT09IDEgPyB3ICogMC41IDogKGlkeCAvIChoaXN0Lmxlbmd0aCAtIDEpKSAqIHcpO1xuICAgICAgICBjb25zdCB5ID0gcGFkWSArIGggLSBNYXRoLm1pbigxLCB2IC8gbWF4VmFsKSAqIGg7XG4gICAgICAgIGlmIChpZHggPT09IDApIGN0eC5tb3ZlVG8oeCwgeSk7XG4gICAgICAgIGVsc2UgY3R4LmxpbmVUbyh4LCB5KTtcbiAgICAgIH0pO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gY29sb3I7XG4gICAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9O1xuXG4gICAgZHJhd1NlcmllcyhcbiAgICAgIGhpc3QubWFwKChyKSA9PiByLnZvbHVtZS50b3RhbCksXG4gICAgICAyMjAsXG4gICAgICAnIzFiNmI1NydcbiAgICApO1xuICAgIGRyYXdTZXJpZXMoXG4gICAgICBoaXN0Lm1hcCgocikgPT4gci5pbmZsYXRpb25SYXRlKSxcbiAgICAgIDE1LFxuICAgICAgJyNiMDNhMjgnXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTXV0ZUxhYmVsKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0TG9vcCgpOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RUaW1lc3RhbXAgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBjb25zdCB0aWNrID0gKG5vdzogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIE1hdGgubWF4KDAuMDAxLCAobm93IC0gdGhpcy5sYXN0VGltZXN0YW1wKSAvIDEwMDApKTtcbiAgICAgIHRoaXMubGFzdFRpbWVzdGFtcCA9IG5vdztcbiAgICAgIGlmICghdGhpcy5zdGF0ZS5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5tYXAudXBkYXRlKGR0LCB0aGlzLnN0YXRlKTtcbiAgICAgIH1cbiAgICAgIHRoaXMubWFwLnJlbmRlcih0aGlzLnN0YXRlKTtcbiAgICAgIHRoaXMucmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gICAgfTtcbiAgICB0aGlzLnJhZklkID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICB9XG5cbiAgcHJpdmF0ZSByZWdpc3RlcldpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgICBjb25zdCBoYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgICBnZXQgc3RhdGUoKSB7XG4gICAgICAgIHJldHVybiBhcHBTdGF0ZVJlZi5zdGF0ZTtcbiAgICAgIH0sXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgdGhpcy5tYXAudXBkYXRlKGR0LCB0aGlzLnN0YXRlKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1hcC5yZW5kZXIodGhpcy5zdGF0ZSk7XG4gICAgICB9LFxuICAgICAgYWR2YW5jZU1vbnRoOiAoKSA9PiB0aGlzLmhhbmRsZUFkdmFuY2VNb250aCgpLFxuICAgICAgc2V0UG9saWN5OiAocGFydGlhbDogUGFydGlhbDxQb2xpY3lTZXR0aW5ncz4pID0+IHtcbiAgICAgICAgdGhpcy5zdGF0ZS5wb2xpY3kgPSB7IC4uLnRoaXMuc3RhdGUucG9saWN5LCAuLi5wYXJ0aWFsIH07XG4gICAgICAgIHRoaXMuc3luY1NsaWRlcnNGcm9tU3RhdGUoKTtcbiAgICAgICAgdGhpcy5zeW5jSHVkKCk7XG4gICAgICB9LFxuICAgICAgc3RhcnQ6ICgpID0+IHRoaXMuc3RhcnRHYW1lKGZhbHNlKSxcbiAgICAgIHJlc3RhcnQ6ICgpID0+IHRoaXMucmVzdGFydEdhbWUoKSxcbiAgICAgIHBhdXNlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMuc3RhdGUucGF1c2VkID0gdHJ1ZTtcbiAgICAgIH0sXG4gICAgICByZXN1bWU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0sXG4gICAgfTtcbiAgICBjb25zdCBhcHBTdGF0ZVJlZiA9IHRoaXM7XG4gICAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG4gIH1cbn1cblxuZnVuY3Rpb24gbXVzdEVsKGlkOiBzdHJpbmcpOiBIVE1MRWxlbWVudCB7XG4gIGNvbnN0IGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpO1xuICBpZiAoIWVsKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBNaXNzaW5nIHJlcXVpcmVkIERPTSBlbGVtZW50ICMke2lkfWApO1xuICB9XG4gIHJldHVybiBlbDtcbn1cblxubmV3IFNpbGtSb2FkTGVkZ2VyQXBwKCk7XG4iXSwKICAibWFwcGluZ3MiOiAiOztBQTREQSxNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsUUFDRjtBQUNBLGVBQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsTUFDNUMsR0FBRyx1QkFBdUI7QUFFMUIsY0FBUSxRQUFRLEVBQ2IsS0FBSyxFQUFFLEVBQ1A7QUFBQSxRQUNDLENBQUMsVUFBVTtBQUNULHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG9CQUFRLEtBQUs7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLFFBQ0EsQ0FBQyxRQUFRO0FBQ1AsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1YsbUJBQU8sR0FBRztBQUFBLFVBQ1o7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0osQ0FBQztBQUFBLEVBQ0g7QUFFQSxXQUFTLGlCQUFvQixLQUFhLGNBQW9CO0FBQzVELFFBQUk7QUFDRixZQUFNLE1BQU0sV0FBVyxjQUFjLFFBQVEsR0FBRztBQUNoRCxVQUFJLFFBQVEsUUFBUSxRQUFRLE9BQVcsUUFBTztBQUM5QyxhQUFPLEtBQUssTUFBTSxHQUFHO0FBQUEsSUFDdkIsUUFBUTtBQUNOLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUVBLFdBQVMsa0JBQWtCLEtBQWEsT0FBc0I7QUFDNUQsUUFBSTtBQUNGLFVBQUksVUFBVSxRQUFXO0FBQ3ZCLG1CQUFXLGNBQWMsV0FBVyxHQUFHO0FBQ3ZDO0FBQUEsTUFDRjtBQUNBLFlBQU0sYUFBYSxLQUFLLFVBQVUsS0FBSztBQUN2QyxVQUFJLGVBQWUsUUFBVztBQUM1QixtQkFBVyxjQUFjLFFBQVEsS0FBSyxVQUFVO0FBQUEsTUFDbEQ7QUFBQSxJQUNGLFFBQVE7QUFBQSxJQUVSO0FBQUEsRUFDRjtBQU1BLGlCQUFzQixVQUFhLEtBQWEsY0FBNkI7QUFDM0UsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsY0FBTSxRQUFRLE1BQU07QUFBQSxVQUFnQjtBQUFBLFVBQVMsTUFDM0MsUUFBUSxJQUFPLEtBQUssWUFBWTtBQUFBLFFBQ2xDO0FBQ0EsZUFBTyxVQUFVLFFBQVEsVUFBVSxTQUFZLGVBQWU7QUFBQSxNQUNoRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxXQUFPLGlCQUFpQixLQUFLLFlBQVk7QUFBQSxFQUMzQztBQU1BLGlCQUFzQixVQUFhLEtBQWEsT0FBc0I7QUFDcEUsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsZUFBTyxNQUFNLGdCQUFnQixTQUFTLE1BQU0sUUFBUSxJQUFJLEtBQUssS0FBSyxDQUFDO0FBQUEsTUFDckUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0Esc0JBQWtCLEtBQUssS0FBSztBQUM1QixXQUFPO0FBQUEsRUFDVDs7O0FDeEZBLFdBQVMsUUFBUSxHQUFtQjtBQUNsQyxXQUFPLE9BQU8sU0FBUyxDQUFDLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsQ0FBQyxDQUFDLElBQUk7QUFBQSxFQUM1RDtBQUVBLGlCQUFlLGNBQWMsS0FBc0M7QUFDakUsVUFBTSxNQUFNLE1BQU0sVUFBMEIsS0FBSyxJQUFJO0FBQ3JELFdBQU8sT0FBTyxRQUFRLFlBQVksTUFBTTtBQUFBLEVBQzFDO0FBRUEsV0FBUyxlQUFlLEtBQWEsT0FBc0I7QUFDekQsU0FBSyxVQUFVLEtBQUssS0FBSztBQUFBLEVBQzNCO0FBR08sV0FBUyxZQUFZLFVBQXdCLENBQUMsR0FBaUI7QUFDcEUsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxRQUFRLFFBQVEsUUFBUSxTQUFTLEtBQUs7QUFDMUMsVUFBTSxpQkFBaUIsUUFBUTtBQUMvQixVQUFNLHFCQUFxQixLQUFLLElBQUksR0FBRyxRQUFRLHNCQUFzQixFQUFFO0FBQ3ZFLFVBQU0sTUFBTSxRQUFRLFFBQVEsTUFBTSxZQUFZLElBQUk7QUFFbEQsUUFBSSxNQUEyQjtBQUMvQixRQUFJLGFBQThCO0FBQ2xDLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFdBQVc7QUFDZixRQUFJLG9CQUFvQjtBQUV4QixVQUFNLFdBQVcsb0JBQUksSUFBeUI7QUFDOUMsVUFBTSxVQUFVLG9CQUFJLElBQXlCO0FBQzdDLFVBQU0sZUFBZSxvQkFBSSxJQUEyQjtBQUNwRCxVQUFNLGlCQUFpQixvQkFBSSxJQUFZO0FBQ3ZDLFVBQU0saUJBQWlCLG9CQUFJLElBQXlDO0FBQ3BFLFVBQU0sWUFBWSxvQkFBSSxJQUFvQjtBQUUxQyxRQUFJLGFBSU87QUFDWCxRQUFJLGFBQXlEO0FBQzdELFFBQUksZ0JBQStCO0FBQ25DLFFBQUksZ0JBQWdCO0FBRXBCLFFBQUksZ0JBQWdCO0FBQ2xCLFdBQUssY0FBYyxjQUFjLEVBQUUsS0FBSyxDQUFDLFVBQVU7QUFDakQsWUFBSSxDQUFDLFlBQVksQ0FBQyxxQkFBcUIsVUFBVSxNQUFNO0FBQ3JELGtCQUFRO0FBQ1Isb0JBQVU7QUFBQSxRQUNaO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsWUFBa0I7QUFDekIsVUFBSSxXQUFZLFlBQVcsS0FBSyxRQUFRLFFBQVEsSUFBSTtBQUNwRCxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFDbEMsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQUEsSUFDcEM7QUFFQSxhQUFTLGdCQUFxQztBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUNyQixVQUFJLElBQUssUUFBTztBQUNoQixZQUFNLE9BQ0osUUFBUSxrQkFDUCxNQUFNO0FBQ0wsY0FBTSxXQUNKLFdBQVcsZ0JBQ1YsV0FDRTtBQUNMLFlBQUksQ0FBQyxTQUFVLE9BQU0sSUFBSSxNQUFNLDBCQUEwQjtBQUN6RCxlQUFPLElBQUksU0FBUztBQUFBLE1BQ3RCO0FBQ0YsVUFBSTtBQUNGLGNBQU0sS0FBSztBQUNYLHFCQUFhLElBQUksV0FBVztBQUM1QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsbUJBQVcsUUFBUSxJQUFJLFdBQVc7QUFDbEMsa0JBQVU7QUFDVixlQUFPO0FBQUEsTUFDVCxRQUFRO0FBQ04sY0FBTTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLFdBQVcsS0FBZ0Q7QUFDeEUsVUFBSTtBQUVGLGNBQU0sTUFBTSxNQUFNLE1BQU0sT0FBTyxHQUFHLENBQUM7QUFDbkMsWUFBSSxDQUFDLElBQUksR0FBSSxRQUFPO0FBQ3BCLGVBQU8sTUFBTSxJQUFJLFlBQVk7QUFBQSxNQUMvQixRQUFRO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsY0FBYyxVQUErQztBQUMxRSxVQUFJLFNBQVUsUUFBTztBQUNyQixZQUFNLFNBQVMsUUFBUSxJQUFJLFFBQVE7QUFDbkMsVUFBSSxPQUFRLFFBQU87QUFDbkIsWUFBTSxXQUFXLGVBQWUsSUFBSSxRQUFRO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBRXJCLFlBQU0sUUFBUSxZQUFZO0FBQ3hCLFlBQUk7QUFDRixnQkFBTSxjQUFjLGFBQWEsSUFBSSxRQUFRO0FBQzdDLGNBQUksYUFBYTtBQUNmLGtCQUFNO0FBQ04sZ0JBQUksU0FBVSxRQUFPO0FBQ3JCLGtCQUFNLFlBQVksUUFBUSxJQUFJLFFBQVE7QUFDdEMsZ0JBQUksVUFBVyxRQUFPO0FBQUEsVUFDeEI7QUFDQSxnQkFBTSxXQUFXLGNBQWM7QUFDL0IsY0FBSSxDQUFDLFNBQVUsUUFBTztBQUN0QixjQUFJLFFBQVEsU0FBUyxJQUFJLFFBQVE7QUFDakMsY0FBSSxDQUFDLE9BQU87QUFDVixnQkFBSSxlQUFlLElBQUksUUFBUSxFQUFHLFFBQU87QUFDekMsa0JBQU0sVUFBVSxNQUFNLFdBQVcsUUFBUTtBQUN6QyxnQkFBSSxDQUFDLFdBQVcsU0FBVSxRQUFPO0FBQ2pDLG9CQUFRO0FBQUEsVUFDVjtBQUVBLGdCQUFNLE1BQU0sTUFBTSxTQUFTLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3pELGNBQUksU0FBVSxRQUFPO0FBQ3JCLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixrQkFBUSxJQUFJLFVBQVUsR0FBRztBQUN6QixpQkFBTztBQUFBLFFBQ1QsUUFBUTtBQUNOLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixpQkFBTztBQUFBLFFBQ1QsVUFBRTtBQUNBLHlCQUFlLE9BQU8sUUFBUTtBQUFBLFFBQ2hDO0FBQUEsTUFDRixHQUFHO0FBQ0gscUJBQWUsSUFBSSxVQUFVLElBQUk7QUFDakMsYUFBTztBQUFBLElBQ1Q7QUFFQSxhQUFTLFFBQVEsU0FBUyxHQUFTO0FBQ2pDO0FBQ0EsbUJBQWE7QUFDYixzQkFBZ0I7QUFDaEIsVUFBSSxDQUFDLFdBQVk7QUFDakIsWUFBTSxTQUFTO0FBQ2YsbUJBQWE7QUFDYixVQUFJO0FBQ0YsWUFBSSxTQUFTLEtBQUssT0FBTyxPQUFPLEtBQUssS0FBSyx5QkFBeUI7QUFDakUsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixDQUFDO0FBQzFDLGlCQUFPLEtBQUssS0FBSyxpQkFBaUIsT0FBTyxLQUFLLEtBQUssT0FBTyxDQUFDO0FBQzNELGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsR0FBRyxJQUFJLFNBQVMsR0FBSTtBQUM3RCxpQkFBTyxPQUFPLEtBQUssSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUN0QyxPQUFPO0FBQ0wsaUJBQU8sT0FBTyxLQUFLO0FBQUEsUUFDckI7QUFBQSxNQUNGLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUVBLGFBQVMsWUFBWSxLQUFhLE1BQXNCLEtBQW1CO0FBQ3pFLHNCQUFnQjtBQUNoQixXQUFLLGNBQWMsR0FBRyxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQ3ZDLFlBQUksUUFBUSxpQkFBaUIsa0JBQWtCLEtBQUs7QUFDbEQsMEJBQWdCO0FBQUEsUUFDbEI7QUFDQSxZQUFJLFlBQVksUUFBUSxpQkFBaUIsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFNBQVM7QUFDcEU7QUFBQSxRQUNGO0FBQ0EsWUFBSSxJQUFJLFVBQVUsYUFBYTtBQUM3Qix1QkFBYSxFQUFDLEtBQUssS0FBSTtBQUN2QjtBQUFBLFFBQ0Y7QUFDQSxjQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsY0FBTSxPQUFPLElBQUksV0FBVztBQUM1QixjQUFNLFlBQVksUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxlQUFPLFNBQVM7QUFDaEIsZUFBTyxPQUFPLEtBQUssUUFBUTtBQUMzQixlQUFPLFFBQVEsSUFBSTtBQUNuQixhQUFLLFFBQVEsT0FBTztBQUNwQixjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxVQUFVLENBQUM7QUFDM0MsWUFBSSxTQUFTLEtBQUssS0FBSyxLQUFLLHlCQUF5QjtBQUNuRCxnQkFBTSxJQUFJLElBQUk7QUFDZCxlQUFLLEtBQUssaUJBQWlCLEdBQUcsQ0FBQztBQUMvQixlQUFLLEtBQUssd0JBQXdCLFdBQVcsSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUNoRSxPQUFPO0FBQ0wsZUFBSyxLQUFLLFFBQVE7QUFBQSxRQUNwQjtBQUNBLGVBQU8sVUFBVSxNQUFNO0FBQ3JCLGNBQUksWUFBWSxXQUFXLFFBQVE7QUFDakMseUJBQWE7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUNBLGVBQU8sTUFBTTtBQUNiLHFCQUFhLEVBQUMsS0FBSyxRQUFRLEtBQUk7QUFBQSxNQUNqQyxDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsUUFBUSxVQUFrQixPQUF1QixDQUFDLEdBQVM7QUFDbEUsVUFBSSxTQUFVO0FBQ2QsVUFBSSxZQUFZLFFBQVEsWUFBWSxrQkFBa0IsU0FBVTtBQUNoRSxjQUFRLEtBQUssVUFBVSxDQUFDO0FBQ3hCLFlBQU0sTUFBTSxFQUFFO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGFBQWE7QUFDL0MscUJBQWEsRUFBQyxLQUFLLFVBQVUsS0FBSTtBQUNqQztBQUFBLE1BQ0Y7QUFDQSxrQkFBWSxVQUFVLE1BQU0sR0FBRztBQUFBLElBQ2pDO0FBRUEsbUJBQWUsU0FBd0I7QUFDckMsVUFBSSxTQUFVO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFNBQVU7QUFDZixVQUFJLFNBQVMsVUFBVSxhQUFhO0FBQ2xDLFlBQUk7QUFDRixnQkFBTSxTQUFTLE9BQU87QUFBQSxRQUN4QixRQUFRO0FBQ047QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLFVBQUksU0FBUyxVQUFVLFdBQVc7QUFDaEMsY0FBTSxNQUFNO0FBQ1osWUFBSSxjQUFjLENBQUMsVUFBVTtBQUMzQixnQkFBTSxFQUFDLEtBQUssS0FBSSxJQUFJO0FBQ3BCLHVCQUFhO0FBQ2Isc0JBQVksS0FBSyxNQUFNLGFBQWE7QUFBQSxRQUN0QztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsVUFBTSxRQUFRLElBQUksZ0JBQWdCO0FBQ2xDLFVBQU0sTUFBTyxXQUFpQztBQUM5QyxRQUFJLEtBQUssa0JBQWtCO0FBQ3pCLFlBQU0sWUFBWSxNQUFNO0FBQ3RCLGFBQUssT0FBTztBQUFBLE1BQ2Q7QUFDQSxVQUFJLGlCQUFpQixlQUFlLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQ3JFLFVBQUksaUJBQWlCLFdBQVcsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFBQSxJQUNuRTtBQUVBLFdBQU87QUFBQSxNQUNMLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBO0FBQUEsTUFDQSxNQUFNLEtBQUssUUFBUTtBQUNqQixZQUFJLFNBQVUsUUFBTyxFQUFDLFFBQVEsQ0FBQyxHQUFHLFFBQVEsT0FBTyxLQUFLLE1BQU0sRUFBQztBQUM3RCxjQUFNLFNBQW1CLENBQUM7QUFDMUIsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sUUFBUTtBQUFBLFVBQ1osT0FBTyxRQUFRLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQyxLQUFLLEdBQUcsTUFBTTtBQUN6QywyQkFBZSxJQUFJLEdBQUc7QUFDdEIsa0JBQU0sUUFBUSxZQUFZO0FBQ3hCLG9CQUFNLFFBQVEsTUFBTSxXQUFXLEdBQUc7QUFDbEMsa0JBQUksQ0FBQyxTQUFTLFVBQVU7QUFDdEIsdUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxjQUNGO0FBQ0Esa0JBQUksS0FBSztBQUNQLG9CQUFJO0FBQ0Ysd0JBQU0sTUFBTSxNQUFNLElBQUksZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDcEQsc0JBQUksVUFBVTtBQUNaLDJCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsa0JBQ0Y7QUFDQSwwQkFBUSxJQUFJLEtBQUssR0FBRztBQUNwQix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGLFFBQVE7QUFDTix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGO0FBQUEsY0FDRjtBQUNBLHVCQUFTLElBQUksS0FBSyxLQUFLO0FBQ3ZCLHFCQUFPLEtBQUssR0FBRztBQUFBLFlBQ2pCLEdBQUc7QUFDSCxrQkFBTSxVQUFVLEtBQUssUUFBUSxNQUFNO0FBQ2pDLGtCQUFJLGFBQWEsSUFBSSxHQUFHLE1BQU0sU0FBUztBQUNyQyw2QkFBYSxPQUFPLEdBQUc7QUFBQSxjQUN6QjtBQUFBLFlBQ0YsQ0FBQztBQUNELHlCQUFhLElBQUksS0FBSyxPQUFPO0FBQzdCLG1CQUFPO0FBQUEsVUFDVCxDQUFDO0FBQUEsUUFDSDtBQUNBLGVBQU8sRUFBQyxRQUFRLE9BQU07QUFBQSxNQUN4QjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxRQUFRLFVBQVUsT0FBTyxDQUFDLEdBQUc7QUFDM0IsWUFBSSxZQUFZLE1BQU87QUFDdkIsY0FBTSxXQUFXLGNBQWM7QUFDL0IsWUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGVBQWUsQ0FBQyxRQUFTO0FBQzdELGNBQU0sU0FBUyxLQUFLLFlBQVk7QUFDaEMsY0FBTSxJQUFJLElBQUk7QUFDZCxjQUFNLE9BQU8sVUFBVSxJQUFJLFFBQVE7QUFDbkMsWUFBSSxTQUFTLEtBQUssU0FBUyxVQUFhLElBQUksT0FBTyxPQUFRO0FBQzNELGtCQUFVLElBQUksVUFBVSxDQUFDO0FBRXpCLGFBQUssY0FBYyxRQUFRLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDNUMsY0FBSSxZQUFZLFNBQVMsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFFBQVM7QUFDdEQsZ0JBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxnQkFBTSxPQUFPLElBQUksV0FBVztBQUM1QixpQkFBTyxTQUFTO0FBQ2hCLGdCQUFNLFdBQVcsS0FBSyxRQUFRO0FBQzlCLGdCQUFNLFNBQVMsS0FBSyxVQUFVO0FBQzlCLGNBQUksT0FBTyxjQUFjO0FBQ3ZCLG1CQUFPLGFBQWEsUUFDbEIsU0FBUyxJQUNMLEtBQUssSUFBSSxNQUFNLFlBQVksS0FBSyxPQUFPLElBQUksSUFBSSxLQUFLLE1BQU0sSUFDMUQ7QUFBQSxVQUNSO0FBQ0EsZUFBSyxLQUFLLFFBQVEsUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxpQkFBTyxRQUFRLElBQUk7QUFDbkIsZUFBSyxRQUFRLE9BQU87QUFDcEIsaUJBQU8sTUFBTTtBQUFBLFFBQ2YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUNiLDRCQUFvQjtBQUNwQixnQkFBUSxRQUFRLElBQUk7QUFDcEIsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQUEsTUFDMUQ7QUFBQSxNQUNBLGFBQWE7QUFDWCw0QkFBb0I7QUFDcEIsZ0JBQVEsQ0FBQztBQUNULGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUN4RCxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQUEsTUFDZixhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFVBQVU7QUFDUixtQkFBVztBQUNYLGdCQUFRO0FBQ1IsY0FBTSxNQUFNO0FBQ1osY0FBTSxVQUFVO0FBQ2hCLGNBQU07QUFDTixxQkFBYTtBQUNiLGtCQUFVO0FBQ1Ysa0JBQVU7QUFDVixhQUFLLFNBQVMsUUFBUSxFQUFFLE1BQU0sTUFBTTtBQUFBLFFBQUMsQ0FBQztBQUFBLE1BQ3hDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQzFiTyxNQUFNLGNBQU4sTUFBa0I7QUFBQSxJQUNmO0FBQUEsSUFDQSxTQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFFckIsY0FBYztBQUNaLFdBQUssVUFBVSxZQUFZO0FBQUEsUUFDekIsV0FBVztBQUFBLFFBQ1gsV0FBVztBQUFBLFFBQ1gsZ0JBQWdCO0FBQUEsUUFDaEIsb0JBQW9CO0FBQUEsTUFDdEIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVBLE1BQWEsVUFBeUI7QUFDcEMsVUFBSSxLQUFLLE9BQVE7QUFDakIsV0FBSyxTQUFTO0FBQ2QsWUFBTSxLQUFLLFFBQVEsS0FBSztBQUFBLFFBQ3RCLEtBQUs7QUFBQSxRQUNMLE1BQU07QUFBQSxRQUNOLFFBQVE7QUFBQSxRQUNSLFNBQVM7QUFBQSxRQUNULE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLFNBQVM7QUFBQSxNQUNYLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFTyxvQkFBMEI7QUFDL0IsV0FBSyxRQUFRLE9BQU87QUFDcEIsVUFBSSxDQUFDLEtBQUssWUFBWTtBQUNwQixhQUFLLGFBQWE7QUFDbEIsYUFBSyxRQUFRLFFBQVEsT0FBTyxFQUFFLE1BQU0sTUFBTSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQ3pEO0FBQUEsSUFDRjtBQUFBLElBRU8sUUFBUSxNQUFxRSxTQUFTLE1BQVk7QUFDdkcsV0FBSyxRQUFRLFFBQVEsTUFBTSxFQUFFLE9BQU8sQ0FBQztBQUFBLElBQ3ZDO0FBQUEsSUFFTyxhQUFzQjtBQUMzQixXQUFLLFFBQVEsV0FBVztBQUN4QixhQUFPLEtBQUssUUFBUSxRQUFRO0FBQUEsSUFDOUI7QUFBQSxJQUVPLFVBQW1CO0FBQ3hCLGFBQU8sS0FBSyxRQUFRLFFBQVE7QUFBQSxJQUM5QjtBQUFBLEVBQ0Y7OztBQ2hETyxNQUFNLGlCQUFpQztBQUFBLElBQzVDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixZQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLFlBQ0U7QUFBQSxNQUNGLGVBQ0U7QUFBQSxJQUNKO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsWUFDRTtBQUFBLE1BQ0YsZUFDRTtBQUFBLElBQ0o7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixZQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLFlBQ0U7QUFBQSxNQUNGLGVBQ0U7QUFBQSxJQUNKO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsWUFDRTtBQUFBLE1BQ0YsZUFDRTtBQUFBLElBQ0o7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixZQUNFO0FBQUEsTUFDRixlQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLFlBQ0U7QUFBQSxNQUNGLGVBQ0U7QUFBQSxJQUNKO0FBQUEsRUFDRjtBQUVPLE1BQU0saUJBQXFDO0FBQUEsSUFDaEQ7QUFBQSxNQUNFLEtBQUs7QUFBQSxNQUNMLE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxRQUNWO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFNBQ0U7QUFBQSxNQUNGLGNBQWM7QUFBQSxNQUNkLGdCQUFnQjtBQUFBLElBQ2xCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsS0FBSztBQUFBLE1BQ0wsT0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLFFBQ1Y7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFNBQ0U7QUFBQSxNQUNGLGNBQWM7QUFBQSxNQUNkLGdCQUFnQjtBQUFBLElBQ2xCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsS0FBSztBQUFBLE1BQ0wsT0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLFFBQ1Y7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLE1BQ0EsU0FDRTtBQUFBLE1BQ0YsY0FBYztBQUFBLE1BQ2QsZ0JBQWdCO0FBQUEsSUFDbEI7QUFBQSxJQUNBO0FBQUEsTUFDRSxLQUFLO0FBQUEsTUFDTCxPQUFPO0FBQUEsTUFDUCxZQUFZO0FBQUEsUUFDVjtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQUEsTUFDQSxTQUNFO0FBQUEsTUFDRixjQUFjO0FBQUEsSUFDaEI7QUFBQSxFQUNGO0FBRU8sTUFBTSxpQkFBbUQ7QUFBQSxJQUM5RCxhQUFhO0FBQUEsTUFDWCxLQUFLO0FBQUEsTUFDTCxPQUFPO0FBQUEsTUFDUCxZQUFZO0FBQUEsUUFDVjtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQUEsTUFDQSxTQUNFO0FBQUEsTUFDRixjQUFjO0FBQUEsSUFDaEI7QUFBQSxJQUNBLHFCQUFxQjtBQUFBLE1BQ25CLEtBQUs7QUFBQSxNQUNMLE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxRQUNWO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFNBQ0U7QUFBQSxNQUNGLGNBQWM7QUFBQSxJQUNoQjtBQUFBLElBQ0EscUJBQXFCO0FBQUEsTUFDbkIsS0FBSztBQUFBLE1BQ0wsU0FBUztBQUFBLE1BQ1QsT0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLFFBQ1Y7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLE1BQ0EsU0FDRTtBQUFBLE1BQ0YsY0FBYztBQUFBLElBQ2hCO0FBQUEsSUFDQSwwQkFBMEI7QUFBQSxNQUN4QixLQUFLO0FBQUEsTUFDTCxPQUFPO0FBQUEsTUFDUCxZQUFZO0FBQUEsUUFDVjtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQUEsTUFDQSxTQUNFO0FBQUEsTUFDRixjQUFjO0FBQUEsSUFDaEI7QUFBQSxJQUNBLHlCQUF5QjtBQUFBLE1BQ3ZCLEtBQUs7QUFBQSxNQUNMLFNBQVM7QUFBQSxNQUNULE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxRQUNWO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFNBQ0U7QUFBQSxNQUNGLGNBQWM7QUFBQSxJQUNoQjtBQUFBLElBQ0EseUJBQXlCO0FBQUEsTUFDdkIsS0FBSztBQUFBLE1BQ0wsU0FBUztBQUFBLE1BQ1QsT0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLFFBQ1Y7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLE1BQ0EsU0FDRTtBQUFBLE1BQ0YsY0FBYztBQUFBLElBQ2hCO0FBQUEsRUFDRjs7O0FDekxPLE1BQU0sY0FBYztBQUFBLElBQ3pCO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNGO0FBRU8sTUFBTSxvQkFBb0IsQ0FBQyxHQUFHLEdBQUcsRUFBRTtBQUNuQyxNQUFNLGNBQWMsQ0FBQyxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBRWhDLE1BQU0sWUFBdUI7QUFBQSxJQUNsQztBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osV0FBVztBQUFBLE1BQ1gsYUFDRTtBQUFBLElBQ0o7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixXQUFXO0FBQUEsTUFDWCxhQUNFO0FBQUEsSUFDSjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFdBQVc7QUFBQSxNQUNYLGFBQ0U7QUFBQSxJQUNKO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osV0FBVztBQUFBLE1BQ1gsYUFDRTtBQUFBLElBQ0o7QUFBQSxFQUNGO0FBRU8sTUFBTSxlQUE2QjtBQUFBLElBQ3hDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsSUFDVjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLE9BQU87QUFBQSxNQUNQLFFBQVE7QUFBQSxJQUNWO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLElBQ1Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsSUFDVjtBQUFBLEVBQ0Y7QUFFTyxXQUFTLHFCQUF3QztBQUN0RCxXQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxXQUFXO0FBQUEsTUFDWCxRQUFRO0FBQUEsTUFDUixNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxZQUFZO0FBQUEsTUFDWixPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxhQUFhO0FBQUEsTUFDYixRQUFRO0FBQUEsUUFDTixlQUFlO0FBQUEsUUFDZixXQUFXO0FBQUEsUUFDWCxZQUFZO0FBQUEsTUFDZDtBQUFBLE1BQ0EsV0FBVztBQUFBLFFBQ1QsTUFBTTtBQUFBLFFBQ04sT0FBTztBQUFBLFFBQ1AsV0FBVztBQUFBLFFBQ1gsT0FBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLGVBQWU7QUFBQSxNQUNmLGVBQWU7QUFBQSxNQUNmLG9CQUFvQjtBQUFBLE1BQ3BCLG1CQUFtQjtBQUFBLE1BQ25CLFNBQVMsQ0FBQztBQUFBLE1BQ1YsY0FBYyxDQUFDO0FBQUEsTUFDZixRQUFRO0FBQUEsTUFDUixRQUFRLEVBQUUsTUFBTSwyQkFBMkIsT0FBTyxFQUFFO0FBQUEsSUFDdEQ7QUFBQSxFQUNGO0FBRU8sV0FBUyxzQkFBc0IsT0FJcEM7QUFDQSxVQUFNLFlBQVksa0JBQWtCLEtBQUssQ0FBQyxNQUFNLEtBQUssTUFBTSxLQUFLLEtBQUs7QUFDckUsVUFBTSxrQkFBa0IsS0FBSyxNQUFNLE1BQU0sT0FBTyxJQUFJO0FBQ3BELFdBQU87QUFBQSxNQUNMLE9BQU87QUFBQSxNQUNQO0FBQUEsTUFDQSxhQUFhLGNBQWMsTUFBTTtBQUFBLElBQ25DO0FBQUEsRUFDRjtBQUVPLFdBQVMsbUJBQ2QsUUFDQSxZQUNBLFdBQ0EsZUFDYTtBQUViLFVBQU0sWUFBWSxPQUFRLGFBQWEsTUFBTztBQUU5QyxVQUFNLGdCQUFnQixLQUFLLElBQUksTUFBTSxJQUFJLEtBQUssSUFBSSxHQUFHLFlBQVksR0FBRyxJQUFJLEtBQUs7QUFFN0UsVUFBTSxhQUFhLEtBQUssSUFBSSxNQUFNLE9BQU8sT0FBTyxZQUFZLEtBQUs7QUFFakUsVUFBTSxhQUNKLE9BQU8sZ0JBQWdCLElBQ25CLE9BQU8sT0FBTyxnQkFBZ0IsUUFDOUIsS0FBSyxJQUFJLE1BQU0sUUFBUSxPQUFPLGdCQUFnQixLQUFLLEtBQUs7QUFFOUQsVUFBTSxZQUFZLElBQUssZ0JBQWdCLE1BQU87QUFFOUMsVUFBTSxhQUFhLFlBQVksZ0JBQWdCLGFBQWEsYUFBYTtBQUN6RSxVQUFNLE9BQU8sS0FBSyxJQUFJLElBQUksS0FBSyxNQUFNLEtBQUssVUFBVSxDQUFDO0FBQ3JELFVBQU0sUUFBUSxLQUFLLElBQUksSUFBSSxLQUFLLE1BQU0sS0FBSyxVQUFVLENBQUM7QUFDdEQsVUFBTSxZQUFZLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxLQUFLLFVBQVUsQ0FBQztBQUN6RCxXQUFPO0FBQUEsTUFDTDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxPQUFPLE9BQU8sUUFBUTtBQUFBLElBQ3hCO0FBQUEsRUFDRjtBQUVPLFdBQVMsa0JBQWtCLE9BQTJDO0FBQzNFLFVBQU0sRUFBRSxPQUFPLElBQUk7QUFDbkIsVUFBTSxnQkFBZ0IsS0FBSyxJQUFJLE9BQU8sWUFBWSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sTUFBTSxTQUFTLElBQUksQ0FBQyxDQUFDO0FBQzlGLFVBQU0sUUFBUSxtQkFBbUIsUUFBUSxNQUFNLFlBQVksTUFBTSxXQUFXLGFBQWE7QUFDekYsVUFBTSxrQkFBa0IsTUFBTSxRQUFRO0FBQ3RDLFVBQU0sWUFBWSxtQkFBbUIsT0FBTyxZQUFZO0FBQ3hELFVBQU0sYUFBYSxLQUFLLE1BQU0sWUFBWSxJQUFJO0FBQzlDLFVBQU0saUJBQWlCLEtBQUssTUFBTSxnQkFBZ0IsSUFBSTtBQUN0RCxVQUFNLGVBQWU7QUFDckIsVUFBTSxhQUFhLHNCQUFzQixLQUFLO0FBQzlDLFVBQU0sZ0JBQWdCLFdBQVcsY0FBYyxXQUFXLGtCQUFrQjtBQUU1RSxVQUFNLGVBQWUsY0FBYyxpQkFBaUIsaUJBQWlCLGVBQWU7QUFFcEYsVUFBTSxjQUNKLE9BQU8saUJBQWlCLElBQUksV0FBVyxPQUFPLGlCQUFpQixJQUFJLGFBQWE7QUFFbEYsVUFBTSxjQUNKLE9BQU8sYUFBYSxJQUFJLGdCQUFnQixPQUFPLGFBQWEsS0FBSyxhQUFhO0FBRWhGLFdBQU87QUFBQSxNQUNMLFdBQVcsTUFBTTtBQUFBLE1BQ2pCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFTyxXQUFTLHVCQUF1QixPQUF5QztBQUM5RSxVQUFNLGVBQWUsTUFBTTtBQUMzQixVQUFNLGFBQWEsWUFBWSxlQUFlLENBQUMsS0FBSyxTQUFTLFlBQVk7QUFDekUsVUFBTSxFQUFFLE9BQU8sSUFBSTtBQUduQixVQUFNLGNBQWMsS0FBSyxJQUFJLE9BQU8sWUFBWSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sTUFBTSxTQUFTLElBQUksQ0FBQyxDQUFDO0FBQzVGLFVBQU0sVUFBVTtBQUdoQixVQUFNLFNBQVMsbUJBQW1CLFFBQVEsTUFBTSxZQUFZLE1BQU0sV0FBVyxXQUFXO0FBR3hGLFVBQU0sZUFBZSxZQUFZLFNBQVMsWUFBWTtBQUN0RCxRQUFJLGVBQWU7QUFDbkIsUUFBSSxtQkFBbUI7QUFFdkIsUUFBSSxjQUFjO0FBRWhCLFlBQU0sZ0JBQWdCLGdCQUFnQixJQUFJLElBQUk7QUFDOUMsVUFBSSxPQUFPLGlCQUFpQixlQUFlO0FBQ3pDLHVCQUFlO0FBQ2YsY0FBTSxpQkFBaUI7QUFDdkIsMkJBQW1CO0FBQ25CLGNBQU0sYUFBYSxNQUFNLE1BQU0sYUFBYSxHQUFHLEdBQUcsR0FBRztBQUFBLE1BQ3ZELE9BQU87QUFDTCx1QkFBZTtBQUNmLGNBQU0saUJBQWlCO0FBRXZCLGVBQU8sT0FBTyxLQUFLLE1BQU0sT0FBTyxPQUFPLElBQUk7QUFDM0MsZUFBTyxRQUFRLEtBQUssTUFBTSxPQUFPLFFBQVEsSUFBSTtBQUM3QyxlQUFPLFlBQVksS0FBSyxNQUFNLE9BQU8sWUFBWSxJQUFJO0FBQ3JELGVBQU8sUUFBUSxPQUFPLE9BQU8sT0FBTyxRQUFRLE9BQU87QUFDbkQsY0FBTSxhQUFhLE1BQU0sTUFBTSxhQUFhLEdBQUcsR0FBRyxHQUFHO0FBQUEsTUFDdkQ7QUFBQSxJQUNGLFdBQVcsT0FBTyxpQkFBaUIsR0FBRztBQUVwQyx5QkFBbUI7QUFDbkIsWUFBTSxhQUFhLE1BQU0sTUFBTSxhQUFhLEdBQUcsR0FBRyxHQUFHO0FBQUEsSUFDdkQsV0FBVyxPQUFPLGlCQUFpQixHQUFHO0FBQ3BDLFlBQU0sYUFBYSxNQUFNLE1BQU0sYUFBYSxHQUFHLEdBQUcsR0FBRztBQUFBLElBQ3ZEO0FBR0EsVUFBTSxnQkFBZ0IsZ0JBQWdCLENBQUMsZUFBZSxNQUFNO0FBQzVELFVBQU0sY0FBYyxLQUFLLE1BQU0sY0FBYyxhQUFhO0FBQzFELFVBQU0sVUFBVTtBQUdoQixVQUFNLGtCQUFrQixPQUFPLFFBQVE7QUFDdkMsVUFBTSxZQUFZLG1CQUFtQixPQUFPLFlBQVk7QUFDeEQsVUFBTSxvQkFBb0IsS0FBSyxNQUFNLFlBQVksSUFBSSxJQUFJO0FBQ3pELFVBQU0sa0JBQWtCLEtBQUssTUFBTSxZQUFZLElBQUk7QUFFbkQsVUFBTSxVQUFVO0FBRWhCLFVBQU0sbUJBQW1CO0FBQ3pCLFVBQU0sT0FBTyxLQUFLLElBQUksSUFBSSxNQUFNLE9BQU8sS0FBSyxNQUFNLGtCQUFrQixJQUFJLElBQUksZ0JBQWdCO0FBRzVGLFVBQU0sZUFBZTtBQUNyQixRQUFJLE1BQU0sVUFBVSxjQUFjO0FBQ2hDLFlBQU0sVUFBVTtBQUFBLElBQ2xCLE9BQU87QUFFTCxZQUFNLFlBQVksZUFBZSxNQUFNO0FBQ3ZDLFlBQU0sU0FBUztBQUNmLFlBQU0sUUFBUSxLQUFLLE1BQU0sWUFBWSxJQUFJO0FBQUEsSUFDM0M7QUFHQSxRQUFJLE9BQU8sYUFBYSxJQUFJO0FBQzFCLFlBQU0sYUFBYSxNQUFNLE1BQU0sYUFBYSxHQUFHLEdBQUcsR0FBRztBQUFBLElBQ3ZELFdBQVcsT0FBTyxhQUFhLElBQUk7QUFDakMsWUFBTSxhQUFhLE1BQU0sTUFBTSxhQUFhLEdBQUcsR0FBRyxHQUFHO0FBQUEsSUFDdkQ7QUFHQSxVQUFNLHFCQUFxQixrQkFBa0IsU0FBUyxZQUFZO0FBQ2xFLFFBQUksb0JBQW9CO0FBQ3hCLFFBQUksbUJBQW1CO0FBRXZCLFFBQUksb0JBQW9CO0FBQ3RCLHlCQUFtQixLQUFLLE1BQU0sTUFBTSxPQUFPLElBQUk7QUFDL0MsVUFBSSxNQUFNLFVBQVUsa0JBQWtCO0FBQ3BDLDRCQUFvQjtBQUNwQixjQUFNLHNCQUFzQjtBQUM1QixjQUFNLFVBQVU7QUFDaEIsY0FBTSxPQUFPLEtBQUssSUFBSSxJQUFJLE1BQU0sT0FBTyxnQkFBZ0I7QUFDdkQsY0FBTSxZQUFZLE9BQU8sTUFBTSxNQUFNLFlBQVksS0FBSyxLQUFLLEVBQUUsQ0FBQztBQUM5RCxjQUFNLGFBQWEsTUFBTSxNQUFNLGFBQWEsR0FBRyxHQUFHLEdBQUc7QUFBQSxNQUN2RCxPQUFPO0FBQ0wsNEJBQW9CO0FBQ3BCLGNBQU0scUJBQXFCO0FBQzNCLGNBQU0sT0FBTyxLQUFLLElBQUksR0FBRyxNQUFNLE1BQU07QUFDckMsY0FBTSxTQUFTO0FBQ2YsY0FBTSxPQUFPLEtBQUssSUFBSSxJQUFJLE1BQU0sT0FBTyxJQUFJO0FBQzNDLGNBQU0sWUFBWSxPQUFPLE1BQU0sTUFBTSxZQUFZLEtBQUssS0FBSyxFQUFFLENBQUM7QUFDOUQsY0FBTSxhQUFhLE1BQU0sTUFBTSxhQUFhLElBQUksR0FBRyxHQUFHO0FBQUEsTUFDeEQ7QUFBQSxJQUNGO0FBR0EsVUFBTSxlQUFlLE1BQU0sU0FBUyxLQUFLLElBQUksR0FBRyxNQUFNLElBQUk7QUFDMUQsUUFBSSxnQkFBZ0IsTUFBTTtBQUN4QixZQUFNLFlBQVksT0FBTyxNQUFNLE1BQU0sWUFBWSxLQUFLLEdBQUssRUFBRSxDQUFDO0FBQUEsSUFDaEUsV0FBVyxnQkFBZ0IsTUFBTTtBQUMvQixZQUFNLFlBQVksT0FBTyxNQUFNLE1BQU0sWUFBWSxLQUFLLEdBQUssRUFBRSxDQUFDO0FBQUEsSUFDaEUsT0FBTztBQUNMLFlBQU0sTUFBTSxPQUFPO0FBQ25CLFlBQU0sWUFBWSxPQUFPLE1BQU0sTUFBTSxZQUFZLE1BQU0sTUFBTSxHQUFLLEdBQUssRUFBRSxDQUFDO0FBQUEsSUFDNUU7QUFHQSxVQUFNLFNBQVMsS0FBSyxNQUFNLE1BQU0sTUFBTTtBQUN0QyxVQUFNLE9BQU8sS0FBSyxNQUFNLE1BQU0sSUFBSTtBQUNsQyxVQUFNLGFBQWEsS0FBSyxNQUFNLE1BQU0sTUFBTSxZQUFZLEdBQUcsR0FBRyxDQUFDO0FBQzdELFVBQU0sWUFBWTtBQUNsQixVQUFNLGVBQWUsT0FBTztBQUc1QixVQUFNLGVBQXlCLENBQUM7QUFDaEMsUUFBSSxvQkFBb0I7QUFDdEIsbUJBQWE7QUFBQSxRQUNYLG9CQUNJLDRCQUE0QixnQkFBZ0IsY0FDNUMsaURBQWlELGdCQUFnQjtBQUFBLE1BQ3ZFO0FBQUEsSUFDRjtBQUNBLFFBQUksY0FBYztBQUNoQixtQkFBYTtBQUFBLFFBQ1gsZUFDSSw4QkFBOEIsZ0JBQWdCLG9CQUM5QztBQUFBLE1BQ047QUFBQSxJQUNGO0FBQ0EsUUFBSSxhQUFhLFdBQVcsR0FBRztBQUM3QixtQkFBYTtBQUFBLFFBQ1gsU0FBUyxPQUFPLEtBQUssMkJBQTJCLGlCQUFpQjtBQUFBLE1BQ25FO0FBQUEsSUFDRjtBQUVBLFVBQU0sU0FBd0I7QUFBQSxNQUM1QixPQUFPO0FBQUEsTUFDUDtBQUFBLE1BQ0E7QUFBQSxNQUNBLGdCQUFnQixNQUFNO0FBQUEsTUFDdEIsaUJBQWlCLE1BQU07QUFBQSxNQUN2QixlQUFlLE1BQU07QUFBQSxNQUNyQixZQUFZLE1BQU07QUFBQSxNQUNsQjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxTQUFTLGFBQWEsS0FBSyxHQUFHO0FBQUEsSUFDaEM7QUFFQSxVQUFNLFFBQVEsS0FBSyxNQUFNO0FBR3pCLFVBQU0sUUFBUSxvQkFBb0IsS0FBSztBQUd2QyxRQUFJLGdCQUFnQixNQUFNLFdBQVc7QUFDbkMsWUFBTSxTQUFTO0FBQUEsSUFDakIsT0FBTztBQUNMLFlBQU0sUUFBUSxlQUFlO0FBQzdCLFlBQU0sT0FBTyxRQUFRLE1BQU07QUFBQSxJQUM3QjtBQUVBLFdBQU87QUFBQSxFQUNUO0FBRUEsV0FBUyxvQkFBb0IsT0FBa0M7QUFDN0QsVUFBTSxZQUFZLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTyxNQUFNLGNBQWMsT0FBUSxHQUFHLENBQUM7QUFDNUUsVUFBTSxTQUNKLE1BQU0sUUFBUSxTQUFTLElBQ25CLE1BQU0sUUFBUSxPQUFPLENBQUMsS0FBSyxNQUFNLE1BQU0sRUFBRSxlQUFlLENBQUMsSUFBSSxNQUFNLFFBQVEsU0FDM0UsTUFBTTtBQUNaLFVBQU0sZUFBZSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksS0FBSyxLQUFLLE1BQU0sTUFBTSxLQUFLLElBQUksR0FBRyxTQUFTLENBQUcsSUFBSSxFQUFFLENBQUMsQ0FBQztBQUNoRyxVQUFNLGNBQWMsS0FBSztBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxLQUFLLE1BQU0sS0FBSyxJQUFJLEtBQUssTUFBTSxTQUFTLElBQUksSUFBSSxNQUFNLHFCQUFxQixLQUFLLE1BQU0sb0JBQW9CLEVBQUU7QUFBQSxJQUM5RztBQUNBLFVBQU0sU0FBUyxLQUFLLE1BQU8sTUFBTSxhQUFhLE1BQU8sR0FBRztBQUN4RCxXQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxLQUFNLFlBQVksZUFBZSxLQUFLLElBQUksR0FBRyxXQUFXLElBQUksTUFBTSxDQUFDO0FBQUEsRUFDakc7QUFFQSxXQUFTLGdCQUFnQixLQUEwQjtBQUNqRCxRQUFJLE9BQU8sR0FBSSxRQUFPO0FBQ3RCLFFBQUksT0FBTyxHQUFJLFFBQU87QUFDdEIsUUFBSSxPQUFPLEdBQUksUUFBTztBQUN0QixRQUFJLE9BQU8sR0FBSSxRQUFPO0FBQ3RCLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxpQkFBaUIsT0FBdUM7QUFDdEUsVUFBTSxRQUFRLG9CQUFvQixLQUFLO0FBQ3ZDLFVBQU0sZUFBZSxnQkFBZ0IsUUFBUSxFQUFFO0FBRS9DLFVBQU0sZUFDSixNQUFNLFFBQVEsU0FBUyxJQUNuQixPQUFPLE1BQU0sUUFBUSxPQUFPLENBQUMsR0FBRyxNQUFNLElBQUksRUFBRSxlQUFlLENBQUMsSUFBSSxNQUFNLFFBQVEsTUFBTSxJQUNwRixNQUFNO0FBRVosVUFBTSxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTyxNQUFNLGNBQWMsT0FBUSxHQUFHLENBQUM7QUFDekUsVUFBTSxVQUFVLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxNQUFNLEtBQUssSUFBSSxHQUFHLGVBQWUsQ0FBRyxJQUFJLEVBQUUsQ0FBQyxDQUFDO0FBQ2pHLFVBQU0sVUFBVSxLQUFLO0FBQUEsTUFDbkI7QUFBQSxNQUNBLEtBQUssSUFBSSxLQUFLLEtBQUssT0FBTyxNQUFNLFVBQVUsTUFBTSxLQUFNLE1BQU0sU0FBUyxNQUFPLE1BQU0sTUFBTSxxQkFBcUIsS0FBSyxNQUFNLG9CQUFvQixFQUFFLENBQUM7QUFBQSxJQUNqSjtBQUNBLFVBQU0sU0FBUyxNQUFNO0FBRXJCLFVBQU0sVUFBeUI7QUFBQSxNQUM3QjtBQUFBLFFBQ0UsTUFBTTtBQUFBLFFBQ04sT0FBTyxnQkFBZ0IsTUFBTTtBQUFBLFFBQzdCLFFBQVEsR0FBRyxNQUFNLFlBQVksZUFBZSxDQUFDO0FBQUEsUUFDN0MsUUFBUTtBQUFBLE1BQ1Y7QUFBQSxNQUNBO0FBQUEsUUFDRSxNQUFNO0FBQUEsUUFDTixPQUFPLGdCQUFnQixPQUFPO0FBQUEsUUFDOUIsUUFBUSxHQUFHLGFBQWEsUUFBUSxDQUFDLENBQUM7QUFBQSxRQUNsQyxRQUFRO0FBQUEsTUFDVjtBQUFBLE1BQ0E7QUFBQSxRQUNFLE1BQU07QUFBQSxRQUNOLE9BQU8sZ0JBQWdCLE9BQU87QUFBQSxRQUM5QixRQUFRLEdBQUcsTUFBTSxNQUFNLGVBQVksTUFBTSxrQkFBa0I7QUFBQSxRQUMzRCxRQUFRO0FBQUEsTUFDVjtBQUFBLE1BQ0E7QUFBQSxRQUNFLE1BQU07QUFBQSxRQUNOLE9BQU8sZ0JBQWdCLE1BQU07QUFBQSxRQUM3QixRQUFRLEdBQUcsTUFBTSxVQUFVLGFBQVUsTUFBTSxhQUFhO0FBQUEsUUFDeEQsUUFBUTtBQUFBLE1BQ1Y7QUFBQSxJQUNGO0FBRUEsVUFBTSxVQUFvQixDQUFDO0FBQzNCLFFBQUksTUFBTSx1QkFBdUIsR0FBRztBQUNsQyxjQUFRO0FBQUEsUUFDTjtBQUFBLE1BQ0Y7QUFBQSxJQUNGLE9BQU87QUFDTCxjQUFRO0FBQUEsUUFDTjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsUUFBSSxNQUFNLGlCQUFpQixHQUFHO0FBQzVCLGNBQVE7QUFBQSxRQUNOO0FBQUEsTUFDRjtBQUFBLElBQ0YsT0FBTztBQUNMLGNBQVE7QUFBQSxRQUNOO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxRQUFJLE1BQU0sZUFBZSxNQUFNO0FBQzdCLGNBQVE7QUFBQSxRQUNOO0FBQUEsTUFDRjtBQUFBLElBQ0YsT0FBTztBQUNMLGNBQVE7QUFBQSxRQUNOO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxXQUFPO0FBQUEsTUFDTDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsV0FBUyxNQUFNLEtBQWEsS0FBYSxLQUFxQjtBQUM1RCxXQUFPLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSSxLQUFLLEdBQUcsQ0FBQztBQUFBLEVBQ3pDO0FBRUEsV0FBUyxPQUFPLEtBQXFCO0FBQ25DLFdBQU8sS0FBSyxNQUFNLE1BQU0sRUFBRSxJQUFJO0FBQUEsRUFDaEM7OztBQ2xmTyxNQUFNLHNCQUFOLE1BQTBCO0FBQUEsSUFDdkI7QUFBQSxJQUNBO0FBQUEsSUFDQSxTQUFTLElBQUksTUFBTTtBQUFBLElBQ25CLGFBQWEsSUFBSSxNQUFNO0FBQUEsSUFDdkIsV0FBVztBQUFBLElBQ1gsZUFBZTtBQUFBLElBRWYsV0FBNEIsQ0FBQztBQUFBLElBQzdCLFNBQTBCLENBQUM7QUFBQSxJQUMzQixTQUFTO0FBQUEsSUFDVCxVQUFVO0FBQUEsSUFDVixpQkFBaUI7QUFBQSxJQUNqQixpQkFBZ0M7QUFBQSxJQUNoQyxRQUFRO0FBQUEsSUFDUixTQUFTO0FBQUEsSUFDVCxZQUEwQixFQUFFLE9BQU8sR0FBRyxPQUFPLEdBQUcsT0FBTyxNQUFNLE9BQU8sSUFBSTtBQUFBLElBRWhGLFlBQVksUUFBMkI7QUFDckMsV0FBSyxTQUFTO0FBQ2QsWUFBTSxVQUFVLE9BQU8sV0FBVyxJQUFJO0FBQ3RDLFVBQUksQ0FBQyxTQUFTO0FBQ1osY0FBTSxJQUFJLE1BQU0sNkNBQTZDO0FBQUEsTUFDL0Q7QUFDQSxXQUFLLE1BQU07QUFFWCxXQUFLLE9BQU8sU0FBUyxNQUFNO0FBQ3pCLGFBQUssV0FBVztBQUNoQixhQUFLLGlCQUFpQjtBQUFBLE1BQ3hCO0FBQ0EsV0FBSyxPQUFPLE1BQU07QUFFbEIsV0FBSyxXQUFXLFNBQVMsTUFBTTtBQUM3QixhQUFLLGVBQWU7QUFBQSxNQUN0QjtBQUNBLFdBQUssV0FBVyxNQUFNO0FBRXRCLFdBQUssYUFBYTtBQUNsQixXQUFLLE9BQU87QUFBQSxJQUNkO0FBQUEsSUFFUSxlQUFxQjtBQUMzQixXQUFLLFdBQVcsQ0FBQztBQUNqQixtQkFBYSxRQUFRLENBQUMsT0FBTyxRQUFRO0FBRW5DLGFBQUssU0FBUyxLQUFLO0FBQUEsVUFDakIsSUFBSSxLQUFLO0FBQUEsVUFDVCxTQUFTLE1BQU07QUFBQSxVQUNmLE1BQU0sTUFBTTtBQUFBLFVBQ1osVUFBVyxNQUFNLE9BQVE7QUFBQSxVQUN6QixPQUFPLFFBQVEsTUFBTTtBQUFBLFVBQ3JCLFdBQVc7QUFBQSxVQUNYLFVBQVUsTUFBTTtBQUFBLFVBQ2hCLFFBQVE7QUFBQSxRQUNWLENBQUM7QUFDRCxhQUFLLFNBQVMsS0FBSztBQUFBLFVBQ2pCLElBQUksS0FBSztBQUFBLFVBQ1QsU0FBUyxNQUFNO0FBQUEsVUFDZixNQUFNLE1BQU07QUFBQSxVQUNaLFdBQVcsT0FBTyxNQUFNLFFBQVE7QUFBQSxVQUNoQyxPQUFPLFFBQVEsTUFBTTtBQUFBLFVBQ3JCLFdBQVc7QUFBQSxVQUNYLFVBQVUsTUFBTSxNQUFNO0FBQUEsVUFDdEIsUUFBUTtBQUFBLFFBQ1YsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVPLFNBQWU7QUFDcEIsWUFBTSxNQUFNLEtBQUssSUFBSSxPQUFPLG9CQUFvQixHQUFHLENBQUM7QUFDcEQsV0FBSyxRQUFRLE9BQU87QUFDcEIsV0FBSyxTQUFTLE9BQU87QUFDckIsV0FBSyxPQUFPLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLEtBQUssUUFBUSxHQUFHLENBQUM7QUFDNUQsV0FBSyxPQUFPLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLEtBQUssU0FBUyxHQUFHLENBQUM7QUFDOUQsV0FBSyxJQUFJLGFBQWEsS0FBSyxHQUFHLEdBQUcsS0FBSyxHQUFHLENBQUM7QUFDMUMsV0FBSyxpQkFBaUI7QUFBQSxJQUN4QjtBQUFBLElBRVEsbUJBQXlCO0FBQy9CLFlBQU0sT0FBTyxLQUFLLE9BQU8sZ0JBQWdCO0FBQ3pDLFlBQU0sT0FBTyxLQUFLLE9BQU8saUJBQWlCO0FBQzFDLFlBQU0sUUFBUSxLQUFLLElBQUksS0FBSyxRQUFRLE1BQU0sS0FBSyxTQUFTLElBQUk7QUFDNUQsWUFBTSxRQUFRLE9BQU87QUFDckIsWUFBTSxRQUFRLE9BQU87QUFDckIsWUFBTSxTQUFTLEtBQUssUUFBUSxTQUFTO0FBQ3JDLFlBQU0sU0FBUyxLQUFLLFNBQVMsU0FBUztBQUN0QyxXQUFLLFlBQVksRUFBRSxPQUFPLE9BQU8sT0FBTyxNQUFNO0FBQUEsSUFDaEQ7QUFBQSxJQUVRLFNBQVMsSUFBWSxJQUFzQztBQUNqRSxhQUFPO0FBQUEsUUFDTCxHQUFHLEtBQUssVUFBVSxRQUFRLEtBQUssS0FBSyxVQUFVO0FBQUEsUUFDOUMsR0FBRyxLQUFLLFVBQVUsUUFBUSxLQUFLLEtBQUssVUFBVTtBQUFBLE1BQ2hEO0FBQUEsSUFDRjtBQUFBLElBRU8sZ0JBQWdCLFFBQTZCO0FBQ2xELFdBQUssaUJBQWlCO0FBQUEsSUFDeEI7QUFBQSxJQUVPLFNBQVMsU0FBaUIsU0FBaUM7QUFDaEUsWUFBTSxZQUFZO0FBQ2xCLGlCQUFXLE9BQU8sV0FBVztBQUMzQixjQUFNLEtBQUssS0FBSyxTQUFTLElBQUksSUFBSSxJQUFJLEVBQUU7QUFDdkMsY0FBTSxLQUFLLFVBQVUsR0FBRztBQUN4QixjQUFNLEtBQUssVUFBVSxHQUFHO0FBQ3hCLFlBQUksS0FBSyxLQUFLLEtBQUssTUFBTSxZQUFZLFdBQVc7QUFDOUMsaUJBQU87QUFBQSxRQUNUO0FBQUEsTUFDRjtBQUNBLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxXQUFXLElBQVksSUFBWSxNQUFjLFFBQVEsV0FBaUI7QUFDL0UsV0FBSyxPQUFPLEtBQUs7QUFBQSxRQUNmLElBQUksS0FBSztBQUFBLFFBQ1Q7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBLE1BQU07QUFBQSxRQUNOLFNBQVM7QUFBQSxNQUNYLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFTyxxQkFDTCxjQUNBLGNBQ0EsWUFDQSxvQkFDQSxtQkFDTTtBQUNOLFVBQUksZ0JBQWdCLENBQUMsY0FBYztBQUNqQyxhQUFLLGlCQUFpQjtBQUN0QixhQUFLLFdBQVcsT0FBTyxNQUFNLDJCQUEyQixTQUFTO0FBQUEsTUFDbkUsV0FBVyxnQkFBZ0IsY0FBYztBQUN2QyxhQUFLLFdBQVcsT0FBTyxNQUFNLDRCQUE0QixTQUFTO0FBQUEsTUFDcEUsT0FBTztBQUNMLGFBQUssV0FBVyxNQUFNLEtBQU0sSUFBSSxVQUFVLHFCQUFxQixTQUFTO0FBQUEsTUFDMUU7QUFFQSxVQUFJLG9CQUFvQjtBQUN0QixhQUFLO0FBQUEsVUFDSDtBQUFBLFVBQ0E7QUFBQSxVQUNBLG9CQUFvQixtQkFBbUI7QUFBQSxVQUN2QyxvQkFBb0IsWUFBWTtBQUFBLFFBQ2xDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVPLE9BQU8sSUFBWSxPQUFnQztBQUN4RCxXQUFLLFdBQVc7QUFDaEIsVUFBSSxLQUFLLGlCQUFpQixHQUFHO0FBQzNCLGFBQUssaUJBQWlCLEtBQUssSUFBSSxHQUFHLEtBQUssaUJBQWlCLEVBQUU7QUFBQSxNQUM1RDtBQUdBLFlBQU0sY0FBYyxPQUFPLEtBQUssSUFBSSxLQUFLLE1BQU0sVUFBVSxRQUFRLEdBQUcsSUFBSTtBQUN4RSxpQkFBVyxLQUFLLEtBQUssVUFBVTtBQUM3QixVQUFFLFlBQVksRUFBRSxRQUFRLGNBQWMsS0FBSyxFQUFFO0FBQzdDLFlBQUksRUFBRSxXQUFXLEdBQUc7QUFDbEIsWUFBRSxXQUFXO0FBQ2IsWUFBRSxZQUFZO0FBQUEsUUFDaEIsV0FBVyxFQUFFLFdBQVcsR0FBRztBQUN6QixZQUFFLFdBQVc7QUFDYixZQUFFLFlBQVk7QUFBQSxRQUNoQjtBQUFBLE1BQ0Y7QUFFQSxlQUFTLElBQUksS0FBSyxPQUFPLFNBQVMsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUNoRCxhQUFLLE9BQU8sQ0FBQyxFQUFFLFFBQVE7QUFDdkIsWUFBSSxLQUFLLE9BQU8sQ0FBQyxFQUFFLFFBQVEsS0FBSyxPQUFPLENBQUMsRUFBRSxTQUFTO0FBQ2pELGVBQUssT0FBTyxPQUFPLEdBQUcsQ0FBQztBQUFBLFFBQ3pCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVPLE9BQU8sT0FBZ0M7QUFDNUMsWUFBTSxNQUFNLEtBQUs7QUFDakIsVUFBSSxVQUFVLEdBQUcsR0FBRyxLQUFLLE9BQU8sS0FBSyxNQUFNO0FBRzNDLFVBQUksS0FBSyxVQUFVO0FBQ2pCLFlBQUk7QUFBQSxVQUNGLEtBQUs7QUFBQSxVQUNMLEtBQUssVUFBVTtBQUFBLFVBQ2YsS0FBSyxVQUFVO0FBQUEsVUFDZixLQUFLLFVBQVU7QUFBQSxVQUNmLEtBQUssVUFBVTtBQUFBLFFBQ2pCO0FBQUEsTUFDRixPQUFPO0FBQ0wsWUFBSSxZQUFZO0FBQ2hCLFlBQUksU0FBUyxHQUFHLEdBQUcsS0FBSyxPQUFPLEtBQUssTUFBTTtBQUFBLE1BQzVDO0FBR0EsWUFBTSxXQUFXLElBQUk7QUFBQSxRQUNuQixLQUFLLFFBQVE7QUFBQSxRQUNiLEtBQUssU0FBUztBQUFBLFFBQ2QsS0FBSyxJQUFJLEtBQUssT0FBTyxLQUFLLE1BQU0sSUFBSTtBQUFBLFFBQ3BDLEtBQUssUUFBUTtBQUFBLFFBQ2IsS0FBSyxTQUFTO0FBQUEsUUFDZCxLQUFLLElBQUksS0FBSyxPQUFPLEtBQUssTUFBTSxJQUFJO0FBQUEsTUFDdEM7QUFDQSxlQUFTLGFBQWEsR0FBRywyQkFBMkI7QUFDcEQsZUFBUyxhQUFhLEdBQUcsd0JBQXdCO0FBQ2pELFVBQUksWUFBWTtBQUNoQixVQUFJLFNBQVMsR0FBRyxHQUFHLEtBQUssT0FBTyxLQUFLLE1BQU07QUFHMUMsWUFBTSxVQUFVLElBQUksSUFBSSxVQUFVLElBQUksQ0FBQyxNQUFNLENBQUMsRUFBRSxJQUFJLENBQUMsQ0FBQyxDQUFDO0FBQ3ZELFlBQU0sYUFBYSxFQUFFLEtBQUssVUFBVTtBQUVwQyxpQkFBVyxTQUFTLGNBQWM7QUFDaEMsY0FBTSxJQUFJLFFBQVEsSUFBSSxNQUFNLElBQUk7QUFDaEMsY0FBTSxJQUFJLFFBQVEsSUFBSSxNQUFNLEVBQUU7QUFDOUIsWUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFHO0FBRWQsY0FBTSxLQUFLLEtBQUssU0FBUyxFQUFFLElBQUksRUFBRSxFQUFFO0FBQ25DLGNBQU0sS0FBSyxLQUFLLFNBQVMsRUFBRSxJQUFJLEVBQUUsRUFBRTtBQUNuQyxjQUFNLE9BQU8sS0FBSyxVQUFVLEVBQUUsS0FBSyxFQUFFLE1BQU0sTUFBTSxFQUFFLEtBQUssRUFBRSxNQUFNLE1BQU0sTUFBTSxNQUFNO0FBR2xGLFlBQUksS0FBSztBQUNULFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQ3JCLFlBQUksaUJBQWlCLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUMvQyxZQUFJLGNBQWM7QUFDbEIsWUFBSSxZQUFZO0FBQ2hCLFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTztBQUdYLFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQ3JCLFlBQUksaUJBQWlCLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUMvQyxZQUFJLGNBQWMsS0FBSyxpQkFBaUIsSUFBSSxZQUFZLE1BQU07QUFDOUQsWUFBSSxZQUFZO0FBQ2hCLFlBQUksWUFBWSxDQUFDLElBQUksQ0FBQyxDQUFDO0FBQ3ZCLFlBQUksaUJBQWlCO0FBQ3JCLFlBQUksT0FBTztBQUNYLFlBQUksUUFBUTtBQUFBLE1BQ2Q7QUFHQSxZQUFNLFlBQVksSUFBSSxJQUFJLGFBQWEsSUFBSSxDQUFDLE1BQU0sQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUM7QUFDNUQsaUJBQVcsS0FBSyxLQUFLLFVBQVU7QUFDN0IsY0FBTSxRQUFRLFVBQVUsSUFBSSxFQUFFLE9BQU87QUFDckMsWUFBSSxDQUFDLE1BQU87QUFDWixjQUFNLElBQUksUUFBUSxJQUFJLE1BQU0sSUFBSTtBQUNoQyxjQUFNLElBQUksUUFBUSxJQUFJLE1BQU0sRUFBRTtBQUM5QixZQUFJLENBQUMsS0FBSyxDQUFDLEVBQUc7QUFFZCxjQUFNLEtBQUssS0FBSyxTQUFTLEVBQUUsSUFBSSxFQUFFLEVBQUU7QUFDbkMsY0FBTSxLQUFLLEtBQUssU0FBUyxFQUFFLElBQUksRUFBRSxFQUFFO0FBQ25DLGNBQU0sT0FBTyxLQUFLLFVBQVUsRUFBRSxLQUFLLEVBQUUsTUFBTSxNQUFNLEVBQUUsS0FBSyxFQUFFLE1BQU0sTUFBTSxNQUFNLE1BQU07QUFFbEYsY0FBTSxJQUFJLEVBQUU7QUFDWixjQUFNLEtBQUssSUFBSTtBQUNmLGNBQU0sSUFBSSxLQUFLLEtBQUssR0FBRyxJQUFJLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksR0FBRztBQUM1RCxjQUFNLElBQUksS0FBSyxLQUFLLEdBQUcsSUFBSSxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksSUFBSSxJQUFJLEdBQUc7QUFHNUQsY0FBTSxNQUFNLElBQUksTUFBTSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksS0FBSyxHQUFHLElBQUksS0FBSyxNQUFNLEVBQUU7QUFDcEUsY0FBTSxNQUFNLEtBQUssSUFBSSxLQUFLLFVBQVUsTUFBTSxFQUFFLFFBQVEsSUFBSTtBQUV4RCxZQUFJLEtBQUs7QUFDVCxZQUFJLFVBQVUsR0FBRyxJQUFJLE1BQU0sQ0FBQztBQUU1QixZQUFJLFlBQVk7QUFDaEIsWUFBSSxVQUFVO0FBQ2QsWUFBSSxRQUFRLEdBQUcsS0FBSyxLQUFLLElBQUksS0FBSyxHQUFHLEdBQUcsS0FBSyxLQUFLLENBQUM7QUFDbkQsWUFBSSxLQUFLO0FBRVQsWUFBSSxLQUFLLGNBQWM7QUFDckIsZ0JBQU0sT0FBTyxLQUFLLFFBQVEsTUFBTSxLQUFLO0FBQ3JDLGNBQUksS0FBSyxHQUFHO0FBQ1YsZ0JBQUksTUFBTSxJQUFJLENBQUM7QUFBQSxVQUNqQjtBQUNBLGNBQUksVUFBVSxLQUFLLFlBQVksQ0FBQyxPQUFPLEtBQUssQ0FBQyxPQUFPLEtBQUssTUFBTSxJQUFJO0FBQUEsUUFDckUsT0FBTztBQUNMLGNBQUksWUFBWSxNQUFNO0FBQ3RCLGNBQUksVUFBVTtBQUNkLGNBQUksSUFBSSxHQUFHLEdBQUcsR0FBRyxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQy9CLGNBQUksS0FBSztBQUFBLFFBQ1g7QUFDQSxZQUFJLFFBQVE7QUFBQSxNQUNkO0FBR0EsaUJBQVcsT0FBTyxXQUFXO0FBQzNCLGNBQU0sS0FBSyxLQUFLLFNBQVMsSUFBSSxJQUFJLElBQUksRUFBRTtBQUN2QyxjQUFNLGFBQWEsS0FBSyxtQkFBbUIsSUFBSTtBQUMvQyxjQUFNLFFBQVEsYUFBYSxLQUFLLElBQUksS0FBSyxVQUFVLENBQUMsSUFBSSxNQUFNO0FBRTlELFlBQUksS0FBSztBQUVULFlBQUksVUFBVTtBQUNkLFlBQUksSUFBSSxHQUFHLEdBQUcsR0FBRyxHQUFHLEtBQUssT0FBTyxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQzlDLFlBQUksWUFBWSxhQUFhLFlBQVk7QUFDekMsWUFBSSxLQUFLO0FBQ1QsWUFBSSxZQUFZO0FBQ2hCLFlBQUksY0FBYyxhQUFhLFlBQVk7QUFDM0MsWUFBSSxPQUFPO0FBR1gsWUFBSSxVQUFVO0FBQ2QsWUFBSSxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQ3ZDLFlBQUksWUFBWTtBQUNoQixZQUFJLEtBQUs7QUFHVCxZQUFJLE9BQU87QUFDWCxjQUFNLFFBQVEsSUFBSTtBQUNsQixjQUFNLFFBQVEsSUFBSSxZQUFZLEtBQUssRUFBRTtBQUNyQyxjQUFNLE9BQU87QUFDYixjQUFNLE9BQU8sUUFBUSxPQUFPO0FBQzVCLGNBQU0sT0FBTztBQUNiLGNBQU0sT0FBTyxHQUFHLElBQUksT0FBTztBQUMzQixjQUFNLE9BQU8sR0FBRyxJQUFJO0FBRXBCLFlBQUksWUFBWTtBQUNoQixZQUFJLGNBQWM7QUFDbEIsWUFBSSxZQUFZO0FBQ2hCLGtCQUFVLEtBQUssTUFBTSxNQUFNLE1BQU0sTUFBTSxDQUFDO0FBQ3hDLFlBQUksS0FBSztBQUNULFlBQUksT0FBTztBQUVYLFlBQUksWUFBWTtBQUNoQixZQUFJLFlBQVk7QUFDaEIsWUFBSSxlQUFlO0FBQ25CLFlBQUksU0FBUyxPQUFPLEdBQUcsR0FBRyxPQUFPLE9BQU8sTUFBTSxHQUFHO0FBQ2pELFlBQUksUUFBUTtBQUFBLE1BQ2Q7QUFHQSxpQkFBVyxPQUFPLEtBQUssUUFBUTtBQUM3QixjQUFNLEtBQUssS0FBSyxTQUFTLElBQUksSUFBSSxJQUFJLEVBQUU7QUFDdkMsY0FBTSxXQUFXLElBQUksT0FBTyxJQUFJO0FBQ2hDLGNBQU0sUUFBUSxXQUFXLE9BQU8sSUFBSSxLQUFLLElBQUksSUFBSSxJQUFJLFlBQVksSUFBSTtBQUNyRSxjQUFNLFFBQVEsV0FBVztBQUV6QixZQUFJLEtBQUs7QUFDVCxZQUFJLGNBQWM7QUFDbEIsWUFBSSxPQUFPO0FBQ1gsY0FBTSxLQUFLLElBQUksWUFBWSxJQUFJLElBQUksRUFBRTtBQUNyQyxjQUFNLEtBQUssS0FBSztBQUNoQixjQUFNLEtBQUs7QUFDWCxjQUFNLEtBQUssR0FBRyxJQUFJLEtBQUs7QUFDdkIsY0FBTSxLQUFLLEdBQUcsSUFBSSxLQUFLO0FBRXZCLFlBQUksWUFBWTtBQUNoQixZQUFJLGNBQWMsSUFBSTtBQUN0QixZQUFJLFlBQVk7QUFDaEIsa0JBQVUsS0FBSyxJQUFJLElBQUksSUFBSSxJQUFJLENBQUM7QUFDaEMsWUFBSSxLQUFLO0FBQ1QsWUFBSSxPQUFPO0FBRVgsWUFBSSxZQUFZLElBQUk7QUFDcEIsWUFBSSxZQUFZO0FBQ2hCLFlBQUksZUFBZTtBQUNuQixZQUFJLFNBQVMsSUFBSSxNQUFNLEdBQUcsR0FBRyxLQUFLLEtBQUssR0FBRztBQUMxQyxZQUFJLFFBQVE7QUFBQSxNQUNkO0FBR0EsVUFBSSxNQUFNLGFBQWEsS0FBSztBQUMxQixZQUFJLEtBQUs7QUFDVCxZQUFJLFlBQVk7QUFDaEIsWUFBSSxTQUFTLEdBQUcsR0FBRyxLQUFLLE9BQU8sS0FBSyxNQUFNO0FBQzFDLFlBQUksUUFBUTtBQUFBLE1BQ2Q7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFdBQVMsVUFDUCxLQUNBLEdBQ0EsR0FDQSxHQUNBLEdBQ0EsR0FDTTtBQUNOLFFBQUksVUFBVTtBQUNkLFFBQUksT0FBTyxJQUFJLEdBQUcsQ0FBQztBQUNuQixRQUFJLE9BQU8sSUFBSSxJQUFJLEdBQUcsQ0FBQztBQUN2QixRQUFJLGlCQUFpQixJQUFJLEdBQUcsR0FBRyxJQUFJLEdBQUcsSUFBSSxDQUFDO0FBQzNDLFFBQUksT0FBTyxJQUFJLEdBQUcsSUFBSSxJQUFJLENBQUM7QUFDM0IsUUFBSSxpQkFBaUIsSUFBSSxHQUFHLElBQUksR0FBRyxJQUFJLElBQUksR0FBRyxJQUFJLENBQUM7QUFDbkQsUUFBSSxPQUFPLElBQUksR0FBRyxJQUFJLENBQUM7QUFDdkIsUUFBSSxpQkFBaUIsR0FBRyxJQUFJLEdBQUcsR0FBRyxJQUFJLElBQUksQ0FBQztBQUMzQyxRQUFJLE9BQU8sR0FBRyxJQUFJLENBQUM7QUFDbkIsUUFBSSxpQkFBaUIsR0FBRyxHQUFHLElBQUksR0FBRyxDQUFDO0FBQ25DLFFBQUksVUFBVTtBQUFBLEVBQ2hCOzs7QUNoWUEsTUFBTSxrQkFBZ0M7QUFBQSxJQUNwQyxXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsSUFDWCxnQkFBZ0I7QUFBQSxJQUNoQixtQkFBbUI7QUFBQSxFQUNyQjtBQUVBLE1BQU0sb0JBQU4sTUFBd0I7QUFBQSxJQUNkLFFBQTJCLG1CQUFtQjtBQUFBLElBQzlDLFVBQXdCLEVBQUUsR0FBRyxnQkFBZ0I7QUFBQSxJQUM3QztBQUFBLElBQ0EsUUFBUSxJQUFJLFlBQVk7QUFBQSxJQUV4QixRQUFRO0FBQUEsSUFDUixnQkFBZ0I7QUFBQTtBQUFBLElBR2hCLGdCQUFnQjtBQUFBLElBQ2hCLGVBQW1DLENBQUM7QUFBQSxJQUNwQyxnQkFBeUM7QUFBQTtBQUFBLElBR3pDLFVBQVUsT0FBTyxjQUFjO0FBQUEsSUFDL0IsWUFBWSxPQUFPLFVBQVU7QUFBQSxJQUM3QixnQkFBZ0IsT0FBTyxtQkFBbUI7QUFBQSxJQUMxQyxTQUFTLE9BQU8sVUFBVTtBQUFBLElBRTFCLGNBQWMsT0FBTyxZQUFZO0FBQUEsSUFDakMsWUFBWSxPQUFPLFVBQVU7QUFBQSxJQUM3QixpQkFBaUIsT0FBTyxlQUFlO0FBQUEsSUFDdkMsV0FBVyxPQUFPLGdCQUFnQjtBQUFBLElBRWxDLGNBQWMsT0FBTyxZQUFZO0FBQUEsSUFDakMsWUFBWSxPQUFPLFVBQVU7QUFBQSxJQUM3QixpQkFBaUIsT0FBTyxlQUFlO0FBQUEsSUFDdkMsV0FBVyxPQUFPLGdCQUFnQjtBQUFBLElBRWxDLHFCQUFxQixPQUFPLG1CQUFtQjtBQUFBLElBQy9DLGdCQUFnQixPQUFPLGNBQWM7QUFBQSxJQUNyQyxrQkFBa0IsT0FBTyxnQkFBZ0I7QUFBQSxJQUN6QyxhQUFhLE9BQU8sV0FBVztBQUFBLElBQy9CLGFBQWEsT0FBTyxXQUFXO0FBQUEsSUFFL0IsZUFBZSxPQUFPLGFBQWE7QUFBQSxJQUNuQyxjQUFjLE9BQU8sWUFBWTtBQUFBLElBQ2pDLGlCQUFpQixPQUFPLGVBQWU7QUFBQSxJQUN2QyxnQkFBZ0IsT0FBTyxjQUFjO0FBQUEsSUFDckMsWUFBWSxPQUFPLFVBQVU7QUFBQSxJQUM3QixhQUFhLE9BQU8sV0FBVztBQUFBLElBQy9CLGlCQUFpQixPQUFPLGVBQWU7QUFBQSxJQUN2QyxjQUFjLE9BQU8sa0JBQWtCO0FBQUEsSUFFdkMsZUFBZSxPQUFPLG1CQUFtQjtBQUFBLElBQ3pDLFNBQVMsT0FBTyxhQUFhO0FBQUEsSUFDN0IsVUFBVSxPQUFPLGNBQWM7QUFBQSxJQUMvQixnQkFBZ0IsT0FBTyxnQkFBZ0I7QUFBQSxJQUN2QyxVQUFVLE9BQU8sVUFBVTtBQUFBLElBQzNCLFdBQVcsT0FBTyxXQUFXO0FBQUEsSUFDN0IsaUJBQWlCLE9BQU8saUJBQWlCO0FBQUEsSUFDekMsV0FBVyxPQUFPLFdBQVc7QUFBQSxJQUM3QixZQUFZLE9BQU8sWUFBWTtBQUFBLElBQy9CLGFBQWEsT0FBTyxjQUFjO0FBQUEsSUFDbEMsYUFBYSxPQUFPLGFBQWE7QUFBQSxJQUNqQyxVQUFVLE9BQU8sVUFBVTtBQUFBLElBRTNCLGVBQWUsT0FBTyxlQUFlO0FBQUEsSUFDckMsZUFBZSxPQUFPLGFBQWE7QUFBQSxJQUNuQyxpQkFBaUIsT0FBTyxlQUFlO0FBQUEsSUFDdkMsZ0JBQWdCLE9BQU8sY0FBYztBQUFBLElBQ3JDLG1CQUFtQixPQUFPLGlCQUFpQjtBQUFBLElBQzNDLGdCQUFnQixPQUFPLGNBQWM7QUFBQSxJQUNyQyxvQkFBb0IsT0FBTyxxQkFBcUI7QUFBQSxJQUNoRCxzQkFBc0IsT0FBTyx1QkFBdUI7QUFBQSxJQUVwRCxnQkFBZ0IsT0FBTyxnQkFBZ0I7QUFBQSxJQUN2QyxpQkFBaUIsT0FBTyxlQUFlO0FBQUEsSUFFdkMsYUFBYSxPQUFPLGFBQWE7QUFBQSxJQUNqQyxrQkFBa0IsT0FBTyxnQkFBZ0I7QUFBQSxJQUN6QyxtQkFBbUIsT0FBTyxrQkFBa0I7QUFBQSxJQUM1QyxpQkFBaUIsT0FBTyxzQkFBc0I7QUFBQSxJQUM5QyxjQUFjLE9BQU8sWUFBWTtBQUFBLElBQ2pDLGlCQUFpQixPQUFPLGVBQWU7QUFBQSxJQUUvQyxjQUFjO0FBQ1osWUFBTSxTQUFTLE9BQU8sWUFBWTtBQUNsQyxXQUFLLE1BQU0sSUFBSSxvQkFBb0IsTUFBTTtBQUN6QyxXQUFLLFdBQVc7QUFDaEIsV0FBSyxlQUFlLElBQUk7QUFDeEIsV0FBSyxxQkFBcUI7QUFDMUIsV0FBSyxLQUFLLFVBQVU7QUFDcEIsV0FBSyxVQUFVO0FBQUEsSUFDakI7QUFBQSxJQUVBLE1BQWMsWUFBMkI7QUFDdkMsWUFBTSxRQUFRLElBQUk7QUFBQSxRQUNoQixLQUFLLE1BQU0sUUFBUSxFQUFFLE1BQU0sTUFBTSxNQUFTO0FBQUEsUUFDMUMsS0FBSyxlQUFlO0FBQUEsUUFDcEIsU0FBUyxPQUFPLE1BQU0sTUFBTSxNQUFNLE1BQVM7QUFBQSxNQUM3QyxDQUFDO0FBQ0QsV0FBSyxnQkFBZ0I7QUFDckIsV0FBSyxrQkFBa0I7QUFBQSxJQUN6QjtBQUFBLElBRUEsTUFBYyxpQkFBZ0M7QUFDNUMsWUFBTSxNQUFNLE1BQU0sVUFBd0IscUJBQXFCLGVBQWU7QUFDOUUsVUFBSSxPQUFPLE9BQU8sUUFBUSxVQUFVO0FBQ2xDLGFBQUssVUFBVTtBQUFBLFVBQ2IsV0FBVyxPQUFPLFNBQVMsSUFBSSxTQUFTLElBQUksSUFBSSxZQUFZO0FBQUEsVUFDNUQsV0FBVyxJQUFJLGFBQWE7QUFBQSxVQUM1QixnQkFBZ0IsT0FBTyxTQUFTLElBQUksY0FBYyxJQUFJLElBQUksaUJBQWlCO0FBQUEsVUFDM0UsbUJBQW1CLFFBQVEsSUFBSSxpQkFBaUI7QUFBQSxRQUNsRDtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxvQkFBMEI7QUFDaEMsVUFBSSxLQUFLLFFBQVEsV0FBVztBQUMxQixhQUFLLGNBQWMsY0FBYyw0QkFBNEIsS0FBSyxRQUFRLFNBQVMsS0FBSyxLQUFLLFFBQVEsU0FBUyxnQ0FBNkIsS0FBSyxRQUFRLGNBQWM7QUFBQSxNQUN4SyxPQUFPO0FBQ0wsYUFBSyxjQUFjLGNBQWM7QUFBQSxNQUNuQztBQUFBLElBQ0Y7QUFBQSxJQUVRLGFBQW1CO0FBQ3pCLGFBQU8saUJBQWlCLFVBQVUsTUFBTTtBQUN0QyxhQUFLLElBQUksT0FBTztBQUNoQixhQUFLLGNBQWM7QUFBQSxNQUNyQixDQUFDO0FBR0QsYUFBTyxnQkFBZ0IsRUFBRSxpQkFBaUIsU0FBUyxNQUFNO0FBQ3ZELGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxNQUFNLFFBQVEsT0FBTztBQUMxQixhQUFLLFVBQVUsSUFBSTtBQUFBLE1BQ3JCLENBQUM7QUFDRCxhQUFPLG9CQUFvQixFQUFFLGlCQUFpQixTQUFTLE1BQU07QUFDM0QsYUFBSyxNQUFNLGtCQUFrQjtBQUM3QixhQUFLLE1BQU0sUUFBUSxNQUFNO0FBQ3pCLGFBQUssYUFBYSxJQUFJO0FBQUEsTUFDeEIsQ0FBQztBQUdELGFBQU8sY0FBYyxFQUFFLGlCQUFpQixTQUFTLE1BQU07QUFDckQsYUFBSyxNQUFNLFFBQVEsTUFBTTtBQUN6QixhQUFLLGFBQWEsSUFBSTtBQUFBLE1BQ3hCLENBQUM7QUFDRCxhQUFPLGNBQWMsRUFBRSxpQkFBaUIsU0FBUyxNQUFNO0FBQ3JELGFBQUssTUFBTSxRQUFRLE1BQU07QUFDekIsYUFBSyxhQUFhO0FBQUEsTUFDcEIsQ0FBQztBQUNELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxNQUFNLFdBQVc7QUFDdEIsYUFBSyxnQkFBZ0I7QUFBQSxNQUN2QixDQUFDO0FBR0QsWUFBTSxTQUFTLE9BQU8sWUFBWTtBQUNsQyxhQUFPLGlCQUFpQixlQUFlLENBQUMsT0FBTztBQUM3QyxZQUFJLEtBQUssTUFBTSxXQUFXLFVBQVc7QUFDckMsY0FBTSxPQUFPLEtBQUssSUFBSSxTQUFTLEdBQUcsU0FBUyxHQUFHLE9BQU87QUFDckQsWUFBSSxNQUFNO0FBQ1IsZUFBSyxNQUFNLFFBQVEsTUFBTTtBQUN6QixlQUFLLElBQUksZ0JBQWdCLEtBQUssRUFBRTtBQUNoQyxlQUFLLFdBQVcsY0FBYyxHQUFHLEtBQUssSUFBSSxTQUFNLEtBQUssTUFBTTtBQUMzRCxlQUFLLFdBQVcsWUFBWSwrQkFBK0IsS0FBSyxTQUFTLFFBQVEsS0FBSyxXQUFXO0FBQ2pHLGVBQUssZ0JBQWdCLFVBQVUsT0FBTyxRQUFRO0FBQUEsUUFDaEQsT0FBTztBQUNMLGVBQUssSUFBSSxnQkFBZ0IsSUFBSTtBQUM3QixlQUFLLGdCQUFnQixVQUFVLElBQUksUUFBUTtBQUFBLFFBQzdDO0FBQUEsTUFDRixDQUFDO0FBQ0QsYUFBTyxnQkFBZ0IsRUFBRSxpQkFBaUIsU0FBUyxNQUFNO0FBQ3ZELGFBQUssSUFBSSxnQkFBZ0IsSUFBSTtBQUM3QixhQUFLLGdCQUFnQixVQUFVLElBQUksUUFBUTtBQUFBLE1BQzdDLENBQUM7QUFHRCxZQUFNLGlCQUFpQixNQUFNO0FBQzNCLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxNQUFNLFFBQVEsUUFBUSxJQUFJO0FBQy9CLGFBQUssTUFBTSxPQUFPLGdCQUFnQixPQUFPLEtBQUssYUFBYSxLQUFLO0FBQ2hFLGFBQUssTUFBTSxPQUFPLFlBQVksT0FBTyxLQUFLLE9BQU8sS0FBSztBQUN0RCxhQUFLLE1BQU0sT0FBTyxhQUFhLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFDeEQsYUFBSyxRQUFRO0FBQUEsTUFDZjtBQUNBLFdBQUssYUFBYSxpQkFBaUIsU0FBUyxjQUFjO0FBQzFELFdBQUssT0FBTyxpQkFBaUIsU0FBUyxjQUFjO0FBQ3BELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxjQUFjO0FBR3JELFdBQUssV0FBVyxpQkFBaUIsU0FBUyxNQUFNO0FBQzlDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxtQkFBbUI7QUFBQSxNQUMxQixDQUFDO0FBR0QsV0FBSyxrQkFBa0IsaUJBQWlCLFNBQVMsTUFBTTtBQUNyRCxhQUFLLE1BQU0sUUFBUSxNQUFNO0FBQ3pCLGFBQUsseUJBQXlCO0FBQUEsTUFDaEMsQ0FBQztBQUNELFdBQUssb0JBQW9CLGlCQUFpQixTQUFTLE1BQU07QUFDdkQsYUFBSyxNQUFNLFFBQVEsTUFBTTtBQUN6QixhQUFLLHNCQUFzQjtBQUFBLE1BQzdCLENBQUM7QUFHRCxhQUFPLG9CQUFvQixFQUFFLGlCQUFpQixTQUFTLE1BQU07QUFDM0QsYUFBSyxNQUFNLFFBQVEsTUFBTTtBQUN6QixhQUFLLGNBQWMsVUFBVSxJQUFJLFFBQVE7QUFDekMsYUFBSyxvQkFBb0I7QUFBQSxNQUMzQixDQUFDO0FBQ0QsZUFBUyxpQkFBOEIsYUFBYSxFQUFFLFFBQVEsQ0FBQyxPQUFPO0FBQ3BFLFdBQUcsaUJBQWlCLFNBQVMsQ0FBQyxNQUFNO0FBQ2xDLFlBQUUsZ0JBQWdCO0FBQ2xCLGVBQUssTUFBTSxRQUFRLE1BQU07QUFDekIsZUFBSyxhQUFhLEdBQUcsUUFBUSxRQUFRLElBQUk7QUFBQSxRQUMzQyxDQUFDO0FBQUEsTUFDSCxDQUFDO0FBR0QsYUFBTyxvQkFBb0IsRUFBRSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNELGFBQUssTUFBTSxRQUFRLE1BQU07QUFDekIsYUFBSyxhQUFhLElBQUk7QUFBQSxNQUN4QixDQUFDO0FBQ0QsYUFBTyxhQUFhLEVBQUUsaUJBQWlCLFNBQVMsTUFBTTtBQUNwRCxhQUFLLE1BQU0sUUFBUSxPQUFPO0FBQzFCLGFBQUssWUFBWTtBQUFBLE1BQ25CLENBQUM7QUFHRCxhQUFPLGlCQUFpQixXQUFXLENBQUMsT0FBTztBQUN6QyxZQUFJLEdBQUcsUUFBUSxVQUFVO0FBQ3ZCLGNBQUksQ0FBQyxLQUFLLGNBQWMsVUFBVSxTQUFTLFFBQVEsR0FBRztBQUNwRCxpQkFBSyxjQUFjLFVBQVUsSUFBSSxRQUFRO0FBQ3pDLGlCQUFLLG9CQUFvQjtBQUFBLFVBQzNCO0FBQUEsUUFDRixXQUFXLEdBQUcsUUFBUSxXQUFXLEtBQUssTUFBTSxXQUFXLFNBQVM7QUFDOUQsZUFBSyxNQUFNLGtCQUFrQjtBQUM3QixlQUFLLE1BQU0sUUFBUSxPQUFPO0FBQzFCLGVBQUssVUFBVSxJQUFJO0FBQUEsUUFDckI7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxVQUFVLG1CQUFrQztBQUNsRCxXQUFLLFFBQVEsbUJBQW1CO0FBQ2hDLFdBQUssTUFBTSxTQUFTO0FBQ3BCLFdBQUssUUFBUSxVQUFVLElBQUksUUFBUTtBQUNuQyxXQUFLLFdBQVcsVUFBVSxJQUFJLFFBQVE7QUFDdEMsV0FBSyxVQUFVLE1BQU0sVUFBVTtBQUMvQixXQUFLLHFCQUFxQjtBQUMxQixXQUFLLFFBQVE7QUFFYixVQUFJLHFCQUFxQixDQUFDLEtBQUssUUFBUSxtQkFBbUI7QUFDeEQsYUFBSyxhQUFhO0FBQUEsTUFDcEI7QUFBQSxJQUNGO0FBQUEsSUFFUSxjQUFvQjtBQUMxQixXQUFLLGVBQWUsQ0FBQztBQUNyQixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFDeEMsV0FBSyxVQUFVLEtBQUs7QUFBQSxJQUN0QjtBQUFBLElBRVEsdUJBQTZCO0FBQ25DLFdBQUssYUFBYSxRQUFRLE9BQU8sS0FBSyxNQUFNLE9BQU8sYUFBYTtBQUNoRSxXQUFLLE9BQU8sUUFBUSxPQUFPLEtBQUssTUFBTSxPQUFPLFNBQVM7QUFDdEQsV0FBSyxRQUFRLFFBQVEsT0FBTyxLQUFLLE1BQU0sT0FBTyxVQUFVO0FBQUEsSUFDMUQ7QUFBQSxJQUVRLHFCQUEyQztBQUNqRCxVQUFJLEtBQUssTUFBTSxXQUFXLFVBQVcsUUFBTztBQUU1QyxZQUFNLFNBQVMsdUJBQXVCLEtBQUssS0FBSztBQUdoRCxVQUFJLE9BQU8sZ0JBQWdCLENBQUMsT0FBTyxjQUFjO0FBQy9DLGFBQUssTUFBTSxRQUFRLE9BQU87QUFBQSxNQUM1QixXQUFXLE9BQU8sc0JBQXNCLENBQUMsT0FBTyxtQkFBbUI7QUFDakUsYUFBSyxNQUFNLFFBQVEsT0FBTztBQUFBLE1BQzVCLFdBQVcsT0FBTyxzQkFBc0IsT0FBTyxtQkFBbUI7QUFDaEUsYUFBSyxNQUFNLFFBQVEsUUFBUTtBQUFBLE1BQzdCLE9BQU87QUFDTCxhQUFLLE1BQU0sUUFBUSxTQUFTO0FBQUEsTUFDOUI7QUFFQSxXQUFLLElBQUk7QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxNQUNUO0FBR0EsV0FBSyxjQUFjLFlBQVksV0FBVyxPQUFPLFVBQVUsY0FBYyxPQUFPLE9BQU87QUFDdkYsVUFBSyxPQUFPLGdCQUFnQixDQUFDLE9BQU8sZ0JBQWtCLE9BQU8sc0JBQXNCLENBQUMsT0FBTyxtQkFBb0I7QUFDN0csYUFBSyxjQUFjLFVBQVUsSUFBSSxRQUFRO0FBQUEsTUFDM0MsT0FBTztBQUNMLGFBQUssY0FBYyxVQUFVLE9BQU8sUUFBUTtBQUFBLE1BQzlDO0FBRUEsV0FBSyxRQUFRO0FBR2IsV0FBSyx5QkFBeUIsTUFBTTtBQUVwQyxVQUFJLE9BQU8sU0FBUyxLQUFLLE1BQU0sV0FBVztBQUN4QyxhQUFLLGdCQUFnQjtBQUFBLE1BQ3ZCLE9BQU87QUFDTCxhQUFLLGtCQUFrQjtBQUFBLE1BQ3pCO0FBRUEsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVRLHlCQUF5QixRQUE2QjtBQUM1RCxZQUFNLGdCQUFnQixDQUFDLFFBQWdCO0FBQ3JDLFlBQUksQ0FBQyxLQUFLLE1BQU0sYUFBYSxTQUFTLEdBQUcsS0FBSyxlQUFlLEdBQUcsR0FBRztBQUNqRSxlQUFLLE1BQU0sYUFBYSxLQUFLLEdBQUc7QUFDaEMsZUFBSyxhQUFhLEtBQUssZUFBZSxHQUFHLENBQUM7QUFBQSxRQUM1QztBQUFBLE1BQ0Y7QUFFQSxVQUFJLE9BQU8sVUFBVSxLQUFLLE9BQU8sY0FBYyxHQUFHO0FBQ2hELHNCQUFjLGFBQWE7QUFBQSxNQUM3QjtBQUNBLFVBQUksT0FBTyxjQUFjO0FBQ3ZCLHNCQUFjLE9BQU8sZUFBZSx3QkFBd0IscUJBQXFCO0FBQUEsTUFDbkY7QUFDQSxVQUFJLE9BQU8sb0JBQW9CO0FBQzdCLHNCQUFjLE9BQU8sb0JBQW9CLDZCQUE2Qix5QkFBeUI7QUFBQSxNQUNqRztBQUNBLFVBQUksT0FBTyxpQkFBaUIsS0FBSztBQUMvQixzQkFBYyx5QkFBeUI7QUFBQSxNQUN6QztBQUFBLElBQ0Y7QUFBQSxJQUVRLGVBQXFCO0FBQzNCLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssbUJBQW1CLGVBQWUsQ0FBQyxHQUFHLElBQUk7QUFBQSxJQUNqRDtBQUFBLElBRVEsb0JBQTBCO0FBQ2hDLFVBQUksS0FBSyxpQkFBaUIsS0FBSyxLQUFLLGNBQWU7QUFDbkQsWUFBTSxPQUFPLEtBQUssYUFBYSxNQUFNO0FBQ3JDLFVBQUksQ0FBQyxLQUFNO0FBQ1gsV0FBSyxnQkFBZ0I7QUFDckIsV0FBSyxtQkFBbUIsTUFBTSxLQUFLO0FBQUEsSUFDckM7QUFBQSxJQUVRLHNCQUE0QjtBQUNsQyxZQUFNLGVBQ0osQ0FBQyxLQUFLLGFBQWEsVUFBVSxTQUFTLFFBQVEsS0FDOUMsQ0FBQyxLQUFLLGNBQWMsVUFBVSxTQUFTLFFBQVEsS0FDL0MsQ0FBQyxLQUFLLFdBQVcsVUFBVSxTQUFTLFFBQVE7QUFDOUMsVUFBSSxLQUFLLE1BQU0sV0FBVyxhQUFhLEtBQUssTUFBTSxXQUFXLFlBQVk7QUFDdkUsYUFBSyxVQUFVLE1BQU0sVUFBVSxlQUFlLFNBQVM7QUFBQSxNQUN6RDtBQUFBLElBQ0Y7QUFBQSxJQUVRLG1CQUFtQixNQUF3QixZQUEyQjtBQUM1RSxXQUFLLGFBQWEsY0FBYyxLQUFLO0FBQ3JDLFdBQUssYUFBYSxZQUFZLEtBQUssVUFBVSxvQkFBb0I7QUFDakUsV0FBSyxlQUFlLGNBQWMsS0FBSztBQUN2QyxXQUFLLGNBQWMsWUFBWSxLQUFLLFdBQVcsSUFBSSxDQUFDLE1BQU0sTUFBTSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUU7QUFDaEYsV0FBSyxpQkFBaUIsWUFBWSxLQUFLO0FBQ3ZDLFdBQUssa0JBQWtCLGNBQWMsS0FBSztBQUUxQyxVQUFJLEtBQUssZ0JBQWdCO0FBQ3ZCLGFBQUssb0JBQW9CLE1BQU0sVUFBVTtBQUN6QyxhQUFLLG9CQUFvQixjQUFjLEtBQUs7QUFBQSxNQUM5QyxPQUFPO0FBQ0wsYUFBSyxvQkFBb0IsTUFBTSxVQUFVO0FBQUEsTUFDM0M7QUFFQSxXQUFLLGNBQWMsWUFBWTtBQUMvQixVQUFJLFlBQVk7QUFDZCx1QkFBZSxRQUFRLENBQUMsR0FBRyxNQUFNO0FBQy9CLGdCQUFNLE1BQU0sU0FBUyxjQUFjLE1BQU07QUFDekMsY0FBSSxZQUFZLE1BQU0sS0FBSyxnQkFBZ0Isb0JBQW9CO0FBQy9ELGVBQUssY0FBYyxZQUFZLEdBQUc7QUFBQSxRQUNwQyxDQUFDO0FBQUEsTUFDSDtBQUVBLFdBQUssYUFBYSxVQUFVLE9BQU8sUUFBUTtBQUMzQyxXQUFLLG9CQUFvQjtBQUFBLElBQzNCO0FBQUEsSUFFUSwyQkFBaUM7QUFDdkMsVUFBSSxLQUFLLGlCQUFpQixHQUFHO0FBQzNCLGFBQUssaUJBQWlCO0FBQ3RCLFlBQUksS0FBSyxnQkFBZ0IsZUFBZSxRQUFRO0FBQzlDLGVBQUssbUJBQW1CLGVBQWUsS0FBSyxhQUFhLEdBQUcsSUFBSTtBQUFBLFFBQ2xFLE9BQU87QUFDTCxlQUFLLGdCQUFnQjtBQUNyQixlQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFDeEMsZUFBSyxvQkFBb0I7QUFDekIsZUFBSyxRQUFRLG9CQUFvQjtBQUNqQyxlQUFLLFVBQVUscUJBQXFCLEtBQUssT0FBTztBQUNoRCxlQUFLLGtCQUFrQjtBQUFBLFFBQ3pCO0FBQ0E7QUFBQSxNQUNGO0FBRUEsV0FBSyxnQkFBZ0I7QUFDckIsV0FBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ3hDLFdBQUssb0JBQW9CO0FBQ3pCLFdBQUssa0JBQWtCO0FBQUEsSUFDekI7QUFBQSxJQUVRLHdCQUE4QjtBQUNwQyxXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFDeEMsV0FBSyxvQkFBb0I7QUFDekIsV0FBSyxRQUFRLG9CQUFvQjtBQUNqQyxXQUFLLFVBQVUscUJBQXFCLEtBQUssT0FBTztBQUNoRCxXQUFLLGtCQUFrQjtBQUFBLElBQ3pCO0FBQUEsSUFFUSxhQUFhLGFBQWtDO0FBQ3JELFdBQUssZUFBZSxXQUFXO0FBQy9CLFdBQUssY0FBYyxVQUFVLE9BQU8sUUFBUTtBQUM1QyxXQUFLLG9CQUFvQjtBQUN6QixVQUFJLGFBQWE7QUFDZixjQUFNLFNBQVMsS0FBSyxlQUFlLGNBQTJCLHNCQUFzQixXQUFXLElBQUk7QUFDbkcsZ0JBQVEsZUFBZSxFQUFFLFVBQVUsVUFBVSxPQUFPLFNBQVMsQ0FBQztBQUFBLE1BQ2hFO0FBQUEsSUFDRjtBQUFBLElBRVEsZUFBZSxhQUFrQztBQUN2RCxXQUFLLGVBQWUsWUFBWSxlQUFlO0FBQUEsUUFDN0MsQ0FBQyxTQUFTO0FBQUEsa0NBQ2tCLEtBQUssT0FBTyxjQUFjLGdCQUFnQixFQUFFLHVCQUF1QixLQUFLLEVBQUU7QUFBQSxxQ0FDdkUsS0FBSyxJQUFJLDhFQUEyRSxLQUFLLFFBQVE7QUFBQSxvQ0FDbEcsS0FBSyxVQUFVO0FBQUEsNkVBQzBCLEtBQUssYUFBYTtBQUFBO0FBQUEsTUFFM0YsRUFBRSxLQUFLLEVBQUU7QUFBQSxJQUNYO0FBQUEsSUFFUSxrQkFBd0I7QUFDOUIsV0FBSyxNQUFNLFFBQVEsU0FBUztBQUM1QixXQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFDeEMsWUFBTSxTQUFTLGlCQUFpQixLQUFLLEtBQUs7QUFFMUMsV0FBSyxnQkFBZ0IsY0FDbkIsT0FBTyxpQkFBaUIsT0FBTyxPQUFPLGlCQUFpQixNQUNuRCxxQ0FDQSxPQUFPLGlCQUFpQixNQUN0QixpQ0FDQTtBQUNSLFdBQUssaUJBQWlCLGNBQWMseUJBQXlCLE9BQU8sS0FBSyw2QkFBMEIsS0FBSyxNQUFNLFlBQVksZUFBZSxDQUFDO0FBQzFJLFdBQUssZUFBZSxjQUFjLE9BQU87QUFFekMsV0FBSyxZQUFZLFlBQVksT0FBTyxRQUNqQyxJQUFJLENBQUMsTUFBTTtBQUNWLGNBQU0sTUFBTSxFQUFFLFVBQVUsT0FBTyxFQUFFLFVBQVUsTUFBTSxLQUFLLEVBQUUsVUFBVSxNQUFNLFFBQVE7QUFDaEYsZUFBTztBQUFBO0FBQUE7QUFBQSwyREFHNEMsRUFBRSxJQUFJO0FBQUEsa0ZBQ2lCLEVBQUUsTUFBTTtBQUFBLGtFQUN4QixFQUFFLE1BQU07QUFBQTtBQUFBLHFDQUVyQyxHQUFHLEtBQUssRUFBRSxLQUFLO0FBQUE7QUFBQSxNQUU5QyxDQUFDLEVBQ0EsS0FBSyxFQUFFO0FBRVYsV0FBSyxlQUFlLFlBQVksT0FBTyxRQUFRLElBQUksQ0FBQyxNQUFNLE9BQU8sQ0FBQyxPQUFPLEVBQUUsS0FBSyxFQUFFO0FBQ2xGLFdBQUssV0FBVyxVQUFVLE9BQU8sUUFBUTtBQUN6QyxXQUFLLG9CQUFvQjtBQUd6QixXQUFLLFFBQVEsa0JBQWtCO0FBQy9CLFVBQUksT0FBTyxRQUFRLEtBQUssUUFBUSxXQUFXO0FBQ3pDLGFBQUssUUFBUSxZQUFZLE9BQU87QUFDaEMsYUFBSyxRQUFRLFlBQVksT0FBTztBQUFBLE1BQ2xDO0FBQ0EsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxVQUFVLHFCQUFxQixLQUFLLE9BQU87QUFBQSxJQUNsRDtBQUFBLElBRVEsVUFBZ0I7QUFDdEIsWUFBTSxJQUFJLEtBQUs7QUFDZixZQUFNLGFBQWEsWUFBWSxFQUFFLFFBQVEsQ0FBQyxLQUFLLFNBQVMsRUFBRSxLQUFLO0FBQy9ELFdBQUssT0FBTyxjQUFjLFNBQVMsRUFBRSxLQUFLLE9BQU8sRUFBRSxTQUFTLFNBQU0sVUFBVTtBQUU1RSxXQUFLLFlBQVksY0FBYyxHQUFHLEVBQUUsTUFBTTtBQUMxQyxXQUFLLFVBQVUsY0FBYyxHQUFHLEVBQUUsSUFBSTtBQUN0QyxXQUFLLGVBQWUsY0FBYyxHQUFHLEVBQUUsVUFBVSxRQUFRLENBQUMsQ0FBQztBQUMzRCxXQUFLLFNBQVMsY0FBYyxHQUFHLEVBQUUsVUFBVTtBQUczQyxZQUFNLFVBQVUsS0FBSyxNQUFPLEVBQUUsU0FBUyxLQUFLLElBQUksR0FBRyxFQUFFLElBQUksSUFBSyxHQUFHO0FBQ2pFLFdBQUssWUFBWSxZQUFZLFlBQVksV0FBVyxLQUFLLFNBQVMsV0FBVyxLQUFLLFNBQVMsUUFBUTtBQUNuRyxXQUFLLFVBQVUsWUFBWTtBQUMzQixXQUFLLGVBQWUsWUFBWSxZQUFZLEVBQUUsYUFBYSxNQUFNLFNBQVMsRUFBRSxhQUFhLE1BQU0sU0FBUyxRQUFRO0FBQ2hILFdBQUssU0FBUyxZQUFZLFlBQVksRUFBRSxjQUFjLEtBQUssU0FBUyxFQUFFLGNBQWMsS0FBSyxTQUFTLFFBQVE7QUFHMUcsV0FBSyxhQUFhLGNBQWMsR0FBRyxPQUFPO0FBQzFDLFlBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksS0FBSyxLQUFLLE1BQU8sVUFBVSxNQUFPLEdBQUcsQ0FBQyxDQUFDO0FBQzFFLFdBQUssY0FBYyxNQUFNLFFBQVEsR0FBRyxLQUFLO0FBQ3pDLFdBQUssY0FBYyxNQUFNLGFBQ3ZCLFdBQVcsS0FBSyxnQkFBZ0IsV0FBVyxLQUFLLGdCQUFnQjtBQUdsRSxZQUFNLFVBQVUsS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEtBQUssTUFBTSxXQUFXLElBQUksQ0FBQztBQUNsRSxXQUFLLFlBQVksTUFBTSxZQUFZLFVBQVUsUUFBUSxRQUFRLENBQUMsQ0FBQztBQUMvRCxXQUFLLGVBQWUsY0FDbEIsV0FBVyxLQUFLLHlCQUF5QixXQUFXLEtBQUsseUJBQXlCO0FBQ3BGLFdBQUssZUFBZSxNQUFNLFFBQ3hCLFdBQVcsS0FBSyxxQkFBcUIsV0FBVyxLQUFLLFlBQVk7QUFHbkUsV0FBSyxVQUFVLGNBQWMsT0FBTyxFQUFFLFVBQVUsSUFBSTtBQUNwRCxXQUFLLFdBQVcsY0FBYyxPQUFPLEVBQUUsVUFBVSxLQUFLO0FBQ3RELFdBQUssZUFBZSxjQUFjLE9BQU8sRUFBRSxVQUFVLFNBQVM7QUFHOUQsWUFBTSxNQUFNLHNCQUFzQixDQUFDO0FBQ25DLFVBQUksSUFBSSxhQUFhO0FBQ25CLGFBQUssbUJBQW1CLFVBQVUsSUFBSSxRQUFRO0FBQzlDLGFBQUssbUJBQW1CLFlBQVksOERBQThELElBQUksZUFBZSw0QkFBNEIsRUFBRSxNQUFNO0FBQUEsTUFDM0osT0FBTztBQUNMLGFBQUssbUJBQW1CLFVBQVUsT0FBTyxRQUFRO0FBQ2pELGFBQUssbUJBQW1CLFlBQVksZ0RBQWdELElBQUksS0FBSyxNQUFNLElBQUksZUFBZTtBQUFBLE1BQ3hIO0FBR0EsWUFBTSxLQUFLLGtCQUFrQixDQUFDO0FBQzlCLFdBQUssY0FBYyxjQUFjLEdBQUcsRUFBRSxPQUFPLGFBQWE7QUFDMUQsV0FBSyxRQUFRLGNBQWMsR0FBRyxFQUFFLE9BQU8sU0FBUztBQUNoRCxXQUFLLFNBQVMsY0FBYyxHQUFHLEVBQUUsT0FBTyxVQUFVO0FBRWxELFdBQUssZUFBZSxZQUFZLDZCQUE2QixHQUFHLFdBQVcsa0JBQ3pFLEdBQUcsZ0JBQWdCLFdBQVcsbUJBQW1CLEdBQUcsZ0JBQWdCLGFBQWEsa0JBQWtCLGdCQUNyRztBQUNBLFdBQUssU0FBUyxZQUFZLHdCQUF3QixHQUFHLFdBQVc7QUFDaEUsV0FBSyxVQUFVLFlBQ2IsRUFBRSxPQUFPLGFBQWEsSUFDbEIscUNBQWtDLEdBQUcsY0FBYyw2QkFDbkQ7QUFFTixZQUFNLE9BQU8sR0FBRyxnQkFBZ0IsSUFBSSxNQUFNO0FBQzFDLFdBQUssV0FBVyxZQUFZLHdCQUF3QixHQUFHLFNBQVMsc0NBQW1DLElBQUksR0FBRyxHQUFHLFlBQVk7QUFDekgsV0FBSyxXQUFXLFlBQ2QsRUFBRSxVQUFVLEVBQUUsWUFBWSxrQ0FBa0MsZUFBZSxFQUFFLEtBQUs7QUFFcEYsV0FBSyxjQUFjO0FBQUEsSUFDckI7QUFBQSxJQUVRLGdCQUFzQjtBQUM1QixZQUFNLFNBQVMsS0FBSztBQUNwQixZQUFNLE9BQU8sT0FBTyxzQkFBc0I7QUFDMUMsVUFBSSxLQUFLLFFBQVEsTUFBTSxLQUFLLFNBQVMsR0FBSTtBQUV6QyxZQUFNLE1BQU0sS0FBSyxJQUFJLE9BQU8sb0JBQW9CLEdBQUcsQ0FBQztBQUNwRCxhQUFPLFFBQVEsS0FBSyxNQUFNLEtBQUssUUFBUSxHQUFHO0FBQzFDLGFBQU8sU0FBUyxLQUFLLE1BQU0sS0FBSyxTQUFTLEdBQUc7QUFDNUMsWUFBTSxNQUFNLE9BQU8sV0FBVyxJQUFJO0FBQ2xDLFVBQUksQ0FBQyxJQUFLO0FBRVYsVUFBSSxhQUFhLEtBQUssR0FBRyxHQUFHLEtBQUssR0FBRyxDQUFDO0FBQ3JDLFVBQUksVUFBVSxHQUFHLEdBQUcsS0FBSyxPQUFPLEtBQUssTUFBTTtBQUUzQyxZQUFNLE9BQU8sS0FBSyxNQUFNO0FBQ3hCLFVBQUksS0FBSyxXQUFXLEdBQUc7QUFDckIsWUFBSSxZQUFZO0FBQ2hCLFlBQUksT0FBTztBQUNYLFlBQUksWUFBWTtBQUNoQixZQUFJLGVBQWU7QUFDbkIsWUFBSSxTQUFTLHdDQUF3QyxLQUFLLFFBQVEsS0FBSyxLQUFLLFNBQVMsR0FBRztBQUN4RjtBQUFBLE1BQ0Y7QUFFQSxZQUFNLE9BQU87QUFDYixZQUFNLE9BQU87QUFDYixZQUFNLElBQUksS0FBSyxRQUFRLE9BQU87QUFDOUIsWUFBTSxJQUFJLEtBQUssU0FBUyxPQUFPO0FBRS9CLFlBQU0sYUFBYSxDQUFDLE1BQWdCLFFBQWdCLFVBQWtCO0FBQ3BFLFlBQUksVUFBVTtBQUNkLGFBQUssUUFBUSxDQUFDLEdBQUcsUUFBUTtBQUN2QixnQkFBTSxJQUFJLFFBQVEsS0FBSyxXQUFXLElBQUksSUFBSSxNQUFPLE9BQU8sS0FBSyxTQUFTLEtBQU07QUFDNUUsZ0JBQU0sSUFBSSxPQUFPLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSSxNQUFNLElBQUk7QUFDL0MsY0FBSSxRQUFRLEVBQUcsS0FBSSxPQUFPLEdBQUcsQ0FBQztBQUFBLGNBQ3pCLEtBQUksT0FBTyxHQUFHLENBQUM7QUFBQSxRQUN0QixDQUFDO0FBQ0QsWUFBSSxjQUFjO0FBQ2xCLFlBQUksWUFBWTtBQUNoQixZQUFJLE9BQU87QUFBQSxNQUNiO0FBRUE7QUFBQSxRQUNFLEtBQUssSUFBSSxDQUFDLE1BQU0sRUFBRSxPQUFPLEtBQUs7QUFBQSxRQUM5QjtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQ0E7QUFBQSxRQUNFLEtBQUssSUFBSSxDQUFDLE1BQU0sRUFBRSxhQUFhO0FBQUEsUUFDL0I7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUF3QjtBQUM5QixXQUFLLFFBQVEsY0FBYyxLQUFLLE1BQU0sUUFBUSxJQUFJLGVBQWU7QUFBQSxJQUNuRTtBQUFBLElBRVEsWUFBa0I7QUFDeEIsV0FBSyxnQkFBZ0IsWUFBWSxJQUFJO0FBQ3JDLFlBQU0sT0FBTyxDQUFDLFFBQWdCO0FBQzVCLGNBQU0sS0FBSyxLQUFLLElBQUksTUFBTSxLQUFLLElBQUksT0FBUSxNQUFNLEtBQUssaUJBQWlCLEdBQUksQ0FBQztBQUM1RSxhQUFLLGdCQUFnQjtBQUNyQixZQUFJLENBQUMsS0FBSyxNQUFNLFFBQVE7QUFDdEIsZUFBSyxJQUFJLE9BQU8sSUFBSSxLQUFLLEtBQUs7QUFBQSxRQUNoQztBQUNBLGFBQUssSUFBSSxPQUFPLEtBQUssS0FBSztBQUMxQixhQUFLLFFBQVEsc0JBQXNCLElBQUk7QUFBQSxNQUN6QztBQUNBLFdBQUssUUFBUSxzQkFBc0IsSUFBSTtBQUFBLElBQ3pDO0FBQUEsSUFFUSx1QkFBNkI7QUFDbkMsWUFBTSxTQUFxQjtBQUFBLFFBQ3pCLElBQUksUUFBUTtBQUNWLGlCQUFPLFlBQVk7QUFBQSxRQUNyQjtBQUFBLFFBQ0EsS0FBSyxDQUFDLFlBQW9CO0FBQ3hCLGdCQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGdCQUFNLEtBQUssVUFBVTtBQUNyQixtQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsaUJBQUssSUFBSSxPQUFPLElBQUksS0FBSyxLQUFLO0FBQUEsVUFDaEM7QUFDQSxlQUFLLElBQUksT0FBTyxLQUFLLEtBQUs7QUFBQSxRQUM1QjtBQUFBLFFBQ0EsY0FBYyxNQUFNLEtBQUssbUJBQW1CO0FBQUEsUUFDNUMsV0FBVyxDQUFDLFlBQXFDO0FBQy9DLGVBQUssTUFBTSxTQUFTLEVBQUUsR0FBRyxLQUFLLE1BQU0sUUFBUSxHQUFHLFFBQVE7QUFDdkQsZUFBSyxxQkFBcUI7QUFDMUIsZUFBSyxRQUFRO0FBQUEsUUFDZjtBQUFBLFFBQ0EsT0FBTyxNQUFNLEtBQUssVUFBVSxLQUFLO0FBQUEsUUFDakMsU0FBUyxNQUFNLEtBQUssWUFBWTtBQUFBLFFBQ2hDLE9BQU8sTUFBTTtBQUNYLGVBQUssTUFBTSxTQUFTO0FBQUEsUUFDdEI7QUFBQSxRQUNBLFFBQVEsTUFBTTtBQUNaLGVBQUssTUFBTSxTQUFTO0FBQUEsUUFDdEI7QUFBQSxNQUNGO0FBQ0EsWUFBTSxjQUFjO0FBQ3BCLGFBQU8sT0FBTztBQUFBLElBQ2hCO0FBQUEsRUFDRjtBQUVBLFdBQVMsT0FBTyxJQUF5QjtBQUN2QyxVQUFNLEtBQUssU0FBUyxlQUFlLEVBQUU7QUFDckMsUUFBSSxDQUFDLElBQUk7QUFDUCxZQUFNLElBQUksTUFBTSxpQ0FBaUMsRUFBRSxFQUFFO0FBQUEsSUFDdkQ7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVBLE1BQUksa0JBQWtCOyIsCiAgIm5hbWVzIjogW10KfQo=
