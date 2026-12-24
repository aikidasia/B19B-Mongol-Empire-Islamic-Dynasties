import EventEmitter from 'eventemitter3';
import { CONCEPTS, SEASON_META, TUTORIAL_STEPS } from '../data/education';
import type {
  ForecastDelta,
  HubActionDef,
  HubId,
  Resources,
  ScreenState,
  SeasonLogEntry,
  SeasonType,
  SimSnapshot,
} from '../types';

export interface SimEvents {
  stateChanged: (snapshot: SimSnapshot) => void;
  actionPerformed: (payload: {
    actionId: string;
    hub: HubId;
    label: string;
    floatText: string;
    tokenType?: 'barge' | 'caravan' | 'manuscript' | 'water' | 'festival' | 'dune_clear';
  }) => void;
  seasonAdvanced: (payload: {
    season: number;
    seasonType: SeasonType;
    headline: string;
    sandstorm: boolean;
  }) => void;
  conceptUnlocked: (conceptId: string) => void;
  gameOver: (snapshot: SimSnapshot) => void;
}

const SEASON_CYCLE: SeasonType[] = ['flood', 'trade_peak', 'sandstorm'];

export class SettlementSim extends EventEmitter<SimEvents> {
  private screen: ScreenState = 'title';
  private season = 1;
  private readonly maxSeasons = 12;
  private actionsLeft = 3;
  private readonly maxActions = 3;
  private resources: Resources = {
    grain: 26,
    paper: 14,
    water: 28,
    manuscripts: 4,
    renown: 15,
    cowries: 42,
  };
  private scribes = 2;
  private readonly maxScribes = 5;
  private archiveTier = 1;
  private readonly maxArchiveTier = 4;
  private wellIntegrity = 100;
  private irrigationLevel = 0;
  private readonly maxIrrigationLevel = 3;
  private duneBlocked = false;
  private crisisStrikes = 0;
  private selectedHub: HubId | null = null;
  private readonly targetRenown = 120;
  private readonly targetArchiveTier = 3;
  private outcome: 'none' | 'victory' | 'defeat' = 'none';
  private outcomeTitle = '';
  private outcomeReason = '';
  private festivalsHosted = 0;
  private manuscriptsCreatedTotal = 4;
  private lastEventBanner = 'Niger waters rise gently. Sankore’s scribes await your stewardship.';
  private unlockedConcepts = new Set<string>();
  private tutorialActive = true;
  private tutorialStepIndex = 0;
  private paused = false;
  private bestRenown = 0;
  private logs: SeasonLogEntry[] = [];

  constructor(bestRenown = 0) {
    super();
    this.bestRenown = bestRenown;
  }

  getSeasonType(seasonNum = this.season): SeasonType {
    return SEASON_CYCLE[(seasonNum - 1) % SEASON_CYCLE.length];
  }

  getArchiveCapacity(tier = this.archiveTier): number {
    return 10 + (tier - 1) * 10;
  }

  startNewGame(skipTutorial = false): void {
    this.screen = 'playing';
    this.season = 1;
    this.actionsLeft = this.maxActions;
    this.resources = {
      grain: 26,
      paper: 14,
      water: 28,
      manuscripts: 4,
      renown: 15,
      cowries: 42,
    };
    this.scribes = 2;
    this.archiveTier = 1;
    this.wellIntegrity = 100;
    this.irrigationLevel = 0;
    this.duneBlocked = false;
    this.crisisStrikes = 0;
    this.selectedHub = null;
    this.outcome = 'none';
    this.outcomeTitle = '';
    this.outcomeReason = '';
    this.festivalsHosted = 0;
    this.manuscriptsCreatedTotal = 4;
    this.unlockedConcepts.clear();
    this.tutorialActive = !skipTutorial;
    this.tutorialStepIndex = 0;
    this.paused = false;
    this.lastEventBanner = 'Season 1 — Niger Flood Season: Barges are cheap and wells are full!';
    this.logs = [
      {
        season: 1,
        seasonType: 'flood',
        headline: 'Appointed Steward of Sankore',
        details: 'Begin balancing river grain, Saharan paper, oasis water, and scholarly archives.',
      },
    ];
    this.emitState();
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
    this.emitState();
  }

