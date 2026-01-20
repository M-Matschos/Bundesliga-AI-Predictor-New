
import React from 'react';
import { Bet, BetStatus, League } from '../types';
import { TEAM_LOGOS } from '../constants';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Wallet, TrendingUp, History, CheckCircle, XCircle, Clock } from 'lucide-react';

interface BettingDashboardProps {
  bankroll: number;
  bets: Bet[];
  t: any;
  onSettleBet: (betId: string) => void;
}

const BettingDashboard: React.FC<BettingDashboardProps> = ({ bankroll, bets, t, onSettleBet }) => {
  
  // Calculate ROI
  const totalStaked = bets.reduce((acc, bet) => acc + bet.stake, 0);
  const totalReturned = bets.filter(b => b.status === 'won').reduce((acc, bet) => acc + bet.potentialReturn, 0);
  const profit = totalReturned - totalStaked;
  const roi = totalStaked > 0 ? (profit / totalStaked) * 100 : 0;

  // Chart Data
  const chartData = bets.map((bet, i) => {
    // Simple cumulative profit viz
    const previousBets = bets.slice(0, i+1);
    const cumulativeProfit = previousBets.reduce((acc, b) => {
        if (b.status === 'won') return acc + (b.potentialReturn - b.stake);
        if (b.status === 'lost') return acc - b.stake;
        return acc;
    }, 0);
    return { name: i+1, profit: cumulativeProfit };
  });

  return (
    <div className="space-y-6 animate-in fade-in">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                    <Wallet size={64} className="text-emerald-500"/>
                </div>
                <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">{t.bankroll}</h3>
                <div className="text-4xl font-black text-white">€{bankroll.toFixed(2)}</div>
                <div className="text-xs text-emerald-400 mt-2">+0.0% this week</div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg relative overflow-hidden group">
                 <div className="absolute right-0 top-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                    <TrendingUp size={64} className="text-blue-500"/>
                </div>
                <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">{t.roi}</h3>
                <div className={`text-4xl font-black ${roi >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {roi > 0 ? '+' : ''}{roi.toFixed(1)}%
                </div>
                <div className="text-xs text-slate-500 mt-2">{bets.length} Bets Placed</div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg relative overflow-hidden">
                <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Performance</h3>
                <div className="h-16 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Open Bets */}
            <div className="lg:col-span-1 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="bg-slate-900/50 p-4 border-b border-slate-700">
                    <h3 className="font-bold text-white flex items-center gap-2"><Clock size={18} className="text-yellow-500"/> {t.open_bets}</h3>
                </div>
                <div className="p-4 space-y-3">
                    {bets.filter(b => b.status === 'open').length === 0 ? (
                        <div className="text-center text-slate-500 py-4 text-sm">No active bets</div>
                    ) : (
                        bets.filter(b => b.status === 'open').map(bet => (
                            <div key={bet.id} className="bg-slate-900 p-3 rounded-lg border border-slate-700/50">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="text-sm font-bold text-white">{bet.fixture}</div>
                                    <button onClick={() => onSettleBet(bet.id)} className="text-[10px] bg-indigo-600 px-2 py-1 rounded text-white hover:bg-indigo-500">{t.settle}</button>
                                </div>
                                <div className="flex justify-between text-xs text-slate-400">
                                    <span>{bet.selectionName} @ {bet.odds}</span>
                                    <span>Stake: €{bet.stake}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Bet History */}
            <div className="lg:col-span-2 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                 <div className="bg-slate-900/50 p-4 border-b border-slate-700">
                    <h3 className="font-bold text-white flex items-center gap-2"><History size={18} className="text-blue-500"/> {t.history}</h3>
                </div>
                <div className="p-0 overflow-x-auto">
                    <table className="w-full text-xs text-left">
                        <thead className="bg-slate-900 text-slate-400">
                            <tr>
                                <th className="p-3">Match</th>
                                <th className="p-3">Selection</th>
                                <th className="p-3">Odds</th>
                                <th className="p-3">Stake</th>
                                <th className="p-3">Return</th>
                                <th className="p-3">Result</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {bets.filter(b => b.status !== 'open').map(bet => (
                                <tr key={bet.id} className="text-slate-300 hover:bg-slate-700/30">
                                    <td className="p-3 font-medium">{bet.fixture}</td>
                                    <td className="p-3"><span className="bg-slate-700 px-1.5 py-0.5 rounded text-slate-200">{bet.selectionName}</span></td>
                                    <td className="p-3 text-yellow-500">{bet.odds}</td>
                                    <td className="p-3">€{bet.stake}</td>
                                    <td className={`p-3 font-bold ${bet.status === 'won' ? 'text-emerald-400' : 'text-slate-500'}`}>
                                        €{bet.status === 'won' ? bet.potentialReturn.toFixed(2) : '0.00'}
                                    </td>
                                    <td className="p-3">
                                        {bet.status === 'won' ? (
                                            <span className="flex items-center gap-1 text-emerald-500 font-bold"><CheckCircle size={14}/> {t.won}</span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-red-500 font-bold"><XCircle size={14}/> {t.lost}</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
  );
};

export default BettingDashboard;
