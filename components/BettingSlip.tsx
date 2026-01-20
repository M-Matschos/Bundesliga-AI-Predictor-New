
import React, { useState } from 'react';
import { Bet } from '../types';
import { Trash2, DollarSign, ChevronDown } from 'lucide-react';

interface BettingSlipProps {
  currentSlip: Partial<Bet> | null;
  onClear: () => void;
  onPlaceBet: (stake: number) => void;
  t: any;
}

const BettingSlip: React.FC<BettingSlipProps> = ({ currentSlip, onClear, onPlaceBet, t }) => {
  const [stake, setStake] = useState<number>(10);
  
  if (!currentSlip) return null;

  return (
    <>
        {/* Backdrop for mobile */}
        <div className="fixed inset-0 bg-black/50 z-30 sm:hidden" onClick={onClear}></div>

        <div className="fixed bottom-0 sm:bottom-20 sm:right-4 w-full sm:w-72 bg-slate-900 border-t sm:border border-slate-700 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] sm:shadow-2xl rounded-t-2xl sm:rounded-xl overflow-hidden z-40 animate-in slide-in-from-bottom duration-300">
            {/* Mobile Drag Handle */}
            <div className="w-full h-6 flex justify-center items-center sm:hidden bg-slate-900 cursor-pointer" onClick={onClear}>
                <div className="w-12 h-1 bg-slate-700 rounded-full"></div>
            </div>

            <div className="bg-emerald-600 p-3 flex justify-between items-center text-white">
                <h3 className="font-bold flex items-center gap-2"><DollarSign size={16}/> {t.slip_title}</h3>
                <button onClick={onClear} className="hover:text-emerald-200">
                    <Trash2 size={16} className="hidden sm:block"/>
                    <ChevronDown size={20} className="sm:hidden"/>
                </button>
            </div>
            
            <div className="p-4 space-y-4 pb-8 sm:pb-4 bg-slate-900">
                <div>
                    <div className="text-sm font-bold text-white mb-1">{currentSlip.fixture}</div>
                    <div className="flex justify-between items-center bg-slate-800 p-2 rounded border border-slate-700">
                        <span className="text-xs text-slate-300">{currentSlip.selectionName}</span>
                        <span className="text-sm font-bold text-emerald-400">@{currentSlip.odds}</span>
                    </div>
                </div>

                <div>
                    <label className="text-xs text-slate-400 block mb-1">{t.stake}</label>
                    <div className="flex gap-2">
                        <input 
                            type="number" 
                            min="1"
                            value={stake}
                            onChange={(e) => setStake(parseFloat(e.target.value))}
                            className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-white font-mono text-right focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                    </div>
                </div>

                <div className="flex justify-between text-sm pt-2 border-t border-slate-700">
                    <span className="text-slate-400">{t.potential_return}</span>
                    <span className="font-bold text-emerald-400">€{(stake * (currentSlip.odds || 1)).toFixed(2)}</span>
                </div>

                <button 
                    onClick={() => onPlaceBet(stake)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg transition-colors shadow-lg active:scale-[0.98]"
                >
                    {t.place_bet}
                </button>
            </div>
        </div>
    </>
  );
};

export default BettingSlip;