  setBestRenown(val: number): void {
    if (val > this.bestRenown) {
      this.bestRenown = val;
    }
  }

  selectHub(hub: HubId | null): void {
    if (this.screen !== 'playing') return;
    this.selectedHub = hub;
    if (this.tutorialActive && this.tutorialStepIndex === 1 && hub !== null) {
      this.tutorialStepIndex = 2;
    }
    this.emitState();
  }

  nextTutorialStep(): void {
    if (!this.tutorialActive) return;
    if (this.tutorialStepIndex + 1 >= TUTORIAL_STEPS.length) {
      this.tutorialActive = false;
    } else {
      this.tutorialStepIndex += 1;
    }
    this.emitState();
  }

  skipTutorial(): void {
    if (!this.tutorialActive) return;
    this.tutorialActive = false;
    this.emitState();
  }

  getLogs(): SeasonLogEntry[] {
    return this.logs.slice(-8).reverse();
  }

  getHubActions(hub: HubId): HubActionDef[] {
    const sType = this.getSeasonType();
    const hasAp = this.actionsLeft > 0;
    const apReason = hasAp ? undefined : 'No Steward Orders left — advance season';
    const r = this.resources;

    if (hub === 'river_port') {
      const bargeCost = sType === 'flood' ? 8 : 12;
      const sellReward = sType === 'trade_peak' ? 24 : 18;
      return [
        {
          id: 'charter_barge',
          hub,
          label: 'Charter Grain Barge',
          summary:
            sType === 'flood'
              ? 'Flood Season discount! High river carries full grain pinasses.'
              : 'Send a river barge to bring fresh millet and rice.',
          costText: `${bargeCost} Cowries · 1 Order`,
          effectText: '+18 Grain',
          canAfford: hasAp && r.cowries >= bargeCost,
          disabledReason: !hasAp ? apReason : r.cowries < bargeCost ? 'Need more Cowries' : undefined,
          highlight: r.grain < 14,
        },
        {
          id: 'sell_grain',
          hub,
          label: 'Trade Surplus Grain',
          summary: 'Sell extra grain to passing merchants for treasury Cowries.',
          costText: '12 Grain · 1 Order',
          effectText: `+${sellReward} Cowries`,
          canAfford: hasAp && r.grain >= 12,
          disabledReason: !hasAp ? apReason : r.grain < 12 ? 'Need at least 12 Grain' : undefined,
        },
      ];
    }

    if (hub === 'caravan_gate') {
      const basePaperCost = sType === 'trade_peak' ? 10 : 14;
      const paperCost = basePaperCost + (this.duneBlocked ? 4 : 0);
      const tollGain = sType === 'trade_peak' ? 28 : sType === 'sandstorm' ? 14 : 20;
      const actions: HubActionDef[] = [
        {
          id: 'import_paper',
          hub,
          label: 'Import Paper Caravan',
          summary: this.duneBlocked
            ? 'Shifting dunes add +4 Cowries until cleared!'
            : sType === 'trade_peak'
              ? 'Trade Peak discount on fine Saharan paper reams!'
              : 'Bring camel loads of writing paper for Sankore scribes.',
          costText: `${paperCost} Cowries · 1 Order`,
          effectText: '+14 Paper',
          canAfford: hasAp && r.cowries >= paperCost,
          disabledReason: !hasAp ? apReason : r.cowries < paperCost ? 'Need more Cowries' : undefined,
          highlight: r.paper < 8,
        },
        {
          id: 'collect_tolls',
          hub,
          label: 'Collect Caravan Tolls',
          summary:
            sType === 'trade_peak'
              ? 'Busy dry-season caravans pay generous gate duties!'
              : 'Gather safe-passage duties from salt & gold traders.',
          costText: '1 Order',
          effectText: `+${tollGain} Cowries`,
          canAfford: hasAp,
          disabledReason: apReason,
          highlight: r.cowries < 15,
        },
      ];
      if (this.duneBlocked) {
        actions.unshift({
          id: 'clear_dunes',
          hub,
          label: 'Clear Shifting Dunes',
          summary: 'Send work crews to shovel wind-blown sand off the caravan tracks.',
          costText: '8 Cowries · 1 Order',
          effectText: 'Removes dune surcharge & saves Water',
          canAfford: hasAp && r.cowries >= 8,
          disabledReason: !hasAp ? apReason : r.cowries < 8 ? 'Need 8 Cowries' : undefined,
          highlight: true,
        });
      }
      return actions;
    }

    if (hub === 'sankore') {
      const nextTier = this.archiveTier + 1;
      const expandMsCost = 4 + this.archiveTier * 2; // 6, 8, 10
      const expandCowryCost = 14 + this.archiveTier * 8; // 22, 30, 38
      const canExpand = this.archiveTier < this.maxArchiveTier;
      const cap = this.getArchiveCapacity();
      return [
        {
          id: 'patronize_scribe',
          hub,
          label: `Patronize Scribe Guild (${this.scribes}/${this.maxScribes})`,
          summary: 'Sponsor a new guild (+2 Manuscripts & +6 Cowries per season; uses 3 Paper, 3 Grain, 3 Water).',
          costText: '15 Cowries · 1 Order',
          effectText: '+1 Scribe Guild · +5 Renown',
          canAfford: hasAp && this.scribes < this.maxScribes && r.cowries >= 15,
          disabledReason: !hasAp
            ? apReason
            : this.scribes >= this.maxScribes
              ? 'Maximum Scribe Guilds reached'
              : r.cowries < 15
                ? 'Need 15 Cowries'
                : undefined,
        },
        {
          id: 'commission_folio',
          hub,
          label: 'Commission Express Folio',
          summary: 'Pay master calligraphers to finish manuscripts right away.',
          costText: '6 Paper · 8 Cowries · 1 Order',
          effectText: '+3 Manuscripts',
          canAfford: hasAp && r.paper >= 6 && r.cowries >= 8 && r.manuscripts < cap,
          disabledReason: !hasAp
            ? apReason
            : r.manuscripts >= cap
              ? 'Archive shelves full — expand or host a festival'
              : r.paper < 6
                ? 'Need 6 Paper'
                : r.cowries < 8
                  ? 'Need 8 Cowries'
                  : undefined,
        },
        {
          id: 'expand_archive',
          hub,
          label: canExpand ? `Expand Archive to Tier ${nextTier}` : 'Grand Archive Complete',
          summary: canExpand
            ? `Build a larger adobe library wing (+10 shelf capacity, +25 Renown, +6 Cowries/season).`
            : 'Sankore’s Grand Archives stand renowned across the world!',
          costText: canExpand ? `${expandMsCost} Manuscripts · ${expandCowryCost} Cowries · 1 Order` : 'Max Tier',
          effectText: canExpand ? `Archive Tier ${nextTier} · +25 Renown` : 'Mastered',
          canAfford:
            hasAp && canExpand && r.manuscripts >= expandMsCost && r.cowries >= expandCowryCost,
          disabledReason: !canExpand
            ? 'Already at Max Archive Tier'
            : !hasAp
              ? apReason
              : r.manuscripts < expandMsCost
                ? `Need ${expandMsCost} Manuscripts`
                : r.cowries < expandCowryCost
                  ? `Need ${expandCowryCost} Cowries`
                  : undefined,
          highlight: canExpand && r.manuscripts >= expandMsCost && r.cowries >= expandCowryCost,
        },
      ];
    }

    if (hub === 'oasis_wells') {
      const canIrrigate = this.irrigationLevel < this.maxIrrigationLevel;
      const irrCost = 16 + this.irrigationLevel * 6;
      return [
        {
          id: 'maintain_wells',
          hub,
          label: 'Dredge & Maintain Wells',
          summary: 'Clean silt from the oasis wells to draw fresh water from the water table.',
          costText: '10 Cowries · 1 Order',
          effectText: '+22 Water · 100% Well Integrity',
          canAfford: hasAp && r.cowries >= 10,
          disabledReason: !hasAp ? apReason : r.cowries < 10 ? 'Need 10 Cowries' : undefined,
          highlight: r.water < 15 || this.wellIntegrity < 75,
        },
        {
          id: 'build_irrigation',
          hub,
          label: canIrrigate
            ? `Stone Irrigation Channels (Lv.${this.irrigationLevel + 1})`
            : 'Irrigation Mastered (Lv.3)',
          summary: canIrrigate
            ? 'Line channels with stone to reduce evaporation (+4 Water/season & softer Sandstorm loss).'
            : 'Oasis water channels are fully stone-lined!',
          costText: canIrrigate ? `${irrCost} Cowries · 1 Order` : 'Max Level',
          effectText: canIrrigate ? '+4 Water/season · Sandstorm shield' : 'Active',
          canAfford: hasAp && canIrrigate && r.cowries >= irrCost,
          disabledReason: !canIrrigate
            ? 'Max Irrigation reached'
            : !hasAp
              ? apReason
              : r.cowries < irrCost
                ? `Need ${irrCost} Cowries`
                : undefined,
        },
      ];
    }

    // festival_plaza
    const festRenown = sType === 'trade_peak' ? 38 : 30;
    const festCowries = sType === 'trade_peak' ? 26 : 20;
    return [
      {
        id: 'host_festival',
        hub,
        label: 'Host Manuscript Festival',
        summary:
          sType === 'trade_peak'
            ? 'Dry-Season Trade Peak bonus! Visiting scholars flock to Timbuktu.'
            : 'Display Sankore’s finest folios under indigo canopies to boost Civic Renown.',
        costText: '5 Manuscripts · 8 Grain · 6 Water · 1 Order',
        effectText: `+${festRenown} Renown · +${festCowries} Cowries`,
        canAfford:
          hasAp && r.manuscripts >= 5 && r.grain >= 8 && r.water >= 6,
        disabledReason: !hasAp
          ? apReason
          : r.manuscripts < 5
            ? 'Need 5 Manuscripts'
            : r.grain < 8
              ? 'Need 8 Grain'
              : r.water < 6
                ? 'Need 6 Water'
                : undefined,
        highlight: r.manuscripts >= 5 && r.grain >= 14 && r.water >= 12,
      },
      {
        id: 'reading_circle',
        hub,
        label: 'Public Reading Circle',
        summary: 'Host an intimate courtyard lecture sharing newly copied manuscripts.',
        costText: '2 Manuscripts · 1 Order',
        effectText: '+12 Renown · +10 Cowries',
        canAfford: hasAp && r.manuscripts >= 2,
        disabledReason: !hasAp ? apReason : r.manuscripts < 2 ? 'Need 2 Manuscripts' : undefined,
      },
    ];
  }

