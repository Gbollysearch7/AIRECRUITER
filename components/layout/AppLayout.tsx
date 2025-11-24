'use client';

import { useState } from 'react';
import { Sidebar, MobileHeader } from './Sidebar';
import { motion } from 'framer-motion';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen overflow-hidden bg-background">
      {/* Mobile Header */}
      <MobileHeader onMenuClick={() => setMobileMenuOpen(true)} />

      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <motion.main
        initial={false}
        className="flex-1 overflow-y-auto lg:ml-[240px] pt-16 lg:pt-0"
      >
        {children}
      </motion.main>
    </div>
  );
}
