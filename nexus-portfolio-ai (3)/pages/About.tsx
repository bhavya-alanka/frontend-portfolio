
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { chatWithAlexAI } from '../services/geminiService';
import { ChatMessage } from '../types';

const About: React.FC = () => {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm Alex's AI assistant. Ask me anything about his background, education, or career goals!" }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to bottom whenever messages update or typing starts
  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const message = userInput.trim();
    if (!message || isTyping) return;

    setUserInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: message }]);
    
    setIsTyping(true);
    try {
      const aiResponse = await chatWithAlexAI(message);
      setChatMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    } catch (error) {
      setChatMessages(prev => [...prev, { role: 'model', text: "I'm sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: Traditional About Section */}
        <div className="space-y-12">
          <div>
            <h2 className="font-display text-4xl font-bold mb-8 text-indigo-400">The Human Behind the Code</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              {PERSONAL_INFO.about}
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-indigo-600 pl-4 uppercase tracking-wider text-sm">Education</h3>
            <ul className="space-y-4">
              {PERSONAL_INFO.education.map((edu, idx) => (
                <li key={idx} className="bg-slate-800/30 p-5 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="font-bold text-indigo-300 text-lg">{edu.school}</div>
                  <div className="text-sm text-slate-400 mt-1">{edu.degree} — {edu.year}</div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-violet-600 pl-4 uppercase tracking-wider text-sm">Career Aspirations</h3>
            <ul className="space-y-3">
              {PERSONAL_INFO.goals.map((goal, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-slate-400">
                  <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet-500 shrink-0" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: AI Chat Interface */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[650px] sticky top-24">
          <div className="bg-slate-800 px-6 py-4 flex items-center justify-between border-b border-slate-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg">
                <Bot size={22} className="text-white" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-100">AI Portfolio Assistant</h4>
                <div className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] uppercase text-slate-400 font-bold tracking-tighter">Live Agent</span>
                </div>
              </div>
            </div>
            <div className="text-slate-500 hover:text-slate-300 transition-colors cursor-help" title="Ask me about Alex's background!">
              <User size={18} />
            </div>
          </div>

          <div className="flex-grow overflow-y-auto p-6 space-y-6 scroll-smooth bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none border border-slate-700 flex items-center space-x-3">
                  <Loader2 size={16} className="animate-spin text-indigo-400" />
                  <span className="text-xs text-slate-400 font-medium italic">Assistant is thinking...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-4 bg-slate-900 border-t border-slate-800">
            <div className="relative group">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask about skills, experience, or goals..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-5 pr-14 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-slate-200 placeholder:text-slate-600"
              />
              <button
                type="submit"
                disabled={!userInput.trim() || isTyping}
                aria-label="Send message"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg active:scale-95"
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default About;
