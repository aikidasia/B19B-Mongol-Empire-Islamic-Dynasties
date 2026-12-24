import { SoundManager } from '../audio/soundManager';
import { GLOSSARY_ENTRIES, TUTORIAL_STEPS } from '../data/education';
import { TIER_ORDER } from '../data/seasons';
import { AndeanSimulation } from '../sim/simulation';
import { GameStateSnapshot, ResourceType, SeasonSummary, TierId } from '../types';

const RESOURCE_META: Record<ResourceType, { label: string; icon: string }> = {
  maize: { label: 'Maize', icon: 'assets/sprites/maize_icon.png' },
  chuno: { label: 'Chuño', icon: 'assets/sprites/chuno_icon.png' },
  wool: { label: 'Wool', icon: 'assets/sprites/wool_icon.png' },
};

export class DashboardUI {
  private root: HTMLElement;
  private sim: AndeanSimulation;
  private sound: SoundManager;
  private toastEl: HTMLElement;
  private toastTimer: number | null = null;
  private hudWrap: HTMLElement;
  private overlayWrap: HTMLElement;
  private tutorialEl: HTMLElement;

  constructor(root: HTMLElement, sim: AndeanSimulation, sound: SoundManager) {
    this.root = root;
    this.sim = sim;
    this.sound = sound;

    this.root.innerHTML = '';

    this.hudWrap = document.createElement('div');
    this.hudWrap.style.display = 'flex';
    this.hudWrap.style.flexDirection = 'column';
    this.hudWrap.style.flex = '1';
    this.hudWrap.style.minHeight = '0';
    this.root.appendChild(this.hudWrap);

    this.tutorialEl = document.createElement('div');
    this.tutorialEl.className = 'tutorial-coach hidden';
    this.root.appendChild(this.tutorialEl);

    this.toastEl = document.createElement('div');
    this.toastEl.className = 'season-toast';
    this.root.appendChild(this.toastEl);

    this.overlayWrap = document.createElement('div');
    this.overlayWrap.className = 'overlay-backdrop hidden';
    this.root.appendChild(this.overlayWrap);

    this.bindEvents();

    this.sim.on('stateChanged', (snap) => this.render(snap));
    this.sim.on('seasonResolved', (summary) => this.showToast(summary));
    this.sim.on('alert', () => this.sound.playAlert());
    this.sim.on('victory', () => this.sound.playVictory());
    this.sim.on('gameover', () => this.sound.playFamine());

    this.render(this.sim.getSnapshot());
  }

  private bindEvents(): void {
    this.root.addEventListener('click', (ev) => {
      const target = (ev.target as HTMLElement | null)?.closest('[data-action]') as HTMLElement | null;
      if (!target) return;

      this.sound.unlockAndStartBgm();

      const action = target.dataset.action;
      if (action === 'start-tutorial') {
        this.sound.playKnotChime();
        this.sim.startNewGame(true);
      } else if (action === 'start-direct') {
        this.sound.playKnotChime();
        this.sim.startNewGame(false);
      } else if (action === 'mita') {
        const tier = target.dataset.tier as TierId;
        const delta = Number(target.dataset.delta);
        if (this.sim.adjustMita(tier, delta)) {
          this.sound.playKnotChime();
          this.sound.playScaleSettle();
        }
      } else if (action === 'transfer') {
        const from = target.dataset.from as TierId;
        const to = target.dataset.to as TierId;
        const resource = target.dataset.resource as ResourceType;
        if (this.sim.transferResource(from, to, resource, 1)) {
          this.sound.playTransfer();
          this.sound.playScaleSettle();
        }
      } else if (action === 'advance-season') {
        this.sound.playSeasonTurn();
        this.sim.advanceSeason();
      } else if (action === 'toggle-mute') {
        this.sound.toggleMute();
        this.sound.playClick();
        this.render(this.sim.getSnapshot());
      } else if (action === 'open-glossary') {
        this.sound.playClick();
        this.sim.setGlossaryOpen(true);
      } else if (action === 'close-glossary') {
        this.sound.playClick();
        this.sim.setGlossaryOpen(false);
      } else if (action === 'dismiss-concept') {
        this.sound.playKnotChime();
        this.sim.dismissConcept();
      } else if (action === 'tutorial-next') {
        this.sound.playClick();
        this.sim.nextTutorialStep();
      } else if (action === 'tutorial-skip') {
        this.sound.playClick();
        this.sim.skipTutorial();
      } else if (action === 'play-again') {
        this.sound.playKnotChime();
        this.sim.startNewGame(false);
      }
    });
  }

