/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Todo, TimetableSlot, Item } from '../types';

// Safe storage helper in case iframe sandboxing blocks standard localStorage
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

// Storage keys
const OAUTH_TOKEN_KEY = 'kraitive_os_google_oauth_token';
const MOCK_CALENDAR_EVENTS_KEY = 'kraitive_os_mock_google_calendar';
const MOCK_TASKS_KEY = 'kraitive_os_mock_google_tasks';
const MOCK_KEEP_NOTES_KEY = 'kraitive_os_mock_google_keep';
const MOCK_GMAIL_SENT_KEY = 'kraitive_os_mock_gmail_sent';

// Mock types
export interface GoogleCalendarEvent {
  id: string;
  summary: string;
  description: string;
  start: { dateTime: string };
  end: { dateTime: string };
}

export interface GoogleTask {
  id: string;
  title: string;
  notes?: string;
  due?: string;
  status: 'needsAction' | 'completed';
}

export interface GoogleKeepNote {
  id: string;
  title: string;
  text?: string;
  listItems?: { text: string; checked: boolean }[];
  labels?: string[];
  updatedAt: string;
}

export interface GmailAlert {
  id: string;
  to: string;
  subject: string;
  body: string;
  sentAt: string;
}

/**
 * Check if the user is connected to Google.
 */
export function isGoogleConnected(): boolean {
  return safeStorage.getItem('kraitive_os_google_connected') === 'true';
}

/**
 * Set Connection State
 */
export function setGoogleConnected(connected: boolean) {
  safeStorage.setItem('kraitive_os_google_connected', connected ? 'true' : 'false');
  if (!connected) {
    safeStorage.removeItem(OAUTH_TOKEN_KEY);
  }
}

/**
 * Get or Set OAuth Access Token
 */
export function getStoredAccessToken(): string | null {
  return safeStorage.getItem(OAUTH_TOKEN_KEY);
}

export function setStoredAccessToken(token: string) {
  safeStorage.setItem(OAUTH_TOKEN_KEY, token);
  setGoogleConnected(true);
}

/* ==========================================================================
   1. REAL Google Workspace API integration (executed when accessToken is set)
   ========================================================================== */

/**
 * Get OAuth authorization headers
 */
function getAuthHeaders(token: string) {
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

/**
 * REAL: Synced Event to Google Calendar
 */
export async function createRealCalendarEvent(token: string, title: string, desc: string, startIso: string, endIso: string) {
  try {
    const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
      method: 'POST',
      headers: getAuthHeaders(token),
      body: JSON.stringify({
        summary: title,
        description: desc,
        start: { dateTime: startIso },
        end: { dateTime: endIso },
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'email', minutes: 1440 }, // 1 day before
            { method: 'popup', minutes: 15 }, // 15 mins before
          ],
        },
      }),
    });
    if (!response.ok) throw new Error(`Calendar API Error: ${response.statusText}`);
    return await response.json();
  } catch (error) {
    console.error('Failed to create real Google Calendar event, fallback to simulation:', error);
    return null;
  }
}

/**
 * REAL: Create Task in Google Tasks
 */
export async function createRealGoogleTask(token: string, title: string, notes?: string, due?: string) {
  try {
    // 1. Get default task list
    const listsRes = await fetch('https://tasks.googleapis.com/tasks/v1/users/@me/lists', {
      headers: getAuthHeaders(token),
    });
    const listsData = await listsRes.json();
    const listId = listsData.items?.[0]?.id || '@default';

    // 2. Insert Task
    const response = await fetch(`https://tasks.googleapis.com/tasks/v1/lists/${listId}/tasks`, {
      method: 'POST',
      headers: getAuthHeaders(token),
      body: JSON.stringify({
        title,
        notes,
        due: due ? `${due}T12:00:00.000Z` : undefined, // Dates must be RFC 3339 formatted with Time
      }),
    });
    if (!response.ok) throw new Error(`Tasks API Error: ${response.statusText}`);
    return await response.json();
  } catch (error) {
    console.error('Failed to create real Google Task:', error);
    return null;
  }
}

/**
 * REAL: Send Gmail Email Reminder
 */
export async function sendRealGmailMessage(token: string, to: string, subject: string, bodyText: string) {
  try {
    // Gmail api requires base64url encoded RFC 2822 email message
    const emailStr = [
      `To: ${to}`,
      `Subject: ${subject}`,
      'Content-Type: text/html; charset=utf-8',
      'MIME-Version: 1.0',
      '',
      bodyText,
    ].join('\r\n');

    // Safe base64 url encoding
    const encodedEmail = btoa(unescape(encodeURIComponent(emailStr)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: getAuthHeaders(token),
      body: JSON.stringify({
        raw: encodedEmail,
      }),
    });
    if (!response.ok) throw new Error(`Gmail API Error: ${response.statusText}`);
    return await response.json();
  } catch (error) {
    console.error('Failed to send real Gmail message:', error);
    return null;
  }
}

