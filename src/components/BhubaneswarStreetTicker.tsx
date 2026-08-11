import React, { useState, useEffect } from 'react';
import {
  Navigation,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Volume2,
  Info,
  Activity,
  Compass,
  Building2,
  Eye,
  Gauge,
  Sparkles,
  X,
  Play,
  Pause,
} from 'lucide-react';
import { BHUBANESWAR_LANDMARKS } from '../data/songs';

interface BhubaneswarStreetTickerProps {
  currentIndex: number;
  onNextLandmark: () => void;
  onPrevLandmark?: () => void;
  onAnnounceLandmark: (callout: string) => void;
  seasonName: string;
  isEngineRunning?: boolean;
  busSpeedKmH?: number;
}

export const BhubaneswarStreetTicker: React.FC<BhubaneswarStreetTickerProps> = ({
  currentIndex,
  onNextLandmark,
  onPrevLandmark,
  onAnnounceLandmark,
  seasonName,
  isEngineRunning = true,
  busSpeedKmH = 52,
}) => {
  const [showIntel, setShowIntel] = useState(false);
  const [showParallaxBar, setShowParallaxBar] = useState(true);
  const [drivingSpeedMultiplier, setDrivingSpeedMultiplier] = useState(1);
  const [isDriving, setIsDriving] = useState(isEngineRunning);
  const [autoCycleProgress, setAutoCycleProgress] = useState(0);

  const totalLandmarks = BHUBANESWAR_LANDMARKS.length;
  const safeIndex = (currentIndex % totalLandmarks + totalLandmarks) % totalLandmarks;
  const currentLandmark = BHUBANESWAR_LANDMARKS[safeIndex];

  // Calculate route progress percentage
  const routeProgressPercent = Math.round(((safeIndex + 1) / totalLandmarks) * 100);

  // Sync engine running state
  useEffect(() => {
    setIsDriving(isEngineRunning);
  }, [isEngineRunning]);

  // Reset auto-cycle progress bar when landmark changes
  useEffect(() => {
    setAutoCycleProgress(0);
  }, [safeIndex]);

  // AUTO-CYCLE LANDMARKS BASED ON busSpeedKmH
  useEffect(() => {
    if (!isDriving || busSpeedKmH <= 0) return;

    // Transition duration scales with speed: faster speed = shorter duration per stop
    // e.g. at 50 km/h -> 8 seconds per landmark
    const targetIntervalMs = Math.max(3500, Math.min(18000, (400 / Math.max(10, busSpeedKmH * drivingSpeedMultiplier)) * 1000));
    const stepMs = 100;

    const interval = setInterval(() => {
      let triggerNext = false;
      setAutoCycleProgress((prev) => {
        const next = prev + (stepMs / targetIntervalMs) * 100;
        if (next >= 100) {
          triggerNext = true;
          return 0;
        }
        return next;
      });

      if (triggerNext) {
        setTimeout(onNextLandmark, 0);
      }
    }, stepMs);

    return () => clearInterval(interval);
  }, [isDriving, busSpeedKmH, drivingSpeedMultiplier, onNextLandmark, safeIndex]);

  // Framer Motion Parallax Speed Scaling Factors
  const currentKmH = busSpeedKmH * drivingSpeedMultiplier;
  const speedFactor = Math.max(0.1, currentKmH / 50);

  return (
    <div className="fixed top-16 left-2 sm:left-4 md:top-20 md:left-6 z-20 max-w-[94vw] sm:max-w-md animate-in fade-in slide-in-from-left-4 duration-300 pointer-events-auto">
      {/* MAIN COMPACT SMART CITY TICKER HUD CARD */}
      <div className="bg-black/85 backdrop-blur-2xl border border-amber-500/40 rounded-2xl text-white shadow-2xl overflow-hidden transition-all duration-300">
        
        {/* TOP STATUS HEADER WITH STOP CODE & DISTANCE BAR */}
        <div className="px-3.5 py-2 bg-gradient-to-r from-amber-950/70 via-zinc-900/90 to-emerald-950/70 border-b border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-[10px] font-mono font-bold text-amber-300 flex items-center gap-1 flex-shrink-0">
              <MapPin className="w-3 h-3 text-amber-400 animate-bounce" />
              {currentLandmark.stopCode}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[9px] font-mono font-semibold text-emerald-300 truncate">
              {currentLandmark.category}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-[10px] font-mono text-zinc-300 font-bold flex items-center gap-1">
              <Compass className="w-3 h-3 text-cyan-400" />
              {currentLandmark.distanceKm} KM / 28.2 KM
            </span>
            <button
              onClick={() => setShowParallaxBar(!showParallaxBar)}
              title="Toggle Framer Motion Parallax View"
              className={`p-1 rounded-lg border text-[10px] font-mono transition-all cursor-pointer ${
                showParallaxBar
                  ? 'bg-amber-500/20 border-amber-400/40 text-amber-300'
                  : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* PARALLAX STREET SCENERY VIEWPORT */}
        {showParallaxBar && (
          <div className="relative w-full h-[88px] bg-slate-950 border-b border-white/10 overflow-hidden select-none">
            {/* SKY & ATMOSPHERE BACKDROP */}
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950" />

            {/* LAYER 1: FAR HORIZON SILHOUETTES (Temples, Stupas, Caves, Towers) */}
            <div
              className={`absolute bottom-6 left-0 flex items-end gap-16 whitespace-nowrap opacity-40 pointer-events-none animate-parallax-far ${
                !isDriving ? 'animation-paused' : ''
              }`}
              style={{
                '--parallax-dur-far': `${24 / speedFactor}s`,
              } as React.CSSProperties}
            >
              {[0, 1, 2, 3].map((setKey) => (
                <div key={setKey} className="flex items-end gap-12 flex-shrink-0">
                  {/* Lingaraj Temple Deula Spires */}
                  <div className="flex flex-col items-center">
                    <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[38px] border-b-amber-400/40" />
                    <div className="w-8 h-3 bg-amber-500/30 rounded-t-sm" />
                  </div>

                  {/* Dhauli Peace Pagoda Stupa */}
                  <div className="flex flex-col items-center">
                    <div className="w-9 h-7 bg-amber-100/30 rounded-t-full border-t border-amber-200/40" />
                    <div className="w-12 h-2 bg-amber-200/20" />
                  </div>

                  {/* Khandagiri Rock Cave Arches */}
                  <div className="w-16 h-8 bg-orange-950/60 rounded-t-xl border-t border-orange-500/30 flex justify-around items-end pb-0.5">
                    <div className="w-3 h-4 bg-slate-950 rounded-t-md" />
                    <div className="w-3 h-4 bg-slate-950 rounded-t-md" />
                  </div>

                  {/* Kalinga Stadium Lights */}
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-2 bg-cyan-300/60 rounded-full shadow-[0_0_8px_rgba(103,232,249,0.8)]" />
                    <div className="w-1 h-9 bg-slate-600" />
                  </div>

                  {/* IT Park Glass Tower */}
                  <div className="w-10 h-11 bg-blue-900/40 border border-blue-400/30 rounded-t-sm" />
                </div>
              ))}
            </div>

            {/* LAYER 2: MIDGROUND ROADSIDE TREES, STREETLAMPS, & DIRECTION SIGNS */}
            <div
              className={`absolute bottom-4 left-0 flex items-end gap-12 whitespace-nowrap pointer-events-none animate-parallax-mid ${
                !isDriving ? 'animation-paused' : ''
              }`}
              style={{
                '--parallax-dur-mid': `${9 / speedFactor}s`,
              } as React.CSSProperties}
            >
              {[0, 1, 2, 3].map((setKey) => (
                <div key={setKey} className="flex items-end gap-16 flex-shrink-0">
                  {/* Banyan / Gulmohar Tree */}
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-emerald-700/60 rounded-full border border-emerald-500/30 shadow-md" />
                    <div className="w-2 h-4 bg-amber-950" />
                  </div>

                  {/* Smart Street Lamp */}
                  <div className="relative flex flex-col items-start">
                    <div className="w-4 h-1 bg-amber-300 rounded-full shadow-[0_0_10px_rgba(252,211,77,0.9)]" />
                    <div className="w-1.5 h-7 bg-slate-500 rounded-t-sm" />
                  </div>

                  {/* Directional Highway Signboard */}
                  <div className="flex flex-col items-center">
                    <div className="px-2 py-0.5 bg-emerald-800 border border-emerald-400 rounded text-[8px] font-mono font-bold text-emerald-100 shadow-md">
                      📍 {currentLandmark.nameEnglish.slice(0, 16)}
                    </div>
                    <div className="w-1 h-4 bg-slate-600" />
                  </div>
                </div>
              ))}
            </div>

            {/* LAYER 3: FOREGROUND HIGHWAY ASPHALT & DASHED LANE DIVIDERS */}
            <div className="absolute bottom-0 inset-x-0 h-5 bg-slate-900 border-t border-slate-700/80 flex items-center overflow-hidden">
              <div
                className={`w-[200%] flex gap-8 border-t-2 border-dashed border-amber-400/80 animate-parallax-fore ${
                  !isDriving ? 'animation-paused' : ''
                }`}
                style={{
                  '--parallax-dur-fore': `${0.8 / speedFactor}s`,
                } as React.CSSProperties}
              />
            </div>

            {/* LAYER 4: OVERHEAD SMART CITY LED GANTRY ARCHWAY */}
            <div
              className={`absolute top-2 left-0 pointer-events-none z-10 animate-gantry-flyover ${
                !isDriving ? 'animation-paused' : ''
              }`}
              style={{
                '--gantry-dur': `${10 / speedFactor}s`,
              } as React.CSSProperties}
            >
              <div className="flex items-center gap-2 bg-gradient-to-r from-blue-900/90 via-indigo-900/90 to-purple-900/90 px-3 py-1 rounded-lg border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)] backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-cyan-200 uppercase tracking-wide">
                  SMART CITY LED GANTRY: {currentLandmark.stopCode} · {currentLandmark.nameOdia}
                </span>
              </div>
            </div>

            {/* TOP HUD OVERLAY CONTROLS */}
            <div className="absolute top-1.5 right-2 flex items-center gap-1.5 z-20 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/15 shadow-lg">
              <button
                onClick={() => setIsDriving(!isDriving)}
                className="text-[10px] font-mono text-amber-300 flex items-center gap-1 hover:text-white cursor-pointer"
                title={isDriving ? 'Pause Drive & Timer' : 'Resume Drive & Timer'}
              >
                {isDriving ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
                <span className="font-bold">{isDriving ? 'DRIVING' : 'PARKED'}</span>
              </button>
              <span className="text-zinc-600">|</span>
              <button
                onClick={() => setDrivingSpeedMultiplier((p) => (p >= 2 ? 0.5 : p + 0.5))}
                className="text-[10px] font-mono text-cyan-300 hover:text-cyan-200 cursor-pointer flex items-center gap-0.5 font-bold"
                title="Change Speed Multiplier"
              >
                <Gauge className="w-3 h-3 text-cyan-400" />
                <span>{Math.round(currentKmH)} km/h</span>
              </button>
            </div>

            {/* BOTTOM AUTO-CYCLE TIMER PROGRESS OVERLAY */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 transition-all duration-100 ease-linear"
                style={{ width: `${autoCycleProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* LANDMARK IDENTIFICATION MAIN CONTENT BODY */}
        <div className="p-3.5 space-y-2.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-amber-300 uppercase flex items-center gap-1">
                  <Navigation className="w-3 h-3 text-emerald-400 animate-spin" />
                  {currentLandmark.zone}
                </span>
              </div>

              <h4 className="text-base sm:text-lg font-bold font-odia text-white truncate leading-tight mt-0.5">
                📍 {currentLandmark.nameOdia}
              </h4>

              <p className="text-xs text-zinc-300 font-mono truncate font-medium">
                {currentLandmark.nameEnglish}
              </p>

              <div className="flex items-center gap-2 mt-1 text-[11px] text-zinc-400 font-mono">
                <span className="truncate">{currentLandmark.roadName}</span>
                <span className="text-zinc-600">•</span>
                <span className="text-emerald-400 flex-shrink-0">{currentLandmark.trafficStatus}</span>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex items-center gap-1.5 flex-shrink-0 pt-1">
              <button
                onClick={() => onAnnounceLandmark(currentLandmark.conductorCall)}
                title="Announce Conductor Call"
                className="p-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-300 hover:text-emerald-200 transition-all cursor-pointer shadow-lg active:scale-95 flex items-center gap-1"
              >
                <Volume2 className="w-4 h-4" />
                <span className="hidden xs:inline text-[10px] font-bold font-mono">CALL</span>
              </button>

              <button
                onClick={() => setShowIntel(!showIntel)}
                title="Toggle Landmark Intel Details"
                className={`p-2.5 rounded-xl border transition-all cursor-pointer shadow-lg active:scale-95 ${
                  showIntel
                    ? 'bg-amber-500/30 border-amber-400 text-amber-200'
                    : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                }`}
              >
                <Info className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ROUTE PROGRESS STEP INDICATOR */}
          <div className="space-y-1 pt-1">
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <span className="flex items-center gap-1">
                <Activity className="w-3 h-3 text-amber-400" />
                STOP {safeIndex + 1} OF {totalLandmarks}
              </span>
              <span className="text-amber-300 font-bold">{routeProgressPercent}% COMPLETE</span>
            </div>

            <div className="relative w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-emerald-400 to-cyan-400 transition-all duration-500 rounded-full"
                style={{ width: `${routeProgressPercent}%` }}
              />
            </div>
          </div>

          {/* NEXT / PREVIOUS LANDMARK STEP CONTROLS */}
          <div className="flex items-center justify-between pt-1 border-t border-white/10">
            <button
              onClick={() => onPrevLandmark && onPrevLandmark()}
              disabled={!onPrevLandmark}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white disabled:opacity-40 transition-all flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>PREV</span>
            </button>

            <span className="text-[10px] font-mono text-zinc-400 truncate max-w-[140px]">
              {currentLandmark.imageTag}
            </span>

            <button
              onClick={onNextLandmark}
              className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-xs font-mono font-bold text-amber-300 hover:text-amber-200 transition-all flex items-center gap-1 cursor-pointer shadow-md active:scale-95"
            >
              <span>NEXT STOP</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* EXPANDABLE DETAILED LANDMARK INTEL DRAWER */}
        {showIntel && (
          <div className="p-4 bg-zinc-950/95 border-t border-amber-500/30 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h5 className="text-xs font-bold font-mono text-amber-300 uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                SMART CITY LANDMARK INTEL
              </h5>
              <button
                onClick={() => setShowIntel(false)}
                className="text-zinc-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* HISTORICAL SIGNIFICANCE & ARCHITECTURAL FEATURES */}
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <p className="text-amber-200/90 font-medium leading-relaxed">
                  💡 {currentLandmark.historicalFact}
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-500/20 flex items-start gap-2">
                <Building2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono font-bold text-cyan-300 uppercase block">
                    Architectural Highlight
                  </span>
                  <p className="text-zinc-200 font-mono text-[11px]">
                    {currentLandmark.architecturalFeature}
                  </p>
                </div>
              </div>
            </div>

            {/* NEARBY HIGHLIGHTS CHIPS */}
            <div>
              <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase block mb-1.5">
                📍 Nearby Landmarks & Key Attractions:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentLandmark.nearbyHighlights.map((spot, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded-md bg-amber-500/10 border border-amber-400/20 text-[11px] font-mono text-amber-200"
                  >
                    • {spot}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
