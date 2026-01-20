
import React, { useState } from 'react';
import { Team, TransferAnalysis, Language } from '../types';
import { analyzeTransferFit } from '../services/geminiService';
import { BUNDESLIGA_1_TEAMS, PREMIER_LEAGUE_TEAMS, TEAM_LOGOS } from '../constants';
import { Search, Radar, CheckCircle, XCircle, DollarSign, BrainCircuit } from 'lucide-react';

interface TransferScoutPanelProps {
  language: Language;
  t: any;
}

const TransferScoutPanel: React.FC<TransferScoutPanelProps> = ({ language, t }) => {
  const [playerName, setPlayerName] = useState("");
  const [targetTeam, setTargetTeam] = useState<Team>(Team.Bayern);
  const [analysis, setAnalysis] = useState<TransferAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!playerName) return;
    setLoading(true);
    try {
        const result = await analyzeTransferFit(playerName, targetTeam, language);
        setAnalysis(result);
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="lg:col-span-12 space-y-6">
        <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-xl">
             <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-900/40 rounded-lg border border-purple-500/30">
                    <BrainCircuit size={32} className="text-purple-400" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">{t.title}</h2>
                    <p className="text-slate-400 text-sm">Gemini Neural Scouting Engine</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end bg-slate-900/50 p-6 rounded-xl border border-slate-700">
                <div className="flex-1 w-full">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{t.player_name}</label>
                    <div className="relative">
                        <input 
                            type="text" 
                            className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 pl-10 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                            placeholder="e.g. Florian Wirtz"
                            value={playerName}
                            onChange={(e) => setPlayerName(e.target.value)}
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                    </div>
                </div>

                <div className="flex-1 w-full">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{t.target_team}</label>
                    <div className="flex items-center gap-2">
                         <div className="w-10 h-10 bg-white rounded p-1 shrink-0">
                             <img src={TEAM_LOGOS[targetTeam]} className="w-full h-full object-contain" />
                         </div>
                         <select 
                            className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                            value={targetTeam}
                            onChange={(e) => setTargetTeam(e.target.value as Team)}
                        >
                            {[...BUNDESLIGA_1_TEAMS, ...PREMIER_LEAGUE_TEAMS].map(team => (
                                <option key={team} value={team}>{team}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <button 
                    onClick={handleAnalyze}
                    disabled={loading || !playerName}
                    className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all"
                >
                    {loading ? <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin"/> : <Radar size={18} />}
                    {loading ? t.analyzing : t.analyze}
                </button>
            </div>
        </div>

        {analysis && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4">
                {/* Score Card */}
                <div className="lg:col-span-1 bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col items-center text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-5">
                         <Radar size={200} />
                    </div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">{t.fit_score}</h3>
                    
                    <div className="relative w-40 h-40 mb-4">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="10" />
                            <circle 
                                cx="50" cy="50" r="45" fill="none" stroke={analysis.fitScore > 75 ? '#10b981' : analysis.fitScore > 50 ? '#fbbf24' : '#ef4444'} 
                                strokeWidth="10" 
                                strokeDasharray="283" 
                                strokeDashoffset={283 - (283 * analysis.fitScore) / 100} 
                                strokeLinecap="round"
                                className="transform -rotate-90 origin-center transition-all duration-1000"
                            />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-4xl font-black text-white">
                            {analysis.fitScore}
                        </div>
                    </div>

                    <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 text-sm font-mono text-purple-400 mb-2">
                        {analysis.tacticalFit}
                    </div>
                    <div className="text-slate-400 text-sm flex items-center gap-1">
                        <DollarSign size={14} /> {t.market_value}: <span className="text-white font-bold">{analysis.marketValueEstimate}</span>
                    </div>
                </div>

                {/* Verdict & Details */}
                <div className="lg:col-span-2 bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-between">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-white mb-2">{t.verdict}</h3>
                        <p className="text-slate-300 leading-relaxed bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                            "{analysis.verdict}"
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                             <h4 className="text-emerald-400 font-bold mb-3 flex items-center gap-2 text-sm uppercase"><CheckCircle size={16}/> {t.pros}</h4>
                             <ul className="space-y-2">
                                {analysis.pros.map((p, i) => (
                                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                                        {p}
                                    </li>
                                ))}
                             </ul>
                        </div>
                        <div>
                             <h4 className="text-red-400 font-bold mb-3 flex items-center gap-2 text-sm uppercase"><XCircle size={16}/> {t.cons}</h4>
                             <ul className="space-y-2">
                                {analysis.cons.map((c, i) => (
                                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div>
                                        {c}
                                    </li>
                                ))}
                             </ul>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default TransferScoutPanel;
