import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, MessageCircle, Send, Heart, Wind, Music, Eye, BookOpen } from 'lucide-react';
import { getAIChatResponse } from '../api/openai';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  suggestions?: ActivitySuggestion[];
}

interface ActivitySuggestion {
  path: string;
  icon: any;
  title: string;
  color: string;
}

const initialMessages: Message[] = [
  {
    id: '1',
    content: "Hi there! I'm your AI study buddy. 🌟 I'm here to help you manage stress, stay motivated, and take mindful breaks during your exam preparation. How are you feeling today?",
    sender: 'ai',
    timestamp: new Date(),
  },
];

export default function ChatBuddy() {
  const { dispatch } = useApp();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (messageText?: string) => {
    const textToSend = messageText || newMessage.trim();
    if (!textToSend) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: textToSend,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    try {
      const aiResponseText = await getAIChatResponse(textToSend);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponseText,
        sender: 'ai',
        timestamp: new Date(),
        // suggestions can be added here if your backend provides them
      };

      setMessages(prev => [...prev, aiMessage]);
      dispatch({ type: 'INCREMENT_ACTIVITY', activity: 'chat' });
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickResponses = [
    "I'm feeling stressed about my exams",
    "I can't focus today",
    "I'm worried I won't do well",
    "I feel overwhelmed by everything",
    "I need some motivation",
  ];

  return (
    <div className="pb-24 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="text-gray-600" size={24} />
        </Link>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg text-white">
            <MessageCircle size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">AI Study Buddy</h1>
            <p className="text-sm text-gray-600">Always here to support you</p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-lg h-96 flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                message.sender === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <p className="text-sm leading-relaxed">{message.content}</p>
                
                {/* Activity Suggestions */}
                {message.suggestions && (
                  <div className="mt-3 space-y-2">
                    <p className="text-xs opacity-75">Try these activities:</p>
                    {message.suggestions.map((suggestion, index) => (
                      <Link
                        key={index}
                        to={suggestion.path}
                        className="flex items-center gap-2 p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-xs"
                      >
                        <suggestion.icon size={16} />
                        {suggestion.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 px-4 py-2 rounded-2xl">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-end gap-3">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Share what's on your mind..."
              className="flex-1 resize-none p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              rows={2}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!newMessage.trim() || isTyping}
              className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Response Buttons */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-200/50 shadow-lg">
        <h3 className="font-semibold text-gray-800 mb-3 text-sm">Quick responses:</h3>
        <div className="flex flex-wrap gap-2">
          {quickResponses.map((response, index) => (
            <button
              key={index}
              onClick={() => sendMessage(response)}
              className="text-xs px-3 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
            >
              {response}
            </button>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-200">
        <h3 className="font-semibold text-indigo-800 mb-2">💬 Chat Tips</h3>
        <ul className="text-sm text-indigo-700 space-y-1">
          <li>• Share your feelings openly - I'm here to help, not judge</li>
          <li>• Be specific about what you're struggling with</li>
          <li>• Ask for activity suggestions when you need direction</li>
          <li>• Remember: every feeling is valid and manageable</li>
        </ul>
      </div>
    </div>
  );
}
