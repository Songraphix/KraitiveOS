/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Item, Project, TimetableSlot, Todo, SystemSettings, Reminder, ProjectCard } from '../types';
import { 
  syncEventToCalendar, 
  syncTaskToGoogle, 
  syncToGoogleKeep, 
  triggerGmailAlert 
} from '../services/googleWorkspace';

interface AppContextType {
  items: Item[];
  projects: Project[];
  timetable: TimetableSlot[];
  todos: Todo[];
  settings: SystemSettings;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  toasts: { id: string; message: string; type: 'success' | 'info' | 'warning' }[];
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
  
  // Base capture & knowledge
  captureItemText: (content: string, parsedData: any) => void;
  deleteItem: (id: string) => void;
  updateItemStatus: (id: string, status: Item['status']) => void;
  
  // Projects Kanban
  addProject: (name: string, client: string, description: string, deadline: string | null, priority: 'High' | 'Medium' | 'Low') => void;
  addCardToColumn: (columnId: string, title: string, notes: string, priority: 'High' | 'Medium' | 'Low', deadline: string | null) => void;
  updateCardPosition: (cardId: string, sourceColumnId: string, targetColumnId: string, targetIndex?: number) => void;
  deleteCard: (columnId: string, cardId: string) => void;
  toggleCardChecklistItem: (columnId: string, cardId: string, itemIdx: number) => void;
  addCardChecklistItem: (columnId: string, cardId: string, text: string) => void;
  
  // Timetable
  addTimetableSlot: (slot: Omit<TimetableSlot, 'id' | 'created_at'>) => void;
  deleteTimetableSlot: (id: string) => void;
  
