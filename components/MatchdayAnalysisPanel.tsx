
import React, { useState, useEffect, useRef } from 'react';
import { Fixture, BatchMatchPrediction, PredictionHistoryEntry, League, Language, HistoricalMatchResult, SimulatedMatchResult, Team } from '../types';
import { analyzeMatchdayBatch } from '../services/geminiService';
import { simulateWeekendResults, fetchHistoricalSeasonResults } from '../services/mockApiService';
import { TEAM_LOGOS } from '../constants';
import { BrainCircuit, Save, CheckCircle2, History, TrendingUp, AlertTriangle, Database, Calendar, Trophy, Crown, Globe, Medal, PlayCircle, Timer, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import Tooltip from './Tooltip';
import NewsTicker from './NewsTicker';

interface MatchdayAnalysisPanelProps {
  fixtures: Fixture[];
  league: League;
  language: Language;
  t: any;
}

const MatchdayAnalysisPanel: React.FC<MatchdayAnalysisPanelProps> = ({ fixtures, league, language, t }) => {
  const [predictions, setPredictions] = useState<BatchMatchPrediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'history' | 'results'>('preview');
  
  // Simulation State
  const [simulating, setSimulating] = useState(false);
  const [simulationMinute, setSimulationMinute] = useState(0);
  const [liveResults, setLiveResults] = useState<SimulatedMatchResult[]>([]);
  const intervalRef = useRef<number | null>(null);

  // Local Storage Logic
  const [history, setHistory] = useState<PredictionHistoryEntry[]>(() => {
      const saved = localStorage.getItem('bap_history');
      return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
      localStorage.setItem('bap_history', JSON.stringify(history));
  }, [history]);

  // Historical Results State
  const [season, setSeason] = useState("2024/25");
  const [historicalResults, setHistoricalResults] = useState<HistoricalMatchResult[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  
  // UI State for History Expansion
  const [expandedHistoryId, setExpandedHistoryId] = useState<string | null>(null);

  const getLeagueIcon = () => {
     switch(league) {
        case 'bundesliga1': 
        case 'bundesliga2': return <Trophy className="text-emerald-500" size={24} />;
        case 'premierLeague':
        case 'championship': return <Crown className="text-purple-500" size={24} />;
        case 'laLiga':
        case 'serieA':
        case 'ligue1': return <Globe className="text-blue-500" size={24} />;
        default: return <Medal className="text-yellow-500" size={24} />;
     }
  }

  const getLeagueTitle = () => {
    switch(league) {
        case 'bundesliga1': return '1. Bundesliga';
        case 'bundesliga2': return '2. Bundesliga';
        case 'premierLeague': return 'Premier League';
        case 'championship': return 'Championship';
        case 'laLiga': return 'La Liga';
        case 'serieA': return 'Serie A';
        case 'ligue1': return 'Ligue 1';
        case 'championsLeague': return 'Champions League';
        case 'dfbPokal': return 'DFB Pokal';
        default: return league;
    }
  }

  const handleAnalyzeAll = async () => {
    setLoading(true);
    try {
        const results = await analyzeMatchdayBatch(fixtures, language);
        setPredictions(results);
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
  };

  const handleSaveArchive = () => {
    const entry: PredictionHistoryEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        league,
        predictions,
        validated: false
    };
    setHistory([entry, ...history]);
    setActiveTab('history');
    setPredictions([]); 
  };

  const handleClearHistory = () => {
      if (confirm("Are you sure you want to clear the entire prediction history?")) {
          setHistory([]);
      }
  };

  const handleStartSimulation = (entryId: string) => {
    const entry = history.find(h => h.id === entryId);
    if (!entry) return;

    // 1. Generate full results first
    const realResults = simulateWeekendResults(entry.predictions);
    
    // 2. Start Ticker Mode
    setLiveResults(realResults.map(r => ({...r, homeScore: 0, awayScore: 0}))); // Reset scores to 0:0 for visual start
    setSimulating(true);
    setSimulationMinute(0);

    // 3. Interval Loop (90 mins in ~10 seconds)
    intervalRef.current = window.setInterval(() => {
        setSimulationMinute(m => {
            if (m >= 90) {
                finishSimulation(entryId, realResults);
                return 90;
            }
            return m + 1;
        });
    }, 100); 
  };

  const finishSimulation = (entryId: string, finalResults: SimulatedMatchResult[]) => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setSimulating(false);
      
      const entry = history.find(h => h.id === entryId);
      if (!entry) return;

      // Calculate stats
      let correctTendency = 0;
      let correctScore = 0;
      let totalBrier = 0;

      entry.predictions.forEach(pred => {
        const real = finalResults.find(r => r.fixtureId === pred.fixtureId);
        if (real) {
            if (real.winner === pred.winner) correctTendency++;
            if (real.homeScore === pred.predictedHomeScore && real.awayScore === pred.predictedAwayScore) correctScore++;
            const prob = pred.confidence / 10; 
            totalBrier += Math.pow(1 - prob, 2);
        }
      });

      const updatedEntry: PredictionHistoryEntry = {
        ...entry,
        validated: true,
        actualResults: finalResults,
        accuracyStats: {
            correctTendency: (correctTendency / entry.predictions.length) * 100,
            correctScore: (correctScore / entry.predictions.length) * 100,
            avgBrierScore: totalBrier / entry.predictions.length
        }
      };

      setHistory(prev => prev.map(h => h.id === entryId ? updatedEntry : h));
  };

  // Helper to get current score based on simulation minute
  const getCurrentScore = (fixtureId: string, finalResult: SimulatedMatchResult) => {
      if (!simulating) return { h: finalResult.homeScore, a: finalResult.awayScore, event: null };
      
      let h = 0;
      let a = 0;
      let recentEvent = null;

      finalResult.events.forEach(e => {
          if (e.minute <= simulationMinute) {
              if (e.team === 'home') h++;
              else a++;
              
              if (e.minute === simulationMinute) recentEvent = e; // Just happened
          }
      });
      return { h, a, event: recentEvent };
  };

  const handleLoadHistory = async () => {
      setLoadingHistory(true);
      const results = await fetchHistoricalSeasonResults(league, season);
      setHistoricalResults(results);
      setLoadingHistory(false);
  };

  const toggleHistoryExpand = (id: string) => {
      setExpandedHistoryId(prev => prev === id ? null : id);
  }

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden h-full flex flex-col">
        {/* News Ticker */}
        <NewsTicker league={league} t={t.news} />

        {/* Header */}
        <div className="bg-slate-900/50 p-6 border-b border-slate-700 flex justify-between items-center">
            <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    {getLeagueIcon()}
                    {t.matchday.title}
                </h2>
                <p className="text-sm text-slate-500">{fixtures.length} Fixtures • {getLeagueTitle()}</p>
            </div>
            
            <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                <button onClick={() => setActiveTab('preview')} className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'preview' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
                    {t.matchday.tab_preview}
                </button>
                <button onClick={() => setActiveTab('history')} className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'history' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
                    {t.matchday.tab_archive}
                </button>
                <button onClick={() => setActiveTab('results')} className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'results' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
                    {t.matchday.tab_results}
                </button>
            </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
            
            {activeTab === 'preview' && (
                <div className="space-y-6">
                    {predictions.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-64 text-center">
                            <BrainCircuit size={64} className="text-slate-700 mb-4" />
                            <p className="text-slate-400 mb-6 max-w-md">
                                {t.matchday.analyzing.replace("...", "")}
                            </p>
                            <Tooltip content={t.matchday.tooltip_analyze}>
                                <button 
                                    onClick={handleAnalyzeAll}
                                    disabled={loading}
                                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all transform hover:scale-105 flex items-center gap-2"
                                >
                                    {loading ? <div className="animate-spin w-5 h-5 border-2 border-white rounded-full border-t-transparent"/> : <BrainCircuit />}
                                    {loading ? t.matchday.analyzing : t.matchday.analyze_all}
                                </button>
                            </Tooltip>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center bg-slate-900/50 p-3 rounded-lg border border-emerald-500/20 mb-4">
                                <span className="text-emerald-400 font-bold flex items-center gap-2"><CheckCircle2 size={16}/> {predictions.length} Predictions Ready</span>
                                <Tooltip content={t.matchday.tooltip_save}>
                                    <button onClick={handleSaveArchive} className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-3 py-2 rounded flex items-center gap-2">
                                        <Save size={14} /> {t.matchday.save_archive}
                                    </button>
                                </Tooltip>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {predictions.map((pred, i) => (
                                    <div key={i} className="bg-slate-900 p-4 rounded-xl border border-slate-700 relative overflow-hidden group hover:border-emerald-500/50 transition-colors">
                                        <div className="flex justify-between items-center mb-3">
                                            <div className="flex items-center gap-2">
                                                <img src={TEAM_LOGOS[pred.homeTeam] || "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg"} className="w-8 h-8 object-contain" />
                                                <span className="font-bold text-white text-lg">{pred.predictedHomeScore}</span>
                                            </div>
                                            <div className="text-slate-600 font-mono text-xs">:</div>
                                            <div className="flex items-center gap-2 flex-row-reverse">
                                                <img src={TEAM_LOGOS[pred.awayTeam] || "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg"} className="w-8 h-8 object-contain" />
                                                <span className="font-bold text-white text-lg">{pred.predictedAwayScore}</span>
                                            </div>
                                        </div>
                                        <div className="text-xs text-slate-400 mb-2 min-h-[40px] leading-relaxed">
                                            {pred.reasoning}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'history' && (
                <div className="space-y-6">
                    <div className="flex justify-end">
                        {history.length > 0 && (
                            <button onClick={handleClearHistory} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors">
                                <Trash2 size={12} /> {t.matchday.clear_history || "Clear History"}
                            </button>
                        )}
                    </div>

                    {/* Simulation Overlay */}
                    {simulating && (
                         <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-center justify-center">
                            <div className="w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden p-6 shadow-2xl relative">
                                <div className="absolute top-0 left-0 right-0 h-1 bg-slate-800">
                                    <div className="h-full bg-red-500 transition-all duration-100 ease-linear" style={{width: `${(simulationMinute/90)*100}%`}}></div>
                                </div>
                                <div className="text-center mb-8">
                                    <div className="inline-flex items-center gap-2 bg-red-600 px-3 py-1 rounded text-white font-bold animate-pulse text-sm mb-2">
                                        <span className="w-2 h-2 bg-white rounded-full"></span> LIVE
                                    </div>
                                    <h2 className="text-3xl font-mono text-white font-bold">{simulationMinute}'</h2>
                                </div>

                                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                     {liveResults.map((res) => {
                                        const pred = predictions.find(p => p.fixtureId === res.fixtureId); 
                                        const scores = getCurrentScore(res.fixtureId, res);
                                        const homeTeam = history.find(h => h.actualResults?.some(ar => ar.fixtureId === res.fixtureId))?.predictions.find(p => p.fixtureId === res.fixtureId)?.homeTeam || Team.Bayern;
                                        const awayTeam = history.find(h => h.actualResults?.some(ar => ar.fixtureId === res.fixtureId))?.predictions.find(p => p.fixtureId === res.fixtureId)?.awayTeam || Team.Dortmund;

                                        return (
                                            <div key={res.fixtureId} className={`bg-slate-800 p-3 rounded border relative overflow-hidden ${scores.event ? 'border-yellow-400' : 'border-slate-700'}`}>
                                                 {scores.event && (
                                                     <div className="absolute inset-0 bg-yellow-400/20 animate-flash pointer-events-none"></div>
                                                 )}
                                                 <div className="flex justify-between items-center relative z-10">
                                                     <span className="text-white font-bold text-sm truncate w-1/3">{homeTeam}</span>
                                                     <div className={`font-mono text-xl font-bold ${scores.event ? 'text-yellow-400 scale-125 transition-transform' : 'text-white'}`}>
                                                         {scores.h}:{scores.a}
                                                     </div>
                                                     <span className="text-white font-bold text-sm truncate w-1/3 text-right">{awayTeam}</span>
                                                 </div>
                                                 {scores.event && (
                                                     <div className="text-[10px] text-center text-yellow-400 font-bold mt-1 uppercase animate-bounce">
                                                         Goal!
                                                     </div>
                                                 )}
                                            </div>
                                        )
                                     })}
                                </div>
                            </div>
                         </div>
                    )}

                    {history.length === 0 ? (
                        <div className="text-center text-slate-500 py-12">
                            <History size={48} className="mx-auto mb-4 opacity-50" />
                            {t.matchday.no_history}
                        </div>
                    ) : (
                        history.map((entry) => (
                            <div key={entry.id} className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
                                <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center cursor-pointer hover:bg-slate-900 transition-colors" onClick={() => toggleHistoryExpand(entry.id)}>
                                    <div className="flex items-center gap-4">
                                        <button className="text-slate-500 hover:text-white transition-colors">
                                            {expandedHistoryId === entry.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </button>
                                        <div>
                                            <h3 className="font-bold text-white flex items-center gap-2">
                                                Matchday Archive <span className="text-xs text-slate-500 font-normal">{entry.date}</span>
                                            </h3>
                                            <div className="flex items-center gap-2 text-xs text-slate-500 uppercase">
                                                {entry.league === 'bundesliga1' ? <Trophy size={10} className="text-emerald-500"/> : <Globe size={10} className="text-blue-500"/>}
                                                {entry.league}
                                            </div>
                                        </div>
                                    </div>
                                    <div onClick={(e) => e.stopPropagation()}>
                                        {!entry.validated ? (
                                            <Tooltip content={t.matchday.tooltip_validate}>
                                                <button onClick={() => handleStartSimulation(entry.id)} className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded flex items-center gap-1">
                                                    <PlayCircle size={14} /> {t.matchday.validate}
                                                </button>
                                            </Tooltip>
                                        ) : (
                                            <div className="flex gap-4">
                                                <div className="text-right">
                                                    <div className="text-[10px] text-slate-500 uppercase">{t.matchday.accuracy}</div>
                                                    <div className={`font-bold ${entry.accuracyStats!.correctTendency > 50 ? 'text-emerald-400' : 'text-yellow-400'}`}>
                                                        {entry.accuracyStats!.correctTendency.toFixed(0)}%
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                
                                {expandedHistoryId === entry.id && (
                                    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 bg-slate-900/50 animate-in slide-in-from-top-2">
                                        {entry.predictions.map((pred, i) => {
                                            const actual = entry.actualResults?.find(r => r.fixtureId === pred.fixtureId);
                                            const hit = actual && actual.winner === pred.winner;
                                            const perfect = actual && actual.homeScore === pred.predictedHomeScore && actual.awayScore === pred.predictedAwayScore;

                                            return (
                                                <div key={i} className={`p-3 rounded border text-xs flex flex-col gap-2 ${
                                                    entry.validated 
                                                        ? (perfect ? 'bg-emerald-900/20 border-emerald-500/50' : hit ? 'bg-emerald-900/10 border-emerald-500/20' : 'bg-red-900/10 border-red-500/20')
                                                        : 'bg-slate-800 border-slate-700'
                                                }`}>
                                                    <div className="flex justify-between items-center">
                                                        <div className="flex items-center gap-2">
                                                            <img src={TEAM_LOGOS[pred.homeTeam] || "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg"} className="w-5 h-5 object-contain" />
                                                            <span className="text-slate-300 font-bold">{pred.homeTeam}</span>
                                                        </div>
                                                        <span className="font-mono text-white text-lg px-2">{pred.predictedHomeScore} : {pred.predictedAwayScore}</span>
                                                        <div className="flex items-center gap-2 justify-end">
                                                            <span className="text-slate-300 font-bold text-right">{pred.awayTeam}</span>
                                                            <img src={TEAM_LOGOS[pred.awayTeam] || "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg"} className="w-5 h-5 object-contain" />
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Explanation Section */}
                                                    <div className="bg-black/20 p-2 rounded text-slate-400 italic leading-relaxed">
                                                        "{pred.reasoning}"
                                                    </div>

                                                    {actual && (
                                                        <div className="border-t border-slate-700/50 pt-2 mt-1 flex justify-between items-center">
                                                            <span className="text-slate-500 uppercase tracking-wider text-[10px]">Actual Result</span>
                                                            <div className="font-bold text-white flex items-center gap-1">
                                                                <span className={hit ? 'text-emerald-400' : 'text-red-400'}>{actual.homeScore}:{actual.awayScore}</span>
                                                                {perfect && <CheckCircle2 size={12} className="text-emerald-400" />}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}

            {activeTab === 'results' && (
                 <div className="space-y-6">
                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 flex items-center gap-4">
                        <div className="flex-1">
                            <label className="text-xs text-slate-400 block mb-1">{t.matchday.select_season}</label>
                            <select 
                                value={season} 
                                onChange={(e) => setSeason(e.target.value)}
                                className="w-full bg-slate-800 text-white text-sm border border-slate-600 rounded p-2"
                            >
                                <option value="2024/25">{t.matchday.current_season} (2024/25)</option>
                                <option value="2023/24">2023/24</option>
                            </select>
                        </div>
                        <button 
                            onClick={handleLoadHistory}
                            disabled={loadingHistory}
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg self-end h-[38px] flex items-center gap-2"
                        >
                            {loadingHistory ? <div className="animate-spin w-4 h-4 border-2 border-white rounded-full border-t-transparent"/> : <Database size={16} />}
                            {t.matchday.load_results}
                        </button>
                    </div>

                    <div className="space-y-2">
                        {historicalResults.map((match, i) => (
                             <div key={i} className="bg-slate-900/50 hover:bg-slate-800 border border-slate-700/50 p-3 rounded-lg flex items-center justify-between transition-colors">
                                    <div className="flex items-center gap-3 w-1/3">
                                        <div className="flex items-center gap-2 justify-end flex-1">
                                            <span className="text-sm font-medium text-slate-300 hidden sm:block truncate">{match.homeTeam}</span>
                                            <img src={TEAM_LOGOS[match.homeTeam]} className="w-6 h-6 object-contain" />
                                        </div>
                                    </div>
                                    <div className="font-bold text-white text-lg bg-slate-950 px-3 py-1 rounded border border-slate-800">
                                        {match.homeScore}:{match.awayScore}
                                    </div>
                                    <div className="flex items-center gap-3 w-1/3">
                                        <div className="flex items-center gap-2 flex-1">
                                             <img src={TEAM_LOGOS[match.awayTeam]} className="w-6 h-6 object-contain" />
                                             <span className="text-sm font-medium text-slate-300 hidden sm:block truncate">{match.awayTeam}</span>
                                        </div>
                                    </div>
                            </div>
                        ))}
                    </div>
                 </div>
            )}
        </div>
    </div>
  );
};

export default MatchdayAnalysisPanel;
