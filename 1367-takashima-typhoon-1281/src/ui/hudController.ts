import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { CONCEPTS, TUTORIAL_STEPS } from '../data/concepts';
import { SoundManager } from '../audio/soundManager';
import { FleetSimulation } from '../simulation/fleetSim';
import { ConceptId, SavedRecord, ShipOrder, SimSnapshot } from '../types';

const RECORD_KEY = 'takashima_1281_record';
const DEFAULT_RECORD: SavedRecord = {
  bestSurvivalPct: 0,
  bestAccuracy: 0,
  bestScore: 0,
  runsCompleted: 0
};

export class HudController {
  private sim: FleetSimulation;
  private sound: SoundManager;
  private record: SavedRecord = { ...DEFAULT_RECORD };
  private alertTimer: number | null = null;
  private pausedBeforeGlossary = false;

  // DOM refs
  private titleOverlay = document.getElementById('title-overlay')!;
  private titleBestRecord = document.getElementById('title-best-record')!;
  private uiRoot = document.getElementById('ui-root')!;
  private hudPhaseLabel = document.getElementById('hud-phase-label')!;
  private hudPhaseName = document.getElementById('hud-phase-name')!;
  private hudPhaseBar = document.getElementById('hud-phase-bar')!;
  private hudPressure = document.getElementById('hud-pressure')!;
  private hudSurvival = document.getElementById('hud-survival')!;
  private hudAccuracy = document.getElementById('hud-accuracy')!;
  private alertBanner = document.getElementById('alert-banner')!;

  private btnSpeedPause = document.getElementById('btn-speed-pause') as HTMLButtonElement;
  private btnSpeed1x = document.getElementById('btn-speed-1x') as HTMLButtonElement;
  private btnSpeed2x = document.getElementById('btn-speed-2x') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private shipName = document.getElementById('ship-name')!;
  private shipTypeTag = document.getElementById('ship-type-tag')!;
  private shipDraftDepth = document.getElementById('ship-draft-depth')!;
  private shipStability = document.getElementById('ship-stability')!;
  private shipOrderReadout = document.getElementById('ship-order-readout')!;

  private scopeSelected = document.getElementById('scope-selected') as HTMLButtonElement;
  private scopeClass = document.getElementById('scope-class') as HTMLButtonElement;
  private scopeAll = document.getElementById('scope-all') as HTMLButtonElement;

  private orderShelter = document.getElementById('order-shelter') as HTMLButtonElement;
  private orderAnchor = document.getElementById('order-anchor') as HTMLButtonElement;
  private orderChannel = document.getElementById('order-channel') as HTMLButtonElement;

  private btnCalibrateBaro = document.getElementById('btn-calibrate-baro') as HTMLButtonElement;
  private btnToggleCurrents = document.getElementById('btn-toggle-currents') as HTMLButtonElement;
  private btnAlignCompass = document.getElementById('btn-align-compass') as HTMLButtonElement;

  private tutorialBox = document.getElementById('tutorial-box')!;
  private tutStepBadge = document.getElementById('tut-step-badge')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutBody = document.getElementById('tut-body')!;
  private tutHint = document.getElementById('tut-hint')!;
  private btnTutNext = document.getElementById('btn-tut-next') as HTMLButtonElement;

  private conceptModal = document.getElementById('concept-modal')!;
  private conceptEyebrow = document.getElementById('concept-eyebrow')!;
  private conceptTitle = document.getElementById('concept-title')!;
  private conceptBody = document.getElementById('concept-body')!;
  private conceptTip = document.getElementById('concept-tip')!;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryList = document.getElementById('glossary-list')!;

  private debriefModal = document.getElementById('debrief-modal')!;
  private debriefRank = document.getElementById('debrief-rank')!;
  private debriefTitle = document.getElementById('debrief-title')!;
  private debriefSurvival = document.getElementById('debrief-survival')!;
  private debriefAccuracy = document.getElementById('debrief-accuracy')!;
  private debriefRiver = document.getElementById('debrief-river')!;
  private debriefSeagoing = document.getElementById('debrief-seagoing')!;
  private debriefSummary = document.getElementById('debrief-summary')!;
  private debriefLesson = document.getElementById('debrief-lesson')!;
  private debriefStatsDetail = document.getElementById('debrief-stats-detail')!;

  constructor(sim: FleetSimulation, sound: SoundManager) {
    this.sim = sim;
    this.sound = sound;
    this.populateGlossary();
    this.bindEvents();
    this.loadSavedRecord();
    this.render(this.sim.getSnapshot());
  }

