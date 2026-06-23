'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { MarketCard } from '@/components/projector/MarketCard';
import { Leaderboard } from '@/components/projector/Leaderboard';

export default function ProjectorDisplay() {
  const { period, timer, scenarioTitle, isShockEventActive, commodities, tickTimer } = useGameStore();

  useEffect(() => {
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [tickTimer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <main className="min-h-screen p-8 flex flex-col gap-8 relative z-10">
      {/* Header / Scenario Banner */}
      <header className={`rounded-3xl p-8 flex items-center justify-between border backdrop-blur-md transition-all duration-1000
        ${isShockEventActive ? 'bg-red-500/10 border-red-500/50 shadow-[0_0_50px_rgba(239,68,68,0.2)]' : 'glass-panel'}
      `}>
        <div>
          <p className="text-zinc-400 font-mono tracking-widest uppercase mb-2">
            Trading Maverick {period > 0 ? `| Period ${period}` : '| Preparation Phase'}
          </p>
          <h1 className={`text-5xl font-black tracking-tight ${isShockEventActive ? 'text-red-500 text-glow-red' : 'text-white'}`}>
            {scenarioTitle}
          </h1>
        </div>
        
        <div className="text-right">
          <p className="text-zinc-400 font-mono tracking-widest uppercase mb-2">Time Remaining</p>
          <div className={`text-7xl font-mono font-bold tracking-widest
            ${timer <= 10 && timer > 0 ? 'text-red-500 animate-pulse text-glow-red' : 'text-brand-400 text-glow'}
          `}>
            {formatTime(timer)}
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-8 flex-grow">
        {/* Market Board */}
        <div className="col-span-8 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 content-start">
          {commodities.map((commodity) => (
            <MarketCard key={commodity.id} commodity={commodity} />
          ))}
        </div>
        
        {/* Leaderboard */}
        <div className="col-span-4">
          <Leaderboard />
        </div>
      </div>
    </main>
  );
}
