import React from 'react';
import { Ticket } from 'lucide-react';

interface LeftTicketButtonProps {
  onOpenTicket: () => void;
}

export const LeftTicketButton: React.FC<LeftTicketButtonProps> = ({ onOpenTicket }) => {
  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 pointer-events-auto">
      <button
        onClick={onOpenTicket}
        aria-label="Open Bus Ticket Booking"
        className="flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-amber-500/20 hover:bg-amber-500/35 backdrop-blur-2xl border border-amber-400/30 text-amber-200 hover:text-amber-100 font-semibold text-xs sm:text-sm tracking-wider shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer group"
      >
        <Ticket className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform duration-300" />
        <span className="font-bold tracking-wide font-odia">🎟 ଟିକେଟ୍</span>
      </button>
    </div>
  );
};
