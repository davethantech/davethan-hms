'use client';

import React, { useState } from 'react';
import { 
  UtensilsCrossed, 
  Clock, 
  CheckCircle2, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  BedDouble, 
  Flame,
  ChefHat,
  Sparkles
} from 'lucide-react';

export default function PosPage() {
  const [activeView, setActiveView] = useState<'POS' | 'KDS'>('POS');
  const [selectedTable, setSelectedTable] = useState<string>('Table 04');

  const menuCategories = ['All Items', 'Starters', 'Mains & Steaks', 'Fine Wine', 'Desserts'];
  const [activeCategory, setActiveCategory] = useState('Mains & Steaks');

  const menuItems = [
    { id: 1, name: 'Wagyu A5 Ribeye (300g)', price: 145, category: 'Mains & Steaks' },
    { id: 2, name: 'Pan-Seared Chilean Sea Bass', price: 68, category: 'Mains & Steaks' },
    { id: 3, name: 'Black Truffle Tagliatelle', price: 42, category: 'Mains & Steaks' },
    { id: 4, name: 'Oscietra Caviar (50g)', price: 210, category: 'Starters' },
    { id: 5, name: 'Château Margaux 2015', price: 450, category: 'Fine Wine' },
    { id: 6, name: 'Dom Pérignon Vintage 2012', price: 380, category: 'Fine Wine' },
  ];

  const [cart, setCart] = useState<{ id: number; name: string; price: number; qty: number }[]>([
    { id: 1, name: 'Wagyu A5 Ribeye (300g)', price: 145, qty: 2 },
    { id: 5, name: 'Château Margaux 2015', price: 450, qty: 1 }
  ]);

  const [kdsTickets, setKdsTickets] = useState([
    { id: 'TKT-901', table: 'Table 04', waiter: 'Marco V.', items: ['2x Wagyu A5 Ribeye (Medium Rare)', '1x Château Margaux 2015'], time: '14m ago', status: 'COOKING' },
    { id: 'TKT-902', table: 'Table 08', waiter: 'Sarah L.', items: ['1x Chilean Sea Bass', '1x Truffle Pasta'], time: '6m ago', status: 'READY' },
  ]);

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const subtotal = cart.reduce((acc, i) => acc + (i.price * i.qty), 0);
  const tax = subtotal * 0.125;
  const grandTotal = subtotal + tax;

  const sendToKds = () => {
    if (cart.length === 0) return;
    const newTicket = {
      id: `TKT-${Math.floor(100 + Math.random() * 900)}`,
      table: selectedTable,
      waiter: 'Staff POS',
      items: cart.map(i => `${i.qty}x ${i.name}`),
      time: 'Just now',
      status: 'COOKING'
    };
    setKdsTickets([newTicket, ...kdsTickets]);
    setCart([]);
    alert(`Order sent to KDS for ${selectedTable}! Total: $${grandTotal.toFixed(2)}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">Restaurant POS & Kitchen Display (KDS)</h1>
            <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-300 border border-amber-500/30">
              Live Kitchen Sync
            </span>
          </div>
          <p className="text-xs text-slate-400">Touch POS terminal, guest room posting, and real-time kitchen order tickets</p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 border border-white/10 p-1 rounded-xl">
          <button 
            onClick={() => setActiveView('POS')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg ${activeView === 'POS' ? 'bg-amber-500 text-slate-950 shadow-glow-gold' : 'text-slate-400 hover:text-white'}`}
          >
            Restaurant POS Terminal
          </button>
          <button 
            onClick={() => setActiveView('KDS')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg ${activeView === 'KDS' ? 'bg-amber-500 text-slate-950 shadow-glow-gold' : 'text-slate-400 hover:text-white'}`}
          >
            Kitchen KDS Display ({kdsTickets.length})
          </button>
        </div>
      </div>

      {activeView === 'POS' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Menu & Table Selector */}
          <div className="lg:col-span-2 space-y-4">
            {/* Table Selection Bar */}
            <div className="glass-panel p-4 flex items-center justify-between overflow-x-auto gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0">Select Table:</span>
              {['Table 01', 'Table 02', 'Table 04', 'Table 08', 'VIP Booth 01'].map(t => (
                <button 
                  key={t}
                  onClick={() => setSelectedTable(t)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold shrink-0 transition-all ${
                    selectedTable === t ? 'bg-amber-500 text-slate-950 shadow-glow-gold' : 'bg-slate-900 text-slate-300 border border-white/10 hover:border-amber-500/50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {menuCategories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold shrink-0 transition-all ${
                    activeCategory === cat ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-900 text-slate-400 border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {menuItems.map(item => (
                <div 
                  key={item.id}
                  onClick={() => addToCart(item)}
                  className="glass-panel glass-panel-hover p-4 cursor-pointer space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-white leading-snug">{item.name}</span>
                    <span className="font-mono text-xs font-extrabold text-amber-400">${item.price}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 pt-2 border-t border-white/5">
                    <span>{item.category}</span>
                    <span className="text-amber-400 font-bold">+ Add to Order</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart & Billing Drawer */}
          <div className="glass-panel p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-white font-display">Active Ticket ({selectedTable})</h3>
                  <span className="text-[10px] text-slate-400">Server: Marco V.</span>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                  OPEN TICKET
                </span>
              </div>

              {/* Items List */}
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between rounded-xl bg-slate-900/60 p-2.5 border border-white/5 text-xs">
                    <div>
                      <span className="font-bold text-white block">{item.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono">${item.price} ea</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono font-bold">
                      <span className="text-amber-400">x{item.qty}</span>
                      <span className="text-white">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Calculations & Settlement Actions */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <div className="space-y-1 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-slate-200">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (12.5%)</span>
                  <span className="font-mono text-slate-200">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-white text-sm pt-1 border-t border-white/5">
                  <span>Grand Total</span>
                  <span className="font-mono text-amber-400">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button 
                  onClick={sendToKds}
                  className="rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold flex items-center justify-center gap-1.5"
                >
                  <ChefHat className="h-4 w-4" />
                  <span>Send to KDS</span>
                </button>
                <button className="rounded-xl bg-cyan-500/20 py-2.5 text-xs font-bold text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-all flex items-center justify-center gap-1.5">
                  <BedDouble className="h-4 w-4" />
                  <span>Post to Room</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* KDS Display Board */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kdsTickets.map(ticket => (
            <div key={ticket.id} className="rounded-2xl border border-amber-500/40 bg-slate-900 p-5 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <span className="font-mono text-lg font-black text-amber-400">{ticket.table}</span>
                  <span className="text-xs text-slate-400 block">{ticket.id} • {ticket.waiter}</span>
                </div>
                <span className="flex items-center gap-1 text-xs font-bold text-rose-400 bg-rose-500/20 px-2.5 py-1 rounded-full border border-rose-500/30">
                  <Clock className="h-3.5 w-3.5" /> {ticket.time}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {ticket.items.map((item, idx) => (
                  <div key={idx} className="rounded-xl bg-slate-950 p-2.5 border border-white/5 text-white font-semibold flex items-center gap-2">
                    <Flame className="h-4 w-4 text-amber-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button className="w-full rounded-xl bg-emerald-500 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 transition-all">
                Mark Ticket Ready for Runner
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
