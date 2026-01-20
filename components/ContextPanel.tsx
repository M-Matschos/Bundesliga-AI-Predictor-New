
import React, { useState } from 'react';
import { MatchContext, Language, Team, H2HMatch } from '../types';
import { getWeatherOptions } from '../translations';
import { fetchTeamData } from '../services/mockApiService';
import { fetchLiveContextWithGrounding } from '../services/geminiService';
import { REFEREES } from '../constants';
import { CloudRain, Stethoscope, Snowflake, Plane, Activity, Plus, X, RefreshCw, Database, Users, History, Globe, UserCog } from 'lucide-react';
import Tooltip from './Tooltip';

interface ContextPanelProps {
  context: MatchContext;
  setContext: React.Dispatch<React.SetStateAction<MatchContext>>;
  t: any;
  language: Language;
  homeTeam: Team;
  awayTeam: Team;
  onDataFetched?: (homeData: any, awayData: any) => void;
}

const ContextPanel: React.FC<ContextPanelProps> = ({ context, setContext, t, language, homeTeam, awayTeam, onDataFetched }) => {
  const [newHomeInjury, setNewHomeInjury] = useState("");
  const [newAwayInjury, setNewAwayInjury] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState("");
  const [squadStrength, setSquadStrength] = useState({ home: 95, away: 95 });
  const [h2h, setH2h] = useState<H2HMatch[]>([]);
  
  const weatherOptions = getWeatherOptions(language);

  // Simple heuristic to lower squad strength based on injuries
  const updateStrength = (injuries: number, isHome: boolean) => {
    const penalty = injuries * 8; // Each injury costs 8 points
    const newStrength = Math.max(40, 95 - penalty);
    setSquadStrength(prev => ({
        ...prev,
        [isHome ? 'home' : 'away']: newStrength
    }));
  };

  const addInjury = (isHome: boolean) => {
    if (isHome && newHomeInjury) {
      const newList = [...context.homeInjuries, newHomeInjury];
      setContext(prev => ({ ...prev, homeInjuries: newList }));
      updateStrength(newList.length, true);
      setNewHomeInjury("");
    } else if (!isHome && newAwayInjury) {
      const newList = [...context.awayInjuries, newAwayInjury];
      setContext(prev => ({ ...prev, awayInjuries: newList }));
      updateStrength(newList.length, false);
      setNewAwayInjury("");
    }
  };

  const removeInjury = (isHome: boolean, index: number) => {
    if (isHome) {
      const newList = context.homeInjuries.filter((_, i) => i !== index);
      setContext(prev => ({ ...prev, homeInjuries: newList }));
      updateStrength(newList.length, true);
    } else {
      const newList = context.awayInjuries.filter((_, i) => i !== index);
      setContext(prev => ({ ...prev, awayInjuries: newList }));
      updateStrength(newList.length, false);
    }
  };

  const handleSyncData = async () => {
    setIsSyncing(true);
    setSyncStatus(t.sync_step_1 || "Searching live data...");
    
    try {
      // 1. Fetch historical/static data (Mock/Database)
      const homeData = await fetchTeamData(homeTeam);
      const awayData = await fetchTeamData(awayTeam);
      
      // 2. Fetch LIVE context via Gemini Grounding (Injuries, Weather, Tactics)
      setSyncStatus(t.sync_step_2 || "Analyzing squad status...");
      const liveContext = await fetchLiveContextWithGrounding(homeTeam, awayTeam, language);

      setContext(prev => ({
        ...prev,
        homeInjuries: liveContext.homeInjuries,
        awayInjuries: liveContext.awayInjuries,
        weather: liveContext.weather,
        tacticalNotes: liveContext.tacticalNotes ? `${prev.tacticalNotes}\n[AI Search]: ${liveContext.tacticalNotes}` : prev.tacticalNotes
      }));

      // Update strength based on real injuries count
      setSquadStrength({
          home: Math.max(40, 95 - (liveContext.homeInjuries.length * 8)),
          away: Math.max(40, 95 - (liveContext.awayInjuries.length * 8))
      });

      // Set H2H
      setH2h(homeData.h2h);
      
      if (onDataFetched) {
        onDataFetched(homeData, awayData);
      }
    } catch (e) {
      console.error("API Sync Failed", e);
      setSyncStatus("Error");
    } finally {
      setIsSyncing(false);
      setSyncStatus("");
    }
  };

  // Find current referee details
  const currentReferee = REFEREES.find(r => r.name === context.referee);

  return (
    <div className="space-y-6">
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="text-emerald-400" size={20} /> {t.title}
        </h2>
        
        <Tooltip content={t.tooltip_sync} position="left">
            <button 
            onClick={handleSyncData}
            disabled={isSyncing}
            className="flex items-center gap-2 text-xs bg-emerald-900/40 hover:bg-emerald-800/60 text-emerald-400 border border-emerald-500/30 px-3 py-1.5 rounded-lg transition-colors overflow-hidden relative"
            >
            {isSyncing ? <Globe size={14} className="animate-spin" /> : <RefreshCw size={14} />}
            <span className="relative z-10">{isSyncing ? syncStatus : t.sync_api}</span>
            {isSyncing && <div className="absolute inset-0 bg-emerald-500/10 animate-pulse"></div>}
            </button>
        </Tooltip>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Weather & Travel & Referee */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-400 flex items-center gap-2 mb-1">
              <CloudRain size={14} /> {t.weather}
            </label>
            <input
              type="text"
              className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white"
              value={context.weather}
              onChange={(e) => setContext({ ...context, weather: e.target.value })}
              placeholder={language === 'de' ? "Manuell oder Sync..." : "Manual or Sync..."}
            />
          </div>

          <div>
             <label className="text-sm font-medium text-slate-400 flex items-center gap-2 mb-1">
              <Plane size={14} /> {t.distance}
            </label>
            <input 
              type="number" 
              className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white"
              value={context.travelDistanceKm}
              onChange={(e) => setContext({ ...context, travelDistanceKm: parseInt(e.target.value) || 0 })}
              placeholder={t.distancePlaceholder}
            />
          </div>

          <div>
             <label className="text-sm font-medium text-slate-400 flex items-center gap-2 mb-1">
              <UserCog size={14} /> {t.referee}
            </label>
            <select 
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white"
                value={context.referee}
                onChange={(e) => setContext({ ...context, referee: e.target.value })}
            >
                {REFEREES.map(r => (
                    <option key={r.name} value={r.name}>{r.name}</option>
                ))}
            </select>
            {currentReferee && (
                <div className="mt-2 p-2 bg-slate-900/50 rounded border border-slate-700/50 text-xs">
                    <div className="flex justify-between text-slate-400 mb-1">
                        <span>{t.strictness}: {currentReferee.strictness}</span>
                        <span>{t.cards_per_game}: {currentReferee.avgCards}</span>
                    </div>
                    <div className="text-slate-500 italic">"{currentReferee.description}"</div>
                </div>
            )}
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button 
              className={`flex-1 p-2 rounded-lg border ${context.isWinterBreakReturn ? 'bg-blue-900/50 border-blue-500 text-blue-200' : 'bg-slate-900 border-slate-600 text-slate-400'}`}
              onClick={() => setContext({ ...context, isWinterBreakReturn: !context.isWinterBreakReturn })}
            >
              <div className="flex items-center justify-center gap-2 text-sm font-semibold">
                <Snowflake size={16} /> {t.winterBreak}
              </div>
            </button>
          </div>
        </div>

        {/* Injuries / Squad Value Impact */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-400 flex items-center gap-2 mb-1 justify-between">
              <div className="flex items-center gap-2"><Stethoscope size={14} /> {t.homeInjuries}</div>
              <span className={`text-xs font-bold ${squadStrength.home > 80 ? 'text-emerald-400' : 'text-red-400'}`}>{t.squad_strength}: {squadStrength.home}%</span>
            </label>
            
            {/* Squad Strength Bar */}
            <div className="h-1.5 w-full bg-slate-700 rounded-full mb-3 overflow-hidden">
                <div className={`h-full transition-all duration-500 ${squadStrength.home > 80 ? 'bg-emerald-500' : squadStrength.home > 60 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{width: `${squadStrength.home}%`}}></div>
            </div>

            <div className="flex gap-2 mb-2">
              <input 
                type="text" 
                className="flex-1 bg-slate-900 border border-slate-600 rounded-lg p-2 text-xs text-white"
                placeholder={t.placeholderInjury}
                value={newHomeInjury}
                onChange={(e) => setNewHomeInjury(e.target.value)}
              />
              <Tooltip content={t.tooltip_injuries}>
                  <button onClick={() => addInjury(true)} className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-lg">
                    <Plus size={16} />
                  </button>
              </Tooltip>
            </div>
            <div className="flex flex-wrap gap-2">
              {context.homeInjuries.map((inj, i) => (
                <span key={i} className="bg-red-900/40 text-red-200 text-xs px-2 py-1 rounded border border-red-800 flex items-center gap-1 animate-in zoom-in">
                  {inj} <X size={12} className="cursor-pointer hover:text-white" onClick={() => removeInjury(true, i)} />
                </span>
              ))}
            </div>
          </div>

          <div>
             <label className="text-sm font-medium text-slate-400 flex items-center gap-2 mb-1 justify-between">
              <div className="flex items-center gap-2"><Stethoscope size={14} /> {t.awayInjuries}</div>
              <span className={`text-xs font-bold ${squadStrength.away > 80 ? 'text-emerald-400' : 'text-red-400'}`}>{t.squad_strength}: {squadStrength.away}%</span>
            </label>

            {/* Squad Strength Bar */}
            <div className="h-1.5 w-full bg-slate-700 rounded-full mb-3 overflow-hidden">
                <div className={`h-full transition-all duration-500 ${squadStrength.away > 80 ? 'bg-emerald-500' : squadStrength.away > 60 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{width: `${squadStrength.away}%`}}></div>
            </div>

            <div className="flex gap-2 mb-2">
              <input 
                type="text" 
                className="flex-1 bg-slate-900 border border-slate-600 rounded-lg p-2 text-xs text-white"
                placeholder={t.placeholderInjury}
                value={newAwayInjury}
                onChange={(e) => setNewAwayInjury(e.target.value)}
              />
              <Tooltip content={t.tooltip_injuries}>
                  <button onClick={() => addInjury(false)} className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-lg">
                    <Plus size={16} />
                  </button>
              </Tooltip>
            </div>
             <div className="flex flex-wrap gap-2">
              {context.awayInjuries.map((inj, i) => (
                <span key={i} className="bg-red-900/40 text-red-200 text-xs px-2 py-1 rounded border border-red-800 flex items-center gap-1 animate-in zoom-in">
                  {inj} <X size={12} className="cursor-pointer hover:text-white" onClick={() => removeInjury(false, i)} />
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
      
      <div className="mt-4">
        <label className="text-sm font-medium text-slate-400 block mb-1">{t.tactical}</label>
        <textarea 
          className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white h-20 placeholder-slate-600"
          placeholder={t.tacticalPlaceholder}
          value={context.tacticalNotes}
          onChange={(e) => setContext({...context, tacticalNotes: e.target.value})}
        />
      </div>
    </div>
    
    {/* H2H Mini Panel */}
    {h2h.length > 0 && (
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
             <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <History className="text-blue-400" size={16} /> Head-to-Head (Last 5)
             </h3>
             <div className="grid grid-cols-5 gap-1">
                {h2h.map((m, i) => (
                    <div key={i} className={`h-8 rounded flex items-center justify-center text-xs font-bold ${
                        m.winner === 'home' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                        m.winner === 'away' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                        'bg-slate-700 text-slate-300'
                    }`}>
                        {m.homeScore}:{m.awayScore}
                    </div>
                ))}
             </div>
        </div>
    )}
    </div>
  );
};

export default ContextPanel;
