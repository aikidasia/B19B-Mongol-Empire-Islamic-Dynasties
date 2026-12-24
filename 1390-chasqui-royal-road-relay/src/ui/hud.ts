import { GLOSSARY, KHIPU_KNOTS } from '../data/education';
import { REGIONS } from '../data/regions';
import { countTotalStars } from '../systems/storage';
import { ConceptPopup, DispatchDef, RegionDef, SaveData, ToolMode } from '../types';

export interface HudCallbacks {
  onStartGame: () => void;
  onSelectTool: (mode: ToolMode) => void;
  onSendRunner: () => void;
  onSelectRegion: (regionIndex: number) => void;
  onToggleMute: () => boolean;
  onModalClosed: () => void;
  onUiClick: () => void;
}

export class GameHud {
  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnTitleGlossary = document.getElementById('btn-title-glossary') as HTMLButtonElement;
  private uiLayer = document.getElementById('ui-layer')!;

  private hudRegion = document.getElementById('hud-region')!;
  private hudSupplies = document.getElementById('hud-supplies')!;
  private hudStars = document.getElementById('hud-stars')!;

  private dispatchBar = document.getElementById('dispatch-bar')!;
  private dispatchTitle = document.getElementById('dispatch-title')!;
  private dispatchMeta = document.getElementById('dispatch-meta')!;
  private dispatchFill = document.getElementById('dispatch-timer-fill')!;

  private coachBanner = document.getElementById('coach-banner')!;
  private routeDot = document.getElementById('route-dot')!;
  private routeText = document.getElementById('route-text')!;

  private btnRotate = document.getElementById('btn-tool-rotate') as HTMLButtonElement;
  private btnTambo = document.getElementById('btn-tool-tambo') as HTMLButtonElement;
  private btnSend = document.getElementById('btn-send-runner') as HTMLButtonElement;
  private btnRegions = document.getElementById('btn-regions') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private modalBackdrop = document.getElementById('modal-backdrop')!;
  private modalCard = document.getElementById('modal-card')!;

  private cb: HudCallbacks;
  private getSave: () => SaveData;
  private modalOpen = false;
  private modalDismissCallback: (() => void) | null = null;