  performAction(actionId: string): boolean {
    if (this.screen !== 'playing' || this.outcome !== 'none') return false;
    if (this.actionsLeft <= 0) return false;

    const sType = this.getSeasonType();
    const r = this.resources;
    let hub: HubId = 'sankore';
    let label = '';
    let floatText = '';
    let tokenType: 'barge' | 'caravan' | 'manuscript' | 'water' | 'festival' | 'dune_clear' | undefined;
    let conceptToTrigger: string | null = null;

    switch (actionId) {
      case 'charter_barge': {
        const cost = sType === 'flood' ? 8 : 12;
        if (r.cowries < cost) return false;
        r.cowries -= cost;
        r.grain += 18;
        hub = 'river_port';
        label = 'Charter Grain Barge';
        floatText = '+18 Grain';
        tokenType = 'barge';
        conceptToTrigger = 'supply_chain';
        break;
      }
      case 'sell_grain': {
        if (r.grain < 12) return false;
        const gain = sType === 'trade_peak' ? 24 : 18;
        r.grain -= 12;
        r.cowries += gain;
        hub = 'river_port';
        label = 'Trade Surplus Grain';
        floatText = `+${gain} Cowries`;
        tokenType = 'barge';
        break;
      }
      case 'import_paper': {
        const cost = (sType === 'trade_peak' ? 10 : 14) + (this.duneBlocked ? 4 : 0);
        if (r.cowries < cost) return false;
        r.cowries -= cost;
        r.paper += 14;
        hub = 'caravan_gate';
        label = 'Import Paper Caravan';
        floatText = '+14 Paper';
        tokenType = 'caravan';
        conceptToTrigger = 'supply_chain';
        break;
      }
      case 'collect_tolls': {
        const gain = sType === 'trade_peak' ? 28 : sType === 'sandstorm' ? 14 : 20;
        r.cowries += gain;
        hub = 'caravan_gate';
        label = 'Collect Caravan Tolls';
        floatText = `+${gain} Cowries`;
        tokenType = 'caravan';
        break;
      }
      case 'clear_dunes': {
        if (!this.duneBlocked || r.cowries < 8) return false;
        r.cowries -= 8;
        this.duneBlocked = false;
        r.renown += 4;
        hub = 'caravan_gate';
        label = 'Clear Shifting Dunes';
        floatText = 'Routes Cleared! +4 Renown';
        tokenType = 'dune_clear';
        break;
      }
      case 'patronize_scribe': {
        if (this.scribes >= this.maxScribes || r.cowries < 15) return false;
        r.cowries -= 15;
        this.scribes += 1;
        r.renown += 5;
        hub = 'sankore';
        label = 'Patronize Scribe Guild';
        floatText = '+1 Scribe · +5 Renown';
        tokenType = 'manuscript';
        conceptToTrigger = 'patronage';
        break;
      }
      case 'commission_folio': {
        const cap = this.getArchiveCapacity();
        if (r.paper < 6 || r.cowries < 8 || r.manuscripts >= cap) return false;
        r.paper -= 6;
        r.cowries -= 8;
        const added = Math.min(3, cap - r.manuscripts);
        r.manuscripts += added;
        this.manuscriptsCreatedTotal += added;
        hub = 'sankore';
        label = 'Commission Express Folio';
        floatText = `+${added} Manuscripts`;
        tokenType = 'manuscript';
        conceptToTrigger = 'patronage';
        break;
      }
      case 'expand_archive': {
        if (this.archiveTier >= this.maxArchiveTier) return false;
        const msCost = 4 + this.archiveTier * 2;
        const cowryCost = 14 + this.archiveTier * 8;
        if (r.manuscripts < msCost || r.cowries < cowryCost) return false;
        r.manuscripts -= msCost;
        r.cowries -= cowryCost;
        this.archiveTier += 1;
        r.renown += 25;
        hub = 'sankore';
        label = `Archive Tier ${this.archiveTier}`;
        floatText = `Tier ${this.archiveTier}! +25 Renown`;
        tokenType = 'manuscript';
        conceptToTrigger = 'archive_preservation';
        break;
      }
      case 'maintain_wells': {
        if (r.cowries < 10) return false;
        r.cowries -= 10;
        r.water += 22;
        this.wellIntegrity = 100;
        hub = 'oasis_wells';
        label = 'Dredge & Maintain Wells';
        floatText = '+22 Water';
        tokenType = 'water';
        break;
      }
      case 'build_irrigation': {
        if (this.irrigationLevel >= this.maxIrrigationLevel) return false;
        const cost = 16 + this.irrigationLevel * 6;
        if (r.cowries < cost) return false;
        r.cowries -= cost;
        this.irrigationLevel += 1;
        r.water += 6;
        hub = 'oasis_wells';
        label = `Stone Irrigation Lv.${this.irrigationLevel}`;
        floatText = '+4 Water/Season';
        tokenType = 'water';
        break;
      }
      case 'host_festival': {
        if (r.manuscripts < 5 || r.grain < 8 || r.water < 6) return false;
        const renownGain = sType === 'trade_peak' ? 38 : 30;
        const cowryGain = sType === 'trade_peak' ? 26 : 20;
        r.manuscripts -= 5;
        r.grain -= 8;
        r.water -= 6;
        r.renown += renownGain;
        r.cowries += cowryGain;
        this.festivalsHosted += 1;
        hub = 'festival_plaza';
        label = 'Manuscript Festival';
        floatText = `+${renownGain} Renown · +${cowryGain} Cowries`;
        tokenType = 'festival';
        conceptToTrigger = 'civic_renown';
        break;
      }
      case 'reading_circle': {
        if (r.manuscripts < 2) return false;
        r.manuscripts -= 2;
        r.renown += 12;
        r.cowries += 10;
        hub = 'festival_plaza';
        label = 'Public Reading Circle';
        floatText = '+12 Renown · +10 Cowries';
        tokenType = 'festival';
        conceptToTrigger = 'civic_renown';
        break;
      }
      default:
        return false;
    }

    this.actionsLeft -= 1;
    this.lastEventBanner = `${label}: ${floatText}`;
    if (this.resources.renown > this.bestRenown) {
      this.bestRenown = this.resources.renown;
    }

    this.emit('actionPerformed', { actionId, hub, label, floatText, tokenType });

    if (conceptToTrigger) {
      this.tryUnlockConcept(conceptToTrigger);
    }

    this.checkEarlyVictory();
    this.emitState();
    return true;
  }

