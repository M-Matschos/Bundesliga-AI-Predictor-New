
import React from 'react';
import { LayoutDashboard, Grid, Wallet, Radar, Settings } from 'lucide-react';

interface MobileNavProps {
  mode: string;
  setMode: (mode: any) => void;
  setShowSettings: (show: boolean) => void;
  t: any;
}

const MobileNav: React.FC<MobileNavProps> = ({ mode, setMode, setShowSettings, t }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 z-50 md:hidden pb-6 pt-2 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      <div className="flex justify-between items-center">
        <button 
          onClick={() => setMode('predict')}
          className={`flex flex-col items-center justify-center min-w-[56px] space-y-1 transition-colors ${mode === 'predict' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <LayoutDashboard size={22} className={mode === 'predict' ? 'animate-pulse' : ''} />
          <span className="text-[9px] font-bold uppercase tracking-wide">Analyse</span>
        </button>

        <button 
          onClick={() => setMode('matchday')}
          className={`flex flex-col items-center justify-center min-w-[56px] space-y-1 transition-colors ${mode === 'matchday' ? 'text-blue-400' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Grid size={22} />
          <span className="text-[9px] font-bold uppercase tracking-wide">Matchday</span>
        </button>

        {/* Center Floating Action Button Style for Portfolio */}
        <div className="relative -top-6">
            <button 
            onClick={() => setMode('portfolio')}
            className={`flex flex-col items-center justify-center w-14 h-14 rounded-full border-4 border-slate-900 shadow-lg transition-transform active:scale-95 ${mode === 'portfolio' ? 'bg-yellow-500 text-slate-900' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'}`}
            >
            <Wallet size={24} />
            </button>
        </div>

        <button 
          onClick={() => setMode('scout')}
          className={`flex flex-col items-center justify-center min-w-[56px] space-y-1 transition-colors ${mode === 'scout' ? 'text-purple-400' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Radar size={22} />
          <span className="text-[9px] font-bold uppercase tracking-wide">Scout</span>
        </button>

        <button 
          onClick={() => setShowSettings(true)}
          className="flex flex-col items-center justify-center min-w-[56px] space-y-1 text-slate-500 hover:text-slate-300 transition-colors"
        >
          <Settings size={22} />
          <span className="text-[9px] font-bold uppercase tracking-wide">Config</span>
        </button>
      </div>
    </div>
  );
};

export default MobileNav;
