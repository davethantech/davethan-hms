'use client';

import React, { useState } from 'react';
import { Settings, ShieldCheck, Key, Layers, Users, CreditCard, Lock, Activity } from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'PROPERTIES' | 'ROLES' | 'API_KEYS' | 'AUDIT'>('PROPERTIES');

  const [properties, setProperties] = useState([
    { id: 'PROP-01', name: 'Davethan Grand Palace - London', rooms: 274, country: 'United Kingdom', currency: 'GBP (£)', status: 'ACTIVE' },
    { id: 'PROP-02', name: 'Davethan Riviera Resort - Dubai', rooms: 380, country: 'United Arab Emirates', currency: 'USD ($)', status: 'ACTIVE' },
    { id: 'PROP-03', name: 'Davethan Skylight Towers - Tokyo', rooms: 190, country: 'Japan', currency: 'JPY (¥)', status: 'ACTIVE' },
  ]);

  const [auditLogs, setAuditLogs] = useState([
    { id: 'LOG-891', user: 'General Manager (admin@davethan.com)', action: 'Modified Rate Plan for Executive Suite', ip: '192.168.1.45', time: '10m ago' },
    { id: 'LOG-892', user: 'Front Desk Staff (reception@davethan.com)', action: 'Encoded Keycard for Room 301', ip: '192.168.1.12', time: '22m ago' },
    { id: 'LOG-893', user: 'Night Auditor (system.cron)', action: 'Executed Daily Financial Close', ip: '127.0.0.1', time: '04:00 AM' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">System Administration & Multi-Tenant Control</h1>
            <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-xs font-bold text-purple-300 border border-purple-500/30">
              Commercial SaaS Tier
            </span>
          </div>
          <p className="text-xs text-slate-400">Manage multi-property deployment, RBAC permissions, API keys, and audit trails</p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 border border-white/10 p-1 rounded-xl">
          <button onClick={() => setActiveTab('PROPERTIES')} className={`px-3 py-1.5 text-xs font-bold rounded-lg ${activeTab === 'PROPERTIES' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}>
            Properties
          </button>
          <button onClick={() => setActiveTab('ROLES')} className={`px-3 py-1.5 text-xs font-bold rounded-lg ${activeTab === 'ROLES' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}>
            RBAC Matrix
          </button>
          <button onClick={() => setActiveTab('API_KEYS')} className={`px-3 py-1.5 text-xs font-bold rounded-lg ${activeTab === 'API_KEYS' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}>
            API Keys
          </button>
          <button onClick={() => setActiveTab('AUDIT')} className={`px-3 py-1.5 text-xs font-bold rounded-lg ${activeTab === 'AUDIT' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}>
            Audit Logs
          </button>
        </div>
      </div>

      {activeTab === 'PROPERTIES' && (
        <div className="glass-panel p-6 space-y-4">
          <h3 className="text-sm font-bold text-white font-display">Multi-Property Global Portfolio</h3>
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 text-slate-400 uppercase font-mono border-b border-white/10">
              <tr>
                <th className="p-3">Property ID</th>
                <th className="p-3">Hotel Name</th>
                <th className="p-3">Country</th>
                <th className="p-3 text-right">Room Capacity</th>
                <th className="p-3">Default Currency</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {properties.map(p => (
                <tr key={p.id} className="hover:bg-white/5">
                  <td className="p-3 font-mono font-bold text-amber-400">{p.id}</td>
                  <td className="p-3 font-bold text-white">{p.name}</td>
                  <td className="p-3 text-slate-300">{p.country}</td>
                  <td className="p-3 text-right font-mono font-bold text-white">{p.rooms}</td>
                  <td className="p-3 font-mono text-cyan-300">{p.currency}</td>
                  <td className="p-3">
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'AUDIT' && (
        <div className="glass-panel p-6 space-y-4">
          <h3 className="text-sm font-bold text-white font-display">Security Audit Log Telemetry</h3>
          <div className="space-y-2">
            {auditLogs.map(l => (
              <div key={l.id} className="flex items-center justify-between rounded-xl bg-slate-900/60 p-3 border border-white/5 text-xs">
                <div>
                  <span className="font-mono font-bold text-amber-400 mr-2">{l.id}</span>
                  <span className="text-white font-semibold">{l.action}</span>
                  <span className="text-slate-400 block text-[10px]">by {l.user} • IP: {l.ip}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{l.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