  private showToast(summary: SeasonSummary): void {
    const color = summary.hadShortfall ? '#ffb8b3' : '#9ff0ba';
    this.toastEl.innerHTML = `
      <div style="font-family: var(--font-display); font-size: 15px; color: ${color}; margin-bottom: 3px;">
        ${summary.headline}
      </div>
      <div>${summary.details.join('<br/>')}</div>
    `;
    this.toastEl.classList.add('visible');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, 3600);
  }

  private render(snap: GameStateSnapshot): void {
    this.renderHud(snap);
    this.renderTutorial(snap);
    this.renderOverlays(snap);
  }

  private renderHud(snap: GameStateSnapshot): void {
    if (snap.screen === 'title') {
      this.hudWrap.innerHTML = '';
      return;
    }

    const cfg = this.sim.getCurrentSeasonConfig();
    const isMuted = this.sound.isMuted();
    const weatherCls =
      snap.weather === 'drought' || snap.weather === 'severe_elnino'
        ? 'drought'
        : snap.weather === 'frost'
          ? 'frost'
          : '';

    const mitaKnotsHtml = Array.from({ length: snap.totalMita }, (_, idx) => {
      const filled = idx < snap.unassignedMita;
      return `<span class="khipu-knot ${filled ? '' : 'empty'}" title="${filled ? 'Available Mit\'a Worker' : 'Assigned'}"></span>`;
    }).join('');

    const tutStep = snap.tutorialStepIndex >= 0 ? TUTORIAL_STEPS[snap.tutorialStepIndex] : null;
    const focusMita = tutStep?.focusTarget === 'mita';
    const focusDepots = tutStep?.focusTarget === 'depots';
    const focusAdvance = tutStep?.focusTarget === 'advance';

    const forecastHtml = snap.forecastUnlocked
      ? `<div class="forecast-strip interactive ${cfg.forecastDanger ? 'danger' : ''}">
          <span><strong>Forecast:</strong> ${cfg.forecastText}</span>
        </div>`
      : '';

    const tierCardsHtml = TIER_ORDER.map((id) => {
      const tier = snap.tiers[id];
      const tp = snap.projection.tiers[id];
      const stabColor =
        tier.stability >= 70 ? '#4caf73' : tier.stability >= 40 ? '#e8a43a' : '#e85046';

      const prodLabel =
        id === 'quechua'
          ? `+${Math.floor(5 * cfg.maizeHarvestMultiplier)} Maize / worker`
          : id === 'suni'
            ? '+2 Chuño, +1 Maize, +1 Wool / worker'
            : `+${3 + cfg.chunoHarvestBonus} Chuño, +3 Wool / worker`;

      const binsHtml = (['maize', 'chuno', 'wool'] as ResourceType[])
        .map((res) => {
          const meta = RESOURCE_META[res];
          const count = tier.stock[res];
          const net = res === 'maize' ? tp.netMaize : res === 'chuno' ? tp.netChuno : tp.netWool;
          const deltaCls = net > 0 ? 'pos' : net < 0 ? 'neg' : 'neu';
          const deltaTxt = net > 0 ? `+${net}` : `${net}`;

          const isShort =
            (res === 'wool' && tp.warmthDeficit > 0) ||
            ((res === 'maize' || res === 'chuno') && tp.foodDeficit > 0);

          const upTarget: TierId | null = id === 'quechua' ? 'suni' : id === 'suni' ? 'puna' : null;
          const downTarget: TierId | null = id === 'puna' ? 'suni' : id === 'suni' ? 'quechua' : null;

          const xferButtons = [
            upTarget
              ? `<button class="xfer-btn" data-action="transfer" data-from="${id}" data-to="${upTarget}" data-resource="${res}" ${count <= 0 ? 'disabled' : ''} title="Send 1 ${meta.label} up to ${upTarget.toUpperCase()}">↑</button>`
              : '',
            downTarget
              ? `<button class="xfer-btn" data-action="transfer" data-from="${id}" data-to="${downTarget}" data-resource="${res}" ${count <= 0 ? 'disabled' : ''} title="Send 1 ${meta.label} down to ${downTarget.toUpperCase()}">↓</button>`
              : '',
          ].join('');

          return `
            <div class="depot-bin ${isShort ? 'shortage' : ''}">
              <div class="bin-top">
                <img class="bin-icon" src="${meta.icon}" alt="${meta.label}" />
                <span class="bin-count">${count}</span>
              </div>
              <div class="bin-name">${meta.label}</div>
              <div class="bin-delta ${deltaCls}">Net ${deltaTxt}</div>
              <div class="bin-transfers">${xferButtons}</div>
            </div>
          `;
        })
        .join('');

      const bufferCls = tp.bufferRatio >= 1.5 ? '' : tp.bufferRatio >= 1.0 ? 'low' : 'crit';
      const bufferBadge = snap.bufferUnlocked
        ? `<span class="buffer-tag ${bufferCls}">Buffer ${tp.bufferRatio.toFixed(1)}×</span>`
        : '';

      const spoilNote =
        snap.spoilageActive && tp.projectedSpoilage > 0
          ? `<span style="color:#ffba8c;">−${tp.projectedSpoilage} spoil</span>`
          : '';

      return `
        <section class="tier-card tier-${id} interactive ${tp.isDeficit ? 'deficit' : ''} ${focusMita || focusDepots ? 'tutorial-focus' : ''}">
          <div class="tier-header">
            <div class="tier-title-wrap">
              <div class="tier-name">${tier.name}</div>
              <div class="tier-sub">${tier.quechuaName}</div>
            </div>
            <div class="stability-pill">
              <span class="stability-text" style="color:${stabColor};">Stability ${tier.stability}%</span>
              <div class="stability-bar">
                <div class="stability-fill" style="width:${tier.stability}%; background:${stabColor};"></div>
              </div>
            </div>
          </div>

          <div class="mita-row">
            <div class="mita-label">
              <strong>Mit'a Labor:</strong> ${prodLabel}
            </div>
            <div class="stepper">
              <button class="step-btn" data-action="mita" data-tier="${id}" data-delta="-1" ${tier.mitaAssigned <= 0 ? 'disabled' : ''} aria-label="Remove Mit'a from ${tier.name}">−</button>
              <span class="step-val">${tier.mitaAssigned}</span>
              <button class="step-btn" data-action="mita" data-tier="${id}" data-delta="1" ${snap.unassignedMita <= 0 ? 'disabled' : ''} aria-label="Add Mit'a to ${tier.name}">+</button>
            </div>
          </div>

          <div class="bins-grid">${binsHtml}</div>

          <div class="tier-footer">
            <span>Need: <strong>${tp.foodDemand} Food</strong> · <strong>${tp.warmthDemand} Wool</strong></span>
            <span>${spoilNote} ${bufferBadge}</span>
          </div>
        </section>
      `;
    }).join('');

    const hintText =
      snap.projection.status !== 'ok'
        ? `<strong>Action Needed:</strong> Move supplies with ↑/↓ or shift Mit'a workers to fix red shortages.`
        : snap.unassignedMita > 0
          ? `<strong>Tip:</strong> You still have ${snap.unassignedMita} unassigned Mit'a worker${snap.unassignedMita > 1 ? 's' : ''}!`
          : `<strong>Ready:</strong> All provinces balanced. Advance to tie Season ${snap.season}'s knot on your Khipu.`;

    this.hudWrap.innerHTML = `
      <header class="hud-top interactive">
        <div class="hud-brand">
          <span class="hud-season-badge">Season ${snap.season}/${snap.maxSeasons} · ${cfg.name}</span>
          <span class="hud-weather-pill ${weatherCls}">${snap.weatherLabel}</span>
        </div>

        <div class="hud-khipu-group">
          <div class="khipu-stat" title="Unassigned Mit'a rotational labor knots">
            <span>Mit'a Free: <strong>${snap.unassignedMita}/${snap.totalMita}</strong></span>
            <span class="khipu-knots">${mitaKnotsHtml}</span>
          </div>
          <div class="khipu-stat">
            <span>Khipu Score: <strong style="color:var(--gold-bright);">${snap.score}</strong></span>
          </div>
        </div>

        <div class="hud-actions">
          <button class="icon-btn" data-action="open-glossary" title="Glossary & Rules (H)">? Glossary</button>
          <button class="icon-btn" data-action="toggle-mute" title="Toggle Sound (M)">${isMuted ? 'Muted' : 'Sound'}</button>
        </div>
      </header>

      ${forecastHtml}

      <div class="play-layout">
        <div class="scale-readout-row">
          <div class="scale-pill ${snap.projection.status}">
            ${snap.projection.headline}
          </div>
        </div>

        <div class="tiers-deck">
          ${tierCardsHtml}
        </div>

        <footer class="action-bar interactive">
          <div class="action-hint">${hintText}</div>
          <button class="primary-btn ${focusAdvance ? 'tutorial-focus' : ''}" data-action="advance-season">
            Advance Season →
          </button>
        </footer>
      </div>
    `;
  }

  private renderTutorial(snap: GameStateSnapshot): void {
    if (
      snap.screen !== 'playing' ||
      snap.tutorialStepIndex < 0 ||
      snap.activeConcept !== null ||
      snap.glossaryOpen
    ) {
      this.tutorialEl.classList.add('hidden');
      return;
    }

    const step = TUTORIAL_STEPS[snap.tutorialStepIndex];
    if (!step) {
      this.tutorialEl.classList.add('hidden');
      return;
    }

    this.tutorialEl.classList.remove('hidden');
    this.tutorialEl.innerHTML = `
      <img src="assets/sprites/khipukamayuq.png" alt="Khipukamayuq Guide" />
      <div class="tutorial-copy">
        <div class="tutorial-step-tag">Interactive Tutorial · Step ${step.stepNumber} of ${step.totalSteps}</div>
        <div style="font-family: var(--font-display); font-size: 16px; color: var(--gold-bright);">${step.title}</div>
        <div class="tutorial-text">${step.body}</div>
      </div>
      <div class="tutorial-btns">
        <button class="icon-btn" data-action="tutorial-next">${step.stepNumber === step.totalSteps ? 'Got It' : 'Next →'}</button>
        <button class="secondary-btn" style="min-height: 30px; padding: 3px 8px; font-size: 12px;" data-action="tutorial-skip">Skip</button>
      </div>
    `;
  }

  private renderOverlays(snap: GameStateSnapshot): void {
    if (snap.screen === 'title') {
      this.overlayWrap.className = 'overlay-backdrop title-mode';
      this.overlayWrap.innerHTML = `
        <div class="title-card">
          <div class="title-emblem">
            <img src="assets/sprites/khipukamayuq.png" alt="Khipukamayuq" />
            <img src="assets/sprites/qullqa_depot.png" alt="Qullqa Storehouse" />
          </div>
          <h1 class="title-heading">Andean Qullqa Balance</h1>
          <p class="title-sub">
            Step into the sandals of an <strong>Imperial Khipukamayuq</strong> (State Accountant).
            Balance <em>mit'a</em> labor, freeze-dried <em>chuño</em>, and regional <em>qullqa</em> storehouses across three mountain altitudes to protect the empire from El Niño droughts and frosts.
          </p>
          <div class="title-pillars">
            <div class="pillar-chip">
              <img src="assets/sprites/maize_icon.png" alt="Maize" />
              <strong>Lower Valley</strong>
              <span>Maize Terraces</span>
            </div>
            <div class="pillar-chip">
              <img src="assets/sprites/chuno_icon.png" alt="Chuno" />
              <strong>Mid-Highland</strong>
              <span>Qullqa Hub</span>
            </div>
            <div class="pillar-chip">
              <img src="assets/sprites/wool_icon.png" alt="Llama Wool" />
              <strong>Highland Puna</strong>
              <span>Chuño & Wool</span>
            </div>
          </div>
          <div class="title-btn-row">
            <button class="primary-btn" data-action="start-tutorial">Begin Stewardship</button>
            <button class="secondary-btn" data-action="start-direct">Skip Tutorial</button>
          </div>
        </div>
      `;
      return;
    }

    if (snap.glossaryOpen) {
      const itemsHtml = GLOSSARY_ENTRIES.map(
        (g) => `
        <div class="glossary-item">
          <div class="glossary-term">${g.term} <span style="font-family:var(--font-body); font-size:12px; color:var(--muted); font-weight:400;">(${g.pronunciation})</span></div>
          <div class="glossary-def">${g.definition}</div>
        </div>
      `,
      ).join('');

      this.overlayWrap.className = 'overlay-backdrop';
      this.overlayWrap.innerHTML = `
        <div class="edu-modal">
          <div class="edu-header">
            <img class="edu-portrait" src="assets/sprites/khipukamayuq.png" alt="Khipukamayuq" />
            <div>
              <div class="edu-kicker">Khipukamayuq Handbook</div>
              <h2 class="edu-title">Andean Logistics Glossary</h2>
            </div>
          </div>
          <div class="glossary-list">${itemsHtml}</div>
          <div class="edu-actions">
            <button class="primary-btn" data-action="close-glossary">Back to Terraces</button>
          </div>
        </div>
      `;
      return;
    }

    if (snap.activeConcept) {
      const c = snap.activeConcept;
      this.overlayWrap.className = 'overlay-backdrop';
      this.overlayWrap.innerHTML = `
        <div class="edu-modal">
          <div class="edu-header">
            <img class="edu-portrait" src="assets/sprites/khipukamayuq.png" alt="Khipukamayuq" />
            <div>
              <div class="edu-kicker">${c.kicker}</div>
              <h2 class="edu-title">${c.title}</h2>
            </div>
          </div>
          <p class="edu-body">${c.body}</p>
          <div class="edu-callout">${c.realWorldNote}</div>
          <div class="edu-actions">
            <button class="primary-btn" data-action="dismiss-concept">Continue Stewardship</button>
          </div>
        </div>
      `;
      return;
    }

    if (snap.screen === 'victory' || snap.screen === 'gameover') {
      const isWin = snap.screen === 'victory';
      this.overlayWrap.className = 'overlay-backdrop';
      this.overlayWrap.innerHTML = `
        <div class="edu-modal" style="text-align:center; align-items:center;">
          <img class="edu-portrait" src="assets/sprites/${isWin ? 'khipukamayuq' : 'qullqa_depot'}.png" alt="Audit Result" style="width:80px; height:80px;" />
          <div class="edu-kicker">${isWin ? 'Imperial Stewardship Complete!' : 'Provincial Famine Alert'}</div>
          <h2 class="edu-title">${isWin ? snap.player.rank : 'The Balance Scale Tipped'}</h2>
          <p class="edu-body">
            ${
              isWin
                ? 'Your knotted khipu records and well-stocked qullqa granaries carried all three Andean ecological tiers safely through El Niño droughts and highland frosts!'
                : snap.famineReason ?? 'A province fell into famine.'
            }
          </p>
          <div class="audit-grid">
            <div class="audit-stat">
              <div class="audit-val">${snap.score}</div>
              <div class="audit-lbl">Khipu Score</div>
            </div>
            <div class="audit-stat">
              <div class="audit-val">${snap.player.seasonsSurvived}/${snap.maxSeasons}</div>
              <div class="audit-lbl">Seasons Balanced</div>
            </div>
            <div class="audit-stat">
              <div class="audit-val">${snap.imperialStability}%</div>
              <div class="audit-lbl">Avg Stability</div>
            </div>
          </div>
          <div class="edu-actions" style="justify-content:center; width:100%;">
            <button class="primary-btn" data-action="play-again">Play Again</button>
          </div>
        </div>
      `;
      return;
    }

    this.overlayWrap.className = 'overlay-backdrop hidden';
    this.overlayWrap.innerHTML = '';
  }
}
