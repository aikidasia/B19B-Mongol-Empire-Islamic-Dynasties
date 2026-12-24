import { CONCEPTS, TUTORIAL_STEPS } from '../data/campaignData';
import type { CampaignAudio } from '../systems/audio';
import type { CampaignSimulation } from '../systems/simulation';
import type { CampaignStats, ConceptId, SavedRecords } from '../types';

function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing DOM element #${id}`);
  return node as T;
}

export class HudController {
  private readonly sim: CampaignSimulation;
  private readonly audio: CampaignAudio;
  private readonly onStartCampaign: (skipTutorial: boolean) => void;

  private tutorialIndex = -1;
  private statusTimeout: number | null = null;

  // DOM Elements
  private readonly titleOverlay = el<HTMLDivElement>('title-overlay');
  private readonly titleBestRecord = el<HTMLParagraphElement>('title-best-record');
  private readonly uiLayer = el<HTMLDivElement>('ui-layer');

  private readonly hudDay = el<HTMLSpanElement>('hud-day');
  private readonly hudSeason = el<HTMLSpanElement>('hud-season');

  private readonly valFodder = el<HTMLSpanElement>('val-fodder');
  private readonly fillFodder = el<HTMLDivElement>('fill-fodder');
  private readonly wrapFodder = el<HTMLDivElement>('bar-wrap-fodder');

  private readonly valProvisions = el<HTMLSpanElement>('val-provisions');
  private readonly fillProvisions = el<HTMLDivElement>('fill-provisions');
  private readonly wrapProvisions = el<HTMLDivElement>('bar-wrap-provisions');

  private readonly valFirewood = el<HTMLSpanElement>('val-firewood');
  private readonly fillFirewood = el<HTMLDivElement>('fill-firewood');
  private readonly wrapFirewood = el<HTMLDivElement>('bar-wrap-firewood');

  private readonly valCohesion = el<HTMLSpanElement>('val-cohesion');
  private readonly fillCohesion = el<HTMLDivElement>('fill-cohesion');
  private readonly wrapCohesion = el<HTMLDivElement>('bar-wrap-cohesion');

  private readonly btnPause = el<HTMLButtonElement>('btn-pause');
  private readonly btnMute = el<HTMLButtonElement>('btn-mute');

  private readonly statusStrip = el<HTMLDivElement>('status-strip');
  private readonly statusText = el<HTMLSpanElement>('status-text');

  private readonly routeCard = el<HTMLDivElement>('route-card');
  private readonly routeDestName = el<HTMLSpanElement>('route-dest-name');
  private readonly routeDestTag = el<HTMLSpanElement>('route-dest-tag');
  private readonly routeDestDesc = el<HTMLParagraphElement>('route-dest-desc');
  private readonly routeMeta = el<HTMLDivElement>('route-meta');

  private readonly locName = el<HTMLElement>('loc-name');
  private readonly locStatus = el<HTMLSpanElement>('loc-status');
  private readonly btnForageValley = el<HTMLButtonElement>('btn-forage-valley');
  private readonly btnDefensiveHalt = el<HTMLButtonElement>('btn-defensive-halt');
  private readonly btnColdDusk = el<HTMLButtonElement>('btn-cold-dusk');

  // Tutorial
  private readonly tutorialCard = el<HTMLDivElement>('tutorial-card');
  private readonly tutStepLabel = el<HTMLDivElement>('tut-step-label');
  private readonly tutTitle = el<HTMLHeadingElement>('tut-title');
  private readonly tutBody = el<HTMLParagraphElement>('tut-body');
  private readonly btnTutNext = el<HTMLButtonElement>('btn-tut-next');

  // Concept Modal
  private readonly conceptModal = el<HTMLDivElement>('concept-modal');
  private readonly conceptTitle = el<HTMLHeadingElement>('concept-title');
  private readonly conceptPlain = el<HTMLParagraphElement>('concept-plain');
  private readonly conceptHistory = el<HTMLParagraphElement>('concept-history');
  private readonly conceptRealworld = el<HTMLSpanElement>('concept-realworld');

