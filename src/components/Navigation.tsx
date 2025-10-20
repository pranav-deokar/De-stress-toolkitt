import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Home, Wind, Music, Eye, BookOpen, Heart, MessageCircle, Award } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/breathing', icon: Wind, label: 'Breathe' },
  { path: '/audio', icon: Music, label: 'Audio' },
  { path: '/visual', icon: Eye, label: 'Visual' },
  { path: '/journaling', icon: BookOpen, label: 'Journal' },
  { path: '/mood-check', icon: Heart, label: 'Mood' },
  { path: '/chat-buddy', icon: MessageCircle, label: 'Chat' },
  { path: '/streak', icon: Award, label: 'Progress' },
];

export default function Navigation() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200/50 px-4 py-2">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-around items-center">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center p-2 rounded-lg transition-all duration-200 ${
                location.pathname === path
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-blue-500 hover:bg-gray-50'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs mt-1 font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}