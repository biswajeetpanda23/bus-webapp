import React from 'react';
import { X, Volume2, UserCheck, Megaphone, Sparkles } from 'lucide-react';
import { CONDUCTOR_MESSAGES } from '../data/songs';
import { ConductorMessage } from '../types';

interface ConductorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onPlayConductor: (msg: ConductorMessage) => void;
  activeAnnouncement: string | null;
  isAutoMode: boolean;
  onToggleAutoMode: () => void;
}

export const ConductorDrawer: React.FC<ConductorDrawerProps> = ({
  isOpen,
  onClose,
  onPlayConductor,
  activeAnnouncement,
  isAutoMode,
  onToggleAutoMode,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md transition-all">
      <div className="relative w-full max-w-md glass-panel rounded-3xl p-6 text-white border border-white/20 shadow-2xl max-h-[85vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400">
              <Megaphone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-odia text-xl font-bold text-emerald-300">🎫 କଣ୍ଡକ୍ଟରଙ୍କ ଡାକ</h3>
              <p className="text-xs text-zinc-400 font-light">
                Bus Conductor Announcements & Calls
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Conductor Drawer"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ACTIVE ANNOUNCEMENT HIGHLIGHT BANNER */}
        {activeAnnouncement && (
          <div className="mb-4 p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-teal-500/30 border border-emerald-400/40 text-emerald-200 animate-pulse">
            <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider mb-1 text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Conductor Speaking Now</span>
            </div>
            <p className="text-base font-bold font-odia text-white">{activeAnnouncement}</p>
          </div>
        )}

        {/* MESSAGES LIST */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 custom-scrollbar">
          {CONDUCTOR_MESSAGES.map((msg) => {
            const isSpeaking = activeAnnouncement === msg.text;
            return (
              <div
                key={msg.id}
                onClick={() => onPlayConductor(msg)}
                className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  isSpeaking
                    ? 'bg-emerald-500/30 border-emerald-400 text-white shadow-lg'
                    : 'bg-white/5 border-white/10 hover:bg-white/15 text-zinc-200'
                }`}
              >
                <div className="min-w-0 flex-1 pr-2">
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 uppercase">
                    {msg.category}
                  </span>
                  <p className="text-sm font-semibold font-odia text-white mt-1">"{msg.text}"</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlayConductor(msg);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSpeaking
                      ? 'bg-emerald-400 text-zinc-950 shadow-md'
                      : 'bg-white/10 hover:bg-white/20 text-emerald-300'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>PLAY</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* AUTO CONDUCTOR TOGGLE BANNER */}
        <div className="pt-4 border-t border-white/10 mt-4 flex items-center justify-between">
          <div className="text-left">
            <div className="text-xs font-bold font-odia text-white">ଅଟୋ କଣ୍ଡକ୍ଟର (Auto Calls)</div>
            <div className="text-[10px] text-zinc-400">Random periodic conductor calls during journey</div>
          </div>
          <button
            onClick={onToggleAutoMode}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer font-odia ${
              isAutoMode
                ? 'bg-emerald-500 text-zinc-950 shadow-lg'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {isAutoMode ? 'ON (ଚାଲୁ)' : 'OFF (ବନ୍ଦ)'}
          </button>
        </div>
      </div>
    </div>
  );
};
