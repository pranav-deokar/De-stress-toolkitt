import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Heart, Wind, Music, Eye, BookOpen, MessageCircle } from 'lucide-react';
import { getAIMoodCheck } from '../api/openai';


const moodEmojis = [
  { emoji: '😰', label: 'Stressed', value: 'stressed' },
  { emoji: '😟', label: 'Anxious', value: 'anxious' },
  { emoji: '😴', label: 'Tired', value: 'tired' },
  { emoji: '😔', label: 'Overwhelmed', value: 'overwhelmed' },
  { emoji: '😐', label: 'Neutral', value: 'neutral' },
  { emoji: '🙂', label: 'Okay', value: 'okay' },
  { emoji: '😊', label: 'Good', value: 'good' },
  { emoji: '😌', label: 'Calm', value: 'calm' },
];

const activitySuggestions = {
  stressed: {
    primary: { 
      path: '/breathing', 
      icon: Wind, 
      title: 'Breathing Exercise',
      reason: 'Slow breathing activates your parasympathetic nervous system, naturally reducing stress hormones.',
      color: 'from-blue-500 to-blue-600'
    },
    secondary: [
      { path: '/visual', icon: Eye, title: 'Visual Relaxation', color: 'from-purple-400 to-purple-500' },
      { path: '/audio', icon: Music, title: 'Calming Sounds', color: 'from-green-400 to-green-500' },
    ]
  },
  anxious: {
    primary: { 
      path: '/breathing', 
      icon: Wind, 
      title: 'Calm Breathing',
      reason: 'Controlled breathing helps regulate your heart rate and calms anxious thoughts.',
      color: 'from-blue-500 to-blue-600'
    },
    secondary: [
      { path: '/journaling', icon: BookOpen, title: 'Journal Your Thoughts', color: 'from-orange-400 to-orange-500' },
      { path: '/chat-buddy', icon: MessageCircle, title: 'Talk to AI Buddy', color: 'from-indigo-400 to-indigo-500' },
    ]
  },
  tired: {
    primary: { 
      path: '/breathing', 
      icon: Wind, 
      title: 'Energizing Breath',
      reason: 'Quick breathing exercises can help boost your energy and mental alertness.',
      color: 'from-orange-500 to-orange-600'
    },
    secondary: [
      { path: '/audio', icon: Music, title: 'Upbeat Sounds', color: 'from-green-400 to-green-500' },
      { path: '/visual', icon: Eye, title: 'Focus Exercise', color: 'from-purple-400 to-purple-500' },
    ]
  },
  overwhelmed: {
    primary: { 
      path: '/journaling', 
      icon: BookOpen, 
      title: 'Brain Dump Journal',
      reason: 'Writing down your thoughts helps organize them and reduces mental clutter.',
      color: 'from-orange-500 to-pink-500'
    },
    secondary: [
      { path: '/breathing', icon: Wind, title: 'Calming Breath', color: 'from-blue-400 to-blue-500' },
      { path: '/chat-buddy', icon: MessageCircle, title: 'Get Support', color: 'from-indigo-400 to-indigo-500' },
    ]
  },
  neutral: {
    primary: { 
      path: '/visual', 
      icon: Eye, 
      title: 'Mindful Visuals',
      reason: 'A gentle visual meditation can help you connect with the present moment.',
      color: 'from-purple-500 to-purple-600'
    },
    secondary: [
      { path: '/journaling', icon: BookOpen, title: 'Reflect', color: 'from-orange-400 to-orange-500' },
      { path: '/audio', icon: Music, title: 'Background Sounds', color: 'from-green-400 to-green-500' },
    ]
  },
  okay: {
    primary: { 
      path: '/audio', 
      icon: Music, 
      title: 'Study Sounds',
      reason: 'Some calming background sounds can enhance your current productive state.',
      color: 'from-green-500 to-green-600'
    },
    secondary: [
      { path: '/visual', icon: Eye, title: 'Quick Visual Break', color: 'from-purple-400 to-purple-500' },
      { path: '/breathing', icon: Wind, title: 'Energy Boost', color: 'from-orange-400 to-orange-500' },
    ]
  },
  good: {
    primary: { 
      path: '/journaling', 
      icon: BookOpen, 
      title: 'Gratitude Journal',
      reason: 'Capture this positive moment and reflect on what\'s going well for you.',
      color: 'from-orange-500 to-pink-500'
    },
    secondary: [
      { path: '/audio', icon: Music, title: 'Uplifting Sounds', color: 'from-green-400 to-green-500' },
      { path: '/breathing', icon: Wind, title: 'Energizing Breath', color: 'from-orange-400 to-orange-500' },
    ]
  },
  calm: {
    primary: { 
      path: '/visual', 
      icon: Eye, 
      title: 'Mindful Visuals',
      reason: 'Maintain this peaceful state with some gentle visual meditation.',
      color: 'from-purple-500 to-green-500'
    },
    secondary: [
      { path: '/journaling', icon: BookOpen, title: 'Peaceful Reflection', color: 'from-orange-400 to-orange-500' },
      { path: '/audio', icon: Music, title: 'Ambient Sounds', color: 'from-green-400 to-green-500' },
    ]
  },
};

