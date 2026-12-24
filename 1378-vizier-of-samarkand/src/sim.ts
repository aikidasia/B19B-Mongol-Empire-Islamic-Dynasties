import EventEmitter from 'eventemitter3';
import {
  CARAVAN_OFFERS,
  CONCEPT_POPUPS,
  DEBATE_TOPICS,
  PASTURE_SITES,
  PLOT_DEFINITIONS,
  PRESTIGE_GOAL,
  SEASON_DURATION_SECONDS,
  SEASONS,
} from './data';
import type {
  ActiveCaravan,
  CaravanOffer,
  ConceptId,
  ConceptPopup,
  GameStats,
  PlotId,
  PlotRuntimeState,
  ScreenMode,
  Season,
  SimStateSnapshot,
} from './types';
import type { SfxName } from './audio';

export interface FloatTextEvent {
  mapX: number;
  mapY: number;
  text: string;
  color: string;
}

export class SamarkandSim extends EventEmitter {
  private screen: ScreenMode = 'title';
  private year = 1378;
  private seasonIndex = 0; // 0=Spring, 1=Summer, 2=Autumn, 3=Winter
  private seasonProgress = 0;
  private paused = false;

  private treasury = 65;
  private tiles = 4;
  private herdReserves = 22;
  private prestige = 5;

  private plots: Record<PlotId, PlotRuntimeState> = this.createInitialPlots();
  private activeCaravan: ActiveCaravan | null = null;
  private pendingCaravanOffer: CaravanOffer | null = null;
  private caravanCounter = 0;

  private tutorialStep = 0;
  private seenConcepts = new Set<ConceptId>();
  private activePopup: ConceptPopup | null = null;
  private queuedPopups: ConceptPopup[] = [];

  private completedDebates: string[] = [];
  private bonuses = {
    kilnExtra: 0,
    pastureDiscount: 0,
    tradeBonus: 0,
  };

  private stats: GameStats = {
    monumentsBuilt: 0,
    wintersSurvived: 0,
    caravansWelcomed: 0,
    debatesHosted: 0,
    peakHerdReserve: 22,
  };

  private endReason = '';

  private createInitialPlots(): Record<PlotId, PlotRuntimeState> {
    return {
      kiln: { id: 'kiln', level: 0, guildBoosted: false },
      bazaar: { id: 'bazaar', level: 0, guildBoosted: false },
      madrasa: { id: 'madrasa', level: 0, guildBoosted: false },
      observatory: { id: 'observatory', level: 0, guildBoosted: false },
    };
  }

  public getWinterNeed(): number {
    const yearsPassed = Math.max(0, this.year - 1378);
    const baseNeed = 24 + yearsPassed * 5;
    const obsLevel = this.plots.observatory.level;
    const reduction = obsLevel * 3;
    return Math.max(12, baseNeed - reduction);
  }

  public getPastureCost(): number {
    return Math.max(10, 18 - this.bonuses.pastureDiscount);
  }

  public getSnapshot(): SimStateSnapshot {
    return {
      screen: this.screen,
      year: this.year,
      season: SEASONS[this.seasonIndex],
      seasonProgress: this.seasonProgress,
      paused: this.paused,
      treasury: this.treasury,
      tiles: this.tiles,
      herdReserves: this.herdReserves,
      winterNeed: this.getWinterNeed(),
      prestige: this.prestige,
      prestigeGoal: PRESTIGE_GOAL,
      plots: {
        kiln: { ...this.plots.kiln },
        bazaar: { ...this.plots.bazaar },
        madrasa: { ...this.plots.madrasa },
        observatory: { ...this.plots.observatory },
      },
      activeCaravan: this.activeCaravan ? { ...this.activeCaravan } : null,
      pendingCaravanOffer: this.pendingCaravanOffer,
      tutorialStep: this.tutorialStep,
      activePopup: this.activePopup,
      completedDebates: [...this.completedDebates],
      bonuses: { ...this.bonuses },
      stats: { ...this.stats },
      endReason: this.endReason,
    };
  }