  // Glossary Modal
  private readonly glossaryModal = el<HTMLDivElement>('glossary-modal');
  private readonly glossaryList = el<HTMLDivElement>('glossary-list');

  // Debrief Modal
  private readonly debriefModal = el<HTMLDivElement>('debrief-modal');
  private readonly debriefKicker = el<HTMLDivElement>('debrief-kicker');
  private readonly debriefTitle = el<HTMLHeadingElement>('debrief-title');
  private readonly debriefSummary = el<HTMLParagraphElement>('debrief-summary');
  private readonly debriefStats = el<HTMLDivElement>('debrief-stats');
  private readonly debriefLesson = el<HTMLSpanElement>('debrief-lesson');

  constructor(
    sim: CampaignSimulation,
    audio: CampaignAudio,
    onStartCampaign: (skipTutorial: boolean) => void,
  ) {
    this.sim = sim;
    this.audio = audio;
    this.onStartCampaign = onStartCampaign;

    this.bindButtons();
    this.bindSimEvents();
    this.updateMuteButton();
  }

  public setSavedRecords(records: SavedRecords): void {
    if (records.campaignsCompleted > 0 && records.bestDays !== null) {
      this.titleBestRecord.textContent = `Best Record: ${records.bestScore} pts · Reached Port in ${records.bestDays} days (${records.campaignsCompleted} completed)`;
    } else if (records.bestScore > 0) {
      this.titleBestRecord.textContent = `Highest Historian Score: ${records.bestScore} pts`;
    } else {
      this.titleBestRecord.textContent = '';
    }
  }

