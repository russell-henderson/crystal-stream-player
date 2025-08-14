import React, { useState, useRef, useEffect } from 'react';
import { extractAudioMetadata } from '@/lib/audio-metadata';
import {
  Music, Search, Filter, Edit3, Save, X, Plus, Trash2,
  Download, Upload, Shuffle, PlayCircle, Star, Clock,
  Album, User, Calendar, Tag, Zap, Sparkles, Disc3,
  Library, Radio
} from 'lucide-react';

/**
 * MetadataPlaylistModule
 *
 * This component has been updated to work with a parent component (like App.jsx) that
 * manages data via Firestore. It no longer holds its own state for the local library.
 * The onLibraryUpdate callback now expects a new track object and the parent handles
 * adding it to the Firestore collection.
 *
 * This version also handles playlist state internally but provides callbacks for
 * parent components to manage them via Firestore if needed.
 *
 * Props:
 * - currentTrack: object | null - The currently playing track, for displaying metadata.
 * - onTrackSelect: (index: number) => void - Callback to select a track.
 * - localLibrary: Track[] - The array of tracks, fetched from Firestore by the parent.
 * - onLibraryUpdate: (newTrack: object) => void - Callback to add a new track to Firestore.
 * - onRadioSelect: (index: number) => void - Callback to select a radio station.
 * - radioStations: Station[] - The array of radio stations, fetched from Firestore by the parent.
 * - onAddRadioStation: (name: string, url: string) => void - Callback to add a new station to Firestore.
 * - onRemoveTrack: (trackId: string) => void - Callback to remove a track from Firestore.
 * - onRemovePlaylist: (playlistId: string) => void - Callback to remove a playlist from Firestore.
 * - onRemoveStation: (stationId: string) => void - Callback to remove a radio station from Firestore.
 */
