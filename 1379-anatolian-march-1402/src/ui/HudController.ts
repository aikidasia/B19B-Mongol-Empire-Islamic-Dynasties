import { GLOSSARY_TERMS, RIVAL_WAYPOINTS, getGlossaryById, getNodeById } from '../data/campaignData';
import type { SoundController } from '../audio/SoundController';
import type { Simulation } from '../engine/Simulation';
import type { CampaignState } from '../types';

export class HudController {
  private sim: Simulation;
  private sound: SoundController;

  // Overlays & Containers
  private titleOverlay = document.getElementById('title-overlay')!;
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private advisorModal = document.getElementById('advisor-modal')!;
  private glossaryModal = document.getElementById('glossary-modal')!;
  private debriefModal = document.getElementById('debrief-modal')!;

  // Gauges
  private gaugeWater = document.getElementById('gauge-water')!;
  private gaugeEndurance = document.getElementById('gauge-endurance')!;
  private gaugeMorale = document.getElementById('gauge-morale')!;
  private valWater = document.getElementById('val-water')!;
  private valEndurance = document.getElementById('val-endurance')!;
  private valMorale = document.getElementById('val-morale')!;
  private barWater = document.getElementById('bar-water')!;
  private barEndurance = document.getElementById('bar-endurance')!;
  private barMorale = document.getElementById('bar-morale')!;

  // Timeline & Weather
  private valDay = document.getElementById('val-day')!;
  private valWeek = document.getElementById('val-week')!;
  private timelineSteps = document.getElementById('timeline-steps')!;
  private weatherBadge = document.getElementById('weather-badge')!;
  private timelineLogBanner = document.getElementById('timeline-log-banner')!;
  private timelineLogText = document.getElementById('timeline-log-text')!;

  // Tools
  private btnCompare = document.getElementById('btn-compare')!;
  private btnMute = document.getElementById('btn-mute')!;

  // Bottom Dock
  private dockTitle = document.getElementById('dock-title')!;
  private dockDesc = document.getElementById('dock-desc')!;
  private dockChips = document.getElementById('dock-chips')!;
  private dockActions = document.getElementById('dock-actions')!;
  private rivalStatus = document.getElementById('rival-status')!;

  // Advisor Modal Elements
  private advisorTag = document.getElementById('advisor-tag')!;
  private advisorTitle = document.getElementById('advisor-title')!;
  private advisorBody = document.getElementById('advisor-body')!;
  private inlineDefBox = document.getElementById('inline-def-box')!;
  private advisorRealworld = document.getElementById('advisor-realworld')!;
  private advisorStepDots = document.getElementById('advisor-step-dots')!;
  private btnAdvisorSkip = document.getElementById('btn-advisor-skip')!;
  private btnAdvisorNext = document.getElementById('btn-advisor-next')!;

  // Debrief Modal Elements
  private debriefTag = document.getElementById('debrief-tag')!;
  private debriefTitle = document.getElementById('debrief-title')!;
  private debriefSummary = document.getElementById('debrief-summary')!;
  private debriefStats = document.getElementById('debrief-stats')!;
  private debriefHistory = document.getElementById('debrief-history')!;

  constructor(sim: Simulation, sound: SoundController) {
    this.sim = sim;
    this.sound = sound;
    this.populateGlossary();
    this.bindEvents();
    this.render(this.sim.state);
  }

