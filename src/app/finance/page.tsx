'use client';

import React, { useState } from 'react';
import { CircleDollarSign, Play, CheckCircle2, FileText, CreditCard, ShieldCheck, ArrowUpRight, Clock, RefreshCw } from 'lucide-react';

export default function FinancePage() {
  const [auditStep, setAuditStep] = useState(0);
  const [isRunningAudit, setIsRunningAudit] = useState(false);

  const auditSteps = [
    'Post Automatic Nightly Room Rates & Taxes',
    'Reconcile Restaurant POS & Spa Ledgers',
    'Verify Credit Card Pre-authorizations',
    'Generate Daily Trial Balance Report',
    'Close Current Business Day (22 Jul 2026)',
    'Roll System Date to 23 Jul 2026'
  ];

  const runNightAudit = () => {
    setIsRunningAudit(true);
    setAuditStep(1);

    const interval = setInterval(() => {
      setAuditStep(prev => {
        if (prev >= auditSteps.length) {
          clearInterval(interval);
          setIsRunningAudit(false);
          return auditSteps.length;
        }
        return prev + 1;
      });
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white font-display">Finance & Automated Night Audit</h1>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300 border border-emerald-500/30">
              General Ledger Balanced
            </span>
          </div>
          <p className="text-xs text-slate-400">Automated end-of-day posting, guest folio invoicing, PCI-compliant payment gateway</p>
        </div>

        <button 
          onClick={runNightAudit}
          disabled={isRunningAudit}
          className="flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-black text-slate-950 hover:bg-amber-400 transition-all shadow-glow-gold"
        >
          {isRunningAudit ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4 fill-slate-950" />}
          <span>{isRunningAudit ? 'Executing Audit...' : 'Run Automated Night Audit'}</span>
        </button>
      </div>

      {/* Audit Step Execution Card */}
      <div className="glass-panel p-6 space-y-4">
        <h3 className="text-sm font-bold text-white font-display flex items-center justify-between">
          <span>End-of-Day Audit Pipeline</span>
          <span className="text-xs text-amber-400 font-mono">Business Date: 22 Jul 2026</span>
        </h3>

        <div className="space-y-2.5">
          {auditSteps.map((step, index) => {
            const stepNum = index + 1;
            const isDone = auditStep > stepNum || auditStep === auditSteps.length;
            const isCurrent = auditStep === stepNum;

            return (
              <div 
                key={step} 
                className={`flex items-center justify-between rounded-xl p-3 border transition-all text-xs ${
                  isDone ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' :
                  isCurrent ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-glow-gold' :
                  'bg-slate-900 border-white/5 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-mono font-bold ${
                    isDone ? 'bg-emerald-500 text-slate-950' : isCurrent ? 'bg-amber-500 text-slate-950 animate-pulse' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {stepNum}
                  </span>
                  <span className="font-semibold">{step}</span>
                </div>

                <span>
                  {isDone ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : isCurrent ? <RefreshCw className="h-4 w-4 animate-spin text-amber-400" /> : <Clock className="h-4 w-4 text-slate-500" />}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
