import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CommodityId = 'TECH' | 'OIL' | 'GOLD' | 'FOOD' | 'SHIP' | 'ENERGY' | 'CRYPTO';

export interface Commodity {
  id: CommodityId;
  name: string;
  price: number;
  previousPrice: number;
}

export interface Team {
  id: string;
  name: string;
  cash: number;
  portfolio: Record<CommodityId, number>;
}

export interface GameState {
  period: number;
  timer: number; // in seconds
  isTimerRunning: boolean;
  lastTickTime: number;
  scenarioTitle: string;
  isShockEventActive: boolean;
  commodities: Commodity[];
  teams: Team[];
  
  // Actions
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tickTimer: () => void;
  setTimer: (time: number) => void;
  executeTransaction: (teamId: string, commodityId: CommodityId, action: 'BUY' | 'SELL', amountUsd: number) => { success: boolean; message: string };
  nextPeriod: () => void;
  triggerShockEvent: () => void;
  resetGame: () => void;
}

const INITIAL_TEAMS: Team[] = [
  { id: 'team1', name: 'Team 1', cash: 100000, portfolio: { TECH: 0, OIL: 0, GOLD: 0, FOOD: 0, SHIP: 0, ENERGY: 0, CRYPTO: 0 } },
  { id: 'team2', name: 'Team 2', cash: 100000, portfolio: { TECH: 0, OIL: 0, GOLD: 0, FOOD: 0, SHIP: 0, ENERGY: 0, CRYPTO: 0 } },
  { id: 'team3', name: 'Team 3', cash: 100000, portfolio: { TECH: 0, OIL: 0, GOLD: 0, FOOD: 0, SHIP: 0, ENERGY: 0, CRYPTO: 0 } },
];

const INITIAL_COMMODITIES: Commodity[] = [
  { id: 'TECH', name: 'Technology Stocks', price: 100, previousPrice: 100 },
  { id: 'OIL', name: 'Crude Oil', price: 100, previousPrice: 100 },
  { id: 'GOLD', name: 'Gold', price: 100, previousPrice: 100 },
  { id: 'FOOD', name: 'Agricultural', price: 100, previousPrice: 100 },
  { id: 'SHIP', name: 'Shipping Industry', price: 100, previousPrice: 100 },
  { id: 'ENERGY', name: 'Renewable Energy', price: 100, previousPrice: 100 },
  { id: 'CRYPTO', name: 'Cryptocurrency', price: 100, previousPrice: 100 },
];