  private emitState(): void {
    this.emit('state', this.getSnapshot());
  }

  private emitSfx(name: SfxName): void {
    this.emit('sfx', name);
  }

  private emitToast(msg: string): void {
    this.emit('toast', msg);
  }

  private emitFloat(mapX: number, mapY: number, text: string, color: string): void {
    const payload: FloatTextEvent = { mapX, mapY, text, color };
    this.emit('floatText', payload);
  }

  public startNewGame(skipTutorial = false): void {
    this.screen = 'playing';
    this.year = 1378;
    this.seasonIndex = 0;
    this.seasonProgress = 0;
    this.paused = false;

    this.treasury = 65;
    this.tiles = 4;
    this.herdReserves = 22;
    this.prestige = 5;

    this.plots = this.createInitialPlots();
    this.activeCaravan = null;
    this.pendingCaravanOffer = null;
    this.caravanCounter = 0;

    this.tutorialStep = skipTutorial ? 3 : 0;
    this.seenConcepts.clear();
    this.activePopup = null;
    this.queuedPopups = [];
    this.completedDebates = [];
    this.bonuses = { kilnExtra: 0, pastureDiscount: 0, tradeBonus: 0 };
    this.stats = {
      monumentsBuilt: 0,
      wintersSurvived: 0,
      caravansWelcomed: 0,
      debatesHosted: 0,
      peakHerdReserve: 22,
    };
    this.endReason = '';

    if (skipTutorial) {
      this.spawnCaravan();
    }

    this.emitSfx('milestone');
    this.emitState();
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emitState();
  }

  public togglePause(): void {
    this.paused = !this.paused;
    this.emitSfx('click');
    this.emitState();
  }

  public advanceTutorialStep(): void {
    if (this.tutorialStep === 0) {
      this.tutorialStep = 1;
      this.emitSfx('click');
      this.emitState();
    }
  }

  public skipTutorial(): void {
    this.tutorialStep = 3;
    if (!this.activeCaravan && !this.pendingCaravanOffer) {
      this.spawnCaravan();
    }
    this.emitSfx('click');
    this.emitToast('Tutorial skipped — Samarkand awaits your command!');
    this.emitState();
  }

  public triggerConceptPopup(id: ConceptId): void {
    if (this.seenConcepts.has(id)) return;
    this.seenConcepts.add(id);
    const popup = CONCEPT_POPUPS[id];
    if (!popup) return;
    if (this.activePopup) {
      this.queuedPopups.push(popup);
    } else {
      this.activePopup = popup;
    }
    this.emitState();
  }

  public dismissPopup(): void {
    this.emitSfx('click');
    if (this.queuedPopups.length > 0) {
      this.activePopup = this.queuedPopups.shift() ?? null;
    } else {
      this.activePopup = null;
    }
    this.emitState();
  }

  public buildOrUpgradePlot(plotId: PlotId): boolean {
    if (this.screen !== 'playing') return false;
    const def = PLOT_DEFINITIONS[plotId];
    const runtime = this.plots[plotId];
    const nextSpec = def.levels[runtime.level];
    if (!nextSpec) return false;

    if (this.treasury < nextSpec.goldCost || this.tiles < nextSpec.tileCost) {
      this.emitToast('Not enough Gold Dinars or Turquoise Tiles for this project.');
      return false;
    }

    this.treasury -= nextSpec.goldCost;
    this.tiles -= nextSpec.tileCost;
    runtime.level += 1;
    this.prestige += nextSpec.prestigeGain;
    this.stats.monumentsBuilt += 1;

    this.emitSfx('tile_place');
    this.emitFloat(def.mapX, def.mapY - 56, `+${nextSpec.prestigeGain} Prestige`, '#F4D03F');
    this.emitToast(`${def.name} upgraded to Level ${runtime.level}: ${nextSpec.title}!`);

    if (this.tutorialStep === 1) {
      this.tutorialStep = 2;
    }

    if (plotId === 'kiln' && runtime.level === 1) {
      // Give a small immediate batch of fired sample tiles so player feels progress
      this.tiles += 4;
      this.emitFloat(def.mapX, def.mapY - 90, '+4 Sample Tiles', '#40E0D0');
      if (this.tutorialStep >= 3) {
        this.triggerConceptPopup('kiln_harvest');
      }
    } else if (plotId !== 'kiln' && runtime.level === 1) {
      this.triggerConceptPopup('monument');
    }

    this.checkWinCondition();
    this.emitState();
    return true;
  }

