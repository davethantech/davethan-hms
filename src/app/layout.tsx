'use client';

import React, { useState } from 'react';
import './globals.css';
import { Navigation } from '@/components/Navigation';
import { Sidebar } from '@/components/Sidebar';
import { AiDrawer } from '@/components/AiDrawer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentRole, setCurrentRole] = useState('General Manager');
  const [currentTenant, setCurrentTenant] = useState('t1');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isAiOpen, setIsAiOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <html lang="en" className={theme}>
      <head>
        <title>Davethan HMS - Enterprise Hotel Management System</title>
        <meta name="description" content="Next-Generation Multi-Tenant AI-Powered Hotel SaaS Platform" />
      </head>
      <body className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950">
        <Navigation 
          currentRole={currentRole}
          onRoleChange={setCurrentRole}
          currentTenant={currentTenant}
          onTenantChange={setCurrentTenant}
          theme={theme}
          onThemeToggle={toggleTheme}
          onOpenAiDrawer={() => setIsAiOpen(true)}
        />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-4 md:p-6 overflow-x-hidden min-h-[calc(100vh-61px)]">
            {children}
          </main>
        </div>
        <AiDrawer isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
      </body>
    </html>
  );
}