  computeForecast(): ForecastDelta {
    const nextSeasonNum = Math.min(this.season + 1, this.maxSeasons);
    const nextType = this.getSeasonType(nextSeasonNum);
    const curType = this.getSeasonType(this.season);

    // Grain consumption: base town 4 + 3 per scribe guild
    const grainUse = 4 + this.scribes * 3;
    const grainIn = curType === 'flood' ? 4 : 0; // flood harvest bonus

    // Paper consumption & manuscript output
    const activeScribes = Math.min(this.scribes, Math.floor(this.resources.paper / 3));
    const paperUse = activeScribes * 3;
    const cap = this.getArchiveCapacity();
    const rawMs = activeScribes * 2;
    const msGain = Math.max(0, Math.min(rawMs, cap - this.resources.manuscripts));

    // Water consumption & recharge
    let waterUse = 4 + this.scribes * 3;
    if (curType === 'trade_peak') waterUse += 4;
    if (curType === 'sandstorm') {
      waterUse += Math.max(3, 9 - this.irrigationLevel * 2);
      if (this.duneBlocked) waterUse += 3;
    }
    const wellFactor = this.wellIntegrity < 65 ? -3 : 0;
    const floodWater = curType === 'flood' ? 6 : 0;
    const waterIn = 4 + this.irrigationLevel * 4 + floodWater + wellFactor;

    // Cowries passive income (scribe tuition + archive endowment)
    const cowryIn = 6 + this.scribes * 5 + (this.archiveTier - 1) * 6;
    const renownIn = this.archiveTier >= 2 ? (this.archiveTier - 1) * 3 : 0;

    const warnings: string[] = [];
    if (this.resources.grain + grainIn - grainUse <= 0) {
      warnings.push('Grain shortage! Charter a Grain Barge at the River Port.');
    }
    if (this.resources.water + waterIn - waterUse <= 0) {
      warnings.push('Water table low! Dredge the Oasis Wells.');
    }
    if (activeScribes < this.scribes) {
      warnings.push('Low Paper: some scribes will sit idle unless you import Paper.');
    }
    if (this.resources.manuscripts + rawMs > cap) {
      warnings.push('Archive shelves nearly full: Expand Archives or host a Festival.');
    }
    if (nextType === 'sandstorm') {
      warnings.push('Forecast: Harmattan Sandstorm arrives next season — stock Water!');
    }

    return {
      grain: grainIn - grainUse,
      paper: -paperUse,
      water: waterIn - waterUse,
      manuscripts: msGain,
      cowries: cowryIn,
      renown: renownIn,
      nextSeasonType: nextType,
      nextSeasonName: SEASON_META[nextType].name,
      warnings,
    };
  }

