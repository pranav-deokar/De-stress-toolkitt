import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Play, Pause, RotateCcw } from 'lucide-react';

type BreathingMode = 'calm' | 'energize';

const breathingModes = {
  calm: {
    title: 'Calm Down',
    description: 'Slow, deep breathing to reduce stress',
    inhale: 4,
    hold: 4,
    exhale: 6,
    cycles: 8,
    color: 'from-blue-400 to-blue-600',
  },
  energize: {
    title: 'Energize',
    description: 'Quick breathing to boost focus',
    inhale: 3,
    hold: 2,
    exhale: 3,
    cycles: 12,
    color: 'from-orange-400 to-orange-600',
  },
};

export default function Breathing() {
  const { dispatch } = useApp();
  const [mode, setMode] = useState<BreathingMode>('calm');
  const [isActive, setIsActive] = useState(false);
  const [currentCycle, setCurrentCycle] = useState(0);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [timeLeft, setTimeLeft] = useState(breathingModes[mode].inhale);
  const [isComplete, setIsComplete] = useState(false);

  const currentMode = breathingModes[mode];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && !isComplete) {
      interval = setInterval(() => {
        setTimeLeft((time) => {
          if (time > 1) {
            return time - 1;
          }

          // Phase transition logic
          if (phase === 'inhale') {
            setPhase('hold');
            return currentMode.hold;
          } else if (phase === 'hold') {
            setPhase('exhale');
            return currentMode.exhale;
          } else {
            // Complete cycle
            setCurrentCycle((cycle) => {
              const nextCycle = cycle + 1;
              if (nextCycle >= currentMode.cycles) {
                setIsComplete(true);
                setIsActive(false);
                dispatch({ type: 'INCREMENT_ACTIVITY', activity: 'breathing' });
                return nextCycle;
              }
              return nextCycle;
            });
            setPhase('inhale');
            return currentMode.inhale;
          }
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, phase, currentMode, currentCycle, dispatch, isComplete]);

  const startExercise = () => {
    setIsActive(true);
    setIsComplete(false);
  };

  const pauseExercise = () => {
    setIsActive(false);
  };

  const resetExercise = () => {
    setIsActive(false);
    setCurrentCycle(0);
    setPhase('inhale');
    setTimeLeft(currentMode.inhale);
    setIsComplete(false);
  };

  const switchMode = (newMode: BreathingMode) => {
    setMode(newMode);
    resetExercise();
    setTimeLeft(breathingModes[newMode].inhale);
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe In';
      case 'hold':
        return 'Hold';
      case 'exhale':
        return 'Breathe Out';
      default:
        return '';
    }
  };

  const getCircleScale = () => {
    const baseScale = 0.6;
    const maxScale = 1.0;
    
    if (phase === 'inhale') {
      return baseScale + (maxScale - baseScale) * (1 - timeLeft / currentMode.inhale);
    } else if (phase === 'exhale') {
      return maxScale - (maxScale - baseScale) * (1 - timeLeft / currentMode.exhale);
    }
    return maxScale;
  };

  return (
    <div className="pb-24 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="text-gray-600" size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Breathing Exercise</h1>
      </div>

      {/* Mode Selection */}
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(breathingModes).map(([key, modeData]) => (
          <button
            key={key}
            onClick={() => switchMode(key as BreathingMode)}
            className={`p-4 rounded-xl border-2 transition-all duration-300 ${
              mode === key
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white/80 hover:border-gray-300'
            }`}
          >
            <h3 className="font-semibold text-gray-800">{modeData.title}</h3>
            <p className="text-sm text-gray-600">{modeData.description}</p>
          </button>
        ))}
      </div>

      {/* Breathing Animation */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-lg text-center">
        <div className="relative w-64 h-64 mx-auto mb-6">
          <div
            className={`absolute inset-0 rounded-full bg-gradient-to-br ${currentMode.color} shadow-2xl transition-transform duration-1000 ease-in-out`}
            style={{
              transform: `scale(${getCircleScale()})`,
              opacity: isActive ? 0.8 : 0.6,
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="text-2xl font-bold mb-2">{getPhaseText()}</div>
              <div className="text-4xl font-mono">{timeLeft}</div>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="text-lg font-semibold text-gray-800 mb-2">
            Cycle {currentCycle + 1} of {currentMode.cycles}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full bg-gradient-to-r ${currentMode.color} transition-all duration-300`}
              style={{ width: `${((currentCycle / currentMode.cycles) * 100)}%` }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4">
          {!isActive && !isComplete ? (
            <button
              onClick={startExercise}
              className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${currentMode.color} text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
            >
              <Play size={20} />
              Start Exercise
            </button>
          ) : isActive ? (
            <button
              onClick={pauseExercise}
              className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <Pause size={20} />
              Pause
            </button>
          ) : null}
          
          <button
            onClick={resetExercise}
            className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300 transform hover:scale-105"
          >
            <RotateCcw size={20} />
            Reset
          </button>
        </div>

        {/* Completion Message */}
        {isComplete && (
          <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Well Done! 🌟</h3>
            <p className="text-green-700">
              You've completed your breathing exercise. Feel free to do another round or try a different activity.
            </p>
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <h3 className="font-semibold text-blue-800 mb-2">💡 Breathing Tips</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Find a comfortable position and relax your shoulders</li>
          <li>• Focus on the circle and let it guide your breathing rhythm</li>
          <li>• If you feel dizzy, pause and return to normal breathing</li>
        </ul>
      </div>
    </div>
  );
}