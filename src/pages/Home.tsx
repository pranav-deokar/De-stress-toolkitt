import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Wind, Music, Eye, BookOpen, Heart, MessageCircle, Award, Clock } from 'lucide-react';

const activities = [
  {
    id: 'breathing',
    path: '/breathing',
    icon: Wind,
    title: 'Breathing Exercise',
    description: 'Calm or energize with guided breathing',
    color: 'from-blue-400 to-blue-600',
    duration: '2-5 min',
  },
  {
    id: 'audio',
    path: '/audio',
    icon: Music,
    title: 'Calming Sounds',
    description: 'Lo-fi, nature sounds, white noise',
    color: 'from-green-400 to-green-600',
    duration: '2-10 min',
  },
  {
    id: 'visual',
    path: '/visual',
    icon: Eye,
    title: 'Visual Relaxation',
    description: 'Soothing animations and focus exercises',
    color: 'from-purple-400 to-purple-600',
    duration: '3-5 min',
  },
  {
    id: 'journaling',
    path: '/journaling',
    icon: BookOpen,
    title: 'Quick Journal',
    description: 'AI-guided reflection and motivation',
    color: 'from-orange-400 to-orange-600',
    duration: '3-7 min',
  },
];

const quickActions = [
  { path: '/mood-check', icon: Heart, title: 'Mood Check', color: 'from-pink-400 to-pink-600' },
  { path: '/chat-buddy', icon: MessageCircle, title: 'Chat Buddy', color: 'from-indigo-400 to-indigo-600' },
  { path: '/streak', icon: Award, title: 'Progress', color: 'from-yellow-400 to-yellow-600' },
];

export default function Home() {
  const { state } = useApp();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="pb-24 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-800">De-Stress Toolkit</h1>
        <p className="text-gray-600">{getGreeting()}! Take a mindful break.</p>
        
        {state.todayActivities > 0 && (
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
            <Award size={16} />
            {state.todayActivities} mindful breaks today
          </div>
        )}
      </div>

      {/* Smart Break Timer */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="text-blue-600" size={24} />
          <h2 className="text-xl font-semibold text-gray-800">Smart Break Timer</h2>
        </div>
        <div className="text-center space-y-3">
          <p className="text-gray-600">Been studying for a while?</p>
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-blue-800 font-medium">💡 Take a 3-minute mindful break every 45 minutes for optimal focus</p>
          </div>
        </div>
      </div>

      {/* Main Activities */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800 text-center">Choose Your Activity</h2>
        <div className="grid gap-4">
          {activities.map((activity) => (
            <Link
              key={activity.id}
              to={activity.path}
              className="group block transform hover:scale-[1.02] transition-all duration-300"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg group-hover:shadow-xl">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${activity.color} text-white shadow-lg`}>
                    <activity.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {activity.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{activity.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {activity.duration}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800 text-center">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.path}
              to={action.path}
              className="group block transform hover:scale-[1.05] transition-all duration-300"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 shadow-lg group-hover:shadow-xl text-center">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${action.color} text-white shadow-lg mb-2`}>
                  <action.icon size={20} />
                </div>
                <h3 className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {action.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Motivational Quote */}
      <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl p-6 text-white text-center shadow-lg">
        <p className="text-lg font-medium mb-2">
          "You are capable of amazing things. One breath at a time."
        </p>
        <p className="text-blue-100 text-sm">✨ Your mindful moment awaits</p>
      </div>
    </div>
  );
}