'use client';

import { useGameStore, Team } from '@/store/gameStore';
import { formatCurrency } from '@/utils/format';

export const Leaderboard = () => {
  const { teams, commodities } = useGameStore();

  const getTeamWealth = (team: Team) => {
    let totalInvested = 0;
    Object.entries(team.portfolio).forEach(([comId, units]) => {
      const commodity = commodities.find(c => c.id === comId);
      if (commodity) {
        totalInvested += commodity.price * units;
      }
    });
    return team.cash + totalInvested;
  };

  const rankedTeams = [...teams].sort((a, b) => getTeamWealth(b) - getTeamWealth(a));

  return (
    <div className="glass-panel rounded-3xl p-8 flex flex-col h-full">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <span className="w-2 h-8 bg-brand-500 rounded-full inline-block"></span>
        Live Leaderboard
      </h2>
      
      <div className="flex flex-col gap-4 flex-grow">
        {rankedTeams.map((team, index) => {
          const totalWealth = getTeamWealth(team);
          return (
            <div 
              key={team.id} 
              className={`flex items-center justify-between p-4 rounded-xl transition-all
                ${index === 0 ? 'bg-gradient-to-r from-brand-500/20 to-transparent border border-brand-500/30' : 'bg-white/5 border border-white/5'}
              `}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg
                  ${index === 0 ? 'bg-brand-500 text-black' : 'bg-zinc-800 text-zinc-400'}
                `}>
                  #{index + 1}
                </div>
                <div>
                  <h3 className={`font-bold text-lg ${index === 0 ? 'text-brand-300' : 'text-white'}`}>
                    {team.name}
                  </h3>
                  <p className="text-zinc-500 text-sm font-mono">
                    Cash: {formatCurrency(team.cash)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-zinc-400 mb-1">Total Wealth</p>
                <p className={`font-mono font-bold text-xl ${index === 0 ? 'text-brand-400 text-glow' : 'text-zinc-300'}`}>
                  {formatCurrency(totalWealth)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