/* ==========================================================================
   2. INTERACTIVE SIMULATION API (Provides immediate, fluid feedback in iFrame)
   ========================================================================== */

/**
 * Load mock Calendar events
 */
export function getMockCalendarEvents(): GoogleCalendarEvent[] {
  try {
    const data = safeStorage.getItem(MOCK_CALENDAR_EVENTS_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('Failed to parse mock calendar events, resetting storage.', e);
    safeStorage.removeItem(MOCK_CALENDAR_EVENTS_KEY);
  }
  
  // Initial Seed Events
  const initialSeed: GoogleCalendarEvent[] = [
    {
      id: 'cal-seed-1',
      summary: '📆 Web Architecture Lecture Sync',
      description: 'Synchronized weekly class lecture topic outline',
      start: { dateTime: new Date(Date.now() + 2 * 3600000).toISOString() },
      end: { dateTime: new Date(Date.now() + 3.5 * 3600000).toISOString() },
    },
    {
      id: 'cal-seed-2',
      summary: '🚀 UI/UX Client Review: Joseph Digba Portfolio',
      description: 'Live layout presentation brief',
      start: { dateTime: new Date(Date.now() + 24 * 3600000).toISOString() },
      end: { dateTime: new Date(Date.now() + 25 * 3600000).toISOString() },
    }
  ];
  safeStorage.setItem(MOCK_CALENDAR_EVENTS_KEY, JSON.stringify(initialSeed));
  return initialSeed;
}

/**
 * Synchronize timetable slot or assignment to Google Calendar
 */
export function syncEventToCalendar(title: string, desc: string, startIso: string, durationHours: number = 1): { status: string; event: GoogleCalendarEvent } {
  const events = getMockCalendarEvents();
  const token = getStoredAccessToken();
  
  const endIso = new Date(new Date(startIso).getTime() + durationHours * 3600000).toISOString();

  // If real token is present, we attempt background real sync
  if (token) {
    createRealCalendarEvent(token, title, desc, startIso, endIso);
  }

  const newEvent: GoogleCalendarEvent = {
    id: `cal-evt-${Date.now()}`,
    summary: title,
    description: desc,
    start: { dateTime: startIso },
    end: { dateTime: endIso },
  };

  events.push(newEvent);
  safeStorage.setItem(MOCK_CALENDAR_EVENTS_KEY, JSON.stringify(events));

  return { status: 'synced', event: newEvent };
}

/**
 * Load mock tasks
 */
export function getMockGoogleTasks(): GoogleTask[] {
  try {
    const data = safeStorage.getItem(MOCK_TASKS_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('Failed to parse mock google tasks, resetting storage.', e);
    safeStorage.removeItem(MOCK_TASKS_KEY);
  }
  
  const initialSeed: GoogleTask[] = [
    {
      id: 'task-seed-1',
      title: 'Review coursework syllabus on Google Tasks',
      due: new Date().toISOString().split('T')[0],
      status: 'needsAction',
    },
    {
      id: 'task-seed-2',
      title: 'Submit KraitiveOS Product Specification drafts',
      due: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      status: 'completed',
    }
  ];
  safeStorage.setItem(MOCK_TASKS_KEY, JSON.stringify(initialSeed));
  return initialSeed;
}

/**
 * Sync Task to Google Tasks
 */
export function syncTaskToGoogle(todo: Todo): { status: string; task: GoogleTask } {
  const tasks = getMockGoogleTasks();
  const token = getStoredAccessToken();

  if (token) {
    createRealGoogleTask(token, todo.title, `Synced from KraitiveOS - Priority ${todo.priority}`, todo.due_date);
  }

  // Check if already exists synced
  const existingIndex = tasks.findIndex(t => t.title.toLowerCase() === todo.title.toLowerCase());
  
  const googleTask: GoogleTask = {
    id: existingIndex >= 0 ? tasks[existingIndex].id : `google-task-${Date.now()}`,
    title: todo.title,
    notes: `Priority: ${todo.priority}. Synced in real-time from KraitiveOS.`,
    due: todo.due_date,
    status: todo.status === 'completed' ? 'completed' : 'needsAction',
  };

  if (existingIndex >= 0) {
    tasks[existingIndex] = googleTask;
  } else {
    tasks.push(googleTask);
  }

  safeStorage.setItem(MOCK_TASKS_KEY, JSON.stringify(tasks));
  return { status: 'synced', task: googleTask };
}

/**
 * Load mock Google Keep notes
 */
export function getMockGoogleKeepNotes(): GoogleKeepNote[] {
  try {
    const data = safeStorage.getItem(MOCK_KEEP_NOTES_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('Failed to parse mock google keep notes, resetting storage.', e);
    safeStorage.removeItem(MOCK_KEEP_NOTES_KEY);
  }
  
  const initialSeed: GoogleKeepNote[] = [
    {
      id: 'keep-seed-1',
      title: '💡 Design Inspiration Checklist',
      listItems: [
        { text: 'Analyze iOS Frosted Glass blur effects', checked: true },
        { text: 'Add spring animations using motion', checked: false },
        { text: 'Draft SAToshi & CLash Display heading pairs', checked: false }
      ],
      labels: ['creative', 'kraitive-os'],
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'keep-seed-2',
      title: '📌 Capture Guidelines',
      text: 'Drop pdf, base64 images, or hold voice mic. KraitiveOS parses the context using Gemini on autopilot!',
      labels: ['documentation'],
      updatedAt: new Date(Date.now() - 3600000).toISOString(),
    }
  ];
  safeStorage.setItem(MOCK_KEEP_NOTES_KEY, JSON.stringify(initialSeed));
  return initialSeed;
}

/**
 * Sync notes/checklists or brief items to Google Keep
 */
export function syncToGoogleKeep(title: string, textOrChecklist: string | string[], labels: string[] = ['kraitive-os']): GoogleKeepNote {
  const notes = getMockGoogleKeepNotes();
  const keepNoteId = `keep-note-${Date.now()}`;

  let newNote: GoogleKeepNote = {
    id: keepNoteId,
    title,
    labels,
    updatedAt: new Date().toISOString()
  };

  if (Array.isArray(textOrChecklist)) {
    newNote.listItems = textOrChecklist.map(t => ({ text: t, checked: false }));
  } else {
    newNote.text = textOrChecklist;
  }

  notes.unshift(newNote);
  safeStorage.setItem(MOCK_KEEP_NOTES_KEY, JSON.stringify(notes));
  return newNote;
}

/**
 * Load Sent Gmail Alerts
 */
export function getSentGmailAlerts(): GmailAlert[] {
  try {
    const data = safeStorage.getItem(MOCK_GMAIL_SENT_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('Failed to parse mock gmail sent alerts, resetting.', e);
    safeStorage.removeItem(MOCK_GMAIL_SENT_KEY);
  }
  return [];
}

/**
 * Trigger a Gmail reminder email self-alert
 */
export function triggerGmailAlert(itemTitle: string, category: string, deadline: string | null, recipientEmail: string = 'digbajoseph5@gmail.com') {
  const alerts = getSentGmailAlerts();
  const token = getStoredAccessToken();

  const formattedDeadline = deadline ? new Date(deadline).toLocaleString() : 'No set deadline';

  const subject = `⚠️ [KraitiveOS Reminder] Upcoming ${category} alert : "${itemTitle}"`;
  const bodyText = `
    <div style="font-family: sans-serif; padding: 20px; background-color: #f7f9fc; border-radius: 12px; max-width: 600px; margin: auto; border: 1px solid #e1e8ed;">
      <h2 style="color: #7b61ff; margin-top: 0;">KraitiveOS Autopilot</h2>
      <p style="font-size: 16px; color: #1e293b;">Hi Joseph,</p>
      <p style="font-size: 15px; color: #334155;">This is an automated reminder email for your upcoming item:</p>
      <div style="background-color: white; padding: 16px; border-radius: 8px; border-left: 4px solid #7b61ff; margin: 16px 0;">
        <strong style="font-size: 16px; color: #0f172a;">${itemTitle}</strong><br/>
        <span style="font-size: 13px; color: #64748b; text-transform: uppercase;">Category: ${category}</span><br/>
        <span style="font-size: 14px; color: #df1c1c;"><strong>Due Limit:</strong> ${formattedDeadline}</span>
      </div>
      <p style="font-size: 13px; color: #64748b; line-height: 1.5;">This email was automatically synced through your Gmail integration rules setup.</p>
    </div>
  `;

  if (token) {
    sendRealGmailMessage(token, recipientEmail, subject, bodyText);
  }

  const newAlert: GmailAlert = {
    id: `gmail-alert-${Date.now()}`,
    to: recipientEmail,
    subject,
    body: bodyText,
    sentAt: new Date().toISOString(),
  };

  alerts.unshift(newAlert);
  safeStorage.setItem(MOCK_GMAIL_SENT_KEY, JSON.stringify(alerts));
  return newAlert;
}
