import EventEmitter from 'eventemitter3';
import { CONCEPT_CARDS, CONCEPT_ORDER } from './education';
import { ConceptId, HudSnapshot, ToolMode, TutorialStep } from './types';
import { gameAudio } from './audio';

export class UIController extends EventEmitter {
  private titleOverlay = document.getElementById('title-overlay')!;
  private titleBestScore = document.getElementById('title-best-score')!;
  private btnPlayStart = document.getElementById('btn-play-start') as HTMLButtonElement;

  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private statWave = document.getElementById('stat-wave')!;
  private statKeep = document.getElementById('stat-keep')!;
  private statSupply = document.getElementById('stat-supply')!;
  private statScore = document.getElementById('stat-score')!;

  private btnArcs = document.getElementById('btn-arcs') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private tutBanner = document.getElementById('tutorial-banner')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutStep = document.getElementById('tut-step')!;
  private tutText = document.getElementById('tut-text')!;
  private btnTutSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;

  private inspector = document.getElementById('wagon-inspector')!;
  private inspName = document.getElementById('insp-name')!;
  private inspSub = document.getElementById('insp-sub')!;
  private btnRotLeft = document.getElementById('btn-rot-left') as HTMLButtonElement;
  private btnRotRight = document.getElementById('btn-rot-right') as HTMLButtonElement;
  private btnRedeploy = document.getElementById('btn-redeploy') as HTMLButtonElement;
  private btnRepairOne = document.getElementById('btn-repair-one') as HTMLButtonElement;
  private btnSalvage = document.getElementById('btn-salvage') as HTMLButtonElement;

  private toolCrossbow = document.getElementById('tool-crossbow') as HTMLButtonElement;
  private toolCannon = document.getElementById('tool-cannon') as HTMLButtonElement;
  private toolSelect = document.getElementById('tool-select') as HTMLButtonElement;
  private toolRepair = document.getElementById('tool-repair') as HTMLButtonElement;
  private btnCounter = document.getElementById('btn-counter') as HTMLButtonElement;
  private counterLabel = document.getElementById('counter-label')!;
  private btnStartWave = document.getElementById('btn-start-wave') as HTMLButtonElement;
  private waveBtnName = document.getElementById('wave-btn-name')!;
  private waveBtnSub = document.getElementById('wave-btn-sub')!;

  private conceptModal = document.getElementById('concept-modal')!;
  private conceptKicker = document.getElementById('concept-kicker')!;
  private conceptTitle = document.getElementById('concept-title')!;
  private conceptBody = document.getElementById('concept-body')!;
  private conceptRealworld = document.getElementById('concept-realworld')!;
  private btnConceptOk = document.getElementById('btn-concept-ok') as HTMLButtonElement;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryList = document.getElementById('glossary-list')!;
  private btnGlossaryClose = document.getElementById('btn-glossary-close') as HTMLButtonElement;

  private resultModal = document.getElementById('result-modal')!;
  private resultKicker = document.getElementById('result-kicker')!;
  private resultTitle = document.getElementById('result-title')!;
  private resultBody = document.getElementById('result-body')!;
  private resScore = document.getElementById('res-score')!;
  private resGrade = document.getElementById('res-grade')!;
  private resCrossfire = document.getElementById('res-crossfire')!;
  private resChains = document.getElementById('res-chains')!;
  private btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

  private toastBanner = document.getElementById('toast-banner')!;
  private toastTimeout: number | null = null;
  private sceneReady = false;

  constructor() {
    super();
    this.buildGlossary();
    this.bindEvents();
    this.updateMuteButton();
  }

  public setSceneReady(ready: boolean): void {
    this.sceneReady = ready;
    this.btnPlayStart.disabled = !ready;
  }

  public setBestScore(score: number): void {
    this.titleBestScore.textContent = `Best Geometry Score: ${score}`;
  }

  private buildGlossary(): void {
    this.glossaryList.innerHTML = '';
    for (const id of CONCEPT_ORDER) {
      const c = CONCEPT_CARDS[id];
      const div = document.createElement('div');
      div.className = 'glossary-item';
      div.innerHTML = `
        <div class="glossary-term">${c.title}</div>
        <div class="glossary-def">${c.body}</div>
        <div class="glossary-rw">${c.realWorld}</div>
      `;
      this.glossaryList.appendChild(div);
    }
  }

