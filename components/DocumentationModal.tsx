
import React, { useState } from 'react';
import { X, Book, FileText, History, ChevronRight, HelpCircle, Layers, Cpu, Calculator, Calendar } from 'lucide-react';

interface DocumentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: any;
}

const DocumentationModal: React.FC<DocumentationModalProps> = ({ isOpen, onClose, t }) => {
  const [activeTab, setActiveTab] = useState<'manual' | 'wiki' | 'changelog'>('manual');

  if (!isOpen) return null;

  const text = t.docs;
  const manual = t.manual_content; // Array of sections
  const wiki = t.wiki_content; // Array of categories
  const changelog = t.changelog_list; // Now an array of version objects

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900/90 border border-slate-700 w-full max-w-4xl h-[85vh] rounded-3xl shadow-2xl flex flex-col relative overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950/50 backdrop-blur">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Book className="text-emerald-500" size={28} />
            {text.title}
          </h2>
          <button onClick={onClose} className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-all">
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-900/50">
          <button 
            onClick={() => setActiveTab('manual')}
            className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${activeTab === 'manual' ? 'text-emerald-400 border-emerald-400 bg-emerald-900/10' : 'text-slate-400 border-transparent hover:text-slate-200'}`}
          >
            <Layers size={18} /> {text.manual}
          </button>
          <button 
            onClick={() => setActiveTab('wiki')}
            className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${activeTab === 'wiki' ? 'text-blue-400 border-blue-400 bg-blue-900/10' : 'text-slate-400 border-transparent hover:text-slate-200'}`}
          >
            <Calculator size={18} /> {text.wiki}
          </button>
          <button 
            onClick={() => setActiveTab('changelog')}
            className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${activeTab === 'changelog' ? 'text-purple-400 border-purple-400 bg-purple-900/10' : 'text-slate-400 border-transparent hover:text-slate-200'}`}
          >
            <History size={18} /> {text.changelog}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-900 text-slate-300 space-y-8 custom-scrollbar relative">
          
          {/* Decorative background blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

          {activeTab === 'manual' && (
            <div className="space-y-8 relative z-10">
              {manual.map((section: any, idx: number) => (
                  <div key={idx} className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                        <span className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-black text-sm font-bold">{idx + 1}</span> 
                        {section.title}
                    </h3>
                    <p className="leading-relaxed text-slate-400 mb-4">{section.content}</p>
                    <ul className="space-y-3">
                        {section.steps.map((step: string, sIdx: number) => (
                            <li key={sIdx} className="flex items-start gap-3 bg-slate-900/50 p-3 rounded-lg border border-slate-700/30">
                                <div className="mt-1 min-w-[6px] h-1.5 rounded-full bg-emerald-400"></div>
                                <span className="text-sm text-slate-300">{step}</span>
                            </li>
                        ))}
                    </ul>
                  </div>
              ))}
            </div>
          )}

          {activeTab === 'wiki' && (
            <div className="space-y-8 relative z-10">
              {wiki.map((category: any, idx: number) => (
                  <section key={idx} className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50">
                    <h3 className="text-xl font-bold text-blue-400 mb-6 flex items-center gap-2 border-b border-slate-700 pb-2">
                        <Cpu size={20} /> {category.category}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {category.items.map((item: any, iIdx: number) => (
                            <div key={iIdx} className="bg-slate-900/80 p-4 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors">
                                <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                                    <HelpCircle size={14} className="text-slate-500" />
                                    {item.term}
                                </h4>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    {item.def}
                                </p>
                            </div>
                        ))}
                    </div>
                  </section>
              ))}
            </div>
          )}

          {activeTab === 'changelog' && (
            <div className="space-y-8 relative z-10 max-w-3xl mx-auto pl-4">
               {/* Timeline Line */}
               <div className="absolute left-[39px] top-0 bottom-0 w-0.5 bg-slate-800"></div>

               {changelog.map((log: any, idx: number) => (
                   <div key={idx} className="relative pl-10 group">
                       {/* Timeline Dot */}
                       <div className={`
                           absolute left-[-6px] top-5 w-4 h-4 rounded-full border-4 border-slate-900 z-10 transition-all duration-300
                           ${idx === 0 ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.6)] scale-110' : 'bg-slate-600 group-hover:bg-purple-500'}
                       `}></div>

                       <div className={`bg-slate-800/50 p-6 rounded-2xl border transition-all ${idx === 0 ? 'border-emerald-500/30 bg-emerald-900/10' : 'border-slate-700/50 group-hover:border-slate-600'}`}>
                           <div className="flex justify-between items-start mb-4">
                               <div>
                                   <div className={`text-2xl font-bold font-mono ${idx === 0 ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                                       {log.version}
                                   </div>
                                   <div className="text-sm font-medium text-slate-300">{log.title}</div>
                               </div>
                               <div className="flex items-center gap-2 text-xs font-mono text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                                   <Calendar size={12} /> {log.date}
                               </div>
                           </div>

                           <ul className="space-y-2">
                               {log.changes.map((change: string, cIdx: number) => (
                                   <li key={cIdx} className="flex items-start gap-3">
                                       <ChevronRight size={16} className={`mt-1 shrink-0 ${idx === 0 ? 'text-emerald-500' : 'text-slate-600 group-hover:text-purple-400'}`} />
                                       <span className={`text-sm ${idx === 0 ? 'text-slate-200' : 'text-slate-400'}`}>
                                           {change}
                                       </span>
                                   </li>
                               ))}
                           </ul>
                       </div>
                   </div>
               ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentationModal;
