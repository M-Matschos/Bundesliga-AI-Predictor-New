
import React, { useState } from 'react';
import { Split } from 'lucide-react';

interface ScenarioPanelProps {
  onRecalculate: (scenario: string) => void;
  loading: boolean;
  t: any;
}

const ScenarioPanel: React.FC<ScenarioPanelProps> = ({ onRecalculate, loading, t }) => {
  const [scenario, setScenario] = useState("");

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg mt-6 border-l-4 border-l-indigo-500">
      <div className="flex items-center gap-2 mb-4">
        <Split className="text-indigo-400" size={20} />
        <h2 className="text-xl font-bold text-white">{t.title}</h2>
      </div>
      
      <p className="text-sm text-slate-400 mb-3">{t.desc}</p>
      
      <div className="flex gap-2">
        <input 
            type="text" 
            className="flex-1 bg-slate-900 border border-slate-600 rounded-lg p-3 text-sm text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder={t.placeholder}
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
        />
        <button 
            onClick={() => onRecalculate(scenario)}
            disabled={loading || !scenario}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-bold px-4 rounded-lg transition-colors"
        >
            {loading ? "..." : "Simulate"}
        </button>
      </div>
    </div>
  );
};

export default ScenarioPanel;
