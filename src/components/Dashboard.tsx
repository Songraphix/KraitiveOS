/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  Clock, 
  AlertCircle, 
  ArrowRight, 
  PlayCircle, 
  CheckSquare, 
  Calendar,
  Send,
  CloudLightning,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Activity
} from 'lucide-react';
import { getSentGmailAlerts, getMockCalendarEvents, getMockGoogleTasks } from '../services/googleWorkspace';

export const Dashboard: React.FC = () => {
  const { items, projects, todos, timetable, setActiveTab, addToast, toggleTodo } = useApp();
  const [greeting, setGreeting] = useState('Good day, Joseph');
  const [currentDateString, setCurrentDateString] = useState('');
  
  // Gmail & workspace mock states for dashboard live feed
  const [gmailAlerts, setGmailAlerts] = useState<any[]>([]);
  const [gEvents, setGEvents] = useState<any[]>([]);
  const [gTasks, setGTasks] = useState<any[]>([]);

  useEffect(() => {
    // Live update of Workspace synced indicators
    setGmailAlerts(getSentGmailAlerts().slice(0, 2));
    setGEvents(getMockCalendarEvents().slice(0, 2));
    setGTasks(getMockGoogleTasks().filter(t => t.status === 'needsAction').slice(0, 2));
  }, [items, todos]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hrs = now.getHours();
      
      if (hrs < 12) setGreeting('Good morning, Joseph');
      else if (hrs < 18) setGreeting('Good afternoon, Joseph');
      else setGreeting('Good evening, Joseph');

      setCurrentDateString(now.toLocaleDateString(undefined, { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Compute urgent items (due within 24 hours) or critical items
  const now = new Date();
  const urgentItems = items.filter(item => {
    if (item.status === 'completed' || !item.deadline) return false;
    const diff = new Date(item.deadline).getTime() - now.getTime();
    return diff > 0 && diff <= 24 * 3600000; // 24 hours
  });

  // Today's Agenda (Timetable slot matching current weekday)
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = weekdays[now.getDay()];
  const todaysClasses = timetable.filter(slot => slot.day === todayName);

  // Completed task ratio
  const completedCount = todos.filter(t => t.status === 'completed').length;
  const progressRatio = todos.length ? Math.round((completedCount / todos.length) * 100) : 0;

  // PRODUCTIVITY INSIGHTS COMPUTATIONS
  // Today's date YYYY-MM-DD
  const todayStr = new Date().toISOString().split('T')[0];
  const todayTodos = todos.filter(t => t.due_date === todayStr);
  const totalToday = todayTodos.length;
  const completedTodayCount = todayTodos.filter(t => t.status === 'completed').length;
  const todayCompletionRate = totalToday > 0 ? Math.round((completedTodayCount / totalToday) * 100) : 0;

  // Overall historical tasks (all time)
  const totalHistoricalCount = todos.length;
  const completedHistoricalCount = todos.filter(t => t.status === 'completed').length;
  const historicalCompletionRate = totalHistoricalCount > 0 ? Math.round((completedHistoricalCount / totalHistoricalCount) * 100) : 0;

  // Comparison rate difference
  const rateDiff = todayCompletionRate - historicalCompletionRate;

  return (
    <div className="space-y-6">
      
      {/* 1. GREETING HERO GRID BANNER */}
      <div className="glass-card p-6 md:p-8 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-l-4 border-l-[var(--primary)]">
        {/* Glow behind greeting */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--primary)] opacity-10 rounded-full blur-2xl"></div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-[var(--primary-glow)] text-[var(--primary)] font-bold uppercase tracking-widest">Command Center</span>
            <span className="text-xs opacity-50">•</span>
            <span className="text-xs font-mono opacity-60">UTC 2026</span>
          </div>
          <h2 className="text-2xl md:text-3.5xl font-sans font-extrabold tracking-tight" style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-primary)' }}>
            {greeting}
          </h2>
          <p className="text-xs opacity-75 font-mono">
            {currentDateString}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('capture')} 
            className="px-4 py-2.5 bg-gradient-to-r from-[var(--primary)] to-[var(--primary)] hover:opacity-90 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Sparkles className="h-4 w-4" />
            Quick AI Capture
          </button>
        </div>
      </div>

      {/* 2. THREE COMPONENT ROW: AGENDA, URGENT EVENTS, AUTOPILOT STATUS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* WIDGET 1: TODAY'S AGENDA */}
        <div className="glass-card p-5 flex flex-col justify-between h-[360px]">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)] mb-4">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Calendar className="h-4.5 w-4.5 text-[var(--primary)]" />
                Today's Schedule
              </h3>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-white/5 border border-[var(--border)] rounded">
                {todayName}
              </span>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[220px] pr-1">
              {todaysClasses.length === 0 ? (
                <div className="text-center py-10 opacity-50 space-y-2">
                  <Clock className="h-8 w-8 mx-auto stroke-1" />
                  <p className="text-xs">No lectures or client meetings mapped on timetable today.</p>
                </div>
              ) : (
                todaysClasses.map(slot => (
                  <div key={slot.id} className="p-3 bg-white/5 hover:bg-white/10 transition-colors border border-[var(--border)] rounded-xl flex items-center justify-between gap-2.5">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold leading-tight">{slot.label}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-1.5 py-0.5 bg-[var(--primary-glow)] text-[var(--primary)] font-bold rounded">
                          {slot.category}
                        </span>
                        <span className="text-[10px] font-mono opacity-50 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {slot.start_time} - {slot.end_time}
                        </span>
                      </div>
                    </div>
                    {slot.category === 'Online Class' && (
                      <button 
                        onClick={() => {
                          addToast('Launching Google Meet class hub on autopilot', 'success');
                          window.open('https://meet.google.com', '_blank');
                        }} 
                        className="p-1 px-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 animate-pulse"
                      >
                        Join
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          <button 
            onClick={() => setActiveTab('timetable')} 
            className="w-full py-2 bg-white/5 hover:bg-white/10 border border-[var(--border)] rounded-xl text-center text-xs font-semibold flex items-center justify-center gap-1.5 mt-4 group"
          >
            Manage Timetable Grid
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* WIDGET 2: URGENT LIMITS (DUE IN 24 HOURS) */}
        <div className="glass-card p-5 flex flex-col justify-between h-[360px]">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)] mb-4">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <AlertCircle className="h-4.5 w-4.5 text-red-500" />
                Urgent Deliverables
              </h3>
              <span className="text-[10px] font-mono text-red-400 font-bold bg-red-500/10 px-2 py-0.5 rounded animate-pulse">
                24H Limits
              </span>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[220px] pr-1">
              {urgentItems.length === 0 ? (
                <div className="text-center py-10 opacity-50 space-y-2">
                  <CheckSquare className="h-8 w-8 mx-auto text-emerald-500 stroke-1" />
                  <p className="text-xs">Congratulations Joseph!<br/>You have no assignments due within 24 hours.</p>
                </div>
              ) : (
                urgentItems.map(item => (
                  <div key={item.id} className="p-3 bg-red-500/5 hover:bg-red-500/10 transition-colors border border-red-500/20 rounded-xl space-y-1">
                    <p className="text-xs font-bold text-red-400">{item.title}</p>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-mono text-red-300">
                        Due: {new Date(item.deadline!).toLocaleTimeString(undefined, {hour: '2-digit', minute: '2-digit'})}
                      </span>
                      <button 
                        onClick={() => {
                          addToast('Great job submitting the assignment payload!', 'success');
                        }} 
                        className="text-emerald-400 font-bold hover:underline"
                      >
                        Submit Node
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <button 
            onClick={() => setActiveTab('todos')} 
            className="w-full py-2 bg-white/5 hover:bg-white/10 border border-[var(--border)] rounded-xl text-center text-xs font-semibold flex items-center justify-center gap-1.5 mt-4 group"
          >
            Review Todo checklists
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* WIDGET 3: LIVE AUTOPILOT GOOGLE SYNC CHANNELS */}
        <div className="glass-card p-5 flex flex-col justify-between h-[360px] md:col-span-2 lg:col-span-1">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)] mb-4">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <CloudLightning className="h-4.5 w-4.5 text-amber-400" />
                Workspace Live Autopilot
              </h3>
              <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                Active
              </span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider opacity-60">
                  <span>Google Tasks Feed</span>
                  <span>Active Queue ({gTasks.length})</span>
                </div>
                <div className="space-y-1.5">
                  {gTasks.length === 0 ? (
                    <p className="text-[11px] opacity-40">No pending Google Tasks synced.</p>
                  ) : (
                    gTasks.map(gt => (
                      <div key={gt.id} className="p-1 px-2.5 bg-white/5 border border-[var(--border)] rounded-lg text-[11px] flex items-center justify-between">
                        <span className="truncate max-w-[150px]">{gt.title}</span>
                        <span className="text-[9px] font-mono text-emerald-400">Synced</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider opacity-60">
                  <span>Gmail self reminders sent</span>
                  <span>Log ({gmailAlerts.length})</span>
                </div>
                <div className="space-y-1.5">
                  {gmailAlerts.length === 0 ? (
                    <p className="text-[11px] opacity-40">No automated email alerts dispatched yet.</p>
                  ) : (
                    gmailAlerts.map(ga => (
                      <div key={ga.id} className="p-1 px-2.5 bg-white/5 border border-[var(--border)] rounded-lg text-[11px] space-y-0.5">
                        <div className="flex justify-between font-medium">
                          <span className="truncate max-w-[155px] text-[10px]">{ga.subject}</span>
                          <span className="text-[8px] font-mono opacity-50">{new Date(ga.sentAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setActiveTab('settings')} 
            className="w-full py-2 bg-white/5 hover:bg-white/10 border border-[var(--border)] rounded-xl text-center text-xs font-semibold flex items-center justify-center gap-1.5 mt-4 group"
          >
            Google Sync Control Panel
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

      </div>

      {/* 3. BOTTOM ROW SPLIT: KANBAN SNAPS & TODOS RATIO */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* KANBAN SNAPSHOT (Width 3/5) */}
        <div className="glass-card p-5 lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-[var(--accent)]" />
              Design Projects Status
            </h3>
            <button 
              onClick={() => setActiveTab('projects')} 
              className="text-xs hover:underline text-[var(--primary)] font-bold flex items-center gap-0.5"
            >
              Interactive Board
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3.5">
            {projects.map(proj => (
              <div key={proj.id} className="p-4 bg-white/5 border border-[var(--border)] rounded-2xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h4 className="text-xs font-bold leading-tight">{proj.name}</h4>
                    <span className="text-[10px] font-semibold text-[var(--accent)]">{proj.client}</span>
                  </div>
                  <span className="px-2 py-0.5 bg-[var(--primary-glow)] text-[var(--primary)] font-mono text-[9px] font-bold rounded-full w-fit">
                    Priority: {proj.priority}
                  </span>
                </div>

                {/* Micro stats per column */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  {proj.columns.slice(0, 3).map(col => (
                    <div key={col.id} className="p-2 border border-[var(--border)] rounded-xl bg-white/5">
                      <span className="text-[9px] font-bold block truncate" style={{ color: col.color }}>{col.name}</span>
                      <span className="text-sm font-extrabold font-mono text-white tracking-tight">{col.cards.length}</span>
                      <span className="text-[8px] block opacity-40">elements</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GENERAL METRIC PROGRESS WHEEL (Width 1/5) */}
        <div className="glass-card p-5 lg:col-span-1 flex flex-col justify-between">
          <div className="text-center space-y-1 pb-3 border-b border-[var(--border)] mb-4">
            <h3 className="text-sm font-bold block truncate">Deliverable Execution</h3>
            <p className="text-[10px] opacity-50 uppercase tracking-widest font-mono">Today's productivity ratio</p>
          </div>

          <div className="flex items-center justify-center py-4 relative">
            {/* Simple circular gauge */}
            <div className="relative h-28 w-28 rounded-full border-4 border-[var(--border)] flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-solid border-[var(--primary)] border-t-transparent animate-spin opacity-20"></div>
              <div className="text-center">
                <span className="text-2.5xl font-mono font-black" style={{ color: 'var(--primary)' }}>{progressRatio}%</span>
                <p className="text-[9px] uppercase font-mono opacity-50 tracking-wider">Done</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-4 text-xs font-medium">
            <div className="flex justify-between border-b border-[var(--border)] pb-1.5 opacity-80">
              <span className="opacity-70">Completed Tasks</span>
              <span className="font-mono text-emerald-400">{completedCount}</span>
            </div>
            <div className="flex justify-between pb-1 opacity-80">
              <span className="opacity-70">Backlogged Tasks</span>
              <span className="font-mono text-[var(--primary)]">{todos.length - completedCount}</span>
            </div>
          </div>
        </div>

        {/* PRODUCTIVITY INSIGHTS WIDGET (Width 1/5) */}
        <div className="glass-card p-5 lg:col-span-1 flex flex-col justify-between">
          <div className="text-center space-y-1 pb-3 border-b border-[var(--border)] mb-4">
            <h3 className="text-sm font-bold block truncate">Productivity Insights</h3>
            <p className="text-[10px] opacity-50 uppercase tracking-widest font-mono">Today vs. Historical</p>
          </div>

          <div className="flex flex-col items-center justify-center py-2 space-y-3">
            {/* Trend Graphic Badge */}
            {totalToday === 0 ? (
              <div className="flex flex-col items-center justify-center text-center p-3 rounded-2xl bg-white/5 border border-white/5 w-full">
                <Activity className="h-7 w-7 text-[var(--accent)] stroke-[1.5] mb-1" />
                <span className="text-xs font-semibold text-white/95">Baseline Intact</span>
                <span className="text-[10px] text-white/50">No tasks due today</span>
              </div>
            ) : rateDiff > 0 ? (
              <div className="flex flex-col items-center justify-center text-center p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 w-full">
                <TrendingUp className="h-7 w-7 text-emerald-400 stroke-[1.5] mb-1 animate-bounce" />
                <span className="text-xs font-bold text-emerald-400">+{rateDiff}% Above Avg</span>
                <span className="text-[10px] text-white/50">Surpassing historical level</span>
              </div>
            ) : rateDiff < 0 ? (
              <div className="flex flex-col items-center justify-center text-center p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 w-full">
                <TrendingDown className="h-7 w-7 text-amber-500 stroke-[1.5] mb-1" />
                <span className="text-xs font-bold text-amber-400">{rateDiff}% Below Avg</span>
                <span className="text-[10px] text-white/50">Behind normal velocity</span>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 w-full">
                <Activity className="h-7 w-7 text-blue-400 stroke-[1.5] mb-1" />
                <span className="text-xs font-bold text-blue-400">On Benchmark</span>
                <span className="text-[10px] text-white/50">Matches standard pace</span>
              </div>
            )}

            {/* Visual Comparison Progress bars */}
            <div className="w-full space-y-2 pt-1">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="opacity-60">Today's Rate</span>
                  <span className="font-bold text-white/95">{todayCompletionRate}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[var(--primary)] transition-all duration-500" 
                    style={{ width: `${todayCompletionRate}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="opacity-60">Historical Avg</span>
                  <span className="font-bold text-white/95">{historicalCompletionRate}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white/30 transition-all duration-300" 
                    style={{ width: `${historicalCompletionRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="text-[10px] font-mono text-center opacity-60 pt-3 border-t border-[var(--border)] mt-4">
            {totalToday > 0 ? (
              <span>{completedTodayCount} of {totalToday} items done today</span>
            ) : (
              <span>No active targets for today</span>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
