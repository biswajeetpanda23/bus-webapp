import React, { useRef } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  RotateCw,
  ListMusic,
  Volume2,
  VolumeX,
  Disc3,
} from 'lucide-react';
import { Song } from '../types';
import { DEFAULT_SONG_COVER } from '../data/songs';

interface MusicPlayerProps {
  currentSong: Song;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  onPlayPause: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onSeek: (time: number) => void;
  onRewind10: () => void;
  onForward10: () => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onOpenPlaylist: () => void;
  onPlayHorn?: () => void;
}

const formatTime = (seconds: number): string => {
  if (isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  currentSong,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  onPlayPause,
  onPrevTrack,
  onNextTrack,
  onSeek,
  onRewind10,
  onForward10,
  onVolumeChange,
  onToggleMute,
  onOpenPlaylist,
  onPlayHorn,
}) => {
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || duration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(percentage * duration);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92vw] sm:w-[85vw] md:w-[70vw] lg:w-[60vw] max-w-4xl pointer-events-auto">
      <div className="glass-card-player rounded-3xl p-4 sm:p-5 text-white transition-all duration-300">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* LEFT: ALBUM ART & METADATA */}
          <div className="flex items-center gap-3.5 w-full sm:w-auto min-w-0">
            <div className="relative group flex-shrink-0">
              <img
                src={currentSong.cover || DEFAULT_SONG_COVER}
                alt={currentSong.title}
                referrerPolicy="no-referrer"
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover shadow-2xl border border-white/20 transition-all duration-500 ${
                  isPlaying ? 'ring-2 ring-amber-400/50 shadow-amber-500/20' : ''
                }`}
              />
              <div className="absolute inset-0 rounded-2xl bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Disc3 className={`w-6 h-6 text-white ${isPlaying ? 'animate-spin' : ''}`} />
              </div>
            </div>

            <div className="min-w-0 flex-1 text-left">
              {/* Radio Playing Status */}
              <div className="flex items-center gap-2 mb-0.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                  }`}
                />
                <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase font-mono">
                  {currentSong.isSpotify ? 'SPOTIFY PLAYLIST' : isPlaying ? 'RADIO PLAYING' : 'RADIO PAUSED'}
                </span>
                {currentSong.isSpotify && (
                  <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold border border-emerald-500/40">
                    LIVE STREAM
                  </span>
                )}
              </div>

              {/* Song Title */}
              <h4 className="text-sm sm:text-base font-bold text-white truncate tracking-wide font-odia">
                {currentSong.title}
              </h4>

              {/* Artist Name */}
              <p className="text-xs text-zinc-400 truncate font-light font-odia">
                {currentSong.artist}
              </p>

              {/* Subtle Frequency Waveform Equalizer */}
              {isPlaying && (
                <div className="flex items-end gap-1 h-3.5 mt-1.5 opacity-80">
                  <span className="w-1 bg-amber-400 rounded-full animate-eq-1" />
                  <span className="w-1 bg-amber-400 rounded-full animate-eq-2" />
                  <span className="w-1 bg-amber-400 rounded-full animate-eq-3" />
                  <span className="w-1 bg-amber-400 rounded-full animate-eq-4" />
                  <span className="w-1 bg-amber-400 rounded-full animate-eq-5" />
                </div>
              )}
            </div>
          </div>

          {/* CENTER/RIGHT CONTROLS */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 w-full sm:w-auto">
            {/* REWIND 10s */}
            <button
              onClick={onRewind10}
              aria-label="Rewind 10 seconds"
              className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer flex flex-col items-center group"
              title="Rewind 10s"
            >
              <RotateCcw className="w-4 h-4 group-hover:-rotate-45 transition-transform" />
              <span className="text-[9px] font-mono font-bold text-zinc-400">10s</span>
            </button>

            {/* PREVIOUS TRACK */}
            <button
              onClick={onPrevTrack}
              aria-label="Previous Track"
              className="p-2.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>

            {/* LARGE CIRCULAR PLAY/PAUSE BUTTON */}
            <button
              onClick={onPlayPause}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer group"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 fill-current text-black" />
              ) : (
                <Play className="w-6 h-6 fill-current text-black ml-0.5" />
              )}
            </button>

            {/* NEXT TRACK */}
            <button
              onClick={onNextTrack}
              aria-label="Next Track"
              className="p-2.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>

            {/* FORWARD 10s */}
            <button
              onClick={onForward10}
              aria-label="Forward 10 seconds"
              className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer flex flex-col items-center group"
              title="Forward 10s"
            >
              <RotateCw className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              <span className="text-[9px] font-mono font-bold text-zinc-400">10s</span>
            </button>

            {/* HORN BUTTON */}
            {onPlayHorn && (
              <button
                onClick={onPlayHorn}
                aria-label="Blow Bus Horn"
                className="px-2.5 py-1.5 sm:px-3 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 font-bold text-xs transition-all cursor-pointer flex items-center gap-1 shadow-lg active:scale-95"
                title="Blow Horn (ହର୍ନ୍)"
              >
                <span>🎺</span>
                <span className="hidden xs:inline font-odia">HORN</span>
              </button>
            )}

            {/* PLAYLIST TOGGLE BUTTON */}
            <button
              onClick={onOpenPlaylist}
              aria-label="Open Playlist"
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-amber-300 hover:text-amber-200 transition-all cursor-pointer ml-1"
              title="Open Playlist"
            >
              <ListMusic className="w-5 h-5" />
            </button>

            {/* MUTE / VOLUME TOGGLE */}
            <div className="hidden md:flex items-center gap-2 ml-2 pl-2 border-l border-white/10">
              <button
                onClick={onToggleMute}
                aria-label="Toggle Mute"
                className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-red-400" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>
          </div>
        </div>

        {/* PROGRESS TIMELINE BAR */}
        <div className="mt-3.5 pt-1">
          <div
            ref={progressBarRef}
            onClick={handleProgressBarClick}
            className="relative w-full h-2 bg-white/10 hover:bg-white/20 rounded-full cursor-pointer transition-all group overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-400 to-amber-200 rounded-full transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono mt-1 px-0.5">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
