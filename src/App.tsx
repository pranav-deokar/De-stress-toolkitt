import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Breathing from './pages/Breathing';
import Audio from './pages/Audio';
import Visual from './pages/Visual';
import Journaling from './pages/Journaling';
import MoodCheck from './pages/MoodCheck';
import ChatBuddy from './pages/ChatBuddy';
import Streak from './pages/Streak';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50">
          {/* Main content */}
          <div className="flex-grow container mx-auto px-4 py-6 max-w-4xl">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/breathing" element={<Breathing />} />
              <Route path="/audio" element={<Audio />} />
              <Route path="/visual" element={<Visual />} />
              <Route path="/journaling" element={<Journaling />} />
              <Route path="/mood-check" element={<MoodCheck />} />
              <Route path="/chat-buddy" element={<ChatBuddy />} />
              <Route path="/streak" element={<Streak />} />
            </Routes>
          </div>

          {/* Bottom navigation */}
          <Navigation />

          {/* Footer */}
          <footer className="bg-black text-yellow-400 text-center py-3 text-sm">
            © {new Date().getFullYear()} <span className="font-semibold">Team Rex</span>. All rights reserved.
          </footer>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
