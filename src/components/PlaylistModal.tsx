import React, { useState, useRef } from 'react';
import { X, Music, Plus, Play, Disc3, Trash2, Radio, Link2, Headphones } from 'lucide-react';
import { Song } from '../types';
import { DEFAULT_SONG_COVER } from '../data/songs';

interface PlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  songs: Song[];
  currentSongId: string;
  isPlaying: boolean;
  onSelectSong: (song: Song) => void;
  onAddCustomSongs: (files: FileList) => void;
  onAddSpotifySong?: (song: Song) => void;
  onRemoveCustomSong?: (songId: string) => void;
}

export const PlaylistModal: React.FC<PlaylistModalProps> = ({
  isOpen,
  onClose,
  songs,
  currentSongId,
  isPlaying,
  onSelectSong,
  onAddCustomSongs,
  onAddSpotifySong,
  onRemoveCustomSong,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [spotifyInputUrl, setSpotifyInputUrl] = useState<string>('');
  const [spotifyError, setSpotifyError] = useState<string | null>(null);
  const [showSpotifyEmbed, setShowSpotifyEmbed] = useState<boolean>(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onAddCustomSongs(e.target.files);
    }
  };

  const handleAddSpotifyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spotifyInputUrl.trim()) return;

    const match = spotifyInputUrl.match(/spotify\.com\/(playlist|track|album)\/([a-zA-Z0-9]+)/);
    if (match && onAddSpotifySong) {
      const type = match[1];
      const id = match[2];
      const newSpotifySong: Song = {
        id: `spotify-user-${Date.now()}`,
        title: `🎧 Spotify ${type.toUpperCase()} (${id.slice(0, 8)})`,
        artist: 'Added Spotify Link',
        album: `Spotify ${type}`,
        category: 'spotify',
        duration: 3600,
        src: spotifyInputUrl,
        cover: 'https://images.unsplash.com/photo-1614680376593-902f749f702c?w=300&auto=format&fit=crop&q=80',
        isSpotify: true,
        isCustom: true,
        spotifyEmbedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`,
      };
      onAddSpotifySong(newSpotifySong);
      onSelectSong(newSpotifySong);
      setSpotifyInputUrl('');
      setSpotifyError(null);
      setSelectedCategory('spotify');
    } else {
      setSpotifyError('Invalid Spotify link format. Example: https://open.spotify.com/playlist/...');
    }
  };

  const categories = [
    { id: 'all', label: 'ସମସ୍ତ (All Tracks)' },
    { id: 'spotify', label: '🎧 ସ୍ପୋଟିଫାଇ (Spotify)' },
    { id: 'sambalpuri', label: '💥 ସମ୍ବଲପୁରୀ (Sambalpuri)' },
    { id: 'pop', label: '🎷 ଭୁବନେଶ୍ୱର ପପ୍ (City Pop)' },
    { id: 'bhajan', label: '🛕 ପୁରୀ ଭଜନ (Puri Bhajans)' },
    { id: 'classics', label: '🎻 କ୍ଲାସିକ୍ (Golden Melodies)' },
  ];

  const filteredSongs =
    selectedCategory === 'all'
      ? songs
      : songs.filter((s) => s.category === selectedCategory || (s.isSpotify && selectedCategory === 'spotify') || (s.isCustom && selectedCategory === 'all'));

  const activeSong = songs.find((s) => s.id === currentSongId);
  const currentSpotifyEmbedUrl =
    activeSong?.spotifyEmbedUrl || 'https://open.spotify.com/embed/playlist/3NJCTZ01wOuP4yEM0KHXIg?utm_source=generator&theme=0';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all">
      <div className="relative w-full max-w-lg glass-panel rounded-3xl p-5 sm:p-6 text-white border border-amber-500/30 shadow-2xl max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Headphones className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="font-odia text-xl font-bold text-amber-200 flex items-center gap-2">
                🎵 ଓଡ଼ିଆ Radio & Spotify
              </h3>
              <p className="text-xs text-zinc-400 font-light">
                {filteredSongs.length} Tracks & Live Spotify Playlists Available
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Playlist Modal"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* FEATURED SPOTIFY PLAYLIST EMBED PLAYER */}
        {(selectedCategory === 'spotify' || selectedCategory === 'all' || activeSong?.isSpotify) && showSpotifyEmbed && (
          <div className="mb-3 bg-gradient-to-r from-emerald-950/80 via-zinc-900/90 to-emerald-900/80 border border-emerald-500/40 rounded-2xl p-3 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs font-mono">
                <Music className="w-4 h-4 animate-bounce" />
                <span>SPOTIFY LIVE PLAYER</span>
              </div>
              <button
                onClick={() => setShowSpotifyEmbed(false)}
                className="text-[10px] text-zinc-400 hover:text-white"
              >
                Hide Embed
              </button>
            </div>
            <iframe
              style={{ borderRadius: '12px' }}
              src={currentSpotifyEmbedUrl}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="w-full rounded-xl border border-emerald-500/30 shadow-2xl"
            ></iframe>
          </div>
        )}

        {/* CATEGORY TABS */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold font-odia whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                  : 'bg-white/10 text-zinc-300 hover:bg-white/20 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ADD SPOTIFY PLAYLIST LINK INPUT */}
        <form onSubmit={handleAddSpotifyUrl} className="mb-3">
          <div className="flex items-center gap-2 bg-black/60 border border-emerald-500/30 p-1.5 rounded-2xl">
            <Link2 className="w-4 h-4 text-emerald-400 ml-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Paste Spotify playlist URL (https://open.spotify.com/playlist/...)"
              value={spotifyInputUrl}
              onChange={(e) => {
                setSpotifyInputUrl(e.target.value);
                setSpotifyError(null);
              }}
              className="w-full bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none px-1"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs font-mono transition-all flex-shrink-0 cursor-pointer shadow-md"
            >
              + ADD
            </button>
          </div>
          {spotifyError && (
            <p className="text-[10px] text-red-400 mt-1 ml-2 font-mono">{spotifyError}</p>
          )}
        </form>

        {/* SONG LIST */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
          {filteredSongs.map((song, index) => {
            const isActive = song.id === currentSongId;
            return (
              <div
                key={song.id}
                onClick={() => onSelectSong(song)}
                className={`flex items-center justify-between p-3 rounded-2xl transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-amber-500/20 border-amber-400/50 text-white shadow-lg'
                    : 'bg-white/5 border-white/5 hover:bg-white/10 text-zinc-300'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="text-xs font-mono text-zinc-500 w-5 text-center font-bold">
                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </span>

                  <div className="relative w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                    <img
                      src={song.cover || DEFAULT_SONG_COVER}
                      alt={song.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    {isActive && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        {isPlaying ? (
                          <Disc3 className="w-5 h-5 text-amber-400 animate-spin" />
                        ) : (
                          <Play className="w-5 h-5 text-amber-400 ml-0.5" />
                        )}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 text-left">
                    <div className="flex items-center gap-1.5">
                      <h4
                        className={`text-sm font-semibold truncate font-odia ${
                          isActive ? 'text-amber-200 font-bold' : 'text-white'
                        }`}
                      >
                        {song.title}
                      </h4>
                      {song.isSpotify && (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold border border-emerald-500/30">
                          SPOTIFY
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 truncate font-light font-odia">
                      {song.artist} {song.album ? `• ${song.album}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {song.isCustom && onRemoveCustomSong && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveCustomSong(song.id);
                      }}
                      className="p-1.5 rounded-lg hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition-colors"
                      title="Remove track"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  {isActive && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-black uppercase font-mono">
                      PLAYING
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ADD YOUR OWN LOCAL AUDIO FILE BUTTON */}
        <div className="pt-2 border-t border-white/10 mt-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 font-bold text-xs tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer font-odia shadow-lg"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>+ ADD LOCAL AUDIO FILE (ନିଜ ଅଡିଓ ଫାଇଲ ଯୋଡ଼ନ୍ତୁ)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