  public boostKilnGuild(): boolean {
    if (this.screen !== 'playing') return false;
    const kiln = this.plots.kiln;
    if (kiln.level === 0 || kiln.guildBoosted) return false;
    const cost = 15;
    if (this.treasury < cost) {
      this.emitToast('You need 15 Gold Dinars to hire extra Builder Guild glazers.');
      return false;
    }
    this.treasury -= cost;
    kiln.guildBoosted = true;
    const def = PLOT_DEFINITIONS.kiln;
    this.emitSfx('tile_place');
    this.emitFloat(def.mapX, def.mapY - 60, 'Guild Boosted (2x Tiles)!', '#40E0D0');
    this.emitToast('Builder Guild boosted! Next season’s tile harvest is doubled.');
    this.emitState();
    return true;
  }

  public bolsterPastures(siteIndex = 0): boolean {
    if (this.screen !== 'playing') return false;
    const cost = this.getPastureCost();
    if (this.treasury < cost) {
      this.emitToast(`You need ${cost} Gold Dinars to stockpile winter pasture reserves.`);
      return false;
    }
    this.treasury -= cost;
    const gain = 12;
    this.herdReserves += gain;
    if (this.herdReserves > this.stats.peakHerdReserve) {
      this.stats.peakHerdReserve = this.herdReserves;
    }

    const site = PASTURE_SITES[siteIndex % PASTURE_SITES.length];
    this.emitSfx('herd');
    this.emitFloat(site.mapX, site.mapY - 52, `+${gain} Herd Reserves`, '#7AE582');
    this.emitToast(`Stockpiled +${gain} Herd Reserves for Winter!`);

    if (this.tutorialStep === 2) {
      this.tutorialStep = 3;
      this.emitSfx('milestone');
      this.emitToast('Tutorial Complete! A Silk Road Caravan is approaching Samarkand.');
      if (!this.activeCaravan && !this.pendingCaravanOffer) {
        this.spawnCaravan();
      }
    }

    this.emitState();
    return true;
  }

  public hostScholarDebate(topicId: string): boolean {
    if (this.screen !== 'playing') return false;
    if (this.completedDebates.includes(topicId)) return false;
    const topic = DEBATE_TOPICS.find((t) => t.id === topicId);
    if (!topic) return false;

    const madrasaDiscount = this.plots.madrasa.level * 5;
    const finalCost = Math.max(15, topic.goldCost - madrasaDiscount);
    if (this.treasury < finalCost) {
      this.emitToast(`You need ${finalCost} Gold Dinars to sponsor this Scholar Debate.`);
      return false;
    }

    this.treasury -= finalCost;
    this.prestige += topic.prestigeGain;
    this.completedDebates.push(topic.id);
    this.stats.debatesHosted += 1;

    if (topic.bonusType === 'kiln') this.bonuses.kilnExtra += 3;
    if (topic.bonusType === 'pasture') this.bonuses.pastureDiscount += 5;
    if (topic.bonusType === 'trade') this.bonuses.tradeBonus += 12;

    const madrasaDef = PLOT_DEFINITIONS.madrasa;
    this.emitSfx('milestone');
    this.emitFloat(madrasaDef.mapX, madrasaDef.mapY - 70, `+${topic.prestigeGain} Prestige!`, '#F4D03F');
    this.emitToast(`Scholar Debate complete: ${topic.title}! (${topic.bonusLabel})`);

    this.checkWinCondition();
    this.emitState();
    return true;
  }

