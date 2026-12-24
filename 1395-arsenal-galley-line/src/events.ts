import EventEmitter from 'eventemitter3';
import { EduTipId, HudSnapshot } from './types';

export interface GameEvents {
  sceneReady: () => void;
  hudUpdate: (snapshot: HudSnapshot) => void;
  showEduTip: (tipId: EduTipId) => void;
  shiftComplete: (summary: {
    shiftIndex: number;
    completed: number;
    quota: number;
    elapsedSeconds: number;
    score: number;
    accuracy: number;
    isFinalVictory: boolean;
  }) => void;
  gameOver: (summary: {
    shiftIndex: number;
    completed: number;
    quota: number;
    elapsedSeconds: number;
    score: number;
    accuracy: number;
  }) => void;
}

export const gameEvents = new EventEmitter<GameEvents>();