  private bindButtons(): void {
    el<HTMLButtonElement>('btn-start-game').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click');
      this.onStartCampaign(false);
    });

    el<HTMLButtonElement>('btn-start-quick').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click');
      this.onStartCampaign(true);
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.setPaused(!this.sim.paused);
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.toggleMute();
      this.updateMuteButton();
    });

    el<HTMLButtonElement>('btn-glossary').addEventListener('click', () => {
      this.audio.playSfx('click');
      this.openGlossary();
    });

    el<HTMLButtonElement>('btn-glossary-close').addEventListener('click', () => {
      this.audio.playSfx('click');
      this.glossaryModal.classList.add('hidden');
      this.sim.setModalPaused(false);
    });

    el<HTMLButtonElement>('btn-tutorial').addEventListener('click', () => {
      this.audio.playSfx('click');
      this.startTutorial();
    });

    el<HTMLButtonElement>('btn-tut-skip').addEventListener('click', () => {
      this.audio.playSfx('click');
      this.endTutorial();
    });

    this.btnTutNext.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.advanceTutorial();
    });

    el<HTMLButtonElement>('btn-cancel-route').addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.selectNode(null);
    });

    el<HTMLButtonElement>('btn-confirm-march').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.confirmMarch();
    });

    this.btnForageValley.addEventListener('click', () => {
      this.sim.harvestCurrentNode();
    });

    this.btnDefensiveHalt.addEventListener('click', () => {
      this.sim.triggerDefensiveHalt();
    });

    this.btnColdDusk.addEventListener('click', () => {
      this.sim.triggerColdProvisionsDusk();
    });

    el<HTMLButtonElement>('btn-concept-close').addEventListener('click', () => {
      this.audio.playSfx('click');
      this.conceptModal.classList.add('hidden');
      this.sim.dismissConcept();
    });

    el<HTMLButtonElement>('btn-debrief-replay').addEventListener('click', () => {
      this.audio.playSfx('click');
      this.debriefModal.classList.add('hidden');
      this.onStartCampaign(true);
    });

    // Keyboard shortcuts for desktop players
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.sim.setPaused(!this.sim.paused);
      } else if (e.code === 'KeyH') {
        this.sim.triggerDefensiveHalt();
      } else if (e.code === 'KeyD') {
        this.sim.triggerColdProvisionsDusk();
      } else if (e.code === 'Enter' && this.sim.selectedNodeId) {
        this.sim.confirmMarch();
      } else if (e.code === 'Escape') {
        if (!this.glossaryModal.classList.contains('hidden')) {
          this.glossaryModal.classList.add('hidden');
          this.sim.setModalPaused(false);
        } else if (!this.conceptModal.classList.contains('hidden')) {
          this.conceptModal.classList.add('hidden');
          this.sim.dismissConcept();
        } else {
          this.sim.selectNode(null);
        }
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', () => this.render());

    this.sim.on('sfx', (key) => {
      this.audio.playSfx(key);
    });

    this.sim.on('statusMessage', (msg, tone = 'normal') => {
      this.showStatusBanner(msg, tone);
    });

    this.sim.on('conceptUnlocked', (id) => {
      this.showConceptModal(id);
    });

    this.sim.on('campaignEnded', (stats) => {
      this.showDebriefModal(stats);
    });
  }

  public showGameplay(withTutorial: boolean): void {
    this.titleOverlay.classList.add('hidden');
    this.debriefModal.classList.add('hidden');
    this.conceptModal.classList.add('hidden');
    this.glossaryModal.classList.add('hidden');
    this.uiLayer.classList.remove('hidden');

    if (withTutorial) {
      this.startTutorial();
    } else {
      this.endTutorial();
      this.showStatusBanner(
        'Tap any highlighted road node to compare supply costs and chart your march to Port-de-la-Mer.',
        'normal',
      );
    }
    this.render();
  }

  public startTutorial(): void {
    this.tutorialIndex = 0;
    this.renderTutorialStep();
  }

  private advanceTutorial(): void {
    this.tutorialIndex += 1;
    if (this.tutorialIndex >= TUTORIAL_STEPS.length) {
      this.endTutorial();
      this.showStatusBanner(
        'Tutorial complete! Tap Val-d\'Or (golden valley) or Bois-Vert (forest) to begin your march.',
        'normal',
      );
      return;
    }
    this.renderTutorialStep();
  }

  private endTutorial(): void {
    this.tutorialIndex = -1;
    this.tutorialCard.classList.add('hidden');
  }

  private renderTutorialStep(): void {
    const step = TUTORIAL_STEPS[this.tutorialIndex];
    if (!step) {
      this.endTutorial();
      return;
    }
    this.tutStepLabel.textContent = `Step ${step.step} of ${TUTORIAL_STEPS.length} · Campaign Guide`;
    this.tutTitle.textContent = step.title;
    this.tutBody.textContent = step.body;
    this.btnTutNext.textContent = step.nextLabel;
    this.tutorialCard.classList.remove('hidden');
  }

  private showConceptModal(id: ConceptId): void {
    const entry = CONCEPTS[id];
    if (!entry) return;
    this.conceptTitle.textContent = entry.title;
    this.conceptPlain.textContent = entry.plainDefinition;
    this.conceptHistory.textContent = entry.historicalContext;
    this.conceptRealworld.textContent = entry.realWorldLink;
    this.conceptModal.classList.remove('hidden');
  }

  private openGlossary(): void {
    this.sim.setModalPaused(true);
    this.glossaryList.innerHTML = '';

    const allIds = Object.keys(CONCEPTS) as ConceptId[];
    for (const id of allIds) {
      const c = CONCEPTS[id];
      const unlocked = this.sim.unlockedConcepts.has(id);
      const div = document.createElement('div');
      div.className = 'glossary-entry';
      div.innerHTML = `
        <h4>${c.term} ${unlocked ? '' : '<span style="font-size:12px;color:#7a6042;">(Preview)</span>'}</h4>
        <p style="margin:0 0 6px;font-size:14px;">${c.plainDefinition}</p>
        <p style="margin:0;font-size:13px;color:#39556e;"><strong>Real-World Link:</strong> ${c.realWorldLink}</p>
      `;
      this.glossaryList.appendChild(div);
    }

    this.glossaryModal.classList.remove('hidden');
  }

  private showDebriefModal(stats: CampaignStats): void {
    this.endTutorial();
    this.routeCard.classList.add('hidden');
    this.conceptModal.classList.add('hidden');

    this.debriefKicker.textContent = stats.victory
      ? `Campaign Victory · Grade ${stats.grade}`
      : 'Campaign Collapse · Logistics Failure';
    this.debriefTitle.textContent = stats.victory
      ? 'Port-de-la-Mer Reached!'
      : 'The Column Scattered';
    this.debriefSummary.textContent = stats.endReason;

    this.debriefStats.innerHTML = `
      <div class="debrief-stat"><span>Historian Score</span><strong>${stats.score} pts (${stats.grade})</strong></div>
      <div class="debrief-stat"><span>Days on the Road</span><strong>${stats.daysElapsed} Days</strong></div>
      <div class="debrief-stat"><span>Valleys Harvested</span><strong>${stats.valleysHarvested} (${stats.forageSprintsTriggered} Sprints)</strong></div>
      <div class="debrief-stat"><span>Patrols Evaded</span><strong>${stats.patrolsEvaded} (${stats.ambushesSuffered} Ambushes)</strong></div>
      <div class="debrief-stat"><span>Defensive Halts</span><strong>${stats.defensiveHaltsUsed}</strong></div>
      <div class="debrief-stat"><span>Cold Dusk Marches</span><strong>${stats.duskMarchesUsed}</strong></div>
    `;

    this.debriefLesson.textContent = stats.victory
      ? 'Your column overcame Constable Thibault de Valois\'s Fabian denial zones by budgeting fodder, diverting into unplundered valleys for Forage Sprints, and timing tree-line halts or cold dusk marches. In both 1372 and modern logistics, supply planning beats brute force.'
      : 'Constable Thibault\'s Fabian strategy succeeded without fighting a pitched battle: cleared granaries, muddy seasonal roads, and patrol harassment drained your column\'s supplies. Try detouring to golden valleys early and halting in tree lines when beacons smoke!';

    this.debriefModal.classList.remove('hidden');
  }

  private showStatusBanner(msg: string, tone: 'normal' | 'beacon' | 'sprint' | 'dusk'): void {
    this.statusText.textContent = msg;
    this.statusStrip.classList.remove('hidden', 'alert-beacon', 'alert-sprint', 'alert-dusk');
    if (tone === 'beacon') this.statusStrip.classList.add('alert-beacon');
    else if (tone === 'sprint') this.statusStrip.classList.add('alert-sprint');
    else if (tone === 'dusk') this.statusStrip.classList.add('alert-dusk');

    if (this.statusTimeout !== null) {
      window.clearTimeout(this.statusTimeout);
    }
    if (tone !== 'beacon') {
      this.statusTimeout = window.setTimeout(() => {
        if (!this.sim.patrol.active) {
          this.statusStrip.classList.add('hidden');
        }
      }, 6500);
    }
  }

  private updateMuteButton(): void {
    this.btnMute.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';
  }

  public render(): void {
    if (this.sim.screen === 'title') return;

    const col = this.sim.column;
    const season = this.sim.getSeason();
    const curNode = this.sim.getNode(col.currentNodeId);

    this.hudDay.textContent = `Day ${this.sim.day}`;
    this.hudSeason.textContent = `${season.name} · ${season.weatherLabel}`;

    this.updateBar(this.valFodder, this.fillFodder, this.wrapFodder, col.fodder, 25);
    this.updateBar(this.valProvisions, this.fillProvisions, this.wrapProvisions, col.provisions, 25);
    this.updateBar(this.valFirewood, this.fillFirewood, this.wrapFirewood, col.firewood, 22);
    this.updateBar(this.valCohesion, this.fillCohesion, this.wrapCohesion, col.cohesion, 30);

    this.btnPause.textContent = this.sim.paused ? 'Resume' : 'Pause';

    // Location & Tactical Bar status
    this.locName.textContent = curNode.name;
    if (this.sim.patrol.active) {
      this.locStatus.textContent = `⚠ Patrol inbound (${Math.ceil(this.sim.patrol.etaSeconds)}s)! Halt or Dusk!`;
    } else if (col.mode === 'defensive_halt') {
      this.locStatus.textContent = `Tree-line halt (${Math.ceil(col.haltTimer)}s) · Morale warming`;
    } else if (col.mode === 'dusk_march') {
      this.locStatus.textContent = `Dusk March · Zero smoke stealth`;
    } else if (col.mode === 'marching') {
      this.locStatus.textContent =
        col.forageSprintLegs > 0
          ? `Forage Sprint! (+45% speed)`
          : col.inDenialZone
            ? `In Denial Zone · Forage reduced`
            : `Marching · Foraging radius ${col.foragingRadiusPx}m`;
    } else {
      const sprintSuffix = col.forageSprintLegs > 0 ? ` · Sprint (${col.forageSprintLegs})` : '';
      this.locStatus.textContent = `Ready · Tap a glowing node${sprintSuffix}`;
    }

    // Harvest button visibility
    const canHarvestHere =
      col.mode === 'idle' &&
      Boolean(curNode.harvestBonus) &&
      !this.sim.harvestedNodes.has(curNode.id);
    this.btnForageValley.classList.toggle('hidden', !canHarvestHere);

    // Defensive Halt & Cold Dusk button state
    this.btnDefensiveHalt.disabled = col.mode === 'defensive_halt' || col.firewood < 8;
    this.btnColdDusk.disabled = col.duskActive && !this.sim.patrol.active;

    // Route Planning Card
    if (this.sim.selectedNodeId && col.mode === 'idle') {
      const preview = this.sim.previewRoute(this.sim.selectedNodeId);
      if (preview) {
        this.routeDestName.textContent = preview.destNode.name;
        this.routeDestDesc.textContent = preview.destNode.description;

        this.routeDestTag.className = 'route-tag';
        if (preview.crossesDenialZone) {
          this.routeDestTag.textContent = 'Denial Zone Risk';
          this.routeDestTag.classList.add('danger');
        } else if (preview.canHarvestValley) {
          this.routeDestTag.textContent = 'Unplundered Valley';
          this.routeDestTag.classList.add('valley');
        } else if (preview.destNode.type === 'port') {
          this.routeDestTag.textContent = 'Objective Port';
          this.routeDestTag.classList.add('valley');
        } else {
          this.routeDestTag.textContent = preview.condition.toUpperCase() + ' ROAD';
        }

        const bonusLine = preview.canHarvestValley
          ? `<div style="color:#2f5b3a;font-weight:700;">★ +Harvest &amp; Sprint</div>`
          : preview.destNode.type === 'forest' && !this.sim.harvestedNodes.has(preview.toId)
            ? `<div style="color:#2f5b3a;font-weight:700;">★ +Firewood Shelter</div>`
            : `<div>Forage: ${preview.crossesDenialZone ? 'Denied (-65%)' : 'Normal'}</div>`;

        this.routeMeta.innerHTML = `
          <div><strong>Travel:</strong> ${preview.days} Days</div>
          <div><strong>Fodder Est:</strong> -${preview.estFodderCost}</div>
          <div><strong>Provisions:</strong> -${preview.estProvisionsCost}</div>
          <div><strong>Firewood:</strong> -${preview.estFirewoodCost}</div>
          ${bonusLine}
          <div><strong>Speed:</strong> ${preview.isForageSprint ? '+45% Sprint' : 'Standard'}</div>
        `;
        this.routeCard.classList.remove('hidden');
      }
    } else {
      this.routeCard.classList.add('hidden');
    }
  }

  private updateBar(
    valEl: HTMLSpanElement,
    fillEl: HTMLDivElement,
    wrapEl: HTMLDivElement,
    value: number,
    lowThreshold: number,
  ): void {
    const rounded = Math.round(Math.max(0, Math.min(100, value)));
    valEl.textContent = `${rounded}`;
    fillEl.style.width = `${rounded}%`;
    wrapEl.classList.toggle('low', rounded <= lowThreshold);
  }
}