  public spawnCaravan(): void {
    if (this.activeCaravan || this.pendingCaravanOffer) return;
    const template = CARAVAN_OFFERS[this.caravanCounter % CARAVAN_OFFERS.length];
    this.caravanCounter += 1;
    this.activeCaravan = {
      id: `${template.id}_${this.caravanCounter}`,
      route: template.route,
      progress: 0,
      arrived: false,
      offer: template,
    };
    this.emitState();
  }

  public openArrivedCaravan(): void {
    if (!this.activeCaravan || !this.activeCaravan.arrived) return;
    this.pendingCaravanOffer = this.activeCaravan.offer;
    this.emitSfx('caravan');
    this.emitState();
  }

  public resolveCaravanChoice(choiceId: string): boolean {
    if (!this.pendingCaravanOffer) return false;
    const choice = this.pendingCaravanOffer.choices.find((c) => c.id === choiceId);
    if (!choice) return false;

    const goldChange = choice.goldDelta + (choice.goldDelta > 0 ? this.bonuses.tradeBonus : 0);
    if (this.treasury + goldChange < 0) {
      this.emitToast('Not enough Gold Dinars in the Treasury for that diplomatic gift.');
      return false;
    }

    this.treasury += goldChange;
    this.tiles = Math.max(0, this.tiles + choice.tileDelta);
    this.herdReserves = Math.max(0, this.herdReserves + choice.herdDelta);
    this.prestige = Math.max(0, this.prestige + choice.prestigeDelta);
    this.stats.caravansWelcomed += 1;
    if (this.herdReserves > this.stats.peakHerdReserve) {
      this.stats.peakHerdReserve = this.herdReserves;
    }

    const parts: string[] = [];
    if (goldChange !== 0) parts.push(`${goldChange > 0 ? '+' : ''}${goldChange} Gold`);
    if (choice.tileDelta !== 0) parts.push(`+${choice.tileDelta} Tiles`);
    if (choice.herdDelta !== 0) parts.push(`+${choice.herdDelta} Herds`);
    if (choice.prestigeDelta !== 0) parts.push(`+${choice.prestigeDelta} Prestige`);

    this.emitSfx('caravan');
    this.emitFloat(1024, 520, parts.join('  '), '#F4D03F');
    this.emitToast(`Caravan Deal: ${choice.label} (${parts.join(', ')})`);

    this.pendingCaravanOffer = null;
    this.activeCaravan = null;

    this.checkWinCondition();
    this.emitState();
    return true;
  }

  public step(dtSeconds: number): void {
    if (this.screen !== 'playing') return;
    if (this.paused || this.activePopup || this.pendingCaravanOffer) return;

    // Move active caravan along Silk Road even while reading tutorial step 3+
    if (this.activeCaravan && !this.activeCaravan.arrived) {
      this.activeCaravan.progress = Math.min(1, this.activeCaravan.progress + dtSeconds * 0.14);
      if (this.activeCaravan.progress >= 1) {
        this.activeCaravan.arrived = true;
        this.emitSfx('caravan');
        this.emitToast(`Silk Road Caravan arrived at Samarkand’s gate! Tap to trade.`);
        if (!this.seenConcepts.has('caravan')) {
          this.triggerConceptPopup('caravan');
        }
      }
    }

    // Don't auto-advance seasons during the 3-step interactive tutorial so students can read calmly
    if (this.tutorialStep < 3) {
      this.emitState();
      return;
    }

    this.seasonProgress += dtSeconds / SEASON_DURATION_SECONDS;
    if (this.seasonProgress >= 1) {
      this.seasonProgress = 0;
      this.advanceSeasonInternal();
    } else {
      this.emitState();
    }
  }

  public advanceSeason(): void {
    if (this.screen !== 'playing') return;
    if (this.tutorialStep < 3) {
      this.emitToast('Finish or skip the quick tutorial steps first!');
      return;
    }
    this.seasonProgress = 0;
    this.advanceSeasonInternal();
  }

