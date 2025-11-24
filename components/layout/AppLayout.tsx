'use client';

import { Sidebar } from './Sidebar';
import { motion } from 'framer-motion';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <motion.main
        initial={false}
        className="flex-1 overflow-y-auto ml-[240px]"
      >
        {children}
      </motion.main>
    </div>
  );
}
