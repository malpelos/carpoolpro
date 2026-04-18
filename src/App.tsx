/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Car, Clock, Settings, ShieldCheck } from 'lucide-react';
import { AppTab } from './types';
import { TurnosView } from './components/Turnos';
import { HistorialView } from './components/Historial';
import { EquipoView } from './components/Equipo';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('turnos');

  const tabs: { id: AppTab; label: string; icon: any }[] = [
    { id: 'turnos', label: 'Turnos', icon: Car },
    { id: 'historial', label: 'Historial', icon: Clock },
    { id: 'equipo', label: 'Equipo', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 transition-all">
        <div className="max-w-xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
              <Car className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-slate-900 leading-none">Carpool PRO</h1>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mt-1">Smart Ride Manager</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase">Supabase Sync</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {activeTab === 'turnos' && <TurnosView />}
            {activeTab === 'historial' && <HistorialView />}
            {activeTab === 'equipo' && <EquipoView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Dock */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-slate-900/95 backdrop-blur-lg px-2 py-2 rounded-3xl shadow-2xl flex items-center gap-1 border border-white/10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative flex flex-col items-center justify-center py-2 px-6 rounded-2xl transition-all duration-300",
                  isActive ? "text-white" : "text-slate-500 hover:text-slate-300"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbar-pill"
                    className="absolute inset-0 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {isActive && (
                  <motion.div
                    layoutId="navbar-dot"
                    className="absolute -bottom-1 w-1 h-1 bg-indigo-500 rounded-full"
                  />
                )}
                <Icon className={cn("w-5 h-5 mb-1", isActive ? "fill-indigo-500 text-indigo-500" : "")} />
                <span className="text-[10px] font-bold uppercase tracking-wide">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