  // Todos
  addTodo: (title: string, priority: 'High' | 'Medium' | 'Low', due_date: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  
  // Settings
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
}

// A resilient virtual localStorage proxy in case the browser iframe environment blocks access
const memStorage: Record<string, string> = {};
const safeStorage = {
  getItem: (key: string): string | null => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return memStorage[key] || null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      memStorage[key] = value;
    }
  },
  removeItem: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      delete memStorage[key];
    }
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeTab, setActiveTab] = useState<string>('home');
  const [toasts, setToasts] = useState<AppContextType['toasts']>([]);

  // Toast controls
  const addToast = (message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    const id = `toast-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 5000);
  };
  
  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Systems settings state
  const [settings, setSettings] = useState<SystemSettings>(() => {
    try {
      const saved = safeStorage.getItem('kraitive_os_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && parsed.theme && parsed.notification_prefs) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to parse kraitive_os_settings, using fallback.', e);
    }
    return {
      theme: 'cosmic',
      color_mode: 'light',
      morning_brief_time: '07:00',
      notification_prefs: {
        deadlineApproach: true,
        classStartingSoon: true,
        meetingStartingSoon: true,
        dailyAgenda: true,
        emailAlerts: true,
        googleCalendarSync: true,
        googleTasksSync: true,
        googleKeepSync: true,
      },
      gemini_api_key: '',
    };
  });

  // Base Items state (Assignments, Lectures, online classes, meetings, general notes)
  const [items, setItems] = useState<Item[]>(() => {
    try {
      const saved = safeStorage.getItem('kraitive_os_items');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse kraitive_os_items, using fallback seed details.', e);
    }
    
    // Seed initial high-quality items for Joseph Digba
    const now = new Date();
    const seed1: Item = {
      id: 'itm-1',
      title: 'Submit Advanced Web Architecture Assignment',
      raw_content: 'Design and deploy a highly polished React application with local parsing capabilities. Due next week Monday at 23:59.',
      summary: 'Joseph Digba portfolio website and dynamic app launcher deployment assignments.',
      category: 'Assignment',
      priority: 'High',
      status: 'pending',
      deadline: new Date(now.getTime() + 5 * 86400000).toISOString(),
      scheduled_at: null,
      tags: ['web-architecture', 'react', 'univeristy'],
      links: ['https://ai.studio/build'],
      notes: 'Remember to implement premium glassmorphism layouts and Framer Motion spring actions.',
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
    };
    
    const seed2: Item = {
      id: 'itm-2',
      title: 'Digital Branding Client Sync (Google Meet)',
      raw_content: 'Review branding layout guidelines for Kraitive Agency at 14:00 tomorrow. Join link: https://meet.google.com/abc-defg',
      summary: 'Bi-weekly creative briefing with clients regarding logo revisions and Satoshi typography selection.',
      category: 'Meeting',
      priority: 'Medium',
      status: 'pending',
      deadline: null,
      scheduled_at: new Date(now.getTime() + 86400000).toISOString(),
      tags: ['kraitive', 'clients'],
      links: ['https://meet.google.com/abc-defg'],
      notes: 'Discuss responsive canvas coordinates in high-resolution layouts.',
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
    };

    const seed3: Item = {
      id: 'itm-3',
      title: 'Web Graphics Lecture notes: d3.js maps',
      raw_content: 'Study geographic maps plotting in React using d3 canvas charts. Review references.',
      summary: 'Lecture outlines mapping coordinates using d3 geo path datasets.',
      category: 'Lecture',
      priority: 'Low',
      status: 'completed',
      deadline: null,
      scheduled_at: null,
      tags: ['d3', 'data-visuals'],
      links: [],
      notes: 'Prepare a demo d3 projection map in scratchpad.',
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
    };

    return [seed1, seed2, seed3];
  });

  // Projects state
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = safeStorage.getItem('kraitive_os_projects');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse kraitive_os_projects, using fallback whiteboard board details.', e);
    }
    
    // Seed initial design project Kanban board
    const now = new Date();
    const seedProj: Project = {
      id: 'proj-1',
      name: 'Kraitive Agency Branding',
      client: 'Joseph Digba Design Studio',
      description: 'Drafting typography palettes, mobile assets, logo variants, and high-fidelity interaction prototypes.',
      deadline: new Date(now.getTime() + 14 * 86400000).toISOString(),
      priority: 'High',
      created_at: now.toISOString(),
      columns: [
        {
          id: 'col-1',
          project_id: 'proj-1',
          name: 'Concept & Brief',
          position: 0,
          color: '#FF6B2B', // Ember
          cards: [
            {
              id: 'crd-1-1',
              column_id: 'col-1',
              title: 'Collect Typographic Inspiration',
              notes: 'Audit Clash Display and Satoshi typography settings across major portfolio websites.',
              deadline: new Date(now.getTime() + 3 * 86400000).toISOString(),
              priority: 'Medium',
              position: 0,
              checklist: [
                { text: 'Download satellite fonts', done: true },
                { text: 'Set line-height ratios', done: false },
                { text: 'Configure tailwind theme mapping', done: false }
              ],
              created_at: now.toISOString()
            }
          ]
        },
        {
          id: 'col-2',
          project_id: 'proj-1',
          name: 'Designing',
          position: 1,
          color: '#7B61FF', // Cosmic Space
          cards: [
            {
              id: 'crd-1-2',
              column_id: 'col-2',
              title: 'Design iOS Glass Dashboard Mockups',
              notes: 'Draft a fully immersive dark cosmic template incorporating frosted components and inner glow parameters.',
              deadline: new Date(now.getTime() + 4 * 86400000).toISOString(),
              priority: 'High',
              position: 0,
              checklist: [
                { text: 'Define color tokens', done: true },
                { text: 'Assemble CSS blur classes', done: true },
                { text: 'Validate touch targets', done: false }
              ],
              created_at: now.toISOString()
            }
          ]
        },
        {
          id: 'col-3',
          project_id: 'proj-1',
          name: 'Done',
          position: 2,
          color: '#00C853', // Forest
          cards: [
            {
              id: 'crd-1-3',
              column_id: 'col-3',
              title: 'Build Autopilot Sync Specifications',
              notes: 'Write definitions for automated Google Workspace webhook updates and local database synchronizations.',
              deadline: null,
              priority: 'Medium',
              position: 0,
              checklist: [],
              created_at: now.toISOString()
            }
          ]
        }
      ]
    };
    return [seedProj];
  });

  // Timetable Slots state
  const [timetable, setTimetable] = useState<TimetableSlot[]>(() => {
    try {
      const saved = safeStorage.getItem('kraitive_os_timetable');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse kraitive_os_timetable, using fallback scheduler details.', e);
    }
    
    // Seed standard weekly classes for Joseph
    return [
      {
        id: 'tt-1',
        day: 'Monday',
        start_time: '09:00',
        end_time: '11:30',
        label: 'Advanced Web Architecture Lecture (Hall A)',
        category: 'Lecture',
        item_id: 'itm-1',
        recurring: true,
        created_at: new Date().toISOString()
      },
      {
        id: 'tt-2',
        day: 'Tuesday',
        start_time: '14:00',
        end_time: '15:30',
        label: 'Branding Sync (Client review: Zoom)',
        category: 'Online Class',
        item_id: 'itm-2',
        recurring: true,
        created_at: new Date().toISOString()
      },
      {
        id: 'tt-3',
        day: 'Wednesday',
        start_time: '11:00',
        end_time: '13:00',
        label: 'Human-Computer Interaction (Lab 4)',
        category: 'Lecture',
        item_id: null,
        recurring: true,
        created_at: new Date().toISOString()
      },
      {
        id: 'tt-4',
        day: 'Thursday',
        start_time: '10:00',
        end_time: '12:00',
        label: 'Interactive Media Systems',
        category: 'Lecture',
        item_id: null,
        recurring: true,
        created_at: new Date().toISOString()
      }
    ];
  });

  // Todos state
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = safeStorage.getItem('kraitive_os_todos');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse kraitive_os_todos, using fallback checklist details.', e);
    }
    
    // Seed initial todos synced to Google Tasks
    return [
      {
        id: 'td-1',
        title: 'Submit Advanced Web Architecture Assignment',
        priority: 'High',
        status: 'pending',
        due_date: new Date().toISOString().split('T')[0],
        item_id: 'itm-1',
        created_at: new Date().toISOString(),
        syncedWithGoogle: true,
      },
      {
        id: 'td-2',
        title: 'Review coursework syllabus on Google Keep',
        priority: 'Medium',
        status: 'completed',
        due_date: new Date().toISOString().split('T')[0],
        item_id: null,
        created_at: new Date().toISOString(),
        syncedWithGoogle: true,
      },
      {
        id: 'td-3',
        title: 'Update branding client review designs',
        priority: 'High',
        status: 'pending',
        due_date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        item_id: 'itm-2',
        created_at: new Date().toISOString(),
        syncedWithGoogle: false,
      }
    ];
  });

  // Persist files to localStorage
  useEffect(() => {
    safeStorage.setItem('kraitive_os_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    safeStorage.setItem('kraitive_os_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    safeStorage.setItem('kraitive_os_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    safeStorage.setItem('kraitive_os_timetable', JSON.stringify(timetable));
  }, [timetable]);

  useEffect(() => {
    safeStorage.setItem('kraitive_os_todos', JSON.stringify(todos));
  }, [todos]);

  /* ==========================================================================
     CORE: Intelligent Capturing & Autopilot routing
     ========================================================================== */

  /**
   * Process and save captured item, running the AI automatic routing engine
   */
  const captureItemText = (content: string, parsedData: any) => {
    const now = new Date();
    const itemId = `itm-${Date.now()}`;
    
    const newItem: Item = {
      id: itemId,
      title: parsedData.title || 'Untitled Quick Capture',
      raw_content: content,
      summary: parsedData.summary || 'A parsed intelligence note.',
      category: parsedData.category || 'General Note',
      priority: parsedData.priority || 'Medium',
      status: 'pending',
      deadline: parsedData.deadline || null,
      scheduled_at: parsedData.scheduled_at || null,
      tags: parsedData.tags || ['captured'],
      links: parsedData.detected_links || parsedData.links || [],
      notes: parsedData.notes || '',
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
    };

    setItems(prev => [newItem, ...prev]);

    // AUTOPILOT ROUTING LAYER
    let syncedChannels: string[] = [];

    // 1. If Assignment -> Create Google Todo + schedule on Google Calendar + email Gmail warning!
    if (newItem.category === 'Assignment') {
      const todoId = `td-${Date.now()}`;
      const newTodo: Todo = {
        id: todoId,
        title: newItem.title,
        priority: newItem.priority,
        status: 'pending',
        due_date: newItem.deadline ? newItem.deadline.split('T')[0] : now.toISOString().split('T')[0],
        item_id: newItem.id,
        created_at: now.toISOString(),
        syncedWithGoogle: settings.notification_prefs.googleTasksSync,
      };
      
      setTodos(prev => [newTodo, ...prev]);
      
      if (settings.notification_prefs.googleTasksSync) {
        syncTaskToGoogle(newTodo);
        syncedChannels.push('Google Tasks');
      }

      if (newItem.deadline && settings.notification_prefs.googleCalendarSync) {
        syncEventToCalendar(
          `⏱️ [DUE] ${newItem.title}`,
          `CraitiveOS Autopilot: Submission limit for assignment: "${newItem.title}"\nDetails: ${newItem.notes || newItem.raw_content}`,
          newItem.deadline,
          1
        );
        syncedChannels.push('Google Calendar');
      }

      if (settings.notification_prefs.emailAlerts && settings.notification_prefs.googleCalendarSync) {
        triggerGmailAlert(newItem.title, 'Assignment', newItem.deadline);
        syncedChannels.push('Gmail');
      }
    }

    // 2. If Design Task -> Push to Kanban column "Concept & Brief" of first Project + Sync Task
    else if (newItem.category === 'Design Task') {
      if (projects.length > 0) {
        const firstProjId = projects[0].id;
        addCardToColumn(
          projects[0].columns[0].id,
          newItem.title,
          newItem.notes || newItem.raw_content,
          newItem.priority,
          newItem.deadline
        );
        
        // Also map to local Todo list
        const newTodo: Todo = {
          id: `td-${Date.now()}`,
          title: `Dev: ${newItem.title}`,
          priority: newItem.priority,
          status: 'pending',
          due_date: newItem.deadline ? newItem.deadline.split('T')[0] : now.toISOString().split('T')[0],
          item_id: newItem.id,
          created_at: now.toISOString(),
          syncedWithGoogle: settings.notification_prefs.googleTasksSync,
        };
        setTodos(prev => [newTodo, ...prev]);

        if (settings.notification_prefs.googleTasksSync) {
          syncTaskToGoogle(newTodo);
          syncedChannels.push('Google Tasks');
        }
        syncedChannels.push(`Kanban Project [${projects[0].name}]`);
      }
    }

    // 3. If Online Class / Lecture -> Create recurring Timetable Slot + Sync Calendar Event
    else if (newItem.category === 'Online Class' || newItem.category === 'Lecture' || newItem.category === 'Meeting') {
      const scheduledTime = newItem.scheduled_at || newItem.deadline;
      
      if (scheduledTime) {
        const dateObj = new Date(scheduledTime);
        const weekdays: TimetableSlot['day'][] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const day = weekdays[dateObj.getDay()];
        
        const hours = String(dateObj.getHours()).padStart(2, '0');
        const minutes = String(dateObj.getMinutes()).padStart(2, '0');
        const start_time = `${hours}:${minutes}`;
        const end_time = `${String(dateObj.getHours() + 1).padStart(2, '0')}:${minutes}`;

        addTimetableSlot({
          day,
          start_time,
          end_time,
          label: newItem.title,
          category: newItem.category,
          item_id: newItem.id,
          recurring: false
        });

        if (settings.notification_prefs.googleCalendarSync) {
          syncEventToCalendar(
            `🚀 [SYNC] ${newItem.category}: ${newItem.title}`,
            `Review class details: ${newItem.raw_content}\nNotes: ${newItem.notes}\nLinks detected: ${newItem.links.join(', ')}`,
            scheduledTime,
            1.5
          );
          syncedChannels.push('Google Calendar');
        }
      }
    }

    // 4. If General Note -> Push checklist or details to Google Keep Note
    else if (newItem.category === 'General Note') {
      if (settings.notification_prefs.googleKeepSync) {
        // If content contains bullet items, push checklist, otherwise raw body
        const bullets = newItem.raw_content.split('\n').filter(line => line.trim().startsWith('-') || line.trim().startsWith('*'));
        if (bullets.length > 0) {
          const checklist = bullets.map(b => b.replace(/^[\s-*]+/, '').trim());
          syncToGoogleKeep(`💡 [Checklist] ${newItem.title}`, checklist);
        } else {
          syncToGoogleKeep(`📌 [Note] ${newItem.title}`, newItem.raw_content);
        }
        syncedChannels.push('Google Keep');
      }
    }

    // Output success sound / visual feedback
    if (syncedChannels.length > 0) {
      addToast(`Autopilot active! Processed and synced across ${syncedChannels.join(', ')}`, 'success');
      // Trigger browser audio micro-chime if settings allow
      try {
        const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/1426/1426-84.wav');
        audio.volume = 0.2;
        audio.play();
      } catch (e) {
         // Silently catch audio permission block
      }
    } else {
      addToast(`Saved to KraitiveOS Knowledge Base`, 'success');
    }
  };

  /**
   * Delete Item
   */
  const deleteItem = (id: string) => {
    const targetItem = items.find(i => i.id === id);
    if (targetItem && window.confirm(`Permanently remove "${targetItem.title}" from KraitiveOS? This will de-authorize all linked notifications.`)) {
      setItems(prev => prev.filter(i => i.id !== id));
      setTodos(prev => prev.filter(t => t.item_id !== id));
      setTimetable(prev => prev.filter(s => s.item_id !== id));
      addToast(`Deleted "${targetItem.title}"`, 'warning');
    }
  };

  /**
   * Complete / Cancel item
   */
  const updateItemStatus = (id: string, status: Item['status']) => {
    setItems(items.map(item => item.id === id ? { ...item, status, updated_at: new Date().toISOString() } : item));
    
    // Sync status change to related todos
    if (status === 'completed') {
      setTodos(todos.map(t => t.item_id === id ? { ...t, status: 'completed' } : t));
    }
  };

  /* ==========================================================================
     KANBAN BOARD LOGIC
     ========================================================================== */

  /**
   * Create fully new design project
   */
  const addProject = (name: string, client: string, description: string, deadline: string | null, priority: 'High' | 'Medium' | 'Low') => {
    const projId = `proj-${Date.now()}`;
    const newProj: Project = {
      id: projId,
      name,
      client,
      description,
      deadline,
      priority,
      created_at: new Date().toISOString(),
      columns: [
        { id: `col-${Date.now()}-1`, project_id: projId, name: 'Brief / Moodboard', position: 0, color: '#FFD166', cards: [] },
        { id: `col-${Date.now()}-2`, project_id: projId, name: 'Designing', position: 1, color: '#7B61FF', cards: [] },
        { id: `col-${Date.now()}-3`, project_id: projId, name: 'Ready for Review', position: 2, color: '#00D4FF', cards: [] },
        { id: `col-${Date.now()}-4`, project_id: projId, name: 'Done', position: 3, color: '#00C853', cards: [] }
      ]
    };

    setProjects([...projects, newProj]);
    addToast(`Project Kanban "${name}" initialized.`, 'success');
  };

  /**
   * Add Task Card directly to column
   */
  const addCardToColumn = (columnId: string, title: string, notes: string, priority: 'High' | 'Medium' | 'Low', deadline: string | null) => {
    const newCard: ProjectCard = {
      id: `crd-${Date.now()}`,
      column_id: columnId,
      title,
      notes,
      deadline,
      priority,
      position: 0,
      checklist: [],
      created_at: new Date().toISOString()
    };

    setProjects(prevProjects => prevProjects.map(project => {
      const colIdx = project.columns.findIndex(col => col.id === columnId);
      if (colIdx >= 0) {
        const columns = [...project.columns];
        columns[colIdx] = {
          ...columns[colIdx],
          cards: [newCard, ...columns[colIdx].cards].map((c, idx) => ({ ...c, position: idx }))
        };
        return { ...project, columns };
      }
      return project;
    }));
  };

  /**
   * Drag and drop card updater
   */
  const updateCardPosition = (cardId: string, sourceColumnId: string, targetColumnId: string, targetIndex?: number) => {
    setProjects(prevProjects => prevProjects.map(project => {
      // Find source and target columns
      const srcCol = project.columns.find(col => col.id === sourceColumnId);
      const tgtCol = project.columns.find(col => col.id === targetColumnId);

      if (srcCol && tgtCol) {
        // Find moving card
        const cardToMove = srcCol.cards.find(c => c.id === cardId);
        if (!cardToMove) return project;

        // Clone card with target column id
        const updatedCard = { ...cardToMove, column_id: targetColumnId };

        // Create updated columns list
        const columns = project.columns.map(col => {
          if (col.id === sourceColumnId) {
            // Remove from source
            return {
              ...col,
              cards: col.cards.filter(c => c.id !== cardId).map((c, idx) => ({ ...c, position: idx }))
            };
          }
          if (col.id === targetColumnId) {
            // Add to target
            let newCards = [...col.cards];
            if (targetIndex !== undefined) {
              newCards.splice(targetIndex, 0, updatedCard);
            } else {
              newCards.push(updatedCard);
            }
            return {
              ...col,
              cards: newCards.map((c, idx) => ({ ...c, position: idx }))
            };
          }
          return col;
        });

        // Trigger autopilot notification if card goes to "Done" column
        if (tgtCol.name.toLowerCase() === 'done' && srcCol.name.toLowerCase() !== 'done') {
          addToast(`🎨 Design Card "${cardToMove.title}" marked as COMPLETED.`, 'success');
          // If synced todo is present, mark as complete
          setTodos(prev => prev.map(t => t.title.includes(cardToMove.title) ? { ...t, status: 'completed' } : t));
        }

        return { ...project, columns };
      }
      return project;
    }));
  };

  /**
   * Delete Kanban card
   */
  const deleteCard = (columnId: string, cardId: string) => {
    setProjects(prev => prev.map(proj => {
      const colIdx = proj.columns.findIndex(col => col.id === columnId);
      if (colIdx >= 0) {
        const columns = [...proj.columns];
        columns[colIdx] = {
          ...columns[colIdx],
          cards: columns[colIdx].cards.filter(c => c.id !== cardId)
        };
        return { ...proj, columns };
      }
      return proj;
    }));
    addToast('Card removed from whiteboard', 'info');
  };

  /**
   * Toggle Checklist item of Kanban Card
   */
  const toggleCardChecklistItem = (columnId: string, cardId: string, itemIdx: number) => {
    setProjects(prev => prev.map(proj => {
      const colIdx = proj.columns.findIndex(col => col.id === columnId);
      if (colIdx >= 0) {
        const columns = [...proj.columns];
        const cardIdx = columns[colIdx].cards.findIndex(c => c.id === cardId);
        if (cardIdx >= 0) {
          const cards = [...columns[colIdx].cards];
          const checklist = [...cards[cardIdx].checklist];
          checklist[itemIdx] = { ...checklist[itemIdx], done: !checklist[itemIdx].done };
          cards[cardIdx] = { ...cards[cardIdx], checklist };
          columns[colIdx] = { ...columns[colIdx], cards };
        }
        return { ...proj, columns };
      }
      return proj;
    }));
  };

  /**
   * Add Checklist item of Kanban Card
   */
  const addCardChecklistItem = (columnId: string, cardId: string, text: string) => {
    if (!text.trim()) return;
    setProjects(prev => prev.map(proj => {
      const colIdx = proj.columns.findIndex(col => col.id === columnId);
      if (colIdx >= 0) {
        const columns = [...proj.columns];
        const cardIdx = columns[colIdx].cards.findIndex(c => c.id === cardId);
        if (cardIdx >= 0) {
          const cards = [...columns[colIdx].cards];
          const checklist = [...cards[cardIdx].checklist, { text: text.trim(), done: false }];
          cards[cardIdx] = { ...cards[cardIdx], checklist };
          columns[colIdx] = { ...columns[colIdx], cards };
        }
        return { ...proj, columns };
      }
      return proj;
    }));
  };

  /* ==========================================================================
     TIMETABLE SCHEDULE LOGIC
     ========================================================================== */

  /**
   * Add recurring or static timetable event
   */
  const addTimetableSlot = (slot: Omit<TimetableSlot, 'id' | 'created_at'>) => {
    const newSlot: TimetableSlot = {
      ...slot,
      id: `tt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      created_at: new Date().toISOString()
    };
    setTimetable(prev => [...prev, newSlot]);
  };

  /**
   * Delete timetable event
   */
  const deleteTimetableSlot = (id: string) => {
    setTimetable(prev => prev.filter(s => s.id !== id));
    addToast('Schedule event removed', 'info');
  };

  /* ==========================================================================
     TODOS LOGIC
     ========================================================================== */

  /**
   * Add new Todo list action
   */
  const addTodo = (title: string, priority: 'High' | 'Medium' | 'Low', due_date: string) => {
    const newTodo: Todo = {
      id: `td-${Date.now()}`,
      title,
      priority,
      status: 'pending',
      due_date,
      item_id: null,
      created_at: new Date().toISOString(),
      syncedWithGoogle: settings.notification_prefs.googleTasksSync,
    };

    setTodos(prev => [newTodo, ...prev]);
    
    if (settings.notification_prefs.googleTasksSync) {
      syncTaskToGoogle(newTodo);
      addToast(`Task synced automatically to Joseph's Google Tasks checklist.`, 'success');
    } else {
      addToast(`Task added locally`, 'success');
    }
  };

  /**
   * Checkbox toggle todo
   */
  const toggleTodo = (id: string) => {
    const targetTodo = todos.find(t => t.id === id);
    if (!targetTodo) return;

    const updatedStatus = targetTodo.status === 'completed' ? 'pending' : 'completed';
    
    setTodos(prev => prev.map(t => {
      if (t.id === id) {
        const updated = { ...t, status: updatedStatus };
        if (settings.notification_prefs.googleTasksSync) {
          syncTaskToGoogle(updated);
        }
        return updated;
      }
      return t;
    }));

    if (updatedStatus === 'completed') {
      addToast(`Task completed successfully!`, 'success');
      // Trigger subtle success sound
      try {
        const sound = new Audio('https://assets.mixkit.co/active_storage/sfx/2019/2019-84.wav');
        sound.volume = 0.15;
        sound.play();
      } catch (e) {}
    }
  };

  /**
   * Delete Todo
   */
  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
    addToast('Task discarded from daily catalog', 'warning');
  };

  /* ==========================================================================
     SETTINGS & NOTIFICATION ENGINE
     ========================================================================== */

  /**
   * Update settings block
   */
  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  // BACKGROUND PROCESSOR: Checks upcoming events/dates and throws reminders
  useEffect(() => {
    const notifyUser = (heading: string, message: string) => {
      // 1. Throw customized visual toast
      addToast(`${heading}: ${message}`, 'warning');

      // 2. Browser native desktop notifications (if permissions allow)
      try {
        if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          new Notification(heading, { body: message });
        }
      } catch (e) {
        console.warn('Native notification blocked or unsupported', e);
      }

      // 3. Audio Bell sound
      try {
        if (typeof Audio !== 'undefined') {
          const chime = new Audio('https://assets.mixkit.co/active_storage/sfx/911/911-84.wav');
          chime.volume = 0.25;
          chime.play();
        }
      } catch (err) {}
    };

    // Request permissions for native desktop banner alerts on startup
    try {
      if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
        Notification.requestPermission();
      }
    } catch (e) {
      console.warn('Could not request notification permissions', e);
    }

    const interval = setInterval(() => {
      const now = new Date();
      
      // Let's check upcoming item deadlines (assignments due in 1 day or 3 hours)
      items.forEach(item => {
        if (item.category === 'Assignment' && item.status === 'pending' && item.deadline) {
          const deadlineDate = new Date(item.deadline);
          const diffMs = deadlineDate.getTime() - now.getTime();
          const diffHours = diffMs / 3600000;

          // If upcoming in exactly 3 hours (give or take a minute buffer)
          if (diffHours > 2.85 && diffHours < 3.0) {
            const notifiedKey = `kraitive_notified_3h_${item.id}`;
            if (!safeStorage.getItem(notifiedKey)) {
              if (settings.notification_prefs.deadlineApproach) {
                notifyUser('⏳ Critical Limit approaching', `Assignment "${item.title}" is due in 3 hours!`);
              }
              safeStorage.setItem(notifiedKey, 'true');
            }
          }
          
          // If upcoming in 24 hours
          if (diffHours > 23.85 && diffHours < 24.0) {
            const notifiedKey = `kraitive_notified_24h_${item.id}`;
            if (!safeStorage.getItem(notifiedKey)) {
              if (settings.notification_prefs.deadlineApproach) {
                notifyUser('⚠️ Assignment Due Tomorrow', `"${item.title}" submission is scheduled in 24 hours.`);
              }
              safeStorage.setItem(notifiedKey, 'true');
            }
          }
        }

        // Live Meet class/lecture starting in 5 minutes
        if ((item.category === 'Online Class' || item.category === 'Meeting') && item.status === 'pending' && item.scheduled_at) {
          const startTime = new Date(item.scheduled_at);
          const diffMins = (startTime.getTime() - now.getTime()) / 60000;

          if (diffMins > 0 && diffMins <= 5.1) {
            const notifiedKey = `class_active_notif_${item.id}`;
            if (!safeStorage.getItem(notifiedKey)) {
              if (settings.notification_prefs.classStartingSoon) {
                notifyUser('🚀 Session Launching', `"${item.title}" starts in 5 minutes. Prepare workspace.`);
              }
              safeStorage.setItem(notifiedKey, 'true');
            }
          }
        }
      });
    }, 60000); // Poll once every 60 seconds

    return () => clearInterval(interval);
  }, [items, settings]);

  return (
    <AppContext.Provider value={{
      items,
      projects,
      timetable,
      todos,
      settings,
      activeTab,
      setActiveTab,
      toasts,
      addToast,
      removeToast,
      captureItemText,
      deleteItem,
      updateItemStatus,
      
      addProject,
      addCardToColumn,
      updateCardPosition,
      deleteCard,
      toggleCardChecklistItem,
      addCardChecklistItem,
      
      addTimetableSlot,
      deleteTimetableSlot,
      
      addTodo,
      toggleTodo,
      deleteTodo,
      
      updateSettings,
    }}>
      {children}
    </AppContext.Provider>
  );
};
