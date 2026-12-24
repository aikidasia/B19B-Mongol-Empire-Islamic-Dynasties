import {
  CONCEPT_WIZARDS,
  ROUTE_NODES,
  TIMELINE_PHASES,
  TUTORIAL_STEPS,
  VOCAB_GLOSSARY,
} from '../data/campaignData';
import { ActionId, CampaignSnapshot } from '../types';
import { CampaignEngine } from '../game/CampaignState';

interface AudioController {
  unlock: () => Promise<void> | void;
  toggleMute: () => boolean;
  isMuted: () => boolean;
  playBgm: (key: string, opts?: { loop?: boolean; volume?: number; fadeMs?: number }) => void;
  playSfx: (key: string, opts?: { volume?: number }) => void;
}

export class HudController {
  private engine: CampaignEngine;
  private audio: AudioController;

  private topHud = document.getElementById('top-hud')!;
  private bottomHud = document.getElementById('bottom-hud')!;
  private resourceStrip = document.getElementById('resource-strip')!;
  private timelinePanel = document.getElementById('timeline-panel')!;
  private commandPanel = document.getElementById('command-panel')!;
  private eventBanner = document.getElementById('event-banner')!;

  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnRestartTop = document.getElementById('btn-restart-top') as HTMLButtonElement;

  private wizardModal = document.getElementById('wizard-modal')!;
  private wizardCard = document.getElementById('wizard-card')!;

  private ambushModal = document.getElementById('ambush-modal')!;
  private ambushCard = document.getElementById('ambush-card')!;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryCard = document.getElementById('glossary-card')!;

  private debriefModal = document.getElementById('debrief-modal')!;
  private debriefCard = document.getElementById('debrief-card')!;

  private vocabPopover = document.getElementById('vocab-popover')!;

  // Ambush timing animation state
  private ambushRafId: number | null = null;
  private ambushPos = 0.1;
  private ambushDir = 1;
  private ambushZoneStart = 0.35;
  private ambushZoneEnd = 0.65;
  private ambushLastTime = 0;

  private bannerTimer: number | null = null;
  private lastBannerText = '';

  constructor(engine: CampaignEngine, audio: AudioController) {
    this.engine = engine;
    this.audio = audio;

    this.bindStaticEvents();
    this.engine.on('stateChanged', (snap) => this.render(snap));
    this.render(this.engine.getSnapshot());
  }

