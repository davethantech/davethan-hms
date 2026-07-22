'use client';

import React, { useState } from 'react';
import { BrainCircuit, Sparkles, TrendingUp, DollarSign, Search, Bot, CheckCircle2, ArrowRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function AiSuitePage() {
  const [nlQuery, setNlQuery] = useState('Show RevPAR projection for upcoming weekend concert event');
  const [queryOutput, setQueryOutput] = useState<string | null>(
    'AI Model Predicts: Saturday night demand spike (+42%). Recommended Room Rate for Executive Suite: $480.00 (Base: $420.00). Projected Revenue Lift: +$14,200.'
  );

  const forecastData = [
    { date: 'Jul 22', predictedRevPAR: 248, actualRevPAR: 245 },
    { date: 'Jul 23', predictedRevPAR: 255, actualRevPAR: 258 },
    { date: 'Jul 24', predictedRevPAR: 280, actualRevPAR: null },
    { date: 'Jul 25', predictedRevPAR: 320, actualRevPAR: null },
    { date: 'Jul 26', predictedRevPAR: 310, actualRevPAR: null },
    { date: 'Jul 27', predictedRevPAR: 260, actualRevPAR: null },
    { date: 'Jul 28', predictedRevPAR: 250, actualRevPAR: null },
  ];

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQueryOutput(`Processing natural language telemetry for "${nlQuery}"... Generated SQL Query: SELECT SUM(total_amount), room_type FROM reservations WHERE check_in >= '2026-07-25' GROUP BY room_type; Result: High confidence demand forecast generated.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">AI Suite & Predictive Analytics</h1>
            <span className="rounded-full bg-gradient-to-r from-amber-500/30 to-yellow-500/30 px-2.5 py-0.5 text-xs font-bold text-amber-300 border border-amber-500/40">
              Davethan Neural Engine v2.5
            </span>
          </div>
          <p className="text-xs text-slate-400">Dynamic smart pricing, 30-day RevPAR forecasting, natural language data queries</p>
        </div>
      </div>

      {/* NL Query Bar */}
      <div className="glass-panel p-6 space-y-4">
        <h3 className="text-sm font-bold text-white font-display flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span>Natural Language BI & Query Engine</span>
        </h3>
        <form onSubmit={handleQuerySubmit} className="flex gap-2">
          <input 
            type="text" 
            value={nlQuery}
            onChange={(e) => setNlQuery(e.target.value)}
            className="flex-1 rounded-xl bg-slate-900 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500/50"
            placeholder="Type any operational query e.g. Show top 5 VIP guests staying this month..."
          />
          <button type="submit" className="rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold flex items-center gap-1.5">
            <span>Query AI</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {queryOutput && (
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs text-amber-200 font-mono leading-relaxed">
            {queryOutput}
          </div>
        )}
      </div>

      {/* Forecast Graph */}
      <div className="glass-panel p-6 space-y-4">
        <h3 className="text-sm font-bold text-white font-display">AI 7-Day RevPAR Predictive Yield Curve</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData}>
              <XAxis dataKey="date" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `$${v}`} />
              <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderRadius: '0.75rem', fontSize: '11px' }} />
              <Area type="monotone" dataKey="predictedRevPAR" stroke="#D4AF37" strokeWidth={3} fill="#D4AF37" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
