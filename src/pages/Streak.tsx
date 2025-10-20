import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Award, Calendar, Target, TrendingUp, Star, Wind, Music, Eye, BookOpen, Heart, MessageCircle } from 'lucide-react';

const activityIcons = {
  breathing: { icon: Wind, color: 'text-blue-600', bg: 'bg-blue-100' },
  audio: { icon: Music, color: 'text-green-600', bg: 'bg-green-100' },
  visual: { icon: Eye, color: 'text-purple-600', bg: 'bg-purple-100' },
  journaling: { icon: BookOpen, color: 'text-orange-600', bg: 'bg-orange-100' },
  'mood-check': { icon: Heart, color: 'text-pink-600', bg: 'bg-pink-100' },
  chat: { icon: MessageCircle, color: 'text-indigo-600', bg: 'bg-indigo-100' },
};

const achievements = [
  {
    id: 'first-breath',
    title: 'First Breath',
    description: 'Completed your first breathing exercise',
    icon: Wind,
    color: 'from-blue-400 to-blue-600',
    unlocked: true,
  },
  {
    id: 'mindful-week',
    title: 'Mindful Week',
    description: 'Took mindful breaks for 7 days',
    icon: Calendar,
    color: 'from-green-400 to-green-600',
    unlocked: false,
  },
  {
    id: 'stress-warrior',
    title: 'Stress Warrior',
    description: 'Completed 20 stress-relief activities',
    icon: Target,
    color: 'from-purple-400 to-purple-600',
    unlocked: false,
  },
  {
    id: 'zen-master',
    title: 'Zen Master',
    description: 'Maintained a 30-day streak',
    icon: Star,
    color: 'from-yellow-400 to-yellow-600',
    unlocked: false,
  },
];

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Streak() {
  const { state } = useApp();
  const [selectedTab, setSelectedTab] = useState<'overview' | 'achievements'>('overview');

  const getWeekData = () => {
    const today = new Date();
    const weekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
    
    return weekDays.map((day, index) => {
      const date = new Date(weekStart.getTime() + index * 24 * 60 * 60 * 1000);
      const isToday = date.toDateString() === today.toDateString();
      const hasActivity = isToday && state.todayActivities > 0; // Simplified logic
      
      return {
        day,
        date: date.getDate(),
        isToday,
        hasActivity,
      };
    });
  };

  const weekData = getWeekData();
  const streakDays = 3; // Mock data
  const bestStreak = 7; // Mock data

  const getStreakMotivation = () => {
    if (streakDays === 0) {
      return "Start your mindfulness journey today! 🌱";
    } else if (streakDays < 3) {
      return "Great start! Keep building your healthy habit. 💪";
    } else if (streakDays < 7) {
      return "You're on fire! Your consistency is amazing. 🔥";
    } else if (streakDays < 30) {
      return "Incredible dedication! You're a mindfulness champion. 🏆";
    } else {
      return "You're a true zen master! Your commitment inspires others. ✨";
    }
  };

  return (
    <div className="pb-24 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="text-gray-600" size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Your Progress</h1>
      </div>

      {/* Tab Navigation */}
      <div className="flex bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setSelectedTab('overview')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            selectedTab === 'overview'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setSelectedTab('achievements')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            selectedTab === 'achievements'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Achievements
        </button>
      </div>

      {selectedTab === 'overview' ? (
        <>
          {/* Current Streak */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Award size={32} />
                <div>
                  <h2 className="text-2xl font-bold">{streakDays} Day{streakDays !== 1 ? 's' : ''}</h2>
                  <p className="text-blue-100">Current Streak</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold">{state.todayActivities}</div>
                <div className="text-blue-100 text-sm">Today</div>
              </div>
            </div>
            <p className="text-blue-100">{getStreakMotivation()}</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 shadow-lg text-center">
              <TrendingUp className="mx-auto mb-2 text-green-600" size={24} />
              <div className="text-2xl font-bold text-gray-800">{bestStreak}</div>
              <div className="text-sm text-gray-600">Best Streak</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 shadow-lg text-center">
              <Target className="mx-auto mb-2 text-purple-600" size={24} />
              <div className="text-2xl font-bold text-gray-800">{state.totalActivities}</div>
              <div className="text-sm text-gray-600">Total Activities</div>
            </div>
          </div>

          {/* Weekly Calendar */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">This Week</h3>
            <div className="grid grid-cols-7 gap-2">
              {weekData.map((day, index) => (
                <div key={index} className="text-center">
                  <div className="text-xs font-medium text-gray-600 mb-2">{day.day}</div>
                  <div
                    className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                      day.hasActivity
                        ? 'bg-green-500 text-white shadow-lg'
                        : day.isToday
                        ? 'bg-blue-100 text-blue-600 border-2 border-blue-500'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {day.date}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Completed</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-100 border-2 border-blue-500 rounded-full"></div>
                <span>Today</span>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          {state.lastActivity && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
              <div className="flex items-center gap-3">
                {state.lastActivity && activityIcons[state.lastActivity as keyof typeof activityIcons] && (
                  <>
                    <div className={`p-2 rounded-lg ${activityIcons[state.lastActivity as keyof typeof activityIcons].bg}`}>
                      {React.createElement(activityIcons[state.lastActivity as keyof typeof activityIcons].icon, {
                        size: 20,
                        className: activityIcons[state.lastActivity as keyof typeof activityIcons].color
                      })}
                    </div>
                    <div>
                      <div className="font-medium text-gray-800 capitalize">
                        {state.lastActivity.replace('-', ' ')}
                      </div>
                      <div className="text-sm text-gray-600">Just completed</div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Achievements */}
          <div className="space-y-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`rounded-2xl p-6 border shadow-lg transition-all duration-300 ${
                  achievement.unlocked
                    ? 'bg-white/80 backdrop-blur-sm border-gray-200/50'
                    : 'bg-gray-50/80 backdrop-blur-sm border-gray-100/50 opacity-60'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-4 rounded-2xl ${
                      achievement.unlocked
                        ? `bg-gradient-to-br ${achievement.color} text-white shadow-lg`
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    <achievement.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-lg font-semibold ${
                      achievement.unlocked ? 'text-gray-800' : 'text-gray-500'
                    }`}>
                      {achievement.title}
                    </h3>
                    <p className={`text-sm ${
                      achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                  {achievement.unlocked && (
                    <div className="text-green-500">
                      <Award size={20} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Achievement Progress */}
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-lg font-semibold mb-3">🎯 Next Achievement</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">Mindful Week</span>
                <span className="text-sm bg-white/20 px-2 py-1 rounded-full">1/7 days</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="h-2 bg-white rounded-full transition-all duration-500"
                  style={{ width: `${(1 / 7) * 100}%` }}
                />
              </div>
              <p className="text-sm text-yellow-100">
                Keep taking mindful breaks for 6 more days to unlock this achievement!
              </p>
            </div>
          </div>
        </>
      )}

      {/* Encouragement */}
      <div className="bg-green-50 rounded-xl p-4 border border-green-200 text-center">
        <h3 className="font-semibold text-green-800 mb-2">🌟 Keep Going!</h3>
        <p className="text-sm text-green-700">
          Every mindful break you take is an investment in your mental health and academic success. 
          Your future self will thank you!
        </p>
      </div>
    </div>
  );
}