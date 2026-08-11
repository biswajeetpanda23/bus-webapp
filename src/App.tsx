import React, { useState, useEffect, useRef } from 'react';
import { Song, BusState, AudioMixerState, Season } from './types';
import { INITIAL_SONGS, CONDUCTOR_MESSAGES, JOURNEY_STOPS, BHUBANESWAR_LANDMARKS, DEFAULT_SONG_COVER } from './data/songs';
import { busAudioEngine } from './utils/audioSynth';

import { ExperienceBackground } from './components/ExperienceBackground';
import { TopNavigation } from './components/TopNavigation';
import { BhubaneswarStreetTicker } from './components/BhubaneswarStreetTicker';
import { PassengerStatus } from './components/PassengerStatus';
import { TimeDisplay } from './components/TimeDisplay';
import { HeroTitle } from './components/HeroTitle';
import { LeftTicketButton } from './components/LeftTicketButton';
import { TicketModal } from './components/TicketModal';
import { JourneyIndicator } from './components/JourneyIndicator';
import { MusicPlayer } from './components/MusicPlayer';
import { PlaylistModal } from './components/PlaylistModal';
import { ConductorDrawer } from './components/ConductorDrawer';
import { AudioMixerModal } from './components/AudioMixerModal';
import { StartJourneyOverlay } from './components/StartJourneyOverlay';
import { BottomBranding } from './components/BottomBranding';
import { Armchair, Volume2 } from 'lucide-react';

