
import React, { ReactNode } from 'react';

interface TooltipProps {
  children: ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

const Tooltip: React.FC<TooltipProps> = ({ children, content, position = 'top' }) => {
  if (!content) return <>{children}</>;

  return (
    <div className="group relative flex items-center justify-center">
      {children}
      <div className={`
        absolute z-50 px-2 py-1 text-[10px] font-bold text-white bg-slate-900 border border-slate-700 rounded shadow-lg 
        opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap
        ${position === 'top' ? 'bottom-full mb-2' : ''}
        ${position === 'bottom' ? 'top-full mt-2' : ''}
        ${position === 'left' ? 'right-full mr-2' : ''}
        ${position === 'right' ? 'left-full ml-2' : ''}
      `}>
        {content}
        {/* Arrow */}
        <div className={`
            absolute w-2 h-2 bg-slate-900 border-slate-700 transform rotate-45
            ${position === 'top' ? 'bottom-[-4px] left-1/2 -translate-x-1/2 border-b border-r' : ''}
            ${position === 'bottom' ? 'top-[-4px] left-1/2 -translate-x-1/2 border-t border-l' : ''}
            ${position === 'left' ? 'right-[-4px] top-1/2 -translate-y-1/2 border-t border-r' : ''}
            ${position === 'right' ? 'left-[-4px] top-1/2 -translate-y-1/2 border-b border-l' : ''}
        `}></div>
      </div>
    </div>
  );
};

export default Tooltip;