  private bindEvents(): void {
    const startAction = () => {
      if (!this.sceneReady) return;
      gameAudio.unlockAndStartBgm();
      gameAudio.play('ui_click');
      this.titleOverlay.classList.add('hidden');
      this.hudTop.style.display = 'flex';
      this.hudBottom.style.display = 'flex';
      this.emit('start-game');
    };

    this.btnPlayStart.addEventListener('click', startAction);

    this.toolCrossbow.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('select-tool', 'crossbow' as ToolMode);
    });
    this.toolCannon.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('select-tool', 'cannon' as ToolMode);
    });
    this.toolSelect.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('select-tool', 'select' as ToolMode);
    });
    this.toolRepair.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('select-tool', 'repair' as ToolMode);
    });

    this.btnCounter.addEventListener('click', () => {
      this.emit('trigger-counter');
    });
    this.btnStartWave.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('start-wave');
    });

    this.btnArcs.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('toggle-arcs');
    });
    this.btnGlossary.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.glossaryModal.classList.add('visible');
      this.emit('modal-open', true);
    });
    this.btnGlossaryClose.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.glossaryModal.classList.remove('visible');
      this.emit('modal-open', false);
    });
    this.btnMute.addEventListener('click', () => {
      gameAudio.toggleMute();
      this.updateMuteButton();
    });

    this.btnTutSkip.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('skip-tutorial');
    });

    this.btnRotLeft.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('rotate-selected', -1);
    });
    this.btnRotRight.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('rotate-selected', 1);
    });
    this.btnRedeploy.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('begin-redeploy');
    });
    this.btnRepairOne.addEventListener('click', () => {
      this.emit('repair-selected');
    });
    this.btnSalvage.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.emit('salvage-selected');
    });

    this.btnConceptOk.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.conceptModal.classList.remove('visible');
      this.emit('modal-open', false);
    });

    this.btnPlayAgain.addEventListener('click', () => {
      gameAudio.play('ui_click');
      this.resultModal.classList.remove('visible');
      this.emit('restart-game');
    });
  }

  private updateMuteButton(): void {
    this.btnMute.textContent = gameAudio.isMuted() ? 'Muted' : 'Audio';
  }

  public updateHud(snap: HudSnapshot): void {
    this.statWave.textContent = `${snap.wave} / ${snap.maxWaves}`;
    const hpPct = Math.max(0, Math.round((snap.keepHp / snap.keepMaxHp) * 100));
    this.statKeep.textContent = `${hpPct}%`;
    this.statKeep.className = 'stat-val ' + (hpPct > 60 ? 'hp-good' : hpPct > 30 ? 'hp-warn' : 'hp-crit');
    this.statSupply.textContent = `${snap.supply}`;
    this.statScore.textContent = `${snap.score}`;

    this.btnArcs.textContent = snap.showArcs ? 'Arcs: ON' : 'Arcs: OFF';
    this.btnArcs.classList.toggle('active', snap.showArcs);

    this.toolCrossbow.classList.toggle('active', snap.activeTool === 'crossbow');
    this.toolCannon.classList.toggle('active', snap.activeTool === 'cannon');
    this.toolSelect.classList.toggle('active', snap.activeTool === 'select' || snap.activeTool === 'redeploy');
    this.toolRepair.classList.toggle('active', snap.activeTool === 'repair');

    this.toolCrossbow.disabled = snap.supply < 40 && snap.activeTool !== 'crossbow';
    this.toolCannon.disabled = !snap.cannonUnlocked || (snap.supply < 65 && snap.activeTool !== 'cannon');
    const cannonCostEl = this.toolCannon.querySelector('.t-cost');
    if (cannonCostEl) {
      cannonCostEl.textContent = snap.cannonUnlocked ? '65 Timber' : 'Wave 3 Unlock';
    }

    const chargePct = Math.min(100, Math.floor(snap.counterCharge));
    this.counterLabel.textContent = chargePct >= 100 ? 'READY!' : `Charge ${chargePct}%`;
    this.btnCounter.disabled = chargePct < 100 || snap.phase !== 'combat';

    if (snap.phase === 'build') {
      this.btnStartWave.disabled = false;
      this.waveBtnName.textContent = `Start Wave ${snap.wave}`;
      this.waveBtnSub.textContent = 'Build Phase';
    } else if (snap.phase === 'combat') {
      this.btnStartWave.disabled = true;
      this.waveBtnName.textContent = `Wave ${snap.wave} Active`;
      this.waveBtnSub.textContent = 'Defend Keep!';
    } else {
      this.btnStartWave.disabled = true;
    }

    // Selected wagon inspector
    if (snap.selectedWagon && snap.screen === 'playing') {
      const w = snap.selectedWagon;
      this.inspector.classList.add('visible');
      this.inspName.textContent = w.kind === 'crossbow' ? 'Crossbow Wagon' : 'Hand-Cannon Wagon';
      const elevText = w.elevation === 'high' ? 'High Ground (+25% Range)' : w.elevation === 'mid' ? 'Mid-Slope' : 'Lowland';
      const chainText = w.chainCount > 0 ? `${w.chainCount} Chain Link${w.chainCount > 1 ? 's' : ''}` : 'Unchained';
      this.inspSub.textContent = `HP ${Math.ceil(w.hp)}/${Math.ceil(w.maxHp)} • ${elevText} • ${chainText}`;
      this.btnRepairOne.disabled = w.hp >= w.maxHp - 1 || snap.supply < 15;
      this.btnRedeploy.textContent = snap.phase === 'build' ? 'Move (Free)' : 'Move (15)';
      this.btnRedeploy.disabled = snap.phase === 'combat' && snap.supply < 15;
    } else {
      this.inspector.classList.remove('visible');
    }
  }

  public showTutorial(step: TutorialStep | null, totalSteps: number): void {
    if (!step) {
      this.tutBanner.classList.remove('visible');
      return;
    }
    this.tutBanner.classList.add('visible');
    this.tutTitle.textContent = step.title;
    this.tutStep.textContent = `Step ${step.index + 1} / ${totalSteps}`;
    this.tutText.textContent = step.text;
  }

  public showConcept(id: ConceptId): void {
    const card = CONCEPT_CARDS[id];
    if (!card) return;
    this.conceptKicker.textContent = card.kicker;
    this.conceptTitle.textContent = card.title;
    this.conceptBody.textContent = card.body;
    this.conceptRealworld.innerHTML = `<strong>Real-World Connection:</strong> ${card.realWorld.replace(/^Real-World [^:]+:\s*/, '')}`;
    this.conceptModal.classList.add('visible');
    this.emit('modal-open', true);
  }

  public showToast(msg: string, durationMs = 2400): void {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.add('visible');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.toastBanner.classList.remove('visible');
      this.toastTimeout = null;
    }, durationMs);
  }

  public showResult(victory: boolean, snap: HudSnapshot): void {
    this.resultKicker.textContent = victory ? 'Master-Engineer Commendation' : 'Keep Breached — Regroup';
    this.resultTitle.textContent = victory ? 'Hilltop Secured!' : 'Fortification Overrun';
    this.resultBody.textContent = victory
      ? `Master-Engineer Marek salutes your geometry! You defended the hilltop through all ${snap.maxWaves} waves using interlocking wagon walls and overlapping crossfire.`
      : `The enemy broke through on Wave ${snap.wave}. Try chaining adjacent wagons on High Ground so their firing cones overlap into golden Crossfire zones!`;

    this.resScore.textContent = `${snap.score}`;
    const grade = !victory
      ? snap.wave >= 4 ? 'B' : 'C'
      : snap.score >= 1600 ? 'A+' : snap.score >= 1100 ? 'A' : 'B+';
    this.resGrade.textContent = grade;
    this.resCrossfire.textContent = `${snap.stats.crossfireHits}`;
    this.resChains.textContent = `${snap.stats.maxChainLinks}`;
    this.resultModal.classList.add('visible');
  }

  public showTitle(): void {
    this.titleOverlay.classList.remove('hidden');
    this.hudTop.style.display = 'none';
    this.hudBottom.style.display = 'none';
    this.inspector.classList.remove('visible');
    this.tutBanner.classList.remove('visible');
    this.resultModal.classList.remove('visible');
  }
}