export default function App() {
  // --- STATE ---
  const [songs, setSongs] = useState<Song[]>(INITIAL_SONGS);
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(180); // default 3 minutes
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Bus Environment State
  const [busState, setBusState] = useState<BusState>({
    isAutoMode: true,
    isWindowOpen: false,
    isRaining: false,
    season: 'summer',
    passengerCount: 18,
    currentStopIndex: 0,
    isEngineRunning: true,
    busSpeedKmH: 52,
    hasStartedJourney: false,
    bhubaneswarLandmarkIndex: 0,
  });

  // Audio Mixer State
  const [mixerState, setMixerState] = useState<AudioMixerState>({
    musicVolume: 0.8,
    engineVolume: 0.25,
    roadVolume: 0.15,
    conductorVolume: 0.9,
    rainVolume: 0.3,
    isMuted: false,
  });

  // UI Modal Controls
  const [isTicketOpen, setIsTicketOpen] = useState<boolean>(false);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState<boolean>(false);
  const [isConductorOpen, setIsConductorOpen] = useState<boolean>(false);
  const [isAudioMixerOpen, setIsAudioMixerOpen] = useState<boolean>(false);

  // Active Conductor Speech Toast
  const [activeAnnouncement, setActiveAnnouncement] = useState<string | null>(null);

  // Last Seat Notification Toast
  const [lastSeatToast, setLastSeatToast] = useState<string | null>(null);

  // Keyboard Shortcuts Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in input or select elements
      const targetTag = (e.target as HTMLElement)?.tagName?.toUpperCase();
      if (targetTag === 'INPUT' || targetTag === 'SELECT' || targetTag === 'TEXTAREA') {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        handlePlayPause();
      } else if (e.key === 'h' || e.key === 'H') {
        busAudioEngine.playHorn();
      } else if (e.key === 'r' || e.key === 'R') {
        setBusState((p) => ({ ...p, isRaining: !p.isRaining }));
      } else if (e.key === 'w' || e.key === 'W') {
        setBusState((p) => ({ ...p, isWindowOpen: !p.isWindowOpen }));
      } else if (e.key === 'm' || e.key === 'M') {
        setIsMuted((p) => !p);
      } else if (e.key === 'c' || e.key === 'C') {
        setIsConductorOpen((p) => !p);
      } else if (e.key === 't' || e.key === 'T') {
        setIsTicketOpen((p) => !p);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isMuted, busState.isRaining, busState.isWindowOpen]);

  // HTML5 Audio Reference
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentSong = songs[currentSongIndex] || songs[0];

  // Initialize HTML5 Audio Element
  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.preload = 'metadata';

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const handleEnded = () => {
      // Auto play next song
      handleNextTrack();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, []);

  // Update Audio Source when song changes
  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    const isYouTubeSource = currentSong.sourceType === 'youtube' || /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i.test(currentSong.src);

    if (isYouTubeSource) {
      audio.pause();
      audio.src = '';
      setCurrentTime(0);
      busAudioEngine.stopSynthMusic();
      setIsPlaying(false);
      window.open(currentSong.externalUrl || currentSong.src, '_blank', 'noopener,noreferrer');
      return;
    }

    audio.src = currentSong.src;
    setCurrentTime(0);

    if (isPlaying) {
      audio.play().catch(() => {
        // If file not found, fallback to synthesized Web Audio music stream
        busAudioEngine.startSynthMusic(volume * mixerState.musicVolume);
      });
    }
  }, [currentSongIndex, currentSong.src, currentSong.sourceType, currentSong.externalUrl]);

  // Handle Play / Pause changes
  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    const effVolume = isMuted ? 0 : volume * mixerState.musicVolume;
    audio.volume = effVolume;

    if (isPlaying) {
      audio.play().then(() => {
        busAudioEngine.stopSynthMusic();
      }).catch(() => {
        // Fallback to synthesized ambient music stream if file doesn't load
        busAudioEngine.startSynthMusic(effVolume);
      });
    } else {
      audio.pause();
      busAudioEngine.stopSynthMusic();
    }
  }, [isPlaying, volume, isMuted, mixerState.musicVolume]);

  // Sync Ambient Audio Engines (Engine, Road, Rain)
  useEffect(() => {
    if (!busState.hasStartedJourney) return;

    busAudioEngine.setEngine(
      busState.isEngineRunning,
      isMuted ? 0 : mixerState.engineVolume
    );

    busAudioEngine.setRoadNoise(
      busState.isWindowOpen || busState.isEngineRunning,
      isMuted ? 0 : mixerState.roadVolume * (busState.isWindowOpen ? 1.5 : 0.8)
    );

    busAudioEngine.setRainSound(
      busState.season === 'rain',
      isMuted ? 0 : mixerState.rainVolume
    );
  }, [
    busState.hasStartedJourney,
    busState.isEngineRunning,
    busState.isWindowOpen,
    busState.season,
    mixerState.engineVolume,
    mixerState.roadVolume,
    mixerState.rainVolume,
    isMuted,
  ]);

  // Auto Conductor Calls & Journey Progression Interval in Auto Mode
  useEffect(() => {
    if (!busState.hasStartedJourney || !busState.isAutoMode) return;

    // Random interval between 35 and 75 seconds for conductor announcements
    const intervalTime = Math.floor(Math.random() * 40000) + 35000;

    const timer = setInterval(() => {
      // Pick random conductor message
      const randomMsg = CONDUCTOR_MESSAGES[Math.floor(Math.random() * CONDUCTOR_MESSAGES.length)];
      triggerConductorAnnouncement(randomMsg.text);

      // Randomly fluctuate passenger count slightly
      setBusState((prev) => ({
        ...prev,
        passengerCount: Math.min(32, Math.max(8, prev.passengerCount + (Math.random() > 0.5 ? 1 : -1))),
      }));
    }, intervalTime);

    return () => clearInterval(timer);
  }, [busState.hasStartedJourney, busState.isAutoMode]);

  // Conductor Speech Trigger with Music Volume Dipping
  const triggerConductorAnnouncement = (text: string, phoneticText?: string) => {
    setActiveAnnouncement(text);

    // DIP MUSIC VOLUME to 20%
    if (audioRef.current) {
      audioRef.current.volume = (isMuted ? 0 : volume * mixerState.musicVolume) * 0.2;
    }
    busAudioEngine.setMusicSynthVolume(0.1);

    // Speak conductor voice
    busAudioEngine.speakConductor(
      text,
      phoneticText,
      undefined,
      () => {
        // On completion, RESTORE MUSIC VOLUME
        if (audioRef.current) {
          audioRef.current.volume = isMuted ? 0 : volume * mixerState.musicVolume;
        }
        busAudioEngine.setMusicSynthVolume(volume * mixerState.musicVolume);
        setActiveAnnouncement(null);
      }
    );
  };

  // --- HANDLERS ---
  const handleStartJourney = () => {
    busAudioEngine.initContext();
    setBusState((prev) => ({ ...prev, hasStartedJourney: true }));
    setIsPlaying(true);
    // Play greeting conductor call
    setTimeout(() => {
      triggerConductorAnnouncement('ଓଡ଼ିଆ ବସ୍ ଯାତ୍ରାକୁ ସ୍ୱାଗତ! ଟିକେଟ୍ ନିଅନ୍ତୁ...!');
    }, 1200);
  };

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handlePrevTrack = () => {
    setCurrentSongIndex((prev) => (prev === 0 ? songs.length - 1 : prev - 1));
  };

  const handleNextTrack = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  };

  const handleSeek = (newTime: number) => {
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleRewind10 = () => {
    const newTime = Math.max(0, currentTime - 10);
    handleSeek(newTime);
  };

  const handleForward10 = () => {
    const newTime = Math.min(duration, currentTime + 10);
    handleSeek(newTime);
  };

  const handleAddCustomSongs = (files: FileList) => {
    const newSongs: Song[] = Array.from(files).map((file, idx) => ({
      id: 'custom-' + Date.now() + '-' + idx,
      title: file.name.replace(/\.[^/.]+$/, ''),
      artist: 'Local Music File',
      album: 'User Uploads',
      duration: 200,
      src: URL.createObjectURL(file),
      cover: DEFAULT_SONG_COVER,
      isCustom: true,
    }));

    setSongs((prev) => [...prev, ...newSongs]);
    // Switch to first newly added song and play
    setCurrentSongIndex(songs.length);
    setIsPlaying(true);
  };

  const handleAddSpotifySong = (newSpotifySong: Song) => {
    setSongs((prev) => [newSpotifySong, ...prev]);
    setCurrentSongIndex(0);
    setIsPlaying(true);
  };

  const handleRemoveCustomSong = (songId: string) => {
    setSongs((prev) => prev.filter((s) => s.id !== songId));
  };

  const handleSelectLastSeat = () => {
    setLastSeatToast('💺 ପଛ ସିଟ୍ ଖାଲି ଅଛି - ଆସନ୍ତୁ, ପଛ ସିଟ୍ରେ ବସନ୍ତୁ!');
    setTimeout(() => {
      setLastSeatToast(null);
    }, 4000);
  };

  const handleNextStopAdvance = () => {
    setBusState((prev) => {
      const nextIdx = (prev.currentStopIndex + 1) % JOURNEY_STOPS.length;
      const stop = JOURNEY_STOPS[nextIdx];
      triggerConductorAnnouncement(`${stop.nameOdia}... ${stop.nameOdia}... ଓହ୍ଲାଇବାକୁ ପ୍ରସ୍ତୁତ ହୁଅନ୍ତୁ!`);
      return { ...prev, currentStopIndex: nextIdx };
    });
  };

  const currentLandmark = BHUBANESWAR_LANDMARKS[busState.bhubaneswarLandmarkIndex % BHUBANESWAR_LANDMARKS.length];

  const getSeasonDisplayName = (s: Season) => {
    switch (s) {
      case 'summer':
        return 'Summer (ଖରା)';
      case 'winter':
        return 'Winter (ଶୀତ)';
      case 'rain':
        return 'Monsoon Rain (ବର୍ଷା)';
      case 'clear':
        return 'Clear Spring (ନିର୍ମଳ)';
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white font-sans">
      {/* 1. FULL VIEWPORT IMMERSIVE BUS BACKGROUND */}
      <ExperienceBackground
        isWindowOpen={busState.isWindowOpen}
        season={busState.season}
        isEngineRunning={busState.isEngineRunning}
        bhubaneswarLandmarkName={currentLandmark.nameOdia}
      />

      {/* 2. TOP FLOATING PILL NAVIGATION */}
      <TopNavigation
        season={busState.season}
        onChangeSeason={(s) => setBusState((p) => ({ ...p, season: s }))}
        isAutoMode={busState.isAutoMode}
        onToggleAuto={() => setBusState((p) => ({ ...p, isAutoMode: !p.isAutoMode }))}
        isWindowOpen={busState.isWindowOpen}
        onToggleWindow={() => setBusState((p) => ({ ...p, isWindowOpen: !p.isWindowOpen }))}
        onOpenConductor={() => setIsConductorOpen(true)}
        onSelectLastSeat={handleSelectLastSeat}
        onOpenAudioMixer={() => setIsAudioMixerOpen(true)}
      />

      {/* 3. BHUBANESWAR STREET LANDMARK TICKER */}
      <BhubaneswarStreetTicker
        currentIndex={busState.bhubaneswarLandmarkIndex}
        onNextLandmark={() =>
          setBusState((p) => ({
            ...p,
            bhubaneswarLandmarkIndex: (p.bhubaneswarLandmarkIndex + 1) % BHUBANESWAR_LANDMARKS.length,
          }))
        }
        onPrevLandmark={() =>
          setBusState((p) => ({
            ...p,
            bhubaneswarLandmarkIndex:
              (p.bhubaneswarLandmarkIndex - 1 + BHUBANESWAR_LANDMARKS.length) %
              BHUBANESWAR_LANDMARKS.length,
          }))
        }
        onAnnounceLandmark={(callout) => triggerConductorAnnouncement(callout)}
        seasonName={getSeasonDisplayName(busState.season)}
        isEngineRunning={busState.isEngineRunning}
        busSpeedKmH={busState.busSpeedKmH}
      />

      {/* 3. PASSENGER STATUS BADGE */}
      <PassengerStatus count={busState.passengerCount} />

      {/* 4. CURRENT TIME DISPLAY */}
      <TimeDisplay />

      {/* 5. HERO ARTISTIC TITLE WATERMARK */}
      <HeroTitle />

      {/* 6. LEFT FLOATING TICKET BUTTON */}
      <LeftTicketButton onOpenTicket={() => setIsTicketOpen(true)} />

      {/* 7. JOURNEY STOP INDICATOR */}
      <JourneyIndicator
        currentStopIndex={busState.currentStopIndex}
        onNextStop={handleNextStopAdvance}
      />

      {/* 8. CONDUCTOR ANNOUNCEMENT TOAST BANNER */}
      {activeAnnouncement && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-40 max-w-md w-[90vw] p-4 rounded-2xl glass-panel border border-emerald-400/40 text-emerald-200 shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 flex-shrink-0 animate-pulse">
            <Volume2 className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300">
              🎫 CONDUCTOR ANNOUNCEMENT
            </div>
            <p className="text-sm font-bold font-odia text-white truncate">"{activeAnnouncement}"</p>
          </div>
        </div>
      )}

      {/* 9. LAST SEAT TOAST NOTIFICATION */}
      {lastSeatToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-40 max-w-md w-[90vw] p-4 rounded-2xl glass-panel border border-purple-400/40 text-purple-200 shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300 flex-shrink-0">
            <Armchair className="w-5 h-5" />
          </div>
          <p className="text-sm font-bold font-odia text-white">{lastSeatToast}</p>
        </div>
      )}

      {/* 10. BOTTOM FLOATING GLASS MUSIC PLAYER */}
      <MusicPlayer
        currentSong={currentSong}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMuted={isMuted}
        onPlayPause={handlePlayPause}
        onPrevTrack={handlePrevTrack}
        onNextTrack={handleNextTrack}
        onSeek={handleSeek}
        onRewind10={handleRewind10}
        onForward10={handleForward10}
        onVolumeChange={(v) => setVolume(v)}
        onToggleMute={() => setIsMuted((p) => !p)}
        onOpenPlaylist={() => setIsPlaylistOpen(true)}
        onPlayHorn={() => busAudioEngine.playHorn()}
      />

      {/* 11. BOTTOM BRANDING */}
      <BottomBranding />

      {/* --- MODALS & DRAWERS --- */}

      {/* TICKET BOOKING MODAL */}
      <TicketModal
        isOpen={isTicketOpen}
        onClose={() => setIsTicketOpen(false)}
        currentStopIndex={busState.currentStopIndex}
      />

      {/* PLAYLIST MODAL */}
      <PlaylistModal
        isOpen={isPlaylistOpen}
        onClose={() => setIsPlaylistOpen(false)}
        songs={songs}
        currentSongId={currentSong.id}
        isPlaying={isPlaying}
        onSelectSong={(song) => {
          const idx = songs.findIndex((s) => s.id === song.id);
          if (idx !== -1) {
            setCurrentSongIndex(idx);
            setIsPlaying(true);
          }
        }}
        onAddCustomSongs={handleAddCustomSongs}
        onAddSpotifySong={handleAddSpotifySong}
        onRemoveCustomSong={handleRemoveCustomSong}
      />

      {/* CONDUCTOR DRAWER */}
      <ConductorDrawer
        isOpen={isConductorOpen}
        onClose={() => setIsConductorOpen(false)}
        onPlayConductor={(msg) => triggerConductorAnnouncement(msg.text, msg.phoneticText)}
        activeAnnouncement={activeAnnouncement}
        isAutoMode={busState.isAutoMode}
        onToggleAutoMode={() => setBusState((p) => ({ ...p, isAutoMode: !p.isAutoMode }))}
      />

      {/* AUDIO MIXER MODAL */}
      <AudioMixerModal
        isOpen={isAudioMixerOpen}
        onClose={() => setIsAudioMixerOpen(false)}
        mixerState={mixerState}
        onUpdateMixer={(key, val) => setMixerState((p) => ({ ...p, [key]: val }))}
        onTriggerHorn={() => busAudioEngine.playHorn()}
      />

      {/* INITIAL START JOURNEY OVERLAY */}
      {!busState.hasStartedJourney && (
        <StartJourneyOverlay onStart={handleStartJourney} />
      )}
    </div>
  );
}
