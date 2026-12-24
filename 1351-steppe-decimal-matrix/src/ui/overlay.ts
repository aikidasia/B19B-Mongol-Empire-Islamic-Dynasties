import { loadState, saveState } from '@pillowfort/web-kit/platform';
import type { GameAudio } from '../audio';
import { CONCEPT_POPUPS, GLOSSARY, ROLES, TUTORIAL_STEPS } from '../data/education';
import type { MatrixSim } from '../sim/matrixSim';
import type { ConceptKey, GameStateSnapshot, SaveData, TributeOrder } from '../types';

const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  highScore: 0,
  tutorialSeen: false,
  bestArbans: 0,
};

const SAVE_KEY = 'steppe_decimal_matrix_save_v1';

export class UIOverlay {
  private sim: MatrixSim;
  private audio: GameAudio;
  private saveData: SaveData = { ...DEFAULT_SAVE };

  // DOM refs
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private hudScore = document.getElementById('hud-score')!;
  private hudSeals = document.getElementById('hud-seals')!;
  private hudArbans = document.getElementById('hud-arbans')!;
  private hudJaguns = document.getElementById('hud-jaguns')!;
  private hudMingghans = document.getElementById('hud-mingghans')!;
  private rankJagun = document.getElementById('rank-jagun')!;
  private rankMingghan = document.getElementById('rank-mingghan')!;
  private controlHint = document.getElementById('control-hint')!;

  private tributeBar = document.getElementById('tribute-bar')!;
  private tributeTitle = document.getElementById('tribute-title')!;
  private tributeReq = document.getElementById('tribute-req')!;
  private tributeFill = document.getElementById('tribute-timer-fill')!;
  private tensionVignette = document.getElementById('tension-vignette')!;

  private titleOverlay = document.getElementById('title-overlay')!;
  private titleBest = document.getElementById('title-best')!;

  private tutorialCard = document.getElementById('tutorial-card')!;
  private tutStepTag = document.getElementById('tut-step-tag')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutBody = document.getElementById('tut-body')!;
  private tutPrompt = document.getElementById('tut-prompt')!;
  private tutVocabRow = document.getElementById('tut-vocab-row')!;
  private tutNextBtn = document.getElementById('tut-next-btn')!;
  private tutSkipBtn = document.getElementById('tut-skip-btn')!;

  private conceptModal = document.getElementById('concept-modal')!;
  private conceptKicker = document.getElementById('concept-kicker')!;
  private conceptTitle = document.getElementById('concept-title')!;
  private conceptBody = document.getElementById('concept-body')!;
  private conceptRealWorld = document.getElementById('concept-realworld')!;
  private conceptVocab = document.getElementById('concept-vocab')!;
  private conceptOkBtn = document.getElementById('concept-ok-btn')!;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryList = document.getElementById('glossary-list')!;
  private glossaryCloseBtn = document.getElementById('glossary-close-btn')!;

  private summaryModal = document.getElementById('summary-modal')!;
  private summaryKicker = document.getElementById('summary-kicker')!;
  private summaryTitle = document.getElementById('summary-title')!;
  private summaryBody = document.getElementById('summary-body')!;
  private sumScore = document.getElementById('sum-score')!;
  private sumArbans = document.getElementById('sum-arbans')!;
  private sumTributes = document.getElementById('sum-tributes')!;
  private sumHarmony = document.getElementById('sum-harmony')!;
  private summaryTakeaway = document.getElementById('summary-takeaway')!;
  private btnReplay = document.getElementById('btn-replay')!;
  private btnEndless = document.getElementById('btn-endless')!;

  private btnStart = document.getElementById('btn-start')!;
  private btnTitleGlossary = document.getElementById('btn-title-glossary')!;
  private btnGlossary = document.getElementById('btn-glossary')!;
  private btnPause = document.getElementById('btn-pause')!;
  private btnMute = document.getElementById('btn-mute')!;
  private dispatchBtn = document.getElementById('dispatch-btn')!;

  private wasPausedBeforeGlossary = false;
  private tensionTimer: number | null = null;

  constructor(sim: MatrixSim, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;

    this.updateDeviceHints();
    this.populateGlossary();
    this.bindControls();
    this.bindSimEvents();
    void this.hydrateSave();
  }

