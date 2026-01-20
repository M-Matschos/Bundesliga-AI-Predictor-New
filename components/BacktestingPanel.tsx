
import React, { useState } from 'react';
import { Team, BacktestResult } from '../types';
import { fetchHistoricalMatch } from '../services/mockApiService';
import { History, CheckCircle, XCircle } from 'lucide-react';

interface BacktestingPanelProps {
  homeTeam: Team;
  awayTeam: Team;
  t: any;
  onRunTest: () => void; // Trigger parent to run prediction
  lastPrediction: BacktestResult | null;
  loading: boolean;
}

const BacktestingPanel: React.FC<BacktestingPanelProps> = ({ homeTeam, awayTeam, t, onRunTest, lastPrediction, loading }) => {
  const [selectedDate, setSelectedDate] = useState("2023-11-04");

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg mt-6">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <History className="text-purple-400" size={20} /> {t.title}
      </h2>

      <div className="flex gap-4 items-end">
        <div className="flex-1">
          <label className="text-sm font-medium text-slate-400 block mb-1">{t.select_date}</label>
          <input 
            type="date" 
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
        <button 
            onClick={onRunTest}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-6 rounded-lg transition-colors h-[38px] flex items-center gap-2"
        >
            {loading ? "..." : t.run_test}
        </button>
      </div>

      {lastPrediction && (
        <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-top-2">
             <div className="p-4 rounded-lg bg-slate-900/50 border border-slate-700 grid grid-cols-2 gap-4">
                <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Predicted</div>
                    <div className="text-xl font-bold text-white">{lastPrediction.predictedScore}</div>
                    <div className="text-xs text-slate-500">{lastPrediction.homeWinProb}% / {lastPrediction.drawProb}% / {lastPrediction.awayWinProb}%</div>
                </div>
                <div className="text-right">
                    <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">{t.actual_result}</div>
                    <div className="text-xl font-bold text-emerald-400">{lastPrediction.actualScore}</div>
                </div>
             </div>

             <div className="flex items-center gap-3 p-3 rounded-lg bg-purple-900/20 border border-purple-500/30">
                {lastPrediction.brierScore < 0.25 ? <CheckCircle className="text-emerald-500" /> : <XCircle className="text-yellow-500" />}
                <div>
                    <div className="text-sm font-bold text-slate-200">{t.model_accuracy}: {lastPrediction.brierScore.toFixed(3)}</div>
                    <div className="text-xs text-slate-400">{t.interpretation}</div>
                </div>
             </div>
        </div>
      )}
    </div>
  );
};

export default BacktestingPanel;
