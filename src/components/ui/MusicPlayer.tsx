import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Radio,
  Music,
  Upload
} from 'lucide-react';
import { BrowserRouter } from 'react-router-dom';


interface Track {
  id: string;
  name: string;
  url: string;
  type: 'local' | 'radio';
  artist?: string;
  duration?: number;
}

interface MusicPlayerProps {
  tracks: Track[];
  currentTrack: Track | null;
  currentIndex: number;
  setCurrentTrack: (track: Track | null) => void;
  setCurrentIndex: (index: number) => void;
}

const MusicPlayer = ({ tracks, currentTrack, currentIndex, setCurrentTrack, setCurrentIndex }: MusicPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([0.7]);
  const [progress, setProgress] = useState([0]);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);


  // Set volume when changed
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0];
    }
  }, [volume]);

  // Play audio when currentTrack changes
  useEffect(() => {
    if (audioRef.current && currentTrack) {
      audioRef.current.src = currentTrack.url;
      audioRef.current.currentTime = 0;
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [currentTrack]);

  // Sync progress bar with audio
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const updateProgress = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setProgress([Math.floor((audio.currentTime / audio.duration) * 100)]);
      } else {
        setProgress([0]);
      }
    };
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextTrack);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', nextTrack);
    };
  }, [audioRef, currentTrack, tracks]);

  // Seek when progress bar is changed
  const handleSeek = (val: number[]) => {
    if (audioRef.current && audioRef.current.duration && !isNaN(audioRef.current.duration)) {
      const seekTime = (val[0] / 100) * audioRef.current.duration;
      audioRef.current.currentTime = seekTime;
      setProgress(val);
    }
  };

  // Remove upload logic from here; handled by parent/MetadataPlaylistModule

  const playTrack = (track: Track, index: number) => {
    setCurrentTrack(track);
    setCurrentIndex(index);
    // audio will play via useEffect
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const nextTrack = () => {
    const nextIndex = (currentIndex + 1) % tracks.length;
    if (tracks[nextIndex]) {
      playTrack(tracks[nextIndex], nextIndex);
    }
  };

  const previousTrack = () => {
    const prevIndex = currentIndex === 0 ? tracks.length - 1 : currentIndex - 1;
    if (tracks[prevIndex]) {
      playTrack(tracks[prevIndex], prevIndex);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
  <div className="relative z-10 w-full max-w-2xl mx-auto rounded-3xl overflow-hidden glass-card bg-white/15 border border-white/15 p-6 md:p-8 space-y-6 md:space-y-8">
    {/* Album Art / Visualization */}
    <div className="flex flex-col items-center gap-6">
      <div className="w-32 h-32 md:w-44 md:h-44 rounded-2xl flex items-center justify-center bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 shadow-lg mb-4">
        {currentTrack?.type === 'radio' ? (
          <Radio size={56} className="text-white drop-shadow-lg animate-pulse-glow" />
        ) : (
          <Music size={56} className="text-white drop-shadow-lg" />
        )}
      </div>
      {/* Track Info */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 drop-shadow">
          {currentTrack?.name || 'No track selected'}
        </h2>
        <p className="text-lg text-white/80 mb-2">
          {currentTrack?.artist || 'Select a track to play'}
        </p>
      </div>
      {/* Progress Bar */}
      <div className="w-full">
        <Slider
          value={progress}
          onValueChange={handleSeek}
          max={100}
          step={1}
          className="w-full accent-pink-400"
        />
        <div className="flex justify-between text-xs text-white/70 mt-1">
          <span>0:00</span>
          <span>{currentTrack?.type === 'radio' ? 'Live' : '3:45'}</span>
        </div>
      </div>
      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-2">
        <Button
          variant="ghost"
          size="lg"
          onClick={previousTrack}
          className="bg-white/10 hover:bg-pink-400/30 text-white rounded-full shadow-md"
        >
          <SkipBack size={28} />
        </Button>
        <Button
          variant="default"
          size="lg"
          onClick={togglePlayPause}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-blue-400 text-white shadow-xl hover:scale-105 transition"
        >
          {isPlaying ? <Pause size={36} /> : <Play size={36} />}
        </Button>
        <Button
          variant="ghost"
          size="lg"
          onClick={nextTrack}
          className="bg-white/10 hover:bg-blue-400/30 text-white rounded-full shadow-md"
        >
          <SkipForward size={28} />
        </Button>
      </div>
      {/* Volume Control */}
      <div className="flex items-center gap-3 mt-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleMute}
          className="bg-white/10 hover:bg-blue-400/30 text-white rounded-full"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </Button>
        <Slider
          value={volume}
          onValueChange={setVolume}
          max={1}
          step={0.1}
          className="w-32 accent-blue-400"
        />
      </div>
    </div>
    {/* Hidden Audio Element */}
    <audio ref={audioRef} crossOrigin="anonymous" />
  </div>
  );
};

export default MusicPlayer;