
import React, { useState } from 'react';
import { Team, League } from '../types';
import { 
  BUNDESLIGA_1_TEAMS, BUNDESLIGA_2_TEAMS, 
  PREMIER_LEAGUE_TEAMS, CHAMPIONSHIP_TEAMS,
  LA_LIGA_TEAMS, SERIE_A_TEAMS, LIGUE_1_TEAMS,
  CHAMPIONS_LEAGUE_TEAMS, DFB_POKAL_TEAMS,
  TEAM_LOGOS 
} from '../constants';
import { Trophy, MapPin, ChevronDown, Globe, Crown, Medal } from 'lucide-react';
import Tooltip from './Tooltip';

interface MatchSelectorProps {
  league: League;
  setLeague: (l: League) => void;
  homeTeam: Team;
  awayTeam: Team;
  setHomeTeam: (t: Team) => void;
  setAwayTeam: (t: Team) => void;
  t: any; // Translation object
}

const MatchSelector: React.FC<MatchSelectorProps> = ({ league, setLeague, homeTeam, awayTeam, setHomeTeam, setAwayTeam, t }) => {
  
  const [regionTab, setRegionTab] = useState<'de'|'uk'|'int'|'cup'>('de');

  const getTeamsForLeague = (l: League) => {
    switch(l) {
        case 'bundesliga1': return BUNDESLIGA_1_TEAMS;
        case 'bundesliga2': return BUNDESLIGA_2_TEAMS;
        case 'premierLeague': return PREMIER_LEAGUE_TEAMS;
        case 'championship': return CHAMPIONSHIP_TEAMS;
        case 'laLiga': return LA_LIGA_TEAMS;
        case 'serieA': return SERIE_A_TEAMS;
        case 'ligue1': return LIGUE_1_TEAMS;
        case 'championsLeague': return CHAMPIONS_LEAGUE_TEAMS;
        case 'dfbPokal': return DFB_POKAL_TEAMS;
        default: return BUNDESLIGA_1_TEAMS;
    }
  };

  const currentTeams = getTeamsForLeague(league);

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Trophy className="text-yellow-400" size={20} /> {t.title}
        </h2>
      </div>

      {/* Region Tabs */}
      <div className="flex gap-1 mb-4 bg-slate-900/50 p-1 rounded-lg overflow-x-auto">
         <Tooltip content={t.tooltip_cat_de}>
            <button 
                onClick={() => { setRegionTab('de'); setLeague('bundesliga1'); }}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs font-bold transition-all whitespace-nowrap ${regionTab === 'de' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
            >
                <MapPin size={12} /> {t.cat_de}
            </button>
         </Tooltip>

         <Tooltip content={t.tooltip_cat_uk}>
            <button 
                onClick={() => { setRegionTab('uk'); setLeague('premierLeague'); }}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs font-bold transition-all whitespace-nowrap ${regionTab === 'uk' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
            >
                <Crown size={12} /> {t.cat_uk}
            </button>
         </Tooltip>

         <Tooltip content={t.tooltip_cat_int}>
            <button 
                onClick={() => { setRegionTab('int'); setLeague('laLiga'); }}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs font-bold transition-all whitespace-nowrap ${regionTab === 'int' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
            >
                <Globe size={12} /> {t.cat_int}
            </button>
         </Tooltip>

         <Tooltip content={t.tooltip_cat_cup}>
            <button 
                onClick={() => { setRegionTab('cup'); setLeague('championsLeague'); }}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs font-bold transition-all whitespace-nowrap ${regionTab === 'cup' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
            >
                <Medal size={12} /> {t.cat_cup}
            </button>
         </Tooltip>
      </div>

      {/* Specific League Dropdown/Toggle */}
      <div className="mb-6">
         {regionTab === 'de' && (
             <div className="flex gap-2">
                <button onClick={() => setLeague('bundesliga1')} className={`flex-1 py-2 text-xs font-bold rounded border transition-all ${league === 'bundesliga1' ? 'bg-emerald-900/40 border-emerald-500/50 text-emerald-400' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>{t.league_1}</button>
                <button onClick={() => setLeague('bundesliga2')} className={`flex-1 py-2 text-xs font-bold rounded border transition-all ${league === 'bundesliga2' ? 'bg-emerald-900/40 border-emerald-500/50 text-emerald-400' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>{t.league_2}</button>
             </div>
         )}
         {regionTab === 'uk' && (
             <div className="flex gap-2">
                <button onClick={() => setLeague('premierLeague')} className={`flex-1 py-2 text-xs font-bold rounded border transition-all ${league === 'premierLeague' ? 'bg-emerald-900/40 border-emerald-500/50 text-emerald-400' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>{t.pl}</button>
                <button onClick={() => setLeague('championship')} className={`flex-1 py-2 text-xs font-bold rounded border transition-all ${league === 'championship' ? 'bg-emerald-900/40 border-emerald-500/50 text-emerald-400' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>{t.champ}</button>
             </div>
         )}
         {regionTab === 'int' && (
             <select 
                value={league} 
                onChange={(e) => setLeague(e.target.value as League)}
                className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white"
             >
                <option value="laLiga">{t.laliga} (ES)</option>
                <option value="serieA">{t.seriea} (IT)</option>
                <option value="ligue1">{t.ligue1} (FR)</option>
             </select>
         )}
         {regionTab === 'cup' && (
             <div className="flex gap-2">
                <button onClick={() => setLeague('championsLeague')} className={`flex-1 py-2 text-xs font-bold rounded border transition-all ${league === 'championsLeague' ? 'bg-purple-900/40 border-purple-500/50 text-purple-400' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>{t.ucl}</button>
                <button onClick={() => setLeague('dfbPokal')} className={`flex-1 py-2 text-xs font-bold rounded border transition-all ${league === 'dfbPokal' ? 'bg-yellow-900/40 border-yellow-500/50 text-yellow-400' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>{t.dfb}</button>
             </div>
         )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        {/* VS Badge */}
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-slate-700 rounded-full items-center justify-center border-2 border-slate-600 font-bold z-10 text-white shadow-lg">
          VS
        </div>

        {/* Home Team */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
            <MapPin size={14} /> {t.home}
          </label>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-lg p-1 flex items-center justify-center shrink-0">
                <img src={TEAM_LOGOS[homeTeam] || "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg"} alt={homeTeam} className="w-full h-full object-contain" />
            </div>
            <div className="relative flex-1">
                <select 
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer pr-10"
                    value={homeTeam}
                    onChange={(e) => setHomeTeam(e.target.value as Team)}
                >
                    {currentTeams.map(team => (
                    <option key={team} value={team} disabled={team === awayTeam}>
                        {team}
                    </option>
                    ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
            </div>
          </div>
          
          <div className="text-xs text-slate-500 pl-[60px]">
            {t.stadium}
          </div>
        </div>

        {/* Away Team */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
             {t.away}
          </label>
          <div className="flex items-center gap-3">
             <div className="relative flex-1">
                <select 
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer pr-10"
                    value={awayTeam}
                    onChange={(e) => setAwayTeam(e.target.value as Team)}
                >
                    {currentTeams.map(team => (
                    <option key={team} value={team} disabled={team === homeTeam}>
                        {team}
                    </option>
                    ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
            </div>
            <div className="w-12 h-12 bg-white rounded-lg p-1 flex items-center justify-center shrink-0">
                <img src={TEAM_LOGOS[awayTeam] || "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg"} alt={awayTeam} className="w-full h-full object-contain" />
            </div>
          </div>
          <div className="text-xs text-slate-500 text-right pr-[60px]">
            {t.block}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchSelector;
