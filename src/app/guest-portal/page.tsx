'use client';

import React, { useState } from 'react';
import { Smartphone, KeyRound, Utensils, Sparkles, MessageSquare, CreditCard, ShieldCheck, CheckCircle2, Wifi } from 'lucide-react';

export default function GuestPortalPage() {
  const [doorUnlocked, setDoorUnlocked] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  const handleUnlockDoor = () => {
    setUnlocking(true);
    setTimeout(() => {
      setUnlocking(false);
      setDoorUnlocked(true);
      setTimeout(() => setDoorUnlocked(false), 3000);
    }, 1000);
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      {/* Mobile Device Container Frame */}
      <div className="rounded-[40px] border-4 border-slate-800 bg-slate-950 p-6 space-y-6 shadow-2xl relative overflow-hidden">
        {/* Top Notch Status */}
        <div className="flex items-center justify-between text-xs text-slate-400 border-b border-white/10 pb-3">
          <span className="font-bold text-white font-mono">11:24 AM</span>
          <div className="flex items-center gap-1.5">
            <Wifi className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-[10px] text-emerald-400 font-bold">DAVETHAN-5G</span>
          </div>
        </div>

        {/* Welcome Header */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Royal Penthouse • Suite 301</span>
          <h2 className="text-xl font-extrabold text-white font-display">Welcome, Ambassador Vance</h2>
          <p className="text-xs text-slate-400">Enjoy your stay at Davethan Grand Palace London.</p>
        </div>

        {/* Digital Bluetooth Mobile Key Unlocker */}
        <div className="rounded-3xl border border-amber-500/40 bg-gradient-to-b from-amber-500/10 to-slate-900 p-6 text-center space-y-3 shadow-glow-gold">
          <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-amber-500 text-slate-950 shadow-glow-gold">
            <KeyRound className="h-8 w-8" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-display">Digital Room Key</h4>
            <span className="text-[10px] text-slate-400">Hold phone near Room 301 door lock</span>
          </div>

          <button 
            onClick={handleUnlockDoor}
            disabled={unlocking}
            className={`w-full rounded-2xl py-3 text-xs font-black transition-all ${
              doorUnlocked 
                ? 'bg-emerald-500 text-slate-950' 
                : unlocking 
                ? 'bg-amber-400 text-slate-950 animate-pulse' 
                : 'bg-gradient-to-r from-amber-400 to-yellow-600 text-slate-950 hover:brightness-110 shadow-glow-gold'
            }`}
          >
            {doorUnlocked ? '✓ DOOR UNLOCKED' : unlocking ? 'BEAMING NFC KEY...' : 'UNLOCK DOOR NOW'}
          </button>
        </div>

        {/* Guest Services Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 space-y-2 hover:border-amber-500/40 transition-all cursor-pointer">
            <Utensils className="h-5 w-5 text-amber-400" />
            <h4 className="text-xs font-bold text-white">In-Room Dining</h4>
            <p className="text-[10px] text-slate-400">24/7 Fine dining menu</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 space-y-2 hover:border-amber-500/40 transition-all cursor-pointer">
            <Sparkles className="h-5 w-5 text-cyan-400" />
            <h4 className="text-xs font-bold text-white">Spa & Wellness</h4>
            <p className="text-[10px] text-slate-400">Book massage & sauna</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 space-y-2 hover:border-amber-500/40 transition-all cursor-pointer">
            <MessageSquare className="h-5 w-5 text-purple-400" />
            <h4 className="text-xs font-bold text-white">AI Concierge</h4>
            <p className="text-[10px] text-slate-400">Chat with butler AI</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 space-y-2 hover:border-amber-500/40 transition-all cursor-pointer">
            <CreditCard className="h-5 w-5 text-emerald-400" />
            <h4 className="text-xs font-bold text-white">Express Checkout</h4>
            <p className="text-[10px] text-slate-400">View folio & pay</p>
          </div>
        </div>
      </div>
    </div>
  );
}
