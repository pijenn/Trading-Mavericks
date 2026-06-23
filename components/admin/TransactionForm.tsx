'use client';

import { useState } from 'react';
import { useGameStore, CommodityId } from '@/store/gameStore';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export const TransactionForm = () => {
  const { teams, commodities, executeTransaction } = useGameStore();
  
  const [teamId, setTeamId] = useState<string>('team1');
  const [commodityId, setCommodityId] = useState<CommodityId>('TECH');
  const [action, setAction] = useState<'BUY' | 'SELL'>('BUY');
  const [amount, setAmount] = useState<string>('5000');
  
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; msg: string }>({ type: null, msg: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum < 5000) {
      setStatus({ type: 'error', msg: 'Minimum transaction amount is $5,000' });
      return;
    }

    const result = executeTransaction(teamId, commodityId, action, amountNum);
    setStatus({ type: result.success ? 'success' : 'error', msg: result.message });
    
    if (result.success) {
      setTimeout(() => setStatus({ type: null, msg: '' }), 3000);
    }
  };

  return (
    <div className="glass-panel p-6 rounded-2xl">
      <h2 className="text-xl font-bold text-white mb-6">Transaction Input</h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-zinc-400">Select Team</label>
            <select 
              value={teamId} 
              onChange={(e) => setTeamId(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 text-white rounded-lg p-3 focus:outline-none focus:border-brand-500 cursor-pointer"
            >
              {teams.map(t => <option key={t.id} value={t.id} className="bg-zinc-900 text-white">{t.name}</option>)}
            </select>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm text-zinc-400">Select Commodity</label>
            <select 
              value={commodityId} 
              onChange={(e) => setCommodityId(e.target.value as CommodityId)}
              className="bg-zinc-900 border border-zinc-700 text-white rounded-lg p-3 focus:outline-none focus:border-brand-500 cursor-pointer"
            >
              {commodities.map(c => <option key={c.id} value={c.id} className="bg-zinc-900 text-white">{c.name}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-zinc-400">Action</label>
            <div className="flex gap-2">
              <button 
                type="button"
                onClick={() => setAction('BUY')}
                className={`flex-1 py-3 rounded-lg font-bold transition-all ${action === 'BUY' ? 'bg-brand-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}
              >
                BUY
              </button>
              <button 
                type="button"
                onClick={() => setAction('SELL')}
                className={`flex-1 py-3 rounded-lg font-bold transition-all ${action === 'SELL' ? 'bg-red-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}
              >
                SELL
              </button>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm text-zinc-400">Amount (USD)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">$</span>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="5000"
                step="1000"
                className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-lg py-3 pl-8 pr-4 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
            <span className="text-xs text-zinc-500">*2% Admin Fee applied to all trades</span>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full mt-4 bg-white text-black font-bold py-4 rounded-lg hover:bg-zinc-200 transition-colors"
        >
          Execute Transaction
        </button>

        {status.type && (
          <div className={`mt-2 p-4 rounded-lg flex items-center gap-3 ${status.type === 'success' ? 'bg-brand-500/20 text-brand-300 border border-brand-500/50' : 'bg-red-500/20 text-red-300 border border-red-500/50'}`}>
            {status.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            {status.msg}
          </div>
        )}
      </form>
    </div>
  );
};
