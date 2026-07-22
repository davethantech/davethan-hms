'use client';

import React, { useState } from 'react';
import { Boxes, AlertTriangle, Plus, Search, CheckCircle2, Truck, Package, ShieldAlert } from 'lucide-react';

export default function InventoryPage() {
  const [items, setItems] = useState([
    { id: 'INV-101', name: 'Moët & Chandon Champagne (750ml)', category: 'Beverages', stock: 12, minLevel: 25, unitCost: 65, status: 'LOW_STOCK' },
    { id: 'INV-102', name: 'Egyptian Cotton Sheets (800 Thread)', category: 'Housekeeping Linen', stock: 140, minLevel: 50, unitCost: 110, status: 'ADEQUATE' },
    { id: 'INV-103', name: 'Wagyu Beef Striploin (kg)', category: 'Kitchen Raw Materials', stock: 8, minLevel: 15, unitCost: 180, status: 'LOW_STOCK' },
    { id: 'INV-104', name: 'L’Occitane Luxury Amenity Kits', category: 'Guest Amenities', stock: 450, minLevel: 100, unitCost: 12, status: 'ADEQUATE' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">Inventory & Procurement</h1>
            <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-xs font-bold text-rose-300 border border-rose-500/30">
              2 Low-Stock Alerts
            </span>
          </div>
          <p className="text-xs text-slate-400">Warehouse stock tracking, automated purchase order creation, supplier catalog</p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold">
          <Plus className="h-4 w-4" />
          <span>Create Purchase Order</span>
        </button>
      </div>

      <div className="glass-panel p-6 space-y-4">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900 text-slate-400 uppercase font-mono border-b border-white/10">
            <tr>
              <th className="p-3">Item SKU</th>
              <th className="p-3">Description</th>
              <th className="p-3">Category</th>
              <th className="p-3 text-right">In Stock</th>
              <th className="p-3 text-right">Min Threshold</th>
              <th className="p-3 text-right">Unit Price</th>
              <th className="p-3">Stock Alert</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-white/5">
                <td className="p-3 font-mono font-bold text-amber-400">{item.id}</td>
                <td className="p-3 font-bold text-white">{item.name}</td>
                <td className="p-3 text-slate-400">{item.category}</td>
                <td className="p-3 text-right font-mono font-bold text-white">{item.stock}</td>
                <td className="p-3 text-right font-mono text-slate-400">{item.minLevel}</td>
                <td className="p-3 text-right font-mono text-amber-400">${item.unitCost}</td>
                <td className="p-3">
                  {item.status === 'LOW_STOCK' ? (
                    <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-bold text-rose-300 border border-rose-500/30 flex items-center gap-1 w-fit">
                      <AlertTriangle className="h-3 w-3" /> REORDER REQUIRED
                    </span>
                  ) : (
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30 w-fit">
                      OPTIMAL STOCK
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
