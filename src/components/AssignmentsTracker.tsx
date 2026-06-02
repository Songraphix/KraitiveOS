/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Item } from '../types';
import { 
  Plus, 
  Trash2, 
  Clock, 
  AlertCircle,
  CheckCircle2,
  Calendar,
  Hourglass,
  Tag
} from 'lucide-react';

export const AssignmentsTracker: React.FC = () => {
  const { items, updateItemStatus, deleteItem, addToast } = useApp();
  const [time, setTime] = useState(new Date());

  // Trigger clock ticks to keep countdowns accurate to the second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const assignmentsList = items.filter(i => i.category === 'Assignment');

  // Helper to format countdown duration
  const getCountdownText = (deadlineIso: string | null) => {
    if (!deadlineIso) return 'No limited timing set';
    
    const target = new Date(deadlineIso);
    const diffMs = target.getTime() - time.getTime();

    if (diffMs <= 0) return '🚨 Deadline Expired';

    const days = Math.floor(diffMs / 86400000);
    const hours = Math.floor((diffMs % 86400000) / 3600000);
    const minutes = Math.floor((diffMs % 3600000) / 60000);
    const seconds = Math.floor((diffMs % 60000) / 1000);

    let parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    parts.push(`${seconds}s`);

    return `Expires in ${parts.join(', ')}`;
  };

  return (
    <div className="space-y-6">
      
      {/* EXPLANATION HEADER */}
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold flex items-center gap-2">
          <Hourglass className="h-6 w-6 text-[var(--primary)] animate-pulse" />
          Coursework & Assignments Tracker
        </h2>
        <p className="text-xs opacity-60">
          Sync coursework sheets and monitor syllabus countdown timers in real time with automated autopilot reminders.
        </p>
      </div>

      {assignmentsList.length === 0 ? (
        <div className="text-center py-20 bg-white/5 border border-[var(--border)] rounded-2xl">
          <Calendar className="h-10 w-10 mx-auto opacity-40 mb-2" />
          <p className="text-xs font-bold font-mono">Zero Coursework Files Found</p>
          <p className="text-[10px] max-w-xs mx-auto mt-1">To add an assignment, write details in the Capture Hub and declare the item category as Assignment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {assignmentsList.map(item => {
            const isCompleted = item.status === 'completed';
            const isExpired = item.deadline ? new Date(item.deadline).getTime() < time.getTime() : false;
            
            return (
              <div 
                key={item.id} 
                className={`glass-card p-5 flex flex-col justify-between space-y-4 border-l-4 transition-all ${
                  isCompleted 
                    ? 'border-l-emerald-500 opacity-75' 
                    : isExpired 
                      ? 'border-l-red-500' 
                      : 'border-l-[var(--primary)]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] pb-2 border-b border-[var(--border)]">
                    <span className="opacity-50 font-mono">SEC_LAUNCH: {new Date(item.created_at).toLocaleDateString()}</span>
                    
                    {/* Urgency tag badge */}
                    <span className={`px-2 py-0.5 rounded font-bold font-mono ${
                      isCompleted ? 'bg-emerald-500/10 text-emerald-400' :
                      isExpired ? 'bg-red-500/10 text-red-500 font-extrabold animate-pulse' : 'bg-[var(--primary-glow)] text-[var(--primary)]'
                    }`}>
                      {isCompleted ? 'Submitted' : isExpired ? 'Overdue Alert' : `${item.priority} Priority`}
                    </span>
                  </div>

                  <h3 className={`text-sm font-extrabold tracking-tight text-white dark:text-white ${isCompleted ? 'line-through opacity-60' : ''}`} style={{ color: isCompleted ? undefined : 'var(--text-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="text-[11px] opacity-75 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* COUNTDOWN CARD ROW */}
                <div className="p-3 bg-white/5 rounded-xl border border-[var(--border)] space-y-1.5 font-mono">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="opacity-55 flex items-center gap-1.5 whitespace-nowrap">
                      <Clock className="h-3.5 w-3.5 text-amber-400" />
                      Live Deadline Gauge:
                    </span>
                    <span className="font-bold text-[10px] break-all">
                      {item.deadline ? new Date(item.deadline).toLocaleString() : 'Open submission window'}
                    </span>
                  </div>

                  {/* Tick duration render */}
                  {item.deadline && !isCompleted && (
                    <div className={`p-1.5 text-center text-[11px] font-bold rounded-lg ${isExpired ? 'bg-red-500/10 text-red-400' : 'bg-amber-500/5 text-amber-400'}`}>
                      {getCountdownText(item.deadline)}
                    </div>
                  )}

                  {isCompleted && (
                    <div className="p-1.5 text-center text-xs font-bold rounded bg-emerald-500/10 text-emerald-400 flex items-center justify-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      SUBMITTED & PERSISTED
                    </div>
                  )}
                </div>

                {/* CONTROLS */}
                <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => {
                        updateItemStatus(item.id, isCompleted ? 'pending' : 'completed');
                        addToast(isCompleted ? 'Assignment reactivated' : 'Coursework marked as SUBMITTED!', 'success');
                      }}
                      className={`text-[10px] font-bold py-1 px-3 rounded-lg border flex items-center gap-1 transition-all ${
                        isCompleted 
                          ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' 
                          : 'bg-white/5 border-[var(--border)] text-white hover:border-emerald-500'
                      }`}
                      style={{ color: isCompleted ? undefined : 'var(--text-primary)' }}
                    >
                      {isCompleted ? 'Submitted' : 'Mark Submitted'}
                    </button>
                  </div>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-1.5 text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/25 rounded-lg transition-all"
                    title="Delete coursework file"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
