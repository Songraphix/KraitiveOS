/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Item {
  id: string;
  title: string;
  raw_content: string;
  summary: string;
  category: 'Assignment' | 'Lecture' | 'Online Class' | 'Meeting' | 'Design Task' | 'General Note';
  priority: 'High' | 'Medium' | 'Low';
  status: 'pending' | 'completed' | 'canceled';
  deadline: string | null; // ISO 8601 Timestamp
  scheduled_at: string | null; // ISO 8601 Timestamp
  tags: string[];
  links: string[];
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Reminder {
  id: string;
  item_id: string;
  title: string;
  remind_at: string; // ISO 8601
  type: 'deadline' | 'class' | 'meeting' | 'daily_brief';
  sent: boolean;
  created_at: string;
}

export interface ProjectCard {
  id: string;
  column_id: string;
  title: string;
  notes: string;
  deadline: string | null;
  priority: 'High' | 'Medium' | 'Low';
  position: number;
  checklist: { text: string; done: boolean }[];
  created_at: string;
}

export interface ProjectColumn {
  id: string;
  project_id: string;
  name: string;
  position: number;
  color: string;
  cards: ProjectCard[];
}

export interface Project {
  id: string;
  name: string;
  client: string;
  description: string;
  deadline: string | null;
  priority: 'High' | 'Medium' | 'Low';
  columns: ProjectColumn[];
  created_at: string;
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  start_time: string; // "HH:MM"
  end_time: string; // "HH:MM"
  label: string;
  category: string;
  item_id: string | null;
  recurring: boolean;
  created_at: string;
}

export interface Todo {
  id: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'pending' | 'in_progress' | 'completed';
  due_date: string; // YYYY-MM-DD
  item_id: string | null;
  created_at: string;
  syncedWithGoogle?: boolean;
}

export interface SystemSettings {
  theme: 'cosmic' | 'ember' | 'arctic' | 'forest' | 'noir';
  color_mode: 'light' | 'dark';
  morning_brief_time: string; // "HH:MM"
  notification_prefs: {
    deadlineApproach: boolean;
    classStartingSoon: boolean;
    meetingStartingSoon: boolean;
    dailyAgenda: boolean;
    emailAlerts: boolean;
    googleCalendarSync: boolean;
    googleTasksSync: boolean;
    googleKeepSync: boolean;
  };
  gemini_api_key: string;
}
