import { useState, useEffect, useCallback } from 'react';
import type { NavigationTab } from '@/components';

const VALID_TABS:  NavigationTab[] = ['tasks', 'settings', 'users']
const getTabFromHash = (): NavigationTab => {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase() as NavigationTab;
  return VALID_TABS.includes(hash) ? hash : 'tasks';
}

export const useHashNavigation = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>(getTabFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setActiveTab(getTabFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigateTo = useCallback((tab: NavigationTab) => {
    setActiveTab(getTabFromHash());
    window.location.hash = VALID_TABS.includes(tab) ? `#${tab}` : '#tasks';
  }, []);

  return { activeTab, navigateTo };
};
