'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

interface SplitViewState {
  url: string | null;
  title: string | null;
  type: 'linkedin' | 'github' | 'website' | null;
}

interface SplitViewContextType {
  splitView: SplitViewState;
  openSplitView: (url: string, title?: string, type?: 'linkedin' | 'github' | 'website') => void;
  closeSplitView: () => void;
  isOpen: boolean;
}

const SplitViewContext = createContext<SplitViewContextType | undefined>(undefined);

export function SplitViewProvider({ children }: { children: React.ReactNode }) {
  const [splitView, setSplitView] = useState<SplitViewState>({
    url: null,
    title: null,
    type: null,
  });

  const openSplitView = useCallback((url: string, title?: string, type?: 'linkedin' | 'github' | 'website') => {
    setSplitView({
      url,
      title: title || null,
      type: type || null,
    });
  }, []);

  const closeSplitView = useCallback(() => {
    setSplitView({
      url: null,
      title: null,
      type: null,
    });
  }, []);

  const isOpen = splitView.url !== null;

  return (
    <SplitViewContext.Provider value={{ splitView, openSplitView, closeSplitView, isOpen }}>
      {children}
    </SplitViewContext.Provider>
  );
}

export function useSplitView() {
  const context = useContext(SplitViewContext);
  if (context === undefined) {
    throw new Error('useSplitView must be used within a SplitViewProvider');
  }
  return context;
}
