import { renderInflationChart, renderRatioChart } from './chartsCanvas';
import {
  GLOSSARY_BY_ID,
  GLOSSARY_TERMS,
  HUBS,
  TUTORIAL_STEPS,
} from './content';
import {
  EMERGENCY_RESERVE_COST,
  estimateCaravanVolume,
  estimateTollRevenue,
  getInflationZone,
} from './simulation';
import type { ExchangePolicy, GameState } from './types';

export interface UICallbacks {
  onStartGame: () => void;
  onAdvanceCycle: () => void;
  onToggleAuto: () => void;
  onTariffChange: (rate: number) => void;
  onExchangeChange: (policy: ExchangePolicy) => void;
  onGradualToggle: () => void;
  onGradualRateChange: (rate: number) => void;
  onDeployEmergency: () => void;
  onToggleMute: () => void;
  onToggleGlossary: (open: boolean) => void;
  onReplayTutorial: () => void;
  onTutorialStep: (delta: number) => void;
  onTutorialSkip: () => void;
  onConceptAction: (runAction: boolean) => void;
  onCloseHubCallout: () => void;
  onPlayAgain: () => void;
}

export class LedgerUI {
  private callbacks: UICallbacks;
  private highlightedEl: Element | null = null;
  private tooltipEl: HTMLElement;
  private inflationCanvas: HTMLCanvasElement;
  private ratioCanvas: HTMLCanvasElement;

  constructor(callbacks: UICallbacks) {
    this.callbacks = callbacks;
    this.tooltipEl = document.getElementById('term-tooltip')!;
    this.inflationCanvas = document.getElementById(
      'chart-inflation',
    ) as HTMLCanvasElement;
    this.ratioCanvas = document.getElementById(
      'chart-ratio',
    ) as HTMLCanvasElement;

    this.populateGlossary();
    this.bindEvents();
  }

  private populateGlossary(): void {
    const list = document.getElementById('glossary-list');
    if (!list) return;
    list.innerHTML = GLOSSARY_TERMS.map(
      (t) => `
      <div class="glossary-item">
        <h4>${t.term}</h4>
        <p><strong>In short:</strong> ${t.shortDef}</p>
        <p>${t.explanation}</p>
        <div class="rw">🌍 Real-World Connection: ${t.realWorld}</div>
      </div>
    `,
    ).join('');
  }

