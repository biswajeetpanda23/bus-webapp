import React from 'react';
import { X, Sliders, Music, Gauge, CloudRain, Volume2, Megaphone, VolumeX } from 'lucide-react';
import { AudioMixerState } from '../types';

interface AudioMixerModalProps {
  isOpen: boolean;
  onClose: () => void;
  mixerState: AudioMixerState;
  onUpdateMixer: (key: keyof AudioMixerState, value: number | boolean) => void;
  onTriggerHorn: () => void;
}

export const AudioMixerModal: React.FC<AudioMixerModalProps> = ({
  isOpen,
  onClose,
  mixerState,
  onUpdateMixer,
  onTriggerHorn,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md transition-all">
      <div className="relative w-full max-w-md glass-panel rounded-3xl p-6 text-white border border-white/20 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-sky-500/20 text-sky-400">
              <Sliders className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-odia text-xl font-bold text-sky-200">⚙ ଆବଶ୍ୟକୀୟ ଶବ୍ଦ ମିକ୍ସର୍</h3>
              <p className="text-xs text-zinc-400 font-light">
                Ambient Sound & Music Audio Mixer
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Audio Mixer Modal"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* MIXER SLIDERS */}
        <div className="space-y-4">
          {/* MUSIC VOLUME */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="flex items-center gap-2 text-amber-300 font-odia">
                <Music className="w-3.5 h-3.5" /> 🎵 ଗୀତ (Music Volume)
              </span>
              <span className="font-mono text-zinc-400">
                {Math.round(mixerState.musicVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={mixerState.musicVolume}
              onChange={(e) => onUpdateMixer('musicVolume', parseFloat(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
          </div>

          {/* ENGINE HUM */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="flex items-center gap-2 text-zinc-200 font-odia">
                <Gauge className="w-3.5 h-3.5 text-zinc-400" /> 🚌 ଇଞ୍ଜିନ୍ (Engine Sound)
              </span>
              <span className="font-mono text-zinc-400">
                {Math.round(mixerState.engineVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={mixerState.engineVolume}
              onChange={(e) => onUpdateMixer('engineVolume', parseFloat(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-zinc-400"
            />
          </div>

          {/* ROAD NOISE */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="flex items-center gap-2 text-sky-300 font-odia">
                <Volume2 className="w-3.5 h-3.5" /> 🛣 ରାସ୍ତା ଶବ୍ଦ (Road Noise)
              </span>
              <span className="font-mono text-zinc-400">
                {Math.round(mixerState.roadVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={mixerState.roadVolume}
              onChange={(e) => onUpdateMixer('roadVolume', parseFloat(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-sky-400"
            />
          </div>

          {/* CONDUCTOR VOICE */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="flex items-center gap-2 text-emerald-300 font-odia">
                <Megaphone className="w-3.5 h-3.5" /> 🎫 କଣ୍ଡକ୍ଟର (Conductor Voice)
              </span>
              <span className="font-mono text-zinc-400">
                {Math.round(mixerState.conductorVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={mixerState.conductorVolume}
              onChange={(e) => onUpdateMixer('conductorVolume', parseFloat(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />
          </div>

          {/* RAIN SOUND */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="flex items-center gap-2 text-blue-300 font-odia">
                <CloudRain className="w-3.5 h-3.5" /> 🌧 ବର୍ଷା ଶବ୍ଦ (Rain Sound)
              </span>
              <span className="font-mono text-zinc-400">
                {Math.round(mixerState.rainVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={mixerState.rainVolume}
              onChange={(e) => onUpdateMixer('rainVolume', parseFloat(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-400"
            />
          </div>
        </div>

        {/* HORN INTERACTIVE BUTTON */}
        <div className="pt-4 border-t border-white/10 mt-5 flex items-center justify-between">
          <button
            onClick={onTriggerHorn}
            className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm tracking-wide transition-all shadow-lg active:scale-95 cursor-pointer font-odia flex items-center justify-center gap-2"
          >
            <Volume2 className="w-4 h-4" />
            <span>🎺 HORN HONK (ହର୍ନ ବଜାନ୍ତୁ!)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
