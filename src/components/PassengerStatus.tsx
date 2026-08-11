import React from 'react';
import { Users } from 'lucide-react';

interface PassengerStatusProps {
  count: number;
}

// Helper to convert western digits to Odia digits
const toOdiaDigits = (num: number): string => {
  const odiaDigits = ['୦', '୧', '୨', '୩', '୪', '୫', '୬', '୭', '୮', '୯'];
  return num
    .toString()
    .split('')
    .map((d) => odiaDigits[parseInt(d, 10)] || d)
    .join('');
};

export const PassengerStatus: React.FC<PassengerStatusProps> = ({ count }) => {
  return (
    <div className="fixed top-2.5 right-2.5 sm:top-3 sm:right-4 md:top-4 md:right-6 z-40 pointer-events-auto">
      <div className="flex items-center gap-2 px-2.5 py-1.5 md:px-3.5 md:py-2 rounded-xl md:rounded-2xl bg-black/80 backdrop-blur-xl border border-white/20 shadow-2xl">
        <div className="relative flex items-center justify-center">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-emerald-400 animate-ping absolute inset-0 opacity-75" />
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-emerald-500 relative" />
        </div>
        <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400" />
        <div className="text-left leading-tight">
          <div className="text-[11px] md:text-xs font-bold text-white tracking-wide font-odia">
            {toOdiaDigits(count)} ({count})
          </div>
          <div className="text-[9px] md:text-[10px] text-emerald-400 font-mono font-semibold tracking-wider uppercase">
            ONBOARD
          </div>
        </div>
      </div>
    </div>
  );
};
