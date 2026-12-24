import { gameAudio } from './audio';
import { DECREES, GLOSSARY, PILLAR_INFO, TUTORIAL_STEPS } from './data';
import { sim } from './simulation';
import { DecreeDef, EventDef, GlossaryEntry, SeasonResolution } from './types';

export class GameUI {
  private titleScreen = document.getElementById('title-screen')!;
  private titleRecords = document.getElementById('title-records')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;

  private uiRoot = document.getElementById('ui-root')!;
  private hudSeason = document.getElementById('hud-season')!;
  private hudRank = document.getElementById('hud-rank')!;
  private hudStability = document.getElementById('hud-stability')!;
  private hudStabilityFill = document.getElementById('hud-stability-fill')!;
  private hudTreasury = document.getElementById('hud-treasury')!;
  private hudScore = document.getElementById('hud-score')!;
  private decreeBadge = document.getElementById('decree-badge')!;

  private btnDecrees = document.getElementById('btn-decrees') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnResetWeights = document.getElementById('btn-reset-weights') as HTMLButtonElement;
  private btnEndSeason = document.getElementById('btn-end-season') as HTMLButtonElement;
  private helperHint = document.getElementById('helper-hint')!;

  private eventStrip = document.getElementById('event-strip')!;
  private evStripTag = document.getElementById('ev-strip-tag')!;
  private evStripTitle = document.getElementById('ev-strip-title')!;
  private evStripMods = document.getElementById('ev-strip-mods')!;

  private modalBackdrop = document.getElementById('modal-backdrop')!;
  private modalEyebrow = document.getElementById('modal-eyebrow')!;
  private modalTitle = document.getElementById('modal-title')!;
  private modalBody = document.getElementById('modal-body')!;
  private modalFooter = document.getElementById('modal-footer')!;
  private modalCloseX = document.getElementById('modal-close-x') as HTMLButtonElement;

  private tutorialStepIndex = 0;
  private modalDismissCallback: (() => void) | null = null;
  private conceptQueue: GlossaryEntry[] = [];

