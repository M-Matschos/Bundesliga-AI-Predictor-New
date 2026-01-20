
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { MomentumPoint, Team } from '../types';
import { Activity } from 'lucide-react';

interface MomentumChartProps {
  data: MomentumPoint[];
  homeTeam: Team;
  awayTeam: Team;
  t: any;
}

const MomentumChart: React.FC<MomentumChartProps> = ({ data, homeTeam, awayTeam, t }) => {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden print:break-inside-avoid flex flex-col h-full">
        <div className="bg-slate-900/50 p-4 border-b border-slate-700">
            <h3 className="font-bold text-white flex items-center gap-2">
                <Activity size={18} className="text-pink-500" />
                {t.momentum_title}
            </h3>
        </div>
        
        <div className="p-4 flex-1 min-h-[250px] text-xs">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorMomentum" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="minute" stroke="#94a3b8" />
                    <YAxis hide domain={[-1, 1]} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                    <ReferenceLine y={0} stroke="#475569" strokeDasharray="3 3" />
                    
                    {/* Split Gradient Simulation via logic or just single area for now */}
                    <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#8b5cf6" 
                        fill="url(#colorMomentum)" 
                        fillOpacity={0.3} 
                    />
                </AreaChart>
            </ResponsiveContainer>
            <div className="flex justify-between px-4 mt-2 font-bold">
                <span className="text-emerald-500">{homeTeam} Dominance</span>
                <span className="text-blue-500">{awayTeam} Dominance</span>
            </div>
        </div>
    </div>
  );
};

export default MomentumChart;
