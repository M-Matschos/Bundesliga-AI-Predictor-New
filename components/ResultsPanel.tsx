
import React, { useState, useEffect } from 'react';
import { PredictionResult, Team, MatchForm, Odds, HeatmapPoint, Player, Bet, ViewMode, CommunityPoll } from '../types';
import { TEAM_LOGOS, TEAM_COLORS } from '../constants';
import { fetchCommunityPoll } from '../services/mockApiService';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, ReferenceLine, Legend } from 'recharts';
import { Info, AlertTriangle, TrendingUp, Mic, Download, Share2, Volume2, StopCircle, DollarSign, Eye, EyeOff, Users, Cpu, Gauge } from 'lucide-react';
import ValueBettingPanel from './ValueBettingPanel';
import HeatmapPanel from './HeatmapPanel';
import RadarPanel from './RadarPanel';
import TimelinePanel from './TimelinePanel';
import KeyBattlePanel from './KeyBattlePanel';
import LineupPanel from './LineupPanel';
import MomentumChart from './MomentumChart';
import PlayerDetailModal from './PlayerDetailModal';
import Tooltip from './Tooltip';

interface ResultsPanelProps {
  result: PredictionResult | null;
  homeTeam: Team;
  awayTeam: Team;
  loading: boolean;
  onOpenLive: () => void;
  onShare: () => void;
  t: any;
  homeForm?: MatchForm[];
  awayForm?: MatchForm[];
  odds: Odds | null;
  heatmap: HeatmapPoint[];
  onAddToSlip: (selection: 'home' | 'draw' | 'away') => void;
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, homeTeam, awayTeam, loading, onOpenLive, onShare, t, homeForm, awayForm, odds, heatmap, onAddToSlip }) => {
  const [isReading, setIsReading] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'tactics' | 'simulation'>('overview');
  const [viewMode, setViewMode] = useState<ViewMode>('expert');
  const [selectedPlayer, setSelectedPlayer] = useState<{player: Player, team: Team} | null>(null);
  const [communityPoll, setCommunityPoll] = useState<CommunityPoll | null>(null);

  const synth = window.speechSynthesis;
  
  useEffect(() => {
      if (result) {
          fetchCommunityPoll(homeTeam, awayTeam).then(setCommunityPoll);
      }
  }, [result, homeTeam, awayTeam]);

  const handleReadAloud = () => {
    if (isReading) {
        synth.cancel();
        setIsReading(false);
        return;
    }

    if (!result) return;
    const utterance = new SpeechSynthesisUtterance(result.analysisText);
    utterance.lang = 'de-DE'; // Default to German
    utterance.onend = () => setIsReading(false);
    synth.speak(utterance);
    setIsReading(true);
  };

  if (loading) {
    return (
      <div className="h-full flex flex-col gap-6 p-4">
         {/* Skeleton Header with Shimmer */}
         <div className="h-48 bg-slate-800/50 rounded-2xl border border-slate-700 relative overflow-hidden animate-shimmer">
             <div className="absolute inset-0 flex items-center justify-center gap-12 opacity-50">
                 <div className="w-24 h-24 rounded-full bg-slate-700 animate-pulse"></div>
                 <div className="text-center space-y-2">
                     <div className="w-32 h-8 bg-slate-700 rounded animate-pulse"></div>
                     <div className="w-20 h-4 bg-slate-700 rounded mx-auto animate-pulse"></div>
                 </div>
                 <div className="w-24 h-24 rounded-full bg-slate-700 animate-pulse"></div>
             </div>
             <div className="absolute bottom-4 left-0 right-0 text-center text-xs font-mono text-emerald-500 animate-pulse tracking-widest uppercase">
                 {t.loading_title}
             </div>
         </div>

         {/* Skeleton Body */}
         <div className="grid grid-cols-3 gap-4">
             <div className="h-24 bg-slate-800/30 rounded-xl border border-slate-700/50 animate-pulse"></div>
             <div className="h-24 bg-slate-800/30 rounded-xl border border-slate-700/50 animate-pulse delay-75"></div>
             <div className="h-24 bg-slate-800/30 rounded-xl border border-slate-700/50 animate-pulse delay-150"></div>
         </div>
         
         <div className="flex-1 bg-slate-800/30 rounded-xl border border-slate-700/50 p-6 space-y-4 animate-pulse">
             <div className="w-1/3 h-6 bg-slate-700 rounded"></div>
             <div className="w-full h-4 bg-slate-700/50 rounded"></div>
             <div className="w-full h-4 bg-slate-700/50 rounded"></div>
             <div className="w-2/3 h-4 bg-slate-700/50 rounded"></div>
         </div>
      </div>
    );
  }

  if (!result) return null;

  const shapData = result.shapFactors.map(f => ({
    name: f.name,
    value: f.impact,
    description: f.description,
    type: f.type
  }));

  const formData = homeForm && awayForm ? homeForm.map((h, i) => ({
    match: `Match ${i+1}`,
    [`${homeTeam} xG`]: h.xG,
    [`${awayTeam} xG`]: awayForm[i]?.xG || 0
  })) : [];

  // Dynamic Colors
  const homeColor = TEAM_COLORS[homeTeam] || TEAM_COLORS['default'];
  const awayColor = TEAM_COLORS[awayTeam] || '#3b82f6';

  return (
    <div className="space-y-6 print:text-black print:space-y-4">
      
      {/* Top Banner: Scoreboard & Probabilities */}
      <div 
        className="bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-700 overflow-hidden shadow-2xl print:border-2 print:border-gray-300 print:bg-white relative group animate-slide-up"
        style={{ animationDelay: '0ms' }}
      >
        {/* Dynamic Background Gradient based on Home Team Color */}
        <div 
            className="absolute inset-0 opacity-10 transition-colors duration-700" 
            style={{background: `linear-gradient(to right, ${homeColor}, ${awayColor})`}}
        ></div>
        
        <div className="bg-slate-900/50 p-4 border-b border-slate-700 flex justify-between items-center print:bg-gray-100 print:border-gray-300 relative z-10">
            <h3 className="font-bold text-white flex items-center gap-2 print:text-black">
                <TrendingUp size={18} style={{color: homeColor}} />
                {t.forecast_title}
            </h3>
            <div className="flex items-center gap-3">
                {/* View Mode Toggle - Segmented Control */}
                <div className="bg-slate-900 rounded-lg p-1 flex border border-slate-700">
                    <button 
                        onClick={() => setViewMode('essential')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'essential' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                        <Gauge size={14} /> 
                        <span className="hidden sm:inline">Dashboard</span>
                    </button>
                    <button 
                        onClick={() => setViewMode('expert')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'expert' ? 'bg-purple-900/40 text-purple-300 border border-purple-500/30' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                        <Cpu size={14} /> 
                        <span className="hidden sm:inline">Analyst</span>
                    </button>
                </div>

                <div className="h-6 w-px bg-slate-700 mx-1"></div>

                <span className="text-xs bg-slate-700/50 border border-slate-600 px-2 py-1 rounded text-slate-300 print:bg-gray-200 print:text-black font-mono">
                    {t.confidence}: {result.confidenceScore}/10
                </span>
                <Tooltip content={t.tooltip_share}>
                    <button onClick={onShare} className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white print:hidden transition-colors" title="Share">
                        <Share2 size={18} />
                    </button>
                </Tooltip>
            </div>
        </div>

        {/* Scoreboard */}
        <div className="p-6 flex items-center justify-between relative overflow-hidden z-10">
             
             <div className="flex flex-col items-center w-1/3 transition-transform hover:scale-105 duration-300">
                <div className="w-24 h-24 bg-white/5 backdrop-blur-sm rounded-full p-4 shadow-[0_0_30px_rgba(0,0,0,0.3)] mb-3 border border-white/10 relative animate-float">
                     <div className="absolute inset-0 rounded-full opacity-20" style={{boxShadow: `0 0 20px ${homeColor}`}}></div>
                     <img src={TEAM_LOGOS[homeTeam]} className="w-full h-full object-contain drop-shadow-lg relative z-10" />
                </div>
                <div className="text-slate-400 text-xs text-center font-bold uppercase tracking-wider hidden sm:block">{homeTeam}</div>
                <div 
                    className="text-4xl font-black text-transparent bg-clip-text mt-2"
                    style={{backgroundImage: `linear-gradient(to bottom right, ${homeColor}, #ffffff)`}}
                >
                    {result.homeWinProb}%
                </div>
                <div className="text-xs text-slate-500 font-bold">{t.home}</div>
             </div>

             <div className="flex flex-col items-center w-1/3">
                 <div className="text-5xl font-black text-white mb-3 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] scale-110">{result.predictedScore}</div>
                 <div className="text-xs bg-slate-950/80 px-4 py-1.5 rounded-full text-slate-400 border border-slate-800">{t.draw}: {result.drawProb}%</div>
                 
                 {/* Smart Bet Button */}
                 {odds && (
                     <Tooltip content={t.add_to_slip}>
                        <button 
                            onClick={() => {
                                const winner = result.homeWinProb > result.awayWinProb ? 'home' : result.awayWinProb > result.homeWinProb ? 'away' : 'draw';
                                onAddToSlip(winner);
                            }}
                            className="mt-4 flex items-center gap-1.5 bg-slate-800/80 text-white border border-white/10 hover:bg-emerald-600 px-3 py-1.5 rounded-lg text-xs font-bold transition-all animate-in zoom-in duration-300 delay-300"
                        >
                            <DollarSign size={14} /> {t.add_to_slip}
                        </button>
                     </Tooltip>
                 )}
             </div>

             <div className="flex flex-col items-center w-1/3 transition-transform hover:scale-105 duration-300">
                <div className="w-24 h-24 bg-white/5 backdrop-blur-sm rounded-full p-4 shadow-[0_0_30px_rgba(0,0,0,0.3)] mb-3 border border-white/10 relative animate-float" style={{animationDelay: '1s'}}>
                     <div className="absolute inset-0 rounded-full opacity-20" style={{boxShadow: `0 0 20px ${awayColor}`}}></div>
                     <img src={TEAM_LOGOS[awayTeam]} className="w-full h-full object-contain drop-shadow-lg relative z-10" />
                </div>
                <div className="text-slate-400 text-xs text-center font-bold uppercase tracking-wider hidden sm:block">{awayTeam}</div>
                <div 
                    className="text-4xl font-black text-transparent bg-clip-text mt-2"
                    style={{backgroundImage: `linear-gradient(to bottom right, ${awayColor}, #ffffff)`}}
                >
                    {result.awayWinProb}%
                </div>
                <div className="text-xs text-slate-500 font-bold">{t.away}</div>
             </div>
        </div>
      </div>

      {/* Community Poll Bar */}
      {communityPoll && (
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 animate-slide-up" style={{ animationDelay: '100ms' }}>
              <div className="flex justify-between text-xs text-slate-400 mb-2 uppercase font-bold tracking-widest">
                  <span className="flex items-center gap-1"><Users size={12}/> {t.community_poll}</span>
                  <span>{communityPoll.totalVotes} Votes</span>
              </div>
              <div className="w-full h-3 rounded-full overflow-hidden flex text-[10px] font-bold text-white/80">
                  <div className="h-full bg-emerald-500 flex items-center justify-center transition-all duration-1000" style={{width: `${communityPoll.home}%`}}>{communityPoll.home > 15 ? `${communityPoll.home}%` : ''}</div>
                  <div className="h-full bg-slate-600 flex items-center justify-center transition-all duration-1000" style={{width: `${communityPoll.draw}%`}}>{communityPoll.draw > 15 ? `${communityPoll.draw}%` : ''}</div>
                  <div className="h-full bg-blue-500 flex items-center justify-center transition-all duration-1000" style={{width: `${communityPoll.away}%`}}>{communityPoll.away > 15 ? `${communityPoll.away}%` : ''}</div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>Home</span>
                  <span>Draw</span>
                  <span>Away</span>
              </div>
          </div>
      )}

      {/* View Mode Toggle Logic */}
      {viewMode === 'essential' ? (
          // ESSENTIAL VIEW: Just summary and Value Bet
          <div className="space-y-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <ValueBettingPanel prediction={result} odds={odds} t={t.value || {}} />
              
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h4 className="font-bold text-white mb-3 flex items-center gap-2">{t.summary_title}</h4>
                <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{result.analysisText}</p>
              </div>
          </div>
      ) : (
          // EXPERT VIEW: Tabs and all charts
          <>
            <div className="flex gap-2 bg-slate-900/50 p-1 rounded-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
                <button 
                    onClick={() => setActiveTab('overview')}
                    className={`flex-1 py-2 text-sm font-bold rounded transition-all ${activeTab === 'overview' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    {t.tab_overview}
                </button>
                <button 
                    onClick={() => setActiveTab('tactics')}
                    className={`flex-1 py-2 text-sm font-bold rounded transition-all ${activeTab === 'tactics' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    {t.tab_tactics}
                </button>
                <button 
                    onClick={() => setActiveTab('simulation')}
                    className={`flex-1 py-2 text-sm font-bold rounded transition-all ${activeTab === 'simulation' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    {t.tab_simulation}
                </button>
            </div>

            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
                <div className="animate-in fade-in space-y-6">
                    <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
                        <ValueBettingPanel prediction={result} odds={odds} t={t.value || {}} />
                    </div>
                    
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 print:bg-white print:border-gray-300 print:break-inside-avoid relative overflow-hidden animate-slide-up" style={{ animationDelay: '400ms' }}>
                        <div className="absolute top-0 right-0 p-4">
                            <Tooltip content={t.tooltip_read}>
                                <button 
                                    onClick={handleReadAloud}
                                    className={`p-2 rounded-full transition-all ${isReading ? 'bg-red-500/20 text-red-400 animate-pulse' : 'bg-slate-700/50 text-slate-400 hover:text-white'}`}
                                    title={t.read_aloud}
                                >
                                    {isReading ? <StopCircle size={20} /> : <Volume2 size={20} />}
                                </button>
                            </Tooltip>
                        </div>
                        <h4 className="font-bold text-white mb-3 print:text-black flex items-center gap-2">
                            {t.summary_title}
                        </h4>
                        <p className="text-slate-300 text-sm leading-relaxed print:text-gray-800 whitespace-pre-wrap">
                            {result.analysisText}
                        </p>
                    </div>

                    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl print:bg-white print:border-gray-300 print:break-inside-avoid animate-slide-up" style={{ animationDelay: '500ms' }}>
                        <div className="bg-slate-900/50 p-4 border-b border-slate-700 print:bg-gray-100">
                            <h3 className="font-bold text-white flex items-center gap-2 print:text-black">
                                <Info size={18} className="text-blue-400 print:text-blue-600" />
                                {t.explainability_title}
                            </h3>
                        </div>
                        
                        <div className="p-6">
                            <div className="h-64 w-full text-xs">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        layout="vertical"
                                        data={shapData}
                                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                    >
                                        <XAxis type="number" domain={['dataMin - 5', 'dataMax + 5']} hide />
                                        <YAxis type="category" dataKey="name" width={120} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} />
                                        <RechartsTooltip 
                                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                                            cursor={{fill: 'transparent'}}
                                        />
                                        <ReferenceLine x={0} stroke="#475569" />
                                        <Bar dataKey="value" barSize={24} radius={[0, 4, 4, 0]}>
                                            {shapData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.value > 0 ? '#10b981' : '#ef4444'} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* TACTICS TAB */}
            {activeTab === 'tactics' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in">
                    <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '300ms' }}>
                        {result.lineups && (
                            <LineupPanel 
                                homeLineup={result.lineups.home} 
                                awayLineup={result.lineups.away}
                                homeTeam={homeTeam}
                                awayTeam={awayTeam}
                                t={t}
                                onPlayerClick={(p, t) => setSelectedPlayer({player: p, team: t})}
                            />
                        )}
                    </div>

                    {heatmap.length > 0 && (
                        <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
                            <HeatmapPanel data={heatmap} t={t.heatmap || {}} />
                        </div>
                    )}
                    
                    {result.tactical && (
                        <div className="animate-slide-up" style={{ animationDelay: '500ms' }}>
                            <RadarPanel prediction={result} homeTeam={homeTeam} awayTeam={awayTeam} t={t} />
                        </div>
                    )}

                    {formData.length > 0 && (
                        <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl print:bg-white print:border-gray-300 print:break-inside-avoid flex flex-col animate-slide-up" style={{ animationDelay: '600ms' }}>
                            <div className="bg-slate-900/50 p-4 border-b border-slate-700 print:bg-gray-100">
                                <h3 className="font-bold text-white flex items-center gap-2 print:text-black">
                                    <TrendingUp size={18} className="text-purple-400" />
                                    {t.form_title}
                                </h3>
                            </div>
                            <div className="p-4 flex-1 min-h-[200px] text-xs">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={formData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="match" hide />
                                        <YAxis stroke="#94a3b8" />
                                        <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                                        <Legend />
                                        <Line type="monotone" dataKey={`${homeTeam} xG`} stroke={homeColor} strokeWidth={2} dot={{r:4}} />
                                        <Line type="monotone" dataKey={`${awayTeam} xG`} stroke={awayColor} strokeWidth={2} dot={{r:4}} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* SIMULATION TAB */}
            {activeTab === 'simulation' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in">
                    {result.momentum && (
                        <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '300ms' }}>
                            <MomentumChart 
                                data={result.momentum}
                                homeTeam={homeTeam}
                                awayTeam={awayTeam}
                                t={t}
                            />
                        </div>
                    )}
                    
                    {result.timeline && (
                        <div className="lg:col-span-1 h-[600px] animate-slide-up" style={{ animationDelay: '400ms' }}>
                            <TimelinePanel events={result.timeline} homeTeam={homeTeam} awayTeam={awayTeam} t={t} />
                        </div>
                    )}

                    {result.keyBattle && (
                        <div className="lg:col-span-1 animate-slide-up" style={{ animationDelay: '500ms' }}>
                            <KeyBattlePanel battle={result.keyBattle} homeTeam={homeTeam} awayTeam={awayTeam} t={t} />
                            
                            <div className="mt-6">
                                <h4 className="text-white font-bold mb-3 flex items-center gap-2"><Mic size={16} /> AI Coach Analysis</h4>
                                <button 
                                    onClick={onOpenLive}
                                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-5 rounded-2xl shadow-lg border border-blue-400/20 flex items-center justify-center gap-3 transition-all transform hover:scale-[1.01] hover:shadow-blue-900/20 group relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                                    <Mic className="animate-pulse" /> {t.live_button}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
          </>
      )}

      {/* Player Modal */}
      {selectedPlayer && (
          <PlayerDetailModal 
            isOpen={!!selectedPlayer} 
            onClose={() => setSelectedPlayer(null)}
            playerName={selectedPlayer.player.name}
            playerPosition={selectedPlayer.player.position}
            team={selectedPlayer.team}
            t={t.player || {}}
          />
      )}

    </div>
  );
};

export default ResultsPanel;
