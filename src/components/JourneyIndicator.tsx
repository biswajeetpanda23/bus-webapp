import React from 'react';
import { MapPin, Navigation2, ChevronRight } from 'lucide-react';
import { JOURNEY_STOPS } from '../data/songs';

interface JourneyIndicatorProps {
  currentStopIndex: number;
  onNextStop: () => void;
}

export const JourneyIndicator: React.FC<JourneyIndicatorProps> = ({
  currentStopIndex,
  onNextStop,
}) => {
  const currentStop = JOURNEY_STOPS[currentStopIndex % JOURNEY_STOPS.length];
  const nextStop = JOURNEY_STOPS[(currentStopIndex + 1) % JOURNEY_STOPS.length];

  return (
    <div className="fixed top-20 right-4 sm:right-6 z-20 pointer-events-auto">
      <button
        onClick={onNextStop}
        title="Click to advance to next stop"
        className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-black/50 backdrop-blur-xl border border-white/12 text-white/90 hover:text-white hover:border-amber-400/40 transition-all duration-300 shadow-lg group cursor-pointer"
      >
        <div className="p-1.5 rounded-xl bg-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
          <MapPin className="w-3.5 h-3.5" />
        </div>
        <div className="text-left leading-tight">
          <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">
            📍 Next Stop / ପରବର୍ତ୍ତୀ ଷ୍ଟପ୍
          </div>
          <div className="text-xs font-bold text-amber-200 font-odia flex items-center gap-1">
            <span>{nextStop.nameOdia}</span>
            <ChevronRight className="w-3 h-3 text-amber-400 opacity-60 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </button>
    </div>
  );
};
