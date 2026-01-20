
import React from 'react';
import { HeatmapPoint } from '../types';

interface HeatmapPanelProps {
  data: HeatmapPoint[];
  t: any;
}

const HeatmapPanel: React.FC<HeatmapPanelProps> = ({ data, t }) => {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden print:break-inside-avoid">
        <div className="bg-slate-900/50 p-4 border-b border-slate-700">
            <h3 className="font-bold text-white flex items-center gap-2">
                🔥 {t.title}
            </h3>
            <p className="text-xs text-slate-400 mt-1">{t.desc}</p>
        </div>
        
        <div className="p-6 flex justify-center">
            {/* Pitch Container */}
            <div className="relative w-full max-w-[400px] aspect-[2/3] bg-emerald-700 border-4 border-white/20 rounded-lg overflow-hidden football-pitch">
                
                {/* Pitch Markings */}
                <div className="absolute top-0 left-1/4 right-1/4 h-[10%] border-x-2 border-b-2 border-white/30"></div> {/* Top Box */}
                <div className="absolute bottom-0 left-1/4 right-1/4 h-[10%] border-x-2 border-t-2 border-white/30"></div> {/* Bottom Box */}
                <div className="absolute top-[50%] left-0 right-0 h-0.5 bg-white/30 -translate-y-1/2"></div> {/* Halfway Line */}
                <div className="absolute top-[50%] left-[50%] w-[20%] aspect-square border-2 border-white/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div> {/* Center Circle */}

                {/* Heatmap Points */}
                {data.map((point, i) => (
                    <div 
                        key={i}
                        className="absolute rounded-full blur-xl opacity-60 mix-blend-screen bg-red-500"
                        style={{
                            left: `${point.x}%`,
                            top: `${100 - point.y}%`, // Invert Y for correct pitch orientation if needed
                            width: `${point.value * 20 + 20}px`,
                            height: `${point.value * 20 + 20}px`,
                            transform: 'translate(-50%, -50%)'
                        }}
                    ></div>
                ))}
                
                 {/* Direction Indicator */}
                 <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 opacity-50">
                    <div className="w-0.5 h-12 bg-white"></div>
                    <div className="w-2 h-2 border-r-2 border-b-2 border-white rotate-45"></div>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default HeatmapPanel;
