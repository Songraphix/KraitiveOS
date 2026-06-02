/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Settings, 
  Lock, 
  Key, 
  Bell, 
  RefreshCw, 
  Chrome, 
  Layout, 
  CheckCircle2, 
  CloudLightning,
  User,
  Sliders
} from 'lucide-react';
import { setGoogleConnected, isGoogleConnected } from '../services/googleWorkspace';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, addToast } = useApp();
  
  // Local inputs
  const [geminiKeyInput, setGeminiKeyInput] = useState(settings.gemini_api_key || '');
  const [googleStatus, setGoogleStatus] = useState(() => isGoogleConnected());
  const [emailAlertVal, setEmailAlertVal] = useState('digbajoseph5@gmail.com');

  const handleSaveAIKey = () => {
    updateSettings({ gemini_api_key: geminiKeyInput.trim() });
    addToast('Gemini API Credential successfully registered client-side.', 'success');
  };

  const handleToggleGoogleConn = () => {
    const nextStatus = !googleStatus;
    setGoogleStatus(nextStatus);
    setGoogleConnected(nextStatus);

    if (nextStatus) {
      addToast('Google Workspace connections authorized successfully!', 'success');
    } else {
      addToast('Workspace cloud connections suspended.', 'warning');
    }
  };

  const themesList = [
    { id: 'cosmic', name: '🌌 Cosmic', desc: 'Sleek violet & deep cyber neon stars' },
    { id: 'ember', name: '☄️ Ember', desc: 'Industrial high-contrast magma flame' },
    { id: 'arctic', name: '❄️ Arctic', desc: 'Glacial freeze ice layout' },
    { id: 'forest', name: '🌿 Forest', desc: 'Natural coordinates deep bio green' },
    { id: 'noir', name: '♟️ Noir Gold', desc: 'Brutalist gold & monochrome luxury' }
  ];

  const handleSetTheme = (themeId: string) => {
    // 1. Update React SettingsState
    updateSettings({ theme: themeId });
    addToast(`Theme shifted to ${themeId.toUpperCase()}`, 'info');

    // 2. Map class on body or html element for CSS dynamic tokens
    const bodyClass = document.body.className;
    // Remove existing theme classes
    document.body.className = document.body.className.replace(/theme-\w+/g, '').trim();
    document.body.classList.add(`theme-${themeId}`);
  };

  const handleTogglePref = (prefKey: keyof typeof settings.notification_prefs) => {
    const updatedPrefs = { ...settings.notification_prefs };
    updatedPrefs[prefKey] = !updatedPrefs[prefKey];
    updateSettings({ notification_prefs: updatedPrefs });
    addToast(`Sync preference altered.`, 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* EXPLANATORY HEADER */}
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold flex items-center gap-2">
          <Settings className="h-6 w-6 text-[var(--primary)]" />
          KraitiveOS Settings
        </h2>
        <p className="text-xs opacity-60">
          Configure deep credentials, dynamic visual layouts, custom alerts, self-reminder rules, and cloud coordinates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* PANEL LEFT: CLOUD CONNECTIONS & KEY */}
        <div className="space-y-6">
          
          {/* USER PROFILE DEPLOYMENT */}
          <div className="glass-card p-5 space-y-4">
            <h3 className="font-bold text-sm text-[var(--primary)] flex items-center gap-1.5 border-b border-[var(--border)] pb-2">
              <User className="h-4.5 w-4.5" />
              Productivity Profile
            </h3>
            
            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="h-12 w-12 rounded-full border border-[var(--primary)] bg-[var(--primary-glow)] flex items-center justify-center font-extrabold text-white text-lg">
                JD
              </div>
              <div>
                <h4 className="font-bold text-sm">Joseph Digba</h4>
                <p className="opacity-55 select-all">digbajoseph5@gmail.com</p>
                <p className="text-[10px] font-mono text-emerald-400 font-bold mt-0.5">Role: Creative Director & Engineering Student</p>
              </div>
            </div>
          </div>

          {/* GOOGLE CLOUD OAUTH CHANNELS */}
          <div className="glass-card p-5 space-y-4">
            <h3 className="font-bold text-sm text-[var(--primary)] flex items-center gap-1.5 border-b border-[var(--border)] pb-2">
              <Chrome className="h-4.5 w-4.5" />
              Google Workspace OAuth Connections
            </h3>

            <div className="space-y-4 text-xs">
              <div className="p-4 bg-white/5 rounded-2xl border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <h4 className="font-bold text-xs">Google Authorization Node</h4>
                  <p className="text-[10px] opacity-65 leading-relaxed">
                    Authorize Google Calendar events creation, Gmail notification alerts, Google Tasks sync, and Google Keep checklists.
                  </p>
                </div>

                <button
                  onClick={handleToggleGoogleConn}
                  className={`px-4 py-2 text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
                    googleStatus 
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500' 
                      : 'bg-gradient-to-tr from-[var(--primary)] to-[var(--primary)] text-white w-full sm:w-auto text-center font-bold'
                  }`}
                >
                  {googleStatus ? 'Connected ✔' : 'Connect Workspace'}
                </button>
              </div>

              {googleStatus && (
                <div className="p-3 bg-emerald-500/5 text-emerald-500 rounded-xl border border-emerald-500/10 text-[10px] flex items-center gap-2 font-semibold">
                  <CloudLightning className="h-4 w-4 animate-pulse shrink-0" />
                  Real-Time Workspace syncing is active! All tasks and notifications will push on autopilot.
                </div>
              )}
            </div>
          </div>

          {/* AI CREDENTIALS */}
          <div className="glass-card p-5 space-y-4">
            <h3 className="font-bold text-sm text-[var(--primary)] flex items-center gap-1.5 border-b border-[var(--border)] pb-2">
              <Key className="h-4.5 w-4.5" />
              AI Studio Coordinates (Gemini)
            </h3>

            <div className="space-y-3.5 text-xs">
              <p className="text-[10px] opacity-65 leading-relaxed">
                Provide your custom Gemini API key to enable premium AI text extraction, direct OCR transcriptions for screens, and advanced semantic categorization.
              </p>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] uppercase opacity-55">Gemini API Key Value:</label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={geminiKeyInput}
                    onChange={(e) => setGeminiKeyInput(e.target.value)}
                    placeholder="AIzaSy..."
                    className="flex-1 glass-input font-mono text-xs"
                  />
                  <button
                    onClick={handleSaveAIKey}
                    className="px-4 bg-[var(--primary)] text-white text-xs font-bold rounded-xl hover:opacity-90 transition-all cursor-pointer shadow-md shadow-[var(--primary-glow)]"
                  >
                    Authorize
                  </button>
                </div>
              </div>

              {settings.gemini_api_key ? (
                <p className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                  ✔ Custom Client Key active. Advanced LLM parsing enabled.
                </p>
              ) : (
                <p className="text-[10px] opacity-50 font-mono">
                  No custom key configured. Running highly optimized local regex parsing engine fallback.
                </p>
              )}
            </div>
          </div>

        </div>

        {/* PANEL RIGHT: VISUAL STYLIZATION & SYNC CHANNELS */}
        <div className="space-y-6">
          
          {/* VISUAL THEME PRESET SLIDERS */}
          <div className="glass-card p-5 space-y-4">
            <h3 className="font-bold text-sm text-[var(--primary)] flex items-center gap-1.5 border-b border-[var(--border)] pb-2">
              <Layout className="h-4.5 w-4.5" />
              Stylization & Theme Engine
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {themesList.map(t => {
                  const isActive = settings.theme === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => handleSetTheme(t.id)}
                      className={`p-3 text-left border rounded-2xl transition-all cursor-pointer flex flex-col justify-between h-[85px] ${
                        isActive 
                          ? 'border-[var(--primary)] bg-[var(--primary-glow)] ring-2 ring-[var(--primary-glow)]' 
                          : 'border-[var(--border)] hover:border-[var(--primary-glow)] bg-white/5 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <span className="text-xs font-bold block">{t.name}</span>
                      <span className="text-[9px] opacity-50 block leading-tight mt-1 truncate w-full">{t.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* AUTOPILOT ALERTS CHANNELS */}
          <div className="glass-card p-5 space-y-4">
            <h3 className="font-bold text-sm text-[var(--primary)] flex items-center gap-1.5 border-b border-[var(--border)] pb-2">
              <Bell className="h-4.5 w-4.5" />
              Autopilot Sync Channels
            </h3>

            <div className="divide-y divide-[var(--border)] text-xs">
              <div className="flex items-center justify-between py-2.5">
                <div>
                  <h4 className="font-bold text-xs">Gmail Self Notifications</h4>
                  <p className="text-[10px] opacity-55">Dispatch warnings to Joseph on assignment captures</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.notification_prefs.emailAlerts}
                  onChange={() => handleTogglePref('emailAlerts')}
                  className="h-4 w-4 bg-transparent accent-[var(--primary)] rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-2.5">
                <div>
                  <h4 className="font-bold text-xs">Google Calendar schedule syncing</h4>
                  <p className="text-[10px] opacity-55">Export assignments and classes to Calendar</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.notification_prefs.googleCalendarSync}
                  onChange={() => handleTogglePref('googleCalendarSync')}
                  className="h-4 w-4 bg-transparent accent-[var(--primary)] rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-2.5">
                <div>
                  <h4 className="font-bold text-xs">Google Tasks schedule syncing</h4>
                  <p className="text-[10px] opacity-55">Create real-time Task cards on Google checklist</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.notification_prefs.googleTasksSync}
                  onChange={() => handleTogglePref('googleTasksSync')}
                  className="h-4 w-4 bg-transparent accent-[var(--primary)] rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-2.5">
                <div>
                  <h4 className="font-bold text-xs">Google Keep checklist syncing</h4>
                  <p className="text-[10px] opacity-55">Automate raw notes cataloging inside Google Keep</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.notification_prefs.googleKeepSync}
                  onChange={() => handleTogglePref('googleKeepSync')}
                  className="h-4 w-4 bg-transparent accent-[var(--primary)] rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
