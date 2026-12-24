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
        const loaded2 = [];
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
                  loaded2.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded2.push(key);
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
        return { loaded: loaded2, failed };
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
  var audioManager = createAudio({
    bgmVolume: 0.28,
    sfxVolume: 0.65,
    muteStorageKey: "runnymede_charter_muted",
    defaultSfxMinGapMs: 40
  });
  var loaded = false;
  var bgmStarted = false;
  var TRACKS = {
    bgm: "assets/audio/runnymede_ambient.mp3",
    rustle: "assets/audio/parchment_rustle.wav",
    inspect: "assets/audio/lens_inspect.wav",
    stamp: "assets/audio/wax_stamp.wav",
    success: "assets/audio/chime_success.wav",
    error: "assets/audio/chime_error.wav",
    popup: "assets/audio/popup_chime.wav",
    quill: "assets/audio/quill_scratch.wav"
  };
  async function initAudioOnGesture() {
    audioManager.unlock();
    if (!loaded) {
      loaded = true;
      try {
        await audioManager.load(TRACKS);
      } catch {
      }
    }
    if (!bgmStarted) {
      bgmStarted = true;
      audioManager.playBgm("bgm", { loop: true, volume: 0.26, fadeMs: 600 });
    }
  }
  function playSfx(key) {
    if (!loaded) return;
    audioManager.playSfx(key, { jitter: 0.04 });
  }
  function toggleMute() {
    audioManager.toggleMute();
    return audioManager.isMuted();
  }
  function isMuted() {
    return audioManager.isMuted();
  }

  // src/data/charterData.ts
  var CHARTER_CLAUSES = [
    {
      id: "clause-12",
      numberLabel: "Clause 12 & 14",
      shortTitle: "Scutage & Common Counsel",
      summary: "No special war tax (scutage) or feudal aid may be levied unless approved by the Common Counsel of the realm.",
      keywords: ["scutage", "tax", "counsel", "consent"],
      precedentBadge: "Taxation With Representation"
    },
    {
      id: "clause-47",
      numberLabel: "Clause 47 & 48",
      shortTitle: "Royal Forest Law Reform",
      summary: "Lands newly seized as royal hunting forests must be restored, and harsh forest-court abuses abolished by local juries.",
      keywords: ["forest", "hunting", "fines", "woodland"],
      precedentBadge: "Property & Fair Regulation"
    },
    {
      id: "clause-39",
      numberLabel: "Clause 39",
      shortTitle: "Due Process & Law of the Land",
      summary: "No free person may be imprisoned, stripped of property, or outlawed except by lawful judgment of equals or the law of the land.",
      keywords: ["imprisoned", "trial", "judgment", "property"],
      precedentBadge: "Due Process & Jury Trials"
    },
    {
      id: "clause-40",
      numberLabel: "Clause 40",
      shortTitle: "Justice Not Sold or Delayed",
      summary: "To no one will the Crown sell, deny, or delay right or justice in the royal courts.",
      keywords: ["bribe", "sell", "delay", "court"],
      precedentBadge: "Impartial Courts"
    },
    {
      id: "clause-8",
      numberLabel: "Clause 8",
      shortTitle: "Protection of Widows",
      summary: "No widow shall be forced to marry against her will so long as she wishes to live without a husband.",
      keywords: ["widow", "marry", "dowry", "consent"],
      precedentBadge: "Personal Autonomy Rights"
    },
    {
      id: "clause-61",
      numberLabel: "Clause 61",
      shortTitle: "Council of 25 Enforcement",
      summary: "Twenty-five elected barons oversee the Charter and may lawfully compel the Crown to fix any breach within 40 days.",
      keywords: ["council", "enforce", "breach", "accountability"],
      precedentBadge: "Checks & Balances"
    }
  ];
  var CONCEPT_BRIEFS = {
    scutage: {
      id: "scutage",
      title: "New Concept: Scutage & Common Counsel",
      term: 'Scutage ("Shield Money")',
      explanation: "In medieval England, barons owed knights to help defend the kingdom. Scutage was a fee paid instead of sending soldiers. By 1215, the Crown was demanding huge scutage taxes again and again without asking anyone.",
      analogy: "Real-World Link: Imagine a school club treasurer raising membership dues every week without letting members vote. Clauses 12 & 14 introduced the idea of getting consent before collecting extra taxes."
    },
    "forest-law": {
      id: "forest-law",
      title: "New Concept: Royal Forest Law",
      term: "Royal Forest Law",
      explanation: 'Kings set aside vast tracts of woodland and farmland as "Royal Forests" reserved for royal deer hunting. Special forest officials charged crushing fines if villagers gathered firewood or let pigs graze there.',
      analogy: "Real-World Link: Clauses 47 & 48 limited arbitrary land seizures and required local committees to investigate unfair rules\u2014an early step toward fair property rights."
    },
    "due-process": {
      id: "due-process",
      title: "New Concept: Due Process (Clause 39)",
      term: "Law of the Land / Due Process",
      explanation: "Before 1215, royal sheriffs could lock up a person or take their home simply because the King was angry with them. Clause 39 declared that even the ruler must follow fair legal steps and a judgment by equals.",
      analogy: 'Real-World Link: Clause 39 is the direct ancestor of modern "due process" and trial by jury\u2014meaning nobody can be punished without a fair, lawful hearing.'
    },
    "justice-sold": {
      id: "justice-sold",
      title: "New Concept: Equal Access to Courts",
      term: "Selling or Delaying Justice",
      explanation: 'Royal judges sometimes charged steep "gifts" just to hear a case quickly, or stalled trials for years until a family ran out of money. Clause 40 banned buying or stalling court verdicts.',
      analogy: "Real-World Link: Just like referees must follow the same rulebook for every team, Clause 40 established that courts cannot be bought by the wealthiest side."
    },
    "widows-rights": {
      id: "widows-rights",
      title: "New Concept: Widows & Forced Marriage",
      term: "Royal Marriage Wardship",
      explanation: "When a noblewoman was widowed, the Crown could pressure her to marry a royal favorite\u2014or pay a huge fine to stay unmarried\u2014so the Crown could control her family lands.",
      analogy: "Real-World Link: Clause 8 protected a widow\u2019s right to keep her inheritance and choose whether to remarry, recognizing personal legal standing."
    },
    "council-25": {
      id: "council-25",
      title: "New Concept: The Council of 25 (Clause 61)",
      term: "Security Clause & Council of 25",
      explanation: "A promise on parchment means little if nobody can enforce it! Clause 61 created a committee of 25 elected barons to monitor the Charter and lawfully pressure the Crown if any clause was broken.",
      analogy: 'Real-World Link: This was one of history\u2019s boldest early experiments in "checks and balances"\u2014putting the law above the ruler.'
    }
  };
  var GRIEVANCE_CASES = [
    {
      id: "case-1",
      caseNumber: 1,
      title: "The Arbitrary War Tax of Kent",
      petitioner: "Baron Hugh of Kent",
      shire: "Kentish Estates",
      date: "June 15, 1215",
      conceptId: "scutage",
      correctClauseId: "clause-12",
      segments: [
        "To the Keepers of the Charter: Royal tax collectors rode into our shire demanding a ",
        {
          id: "c1-clue1",
          text: "triple scutage payment for a foreign campaign",
          analysis: 'Clue: "Scutage" is a feudal war tax collected instead of military service.',
          keyword: "scutage"
        },
        " even though the army never crossed the sea. Worse still, this levy was ordered ",
        {
          id: "c1-clue2",
          text: "without calling any council of the realm for consent",
          analysis: "Clue: Taxing without asking the realm\u2019s council violates Common Counsel.",
          keyword: "consent"
        },
        ". We ask that the Charter forbid such surprise levies."
      ],
      successExplanation: "Verified! Clauses 12 & 14 forbid extraordinary scutage or feudal aids unless agreed upon by the Common Counsel of the realm.",
      modernConnection: 'Modern Connection: This principle evolved into "no taxation without representation" and modern parliaments voting on public budgets.',
      unlocksToolId: "cross-ref-ledger"
    },
    {
      id: "case-2",
      caseNumber: 2,
      title: "The Seized Woods of Sherwood",
      petitioner: "Forester Alden of Nottingham",
      shire: "Nottinghamshire",
      date: "June 16, 1215",
      conceptId: "forest-law",
      correctClauseId: "clause-47",
      segments: [
        "Three villages near our river had their common pastures suddenly declared ",
        {
          id: "c2-clue1",
          text: "new Royal Forest hunting grounds",
          analysis: "Clue: Expanding Royal Forests stripped villagers of land they used for food and fuel.",
          keyword: "forest"
        },
        ". When two farmers gathered fallen branches in winter, royal wardens imposed ",
        {
          id: "c2-clue2",
          text: "crushing forest-court fines without a local inquiry",
          analysis: "Clue: Abusive forest customs and fines must be investigated and abolished.",
          keyword: "fines"
        },
        ". Restore our woodlands to common law!"
      ],
      successExplanation: "Verified! Clauses 47 & 48 immediately disafforested newly seized royal forests and ordered 12 local knights per county to abolish evil forest customs.",
      modernConnection: "Modern Connection: Governments today must follow public laws and fair hearings before taking private or community land."
    },
    {
      id: "case-3",
      caseNumber: 3,
      title: "Imprisoned Without a Hearing",
      petitioner: "Lady Margaret of Norfolk",
      shire: "Norfolk",
      date: "June 17, 1215",
      conceptId: "due-process",
      correctClauseId: "clause-39",
      segments: [
        "Last month, royal bailiffs arrived at dawn and ",
        {
          id: "c3-clue1",
          text: "locked my brother in the castle dungeon and seized his manor",
          analysis: "Clue: Arresting someone and taking their property by pure royal order.",
          keyword: "imprisoned"
        },
        ". No charges were read, and he received ",
        {
          id: "c3-clue2",
          text: "no lawful judgment by his equals or fair trial",
          analysis: "Clue: Skipping a fair legal judgment directly breaks Due Process.",
          keyword: "trial"
        },
        ". Must a free subject lose liberty on a whim?"
      ],
      successExplanation: "Verified! Clause 39 is the most famous sentence in Magna Carta: no free person may be imprisoned or stripped of property except by lawful judgment or the law of the land.",
      modernConnection: "Modern Connection: Clause 39 inspired habeas corpus, jury trials, and the Due Process Clauses in modern constitutions worldwide.",
      unlocksToolId: "precedent-tracker"
    },
    {
      id: "case-4",
      caseNumber: 4,
      title: "The Delayed Writ of York",
      petitioner: "Merchant Thomas of York",
      shire: "Yorkshire",
      date: "June 18, 1215",
      conceptId: "justice-sold",
      correctClauseId: "clause-40",
      segments: [
        "A wealthy rival seized my wool shipment at the harbor. When I petitioned the royal court, the clerk demanded ",
        {
          id: "c4-clue1",
          text: "a hefty gold bribe just to schedule a hearing",
          analysis: "Clue: Charging bribes to access a courtroom means justice is being sold.",
          keyword: "bribe"
        },
        ". Because I refused to pay, my case has been ",
        {
          id: "c4-clue2",
          text: "deliberately stalled and delayed for two winters",
          analysis: "Clue: Intentionally delaying a court ruling denies equal justice.",
          keyword: "delay"
        },
        ". Give merchants fair, timely courts!"
      ],
      successExplanation: 'Verified! Clause 40 pledges: "To no one will we sell, to no one deny or delay right or justice."',
      modernConnection: "Modern Connection: Modern judicial ethics ban bribery and guarantee the right to a speedy, impartial trial regardless of wealth."
    },
    {
      id: "case-5",
      caseNumber: 5,
      title: "The Widow of Essex\u2019s Inheritance",
      petitioner: "Lady Eleanor of Essex",
      shire: "Essex",
      date: "June 19, 1215",
      conceptId: "widows-rights",
      correctClauseId: "clause-8",
      segments: [
        "Since my husband passed, royal stewards have threatened to strip my estate unless I ",
        {
          id: "c5-clue1",
          text: "marry a royal officer chosen against my will",
          analysis: "Clue: Forcing a widow into marriage to control her land was a widespread feudal abuse.",
          keyword: "marry"
        },
        ". I am a ",
        {
          id: "c5-clue2",
          text: "widow who wishes to manage my own household in peace",
          analysis: "Clue: Clause 8 specifically protects a widow\u2019s right to remain unmarried.",
          keyword: "widow"
        },
        ". Protect our right to choose our own future."
      ],
      successExplanation: "Verified! Clause 8 guarantees that no widow shall be compelled to marry so long as she prefers to live without a husband.",
      modernConnection: "Modern Connection: Recognizing individual consent and inheritance rights laid early groundwork for equal legal personhood.",
      unlocksToolId: "impact-meter"
    },
    {
      id: "case-6",
      caseNumber: 6,
      title: "The Royal Breach Enforcement Audit",
      petitioner: "Assembly of Barons at Runnymede",
      shire: "Runnymede Meadow",
      date: "June 19, 1215",
      conceptId: "council-25",
      correctClauseId: "clause-61",
      segments: [
        "Archivist, one final constitutional question remains! What if the Crown signs this Charter today, yet ",
        {
          id: "c6-clue1",
          text: "breaks these promises as soon as the barons ride home",
          analysis: "Clue: Without an enforcement mechanism, a charter is only ink on vellum.",
          keyword: "breach"
        },
        "? We must verify the clause empowering an elected ",
        {
          id: "c6-clue2",
          text: "Council of 25 barons to hold the Crown accountable",
          analysis: "Clue: Clause 61 establishes the Council of 25 enforcement procedure.",
          keyword: "council"
        },
        " under clear, lawful rules."
      ],
      successExplanation: "Verified! Clause 61 created the Council of 25. Now complete the Enforcement Protocol Audit to confirm the exact lawful steps!",
      modernConnection: "Modern Connection: Clause 61 pioneered constitutional checks and balances\u2014the idea that independent institutions can hold leaders to the law.",
      requiresEnforcementCheck: true
    }
  ];
  var ENFORCEMENT_OPTIONS = [
    {
      id: "enf-1",
      text: "Four barons from the Council formally present the charter violation to the Crown and request redress.",
      isLawful: true,
      feedback: "Correct! Step 1 requires 4 barons to formally notify the Crown of the breach."
    },
    {
      id: "enf-2",
      text: "The Crown is given a 40-day grace period to correct the violation peacefully.",
      isLawful: true,
      feedback: "Correct! Clause 61 grants 40 days for peaceful correction before enforcement begins."
    },
    {
      id: "enf-3",
      text: "If uncorrected after 40 days, the Council of 25 may lawfully seize royal castles and lands\u2014while strictly keeping the royal family safe.",
      isLawful: true,
      feedback: "Correct! Enforcement targeted royal assets, never harming the King, Queen, or their children."
    },
    {
      id: "enf-bad",
      text: "Any single baron may immediately arrest the royal family without notice or a waiting period.",
      isLawful: false,
      feedback: "Not lawful under Clause 61! The Charter required notice by 4 barons, a 40-day grace period, and strict safety for the royal family."
    }
  ];
  var ARCHIVIST_TOOLS = [
    {
      id: "cross-ref-ledger",
      name: "Cross-Reference Ledger",
      shortDesc: "Highlights matching legal keywords between inspected clues and clauses."
    },
    {
      id: "precedent-tracker",
      name: "Precedent Tracker",
      shortDesc: "Tags each Magna Carta clause with its modern constitutional legacy."
    },
    {
      id: "impact-meter",
      name: "Constitutional Impact Meter",
      shortDesc: "Tracks how your verified clauses strengthen the Rule of Law."
    }
  ];
  var GLOSSARY_ENTRIES = [
    {
      id: "scutage",
      term: "Scutage",
      category: "Taxation",
      definition: 'Literally "shield money"\u2014a tax medieval barons paid to the King instead of sending knights to fight in a war.',
      modernExample: "Modern Link: Debates over fair taxation and needing public representatives to approve taxes."
    },
    {
      id: "common-counsel",
      term: "Common Counsel",
      category: "Governance",
      definition: "An assembly of barons, bishops, and advisers summoned to discuss and approve extraordinary taxes.",
      modernExample: "Modern Link: Early ancestor of Parliament and Congress."
    },
    {
      id: "forest-law",
      term: "Royal Forest Law",
      category: "Property",
      definition: "Special strict rules protecting royal hunting lands, where ordinary villagers faced heavy fines for cutting wood or hunting.",
      modernExample: "Modern Link: Fair property laws and limits on government land seizures."
    },
    {
      id: "due-process",
      term: "Due Process (Clause 39)",
      category: "Justice",
      definition: "The rule that no free person can be jailed or have property taken away without fair, lawful procedures and judgment.",
      modernExample: "Modern Link: Guaranteed in modern courts through warrants, trials, and jury judgments."
    },
    {
      id: "justice-sold",
      term: "Impartial Justice (Clause 40)",
      category: "Justice",
      definition: "The pledge that courts will never sell verdicts for bribes, refuse valid cases, or stall trials unfairly.",
      modernExample: "Modern Link: Equal access to courts and anti-corruption rules for judges."
    },
    {
      id: "widows-rights",
      term: "Widows\u2019 Consent (Clause 8)",
      category: "Personal Rights",
      definition: "A protection ensuring widows could keep their inheritance and could not be forced into marriage by royal officials.",
      modernExample: "Modern Link: Legal protection of personal autonomy and inheritance."
    },
    {
      id: "council-25",
      term: "Council of 25 (Clause 61)",
      category: "Accountability",
      definition: "A committee of 25 elected barons empowered to audit charter breaches and compel the Crown to obey the law.",
      modernExample: "Modern Link: Constitutional checks and balances between branches of government."
    },
    {
      id: "rule-of-law",
      term: "Rule of Law",
      category: "Core Principle",
      definition: "The foundational idea that written laws apply equally to everyone\u2014even the monarch or highest leaders.",
      modernExample: "Modern Link: Constitutions and independent courts that bind every public official."
    }
  ];

  // src/deskCanvas.ts
  var DeskCanvas = class {
    canvas;
    ctx;
    bgImg;
    quillImg;
    bgReady = false;
    quillReady = false;
    width = 1280;
    height = 720;
    dpr = 1;
    elapsed = 0;
    shakeTime = 0;
    shakeMag = 0;
    motes = [];
    particles = [];
    constructor(canvas) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Could not initialize 2D canvas context");
      }
      this.ctx = ctx;
      this.bgImg = new Image();
      this.bgImg.onload = () => {
        this.bgReady = true;
      };
      this.bgImg.src = "assets/backgrounds/oak_desk.png";
      this.quillImg = new Image();
      this.quillImg.onload = () => {
        this.quillReady = true;
      };
      this.quillImg.src = "assets/sprites/quill_inkwell.png";
      this.initMotes();
      this.resize();
    }
    initMotes() {
      this.motes = [];
      for (let i = 0; i < 26; i++) {
        this.motes.push({
          x: Math.random(),
          y: Math.random(),
          r: 1.2 + Math.random() * 2.2,
          speedX: 4e-3 + Math.random() * 8e-3,
          speedY: -3e-3 - Math.random() * 7e-3,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth || 1280;
      this.height = window.innerHeight || 720;
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
    spawnStampBurst(screenX, screenY) {
      const cx = screenX ?? this.width * 0.5;
      const cy = screenY ?? this.height * 0.55;
      this.shakeTime = 0.24;
      this.shakeMag = 5.5;
      const colors = ["#c42828", "#e5b857", "#f7e4b2", "#9b1d1d"];
      for (let i = 0; i < 28; i++) {
        const angle = Math.PI * 2 * i / 28 + (Math.random() - 0.5) * 0.25;
        const speed = 75 + Math.random() * 190;
        this.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 25,
          size: 3 + Math.random() * 4.5,
          alpha: 1,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.35,
          color: colors[i % colors.length]
        });
      }
    }
    spawnInspectSparkle(screenX, screenY) {
      const cx = screenX ?? this.width * 0.32;
      const cy = screenY ?? this.height * 0.48;
      const colors = ["#f2d58a", "#fff6dc", "#d4a64a"];
      for (let i = 0; i < 14; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 35 + Math.random() * 95;
        this.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 15,
          size: 2 + Math.random() * 3,
          alpha: 1,
          life: 0,
          maxLife: 0.35 + Math.random() * 0.25,
          color: colors[i % colors.length]
        });
      }
    }
    step(dt) {
      const safeDt = Math.min(Math.max(dt, 0), 0.1);
      this.elapsed += safeDt;
      if (this.shakeTime > 0) {
        this.shakeTime = Math.max(0, this.shakeTime - safeDt);
      }
      for (const m of this.motes) {
        m.x = (m.x + m.speedX * safeDt + 1) % 1;
        m.y = (m.y + m.speedY * safeDt + 1) % 1;
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life += safeDt;
        if (p.life >= p.maxLife) {
          this.particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * safeDt;
        p.y += p.vy * safeDt;
        p.vy += 180 * safeDt;
        p.alpha = 1 - p.life / p.maxLife;
      }
    }
    render() {
      const ctx = this.ctx;
      ctx.save();
      if (this.shakeTime > 0) {
        const decay = this.shakeTime / 0.24;
        const ox = (Math.random() - 0.5) * this.shakeMag * decay;
        const oy = (Math.random() - 0.5) * this.shakeMag * decay;
        ctx.translate(ox, oy);
      }
      if (this.bgReady) {
        const imgRatio = this.bgImg.width / this.bgImg.height;
        const viewRatio = this.width / this.height;
        let drawW = this.width;
        let drawH = this.height;
        let offsetX = 0;
        let offsetY = 0;
        if (viewRatio > imgRatio) {
          drawH = this.width / imgRatio;
          offsetY = (this.height - drawH) * 0.5;
        } else {
          drawW = this.height * imgRatio;
          offsetX = (this.width - drawW) * 0.5;
        }
        ctx.drawImage(this.bgImg, offsetX, offsetY, drawW, drawH);
      } else {
        const fallbackGrad = ctx.createLinearGradient(0, 0, this.width, this.height);
        fallbackGrad.addColorStop(0, "#5a361d");
        fallbackGrad.addColorStop(0.5, "#3b2213");
        fallbackGrad.addColorStop(1, "#1d1008");
        ctx.fillStyle = fallbackGrad;
        ctx.fillRect(0, 0, this.width, this.height);
      }
      if (this.quillReady && this.width >= 960 && this.height >= 540) {
        ctx.save();
        ctx.globalAlpha = 0.82;
        const propSize = Math.min(130, this.width * 0.1);
        ctx.drawImage(this.quillImg, 16, this.height - propSize - 10, propSize, propSize);
        ctx.restore();
      }
      const flicker = 0.92 + 0.08 * Math.sin(this.elapsed * 3.1) * Math.cos(this.elapsed * 1.9);
      const candleGrad = ctx.createRadialGradient(
        this.width * 0.16,
        this.height * 0.12,
        20,
        this.width * 0.25,
        this.height * 0.28,
        Math.max(this.width, this.height) * 0.85
      );
      candleGrad.addColorStop(0, `rgba(255, 198, 108, ${0.18 * flicker})`);
      candleGrad.addColorStop(0.45, `rgba(214, 140, 56, ${0.06 * flicker})`);
      candleGrad.addColorStop(1, "rgba(12, 6, 3, 0.42)");
      ctx.fillStyle = candleGrad;
      ctx.fillRect(0, 0, this.width, this.height);
      for (const m of this.motes) {
        const alpha = 0.12 + 0.16 * (0.5 + 0.5 * Math.sin(this.elapsed * 1.8 + m.phase));
        ctx.fillStyle = `rgba(255, 224, 155, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x * this.width, m.y * this.height, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const p of this.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
  };

  // src/main.ts
  var RECORD_KEY = "runnymede_charter_record_v1";
  var DEFAULT_RECORD = {
    bestScore: 0,
    shiftsCompleted: 0,
    bestRank: "Apprentice Scribe"
  };
  function createInitialState() {
    return {
      screen: "title",
      score: 0,
      lives: 3,
      integrity: 100,
      caseIndex: 0,
      totalCases: GRIEVANCE_CASES.length,
      selectedClauseId: null,
      inspectedClueIds: [],
      caseVerified: false,
      attemptsOnCase: 0,
      totalAttempts: 0,
      correctFirstTry: 0,
      tutorialActive: true,
      tutorialStep: 1,
      activeModal: "none",
      activeBriefId: null,
      seenBriefIds: [],
      unlockedToolIds: [],
      enforcementVerifiedIds: [],
      enforcementFeedback: null,
      feedback: null,
      muted: isMuted(),
      player: {
        x: 0,
        y: 0,
        rank: "Apprentice Scribe"
      }
    };
  }
  var RunnymedeCharterGame = class {
    state;
    record = { ...DEFAULT_RECORD };
    uiRoot;
    deskCanvas;
    paused = false;
    rafId = 0;
    lastTs = 0;
    constructor() {
      const canvas = document.getElementById("desk-canvas");
      const uiRoot = document.getElementById("ui-root");
      if (!canvas || !uiRoot) {
        throw new Error("Missing #desk-canvas or #ui-root");
      }
      this.uiRoot = uiRoot;
      this.deskCanvas = new DeskCanvas(canvas);
      this.state = createInitialState();
      this.bindGlobalEvents();
      this.loadPersistentRecord();
      this.renderUI();
      this.startLoop();
    }
    async loadPersistentRecord() {
      try {
        const saved = await loadState(RECORD_KEY, DEFAULT_RECORD);
        if (saved && typeof saved.bestScore === "number") {
          this.record = saved;
        }
      } catch {
      }
    }
    savePersistentRecord() {
      const rank = this.computeRank();
      this.state.player.rank = rank;
      const nextRecord = {
        bestScore: Math.max(this.record.bestScore, this.state.score),
        shiftsCompleted: this.record.shiftsCompleted + 1,
        bestRank: this.state.score >= this.record.bestScore ? rank : this.record.bestRank
      };
      this.record = nextRecord;
      saveState(RECORD_KEY, nextRecord).catch(() => {
      });
    }
    bindGlobalEvents() {
      window.addEventListener("resize", () => {
        this.deskCanvas.resize();
      });
      window.addEventListener("keydown", (ev) => {
        if (this.state.screen === "title") {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            this.startShift();
          }
          return;
        }
        if (ev.key === "Escape" && this.state.activeModal !== "none" && this.state.activeModal !== "summary") {
          this.closeModal();
          return;
        }
        if (ev.key.toLowerCase() === "g" && this.state.screen === "playing") {
          if (this.state.activeModal === "glossary") {
            this.closeModal();
          } else if (this.state.activeModal === "none") {
            this.openGlossary();
          }
          return;
        }
        if (ev.key.toLowerCase() === "m") {
          this.handleToggleMute();
          return;
        }
        if (this.state.screen === "playing" && this.state.activeModal === "none") {
          const idx = Number.parseInt(ev.key, 10);
          if (idx >= 1 && idx <= CHARTER_CLAUSES.length && !this.state.caseVerified) {
            this.selectClause(CHARTER_CLAUSES[idx - 1].id);
          } else if (ev.key === "Enter") {
            if (this.state.caseVerified) {
              this.advanceAfterVerified();
            } else if (this.state.selectedClauseId) {
              this.verifyAndStamp();
            }
          }
        }
      });
    }
    startLoop() {
      this.lastTs = performance.now();
      const tick = (now) => {
        const dt = (now - this.lastTs) / 1e3;
        this.lastTs = now;
        if (!this.paused) {
          this.deskCanvas.step(dt);
          this.deskCanvas.render();
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        this.deskCanvas.step(dt);
      }
      this.deskCanvas.render();
    }
    pause() {
      this.paused = true;
    }
    resume() {
      this.paused = false;
    }
    getCurrentCase() {
      return GRIEVANCE_CASES[Math.min(this.state.caseIndex, GRIEVANCE_CASES.length - 1)];
    }
    startShift() {
      initAudioOnGesture();
      playSfx("rustle");
      this.state = createInitialState();
      this.state.screen = "playing";
      this.state.muted = isMuted();
      this.renderUI();
    }
    openGlossary() {
      initAudioOnGesture();
      playSfx("popup");
      this.state.activeModal = "glossary";
      this.renderUI();
    }
    closeModal() {
      initAudioOnGesture();
      playSfx("quill");
      this.state.activeModal = "none";
      this.state.activeBriefId = null;
      this.renderUI();
    }
    handleToggleMute() {
      initAudioOnGesture();
      this.state.muted = toggleMute();
      this.renderUI();
    }
    triggerConceptBriefIfNew(conceptId) {
      if (this.state.seenBriefIds.includes(conceptId)) return;
      if (!CONCEPT_BRIEFS[conceptId]) return;
      this.state.seenBriefIds.push(conceptId);
      this.state.activeBriefId = conceptId;
      this.state.activeModal = "brief";
      playSfx("popup");
    }
    advanceTutorialStep(targetStep) {
      if (!this.state.tutorialActive) return;
      if (targetStep > this.state.tutorialStep) {
        this.state.tutorialStep = targetStep;
      }
    }
    inspectClue(clueId, ev) {
      initAudioOnGesture();
      if (!this.state.inspectedClueIds.includes(clueId)) {
        this.state.inspectedClueIds.push(clueId);
        this.state.score += 25;
        playSfx("inspect");
        this.deskCanvas.spawnInspectSparkle(ev?.clientX, ev?.clientY);
      } else {
        playSfx("quill");
      }
      if (this.state.tutorialActive && this.state.tutorialStep <= 2) {
        this.advanceTutorialStep(3);
      }
      this.renderUI();
    }
    selectClause(clauseId) {
      if (this.state.caseVerified) return;
      initAudioOnGesture();
      playSfx("quill");
      this.state.selectedClauseId = clauseId;
      this.state.feedback = null;
      if (this.state.tutorialActive && this.state.tutorialStep === 3) {
        this.advanceTutorialStep(4);
      }
      this.renderUI();
    }
    verifyAndStamp(ev) {
      if (this.state.caseVerified || !this.state.selectedClauseId) return;
      initAudioOnGesture();
      const currentCase = this.getCurrentCase();
      this.state.attemptsOnCase += 1;
      this.state.totalAttempts += 1;
      if (this.state.selectedClauseId === currentCase.correctClauseId) {
        this.state.caseVerified = true;
        const firstTryBonus = this.state.attemptsOnCase === 1 ? 150 : 90;
        if (this.state.attemptsOnCase === 1) {
          this.state.correctFirstTry += 1;
        }
        this.state.score += firstTryBonus;
        this.state.player.rank = this.computeRank();
        if (currentCase.unlocksToolId && !this.state.unlockedToolIds.includes(currentCase.unlocksToolId)) {
          this.state.unlockedToolIds.push(currentCase.unlocksToolId);
        }
        if (this.state.tutorialActive) {
          this.state.tutorialActive = false;
          this.state.tutorialStep = 0;
        }
        this.state.feedback = {
          type: "success",
          message: currentCase.successExplanation,
          modernNote: currentCase.modernConnection
        };
        playSfx("stamp");
        setTimeout(() => playSfx("success"), 160);
        this.deskCanvas.spawnStampBurst(ev?.clientX, ev?.clientY);
        this.renderUI();
      } else {
        this.state.integrity = Math.max(25, this.state.integrity - 10);
        this.state.lives = Math.max(1, this.state.lives - (this.state.attemptsOnCase >= 3 ? 1 : 0));
        const picked = CHARTER_CLAUSES.find((c) => c.id === this.state.selectedClauseId);
        this.state.feedback = {
          type: "error",
          message: `${picked?.numberLabel ?? "That clause"} addresses "${picked?.shortTitle ?? "a different right"}". Inspect the highlighted clues on the left scroll and match the exact grievance.`
        };
        playSfx("error");
        this.renderUI();
      }
    }
    advanceAfterVerified() {
      initAudioOnGesture();
      const currentCase = this.getCurrentCase();
      if (currentCase.requiresEnforcementCheck && this.state.enforcementVerifiedIds.length < 3) {
        this.state.activeModal = "enforcement";
        this.state.enforcementFeedback = null;
        playSfx("popup");
        this.renderUI();
        return;
      }
      if (this.state.caseIndex + 1 < GRIEVANCE_CASES.length) {
        this.state.caseIndex += 1;
        this.state.selectedClauseId = null;
        this.state.inspectedClueIds = [];
        this.state.caseVerified = false;
        this.state.attemptsOnCase = 0;
        this.state.feedback = null;
        playSfx("rustle");
        const nextCase = this.getCurrentCase();
        this.triggerConceptBriefIfNew(nextCase.conceptId);
        this.renderUI();
      } else {
        this.finishShift();
      }
    }
    handleEnforcementPick(optionId) {
      initAudioOnGesture();
      const opt = ENFORCEMENT_OPTIONS.find((o) => o.id === optionId);
      if (!opt) return;
      if (opt.isLawful) {
        if (!this.state.enforcementVerifiedIds.includes(opt.id)) {
          this.state.enforcementVerifiedIds.push(opt.id);
          this.state.score += 60;
          playSfx("inspect");
        }
        this.state.enforcementFeedback = opt.feedback;
        if (this.state.enforcementVerifiedIds.length >= 3) {
          playSfx("success");
        }
      } else {
        this.state.integrity = Math.max(25, this.state.integrity - 5);
        this.state.enforcementFeedback = opt.feedback;
        playSfx("error");
      }
      this.renderUI();
    }
    finishShift() {
      this.state.screen = "gameover";
      this.state.activeModal = "summary";
      this.savePersistentRecord();
      playSfx("success");
      this.deskCanvas.spawnStampBurst();
      this.renderUI();
    }
    computeRank() {
      const accuracy = this.getAccuracyPercent();
      if (accuracy >= 90 && this.state.integrity >= 90) return "Grand Keeper of the Rolls";
      if (accuracy >= 70) return "Senior Charter Archivist";
      return "Royal Scribe Apprentice";
    }
    getAccuracyPercent() {
      if (this.state.totalAttempts === 0) return 100;
      const solved = this.state.caseIndex + (this.state.caseVerified ? 1 : 0);
      return Math.min(100, Math.round(solved / this.state.totalAttempts * 100));
    }
    getInspectedKeywords() {
      const currentCase = this.getCurrentCase();
      const kws = /* @__PURE__ */ new Set();
      for (const seg of currentCase.segments) {
        if (typeof seg !== "string" && this.state.inspectedClueIds.includes(seg.id)) {
          kws.add(seg.keyword.toLowerCase());
        }
      }
      return kws;
    }
    getCaseClues(c) {
      return c.segments.filter((s) => typeof s !== "string");
    }
    renderUI() {
      this.uiRoot.innerHTML = "";
      if (this.state.screen === "title") {
        this.renderTitleScreen();
        return;
      }
      this.renderHudBar();
      if (this.state.tutorialActive && this.state.screen === "playing") {
        this.renderTutorialStrip();
      }
      if (this.state.screen === "playing") {
        this.renderToolsStrip();
        this.renderDeskWorkspace();
      }
      if (this.state.activeModal === "brief") {
        this.renderConceptBriefModal();
      } else if (this.state.activeModal === "glossary") {
        this.renderGlossaryModal();
      } else if (this.state.activeModal === "enforcement") {
        this.renderEnforcementModal();
      } else if (this.state.activeModal === "summary" || this.state.screen === "gameover") {
        this.renderSummaryModal();
      }
    }
    renderTitleScreen() {
      const wrap = document.createElement("div");
      wrap.className = "title-screen";
      const bestNote = this.record.shiftsCompleted > 0 ? `<div class="case-meta" style="margin-top:10px;">Best Record: <strong>${this.record.bestScore} pts</strong> \u2022 ${this.record.bestRank}</div>` : "";
      wrap.innerHTML = `
      <div class="title-banner">
        <div class="title-emblem-row">
          <img class="title-seal-img" src="assets/sprites/wax_seal_verified.png" alt="Royal Charter Seal" />
          <span class="title-year-pill">Runnymede \u2022 June 1215</span>
        </div>
        <h1 class="title-heading">Runnymede Charter Desk</h1>
        <p class="title-subtitle">
          Step into the role of a <strong>Medieval Constitutional Archivist</strong>. Audit real feudal grievances,
          inspect clues with your magnifying glass, match Magna Carta clauses, and verify the Council of 25.
        </p>
        <div class="title-pillars">
          <div class="pillar-card">
            <div class="pillar-title">1. Inspect Clues</div>
            <div class="pillar-text">Examine baronial scrolls to uncover hidden feudal abuses in plain English.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-title">2. Match Clauses</div>
            <div class="pillar-text">Pair each grievance with the right 1215 Magna Carta article and stamp the wax seal.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-title">3. Enforce the Law</div>
            <div class="pillar-text">Verify the Council of 25 enforcement rules and see how 1215 shapes modern rights.</div>
          </div>
        </div>
        <div class="title-actions">
          <button id="btn-start-shift" class="btn-primary" type="button">Begin Archivist Shift</button>
        </div>
        ${bestNote}
      </div>
    `;
      this.uiRoot.appendChild(wrap);
      const startBtn = wrap.querySelector("#btn-start-shift");
      startBtn?.addEventListener("click", () => this.startShift());
    }
    renderHudBar() {
      const hud = document.createElement("header");
      hud.className = "hud-bar";
      const caseLabel = `${Math.min(this.state.caseIndex + 1, this.state.totalCases)}/${this.state.totalCases}`;
      const muteLabel = this.state.muted ? "\u{1F507} Muted" : "\u{1F50A} Sound";
      hud.innerHTML = `
      <div class="hud-brand">
        <img class="hud-seal-mini" src="assets/sprites/wax_seal_verified.png" alt="" />
        <div class="hud-title-group">
          <div class="hud-title">Runnymede Charter Desk</div>
          <div class="hud-subtitle">1215 Constitutional Audit</div>
        </div>
      </div>
      <div class="hud-metrics">
        <div class="metric-pill">
          <span class="metric-label">Case</span>
          <span class="metric-value">${caseLabel}</span>
        </div>
        <div class="metric-pill">
          <span class="metric-label">Integrity</span>
          <div class="integrity-bar-wrap" aria-label="Charter Integrity ${this.state.integrity}%">
            <div class="integrity-bar-fill" style="width:${this.state.integrity}%"></div>
          </div>
          <span class="metric-value">${this.state.integrity}%</span>
        </div>
        <div class="metric-pill">
          <span class="metric-label">Score</span>
          <span class="metric-value">${this.state.score}</span>
        </div>
      </div>
      <div class="hud-controls">
        <button id="btn-glossary" class="btn-secondary hud-btn" type="button" title="Open Archivist's Glossary (G)">\u{1F4D6} Glossary</button>
        <button id="btn-mute" class="btn-secondary hud-btn" type="button" title="Toggle Audio (M)">${muteLabel}</button>
      </div>
    `;
      this.uiRoot.appendChild(hud);
      hud.querySelector("#btn-glossary")?.addEventListener("click", () => this.openGlossary());
      hud.querySelector("#btn-mute")?.addEventListener("click", () => this.handleToggleMute());
    }
    renderTutorialStrip() {
      const strip = document.createElement("div");
      strip.className = "tutorial-strip";
      const steps = {
        1: {
          tag: "Tutorial \u2022 Step 1 of 4 \u2014 Welcome, Archivist!",
          msg: 'Barons have brought their grievances to Runnymede. First, let\u2019s learn what "Scutage" means, then inspect your first scroll.',
          btn: "Inspect First Clue \u2192"
        },
        2: {
          tag: "Tutorial \u2022 Step 2 of 4 \u2014 Magnifying Glass Inspection",
          msg: "Tap or click any glowing golden clue phrase on the Baronial Grievance Scroll (left) to examine it with your lens."
        },
        3: {
          tag: "Tutorial \u2022 Step 3 of 4 \u2014 Match the Charter Clause",
          msg: "Great catch! Now select the matching Magna Carta article from the Charter Tray on the right (look for Scutage & Common Counsel)."
        },
        4: {
          tag: "Tutorial \u2022 Step 4 of 4 \u2014 Verify & Stamp",
          msg: 'You\u2019ve selected a clause! Press the red "Verify & Stamp" button to seal your official ruling in crimson wax.'
        }
      };
      const current = steps[this.state.tutorialStep] ?? steps[2];
      const actionHtml = current.btn ? `<button id="btn-tut-next" class="btn-secondary btn-vellum" type="button" style="min-height:38px;padding:6px 12px;font-size:13px;">${current.btn}</button>` : "";
      strip.innerHTML = `
      <div class="tutorial-left">
        <img class="tutorial-avatar" src="assets/sprites/archivist_portrait.png" alt="Chief Archivist" />
        <div>
          <div class="tutorial-step-tag">${current.tag}</div>
          <div class="tutorial-text">${current.msg}</div>
        </div>
      </div>
      ${actionHtml}
    `;
      this.uiRoot.appendChild(strip);
      strip.querySelector("#btn-tut-next")?.addEventListener("click", () => {
        initAudioOnGesture();
        this.advanceTutorialStep(2);
        this.triggerConceptBriefIfNew("scutage");
        this.renderUI();
      });
    }
    renderToolsStrip() {
      const strip = document.createElement("div");
      strip.className = "tools-strip";
      for (const tool of ARCHIVIST_TOOLS) {
        const unlocked = this.state.unlockedToolIds.includes(tool.id);
        const chip = document.createElement("div");
        chip.className = `tool-chip ${unlocked ? "active" : "locked"}`;
        chip.title = tool.shortDesc;
        chip.textContent = unlocked ? `\u2713 ${tool.name}` : `\u{1F512} ${tool.name}`;
        strip.appendChild(chip);
      }
      if (this.state.unlockedToolIds.includes("impact-meter")) {
        const impact = document.createElement("div");
        impact.className = "tool-chip active";
        const pct = Math.round((this.state.caseIndex + (this.state.caseVerified ? 1 : 0)) / this.state.totalCases * 100);
        impact.textContent = `\u2696 Rule of Law Progress: ${pct}%`;
        strip.appendChild(impact);
      }
      this.uiRoot.appendChild(strip);
    }
    renderDeskWorkspace() {
      const workspace = document.createElement("main");
      workspace.className = "desk-workspace";
      const currentCase = this.getCurrentCase();
      const caseClues = this.getCaseClues(currentCase);
      const inspectedCount = caseClues.filter((c) => this.state.inspectedClueIds.includes(c.id)).length;
      const scrollPanel = document.createElement("section");
      scrollPanel.className = "grievance-scroll";
      const headerHtml = `
      <div class="scroll-header">
        <div>
          <div class="case-kicker">Baronial Grievance #${currentCase.caseNumber} \u2022 ${currentCase.date}</div>
          <h2 class="case-title">${currentCase.title}</h2>
          <div class="case-meta">Petitioner: <strong>${currentCase.petitioner}</strong> (${currentCase.shire})</div>
        </div>
        <div class="lens-status-badge" title="Click highlighted phrases to inspect with your magnifying glass">
          <img src="assets/sprites/magnifying_glass.png" alt="" />
          <span>${inspectedCount}/${caseClues.length} Clues</span>
        </div>
      </div>
    `;
      const bodyDiv = document.createElement("div");
      bodyDiv.className = "grievance-body";
      for (const seg of currentCase.segments) {
        if (typeof seg === "string") {
          bodyDiv.appendChild(document.createTextNode(seg));
        } else {
          const span = document.createElement("button");
          span.type = "button";
          const isInspected = this.state.inspectedClueIds.includes(seg.id);
          const pulse = this.state.tutorialActive && this.state.tutorialStep === 2 && !isInspected;
          span.className = `clue-chip ${isInspected ? "inspected" : ""} ${pulse ? "tutorial-pulse" : ""}`;
          span.textContent = seg.text;
          span.style.border = "none";
          span.style.font = "inherit";
          span.style.fontWeight = "700";
          span.addEventListener("click", (ev) => this.inspectClue(seg.id, ev));
          bodyDiv.appendChild(span);
        }
      }
      const inspectorBox = document.createElement("div");
      inspectorBox.className = "clue-inspector-box";
      const inspectedNotes = caseClues.filter((c) => this.state.inspectedClueIds.includes(c.id));
      inspectorBox.innerHTML = `
      <div class="inspector-header">
        <div class="inspector-title">
          <img src="assets/sprites/magnifying_glass.png" alt="" />
          <span>Magnifying Glass Analysis</span>
        </div>
        <span class="inspector-count">${inspectedNotes.length} of ${caseClues.length} inspected</span>
      </div>
      <div class="clue-notes-list">
        ${inspectedNotes.length > 0 ? inspectedNotes.map((c) => `<div class="clue-note-item">${c.analysis}</div>`).join("") : `<div class="clue-note-placeholder">Click or tap any golden highlighted phrase above to examine it under the magnifying glass.</div>`}
      </div>
    `;
      scrollPanel.innerHTML = headerHtml;
      scrollPanel.appendChild(bodyDiv);
      scrollPanel.appendChild(inspectorBox);
      if (this.state.caseVerified) {
        const sealImg = document.createElement("img");
        sealImg.src = "assets/sprites/wax_seal_verified.png";
        sealImg.alt = "Verified Wax Seal";
        sealImg.className = "stamped-seal-overlay";
        scrollPanel.appendChild(sealImg);
      }
      const trayPanel = document.createElement("section");
      trayPanel.className = "charter-tray";
      const hasLedger = this.state.unlockedToolIds.includes("cross-ref-ledger");
      const hasPrecedent = this.state.unlockedToolIds.includes("precedent-tracker");
      const inspectedKeywords = this.getInspectedKeywords();
      trayPanel.innerHTML = `
      <div class="tray-header">
        <div class="tray-title">Magna Carta Articles (1215)</div>
        <div class="tray-hint">Select matching clause</div>
      </div>
    `;
      const clauseList = document.createElement("div");
      clauseList.className = "clause-list";
      CHARTER_CLAUSES.forEach((clause, idx) => {
        const isSelected = this.state.selectedClauseId === clause.id;
        const ledgerMatches = hasLedger && clause.keywords.some((kw) => inspectedKeywords.has(kw.toLowerCase()));
        const pulse = this.state.tutorialActive && this.state.tutorialStep === 3 && clause.id === currentCase.correctClauseId;
        const card = document.createElement("button");
        card.type = "button";
        card.className = `clause-card ${isSelected ? "selected" : ""} ${ledgerMatches ? "ledger-match" : ""} ${pulse ? "tutorial-pulse" : ""}`;
        card.disabled = this.state.caseVerified;
        const badges = [];
        if (ledgerMatches) {
          badges.push(`<span class="ledger-tag">Ledger Match</span>`);
        }
        if (hasPrecedent) {
          badges.push(`<span class="precedent-tag">${clause.precedentBadge}</span>`);
        }
        card.innerHTML = `
        <div class="clause-top-row">
          <span class="clause-num">${idx + 1}. ${clause.numberLabel} \u2014 ${clause.shortTitle}</span>
          <span class="clause-badges">${badges.join("")}</span>
        </div>
        <div class="clause-summary">${clause.summary}</div>
      `;
        card.addEventListener("click", () => this.selectClause(clause.id));
        clauseList.appendChild(card);
      });
      trayPanel.appendChild(clauseList);
      const footer = document.createElement("div");
      footer.className = "tray-footer";
      if (this.state.feedback) {
        const fb = document.createElement("div");
        fb.className = `feedback-banner ${this.state.feedback.type}`;
        fb.innerHTML = `
        <div>${this.state.feedback.message}</div>
        ${this.state.feedback.modernNote ? `<div class="modern-note">\u{1F30D} ${this.state.feedback.modernNote}</div>` : ""}
      `;
        footer.appendChild(fb);
      }
      const actionRow = document.createElement("div");
      actionRow.className = "stamp-action-row";
      if (!this.state.caseVerified) {
        const stampBtn = document.createElement("button");
        stampBtn.type = "button";
        stampBtn.id = "btn-verify-stamp";
        const pulseStamp = this.state.tutorialActive && this.state.tutorialStep === 4;
        stampBtn.className = `btn-primary btn-stamp ${pulseStamp ? "tutorial-pulse" : ""}`;
        stampBtn.disabled = !this.state.selectedClauseId;
        stampBtn.innerHTML = `
        <img src="assets/sprites/wax_seal_verified.png" alt="" />
        <span>${this.state.selectedClauseId ? "Verify & Stamp Seal" : "Select a Clause to Stamp"}</span>
      `;
        stampBtn.addEventListener("click", (ev) => this.verifyAndStamp(ev));
        actionRow.appendChild(stampBtn);
      } else {
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.id = "btn-next-case";
        nextBtn.className = "btn-primary btn-stamp";
        const isLast = this.state.caseIndex + 1 >= GRIEVANCE_CASES.length;
        const label = currentCase.requiresEnforcementCheck ? "Audit Council of 25 Enforcement \u2192" : isLast ? "Complete Ratification \u2192" : "Next Baronial Grievance \u2192";
        nextBtn.textContent = label;
        nextBtn.addEventListener("click", () => this.advanceAfterVerified());
        actionRow.appendChild(nextBtn);
      }
      footer.appendChild(actionRow);
      trayPanel.appendChild(footer);
      workspace.appendChild(scrollPanel);
      workspace.appendChild(trayPanel);
      this.uiRoot.appendChild(workspace);
    }
    renderConceptBriefModal() {
      const brief = this.state.activeBriefId ? CONCEPT_BRIEFS[this.state.activeBriefId] : null;
      if (!brief) return;
      const backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop";
      backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="${brief.title}">
        <div class="modal-header">
          <h2 class="modal-title">${brief.title}</h2>
          <span class="title-year-pill">${brief.term}</span>
        </div>
        <div class="brief-layout">
          <img class="brief-portrait" src="assets/sprites/archivist_portrait.png" alt="Archivist Guide" />
          <div class="brief-body">
            <div>${brief.explanation}</div>
            <div class="brief-analogy">${brief.analogy}</div>
          </div>
        </div>
        <div class="modal-footer">
          <button id="btn-brief-ok" class="btn-primary" type="button">Got It \u2014 Return to Desk</button>
        </div>
      </div>
    `;
      this.uiRoot.appendChild(backdrop);
      backdrop.querySelector("#btn-brief-ok")?.addEventListener("click", () => this.closeModal());
    }
    renderGlossaryModal() {
      const backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop";
      const itemsHtml = GLOSSARY_ENTRIES.map(
        (entry) => `
      <div class="glossary-item">
        <div class="glossary-term-row">
          <span class="glossary-term">${entry.term}</span>
          <span class="glossary-tag">${entry.category}</span>
        </div>
        <div class="glossary-def">${entry.definition}</div>
        <div class="glossary-modern">${entry.modernExample}</div>
      </div>
    `
      ).join("");
      backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="Archivist's Glossary">
        <div class="modal-header">
          <h2 class="modal-title">\u{1F4D6} Archivist\u2019s Glossary</h2>
          <button id="btn-close-glossary-top" class="btn-secondary btn-vellum" type="button" style="min-height:38px;">Close</button>
        </div>
        <div class="glossary-grid">${itemsHtml}</div>
        <div class="modal-footer">
          <button id="btn-close-glossary" class="btn-primary" type="button">Back to Desk</button>
        </div>
      </div>
    `;
      this.uiRoot.appendChild(backdrop);
      backdrop.querySelector("#btn-close-glossary-top")?.addEventListener("click", () => this.closeModal());
      backdrop.querySelector("#btn-close-glossary")?.addEventListener("click", () => this.closeModal());
    }
    renderEnforcementModal() {
      const backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop";
      const verifiedCount = this.state.enforcementVerifiedIds.length;
      const allVerified = verifiedCount >= 3;
      const modalCard = document.createElement("div");
      modalCard.className = "modal-card";
      modalCard.setAttribute("role", "dialog");
      modalCard.setAttribute("aria-modal", "true");
      modalCard.innerHTML = `
      <div class="modal-header">
        <h2 class="modal-title">\u2696 Council of 25 Enforcement Protocol</h2>
        <span class="title-year-pill">${verifiedCount}/3 Lawful Steps</span>
      </div>
      <div class="brief-body" style="font-size:15px;">
        Under <strong>Clause 61</strong>, how can the 25 elected barons lawfully enforce the Magna Carta if the Crown breaks its word?
        <strong>Select the 3 lawful constitutional steps</strong> below:
      </div>
    `;
      const list = document.createElement("div");
      list.className = "enforcement-steps";
      for (const opt of ENFORCEMENT_OPTIONS) {
        const isVerified = this.state.enforcementVerifiedIds.includes(opt.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `enforcement-step-btn ${isVerified ? "verified" : ""}`;
        btn.innerHTML = `
        <span class="step-check-circle">${isVerified ? "\u2713" : ""}</span>
        <span>${opt.text}</span>
      `;
        btn.addEventListener("click", () => this.handleEnforcementPick(opt.id));
        list.appendChild(btn);
      }
      modalCard.appendChild(list);
      if (this.state.enforcementFeedback) {
        const fb = document.createElement("div");
        fb.className = `feedback-banner ${allVerified ? "success" : "error"}`;
        fb.style.marginBottom = "14px";
        fb.style.color = "#251911";
        fb.style.background = allVerified ? "rgba(43, 89, 58, 0.16)" : "rgba(212, 166, 74, 0.24)";
        fb.textContent = this.state.enforcementFeedback;
        modalCard.appendChild(fb);
      }
      const footer = document.createElement("div");
      footer.className = "modal-footer";
      if (allVerified) {
        const ratifyBtn = document.createElement("button");
        ratifyBtn.type = "button";
        ratifyBtn.id = "btn-ratify-charter";
        ratifyBtn.className = "btn-primary";
        ratifyBtn.textContent = "Seal & Ratify Magna Carta \u2192";
        ratifyBtn.addEventListener("click", () => this.finishShift());
        footer.appendChild(ratifyBtn);
      }
      modalCard.appendChild(footer);
      backdrop.appendChild(modalCard);
      this.uiRoot.appendChild(backdrop);
    }
    renderSummaryModal() {
      const backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop";
      const accuracy = this.getAccuracyPercent();
      const rank = this.computeRank();
      backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="Charter Ratification Summary">
        <div class="modal-header">
          <h2 class="modal-title">Magna Carta Ratified!</h2>
          <span class="title-year-pill">${rank}</span>
        </div>
        <div class="brief-layout">
          <img class="title-seal-img" src="assets/sprites/wax_seal_verified.png" alt="Ratified Wax Seal" />
          <div class="brief-body">
            Well done, Archivist! All <strong>${this.state.totalCases}</strong> baronial grievances have been audited,
            sealed in crimson wax, and backed by the <strong>Council of 25</strong> at Runnymede.
          </div>
        </div>
        <div class="summary-stats">
          <div class="stat-box">
            <div class="stat-box-label">Archivist Score</div>
            <div class="stat-box-val">${this.state.score}</div>
          </div>
          <div class="stat-box">
            <div class="stat-box-label">Audit Accuracy</div>
            <div class="stat-box-val">${accuracy}%</div>
          </div>
          <div class="stat-box">
            <div class="stat-box-label">Charter Integrity</div>
            <div class="stat-box-val">${this.state.integrity}%</div>
          </div>
        </div>
        <div style="font-family:var(--font-display);font-size:18px;color:#681111;">Key Constitutional Takeaways</div>
        <ul class="takeaways-list">
          <li><strong>No Arbitrary Taxes (Clause 12 & 14):</strong> Extraordinary taxes require Common Counsel consent.</li>
          <li><strong>Due Process & Fair Courts (Clause 39 & 40):</strong> No one may be jailed without lawful judgment, and justice cannot be bought or delayed.</li>
          <li><strong>Checks & Balances (Clause 61):</strong> The Council of 25 proved that even rulers must answer to written law.</li>
        </ul>
        <div class="modal-footer">
          <button id="btn-summary-glossary" class="btn-secondary btn-vellum" type="button">\u{1F4D6} Review Glossary</button>
          <button id="btn-new-shift" class="btn-primary" type="button">New Archivist Shift</button>
        </div>
      </div>
    `;
      this.uiRoot.appendChild(backdrop);
      backdrop.querySelector("#btn-summary-glossary")?.addEventListener("click", () => this.openGlossary());
      backdrop.querySelector("#btn-new-shift")?.addEventListener("click", () => this.startShift());
    }
  };
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const game = new RunnymedeCharterGame();
    window.game = {
      get state() {
        return game.state;
      },
      sim: (seconds) => game.sim(seconds),
      pause: () => game.pause(),
      resume: () => game.resume(),
      startShift: () => game.startShift(),
      openGlossary: () => game.openGlossary(),
      closeModal: () => game.closeModal()
    };
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      void bootstrap();
    });
  } else {
    void bootstrap();
  }
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvZGF0YS9jaGFydGVyRGF0YS50cyIsICIuLi9zcmMvZGVza0NhbnZhcy50cyIsICIuLi9zcmMvbWFpbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmNvbnN0IGF1ZGlvTWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgYmdtVm9sdW1lOiAwLjI4LFxuICBzZnhWb2x1bWU6IDAuNjUsXG4gIG11dGVTdG9yYWdlS2V5OiAncnVubnltZWRlX2NoYXJ0ZXJfbXV0ZWQnLFxuICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQwLFxufSk7XG5cbmxldCBsb2FkZWQgPSBmYWxzZTtcbmxldCBiZ21TdGFydGVkID0gZmFsc2U7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL3J1bm55bWVkZV9hbWJpZW50Lm1wMycsXG4gIHJ1c3RsZTogJ2Fzc2V0cy9hdWRpby9wYXJjaG1lbnRfcnVzdGxlLndhdicsXG4gIGluc3BlY3Q6ICdhc3NldHMvYXVkaW8vbGVuc19pbnNwZWN0LndhdicsXG4gIHN0YW1wOiAnYXNzZXRzL2F1ZGlvL3dheF9zdGFtcC53YXYnLFxuICBzdWNjZXNzOiAnYXNzZXRzL2F1ZGlvL2NoaW1lX3N1Y2Nlc3Mud2F2JyxcbiAgZXJyb3I6ICdhc3NldHMvYXVkaW8vY2hpbWVfZXJyb3Iud2F2JyxcbiAgcG9wdXA6ICdhc3NldHMvYXVkaW8vcG9wdXBfY2hpbWUud2F2JyxcbiAgcXVpbGw6ICdhc3NldHMvYXVkaW8vcXVpbGxfc2NyYXRjaC53YXYnLFxufTtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGluaXRBdWRpb09uR2VzdHVyZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgYXVkaW9NYW5hZ2VyLnVubG9jaygpO1xuICBpZiAoIWxvYWRlZCkge1xuICAgIGxvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGF1ZGlvTWFuYWdlci5sb2FkKFRSQUNLUyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBHcmFjZWZ1bGx5IGNvbnRpbnVlIGlmIGFuIGF1ZGlvIGRlY29kZSBmYWlscyBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cbiAgaWYgKCFiZ21TdGFydGVkKSB7XG4gICAgYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgYXVkaW9NYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjI2LCBmYWRlTXM6IDYwMCB9KTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcGxheVNmeChcbiAga2V5OiAncnVzdGxlJyB8ICdpbnNwZWN0JyB8ICdzdGFtcCcgfCAnc3VjY2VzcycgfCAnZXJyb3InIHwgJ3BvcHVwJyB8ICdxdWlsbCdcbik6IHZvaWQge1xuICBpZiAoIWxvYWRlZCkgcmV0dXJuO1xuICBhdWRpb01hbmFnZXIucGxheVNmeChrZXksIHsgaml0dGVyOiAwLjA0IH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgYXVkaW9NYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgcmV0dXJuIGF1ZGlvTWFuYWdlci5pc011dGVkKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc011dGVkKCk6IGJvb2xlYW4ge1xuICByZXR1cm4gYXVkaW9NYW5hZ2VyLmlzTXV0ZWQoKTtcbn1cbiIsICJpbXBvcnQge1xuICBBcmNoaXZpc3RUb29sLFxuICBDaGFydGVyQ2xhdXNlLFxuICBDb25jZXB0QnJpZWYsXG4gIEVuZm9yY2VtZW50T3B0aW9uLFxuICBHbG9zc2FyeUVudHJ5LFxuICBHcmlldmFuY2VDYXNlLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBDSEFSVEVSX0NMQVVTRVM6IENoYXJ0ZXJDbGF1c2VbXSA9IFtcbiAge1xuICAgIGlkOiAnY2xhdXNlLTEyJyxcbiAgICBudW1iZXJMYWJlbDogJ0NsYXVzZSAxMiAmIDE0JyxcbiAgICBzaG9ydFRpdGxlOiAnU2N1dGFnZSAmIENvbW1vbiBDb3Vuc2VsJyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ05vIHNwZWNpYWwgd2FyIHRheCAoc2N1dGFnZSkgb3IgZmV1ZGFsIGFpZCBtYXkgYmUgbGV2aWVkIHVubGVzcyBhcHByb3ZlZCBieSB0aGUgQ29tbW9uIENvdW5zZWwgb2YgdGhlIHJlYWxtLicsXG4gICAga2V5d29yZHM6IFsnc2N1dGFnZScsICd0YXgnLCAnY291bnNlbCcsICdjb25zZW50J10sXG4gICAgcHJlY2VkZW50QmFkZ2U6ICdUYXhhdGlvbiBXaXRoIFJlcHJlc2VudGF0aW9uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2xhdXNlLTQ3JyxcbiAgICBudW1iZXJMYWJlbDogJ0NsYXVzZSA0NyAmIDQ4JyxcbiAgICBzaG9ydFRpdGxlOiAnUm95YWwgRm9yZXN0IExhdyBSZWZvcm0nLFxuICAgIHN1bW1hcnk6XG4gICAgICAnTGFuZHMgbmV3bHkgc2VpemVkIGFzIHJveWFsIGh1bnRpbmcgZm9yZXN0cyBtdXN0IGJlIHJlc3RvcmVkLCBhbmQgaGFyc2ggZm9yZXN0LWNvdXJ0IGFidXNlcyBhYm9saXNoZWQgYnkgbG9jYWwganVyaWVzLicsXG4gICAga2V5d29yZHM6IFsnZm9yZXN0JywgJ2h1bnRpbmcnLCAnZmluZXMnLCAnd29vZGxhbmQnXSxcbiAgICBwcmVjZWRlbnRCYWRnZTogJ1Byb3BlcnR5ICYgRmFpciBSZWd1bGF0aW9uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2xhdXNlLTM5JyxcbiAgICBudW1iZXJMYWJlbDogJ0NsYXVzZSAzOScsXG4gICAgc2hvcnRUaXRsZTogJ0R1ZSBQcm9jZXNzICYgTGF3IG9mIHRoZSBMYW5kJyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ05vIGZyZWUgcGVyc29uIG1heSBiZSBpbXByaXNvbmVkLCBzdHJpcHBlZCBvZiBwcm9wZXJ0eSwgb3Igb3V0bGF3ZWQgZXhjZXB0IGJ5IGxhd2Z1bCBqdWRnbWVudCBvZiBlcXVhbHMgb3IgdGhlIGxhdyBvZiB0aGUgbGFuZC4nLFxuICAgIGtleXdvcmRzOiBbJ2ltcHJpc29uZWQnLCAndHJpYWwnLCAnanVkZ21lbnQnLCAncHJvcGVydHknXSxcbiAgICBwcmVjZWRlbnRCYWRnZTogJ0R1ZSBQcm9jZXNzICYgSnVyeSBUcmlhbHMnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjbGF1c2UtNDAnLFxuICAgIG51bWJlckxhYmVsOiAnQ2xhdXNlIDQwJyxcbiAgICBzaG9ydFRpdGxlOiAnSnVzdGljZSBOb3QgU29sZCBvciBEZWxheWVkJyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ1RvIG5vIG9uZSB3aWxsIHRoZSBDcm93biBzZWxsLCBkZW55LCBvciBkZWxheSByaWdodCBvciBqdXN0aWNlIGluIHRoZSByb3lhbCBjb3VydHMuJyxcbiAgICBrZXl3b3JkczogWydicmliZScsICdzZWxsJywgJ2RlbGF5JywgJ2NvdXJ0J10sXG4gICAgcHJlY2VkZW50QmFkZ2U6ICdJbXBhcnRpYWwgQ291cnRzJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2xhdXNlLTgnLFxuICAgIG51bWJlckxhYmVsOiAnQ2xhdXNlIDgnLFxuICAgIHNob3J0VGl0bGU6ICdQcm90ZWN0aW9uIG9mIFdpZG93cycsXG4gICAgc3VtbWFyeTpcbiAgICAgICdObyB3aWRvdyBzaGFsbCBiZSBmb3JjZWQgdG8gbWFycnkgYWdhaW5zdCBoZXIgd2lsbCBzbyBsb25nIGFzIHNoZSB3aXNoZXMgdG8gbGl2ZSB3aXRob3V0IGEgaHVzYmFuZC4nLFxuICAgIGtleXdvcmRzOiBbJ3dpZG93JywgJ21hcnJ5JywgJ2Rvd3J5JywgJ2NvbnNlbnQnXSxcbiAgICBwcmVjZWRlbnRCYWRnZTogJ1BlcnNvbmFsIEF1dG9ub215IFJpZ2h0cycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NsYXVzZS02MScsXG4gICAgbnVtYmVyTGFiZWw6ICdDbGF1c2UgNjEnLFxuICAgIHNob3J0VGl0bGU6ICdDb3VuY2lsIG9mIDI1IEVuZm9yY2VtZW50JyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ1R3ZW50eS1maXZlIGVsZWN0ZWQgYmFyb25zIG92ZXJzZWUgdGhlIENoYXJ0ZXIgYW5kIG1heSBsYXdmdWxseSBjb21wZWwgdGhlIENyb3duIHRvIGZpeCBhbnkgYnJlYWNoIHdpdGhpbiA0MCBkYXlzLicsXG4gICAga2V5d29yZHM6IFsnY291bmNpbCcsICdlbmZvcmNlJywgJ2JyZWFjaCcsICdhY2NvdW50YWJpbGl0eSddLFxuICAgIHByZWNlZGVudEJhZGdlOiAnQ2hlY2tzICYgQmFsYW5jZXMnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTkNFUFRfQlJJRUZTOiBSZWNvcmQ8c3RyaW5nLCBDb25jZXB0QnJpZWY+ID0ge1xuICBzY3V0YWdlOiB7XG4gICAgaWQ6ICdzY3V0YWdlJyxcbiAgICB0aXRsZTogJ05ldyBDb25jZXB0OiBTY3V0YWdlICYgQ29tbW9uIENvdW5zZWwnLFxuICAgIHRlcm06ICdTY3V0YWdlIChcIlNoaWVsZCBNb25leVwiKScsXG4gICAgZXhwbGFuYXRpb246XG4gICAgICAnSW4gbWVkaWV2YWwgRW5nbGFuZCwgYmFyb25zIG93ZWQga25pZ2h0cyB0byBoZWxwIGRlZmVuZCB0aGUga2luZ2RvbS4gU2N1dGFnZSB3YXMgYSBmZWUgcGFpZCBpbnN0ZWFkIG9mIHNlbmRpbmcgc29sZGllcnMuIEJ5IDEyMTUsIHRoZSBDcm93biB3YXMgZGVtYW5kaW5nIGh1Z2Ugc2N1dGFnZSB0YXhlcyBhZ2FpbiBhbmQgYWdhaW4gd2l0aG91dCBhc2tpbmcgYW55b25lLicsXG4gICAgYW5hbG9neTpcbiAgICAgICdSZWFsLVdvcmxkIExpbms6IEltYWdpbmUgYSBzY2hvb2wgY2x1YiB0cmVhc3VyZXIgcmFpc2luZyBtZW1iZXJzaGlwIGR1ZXMgZXZlcnkgd2VlayB3aXRob3V0IGxldHRpbmcgbWVtYmVycyB2b3RlLiBDbGF1c2VzIDEyICYgMTQgaW50cm9kdWNlZCB0aGUgaWRlYSBvZiBnZXR0aW5nIGNvbnNlbnQgYmVmb3JlIGNvbGxlY3RpbmcgZXh0cmEgdGF4ZXMuJyxcbiAgfSxcbiAgJ2ZvcmVzdC1sYXcnOiB7XG4gICAgaWQ6ICdmb3Jlc3QtbGF3JyxcbiAgICB0aXRsZTogJ05ldyBDb25jZXB0OiBSb3lhbCBGb3Jlc3QgTGF3JyxcbiAgICB0ZXJtOiAnUm95YWwgRm9yZXN0IExhdycsXG4gICAgZXhwbGFuYXRpb246XG4gICAgICAnS2luZ3Mgc2V0IGFzaWRlIHZhc3QgdHJhY3RzIG9mIHdvb2RsYW5kIGFuZCBmYXJtbGFuZCBhcyBcIlJveWFsIEZvcmVzdHNcIiByZXNlcnZlZCBmb3Igcm95YWwgZGVlciBodW50aW5nLiBTcGVjaWFsIGZvcmVzdCBvZmZpY2lhbHMgY2hhcmdlZCBjcnVzaGluZyBmaW5lcyBpZiB2aWxsYWdlcnMgZ2F0aGVyZWQgZmlyZXdvb2Qgb3IgbGV0IHBpZ3MgZ3JhemUgdGhlcmUuJyxcbiAgICBhbmFsb2d5OlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogQ2xhdXNlcyA0NyAmIDQ4IGxpbWl0ZWQgYXJiaXRyYXJ5IGxhbmQgc2VpenVyZXMgYW5kIHJlcXVpcmVkIGxvY2FsIGNvbW1pdHRlZXMgdG8gaW52ZXN0aWdhdGUgdW5mYWlyIHJ1bGVzXHUyMDE0YW4gZWFybHkgc3RlcCB0b3dhcmQgZmFpciBwcm9wZXJ0eSByaWdodHMuJyxcbiAgfSxcbiAgJ2R1ZS1wcm9jZXNzJzoge1xuICAgIGlkOiAnZHVlLXByb2Nlc3MnLFxuICAgIHRpdGxlOiAnTmV3IENvbmNlcHQ6IER1ZSBQcm9jZXNzIChDbGF1c2UgMzkpJyxcbiAgICB0ZXJtOiAnTGF3IG9mIHRoZSBMYW5kIC8gRHVlIFByb2Nlc3MnLFxuICAgIGV4cGxhbmF0aW9uOlxuICAgICAgJ0JlZm9yZSAxMjE1LCByb3lhbCBzaGVyaWZmcyBjb3VsZCBsb2NrIHVwIGEgcGVyc29uIG9yIHRha2UgdGhlaXIgaG9tZSBzaW1wbHkgYmVjYXVzZSB0aGUgS2luZyB3YXMgYW5ncnkgd2l0aCB0aGVtLiBDbGF1c2UgMzkgZGVjbGFyZWQgdGhhdCBldmVuIHRoZSBydWxlciBtdXN0IGZvbGxvdyBmYWlyIGxlZ2FsIHN0ZXBzIGFuZCBhIGp1ZGdtZW50IGJ5IGVxdWFscy4nLFxuICAgIGFuYWxvZ3k6XG4gICAgICAnUmVhbC1Xb3JsZCBMaW5rOiBDbGF1c2UgMzkgaXMgdGhlIGRpcmVjdCBhbmNlc3RvciBvZiBtb2Rlcm4gXCJkdWUgcHJvY2Vzc1wiIGFuZCB0cmlhbCBieSBqdXJ5XHUyMDE0bWVhbmluZyBub2JvZHkgY2FuIGJlIHB1bmlzaGVkIHdpdGhvdXQgYSBmYWlyLCBsYXdmdWwgaGVhcmluZy4nLFxuICB9LFxuICAnanVzdGljZS1zb2xkJzoge1xuICAgIGlkOiAnanVzdGljZS1zb2xkJyxcbiAgICB0aXRsZTogJ05ldyBDb25jZXB0OiBFcXVhbCBBY2Nlc3MgdG8gQ291cnRzJyxcbiAgICB0ZXJtOiAnU2VsbGluZyBvciBEZWxheWluZyBKdXN0aWNlJyxcbiAgICBleHBsYW5hdGlvbjpcbiAgICAgICdSb3lhbCBqdWRnZXMgc29tZXRpbWVzIGNoYXJnZWQgc3RlZXAgXCJnaWZ0c1wiIGp1c3QgdG8gaGVhciBhIGNhc2UgcXVpY2tseSwgb3Igc3RhbGxlZCB0cmlhbHMgZm9yIHllYXJzIHVudGlsIGEgZmFtaWx5IHJhbiBvdXQgb2YgbW9uZXkuIENsYXVzZSA0MCBiYW5uZWQgYnV5aW5nIG9yIHN0YWxsaW5nIGNvdXJ0IHZlcmRpY3RzLicsXG4gICAgYW5hbG9neTpcbiAgICAgICdSZWFsLVdvcmxkIExpbms6IEp1c3QgbGlrZSByZWZlcmVlcyBtdXN0IGZvbGxvdyB0aGUgc2FtZSBydWxlYm9vayBmb3IgZXZlcnkgdGVhbSwgQ2xhdXNlIDQwIGVzdGFibGlzaGVkIHRoYXQgY291cnRzIGNhbm5vdCBiZSBib3VnaHQgYnkgdGhlIHdlYWx0aGllc3Qgc2lkZS4nLFxuICB9LFxuICAnd2lkb3dzLXJpZ2h0cyc6IHtcbiAgICBpZDogJ3dpZG93cy1yaWdodHMnLFxuICAgIHRpdGxlOiAnTmV3IENvbmNlcHQ6IFdpZG93cyAmIEZvcmNlZCBNYXJyaWFnZScsXG4gICAgdGVybTogJ1JveWFsIE1hcnJpYWdlIFdhcmRzaGlwJyxcbiAgICBleHBsYW5hdGlvbjpcbiAgICAgICdXaGVuIGEgbm9ibGV3b21hbiB3YXMgd2lkb3dlZCwgdGhlIENyb3duIGNvdWxkIHByZXNzdXJlIGhlciB0byBtYXJyeSBhIHJveWFsIGZhdm9yaXRlXHUyMDE0b3IgcGF5IGEgaHVnZSBmaW5lIHRvIHN0YXkgdW5tYXJyaWVkXHUyMDE0c28gdGhlIENyb3duIGNvdWxkIGNvbnRyb2wgaGVyIGZhbWlseSBsYW5kcy4nLFxuICAgIGFuYWxvZ3k6XG4gICAgICAnUmVhbC1Xb3JsZCBMaW5rOiBDbGF1c2UgOCBwcm90ZWN0ZWQgYSB3aWRvd1x1MjAxOXMgcmlnaHQgdG8ga2VlcCBoZXIgaW5oZXJpdGFuY2UgYW5kIGNob29zZSB3aGV0aGVyIHRvIHJlbWFycnksIHJlY29nbml6aW5nIHBlcnNvbmFsIGxlZ2FsIHN0YW5kaW5nLicsXG4gIH0sXG4gICdjb3VuY2lsLTI1Jzoge1xuICAgIGlkOiAnY291bmNpbC0yNScsXG4gICAgdGl0bGU6ICdOZXcgQ29uY2VwdDogVGhlIENvdW5jaWwgb2YgMjUgKENsYXVzZSA2MSknLFxuICAgIHRlcm06ICdTZWN1cml0eSBDbGF1c2UgJiBDb3VuY2lsIG9mIDI1JyxcbiAgICBleHBsYW5hdGlvbjpcbiAgICAgICdBIHByb21pc2Ugb24gcGFyY2htZW50IG1lYW5zIGxpdHRsZSBpZiBub2JvZHkgY2FuIGVuZm9yY2UgaXQhIENsYXVzZSA2MSBjcmVhdGVkIGEgY29tbWl0dGVlIG9mIDI1IGVsZWN0ZWQgYmFyb25zIHRvIG1vbml0b3IgdGhlIENoYXJ0ZXIgYW5kIGxhd2Z1bGx5IHByZXNzdXJlIHRoZSBDcm93biBpZiBhbnkgY2xhdXNlIHdhcyBicm9rZW4uJyxcbiAgICBhbmFsb2d5OlxuICAgICAgJ1JlYWwtV29ybGQgTGluazogVGhpcyB3YXMgb25lIG9mIGhpc3RvcnlcdTIwMTlzIGJvbGRlc3QgZWFybHkgZXhwZXJpbWVudHMgaW4gXCJjaGVja3MgYW5kIGJhbGFuY2VzXCJcdTIwMTRwdXR0aW5nIHRoZSBsYXcgYWJvdmUgdGhlIHJ1bGVyLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgR1JJRVZBTkNFX0NBU0VTOiBHcmlldmFuY2VDYXNlW10gPSBbXG4gIHtcbiAgICBpZDogJ2Nhc2UtMScsXG4gICAgY2FzZU51bWJlcjogMSxcbiAgICB0aXRsZTogJ1RoZSBBcmJpdHJhcnkgV2FyIFRheCBvZiBLZW50JyxcbiAgICBwZXRpdGlvbmVyOiAnQmFyb24gSHVnaCBvZiBLZW50JyxcbiAgICBzaGlyZTogJ0tlbnRpc2ggRXN0YXRlcycsXG4gICAgZGF0ZTogJ0p1bmUgMTUsIDEyMTUnLFxuICAgIGNvbmNlcHRJZDogJ3NjdXRhZ2UnLFxuICAgIGNvcnJlY3RDbGF1c2VJZDogJ2NsYXVzZS0xMicsXG4gICAgc2VnbWVudHM6IFtcbiAgICAgICdUbyB0aGUgS2VlcGVycyBvZiB0aGUgQ2hhcnRlcjogUm95YWwgdGF4IGNvbGxlY3RvcnMgcm9kZSBpbnRvIG91ciBzaGlyZSBkZW1hbmRpbmcgYSAnLFxuICAgICAge1xuICAgICAgICBpZDogJ2MxLWNsdWUxJyxcbiAgICAgICAgdGV4dDogJ3RyaXBsZSBzY3V0YWdlIHBheW1lbnQgZm9yIGEgZm9yZWlnbiBjYW1wYWlnbicsXG4gICAgICAgIGFuYWx5c2lzOiAnQ2x1ZTogXCJTY3V0YWdlXCIgaXMgYSBmZXVkYWwgd2FyIHRheCBjb2xsZWN0ZWQgaW5zdGVhZCBvZiBtaWxpdGFyeSBzZXJ2aWNlLicsXG4gICAgICAgIGtleXdvcmQ6ICdzY3V0YWdlJyxcbiAgICAgIH0sXG4gICAgICAnIGV2ZW4gdGhvdWdoIHRoZSBhcm15IG5ldmVyIGNyb3NzZWQgdGhlIHNlYS4gV29yc2Ugc3RpbGwsIHRoaXMgbGV2eSB3YXMgb3JkZXJlZCAnLFxuICAgICAge1xuICAgICAgICBpZDogJ2MxLWNsdWUyJyxcbiAgICAgICAgdGV4dDogJ3dpdGhvdXQgY2FsbGluZyBhbnkgY291bmNpbCBvZiB0aGUgcmVhbG0gZm9yIGNvbnNlbnQnLFxuICAgICAgICBhbmFseXNpczogJ0NsdWU6IFRheGluZyB3aXRob3V0IGFza2luZyB0aGUgcmVhbG1cdTIwMTlzIGNvdW5jaWwgdmlvbGF0ZXMgQ29tbW9uIENvdW5zZWwuJyxcbiAgICAgICAga2V5d29yZDogJ2NvbnNlbnQnLFxuICAgICAgfSxcbiAgICAgICcuIFdlIGFzayB0aGF0IHRoZSBDaGFydGVyIGZvcmJpZCBzdWNoIHN1cnByaXNlIGxldmllcy4nLFxuICAgIF0sXG4gICAgc3VjY2Vzc0V4cGxhbmF0aW9uOlxuICAgICAgJ1ZlcmlmaWVkISBDbGF1c2VzIDEyICYgMTQgZm9yYmlkIGV4dHJhb3JkaW5hcnkgc2N1dGFnZSBvciBmZXVkYWwgYWlkcyB1bmxlc3MgYWdyZWVkIHVwb24gYnkgdGhlIENvbW1vbiBDb3Vuc2VsIG9mIHRoZSByZWFsbS4nLFxuICAgIG1vZGVybkNvbm5lY3Rpb246XG4gICAgICAnTW9kZXJuIENvbm5lY3Rpb246IFRoaXMgcHJpbmNpcGxlIGV2b2x2ZWQgaW50byBcIm5vIHRheGF0aW9uIHdpdGhvdXQgcmVwcmVzZW50YXRpb25cIiBhbmQgbW9kZXJuIHBhcmxpYW1lbnRzIHZvdGluZyBvbiBwdWJsaWMgYnVkZ2V0cy4nLFxuICAgIHVubG9ja3NUb29sSWQ6ICdjcm9zcy1yZWYtbGVkZ2VyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FzZS0yJyxcbiAgICBjYXNlTnVtYmVyOiAyLFxuICAgIHRpdGxlOiAnVGhlIFNlaXplZCBXb29kcyBvZiBTaGVyd29vZCcsXG4gICAgcGV0aXRpb25lcjogJ0ZvcmVzdGVyIEFsZGVuIG9mIE5vdHRpbmdoYW0nLFxuICAgIHNoaXJlOiAnTm90dGluZ2hhbXNoaXJlJyxcbiAgICBkYXRlOiAnSnVuZSAxNiwgMTIxNScsXG4gICAgY29uY2VwdElkOiAnZm9yZXN0LWxhdycsXG4gICAgY29ycmVjdENsYXVzZUlkOiAnY2xhdXNlLTQ3JyxcbiAgICBzZWdtZW50czogW1xuICAgICAgJ1RocmVlIHZpbGxhZ2VzIG5lYXIgb3VyIHJpdmVyIGhhZCB0aGVpciBjb21tb24gcGFzdHVyZXMgc3VkZGVubHkgZGVjbGFyZWQgJyxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjMi1jbHVlMScsXG4gICAgICAgIHRleHQ6ICduZXcgUm95YWwgRm9yZXN0IGh1bnRpbmcgZ3JvdW5kcycsXG4gICAgICAgIGFuYWx5c2lzOiAnQ2x1ZTogRXhwYW5kaW5nIFJveWFsIEZvcmVzdHMgc3RyaXBwZWQgdmlsbGFnZXJzIG9mIGxhbmQgdGhleSB1c2VkIGZvciBmb29kIGFuZCBmdWVsLicsXG4gICAgICAgIGtleXdvcmQ6ICdmb3Jlc3QnLFxuICAgICAgfSxcbiAgICAgICcuIFdoZW4gdHdvIGZhcm1lcnMgZ2F0aGVyZWQgZmFsbGVuIGJyYW5jaGVzIGluIHdpbnRlciwgcm95YWwgd2FyZGVucyBpbXBvc2VkICcsXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzItY2x1ZTInLFxuICAgICAgICB0ZXh0OiAnY3J1c2hpbmcgZm9yZXN0LWNvdXJ0IGZpbmVzIHdpdGhvdXQgYSBsb2NhbCBpbnF1aXJ5JyxcbiAgICAgICAgYW5hbHlzaXM6ICdDbHVlOiBBYnVzaXZlIGZvcmVzdCBjdXN0b21zIGFuZCBmaW5lcyBtdXN0IGJlIGludmVzdGlnYXRlZCBhbmQgYWJvbGlzaGVkLicsXG4gICAgICAgIGtleXdvcmQ6ICdmaW5lcycsXG4gICAgICB9LFxuICAgICAgJy4gUmVzdG9yZSBvdXIgd29vZGxhbmRzIHRvIGNvbW1vbiBsYXchJyxcbiAgICBdLFxuICAgIHN1Y2Nlc3NFeHBsYW5hdGlvbjpcbiAgICAgICdWZXJpZmllZCEgQ2xhdXNlcyA0NyAmIDQ4IGltbWVkaWF0ZWx5IGRpc2FmZm9yZXN0ZWQgbmV3bHkgc2VpemVkIHJveWFsIGZvcmVzdHMgYW5kIG9yZGVyZWQgMTIgbG9jYWwga25pZ2h0cyBwZXIgY291bnR5IHRvIGFib2xpc2ggZXZpbCBmb3Jlc3QgY3VzdG9tcy4nLFxuICAgIG1vZGVybkNvbm5lY3Rpb246XG4gICAgICAnTW9kZXJuIENvbm5lY3Rpb246IEdvdmVybm1lbnRzIHRvZGF5IG11c3QgZm9sbG93IHB1YmxpYyBsYXdzIGFuZCBmYWlyIGhlYXJpbmdzIGJlZm9yZSB0YWtpbmcgcHJpdmF0ZSBvciBjb21tdW5pdHkgbGFuZC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXNlLTMnLFxuICAgIGNhc2VOdW1iZXI6IDMsXG4gICAgdGl0bGU6ICdJbXByaXNvbmVkIFdpdGhvdXQgYSBIZWFyaW5nJyxcbiAgICBwZXRpdGlvbmVyOiAnTGFkeSBNYXJnYXJldCBvZiBOb3Jmb2xrJyxcbiAgICBzaGlyZTogJ05vcmZvbGsnLFxuICAgIGRhdGU6ICdKdW5lIDE3LCAxMjE1JyxcbiAgICBjb25jZXB0SWQ6ICdkdWUtcHJvY2VzcycsXG4gICAgY29ycmVjdENsYXVzZUlkOiAnY2xhdXNlLTM5JyxcbiAgICBzZWdtZW50czogW1xuICAgICAgJ0xhc3QgbW9udGgsIHJveWFsIGJhaWxpZmZzIGFycml2ZWQgYXQgZGF3biBhbmQgJyxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjMy1jbHVlMScsXG4gICAgICAgIHRleHQ6ICdsb2NrZWQgbXkgYnJvdGhlciBpbiB0aGUgY2FzdGxlIGR1bmdlb24gYW5kIHNlaXplZCBoaXMgbWFub3InLFxuICAgICAgICBhbmFseXNpczogJ0NsdWU6IEFycmVzdGluZyBzb21lb25lIGFuZCB0YWtpbmcgdGhlaXIgcHJvcGVydHkgYnkgcHVyZSByb3lhbCBvcmRlci4nLFxuICAgICAgICBrZXl3b3JkOiAnaW1wcmlzb25lZCcsXG4gICAgICB9LFxuICAgICAgJy4gTm8gY2hhcmdlcyB3ZXJlIHJlYWQsIGFuZCBoZSByZWNlaXZlZCAnLFxuICAgICAge1xuICAgICAgICBpZDogJ2MzLWNsdWUyJyxcbiAgICAgICAgdGV4dDogJ25vIGxhd2Z1bCBqdWRnbWVudCBieSBoaXMgZXF1YWxzIG9yIGZhaXIgdHJpYWwnLFxuICAgICAgICBhbmFseXNpczogJ0NsdWU6IFNraXBwaW5nIGEgZmFpciBsZWdhbCBqdWRnbWVudCBkaXJlY3RseSBicmVha3MgRHVlIFByb2Nlc3MuJyxcbiAgICAgICAga2V5d29yZDogJ3RyaWFsJyxcbiAgICAgIH0sXG4gICAgICAnLiBNdXN0IGEgZnJlZSBzdWJqZWN0IGxvc2UgbGliZXJ0eSBvbiBhIHdoaW0/JyxcbiAgICBdLFxuICAgIHN1Y2Nlc3NFeHBsYW5hdGlvbjpcbiAgICAgICdWZXJpZmllZCEgQ2xhdXNlIDM5IGlzIHRoZSBtb3N0IGZhbW91cyBzZW50ZW5jZSBpbiBNYWduYSBDYXJ0YTogbm8gZnJlZSBwZXJzb24gbWF5IGJlIGltcHJpc29uZWQgb3Igc3RyaXBwZWQgb2YgcHJvcGVydHkgZXhjZXB0IGJ5IGxhd2Z1bCBqdWRnbWVudCBvciB0aGUgbGF3IG9mIHRoZSBsYW5kLicsXG4gICAgbW9kZXJuQ29ubmVjdGlvbjpcbiAgICAgICdNb2Rlcm4gQ29ubmVjdGlvbjogQ2xhdXNlIDM5IGluc3BpcmVkIGhhYmVhcyBjb3JwdXMsIGp1cnkgdHJpYWxzLCBhbmQgdGhlIER1ZSBQcm9jZXNzIENsYXVzZXMgaW4gbW9kZXJuIGNvbnN0aXR1dGlvbnMgd29ybGR3aWRlLicsXG4gICAgdW5sb2Nrc1Rvb2xJZDogJ3ByZWNlZGVudC10cmFja2VyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FzZS00JyxcbiAgICBjYXNlTnVtYmVyOiA0LFxuICAgIHRpdGxlOiAnVGhlIERlbGF5ZWQgV3JpdCBvZiBZb3JrJyxcbiAgICBwZXRpdGlvbmVyOiAnTWVyY2hhbnQgVGhvbWFzIG9mIFlvcmsnLFxuICAgIHNoaXJlOiAnWW9ya3NoaXJlJyxcbiAgICBkYXRlOiAnSnVuZSAxOCwgMTIxNScsXG4gICAgY29uY2VwdElkOiAnanVzdGljZS1zb2xkJyxcbiAgICBjb3JyZWN0Q2xhdXNlSWQ6ICdjbGF1c2UtNDAnLFxuICAgIHNlZ21lbnRzOiBbXG4gICAgICAnQSB3ZWFsdGh5IHJpdmFsIHNlaXplZCBteSB3b29sIHNoaXBtZW50IGF0IHRoZSBoYXJib3IuIFdoZW4gSSBwZXRpdGlvbmVkIHRoZSByb3lhbCBjb3VydCwgdGhlIGNsZXJrIGRlbWFuZGVkICcsXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzQtY2x1ZTEnLFxuICAgICAgICB0ZXh0OiAnYSBoZWZ0eSBnb2xkIGJyaWJlIGp1c3QgdG8gc2NoZWR1bGUgYSBoZWFyaW5nJyxcbiAgICAgICAgYW5hbHlzaXM6ICdDbHVlOiBDaGFyZ2luZyBicmliZXMgdG8gYWNjZXNzIGEgY291cnRyb29tIG1lYW5zIGp1c3RpY2UgaXMgYmVpbmcgc29sZC4nLFxuICAgICAgICBrZXl3b3JkOiAnYnJpYmUnLFxuICAgICAgfSxcbiAgICAgICcuIEJlY2F1c2UgSSByZWZ1c2VkIHRvIHBheSwgbXkgY2FzZSBoYXMgYmVlbiAnLFxuICAgICAge1xuICAgICAgICBpZDogJ2M0LWNsdWUyJyxcbiAgICAgICAgdGV4dDogJ2RlbGliZXJhdGVseSBzdGFsbGVkIGFuZCBkZWxheWVkIGZvciB0d28gd2ludGVycycsXG4gICAgICAgIGFuYWx5c2lzOiAnQ2x1ZTogSW50ZW50aW9uYWxseSBkZWxheWluZyBhIGNvdXJ0IHJ1bGluZyBkZW5pZXMgZXF1YWwganVzdGljZS4nLFxuICAgICAgICBrZXl3b3JkOiAnZGVsYXknLFxuICAgICAgfSxcbiAgICAgICcuIEdpdmUgbWVyY2hhbnRzIGZhaXIsIHRpbWVseSBjb3VydHMhJyxcbiAgICBdLFxuICAgIHN1Y2Nlc3NFeHBsYW5hdGlvbjpcbiAgICAgICdWZXJpZmllZCEgQ2xhdXNlIDQwIHBsZWRnZXM6IFwiVG8gbm8gb25lIHdpbGwgd2Ugc2VsbCwgdG8gbm8gb25lIGRlbnkgb3IgZGVsYXkgcmlnaHQgb3IganVzdGljZS5cIicsXG4gICAgbW9kZXJuQ29ubmVjdGlvbjpcbiAgICAgICdNb2Rlcm4gQ29ubmVjdGlvbjogTW9kZXJuIGp1ZGljaWFsIGV0aGljcyBiYW4gYnJpYmVyeSBhbmQgZ3VhcmFudGVlIHRoZSByaWdodCB0byBhIHNwZWVkeSwgaW1wYXJ0aWFsIHRyaWFsIHJlZ2FyZGxlc3Mgb2Ygd2VhbHRoLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Nhc2UtNScsXG4gICAgY2FzZU51bWJlcjogNSxcbiAgICB0aXRsZTogJ1RoZSBXaWRvdyBvZiBFc3NleFx1MjAxOXMgSW5oZXJpdGFuY2UnLFxuICAgIHBldGl0aW9uZXI6ICdMYWR5IEVsZWFub3Igb2YgRXNzZXgnLFxuICAgIHNoaXJlOiAnRXNzZXgnLFxuICAgIGRhdGU6ICdKdW5lIDE5LCAxMjE1JyxcbiAgICBjb25jZXB0SWQ6ICd3aWRvd3MtcmlnaHRzJyxcbiAgICBjb3JyZWN0Q2xhdXNlSWQ6ICdjbGF1c2UtOCcsXG4gICAgc2VnbWVudHM6IFtcbiAgICAgICdTaW5jZSBteSBodXNiYW5kIHBhc3NlZCwgcm95YWwgc3Rld2FyZHMgaGF2ZSB0aHJlYXRlbmVkIHRvIHN0cmlwIG15IGVzdGF0ZSB1bmxlc3MgSSAnLFxuICAgICAge1xuICAgICAgICBpZDogJ2M1LWNsdWUxJyxcbiAgICAgICAgdGV4dDogJ21hcnJ5IGEgcm95YWwgb2ZmaWNlciBjaG9zZW4gYWdhaW5zdCBteSB3aWxsJyxcbiAgICAgICAgYW5hbHlzaXM6ICdDbHVlOiBGb3JjaW5nIGEgd2lkb3cgaW50byBtYXJyaWFnZSB0byBjb250cm9sIGhlciBsYW5kIHdhcyBhIHdpZGVzcHJlYWQgZmV1ZGFsIGFidXNlLicsXG4gICAgICAgIGtleXdvcmQ6ICdtYXJyeScsXG4gICAgICB9LFxuICAgICAgJy4gSSBhbSBhICcsXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzUtY2x1ZTInLFxuICAgICAgICB0ZXh0OiAnd2lkb3cgd2hvIHdpc2hlcyB0byBtYW5hZ2UgbXkgb3duIGhvdXNlaG9sZCBpbiBwZWFjZScsXG4gICAgICAgIGFuYWx5c2lzOiAnQ2x1ZTogQ2xhdXNlIDggc3BlY2lmaWNhbGx5IHByb3RlY3RzIGEgd2lkb3dcdTIwMTlzIHJpZ2h0IHRvIHJlbWFpbiB1bm1hcnJpZWQuJyxcbiAgICAgICAga2V5d29yZDogJ3dpZG93JyxcbiAgICAgIH0sXG4gICAgICAnLiBQcm90ZWN0IG91ciByaWdodCB0byBjaG9vc2Ugb3VyIG93biBmdXR1cmUuJyxcbiAgICBdLFxuICAgIHN1Y2Nlc3NFeHBsYW5hdGlvbjpcbiAgICAgICdWZXJpZmllZCEgQ2xhdXNlIDggZ3VhcmFudGVlcyB0aGF0IG5vIHdpZG93IHNoYWxsIGJlIGNvbXBlbGxlZCB0byBtYXJyeSBzbyBsb25nIGFzIHNoZSBwcmVmZXJzIHRvIGxpdmUgd2l0aG91dCBhIGh1c2JhbmQuJyxcbiAgICBtb2Rlcm5Db25uZWN0aW9uOlxuICAgICAgJ01vZGVybiBDb25uZWN0aW9uOiBSZWNvZ25pemluZyBpbmRpdmlkdWFsIGNvbnNlbnQgYW5kIGluaGVyaXRhbmNlIHJpZ2h0cyBsYWlkIGVhcmx5IGdyb3VuZHdvcmsgZm9yIGVxdWFsIGxlZ2FsIHBlcnNvbmhvb2QuJyxcbiAgICB1bmxvY2tzVG9vbElkOiAnaW1wYWN0LW1ldGVyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FzZS02JyxcbiAgICBjYXNlTnVtYmVyOiA2LFxuICAgIHRpdGxlOiAnVGhlIFJveWFsIEJyZWFjaCBFbmZvcmNlbWVudCBBdWRpdCcsXG4gICAgcGV0aXRpb25lcjogJ0Fzc2VtYmx5IG9mIEJhcm9ucyBhdCBSdW5ueW1lZGUnLFxuICAgIHNoaXJlOiAnUnVubnltZWRlIE1lYWRvdycsXG4gICAgZGF0ZTogJ0p1bmUgMTksIDEyMTUnLFxuICAgIGNvbmNlcHRJZDogJ2NvdW5jaWwtMjUnLFxuICAgIGNvcnJlY3RDbGF1c2VJZDogJ2NsYXVzZS02MScsXG4gICAgc2VnbWVudHM6IFtcbiAgICAgICdBcmNoaXZpc3QsIG9uZSBmaW5hbCBjb25zdGl0dXRpb25hbCBxdWVzdGlvbiByZW1haW5zISBXaGF0IGlmIHRoZSBDcm93biBzaWducyB0aGlzIENoYXJ0ZXIgdG9kYXksIHlldCAnLFxuICAgICAge1xuICAgICAgICBpZDogJ2M2LWNsdWUxJyxcbiAgICAgICAgdGV4dDogJ2JyZWFrcyB0aGVzZSBwcm9taXNlcyBhcyBzb29uIGFzIHRoZSBiYXJvbnMgcmlkZSBob21lJyxcbiAgICAgICAgYW5hbHlzaXM6ICdDbHVlOiBXaXRob3V0IGFuIGVuZm9yY2VtZW50IG1lY2hhbmlzbSwgYSBjaGFydGVyIGlzIG9ubHkgaW5rIG9uIHZlbGx1bS4nLFxuICAgICAgICBrZXl3b3JkOiAnYnJlYWNoJyxcbiAgICAgIH0sXG4gICAgICAnPyBXZSBtdXN0IHZlcmlmeSB0aGUgY2xhdXNlIGVtcG93ZXJpbmcgYW4gZWxlY3RlZCAnLFxuICAgICAge1xuICAgICAgICBpZDogJ2M2LWNsdWUyJyxcbiAgICAgICAgdGV4dDogJ0NvdW5jaWwgb2YgMjUgYmFyb25zIHRvIGhvbGQgdGhlIENyb3duIGFjY291bnRhYmxlJyxcbiAgICAgICAgYW5hbHlzaXM6ICdDbHVlOiBDbGF1c2UgNjEgZXN0YWJsaXNoZXMgdGhlIENvdW5jaWwgb2YgMjUgZW5mb3JjZW1lbnQgcHJvY2VkdXJlLicsXG4gICAgICAgIGtleXdvcmQ6ICdjb3VuY2lsJyxcbiAgICAgIH0sXG4gICAgICAnIHVuZGVyIGNsZWFyLCBsYXdmdWwgcnVsZXMuJyxcbiAgICBdLFxuICAgIHN1Y2Nlc3NFeHBsYW5hdGlvbjpcbiAgICAgICdWZXJpZmllZCEgQ2xhdXNlIDYxIGNyZWF0ZWQgdGhlIENvdW5jaWwgb2YgMjUuIE5vdyBjb21wbGV0ZSB0aGUgRW5mb3JjZW1lbnQgUHJvdG9jb2wgQXVkaXQgdG8gY29uZmlybSB0aGUgZXhhY3QgbGF3ZnVsIHN0ZXBzIScsXG4gICAgbW9kZXJuQ29ubmVjdGlvbjpcbiAgICAgICdNb2Rlcm4gQ29ubmVjdGlvbjogQ2xhdXNlIDYxIHBpb25lZXJlZCBjb25zdGl0dXRpb25hbCBjaGVja3MgYW5kIGJhbGFuY2VzXHUyMDE0dGhlIGlkZWEgdGhhdCBpbmRlcGVuZGVudCBpbnN0aXR1dGlvbnMgY2FuIGhvbGQgbGVhZGVycyB0byB0aGUgbGF3LicsXG4gICAgcmVxdWlyZXNFbmZvcmNlbWVudENoZWNrOiB0cnVlLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEVORk9SQ0VNRU5UX09QVElPTlM6IEVuZm9yY2VtZW50T3B0aW9uW10gPSBbXG4gIHtcbiAgICBpZDogJ2VuZi0xJyxcbiAgICB0ZXh0OiAnRm91ciBiYXJvbnMgZnJvbSB0aGUgQ291bmNpbCBmb3JtYWxseSBwcmVzZW50IHRoZSBjaGFydGVyIHZpb2xhdGlvbiB0byB0aGUgQ3Jvd24gYW5kIHJlcXVlc3QgcmVkcmVzcy4nLFxuICAgIGlzTGF3ZnVsOiB0cnVlLFxuICAgIGZlZWRiYWNrOiAnQ29ycmVjdCEgU3RlcCAxIHJlcXVpcmVzIDQgYmFyb25zIHRvIGZvcm1hbGx5IG5vdGlmeSB0aGUgQ3Jvd24gb2YgdGhlIGJyZWFjaC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbmYtMicsXG4gICAgdGV4dDogJ1RoZSBDcm93biBpcyBnaXZlbiBhIDQwLWRheSBncmFjZSBwZXJpb2QgdG8gY29ycmVjdCB0aGUgdmlvbGF0aW9uIHBlYWNlZnVsbHkuJyxcbiAgICBpc0xhd2Z1bDogdHJ1ZSxcbiAgICBmZWVkYmFjazogJ0NvcnJlY3QhIENsYXVzZSA2MSBncmFudHMgNDAgZGF5cyBmb3IgcGVhY2VmdWwgY29ycmVjdGlvbiBiZWZvcmUgZW5mb3JjZW1lbnQgYmVnaW5zLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2VuZi0zJyxcbiAgICB0ZXh0OiAnSWYgdW5jb3JyZWN0ZWQgYWZ0ZXIgNDAgZGF5cywgdGhlIENvdW5jaWwgb2YgMjUgbWF5IGxhd2Z1bGx5IHNlaXplIHJveWFsIGNhc3RsZXMgYW5kIGxhbmRzXHUyMDE0d2hpbGUgc3RyaWN0bHkga2VlcGluZyB0aGUgcm95YWwgZmFtaWx5IHNhZmUuJyxcbiAgICBpc0xhd2Z1bDogdHJ1ZSxcbiAgICBmZWVkYmFjazogJ0NvcnJlY3QhIEVuZm9yY2VtZW50IHRhcmdldGVkIHJveWFsIGFzc2V0cywgbmV2ZXIgaGFybWluZyB0aGUgS2luZywgUXVlZW4sIG9yIHRoZWlyIGNoaWxkcmVuLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2VuZi1iYWQnLFxuICAgIHRleHQ6ICdBbnkgc2luZ2xlIGJhcm9uIG1heSBpbW1lZGlhdGVseSBhcnJlc3QgdGhlIHJveWFsIGZhbWlseSB3aXRob3V0IG5vdGljZSBvciBhIHdhaXRpbmcgcGVyaW9kLicsXG4gICAgaXNMYXdmdWw6IGZhbHNlLFxuICAgIGZlZWRiYWNrOiAnTm90IGxhd2Z1bCB1bmRlciBDbGF1c2UgNjEhIFRoZSBDaGFydGVyIHJlcXVpcmVkIG5vdGljZSBieSA0IGJhcm9ucywgYSA0MC1kYXkgZ3JhY2UgcGVyaW9kLCBhbmQgc3RyaWN0IHNhZmV0eSBmb3IgdGhlIHJveWFsIGZhbWlseS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEFSQ0hJVklTVF9UT09MUzogQXJjaGl2aXN0VG9vbFtdID0gW1xuICB7XG4gICAgaWQ6ICdjcm9zcy1yZWYtbGVkZ2VyJyxcbiAgICBuYW1lOiAnQ3Jvc3MtUmVmZXJlbmNlIExlZGdlcicsXG4gICAgc2hvcnREZXNjOiAnSGlnaGxpZ2h0cyBtYXRjaGluZyBsZWdhbCBrZXl3b3JkcyBiZXR3ZWVuIGluc3BlY3RlZCBjbHVlcyBhbmQgY2xhdXNlcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwcmVjZWRlbnQtdHJhY2tlcicsXG4gICAgbmFtZTogJ1ByZWNlZGVudCBUcmFja2VyJyxcbiAgICBzaG9ydERlc2M6ICdUYWdzIGVhY2ggTWFnbmEgQ2FydGEgY2xhdXNlIHdpdGggaXRzIG1vZGVybiBjb25zdGl0dXRpb25hbCBsZWdhY3kuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnaW1wYWN0LW1ldGVyJyxcbiAgICBuYW1lOiAnQ29uc3RpdHV0aW9uYWwgSW1wYWN0IE1ldGVyJyxcbiAgICBzaG9ydERlc2M6ICdUcmFja3MgaG93IHlvdXIgdmVyaWZpZWQgY2xhdXNlcyBzdHJlbmd0aGVuIHRoZSBSdWxlIG9mIExhdy4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEdMT1NTQVJZX0VOVFJJRVM6IEdsb3NzYXJ5RW50cnlbXSA9IFtcbiAge1xuICAgIGlkOiAnc2N1dGFnZScsXG4gICAgdGVybTogJ1NjdXRhZ2UnLFxuICAgIGNhdGVnb3J5OiAnVGF4YXRpb24nLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnTGl0ZXJhbGx5IFwic2hpZWxkIG1vbmV5XCJcdTIwMTRhIHRheCBtZWRpZXZhbCBiYXJvbnMgcGFpZCB0byB0aGUgS2luZyBpbnN0ZWFkIG9mIHNlbmRpbmcga25pZ2h0cyB0byBmaWdodCBpbiBhIHdhci4nLFxuICAgIG1vZGVybkV4YW1wbGU6ICdNb2Rlcm4gTGluazogRGViYXRlcyBvdmVyIGZhaXIgdGF4YXRpb24gYW5kIG5lZWRpbmcgcHVibGljIHJlcHJlc2VudGF0aXZlcyB0byBhcHByb3ZlIHRheGVzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvbW1vbi1jb3Vuc2VsJyxcbiAgICB0ZXJtOiAnQ29tbW9uIENvdW5zZWwnLFxuICAgIGNhdGVnb3J5OiAnR292ZXJuYW5jZScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdBbiBhc3NlbWJseSBvZiBiYXJvbnMsIGJpc2hvcHMsIGFuZCBhZHZpc2VycyBzdW1tb25lZCB0byBkaXNjdXNzIGFuZCBhcHByb3ZlIGV4dHJhb3JkaW5hcnkgdGF4ZXMuJyxcbiAgICBtb2Rlcm5FeGFtcGxlOiAnTW9kZXJuIExpbms6IEVhcmx5IGFuY2VzdG9yIG9mIFBhcmxpYW1lbnQgYW5kIENvbmdyZXNzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZvcmVzdC1sYXcnLFxuICAgIHRlcm06ICdSb3lhbCBGb3Jlc3QgTGF3JyxcbiAgICBjYXRlZ29yeTogJ1Byb3BlcnR5JyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1NwZWNpYWwgc3RyaWN0IHJ1bGVzIHByb3RlY3Rpbmcgcm95YWwgaHVudGluZyBsYW5kcywgd2hlcmUgb3JkaW5hcnkgdmlsbGFnZXJzIGZhY2VkIGhlYXZ5IGZpbmVzIGZvciBjdXR0aW5nIHdvb2Qgb3IgaHVudGluZy4nLFxuICAgIG1vZGVybkV4YW1wbGU6ICdNb2Rlcm4gTGluazogRmFpciBwcm9wZXJ0eSBsYXdzIGFuZCBsaW1pdHMgb24gZ292ZXJubWVudCBsYW5kIHNlaXp1cmVzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2R1ZS1wcm9jZXNzJyxcbiAgICB0ZXJtOiAnRHVlIFByb2Nlc3MgKENsYXVzZSAzOSknLFxuICAgIGNhdGVnb3J5OiAnSnVzdGljZScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgcnVsZSB0aGF0IG5vIGZyZWUgcGVyc29uIGNhbiBiZSBqYWlsZWQgb3IgaGF2ZSBwcm9wZXJ0eSB0YWtlbiBhd2F5IHdpdGhvdXQgZmFpciwgbGF3ZnVsIHByb2NlZHVyZXMgYW5kIGp1ZGdtZW50LicsXG4gICAgbW9kZXJuRXhhbXBsZTogJ01vZGVybiBMaW5rOiBHdWFyYW50ZWVkIGluIG1vZGVybiBjb3VydHMgdGhyb3VnaCB3YXJyYW50cywgdHJpYWxzLCBhbmQganVyeSBqdWRnbWVudHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnanVzdGljZS1zb2xkJyxcbiAgICB0ZXJtOiAnSW1wYXJ0aWFsIEp1c3RpY2UgKENsYXVzZSA0MCknLFxuICAgIGNhdGVnb3J5OiAnSnVzdGljZScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgcGxlZGdlIHRoYXQgY291cnRzIHdpbGwgbmV2ZXIgc2VsbCB2ZXJkaWN0cyBmb3IgYnJpYmVzLCByZWZ1c2UgdmFsaWQgY2FzZXMsIG9yIHN0YWxsIHRyaWFscyB1bmZhaXJseS4nLFxuICAgIG1vZGVybkV4YW1wbGU6ICdNb2Rlcm4gTGluazogRXF1YWwgYWNjZXNzIHRvIGNvdXJ0cyBhbmQgYW50aS1jb3JydXB0aW9uIHJ1bGVzIGZvciBqdWRnZXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2lkb3dzLXJpZ2h0cycsXG4gICAgdGVybTogJ1dpZG93c1x1MjAxOSBDb25zZW50IChDbGF1c2UgOCknLFxuICAgIGNhdGVnb3J5OiAnUGVyc29uYWwgUmlnaHRzJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ0EgcHJvdGVjdGlvbiBlbnN1cmluZyB3aWRvd3MgY291bGQga2VlcCB0aGVpciBpbmhlcml0YW5jZSBhbmQgY291bGQgbm90IGJlIGZvcmNlZCBpbnRvIG1hcnJpYWdlIGJ5IHJveWFsIG9mZmljaWFscy4nLFxuICAgIG1vZGVybkV4YW1wbGU6ICdNb2Rlcm4gTGluazogTGVnYWwgcHJvdGVjdGlvbiBvZiBwZXJzb25hbCBhdXRvbm9teSBhbmQgaW5oZXJpdGFuY2UuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY291bmNpbC0yNScsXG4gICAgdGVybTogJ0NvdW5jaWwgb2YgMjUgKENsYXVzZSA2MSknLFxuICAgIGNhdGVnb3J5OiAnQWNjb3VudGFiaWxpdHknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBjb21taXR0ZWUgb2YgMjUgZWxlY3RlZCBiYXJvbnMgZW1wb3dlcmVkIHRvIGF1ZGl0IGNoYXJ0ZXIgYnJlYWNoZXMgYW5kIGNvbXBlbCB0aGUgQ3Jvd24gdG8gb2JleSB0aGUgbGF3LicsXG4gICAgbW9kZXJuRXhhbXBsZTogJ01vZGVybiBMaW5rOiBDb25zdGl0dXRpb25hbCBjaGVja3MgYW5kIGJhbGFuY2VzIGJldHdlZW4gYnJhbmNoZXMgb2YgZ292ZXJubWVudC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdydWxlLW9mLWxhdycsXG4gICAgdGVybTogJ1J1bGUgb2YgTGF3JyxcbiAgICBjYXRlZ29yeTogJ0NvcmUgUHJpbmNpcGxlJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1RoZSBmb3VuZGF0aW9uYWwgaWRlYSB0aGF0IHdyaXR0ZW4gbGF3cyBhcHBseSBlcXVhbGx5IHRvIGV2ZXJ5b25lXHUyMDE0ZXZlbiB0aGUgbW9uYXJjaCBvciBoaWdoZXN0IGxlYWRlcnMuJyxcbiAgICBtb2Rlcm5FeGFtcGxlOiAnTW9kZXJuIExpbms6IENvbnN0aXR1dGlvbnMgYW5kIGluZGVwZW5kZW50IGNvdXJ0cyB0aGF0IGJpbmQgZXZlcnkgcHVibGljIG9mZmljaWFsLicsXG4gIH0sXG5dO1xuIiwgImludGVyZmFjZSBQYXJ0aWNsZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBzaXplOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBjb2xvcjogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgRHVzdE1vdGUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgcjogbnVtYmVyO1xuICBzcGVlZFg6IG51bWJlcjtcbiAgc3BlZWRZOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBEZXNrQ2FudmFzIHtcbiAgcHJpdmF0ZSBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEO1xuICBwcml2YXRlIGJnSW1nOiBIVE1MSW1hZ2VFbGVtZW50O1xuICBwcml2YXRlIHF1aWxsSW1nOiBIVE1MSW1hZ2VFbGVtZW50O1xuICBwcml2YXRlIGJnUmVhZHkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBxdWlsbFJlYWR5ID0gZmFsc2U7XG4gIHByaXZhdGUgd2lkdGggPSAxMjgwO1xuICBwcml2YXRlIGhlaWdodCA9IDcyMDtcbiAgcHJpdmF0ZSBkcHIgPSAxO1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHNoYWtlVGltZSA9IDA7XG4gIHByaXZhdGUgc2hha2VNYWcgPSAwO1xuICBwcml2YXRlIG1vdGVzOiBEdXN0TW90ZVtdID0gW107XG4gIHByaXZhdGUgcGFydGljbGVzOiBQYXJ0aWNsZVtdID0gW107XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCkge1xuICAgIHRoaXMuY2FudmFzID0gY2FudmFzO1xuICAgIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuICAgIGlmICghY3R4KSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0NvdWxkIG5vdCBpbml0aWFsaXplIDJEIGNhbnZhcyBjb250ZXh0Jyk7XG4gICAgfVxuICAgIHRoaXMuY3R4ID0gY3R4O1xuXG4gICAgdGhpcy5iZ0ltZyA9IG5ldyBJbWFnZSgpO1xuICAgIHRoaXMuYmdJbWcub25sb2FkID0gKCkgPT4ge1xuICAgICAgdGhpcy5iZ1JlYWR5ID0gdHJ1ZTtcbiAgICB9O1xuICAgIHRoaXMuYmdJbWcuc3JjID0gJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9vYWtfZGVzay5wbmcnO1xuXG4gICAgdGhpcy5xdWlsbEltZyA9IG5ldyBJbWFnZSgpO1xuICAgIHRoaXMucXVpbGxJbWcub25sb2FkID0gKCkgPT4ge1xuICAgICAgdGhpcy5xdWlsbFJlYWR5ID0gdHJ1ZTtcbiAgICB9O1xuICAgIHRoaXMucXVpbGxJbWcuc3JjID0gJ2Fzc2V0cy9zcHJpdGVzL3F1aWxsX2lua3dlbGwucG5nJztcblxuICAgIHRoaXMuaW5pdE1vdGVzKCk7XG4gICAgdGhpcy5yZXNpemUoKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdE1vdGVzKCk6IHZvaWQge1xuICAgIHRoaXMubW90ZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI2OyBpKyspIHtcbiAgICAgIHRoaXMubW90ZXMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCksXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCksXG4gICAgICAgIHI6IDEuMiArIE1hdGgucmFuZG9tKCkgKiAyLjIsXG4gICAgICAgIHNwZWVkWDogMC4wMDQgKyBNYXRoLnJhbmRvbSgpICogMC4wMDgsXG4gICAgICAgIHNwZWVkWTogLTAuMDAzIC0gTWF0aC5yYW5kb20oKSAqIDAuMDA3LFxuICAgICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlc2l6ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuICAgIHRoaXMud2lkdGggPSB3aW5kb3cuaW5uZXJXaWR0aCB8fCAxMjgwO1xuICAgIHRoaXMuaGVpZ2h0ID0gd2luZG93LmlubmVySGVpZ2h0IHx8IDcyMDtcbiAgICB0aGlzLmNhbnZhcy53aWR0aCA9IE1hdGgucm91bmQodGhpcy53aWR0aCAqIHRoaXMuZHByKTtcbiAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKHRoaXMuaGVpZ2h0ICogdGhpcy5kcHIpO1xuICAgIHRoaXMuY3R4LnNldFRyYW5zZm9ybSh0aGlzLmRwciwgMCwgMCwgdGhpcy5kcHIsIDAsIDApO1xuICB9XG5cbiAgcHVibGljIHNwYXduU3RhbXBCdXJzdChzY3JlZW5YPzogbnVtYmVyLCBzY3JlZW5ZPzogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3ggPSBzY3JlZW5YID8/IHRoaXMud2lkdGggKiAwLjU7XG4gICAgY29uc3QgY3kgPSBzY3JlZW5ZID8/IHRoaXMuaGVpZ2h0ICogMC41NTtcbiAgICB0aGlzLnNoYWtlVGltZSA9IDAuMjQ7XG4gICAgdGhpcy5zaGFrZU1hZyA9IDUuNTtcbiAgICBjb25zdCBjb2xvcnMgPSBbJyNjNDI4MjgnLCAnI2U1Yjg1NycsICcjZjdlNGIyJywgJyM5YjFkMWQnXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI4OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZ2xlID0gKE1hdGguUEkgKiAyICogaSkgLyAyOCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMjU7XG4gICAgICBjb25zdCBzcGVlZCA9IDc1ICsgTWF0aC5yYW5kb20oKSAqIDE5MDtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICB4OiBjeCxcbiAgICAgICAgeTogY3ksXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmdsZSkgKiBzcGVlZCxcbiAgICAgICAgdnk6IE1hdGguc2luKGFuZ2xlKSAqIHNwZWVkIC0gMjUsXG4gICAgICAgIHNpemU6IDMgKyBNYXRoLnJhbmRvbSgpICogNC41LFxuICAgICAgICBhbHBoYTogMSxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjM1LFxuICAgICAgICBjb2xvcjogY29sb3JzW2kgJSBjb2xvcnMubGVuZ3RoXSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzcGF3bkluc3BlY3RTcGFya2xlKHNjcmVlblg/OiBudW1iZXIsIHNjcmVlblk/OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IHNjcmVlblggPz8gdGhpcy53aWR0aCAqIDAuMzI7XG4gICAgY29uc3QgY3kgPSBzY3JlZW5ZID8/IHRoaXMuaGVpZ2h0ICogMC40ODtcbiAgICBjb25zdCBjb2xvcnMgPSBbJyNmMmQ1OGEnLCAnI2ZmZjZkYycsICcjZDRhNjRhJ107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxNDsgaSsrKSB7XG4gICAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGNvbnN0IHNwZWVkID0gMzUgKyBNYXRoLnJhbmRvbSgpICogOTU7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeDogY3gsXG4gICAgICAgIHk6IGN5LFxuICAgICAgICB2eDogTWF0aC5jb3MoYW5nbGUpICogc3BlZWQsXG4gICAgICAgIHZ5OiBNYXRoLnNpbihhbmdsZSkgKiBzcGVlZCAtIDE1LFxuICAgICAgICBzaXplOiAyICsgTWF0aC5yYW5kb20oKSAqIDMsXG4gICAgICAgIGFscGhhOiAxLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiAwLjM1ICsgTWF0aC5yYW5kb20oKSAqIDAuMjUsXG4gICAgICAgIGNvbG9yOiBjb2xvcnNbaSAlIGNvbG9ycy5sZW5ndGhdLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNhZmVEdCA9IE1hdGgubWluKE1hdGgubWF4KGR0LCAwKSwgMC4xKTtcbiAgICB0aGlzLmVsYXBzZWQgKz0gc2FmZUR0O1xuXG4gICAgaWYgKHRoaXMuc2hha2VUaW1lID4gMCkge1xuICAgICAgdGhpcy5zaGFrZVRpbWUgPSBNYXRoLm1heCgwLCB0aGlzLnNoYWtlVGltZSAtIHNhZmVEdCk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMubW90ZXMpIHtcbiAgICAgIG0ueCA9IChtLnggKyBtLnNwZWVkWCAqIHNhZmVEdCArIDEpICUgMTtcbiAgICAgIG0ueSA9IChtLnkgKyBtLnNwZWVkWSAqIHNhZmVEdCArIDEpICUgMTtcbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5wYXJ0aWNsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIHAubGlmZSArPSBzYWZlRHQ7XG4gICAgICBpZiAocC5saWZlID49IHAubWF4TGlmZSkge1xuICAgICAgICB0aGlzLnBhcnRpY2xlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgcC54ICs9IHAudnggKiBzYWZlRHQ7XG4gICAgICBwLnkgKz0gcC52eSAqIHNhZmVEdDtcbiAgICAgIHAudnkgKz0gMTgwICogc2FmZUR0O1xuICAgICAgcC5hbHBoYSA9IDEgLSBwLmxpZmUgLyBwLm1heExpZmU7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlbmRlcigpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBjdHguc2F2ZSgpO1xuXG4gICAgaWYgKHRoaXMuc2hha2VUaW1lID4gMCkge1xuICAgICAgY29uc3QgZGVjYXkgPSB0aGlzLnNoYWtlVGltZSAvIDAuMjQ7XG4gICAgICBjb25zdCBveCA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIHRoaXMuc2hha2VNYWcgKiBkZWNheTtcbiAgICAgIGNvbnN0IG95ID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogdGhpcy5zaGFrZU1hZyAqIGRlY2F5O1xuICAgICAgY3R4LnRyYW5zbGF0ZShveCwgb3kpO1xuICAgIH1cblxuICAgIC8vIDEuIE9hayBkZXNrIGJhY2tkcm9wIChjb3ZlciBmaXQpXG4gICAgaWYgKHRoaXMuYmdSZWFkeSkge1xuICAgICAgY29uc3QgaW1nUmF0aW8gPSB0aGlzLmJnSW1nLndpZHRoIC8gdGhpcy5iZ0ltZy5oZWlnaHQ7XG4gICAgICBjb25zdCB2aWV3UmF0aW8gPSB0aGlzLndpZHRoIC8gdGhpcy5oZWlnaHQ7XG4gICAgICBsZXQgZHJhd1cgPSB0aGlzLndpZHRoO1xuICAgICAgbGV0IGRyYXdIID0gdGhpcy5oZWlnaHQ7XG4gICAgICBsZXQgb2Zmc2V0WCA9IDA7XG4gICAgICBsZXQgb2Zmc2V0WSA9IDA7XG4gICAgICBpZiAodmlld1JhdGlvID4gaW1nUmF0aW8pIHtcbiAgICAgICAgZHJhd0ggPSB0aGlzLndpZHRoIC8gaW1nUmF0aW87XG4gICAgICAgIG9mZnNldFkgPSAodGhpcy5oZWlnaHQgLSBkcmF3SCkgKiAwLjU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBkcmF3VyA9IHRoaXMuaGVpZ2h0ICogaW1nUmF0aW87XG4gICAgICAgIG9mZnNldFggPSAodGhpcy53aWR0aCAtIGRyYXdXKSAqIDAuNTtcbiAgICAgIH1cbiAgICAgIGN0eC5kcmF3SW1hZ2UodGhpcy5iZ0ltZywgb2Zmc2V0WCwgb2Zmc2V0WSwgZHJhd1csIGRyYXdIKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgZmFsbGJhY2tHcmFkID0gY3R4LmNyZWF0ZUxpbmVhckdyYWRpZW50KDAsIDAsIHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KTtcbiAgICAgIGZhbGxiYWNrR3JhZC5hZGRDb2xvclN0b3AoMCwgJyM1YTM2MWQnKTtcbiAgICAgIGZhbGxiYWNrR3JhZC5hZGRDb2xvclN0b3AoMC41LCAnIzNiMjIxMycpO1xuICAgICAgZmFsbGJhY2tHcmFkLmFkZENvbG9yU3RvcCgxLCAnIzFkMTAwOCcpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGZhbGxiYWNrR3JhZDtcbiAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG4gICAgfVxuXG4gICAgLy8gMi4gU3VidGxlIGRlY29yYXRpdmUgcXVpbGwgJiBpbmt3ZWxsIHByb3AgaW4gYm90dG9tLWxlZnQgZGVzayBtYXJnaW4gb24gZGVza3RvcFxuICAgIGlmICh0aGlzLnF1aWxsUmVhZHkgJiYgdGhpcy53aWR0aCA+PSA5NjAgJiYgdGhpcy5oZWlnaHQgPj0gNTQwKSB7XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4Lmdsb2JhbEFscGhhID0gMC44MjtcbiAgICAgIGNvbnN0IHByb3BTaXplID0gTWF0aC5taW4oMTMwLCB0aGlzLndpZHRoICogMC4xKTtcbiAgICAgIGN0eC5kcmF3SW1hZ2UodGhpcy5xdWlsbEltZywgMTYsIHRoaXMuaGVpZ2h0IC0gcHJvcFNpemUgLSAxMCwgcHJvcFNpemUsIHByb3BTaXplKTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgLy8gMy4gV2FybSBicmVhdGhpbmcgY2FuZGxlbGlnaHQgZ2xvdyBmcm9tIHRvcC1sZWZ0XG4gICAgY29uc3QgZmxpY2tlciA9IDAuOTIgKyAwLjA4ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMy4xKSAqIE1hdGguY29zKHRoaXMuZWxhcHNlZCAqIDEuOSk7XG4gICAgY29uc3QgY2FuZGxlR3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudChcbiAgICAgIHRoaXMud2lkdGggKiAwLjE2LFxuICAgICAgdGhpcy5oZWlnaHQgKiAwLjEyLFxuICAgICAgMjAsXG4gICAgICB0aGlzLndpZHRoICogMC4yNSxcbiAgICAgIHRoaXMuaGVpZ2h0ICogMC4yOCxcbiAgICAgIE1hdGgubWF4KHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KSAqIDAuODVcbiAgICApO1xuICAgIGNhbmRsZUdyYWQuYWRkQ29sb3JTdG9wKDAsIGByZ2JhKDI1NSwgMTk4LCAxMDgsICR7MC4xOCAqIGZsaWNrZXJ9KWApO1xuICAgIGNhbmRsZUdyYWQuYWRkQ29sb3JTdG9wKDAuNDUsIGByZ2JhKDIxNCwgMTQwLCA1NiwgJHswLjA2ICogZmxpY2tlcn0pYCk7XG4gICAgY2FuZGxlR3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMTIsIDYsIDMsIDAuNDIpJyk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGNhbmRsZUdyYWQ7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KTtcblxuICAgIC8vIDQuIEZsb2F0aW5nIGNhbmRsZWxpZ2h0IGR1c3QgbW90ZXNcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5tb3Rlcykge1xuICAgICAgY29uc3QgYWxwaGEgPSAwLjEyICsgMC4xNiAqICgwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxLjggKyBtLnBoYXNlKSk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gYHJnYmEoMjU1LCAyMjQsIDE1NSwgJHthbHBoYS50b0ZpeGVkKDMpfSlgO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhtLnggKiB0aGlzLndpZHRoLCBtLnkgKiB0aGlzLmhlaWdodCwgbS5yLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgIH1cblxuICAgIC8vIDUuIFRhY3RpbGUgYnVyc3RzICh3YXggc3RhbXAgJiBsZW5zIHNwYXJrbGVzKVxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBhcnRpY2xlcykge1xuICAgICAgY3R4LnNhdmUoKTtcbiAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IE1hdGgubWF4KDAsIHAuYWxwaGEpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IHAuY29sb3I7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHAueCwgcC55LCBwLnNpemUsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgaW5pdEF1ZGlvT25HZXN0dXJlLCBpc011dGVkLCBwbGF5U2Z4LCB0b2dnbGVNdXRlIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQge1xuICBBUkNISVZJU1RfVE9PTFMsXG4gIENIQVJURVJfQ0xBVVNFUyxcbiAgQ09OQ0VQVF9CUklFRlMsXG4gIEVORk9SQ0VNRU5UX09QVElPTlMsXG4gIEdMT1NTQVJZX0VOVFJJRVMsXG4gIEdSSUVWQU5DRV9DQVNFUyxcbn0gZnJvbSAnLi9kYXRhL2NoYXJ0ZXJEYXRhJztcbmltcG9ydCB7IERlc2tDYW52YXMgfSBmcm9tICcuL2Rlc2tDYW52YXMnO1xuaW1wb3J0IHsgQ2x1ZVNlZ21lbnQsIEdhbWVTdGF0ZSwgR3JpZXZhbmNlQ2FzZSwgUGVyc2lzdGVudFJlY29yZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBSRUNPUkRfS0VZID0gJ3J1bm55bWVkZV9jaGFydGVyX3JlY29yZF92MSc7XG5cbmNvbnN0IERFRkFVTFRfUkVDT1JEOiBQZXJzaXN0ZW50UmVjb3JkID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIHNoaWZ0c0NvbXBsZXRlZDogMCxcbiAgYmVzdFJhbms6ICdBcHByZW50aWNlIFNjcmliZScsXG59O1xuXG5mdW5jdGlvbiBjcmVhdGVJbml0aWFsU3RhdGUoKTogR2FtZVN0YXRlIHtcbiAgcmV0dXJuIHtcbiAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgc2NvcmU6IDAsXG4gICAgbGl2ZXM6IDMsXG4gICAgaW50ZWdyaXR5OiAxMDAsXG4gICAgY2FzZUluZGV4OiAwLFxuICAgIHRvdGFsQ2FzZXM6IEdSSUVWQU5DRV9DQVNFUy5sZW5ndGgsXG4gICAgc2VsZWN0ZWRDbGF1c2VJZDogbnVsbCxcbiAgICBpbnNwZWN0ZWRDbHVlSWRzOiBbXSxcbiAgICBjYXNlVmVyaWZpZWQ6IGZhbHNlLFxuICAgIGF0dGVtcHRzT25DYXNlOiAwLFxuICAgIHRvdGFsQXR0ZW1wdHM6IDAsXG4gICAgY29ycmVjdEZpcnN0VHJ5OiAwLFxuICAgIHR1dG9yaWFsQWN0aXZlOiB0cnVlLFxuICAgIHR1dG9yaWFsU3RlcDogMSxcbiAgICBhY3RpdmVNb2RhbDogJ25vbmUnLFxuICAgIGFjdGl2ZUJyaWVmSWQ6IG51bGwsXG4gICAgc2VlbkJyaWVmSWRzOiBbXSxcbiAgICB1bmxvY2tlZFRvb2xJZHM6IFtdLFxuICAgIGVuZm9yY2VtZW50VmVyaWZpZWRJZHM6IFtdLFxuICAgIGVuZm9yY2VtZW50RmVlZGJhY2s6IG51bGwsXG4gICAgZmVlZGJhY2s6IG51bGwsXG4gICAgbXV0ZWQ6IGlzTXV0ZWQoKSxcbiAgICBwbGF5ZXI6IHtcbiAgICAgIHg6IDAsXG4gICAgICB5OiAwLFxuICAgICAgcmFuazogJ0FwcHJlbnRpY2UgU2NyaWJlJyxcbiAgICB9LFxuICB9O1xufVxuXG5jbGFzcyBSdW5ueW1lZGVDaGFydGVyR2FtZSB7XG4gIHB1YmxpYyBzdGF0ZTogR2FtZVN0YXRlO1xuICBwcml2YXRlIHJlY29yZDogUGVyc2lzdGVudFJlY29yZCA9IHsgLi4uREVGQVVMVF9SRUNPUkQgfTtcbiAgcHJpdmF0ZSB1aVJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRlc2tDYW52YXM6IERlc2tDYW52YXM7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgcmFmSWQgPSAwO1xuICBwcml2YXRlIGxhc3RUcyA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rlc2stY2FudmFzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQgfCBudWxsO1xuICAgIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290Jyk7XG4gICAgaWYgKCFjYW52YXMgfHwgIXVpUm9vdCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdNaXNzaW5nICNkZXNrLWNhbnZhcyBvciAjdWktcm9vdCcpO1xuICAgIH1cbiAgICB0aGlzLnVpUm9vdCA9IHVpUm9vdDtcbiAgICB0aGlzLmRlc2tDYW52YXMgPSBuZXcgRGVza0NhbnZhcyhjYW52YXMpO1xuICAgIHRoaXMuc3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcblxuICAgIHRoaXMuYmluZEdsb2JhbEV2ZW50cygpO1xuICAgIHRoaXMubG9hZFBlcnNpc3RlbnRSZWNvcmQoKTtcbiAgICB0aGlzLnJlbmRlclVJKCk7XG4gICAgdGhpcy5zdGFydExvb3AoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgbG9hZFBlcnNpc3RlbnRSZWNvcmQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNhdmVkID0gYXdhaXQgbG9hZFN0YXRlPFBlcnNpc3RlbnRSZWNvcmQ+KFJFQ09SRF9LRVksIERFRkFVTFRfUkVDT1JEKTtcbiAgICAgIGlmIChzYXZlZCAmJiB0eXBlb2Ygc2F2ZWQuYmVzdFNjb3JlID09PSAnbnVtYmVyJykge1xuICAgICAgICB0aGlzLnJlY29yZCA9IHNhdmVkO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbGJhY2sgdG8gZGVmYXVsdCByZWNvcmRcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNhdmVQZXJzaXN0ZW50UmVjb3JkKCk6IHZvaWQge1xuICAgIGNvbnN0IHJhbmsgPSB0aGlzLmNvbXB1dGVSYW5rKCk7XG4gICAgdGhpcy5zdGF0ZS5wbGF5ZXIucmFuayA9IHJhbms7XG4gICAgY29uc3QgbmV4dFJlY29yZDogUGVyc2lzdGVudFJlY29yZCA9IHtcbiAgICAgIGJlc3RTY29yZTogTWF0aC5tYXgodGhpcy5yZWNvcmQuYmVzdFNjb3JlLCB0aGlzLnN0YXRlLnNjb3JlKSxcbiAgICAgIHNoaWZ0c0NvbXBsZXRlZDogdGhpcy5yZWNvcmQuc2hpZnRzQ29tcGxldGVkICsgMSxcbiAgICAgIGJlc3RSYW5rOiB0aGlzLnN0YXRlLnNjb3JlID49IHRoaXMucmVjb3JkLmJlc3RTY29yZSA/IHJhbmsgOiB0aGlzLnJlY29yZC5iZXN0UmFuayxcbiAgICB9O1xuICAgIHRoaXMucmVjb3JkID0gbmV4dFJlY29yZDtcbiAgICBzYXZlU3RhdGUoUkVDT1JEX0tFWSwgbmV4dFJlY29yZCkuY2F0Y2goKCkgPT4ge30pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kR2xvYmFsRXZlbnRzKCk6IHZvaWQge1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCAoKSA9PiB7XG4gICAgICB0aGlzLmRlc2tDYW52YXMucmVzaXplKCk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChldjogS2V5Ym9hcmRFdmVudCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIGlmIChldi5rZXkgPT09ICdFbnRlcicgfHwgZXYua2V5ID09PSAnICcpIHtcbiAgICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHRoaXMuc3RhcnRTaGlmdCgpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKGV2LmtleSA9PT0gJ0VzY2FwZScgJiYgdGhpcy5zdGF0ZS5hY3RpdmVNb2RhbCAhPT0gJ25vbmUnICYmIHRoaXMuc3RhdGUuYWN0aXZlTW9kYWwgIT09ICdzdW1tYXJ5Jykge1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAoZXYua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdnJyAmJiB0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZU1vZGFsID09PSAnZ2xvc3NhcnknKSB7XG4gICAgICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5hY3RpdmVNb2RhbCA9PT0gJ25vbmUnKSB7XG4gICAgICAgICAgdGhpcy5vcGVuR2xvc3NhcnkoKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmIChldi5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ20nKSB7XG4gICAgICAgIHRoaXMuaGFuZGxlVG9nZ2xlTXV0ZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMuc3RhdGUuYWN0aXZlTW9kYWwgPT09ICdub25lJykge1xuICAgICAgICBjb25zdCBpZHggPSBOdW1iZXIucGFyc2VJbnQoZXYua2V5LCAxMCk7XG4gICAgICAgIGlmIChpZHggPj0gMSAmJiBpZHggPD0gQ0hBUlRFUl9DTEFVU0VTLmxlbmd0aCAmJiAhdGhpcy5zdGF0ZS5jYXNlVmVyaWZpZWQpIHtcbiAgICAgICAgICB0aGlzLnNlbGVjdENsYXVzZShDSEFSVEVSX0NMQVVTRVNbaWR4IC0gMV0uaWQpO1xuICAgICAgICB9IGVsc2UgaWYgKGV2LmtleSA9PT0gJ0VudGVyJykge1xuICAgICAgICAgIGlmICh0aGlzLnN0YXRlLmNhc2VWZXJpZmllZCkge1xuICAgICAgICAgICAgdGhpcy5hZHZhbmNlQWZ0ZXJWZXJpZmllZCgpO1xuICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5zZWxlY3RlZENsYXVzZUlkKSB7XG4gICAgICAgICAgICB0aGlzLnZlcmlmeUFuZFN0YW1wKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0TG9vcCgpOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RUcyA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgIGNvbnN0IHRpY2sgPSAobm93OiBudW1iZXIpID0+IHtcbiAgICAgIGNvbnN0IGR0ID0gKG5vdyAtIHRoaXMubGFzdFRzKSAvIDEwMDA7XG4gICAgICB0aGlzLmxhc3RUcyA9IG5vdztcbiAgICAgIGlmICghdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5kZXNrQ2FudmFzLnN0ZXAoZHQpO1xuICAgICAgICB0aGlzLmRlc2tDYW52YXMucmVuZGVyKCk7XG4gICAgICB9XG4gICAgICB0aGlzLnJhZklkID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICAgIH07XG4gICAgdGhpcy5yYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcbiAgfVxuXG4gIHB1YmxpYyBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgdGhpcy5kZXNrQ2FudmFzLnN0ZXAoZHQpO1xuICAgIH1cbiAgICB0aGlzLmRlc2tDYW52YXMucmVuZGVyKCk7XG4gIH1cblxuICBwdWJsaWMgcGF1c2UoKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJlc3VtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRDYXNlKCk6IEdyaWV2YW5jZUNhc2Uge1xuICAgIHJldHVybiBHUklFVkFOQ0VfQ0FTRVNbTWF0aC5taW4odGhpcy5zdGF0ZS5jYXNlSW5kZXgsIEdSSUVWQU5DRV9DQVNFUy5sZW5ndGggLSAxKV07XG4gIH1cblxuICBwdWJsaWMgc3RhcnRTaGlmdCgpOiB2b2lkIHtcbiAgICBpbml0QXVkaW9Pbkdlc3R1cmUoKTtcbiAgICBwbGF5U2Z4KCdydXN0bGUnKTtcbiAgICB0aGlzLnN0YXRlID0gY3JlYXRlSW5pdGlhbFN0YXRlKCk7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5zdGF0ZS5tdXRlZCA9IGlzTXV0ZWQoKTtcbiAgICB0aGlzLnJlbmRlclVJKCk7XG4gIH1cblxuICBwdWJsaWMgb3Blbkdsb3NzYXJ5KCk6IHZvaWQge1xuICAgIGluaXRBdWRpb09uR2VzdHVyZSgpO1xuICAgIHBsYXlTZngoJ3BvcHVwJyk7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVNb2RhbCA9ICdnbG9zc2FyeSc7XG4gICAgdGhpcy5yZW5kZXJVSSgpO1xuICB9XG5cbiAgcHVibGljIGNsb3NlTW9kYWwoKTogdm9pZCB7XG4gICAgaW5pdEF1ZGlvT25HZXN0dXJlKCk7XG4gICAgcGxheVNmeCgncXVpbGwnKTtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZU1vZGFsID0gJ25vbmUnO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlQnJpZWZJZCA9IG51bGw7XG4gICAgdGhpcy5yZW5kZXJVSSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVUb2dnbGVNdXRlKCk6IHZvaWQge1xuICAgIGluaXRBdWRpb09uR2VzdHVyZSgpO1xuICAgIHRoaXMuc3RhdGUubXV0ZWQgPSB0b2dnbGVNdXRlKCk7XG4gICAgdGhpcy5yZW5kZXJVSSgpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQ29uY2VwdEJyaWVmSWZOZXcoY29uY2VwdElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zZWVuQnJpZWZJZHMuaW5jbHVkZXMoY29uY2VwdElkKSkgcmV0dXJuO1xuICAgIGlmICghQ09OQ0VQVF9CUklFRlNbY29uY2VwdElkXSkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuc2VlbkJyaWVmSWRzLnB1c2goY29uY2VwdElkKTtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUJyaWVmSWQgPSBjb25jZXB0SWQ7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVNb2RhbCA9ICdicmllZic7XG4gICAgcGxheVNmeCgncG9wdXAnKTtcbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZVR1dG9yaWFsU3RlcCh0YXJnZXRTdGVwOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUpIHJldHVybjtcbiAgICBpZiAodGFyZ2V0U3RlcCA+IHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwKSB7XG4gICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9IHRhcmdldFN0ZXA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBpbnNwZWN0Q2x1ZShjbHVlSWQ6IHN0cmluZywgZXY/OiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gICAgaW5pdEF1ZGlvT25HZXN0dXJlKCk7XG4gICAgaWYgKCF0aGlzLnN0YXRlLmluc3BlY3RlZENsdWVJZHMuaW5jbHVkZXMoY2x1ZUlkKSkge1xuICAgICAgdGhpcy5zdGF0ZS5pbnNwZWN0ZWRDbHVlSWRzLnB1c2goY2x1ZUlkKTtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMjU7XG4gICAgICBwbGF5U2Z4KCdpbnNwZWN0Jyk7XG4gICAgICB0aGlzLmRlc2tDYW52YXMuc3Bhd25JbnNwZWN0U3BhcmtsZShldj8uY2xpZW50WCwgZXY/LmNsaWVudFkpO1xuICAgIH0gZWxzZSB7XG4gICAgICBwbGF5U2Z4KCdxdWlsbCcpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlICYmIHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwIDw9IDIpIHtcbiAgICAgIHRoaXMuYWR2YW5jZVR1dG9yaWFsU3RlcCgzKTtcbiAgICB9XG4gICAgdGhpcy5yZW5kZXJVSSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZWxlY3RDbGF1c2UoY2xhdXNlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLmNhc2VWZXJpZmllZCkgcmV0dXJuO1xuICAgIGluaXRBdWRpb09uR2VzdHVyZSgpO1xuICAgIHBsYXlTZngoJ3F1aWxsJyk7XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZENsYXVzZUlkID0gY2xhdXNlSWQ7XG4gICAgdGhpcy5zdGF0ZS5mZWVkYmFjayA9IG51bGw7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSAmJiB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9PT0gMykge1xuICAgICAgdGhpcy5hZHZhbmNlVHV0b3JpYWxTdGVwKDQpO1xuICAgIH1cbiAgICB0aGlzLnJlbmRlclVJKCk7XG4gIH1cblxuICBwcml2YXRlIHZlcmlmeUFuZFN0YW1wKGV2PzogTW91c2VFdmVudCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLmNhc2VWZXJpZmllZCB8fCAhdGhpcy5zdGF0ZS5zZWxlY3RlZENsYXVzZUlkKSByZXR1cm47XG4gICAgaW5pdEF1ZGlvT25HZXN0dXJlKCk7XG4gICAgY29uc3QgY3VycmVudENhc2UgPSB0aGlzLmdldEN1cnJlbnRDYXNlKCk7XG4gICAgdGhpcy5zdGF0ZS5hdHRlbXB0c09uQ2FzZSArPSAxO1xuICAgIHRoaXMuc3RhdGUudG90YWxBdHRlbXB0cyArPSAxO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUuc2VsZWN0ZWRDbGF1c2VJZCA9PT0gY3VycmVudENhc2UuY29ycmVjdENsYXVzZUlkKSB7XG4gICAgICB0aGlzLnN0YXRlLmNhc2VWZXJpZmllZCA9IHRydWU7XG4gICAgICBjb25zdCBmaXJzdFRyeUJvbnVzID0gdGhpcy5zdGF0ZS5hdHRlbXB0c09uQ2FzZSA9PT0gMSA/IDE1MCA6IDkwO1xuICAgICAgaWYgKHRoaXMuc3RhdGUuYXR0ZW1wdHNPbkNhc2UgPT09IDEpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5jb3JyZWN0Rmlyc3RUcnkgKz0gMTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gZmlyc3RUcnlCb251cztcbiAgICAgIHRoaXMuc3RhdGUucGxheWVyLnJhbmsgPSB0aGlzLmNvbXB1dGVSYW5rKCk7XG5cbiAgICAgIGlmIChjdXJyZW50Q2FzZS51bmxvY2tzVG9vbElkICYmICF0aGlzLnN0YXRlLnVubG9ja2VkVG9vbElkcy5pbmNsdWRlcyhjdXJyZW50Q2FzZS51bmxvY2tzVG9vbElkKSkge1xuICAgICAgICB0aGlzLnN0YXRlLnVubG9ja2VkVG9vbElkcy5wdXNoKGN1cnJlbnRDYXNlLnVubG9ja3NUb29sSWQpO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5zdGF0ZS50dXRvcmlhbEFjdGl2ZSkge1xuICAgICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwID0gMDtcbiAgICAgIH1cblxuICAgICAgdGhpcy5zdGF0ZS5mZWVkYmFjayA9IHtcbiAgICAgICAgdHlwZTogJ3N1Y2Nlc3MnLFxuICAgICAgICBtZXNzYWdlOiBjdXJyZW50Q2FzZS5zdWNjZXNzRXhwbGFuYXRpb24sXG4gICAgICAgIG1vZGVybk5vdGU6IGN1cnJlbnRDYXNlLm1vZGVybkNvbm5lY3Rpb24sXG4gICAgICB9O1xuXG4gICAgICBwbGF5U2Z4KCdzdGFtcCcpO1xuICAgICAgc2V0VGltZW91dCgoKSA9PiBwbGF5U2Z4KCdzdWNjZXNzJyksIDE2MCk7XG4gICAgICB0aGlzLmRlc2tDYW52YXMuc3Bhd25TdGFtcEJ1cnN0KGV2Py5jbGllbnRYLCBldj8uY2xpZW50WSk7XG4gICAgICB0aGlzLnJlbmRlclVJKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGUuaW50ZWdyaXR5ID0gTWF0aC5tYXgoMjUsIHRoaXMuc3RhdGUuaW50ZWdyaXR5IC0gMTApO1xuICAgICAgdGhpcy5zdGF0ZS5saXZlcyA9IE1hdGgubWF4KDEsIHRoaXMuc3RhdGUubGl2ZXMgLSAodGhpcy5zdGF0ZS5hdHRlbXB0c09uQ2FzZSA+PSAzID8gMSA6IDApKTtcbiAgICAgIGNvbnN0IHBpY2tlZCA9IENIQVJURVJfQ0xBVVNFUy5maW5kKChjKSA9PiBjLmlkID09PSB0aGlzLnN0YXRlLnNlbGVjdGVkQ2xhdXNlSWQpO1xuICAgICAgdGhpcy5zdGF0ZS5mZWVkYmFjayA9IHtcbiAgICAgICAgdHlwZTogJ2Vycm9yJyxcbiAgICAgICAgbWVzc2FnZTogYCR7cGlja2VkPy5udW1iZXJMYWJlbCA/PyAnVGhhdCBjbGF1c2UnfSBhZGRyZXNzZXMgXCIke3BpY2tlZD8uc2hvcnRUaXRsZSA/PyAnYSBkaWZmZXJlbnQgcmlnaHQnfVwiLiBJbnNwZWN0IHRoZSBoaWdobGlnaHRlZCBjbHVlcyBvbiB0aGUgbGVmdCBzY3JvbGwgYW5kIG1hdGNoIHRoZSBleGFjdCBncmlldmFuY2UuYCxcbiAgICAgIH07XG4gICAgICBwbGF5U2Z4KCdlcnJvcicpO1xuICAgICAgdGhpcy5yZW5kZXJVSSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZUFmdGVyVmVyaWZpZWQoKTogdm9pZCB7XG4gICAgaW5pdEF1ZGlvT25HZXN0dXJlKCk7XG4gICAgY29uc3QgY3VycmVudENhc2UgPSB0aGlzLmdldEN1cnJlbnRDYXNlKCk7XG5cbiAgICAvLyBDYXNlIDYgcmVxdWlyZXMgdGhlIENvdW5jaWwgb2YgMjUgRW5mb3JjZW1lbnQgVmVyaWZpY2F0aW9uIENoZWNrIGJlZm9yZSByYXRpZmljYXRpb24hXG4gICAgaWYgKGN1cnJlbnRDYXNlLnJlcXVpcmVzRW5mb3JjZW1lbnRDaGVjayAmJiB0aGlzLnN0YXRlLmVuZm9yY2VtZW50VmVyaWZpZWRJZHMubGVuZ3RoIDwgMykge1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVNb2RhbCA9ICdlbmZvcmNlbWVudCc7XG4gICAgICB0aGlzLnN0YXRlLmVuZm9yY2VtZW50RmVlZGJhY2sgPSBudWxsO1xuICAgICAgcGxheVNmeCgncG9wdXAnKTtcbiAgICAgIHRoaXMucmVuZGVyVUkoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5jYXNlSW5kZXggKyAxIDwgR1JJRVZBTkNFX0NBU0VTLmxlbmd0aCkge1xuICAgICAgdGhpcy5zdGF0ZS5jYXNlSW5kZXggKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRDbGF1c2VJZCA9IG51bGw7XG4gICAgICB0aGlzLnN0YXRlLmluc3BlY3RlZENsdWVJZHMgPSBbXTtcbiAgICAgIHRoaXMuc3RhdGUuY2FzZVZlcmlmaWVkID0gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLmF0dGVtcHRzT25DYXNlID0gMDtcbiAgICAgIHRoaXMuc3RhdGUuZmVlZGJhY2sgPSBudWxsO1xuICAgICAgcGxheVNmeCgncnVzdGxlJyk7XG5cbiAgICAgIGNvbnN0IG5leHRDYXNlID0gdGhpcy5nZXRDdXJyZW50Q2FzZSgpO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdEJyaWVmSWZOZXcobmV4dENhc2UuY29uY2VwdElkKTtcbiAgICAgIHRoaXMucmVuZGVyVUkoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5maW5pc2hTaGlmdCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlRW5mb3JjZW1lbnRQaWNrKG9wdGlvbklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpbml0QXVkaW9Pbkdlc3R1cmUoKTtcbiAgICBjb25zdCBvcHQgPSBFTkZPUkNFTUVOVF9PUFRJT05TLmZpbmQoKG8pID0+IG8uaWQgPT09IG9wdGlvbklkKTtcbiAgICBpZiAoIW9wdCkgcmV0dXJuO1xuXG4gICAgaWYgKG9wdC5pc0xhd2Z1bCkge1xuICAgICAgaWYgKCF0aGlzLnN0YXRlLmVuZm9yY2VtZW50VmVyaWZpZWRJZHMuaW5jbHVkZXMob3B0LmlkKSkge1xuICAgICAgICB0aGlzLnN0YXRlLmVuZm9yY2VtZW50VmVyaWZpZWRJZHMucHVzaChvcHQuaWQpO1xuICAgICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDYwO1xuICAgICAgICBwbGF5U2Z4KCdpbnNwZWN0Jyk7XG4gICAgICB9XG4gICAgICB0aGlzLnN0YXRlLmVuZm9yY2VtZW50RmVlZGJhY2sgPSBvcHQuZmVlZGJhY2s7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5lbmZvcmNlbWVudFZlcmlmaWVkSWRzLmxlbmd0aCA+PSAzKSB7XG4gICAgICAgIHBsYXlTZngoJ3N1Y2Nlc3MnKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5pbnRlZ3JpdHkgPSBNYXRoLm1heCgyNSwgdGhpcy5zdGF0ZS5pbnRlZ3JpdHkgLSA1KTtcbiAgICAgIHRoaXMuc3RhdGUuZW5mb3JjZW1lbnRGZWVkYmFjayA9IG9wdC5mZWVkYmFjaztcbiAgICAgIHBsYXlTZngoJ2Vycm9yJyk7XG4gICAgfVxuICAgIHRoaXMucmVuZGVyVUkoKTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoU2hpZnQoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlTW9kYWwgPSAnc3VtbWFyeSc7XG4gICAgdGhpcy5zYXZlUGVyc2lzdGVudFJlY29yZCgpO1xuICAgIHBsYXlTZngoJ3N1Y2Nlc3MnKTtcbiAgICB0aGlzLmRlc2tDYW52YXMuc3Bhd25TdGFtcEJ1cnN0KCk7XG4gICAgdGhpcy5yZW5kZXJVSSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlUmFuaygpOiBzdHJpbmcge1xuICAgIGNvbnN0IGFjY3VyYWN5ID0gdGhpcy5nZXRBY2N1cmFjeVBlcmNlbnQoKTtcbiAgICBpZiAoYWNjdXJhY3kgPj0gOTAgJiYgdGhpcy5zdGF0ZS5pbnRlZ3JpdHkgPj0gOTApIHJldHVybiAnR3JhbmQgS2VlcGVyIG9mIHRoZSBSb2xscyc7XG4gICAgaWYgKGFjY3VyYWN5ID49IDcwKSByZXR1cm4gJ1NlbmlvciBDaGFydGVyIEFyY2hpdmlzdCc7XG4gICAgcmV0dXJuICdSb3lhbCBTY3JpYmUgQXBwcmVudGljZSc7XG4gIH1cblxuICBwcml2YXRlIGdldEFjY3VyYWN5UGVyY2VudCgpOiBudW1iZXIge1xuICAgIGlmICh0aGlzLnN0YXRlLnRvdGFsQXR0ZW1wdHMgPT09IDApIHJldHVybiAxMDA7XG4gICAgY29uc3Qgc29sdmVkID0gdGhpcy5zdGF0ZS5jYXNlSW5kZXggKyAodGhpcy5zdGF0ZS5jYXNlVmVyaWZpZWQgPyAxIDogMCk7XG4gICAgcmV0dXJuIE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCgoc29sdmVkIC8gdGhpcy5zdGF0ZS50b3RhbEF0dGVtcHRzKSAqIDEwMCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRJbnNwZWN0ZWRLZXl3b3JkcygpOiBTZXQ8c3RyaW5nPiB7XG4gICAgY29uc3QgY3VycmVudENhc2UgPSB0aGlzLmdldEN1cnJlbnRDYXNlKCk7XG4gICAgY29uc3Qga3dzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgZm9yIChjb25zdCBzZWcgb2YgY3VycmVudENhc2Uuc2VnbWVudHMpIHtcbiAgICAgIGlmICh0eXBlb2Ygc2VnICE9PSAnc3RyaW5nJyAmJiB0aGlzLnN0YXRlLmluc3BlY3RlZENsdWVJZHMuaW5jbHVkZXMoc2VnLmlkKSkge1xuICAgICAgICBrd3MuYWRkKHNlZy5rZXl3b3JkLnRvTG93ZXJDYXNlKCkpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4ga3dzO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRDYXNlQ2x1ZXMoYzogR3JpZXZhbmNlQ2FzZSk6IENsdWVTZWdtZW50W10ge1xuICAgIHJldHVybiBjLnNlZ21lbnRzLmZpbHRlcigocyk6IHMgaXMgQ2x1ZVNlZ21lbnQgPT4gdHlwZW9mIHMgIT09ICdzdHJpbmcnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVUkoKTogdm9pZCB7XG4gICAgdGhpcy51aVJvb3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMucmVuZGVyVGl0bGVTY3JlZW4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlckh1ZEJhcigpO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUgJiYgdGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5yZW5kZXJUdXRvcmlhbFN0cmlwKCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMucmVuZGVyVG9vbHNTdHJpcCgpO1xuICAgICAgdGhpcy5yZW5kZXJEZXNrV29ya3NwYWNlKCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlTW9kYWwgPT09ICdicmllZicpIHtcbiAgICAgIHRoaXMucmVuZGVyQ29uY2VwdEJyaWVmTW9kYWwoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuYWN0aXZlTW9kYWwgPT09ICdnbG9zc2FyeScpIHtcbiAgICAgIHRoaXMucmVuZGVyR2xvc3NhcnlNb2RhbCgpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5hY3RpdmVNb2RhbCA9PT0gJ2VuZm9yY2VtZW50Jykge1xuICAgICAgdGhpcy5yZW5kZXJFbmZvcmNlbWVudE1vZGFsKCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLmFjdGl2ZU1vZGFsID09PSAnc3VtbWFyeScgfHwgdGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVuZGVyU3VtbWFyeU1vZGFsKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUaXRsZVNjcmVlbigpOiB2b2lkIHtcbiAgICBjb25zdCB3cmFwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgd3JhcC5jbGFzc05hbWUgPSAndGl0bGUtc2NyZWVuJztcblxuICAgIGNvbnN0IGJlc3ROb3RlID1cbiAgICAgIHRoaXMucmVjb3JkLnNoaWZ0c0NvbXBsZXRlZCA+IDBcbiAgICAgICAgPyBgPGRpdiBjbGFzcz1cImNhc2UtbWV0YVwiIHN0eWxlPVwibWFyZ2luLXRvcDoxMHB4O1wiPkJlc3QgUmVjb3JkOiA8c3Ryb25nPiR7dGhpcy5yZWNvcmQuYmVzdFNjb3JlfSBwdHM8L3N0cm9uZz4gXHUyMDIyICR7dGhpcy5yZWNvcmQuYmVzdFJhbmt9PC9kaXY+YFxuICAgICAgICA6ICcnO1xuXG4gICAgd3JhcC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtYmFubmVyXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1lbWJsZW0tcm93XCI+XG4gICAgICAgICAgPGltZyBjbGFzcz1cInRpdGxlLXNlYWwtaW1nXCIgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvd2F4X3NlYWxfdmVyaWZpZWQucG5nXCIgYWx0PVwiUm95YWwgQ2hhcnRlciBTZWFsXCIgLz5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInRpdGxlLXllYXItcGlsbFwiPlJ1bm55bWVkZSBcdTIwMjIgSnVuZSAxMjE1PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGgxIGNsYXNzPVwidGl0bGUtaGVhZGluZ1wiPlJ1bm55bWVkZSBDaGFydGVyIERlc2s8L2gxPlxuICAgICAgICA8cCBjbGFzcz1cInRpdGxlLXN1YnRpdGxlXCI+XG4gICAgICAgICAgU3RlcCBpbnRvIHRoZSByb2xlIG9mIGEgPHN0cm9uZz5NZWRpZXZhbCBDb25zdGl0dXRpb25hbCBBcmNoaXZpc3Q8L3N0cm9uZz4uIEF1ZGl0IHJlYWwgZmV1ZGFsIGdyaWV2YW5jZXMsXG4gICAgICAgICAgaW5zcGVjdCBjbHVlcyB3aXRoIHlvdXIgbWFnbmlmeWluZyBnbGFzcywgbWF0Y2ggTWFnbmEgQ2FydGEgY2xhdXNlcywgYW5kIHZlcmlmeSB0aGUgQ291bmNpbCBvZiAyNS5cbiAgICAgICAgPC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtcGlsbGFyc1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXItY2FyZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhci10aXRsZVwiPjEuIEluc3BlY3QgQ2x1ZXM8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXItdGV4dFwiPkV4YW1pbmUgYmFyb25pYWwgc2Nyb2xscyB0byB1bmNvdmVyIGhpZGRlbiBmZXVkYWwgYWJ1c2VzIGluIHBsYWluIEVuZ2xpc2guPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhci1jYXJkXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLXRpdGxlXCI+Mi4gTWF0Y2ggQ2xhdXNlczwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGxhci10ZXh0XCI+UGFpciBlYWNoIGdyaWV2YW5jZSB3aXRoIHRoZSByaWdodCAxMjE1IE1hZ25hIENhcnRhIGFydGljbGUgYW5kIHN0YW1wIHRoZSB3YXggc2VhbC48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLWNhcmRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXItdGl0bGVcIj4zLiBFbmZvcmNlIHRoZSBMYXc8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXItdGV4dFwiPlZlcmlmeSB0aGUgQ291bmNpbCBvZiAyNSBlbmZvcmNlbWVudCBydWxlcyBhbmQgc2VlIGhvdyAxMjE1IHNoYXBlcyBtb2Rlcm4gcmlnaHRzLjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWFjdGlvbnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXN0YXJ0LXNoaWZ0XCIgY2xhc3M9XCJidG4tcHJpbWFyeVwiIHR5cGU9XCJidXR0b25cIj5CZWdpbiBBcmNoaXZpc3QgU2hpZnQ8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgICR7YmVzdE5vdGV9XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy51aVJvb3QuYXBwZW5kQ2hpbGQod3JhcCk7XG4gICAgY29uc3Qgc3RhcnRCdG4gPSB3cmFwLnF1ZXJ5U2VsZWN0b3IoJyNidG4tc3RhcnQtc2hpZnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudCB8IG51bGw7XG4gICAgc3RhcnRCdG4/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zdGFydFNoaWZ0KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJIdWRCYXIoKTogdm9pZCB7XG4gICAgY29uc3QgaHVkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaGVhZGVyJyk7XG4gICAgaHVkLmNsYXNzTmFtZSA9ICdodWQtYmFyJztcblxuICAgIGNvbnN0IGNhc2VMYWJlbCA9IGAke01hdGgubWluKHRoaXMuc3RhdGUuY2FzZUluZGV4ICsgMSwgdGhpcy5zdGF0ZS50b3RhbENhc2VzKX0vJHt0aGlzLnN0YXRlLnRvdGFsQ2FzZXN9YDtcbiAgICBjb25zdCBtdXRlTGFiZWwgPSB0aGlzLnN0YXRlLm11dGVkID8gJ1x1RDgzRFx1REQwNyBNdXRlZCcgOiAnXHVEODNEXHVERDBBIFNvdW5kJztcblxuICAgIGh1ZC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiaHVkLWJyYW5kXCI+XG4gICAgICAgIDxpbWcgY2xhc3M9XCJodWQtc2VhbC1taW5pXCIgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvd2F4X3NlYWxfdmVyaWZpZWQucG5nXCIgYWx0PVwiXCIgLz5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC10aXRsZS1ncm91cFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtdGl0bGVcIj5SdW5ueW1lZGUgQ2hhcnRlciBEZXNrPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1zdWJ0aXRsZVwiPjEyMTUgQ29uc3RpdHV0aW9uYWwgQXVkaXQ8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJodWQtbWV0cmljc1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLXBpbGxcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldHJpYy1sYWJlbFwiPkNhc2U8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZXRyaWMtdmFsdWVcIj4ke2Nhc2VMYWJlbH08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLXBpbGxcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldHJpYy1sYWJlbFwiPkludGVncml0eTwvc3Bhbj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaW50ZWdyaXR5LWJhci13cmFwXCIgYXJpYS1sYWJlbD1cIkNoYXJ0ZXIgSW50ZWdyaXR5ICR7dGhpcy5zdGF0ZS5pbnRlZ3JpdHl9JVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImludGVncml0eS1iYXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHt0aGlzLnN0YXRlLmludGVncml0eX0lXCI+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZXRyaWMtdmFsdWVcIj4ke3RoaXMuc3RhdGUuaW50ZWdyaXR5fSU8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0cmljLXBpbGxcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldHJpYy1sYWJlbFwiPlNjb3JlPC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWV0cmljLXZhbHVlXCI+JHt0aGlzLnN0YXRlLnNjb3JlfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJodWQtY29udHJvbHNcIj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1nbG9zc2FyeVwiIGNsYXNzPVwiYnRuLXNlY29uZGFyeSBodWQtYnRuXCIgdHlwZT1cImJ1dHRvblwiIHRpdGxlPVwiT3BlbiBBcmNoaXZpc3QncyBHbG9zc2FyeSAoRylcIj5cdUQ4M0RcdURDRDYgR2xvc3Nhcnk8L2J1dHRvbj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1tdXRlXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5IGh1ZC1idG5cIiB0eXBlPVwiYnV0dG9uXCIgdGl0bGU9XCJUb2dnbGUgQXVkaW8gKE0pXCI+JHttdXRlTGFiZWx9PC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy51aVJvb3QuYXBwZW5kQ2hpbGQoaHVkKTtcbiAgICBodWQucXVlcnlTZWxlY3RvcignI2J0bi1nbG9zc2FyeScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMub3Blbkdsb3NzYXJ5KCkpO1xuICAgIGh1ZC5xdWVyeVNlbGVjdG9yKCcjYnRuLW11dGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmhhbmRsZVRvZ2dsZU11dGUoKSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclR1dG9yaWFsU3RyaXAoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RyaXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBzdHJpcC5jbGFzc05hbWUgPSAndHV0b3JpYWwtc3RyaXAnO1xuXG4gICAgY29uc3Qgc3RlcHM6IFJlY29yZDxudW1iZXIsIHsgdGFnOiBzdHJpbmc7IG1zZzogc3RyaW5nOyBidG4/OiBzdHJpbmcgfT4gPSB7XG4gICAgICAxOiB7XG4gICAgICAgIHRhZzogJ1R1dG9yaWFsIFx1MjAyMiBTdGVwIDEgb2YgNCBcdTIwMTQgV2VsY29tZSwgQXJjaGl2aXN0IScsXG4gICAgICAgIG1zZzogJ0Jhcm9ucyBoYXZlIGJyb3VnaHQgdGhlaXIgZ3JpZXZhbmNlcyB0byBSdW5ueW1lZGUuIEZpcnN0LCBsZXRcdTIwMTlzIGxlYXJuIHdoYXQgXCJTY3V0YWdlXCIgbWVhbnMsIHRoZW4gaW5zcGVjdCB5b3VyIGZpcnN0IHNjcm9sbC4nLFxuICAgICAgICBidG46ICdJbnNwZWN0IEZpcnN0IENsdWUgXHUyMTkyJyxcbiAgICAgIH0sXG4gICAgICAyOiB7XG4gICAgICAgIHRhZzogJ1R1dG9yaWFsIFx1MjAyMiBTdGVwIDIgb2YgNCBcdTIwMTQgTWFnbmlmeWluZyBHbGFzcyBJbnNwZWN0aW9uJyxcbiAgICAgICAgbXNnOiAnVGFwIG9yIGNsaWNrIGFueSBnbG93aW5nIGdvbGRlbiBjbHVlIHBocmFzZSBvbiB0aGUgQmFyb25pYWwgR3JpZXZhbmNlIFNjcm9sbCAobGVmdCkgdG8gZXhhbWluZSBpdCB3aXRoIHlvdXIgbGVucy4nLFxuICAgICAgfSxcbiAgICAgIDM6IHtcbiAgICAgICAgdGFnOiAnVHV0b3JpYWwgXHUyMDIyIFN0ZXAgMyBvZiA0IFx1MjAxNCBNYXRjaCB0aGUgQ2hhcnRlciBDbGF1c2UnLFxuICAgICAgICBtc2c6ICdHcmVhdCBjYXRjaCEgTm93IHNlbGVjdCB0aGUgbWF0Y2hpbmcgTWFnbmEgQ2FydGEgYXJ0aWNsZSBmcm9tIHRoZSBDaGFydGVyIFRyYXkgb24gdGhlIHJpZ2h0IChsb29rIGZvciBTY3V0YWdlICYgQ29tbW9uIENvdW5zZWwpLicsXG4gICAgICB9LFxuICAgICAgNDoge1xuICAgICAgICB0YWc6ICdUdXRvcmlhbCBcdTIwMjIgU3RlcCA0IG9mIDQgXHUyMDE0IFZlcmlmeSAmIFN0YW1wJyxcbiAgICAgICAgbXNnOiAnWW91XHUyMDE5dmUgc2VsZWN0ZWQgYSBjbGF1c2UhIFByZXNzIHRoZSByZWQgXCJWZXJpZnkgJiBTdGFtcFwiIGJ1dHRvbiB0byBzZWFsIHlvdXIgb2ZmaWNpYWwgcnVsaW5nIGluIGNyaW1zb24gd2F4LicsXG4gICAgICB9LFxuICAgIH07XG5cbiAgICBjb25zdCBjdXJyZW50ID0gc3RlcHNbdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXBdID8/IHN0ZXBzWzJdO1xuICAgIGNvbnN0IGFjdGlvbkh0bWwgPSBjdXJyZW50LmJ0blxuICAgICAgPyBgPGJ1dHRvbiBpZD1cImJ0bi10dXQtbmV4dFwiIGNsYXNzPVwiYnRuLXNlY29uZGFyeSBidG4tdmVsbHVtXCIgdHlwZT1cImJ1dHRvblwiIHN0eWxlPVwibWluLWhlaWdodDozOHB4O3BhZGRpbmc6NnB4IDEycHg7Zm9udC1zaXplOjEzcHg7XCI+JHtjdXJyZW50LmJ0bn08L2J1dHRvbj5gXG4gICAgICA6ICcnO1xuXG4gICAgc3RyaXAuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLWxlZnRcIj5cbiAgICAgICAgPGltZyBjbGFzcz1cInR1dG9yaWFsLWF2YXRhclwiIHNyYz1cImFzc2V0cy9zcHJpdGVzL2FyY2hpdmlzdF9wb3J0cmFpdC5wbmdcIiBhbHQ9XCJDaGllZiBBcmNoaXZpc3RcIiAvPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0dXRvcmlhbC1zdGVwLXRhZ1wiPiR7Y3VycmVudC50YWd9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInR1dG9yaWFsLXRleHRcIj4ke2N1cnJlbnQubXNnfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgJHthY3Rpb25IdG1sfVxuICAgIGA7XG5cbiAgICB0aGlzLnVpUm9vdC5hcHBlbmRDaGlsZChzdHJpcCk7XG4gICAgc3RyaXAucXVlcnlTZWxlY3RvcignI2J0bi10dXQtbmV4dCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGluaXRBdWRpb09uR2VzdHVyZSgpO1xuICAgICAgdGhpcy5hZHZhbmNlVHV0b3JpYWxTdGVwKDIpO1xuICAgICAgdGhpcy50cmlnZ2VyQ29uY2VwdEJyaWVmSWZOZXcoJ3NjdXRhZ2UnKTtcbiAgICAgIHRoaXMucmVuZGVyVUkoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVG9vbHNTdHJpcCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdHJpcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHN0cmlwLmNsYXNzTmFtZSA9ICd0b29scy1zdHJpcCc7XG5cbiAgICBmb3IgKGNvbnN0IHRvb2wgb2YgQVJDSElWSVNUX1RPT0xTKSB7XG4gICAgICBjb25zdCB1bmxvY2tlZCA9IHRoaXMuc3RhdGUudW5sb2NrZWRUb29sSWRzLmluY2x1ZGVzKHRvb2wuaWQpO1xuICAgICAgY29uc3QgY2hpcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2hpcC5jbGFzc05hbWUgPSBgdG9vbC1jaGlwICR7dW5sb2NrZWQgPyAnYWN0aXZlJyA6ICdsb2NrZWQnfWA7XG4gICAgICBjaGlwLnRpdGxlID0gdG9vbC5zaG9ydERlc2M7XG4gICAgICBjaGlwLnRleHRDb250ZW50ID0gdW5sb2NrZWQgPyBgXHUyNzEzICR7dG9vbC5uYW1lfWAgOiBgXHVEODNEXHVERDEyICR7dG9vbC5uYW1lfWA7XG4gICAgICBzdHJpcC5hcHBlbmRDaGlsZChjaGlwKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS51bmxvY2tlZFRvb2xJZHMuaW5jbHVkZXMoJ2ltcGFjdC1tZXRlcicpKSB7XG4gICAgICBjb25zdCBpbXBhY3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGltcGFjdC5jbGFzc05hbWUgPSAndG9vbC1jaGlwIGFjdGl2ZSc7XG4gICAgICBjb25zdCBwY3QgPSBNYXRoLnJvdW5kKCgodGhpcy5zdGF0ZS5jYXNlSW5kZXggKyAodGhpcy5zdGF0ZS5jYXNlVmVyaWZpZWQgPyAxIDogMCkpIC8gdGhpcy5zdGF0ZS50b3RhbENhc2VzKSAqIDEwMCk7XG4gICAgICBpbXBhY3QudGV4dENvbnRlbnQgPSBgXHUyNjk2IFJ1bGUgb2YgTGF3IFByb2dyZXNzOiAke3BjdH0lYDtcbiAgICAgIHN0cmlwLmFwcGVuZENoaWxkKGltcGFjdCk7XG4gICAgfVxuXG4gICAgdGhpcy51aVJvb3QuYXBwZW5kQ2hpbGQoc3RyaXApO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEZXNrV29ya3NwYWNlKCk6IHZvaWQge1xuICAgIGNvbnN0IHdvcmtzcGFjZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ21haW4nKTtcbiAgICB3b3Jrc3BhY2UuY2xhc3NOYW1lID0gJ2Rlc2std29ya3NwYWNlJztcblxuICAgIGNvbnN0IGN1cnJlbnRDYXNlID0gdGhpcy5nZXRDdXJyZW50Q2FzZSgpO1xuICAgIGNvbnN0IGNhc2VDbHVlcyA9IHRoaXMuZ2V0Q2FzZUNsdWVzKGN1cnJlbnRDYXNlKTtcbiAgICBjb25zdCBpbnNwZWN0ZWRDb3VudCA9IGNhc2VDbHVlcy5maWx0ZXIoKGMpID0+IHRoaXMuc3RhdGUuaW5zcGVjdGVkQ2x1ZUlkcy5pbmNsdWRlcyhjLmlkKSkubGVuZ3RoO1xuXG4gICAgLy8gTEVGVDogQmFyb25pYWwgR3JpZXZhbmNlIFNjcm9sbFxuICAgIGNvbnN0IHNjcm9sbFBhbmVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc2VjdGlvbicpO1xuICAgIHNjcm9sbFBhbmVsLmNsYXNzTmFtZSA9ICdncmlldmFuY2Utc2Nyb2xsJztcblxuICAgIGNvbnN0IGhlYWRlckh0bWwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwic2Nyb2xsLWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXNlLWtpY2tlclwiPkJhcm9uaWFsIEdyaWV2YW5jZSAjJHtjdXJyZW50Q2FzZS5jYXNlTnVtYmVyfSBcdTIwMjIgJHtjdXJyZW50Q2FzZS5kYXRlfTwvZGl2PlxuICAgICAgICAgIDxoMiBjbGFzcz1cImNhc2UtdGl0bGVcIj4ke2N1cnJlbnRDYXNlLnRpdGxlfTwvaDI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhc2UtbWV0YVwiPlBldGl0aW9uZXI6IDxzdHJvbmc+JHtjdXJyZW50Q2FzZS5wZXRpdGlvbmVyfTwvc3Ryb25nPiAoJHtjdXJyZW50Q2FzZS5zaGlyZX0pPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibGVucy1zdGF0dXMtYmFkZ2VcIiB0aXRsZT1cIkNsaWNrIGhpZ2hsaWdodGVkIHBocmFzZXMgdG8gaW5zcGVjdCB3aXRoIHlvdXIgbWFnbmlmeWluZyBnbGFzc1wiPlxuICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvbWFnbmlmeWluZ19nbGFzcy5wbmdcIiBhbHQ9XCJcIiAvPlxuICAgICAgICAgIDxzcGFuPiR7aW5zcGVjdGVkQ291bnR9LyR7Y2FzZUNsdWVzLmxlbmd0aH0gQ2x1ZXM8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IGJvZHlEaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBib2R5RGl2LmNsYXNzTmFtZSA9ICdncmlldmFuY2UtYm9keSc7XG5cbiAgICBmb3IgKGNvbnN0IHNlZyBvZiBjdXJyZW50Q2FzZS5zZWdtZW50cykge1xuICAgICAgaWYgKHR5cGVvZiBzZWcgPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIGJvZHlEaXYuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoc2VnKSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBzcGFuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIHNwYW4udHlwZSA9ICdidXR0b24nO1xuICAgICAgICBjb25zdCBpc0luc3BlY3RlZCA9IHRoaXMuc3RhdGUuaW5zcGVjdGVkQ2x1ZUlkcy5pbmNsdWRlcyhzZWcuaWQpO1xuICAgICAgICBjb25zdCBwdWxzZSA9IHRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUgJiYgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPT09IDIgJiYgIWlzSW5zcGVjdGVkO1xuICAgICAgICBzcGFuLmNsYXNzTmFtZSA9IGBjbHVlLWNoaXAgJHtpc0luc3BlY3RlZCA/ICdpbnNwZWN0ZWQnIDogJyd9ICR7cHVsc2UgPyAndHV0b3JpYWwtcHVsc2UnIDogJyd9YDtcbiAgICAgICAgc3Bhbi50ZXh0Q29udGVudCA9IHNlZy50ZXh0O1xuICAgICAgICBzcGFuLnN0eWxlLmJvcmRlciA9ICdub25lJztcbiAgICAgICAgc3Bhbi5zdHlsZS5mb250ID0gJ2luaGVyaXQnO1xuICAgICAgICBzcGFuLnN0eWxlLmZvbnRXZWlnaHQgPSAnNzAwJztcbiAgICAgICAgc3Bhbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChldikgPT4gdGhpcy5pbnNwZWN0Q2x1ZShzZWcuaWQsIGV2KSk7XG4gICAgICAgIGJvZHlEaXYuYXBwZW5kQ2hpbGQoc3Bhbik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgaW5zcGVjdG9yQm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgaW5zcGVjdG9yQm94LmNsYXNzTmFtZSA9ICdjbHVlLWluc3BlY3Rvci1ib3gnO1xuICAgIGNvbnN0IGluc3BlY3RlZE5vdGVzID0gY2FzZUNsdWVzLmZpbHRlcigoYykgPT4gdGhpcy5zdGF0ZS5pbnNwZWN0ZWRDbHVlSWRzLmluY2x1ZGVzKGMuaWQpKTtcbiAgICBpbnNwZWN0b3JCb3guaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImluc3BlY3Rvci1oZWFkZXJcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImluc3BlY3Rvci10aXRsZVwiPlxuICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvbWFnbmlmeWluZ19nbGFzcy5wbmdcIiBhbHQ9XCJcIiAvPlxuICAgICAgICAgIDxzcGFuPk1hZ25pZnlpbmcgR2xhc3MgQW5hbHlzaXM8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8c3BhbiBjbGFzcz1cImluc3BlY3Rvci1jb3VudFwiPiR7aW5zcGVjdGVkTm90ZXMubGVuZ3RofSBvZiAke2Nhc2VDbHVlcy5sZW5ndGh9IGluc3BlY3RlZDwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImNsdWUtbm90ZXMtbGlzdFwiPlxuICAgICAgICAke1xuICAgICAgICAgIGluc3BlY3RlZE5vdGVzLmxlbmd0aCA+IDBcbiAgICAgICAgICAgID8gaW5zcGVjdGVkTm90ZXMubWFwKChjKSA9PiBgPGRpdiBjbGFzcz1cImNsdWUtbm90ZS1pdGVtXCI+JHtjLmFuYWx5c2lzfTwvZGl2PmApLmpvaW4oJycpXG4gICAgICAgICAgICA6IGA8ZGl2IGNsYXNzPVwiY2x1ZS1ub3RlLXBsYWNlaG9sZGVyXCI+Q2xpY2sgb3IgdGFwIGFueSBnb2xkZW4gaGlnaGxpZ2h0ZWQgcGhyYXNlIGFib3ZlIHRvIGV4YW1pbmUgaXQgdW5kZXIgdGhlIG1hZ25pZnlpbmcgZ2xhc3MuPC9kaXY+YFxuICAgICAgICB9XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgc2Nyb2xsUGFuZWwuaW5uZXJIVE1MID0gaGVhZGVySHRtbDtcbiAgICBzY3JvbGxQYW5lbC5hcHBlbmRDaGlsZChib2R5RGl2KTtcbiAgICBzY3JvbGxQYW5lbC5hcHBlbmRDaGlsZChpbnNwZWN0b3JCb3gpO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUuY2FzZVZlcmlmaWVkKSB7XG4gICAgICBjb25zdCBzZWFsSW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG4gICAgICBzZWFsSW1nLnNyYyA9ICdhc3NldHMvc3ByaXRlcy93YXhfc2VhbF92ZXJpZmllZC5wbmcnO1xuICAgICAgc2VhbEltZy5hbHQgPSAnVmVyaWZpZWQgV2F4IFNlYWwnO1xuICAgICAgc2VhbEltZy5jbGFzc05hbWUgPSAnc3RhbXBlZC1zZWFsLW92ZXJsYXknO1xuICAgICAgc2Nyb2xsUGFuZWwuYXBwZW5kQ2hpbGQoc2VhbEltZyk7XG4gICAgfVxuXG4gICAgLy8gUklHSFQ6IE1hZ25hIENhcnRhIEFydGljbGUgVHJheVxuICAgIGNvbnN0IHRyYXlQYW5lbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NlY3Rpb24nKTtcbiAgICB0cmF5UGFuZWwuY2xhc3NOYW1lID0gJ2NoYXJ0ZXItdHJheSc7XG5cbiAgICBjb25zdCBoYXNMZWRnZXIgPSB0aGlzLnN0YXRlLnVubG9ja2VkVG9vbElkcy5pbmNsdWRlcygnY3Jvc3MtcmVmLWxlZGdlcicpO1xuICAgIGNvbnN0IGhhc1ByZWNlZGVudCA9IHRoaXMuc3RhdGUudW5sb2NrZWRUb29sSWRzLmluY2x1ZGVzKCdwcmVjZWRlbnQtdHJhY2tlcicpO1xuICAgIGNvbnN0IGluc3BlY3RlZEtleXdvcmRzID0gdGhpcy5nZXRJbnNwZWN0ZWRLZXl3b3JkcygpO1xuXG4gICAgdHJheVBhbmVsLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0cmF5LWhlYWRlclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidHJheS10aXRsZVwiPk1hZ25hIENhcnRhIEFydGljbGVzICgxMjE1KTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidHJheS1oaW50XCI+U2VsZWN0IG1hdGNoaW5nIGNsYXVzZTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IGNsYXVzZUxpc3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBjbGF1c2VMaXN0LmNsYXNzTmFtZSA9ICdjbGF1c2UtbGlzdCc7XG5cbiAgICBDSEFSVEVSX0NMQVVTRVMuZm9yRWFjaCgoY2xhdXNlLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSB0aGlzLnN0YXRlLnNlbGVjdGVkQ2xhdXNlSWQgPT09IGNsYXVzZS5pZDtcbiAgICAgIGNvbnN0IGxlZGdlck1hdGNoZXMgPVxuICAgICAgICBoYXNMZWRnZXIgJiYgY2xhdXNlLmtleXdvcmRzLnNvbWUoKGt3KSA9PiBpbnNwZWN0ZWRLZXl3b3Jkcy5oYXMoa3cudG9Mb3dlckNhc2UoKSkpO1xuICAgICAgY29uc3QgcHVsc2UgPVxuICAgICAgICB0aGlzLnN0YXRlLnR1dG9yaWFsQWN0aXZlICYmXG4gICAgICAgIHRoaXMuc3RhdGUudHV0b3JpYWxTdGVwID09PSAzICYmXG4gICAgICAgIGNsYXVzZS5pZCA9PT0gY3VycmVudENhc2UuY29ycmVjdENsYXVzZUlkO1xuXG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBjYXJkLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gYGNsYXVzZS1jYXJkICR7aXNTZWxlY3RlZCA/ICdzZWxlY3RlZCcgOiAnJ30gJHtsZWRnZXJNYXRjaGVzID8gJ2xlZGdlci1tYXRjaCcgOiAnJ30gJHtwdWxzZSA/ICd0dXRvcmlhbC1wdWxzZScgOiAnJ31gO1xuICAgICAgY2FyZC5kaXNhYmxlZCA9IHRoaXMuc3RhdGUuY2FzZVZlcmlmaWVkO1xuXG4gICAgICBjb25zdCBiYWRnZXM6IHN0cmluZ1tdID0gW107XG4gICAgICBpZiAobGVkZ2VyTWF0Y2hlcykge1xuICAgICAgICBiYWRnZXMucHVzaChgPHNwYW4gY2xhc3M9XCJsZWRnZXItdGFnXCI+TGVkZ2VyIE1hdGNoPC9zcGFuPmApO1xuICAgICAgfVxuICAgICAgaWYgKGhhc1ByZWNlZGVudCkge1xuICAgICAgICBiYWRnZXMucHVzaChgPHNwYW4gY2xhc3M9XCJwcmVjZWRlbnQtdGFnXCI+JHtjbGF1c2UucHJlY2VkZW50QmFkZ2V9PC9zcGFuPmApO1xuICAgICAgfVxuXG4gICAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImNsYXVzZS10b3Atcm93XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjbGF1c2UtbnVtXCI+JHtpZHggKyAxfS4gJHtjbGF1c2UubnVtYmVyTGFiZWx9IFx1MjAxNCAke2NsYXVzZS5zaG9ydFRpdGxlfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNsYXVzZS1iYWRnZXNcIj4ke2JhZGdlcy5qb2luKCcnKX08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2xhdXNlLXN1bW1hcnlcIj4ke2NsYXVzZS5zdW1tYXJ5fTwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY2FyZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2VsZWN0Q2xhdXNlKGNsYXVzZS5pZCkpO1xuICAgICAgY2xhdXNlTGlzdC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9KTtcblxuICAgIHRyYXlQYW5lbC5hcHBlbmRDaGlsZChjbGF1c2VMaXN0KTtcblxuICAgIGNvbnN0IGZvb3RlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGZvb3Rlci5jbGFzc05hbWUgPSAndHJheS1mb290ZXInO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUuZmVlZGJhY2spIHtcbiAgICAgIGNvbnN0IGZiID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBmYi5jbGFzc05hbWUgPSBgZmVlZGJhY2stYmFubmVyICR7dGhpcy5zdGF0ZS5mZWVkYmFjay50eXBlfWA7XG4gICAgICBmYi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXY+JHt0aGlzLnN0YXRlLmZlZWRiYWNrLm1lc3NhZ2V9PC9kaXY+XG4gICAgICAgICR7dGhpcy5zdGF0ZS5mZWVkYmFjay5tb2Rlcm5Ob3RlID8gYDxkaXYgY2xhc3M9XCJtb2Rlcm4tbm90ZVwiPlx1RDgzQ1x1REYwRCAke3RoaXMuc3RhdGUuZmVlZGJhY2subW9kZXJuTm90ZX08L2Rpdj5gIDogJyd9XG4gICAgICBgO1xuICAgICAgZm9vdGVyLmFwcGVuZENoaWxkKGZiKTtcbiAgICB9XG5cbiAgICBjb25zdCBhY3Rpb25Sb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBhY3Rpb25Sb3cuY2xhc3NOYW1lID0gJ3N0YW1wLWFjdGlvbi1yb3cnO1xuXG4gICAgaWYgKCF0aGlzLnN0YXRlLmNhc2VWZXJpZmllZCkge1xuICAgICAgY29uc3Qgc3RhbXBCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHN0YW1wQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIHN0YW1wQnRuLmlkID0gJ2J0bi12ZXJpZnktc3RhbXAnO1xuICAgICAgY29uc3QgcHVsc2VTdGFtcCA9IHRoaXMuc3RhdGUudHV0b3JpYWxBY3RpdmUgJiYgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPT09IDQ7XG4gICAgICBzdGFtcEJ0bi5jbGFzc05hbWUgPSBgYnRuLXByaW1hcnkgYnRuLXN0YW1wICR7cHVsc2VTdGFtcCA/ICd0dXRvcmlhbC1wdWxzZScgOiAnJ31gO1xuICAgICAgc3RhbXBCdG4uZGlzYWJsZWQgPSAhdGhpcy5zdGF0ZS5zZWxlY3RlZENsYXVzZUlkO1xuICAgICAgc3RhbXBCdG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL3dheF9zZWFsX3ZlcmlmaWVkLnBuZ1wiIGFsdD1cIlwiIC8+XG4gICAgICAgIDxzcGFuPiR7dGhpcy5zdGF0ZS5zZWxlY3RlZENsYXVzZUlkID8gJ1ZlcmlmeSAmIFN0YW1wIFNlYWwnIDogJ1NlbGVjdCBhIENsYXVzZSB0byBTdGFtcCd9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIHN0YW1wQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2KSA9PiB0aGlzLnZlcmlmeUFuZFN0YW1wKGV2KSk7XG4gICAgICBhY3Rpb25Sb3cuYXBwZW5kQ2hpbGQoc3RhbXBCdG4pO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBuZXh0QnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBuZXh0QnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIG5leHRCdG4uaWQgPSAnYnRuLW5leHQtY2FzZSc7XG4gICAgICBuZXh0QnRuLmNsYXNzTmFtZSA9ICdidG4tcHJpbWFyeSBidG4tc3RhbXAnO1xuICAgICAgY29uc3QgaXNMYXN0ID0gdGhpcy5zdGF0ZS5jYXNlSW5kZXggKyAxID49IEdSSUVWQU5DRV9DQVNFUy5sZW5ndGg7XG4gICAgICBjb25zdCBsYWJlbCA9IGN1cnJlbnRDYXNlLnJlcXVpcmVzRW5mb3JjZW1lbnRDaGVja1xuICAgICAgICA/ICdBdWRpdCBDb3VuY2lsIG9mIDI1IEVuZm9yY2VtZW50IFx1MjE5MidcbiAgICAgICAgOiBpc0xhc3RcbiAgICAgICAgICA/ICdDb21wbGV0ZSBSYXRpZmljYXRpb24gXHUyMTkyJ1xuICAgICAgICAgIDogJ05leHQgQmFyb25pYWwgR3JpZXZhbmNlIFx1MjE5Mic7XG4gICAgICBuZXh0QnRuLnRleHRDb250ZW50ID0gbGFiZWw7XG4gICAgICBuZXh0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5hZHZhbmNlQWZ0ZXJWZXJpZmllZCgpKTtcbiAgICAgIGFjdGlvblJvdy5hcHBlbmRDaGlsZChuZXh0QnRuKTtcbiAgICB9XG5cbiAgICBmb290ZXIuYXBwZW5kQ2hpbGQoYWN0aW9uUm93KTtcbiAgICB0cmF5UGFuZWwuYXBwZW5kQ2hpbGQoZm9vdGVyKTtcblxuICAgIHdvcmtzcGFjZS5hcHBlbmRDaGlsZChzY3JvbGxQYW5lbCk7XG4gICAgd29ya3NwYWNlLmFwcGVuZENoaWxkKHRyYXlQYW5lbCk7XG4gICAgdGhpcy51aVJvb3QuYXBwZW5kQ2hpbGQod29ya3NwYWNlKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ29uY2VwdEJyaWVmTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3QgYnJpZWYgPSB0aGlzLnN0YXRlLmFjdGl2ZUJyaWVmSWQgPyBDT05DRVBUX0JSSUVGU1t0aGlzLnN0YXRlLmFjdGl2ZUJyaWVmSWRdIDogbnVsbDtcbiAgICBpZiAoIWJyaWVmKSByZXR1cm47XG5cbiAgICBjb25zdCBiYWNrZHJvcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGJhY2tkcm9wLmNsYXNzTmFtZSA9ICdtb2RhbC1iYWNrZHJvcCc7XG5cbiAgICBiYWNrZHJvcC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZFwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLW1vZGFsPVwidHJ1ZVwiIGFyaWEtbGFiZWw9XCIke2JyaWVmLnRpdGxlfVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyXCI+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke2JyaWVmLnRpdGxlfTwvaDI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0aXRsZS15ZWFyLXBpbGxcIj4ke2JyaWVmLnRlcm19PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImJyaWVmLWxheW91dFwiPlxuICAgICAgICAgIDxpbWcgY2xhc3M9XCJicmllZi1wb3J0cmFpdFwiIHNyYz1cImFzc2V0cy9zcHJpdGVzL2FyY2hpdmlzdF9wb3J0cmFpdC5wbmdcIiBhbHQ9XCJBcmNoaXZpc3QgR3VpZGVcIiAvPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJicmllZi1ib2R5XCI+XG4gICAgICAgICAgICA8ZGl2PiR7YnJpZWYuZXhwbGFuYXRpb259PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYnJpZWYtYW5hbG9neVwiPiR7YnJpZWYuYW5hbG9neX08L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1mb290ZXJcIj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWJyaWVmLW9rXCIgY2xhc3M9XCJidG4tcHJpbWFyeVwiIHR5cGU9XCJidXR0b25cIj5Hb3QgSXQgXHUyMDE0IFJldHVybiB0byBEZXNrPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMudWlSb290LmFwcGVuZENoaWxkKGJhY2tkcm9wKTtcbiAgICBiYWNrZHJvcC5xdWVyeVNlbGVjdG9yKCcjYnRuLWJyaWVmLW9rJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZU1vZGFsKCkpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHbG9zc2FyeU1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IGJhY2tkcm9wID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgYmFja2Ryb3AuY2xhc3NOYW1lID0gJ21vZGFsLWJhY2tkcm9wJztcblxuICAgIGNvbnN0IGl0ZW1zSHRtbCA9IEdMT1NTQVJZX0VOVFJJRVMubWFwKFxuICAgICAgKGVudHJ5KSA9PiBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktaXRlbVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktdGVybS1yb3dcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImdsb3NzYXJ5LXRlcm1cIj4ke2VudHJ5LnRlcm19PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ2xvc3NhcnktdGFnXCI+JHtlbnRyeS5jYXRlZ29yeX08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktZGVmXCI+JHtlbnRyeS5kZWZpbml0aW9ufTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2xvc3NhcnktbW9kZXJuXCI+JHtlbnRyeS5tb2Rlcm5FeGFtcGxlfTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYFxuICAgICkuam9pbignJyk7XG5cbiAgICBiYWNrZHJvcC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZFwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLW1vZGFsPVwidHJ1ZVwiIGFyaWEtbGFiZWw9XCJBcmNoaXZpc3QncyBHbG9zc2FyeVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyXCI+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5cdUQ4M0RcdURDRDYgQXJjaGl2aXN0XHUyMDE5cyBHbG9zc2FyeTwvaDI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jbG9zZS1nbG9zc2FyeS10b3BcIiBjbGFzcz1cImJ0bi1zZWNvbmRhcnkgYnRuLXZlbGx1bVwiIHR5cGU9XCJidXR0b25cIiBzdHlsZT1cIm1pbi1oZWlnaHQ6MzhweDtcIj5DbG9zZTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LWdyaWRcIj4ke2l0ZW1zSHRtbH08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWZvb3RlclwiPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tY2xvc2UtZ2xvc3NhcnlcIiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgdHlwZT1cImJ1dHRvblwiPkJhY2sgdG8gRGVzazwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLnVpUm9vdC5hcHBlbmRDaGlsZChiYWNrZHJvcCk7XG4gICAgYmFja2Ryb3AucXVlcnlTZWxlY3RvcignI2J0bi1jbG9zZS1nbG9zc2FyeS10b3AnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNsb3NlTW9kYWwoKSk7XG4gICAgYmFja2Ryb3AucXVlcnlTZWxlY3RvcignI2J0bi1jbG9zZS1nbG9zc2FyeScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvc2VNb2RhbCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5mb3JjZW1lbnRNb2RhbCgpOiB2b2lkIHtcbiAgICBjb25zdCBiYWNrZHJvcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGJhY2tkcm9wLmNsYXNzTmFtZSA9ICdtb2RhbC1iYWNrZHJvcCc7XG5cbiAgICBjb25zdCB2ZXJpZmllZENvdW50ID0gdGhpcy5zdGF0ZS5lbmZvcmNlbWVudFZlcmlmaWVkSWRzLmxlbmd0aDtcbiAgICBjb25zdCBhbGxWZXJpZmllZCA9IHZlcmlmaWVkQ291bnQgPj0gMztcblxuICAgIGNvbnN0IG1vZGFsQ2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIG1vZGFsQ2FyZC5jbGFzc05hbWUgPSAnbW9kYWwtY2FyZCc7XG4gICAgbW9kYWxDYXJkLnNldEF0dHJpYnV0ZSgncm9sZScsICdkaWFsb2cnKTtcbiAgICBtb2RhbENhcmQuc2V0QXR0cmlidXRlKCdhcmlhLW1vZGFsJywgJ3RydWUnKTtcblxuICAgIG1vZGFsQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyXCI+XG4gICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+XHUyNjk2IENvdW5jaWwgb2YgMjUgRW5mb3JjZW1lbnQgUHJvdG9jb2w8L2gyPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInRpdGxlLXllYXItcGlsbFwiPiR7dmVyaWZpZWRDb3VudH0vMyBMYXdmdWwgU3RlcHM8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJicmllZi1ib2R5XCIgc3R5bGU9XCJmb250LXNpemU6MTVweDtcIj5cbiAgICAgICAgVW5kZXIgPHN0cm9uZz5DbGF1c2UgNjE8L3N0cm9uZz4sIGhvdyBjYW4gdGhlIDI1IGVsZWN0ZWQgYmFyb25zIGxhd2Z1bGx5IGVuZm9yY2UgdGhlIE1hZ25hIENhcnRhIGlmIHRoZSBDcm93biBicmVha3MgaXRzIHdvcmQ/XG4gICAgICAgIDxzdHJvbmc+U2VsZWN0IHRoZSAzIGxhd2Z1bCBjb25zdGl0dXRpb25hbCBzdGVwczwvc3Ryb25nPiBiZWxvdzpcbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBsaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgbGlzdC5jbGFzc05hbWUgPSAnZW5mb3JjZW1lbnQtc3RlcHMnO1xuXG4gICAgZm9yIChjb25zdCBvcHQgb2YgRU5GT1JDRU1FTlRfT1BUSU9OUykge1xuICAgICAgY29uc3QgaXNWZXJpZmllZCA9IHRoaXMuc3RhdGUuZW5mb3JjZW1lbnRWZXJpZmllZElkcy5pbmNsdWRlcyhvcHQuaWQpO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGBlbmZvcmNlbWVudC1zdGVwLWJ0biAke2lzVmVyaWZpZWQgPyAndmVyaWZpZWQnIDogJyd9YDtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxzcGFuIGNsYXNzPVwic3RlcC1jaGVjay1jaXJjbGVcIj4ke2lzVmVyaWZpZWQgPyAnXHUyNzEzJyA6ICcnfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4+JHtvcHQudGV4dH08L3NwYW4+XG4gICAgICBgO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5oYW5kbGVFbmZvcmNlbWVudFBpY2sob3B0LmlkKSk7XG4gICAgICBsaXN0LmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgbW9kYWxDYXJkLmFwcGVuZENoaWxkKGxpc3QpO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUuZW5mb3JjZW1lbnRGZWVkYmFjaykge1xuICAgICAgY29uc3QgZmIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGZiLmNsYXNzTmFtZSA9IGBmZWVkYmFjay1iYW5uZXIgJHthbGxWZXJpZmllZCA/ICdzdWNjZXNzJyA6ICdlcnJvcid9YDtcbiAgICAgIGZiLnN0eWxlLm1hcmdpbkJvdHRvbSA9ICcxNHB4JztcbiAgICAgIGZiLnN0eWxlLmNvbG9yID0gJyMyNTE5MTEnO1xuICAgICAgZmIuc3R5bGUuYmFja2dyb3VuZCA9IGFsbFZlcmlmaWVkID8gJ3JnYmEoNDMsIDg5LCA1OCwgMC4xNiknIDogJ3JnYmEoMjEyLCAxNjYsIDc0LCAwLjI0KSc7XG4gICAgICBmYi50ZXh0Q29udGVudCA9IHRoaXMuc3RhdGUuZW5mb3JjZW1lbnRGZWVkYmFjaztcbiAgICAgIG1vZGFsQ2FyZC5hcHBlbmRDaGlsZChmYik7XG4gICAgfVxuXG4gICAgY29uc3QgZm9vdGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZm9vdGVyLmNsYXNzTmFtZSA9ICdtb2RhbC1mb290ZXInO1xuXG4gICAgaWYgKGFsbFZlcmlmaWVkKSB7XG4gICAgICBjb25zdCByYXRpZnlCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHJhdGlmeUJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICByYXRpZnlCdG4uaWQgPSAnYnRuLXJhdGlmeS1jaGFydGVyJztcbiAgICAgIHJhdGlmeUJ0bi5jbGFzc05hbWUgPSAnYnRuLXByaW1hcnknO1xuICAgICAgcmF0aWZ5QnRuLnRleHRDb250ZW50ID0gJ1NlYWwgJiBSYXRpZnkgTWFnbmEgQ2FydGEgXHUyMTkyJztcbiAgICAgIHJhdGlmeUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZmluaXNoU2hpZnQoKSk7XG4gICAgICBmb290ZXIuYXBwZW5kQ2hpbGQocmF0aWZ5QnRuKTtcbiAgICB9XG5cbiAgICBtb2RhbENhcmQuYXBwZW5kQ2hpbGQoZm9vdGVyKTtcbiAgICBiYWNrZHJvcC5hcHBlbmRDaGlsZChtb2RhbENhcmQpO1xuICAgIHRoaXMudWlSb290LmFwcGVuZENoaWxkKGJhY2tkcm9wKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3VtbWFyeU1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IGJhY2tkcm9wID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgYmFja2Ryb3AuY2xhc3NOYW1lID0gJ21vZGFsLWJhY2tkcm9wJztcblxuICAgIGNvbnN0IGFjY3VyYWN5ID0gdGhpcy5nZXRBY2N1cmFjeVBlcmNlbnQoKTtcbiAgICBjb25zdCByYW5rID0gdGhpcy5jb21wdXRlUmFuaygpO1xuXG4gICAgYmFja2Ryb3AuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmRcIiByb2xlPVwiZGlhbG9nXCIgYXJpYS1tb2RhbD1cInRydWVcIiBhcmlhLWxhYmVsPVwiQ2hhcnRlciBSYXRpZmljYXRpb24gU3VtbWFyeVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyXCI+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5NYWduYSBDYXJ0YSBSYXRpZmllZCE8L2gyPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGl0bGUteWVhci1waWxsXCI+JHtyYW5rfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJicmllZi1sYXlvdXRcIj5cbiAgICAgICAgICA8aW1nIGNsYXNzPVwidGl0bGUtc2VhbC1pbWdcIiBzcmM9XCJhc3NldHMvc3ByaXRlcy93YXhfc2VhbF92ZXJpZmllZC5wbmdcIiBhbHQ9XCJSYXRpZmllZCBXYXggU2VhbFwiIC8+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImJyaWVmLWJvZHlcIj5cbiAgICAgICAgICAgIFdlbGwgZG9uZSwgQXJjaGl2aXN0ISBBbGwgPHN0cm9uZz4ke3RoaXMuc3RhdGUudG90YWxDYXNlc308L3N0cm9uZz4gYmFyb25pYWwgZ3JpZXZhbmNlcyBoYXZlIGJlZW4gYXVkaXRlZCxcbiAgICAgICAgICAgIHNlYWxlZCBpbiBjcmltc29uIHdheCwgYW5kIGJhY2tlZCBieSB0aGUgPHN0cm9uZz5Db3VuY2lsIG9mIDI1PC9zdHJvbmc+IGF0IFJ1bm55bWVkZS5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRzXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3gtbGFiZWxcIj5BcmNoaXZpc3QgU2NvcmU8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveC12YWxcIj4ke3RoaXMuc3RhdGUuc2NvcmV9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3gtbGFiZWxcIj5BdWRpdCBBY2N1cmFjeTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94LXZhbFwiPiR7YWNjdXJhY3l9JTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94LWxhYmVsXCI+Q2hhcnRlciBJbnRlZ3JpdHk8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveC12YWxcIj4ke3RoaXMuc3RhdGUuaW50ZWdyaXR5fSU8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LWZhbWlseTp2YXIoLS1mb250LWRpc3BsYXkpO2ZvbnQtc2l6ZToxOHB4O2NvbG9yOiM2ODExMTE7XCI+S2V5IENvbnN0aXR1dGlvbmFsIFRha2Vhd2F5czwvZGl2PlxuICAgICAgICA8dWwgY2xhc3M9XCJ0YWtlYXdheXMtbGlzdFwiPlxuICAgICAgICAgIDxsaT48c3Ryb25nPk5vIEFyYml0cmFyeSBUYXhlcyAoQ2xhdXNlIDEyICYgMTQpOjwvc3Ryb25nPiBFeHRyYW9yZGluYXJ5IHRheGVzIHJlcXVpcmUgQ29tbW9uIENvdW5zZWwgY29uc2VudC48L2xpPlxuICAgICAgICAgIDxsaT48c3Ryb25nPkR1ZSBQcm9jZXNzICYgRmFpciBDb3VydHMgKENsYXVzZSAzOSAmIDQwKTo8L3N0cm9uZz4gTm8gb25lIG1heSBiZSBqYWlsZWQgd2l0aG91dCBsYXdmdWwganVkZ21lbnQsIGFuZCBqdXN0aWNlIGNhbm5vdCBiZSBib3VnaHQgb3IgZGVsYXllZC48L2xpPlxuICAgICAgICAgIDxsaT48c3Ryb25nPkNoZWNrcyAmIEJhbGFuY2VzIChDbGF1c2UgNjEpOjwvc3Ryb25nPiBUaGUgQ291bmNpbCBvZiAyNSBwcm92ZWQgdGhhdCBldmVuIHJ1bGVycyBtdXN0IGFuc3dlciB0byB3cml0dGVuIGxhdy48L2xpPlxuICAgICAgICA8L3VsPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1zdW1tYXJ5LWdsb3NzYXJ5XCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5IGJ0bi12ZWxsdW1cIiB0eXBlPVwiYnV0dG9uXCI+XHVEODNEXHVEQ0Q2IFJldmlldyBHbG9zc2FyeTwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbmV3LXNoaWZ0XCIgY2xhc3M9XCJidG4tcHJpbWFyeVwiIHR5cGU9XCJidXR0b25cIj5OZXcgQXJjaGl2aXN0IFNoaWZ0PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMudWlSb290LmFwcGVuZENoaWxkKGJhY2tkcm9wKTtcbiAgICBiYWNrZHJvcC5xdWVyeVNlbGVjdG9yKCcjYnRuLXN1bW1hcnktZ2xvc3NhcnknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLm9wZW5HbG9zc2FyeSgpKTtcbiAgICBiYWNrZHJvcC5xdWVyeVNlbGVjdG9yKCcjYnRuLW5ldy1zaGlmdCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc3RhcnRTaGlmdCgpKTtcbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250cyBBUEkgaXMgdW5hdmFpbGFibGVcbiAgfVxuICBjb25zdCBnYW1lID0gbmV3IFJ1bm55bWVkZUNoYXJ0ZXJHYW1lKCk7XG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBnYW1lLnN0YXRlO1xuICAgIH0sXG4gICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiBnYW1lLnNpbShzZWNvbmRzKSxcbiAgICBwYXVzZTogKCkgPT4gZ2FtZS5wYXVzZSgpLFxuICAgIHJlc3VtZTogKCkgPT4gZ2FtZS5yZXN1bWUoKSxcbiAgICBzdGFydFNoaWZ0OiAoKSA9PiBnYW1lLnN0YXJ0U2hpZnQoKSxcbiAgICBvcGVuR2xvc3Nhcnk6ICgpID0+IGdhbWUub3Blbkdsb3NzYXJ5KCksXG4gICAgY2xvc2VNb2RhbDogKCkgPT4gZ2FtZS5jbG9zZU1vZGFsKCksXG4gIH07XG59XG5cbmlmIChkb2N1bWVudC5yZWFkeVN0YXRlID09PSAnbG9hZGluZycpIHtcbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignRE9NQ29udGVudExvYWRlZCcsICgpID0+IHtcbiAgICB2b2lkIGJvb3RzdHJhcCgpO1xuICB9KTtcbn0gZWxzZSB7XG4gIHZvaWQgYm9vdHN0cmFwKCk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOztBQTREQSxNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsUUFDRjtBQUNBLGVBQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsTUFDNUMsR0FBRyx1QkFBdUI7QUFFMUIsY0FBUSxRQUFRLEVBQ2IsS0FBSyxFQUFFLEVBQ1A7QUFBQSxRQUNDLENBQUMsVUFBVTtBQUNULHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG9CQUFRLEtBQUs7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLFFBQ0EsQ0FBQyxRQUFRO0FBQ1AsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1YsbUJBQU8sR0FBRztBQUFBLFVBQ1o7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0osQ0FBQztBQUFBLEVBQ0g7QUFFQSxXQUFTLGlCQUFvQixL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YyxLQUFLO0FBQzdDLGVBQVMsWUFBWTtBQUVyQixZQUFNLFdBQVcsS0FBSyxtQkFBbUI7QUFDekMsWUFBTSxPQUFPLEtBQUssWUFBWTtBQUU5QixlQUFTLFlBQVk7QUFBQTtBQUFBO0FBQUE7QUFBQSwwQ0FJaUIsSUFBSTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsZ0RBS0UsS0FBSyxNQUFNLFVBQVU7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSx3Q0FPN0IsS0FBSyxNQUFNLEtBQUs7QUFBQTtBQUFBO0FBQUE7QUFBQSx3Q0FJaEIsUUFBUTtBQUFBO0FBQUE7QUFBQTtBQUFBLHdDQUlSLEtBQUssTUFBTSxTQUFTO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQWdCeEQsV0FBSyxPQUFPLFlBQVksUUFBUTtBQUNoQyxlQUFTLGNBQWMsdUJBQXVCLEdBQUcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLGFBQWEsQ0FBQztBQUNwRyxlQUFTLGNBQWMsZ0JBQWdCLEdBQUcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLFdBQVcsQ0FBQztBQUFBLElBQzdGO0FBQUEsRUFDRjtBQUVBLGlCQUFlLFlBQTJCO0FBQ3hDLFFBQUk7QUFDRixZQUFNLFNBQVMsTUFBTTtBQUFBLElBQ3ZCLFFBQVE7QUFBQSxJQUVSO0FBQ0EsVUFBTSxPQUFPLElBQUkscUJBQXFCO0FBQ3RDLFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxLQUFLO0FBQUEsTUFDZDtBQUFBLE1BQ0EsS0FBSyxDQUFDLFlBQW9CLEtBQUssSUFBSSxPQUFPO0FBQUEsTUFDMUMsT0FBTyxNQUFNLEtBQUssTUFBTTtBQUFBLE1BQ3hCLFFBQVEsTUFBTSxLQUFLLE9BQU87QUFBQSxNQUMxQixZQUFZLE1BQU0sS0FBSyxXQUFXO0FBQUEsTUFDbEMsY0FBYyxNQUFNLEtBQUssYUFBYTtBQUFBLE1BQ3RDLFlBQVksTUFBTSxLQUFLLFdBQVc7QUFBQSxJQUNwQztBQUFBLEVBQ0Y7QUFFQSxNQUFJLFNBQVMsZUFBZSxXQUFXO0FBQ3JDLGFBQVMsaUJBQWlCLG9CQUFvQixNQUFNO0FBQ2xELFdBQUssVUFBVTtBQUFBLElBQ2pCLENBQUM7QUFBQSxFQUNILE9BQU87QUFDTCxTQUFLLFVBQVU7QUFBQSxFQUNqQjsiLAogICJuYW1lcyI6IFsibG9hZGVkIl0KfQo=
