
import React from 'react';
import { PredictionResult, Odds } from '../types';
import { DollarSign, AlertCircle, CheckCircle } from 'lucide-react';

interface ValueBettingPanelProps {
  prediction: PredictionResult;
  odds: Odds | null;
  t: any;
}

const ValueBettingPanel: React.FC<ValueBettingPanelProps> = ({ prediction, odds, t }) => {
  if (!odds) return null;

  // Helper to calculate edge
  const calculateEdge = (modelProb: number, odd: number) => {
    const impliedProb = (1 / odd) * 100;
    const edge = modelProb - impliedProb;
    return { impliedProb, edge };
  };

  const homeStats = calculateEdge(prediction.homeWinProb, odds.home);
  const drawStats = calculateEdge(prediction.drawProb, odds.draw);
  const awayStats = calculateEdge(prediction.awayWinProb, odds.away);

  const BetCard = ({ title, odd, stats, prob }: { title: string, odd: number, stats: {impliedProb: number, edge: number}, prob: number }) => {
    const isValue = stats.edge > 2; // Threshold for value
    return (
        <div className={`p-3 rounded-lg border ${isValue ? 'bg-emerald-900/20 border-emerald-500/50' : 'bg-slate-900 border-slate-700'}`}>
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-white">{title}</span>
                <span className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-300">@{odd.toFixed(2)}</span>
            </div>
            <div className="space-y-1 text-xs text-slate-400">
                <div className="flex justify-between">
                    <span>{t.implied}:</span>
                    <span>{stats.impliedProb.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                    <span>KI Model:</span>
                    <span className="text-white">{prob}%</span>
                </div>
                <div className="flex justify-between font-bold pt-1 border-t border-slate-700/50">
                    <span>{t.edge}:</span>
                    <span className={stats.edge > 0 ? "text-emerald-400" : "text-red-400"}>
                        {stats.edge > 0 ? '+' : ''}{stats.edge.toFixed(1)}%
                    </span>
                </div>
            </div>
            {isValue && (
                <div className="mt-2 text-center bg-emerald-600 text-white text-xs font-bold py-1 rounded shadow-lg animate-pulse flex items-center justify-center gap-1">
                    <CheckCircle size={12} /> {t.value_bet}
                </div>
            )}
        </div>
    );
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden print:break-inside-avoid">
        <div className="bg-slate-900/50 p-4 border-b border-slate-700 flex justify-between items-center">
            <h3 className="font-bold text-white flex items-center gap-2">
                <DollarSign size={18} className="text-yellow-400" />
                {t.title}
            </h3>
            <span className="text-xs text-slate-500">{t.provider}</span>
        </div>
        <div className="p-6 grid grid-cols-3 gap-3">
            <BetCard title="1 (Home)" odd={odds.home} stats={homeStats} prob={prediction.homeWinProb} />
            <BetCard title="X (Draw)" odd={odds.draw} stats={drawStats} prob={prediction.drawProb} />
            <BetCard title="2 (Away)" odd={odds.away} stats={awayStats} prob={prediction.awayWinProb} />
        </div>
    </div>
  );
};

export default ValueBettingPanel;
