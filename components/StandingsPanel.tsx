
import React, { useEffect, useRef } from 'react';
import { LeagueTableEntry, Team } from '../types';
import { Trophy } from 'lucide-react';
import { TEAM_LOGOS } from '../constants';

interface StandingsPanelProps {
  table: LeagueTableEntry[];
  homeTeam: Team;
  awayTeam: Team;
  t: any;
}

const StandingsPanel: React.FC<StandingsPanelProps> = ({ table, homeTeam, awayTeam, t }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to show relevant teams
  useEffect(() => {
    if (scrollRef.current && table.length > 0) {
       const homeIdx = table.findIndex(t => t.team === homeTeam);
       if (homeIdx > 5) {
           scrollRef.current.scrollTop = (homeIdx - 2) * 36;
       }
    }
  }, [table, homeTeam]);

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden flex flex-col h-full max-h-[400px] animate-slide-up">
      <div className="bg-slate-900/50 p-4 border-b border-slate-700">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Trophy className="text-yellow-500" size={18} /> {t.title}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar" ref={scrollRef}>
        <table className="w-full text-xs text-left">
            <thead className="bg-slate-900 sticky top-0 z-10 text-slate-400 font-semibold">
                <tr>
                    <th className="p-3 w-8 text-center">{t.rank}</th>
                    <th className="p-3">{t.team}</th>
                    <th className="p-3 text-center">{t.pts}</th>
                    <th className="p-3 text-center hidden sm:table-cell">{t.gd}</th>
                    <th className="p-3 text-center hidden sm:table-cell">{t.form}</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
                {table.map((entry, index) => {
                    const isHome = entry.team === homeTeam;
                    const isAway = entry.team === awayTeam;
                    return (
                        <tr 
                            key={entry.team} 
                            className={`
                                animate-slide-up
                                ${isHome ? 'bg-emerald-900/20 text-white' : isAway ? 'bg-blue-900/20 text-white' : 'text-slate-300 hover:bg-slate-700/30'}
                                transition-colors
                            `}
                            style={{ animationDelay: `${index * 30}ms` }}
                        >
                            <td className="p-3 text-center font-mono">
                                <span className={`
                                    inline-block w-6 h-6 leading-6 rounded-full
                                    ${entry.rank <= 4 ? 'bg-blue-600/20 text-blue-400' : entry.rank >= 16 ? 'bg-red-600/20 text-red-400' : ''}
                                `}>
                                    {entry.rank}
                                </span>
                            </td>
                            <td className="p-3 font-medium flex items-center gap-2">
                                <img src={TEAM_LOGOS[entry.team as Team]} className="w-5 h-5 object-contain bg-white rounded-full p-0.5" />
                                {entry.team}
                                {(isHome || isAway) && (
                                    <span className={`ml-auto text-[9px] px-1 py-0.5 rounded border ${isHome ? 'border-emerald-500 text-emerald-400' : 'border-blue-500 text-blue-400'}`}>
                                        {isHome ? 'HEIM' : 'GAST'}
                                    </span>
                                )}
                            </td>
                            <td className="p-3 text-center font-bold">{entry.points}</td>
                            <td className="p-3 text-center text-slate-500 hidden sm:table-cell">{entry.gf - entry.ga > 0 ? '+' : ''}{entry.gf - entry.ga}</td>
                            <td className="p-3 hidden sm:flex gap-1 justify-center">
                                {entry.form.slice(0, 5).map((r, i) => (
                                    <div key={i} className={`w-1.5 h-1.5 rounded-full ${r === 'W' ? 'bg-emerald-500' : r === 'D' ? 'bg-slate-500' : 'bg-red-500'}`}></div>
                                ))}
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default StandingsPanel;
