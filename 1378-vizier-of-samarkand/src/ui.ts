import {
  DEBATE_TOPICS,
  GLOSSARY_TERMS,
  PLOT_DEFINITIONS,
  TUTORIAL_STEPS,
} from './data';
import type { AudioController } from './audio';
import type { SamarkandSim } from './sim';
import type { PlotId, SimStateSnapshot } from './types';

type DrawerMode =
  | { kind: 'none' }
  | { kind: 'plot'; plotId: PlotId }
  | { kind: 'projects' }
  | { kind: 'pastures' }
  | { kind: 'scholars' }
  | { kind: 'glossary' };

export class SamarkandUI {
  private root: HTMLElement;
  private sim: SamarkandSim;
  private audio: AudioController;
  private drawer: DrawerMode = { kind: 'none' };
  private toastEl!: HTMLElement;
  private toastTimer: number | null = null;
  private lastSnap: SimStateSnapshot;
  private lastRenderKey = '';

  constructor(root: HTMLElement, sim: SamarkandSim, audio: AudioController) {
    this.root = root;
    this.sim = sim;
    this.audio = audio;
    this.lastSnap = sim.getSnapshot();

    this.toastEl = document.createElement('div');
    this.toastEl.className = 'toast';
    document.body.appendChild(this.toastEl);

    this.sim.on('state', (snap: SimStateSnapshot) => {
      this.lastSnap = snap;
      this.render(snap);
    });

    this.sim.on('toast', (msg: string) => {
      this.showToast(msg);
    });

    this.render(this.lastSnap);
  }

  public openPlotDrawer(plotId: PlotId): void {
    this.audio.unlockAndStartBgm();
    this.audio.playSfx('click');
    this.drawer = { kind: 'plot', plotId };
    this.render(this.lastSnap, true);
  }

  public openPastureDrawer(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playSfx('click');
    this.drawer = { kind: 'pastures' };
    this.render(this.lastSnap, true);
  }

