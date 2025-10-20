import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Eye, Circle, Waves, Zap } from 'lucide-react';

type VisualType = 'waves' | 'orb' | 'mandala' | 'focus-dot';

const visualModes = {
  waves: {
    title: 'Flowing Waves',
    description: 'Gentle wave animations',
    icon: Waves,
    color: 'from-blue-400 to-cyan-500',
  },
  orb: {
    title: 'Glowing Orb',
    description: 'Pulsing light meditation',
    icon: Circle,
    color: 'from-purple-400 to-pink-500',
  },
  mandala: {
    title: 'Rotating Mandala',
    description: 'Sacred geometry patterns',
    icon: Zap,
    color: 'from-orange-400 to-red-500',
  },
  'focus-dot': {
    title: 'Focus Dot',
    description: 'Eye strain relief exercise',
    icon: Eye,
    color: 'from-green-400 to-emerald-500',
  },
};

export default function Visual() {
  const { dispatch } = useApp();
  const [selectedVisual, setSelectedVisual] = useState<VisualType>('waves');
  const [isActive, setIsActive] = useState(false);
  const [timer, setTimer] = useState(180); // 3 minutes
  const [originalTimer] = useState(180);

  const currentMode = visualModes[selectedVisual];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((time) => {
          if (time <= 1) {
            setIsActive(false);
            dispatch({ type: 'INCREMENT_ACTIVITY', activity: 'visual' });
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timer, dispatch]);

  const startSession = () => {
    setIsActive(true);
    if (timer === 0) {
      setTimer(originalTimer);
    }
  };

  const pauseSession = () => {
    setIsActive(false);
  };

  const resetSession = () => {
    setIsActive(false);
    setTimer(originalTimer);
  };

  const selectVisual = (visual: VisualType) => {
    setSelectedVisual(visual);
    resetSession();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderVisualAnimation = () => {
    const progress = ((originalTimer - timer) / originalTimer) * 100;
    
    switch (selectedVisual) {
      case 'waves':
        return (
          <div className="relative w-full h-64 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500">
              <div 
                className="absolute inset-0 opacity-70"
                style={{
                  background: `
                    radial-gradient(ellipse at ${50 + Math.sin(progress * 0.1) * 20}% ${50 + Math.cos(progress * 0.15) * 20}%, rgba(255,255,255,0.3) 0%, transparent 50%),
                    radial-gradient(ellipse at ${30 + Math.cos(progress * 0.12) * 15}% ${70 + Math.sin(progress * 0.18) * 15}%, rgba(255,255,255,0.2) 0%, transparent 40%),
                    radial-gradient(ellipse at ${70 + Math.sin(progress * 0.14) * 25}% ${30 + Math.cos(progress * 0.11) * 20}%, rgba(255,255,255,0.25) 0%, transparent 45%)
                  `,
                  transform: isActive ? `translateY(${Math.sin(progress * 0.05) * 10}px)` : 'none',
                  transition: 'transform 2s ease-in-out',
                }}
              />
            </div>
          </div>
        );

      case 'orb':
        return (
          <div className="relative w-64 h-64 mx-auto">
            <div 
              className={`absolute inset-0 rounded-full bg-gradient-to-br ${currentMode.color} shadow-2xl transition-all duration-2000 ease-in-out`}
              style={{
                transform: isActive ? `scale(${0.8 + Math.sin(progress * 0.1) * 0.3})` : 'scale(0.8)',
                opacity: isActive ? 0.9 : 0.6,
                filter: `blur(${isActive ? Math.sin(progress * 0.08) * 2 + 1 : 1}px)`,
              }}
            />
            <div 
              className="absolute inset-8 rounded-full bg-white/30 backdrop-blur-sm transition-all duration-3000 ease-in-out"
              style={{
                transform: isActive ? `scale(${0.9 + Math.cos(progress * 0.12) * 0.2})` : 'scale(0.9)',
              }}
            />
          </div>
        );

      case 'mandala':
        return (
          <div className="relative w-64 h-64 mx-auto">
            <div 
              className="absolute inset-0 transition-transform duration-1000 ease-linear"
              style={{
                transform: isActive ? `rotate(${progress * 3.6}deg)` : 'rotate(0deg)',
              }}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <linearGradient id="mandalaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#dc2626" />
                  </linearGradient>
                </defs>
                {[...Array(8)].map((_, i) => (
                  <g key={i} transform={`rotate(${i * 45} 100 100)`}>
                    <path
                      d="M100,50 Q120,70 100,90 Q80,70 100,50 Z"
                      fill="url(#mandalaGradient)"
                      opacity={isActive ? 0.8 : 0.6}
                    />
                    <circle
                      cx="100"
                      cy="70"
                      r="5"
                      fill="white"
                      opacity={isActive ? 1 : 0.7}
                    />
                  </g>
                ))}
                <circle cx="100" cy="100" r="15" fill="url(#mandalaGradient)" opacity="0.9" />
              </svg>
            </div>
          </div>
        );

      case 'focus-dot':
        return (
          <div className="relative w-full h-64 flex items-center justify-center">
            <div 
              className={`rounded-full bg-gradient-to-br ${currentMode.color} transition-all duration-2000 ease-in-out shadow-lg`}
              style={{
                width: isActive ? `${20 + Math.sin(progress * 0.1) * 10}px` : '20px',
                height: isActive ? `${20 + Math.sin(progress * 0.1) * 10}px` : '20px',
                opacity: isActive ? 0.9 : 0.7,
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-gray-600 mt-16">
                <p className="text-sm font-medium">Focus on the dot</p>
                <p className="text-xs">Blink naturally and breathe deeply</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="pb-24 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="text-gray-600" size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Visual Relaxation</h1>
      </div>

      {/* Visual Mode Selection */}
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(visualModes).map(([key, mode]) => (
          <button
            key={key}
            onClick={() => selectVisual(key as VisualType)}
            className={`p-4 rounded-xl border-2 transition-all duration-300 ${
              selectedVisual === key
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white/80 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-gradient-to-br ${mode.color} text-white`}>
                <mode.icon size={20} />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-800 text-sm">{mode.title}</h3>
                <p className="text-xs text-gray-600">{mode.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Visual Animation Display */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">{currentMode.title}</h2>
          <p className="text-gray-600">{currentMode.description}</p>
        </div>

        <div className="mb-6">
          {renderVisualAnimation()}
        </div>

        {/* Timer */}
        <div className="text-center mb-6">
          <div className="text-3xl font-mono font-bold text-gray-800 mb-2">
            {formatTime(timer)}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full bg-gradient-to-r ${currentMode.color} transition-all duration-1000`}
              style={{ width: `${((originalTimer - timer) / originalTimer) * 100}%` }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4">
          {!isActive ? (
            <button
              onClick={startSession}
              className={`px-6 py-3 bg-gradient-to-r ${currentMode.color} text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
            >
              Start Session
            </button>
          ) : (
            <button
              onClick={pauseSession}
              className="px-6 py-3 bg-gray-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Pause
            </button>
          )}
          
          <button
            onClick={resetSession}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300 transform hover:scale-105"
          >
            Reset
          </button>
        </div>

        {/* Completion Message */}
        {timer === 0 && (
          <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200 text-center">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Session Complete! 🌟</h3>
            <p className="text-green-700">
              Great job taking time for visual relaxation. Your mind and eyes are now refreshed!
            </p>
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
        <h3 className="font-semibold text-purple-800 mb-2">👁️ Visual Relaxation Tips</h3>
        <ul className="text-sm text-purple-700 space-y-1">
          <li>• Sit comfortably and maintain good posture</li>
          <li>• Keep your eyes relaxed and blink naturally</li>
          <li>• Focus softly on the visuals without straining</li>
          <li>• Breathe deeply and let your mind wander peacefully</li>
        </ul>
      </div>
    </div>
  );
}