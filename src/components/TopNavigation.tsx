import React from 'react';
import { Sun, Snowflake, CloudRain, Sparkles, AppWindow, UserCheck, Armchair, Sliders } from 'lucide-react';
import { Season } from '../types';

interface TopNavigationProps {
  season: Season;
  onChangeSeason: (season: Season) => void;
  isAutoMode: boolean;
  onToggleAuto: () => void;
  isWindowOpen: boolean;
  onToggleWindow: () => void;
  onOpenConductor: () => void;
  onSelectLastSeat: () => void;
  onOpenAudioMixer: () => void;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({
  season,
  onChangeSeason,
  isAutoMode,
  onToggleAuto,
  isWindowOpen,
  onToggleWindow,
  onOpenConductor,
  onSelectLastSeat,
  onOpenAudioMixer,
}) => {
  return (
    <div className="fixed top-2.5 left-2.5 sm:left-4 md:top-4 md:left-1/2 md:-translate-x-1/2 z-30 max-w-[calc(100vw-120px)] md:max-w-[95vw] overflow-x-auto no-scrollbar py-0.5 md:py-1 px-1 md:px-2">
      <div className="flex items-center gap-2 sm:gap-3 bg-black/50 backdrop-blur-xl p-1.5 rounded-full border border-white/15 shadow-2xl">
        {/* SEASON SELECTOR GROUP */}
        <div className="flex items-center gap-1 bg-white/10 p-1 rounded-full border border-white/10">
          {/* SUMMER */}
          <button
            onClick={() => onChangeSeason('summer')}
            title="Summer Mode (ଖରାଦିନ)"
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              season === 'summer'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                : 'text-amber-200/80 hover:text-amber-200'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">SUMMER (ଖରା)</span>
          </button>

          {/* WINTER */}
          <button
            onClick={() => onChangeSeason('winter')}
            title="Winter Mode (ଶୀତଦିନ)"
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              season === 'winter'
                ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/30'
                : 'text-cyan-200/80 hover:text-cyan-200'
            }`}
          >
            <Snowflake className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">WINTER (ଶୀତ)</span>
          </button>

          {/* RAIN */}
          <button
            onClick={() => onChangeSeason('rain')}
            title="Monsoon / Rain Mode (ବର୍ଷା)"
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              season === 'rain'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'text-blue-200/80 hover:text-blue-200'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">RAIN (ବର୍ଷା)</span>
          </button>

          {/* CLEAR */}
          <button
            onClick={() => onChangeSeason('clear')}
            title="Clear Spring Skies (ନିର୍ମଳ)"
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              season === 'clear'
                ? 'bg-emerald-400 text-black shadow-lg shadow-emerald-400/30'
                : 'text-emerald-200/80 hover:text-emerald-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CLEAR</span>
          </button>
        </div>

        {/* AUTO MODE */}
        <button
          onClick={onToggleAuto}
          aria-label="Toggle Auto Journey Mode"
          className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
            isAutoMode
              ? 'glass-pill-active text-amber-300 border-amber-400/40'
              : 'glass-pill text-white/80 hover:text-white'
          }`}
        >
          <Sun className={`w-3.5 h-3.5 ${isAutoMode ? 'animate-spin text-amber-400' : ''}`} />
          <span>AUTO</span>
        </button>

        {/* WINDOW MODE */}
        <button
          onClick={onToggleWindow}
          aria-label="Toggle Window Open Mode"
          className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
            isWindowOpen
              ? 'glass-pill-active text-sky-300 border-sky-400/40'
              : 'glass-pill text-white/80 hover:text-white'
          }`}
        >
          <AppWindow className="w-3.5 h-3.5" />
          <span>WINDOW</span>
        </button>

        {/* CONDUCTOR */}
        <button
          onClick={onOpenConductor}
          aria-label="Open Conductor Announcements"
          className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold glass-pill text-emerald-300 hover:text-emerald-200 transition-all duration-300 cursor-pointer"
        >
          <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>CONDUCTOR</span>
        </button>

        {/* LAST SEAT */}
        <button
          onClick={onSelectLastSeat}
          aria-label="Check Last Seat Availability"
          className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold glass-pill text-purple-300 hover:text-purple-200 transition-all duration-300 cursor-pointer"
        >
          <Armchair className="w-3.5 h-3.5 text-purple-400" />
          <span className="hidden xs:inline">LAST SEAT</span>
        </button>

        {/* AUDIO MIXER SETTINGS */}
        <button
          onClick={onOpenAudioMixer}
          aria-label="Open Ambient Sound Mixer"
          className="flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold glass-pill text-white/80 hover:text-white transition-all duration-300 cursor-pointer"
          title="Sound Controls"
        >
          <Sliders className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

