import { GLOSSARY, termLink } from '../data/glossary';
import {
  MAP_EDGES,
  MISSIONS,
  PORTER_MAX_LOAD_KG,
  REAL_WORLD_CONNECTIONS,
  TERRAIN_SPECS,
  TUTORIAL_STEPS,
} from '../data/petenMap';
import {
  evaluateRoute,
  findEdgeBetween,
  getEffectiveTerrain,
  getNeighbors,
  getNodeById,
} from '../sim/logistics';
import type { GameAudio } from '../audio';
import type { MapScene } from '../scenes/MapScene';
import type { MissionConfig, RouteEvaluation, SaveProgress, ScreenMode } from '../types';

export interface HudCallbacks {
  onStateChange: () => void;
  onSaveProgress: () => void;
}

export class HudController {
  private scene: MapScene;
  private audio: GameAudio;
  private progress: SaveProgress;
  private callbacks: HudCallbacks;

  public screen: ScreenMode = 'title';
  public currentMission: MissionConfig = MISSIONS[0];
  public path: string[] = ['calakmul'];
  public stagingPosts = new Set<string>(['calakmul']);
  public pavedEdges = new Set<string>();
  public selectedNodeId: string | null = null;
  public score = 0;

  private tutorialIndex = -1; // 0..2 while active
  private activeDrawer: 'none' | 'manifest' | 'relay' | 'glossary' | 'missions' | 'realworld' =
    'none';
  private toastTimer: number | null = null;

  // DOM Elements
  private elTitleOverlay!: HTMLElement;
  private elHudRoot!: HTMLElement;
  private elMissionCode!: HTMLElement;
  private elMissionTitle!: HTMLElement;
  private elMissionObjective!: HTMLElement;
  private elBudgetBadges!: HTMLElement;
  private elMuteBtn!: HTMLButtonElement;
  private elRouteBar!: HTMLElement;
  private elRouteSummary!: HTMLElement;
  private elDispatchBtn!: HTMLButtonElement;
  private elResetBtn!: HTMLButtonElement;
  private elNodeCard!: HTMLElement;
  private elTutorialCard!: HTMLElement;
  private elModalBackdrop!: HTMLElement;
  private elModalContent!: HTMLElement;
  private elGlossaryPopover!: HTMLElement;
  private elToast!: HTMLElement;
  private elToolsRow!: HTMLElement;

  constructor(
    scene: MapScene,
    audio: GameAudio,
    progress: SaveProgress,
    callbacks: HudCallbacks,
  ) {
    this.scene = scene;
    this.audio = audio;
    this.progress = progress;
    this.callbacks = callbacks;

    this.cacheDom();
    this.bindDomEvents();
    this.bindSceneEvents();

    const startMission =
      MISSIONS.find((m) => m.id === progress.currentMissionId) ?? MISSIONS[0];
    this.loadMission(startMission.id, false);
    this.updateMuteLabel();
  }

  private cacheDom(): void {
    const req = <T extends HTMLElement>(id: string): T => {
      const el = document.getElementById(id);
      if (!el) throw new Error(`Missing DOM element #${id}`);
      return el as T;
    };
    this.elTitleOverlay = req('title-overlay');
    this.elHudRoot = req('hud-root');
    this.elMissionCode = req('hud-mission-code');
    this.elMissionTitle = req('hud-mission-title');
    this.elMissionObjective = req('hud-mission-objective');
    this.elBudgetBadges = req('hud-budget-badges');
    this.elMuteBtn = req<HTMLButtonElement>('btn-mute');
    this.elRouteBar = req('route-bar');
    this.elRouteSummary = req('route-summary');
    this.elDispatchBtn = req<HTMLButtonElement>('btn-dispatch');
    this.elResetBtn = req<HTMLButtonElement>('btn-reset');
    this.elNodeCard = req('node-inspector');
    this.elTutorialCard = req('tutorial-card');
    this.elModalBackdrop = req('modal-backdrop');
    this.elModalContent = req('modal-content');
    this.elGlossaryPopover = req('glossary-popover');
    this.elToast = req('toast-banner');
    this.elToolsRow = req('tools-row');
  }

