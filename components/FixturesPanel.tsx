
import React from 'react';
import { Fixture, Team } from '../types';
import { Calendar, ChevronRight } from 'lucide-react';
import { TEAM_LOGOS } from '../constants';

interface FixturesPanelProps {
  fixtures: Fixture[];
  onSelectMatch: (home: Team, away: Team) => void;
  t: any;
}

const FixturesPanel: React.FC<FixturesPanelProps> = ({ fixtures, onSelectMatch, t }) => {
  
  // Group by date
  const groupedFixtures: Record<string, Fixture[]> = {};
  fixtures.forEach(f => {
    if (!groupedFixtures[f.date]) groupedFixtures[f.date] = [];
    groupedFixtures[f.date].push(f);
  });

  const getDayLabel = (dateStr: string) => {
    const d = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (d.toDateString() === today.toDateString()) return t.today;
    if (d.toDateString() === tomorrow.toDateString()) return t.tomorrow;
    
    return d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'numeric' });
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden flex flex-col max-h-[500px]">
      <div className="bg-slate-900/50 p-4 border-b border-slate-700">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Calendar className="text-emerald-500" size={18} /> {t.title}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-4">
        {Object.keys(groupedFixtures).map(date => (
            <div key={date}>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 sticky top-0 bg-slate-800/90 backdrop-blur py-1 z-10">
                    {getDayLabel(date)}
                </div>
                <div className="space-y-2">
                    {groupedFixtures[date].map(fixture => (
                        <button 
                            key={fixture.id}
                            onClick={() => onSelectMatch(fixture.homeTeam, fixture.awayTeam)}
                            className="w-full bg-slate-900/50 hover:bg-slate-700 border border-slate-700/50 hover:border-emerald-500/30 rounded-lg p-3 transition-all group text-left"
                        >
                            <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
                                <span>{fixture.time}</span>
                                <span className="opacity-0 group-hover:opacity-100 text-emerald-400 flex items-center gap-1 transition-opacity">
                                    {t.select} <ChevronRight size={12} />
                                </span>
                            </div>
                            <div className="flex justify-between items-center gap-2">
                                <div className="flex items-center gap-2 w-[45%] justify-end">
                                    <div className="text-sm font-medium text-slate-200 truncate">{fixture.homeTeam}</div>
                                    <img src={TEAM_LOGOS[fixture.homeTeam]} className="w-5 h-5 object-contain bg-white rounded-full p-0.5" />
                                </div>
                                <div className="text-xs font-bold text-slate-500">vs</div>
                                <div className="flex items-center gap-2 w-[45%]">
                                    <img src={TEAM_LOGOS[fixture.awayTeam]} className="w-5 h-5 object-contain bg-white rounded-full p-0.5" />
                                    <div className="text-sm font-medium text-slate-200 truncate">{fixture.awayTeam}</div>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default FixturesPanel;
