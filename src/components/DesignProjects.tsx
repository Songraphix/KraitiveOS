/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutGrid, 
  Plus, 
  Trash2, 
  Clock, 
  CheckSquare, 
  AlertCircle,
  Tag,
  ArrowRight,
  PlusCircle,
  FolderOpen
} from 'lucide-react';

export const DesignProjects: React.FC = () => {
  const { 
    projects, 
    addProject, 
    addCardToColumn, 
    updateCardPosition, 
    deleteCard,
    toggleCardChecklistItem,
    addCardChecklistItem,
    addToast
  } = useApp();

  // Project select
  const [activeProjIdx, setActiveProjIdx] = useState(0);
  
  // Create Project Form
  const [showProjForm, setShowProjForm] = useState(false);
  const [newProjName, setNewProjName] = useState('');
  const [newProjCli, setNewProjCli] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjPriority, setNewProjPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

  // Create Card Dialog
  const [showCardFormColId, setShowCardFormColId] = useState<string | null>(null);
  const [cardTitle, setCardTitle] = useState('');
  const [cardNotes, setCardNotes] = useState('');
  const [cardPriority, setCardPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [cardDate, setCardDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Card sub-checklist input state per card ID
  const [checklistTexts, setChecklistTexts] = useState<Record<string, string>>({});

  const activeProject = projects[activeProjIdx];

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName.trim() || !newProjCli.trim()) return;

    addProject(newProjName, newProjCli, newProjDesc, null, newProjPriority);
    
    // reset
    setNewProjName('');
    setNewProjCli('');
    setNewProjDesc('');
    setShowProjForm(false);
    setActiveProjIdx(projects.length); // switch to newly created project
  };

  const handleCreateCardInCol = (columnId: string) => {
    if (!cardTitle.trim()) return;
    
    addCardToColumn(columnId, cardTitle, cardNotes, cardPriority, cardDate);
    
    setCardTitle('');
    setCardNotes('');
    setShowCardFormColId(null);
    addToast(`Canvas Card "${cardTitle}" added onto whiteboard!`, 'success');
  };

  // NATIVE HTML DRAG AND DROP HANDLERS
  const handleDragStart = (e: React.DragEvent, cardId: string, colId: string) => {
    e.dataTransfer.setData('cardId', cardId);
    e.dataTransfer.setData('sourceColId', colId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Required to allow dropping!
  };

  const handleDrop = (e: React.DragEvent, targetColId: string) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('cardId');
    const sourceColId = e.dataTransfer.getData('sourceColId');

    if (cardId && sourceColId && sourceColId !== targetColId) {
      updateCardPosition(cardId, sourceColId, targetColId);
    }
  };

  // Direct click fallback translation (for mobile/tablet screens)
  const handleMoveCardDirect = (cardId: string, srcColId: string, tgtColId: string) => {
    updateCardPosition(cardId, srcColId, tgtColId);
    addToast('Whiteboard card relocated.', 'info');
  };

  return (
    <div className="space-y-6">
      
      {/* EXPLANATORY HEADER & CONTROL ROW */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <LayoutGrid className="h-6 w-6 text-[var(--primary)]" />
            Design Matrix & Whiteboard
          </h2>
          <p className="text-xs opacity-60">
            A real-time Kanban system. Drag and drop designs, configure sub-checklists, and sync accomplishments.
          </p>
        </div>

        <button
          onClick={() => setShowProjForm(!showProjForm)}
          className="px-4 py-2 bg-[var(--primary)] hover:opacity-90 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-lg shadow-[var(--primary-glow)] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {showProjForm ? 'Close Board Creator' : 'Add Design Board'}
        </button>
      </div>

      {/* RENDER BOARD CREATION FORM */}
      {showProjForm && (
        <form onSubmit={handleCreateProject} className="glass-card p-5 border border-[var(--primary)] text-xs space-y-4 animate-slide-up">
          <h3 className="font-bold text-sm text-[var(--primary)] pb-2 border-b border-[var(--border)]">💡 New Creative Board Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Project Board Name:</label>
              <input
                type="text"
                value={newProjName}
                onChange={(e) => setNewProjName(e.target.value)}
                placeholder="Kraitive Agency Mobile App..."
                className="glass-input text-xs"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Client Brand Portfolio:</label>
              <input
                type="text"
                value={newProjCli}
                onChange={(e) => setNewProjCli(e.target.value)}
                placeholder="Joseph Digba Design Studio..."
                className="glass-input text-xs"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Urgency level:</label>
              <select
                value={newProjPriority}
                onChange={(e: any) => setNewProjPriority(e.target.value)}
                className="glass-input text-xs appearance-none bg-[var(--bg)]"
              >
                <option value="High">High Urgency</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-1.5">
              <label className="font-mono text-[10px] opacity-70">Design Brief Summary:</label>
              <input
                type="text"
                value={newProjDesc}
                onChange={(e) => setNewProjDesc(e.target.value)}
                placeholder="Detailed briefs on figma presets, typographic tokens..."
                className="glass-input text-xs"
              />
            </div>
            
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 px-6 bg-gradient-to-tr from-[var(--primary)] to-[var(--primary)] text-white font-bold rounded-xl shadow-lg"
              >
                Initialize Board Module
              </button>
            </div>
          </div>
        </form>
      )}

      {/* BOARD SELECTOR tabs */}
      {projects.length > 1 && (
        <div className="flex flex-wrap gap-2 p-1 bg-white/5 border border-[var(--border)] rounded-2xl w-fit">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => setActiveProjIdx(idx)}
              className={`px-4 py-2 font-bold text-xs rounded-xl transition-all flex items-center gap-2 ${
                activeProjIdx === idx 
                  ? 'bg-[var(--primary)] text-white shadow-md' 
                  : 'opacity-65 hover:opacity-100 hover:bg-white/5'
              }`}
            >
              <FolderOpen className="h-4 w-4" />
              {proj.name}
            </button>
          ))}
        </div>
      )}

      {/* RENDER KANBAN GRID COLUMNS (FLEXIBILITY LAYER) */}
      {!activeProject ? (
        <div className="text-center py-20 opacity-50">
          No custom design boards launched. Click add to initialize one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 select-none">
          {activeProject.columns.map(column => (
            <div
              key={column.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
              className="p-4 bg-white/[0.02] border border-[var(--border)] rounded-2.5xl min-h-[500px] flex flex-col space-y-4"
              style={{ backgroundColor: 'var(--surface)' }}
            >
              {/* Column details tag */}
              <div className="pb-2 border-b border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: column.color }}></span>
                  <h3 className="font-extrabold text-xs tracking-tight text-white dark:text-white" style={{ color: 'var(--text-primary)' }}>
                    {column.name}
                  </h3>
                </div>
                <span className="px-2 py-0.5 bg-white/5 border border-[var(--border)] rounded font-mono text-[9px]">
                  {column.cards.length}
                </span>
              </div>

              {/* CARD CREATION BOX WITHIN COLUMN */}
              {showCardFormColId === column.id ? (
                <div className="p-3 bg-white/5 border border-[var(--primary)] rounded-2xl text-[10px] space-y-3.5 animate-slide-up">
                  <div className="flex justify-between items-center pb-1 border-b border-[var(--border)]">
                    <span className="font-bold">Add item node</span>
                    <button onClick={() => setShowCardFormColId(null)} className="text-red-400 font-bold hover:underline">X</button>
                  </div>
                  
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      placeholder="Title of creative milestone..."
                      value={cardTitle}
                      onChange={(e) => setCardTitle(e.target.value)}
                      className="w-full bg-white/5 border border-[var(--border)] p-2 rounded-lg text-white"
                      style={{ color: 'var(--text-primary)' }}
                    />
                    <textarea
                      placeholder="Notes, instructions details..."
                      value={cardNotes}
                      onChange={(e) => setCardNotes(e.target.value)}
                      className="w-full bg-white/5 border border-[var(--border)] p-2 rounded-lg h-12 text-white resize-none"
                      style={{ color: 'var(--text-primary)' }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={cardPriority}
                      onChange={(e: any) => setCardPriority(e.target.value)}
                      className="bg-[var(--bg)] border border-[var(--border)] p-1.5 rounded-lg text-white"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => handleCreateCardInCol(column.id)}
                      className="bg-[var(--primary)] text-white rounded-lg font-bold py-1 px-2.5 transition-all w-full text-center"
                    >
                      Save Card
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowCardFormColId(column.id)}
                  className="w-full py-2 bg-white/5 hover:bg-white/10 border border-dashed border-[var(--border)] hover:border-[var(--primary)] text-[10px] font-bold rounded-xl flex items-center justify-center gap-1.5 opacity-80 hover:opacity-100 transition-all cursor-pointer"
                >
                  <PlusCircle className="h-4 w-4 text-[var(--primary)]" />
                  Append Board Milestone
                </button>
              )}

              {/* CARD ROWS STREAM */}
              <div className="flex-1 flex flex-col gap-3.5 overflow-y-auto max-h-[500px]">
                {column.cards.map(card => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, card.id, column.id)}
                    className="glass-card p-4 space-y-3 relative group border-t-3 hover:scale-[1.02] cursor-grab active:cursor-grabbing transition-all border-t-[var(--primary-glow)] bg-white/5"
                    style={{ borderTopColor: card.priority === 'High' ? '#FF6B2B' : card.priority === 'Medium' ? '#7B61FF' : '#00C853' }}
                  >
                    
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-start gap-1">
                        <span className={`px-1.5 py-0.2 rounded text-[7px] font-bold font-mono ${
                          card.priority === 'High' ? 'bg-red-500/10 text-red-400' :
                          card.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400' : 'bg-blue-500/10 text-blue-400'
                        }`}>
                          {card.priority}
                        </span>

                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {/* Easy arrows for mobile shifting */}
                          {activeProject.columns.map((col, idx) => {
                            if (col.id === column.id) return null;
                            const isNext = col.position === column.position + 1;
                            const isPrev = col.position === column.position - 1;
                            if (isNext || isPrev) {
                              return (
                                <button
                                  key={col.id}
                                  onClick={() => handleMoveCardDirect(card.id, column.id, col.id)}
                                  className="px-1 text-[8px] font-mono font-black border border-[var(--border)] rounded bg-white/5 text-white active:scale-95"
                                  title={`Shift to ${col.name}`}
                                >
                                  {isNext ? '→' : '←'}
                                </button>
                              );
                            }
                            return null;
                          })}
                        </div>
                      </div>

                      <h4 className="text-xs font-bold leading-tight truncate text-white dark:text-white" style={{ color: 'var(--text-primary)' }}>
                        {card.title}
                      </h4>
                      {card.notes && (
                        <p className="text-[10px] opacity-70 leading-relaxed max-h-12 overflow-hidden text-ellipsis line-clamp-2">
                          {card.notes}
                        </p>
                      )}
                    </div>

                    {/* CARD CHECKLIST IMPLEMENT */}
                    {card.checklist && card.checklist.length > 0 && (
                      <div className="space-y-1 pt-1.5 border-t border-[var(--border)] text-[9px]">
                        {card.checklist.map((c, i) => (
                          <div 
                            key={i} 
                            onClick={() => toggleCardChecklistItem(column.id, card.id, i)}
                            className="flex items-center gap-1.5 cursor-pointer opacity-80 hover:opacity-100"
                          >
                            <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: c.done ? '#00C853' : 'rgba(255,255,255,0.2)' }}></span>
                            <span className={`truncate ${c.done ? 'line-through opacity-50' : ''}`}>{c.text}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* DYNAMIC CARD SUB-CHECKLIST APPENDER */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity pt-1 pb-1 flex gap-1.5 border-t border-dashed border-[var(--border)]">
                      <input 
                        type="text" 
                        value={checklistTexts[card.id] || ''}
                        onChange={(e) => setChecklistTexts({...checklistTexts, [card.id]: e.target.value})}
                        placeholder="Append task todo checklist..." 
                        className="flex-1 bg-white/5 border border-[var(--border)] rounded text-[8px] px-1 py-0.5 outline-none focus:border-[var(--primary)] text-white"
                        style={{ color: 'var(--text-primary)' }}
                      />
                      <button 
                        onClick={() => {
                          addCardChecklistItem(column.id, card.id, checklistTexts[card.id] || '');
                          setChecklistTexts({...checklistTexts, [card.id]: ''});
                          addToast('Whiteboard checklist updated', 'success');
                        }}
                        className="py-0.5 px-1 bg-[var(--primary)] font-bold text-[8px] text-white rounded"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-[8px] opacity-45 pt-1.5 font-mono border-t border-[var(--border)]">
                      {card.deadline ? (
                        <span className="flex items-center gap-1 font-semibold text-red-400">
                          <Clock className="h-2.5 w-2.5" />
                          {new Date(card.deadline).toLocaleDateString()}
                        </span>
                      ) : (
                        <span>Board card</span>
                      )}

                      <button
                        onClick={() => deleteCard(column.id, card.id)}
                        className="text-red-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                        title="Delete card permanently"
                      >
                        Discard
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