  public setMapReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin Campaign';
  }

  private bindStaticEvents(): void {
    const startAction = async () => {
      await this.audio.unlock();
      this.audio.playBgm('bgm', { loop: true, volume: 0.38, fadeMs: 600 });
      this.engine.startNewCampaign();
    };

    this.btnStart.addEventListener('click', () => {
      if (!this.btnStart.disabled) void startAction();
    });

    // Also allow tapping anywhere on the title backdrop once ready
    this.titleOverlay.addEventListener('click', (e) => {
      if (e.target === this.titleOverlay && !this.btnStart.disabled) {
        void startAction();
      }
    });

    this.btnGlossary.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.openGlossary();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.btnRestartTop.addEventListener('click', () => {
      this.hideVocabPopover();
      this.engine.startNewCampaign(false);
    });

    // Global delegation for dotted vocabulary terms
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      const vocabEl = target?.closest<HTMLElement>('[data-vocab]');
      if (vocabEl) {
        e.stopPropagation();
        const key = vocabEl.dataset.vocab!;
        this.showVocabPopover(key, vocabEl);
        return;
      }
      if (
        !this.vocabPopover.classList.contains('hidden') &&
        !this.vocabPopover.contains(target)
      ) {
        this.hideVocabPopover();
      }
    });

    // Keyboard shortcuts for tutorial, concept wizards, ambush timing, and map staging
    window.addEventListener('keydown', (e) => {
      const snap = this.engine.getSnapshot();
      if (snap.screen !== 'playing') return;

      if (snap.ambushModalOpen && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        this.triggerAmbushStrike();
        return;
      }
      if (snap.tutorialActive) {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          this.engine.advanceTutorial();
        } else if (e.code === 'Escape') {
          e.preventDefault();
          this.engine.skipTutorial();
        }
        return;
      }
      if (snap.activeWizardId && (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape')) {
        e.preventDefault();
        this.engine.dismissWizard();
        return;
      }
      if (!this.glossaryModal.classList.contains('hidden') && e.code === 'Escape') {
        e.preventDefault();
        this.closeGlossary();
        return;
      }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        if (this.engine.canPerformAction('march').allowed) {
          this.engine.performAction('march');
        } else if (this.engine.canPerformAction('ambush').allowed) {
          this.engine.performAction('ambush');
        }
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        this.engine.selectNode(Math.max(0, snap.selectedNodeIndex - 1));
      }
    });
  }

  private syncHudVisibility(snap: CampaignSnapshot): void {
    const glossaryOpen = !this.glossaryModal.classList.contains('hidden');
    const modalBlocking =
      snap.screen !== 'playing' ||
      snap.tutorialActive ||
      Boolean(snap.activeWizardId) ||
      snap.ambushModalOpen ||
      glossaryOpen;

    this.topHud.classList.toggle('hidden', modalBlocking);
    this.bottomHud.classList.toggle('hidden', modalBlocking);
    if (modalBlocking) {
      this.eventBanner.classList.add('hidden');
    }
  }

  public render(snap: CampaignSnapshot): void {
    const isTitle = snap.screen === 'title';
    this.titleOverlay.classList.toggle('hidden', !isTitle);

    if (isTitle) {
      this.syncHudVisibility(snap);
      this.wizardModal.classList.add('hidden');
      this.ambushModal.classList.add('hidden');
      this.debriefModal.classList.add('hidden');
      this.stopAmbushLoop();
      return;
    }

    this.renderResourceStrip(snap);
    this.renderTimeline(snap);
    this.renderCommandPanel(snap);
    this.renderEventBanner(snap);
    this.renderModals(snap);
    this.syncHudVisibility(snap);
  }

  private renderResourceStrip(snap: CampaignSnapshot): void {
    const neutralityStatus =
      snap.neutrality >= 70
        ? 'Allied Trade'
        : snap.neutrality >= 45
          ? 'Neutral'
          : snap.neutrality >= 30
            ? 'Tense'
            : 'Hostile!';

    const forageClass = snap.forage <= 25 ? 'danger' : snap.forage <= 45 ? 'warn' : '';
    const readyClass = snap.readiness <= 25 ? 'danger' : snap.readiness <= 45 ? 'warn' : '';
    const neutClass = snap.neutrality < 35 ? 'danger' : snap.neutrality < 50 ? 'warn' : '';
    const mongolClass = snap.mongolPhasesAway <= 2 ? 'danger' : snap.mongolPhasesAway <= 4 ? 'warn' : '';

    this.resourceStrip.innerHTML = `
      <div class="stat-pill ${forageClass}" data-vocab="forage" tabindex="0">
        <div class="stat-label"><span class="vocab-term" data-vocab="forage">Forage / Pasture</span><span>?</span></div>
        <div class="stat-value-row">
          <span class="stat-value">${snap.forage}</span>
          <span class="stat-sub">/ 100</span>
        </div>
        <div class="stat-bar"><div class="stat-bar-fill fill-forage" style="width:${snap.forage}%"></div></div>
      </div>

      <div class="stat-pill ${readyClass}" data-vocab="readiness" tabindex="0">
        <div class="stat-label"><span class="vocab-term" data-vocab="readiness">Cavalry Ready</span><span>?</span></div>
        <div class="stat-value-row">
          <span class="stat-value">${snap.readiness}</span>
          <span class="stat-sub">/ 100</span>
        </div>
        <div class="stat-bar"><div class="stat-bar-fill fill-readiness" style="width:${snap.readiness}%"></div></div>
      </div>

      <div class="stat-pill ${neutClass}" data-vocab="neutrality" tabindex="0">
        <div class="stat-label"><span class="vocab-term" data-vocab="neutrality">Neutrality</span><span>?</span></div>
        <div class="stat-value-row">
          <span class="stat-value">${snap.neutrality}</span>
          <span class="stat-sub">${neutralityStatus}</span>
        </div>
        <div class="stat-bar"><div class="stat-bar-fill fill-neutrality" style="width:${snap.neutrality}%"></div></div>
      </div>

      <div class="stat-pill ${mongolClass}" data-vocab="vanguard" tabindex="0">
        <div class="stat-label"><span class="vocab-term" data-vocab="vanguard">Mongol ETA</span><span>?</span></div>
        <div class="stat-value-row">
          <span class="stat-value">${snap.mongolPhasesAway} ph</span>
          <span class="stat-sub">${snap.garrisonsRemaining} Garrisons</span>
        </div>
        <div class="stat-bar"><div class="stat-bar-fill fill-mongol" style="width:${Math.round(((7 - snap.mongolPhasesAway) / 7) * 100)}%"></div></div>
      </div>
    `;
  }

  private renderTimeline(snap: CampaignSnapshot): void {
    const inspected = TIMELINE_PHASES[Math.min(snap.inspectedPhase, TIMELINE_PHASES.length) - 1];
    const logForPhase = snap.phaseLogs
      .filter((l) => l.phase === snap.inspectedPhase)
      .map((l) => l.actionSummary)
      .pop();

    const pipsHtml = TIMELINE_PHASES.map((p) => {
      const cls = [
        'phase-pip',
        p.phase < snap.phase ? 'past' : '',
        p.phase === snap.phase ? 'current' : '',
        p.phase === snap.inspectedPhase ? 'selected' : '',
        p.phase === 7 ? 'mongol-mark' : '',
      ]
        .filter(Boolean)
        .join(' ');
      return `
        <button class="${cls}" type="button" data-phase="${p.phase}" aria-label="Phase ${p.phase}: ${p.title}">
          <span>P${p.phase}</span>
          <span style="font-size:10px;opacity:0.85;">${p.dateLabel}</span>
        </button>
      `;
    }).join('');

    this.timelinePanel.innerHTML = `
      <div class="panel-header">
        <h2 class="panel-title">Campaign Timeline (1260)</h2>
        <span class="phase-badge">Phase ${Math.min(snap.phase, snap.maxPhases)} / ${snap.maxPhases}</span>
      </div>
      <div class="timeline-track">${pipsHtml}</div>
      <p class="timeline-note">
        <strong>${inspected.dateLabel} — ${inspected.title}:</strong>
        ${logForPhase ? logForPhase : inspected.summary}
      </p>
    `;

    this.timelinePanel.querySelectorAll<HTMLButtonElement>('[data-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.engine.inspectPhase(Number(btn.dataset.phase));
      });
    });
  }

  private renderCommandPanel(snap: CampaignSnapshot): void {
    const activeNode = ROUTE_NODES[snap.currentNodeIndex];
    const selectedNode = ROUTE_NODES[snap.selectedNodeIndex];
    const isViewingOtherNode = snap.selectedNodeIndex !== snap.currentNodeIndex;
    const atFinalNode = snap.currentNodeIndex === ROUTE_NODES.length - 1;

    const pastureTone =
      selectedNode.pastureCapacity >= 70
        ? 'good'
        : selectedNode.pastureCapacity >= 50
          ? 'warn'
          : 'danger';

    const garrisoned = snap.garrisonedNodes.includes(selectedNode.id);
    const treatyChip = selectedNode.hasTreatyCheckpoint
      ? `<span class="meta-chip ${garrisoned ? 'good' : 'warn'}">${
          garrisoned ? 'Garrison Guarded' : 'Treaty Checkpoint'
        }</span>`
      : '';

    const actions: Array<{
      id: ActionId;
      title: string;
      sub: string;
      cls?: string;
    }> = atFinalNode
      ? [
          {
            id: 'ambush',
            title: 'Launch Ain Jalut Ambush!',
            sub: 'Spring Baibars’ Feigned Retreat & Qutuz’s main charge',
            cls: 'ambush-btn',
          },
          {
            id: 'rest',
            title: 'Graze & Stage',
            sub: '+18 Forage, +18 Ready (if time allows)',
          },
          {
            id: 'negotiate',
            title: 'Coastal Envoys',
            sub: '+24 Neutrality, -6 Forage',
          },
        ]
      : [
          {
            id: 'march',
            title: `Advance to ${ROUTE_NODES[snap.currentNodeIndex + 1].shortName}`,
            sub: 'Steady pace (-Forage, -6 Ready)',
            cls: 'primary',
          },
          {
            id: 'rapid_march',
            title: 'Force Rapid March',
            sub: '+1 Phase Lead (-22 Forage, -15 Ready)',
          },
          {
            id: 'negotiate',
            title: 'Negotiate Treaty',
            sub: '+24 Neutrality, -6 Forage',
          },
          {
            id: 'trade',
            title: 'Trade Concessions',
            sub: '+24 Forage, +10 Ready, +8 Neut',
          },
          {
            id: 'garrison',
            title: 'Station Garrison',
            sub: `Free action • Flank shield (${snap.garrisonsRemaining} left)`,
          },
          {
            id: 'rest',
            title: 'Graze & Rest',
            sub:
              activeNode.pastureCapacity >= 65
                ? '+Forage & +18 Ready'
                : 'Warning: Arid desert drains Forage!',
          },
        ];

    const buttonsHtml = actions
      .map((act) => {
        const check = this.engine.canPerformAction(act.id);
        return `
          <button
            class="action-btn ${act.cls ?? ''}"
            type="button"
            data-action="${act.id}"
            ${check.allowed ? '' : 'disabled'}
            title="${check.reason ?? act.sub}"
          >
            <span class="action-title">${act.title}</span>
            <span class="action-sub">${check.allowed ? act.sub : check.reason}</span>
          </button>
        `;
      })
      .join('');

    this.commandPanel.innerHTML = `
      <div class="panel-header">
        <h2 class="panel-title">${selectedNode.name}</h2>
        ${
          isViewingOtherNode
            ? `<button class="phase-badge" id="btn-focus-army" type="button" style="border:none;cursor:pointer;">Army at ${activeNode.shortName}</button>`
            : `<span class="phase-badge">Army Staging Here</span>`
        }
      </div>
      <div class="node-meta">
        <span class="meta-chip ${pastureTone}" data-vocab="forage">${selectedNode.pastureCapacity}% ${selectedNode.pastureLabel}</span>
        ${treatyChip}
        <span class="vocab-term" data-vocab="logistics">Logistics Tip</span>
      </div>
      <div class="action-grid">${buttonsHtml}</div>
    `;

    this.commandPanel.querySelectorAll<HTMLButtonElement>('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.hideVocabPopover();
        this.engine.performAction(btn.dataset.action as ActionId);
      });
    });

    const focusBtn = this.commandPanel.querySelector<HTMLButtonElement>('#btn-focus-army');
    focusBtn?.addEventListener('click', () => {
      this.engine.selectNode(snap.currentNodeIndex);
    });
  }

  private renderEventBanner(snap: CampaignSnapshot): void {
    if (!snap.lastEventBanner || snap.lastEventBanner === this.lastBannerText) return;
    this.lastBannerText = snap.lastEventBanner;
    this.eventBanner.textContent = snap.lastEventBanner;
    this.eventBanner.classList.remove('hidden');

    if (this.bannerTimer !== null) {
      window.clearTimeout(this.bannerTimer);
    }
    this.bannerTimer = window.setTimeout(() => {
      this.eventBanner.classList.add('hidden');
    }, 4500);
  }

  private renderModals(snap: CampaignSnapshot): void {
    // 1. Tutorial or Concept Wizard
    if (snap.tutorialActive) {
      const step = TUTORIAL_STEPS[snap.tutorialStep];
      const isLast = snap.tutorialStep === TUTORIAL_STEPS.length - 1;
      this.wizardCard.innerHTML = `
        <p class="modal-eyebrow">${step.eyebrow}</p>
        <h2 class="modal-title">${step.title}</h2>
        <p class="modal-body">${step.body}</p>
        <div class="real-world-box">
          <strong>${step.realWorldTitle}</strong>
          ${step.realWorldBody}
        </div>
        <div class="btn-row">
          <button class="secondary-btn" id="btn-tut-skip" type="button">Skip Tutorial</button>
          <button class="cta-btn" id="btn-tut-next" type="button">${isLast ? 'Start Planning' : 'Next Step'}</button>
        </div>
      `;
      this.wizardModal.classList.remove('hidden');
      this.wizardCard.querySelector('#btn-tut-skip')?.addEventListener('click', () => {
        this.engine.skipTutorial();
      });
      this.wizardCard.querySelector('#btn-tut-next')?.addEventListener('click', () => {
        this.engine.advanceTutorial();
      });
    } else if (snap.activeWizardId && CONCEPT_WIZARDS[snap.activeWizardId]) {
      const wiz = CONCEPT_WIZARDS[snap.activeWizardId];
      this.wizardCard.innerHTML = `
        <p class="modal-eyebrow">${wiz.eyebrow}</p>
        <h2 class="modal-title">${wiz.title}</h2>
        <p class="modal-body">${wiz.body}</p>
        <div class="real-world-box">
          <strong>${wiz.realWorldTitle}</strong>
          ${wiz.realWorldBody}
        </div>
        <div class="btn-row">
          <button class="cta-btn" id="btn-wiz-ok" type="button">Got It</button>
        </div>
      `;
      this.wizardModal.classList.remove('hidden');
      this.wizardCard.querySelector('#btn-wiz-ok')?.addEventListener('click', () => {
        this.engine.dismissWizard();
      });
    } else {
      this.wizardModal.classList.add('hidden');
    }

    // 2. Ain Jalut Ambush Timing Challenge
    if (snap.ambushModalOpen && snap.outcome === 'none') {
      if (this.ambushModal.classList.contains('hidden')) {
        this.openAmbushChallenge(snap);
      }
    } else {
      this.ambushModal.classList.add('hidden');
      this.stopAmbushLoop();
    }

    // 3. Endgame Debriefing
    if (snap.screen === 'gameover' && snap.outcome !== 'none') {
      const isWin = snap.outcome === 'victory';
      const rwTakeaway = isWin
        ? 'You balanced supply bottlenecks, stakeholder diplomacy, and backup risk mitigation—giving your team a strong margin at the decisive moment.'
        : 'Real-world projects face the exact same pressures: scarce bottlenecks, unaddressed stakeholder risks, and tight deadlines. Adjust your staging plan and try again!';

      this.debriefCard.innerHTML = `
        <p class="modal-eyebrow">${isWin ? 'Campaign Accomplished • Sept 3, 1260' : 'Campaign Halted • 1260'}</p>
        <h2 class="modal-title">${snap.outcomeTitle}</h2>
        <p class="modal-body">${snap.outcomeReason}</p>
        <div class="debrief-grid">
          <div class="debrief-stat">
            <span>Campaign Score</span>
            <strong>${snap.score}</strong>
          </div>
          <div class="debrief-stat">
            <span>Logistics Grade</span>
            <strong>${snap.outcomeGrade}</strong>
          </div>
          <div class="debrief-stat">
            <span>Readiness / Forage</span>
            <strong>${snap.readiness} / ${snap.forage}</strong>
          </div>
        </div>
        <div class="real-world-box">
          <strong>Real-World Planning Takeaway</strong>
          ${rwTakeaway}
        </div>
        <div class="btn-row" style="justify-content:center;">
          <button class="cta-btn" id="btn-play-again" type="button">Play Again</button>
        </div>
      `;
      this.debriefModal.classList.remove('hidden');
      this.debriefCard.querySelector('#btn-play-again')?.addEventListener('click', () => {
        this.engine.startNewCampaign(false);
      });
    } else {
      this.debriefModal.classList.add('hidden');
    }
  }

  private openAmbushChallenge(snap: CampaignSnapshot): void {
    // Wider emerald-gold ambush window when Cavalry Readiness & Neutrality are strong!
    const readinessFactor = snap.readiness / 100;
    const flankBonus = snap.neutrality >= 45 || snap.garrisonedNodes.length >= 1 ? 0.08 : 0;
    const zoneWidth = Math.max(0.22, Math.min(0.54, 0.22 + readinessFactor * 0.24 + flankBonus));
    this.ambushZoneStart = 0.5 - zoneWidth / 2;
    this.ambushZoneEnd = 0.5 + zoneWidth / 2;
    this.ambushPos = 0.08;
    this.ambushDir = 1;

    this.ambushCard.innerHTML = `
      <p class="modal-eyebrow">Ain Jalut Valley • Final Tactical Timing</p>
      <h2 class="modal-title">Spring Baibars’ Feigned Retreat!</h2>
      <p class="modal-body">
        Baibars’ <span class="vocab-term" data-vocab="vanguard">vanguard</span> is drawing the Mongol horsemen into the narrow valley.
        Tap <strong>Spring Ambush!</strong> (or press Space) when the marker enters the emerald-gold valley zone!
      </p>
      <div class="ambush-meter-wrap">
        <div class="ambush-track">
          <div class="ambush-zone" style="left:${(this.ambushZoneStart * 100).toFixed(1)}%;width:${(zoneWidth * 100).toFixed(1)}%;"></div>
          <div class="ambush-sweet" style="left:45%;width:10%;"></div>
          <div class="ambush-cursor" id="ambush-cursor" style="left:8%;"></div>
        </div>
        <div class="ambush-legend">
          <span>Too Early</span>
          <span>Qutuz’s Ambush Window (${Math.round(zoneWidth * 100)}% width)</span>
          <span>Too Late</span>
        </div>
      </div>
      <div class="real-world-box">
        <strong>Why Your Staging Matters</strong>
        Your Cavalry Readiness (${snap.readiness}) and Coastal Security (${snap.neutrality}) widened your ambush window to ${Math.round(zoneWidth * 100)}%!
      </div>
      <div class="btn-row" style="justify-content:center;">
        <button class="cta-btn" id="btn-spring-ambush" type="button">Spring Ambush!</button>
      </div>
    `;

    this.ambushModal.classList.remove('hidden');
    this.ambushCard.querySelector('#btn-spring-ambush')?.addEventListener('click', () => {
      this.triggerAmbushStrike();
    });

    this.ambushLastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - this.ambushLastTime) / 1000, 0.05);
      this.ambushLastTime = now;
      this.ambushPos += this.ambushDir * dt * 0.72;
      if (this.ambushPos >= 0.96) {
        this.ambushPos = 0.96;
        this.ambushDir = -1;
      } else if (this.ambushPos <= 0.04) {
        this.ambushPos = 0.04;
        this.ambushDir = 1;
      }
      const cursor = document.getElementById('ambush-cursor');
      if (cursor) {
        cursor.style.left = `${(this.ambushPos * 100).toFixed(1)}%`;
      }
      this.ambushRafId = requestAnimationFrame(tick);
    };
    this.ambushRafId = requestAnimationFrame(tick);
  }

  private triggerAmbushStrike(): void {
    this.stopAmbushLoop();
    // Calculate accuracy: 1.0 at exact center (0.5), >= 0.45 anywhere inside emerald zone, < 0.3 outside
    const halfWidth = (this.ambushZoneEnd - this.ambushZoneStart) / 2;
    const dist = Math.abs(this.ambushPos - 0.5);
    let accuracy: number;
    if (dist <= halfWidth) {
      accuracy = 1 - (dist / Math.max(0.01, halfWidth)) * 0.5;
    } else {
      accuracy = Math.max(0, 0.25 - (dist - halfWidth));
    }
    this.engine.resolveAmbush(accuracy);
  }

  private stopAmbushLoop(): void {
    if (this.ambushRafId !== null) {
      cancelAnimationFrame(this.ambushRafId);
      this.ambushRafId = null;
    }
  }

  private openGlossary(): void {
    const itemsHtml = Object.values(VOCAB_GLOSSARY)
      .map(
        (entry) => `
        <div class="glossary-item">
          <h4>${entry.term}</h4>
          <p>${entry.plainDefinition}</p>
          <p class="rw">${entry.realWorldLink}</p>
        </div>
      `
      )
      .join('');

    this.glossaryCard.innerHTML = `
      <p class="modal-eyebrow">K–12 Campaign Vocabulary</p>
      <h2 class="modal-title">Historical &amp; Strategy Glossary</h2>
      <p class="modal-body">Plain-language definitions connecting the 1260 Mamluk campaign to everyday planning skills.</p>
      <div class="glossary-list">${itemsHtml}</div>
      <div class="btn-row">
        <button class="cta-btn" id="btn-close-glossary" type="button">Close Glossary</button>
      </div>
    `;
    this.glossaryModal.classList.remove('hidden');
    this.syncHudVisibility(this.engine.getSnapshot());
    this.glossaryCard.querySelector('#btn-close-glossary')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.closeGlossary();
    });
  }

  private closeGlossary(): void {
    this.glossaryModal.classList.add('hidden');
    this.syncHudVisibility(this.engine.getSnapshot());
  }

  private showVocabPopover(vocabId: string, anchor: HTMLElement): void {
    const entry = VOCAB_GLOSSARY[vocabId];
    if (!entry) return;
    this.audio.playSfx('click');

    this.vocabPopover.innerHTML = `
      <div class="vocab-pop-title">
        <span>${entry.term}</span>
        <button class="vocab-pop-close" type="button" aria-label="Close definition">&times;</button>
      </div>
      <p class="vocab-pop-def">${entry.plainDefinition}</p>
      <p class="vocab-pop-rw">${entry.realWorldLink}</p>
    `;
    this.vocabPopover.classList.remove('hidden');

    this.vocabPopover
      .querySelector('.vocab-pop-close')
      ?.addEventListener('click', () => this.hideVocabPopover());

    const rect = anchor.getBoundingClientRect();
    const popW = Math.min(320, window.innerWidth * 0.88);
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
    const top =
      rect.bottom + 150 < window.innerHeight
        ? rect.bottom + 8
        : Math.max(12, rect.top - 160);

    this.vocabPopover.style.left = `${Math.round(left)}px`;
    this.vocabPopover.style.top = `${Math.round(top)}px`;
  }

  private hideVocabPopover(): void {
    this.vocabPopover.classList.add('hidden');
  }
}
