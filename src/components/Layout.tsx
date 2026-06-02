/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Home, 
  Brain, 
  LayoutGrid, 
  Calendar, 
  CheckSquare, 
  Database, 
  Settings,
  Bell,
  Sparkles,
  Sun,
  Moon
} from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeTab, setActiveTab, todos, settings, updateSettings, toasts, removeToast } = useApp();

  const pendingTodosCount = todos.filter(t => t.status !== 'completed').length;

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'capture', label: 'Capture Hub', icon: Brain, highlight: true },
    { id: 'projects', label: 'Design Board', icon: LayoutGrid },
    { id: 'timetable', label: 'Schedule', icon: Calendar },
    { id: 'todos', label: 'Todo List', icon: CheckSquare, badge: pendingTodosCount },
    { id: 'knowledge', label: 'Knowledge Base', icon: Database },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const toggleColorMode = () => {
    updateSettings({
      color_mode: settings.color_mode === 'dark' ? 'light' : 'dark'
    });
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      
      {/* BACKGROUND PARTICLES EFFECT - AMBIENT */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--primary)] blur-[120px] opacity-25"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--accent)] blur-[100px] opacity-20"></div>
      </div>

      {/* TOP HEADER STATUS */}
      <header className="sticky top-0 z-40 glass-card rounded-none border-t-0 border-x-0 px-4 py-3 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-lg shadow-[var(--primary-glow)]">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="font-sans font-bold tracking-tight text-white dark:text-white" style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-primary)' }}>
              KraitiveOS
            </h1>
            <p className="text-[10px] font-mono tracking-wider opacity-60 uppercase">Personal Intelligence</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Quick Toggle */}
          <button 
            onClick={toggleColorMode} 
            className="p-2 rounded-xl transition-colors hover:bg-white/10 dark:hover:bg-white/5 border border-transparent hover:border-[var(--border)]"
            title="Toggle Light/Dark Theme"
          >
            {settings.color_mode === 'dark' ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-indigo-900" />
            )}
          </button>
          
          <div className="px-3 py-1 bg-white/5 border border-[var(--border)] rounded-full text-[10px] font-mono flex items-center gap-1.5 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            AUTOPILOT CONNECTED
          </div>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* DESKTOP SIDEBAR NAVIGATION */}
        <aside className="hidden lg:flex flex-col w-64 glass-card rounded-none border-y-0 border-l-0 p-4 sticky top-[61px] h-[calc(100vh-61px)] z-30 pointer-events-auto">
          <div className="flex-1 space-y-1.5">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl font-medium tracking-tight text-sm transition-all duration-300 ${
                    isActive 
                      ? 'bg-[var(--primary)] text-white shadow-md shadow-[var(--primary-glow)] translate-x-1' 
                      : item.highlight
                        ? 'bg-white/5 text-[var(--primary)] font-semibold border border-[var(--border)]'
                        : 'hover:bg-white/5 hover:translate-x-0.5 opacity-80 hover:opacity-100'
                  }`}
                  style={{ color: isActive ? '#fff' : undefined }}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-5 w-5 ${isActive ? 'text-white' : item.highlight ? 'text-[var(--primary)]' : 'opacity-80'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-red-500 text-white rounded-full font-bold">
                      {item.badge}
                    </span>
                  )}
                  {item.highlight && !isActive && (
                    <span className="h-2 w-2 rounded-full bg-[var(--primary)] animate-pulse"></span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-auto pt-4 border-t border-[var(--border)] space-y-3">
            {/* Sync Status Widget */}
            <div className="p-4 bg-white/5 border border-[var(--border)] rounded-2xl space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">SYNC STATUS</span>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              </div>
              <p className="text-xs font-semibold text-[var(--text-primary)]">All Systems Connected</p>
              <p className="text-[9px] text-[var(--text-secondary)]">Last update: 2 mins ago</p>
            </div>

            {/* User Profile Footer */}
            <div className="flex items-center gap-3 p-1">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] flex items-center justify-center font-bold text-white text-[11px] uppercase tracking-wider shrink-0 shadow-sm">
                JD
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[var(--text-primary)] truncate select-all">Joseph Digba</p>
                <p className="text-[10px] text-[var(--text-secondary)] truncate select-all">digbajoseph5@gmail.com</p>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN VISUAL HUB */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto pb-24 lg:pb-6 z-10">
          <div className="max-w-6xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>

      {/* MOBILE BOTTOM NAVIGATION DOCK (iOS Glass Style) */}
      <nav className="lg:hidden fixed bottom-4 left-4 right-4 h-16 glass-card border border-white/10 flex items-center justify-around px-2 py-2 z-50 pointer-events-auto shadow-2xl">
        {navItems.filter(item => item.id !== 'settings').map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'text-[var(--primary)] scale-110 -translate-y-1' 
                  : 'opacity-70 hover:opacity-100 hover:scale-105'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[9px] mt-0.5 tracking-tight font-medium font-sans">{item.label.split(' ')[0]}</span>
              
              {/* Badge for Todo */}
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-[8px] font-mono bg-red-500 text-white rounded-full font-bold">
                  {item.badge}
                </span>
              )}
              {/* Focus dot */}
              {isActive && (
                <span className="absolute -bottom-1 h-1 w-1 bg-[var(--primary)] rounded-full"></span>
              )}
            </button>
          );
        })}
        {/* Quick settings for mobile trigger */}
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${
            activeTab === 'settings' 
              ? 'text-[var(--primary)] scale-110 -translate-y-1' 
              : 'opacity-70'
          }`}
        >
          <Settings className="h-5 w-5" />
          <span className="text-[9px] mt-0.5 tracking-tight font-medium">Settings</span>
        </button>
      </nav>

      {/* TOAST SYSTEM POPUPS (Bottom center, pill-shaped, iOS slide up) */}
      <div className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 max-w-sm w-full px-4 pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            onClick={() => removeToast(toast.id)}
            className={`glass-card p-3 rounded-2xl border flex items-start gap-2.5 shadow-xl pointer-events-auto cursor-pointer animate-slide-up hover:scale-95 transition-all duration-200 border-l-4 ${
              toast.type === 'success' ? 'border-l-emerald-500' :
              toast.type === 'warning' ? 'border-l-amber-500' : 'border-l-[var(--primary)]'
            }`}
          >
            <div className="flex-1 text-xs font-medium">
              {toast.message}
            </div>
            <button className="text-[10px] opacity-40 font-bold ml-1">X</button>
          </div>
        ))}
      </div>
    </div>
  );
};
