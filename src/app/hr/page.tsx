'use client';

import React, { useState } from 'react';
import { UserCheck, Calendar, DollarSign, Clock, FileText, Download } from 'lucide-react';

export default function HrPage() {
  const [employees, setEmployees] = useState([
    { id: 'EMP-01', name: 'Marco Vance', role: 'Front Office Manager', dept: 'Front Desk', shift: 'MORNING (07:00 - 15:30)', salary: 5400 },
    { id: 'EMP-02', name: 'Maria Santos', role: 'Executive Housekeeper', dept: 'Housekeeping', shift: 'DAY (08:00 - 16:30)', salary: 4200 },
    { id: 'EMP-03', name: 'Chef Jean-Luc', role: 'Head Chef', dept: 'Kitchen POS', shift: 'EVENING (15:00 - 23:30)', salary: 7800 },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">Human Resources & Payroll</h1>
            <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-xs font-bold text-cyan-300 border border-cyan-500/30">
              Automated Salary Engine
            </span>
          </div>
          <p className="text-xs text-slate-400">Duty roster scheduling, staff attendance clocking, payslip generator</p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold">
          <Download className="h-4 w-4" />
          <span>Generate Monthly Payroll PDF</span>
        </button>
      </div>

      <div className="glass-panel p-6 space-y-4">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900 text-slate-400 uppercase font-mono border-b border-white/10">
            <tr>
              <th className="p-3">Emp ID</th>
              <th className="p-3">Staff Member</th>
              <th className="p-3">Role & Department</th>
              <th className="p-3">Duty Shift Schedule</th>
              <th className="p-3 text-right">Monthly Base Salary</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-white/5">
                <td className="p-3 font-mono font-bold text-amber-400">{emp.id}</td>
                <td className="p-3 font-bold text-white">{emp.name}</td>
                <td className="p-3 text-slate-300">{emp.role} <span className="text-slate-500">({emp.dept})</span></td>
                <td className="p-3 text-cyan-300 font-mono">{emp.shift}</td>
                <td className="p-3 text-right font-mono font-bold text-white">${emp.salary.toLocaleString()}</td>
                <td className="p-3 text-right">
                  <button className="rounded-lg bg-slate-900 border border-white/10 px-2.5 py-1 text-[10px] text-amber-300 hover:border-amber-500/50">
                    View Payslip
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
