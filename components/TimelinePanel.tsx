
import React from 'react';
import { TimelineEvent, Team } from '../types';
import { TEAM_LOGOS } from '../constants';
import { Flag, Square, Ticket, Video } from 'lucide-react';

interface TimelinePanelProps {
  events: TimelineEvent[];
  homeTeam: Team;
  awayTeam: Team;
  t: any;
}

const TimelinePanel: React.FC<TimelinePanelProps> = ({ events, homeTeam, awayTeam, t }) => {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden print:break-inside-avoid h-full">
        <div className="bg-slate-900/50 p-4 border-b border-slate-700">
            <h3 className="font-bold text-white flex items-center gap-2">
                <Ticket size={18} className="text-pink-400" />
                {t.timeline_title}
            </h3>
        </div>
        
        <div className="p-4 space-y-4">
            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-700 -translate-x-1/2"></div>
                
                {events.map((event, i) => (
                    <div key={i} className={`flex items-center gap-4 relative mb-6 ${event.team === 'away' ? 'flex-row-reverse' : ''}`}>
                        {/* Team Logo/Side */}
                        <div className={`w-[45%] flex items-center gap-2 ${event.team === 'home' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-3 rounded-lg border flex items-start gap-2 max-w-full ${
                                event.type === 'goal' ? 'bg-emerald-900/20 border-emerald-500/30' : 
                                event.type === 'card_red' ? 'bg-red-900/20 border-red-500/30' : 
                                'bg-slate-700/50 border-slate-600'
                            }`}>
                                <div className="text-sm">
                                    <div className="font-bold text-white leading-tight">{event.description}</div>
                                    <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">{event.type.replace('_', ' ')}</div>
                                </div>
                            </div>
                        </div>

                        {/* Minute Marker */}
                        <div className="relative z-10 w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                            {event.minute}'
                        </div>

                         <div className="w-[45%]"></div>
                    </div>
                ))}

                {/* Start/End Markers */}
                <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-500 border border-slate-700">KO</div>
                <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-500 border border-slate-700">FT</div>
            </div>
        </div>
    </div>
  );
};

export default TimelinePanel;
