import { GameAudio } from './audio';
import { GLOSSARY, PORTS, TUTORIAL_STEPS } from './data';
import { computeForecast, formatCalendarDate, getPortCurrentRisk, Simulation } from './simulation';
import { ConceptId, ForecastResult, Ship, WorkflowId } from './types';

const WORKFLOW_LABELS: Record<WorkflowId, string> = {
  origin_alerts: 'Origin Risk Alerts',
  symptom_screening: 'Crew Screening',
  cargo_separation: 'Cargo Separation',
};

export class DashboardUI {
  private sim: Simulation;
  private audio: GameAudio;
  private onLayoutChange: () => void;

  // Cached DOM references
  private elDay = document.getElementById('hud-day')!;
  private elCalendar = document.getElementById('hud-calendar')!;
  private elCases = document.getElementById('stat-cases')!;
  private elIncubating = document.getElementById('stat-incubating')!;
  private elFood = document.getElementById('stat-food')!;
  private elTreasury = document.getElementById('stat-treasury')!;
  private elGlossaryCount = document.getElementById('glossary-count')!;
  private elBtnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private elBtnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private elSpeedBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('.speed-btn'));

  // Policy & Forecast
  private elPolicyLabel = document.getElementById('policy-days-label')!;
  private elPolicySlider = document.getElementById('policy-slider') as HTMLInputElement;
  private elSliderVal = document.getElementById('slider-val')!;
  private elChkAutoHold = document.getElementById('chk-auto-hold') as HTMLInputElement;
  private elPresetBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('.preset-btn'));
  private elFcDays = document.getElementById('fc-days')!;
  private elFcRisk = document.getElementById('fc-risk')!;
  private elFcTrade = document.getElementById('fc-trade')!;
  private elFcSummary = document.getElementById('fc-summary')!;

  // Workflow strip
  private elWfBadges = document.getElementById('wf-badges')!;

  // Ship Queue & Inspector
  private elQueueList = document.getElementById('ship-queue-list')!;
  private elQueueBadge = document.getElementById('queue-badge')!;
  private elQueueCountText = document.getElementById('queue-count-text')!;
  private elInspector = document.getElementById('ship-inspector')!;
  private elInspName = document.getElementById('insp-name')!;
  private elInspMeta = document.getElementById('insp-meta')!;
  private elInspBill = document.getElementById('insp-bill')!;
  private elInspStatus = document.getElementById('insp-status')!;
  private elInspHoldRow = document.getElementById('insp-hold-row')!;
  private elInspHold = document.getElementById('insp-hold')!;
  private elInspScreen = document.getElementById('insp-screen')!;
  private elInspNote = document.getElementById('insp-note')!;
  private elActHoldDays = document.getElementById('act-hold-days')!;
  private elBtnInspect = document.getElementById('btn-act-inspect') as HTMLButtonElement;
  private elBtnHold = document.getElementById('btn-act-hold') as HTMLButtonElement;
  private elBtnCargo = document.getElementById('btn-act-cargo') as HTMLButtonElement;
  private elBtnClear = document.getElementById('btn-act-clear') as HTMLButtonElement;
  private elBtnTurn = document.getElementById('btn-act-turn') as HTMLButtonElement;

  // Modals
  private elTitleOverlay = document.getElementById('title-overlay')!;
  private elTutorialOverlay = document.getElementById('tutorial-overlay')!;
  private elTutStepTag = document.getElementById('tut-step-tag')!;
  private elTutTitle = document.getElementById('tut-title')!;
  private elTutBody = document.getElementById('tut-body')!;
  private elBtnTutNext = document.getElementById('btn-tut-next') as HTMLButtonElement;

  private elConceptModal = document.getElementById('concept-modal')!;
  private elConceptKicker = document.getElementById('concept-kicker')!;
  private elConceptTitle = document.getElementById('concept-title')!;
  private elConceptPlain = document.getElementById('concept-plain')!;
  private elConceptHistory = document.getElementById('concept-history')!;
  private elConceptModern = document.getElementById('concept-modern')!;

  private elGlossaryModal = document.getElementById('glossary-modal')!;
  private elGlossaryList = document.getElementById('glossary-list')!;

  private elEndModal = document.getElementById('end-modal')!;
  private elEndKicker = document.getElementById('end-kicker')!;
  private elEndTitle = document.getElementById('end-title')!;
  private elEndSummary = document.getElementById('end-summary')!;
  private elEndStatsGrid = document.getElementById('end-stats-grid')!;
  private elEndComparison = document.getElementById('end-comparison')!;
  private elBtnEndless = document.getElementById('btn-endless') as HTMLButtonElement;

  // Mobile Tabs
  private elDashTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.dash-tab'));
  private elDashSections = Array.from(document.querySelectorAll<HTMLElement>('.dash-section'));

  private lastQueueSignature = '';
  private lastConceptShown: ConceptId | null = null;
  private lastEndScreenShown = false;

  constructor(sim: Simulation, audio: GameAudio, onLayoutChange: () => void) {
    this.sim = sim;
    this.audio = audio;
    this.onLayoutChange = onLayoutChange;
    this.bindEvents();
    this.updateMuteButton();
  }

  private bindEvents(): void {
    // Title Start CTA
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('seal', 0.7);
      this.startNewGame(true);
    });

    // Pause / Speed Controls
    this.elBtnPause.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.state.paused = !this.sim.state.paused;
      this.audio.playSfx('parchment', 0.45);
      this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
    });

    for (const btn of this.elSpeedBtns) {
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        const spd = Number(btn.dataset.speed) as 1 | 2 | 4;
        this.sim.state.speed = spd;
        this.sim.state.paused = false;
        this.audio.playSfx('parchment', 0.4);
        this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
      });
    }

    // Mute Toggle
    this.elBtnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.toggleMute();
      this.updateMuteButton();
    });

    // Policy Presets
    for (const btn of this.elPresetBtns) {
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        const days = Number(btn.dataset.days);
        this.sim.setPolicyDays(days);
        this.audio.playSfx('seal', 0.55);
        this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
      });
    }

    // Policy Slider
    this.elPolicySlider.addEventListener('input', () => {
      this.audio.unlockAndStartBgm();
      const days = Number(this.elPolicySlider.value);
      this.sim.setPolicyDays(days);
      this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
    });

    // Auto-apply checkbox
    this.elChkAutoHold.addEventListener('change', () => {
      this.sim.state.autoApplyPolicy = this.elChkAutoHold.checked;
      this.audio.playSfx('parchment', 0.4);
    });

    // Ship Inspector Controls
    document.getElementById('btn-close-insp')!.addEventListener('click', () => {
      this.sim.state.selectedShipId = null;
      this.audio.playSfx('parchment', 0.35);
      this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
    });

    this.elBtnInspect.addEventListener('click', () => {
      if (this.sim.state.selectedShipId !== null) {
        this.sim.inspectShip(this.sim.state.selectedShipId);
      }
    });

    this.elBtnHold.addEventListener('click', () => {
      if (this.sim.state.selectedShipId !== null) {
        const hold = Math.max(10, this.sim.state.policyDays);
        this.sim.holdShipInQuarantine(this.sim.state.selectedShipId, hold);
      }
    });

    this.elBtnCargo.addEventListener('click', () => {
      if (this.sim.state.selectedShipId !== null) {
        this.sim.unloadCargoOnly(this.sim.state.selectedShipId);
      }
    });

    this.elBtnClear.addEventListener('click', () => {
      if (this.sim.state.selectedShipId !== null) {
        this.sim.clearShipToDock(this.sim.state.selectedShipId);
      }
    });

    this.elBtnTurn.addEventListener('click', () => {
      if (this.sim.state.selectedShipId !== null) {
        this.sim.turnAwayShip(this.sim.state.selectedShipId);
      }
    });

    // Tutorial Buttons
    document.getElementById('btn-tut-skip')!.addEventListener('click', () => {
      this.finishTutorial();
    });
    this.elBtnTutNext.addEventListener('click', () => {
      this.audio.playSfx('parchment', 0.45);
      if (this.sim.state.tutorialStep < TUTORIAL_STEPS.length - 1) {
        this.sim.state.tutorialStep += 1;
        this.renderTutorial();
      } else {
        this.finishTutorial();
      }
    });

    // Concept Modal Dismiss
    document.getElementById('btn-concept-ok')!.addEventListener('click', () => {
      this.audio.playSfx('parchment', 0.45);
      this.sim.dismissActiveConcept();
      this.lastConceptShown = null;
      this.elConceptModal.classList.add('hidden');
    });

    // Glossary Modal
    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('parchment', 0.5);
      this.openGlossary();
    });
    document.getElementById('btn-close-glossary')!.addEventListener('click', () => {
      this.audio.playSfx('parchment', 0.4);
      this.elGlossaryModal.classList.add('hidden');
    });

    // End-of-Campaign Buttons
    document.getElementById('btn-restart')!.addEventListener('click', () => {
      this.audio.playSfx('seal', 0.65);
      this.lastEndScreenShown = false;
      this.elEndModal.classList.add('hidden');
      this.startNewGame(false);
    });
    this.elBtnEndless.addEventListener('click', () => {
      this.audio.playSfx('seal', 0.6);
      this.sim.state.endlessMode = true;
      this.sim.state.screen = 'playing';
      this.lastEndScreenShown = false;
      this.elEndModal.classList.add('hidden');
    });

    // Mobile Tabs
    for (const tab of this.elDashTabs) {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab!;
        for (const t of this.elDashTabs) t.classList.toggle('active', t === tab);
        for (const sec of this.elDashSections) {
          sec.classList.toggle('active-tab', sec.dataset.section === target);
        }
        this.audio.playSfx('parchment', 0.35);
        this.onLayoutChange();
      });
    }

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.state.screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.sim.state.paused = !this.sim.state.paused;
      } else if (e.key === '1') {
        this.sim.state.speed = 1;
        this.sim.state.paused = false;
      } else if (e.key === '2') {
        this.sim.state.speed = 2;
        this.sim.state.paused = false;
      } else if (e.key === '3' || e.key === '4') {
        this.sim.state.speed = 4;
        this.sim.state.paused = false;
      } else if (e.key.toLowerCase() === 'g') {
        if (this.elGlossaryModal.classList.contains('hidden')) this.openGlossary();
        else this.elGlossaryModal.classList.add('hidden');
      } else if (e.key.toLowerCase() === 'm') {
        this.audio.toggleMute();
        this.updateMuteButton();
      } else if (e.key === 'Escape') {
        this.elGlossaryModal.classList.add('hidden');
        this.sim.state.selectedShipId = null;
      }
    });
  }

  startNewGame(withTutorial: boolean): void {
    this.sim.reset(withTutorial);
    document.getElementById('app')?.classList.remove('on-title');
    this.elTitleOverlay.classList.add('hidden');
    this.elEndModal.classList.add('hidden');
    this.elConceptModal.classList.add('hidden');
    this.lastConceptShown = null;
    this.lastEndScreenShown = false;
    this.lastQueueSignature = '';

    if (withTutorial) {
      this.renderTutorial();
    } else {
      this.clearTutorialHighlights();
      this.elTutorialOverlay.classList.add('hidden');
    }
    this.onLayoutChange();
  }

  private renderTutorial(): void {
    const step = TUTORIAL_STEPS[this.sim.state.tutorialStep];
    if (!step) {
      this.finishTutorial();
      return;
    }
    this.clearTutorialHighlights();
    this.elTutorialOverlay.classList.remove('hidden');
    this.elTutStepTag.textContent = `Step ${this.sim.state.tutorialStep + 1} of ${TUTORIAL_STEPS.length}`;
    this.elTutTitle.textContent = step.title;
    this.elTutBody.textContent = step.body;
    this.elBtnTutNext.textContent =
      this.sim.state.tutorialStep === TUTORIAL_STEPS.length - 1 ? 'Start Governing' : 'Next';

    if (step.highlightSelector) {
      const target = document.querySelector(step.highlightSelector);
      if (target) target.classList.add('tut-highlight');
    }
  }

  private clearTutorialHighlights(): void {
    document.querySelectorAll('.tut-highlight').forEach((el) => el.classList.remove('tut-highlight'));
  }

  finishTutorial(): void {
    this.clearTutorialHighlights();
    this.sim.state.tutorialActive = false;
    this.sim.state.paused = false;
    this.elTutorialOverlay.classList.add('hidden');
    this.audio.playSfx('seal', 0.55);
    this.sim.flushPendingConcept();
  }

  dismissAllOverlays(): void {
    this.clearTutorialHighlights();
    this.sim.state.tutorialActive = false;
    this.sim.state.activeConcept = null;
    this.sim.state.pendingConceptQueue = [];
    this.sim.state.paused = false;
    this.elTutorialOverlay.classList.add('hidden');
    this.elConceptModal.classList.add('hidden');
    this.elGlossaryModal.classList.add('hidden');
  }

  private openGlossary(): void {
    const unlocked = this.sim.state.unlockedConcepts;
    const allIds = Object.keys(GLOSSARY) as ConceptId[];
    this.elGlossaryList.innerHTML = '';

    for (const id of allIds) {
      const entry = GLOSSARY[id];
      const isUnlocked = unlocked.includes(id);
      const card = document.createElement('div');
      card.className = 'glossary-entry';
      card.innerHTML = isUnlocked
        ? `<h4>${entry.title}</h4>
           <p>${entry.plain}</p>
           <div class="glossary-modern"><strong>Modern link:</strong> ${entry.modern}</div>`
        : `<h4>${entry.title} <span class="muted-text">(Locked — keep governing to discover)</span></h4>
           <p class="muted-text">${entry.kicker}</p>`;
      this.elGlossaryList.appendChild(card);
    }
    this.elGlossaryModal.classList.remove('hidden');
  }

  private updateMuteButton(): void {
    this.elBtnMute.textContent = this.audio.isMuted() ? '🔇' : '🔊';
  }

  syncUI(forecast: ForecastResult): void {
    const st = this.sim.state;

    // 1. Top HUD Bar
    this.elDay.textContent = `Day ${st.day}`;
    this.elCalendar.textContent = formatCalendarDate(st.day);
    this.elCases.textContent = String(Math.round(st.citySymptomatic));
    this.elIncubating.textContent = String(Math.round(st.cityIncubating));
    this.elFood.textContent = `${Math.round(st.foodSupply)}%`;
    this.elTreasury.textContent = Math.round(st.treasury).toLocaleString('en-US');
    this.elGlossaryCount.textContent = String(st.unlockedConcepts.length);

    this.elBtnPause.textContent = st.paused ? '▶' : '⏸';
    for (const btn of this.elSpeedBtns) {
      btn.classList.toggle('active', !st.paused && Number(btn.dataset.speed) === st.speed);
    }

    // 2. Policy Controls & Forecast
    this.elPolicyLabel.textContent = `${st.policyDays} Days`;
    this.elPolicySlider.value = String(st.policyDays);
    this.elSliderVal.textContent = `${st.policyDays}d`;
    this.elChkAutoHold.checked = st.autoApplyPolicy;

    for (const btn of this.elPresetBtns) {
      btn.classList.toggle('active', Number(btn.dataset.days) === st.policyDays);
    }

    this.elFcDays.textContent = String(forecast.policyDays);
    const riskTier =
      forecast.outbreakRiskPct >= 50 ? 'High' : forecast.outbreakRiskPct >= 22 ? 'Moderate' : 'Low';
    this.elFcRisk.textContent = `${riskTier} (${forecast.outbreakRiskPct}%)`;
    this.elFcRisk.className = `fc-val ${
      forecast.outbreakRiskPct >= 50 ? 'risk-high' : forecast.outbreakRiskPct >= 22 ? 'risk-med' : 'risk-low'
    }`;

    const tradeTier =
      forecast.tradeDisruptionPct >= 40 ? 'Heavy' : forecast.tradeDisruptionPct >= 18 ? 'Moderate' : 'Minimal';
    this.elFcTrade.textContent = `${tradeTier} (-${forecast.tradeDisruptionPct}%)`;
    this.elFcTrade.className = `fc-val ${
      forecast.tradeDisruptionPct >= 40 ? 'trade-high' : forecast.tradeDisruptionPct >= 18 ? 'trade-med' : 'trade-low'
    }`;
    this.elFcSummary.textContent = forecast.summary;

    // 3. Workflow Badges on Map
    if (st.unlockedWorkflows.length === 0) {
      this.elWfBadges.innerHTML = `<span class="wf-pill">Bill of Health</span>`;
    } else {
      this.elWfBadges.innerHTML =
        `<span class="wf-pill">Bill of Health</span>` +
        st.unlockedWorkflows.map((w) => `<span class="wf-pill">${WORKFLOW_LABELS[w]}</span>`).join('');
    }

    // 4. Port Arrival & Quarantine Queue
    const activeShips = st.ships.filter((s) => s.status === 'arrived' || s.status === 'quarantine' || s.status === 'sailing');
    const portShips = st.ships.filter((s) => s.status === 'arrived' || s.status === 'quarantine');
    this.elQueueBadge.textContent = String(portShips.length);
    this.elQueueCountText.textContent = `${portShips.length} in harbor • ${activeShips.length - portShips.length} at sea`;

    const sig = activeShips
      .map((s) => `${s.id}:${s.status}:${s.daysHeld}:${s.symptomsDetected}:${s.id === st.selectedShipId}`)
      .join('|');
    if (sig !== this.lastQueueSignature) {
      this.lastQueueSignature = sig;
      this.renderQueue(activeShips);
    }

    // 5. Ship Inspector Card
    const selected = st.selectedShipId !== null ? st.ships.find((s) => s.id === st.selectedShipId) ?? null : null;
    if (selected && selected.status !== 'cleared' && selected.status !== 'turned_away') {
      this.renderInspector(selected);
    } else {
      this.elInspector.classList.add('hidden');
    }

    // 6. Concept Auto-Popup Modal
    if (st.activeConcept && st.activeConcept !== this.lastConceptShown) {
      this.lastConceptShown = st.activeConcept;
      const entry = GLOSSARY[st.activeConcept];
      this.elConceptKicker.textContent = entry.kicker;
      this.elConceptTitle.textContent = entry.title;
      this.elConceptPlain.textContent = entry.plain;
      this.elConceptHistory.textContent = entry.history;
      this.elConceptModern.textContent = entry.modern;
      this.elConceptModal.classList.remove('hidden');
    }

    // 7. End-of-Campaign / Game Over Report
    if ((st.screen === 'victory' || st.screen === 'gameover') && !this.lastEndScreenShown) {
      this.lastEndScreenShown = true;
      this.renderEndReport();
    }
  }

  private renderQueue(ships: Ship[]): void {
    if (ships.length === 0) {
      this.elQueueList.innerHTML = `<div class="empty-queue">Watch the Adriatic lanes — merchant cogs are approaching Ragusa.</div>`;
      return;
    }

    // Sort: infected first, then arrived, then quarantine, then sailing
    const order: Record<string, number> = { arrived: 1, quarantine: 2, sailing: 3 };
    const sorted = [...ships].sort((a, b) => {
      if (a.symptomsDetected !== b.symptomsDetected) return a.symptomsDetected ? -1 : 1;
      return (order[a.status] ?? 9) - (order[b.status] ?? 9);
    });

    this.elQueueList.innerHTML = '';
    for (const ship of sorted) {
      const port = PORTS[ship.origin];
      const item = document.createElement('div');
      const isSelected = ship.id === this.sim.state.selectedShipId;
      item.className = `queue-item${isSelected ? ' selected' : ''}${ship.symptomsDetected ? ' infected-alert' : ''}`;

      let statusText = 'Sailing';
      let statusCls = 'st-arrived';
      if (ship.symptomsDetected) {
        statusText = 'PLAGUE SPOTTED';
        statusCls = 'st-infected';
      } else if (ship.status === 'quarantine') {
        statusText = `Held ${ship.daysHeld}/${ship.targetHoldDays}d`;
        statusCls = ship.daysHeld >= ship.targetHoldDays ? 'st-ready' : 'st-quarantine';
      } else if (ship.status === 'arrived') {
        statusText = 'At Anchorage';
        statusCls = 'st-arrived';
      } else {
        const eta = Math.max(1, Math.ceil((1 - ship.voyageProgress) * ship.voyageDurationDays));
        statusText = `ETA ${eta}d`;
      }

      item.innerHTML = `
        <div class="qi-main">
          <span class="qi-name">${ship.name}</span>
          <span class="qi-sub">${port.name} • ${ship.cargo} • ${ship.billOfHealth}</span>
        </div>
        <div class="qi-right">
          <span class="qi-status ${statusCls}">${statusText}</span>
        </div>
      `;

      item.addEventListener('click', () => {
        this.sim.state.selectedShipId = ship.id;
        this.audio.playSfx('parchment', 0.4);
        this.syncUI(computeForecast(this.sim.state, this.sim.state.policyDays));
      });
      this.elQueueList.appendChild(item);
    }
  }

  private renderInspector(ship: Ship): void {
    const st = this.sim.state;
    const port = PORTS[ship.origin];
    this.elInspector.classList.remove('hidden');
    this.elInspName.textContent = ship.name;
    this.elInspMeta.textContent = `From ${port.name} • ${ship.cargo} (+${ship.cargoValue}d) • ${ship.crewCount} Crew`;

    this.elInspBill.textContent = ship.billOfHealth;
    this.elInspBill.className = `pill-tag ${
      ship.billOfHealth === 'Clean'
        ? 'pill-clean'
        : ship.billOfHealth === 'Unverified'
        ? 'pill-unverified'
        : 'pill-suspect'
    }`;

    const statusLabels: Record<Ship['status'], string> = {
      sailing: 'Sailing toward Ragusa',
      arrived: 'Anchored — Awaiting Orders',
      quarantine: 'Held at Lazaretto Island',
      cleared: 'Cleared to Dock',
      turned_away: 'Turned Away',
    };
    this.elInspStatus.textContent = ship.symptomsDetected ? 'ACTIVE PLAGUE ONBOARD!' : statusLabels[ship.status];

    if (ship.status === 'quarantine') {
      this.elInspHoldRow.classList.remove('hidden');
      this.elInspHold.textContent = `${ship.daysHeld} / ${ship.targetHoldDays} days`;
    } else {
      this.elInspHoldRow.classList.add('hidden');
    }

    if (ship.symptomsDetected) {
      this.elInspScreen.textContent = 'Fever & Buboes Confirmed!';
      this.elInspScreen.style.color = '#9e2a2b';
    } else if (ship.inspected) {
      this.elInspScreen.textContent = st.unlockedWorkflows.includes('symptom_screening')
        ? 'No visible symptoms today'
        : 'Manifest verified (hidden cases possible)';
      this.elInspScreen.style.color = '#2a6847';
    } else {
      this.elInspScreen.textContent = 'Not yet inspected';
      this.elInspScreen.style.color = '#5c4631';
    }

    const risk = getPortCurrentRisk(ship.origin, st.day);
    if (ship.symptomsDetected) {
      this.elInspNote.textContent =
        'Plague has surfaced onboard! Turn this vessel away or keep it isolated so infection does not enter Ragusa.';
    } else if (st.unlockedWorkflows.includes('origin_alerts') && risk >= 0.52) {
      this.elInspNote.textContent = `Consulate Alert: ${port.name} is currently experiencing a severe plague wave. Quarantine hold strongly advised.`;
    } else if (ship.status === 'sailing') {
      this.elInspNote.textContent = 'Vessel is still at sea. Actions unlock once it reaches Ragusa’s outer anchorage.';
    } else {
      this.elInspNote.textContent =
        'Even crews with a Clean Bill of Health may carry hidden incubating plague. Holding them reveals illness safely offshore.';
    }

    const canAct = ship.status === 'arrived' || ship.status === 'quarantine';
    this.elBtnInspect.disabled = !canAct || ship.inspected;
    this.elBtnHold.disabled = !canAct || ship.status === 'quarantine';
    this.elBtnClear.disabled = !canAct;
    this.elBtnTurn.disabled = !canAct;

    const holdDays = Math.max(10, st.policyDays);
    this.elActHoldDays.textContent = String(holdDays);

    const canSeparateCargo =
      canAct &&
      st.unlockedWorkflows.includes('cargo_separation') &&
      !ship.cargoUnloaded &&
      ship.status === 'quarantine';
    this.elBtnCargo.classList.toggle('hidden', !canSeparateCargo);
  }

  private renderEndReport(): void {
    const st = this.sim.state;
    const avgPolicy = Math.round(st.policyHistorySum / Math.max(1, st.policyHistoryCount));
    const survivedPct = Math.max(0, Math.round(((st.cityPopulation - st.cityDeaths) / st.cityPopulation) * 100));

    this.elEndKicker.textContent =
      st.screen === 'victory' ? `Day ${st.day} • Campaign Complete` : `Day ${st.day} • Port Crisis`;
    this.elEndTitle.textContent =
      st.screen === 'victory' ? 'Ragusa Endures the Plague Wave!' : 'The Harbor Has Fallen';
    this.elEndSummary.textContent = st.endReason;

    this.elEndStatsGrid.innerHTML = `
      <div class="end-stat"><span>Population Protected</span><strong>${survivedPct}%</strong></div>
      <div class="end-stat"><span>Average Hold Policy</span><strong>${avgPolicy} Days</strong></div>
      <div class="end-stat"><span>Outbreaks Caught Offshore</span><strong>${st.outbreaksCaughtInHold}</strong></div>
      <div class="end-stat"><span>Final Supplies / Ducats</span><strong>${Math.round(st.foodSupply)}% / ${Math.round(st.treasury)}</strong></div>
    `;

    let historicalCompare = '';
    if (avgPolicy < 18) {
      historicalCompare =
        '<strong>Historical Comparison:</strong> Your short hold kept trade brisk, similar to cities that stayed open in 1347—leaving little time for hidden incubation chains to surface.';
    } else if (avgPolicy <= 34) {
      historicalCompare =
        '<strong>Historical Comparison:</strong> Your strategy closely matched <strong>Dubrovnik’s 1377 Trentino (30 days)</strong>—catching most outbreaks while preserving Adriatic commerce!';
    } else {
      historicalCompare =
        '<strong>Historical Comparison:</strong> Your strict hold echoed <strong>Venice’s 40-day Quarantine</strong>—maximizing containment while requiring careful supply management.';
    }
    this.elEndComparison.innerHTML = historicalCompare;
    this.elBtnEndless.classList.toggle('hidden', st.screen !== 'victory');
    this.elEndModal.classList.remove('hidden');
  }
}
