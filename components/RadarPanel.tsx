
import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip } from 'recharts';
import { PredictionResult, Team } from '../types';
import { Crosshair } from 'lucide-react';

interface RadarPanelProps {
  prediction: PredictionResult;
  homeTeam: Team;
  awayTeam: Team;
  t: any;
}

const RadarPanel: React.FC<RadarPanelProps> = ({ prediction, homeTeam, awayTeam, t }) => {
  const data = [
    { subject: t.radar_attack, A: prediction.tactical.home.attack, B: prediction.tactical.away.attack, fullMark: 100 },
    { subject: t.radar_defense, A: prediction.tactical.home.defense, B: prediction.tactical.away.defense, fullMark: 100 },
    { subject: t.radar_possession, A: prediction.tactical.home.possession, B: prediction.tactical.away.possession, fullMark: 100 },
    { subject: t.radar_intensity, A: prediction.tactical.home.intensity, B: prediction.tactical.away.intensity, fullMark: 100 },
  ];

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden print:break-inside-avoid flex flex-col">
        <div className="bg-slate-900/50 p-4 border-b border-slate-700">
            <h3 className="font-bold text-white flex items-center gap-2">
                <Crosshair size={18} className="text-orange-400" />
                {t.radar_title}
            </h3>
        </div>
        
        <div className="p-4 flex-1 min-h-[300px] text-xs">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke="#475569" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#cbd5e1', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                        name={homeTeam}
                        dataKey="A"
                        stroke="#10b981"
                        strokeWidth={2}
                        fill="#10b981"
                        fillOpacity={0.3}
                    />
                    <Radar
                        name={awayTeam}
                        dataKey="B"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        fill="#3b82f6"
                        fillOpacity={0.3}
                    />
                    <Legend />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
};

export default RadarPanel;
