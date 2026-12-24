import { GameAudio } from './audio';
import { CONCEPT_WIZARDS, GLOSSARY_ENTRIES, TUTORIAL_STEPS } from './education';
import { MapSelection } from './scenes/MapScene';
import { HampiSimulation } from './sim';
import { ConceptId, SimSnapshot } from './types';

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing DOM element #${id}`);
  return el;
}

export class UIController {
  private sim: HampiSimulation;
  private audio: GameAudio;
  private selection: MapSelection | null = null;
  private isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;

  constructor(sim: HampiSimulation, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;

    this.populateGlossary();
    this.bindStaticButtons();

    this.sim.on('change', (snap: SimSnapshot) => this.render(snap));
    this.sim.on('concept', (id: ConceptId) => this.showConceptModal(id));

    this.render(this.sim.getSnapshot());
  }

  public selectMapObject(sel: MapSelection): void {
    this.audio.play('click');
    this.selection = sel;
    this.renderInspector(this.sim.getSnapshot());
  }

  public clearSelection(): void {
    this.selection = null;
    $('inspector-card').classList.add('hidden');
  }

  private populateGlossary(): void {
    const list = $('glossary-list');
    list.innerHTML = '';
    for (const entry of GLOSSARY_ENTRIES) {
      const div = document.createElement('div');
      div.className = 'glossary-item';
      div.innerHTML = `
        <div class="term">${entry.term}</div>
        <div class="def">${entry.definition}</div>
        <div class="real">${entry.realWorld}</div>
      `;
      list.appendChild(div);
    }
  }

