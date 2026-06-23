'use client';

import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { Commodity } from '@/store/gameStore';
import { formatPrice } from '@/utils/format';

interface MarketCardProps {
  commodity: Commodity;
}

export const MarketCard = ({ commodity }: MarketCardProps) => {
  const isUp = commodity.price > commodity.previousPrice;
  const isDown = commodity.price < commodity.previousPrice;
  const isNeutral = commodity.price === commodity.previousPrice;

  return (
    <div className={`p-6 rounded-2xl transition-all duration-500 relative overflow-hidden group
      ${isUp ? 'glass-panel-green' : isDown ? 'glass-panel border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.1)]' : 'glass-panel'}
    `}>
      <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
        {isUp && <ArrowUpRight className="w-8 h-8 text-brand-400" />}
        {isDown && <ArrowDownRight className="w-8 h-8 text-red-500" />}
        {isNeutral && <Minus className="w-8 h-8 text-zinc-500" />}
      </div>
      
      <div className="flex flex-col gap-1 relative z-10">
        <span className="text-zinc-400 font-mono text-sm tracking-widest uppercase">
          {commodity.id}
        </span>
        <h3 className="text-xl font-bold text-white mb-2">{commodity.name}</h3>
        
        <div className="flex items-baseline gap-3">
          <span className={`text-4xl font-mono font-bold tracking-tight
            ${isUp ? 'text-brand-400 text-glow' : isDown ? 'text-red-500 text-glow-red' : 'text-white'}
          `}>
            {formatPrice(commodity.price)}
          </span>
          
          {!isNeutral && (
            <span className={`text-sm font-mono font-medium px-2 py-1 rounded-full
              ${isUp ? 'bg-brand-500/20 text-brand-300' : 'bg-red-500/20 text-red-300'}
            `}>
              {isUp ? '+' : ''}{(((commodity.price - commodity.previousPrice) / commodity.previousPrice) * 100).toFixed(1)}%
            </span>
          )}
        </div>
      </div>
      
      {/* Background ambient glow */}
      {isUp && <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-500/20 blur-3xl rounded-full" />}
      {isDown && <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-red-500/20 blur-3xl rounded-full" />}
    </div>
  );
};
