'use client';

import { useState } from 'react';
import { Sidebar, MobileHeader } from './Sidebar';
import { SplitViewPanel } from './SplitViewPanel';
import { SplitViewProvider, useSplitView } from '@/lib/contexts/SplitViewContext';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AppLayoutProps {
  children: React.ReactNode;
}

function AppLayoutContent({ children }: AppLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { splitView, closeSplitView, isOpen } = useSplitView();

  return (
    <div className="flex min-h-screen overflow-hidden bg-background">
      {/* Mobile Header */}
      <MobileHeader onMenuClick={() => setMobileMenuOpen(true)} />

      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area with Split View */}
      <div className="flex-1 flex lg:ml-[240px] pt-16 lg:pt-0 h-screen">
        {/* Main Content */}
        <motion.main
          initial={false}
          animate={{ width: isOpen ? '50%' : '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className={cn(
            "overflow-y-auto flex-shrink-0",
            isOpen ? "w-1/2" : "w-full"
          )}
        >
          {children}
        </motion.main>

        {/* Split View Panel */}
        <SplitViewPanel
          url={splitView.url}
          title={splitView.title || undefined}
          onClose={closeSplitView}
        />
      </div>
    </div>
  );
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <SplitViewProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </SplitViewProvider>
  );
}