export default function MoodCheck() {
  const { dispatch } = useApp();
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [moodText, setMoodText] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
    dispatch({ type: 'SET_MOOD', mood });
  };

  const analyzeMood = async () => {
  if (!selectedMood && !moodText.trim()) return;

  setShowSuggestions(true); // keep UI consistent

  const moodToSend = selectedMood || moodText;

  try {
    setShowSuggestions(false); // temporarily hide suggestions while waiting
    const aiReply = await getAIMoodCheck(moodToSend);
    setMoodText(aiReply); // overwrite moodText with AI analysis or you can store in separate state
    setShowSuggestions(true);
  } catch (error) {
    console.error(error);
    setMoodText("Oops! AI analysis failed. Try again.");
    setShowSuggestions(true);
  }
};


  const getSuggestions = () => {
    if (selectedMood && activitySuggestions[selectedMood as keyof typeof activitySuggestions]) {
      return activitySuggestions[selectedMood as keyof typeof activitySuggestions];
    }
    
    // Simple text analysis for fallback
    const text = moodText.toLowerCase();
    if (text.includes('stress') || text.includes('pressure')) return activitySuggestions.stressed;
    if (text.includes('anxious') || text.includes('worry') || text.includes('nervous')) return activitySuggestions.anxious;
    if (text.includes('tired') || text.includes('exhausted') || text.includes('sleepy')) return activitySuggestions.tired;
    if (text.includes('overwhelmed') || text.includes('too much')) return activitySuggestions.overwhelmed;
    if (text.includes('good') || text.includes('great') || text.includes('happy')) return activitySuggestions.good;
    if (text.includes('calm') || text.includes('peaceful') || text.includes('relaxed')) return activitySuggestions.calm;
    
    return activitySuggestions.neutral;
  };

  const suggestions = showSuggestions ? getSuggestions() : null;

  const handleActivitySelect = (path: string) => {
    dispatch({ type: 'INCREMENT_ACTIVITY', activity: 'mood-check' });
    navigate(path);
  };

  return (
    <div className="pb-24 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="text-gray-600" size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Mood Check</h1>
      </div>

      {!showSuggestions ? (
        <>
          {/* Mood Selection */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <Heart className="text-pink-600" size={24} />
              <h2 className="text-xl font-semibold text-gray-800">How are you feeling?</h2>
            </div>
            
            <div className="grid grid-cols-4 gap-3 mb-6">
              {moodEmojis.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => handleMoodSelect(mood.value)}
                  className={`p-4 rounded-xl text-center transition-all duration-300 transform hover:scale-105 ${
                    selectedMood === mood.value
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <div className="text-3xl mb-2">{mood.emoji}</div>
                  <div className="text-sm font-medium">{mood.label}</div>
                </button>
              ))}
            </div>

            <div className="mb-6">
              <label htmlFor="mood-text" className="block text-sm font-medium text-gray-700 mb-2">
                Or describe how you're feeling in words:
              </label>
              <textarea
                id="mood-text"
                value={moodText}
                onChange={(e) => setMoodText(e.target.value)}
                placeholder="I'm feeling overwhelmed by all the studying I need to do..."
                className="w-full h-24 p-3 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
            </div>

            <button
              onClick={analyzeMood}
              disabled={!selectedMood && !moodText.trim()}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              Get Personalized Suggestions
            </button>
          </div>

          {/* General Tips */}
          <div className="bg-pink-50 rounded-xl p-4 border border-pink-200">
            <h3 className="font-semibold text-pink-800 mb-2">💡 Why Check Your Mood?</h3>
            <p className="text-sm text-pink-700">
              Understanding your emotional state helps us suggest the most effective stress-relief activities. 
              Your AI buddy learns what works best for different moods!
            </p>
          </div>
        </>
      ) : (
        <>
          {/* Mood Analysis Results */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <h2 className="text-xl font-semibold mb-3">AI Analysis Complete ✨</h2>
            <div className="flex items-center gap-3 mb-4">
              {selectedMood && (
                <>
                  <span className="text-3xl">
                    {moodEmojis.find(m => m.value === selectedMood)?.emoji}
                  </span>
                  <div>
                    <div className="font-medium text-lg">
                      Feeling {moodEmojis.find(m => m.value === selectedMood)?.label}
                    </div>
                  </div>
                </>
              )}
            </div>
            {moodText && (
              <div className="bg-white/20 rounded-lg p-3 text-sm">
                <strong>Your words:</strong> "{moodText}"
              </div>
            )}
          </div>

          {/* Primary Suggestion */}
          {suggestions && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🎯 Best Activity For You</h3>
              
              <button
                onClick={() => handleActivitySelect(suggestions.primary.path)}
                className="w-full p-6 rounded-xl border-2 border-blue-500 bg-blue-50 hover:bg-blue-100 transition-all duration-300 transform hover:scale-[1.02] text-left"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${suggestions.primary.color} text-white shadow-md`}>
                    <suggestions.primary.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-gray-800">{suggestions.primary.title}</h4>
                    <p className="text-blue-600 font-medium">Recommended for you</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {suggestions.primary.reason}
                </p>
              </button>
            </div>
          )}

          {/* Alternative Suggestions */}
          {suggestions && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🔄 Other Options</h3>
              
              <div className="grid gap-3">
                {suggestions.secondary.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleActivitySelect(suggestion.path)}
                    className="p-4 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-all duration-300 transform hover:scale-[1.01] text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${suggestion.color} text-white`}>
                        <suggestion.icon size={20} />
                      </div>
                      <span className="font-medium text-gray-800">{suggestion.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Reset Button */}
          <button
            onClick={() => {
              setShowSuggestions(false);
              setSelectedMood(null);
              setMoodText('');
            }}
            className="w-full py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors"
          >
            Check Different Mood
          </button>
        </>
      )}
    </div>
  );
}