import { TERRAIN_LABELS } from '../data/campaignData';
import { TacticalAudio } from '../systems/audioManager';
import { TacticalSimulation } from '../systems/simulation';
import { BriefingTopic, OrderType } from '../types';

export class HudController {
  private sim: TacticalSimulation;
  private audio: TacticalAudio;
  private isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;

  private topHud = document.getElementById('top-hud')!;
  private bottomHud = document.getElementById('bottom-hud')!;
  private alertBanner = document.getElementById('alert-banner')!;
  private alertBadge = document.getElementById('alert-badge')!;
  private alertText = document.getElementById('alert-text')!;
  private btnSkipTutorial = document.getElementById('btn-skip-tutorial')!;

  private phaseNameEl = document.getElementById('hud-phase-name')!;
  private phaseTimerEl = document.getElementById('hud-phase-timer')!;
  private phaseFillEl = document.getElementById('hud-phase-fill')!;
  private couriersEl = document.getElementById('hud-couriers')!;
  private scoreEl = document.getElementById('hud-score')!;

  private selNameEl = document.getElementById('sel-banner-name')!;
  private selMetaEl = document.getElementById('sel-banner-meta')!;
  private orderBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('.order-btn'));
  private dashBtn = document.getElementById('btn-speed-dash') as HTMLButtonElement;
  private dashSubLabel = document.getElementById('dash-sub-label')!;
  private dashMeterFill = document.getElementById('dash-meter-fill')!;

  private titleOverlay = document.getElementById('title-overlay')!;
  private titleBestScore = document.getElementById('title-best-score')!;
  private btnStart = document.getElementById('btn-start-battle') as HTMLButtonElement;

  private briefingOverlay = document.getElementById('briefing-overlay')!;
  private briefingEyebrow = document.getElementById('briefing-eyebrow')!;
  private briefingTitle = document.getElementById('briefing-title')!;
  private briefingBody = document.getElementById('briefing-body')!;
  private briefingTip = document.getElementById('briefing-tip')!;
  private briefingRealWorld = document.getElementById('briefing-realworld')!;
  private btnBriefingContinue = document.getElementById('btn-briefing-continue') as HTMLButtonElement;

  private glossaryOverlay = document.getElementById('glossary-overlay')!;
  private glossaryList = document.getElementById('glossary-list')!;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnGlossaryClose = document.getElementById('btn-glossary-close') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private gameoverOverlay = document.getElementById('gameover-overlay')!;
  private aarEyebrow = document.getElementById('aar-eyebrow')!;
  private aarTitle = document.getElementById('aar-title')!;
  private aarSummary = document.getElementById('aar-summary')!;
  private aarScore = document.getElementById('aar-score')!;
  private aarGrade = document.getElementById('aar-grade')!;
  private aarOrders = document.getElementById('aar-orders')!;
  private aarWindows = document.getElementById('aar-windows')!;
  private aarTakeaway = document.getElementById('aar-takeaway')!;
  private btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

  private glossaryOpen = false;

  constructor(sim: TacticalSimulation, audio: TacticalAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindEvents();
    this.sync();
  }

  private bindEvents(): void {
    const startAction = () => {
      this.audio.unlockAndStartBgm();
      this.audio.playHorn();
      this.sim.startNewBattle();
      this.sync();
    };

    this.btnStart.addEventListener('click', startAction);
    this.btnPlayAgain.addEventListener('click', startAction);

    this.btnBriefingContinue.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.dismissBriefing();
      this.sync();
    });

    this.btnSkipTutorial.addEventListener('click', () => {
      this.audio.playClick();
      this.sim.skipTutorial();
      this.sync();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.toggleMute();
      this.sync();
    });

    this.btnGlossary.addEventListener('click', () => {
      this.audio.playClick();
      this.openGlossary();
    });

    this.btnGlossaryClose.addEventListener('click', () => {
      this.audio.playClick();
      this.closeGlossary();
    });

    for (const btn of this.orderBtns) {
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        const order = btn.dataset.order as OrderType;
        if (this.sim.selectedBannerId && order) {
          this.sim.dispatchOrder(this.sim.selectedBannerId, order);
          this.sync();
        }
      });
    }

    this.dashBtn.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.triggerSpeedDash();
      this.sync();
    });

    window.addEventListener('keydown', (e) => {
      if (this.sim.screen === 'title' && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        startAction();
        return;
      }
      if (this.sim.activeBriefing && (e.code === 'Enter' || e.code === 'Space' || e.code === 'Escape')) {
        e.preventDefault();
        this.sim.dismissBriefing();
        this.sync();
        return;
      }
      if (this.glossaryOpen && e.code === 'Escape') {
        this.closeGlossary();
        return;
      }
      if (this.sim.screen !== 'playing' || this.sim.paused) return;

      if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        const b = this.sim.banners[idx];
        if (b) {
          this.sim.selectBanner(b.id);
          this.sync();
        }
      } else if (e.code === 'KeyQ' && this.sim.selectedBannerId) {
        this.sim.dispatchOrder(this.sim.selectedBannerId, 'ADVANCE');
      } else if (e.code === 'KeyW' && this.sim.selectedBannerId) {
        this.sim.dispatchOrder(this.sim.selectedBannerId, 'HOLD');
      } else if (e.code === 'KeyE' && this.sim.selectedBannerId) {
        this.sim.dispatchOrder(this.sim.selectedBannerId, 'FEINT');
      } else if (e.code === 'KeyR' && this.sim.selectedBannerId) {
        this.sim.dispatchOrder(this.sim.selectedBannerId, 'RALLY');
      } else if (e.code === 'Space') {
        e.preventDefault();
        this.sim.triggerSpeedDash();
      }
      this.sync();
    });
  }

  showBriefing(topic: BriefingTopic): void {
    this.briefingEyebrow.textContent = topic.eyebrow;
    this.briefingTitle.textContent = topic.title;
    this.briefingBody.textContent = topic.body;
    this.briefingTip.textContent = topic.tip;
    this.briefingRealWorld.textContent = topic.realWorld;
    this.briefingOverlay.classList.remove('hidden');
  }

  private openGlossary(): void {
    this.glossaryOpen = true;
    this.sim.paused = true;
    this.glossaryList.innerHTML = '';
    const list = this.sim.unlockedBriefings;
    if (list.length === 0) {
      this.glossaryList.innerHTML = '<p class="briefing-body">Field concepts unlock automatically as you command the battle.</p>';
    } else {
      for (const item of list) {
        const div = document.createElement('div');
        div.className = 'glossary-item';
        div.innerHTML = `
          <div class="glossary-term">${item.title}</div>
          <div class="glossary-def">${item.body}</div>
          <div class="glossary-rw">Real World: ${item.realWorld}</div>
        `;
        this.glossaryList.appendChild(div);
      }
    }
    this.glossaryOverlay.classList.remove('hidden');
  }

  private closeGlossary(): void {
    this.glossaryOpen = false;
    this.glossaryOverlay.classList.add('hidden');
    if (!this.sim.activeBriefing) {
      this.sim.paused = false;
    }
  }

  showGameOver(victory: boolean): void {
    const snap = this.sim.getSnapshot();
    const standing = snap.lives;
    const grade = !victory ? 'C' : snap.score >= 1500 ? 'S' : snap.score >= 1100 ? 'A' : 'B';

    this.aarEyebrow.textContent = victory ? 'Victory at Grunwald • 1410' : 'Coalition Line Broken • 1410';
    this.aarTitle.textContent = victory ? 'Allied Coalition Triumphant!' : 'Signal Lines Overwhelmed';
    this.aarSummary.textContent = victory
      ? `You synchronized ${standing} of 5 Allied banners through shifting morning fog, marshy supply bottlenecks, and decisive tactical windows!`
      : `Too many banners lost cohesion before couriers could rally them. Watch the gold Signal bars and use Speed Dash when marsh flanks fall behind.`;
    this.aarScore.textContent = String(snap.score);
    this.aarGrade.textContent = grade;
    this.aarOrders.textContent = String(snap.ordersDelivered);
    this.aarWindows.textContent = `${snap.windowsHit}/2`;
    this.aarTakeaway.textContent =
      'Historical & Real-World Takeaway: Victory at Grunwald relied on coordinating multinational teams across slow terrain and fog—just like real-world logistics, emergency response, and team leadership depend on timely communication and well-timed reserves.';

    this.gameoverOverlay.classList.remove('hidden');
  }

  sync(): void {
    const snap = this.sim.getSnapshot();

    // Title overlay visibility
    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.titleBestScore.textContent = snap.highScore > 0 ? `Best Command Score: ${snap.highScore}` : '';

    // Playing HUD visibility
    const showHud = snap.screen === 'playing';
    this.topHud.classList.toggle('hidden', !showHud);
    this.bottomHud.classList.toggle('hidden', !showHud);

    if (snap.screen !== 'gameover') {
      this.gameoverOverlay.classList.add('hidden');
    }

    // Briefing modal sync
    if (snap.activeBriefing && snap.screen === 'playing') {
      this.showBriefing(snap.activeBriefing);
    } else {
      this.briefingOverlay.classList.add('hidden');
    }

    // Mute label
    this.btnMute.textContent = this.audio.isMuted() ? 'Muted' : 'Sound';

    if (!showHud) {
      this.alertBanner.classList.add('hidden');
      return;
    }

    // Top HUD values
    this.phaseNameEl.textContent = snap.phaseTitle;
    const mins = Math.floor(snap.phaseTimeLeft / 60);
    const secs = snap.phaseTimeLeft % 60;
    this.phaseTimerEl.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    this.phaseFillEl.style.width = `${Math.round(snap.phaseProgress * 100)}%`;
    this.couriersEl.textContent = `${snap.availableCouriers}/${snap.maxCouriers}`;
    this.scoreEl.textContent = String(snap.score);

    // Alert / Tutorial Banner
    this.alertBanner.classList.remove('urgent', 'window-gold');
    this.btnSkipTutorial.classList.add('hidden');

    if (snap.activeWindow && !snap.activeWindow.completed && !snap.activeWindow.failed) {
      this.alertBanner.classList.remove('hidden');
      this.alertBanner.classList.add('window-gold');
      this.alertBadge.textContent = `WINDOW ${Math.ceil(snap.activeWindow.timeRemaining)}s`;
      this.alertText.textContent = snap.activeWindow.title;
    } else if (snap.tutorialStep < 3) {
      this.alertBanner.classList.remove('hidden');
      this.btnSkipTutorial.classList.remove('hidden');
      this.alertBadge.textContent = `GUIDE ${snap.tutorialStep + 1}/3`;
      const actionVerb = this.isCoarsePointer ? 'Tap' : 'Click';
      if (snap.tutorialStep === 0) {
        this.alertText.textContent = `${actionVerb} any Allied Banner block on the map to inspect its Signal & Terrain.`;
      } else if (snap.tutorialStep === 1) {
        this.alertText.textContent = `${actionVerb} an Order below (ADVANCE, HOLD, FEINT, or RALLY) to dispatch a courier horse.`;
      } else {
        this.alertText.textContent = `${actionVerb} SPEED DASH${this.isCoarsePointer ? '' : ' (or press SPACE)'} while your courier is riding for Full Gallop!`;
      }
    } else {
      const lowBanner = this.sim.banners.find((b) => !b.routed && (b.comms < 25 || b.cohesion < 30));
      if (lowBanner) {
        this.alertBanner.classList.remove('hidden');
        this.alertBanner.classList.add('urgent');
        this.alertBadge.textContent = 'ALERT';
        this.alertText.textContent = `${lowBanner.shortName} needs a courier! (${
          lowBanner.comms < 25 ? 'Signal Isolated' : 'Low Cohesion — Send RALLY'
        })`;
      } else {
        this.alertBanner.classList.add('hidden');
      }
    }

    // Selected Banner Dock
    const selected = this.sim.banners.find((b) => b.id === snap.selectedBannerId);
    const canDispatch = Boolean(selected && !selected.routed && snap.availableCouriers > 0);
    if (selected) {
      this.selNameEl.textContent = selected.name;
      this.selMetaEl.textContent = selected.routed
        ? 'ROUTED'
        : `Sig ${Math.round(selected.comms)}% • ${TERRAIN_LABELS[selected.terrain].split(' ')[0]}`;
    } else {
      this.selNameEl.textContent = 'Select a Banner';
      this.selMetaEl.textContent = this.isCoarsePointer ? 'Tap any allied block' : 'Click a block or press 1-5';
    }

    for (const btn of this.orderBtns) {
      const ord = btn.dataset.order as OrderType;
      btn.disabled = !canDispatch;
      btn.classList.toggle('active-order', Boolean(selected && selected.order === ord && !selected.routed));
      const isRecommended = Boolean(
        snap.activeWindow &&
          selected &&
          snap.activeWindow.bannerId === selected.id &&
          snap.activeWindow.requiredOrder === ord
      );
      btn.classList.toggle('recommended', isRecommended);
    }

    const canDash = this.sim.couriers.length > 0 && snap.dashStamina >= 32;
    this.dashBtn.disabled = !canDash;
    this.dashMeterFill.style.width = `${snap.dashStamina}%`;
    this.dashSubLabel.textContent = this.isCoarsePointer ? 'Full Gallop' : 'SPACE • Gallop';
  }
}
