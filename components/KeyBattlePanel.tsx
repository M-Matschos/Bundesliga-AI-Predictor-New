
import React from 'react';
import { KeyBattle, Team } from '../types';
import { TEAM_LOGOS } from '../constants';
import { Swords } from 'lucide-react';

interface KeyBattlePanelProps {
  battle: KeyBattle;
  homeTeam: Team;
  awayTeam: Team;
  t: any;
}

const KeyBattlePanel: React.FC<KeyBattlePanelProps> = ({ battle, homeTeam, awayTeam, t }) => {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden print:break-inside-avoid">
        <div className="bg-slate-900/50 p-4 border-b border-slate-700">
            <h3 className="font-bold text-white flex items-center gap-2">
                <Swords size={18} className="text-yellow-400" />
                {t.key_battle_title}
            </h3>
        </div>
        
        <div className="p-4 relative">
             <div className="flex justify-between items-center z-10 relative">
                <div className="text-center w-1/3">
                    <div className="w-16 h-16 mx-auto bg-white rounded-full p-2 mb-2 shadow-lg shadow-emerald-500/10 border-2 border-emerald-500/50">
                        <img src={TEAM_LOGOS[homeTeam]} className="w-full h-full object-contain" />
                    </div>
                    <div className="font-bold text-white text-sm">{battle.homePlayer}</div>
                </div>

                <div className="text-center w-1/3 flex flex-col items-center">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">VS</div>
                    <div className="h-10 w-0.5 bg-gradient-to-b from-transparent via-slate-600 to-transparent"></div>
                </div>

                <div className="text-center w-1/3">
                    <div className="w-16 h-16 mx-auto bg-white rounded-full p-2 mb-2 shadow-lg shadow-blue-500/10 border-2 border-blue-500/50">
                        <img src={TEAM_LOGOS[awayTeam]} className="w-full h-full object-contain" />
                    </div>
                    <div className="font-bold text-white text-sm">{battle.awayPlayer}</div>
                </div>
             </div>

             <div className="mt-4 bg-slate-900/50 rounded-lg p-3 text-xs text-slate-300 text-center border border-slate-700">
                "{battle.description}"
             </div>
             
             {/* Winner Badge */}
             <div className={`mt-3 text-center text-xs font-bold uppercase tracking-wide px-2 py-1 rounded w-fit mx-auto ${
                 battle.winner === 'home' ? 'bg-emerald-900 text-emerald-400 border border-emerald-500/30' :
                 battle.winner === 'away' ? 'bg-blue-900 text-blue-400 border border-blue-500/30' :
                 'bg-slate-700 text-slate-400'
             }`}>
                Advantage: {battle.winner === 'home' ? 'Home' : battle.winner === 'away' ? 'Away' : 'Even'}
             </div>
        </div>
    </div>
  );
};

export default KeyBattlePanel;