  private bindEvents(): void {
    document
      .getElementById('btn-start-game')
      ?.addEventListener('click', () => this.callbacks.onStartGame());

    document
      .getElementById('btn-advance')
      ?.addEventListener('click', () => this.callbacks.onAdvanceCycle());

    document
      .getElementById('btn-auto')
      ?.addEventListener('click', () => this.callbacks.onToggleAuto());

    const tariffSlider = document.getElementById(
      'tariff-slider',
    ) as HTMLInputElement | null;
    tariffSlider?.addEventListener('input', () => {
      this.callbacks.onTariffChange(Number(tariffSlider.value));
    });

    document.querySelectorAll<HTMLButtonElement>('[data-exchange]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const policy = btn.dataset.exchange as ExchangePolicy;
        this.callbacks.onExchangeChange(policy);
      });
    });

    document
      .getElementById('btn-gradual-toggle')
      ?.addEventListener('click', () => this.callbacks.onGradualToggle());

    document.querySelectorAll<HTMLButtonElement>('[data-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onGradualRateChange(Number(btn.dataset.rate));
      });
    });

    document
      .getElementById('btn-emergency')
      ?.addEventListener('click', () => this.callbacks.onDeployEmergency());

    document
      .getElementById('btn-mute')
      ?.addEventListener('click', () => this.callbacks.onToggleMute());

    document
      .getElementById('btn-glossary')
      ?.addEventListener('click', () => this.callbacks.onToggleGlossary(true));

    document
      .getElementById('glossary-close-btn')
      ?.addEventListener('click', () => this.callbacks.onToggleGlossary(false));

    document
      .getElementById('glossary-done-btn')
      ?.addEventListener('click', () => this.callbacks.onToggleGlossary(false));

    document
      .getElementById('btn-help')
      ?.addEventListener('click', () => this.callbacks.onReplayTutorial());

    document
      .getElementById('tut-prev-btn')
      ?.addEventListener('click', () => this.callbacks.onTutorialStep(-1));

    document
      .getElementById('tut-next-btn')
      ?.addEventListener('click', () => this.callbacks.onTutorialStep(1));

    document
      .getElementById('tut-skip-btn')
      ?.addEventListener('click', () => this.callbacks.onTutorialSkip());

    document
      .getElementById('concept-action-btn')
      ?.addEventListener('click', () => this.callbacks.onConceptAction(true));

    document
      .getElementById('concept-dismiss-btn')
      ?.addEventListener('click', () => this.callbacks.onConceptAction(false));

    document
      .getElementById('hub-close-btn')
      ?.addEventListener('click', () => this.callbacks.onCloseHubCallout());

    document
      .getElementById('btn-play-again')
      ?.addEventListener('click', () => this.callbacks.onPlayAgain());

    // Inline vocabulary tooltips (hover + tap support)
    document.querySelectorAll<HTMLElement>('.term-link').forEach((el) => {
      const show = (ev: Event) => {
        ev.stopPropagation();
        const id = el.dataset.term;
        if (!id || !GLOSSARY_BY_ID[id]) return;
        this.showTermTooltip(el, id);
      };
      el.addEventListener('mouseenter', show);
      el.addEventListener('click', show);
      el.addEventListener('mouseleave', () => this.hideTermTooltip());
    });

    document.addEventListener('pointerdown', (ev) => {
      const target = ev.target as HTMLElement | null;
      if (
        target &&
        !target.closest('.term-link') &&
        !target.closest('#term-tooltip')
      ) {
        this.hideTermTooltip();
      }
    });
  }

  private showTermTooltip(anchor: HTMLElement, termId: string): void {
    const term = GLOSSARY_BY_ID[termId];
    if (!term) return;
    document.getElementById('tip-title')!.textContent = term.term;
    document.getElementById('tip-body')!.textContent = term.shortDef;
    document.getElementById('tip-rw')!.textContent = `🌍 ${term.realWorld}`;

    this.tooltipEl.classList.remove('hidden');
    const rect = anchor.getBoundingClientRect();
    const tipRect = this.tooltipEl.getBoundingClientRect();
    let left = rect.left;
    let top = rect.bottom + 8;

    if (left + tipRect.width > window.innerWidth - 12) {
      left = window.innerWidth - tipRect.width - 12;
    }
    if (left < 12) left = 12;
    if (top + tipRect.height > window.innerHeight - 12) {
      top = Math.max(12, rect.top - tipRect.height - 8);
    }

    this.tooltipEl.style.left = `${left}px`;
    this.tooltipEl.style.top = `${top}px`;
  }

  hideTermTooltip(): void {
    this.tooltipEl.classList.add('hidden');
  }

  render(state: GameState, isMuted: boolean): void {
    // 1. Header KPIs
    document.getElementById('kpi-bullion')!.textContent =
      `${state.bullion.toLocaleString()} M`;

    const infZone = getInflationZone(state.inflation);
    const infEl = document.getElementById('kpi-inflation')!;
    const infZoneEl = document.getElementById('kpi-inflation-zone')!;
    infEl.textContent = `${state.inflation.toFixed(1)}%`;
    infEl.className = `kpi-value mono ${
      infZone === 'safe'
        ? 'safe'
        : infZone === 'warning'
          ? 'warning'
          : 'danger'
    }`;
    infZoneEl.textContent =
      infZone === 'safe'
        ? 'SAFE'
        : infZone === 'warning'
          ? 'CAUTION'
          : 'DANGER';

    const barFill = document.getElementById('inflation-bar-fill')!;
    barFill.style.width = `${Math.min(100, (state.inflation / 30) * 100)}%`;
    barFill.style.backgroundColor =
      infZone === 'safe'
        ? '#2E7D6B'
        : infZone === 'warning'
          ? '#E5B94E'
          : '#C84B31';

    document.getElementById('kpi-cycle')!.textContent =
      `C${state.cycle}/${state.maxCycles} · Yr ${state.year}`;

    const cyclesToHajj = Math.max(0, state.hajj.nextCycle - state.cycle);
    document.getElementById('kpi-hajj')!.textContent =
      cyclesToHajj === 0
        ? `NOW! · ${Math.round(state.diplomacy)}/100`
        : `In ${cyclesToHajj} · ${Math.round(state.diplomacy)}/100`;

    document.getElementById('btn-mute')!.innerHTML = isMuted
      ? '♪ <span class="btn-label">Muted</span>'
      : '♪ <span class="btn-label">Sound</span>';

    // 2. Map status pill & Hub Callout
    const statusPill = document.getElementById('map-status-pill')!;
    if (state.sandstorm.active) {
      statusPill.className = state.sandstorm.mitigated
        ? 'map-status-pill'
        : 'map-status-pill storm';
      statusPill.textContent = state.sandstorm.mitigated
        ? `Relief Guides Active · ${state.caravanVolume} Caravans`
        : `🌪️ Sandstorm! ${state.sandstorm.routeLabel}`;
    } else {
      statusPill.className = 'map-status-pill';
      statusPill.textContent = `${state.seasonName} · ${state.caravanVolume} Caravans`;
    }

    const callout = document.getElementById('hub-callout')!;
    const mapHeaderStrip = document.querySelector('.map-header-strip');
    mapHeaderStrip?.classList.toggle('hidden', Boolean(state.selectedHubId));
    if (state.selectedHubId) {
      const cfg = HUBS[state.selectedHubId];
      const hs = state.hubs[state.selectedHubId];
      callout.classList.remove('hidden');
      document.getElementById('hub-callout-name')!.textContent = cfg.name;
      document.getElementById('hub-callout-sub')!.textContent =
        `${cfg.subtitle}${cfg.isTollStation ? ' · Oasis Toll Station' : ''}`;
      document.getElementById('hub-callout-stocks')!.innerHTML = `
        <span class="stock-chip gold">Gold: ${hs.goldStock}</span>
        <span class="stock-chip salt">Salt: ${hs.saltStock}</span>
      `;
      document.getElementById('hub-callout-desc')!.textContent =
        cfg.description;
      document.getElementById('hub-callout-fact')!.textContent =
        `📜 ${cfg.historicalFact}`;
    } else {
      callout.classList.add('hidden');
    }

    // 3. Policy Controls
    document.getElementById('badge-ratio')!.textContent =
      `${state.goldSaltRatio.toFixed(2)} : 1`;
    const descEx = document.getElementById('desc-exchange')!;
    if (state.exchangePolicy === 'conserve_gold') {
      descEx.textContent =
        'Holding gold dust in the vault saves bullion (+45M/cycle) and cools inflation.';
    } else if (state.exchangePolicy === 'subsidize_salt') {
      descEx.textContent =
        'Subsidizing Taghaza salt (-55M/cycle) floods hubs with salt and strongly cools inflation.';
    } else {
      descEx.textContent =
        'Balanced 1:1 market trade keeps gold dust and rock salt flowing smoothly.';
    }

    document
      .querySelectorAll<HTMLButtonElement>('[data-exchange]')
      .forEach((btn) => {
        btn.classList.toggle(
          'active',
          btn.dataset.exchange === state.exchangePolicy,
        );
      });

    const tariffSlider = document.getElementById(
      'tariff-slider',
    ) as HTMLInputElement;
    tariffSlider.value = String(state.tariffRate);
    document.getElementById('badge-tariff')!.textContent =
      `${state.tariffRate}%`;
    const estVol = estimateCaravanVolume(
      state.tariffRate,
      state.sandstorm.active,
      state.sandstorm.mitigated,
    );
    const estRev = estimateTollRevenue(state.tariffRate, estVol);
    document.getElementById('tariff-rev-preview')!.textContent =
      `Est. Revenue: +${estRev}M`;
    document.getElementById('tariff-vol-preview')!.textContent =
      `Caravans: ${estVol}/cycle`;

    const gradBtn = document.getElementById('btn-gradual-toggle')!;
    gradBtn.textContent = state.gradualReleaseEnabled ? 'ON' : 'OFF';
    gradBtn.className = `switch-btn ${state.gradualReleaseEnabled ? 'on' : 'off'}`;

    document
      .querySelectorAll<HTMLButtonElement>('[data-rate]')
      .forEach((btn) => {
        btn.classList.toggle(
          'active',
          Number(btn.dataset.rate) === state.gradualReleaseRate,
        );
      });

    const hajjPct = Math.min(
      100,
      Math.round((state.hajj.fundedGold / state.hajj.requiredGold) * 100),
    );
    document.getElementById('hajj-fund-label')!.textContent =
      `Hajj Fund: ${state.hajj.fundedGold} / ${state.hajj.requiredGold} M (${hajjPct}%)`;
    document.getElementById('hajj-cycles-label')!.textContent =
      `Due Cycle ${state.hajj.nextCycle}`;
    (document.getElementById('hajj-fill') as HTMLElement).style.width =
      `${hajjPct}%`;

    // Emergency Reserve button
    const emBtn = document.getElementById('btn-emergency') as HTMLButtonElement;
    const stormBadge = document.getElementById('badge-storm-status')!;
    if (state.sandstorm.active && !state.sandstorm.mitigated) {
      stormBadge.textContent = 'STORM!';
      stormBadge.style.color = '#9E3D22';
      emBtn.disabled = state.bullion < EMERGENCY_RESERVE_COST;
      emBtn.className = 'emergency-btn alert';
      emBtn.textContent = `Deploy Relief Caravans (-${EMERGENCY_RESERVE_COST}M)`;
    } else if (state.sandstorm.active && state.sandstorm.mitigated) {
      stormBadge.textContent = 'RELIEF ACTIVE';
      stormBadge.style.color = '#2E7D6B';
      emBtn.disabled = true;
      emBtn.className = 'emergency-btn mitigated';
      emBtn.textContent = '✓ Relief Caravans Guiding Route';
    } else {
      stormBadge.textContent = 'CLEAR';
      stormBadge.style.color = '#2E7D6B';
      emBtn.disabled = true;
      emBtn.className = 'emergency-btn';
      emBtn.textContent = 'All Saharan Routes Clear';
    }

    // Turn Advance Footer
    const autoBtn = document.getElementById('btn-auto')!;
    autoBtn.textContent = state.autoAdvance ? 'AUTO: ON' : 'AUTO: OFF';
    autoBtn.classList.toggle('active', state.autoAdvance);

    const advBtn = document.getElementById('btn-advance')!;
    advBtn.textContent =
      state.cycle === state.hajj.nextCycle
        ? 'Launch Annual Hajj Cycle →'
        : `Advance to Cycle ${Math.min(state.maxCycles, state.cycle + 1)} →`;

    document.getElementById('cycle-ticker')!.textContent =
      state.lastReport.summary;

    // 4. Charts
    document.getElementById('chart-inflation-now')!.textContent =
      `${state.inflation.toFixed(1)}%`;
    document.getElementById('chart-ratio-now')!.textContent =
      `${state.goldSaltRatio.toFixed(2)} : 1`;
    renderInflationChart(this.inflationCanvas, state.history);
    renderRatioChart(this.ratioCanvas, state.history);

    // 5. Overlays: Title, Tutorial, Concept Popup, Glossary, Game Over
    document
      .getElementById('app')!
      .classList.toggle('title-mode', state.screen === 'title');

    document
      .getElementById('title-overlay')!
      .classList.toggle('hidden', state.screen !== 'title');

    this.renderTutorial(state);
    this.renderConceptPopup(state);

    document
      .getElementById('glossary-overlay')!
      .classList.toggle('hidden', !state.glossaryOpen);

    this.renderGameOver(state);
  }

  private renderTutorial(state: GameState): void {
    const pop = document.getElementById('tutorial-popover')!;
    const shouldShow =
      state.screen === 'playing' &&
      state.tutorialActive &&
      !state.activePopup &&
      !state.glossaryOpen;

    if (this.highlightedEl) {
      this.highlightedEl.classList.remove('tutorial-highlight');
      this.highlightedEl = null;
    }

    if (!shouldShow) {
      pop.classList.add('hidden');
      return;
    }

    const step =
      TUTORIAL_STEPS[
        Math.min(TUTORIAL_STEPS.length - 1, Math.max(0, state.tutorialStepIndex))
      ];
    pop.classList.remove('hidden');

    document.getElementById('tut-step-tag')!.textContent =
      `WARDEN GUIDE · STEP ${state.tutorialStepIndex + 1} OF ${TUTORIAL_STEPS.length}`;
    document.getElementById('tut-title')!.textContent = step.title;
    document.getElementById('tut-body')!.textContent = step.body;
    document.getElementById('tut-hint')!.textContent = step.hint;

    const prevBtn = document.getElementById('tut-prev-btn') as HTMLButtonElement;
    prevBtn.style.visibility = state.tutorialStepIndex === 0 ? 'hidden' : 'visible';

    const nextBtn = document.getElementById('tut-next-btn')!;
    nextBtn.textContent =
      state.tutorialStepIndex === TUTORIAL_STEPS.length - 1
        ? 'Start Governing ✓'
        : 'Next →';

    if (step.targetSelector) {
      const target = document.querySelector(step.targetSelector);
      if (target) {
        target.classList.add('tutorial-highlight');
        this.highlightedEl = target;
      }
    }
  }

  private renderConceptPopup(state: GameState): void {
    const overlay = document.getElementById('concept-overlay')!;
    const popup = state.activePopup;
    if (!popup || state.screen !== 'playing') {
      overlay.classList.add('hidden');
      return;
    }
    overlay.classList.remove('hidden');
    document.getElementById('concept-badge')!.textContent = popup.badge;
    document.getElementById('concept-title')!.textContent = popup.title;
    document.getElementById('concept-body')!.textContent = popup.body;
    document.getElementById('concept-tip')!.textContent = `💡 ${popup.tip}`;
    document.getElementById('concept-rw')!.textContent = `🌍 ${popup.realWorld}`;

    const actionBtn = document.getElementById('concept-action-btn')!;
    const dismissBtn = document.getElementById('concept-dismiss-btn')!;
    actionBtn.textContent = popup.actionLabel ?? 'Understood';
    dismissBtn.style.display =
      popup.actionType && popup.actionType !== 'acknowledge'
        ? 'inline-block'
        : 'none';
  }

  private renderGameOver(state: GameState): void {
    const overlay = document.getElementById('gameover-overlay')!;
    if (state.screen !== 'gameover') {
      overlay.classList.add('hidden');
      return;
    }
    overlay.classList.remove('hidden');
    document.getElementById('gameover-eyebrow')!.textContent =
      state.outcome === 'victory'
        ? 'Royal Commendation · 18 Cycles Complete'
        : 'Treasury Debrief';
    document.getElementById('gameover-title')!.textContent = state.outcomeTitle;
    document.getElementById('gameover-summary')!.textContent =
      state.outcomeSummary;

    document.getElementById('gameover-stats')!.innerHTML = `
      <div class="debrief-stat">
        <div class="debrief-stat-label">Final Score</div>
        <div class="debrief-stat-val">${state.score.toLocaleString()}</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Best Score</div>
        <div class="debrief-stat-val">${state.bestScore.toLocaleString()}</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Final Inflation</div>
        <div class="debrief-stat-val">${state.inflation.toFixed(1)}%</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Hajj Diplomacy</div>
        <div class="debrief-stat-val">${Math.round(state.diplomacy)}/100</div>
      </div>
    `;
  }
}
