'use client';

import React, { useState } from 'react';
import { 
  CalendarDays, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  User, 
  BedDouble, 
  DollarSign,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';

export default function ReservationsPage() {
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'GRID' | 'LIST' | 'WAITLIST'>('GRID');

  // Reservation list data
  const [reservations, setReservations] = useState([
    { id: 'RES-89201', guest: 'Dr. Aris Thorne', type: 'Executive Suite', room: '104', dates: '22 Jul - 26 Jul', status: 'CONFIRMED', source: 'Direct Web', total: 1680 },
    { id: 'RES-89202', guest: 'Ambassador Alex Vance', type: 'Royal Penthouse', room: '301', dates: '22 Jul - 28 Jul', status: 'CHECKED_IN', source: 'Corporate (Amex Global)', total: 15000 },
    { id: 'RES-89203', guest: 'Elena Rostova', type: 'Deluxe Ocean View', room: '101', dates: '23 Jul - 25 Jul', status: 'CONFIRMED', source: 'Booking.com', total: 560 },
    { id: 'RES-89204', guest: 'Sir Richard Branson', type: 'Junior Suite', room: '201', dates: '24 Jul - 29 Jul', status: 'CONFIRMED', source: 'VIP Travel Agent', total: 1750 },
  ]);

  // Form State for new Walk-in / Reservation
  const [newGuest, setNewGuest] = useState('');
  const [newRoomType, setNewRoomType] = useState('Executive Suite');
  const [newTotal, setNewTotal] = useState('840');

  const handleCreateReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuest) return;

    const newRes = {
      id: `RES-${Math.floor(10000 + Math.random() * 90000)}`,
      guest: newGuest,
      type: newRoomType,
      room: '204',
      dates: '22 Jul - 25 Jul',
      status: 'CONFIRMED',
      source: 'Walk-in Front Desk',
      total: Number(newTotal)
    };

    setReservations([newRes, ...reservations]);
    setNewGuest('');
    setShowModal(false);
  };

  const timelineDays = ['Wed 22', 'Thu 23', 'Fri 24', 'Sat 25', 'Sun 26', 'Mon 27', 'Tue 28'];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">Reservation & Rate Matrix</h1>
            <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-300 border border-amber-500/30">
              Live Gantt Control
            </span>
          </div>
          <p className="text-xs text-slate-400">Manage individual bookings, corporate allocations, and Gantt timeline grid</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex rounded-xl bg-slate-900 border border-white/10 p-1">
            <button 
              onClick={() => setActiveTab('GRID')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${activeTab === 'GRID' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              Timeline Grid
            </button>
            <button 
              onClick={() => setActiveTab('LIST')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${activeTab === 'LIST' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              List View
            </button>
          </div>

          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold"
          >
            <Plus className="h-4 w-4" />
            <span>New Reservation</span>
          </button>
        </div>
      </div>

      {/* Gantt Timeline Availability Grid */}
      {activeTab === 'GRID' && (
        <div className="glass-panel p-6 space-y-4 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[700px] mb-2">
            <div className="flex items-center gap-2">
              <button className="rounded-lg bg-slate-900 border border-white/10 p-1 text-slate-300 hover:text-white">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-bold text-white font-mono">July 22, 2026 - July 28, 2026</span>
              <button className="rounded-lg bg-slate-900 border border-white/10 p-1 text-slate-300 hover:text-white">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-amber-500" />
                <span className="text-slate-300">Checked-In</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-cyan-500" />
                <span className="text-slate-300">Confirmed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-purple-500" />
                <span className="text-slate-300">VIP Group</span>
              </div>
            </div>
          </div>

          {/* Timeline Columns Header */}
          <div className="min-w-[700px] grid grid-cols-8 gap-2 border-b border-white/10 pb-3 text-xs font-bold text-slate-400 uppercase">
            <div>Room</div>
            {timelineDays.map(d => (
              <div key={d} className="text-center font-mono text-slate-300">{d}</div>
            ))}
          </div>

          {/* Room Gantt Rows */}
          <div className="min-w-[700px] space-y-3 pt-2">
            {/* Room 101 */}
            <div className="grid grid-cols-8 gap-2 items-center text-xs">
              <div className="font-mono font-bold text-white bg-slate-900/80 p-2 rounded-xl border border-white/5">
                101 - Exec
              </div>
              <div className="col-span-3 bg-amber-500/20 border border-amber-500/40 rounded-xl p-2 text-amber-300 font-semibold truncate shadow-glow-gold flex items-center justify-between">
                <span>Dr. Aris Thorne</span>
                <span className="text-[10px] bg-amber-500/30 px-1.5 py-0.5 rounded">CI</span>
              </div>
              <div className="col-span-2 bg-cyan-500/20 border border-cyan-500/40 rounded-xl p-2 text-cyan-300 font-semibold truncate">
                Elena Rostova
              </div>
              <div className="col-span-2 text-center text-slate-400 font-mono text-[10px]">Available</div>
            </div>

            {/* Room 201 */}
            <div className="grid grid-cols-8 gap-2 items-center text-xs">
              <div className="font-mono font-bold text-white bg-slate-900/80 p-2 rounded-xl border border-white/5">
                201 - Suite
              </div>
              <div className="col-span-2 text-center text-slate-400 font-mono text-[10px]">Cleaning</div>
              <div className="col-span-5 bg-purple-500/20 border border-purple-500/40 rounded-xl p-2 text-purple-300 font-semibold truncate">
                Sir Richard Branson (VIP Group)
              </div>
            </div>

            {/* Room 301 */}
            <div className="grid grid-cols-8 gap-2 items-center text-xs">
              <div className="font-mono font-bold text-white bg-slate-900/80 p-2 rounded-xl border border-white/5">
                301 - Pent
              </div>
              <div className="col-span-6 bg-amber-500/20 border border-amber-500/40 rounded-xl p-2 text-amber-300 font-semibold truncate">
                Ambassador Vance (Government Diplomatic Rate)
              </div>
              <div className="col-span-1 text-center text-slate-400 font-mono text-[10px]">Vacant</div>
            </div>
          </div>
        </div>
      )}

      {/* Reservation Table View */}
      {activeTab === 'LIST' && (
        <div className="glass-panel p-6 overflow-x-auto space-y-4">
          <div className="flex items-center justify-between mb-4">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Filter by guest or RES ID..."
                className="w-full rounded-xl bg-slate-900 border border-white/10 pl-9 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500/50"
              />
            </div>
          </div>

          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase font-mono border-b border-white/10">
              <tr>
                <th className="p-3">RES ID</th>
                <th className="p-3">Guest Name</th>
                <th className="p-3">Room & Type</th>
                <th className="p-3">Dates</th>
                <th className="p-3">Channel Source</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Total Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {reservations.map((r) => (
                <tr key={r.id} className="hover:bg-white/5 transition-all">
                  <td className="p-3 font-mono font-bold text-amber-400">{r.id}</td>
                  <td className="p-3 font-bold text-white">{r.guest}</td>
                  <td className="p-3">Room {r.room} ({r.type})</td>
                  <td className="p-3 text-slate-400 font-mono">{r.dates}</td>
                  <td className="p-3 text-cyan-300">{r.source}</td>
                  <td className="p-3">
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                      {r.status}
                    </span>
                  </td>
                  <td className="p-3 text-right font-mono font-bold text-white">${r.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* New Reservation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="w-full max-w-lg rounded-3xl border border-amber-500/30 bg-slate-900 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-400" />
                <span>Create Walk-In Reservation</span>
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateReservation} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Guest Full Name</label>
                <input 
                  type="text" 
                  value={newGuest}
                  onChange={(e) => setNewGuest(e.target.value)}
                  placeholder="e.g. Lady Sarah Connor"
                  className="w-full rounded-xl bg-slate-950 border border-white/10 p-2.5 text-white focus:border-amber-500/50"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Room Type</label>
                  <select 
                    value={newRoomType}
                    onChange={(e) => setNewRoomType(e.target.value)}
                    className="w-full rounded-xl bg-slate-950 border border-white/10 p-2.5 text-white focus:border-amber-500/50"
                  >
                    <option value="Executive Suite">Executive Suite ($420/night)</option>
                    <option value="Deluxe Ocean View">Deluxe Ocean View ($280/night)</option>
                    <option value="Presidential Suite">Presidential Suite ($1200/night)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Total Rate ($)</label>
                  <input 
                    type="number" 
                    value={newTotal}
                    onChange={(e) => setNewTotal(e.target.value)}
                    className="w-full rounded-xl bg-slate-950 border border-white/10 p-2.5 text-white focus:border-amber-500/50"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-white/10">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="rounded-xl bg-amber-500 px-5 py-2 font-bold text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold"
                >
                  Confirm & Block Room
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
