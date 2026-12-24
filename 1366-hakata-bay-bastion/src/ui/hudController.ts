import { CLANS, GLOSSARY_ENTRIES, SECTORS, UPGRADES } from '../data/campaignData';
import type { HakataSimulation } from '../game/simulation';
import type { SoundManager } from '../audio/soundManager';
import type { ClanId, EduPopup, GameStateSnapshot, SaveData, UpgradeId } from '../types';

export class HudController {
  private sim: HakataSimulation;
  private soundMgr: SoundManager;
  private saveData: SaveData;

  // DOM containers
  private titleOverlay: HTMLElement;
  private hudLayer: HTMLElement;
  private tutorialCard: HTMLElement;
  private eduModal: HTMLElement;
  private armoryModal: HTMLElement;
  private glossaryModal: HTMLElement;
  private endModal: HTMLElement;
  private toastContainer: HTMLElement;

  // HUD readouts
  private yearWaveEl: HTMLElement;
  private integrityEl: HTMLElement;
  private stoneEl: HTMLElement;
  private logisticsEl: HTMLElement;
  private patrolEl: HTMLElement;
  private medalsEl: HTMLElement;
  private tideBadgeEl: HTMLElement;
  private muteBtn: HTMLButtonElement;
  private waveBtn: HTMLButtonElement;
  private armoryBtn: HTMLButtonElement;

  private clanButtons = new Map<ClanId, HTMLButtonElement>();
  private armoryOpen = false;
  private glossaryOpen = false;

  constructor(sim: HakataSimulation, soundMgr: SoundManager, saveData: SaveData) {
    this.sim = sim;
    this.soundMgr = soundMgr;
    this.saveData = saveData;

    this.titleOverlay = document.getElementById('title-overlay')!;
    this.hudLayer = document.getElementById('hud-layer')!;
    this.tutorialCard = document.getElementById('tutorial-card')!;
    this.eduModal = document.getElementById('edu-modal')!;
    this.armoryModal = document.getElementById('armory-modal')!;
    this.glossaryModal = document.getElementById('glossary-modal')!;
    this.endModal = document.getElementById('end-modal')!;
    this.toastContainer = document.getElementById('toast-container')!;

    this.yearWaveEl = document.getElementById('hud-year-wave')!;
    this.integrityEl = document.getElementById('hud-integrity')!;
    this.stoneEl = document.getElementById('hud-stone')!;
    this.logisticsEl = document.getElementById('hud-logistics')!;
    this.patrolEl = document.getElementById('hud-patrol')!;
    this.medalsEl = document.getElementById('hud-medals')!;
    this.tideBadgeEl = document.getElementById('hud-tide')!;
    this.muteBtn = document.getElementById('btn-mute') as HTMLButtonElement;
    this.waveBtn = document.getElementById('btn-wave') as HTMLButtonElement;
    this.armoryBtn = document.getElementById('btn-armory') as HTMLButtonElement;

    this.buildClanDock();
    this.buildGlossaryContent();
    this.bindControls();
    this.bindSimEvents();
    this.updateTitleBestRecord();
    this.syncState(this.sim.getSnapshot());
  }

  public setSaveData(save: SaveData): void {
    this.saveData = save;
    this.updateTitleBestRecord();
  }

  private updateTitleBestRecord(): void {
    const el = document.getElementById('title-best-record');
    if (!el) return;
    if (this.saveData.highScore > 0) {
      el.textContent = `Best Score: ${this.saveData.highScore} · Campaigns Won: ${this.saveData.victories}`;
      el.style.display = 'inline-block';
    } else {
      el.style.display = 'none';
    }
  }