  private advanceSeasonInternal(): void {
    this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
    if (this.seasonIndex === 0) {
      this.year += 1;
    }
    const newSeason: Season = SEASONS[this.seasonIndex];

    // 1. Collect base civic revenue + building yields
    let goldEarned = 14; // Base Samarkand municipal tax
    let tilesEarned = 0;
    let prestigeEarned = 0;

    (Object.keys(this.plots) as PlotId[]).forEach((pid) => {
      const rt = this.plots[pid];
      if (rt.level > 0) {
        const spec = PLOT_DEFINITIONS[pid].levels[rt.level - 1];
        goldEarned += spec.goldPerSeason;
        let t = spec.tilesPerSeason;
        if (pid === 'kiln') {
          t += this.bonuses.kilnExtra;
          if (rt.guildBoosted) {
            t *= 2;
            rt.guildBoosted = false;
          }
        }
        tilesEarned += t;
        prestigeEarned += spec.prestigePerSeason;
      }
    });

    this.treasury += goldEarned;
    this.tiles += tilesEarned;
    this.prestige += prestigeEarned;

    this.emitFloat(880, 470, `+${goldEarned} Gold`, '#F4D03F');
    if (tilesEarned > 0) {
      this.emitFloat(1024, 635, `+${tilesEarned} Tiles`, '#40E0D0');
      this.triggerConceptPopup('kiln_harvest');
    }
    if (prestigeEarned > 0) {
      this.emitFloat(1165, 470, `+${prestigeEarned} Prestige`, '#F5E6C8');
    }

    // 2. Seasonal Steppe Pasture effects
    if (newSeason === 'Spring' || newSeason === 'Summer') {
      const naturalGrowth = newSeason === 'Spring' ? 6 : 4;
      this.herdReserves += naturalGrowth;
      if (this.herdReserves > this.stats.peakHerdReserve) {
        this.stats.peakHerdReserve = this.herdReserves;
      }
      this.emitFloat(335, 610, `+${naturalGrowth} Spring Grazing`, '#7AE582');
    } else if (newSeason === 'Autumn') {
      this.emitToast(
        `Autumn ${this.year}: Prepare at least ${this.getWinterNeed()} Herd Reserves before the Winter Blizzard!`
      );
    } else if (newSeason === 'Winter') {
      const need = this.getWinterNeed();
      this.emitSfx('blizzard');
      this.triggerConceptPopup('blizzard');

      if (this.herdReserves >= need) {
        this.herdReserves -= need;
        this.stats.wintersSurvived += 1;
        this.prestige += 8;
        this.emitFloat(1024, 430, `Winter Survived! +8 Prestige`, '#9EE9FF');
        this.emitToast(
          `Winter Blizzard ${this.year} weathered! Used ${need} Herd Reserves (${this.herdReserves} remaining).`
        );
      } else {
        this.herdReserves = 0;
        this.screen = 'gameover';
        this.endReason = `The harsh Winter Blizzard of ${this.year} required ${need} Herd Reserves, and Transoxiana’s pastures ran empty. Smart seasonal stockpiling in Spring, Summer, and Autumn will save Samarkand next time!`;
        this.emitState();
        return;
      }
    }

    // 3. Spawn a Silk Road caravan in Spring, Summer, or Autumn if none is active
    if (newSeason !== 'Winter' && !this.activeCaravan && !this.pendingCaravanOffer) {
      this.spawnCaravan();
    }

    this.checkWinCondition();
    this.emitState();
  }

  private checkWinCondition(): void {
    if (this.screen !== 'playing') return;
    if (this.prestige >= PRESTIGE_GOAL && this.stats.wintersSurvived >= 1) {
      this.screen = 'victory';
      this.endReason = `By ${SEASONS[this.seasonIndex]} ${this.year}, Samarkand shines as the Jewel of the Silk Road with ${this.prestige} Civic Prestige and resilient steppe reserves!`;
      this.emitSfx('milestone');
    } else if (this.prestige >= PRESTIGE_GOAL && this.stats.wintersSurvived === 0) {
      this.emitToast('100+ Civic Prestige reached! Survive the coming Winter Blizzard to claim Victory!');
    }
  }
}
