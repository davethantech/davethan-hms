'use client';

import React, { useState } from 'react';
import { 
  KeyRound, 
  UserCheck, 
  CreditCard, 
  FileText, 
  CheckCircle2, 
  QrCode, 
  Sparkles, 
  ShieldCheck, 
  Wifi,
  Smartphone,
  Lock,
  RefreshCw,
  Printer
} from 'lucide-react';

export default function FrontDeskPage() {
  const [selectedGuest, setSelectedGuest] = useState({
    name: 'Ambassador Alex Vance',
    resId: 'RES-89202',
    room: '301 - Royal Penthouse',
    checkIn: '22 Jul 2026',
    checkOut: '28 Jul 2026',
    idStatus: 'VERIFIED (PASSPORT GBR-901248)',
    folioBalance: 4250.00,
    vipStatus: 'PLATINUM DIPLOMATIC'
  });

  const [signature, setSignature] = useState(false);
  const [keyEncoded, setKeyEncoded] = useState(false);
  const [isEncoding, setIsEncoding] = useState(false);

  const handleEncodeKey = () => {
    setIsEncoding(true);
    setTimeout(() => {
      setIsEncoding(false);
      setKeyEncoded(true);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">Front Desk & Express Check-In</h1>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300 border border-emerald-500/30">
              ID & Key Encoder Ready
            </span>
          </div>
          <p className="text-xs text-slate-400">Digital signature collection, guest ID verification, and NFC keycard encoding</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-xl bg-slate-900 border border-white/10 px-3 py-2 text-xs text-slate-200 hover:text-white">
            <Printer className="h-4 w-4 text-slate-400" />
            <span>Print Registration Card</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Guest Profile & Check-in Control */}
        <div className="lg:col-span-2 space-y-6">
          {/* Guest Summary Card */}
          <div className="glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 font-extrabold text-lg">
                  AV
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-display">{selectedGuest.name}</h3>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-amber-400 font-semibold">{selectedGuest.vipStatus}</span>
                    <span className="text-slate-400">• {selectedGuest.resId}</span>
                  </div>
                </div>
              </div>

              <span className="rounded-xl bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                CHECKED-IN
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="rounded-xl bg-slate-900/80 p-3 border border-white/5 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Assigned Suite</span>
                <span className="font-mono font-bold text-white block">{selectedGuest.room}</span>
              </div>
              <div className="rounded-xl bg-slate-900/80 p-3 border border-white/5 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Check-In Date</span>
                <span className="font-mono text-slate-200 block">{selectedGuest.checkIn}</span>
              </div>
              <div className="rounded-xl bg-slate-900/80 p-3 border border-white/5 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Check-Out Date</span>
                <span className="font-mono text-slate-200 block">{selectedGuest.checkOut}</span>
              </div>
              <div className="rounded-xl bg-slate-900/80 p-3 border border-white/5 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Folio Balance</span>
                <span className="font-mono font-bold text-amber-400 block">${selectedGuest.folioBalance.toFixed(2)}</span>
              </div>
            </div>

            {/* Passport ID Verification Box */}
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                  <span className="text-xs font-bold text-white uppercase">ID Verification Status</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-400">{selectedGuest.idStatus}</span>
              </div>
              <p className="text-[11px] text-slate-300">
                Biometric passport OCR scan passed. Interpol security database check clear.
              </p>
            </div>

            {/* Digital Signature Pad Simulator */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300">Guest Digital Registration Signature</label>
                {signature && (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Signed Digitally
                  </span>
                )}
              </div>
              <div 
                onClick={() => setSignature(true)}
                className={`cursor-pointer rounded-2xl border border-dashed p-6 text-center transition-all ${
                  signature ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-white/20 bg-slate-900/50 hover:border-amber-500/50'
                }`}
              >
                {signature ? (
                  <div className="font-mono text-xl font-bold italic text-emerald-300 tracking-wider">
                    Alex Vance (Digitally Verified Signature)
                  </div>
                ) : (
                  <div className="text-xs text-slate-400">
                    Click to sign guest registration agreement on tablet screen
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Virtual Door Lock & NFC Encoder Simulator */}
        <div className="space-y-6">
          <div className="glass-panel p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <KeyRound className="h-5 w-5 text-amber-400" />
              <h3 className="text-sm font-bold text-white font-display">NFC Key Card & Mobile Key Encoder</h3>
            </div>

            {/* Visual Hardware Key Card Encoder */}
            <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-center space-y-4 relative overflow-hidden shadow-2xl">
              <div className="relative mx-auto flex h-24 w-36 items-center justify-center rounded-2xl border border-amber-500/40 bg-slate-900/90 shadow-glow-gold">
                <Wifi className={`h-8 w-8 ${isEncoding ? 'text-amber-400 animate-ping' : keyEncoded ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span className="absolute bottom-2 font-mono text-[9px] text-amber-400">NFC ENCODER 402</span>
              </div>

              <div>
                <span className="text-xs font-bold text-white block">Room 301 - Royal Penthouse</span>
                <span className="text-[10px] text-slate-400 font-mono">RFID Keycode: 9812-4019-AX</span>
              </div>

              <button 
                onClick={handleEncodeKey}
                disabled={isEncoding}
                className="w-full rounded-xl bg-amber-500 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold flex items-center justify-center gap-2"
              >
                {isEncoding ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Writing RFID Encryption...</span>
                  </>
                ) : keyEncoded ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-slate-950" />
                    <span>Key Card Encoded Successfully</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="h-4 w-4" />
                    <span>Encode Key Card Now</span>
                  </>
                )}
              </button>
            </div>

            {/* Send Mobile Key to Phone */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone className="h-5 w-5 text-cyan-400" />
                <div>
                  <span className="text-xs font-bold text-white block">Send Apple Wallet / Google Key</span>
                  <span className="text-[10px] text-slate-400">+44 7700 900077</span>
                </div>
              </div>
              <button className="rounded-xl bg-cyan-500/20 px-3 py-1.5 text-xs font-bold text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/30">
                Send SMS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
