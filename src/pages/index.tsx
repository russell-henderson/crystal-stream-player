
import AnimatedBackground from '../components/ui/AnimatedBackground.tsx';
import MusicPlayer from '../components/ui/MusicPlayer';
import MetadataPlaylistModule from '../components/ui/MetadataPlaylistModule.jsx';
import PlaylistEditor from '../components/ui/PlaylistEditor';
import FavoritesPanel from '../components/ui/FavoritesPanel';
import RightPanel from '../components/ui/RightPanel';
import ChatInterface from '../components/ui/ChatInterface';
import SimpleSidebar from '../components/ui/SimpleSidebar';



import { useState } from 'react';

const defaultRadioStations = [
  {
    id: 'radio1',
    name: 'Lofi Hip Hop Radio',
    url: 'https://streams.ilovemusic.de/iloveradio17.mp3',
    type: 'radio',
    artist: 'ChilledCow',
  },
  {
    id: 'radio2',
    name: 'Jazz Radio',
    url: 'https://jazz-wr11.ice.infomaniak.ch/jazz-wr11.mp3',
    type: 'radio',
    artist: 'Jazz Radio',
  },
];

const Index = () => {
  const [tracks, setTracks] = useState([]); // local tracks
  const [radioStations, setRadioStations] = useState(defaultRadioStations);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Add a new local track
  const handleLibraryUpdate = (newTrack) => {
    setTracks((prev) => [
      ...prev,
      {
        ...newTrack,
        id: `local_${Date.now()}_${Math.random()}`,
        type: 'local',
      },
    ]);
  };

  // Remove a local track
  const handleRemoveTrack = (trackId) => {
    setTracks((prev) => prev.filter((t) => t.id !== trackId));
    if (currentTrack && currentTrack.id === trackId) setCurrentTrack(null);
  };

  // Add a new radio station
  const handleAddRadioStation = (name, url) => {
    setRadioStations((prev) => [
      ...prev,
      {
        id: `radio_${Date.now()}_${Math.random()}`,
        name,
        url,
        type: 'radio',
        artist: name,
      },
    ]);
  };

  // Remove a radio station
  const handleRemoveStation = (stationId) => {
    setRadioStations((prev) => prev.filter((s) => s.id !== stationId));
    if (currentTrack && currentTrack.id === stationId) setCurrentTrack(null);
  };

  // Select a track from the library
  const handleTrackSelect = (index) => {
    const allTracks = [...tracks, ...radioStations];
    setCurrentTrack(allTracks[index]);
    setCurrentIndex(index);
  };

  // Select a radio station
  const handleRadioSelect = (index) => {
    setCurrentTrack(radioStations[index]);
    setCurrentIndex(tracks.length + index);
  };

  // All tracks for the player (local + radio)
  const allTracks = [...tracks, ...radioStations];

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#0a1a1a] via-[#1a2d2d] to-[#0a1a1a] flex flex-row">
      <AnimatedBackground />
      <SimpleSidebar />
      <main className="flex-1 flex flex-col items-center justify-start pt-8">
        {/* Header centered and even with player */}
        <div className="relative z-10 w-full max-w-2xl mx-auto rounded-3xl overflow-hidden glass-card bg-white/15 border border-white/15 p-6 md:p-8 space-y-6 md:space-y-8 mb-8 flex flex-col items-center">
          <h1 className="text-5xl font-extrabold text-center mb-2 bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent drop-shadow-lg tracking-wide">NEXUS</h1>
          <p className="text-center text-lg text-white/80 mb-4">AI-Powered Music Player</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 w-full max-w-7xl min-h-[70vh]">
          {/* Left: Music Library */}
          <div className="flex flex-col h-full">
            <MetadataPlaylistModule
              currentTrack={currentTrack}
              onTrackSelect={handleTrackSelect}
              localLibrary={tracks}
              onLibraryUpdate={handleLibraryUpdate}
              radioStations={radioStations}
              onRadioSelect={handleRadioSelect}
              onAddRadioStation={handleAddRadioStation}
              onRemoveTrack={handleRemoveTrack}
              onRemoveStation={handleRemoveStation}
            />
          </div>
          {/* Center: Player */}
          <div className="flex flex-col h-full">
            <MusicPlayer
              tracks={allTracks}
              currentTrack={currentTrack}
              currentIndex={currentIndex}
              setCurrentTrack={setCurrentTrack}
              setCurrentIndex={setCurrentIndex}
            />
          </div>
          {/* Right: AI Analysis/Assistant */}
          <div className="flex flex-col h-full">
            <RightPanel />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;