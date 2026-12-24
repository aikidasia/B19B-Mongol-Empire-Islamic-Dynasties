import { ARMOR_SPECS, CONCEPTS, PACE_SPECS, SCENARIO_PRESETS, TUTORIAL_STEPS } from './eduContent';
import { LabAudio } from './audio';
import { TerrainPhysicsSim } from './physics';
import { ArmorClass, ConceptId, MarchPace, SimTelemetry, TrialRecord } from './types';

export interface UICallbacks {
  onStartLab: () => void;
  onRunToggle: () => void;
  onReset: () => void;
  onRestToggle: () => void;
  onConfigChange: () => void;
  onModalStateChange: (activeModal: string | null) => void;
}

export class LabUI {
  private sim: TerrainPhysicsSim;
  private audio: LabAudio;
  private cb: UICallbacks;

  public activeModal: string | null = 'title';
  public tutorialStep = -1;
  public trials: TrialRecord[] = [];
  private conceptQueue: ConceptId[] = [];
  private wasRunningBeforeModal = false;

  // Cached DOM references
  private titleOverlay = document.getElementById('title-overlay')!;
  private hudTop = document.getElementById('hud-top')!;
  private hudGauges = document.getElementById('hud-gauges')!;
  private labControls = document.getElementById('lab-controls')!;
  private drawerToggle = document.getElementById('btn-drawer-toggle')!;

  private tutorialModal = document.getElementById('tutorial-modal')!;
  private conceptModal = document.getElementById('concept-modal')!;
  private summaryModal = document.getElementById('summary-modal')!;
  private glossaryModal = document.getElementById('glossary-modal')!;

  private btnRun = document.getElementById('btn-run') as HTMLButtonElement;
  private btnRest = document.getElementById('btn-rest') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private muteIcon = document.getElementById('mute-icon')!;

  private sliderRain = document.getElementById('slider-rain') as HTMLInputElement;
  private chkRainCycle = document.getElementById('chk-rain-cycle') as HTMLInputElement;
  private sliderCorridor = document.getElementById('slider-corridor') as HTMLInputElement;

  private lblArmorMass = document.getElementById('lbl-armor-mass')!;
  private lblRain = document.getElementById('lbl-rain')!;
  private lblCorridor = document.getElementById('lbl-corridor')!;
  private lblTrialCount = document.getElementById('lbl-trial-count')!;
  private trialLog = document.getElementById('trial-log')!;

  // Telemetry outputs
  private valTime = document.getElementById('val-time')!;
  private valDrag = document.getElementById('val-drag')!;
  private valMoisture = document.getElementById('val-moisture')!;
  private valFatigue = document.getElementById('val-fatigue')!;
  private barFatigue = document.getElementById('bar-fatigue')!;
  private valCorridor = document.getElementById('val-corridor')!;

  private valRainGauge = document.getElementById('val-rain-gauge')!;
  private fillRainGauge = document.getElementById('fill-rain-gauge')!;
  private valRainState = document.getElementById('val-rain-state')!;
  private valViscGauge = document.getElementById('val-visc-gauge')!;
  private fillViscGauge = document.getElementById('fill-visc-gauge')!;
  private valSoilState = document.getElementById('val-soil-state')!;
  private valProgress = document.getElementById('val-progress')!;
  private fillProgress = document.getElementById('fill-progress')!;
  private valSpeed = document.getElementById('val-speed')!;

  constructor(sim: TerrainPhysicsSim, audio: LabAudio, cb: UICallbacks) {
    this.sim = sim;
    this.audio = audio;
    this.cb = cb;
    this.bindEvents();
    this.populateGlossary();
    this.syncControlsFromConfig();
    this.updateMuteButton();
  }

