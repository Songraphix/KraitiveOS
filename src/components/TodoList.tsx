/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckSquare, 
  Plus, 
  Trash2, 
  Clock, 
  CloudLightning,
  CheckCircle,
  Circle
} from 'lucide-react';

export const TodoList: React.FC = () => {
  const { todos, addTodo, toggleTodo, deleteTodo, settings } = useApp();
  
  const [newTitle, setNewTitle] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [dueDate, setDueDate] = useState(() => new Date().toISOString().split('T')[0]);

  const [hideCompleted, setHideCompleted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('kraitive_os_hide_completed_todos') === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleHideCompleted = () => {
    const newValue = !hideCompleted;
    setHideCompleted(newValue);
    try {
      localStorage.setItem('kraitive_os_hide_completed_todos', newValue ? 'true' : 'false');
    } catch (e) {
      console.warn('LocalStorage blocked, using memory fallback.', e);
    }
  };

  const displayedTodos = hideCompleted 
    ? todos.filter(t => t.status !== 'completed') 
    : todos;

  const handleAddNewTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addTodo(newTitle, priority, dueDate);
    setNewTitle('');
  };

  const pendingCount = todos.filter(t => t.status !== 'completed').length;
  const completedCount = todos.filter(t => t.status === 'completed').length;

  return (
    <div className="space-y-6">
      
      {/* EXPLANATORY HEADER */}
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold flex items-center gap-2">
          <CheckSquare className="h-6 w-6 text-[var(--primary)]" />
          Todo Checklist
        </h2>
        <p className="text-xs opacity-60">
          Capture swift actionable tasks. Active tasks automatically index on Google Tasks lists to keep Joseph connected.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* TASK CREATION FORM CONTAINER (1/3 Width) */}
        <div className="glass-card p-5 space-y-4 h-fit">
          <h3 className="font-bold text-sm text-[var(--primary)] border-b border-[var(--border)] pb-2 flex items-center gap-1.5">
            <Plus className="h-4.5 w-4.5" />
            Create Action
          </h3>

          <form onSubmit={handleAddNewTask} className="space-y-4 text-xs">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Task Title Description:</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Audit satellite fonts, publish assets..."
                className="glass-input text-xs"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Action urgency level:</label>
              <div className="grid grid-cols-3 gap-2 text-center">
                {(['Low', 'Medium', 'High'] as const).map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`py-1.5 rounded-lg border font-bold text-[10px] transition-all cursor-pointer ${
                      priority === p 
                        ? p === 'High' 
                          ? 'bg-red-500/15 border-red-500 text-red-400 font-extrabold' 
                          : p === 'Medium'
                            ? 'bg-amber-500/15 border-amber-500 text-amber-400 font-extrabold'
                            : 'bg-blue-500/15 border-blue-500 text-blue-400 font-extrabold'
                        : 'border-[var(--border)] bg-transparent hover:border-[var(--primary)] opacity-70 hover:opacity-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Commit target limit day:</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="glass-input text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={!newTitle.trim()}
              className="w-full py-2.5 bg-gradient-to-tr from-[var(--primary)] to-[var(--primary)] hover:opacity-95 text-white disabled:opacity-40 font-bold rounded-xl shadow-lg transition-all cursor-pointer"
            >
              Add Direct Action Note
            </button>
          </form>
        </div>

        {/* ACTIVE TASK LISTS (2/3 Width) */}
        <div className="glass-card p-5 lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[var(--border)] gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold font-mono text-[var(--accent)] uppercase tracking-wider">Operational Agenda</span>
              <span className="text-[10px] bg-white/5 border border-[var(--border)] rounded px-2 font-mono text-white/80">
                {pendingCount} Pending • {completedCount} Done
              </span>
            </div>
            
            <div className="flex items-center gap-4 justify-between sm:justify-end">
              {/* Dedicated Settings Switch */}
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <button
                  type="button"
                  onClick={handleToggleHideCompleted}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    hideCompleted ? 'bg-[var(--primary)]' : 'bg-white/10'
                  }`}
                  aria-label="Toggle completed tasks visibility"
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                      hideCompleted ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-80 hover:opacity-100 text-white/95">
                  Hide Completed
                </span>
              </label>

              {settings.notification_prefs.googleTasksSync && (
                <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1 shrink-0">
                  <CloudLightning className="h-3.5 w-3.5" />
                  SYNC LIVE
                </span>
              )}
            </div>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
            {displayedTodos.length === 0 ? (
              <div className="text-center py-24 opacity-50 space-y-2">
                <CheckSquare className="h-10 w-10 mx-auto stroke-1 text-[var(--primary)]" />
                <p className="text-xs font-bold">Action Registry Empty</p>
                <p className="text-[10px] max-w-sm mx-auto">
                  {hideCompleted && completedCount > 0 
                    ? 'All active tasks are completed! Uncheck "Hide Completed" above to view completed items.' 
                    : 'Launch the prompt capture system or add simple checklist items above.'
                  }
                </p>
              </div>
            ) : (
              displayedTodos.map(todo => {
                const isCompleted = todo.status === 'completed';
                return (
                  <div 
                    key={todo.id} 
                    className={`p-3.5 bg-white/5 hover:bg-white/10 transition-all border rounded-2xl flex items-center justify-between gap-3 ${
                      isCompleted ? 'border-[var(--border)] opacity-60' : 'border-[var(--border)]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Check toggler icon */}
                      <button 
                        onClick={() => toggleTodo(todo.id)} 
                        className="p-1 hover:scale-110 transition-transform cursor-pointer"
                        title={isCompleted ? 'Mark as pending' : 'Mark as complete'}
                      >
                        {isCompleted ? (
                          <CheckCircle className="h-5 w-5 text-emerald-500 fill-emerald-500/20" />
                        ) : (
                          <Circle className="h-5 w-5 opacity-40 hover:opacity-100 hover:text-[var(--primary)]" />
                        )}
                      </button>

                      <div className="min-w-0">
                        <p className={`text-xs font-bold leading-tight text-white dark:text-white ${isCompleted ? 'line-through opacity-60' : ''}`} style={{ color: isCompleted ? undefined : 'var(--text-primary)' }}>
                          {todo.title}
                        </p>
                        
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={`px-1.5 py-0.2 rounded text-[8px] font-bold font-mono ${
                            todo.priority === 'High' ? 'bg-red-500/10 text-red-400' :
                            todo.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400' : 'bg-blue-500/10 text-blue-400'
                          }`}>
                            {todo.priority}
                          </span>
                          
                          <span className="text-[9px] font-mono opacity-50 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            By {new Date(todo.due_date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => deleteTodo(todo.id)} 
                      className="p-1.5 hover:bg-red-500/10 hover:border-red-500/25 border border-transparent rounded-lg transition-all text-red-400"
                      title="Discard action permanently"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