  constructor(cb: HudCallbacks, getSave: () => SaveData) {
    this.cb = cb;
    this.getSave = getSave;

    this.btnStart.addEventListener('click', () => {
      this.cb.onStartGame();
    });
    this.btnTitleGlossary.addEventListener('click', () => {
      this.cb.onUiClick();
      this.openGlossaryModal();
    });
    this.btnRotate.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onSelectTool('rotate');
    });
    this.btnTambo.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onSelectTool('tambo');
    });
    this.btnSend.addEventListener('click', () => {
      this.cb.onSendRunner();
    });
    this.btnRegions.addEventListener('click', () => {
      this.cb.onUiClick();
      this.openRegionModal();
    });
    this.btnGlossary.addEventListener('click', () => {
      this.cb.onUiClick();
      this.openGlossaryModal();
    });
    this.btnMute.addEventListener('click', () => {
      const muted = this.cb.onToggleMute();
      this.setMutedVisual(muted);
    });
  }

  markSceneReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Start Relay';
  }

  showTitle(): void {
    this.titleOverlay.classList.remove('hidden');
    this.uiLayer.classList.add('hidden');
  }

  showPlaying(): void {
    this.titleOverlay.classList.add('hidden');
    this.uiLayer.classList.remove('hidden');
  }

  isModalOpen(): boolean {
    return this.modalOpen;
  }

  setMutedVisual(muted: boolean): void {
    this.btnMute.textContent = muted ? '♪ Off' : '♪ On';
  }

  updateTopStats(region: RegionDef, supplies: number, save: SaveData): void {
    this.hudRegion.textContent = region.name;
    this.hudSupplies.textContent = `${supplies}`;
    this.hudStars.textContent = `★ ${countTotalStars(save)}`;
    this.btnTambo.textContent = `⛺ Place Tambo (${supplies})`;
  }

  updateToolMode(mode: ToolMode, supplies: number): void {
    this.btnRotate.classList.toggle('btn-active', mode === 'rotate');
    this.btnTambo.classList.toggle('btn-active', mode === 'tambo');
    this.btnTambo.disabled = supplies <= 0 && mode !== 'tambo';
  }

  updateDispatch(
    dispatch: DispatchDef,
    remainingSec: number,
    index: number,
    total: number
  ): void {
    const pct = Math.max(0, Math.min(100, (remainingSec / dispatch.timeLimitSec) * 100));
    this.dispatchTitle.textContent = `${dispatch.khipuName} → ${dispatch.targetName} (${index + 1}/${total})`;
    this.dispatchMeta.textContent = `${dispatch.khipuType} • ${Math.ceil(remainingSec)}s left`;
    this.dispatchFill.style.width = `${pct}%`;
    const isUrgent = remainingSec <= 22;
    this.dispatchFill.classList.toggle('low', isUrgent);
    this.dispatchBar.classList.toggle('urgent', isUrgent);
  }

  updateRouteStatus(
    kind: 'idle' | 'ok' | 'warn' | 'bad',
    message: string,
    canSend: boolean
  ): void {
    this.routeDot.className = 'status-dot';
    if (kind !== 'idle') this.routeDot.classList.add(kind);
    this.routeText.textContent = message;
    this.btnSend.disabled = !canSend;
  }

  setCoachMessage(html: string | null): void {
    if (!html) {
      this.coachBanner.classList.add('hidden');
      this.coachBanner.innerHTML = '';
    } else {
      this.coachBanner.innerHTML = html;
      this.coachBanner.classList.remove('hidden');
    }
  }

  private hudWasVisibleBeforeModal = false;

  private showModalBackdrop(): void {
    this.hudWasVisibleBeforeModal = !this.uiLayer.classList.contains('hidden');
    if (this.hudWasVisibleBeforeModal) {
      this.uiLayer.classList.add('hidden');
    }
    this.modalBackdrop.classList.remove('hidden');
  }

  openConceptModal(concept: ConceptPopup, onClose?: () => void): void {
    this.modalOpen = true;
    this.modalDismissCallback = onClose ?? null;
    this.modalCard.innerHTML = `
      <div class="modal-tag">${concept.tag}</div>
      <h2 class="modal-title">${concept.title}</h2>
      <p class="modal-body">${concept.body}</p>
      <div class="modal-callout">
        <strong>${concept.realWorldTitle}:</strong> ${concept.realWorldBody}
      </div>
      <div class="modal-footer">
        <button id="modal-ok-btn" class="btn btn-gold">${concept.buttonLabel ?? 'Continue'}</button>
      </div>
    `;
    this.showModalBackdrop();
    const okBtn = document.getElementById('modal-ok-btn')!;
    okBtn.addEventListener('click', () => {
      this.cb.onUiClick();
      this.closeModal();
    });
  }

  openDeliveryRewardModal(
    khipuName: string,
    targetName: string,
    knotName: string,
    knotMeaning: string,
    isRegionComplete: boolean,
    starsEarned: number,
    realWorldLesson: string,
    hasNextRegion: boolean,
    onContinue: () => void,
    onNextRegion?: () => void
  ): void {
    this.modalOpen = true;
    this.modalDismissCallback = null;
    const starText = '★'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    if (isRegionComplete) {
      this.modalCard.innerHTML = `
        <div class="modal-tag">Region Complete • ${starText}</div>
        <h2 class="modal-title">Royal Road United!</h2>
        <p class="modal-body">
          Your Chasqui delivered the <strong>${khipuName}</strong> to <strong>${targetName}</strong>
          and earned the collectible <strong>${knotName}</strong>!
        </p>
        <div class="modal-callout">
          <strong>Real-World Engineering Lesson:</strong> ${realWorldLesson}
        </div>
        <div class="modal-footer">
          <button id="modal-replay-btn" class="btn btn-indigo">Replay Region</button>
          ${
            hasNextRegion
              ? '<button id="modal-next-btn" class="btn btn-gold">Next Textile Region →</button>'
              : '<button id="modal-map-btn" class="btn btn-gold">View Regions Map</button>'
          }
        </div>
      `;
      this.showModalBackdrop();
      document.getElementById('modal-replay-btn')!.addEventListener('click', () => {
        this.cb.onUiClick();
        this.closeModal(false);
        onContinue();
      });
      const nextBtn = document.getElementById('modal-next-btn');
      if (nextBtn && onNextRegion) {
        nextBtn.addEventListener('click', () => {
          this.cb.onUiClick();
          this.closeModal(false);
          onNextRegion();
        });
      }
      const mapBtn = document.getElementById('modal-map-btn');
      if (mapBtn) {
        mapBtn.addEventListener('click', () => {
          this.cb.onUiClick();
          this.closeModal(false);
          this.openRegionModal();
        });
      }
    } else {
      this.modalCard.innerHTML = `
        <div class="modal-tag">Dispatch Delivered!</div>
        <h2 class="modal-title">${khipuName} Reached ${targetName}!</h2>
        <p class="modal-body">
          The Chasqui runners completed the relay! You earned a new Khipu Knot Marker:
          <strong>${knotName}</strong> — <em>${knotMeaning}</em>
        </p>
        <div class="modal-callout">
          <strong>+1 Tambo Supply</strong> awarded for your swift relay!
        </div>
        <div class="modal-footer">
          <button id="modal-next-dispatch" class="btn btn-gold">Next Dispatch →</button>
        </div>
      `;
      this.showModalBackdrop();
      document.getElementById('modal-next-dispatch')!.addEventListener('click', () => {
        this.cb.onUiClick();
        this.closeModal(false);
        onContinue();
      });
    }
  }

  openRegionModal(): void {
    const save = this.getSave();
    const totalStars = countTotalStars(save);
    this.modalOpen = true;
    this.modalDismissCallback = null;

    const itemsHtml = REGIONS.map((reg) => {
      const unlocked = reg.index <= save.unlockedRegionIndex || totalStars >= reg.unlockStarsRequired;
      const stars = save.regionStars[reg.id] ?? 0;
      const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      return `
        <div class="region-item ${unlocked ? '' : 'locked'}">
          <div>
            <h4>${reg.name} <span style="font-size:14px;color:#f6c953">${starStr}</span></h4>
            <p>${reg.subtitle}</p>
          </div>
          ${
            unlocked
              ? `<button class="btn btn-gold region-play-btn" data-idx="${reg.index}">Play</button>`
              : `<span style="font-size:12.5px;color:#cbd5e1">Need ★ ${reg.unlockStarsRequired}</span>`
          }
        </div>
      `;
    }).join('');

    this.modalCard.innerHTML = `
      <div class="modal-tag">Woven Textile Empire Map • ★ ${totalStars} Total</div>
      <h2 class="modal-title">Choose a Qhapaq Ñan Region</h2>
      <div class="region-grid">${itemsHtml}</div>
      <div class="modal-footer">
        <button id="modal-close-btn" class="btn btn-indigo">Close</button>
      </div>
    `;
    this.showModalBackdrop();

    this.modalCard.querySelectorAll('.region-play-btn').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number((el as HTMLElement).dataset.idx);
        this.cb.onUiClick();
        this.closeModal(false);
        this.cb.onSelectRegion(idx);
      });
    });

    document.getElementById('modal-close-btn')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.closeModal();
    });
  }

  openGlossaryModal(): void {
    const save = this.getSave();
    this.modalOpen = true;
    this.modalDismissCallback = null;

    const knotsHtml = KHIPU_KNOTS.map((k) => {
      const earned = save.collectedKnots.includes(k.id);
      return `
        <div class="khipu-chip ${earned ? '' : 'unearned'}">
          <img src="assets/sprites/khipu_knot.png" alt="${k.name}" />
          <div class="khipu-chip-name">${earned ? k.name : 'Locked Knot'}</div>
          <div class="khipu-chip-desc">${earned ? k.meaning : `Deliver in ${k.regionName}`}</div>
        </div>
      `;
    }).join('');

    const glossaryHtml = GLOSSARY.map(
      (g) => `
      <div class="glossary-entry">
        <strong>${g.term}</strong> <span style="font-size:12px;color:#c8bfa8">(${g.pronunciation})</span>
        <p>${g.definition}</p>
      </div>
    `
    ).join('');

    this.modalCard.innerHTML = `
      <div class="modal-tag">Collectible Khipu Knots (${save.collectedKnots.length}/${KHIPU_KNOTS.length})</div>
      <h2 class="modal-title">Khipu Archive &amp; Glossary</h2>
      <div class="khipu-grid">${knotsHtml}</div>
      <div class="modal-tag" style="margin-top:8px">Plain-Language Guide</div>
      <div class="region-grid">${glossaryHtml}</div>
      <div class="modal-footer">
        <button id="modal-close-btn" class="btn btn-gold">Close</button>
      </div>
    `;
    this.showModalBackdrop();
    document.getElementById('modal-close-btn')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.closeModal();
    });
  }

  closeModal(triggerCallback = true): void {
    this.modalBackdrop.classList.add('hidden');
    if (this.hudWasVisibleBeforeModal) {
      this.uiLayer.classList.remove('hidden');
      this.hudWasVisibleBeforeModal = false;
    }
    this.modalOpen = false;
    const cb = this.modalDismissCallback;
    this.modalDismissCallback = null;
    if (triggerCallback) {
      if (cb) cb();
      this.cb.onModalClosed();
    }
  }
}
