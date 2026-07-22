'use client';

import React, { useState } from 'react';
import { 
  Building, 
  TrendingUp, 
  Users, 
  BedDouble, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  ArrowUpRight,
  Filter,
  Wrench,
  ChevronRight,
  ShieldAlert,
  Zap
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function DashboardPage() {
  const [selectedFloor, setSelectedFloor] = useState<number | 'ALL'>('ALL');
  const [roomFilter, setRoomFilter] = useState<string>('ALL');

  // Sample Recharts Data
  const revenueData = [
    { day: 'Mon', revenue: 38200, occupancy: 78 },
    { day: 'Tue', revenue: 41500, occupancy: 82 },
    { day: 'Wed', revenue: 44100, occupancy: 85 },
    { day: 'Thu', revenue: 46800, occupancy: 87 },
    { day: 'Fri', revenue: 54900, occupancy: 94 },
    { day: 'Sat', revenue: 58200, occupancy: 98 },
    { day: 'Sun', revenue: 48920, occupancy: 88 },
  ];

  const channelData = [
    { name: 'Direct Web', value: 45, color: '#D4AF37' },
    { name: 'Booking.com', value: 30, color: '#06B6D4' },
    { name: 'Corporate Direct', value: 15, color: '#10B981' },
    { name: 'Expedia / Agoda', value: 10, color: '#8B5CF6' },
  ];

  // Room Matrix Grid Data
  const [rooms, setRooms] = useState([
    { id: '101', floor: 1, type: 'Deluxe Ocean View', status: 'OCCUPIED_CLEAN', price: 280, guest: 'Sir Richard Branson' },
    { id: '102', floor: 1, type: 'Deluxe Ocean View', status: 'VACANT_DIRTY', price: 280, guest: null },
    { id: '103', floor: 1, type: 'Executive Suite', status: 'VACANT_CLEAN', price: 420, guest: null },
    { id: '104', floor: 1, type: 'Presidential Suite', status: 'OCCUPIED_CLEAN', price: 1200, guest: 'Elena Rostova' },
    { id: '201', floor: 2, type: 'Junior Suite', status: 'OCCUPIED_DIRTY', price: 350, guest: 'Dr. Aris Thorne' },
    { id: '202', floor: 2, type: 'Standard King', status: 'VACANT_CLEAN', price: 220, guest: null },
    { id: '203', floor: 2, type: 'Standard Double', status: 'OUT_OF_ORDER', price: 200, guest: null },
    { id: '204', floor: 2, type: 'Executive Suite', status: 'VACANT_CLEAN', price: 450, guest: null },
    { id: '301', floor: 3, type: 'Royal Penthouse', status: 'OCCUPIED_CLEAN', price: 2500, guest: 'Ambassador Vance' },
    { id: '302', floor: 3, type: 'Deluxe King', status: 'VACANT_DIRTY', price: 290, guest: null },
    { id: '303', floor: 3, type: 'Deluxe Double', status: 'VACANT_CLEAN', price: 270, guest: null },
    { id: '304', floor: 3, type: 'Junior Suite', status: 'OCCUPIED_CLEAN', price: 380, guest: 'Marcus Vance' },
  ]);

  const toggleRoomStatus = (roomId: string) => {
    setRooms(prev => prev.map(r => {
      if (r.id === roomId) {
        const nextStatus = 
          r.status === 'VACANT_DIRTY' ? 'VACANT_CLEAN' :
          r.status === 'VACANT_CLEAN' ? 'OCCUPIED_CLEAN' :
          r.status === 'OCCUPIED_CLEAN' ? 'OCCUPIED_DIRTY' : 'VACANT_DIRTY';
        return { ...r, status: nextStatus };
      }
      return r;
    }));
  };

  const filteredRooms = rooms.filter(r => {
    const matchFloor = selectedFloor === 'ALL' || r.floor === selectedFloor;
    const matchStatus = roomFilter === 'ALL' || r.status === roomFilter;
    return matchFloor && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-950 p-6 border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-500/30">
              Live Operations Control
            </span>
            <span className="text-xs text-slate-400">Wednesday, 22 July 2026</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white font-display">
            Davethan Grand Palace - London
          </h1>
          <p className="text-xs text-slate-300">
            Real-time occupancy, revenue yield optimization, and staff execution telemetry.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-2xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold">
            <Zap className="h-4 w-4" />
            <span>Express Check-in</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Occupancy Card */}
        <div className="glass-panel glass-panel-hover p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Occupancy Rate</span>
            <div className="rounded-xl bg-amber-500/20 p-2 text-amber-400 border border-amber-500/30">
              <BedDouble className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-black text-white font-display">88.4%</span>
            <span className="flex items-center text-xs font-bold text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5" /> +4.2%
            </span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-yellow-300 h-full w-[88.4%]" />
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 pt-1">
            <span>242 Occupied</span>
            <span>32 Vacant</span>
          </div>
        </div>

        {/* RevPAR Card */}
        <div className="glass-panel glass-panel-hover p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">RevPAR</span>
            <div className="rounded-xl bg-cyan-500/20 p-2 text-cyan-400 border border-cyan-500/30">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-black text-white font-display">$248.50</span>
            <span className="flex items-center text-xs font-bold text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5" /> +12.8%
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Yield Management Engine Active</p>
          <div className="text-[10px] text-cyan-400 font-mono">Target: $230.00 / night</div>
        </div>

        {/* Total Today's Revenue */}
        <div className="glass-panel glass-panel-hover p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Today's Revenue</span>
            <div className="rounded-xl bg-emerald-500/20 p-2 text-emerald-400 border border-emerald-500/30">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-black text-white font-display">$48,920</span>
            <span className="text-xs font-semibold text-amber-400">Pace: 104%</span>
          </div>
          <div className="flex text-[11px] justify-between text-slate-400 border-t border-white/5 pt-2">
            <span>Rooms: $38.4k</span>
            <span>POS & Spa: $10.5k</span>
          </div>
        </div>

        {/* Today's Arrivals / Departures */}
        <div className="glass-panel glass-panel-hover p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Turnover Pace</span>
            <div className="rounded-xl bg-purple-500/20 p-2 text-purple-400 border border-purple-500/30">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center pt-1">
            <div className="rounded-xl bg-slate-900/60 p-2 border border-white/5">
              <span className="text-[10px] text-slate-400 block uppercase">Arrivals</span>
              <span className="text-lg font-bold text-emerald-400">42 / 58</span>
            </div>
            <div className="rounded-xl bg-slate-900/60 p-2 border border-white/5">
              <span className="text-[10px] text-slate-400 block uppercase">Departures</span>
              <span className="text-lg font-bold text-amber-400">38 / 44</span>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Graph & Booking Channels Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 7-Day Revenue Area Chart */}
        <div className="lg:col-span-2 glass-panel p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white font-display">7-Day Financial Performance & Occupancy</h3>
              <p className="text-xs text-slate-400">Gross revenue vs occupancy trend analysis</p>
            </div>
            <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-[10px] font-bold text-amber-300 border border-amber-500/30">
              Real-time Analytics
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '0.75rem', color: '#FFF', fontSize: '12px' }} 
                />
                <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Booking Channel Distribution */}
        <div className="glass-panel p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white font-display">Booking Channel Mix</h3>
            <p className="text-xs text-slate-400">Direct vs OTA yield contribution</p>
          </div>

          <div className="h-44 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={channelData} 
                  cx="50%" 
                  cy="50%" 
                  innerRadius={50} 
                  outerRadius={75} 
                  paddingAngle={4} 
                  dataKey="value"
                >
                  {channelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '0.5rem', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 border-t border-white/5 pt-3">
            {channelData.map(c => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-slate-300">{c.name}</span>
                </div>
                <span className="font-bold text-white">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 2D Room Matrix Floorplan Simulator */}
      <div className="glass-panel p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white font-display">Live Interactive Room Matrix</h3>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                Click room to toggle status
              </span>
            </div>
            <p className="text-xs text-slate-400">Real-time room occupancy, cleaning telemetry, and maintenance locks</p>
          </div>

          {/* Filter Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 text-xs text-slate-400 bg-slate-900 border border-white/10 rounded-xl px-2.5 py-1">
              <Filter className="h-3.5 w-3.5 text-amber-400" />
              <span>Floor:</span>
              <select 
                value={selectedFloor} 
                onChange={(e) => setSelectedFloor(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-slate-900">All Floors</option>
                <option value={1} className="bg-slate-900">Floor 1</option>
                <option value={2} className="bg-slate-900">Floor 2</option>
                <option value={3} className="bg-slate-900">Floor 3</option>
              </select>
            </div>

            <div className="flex items-center gap-1 text-xs text-slate-400 bg-slate-900 border border-white/10 rounded-xl px-2.5 py-1">
              <span>Status:</span>
              <select 
                value={roomFilter} 
                onChange={(e) => setRoomFilter(e.target.value)}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-slate-900">All Statuses</option>
                <option value="VACANT_CLEAN" className="bg-slate-900">Vacant Clean</option>
                <option value="VACANT_DIRTY" className="bg-slate-900">Vacant Dirty</option>
                <option value="OCCUPIED_CLEAN" className="bg-slate-900">Occupied Clean</option>
                <option value="OUT_OF_ORDER" className="bg-slate-900">Out of Order</option>
              </select>
            </div>
          </div>
        </div>

        {/* Room Grid Display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-2">
          {filteredRooms.map((room) => {
            const isClean = room.status === 'VACANT_CLEAN';
            const isOccupied = room.status === 'OCCUPIED_CLEAN';
            const isDirty = room.status === 'VACANT_DIRTY' || room.status === 'OCCUPIED_DIRTY';
            const isOOO = room.status === 'OUT_OF_ORDER';

            const bgStyle = 
              isClean ? 'bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-500/60' :
              isOccupied ? 'bg-amber-500/10 border-amber-500/40 hover:border-amber-500/80 shadow-glow-gold' :
              isDirty ? 'bg-rose-500/10 border-rose-500/30 hover:border-rose-500/60' :
              'bg-slate-800/40 border-slate-700 hover:border-slate-500';

            const badgeText = 
              isClean ? 'VACANT CLEAN' :
              isOccupied ? 'OCCUPIED' :
              isDirty ? 'DIRTY' : 'OUT OF ORDER';

            const badgeColor = 
              isClean ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' :
              isOccupied ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' :
              isDirty ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' :
              'bg-slate-700 text-slate-300 border-slate-600';

            return (
              <div 
                key={room.id}
                onClick={() => toggleRoomStatus(room.id)}
                className={`cursor-pointer rounded-2xl border p-4 transition-all duration-200 ${bgStyle}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-lg font-black text-white">Room {room.id}</span>
                    <span className="text-[10px] text-slate-400">Fl. {room.floor}</span>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold border uppercase ${badgeColor}`}>
                    {badgeText}
                  </span>
                </div>

                <div className="text-xs font-semibold text-slate-300 truncate">{room.type}</div>
                <div className="flex items-center justify-between text-xs text-slate-400 mt-3 pt-2 border-t border-white/5">
                  <span>{room.guest ? room.guest : 'No Active Guest'}</span>
                  <span className="font-mono font-bold text-amber-400">${room.price}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