  private bindEvents(): void {
    const startBtn = document.getElementById('btn-start-game')!;
    startBtn.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('click');
      this.sim.startCampaign(false);
    });

    document.getElementById('btn-title-glossary')!.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('click');
      this.openGlossary();
    });

    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      this.sound.playSfx('click');
      this.openGlossary();
    });

    document.getElementById('btn-debrief-glossary')!.addEventListener('click', () => {
      this.sound.playSfx('click');
      this.openGlossary();
    });

    document.getElementById('btn-glossary-close')!.addEventListener('click', () => {
      this.sound.playSfx('click');
      this.glossaryModal.classList.add('hidden');
      this.syncHudVisibility(this.sim.state);
    });

    this.btnCompare.addEventListener('click', () => {
      this.sim.toggleCompareRoutes();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    document.getElementById('btn-close-log')!.addEventListener('click', () => {
      this.sim.inspectTimelinePhase(null);
    });

    this.btnAdvisorNext.addEventListener('click', () => {
      this.sim.dismissPopup(false);
    });

    this.btnAdvisorSkip.addEventListener('click', () => {
      this.sim.dismissPopup(true);
    });

    document.getElementById('btn-replay')!.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.playSfx('click');
      this.debriefModal.classList.add('hidden');
      this.sim.startCampaign(true);
    });

    // Keyboard shortcuts (Enter/Space to start or continue advisor)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (this.sim.state.screen === 'title' && this.glossaryModal.classList.contains('hidden')) {
          e.preventDefault();
          this.sound.unlockAndStartBgm();
          this.sim.startCampaign(false);
        } else if (this.sim.state.activePopup && this.glossaryModal.classList.contains('hidden')) {
          e.preventDefault();
          this.sim.dismissPopup(false);
        }
      } else if (e.key === 'Escape' && !this.glossaryModal.classList.contains('hidden')) {
        this.glossaryModal.classList.add('hidden');
        this.syncHudVisibility(this.sim.state);
      }
    });

    this.sim.on('stateChanged', (state: CampaignState) => this.render(state));
  }

  private populateGlossary(): void {
    const list = document.getElementById('glossary-list')!;
    list.innerHTML = '';
    for (const item of GLOSSARY_TERMS) {
      const div = document.createElement('div');
      div.className = 'glossary-item';
      div.innerHTML = `
        <h4>${item.term}</h4>
        <p>${item.definition}</p>
        <div class="rw-line">Real-World Link: ${item.realWorld}</div>
      `;
      list.appendChild(div);
    }
  }

  private openGlossary(): void {
    this.glossaryModal.classList.remove('hidden');
    this.syncHudVisibility(this.sim.state);
  }

  private syncHudVisibility(state: CampaignState): void {
    const anyModalOpen =
      !this.glossaryModal.classList.contains('hidden') ||
      (state.screen === 'playing' && state.activePopup !== null) ||
      state.screen === 'gameover';

    if (state.screen === 'title' || anyModalOpen) {
      this.hudTop.classList.add('hidden');
      this.hudBottom.classList.add('hidden');
    } else {
      this.hudTop.classList.remove('hidden');
      this.hudBottom.classList.remove('hidden');
    }
  }

  public render(state: CampaignState): void {
    // 1. Title vs Playing vs GameOver visibility
    if (state.screen === 'title') {
      this.titleOverlay.classList.remove('hidden');
      this.hudTop.classList.add('hidden');
      this.hudBottom.classList.add('hidden');
      this.advisorModal.classList.add('hidden');
      this.debriefModal.classList.add('hidden');
      return;
    }

    this.titleOverlay.classList.add('hidden');
    this.syncHudVisibility(state);

    // 2. Gauges
    this.valWater.textContent = `${state.water}%`;
    this.barWater.style.width = `${state.water}%`;
    this.gaugeWater.classList.toggle('low-alert', state.water <= 30);

    this.valEndurance.textContent = `${state.endurance}%`;
    this.barEndurance.style.width = `${state.endurance}%`;
    this.gaugeEndurance.classList.toggle('low-alert', state.endurance <= 30);

    this.valMorale.textContent = `${state.morale}%`;
    this.barMorale.style.width = `${state.morale}%`;
    this.gaugeMorale.classList.toggle('low-alert', state.morale <= 30);

    // 3. Timeline & Weather
    this.valDay.textContent = `Day ${state.day} / ${state.maxDays}`;
    this.valWeek.textContent = `Week ${state.week} • Phase ${state.phase}`;
    this.btnCompare.classList.toggle('active', state.compareRoutes);
    this.btnCompare.textContent = state.compareRoutes ? 'Comparing Routes' : 'Compare Routes';
    this.btnMute.textContent = this.sound.isMuted() ? 'Sound: Off' : 'Sound: On';

    if (state.weather === 'dust_storm') {
      this.weatherBadge.textContent = 'Dust Storm! (Halted)';
      this.weatherBadge.className = 'weather-badge storm';
    } else if (state.stormForecast) {
      this.weatherBadge.textContent = 'Storm Brewing Next';
      this.weatherBadge.className = 'weather-badge forecast';
    } else {
      this.weatherBadge.textContent = 'Clear Skies';
      this.weatherBadge.className = 'weather-badge';
    }

    // Timeline Phase Stepper Pills
    this.timelineSteps.innerHTML = '';
    const maxPills = Math.max(6, state.history.length);
    for (let i = 0; i < maxPills; i++) {
      const entry = state.history[i];
      const pill = document.createElement('button');
      pill.className = 'step-pill';
      if (entry) {
        pill.textContent = `D${entry.day}`;
        pill.title = `${entry.actionLabel} (${entry.nodeName})`;
        if (entry.phase === state.phase) {
          pill.classList.add('current');
        } else {
          pill.classList.add('past');
        }
        if (state.inspectingPhase === entry.phase) {
          pill.classList.add('selected-log');
        }
        pill.addEventListener('click', () => {
          this.sim.inspectTimelinePhase(entry.phase);
        });
      } else {
        pill.textContent = `W${Math.min(6, i + 1)}`;
        pill.disabled = true;
      }
      this.timelineSteps.appendChild(pill);
    }

    // Timeline Scrubber Log Banner
    if (state.inspectingPhase !== null) {
      const logEntry = state.history.find((h) => h.phase === state.inspectingPhase);
      if (logEntry) {
        this.timelineLogText.textContent = `Day ${logEntry.day} (Week ${logEntry.week}) — ${logEntry.actionLabel}: ${logEntry.summary} [Water ${logEntry.water}%, Endurance ${logEntry.endurance}%]`;
        this.timelineLogBanner.classList.remove('hidden');
      } else {
        this.timelineLogBanner.classList.add('hidden');
      }
    } else {
      this.timelineLogBanner.classList.add('hidden');
    }

    // 4. Rival Pill
    const rWp = RIVAL_WAYPOINTS[state.rivalNodeIndex] ?? RIVAL_WAYPOINTS[0];
    this.rivalStatus.textContent = `${rWp.label} • Endurance ${state.rivalEndurance}%`;

    // 5. Bottom Action Dock
    this.renderDock(state);

    // 6. Advisor Modal
    this.renderAdvisor(state);

    // 7. Debrief Modal
    if (state.screen === 'gameover') {
      this.renderDebrief(state);
    } else {
      this.debriefModal.classList.add('hidden');
    }
  }

  private renderDock(state: CampaignState): void {
    const curNode = getNodeById(state.currentNodeId)!;
    this.dockChips.innerHTML = '';
    this.dockActions.innerHTML = '';

    // Dust Storm halts marching
    if (state.weather === 'dust_storm') {
      this.dockTitle.textContent = `Dust Storm at ${curNode.name}`;
      this.dockDesc.textContent =
        'Blinding sand halts all marching across the plateau! Shelter your column and ration supplies until skies clear.';
      const sheltered =
        curNode.kind === 'spring' ||
        curNode.kind === 'depot' ||
        state.capturedSupplyIds.includes(curNode.id);
      this.addChip(`+2 Days`, 'warn');
      this.addChip(sheltered ? 'Water -4% (Sheltered)' : 'Water -10% (Exposed)', sheltered ? 'good' : 'warn');
      this.addChip(sheltered ? 'Endurance -3%' : 'Endurance -8%', 'warn');

      const shelterBtn = document.createElement('button');
      shelterBtn.className = 'btn btn-primary';
      shelterBtn.textContent = 'Shelter & Ration';
      shelterBtn.addEventListener('click', () => this.sim.executeAction('shelter_storm'));
      this.dockActions.appendChild(shelterBtn);
      return;
    }

    // If a destination node is selected on the map
    if (state.selectedNodeId) {
      const target = getNodeById(state.selectedNodeId)!;
      const projections = this.sim.getMoveProjections(target.id);
      this.dockTitle.textContent = `Route to ${target.name}`;
      this.dockDesc.textContent = target.description;

      const forced = projections.find((p) => p.actionType === 'forced_march');
      const alt = projections.find((p) => p.actionType === 'flank_capture' || p.actionType === 'standard_march');

      if (forced?.slowdownApplied) {
        this.addChip('Low Water Slowdown (+2d)', 'warn');
      }
      if (alt?.deniesRival) {
        this.addChip('Water-Well Denial!', 'good');
      }

      if (forced) {
        const b = document.createElement('button');
        b.className = 'btn btn-primary';
        const wStr = forced.waterDelta >= 0 ? `+${forced.waterDelta}%W` : `${forced.waterDelta}%W`;
        b.textContent = `Forced March (${forced.days}d, ${wStr})`;
        b.addEventListener('click', () => this.sim.executeAction('forced_march', target.id));
        this.dockActions.appendChild(b);
      }

      if (alt) {
        const b = document.createElement('button');
        b.className = alt.actionType === 'flank_capture' ? 'btn btn-flank' : 'btn btn-secondary';
        const wStr = alt.waterDelta >= 0 ? `+${alt.waterDelta}%W` : `${alt.waterDelta}%W`;
        b.textContent =
          alt.actionType === 'flank_capture'
            ? `Flank Capture (${alt.days}d, ${wStr})`
            : `Paced March (${alt.days}d, ${wStr})`;
        b.addEventListener('click', () => this.sim.executeAction(alt.actionType, target.id));
        this.dockActions.appendChild(b);
      }
      return;
    }

    // Default: at current camp, prompting to tap a glowing node or Rest & Scout
    this.dockTitle.textContent = `Current Camp: ${curNode.name}`;
    this.dockDesc.textContent =
      'Tap a glowing destination on the map to march, or toggle "Compare Routes" to weigh Direct vs. Flanking paths.';

    if (state.water <= 30) {
      this.addChip('Warning: Low Water Slowdown Active!', 'warn');
    } else {
      this.addChip('Tap glowing map landmarks', 'good');
    }

    const restBtn = document.createElement('button');
    restBtn.className = 'btn btn-secondary';
    restBtn.textContent = 'Rest & Scout (+2d, +18% End)';
    restBtn.addEventListener('click', () => this.sim.executeAction('rest_scout'));
    this.dockActions.appendChild(restBtn);
  }

  private addChip(text: string, variant: '' | 'good' | 'warn' = ''): void {
    const span = document.createElement('span');
    span.className = `chip ${variant}`.trim();
    span.textContent = text;
    this.dockChips.appendChild(span);
  }

  private renderAdvisor(state: CampaignState): void {
    const popup = state.activePopup;
    if (!popup || state.screen !== 'playing') {
      this.advisorModal.classList.add('hidden');
      return;
    }

    this.advisorModal.classList.remove('hidden');
    this.advisorTag.textContent = popup.tag;
    this.advisorTitle.textContent = popup.title;
    this.inlineDefBox.classList.add('hidden');
    this.inlineDefBox.textContent = '';

    this.advisorBody.innerHTML = '';
    for (const pText of popup.paragraphs) {
      const p = document.createElement('p');
      p.textContent = pText;
      this.advisorBody.appendChild(p);
    }

    // Add clickable vocabulary chips
    if (popup.vocabIds.length > 0) {
      const wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexWrap = 'wrap';
      wrap.style.gap = '6px';
      wrap.style.alignItems = 'center';
      wrap.style.marginTop = '6px';

      const lbl = document.createElement('span');
      lbl.style.fontSize = '12px';
      lbl.style.fontWeight = '700';
      lbl.style.color = '#5a4231';
      lbl.textContent = 'Tap to define:';
      wrap.appendChild(lbl);

      for (const vid of popup.vocabIds) {
        const term = getGlossaryById(vid);
        if (!term) continue;
        const btn = document.createElement('button');
        btn.className = 'vocab-term-btn';
        btn.textContent = term.term;
        btn.addEventListener('click', () => {
          this.sound.playSfx('click');
          this.inlineDefBox.innerHTML = `<strong>${term.term}:</strong> ${term.definition}`;
          this.inlineDefBox.classList.remove('hidden');
        });
        wrap.appendChild(btn);
      }
      this.advisorBody.appendChild(wrap);
    }

    if (popup.realWorld) {
      this.advisorRealworld.textContent = popup.realWorld;
      this.advisorRealworld.classList.remove('hidden');
    } else {
      this.advisorRealworld.classList.add('hidden');
    }

    if (popup.isOnboarding && popup.stepIndex && popup.totalSteps) {
      this.advisorStepDots.textContent = `Briefing ${popup.stepIndex} / ${popup.totalSteps}`;
      this.btnAdvisorSkip.classList.remove('hidden');
      this.btnAdvisorNext.textContent = popup.stepIndex === popup.totalSteps ? 'Start Planning' : 'Next Step';
    } else {
      this.advisorStepDots.textContent = 'Advisor Field Note';
      this.btnAdvisorSkip.classList.add('hidden');
      this.btnAdvisorNext.textContent = 'Got It';
    }
  }

  private renderDebrief(state: CampaignState): void {
    this.debriefModal.classList.remove('hidden');
    const won = state.outcome === 'victory';

    this.debriefTag.textContent = won
      ? `Strategic Victory • Logistics Grade ${state.grade}`
      : 'Campaign Stalled • Operational Debrief';
    this.debriefTitle.textContent = won
      ? 'Ankara Citadel Reached!'
      : state.outcome === 'defeat_water'
        ? 'Water Supplies Exhausted'
        : state.outcome === 'defeat_endurance'
          ? 'Column Collapsed From Fatigue'
          : 'Campaign Window Missed (Day 42)';

    this.debriefSummary.innerHTML = won
      ? `<p>You guided your column across the Anatolian plateau in <strong>${state.day} days</strong>, securing <strong>${state.capturedSupplyIds.length} water/supply bases</strong> and arriving with <strong>${state.water}% Water</strong> and <strong>${state.endurance}% Endurance</strong>.</p>`
      : `<p>Your campaign stalled on <strong>Day ${state.day}</strong> before securing Ankara with a ready force. On an arid plateau, pushing too fast without securing springs triggers rapid attrition and exhaustion slowdowns.</p>`;

    this.debriefStats.innerHTML = `
      <div class="stat-card"><span class="stat-label">Days Used</span><span class="stat-val">${state.day} / ${state.maxDays}</span></div>
      <div class="stat-card"><span class="stat-label">Springs / Bases Secured</span><span class="stat-val">${state.capturedSupplyIds.length} / 3</span></div>
      <div class="stat-card"><span class="stat-label">Final Water / Endurance</span><span class="stat-val">${state.water}% / ${state.endurance}%</span></div>
      <div class="stat-card"><span class="stat-label">Bayezid Rival Endurance</span><span class="stat-val">${state.rivalEndurance}%</span></div>
    `;

    this.debriefHistory.innerHTML = `
      <strong>1402 Historical Comparison:</strong> In July 1402, Timur avoided a direct frontal charge and instead swung south through Kayseri and Kırşehir to secure water and supplies. By controlling the Çubuk valley springs near Ankara, Timur forced Bayezid's army into an exhausting counter-march—proving that <em>operational geography and water logistics</em> can decide a campaign before battle even begins.
    `;
  }
}