  private bindEvents(): void {
    // Title CTA
    document.getElementById('btn-start-lab')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.enterLab(true);
      this.cb.onStartLab();
    });

    // Transport buttons
    this.btnRun.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.closeDrawer();
      this.cb.onRunToggle();
    });

    this.btnRest.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playRestCue();
      this.cb.onRestToggle();
    });

    document.getElementById('btn-reset')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.cb.onReset();
    });

    // Mobile drawer toggle
    this.drawerToggle.addEventListener('click', () => {
      this.audio.playClick();
      this.labControls.classList.toggle('drawer-open');
    });
    document.getElementById('btn-drawer-close')!.addEventListener('click', () => {
      this.audio.playClick();
      this.closeDrawer();
    });

    // Mute
    this.btnMute.addEventListener('click', () => {
      this.audio.toggleMute();
      this.updateMuteButton();
    });

    // Glossary & Tutorial Replay
    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      this.audio.playClick();
      this.openGlossary();
    });
    document.getElementById('btn-glossary-close')!.addEventListener('click', () => {
      this.audio.playClick();
      this.closeOverlayModal('glossary');
    });
    document.getElementById('btn-tutorial-replay')!.addEventListener('click', () => {
      this.audio.playClick();
      this.startTutorial();
    });

    // Presets
    document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.preset as 'dry' | 'agincourt' | 'storm';
        this.audio.playClick();
        this.sim.updateConfig(SCENARIO_PRESETS[key]);
        this.sim.reset(true);
        document.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.syncControlsFromConfig();
        this.cb.onReset();
      });
    });

    // Armor selector
    document.querySelectorAll<HTMLButtonElement>('[data-armor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const armorClass = btn.dataset.armor as ArmorClass;
        this.audio.playClick();
        this.sim.updateConfig({
          armorClass,
          armorWeightKg: ARMOR_SPECS[armorClass].weightKg,
        });
        this.syncControlsFromConfig();
        this.cb.onConfigChange();
      });
    });

    // Pace selector
    document.querySelectorAll<HTMLButtonElement>('[data-pace]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const marchPace = btn.dataset.pace as MarchPace;
        this.audio.playClick();
        this.sim.updateConfig({ marchPace });
        this.syncControlsFromConfig();
        this.cb.onConfigChange();
      });
    });

    // Sliders
    this.sliderRain.addEventListener('input', () => {
      const val = Number(this.sliderRain.value);
      this.sim.updateConfig({ rainfallMmHr: val });
      this.lblRain.textContent = `${val} mm/h`;
      this.cb.onConfigChange();
    });

    this.chkRainCycle.addEventListener('change', () => {
      this.audio.playClick();
      this.sim.updateConfig({ dynamicRainCycle: this.chkRainCycle.checked });
      this.cb.onConfigChange();
    });

    this.sliderCorridor.addEventListener('input', () => {
      const val = Number(this.sliderCorridor.value);
      this.sim.updateConfig({ corridorWidthM: val });
      this.lblCorridor.textContent = `${val} m`;
      this.cb.onConfigChange();
    });

    // Tutorial Wizard buttons
    document.getElementById('btn-tut-skip')!.addEventListener('click', () => {
      this.audio.playClick();
      this.finishTutorial();
    });
    document.getElementById('btn-tut-prev')!.addEventListener('click', () => {
      this.audio.playClick();
      if (this.tutorialStep > 0) {
        this.tutorialStep--;
        this.renderTutorialStep();
      }
    });
    document.getElementById('btn-tut-next')!.addEventListener('click', () => {
      this.audio.playClick();
      if (this.tutorialStep < TUTORIAL_STEPS.length - 1) {
        this.tutorialStep++;
        this.renderTutorialStep();
      } else {
        this.finishTutorial();
      }
    });

    // Concept Pop-up buttons
    const dismissConcept = () => {
      this.audio.playClick();
      this.closeOverlayModal('concept');
    };
    document.getElementById('btn-concept-ok')!.addEventListener('click', dismissConcept);
    document.getElementById('btn-concept-close-x')!.addEventListener('click', dismissConcept);

    // Trial Summary Modal buttons
    document.getElementById('btn-summary-close-x')!.addEventListener('click', () => {
      this.audio.playClick();
      this.closeOverlayModal('summary');
    });
    document.getElementById('btn-summary-again')!.addEventListener('click', () => {
      this.audio.playClick();
      this.closeOverlayModal('summary');
      this.labControls.classList.add('drawer-open');
    });
    document.getElementById('btn-summary-rerun')!.addEventListener('click', () => {
      this.audio.playClick();
      this.closeOverlayModal('summary');
      this.cb.onReset();
      this.cb.onRunToggle();
    });
  }

  public enterLab(showTutorial: boolean): void {
    this.titleOverlay.classList.add('hidden');
    this.hudTop.classList.remove('hidden');
    this.hudGauges.classList.remove('hidden');
    this.labControls.classList.remove('hidden');
    this.drawerToggle.classList.remove('hidden');
    this.activeModal = null;
    this.cb.onModalStateChange(null);

    if (showTutorial) {
      this.startTutorial();
    }
  }

  public startTutorial(): void {
    this.tutorialStep = 0;
    this.tutorialModal.classList.remove('hidden');
    document.getElementById('ui-root')?.classList.add('wizard-active');
    this.renderTutorialStep();
  }

  private renderTutorialStep(): void {
    const step = TUTORIAL_STEPS[this.tutorialStep];
    document.getElementById('tut-step-badge')!.textContent = `STEP ${this.tutorialStep + 1} OF ${TUTORIAL_STEPS.length}`;
    document.getElementById('tut-title')!.textContent = step.title;
    document.getElementById('tut-body')!.textContent = step.body;
    document.getElementById('tut-callout')!.textContent = step.callout;

    const prevBtn = document.getElementById('btn-tut-prev') as HTMLButtonElement;
    const nextBtn = document.getElementById('btn-tut-next') as HTMLButtonElement;
    prevBtn.style.visibility = this.tutorialStep === 0 ? 'hidden' : 'visible';
    nextBtn.textContent = this.tutorialStep === TUTORIAL_STEPS.length - 1 ? 'Start Testing' : 'Next';
  }

  public finishTutorial(): void {
    this.tutorialStep = -1;
    this.tutorialModal.classList.add('hidden');
    document.getElementById('ui-root')?.classList.remove('wizard-active');
  }

  public queueConcepts(ids: ConceptId[]): void {
    for (const id of ids) {
      if (!this.conceptQueue.includes(id)) {
        this.conceptQueue.push(id);
      }
    }
    this.flushConceptQueue();
  }

  private flushConceptQueue(): void {
    if (this.activeModal !== null || this.conceptQueue.length === 0) return;
    const nextId = this.conceptQueue.shift()!;
    const entry = CONCEPTS[nextId];
    if (!entry) return;

    this.wasRunningBeforeModal = this.sim.running;
    this.sim.running = false;
    this.activeModal = 'concept';
    this.cb.onModalStateChange('concept');
    this.audio.playConceptChime();

    document.getElementById('concept-tag')!.textContent = entry.tag;
    document.getElementById('concept-title')!.textContent = entry.title;
    document.getElementById('concept-plain')!.textContent = entry.plain;
    document.getElementById('concept-history')!.textContent = entry.history;
    document.getElementById('concept-modern')!.textContent = entry.modern;
    this.conceptModal.classList.remove('hidden');
  }

  public openGlossary(): void {
    this.wasRunningBeforeModal = this.sim.running;
    this.sim.running = false;
    this.activeModal = 'glossary';
    this.cb.onModalStateChange('glossary');
    this.glossaryModal.classList.remove('hidden');
  }

  public showTrialSummary(tel: SimTelemetry): void {
    const armor = ARMOR_SPECS[this.sim.config.armorClass];
    const pace = PACE_SPECS[this.sim.config.marchPace];
    const avgMoisture = Math.round(this.sim.getAverageMoisturePct());

    const rec: TrialRecord = {
      id: this.trials.length + 1,
      armorLabel: armor.label,
      armorWeightKg: armor.weightKg,
      avgMoisturePct: avgMoisture,
      corridorWidthM: Math.round(this.sim.config.corridorWidthM),
      paceLabel: pace.label,
      transitTimeSec: tel.elapsedSec,
      peakFatiguePct: Math.round(tel.peakFatiguePct),
      restStops: tel.totalRestStops,
    };
    this.trials.unshift(rec);
    this.renderTrialLog();

    this.activeModal = 'summary';
    this.cb.onModalStateChange('summary');
    this.audio.playTrialComplete();

    const statsEl = document.getElementById('summary-stats')!;
    statsEl.innerHTML = `
      <div class="summary-stat"><span>Transit Time (300 m)</span><strong>${this.formatTime(rec.transitTimeSec)}</strong></div>
      <div class="summary-stat"><span>Avg Soil Moisture</span><strong>${rec.avgMoisturePct}%</strong></div>
      <div class="summary-stat"><span>Peak Fatigue</span><strong>${rec.peakFatiguePct}%</strong></div>
      <div class="summary-stat"><span>Rest Stops Needed</span><strong>${rec.restStops}</strong></div>
    `;

    let takeaway =
      'Great survey! Compare this trial against a lighter armor load or drier clay to see how mud viscosity changes transit time.';
    if (rec.armorWeightKg >= 30 && rec.avgMoisturePct >= 55) {
      takeaway =
        'Just like in October 1415, heavy plate armor in saturated clay multiplied boot drag and fatigue—forcing rest stops and slowing the march dramatically.';
    } else if (rec.corridorWidthM <= 55) {
      takeaway =
        'Notice how the tight forest bottleneck squeezed the squad together, reducing average speed even between plowing furrows.';
    } else if (rec.avgMoisturePct <= 30) {
      takeaway =
        'On firm, dry ochre soil, ground resistance stays low and units cross the 300-meter corridor quickly with minimal exhaustion.';
    }
    document.getElementById('summary-takeaway')!.textContent = takeaway;
    this.summaryModal.classList.remove('hidden');
  }

  public closeOverlayModal(kind: 'concept' | 'summary' | 'glossary'): void {
    if (kind === 'concept') this.conceptModal.classList.add('hidden');
    if (kind === 'summary') this.summaryModal.classList.add('hidden');
    if (kind === 'glossary') this.glossaryModal.classList.add('hidden');

    this.activeModal = null;
    this.cb.onModalStateChange(null);

    if (kind === 'concept' || kind === 'glossary') {
      if (this.wasRunningBeforeModal && !this.sim.completed) {
        this.sim.running = true;
      }
      this.wasRunningBeforeModal = false;
    }

    if (kind === 'concept' && this.conceptQueue.length > 0) {
      this.flushConceptQueue();
    }
  }

  public dismissAllModals(): void {
    this.finishTutorial();
    this.conceptQueue = [];
    this.conceptModal.classList.add('hidden');
    this.summaryModal.classList.add('hidden');
    this.glossaryModal.classList.add('hidden');
    this.activeModal = null;
    this.cb.onModalStateChange(null);
  }

  private closeDrawer(): void {
    this.labControls.classList.remove('drawer-open');
  }

  private populateGlossary(): void {
    const list = document.getElementById('glossary-list')!;
    list.innerHTML = Object.values(CONCEPTS)
      .map(
        (c) => `
        <div class="glossary-item">
          <h4>${c.title} <small style="opacity:0.7">(${c.tag})</small></h4>
          <p>${c.plain}</p>
        </div>
      `
      )
      .join('');
  }

  private renderTrialLog(): void {
    this.lblTrialCount.textContent = `${this.trials.length} saved`;
    if (this.trials.length === 0) {
      this.trialLog.innerHTML =
        '<div class="trial-empty">Run a test to log transit time &amp; fatigue for comparison.</div>';
      return;
    }
    this.trialLog.innerHTML = this.trials
      .slice(0, 6)
      .map(
        (t) => `
        <div class="trial-row">
          <span>#${t.id} ${t.armorLabel} · ${t.avgMoisturePct}% mud · ${t.corridorWidthM}m</span>
          <strong>${this.formatTime(t.transitTimeSec)}</strong>
        </div>
      `
      )
      .join('');
  }

  public syncControlsFromConfig(): void {
    const cfg = this.sim.config;
    this.lblArmorMass.textContent = `${cfg.armorWeightKg} kg`;
    this.sliderRain.value = String(Math.round(cfg.rainfallMmHr));
    this.lblRain.textContent = `${Math.round(cfg.rainfallMmHr)} mm/h`;
    this.chkRainCycle.checked = cfg.dynamicRainCycle;
    this.sliderCorridor.value = String(Math.round(cfg.corridorWidthM));
    this.lblCorridor.textContent = `${Math.round(cfg.corridorWidthM)} m`;

    document.querySelectorAll<HTMLButtonElement>('[data-armor]').forEach((b) => {
      b.classList.toggle('active', b.dataset.armor === cfg.armorClass);
    });
    document.querySelectorAll<HTMLButtonElement>('[data-pace]').forEach((b) => {
      b.classList.toggle('active', b.dataset.pace === cfg.marchPace);
    });
  }

  public updateTelemetry(tel: SimTelemetry): void {
    this.valTime.textContent = this.formatTime(tel.elapsedSec);
    this.valDrag.textContent = `${tel.mudDragCoeff.toFixed(2)}x`;
    this.valMoisture.textContent = `${Math.round(tel.soilMoisturePct)}%`;
    this.valFatigue.textContent = `${Math.round(tel.avgFatiguePct)}%`;
    this.valCorridor.textContent = `${Math.round(tel.corridorWidthAtFrontM)} m`;

    this.barFatigue.style.width = `${Math.min(100, Math.round(tel.avgFatiguePct))}%`;
    this.barFatigue.style.backgroundColor =
      tel.avgFatiguePct >= 75 ? '#f56565' : tel.avgFatiguePct >= 45 ? '#ed8936' : '#68d391';

    // Gauges
    this.valRainGauge.textContent = `${Math.round(tel.rainfallMmHr)} mm/h`;
    this.fillRainGauge.style.width = `${Math.min(100, Math.round((tel.rainfallMmHr / 30) * 100))}%`;
    this.valRainState.textContent = tel.rainPhaseLabel;

    this.valViscGauge.textContent = `${tel.soilViscosityPaS.toFixed(1)} Pa·s`;
    this.fillViscGauge.style.width = `${Math.min(100, Math.round((tel.soilViscosityPaS / 15) * 100))}%`;
    this.valSoilState.textContent = tel.soilStateLabel;

    this.valProgress.textContent = `${Math.round(tel.progressPct)}%`;
    this.fillProgress.style.width = `${Math.min(100, Math.round(tel.progressPct))}%`;
    this.valSpeed.textContent =
      tel.restingCount > 0 && tel.running
        ? `Resting (${tel.restingCount}/8)`
        : `${tel.avgSpeedMs.toFixed(2)} m/s avg`;

    // Transport button states
    this.btnRun.textContent = tel.completed
      ? '↺ Run Again'
      : tel.running
        ? '⏸ Pause'
        : tel.elapsedSec > 0
          ? '▶ Resume'
          : '▶ Run Test';
    this.btnRest.classList.toggle('active-rest', tel.forcedRestActive);
    this.btnRest.textContent = tel.forcedRestActive ? '▶ March' : '⏸ Rest';
  }

  private updateMuteButton(): void {
    const muted = this.audio.isMuted();
    this.muteIcon.innerHTML = muted
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    this.btnMute.setAttribute('aria-pressed', String(muted));
  }

  private formatTime(sec: number): string {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
}
