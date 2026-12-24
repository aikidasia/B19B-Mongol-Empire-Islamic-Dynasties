import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { EDUCATION_POPUPS, GLOSSARY_HTML, HONOR_MEDALS, TUTORIAL_STEPS } from './education';
import type { CrecyAudio } from './audio';
import type { CrecyScene } from './scenes/CrecyScene';
import type { GameStateSnapshot, MedalId, SavedProgress, SupplyRateMode } from './types';

const DEFAULT_SAVE: SavedProgress = {
  schemaVersion: 1,
  bestScore: 0,
  bestCadence: 0,
  medalsUnlocked: [],
  completedRuns: 0,
};

export class CrecyUI {
  private scene: CrecyScene;
  private audio: CrecyAudio;
  private saved: SavedProgress = structuredClone(DEFAULT_SAVE);
  private toastTimer: number | null = null;
  private isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  private glossaryOpen = false;

  // Cached DOM references
  private topHud = document.getElementById('top-hud')!;
  private bottomControls = document.getElementById('bottom-controls')!;
  private titleScreen = document.getElementById('title-screen')!;
  private titleRecord = document.getElementById('title-record')!;
  private toastBanner = document.getElementById('toast-banner')!;
  private tutorialDock = document.getElementById('tutorial-dock')!;
  private eduModal = document.getElementById('edu-modal')!;
  private endModal = document.getElementById('end-modal')!;

  private valWave = document.getElementById('val-wave')!;
  private valCadence = document.getElementById('val-cadence')!;
  private valQuiver = document.getElementById('val-quiver')!;
  private valWind = document.getElementById('val-wind')!;
  private valTension = document.getElementById('val-tension')!;
  private valMedals = document.getElementById('val-medals')!;
  private badgeSoggy = document.getElementById('badge-soggy')!;
  private hudQuiver = document.getElementById('hud-quiver')!;
  private hudTension = document.getElementById('hud-tension')!;

  private valAngle = document.getElementById('val-angle')!;
  private valDraw = document.getElementById('val-draw')!;
  private valWagon = document.getElementById('val-wagon')!;
  private sliderAngle = document.getElementById('slider-angle') as HTMLInputElement;
  private sliderDraw = document.getElementById('slider-draw') as HTMLInputElement;
  private btnTent = document.getElementById('btn-tent') as HTMLButtonElement;
  private tentLabel = document.getElementById('tent-label')!;
  private tentSub = document.getElementById('tent-sub')!;
  private btnFire = document.getElementById('btn-fire') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private rateButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.rate-btn'));

  constructor(scene: CrecyScene, audio: CrecyAudio) {
    this.scene = scene;
    this.audio = audio;
    this.bindEvents();
    this.hydrateSave();
  }

  private async hydrateSave(): Promise<void> {
    try {
      const raw = await loadState<Partial<SavedProgress>>('crecy_progress_v1', DEFAULT_SAVE);
      this.saved = {
        ...structuredClone(DEFAULT_SAVE),
        ...raw,
        bestScore: Number.isFinite(raw?.bestScore) ? Number(raw.bestScore) : 0,
        bestCadence: Number.isFinite(raw?.bestCadence) ? Number(raw.bestCadence) : 0,
        completedRuns: Number.isFinite(raw?.completedRuns) ? Number(raw.completedRuns) : 0,
        medalsUnlocked: Array.isArray(raw?.medalsUnlocked) ? raw.medalsUnlocked : [],
      };
      this.renderTitleRecord();
    } catch {
      // Ignore storage errors
    }
  }

  private renderTitleRecord(): void {
    if (this.saved.bestScore > 0 || this.saved.medalsUnlocked.length > 0) {
      this.titleRecord.textContent = `Best Score: ${this.saved.bestScore} • Peak Cadence: ${this.saved.bestCadence}/min • Medals: ${this.saved.medalsUnlocked.length}/4`;
    } else {
      this.titleRecord.textContent = this.isCoarsePointer
        ? 'Touch Controls: Drag on the parchment map to aim, tap LOOSE VOLLEY to fire.'
        : 'Controls: Drag on map or use sliders / Arrow keys to aim, Spacebar or click to loose volleys.';
    }
  }

