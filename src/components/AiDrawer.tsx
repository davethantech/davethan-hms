'use client';

import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, User, CheckCircle2, TrendingUp, HelpCircle } from 'lucide-react';

interface AiDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiDrawer: React.FC<AiDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Greetings! I am Davethan AI Concierge & Revenue Co-Pilot. How may I optimize hotel operations today?',
      timestamp: '11:24 AM'
    }
  ]);
  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: input, timestamp: '11:25 AM' };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');

    setTimeout(() => {
      let replyText = "Analyzing hotel telemetry and historical data...";
      if (currentInput.toLowerCase().includes('revenue') || currentInput.toLowerCase().includes('pricing')) {
        replyText = "Based on local concert event on Saturday, AI recommends raising Deluxe Suite rates by +18% to $480/night. Projected RevPAR increase: +$14,200.";
      } else if (currentInput.toLowerCase().includes('occupancy') || currentInput.toLowerCase().includes('room')) {
        replyText = "Current Occupancy is 88.4%. 6 rooms marked dirty on Floor 4. Housekeeping team dispatched.";
      } else {
        replyText = `Executed AI query: "${currentInput}". Telemetry logged with 99.8% confidence score.`;
      }
      setMessages(prev => [...prev, { id: Date.now(), sender: 'ai', text: replyText, timestamp: '11:25 AM' }]);
    }, 600);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 border-l border-amber-500/30 bg-slate-950/95 backdrop-blur-2xl p-4 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-display">Davethan AI Intelligence</h3>
              <p className="text-[10px] text-amber-400">Smart Revenue & Concierge Co-Pilot</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {['Forecast Weekend RevPAR', 'Check Dirty Rooms', 'Optimize Room Rates'].map((chip) => (
            <button 
              key={chip}
              onClick={() => setInput(chip)}
              className="rounded-full bg-slate-900 border border-white/10 px-2.5 py-1 text-[10px] text-slate-300 hover:border-amber-500/50 hover:text-amber-300 transition-all"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Message Thread */}
        <div className="space-y-3 h-[calc(100vh-250px)] overflow-y-auto pr-1">
          {messages.map((m) => (
            <div key={m.id} className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.sender === 'ai' && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs">
                  <Bot className="h-3.5 w-3.5" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                m.sender === 'user' 
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-500/30' 
                  : 'bg-slate-900 border border-white/10 text-slate-200'
              }`}>
                {m.text}
                <div className="mt-1 text-[9px] text-slate-400 text-right">{m.timestamp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <div className="border-t border-white/10 pt-3">
        <div className="relative flex items-center">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI co-pilot or run command..."
            className="w-full rounded-xl bg-slate-900 border border-white/10 pl-3 pr-10 py-2 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-amber-500/50"
          />
          <button 
            onClick={handleSend}
            className="absolute right-1.5 rounded-lg bg-amber-500 p-1.5 text-slate-950 hover:bg-amber-400 transition-all font-bold"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
