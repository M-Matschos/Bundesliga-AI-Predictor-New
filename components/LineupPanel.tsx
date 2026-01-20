
import React from 'react';
import { SquadLineup, Team, Player } from '../types';
import { User } from 'lucide-react';

interface LineupPanelProps {
  homeLineup: SquadLineup;
  awayLineup: SquadLineup;
  homeTeam: Team;
  awayTeam: Team;
  t: any;
  onPlayerClick: (player: Player, team: Team) => void;
}

interface PlayerMarkerProps {
    player: Player;
    isHome: boolean;
    index: number;
    onClick: () => void;
}

// Simplified dynamic placer
const PlayerMarker: React.FC<PlayerMarkerProps> = ({ player, isHome, index, onClick }) => {
    // Coordinates based on 4-4-2 generic structure for simplicity
    // Rows: GK=0, DEF=1, MID=2, FWD=3
    let row = 0;
    let col = 0; // -2 to 2 centered
    
    if (index === 0) { row = 0; col = 0; }
    else if (index <= 4) { row = 1; col = (index - 2.5) * 1.5; } // 4 Def
    else if (index <= 8) { row = 2; col = (index - 6.5) * 1.5; } // 4 Mid
    else { row = 3; col = (index - 9.5) * 2; } // 2 Fwd

    // Adjust for Away (Top) vs Home (Bottom)
    const yBase = isHome ? 90 : 10;
    const yDir = isHome ? -1 : 1;
    
    const top = `${yBase + (row * 20 * yDir)}%`;
    const left = `${50 + (col * 20)}%`;

    return (
        <button 
            onClick={onClick}
            className="absolute flex flex-col items-center transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform group animate-in zoom-in duration-500 fill-mode-backwards"
            style={{ 
                top, 
                left,
                animationDelay: `${index * 100}ms` // Staggered entrance
            }}
        >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 shadow-lg z-10 cursor-pointer transition-colors ${
                isHome ? 'bg-emerald-600 border-white text-white group-hover:bg-emerald-500' : 'bg-blue-600 border-white text-white group-hover:bg-blue-500'
            }`}>
                {player.number}
            </div>
            <div className="mt-1 bg-slate-900/80 px-1.5 py-0.5 rounded text-[9px] text-white whitespace-nowrap border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity">
                {player.name}
            </div>
        </button>
    );
}

const LineupPanel: React.FC<LineupPanelProps> = ({ homeLineup, awayLineup, homeTeam, awayTeam, t, onPlayerClick }) => {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden print:break-inside-avoid">
        <div className="bg-slate-900/50 p-4 border-b border-slate-700 flex justify-between items-center">
            <h3 className="font-bold text-white flex items-center gap-2">
                <User size={18} className="text-emerald-400" />
                {t.lineup_title}
            </h3>
            <div className="flex gap-4 text-xs font-mono">
                <span className="text-emerald-400">{homeTeam}: {homeLineup.formation}</span>
                <span className="text-slate-500">vs</span>
                <span className="text-blue-400">{awayTeam}: {awayLineup.formation}</span>
            </div>
        </div>
        
        <div className="p-4 flex flex-col items-center bg-slate-900 relative">
             <div className="absolute top-2 right-2 text-[10px] text-slate-500">{t.lineup_hint}</div>

            {/* Pitch */}
            <div className="relative w-full max-w-[350px] aspect-[2/3] bg-emerald-800/80 border-2 border-white/20 rounded-lg overflow-hidden football-pitch shadow-inner">
                 {/* Center Circle */}
                 <div className="absolute top-1/2 left-1/2 w-20 h-20 border border-white/20 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                 <div className="absolute top-1/2 left-0 right-0 h-px bg-white/20"></div>

                 {/* Away Team (Top) */}
                 {awayLineup.startingXI.map((p, i) => (
                    <PlayerMarker 
                        key={`away-${i}`} 
                        player={p} 
                        isHome={false} 
                        index={i} 
                        onClick={() => onPlayerClick(p, awayTeam)}
                    />
                 ))}

                 {/* Home Team (Bottom) */}
                 {homeLineup.startingXI.map((p, i) => (
                    <PlayerMarker 
                        key={`home-${i}`} 
                        player={p} 
                        isHome={true} 
                        index={i} 
                        onClick={() => onPlayerClick(p, homeTeam)}
                    />
                 ))}
            </div>
        </div>
    </div>
  );
};

export default LineupPanel;