  advanceSeason(): void {
    if (this.screen !== 'playing' || this.outcome !== 'none') return;

    if (this.tutorialActive) {
      this.tutorialActive = false;
    }

    const forecast = this.computeForecast();
    const r = this.resources;

    r.grain = Math.max(0, r.grain + forecast.grain);
    r.paper = Math.max(0, r.paper + forecast.paper);
    r.water = Math.max(0, r.water + forecast.water);
    r.manuscripts = Math.min(this.getArchiveCapacity(), r.manuscripts + forecast.manuscripts);
    this.manuscriptsCreatedTotal += forecast.manuscripts;
    r.cowries += forecast.cowries;
    r.renown += forecast.renown;

    // Well wear
    const curType = this.getSeasonType(this.season);
    const wear = curType === 'sandstorm' ? 24 : curType === 'trade_peak' ? 14 : 6;
    this.wellIntegrity = Math.max(30, this.wellIntegrity - wear);

    // Check crisis (famine or drought)
    let crisisNote = '';
    if (r.grain === 0 || r.water === 0) {
      this.crisisStrikes += 1;
      const missing = r.grain === 0 && r.water === 0 ? 'Grain & Water' : r.grain === 0 ? 'Grain' : 'Water';
      r.renown = Math.max(0, r.renown - 8);
      crisisNote = `Crisis Warning (${this.crisisStrikes}/2): Timbuktu ran out of ${missing}!`;
    } else if (this.crisisStrikes > 0) {
      this.crisisStrikes = 0;
    }

    if (r.renown > this.bestRenown) {
      this.bestRenown = r.renown;
    }

    // Defeat checks
    if (this.crisisStrikes >= 2) {
      this.finishGame(
        'defeat',
        'Supply Crisis in Timbuktu',
        'Two consecutive seasons without Grain or Water forced scholars to leave Sankore. Balance river barges and oasis wells earlier next time!'
      );
      return;
    }

    if (r.cowries <= 0 && r.grain < 12 && r.manuscripts < 2) {
      this.finishGame(
        'defeat',
        'Treasury Exhausted',
        'With an empty treasury and no trade goods left, Timbuktu could not fund barges or caravans. Collect Caravan Tolls during Trade Peaks!'
      );
      return;
    }

    // End of 12 seasons check
    if (this.season >= this.maxSeasons) {
      if (r.renown >= 100 && this.archiveTier >= 2) {
        this.finishGame(
          'victory',
          'Golden Age of Sankore!',
          `Across 12 seasons you preserved ${this.manuscriptsCreatedTotal} manuscripts, reached Archive Tier ${this.archiveTier}, and earned ${r.renown} Civic Renown!`
        );
      } else {
        this.finishGame(
          'defeat',
          'Stewardship Term Complete',
          `You sustained Timbuktu through 12 seasons with ${r.renown} Civic Renown and Archive Tier ${this.archiveTier}, just short of the Golden Age goal (120 Renown & Tier 3). Try hosting more Manuscript Festivals!`
        );
      }
      return;
    }

    // Advance to next season
    this.season += 1;
    this.actionsLeft = this.maxActions;
    const newType = this.getSeasonType(this.season);
    this.duneBlocked = newType === 'sandstorm';

    const sMeta = SEASON_META[newType];
    const headline = crisisNote || `Season ${this.season}: ${sMeta.name} — ${sMeta.summary}`;
    this.lastEventBanner = headline;

    this.logs.push({
      season: this.season,
      seasonType: newType,
      headline: sMeta.name,
      details: `Produced +${forecast.manuscripts} Manuscripts, +${forecast.cowries} Cowries.${crisisNote ? ' ' + crisisNote : ''}`,
    });

    this.emit('seasonAdvanced', {
      season: this.season,
      seasonType: newType,
      headline,
      sandstorm: newType === 'sandstorm',
    });

    if (newType === 'trade_peak') {
      this.tryUnlockConcept('trade_peak');
    } else if (newType === 'sandstorm') {
      this.tryUnlockConcept('water_table');
    }

    this.checkEarlyVictory();
    this.emitState();
  }