export default function MetadataPlaylistModule({
  currentTrack = null,
  onTrackSelect,
  localLibrary = [],
  onLibraryUpdate,
  radioStations = [],
  onRadioSelect,
  onAddRadioStation,
  onRemoveTrack,
  onRemovePlaylist,
  onRemoveStation
}) {
  const [activeTab, setActiveTab] = useState('library');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [isEditing, setIsEditing] = useState(false);
  const [editingTrack, setEditingTrack] = useState(null);
  const [playlists, setPlaylists] = useState([
    {
      id: 1,
      name: "🌙 Midnight Vibes",
      description: "Perfect for late night coding sessions",
      tracks: [],
      color: "from-purple-500 to-pink-500",
      neonColor: "shadow-purple-500/50"
    },
    {
      id: 2,
      name: "⚡ Energy Boost",
      description: "High energy tracks to get you pumped",
      tracks: [],
      color: "from-cyan-500 to-blue-500",
      neonColor: "shadow-cyan-500/50"
    }
  ]);
  const fileInputRef = useRef(null);
  const [showAddRadioForm, setShowAddRadioForm] = useState(false);
  const [newRadioStation, setNewRadioStation] = useState({ name: '', url: '' });
  const [showConfirmation, setShowConfirmation] = useState({ show: false, action: null, itemId: null });

  const extractMetadata = async (file) => {
    // This is a placeholder function, a real-world implementation would use a library like jsmediatags
    return new Promise(resolve => {
      resolve({
        name: file.name.split('.')[0] || "Unknown Title",
        artist: "Unknown Artist",
        album: "Unknown Album",
        genre: "Unknown Genre",
        year: null,
      });
    });
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    for (const file of files) {
      if (file.type.startsWith('audio/')) {
        const metadata = await extractAudioMetadata(file);
        const audioUrl = URL.createObjectURL(file);
        let image = "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop";
        if (metadata.picture && metadata.picture.data && metadata.picture.format) {
          const byteArray = new Uint8Array(metadata.picture.data);
          const blob = new Blob([byteArray], { type: metadata.picture.format });
          image = URL.createObjectURL(blob);
        }
        const newTrack = {
          name: metadata.title,
          artist: metadata.artist,
          album: metadata.album,
          genre: metadata.genre,
          year: metadata.year,
          url: audioUrl,
          originalFile: file,
          image,
        };
        onLibraryUpdate?.(newTrack);
      }
    }
    e.target.value = '';
  };

  const filteredLibrary = (localLibrary || []).filter(track =>
    track.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedGenre === 'all' || track.genre === selectedGenre)
  );

  const genres = [...new Set((localLibrary || []).map(track => track.genre))];

  const handleAddRadioStation = () => {
    if (newRadioStation.name && newRadioStation.url) {
      onAddRadioStation?.(newRadioStation.name, newRadioStation.url);
      setNewRadioStation({ name: '', url: '' });
      setShowAddRadioForm(false);
    }
  };

  const handleConfirmAction = (action, itemId) => {
    setShowConfirmation({ show: true, action, itemId });
  };

  const handleExecuteAction = () => {
    if (showConfirmation.action === 'track') {
      onRemoveTrack?.(showConfirmation.itemId);
    } else if (showConfirmation.action === 'playlist') {
      onRemovePlaylist?.(showConfirmation.itemId);
    } else if (showConfirmation.action === 'station') {
      onRemoveStation?.(showConfirmation.itemId);
    }
    setShowConfirmation({ show: false, action: null, itemId: null });
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto p-4">
      {/* Background orbs etc from parent */}
  <div className="relative z-10 w-full max-w-2xl mx-auto h-full flex flex-col justify-between rounded-3xl overflow-hidden glass-card bg-white/15 border border-white/15 p-6 md:p-8 space-y-6 md:space-y-8">

        {/* Confirmation Modal */}
        {showConfirmation.show && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="glass-card p-6 rounded-xl text-white text-center">
              <p className="mb-4">Are you sure you want to delete this?</p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={handleExecuteAction}
                  className="px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => setShowConfirmation({ show: false, action: null, itemId: null })}
                  className="px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Floating Action Button with neon glow for upload */}
        <div className="fixed bottom-8 right-8 z-40">
          <div className="relative">
            <button
              onClick={() => fileInputRef.current.click()}
              className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full shadow-2xl shadow-cyan-500/50 flex items-center justify-center text-white hover:shadow-purple-500/50 hover:scale-110 transition-all duration-300 ease-in-out"
              aria-label="Upload Files"
            >
              <Upload size={28} />
            </button>
          </div>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="audio/*"
          multiple
          className="hidden"
        />

        {/* Tabs */}
        <div className="flex justify-center space-x-4 md:space-x-8 text-white/60 font-semibold tracking-wider text-sm md:text-base">
          <button
            className={`flex items-center space-x-2 pb-2 transition-colors duration-200 ${
              activeTab === 'library' ? 'text-white border-b-2 border-cyan-400' : 'hover:text-white'
            }`}
            onClick={() => setActiveTab('library')}
          >
            <Library size={18} />
            <span>Library</span>
          </button>
          <button
            className={`flex items-center space-x-2 pb-2 transition-colors duration-200 ${
              activeTab === 'radio' ? 'text-white border-b-2 border-cyan-400' : 'hover:text-white'
            }`}
            onClick={() => setActiveTab('radio')}
          >
            <Radio size={18} />
            <span>Radio</span>
          </button>
          <button
            className={`flex items-center space-x-2 pb-2 transition-colors duration-200 ${
              activeTab === 'metadata' ? 'text-white border-b-2 border-cyan-400' : 'hover:text-white'
            }`}
            onClick={() => setActiveTab('metadata')}
          >
            <Music size={18} />
            <span>Metadata</span>
          </button>
          <button
            className={`flex items-center space-x-2 pb-2 transition-colors duration-200 ${
              activeTab === 'playlists' ? 'text-white border-b-2 border-cyan-400' : 'hover:text-white'
            }`}
            onClick={() => setActiveTab('playlists')}
          >
            <Disc3 size={18} />
            <span>Playlists</span>
          </button>
        </div>

        {/* Library Tab Content */}
        {activeTab === 'library' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-white">
              <Search size={18} className="text-white/60" />
              <input
                type="text"
                placeholder="Search tracks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent focus:outline-none placeholder-white/50"
              />
            </div>
            <div className="relative">
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full bg-white/20 border border-white/20 rounded-xl px-4 py-2 pr-10 text-white/90 appearance-none"
              >
                <option value="all">All Genres</option>
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
              <Filter size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
            </div>
            <div className="max-h-60 overflow-auto rounded-xl border border-white/20 bg-white/20">
              {filteredLibrary.length === 0 ? (
                <div className="p-4 text-sm text-white/70">No tracks uploaded yet.</div>
              ) : (
                <ul>
                  {filteredLibrary.map((track, index) => {
                    const isActive = currentTrack?.id === track.id;
                    return (
                      <li key={track.id || `track-${index}`}>
                        <button
                          type="button"
                          onClick={() => onTrackSelect(index)}
                          className={`group w-full text-left px-3 py-2 text-sm transition-all duration-200 ${
                            isActive ? "bg-white/20 text-white" : "text-white/90 hover:bg-white/10"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="truncate">
                              {track.name}
                              <span className="text-xs text-white/70 block">{track.artist}</span>
                            </div>
                            <Trash2
                              size={16}
                              className="text-white/50 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all duration-200"
                              onClick={(e) => { e.stopPropagation(); handleConfirmAction('track', track.id); }}
                            />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Radio Tab Content */}
        {activeTab === 'radio' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-white/80">Icecast Radio Stations</div>
              <button
                onClick={() => setShowAddRadioForm(!showAddRadioForm)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Plus size={18} className="text-white/80" />
              </button>
            </div>
            {showAddRadioForm && (
              <div className="flex flex-col space-y-2 glass-card p-4 rounded-xl">
                <input
                  type="text"
                  placeholder="Station Name"
                  className="bg-transparent border-b border-white/30 text-white placeholder-white/50 focus:outline-none"
                  value={newRadioStation.name}
                  onChange={(e) => setNewRadioStation({ ...newRadioStation, name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Stream URL"
                  className="bg-transparent border-b border-white/30 text-white placeholder-white/50 focus:outline-none"
                  value={newRadioStation.url}
                  onChange={(e) => setNewRadioStation({ ...newRadioStation, url: e.target.value })}
                />
                <button
                  onClick={handleAddRadioStation}
                  className="mt-2 px-4 py-2 bg-purple-500 rounded-lg text-white hover:bg-purple-600 transition-colors"
                >
                  Add Station
                </button>
              </div>
            )}
            <div className="max-h-60 overflow-auto rounded-xl border border-white/20 bg-white/20">
              {(radioStations.length || 0) === 0 ? (
                <div className="p-4 text-sm text-white/70">No stations configured</div>
              ) : (
                <ul>
                  {radioStations.map((s, i) => {
                    const active = currentTrack?.id === s.id;
                    return (
                      <li key={s.id || `s-${i}`}>
                        <button
                          type="button"
                          onClick={() => onRadioSelect(i)}
                          className={`group block w-full text-left px-3 py-2 text-sm transition-all duration-200 ${
                            active ? "bg-white/20 text-white" : "text-white/90 hover:bg-white/10"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="truncate">
                              {s.name || "Station"}
                              <div className="truncate text-xs text-white/70">{s.url}</div>
                            </div>
                            <Trash2
                              size={16}
                              className="text-white/50 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all duration-200"
                              onClick={(e) => { e.stopPropagation(); handleConfirmAction('station', s.id); }}
                            />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Metadata Tab Content */}
        {activeTab === 'metadata' && (
          <div className="space-y-4">
            {currentTrack ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-white">
                  <h3 className="text-xl font-bold">Now Playing</h3>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  >
                    {isEditing ? <X size={18} /> : <Edit3 size={18} />}
                  </button>
                </div>
                {/* Displaying/Editing Metadata Fields */}
                <div className="glass-card p-4 rounded-xl space-y-3">
                  <div className="flex items-center space-x-2 text-white/80">
                    <Music size={16} className="text-cyan-400" />
                    <span className="font-semibold">Title:</span>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editingTrack?.name || ''}
                        onChange={(e) => setEditingTrack({...editingTrack, name: e.target.value})}
                        className="bg-white/10 text-white rounded-md px-2 py-1 w-full"
                      />
                    ) : (
                      <span className="truncate flex-1">{currentTrack.name || 'Unknown'}</span>
                    )}
                  </div>
                  {/* ... other metadata fields (Artist, Album, etc) */}
                </div>
                {isEditing && (
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={() => { /* save logic */ setIsEditing(false); }}
                      className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                    >
                      <Save size={16} className="inline-block mr-2" />
                      Save
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      <X size={16} className="inline-block mr-2" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-white/70 text-center py-8">
                Select a track or station to view its metadata.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