  private async hydrateSave(): Promise<void> {
    const loaded = await loadState<SaveData>(SAVE_KEY, DEFAULT_SAVE);
    this.saveData = {
      ...DEFAULT_SAVE,
      ...loaded,
      highScore: Number.isFinite(loaded?.highScore) ? loaded.highScore : 0,
      bestArbans: Number.isFinite(loaded?.bestArbans) ? loaded.bestArbans : 0,
      tutorialSeen: Boolean(loaded?.tutorialSeen),
    };
    this.refreshTitleBest();
  }

  private persistSave(): void {
    void saveState(SAVE_KEY, this.saveData);
  }

  private refreshTitleBest(): void {
    if (this.saveData.highScore > 0) {
      this.titleBest.textContent = `Best Imperial Favor: ${this.saveData.highScore}`;
      this.titleBest.classList.remove('hidden');
    } else {
      this.titleBest.classList.add('hidden');
    }
  }

  private updateDeviceHints(): void {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    this.controlHint.textContent = coarse
      ? 'Tap any Gate lever or Unit Bin to route recruits'
      : 'Click a Gate or Bin (or press 1 / 2 / 3) to route recruits';
    this.btnMute.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';
  }

  private bindControls(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('ui');
      this.titleOverlay.classList.add('hidden');
      this.summaryModal.classList.add('hidden');
      this.sim.startShift(!this.saveData.tutorialSeen);
    });

    this.btnTitleGlossary.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('ui');
      this.openGlossary();
    });

    this.btnGlossary.addEventListener('click', () => {
      this.audio.playSfx('ui');
      this.openGlossary();
    });

    this.glossaryCloseBtn.addEventListener('click', () => {
      this.audio.playSfx('ui');
      this.closeGlossary();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.playSfx('ui');
      this.sim.setPaused(!this.sim.paused);
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
      if (!muted) this.audio.playSfx('ui');
    });

    this.dispatchBtn.addEventListener('click', () => {
      if (this.sim.clearReserve()) {
        this.audio.playSfx('gate');
      }
    });

    this.tutNextBtn.addEventListener('click', () => {
      this.audio.playSfx('ui');
      this.sim.advanceTutorialManual();
    });

    this.tutSkipBtn.addEventListener('click', () => {
      this.audio.playSfx('ui');
      this.saveData.tutorialSeen = true;
      this.persistSave();
      this.sim.skipTutorial();
    });

    this.conceptOkBtn.addEventListener('click', () => {
      this.audio.playSfx('ui');
      this.conceptModal.classList.add('hidden');
      if (this.sim.screen === 'playing') {
        this.sim.setPaused(false);
      }
    });

    this.btnReplay.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('ui');
      this.summaryModal.classList.add('hidden');
      this.sim.startShift(false);
    });

    this.btnEndless.addEventListener('click', () => {
      this.audio.playSfx('promote');
      this.summaryModal.classList.add('hidden');
      this.sim.continueEndless();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('state_change', (snap) => this.renderHud(snap));

    this.sim.on('tile_routed', () => {
      this.audio.playSfx('clack');
    });

    this.sim.on('arban_complete', () => {
      this.audio.playSfx('arban');
    });

    this.sim.on('promotion', () => {
      this.audio.playSfx('promote');
    });

    this.sim.on('tribute_complete', () => {
      this.audio.playSfx('tribute');
    });

    this.sim.on('tension_warning', () => {
      this.audio.playSfx('tension', { volume: 0.7 });
      this.flashTension();
    });

    this.sim.on('factionalism_penalty', () => {
      this.audio.playSfx('tension', { volume: 1.0 });
      this.flashTension();
    });

    this.sim.on('overflow_penalty', () => {
      this.audio.playSfx('tension', { volume: 1.0 });
      this.flashTension();
    });

    this.sim.on('concept_trigger', (key) => {
      this.openConceptPopup(key);
    });

    this.sim.on('tutorial_update', (tut) => {
      if (tut.active) {
        this.hudBottom.classList.add('hidden');
        this.renderTutorial(tut.stepIndex);
      } else {
        this.tutorialCard.classList.add('hidden');
        if (this.sim.screen === 'playing') {
          this.hudBottom.classList.remove('hidden');
        }
        if (tut.completed && !this.saveData.tutorialSeen) {
          this.saveData.tutorialSeen = true;
          this.persistSave();
        }
      }
    });

    this.sim.on('shift_end', ({ victory, stats, score }) => {
      if (score > this.saveData.highScore) {
        this.saveData.highScore = score;
      }
      if (stats.arbansCompleted > this.saveData.bestArbans) {
        this.saveData.bestArbans = stats.arbansCompleted;
      }
      this.persistSave();
      this.refreshTitleBest();
      this.renderSummary(victory, score, stats);
    });
  }

  private renderHud(snap: GameStateSnapshot): void {
    const playing = snap.screen === 'playing';
    this.hudTop.classList.toggle('hidden', !playing);
    this.hudBottom.classList.toggle('hidden', !playing || snap.tutorialActive);

    if (!playing) {
      this.tributeBar.classList.add('hidden');
      this.tutorialCard.classList.add('hidden');
      return;
    }

    this.hudScore.textContent = String(snap.score);
    this.hudArbans.textContent = `${snap.stats.arbansCompleted}/${snap.targetArbans}`;
    this.hudJaguns.textContent = String(snap.stats.jagunsFormed);
    this.hudMingghans.textContent = String(snap.stats.mingghansFormed);

    this.rankJagun.classList.toggle('active', snap.stats.jagunsFormed > 0);
    this.rankMingghan.classList.toggle('active', snap.stats.mingghansFormed > 0);

    // Cohesion seals
    const dots = this.hudSeals.querySelectorAll('.seal-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('lost', idx >= snap.lives);
    });

    this.btnPause.textContent = snap.paused ? 'Resume' : 'Pause';

    // Reserve clear button availability
    const reserveCount = snap.bins[2]?.count ?? 0;
    this.dispatchBtn.textContent = reserveCount > 0 ? `Clear Reserve (${reserveCount})` : 'Clear Reserve';
    (this.dispatchBtn as HTMLButtonElement).disabled = reserveCount === 0;

    // Tribute bar
    if (snap.activeTribute) {
      this.renderTributeBar(snap.activeTribute);
    } else {
      this.tributeBar.classList.add('hidden');
    }
  }

  public updateTick(): void {
    // Keep tribute timer bar silky smooth every animation frame
    if (this.sim.screen === 'playing' && this.sim.activeTribute) {
      const pct = Math.max(
        0,
        Math.min(100, (this.sim.activeTribute.timeRemaining / this.sim.activeTribute.duration) * 100),
      );
      this.tributeFill.style.width = `${pct}%`;
      this.tributeBar.classList.toggle('urgent', pct < 32);
    }
  }

  private renderTributeBar(order: TributeOrder): void {
    this.tributeBar.classList.remove('hidden');
    this.tributeTitle.textContent = `Urgent: ${order.title} (+${order.rewardFavor} Favor)`;
    const parts: string[] = [];
    if (order.requiredRole && order.requiredRoleCount > 0) {
      parts.push(`${order.requiredRoleCount} ${ROLES[order.requiredRole].plural}`);
    }
    if (order.requiredHorses > 0) {
      parts.push(`${order.requiredHorses} Relay ${order.requiredHorses === 1 ? 'Horse' : 'Horses'}`);
    }
    this.tributeReq.textContent = `Route to Reserve (3): ${parts.join(' + ')}`;
    const pct = Math.max(0, Math.min(100, (order.timeRemaining / order.duration) * 100));
    this.tributeFill.style.width = `${pct}%`;
    this.tributeBar.classList.toggle('urgent', pct < 32);
  }

  private renderTutorial(stepIndex: number): void {
    const def = TUTORIAL_STEPS[stepIndex];
    if (!def) {
      this.tutorialCard.classList.add('hidden');
      return;
    }
    this.tutorialCard.classList.remove('hidden');
    this.tutStepTag.textContent = def.stepTag;
    this.tutTitle.textContent = def.title;
    this.tutBody.textContent = def.body;
    this.tutPrompt.textContent = def.prompt;
    this.tutNextBtn.classList.toggle('hidden', !def.manualNext);

    this.tutVocabRow.innerHTML = '';
    for (const key of def.vocabKeys) {
      const entry = GLOSSARY.find((g) => g.key === key);
      if (!entry) continue;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'vocab-chip';
      chip.textContent = `? ${entry.term}`;
      chip.addEventListener('click', () => {
        this.audio.playSfx('ui');
        this.openGlossary(key);
      });
      this.tutVocabRow.appendChild(chip);
    }
  }

  private openConceptPopup(key: ConceptKey): void {
    const def = CONCEPT_POPUPS[key];
    this.conceptKicker.textContent = def.kicker;
    this.conceptTitle.textContent = def.title;
    this.conceptBody.textContent = def.body;
    this.conceptRealWorld.innerHTML = `<strong>Real-World Integration:</strong> ${def.realWorld.replace(/^Real-World Connection:\s*/i, '')}`;

    this.conceptVocab.innerHTML = '';
    for (const vKey of def.vocabKeys) {
      const entry = GLOSSARY.find((g) => g.key === vKey);
      if (!entry) continue;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'vocab-chip';
      chip.textContent = `Define: ${entry.term}`;
      chip.addEventListener('click', () => {
        this.audio.playSfx('ui');
        this.openGlossary(vKey);
      });
      this.conceptVocab.appendChild(chip);
    }

    this.conceptModal.classList.remove('hidden');
  }

  private populateGlossary(): void {
    this.glossaryList.innerHTML = '';
    for (const entry of GLOSSARY) {
      const div = document.createElement('div');
      div.className = 'glossary-item';
      div.dataset.key = entry.key;
      div.innerHTML = `
        <div class="glossary-term">
          <span>${entry.term}</span>
          <span class="glossary-tag">${entry.tag}</span>
        </div>
        <p class="glossary-def">${entry.definition}</p>
        <p class="glossary-def" style="margin-top:4px; color:#366444;"><strong>Everyday Parallel:</strong> ${entry.realWorld}</p>
      `;
      this.glossaryList.appendChild(div);
    }
  }

  private openGlossary(highlightKey?: string): void {
    this.wasPausedBeforeGlossary = this.sim.paused;
    if (this.sim.screen === 'playing') {
      this.sim.setPaused(true);
    }
    const items = this.glossaryList.querySelectorAll<HTMLElement>('.glossary-item');
    items.forEach((el) => {
      const match = Boolean(highlightKey && el.dataset.key === highlightKey);
      el.classList.toggle('highlight', match);
      if (match) {
        setTimeout(() => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30);
      }
    });
    this.glossaryModal.classList.remove('hidden');
  }

  private closeGlossary(): void {
    this.glossaryModal.classList.add('hidden');
    if (
      this.sim.screen === 'playing' &&
      !this.wasPausedBeforeGlossary &&
      this.conceptModal.classList.contains('hidden')
    ) {
      this.sim.setPaused(false);
    }
  }

  private renderSummary(
    victory: boolean,
    score: number,
    stats: GameStateSnapshot['stats'],
  ): void {
    const harmonyPct =
      stats.arbansCompleted > 0
        ? Math.round((stats.harmoniousArbans / stats.arbansCompleted) * 100)
        : 100;

    this.summaryKicker.textContent = victory ? 'Imperial Decree: Shift Complete' : 'Shift Ended Early';
    if (victory && stats.tumensFormed > 0) {
      this.summaryTitle.textContent = 'Tumen Matrix Mastered!';
      this.summaryBody.textContent =
        'You organized 12 decimal Arbans across Jagun, Mingghan, and Tumen tiers while keeping rival steppe clans unified.';
    } else if (victory) {
      this.summaryTitle.textContent = 'Mingghan Unified!';
      this.summaryBody.textContent =
        'Your sorting gates blended four rival clans into 6 balanced Arbans (2 Jaguns → 1 Mingghan), proving merit and teamwork outperform factionalism.';
    } else {
      this.summaryTitle.textContent = 'Cohesion Seals Depleted';
      this.summaryBody.textContent =
        'Tribal factionalism or reserve overflow strained unit unity this shift. Try spreading matching clans across Arban Alpha, Arban Beta, and Reserve!';
    }

    this.sumScore.textContent = String(score);
    this.sumArbans.textContent = String(stats.arbansCompleted);
    this.sumTributes.textContent = String(stats.tributesCompleted);
    this.sumHarmony.textContent = `${harmonyPct}%`;

    this.summaryTakeaway.innerHTML =
      '<strong>Decimal Organization Takeaway:</strong> Grouping people by powers of 10 (10 → 100 → 1,000 → 10,000) and mixing rival groups into shared teams makes large organizations fairer, faster, and more resilient.';

    this.btnEndless.classList.toggle('hidden', !(victory && !this.sim.endlessMode));
    this.summaryModal.classList.remove('hidden');
  }

  private flashTension(): void {
    this.tensionVignette.classList.add('active');
    if (this.tensionTimer !== null) {
      window.clearTimeout(this.tensionTimer);
    }
    this.tensionTimer = window.setTimeout(() => {
      this.tensionVignette.classList.remove('active');
      this.tensionTimer = null;
    }, 340);
  }
}
