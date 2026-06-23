'use client';

import { useGameStore } from '@/store/gameStore';
import { TransactionForm } from '@/components/admin/TransactionForm';
import { GameControls } from '@/components/admin/GameControls';
import { formatCurrency, formatPrice } from '@/utils/format';

export default function AdminPanel() {
  const { period, teams, commodities, scenarioTitle, isShockEventActive } = useGameStore();

  return (
    <div className="min-h-screen p-8 relative z-10 flex flex-col gap-8">
      <header className="glass-panel rounded-2xl p-6 flex justify-between items-center border-b-4 border-b-brand-500">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-white">GM Control Panel</h1>
          <p className="text-zinc-400 font-mono mt-1">Trading Maverick v1.0</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-zinc-400 uppercase tracking-widest">Current Status</p>
          <p className="font-bold text-lg text-brand-300">Period {period} <span className="text-zinc-600">|</span> {isShockEventActive ? 'SHOCK EVENT' : 'Normal'}</p>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Controls & Input */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-8">
          <GameControls />
          <TransactionForm />
        </div>

        {/* Right Column: Game State Overview */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-8">
          {/* Teams Status */}
          <div className="glass-panel p-6 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Teams Status Overview</h2>
            <div className="flex flex-col gap-4">
              {teams.map(team => (
                <div key={team.id} className="bg-white/5 border border-white/5 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-3 border-b border-white/10 pb-3">
                    <h3 className="font-bold text-brand-300">{team.name}</h3>
                    <span className="font-mono text-white">Cash: {formatCurrency(team.cash)}</span>
                  </div>
                  <div className="flex gap-4 flex-wrap">
                    {Object.entries(team.portfolio).map(([comId, units]) => (
                      <div key={comId} className="bg-black/30 px-3 py-1 rounded text-sm font-mono flex gap-2">
                        <span className="text-zinc-400">{comId}:</span>
                        <span className={units > 0 ? 'text-white font-bold' : 'text-zinc-600'}>{units}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Commodities Status */}
          <div className="glass-panel p-6 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Market Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {commodities.map(c => (
                <div key={c.id} className="bg-white/5 border border-white/5 p-3 rounded-lg flex justify-between items-center">
                  <span className="font-mono text-zinc-400">{c.id}</span>
                  <span className="font-mono font-bold text-white">{formatPrice(c.price)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
