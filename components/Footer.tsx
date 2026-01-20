
import React from 'react';
import { Wifi, Activity, Cpu } from 'lucide-react';

interface FooterProps {
  t: any;
}

const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-slate-950 border-t border-slate-800 py-2 px-4 text-xs text-slate-500 hidden md:flex justify-between items-center z-50 print:hidden">
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-emerald-500">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="font-mono">{t.system_status}: Online</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
                <Wifi size={12} />
                <span>{t.api_ok}</span>
            </div>
        </div>

        <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5">
                <Activity size={12} />
                <span>{t.latency}: 24ms</span>
            </div>
             <div className="flex items-center gap-1.5">
                <Cpu size={12} />
                <span>{t.model}: Gemini 3.0 Pro</span>
            </div>
             <div className="font-mono opacity-50">
                v11.5.0
            </div>
        </div>
    </footer>
  );
};

export default Footer;
