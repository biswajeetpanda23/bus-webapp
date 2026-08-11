import React from 'react';
import { Bus, Play, Sparkles } from 'lucide-react';

interface StartJourneyOverlayProps {
  onStart: () => void;
}

export const StartJourneyOverlay: React.FC<StartJourneyOverlayProps> = ({ onStart }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-2xl transition-all duration-700">
      {/* Background radial glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-md w-full glass-panel rounded-3xl p-8 sm:p-10 text-center border border-amber-500/30 shadow-[0_0_80px_rgba(245,158,11,0.2)] animate-in fade-in zoom-in-95 duration-500">
        {/* BUS ICON GRAPHIC */}
        <div className="mx-auto w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-amber-500 to-amber-300 p-0.5 shadow-2xl mb-6">
          <div className="w-full h-full rounded-[22px] bg-zinc-950 flex items-center justify-center text-amber-400">
            <Bus className="w-10 h-10 sm:w-12 sm:h-12 animate-bounce" />
          </div>
        </div>

        {/* TITLE & ODIA TAGLINE */}
        <h1 className="font-odia text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          ଓଡ଼ିଆ ବସ୍ ଯାତ୍ରା
        </h1>
        <p className="text-sm sm:text-base font-semibold text-amber-300/90 font-odia mb-1">
          ODIA BUS RADIO
        </p>
        <p className="text-xs text-zinc-400 font-light font-odia mb-8">
          ଆପଣଙ୍କ ସିଟ୍ ପ୍ରସ୍ତୁତ • Your Seat Is Ready
        </p>

        {/* START JOURNEY BUTTON */}
        <button
          onClick={onStart}
          aria-label="Start Bus Journey"
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-zinc-950 font-extrabold text-base sm:text-lg tracking-wider shadow-[0_10px_30px_rgba(245,158,11,0.4)] hover:shadow-[0_15px_40px_rgba(245,158,11,0.6)] transform hover:scale-[1.02] active:scale-98 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer font-odia"
        >
          <Play className="w-5 h-5 fill-current text-zinc-950" />
          <span>START JOURNEY • ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ</span>
        </button>

        {/* FOOTER NOTE */}
        <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-zinc-500 font-light">
          <Sparkles className="w-3.5 h-3.5 text-amber-400/60" />
          <span>Clicking starts ambient bus sounds, music & conductor voice</span>
        </div>
      </div>
    </div>
  );
};
