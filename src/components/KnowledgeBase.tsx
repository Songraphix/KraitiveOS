/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Item } from '../types';
import { 
  Search, 
  Trash2, 
  Grid, 
  List, 
  Calendar, 
  Clock, 
  ExternalLink,
  ChevronDown,
  FileText
} from 'lucide-react';

export const KnowledgeBase: React.FC = () => {
  const { items, deleteItem, updateItemStatus } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filters & Sorting Layer
  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.raw_content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    const matchesPriority = priorityFilter === 'All' || item.priority === priorityFilter;

    return matchesSearch && matchesCategory && matchesPriority;
  });

  const categoriesList = ['All', 'Assignment', 'Lecture', 'Online Class', 'Meeting', 'Design Task', 'General Note'];
  const prioritiesList = ['All', 'High', 'Medium', 'Low'];

  return (
    <div className="space-y-6">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <Calendar className="h-6 w-6 text-[var(--primary)]" />
            Knowledge Base
          </h2>
          <p className="text-xs opacity-60">
            Cataloged workspace documents, lecture briefings, synchronized assignments, and notes files.
          </p>
        </div>

        {/* VIEW TOGGLES */}
        <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-[var(--border)] rounded-xl w-fit">
          <button 
            onClick={() => setViewMode('grid')} 
            className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[var(--primary)] text-white' : 'opacity-60 hover:opacity-100'}`}
          >
            <Grid className="h-4 w-4" />
          </button>
          <button 
            onClick={() => setViewMode('list')} 
            className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-[var(--primary)] text-white' : 'opacity-60 hover:opacity-100'}`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* FILTER SEARCH CRITERIA ROW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 opacity-40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items, tags, titles..."
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-[var(--border)] rounded-xl text-xs placeholder:opacity-50 outline-none focus:border-[var(--primary)] transition-all"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>

        {/* Category select */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase opacity-55">Category:</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="flex-1 px-3 py-2 bg-white/5 border border-[var(--border)] rounded-xl text-xs outline-none focus:border-[var(--primary)] text-white transition-all appearance-none"
            style={{ color: 'var(--text-primary)', backgroundColor: 'var(--bg)' }}
          >
            {categoriesList.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase opacity-55">Priority:</span>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="flex-1 px-3 py-2 bg-white/5 border border-[var(--border)] rounded-xl text-xs outline-none focus:border-[var(--primary)] text-white transition-all appearance-none"
            style={{ color: 'var(--text-primary)', backgroundColor: 'var(--bg)' }}
          >
            {prioritiesList.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* RENDER GRID / LIST DISPLAY */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-24 opacity-60 bg-white/5 border border-[var(--border)] rounded-2xl">
          <FileText className="h-10 w-10 mx-auto opacity-50 stroke-1 mb-2" />
          <p className="text-xs font-bold font-mono">Archive Empty</p>
          <p className="text-[10px] max-w-sm mx-auto mt-1">No items match the current query criteria. Try adjusting filters or captured categories.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="glass-card p-5 flex flex-col justify-between space-y-4 relative group">
              
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2 mb-2">
                  <span className="text-[9px] uppercase font-mono px-2 py-0.5 bg-[var(--primary-glow)] text-[var(--primary)] font-bold rounded">
                    {item.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold font-mono ${
                    item.priority === 'High' ? 'bg-red-500/15 text-red-400' :
                    item.priority === 'Medium' ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400'
                  }`}>
                    {item.priority}
                  </span>
                </div>

                <h3 className="text-sm font-extrabold tracking-tight leading-tight group-hover:text-[var(--primary)] transition-colors text-white dark:text-white" style={{ color: 'var(--text-primary)' }}>
                  {item.title}
                </h3>
                <p className="text-[11px] opacity-70 line-clamp-3 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Meta details strip */}
                <div className="space-y-1.5 text-[10px]">
                  {item.deadline && (
                    <p className="font-mono text-red-400 flex items-center gap-1.5 font-semibold">
                      <Clock className="h-3.5 w-3.5" />
                      Due Limit: {new Date(item.deadline).toLocaleDateString()}
                    </p>
                  )}
                  {item.scheduled_at && (
                    <p className="font-mono opacity-65 flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[var(--primary)]" />
                      Schedule: {new Date(item.scheduled_at).toLocaleDateString()}
                    </p>
                  )}
                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] font-mono opacity-50">#{tag}</span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom Trigger controls */}
                <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => updateItemStatus(item.id, item.status === 'completed' ? 'pending' : 'completed')}
                      className={`text-[10px] font-bold py-1 px-2.5 rounded-lg border transition-all ${
                        item.status === 'completed' 
                          ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' 
                          : 'bg-white/5 border-[var(--border)] hover:border-emerald-500/40 opacity-70 hover:opacity-100 hover:text-emerald-400'
                      }`}
                    >
                      {item.status === 'completed' ? 'Done' : 'Active'}
                    </button>
                  </div>

                  <button 
                    onClick={() => deleteItem(item.id)} 
                    className="p-1.5 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 text-red-400 rounded-lg transition-all"
                    title="Delete item permanently"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        /* SIMPLE COMPACT LIST VIEW */
        <div className="glass-card overflow-hidden">
          <div className="divide-y divide-[var(--border)]">
            {filteredItems.map(item => (
              <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs hover:bg-white/5 transition-all">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="px-2 py-0.5 bg-[var(--primary-glow)] text-[var(--primary)] font-mono font-bold text-[9px] rounded uppercase w-20 text-center shrink-0">
                    {item.category.substring(0, 10)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold truncate text-white dark:text-white" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
                    <p className="text-[10px] opacity-60 truncate max-w-lg mt-0.5">{item.summary}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 justify-between sm:justify-start">
                  <span className={`px-2 py-0.5 font-mono text-[9px] font-bold rounded ${
                    item.priority === 'High' ? 'text-red-400 bg-red-500/10' :
                    item.priority === 'Medium' ? 'text-amber-400 bg-amber-500/10' : 'text-blue-400 bg-blue-500/10'
                  }`}>
                    {item.priority}
                  </span>

                  {item.deadline && (
                    <span className="font-mono text-[10px] text-red-400 font-semibold truncate">
                      {new Date(item.deadline).toLocaleDateString()}
                    </span>
                  )}

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => updateItemStatus(item.id, item.status === 'completed' ? 'pending' : 'completed')}
                      className={`text-[9px] py-0.5 px-2 font-bold rounded border ${
                        item.status === 'completed' ? 'bg-emerald-500/15 border-emerald-500 text-emerald-400' : 'bg-transparent border-[var(--border)] text-white opacity-60 hover:opacity-100'
                      }`}
                      style={{ color: item.status === 'completed' ? undefined : 'var(--text-primary)' }}
                    >
                      {item.status === 'completed' ? 'Done' : 'Complete'}
                    </button>
                    
                    <button 
                      onClick={() => deleteItem(item.id)} 
                      className="p-1 hover:bg-red-500/10 text-red-400 rounded-md"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
