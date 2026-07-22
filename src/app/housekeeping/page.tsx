'use client';

import React, { useState } from 'react';
import { 
  BaggageClaim, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  AlertTriangle, 
  Search, 
  UserCheck, 
  Shirt, 
  Package, 
  ShieldAlert,
  Wrench
} from 'lucide-react';

export default function HousekeepingPage() {
  const [activeTab, setActiveTab] = useState<'ROOMS' | 'LAUNDRY' | 'LOST_FOUND'>('ROOMS');

  const [housekeepingRooms, setHousekeepingRooms] = useState([
    { id: '102', type: 'Deluxe Ocean View', maid: 'Maria Santos', status: 'DIRTY', timer: '22 mins ago', priority: 'HIGH' },
    { id: '103', type: 'Executive Suite', maid: 'Elena Cruz', status: 'CLEAN', timer: 'Inspected 10m ago', priority: 'NORMAL' },
    { id: '201', type: 'Junior Suite', maid: 'Sofia Rossi', status: 'INSPECTION_REQUIRED', timer: 'Finished cleaning 5m ago', priority: 'URGENT' },
    { id: '302', type: 'Deluxe King', maid: 'Unassigned', status: 'DIRTY', timer: 'Checkout 45m ago', priority: 'HIGH' },
  ]);

  const [lostAndFound, setLostAndFound] = useState([
    { id: 'LF-104', item: 'Apple AirPods Max (Silver)', room: 'Room 402', foundBy: 'Maria Santos', date: '21 Jul 2026', status: 'SECURED IN VAULT' },
    { id: 'LF-105', item: 'Rolex Submariner Watch Box', room: 'Suite 301', foundBy: 'Elena Cruz', date: '20 Jul 2026', status: 'CLAIMED BY GUEST' },
  ]);

  const toggleRoomStatus = (roomId: string) => {
    setHousekeepingRooms(prev => prev.map(r => {
      if (r.id === roomId) {
        const next = r.status === 'DIRTY' ? 'INSPECTION_REQUIRED' : r.status === 'INSPECTION_REQUIRED' ? 'CLEAN' : 'DIRTY';
        return { ...r, status: next };
      }
      return r;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">Housekeeping & Operations</h1>
            <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-xs font-bold text-cyan-300 border border-cyan-500/30">
              Maid Roster Active
            </span>
          </div>
          <p className="text-xs text-slate-400">Live room cleaning dispatch, inspection approvals, lost & found logging</p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 border border-white/10 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('ROOMS')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${activeTab === 'ROOMS' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            Room Cleaning Status
          </button>
          <button 
            onClick={() => setActiveTab('LAUNDRY')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${activeTab === 'LAUNDRY' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            Laundry Queue
          </button>
          <button 
            onClick={() => setActiveTab('LOST_FOUND')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${activeTab === 'LOST_FOUND' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            Lost & Found
          </button>
        </div>
      </div>

      {activeTab === 'ROOMS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {housekeepingRooms.map((r) => {
            const isDirty = r.status === 'DIRTY';
            const isInspect = r.status === 'INSPECTION_REQUIRED';
            const isClean = r.status === 'CLEAN';

            const borderStyle = isDirty ? 'border-rose-500/40 bg-rose-500/5' : isInspect ? 'border-amber-500/40 bg-amber-500/5' : 'border-emerald-500/40 bg-emerald-500/5';
            const badgeColor = isDirty ? 'bg-rose-500/20 text-rose-300' : isInspect ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300';

            return (
              <div key={r.id} className={`rounded-2xl border p-5 space-y-4 glass-panel ${borderStyle}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xl font-black text-white">Room {r.id}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase border ${badgeColor}`}>
                    {r.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-semibold text-slate-300 block">{r.type}</span>
                  <span className="text-[11px] text-slate-400 block">Assigned Maid: <span className="text-white font-bold">{r.maid}</span></span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/5 pt-3">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3 text-amber-400" /> {r.timer}
                  </span>
                  <span className="font-bold text-amber-400">{r.priority} PRIORITY</span>
                </div>

                <button 
                  onClick={() => toggleRoomStatus(r.id)}
                  className="w-full rounded-xl bg-slate-900 border border-white/10 py-2 text-xs font-bold text-amber-300 hover:border-amber-500/50 transition-all"
                >
                  Advance Room Status
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'LOST_FOUND' && (
        <div className="glass-panel p-6 space-y-4">
          <h3 className="text-sm font-bold text-white font-display">Secured Lost & Found Log</h3>
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 text-slate-400 uppercase font-mono border-b border-white/10">
              <tr>
                <th className="p-3">Log ID</th>
                <th className="p-3">Item Description</th>
                <th className="p-3">Location Found</th>
                <th className="p-3">Logged By</th>
                <th className="p-3">Date</th>
                <th className="p-3">Vault Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {lostAndFound.map((item) => (
                <tr key={item.id} className="hover:bg-white/5">
                  <td className="p-3 font-mono font-bold text-amber-400">{item.id}</td>
                  <td className="p-3 font-bold text-white">{item.item}</td>
                  <td className="p-3">{item.room}</td>
                  <td className="p-3">{item.foundBy}</td>
                  <td className="p-3 text-slate-400">{item.date}</td>
                  <td className="p-3">
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
