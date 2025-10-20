import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface AudioTrack {
  id: string;
  title: string;
  description: string;
  category: string;
  color: string;
  // In a real app, these would be actual audio URLs
  url: string;
}

const audioTracks: AudioTrack[] = [
  {
    id: 'lofi-study',
    title: 'Lo-fi Study Beats',
    description: 'Chill beats for focused studying',
    category: 'Lo-fi',
    color: 'from-purple-400 to-purple-600',
    url: 'https://example.com/lofi.mp3', // Placeholder URL
  },
  {
    id: 'rain-sounds',
    title: 'Gentle Rain',
    description: 'Soft rain sounds for relaxation',
    category: 'Nature',
    color: 'from-blue-400 to-blue-600',
    url: 'https://example.com/rain.mp3', // Placeholder URL
  },
  {
    id: 'forest-ambience',
    title: 'Forest Ambience',
    description: 'Birds and rustling leaves',
    category: 'Nature',
    color: 'from-green-400 to-green-600',
    url: 'https://example.com/forest.mp3', // Placeholder URL
  },
  {
    id: 'ocean-waves',
    title: 'Ocean Waves',
    description: 'Calming waves on the shore',
    category: 'Nature',
    color: 'from-cyan-400 to-cyan-600',
    url: 'https://example.com/ocean.mp3', // Placeholder URL
  },
  {
    id: 'white-noise',
    title: 'White Noise',
    description: 'Pure white noise for focus',
    category: 'Focus',
    color: 'from-gray-400 to-gray-600',
    url: 'https://example.com/whitenoise.mp3', // Placeholder URL
  },
  {
    id: 'brown-noise',
    title: 'Brown Noise',
    description: 'Deep, warm background noise',
    category: 'Focus',
    color: 'from-amber-400 to-amber-600',
    url: 'https://example.com/brownnoise.mp3', // Placeholder URL
  },
];

const categories = ['All', 'Lo-fi', 'Nature', 'Focus'];

export default function Audio() {
  const { dispatch } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const filteredTracks = selectedCategory === 'All' 
    ? audioTracks 
    : audioTracks.filter(track => track.category === selectedCategory);

  useEffect(() => {
    // Simulate audio duration and progress since we're using placeholder URLs
    if (isPlaying && currentTrack) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= 300) { // 5 minutes simulation
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isPlaying, currentTrack]);

  const playTrack = (track: AudioTrack) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
      setCurrentTime(0);
      setDuration(300); // 5 minutes simulation
      dispatch({ type: 'INCREMENT_ACTIVITY', activity: 'audio' });
    }
  };

  const stopTrack = () => {
    setIsPlaying(false);
    setCurrentTrack(null);
    setCurrentTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="pb-24 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="text-gray-600" size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Calming Audio</h1>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Current Playing */}
      {currentTrack && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className={`p-3 rounded-lg bg-gradient-to-br ${currentTrack.color} text-white`}>
              <Volume2 size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">{currentTrack.title}</h3>
              <p className="text-gray-600 text-sm">{currentTrack.description}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full bg-gradient-to-r ${currentTrack.color} transition-all duration-300`}
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`p-3 rounded-full bg-gradient-to-r ${currentTrack.color} text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>
              
              <button
                onClick={stopTrack}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Stop
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleMute}
                className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-16"
              />
            </div>
          </div>
        </div>
      )}

      {/* Track List */}
      <div className="space-y-3">
        {filteredTracks.map((track) => (
          <button
            key={track.id}
            onClick={() => playTrack(track)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-[1.02] ${
              currentTrack?.id === track.id
                ? 'border-blue-500 bg-blue-50 shadow-lg'
                : 'border-gray-200 bg-white/80 hover:border-gray-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-gradient-to-br ${track.color} text-white shadow-md`}>
                {currentTrack?.id === track.id && isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">{track.title}</h3>
                <p className="text-gray-600 text-sm">{track.description}</p>
                <span className="inline-block mt-1 px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-full">
                  {track.category}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Audio Tips */}
      <div className="bg-green-50 rounded-xl p-4 border border-green-200">
        <h3 className="font-semibold text-green-800 mb-2">🎧 Audio Tips</h3>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• Use headphones for the best immersive experience</li>
          <li>• Adjust volume to a comfortable level</li>
          <li>• Try different sounds to find what works best for you</li>
          <li>• Use while studying or during breaks for maximum benefit</li>
        </ul>
      </div>

      {/* Note about placeholder audio */}
      <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
        <p className="text-sm text-yellow-800">
          <strong>Note:</strong> This is a demo version with simulated audio playback. 
          In production, you would integrate with actual audio files or streaming services.
        </p>
      </div>
    </div>
  );
}