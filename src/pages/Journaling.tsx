import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, BookOpen, Sparkles, Send, RefreshCw } from 'lucide-react';
import { getAIJournalingFeedback } from '../api/openai';


const journalPrompts = [
  "What's one thing that went well in your studies today?",
  "How are you feeling about your upcoming exams?",
  "What would you like to let go of right now?",
  "Describe three things you're grateful for today.",
  "What's one small win you can celebrate?",
  "How can you be kinder to yourself during this stressful time?",
  "What would you tell a friend who was feeling the way you are now?",
  "What's one thing you're looking forward to after exams?",
  "How has studying helped you grow as a person?",
  "What's one positive affirmation you need to hear today?",
];

export default function Journaling() {
  const { state, dispatch } = useApp();
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [journalEntry, setJournalEntry] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    generateNewPrompt();
  }, []);

  const generateNewPrompt = () => {
    const randomPrompt = journalPrompts[Math.floor(Math.random() * journalPrompts.length)];
    setCurrentPrompt(randomPrompt);
    setJournalEntry('');
    setAiResponse('');
    setIsComplete(false);
  };

  /*const generateAIResponse = async () => {
    if (!journalEntry.trim()) return;
    
    setIsLoading(true);
    
    // Simulate AI response (in production, you'd call your AI API)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const responses = [
      "Thank you for sharing your thoughts. Your self-awareness is truly admirable, and it's clear you're putting in meaningful effort. Remember, every step forward, no matter how small, is progress worth celebrating. 🌟",
      "I can sense both your dedication and the challenges you're facing. Your willingness to reflect shows incredible maturity. Trust in your abilities and remember that it's okay to take things one moment at a time. You're doing better than you think! 💙",
      "Your honesty in this reflection is so valuable. It takes courage to acknowledge both struggles and successes. Keep nurturing this kind of self-compassion - it will serve you well not just in exams, but in life. You've got this! ✨",
      "What a beautiful insight you've shared. Your growth mindset and resilience really shine through your words. Remember, the fact that you're taking time for reflection shows you're already taking care of yourself in important ways. Keep going! 🌱",
      "Thank you for this thoughtful reflection. Your ability to process your feelings and experiences is a real strength. Every challenge you're facing now is building resilience for the future. Be proud of how far you've come! 💪",
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    setAiResponse(randomResponse);
    setIsLoading(false);
    setIsComplete(true);
    
    // Save journal entry
    const newEntry = {
      id: Date.now().toString(),
      content: journalEntry,
      prompt: currentPrompt,
      aiResponse: randomResponse,
      date: new Date().toISOString(),
      mood: state.currentMood || undefined,
    };
    
    dispatch({ type: 'ADD_JOURNAL_ENTRY', entry: newEntry });
    dispatch({ type: 'INCREMENT_ACTIVITY', activity: 'journaling' });
  };*/

const generateAIResponse = async () => {
  if (!journalEntry.trim()) return;

  setIsLoading(true);

  try {
    const aiText = await getAIJournalingFeedback(journalEntry, currentPrompt);
    setAiResponse(aiText);
    setIsComplete(true);

    // Save entry to state
    const newEntry = {
      id: Date.now().toString(),
      content: journalEntry,
      prompt: currentPrompt,
      aiResponse: aiText,
      date: new Date().toISOString(),
      mood: state.currentMood || undefined,
    };

    dispatch({ type: 'ADD_JOURNAL_ENTRY', entry: newEntry });
    dispatch({ type: 'INCREMENT_ACTIVITY', activity: 'journaling' });
  } catch (error) {
    console.error('Failed to generate AI response:', error);
    setAiResponse('Oops! Something went wrong. Please try again later.');
  } finally {
    setIsLoading(false);
  }
};


  const startNewEntry = () => {
    generateNewPrompt();
  };

  return (
    <div className="pb-24 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="text-gray-600" size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Micro Journaling</h1>
      </div>

      {/* Current Prompt */}
      <div className="bg-gradient-to-r from-orange-400 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles size={24} />
          <h2 className="text-xl font-semibold">Today's Reflection</h2>
        </div>
        <p className="text-lg font-medium leading-relaxed">{currentPrompt}</p>
        
        <button
          onClick={generateNewPrompt}
          className="mt-4 flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
        >
          <RefreshCw size={16} />
          New Prompt
        </button>
      </div>

      {/* Journal Entry */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
        <div className="mb-4">
          <label htmlFor="journal" className="block text-lg font-semibold text-gray-800 mb-2">
            Your thoughts...
          </label>
          <textarea
            id="journal"
            value={journalEntry}
            onChange={(e) => setJournalEntry(e.target.value)}
            placeholder="Take your time and write whatever comes to mind..."
            className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-700 leading-relaxed"
            disabled={isComplete}
          />
        </div>
        
        <div className="text-right">
          <span className="text-sm text-gray-500">
            {journalEntry.length} characters
          </span>
        </div>

        {!isComplete && (
          <button
            onClick={generateAIResponse}
            disabled={!journalEntry.trim() || isLoading}
            className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                AI is reflecting...
              </>
            ) : (
              <>
                <Send size={20} />
                Get AI Feedback
              </>
            )}
          </button>
        )}
      </div>

      {/* AI Response */}
      {aiResponse && (
        <div className="bg-green-50 rounded-2xl p-6 border border-green-200 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-600 rounded-lg text-white">
              <Sparkles size={20} />
            </div>
            <h3 className="text-lg font-semibold text-green-800">AI Reflection & Support</h3>
          </div>
          <p className="text-green-700 leading-relaxed">{aiResponse}</p>
          
          <button
            onClick={startNewEntry}
            className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            New Entry
          </button>
        </div>
      )}

      {/* Recent Entries */}
      {state.journalEntries.length > 0 && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen size={20} />
            Recent Reflections
          </h3>
          <div className="space-y-4 max-h-60 overflow-y-auto">
            {state.journalEntries.slice(-3).reverse().map((entry) => (
              <div key={entry.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <p className="text-sm text-gray-600 mb-1">
                  {new Date(entry.date).toLocaleDateString()}
                </p>
                <p className="text-gray-800 text-sm leading-relaxed line-clamp-2">
                  {entry.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <h3 className="font-semibold text-blue-800 mb-2">✍️ Journaling Tips</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Write authentically - there are no wrong answers</li>
          <li>• Focus on how you feel, not just what happened</li>
          <li>• Be kind to yourself in your reflections</li>
          <li>• Take your time - even 2-3 minutes is valuable</li>
        </ul>
      </div>
    </div>
  );
}