  constructor() {
    this.bindEvents();
    this.updateDeviceHint();
    this.refreshMuteIcon();
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('click');
      this.startFromTitle();
    });

    this.btnResetWeights.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('rustle');
      sim.clearPlacedWeights();
    });

    this.btnEndSeason.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      if (sim.screen !== 'playing' || sim.tutorialOpen) return;
      sim.endSeason();
    });

    this.btnDecrees.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('click');
      this.openDecreesModal();
    });

    this.btnGlossary.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('click');
      this.openGlossaryModal();
    });

    this.btnMute.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.toggleMute();
      this.refreshMuteIcon();
    });

    this.eventStrip.addEventListener('click', () => {
      if (sim.activeEvent) {
        gameAudio.playSfx('click');
        this.openEventDetailModal(sim.activeEvent);
      }
    });

    this.modalCloseX.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeModal();
    });

    sim.on('stateChanged', () => this.refreshHud());
    sim.on('recordsChanged', () => this.refreshTitleRecords());
    sim.on('runStarted', (payload: { showTutorial: boolean }) => {
      this.titleScreen.classList.add('hidden');
      this.uiRoot.classList.remove('hidden');
      this.refreshHud();
      if (payload.showTutorial) {
        this.openTutorial(0);
      }
    });
    sim.on('decreeCast', (def: DecreeDef) => {
      gameAudio.playSfx('decree');
      this.queueConceptIfNew(def.conceptId);
    });
    sim.on('seasonResolved', (res: SeasonResolution) => {
      if (res.gameOver) {
        gameAudio.playSfx('warning');
        this.openGameOverModal(res);
      } else {
        if (res.promotedTo) {
          gameAudio.playSfx('decree');
        } else if (res.balancedCount === 3) {
          gameAudio.playSfx('season');
        } else {
          gameAudio.playSfx('horn');
        }
        this.openSeasonDispatchModal(res);
      }
    });
  }

  public startFromTitle(): void {
    if (sim.screen !== 'title') return;
    sim.startNewRun(true);
  }

  public refreshTitleRecords(): void {
    const r = sim.records;
    if (r.bestSeasons > 0 || r.highScore > 0) {
      this.titleRecords.classList.remove('hidden');
      this.titleRecords.innerHTML = `
        <div class="hud-pill"><span class="hud-label">Best Score</span><strong>${r.highScore}</strong></div>
        <div class="hud-pill"><span class="hud-label">Seasons</span><strong>${r.bestSeasons}</strong></div>
        <div class="hud-pill"><span class="hud-label">Top Rank</span><strong>${r.highestRank}</strong></div>
      `;
    } else {
      this.titleRecords.classList.add('hidden');
    }
  }

  public refreshMuteIcon(): void {
    this.btnMute.textContent = gameAudio.isMuted() ? '🔇' : '🔊';
  }

  private updateDeviceHint(): void {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (coarse) {
      this.helperHint.innerHTML =
        'Tap a weight below, then tap <strong>− Ease</strong> or <strong>+ Boost</strong> on any beam.';
    } else {
      this.helperHint.innerHTML =
        'Drag a weight onto any pan — or click a weight, then click <strong>− Ease</strong> or <strong>+ Boost</strong>.';
    }
  }

  public refreshHud(): void {
    this.hudSeason.textContent = `Y${sim.year} • ${sim.seasonName}`;
    this.hudRank.textContent = sim.currentRank.title;
    this.hudStability.textContent = `${sim.stability}%`;
    this.hudStabilityFill.style.width = `${sim.stability}%`;
    if (sim.stability >= 55) {
      this.hudStabilityFill.style.background = 'linear-gradient(90deg, #2a7b4f, #47a86b)';
    } else if (sim.stability >= 30) {
      this.hudStabilityFill.style.background = 'linear-gradient(90deg, #c77b18, #e69d2c)';
    } else {
      this.hudStabilityFill.style.background = 'linear-gradient(90deg, #b8332a, #e05248)';
    }

    this.hudTreasury.textContent = `${sim.treasury} 🪙`;
    this.hudScore.textContent = `${sim.score}`;

    const unlockedDecrees = sim.getUnlockedDecrees();
    const castableCount = unlockedDecrees.filter((d) => sim.canCastDecree(d.id).ok).length;
    this.decreeBadge.textContent = `${castableCount}`;

    if (sim.activeEvent) {
      this.eventStrip.classList.remove('hidden');
      this.evStripTag.textContent = sim.activeEvent.tag;
      this.evStripTitle.textContent = sim.activeEvent.title;
      this.evStripMods.textContent = this.formatDeltaSummary(sim.activeEvent.effects);
    } else {
      this.eventStrip.classList.add('hidden');
    }

    this.btnResetWeights.disabled = sim.placedWeights.length === 0;
  }

  private formatDeltaSummary(d: { food: number; tax: number; cavalry: number }): string {
    const parts: string[] = [];
    if (d.food !== 0) parts.push(`Food ${d.food > 0 ? '+' : ''}${d.food}`);
    if (d.tax !== 0) parts.push(`Tax ${d.tax > 0 ? '+' : ''}${d.tax}`);
    if (d.cavalry !== 0) parts.push(`Cavalry ${d.cavalry > 0 ? '+' : ''}${d.cavalry}`);
    return parts.join(' • ');
  }

  public openTutorial(stepIndex: number): void {
    this.tutorialStepIndex = stepIndex;
    sim.tutorialOpen = true;
    const step = TUTORIAL_STEPS[stepIndex];
    const dotsHtml = TUTORIAL_STEPS.map(
      (_, i) => `<span class="step-dot ${i === stepIndex ? 'active' : ''}"></span>`
    ).join('');

    this.showModal({
      eyebrow: step.eyebrow,
      title: step.title,
      bodyHtml: `
        <p>${step.body.replace(/\n/g, '<br/>')}</p>
        <div class="callout-box">
          <div class="callout-title">${step.calloutTitle}</div>
          <div>${step.calloutText}</div>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Real-World Link</div>
          <div>${step.realWorld}</div>
        </div>
      `,
      footerHtml: `
        <div class="step-dots">${dotsHtml}</div>
        <button id="tut-skip" class="btn" type="button">Skip</button>
        ${stepIndex > 0 ? '<button id="tut-prev" class="btn" type="button">Back</button>' : ''}
        <button id="tut-next" class="btn btn-primary" type="button">
          ${stepIndex < TUTORIAL_STEPS.length - 1 ? 'Next ▸' : 'Start Balancing'}
        </button>
      `,
      onDismiss: () => {
        sim.tutorialOpen = false;
        if (!sim.records.tutorialCompleted) {
          sim.records.tutorialCompleted = true;
          sim.emit('recordsChanged', sim.records);
        }
      },
    });

    document.getElementById('tut-skip')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeModal();
    });
    document.getElementById('tut-prev')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.openTutorial(stepIndex - 1);
    });
    document.getElementById('tut-next')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      if (stepIndex < TUTORIAL_STEPS.length - 1) {
        this.openTutorial(stepIndex + 1);
      } else {
        this.closeModal();
      }
    });
  }

  private queueConceptIfNew(conceptId?: string): void {
    if (!conceptId) return;
    if (!sim.markConceptSeen(conceptId)) return;
    const entry = sim.getGlossaryEntry(conceptId);
    if (!entry) return;
    if (this.modalBackdrop.classList.contains('hidden')) {
      this.openConceptPopup(entry);
    } else {
      this.conceptQueue.push(entry);
    }
  }

  private openConceptPopup(entry: GlossaryEntry): void {
    this.showModal({
      eyebrow: `New Concept • ${entry.category}`,
      title: entry.term,
      bodyHtml: `
        <p><strong>Plain-English Meaning:</strong> ${entry.plainDefinition}</p>
        <div class="callout-box">
          <div class="callout-title">How It Works in Grain &amp; Garrison</div>
          <div>${entry.inGameRole}</div>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Real-World Connection</div>
          <div>${entry.realWorldConnection}</div>
        </div>
      `,
      footerHtml: `<button id="concept-ok" class="btn btn-primary" type="button">Got It!</button>`,
    });
    document.getElementById('concept-ok')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeModal();
    });
  }

  private openSeasonDispatchModal(res: SeasonResolution): void {
    const promoHtml = res.promotedTo
      ? `
        <div class="callout-box" style="border-left-color:#2a7b4f; background:rgba(42,123,79,0.12);">
          <div class="callout-title" style="color:#1f5e3b;">★ Imperial Promotion: ${res.promotedTo.title}</div>
          <div>${res.promotedTo.rewardText} (+${res.promotedTo.treasuryBonus} Silver Tankas)</div>
        </div>
      `
      : '';

    const eventHtml = res.newEvent
      ? `
        <div class="callout-box">
          <div class="callout-title">${res.newEvent.tag} — ${res.newEvent.title}</div>
          <p style="margin:0 0 6px;">${res.newEvent.description}</p>
          <strong>Scale Shift: ${this.formatDeltaSummary(res.newEvent.effects)}</strong>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Real-World Connection</div>
          <div>${res.newEvent.realWorldLink}</div>
        </div>
      `
      : '';

    // Queue automatic concept wizard when decrees first unlock (Season 2) or new event concept appears
    if (sim.seasonNumber === 2) {
      this.queueConceptIfNew('royal_decree');
    }
    if (res.newEvent?.conceptId) {
      this.queueConceptIfNew(res.newEvent.conceptId);
    }

    this.showModal({
      eyebrow: `Year ${res.year} ${res.seasonName} Complete`,
      title: res.victoryMilestone
        ? 'Master of the Frontier!'
        : res.balancedCount === 3
          ? 'Equilibrium Maintained!'
          : 'Season Report & New Dispatch',
      bodyHtml: `
        <div class="summary-grid">
          <div class="summary-stat">
            <span class="val">${res.stabilityDelta >= 0 ? '+' : ''}${res.stabilityDelta}%</span>
            <span class="lbl">Stability</span>
          </div>
          <div class="summary-stat">
            <span class="val">+${res.treasuryDelta}</span>
            <span class="lbl">Treasury Tankas</span>
          </div>
          <div class="summary-stat">
            <span class="val">+${res.scoreDelta}</span>
            <span class="lbl">Score</span>
          </div>
        </div>
        <p>${res.lessonNote}</p>
        ${promoHtml}
        ${eventHtml}
      `,
      footerHtml: `<button id="dispatch-continue" class="btn btn-primary" type="button">Begin Y${sim.year} ${sim.seasonName} ▸</button>`,
    });

    document.getElementById('dispatch-continue')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeModal();
    });
  }

  private openEventDetailModal(ev: EventDef): void {
    this.showModal({
      eyebrow: `Active Frontier Dispatch • ${ev.tag}`,
      title: ev.title,
      bodyHtml: `
        <p>${ev.description}</p>
        <div class="callout-box">
          <div class="callout-title">Current Beam Modifiers</div>
          <div><strong>${this.formatDeltaSummary(ev.effects)}</strong></div>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Real-World Connection</div>
          <div>${ev.realWorldLink}</div>
        </div>
      `,
      footerHtml: `<button id="ev-close" class="btn btn-primary" type="button">Return to Scale</button>`,
    });
    document.getElementById('ev-close')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeModal();
    });
  }

  public openDecreesModal(): void {
    const cardsHtml = DECREES.map((d) => {
      const check = sim.canCastDecree(d.id);
      const isActive = sim.activeDecrees.some((a) => a.id === d.id);
      return `
        <div class="decree-card">
          <div class="decree-top">
            <span class="decree-name">${d.name}</span>
            <span class="decree-cost">${d.cost} Tankas</span>
          </div>
          <p style="margin:0 0 6px; font-size:14px;">${d.description}</p>
          <div style="font-size:13px; font-weight:700; color:#2a7b4f; margin-bottom:6px;">
            Effect: ${this.formatDeltaSummary(d.effects)}${d.stabilityBonus ? ` • Stability +${d.stabilityBonus}%` : ''}
          </div>
          <div style="font-size:12.5px; color:#3c465c; margin-bottom:8px;">${d.realWorldLink}</div>
          <button
            class="btn ${check.ok ? 'btn-primary' : ''} decree-cast-btn"
            data-decree-id="${d.id}"
            type="button"
            ${check.ok ? '' : 'disabled'}
          >
            ${isActive ? 'Active This Season' : check.ok ? 'Issue Decree' : check.reason ?? 'Locked'}
          </button>
        </div>
      `;
    }).join('');

    this.showModal({
      eyebrow: `Royal Court Policy Tools • Treasury: ${sim.treasury} Tankas`,
      title: 'Royal Decrees',
      bodyHtml: `<div class="decree-grid">${cardsHtml}</div>`,
      footerHtml: `<button id="decree-done" class="btn" type="button">Close</button>`,
    });

    document.getElementById('decree-done')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeModal();
    });

    this.modalBody.querySelectorAll('.decree-cast-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLElement).dataset.decreeId;
        if (id && sim.castDecree(id)) {
          this.closeModal();
        }
      });
    });
  }

  public openGlossaryModal(): void {
    const itemsHtml = GLOSSARY.map(
      (g) => `
        <div class="glossary-item">
          <div class="decree-top">
            <span class="decree-name">${g.term}</span>
            <span class="decree-cost">${g.category}</span>
          </div>
          <p style="margin:0 0 5px; font-size:14px;">${g.plainDefinition}</p>
          <div style="font-size:13px; color:#4b473f; margin-bottom:4px;"><strong>In Game:</strong> ${g.inGameRole}</div>
          <div style="font-size:13px; color:#23304c;"><strong>Real World:</strong> ${g.realWorldConnection}</div>
        </div>
      `
    ).join('');

    this.showModal({
      eyebrow: 'K–12 Study Guide & Economic Dictionary',
      title: 'Quartermaster’s Glossary',
      bodyHtml: `<div class="glossary-list">${itemsHtml}</div>`,
      footerHtml: `
        <button id="gloss-tutorial" class="btn" type="button">Replay Tutorial</button>
        <button id="gloss-close" class="btn btn-primary" type="button">Close</button>
      `,
    });

    document.getElementById('gloss-tutorial')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.openTutorial(0);
    });
    document.getElementById('gloss-close')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeModal();
    });
  }

  private openGameOverModal(res: SeasonResolution): void {
    const takeaways = sim
      .getEndOfRunTakeaways()
      .map((t) => `<li style="margin-bottom:6px;">${t}</li>`)
      .join('');

    const collapsedText =
      res.collapsedPillars.length > 0
        ? `Critical collapse: ${res.collapsedPillars.map((p) => PILLAR_INFO[p].label).join(', ')}.`
        : '';

    this.showModal({
      eyebrow: 'Frontier Ledger Closed • Lesson Summary',
      title: 'The Scales Have Tipped',
      bodyHtml: `
        <p><strong>${res.collapseReason ?? 'Realm Stability fell to zero.'}</strong> ${collapsedText}</p>
        <div class="summary-grid">
          <div class="summary-stat">
            <span class="val">${res.seasonNumber}</span>
            <span class="lbl">Seasons Served</span>
          </div>
          <div class="summary-stat">
            <span class="val">${sim.score}</span>
            <span class="lbl">Final Score</span>
          </div>
          <div class="summary-stat">
            <span class="val">${sim.currentRank.title}</span>
            <span class="lbl">Rank Earned</span>
          </div>
        </div>
        <div class="callout-box real-world">
          <div class="callout-title">Key Economic Takeaways</div>
          <ul style="margin:4px 0 0; padding-left:18px;">${takeaways}</ul>
        </div>
      `,
      footerHtml: `<button id="btn-play-again" class="btn btn-primary" type="button">Play Again</button>`,
      allowCloseX: false,
    });

    document.getElementById('btn-play-again')?.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeModal();
      sim.startNewRun(false);
    });
  }

  public isModalOpen(): boolean {
    return !this.modalBackdrop.classList.contains('hidden');
  }

  public activateModalPrimary(): boolean {
    if (!this.isModalOpen()) return false;
    const primary = this.modalFooter.querySelector<HTMLButtonElement>('.btn-primary');
    if (primary && !primary.disabled) {
      primary.click();
      return true;
    }
    this.closeModal();
    return true;
  }

  private showModal(opts: {
    eyebrow: string;
    title: string;
    bodyHtml: string;
    footerHtml: string;
    allowCloseX?: boolean;
    onDismiss?: () => void;
  }): void {
    this.modalEyebrow.textContent = opts.eyebrow;
    this.modalTitle.textContent = opts.title;
    this.modalBody.innerHTML = opts.bodyHtml;
    this.modalFooter.innerHTML = opts.footerHtml;
    this.modalCloseX.style.display = opts.allowCloseX === false ? 'none' : 'inline-flex';
    this.modalDismissCallback = opts.onDismiss ?? null;
    this.uiRoot.classList.add('hidden');
    this.modalBackdrop.classList.remove('hidden');
  }

  public closeModal(): void {
    this.modalBackdrop.classList.add('hidden');
    if (sim.screen === 'playing') {
      this.uiRoot.classList.remove('hidden');
    }
    const cb = this.modalDismissCallback;
    this.modalDismissCallback = null;
    if (cb) cb();

    // Open next queued concept pop-up automatically if any
    if (this.conceptQueue.length > 0 && sim.screen === 'playing') {
      const next = this.conceptQueue.shift()!;
      this.openConceptPopup(next);
    }
  }
}
