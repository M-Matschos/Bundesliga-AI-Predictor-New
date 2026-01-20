
import React, { useState, useEffect } from 'react';
import { PlayerStats, Team } from '../types';
import { fetchPlayerStats } from '../services/mockApiService';
import { X, Activity, Trophy, TrendingUp, DollarSign, ChevronDown } from 'lucide-react';
import { TEAM_LOGOS } from '../constants';

interface PlayerDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  playerName: string;
  playerPosition: string;
  team: Team;
  t: any;
}

const PlayerDetailModal: React.FC<PlayerDetailModalProps> = ({ isOpen, onClose, playerName, playerPosition, team, t }) => {
  const [stats, setStats] = useState<PlayerStats | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && playerName) {
        setLoading(true);
        // Fetch simulated stats
        fetchPlayerStats(playerName, playerPosition).then(data => {
            setStats(data);
            setLoading(false);
        });
    }
  }, [isOpen, playerName, playerPosition]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex sm:items-center items-end justify-center p-0 sm:p-4">
        {/* Mobile Swipe Indicator Area / Backdrop click to close */}
        <div className="absolute inset-0" onClick={onClose}></div>

        <div className="bg-slate-900 border border-slate-700 w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl shadow-2xl relative overflow-hidden animate-in slide-in-from-bottom-full sm:zoom-in-95 duration-300 flex flex-col max-h-[90vh] z-10">
            
            {/* Background Header */}
            <div className="h-24 bg-gradient-to-r from-emerald-900 to-slate-900 relative shrink-0">
                 {/* Mobile Drag Handle */}
                 <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-white/20 rounded-full sm:hidden"></div>

                 <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/20 rounded-full text-white hover:bg-black/40 z-10 transition-colors">
                    <X size={20} className="hidden sm:block"/>
                    <ChevronDown size={24} className="sm:hidden"/>
                </button>
                <div className="absolute -bottom-10 left-6 p-1 bg-slate-900 rounded-full">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-2 border-4 border-slate-800 shadow-lg">
                         <img src={TEAM_LOGOS[team]} className="w-full h-full object-contain" />
                    </div>
                </div>
            </div>

            <div className="pt-12 px-6 pb-8 overflow-y-auto">
                {loading ? (
                    <div className="h-40 flex items-center justify-center">
                        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : stats ? (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="mb-6">
                            <h3 className="text-2xl font-bold text-white leading-tight">{stats.name}</h3>
                            <div className="text-emerald-400 font-mono text-sm uppercase tracking-wider">{stats.position} • {team}</div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 hover:border-emerald-500/30 transition-colors">
                                <div className="text-xs text-slate-500 uppercase flex items-center gap-1 mb-1"><Activity size={12}/> {t.rating}</div>
                                <div className="text-xl font-bold text-white">{stats.rating}</div>
                            </div>
                             <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 hover:border-emerald-500/30 transition-colors">
                                <div className="text-xs text-slate-500 uppercase flex items-center gap-1 mb-1"><Trophy size={12}/> {t.goals}</div>
                                <div className="text-xl font-bold text-white">{stats.goals}/{stats.assists}</div>
                            </div>
                             <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 hover:border-emerald-500/30 transition-colors">
                                <div className="text-xs text-slate-500 uppercase flex items-center gap-1 mb-1"><TrendingUp size={12}/> {t.condition}</div>
                                <div className="text-xl font-bold text-emerald-400">{stats.condition}%</div>
                            </div>
                             <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 hover:border-emerald-500/30 transition-colors">
                                <div className="text-xs text-slate-500 uppercase flex items-center gap-1 mb-1"><DollarSign size={12}/> {t.value}</div>
                                <div className="text-xl font-bold text-blue-400">{stats.value}</div>
                            </div>
                        </div>

                        <div>
                            <div className="text-xs text-slate-500 uppercase mb-2 font-bold tracking-widest">Recent Form</div>
                            <div className="flex gap-1.5">
                                {stats.form.map((res, i) => (
                                    <div key={i} className={`flex-1 h-2 rounded-full ${res === 'W' ? 'bg-emerald-500' : res === 'D' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>
        </div>
    </div>
  );
};

export default PlayerDetailModal;
