/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BookOpen, 
  Plus, 
  Trash2, 
  Clock, 
  MapPin, 
  Sliders, 
  ExternalLink,
  ChevronRight,
  MonitorPlay
} from 'lucide-react';

export const LecturesClasses: React.FC = () => {
  const { timetable, addTimetableSlot, deleteTimetableSlot, addToast } = useApp();

  // Dialog formulation states
  const [showAddForm, setShowAddForm] = useState(false);
  const [label, setLabel] = useState('');
  const [day, setDay] = useState<any>('Monday');
  const [start_time, setStartTime] = useState('09:00');
  const [end_time, setEndTime] = useState('11:00');
  const [category, setCategory] = useState<any>('Lecture');

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleSaveSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) {
      addToast('Event title is required.', 'warning');
      return;
    }

    addTimetableSlot({
      day,
      start_time,
      end_time,
      label,
      category,
      item_id: null,
      recurring: true
    });

    addToast(`Added weekly ${category}: "${label}"`, 'success');
    
    // reset
    setLabel('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      
      {/* EXPLANATORY HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-[var(--primary)]" />
            Lectures & Classes
          </h2>
          <p className="text-xs opacity-60">
            Monitor and design the structural weekly coordinates of your classes and client project review sessions.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-[var(--primary)] hover:opacity-90 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-lg shadow-[var(--primary-glow)] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {showAddForm ? 'Close Scheduler' : 'Add Weekly Lecture'}
        </button>
      </div>

      {/* QUICK SCHEDULER FORM */}
      {showAddForm && (
        <form onSubmit={handleSaveSlot} className="glass-card p-5 border border-[var(--primary)] text-xs space-y-4 animate-slide-up">
          <h3 className="font-bold text-sm text-[var(--primary)] flex items-center gap-1 border-b border-[var(--border)] pb-2">
            ⚙️ Timetable Scheduler Block
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="font-mono text-[10px] opacity-70">Lecture/Event label name:</label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Advanced HCI / Logo Client Review..."
                className="glass-input text-xs"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Weekday Target:</label>
              <select
                value={day}
                onChange={(e: any) => setDay(e.target.value)}
                className="glass-input text-xs cursor-pointer appearance-none bg-[var(--bg)]"
              >
                {daysOfWeek.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Syllabus category:</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="glass-input text-xs cursor-pointer appearance-none bg-[var(--bg)]"
              >
                <option value="Lecture">Lecture Coursework</option>
                <option value="Online Class">Online Class (Zoom)</option>
                <option value="Meeting">Meeting Sync</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Slot start hour:</label>
              <input
                type="time"
                value={start_time}
                onChange={(e) => setStartTime(e.target.value)}
                className="glass-input text-xs"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Slot end hour:</label>
              <input
                type="time"
                value={end_time}
                onChange={(e) => setEndTime(e.target.value)}
                className="glass-input text-xs"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-tr from-[var(--primary)] to-[var(--primary)] text-white font-bold rounded-xl shadow-lg"
              >
                Commit to Schedule
              </button>
            </div>
          </div>
        </form>
      )}

      {/* AGENDA TIMETABLE SPLIT BY DAY */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {daysOfWeek.slice(0, 5).map(dayName => {
          const eventsForDay = timetable.filter(slot => slot.day === dayName);
          eventsForDay.sort((a,b) => a.start_time.localeCompare(b.start_time));
          
          return (
            <div key={dayName} className="glass-card p-4 space-y-3 flex flex-col justify-between min-h-[250px]">
              <div>
                <div className="border-b border-[var(--border)] pb-2 flex justify-between items-center mb-3">
                  <h3 className="font-bold text-xs">{dayName}</h3>
                  <span className="text-[9px] font-mono opacity-50 font-bold">{eventsForDay.length} Slots</span>
                </div>

                <div className="space-y-3">
                  {eventsForDay.length === 0 ? (
                    <div className="py-8 text-center text-[10px] opacity-40">
                      Free syllabus day
                    </div>
                  ) : (
                    eventsForDay.map(slot => (
                      <div key={slot.id} className="p-3 bg-white/5 border border-[var(--border)] rounded-xl relative group hover:border-[var(--primary)] transition-all space-y-1.5">
                        
                        <div className="space-y-0.5">
                          <span className="text-[8px] uppercase font-mono tracking-wider text-[var(--accent)] block font-semibold leading-none">
                            {slot.category}
                          </span>
                          <p className="text-[11px] font-extrabold leading-tight text-white dark:text-white" style={{ color: 'var(--text-primary)' }}>
                            {slot.label}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-1 text-[9px] opacity-60 font-mono">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-[var(--primary)]" />
                            {slot.start_time} - {slot.end_time}
                          </span>
                          
                          <button
                            onClick={() => deleteTimetableSlot(slot.id)}
                            className="text-red-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 ml-1"
                            title="Remove event slot"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {slot.category === 'Online Class' && (
                          <button 
                            onClick={() => window.open('https://meet.google.com', '_blank')}
                            className="w-full text-center py-1 mt-1 bg-white/5 hover:bg-white/10 text-white rounded text-[8px] font-bold tracking-wider flex items-center justify-center gap-1 border border-[var(--border)]"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            <MonitorPlay className="h-2.5 w-2.5 text-emerald-400" />
                            Launch Video Room
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Day footer decorations */}
              <div className="text-[9px] font-mono text-center opacity-35 uppercase border-t border-[var(--border)] pt-2 cursor-default">
                Autopilot active
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
