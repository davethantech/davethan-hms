'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  CalendarDays, 
  KeyRound, 
  Sparkles, 
  UtensilsCrossed, 
  Boxes, 
  Users, 
  UserCheck, 
  CircleDollarSign, 
  BrainCircuit, 
  Settings, 
  Smartphone,
  BaggageClaim,
  Wrench,
  ChevronRight
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Reservations', path: '/reservations', icon: CalendarDays, badge: 'Live Grid' },
    { name: 'Front Desk', path: '/front-desk', icon: KeyRound, badge: 'Digital Key' },
    { name: 'Housekeeping', path: '/housekeeping', icon: BaggageClaim },
    { name: 'Restaurant POS & KDS', path: '/pos', icon: UtensilsCrossed, badge: 'Orders' },
    { name: 'Inventory & Procurement', path: '/inventory', icon: Boxes },
    { name: 'CRM & Loyalty', path: '/crm', icon: Users },
    { name: 'HR & Payroll', path: '/hr', icon: UserCheck },
    { name: 'Finance & Night Audit', path: '/finance', icon: CircleDollarSign, badge: 'Audit' },
    { name: 'AI Suite', path: '/ai-suite', icon: BrainCircuit, badge: 'AI Pro' },
    { name: 'Guest Portal', path: '/guest-portal', icon: Smartphone },
    { name: 'Admin Panel', path: '/admin', icon: Settings },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-white/10 bg-slate-950/60 backdrop-blur-xl p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-61px)]">
      <div className="space-y-6">
        <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
          Enterprise Modules
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path || (pathname === '/' && item.path === '/dashboard');

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition-all ${
                  isActive 
                    ? 'bg-gradient-to-r from-amber-500/20 to-yellow-600/10 text-amber-300 border border-amber-500/30 shadow-glow-gold' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`h-4 w-4 transition-transform group-hover:scale-110 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.name}</span>
                </div>
                
                {item.badge ? (
                  <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[9px] font-semibold text-amber-400 border border-amber-500/30">
                    {item.badge}
                  </span>
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 text-slate-400 transition-opacity" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Property Status Footer Widget */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-slate-400">System Status</span>
          <span className="flex items-center gap-1 text-emerald-400 font-medium">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            Operational
          </span>
        </div>
        <div className="text-[10px] text-slate-400 flex justify-between pt-1 border-t border-white/5">
          <span>v2.5.0 Enterprise</span>
          <span className="font-mono text-amber-400">Latency: 14ms</span>
        </div>
      </div>
    </aside>
  );
};
