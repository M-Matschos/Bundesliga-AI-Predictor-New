
import React, { useState } from 'react';
import { X, Copy, Share2, Check } from 'lucide-react';

interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  text: string;
  t: any;
}

const SocialShareModal: React.FC<SocialShareModalProps> = ({ isOpen, onClose, text, t }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl relative">
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
            <X size={24} />
        </button>

        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <Share2 className="text-blue-400" /> {t.title}
        </h3>
        <p className="text-slate-400 text-sm mb-4">{t.desc}</p>

        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-slate-300 text-sm font-mono whitespace-pre-wrap mb-4">
            {text}
        </div>

        <button 
            onClick={handleCopy}
            className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${copied ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'}`}
        >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? t.copied : t.copy}
        </button>
      </div>
    </div>
  );
};

export default SocialShareModal;