  public showToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('visible');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, 3400);
  }

  private render(snap: SimStateSnapshot, force = false): void {
    // Avoid rebuilding DOM every animation frame when only seasonProgress ticks
    const key = JSON.stringify({
      screen: snap.screen,
      year: snap.year,
      season: snap.season,
      paused: snap.paused,
      treasury: snap.treasury,
      tiles: snap.tiles,
      herdReserves: snap.herdReserves,
      winterNeed: snap.winterNeed,
      prestige: snap.prestige,
      plots: snap.plots,
      caravanArrived: snap.activeCaravan?.arrived ?? false,
      hasOffer: Boolean(snap.pendingCaravanOffer),
      tutorialStep: snap.tutorialStep,
      popupId: snap.activePopup?.id ?? null,
      debates: snap.completedDebates.length,
      drawer: this.drawer,
      muted: this.audio.isMuted(),
    });

    if (!force && key === this.lastRenderKey) {
      const fill = this.root.querySelector<HTMLElement>('.season-bar-fill');
      if (fill) {
        fill.style.width = `${Math.round(snap.seasonProgress * 100)}%`;
      }
      return;
    }
    this.lastRenderKey = key;

    if (snap.screen === 'title') {
      this.renderTitleScreen();
      return;
    }

    const herdSafe = snap.herdReserves >= snap.winterNeed;
    const tut = snap.tutorialStep < TUTORIAL_STEPS.length ? TUTORIAL_STEPS[snap.tutorialStep] : null;
    const isWinter = snap.season === 'Winter';
    const seasonIcon =
      snap.season === 'Spring' ? '🌿' : snap.season === 'Summer' ? '☀️' : snap.season === 'Autumn' ? '🍂' : '❄️';

    this.root.innerHTML = `
      <div class="hud-top">
        <div class="hud-cluster">
          <button class="stat-pill ${tut?.highlightTarget === 'hud' ? 'highlight-pulse' : ''}" data-tip="budget" title="Treasury (Gold Dinars)">
            <span class="stat-icon">🪙</span>
            <span class="stat-meta">
              <span class="stat-label">Treasury</span>
              <span class="stat-value">${snap.treasury}g</span>
            </span>
          </button>
          <button class="stat-pill ${tut?.highlightTarget === 'hud' ? 'highlight-pulse' : ''}" data-tip="guild" title="Turquoise Glazed Tiles">
            <span class="stat-icon">🔷</span>
            <span class="stat-meta">
              <span class="stat-label">Tiles</span>
              <span class="stat-value">${snap.tiles}</span>
            </span>
          </button>
          <button class="stat-pill ${!herdSafe ? 'warn' : ''} ${tut?.highlightTarget === 'hud' ? 'highlight-pulse' : ''}" data-tip="pasture_reserve" title="Winter Herd Reserves">
            <span class="stat-icon">🐑</span>
            <span class="stat-meta">
              <span class="stat-label">Herds (${herdSafe ? 'Safe' : 'Need ' + snap.winterNeed})</span>
              <span class="stat-value">${snap.herdReserves}</span>
            </span>
          </button>
          <button class="stat-pill ${tut?.highlightTarget === 'hud' ? 'highlight-pulse' : ''}" data-tip="prestige" title="Civic Prestige Goal">
            <span class="stat-icon">🕌</span>
            <span class="stat-meta">
              <span class="stat-label">Prestige</span>
              <span class="stat-value">${snap.prestige}/${snap.prestigeGoal}</span>
            </span>
          </button>
        </div>

        <div class="hud-cluster">
          <div class="season-pill ${isWinter ? 'winter' : ''}">
            <span>${seasonIcon}</span>
            <div class="stat-meta">
              <span class="stat-label">${snap.season} ${snap.year}</span>
              <div class="season-bar-wrap">
                <div class="season-bar-fill" style="width:${Math.round(snap.seasonProgress * 100)}%"></div>
              </div>
            </div>
          </div>
          <button class="btn btn-compact" data-action="toggle-pause" aria-label="Pause or Resume">${snap.paused ? '▶' : '⏸'}</button>
          <button class="btn btn-compact btn-gold" data-action="next-season">Next Season ⏭</button>
          <button class="btn btn-compact" data-action="toggle-mute" aria-label="Toggle Music and Sound">${this.audio.isMuted() ? '🔇' : '🔊'}</button>
        </div>
      </div>

      <div class="hud-bottom">
        <div class="action-dock">
          <button class="btn ${tut?.highlightTarget === 'plot' ? 'highlight-pulse' : ''}" data-drawer="projects">🏛 Projects</button>
          <button class="btn ${tut?.highlightTarget === 'pasture' ? 'highlight-pulse' : ''}" data-drawer="pastures">🌾 Pastures</button>
          <button class="btn" data-drawer="scholars">📜 Scholars</button>
          <button class="btn" data-drawer="glossary">📖 Glossary</button>
          ${
            snap.activeCaravan?.arrived
              ? `<button class="btn btn-gold highlight-pulse" data-action="open-caravan">🐪 Caravan!</button>`
              : ''
          }
        </div>
        ${tut ? this.renderTutorialCard(tut) : ''}
      </div>

      ${this.renderDrawer(snap)}
      ${snap.activePopup ? this.renderConceptModal(snap) : ''}
      ${!snap.activePopup && snap.pendingCaravanOffer ? this.renderCaravanModal(snap) : ''}
      ${snap.screen === 'victory' || snap.screen === 'gameover' ? this.renderEndModal(snap) : ''}
    `;

    this.bindEvents(snap);
  }

  private renderTitleScreen(): void {
    this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-card">
          <img class="title-emblem" src="assets/sprites/vizier_portrait.png" alt="Imperial Vizier of Samarkand" />
          <div class="title-kicker">Samarkand • Year 1378 • Timurid Silk Road</div>
          <h1 class="title-heading">Vizier of Samarkand</h1>
          <p class="title-sub">
            Transform Samarkand into a glorious Silk Road nexus! Balance turquoise-tiled civic monuments,
            scholar patronage, merchant caravans, and winter steppe herd reserves across Transoxiana.
          </p>
          <div class="title-pillars">
            <div class="pillar"><b>🏛 Civic Budget</b>Fire turquoise tiles and construct iconic domes.</div>
            <div class="pillar"><b>🐪 Silk Road Trade</b>Negotiate fair tariffs and tribute with caravans.</div>
            <div class="pillar"><b>❄️ Winter Reserves</b>Stockpile steppe herds before blizzards strike.</div>
          </div>
          <button class="btn btn-gold" id="btn-start-game" style="width:100%; font-size:17px; min-height:50px;">
            Begin Rule as Imperial Vizier
          </button>
        </div>
      </div>
    `;

    const startBtn = this.root.querySelector<HTMLButtonElement>('#btn-start-game');
    startBtn?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.startNewGame(false);
    });
  }

  private renderTutorialCard(tut: (typeof TUTORIAL_STEPS)[number]): string {
    return `
      <div class="tutorial-card">
        <img class="tutorial-portrait" src="assets/sprites/vizier_portrait.png" alt="Vizier Guide" />
        <div class="tutorial-body">
          <div class="tutorial-step-tag">Guided Tutorial • Step ${tut.step + 1} of ${TUTORIAL_STEPS.length}</div>
          <h3 class="tutorial-title">${tut.title}</h3>
          <p class="tutorial-text">${tut.body}</p>
          <div class="tutorial-actions">
            ${
              tut.step === 0
                ? `<button class="btn btn-primary btn-compact" data-action="tut-next">Next Step →</button>`
                : `<span class="badge gold">Goal: ${tut.objectiveText}</span>`
            }
            <button class="btn btn-compact" data-action="tut-skip">Skip Tutorial</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderDrawer(snap: SimStateSnapshot): string {
    if (this.drawer.kind === 'none') return '';

    if (this.drawer.kind === 'plot') {
      const def = PLOT_DEFINITIONS[this.drawer.plotId];
      const rt = snap.plots[this.drawer.plotId];
      const next = def.levels[rt.level];
      const current = rt.level > 0 ? def.levels[rt.level - 1] : null;
      const canAfford = next ? snap.treasury >= next.goldCost && snap.tiles >= next.tileCost : false;

      return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <div>
              <h3 class="drawer-title">${def.name}</h3>
              <div style="font-size:12px; color:var(--turquoise-bright);">${def.subtitle} • Level ${rt.level}/3</div>
            </div>
            <button class="btn btn-compact" data-action="close-drawer">✕</button>
          </div>
          <p class="drawer-desc">${def.description}</p>
          ${current ? `<div class="badge" style="margin-bottom:8px;">Current: ${current.summary}</div>` : ''}
          ${
            next
              ? `
                <div style="font-size:13px; color:var(--gold-bright); margin-top:6px;">
                  Next Project: <b>${next.title}</b> (+${next.prestigeGain} Prestige)
                </div>
                <div style="font-size:12.5px; color:var(--parchment); margin-top:2px;">${next.summary}</div>
                <div class="cost-row">
                  <span class="badge ${snap.treasury >= next.goldCost ? 'gold' : 'short'}">🪙 ${next.goldCost} Gold</span>
                  ${
                    next.tileCost > 0
                      ? `<span class="badge ${snap.tiles >= next.tileCost ? 'tile' : 'short'}">🔷 ${next.tileCost} Tiles</span>`
                      : ''
                  }
                </div>
                <button class="btn btn-primary" style="width:100%;" data-build="${def.id}" ${canAfford ? '' : 'disabled'}>
                  ${rt.level === 0 ? 'Construct' : 'Upgrade'} ${def.name}
                </button>
              `
              : `<div class="badge gold">★ Masterwork Complete!</div>`
          }
          ${
            def.id === 'kiln' && rt.level > 0
              ? `
                <button class="btn btn-gold" style="width:100%; margin-top:8px;" data-action="boost-kiln" ${
                  rt.guildBoosted || snap.treasury < 15 ? 'disabled' : ''
                }>
                  ${rt.guildBoosted ? '✓ Builder Guild Boost Active (2x Tiles)' : '🔥 Boost Builder Guild (15g → 2x Tiles)'}
                </button>
              `
              : ''
          }
          <div class="real-world-box" style="margin-top:10px; margin-bottom:0;">
            <strong>Real-World Connection</strong>
            ${def.realWorldNote}
          </div>
        </div>
      `;
    }

    if (this.drawer.kind === 'projects') {
      const items = (Object.keys(PLOT_DEFINITIONS) as PlotId[])
        .map((pid) => {
          const def = PLOT_DEFINITIONS[pid];
          const rt = snap.plots[pid];
          const next = def.levels[rt.level];
          const costText = next ? `${next.goldCost}g${next.tileCost > 0 ? ` + ${next.tileCost}t` : ''}` : 'Max Lv.3';
          return `
            <button class="btn choice-btn" data-open-plot="${pid}">
              <span class="choice-main">
                <span class="choice-title">${def.name} (Lv.${rt.level})</span>
                <span class="choice-sub">${next ? next.title : 'Masterwork Complete'}</span>
              </span>
              <span class="badge gold">${costText}</span>
            </button>
          `;
        })
        .join('');

      return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <h3 class="drawer-title">Civic Monument Projects</h3>
            <button class="btn btn-compact" data-action="close-drawer">✕</button>
          </div>
          <p class="drawer-desc">Select a district plot in Samarkand to build or upgrade under your city budget.</p>
          <div class="choice-stack">${items}</div>
        </div>
      `;
    }

    if (this.drawer.kind === 'pastures') {
      const cost = this.sim.getPastureCost();
      const safe = snap.herdReserves >= snap.winterNeed;
      return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <h3 class="drawer-title">Transoxiana Steppe Pastures</h3>
            <button class="btn btn-compact" data-action="close-drawer">✕</button>
          </div>
          <p class="drawer-desc">
            Steppe herders graze horses and sheep across the Zarafshan valley. Stockpile hay and herds before Winter Blizzards arrive!
          </p>
          <div class="cost-row">
            <span class="badge ${safe ? 'tile' : 'short'}">Current Herds: ${snap.herdReserves}</span>
            <span class="badge gold">Winter Need: ${snap.winterNeed}</span>
          </div>
          <button class="btn btn-primary" style="width:100%;" data-action="bolster-pasture" ${
            snap.treasury < cost ? 'disabled' : ''
          }>
            🐑 Stockpile Winter Reserves (${cost}g → +12 Herds)
          </button>
          <div class="real-world-box" style="margin-top:10px; margin-bottom:0;">
            <strong>Real-World Connection</strong>
            Seasonal stockpiling works like emergency preparedness—saving food, water, and funds ahead of winter storms keeps everyone safe.
          </div>
        </div>
      `;
    }

    if (this.drawer.kind === 'scholars') {
      const madrasaDiscount = snap.plots.madrasa.level * 5;
      const cards = DEBATE_TOPICS.map((t) => {
        const done = snap.completedDebates.includes(t.id);
        const cost = Math.max(15, t.goldCost - madrasaDiscount);
        return `
          <div class="vocab-item">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span class="vocab-term">${t.title}</span>
              <span class="badge tile">+${t.prestigeGain} Prestige</span>
            </div>
            <p class="vocab-def">${t.description}</p>
            <p class="vocab-real">Bonus: ${t.bonusLabel}</p>
            <button class="btn btn-gold btn-compact" style="margin-top:7px; width:100%;" data-debate="${t.id}" ${
              done || snap.treasury < cost ? 'disabled' : ''
            }>
              ${done ? '✓ Debate Hosted' : `Sponsor Debate (${cost} Gold Dinars)`}
            </button>
          </div>
        `;
      }).join('');

      return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <h3 class="drawer-title">Scholar Patronage & Debates</h3>
            <button class="btn btn-compact" data-action="close-drawer">✕</button>
          </div>
          <p class="drawer-desc">
            Fund scholar debates to earn Civic Prestige and permanent city bonuses.
            ${madrasaDiscount > 0 ? `<b>Madrasa Discount: -${madrasaDiscount}g!</b>` : ''}
          </p>
          <div class="vocab-list">${cards}</div>
        </div>
      `;
    }

    if (this.drawer.kind === 'glossary') {
      const terms = GLOSSARY_TERMS.map(
        (g) => `
          <div class="vocab-item">
            <div class="vocab-term">${g.term}</div>
            <p class="vocab-def">${g.plainDefinition}</p>
            <p class="vocab-real">${g.realWorldLink}</p>
          </div>
        `
      ).join('');

      return `
        <div class="drawer-panel">
          <div class="drawer-header">
            <h3 class="drawer-title">K–12 Glossary & Real-World Guide</h3>
            <button class="btn btn-compact" data-action="close-drawer">✕</button>
          </div>
          <p class="drawer-desc">Plain-language definitions of historical and budgeting terms used in Samarkand.</p>
          <div class="vocab-list">${terms}</div>
        </div>
      `;
    }

    return '';
  }

  private renderConceptModal(snap: SimStateSnapshot): string {
    const p = snap.activePopup!;
    const vocabHtml = p.vocabIds
      .map((vid) => GLOSSARY_TERMS.find((g) => g.id === vid))
      .filter((g): g is NonNullable<typeof g> => Boolean(g))
      .map(
        (g) => `
          <div class="vocab-item">
            <span class="vocab-term">${g.term}:</span>
            <span class="vocab-def"> ${g.plainDefinition}</span>
          </div>
        `
      )
      .join('');

    return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <img class="modal-portrait" src="assets/sprites/vizier_portrait.png" alt="Imperial Vizier" />
            <div>
              <div class="modal-kicker">${p.kicker}</div>
              <h2 class="modal-title">${p.title}</h2>
            </div>
          </div>
          <p class="modal-body">${p.body}</p>
          <div class="real-world-box">
            <strong>Real-World Connection</strong>
            ${p.realWorld}
          </div>
          ${vocabHtml ? `<div class="vocab-list">${vocabHtml}</div>` : ''}
          <button class="btn btn-gold" style="width:100%;" data-action="dismiss-popup">
            Got It — Continue Ruling
          </button>
        </div>
      </div>
    `;
  }

  private renderCaravanModal(snap: SimStateSnapshot): string {
    const offer = snap.pendingCaravanOffer!;
    const choicesHtml = offer.choices
      .map((c) => {
        const goldChange = c.goldDelta + (c.goldDelta > 0 ? snap.bonuses.tradeBonus : 0);
        const canAfford = snap.treasury + goldChange >= 0;
        return `
          <button class="btn choice-btn" data-caravan-choice="${c.id}" ${canAfford ? '' : 'disabled'}>
            <span class="choice-main">
              <span class="choice-title">${c.label}</span>
              <span class="choice-sub">${c.description}${
                c.goldDelta > 0 && snap.bonuses.tradeBonus > 0 ? ` (+${snap.bonuses.tradeBonus}g Ledger Bonus)` : ''
              }</span>
              <span class="choice-sub" style="color:var(--turquoise-bright); margin-top:2px;">💡 ${c.realWorldLesson}</span>
            </span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <img class="modal-portrait" src="assets/sprites/caravan.png" alt="Silk Road Caravan" />
            <div>
              <div class="modal-kicker">Silk Road Diplomacy • ${offer.origin}</div>
              <h2 class="modal-title">${offer.title}</h2>
            </div>
          </div>
          <p class="modal-body">${offer.story} Choose how Samarkand welcomes this caravan:</p>
          <div class="choice-stack">${choicesHtml}</div>
        </div>
      </div>
    `;
  }

  private renderEndModal(snap: SimStateSnapshot): string {
    const isWin = snap.screen === 'victory';
    return `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <img class="modal-portrait" src="assets/sprites/vizier_portrait.png" alt="Imperial Vizier" />
            <div>
              <div class="modal-kicker">${isWin ? 'Imperial Chronicle • Victory!' : 'Imperial Chronicle • Hard Winter'}</div>
              <h2 class="modal-title">${isWin ? 'Jewel of the Silk Road!' : 'A Lesson from the Steppe'}</h2>
            </div>
          </div>
          <p class="modal-body">${snap.endReason}</p>
          <div class="stats-grid">
            <div class="stat-box"><div class="big">${snap.prestige}</div><div class="lbl">Civic Prestige</div></div>
            <div class="stat-box"><div class="big">${snap.stats.monumentsBuilt}</div><div class="lbl">Projects Completed</div></div>
            <div class="stat-box"><div class="big">${snap.stats.wintersSurvived}</div><div class="lbl">Winters Survived</div></div>
            <div class="stat-box"><div class="big">${snap.stats.caravansWelcomed}</div><div class="lbl">Caravans Welcomed</div></div>
          </div>
          <div class="real-world-box">
            <strong>Real-World Reflection: Budgeting, Stockpiling & Civic Planning</strong>
            Running Samarkand mirrors real-world city planning: balancing a <b>budget</b> means investing in steady income (like the Grand Bazaar and Tile Kilns), setting aside <b>emergency reserves</b> before harsh winters arrive, and supporting <b>education and culture</b> so the whole community thrives.
          </div>
          <button class="btn btn-gold" style="width:100%;" data-action="restart-game">
            Rule Samarkand Again
          </button>
        </div>
      </div>
    `;
  }

  private bindEvents(snap: SimStateSnapshot): void {
    this.root.querySelectorAll<HTMLElement>('[data-tip]').forEach((el) => {
      el.addEventListener('click', () => {
        const termId = el.dataset.tip;
        const term = GLOSSARY_TERMS.find((g) => g.id === termId);
        if (term) {
          this.audio.playSfx('click');
          this.showToast(`${term.term}: ${term.plainDefinition}`);
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-drawer]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('click');
        const kind = el.dataset.drawer as 'projects' | 'pastures' | 'scholars' | 'glossary';
        if (this.drawer.kind === kind) {
          this.drawer = { kind: 'none' };
        } else {
          this.drawer = { kind };
          if (kind === 'scholars') {
            this.sim.triggerConceptPopup('scholar');
          }
        }
        this.render(this.sim.getSnapshot(), true);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-open-plot]').forEach((el) => {
      el.addEventListener('click', () => {
        const pid = el.dataset.openPlot as PlotId;
        this.openPlotDrawer(pid);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-build]').forEach((el) => {
      el.addEventListener('click', () => {
        const pid = el.dataset.build as PlotId;
        this.sim.buildOrUpgradePlot(pid);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-debate]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.debate!;
        this.sim.hostScholarDebate(id);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-caravan-choice]').forEach((el) => {
      el.addEventListener('click', () => {
        const cid = el.dataset.caravanChoice!;
        this.sim.resolveCaravanChoice(cid);
      });
    });

    const onAction = (act: string, fn: () => void) => {
      this.root.querySelector(`[data-action="${act}"]`)?.addEventListener('click', fn);
    };

    onAction('toggle-pause', () => this.sim.togglePause());
    onAction('next-season', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click');
      this.sim.advanceSeason();
    });
    onAction('toggle-mute', () => {
      this.audio.toggleMute();
      this.render(this.sim.getSnapshot(), true);
    });
    onAction('open-caravan', () => this.sim.openArrivedCaravan());
    onAction('tut-next', () => this.sim.advanceTutorialStep());
    onAction('tut-skip', () => this.sim.skipTutorial());
    onAction('close-drawer', () => {
      this.audio.playSfx('click');
      this.drawer = { kind: 'none' };
      this.render(snap, true);
    });
    onAction('boost-kiln', () => this.sim.boostKilnGuild());
    onAction('bolster-pasture', () => this.sim.bolsterPastures(0));
    onAction('dismiss-popup', () => this.sim.dismissPopup());
    onAction('restart-game', () => {
      this.drawer = { kind: 'none' };
      this.sim.startNewGame(true);
    });
  }
}