  private buildClanDock(): void {
    const dock = document.getElementById('clan-dock')!;
    dock.innerHTML = '';
    for (const clan of CLANS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'clan-btn';
      btn.dataset.clanId = clan.id;
      btn.innerHTML = `
        <img class="clan-mon-img" src="${clan.monIconPath}" alt="${clan.name} crest" />
        <div class="clan-meta">
          <span class="clan-name">${clan.name.replace(' Clan', '')}</span>
          <span class="clan-sector" data-role="sector">Reserve</span>
        </div>
      `;
      btn.title = `${clan.name} (${clan.title}): ${clan.traitSummary}`;
      btn.addEventListener('click', () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playClick();
        this.sim.selectClan(clan.id);
      });
      dock.appendChild(btn);
      this.clanButtons.set(clan.id, btn);
    }
  }

  private buildGlossaryContent(): void {
    const list = document.getElementById('glossary-list')!;
    list.innerHTML = GLOSSARY_ENTRIES.map(
      (entry) => `
      <div class="glossary-item">
        <div class="glossary-term-row">
          <strong>${entry.term}</strong>
          ${entry.pronunciation ? `<span class="glossary-pron">(${entry.pronunciation})</span>` : ''}
        </div>
        <p class="glossary-def">${entry.definition}</p>
        <p class="glossary-role"><em>In Hakata Bay Bastion:</em> ${entry.inGameRole}</p>
      </div>
    `
    ).join('');
  }

  private bindControls(): void {
    const startBtn = document.getElementById('btn-start-campaign')!;
    startBtn.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.playClanAssign();
      this.sim.startNewCampaign(false);
    });

    const quickStartBtn = document.getElementById('btn-quick-start')!;
    quickStartBtn.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.playClanAssign();
      this.sim.startNewCampaign(true);
    });

    this.muteBtn.addEventListener('click', () => {
      const muted = this.soundMgr.toggleMute();
      this.muteBtn.textContent = muted ? '🔇 Muted' : '🔊 Sound';
    });

    this.waveBtn.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.sim.launchWaveEarly();
    });

    this.armoryBtn.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.playClick();
      this.toggleArmory(true);
    });

    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.playClick();
      this.toggleGlossary(true);
    });

    document.getElementById('btn-close-armory')!.addEventListener('click', () => {
      this.soundMgr.playClick();
      this.toggleArmory(false);
    });

    document.getElementById('btn-close-glossary')!.addEventListener('click', () => {
      this.soundMgr.playClick();
      this.toggleGlossary(false);
    });

    document.getElementById('btn-tutorial-skip')!.addEventListener('click', () => {
      this.soundMgr.playClick();
      this.sim.skipTutorial();
    });

    document.getElementById('btn-edu-dismiss')!.addEventListener('click', () => {
      this.soundMgr.playClick();
      this.sim.dismissPopup();
    });

    document.getElementById('btn-play-again')!.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.playClanAssign();
      this.endModal.classList.add('hidden');
      this.sim.startNewCampaign(true);
    });

    // Keyboard shortcuts for desktop accessibility
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.soundMgr.unlockAndStartBgm();
        this.sim.startNewCampaign(false);
        return;
      }
      if (this.sim.screen !== 'playing') return;
      if (e.key === '1') this.sim.selectClan('shoni');
      else if (e.key === '2') this.sim.selectClan('otomo');
      else if (e.key === '3') this.sim.selectClan('shimazu');
      else if (e.key === 'm' || e.key === 'M') {
        const muted = this.soundMgr.toggleMute();
        this.muteBtn.textContent = muted ? '🔇 Muted' : '🔊 Sound';
      } else if (e.key === 'Escape') {
        this.toggleArmory(false);
        this.toggleGlossary(false);
        this.sim.setTool('build');
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', (state) => this.syncState(state));
    this.sim.on('eduPopup', (popup) => this.showEduPopup(popup));
    this.sim.on('toast', (msg, tone) => this.showToast(msg, tone ?? 'info'));
    this.sim.on('gameOver', (victory, state) => this.showEndScreen(victory, state));
  }

  private toggleArmory(open: boolean): void {
    this.armoryOpen = open;
    if (open) {
      this.glossaryOpen = false;
      this.glossaryModal.classList.add('hidden');
      this.renderArmoryCards();
      this.armoryModal.classList.remove('hidden');
      this.sim.paused = true;
    } else {
      this.armoryModal.classList.add('hidden');
      this.sim.paused = false;
    }
  }

  private toggleGlossary(open: boolean): void {
    this.glossaryOpen = open;
    if (open) {
      this.armoryOpen = false;
      this.armoryModal.classList.add('hidden');
      this.glossaryModal.classList.remove('hidden');
      this.sim.paused = true;
    } else {
      this.glossaryModal.classList.add('hidden');
      this.sim.paused = false;
    }
  }

  private renderArmoryCards(): void {
    const list = document.getElementById('armory-list')!;
    const medalCountEl = document.getElementById('armory-medal-count')!;
    medalCountEl.textContent = `${this.sim.medals}`;

    list.innerHTML = '';
    for (const upg of UPGRADES) {
      const level = this.sim.upgrades[upg.id];
      const maxed = level >= upg.maxLevel;
      const canAfford = this.sim.medals >= upg.baseMedalCost && !maxed;

      const card = document.createElement('div');
      card.className = 'armory-card';
      card.innerHTML = `
        <div class="armory-card-head">
          <h4>${upg.name}</h4>
          <span class="armory-lvl">Lv. ${level} / ${upg.maxLevel}</span>
        </div>
        <p class="armory-desc">${upg.description}</p>
        <p class="armory-note"><strong>History & Logistics:</strong> ${upg.realWorldNote}</p>
        <button type="button" class="scroll-btn primary" ${canAfford ? '' : 'disabled'}>
          ${maxed ? 'Fully Upgraded' : `Upgrade (${upg.baseMedalCost} Medal)`}
        </button>
      `;

      const btn = card.querySelector('button')!;
      btn.addEventListener('click', () => {
        if (this.sim.purchaseUpgrade(upg.id as UpgradeId)) {
          this.soundMgr.playMedal();
          this.renderArmoryCards();
        }
      });
      list.appendChild(card);
    }
  }

  private showEduPopup(popup: EduPopup): void {
    document.getElementById('edu-title')!.textContent = popup.title;
    document.getElementById('edu-subtitle')!.textContent = popup.subtitle;
    document.getElementById('edu-body')!.textContent = popup.body;
    document.getElementById('edu-vocab-term')!.textContent = popup.vocabTerm;
    document.getElementById('edu-vocab-def')!.textContent = popup.vocabDef;
    document.getElementById('edu-realworld')!.textContent = popup.realWorldLink;
    this.eduModal.classList.remove('hidden');
  }

  private showEndScreen(victory: boolean, state: GameStateSnapshot): void {
    this.toggleArmory(false);
    this.toggleGlossary(false);
    this.eduModal.classList.add('hidden');
    this.tutorialCard.classList.add('hidden');

    document.getElementById('end-title')!.textContent = victory
      ? 'Hakata Bay Secured! (1274–1281)'
      : 'Coastal Line Breached';
    document.getElementById('end-summary')!.textContent = victory
      ? 'Your Genko Borui stone bastion and Kyushu clan garrisons stood firm through the 1281 storm, protecting the coast through smart logistics and teamwork!'
      : 'Enemy landing craft overwhelmed an unsealed stretch of Hakata Bay. Seal coastal beaches early and shift clan patrols to threatened sectors!';

    document.getElementById('end-stats')!.innerHTML = `
      <div><span>Final Score</span><strong>${state.score}</strong></div>
      <div><span>Coastal Integrity</span><strong>${state.lives}%</strong></div>
      <div><span>Walls Built</span><strong>${state.wallsBuilt} / ${state.totalBeaches}</strong></div>
      <div><span>Ships Repelled</span><strong>${state.shipsRepelled}</strong></div>
      <div><span>Medals Earned</span><strong>${state.totalMedalsEarned}</strong></div>
    `;
    this.endModal.classList.remove('hidden');
  }

  private showToast(message: string, tone: 'info' | 'good' | 'warn'): void {
    const el = document.createElement('div');
    el.className = `toast toast-${tone}`;
    el.textContent = message;
    this.toastContainer.appendChild(el);
    while (this.toastContainer.children.length > 3) {
      this.toastContainer.firstElementChild?.remove();
    }
    window.setTimeout(() => {
      el.classList.add('toast-fade');
      window.setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  public syncState(state: GameStateSnapshot): void {
    // Toggle Title vs Active HUD
    const isTitle = state.screen === 'title';
    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudLayer.classList.toggle('hidden', isTitle);

    if (isTitle) return;

    // Top HUD readouts
    this.yearWaveEl.textContent = `${state.year} · Wave ${state.wave}/${state.totalWaves}`;
    this.integrityEl.textContent = `${state.lives}%`;
    this.integrityEl.classList.toggle('danger', state.lives <= 35);
    this.stoneEl.textContent = `${state.stone}`;
    this.logisticsEl.textContent = `+${state.stoneIncome} / -${state.stoneUpkeep}/s`;
    this.patrolEl.textContent = `${state.patrolCoverage}%`;
    this.medalsEl.textContent = `${state.medals}`;

    // Tide indicator
    if (state.tide === 'rough') {
      this.tideBadgeEl.textContent = `🌊 Rough Tide (${state.tideTimer}s)`;
      this.tideBadgeEl.className = 'hud-pill tide-rough';
    } else {
      this.tideBadgeEl.textContent = '⛵ Calm Bay';
      this.tideBadgeEl.className = 'hud-pill tide-calm';
    }

    // Wave / Sound Drum button
    if (state.phase === 'build') {
      this.waveBtn.disabled = false;
      this.waveBtn.textContent =
        state.tutorialActive && state.tutorialStepIndex < 3
          ? '🥁 Sound Drum'
          : `🥁 Wave ${state.wave} (${state.phaseTimer}s)`;
      this.waveBtn.classList.add('ready');
    } else {
      this.waveBtn.disabled = true;
      this.waveBtn.textContent = `⚔️ Fleet Active (${state.activeShips})`;
      this.waveBtn.classList.remove('ready');
    }

    // Armory button badge
    this.armoryBtn.textContent = state.medals > 0 ? `🏅 Armory (${state.medals})` : '🏅 Armory';
    this.armoryBtn.classList.toggle('has-medals', state.medals > 0);

    // Sync Clan Dock buttons
    for (const clan of CLANS) {
      const btn = this.clanButtons.get(clan.id);
      if (!btn) continue;
      const rt = this.sim.clans[clan.id];
      const secName = rt.sectorId ? SECTORS.find((s) => s.id === rt.sectorId)?.name ?? 'Stationed' : 'Reserve';
      const sectorSpan = btn.querySelector('[data-role="sector"]');
      if (sectorSpan) {
        sectorSpan.textContent = rt.marchTimer > 0 ? `→ ${secName}` : secName;
      }
      btn.classList.toggle('selected', state.selectedClanId === clan.id && state.selectedTool === 'assign');
    }

    // Interactive Tutorial Card
    const tutStep = this.sim.getCurrentTutorialStep();
    if (tutStep && state.screen === 'playing' && !this.sim.activePopup && !this.armoryOpen && !this.glossaryOpen) {
      this.tutorialCard.classList.remove('hidden');
      document.getElementById('tut-title')!.textContent = tutStep.title;
      document.getElementById('tut-body')!.textContent = tutStep.body;
      document.getElementById('tut-hint')!.textContent = tutStep.actionHint;
      const vocabBox = document.getElementById('tut-vocab')!;
      if (tutStep.vocabTerm && tutStep.vocabDef) {
        vocabBox.style.display = 'block';
        vocabBox.innerHTML = `<strong>${tutStep.vocabTerm}:</strong> ${tutStep.vocabDef}`;
      } else {
        vocabBox.style.display = 'none';
      }
    } else {
      this.tutorialCard.classList.add('hidden');
    }

    // Hide edu modal if dismissed
    if (!this.sim.activePopup) {
      this.eduModal.classList.add('hidden');
    }

    // Mute label sync
    this.muteBtn.textContent = this.soundMgr.isMuted() ? '🔇 Muted' : '🔊 Sound';
  }
}
