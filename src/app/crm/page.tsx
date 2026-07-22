'use client';

import React, { useState } from 'react';
import { Users, Sparkles, Mail, MessageSquare, Heart, Star, Award, Send } from 'lucide-react';

export default function CrmPage() {
  const [guests, setGuests] = useState([
    { id: 'G-1092', name: 'Ambassador Alex Vance', tier: 'PLATINUM DIPLOMATIC', stays: 18, spent: 48500, pref: 'High Floor, Feather Pillows, Pellegrino Water', sentiment: '98% SATISFIED' },
    { id: 'G-1093', name: 'Sir Richard Branson', tier: 'GLOBAL VIP', stays: 12, spent: 89000, pref: 'Penthouse Only, Helicopter Pad Transfer', sentiment: '100% SATISFIED' },
    { id: 'G-1094', name: 'Elena Rostova', tier: 'GOLD LOYALTY', stays: 5, spent: 12400, pref: 'Late Check-out, Non-smoking', sentiment: '92% SATISFIED' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">CRM & Guest Intelligence</h1>
            <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-300 border border-amber-500/30">
              360° Profile Active
            </span>
          </div>
          <p className="text-xs text-slate-400">Guest preference memory, automated marketing automation, feedback sentiment analysis</p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold">
          <Send className="h-4 w-4" />
          <span>Launch WhatsApp Campaign</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {guests.map(g => (
          <div key={g.id} className="glass-panel glass-panel-hover p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-display">{g.name}</h3>
                  <span className="text-[10px] text-amber-400 font-mono font-semibold">{g.tier}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2">
              <div className="rounded-xl bg-slate-900/60 p-2 border border-white/5">
                <span className="text-[10px] text-slate-400 block">Total Stays</span>
                <span className="font-bold text-white">{g.stays} Stays</span>
              </div>
              <div className="rounded-xl bg-slate-900/60 p-2 border border-white/5">
                <span className="text-[10px] text-slate-400 block">Lifetime Spend</span>
                <span className="font-bold text-amber-400 font-mono">${g.spent.toLocaleString()}</span>
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/40 p-3 border border-white/5 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Guest Preferences</span>
              <p className="text-xs text-slate-300 italic">{g.pref}</p>
            </div>

            <div className="flex items-center justify-between text-[10px] text-emerald-400 pt-1">
              <span className="flex items-center gap-1 font-bold">
                <Heart className="h-3 w-3 fill-emerald-400" /> AI Sentiment: {g.sentiment}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