  private async loadSavedRecord(): Promise<void> {
    try {
      const saved = await loadState<SavedRecord>(RECORD_KEY, DEFAULT_RECORD);
      if (saved && typeof saved === 'object') {
        this.record = {
          bestSurvivalPct: Number.isFinite(saved.bestSurvivalPct) ? saved.bestSurvivalPct : 0,
          bestAccuracy: Number.isFinite(saved.bestAccuracy) ? saved.bestAccuracy : 0,
          bestScore: Number.isFinite(saved.bestScore) ? saved.bestScore : 0,
          runsCompleted: Number.isFinite(saved.runsCompleted) ? saved.runsCompleted : 0
        };
        if (this.record.runsCompleted > 0) {
          this.titleBestRecord.textContent = `Best Record: ${this.record.bestSurvivalPct}% Survival • ${this.record.bestAccuracy}% Forecast Accuracy`;
          this.titleBestRecord.classList.remove('hidden');
        }
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private populateGlossary(): void {
    const entries = Object.values(CONCEPTS);
    this.glossaryList.innerHTML = entries
      .map(
        (c) => `
        <div class="glossary-item">
          <h4>${c.title}</h4>
          <p>${c.body}</p>
        </div>`
      )
      .join('');
  }

  private bindEvents(): void {
    document.getElementById('btn-start-game')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('ui_click');
      this.sim.startRun(false);
    });

    document.getElementById('btn-start-skip-tut')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('ui_click');
      this.sim.startRun(true);
    });

    this.btnSpeedPause.addEventListener('click', () => this.sim.setSpeed(0));
    this.btnSpeed1x.addEventListener('click', () => this.sim.setSpeed(1));
    this.btnSpeed2x.addEventListener('click', () => this.sim.setSpeed(2));