  private bindEvents(): void {
    document.getElementById('btn-start-game')?.addEventListener('click', () => {
      this.scene.startGame();
    });

    document.getElementById('btn-replay')?.addEventListener('click', () => {
      this.endModal.classList.add('hidden');
      this.scene.restartGame();
    });

    this.sliderAngle.addEventListener('input', () => {
      this.scene.setAim(Number(this.sliderAngle.value), Number(this.sliderDraw.value));
    });
    this.sliderDraw.addEventListener('input', () => {
      this.scene.setAim(Number(this.sliderAngle.value), Number(this.sliderDraw.value));
    });

    document.getElementById('btn-angle-down')?.addEventListener('click', () => {
      this.scene.setAim(Number(this.sliderAngle.value) - 2, Number(this.sliderDraw.value));
    });
    document.getElementById('btn-angle-up')?.addEventListener('click', () => {
      this.scene.setAim(Number(this.sliderAngle.value) + 2, Number(this.sliderDraw.value));
    });
    document.getElementById('btn-draw-down')?.addEventListener('click', () => {
      this.scene.setAim(Number(this.sliderAngle.value), Number(this.sliderDraw.value) - 5);
    });
    document.getElementById('btn-draw-up')?.addEventListener('click', () => {
      this.scene.setAim(Number(this.sliderAngle.value), Number(this.sliderDraw.value) + 5);
    });

    this.rateButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = btn.dataset.rate as SupplyRateMode;
        if (rate) this.scene.setSupplyRate(rate);
      });
    });

    this.btnTent.addEventListener('click', () => {
      this.scene.deployTent();
    });

    this.btnFire.addEventListener('click', () => {
      this.scene.fireVolley();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Sound On';
    });

    document.getElementById('btn-glossary')?.addEventListener('click', () => {
      this.audio.playClick();
      this.openGlossary();
    });

    document.getElementById('btn-edu-continue')?.addEventListener('click', () => {
      if (this.glossaryOpen) {
        this.glossaryOpen = false;
        this.eduModal.classList.add('hidden');
        this.scene.setPaused(false);
      } else {
        this.scene.dismissPopup();
      }
    });

    document.getElementById('btn-tut-next')?.addEventListener('click', () => {
      this.scene.advanceTutorial();
    });
    document.getElementById('btn-tut-skip')?.addEventListener('click', () => {
      this.scene.skipTutorial();
    });
  }

  private openGlossary(): void {
    this.glossaryOpen = true;
    this.scene.setPaused(true);
    document.getElementById('edu-kicker')!.textContent = 'Ordnance & Terrain Glossary';
    document.getElementById('edu-title')!.textContent = 'Key Historical & Physics Terms';
    document.getElementById('edu-body')!.textContent =
      'Use this quick reference to connect Crécy field tactics with real-world physics and supply-chain concepts.';
    document.getElementById('edu-vocab')!.innerHTML = GLOSSARY_HTML;
    this.eduModal.classList.remove('hidden');
  }

  showToast(message: string): void {
    this.toastBanner.textContent = message;
    this.toastBanner.classList.remove('hidden');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.add('hidden');
      this.toastTimer = null;
    }, 3200);
  }

  renderState(s: GameStateSnapshot): void {
    const isPlaying = s.screen === 'playing';
    this.titleScreen.classList.toggle('hidden', s.screen !== 'title');
    this.topHud.classList.toggle('hidden', !isPlaying);
    this.bottomControls.classList.toggle('hidden', !isPlaying);

    if (!isPlaying) {
      this.tutorialDock.classList.add('hidden');
      if (!this.glossaryOpen) this.eduModal.classList.add('hidden');
      return;
    }

    // Top HUD values
    this.valWave.textContent = `${s.wave} / ${s.maxWaves}`;
    this.valCadence.textContent = `${s.cadencePerMin} /m`;
    this.valQuiver.textContent = `${s.quiverArrows}`;
    this.hudQuiver.classList.toggle('warn', s.quiverArrows <= 12);

    if (Math.abs(s.windMps) < 0.4) {
      this.valWind.textContent = 'Calm';
    } else if (s.windMps < 0) {
      this.valWind.textContent = `← ${Math.abs(s.windMps).toFixed(1)} m/s`;
    } else {
      this.valWind.textContent = `→ ${s.windMps.toFixed(1)} m/s`;
    }

    this.valTension.textContent = `${s.bowstringTension}%`;
    const isSoggy = s.weather === 'rain' && !s.tentActive;
    this.badgeSoggy.classList.toggle('hidden', !isSoggy);
    this.hudTension.classList.toggle('rain-active', s.weather === 'rain');

    this.valMedals.textContent = `${s.medals.length}`;

    // Bottom Ordnance controls
    this.valAngle.textContent = `${s.angleDeg}° (+${s.ridgeBonusYards}yd ridge)`;
    this.valDraw.textContent = `${s.drawWeightLb} lb`;
    this.valWagon.textContent = `${s.wagonSheaves} sheaves`;

    if (document.activeElement !== this.sliderAngle) {
      this.sliderAngle.value = String(s.angleDeg);
    }
    if (document.activeElement !== this.sliderDraw) {
      this.sliderDraw.value = String(s.drawWeightLb);
    }

    this.rateButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.rate === s.supplyRate);
    });

    // Shelter Tent button status
    if (!s.tentUnlocked) {
      this.btnTent.disabled = true;
      this.btnTent.classList.remove('active');
      this.tentLabel.textContent = 'Shelter Tent';
      this.tentSub.textContent = 'Unlocks Wave 4';
    } else if (s.tentActive) {
      this.btnTent.disabled = true;
      this.btnTent.classList.add('active');
      this.tentLabel.textContent = 'Tent Active';
      this.tentSub.textContent = `${s.tentTimeLeft}s drying`;
    } else if (s.tentCooldown > 0) {
      this.btnTent.disabled = true;
      this.btnTent.classList.remove('active');
      this.tentLabel.textContent = 'Repacking Tent';
      this.tentSub.textContent = `${s.tentCooldown}s`;
    } else {
      this.btnTent.disabled = false;
      this.btnTent.classList.remove('active');
      this.tentLabel.textContent = 'Deploy Tent';
      this.tentSub.textContent = s.weather === 'rain' ? 'Dry Strings!' : 'Ready';
    }

    this.btnFire.disabled = s.quiverArrows <= 0 || Boolean(s.activePopup);

    // Tutorial dock (shown only when no modal popup is blocking)
    if (s.tutorialStep >= 0 && !s.activePopup && !this.glossaryOpen) {
      const def = TUTORIAL_STEPS[s.tutorialStep];
      document.getElementById('tut-step-label')!.textContent = `Interactive Guide • Step ${s.tutorialStep + 1} of ${TUTORIAL_STEPS.length}`;
      document.getElementById('tut-title')!.textContent = def.title;
      document.getElementById('tut-desc')!.textContent = this.isCoarsePointer
        ? def.bodyTouch
        : def.bodyDesktop;
      document.getElementById('btn-tut-next')!.textContent = def.actionHint;
      this.tutorialDock.classList.remove('hidden');
    } else {
      this.tutorialDock.classList.add('hidden');
    }

    // Contextual Educational Popup
    if (s.activePopup && !this.glossaryOpen) {
      const pop = EDUCATION_POPUPS[s.activePopup];
      document.getElementById('edu-kicker')!.textContent = pop.kicker;
      document.getElementById('edu-title')!.textContent = pop.title;
      document.getElementById('edu-body')!.textContent = pop.body;
      document.getElementById('edu-vocab')!.innerHTML = `<strong>Key Term — ${pop.vocabTerm}:</strong> ${pop.vocabDef}`;
      this.eduModal.classList.remove('hidden');
    } else if (!this.glossaryOpen) {
      this.eduModal.classList.add('hidden');
    }
  }

  async showEndReport(victory: boolean, s: GameStateSnapshot): Promise<void> {
    // Persist lifetime high scores & medals
    const medalSet = new Set<MedalId>([...this.saved.medalsUnlocked, ...s.medals]);
    this.saved = {
      schemaVersion: 1,
      bestScore: Math.max(this.saved.bestScore, s.score),
      bestCadence: Math.max(this.saved.bestCadence, s.peakCadence),
      medalsUnlocked: Array.from(medalSet),
      completedRuns: this.saved.completedRuns + (victory ? 1 : 0),
    };
    try {
      await saveState('crecy_progress_v1', this.saved);
    } catch {
      // Ignore storage write errors
    }
    this.renderTitleRecord();

    const accuracy = s.arrowsLoosed > 0 ? Math.round((s.arrowsHit / s.arrowsLoosed) * 100) : 0;
    document.getElementById('end-kicker')!.textContent = victory
      ? 'Victory • August 26, 1346'
      : 'Line Breached • Field Debrief';
    document.getElementById('end-title')!.textContent = victory
      ? 'The English Ridge Held!'
      : 'The Wooden Stakes Fell';
    document.getElementById('end-summary')!.textContent = victory
      ? 'Outstanding work, Ordnance Analyst! Your balance of downhill trajectory aiming, sheaf-arrow supply pacing, and storm shelter readiness carried the archers through all five waves.'
      : 'Enemy cavalry broke through the wooden stakes. Try adjusting your draw-weight earlier against headwinds, boosting Wagon Supply to Surge during heavy waves, and deploying the Shelter Tent when rain hits!';

    document.getElementById('end-stats')!.innerHTML = `
      <div class="stat-card"><div class="k">Final Score</div><div class="v">${s.score}</div></div>
      <div class="stat-card"><div class="k">Peak Cadence</div><div class="v">${s.peakCadence} /min</div></div>
      <div class="stat-card"><div class="k">Volley Accuracy</div><div class="v">${accuracy}% (${s.arrowsHit}/${s.arrowsLoosed})</div></div>
      <div class="stat-card"><div class="k">Waves Repelled</div><div class="v">${victory ? s.maxWaves : s.wave - 1} / ${s.maxWaves}</div></div>
    `;

    const medalsEl = document.getElementById('end-medals')!;
    if (s.medals.length > 0) {
      medalsEl.innerHTML = s.medals
        .map((id) => {
          const m = HONOR_MEDALS[id];
          return `<div class="medal-chip"><img src="assets/sprites/medal_honor.png" alt="Medal" /><span>${m?.title ?? id}</span></div>`;
        })
        .join('');
    } else {
      medalsEl.innerHTML =
        '<div style="font-size:13px;color:var(--ink-soft);">Keep a steady cadence (28+ arrows/min) and deploy Shelter Tents during rain to earn Historical Honor Medals!</div>';
    }

    document.getElementById('end-takeaway')!.innerHTML =
      '<strong>Real-World Takeaway:</strong> At Crécy, success depended not just on individual skill, but on <em>elevation physics</em>, <em>weather adaptation</em>, and a reliable <em>supply chain</em>—the same systems thinking used in modern engineering and logistics.';

    this.endModal.classList.remove('hidden');
  }
}