// Definition of scenarios and price changes
const PERIOD_DATA = [
  {
    title: "Initial State - Preparation",
    changes: { TECH: 0, OIL: 0, GOLD: 0, FOOD: 0, SHIP: 0, ENERGY: 0, CRYPTO: 0 }
  },
  {
    title: "Economic Expansion!",
    changes: { TECH: 0.15, OIL: 0.10, GOLD: -0.05, FOOD: 0.05, SHIP: 0.12, ENERGY: 0.18, CRYPTO: 0.20 }
  },
  {
    title: "Supply Chain Disruption",
    changes: { TECH: -0.08, OIL: 0.20, GOLD: 0.10, FOOD: 0.12, SHIP: -0.15, ENERGY: 0.05, CRYPTO: -0.10 }
  },
  {
    title: "Technology Boom",
    changes: { TECH: 0.40, OIL: -0.05, GOLD: 0.05, FOOD: 0.10, SHIP: 0.10, ENERGY: -0.10, CRYPTO: 0.10 },
    shockTitle: "Global Financial Crisis",
    shockChanges: { TECH: -0.25, OIL: -0.20, GOLD: 0.35, FOOD: 0.05, SHIP: -0.30, ENERGY: -0.18, CRYPTO: -0.40 }
  },
  {
    title: "Green Energy Revolution",
    changes: { TECH: 0.12, OIL: -0.15, GOLD: -0.05, FOOD: 0.03, SHIP: 0.08, ENERGY: 0.30, CRYPTO: 0.10 }
  },
  {
    title: "The New Digital Era",
    changes: { TECH: 0.30, OIL: -0.20, GOLD: -0.08, FOOD: 0.06, SHIP: -0.05, ENERGY: 0.05, CRYPTO: 0.25 },
    shockTitle: "The Master's Final Move",
    shockChanges: { TECH: -0.20, OIL: 0.15, GOLD: 0.25, FOOD: 0.08, SHIP: 0.05, ENERGY: -0.10, CRYPTO: -0.45 }
  }
];

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      period: 0,
      timer: 60,
      isTimerRunning: false,
      lastTickTime: 0,
      scenarioTitle: PERIOD_DATA[0].title,
      isShockEventActive: false,
      commodities: INITIAL_COMMODITIES,
      teams: INITIAL_TEAMS,

      startTimer: () => set({ isTimerRunning: true }),
      pauseTimer: () => set({ isTimerRunning: false }),
      resetTimer: () => set({ timer: 60, isTimerRunning: false }),
      setTimer: (time: number) => set({ timer: time }),
      tickTimer: () => {
        const { timer, isTimerRunning, lastTickTime } = get();
        const now = Date.now();
        if (isTimerRunning && timer > 0) {
          if (now - lastTickTime >= 900) {
            set({ timer: timer - 1, lastTickTime: now });
          }
        } else if (timer === 0 && isTimerRunning) {
          set({ isTimerRunning: false });
        }
      },

      executeTransaction: (teamId, commodityId, action, amountUsd) => {
        const state = get();
        const teamIndex = state.teams.findIndex(t => t.id === teamId);
        const commodity = state.commodities.find(c => c.id === commodityId);

        if (teamIndex === -1 || !commodity) return { success: false, message: "Team or Commodity not found" };
        if (amountUsd < 5000) return { success: false, message: "Minimum transaction is $5,000" };

        const team = state.teams[teamIndex];
        const adminFee = amountUsd * 0.02;
        const effectiveAmount = amountUsd - adminFee;

        let newTeams = [...state.teams];
        let newTeam = { ...team, portfolio: { ...team.portfolio } };

        if (action === 'BUY') {
          if (team.cash < amountUsd) return { success: false, message: "Insufficient cash" };
          
          const unitsToBuy = Math.floor(effectiveAmount / commodity.price);
          if (unitsToBuy <= 0) return { success: false, message: "Not enough to buy 1 unit after fee" };

      
          const actualCost = unitsToBuy * commodity.price;
       
          newTeam.cash -= amountUsd; 
          const leftover = effectiveAmount - actualCost;
          newTeam.cash += leftover; 

          newTeam.portfolio[commodityId] += unitsToBuy;

        } else {
  
          const maxUnits = team.portfolio[commodityId];
          const unitsToSell = Math.floor(amountUsd / commodity.price); 
          
          if (unitsToSell <= 0) return { success: false, message: "Not enough to sell 1 unit" };
          if (unitsToSell > maxUnits) return { success: false, message: "Insufficient units in portfolio" };

          const grossRevenue = unitsToSell * commodity.price;
          const fee = grossRevenue * 0.02; 
          const netRevenue = grossRevenue - fee;

          newTeam.cash += netRevenue;
          newTeam.portfolio[commodityId] -= unitsToSell;
        }

        newTeams[teamIndex] = newTeam;
        set({ teams: newTeams });
        return { success: true, message: `Successfully ${action === 'BUY' ? 'bought' : 'sold'} units!` };
      },

      nextPeriod: () => {
        const { period, commodities } = get();
        if (period >= 5) return;

        const nextPeriodIndex = period + 1;
        const periodInfo = PERIOD_DATA[nextPeriodIndex];
        
        const newCommodities = commodities.map(c => {
          const changePct = periodInfo.changes[c.id as keyof typeof periodInfo.changes];
          const newPrice = Math.max(1, c.price * (1 + changePct)); // Prevent going <= 0 arbitrarily
          return {
            ...c,
            previousPrice: c.price,
            price: Number(newPrice.toFixed(2)) // Keep 2 decimal precision
          };
        });

        set({
          period: nextPeriodIndex,
          scenarioTitle: periodInfo.title,
          isShockEventActive: false,
          commodities: newCommodities,
          timer: 60, // Reset timer on new period
          isTimerRunning: false,
        });
      },

      triggerShockEvent: () => {
        const { period, commodities, isShockEventActive } = get();
        if (isShockEventActive || (period !== 3 && period !== 5)) return;

        const periodInfo = PERIOD_DATA[period];
        if (!periodInfo.shockChanges) return;

        const shockChanges = periodInfo.shockChanges;
        const newCommodities = commodities.map(c => {
          const changePct = shockChanges[c.id as keyof typeof shockChanges];
          const newPrice = Math.max(1, c.price * (1 + changePct));
          return {
            ...c,
            previousPrice: c.price,
            price: Number(newPrice.toFixed(2))
          };
        });

        set({
          scenarioTitle: periodInfo.shockTitle || "SHOCK EVENT!",
          isShockEventActive: true,
          commodities: newCommodities,
        });
      },

      resetGame: () => {
        set({
          period: 0,
          timer: 60,
          isTimerRunning: false,
          lastTickTime: 0,
          scenarioTitle: PERIOD_DATA[0].title,
          isShockEventActive: false,
          commodities: INITIAL_COMMODITIES,
          teams: INITIAL_TEAMS,
        });
      }
    }),
    {
      name: 'trading-maverick-storage', // key in localstorage
    }
  )
);

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === 'trading-maverick-storage') {
      useGameStore.persist.rehydrate();
    }
  });
}