  private bindDomEvents(): void {
    // Title screen Start CTA
    const startBtn = document.getElementById('btn-start');
    startBtn?.addEventListener('click', () => this.startGame());

    // Mute toggle
    this.elMuteBtn.addEventListener('click', () => {
      this.audio.toggleMute();
      this.updateMuteLabel();
    });

    // Reset route
    this.elResetBtn.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.resetCurrentMissionState();
    });

    // Dispatch Porters
    this.elDispatchBtn.addEventListener('click', () => {
      this.handleDispatch();
    });

    // Top-right tool buttons
    document.getElementById('btn-missions')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.openMissionsModal();
    });
    document.getElementById('btn-glossary')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.openGlossaryModal();
    });
    document.getElementById('btn-manifest')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.openManifestModal();
    });
    document.getElementById('btn-relay')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.openRelayModal();
    });
    document.getElementById('btn-realworld')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.openRealWorldModal();
    });

    // Global delegated click handler for inline glossary terms!
    document.addEventListener('click', (ev) => {
      const target = ev.target as HTMLElement | null;
      const termBtn = target?.closest?.('.glossary-term') as HTMLElement | null;
      if (termBtn) {
        ev.stopPropagation();
        const key = termBtn.dataset.term;
        if (key && GLOSSARY[key]) {
          this.audio.playSfx('click');
          this.showGlossaryPopover(key);
        }
        return;
      }

      if (
        !this.elGlossaryPopover.classList.contains('hidden') &&
        !target?.closest?.('#glossary-popover')
      ) {
        this.elGlossaryPopover.classList.add('hidden');
      }
    });

    // Close modal when clicking backdrop outside card
    this.elModalBackdrop.addEventListener('click', (ev) => {
      if (ev.target === this.elModalBackdrop) {
        this.closeModal();
      }
    });
  }

  private bindSceneEvents(): void {
    this.scene.bus.on('nodeClicked', (nodeId) => this.handleNodeClick(nodeId));
    this.scene.bus.on('edgeClicked', (edgeId) => this.handleEdgeClick(edgeId));
    this.scene.bus.on('porterStep', () => {
      this.audio.playSfx('step', { volume: 0.4, jitter: 0.14 });
    });
    this.scene.bus.on('dispatchComplete', (evaluation) => {
      this.handleDispatchComplete(evaluation);
    });
  }

  public startGame(): void {
    this.audio.unlockAndStart();
    this.audio.playSfx('dispatch');
    this.screen = 'playing';
    this.elTitleOverlay.classList.add('hidden');
    this.elHudRoot.classList.remove('hidden');

    if (!this.progress.tutorialDone && this.currentMission.id === 1) {
      this.tutorialIndex = 0;
      this.renderTutorial();
    } else {
      this.maybeShowConceptWizard(this.currentMission);
    }

    this.syncMap();
    this.renderHud();
    this.callbacks.onStateChange();
  }

  public loadMission(missionId: number, showWizard = true): void {
    const mission = MISSIONS.find((m) => m.id === missionId) ?? MISSIONS[0];
    this.currentMission = mission;
    this.progress.currentMissionId = mission.id;
    this.resetCurrentMissionState(false);

    if (mission.id !== 1 || !showWizard) {
      this.tutorialIndex = -1;
      this.elTutorialCard.classList.add('hidden');
    }

    if (showWizard && this.screen === 'playing') {
      if (mission.id === 1 && !this.progress.tutorialDone) {
        this.tutorialIndex = 0;
        this.renderTutorial();
      } else {
        this.tutorialIndex = -1;
        this.elTutorialCard.classList.add('hidden');
        this.maybeShowConceptWizard(mission);
      }
    }

    this.syncMap();
    this.renderHud();
    this.callbacks.onSaveProgress();
    this.callbacks.onStateChange();
  }

  private resetCurrentMissionState(redraw = true): void {
    this.path = [this.currentMission.originId];
    this.stagingPosts = new Set<string>([this.currentMission.originId]);
    this.pavedEdges = new Set<string>();
    this.selectedNodeId = null;
    this.elNodeCard.classList.add('hidden');
    if (redraw) {
      this.syncMap();
      this.renderHud();
      this.callbacks.onStateChange();
    }
  }

  private handleNodeClick(nodeId: string): void {
    if (this.screen !== 'playing' || this.scene.isDispatching()) return;
    if (!this.currentMission.unlockedNodes.includes(nodeId)) return;

    this.selectedNodeId = nodeId;
    const lastId = this.path[this.path.length - 1];

    if (nodeId === lastId && this.path.length > 1) {
      // Clicking the tip of the route opens inspector without removing it
      this.audio.playSfx('click');
    } else if (this.path.includes(nodeId)) {
      // Clicking an earlier waypoint trims the route back to that node
      const idx = this.path.indexOf(nodeId);
      this.path = this.path.slice(0, idx + 1);
      this.audio.playSfx('click');
    } else {
      // Check if directly adjacent to the current route tip
      const edge = findEdgeBetween(lastId, nodeId);
      if (edge) {
        this.path.push(nodeId);
        this.audio.playSfx('waypoint');
        if (this.tutorialIndex === 2 && nodeId === 'naachtun') {
          this.showToast('Route connected to Naachtun! Now press Dispatch Porters.');
        }
      } else {
        // Not adjacent to tip — inspect the node and guide the player
        this.audio.playSfx('click');
        const lastName = getNodeById(lastId)?.name ?? lastId;
        const clickedName = getNodeById(nodeId)?.name ?? nodeId;
        this.showToast(
          `${clickedName} is not directly connected to ${lastName}. Tap an adjacent glowing settlement first!`,
        );
      }
    }

    this.syncMap();
    this.renderHud();
    this.renderNodeInspector(nodeId);
    this.callbacks.onStateChange();
  }

  private handleEdgeClick(edgeId: string): void {
    if (this.screen !== 'playing' || this.scene.isDispatching()) return;
    const edge = MAP_EDGES.find((e) => e.id === edgeId);
    if (!edge) return;

    const terrain = getEffectiveTerrain(edge, this.pavedEdges);
    const fromName = getNodeById(edge.from)?.name ?? edge.from;
    const toName = getNodeById(edge.to)?.name ?? edge.to;

    if (!this.currentMission.unlockedTools.sacbeUpgrade) {
      this.audio.playSfx('click');
      this.showToast(
        `${fromName} ↔ ${toName}: ${edge.distanceKm} km ${TERRAIN_SPECS[terrain].label} (${TERRAIN_SPECS[terrain].kcalPerKmRoundTrip.toLocaleString()} kcal/km).`,
      );
      return;
    }

    if (!edge.upgradableToSacbe) {
      this.audio.playSfx('click');
      this.showToast(`${fromName} ↔ ${toName} is already an ancient paved Sacbe!`);
      return;
    }

    // Toggle Sacbe paving on this edge
    if (this.pavedEdges.has(edge.id)) {
      this.pavedEdges.delete(edge.id);
      this.audio.playSfx('click');
      this.showToast(`Removed Sacbe paving from ${fromName} ↔ ${toName}. Grant refunded.`);
    } else {
      const remaining = this.currentMission.sacbeBudget - this.pavedEdges.size;
      if (remaining <= 0) {
        this.audio.playSfx('fail');
        this.showToast(
          'No Sacbe Grants left! Tap an already-paved trail to refund its grant, or press Reset.',
        );
        return;
      }
      this.pavedEdges.add(edge.id);
      this.audio.playSfx('sacbe');
      this.showToast(
        `Paved ${fromName} ↔ ${toName} into a white limestone Sacbe! Caloric burn dropped to 1,500 kcal/km.`,
      );
    }

    this.syncMap();
    this.renderHud();
    this.callbacks.onStateChange();
  }

  private toggleStagingPost(nodeId: string): void {
    if (!this.currentMission.unlockedTools.stagingPosts) return;
    const node = getNodeById(nodeId);
    if (!node || node.kind !== 'settlement') return;

    if (this.stagingPosts.has(nodeId)) {
      this.stagingPosts.delete(nodeId);
      this.audio.playSfx('click');
      this.showToast(`Closed staging post at ${node.name}. Tribute Seal refunded.`);
    } else {
      const usedSeals = this.stagingPosts.size - 1; // excluding Calakmul
      if (usedSeals >= this.currentMission.tributeBudget) {
        this.audio.playSfx('fail');
        this.showToast(
          'All Tribute Seals are in use! Close another staging post first to reassign it.',
        );
        return;
      }
      this.stagingPosts.add(nodeId);
      this.audio.playSfx('staging');
      this.showToast(
        `Ally-Staging Post established at ${node.name}! New concentric porter-range rings unlocked.`,
      );
    }

    this.syncMap();
    this.renderHud();
    this.renderNodeInspector(nodeId);
    this.callbacks.onStateChange();
  }

  private handleDispatch(): void {
    if (this.scene.isDispatching()) return;
    const evaluation = evaluateRoute(
      this.path,
      this.stagingPosts,
      this.pavedEdges,
      this.currentMission,
    );

    if (this.path.length < 2) {
      this.audio.playSfx('fail');
      this.showToast('Tap at least one connected settlement on the map before dispatching!');
      return;
    }

    this.audio.playSfx('dispatch');
    this.elNodeCard.classList.add('hidden');
    this.elDispatchBtn.disabled = true;
    this.elDispatchBtn.textContent = 'Marching...';
    this.scene.startPorterDispatch(evaluation);
    this.callbacks.onStateChange();
  }

  private handleDispatchComplete(evaluation: RouteEvaluation): void {
    this.elDispatchBtn.disabled = false;
    this.elDispatchBtn.textContent = 'Dispatch Porters';

    if (evaluation.meetsMissionGoal) {
      this.audio.playSfx('success');
      if (!this.progress.completedMissions.includes(this.currentMission.id)) {
        this.progress.completedMissions.push(this.currentMission.id);
      }
      const prevBest = this.progress.bestPortersByMission[String(this.currentMission.id)];
      if (!prevBest || evaluation.totalPortersRequired < prevBest) {
        this.progress.bestPortersByMission[String(this.currentMission.id)] =
          evaluation.totalPortersRequired;
      }
      if (this.currentMission.id === 1 && !this.progress.tutorialDone) {
        this.progress.tutorialDone = true;
        this.tutorialIndex = -1;
        this.elTutorialCard.classList.add('hidden');
      }
      this.score = this.progress.completedMissions.length * 250 + Math.max(0, 100 - evaluation.totalPortersRequired * 2);
      this.callbacks.onSaveProgress();
      this.openMissionSuccessModal(evaluation);
    } else {
      this.audio.playSfx('fail');
      this.openDispatchFeedbackModal(evaluation);
    }

    this.renderHud();
    this.callbacks.onStateChange();
  }

  private syncMap(): void {
    const tutHighlight =
      this.tutorialIndex >= 0 && this.tutorialIndex < TUTORIAL_STEPS.length
        ? (TUTORIAL_STEPS[this.tutorialIndex].highlightNodeId ?? null)
        : null;

    this.scene.syncState({
      mission: this.currentMission,
      path: this.path,
      stagingPosts: this.stagingPosts,
      pavedEdges: this.pavedEdges,
      selectedNodeId: this.selectedNodeId,
      tutorialHighlightNodeId: tutHighlight,
    });
  }

  private renderHud(): void {
    const m = this.currentMission;
    const evaluation = evaluateRoute(this.path, this.stagingPosts, this.pavedEdges, m);

    this.elMissionCode.textContent = m.code;
    this.elMissionTitle.textContent = m.title;
    this.elMissionObjective.innerHTML = m.briefingHtml;

    // Budget badges
    const sealsLeft = Math.max(0, m.tributeBudget - (this.stagingPosts.size - 1));
    const sacbeLeft = Math.max(0, m.sacbeBudget - this.pavedEdges.size);
    const badges: string[] = [];
    badges.push(
      `<span class="badge badge-goal">Goal: ${m.targetDeliveryKg} kg (≤${m.maxTotalPorters} porters)</span>`,
    );
    if (m.unlockedTools.sacbeUpgrade) {
      badges.push(`<span class="badge badge-sacbe">Sacbe Grants: ${sacbeLeft}/${m.sacbeBudget}</span>`);
    }
    if (m.unlockedTools.stagingPosts) {
      badges.push(`<span class="badge badge-ally">Tribute Seals: ${sealsLeft}/${m.tributeBudget}</span>`);
    }
    this.elBudgetBadges.innerHTML = badges.join('');

    // Show/hide evolving logistics tool buttons
    const btnManifest = document.getElementById('btn-manifest');
    const btnRelay = document.getElementById('btn-relay');
    const btnRealWorld = document.getElementById('btn-realworld');
    btnManifest?.classList.toggle('hidden', !m.unlockedTools.manifest);
    btnRelay?.classList.toggle('hidden', !m.unlockedTools.bottleneckInspector);
    btnRealWorld?.classList.toggle(
      'hidden',
      !this.progress.completedMissions.includes(4) && m.id < 4,
    );
    this.elToolsRow.classList.remove('hidden');

    // Bottom Route Telemetry Bar
    const pathNames = this.path.map((id) => getNodeById(id)?.name ?? id).join(' → ');
    if (this.path.length < 2) {
      this.elRouteSummary.innerHTML = `
        <div class="route-path"><strong>Route:</strong> ${pathNames} <span class="muted">(Tap an adjacent settlement to extend)</span></div>
        <div class="route-metrics">
          <span>Pack: <strong>${PORTER_MAX_LOAD_KG} kg</strong> maize</span>
          <span>•</span>
          <span>Tap ${termLink('operational_reach', 'range rings')} & terms for plain-English definitions</span>
        </div>
      `;
    } else {
      const statusCls = evaluation.meetsMissionGoal
        ? 'status-ok'
        : evaluation.feasible
          ? 'status-warn'
          : 'status-bad';
      const statusLabel = evaluation.meetsMissionGoal
        ? 'Goal Ready'
        : evaluation.feasible
          ? evaluation.reachedTarget
            ? 'Over Budget'
            : 'In Progress'
          : 'Out of Reach';

      this.elRouteSummary.innerHTML = `
        <div class="route-path">
          <strong>Route:</strong> ${pathNames}
          <span class="pill ${statusCls}">${statusLabel}</span>
        </div>
        <div class="route-metrics">
          <span>Dist: <strong>${evaluation.totalDistanceKm} km</strong></span>
          <span>Legs: <strong>${evaluation.legs.length}</strong></span>
          <span>Final Net/Porter: <strong>${evaluation.netPerPorterFinalLegKg.toFixed(1)} kg</strong></span>
          <span>Porters Needed: <strong>${evaluation.feasible ? evaluation.totalPortersRequired : '∞'}</strong> / ${m.maxTotalPorters}</span>
        </div>
      `;
    }

    this.elDispatchBtn.disabled = this.path.length < 2 || this.scene.isDispatching();
  }

  private renderNodeInspector(nodeId: string): void {
    const node = getNodeById(nodeId);
    if (!node) {
      this.elNodeCard.classList.add('hidden');
      return;
    }

    const isStaging = this.stagingPosts.has(nodeId);
    const canStage =
      this.currentMission.unlockedTools.stagingPosts && node.kind === 'settlement';

    // List adjacent edges for quick Sacbe upgrade right inside inspector too!
    const neighbors = getNeighbors(nodeId, this.currentMission.unlockedNodes);
    const edgeButtonsHtml = this.currentMission.unlockedTools.sacbeUpgrade
      ? neighbors
          .map((nid) => {
            const e = findEdgeBetween(nodeId, nid);
            if (!e) return '';
            const t = getEffectiveTerrain(e, this.pavedEdges);
            const otherName = getNodeById(nid)?.name ?? nid;
            if (!e.upgradableToSacbe) {
              return `<div class="edge-mini">Road to ${otherName} (${e.distanceKm} km): <strong>Ancient Sacbe</strong></div>`;
            }
            const isPaved = this.pavedEdges.has(e.id);
            return `
              <button type="button" class="btn btn-sm ${isPaved ? 'btn-secondary' : 'btn-sacbe'}" data-pave-edge="${e.id}">
                ${isPaved ? `Refund Sacbe (${otherName})` : `Pave Sacbe → ${otherName} (${e.distanceKm} km ${TERRAIN_SPECS[t].shortLabel})`}
              </button>
            `;
          })
          .join('')
      : '';

    this.elNodeCard.innerHTML = `
      <div class="card-header">
        <div>
          <div class="card-kicker">${node.mayaTitle}</div>
          <h3 class="card-title">${node.name}</h3>
        </div>
        <button type="button" class="btn-icon" id="btn-close-inspector" aria-label="Close">✕</button>
      </div>
      <p class="card-body">${node.description}</p>
      <div class="card-actions">
        ${
          canStage
            ? `<button type="button" class="btn ${isStaging ? 'btn-secondary' : 'btn-primary'}" id="btn-toggle-staging">
                ${isStaging ? 'Close Ally-Staging Post (Refund Seal)' : 'Establish Ally-Staging Post (1 Seal)'}
              </button>`
            : ''
        }
        ${edgeButtonsHtml}
      </div>
    `;

    this.elNodeCard.classList.remove('hidden');

    document.getElementById('btn-close-inspector')?.addEventListener('click', () => {
      this.elNodeCard.classList.add('hidden');
      this.selectedNodeId = null;
      this.syncMap();
    });

    document.getElementById('btn-toggle-staging')?.addEventListener('click', () => {
      this.toggleStagingPost(nodeId);
    });

    this.elNodeCard.querySelectorAll<HTMLButtonElement>('[data-pave-edge]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const edgeId = btn.dataset.paveEdge;
        if (edgeId) {
          this.handleEdgeClick(edgeId);
          this.renderNodeInspector(nodeId);
        }
      });
    });
  }

  private renderTutorial(): void {
    if (this.tutorialIndex < 0 || this.tutorialIndex >= TUTORIAL_STEPS.length) {
      this.elTutorialCard.classList.add('hidden');
      this.syncMap();
      return;
    }

    const step = TUTORIAL_STEPS[this.tutorialIndex];
    const isLast = this.tutorialIndex === TUTORIAL_STEPS.length - 1;

    this.elTutorialCard.innerHTML = `
      <div class="tut-kicker">INTERACTIVE TUTORIAL • STEP ${this.tutorialIndex + 1} OF ${TUTORIAL_STEPS.length}</div>
      <h3 class="tut-title">${step.title}</h3>
      <p class="tut-body">${step.bodyHtml}</p>
      <div class="tut-footer">
        <span class="tut-hint">${step.hint}</span>
        <div class="tut-btns">
          <button type="button" class="btn btn-sm btn-secondary" id="btn-tut-skip">Skip</button>
          <button type="button" class="btn btn-sm btn-primary" id="btn-tut-next">${isLast ? 'Got It!' : 'Next →'}</button>
        </div>
      </div>
    `;
    this.elTutorialCard.classList.remove('hidden');

    document.getElementById('btn-tut-skip')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.progress.tutorialDone = true;
      this.tutorialIndex = -1;
      this.elTutorialCard.classList.add('hidden');
      this.callbacks.onSaveProgress();
      this.syncMap();
    });

    document.getElementById('btn-tut-next')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      if (isLast) {
        this.progress.tutorialDone = true;
        this.tutorialIndex = -1;
        this.elTutorialCard.classList.add('hidden');
        this.callbacks.onSaveProgress();
      } else {
        this.tutorialIndex++;
        this.renderTutorial();
      }
      this.syncMap();
    });

    this.syncMap();
  }

  private maybeShowConceptWizard(mission: MissionConfig): void {
    const wiz = mission.conceptWizard;
    if (this.progress.seenConcepts.includes(wiz.id)) return;
    this.progress.seenConcepts.push(wiz.id);
    this.callbacks.onSaveProgress();

    this.openModal(`
      <div class="modal-kicker">${wiz.badge}</div>
      <h2 class="modal-title">${wiz.title}</h2>
      <p class="modal-lead">${wiz.summaryHtml}</p>
      <ul class="modal-list">
        ${wiz.bulletPoints.map((b) => `<li>${b}</li>`).join('')}
      </ul>
      <div class="callout-box">
        <strong>Real-World Connection:</strong> ${wiz.realWorldTieIn}
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Start Investigation</button>
      </div>
    `);
  }

  private openMissionSuccessModal(evaluation: RouteEvaluation): void {
    const nextMission = MISSIONS.find((m) => m.id === this.currentMission.id + 1);
    const isFinal = this.currentMission.id === 4;

    this.openModal(`
      <div class="modal-kicker success-kicker">EXPEDITION VERIFIED • ${this.currentMission.code}</div>
      <h2 class="modal-title">${this.currentMission.title} Complete!</h2>
      <p class="modal-lead">${this.currentMission.successNote}</p>
      <div class="stats-grid">
        <div class="stat-box"><span>Total Distance</span><strong>${evaluation.totalDistanceKm} km</strong></div>
        <div class="stat-box"><span>Relay Legs</span><strong>${evaluation.legs.length}</strong></div>
        <div class="stat-box"><span>Porters Used</span><strong>${evaluation.totalPortersRequired} / ${this.currentMission.maxTotalPorters}</strong></div>
        <div class="stat-box"><span>End-to-End Yield</span><strong>${evaluation.effectiveEndToEndPct.toFixed(0)}%</strong></div>
      </div>
      <div class="modal-actions">
        ${
          isFinal
            ? `<button type="button" class="btn btn-primary" id="btn-open-realworld">View Real-World Logistics Report</button>`
            : nextMission
              ? `<button type="button" class="btn btn-primary" id="btn-next-mission">Next Case: ${nextMission.title} →</button>`
              : ''
        }
        <button type="button" class="btn btn-secondary" id="btn-modal-close">Keep Exploring Map</button>
      </div>
    `);

    document.getElementById('btn-next-mission')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.closeModal();
      if (nextMission) this.loadMission(nextMission.id, true);
    });

    document.getElementById('btn-open-realworld')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.openRealWorldModal();
    });
  }

  private openDispatchFeedbackModal(evaluation: RouteEvaluation): void {
    this.openModal(`
      <div class="modal-kicker warn-kicker">SUPPLY LIMIT REACHED</div>
      <h2 class="modal-title">Caravan Could Not Complete Goal</h2>
      <p class="modal-lead">${evaluation.failureReason ?? 'Adjust your route, pave a Sacbe, or add an Ally-Staging Post.'}</p>
      <div class="callout-box">
        <strong>Researcher Tip:</strong> Check the dashed terracotta ${termLink('operational_reach', 'Operational Reach')} ring around each hub. If your next hop crosses outside the ring, porters eat all 35 kg of maize before returning!
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Revise Supply Plan</button>
      </div>
    `);
  }

  private openManifestModal(): void {
    this.activeDrawer = 'manifest';
    const rows = Object.values(TERRAIN_SPECS)
      .map(
        (t) => `
        <tr>
          <td><span class="swatch" style="background:${t.cssColor}"></span> <strong>${t.label}</strong></td>
          <td class="mono">${t.kcalPerKmRoundTrip.toLocaleString()} kcal</td>
          <td class="mono">${t.maizeKgPerKm.toFixed(2)} kg</td>
          <td class="mono">${t.maxReachKm} km</td>
        </tr>
      `,
      )
      .join('');

    this.openModal(`
      <div class="modal-kicker">RESEARCHER FIELD TOOL</div>
      <h2 class="modal-title">Supply Manifest & Caloric-Efficiency Table</h2>
      <p class="modal-lead">Each human porter carries <strong>35 kg of dried maize</strong> (126,000 kcal) using a ${termLink('mecapal', 'mecapal')}. Compare how terrain changes ${termLink('caloric_burn', 'caloric burn')} per round-trip kilometer:</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Terrain Type</th>
              <th>Burn / km</th>
              <th>Maize / km</th>
              <th>Max Reach (0 kg left)</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="modal-note">Tip: Click any trail badge marked <strong>⚒</strong> on the map to pave it into a white limestone ${termLink('sacbe', 'Sacbe')} when you have a Sacbe Grant!</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Close Manifest</button>
      </div>
    `);
  }

  private openRelayModal(): void {
    this.activeDrawer = 'relay';
    const evaluation = evaluateRoute(
      this.path,
      this.stagingPosts,
      this.pavedEdges,
      this.currentMission,
    );

    const legRows =
      evaluation.legs.length === 0
        ? `<tr><td colspan="5">No route plotted yet. Click settlements on the map to build a relay chain.</td></tr>`
        : evaluation.legs
            .map((leg, i) => {
              const fromName = getNodeById(leg.hubStartId)?.name ?? leg.hubStartId;
              const toName = getNodeById(leg.hubEndId)?.name ?? leg.hubEndId;
              const isBottleneck = i === evaluation.bottleneckLegIndex && evaluation.legs.length > 1;
              return `
                <tr class="${!leg.feasible ? 'row-fail' : isBottleneck ? 'row-bottleneck' : ''}">
                  <td><strong>Leg ${i + 1}:</strong> ${fromName} → ${toName} ${isBottleneck ? '<span class="pill status-warn">Bottleneck</span>' : ''}</td>
                  <td class="mono">${leg.distanceKm} km</td>
                  <td class="mono">${leg.maizeBurnedKg.toFixed(1)} kg</td>
                  <td class="mono">${leg.netPayloadPerPorterKg.toFixed(1)} kg</td>
                  <td class="mono">${leg.feasible ? `${leg.portersNeeded} porters` : 'FAIL'}</td>
                </tr>
              `;
            })
            .join('');

    this.openModal(`
      <div class="modal-kicker">RESEARCHER FIELD TOOL</div>
      <h2 class="modal-title">Relay Schedule & Bottleneck Inspector</h2>
      <p class="modal-lead">Inspect every leg of your ${termLink('staging_post', 'Ally-Staging')} relay chain. Notice how the ${termLink('bottleneck', 'Relay Bottleneck')} leg (usually Leg 1) must haul food for all later legs too!</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Relay Leg</th>
              <th>Distance</th>
              <th>Burned / Porter</th>
              <th>Net / Porter</th>
              <th>Team Size</th>
            </tr>
          </thead>
          <tbody>${legRows}</tbody>
        </table>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Close Inspector</button>
      </div>
    `);
  }

  private openGlossaryModal(): void {
    this.activeDrawer = 'glossary';
    const entries = Object.values(GLOSSARY)
      .map(
        (g) => `
        <div class="glossary-item">
          <div class="glossary-head">
            <strong>${g.term}</strong>
            ${g.pronunciation ? `<span class="pron">(${g.pronunciation})</span>` : ''}
          </div>
          <p><strong>Plain English:</strong> ${g.plainEnglish}</p>
          <p class="muted"><strong>Maya Context:</strong> ${g.mayaContext}</p>
        </div>
      `,
      )
      .join('');

    this.openModal(`
      <div class="modal-kicker">K–12 & FAMILY VOCABULARY GUIDE</div>
      <h2 class="modal-title">Mesoamerican Logistics Glossary</h2>
      <div class="glossary-scroll">${entries}</div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Close Glossary</button>
      </div>
    `);
  }

  private openMissionsModal(): void {
    this.activeDrawer = 'missions';
    const cards = MISSIONS.map((m) => {
      const done = this.progress.completedMissions.includes(m.id);
      const active = m.id === this.currentMission.id;
      const best = this.progress.bestPortersByMission[String(m.id)];
      return `
        <button type="button" class="mission-card ${active ? 'active' : ''}" data-select-mission="${m.id}">
          <div class="mc-top">
            <span class="mc-code">${m.code}</span>
            <span class="pill ${done ? 'status-ok' : 'status-warn'}">${done ? `Cleared (${best} porters)` : 'Open'}</span>
          </div>
          <div class="mc-title">${m.title}</div>
          <div class="mc-sub">${m.subtitle}</div>
        </button>
      `;
    }).join('');

    this.openModal(`
      <div class="modal-kicker">EXPEDITION CASE FILES</div>
      <h2 class="modal-title">Select Research Case</h2>
      <div class="mission-grid">${cards}</div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="btn-modal-close">Close</button>
      </div>
    `);

    this.elModalContent.querySelectorAll<HTMLButtonElement>('[data-select-mission]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = Number(b.dataset.selectMission);
        this.audio.playSfx('click');
        this.closeModal();
        this.loadMission(id, true);
      });
    });
  }

  private openRealWorldModal(): void {
    this.activeDrawer = 'realworld';
    const items = REAL_WORLD_CONNECTIONS.map(
      (c) => `
      <div class="rw-card">
        <h4>${c.title}</h4>
        <p><strong>Classic Maya (c. 600 CE):</strong> ${c.ancient}</p>
        <p><strong>Modern Supply Chains:</strong> ${c.modern}</p>
      </div>
    `,
    ).join('');

    this.openModal(`
      <div class="modal-kicker">CAPSTONE RESEARCH SUMMARY</div>
      <h2 class="modal-title">Real-World Logistics Connection</h2>
      <p class="modal-lead">Without pack animals, Calakmul and Tikal faced the exact same physics of energy-vs-distance that still govern modern global shipping, spaceflight, and disaster relief today:</p>
      <div class="rw-grid">${items}</div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="btn-modal-close">Back to Petén Map</button>
      </div>
    `);
  }

  private showGlossaryPopover(termKey: string): void {
    const g = GLOSSARY[termKey];
    if (!g) return;
    this.elGlossaryPopover.innerHTML = `
      <div class="gp-header">
        <strong>${g.term}</strong> ${g.pronunciation ? `<span class="pron">(${g.pronunciation})</span>` : ''}
        <button type="button" class="btn-icon" id="btn-close-gp" aria-label="Close">✕</button>
      </div>
      <p><strong>Plain English:</strong> ${g.plainEnglish}</p>
      <p><strong>Classic Maya:</strong> ${g.mayaContext}</p>
      <p class="gp-rw"><strong>Real-World Example:</strong> ${g.realWorldExample}</p>
    `;
    this.elGlossaryPopover.classList.remove('hidden');
    document.getElementById('btn-close-gp')?.addEventListener('click', () => {
      this.elGlossaryPopover.classList.add('hidden');
    });
  }

  private openModal(innerHtml: string): void {
    this.elModalContent.innerHTML = innerHtml;
    this.elModalBackdrop.classList.remove('hidden');
    document.getElementById('btn-modal-close')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.closeModal();
    });
  }

  private closeModal(): void {
    this.activeDrawer = 'none';
    this.elModalBackdrop.classList.add('hidden');
  }

  private showToast(message: string): void {
    this.elToast.textContent = message;
    this.elToast.classList.remove('hidden');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.elToast.classList.add('hidden');
      this.toastTimer = null;
    }, 4400);
  }

  private updateMuteLabel(): void {
    const muted = this.audio.isMuted();
    this.elMuteBtn.textContent = muted ? '🔇 Muted' : '🔊 Audio';
    this.elMuteBtn.setAttribute('aria-pressed', String(muted));
  }

  public getDrawerState(): string {
    return this.activeDrawer;
  }
}