  private bindStaticButtons(): void {
    // Title Start CTA
    $('btn-start-game').addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('build');
      this.clearSelection();
      this.sim.startNewGame(true);
    });

    // Top HUD controls
    $('btn-glossary').addEventListener('click', () => {
      this.audio.play('click');
      this.sim.setPaused(true);
      $('glossary-modal').classList.remove('hidden');
    });

    $('btn-glossary-close').addEventListener('click', () => {
      this.audio.play('click');
      $('glossary-modal').classList.add('hidden');
      this.sim.setPaused(false);
    });

    $('btn-pause').addEventListener('click', () => {
      this.sim.togglePause();
    });

    $('btn-mute').addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      $('btn-mute').textContent = muted ? '🔇' : '🔊';
    });

    // Inspector Close
    $('btn-insp-close').addEventListener('click', () => {
      this.audio.play('click');
      this.clearSelection();
    });

    // Sluice Flow Buttons
    $('btn-flow-low').addEventListener('click', () => this.sim.setSluiceLevel('low'));
    $('btn-flow-balanced').addEventListener('click', () => this.sim.setSluiceLevel('balanced'));
    $('btn-flow-high').addEventListener('click', () => this.sim.setSluiceLevel('high'));

    // Route & Caravan Buttons
    $('btn-route-north').addEventListener('click', () => this.sim.setActiveRoute('north'));
    $('btn-route-south').addEventListener('click', () => this.sim.setActiveRoute('south'));
    $('btn-dispatch').addEventListener('click', () => this.sim.dispatchCaravan());

    // Festival Buttons
    $('btn-jubilee').addEventListener('click', () => this.sim.hostFestival('jubilee'));
    $('btn-procession').addEventListener('click', () => this.sim.hostFestival('procession'));

    // Tutorial Buttons
    $('btn-tut-next').addEventListener('click', () => this.sim.advanceTutorial());
    $('btn-tut-skip').addEventListener('click', () => this.sim.skipTutorial());

    // Concept Modal OK
    $('btn-concept-ok').addEventListener('click', () => {
      $('concept-modal').classList.add('hidden');
      this.sim.dismissConcept();
    });

    // Victory / Loss Buttons
    $('btn-continue-endless').addEventListener('click', () => {
      $('end-modal').classList.add('hidden');
      this.sim.continueEndless();
    });
    $('btn-restart-game').addEventListener('click', () => {
      $('end-modal').classList.add('hidden');
      this.clearSelection();
      this.sim.startNewGame(false);
    });
  }

  private showConceptModal(id: ConceptId): void {
    const content = CONCEPT_WIZARDS[id];
    if (!content) return;
    $('concept-tag').textContent = content.tag;
    $('concept-title').textContent = content.title;
    $('concept-plain').innerHTML = content.plainEnglish;
    $('concept-action').innerHTML = content.whatToDo;
    $('concept-realworld').innerHTML = content.realWorld;
    $('concept-modal').classList.remove('hidden');
  }

  private render(snap: SimSnapshot): void {
    // Screen visibility
    const isTitle = snap.screen === 'title';
    const isPlaying = snap.screen === 'playing';
    const isEnded = snap.screen === 'victory' || snap.screen === 'gameover';

    $('title-modal').classList.toggle('hidden', !isTitle);
    $('top-hud').classList.toggle('hidden', isTitle);
    $('bottom-hud').classList.toggle('hidden', !isPlaying);

    if (isEnded) {
      this.renderEndModal(snap);
    } else {
      $('end-modal').classList.add('hidden');
    }

    // Resources
    $('val-gold').textContent = String(snap.gold);
    $('val-grain').textContent = String(snap.grain);
    $('val-horses').textContent = String(snap.horses);
    $('val-morale').textContent = `${snap.morale}%`;

    $('pill-grain').classList.toggle('warn', snap.grain < 25);
    $('pill-morale').classList.toggle('warn', snap.morale < 45);

    // Season & Prosperity
    $('val-year').textContent = snap.endlessMode ? `Year ${snap.year}` : `Year ${snap.year}/5`;
    const seasonChip = $('val-season');
    seasonChip.textContent = snap.seasonName;
    seasonChip.classList.toggle('monsoon', snap.season === 'monsoon');

    $('bar-prosperity').style.width = `${snap.prosperity}%`;
    $('val-prosperity').textContent = `${snap.prosperity}%`;

    // Pause / Mute states
    $('btn-pause').textContent = snap.paused ? '▶' : '⏸';
    $('btn-mute').textContent = this.audio.isMuted() ? '🔇' : '🔊';

    // Sluice toggle highlights
    $('btn-flow-low').classList.toggle('active-toggle', snap.sluiceLevel === 'low');
    $('btn-flow-balanced').classList.toggle('active-toggle', snap.sluiceLevel === 'balanced');
    $('btn-flow-high').classList.toggle('active-toggle', snap.sluiceLevel === 'high');

    // Route toggle highlights & disrupted warnings
    const btnNorth = $('btn-route-north');
    const btnSouth = $('btn-route-south');
    btnNorth.classList.toggle('active-toggle', snap.activeRoute === 'north');
    btnSouth.classList.toggle('active-toggle', snap.activeRoute === 'south');
    btnNorth.textContent = snap.roads.north.disrupted ? '⚠ North Road' : '🛤 North Road';
    btnSouth.textContent = snap.roads.south.disrupted ? '⚠ South Road' : '🛤 South Road';

    // Alert Banner
    const alertEl = $('alert-strip');
    if (isPlaying && snap.activeAlert && !snap.tutorialActive) {
      alertEl.textContent = snap.activeAlert.text;
      alertEl.classList.remove('hidden');
      alertEl.classList.toggle('info', snap.activeAlert.severity === 'info');
    } else {
      alertEl.classList.add('hidden');
    }

    // Tutorial Box
    const tutBox = $('tutorial-box');
    if (isPlaying && snap.tutorialActive) {
      const step = TUTORIAL_STEPS[snap.tutorialStepIndex];
      const verb = this.isCoarsePointer ? 'Tap' : 'Click';
      $('tut-step-tag').textContent = `Steward Tour • Step ${snap.tutorialStepIndex + 1} of ${TUTORIAL_STEPS.length}`;
      $('tut-title').textContent = step.title;
      $('tut-desc').textContent = step.description.replace(/\bTap\b/g, verb);
      $('tut-goal').textContent = step.goalText.replace(/\bTap\b/g, verb);
      $('btn-tut-next').textContent =
        snap.tutorialStepIndex === TUTORIAL_STEPS.length - 1 ? 'Start Playing ▶' : 'Next →';
      tutBox.classList.remove('hidden');
    } else {
      tutBox.classList.add('hidden');
    }

    // Refresh contextual inspector if open
    if (this.selection && isPlaying) {
      this.renderInspector(snap);
    }
  }

  private renderInspector(snap: SimSnapshot): void {
    const card = $('inspector-card');
    if (!this.selection) {
      card.classList.add('hidden');
      return;
    }

    const titleEl = $('insp-title');
    const bodyEl = $('insp-body');
    const factEl = $('insp-fact');
    const actionsEl = $('insp-actions');
    actionsEl.innerHTML = '';

    if (this.selection.kind === 'site') {
      const site = snap.sites.find((s) => s.id === this.selection!.kind && false);
      void site;
      const found = snap.sites.find((s) => s.id === (this.selection as { kind: 'site'; id: string }).id);
      if (!found) {
        card.classList.add('hidden');
        return;
      }
      titleEl.textContent = `${found.name} ${found.level > 0 ? `(Lv.${found.level})` : '(Open Plot)'}`;
      bodyEl.textContent = found.description;
      factEl.textContent = `💡 Real-World Link: ${found.realWorldNote}`;

      if (found.level < found.maxLevel) {
        const cost = this.sim.getSiteUpgradeCost(found);
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.type = 'button';
        btn.textContent = found.level === 0 ? `Build (${cost} Gold)` : `Upgrade Lv.${found.level + 1} (${cost} Gold)`;
        btn.disabled = snap.gold < cost;
        btn.addEventListener('click', () => this.sim.buildOrUpgradeSite(found.id));
        actionsEl.appendChild(btn);
      } else {
        const done = document.createElement('span');
        done.style.color = '#6ee7b7';
        done.style.fontSize = '13px';
        done.textContent = '★ Fully Upgraded!';
        actionsEl.appendChild(done);
      }
    } else if (this.selection.kind === 'aqueduct') {
      const aq = snap.aqueducts.find((a) => a.id === (this.selection as { kind: 'aqueduct'; id: string }).id);
      if (!aq) return;
      const ter = snap.terraces.find((t) => t.id === aq.linkedTerraceId);
      titleEl.textContent = aq.name;
      const status = aq.overflowing
        ? '🌊 OVERFLOWING — Lower Sluice to LOW!'
        : aq.blocked
          ? '⚠ BLOCKED BY SILT — Clear immediately!'
          : '✓ Flowing cleanly';
      bodyEl.innerHTML = `
        <strong>Status:</strong> ${status}<br/>
        <strong>Silt Buildup:</strong> ${Math.round(aq.silt)}% &nbsp;|&nbsp;
        <strong>Basin Water:</strong> ${Math.round(aq.basinMoisture)}%<br/>
        <strong>Linked Crops:</strong> ${ter?.withered ? 'Withered (Dry!)' : 'Healthy Green'}
      `;
      factEl.textContent =
        '💡 Real-World Link: Clearing sediment (dredging) keeps canals flowing so downstream farms never run dry.';

      const clearBtn = document.createElement('button');
      clearBtn.className = 'btn btn-aqua';
      clearBtn.type = 'button';
      clearBtn.textContent = '🧹 Clear Silt (15 Gold)';
      clearBtn.disabled = snap.gold < 15 || (aq.silt < 15 && !aq.blocked);
      clearBtn.addEventListener('click', () => this.sim.clearSilt(aq.id));
      actionsEl.appendChild(clearBtn);

      if (aq.overflowing) {
        const lowBtn = document.createElement('button');
        lowBtn.className = 'btn btn-primary';
        lowBtn.type = 'button';
        lowBtn.textContent = '💧 Set Sluice Low';
        lowBtn.addEventListener('click', () => this.sim.setSluiceLevel('low'));
        actionsEl.appendChild(lowBtn);
      }
    } else if (this.selection.kind === 'road') {
      const rId = this.selection.id;
      const road = snap.roads[rId];
      titleEl.textContent = road.name;
      bodyEl.innerHTML = `
        <strong>Condition:</strong> ${road.disrupted ? '⚠ Temporarily Disrupted!' : road.paved ? '★ Paved Granite Road (+40% Speed)' : 'Standard Dirt Trail'}<br/>
        <strong>Active Route:</strong> ${snap.activeRoute === rId ? 'Yes (Caravans using this road)' : 'Standby Backup Route'}
      `;
      factEl.textContent =
        '💡 Real-World Link: Paved highways and backup routes make supply chains faster and resilient to storms.';

      const altId = rId === 'north' ? 'south' : 'north';
      if (road.disrupted && snap.activeRoute === rId) {
        const rerouteBtn = document.createElement('button');
        rerouteBtn.className = 'btn btn-primary';
        rerouteBtn.type = 'button';
        rerouteBtn.textContent = `↪ Reroute to ${altId === 'north' ? 'North' : 'South'} Road`;
        rerouteBtn.addEventListener('click', () => this.sim.setActiveRoute(altId));
        actionsEl.appendChild(rerouteBtn);
      }
      if (!road.paved) {
        const paveBtn = document.createElement('button');
        paveBtn.className = 'btn btn-emerald';
        paveBtn.type = 'button';
        paveBtn.textContent = '🧱 Pave Temple Road (40 Gold)';
        paveBtn.disabled = snap.gold < 40;
        paveBtn.addEventListener('click', () => this.sim.paveRoad(rId));
        actionsEl.appendChild(paveBtn);
      }
    } else if (this.selection.kind === 'sluice') {
      titleEl.textContent = 'Tungabhadra River Sluice Gate';
      bodyEl.innerHTML = `
        Controls water flowing into all 3 aqueducts.<br/>
        <strong>Low:</strong> Safe in Monsoons &amp; low silt.<br/>
        <strong>Balanced:</strong> Steady irrigation.<br/>
        <strong>High:</strong> Fast basin refill, faster silt.
      `;
      factEl.textContent =
        '💡 Real-World Link: Civil engineers regulate dam floodgates to balance irrigation needs against flood risks.';
    } else if (this.selection.kind === 'port') {
      titleEl.textContent = 'Coastal Trade Port Pass';
      bodyEl.textContent =
        'Gateway linking Deccan seaports to Hampi. Caravans bring Arabian horses, spices, and gems along the Temple Roads.';
      factEl.textContent =
        '💡 Real-World Link: Ports connect maritime global trade to inland cities via road and rail corridors.';
      const btn = document.createElement('button');
      btn.className = 'btn btn-primary';
      btn.type = 'button';
      btn.textContent = '🐎 Dispatch Caravan (20 Gold)';
      btn.disabled = snap.gold < 20;
      btn.addEventListener('click', () => this.sim.dispatchCaravan());
      actionsEl.appendChild(btn);
    }

    card.classList.remove('hidden');
  }

  private renderEndModal(snap: SimSnapshot): void {
    const isVictory = snap.screen === 'victory';
    $('end-crest').textContent = isVictory ? 'Royal Charter Fulfilled!' : 'Steward’s Debrief';
    $('end-title').textContent = isVictory ? 'Grand Capital of Vijayanagara!' : 'Hampi Needs Your Leadership';
    $('end-desc').textContent = snap.endReason;

    $('end-stats').innerHTML = `
      <div class="stat-box"><div class="s-val">${snap.prosperity}%</div><div class="s-lbl">Charter Prosperity</div></div>
      <div class="stat-box"><div class="s-val">${snap.caravansDelivered}</div><div class="s-lbl">Caravans Delivered</div></div>
      <div class="stat-box"><div class="s-val">${snap.siltClearedCount}</div><div class="s-lbl">Channels Dredged</div></div>
      <div class="stat-box"><div class="s-val">${snap.festivalsHosted}</div><div class="s-lbl">Festivals Hosted</div></div>
    `;

    $('end-takeaway').innerHTML = isVictory
      ? '<strong>What You Mastered:</strong> Just like real urban planners and civil engineers, you balanced water infrastructure (aqueducts &amp; stepwells), resilient supply chains (caravan rerouting), and community morale!'
      : '<strong>Steward’s Tip:</strong> Build a Stepwell early to buffer your crop terraces, lower the Sluice Gate to <em>Low</em> during Monsoon Surges, and keep a small Gold reserve to clear silt quickly.';

    $('btn-continue-endless').classList.toggle('hidden', !isVictory);
    $('end-modal').classList.remove('hidden');
  }
}
