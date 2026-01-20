
import React from 'react';
import { X, Settings, Volume2, VolumeX, Zap, ZapOff, RefreshCcw, Save } from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  setSettings: (s: AppSettings) => void;
  t: any;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, settings, setSettings, t }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl relative animate-in zoom-in-95">
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
            <X size={20} />
        </button>

        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Settings className="text-slate-400" /> {t.title}
        </h2>

        <div className="space-y-6">
            
            {/* Audio Toggle */}
            <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${settings.audioEnabled ? 'bg-emerald-900/40 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
                        {settings.audioEnabled ? <Volume2 size={20}/> : <VolumeX size={20}/>}
                    </div>
                    <div>
                        <div className="text-sm font-bold text-white">{t.audio}</div>
                        <div className="text-xs text-slate-500">Auto-TTS & Effects</div>
                    </div>
                </div>
                <button 
                    onClick={() => setSettings({...settings, audioEnabled: !settings.audioEnabled})}
                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.audioEnabled ? 'bg-emerald-600' : 'bg-slate-700'}`}
                >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.audioEnabled ? 'left-7' : 'left-1'}`}></div>
                </button>
            </div>

            {/* Animation Toggle */}
            <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${settings.animationsEnabled ? 'bg-purple-900/40 text-purple-400' : 'bg-slate-700 text-slate-400'}`}>
                        {settings.animationsEnabled ? <Zap size={20}/> : <ZapOff size={20}/>}
                    </div>
                    <div>
                        <div className="text-sm font-bold text-white">{t.animations}</div>
                        <div className="text-xs text-slate-500">Smooth Transitions</div>
                    </div>
                </div>
                <button 
                    onClick={() => setSettings({...settings, animationsEnabled: !settings.animationsEnabled})}
                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.animationsEnabled ? 'bg-purple-600' : 'bg-slate-700'}`}
                >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.animationsEnabled ? 'left-7' : 'left-1'}`}></div>
                </button>
            </div>

            {/* Stake Setting */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{t.stake}</label>
                <input 
                    type="number" 
                    value={settings.defaultStake}
                    onChange={(e) => setSettings({...settings, defaultStake: parseInt(e.target.value) || 10})}
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>

            <div className="pt-4 border-t border-slate-800 flex gap-3">
                <button 
                    onClick={onClose}
                    className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2"
                >
                    <Save size={18} /> {t.save}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
