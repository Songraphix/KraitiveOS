/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { CaptureHub } from './components/CaptureHub';
import { DesignProjects } from './components/DesignProjects';
import { LecturesClasses } from './components/LecturesClasses';
import { TodoList } from './components/TodoList';
import { KnowledgeBase } from './components/KnowledgeBase';
import { SettingsPage } from './components/SettingsPage';

const AppContent: React.FC = () => {
  const { activeTab, settings } = useApp();

  // Handle setting body theme and color mode classes correctly on boot
  useEffect(() => {
    // 1. Initial color mode mapping
    document.documentElement.setAttribute('data-color-mode', settings.color_mode);
    
    // 2. Initial theme mapping
    document.body.className = document.body.className.replace(/theme-\w+/g, '').trim();
    document.body.classList.add(`theme-${settings.theme}`);
  }, [settings.theme, settings.color_mode]);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <Dashboard />;
      case 'capture':
        return <CaptureHub />;
      case 'projects':
        return <DesignProjects />;
      case 'timetable':
        return <LecturesClasses />;
      case 'todos':
        return <TodoList />;
      case 'knowledge':
        return <KnowledgeBase />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return <Layout>{renderActiveTab()}</Layout>;
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
