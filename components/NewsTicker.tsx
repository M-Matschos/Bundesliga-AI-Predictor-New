
import React, { useEffect, useState } from 'react';
import { Newspaper } from 'lucide-react';

interface NewsTickerProps {
  league: string;
  t: any;
}

const NewsTicker: React.FC<NewsTickerProps> = ({ league, t }) => {
  const [offset, setOffset] = useState(100);

  // Generate random headlines based on league context (simulated for now)
  const headlines = [
      `${t.breaking}: ${t.headlines[0]}`,
      `${t.transfer}: ${t.headlines[1]}`,
      `${t.injury}: ${t.headlines[2]}`,
      `${t.coach}: ${t.headlines[3]}`,
      `${t.breaking}: ${t.headlines[4]}`,
  ];

  return (
    <div className="bg-slate-900 border-b border-slate-700 h-10 flex items-center overflow-hidden relative">
      <div className="bg-red-600 h-full px-4 flex items-center gap-2 text-white font-bold text-xs uppercase z-10 shrink-0 shadow-lg">
        <Newspaper size={14} /> NEWS
      </div>
      
      <div className="flex-1 overflow-hidden relative h-full">
        <div className="absolute top-0 bottom-0 flex items-center whitespace-nowrap animate-marquee">
            {headlines.map((news, i) => (
                <span key={i} className="mx-8 text-sm text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                    {news}
                </span>
            ))}
             {headlines.map((news, i) => (
                <span key={`dup-${i}`} className="mx-8 text-sm text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                    {news}
                </span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default NewsTicker;
