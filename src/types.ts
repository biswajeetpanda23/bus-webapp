export type Season = 'summer' | 'winter' | 'rain' | 'clear';

export interface Song {
  id: string;
  title: string;
  artist: string;
  album?: string;
  category?: 'sambalpuri' | 'pop' | 'bhajan' | 'classics' | 'spotify' | 'all' | 'youtube';
  duration: number; // in seconds
  src: string; // URL or blob
  cover: string; // image URL
  isCustom?: boolean;
  isSpotify?: boolean;
  spotifyEmbedUrl?: string;
  sourceType?: 'audio' | 'youtube';
  externalUrl?: string;
}

export interface ConductorMessage {
  id: string;
  text: string;
  phoneticText?: string;
  audioUrl?: string;
  category?: string;
}

export interface JourneyStop {
  id: string;
  nameOdia: string;
  nameEnglish: string;
  landmark: string;
  distanceKm: number;
  fareFromStart: number;
}

export interface AudioMixerState {
  musicVolume: number;
  engineVolume: number;
  roadVolume: number;
  conductorVolume: number;
  rainVolume: number;
  isMuted: boolean;
}

export interface BusState {
  isAutoMode: boolean;
  isWindowOpen: boolean;
  isRaining: boolean;
  season: Season;
  passengerCount: number;
  currentStopIndex: number;
  isEngineRunning: boolean;
  busSpeedKmH: number;
  hasStartedJourney: boolean;
  bhubaneswarLandmarkIndex: number;
}

export interface TicketInfo {
  id: string;
  fromStop: string;
  toStop: string;
  passengerName: string;
  seatNumber: string;
  fare: number;
  busType: string; // e.g. "Deluxe Express (ଡିଲକ୍ସ ଏକ୍ସପ୍ରେସ୍)"
  departureTime: string;
  issuedAt: string;
}