  private checkEarlyVictory(): void {
    if (
      this.outcome === 'none' &&
      this.resources.renown >= this.targetRenown &&
      this.archiveTier >= this.targetArchiveTier
    ) {
      this.finishGame(
        'victory',
        'Sankore Shines Across the Sahara!',
        `Remarkable stewardship! By Season ${this.season} you reached ${this.resources.renown} Civic Renown and Archive Tier ${this.archiveTier}, making Timbuktu a beacon of world scholarship.`
      );
    }
  }

  private finishGame(outcome: 'victory' | 'defeat', title: string, reason: string): void {
    this.outcome = outcome;
    this.outcomeTitle = title;
    this.outcomeReason = reason;
    this.screen = 'gameover';
    this.selectedHub = null;
    if (this.resources.renown > this.bestRenown) {
      this.bestRenown = this.resources.renown;
    }
    const snap = this.getSnapshot();
    this.emit('stateChanged', snap);
    this.emit('gameOver', snap);
  }

  private tryUnlockConcept(id: string): void {
    if (!CONCEPTS[id] || this.unlockedConcepts.has(id)) return;
    this.unlockedConcepts.add(id);
    this.emit('conceptUnlocked', id);
  }

  getSnapshot(): SimSnapshot {
    const seasonType = this.getSeasonType();
    return {
      screen: this.screen,
      season: this.season,
      maxSeasons: this.maxSeasons,
      year: Math.floor((this.season - 1) / 3) + 1,
      seasonType,
      seasonName: SEASON_META[seasonType].name,
      actionsLeft: this.actionsLeft,
      maxActions: this.maxActions,
      resources: { ...this.resources },
      scribes: this.scribes,
      maxScribes: this.maxScribes,
      archiveTier: this.archiveTier,
      maxArchiveTier: this.maxArchiveTier,
      archiveCapacity: this.getArchiveCapacity(),
      wellIntegrity: this.wellIntegrity,
      irrigationLevel: this.irrigationLevel,
      maxIrrigationLevel: this.maxIrrigationLevel,
      duneBlocked: this.duneBlocked,
      crisisStrikes: this.crisisStrikes,
      selectedHub: this.selectedHub,
      targetRenown: this.targetRenown,
      targetArchiveTier: this.targetArchiveTier,
      outcome: this.outcome,
      outcomeTitle: this.outcomeTitle,
      outcomeReason: this.outcomeReason,
      festivalsHosted: this.festivalsHosted,
      manuscriptsCreatedTotal: this.manuscriptsCreatedTotal,
      forecast: this.computeForecast(),
      lastEventBanner: this.lastEventBanner,
      unlockedConcepts: Array.from(this.unlockedConcepts),
      tutorialActive: this.tutorialActive,
      tutorialStepIndex: this.tutorialStepIndex,
      paused: this.paused,
      bestRenown: this.bestRenown,
    };
  }

  private emitState(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}
