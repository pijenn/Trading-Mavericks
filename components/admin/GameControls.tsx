'use client';

import { useGameStore } from '@/store/gameStore';
import { Play, Pause, RotateCcw, FastForward, Zap, Trash2 } from 'lucide-react';
import { useRef, useEffect } from 'react';

export const GameControls = () => {
  const { 
    period, 
    timer, 
    isTimerRunning, 
    startTimer, 
    pauseTimer, 
    resetTimer, 
    nextPeriod, 
    triggerShockEvent,
    isShockEventActive,
    resetGame,
    tickTimer
  } = useGameStore();

  useEffect(() => {
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [tickTimer]);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleShockEvent = () => {
    triggerShockEvent();
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log('Audio playback failed:', e));
    }
  };

  const canTriggerShock = !isShockEventActive && (period === 3 || period === 5);

  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col gap-8">
      <audio ref={audioRef} src="/assets/sirens.mp3" preload="auto" />
      
      {/* Timer Controls */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4">Timer Control</h2>
        <div className="flex items-center justify-between bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
          <div className="text-5xl font-mono font-bold text-brand-400 text-glow tracking-widest">
            {formatTime(timer)}
          </div>
          
          <div className="flex gap-3">
            {isTimerRunning ? (
              <button onClick={pauseTimer} className="p-4 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition">
                <Pause className="w-6 h-6" />
              </button>
            ) : (
              <button onClick={startTimer} className="p-4 rounded-full bg-brand-500 text-white hover:bg-brand-400 transition shadow-[0_0_15px_rgba(37,164,84,0.3)]">
                <Play className="w-6 h-6" />
              </button>
            )}
            <button onClick={resetTimer} className="p-4 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition">
              <RotateCcw className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Game Flow Controls */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4">Game Progression</h2>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={nextPeriod}
            disabled={period >= 5}
            className="flex items-center justify-center gap-2 py-4 rounded-xl font-bold bg-zinc-800 text-white hover:bg-zinc-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FastForward className="w-5 h-5" />
            Advance to Period {period < 5 ? period + 1 : 'MAX'}
          </button>
          
          <button 
            onClick={handleShockEvent}
            disabled={!canTriggerShock}
            className={`flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition
              ${canTriggerShock ? 'bg-red-500 hover:bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]' : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}
            `}
          >
            <Zap className="w-5 h-5" />
            Trigger Shock Event
          </button>
        </div>
      </div>

      <div className="pt-6 border-t border-zinc-800 flex justify-end">
        <button 
          onClick={() => {
            if (confirm("Are you sure you want to RESET the entire game state? This cannot be undone.")) {
              resetGame();
            }
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-500 hover:bg-red-500/10 transition text-sm"
        >
          <Trash2 className="w-4 h-4" />
          Hard Reset Game
        </button>
      </div>
    </div>
  );
};
