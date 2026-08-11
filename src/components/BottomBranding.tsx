import React from 'react';

export const BottomBranding: React.FC = () => {
  return (
    <div className="fixed bottom-1 left-1/2 -translate-x-1/2 z-10 pointer-events-none text-center">
      <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-white/30 uppercase font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
        DEVELOPED FOR ODISHA • ODIA BUS RADIO
      </div>
    </div>
  );
};