    this.btnMute.addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Sound';
      this.btnMute.classList.toggle('active', !muted);
    });

    document.getElementById('btn-glossary')?.addEventListener('click', () => {
      this.sound.playSfx('ui_click');
      this.pausedBeforeGlossary = this.sim.paused;
      this.sim.paused = true;
      this.glossaryModal.classList.remove('hidden');
    });

    document.getElementById('btn-glossary-close')?.addEventListener('click', () => {
      this.sound.playSfx('ui_click');
      this.glossaryModal.classList.add('hidden');
      if (!this.pausedBeforeGlossary && !this.sim.tutorialActive && !this.sim.activeConcept) {
        this.sim.paused = false;
      }
      this.render(this.sim.getSnapshot());
    });

    this.scopeSelected.addEventListener('click', () => this.sim.setOrderScope('selected'));
    this.scopeClass.addEventListener('click', () => this.sim.setOrderScope('class'));
    this.scopeAll.addEventListener('click', () => this.sim.setOrderScope('all'));

    this.orderShelter.addEventListener('click', () => this.sim.issueOrder('shelter'));
    this.orderAnchor.addEventListener('click', () => this.sim.issueOrder('anchor'));
    this.orderChannel.addEventListener('click', () => this.sim.issueOrder('channel'));

    this.btnCalibrateBaro.addEventListener('click', () => this.sim.calibrateBarometer());
    this.btnToggleCurrents.addEventListener('click', () => this.sim.toggleCurrentsOverlay());
    this.btnAlignCompass.addEventListener('click', () => this.sim.alignCompass());

    this.btnTutNext.addEventListener('click', () => this.sim.advanceTutorial());
    document.getElementById('btn-tut-skip')?.addEventListener('click', () => this.sim.skipTutorial());
    document.getElementById('btn-concept-close')?.addEventListener('click', () => this.sim.dismissConcept());

    document.getElementById('btn-restart-game')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('ui_click');
      this.debriefModal.classList.add('hidden');
      this.sim.startRun(true);
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (this.sim.activeConcept) {
          this.sim.dismissConcept();
        } else {
          this.sim.setSpeed(this.sim.paused ? this.sim.speedMultiplier : 0);
        }
      } else if (e.key === '1') {
        this.sim.issueOrder('shelter');
      } else if (e.key === '2') {
        this.sim.issueOrder('anchor');
      } else if (e.key === '3') {
        this.sim.issueOrder('channel');
      } else if (e.key.toLowerCase() === 'b') {
        this.sim.calibrateBarometer();
      } else if (e.key.toLowerCase() === 'c') {
        this.sim.alignCompass();
      } else if (e.key.toLowerCase() === 'o') {
        this.sim.toggleCurrentsOverlay();
      } else if (e.key.toLowerCase() === 'm') {
        const muted = this.sound.toggleMute();
        this.btnMute.textContent = muted ? 'Muted' : 'Sound';
      }
    });

    // Simulation event listeners
    this.sim.on('stateChanged', (snap) => this.render(snap));
    this.sim.on('sfx', (key) => this.sound.playSfx(key));
    this.sim.on('alert', (msg, sev) => this.showAlert(msg, sev));
    this.sim.on('conceptTriggered', (cid) => this.showConceptModal(cid));
    this.sim.on('gameOver', (snap) => this.showDebrief(snap));
  }

  private showAlert(message: string, severity: 'info' | 'warn' | 'danger'): void {
    this.alertBanner.textContent = message;
    this.alertBanner.classList.remove('hidden');
    if (severity === 'danger') {
      this.alertBanner.style.background = 'rgba(231, 111, 81, 0.94)';
    } else if (severity === 'warn') {
      this.alertBanner.style.background = 'rgba(214, 130, 56, 0.94)';
    } else {
      this.alertBanner.style.background = 'rgba(34, 87, 122, 0.94)';
    }
    if (this.alertTimer !== null) {
      window.clearTimeout(this.alertTimer);
    }
    this.alertTimer = window.setTimeout(() => {
      this.alertBanner.classList.add('hidden');
    }, 4200);
  }

  private showConceptModal(conceptId: ConceptId): void {
    const card = CONCEPTS[conceptId];
    if (!card) return;
    this.conceptEyebrow.textContent = card.eyebrow;
    this.conceptTitle.textContent = card.title;
    this.conceptBody.textContent = card.body;
    this.conceptTip.textContent = `Field Tip: ${card.tip}`;
    this.conceptModal.classList.remove('hidden');
  }

  private async showDebrief(snap: SimSnapshot): Promise<void> {
    this.debriefModal.classList.remove('hidden');
    this.debriefSurvival.textContent = `${snap.fleetSurvivalPct}%`;
    this.debriefAccuracy.textContent = `${snap.forecastAccuracy}%`;
    this.debriefRiver.textContent = `${snap.riverAfloat} / ${snap.riverTotal}`;
    this.debriefSeagoing.textContent = `${snap.seagoingAfloat} / ${snap.seagoingTotal}`;
    this.debriefStatsDetail.textContent = `Groundings: ${snap.shoalGroundings} • Capsizes: ${snap.capsizes}`;

    let rank = 'Apprentice Weather Observer';
    if (snap.fleetSurvivalPct >= 80 && snap.forecastAccuracy >= 85) {
      rank = 'Chief Historical Meteorologist';
    } else if (snap.fleetSurvivalPct >= 60) {
      rank = 'Takashima Harbor Navigator';
    }
    this.debriefRank.textContent = `Rank Earned: ${rank}`;
    this.debriefTitle.textContent =
      snap.fleetSurvivalPct >= 70 ? 'Fleet Weathered the 1281 Typhoon!' : '1281 Typhoon Debriefing';

    this.debriefSummary.textContent =
      `Out of 10 vessels anchored near Takashima Island, ${snap.shipsAfloat} survived the peak 944 hPa typhoon (${snap.riverAfloat}/${snap.riverTotal} flat-bottomed river craft and ${snap.seagoingAfloat}/${snap.seagoingTotal} deep-draft seagoing ships).`;

    this.debriefLesson.textContent =
      'Historical Takeaway (1281 Kyushu Typhoon): Flat-bottomed river barges built for calm rivers had shallow draft (1.8m) and high windage, so they drifted fast and capsized unless tucked inside Takashima\'s leeward shelter cove. Deep-draft seagoing vessels (5.2m) had heavy keels that resisted typhoon winds, but ran aground if pushed onto shallow coastal shoals.';

    // Persist lifetime record
    this.record = {
      bestSurvivalPct: Math.max(this.record.bestSurvivalPct, snap.fleetSurvivalPct),
      bestAccuracy: Math.max(this.record.bestAccuracy, snap.forecastAccuracy),
      bestScore: Math.max(this.record.bestScore, snap.score),
      runsCompleted: this.record.runsCompleted + 1
    };
    try {
      await saveState(RECORD_KEY, this.record);
    } catch {
      // ignore
    }
  }

  public render(snap: SimSnapshot): void {
    const isTitle = snap.screen === 'title';
    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.uiRoot.classList.toggle('hidden', isTitle || snap.tutorialActive);

    if (isTitle) {
      this.tutorialBox.classList.add('hidden');
      return;
    }

    // Top HUD
    this.hudPhaseLabel.textContent = `Phase ${snap.phaseIndex + 1} of 3 • ${snap.windKnots} kt`;
    this.hudPhaseName.textContent = snap.phaseName;
    this.hudPhaseBar.style.width = `${Math.round((snap.time / snap.duration) * 100)}%`;

    this.hudPressure.textContent = `${snap.displayedPressureHpa.toFixed(0)} hPa`;
    this.hudPressure.className = 'stat-value';
    if (snap.barometerNeedsCalibration) {
      this.hudPressure.classList.add('danger');
      this.hudPressure.textContent += ' (DRIFT!)';
    } else if (snap.centralPressureHpa < 970) {
      this.hudPressure.classList.add('warn');
    }

    this.hudSurvival.textContent = `${snap.fleetSurvivalPct}% (${snap.shipsAfloat}/${snap.shipsTotal})`;
    this.hudSurvival.className =
      snap.fleetSurvivalPct >= 70
        ? 'stat-value'
        : snap.fleetSurvivalPct >= 40
          ? 'stat-value warn'
          : 'stat-value danger';

    this.hudAccuracy.textContent = `${snap.forecastAccuracy}%`;

    // Speed buttons
    this.btnSpeedPause.classList.toggle('active', snap.paused);
    this.btnSpeed1x.classList.toggle('active', !snap.paused && snap.speedMultiplier === 1);
    this.btnSpeed2x.classList.toggle('active', !snap.paused && snap.speedMultiplier === 2);
    this.btnMute.textContent = this.sound.isMuted() ? 'Muted' : 'Sound';

    // Selected Ship Inspector
    const ship = this.sim.ships.find((s) => s.id === snap.selectedShipId) ?? this.sim.ships[0];
    if (ship) {
      this.shipName.textContent = ship.name + (ship.status !== 'afloat' ? ` (${ship.status.toUpperCase()})` : '');
      const isRiver = ship.hullType === 'river_craft';
      this.shipTypeTag.textContent = isRiver ? 'Flat-Bottom River Craft' : 'Deep-Draft Seagoing Ship';
      this.shipTypeTag.className = `ship-type-tag ${isRiver ? 'river' : 'seagoing'}`;

      this.shipDraftDepth.textContent = `${ship.draftMeters.toFixed(1)}m / ${ship.waterDepth.toFixed(1)}m`;
      this.shipDraftDepth.style.color =
        ship.waterDepth < ship.draftMeters + 1.6 ? '#e76f51' : '#6fffe9';

      const shelterPct = Math.round(ship.shelterFactor * 100);
      this.shipStability.textContent = `${Math.round(ship.stability)}% (Shlt ${shelterPct}%)`;
      this.shipStability.style.color = ship.stability < 45 ? '#e76f51' : '#ffffff';

      const orderText: Record<ShipOrder, string> = {
        shelter: 'Leeward Shelter',
        anchor: 'Heavy Anchor',
        channel: 'Deep Channel'
      };
      this.shipOrderReadout.textContent = orderText[ship.order];

      this.orderShelter.classList.toggle('active', ship.order === 'shelter');
      this.orderAnchor.classList.toggle('active', ship.order === 'anchor');
      this.orderChannel.classList.toggle('active', ship.order === 'channel');
    }

    // Scope buttons
    this.scopeSelected.classList.toggle('active', snap.orderScope === 'selected');
    this.scopeClass.classList.toggle('active', snap.orderScope === 'class');
    this.scopeAll.classList.toggle('active', snap.orderScope === 'all');

    // Instruments
    this.btnCalibrateBaro.textContent = snap.barometerNeedsCalibration
      ? 'Calibrate Barometer!'
      : 'Barometer: Synced';
    this.btnCalibrateBaro.classList.toggle('needs-action', snap.barometerNeedsCalibration);
    this.btnCalibrateBaro.classList.toggle('active', !snap.barometerNeedsCalibration);

    this.btnToggleCurrents.textContent = snap.currentsOverlayOn
      ? 'Currents: ON'
      : 'Currents: OFF';
    this.btnToggleCurrents.classList.toggle('active', snap.currentsOverlayOn);

    this.btnAlignCompass.textContent = snap.compassNeedsAlignment
      ? `Align Compass (${snap.compassErrorDeg > 0 ? '+' : ''}${snap.compassErrorDeg}°)`
      : 'Compass: True N';
    this.btnAlignCompass.classList.toggle('needs-action', snap.compassNeedsAlignment);
    this.btnAlignCompass.classList.toggle('active', !snap.compassNeedsAlignment);

    // Tutorial visibility
    if (snap.tutorialActive && snap.tutorialStep < TUTORIAL_STEPS.length) {
      const step = TUTORIAL_STEPS[snap.tutorialStep];
      this.tutStepBadge.textContent = `Step ${snap.tutorialStep + 1} of ${TUTORIAL_STEPS.length}`;
      this.tutTitle.textContent = step.title;
      this.tutBody.textContent = step.body;
      this.tutHint.textContent = step.hint;
      this.btnTutNext.textContent = step.actionLabel;
      this.tutorialBox.classList.remove('hidden');
    } else {
      this.tutorialBox.classList.add('hidden');
    }

    // Concept modal sync
    if (!snap.activeConcept) {
      this.conceptModal.classList.add('hidden');
    }
  }
}
