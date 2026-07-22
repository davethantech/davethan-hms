'use client';

import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Globe, 
  Bell, 
  Moon, 
  Sun, 
  Sparkles, 
  Search,
  UserCheck,
  ChevronDown,
  Lock,
  Layers
} from 'lucide-react';

interface NavigationProps {
  currentRole: string;
  onRoleChange: (role: string) => void;
  currentTenant: string;
  onTenantChange: (tenant: string) => void;
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
  onOpenAiDrawer: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentRole,
  onRoleChange,
  currentTenant,
  onTenantChange,
  theme,
  onThemeToggle,
  onOpenAiDrawer
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [currency, setCurrency] = useState('USD ($)');

  const tenants = [
    { id: 't1', name: 'Davethan Grand Palace - London', code: 'DGP-LDN' },
    { id: 't2', name: 'Davethan Riviera Resort - Dubai', code: 'DRR-DXB' },
    { id: 't3', name: 'Davethan Skylight Towers - Tokyo', code: 'DST-TYO' },
  ];

  const roles = [
    'System Administrator',
    'General Manager',
    'Front Office Manager',
    'Receptionist',
    'Housekeeping Manager',
    'Restaurant POS Staff',
    'Finance Manager',
    'Guest'
  ];

  const alerts = [
    { id: 1, title: 'VIP Arrival', desc: 'Ambassador Alex Vance checking into Penthouse 801 at 14:00', time: '5m ago', type: 'vip' },
    { id: 2, title: 'KDS Alert', desc: 'Table 14 order pending over 18 mins', time: '12m ago', type: 'warning' },
    { id: 3, title: 'Low Stock', desc: 'Moët & Chandon Vintage inventory below minimum threshold', time: '35m ago', type: 'info' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl px-4 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-amber-600 to-yellow-700 shadow-glow-gold">
            <Building2 className="h-6 w-6 text-slate-950 font-bold" />
            <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 border-2 border-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-white">DAVETHAN</span>
              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-400 border border-amber-500/30">HMS ENTERPRISE</span>
            </div>
            <p className="text-xs text-slate-400">Next-Gen Hotel Management Platform</p>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search guests, reservation #, room 402, or ask AI (Press Ctrl+K)..."
              className="w-full rounded-xl bg-slate-900/90 border border-white/10 pl-9 pr-12 py-1.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
            />
            <button 
              onClick={onOpenAiDrawer}
              className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded-lg bg-amber-500/20 px-2 py-0.5 text-[10px] font-medium text-amber-400 hover:bg-amber-500/30 border border-amber-500/30 transition-all"
            >
              <Sparkles className="h-3 w-3" />
              <span>AI</span>
            </button>
          </div>
        </div>

        {/* Controls Header */}
        <div className="flex items-center gap-3">
          {/* Multi-Tenant Property Selector */}
          <div className="hidden lg:flex items-center gap-2 rounded-xl bg-slate-900/80 border border-white/10 px-3 py-1.5 text-xs">
            <Layers className="h-4 w-4 text-amber-400" />
            <select 
              value={currentTenant} 
              onChange={(e) => onTenantChange(e.target.value)}
              className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer"
            >
              {tenants.map(t => (
                <option key={t.id} value={t.id} className="bg-slate-900 text-slate-200">{t.name}</option>
              ))}
            </select>
          </div>

          {/* RBAC Role Switcher */}
          <div className="flex items-center gap-2 rounded-xl bg-slate-900/80 border border-amber-500/30 px-3 py-1.5 text-xs">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            <select 
              value={currentRole} 
              onChange={(e) => onRoleChange(e.target.value)}
              className="bg-transparent text-amber-300 font-medium focus:outline-none cursor-pointer"
            >
              {roles.map(r => (
                <option key={r} value={r} className="bg-slate-900 text-slate-200">{r}</option>
              ))}
            </select>
          </div>

          {/* Currency Toggle */}
          <button 
            onClick={() => setCurrency(prev => prev.includes('USD') ? 'EUR (€)' : prev.includes('EUR') ? 'INR (₹)' : 'USD ($)')}
            className="hidden sm:flex items-center gap-1 rounded-xl bg-slate-900/80 border border-white/10 px-2.5 py-1.5 text-xs font-mono text-slate-300 hover:border-white/20 transition-all"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            <span>{currency}</span>
          </button>

          {/* AI Drawer Trigger */}
          <button 
            onClick={onOpenAiDrawer}
            className="relative flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-600/20 border border-amber-500/40 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:shadow-glow-gold transition-all"
          >
            <Sparkles className="h-4 w-4 text-amber-400 animate-spin-slow" />
            <span className="hidden sm:inline">AI Suite</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative rounded-xl bg-slate-900/80 border border-white/10 p-2 text-slate-300 hover:text-white hover:border-white/20 transition-all"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-slate-950">3</span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-2xl p-4 shadow-2xl z-50">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Live System Alerts</h4>
                  <span className="text-[10px] text-amber-400 font-medium">3 Unread</span>
                </div>
                <div className="space-y-2.5">
                  {alerts.map(a => (
                    <div key={a.id} className="rounded-xl bg-slate-800/50 p-2.5 border border-white/5 hover:border-white/10 transition-all">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-white">{a.title}</span>
                        <span className="text-[10px] text-slate-400">{a.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 mt-1">{a.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button 
            onClick={onThemeToggle}
            className="rounded-xl bg-slate-900/80 border border-white/10 p-2 text-slate-300 hover:text-white transition-all"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-cyan-400" />}
          </button>
        </div>
      </div>
    </header>
  );
};
